// Head First chapter for English Language Lecture 1 (built on hf.js), English + Egyptian Arabic, same pages in both.
// The nine parts of speech (jobs, 8/9/10, one word in several jobs, word families), then the present simple (form, questions, negatives, seven uses).
// Every fact comes from the lecture's notes (‡ = general English, not in the course files); analogies and scenes marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.eng = H.chapters.eng || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-eng1')) {
    const s = document.createElement('style'); s.id = 'hf-css-eng1';
    s.textContent = `
.hfb .hf-eng1-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-eng1-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-eng1-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-eng1-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-eng1-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-eng1-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-eng1-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-eng1-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-eng1-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-eng1-two p{ margin:0; font-size:14px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-eng1-two p{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-eng1-ol{ margin:0; padding-left:1.4em; font-size:14.5px; line-height:1.38; color:var(--ink); } .hfb .hf-eng1-ol li{ margin:0 0 3px; }
.hfb .hf-eng1-ol li::marker{ font-weight:800; color:var(--hf-k); }
.hf-ar .hf-eng1-ol{ padding-left:0; padding-right:1.5em; font-family:"IBM Plex Sans Arabic", var(--body); font-size:14px; line-height:1.55; }
.hfb .hf-eng1-ex{ display:grid; gap:5px; border-left:4px solid var(--hf-k); background:var(--hf-grey); padding:7px 10px; }
.hfb .hf-eng1-ex p{ margin:0; font:500 14.5px/1.32 var(--body); color:var(--ink); text-align:left; } .hfb .hf-eng1-ex p b{ color:var(--hf-k); font-weight:800; }
.hfb .hf-eng1-ex p.g{ font:400 13.5px/1.45 "IBM Plex Sans Arabic", var(--body); color:var(--graphite); text-align:right; margin-top:-4px; }
.hfb .hf-eng1-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:7px; background:var(--paper); }
.hfb .hf-eng1-tabs{ display:flex; gap:4px; }
.hfb .hf-eng1-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-eng1-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-eng1-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-eng1-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-eng1-scn{ margin:0; min-height:44px; font:700 16px/1.4 var(--body); color:var(--ink); padding:9px 10px; background:var(--hf-grey); text-align:left; }
.hfb .hf-eng1-scn b{ color:var(--hf-k); }
.hfb .hf-eng1-pick{ display:grid; gap:5px; }
.hfb .hf-eng1-pick button{ font:700 14px/1.2 var(--body); min-height:34px; padding:4px 8px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; min-width:0; }
.hfb .hf-eng1-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-eng1-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-eng1-fb{ margin:0; font-size:14px; line-height:1.36; color:var(--ink); min-height:40px; } .hf-ar .hf-eng1-fb{ font-family:"IBM Plex Sans Arabic", var(--body); font-size:13.5px; line-height:1.55; }
`;
    document.head.appendChild(s);
  }

  // a set of short gaps: tap the word that fits, read why. it = { q, o: [...], a, w: [English reason, Arabic reason] }
  function Drill({ id, items, n = 3, ask }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {});
    const s = items[k], p = pick[k], right = items.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-eng1-game hf-in">
      <div className="hf-eng1-tabs" dir="ltr" role="group" aria-label="Sentences">${items.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Sentence ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-eng1-scn" dir="ltr">${H.K.T(p == null ? s.q : s.q.replace(/____/, '<b>' + s.o[s.a] + '</b>'))}</p>
      <div className="hf-eng1-pick" dir="ltr" style=${{ gridTemplateColumns: 'repeat(' + n + ', minmax(0,1fr))' }}>${s.o.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-eng1-fb">${H.K.T(p == null ? (ar ? ask[1] : ask[0]) : ar ? (p === s.a ? 'صح! ' : 'مش دي. ') + s.w[1] : (p === s.a ? 'Right: ' : 'Not that one: ') + s.w[0])}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % items.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>
        <button className="hf-btn" onClick=${() => { const r = {}; items.forEach((x, j) => { r[j] = x.a; }); setPick(r); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button>
        ${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / ${items.length}</bdi></span>`}</div></div>`;
  }

  H.chapters.eng[1] = {
    title: 'Parts of Speech and the Present Simple', kicker: 'Chapter 1', run: 'parts of speech',
    ar: { title: 'أقسام الكلام والمضارع البسيط', kicker: 'الفصل 1', run: 'أقسام الكلام' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en), L = s => '<bdi dir="ltr">' + s + '</bdi>';
      const lec = kit.course.lectures.find(l => l.n === 1), arL = (window.AR && window.AR.eng && window.AR.eng.lectures && window.AR.eng.lectures[1]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without)
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false);
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const OL = ({ items }) => html`<ol className="hf-eng1-ol hf-in" dir=${A ? 'rtl' : 'ltr'}>${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows, head, ltr }) => html`<div className="hf-eng1-tb hf-in" dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-eng1-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${T(a[1])}</p></div><div><b className="t">${T(b[0])}</b><p>${T(b[1])}</p></div></div>`;
      // English example sentences stay English; the Arabic book adds a short meaning under each
      const Ex = ({ items }) => html`<div className="hf-eng1-ex hf-in">${items.map(([en, ar], i) => html`<${React.Fragment} key=${i}><p dir="ltr">${T(en)}</p>${A && ar && html`<p className="g" dir="rtl">${T(ar)}</p>`}</${React.Fragment}>`)}</div>`;
      const exam = (...q) => html`<${Box} kind="exam">${q.map((x, i) => html`<${React.Fragment} key=${i}>${i > 0 && html`<${Gap} h=${10} />`}${x}</${React.Fragment}>`)}</${Box}>`;
      const talk = (who, en, ar, flip) => html`<${Talk} who=${who} flip=${!!flip}>${X(en, ar)}</${Talk}>`;
      const box = (kind, en, ar) => html`<${Box} kind=${kind}>${S(en, ar)}</${Box}>`;
      return [
page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Read these two sentences aloud. The same word is in both. Is it the same <b>thing</b> in both?', 'اقرا الجملتين دول بصوت عالي. نفس الكلمة موجودة في الاتنين. هل هي نفس <b>الحاجة</b> في الاتنين؟')}<${Gap} h=${6} /><${Ex} items=${[['My <b>work</b> is easy.', 'شغلي سهل.'], ['I <b>work</b> in London.', 'أنا بشتغل في لندن.']]} /></${Box}>
          ${S('In this chapter a word is not good or bad. A word has a <b>job</b>. Find the job and you find the answer.', 'في الفصل ده كل كلمة ليها <b>وظيفة</b>. اعرف الوظيفة تعرف الإجابة.')}
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('This mark means: true general English, but not written in the course files.', 'العلامة دي معناها: قاعدة إنجليزي صح، بس مش مكتوبة في ملفات المادة.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('"Ours" = our own example or joke, not the doctors\'.', 'لو كتبنا "من عندنا" يبقى المثال أو الهزار بتاعنا إحنا.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">1</span><span className="t">${A ? html`الفصل الأول<br/>أقسام الكلام والمضارع` : html`Chapter one<br/>Words and the present`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Every Word Has a Job', 'كل كلمة ليها شغلانة')}</${H1}></div>
          ${talk('mgr', 'Next! Name and job, please.', 'اللي بعده! الاسم والوظيفة لو سمحت.')}
          ${talk('dev', 'My name is <i>well</i>. I have three jobs. Is that a problem?', 'أنا اسمي <i>well</i>، وعندي تلات وظايف. فيها مشكلة؟', true)}
          <${P}>${X('In this chapter: the <b>nine parts of speech</b> and how to spot each one, then the <b>present simple</b>: its form, its questions and negatives, and its uses.', 'في الفصل ده: <b>أقسام الكلام التسعة</b> وإزاي تعرف كل واحد، وبعدها <b>المضارع البسيط</b>: شكله وسؤاله ونفيه واستخداماته.')}</${P}>
          <${Grow} />
          <${Hand}>${t('The interview is our joke. The three jobs are real.', 'الانترفيو هزار من عندنا، بس التلات وظايف بجد.')}</${Hand}>`, t('Why English?', 'ليه إنجليزي؟')),

        page(html`
          <${H1}>${t('Why learn a foreign language?', 'ليه نتعلم لغة أجنبية؟')}</${H1}>
          <${Def}>${X('It is all about learning how to truly <b>communicate and connect with others</b>: an incredibly important <b>life skill</b> that can only be cultivated by <b>interacting with people</b>.', 'الهدف إنك <b>تتواصل بجد مع الناس</b>. دي مهارة مهمة جدًا في الحياة <bdi dir="ltr">(life skill)</bdi>، ومش بتكبر غير <b>بالتعامل مع الناس</b>.')}</${Def}>
          ${S('When you master a language, you do four things <b>on the spot and in a timely manner</b>:', 'لما تتقن لغة بتعمل أربع حاجات <b>في ساعتها ومن غير تأخير</b>:')}
          <${OL} items=${A ? ['<b>تفهم</b> اللي بيتقال.', '<b>تفتكر</b> الكلمات والقواعد المناسبة.', '<b>تحطهم</b> في السياق الصح.', '<b>ترد</b>.'] : ['<b>Understand</b> what someone is saying.', '<b>Recall</b> the proper vocab and grammar.', '<b>Put</b> them into the proper context.', '<b>Reply</b> back.']} />
          ${S('<b>In the exams:</b> 7 of the 20 choices of Final 2024/25 came from this lecture, and both midterm models asked from it too. You will meet every one of them here.', '<b>في الامتحانات:</b> 7 من الـ 20 سؤال في فاينال 2024/25 من المحاضرة دي، والموديلين بتوع الميدتيرم سألوا منها برضه. هتقابلهم كلهم هنا.')}
          <${Grow} />
          <${Hand} big=${true}>${t('The slide calls it your "new superhuman power".', 'السلايد مسمية ده "قوة خارقة".')}</${Hand}>`),

        page(html`
          <${H1}>${t('Nine jobs, two names', 'تسع وظايف واسمين')}</${H1}>
          <${Def}>${X('English words fall into <b>9 basic types</b> called "<b>parts of speech</b>" or "<b>word classes</b>".', 'كلمات الإنجليزي <b>9 أنواع أساسية</b> اسمها <b>parts of speech</b> أو <b>word classes</b>. الاسمين نفس المعنى.')}</${Def}>
          <${H3}>${t('Why recognize them?', 'ليه لازم نعرفهم؟')}</${H3}>
          <${OL} items=${A ? ['عشان <b>تحلل</b> الجملة <b>وتفهمها</b>.', 'عشان <b>تركّب</b> جمل صح بنفسك.'] : ['It helps you to <b>analyze</b> sentences and <b>understand</b> them.', 'It helps you to <b>construct</b> good sentences.']} />
          ${box('watch', 'Learn each part by its <b>job</b>, not only by its word list. The same word can do different jobs in different sentences.', 'احفظ كل قسم <b>بوظيفته</b> مش بلستة الكلمات بس. نفس الكلمة ممكن تغيّر وظيفتها من جملة لجملة.')}
          <${Grow} />
          ${talk('dev', 'In Arabic we have three: noun, verb, particle.', 'في العربي عندنا تلاتة بس: اسم وفعل وحرف.')}
          ${talk('lens', 'English just cuts the same cake into more pieces.', 'الإنجليزي قطّع نفس التورتة حتت أكتر، بس كده.', true)}`, t('The nine parts', 'الأقسام التسعة')),

        page(html`
          <${H2}>${t('The team, players 1 to 5', 'الفريق: من 1 لـ 5')}</${H2}>
          <${TB} cols=${A ? '88px 1fr' : '92px 1fr'} head=${true} rows=${A ? [['القسم', 'وظيفته وكلماته'], ['1. Verb', 'بيعبر عن <b>حدث أو حالة</b><span class="ltr">be, have, do, like, work, sing, can, must</span>'], ['2. Noun', '<b>شيء أو شخص</b><span class="ltr">pen, dog, work, music, town, London, teacher, John</span>'], ['3. Adjective', '<b>بتوصف اسم</b><span class="ltr">good, big, red, well, interesting</span>'], ['4. Determiner', '<b>بيحدد الاسم</b><span class="ltr">a/an, the, 2, some, many</span>'], ['5. Adverb', 'بيوصف <b>فعل أو صفة أو adverb</b><span class="ltr">quickly, silently, well, badly, very, really</span>']]
            : [['Part', 'Its job, and the words on the slide'], ['1. Verb', 'expresses <b>action or state</b><br/><i>be, have, do, like, work, sing, can, must</i>'], ['2. Noun', 'expresses <b>thing or person</b><br/><i>pen, dog, work, music, town, London, teacher, John</i>'], ['3. Adjective', '<b>describes a noun</b><br/><i>good, big, red, well, interesting</i>'], ['4. Determiner', '<b>limits or "determines" a noun</b><br/><i>a/an, the, 2, some, many</i>'], ['5. Adverb', '<b>describes a verb, adjective or adverb</b><br/><i>quickly, silently, well, badly, very, really</i>']]} />
          <${Grow} />
          <${Hand}>${t('"well" is in two rows already. Keep an eye on it.', 'كلمة well ظهرت في صفين لحد دلوقتي. حط عينك عليها.')}</${Hand}>`),

        page(html`
          <${H2}>${t('The team, players 6 to 9', 'الفريق: من 6 لـ 9')}</${H2}>
          <${TB} cols=${A ? '98px 1fr' : '102px 1fr'} head=${true} rows=${A ? [['القسم', 'وظيفته وكلماته'], ['6. Pronoun', '<b>بيحل محل اسم</b><span class="ltr">I, you, he, she</span>'], ['7. Preposition', '<b>بيربط الاسم بكلمة تانية</b><span class="ltr">to, at, after, on</span>'], ['8. Conjunction', '<b>بتوصل جمل أو كلمات</b><span class="ltr">and, but, when</span>'], ['9. Interjection', '<b>صرخة قصيرة</b>، ساعات بتدخل في الجملة<span class="ltr">oh!, ouch!, hi!, well</span>']]
            : [['Part', 'Its job, and the words on the slide'], ['6. Pronoun', '<b>replaces a noun</b><br/><i>I, you, he, she</i>'], ['7. Preposition', '<b>links a noun to another word</b><br/><i>to, at, after, on</i>'], ['8. Conjunction', '<b>joins clauses or sentences or words</b><br/><i>and, but, when</i>'], ['9. Interjection', '<b>short exclamation</b>, sometimes inserted into a sentence<br/><i>oh!, ouch!, hi!, well</i>']]} />
          <${Grow} />
          ${box('brain', 'Cover the right side with your hand. Say the job of each of the nine. The two that everyone forgets: <b>determiner</b> and <b>interjection</b>.', 'غطّي الناحية التانية بإيدك وقول وظيفة كل واحد من التسعة. الاتنين اللي بيتنسوا دايمًا: الـ <b>determiner</b> والـ <b>interjection</b>.')}`),

        page(html`
          <${H1}>${t('Verb and noun', 'الفعل والاسم')}</${H1}>
          <${Def}>${X('A <b>verb</b> expresses an <b>action</b> (work, sing) or a <b>state</b> (be, have, like).', 'الـ <b>verb</b> بيعبر عن <b>حدث</b> زي work و sing، أو <b>حالة</b> زي be و have و like.')}</${Def}>
          <${Ex} items=${[['I <b>like</b> playing tennis.', 'بحب ألعب تنس.'], ['He <b>is</b> a student.', 'هو طالب. (لازم فعل، ماينفعش من غير is)']]} />
          <${Def}>${X('A <b>noun</b> expresses a <b>thing or person</b>. Names of people and places (John, London) are nouns too.', 'الـ <b>noun</b> <b>شيء أو شخص</b>. وأسماء الناس والبلاد زي John و London أسماء برضه.')}</${Def}>
          <${Ex} items=${[['<b>Ahmed</b> is late.', 'أحمد متأخر.'], ['The <b>food</b> is delicious.', 'الأكل لذيذ.']]} />
          ${S('You cannot touch <i>music</i> or <i>work</i>, but they are nouns too. So is <b>publicity</b> (making something known to the public ‡).', 'مش بتقدر تلمس <i>music</i> ولا <i>work</i>، بس هم أسماء برضه. وزيهم <b>publicity</b> (الدعاية ‡).')}
          <${Grow} />`, t('Verb and noun', 'الفعل والاسم')),

        page(html`
          <${H1}>${t('The adjective', 'الصفة')}</${H1}>
          <${Def}>${X('An <b>adjective</b> <b>describes a noun</b>: good, big, red, well, interesting.', 'الـ <b>adjective</b> <b>بتوصف اسم</b>: good و big و red و well و interesting.')}</${Def}>
          ${S('It has <b>two places</b>: before the noun, or after <i>be</i>.', 'ليها <b>مكانين</b>: قبل الاسم (عكس العربي!)، أو بعد فعل be.')}
          <${Ex} items=${[['He is a <b>good</b> player.', 'هو لاعب كويس.'], ['The food is <b>delicious</b>.', 'الأكل لذيذ.']]} />
          ${box('watch', 'No plural for adjectives ‡: one big snake, two <b>big</b> snakes. Never "bigs".', 'الصفة <b>مش بتتجمع</b> ‡: تعبان كبير <bdi dir="ltr">big snake</bdi>، وتعبانين كبار <bdi dir="ltr">two big snakes</bdi>. مفيش حاجة اسمها bigs.')}
          <${Grow} />
          <${Hand}>${t('In English the description walks in first, then the thing.', 'في الإنجليزي الوصف بيدخل الأول، وبعده الحاجة.')}</${Hand}>`, t('Adjective and determiner', 'الصفة والمحدد')),

        page(html`
          <${H1}>${t('The determiner', 'المحدد')}</${H1}>
          <${Def}>${X('A <b>determiner</b> <b>limits or "determines" a noun</b>: a/an, the, 2, some, many. It tells you <b>which one</b> or <b>how many</b>.', 'الـ <b>determiner</b> <b>بيحدد الاسم</b>: <bdi dir="ltr">a/an, the, 2, some, many</bdi>. بيقولك <b>أنهي واحد</b> أو <b>كام واحد</b>.')}</${Def}>
          <${Ex} items=${[['I have <b>a</b> car.', 'عندي عربية (واحدة بس).'], ['I have <b>many</b> friends.', 'عندي أصحاب كتير (مش واحد).']]} />
          <${Two} a=${[L('a, an'), t('Only with <b>one</b> thing: a car.', 'مع <b>المفرد</b> بس: <bdi dir="ltr">a car</bdi>.')]} b=${[L('two, some, many'), t('With a <b>plural</b> noun: two cars.', 'مع <b>الجمع</b>: <bdi dir="ltr">two cars</bdi>.')]} />
          ${S('<b>Adjective or determiner?</b> The adjective says what the noun is <b>like</b> (new, big). The determiner says <b>which</b> or <b>how many</b>, and it comes first: <b>two new cars</b>.', '<b>صفة ولا محدد؟</b> الصفة بتقول الاسم <b>شكله إيه</b> (new و big). والمحدد بيقول <b>أنهي أو كام</b>، وبييجي الأول: <bdi dir="ltr"><b>two new cars</b></bdi>.')}
          <${Grow} />
          <${Hand}>${t('Look for the -s on the noun before you choose.', 'بص على الـ s في آخر الاسم قبل ما تختار.')}</${Hand}>`),

        page(html`${exam(mq('q-pub', /"publicity"/), mq('q-cars', /^He has bought/))}`),

page(html`
          <${H1}>${t('The adverb', 'الـ adverb')}</${H1}>
          <${Def}>${X('An <b>adverb</b> <b>describes a verb, an adjective or another adverb</b>: quickly, silently, well, badly, very, really.', 'الـ <b>adverb</b> <b>بيوصف فعل أو صفة أو adverb تاني</b>: quickly و silently و well و badly و very و really.')}</${Def}>
          <${Ex} items=${[['When he is <b>very</b> hungry, he eats <b>quickly</b>.', 'لما بيكون جعان <b>جدًا</b> بياكل <b>بسرعة</b>.']]} />
          <${UL} items=${A ? ['كلمة <i>very</i> بتوصف الصفة <i>hungry</i>.', 'كلمة <i>quickly</i> بتوصف الفعل <i>eats</i>.', 'وفي <bdi dir="ltr">He eats very quickly</bdi> كلمة <i>very</i> بتوصف <i>quickly</i>، يعني adverb بيوصف adverb.'] : ['<i>very</i> describes the adjective <i>hungry</i>.', '<i>quickly</i> describes the verb <i>eats</i>.', 'In "He eats very quickly", <i>very</i> describes <i>quickly</i>: an adverb describes an adverb.']} />
          ${box('watch', 'An adverb does <b>not</b> describe a noun. That is the adjective\'s job.', 'الـ adverb <b>مش</b> بيوصف اسم. دي شغلانة الصفة.')}
          <${Grow} />`, t('The adverb', 'الـ adverb')),

        page(html`<${Fig} name="en-describes" head=${t('Follow the arrow', 'امشي ورا السهم')} />`),

        page(html`
          <${Fireside} sub=${t('Tonight: Adjective and Adverb argue about -ly.', 'الليلة: الصفة والـ adverb بيتخانقوا على الـ ly.')} />
          <${Chat} names=${[t('Adjective', 'الصفة'), t('Adverb', 'الـ adverb')]} lines=${A ? [
            [0, 'أنا كنت هنا الأول. إنت مجرد أنا وزيادة <bdi dir="ltr">-ly</bdi>.'], [1, 'والـ <bdi dir="ltr">-ly</bdi> دي بتفتحلي أبواب. إنت بتوصف أسماء وبس.'], [0, 'كفاية عليّ: <bdi dir="ltr">a quick reader</bdi>. وصفت القارئة.'], [1, 'وأنا <bdi dir="ltr">She reads quickly</bdi>. وصفت القراية نفسها.'], [0, 'طب و <i>friendly</i> ‡؟ فيها <bdi dir="ltr">-ly</bdi> وهي صفة زيي!'], [1, 'غلطة وتعدّي. اسأل دايمًا: بنوصف <b>إيه</b>؟'], [0, 'ومين الـ adverb بتاع <i>good</i>؟'], [1, 'اسمه <b>well</b>. وماتجيبش سيرة goodly.']
          ] : [
            [0, 'I was here first. You are just me plus -ly.'], [1, 'That -ly opens doors. You only describe nouns.'], [0, 'It is enough: "a quick reader". I described the reader.'], [1, 'And I: "She reads quickly". I described the reading.'], [0, 'What about <i>friendly</i> ‡? It has -ly and it is an adjective, like me!'], [1, 'Fine. So always ask <b>what</b> we describe.'], [0, 'And the adverb of <i>good</i>?'], [1, 'It is <b>well</b>. Never say "goodly".']
          ]} />
          <${Grow} />
          <${Hand}>${t('Describes a noun: adjective. Describes a verb: adverb.', 'بيوصف اسم يبقى صفة. بيوصف فعل يبقى adverb.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Pronoun and preposition', 'الضمير وحرف الجر')}</${H2}>
          <${Def}>${X('A <b>pronoun</b> <b>replaces a noun</b>: I, you, he, she.', 'الـ <b>pronoun</b> <b>بيحل محل اسم</b>: I و you و he و she.')}</${Def}>
          <${Ex} items=${[['Tara is Indian. <b>She</b> is beautiful.', 'تارا هندية. هي جميلة.'], ['Ahmed likes playing chess. <b>He</b> won the last competition.', 'أحمد بيحب الشطرنج. هو كسب آخر مسابقة.']]} />
          <${Def}>${X('A <b>preposition</b> <b>links a noun to another word</b>: to, at, after, on.', 'الـ <b>preposition</b> <b>بيربط الاسم بكلمة تانية</b>: to و at و after و on.')}</${Def}>
          <${Ex} items=${[['We went <b>to</b> school <b>on</b> Monday.', 'رحنا المدرسة يوم الاتنين.']]} />
          ${S('<i>to</i> shows <b>direction</b>, <i>on</i> shows <b>time</b>.', 'هنا <i>to</i> <b>اتجاه</b>، و <i>on</i> <b>وقت</b>.')}
          <${Grow} />
          <${Hand}>${t('Lecture 2 is all about pronouns.', 'المحاضرة 2 كلها عن الضمائر.')}</${Hand}>`, t('Small words', 'الكلمات الصغيرة')),

        page(html`${exam(mq('q-advdesc', /^Adverbs may be used/), mq('q-prep', /indicate direction, time/))}`),

        page(html`
          <${H2}>${t('Conjunction and interjection', 'أداة الربط وكلمة التعجب')}</${H2}>
          <${Def}>${X('A <b>conjunction</b> <b>joins clauses or sentences or words</b>: and, but, when.', 'الـ <b>conjunction</b> <b>بتوصل جمل أو كلمات</b>: and و but و when.')}</${Def}>
          <${Ex} items=${[["I like dogs <b>but</b> I don't like cats.", 'وصلت جملتين (clauses).'], ['I like cats <b>and</b> dogs.', 'وصلت كلمتين.']]} />
          <${Def}>${X('An <b>interjection</b> is a <b>short exclamation</b>, sometimes inserted into a sentence: oh!, ouch!, hi!, well.', 'الـ <b>interjection</b> <b>صرخة قصيرة</b> ممكن تدخل في الجملة: <bdi dir="ltr">oh!, ouch!, hi!, well</bdi>.')}</${Def}>
          <${Ex} items=${[['<b>Ouch!</b> That hurts!', 'آي! ده بيوجع!'], ['<b>Hi!</b> How are you?', 'أهلًا! إزيك؟']]} />
          <${Grow} />`),

        page(html`
          <${H2}>${t('Who does what?', 'مين بيعمل إيه؟')}</${H2}>
          ${S('Tap a part on the left, then its job on the right.', 'دوس على القسم، وبعدها على وظيفته.')}
          <${Match} id="m-jobs" left=${['Noun', 'Adjective', 'Determiner', 'Adverb', 'Pronoun', 'Preposition', 'Conjunction', 'Interjection']}
            right=${A ? ['صرخة قصيرة', 'بيحل محل اسم', 'بيوصف فعل أو صفة أو adverb', 'شيء أو شخص', 'بتوصل جمل أو كلمات', 'بتوصف اسم', 'بيربط اسم بكلمة تانية', 'بيحدد الاسم'] : ['is a short exclamation', 'replaces a noun', 'describes a verb, adjective or adverb', 'is a thing or a person', 'joins clauses or words', 'describes a noun', 'links a noun to another word', 'limits a noun']} answer=${[3, 5, 7, 2, 1, 6, 4, 0]} />
          <${Grow} />
          <${Hand}>${t('The ninth is the verb: action or state.', 'التاسع هو الفعل: حدث أو حالة.')}</${Hand}>`),

        page(html`
          <${H1}>${t('8, 9 or 10?', 'تمانية ولا تسعة ولا عشرة؟')}</${H1}>
          <${P}>${X('Some sources say <b>8</b> parts of speech, others say <b>10</b>. This course uses <b>9</b>.', 'فيه مراجع بتقول <b>8</b> أقسام، وغيرها <b>10</b>. إحنا ماشيين على <b>9</b>.')}</${P}>
          <${Two} a=${[t('How to get 10', 'العشرة بتيجي إزاي'), t('Cut the verb in two: <b>lexical</b> verbs (work, like, run) and <b>auxiliary</b> verbs (be, have, must).', 'قسّم الفعل نوعين: <b>lexical</b> زي work و like و run، و <b>auxiliary</b> (مساعد) زي be و have و must.')]}
            b=${[t('How to get 8', 'التمانية بتيجي إزاي'), t('Count <b>determiners</b> as <b>adjectives</b>, not as a separate part.', 'اعتبر الـ <b>determiners</b> <b>صفات</b>، مش قسم لوحدها.')]} />
          <${Grow} />
          ${talk('dev', 'So who is right?', 'طب مين فيهم الصح؟')}
          ${talk('lens', 'All of them. They cut the same words in different ways. In your exam: 9.', 'كلهم. نفس الكلمات بس التقسيم مختلف. في امتحانك: 9.', true)}`, t('8, 9 or 10?', '8 ولا 9 ولا 10؟')),

        page(html`<${Fig} name="en-colour-parts" head=${t('The slide\'s sentence: now you colour it', 'جملة السلايد: لوّنها إنت')} />`),

        page(html`
          <${H2}>${t('The full solution', 'الحل كامل')}</${H2}>
          <${TB} cols=${A ? '64px 104px 1fr' : '64px 104px 1fr'} rows=${A ? [['Well!', 'interjection', 'صرخة قبل الجملة'], ['She', 'pronoun', 'بدل اسم بنت أو ست'], ['likes', 'verb', 'حالة'], ['big', 'adjective', 'بتوصف snakes'], ['snakes', 'noun', 'اسم حيوان'], ['but', 'conjunction', 'بتوصل الجملتين'], ['I', 'pronoun', 'بدل اسم المتكلم'], ['hate', 'verb', 'حالة'], ['them', 'pronoun', 'بدل <bdi dir="ltr">big snakes</bdi>']]
            : [['Well!', 'interjection', 'an exclamation before the sentence'], ['She', 'pronoun', 'replaces a girl\'s name'], ['likes', 'verb', 'a state'], ['big', 'adjective', 'describes snakes'], ['snakes', 'noun', 'a thing (an animal)'], ['but', 'conjunction', 'joins the two clauses'], ['I', 'pronoun', 'replaces the speaker'], ['hate', 'verb', 'a state'], ['them', 'pronoun', 'replaces "big snakes"']]} />
          ${S('Only <b>6 of the 9</b> are here: no determiner, no adverb, no preposition. <b>She</b> and <b>them</b> are both pronouns: subject and object.', 'فيها <b>6 من التسعة</b> بس: مفيش determiner ولا adverb ولا preposition. و <b>She</b> و <b>them</b> ضمائر: فاعل ومفعول.')}`),

page(html`${exam(mq('q-well', /sentence, Well is an/), mq('q-them', /sentence, them is a/))}`),

        page(html`
          <${H1}>${t('One word, many jobs', 'كلمة واحدة وكذا شغلانة')}</${H1}>
          <${P}>${X('Many words have more than one part of speech. Look at the <b>job in the sentence</b>.', 'كلمات كتير بتنفع في أكتر من قسم. بص على <b>وظيفتها في الجملة</b>.')}</${P}>
          <${TB} cols="62px 1fr" rows=${A ? [['work', '<b>اسم</b> بعد my<span class="ltr">My work is easy.</span>'], ['work', '<b>فعل</b> بعد الفاعل I<span class="ltr">I work in London.</span>'], ['but', '<b>conjunction</b> يعني "لكن"، بتوصل جملتين<span class="ltr">John came but Mary didn\'t come.</span>'], ['but', '<b>preposition</b> يعني "ما عدا"، وبعدها اسم<span class="ltr">Everyone came but Mary.</span>']]
            : [['work', '<b>noun</b>, after my<br/>My work is easy.'], ['work', '<b>verb</b>, after the subject I<br/>I work in London.'], ['but', '<b>conjunction</b>: joins two clauses<br/>John came but Mary didn\'t come.'], ['but', '<b>preposition</b>: means "except"<br/>Everyone came but Mary.']]} />
          <${Two} a=${[t('Preposition', 'حرف الجر'), t('A <b>noun or pronoun</b> follows: after <b>school</b>.', 'بعده <b>اسم أو ضمير</b>: <bdi dir="ltr">after <b>school</b></bdi>.')]} b=${[t('Conjunction', 'أداة الربط'), t('A <b>whole clause</b> with its verb can follow: when <b>he is hungry</b>.', 'ممكن بعدها <b>جملة بفعلها</b>: <bdi dir="ltr">when <b>he is hungry</b></bdi>.')]} />
          <${Grow} />`, t('Many jobs', 'كذا وظيفة')),

        page(html`
          <${H2}>${t('An interview with "well"', 'لقاء مع well')}</${H2}>
          <${Interview} title=${t('The word with three jobs', 'الكلمة أم تلات وظايف')} sub=${t('Our interview, the slide\'s sentences', 'اللقاء من عندنا، والجمل من السلايد')} lines=${A ? [
            ['إحنا', 'بتشتغلي إيه الصبح؟'], ['ويل', 'الصبح أنا <b>صفة</b>، عن الصحة:<span class="ltr">Are you well?</span>'], ['إحنا', 'وبعد الضهر؟'], ['ويل', 'أنا <b>adverb</b>، بوصف الفعل:<span class="ltr">She speaks well.</span>'], ['إحنا', 'وبالليل؟'], ['ويل', 'بقف لوحدي وأصرخ، <b>interjection</b>:<span class="ltr">Well! That\'s expensive!</span>']
          ] : [['Us', 'What do you do in the morning?'], ['Well', 'I am an <b>adjective</b>, about health: "Are you well?"'], ['Us', 'And after lunch?'], ['Well', 'I am an <b>adverb</b>. I describe the verb: "She speaks well."'], ['Us', 'And at night?'], ['Well', 'I stand alone and shout: <b>interjection</b>! "Well! That\'s expensive!"']]} />
          <${Def}>${X('<b>afternoon</b> is a <b>noun</b>: We ate in the afternoon. In <b>afternoon tea</b> it describes another noun: a <b>noun acting as adjective</b>.', 'كلمة <b>afternoon</b> <b>اسم</b> (بعد الضهر). لكن في <bdi dir="ltr"><b>afternoon tea</b></bdi> وصفت اسم تاني، فاسمها <span class="ltr"><b>noun acting as adjective</b></span>')}</${Def}>
          <${Grow} />`),

        page(html`<${Fig} name="en-word-jobs" head=${t('Guess first, then tap', 'خمّن الأول، وبعدها دوس')} />`),

        page(html`${exam(mq('q-but', /^"Everyone came but Mary/), mq('q-aft', /^"We had afternoon tea/))}`),

        page(html`
          <${H1}>${t('Spot the part in two steps', 'اعرف القسم في خطوتين')}</${H1}>
          <${H3}>${t('Step 1: the place', 'الخطوة الأولى: المكان')}</${H3}>
          <${TB} cols="1fr 1fr" rows=${A ? [['بعد a أو the أو my', 'اسم، أو صفة وبعدها اسم'], ['بعد الفاعل', 'فعل'], ['قبل الاسم', 'صفة أو محدد'], ['بعد فعل حركة، بمعنى "إزاي"', 'كلمة adverb']] : [['After a / the / my', 'a noun, or adjective + noun'], ['After a subject', 'a verb'], ['Before a noun', 'an adjective or a determiner'], ['After an action verb, saying how', 'an adverb']]} />
          <${H3}>${t('Step 2: the ending ‡', 'الخطوة التانية: نهاية الكلمة ‡')}</${H3}>
          <${TB} cols="118px 1fr" rows=${A ? [['-ity, -tion, -ness, -ment', '<b>اسم</b><span class="ltr">publicity, information, happiness, government</span>'], ['-ful, -ous, -ive, -able', '<b>صفة</b><span class="ltr">powerful, dangerous, expensive, comfortable</span>'], ['-ly', '<b>غالبًا adverb</b><span class="ltr">quickly, silently, badly, powerfully</span>']] : [['-ity, -tion, -ness, -ment', '<b>noun</b>: publicity, information, happiness, government'], ['-ful, -ous, -ive, -able', '<b>adjective</b>: powerful, dangerous, expensive, comfortable'], ['-ly', '<b>usually an adverb</b>: quickly, silently, badly, powerfully']]} />
          <${Grow} />
          <${Hand}>${t('Endings are signs, not laws.', 'النهايات علامات مش قوانين.')}</${Hand}>`, t('Exam skill', 'مهارة الامتحان')),

        page(html`<${Fig} name="en-word-family" head=${t('Climb the ladder', 'اطلع السلم')} />`),

        page(html`${exam(mq('q-areu', /^"Are you well/), mq('q-power', /adverb of the word "power"/))}`),

        page(html`
          <${H2}>${t('Sharpen your pencil: which form?', 'امسك القلم: أنهي شكل؟')}</${H2}>
          <${Drill} id="d-form" n=${2} ask=${['Which form fits? First: what does the gap describe?', 'أنهي شكل ينفع؟ اسأل الأول: المكان ده بيوصف إيه؟']} items=${[
            { q: 'This road is very ____ at night.', o: ['danger', 'dangerous', 'dangerously', 'endanger'], a: 1, w: ['after is, it describes the noun road, so an adjective.', 'جت بعد is وبتوصف الاسم road، يبقى صفة.'] },
            { q: 'The team finished the project ____.', o: ['success', 'successful', 'successfully', 'succeed'], a: 2, w: ['it says how they finished, so an adverb.', 'بتقول خلصوا إزاي، يبقى adverb.'] },
            { q: 'He drives ____.', o: ['good', 'well', 'goodly', 'goods'], a: 1, w: ['it describes the verb drives, and the adverb of good is well.', 'بتوصف الفعل drives، والـ adverb بتاع good هو well.'] },
            { q: 'She is a ____ reader.', o: ['quickly', 'quick', 'more quickly', 'very quickly'], a: 1, w: ['it stands before the noun reader, so an adjective.', 'جت قبل الاسم reader، يبقى صفة.'] },
            { q: 'We need ____ for the show.', o: ['publicity', 'public', 'publicly', 'very public'], a: 0, w: ['it is the thing we need, so a noun. Remember -ity.', 'دي الحاجة اللي محتاجينها، يبقى اسم. افتكر النهاية ity.'] }]} />
          <${Grow} />
          <${Hand}>${t('Our own sentences.', 'الجمل دي من عندنا.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Part two: the present simple', 'النص التاني: المضارع البسيط')}</${H1}>
          <${Def}>${X('The present tense is the <b>base form</b> of the verb. With the <b>third person singular (she/he/it)</b> we add an <b>-s</b>.', 'المضارع هو <b>الفعل زي ما هو</b> <bdi dir="ltr">(base form)</bdi>. ومع <b>المفرد الغايب he و she و it</b> بنزود <b>s</b>.')}</${Def}>
          <${Ex} items=${[['I <b>work</b> in London.', 'أنا بشتغل في لندن.'], ['She work<b>s</b> in London.', 'هي بتشتغل في لندن.']]} />
          <${TB} ltr=${true} cols="1.4fr 1fr 1fr 1fr" head=${true} rows=${[['Subject', 'work', 'have', 'be'], ['I', 'work', 'have', 'am'], ['you, we, they', 'work', 'have', 'are'], ['he, she, it', '<b>works</b>', '<b>has</b>', '<b>is</b>']]} />
          <${Grow} />
          ${talk('dev', 'Arabic changes the verb for everyone. English changes one letter for three people.', 'العربي بيغيّر الفعل مع كل واحد. الإنجليزي بيغيّر حرف واحد لتلاتة بس.')}`, t('Present simple', 'المضارع البسيط')),

page(html`
          <${H2}>${t('Turn the subject into a pronoun', 'حوّل الفاعل لضمير')}</${H2}>
          <${Two} a=${[t('A name or one thing', 'اسم أو مفرد'), t('= he, she or it: <b>Sally runs</b>.', 'يعني he أو she أو it: <bdi dir="ltr"><b>Sally runs</b></bdi>.')]} b=${[t('A plural noun', 'اسم جمع'), t('= they: <b>Teenagers use</b>.', 'يعني they: <bdi dir="ltr"><b>Teenagers use</b></bdi>.')]} />
          ${box('watch', '<b>The s trap.</b> On a noun, -s means plural. On a verb, -s means singular. So usually only <b>one</b> of the two has it.', '<b>فخ الـ s.</b> على الاسم معناها جمع، وعلى الفعل معناها مفرد. فغالبًا <b>واحد بس</b> فيهم بياخدها.')}
          <${Ex} items=${[['The boy run<b>s</b>.', 'الولد بيجري.'], ['The boy<b>s</b> run.', 'الأولاد بيجروا.']]} />
          <${Grow} />
          <${Hand}>${t('One -s, and they fight over it.', 'الـ s واحدة، والاتنين بيتخانقوا عليها.')}</${Hand}>`),

        page(html`${exam(mq('q-teen', /^Teenagers/), mq('q-sally', /^Sally/))}`),

        page(html`
          <${H2}>${t('How to write the -s ‡', 'الـ s بتتكتب إزاي ‡')}</${H2}>
          <${TB} cols="1fr 1fr" head=${true} rows=${A ? [['آخر الفعل', 'بيبقى'], ['أغلب الأفعال', 'بنزود s<span class="ltr">runs, plays</span>'], ['آخره s أو sh أو ch أو x أو o', 'بنزود es<span class="ltr">watches, goes, does</span>'], ['حرف ساكن وبعده y', 'بتبقى ies<span class="ltr">study, studies</span>'], ['حرف متحرك وبعده y', 'الـ y بتفضل<span class="ltr">plays</span>'], ['have', 'شاذ<span class="ltr">has</span>']] : [['The verb ends in', 'It becomes'], ['most verbs', '-s: runs, plays'], ['-s, -sh, -ch, -x, -o', '-es: watches, goes, does'], ['consonant + y', '-ies: study, studies'], ['vowel + y', 'keeps the y: plays'], ['have', 'has']]} />
          <${H3}>${t('And be is special', 'وفعل be شاذ')}</${H3}>
          <${Ex} items=${[["I'<b>m</b> a student.", 'أنا طالب.'], ["I'<b>m</b> nineteen years old.", 'عندي 19 سنة. (بنستخدم be مش have)']]} />
          <${Grow} />
          <${Hand}>${t('I am, he/she/it is, you/we/they are.', 'المتكلم am، والمفرد is، والباقي are.')}</${Hand}>`),

        page(html`
          ${box('watch', 'After <b>should, can, must</b> and <b>will</b> the verb stays in the <b>base form</b>, whatever the subject is ‡: She should <b>talk</b>, he can <b>swim</b>.', 'بعد <b>should و can و must و will</b> الفعل ييجي <b>من غير أي زيادة</b> مهما كان الفاعل ‡: <bdi dir="ltr">She should <b>talk</b></bdi> و <bdi dir="ltr">he can <b>swim</b></bdi>.')}
          ${exam(mq('q-neither', /^Neither you nor your sister/))}`),

        page(html`
          <${H1}>${t('Asking: do or does?', 'السؤال: do ولا does؟')}</${H1}>
          <${Def}>${X('<b>Does</b> is for the third person singular (she/he/it). <b>Do</b> is for the others.', 'كلمة <b>does</b> مع المفرد الغايب he و she و it. و <b>do</b> مع الباقي.')}</${Def}>
          <${Ex} items=${[['<b>Do</b> you play the piano?', 'بتعزف بيانو؟'], ['<b>Does</b> Jack play football?', 'جاك بيلعب كورة؟'], ['<b>Do</b> Rita and Angela live in Manchester?', 'اتنين يعني they، فأخدنا do.']]} />
          ${box('watch', 'After do/does the main verb goes back to the <b>base form</b>. Not "Does Jack plays". The -s has moved to do<b>es</b>.', 'بعد do و does الفعل بيرجع <b>من غير s</b>. ماينفعش <bdi dir="ltr">Does Jack plays</bdi>. الـ s اتنقلت لـ does خلاص.')}
          <${Grow} />`, t('Questions', 'السؤال')),

        page(html`
          <${H2}>${t('Where, what, when', 'كلمات السؤال')}</${H2}>
          <${Def}>${X('question word + do/does + subject + base verb', 'الترتيب ثابت:<span class="ltr">question word + do/does + subject + base verb</span>')}</${Def}>
          <${Ex} items=${[['Where <b>do</b> you <b>live</b>?', 'ساكن فين؟'], ['Where <b>does</b> he <b>come</b> from?', 'هو منين؟'], ['Where <b>do</b> they <b>work</b>?', 'بيشتغلوا فين؟'], ['Where <b>do</b> Angela and Rita <b>live</b>?', 'أنجيلا وريتا ساكنين فين؟'], ['What <b>does</b> Angela <b>do</b>?', 'أنجيلا بتشتغل إيه؟'], ['When <b>does</b> Rita usually <b>get up</b>?', 'ريتا بتصحى إمتى عادةً؟']]} />
          <${Grow} />
          ${S('In "What <b>does</b> Angela <b>do</b>?", <i>does</i> is the <b>helping verb</b> and <i>do</i> is the <b>main verb</b>: the question asks about her job.', 'سؤال أنجيلا فيه اتنين: <i>does</i> <b>فعل مساعد</b>، و <i>do</i> <b>الفعل الأساسي</b>. والسؤال عن شغلها.')}`),

        page(html`
          <${H2}>${t('Who is different', 'كلمة who غير الباقي')}</${H2}>
          <${P}>${X('Questions with <b>who</b> often don\'t use do or does. <i>Who</i> is the subject, and the verb takes <b>-s</b>.', 'أسئلة <b>who</b> (مين) غالبًا من غير do ولا does، لأن who هي نفسها الفاعل، والفعل بياخد <b>s</b>.')}</${P}>
          <${Ex} items=${[['Who live<b>s</b> in London?', 'مين ساكن في لندن؟'], ['Who play<b>s</b> football at the weekend?', 'مين بيلعب كورة في الويك إند؟'], ['Who work<b>s</b> at Liverpool City Hospital?', 'مين بيشتغل في المستشفى دي؟']]} />
          <${H3}>${t('Useful questions to remember', 'أسئلة مفيدة احفظها')}</${H3}>
          <${Ex} items=${[['Where do you come from? Do you come from ...?', 'إنت منين؟'], ['Where do you live? Do you live in ...?', 'ساكن فين؟'], ['What work do you do?', 'بتشتغل إيه؟'], ['Do you like ...? Do you know ...?', 'بتحب؟ تعرف؟']]} />
          <${Grow} />`),

        page(html`
          ${S('After do/does comes a <b>subject pronoun</b>. Never "Does her" or "Do them".', 'بعد do و does ييجي <b>ضمير فاعل</b>. ماينفعش <bdi dir="ltr">Does her</bdi> ولا <bdi dir="ltr">Do them</bdi>.')}
          ${exam(mq('q-does', /^Does\.+know/), mq('q-do', /^Do\.+know/))}`),

        page(html`
          <${H1}>${t("Saying no: don't, doesn't", "النفي: don't و doesn't")}</${H1}>
          <${Def}>${X("<b>doesn't</b> (= does not) is for she/he/it. <b>don't</b> (= do not) is for the others. The verb stays in the <b>base form</b>.", "كلمة <b>doesn't</b> مع he و she و it، و <b>don't</b> مع الباقي. والفعل بعدهم <b>من غير s</b>.")}</${Def}>
          <${Ex} items=${[["I like tennis but I <b>don't like</b> football.", 'بحب التنس بس مابحبش الكورة.'], ["I <b>don't live</b> in London now.", 'مش ساكن في لندن دلوقتي.'], ["I <b>don't play</b> the piano but I play the guitar.", 'مابعزفش بيانو بس بعزف جيتار.'], ["They <b>don't work</b> at the weekend.", 'مابيشتغلوش في الويك إند.'], ["John <b>doesn't live</b> in Manchester.", 'جون مش ساكن في مانشستر.'], ["Angela <b>doesn't drive</b> to work. She go<b>es</b> by bus.", 'مابتسوقش للشغل. بتروح بالأتوبيس.']]} />
          <${Grow} />
          <${Hand}>${t('"She goes" is positive, so the -s is back.', 'الجملة الأخيرة مثبتة، فالـ es رجعت.')}</${Hand}>`, t('Negatives', 'النفي')),

        page(html`
          <${H2}>${t('Everything in one table', 'كله في جدول واحد')}</${H2}>
          <${TB} ltr=${true} cols="84px 1fr 1fr" head=${true} rows=${[['', 'I, you, we, they', 'he, she, it'], ['Positive', 'They work.', 'She <b>works</b>.'], ['Negative', "They <b>don't</b> work.", "She <b>doesn't</b> work."], ['Question', '<b>Do</b> they work?', '<b>Does</b> she work?'], ['Question word', 'Where <b>do</b> they work?', 'Where <b>does</b> she work?'], ['Who as subject', '(no do)', 'Who <b>works</b> here?']]} />
          ${box('watch', '<b>Be</b> does not need do ‡: I am <b>not</b> a doctor. She is<b>n\'t</b> late. <b>Are you</b> a student?', 'فعل <b>be</b> مش محتاج do ‡:<span class="ltr">I am <b>not</b> a doctor.<br/>She is<b>n\'t</b> late.<br/><b>Are you</b> a student?</span>')}
          <${Grow} />
          ${talk('mgr', 'One rule: the sentence has one -s. Verb, does or doesn\'t: somebody carries it.', 'قاعدة واحدة: الـ s واحدة بس في الجملة. يا الفعل يشيلها، يا does.')}`),

page(html`<${Fig} name="en-verb-machine" head=${t('Build it yourself', 'ركّبها بنفسك')} />`),

        page(html`
          <${H1}>${t('When do we use it? The present', 'بنستخدمه إمتى؟ الحاضر')}</${H1}>
          <${H3}>${t('1. True in the present', 'أول استخدام: حاجة صحيحة دلوقتي')}</${H3}>
          <${Ex} items=${[["I'm nineteen years old. I'm a student.", 'عندي 19 سنة. أنا طالب.'], ['He lives in London.', 'هو ساكن في لندن.']]} />
          <${H3}>${t('2. Happens regularly in the present', 'تاني استخدام: حاجة بتتكرر')}</${H3}>
          <${Ex} items=${[['I play football <b>every weekend</b>.', 'بلعب كورة كل ويك إند.']]} />
          <${H3}>${t('3. Always true', 'تالت استخدام: حقيقة ثابتة')}</${H3}>
          <${Ex} items=${[['The human body contains 206 bones.', 'جسم الإنسان فيه 206 عضمة.'], ['Light travels at almost 300,000 kilometres per second.', 'الضوء بيمشي حوالي 300 ألف كيلومتر في الثانية.']]} />
          <${Grow} />
          <${Hand}>${t('Signs of number 2: every day, every weekend, on a regular basis.', 'علامات التكرار: كل يوم، كل ويك إند، بانتظام.')}</${Hand}>`, t('The uses', 'الاستخدامات')),

        page(html`
          <${H2}>${t('Sometimes, always, never', 'أحيانًا ودايمًا وعمره ما')}</${H2}>
          <${P}>${X('<b>Adverbs of frequency</b> come <b>before the main verb</b>, and the verb still takes its -s.', 'الـ <b>adverbs of frequency</b> بتيجي <b>قبل الفعل الأساسي</b>، والفعل بياخد الـ s عادي.')}</${P}>
          <${Ex} items=${[['I <b>sometimes</b> go to the cinema.', 'أحيانًا بروح السينما.'], ['She <b>never</b> plays football.', 'عمرها ما بتلعب كورة.']]} />
          ${box('watch', '<b>Never</b> is already negative ‡. Not "She doesn\'t never play".', 'كلمة <b>never</b> نفي لوحدها ‡. ماينفعش <bdi dir="ltr">She doesn\'t never play</bdi>. في العربي بننفي مرتين، وهنا مرة واحدة.')}
          <${Dumb} qa=${A ? [['ليه <bdi dir="ltr">plays</bdi> بالـ s مع إن الجملة منفية؟', 'لأن مفيش doesn\'t تشيل الـ s. الـ never مجرد adverb.'], ['ينفع أقول <bdi dir="ltr">She plays never football</bdi>؟', 'لأ. مكانها قبل الفعل، مش بعده.']] : [['Why "plays" with -s, if the meaning is negative?', 'Because there is no "doesn\'t" to carry the -s. <i>Never</i> is only an adverb.'], ['Can I say "She plays never football"?', 'No. Its place is before the main verb.']]} />
          <${Grow} />`),

        page(html`
          <${H2}>${t('Your turn: you, then a friend', 'دورك: عن نفسك، وبعدها صاحبك')}</${H2}>
          ${S('The file asks you to complete these so that they are true. Say them aloud, then compare.', 'الملف طالب تكمل الجمل دي عن نفسك وعن صاحبك. قولها بصوت عالي وبعدها قارن.')}
          <${Ex} items=${[["My name is ... . I'm ... years old. I come from ... . I live in ... . I'm a(n) ... . I ... at the weekend. I often ... . I never ... .", 'عن نفسك']]} />
          <${Reveal} id="r-me"><${Ex} items=${[["My name is Ali. I'm nineteen years old. I <b>come</b> from Egypt. I <b>live</b> in Cairo. I'm a student. I <b>play</b> football at the weekend. I often <b>read</b>. I never <b>drive</b>.", 'مع I من غير s']]} /></${Reveal}>
          <${Ex} items=${[["Her name is ... . She's ... . She comes from ... .", 'عن صاحبتك']]} />
          <${Reveal} id="r-her"><${Ex} items=${[["Her name is Mona. She's twenty years old. She come<b>s</b> from Alexandria. She live<b>s</b> in Maadi. She's an engineer. She visit<b>s</b> her family at the weekend. She often cook<b>s</b>. She never play<b>s</b> tennis.", 'مع she كل فعل بياخد s']]} /></${Reveal}>
          <${Grow} />`),

        page(html`
          <${H1}>${t('The present that means the future', 'مضارع ومعناه مستقبل')}</${H1}>
          <${H3}>${t('1. Something fixed: a timetable or a plan', 'أول حالة: ميعاد ثابت أو جدول')}</${H3}>
          <${Ex} items=${[['The school term <b>starts</b> next week.', 'الترم بيبدأ الأسبوع الجاي.'], ['The train <b>leaves</b> at 19.45 this evening.', 'القطر بيقوم الساعة <bdi dir="ltr">19.45</bdi> الليلة.'], ['We <b>fly</b> to Paris next week.', 'بنسافر باريس الأسبوع الجاي.']]} />
          <${H3}>${t('2. After when, after, before, if, unless', 'تاني حالة: بعد if وأخواتها')}</${H3}>
          <${Ex} items=${[["I'll talk to John <b>when I see</b> him.", 'هكلم جون لما أشوفه.'], ['You must finish your work <b>before you go</b> home.', 'خلص شغلك قبل ما تروّح.'], ["<b>If it rains</b> we'll get wet.", 'لو مطرت هنتبل.'], ["He won't come <b>unless you ask</b> him.", 'مش هييجي إلا لو طلبت منه.']]} />
          <${Grow} />`, t('Future and past', 'المستقبل والماضي')),

        page(html`
          ${box('watch', '<b>Will</b> stays in the <b>other half</b> of the sentence. Correct: If it <b>rains</b>, we <b>will</b> get wet. Wrong: "If it will rain, we get wet". And <b>unless = if not</b>.', 'كلمة <b>will</b> بتقعد في <b>النص التاني</b> بس. الصح <bdi dir="ltr">If it <b>rains</b>, we <b>will</b> get wet</bdi>. و <b>unless</b> معناها "إلا لو".')}
          <${Drill} id="d-if" n=${2} ask=${['Which half is the gap in?', 'المكان الفاضي في أنهي نص؟']} items=${[
            { q: 'I will call you when I ____ home.', o: ['arrive', 'will arrive', 'arrives', 'arriving'], a: 0, w: ['after when: present simple, and I takes no -s.', 'بعد when مضارع بسيط، ومع I من غير s.'] },
            { q: 'If it ____ tomorrow, we will stay at home.', o: ['rain', 'will rain', 'rains', 'raining'], a: 2, w: ['after if: present simple, and it takes -s.', 'بعد if مضارع بسيط، ومع it بناخد s.'] },
            { q: 'He will not pass unless he ____ hard.', o: ['studies', 'study', 'will study', "doesn't study"], a: 0, w: ['unless is already "if not", so no second negative; he takes studies.', 'كلمة unless فيها النفي خلاص، ومع he بنقول studies.'] },
            { q: 'If you ask him, he ____ come.', o: ['comes', 'will', 'to', 'is'], a: 1, w: ['this is the other half, so will lives here.', 'ده النص التاني، وهنا مكان will.'] }]} />
          <${Grow} />`),

        page(html`
          <${H1}>${t('...and even the past!', 'وكمان الماضي!')}</${H1}>
          <${H3}>${t('1. Telling a story', 'أول حالة: بتحكي حكاية')}</${H3}>
          <${Ex} items=${[["I was walking down the street the other day when suddenly this man <b>comes up</b> to me and <b>tells</b> me he has lost his wallet and <b>asks</b> me to lend him some money. Well, he <b>looks</b> a bit dangerous so I'<b>m</b> not sure what to do ...", 'فجأة راجل ييجي لي ويقول إن محفظته ضاعت ويطلب فلوس...']]} />
          <${H3}>${t('2. Summarising a book, film or play', 'تاني حالة: تلخيص كتاب أو فيلم أو مسرحية')}</${H3}>
          <${Ex} items=${[['Harry Potter <b>goes</b> to Hogwarts School. He <b>has</b> two close friends ...', 'هاري بيروح المدرسة وعنده صاحبين قريبين.'], ["Hamlet <b>is</b> the Prince of Denmark. One night he <b>sees</b> his father's ghost. The ghost <b>tells</b> him he has been murdered ...", 'هاملت بيشوف شبح أبوه، والشبح بيقوله إنه اتقتل.']]} />
          <${Grow} />
          <${Hand}>${t('The present makes an old story feel alive.', 'المضارع بيخلي الحكاية القديمة حية.')}</${Hand}>`),

        page(html`<${Fig} name="en-present-uses" head=${t('Seven uses, one line', 'سبع استخدامات على خط واحد')} />`),

        page(html`
          <${Bullets} items=${A ? [
            'الأقسام <b>تسعة</b>، وكل كلمة قسمها <b>وظيفتها في الجملة</b>.', 'الصفة بتوصف <b>اسم</b>. والـ adverb بيوصف <b>فعل أو صفة أو adverb</b>.', 'المحدد a و an مع المفرد، و two و many مع الجمع.', 'الـ prepositions بتوضح الاتجاه والوقت والمكان والعلاقات المكانية.', 'عيلة power: الصفة <b>powerful</b>، والـ adverb <b>powerfully</b>. و publicity اسم.', 'مع he و she و it الفعل بياخد <b>s</b>.', 'بعد do و does و don\'t و doesn\'t و should الفعل <b>من غير s</b>.', 'سؤال who غالبًا من غير do، والفعل بياخد s.', 'بعد if و when و unless و before و after <b>مضارع</b> مش will.', 'الاستخدامات <b>سبعة</b>: تلاتة حاضر، واتنين مستقبل، واتنين ماضي.'
          ] : [
            '<b>Nine</b> parts of speech. A word\'s part is its <b>job in the sentence</b>.', 'Adjective describes a <b>noun</b>. Adverb describes a <b>verb, adjective or adverb</b>.', 'a/an with one thing; two, some, many with a plural.', 'Prepositions show direction, time, location and spatial relationships.', 'power, <b>powerful</b>, <b>powerfully</b>. And publicity is a noun.', 'With he, she, it the verb takes <b>-s</b>.', "After do, does, don't, doesn't and should: the <b>base form</b>.", 'Questions with who often need no do, and the verb takes -s.', 'After if, when, unless, before, after: the <b>present</b>, not will.', '<b>Seven</b> uses: three present, two future, two past.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You are hired.', 'اتقبلت في الشغل.')}</${H1}>
            <${P}>${t('Every word has its job now. Yours is to answer some questions.', 'كل كلمة بقى ليها شغلانة. شغلانتك إنت تحل شوية أسئلة.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [1], t: Date.now() } }}>${t('Take the Lecture 1 quiz', 'حل كويز المحاضرة 1')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 1, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 1, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
