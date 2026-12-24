// Head First chapter for English Language Lecture 9 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Reading Unit 4, Computer Capabilities and Limitations: no program, no work; the five points (repetition, speed, accuracy, flexibility, no intuition), the payroll,
// the vocabulary, and every exercise of the unit solved. Sentences of the passage stay in English in the Arabic book; examples and jokes marked "ours" are ours (‡ = not in the course book).
(function () {
  const H = window.HF; H.chapters.eng = H.chapters.eng || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-eng9')) {
    const s = document.createElement('style'); s.id = 'hf-css-eng9';
    s.textContent = `
.hfb .hf-eng9-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-eng9-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-eng9-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-eng9-tb > span.k{ font:800 13.5px/1.3 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-eng9-tb[dir="rtl"] > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-eng9-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-eng9-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-eng9-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-eng9-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-eng9-two p{ margin:0; font-size:13.5px; line-height:1.36; color:var(--ink); } .hf-ar .hf-eng9-two p{ line-height:1.55; }
.hfb .hf-eng9-say{ border-left:4px solid var(--hf-k); background:var(--hf-grey); padding:8px 11px; }
.hfb .hf-eng9-say .en{ margin:0; font-size:15px; line-height:1.4; color:var(--ink); direction:ltr; text-align:left; unicode-bidi:isolate; font-family:"Newsreader", Georgia, serif; } .hfb .hf-eng9-say .en b{ font-weight:700; color:var(--hf-k); }
.hfb .hf-eng9-say .ex{ margin:5px 0 0; font-size:13.5px; line-height:1.36; color:var(--ink); } .hf-ar .hf-eng9-say .ex{ font-family:"IBM Plex Sans Arabic", var(--body); font-size:14px; line-height:1.6; }
.hfb .hf-eng9-words{ display:grid; grid-template-columns:1fr 1fr; gap:5px; }
.hfb .hf-eng9-words button{ font:700 13.5px/1.15 var(--body); min-height:31px; padding:3px 6px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:left; }
.hfb .hf-eng9-words button.seen{ border-color:var(--hf-k); } .hfb .hf-eng9-words button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-eng9-wcard{ border:2px solid var(--hf-line); border-radius:8px; padding:8px 11px; min-height:120px; background:var(--paper); box-sizing:border-box; }
.hfb .hf-eng9-wcard .w{ display:flex; justify-content:space-between; gap:10px; align-items:baseline; font:800 17px/1.25 var(--body); color:var(--hf-k); }
.hfb .hf-eng9-wcard .w span[lang="ar"]{ font-family:"IBM Plex Sans Arabic", var(--body); font-weight:600; font-size:16px; line-height:1.5; color:var(--ink); }
.hfb .hf-eng9-wcard p{ margin:3px 0 0; font-size:14px; line-height:1.36; color:var(--ink); }
.hfb .hf-eng9-wcard p i{ color:var(--graphite); }
.hfb .hf-eng9-bank{ display:flex; flex-wrap:wrap; gap:5px; } .hfb .hf-eng9-list{ margin:0; font:700 13.5px/1.45 var(--body); color:var(--ink); border:1.5px solid var(--hf-line); border-radius:6px; padding:5px 9px; }
.hfb .hf-eng9-bank span{ font:700 13.5px/1.2 var(--body); border:1.5px solid var(--hf-line); border-radius:6px; padding:4px 7px; color:var(--ink); }
.hfb .hf-eng9-fill{ display:grid; gap:6px; }
.hfb .hf-eng9-fill p{ margin:0; font-size:14.5px; line-height:1.65; color:var(--ink); padding-bottom:5px; border-bottom:1px dotted var(--faint); }
.hfb .hf-eng9-fill button{ font:800 13.5px/1.2 var(--body); min-width:60px; min-height:23px; padding:1px 8px; margin:0 2px; border-radius:6px; border:1.5px dashed var(--hf-line); background:var(--hf-grey); color:var(--ink); cursor:pointer; vertical-align:middle; }
.hfb .hf-eng9-fill button.open{ border:1.5px solid var(--ok); color:var(--ok); background:var(--paper); }
`;
    document.head.appendChild(s);
  }

  // the word box: the lecture's own vocabulary table, tap a word to see its meaning and example
  function Words({ id, sec, from, to }) {
    const kit = H.K.useKit(), ar = kit.lang === 'ar', [st, setSt] = H.K.useSlot(id, { at: 0, seen: [0] });
    const rows = kit.course.lectures.find(l => l.n === 9).notes[sec].table.slice(1).slice(from, to);
    const cut = r => { const [w, a] = r[0].split('<br>'), m = w.match(/^(.*?)\s*(\([^)]*\.\))?$/); return [m[1], m[2] || '', a]; };
    const r = rows[st.at], [w, k, a] = cut(r);
    return html`<div className="hf-eng9-words hf-in" dir="ltr">${rows.map((x, j) => html`<button key=${j} aria-pressed=${String(j === st.at)} className=${st.seen.includes(j) ? 'seen' : ''} onClick=${() => setSt({ at: j, seen: st.seen.includes(j) ? st.seen : st.seen.concat(j) })}>${cut(x)[0]}</button>`)}</div>
      <div className="hf-eng9-wcard hf-in" dir="ltr" aria-live="polite"><div className="w"><span>${w} <small style=${{ fontWeight: 500, fontSize: '13px' }}>${k}</small></span><span lang="ar" dir="rtl">${a}</span></div><p>${r[1]}</p><p><i>${r[2]}</i></p></div>
      <p className="hf-score" style=${{ margin: 0 }}>${ar ? 'فتحت ' : 'Opened '}<bdi dir="ltr">${st.seen.length} / ${rows.length}</bdi></p>`;
  }

  // sentences with blanks: tap a blank to see the word. '[...]' marks the blank
  function Fill({ id, items }) {
    const ar = useAr(), [open, setOpen] = H.K.useSlot(id, {});
    return html`<div className="hf-eng9-fill hf-in" dir="ltr">${items.map((s, i) => html`<p key=${i}>${s.split(/(\[[^\]]+\])/).map((x, j) => x[0] === '[' ? html`<button key=${j} className=${open[i + '.' + j] ? 'open' : ''} onClick=${() => setOpen(Object.assign({}, open, { [i + '.' + j]: true }))}>${open[i + '.' + j] ? x.slice(1, -1) : '?'}</button>` : html`<span key=${j}>${x}</span>`)}</p>`)}</div>`;
  }

  // the employee of the notes (our own numbers) and the word families of the exercise
  const PAY = (([rate, hours, tax, ins, pen]) => { const gross = rate * hours, tx = gross * tax / 100; return { gross, tax: tx, net: gross - tx - ins - pen }; })([50, 40, 10, 60, 100]);
  const FAMS = [['Noun', 'Verb', 'Adjective', 'Adverb'], ['repetition', 'repeat', 'repetitive', 'repeatedly'], ['comparison', 'compare', 'comparable, comparative', 'comparatively'], ['repair, repairs', 'repair', 'repairable', '-'], ['accuracy', '-', 'accurate', 'accurately']];

  H.chapters.eng[9] = {
    title: 'Reading Unit 4: Capabilities and Limitations', kicker: 'Chapter 9', run: 'capabilities and limitations',
    ar: { title: 'الـ Unit 4: قدرات الكمبيوتر وحدوده', kicker: 'الفصل 9', run: 'قدرات الكمبيوتر وحدوده' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 9), arL = (window.AR && window.AR.eng && window.AR.eng.lectures && window.AR.eng.lectures[9]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      const mq = (id, re) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      // a sentence of the passage stays in English in both books; the explanation follows it
      const Say = ({ s, en, ar }) => html`<div className="hf-eng9-say hf-in"><p className="en" lang="en" dangerouslySetInnerHTML=${{ __html: s }}></p>${(A ? ar : en) && html`<p className="ex">${X(en, ar)}</p>`}</div>`;
      const TB = ({ cols, rows, head, rtl }) => html`<div className="hf-eng9-tb hf-in" dir=${A && rtl ? 'rtl' : 'ltr'} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-eng9-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${T(a[1])}</p></div><div><b className="t">${T(b[0])}</b><p>${T(b[1])}</p></div></div>`;
      const L = s => A ? '<bdi dir="ltr">' + s + '</bdi>' : s;
      const two = (a, b) => page(html`<${Box} kind="exam">${a}<${Gap} h=${10} />${b}</${Box}>`);
      const goEnd = (title, line) => page(html`
          <div className="hf-end">
            <${H1}>${title}</${H1}>
            <${P}>${line}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [9], t: Date.now() } }}>${t('Take the Lecture 9 quiz', 'حل كويز المحاضرة 9')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 9, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 9, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`);
      // a word-family table of the notes (Noun | Verb | Adjective | Adverb), always left to right
      const Fam = ({ rows }) => html`<div className="hf-eng9-tb hf-in" dir="ltr" style=${{ gridTemplateColumns: 'auto auto auto auto' }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i ? '' : 'h'} style=${{ padding: '5px 3px', fontSize: '11.5px', letterSpacing: '-.01em' }}>${T(c)}</span>`))}</div>`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You buy the best computer in the world and remove every program from it. What can it do?', 'اشتريت أحسن كمبيوتر في الدنيا ومسحت من عليه كل البرامج. يقدر يعمل إيه؟')}</${Box}>
          <${Reveal} id="r-zero">${S('<b>Nothing.</b> Not even accept or reject data. That is paragraph 1.', '<b>ولا حاجة.</b> ولا حتى يقبل البيانات أو يرفضها. ودي الفقرة الأولى.')}</${Reveal}>
          <div className="hf-howto hf-in">
            <div className="row"><span className="mk">“ ”</span><span>${X('A <b>grey box</b> with a sentence = the book\'s own words.', 'الجملة اللي في <b>مربع رمادي</b> هي كلام الكتاب بالحرف.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('This mark means: true or our own example, but not in the course book.', 'العلامة دي معناها: معلومة صح أو مثال من عندنا، بس مش في كتاب المادة.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('"Ours" = our own example or joke.', 'لو كتبنا "من عندنا" يبقى المثال أو الهزار بتاعنا.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">9</span><span className="t">${A ? html`الفصل التاسع<br/>Reading Unit 4` : html`Chapter nine<br/>Reading Unit 4`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Tireless, Fast, and Clueless', 'مبيتعبش، وسريع، ومش فاهم حاجة')}</${H1}></div>
          <${Talk} who="cpu">${X('I never get tired. I never get bored.', 'أنا عمري ما بتعب، ولا بزهق.')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${X('And if I do not tell you what to do?', 'ولو مقلتلكش تعمل إيه؟')}</${Talk}>
          <${Talk} who="cpu" think=${true}>${X('...', 'سكوت...')}</${Talk}>
          <${P}>${X('The unit in one line: a computer can do nothing without a <b>program</b>; with one it is tireless, fast, accurate and flexible, but it has <b>no intuition</b>.', 'الوحدة في سطر: من غير <b>برنامج</b> ميعملش حاجة، وبالبرنامج مبيتعبش وسريع ودقيق ومرن، بس <b>معندوش حدس</b>.')}</${P}>`, t('The unit', 'الوحدة')),

        page(html`
          <${H2}>${t('The title, and the exams', 'العنوان والامتحانات')}</${H2}>
          <${Two} a=${[L('Capabilities'), t('What the computer <b>can</b> do.', 'الحاجات اللي <b>يقدر</b> عليها.')]} b=${[L('Limitations'), t('What it <b>cannot</b> do.', 'الحاجات اللي <b>ميقدرش</b> عليها.')]} />
          <${TB} rtl=${true} cols="92px 1fr" rows=${[[L('2022/23'), t('5 of the 15 True/False sentences (5 marks) and the whole matching question (10 marks)', '5 جمل من الـ 15 صح وغلط (5 درجات)، وسؤال التوصيل كله (10 درجات)')], [L('2023/24'), t('Nothing', 'مفيش')], [L('2024/25'), t('Nothing', 'مفيش')]]} />
          ${S('The two midterm models we have: nothing.', 'نموذجين الميدتيرم اللي معانا: مفيش.')}
          <${Box} kind="watch">${S('The student revision of the class <b>skips this unit</b>. A final took <b>15 marks</b> from it. Do not skip it.', 'ملخص الطلبة <b>ناطط الوحدة دي</b>، مع إن فاينال أخد منها <b>15 درجة</b>. متنطهاش.')}</${Box}>
          <${Grow} />
          <${Hand}>${t('Course book, pages 54 to 60.', 'في كتاب المادة من صفحة 54 لصفحة 60.')}</${Hand}>`),

        page(html`
          <${H1}>${t('It knows absolutely nothing', 'ميعرفش أي حاجة خالص')}</${H1}>
          <${Say} s="Like all machines, a computer needs to be <b>directed and controlled</b> in order to perform a task successfully." en="It cannot start useful work alone." ar="محتاج حد <b>يوجّهه ويتحكم فيه</b>. مش بيبدأ شغل مفيد لوحده." />
          <${Say} s="Until such time as a program is <b>prepared</b> and <b>stored</b> in the computer's memory, the computer 'knows' <b>absolutely nothing</b>, not even how to accept or reject data." en="Two things must happen first: the program is prepared, then it is stored in the memory." ar="لازم حاجتين يحصلوا الأول: البرنامج يتجهز، وبعدها يتخزن في الـ memory." />
          <${Grow} />
          <${Hand}>${t('accept = say yes to. reject = say no to.', 'كلمة accept يعني يقبل، و reject يعني يرفض.')}</${Hand}>`, t('It needs a program', 'محتاج برنامج')),

        page(html`<${Fig} name="en-u4-program-first" head=${t('Before and after the program', 'قبل البرنامج وبعده')} />`),

        page(html`
          <${Say} s="Even the most <b>sophisticated</b> computer, no matter how capable it is, <b>must be told what to do</b>." en="There is no exception. (The book prints a stray semicolon after &quot;most&quot; ‡.)" ar="مفيش استثناء، حتى لأكتر جهاز متطور. وفيه فاصلة منقوطة مطبوعة غلط بعد كلمة most في الكتاب ‡." />
          <${Say} s="Until the capabilities and the limitations of a computer are recognized, its <b>usefulness cannot be thoroughly understood</b>." en="We must know what it can and cannot do, to understand fully how useful it is." ar="لازم نعرف قدراته وحدوده الأول، عشان نفهم فايدته كويس." />
          <${Box} kind="exam">${mq('q-prog', /until it has been programmed/)}</${Box}>`),

        page(html`
          <${H1}>${t('First: it repeats', 'أولًا: بيكرر')}</${H1}>
          <${Say} s="A computer can perform similar operations <b>thousands of times</b>, without becoming <b>bored, tired, or even careless</b>." en="This point is called <b>repetitive operations</b>." ar="النقطة دي اسمها <b>العمليات المتكررة</b>: من غير زهق ولا تعب ولا إهمال." />
          <${Box} kind="exam">${mq('q-rep', /over and over again forever/)}</${Box}>`, t('Capability 1: repetition', 'القدرة 1: التكرار')),

        page(html`
          <${H1}>${t('Secondly: it is fast', 'ثانيًا: سريع')}</${H1}>
          ${S('Computers "can process information at <b>extremely rapid rates</b>". They solve certain classes of arithmetic problems <b>millions of times faster than a skilled mathematician</b>.', 'بيعالج المعلومات <b>بسرعات كبيرة جدًا</b>، وبيحل أنواع معينة من مسائل الحساب <b>أسرع ملايين المرات من عالم رياضيات شاطر</b>.')}
          <${TB} rtl=${true} cols="108px 1fr" rows=${[[L('Arithmetic'), t('Extremely fast', 'سريعة جدًا')], [L('Decision-making'), t('<b>Comparable to</b> arithmetic (about the same)', '<b>قريبة من</b> سرعة الحساب')], [L('Input-output'), t('<b>Slower</b>: they "involve <b>mechanical motion</b> and hence require more time"', '<b>أبطأ</b>، لأن فيها <b>حركة ميكانيكية</b> وده بياخد وقت')]]} />
          <${Box} kind="relax">${S('The book prints a full stop before "Arithmetic" by mistake ‡. Read: "comparable to those for arithmetic operations. Input-output operations, however, involve mechanical motion".', 'الكتاب حاطط نقطة غلط قبل كلمة Arithmetic ‡. المعنى: سرعة القرار زي سرعة الحساب، أما الإدخال والإخراج فأبطأ.')}</${Box}>
          <${Grow} />
          <${Hand}>${t('1000 cards read, or 1000 lines printed, per minute.', 'قراءة 1000 كارت أو طباعة 1000 سطر في الدقيقة.')}</${Hand}>`, t('Capability 2: speed', 'القدرة 2: السرعة')),

        page(html`<${Fig} name="en-u4-speed" head=${t('Press Run, then change the cards', 'دوس Run وغيّر عدد الكروت')} />`),

        page(html`
          <${H2}>${t('Word box: paragraphs 1 to 3 (part 1)', 'كلمات الفقرات 1 لـ 3 (أول جزء)')}</${H2}>
          <${Words} id="w1" sec=${7} from=${0} to=${13} />
          <${Hand}>${t('careless = without care (-less = without).', 'النهاية less معناها من غير.')}</${Hand}>`, t('Vocabulary 1 to 3', 'كلمات 1 لـ 3')),

        page(html`
          <${H2}>${t('Word box: paragraphs 1 to 3 (part 2)', 'كلمات الفقرات 1 لـ 3 (تاني جزء)')}</${H2}>
          <${Words} id="w2" sec=${7} from=${13} to=${26} />
          <${Hand}>${t('use + ful + ness = usefulness, a noun.', 'النهاية ness بتعمل اسم.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Thirdly: it is accurate', 'ثالثًا: دقيق')}</${H1}>
          <${Say} s="... programmed to calculate answers to <b>whatever level of accuracy is specified by the programmer</b>." en="The <b>programmer</b> decides how exact the answer is, not the machine." ar="<b>المبرمج</b> هو اللي بيحدد درجة الدقة، مش الجهاز." />
          ${S('Newspapers write "<b>Computer Fails</b>", but these machines are "very <b>accurate and reliable</b>", especially when we think of the number of operations they do every second.', 'الجرايد بتكتب Computer Fails، بس الأجهزة دي <b>دقيقة ويُعتمد عليها</b>، خصوصًا لو فكرت في عدد العمليات كل ثانية.')}
          <${Say} s="... in <b>most instances</b> when the computer fails, it is due to <b>human error</b> ..." en="They are <b>man-made</b>, so they <b>sometimes</b> malfunction or break down and have to be repaired." ar="ولأنها <b>من صنع الإنسان</b> فهي <b>ساعات</b> بتعطل وبتحتاج تصليح. بس في أغلب الحالات السبب غلطة إنسان." />
          <${Box} kind="watch">${S('<b>most</b> is not "all". <b>sometimes</b> is not "never".', 'النص قال <b>most</b> مش all، وقال <b>sometimes</b> مش never.')}</${Box}>`, t('Capability 3: accuracy', 'القدرة 3: الدقة')),

        two(mq('q-mist', /unless they break down/), mq('q-exact', /fast and exact/)),

        page(html`
          <${H1}>${t('In the fourth place: flexible', 'رابعًا: مرن')}</${H1}>
          <${Say} s="<b>General-purpose computers</b> can be programmed to solve <b>various types of problems</b> because of their flexibility." en="Change the program and the same machine does another job." ar="غيّر البرنامج، ونفس الجهاز يعمل شغل تاني." />
          <${Say} s="... almost every <b>big problem</b> can be solved by solving a number of <b>little problems</b>, one after another." en="This is why computers are so widely used today." ar="وده سبب انتشار الكمبيوتر: المشكلة الكبيرة بتتقسم لمشاكل صغيرة، وبتتحل واحدة ورا التانية." />
          <${Grow} />
          <${Talk} who="dev">${X('My final is a big problem. This chapter is a little one.', 'الفاينال مشكلة كبيرة، والفصل ده مشكلة صغيرة منها.')}</${Talk}>
          <${Talk} who="cpu" flip=${true}>${X('One after another. You got it.', 'واحدة ورا التانية. كده فهمتني.')}</${Talk}>`, t('Capability 4: flexibility', 'القدرة 4: المرونة')),

        two(mq('q-big', /series of simple steps/), mq('q-single', /single-purpose machine/)),

        page(html`
          <${H1}>${t('Finally: no intuition', 'وأخيرًا: معندوش حدس')}</${H1}>
          ${S('<b>Intuition</b> = knowing or understanding something <b>suddenly</b>, without thinking through every step.', 'الـ <b>intuition</b> يعني الحدس: تعرف الحاجة <b>فجأة</b> من غير ما تمشي في كل الخطوات.')}
          <${Fireside} sub=${t('Tonight: a Person and a Computer', 'الليلة: إنسان وكمبيوتر')} />
          <${Chat} names=${A ? ['الإنسان', 'الكمبيوتر'] : ['Person', 'Computer']} lines=${A ? [
            [0, 'أنا ممكن ألاقي الحل فجأة.'], [1, 'وأنا بمشي على البرنامج بس.'],
            [0, 'ومن غير ما أحسب تفاصيل كتير.'], [1, 'أنا بحسب كل خطوة. آلاف المرات، ومن غير تعب.'],
            [0, 'طب فكّر لوحدك مرة!'], [1, 'مفيش أمر بالاسم ده في البرنامج.']
          ] : [
            [0, 'I may suddenly find the answer to a problem.'], [1, 'I can only proceed as I have been programmed to.'],
            [0, 'Without working out too many of the details.'], [1, 'I work out every step. Thousands of times, never tired.'],
            [0, 'Come on, think by yourself once!'], [1, 'There is no such instruction in my program.']]} />
          <${Grow} />
          <${Say} s="... a computer, unlike a human being, has <b>no intuition</b>." en="" ar="" />`, t('Limitation: no intuition', 'الحد: معندوش حدس')),

        two(mq('q-think', /think and solve problems by itself/), mq('q-usual', /usually solves problems by doing/)),
        page(html`
          <${H2}>${t('Five points, five linking words', 'خمس نقط بخمس كلمات ربط')}</${H2}>
          <${TB} cols="128px 1fr" head=${true} rows=${[['Linking word', 'Point'], ['In the first place', 'Repetitive operations'], ['Secondly', 'Speed'], ['Thirdly', 'Accuracy and reliability'], ['In the fourth place', 'Flexibility'], ['Finally', 'No intuition']]} />
          ${S('Points 1 to 4 are <b>capabilities</b>. Point 5 is the clear <b>limitation</b>. The other limits in the text: it <b>needs a program</b>, <b>input-output is slower</b>, and it <b>sometimes breaks down</b>.', 'النقط من 1 لـ 4 <b>قدرات</b>، والنقطة 5 <b>العيب الواضح</b>. وفيه حدود تانية في النص: <b>محتاج برنامج</b>، و <b>الإدخال والإخراج أبطأ</b>، و <b>ساعات بيعطل</b>.')}
          <${Grow} />
          <${Hand}>${t('Use the same five linking words in your own paragraph in the exam.', 'استخدم نفس كلمات الربط في الـ paragraph بتاعك في الامتحان.')}</${Hand}>`, t('The five points', 'الخمس نقط')),

        page(html`<${Fig} name="en-u4-five-points" head=${t('Walk through the five points', 'امشي مع الخمس نقط')} />`),

        page(html`
          <${Box} kind="pencil" title=${t('Can it, or can it not?', 'يقدر ولا ميقدرش؟')}>${S('C = capability, L = limitation.', 'اختار C للقدرة و L للحد.')}</${Box}>
          <${Sort} id="s-cl" bins=${[['C', 'Capability'], ['L', 'Limitation']]} items=${[[L('no intuition'), 1], [L('extremely rapid rates'), 0], [L('must be told what to do'), 1], [L('never bored, tired or careless'), 0], [L('various types of problems'), 0], [L('sometimes breaks down'), 1], [L('very accurate and reliable'), 0], [L('slower input-output operations'), 1]]} />`),

        page(html`
          <${H1}>${t('The university payroll', 'كشف مرتبات الجامعة')}</${H1}>
          ${S('Even with "very <b>limited capabilities</b>", a big task like a <b>university payroll</b> "can be done quite easily". For <b>each employee</b>:', 'حتى بالقدرات <b>المحدودة</b> بتاعة أي كمبيوتر، مهمة كبيرة زي <b>كشف مرتبات جامعة</b> بتتعمل بسهولة. ولكل موظف:')}
          <${TB} rtl=${true} cols="86px 1fr" rows=${[[L('1. Input'), '<bdi dir="ltr">wage rate, hours worked, tax rate, unemployment insurance, pension deductions</bdi>' + (A ? '<br>أجر الساعة، والساعات، والضريبة، وتأمين البطالة، وخصم المعاش' : '')], [L('2. Do'), t('some simple <b>arithmetic and decision making</b> operations', 'عمليات <b>حسابية بسيطة واتخاذ قرار</b>')], [L('3. Output'), t('a few printed lines on a <b>cheque</b>', 'كام سطر مطبوعين على <b>شيك</b>')]]} />
          <${Say} s="By <b>repeating</b> this process over and over again, the payroll will <b>eventually</b> be completed." en="Point 1 (repetition) and point 4 (little problems) at work." ar="هنا اشتغلت نقطة التكرار ونقطة تقسيم المشكلة الكبيرة." />`, t('The payroll', 'كشف المرتبات')),

        page(html`<${Fig} name="en-u4-payroll" head=${t('Three employees, one loop', 'تلات موظفين ونفس الخطوات')} />`),

        page(html`
          <${H2}>${t('One employee in numbers ‡', 'موظف واحد بالأرقام ‡')}</${H2}>
          ${S('Our numbers: 50 pounds an hour, 40 hours, tax 10%, insurance 60, pension 100. What is printed on the cheque?', 'الأرقام من عندنا: الساعة بـ 50 جنيه، و 40 ساعة، وضريبة <bdi dir="ltr">10%</bdi>، وتأمين 60، ومعاش 100. هيتطبع كام على الشيك؟')}
          <${Reveal} id="r-pay"><${TB} cols="112px 1fr" rows=${[['Pay', `50 x 40 = ${PAY.gross}`], ['Tax at 10%', String(PAY.tax)], ['Insurance', '60'], ['Pension', '100'], ['The cheque', `${PAY.gross} - ${PAY.tax} - 60 - 100 = <b>${PAY.net}</b> pounds`]]} /></${Reveal}>
          <${Box} kind="brain">${S('Where is the <b>decision</b>? "Are the hours more than 40?" The computer only <b>compares two numbers</b>. Here the answer is no, so there is no overtime pay.', 'فين <b>القرار</b>؟ السؤال: هل الساعات أكتر من 40؟ الكمبيوتر <b>بيقارن رقمين</b> بس. والإجابة هنا لأ، يبقى مفيش أجر إضافي.')}</${Box}>
          <${Grow} />
          <${Talk} who="cpu" flip=${true}>${X('The next employee? The same steps. I do not get bored, remember?', 'الموظف اللي بعده؟ نفس الخطوات. ما أنا مبزهقش، فاكر؟')}</${Talk}>`),

        page(html`
          <${H2}>${t('Word box: accuracy and faults', 'كلمات الدقة والأعطال')}</${H2}>
          <${Words} id="w3" sec=${8} from=${0} to=${11} />`, t('Vocabulary 3 to 6', 'باقي الكلمات')),

        page(html`
          <${H2}>${t('Word box: flexibility and the payroll', 'كلمات المرونة وكشف المرتبات')}</${H2}>
          <${Words} id="w4" sec=${8} from=${11} to=${22} />`),

        page(html`
          <${H2}>${t('Word box: pay, and the exercises', 'كلمات المرتب والتمارين')}</${H2}>
          <${Words} id="w5" sec=${8} from=${22} to=${33} />`),

        page(html`
          <${H2}>${t('Words that set traps', 'كلمات بتوقّع')}</${H2}>
          <${Two} a=${[L('employee'), t('Works <b>for</b> someone.', '<b>الموظف</b>.')]} b=${[L('employer'), t('Gives the work and <b>pays</b>.', '<b>صاحب الشغل</b>.')]} />
          <${Two} a=${[L('rapid rates'), t('rate = <b>speed</b>', 'هنا rate معناها <b>سرعة</b>')]} b=${[L('wage rate, tax rate'), t('rate = an <b>amount</b> for each unit', 'هنا rate معناها <b>سعر أو نسبة</b>')]} />
          <${Two} a=${[L('break down'), t('Stop working = <b>malfunction</b> (mal- = badly).', '<b>يعطل</b>، زي malfunction بالظبط.')]} b=${[L('break'), t('Become <b>pieces</b>.', '<b>يكسر</b>.')]} />
          ${S('<b>recognize</b> here = know and accept as a fact, not know a face.', 'كلمة <b>recognize</b> هنا يعني نعرف الحقيقة ونعترف بيها، مش نتعرف على وش حد.')}
          ${S('<b>cheque</b> is British; the American spelling is <b>check</b> ‡.', 'كلمة <b>cheque</b> كتابة بريطاني، والأمريكي <b>check</b> ‡.')}
          <${Grow} />
          <${Hand}>${t('From "eliminate" on: words of the exercises.', 'من أول eliminate: كلمات التمارين.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Ten sentences, no printed key', '10 جمل ومفيش إجابات في الكتاب')}</${H1}>
          <${TB} cols="92px 1fr" rows=${[['True', '1, 3, 5, 8, 9, 10'], ['False', '6, 7'], ['False, but it can be argued', '2, 4'], ['In 2022/23', '1, 3, 6, 7, 9']]} />
          ${S('<b>Sentence 2:</b> "a <b>useless</b> machine if its capabilities and limitations are unknown". The text only says its usefulness "cannot be thoroughly understood". That is not useless.', '<b>الجملة 2</b> بتقول إنه useless لو قدراته وحدوده مش معروفة. النص قال بس إن فايدته مش هتتفهم كويس، وده غير إنه ملوش فايدة.')}
          ${S('<b>Sentence 4:</b> speed is "one of the <b>limitations</b>". The text puts speed among the <b>capabilities</b>.', '<b>الجملة 4</b> بتقول إن السرعة من الـ limitations. النص حاططها مع <b>القدرات</b>.')}
          <${Box} kind="relax">${S('Some readers answer True for sentence 2, as a loose way of saying the same idea. There is no official key, and no paper we have asked 2 or 4.', 'ممكن حد يقول صح في الجملة 2 ويعتبرها نفس المعنى. مفيش إجابة رسمية، والجملتين مجوش في أي امتحان معانا.')}</${Box}>`, t('True or false', 'صح ولا غلط')),

        page(html`<${Fig} name="en-u4-false-word" head=${t('Tap the word that turns the text around', 'دوس على الكلمة اللي قلبت المعنى')} />`),

        page(html`
          <${H2}>${t('Synonyms: same meaning', 'المرادفات: نفس المعنى')}</${H2}>
          ${S('The answers are <b>words of the text</b>, in the <b>order of the text</b>. "clever" describes a <b>person</b>: "a <b>skilled</b> mathematician". "Sophisticated" describes the computer.', 'الإجابات <b>كلمات من النص</b> و <b>بترتيبه</b>. كلمة clever بتوصف شخص، زي عالم الرياضيات الـ <b>skilled</b>. أما sophisticated فبتوصف الكمبيوتر.')}
          <${Match} id="m-syn" left=${['job', 'comprehended', 'clever', 'cases', 'salary sheet'].map(L)} right=${['instances', 'task', 'payroll', 'understood', 'skilled'].map(L)} answer=${[1, 3, 4, 0, 2]} />`, t('Synonyms and antonyms', 'المرادفات والعكس')),

        page(html`
          <${H2}>${t('Antonyms: opposite meaning', 'العكس: معنى مضاد')}</${H2}>
          <${Match} id="m-ant" left=${['basic', 'exceptional', 'run well', 'slowly', 'employer'].map(L)} right=${['suddenly', 'malfunction / break down', 'employee', 'sophisticated', 'typical'].map(L)} answer=${[3, 4, 1, 0, 2]} />
          <${Box} kind="watch">${S('The normal opposite of "slowly" is "quickly", but it is <b>not in the passage</b>. The passage has the adverb <b>suddenly</b>. "rapid" is an adjective, so it does not match.', 'العكس المعتاد لكلمة slowly هو quickly، بس دي <b>مش في النص</b>. اللي في النص الظرف <b>suddenly</b>. وكلمة rapid صفة، فمتنفعش.')}</${Box}>`),

        two(mq('q-clev', /synonym of .clever/), mq('q-basic', /antonym of .basic/)),

        page(html`
          <${H1}>${t('Which form of the word?', 'أنهي شكل من الكلمة؟')}</${H1}>
          <${TB} rtl=${true} cols="1fr 1.15fr" head=${true} rows=${[[t('You see', 'اللي شايفه'), t('You need', 'اللي محتاجه')], [t('before a verb, how often or how', 'قبل فعل، وبيقول قد إيه أو إزاي'), t('adverb: <b>repeatedly</b> arrive', 'ظرف: <b>repeatedly</b>')], [t('before a noun, or after "is"', 'قبل اسم، أو بعد is'), t('adjective: <b>repetitive, accurate</b>', 'صفة: <b>repetitive</b> أو <b>accurate</b>')], [t('the subject, or after "very little"', 'فاعل الجملة، أو بعد very little'), t('noun: <b>repetition, comparison</b>', 'اسم: <b>repetition</b> أو <b>comparison</b>')], [t('after "can" or "to"', 'بعد can أو to'), t('base verb: <b>repeat, compare, repair</b>', 'فعل في المصدر: <b>repeat</b> أو <b>repair</b>')], [t('after "needs to be"', 'بعد needs to be'), t('past participle: <b>repaired</b>', 'تصريف تالت: <b>repaired</b>')]]} />
          <${Grow} />
          <${Hand}>${t('small is an adjective, so only an adverb describes it: comparatively small.', 'كلمة small صفة، فاللي بيوصفها ظرف وهو comparatively.')}</${Hand}>`, t('Word forms', 'أشكال الكلمة')),

        page(html`<${Fig} name="en-u4-word-forms" head=${t('All the blanks of the exercise', 'كل فراغات التمرين')} />`),

        page(html`
          <${H2}>${t('The four word families', 'عائلات الكلمات الأربعة')}</${H2}>
          <${Fam} rows=${FAMS} />
          ${S('<b>repair</b> is a noun and a verb with the same form. Most of the adverbs end in <b>-ly</b>. A dash = no word of that kind in the exercise.', 'كلمة <b>repair</b> تنفع اسم وتنفع فعل بنفس الشكل. وأغلب الظروف آخرها <b>ly</b>. والشرطة يعني مفيش كلمة من النوع ده في التمرين.')}
          <${Box} kind="watch">${S('"<b>Repetition</b> which can be a boring ... task": "Repeating" can also be a subject, but the noun of the list fits "a ... task" better.', 'في الجملة 1c أحسن إجابة <b>Repetition</b>. كلمة Repeating ممكن تبقى فاعل، بس الاسم أنسب مع كلمة task.')}</${Box}>`),

        two(mq('q-f1', /can do \.+ operations/), mq('q-f2', /There are some people who/)),
        two(mq('q-f3', /Renting a computer/), mq('q-f4', /brand-name microcomputers/)),
        two(mq('q-f5', /difference in price/), mq('q-f6', /to a computer system are often done/)),
        page(html`
          <${Box} kind="exam">${mq('q-f7', /produce results quickly/)}</${Box}>
          <${Hand}>${t('Same trick as Unit 3: quickly and reliably, quickly and accurately.', 'نفس حيلة الـ Unit 3: بعد quickly and ييجي ظرف زيه.')}</${Hand}>`),

        page(html`
          <${H1}>${t('The 10-mark matching', 'التوصيل بتاع الـ 10 درجات')}</${H1}>
          ${S('Final 2022/23. The book has the first four pairs; the exam added the fifth.', 'سؤال فاينال 2022/23. الكتاب فيه أول أربع أزواج، والامتحان زوّد الخامس.')}
          <${Match} id="m-ten" left=${['decision-making operations', 'programmer', 'general-purpose computers', 'computer system', 'a computer'].map(L)} right=${['can solve different types of problems', 'all the equipment needed to input, process and output information', 'those which compare numbers', 'has no intuition', 'decides what the program is to be'].map(L)} answer=${[2, 4, 0, 1, 3]} />`, t('Matching', 'التوصيل')),

        page(html`
          <${H2}>${t('Learn the meaning, not the letter', 'احفظ المعنى مش الحرف')}</${H2}>
          <${UL} items=${A ? ['الـ <b>decision-making operations</b>: القرار بييجي بعد مقارنة.', 'الـ <b>programmer</b>: الإنسان الوحيد في القايمة، وهو كمان بيحدد درجة الدقة.', 'الـ <b>general-purpose computers</b>: الاسم نفسه معناه أنواع مسائل كتير.', 'الـ <b>computer system</b>: كلمة system يعني كل الأجزاء مع بعض.', 'أما <b>a computer</b>: فعلها has محتاج فاعل مفرد.'] : ['<b>decision-making operations</b>: a decision is made after a comparison.', '<b>programmer</b>: the only person in the list. He also specifies the level of accuracy.', '<b>general-purpose computers</b>: the name means various types of problems.', '<b>computer system</b>: a system = all the parts together.', '<b>a computer</b>: "<b>has</b> no intuition" needs a singular subject.']} />
          ${S('In the book the letters are 1-c, 2-d, 3-a, 4-b. The exam used <b>another order</b>. The book also misses the word "to" before "input" ‡.', 'حروف الكتاب هي <bdi dir="ltr">1-c, 2-d, 3-a, 4-b</bdi>، والامتحان جابها <b>بترتيب تاني</b>. والكتاب ناقص كلمة to قبل input ‡.')}`),

        page(html`
          <${Dumb} qa=${A ? [
            ['الكمبيوتر بيحل مسائل، ليه بنقول مبيفكرش؟', 'لأنه بيحلها <b>بالبرنامج</b> اللي الإنسان كتبه، ومعندوش حدس.'],
            ['مين المسؤول لما الكمبيوتر يغلط؟', 'في <b>أغلب</b> الحالات غلطة إنسان: برنامج غلط أو بيانات غلط. بس ساعات الجهاز نفسه بيعطل.'],
            ['ليه الطباعة أبطأ من الحساب؟', 'لأن فيها <b>حركة ميكانيكية</b>، يعني جزء بيتحرك فعلًا.'],
            ['مين اللي بيحدد درجة الدقة؟', 'الـ <b>programmer</b>.']
          ] : [
            ['A computer solves problems. Why do we say it cannot think?', 'It solves them with the <b>program</b> a person wrote. It has no intuition.'],
            ['Who is responsible when the computer fails?', 'In <b>most</b> instances it is human error: a wrong program or wrong data. Sometimes the machine itself breaks down.'],
            ['Why is printing slower than arithmetic?', 'It involves <b>mechanical motion</b>: a part must really move.'],
            ['Who specifies the level of accuracy?', 'The <b>programmer</b>.']]} />`),

        page(html`
          <${Bullets} items=${A ? [
            'من غير برنامج <b>متخزن في الـ memory</b> الكمبيوتر ميعرفش أي حاجة.', 'بيكرر <b>آلاف المرات</b> من غير زهق ولا تعب ولا إهمال.', 'الحساب والقرار سراع جدًا، والإدخال والإخراج أبطأ بسبب <b>الحركة الميكانيكية</b>.', 'الدقة <b>بيحددها المبرمج</b>، وأغلب الأعطال غلطة إنسان.', 'مرن: المشكلة الكبيرة بتتقسم <b>لمشاكل صغيرة</b>.', '<b>معندوش حدس</b>، وبيمشي على البرنامج بس.', 'كشف المرتبات: إدخال، وعمليات، وإخراج، وبعدها نكرر.', 'سؤال التوصيل جه بـ <b>10 درجات</b>، فراجع الخمس أزواج.'
          ] : [
            'Without a program <b>stored in its memory</b> a computer knows absolutely nothing.', 'It repeats <b>thousands of times</b>: not bored, tired, or careless.', 'Arithmetic and decision-making are very fast. Input-output is slower: <b>mechanical motion</b>.', 'The <b>programmer</b> specifies the accuracy. Most failures are human error.', 'Flexible: a big problem = many <b>little problems</b>.', '<b>No intuition</b>: it proceeds only as programmed.', 'Payroll: input, operations, output, then repeat.', 'The matching question was worth <b>10 marks</b>: know the five pairs.']} />`, t('Bullet points', 'الخلاصة')),

        goEnd(t('Program stored.', 'البرنامج اتخزن.'), t('You are not a machine, so you may get tired. Take a break, then try the quiz.', 'إنت مش آلة، فمن حقك تتعب. ريّح شوية، وبعدها جرّب الكويز.'))
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
