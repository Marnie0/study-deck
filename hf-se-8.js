// Head First chapter for Software Engineering Lecture 8 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Every fact comes from the lecture's notes (‡ = not written like this on the slides); analogies and scenes marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.se = H.chapters.se || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-se8')) {
    const s = document.createElement('style'); s.id = 'hf-css-se8';
    s.textContent = `
.hfb .hf-se8-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-se8-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-se8-tb > span.h{ font:800 13px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-se8-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-se8-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-se8-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-se8-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-se8-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-se8-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-se8-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-se8-two p{ line-height:1.55; }
.hfb .hf-se8-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:secn; }
.hfb .hf-se8-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.36; color:var(--ink); counter-increment:secn; }
.hfb .hf-se8-ol li::before{ content:counter(secn); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-se8-ol[dir="rtl"] li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-se8-ol[dir="rtl"] li::before{ left:auto; right:0; top:2px; }
.hfb .hf-se8-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:6px; background:var(--paper); }
.hfb .hf-se8-tabs{ display:flex; gap:4px; }
.hfb .hf-se8-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-se8-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-se8-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-se8-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-se8-scn{ margin:0; min-height:58px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-se8-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-se8-pick{ display:grid; gap:3px; }
.hfb .hf-se8-pick button{ font:600 13.5px/1.2 var(--body); min-height:30px; padding:3px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:left; }
.hfb .hf-se8-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-se8-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-se8-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:38px; } .hf-ar .hf-se8-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-se8-pre{ margin:0; font:600 13px/1.45 var(--mono); white-space:pre; color:var(--ink); background:var(--hf-grey); padding:7px 9px; border-radius:6px; overflow:hidden; text-align:left; direction:ltr; }
`;
    document.head.appendChild(s);
  }

  // a short game: read a scene, pick the right name; every answer explains itself
  function Game({ id, choices, scenes, ask }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {});
    const s = scenes[k], p = pick[k], right = scenes.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-se8-game hf-in">
      <div className="hf-se8-tabs" dir="ltr" role="group" aria-label="Scenes">${scenes.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Scene ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-se8-scn">${H.K.T(ar ? s.ar : s.en)}</p>
      <div className="hf-se8-pick" dir="ltr">${choices.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-se8-fb">${H.K.T(p == null ? ask[ar ? 1 : 0] : ar ? (p === s.a ? 'صح! ' : 'مش ده. بص على الأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w)}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % scenes.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>
        <button className="hf-btn" onClick=${() => { const n = {}; scenes.forEach((x, j) => { n[j] = x.a; }); setPick(n); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button>
        ${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / ${scenes.length}</bdi></span>`}</div></div>`;
  }

  // the page helpers: every text is a pair, English then Egyptian Arabic
  function tools(K, kit, N) {
    const { Box, Reveal, MCQ, T } = K, A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
    const lec = kit.course.lectures.find(l => l.n === N), arL = (window.AR && window.AR.se && window.AR.se.lectures && window.AR.se.lectures[N]) || {}, arQ = arL.quiz || [];
    const strip = s => String(s).replace(/<[^>]+>/g, '');
    const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
    const small = (en, ar) => html`<${K.P} small=${true}>${X(en, ar)}</${K.P}>`;
    const box = (kind, en, ar, title) => html`<${Box} kind=${kind} title=${title}>${small(en, ar)}</${Box}>`;
    const OL = ({ items, ltr }) => html`<ol className="hf-se8-ol hf-in" dir=${A && !ltr ? 'rtl' : 'ltr'}>${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
    return {
      A, t, X, small,
      pg: (sec, ...el) => ({ el: React.createElement(React.Fragment, null, ...el), sec }),
      h1: (en, ar) => html`<${K.H1}>${t(en, ar)}</${K.H1}>`, h2: (en, ar) => html`<${K.H2}>${t(en, ar)}</${K.H2}>`,
      p: (en, ar) => html`<${K.P}>${X(en, ar)}</${K.P}>`, def: (en, ar) => html`<${K.Def}>${X(en, ar)}</${K.Def}>`,
      hand: (en, ar, red) => html`<${K.Hand} red=${red}>${t(en, ar)}</${K.Hand}>`, grow: () => html`<${K.Grow} />`, gap: h => html`<${K.Gap} h=${h} />`,
      brain: (en, ar) => box('brain', en, ar), watch: (en, ar) => box('watch', en, ar), relax: (en, ar) => box('relax', en, ar), pencil: (title, en, ar) => box('pencil', en, ar, title),
      say: (who, en, ar, flip) => html`<${K.Talk} who=${who} flip=${!!flip}>${X(en, ar)}</${K.Talk}>`,
      ol: (en, ar) => html`<${OL} items=${A && ar ? ar : en} ltr=${!ar} />`, ul: (en, ar) => html`<${K.UL} items=${A ? ar : en} />`,
      tb: (cols, rows, o = {}) => html`<div className="hf-se8-tb hf-in" dir=${o.ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${!o.nohead && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(Array.isArray(c) ? t(c[0], c[1]) : c)}</span>`))}</div>`,
      two: (a, b) => html`<div className="hf-se8-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${X(a[1], a[2])}</p></div><div><b className="t">${T(b[0])}</b><p>${X(b[1], b[2])}</p></div></div>`,
      fig: (name, en, ar) => html`<${K.Fig} name=${name} head=${t(en, ar)} />`, pre: lines => html`<pre className="hf-se8-pre hf-in" dir="ltr">${lines.join('\n')}</pre>`,
      mq: (id, re) => html`<${Box} kind="exam">${ask(id, re, true)}</${Box}>`, pq: (id, re) => html`<${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${ask(id, re, false)}</${Box}>`,
      mq2: (a, ra, b, rb) => html`<${Box} kind="exam">${ask(a, ra, true)}<${K.Gap} h=${10} />${ask(b, rb, true)}</${Box}>`,
      // a written exam question: papers, the question, then a model answer to compare with (English, as in the exam)
      wq: (id, src, q, ans, hintAr) => html`<${Box} kind="exam"><div className="hf-mcq"><p className="src" dir="ltr">${src}</p><p className="q" dir="ltr">${T(q)}</p></div>
        <${Reveal} id=${id} label=${t('I wrote mine. Show a model answer', 'كتبت إجابتي. ورّيني إجابة نموذجية')}><${OL} items=${ans} ltr=${true} />${A && hintAr ? html`<${K.Gap} h=${5} />` : null}${A && hintAr ? html`<${K.P} small=${true}>${T(hintAr)}</${K.P}>` : null}</${Reveal}></${Box}>`,
      check: (id, q, en, ar) => html`<div><p className="hf-p small" dir="ltr"><b>${q}</b></p><${Reveal} id=${id}>${small(en, ar)}</${Reveal}></div>`,
      D: s => '<bdi dir="ltr">' + s + '</bdi>'
    };
  }

  H.chapters.se[8] = {
    title: 'Programming Practice', kicker: 'Chapter 8', run: 'programming practice',
    ar: { title: 'أسلوب البرمجة', kicker: 'الفصل 8', run: 'أسلوب البرمجة' },
    pages(K, kit) {
      const { A, t, small, pg, h1, h2, p, def, hand, grow, brain, watch, pencil, say, ol, ul, tb, two, fig, pre, mq, pq, wq, check } = tools(K, kit, 8);
      const { Gap, H1, Sort, Dumb, Bullets, Fireside, Chat, Go, P } = K;
      return [
        pg(t('Before we start', 'قبل ما نبدأ'),
          h2('One question first', 'سؤال واحد الأول'),
          small('You must write a payroll program. Do you write <b>"run the payroll"</b> first, or the small function that <b>adds one tax</b>?', 'مطلوب منك برنامج مرتبات. تكتب الأول <b>"شغّل المرتبات"</b>، ولا الدالة الصغيرة اللي <b>بتضيف ضريبة واحدة</b>؟'),
          brain('Choose one and keep your reason. Page 9 compares both answers.', 'اختار واحدة وافتكر السبب. صفحة 9 بتقارن الإجابتين.'),
          small('<b>The road:</b>', '<b>خريطة الفصل:</b>'),
          ol(['Top-down and bottom-up (the essay question)', 'Large systems and reuse', 'Information hiding: "need to know"', 'Style and names', 'Programming environments', 'Portability, and what works against it'],
            ['الـ top-down والـ bottom-up (سؤال المقال)', 'الأنظمة الكبيرة والـ reuse', 'الـ information hiding ومبدأ الـ need to know', 'الـ style والأسماء', 'بيئات البرمجة', 'الـ portability واللي بيعطلها']),
          grow(), hand('"Ours" = our example. ‡ = not on the slides, or the slide has an error.', 'كلمة "من عندنا" يعني مثال بتاعنا، وعلامة ‡ يعني مش في السلايدز أو السلايد فيها غلطة.')),

        pg(t('What programming depends on', 'البرمجة معتمدة على إيه'),
          html`<div className="hf-open hf-in"><div className="hf-chap"><span className="n">8</span><span className="t">${A ? html`الفصل 8<br/>أسلوب البرمجة` : html`Chapter eight<br/>Programming practice`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('It Works. Can Anyone Read It?', 'شغال. بس حد يعرف يقراه؟')}</${H1}></div>`,
          say('dev', 'My program works on my laptop. I am finished!', 'البرنامج شغال على اللابتوب بتاعي. خلصت!'),
          say('mgr', 'Good. Tomorrow another team changes it, and next year it moves to <b>another machine</b>.', 'جميل. بكرة فريق تاني هيعدله، والسنة الجاية هيتنقل على <b>جهاز تاني</b>.', true),
          small('This lecture is Chapter 6 of the <b>older slides</b>. The newest set does not contain it, but the older papers take questions from it <b>word for word</b>.', 'المحاضرة دي من Chapter 6 في <b>السلايدز الأقدم</b>. مش موجودة في الجديدة، بس الامتحانات القديمة بتاخد منها <b>بالنص</b>.'),
          grow(), hand('So learn the exact words here.', 'عشان كده احفظ الكلمات نفسها هنا.')),

        pg(null,
          h1('Three things you need', 'تلات حاجات محتاجهم'),
          small('<b>Programming depends on:</b>', '<b>البرمجة معتمدة على:</b>'),
          ol(['<b>Individual skill</b>', '<b>Attention to detail</b>', '<b>Knowledge of how to use the available tools in the best way</b>'], ['<b>مهارة الشخص</b> نفسه (individual skill)', '<b>الاهتمام بالتفاصيل</b> (attention to detail)', '<b>معرفة استخدام الأدوات المتاحة</b> بأحسن طريقة']),
          small('<b>And the programmer must:</b>', '<b>والمبرمج لازم:</b>'),
          ul(['<b>understand the computer system</b>;', 'know <b>some theory of programming</b>;', '<b>practice programming</b>.'], ['<b>يفهم نظام الكمبيوتر</b>.', 'يعرف <b>شوية نظري في البرمجة</b>.', '<b>يتمرن</b> ويبرمج بإيده.']),
          small('Programming is <b>practical</b>: it can only be learned by <b>experience</b>. The experience of others can be distilled into <b>guidelines</b> that help you avoid some pitfalls.', 'البرمجة <b>حاجة عملية</b> ومش بتتعلم غير <b>بالخبرة</b>. وخبرة غيرك بتتلخص في <b>guidelines</b> تبعدك عن الأخطاء المشهورة.'),
          grow(), hand('This chapter is a set of such guidelines.', 'والفصل ده مجموعة من الـ guidelines دي.')),

        pg(t('Top-down and bottom-up', 'الـ top-down والـ bottom-up'),
          h1('Start from the roof', 'ابدأ من السقف'),
          def('<b>Top-down development</b> requires that the program structure be <b>hierarchical</b>. The <b>lowest level</b> in the system hierarchy is implemented using <b>basic programming language facilities</b>.', 'الـ <b>top-down development</b> لازم فيه شكل البرنامج يبقى <b>hierarchical</b> (هرمي). و<b>أقل مستوى</b> في الهرم بيتكتب بـ <b>أدوات اللغة الأساسية</b>.'),
          small('Our payroll, top-down:', 'برنامج المرتبات بتاعنا بالـ top-down:'),
          pre(['void runPayroll() {', '  readEmployees();  // later', '  computePay();     // later', '  printSlips();     // later', '}']),
          small('Then you write each of the three, and go down until only plain statements are left.', 'وبعدها تكتب كل واحدة من التلاتة، وتفضل نازل لحد ما يبقى فاضل جمل عادية بس.'),
          grow(), hand('The exam wants one word: hierarchical.', 'الامتحان عايز كلمة واحدة: hierarchical.')),
        pg(null, mq('q-hier', /program structure to be$/)),
        pg(null, mq('q-hiertf', /structure to be hierarchical/), grow(),
          pq('q-low', /how is the lowest level/)),

        pg(null,
          h1('Or from the ground', 'أو من الأرض'),
          def('<b>Bottom-up development</b> is the <b>converse</b> of this process. Implementation starts with the <b>lower levels</b>, and the system is built up until, finally, the <b>highest design level</b> is implemented.', 'الـ <b>bottom-up development</b> هو <b>العكس</b>. بنبدأ بـ <b>المستويات اللي تحت</b> ونبني لفوق، لحد ما في الآخر ننفذ <b>أعلى مستوى في التصميم</b>.'),
          ol(['The programmer creates <b>basic building blocks</b>.', 'Uses them to build <b>more complex blocks</b>.', 'These are the building blocks for the <b>higher levels</b> of the system.'], ['المبرمج بيعمل <b>building blocks أساسية</b>.', 'بيركب منها <b>blocks أكبر</b>.', 'والأكبر دي بتبقى الـ blocks بتاعة <b>المستويات الأعلى</b>.']),
          small('Payroll again (ours): first "add tax", "read one line", "format a number". Join them until "run payroll" exists.', 'المرتبات تاني (من عندنا): الأول ضيف ضريبة، واقرا سطر، ونسق رقم. وتجمعهم لحد ما يبقى عندك البرنامج كله.'),
          grow(), hand('From small blocks to the whole.', 'من المكعبات الصغيرة للبرنامج كله.')),
        pg(null, fig('se-8-build', 'Watch the payroll grow', 'اتفرج على البرنامج بيتبني')),
        pg(null,
          h2('Side by side', 'جنب بعض'),
          tb('82px 1fr 1fr', [['', 'Top-down', 'Bottom-up'], [['Starts with', 'بيبدأ بـ'], ['the highest level', 'أعلى مستوى'], ['the lower levels', 'المستويات اللي تحت']], [['Ends with', 'بيخلص بـ'], ['the lowest level, in basic language facilities', 'أقل مستوى بأدوات اللغة الأساسية'], ['the highest design level', 'أعلى مستوى في التصميم']], [['Structure', 'شكل البرنامج'], ['must be <b>hierarchical</b>', 'لازم <b>hierarchical</b>'], ['blocks inside bigger blocks', 'مكعبات جوه مكعبات أكبر']], [['System seen as', 'السيستم في عينه'], ['<b>one entity</b>', '<b>كيان واحد</b>'], ['a <b>collection of parts</b>', '<b>شوية أجزاء</b>']], [['Result', 'النتيجة'], ['more <b>readable</b>, more <b>reliable</b>', '<b>أسهل قراءة وأوثق</b>'], ['<b>local optimizations</b> at the expense of system quality', '<b>تحسينات محلية</b> على حساب جودة السيستم']], [['Best for', 'أنسب لـ'], ['small hierarchical programs', 'البرامج الصغيرة الهرمية'], ['service components used by others', 'الـ service components اللي غيرها بيستخدمها']]])),
        pg(null,
          h2('Which one is better?', 'مين الأحسن؟'),
          small('Top-down <b>may be the superior methodology</b>: its programs are <b>more readable and more reliable</b> than those implemented using bottom-up techniques.', 'الـ top-down <b>ممكن تكون الأحسن</b>، لأن برامجها <b>أسهل في القراءة وأوثق</b> من برامج الـ bottom-up.'),
          small('Bottom-up tends to result in <b>local optimizations at the expense of system quality</b>. Why? The programmer is <b>never given the opportunity to view the system as an entity</b>.', 'الـ bottom-up بتميل لـ <b>تحسين كل جزء لوحده على حساب جودة السيستم</b>. ليه؟ لأن المبرمج <b>عمره ما بيشوف السيستم ككيان واحد</b>.'),
          def('For <b>small programs, which are hierarchical</b>, a top-down approach almost certainly results in the <b>most elegant, modifiable and reliable</b> programs.', 'في <b>البرامج الصغيرة الهرمية</b> شبه أكيد إن الـ top-down بيطلع <b>أشيك برامج وأسهلها في التعديل وأوثقها</b>.'),
          grow(), hand('Elegant, modifiable, reliable: learn the three.', 'احفظ التلاتة: elegant و modifiable و reliable.')),
        pg(null,
          html`<${Fireside} sub=${t('Tonight: Top-Down and Bottom-Up', 'الليلة: الـ Top-Down والـ Bottom-Up')} />`,
          html`<${Chat} names=${['Top-Down', 'Bottom-Up']} lines=${A ? [[0, 'أنا بشوف <b>السيستم كله</b> من أول يوم.'], [1, 'بتشوف أسماء! الـ functions بتاعتك <b>لسه ماتكتبتش</b>.'], [0, 'وإنت عندك أحسن دالة ضريبة في الدنيا، ومش عارف البرنامج عايز إيه.'], [1, 'بس الـ blocks بتاعتي <b>أي حد يستخدمها</b>.'], [0, 'عندك حق. في السيستم الكبير بيعملوا <b>الخدمات قبلي أو معايا</b>.'], [1, 'يعني محتاجينا <b>إحنا الاتنين</b>.']] : [[0, 'I see the <b>whole system</b> from day one.'], [1, 'You see names! Your functions are <b>not written yet</b>.'], [0, 'And you have the best tax function in the world, but no idea what the program needs.'], [1, 'Still, <b>others can use</b> my blocks.'], [0, 'True. In large systems the <b>services</b> are written before me or beside me.'], [1, 'So they need <b>both of us</b>.']]} />`,
          grow(), small('The scene is ours; the arguments are the lecture\'s.', 'المشهد من عندنا، والكلام كلام المحاضرة.')),
        pg(null, pencil(t('Up or down?', 'من فوق ولا من تحت؟'), 'Our scenes. T = top-down, B = bottom-up.', 'مواقف من عندنا. T للـ top-down و B للـ bottom-up.'),
          html`<${Sort} id="s-dir" bins=${[['T', 'Top-down'], ['B', 'Bottom-up']]} items=${[[t('The first thing written is the main menu; its choices are empty', 'أول حاجة اتكتبت القايمة الرئيسية، واختياراتها فاضية'), 0], [t('The first thing written is a function that reads a date', 'أول حاجة اتكتبت function بتقرا تاريخ'), 1], [t('Every part is fast, but the parts do not fit well together', 'كل جزء سريع لوحده، بس الأجزاء مش راكبة على بعض'), 1], [t('The structure must be hierarchical', 'الشكل لازم يبقى هرمي'), 0]]} />`),

        pg(t('Large systems and reuse', 'الأنظمة الكبيرة والـ reuse'),
          h1('When the program is huge', 'لما البرنامج يبقى ضخم'),
          def('In practice, <b>neither</b> a strict top-down <b>nor</b> a strict bottom-up approach is appropriate for <b>large system construction</b>.', 'عمليًا، <b>لا</b> الـ top-down الصارم <b>ولا</b> الـ bottom-up الصارم مناسب <b>للأنظمة الكبيرة</b>.'),
          ol(['<b>Factor out</b> of the system those components that <b>provide services to other components</b>. This leaves a structure that is <b>approximately hierarchical</b>.', 'Implement that structure in a <b>top-down way</b>, with the <b>service components implemented in advance or in parallel</b> with other development work.'],
            ['<b>طلّع بره</b> (factor out) الـ components اللي <b>بتقدم خدمات لغيرها</b>. اللي يفضل يبقى <b>تقريبًا هرمي</b>.', 'نفّذ اللي فضل <b>top-down</b>، والـ <b>service components تتعمل قبله أو بالتوازي</b> مع باقي الشغل.']),
          brain('In a university system: is "login" a service component, or a level of the hierarchy?', 'في سيستم جامعة: الـ login تبقى service component ولا مستوى في الهرم؟'),
          grow(), hand('The next page shows it.', 'الصفحة الجاية هتوريك.')),
        pg(null, fig('se-8-big', 'Take the services out', 'طلّع الخدمات بره')),
        pg(null,
          h2('Tomorrow: connect, do not rewrite', 'بكرة: وصّل، ماتكتبش من جديد'),
          small('In future, software development will involve much more <b>component reuse</b>. So the main emphasis in programming will be on <b>component interconnections</b> rather than on program development.', 'في المستقبل هيبقى فيه <b>component reuse</b> أكتر بكتير. فالتركيز الأساسي هيبقى على <b>توصيل الـ components ببعض</b> (interconnections) أكتر من كتابة البرامج.'),
          pq('q-large', /strict top-down approach alone/)),
        pg(null, wq('w-meth', 'Finals 2023/24 (first term), 2024/25; Revision sheet', 'Describe (Specify) Programming Methodology. <i>(5 marks)</i>', ['<b>Top-down:</b> the program structure must be hierarchical. Start at the highest level; the lowest level is implemented using basic programming language facilities.', '<b>Bottom-up:</b> the converse. Start with basic building blocks, then more complex blocks, up to the highest design level.', '<b>Comparison:</b> top-down programs are more readable and more reliable. Bottom-up gives local optimizations at the expense of system quality.', '<b>Small hierarchical programs:</b> top-down is the most elegant, modifiable and reliable.', '<b>Large systems:</b> neither strict approach. Factor out the service components, do the rest top-down.'])),

        pg(t('Information hiding', 'الـ information hiding'),
          h1('Need to know', 'على قد ما تحتاج'),
          say('proc', 'I only compute the pay. Why can I see the exam marks?', 'أنا بحسب المرتب بس. شايف درجات الامتحان ليه؟'),
          def('The principle of <b>"need to know"</b> should be adopted in programming to <b>control access to system data by program units</b>.', 'مبدأ الـ <b>"need to know"</b> بنستخدمه في البرمجة عشان <b>نتحكم في وصول الـ program units لبيانات السيستم</b>.'),
          ul(['Each program unit is allowed access <b>only to the program objects that are required to implement that unit\'s function</b>.', 'Access to other objects should be denied by using the programming language to <b>conceal the existence</b> of those objects. <b>This is called information hiding.</b>'],
            ['كل وحدة تشوف بس <b>الـ objects اللي محتاجاها عشان تعمل وظيفتها</b>.', 'باقي الـ objects <b>بنخبي وجودها</b> عن طريق اللغة نفسها. <b>وده اسمه information hiding.</b>']),
          grow(), small('The slide prints "need to known", and words are missing in its last sentence. "Should be denied" is the meaning ‡.', 'السلايد كاتبة <b>known</b> بدل know، وآخر جملة فيها ناقصة كلام. والمعنى إن الوصول ممنوع ‡.')),
        pg(null, mq('q-ntk', /The principle of .need to know/), grow(),
          watch('<b>Encapsulation</b> is close: data and operations in one unit. But the slide\'s name for "need to know" is <b>information hiding</b>.', 'الـ <b>encapsulation</b> قريبة: البيانات والعمليات في وحدة واحدة. بس اسم مبدأ الـ need to know في السلايد هو <b>information hiding</b>.')),
        pg(null,
          h2('In Java: one word does it ‡', 'في الـ Java: كلمة واحدة تكفي ‡'),
          pre(['class Account {', '  private int cents;', '  void pay(double p) {', '    cents += (int)', '      Math.round(p * 100);', '  }', '  double balance() {', '    return cents / 100.0;', '  }', '}', '// in main:', 'Account x = new Account();', 'x.pay(5);  x.pay(2.5);', 'System.out.println(x.balance());']),
          small('It prints <b>7.5</b>. <code>cents</code> is <code>private</code>, so no other class can touch it.', 'بيطبع <b>7.5</b>. والـ <code>cents</code> معمولة <code>private</code>، فمفيش class تاني يقدر يلمسها.'),
          grow(), hand('Main uses the account. It never sees the cents.', 'الـ main بتستخدم الحساب من غير ما تشوف اللي جواه.')),
        pg(null, fig('se-8-hide', 'The same story, hidden and open', 'نفس القصة: متخبية ومفتوحة')),
        pg(null,
          h2('Three advantages', 'تلات مميزات'),
          small('The advantage of hiding unnecessary information is that:', 'ميزة إننا نخبي المعلومات اللي مش محتاجينها:'),
          ol(['<b>Hidden information will not be corrupted.</b>', '<b>Programs are more secure, and may provide data independence.</b>', '<b>Data representation may be changed without changing the program units which make use of that data.</b>'],
            ['<b>المعلومة المتخبية مش هتخرب</b> (corrupted).', '<b>البرامج أكتر أمانًا، وممكن توفر data independence</b>.', '<b>نقدر نغير طريقة تمثيل البيانات من غير ما نغير الوحدات</b> اللي بتستخدمها.']),
          small('<b>And without such a language?</b> A <b>much more disciplined approach</b> to programming is necessary if information hiding constructs are to be <b>simulated</b>, as in <b>FORTRAN and Pascal</b>.', '<b>طب لو اللغة مفيهاش أدوات إخفاء؟</b> زي <b>FORTRAN و Pascal</b>: المبرمج لازم يبقى <b>منضبط أكتر بكتير</b> عشان <b>يقلد</b> الإخفاء بنفسه.'),
          grow(), watch('"Programs run faster" is <b>not</b> one of the three.', 'سرعة التشغيل <b>مش</b> واحدة من التلاتة.')),
        pg(null, wq('w-ih', 'Revision sheet', 'What is information hiding? What is the advantage of hiding unnecessary information?', ['<b>Principle:</b> "need to know" is adopted in programming to control access to system data by program units.', '<b>Meaning:</b> each unit may access only the program objects required to implement its function. The language conceals the existence of the others.', '<b>Advantage 1:</b> hidden information will not be corrupted.', '<b>Advantage 2:</b> programs are more secure, and may provide data independence.', '<b>Advantage 3:</b> data representation may be changed without changing the program units which use that data.'], 'السؤال ده سؤالين في الـ revision sheet، وجمعناهم هنا.')),
        pg(t('Programming style', 'الـ programming style'),
          h1('Style is not decoration', 'الـ style مش زينة'),
          def('Program readability does <b>not just depend on language facilities</b>. The <b>style</b> in which a program is written <b>determines its readability</b>.', 'سهولة قراءة البرنامج <b>مش متوقفة على اللغة بس</b>. الـ <b>style</b> اللي اتكتب بيه هو اللي <b>بيحددها</b>.'),
          ul(['Creating a readable and reliable program is a <b>creative process</b>. It is <b>impossible to lay down rigid rules</b>, but <b>guidelines</b> can be established which improve readability.', '<b>Recognize and avoid error-prone language facilities</b>, and use facilities that allow <b>compile-time and run-time checks</b>: this increases <b>reliability</b> ‡.', 'With the guidelines you can write readable programs <b>in any programming language</b>.'],
            ['كتابة برنامج مقروء وموثوق <b>عملية إبداعية</b>. <b>مستحيل نحط قواعد جامدة</b>، بس فيه <b>guidelines</b> بتحسن القراءة.', '<b>اعرف أدوات اللغة اللي بتجيب أخطاء وابعد عنها</b>، واستخدم اللي بيسمح بالـ <b>checks وقت الـ compile والـ run</b>. كده الـ <b>reliability</b> بتزيد ‡.', 'لو مشيت على الـ guidelines هتكتب برامج مفهومة <b>بأي لغة برمجة</b>.']),
          grow(), small('‡ The slide joins the two ideas of the second point in one unclear sentence.', 'علامة ‡ على النقطة التانية، لأن السلايد كاتبة الفكرتين في جملة واحدة مش واضحة.')),
        pg(null, pq('q-read', /What determines the readability/), grow(), pq('q-rigid', /Rigid rules can be laid down/)),
        pg(t('Program names', 'أسماء البرنامج'),
          h1('What does n mean?', 'هو n ده إيه؟'),
          pre(['n = h * r;']),
          p('Correct, short, and nobody understands it.', 'سطر صح وقصير، ومحدش فاهمه.'),
          small('The <b>constants, variables, procedures, functions and types</b> of a program model <b>real-world entities</b>.', 'الـ <b>constants والـ variables والـ procedures والـ functions والـ types</b> في البرنامج بتمثل <b>حاجات من الواقع</b>.'),
          def('Their names should be <b>closely related to</b> or, if practical, <b>identical to</b> the names of the real-world entities which are modeled.', 'الاسم لازم يبقى <b>قريب جدًا</b> من اسم الحاجة الحقيقية، ولو ينفع يبقى <b>هو نفسه</b>.'),
          small('Poor programmers frequently choose names that are <b>short and therefore easy to type</b>. This often results in programs that are <b>almost incomprehensible</b>.', 'المبرمج الضعيف بيختار أسماء <b>قصيرة عشان سهلة في الكتابة</b>. والنتيجة برنامج <b>شبه مستحيل يتفهم</b>.'),
          grow(), hand('Written once, read many times (ours).', 'بيتكتب مرة ويتقري مرات (من عندنا).')),
        pg(null, fig('se-8-names', 'Give them real names', 'اديهم أسماء حقيقية')),

        pg(t('Programming environments', 'بيئات البرمجة'),
          h1('The workshop around you', 'الورشة اللي حواليك'),
          small('There are different <b>classes</b> of programming environment, such as:', 'فيه <b>أنواع</b> من بيئات البرمجة، زي:'),
          ul(['<b>language-oriented environments</b>', '<b>teaching environments</b>'], ['بيئات مبنية حوالين لغة: <b>language-oriented environments</b>', 'بيئات للتعليم: <b>teaching environments</b>']),
          small('The environment required to support the development of <b>large software systems</b> is sometimes called a <b>software engineering environment</b>.', 'أما البيئة اللي بتدعم تطوير <b>الأنظمة الكبيرة</b> فساعات اسمها <b>software engineering environment</b>.'),
          def('It provides a <b>consistent environment and a set of tools</b> to support <b>all stages of the software life cycle</b>, from <b>requirements definition to maintenance</b> and <b>software management</b>.', 'بتقدم <b>جو عمل متناسق ومجموعة أدوات</b> لـ <b>كل مراحل الـ software life cycle</b>، من <b>تعريف المتطلبات لحد الـ maintenance</b> ومعاهم <b>إدارة المشروع</b>.'),
          grow(), hand('The key words: ALL stages.', 'الكلمة المهمة: كل المراحل.')),
        pg(null,
          h2('Seven facilities', 'سبع إمكانيات'),
          ol(['<b>Communications software</b> linking the <b>development computer</b> to the <b>target machine</b>.', '<b>Target machine simulators</b>: valuable when <b>microprocessor software</b> is developed.', '<b>Testing and debugging tools</b>: test drivers, dynamic and static program analysis, test output analysis.', '<b>Test processing tools.</b>', '<b>Requirement specification and analysis tools.</b>', '<b>A computer-aided design system</b> for the more <b>clerical aspects</b> of software design.', '<b>Project management tools</b>: estimates of <b>time</b> and <b>cost</b>, and reports on the project <b>status at any time</b>.'],
            ['برامج اتصال (<b>communications software</b>) بتوصل <b>جهاز التطوير بالـ target machine</b>.', 'الـ <b>target machine simulators</b>، مهمة مع <b>software الـ microprocessor</b>.', 'أدوات الـ <b>testing والـ debugging</b>: الـ test drivers وتحليل البرنامج dynamic و static وتحليل الناتج.', 'أدوات الـ <b>test processing</b>.', 'أدوات <b>كتابة المتطلبات وتحليلها</b>.', 'نظام <b>computer-aided design</b> لـ <b>الشغل الكتابي</b> في التصميم.', 'أدوات <b>إدارة المشروع</b>: تقدير <b>الوقت والتكلفة</b> وتقارير عن <b>الحالة في أي لحظة</b>.']),
          grow(), small('<b>Target machine</b> = the computer on which the software is to execute.', 'الـ <b>target machine</b> هو الجهاز اللي البرنامج هيشتغل عليه.')),
        pg(null, fig('se-8-env', 'Software for a washing machine (ours)', 'برنامج لغسالة (من عندنا)')),
        pg(null, pencil(t('Which facility helps?', 'أنهي إمكانية تنفع؟'), 'Our scenes.', 'مواقف من عندنا.'),
          html`<${Game} id="g-fac" ask=${['Pick the facility.', 'اختار الإمكانية.']} choices=${['Communications software', 'Target machine simulator', 'Testing and debugging tools', 'Computer-aided design system', 'Project management tools']} scenes=${[
            { a: 1, en: 'The new chip arrives next month. We want to run our code today.', ar: 'الـ chip الجديدة هتوصل الشهر الجاي، وعايزين نشغل الكود النهاردة.', w: 'the target machine is imitated on our computer.', wa: 'بنقلد الـ target machine على جهازنا.' },
            { a: 4, en: 'The manager asks: how far are we, and what will it cost?', ar: 'المدير بيسأل: وصلنا لفين؟ وهيتكلف كام؟', w: 'time, cost and status reports.', wa: 'الوقت والتكلفة وتقارير الحالة.' },
            { a: 0, en: 'The program is ready on the laptop. It must get to the washing machine.', ar: 'البرنامج جاهز على اللابتوب، ولازم يوصل للغسالة.', w: 'it links the development computer to the target machine.', wa: 'بتوصل جهاز التطوير بالـ target machine.' },
            { a: 3, en: 'Drawing the design diagrams again after each change takes hours.', ar: 'إعادة رسم الـ diagrams بعد كل تعديل بتاخد ساعات.', w: 'it supports the clerical side of design.', wa: 'بيشيل الشغل الكتابي في التصميم.' },
            { a: 2, en: 'A static analysis program reads our code.', ar: 'برنامج static analysis بيقرا الكود بتاعنا.', w: 'dynamic and static program analysis belong here.', wa: 'التحليل الـ dynamic والـ static تبع المجموعة دي.' }]} />`),
        pg(null, wq('w-env', 'Revision sheet', 'What facilities might a programming environment provide?', ['Communications software linking the development computer to the target machine.', 'Target machine simulators (microprocessor software).', 'Testing and debugging tools: test drivers, dynamic and static program analysis, test output analysis.', 'Test processing tools.', 'Requirement specification and analysis tools.', 'A computer-aided design system: clerical aspects of software design.', 'Project management tools: time and cost estimates, status reports at any time.'], 'اكتبهم سبعة، ومع كل واحدة كلمتين شرح.')),
        pg(t('Program portability', 'الـ program portability'),
          h1('One program, many machines', 'برنامج واحد وأجهزة كتير'),
          def('<b>Program portability:</b> programs should be written so that they may be implemented under <b>more than one computer / operating system configuration</b>.', 'الـ <b>program portability</b>: نكتب البرامج بحيث تشتغل على <b>أكتر من جهاز أو نظام تشغيل</b> (configuration).'),
          say('cust', 'I would buy it, but my office uses another system.', 'كنت هشتريه، بس المكتب عندي على نظام تاني.'),
          small('The more machines on which a system is implemented, the <b>greater the potential market</b> for it.', 'كل ما الأجهزة اللي السيستم بيشتغل عليها زادت، <b>السوق بتاعه بيكبر</b>.'),
          def('<b>The practice:</b> <b>reduce and isolate</b> the machine- and operating-system-dependent code in a program.', '<b>الفكرة في الشغل</b>: <b>نقلل ونعزل</b> (reduce and isolate) الكود المعتمد على الجهاز ونظام التشغيل.'),
          grow(), hand('Reduce it. Isolate the rest.', 'قلله، واعزل اللي يفضل.')),
        pg(null, mq('q-port', /implemented under more than one computer/)),
        pg(null,
          h2('Three techniques', 'تلات طرق'),
          small('Techniques for achieving portability:', 'الطرق اللي توصلنا للـ portability:'),
          ol(['<b>Emulating</b> one machine on another using <b>micro code</b>.', '<b>Compiling</b> a program into some <b>abstract machine language</b>, then implementing that abstract machine on a variety of computers.', 'Using <b>preprocessors</b> to translate from one <b>dialect</b> of a programming language to another.'],
            ['نعمل <b>emulation</b> لجهاز على جهاز تاني باستخدام <b>micro code</b>.', 'نعمل <b>compile</b> للبرنامج للغة <b>abstract machine</b>، وبعدها ننفذ الـ machine دي على أجهزة مختلفة.', 'نستخدم <b>preprocessors</b> تترجم من <b>dialect</b> للغة لـ dialect تاني.']),
          small('You already know number 2: <b>Java bytecode and the JVM</b> work this way ‡.', 'الطريقة التانية إنت عارفها: الـ <b>Java bytecode والـ JVM</b> شغالين كده ‡.'),
          grow(), hand('Emulate, abstract machine, preprocess.', 'التلاتة: emulate و abstract machine و preprocess.')),
        pg(null, fig('se-8-port', 'Each technique, step by step', 'كل طريقة خطوة خطوة')),

        pg(t('Rules for portable programs', 'قواعد البرنامج الـ portable'),
          h1('Pack light', 'سافر خفيف'),
          ul(['<b>Documentation is ported along with the program.</b> This is known as <b>portability of documentation</b>.', 'The program should <b>not rely on the existence of external agencies</b> to supply required functions: it should be <b>self-contained</b>.', 'If <b>non-standard "extensions"</b> are used in the initial coding, the work of implementing the program on more than a single system is <b>significantly increased</b>.'],
            ['<b>الـ documentation تتنقل مع البرنامج</b>، وده اسمه <b>portability of documentation</b>.', 'البرنامج <b>ميعتمدش على حاجات من بره</b> تعمله وظايفه، يعني يبقى <b>self-contained</b>.', 'لو استخدمت <b>extensions مش standard</b> في أول كتابة، شغل نقل البرنامج لأكتر من نظام <b>بيزيد جدًا</b>.']),
          watch('Extensions save an hour today and cost days when you move ‡.', 'الـ extensions بتوفر ساعة النهاردة وبتاخد منك أيام ساعة النقل ‡.'),
          grow(), hand('Standard code travels. Extensions stay at home.', 'الكود الـ standard بيسافر، والـ extensions بتقعد في البيت.')),
        pg(null,
          h2('What you cannot avoid', 'اللي مفيش منه مهرب'),
          def('It is <b>virtually impossible</b> to construct a program of any size <b>without some machine dependencies</b>.', '<b>شبه مستحيل</b> تعمل برنامج ليه حجم <b>من غير أي اعتماد على الجهاز</b>.'),
          tb('1fr 1.2fr', [[['What', 'الحاجة'], ['Depends on', 'معتمدة على']], [['Precision of numbers', 'دقة الأرقام'], ['the machine <b>word size</b>', '<b>الـ word size</b> بتاع الجهاز']], [['Access to backing store files', 'الوصول لملفات الـ backing store'], ['the <b>primitives of the operating system</b>', '<b>الـ primitives بتاعة نظام التشغيل</b>']], [['Character set', 'الـ character set'], ['may <b>not be identical</b> on different machines', 'ممكن <b>متبقاش واحدة</b> على كل الأجهزة']]]),
          small('With a <b>standard high-level language</b>, portability problems fall into <b>two classes</b>:', 'مع لغة <b>high-level قياسية</b> المشاكل <b>نوعين</b>:'),
          ol(['problems influenced by the <b>machine architecture</b>', 'problems caused by <b>operating system dependencies</b>'], ['مشاكل من <b>الـ machine architecture</b>', 'مشاكل من <b>الـ operating system</b>'])),
        pg(null,
          h2('Two lists to learn', 'قايمتين للحفظ'),
          two([t('Machine architecture', 'الـ machine architecture'), '(1) <b>word lengths</b><br/>(2) <b>character sets</b><br/>(3) techniques for <b>representing integer and real numbers</b>', 'الأولى: <b>طول الـ word</b><br/>التانية: <b>الـ character set</b><br/>التالتة: <b>تمثيل الأرقام</b> الـ integer والـ real'],
            [t('Operating system', 'الـ operating system'), '(1) <b>libraries</b><br/>(2) <b>files</b><br/>(3) <b>input/output</b><br/>(4) <b>job control</b>', 'الأولى: <b>libraries</b><br/>التانية: <b>files</b><br/>التالتة: <b>input/output</b><br/>الرابعة: <b>job control</b>']),
          html`<${Sort} id="s-dep" bins=${[['M', 'Machine architecture'], ['O', 'Operating system']]} items=${[[t('Files are opened in another way', 'الملفات بتتفتح بطريقة تانية'), 1], [t('Characters have other codes', 'الحروف ليها أكواد مختلفة'), 0], [t('An integer has 16 bits, not 32', 'الـ integer بقى 16 bit مش 32'), 0], [t('The job control commands differ', 'أوامر الـ job control مختلفة'), 1]]} />`),
        pg(null,
          h2('The hidden one: word length', 'الاعتماد المستخبي: طول الـ word'),
          small('It is <b>extremely difficult</b> to program so that <b>implicit dependencies on machine word length</b> are avoided.', '<b>صعب جدًا</b> تبرمج من غير أي <b>اعتماد خفي على طول الـ word</b>.'),
          tb('1fr 1.4fr', [['Bits', 'Largest signed integer ‡'], ['16', '32767'], ['32', '2147483647']], { ltr: true }),
          small('Nobody writes "16" in the program. But a counter that works on one machine can <b>overflow</b> on another ‡.', 'محدش بيكتب رقم 16 في البرنامج. بس العداد اللي شغال على جهاز ممكن يعمل <b>overflow</b> على جهاز تاني ‡.'),
          brain('A shop counts its sales in one integer: 40,000 this year. On which of the two machines is the count right?', 'محل بيعد مبيعاته في integer واحد: 40,000 السنة دي. على أنهي جهاز من الاتنين العدد هيطلع صح؟'),
          grow(), hand('Try it on the next page.', 'جربها في الصفحة الجاية.')),
        pg(null, fig('se-8-word', 'Count past 32767', 'عدّي رقم 32767')),
        pg(t('Libraries', 'الـ libraries'),
          h1('Borrowed code', 'كود مستلف'),
          small('A widely used operating system facility: <b>subroutines</b> available to all users for inclusion in their programs. Libraries fall into <b>two classes</b>:', 'من أشهر خدمات نظام التشغيل: <b>subroutines</b> متاحة لكل المستخدمين يحطوها في برامجهم. والـ libraries <b>نوعين</b>:'),
          two(['Standardized libraries', 'Routines associated with a <b>particular application</b>.', 'فيها routines تبع <b>تطبيق معين</b>.'], ['Installation library', 'Routines <b>submitted by users at a particular installation</b>.', 'فيها routines <b>بعتها المستخدمين في مكان معين</b>.']),
          small('<b>Re-use of existing software</b> should be encouraged whenever possible: it reduces the amount of code that must be <b>written, tested and documented</b>.', 'شجع <b>الـ re-use</b> كل ما تقدر، لأنه بيقلل الكود اللي <b>هيتكتب ويتعمله test ويتوثق</b>.'),
          watch('There is a <b>trade-off</b>: the <b>productivity advantage</b> of libraries against the <b>dependence on the external environment</b>.', 'فيه <b>مقايضة</b> (trade-off): <b>بتنجز أسرع</b> بالـ libraries، وفي المقابل <b>بتعتمد على البيئة اللي بره</b>.')),

        pg(t('Files', 'الملفات'),
          h1('Every system has its own files', 'كل نظام وملفاته'),
          small('A principal function of an operating system is to provide file system <b>primitive operations</b> which allow the user to:', 'من أهم وظايف نظام التشغيل إنه يقدم <b>primitive operations</b> للملفات، بتخليك:'),
          tb('1fr 1fr 1fr', [[['<b>name</b>', '<b>تسمي</b> (name)'], ['<b>create</b>', '<b>تعمل</b> (create)'], ['<b>access</b>', '<b>توصل</b> (access)']], [['<b>delete</b>', '<b>تمسح</b> (delete)'], ['<b>protect</b>', '<b>تحمي</b> (protect)'], ['<b>share</b>', '<b>تشارك</b> (share)']]], { nohead: true }),
          p('Each operating system provides them in a <b>different way</b>.', 'وكل نظام بيقدمهم <b>بطريقة مختلفة</b>.'),
          brain('Think of Windows and Linux. What is different about their file names and paths?', 'فكر في Windows و Linux. إيه الفرق في أسماء الملفات والـ paths؟'),
          check('r-path', 'One difference ‡', '<code>C:\\data\\a.txt</code> and <code>/home/data/a.txt</code>. Linux also separates <code>A.txt</code> from <code>a.txt</code> ‡.', 'الـ path في Windows بيبدأ بحرف الـ drive زي <code>C:\\data\\a.txt</code>، وفي Linux زي <code>/home/data/a.txt</code>. وكمان Linux بيفرق بين الحرف الكبير والصغير ‡.')),
        pg(null,
          h2('Seven file problems', 'سبع مشاكل في الملفات'),
          ol(['The <b>convention for naming</b> files may differ.', 'The file system <b>structure</b> may differ.', 'Different schemes are used for <b>protecting</b> files.', 'Some systems <b>classify</b> files (data, binary, etc.); others consider all files to be <b>files of characters</b>.', 'Most systems restrict the user to a <b>maximum number of files in use at any time</b>.', 'Different <b>file structuring mechanisms</b> are enforced.', 'The <b>random access primitives</b>, related to the file structure, differ.'],
            ['طريقة <b>تسمية</b> الملفات ممكن تختلف.', '<b>شكل</b> الـ file system ممكن يختلف.', 'طرق <b>الحماية</b> مختلفة.', 'فيه أنظمة <b>بتصنف</b> الملفات data و binary، وغيرها شايف كله <b>characters</b>.', 'معظم الأنظمة بتحط <b>حد أقصى للملفات المفتوحة</b> في نفس الوقت.', 'فيه <b>طرق مختلفة لتنظيم الملف</b> من جوه.', 'الـ <b>random access primitives</b> المرتبطة بشكل الملف بتختلف.']),
          grow(), hand('Name, structure, protect, classify, maximum, mechanism, random access.', 'الاسم والشكل والحماية والتصنيف والعدد والتنظيم والـ random access.')),
        pg(null, pencil(t('Which problem is it?', 'دي أنهي مشكلة؟'), 'We moved a program. Our scenes ‡.', 'نقلنا برنامج. مواقف من عندنا ‡.'),
          html`<${Game} id="g-file" ask=${['Pick the incompatibility.', 'اختار الاختلاف.']} choices=${['Naming convention', 'Protection scheme', 'Classification of files', 'Maximum number of files', 'Random access primitives']} scenes=${[
            { a: 3, en: 'The program opens 30 files. The new system stops it at 20.', ar: 'البرنامج بيفتح 30 ملف، والنظام الجديد وقفه عند 20.', w: 'files in use at any time are limited.', wa: 'عدد الملفات المفتوحة ليه حد.' },
            { a: 0, en: 'The file "final report 2026" is refused: a name may have only 8 letters.', ar: 'النظام رفض الملف عشان الاسم مسموح بـ 8 حروف بس.', w: 'the convention for naming files differs.', wa: 'طريقة التسمية مختلفة.' },
            { a: 4, en: 'The command that jumps to record 500 does not exist here.', ar: 'الأمر اللي بينط على السجل رقم 500 مش موجود هنا.', w: 'jumping to a record is random access.', wa: 'النط على سجل معين هو الـ random access.' },
            { a: 2, en: 'Here you must say if the file is data or binary. There you did not.', ar: 'هنا لازم تقول الملف data ولا binary، وهناك ماكانش مطلوب.', w: 'some systems classify files, others do not.', wa: 'فيه أنظمة بتصنف الملفات وأنظمة لأ.' },
            { a: 1, en: 'The old system gave each file a password. The new one uses groups of users.', ar: 'النظام القديم كان بيحط password لكل ملف، والجديد ماشي بمجموعات مستخدمين.', w: 'the schemes for protecting files differ.', wa: 'طريقة حماية الملفات مختلفة.' }]} />`),

        pg(t('Interactive terminals', 'الـ interactive terminals'),
          h1('Is the screen a file?', 'هي الشاشة ملف؟'),
          two(['UNIX', 'A terminal is a <b>special file</b>. <b>File access primitives</b> are used to access it.', 'الـ terminal <b>ملف خاص</b> (special file)، وبنوصله بـ <b>أوامر الملفات</b> العادية.'], [t('Other systems', 'أنظمة تانية'), 'Terminals are <b>devices distinct from files</b>, with <b>special terminal access primitives</b>.', 'الـ terminal <b>جهاز مختلف عن الملفات</b>، وله <b>أوامر خاصة بيه</b>.']),
          def('To write <b>portable interactive programs</b>, the programmer must <b>isolate hardware-specific code in clearly defined procedures</b>.', 'عشان تكتب <b>برنامج تفاعلي portable</b> لازم <b>تعزل الكود الخاص بالـ hardware في procedures واضحة</b>.'),
          small('These procedures must be <b>rewritten</b> when the system is moved to another installation.', 'والـ procedures دي <b>بتتكتب من جديد</b> لما السيستم يتنقل لمكان تاني.'),
          grow(), hand('Isolate, then rewrite only that.', 'اعزل، وبعدها اكتب المعزول بس.')),
        pg(null, fig('se-8-isolate', 'Two programs move house', 'برنامجين بيعزلوا')),
        pg(null, pq('q-unix', /In UNIX, an interactive terminal/), grow(), pq('q-iso', /specific to the hardware of the terminal/)),

        pg(t('Exam corner', 'ركن الامتحان'),
          h2('Before the bell', 'قبل الجرس'),
          html`<${Dumb} qa=${A ? [['الـ top-down أحسن دايمًا؟', 'لأ. ممكن تكون الأحسن، وشبه أكيد في <b>البرامج الصغيرة الهرمية</b>. بس الأنظمة الكبيرة <b>مش بطريقة واحدة صارمة</b>.'], ['لو الـ library بتسرع الشغل، ليه مانعتمدش عليها على طول؟', 'لأنك بتعتمد على <b>البيئة اللي بره</b>. دي الـ <b>trade-off</b>.'], ['لازم أشيل كل الكود المعتمد على الجهاز؟', 'ده <b>شبه مستحيل</b>. المطلوب <b>تقلله وتعزله</b>.']] : [['Is top-down always better?', 'No. It may be superior, and almost certainly is for <b>small hierarchical programs</b>. For large systems <b>neither strict approach</b> is appropriate.'], ['Libraries save time. Why not always depend on them?', 'Because you then depend on the <b>external environment</b>. That is the <b>trade-off</b>.'], ['Must I remove all machine-dependent code?', 'That is <b>virtually impossible</b>. <b>Reduce and isolate</b> it.']]} />`),
        pg(null,
          h2('Four written answers', 'أربع إجابات مقالية'),
          small('Say each one aloud, then check.', 'قول كل واحدة بصوت عالي وبعدها راجع.'),
          check('r-e1', 'Classify the portability problems that remain with a standard high-level language.', '<b>Machine architecture:</b> word length, character set, number representation. <b>Operating system:</b> libraries, files, input/output, job control.', 'النوع الأول من <b>الـ machine architecture</b>: طول الـ word والـ character set وتمثيل الأرقام. والتاني من <b>الـ operating system</b>: الـ libraries والـ files والـ input/output والـ job control.'),
          html`<${Gap} h=${6} />`,
          check('r-e2', 'How do you write portable interactive programs?', '<b>Isolate hardware-specific code in clearly defined procedures</b>; rewrite only these when the system moves.', '<b>اعزل الكود الخاص بالـ hardware في procedures واضحة</b>، واكتبها هي بس من جديد وقت النقل.'),
          html`<${Gap} h=${6} />`,
          check('r-p1', 'What is program portability? (Revision sheet)', 'Programs should be written so that they may be implemented under <b>more than one computer / operating system configuration</b>.', 'البرامج تتكتب بحيث تشتغل على <b>أكتر من جهاز أو نظام تشغيل</b>.'),
          html`<${Gap} h=${6} />`,
          check('r-p2', 'State three techniques for achieving portability.', 'Emulating with <b>micro code</b>; compiling to an <b>abstract machine language</b>; <b>preprocessors</b> between dialects.', 'التلاتة: الـ emulation بالـ <b>micro code</b>، والـ compile للغة <b>abstract machine</b>، والـ <b>preprocessors</b> بين الـ dialects.')),

        pg(t('Bullet points', 'الخلاصة'), html`<${Bullets} items=${A ? ['الـ top-down شكله <b>hierarchical</b>، وبرامجه أسهل قراءة وأوثق.', 'الـ bottom-up بيبني blocks من تحت، والسيستم في عينه <b>شوية أجزاء</b>.', 'السيستم الكبير: طلّع <b>الـ service components</b>، والباقي top-down.', 'مبدأ الـ need to know هو <b>information hiding</b>، وله تلات مميزات.', 'الـ <b>style</b> بيحدد القراءة، والأسماء قريبة من الواقع.', 'الـ software engineering environment بتدعم <b>كل المراحل</b>، والإمكانيات سبعة.', 'الـ <b>portability</b>: أكتر من جهاز أو نظام. والطرق: micro code و abstract machine و preprocessors.', 'المشاكل نوعين: <b>الجهاز</b> و<b>نظام التشغيل</b>. قللها واعزلها.'] : ['Top-down: a <b>hierarchical</b> structure; more readable, more reliable.', 'Bottom-up: blocks from below; the system is seen as a <b>collection of parts</b>.', 'Large system: factor out the <b>service components</b>, the rest top-down.', '"Need to know" = <b>information hiding</b>, with three advantages.', '<b>Style</b> determines readability; names stay close to real-world entities.', 'A software engineering environment supports <b>all stages</b>; there are seven facilities.', '<b>Portability</b>: more than one configuration. Micro code, abstract machine, preprocessors.', 'Two classes of problems: <b>machine</b> and <b>operating system</b>. Reduce and isolate.']} />`),
        pg(null, html`<div className="hf-end">
            <${H1}>${t('Readable, hidden, portable.', 'مقروء ومتخبي ويتنقل.')}</${H1}>
            <${P}>${t('Three words your next program can live by. Now move what you know to the quiz.', 'تلات صفات لبرنامجك الجاي. يلا انقل اللي عرفته للكويز.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [8], t: Date.now() } }}>${t('Take the Lecture 8 quiz', 'حل كويز المحاضرة 8')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 8, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 8, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}></div>`)
      ].map((x, i, all) => i === all.length - 1 ? Object.assign(x, { center: true }) : x);
    }
  };
})();
