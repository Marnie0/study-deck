// Head First chapter for English Language Lecture 2 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Pronouns: the full table, subject, object, possessive adjectives and pronouns, reflexive and intensive, special uses of it / you / they, and the book's six exercise sets solved.
// Every fact comes from the lecture's notes (‡ = general English, not in the course files); analogies and scenes marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.eng = H.chapters.eng || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-eng2')) {
    const s = document.createElement('style'); s.id = 'hf-css-eng2';
    s.textContent = `
.hfb .hf-eng2-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-eng2-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-eng2-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-eng2-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-eng2-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-eng2-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-eng2-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-eng2-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-eng2-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-eng2-two p{ margin:0; font-size:14px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-eng2-two p{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-eng2-ol{ margin:0; padding-left:1.4em; font-size:14.5px; line-height:1.38; color:var(--ink); } .hfb .hf-eng2-ol li{ margin:0 0 3px; }
.hfb .hf-eng2-ol li::marker{ font-weight:800; color:var(--hf-k); }
.hf-ar .hf-eng2-ol{ padding-left:0; padding-right:1.5em; font-family:"IBM Plex Sans Arabic", var(--body); font-size:14px; line-height:1.55; }
.hfb .hf-eng2-ex{ display:grid; gap:5px; border-left:4px solid var(--hf-k); background:var(--hf-grey); padding:7px 10px; }
.hfb .hf-eng2-ex p{ margin:0; font:500 14.5px/1.32 var(--body); color:var(--ink); text-align:left; } .hfb .hf-eng2-ex p b{ color:var(--hf-k); font-weight:800; }
.hfb .hf-eng2-ex p.g{ font:400 13.5px/1.45 "IBM Plex Sans Arabic", var(--body); color:var(--graphite); text-align:right; margin-top:-4px; }
.hfb .hf-eng2-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:7px; background:var(--paper); }
.hfb .hf-eng2-tabs{ display:flex; gap:4px; }
.hfb .hf-eng2-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-eng2-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-eng2-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-eng2-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-eng2-scn{ margin:0; min-height:44px; font:700 16px/1.4 var(--body); color:var(--ink); padding:9px 10px; background:var(--hf-grey); text-align:left; }
.hfb .hf-eng2-scn b{ color:var(--hf-k); }
.hfb .hf-eng2-pick{ display:grid; gap:5px; }
.hfb .hf-eng2-pick button{ font:700 14px/1.2 var(--body); min-height:34px; padding:4px 8px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; min-width:0; }
.hfb .hf-eng2-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-eng2-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-eng2-fb{ margin:0; font-size:14px; line-height:1.36; color:var(--ink); min-height:40px; } .hf-ar .hf-eng2-fb{ font-family:"IBM Plex Sans Arabic", var(--body); font-size:13.5px; line-height:1.55; }
.hfb .hf-eng2-short .hf-opts{ grid-template-columns:1fr 1fr; } .hfb .hf-eng2-short .hf-mcq + div{ height:6px; }
.hfb .hf-eng2-full{ display:grid; grid-template-columns:56px 40px 42px 44px 48px 1fr; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; direction:ltr; }
.hfb .hf-eng2-full > span{ padding:6px 3px; font:600 13.5px/1.2 var(--body); border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; text-align:center; display:grid; place-items:center; }
.hfb .hf-eng2-full > span.h{ font-size:13px; font-weight:800; background:var(--hf-line); color:var(--paper); padding:5px 1px; } .hfb .hf-eng2-full > span.k{ font-size:13px; color:var(--hf-k); background:var(--hf-grey); padding:4px 1px; }
.hfb .hf-eng2-full > span.r{ background:color-mix(in srgb, var(--hf-k) 14%, var(--paper)); }
.hfb .hf-eng2-sol{ display:grid; }
.hfb .hf-eng2-sol > div{ display:grid; grid-template-columns:minmax(0,1fr) auto; gap:8px; align-items:center; padding:2px 0; border-bottom:1px dotted var(--faint); direction:ltr; text-align:left; }
.hfb .hf-eng2-sol p{ margin:0; font:500 14px/1.28 var(--body); color:var(--ink); } .hfb .hf-eng2-sol p b{ color:var(--hf-k); font-weight:800; }
.hfb .hf-eng2-sol button{ font:800 13.5px/1.15 var(--body); min-width:62px; min-height:30px; padding:2px 7px; border-radius:7px; border:1.5px dashed var(--hf-line); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-eng2-sol button.op{ border:1.5px solid var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
`;
    document.head.appendChild(s);
  }

  // a set of short gaps: tap the word that fits, read why. it = { q, o: [...], a, w: [English reason, Arabic reason] }
  function Drill({ id, items, n = 3, ask }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {});
    const s = items[k], p = pick[k], right = items.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-eng2-game hf-in">
      <div className="hf-eng2-tabs" dir="ltr" role="group" aria-label="Sentences">${items.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Sentence ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-eng2-scn" dir="ltr">${H.K.T(p == null ? s.q : s.q.replace(/____/, '<b>' + s.o[s.a] + '</b>'))}</p>
      <div className="hf-eng2-pick" dir="ltr" style=${{ gridTemplateColumns: 'repeat(' + n + ', minmax(0,1fr))' }}>${s.o.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-eng2-fb">${H.K.T(p == null ? (ar ? ask[1] : ask[0]) : ar ? (p === s.a ? 'صح! ' : 'مش دي. ') + s.w[1] : (p === s.a ? 'Right: ' : 'Not that one: ') + s.w[0])}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % items.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>
        <button className="hf-btn" onClick=${() => { const r = {}; items.forEach((x, j) => { r[j] = x.a; }); setPick(r); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button>
        ${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / ${items.length}</bdi></span>`}</div></div>`;
  }

  // Final 2022/23, marked noQuiz in exams.json, so it is written here with the reasons of that file
  const HIM = { q: 'I thought it was ______.', src: 'Exam 2022/23', a: 1, o: [['he', '"it was he" is the old formal form ‡. The lecture example uses the object form (It\'s me), so "him" is the better answer here.'], ['him', 'Correct. After "it is / it was" the course uses the object form, as in the slide sentence "It\'s me".'], ['your', '"your" is a possessive adjective. It needs a noun after it, such as "your brother".'], ['their', '"their" is a possessive adjective too. Without a noun we would need "theirs".']] };
  const HIMAR = ['الضمير he أسلوب رسمي قديم ‡، ومثال المحاضرة بضمير المفعول.', 'صح. المحاضرة بتقول <bdi dir="ltr">It\'s me</bdi> بضمير المفعول، يبقى زيها him.', 'كلمة your لازم بعدها اسم.', 'كلمة their لازم بعدها اسم برضه.'];
  // the book's exercises: say your answer, then tap the box to see it. items = [sentence, answer]
  function Solve({ id, items }) {
    const ar = useAr(), [op, setOp] = H.K.useSlot(id, {});
    return html`<div className="hf-in"><div className="hf-eng2-sol">${items.map(([q, a], j) => html`<div key=${j}><p>${H.K.T(q)}</p><button className=${op[j] ? 'op' : ''} aria-label=${op[j] ? a : 'Answer ' + (j + 1)} onClick=${() => setOp(Object.assign({}, op, { [j]: op[j] ? 0 : 1 }))}>${op[j] ? a : '?'}</button></div>`)}</div>
      <div className="hf-row" style=${{ marginTop: '6px' }}><button className="hf-btn" onClick=${() => { const r = {}; items.forEach((x, j) => { r[j] = 1; }); setOp(r); }}>${ar ? 'ورّيني كل الإجابات' : 'Show all answers'}</button><button className="hf-btn" onClick=${() => setOp({})}>${ar ? 'امسح' : 'Clear'}</button></div></div>`;
  }

  H.chapters.eng[2] = {
    title: 'Pronouns', kicker: 'Chapter 2', run: 'pronouns',
    ar: { title: 'الضمائر', kicker: 'الفصل 2', run: 'الضمائر' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en), L = s => '<bdi dir="ltr">' + s + '</bdi>';
      const lec = kit.course.lectures.find(l => l.n === 2), arL = (window.AR && window.AR.eng && window.AR.eng.lectures && window.AR.eng.lectures[2]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without)
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false);
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const OL = ({ items }) => html`<ol className="hf-eng2-ol hf-in" dir=${A ? 'rtl' : 'ltr'}>${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows, head, ltr }) => html`<div className="hf-eng2-tb hf-in" dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-eng2-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${T(a[1])}</p></div><div><b className="t">${T(b[0])}</b><p>${T(b[1])}</p></div></div>`;
      // English example sentences stay English; the Arabic book adds a short meaning under each
      const Ex = ({ items }) => html`<div className="hf-eng2-ex hf-in">${items.map(([en, ar], i) => html`<${React.Fragment} key=${i}><p dir="ltr">${T(en)}</p>${A && ar && html`<p className="g" dir="rtl">${T(ar)}</p>`}</${React.Fragment}>`)}</div>`;
      const exam = (...q) => html`<${Box} kind="exam">${q.map((x, i) => html`<${React.Fragment} key=${i}>${i > 0 && html`<${Gap} h=${10} />`}${x}</${React.Fragment}>`)}</${Box}>`;
      const talk = (who, en, ar, flip) => html`<${Talk} who=${who} flip=${!!flip}>${X(en, ar)}</${Talk}>`;
      const box = (kind, en, ar) => html`<${Box} kind=${kind}>${S(en, ar)}</${Box}>`;
      return [
page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Read this aloud (our example):', 'اقرا دي بصوت عالي (مثال من عندنا):')}<${Gap} h=${6} /><${Ex} items=${[["Sally lost Sally's keys, so Sally asked Sally's brother to help Sally.", 'سالي ضيعت مفاتيح سالي، فسالي طلبت من أخو سالي يساعد سالي.']]} />
            <${Gap} h=${6} />${S('Tired? Now fix it with five small words.', 'زهقت؟ صلّحها بكام كلمة صغيرة.')}</${Box}>
          <${Reveal} id="r-start"><${Ex} items=${[['Sally lost <b>her</b> keys, so <b>she</b> asked <b>her</b> brother to help <b>her</b>.', 'سالي ضيعت مفاتيحها، فطلبت من أخوها يساعدها.']]} /></${Reveal}>
          ${S('Those words are what this chapter is about. <b>Every paper we have</b> asks them.', 'الكلمات دي هي الفصل كله. و <b>كل الامتحانات اللي معانا</b> سألت فيها.')}
          <${Grow} />
          <${Hand}>${t('‡ = true general English, not in the course files. "Ours" = our own example.', 'علامة ‡ قاعدة صح بس مش في ملفات المادة. و"من عندنا" يعني مثالنا إحنا.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">2</span><span className="t">${A ? html`الفصل التاني<br/>الضمائر` : html`Chapter two<br/>Pronouns`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('The Stand-Ins', 'الدوبليرات')}</${H1}></div>
          ${talk('cam', 'The noun is tired. Send the stand-in!', 'الاسم تعب. هاتوا الدوبلير!')}
          ${talk('dev', 'Which one? You have five for every actor.', 'أنهي واحد؟ كل ممثل ليه خمسة!', true)}
          <${P}>${X('In this chapter: the <b>full table</b>, one <b>method</b> for every gap, <b>my or mine</b>, the <b>-self</b> words, and all the exercises of the book, solved.', 'في الفصل ده: <b>الجدول الكامل</b>، و <b>طريقة واحدة</b> لأي سؤال، والفرق بين <b>my و mine</b>، وكلمات <b>self</b>، وكل تمارين الكتاب محلولة.')}</${P}>
          <${Grow} />
          <${Hand}>${t('The film set is our analogy. The five forms are the slide\'s.', 'تشبيه السينما من عندنا، والخمس أشكال من السلايد.')}</${Hand}>`, t('Pronouns', 'الضمائر')),

        page(html`
          <${H1}>${t('What a pronoun does', 'الضمير بيعمل إيه')}</${H1}>
          <${Def}>${X('<b>Pronouns replace nouns.</b> Which one? It depends on <b>two elements</b>:', '<b>الضمير بيحل محل الاسم.</b> أنهي ضمير؟ حسب <b>حاجتين</b>:')}
            <${OL} items=${A ? ['<b>الاسم</b> اللي بنشيله: مين أو إيه؟', '<b>وظيفته</b> في الجملة: فاعل ولا مفعول ولا ملكية؟'] : ['the <b>noun</b> being replaced', 'the <b>function</b> that noun has in the sentence']} /></${Def}>
          <${UL} items=${A ? ['المذكر والمؤنث بيبان في <b>المفرد الغايب بس</b>: he و she و it.', 'الأشياء مالهاش مذكر ومؤنث. الترابيزة <b>it</b>:<span class="ltr">This table is old. <b>It</b> needs to be repainted.</span>', 'المخاطب المفرد زي الجمع (you و your و yours)، <b>ما عدا</b> الـ reflexive: <b>yourself</b> لواحد و <b>yourselves</b> لأكتر.'] : ['<b>Gender</b> shows only in the <b>3rd person singular</b>: he, she, it.', 'Things have no gender: This table is old. <b>It</b> needs to be repainted.', '<b>2nd person:</b> plural = singular (you, you, your, yours), <b>except the reflexive</b>: yourself (one), yourselves (more).']} />
          <${Grow} />
          ${talk('dev', 'In Arabic a table is "she"!', 'بس إحنا بنقول "الترابيزة دي"، يعني مؤنث!')}
          ${talk('lens', 'In English it is <b>it</b>. Always.', 'في الإنجليزي <b>it</b> وخلاص.', true)}`),

        page(html`
          <${H2}>${t('How often is it asked?', 'بيتسأل قد إيه؟')}</${H2}>
          <${TB} cols="1fr 1fr" head=${true} rows=${[[t('Paper', 'الامتحان'), t('Pronoun questions', 'أسئلة الضمائر')], ['Final 2022/23', t('<b>10</b> of 20', '<b>10</b> من 20')], ['Final 2023/24', t('4 of 20', '4 من 20')], ['Final 2024/25', t('2 of 20', '2 من 20')], ['Midterm model A', t('<b>9</b> of 22', '<b>9</b> من 22')], ['Midterm model B', t('3 of 22', '3 من 22')]]} />
          <${P}>${X('Always the same question: <b>which form fits this gap?</b>', 'والسؤال دايمًا واحد: <b>أنهي شكل ينفع في المكان ده؟</b>')}</${P}>
          <${Grow} />
          ${talk('lens', 'I never ask you to define a pronoun. I just leave a hole.', 'عمري ما بسأل عن التعريف. أنا بسيب مكان فاضي وبس.')}
          <${Hand} big=${true}>${t('28 in all (three came twice). You will solve them all here.', 'يعني 28 سؤال (تلاتة منهم اتكرروا)، وهتحلهم كلهم هنا.')}</${Hand}>`),

        page(html`
          <${H1}>${t('The full table', 'الجدول الكامل')}</${H1}>
          <div className="hf-eng2-full hf-in">${[['', 'Subj.', 'Obj.', 'Poss. adj.', 'Poss. pron.', 'Reflexive / intensive'], ['1st singular', 'I', 'me', 'my', 'mine', 'myself'], ['2nd singular', 'you', 'you', 'your', 'yours', 'yourself'], ['3rd male', 'he', 'him', 'his', 'his', 'himself'], ['3rd female', 'she', 'her', 'her', 'hers', 'herself'], ['3rd neutral', 'it', 'it', 'its', '(none)', 'itself'], ['1st plural', 'we', 'us', 'our', 'ours', 'ourselves'], ['2nd plural', 'you', 'you', 'your', 'yours', 'yourselves'], ['3rd plural', 'they', 'them', 'their', 'theirs', 'themselves']].map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : i % 2 === 0 ? 'r' : ''}>${c}</span>`))}</div>
          <${Grow} />
          <${Hand}>${t('Learn it by heart, row by row.', 'احفظه صم، صف صف.')}</${Hand}>`, t('The table', 'الجدول')),

        page(html`
          <${H2}>${t('How to read the table', 'إزاي تقرا الجدول')}</${H2}>
          <${Ex} items=${[['<b>I</b> saw it. He saw <b>me</b>. It is <b>my</b> bag. The bag is <b>mine</b>. I did it <b>myself</b>.', 'صف واحد، شخص واحد، خمس أشكال.']]} />
          <${UL} items=${A ? ['<b>الخانة الفاضية:</b> it <b>مالهاش</b> possessive pronoun في الجدول.', '<b>المتكرر:</b> you و it نفس الشكل فاعل ومفعول.', 'كلمة <b>her</b> مفعول <bdi dir="ltr">(I saw her)</bdi> وصفة ملكية <bdi dir="ltr">(her bike)</bdi>.', 'كلمة <b>his</b> قبل الاسم <bdi dir="ltr">(his cards)</bdi> ولوحدها.', 'المفرد آخره <b>self</b> والجمع آخره <b>selves</b>.'] : ['<b>Empty box:</b> no possessive pronoun for <b>it</b>.', '<b>Repeated:</b> <b>you</b> and <b>it</b> are the same as subject and object.', '<b>her</b> is object (I saw her) and possessive adjective (her bike).', '<b>his</b> is possessive adjective (his cards) and possessive pronoun.', 'Singular ends in <b>-self</b>, plural in <b>-selves</b>.']} />
          ${box('watch', '"Hisself" and "theirselves" are not in the table. Write <b>himself</b> and <b>themselves</b>. And the book\'s page 6 has lost the last row (they): use the slide.', 'مفيش في الجدول hisself ولا theirselves. الصح <b>himself</b> و <b>themselves</b>. وكتاب المادة صفحة 6 ناقص آخر صف (they)، فذاكر من السلايد.')}
          <${Grow} />`),

        page(html`<${Fig} name="en-pronoun-row" head=${t('Fill one row at a time', 'املا صف صف')} />`),

page(html`
          <${H1}>${t('1. Subject pronouns', 'أول شكل: ضمير الفاعل')}</${H1}>
          <${Def}>${X('They replace nouns that are the <b>subject</b> of the sentence, often to <b>avoid repetition of the name</b>: I, you, he, she, it, we, they.', 'بيحل محل <b>الفاعل</b>، وغالبًا عشان <b>مانكررش الاسم</b>:<span class="ltr">I, you, he, she, it, we, they</span>')}</${Def}>
          <${Ex} items=${[['<b>I</b> am 16. <b>You</b> seem lost.', 'عندي 16 سنة. شكلك تايه.'], ['Jim is angry, and <b>he</b> wants Sally to apologize.', 'جيم زعلان وعايز سالي تعتذر.'], ["<b>We</b> aren't coming.", 'إحنا مش جايين.'], ["<b>They</b> don't like pancakes.", 'هم مابيحبوش البان كيك.']]} />
          <${Grow} />
          <${Hand}>${t('Its place: before the verb.', 'مكانه: قبل الفعل.')}</${Hand}>`, t('Subject pronouns', 'ضمائر الفاعل')),

        page(html`
          <${H2}>${t('Before the verb, always there', 'قبل الفعل، ولازم يتكتب')}</${H2}>
          <${Ex} items=${[['<b>I</b> like your dress. <b>You</b> are late.', 'عاجبني فستانك. إنت متأخر.'], ['<b>He</b> is my friend. <b>She</b> is on holiday.', 'هو صاحبي. هي في إجازة.'], ['<b>We</b> live in England. <b>They</b> come from London.', 'إحنا ساكنين في إنجلترا. هم من لندن.']]} />
          ${S('<b>It</b> also stands for the weather. There is no real thing behind it, but the sentence needs a subject ‡:', 'كلمة <b>it</b> كمان للجو. مفيش حاجة معينة وراها، بس الجملة لازم ليها فاعل ‡:')}
          <${Ex} items=${[['<b>It</b> is raining. <b>It</b> is a wonderful day today.', 'بتمطر. النهارده يوم جميل.']]} />
          ${box('watch', 'Things in the plural are <b>they</b>: the flowers, the posters, the books.', 'جمع الأشياء <b>they</b>: الورود والبوسترات والكتب. في العربي بنقول "هي"، وهنا لأ.')}
          <${Grow} />`),

        page(html`<div className="hf-eng2-short">${exam(mq('q-james', /^James should/), mq('q-proud', /^His children are/), mq('q-phone', /will get a new phone/))}</div>`),

        page(html`<div className="hf-eng2-short">${exam(mq('q-jm', /^John and Mary/), mq('q-picA', /^The children went/), mq('q-picB', /^Children went/))}</div>`),

        page(html`
          <${H1}>${t('2. Object pronouns', 'تاني شكل: ضمير المفعول')}</${H1}>
          <${Def}>${X('They replace nouns that are the <b>direct or indirect object</b>: me, you, him, her, it, us, them.', 'بيحل محل <b>المفعول</b>، المباشر أو غير المباشر:<span class="ltr">me, you, him, her, it, us, them</span>')}</${Def}>
          <${Ex} items=${[['Give <b>me</b> the book.', 'إديني الكتاب.'], ['The teacher wants to talk to <b>you</b>.', 'المدرس عايز يكلمك.'], ['Jake is hurt because Bill hit <b>him</b>.', 'جيك متعور لأن بيل ضربه.'], ['Rachid received a letter from <b>her</b> last week.', 'رشيد جاله جواب منها.'], ["Mark can't find <b>it</b>.", 'مارك مش لاقيه.'], ["Don't be angry with <b>us</b>.", 'ماتزعلش مننا.'], ['Tell <b>them</b> to hurry up!', 'قولهم يستعجلوا!']]} />
          <${Grow} />`, t('Object pronouns', 'ضمائر المفعول')),

        page(html`
          <${H2}>${t('Its two places', 'ليه مكانين')}</${H2}>
          <${H3}>${t('After the verb', 'بعد الفعل')}</${H3}>
          <${Ex} items=${[['Can you help <b>me</b>, please? I can see <b>you</b>.', ''], ["She doesn't like <b>him</b>. I saw <b>her</b> in town today.", '']]} />
          <${H3}>${t('After a preposition', 'بعد حرف الجر')}</${H3}>
          <${Ex} items=${[["She is waiting <b>for me</b>. I'll get it <b>for you</b>.", ''], ['Give it <b>to him</b>. Why are you looking <b>at her</b>?', '']]} />
          <${Def}>${X('<b>Two objects:</b> in "Give me the book", <i>the book</i> is the <b>direct</b> object (what is given) and <i>me</i> is the <b>indirect</b> object (who gets it).', '<b>مفعولين:</b> في <bdi dir="ltr">Give me the book</bdi> الكتاب هو الـ <b>direct</b> (الحاجة نفسها)، و <i>me</i> هو الـ <b>indirect</b> (اللي هياخدها).')}</${Def}>
          <${Grow} />
          <${Hand}>${t('<i>let</i> is a verb too: let <u>them</u> enter.', 'كلمة let فعل برضه، فبعدها them.').replace(/<\/?[iu]>/g, '')}</${Hand}>`),

        page(html`
          ${box('watch', '<b>One or many?</b> Look at the -s: my <b>keys</b> = <b>them</b>, my <b>key</b> = <b>it</b>. The final and both midterm models asked this pair.', '<b>واحد ولا كتير؟</b> بص على الـ s: كلمة <b>keys</b> جمع يبقى <b>them</b>، و <b>key</b> مفرد يبقى <b>it</b>. جم في الفاينال وفي الموديلين.')}
          <div className="hf-eng2-short">${exam(mq('q-keys', /lost my keys/), mq('q-key', /lost my key\./))}</div>`),

        page(html`<div className="hf-eng2-short">${exam(mq('q-books', /^Have you seen the books/), mq('q-let', /^Your new friends/), mq('q-choc', /^Is that chocolate/))}</div>`),

        page(html`<div className="hf-eng2-short">${exam(mq('q-candy', /^We gave him the money/), mq('q-jason', /^Jason and Jared/), mq('q-par', /^My parents live/))}</div>`),

page(html`
          <${H1}>${t('One method for every gap', 'طريقة واحدة لأي سؤال')}</${H1}>
          <${P}>${X('Decide the <b>place</b> first, then the <b>person</b>.', 'حدد <b>المكان</b> الأول، وبعده <b>الشخص</b>.')}</${P}>
          <${TB} cols="1fr 1fr" head=${true} rows=${A ? [['المكان الفاضي', 'الشكل'], ['قبل الفعل', 'ضمير فاعل<span class="ltr"><b>They</b> come from London.</span>'], ['بعد الفعل', 'ضمير مفعول<span class="ltr">I can see <b>you</b>.</span>'], ['بعد حرف الجر', 'ضمير مفعول<span class="ltr">waiting for <b>me</b></span>'], ['قبل الاسم', 'صفة ملكية<span class="ltr">This is <b>our</b> house.</span>'], ['لوحده بمعنى "بتاع"', 'ضمير ملكية<span class="ltr">This bag is <b>mine</b>.</span>'], ['مفعول هو نفسه الفاعل', 'الـ reflexive<span class="ltr">He hurt <b>himself</b>.</span>']]
            : [['Place of the gap', 'Form'], ['before the verb', 'subject pronoun<br/><b>They</b> come from London.'], ['after a verb', 'object pronoun<br/>I can see <b>you</b>.'], ['after a preposition', 'object pronoun<br/>She is waiting for <b>me</b>.'], ['before a noun', 'possessive adjective<br/>This is <b>our</b> house.'], ['alone: "the one that belongs to ..."', 'possessive pronoun<br/>This bag is <b>mine</b>.'], ['object = same person as the subject', 'reflexive pronoun<br/>He hurt <b>himself</b>.']]} />
          <${Grow} />
          <${Hand}>${t('This one page solves every pronoun question we have.', 'الصفحة دي لوحدها بتحل كل أسئلة الضمائر.')}</${Hand}>`, t('The method', 'الطريقة')),

        page(html`<${Fig} name="en-gap-place" head=${t('Place first, word second', 'المكان الأول، والكلمة بعده')} />`),

        page(html`<${Fig} name="en-and-test" head=${t('Two people joined by "and"', 'اتنين بينهم and')} />`),

        page(html`<div className="hf-eng2-short">${exam(mq('q-bro', /^My brother and/), mq('q-betw', /^Between you and/), mq('q-never', /never listens to/))}</div>`),

        page(html`
          <${H2}>${t('It\'s me', 'جملة It\'s me')}</${H2}>
          <${P}>${X('After "It is / It was" the course uses the <b>object form</b>: It\'s <b>me</b>.', 'بعد <bdi dir="ltr">It is</bdi> و <bdi dir="ltr">It was</bdi> المادة بتستخدم <b>شكل المفعول</b>: <bdi dir="ltr">It\'s <b>me</b></bdi>.')}</${P}>
          <div className="hf-eng2-short">${exam(html`<${MCQ} id="q-him" q=${HIM} why=${HIMAR} />`)}</div>
          <${Grow} />
          ${talk('dev', 'My uncle says "it was he" is the correct one.', 'خالي بيقول إن الصح <bdi dir="ltr">it was he</bdi>.')}
          ${talk('lens', 'Very formal grammar accepts it ‡. The slide writes "It\'s me", so follow the slide.', 'القواعد الرسمية القديمة بتقبلها ‡. بس السلايد كاتبة <bdi dir="ltr">It\'s me</bdi>، فامشي وراها.', true)}`),

        page(html`
          <${H1}>${t('3. Possessive adjectives', 'تالت شكل: صفات الملكية')}</${H1}>
          <${Def}>${X('my, your, his, her, its, our, their. They are <b>not pronouns, but determiners</b>. They function as adjectives: they stand <b>before the noun they modify</b> and do <b>not</b> replace it.', 'الكلمات <bdi dir="ltr">my, your, his, her, its, our, their</bdi> <b>مش ضمائر، دي محددات (determiners)</b>. بتيجي <b>قبل الاسم</b> ومش بتحل محله.')}</${Def}>
          <${Ex} items=${[['Did mother find <b>my shoes</b>?', 'ماما لقت جزمتي؟'], ['Mrs. Baker wants to see <b>your homework</b>.', 'عايزة تشوف واجبك.'], ['Can Jake bring over <b>his baseball cards</b>?', 'يجيب كروته؟'], ['The cat broke <b>its leg</b>.', 'القطة كسرت رجلها.'], ['This is <b>our house</b>. Where is <b>their school</b>?', 'ده بيتنا. مدرستهم فين؟']]} />
          <${Grow} />
          <${Hand}>${t('Why learn them here? They look like the possessive pronouns.', 'بنذاكرهم هنا عشان شبه ضمائر الملكية.')}</${Hand}>`, t('Possessives', 'الملكية')),

        page(html`
          <${H2}>${t('Whose is it? Follow the owner', 'بتاعة مين؟ امشي ورا صاحبها')}</${H2}>
          <${P}>${X('The form follows the <b>owner</b>, not the thing owned.', 'الشكل بيمشي ورا <b>صاحب الحاجة</b>، مش الحاجة.')}</${P}>
          <${Ex} items=${[['Samantha will fix <b>her</b> bike tomorrow.', 'سامانثا ست، يبقى her.'], ['All passengers should take <b>their</b> seats.', 'الركاب جمع، يبقى their.']]} />
          <${Two} a=${[L('its'), t('Belonging to it: The cat broke <b>its</b> leg.', 'بمعنى "بتاعها": <bdi dir="ltr">its leg</bdi>.')]} b=${[L("it's ‡"), t("= it is: <b>It's</b> raining.", "يعني <bdi dir=\"ltr\">it is</bdi>: <bdi dir=\"ltr\"><b>It's</b> raining</bdi>.")]} />
          ${box('brain', 'Read "The cat broke it is leg". It sounds broken? Then you need <b>its</b>.', 'جرّب تقراها <bdi dir="ltr">it is</bdi>. لو الجملة بقت غريبة يبقى الصح <b>its</b>.')}
          <${Grow} />`),

        page(html`<div className="hf-eng2-short">${exam(mq('q-pass', /^All passengers/), mq('q-name', /^Who is she/), mq('q-dog', /^This is \.+ dog/))}</div>`),

page(html`
          <${H1}>${t('4. Possessive pronouns', 'رابع شكل: ضمائر الملكية')}</${H1}>
          <${Def}>${X('mine, yours, his, hers, ours, theirs. They <b>replace possessive nouns</b> as the <b>subject</b> or the <b>object</b>. The noun does not appear, so it must be <b>clear from the context</b>.', 'الكلمات <bdi dir="ltr">mine, yours, his, hers, ours, theirs</bdi> <b>بتحل محل اسم الملكية</b>، فاعل أو مفعول. الاسم مش مكتوب، فلازم يكون <b>مفهوم من الكلام</b>.')}</${Def}>
          <${Ex} items=${[['This bag is <b>mine</b>. <b>Yours</b> is not blue.', 'الشنطة دي بتاعتي. بتاعتك مش زرقا.'], ['That bag looks like <b>his</b>. These shoes are not <b>hers</b>.', 'شبه بتاعته. الجزمة دي مش بتاعتها.'], ['That car is <b>ours</b>. <b>Theirs</b> is parked in the garage.', 'دي بتاعتنا. بتاعتهم في الجراج.']]} />
          ${box('watch', 'No apostrophe ‡: yours, hers, ours, theirs.', 'من غير apostrophe خالص ‡:<span class="ltr">yours, hers, ours, theirs</span>')}
          <${Grow} />`, t('my or mine', 'الفرق بين my و mine')),

        page(html`
          <${H2}>${t('The one test you need', 'اختبار واحد يكفّي')}</${H2}>
          <${P}>${X('Is there a <b>noun right after</b> the gap?', 'فيه <b>اسم بعد المكان الفاضي على طول</b>؟')}</${P}>
          <${TB} ltr=${true} cols="1fr 1fr" head=${true} rows=${[['Yes: with a noun', 'No: alone'], ['This is <b>my</b> bag.', 'This bag is <b>mine</b>.'], ['This is <b>your</b> pen.', 'This pen is <b>yours</b>.'], ['That is <b>his</b> bag.', 'That bag is <b>his</b>.'], ['These are <b>her</b> shoes.', 'These shoes are <b>hers</b>.'], ['That is <b>our</b> car.', 'That car is <b>ours</b>.'], ['It is <b>their</b> house.', 'The house is <b>theirs</b>.']]} />
          ${box('watch', '<b>After than:</b> My car is better than <b>yours</b> (= than your car). We compare a car with a car, not with a person.', '<b>بعد than:</b> <bdi dir="ltr">My car is better than <b>yours</b></bdi> يعني من عربيتك. بنقارن عربية بعربية، مش عربية بشخص.')}
          <${Grow} />`),

        page(html`<${Fig} name="en-my-mine" head=${t('Swap the noun, swap the form', 'حرّك الاسم يتغير الشكل')} />`),

        page(html`
          <${Fireside} sub=${t('Tonight: My and Mine, from the same family.', 'الليلة: my و mine من نفس العيلة.')} />
          <${Chat} names=${['My', 'Mine']} lines=${A ? [
            [0, 'أنا عمري ما بمشي لوحدي. لازم اسم معايا: <bdi dir="ltr">my bag</bdi>.'], [1, 'وأنا مبحبش الزحمة: <bdi dir="ltr">The bag is mine</bdi>. خلاص.'], [0, 'يعني إنت سرقت الاسم!'], [1, 'ماسرقتوش، أنا <b>حليت محله</b>. عشان كده أنا ضمير.'], [0, 'وأنا؟'], [1, 'إنت <b>determiner</b>. السلايد كاتبة كده.'], [0, 'طب و <i>his</i>؟'], [1, 'ده بيشتغل الشغلانتين بنفس اللبس.']
          ] : [
            [0, 'I never walk alone. I need a noun: my bag.'], [1, 'I hate crowds. "The bag is mine." Done.'], [0, 'So you stole the noun!'], [1, 'No, I <b>replaced</b> it. That makes me a pronoun.'], [0, 'And me?'], [1, 'You are a <b>determiner</b>. The slide says so.'], [0, 'What about <i>his</i>?'], [1, 'He does both jobs in the same clothes.']
          ]} />
          <${Grow} />
          <${Hand}>${t('Noun after the gap? my. Nothing? mine.', 'فيه اسم بعدها يبقى my. مفيش يبقى mine.')}</${Hand}>`),

        page(html`<div className="hf-eng2-short">${exam(mq('q-pen', /^That pen is/), mq('q-bed', /bedroom/))}</div>`),

        page(html`<div className="hf-eng2-short">${exam(mq('q-yours', /better than -/), mq('q-theirs', /better than \./))}</div>
          <${Grow} />
          ${talk('dev', 'Same sentence, and the answer changed from yours to theirs!', 'نفس الجملة، والإجابة اتغيرت من yours لـ theirs!')}
          ${talk('lens', 'I change the choices. You keep the test: alone, so a possessive pronoun.', 'أنا بغيّر الاختيارات، وإنت خليك على الاختبار: لوحدها، يبقى ضمير ملكية.', true)}`),

        page(html`
          <${H1}>${t('5. Reflexive pronouns', 'خامس شكل: الـ reflexive')}</${H1}>
          <${Def}>${X('They <b>refer back to the subject</b>: the subject of the action is <b>also the direct or indirect object</b>.', '<b>بيرجع على الفاعل</b>: اللي عمل الفعل هو نفسه <b>اللي وقع عليه الفعل</b>.')}</${Def}>
          <${Ex} items=${[['I told <b>myself</b> to calm down.', 'قلت لنفسي أهدى.'], ['He hurt <b>himself</b> on the stairs.', 'عوّر نفسه على السلم.'], ['She found <b>herself</b> in a dangerous part of town.', 'لقت نفسها في حتة خطر.'], ['The cat threw <b>itself</b> under my car!', 'القطة رمت نفسها تحت عربيتي!'], ['We blame <b>ourselves</b> for the fire.', 'بنلوم نفسنا على الحريق.'], ['The children can take care of <b>themselves</b>.', 'يقدروا ياخدوا بالهم من نفسهم.']]} />
          <${Grow} />`, t('The -self words', 'كلمات self')),

        page(html`
          <${H2}>${t('You cannot remove it', 'ماينفعش تشيله')}</${H2}>
          <${P}>${X('"I told ... to calm down" has <b>no object</b>: grammatically incorrect. And <b>only certain types of verbs</b> can be reflexive.', 'لو قلت <bdi dir="ltr">I told ... to calm down</bdi> المفعول ضاع والجملة بقت غلط. و <b>أفعال معينة بس</b> بينفع معاها reflexive.')}</${P}>
          <${Two} a=${[L('He hurt himself.'), t('The <b>same</b> man.', 'عوّر <b>نفسه</b>.')]} b=${[L('He hurt him.'), t('A <b>different</b> man.', 'عوّر <b>واحد تاني</b>.')]} />
          ${box('relax', 'The slide writes "You cut <b>yourself</b> on this nail?" as a spoken question. The full question is "<b>Did</b> you cut yourself on this nail?" ‡', 'السلايد كاتبة <bdi dir="ltr">You cut <b>yourself</b> on this nail?</bdi> كسؤال في الكلام العادي. والسؤال الكامل ‡:<span class="ltr"><b>Did</b> you cut yourself on this nail?</span>')}
          <${Grow} />
          ${talk('cam', 'The hero does his own stunts, and falls on himself.', 'البطل بيعمل مشاهد الخطر بنفسه، وبيقع على نفسه.')}`),

        page(html`
          <${H1}>${t('Intensive: the same words, another job', 'الـ intensive: نفس الكلمات بشغلانة تانية')}</${H1}>
          <${Def}>${X('<b>Intensive pronouns emphasize the subject.</b> They are <b>not the object</b>, so they <b>can always be removed</b>: only the emphasis is lost.', 'الـ <b>intensive</b> <b>بيأكد على الفاعل</b>. مش مفعول، فـ <b>ينفع يتشال دايمًا</b>، واللي بيروح التأكيد بس.')}</${Def}>
          <${H3}>${t('Place 1: right after the subject', 'أول مكان: بعد الفاعل على طول')}</${H3}>
          <${Ex} items=${[['You <b>yourself</b> asked Jake to come.', 'إنت بنفسك طلبت منه.'], ["The test <b>itself</b> wasn't scary, but my teacher certainly is.", 'الامتحان نفسه مايخوّفش.'], ["They <b>themselves</b> told me the lost shoe wasn't a problem.", 'هم بنفسهم قالوا لي.']]} />
          <${H3}>${t('Place 2: the end of the clause', 'تاني مكان: آخر الجملة')}</${H3}>
          <${Ex} items=${[['I made these cookies <b>myself</b>.', 'عملتهم بنفسي.'], ["My teacher didn't know the answer <b>herself</b>.", 'هي نفسها ماكانتش تعرف.']]} />
          <${Grow} />`),

        page(html`
          <${H2}>${t('Reflexive against intensive', 'الـ reflexive قصاد الـ intensive')}</${H2}>
          <${TB} cols="70px 1fr 1fr" head=${true} rows=${A ? [['', 'الـ reflexive', 'الـ intensive'], ['شغلته', 'مفعول هو نفسه الفاعل', 'بيأكد على الفاعل'], ['يتشال؟', 'لأ، الجملة تبقى غلط', 'أيوه، التأكيد بس يروح'], ['مكانه', 'مكان المفعول', 'بعد الفاعل أو آخر الجملة'], ['مثال', '<bdi dir="ltr">He hurt <b>himself</b> on the stairs.</bdi>', '<bdi dir="ltr">I made these cookies <b>myself</b>.</bdi>']] : [['', 'Reflexive', 'Intensive'], ['Job', 'the object, same person as the subject', 'emphasizes the subject'], ['Remove it?', 'no, the sentence becomes incorrect', 'yes, only the emphasis is lost'], ['Place', 'where the object goes', 'after the subject, or at the end of the clause'], ['Example', 'He hurt <b>himself</b> on the stairs.', 'I made these cookies <b>myself</b>.']]} />
          <${Grow} />
          ${box('pencil', '<b>The test:</b> cross the word out. Still complete? Intensive. Broken? Reflexive.', '<b>الاختبار:</b> اشطب الكلمة. الجملة لسه كاملة؟ intensive. اتكسرت؟ reflexive.')}`),

        page(html`<${Fig} name="en-remove-self" head=${t('Do the test', 'اعمل الاختبار')} />`),

        page(html`
          <${H2}>${t('Sharpen your pencil: which one?', 'امسك القلم: أنهي واحد؟')}</${H2}>
          <${Sort} id="s-self" bins=${[['Refl', 'reflexive'], ['Int', 'intensive']]} items=${[['She found herself in a dangerous part of town.', 0], ["My teacher didn't know the answer herself.", 1], ['The cat threw itself under my car!', 0], ["They themselves told me the lost shoe wasn't a problem.", 1], ['Robert made this T-shirt himself.', 1], ['He cut himself with the knife.', 0], ['The children can take care of themselves.', 0]].map(([s, b]) => [L(s), b])} />
          <${Grow} />
          <${Hand}>${t('Cross it out, then read again.', 'اشطبها، واقرا تاني.')}</${Hand}>`),

page(html`
          <${H1}>${t('"It" for people?!', 'كلمة it للناس؟!')}</${H1}>
          <${H3}>${t('To talk about ourselves', 'عن نفسنا')}</${H3}>
          <${Ex} items=${[["Hello. <b>It's</b> George.", 'في التليفون: ألو، أنا جورج.'], ["<b>It's me</b>. It's Mary.", 'ماري بتخبط على الباب ومحدش شايفها.']]} />
          <${H3}>${t('To talk about other people', 'عن غيرنا')}</${H3}>
          <${Ex} items=${[["Look. <b>It's</b> Paul McCartney.", 'بنشاور على حد لأول مرة.'], ["Who's that? I think <b>it's</b> John's brother.", 'مين ده؟ أظن أخو جون.'], ['Hello. <b>Who is it?</b>', 'مين؟ مش شايفينه وبنسأل عن اسمه.']]} />
          ${S('Use it on the phone, behind a door, and when you point someone out <b>for the first time</b>.', 'استخدمها في التليفون، وورا الباب، ولما تشاور على حد <b>لأول مرة</b>.')}
          <${Grow} />
          <${Hand}>${t('Never say "I am me" at the door.', 'ماتقولش "I am me" على الباب.')}</${Hand}>`, t('Special uses', 'استخدامات خاصة')),

        page(html`
          <${H2}>${t('Who is "you"? Who are "they"?', 'مين you؟ ومين they؟')}</${H2}>
          <${Def}>${X('<b>You = people in general</b>, including the speaker and the hearer.', 'كلمة <b>you</b> ممكن تعني <b>الناس عمومًا</b>، حتى المتكلم والسامع.')}</${Def}>
          <${Ex} items=${[['<b>You</b> can buy this book everywhere.', '= This book is on sale everywhere.'], ["<b>You</b> can't park here.", '= Parking is not allowed here.']].map(([a, b]) => [a + ' <i>' + b + '</i>', ''])} />
          <${Def}>${X('<b>They/them = institutions and organizations</b>, especially the <b>government and the authorities</b>.', 'كلمة <b>they</b> أو <b>them</b> ممكن تعني <b>مؤسسة</b>، وخصوصًا <b>الحكومة والجهات المسؤولة</b>.')}</${Def}>
          <${Ex} items=${[['<b>They</b> serve good food here. Ask <b>them</b> for a cheaper ticket.', 'المطعم، وشركة الطيران.'], ["<b>They</b> don't let you smoke in here.", ''], ['<b>They</b> are going to increase taxes.', ''], ['<b>They</b> are building a new motorway.', ''], ["<b>They</b> say it's going to rain tomorrow.", 'بيقولوا هتمطر بكرة.']]} />
          <${Grow} />`),

        page(html`
          <${H2}>${t('It was, or they had?', 'كلمة It was ولا They had؟')}</${H2}>
          ${S('You met this pair in the two midterm models. The <b>verb</b> decides.', 'قابلت الجوز ده في الموديلين. <b>الفعل</b> هو اللي بيحدد.')}
          <${Two} a=${[t('Model B', 'الموديل B'), t('Children went on a picnic, <b>it was</b> a nice time. The time is <i>it</i>.', 'جملة <bdi dir="ltr"><b>It was</b> a nice time</bdi>: الوقت نفسه هو it.')]} b=${[t('Model A', 'الموديل A'), t('The children went on a picnic. <b>They had</b> a nice time. The children are <i>they</i>.', 'جملة <bdi dir="ltr"><b>They had</b> a nice time</bdi>: الأطفال هم they.')]} />
          <${H3}>${t('Correct the mistakes', 'صحّح الغلط')}</${H3}>
          <${Solve} id="sv-fix" items=${[['My brother and <b>me</b> live together.', 'I'], ['Between you and <b>I</b>, he is a liar.', 'me'], ['That is <b>hers</b> bedroom.', 'her'], ['My car is better than <b>your</b>.', 'yours']]} />
          <${Grow} />`),

        page(html`
          <${H2}>${t('Book set 1: he, she, it, we, you, they', 'تمرين الكتاب 1: ضمير الفاعل')}</${H2}>
          ${S('Page 7: "Use the correct personal pronouns. Watch the words in brackets." Say it, then tap.', 'صفحة 7: حوّل اللي بين القوسين لضمير. قول الإجابة وبعدها دوس.')}
          <${Solve} id="sv-1" items=${[['1. ... is dreaming. (George)', 'He'], ['2. ... is green. (the blackboard)', 'It'], ['3. ... are on the wall. (the posters)', 'They'], ['4. ... is running. (the dog)', 'It'], ['5. ... are watching TV. (my mother and I)', 'We'], ['6. ... are in the garden. (the flowers)', 'They'], ['7. ... is riding his bike. (Tom)', 'He'], ['8. ... is from Bristol. (Victoria)', 'She'], ['9. ... has got a brother. (Diana)', 'She'], ['10. Have ... got a computer, Mandy?', 'you']]} />
          <${Grow} />`, t('Book exercises', 'تمارين الكتاب')),

        page(html`
          <${H2}>${t('The two traps of set 1', 'فخين تمرين 1')}</${H2}>
          <${UL} items=${A ? ['رقم 5: "أنا وأمي" يبقى <b>we</b> مش they.', 'رقم 10: <b>بنكلم</b> ماندي، يبقى <b>you</b> مش she.'] : ['Item 5: "my mother and I" = <b>we</b>, not they.', 'Item 10: we speak <b>to</b> Mandy: <b>you</b>, not she.']} />
          <${H3}>${t('Set 2 (page 8): the verb decides', 'تمرين 2 (صفحة 8): بص على الفعل')}</${H3}>
          <${Solve} id="sv-2" items=${[['1. ... am sitting on the sofa.', 'I'], ['2. ... are watching TV.', 'We/You/They'], ['3. Are ... from England?', 'you/they/we'], ['4. ... is going home.', 'He/She'], ['5. ... are playing football.', 'They/We/You'], ['6. ... is a wonderful day today.', 'It'], ['7. ... are speaking English.', 'We/You/They'], ["8. Is ... Kevin's sister?", 'she'], ['9. Are ... in the cinema?', 'they/you/we']]} />
          <${Grow} />`),

        page(html`
          <${H2}>${t('Book set 3: change the underlined words', 'تمرين 3: بدّل اللي تحته خط')}</${H2}>
          <${Solve} id="sv-3" items=${[['1. The teacher always gives <u>the students</u> homework.', 'them'], ['2. I am reading the book to <u>my little sister</u>.', 'her'], ['3. The boys are riding <u>their bikes</u>.', 'them'], ['4. My father is writing a letter to <u>John</u>.', 'him'], ["5. I don't know <u>the answer</u>.", 'it'], ['6. Sally is going to <u>Anne</u>.', 'her'], ['7. Open <u>the window</u>, please.', 'it'], ['8. Can you tell <u>the people</u> the way to the airport, please?', 'them'], ['9. The books are for <u>Peter</u>.', 'him'], ['10. Can you help <u>my sister and me</u>, please?', 'us']]} />
          <${Grow} />`),

        page(html`
          ${box('watch', '<b>Set 3 traps.</b> Item 10: "my sister and <b>me</b>" includes the speaker, so <b>us</b>. Item 3: the line is under <i>their bikes</i>, not <i>the boys</i>: many things, <b>them</b>.', '<b>فخاخ تمرين 3.</b> رقم 10 "أنا وأختي" فيها المتكلم، يبقى <b>us</b>. ورقم 3 الخط تحت العجل مش الأولاد: جمع، يبقى <b>them</b>.')}
          <${H2}>${t('Set 4: is there a noun after the gap?', 'تمرين 4: فيه اسم بعد المكان؟')}</${H2}>
          <${Solve} id="sv-4a" items=${[['1. The bus stop is near ... house. (we)', 'our'], ['2. How is ... new school? (you)', 'your'], ['3. This is my bag and that is ... . (he)', 'his'], ["4. Sophia's hair is longer than ... . (I)", 'mine'], ["5. It's ... turn now. (I)", 'my']]} />
          <${Grow} />`),

        page(html`
          <${H2}>${t('Set 4, the other half', 'باقي تمرين 4')}</${H2}>
          <${Solve} id="sv-4b" items=${[['6. The bike on the right is ... . (you)', 'yours'], ['7. Which desk is ...? (we)', 'ours'], ['8. Here are ... tickets. (she)', 'her'], ['9. The children brushed ... teeth. (they)', 'their'], ['10. Our school is much nicer than ... . (they)', 'theirs']]} />
          <${UL} items=${A ? ['رقم 2: كلمة new واقفة في النص، بس الاسم school لسه موجود، يبقى <b>your</b>.', 'رقم 4 و 10 بعد than ومفيش اسم: <b>mine</b> يعني "شعري"، و <b>theirs</b> يعني "مدرستهم".'] : ['Item 2: <i>new</i> stands in the middle, but the noun <i>school</i> is still there: <b>your</b>.', 'Items 4 and 10: after <b>than</b>, no noun. <b>mine</b> = my hair, <b>theirs</b> = their school.']} />
          <${Grow} />
          <${Hand}>${t('An adjective in the middle changes nothing.', 'الصفة اللي في النص مابتغيرش حاجة.')}</${Hand}>`),

page(html`
          <${H2}>${t('Book set 5: all four forms', 'تمرين 5: الأربع أشكال مع بعض')}</${H2}>
          <${Solve} id="sv-5" items=${[['1. We can phone my grandma and ask ... . (she)', 'her'], ['2. Are ... your friends? (they)', 'they'], ['3. ... is working on ... presentation. (she)', 'She, her'], ['4. Excuse ..., can ... ask a question? (I)', 'me, I'], ['5. ... can ride ... skateboards. (they)', 'They, their'], ['6. ... is ... friend. (he)', 'He, his'], ['7. This is not ... jacket, ... was blue. (I)', 'my, mine'], ['8. ... bought it for ... . (she)', 'She, her'], ['9. These two cats are ... . (we)', 'ours'], ["10. ... don't eat potatoes because ... don't like ... . (they)", 'They, they, them']]} />
          <${Grow} />
          <${Hand}>${t('Solve each gap alone.', 'حل كل مكان لوحده.')}</${Hand}>`),

        page(html`
          ${box('watch', '<b>Set 5, item 8.</b> "She bought it for <b>her</b>": the object form after <i>for</i>. "For hers", found in a student revision, is wrong. For the same person English says <b>herself</b>, but this set asks only for the four forms.', '<b>تمرين 5 رقم 8.</b> بعد for شكل المفعول <b>her</b>. وفيه مراجعة طلبة كاتبة hers وده غلط. ولو قصدنا لنفسها بنقول <b>herself</b>، بس التمرين طالب الأربع أشكال بس.')}
          <${H2}>${t('Set 6: reflexive pronouns', 'تمرين 6: كلمات self')}</${H2}>
          <${Solve} id="sv-6" items=${[['1. Robert made this T-shirt (...).', 'himself'], ['2. Lisa did her homework (...).', 'herself'], ['3. We helped (...) to some Coke at the party.', 'ourselves'], ['4. Emma, did you take the photo by (...).', 'yourself'], ['5. I wrote this poem (...).', 'myself'], ['6. He cut (...) with the knife while he was doing the dishes.', 'himself']]} />
          <${Grow} />`),

        page(html`
          <${H2}>${t('Set 6: follow the subject', 'تمرين 6: امشي ورا الفاعل')}</${H2}>
          <${TB} cols="88px 1fr" rows=${A ? [['رقم 1 و 2 و 5', 'الـ <b>intensive</b>: تأكيد بس، وينفع تتشال.'], ['رقم 3 و 6', 'الـ <b>reflexive</b>: مفعول helped و cut.'], ['رقم 4', 'بنكلم إيما، يبقى <b>yourself</b> مش herself. وجت بعد by.']] : [['Items 1, 2, 5', '<b>intensive</b>: only emphasis, you can remove it.'], ['Items 3, 6', '<b>reflexive</b>: the object of helped and cut.'], ['Item 4', 'we speak to Emma: <b>yourself</b>, not herself. It comes after by.']]} />
          <${Def}>${X('<b>help yourself to</b> something = take it freely ‡.<br/><b>by yourself</b> = alone, without help ‡.', 'تعبيرين مفيدين ‡: <bdi dir="ltr"><b>help yourself to</b></bdi> يعني "اتفضل خد براحتك"، و <bdi dir="ltr"><b>by yourself</b></bdi> يعني "لوحدك من غير مساعدة".')}</${Def}>
          <${Grow} />
          ${talk('cust', 'Help yourself to some Coke!', 'اتفضل كولا، خد براحتك!')}
          ${talk('dev', 'Thanks. I will drink it by myself.', 'شكرًا. هشربها لوحدي <bdi dir="ltr">(by myself)</bdi>.', true)}`),

        page(html`
          <${Dumb} qa=${A ? [
            ['إزاي أعرف إن her صفة ملكية ولا مفعول؟', 'بص بعدها. فيه اسم زي <bdi dir="ltr">her bike</bdi> يبقى ملكية. مفيش زي <bdi dir="ltr">I saw her</bdi> يبقى مفعول.'],
            ['كلمة they بتبيّن رجالة ولا ستات؟', 'لأ. المذكر والمؤنث في المفرد الغايب بس. أي جمع they.'],
            ['ليه its مش ضمير ملكية؟', 'الجدول سايب الخانة فاضية. كلمة its لازم بعدها اسم، زي <bdi dir="ltr">its leg</bdi>.'],
            ['بعد between ينفع I عشان شكلها أشيك؟', 'لأ. دي حرف جر، وبعده شكل المفعول: <bdi dir="ltr">between you and me</bdi>.']
          ] : [
            ['How do I know if <i>her</i> is possessive or object?', 'Look after it. A noun (her bike): possessive adjective. No noun (I saw her): object.'],
            ['Does <i>they</i> show men or women?', 'No. Gender shows only in the 3rd person singular. Any plural is they.'],
            ['Why is <i>its</i> not a possessive pronoun?', 'The table leaves that box empty. <i>its</i> needs a noun after it: its leg.'],
            ['Can I say "between you and I"? It sounds elegant.', 'No. <i>between</i> is a preposition, so the object form follows: me.']
          ]} />
          <${Grow} />`, t('Questions', 'أسئلة')),

        page(html`
          <${Bullets} items=${A ? [
            'الضمير بيتحدد بـ <b>الاسم</b> اللي بيشيله و <b>وظيفته</b>.', 'قبل الفعل <b>فاعل</b>. بعد الفعل أو حرف الجر <b>مفعول</b>.', 'اتنين بينهم and: <b>اشطب التاني</b> واقرا.', 'فيه اسم بعدها يبقى <b>my</b>. لوحدها يبقى <b>mine</b>.', 'بعد than: زي yours و theirs و mine.', 'صفات الملكية <b>determiners</b> مش ضمائر. و it مالهاش ضمير ملكية.', 'المفرد self والجمع <b>selves</b>. مفيش hisself.', 'الـ <b>reflexive</b> مفعول ومايتشالش. الـ <b>intensive</b> تأكيد ويتشال.', 'كلمة you ممكن تعني الناس عمومًا، و they الحكومة أو مؤسسة.', 'كلمة it بتنفع للناس: في التليفون، وعلى الباب، وأول مرة نشاور.'
          ] : [
            'A pronoun depends on the <b>noun</b> it replaces and its <b>function</b>.', 'Before the verb: <b>subject</b>. After a verb or preposition: <b>object</b>.', 'Two people with and: <b>cross the other one out</b>.', 'A noun after the gap: <b>my</b>. Alone: <b>mine</b>.', 'After than: yours, theirs, mine.', 'Possessive adjectives are <b>determiners</b>. <i>it</i> has no possessive pronoun.', 'Singular -self, plural <b>-selves</b>. No "hisself".', '<b>Reflexive</b>: the object, cannot be removed. <b>Intensive</b>: emphasis, can be removed.', 'you = people in general. they = institutions, the authorities.', 'it for people: on the phone, at the door, pointing for the first time.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('Cut! That is a wrap.', 'ستوب! خلصنا التصوير.')}</${H1}>
            <${P}>${t('Every stand-in knows its place. Now test yourself (reflexive!).', 'كل دوبلير عارف مكانه. دلوقتي امتحن نفسك (دي reflexive!).')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [2], t: Date.now() } }}>${t('Take the Lecture 2 quiz', 'حل كويز المحاضرة 2')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 2, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 2, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
