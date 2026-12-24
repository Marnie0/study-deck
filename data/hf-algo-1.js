// Head First chapter for Analysis of Algorithms Lecture 1 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Every fact comes from the lecture's notes (‡ = not written like this on the slides); analogies and scenes marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.algo = H.chapters.algo || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-algo1')) {
    const s = document.createElement('style'); s.id = 'hf-css-algo1';
    s.textContent = `
.hfb .hf-algo1-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-algo1-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-algo1-tb > span.h{ font:800 13px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-algo1-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-algo1-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-algo1-tn{ font:800 13.5px/1.1 var(--body); color:var(--ink); margin:0 0 3px; text-align:left; }
.hfb .hf-algo1-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-algo1-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-algo1-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-algo1-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-algo1-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-algo1-two p{ line-height:1.55; }
.hfb .hf-algo1-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:alx; }
.hfb .hf-algo1-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.36; color:var(--ink); counter-increment:alx; }
.hfb .hf-algo1-ol li::before{ content:counter(alx); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-algo1-ol[dir="rtl"] li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-algo1-ol[dir="rtl"] li::before{ left:auto; right:0; top:2px; }
.hfb .hf-algo1-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:6px; background:var(--paper); }
.hfb .hf-algo1-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:38px; } .hf-ar .hf-algo1-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-algo1-pre{ margin:0; font:600 13px/1.45 var(--mono); white-space:pre; color:var(--ink); background:var(--hf-grey); padding:7px 9px; border-radius:6px; overflow:hidden; text-align:left; direction:ltr; }
.hfb .hf-algo1-bar{ display:grid; grid-template-columns:98px 1fr 66px; gap:4px 7px; align-items:center; font:600 13px/1.2 var(--body); color:var(--ink); }
.hfb .hf-algo1-bar i{ display:block; height:14px; border-radius:3px; background:var(--hf-k); min-width:3px; }
`;
    document.head.appendChild(s);
  }

  // the same task on two machines: the order beats the hardware as soon as n is large enough (our speeds)
  const SP = [1e9, 1e6], NS = [10, 100, 1000, 10000, 100000, 1000000];
  const secs = s => s >= 60 ? +(s / 60).toFixed(1) + ' min' : s >= 1 ? +s.toFixed(2) + ' s' : s >= 1e-3 ? +(s * 1e3).toFixed(2) + ' ms' : +(s * 1e6).toFixed(2) + ' µs';
  function Race() {
    const ar = useAr(), [k, setK] = H.K.useSlot('race', 0), n = NS[k], a = n * n / SP[0], b = n / SP[1], m = Math.max(a, b), w = v => Math.max(1, 100 * v / m) + '%';
    const win = Math.abs(a - b) < 1e-12 ? ['A tie. One step further and the hardware loses.', 'تعادل. خطوة كمان والـ hardware هيخسر.'] : a < b ? ['For this n the fast machine wins.', 'مع الـ n دي الجهاز السريع كسبان.'] : ['The <b>old</b> machine wins: its algorithm grows more slowly.', 'الجهاز <b>القديم</b> كسب، لأن الـ algorithm بتاعه بيكبر أبطأ.'];
    return html`<div className="hf-algo1-game hf-in">
      <div className="hf-algo1-bar" dir="ltr"><span>New: n² steps</span><i style=${{ width: w(a), background: 'var(--hf-red)' }}></i><b>${secs(a)}</b><span>Old: n steps</span><i style=${{ width: w(b) }}></i><b>${secs(b)}</b></div>
      <p className="hf-algo1-fb" dir="ltr" style=${{ minHeight: '20px', textAlign: 'center' }}><b>n = ${n.toLocaleString('en-US')}</b></p>
      <p className="hf-algo1-fb">${H.K.T(win[ar ? 1 : 0])}</p>
      <div className="hf-row"><button className="hf-btn solid" disabled=${k >= NS.length - 1} onClick=${() => setK(k + 1)}>${ar ? 'كبّر n عشر مرات' : 'n × 10'}</button><button className="hf-btn" onClick=${() => setK(0)}>${ar ? 'من الأول' : 'Start again'}</button></div></div>`;
  }

  // the page helpers: every text is a pair, English then Egyptian Arabic
  function tools(K, kit, N) {
    const { Box, Reveal, MCQ, T } = K, A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
    const lec = kit.course.lectures.find(l => l.n === N), arL = (window.AR && window.AR.algo && window.AR.algo.lectures && window.AR.algo.lectures[N]) || {}, arQ = arL.quiz || [];
    const strip = s => String(s).replace(/<[^>]+>/g, '');
    const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
    const small = (en, ar) => html`<${K.P} small=${true}>${X(en, ar)}</${K.P}>`;
    const box = (kind, en, ar, title) => html`<${Box} kind=${kind} title=${title}>${small(en, ar)}</${Box}>`;
    const OL = ({ items, ltr }) => html`<ol className="hf-algo1-ol hf-in" dir=${A && !ltr ? 'rtl' : 'ltr'}>${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
    return {
      A, t, X, small,
      pg: (sec, ...el) => ({ el: React.createElement(React.Fragment, null, ...el), sec }),
      h1: (en, ar) => html`<${K.H1}>${t(en, ar)}</${K.H1}>`, h2: (en, ar) => html`<${K.H2}>${t(en, ar)}</${K.H2}>`,
      p: (en, ar) => html`<${K.P}>${X(en, ar)}</${K.P}>`, def: (en, ar) => html`<${K.Def}>${X(en, ar)}</${K.Def}>`,
      hand: (en, ar, red) => html`<${K.Hand} red=${red}>${t(en, ar)}</${K.Hand}>`, grow: () => html`<${K.Grow} />`, gap: h => html`<${K.Gap} h=${h} />`,
      brain: (en, ar) => box('brain', en, ar), watch: (en, ar) => box('watch', en, ar), relax: (en, ar) => box('relax', en, ar), pencil: (title, en, ar) => box('pencil', en, ar, title),
      say: (who, en, ar, flip) => html`<${K.Talk} who=${who} flip=${!!flip}>${X(en, ar)}</${K.Talk}>`,
      ol: (en, ar) => html`<${OL} items=${A && ar ? ar : en} ltr=${!ar} />`, ul: (en, ar) => html`<${K.UL} items=${A ? ar : en} />`,
      tb: (cols, rows, o = {}) => html`<div className="hf-algo1-tb hf-in" dir=${o.ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${!o.nohead && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(Array.isArray(c) ? t(c[0], c[1]) : c)}</span>`))}</div>`,
      two: (a, b) => html`<div className="hf-algo1-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${X(a[1], a[2])}</p></div><div><b className="t">${T(b[0])}</b><p>${X(b[1], b[2])}</p></div></div>`,
      fig: (name, en, ar) => html`<${K.Fig} name=${name} head=${t(en, ar)} />`, pre: lines => html`<pre className="hf-algo1-pre hf-in" dir="ltr">${lines.join('\n')}</pre>`,
      mq: (id, re) => html`<${Box} kind="exam">${ask(id, re, true)}</${Box}>`, pq: (id, re) => html`<${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${ask(id, re, false)}</${Box}>`,
      // a written exam question: papers, the question, then a model answer to compare with (English, as in the exam)
      wq: (id, src, q, ans, hintAr) => html`<${Box} kind="exam"><div className="hf-mcq"><p className="src" dir="ltr">${src}</p><p className="q" dir="ltr">${T(q)}</p></div>
        <${Reveal} id=${id} label=${t('I wrote mine. Show a model answer', 'كتبت إجابتي. ورّيني إجابة نموذجية')}><${OL} items=${ans} ltr=${true} />${A && hintAr ? html`<${K.Gap} h=${5} />` : null}${A && hintAr ? html`<${K.P} small=${true}>${T(hintAr)}</${K.P}>` : null}</${Reveal}></${Box}>`,
      check: (id, q, en, ar) => html`<div><p className="hf-p small" dir=${A && /[\u0600-\u06ff]/.test(q) ? 'rtl' : 'ltr'}><b>${q}</b></p><${Reveal} id=${id}>${small(en, ar)}</${Reveal}></div>`,
      D: s => '<bdi dir="ltr">' + s + '</bdi>'
    };
  }

  // the rounds of the lecture's selection sort: [j, smallest value, list after the round]
  const selRows = A0 => { const A = A0.slice(), R = []; for (let j = 0; j < A.length - 1; j++) { let s = j; for (let i = j + 1; i < A.length; i++) if (A[i] < A[s]) s = i; const v = A[s]; A[s] = A[j]; A[j] = v; R.push([String(j + 1), v + (s === j ? ' (in place)' : ''), A.join(' ')]); } return R; };

  H.chapters.algo[1] = {
    title: 'Algorithms, Complexity and Notations', kicker: 'Chapter 1', run: 'algorithms, complexity and notations',
    ar: { title: 'الـ Algorithms والـ Complexity والـ Notations', kicker: 'الفصل 1', run: 'المقدمة والـ notations' },
    pages(K, kit) {
      const { A, t, X, small, pg, h1, h2, p, def, hand, grow, gap, brain, watch, relax, pencil, say, ol, ul, tb, two, fig, pre, mq, pq, wq, check, D } = tools(K, kit, 1);
      const { Gap, H1, Sort, Match, Dumb, Bullets, Fireside, Chat, Interview, Go, P } = K, L = s => '<span class="ltr">' + s + '</span>';
      return [
        pg(t('Before we start', 'قبل ما نبدأ'),
          h2('Before we start', 'قبل ما نبدأ'),
          brain('You look for one name in a list of a million names, in no special order. How many names might you have to read? What if you are lucky?', 'بتدور على اسم واحد في قايمة فيها مليون اسم مش مترتبين. ممكن تقرا كام اسم؟ ولو كنت محظوظ؟'),
          small('Two answers, one task. This chapter gives both of them a name and a symbol.', 'سؤال واحد وليه إجابتين. الفصل ده هيدي كل إجابة اسم ورمز.'),
          small('<b>The road:</b>', '<b>خريطة الفصل:</b>'),
          ol(['What an algorithm is, and its six characteristics', 'Analysis and design, time and space', 'Pseudocode: selection sort and arrayMax', 'Best, worst and average case', 'The symbols O, Ω and Θ'], ['يعني إيه algorithm، وخصائصه الستة', 'الـ analysis والـ design، والوقت والمساحة', 'الـ pseudocode: مثال selection sort و arrayMax', 'الـ best والـ worst والـ average case', 'الرموز <bdi dir="ltr">O, Ω, Θ</bdi>']),
          grow(), hand('"Ours" = our example. ‡ = the slide differs or does not say it.', 'كلمة "من عندنا" يعني مثال بتاعنا، وعلامة ‡ يعني السلايد مختلف أو مقالش كده.')),

        pg(t('What an algorithm is', 'يعني إيه algorithm'),
          html`<div className="hf-open hf-in"><div className="hf-chap"><span className="n">1</span><span className="t">${A ? html`الفصل الأول<br/>المقدمة` : html`Chapter one<br/>Introduction`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('How Many Steps?', 'كام خطوة؟')}</${H1}></div>`,
          say('dev', 'My program is fast! It took two seconds.', 'البرنامج بتاعي سريع! خد ثانيتين بس.'),
          say('lens', 'On which computer? With how much data?', 'على أنهي جهاز؟ وبداتا قد إيه؟', true),
          say('dev', 'Er... on mine. With ten numbers.', 'يعني... على جهازي. وبعشر أرقام.'),
          p('Seconds are a bad ruler. In this course we count <b>steps</b>, and we watch how they grow when the input grows.', 'الثواني مقياس وحش. في المادة دي بنعد <b>الخطوات</b>، ونشوف بتزيد إزاي لما الـ input يكبر.')),

        pg(null,
          h1('What is an algorithm?', 'يعني إيه algorithm؟'),
          def('A <b>step-by-step procedure, which defines a set of instructions to be executed in a certain order to get the desired output</b>. (Older slides, the nearest to the exam.)', 'هو <b>إجراء خطوة بخطوة بيحدد مجموعة تعليمات تتنفذ بترتيب معين عشان نوصل للـ output المطلوب</b>. (سلايدات قديمة، والأقرب للامتحان.)'),
          small('<b>The new slides say it three ways:</b>', '<b>السلايدات الجديدة بتقولها بتلات طرق:</b>'),
          ul(['A procedure consisting of a <b>sequence of primitive steps</b> to do a certain task.', 'A <b>set of steps of operations to solve a problem</b>, performing calculation, data processing and automated reasoning tasks.', 'The <b>best way to represent the solution</b> of a particular problem in a very simple and efficient way.'], ['إجراء مكون من <b>خطوات بسيطة ورا بعض</b> عشان نعمل مهمة معينة.', 'مجموعة <b>خطوات من العمليات لحل مشكلة</b>، بتعمل calculation و data processing و automated reasoning.', 'أحسن طريقة <b>نعبر بيها عن حل</b> مشكلة معينة ببساطة وكفاءة.']),
          grow(), hand('The word comes from Al Khowarizmi (c. 825 A.D.), a mathematician of the ninth century.', 'الكلمة جاية من اسم الخوارزمي (حوالي 825 م)، عالم رياضيات من القرن التاسع.')),

        pg(null,
          h2('A machine: X goes in, Y comes out', 'ماكينة: يدخل X ويطلع Y'),
          small('An algorithm solves a <b>general, well-specified problem</b>. Think of it as a function:', 'الـ algorithm بيحل <b>مشكلة عامة ومتحددة كويس</b>. اعتبره function:'),
          pre(['f : X → Y']),
          tb('92px 1fr', [['Correct', ['if and only if for <b>every possible input X</b> it outputs Y with the correct properties', 'لو طلع output صح مع <b>كل input ممكن</b>']], ['Efficient', ['it uses <b>as few as possible</b> of its two resources: <b>time and space</b>', 'لو بيستخدم <b>أقل قدر ممكن</b> من الموردين: <b>الوقت والمساحة</b>']]], { nohead: true }),
          small('<b>Algorithm analysis</b> = the methods we use to analyze the time and space usage of given algorithms: to judge one, or to compare two that solve the same problem.', 'الـ <b>algorithm analysis</b> هي الطرق اللي بنحسب بيها استهلاك الوقت والمساحة: نحكم على واحد، أو نقارن اتنين بيحلوا نفس المشكلة.'),
          grow(), check('c-999', t('Right for 999 of 1000 possible inputs. Is it correct?', 'صح مع 999 من 1000 input. ده correct؟'), '<b>No.</b> One wrong case is enough. "Almost" is not in the definition.', '<b>لأ.</b> حالة واحدة غلط كفاية. كلمة "تقريبًا" مش في التعريف.')),

        pg(null, mq('q-instr', /set of well-defined instructions/)),

        pg(t('Why we study this course', 'بندرس المادة دي ليه'),
          h2('Why study this at all?', 'طب بندرس ده ليه؟'),
          ol(['It separates what is <b>practically possible</b> from what is <b>practically impossible</b>.', 'Efficient algorithms lead to <b>efficient programs</b> that make better use of computer resources.', 'Efficient programs <b>sell better</b>.', 'Programmers who write efficient programs are <b>preferred</b>.'], ['بنفرق بين <b>الممكن عمليًا</b> و<b>المستحيل عمليًا</b>.', 'الـ algorithms الكفء بتطلع <b>برامج كفء</b> بتستغل الجهاز أحسن.', 'البرامج الكفء <b>بتتباع أحسن</b>.', 'المبرمج اللي بيكتب برامج كفء <b>مطلوب أكتر</b>.']),
          h2('Same task, two machines', 'نفس المهمة على جهازين'),
          small('Ours: the new one does 10<sup>9</sup> steps a second, the old one 10<sup>6</sup>.', 'مثال من عندنا: الجديد بيعمل <bdi dir="ltr">10<sup>9</sup></bdi> خطوة في الثانية، والقديم <bdi dir="ltr">10<sup>6</sup></bdi>.'),
          html`<${Race} />`),

        pg(t('Characteristics of an algorithm', 'خصائص الـ algorithm'),
          h1('Six characteristics', 'الخصائص الستة'),
          tb('104px 1fr', [['Unambiguous', ['every step, and its inputs/outputs, is clear and leads to <b>only one meaning</b>', 'كل خطوة والـ inputs والـ outputs بتاعتها واضحة وليها <b>معنى واحد</b>']], ['Input', ['<b>0 or more</b> well-defined inputs', '<b>صفر أو أكتر</b>، ومتحددين كويس']], ['Output', ['<b>1 or more</b> well-defined outputs, matching the desired output', '<b>واحد أو أكتر</b>، ومطابق للمطلوب']], ['Finiteness', ['must <b>terminate</b> after a finite number of steps', 'لازم <b>يخلص</b> بعد عدد محدود من الخطوات']], ['Feasibility', ['feasible with the <b>available resources</b>', 'ينفع يتنفذ <b>بالموارد المتاحة</b>']], ['Independent', ['step-by-step directions, independent of any <b>programming code</b>', 'خطوات <b>مش مربوطة بأي لغة برمجة</b>']]], { nohead: true }),
          grow(), watch('Input can be <b>zero</b>. Output cannot.', 'الـ input ممكن يبقى <b>صفر</b>، لكن الـ output لأ.')),

        pg(null, pencil(t('Which rule is broken?', 'أنهي قاعدة اتكسرت؟'), 'Our cases. U = unambiguous, F = finiteness, O = output, I = independent.', 'حالات من عندنا. الـ U يعني unambiguous، والـ F يعني finiteness، والـ O يعني output، والـ I يعني independent.'),
          html`<${Sort} id="s-ch" bins=${[['U', 'Unambiguous'], ['F', 'Finiteness'], ['O', 'Output'], ['I', 'Independent']]} items=${[[t('Add a suitable number', 'اجمع رقم مناسب'), 0], [t('A loop that never ends', 'لوب مش بتخلص'), 1], [t('It computes, then shows nothing', 'بيحسب وميطلعش أي نتيجة'), 2], [t('It works only if written in Java', 'مينفعش غير لو اتكتب بـ Java'), 3], [t('Take a few items', 'خد شوية عناصر'), 0], [t('Print every whole number', 'اطبع كل الأعداد الصحيحة'), 1]]} />`),

        pg(null, pq('p-io', /An algorithm should have/)),

        pg(t('Analysis and design', 'الـ analysis والـ design'),
          h1('One problem, many solutions', 'مشكلة واحدة وحلول كتير'),
          small('<b>A problem can be solved in more than one way.</b> So many algorithms can be derived for it. Then we <b>analyze</b> the proposed solutions and <b>implement the best suitable one</b>.', '<b>المشكلة الواحدة ليها أكتر من حل</b>، فهيبقى عندنا كذا algorithm. بعدها <b>نحللهم</b> و<b>ننفذ أنسب واحد</b>.'),
          pre(['solution 1 ─┐', 'solution 2 ─┤', 'solution 3 ─┼→ one problem', 'solution 4 ─┘']),
          two(['Analysis', '<b>Predict the cost</b> of an algorithm in terms of resources and performance.', '<b>نتوقع تكلفة</b> الـ algorithm من ناحية الموارد والأداء.'], ['Design', 'Create an efficient algorithm to solve a problem, using <b>minimum time and space</b>.', '<b>نعمل</b> algorithm كفء يحل المشكلة بأقل وقت ومساحة.']),
          small('Analysis itself has two parts: <b>Time</b> and <b>Space</b>.', 'الـ analysis نفسه جزئين: <b>Time</b> و <b>Space</b>.'),
          grow(), hand('Analysis asks "how much?". Design asks "how?".', 'الـ analysis بيسأل "بكام؟"، والـ design بيسأل "إزاي؟".')),

        pg(t('Time and space complexity', 'الـ time والـ space complexity'),
          h1('Time and space', 'الوقت والمساحة'),
          def('<b>Time complexity:</b> a function describing the <b>amount of time</b> required to run an algorithm <b>in terms of the size of the input</b>.', 'الـ <b>time complexity</b>: function بتوصف <b>الوقت</b> اللي الـ algorithm محتاجه <b>بدلالة حجم الـ input</b>.'),
          def('<b>Space complexity:</b> a function describing the <b>amount of memory</b> an algorithm takes in terms of the size of the input.', 'الـ <b>space complexity</b>: function بتوصف <b>كمية الـ memory</b> بدلالة حجم الـ input.'),
          small('Their questions: <i>what makes an algorithm fast?</i> and <i>how much memory is used?</i>', 'سؤال الأولى: إيه اللي بيخلي الـ algorithm سريع؟ وسؤال التانية: استخدمنا memory قد إيه؟'),
          small('<b>How do we measure them?</b> (older slides)', '<b>بنقيسهم إزاي؟</b> (سلايدات قديمة)'),
          two(['Time factor', 'Count the <b>key operations</b>, such as comparisons in sorting.', 'نعد الـ <b>key operations</b>، زي المقارنات في الـ sorting.'], ['Space factor', 'Count the <b>maximum memory space</b> required.', 'نحسب <b>أقصى مساحة memory</b> محتاجها.'])),

        pg(null, mq('q-meas', /What does time complexity measure/)),

        pg(null, h2('T(n): a time made of steps', 'الـ T(n)‎: وقت معمول من خطوات'),
          small('T(n) = the <b>number of steps</b>, if each step takes constant time. Adding two n-bit integers takes n steps, so <b>T(n) = c * n</b>, where c is the time to add two bits.', 'الـ <bdi dir="ltr">T(n)</bdi> هي <b>عدد الخطوات</b> لو كل خطوة وقتها ثابت. جمع رقمين n bits بياخد n خطوة، يعني <bdi dir="ltr"><b>T(n) = c * n</b></bdi>، والـ c وقت جمع 2 bits.'),
          fig('al-1-adder', 'Add two n-bit integers', 'اجمع رقمين n bits')),

        pg(null, h2('Where does the memory go?', 'الـ memory بتروح فين؟'),
          small('Older slides: the space required = <b>fixed part + variable part</b>.', 'السلايدات القديمة: المساحة = <b>جزء ثابت + جزء متغير</b>.'),
          fig('al-1-space', 'Change n and watch', 'غيّر n واتفرج')),

        pg(null, pencil(t('Fixed or variable?', 'ثابت ولا متغير؟'), 'F = independent of the size of the problem. V = depends on it.', 'اختار F للمساحة اللي مالهاش علاقة بحجم المشكلة، و V للي بتعتمد عليه.'),
          html`<${Sort} id="s-sp" bins=${[['F', t('Fixed part', 'ثابت')], ['V', t('Variable part', 'متغير')]]} items=${[[t('Simple variables', 'المتغيرات البسيطة'), 0], [t('Recursion stack space', 'مساحة الـ recursion stack'), 1], [t('Constants used', 'الثوابت'), 0], [t('Dynamic memory allocation', 'الـ dynamic memory allocation'), 1], [t('Program size', 'حجم البرنامج'), 0]]} />`,
          grow(), hand('It grows with n? Then it is variable.', 'بتكبر مع n؟ يبقى متغيرة.')),

        pg(t('How to write an algorithm', 'إزاي نكتب algorithm'),
          h1('Writing an algorithm', 'إزاي نكتب algorithm'),
          small('From the older slides:', 'من السلايدات القديمة:'),
          ul(['There are <b>no well-defined standards</b>. It is problem and resource dependent.', 'It is never written to support a <b>particular programming code</b>.', 'All languages share basic constructs: <b>loops</b> (do, for, while) and <b>flow control</b> (if-else). Use them.', 'Write it <b>after the problem domain is well-defined</b>.', 'Step numbers are <b>optional</b>.'], ['مفيش <b>قواعد ثابتة</b>، الموضوع على حسب المشكلة والموارد.', 'عمرنا ما بنكتبه عشان <b>لغة معينة</b>.', 'كل اللغات فيها نفس الأساسيات: الـ <b>loops</b> (do و for و while) والـ <b>flow control</b> (if-else)، فبنستخدمهم.', 'بنكتب <b>بعد ما المشكلة تبقى متحددة كويس</b>.', 'ترقيم الخطوات <b>اختياري</b>.']),
          brain('Write an algorithm that adds two numbers and displays the result. Then turn the page.', 'اكتب algorithm يجمع رقمين ويعرض الناتج. وبعدين اقلب الصفحة.')),

        pg(null, h2('Two ways to write the same thing', 'طريقتين لنفس الحاجة'),
          tb('24px 1fr 1fr', [['', 'First way', 'Second way'], ['1', 'START', 'START ADD'], ['2', 'declare three integers a, b &amp; c', 'get values of a &amp; b'], ['3', 'define values of a &amp; b', 'c ← a + b'], ['4', 'add values of a &amp; b', 'display c'], ['5', 'store output of step 4 to c', 'STOP'], ['6', 'print c', ''], ['7', 'STOP', '']], { ltr: true }),
          small('The first way tells the programmers <b>how to code</b> the program.', 'الطريقة الأولى بتقول للمبرمج <b>يكتب الكود إزاي</b>.'),
          small('<b>In design and analysis the second is usually used:</b> the analyst can ignore unwanted definitions, and observe which operations are used and how the process flows.', '<b>في الـ design والـ analysis بنستخدم التانية</b>: اللي بيحلل يتجاهل التعريفات اللي مالهاش لازمة، ويشوف العمليات نفسها ماشية إزاي.')),

        pg(t('The sorting problem', 'مشكلة الـ sorting'),
          h1('The sorting problem', 'مشكلة الـ sorting'),
          tb('72px 1fr', [['Input', 'a sequence &lt;a1, a2, ..., an&gt; of numbers'], ['Output', "a <b>permutation</b> &lt;a'1, a'2, ..., a'n&gt; such that a'1 ≤ a'2 ≤ ... ≤ a'n"]], { nohead: true, ltr: true }),
          pre(['input  :  8 12 5 9 2', 'output :  2 5 8 9 12']),
          small('<b>Permutation</b> = no number is lost, added or changed. Only the order changes.', 'كلمة <b>permutation</b> معناها مفيش رقم ضاع أو زاد أو اتغير. الترتيب بس اللي اتغير.'),
          small('<b>Good output or bad?</b> Now the input is 4 2 4 1.', '<b>صح ولا غلط؟</b> الـ input دلوقتي <bdi dir="ltr">4 2 4 1</bdi>.'),
          html`<${Sort} id="s-pm" bins=${[['✓', t('Good', 'صح')], ['✗', t('Bad', 'غلط')]]} items=${[[D('1 2 4'), 1], [D('1 2 4 4'), 0], [D('1 2 3 4'), 1]]} />`),

        pg(t('Algorithm against pseudocode', 'الـ algorithm والـ pseudocode'),
          h2('Algorithm or pseudocode?', 'ده algorithm ولا pseudocode؟'),
          two(['Algorithm', 'A <b>formal definition</b> with some specific characteristics that describes a process.', '<b>تعريف formal</b> ليه خصائص محددة وبيوصف عملية.'], ['Pseudocode', 'An <b>informal, human readable</b> description that leaves many details of it.', 'وصف <b>informal ومفهوم للبشر</b> وبيسيب تفاصيل كتير.']),
          small('Generally "algorithm" can describe any <b>high level task</b> in computer science. Pseudocode has <b>no restriction of styles</b>: its only objective is to describe the high level steps.', 'كلمة algorithm ممكن تتقال على أي <b>مهمة high level</b> في علوم الحاسب. والـ pseudocode <b>مالوش شكل إجباري</b>، هدفه الوحيد يوصف الخطوات الكبيرة.'),
          h2('Selection sort as an algorithm', 'الـ selection sort كـ algorithm'),
          ol(['Find the minimum value in the list L.', 'Swap it with the value in the current position.', 'Repeat this process for all the elements until the entire list is sorted.', 'Return the sorted list L1.', 'Stop.'], ['نجيب أصغر قيمة في القايمة L.', 'نبدلها مع القيمة اللي في المكان الحالي.', 'نكرر لحد ما القايمة كلها تترتب.', 'نرجع القايمة المترتبة L1.', 'نقف.'])),

        pg(null, h2('... and as pseudocode', '... وكـ pseudocode'),
          pre(['for j ← 1 to n-1', '  smallest ← j', '  for i ← j + 1 to n', '    if A[ i ] &lt; A[ smallest ]', '      smallest ← i', '  Exchange A[ j ] ↔ A[ smallest ]'].map(s => s.replace('&lt;', '<'))),
          ul(['<b>j</b> is the current position.', '<b>i</b> looks for a smaller element after it.', 'The exchange happens <b>once, at the end of each round of j</b>, outside the loop of i.'], ['الـ <b>j</b> هي المكان الحالي.', 'الـ <b>i</b> بتدور على أصغر منه بعده.', 'التبديل بيحصل <b>مرة واحدة في آخر كل لفة للـ j</b>، بره الـ loop بتاعة i.']),
          watch('With 5 elements j stops at <b>4</b>, not 5. When four elements are in place, the last one is too.', 'مع 5 عناصر الـ j بتقف عند <b>4</b> مش 5. لما أربعة يبقوا في مكانهم، الخامس أكيد في مكانه.'),
          grow(), hand('Next page: watch it run on 8 12 5 9 2.', 'الصفحة الجاية: شوفه شغال على الأرقام.')),

        pg(null, fig('al-1-select', 'Be the computer', 'اشتغل مكان الكمبيوتر')),

        pg(null, h2('The trace you write in the exam', 'الـ trace اللي هتكتبه في الامتحان'),
          tb('54px 1fr 1fr', [['j', 'smallest', 'list after the round'], ...selRows([8, 12, 5, 9, 2])], { ltr: true }),
          small('<b>Your turn.</b> Trace 7 3 9 1 on paper, round by round.', '<b>دورك.</b> اعمل trace على ورقة للأرقام <bdi dir="ltr">7 3 9 1</bdi> لفة لفة.'),
          html`<${K.Reveal} id="r-sel">${tb('54px 1fr 1fr', [['j', 'smallest', 'list after the round'], ...selRows([7, 3, 9, 1])], { ltr: true })}</${K.Reveal}>`),

        pg(t('Pseudocode: arrayMax', 'الـ pseudocode: مثال arrayMax'),
          h1('Pseudocode, closer', 'الـ pseudocode من قريب'),
          ul(['a <b>high-level description</b> of an algorithm', '<b>more structured</b> than English prose, <b>less detailed</b> than a program', 'the <b>preferred notation</b> for describing algorithms', 'it <b>hides program design issues</b>'], ['وصف <b>high-level</b> للـ algorithm', 'منظم <b>أكتر من الكلام العادي</b>، وتفاصيله <b>أقل من البرنامج</b>', '<b>الطريقة المفضلة</b> لوصف الـ algorithms', '<b>بيخبي تفاصيل تصميم البرنامج</b>']),
          small('<b>Example: find the max element of an array</b>', '<b>مثال: نجيب أكبر عنصر في array</b>'),
          pre(['Algorithm arrayMax(A, n)', '  Input array A of n integers', '  Output maximum element of A', '  currentMax ← A[0]', '  for i ← 1 to n - 1 do', '    if A[i] > currentMax then', '      currentMax ← A[i]', '  return currentMax']),
          grow(), hand('Here the first index is 0. In selection sort it was 1.', 'هنا أول index هو 0، وفي الـ selection sort كان 1.')),

        pg(null, fig('al-1-max', 'arrayMax, line by line', 'تتبع arrayMax سطر بسطر')),

        pg(null, h2('The little grammar of pseudocode', 'قواعد الـ pseudocode الصغيرة'),
          tb('92px 1fr', [['Control flow', 'if ... then ... [else ...]<br>while ... do ...<br>repeat ... until ...<br>for ... do ...'], ['Blocks', ['<b>indentation replaces braces</b>', '<b>الـ indentation بدل الأقواس</b>']], ['Declaration', 'Algorithm method (arg [, arg...])<br>Input ...<br>Output ...'], ['Call', 'var.method (arg [, arg...])'], ['Return', 'return expression'], ['Maths', ['n<sup>2</sup> and other formatting are allowed', 'مسموح نكتب n<sup>2</sup> وأي رياضة']]], { nohead: true }),
          watch('<b>←</b> stores a value (= in C, C++). <b>=</b> tests equality (== in C, C++).', 'السهم <b>←</b> بيخزن قيمة (زي <code>=</code> في C++). والعلامة <code>=</code> هنا بتقارن (زي <code>==</code> في C++).')),

        pg(null, pq('p-eq', /In the pseudocode of the lecture/)),

        pg(t('Algorithm types', 'أنواع الـ algorithms'),
          h2('Who does what?', 'مين بيعمل إيه؟'),
          small('The slides show a ring of <b>five types</b>. Tap a type, then its job.', 'السلايد راسم دايرة فيها <b>5 أنواع</b>. دوس على النوع وبعدين شغلته.'),
          html`<${Match} id="m-ty" left=${['Sorting', 'Searching', 'Pattern (string)', 'Numerical', 'Graph']} right=${[t('Vertices, some connected by edges', 'نقط (vertices) وبينها خطوط (edges)'), t('Rearrange a list in non decreasing order', 'ترتيب قايمة من الصغير للكبير (non decreasing)'), t('Equations, definite integrals, evaluating functions', 'المعادلات والتكاملات وحساب الـ functions'), t('Find a given value, the search key, in a set', 'إيجاد قيمة معينة (search key) في مجموعة'), t('Letters and numbers, bit strings, gene sequences', 'حروف وأرقام و bit strings و gene sequences')]} answer=${[1, 3, 4, 2, 0]} />`),

        pg(null, h2('Graphs, and five more names', 'الـ graphs، وخمس أسامي كمان'),
          small('A <b>graph</b> can model transportation, communication, social and economic networks, project scheduling, and games.', 'الـ <b>graph</b> بنمثل بيه شبكات المواصلات والاتصالات والشبكات الاجتماعية والاقتصادية، وجدولة المشاريع، والألعاب.'),
          small('Older slides, <b>categories</b> of algorithms on a data structure:', 'السلايدات القديمة، <b>تصنيفات</b> الـ algorithms على الـ data structure:'),
          tb('76px 1fr', [['Search', ['search an item in a data structure', 'ندور على عنصر']], ['Sort', ['sort items in a certain order', 'نرتب العناصر بترتيب معين']], ['Insert', ['insert an item', 'نضيف عنصر']], ['Update', ['update an existing item', 'نعدل عنصر موجود']], ['Delete', ['delete an existing item', 'نمسح عنصر موجود']]], { nohead: true }),
          grow(), watch('Types and categories are two lists. <b>Types:</b> sorting, searching, graph, patterns, numerical. <b>Categories:</b> search, sort, insert, update, delete.', 'دول قايمتين مختلفتين. <b>الأنواع:</b> sorting و searching و graph و patterns و numerical. <b>والتصنيفات:</b> search و sort و insert و update و delete.')),

        pg(t('Why Java?', 'ليه Java؟'),
          h2('Why Java???', 'ليه Java؟؟؟'),
          small('All algorithms can be coded using <b>any programming language</b>: Python, C++, Java, PHP, JavaScript, C#. The <b>most used in this course is Java</b>, in the labs too (NetBeans in the older lab).', 'أي algorithm ممكن يتكتب <b>بأي لغة</b>: Python و C++ و Java و PHP و JavaScript و C#. والأكتر استخدامًا <b>في المادة دي هي Java</b>، وفي الـ labs كمان (على NetBeans في الـ lab القديم).'),
          say('cust', 'The slide asks "Why Java???" and never answers.', 'السلايد سأل "ليه Java؟" وسابها من غير إجابة.'),
          def('A suitable answer: it is <b>object oriented</b>, runs on <b>any platform that has a JVM</b>, manages memory <b>automatically</b> (garbage collection), and has <b>ready data structures</b> in its library. ‡', 'إجابة مناسبة: <b>object oriented</b>، وبتشتغل على <b>أي جهاز عليه JVM</b>، وبتنضف الـ memory <b>لوحدها</b> (garbage collection)، وفيها <b>data structures جاهزة</b>. ‡'),
          grow(), hand('The language changes. The number of steps does not change its order.', 'اللغة بتتغير، لكن الـ order بتاع الخطوات لأ.')),

        pg(t('Asymptotic analysis', 'الـ asymptotic analysis'),
          h1('Asymptotic analysis', 'الـ asymptotic analysis'),
          def('It refers to defining the <b>mathematical foundation/framing of the run-time performance</b> of an algorithm. With it we can conclude the best, average and worst case.', 'هو تحديد <b>الأساس أو الإطار الرياضي لأداء الـ algorithm وقت التشغيل</b>. ومنه بنطلع الـ best والـ average والـ worst case.'),
          small('<b>Analysis of algorithms</b> = determining the necessary amount of <b>time, storage and/or other resources</b> to execute them.', 'الـ <b>analysis of algorithms</b> هو تحديد كمية <b>الوقت والتخزين وأي موارد تانية</b> محتاجينها للتنفيذ.'),
          small('<b>Why not in seconds?</b> The execution time depends on the instruction set, processor speed, disk I/O speed, etc. So we compute it in <b>mathematical units of computation</b>.', '<b>ليه مش بالثواني؟</b> لأن الوقت بيعتمد على الـ instruction set وسرعة الـ processor وسرعة الـ disk وغيرهم. فبنحسبه <b>بوحدات رياضية</b>.'),
          relax('<b>Input bound:</b> only the input counts; all other factors are constant. No input? Then it works in <b>constant time</b>.', 'معنى <b>input bound</b>: الـ input بس هو اللي بيأثر، وباقي العوامل ثابتة. مفيش input؟ يبقى <b>وقت ثابت</b>.')),

        pg(null, pq('p-noin', /has no input is concluded/), html`<${Gap} h=${4} />`,
          pq('p-avgtf', /Most of the time we do average/)),

        pg(null, h2('Before you code, after you code', 'قبل الكود وبعد الكود'),
          small('Older slides: efficiency is analyzed at two stages.', 'السلايدات القديمة: الكفاءة بتتحلل في مرحلتين.'),
          tb('66px 1fr 1fr', [['', 'A priori', 'A posterior'], ['When', ['before implementation', 'قبل التنفيذ'], ['after implementation', 'بعد التنفيذ']], ['Kind', ['theoretical', 'نظري'], ['empirical (measured)', 'عملي (بالقياس)']], ['Machine', ['ignored, taken as constant', 'مش محسوب، ثابت'], ['a real target machine', 'جهاز حقيقي']], ['Result', ['a function of n', 'دالة في n'], ['actual time and space', 'وقت ومساحة حقيقيين']]]),
          small('<b>A priori</b> assumes that other factors, such as processor speed, are constant and have no effect. <b>A posterior</b>: the algorithm is written in a language, executed, and actual statistics are collected.', 'الـ <b>a priori</b> بيفترض إن باقي العوامل زي سرعة الـ processor ثابتة ومش مأثرة. والـ <b>a posterior</b>: بنكتبه بلغة ونشغله ونجمع أرقام حقيقية.'),
          grow(), hand('prior = before, posterior = after', 'معنى prior قبل، ومعنى posterior بعد')),

        pg(t('Best, worst and average case', 'الـ best والـ worst والـ average'),
          h1('Three cases', 'التلات حالات'),
          tb('74px 1fr', [['Best', ['<b>minimum</b> time required for program execution', '<b>أقل</b> وقت لتنفيذ البرنامج']], ['Average', ['<b>average</b> time required', '<b>متوسط</b> الوقت']], ['Worst', ['<b>maximum</b> time required', '<b>أقصى</b> وقت']]], { nohead: true }),
          small('<b>The lecture\'s problem:</b> linear search for a key in this array.', '<b>مسألة المحاضرة:</b> ندور على key بالـ linear search في الـ array دي.'),
          pre(['A = 10 5 20 15 30 25']),
          ul(['key = 10, the <b>first index</b>: 1 comparison, best, <b>Ω(1)</b>', 'key = 25, the <b>last index</b>: n = 6 comparisons, worst, <b>O(n)</b>', 'a key that is <b>not present</b>: also n comparisons'], ['الـ key رقم 10 في <b>أول مكان</b>: مقارنة واحدة، best، <bdi dir="ltr"><b>Ω(1)</b></bdi>', 'الـ key رقم 25 في <b>آخر مكان</b>: 6 مقارنات، worst، <bdi dir="ltr"><b>O(n)</b></bdi>', 'الـ key <b>مش موجود</b>: برضه n مقارنة']),
          grow(), hand('The slide says n = 5, but it draws 6 numbers. ‡', 'السلايد كاتب n بـ 5، بس راسم 6 أرقام. ‡', true)),

        pg(null, fig('al-1-cases', 'Pick a key', 'اختار key')),

        pg(null, h2('The average, worked out', 'المتوسط خطوة بخطوة'),
          small('Add the time of <b>all possible cases</b>, then divide by the <b>number of cases</b>.', 'اجمع وقت <b>كل الحالات الممكنة</b>، واقسم على <b>عدد الحالات</b>.'),
          pre(['(1 + 2 + ... + n) / n', '= (n(n+1)/2) / n', '= (n+1)/2       → Θ(n)']),
          small('<b>With the lecture\'s array:</b>', '<b>بأرقام المحاضرة:</b>'),
          pre(['(1+2+3+4+5+6)/6 = 21/6 = ' + 21 / 6, '(6+1)/2         = ' + 7 / 2]),
          watch('The slide prints Θ(n+1/2). The brackets are missing: it means <b>(n+1)/2</b>. ‡', 'السلايد كاتب <bdi dir="ltr">Θ(n+1/2)</bdi> وناسي الأقواس. المقصود <bdi dir="ltr"><b>(n+1)/2</b></bdi>. ‡'),
          check('c-99', t('99 elements, key present: the average?', 'لو عندنا 99 عنصر والـ key موجود، المتوسط كام؟'), '(99 + 1)/2 = <b>50</b> comparisons.', 'الناتج <bdi dir="ltr">(99 + 1)/2 = <b>50</b></bdi> مقارنة.')),

        pg(null, mq('q-ex1', /linear search looks for key = 10/)),
        pg(null, mq('q-ex2', /same linear search in 6 elements/)),

        pg(t('Characteristics of the three cases', 'خصائص الحالات التلاتة'),
          h2('What each case calculates', 'كل حالة بتحسب إيه؟'),
          tb('72px 1fr', [['Worst', ['the <b>upper bound</b> on the running time; the case that causes the <b>maximum number of operations</b>. Linear search: the element is <b>not present</b>', 'الـ <b>upper bound</b> للوقت، وهي الحالة اللي بتعمل <b>أكبر عدد عمليات</b>. في الـ linear search: العنصر <b>مش موجود</b>']], ['Average', ['take <b>all possible inputs</b>, calculate the computing time for all of them, then divide by their number', 'ناخد <b>كل الـ inputs الممكنة</b> ونحسب وقتهم كلهم، ونقسم على عددهم']], ['Best', ['the <b>lower bound</b>; the case that causes the <b>minimum number of operations</b>. Linear search: x is at the <b>first location</b>, O(1), also Θ(1)', 'الـ <b>lower bound</b>، وهي الحالة اللي بتعمل <b>أقل عدد عمليات</b>. في الـ linear search: الـ x في <b>أول مكان</b>، <bdi dir="ltr">O(1)</bdi> وكمان <bdi dir="ltr">Θ(1)</bdi>']]], { nohead: true }),
          grow(), watch('The slide gives "search for 25" as the missing element, but 25 is the last one in its array. Both cost n comparisons: O(n). ‡', 'السلايد مدي "دور على 25" على إنه مش موجود، بس الـ 25 آخر عنصر. في الحالتين n مقارنة: <bdi dir="ltr">O(n)</bdi>. ‡')),

        pg(null, mq('q-max', /maximum amount of time an algorithm takes/)),
        pg(null, mq('q-best', /best case for linear search/)),

        pg(null, fig('al-1-instances', 'Seven inputs, three lines', 'سبع inputs وتلات خطوط')),

        pg(null,
          html`<${Fireside} sub=${t('Tonight: Worst Case and Average Case', 'الليلة: الـ Worst Case والـ Average Case')} />`,
          html`<${Chat} names=${['Worst', 'Average']} lines=${A ? [[0, 'أغلب الوقت الناس <b>بتستخدمني أنا</b>.'], [1, 'بس أنا أقرب للي بيحصل كل يوم.'], [0, 'طب إيه احتمال كل input؟'], [1, 'آه... محتاج <b>الـ probability distribution</b>. ومش دايمًا معروف.'], [0, 'عشان كده <b>نادرًا</b> ما حد بيحسبك.'], [1, 'وإنت متشائم زيادة.'], [0, 'في مراقبة الطيران وأنظمة الأسلحة <b>لازم يعرفوني</b>.'], [1, 'ماشي. والـ best case؟'], [0, 'ده <b>bogus</b>: ضمان الـ lower bound مش بيدي معلومة.']] : [[0, 'Most of the time people <b>use me</b>.'], [1, 'But I am closer to an ordinary day.'], [0, 'And how likely is each input?'], [1, 'Well... I need the <b>probability distribution</b>. It is not always known.'], [0, 'So you are <b>rarely done</b>.'], [1, 'And you are a pessimist.'], [0, 'In air traffic control and weapon systems they <b>must know me</b>.'], [1, 'Fine. And the best case?'], [0, '<b>Bogus.</b> Guaranteeing a lower bound gives no information.']]} />`),

        pg(t('Asymptotic notations', 'الـ asymptotic notations'),
          h1('Three symbols', 'تلات رموز'),
          tb('34px 1fr 1fr', [['', t('Bound', 'الـ bound'), t('Case', 'الحالة')], ['O', ['<b>upper</b> bound', 'الـ <b>upper</b> bound'], ['<b>worst</b> case', 'الـ <b>worst</b> case']], ['Ω', ['<b>lower</b> bound', 'الـ <b>lower</b> bound'], ['<b>best</b> case', 'الـ <b>best</b> case']], ['Θ', ['lower <b>and</b> upper bound', 'الـ lower <b>والـ</b> upper bound'], ['worst case <b>and</b> best case', 'الـ worst <b>والـ</b> best case']]]),
          small('Their names: <b>Big O</b>, <b>omega</b> and <b>theta</b>.', 'أساميهم: <b>Big O</b> و <b>omega</b> و <b>theta</b>.'),
          def('<b>O(n)</b> is the <b>formal way to express the upper bound</b> of an algorithm\'s running time. It measures the worst case time complexity, or the <b>longest amount of time</b> an algorithm can possibly take to complete.', 'الـ <bdi dir="ltr"><b>O(n)</b></bdi> هي <b>الطريقة الـ formal للتعبير عن الـ upper bound</b> لوقت التشغيل. بتقيس الـ worst case، أو <b>أطول وقت</b> ممكن الـ algorithm ياخده.'),
          grow(), hand('O is a ceiling, Ω is a floor, Θ is both. (Ours)', 'الـ O سقف، والـ Ω أرضية، والـ Θ الاتنين. (من عندنا)')),

        pg(null, h2('The figure on the slide', 'رسمة السلايد'),
          small('The older slides draw <b>f(n)</b> between <b>two dashed curves of g(n)</b>, starting from a point <b>k</b> on the n axis. Below = lower bound, above = upper bound. Only values of n after k matter.', 'السلايدات القديمة راسمة <bdi dir="ltr"><b>f(n)</b></bdi> ماشية بين <b>منحنيين متقطعين لـ <bdi dir="ltr">g(n)</bdi></b> من أول نقطة <b>k</b>. اللي تحت lower bound، واللي فوق upper bound. والمهم بس اللي بعد k.'),
          small('In symbols (standard form ‡, k is called n0):', 'بالرموز (الشكل المشهور ‡، والـ k اسمها n0):'),
          tb('34px 1fr', [['O', 'f(n) ≤ c·g(n)'], ['Ω', 'c·g(n) ≤ f(n)'], ['Θ', 'c1·g(n) ≤ f(n) ≤ c2·g(n)']], { nohead: true, ltr: true }),
          small('for <b>every</b> n ≥ n0, with a constant c &gt; 0.', 'والشرط ده لازم يتحقق <b>مع كل</b> <bdi dir="ltr">n ≥ n0</bdi>، والـ c رقم ثابت أكبر من صفر.')),

        pg(null, fig('al-1-bounds', 'Choose c, find n0', 'اختار c وشوف n0')),

        pg(null, pencil(t('Find n0 by hand', 'هات n0 بإيدك'), 'f(n) = 2n + 3 and g(n) = n. (Our example.)', 'عندك <bdi dir="ltr">f(n) = 2n + 3</bdi> و <bdi dir="ltr">g(n) = n</bdi>. (مثال من عندنا.)'),
          check('c-n1', X('1. With c = 3: from which n is 2n + 3 ≤ 3n?', 'السؤال الأول: مع <bdi dir="ltr">c = 3</bdi>، من أول أنهي n الشرط <bdi dir="ltr">2n + 3 ≤ 3n</bdi> يتحقق؟'), 'Take 2n away: 3 ≤ n. So <b>n0 = 3</b>. Check: n = 3 gives 9 ≤ 9, and n = 2 gives 7 ≤ 6, false.', 'اطرح 2n من الناحيتين: <bdi dir="ltr">3 ≤ n</bdi>، يعني <bdi dir="ltr"><b>n0 = 3</b></bdi>. وللتأكد: عند 3 يطلع <bdi dir="ltr">9 ≤ 9</bdi>، وعند 2 يطلع <bdi dir="ltr">7 ≤ 6</bdi> وده غلط.'),
          check('c-n2', X('2. With c = 5?', 'السؤال التاني: ومع <bdi dir="ltr">c = 5</bdi>؟'), '3 ≤ 3n, so <b>n0 = 1</b>. A larger c, an earlier n0. Both prove O(n).', 'يطلع <bdi dir="ltr">3 ≤ 3n</bdi>، يعني <bdi dir="ltr"><b>n0 = 1</b></bdi>. كل ما c تكبر، n0 تيجي بدري. والاتنين بيثبتوا <bdi dir="ltr">O(n)</bdi>.'),
          check('c-n3', X('3. With c = 2?', 'السؤال التالت: ومع <bdi dir="ltr">c = 2</bdi>؟'), '3 ≤ 0: <b>never</b>. But 2n ≤ 2n + 3 always holds, so c = 2 proves the lower bound, Ω(n).', 'يطلع <bdi dir="ltr">3 ≤ 0</bdi>: <b>عمره ما يتحقق</b>. بس <bdi dir="ltr">2n ≤ 2n + 3</bdi> صح دايمًا، يعني نفس الـ c بتثبت الـ lower bound، <bdi dir="ltr">Ω(n)</bdi>.'),
          grow(), hand('O(n) and Ω(n) together: Θ(n).', 'لو الاتنين اتحققوا مع بعض تبقى Θ.')),

        pg(null, h2('Using them', 'نستخدمهم إزاي'),
          tb('1fr 62px 62px 62px', [['', 'best', 'worst', 'one Θ'], ['Linear search', 'Ω(1)', 'O(n)', '-'], ['arrayMax', 'Ω(n)', 'O(n)', 'Θ(n)']], { ltr: true }),
          small('An algorithm whose best and worst cases have the <b>same order</b> can be given one Θ. arrayMax always makes <b>n - 1</b> comparisons, whatever the data.', 'لو الـ best والـ worst ليهم <b>نفس الـ order</b> بنكتب Θ واحدة. الـ arrayMax دايمًا بيعمل <bdi dir="ltr"><b>n - 1</b></bdi> مقارنة مهما كانت الداتا.'),
          html`<${Dumb} qa=${A ? [['السلايد كاتب الـ best case مرة <bdi dir="ltr">Ω(1)</bdi> ومرة <bdi dir="ltr">O(1)</bdi> و <bdi dir="ltr">Θ(1)</bdi>. أنهي صح؟', 'كلهم. بالمعنى الدقيق الرموز دي حدود لأي function، وممكن تتكتب لأي حالة. ‡ <b>في الامتحان اربطهم زي السلايد:</b> الـ O للـ worst والـ Ω للـ best.'], ['ليه الـ linear search مالهاش Θ واحدة؟', 'لأن أحسن حالة 1 وأسوأ حالة n، والاتنين مش نفس الـ order.']] : [['The slides write the best case as Ω(1), O(1) and Θ(1). Which is right?', 'All. Strictly, the symbols are bounds on a function and can be written for any case. ‡ <b>In the exam pair them as the slides do:</b> O with worst, Ω with best.'], ['Why has linear search no single Θ?', 'Its best case is 1 and its worst is n: not the same order.']]} />`),

        pg(null, mq('q-purp', /purpose of asymptotic notation/)),

        pg(t('Common orders', 'الـ orders المشهورة'),
          h2('From slow growth to fast growth', 'من الأبطأ للأسرع في الزيادة'),
          tb('1fr 1fr', [['Name', 'Order'], ['constant', 'O(1)'], ['logarithmic', 'O(log n)'], ['linear', 'O(n)'], ['n log n', 'O(n log n)'], ['quadratic', 'O(n<sup>2</sup>)'], ['cubic', 'O(n<sup>3</sup>)'], ['polynomial', 'n<sup>O(1)</sup>'], ['exponential', '2<sup>O(n)</sup>']], { ltr: true }),
          small('Slow growth = a <b>fast</b> algorithm. The next chapter shows how to find the order by counting steps.', 'زيادة بطيئة يعني algorithm <b>سريع</b>. والفصل الجاي هنطلع الـ order بعدّ الخطوات.'),
          grow(), hand('Learn this list in order.', 'احفظ القايمة دي بالترتيب.')),

        pg(null, fig('al-1-growth', 'The growth race', 'سباق النمو')),

        pg(t('Exam corner', 'ركن الامتحان'),
          wq('w-not', 'Exam 2024/2025, 5 marks', 'Describe Asymptotic Notation.', ['The execution time depends on the instruction set, processor speed, disk I/O speed, etc. So we estimate the efficiency <b>asymptotically</b>: how the time grows with n.', '<b>O (Big Oh):</b> the upper bound, the worst case, the longest amount of time.', '<b>Ω (Omega):</b> the lower bound, the best case.', '<b>Θ (Theta):</b> the lower and the upper bound together.', '<b>Example, linear search:</b> best Ω(1), the key is first; worst O(n), the key is last or not found.', '<b>Common orders:</b> O(1), O(log n), O(n), O(n log n), O(n<sup>2</sup>), O(n<sup>3</sup>), O(2<sup>n</sup>).'])),

        pg(null,
          wq('w-ana', 'Exam 2023/2024 (CS205), 5 marks', 'Describe Asymptotic Analysis.', ['<b>Definition:</b> defining the mathematical foundation (framing) of the run-time performance of an algorithm, in mathematical units of computation.', '<b>Input bound:</b> with no input it works in constant time. All other factors are constant.', '<b>Best case:</b> minimum time. <b>Average case:</b> average time. <b>Worst case:</b> maximum time.', '<b>Notations:</b> O upper bound, Ω lower bound, Θ both.', '<b>Example, linear search:</b> best Ω(1), worst O(n). Most of the time we do the worst case.'], 'السؤال هنا عن <b>analysis</b>: ابدأ بالتعريف والحالات التلاتة، وبعدهم الرموز.')),

        pg(null, pencil(t('Best, worst or neither?', 'أنهي حالة؟'), 'B = best, W = worst, A = average.', 'اختار B للـ best و W للـ worst و A للـ average.'),
          html`<${Sort} id="s-bw" bins=${[['B', 'Best'], ['W', 'Worst'], ['A', 'Average']]} items=${[['Upper bound', 1], ['Ω', 0], ['Probability distribution', 2], ['Called bogus', 0], ['(n+1)/2 comparisons', 2], ['Rarely done', 2]].map(([s, b]) => [D(s), b])} />`,
          grow(), hand('"Notation" asks for the three symbols. "Analysis" asks for the definition and the three cases first.', 'لو السؤال notation اكتب التلات رموز. ولو analysis ابدأ بالتعريف والتلات حالات.')),

        pg(t('Bullet points', 'الخلاصة'), html`<${Bullets} items=${A ? ['الـ algorithm: خطوات بترتيب معين عشان نوصل للـ output المطلوب.', 'الـ correct صح مع <b>كل</b> input، والـ efficient أقل وقت ومساحة.', 'الخصائص 6: unambiguous و input (صفر أو أكتر) و output (واحد أو أكتر) و finiteness و feasibility و independent.', 'الـ analysis بيتوقع التكلفة، والـ design بيعمل الحل.', 'في الـ pseudocode السهم بيخزن، واليساوي بيقارن.', 'الـ a priori نظري قبل التنفيذ، والـ a posterior عملي بعده.', 'الـ linear search: أحسن حالة 1، وأسوأ حالة n، والمتوسط <bdi dir="ltr">(n+1)/2</bdi>.', 'الـ O للـ upper والـ worst، والـ Ω للـ lower والـ best، والـ Θ للاتنين.'] : ['Algorithm: instructions executed in a certain order to get the desired output.', 'Correct = right for <b>every</b> input. Efficient = least time and space.', 'Six characteristics: unambiguous, input (0 or more), output (1 or more), finiteness, feasibility, independent.', 'Analysis predicts the cost. Design creates the solution.', 'In pseudocode ← stores and = compares.', 'A priori: theoretical, before. A posterior: empirical, after.', 'Linear search: best 1, worst n, average (n+1)/2.', 'O = upper, worst. Ω = lower, best. Θ = both.']} />`),

        pg(null, html`<div className="hf-end">
            <${H1}>${t('You count steps now.', 'بقيت بتعد الخطوات.')}</${H1}>
            <${P}>${t('Best case: you know it all. Worst case: one more read, and it is still O(1) chapters.', 'أحسن حالة: فاهم كل حاجة. أسوأ حالة: قراية كمان، وبرضه فصل واحد.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [1], t: Date.now() } }}>${t('Take the Lecture 1 quiz', 'حل كويز المحاضرة 1')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 1, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 1, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}></div>`)
      ].map((x, i, all) => i === all.length - 1 ? Object.assign(x, { center: true }) : x);
    }
  };
})();
