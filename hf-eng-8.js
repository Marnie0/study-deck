// Head First chapter for English Language Lecture 8 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Reading Unit 3, Characteristics of Computers: data and processing, input / processing / output, Figure 3.1, not a single-purpose machine, then and now, how work changed,
// the vocabulary, and every exercise of the unit solved. Sentences of the passage stay in English in the Arabic book; examples and jokes marked "ours" are ours (‡ = not in the course book).
(function () {
  const H = window.HF; H.chapters.eng = H.chapters.eng || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-eng8')) {
    const s = document.createElement('style'); s.id = 'hf-css-eng8';
    s.textContent = `
.hfb .hf-eng8-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-eng8-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-eng8-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-eng8-tb > span.k{ font:800 13.5px/1.3 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-eng8-tb[dir="rtl"] > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-eng8-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-eng8-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-eng8-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-eng8-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-eng8-two p{ margin:0; font-size:13.5px; line-height:1.36; color:var(--ink); } .hf-ar .hf-eng8-two p{ line-height:1.55; }
.hfb .hf-eng8-say{ border-left:4px solid var(--hf-k); background:var(--hf-grey); padding:8px 11px; }
.hfb .hf-eng8-say .en{ margin:0; font-size:15px; line-height:1.4; color:var(--ink); direction:ltr; text-align:left; unicode-bidi:isolate; font-family:"Newsreader", Georgia, serif; } .hfb .hf-eng8-say .en b{ font-weight:700; color:var(--hf-k); }
.hfb .hf-eng8-say .ex{ margin:5px 0 0; font-size:13.5px; line-height:1.36; color:var(--ink); } .hf-ar .hf-eng8-say .ex{ font-family:"IBM Plex Sans Arabic", var(--body); font-size:14px; line-height:1.6; }
.hfb .hf-eng8-words{ display:grid; grid-template-columns:1fr 1fr; gap:5px; }
.hfb .hf-eng8-words button{ font:700 13.5px/1.15 var(--body); min-height:31px; padding:3px 6px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:left; }
.hfb .hf-eng8-words button.seen{ border-color:var(--hf-k); } .hfb .hf-eng8-words button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-eng8-wcard{ border:2px solid var(--hf-line); border-radius:8px; padding:8px 11px; min-height:120px; background:var(--paper); box-sizing:border-box; }
.hfb .hf-eng8-wcard .w{ display:flex; justify-content:space-between; gap:10px; align-items:baseline; font:800 17px/1.25 var(--body); color:var(--hf-k); }
.hfb .hf-eng8-wcard .w span[lang="ar"]{ font-family:"IBM Plex Sans Arabic", var(--body); font-weight:600; font-size:16px; line-height:1.5; color:var(--ink); }
.hfb .hf-eng8-wcard p{ margin:3px 0 0; font-size:14px; line-height:1.36; color:var(--ink); }
.hfb .hf-eng8-wcard p i{ color:var(--graphite); }
.hfb .hf-eng8-bank{ display:flex; flex-wrap:wrap; gap:5px; } .hfb .hf-eng8-list{ margin:0; font:700 13.5px/1.45 var(--body); color:var(--ink); border:1.5px solid var(--hf-line); border-radius:6px; padding:5px 9px; }
.hfb .hf-eng8-bank span{ font:700 13.5px/1.2 var(--body); border:1.5px solid var(--hf-line); border-radius:6px; padding:4px 7px; color:var(--ink); }
.hfb .hf-eng8-fill{ display:grid; gap:6px; }
.hfb .hf-eng8-fill p{ margin:0; font-size:14.5px; line-height:1.65; color:var(--ink); padding-bottom:5px; border-bottom:1px dotted var(--faint); }
.hfb .hf-eng8-fill button{ font:800 13.5px/1.2 var(--body); min-width:60px; min-height:23px; padding:1px 8px; margin:0 2px; border-radius:6px; border:1.5px dashed var(--hf-line); background:var(--hf-grey); color:var(--ink); cursor:pointer; vertical-align:middle; }
.hfb .hf-eng8-fill button.open{ border:1.5px solid var(--ok); color:var(--ok); background:var(--paper); }
`;
    document.head.appendChild(s);
  }

  // the word box: the lecture's own vocabulary table, tap a word to see its meaning and example
  function Words({ id, sec, from, to }) {
    const kit = H.K.useKit(), ar = kit.lang === 'ar', [st, setSt] = H.K.useSlot(id, { at: 0, seen: [0] });
    const rows = kit.course.lectures.find(l => l.n === 8).notes[sec].table.slice(1).slice(from, to);
    const cut = r => { const [w, a] = r[0].split('<br>'), m = w.match(/^(.*?)\s*(\([^)]*\.\))?$/); return [m[1], m[2] || '', a]; };
    const r = rows[st.at], [w, k, a] = cut(r);
    return html`<div className="hf-eng8-words hf-in" dir="ltr">${rows.map((x, j) => html`<button key=${j} aria-pressed=${String(j === st.at)} className=${st.seen.includes(j) ? 'seen' : ''} onClick=${() => setSt({ at: j, seen: st.seen.includes(j) ? st.seen : st.seen.concat(j) })}>${cut(x)[0]}</button>`)}</div>
      <div className="hf-eng8-wcard hf-in" dir="ltr" aria-live="polite"><div className="w"><span>${w} <small style=${{ fontWeight: 500, fontSize: '13px' }}>${k}</small></span><span lang="ar" dir="rtl">${a}</span></div><p>${r[1]}</p><p><i>${r[2]}</i></p></div>
      <p className="hf-score" style=${{ margin: 0 }}>${ar ? 'فتحت ' : 'Opened '}<bdi dir="ltr">${st.seen.length} / ${rows.length}</bdi></p>`;
  }

  // sentences with blanks: tap a blank to see the word. '[...]' marks the blank
  function Fill({ id, items }) {
    const ar = useAr(), [open, setOpen] = H.K.useSlot(id, {});
    return html`<div className="hf-eng8-fill hf-in" dir="ltr">${items.map((s, i) => html`<p key=${i}>${s.split(/(\[[^\]]+\])/).map((x, j) => x[0] === '[' ? html`<button key=${j} className=${open[i + '.' + j] ? 'open' : ''} onClick=${() => setOpen(Object.assign({}, open, { [i + '.' + j]: true }))}>${open[i + '.' + j] ? x.slice(1, -1) : '?'}</button>` : html`<span key=${j}>${x}</span>`)}</p>`)}</div>`;
  }

  H.chapters.eng[8] = {
    title: 'Reading Unit 3: Characteristics of Computers', kicker: 'Chapter 8', run: 'characteristics of computers',
    ar: { title: 'الـ Unit 3: خصائص الكمبيوتر', kicker: 'الفصل 8', run: 'خصائص الكمبيوتر' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 8), arL = (window.AR && window.AR.eng && window.AR.eng.lectures && window.AR.eng.lectures[8]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      const mq = (id, re) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      // a sentence of the passage stays in English in both books; the explanation follows it
      const Say = ({ s, en, ar }) => html`<div className="hf-eng8-say hf-in"><p className="en" lang="en" dangerouslySetInnerHTML=${{ __html: s }}></p>${(A ? ar : en) && html`<p className="ex">${X(en, ar)}</p>`}</div>`;
      const TB = ({ cols, rows, head, rtl }) => html`<div className="hf-eng8-tb hf-in" dir=${A && rtl ? 'rtl' : 'ltr'} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-eng8-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${T(a[1])}</p></div><div><b className="t">${T(b[0])}</b><p>${T(b[1])}</p></div></div>`;
      const L = s => A ? '<bdi dir="ltr">' + s + '</bdi>' : s;
      const two = (a, b) => page(html`<${Box} kind="exam">${a}<${Gap} h=${10} />${b}</${Box}>`);
      const goEnd = (title, line) => page(html`
          <div className="hf-end">
            <${H1}>${title}</${H1}>
            <${P}>${line}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [8], t: Date.now() } }}>${t('Take the Lecture 8 quiz', 'حل كويز المحاضرة 8')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 8, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 8, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`);
      // a word-family table of the notes (Noun | Verb | Adjective | Adverb), always left to right
      const Fam = ({ rows }) => html`<div className="hf-eng8-tb hf-in" dir="ltr" style=${{ gridTemplateColumns: 'auto auto auto auto' }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i ? '' : 'h'} style=${{ padding: '5px 3px', fontSize: '11.5px', letterSpacing: '-.01em' }}>${T(c)}</span>`))}</div>`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('A tailor and a computer do the same three things all day. Which three?', 'الترزي والكمبيوتر بيعملوا نفس التلات حاجات طول اليوم. إيه هما؟')}</${Box}>
          ${S('Keep your guess. The answer is in the second paragraph of the unit.', 'خلي تخمينك معاك. الإجابة في الفقرة التانية من الوحدة.')}
          <div className="hf-howto hf-in">
            <div className="row"><span className="mk">“ ”</span><span>${X('A <b>grey box</b> with a sentence = the book\'s own words. Exams copy them.', 'الجملة اللي في <b>مربع رمادي</b> هي كلام الكتاب بالحرف. الامتحان بينقل منه.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('This mark means: true, but not in the course book.', 'العلامة دي معناها: معلومة صح، بس مش في كتاب المادة.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('"Ours" = our own example or joke, not the doctors\'.', 'لو كتبنا "من عندنا" يبقى المثال أو الهزار بتاعنا إحنا.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">8</span><span className="t">${A ? html`الفصل التامن<br/>Reading Unit 3` : html`Chapter eight<br/>Reading Unit 3`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('One Machine, No Known Limit', 'آلة واحدة ومالهاش حد معروف')}</${H1}></div>
          <${Talk} who="cust">${X('So you are a very big adding machine?', 'يعني إنت آلة جمع كبيرة قوي؟')}</${Talk}>
          <${Talk} who="cpu" flip=${true}>${X('That is a very <b>narrow view</b> of my function!', 'دي <b>نظرة ضيقة جدًا</b> للي بعمله!')}</${Talk}>
          <${P}>${X('The unit in one line: every computer takes <b>input</b>, does <b>processing</b> and gives <b>output</b>; its center is the <b>CPU</b>; and people can use it for almost any kind of work.', 'الوحدة في سطر: أي كمبيوتر بياخد <b>input</b> وبيعمل <b>processing</b> وبيطلّع <b>output</b>، وقلبه هو الـ <b>CPU</b>، وينفع لأي شغل تقريبًا.')}</${P}>
          <${Grow} />
          <${Hand}>${t('Course book, pages 47 to 53.', 'في كتاب المادة من صفحة 47 لصفحة 53.')}</${Hand}>`, t('The unit', 'الوحدة')),

        page(html`
          <${H2}>${t('What the finals took from it', 'الفاينال أخد منها إيه')}</${H2}>
          <${TB} rtl=${true} cols="92px 1fr" rows=${[[L('2022/23'), t('6 of the 15 True/False sentences', '6 جمل من الـ 15 صح وغلط')], [L('2023/24'), t('3 of the 10 True/False, and all five blanks of question three', '3 جمل من الـ 10 صح وغلط، والخمس فراغات كلهم في السؤال التالت')], [L('2024/25'), t('1 complete sentence with two blanks', 'جملة أكمل واحدة فيها فراغين')]]} />
          ${S('The two midterm models we have do not ask it.', 'نموذجين الميدتيرم اللي معانا مفيهمش حاجة منها.')}
          <${Box} kind="watch">${S('The exam copies a sentence and sometimes changes <b>one word</b>. Learn the key sentences as they are written, not only the idea.', 'الامتحان بينقل الجملة وساعات بيغيّر <b>كلمة واحدة</b>. احفظ الجمل المهمة بكلامها، مش الفكرة بس.')}</${Box}>
          <${Grow} />
          <${Talk} who="lens">${X('One word. That is all I need.', 'كلمة واحدة بس. ده كل اللي محتاجه.')}</${Talk}>`),

        page(html`
          <${H1}>${t('What is data?', 'يعني إيه data؟')}</${H1}>
          <${Say} s="Computers are machines designed to process, electronically, specially prepared pieces of information which are termed <b>data</b>." en="<b>Data</b> = pieces of information that were <b>specially prepared</b> for the computer. First we put the information in a form that the computer understands." ar="الـ <b>data</b> معلومات <b>اتجهزت مخصوص</b> للكمبيوتر. يعني الأول بنحط المعلومة في شكل يفهمه." />
          <${K.H3}>${t('Processing: three ways', 'الـ processing بتلات طرق')}</${K.H3}>
          ${S('Processing = handling or manipulating the information that has been given to the computer:', 'هو التعامل مع المعلومات اللي دخلت للكمبيوتر:')}
          <${UL} items=${A ? ['يعمل حسابات <bdi dir="ltr">(doing calculations)</bdi>', 'يضيف معلومات <bdi dir="ltr">(adding information)</bdi>', 'يعمل مقارنات <bdi dir="ltr">(making comparisons)</bdi>'] : ['doing <b>calculations</b>', 'adding <b>information</b>', 'making <b>comparisons</b>']} />
          <${Grow} />
          <${Hand}>${t('termed = called. It is an exercise answer!', 'كلمة termed معناها called. ودي إجابة في التمرين!')}</${Hand}>`, t('Data and processing', 'البيانات والمعالجة')),

        page(html`
          <${H2}>${t('What is inside? Millions.', 'جواه إيه؟ ملايين.')}</${H2}>
          <${Say} s="Computers are made up of <b>millions of electronic devices</b> capable of storing data or moving them, at <b>enormous speeds</b>, through <b>complex circuits</b> with different functions." en="The devices can do two things with data: <b>store</b> it or <b>move</b> it. And they do it very fast." ar="الأجزاء دي بتعمل حاجتين بالبيانات: <b>تخزنها</b> أو <b>تنقلها</b>، وبسرعة هائلة. وكل دايرة ليها وظيفة." />
          <${Box} kind="watch">${S('The speed is <b>high</b>. One final wrote "high speeds" (true). Another wrote the same sentence with "<b>low</b> speeds" (false).', 'السرعة <b>عالية</b>. فاينال كتب high speeds والجملة صح. وفاينال تاني كتب نفس الجملة بكلمة <b>low</b> وبقت غلط.')}</${Box}>
          <${Grow} />
          <${Talk} who="cpu">${X('Low speeds? Me? I am offended.', 'سرعات منخفضة؟ أنا؟ ده أنا زعلت.')}</${Talk}>`),

        two(mq('q-high', /moved about at high speeds/), mq('q-low', /moved about at low speeds/)),

        page(html`
          <${H1}>${t('What do all computers share?', 'كل الأجهزة مشتركة في إيه؟')}</${H1}>
          <${Say} s="All computers have several <b>characteristics</b> in common, regardless of make or <b>design</b>." en="All computers share some features, whatever the brand is and however they are built." ar="كل الأجهزة بتشترك في كذا خاصية، مهما كانت الماركة أو التصميم." />
          ${S('Here <b>make</b> is a noun: the <b>brand</b>. It is not the verb "to make".', 'كلمة <b>make</b> هنا اسم معناه <b>الماركة</b>، مش الفعل يعمل.')}
          <${Box} kind="exam" title=${t('Final 2024/25, complete', 'فاينال 2024/25 أكمل')}>
            <${Fill} id="f-char" items=${['All computers have several [characteristics] in common, regardless of make or [design].']} />
          </${Box}>
          <${Grow} />
          <${Hand}>${t('Used in 2022/23 and in 2024/25: learn it word for word.', 'جت في 2022/23 وفي 2024/25، فاحفظها بالحرف.')}</${Hand}>`, t('Input, processing, output', 'الدخل والمعالجة والخرج')),

        two(mq('q-common', /several characteristics in common/), mq('q-notall', /^\W*Not all computers/)),

        page(html`
          <${H2}>${t('Three steps, three names', 'تلات خطوات بتلات أسماء')}</${H2}>
          <${TB} rtl=${true} cols="96px 1fr" rows=${[[L('Input'), t('Information, in the form of <b>instructions and data</b>, is given to the machine.', 'المعلومات بتدخل للجهاز في شكل <b>تعليمات وبيانات</b>.')], [L('Processing'), t('The machine <b>acts on it</b>: the internal manipulative operations.', 'الجهاز <b>بيشتغل عليها</b> من جوه.')], [L('Output'), t('A <b>result</b> is returned.', 'النتيجة <b>بترجع</b> لك.')]]} />
          <${Say} s="These three basic concepts occur in <b>almost every aspect of human life</b> whether at work or at play." en="So they are <b>not only for computers</b>." ar="يعني الأفكار دي <b>مش للكمبيوتر بس</b>، موجودة في الشغل وفي اللعب." />
          <${Grow} />
          <${Talk} who="dev">${X('The tailor! Cloth in, sewing, shirt out.', 'الترزي! قماش يدخل، وخياطة، وقميص يطلع.')}</${Talk}>`),

        page(html`<${Fig} name="en-u3-ipo" head=${t('A computer and a clothing factory', 'كمبيوتر ومصنع هدوم')} />`),

        page(html`
          <${Box} kind="pencil" title=${t('Input, processing or output?', 'ده input ولا processing ولا output؟')}>${S('Two worlds are mixed here: the computer and the factory.', 'هنا الكمبيوتر والمصنع متلخبطين في بعض.')}</${Box}>
          <${Sort} id="s-ipo" bins=${[['I', 'Input'], ['P', 'Processing'], ['O', 'Output']]} items=${[[L('the finished garment'), 2], [L('instructions and data'), 0], [L('the sewing together of the pieces'), 1], [L('the result'), 2], [L('the pieces of cut cloth'), 0], [L('the internal manipulative operations'), 1]]} />`),

        two(mq('q-alone', /restricted to computers alone/), mq('q-prep', /prepared in such a way/)),

        page(html`
          <${H2}>${t('Word box: paragraphs 1 to 3 (part 1)', 'كلمات الفقرات 1 لـ 3 (أول جزء)')}</${H2}>
          <${Words} id="w1" sec=${7} from=${0} to=${12} />
          <${Hand}>${t('Here "manipulate" only means: work on the information.', 'كلمة manipulate هنا معناها يعالج، مش يتلاعب.')}</${Hand}>`, t('Vocabulary 1 to 3', 'كلمات 1 لـ 3')),

        page(html`
          <${H2}>${t('Word box: paragraphs 1 to 3 (part 2)', 'كلمات الفقرات 1 لـ 3 (تاني جزء)')}</${H2}>
          <${Words} id="w2" sec=${7} from=${12} to=${23} />
          <${Hand}>${t('Three factory words: cloth, sew, garment.', 'تلات كلمات للمصنع: القماش، والخياطة، والقطعة الجاهزة.')}</${Hand}>`),

        page(html`
          <${H1}>${t('The centerpiece', 'الجزء اللي في النص')}</${H1}>
          <${Say} s="The centerpiece is called either the <b>computer</b>, the <b>processor</b>, or, usually, the <b>central processing unit (CPU)</b>." en="One central part, three names." ar="جزء مركزي واحد، وله تلات أسماء." />
          ${S('The term "computer" includes <b>two things</b>:', 'كلمة computer هنا بتشمل <b>حاجتين</b>:')}
          <${UL} items=${A ? ['الأجزاء اللي بتتعمل فيها <b>الحسابات والعمليات</b> على البيانات.', 'الـ <b>internal memory</b> السريعة، واللي البيانات والحسابات بتتخزن فيها <b>والبرنامج شغال</b>.'] : ['the parts of hardware in which <b>calculations and other data manipulations</b> are performed', 'the <b>high-speed internal memory</b>, in which data and calculations are stored <b>during actual execution of programs</b>']} />
          <${Grow} />
          <${Hand}>${t('execution = running a program. Nobody gets hurt.', 'كلمة execution معناها تشغيل البرنامج. محدش بيتأذي.')}</${Hand}>`, t('The hardware', 'مكونات الجهاز')),

        page(html`<${Fig} name="en-u3-hardware" head=${t('Figure 3.1: tap Next to visit each part', 'رسمة 3.1 وزور كل جزء')} />`),

        page(html`
          <${H2}>${t('Around the CPU', 'حوالين الـ CPU')}</${H2}>
          <${Say} s="<b>Attached to the CPU</b> are the various <b>peripheral devices</b> ..." en="The text names <b>card readers</b> and <b>keyboards</b>: &quot;two common examples of <b>input</b> devices&quot;." ar="دي الأجهزة الطرفية المتوصلة بالـ CPU. النص ذكر قارئ الكروت والكيبورد، والاتنين <b>أجهزة إدخال</b>." />
          <${Two} a=${[L('Internal memory'), t('Part of the "computer". Keeps data <b>while a program is running</b>. High speed.', 'جزء من الـ computer نفسه. بتحفظ <b>والبرنامج شغال</b>، وسرعتها عالية.')]} b=${[L('Secondary memory'), t('<b>Magnetic tapes</b> or <b>magnetic disks</b>. Keeps data or programs for <b>long periods of time</b>.', 'شرايط أو أقراص مغناطيسية. بتحفظ البيانات والبرامج <b>لمدة طويلة</b>.')]} />
          ${S('Secondary memory devices are also called <b>storage devices</b>.', 'الـ secondary memory اسمها كمان <b>storage devices</b>.')}
          <${Grow} />
          <${Box} kind="brain">${S('In Figure 3.1, why does only one arrow have two heads?', 'في رسمة 3.1 ليه سهم واحد بس له راسين؟')}</${Box}>
          <${Reveal} id="r-arrow">${S('Data goes to the storage to be saved, and comes back when it is needed ‡.', 'لأن البيانات بتروح تتخزن، وبترجع تاني وقت ما نحتاجها ‡.')}</${Reveal}>`),

        page(html`
          <${Fireside} sub=${t('Tonight: Internal Memory and Magnetic Tape', 'الليلة: الـ Internal Memory مع الـ Magnetic Tape')} />
          <${Chat} names=${['Internal', 'Tape']} lines=${A ? [
            [0, 'أنا جوه الكمبيوتر نفسه، وسريعة جدًا.'], [1, 'وأنا جهاز تخزين بره، بس بحفظ لمدة طويلة.'],
            [0, 'طول ما البرنامج شغال كله بيعتمد عليّا.'], [1, 'ولما يخلص؟ مين اللي بيحتفظ بالملفات؟'],
            [0, 'إنت. عشان كده اسمك secondary memory.'], [1, 'واسمي كمان storage device، ومعايا أخويا القرص المغناطيسي.']
          ] : [
            [0, 'I live inside the computer, and I am high-speed.'], [1, 'I am a storage device. I keep things for long periods of time.'],
            [0, 'During the execution of a program everybody needs me.'], [1, 'And after it? Who keeps the files?'],
            [0, 'You do. That is why they call you secondary memory.'], [1, 'Or storage device. My brother the magnetic disk has the same job.']]} />
          <${Grow} />
          <${Hand}>${t('The voices are ours, the facts are the book\'s.', 'الحوار من عندنا، والمعلومات من الكتاب.')}</${Hand}>`),

        two(mq('q-proc', /processor is the central component/), mq('q-att', /attached to the CPU/)),

        page(html`
          <${H2}>${t('Word box: the hardware', 'كلمات الـ hardware')}</${H2}>
          <${Words} id="w3" sec=${8} from=${0} to=${16} />`, t('Vocabulary 4', 'كلمات الفقرة 4')),

        page(html`
          <${H1}>${t('Not a single-purpose machine', 'مش آلة لغرض واحد')}</${H1}>
          ${S('People have often thought of computers as "<b>extremely large adding machines</b>". The text calls this "a very <b>narrow view</b> of their function".', 'ناس كتير كانت فاكرة الكمبيوتر <b>آلة جمع كبيرة</b>. النص بيقول إن دي نظرة ضيقة <bdi dir="ltr">(narrow view)</bdi>.')}
          <${Two} a=${[t('Limited', 'المحدود'), t('A computer can only respond to a <b>certain number of instructions</b>.', 'الكمبيوتر بيستجيب <b>لعدد معين من التعليمات</b> بس.')]} b=${[t('Not limited', 'اللي مش محدود'), t('They "can be combined in an <b>infinite number of sequences</b>".', 'ترتيب التعليمات: <b>عدد لا نهائي</b> من التسلسلات.')]} />
          <${Say} s="... a computer has <b>no known limit</b> on the kinds of things it can do." en="So it is not a single-purpose machine." ar="عشان كده هو مش single-purpose، يعني مش لغرض واحد." />
          <${Say} s="Its <b>versatility</b> is limited only by the <b>imagination of those using it</b>." en="<b>Versatility</b> = the ability to do many different things. The limit is the user's ideas, not the machine." ar="الـ <b>versatility</b> معناها إنه ينفع لحاجات كتير مختلفة. والحد الوحيد هو خيال اللي بيستخدمه، مش الجهاز." />
          <${Grow} />
          <${Hand}>${t('Our picture ‡: 26 letters, but no end of sentences.', 'تشبيه من عندنا ‡: الحروف 26 بس، والجمل مالهاش آخر.')}</${Hand}>`, t('No known limit', 'مفيش حد معروف')),

        page(html`<${Fig} name="en-u3-sequences" head=${t('Add steps and count the programs', 'زوّد خطوات وعد البرامج')} />`),
        two(mq('q-restr', /very much restricted/), mq('q-mem', /Memory devices are used/)),

        page(html`
          <${H1}>${t('Then and now', 'زمان ودلوقتي')}</${H1}>
          ${S('<b>When?</b> In the <b>late 1950s and early 1960s</b>, electronic computers of the kind in use today were being developed.', '<b>إمتى؟</b> في <b>أواخر الخمسينات وأوائل الستينات</b>، لما الأجهزة اللي من نوع أجهزة النهارده كانت لسه بتتطور.')}
          ${S('<b>Then:</b> <b>very expensive to own and run</b>. Their <b>size and reliability</b> were such that a <b>large number of support personnel</b> were needed to keep the equipment operating.', '<b>زمان:</b> غالية جدًا في الشراء والتشغيل. وبسبب حجمها ومستوى الاعتماد عليها كانت محتاجة <b>عدد كبير من الموظفين</b> عشان تفضل شغالة.')}
          <${Say} s="This has all changed now that computing power has become <b>portable, more compact, and cheaper</b>." en="Three words for the exam: easy to move, smaller, costs less." ar="تلات كلمات للامتحان: سهل تشيله، وأصغر، وأرخص." />
          <${Grow} />
          <${Talk} who="cust">${X('I needed a room and a team. Now I need a bag.', 'زمان كنت محتاج أوضة وفريق. دلوقتي محتاج شنطة بس.')}</${Talk}>`, t('Then and now', 'زمان ودلوقتي')),

        page(html`<${Fig} name="en-u3-then-now" head=${t('Cost, size, people', 'السعر والحجم والناس')} />`),

        two(mq('q-less', /Computers today cost less/), mq('q-work', /changed our working conditions/)),

        page(html`
          <${H1}>${t('How computers changed work', 'الكمبيوتر غيّر الشغل إزاي')}</${H1}>
          <${Say} s="In only a <b>very short period of time</b>, computers have <b>greatly changed</b> the way in which many kinds of work are performed." en="" ar="في وقت قصير جدًا اتغيرت طريقة أنواع كتير من الشغل." />
          <${UL} items=${A ? ['التأثير الأول: <b>بيشيل عننا شغل كتير روتيني وممل</b>.', 'التأثير التاني: بيفضل لنا <b>وقت أكتر للشغل الممتع والإبداعي</b>.', 'التأثير التالت: <b>خلق مجالات شغل جديدة</b> مكانتش موجودة قبله.'] : ['<b>Effect 1:</b> they remove many of the <b>routine and boring tasks</b> from our lives.', '<b>Effect 2:</b> they leave us with <b>more time for interesting, creative work</b>.', '<b>Effect 3:</b> they "have created <b>whole new areas of work</b> that did not exist before their development".']} />
          ${S('"<b>It goes without saying that</b>" = everyone knows this already.', 'عبارة <b>It goes without saying that</b> معناها إن الكلام معروف ومش محتاج يتقال.')}
          <${Grow} />
          <${Box} kind="relax">${S('The final 2023/24 asked for a paragraph: how computers made our life easier, faster and safer. These three effects are ready ideas for "<b>easier</b>".', 'فاينال 2023/24 طلب فقرة عن إن الكمبيوتر خلى حياتنا أسهل وأسرع وأأمن. التأثيرات دي أفكار جاهزة لكلمة <b>أسهل</b>.')}</${Box}>`, t('How work changed', 'الشغل اتغير إزاي')),

        page(html`
          <${H2}>${t('Word box: paragraphs 5 to 7 (part 1)', 'كلمات الفقرات 5 لـ 7')}</${H2}>
          <${Words} id="w4" sec=${9} from=${0} to=${14} />`, t('Vocabulary 5 to 7', 'كلمات 5 لـ 7')),

        page(html`
          <${H2}>${t('Word box: 5 to 7, and the exercises', 'كلمات 5 لـ 7 والتمارين')}</${H2}>
          <${Words} id="w5" sec=${9} from=${14} to=${27} />
          <${Hand}>${t('From "terminal" on: exercise words.', 'من أول terminal: كلمات التمارين.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Words that set traps', 'كلمات بتوقّع')}</${H2}>
          <${Two} a=${[L('personnel'), t('The <b>staff</b>, the people who work there. Say person-NEL.', '<b>الموظفين</b>. النطق بيشد على آخر الكلمة.')]} b=${[L('personal'), t('<b>Private</b>, belonging to one person.', '<b>شخصي</b>، يعني بتاع واحد بس.')]} />
          <${Two} a=${[L('infinite'), t('<b>Without end</b>. The opposite of "limited" in the exercise.', '<b>لا نهائي</b>. وهي عكس limited في التمرين.')]} b=${[L('definite'), t('Another word. <b>Do not</b> write it in place of "infinite".', 'كلمة تانية معناها محدد. <b>متكتبهاش</b> مكان infinite.')]} />
          <${Two} a=${[L('input'), t('Goes <b>into</b> the computer.', '<b>داخل</b> للكمبيوتر.')]} b=${[L('output'), t('Comes <b>out</b> of the computer.', '<b>طالع</b> من الكمبيوتر.')]} />
          <${Grow} />
          <${Hand} red=${true}>${t('"specialized ......... to operate it" wants personnel. It came in 2023/24.', 'الفراغ اللي بعد specialized عايز personnel، وجه في 2023/24.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Hunt the false word', 'اصطاد الكلمة الغلط')}</${H1}>
          ${S('The book gives 10 True/False sentences and <b>no printed key</b>. We proved every answer from the text. You have already met all ten on these pages.', 'الكتاب فيه 10 جمل صح وغلط <b>ومفيهوش إجابات</b>. إحنا جبنا دليل كل إجابة من النص، وإنت قابلت العشرة كلهم في الصفحات اللي فاتت.')}
          <${TB} cols="40px 1fr" rows=${[['3', '"<b>Not all</b> computers ..."'], ['4', '"... to computers <b>alone</b>"'], ['8', '"very much <b>restricted</b>"'], ['10', '"<b>haven\'t</b> changed"']]} />
          ${S('Those four are <b>false</b>. Sentences 1, 2, 5, 6, 7 and 9 are <b>true</b>.', 'الأربعة دول <b>غلط</b>. أما الجمل 1 و 2 و 5 و 6 و 7 و 9 فهي <b>صح</b>.')}
          <${Box} kind="watch">${S('"All other devices ... are attached to the CPU" is <b>True</b>. The student revision marks it with an X, but the text and Figure 3.1 both say it. <b>Follow the text.</b>', 'جملة إن كل الأجهزة التانية متوصلة بالـ CPU <b>صح</b>. ملخص الطلبة معلّم عليها غلط، بس النص والرسمة 3.1 بيقولوا كده. <b>امشي ورا النص.</b>')}</${Box}>
          <${Grow} />
          <${Hand}>${t('Sentences 1, 2, 5, 7 and 9 have already come in finals.', 'الجمل 1 و 2 و 5 و 7 و 9 جت قبل كده في الفاينال.')}</${Hand}>`, t('True or false', 'صح ولا غلط')),

        page(html`<${Fig} name="en-u3-false-word" head=${t('Tap the word that turns the text around', 'دوس على الكلمة اللي قلبت المعنى')} />`),

        page(html`
          <${H2}>${t('Synonyms: same meaning', 'المرادفات: نفس المعنى')}</${H2}>
          ${S('"Refer back to the text" = the answer is a <b>word of the text</b>, in the <b>same form</b>. "called" is past, so the answer is <b>termed</b>, not "term". The answers come in the <b>order of the text</b>.', 'الإجابة لازم تكون <b>كلمة من النص</b> و <b>بنفس الشكل</b>: called في الماضي فالإجابة termed. والإجابات ماشية <b>بترتيب النص</b>.')}
          <${Match} id="m-syn" left=${['called', 'tremendous', 'ideas', 'react', 'take away'].map(L)} right=${['respond', 'termed', 'remove', 'enormous', 'concepts'].map(L)} answer=${[1, 3, 4, 0, 2]} />`, t('Synonyms and antonyms', 'المرادفات والعكس')),

        page(html`
          <${H2}>${t('Antonyms: opposite meaning', 'العكس: معنى مضاد')}</${H2}>
          <${Match} id="m-ant" left=${['taken away', 'wide', 'limited', 'immovable', 'after'].map(L)} right=${['portable', 'before', 'given', 'narrow', 'infinite'].map(L)} answer=${[2, 3, 4, 0, 1]} />
          ${S('"taken away" is a past participle, so its opposite is <b>given</b>: "information that has been <b>given</b> to the computer".', 'كلمة taken away تصريف تالت معناه اتاخد، فعكسها <b>given</b> يعني اتدّى، وهي في أول فقرة.')}
          ${S('The text also has "no known limit", but the <b>one-word</b> opposite of "limited" is <b>infinite</b>.', 'النص فيه كمان no known limit، بس العكس في <b>كلمة واحدة</b> هو <b>infinite</b>.')}`),

        two(mq('q-trem', /synonym of .tremendous/), mq('q-lim', /antonym of .limited/)),

        page(html`
          <${H1}>${t('Which form of the word?', 'أنهي شكل من الكلمة؟')}</${H1}>
          ${S('Do not start with the meaning. Look at the words <b>around</b> the blank:', 'متبدأش بالمعنى. بص على الكلام <b>اللي حوالين</b> الفراغ:')}
          <${TB} rtl=${true} cols="1fr 1.15fr" head=${true} rows=${[[t('You see', 'اللي شايفه'), t('You need', 'اللي محتاجه')], [t('can be / is / are + a done action', 'بعد can be والفعل واقع على الحاجة'), t('past participle: <b>added</b>', 'تصريف تالت: <b>added</b>')], [t('the subject; after many, a, no big', 'فاعل الجملة، أو بعد many أو a'), t('noun: <b>addition, complications, difference</b>', 'اسم: <b>addition</b> أو <b>complications</b> أو <b>difference</b>')], [t('before a noun; after very, is', 'قبل اسم، أو بعد very أو is'), t('adjective: <b>additional, complicated, reliable</b>', 'صفة: <b>additional</b> أو <b>complicated</b> أو <b>reliable</b>')], [t('after able to, cannot', 'بعد able to أو cannot'), t('base verb: <b>differentiate, rely on</b>', 'فعل في المصدر: <b>differentiate</b> أو <b>rely on</b>')], [t('how an action is done', 'الفعل بيحصل إزاي'), t('adverb: <b>reliably</b>', 'ظرف: <b>reliably</b>')]]} />
          <${Grow} />
          <${Hand}>${t('"and" joins two equal words: quickly and reliably.', 'كلمة and بتربط كلمتين من نفس النوع: quickly مع reliably.')}</${Hand}>`, t('Word forms', 'أشكال الكلمة')),

        page(html`<${Fig} name="en-u3-word-forms" head=${t('All the blanks of the exercise', 'كل فراغات التمرين')} />`),

        page(html`
          <${H2}>${t('The four word families', 'عائلات الكلمات الأربعة')}</${H2}>
          <${Fam} rows=${lec.notes[13].table} />
          ${S('"differ" = to be different. "<b>differentiate between</b>" = to see the difference. "rely" always takes "<b>on</b>".', 'الفعل differ معناه يختلف، أما <b>differentiate between</b> فمعناه يفرّق بين حاجتين. والفعل rely دايمًا معاه <b>on</b>.')}
          <${Box} kind="watch">${S('The list prints "complication", but after "many" write <b>complications</b>. The student revision writes "complicate": a verb cannot follow "many".', 'القايمة فيها complication، بس بعد many اكتب <b>complications</b>. ملخص الطلبة كاتب complicate وده فعل، ومينفعش بعد many.')}</${Box}>`),

        two(mq('q-added', /Many terminals can be/), mq('q-addl', /When buying a system/)),
        two(mq('q-compl', /very \.+ process/), mq('q-differ', /The opinions of programmers/)),
        two(mq('q-rely', /all-purpose dictionary/), mq('q-hard', /refers to all the electromechanical/)),

        page(html`
          <${H2}>${t('Final 2023/24, question three', 'فاينال 2023/24 السؤال التالت')}</${H2}>
          <div className="hf-eng8-bank" dir="ltr">${['differentiate', 'complications', 'personnel', 'addition', 'reliably'].map(w => html`<span key=${w}>${w}</span>`)}</div>
          ${S('Say the word first, then tap the blank.', 'قول الكلمة الأول، وبعدها دوس على الفراغ.')}
          <${Fill} id="f-q3" items=${['1. Computers can do mathematical operations quickly and [reliably].', '2. There can be many [complications] involved in setting up a computer in an old building.', '3. [Addition] and subtraction are two basic mathematical operations.', '4. Buyers must be able to [differentiate] between the advantages and disadvantages of each computer.', '5. A computer may require specialized [personnel] to operate it and all its related equipment.']} />`, t('Complete', 'أكمل')),

        page(html`
          <${H2}>${t('The book\'s ten words', 'العشر كلمات بتوع الكتاب')}</${H2}>
          <p className="hf-eng8-list hf-in" dir="ltr">processing, magnetic tape, hardware, input, magnetic disk, processor, output, single-purpose, personnel, secondary memory</p>
          <${Fill} id="f-ten" items=${['1. Information [processing] takes place in the [processor] not in the [input] device or [output] device.', '2. The [hardware] refers to all the electromechanical devices used in a computer installation.', '3. [Magnetic tape] and [magnetic disk] units are used as [secondary memory] storage devices.', '4. A computer isn\'t usually a [single-purpose] machine and may require specialized [personnel] to operate it and all its related equipment.']} />
          ${S('Each word is used <b>once</b>. You may swap input with output, and tape with disk.', 'كل كلمة <b>مرة واحدة</b>. وينفع تبدّل input مع output، والـ tape مع الـ disk.')}`),

        page(html`
          <${Dumb} qa=${A ? [
            ['إزاي أعرف إن أول فراغ processing مش processor؟', 'قبل takes place محتاج <b>اسم حدث</b>. أما بعد in the فمحتاج <b>مكان</b>، وهو processor.'],
            ['هو تعليماته محدودة، يبقى إزاي مالوش حد؟', 'لأن التعليمات بتترتب في <b>عدد لا نهائي من التسلسلات</b>، وكل ترتيب جديد برنامج جديد.'],
            ['ليه مكتبش addition في جملة الـ terminals؟', 'لأن بعد can be محتاج تصريف تالت وهو <b>added</b>. إنما addition اسم.'],
            ['الفراغ الأول في 3b إيه؟', 'هو <b>different</b> لأنه صفة قبل الاسم. والتاني <b>differentiate</b> بعد able to، وده اللي جه في الفاينال.']
          ] : [
            ['How do I know the first blank is "processing" and not "processor"?', '"......... takes place" needs the noun of an <b>action</b>. "in the ........." needs a <b>place</b>: the processor.'],
            ['Its instructions are limited. How can it have no known limit?', 'Because they can be combined in an <b>infinite number of sequences</b>, and each new sequence is a new program.'],
            ['Why not "addition" in the sentence about terminals?', 'After "can be" we need the past participle <b>added</b>. "addition" is a noun.'],
            ['What is the first blank of 3b?', '<b>different</b>, an adjective before a noun. The second is <b>differentiate</b>, after "able to". The final asked the second one.']]} />`),

        page(html`
          <${Bullets} items=${A ? [
            'الـ <b>data</b> معلومات متجهزة مخصوص، والـ processing حسابات وإضافة ومقارنات.', 'كل الأجهزة مشتركة في <b>خصائص</b> مهما كانت الماركة أو التصميم.', 'الدخل والمعالجة والخرج موجودين في كل الحياة: قماش، وخياطة، وقطعة جاهزة.', 'الجزء المركزي له تلات أسماء، أشهرهم <b>CPU</b>، والأجهزة الطرفية متوصلة بيه.', 'الـ internal memory وقت التشغيل، والـ secondary memory لمدة طويلة.', 'التعليمات محدودة، والتسلسلات <b>لا نهائية</b>، والحد هو خيال المستخدم.', 'دلوقتي الكمبيوتر سهل تشيله وأصغر وأرخص، ومحتاج ناس أقل.', 'في أشكال الكلمة بص <b>حوالين الفراغ</b>. وفي الصح والغلط دوّر على <b>الكلمة اللي اتغيرت</b>.'
          ] : [
            '<b>Data</b> = specially prepared information. Processing = calculations, adding information, comparisons.', 'All computers have several <b>characteristics</b> in common, regardless of make or <b>design</b>.', 'Input, processing, output are everywhere: cut cloth, sewing, finished garment.', 'The centerpiece: computer, processor or <b>CPU</b>. Peripheral devices are attached to it.', 'Internal memory: during execution. Secondary memory: long periods of time.', 'A certain number of instructions, an <b>infinite</b> number of sequences. The limit is the user\'s imagination.', 'Now: portable, more compact, cheaper, fewer people.', 'Word forms: look <b>around the blank</b>. True/False: look for the <b>changed word</b>.']} />`, t('Bullet points', 'الخلاصة')),

        goEnd(t('Output ready.', 'الـ output جاهز.'), t('You were the input, this chapter was the processing. Now test the result.', 'إنت كنت الـ input، والفصل ده كان الـ processing. يلا نختبر النتيجة.'))
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
