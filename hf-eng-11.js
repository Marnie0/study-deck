// Head First chapter for English Language Lecture 11 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Punctuation (periods, the four comma rules, the comma that changes the meaning, spacing) and the paragraph question of the final: the method in five steps,
// linking words, the idea bank, the worked example, the three model paragraphs and the two past finals' paragraphs.
// The long paragraphs are read from the lecture's own notes and the exam pages. Scenes and jokes marked "ours" are ours; ‡ = not printed in the book or slides.
(function () {
  const H = window.HF; H.chapters.eng = H.chapters.eng || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-eng11')) {
    const s = document.createElement('style'); s.id = 'hf-css-eng11';
    s.textContent = `
.hfb .hf-eng11-e{ margin:0; direction:ltr; text-align:left; font:500 15px/1.4 var(--body); color:var(--ink); border-left:3px solid var(--hf-k); padding:1px 0 1px 9px; }
.hfb .hf-eng11-e b, .hfb .hf-eng11-para b{ color:var(--hf-k); font-weight:800; }
.hfb .hf-eng11-e.no{ border-color:var(--hf-red); } .hfb .hf-eng11-e.no b{ color:var(--hf-red); } .hfb .hf-eng11-e.ok{ border-color:var(--ok); } .hfb .hf-eng11-e.ok b{ color:var(--ok); }
.hfb .hf-eng11-e + .hf-eng11-e{ margin-top:6px; }
.hfb .hf-eng11-para{ margin:0; direction:ltr; text-align:left; font:400 14px/1.4 var(--body); color:var(--ink); }
.hfb .hf-eng11-g{ display:grid; border:1.5px solid var(--hf-line); border-radius:7px; overflow:hidden; }
.hfb .hf-eng11-g > span{ padding:4px 7px; font-size:14px; line-height:1.33; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-eng11-g > span.h{ font:800 13.5px/1.3 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-eng11-g > span.k{ font-weight:800; color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-eng11-g > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.48; }
.hfb .hf-eng11-chips{ display:flex; flex-wrap:wrap; gap:6px 5px; direction:ltr; }
.hfb .hf-eng11-chips button{ font:600 14.5px/1.2 var(--body); min-height:32px; padding:4px 7px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-eng11-chips button[aria-pressed="true"]{ border-color:var(--hf-line); background:var(--hf-line); color:var(--paper); }
.hfb .hf-eng11-chips button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 16%, var(--paper)); color:var(--ink); } .hfb .hf-eng11-chips button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 12%, var(--paper)); color:var(--ink); }
.hfb .hf-eng11-ord{ display:grid; gap:5px; direction:ltr; }
.hfb .hf-eng11-ord button{ display:grid; grid-template-columns:26px 1fr; gap:7px; align-items:center; text-align:left; font:500 14px/1.28 var(--body); padding:5px 8px; min-height:34px; border-radius:8px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-eng11-ord button i{ font:800 13.5px/24px var(--body); height:24px; border-radius:50%; background:var(--hf-grey2); text-align:center; }
.hfb .hf-eng11-ord button.ok{ border-color:var(--ok); } .hfb .hf-eng11-ord button.no{ border-color:var(--hf-red); }
`;
    document.head.appendChild(s);
  }

  const strip = s => String(s).replace(/<[^>]+>/g, '');

  // tap the key words of the final's statement
  const ST = [['Artificial intelligence', 0], ['is a technology', 0], ['that enables', 0], ['computers and machines', 0], ['to simulate', 0], ['human learning,', 1], ['comprehension,', 1], ['problem solving,', 1], ['decision making,', 1], ['creativity', 1], ['and', 0], ['autonomy', 1]];
  function KeyWords() {
    const ar = useAr(), [p, setP] = H.K.useSlot('kw', []), [c, setC] = H.K.useSlot('kw:c', false), n = p.filter(i => ST[i][1]).length, all = ST.filter(x => x[1]).length;
    return html`<div className="hf-in"><div className="hf-eng11-chips">${ST.map(([w, k], i) => { const on = p.includes(i); return html`<button key=${i} aria-pressed=${String(on)} className=${!c ? '' : k ? 'ok' : on ? 'no' : ''} onClick=${() => { setC(false); setP(on ? p.filter(x => x !== i) : p.concat(i)); }}>${w}</button>`; })}</div>
      <div className="hf-row" style=${{ marginTop: '8px' }}><button className="hf-btn solid" disabled=${!p.length} onClick=${() => setC(true)}>${ar ? 'صحّح' : 'Check'}</button>${c && html`<span className="hf-score"><bdi dir="ltr">${n} / ${all}</bdi></span>`}${c && html`<button className="hf-btn" onClick=${() => { setP([]); setC(false); }}>${ar ? 'امسح' : 'Clear'}</button>`}</div></div>`;
  }

  // put the pieces of a paragraph in order: tap them first to last
  const OR = ['However, a computer has no originality.', 'Computers can do many dull, routine tasks for us, but they cannot create new ideas.', 'In conclusion, computers are excellent workers, but people are the thinkers.', 'First, a computer can repeat the same operation thousands of times.', 'Second, it works very fast.', 'For example, it can prepare the salaries of a big university every month.'], ORD = [1, 3, 5, 4, 0, 2];
  function Order() {
    const ar = useAr(), [p, setP] = H.K.useSlot('order', []), full = p.length === OR.length, n = p.filter((x, i) => ORD[i] === x).length;
    return html`<div className="hf-in"><div className="hf-eng11-ord">${OR.map((s, i) => { const at = p.indexOf(i); return html`<button key=${i} className=${!full ? '' : ORD[at] === i ? 'ok' : 'no'} onClick=${() => setP(at < 0 ? p.concat(i) : p.filter(x => x !== i))}><i>${at < 0 ? '' : at + 1}</i><span>${s}</span></button>`; })}</div>
      <div className="hf-row" style=${{ marginTop: '7px' }}><button className="hf-btn" onClick=${() => setP(ORD.slice())}>${ar ? 'ورّيني الترتيب' : 'Show the order'}</button><button className="hf-btn" disabled=${!p.length} onClick=${() => setP([])}>${ar ? 'من الأول' : 'Start again'}</button>${full && html`<span className="hf-score"><bdi dir="ltr">${n} / ${OR.length}</bdi></span>`}</div></div>`;
  }

  H.chapters.eng[11] = {
    title: 'Punctuation and Writing a Paragraph', kicker: 'Chapter 11', run: 'punctuation and paragraphs',
    ar: { title: 'علامات الترقيم وكتابة الفقرة', kicker: 'الفصل 11', run: 'الترقيم والفقرة' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 11), arL = (window.AR && window.AR.eng && window.AR.eng.lectures && window.AR.eng.lectures[11]) || {}, arQ = arL.quiz || [];
      // practice questions written for this site (this lecture has no printed MCQ)
      const pq = (id, re) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q))); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const Prac = (id, re) => html`<${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${pq(id, re)}</${Box}>`;
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const E = (s, c) => html`<p className=${'hf-eng11-e' + (c ? ' ' + c : '')} dir="ltr" dangerouslySetInnerHTML=${{ __html: s }}></p>`;
      const b = s => '<bdi dir="ltr">' + s + '</bdi>';
      const G = ({ cols, rows, head, ltr }) => html`<div className="hf-eng11-g hf-in" dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Para = ({ s }) => html`<p className="hf-eng11-para hf-in" dir="ltr" dangerouslySetInnerHTML=${{ __html: s }}></p>`;
      // a model paragraph in two halves, cut before the word However
      const LINK = /\b(First,|Second,|Third,|Finally,|For example,|Moreover,|In addition,|However,|Therefore,|In conclusion,|In my opinion,)/g;
      const halves = s => { const x = s.replace(/<\/?b>/g, ''), k = x.indexOf('However, '); return [x.slice(0, k).trim(), x.slice(k)].map(y => y.replace(LINK, '<b>$1</b>')); };
      const model = i => halves(/<i>([\s\S]*)<\/i>/.exec(lec.notes[i].pts[1])[1]);
      const finals = e => { const it = kit.course.exams[e].sections.flatMap(s => s.items).find(x => /^Discuss/.test(x.q)); return halves(it.ans.split(/<br>\s*<br>/)[1]); };
      const count = s => strip(s).split(/\s+/).filter(Boolean).length;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Read this aloud, once, without stopping:', 'اقرا الجملة دي بصوت عالي مرة واحدة من غير ما تقف:')}${E('no i do not want to go to the exam is it today')}${S('Where did you stop? Did you find the question?', 'وقفت فين؟ ولقيت السؤال فين؟')}</${Box}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are the usual mistakes.', '<b>خلّي بالك!</b> دي الأخطاء المشهورة.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('True, but not printed in the book or the slides.', 'معلومة صح، بس مش مكتوبة في الكتاب ولا السلايدات.')}</span></div>
          </div>
          ${S('The first half is small marks. The second half is the <b>paragraph question</b> of the final: 10 marks one year, 15 the next.', 'النص الأول علامات صغيرة. والنص التاني <b>سؤال الفقرة</b> في الفاينال: عليه عشر درجات في سنة، وخمستاشر في اللي بعدها.')}
          <${Grow} />`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">11</span><span className="t">${A ? html`الفصل الحداشر<br/>الترقيم والفقرة` : html`Chapter eleven<br/>Marks and paragraphs`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Small Marks, Big Marks', 'علامات صغيرة، درجات كبيرة')}</${H1}></div>
          <${Def}>${X('<b>Punctuation</b> is used to create <b>sense, clarity and stress</b> in sentences. You use punctuation marks to <b>structure and organize</b> your writing.', 'الـ <b>punctuation</b> هي علامات الترقيم. بتدي الجملة <b>معنى ووضوح</b> وتبيّن المهم فيها، وكمان <b>بترتّب كتابتك</b>.')}</${Def}>
          <${Talk} who="dev">${X('My uncle Harry says grammar is stupid.', 'عمي Harry بيقول إن الـ grammar ملوش لازمة.')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('And does anybody understand his letters?', 'وحد بيفهم جواباته؟')}</${Talk}>
          <${Grow} />
          <${Hand}>${t('Uncle Harry is from the book. Turn the page.', 'العم Harry من الكتاب نفسه. اقلب الصفحة.')}</${Hand}>`, t('Why punctuation', 'الترقيم ليه')),

        page(html`
          <${H2}>${t('A text with no marks', 'نص من غير ولا علامة')}</${H2}>
          <${Para} s=${/<i>([\s\S]*)<\/i>/.exec(lec.notes[0].pts[1])[1]} />
          <${Grow} />
          <${Box} kind="brain">${S('Who said "grammar is stupid": the writer, or the uncle? Without marks you cannot be sure.', 'مين اللي قال إن الـ grammar ملوش لازمة: الكاتب ولا عمه؟ من غير علامات مش هتبقى متأكد.')}</${Box}>`),

        page(html`<${Fig} name="en-pu-rescue" head=${t('Repair it, one kind of mark at a time', 'صلّحه، علامة علامة')} />`),

        page(html`
          <${H2}>${t('The same text, repaired', 'نفس النص بعد التصليح')}</${H2}>
          <${Para} s=${/<i>([\s\S]*)<\/i>/.exec(lec.notes[0].pts[2])[1]} />
          ${S("<b>Periods</b> end the statements, <b>commas</b> separate the list, <b>quotation marks</b> show the uncle's words, <b>!</b> shows strong feeling, and an <b>apostrophe</b> marks the missing letter in don't and I'll.", '<b>النقط</b> بتقفل الجمل، و <b>الفواصل</b> بتفصل القايمة، و <b>التنصيص</b> حوالين كلام العم، و <b>التعجب</b> إحساس قوي، والـ <b>apostrophe</b> مكان الحرف الناقص في <bdi dir="ltr">don\'t</bdi> و <bdi dir="ltr">I\'ll</bdi>.')}
          <${Grow} />
          ${S('Now it is clear: the <b>uncle</b> said it. Many teachers also put a comma after "angry" and before "etc." ‡. The book leaves both out.', 'دلوقتي واضح إن <b>العم</b> هو اللي قال. ومدرسين كتير بيحطوا فاصلة كمان بعد angry وقبل <bdi dir="ltr">etc.</bdi> ‡، والكتاب سايبهم.')}`),

        page(html`
          <${H1}>${t('The period: three rules', 'النقطة: تلات قواعد')}</${H1}>
          <${P}>${X('<b>Rule 1.</b> Use a period at the end of a <b>complete sentence that is a statement</b>.', '<b>القاعدة الأولى:</b> حط نقطة في آخر <b>الجملة الخبرية الكاملة</b>.')}</${P}>
          ${E('I know him well<b>.</b>')}
          <${P}>${X('<b>Rule 2.</b> If the last item is an <b>abbreviation that ends in a period</b>, do not add another one.', '<b>القاعدة التانية:</b> لو آخر كلمة <b>اختصار فيه نقطة أصلًا</b>، متحطش نقطة تانية.')}</${P}>
          ${E('This is Alice Smith, M.D<b>..</b>', 'no')}
          ${E('This is Alice Smith, M.D<b>.</b>', 'ok')}
          ${E('Please shop, cook, etc<b>.</b> We will do the laundry.', 'ok')}
          <${Grow} />`, t('Periods', 'النقطة')),

        page(html`
          <${H2}>${t('Rule 3: they do not share', 'القاعدة التالتة: مكان واحد بس')}</${H2}>
          <${P}>${X('<b>Question marks</b> and <b>exclamation points</b> replace and eliminate periods at the end of a sentence.', '<b>علامة الاستفهام</b> و <b>علامة التعجب</b> بييجوا <b>مكان</b> النقطة، مش معاها.')}</${P}>
          ${E('Are computers reliable<b>?.</b>', 'no')}
          ${E('Are computers reliable<b>?</b> ‡', 'ok')}
          <${Grow} />
          ${Prac('q-end', /Which sentence ends correctly/)}`),

        page(html`
          <${H1}>${t('Comma rule 1: the list', 'الفاصلة 1: القايمة')}</${H1}>
          <${P}>${X('Commas are the most common way to <b>separate one list item from the next</b>. The last two items have "and" or "or", and it <b>should be preceded by a comma</b>.', 'الفاصلة <b>بتفصل عناصر القايمة</b>. وقبل and أو or اللي قبل آخر عنصر، الكتاب بيطلب <b>فاصلة برضه</b>.')}</${P}>
          ${E('I met Harry<b>,</b> we went for a swim together<b>,</b> and afterwards Harry went home.')}
          ${E('My estate goes to my husband<b>,</b> son<b>,</b> daughter-in-law<b>,</b> and nephew.')}
          ${S('The first list is made of short sentences, the second of people.', 'أول قايمة عناصرها جمل صغيرة، والتانية عناصرها أشخاص.')}
          <${Grow} />
          <${Box} kind="pencil">${S('The exam statement: "easier faster and safer". How many commas?', 'عبارة الامتحان: <bdi dir="ltr">easier faster and safer</bdi>. محتاجة كام فاصلة؟')}<${Reveal} id="r-list">${E('easier<b>,</b> faster<b>,</b> and safer', 'ok')}${S('Three items, two commas ‡.', 'تلات عناصر، يبقى فاصلتين ‡.')}</${Reveal}></${Box}>`, t('Four comma rules', 'قواعد الفاصلة الأربعة')),

        page(html`
          <${H1}>${t('Comma rule 2: adjectives', 'الفاصلة 2: صفتين')}</${H1}>
          <${P}>${X('Use a comma to separate <b>two adjectives</b> when their <b>order is interchangeable</b>.', 'حط فاصلة بين <b>صفتين</b> لو <b>ينفع تبدّل مكانهم</b>.')}</${P}>
          ${E('He is a strong<b>,</b> healthy man.', 'ok')}
          ${S('We could also say healthy, strong man. So: <b>comma</b>.', 'ينفع نقول كمان <bdi dir="ltr">healthy, strong man</bdi>، يبقى <b>فيه فاصلة</b>.')}
          ${E('We stayed at an expensive summer resort.', 'ok')}
          ${S('We would not say summer expensive resort. So: <b>no comma</b>.', 'مينفعش نقول <bdi dir="ltr">summer expensive resort</bdi>، يبقى <b>مفيش فاصلة</b>.')}
          <${Grow} />
          <${Box} kind="relax">${S('<b>The "and" test:</b> put "and" between them in your head. "A strong <b>and</b> healthy man" makes sense: add the comma. "An expensive <b>and</b> summer resort" does not.', '<b>اختبار and:</b> حطها في دماغك بين الصفتين. لو الكلام ماشي زي strong and healthy حط فاصلة. ولو مش ماشي زي expensive and summer متحطش.')}</${Box}>`),

        page(html`
          <${H1}>${t('Comma rule 3: two sentences', 'الفاصلة 3: جملتين')}</${H1}>
          <${P}>${X('When two <b>independent clauses</b> are joined by <b>and, or, but</b>, put a comma at the <b>end of the first clause</b>.', 'لو <b>جملتين كاملتين</b> مربوطين بـ <b>and أو or أو but</b>، حط فاصلة في <b>آخر الجملة الأولى</b>.')}</${P}>
          ${E('He walked all the way home and he shut the door.', 'no')}
          ${E('He walked all the way home<b>,</b> and he shut the door.', 'ok')}
          ${S('An independent clause has its own subject and verb and can stand alone ‡.', 'الـ independent clause جملة ليها فاعل وفعل وتقف لوحدها ‡.')}
          <${Grow} />
          <${Box} kind="watch">${S('<b>No second subject, no comma</b> ‡:', '<b>مفيش فاعل جديد، يبقى مفيش فاصلة</b> ‡:')}${E('He walked home and shut the door.', 'ok')}${S('Both clauses quite short? Some writers omit it:', 'ولو الجملتين قصيرين خالص، بعض الكتّاب بيشيلوها:')}${E('I paint and he writes.', 'ok')}</${Box}>`),

        page(html`
          <${H1}>${t('Comma rule 4: the extra', 'الفاصلة 4: الزيادة')}</${H1}>
          <${P}>${X('Use commas to enclose <b>non-defining relative clauses</b> and other <b>non-essential</b> details. One comma on <b>either side</b>.', 'التفصيلة <b>الزيادة</b> في نص الجملة، زي الـ non-defining relative clause، بتتحط بين <b>فاصلتين</b>: واحدة قبلها وواحدة بعدها.')}</${P}>
          ${E('China<b>,</b> <u>one of the most powerful nations on Earth</u><b>,</b> has a huge population.')}
          ${E('Jason\'s grandmother<b>,</b> <u>who was born in 1930</u><b>,</b> lived through the Second World War.')}
          ${E('Cats<b>,</b> <u>unlike dogs</u><b>,</b> do not respect their masters.')}
          <${Grow} />
          <${Box} kind="brain">${S('Cover the underlined words with your finger. Is the sentence still complete? Then they are extra.', 'غطّي اللي تحته خط بصباعك. الجملة لسه كاملة؟ يبقى ده زيادة.')}</${Box}>`),

        page(html`
          <${H2}>${t('Two commas, not one', 'فاصلتين، مش واحدة')}</${H2}>
          ${Prac('q-py', /Where do the commas go/)}
          <${Grow} />`),

        page(html`<${Fig} name="en-pu-commas" head=${t('Put the commas in', 'حط الفواصل بنفسك')} />`),

        page(html`
          <${Fireside} sub=${t('Tonight: Comma and Period. (our invention)', 'الليلة: الفاصلة والنقطة (من خيالنا)')} />
          <${Chat} names=${A ? ['الفاصلة', 'النقطة'] : ['Comma', 'Period']} lines=${A ? [
            [0, 'أنا بخلّي القارئ ياخد نفسه.'], [1, 'وأنا بخلّيه <b>يقف</b>.'],
            [0, 'أنا بربط جملتين ومعايا and.'], [1, 'ومن غير and؟ الجملتين دول <b>بتوعي</b> ‡.'],
            [0, 'عندي أربع قواعد.'], [1, 'وأنا تلاتة، وبسيب مكاني لعلامة الاستفهام.'],
            [0, 'أنا لو اتنقلت المعنى بيتغير!'], [1, 'مش مصدّق. ورّيني.']
          ] : [
            [0, 'I let the reader breathe.'], [1, 'I make him <b>stop</b>.'],
            [0, 'I join two sentences, with "and" beside me.'], [1, 'And without "and"? Those two are <b>mine</b> ‡.'],
            [0, 'I have four rules.'], [1, 'I have three, and I give my place to the question mark.'],
            [0, 'One of me can change the whole meaning!'], [1, 'I do not believe you. Show me.']
          ]} />`),

        page(html`<${Fig} name="en-pu-liars" head=${t('The final warning: one comma', 'التحذير الأخير: فاصلة واحدة')} />`, t('Meaning and spacing', 'المعنى والمسافات')),

        page(html`
          <${H2}>${t('Who is the liar?', 'مين الكداب؟')}</${H2}>
          ${S('A comma in the wrong place can give a sentence a <b>completely different meaning</b>.', 'فاصلة واحدة في مكان غلط ممكن <b>تقلب المعنى</b>.')}
          ${Prac('q-liar', /I detest liars, like you/)}
          <${Grow} />
          ${S('The mark <b>;</b> is a <b>semicolon</b>. It joins two complete sentences that are close in meaning ‡. In the exam a period is safer.', 'العلامة <bdi dir="ltr">;</bdi> اسمها <b>semicolon</b>، وبتربط جملتين كاملتين معناهم قريب ‡. في الامتحان النقطة أضمن.')}`),

        page(html`
          <${H2}>${t('Spacing: two rules', 'المسافات: قاعدتين')}</${H2}>
          <${P}>${X('<b>Rule 1.</b> With a computer, use only <b>one space</b> after periods, commas, semicolons, colons, exclamation points, question marks, and quotation marks. The space is proportioned automatically.', '<b>القاعدة الأولى:</b> على الكمبيوتر سيب مسافة <b>واحدة</b> بس بعد أي علامة، والبرنامج بيظبط عرضها لوحده.')}</${P}>
          <${P}>${X('<b>Rule 2.</b> <b>No spaces</b> on either side of a hyphen.', '<b>القاعدة التانية:</b> <b>مفيش مسافات</b> قبل ولا بعد الـ hyphen.')}</${P}>
          ${E('We borrowed twenty<b>-</b>three sheets of paper.', 'ok')}
          ${E('We borrowed twenty<b> - </b>three sheets of paper.', 'no')}
          <${Grow} />
          <${Hand}>${t('And no space before a period or a comma ‡.', 'ومفيش مسافة قبل النقطة ولا الفاصلة ‡.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Punctuate it yourself', 'رقّم النص بنفسك')}</${H2}>
          <${Box} kind="pencil">${S('Write it on paper with all the marks:', 'اكتبه على ورقة بكل العلامات:')}${E('my brother who works in a bank bought a small cheap laptop and he uses it every day is it fast no but it is reliable')}</${Box}>
          <${Reveal} id="r-bank">${E('<b>M</b>y brother<b>,</b> who works in a bank<b>,</b> bought a small<b>,</b> cheap laptop<b>,</b> and he uses it every day<b>.</b> <b>I</b>s it fast<b>?</b> <b>N</b>o<b>,</b> but it is reliable<b>.</b>', 'ok')}<${Gap} h=${8} />${S('The bank is extra (rule 4). Small and cheap can change places (rule 2). "And he uses" starts a second clause (rule 3). The question mark replaces the period.', 'موضوع البنك زيادة (قاعدة 4). والصفتين يتبدّلوا (قاعدة 2). وبعد and جملة جديدة بفاعل (قاعدة 3). وعلامة الاستفهام مكان النقطة.')}</${Reveal}>
          <${Grow} />`),

        page(html`
          <${H1}>${t('The paragraph question', 'سؤال الفقرة')}</${H1}>
          <${P}>${X('Since 2023/2024 the final has a question called <b>critical thinking</b>. It gives a statement and asks you to <b>discuss</b> it.', 'من سنة <bdi dir="ltr">2023/2024</bdi> الفاينال فيه سؤال اسمه <b>critical thinking</b>: بيديك عبارة ويقولك <b>ناقشها</b>.')}</${P}>
          <${Box} kind="exam" title=${t('Final 2023/24 · 10 marks', 'فاينال 2023/24 · عشر درجات')}>${E('Not less than <b>ten lines</b>: "Computers made our life easier, faster, and safer".')}</${Box}>
          <${Box} kind="exam" title=${t('Final 2024/25 · 15 marks', 'فاينال 2024/25 · خمستاشر درجة')}>${E('Not less than <b>15 lines</b>: "Artificial intelligence (AI) is a technology that enables computers and machines to simulate human learning, comprehension, problem solving, decision making, creativity and autonomy".')}</${Box}>
          <${Grow} />
          ${S('No slide or book page teaches how to write it. The method here is general advice ‡; the ideas come from the reading units.', 'مفيش سلايد ولا صفحة في الكتاب بتشرح كتابتها. الطريقة هنا نصيحة عامة ‡، والأفكار من وحدات القراية.')}`, t('The paragraph question', 'سؤال الفقرة')),

        page(html`
          <${H2}>${t('One idea, three parts', 'فكرة واحدة، تلات أجزاء')}</${H2}>
          <${Def}>${X('A <b>paragraph</b> is a group of sentences about <b>one main idea</b> ‡.', 'الفقرة مجموعة جمل عن <b>فكرة واحدة</b> ‡.')}</${Def}>
          <${G} cols="1fr 1.4fr" rows=${A ? [['الافتتاحية <bdi dir="ltr">topic sentence</bdi>', 'الفكرة الأساسية'], ['الشرح <bdi dir="ltr">supporting sentences</bdi>', 'نقط ومعاها أمثلة'], ['الختام <bdi dir="ltr">concluding sentence</bdi>', 'الفكرة تاني ورأيك']] : [['topic sentence', 'the main idea'], ['supporting sentences', 'points with examples'], ['concluding sentence', 'the idea again and your opinion']]} />
          <${Grow} />
          <${Talk} who="dev">${X('And what does "discuss" want from me?', 'وكلمة discuss عايزة مني إيه؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Say what you think, <b>give reasons</b>, and mention <b>the other side</b> ‡.', 'قول رأيك، و <b>اديله أسباب</b>، واذكر <b>الناحية التانية</b> كمان ‡.')}</${Talk}>`),

        page(html`
          <${H2}>${t('How much is enough?', 'أكتب قد إيه؟')}</${H2}>
          <${P}>${X('A handwritten line holds about <b>10 to 12 words</b> ‡.', 'السطر بخط الإيد بيشيل حوالي <b>من 10 لـ 12 كلمة</b> ‡.')}</${P}>
          <${G} cols="1fr 1.2fr 1.2fr" head=${true} rows=${A ? [['السطور', 'الحساب ‡', 'اكتب ‡'], ['10', 'حوالي 110 كلمة', 'حوالي <b>150</b>'], ['15', 'حوالي 170 كلمة', '<b>200</b> أو أكتر']] : [['Lines', 'The sum ‡', 'Aim for ‡'], ['10', 'about 110 words', 'about <b>150</b>'], ['15', 'about 170 words', '<b>200</b> or more']]} />
          ${S('Big handwriting takes more lines, small handwriting takes fewer. So write more than the minimum, then <b>count the lines</b>.', 'الخط الكبير بياخد سطور أكتر، والصغير بياخد أقل. فاكتب أكتر من المطلوب، و <b>عِد السطور</b> في الآخر.')}
          <${Grow} />
          <${Box} kind="brain">${S('Write one line in your normal handwriting. Count its words. Now you know <b>your</b> number.', 'اكتب سطر بخطك العادي وعِد كلماته. كده عرفت <b>رقمك إنت</b>.')}</${Box}>`),

        page(html`
          <${H1}>${t('Five steps', 'خمس خطوات')}</${H1}>
          <${G} cols="34px 1fr" rows=${A ? [['1', '<b>حط خط تحت الكلمات المهمة</b> في العبارة ‡. كل كلمة هتبقى نقطة.'], ['2', '<b>اعمل خطة صغيرة</b> في آخر الورقة ‡: كلمتين تلاتة لكل نقطة ومثالها. دقيقتين كفاية.'], ['3', '<b>اكتب الجملة الافتتاحية</b> ‡: العبارة بأسلوبك ومعاها رأيك. متنقلهاش زي ما هي.'], ['4', '<b>كل نقطة ومعاها مثال</b> ‡، وبعدها However وجملة أو اتنين عن العيوب.'], ['5', '<b>اختم وراجع</b> ‡: الكلمة In conclusion ورأيك، وبعدها النقط والفواصل والحروف الكبيرة وحرف s في المضارع.']] : [['1', '<b>Underline the key words</b> of the statement ‡. Each one becomes one point.'], ['2', '<b>Make a small plan</b> on the last page ‡: two or three words for each point and its example. Two minutes.'], ['3', '<b>Write the topic sentence</b> ‡: the statement in your own words + your opinion. Do not only copy it.'], ['4', '<b>Write each point as P + E</b> ‡: a Point, then an Example. Then However and one or two sentences about the limits.'], ['5', '<b>Conclude and check</b> ‡: "In conclusion" + idea + opinion. Then periods, commas, capitals, and the s of the present simple.']]} />
          <${Grow} />
          <${Hand}>${t('Three short correct sentences beat one long sentence with mistakes ‡.', 'تلات جمل قصيرة وصح أحسن من جملة طويلة مليانة غلط ‡.')}</${Hand}>`, t('The method', 'الطريقة')),

        page(html`
          <${H2}>${t('Step 1: find the key words', 'الخطوة 1: طلّع الكلمات المهمة')}</${H2}>
          ${S('This is the statement of Final 2024/25. Tap only the words that must become <b>points</b>.', 'دي عبارة فاينال 2024/25. دوس بس على الكلمات اللي هتبقى <b>نقط</b>.')}
          <${KeyWords} />
          <${Grow} />
          ${S('"Easier, faster, and safer" gives <b>three</b> points. The AI statement gives <b>six</b>.', 'عبارة <bdi dir="ltr">easier, faster, and safer</bdi> فيها <b>تلات</b> نقط. وعبارة الـ AI فيها <b>ستة</b>.')}`),

        page(html`
          <${H2}>${t('Steps 2 to 5: the skeleton', 'الخطوات 2 لـ 5: الهيكل')}</${H2}>
          <${K.Code} lines=${lec.notes[6].formula} />
          <${Talk} who="dev">${X('Six lines? I can remember six lines.', 'ست سطور؟ دول أعرف أحفظهم.')}</${Talk}>
          <${Grow} />
          <${Box} kind="watch">${S('<b>Do not write the numbers in the exam.</b> The question asks for a paragraph: full sentences, one after the other ‡.', '<b>متكتبش الأرقام في الامتحان.</b> المطلوب فقرة، يعني جمل كاملة ورا بعض ‡.')}</${Box}>`),

        page(html`
          <${H2}>${t('Step 3: the topic sentence', 'الخطوة 3: الجملة الافتتاحية')}</${H2}>
          ${Prac('q-topic', /best topic sentence/)}
          <${Grow} />`),

        page(html`
          <${H1}>${t('Linking words', 'كلمات الربط')}</${H1}>
          ${S('They show the reader where he is ‡. Put a <b>comma after</b> them when they open the sentence ‡: However<b>,</b> computers have limits.', 'بتعرّف اللي بيقرا هو فين في الفقرة ‡. ولما تيجي في أول الجملة حط <b>بعدها فاصلة</b> ‡.')}
          <${G} cols="78px 1.6fr 1.1fr" ltr=${true} rows=${lec.notes[7].table.slice(1).map(r => [r[0], r[1], '<span dir="rtl" style="font-family:\'IBM Plex Sans Arabic\',sans-serif">' + r[2] + '</span>'])} />
          <${Grow} />`, t('Linking words', 'كلمات الربط')),

        page(html`
          <${H2}>${t('Do not mix them', 'متلخبطش بينهم')}</${H2}>
          <${UL} items=${A ? ['كلمة <b>However</b> بتجيب فكرة <b>عكس</b> اللي قبلها.', 'كلمة <b>Moreover</b> وكلمة <b>In addition</b> بيزوّدوا فكرة <b>من نفس النوع</b> ‡.', 'كلمة <b>Therefore</b> بتجيب <b>النتيجة</b> ‡.', 'كلمة <b>so</b> بتربط جملتين، فقبلها فاصلة زي القاعدة التالتة.', 'كلمة <b>because</b> في نص الجملة غالبًا من غير فاصلة ‡.'] : ['<b>However</b> brings the <b>opposite</b> idea.', '<b>Moreover</b> and <b>In addition</b> bring one more idea of the <b>same kind</b> ‡.', '<b>Therefore</b> gives a <b>result</b> ‡.', '<b>so</b> joins two clauses, so it takes a comma before it (Rule 3).', '<b>because</b> in the middle usually takes no comma ‡.']} />
          ${E('Thieves steal passwords. <b>Therefore,</b> we should use strong passwords.')}
          <${Grow} />
          <${Box} kind="watch">${S('Do not start <b>every</b> sentence with a linking word ‡. One for each new point is enough.', 'متبدأش <b>كل</b> جملة بكلمة ربط ‡. واحدة مع كل نقطة جديدة كفاية.')}</${Box}>`),

        page(html`<${Fig} name="en-pu-link" head=${t('Which linking word fits?', 'أنهي كلمة ربط تنفع؟')} />`),

        page(html`
          <${H1}>${t('Idea bank: the good side', 'بنك الأفكار: المميزات')}</${H1}>
          ${S('These sentences are in the book (Units 1, 3 and 4, pages 35 to 55), so they are safe in any paragraph about computers.', 'الجمل دي من الكتاب (الوحدات 1 و3 و4)، فهي أمان في أي فقرة عن الكمبيوتر.')}
          <${G} cols="80px 1fr" ltr=${true} rows=${lec.notes[8].table.slice(1, 7).map(r => [r[0], r[1]])} />
          <${Grow} />`, t('Idea bank', 'بنك الأفكار')),

        page(html`
          <${H2}>${t('Two more, then the limits', 'اتنين كمان، وبعدهم العيوب')}</${H2}>
          <${G} cols="80px 1fr" ltr=${true} rows=${lec.notes[8].table.slice(7).map(r => [r[0], r[1]])} />
          <${Grow} />
          <${Box} kind="relax">${S('Learn only <b>six</b>: three advantages, two limits, and one general sentence.', 'احفظ <b>ستة</b> بس: تلات مميزات، وعيبين، وجملة عامة.')}</${Box}>
          <${Grow} />`),

        page(html`
          <${H2}>${t('Before However, or after it?', 'قبل However ولا بعدها؟')}</${H2}>
          ${S('In short: no originality, no intuition, no value judgments, it needs a person and a program, and it may break down.', 'باختصار: مفيش ابتكار، ومفيش حدس، ومبيحكمش على القيم، ومحتاج إنسان وبرنامج، وممكن يعطل.')}
          <${Sort} id="s-side" bins=${A ? [['ميزة', 'ميزة'], ['عيب', 'عيب']] : [['good', 'good side'], ['limit', 'limit']]} items=${[['It has no intuition.', 1], ['It never becomes bored.', 0], ['It is accurate and reliable.', 0], ['It has no originality.', 1], ['It can break down.', 1], ['It processes information rapidly.', 0], ['It needs a person and a program.', 1], ['It leaves time for creative work.', 0]]} />
          <${Grow} />`),

        page(html`
          <${H1}>${t('Watch one being built', 'نبني واحدة مع بعض')}</${H1}>
          <${Box} kind="exam" title=${t('Statement (from Unit 1, p. 36)', 'العبارة (من الوحدة الأولى)')}>${E('"A computer can replace people in dull, routine tasks, but it has no originality." Discuss it in not less than ten lines.')}</${Box}>
          ${S('<b>Step 1, key words:</b> routine tasks / no originality.', '<b>الخطوة 1، الكلمات المهمة:</b> الشغل الروتيني، ومفيش ابتكار.')}
          <${G} cols="34px 1fr" rows=${A ? [['1', 'بيكرر من غير ما يتعب: المرتبات'], ['2', 'سريع: الحساب'], ['3', 'بعد However مفيش ابتكار: الشعر'], ['4', 'تعليمات غلط، يبقى نتيجة غلط'], ['5', 'رأيي: يشتغلوا مع بعض']] : [['1', 'repeats without getting tired: salaries'], ['2', 'fast: arithmetic'], ['3', 'However: no originality: poems'], ['4', 'wrong instructions, wrong results'], ['5', 'opinion: work together']]} />
          <${Grow} />
          <${Hand}>${t('That table is step 2: the plan.', 'الجدول ده هو الخطوة 2: الخطة.')}</${Hand}>`, t('Worked example', 'مثال محلول')),

        page(html`<${Fig} name="en-pu-build" head=${t('Piece by piece', 'حتة حتة')} />`),

        page(html`
          <${H2}>${t('The finished paragraph (150 words)', 'الفقرة كاملة (150 كلمة)')}</${H2}>
          <${Para} s=${/<i>([\s\S]*)<\/i>/.exec(lec.notes[9].pts[4])[1]} />
          <${Grow} />
          <${Hand}>${t('Coloured = the linking words and the opinion.', 'الملوّن: كلمات الربط والرأي.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Now check it, like the examiner', 'راجعها كأنك المصحح')}</${H2}>
          <${G} cols="1.15fr 1fr" rows=${A ? [[b('it work<u>s</u> very fast'), 'مع it الفعل ياخد s'], [b('it only follow<u>s</u>'), 'مع it برضه'], [b('computers are'), 'مع الجمع مفيش s'], [b('dull<u>,</u> routine tasks'), 'فاصلة بين صفتين (قاعدة 2)'], [b('tired<u>,</u> or careless'), 'فاصلة القايمة (قاعدة 1)'], [b('for us<u>,</u> but they'), 'جملتين (قاعدة 3)']] : [['it work<u>s</u> very fast', 'singular "it" takes the s'], ['it only follow<u>s</u>', 'the same'], ['computers are', 'plural: no s'], ['dull<u>,</u> routine tasks', 'two adjectives (Rule 2)'], ['tired<u>,</u> or careless', 'a list (Rule 1)'], ['for us<u>,</u> but they', 'two clauses (Rule 3)']]} />
          <${Grow} />
          <${Box} kind="brain">${S('Find one more "it" in the paragraph and look at its verb.', 'طلّع it تانية من الفقرة وبص على الفعل بتاعها.')}</${Box}>`),

        page(html`
          <${H2}>${t('Put the pieces in order', 'رتّب الحتت')}</${H2}>
          ${S('Tap the first sentence, then the second, to the last.', 'دوس على أول جملة، وبعدها التانية، لحد الأخيرة.')}
          <${Order} />
          <${Grow} />`),

        ...[
          [10, 'Model 1: the human mind', 'نموذج 1: عقل الإنسان', 'I do not agree → what computers do well → However: intuition, originality, value judgments → human error → conclusion.', 'مش موافق، وبعدها مميزات الكمبيوتر، وبعدها However: الحدس والابتكار والحكم على القيم، وبعدها الغلط البشري والختام.', '<b>Useful pattern</b> ‡: "It is true that ... However, ..." You accept one side, then you give your own opinion.', '<b>تركيبة مفيدة</b> ‡: ابدأ بـ It is true that وقول الناحية التانية، وبعدها However وقول رأيك.', 'Computers cannot replace the human mind'],
          [11, 'Model 2: the Internet', 'نموذج 2: الإنترنت', 'small village → learn, work, communicate → However: false information, thieves, wasted time → Therefore → opinion.', 'قرية صغيرة، وبعدها التعلم والشغل والتواصل، وبعدها However: معلومات غلط وسرقة وتضييع وقت، وبعدها الحل والرأي.', '<b>Change two sentences</b> and the same paragraph answers a statement about social media or online learning ‡.', '<b>غيّر جملتين</b> وهتنفع نفس الفقرة للسوشيال ميديا أو التعليم أونلاين ‡.', 'The Internet, advantages and dangers'],
          [12, 'Model 3: AI in education', 'نموذج 3: الـ AI في التعليم', "helps if used honestly → private teacher, saves teachers' time, special needs → However: homework, wrong answers → Therefore → opinion.", 'مفيد لو بأمانة: مدرس خصوصي، ووقت المدرس، وذوي الاحتياجات. وبعدها However: الواجب والإجابات الغلط، وبعدها الحل والرأي.', 'The general AI statement of Final 2024/25 is solved a few pages from here.', 'عبارة الـ AI بتاعة فاينال 2024/25 محلولة بعد كام صفحة.', 'Artificial intelligence in education']
        ].flatMap(([i, h, ah, plan, aplan, tip, atip, sec], k) => { const [one, two] = model(i); return [
          page(html`
            <${H2}>${t(h, ah)}</${H2}>
            ${S('<b>Plan</b> ‡: ' + plan, '<b>الخطة</b> ‡: ' + aplan)}
            <${Para} s=${one} />
            <${Grow} />
            <${Hand}>${t('Stop. What would you write after However?', 'قف هنا. إنت كنت هتكتب إيه بعد However؟')}</${Hand}>`, k ? undefined : t('Model paragraphs', 'فقرات نموذجية')),
          page(html`
            <${H2}>${t(h.split(':')[0] + ': the other side', ah.split(':')[0] + ': الناحية التانية')}</${H2}>
            <${Para} s=${two} />
            <${Grow} />
            ${S('<b>' + count(one + ' ' + two) + ' words</b> in all: enough for 15 lines ‡. ' + tip, 'الفقرة كلها <b>' + count(one + ' ' + two) + ' كلمة</b>، تكفي 15 سطر ‡. ' + atip)}`)]; }),

        page(html`
          <${H2}>${t('Final 2023/24: easier, faster, safer', 'فاينال 2023/24: أسهل وأسرع وأكتر أمان')}</${H2}>
          ${S('One point for each word of the statement, each with an example. Written for this site ‡.', 'نقطة لكل كلمة في العبارة، ومع كل نقطة مثال. مكتوبة للموقع ده ‡.')}
          <${Para} s=${finals(1)[0]} />
          <${Grow} />`, t('The two finals solved', 'الامتحانين محلولين')),

        page(html`
          <${H2}>${t('Final 2023/24: the limits', 'فاينال 2023/24: العيوب')}</${H2}>
          <${Para} s=${finals(1)[1]} />
          <${Grow} />
          <${G} cols="1fr 1.5fr" rows=${A ? [['أسهل', 'بيشيل الشغل الروتيني الممل'], ['أسرع', 'بيحل المسائل أسرع ملايين المرات'], ['أكتر أمان', 'ملاحة الطيارات والأجهزة الطبية'], ['العيوب', 'مفيش ابتكار، وبيعتمد على التعليمات']] : [['easier', 'routine and boring tasks'], ['faster', 'arithmetic, e-mail, banks'], ['safer', 'aircraft navigation, medical instruments'], ['limits', 'no originality, wrong programs']]} />
          ${S('A second model of this one is in the written questions of the notes.', 'فيه نموذج تاني ليها في الأسئلة المقالية جنب الشرح.')}`),

        page(html`
          <${H2}>${t('Final 2024/25: AI, six points', 'فاينال 2024/25: الـ AI، ست نقط')}</${H2}>
          <${Para} s=${finals(0)[0]} />
          <${Grow} />
          <${Hand}>${t('Count the abilities of the statement: all six are there.', 'عِد القدرات اللي في العبارة: الستة موجودين.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Final 2024/25: But "simulate"...', 'فاينال 2024/25: كلمة simulate')}</${H2}>
          <${Para} s=${finals(0)[1]} />
          <${Grow} />
          <${Box} kind="brain">${S('The limit comes from <b>one word of the statement</b>: to simulate is not to be. Look for such a word in every statement.', 'العيب طلع من <b>كلمة في العبارة نفسها</b>: simulate يعني يقلّد، مش يبقى زيه. دوّر على كلمة زي دي في كل عبارة.')}</${Box}>`),

        page(html`
          <${H1}>${t('Five common mistakes', 'خمس أخطاء مشهورة')}</${H1}>
          ${S('<b>1. Two sentences with only a comma</b> ‡.', '<b>أولًا: جملتين بينهم فاصلة بس</b> ‡.')}
          ${E('Computers are fast<b>,</b> they save time.', 'no')}
          ${E('Computers are fast<b>, and</b> they save time. / Computers are fast<b>.</b> They save time.', 'ok')}
          ${S('<b>2. Agreement.</b>', '<b>ثانيًا: الفعل مع الفاعل.</b>')}
          ${E('Computers <b>makes</b> life easy.', 'no')}
          ${E('Computers <b>make</b> life easy. A computer <b>makes</b> life easy.', 'ok')}
          <${Grow} />
          <${UL} items=${A ? ['<b>تكرار العبارة</b> عشان تملى السطور ‡. اكتب مثال جديد بدلها.', '<b>قايمة بأرقام</b> بدل فقرة ‡.', 'كلمات زي <bdi dir="ltr">information, homework, advice</bdi> مبتاخدش s ولا a ‡. غلط تكتب <bdi dir="ltr">informations</bdi>.'] : ['<b>Copying the statement again and again</b> ‡. Write a new example instead.', '<b>A list with numbers</b> instead of a paragraph ‡.', '<b>Information, homework, advice</b> take no s and no "a" ‡. Wrong: informations.']} />`, t('Mistakes and practice', 'أخطاء وتدريب')),

        page(html`
          <${H2}>${t('Your turn: five statements', 'دورك: خمس عبارات')}</${H2}>
          ${S('Ours ‡, not from an exam. Choose one and write ten lines.', 'من عندنا ‡، مش من امتحان. اختار واحدة واكتب عشر سطور.')}
          <${G} cols="30px 1fr" ltr=${true} rows=${[['1', 'Computers have created new jobs and destroyed old ones.'], ['2', 'A smartphone is the most useful computer in our life.'], ['3', 'Robots will make our work safer.'], ['4', 'Online learning cannot replace the university.'], ['5', 'Our privacy is in danger on the Internet.']]} />
          <${Reveal} id="pl1" label=${t('A plan for 1', 'خطة لرقم 1')}>${S('<b>1</b> ‡: whole new areas of work (Unit 3) → programmers, network engineers → However: routine jobs, entering data by hand → Therefore: learn new skills → opinion.', 'خطة <b>1</b> ‡: مجالات شغل جديدة (الوحدة التالتة) زي المبرمجين ومهندسين الشبكات. وبعدها However والوظايف الروتينية، وبعدها نتعلم مهارات جديدة، ورأيك.')}</${Reveal}>
          <${Reveal} id="pl5" label=${t('A plan for 5', 'خطة لرقم 5')}>${S('<b>5</b> ‡: we give our data to many websites → thieves, companies, false friends → However: strong passwords, read the privacy policy, share less → opinion.', 'خطة <b>5</b> ‡: بندّي بياناتنا لمواقع كتير، وفيه حرامية وشركات وأصحاب مزيفين. وبعدها However: باسورد قوي، وقراية سياسة الخصوصية، ومشاركة أقل، ورأيك.')}</${Reveal}>
          <${Grow} />`),

        page(html`
          <${Dumb} qa=${A ? [
            ['لو الامتحان جاب عبارة مش عن الكمبيوتر؟', 'الهيكل هو هو: افتتاحية، ونقط بأمثلة، وبعدها However، والختام.'],
            ['لازم أوافق على العبارة؟', 'لأ. النموذج الأول هنا مش موافق. المهم الأسباب ‡.'],
            ['أحفظ الفقرات كلها؟', 'احفظ الهيكل و <b>ست جمل</b> من بنك الأفكار.'],
            ['كلمة discuss معناها أكتب المميزات بس؟', 'لأ، اذكر الناحية التانية كمان ‡.']
          ] : [
            ['What if the statement is not about computers?', 'The skeleton is the same: topic sentence, points with examples, However, conclusion.'],
            ['Must I agree with the statement?', 'No. Model 1 here does not agree. The reasons matter ‡.'],
            ['Do I learn all the paragraphs by heart?', 'Learn the skeleton and <b>six sentences</b> of the idea bank.'],
            ['Does "discuss" mean only the advantages?', 'No. Mention the other side too ‡.']
          ]} />
          <${Grow} />`),

        page(html`
          <${Bullets} items=${A ? [
            'النقطة في آخر الجملة الخبرية، ونقطة واحدة بس بعد الاختصار. وعلامة الاستفهام والتعجب مكانها.', 'الفاصلة <b>أربع قواعد</b>: القايمة، وصفتين يتبدّلوا، وجملتين بـ and أو or أو but، والتفصيلة الزيادة.', 'فاصلة واحدة ممكن <b>تقلب المعنى</b>.', 'مسافة واحدة بعد أي علامة، ومفيش مسافات حوالين الـ hyphen.', 'سؤال الفقرة: <b>10 سطور</b> بعشرة، أو <b>15 سطر</b> بخمستاشر.', 'الفقرة: افتتاحية، ونقط بأمثلة، وبعدها However، والختام ورأيك ‡.', 'اكتب <b>150 كلمة</b> للعشر سطور، و <b>200</b> للخمستاشر ‡.', 'راجع في الآخر: النقط والفواصل والحروف الكبيرة وحرف s.'
          ] : [
            'A period ends a statement; only one after an abbreviation. ? and ! replace it.', '<b>Four comma rules:</b> lists; two adjectives that can change places; two clauses with and, or, but; extra details (both sides).', 'One comma can <b>change the meaning</b>.', 'One space after a mark. No spaces around a hyphen.', 'The paragraph: <b>10 lines</b> for 10 marks, or <b>15 lines</b> for 15.', 'Topic sentence, points with examples, However, conclusion with your opinion ‡.', 'About <b>150 words</b> for ten lines, <b>200</b> or more for 15 ‡.', 'Check at the end: periods, commas, capitals, the s.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('Full stop.', 'نقطة، ومن أول السطر.')}</${H1}>
            <${P}>${t('Now write one paragraph with a pen, and count its lines.', 'دلوقتي اكتب فقرة واحدة بالقلم، وعِد سطورها.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [11], t: Date.now() } }}>${t('Take the Lecture 11 quiz', 'حل كويز المحاضرة 11')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 11, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 11, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
