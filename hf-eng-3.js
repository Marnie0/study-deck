// Head First chapter for English Language Lecture 3 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Subject-verb agreement I: singular and plural verbs, plurals, news / trousers, the Basic Rule, Rules 1 to 4, each / everybody, the form after the gap, Quiz 1 solved.
// Every fact comes from the lecture's notes (‡ = not in the course files); analogies and scenes marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.eng = H.chapters.eng || {};
  const { html } = H.K; const { Fragment } = React;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-eng3')) {
    const s = document.createElement('style'); s.id = 'hf-css-eng3';
    s.textContent = `
.hfb .hf-eng3-ex{ border-left:4px solid var(--hf-k); background:var(--hf-grey); padding:6px 10px; display:grid; gap:4px; }
.hfb .hf-eng3-ex p{ margin:0; font:500 14.5px/1.35 var(--body); color:var(--ink); } .hfb .hf-eng3-ex b{ font-weight:800; color:var(--hf-k); }
.hfb .hf-eng3-ex p.x::before{ content:"✗ "; color:var(--hf-red); font-weight:800; } .hfb .hf-eng3-ex p.v::before{ content:"✓ "; color:var(--ok); font-weight:800; }
.hfb .hf-eng3-ex s{ text-decoration-color:var(--hf-red); color:var(--graphite); }
.hfb .hf-eng3-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-eng3-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-eng3-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-eng3-tb > span.k{ font:700 13.5px/1.28 var(--body); background:var(--hf-grey); }
.hf-ar .hf-eng3-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-eng3-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:e3; }
.hfb .hf-eng3-ol li{ position:relative; padding-left:27px; font-size:14.5px; line-height:1.36; color:var(--ink); counter-increment:e3; }
.hfb .hf-eng3-ol li::before{ content:counter(e3); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-eng3-ol li{ padding-left:0; padding-right:27px; font-size:14px; line-height:1.55; } .hf-ar .hf-eng3-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-eng3-tabs{ display:flex; gap:4px; margin-bottom:8px; }
.hfb .hf-eng3-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; padding:0; }
.hfb .hf-eng3-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-eng3-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-eng3-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-eng3-fix{ border:2px solid var(--hf-line); border-radius:8px; padding:9px; background:var(--paper); }
.hfb .hf-eng3-w{ display:flex; flex-wrap:wrap; gap:5px; margin:0 0 7px; min-height:76px; align-content:center; }
.hfb .hf-eng3-w button{ font:600 15px/1.1 var(--body); min-height:32px; padding:3px 7px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-eng3-w button.bad{ border-color:var(--hf-red); } .hfb .hf-eng3-w button.good{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); color:var(--ok); font-weight:800; }
.hfb .hf-eng3-fb{ margin:0 0 7px; font-size:14px; line-height:1.36; color:var(--ink); min-height:58px; } .hf-ar .hf-eng3-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; min-height:66px; }
`;
    document.head.appendChild(s);
  }

  // one exam question at a time, chosen with the numbered tabs; the tabs remember what was right and wrong
  function Deck({ qs }) {
    const ar = useAr(), [k, setK] = H.K.useSlot('d:' + qs[0].id, 0), got = qs.map(x => H.K.useSlot(x.id, null)[0]), x = qs[k] || qs[0];
    return html`<div className="hf-in">${qs.length > 1 && html`<div className="hf-eng3-tabs" dir="ltr" role="group" aria-label=${ar ? 'الأسئلة' : 'Questions'}>${qs.map((y, j) => html`<button key=${j} aria-pressed=${String(j === k)} aria-label=${(ar ? 'سؤال ' : 'Question ') + (j + 1)} className=${got[j] == null ? '' : got[j] === y.q.a ? 'ok' : 'no'} onClick=${() => setK(j)}>${j + 1}</button>`)}</div>`}
      <${H.K.MCQ} key=${x.id} id=${x.id} q=${x.q} why=${x.why} /></div>`;
  }

  // tap the wrong word: [sentence, wrong word(s), right word(s), why, why in Arabic]
  function FixIt({ id, items }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [hit, setHit] = H.K.useSlot(id, {}), [s, bad, good, w, wa] = items[k], h = hit[k], done = h === bad;
    const parts = s.split(' ');
    return html`<div className="hf-eng3-fix hf-in">
      <div className="hf-eng3-tabs" dir="ltr" role="group" aria-label=${ar ? 'الجمل' : 'Sentences'}>${items.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} aria-label=${(ar ? 'جملة ' : 'Sentence ') + (j + 1)} className=${hit[j] == null ? '' : hit[j] === x[1] ? 'ok' : 'no'} onClick=${() => setK(j)}>${j + 1}</button>`)}</div>
      <div className="hf-eng3-w" dir="ltr">${parts.map((p, j) => html`<button key=${k + '-' + j} className=${done && p === bad ? 'good' : h === p ? 'bad' : ''} onClick=${() => !done && setHit(Object.assign({}, hit, { [k]: p }))}>${done && p === bad ? good : p}</button>`)}</div>
      <p className="hf-eng3-fb">${h == null ? (ar ? 'دوس على الكلمة الغلط.' : 'Tap the word that is wrong.') : done ? H.K.T(ar ? 'صح! ' + wa : 'Yes! ' + w) : (ar ? 'الكلمة دي سليمة. دوّر على الفعل وشوف فاعله.' : 'That word is fine. Find the verb, then find its subject.')}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % items.length)}>${ar ? 'اللي بعدها' : 'Next one'}</button><button className="hf-btn" onClick=${() => setHit(Object.assign({}, hit, { [k]: bad }))}>${ar ? 'ورّيني الحل' : 'Show me'}</button></div></div>`;
  }

  H.chapters.eng[3] = {
    title: 'Subject-Verb Agreement I: Plurals and Rules 1 to 4', kicker: 'Chapter 3', run: 'subject-verb agreement I',
    ar: { title: 'الـ Subject-Verb Agreement (1): الجمع والقواعد 1 لـ 4', kicker: 'الفصل 3', run: 'مطابقة الفعل والفاعل (1)' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 3), arL = (window.AR && window.AR.eng && window.AR.eng.lectures && window.AR.eng.lectures[3]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without)
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return { id, q: lec.quiz[i], why: arQ[i] }; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false);
      const page = (sec, ...els) => ({ el: React.createElement(Fragment, null, ...els), sec });
      const h1 = (en, ar) => html`<${H1}>${t(en, ar)}</${H1}>`, h2 = (en, ar) => html`<${H2}>${t(en, ar)}</${H2}>`;
      const p = (en, ar) => html`<${P}>${X(en, ar)}</${P}>`, s = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const def = (en, ar) => html`<${Def}>${X(en, ar)}</${Def}>`, hand = (en, ar) => html`<${Hand}>${t(en, ar)}</${Hand}>`, grow = html`<${Grow} />`;
      const box = (kind, en, ar, title) => html`<${Box} kind=${kind} title=${title}>${s(en, ar)}</${Box}>`;
      const talk = (who, en, ar, flip) => html`<${Talk} who=${who} flip=${!!flip}>${X(en, ar)}</${Talk}>`;
      const fig = (name, en, ar) => html`<${Fig} name=${name} head=${t(en, ar)} />`;
      // English example sentences stay left to right in both languages; "x:" marks a wrong sentence, "v:" a right one
      const ex = (...ls) => html`<div className="hf-eng3-ex hf-in" dir="ltr">${ls.map((l, i) => { const m = /^([xv]):/.exec(l); return html`<p key=${i} className=${m ? m[1] : ''} dangerouslySetInnerHTML=${{ __html: m ? l.slice(2) : l }}></p>`; })}</div>`;
      const tb = (cols, rows, head = true) => html`<div className="hf-eng3-tb hf-in" dir="ltr" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const ol = (en, ar) => html`<ol className="hf-eng3-ol hf-in">${(A ? ar : en).map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
      const exam = (...qs) => html`<${Box} kind="exam"><${Deck} qs=${qs} /></${Box}>`;
      const written = (id, q, en, ar, src) => html`<${Box} kind="exam" title=${src || t('Written practice', 'تدريب مقالي')}><p className="hf-p small" dir="ltr">${T(q)}</p><${Gap} h=${6} /><${Reveal} id=${id}>${s(en, ar)}</${Reveal}></${Box}>`;
      const go = (n, title, ar) => html`<div className="hf-end"><${H1}>${title}</${H1}><${P}>${ar}</${P}>
        <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [n], t: Date.now() } }}>${t('Take the Lecture ' + n + ' quiz', 'حل كويز المحاضرة ' + n)}</${Go}>
        <${Go} to=${{ mode: 'cards', cardLec: n, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
        <${Go} to=${{ mode: 'read', lec: n, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}></div>`;
      return [
        page(t('Before we start', 'قبل ما نبدأ'), h2('Before we start', 'قبل ما نبدأ'),
          box('brain', 'Quick, without thinking: <b>The list of items is / are on the desk.</b> Which one? Write it on your hand and do not wash it before page 15.', 'بسرعة ومن غير تفكير، اختار is ولا are:<span class="ltr">The list of items is / are on the desk.</span>اكتب إجابتك على إيدك، وماتغسلهاش قبل صفحة 15.'),
          html`<div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('This mark means: true, but not written in the course files.', 'العلامة دي معناها: معلومة صح، بس مش مكتوبة في ملفات المادة.')}</span></div>
          </div>`, grow,
          hand('Question boxes have numbers on top: every number is another real question.', 'فوق صندوق الأسئلة أرقام، وكل رقم سؤال حقيقي تاني.')),

        page(t('What agreement means', 'يعني إيه agreement'), html`<div className="hf-open hf-in"><div className="hf-chap"><span className="n">3</span><span className="t">${A ? html`الفصل التالت<br/>Subject-Verb Agreement` : html`Chapter three<br/>Subject-Verb Agreement`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('The Verb Has One Boss', 'الفعل له مدير واحد')}</${H1}></div>`,
          talk('proc', 'I am the verb. Twenty nouns shout at me. Who do I obey?', 'أنا الفعل. عشرين اسم بيزعقوا فيا. أسمع كلام مين؟'),
          talk('lens', 'Only the <b>subject</b>. The others are just standing near you.', 'الـ <b>subject</b> (الفاعل) بس. الباقيين واقفين جنبك وخلاص.', 1),
          def('<b>Subject-verb agreement:</b> the verb must match its subject in <b>number</b>. Singular subject, singular verb. Plural subject, plural verb.', 'الـ <b>subject-verb agreement</b>: الفعل لازم يمشي مع الفاعل في <b>العدد</b>. فاعل مفرد ياخد فعل مفرد، وفاعل جمع ياخد فعل جمع.'), grow,
          hand('In every paper we have, 5 to 9 choices come from this chapter.', 'كل امتحان معانا فيه من 5 لـ 9 اختيارات من هنا.')),

        page('', h1('Three steps for every question', '3 خطوات لكل سؤال'),
          p('The exam gives a sentence with a gap and four verbs. The trap is almost always a <b>noun next to the gap that is not the subject</b>.', 'السؤال جملة ناقصة وأربع أفعال. والفخ غالبًا <b>اسم واقف جنب الفراغ وهو مش الفاعل</b>.'),
          ol(['<b>Find the subject:</b> who or what does the verb speak about?', '<b>Count it:</b> is it singular or plural?', '<b>Choose the verb</b> that has the same number <b>and</b> the right form for the sentence.'], ['<b>طلّع الفاعل:</b> الجملة بتتكلم عن مين أو إيه؟', '<b>عدّه:</b> مفرد ولا جمع؟', '<b>اختار الفعل</b> اللي زيه في العدد، و <b>كمان</b> شكله مناسب لباقي الجملة.']),
          s('This chapter has the plurals, the Basic Rule and <b>Rules 1 to 4</b>. Rules 5 to 10 are in Chapter 4.', 'هنا هناخد الجمع والقاعدة الأساسية و <b>القواعد من 1 لـ 4</b>. القواعد من 5 لـ 10 في الفصل 4.'), grow,
          talk('dev', 'So I do not start with the four choices?', 'يعني مابدأش بالأربع اختيارات؟'),
          talk('lens', 'Never. The choices are where the traps live.', 'أبدًا. الفخاخ ساكنة هناك.', 1)),

        page(t('Which verb has the -s?', 'مين بياخد s؟'), h1('Nouns and verbs are opposite', 'الاسم والفعل عكس بعض'),
          p('A <b>noun</b> with -s is usually <b>plural</b> (cars). A <b>present verb</b> with -s is <b>singular</b> (goes, shines).', 'الاسم اللي آخره s غالبًا <b>جمع</b>، زي cars. أما <b>الفعل المضارع</b> اللي آخره s فهو <b>مفرد</b>، زي goes و shines.'),
          ex('The car shine<b>s</b>.', 'The car<b>s</b> shine.'),
          hand('Our memory trick: there is one -s to share. The noun has it or the verb has it.', 'حيلة من عندنا: فيه حرف s واحد بس. يا ياخده الاسم يا ياخده الفعل.'),
          def('<b>I</b> and <b>you</b> are special. In the present they never take the -s form.', 'الضمير <b>I</b> والضمير <b>you</b> حالة خاصة. في المضارع مبياخدوش الفعل اللي فيه s.'),
          ex('I am, I have, I go', 'you are, you have, you go'), grow,
          s('In the past ‡: I <b>was</b>, you <b>were</b>.', 'وفي الماضي ‡ بنقول:<span class="ltr">I was, you were</span>')),

        page('', fig('en-s-swap', 'Move the -s', 'انقل الـ s')),

        page('', h2('The verb table to know by heart', 'جدول الأفعال اللي يتحفظ'),
          tb('86px 1fr 1fr', [['Verb', 'Singular', 'Plural'], ['be, present', 'is', 'are'], ['be, past', 'was', 'were'], ['have', 'has', 'have'], ['do', 'does', 'do'], ['go', 'goes', 'go'], ['shine', 'shines', 'shine']]),
          s('<b>Singular:</b> he, she, it, Bill, the car. <b>Plural:</b> they, we, the cars.', 'عمود الـ singular مع he و she و it و Bill و the car. وعمود الـ plural مع they و we و the cars.'),
          def('<b>In the past only "be" changes.</b> Other past verbs have one form for all subjects ‡: he finished, they finished.', '<b>في الماضي الفعل be بس هو اللي بيتغير.</b> باقي الأفعال شكلها واحد مع الكل ‡، زي finished.'),
          def('<b>can, may, will</b> do not change either ‡, but they need a <b>base form</b> after them: will <b>be</b>, may <b>be</b>.', 'كلمات <b>can</b> و <b>may</b> و <b>will</b> مبتتغيرش برضه ‡، بس لازم بعدها فعل في <b>المصدر</b>، زي be.')),

        page(t('Making plurals', 'إزاي نجمع'), h1('One, or more than one?', 'واحد ولا أكتر؟'),
          s('<b>Singular</b> means just "one". <b>Plural</b> means "more than one": two, three, and so on.', 'المفرد (singular) يعني واحد بس. والجمع (plural) يعني أكتر من واحد. ومفيش مثنى في الإنجليزي: اتنين يعني جمع على طول.'),
          tb('1fr 82px 1.1fr', [['The noun ends in', 'Do this', 'Examples'], ['most letters', 'add -s', 'boat, boats<br>river, rivers'], ['s, x, z, ch, sh', 'add -es', 'bus, buses<br>box, boxes'], ['consonant + y', 'drop y, add -ies', 'spy, spies<br>baby, babies']]),
          box('watch', 'If a <b>vowel</b> comes before the y, add only -s ‡: boy, boys; key, keys.', 'لو قبل الـ y <b>حرف متحرك</b> بنزوّد s بس ‡، زي boys و keys.'), grow,
          hand('Why -es? Say "bus" + "s" aloud: nobody hears the second s!', 'ليه es؟ جرّب تنطق s ورا s: محدش هيسمع التانية!')),

        page('', h1('The rebels: irregular plurals', 'المتمردين: الجمع الشاذ'),
          s('Here the word itself changes. The lecture gives <b>seven</b>. Memorise them.', 'هنا الكلمة نفسها بتتغير، زي جمع التكسير عندنا (رجل ورجال). المحاضرة فيها <b>سبعة</b> يتحفظوا.'),
          tb('1fr 1fr 1fr', [['man → <b>men</b>', 'child → <b>children</b>', 'tooth → <b>teeth</b>'], ['foot → <b>feet</b>', 'person → <b>people</b>', 'leaf → <b>leaves</b>'], ['mouse → <b>mice</b>', '', '']], false),
          s('Most have no -s at the end, but they are <b>plural</b> and take a plural verb:', 'أغلبهم من غير s في الآخر، بس هما <b>جمع</b> وفعلهم جمع:'),
          ex('The children <b>are</b> here.', 'People <b>have</b> lived here for years.'),
          def('<b>Same form</b> in the singular and the plural: <b>sheep, fish, deer</b>. The verb, or the word before the noun, shows the number.', '<b>شكلها واحد</b> في المفرد والجمع: خروف (sheep) وسمكة (fish) وغزالة (deer). الفعل أو الكلمة اللي قبلها بيبيّنوا العدد.'),
          ex('This sheep <b>is</b> white.', 'These sheep <b>are</b> white.')),

        page('', fig('en-plural-machine', 'Put a noun in the machine', 'حط اسم في الماكينة')),

        page('', h2('Plurals in the exam', 'الجمع في الامتحان'), exam(mq('q-baby', /plural form of the noun "baby"/), mq('q-people', /^People -+ lived/), mq('q-few', /^Few students/)), grow,
          hand('Plural noun, plural verb, even with no -s in sight.', 'اسم جمع يبقى فعل جمع، حتى لو مفيهوش s.')),

        page(t('Words that end in -s', 'كلمات آخرها s'), h1('The great -s trick: the news IS', 'خدعة الـ s: الأخبار is'),
          p('Some nouns end in -s but take a <b>singular</b> verb. They name <b>one</b> thing: a piece of information, a sport, a science, a game.', 'فيه أسماء آخرها s بس فعلها <b>مفرد</b>، لأنها اسم لحاجة <b>واحدة</b>: معلومة أو رياضة أو علم أو لعبة.'),
          ex('The <b>news is</b> at 6.30 p.m.', '<b>Athletics is</b> good for young people.', '<b>Linguistics is</b> the study of language.', '<b>Darts is</b> a popular game in England.', '<b>Billiards is</b> played all over the world.'),
          s('<b>Politics</b> (midterm B) works in the same way ‡: Politics <b>is</b> sometimes a dirty business.', 'كلمة <b>politics</b> (السياسة، ميدتيرم B) بتمشي زيهم ‡:<span class="ltr">Politics is sometimes a dirty business.</span>'), grow,
          box('watch', '<b>News</b> is the favourite of the finals (2022/23, 2023/24). Never "the news are".', 'كلمة <b>news</b> هي المفضلة في الفاينال (2022/23 و 2023/24). عندنا "الأخبار" جمع، وهناك مفرد دايمًا.')),

        page('', h1('Trousers ARE', 'أما trousers فمعاها are'),
          p('Other nouns have a <b>fixed plural form</b> and take a <b>plural</b> verb: <b>trousers, jeans, glasses</b>.', 'وفيه أسماء <b>جمع على طول</b> وفعلها جمع: البنطلون (trousers) والجينز (jeans) والنضارة (glasses).'),
          ex('My trousers <b>are</b> too tight.', 'Her jeans <b>are</b> black.', 'Those glasses <b>are</b> his.'),
          def('<b>But the subject can change.</b> "A pair of" makes <b>pair</b> the subject; "the price of" makes <b>price</b> the subject. Both are singular.', '<b>بس الفاعل ممكن يتغير.</b> مع a pair of الفاعل هو <b>pair</b>، ومع the price of الفاعل هو <b>price</b>. والاتنين مفرد.'),
          ex('This <b>pair</b> of slippers <b>is</b> mine.', 'The <b>price</b> of these jeans <b>is</b> reasonable.'), grow,
          box('watch', '<b>The Olympics</b> (Final 2024/25) means "the Olympic <b>Games</b>", so the expected verb is plural: <b>are</b> ‡. It is not in the lecture\'s list.', 'كلمة <b>The Olympics</b> (فاينال 2024/25) معناها الـ Olympic <b>Games</b>، فالفعل المتوقع جمع: are ‡. وهي مش في قايمة المحاضرة.')),

        page('', html`<${Box} kind="pencil" title=${t('is or are?', 'اختار is ولا are')}>${s('The last letter does not decide. The word does.', 'آخر حرف مش هو اللي بيحدد. الكلمة نفسها هي اللي بتحدد.')}</${Box}>`,
          html`<${Sort} id="s1" bins=${[['is', 'is'], ['are', 'are']]} items=${[['news', 0], ['jeans', 1], ['athletics', 0], ['mice', 1], ['a pair of slippers', 0], ['glasses', 1], ['billiards', 0], ['these sheep', 1]]} />`),

        page('', exam(mq('q-news1', /news of the accident/), mq('q-news2', /news you heard/), mq('q-pol', /^Politics/), mq('q-oly', /^The Olympics/)), grow,
          hand('Four words with -s. Which one is really more than one?', 'أربع كلمات آخرها s. مين فيهم جمع بجد؟')),
        page(t('Basic Rule', 'القاعدة الأساسية'), h1('Basic Rule: hunt the subject', 'القاعدة الأساسية: اصطاد الفاعل'),
          def('<b>Basic Rule.</b> A singular subject (she, Bill, car) takes a singular verb (is, goes, shines), whereas a plural subject takes a plural verb.', '<b>القاعدة الأساسية:</b> الفاعل المفرد (زي she أو car) ياخد فعل مفرد (زي is أو goes)، والفاعل الجمع ياخد فعل جمع.'),
          s('Now look at your hand. What is on the desk: the list, or the items?', 'بص على إيدك بقى. إيه اللي على المكتب؟ القايمة (list) ولا الحاجات (items)؟'),
          ex('The <b>list</b> <s>of items</s> <b>is</b> on the desk.'),
          p('<b>Words that only describe the subject do not count.</b> Cross them out and read again:', '<b>أي كلام بيوصف الفاعل مش محسوب.</b> اشطبه واقرا الجملة من غيره:'),
          ex('That <b>ladybug</b> <s>with black spots on its red wings</s> <b>is</b> harmless.', 'A <b>lady</b> <s>with 10 cats</s> <b>lives</b> in that big house.', 'The <b>books</b> <s>borrowed from the library</s> <b>are</b> on my desk.'), grow,
          hand('All three are midterm sentences.', 'التلات جمل دول جم في الميدتيرم.')),

        page('', fig('en-cross-out', 'Be the detective: tap the subject', 'إنت المحقق: دوس على الفاعل')),

        page('', h2('Three habits to change', '3 عادات نغيّرها'),
          def('<b>Things are plural too.</b> Arabic uses a feminine singular word for a plural of things. English does not: The books <b>are</b> here.', '<b>جمع الأشياء جمع عادي.</b> إحنا بنقول "الكتب <b>موجودة</b>" بالمفرد المؤنث. في الإنجليزي لأ:<span class="ltr">The books are here.</span>'),
          def('<b>few</b> means a small number, but still more than one: Few students <b>are</b> coming.', 'كلمة <b>few</b> معناها عدد قليل، بس لسه أكتر من واحد:<span class="ltr">Few students are coming.</span>'),
          def('<b>The + adjective</b> can name a group of people ‡: the poor = poor people. The poor <b>are</b> suffering.', 'لو لقيت <b>the وبعدها صفة</b> لوحدها، ممكن تكون اسم لمجموعة ناس ‡. تعبير the poor معناه الفقرا:<span class="ltr">The poor are suffering.</span>'), grow,
          box('watch', 'The verb agrees with the subject, not with the word <b>after</b> the verb: Mustard <b>greens are</b> my favorite vegetable.', 'الفعل بيمشي مع الفاعل، مش مع الكلمة اللي <b>بعده</b>. ورق الخردل (mustard greens) جمع:<span class="ltr">Mustard greens are my favorite vegetable.</span>')),

        page('', exam(mq('q-list', /^The list of items/), mq('q-heart', /heartbeat/), mq('q-ladyb', /ladybug/), mq('q-cats', /10 cats/), mq('q-books', /borrowed from the library/), mq('q-poor', /^The poor/), mq('q-must', /Quiz 1, item 10:/), mq('q-harm', /Quiz 1, item 2:/)), grow,
          hand('Cover the description with your thumb, then read.', 'غطّي الوصف بصباعك واقرا.')),

        page(t('Rule 1: of', 'القاعدة 1: كلمة of'), h1('Rule 1: "of" is the culprit', 'القاعدة 1: المتهم اسمه of'),
          def('<b>Rule 1.</b> A subject will come <b>before</b> a phrase beginning with <b>of</b>.', '<b>القاعدة 1:</b> الفاعل بييجي <b>قبل</b> العبارة اللي أولها <b>of</b>.'),
          s('It is a key rule for understanding subjects: the word <i>of</i> is the culprit in many, perhaps most, subject-verb mistakes.', 'دي قاعدة أساسية عشان تفهم الفاعل. كلمة of هي المتهم في كتير من الغلطات، ويمكن معظمها.'),
          ex('x:A bouquet of yellow roses <b>lend</b> color and fragrance to the room.', 'v:A <b>bouquet</b> of yellow roses <b>lends</b> color and fragrance to the room.'),
          talk('dev', 'But "roses lend" sounds so good...', 'بس roses lend شكلها حلو على الودن...'),
          talk('lens', 'The <b>bouquet</b> lends. The roses only live in it.', 'اللي بيدّي هو <b>البوكيه</b>. الورد ساكن جواه بس.', 1), grow,
          s('The course book (p. 11) prints "lends" in the Incorrect line too: a printing mistake ‡. The slide is right.', 'كتاب المادة (صفحة 11) كاتب lends في سطر الـ Incorrect كمان، ودي غلطة طباعة ‡. السلايد هي الصح.')),

        page('', h2('Cover it with your hand', 'غطّيها بإيدك'),
          p('Cover everything from "of" to the gap, then read:', 'غطّي من أول of لحد الفراغ، واقرا الباقي:'),
          ex('<b>One</b> <s>of the books</s> <b>has</b> been missing.', 'The <b>formation</b> <s>of paragraphs</s> <b>is</b> important.', 'The <b>quality</b> <s>of the candies</s> <b>is</b> poor.'),
          s('It works both ways. If the noun before "of" is plural, the verb is plural:', 'وماشية في الاتجاهين. لو اللي قبل of جمع، الفعل جمع:'),
          ex('The <b>causes</b> <s>of the problem</s> <b>are</b> clear.'), grow,
          box('watch', 'One group of words <b>reverses</b> this rule: portions such as <b>a lot of, some of, all of, the majority of</b>. There we look <b>after</b> "of". That is Rule 8, in Chapter 4.', 'فيه مجموعة <b>بتعكس</b> القاعدة: كلمات الأجزاء زي a lot of و some of و all of و the majority of. معاهم بنبص <b>بعد</b> of. دي القاعدة 8 في الفصل 4.')),

        page('', exam(mq('q-one', /^One of the books/), mq('q-form', /formation of paragraphs/), mq('q-qual', /quality of the candies/), mq('q-price', /price of these jeans/), mq('q-pair', /pair of slippers/)), grow,
          hand('Same trick five times: look before "of".', 'نفس الحيلة خمس مرات: بص قبل of.')),

        page(t('Each, everybody, nobody', 'كلمات each و everybody'), h1('Everybody IS one', 'كلمة everybody مفرد'),
          def('These words take a <b>singular</b> verb: <b>each, every, every one, everybody, nobody, somebody, anyone</b>.', 'الكلمات دي فعلها <b>مفرد</b> دايمًا:<span class="ltr">each, every, every one, everybody, nobody, somebody, anyone</span>'),
          ex('<b>Every one</b> of the shirts <b>has</b> a green collar.', '<b>Each</b> of the dancers <b>twirls</b> brilliantly.', '<b>Everybody</b> at the party <b>was</b> enjoying the food.', '<b>Nobody feels</b> calm before an exam.', '<b>Has anyone</b> seen the movie?', '<b>Which one</b> of the three best <b>answers</b> the question?'),
          grow,
          s('The slides have no separate rule for them, but Quiz 1 and the exams ask them.', 'السلايدز مفيهاش قاعدة لوحدها ليهم، بس Quiz 1 والامتحانات بيسألوا فيهم.')),

        page('', html`<${Interview} title=${t('Interview: Everybody', 'مقابلة مع Everybody')} sub=${t('This week: a word that looks like a crowd (our invention)', 'الأسبوع ده: كلمة شكلها زحمة (من خيالنا)')} lines=${A ? [
            ['المذيع', 'إنت بتتكلم عن ناس كتير. إزاي فعلك مفرد؟'], ['الضيف', 'عشان أنا ببص للناس <b>واحد واحد</b>. اسمي فيه body، مش bodies.'],
            ['المذيع', 'بس إحنا بنقول "الكل <b>كانوا</b> مبسوطين".'], ['الضيف', 'ده عندكم. عندنا بنقول was. ترجمني في دماغك "كل واحد".'],
            ['المذيع', 'ولو واقف جنبك خمسين قميص؟'], ['الضيف', 'تقصد every one of the shirts؟ برضه has. القمصان بعد of، مالهاش كلمة.'],
            ['المذيع', 'وأخوك nobody؟'], ['الضيف', 'مفرد زيي، حتى وهو مفيش!']] : [
            ['Host', 'You are many people. Why a singular verb?'], ['Everybody', 'I count <b>one by one</b>: body, not bodies.'],
            ['Host', 'But Arabic uses a plural verb with you.'], ['Everybody', 'In English I say <b>was</b>. Think "each one".'],
            ['Host', 'And when fifty shirts stand beside you?'], ['Everybody', '"Every one of the shirts" still <b>has</b>. After "of" there is no vote.'],
            ['Host', 'And your brother Nobody?'], ['Everybody', 'Singular like me, even when he is not there!']]} />`, grow,
          box('watch', 'Even with "and" after it, each and every stay singular ‡: <b>Each and every</b> student and instructor in this building <b>hopes</b> for a new facility (midterm B).', 'حتى لو بعدهم and، كلمة each وكلمة every بيفضلوا مفرد ‡ (ميدتيرم B):<span class="ltr">Each and every student and instructor hopes ...</span>')),

        page('', exam(mq('q-shirts', /Quiz 1, item 1:/), mq('q-danc', /Quiz 1, item 9:/), mq('q-party', /^Everybody at the party/), mq('q-nob', /^Nobody/), mq('q-any', /anyone seen/), mq('q-each', /^Each and every/), mq('q-which', /which one of the three/)), grow,
          hand('One by one. Always one by one.', 'فكّر فيهم واحد واحد، دايمًا.')),
        page(t('Rule 2: or, nor', 'القاعدة 2: كلمة or'), h1('Rule 2: one of the two', 'القاعدة 2: واحد من الاتنين'),
          def('<b>Rule 2.</b> Two <b>singular</b> subjects connected by <b>or, either/or, or neither/nor</b> require a <b>singular</b> verb.', '<b>القاعدة 2:</b> فاعلين <b>مفرد</b> بينهم or (أو) أو either/or (إما ... أو) أو neither/nor (لا ... ولا)، فعلهم <b>مفرد</b>.'),
          ex('My aunt <b>or</b> my uncle <b>is</b> arriving by train today.', '<b>Neither</b> Juan <b>nor</b> Carmen <b>is</b> available.', '<b>Either</b> Kiana <b>or</b> Casey <b>is</b> helping today with stage decorations.'),
          talk('dev', 'I see two people. Why "is"?', 'أنا شايف اتنين. ليه is؟'),
          talk('dice', '"Or" <b>chooses</b> one of them. It does not add them.', 'عشان or <b>بتختار</b> واحد منهم، مبتجمعهمش.', 1), grow,
          s('Arabic does the same: "neither Ahmed nor Ali came" has a singular verb.', 'العربي زيه: بنقول "أحمد أو علي <b>جاي</b>"، مش جايين.')),

        page('', exam(mq('q-pres', /Quiz 1, item 4:/), mq('q-cass', /Quiz 1, item 5:/), mq('q-moth', /my mother or my father/), mq('q-chess', /nor his mother/)), grow,
          hand('Two singulars, one winner, one -s.', 'اتنين مفرد، وواحد بس يكسب.')),

        page(t('Rule 3: the closest', 'القاعدة 3: الأقرب'), h1('Rule 3: the closest one wins', 'القاعدة 3: الأقرب يكسب'),
          def('<b>Rule 3.</b> The verb in an <b>or, either/or, or neither/nor</b> sentence agrees with the noun or pronoun <b>closest</b> to it.', '<b>القاعدة 3:</b> في جمل or و either/or و neither/nor الفعل بيمشي مع الاسم أو الضمير <b>الأقرب ليه</b>.'),
          s('We need it when one subject is singular and the other is plural:', 'بنحتاجها لما واحد مفرد والتاني جمع:'),
          ex('Neither the plates nor the <b>serving bowl goes</b> on that shelf.', 'Neither the serving bowl nor the <b>plates go</b> on that shelf.'),
          grow,
          box('watch', '"Closest" works only with or / nor. With "of" it is the opposite: look at the beginning.', 'فكرة "الأقرب" مع or و nor <b>بس</b>. مع of العكس: بص على الأول.')),

        page('', fig('en-nearest', 'Swap them and watch the verb', 'بدّلهم وشوف الفعل')),

        page('', h2('When "I" stands beside the verb', 'لما I تقف جنب الفعل'),
          s('If the closest subject is <b>I</b>, the verb is <b>am</b>:', 'لو الأقرب هو <b>I</b> يبقى الفعل <b>am</b>، حتى لو ودنك مش مستريحة:'),
          ex('Neither she nor <b>I am</b> getting the lunch special.'),
          h2('The awkward sentence', 'الجملة الغريبة (awkward)'),
          s('Rule 3 can give an odd sentence. It is grammatically correct, but it is best to reword it:', 'القاعدة 3 ممكن تطلّع جملة شكلها غريب. هي صح، بس الأحسن نعيد صياغتها:'),
          ex('Awkward: Neither she, my friends, nor I <b>am</b> going to the festival.', 'v:Better: Neither she, I, nor <b>my friends are</b> going to the festival.', 'v:Or (book p. 12): She, my friends, <b>and</b> I <b>are not</b> going to the festival.'), grow,
          talk('lens', 'Put the plural last, or use "and" with "not". Two easy repairs.', 'يا تحط الجمع في الآخر، يا تستخدم and مع not. تصليحين سهلين.')),

        page('', exam(mq('q-sculp', /Quiz 1, item 6:/), mq('q-coat', /coat or the hats/), mq('q-lunch', /Quiz 1, item 8:/), mq('q-shoes', /my shoes or your coat/)), grow,
          hand('Which subject touches the verb?', 'أنهي فاعل لازق في الفعل؟')),

        page('', html`<${Fireside} sub=${t('Tonight: Or and And. (our invention)', 'الليلة: الكلمتين or و and (من خيالنا)')} />`,
          html`<${Chat} names=${['Or', 'And']} lines=${A ? [
            [0, 'واحد بس يكسب.'], [1, 'وأنا كله معايا <b>جمع</b>.'],
            [0, 'اتنين مفرد ياخدوا <b>is</b>.'], [1, 'ومعايا ياخدوا <b>are</b>.'],
            [0, 'ولو واحد جمع؟ <b>الأقرب</b> للفعل يحكم.'], [1, 'الترتيب عندي مش بيفرق.'],
            [0, 'ومعندكش استثناءات؟'], [1, 'الـ <b>compound noun</b>: اسم حاجة <b>واحدة</b>، يبقى مفرد.']] : [
            [0, 'Only one can win.'], [1, 'With me it is a party: <b>plural</b>.'],
            [0, 'Two singulars take <b>is</b>.'], [1, 'Mine take <b>are</b>.'],
            [0, 'One is plural? The <b>closest</b> decides.'], [1, 'With me the order changes nothing.'],
            [0, 'No exceptions?'], [1, 'The <b>compound noun</b>: the name of <b>one</b> thing is singular.']]} />`),

        page(t('Rule 4: and', 'القاعدة 4: كلمة and'), h1('Rule 4: "and" adds', 'القاعدة 4: كلمة and بتجمع'),
          def('<b>Rule 4.</b> As a general rule, use a <b>plural</b> verb with two or more subjects when they are connected by <b>and</b>.', '<b>القاعدة 4:</b> القاعدة العامة إن فاعلين أو أكتر بينهم <b>and</b> ياخدوا فعل <b>جمع</b>.'),
          ex('A car <b>and</b> a bike <b>are</b> my means of transportation.', 'Sandals <b>and</b> towels <b>are</b> essential gear for a trip to the beach.', 'Annie <b>and</b> her brothers <b>are</b> at school.'),
          s('<b>Exceptions: compound nouns.</b> Two words joined by "and" that name <b>one</b> thing:', '<b>الاستثناء: الاسم المركب (compound noun).</b> كلمتين بينهم and واسمهم حاجة <b>واحدة</b>، زي جريمة الاقتحام أو فندق بفطار:'),
          ex('Breaking and entering <b>is</b> against the law.', 'The bed and breakfast <b>was</b> charming.', 'Bread and butter <b>is</b> our daily food. (midterm A)')),

        page('', h2('Count the word "the"', 'عدّ كلمة the'),
          s('One person with two jobs is singular ‡. The first type was asked in the Final 2023/24:', 'شخص واحد بوظيفتين مفرد ‡. والنوع الأول جه في فاينال 2023/24:'),
          ex('<b>The</b> singer and composer <b>has</b> arrived. (one person)', '<b>The</b> singer and <b>the</b> composer <b>have</b> arrived. (two people)'),
          hand('One "the" = one person. Two = two.', 'كلمة the مرة يعني واحد، ومرتين يعني اتنين.'), grow,
          talk('mic', 'I sing and I compose. That is still one chair, please.', 'أنا بغني وبلحن. وبرضه محتاج كرسي واحد بس.'),
          box('brain', '"My teacher and friend ... here." One person or two? Where would you add a word to make them two?', 'فكّر في الجملة دي: شخص ولا اتنين؟ وتزوّد إيه عشان يبقوا اتنين؟<span class="ltr">My teacher and friend ... here.</span>'),
          html`<${Reveal} id="r-tf">${s('One person: My teacher and friend <b>is</b> here. Two people: My teacher and <b>my</b> friend <b>are</b> here ‡.', 'شخص واحد يبقى is. وعشان يبقوا اتنين كرر my ‡:<span class="ltr">My teacher and my friend are here.</span>')}</${Reveal}>`),

        page('', fig('en-and-one', 'Two things, or the name of one?', 'حاجتين ولا اسم حاجة واحدة؟')),

        page('', exam(mq('q-sand', /Quiz 1, item 3:/), mq('q-annie', /^Annie/), mq('q-bread', /^Bread and butter/)), grow,
          hand('Count the things, not the words.', 'عدّ الحاجات مش الكلمات.')),

        page(t('The right form', 'الشكل المناسب'), h1('After the number: the form', 'بعد العدد: الشكل'),
          s('Two choices often have the same number (is / has, or are / have). Then look at the word <b>after the gap</b>.', 'كتير بتلاقي اختيارين ليهم نفس العدد، زي is و has. ساعتها بص على الكلمة اللي <b>بعد الفراغ</b>.'),
          tb('1fr 78px 1.35fr', [['After the gap', 'You need', 'Example'], ['adjective, noun, place', 'is, are, was, were', 'Your heartbeat is not normal.'], ['verb with -ing', 'be', 'Few students are coming.'], ['been', 'has, have, had', 'One of the books has been missing.'], ['past participle, active', 'has, have, had', 'People have lived there.'], ['past participle, passive', 'be', 'Billiards is played all over the world.'], ['an object', 'a main verb', 'Neither his father nor his mother plays chess.']]), grow),

        page('', fig('en-gap-form', 'Two checks for every gap', 'مراجعتين لكل فراغ')),

        page('', h2('Throw these out first', 'شيل دول الأول'),
          def('<b>been</b>, <b>feeling</b>, <b>answering</b> alone are never a complete verb.', 'كلمة <b>been</b> لوحدها، أو فعل آخره <b>ing</b> لوحده زي feeling و answering، عمرهم ما يبقوا فعل كامل.'),
          ex('x:The Olympics <b>been</b> held ...', 'x:Nobody <b>feeling</b> calm ...'),
          def('<b>Time words decide between is and was.</b> Present: these days, every four years, always. Past: yesterday, last week.', '<b>كلمات الوقت بتحدد is ولا was.</b> المضارع: these days و every four years و always. الماضي: yesterday و last week.'),
          html`<${Dumb} qa=${A ? [
            ['لو نسيت القاعدة في الامتحان؟', 'ارجع للـ 3 خطوات: الفاعل، وعدده، وبعدين الشكل. القواعد كلها بتساعدك في أول خطوتين.'],
            ['هل ينفع "الأقرب" أستخدمها في كل الجمل؟', 'لأ! مع or و nor بس. في باقي الجمل الاسم القريب غالبًا هو الفخ.']] : [
            ['What if I forget the rules in the exam?', 'Go back to the three steps: subject, number, form. All the rules only help you with the first two.'],
            ['Can I use "the closest noun" everywhere?', 'No! Only with or / nor. In other sentences the closest noun is usually the trap.']]} />`),

        page(t('Quiz 1 solved', 'حل Quiz 1'), h2('Quiz 1 of the course book, solved', 'حل Quiz 1 من كتاب المادة'),
          tb('26px 1.7fr 1fr', [['', 'Correct sentence', 'Why'], ['1', 'Every one of the shirts <b>has</b> a green collar.', 'every one'], ['2', 'This singer, along with a few others, <b>plays</b> the harmonica on stage.', 'Rule 5a: singer'], ['3', 'Sandals and towels <b>are</b> essential gear for a trip to the beach.', 'Rule 4: and'], ['4', 'The president or the vice president <b>is</b> speaking today.', 'Rule 2'], ['5', 'Either Cassie or Marie <b>pays</b> the employees this afternoon.', 'Rule 2'], ['6', 'Either the sculpture or the paintings <b>are</b> in the museum today.', 'Rule 3: paintings']]), grow,
          s('The book prints no answer key: each answer comes from the rule beside it.', 'الكتاب مفيهوش إجابات، فكل إجابة جاية من القاعدة اللي جنبها.')),

        page('', h2('Quiz 1, the other half', 'باقي Quiz 1'),
          tb('26px 1.7fr 1fr', [['', 'Correct sentence', 'Why'], ['7', 'The coat or the hats <b>are</b> in that closet.', 'Rule 3: hats'], ['8', 'Neither she nor I <b>am</b> getting the lunch special.', 'Rule 3: I'], ['9', 'Each of the dancers <b>twirls</b> brilliantly.', 'each'], ['10', 'Mustard greens <b>are</b> my favorite vegetable.', 'Basic Rule: greens'], ['11', 'Everybody at the party <b>was</b> enjoying the food.', 'everybody']]),
          s('<b>Item 2</b> uses Rule 5a from Chapter 4: "along with a few others" is not part of the subject.', '<b>رقم 2</b> على القاعدة 5a من الفصل 4: عبارة along with a few others مش من الفاعل.'),
          s('<b>Item 10:</b> mustard greens are the leaves of the mustard plant, eaten as a vegetable: a plural noun.', '<b>رقم 10:</b> كلمة mustard greens يعني ورق نبات الخردل، بيتاكل كخضار. اسم جمع.')),

        page('', html`<${Box} kind="pencil" title=${t('The four sentences of the last slide', 'الأربع جمل اللي في آخر سلايد')}>${s('Each one has one mistake. Find it.', 'كل جملة فيها غلطة واحدة. طلّعها.')}</${Box}>`,
          html`<${FixIt} id="fix" items=${[
            ['Every one of the shirts have a green collar.', 'have', 'has', '"Every one" is singular.', 'الفاعل every one مفرد.'],
            ['The president or the vice president are speaking today.', 'are', 'is', 'Rule 2: two singular subjects with "or".', 'القاعدة 2: اتنين مفرد بينهم or.'],
            ['The coat or the hats is in that closet.', 'is', 'are', 'Rule 3: the closest subject, "the hats", is plural.', 'القاعدة 3: أقرب فاعل the hats جمع.'],
            ['Neither she nor I getting the lunch special.', 'getting', 'am getting', 'The verb be is missing. The closest subject is "I", so: am.', 'الجملة ناقصها فعل قبل getting. وأقرب فاعل I، يبقى am.']]} />`),

        page(t('Exam corner', 'ركن الامتحان'), h2('Write it in the exam', 'لو جت مقالي'),
          written('w1', 'State Rule 2 and Rule 3 and explain the difference with examples.', '<b>Rule 2:</b> two singular subjects with or / nor take a singular verb: Neither Juan nor Carmen <b>is</b> available. <b>Rule 3:</b> the verb agrees with the closest subject: Neither the serving bowl nor the plates <b>go</b>. Rule 2 is enough when both are singular; Rule 3 decides when one is singular and one is plural.', '<b>القاعدة 2:</b> اتنين مفرد مع or أو nor، الفعل مفرد. <b>القاعدة 3:</b> الفعل مع أقرب فاعل. الأولى كفاية لو الاتنين مفرد، والتانية بتحكم لو واحد مفرد وواحد جمع. واكتب مثال لكل واحدة:<span class="ltr">Neither Juan nor Carmen is available.</span><span class="ltr">Neither the serving bowl nor the plates go.</span>'), grow,
          hand('If both are singular, the closest one is singular too.', 'لو الاتنين مفرد، يبقى الأقرب مفرد برضه.')),
        page('', written('w2', 'When does a subject with "and" take a singular verb? Give two examples.', 'When the words form a <b>compound noun</b>, which names one thing: Breaking and entering <b>is</b> against the law. The bed and breakfast <b>was</b> charming.', 'لما الكلمتين يبقوا <b>compound noun</b>، يعني اسم حاجة واحدة:<span class="ltr">Breaking and entering is against the law.</span><span class="ltr">The bed and breakfast was charming.</span>'),
          written('w3', 'Why do we say "The news is" but "Her jeans are"?', '"News" has a plural form but names one thing, so it takes a singular verb. "Jeans" has a fixed plural form and takes a plural verb, like trousers and glasses.', 'كلمة news شكلها جمع بس هي حاجة واحدة، ففعلها مفرد. أما jeans فجمع ثابت وفعلها جمع، زي trousers و glasses.')),

        page('', html`<${Box} kind="exam" title=${t('Practice questions', 'أسئلة تدريب')}><${Deck} qs=${[pq('p-ling', /^Linguistics/), pq('p-box', /^The boxes/), pq('p-teach', /teacher nor the students/), pq('p-every', /^Every student/), pq('p-photos', /box of old photos/)]} /></${Box}>`),

        page('', html`<${Box} kind="pencil" title=${t('Which rule?', 'أنهي قاعدة؟')}></${Box}>`,
          html`<${Match} id="m1" left=${['Rule 1', 'Rule 2', 'Rule 3', 'Rule 4', 'each, nobody']} right=${['Annie and her brothers are at school.', 'The quality of the candies is poor.', 'The coat or the hats are in that closet.', 'Has anyone seen the movie?', 'Neither Juan nor Carmen is available.']} answer=${[1, 4, 2, 0, 3]} />`),

        page(t('Bullet points', 'الخلاصة'), html`<${Bullets} items=${A ? [
            '<b>طلّع الفاعل، عدّه، وبعدين اختار الشكل.</b>', 'في المضارع الفعل <b>المفرد</b> هو اللي فيه s.', 'الجمع: s، أو es بعد <bdi dir="ltr">s, x, z, ch, sh</bdi>، أو ies لو ساكن وبعده y.', 'السبعة الشواذ يتحفظوا، و sheep و fish و deer مبيتغيروش.', 'مع news و athletics و linguistics و darts و billiards بنقول is. ومع trousers و jeans و glasses بنقول are.', '<b>القاعدة 1:</b> الفاعل قبل of.', '<b>القاعدة 2:</b> اتنين مفرد مع or أو nor، الفعل مفرد.', '<b>القاعدة 3:</b> مع or و nor الفعل مع الأقرب. ومع I بنقول am.', '<b>القاعدة 4:</b> كلمة and جمع، إلا الاسم المركب.', 'كلمات each و everybody و nobody و anyone مفرد.'] : [
            '<b>Find the subject, count it, then choose the form.</b>', 'In the present the <b>singular</b> verb has the -s.', 'Plurals: -s; -es after s, x, z, ch, sh; consonant + y becomes -ies.', 'Seven irregular plurals to memorise. Sheep, fish, deer do not change.', 'News, athletics, linguistics, darts, billiards: <b>is</b>. Trousers, jeans, glasses: <b>are</b>.', '<b>Rule 1:</b> the subject comes before "of".', '<b>Rule 2:</b> two singular subjects with or / nor: singular.', '<b>Rule 3:</b> with or / nor the closest subject decides. With I: am.', '<b>Rule 4:</b> "and" is plural, except compound nouns.', 'Each, every one, everybody, nobody, anyone: singular.']} />`),

        page('', go(3, t('The verb found its boss.', 'الفعل لقى مديره.'), t('Six more rules are waiting in Chapter 4. First, check these four.', 'لسه ست قواعد في الفصل 4. بس الأول راجع الأربعة دول.')))
      ].map((x, i, all) => i === all.length - 1 ? Object.assign(x, { center: true }) : x);
    }
  };
})();
