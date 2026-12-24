// Head First chapter for English Language Lecture 7 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Reading Unit 2, History of Computers: fingers and the abacus, Napier to Leibnitz, the 1820 machine and Babbage, the first computers (1930 to 1947), the four generations, the chip and the future,
// all its vocabulary, the three exercises solved, and every exam question on it. Dates and names as the book prints them; ‡ = not in the text; talks and scenes marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.eng = H.chapters.eng || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-en7')) {
    const s = document.createElement('style'); s.id = 'hf-css-en7';
    s.textContent = `
.hfb .hf-en7-qt{ border-left:4px solid var(--hf-k); background:var(--hf-grey); padding:7px 10px; }
.hfb .hf-en7-qt p{ margin:0; } .hfb .hf-en7-qt .en{ font-size:15px; line-height:1.36; color:var(--ink); direction:ltr; text-align:left; font-family:"Newsreader", Georgia, serif; }
.hfb .hf-en7-qt .ex{ margin-top:4px; font-size:14px; line-height:1.36; color:var(--graphite); } .hf-ar .hf-en7-qt .ex{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; color:var(--ink); }
.hfb .hf-en7-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-en7-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-en7-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-en7-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-en7-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.45; }
.hfb .hf-en7-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-en7-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; }
.hfb .hf-en7-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-en7-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-en7-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-en7-two p{ line-height:1.55; }
.hfb .hf-en7-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:ien7; }
.hfb .hf-en7-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.36; color:var(--ink); counter-increment:ien7; }
.hfb .hf-en7-ol li::before{ content:counter(ien7); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-en7-ol[dir="rtl"] li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-en7-ol[dir="rtl"] li::before{ left:auto; right:0; top:2px; }
.hfb .hf-en7-tabs{ display:flex; gap:4px; direction:ltr; }
.hfb .hf-en7-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1.1 var(--body); min-height:32px; padding:2px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hf-ar .hf-en7-tabs button{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-en7-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-en7-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-en7-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-en7-ws{ direction:ltr; text-align:left; border-top:1.5px solid var(--hf-line); }
.hfb .hf-en7-ws > div{ display:grid; grid-template-columns:140px minmax(0,1fr); gap:8px; align-items:center; padding:3px 0; min-height:39px; box-sizing:border-box; border-bottom:1px solid var(--hf-grey2); font:500 13.5px/1.22 var(--body); color:var(--ink); }
.hfb .hf-en7-ws b{ font-weight:800; color:var(--hf-k); } .hfb .hf-en7-ws i{ font-style:normal; font-size:12.5px; color:var(--graphite); }
.hfb .hf-en7-ws .a{ display:block; font:500 13px/1.35 "IBM Plex Sans Arabic", var(--body); unicode-bidi:isolate; }
.hfb .hf-en7-ws button{ font:600 13px/1.1 var(--body); min-height:30px; border:1.5px dashed var(--faint); border-radius:6px; background:var(--hf-grey); color:var(--graphite); cursor:pointer; width:100%; }
`;
    document.head.appendChild(s);
  }

  // the word list of one notes table: a few words a screen, with the meaning, the example, or hidden for a self-test
  function Words({ id, rows }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id, 0), [m, setM] = H.K.useSlot(id + ':m', 0), [open, setOpen] = H.K.useSlot(id + ':o', {});
    const n = Math.ceil(rows.length / 8), size = Math.ceil(rows.length / n), T = H.K.T;
    const W = rows.slice(k * size, k * size + size).map(r => /^<b>(.*?)<\/b> (\(.*?\))<br><bdi>(.*?)<\/bdi>$/.exec(r[0]).slice(1).concat(r[1], r[2]));
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-en7-tabs">${(ar ? ['المعنى', 'مثال', 'اختبرني'] : ['Meaning', 'Example', 'Test me']).map((x, j) => html`<button key=${j} aria-pressed=${String(m === j)} onClick=${() => { setM(j); setOpen({}); }}>${x}</button>`)}</div>
      <div className="hf-en7-ws" dir="ltr">${W.map((w, j) => html`<div key=${k + '-' + j}><span><b>${w[0]}</b> <i>${w[1]}</i>${m < 2 && html`<span className="a" dir="rtl">${w[2]}</span>`}</span>
        <span>${m === 2 && !open[j] ? html`<button onClick=${() => setOpen(Object.assign({}, open, { [j]: 1 }))} aria-label=${'Show ' + w[0]}>?</button>` : html`<span>${T(m === 1 ? w[4] : w[3])}${m === 2 && html`<span className="a" dir="rtl">${w[2]}</span>`}</span>`}</span></div>`)}</div>
      ${n > 1 && html`<div className="hf-en7-tabs">${Array.from({ length: n }, (_, j) => html`<button key=${j} aria-label=${'Words, part ' + (j + 1)} aria-pressed=${String(k === j)} onClick=${() => { setK(j); setOpen({}); }}>${j + 1}</button>`)}</div>`}</div>`;
  }
  // several questions on one page, one at a time
  function Round({ id, qs }) {
    const [k, setK] = H.K.useSlot(id, 0), got = qs.map((q, j) => H.K.useSlot(id + ':' + j, null)[0]);
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '9px' }}><div className="hf-en7-tabs">${qs.map((q, j) => html`<button key=${j} aria-label=${'Question ' + (j + 1)} aria-pressed=${String(k === j)} className=${got[j] == null ? '' : got[j] === q[0].a ? 'ok' : 'no'} onClick=${() => setK(j)}>${j + 1}</button>`)}</div>
      <${H.K.MCQ} key=${k} id=${id + ':' + k} q=${qs[k][0]} why=${qs[k][1]} /></div>`;
  }

  H.chapters.eng[7] = {
    title: 'History of Computers', kicker: 'Chapter 7', run: 'history of computers',
    ar: { title: 'تاريخ الكمبيوتر', kicker: 'الفصل 7', run: 'تاريخ الكمبيوتر' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 7), arL = (window.AR && window.AR.eng && window.AR.eng.lectures && window.AR.eng.lectures[7]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      const find = (re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return [lec.quiz[i], arQ[i]]; };
      const mq = (id, re) => { const [q, w] = find(re, true); return html`<${MCQ} id=${id} q=${q} why=${w} />`; };
      const round = (id, res) => html`<${Round} id=${id} qs=${res.map(r => find(r, true)).filter(x => x[0])} />`;
      const practice = id => html`<${Round} id=${id} qs=${lec.quiz.map((q, i) => [q, arQ[i]]).filter(x => !x[0].src)} />`;
      const words = (id, sec) => html`<${Words} id=${id} rows=${lec.notes[sec].table.slice(1)} />`;
      const page = (el, sec) => ({ el, sec });
      const OL = ({ items, ltr }) => html`<ol className="hf-en7-ol hf-in" dir=${A && !ltr ? 'rtl' : 'ltr'}>${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows, head, ltr }) => html`<div className="hf-en7-tb hf-in" dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-en7-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${T(a[1])}</p></div><div><b className="t">${T(b[0])}</b><p>${T(b[1])}</p></div></div>`;
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      // a sentence of the text, always in English, with its explanation under it
      const Q = (s, en, ar) => html`<div className="hf-en7-qt hf-in"><p className="en" dir="ltr">${T(s)}</p>${en && html`<p className="ex">${X(en, ar)}</p>`}</div>`;
      const exam = (...x) => html`<${Box} kind="exam">${x}</${Box}>`;
      const L = s => A ? '<bdi dir="ltr">' + s + '</bdi>' : s;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Count to thirty on your fingers. What did you do when the fingers ran out? You have just met the oldest idea in this chapter.', 'عدّ لحد تلاتين على صوابعك. عملت إيه لما الصوابع خلصت؟ إنت كده قابلت أقدم فكرة في الفصل ده.')}</${Box}>
          ${S('The text is a story. Learn each step as four words: <b>what, who, when, why</b>. The exams asked about the <b>generations</b>: transistors and speed, size and dependability, the number of circuits.', 'النص حكاية. احفظ كل خطوة بأربع كلمات: <b>إيه، ومين، وإمتى، وليه</b>. والامتحانات سألت عن <b>الأجيال</b>: الترانزستور والسرعة، والحجم والاعتمادية، وعدد الدواير.')}
          <${Box} kind="watch">${S('Use the dates and names <b>as the book prints them</b>. Other books differ: the Analytical Engine is usually dated 1837, not 1830 ‡.', 'استخدم التواريخ والأسامي <b>زي ما الكتاب كاتبها</b>. كتب تانية بتختلف: آلة Babbage بتتأرخ في العادة سنة 1837 مش 1830 ‡.')}</${Box}>
          <${Grow} />
          <${Hand}>${t('‡ = true, but not in the text.', 'العلامة ‡ معناها: صح، بس مش في النص.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">7</span><span className="t">${A ? html`الفصل السابع<br/>تاني قطعة قراءة` : html`Chapter seven<br/>Reading Unit 2`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('From Ten Fingers to One Chip', 'من عشر صوابع لـ chip واحدة')}</${H1}></div>
          <${Talk} who="dev">${X('Who invented the computer?', 'مين اخترع الكمبيوتر؟')}</${Talk}>
          <${Talk} who="clock" flip=${true}>${X('Sit down. That question has about twelve answers.', 'اقعد. السؤال ده ليه بتاع اتناشر إجابة.')}</${Talk}>
          <${P}>${X('In this chapter: fingers and beads, four men with numbers, a machine that was <b>never finished</b>, two different "firsts", and <b>four generations</b>.', 'في الفصل ده: صوابع وخرز، وأربع رجالة والأرقام، وآلة <b>عمرها ما خلصت</b>، واتنين كل واحد فيهم "أول"، و <b>أربع أجيال</b>.')}</${P}>`, t('The story in one look', 'القصة في نظرة')),

        page(html`<${Fig} name="en-timeline" head=${t('Twelve steps, one at a time', 'اتناشر خطوة، واحدة واحدة')} />`),

        page(html`
          <${H1}>${t('The first device: you', 'أول أداة: إنت')}</${H1}>
          ${Q('"The very first calculating device used was the <b>ten fingers</b> of a man\'s hands."', 'That is why today we still <b>count in tens and multiples of tens</b>: 10, 20, 30.', 'عشان كده لحد النهارده بنعد بالعشرات ومضاعفاتها.')}
          ${Q('Then the <b>abacus</b> was invented: "a <b>bead frame</b> in which the beads are moved <b>from left to right</b>".', 'People used some form of it <b>well into the 16th century</b>.', 'العداد: إطار فيه خرز بيتحرك من الشمال لليمين. والناس فضلت تستخدمه لحد جوه القرن الستاشر.')}
          <${Box} kind="brain">${S('It is <b>still used in some parts of the world</b>. Why? Because it can be understood <b>without knowing how to read</b>.', 'ولسه <b>مستخدم في أماكن من العالم</b>. ليه؟ عشان تفهمه <b>من غير ما تعرف تقرا</b>.')}</${Box}>`, t('Fingers and the abacus', 'الصوابع والعداد')),

        page(html`<${Fig} name="en-abacus" head=${t('Count in tens', 'عدّ بالعشرات')} />`),

        page(html`
          ${exam(mq('q-aba', /^The abacus and the fingers/))}
          <${Grow} />
          <${Talk} who="table">${X('All these centuries and nobody ever charged my battery. (our joke)', 'شغال من زمان أوي، وعمر ما حد شحن البطارية بتاعتي. (هزار من عندنا)')}</${Talk}>`),

        page(html`
          <${H1}>${t('Four men and numbers', 'أربع رجالة والأرقام')}</${H1}>
          ${S('In the <b>17th and 18th centuries</b> many people tried to find <b>easy ways of calculating</b>.', 'في <b>القرنين 17 و 18</b> ناس كتير حاولت تلاقي <b>طرق سهلة للحساب</b>.')}
          <${TB} ltr=${true} cols="82px 72px 1fr" head=${true} rows=${[['Who', 'From', 'Gave us'], ['J. Napier', 'Scotland', 'a <b>mechanical way of multiplying and dividing</b>: how the modern <b>slide rule</b> works'], ['Henry Briggs', '(not in the text)', '<b>logarithm tables</b>, from Napier\'s ideas; all mathematicians use them today'], ['Sir Isaac Newton', 'England', '<b>calculus</b>, a branch of mathematics'], ['Leibnitz', 'Germany', '<b>calculus</b> too']]} />
          <${Box} kind="watch">${S('Newton and Leibnitz invented calculus <b>independently</b>: each one alone, without copying the other. (Usual spelling: Leibniz ‡.)', 'الـ calculus اخترعه الاتنين <b>كل واحد لوحده</b>، وده معنى independently. (المشهور Leibniz ‡.)')}</${Box}>`, t('17th and 18th centuries', 'القرنين 17 و 18')),

        page(html`
          ${exam(round('r-old', [/^The slide rule was invented/, /^Match: Calculus/]))}
          <${Grow} />
          <${Hand}>${t('Napier multiplies, Briggs makes tables, Newton and Leibnitz share calculus.', 'الأول للضرب، والتاني للجداول، والاتنين الباقيين للـ calculus.')}</${Hand}>`),

        page(html`
          <${H1}>${t('1820: a real machine', 'سنة 1820: آلة بجد')}</${H1}>
          ${Q('The first real calculating machine appeared in 1820 "as the result of <b>several people\'s experiments</b>".', 'Not one inventor: several.', 'مش مخترع واحد، دي تجارب كذا شخص.')}
          <${OL} items=${A ? ['بتوفر <b>وقت كتير</b>.<span class="ltr">saves a great deal of time</span>', 'بتقلل <b>احتمال الغلط</b>.<span class="ltr">reduces the possibility of making mistakes</span>', 'بتشتغل بمجموعة <b>تروس، كل ترس ليه عشر سنان</b>.<span class="ltr">a series of ten-toothed gear wheels</span>'] : ['It <b>saves a great deal of time</b>.', 'It <b>reduces the possibility of making mistakes</b>.', 'It depends on <b>a series of ten-toothed gear wheels</b>.']} />
          <${Grow} />
          <${Hand}>${t('Ten fingers, ten teeth. The ten is still here!', 'عشر صوابع وعشر سنان. العشرة لسه معانا!')}</${Hand}>`, t('1820 to 1855', 'من 1820 لـ 1855')),

        page(html`
          <${Box} kind="watch">${S('Read the number! The book prints <b>1880s</b>, probably a misprint of 1800s ‡. As printed it is <b>False</b>. If a paper says "early 1800s", it is <b>True</b>.', 'اقرا الرقم! الكتاب كاتب <b>1880s</b>، وغالبًا غلطة مطبعية وأصلها 1800s ‡. زي ما هي مكتوبة إجابتها <b>False</b>. ولو جت في الامتحان 1800s تبقى <b>True</b>.')}</${Box}>
          ${exam(mq('q-1880', /^During the early 1880s/))}`),

        page(html`
          <${H1}>${t('Babbage\'s big dream', 'حلم Babbage الكبير')}</${H1}>
          ${Q('In 1830 <b>Charles Babbage, an Englishman</b>, designed "<b>The Analytical Engine</b>". He showed it at the <b>Paris Exhibition in 1855</b>.')}
          ${Q('It was "an attempt to <b>cut out the human being altogether</b>, except for providing the machine with the necessary facts about the problem".', 'People give the facts. The machine does all the rest.', 'الإنسان يدّي المعلومات بس، والباقي كله على الآلة.')}
          ${Q('He <b>never finished</b> this work, but "many of his ideas were <b>the basis for building today\'s computers</b>".', 'So he could well be called the father of computers.', 'عشان كده ينفع نسميه أبو الكمبيوتر.')}`),

        page(html`
          ${exam(mq('q-bab', /^Charles Babbage, an Englishman/))}
          <${Grow} />
          <${Talk} who="dev">${X('He did not finish and he is still famous?', 'مخلّصش وبرضه مشهور؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('His <b>ideas</b> were used. Do not try this with your assignment. (ours)', 'عشان <b>أفكاره</b> اتبنى عليها. متجرّبش ده في الـ assignment. (من عندنا)')}</${Talk}>`),

        page(html`
          <${H1}>${t('1930 and 1944', 'سنة 1930 وسنة 1944')}</${H1}>
          <${Two} a=${[L('1930: analog'), t('Built by an American, <b>Vannevar Bush</b>. Used in World War II <b>to help aim guns</b>.', 'بناه الأمريكي <b>Vannevar Bush</b>. ساعد في <b>توجيه المدافع</b> في الحرب العالمية التانية.')]} b=${[L('1944: digital'), t('<b>Mark I</b>, by <b>Professor Howard Aiken</b> and some people from <b>IBM</b>.', 'اسمه <b>Mark I</b>، عمله <b>Howard Aiken</b> وناس من <b>IBM</b>.')]} />
          ${Q('Mark I was the first machine that could "<b>figure out long lists of mathematical problems</b>, all at a very fast rate".', 'Figure out = solve.', 'الفعل figure out معناه يحل، وهو إجابة في تمرين المرادفات.')}
          <${Grow} />
          <${Hand}>${t('Analog aims guns. Digital solves long lists.', 'الـ analog للمدافع، والـ digital للقوايم الطويلة.')}</${Hand}>`, t('The first computers', 'أول أجهزة كمبيوتر')),

        page(html`
          <${H1}>${t('1946 and 1947', 'سنة 1946 وسنة 1947')}</${H1}>
          ${Q('1946: two engineers at the <b>University of Pennsylvania</b>, <b>J. Eckert and J. Mauchly</b>, built the first digital computer <b>using parts called vacuum tubes</b>. They named it <b>ENIAC</b>.', 'Vacuum tube: a glass part with no air ‡.', 'الـ vacuum tubes هي الصمامات المفرغة: قطع إزاز مفيهاش هوا ‡.')}
          ${Q('1947: <b>John von Neumann</b> developed the idea of <b>keeping instructions for the computer inside the computer\'s memory</b>.', 'Before 1947 they were not kept there. (The book prints "Newmann"; right: Neumann ‡.)', 'قبل كده التعليمات مكانتش بتتحفظ في الذاكرة. (الكتاب كاتب الاسم Newmann، والصح Neumann ‡.)')}
          <${Grow} />
          <${Hand}>${t('New machine in 1946, new idea in 1947.', 'سنة 1946 آلة جديدة، وسنة 1947 فكرة جديدة.')}</${Hand}>`),

        page(html`
          <${Fireside} sub=${t('Tonight: who was first? (our invention)', 'الليلة: مين الأول؟ (من خيالنا)')} />
          <${Chat} names=${['Mark I', 'ENIAC']} lines=${A ? [
            [0, 'أنا <b>أول كمبيوتر digital</b>. الكلام خلص.'], [1, 'وأنا الأول <b>بالصمامات المفرغة</b>.'],
            [0, 'أنا خلصت سنة 1944.'], [1, 'وأنا سنة 1946، أصغر منك بسنتين.'],
            [0, 'ورايا Howard Aiken وناس من IBM.'], [1, 'وأنا ورايا Eckert و Mauchly من جامعة بنسلفانيا.'],
            [0, 'يعني إحنا الاتنين "أول"؟'], [1, 'أيوه، بس الطالب لازم <b>يكمّل الجملة</b>.']
          ] : [
            [0, 'I am <b>the first digital computer</b>. End of story.'], [1, 'I am the first one <b>with vacuum tubes</b>.'],
            [0, 'I was completed in 1944.'], [1, 'I came in 1946. Two years younger.'],
            [0, 'Behind me: Howard Aiken and people from IBM.'], [1, 'Behind me: Eckert and Mauchly, University of Pennsylvania.'],
            [0, 'So we are both "first"?'], [1, 'Yes. The student must <b>finish the sentence</b>.']
          ]} />`),

        page(html`
          ${exam(round('r-usa', [/^Match: Analog computer/, /^The first computer was invented and built in the USA/, /have always been kept inside/]))}
          <${Grow} />
          <${Hand}>${t('Babbage designed in England but never finished. "Always" is a red flag.', 'الإنجليزي Babbage صمم بس مخلّصش. وكلمة always علامة خطر.')}</${Hand}>`),

        page(html`<${Fig} name="en-who-7" head=${t('Eight clues: who is it?', 'تمن أوصاف: مين ده؟')} />`),

        page(html`
          <${H2}>${t('Words up to 1947', 'كلمات لحد سنة 1947')}</${H2}>
          ${words('w1', 7)}`, t('Vocabulary 1', 'كلمات 1')),

        page(html`
          <${Box} kind="watch">${S('<b>devise</b> (verb) = to invent a way. <b>device</b> (noun) = a machine or tool. Exercise 2 needs both.', 'الفعل <b>devise</b> معناه يبتكر، والاسم <b>device</b> معناه جهاز. التمرين التاني محتاج الاتنين.')}</${Box}>
          <${Box} kind="pencil" title=${t('Who did what?', 'مين عمل إيه؟')}></${Box}>
          <${Match} id="m1" left=${['Napier', 'Briggs', 'Babbage', 'Bush', 'von Neumann']} right=${A ? ['أول كمبيوتر analog', 'جداول اللوغاريتمات', 'التعليمات جوه الذاكرة', 'طريقة ميكانيكية للضرب والقسمة', 'تصميم The Analytical Engine'] : ['the first analog computer', 'logarithm tables', 'instructions inside the memory', 'a mechanical way of multiplying', 'The Analytical Engine']} answer=${[3, 1, 4, 0, 2]} />`),

        page(html`
          <${H1}>${t('Generations 1 and 2', 'الجيل الأول والتاني')}</${H1}>
          <${Two} a=${[t('1st: 1950', 'الأول: 1950'), t('<b>Vacuum tubes</b>. Example: <b>Univac I</b>. <b>Thousands</b> of calculations per second.', 'صمامات مفرغة، ومثاله <b>Univac I</b>. <b>آلاف</b> العمليات في الثانية.')]} b=${[t('2nd: 1960', 'التاني: 1960'), t('<b>Transistors</b>. <b>Ten times faster</b> than their predecessors.', 'الـ <b>transistors</b>. أسرع <b>عشر مرات</b> من اللي قبله.')]} />
          ${Q('"The reason for this extra speed was the use of <b>transistors instead of vacuum tubes</b>."', 'Second-generation computers were <b>smaller, faster and more dependable</b>.', 'الجيل التاني أصغر وأسرع ومعتمد عليه أكتر. وكلمة instead of معناها بدل.')}
          <${Grow} />
          <${Hand}>${t('predecessors = the ones that came before', 'كلمة predecessors يعني اللي جم قبل')}</${Hand}>`, t('Four generations', 'الأجيال الأربعة')),

        page(html`
          <${H1}>${t('Generations 3 and 4', 'الجيل التالت والرابع')}</${H1}>
          <${Two} a=${[t('3rd: 1965', 'التالت: 1965'), t('<b>Tiny integrated circuits</b>. <b>A million</b> calculations a second: <b>1000 times</b> as many as the <b>first</b>.', 'دواير متكاملة صغيرة. <b>مليون</b> عملية في الثانية: <b>ألف ضعف الأول</b>.')]} b=${[t('4th: "now"', 'الرابع: "دلوقتي"'), t('Circuits reduced by <b>microminiaturization</b>. <b>50 times faster</b> than the <b>third</b>.', 'دواير صغرت بالـ <b>microminiaturization</b>. أسرع <b>50 مرة من التالت</b>.')]} />
          ${S('The 3rd is "<b>consequently</b> smaller and more dependable": as a result of the tiny circuits. The 4th has no date in the text: these computers "have now arrived".', 'التالت أصغر ومعتمد عليه أكتر <b>نتيجة</b> الدواير الصغيرة، وده معنى consequently. والرابع ملوش تاريخ في النص، بيقول إنه وصل دلوقتي.')}
          <${Box} kind="watch">${S('The text also gives the 4th "approximately <b>1,000,000 instructions per second</b>". It does not fit: 50 × a million is 50 million ‡. Learn both numbers as printed.', 'النص كمان كاتب إن الرابع بينفذ حوالي <b>مليون تعليمة في الثانية</b>. الرقمين مش راكبين: خمسين ضعف المليون يبقى خمسين مليون ‡. احفظهم زي ما هما.')}</${Box}>`),

        page(html`<${Fig} name="en-generations" head=${t('Technology and speed, side by side', 'التقنية والسرعة جنب بعض')} />`),

        page(html`
          ${exam(mq('q-tr', /^Using transistors instead/))}
          <${Grow} />
          <${Talk} who="lens">${X('"Did nothing" is the lie in this sentence.', 'عبارة did nothing هي الغلط في الجملة دي.')}</${Talk}>`),

        page(html`
          <${H2}>${t('The pattern', 'القاعدة العامة')}</${H2}>
          <${P}>${X('With every new generation: <b>size goes down</b>, <b>speed and dependability go up</b>.', 'مع كل جيل جديد: <b>الحجم بيقل</b>، و <b>السرعة والاعتمادية بيزيدوا</b>.')}</${P}>
          ${exam(mq('q-ev', /^As computers evolved/))}`),

        page(html`
          <${Box} kind="pencil" title=${t('Which generation?', 'أنهي جيل؟')}></${Box}>
          <${Sort} id="s1" bins=${[['1', t('1st', 'الأول')], ['2', t('2nd', 'التاني')], ['3', t('3rd', 'التالت')], ['4', t('4th', 'الرابع')]]} items=${[[L('Univac I'), 0], [L('transistors'), 1], [L('a million calculations a second'), 2], [L('microminiaturization'), 3], [L('vacuum tubes'), 0], [L('1965'), 2], [L('1960'), 1], [L('the chip'), 3]]} />`),

        page(html`
          <${H1}>${t('One tiny piece', 'حتة صغيرة أوي')}</${H1}>
          ${Q('<b>Microminiaturization</b> "means that the circuits are much smaller than before": <b>as many as 1000 tiny circuits now fit onto a single chip</b>.', 'So today\'s computers have <b>more circuits</b> than previous computers. This came as a blank in Exam 2024/25.', 'يعني أجهزة النهارده فيها <b>دواير أكتر</b> من اللي قبلها. ودي جت أكمل في امتحان 2024/25.')}
          ${Q('A <b>chip</b> is "a <b>square or rectangular piece of silicon</b>, usually from <b>1/10 to 1/4 inch</b>".', 'Layers of the circuit are <b>etched or imprinted</b> on it, then it is <b>encapsulated</b> in plastic, ceramic or metal.', 'طبقات الدايرة بتتحفر أو تتطبع عليها، وبعدين بتتغلف ببلاستيك أو سيراميك أو معدن.')}
          <${Grow} />
          <${Hand}>${t('The chip is the thing. Microminiaturization is the process.', 'الـ chip هي الحاجة نفسها، والتصغير هو العملية.')}</${Hand}>`, t('The chip and the future', 'الـ chip والمستقبل')),

        page(html`<${Fig} name="en-chip" head=${t('How a chip is made', 'الـ chip بتتعمل إزاي')} />`),

        page(html`
          <${H2}>${t('Next month\'s antique', 'قديم من بكرة')}</${H2}>
          ${Q('Today\'s computers "<b>might be obsolete by 1988</b> and <b>most certainly by 1990</b>".', 'Obsolete = too old, not used any more. The text was written before 1988.', 'كلمة obsolete معناها قديم وبطل استخدامه. والنص مكتوب قبل سنة 1988.')}
          ${Q('If transport technology had developed as rapidly as computer technology, <b>a trip across the Atlantic Ocean today would take a few seconds</b>.')}
          ${exam(mq('q-long', /^Computer technology has developed to a point/))}`),

        page(html`
          <${H2}>${t('Words of the generations', 'كلمات الأجيال')}</${H2}>
          ${words('w2', 8)}`, t('Vocabulary 2', 'كلمات 2')),

        page(html`
          <${H2}>${t('Exercise 2: words from the text', 'التمرين التاني: كلمات من النص')}</${H2}>
          <${TB} ltr=${true} cols="1fr 1fr" head=${true} rows=${[['Synonym (same)', 'The text'], ['machine', '<b>device</b>'], ['designed', '<b>devised</b>'], ['a lot', '<b>a great deal</b>'], ['errors', '<b>mistakes</b>'], ['solve', '<b>figure out</b>']]} />
          <${TB} ltr=${true} cols="1fr 1fr" head=${true} rows=${[['Antonym (opposite)', 'The text'], ['old', '<b>modern</b> (or new)'], ['a few', '<b>many</b>'], ['to include', '<b>to cut out</b>'], ['contemporaries', '<b>predecessors</b>'], ['still in use', '<b>obsolete</b>']]} />
          ${S('Same form as the question: a verb for a verb, a plural for a plural.', 'خلي الإجابة على نفس صيغة السؤال: فعل قصاد فعل، وجمع قصاد جمع.')}`, t('Exercise 2', 'التمرين التاني')),

        page(html`
          <${Box} kind="watch">${S('<b>Contemporaries</b> live at the <b>same</b> time. <b>Predecessors</b> came <b>before</b>.', 'كلمة <b>contemporaries</b> يعني اللي في <b>نفس الوقت</b>، و <b>predecessors</b> يعني اللي جم <b>قبل</b>.')}</${Box}>
          ${exam(round('r-syn', [/synonym of solve/, /synonym of designed/, /synonym of a lot/, /antonym of contemporaries/, /antonym of still in use/]))}`),

        page(html`
          <${H2}>${t('Exercise 3: match (1 to 5)', 'التمرين التالت: وصّل (1 لـ 5)')}</${H2}>
          <${Match} id="m2" left=${['Abacus', 'Calculus', 'Analog computer', 'Digital computer', 'Vacuum tubes']} right=${['b. used in the first digital computers', 'c. an instrument used for counting', 'f. invented by Americans in 1944', 'h. used to help aim guns', 'j. a branch of mathematics']} answer=${[1, 4, 3, 2, 0]} />
          <${Hand}>${t('Start with the clear key words: guns, 1944, counting.', 'ابدأ بالكلمات الواضحة: المدافع، وسنة 1944، والعد.')}</${Hand}>`, t('Exercise 3', 'التمرين التالت')),

        page(html`
          <${H2}>${t('Exercise 3: match (6 to 10)', 'التمرين التالت: وصّل (6 لـ 10)')}</${H2}>
          <${Match} id="m3" left=${['Transistors', 'Chip', 'Micro- miniaturization', 'Slide rule', 'Logarithm tables']} right=${['a. instrument used for doing multiplication and division', 'd. used in mathematics', 'e. circuitry of fourth-generation computers', 'g. made computers smaller and faster', 'i. the reduction of circuitry onto a chip']} answer=${[3, 2, 4, 0, 1]} />`),

        page(html`
          <${Box} kind="watch">${S('<b>Calculus is j, logarithm tables is d.</b> The text calls calculus "another branch of mathematics". A student revision has them the other way round. And the words printed after "mathematics" in j are a misprint: ignore them.', 'الـ <b>calculus هي j</b>، و <b>جداول اللوغاريتمات هي d</b>، لأن النص سمّى الـ calculus فرع من الرياضة. فيه ملخص طلبة عاكسهم. والكلام الزيادة بعد كلمة mathematics في j غلطة مطبعية، فاتجاهله.')}</${Box}>
          ${exam(mq('q-chip', /^Match: Chip/))}`),

        page(html`
          <${H1}>${t('Things that look alike', 'حاجات شبه بعض')}</${H1}>
          <${TB} ltr=${true} cols="64px 1fr" rows=${[['1820', 'the first real calculating machine'], ['1830', 'Babbage\'s design'], ['1855', 'the Paris Exhibition'], ['× 10', '2nd generation, compared with the <b>1st</b>'], ['× 1000', '3rd generation, compared with the <b>1st</b>'], ['× 50', '4th generation, compared with the <b>3rd</b>']]} />
          ${S('<b>Small words that turn a sentence:</b> <b>unlike</b> (different from), <b>instead of</b> (in the place of), <b>except for</b> (but not). "Unlike second-generation computers, these are controlled by tiny integrated circuits": so the second generation did <b>not</b> have them.', '<b>كلمات صغيرة بتقلب المعنى:</b> كلمة <b>unlike</b> يعني على عكس، و <b>instead of</b> يعني بدل، و <b>except for</b> يعني ما عدا. النص بيقول إن التالت <b>على عكس</b> التاني شغال بدواير متكاملة، يعني التاني <b>مكانش فيه</b>.')}`, t('Exam skills', 'مهارة الامتحان')),

        page(html`<${Fig} name="en-false-7" head=${t('Spot the false word', 'اصطاد الكلمة الغلط')} />`),

        page(html`
          <${Dumb} qa=${A ? [
            ['ليه بنعد بالعشرات؟ عشان العداد؟', 'لأ، عشان <b>الصوابع العشرة</b>. دي كانت أول أداة حساب.'],
            ['كلمة as many as معناها "زي"؟', 'مع رقم معناها <b>لحد</b>، وبتقول إن الرقم كبير ومفاجئ: لحد ألف دايرة.'],
            ['مين صاحب الترانزستور في النص؟', 'النص مقالش اسم حد. قال بس إنه <b>سبب السرعة</b> في الجيل التاني.'],
            ['الجيل الرابع سنة كام؟', 'النص <b>مكتبش تاريخ</b>. متكتبش سنة من عندك.']
          ] : [
            ['Do we count in tens because of the abacus?', 'No, because of our <b>ten fingers</b>, the very first calculating device.'],
            ['Does "as many as" mean "like"?', 'With a number it means <b>up to</b>, and says the number is surprisingly big: up to 1000 circuits.'],
            ['Who made the transistor, in the text?', 'The text gives no name. It only says it was <b>the reason for the extra speed</b>.'],
            ['What is the date of the fourth generation?', 'The text gives <b>none</b>. Do not write one of your own.']
          ]} />`),

        page(html`
          <${Box} kind="pencil" title=${t('Written practice (ours)', 'تدريب كتابي من عندنا')}><p className="hf-p small" dir="ltr"><b>Write what you know about the four generations of computers.</b></p></${Box}>
          <${Reveal} id="wr1">${Q('The <b>first</b> generation came out in 1950. It used vacuum tubes and could perform thousands of calculations per second; Univac I is an example. The <b>second</b> was developed in 1960. It used transistors instead of vacuum tubes, so it was ten times faster, smaller and more dependable. The <b>third</b> appeared in 1965. It is controlled by tiny integrated circuits and could do a million calculations a second. The <b>fourth</b> uses microminiaturization: as many as 1000 circuits fit onto a single chip, and it is 50 times faster than the third.')}</${Reveal}>
          <${Grow} />
          <${Hand}>${t('For each one: date, technology, speed.', 'لكل جيل اكتب: التاريخ، والتقنية، والسرعة.')}</${Hand}>`, t('Written questions', 'الأسئلة الكتابية')),

        page(html`
          ${[['wr2', 'Why could Charles Babbage be called the father of computers?', 'In 1830 he designed The Analytical Engine. He never finished it, but many of his ideas were the basis for building today\'s computers.'], ['wr3', 'What is the difference between Mark I and ENIAC?', 'Mark I (1944, Aiken and people from IBM) was the first digital computer. ENIAC (1946, Eckert and Mauchly) was the first digital computer using vacuum tubes.'], ['wr4', 'What is a chip, and how is it made?', 'A square or rectangular piece of silicon. Several layers of an integrated circuit are etched or imprinted on it, then it is encapsulated in plastic, ceramic or metal.']].map(([id, q, a]) => html`<div key=${id}><p className="hf-p small" dir="ltr"><b>${q}</b></p><${Gap} h=${4} /><${Reveal} id=${id}>${Q(a)}</${Reveal}></div>`)}`),

        page(html`<${Box} kind="exam" title=${t('Practice questions', 'أسئلة تدريب')}>${practice('pr')}</${Box}>`, t('Practice', 'تدريب')),

        page(html`
          <${Bullets} items=${A ? [
            'أول أداة حساب <b>الصوابع العشرة</b>، وبعدها الـ <b>abacus</b>، ولسه مستخدم.', 'الأول Napier للضرب والقسمة، و Briggs للجداول، و Newton و Leibnitz للـ calculus.', 'سنة 1820 أول آلة حساب، وسنة 1830 تصميم <b>Babbage</b> اللي مخلصش.', 'سنة 1930 أول <b>analog</b> مع Bush، وسنة 1944 أول <b>digital</b> وهو Mark I.', 'سنة 1946 جهاز <b>ENIAC</b> بالصمامات، وسنة 1947 التعليمات <b>جوه الذاكرة</b>.', 'الأجيال بالترتيب: صمامات، وبعدها transistors، وبعدها دواير متكاملة، وبعدها chip.', 'كل جيل <b>أصغر وأسرع ومعتمد عليه أكتر</b>.', 'لحد <b>ألف دايرة</b> على chip واحدة، يعني دواير أكتر من زمان.'
          ] : [
            'First device: the <b>ten fingers</b>. Then the <b>abacus</b>, still used today.', 'Napier: multiplying and dividing. Briggs: logarithm tables. Newton and Leibnitz: calculus.', '1820: the first real calculating machine. 1830: <b>Babbage</b>\'s design, never finished.', '1930: first <b>analog</b> (Bush). 1944: first <b>digital</b>, Mark I (Aiken, IBM).', '1946: <b>ENIAC</b>, vacuum tubes. 1947: instructions <b>inside the memory</b> (von Neumann).', 'Generations: vacuum tubes, transistors, integrated circuits, the chip.', 'Each one is <b>smaller, faster and more dependable</b>.', 'As many as <b>1000 circuits</b> on one chip: more circuits than before.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You are not obsolete.', 'إنت لسه مش قديم.')}</${H1}>
            <${P}>${t('Fingers ready? Count your right answers.', 'صوابعك جاهزة؟ عدّ عليها إجاباتك الصح.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [7], t: Date.now() } }}>${t('Take the Lecture 7 quiz', 'حل كويز المحاضرة 7')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 7, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 7, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
