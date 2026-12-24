// Head First chapter for English Language Lecture 4 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Subject-verb agreement II: Rules 5 to 10, the map of the ten rules, Rule 1 or Rule 8, collective nouns, the subjunctive, special subjects, Quiz 2 solved.
// Every fact comes from the lecture's notes (‡ = not in the course files); analogies and scenes marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.eng = H.chapters.eng || {};
  const { html } = H.K; const { Fragment } = React;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-eng4')) {
    const s = document.createElement('style'); s.id = 'hf-css-eng4';
    s.textContent = `
.hfb .hf-eng4-ex{ border-left:4px solid var(--hf-k); background:var(--hf-grey); padding:6px 10px; display:grid; gap:4px; }
.hfb .hf-eng4-ex p{ margin:0; font:500 14.5px/1.35 var(--body); color:var(--ink); } .hfb .hf-eng4-ex b{ font-weight:800; color:var(--hf-k); }
.hfb .hf-eng4-ex p.x::before{ content:"✗ "; color:var(--hf-red); font-weight:800; } .hfb .hf-eng4-ex p.v::before{ content:"✓ "; color:var(--ok); font-weight:800; }
.hfb .hf-eng4-ex s{ text-decoration-color:var(--hf-red); color:var(--graphite); }
.hfb .hf-eng4-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-eng4-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-eng4-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-eng4-tb > span.k{ font:700 13.5px/1.28 var(--body); background:var(--hf-grey); }
.hf-ar .hf-eng4-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-eng4-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:e4; }
.hfb .hf-eng4-ol li{ position:relative; padding-left:27px; font-size:14.5px; line-height:1.36; color:var(--ink); counter-increment:e4; }
.hfb .hf-eng4-ol li::before{ content:counter(e4); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-eng4-ol li{ padding-left:0; padding-right:27px; font-size:14px; line-height:1.55; } .hf-ar .hf-eng4-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-eng4-tabs{ display:flex; gap:4px; margin-bottom:8px; }
.hfb .hf-eng4-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; padding:0; }
.hfb .hf-eng4-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-eng4-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-eng4-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-eng4-fix{ border:2px solid var(--hf-line); border-radius:8px; padding:9px; background:var(--paper); }
.hfb .hf-eng4-w{ display:flex; flex-wrap:wrap; gap:5px; margin:0 0 7px; min-height:76px; align-content:center; }
.hfb .hf-eng4-w button{ font:600 15px/1.1 var(--body); min-height:32px; padding:3px 7px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-eng4-w button.bad{ border-color:var(--hf-red); } .hfb .hf-eng4-w button.good{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); color:var(--ok); font-weight:800; }
.hfb .hf-eng4-fb{ margin:0 0 7px; font-size:14px; line-height:1.36; color:var(--ink); min-height:58px; } .hf-ar .hf-eng4-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; min-height:66px; }
`;
    document.head.appendChild(s);
  }

  // one exam question at a time, chosen with the numbered tabs; the tabs remember what was right and wrong
  function Deck({ qs }) {
    const ar = useAr(), [k, setK] = H.K.useSlot('d:' + qs[0].id, 0), got = qs.map(x => H.K.useSlot(x.id, null)[0]), x = qs[k] || qs[0];
    return html`<div className="hf-in">${qs.length > 1 && html`<div className="hf-eng4-tabs" dir="ltr" role="group" aria-label=${ar ? 'الأسئلة' : 'Questions'}>${qs.map((y, j) => html`<button key=${j} aria-pressed=${String(j === k)} aria-label=${(ar ? 'سؤال ' : 'Question ') + (j + 1)} className=${got[j] == null ? '' : got[j] === y.q.a ? 'ok' : 'no'} onClick=${() => setK(j)}>${j + 1}</button>`)}</div>`}
      <${H.K.MCQ} key=${x.id} id=${x.id} q=${x.q} why=${x.why} /></div>`;
  }

  // tap the wrong word: [sentence, wrong word(s), right word(s), why, why in Arabic]
  function FixIt({ id, items }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [hit, setHit] = H.K.useSlot(id, {}), [s, bad, good, w, wa] = items[k], h = hit[k], done = h === bad;
    const parts = s.split(' ');
    return html`<div className="hf-eng4-fix hf-in">
      <div className="hf-eng4-tabs" dir="ltr" role="group" aria-label=${ar ? 'الجمل' : 'Sentences'}>${items.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} aria-label=${(ar ? 'جملة ' : 'Sentence ') + (j + 1)} className=${hit[j] == null ? '' : hit[j] === x[1] ? 'ok' : 'no'} onClick=${() => setK(j)}>${j + 1}</button>`)}</div>
      <div className="hf-eng4-w" dir="ltr">${parts.map((p, j) => html`<button key=${k + '-' + j} className=${done && p === bad ? 'good' : h === p ? 'bad' : ''} onClick=${() => !done && setHit(Object.assign({}, hit, { [k]: p }))}>${done && p === bad ? good : p}</button>`)}</div>
      <p className="hf-eng4-fb">${h == null ? (ar ? 'دوس على الكلمة الغلط.' : 'Tap the word that is wrong.') : done ? H.K.T(ar ? 'صح! ' + wa : 'Yes! ' + w) : (ar ? 'الكلمة دي سليمة. دوّر على الفعل وشوف فاعله.' : 'That word is fine. Find the verb, then find its subject.')}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % items.length)}>${ar ? 'اللي بعدها' : 'Next one'}</button><button className="hf-btn" onClick=${() => setHit(Object.assign({}, hit, { [k]: bad }))}>${ar ? 'ورّيني الحل' : 'Show me'}</button></div></div>`;
  }

  H.chapters.eng[4] = {
    title: 'Subject-Verb Agreement II: Rules 5 to 10', kicker: 'Chapter 4', run: 'subject-verb agreement II',
    ar: { title: 'الـ Subject-Verb Agreement (2): القواعد من 5 لـ 10', kicker: 'الفصل 4', run: 'مطابقة الفعل والفاعل (2)' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 4), arL = (window.AR && window.AR.eng && window.AR.eng.lectures && window.AR.eng.lectures[4]) || {}, arQ = arL.quiz || [];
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
      const ex = (...ls) => html`<div className="hf-eng4-ex hf-in" dir="ltr">${ls.map((l, i) => { const m = /^([xv]):/.exec(l); return html`<p key=${i} className=${m ? m[1] : ''} dangerouslySetInnerHTML=${{ __html: m ? l.slice(2) : l }}></p>`; })}</div>`;
      const tb = (cols, rows, head = true) => html`<div className="hf-eng4-tb hf-in" dir="ltr" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const ol = (en, ar) => html`<ol className="hf-eng4-ol hf-in">${(A ? ar : en).map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
      const exam = (...qs) => html`<${Box} kind="exam"><${Deck} qs=${qs} /></${Box}>`;
      const written = (id, q, en, ar, src) => html`<${Box} kind="exam" title=${src || t('Written practice', 'تدريب مقالي')}><p className="hf-p small" dir="ltr">${T(q)}</p><${Gap} h=${6} /><${Reveal} id=${id}>${s(en, ar)}</${Reveal}></${Box}>`;
      const go = (n, title, ar) => html`<div className="hf-end"><${H1}>${title}</${H1}><${P}>${ar}</${P}>
        <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [n], t: Date.now() } }}>${t('Take the Lecture ' + n + ' quiz', 'حل كويز المحاضرة ' + n)}</${Go}>
        <${Go} to=${{ mode: 'cards', cardLec: n, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
        <${Go} to=${{ mode: 'read', lec: n, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}></div>`;
      return [
        page(t('Before we start', 'قبل ما نبدأ'), h2('Last time, in one minute', 'اللي فات في دقيقة'),
          tb('72px 1fr', [['Basic Rule', 'singular subject, singular verb; plural subject, plural verb'], ['Rule 1', 'the subject comes before "of"'], ['Rule 2', 'two singular subjects with or / nor: singular'], ['Rule 3', 'with or / nor the closest subject decides'], ['Rule 4', '"and": plural, except compound nouns']], false),
          box('brain', 'Gold <b>and</b> silver ... precious metals. Gold <b>as well as</b> silver ... a precious metal. Same meaning. Same verb?', 'المعنى واحد في الجملتين. طب الفعل واحد؟<span class="ltr">Gold and silver ... precious metals.</span><span class="ltr">Gold as well as silver ... a precious metal.</span>'), grow,
          s('The mark ‡ means: true, but not written in the course files.', 'علامة ‡ معناها: معلومة صح، بس مش مكتوبة في ملفات المادة.')),

        page(t('The map of the rules', 'خريطة القواعد'), html`<div className="hf-open hf-in"><div className="hf-chap"><span className="n">4</span><span className="t">${A ? html`الفصل الرابع<br/>Rules 5 to 10` : html`Chapter four<br/>Rules 5 to 10`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Which Way Do I Look?', 'أبص على أنهي ناحية؟')}</${H1}></div>`,
          talk('proc', 'I am the verb again. Now the subject hides <b>behind</b> me, <b>before</b> a comma, even <b>after</b> "of"!', 'أنا الفعل تاني. الفاعل بقى يستخبى: مرة <b>بعدي</b>، ومرة قبل الفصلة، ومرة بعد of!'),
          talk('lens', 'Then learn the <b>signal words</b>. Each one points to the place.', 'يبقى احفظ <b>كلمات العلامة</b>. كل واحدة بتشاور على المكان.', 1), grow,
          s('Rules 5, 7 and 8 are asked most: "as well as", "fifty miles", "a lot of houses". Rule 6 (Here are ...) came in three papers. Rules 9 and 10 have not been asked in the papers we have, but the lecture teaches them.', 'أكتر حاجة بتيجي القواعد 5 و 7 و 8. القاعدة 6 (Here are) جت في 3 امتحانات. القاعدتين 9 و 10 مجوش في الورق اللي معانا، بس موجودين في المحاضرة.')),

        page('', h2('Signal word first', 'كلمة العلامة الأول'),
          s('The exam question is the same: a gap and four verbs. Ask: <b>which signal word is in the sentence?</b>', 'شكل السؤال زي ما هو: فراغ وأربع أفعال. اسأل نفسك: <b>فيه أنهي كلمة علامة في الجملة؟</b>'),
          tb('1.35fr 1fr', [['Signal in the sentence', 'Where to look'], ['along with, as well as, besides, not, together with (5a)', 'the noun before them'], ['words between parentheses (5b)', 'the noun before them'], ['here, there (6)', 'the noun after the verb'], ['a distance, a time, a sum of money (7)', 'one unit: singular'], ['a lot of, some of, all of, a third of (8)', 'the noun after "of"'], ['group, jury, family, team (9)', 'the meaning: one unit or the members'], ['if, I wish: not real (10)', 'always "were"']])),

        page('', fig('en-rule-map', 'All ten rules on one map', 'القواعد العشرة على خريطة')),

        page(t('Rule 5a', 'القاعدة 5a'), h1('Rule 5a: words that do not count', 'القاعدة 5a: كلام مش محسوب'),
          def('<b>Rule 5a.</b> Sometimes the subject is separated from the verb by such words as <b>along with, as well as, besides, not, together with</b>, etc. These words and phrases are <b>not part of the subject</b>. Ignore them and use a singular verb when the subject is singular.', '<b>القاعدة 5a:</b> أحيانًا فيه كلام بيفصل بين الفاعل والفعل. الكلام ده <b>مش من الفاعل</b>، فتجاهله، ولو الفاعل مفرد حط فعل مفرد.<span class="ltr">along with, as well as, besides, not, together with</span>'),
          ex('<b>Steve</b> <s>together with his friends</s> <b>is</b> playing soccer.', '<b>Silver</b> <s>as well as gold</s> <b>is</b> a precious metal.', 'This <b>singer</b>, <s>along with a few others</s>, <b>plays</b> the harmonica on stage.', '<b>Excitement</b>, <s>as well as nervousness</s>, <b>is</b> the cause of her shaking.'), grow,
          hand('Our trick: imagine a door that closes on the phrase.', 'حيلة من عندنا: تخيل باب بيتقفل على العبارة دي.')),

        page('', h2('Two more, and the word "not"', 'مثالين كمان، وكلمة not'),
          s('From the course book (p. 13):', 'من كتاب المادة (صفحة 13)، السياسي ومعاه الصحفيين:'),
          ex('The <b>politician</b>, <s>along with the newsmen</s>, <b>is</b> expected shortly.'),
          s('With <b>not</b>, the verb follows the captain, not the players:', 'ومع <b>not</b> الفعل بيمشي مع الكابتن، مش اللعيبة:'),
          ex('The <b>captain</b>, <s>not his players</s>, <b>is</b> responsible.'),
          talk('dev', 'So after "as well as" the verb is always singular?', 'يعني مع as well as الفعل مفرد دايمًا؟'),
          talk('lens', '<b>No!</b> The rule says "ignore the phrase". If the real subject is plural, the verb is plural.', '<b>لأ!</b> القاعدة بتقول "تجاهل العبارة". لو الفاعل الحقيقي جمع، الفعل جمع.', 1),
          ex('The <b>employees</b>, <s>as well as their colleagues</s>, <b>have</b> been robbed.')),

        page('', h1('"as well as" is not "and"', 'كلمة as well as مش زي and'),
          tb('1fr 1fr', [['and (Rule 4)', 'as well as (Rule 5a)'], ['two subjects', 'one subject'], ['Gold <b>and</b> silver <b>are</b> precious metals.', 'Gold <b>as well as</b> silver <b>is</b> a precious metal.']]),
          p('The meaning is close, but the grammar is different.', 'المعنى قريب، بس القاعدة مختلفة: كلمة and بتجمع، و as well as <b>مبتجمعش</b>.'),
          s('In the exams:', 'وفي الامتحانات:'),
          ex('The <b>leader</b> <s>as well as his brothers</s> <b>belongs</b> to the same tribe.', 'The <b>boss</b>, <s>as well as his colleagues</s>, <b>has</b> been robbed.', '<b>Gold</b>, <s>as well as platinum</s>, <b>has</b> recently risen in price.'), grow,
          talk('mgr', 'They robbed me and my colleagues, and you count only <b>me</b>?', 'سرقوني أنا وزمايلي، وإنتوا بتعدّوني <b>لوحدي</b>؟')),

        page('', fig('en-ignore', 'Change the joining word', 'غيّر الكلمة اللي في النص')),

        page('', exam(mq('q-leader', /^The leader/), mq('q-boss', /^The boss/), mq('q-emp', /^The employees/), mq('q-gold', /^Gold/)), grow,
          hand('One of these four has a plural subject. Find it.', 'واحدة من الأربعة فاعلها جمع. طلّعها.')),

        page(t('Rule 5b: parentheses', 'القاعدة 5b: الأقواس'), h1('Rule 5b: ( ... )', 'القاعدة 5b: الأقواس'),
          def('<b>Rule 5b.</b> Parentheses are not part of the subject.', '<b>القاعدة 5b:</b> الكلام اللي بين القوسين (parentheses) مش من الفاعل.'),
          ex('<b>Joe</b> <s>(and his trusty mutt)</s> <b>was</b> always welcome.'),
          s('Even the word <b>and</b> inside the parentheses does not make the subject plural. If the sentence sounds awkward, the book advises rewriting it.', 'حتى لو جوه القوسين كلمة <b>and</b>، الفاعل يفضل مفرد. ولو الجملة شكلها غريب، الكتاب بينصح تعيد صياغتها.'),
          s('Take the parentheses away and it changes (Rule 4):', 'شيل القوسين والحكاية تتغير (القاعدة 4):'),
          ex('Joe <b>and</b> his trusty mutt <b>were</b> always welcome.'), grow,
          talk('dev', 'What is a mutt?', 'يعني إيه mutt؟'),
          talk('cust', 'A dog. A loyal one. And he is <b>not</b> counted. Poor dog.', 'كلب، ووفي كمان. ومع ذلك <b>مش محسوب</b>. مسكين.', 1)),
        page(t('Rule 6: here, there', 'القاعدة 6: كلمات here و there'), h1('Rule 6: look behind the verb', 'القاعدة 6: بص ورا الفعل'),
          def('<b>Rule 6.</b> In sentences beginning with <b>here</b> or <b>there</b>, the true subject <b>follows</b> the verb.', '<b>القاعدة 6:</b> في الجمل اللي أولها <b>here</b> أو <b>there</b> الفاعل الحقيقي بييجي <b>بعد</b> الفعل.'),
          ex('There <b>are</b> four <b>hurdles</b> to jump.', 'There <b>is</b> a high <b>hurdle</b> to jump.', 'Here <b>are</b> the <b>keys</b>.', 'Here <b>is</b> your <b>key</b>.'),
          box('watch', 'The Arabic word for "there is / there are" never changes, so students write "there is" for everything. In English look at the noun after it.', 'كلمة <b>"فيه"</b> عندنا مبتتغيرش: فيه كتاب، فيه كتب. في الإنجليزي لازم تبص على الاسم اللي بعدها:<span class="ltr">There is a book. / There are books.</span>'), grow,
          s('In the exams: Here <b>are</b> the books you asked for. Here <b>are</b> your keys.', 'في الامتحانات:<span class="ltr">Here are the books you asked for.</span><span class="ltr">Here are your keys.</span>')),

        page('', h2('The "there\'s" habit', 'عادة there\'s'),
          p('<b>There\'s</b> is a contraction of <b>there is</b>. It leads to bad habits in informal sentences, because "there\'s" is easier to say than "there are".', 'كلمة <b>there\'s</b> اختصار <b>there is</b>، يعني مفرد. الناس بتقولها غلط في الكلام العادي عشان أسهل في النطق من there are.'),
          ex('x:There\'s a lot of people here today.', 'v:There <b>are</b> a lot of <b>people</b> here today.'),
          def('Take care <b>never</b> to use there\'s with a plural subject.', 'خد بالك: <b>أوعى</b> تستخدم there\'s مع فاعل جمع.'),
          s('The same with "have to" (Quiz 2). The true subject is "people":', 'ونفس الكلام مع have to (Quiz 2). الفاعل الحقيقي people وهو جمع:'),
          ex('There <b>have</b> to be some <b>people</b> left who care about English.'), grow,
          talk('spk', 'But it is so easy to say...', 'بس دي سهلة أوي على اللسان...'),
          talk('lens', 'Say it at home. Do not write it in my exam.', 'قولها في البيت. ماتكتبهاش في الامتحان.', 1)),

        page('', exam(mq('q-here1', /^Here -+ the books/), mq('q-here2', /^Here\.+ your keys/), mq('q-have2', /Quiz 2, item 10:/)), grow,
          hand('The answer is hiding after the gap.', 'الإجابة مستخبية بعد الفراغ.')),

        page(t('Rule 7: one unit', 'القاعدة 7: وحدة واحدة'), h1('Rule 7: three miles IS', 'القاعدة 7: معاها is'),
          def('<b>Rule 7.</b> Use a <b>singular</b> verb with <b>distances, periods of time, sums of money</b>, etc., when considered as a <b>unit</b>.', '<b>القاعدة 7:</b> المسافات ومدد الوقت ومبالغ الفلوس وما شابه فعلها <b>مفرد</b> لما نحسبها <b>وحدة واحدة (unit)</b>.'),
          ex('Three miles <b>is</b> too far to walk.', 'Five years <b>is</b> the maximum sentence for that offense.', 'Ten dollars <b>is</b> a high price to pay.'),
          s('<b>BUT:</b> when we mean separate pieces of paper, not one price:', '<b>لكن</b> لو بنتكلم عن ورق الفلوس نفسه، حتة حتة:'),
          ex('Ten dollars (i.e., dollar bills) <b>were</b> scattered on the floor.'), grow,
          box('watch', '<b>The test:</b> after the verb, is there a word for the whole amount: a distance, a price, a long time, a load, too far, too much? Then it is one unit.', '<b>الاختبار:</b> لو بعد الفعل فيه وصف للكمية كلها، زي a price أو a long time أو a load أو too far أو too much، تبقى وحدة واحدة.')),

        page('', fig('en-unit', 'One amount, or ten pieces?', 'كمية واحدة ولا عشر حتت؟')),

        page('', exam(mq('q-miles', /^Fifty miles/), mq('q-eight', /^Eight dollars/), mq('q-tons', /^Ten tons/), mq('q-four', /^Four years/), mq('q-six', /Quiz 2, item 6:/)), grow,
          hand('Four papers asked Rule 7. The answer was "is" every time.', 'أربع ورقات سألت في القاعدة 7، وكل مرة الإجابة is.')),

        page(t('Rule 8: portions', 'القاعدة 8: الأجزاء'), h1('Rule 8: the rule that turns around', 'القاعدة 8: القاعدة اللي بتلف'),
          def('<b>Rule 8.</b> With words that indicate <b>portions</b> (e.g., <b>a lot, a majority, some, all</b>), Rule 1 is <b>reversed</b>: we are guided by the noun <b>after of</b>. Singular noun, singular verb. Plural noun, plural verb.', '<b>القاعدة 8:</b> مع كلمات <b>الأجزاء (portions)</b> زي a lot و a majority و some و all القاعدة 1 <b>بتتعكس</b>: بنمشي ورا الاسم اللي <b>بعد of</b>. مفرد ياخد مفرد، وجمع ياخد جمع.'),
          tb('1fr 1fr', [['After "of": singular', 'After "of": plural'], ['A lot of the pie <b>has</b> disappeared.', 'A lot of the pies <b>have</b> disappeared.'], ['A third of the city <b>is</b> unemployed.', 'A third of the people <b>are</b> unemployed.'], ['All of the pie <b>is</b> gone.', 'All of the pies <b>are</b> gone.'], ['Some of the pie <b>is</b> missing.', 'Some of the pies <b>are</b> missing.']]), grow,
          s('One pie: a part of it is singular. Pies are many.', 'كلمة pie فطيرة واحدة، فالجزء منها مفرد. وكلمة pies فطاير كتير.')),

        page('', h2('Portions in the exams, and water', 'الأجزاء في الامتحانات، والمية'),
          ex('A lot of <b>houses have</b> collapsed in the storm.', 'The majority of the <b>applicants are</b> girls.', 'Some of the <b>students have</b> left the classroom.', 'Some of this <b>book is</b> not very entertaining.'),
          def('<b>Uncountable nouns</b> after "of" are singular ‡.', '<b>الأسماء اللي مبتتعدش</b> بعد of مفرد ‡، زي المية (water) والمعلومات (information).'),
          ex('Some of the <b>water was</b> on the floor.', 'All of the <b>information is</b> correct.'),
          def('<b>Half and fractions are portions too:</b> there is one court, but many players.', '<b>النص والكسور أجزاء برضه.</b> الملعب (court) واحد، بس اللعيبة كتير:'),
          ex('More than half of the basketball <b>court is</b> used for volleyball practice.', 'More than half of the <b>players are</b> new.')),

        page('', exam(mq('q-houses', /^A lot of houses/), mq('q-major', /^The majority/), mq('q-studs', /^Some of the students/), mq('q-book', /^Some of this book/), mq('q-assign', /^Some of my students/), mq('q-court', /Quiz 2, item 1:/), mq('q-potat', /Quiz 2, item 2:/)), grow,
          hand('Put your finger on the noun after "of".', 'حط صباعك على الاسم اللي بعد of.')),
        page(t('Rule 1 or Rule 8?', 'القاعدة 1 ولا 8؟'), h1('Two rules, one little "of"', 'قاعدتين وكلمة of واحدة'),
          p('A <b>portion</b> (how much, how many) before "of"? Look <b>after</b>. A real <b>thing</b> (a bouquet, the price, the quality, one)? It is the subject.', 'الكلمة اللي قبل of بتقول <b>قد إيه</b>؟ يبقى جزء، وبص <b>بعد</b> of. ولا هي <b>حاجة بذاتها</b> زي bouquet أو price أو quality أو one؟ يبقى هي الفاعل.'),
          tb('1fr 1fr 1.25fr', [['Before "of"', 'Rule', 'Example'], ['a thing: bouquet, price, quality, pair', 'Rule 1: before "of"', 'The price of these jeans is reasonable.'], ['one, each, every one, either', 'singular', 'One of the books has been missing.'], ['a lot, some, all, a third, half, the majority', 'Rule 8: after "of"', 'Some of the pies are missing.'], ['a number', 'plural (many)', 'A number of suggestions were made.'], ['the number', 'singular ‡', 'The number of students is growing.']])),

        page('', fig('en-portion', 'Before or after "of"?', 'قبل of ولا بعدها؟')),

        page('', h2('A number, the number, none', 'تعبيرات a number و the number و none'),
          def('<b>"A number of" means "many"</b>: plural.', '<b>تعبير a number of</b> معناه <b>كتير</b>، والفعل جمع.'),
          ex('A number of suggestions <b>were</b> made.', 'A number of people <b>were</b> reported to have fallen sick.'),
          def('<b>"The number of" is the opposite</b> ‡: the subject is one number.', '<b>تعبير the number of</b> العكس ‡: معناه الرقم نفسه، وهو واحد.'),
          ex('The number of students <b>is</b> growing.'),
          box('watch', '<b>None of</b> my friends ... there (midterm B). The expected answer was <b>was</b>, reading "none" as "not one" ‡. Modern English also accepts a plural verb ‡. No rule in the lecture names this word.', 'جملة midterm B كانت:<span class="ltr">None of my friends ... there.</span>المتوقع <b>was</b>، لأن none يعني "ولا واحد" ‡. والجمع مقبول كمان ‡. الكلمة دي مالهاش قاعدة في المحاضرة.'), grow,
          hand('"a" number = many. "the" number = one figure.', 'مع a يعني كتير، ومع the يعني رقم واحد.')),

        page('', html`<${Box} kind="pencil" title=${t('Look before or after "of"?', 'قبل of ولا بعدها؟')}>${s('B = before "of" (Rule 1). A = after "of" (Rule 8).', 'اختار B لو هتبص قبل of، و A لو هتبص بعدها.')}</${Box}>`,
          html`<${Sort} id="s1" bins=${[['B', 'before'], ['A', 'after']]} items=${[['a lot of the pies', 1], ['the price of these jeans', 0], ['half of the court', 1], ['one of the books', 0], ['the majority of the applicants', 1], ['the quality of the candies', 0], ['a third of the city', 1], ['a bouquet of yellow roses', 0]]} />`),

        page('', exam(mq('q-numpe', /^A number of people/), mq('q-sugg', /Quiz 2, item 11:/)), grow,
          hand('Read "a number of" as "many".', 'اقرا a number of كأنها "كتير".')),

        page(t('Rule 9: collective nouns', 'القاعدة 9: أسماء الجمع'), h1('Rule 9: the writer decides', 'القاعدة 9: الكاتب هو اللي يقرر'),
          def('<b>Rule 9.</b> With <b>collective nouns</b> such as <b>group, jury, family, audience, population</b>, the verb might be singular or plural, depending on the <b>writer\'s intent</b>.', '<b>القاعدة 9:</b> مع <b>collective nouns</b> (كلمة واحدة جواها ناس كتير) زي group و jury و family و audience و population الفعل ممكن يبقى مفرد أو جمع <b>حسب قصد الكاتب (writer\'s intent)</b>.'),
          ex('All of my family <b>has</b> arrived OR <b>have</b> arrived.', 'Most of the jury <b>is</b> here OR <b>are</b> here.', 'A third of the population <b>was</b> not in favor OR <b>were</b> not in favor of the bill.'),
          s('<b>How to choose:</b> one unit acting together: singular. The members, each doing something: plural.', '<b>تختار إزاي؟</b> المجموعة بتتصرف كوحدة واحدة: مفرد. الأفراد كل واحد بيعمل حاجة: جمع.'), grow,
          talk('scales', 'I am the jury. Today we are one. Yesterday we argued for six hours.', 'أنا هيئة المحلفين (jury). النهارده إحنا واحد. وامبارح اتخانقنا ست ساعات.')),

        page('', h2('Be consistent', 'خليك ثابت'),
          p('Anyone who uses a plural verb with a collective noun must be <b>accurate</b> and <b>consistent</b> (book p. 15). Do not mix singular and plural for the same noun in one sentence.', 'اللي يستخدم الجمع مع اسم جمعي لازم يبقى <b>دقيق</b> و <b>ثابت (consistent)</b>، كتاب المادة صفحة 15. متخلطش مفرد وجمع لنفس الكلمة في نفس الجملة.'),
          ex('x:The staff <b>is</b> deciding how <b>they</b> want to vote.', 'v:The staff <b>are</b> deciding how <b>they</b> want to vote.', 'v:The staff <b>members are</b> deciding how they want to vote.'),
          s('The first is <b>flawed</b>: singular "is" with plural "they". The second is <b>consistent</b>. The third is <b>even better</b>.', 'الأولى <b>غلط (flawed)</b>: كلمة is مفرد وبعدها they جمع. التانية <b>ثابتة</b>. والتالتة <b>أحسن كمان</b>.'), grow,
          s('<b>Quiz 2:</b> The water polo team <b>has</b> won the state championship for the second time. The team won together, as one unit. British writers often use "have" here ‡, but the expected answer is "has".', '<b>في Quiz 2</b> الفريق كسب مع بعضه كوحدة واحدة، يبقى has. البريطانيين بيستخدموا have كتير هنا ‡، بس الإجابة المتوقعة has:<span class="ltr">The water polo team has won ...</span>')),

        page('', fig('en-staff', 'Can you make it consistent?', 'تعرف تخليها ثابتة؟')),

        page(t('Rule 10: were', 'القاعدة 10: كلمة were'), h1('Rule 10: were, for what is not real', 'القاعدة 10: كلمة were للي مش حقيقي'),
          def('<b>Rule 10.</b> The word <b>were</b> replaces <b>was</b> in sentences that express a <b>wish</b> or are <b>contrary to fact</b>.', '<b>القاعدة 10:</b> كلمة <b>were</b> بتيجي بدل <b>was</b> في جمل <b>التمني (wish)</b> أو الجمل اللي <b>عكس الواقع (contrary to fact)</b>.'),
          ex('If Joe <b>were</b> here, you\'d be sorry.', 'I wish it <b>were</b> Friday.', 'If I <b>were</b> you ‡, ...', 'I wish she <b>were</b> here ‡.'),
          talk('dev', 'Joe is singular. Why not "was"?', 'طب Joe مفرد. ليه مش was؟'),
          talk('lens', 'Because Joe is <b>not actually here</b>.', 'عشان Joe <b>مش هنا أصلًا</b>.', 1), grow,
          s('A <b>real</b> past fact keeps "was": Joe <b>was</b> here yesterday.', 'لو الكلام <b>حصل فعلًا</b> نرجع لـ was:<span class="ltr">Joe was here yesterday.</span>')),

        page('', h2('Its long name: the subjunctive mood', 'اسمها الطويل: الـ subjunctive mood'),
          def('<b>Subjunctive mood:</b> used to express things that are <b>hypothetical, wishful, imaginary, or factually contradictory</b>.', 'الـ <b>subjunctive mood</b>: بنعبّر بيها عن حاجات افتراضية أو أمنيات أو خيالية أو عكس الحقيقة:<span class="ltr">hypothetical, wishful, imaginary, or factually contradictory</span>'),
          s('It pairs <b>singular subjects</b> with what we usually think of as <b>plural verbs</b> (book p. 15).', 'بتحط <b>فاعل مفرد</b> مع فعل متعودين نشوفه <b>جمع</b> (كتاب المادة صفحة 15).'),
          html`<${Sort} id="s2" bins=${[['was', 'was'], ['were', 'were']]} items=${[['Joe ... here yesterday.', 0], ['I wish it ... Friday.', 1], ['If Joe ... here, you\'d be sorry.', 1], ['I wish she ... here.', 1]]} />`, grow,
          hand('Real past: was. Dream: were.', 'حصل بجد: was. حلم: were.')),
        page('', html`<${Fireside} sub=${t('Tonight: Rule 1 and Rule 8. (our invention)', 'الليلة: القاعدة 1 والقاعدة 8 (من خيالنا)')} />`,
          html`<${Chat} names=${[t('Rule 1', 'القاعدة 1'), t('Rule 8', 'القاعدة 8')]} lines=${A ? [
            [0, 'الفاعل <b>قبل</b> of. خلصت.'], [1, 'مش مع الأجزاء. معايا <b>بعد</b> of.'],
            [0, 'البوكيه هو اللي بيدّي لون، مش الورد.'], [1, 'صح. بس "كتير من البيوت"، مين اللي وقع؟'],
            [0, 'البيوت...'], [1, 'شفت؟ كلمة a lot مش حاجة. دي <b>كمية</b>.'],
            [0, 'يبقى اسأل: <b>حاجة</b> ولا <b>كمية</b>؟'], [1, 'بالظبط. ومحدش يتخانق.']] : [
            [0, 'The subject is <b>before</b> "of". Finished.'], [1, 'Not with portions. With me it is <b>after</b>.'],
            [0, 'The bouquet lends color, not the roses.'], [1, 'True. But "a lot of houses": who collapsed?'],
            [0, 'The houses...'], [1, 'See? "A lot" is not a thing. It is an <b>amount</b>.'],
            [0, 'So ask: a <b>thing</b> or an <b>amount</b>?'], [1, 'Exactly. And nobody fights.']]} />`),

        page(t('Three special subjects', '3 حالات خاصة'), h1('Three subjects with a trick', '3 فاعلين فيهم خدعة'),
          def('<b>Either of / neither of + plural noun: singular.</b> The subject is "either", before "of" (Rule 1): the one or the other.', '<b>تعبير either of أو neither of وبعده جمع: مفرد.</b> الفاعل كلمة either نفسها قبل of (القاعدة 1)، يعني أي واحدة من الاتنين.'),
          ex('<b>Either</b> of the classic cars <b>is</b> for sale.'),
          def('<b>One of those who + plural verb.</b> "who" stands for "those", which is plural.', '<b>تعبير one of those who وبعده فعل جمع.</b> كلمة who راجعة على those (الناس دول) وهي جمع.'),
          ex('That skier is one of <b>those who compete</b> nationally.'),
          s('Do not mix it with <b>One</b> of the books <b>has</b>: there "one" is the subject. After <b>who</b>, the verb belongs to "those".', 'متلخبطهاش مع one of the books. هناك الفاعل one فالفعل has. أما بعد <b>who</b> فالفعل تبع those.')),

        page('', h2('Two subjects, or one person?', 'اتنين ولا شخص واحد؟'),
          def('<b>A limousine and driver are</b> in the driveway (Quiz 2). A car and a person are two subjects (Rule 4), not a compound noun like "bed and breakfast".', '<b>عربية ليموزين وسواق</b> (Quiz 2): حاجتين مختلفتين، يبقى are (القاعدة 4). مش اسم مركب زي bed and breakfast.'),
          ex('A limousine <b>and</b> driver <b>are</b> in the driveway.'),
          s('The book prints no key. Some teachers could see them as one unit ‡, but Rule 4 supports <b>are</b>.', 'الكتاب مفيهوش إجابة مطبوعة. ممكن حد يشوفهم وحدة واحدة ‡، بس القاعدة 4 بتأيد <b>are</b>.'),
          def('<b>The famous singer and composer has</b> arrived (Final 2023/24): one "the", so <b>one person</b> with two jobs ‡.', '<b>المغني والملحن المشهور</b> (فاينال 2023/24): كلمة the مرة واحدة، يعني <b>شخص واحد</b> بوظيفتين ‡، والفعل has.'),
          ex('<b>The</b> famous singer and composer <b>has</b> arrived.', '<b>The</b> singer and <b>the</b> composer <b>have</b> arrived.')),

        page('', exam(mq('q-either', /Quiz 2, item 3:/), mq('q-skier', /Quiz 2, item 9:/), mq('q-limo', /Quiz 2, item 4:/), mq('q-singer', /singer and composer/)), grow,
          hand('Who is really doing the verb?', 'مين اللي بيعمل الفعل بجد؟')),

        page(t('The right form', 'الشكل المناسب'), h1('Right number, wrong form', 'العدد صح والشكل غلط'),
          s('Often two choices have the right number. Read the word <b>after the gap</b>:', 'كتير بتلاقي اختيارين عددهم صح. اقرا الكلمة اللي <b>بعد الفراغ</b>:'),
          tb('1.3fr 1fr', [['After the gap', 'You need'], ['been, risen, left, collapsed', 'has / have'], ['an adjective, a noun or an -ing form', 'is / are'], ['after will and may', 'a base form (may be)']]),
          p('<b>Worked example (midterm B)</b>', '<b>مثال محلول من ميدتيرم B</b>'),
          ex('Gold, as well as platinum, ___ recently risen in price.'),
          ol(['<b>Number:</b> gold, singular: is, was or has.', '<b>Form:</b> "risen" needs <b>has</b>.'], ['<b>العدد:</b> الفاعل gold مفرد، يعني is أو was أو has.', '<b>الشكل:</b> كلمة risen تصريف تالت محتاجة <b>has</b>.']), grow,
          hand('"been" alone is never a complete verb. Cross it out!', 'كلمة been لوحدها عمرها ما تبقى فعل كامل. اشطبها!')),

        page('', h2('The past simple fits everyone', 'الماضي البسيط بيمشي مع الكل'),
          s('When the past simple is a choice, it fits <b>every</b> subject ‡:', 'لو من الاختيارات ماضي بسيط، فهو ماشي مع <b>أي</b> فاعل ‡:'),
          ex('Some of my students <b>finished</b> their assignment without asking.'),
          s('"finishes" and "has finished" are singular, so they are wrong with "students" (Final 2023/24).', 'الاختيارين finishes و has finished للمفرد، فغلط مع students (فاينال 2023/24).'),
          html`<${Dumb} qa=${A ? [
            ['لو الجملة فيها علامتين، زي as well as و of؟', 'ابدأ بالعبارة اللي بتتجاهلها. شيلها، وبص على اللي فاضل.'],
            ['كلمة majority نفسها مفرد. ليه are؟', 'عشان هي جزء، والقاعدة 8 بتبص على الاسم بعد of.'],
            ['هل fifty miles are غلط دايمًا؟', 'كمسافة واحدة أيوه. القاعدة بتستخدم الجمع لما نقصد حتت منفصلة، زي ورق الفلوس.']] : [
            ['What if a sentence has two signals, like "as well as" and "of"?', 'Begin with the phrase you can ignore. Remove it, then look at what is left.'],
            ['"Majority" itself is singular. Why "are"?', 'Because it is a portion, and Rule 8 looks at the noun after "of".'],
            ['Is "fifty miles are" always wrong?', 'As one distance, yes. The lecture uses the plural when we mean separate pieces, like the dollar bills.']]} />`),

        page(t('Which rule?', 'أنهي قاعدة؟'), fig('en-which-rule', 'Ask the questions in order', 'اسأل الأسئلة بالترتيب')),

        page('', html`<${Box} kind="pencil" title=${t('Repair shop', 'ورشة التصليح')}>${s('One word is wrong in each sentence.', 'في كل جملة كلمة واحدة غلط.')}</${Box}>`,
          html`<${FixIt} id="fix" items=${[
            ['Some of the potatoes is salted.', 'is', 'are', 'Rule 8: potatoes is plural, and "some" is a portion.', 'القاعدة 8: كلمة some جزء، و potatoes جمع.'],
            ['Six dollars are too much to pay for a gumdrop.', 'are', 'is', 'Rule 7: one sum of money.', 'القاعدة 7: مبلغ واحد.'],
            ['The weather in the Western states are cold sometimes.', 'are', 'is', 'Basic Rule: the subject is "the weather".', 'القاعدة الأساسية: الفاعل the weather (الجو) مفرد.'],
            ['A number of suggestions was made.', 'was', 'were', '"A number of" means many.', 'تعبير a number of معناه كتير.'],
            ['There\'s a lot of people here today.', 'There\'s', 'There are', 'Rule 6: the true subject, "a lot of people", is plural.', 'القاعدة 6: الفاعل الحقيقي ناس كتير، يعني جمع.'],
            ['If Joe was here, you\'d be sorry.', 'was', 'were', 'Rule 10: Joe is not here, so the idea is contrary to fact.', 'القاعدة 10: مش هنا أصلًا، يعني عكس الواقع.']]} />`),

        page(t('Quiz 2 solved', 'حل Quiz 2'), h2('Quiz 2 of the course book, solved', 'حل Quiz 2 من كتاب المادة'),
          tb('26px 1.75fr 1fr', [['', 'Correct sentence', 'Why'], ['1', 'More than half of the basketball court <b>is</b> used for volleyball practice.', 'Rule 8: court'], ['2', 'Some of the potatoes <b>are</b> salted.', 'Rule 8: potatoes'], ['3', 'Either of the classic cars <b>is</b> for sale.', 'either: singular'], ['4', 'A limousine and driver <b>are</b> in the driveway.', 'Rule 4: and'], ['5', 'Neither my radio nor my television <b>is</b> working.', 'Rule 2'], ['6', 'Six dollars <b>is</b> too much to pay for a gumdrop.', 'Rule 7: one sum']]), grow,
          s('The book prints no answer key: each answer comes from the rule beside it. Items 4 and 5 revise Chapter 3.', 'الكتاب مفيهوش إجابات، فكل إجابة جاية من القاعدة اللي جنبها. رقم 4 ورقم 5 مراجعة على الفصل 3.')),

        page('', h2('Quiz 2, the other half', 'باقي Quiz 2'),
          tb('26px 1.75fr 1fr', [['', 'Correct sentence', 'Why'], ['7', 'The weather in the Western states <b>is</b> cold sometimes.', 'Basic Rule: weather'], ['8', 'The water polo team <b>has</b> won the state championship for the second time.', 'Rule 9: one unit'], ['9', 'That skier is one of those who <b>compete</b> nationally.', 'who = those'], ['10', 'There <b>have</b> to be some people left who care about English.', 'Rule 6: people'], ['11', 'A number of suggestions <b>were</b> made.', 'a number of = many']]), grow,
          box('watch', '<b>Item 7:</b> "in the Western states" only says where, so "states" is the trap.', '<b>رقم 7:</b> عبارة in the Western states بتقول المكان بس، وكلمة states هي الفخ.')),

        page('', exam(mq('q-radio', /Quiz 2, item 5:/), mq('q-weath', /Quiz 2, item 7:/), mq('q-polo', /Quiz 2, item 8:/)), grow,
          hand('Three old friends: Rule 2, the Basic Rule and Rule 9.', 'القاعدة 2، والقاعدة الأساسية، والقاعدة 9.')),

        page(t('Exam corner', 'ركن الامتحان'), h2('Write it in the exam', 'لو جت مقالي'),
          written('w1', 'How does Rule 8 differ from Rule 1? Give examples.', '<b>Rule 1:</b> the subject comes before "of": A bouquet of yellow roses <b>lends</b> color. <b>Rule 8:</b> portions (a lot, a majority, some, all, a third) reverse it: we follow the noun after "of". A lot of the pie <b>has</b> disappeared; a lot of the pies <b>have</b> disappeared.', '<b>القاعدة 1:</b> الفاعل قبل of. <b>القاعدة 8:</b> كلمات الأجزاء بتعكسها، فبنمشي ورا الاسم اللي بعد of. الأمثلة:<span class="ltr">A bouquet of yellow roses lends color.</span><span class="ltr">A lot of the pie has disappeared.</span><span class="ltr">A lot of the pies have disappeared.</span>'), grow,
          box('brain', 'Close the book and write the signal words of Rule 5a from memory. There are <b>five</b> in the lecture.', 'اقفل الكتاب واكتب كلمات القاعدة 5a من دماغك. في المحاضرة <b>خمسة</b>.')),

        page('', written('w2', 'Explain: "Ten dollars is a high price to pay" and "Ten dollars were scattered on the floor".', 'First: one sum of money, a unit, so singular (Rule 7). Second: ten separate dollar bills, so plural.', 'الأولى مبلغ واحد (unit) يبقى مفرد، القاعدة 7. والتانية 10 ورقات منفصلة يبقى جمع.', t('Lecture example', 'مثال المحاضرة')),
          written('w3', 'Joe is singular. Why do we say "If Joe were here"?', 'He is not actually here: contrary to fact, so "were" replaces "was" (the subjunctive mood).', 'لأنه مش هنا أصلًا. الكلام عكس الواقع، فـ were بتيجي بدل was، وده الـ subjunctive mood.', t('Lecture example', 'مثال المحاضرة'))),

        page('', html`<${Box} kind="exam" title=${t('Practice questions', 'أسئلة تدريب')}><${Deck} qs=${[pq('p-steve', /^Steve/), pq('p-hurd', /four hurdles/), pq('p-bills', /dollar bills/), pq('p-city', /third of the city/), pq('p-fri', /^I wish/), pq('p-joe', /tell us about Joe/)]} /></${Box}>`),

        page('', html`<${Box} kind="pencil" title=${t('Match the rule', 'وصّل القاعدة')}></${Box}>`,
          html`<${Match} id="m1" left=${['Rule 5', 'Rule 6', 'Rule 7', 'Rule 8', 'Rule 9', 'Rule 10']} right=${['Most of the jury is here.', 'Four years is a long time.', 'I wish it were Friday.', 'Joe (and his mutt) was welcome.', 'Here is your key.', 'All of the pies are gone.']} answer=${[3, 4, 1, 5, 0, 2]} />`),

        page(t('Bullet points', 'الخلاصة'), html`<${Bullets} items=${A ? [
            '<b>العلامة، وبعدها العدد، وبعدها الشكل.</b>', '<b>القاعدة 5:</b> العبارات زي as well as والأقواس مش من الفاعل. بس لو الفاعل جمع، الفعل جمع.', '<b>القاعدة 6:</b> مع here و there الفاعل بعد الفعل. وكلمة there\'s للمفرد بس.', '<b>القاعدة 7:</b> المسافة والوقت والفلوس كوحدة واحدة مفرد.', '<b>القاعدة 8:</b> مع الأجزاء بص بعد of.', 'تعبير a number of جمع، و the number of مفرد ‡.', '<b>القاعدة 9:</b> الاسم الجمعي حسب قصد الكاتب، بس خليك ثابت.', '<b>القاعدة 10:</b> كلمة were للتمني وعكس الواقع.', 'كلمة either of مفرد، وبعد those who الفعل جمع.'] : [
            '<b>Signal word, then number, then form.</b>', '<b>Rule 5:</b> "as well as", "along with" and parentheses are not part of the subject. A plural subject still takes a plural verb.', '<b>Rule 6:</b> with here / there the subject follows the verb. There\'s = there is.', '<b>Rule 7:</b> a distance, a time or a sum as one unit: singular.', '<b>Rule 8:</b> portions: look after "of".', '"A number of" is plural; "the number of" is singular ‡.', '<b>Rule 9:</b> collective nouns: the writer\'s intent, but be consistent.', '<b>Rule 10:</b> "were" for a wish or something contrary to fact.', 'Either of: singular. Those who: plural verb.']} />`),

        page('', go(4, t('All ten rules are yours.', 'القواعد العشرة بقوا بتوعك.'), t('The verb has nowhere to hide now. Prove it.', 'الفعل مبقاش عنده مكان يستخبى فيه. ورّينا.')))
      ].map((x, i, all) => i === all.length - 1 ? Object.assign(x, { center: true }) : x);
    }
  };
})();
