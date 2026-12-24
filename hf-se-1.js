// Head First chapter for Software Engineering Lecture 1 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Every fact comes from the lecture's notes (‡ = not written like this on the slides); analogies and scenes marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.se = H.chapters.se || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-se1')) {
    const s = document.createElement('style'); s.id = 'hf-css-se1';
    s.textContent = `
.hfb .hf-se1-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-se1-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-se1-tb > span.h{ font:800 13px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-se1-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-se1-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-se1-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-se1-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-se1-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-se1-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-se1-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-se1-two p{ line-height:1.55; }
.hfb .hf-se1-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:sde1; }
.hfb .hf-se1-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.36; color:var(--ink); counter-increment:sde1; }
.hfb .hf-se1-ol li::before{ content:counter(sde1); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-se1-ol[dir="rtl"] li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-se1-ol[dir="rtl"] li::before{ left:auto; right:0; top:2px; }
.hfb .hf-se1-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:6px; background:var(--paper); }
.hfb .hf-se1-tabs{ display:flex; gap:4px; }
.hfb .hf-se1-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-se1-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-se1-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-se1-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-se1-scn{ margin:0; min-height:58px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-se1-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-se1-pick{ display:grid; gap:3px; }
.hfb .hf-se1-pick button{ font:600 13.5px/1.2 var(--body); min-height:30px; padding:3px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:left; }
.hfb .hf-se1-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-se1-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-se1-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:38px; } .hf-ar .hf-se1-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-se1-pre{ margin:0; font:600 13px/1.45 var(--mono); white-space:pre; color:var(--ink); background:var(--hf-grey); padding:7px 9px; border-radius:6px; overflow:hidden; text-align:left; direction:ltr; }
`;
    document.head.appendChild(s);
  }

  // a short game: read a scene, pick the right name; every answer explains itself
  function Game({ id, choices, scenes, ask }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {});
    const s = scenes[k], p = pick[k], right = scenes.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-se1-game hf-in">
      <div className="hf-se1-tabs" dir="ltr" role="group" aria-label="Scenes">${scenes.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Scene ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-se1-scn">${H.K.T(ar ? s.ar : s.en)}</p>
      <div className="hf-se1-pick" dir="ltr">${choices.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-se1-fb">${H.K.T(p == null ? ask[ar ? 1 : 0] : ar ? (p === s.a ? 'صح! ' : 'مش ده. بص على الأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w)}</p>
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
    const OL = ({ items, ltr }) => html`<ol className="hf-se1-ol hf-in" dir=${A && !ltr ? 'rtl' : 'ltr'}>${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
    return {
      A, t, X, small,
      pg: (sec, ...el) => ({ el: React.createElement(React.Fragment, null, ...el), sec }),
      h1: (en, ar) => html`<${K.H1}>${t(en, ar)}</${K.H1}>`, h2: (en, ar) => html`<${K.H2}>${t(en, ar)}</${K.H2}>`,
      p: (en, ar) => html`<${K.P}>${X(en, ar)}</${K.P}>`, def: (en, ar) => html`<${K.Def}>${X(en, ar)}</${K.Def}>`,
      hand: (en, ar, red) => html`<${K.Hand} red=${red}>${t(en, ar)}</${K.Hand}>`, grow: () => html`<${K.Grow} />`, gap: h => html`<${K.Gap} h=${h} />`,
      brain: (en, ar) => box('brain', en, ar), watch: (en, ar) => box('watch', en, ar), relax: (en, ar) => box('relax', en, ar), pencil: (title, en, ar) => box('pencil', en, ar, title),
      say: (who, en, ar, flip) => html`<${K.Talk} who=${who} flip=${!!flip}>${X(en, ar)}</${K.Talk}>`,
      ol: (en, ar) => html`<${OL} items=${A && ar ? ar : en} ltr=${!ar} />`, ul: (en, ar) => html`<${K.UL} items=${A ? ar : en} />`,
      tb: (cols, rows, o = {}) => html`<div className="hf-se1-tb hf-in" dir=${o.ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${!o.nohead && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(Array.isArray(c) ? t(c[0], c[1]) : c)}</span>`))}</div>`,
      two: (a, b) => html`<div className="hf-se1-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${X(a[1], a[2])}</p></div><div><b className="t">${T(b[0])}</b><p>${X(b[1], b[2])}</p></div></div>`,
      fig: (name, en, ar) => html`<${K.Fig} name=${name} head=${t(en, ar)} />`, pre: lines => html`<pre className="hf-se1-pre hf-in" dir="ltr">${lines.join('\n')}</pre>`,
      mq: (id, re) => html`<${Box} kind="exam">${ask(id, re, true)}</${Box}>`, pq: (id, re) => html`<${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${ask(id, re, false)}</${Box}>`,
      // a written exam question: papers, the question, then a model answer to compare with (English, as in the exam)
      wq: (id, src, q, ans, hintAr) => html`<${Box} kind="exam"><div className="hf-mcq"><p className="src" dir="ltr">${src}</p><p className="q" dir="ltr">${T(q)}</p></div>
        <${Reveal} id=${id} label=${t('I wrote mine. Show a model answer', 'كتبت إجابتي. ورّيني إجابة نموذجية')}><${OL} items=${ans} ltr=${true} />${A && hintAr ? html`<${K.Gap} h=${5} />` : null}${A && hintAr ? html`<${K.P} small=${true}>${T(hintAr)}</${K.P}>` : null}</${Reveal}></${Box}>`,
      check: (id, q, en, ar) => html`<div><p className="hf-p small" dir="ltr"><b>${q}</b></p><${Reveal} id=${id}>${small(en, ar)}</${Reveal}></div>`,
      D: s => '<bdi dir="ltr">' + s + '</bdi>'
    };
  }

  H.chapters.se[1] = {
    title: 'Introduction to Software Engineering', kicker: 'Chapter 1', run: 'what is software engineering',
    ar: { title: 'مقدمة في الـ Software Engineering', kicker: 'الفصل 1', run: 'يعني إيه software engineering' },
    pages(K, kit) {
      const { A, t, X, small, pg, h1, h2, p, def, hand, grow, gap, brain, watch, relax, pencil, say, ol, ul, tb, two, fig, pre, mq, D } = tools(K, kit, 1);
      const { Gap, H1, Sort, Match, Dumb, Bullets, Fireside, Chat, Interview, Go, P, Reveal, Box } = K;
      // a written question in our words: the answer is compared with a model, and nothing says "past exam"
      const ww = (id, q, ans, h) => html`<${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}><p className="hf-p small" dir="ltr"><b>${q}</b></p>
        <${Reveal} id=${id} label=${t('I wrote mine. Show a model answer', 'كتبت إجابتي. ورّيني إجابة نموذجية')}>${ol(ans)}${A && h ? html`<${Gap} h=${5} />` : null}${A && h ? small('', h) : null}</${Reveal}></${Box}>`;
      return [
        pg(t('Before we start', 'قبل ما نبدأ'),
          h2('How this chapter works', 'الفصل ده ماشي إزاي؟'),
          small('Many questions come from this lecture, and most ask for a <b>definition</b> or <b>one item of a list</b>. So we learn each list with a picture or a game.', 'المحاضرة دي بييجي منها أسئلة كتير، وأغلبها <b>تعريف</b> أو <b>حاجة من قايمة</b>. عشان كده كل قايمة هنا معاها رسمة أو لعبة.'),
          small('<b>The road:</b>', '<b>خريطة الفصل:</b>'),
          ol(['Software and software engineering', 'Two tools against complexity', 'The crisis, and why we need engineering', 'Products, and the neighbour fields', 'The four activities of the process', 'What good software looks like', 'Cost, challenges, web and history'], ['الـ software والـ software engineering', 'طريقتين ضد التعقيد', 'الأزمة، وليه محتاجين هندسة', 'أنواع المنتجات، والمجالات القريبة', 'الأنشطة الأربعة في الـ process', 'شكل السوفتوير الكويس', 'التكلفة والتحديات والويب والتاريخ']),
          grow(), hand('‡ = not written like this on the slides. "Ours" = our own example.', 'علامة ‡ يعني مش مكتوبة كده في السلايدز، و"من عندنا" يعني مثال بتاعنا.')),

        pg(t('What is software engineering?', 'يعني إيه software engineering؟'),
          html`<div className="hf-open hf-in"><div className="hf-chap"><span className="n">1</span><span className="t">${A ? html`الفصل الأول<br/>المقدمة` : html`Chapter one<br/>Introduction`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('It Works on My Laptop. Now What?', 'شغال على اللابتوب بتاعي. وبعدين؟')}</${H1}></div>`,
          say('dev', 'I wrote the registration page in one night. It works!', 'كتبت صفحة التسجيل في ليلة واحدة. وشغالة!'),
          say('mgr', 'Great. Now 20,000 students, five years, a budget and a deadline.', 'ممتاز. دلوقتي 20,000 طالب، وخمس سنين، وميزانية، وميعاد تسليم.', true),
          p('The night was <b>programming</b>. Everything the manager added is <b>software engineering</b>.', 'الليلة دي كانت <b>programming</b>. وكل اللي المدير زوّده هو <b>software engineering</b>.'),
          grow(), hand('The story is ours. The registration system will stay with us.', 'القصة من عندنا، ونظام التسجيل هيفضل معانا.')),

        pg(null,
          h1('Two words, one field', 'كلمتين ومجال واحد'),
          def('<b>Software</b> is more than just code: <b>executable programming code, associated libraries, and documentation</b>.', 'الـ <b>software</b> مش كود بس: <b>كود بيتنفذ، ومعاه الـ libraries بتاعته، والـ documentation</b>.'),
          small('A <b>software product</b> is software created for a <b>specific requirement</b>.', 'الـ <b>software product</b> سوفتوير معمول عشان <b>requirement محدد</b>.'),
          def('<b>Engineering</b> is developing products using <b>well-defined, scientific principles and methods</b>.', 'الـ <b>engineering</b> إنك تطوّر منتج <b>بمبادئ وطرق علمية ومحددة كويس</b>.'),
          small('Put them together: an <b>engineering branch</b> that develops software products using scientific <b>principles, methods and procedures</b>. The result is <b>efficient and reliable</b> software.', 'اجمعهم: <b>فرع من الهندسة</b> بيطوّر منتجات سوفتوير <b>بمبادئ وطرق وخطوات</b> علمية. والنتيجة سوفتوير <b>كفء ويتعمد عليه</b>.'),
          grow(), hand('Efficient + reliable: the two words of the result.', 'النتيجة كلمتين: efficient و reliable.')),

        pg(null,
          h2('The IEEE definition: learn it by heart', 'تعريف الـ IEEE: احفظه بالنص'),
          def('"The application of a <b>systematic, disciplined, quantifiable</b> approach to the <b>development, operation and maintenance</b> of software."', 'التعريف بالإنجليزي زي ما بيتكتب:<span class="ltr">"The application of a <b>systematic, disciplined, quantifiable</b> approach to the <b>development, operation and maintenance</b> of software."</span>'),
          two([t('How? 3 words', 'إزاي؟ 3 كلمات'), 'systematic<br>disciplined<br>quantifiable', 'منهج منظم<br>ومنضبط<br>وقابل للقياس'], [t('To what? 3 words', 'على إيه؟ 3 كلمات'), 'development<br>operation<br>maintenance', 'التطوير<br>والتشغيل<br>والصيانة']),
          small('It is also a <b>systematic collection of past experiences</b>, arranged into <b>methodologies and guidelines</b>.', 'وكمان هي <b>تجميع منظم لخبرات اللي قبلنا</b>، على شكل <b>منهجيات وإرشادات</b>.'),
          brain('Does a 20-line program need all this?', 'هل برنامج من 20 سطر محتاج كل ده؟'),
          html`<${Reveal} id="r-small">${small('<b>Small programs might not need</b> it. <b>Large software products absolutely require it</b>, to get good quality <b>cost-effectively</b>.', '<b>البرنامج الصغير ممكن ميحتاجش</b>. أما <b>المنتج الكبير فلازم</b>، عشان جودة كويسة <b>بتكلفة معقولة</b>.')}</${Reveal}>`),

        pg(null,
          h2('Three more definitions', 'تلات تعريفات كمان'),
          tb('94px 1fr', [['Lab', ['an area of <b>applied computer science</b> that <b>designs, develops, tests and maintains</b> software applications using defined engineering <b>processes and best practices</b>', 'مجال من <b>علوم الحاسب التطبيقية</b> بيصمم ويطوّر ويختبر ويصين التطبيقات <b>بخطوات هندسية وأفضل الممارسات</b>']], ['Sommerville', ['an engineering discipline concerned with <b>all aspects of software production</b>, from the early stages of specification to maintenance after the system has gone into use', 'تخصص هندسي مسؤول عن <b>كل جوانب إنتاج السوفتوير</b>، من أول الـ specification لحد الصيانة']], ['Older slides', ['applies the principles of <b>computer science and mathematics</b> to achieve <b>cost-effective solutions</b> to software problems', 'بيطبق <b>علوم الحاسب والرياضيات</b> عشان <b>حلول موفرة</b> لمشاكل السوفتوير']]], { nohead: true }),
          grow(), hand('Key words: best practices, all aspects, cost-effective.', 'كلمات السر: best practices وبعدها all aspects وبعدها cost-effective.')),

        pg(null, mq('q-what', /^What is Software Engineering/)),
        pg(null, mq('q-cost', /applies the principles of computer science and mathematics/)),

        pg(t('What is software?', 'يعني إيه software؟'),
          h1('Open the word "software"', 'افتح كلمة software'),
          pre(['           Software', '     /        |        \\', 'Programs    Data   Documentation', '                     /      \\', '                 System    User']),
          def('<b>IEEE 1988 (older slides):</b> "computer programs, procedures, and possibly associated <b>documentation and data</b> pertaining to the <b>operation of a computer system</b>".', 'تعريف <b>IEEE 1988</b> من السلايدات القديمة:<span class="ltr">"computer programs, procedures, and possibly associated <b>documentation and data</b> pertaining to the <b>operation of a computer system</b>"</span>'),
          small('<b>Output of software engineering:</b> not programs only, but <b>programs and all documentation</b> required for <b>installing, using, developing and maintaining</b> them.', '<b>ناتج الـ software engineering</b> مش برامج بس، دي <b>برامج ومعاها كل الـ documentation</b> اللي محتاجها عشان <b>تسطّبها وتستخدمها وتطوّرها وتصينها</b>.')),

        pg(null, fig('se-1-parts', 'Tap the parts until the definition is complete', 'دوس على الأجزاء لحد ما التعريف يكمل')),
        pg(null, mq('q-def', /^Software is defined as _/)),
        pg(null, mq('q-ieee', /^Software is defined as computer programs/)),

        pg(null,
          h2('System software, and a factory', 'الـ system software، والمصنع'),
          small('<b>System software</b> is a <b>computer program</b> too. It runs and manages the computer itself, for example an operating system ‡.', 'الـ <b>system software</b> هو كمان <b>computer program</b>. بيشغّل ويدير الجهاز نفسه، زي نظام التشغيل ‡.'),
          mq('q-sys', /^What is system software/)),
        pg(null,
          small('Software is <b>developed</b>. It is <b>not manufactured</b> like other engineering products.', 'السوفتوير <b>بيتطوّر</b>، ومش <b>بيتصنّع</b> زي باقي المنتجات الهندسية.'),
          mq('q-man', /can be manufactured/),
          grow(), small('<b>Shaw, 1989, engineering:</b> the systematic application of <b>scientific knowledge</b> in creating and building <b>cost-effective solutions to practical problems</b> in the service of humankind.', 'تعريف <b>Shaw</b> للهندسة سنة 1989: تطبيق منظم <b>للمعرفة العلمية</b> عشان نبني <b>حلول موفرة لمشاكل عملية</b> في خدمة الناس.')),

        pg(t('Reducing complexity', 'تقليل التعقيد'),
          h1('Two weapons against complexity', 'سلاحين ضد التعقيد'),
          small('Complexity and difficulty grow <b>exponentially</b> as commercial software gets larger. <b>Two key techniques</b> manage that growth:', 'التعقيد والصعوبة بيزيدوا <b>بشكل أُسّي</b> كل ما السوفتوير يكبر. وفيه <b>طريقتين أساسيتين</b> بيسيطروا على ده:'),
          def('<b>Abstraction</b> simplifies a problem by <b>omitting irrelevant details</b>, focusing only on what is <b>relevant to a specific purpose</b>. The omitted details are considered at the <b>next lower level</b>.', 'الـ <b>abstraction</b> بتبسّط المشكلة لما <b>تشيل التفاصيل اللي مش مهمة</b> وتركز على <b>اللي يخص الهدف</b>. والتفاصيل دي بترجع لها في <b>المستوى اللي تحته</b>.'),
          def('<b>Decomposition</b> divides a complex problem into <b>several smaller, independent problems</b>. Their solutions are then <b>combined</b>.', 'الـ <b>decomposition</b> بتقسم المشكلة <b>لمشاكل أصغر ومستقلة</b>، وبعدها <b>تجمّع الحلول</b>.'),
          grow(), hand('Effective decomposition minimizes interactions.', 'التقسيم الشاطر بيقلل التعامل بين الأجزاء.')),

        pg(null, fig('se-1-cut', 'Where you cut changes the number of links', 'مكان القطع بيغيّر عدد الروابط')),

        pg(null, pencil(t('Abstraction or decomposition?', 'الـ abstraction ولا الـ decomposition؟'), 'A = omit details, D = divide into parts. (Our examples.)', 'اختار A لو شلنا تفاصيل، و D لو قسمنا أجزاء. (الأمثلة من عندنا.)'),
          html`<${Sort} id="s-abs" bins=${[['A', 'Abstraction'], ['D', 'Decomposition']]} items=${[[t('Show a course as code, name, seats only', 'المادة كود واسم وعدد أماكن بس'), 0], [t('Login, course list, registration, payment', 'دخول وقايمة مواد وتسجيل ودفع'), 1], [t('Ignore how the record is stored on disk', 'تتجاهل طريقة التخزين على الـ disk'), 0], [t('Give each team one independent part', 'كل فريق ياخد جزء مستقل'), 1], [t('Combine the solutions at the end', 'تجمّع الحلول في الآخر'), 1], [t('Details wait for the next lower level', 'التفاصيل تستنى المستوى اللي تحته'), 0]]} />`),

        pg(t('The software crisis', 'أزمة السوفتوير'),
          h1('The software crisis', 'أزمة السوفتوير'),
          say('clock', 'We were always late.', 'كنا دايمًا متأخرين.'),
          say('bug', 'And I was in every release.', 'وأنا كنت موجود في كل release.', true),
          small('<b>Software development crisis:</b> projects were', '<b>أزمة تطوير السوفتوير</b>، المشاريع كانت:'),
          ol(['late', 'over budget', 'unreliable', 'difficult to maintain', 'performing poorly'], ['متأخرة <bdi dir="ltr">(late)</bdi>', 'أغلى من الميزانية <bdi dir="ltr">(over budget)</bdi>', 'مش موثوقة <bdi dir="ltr">(unreliable)</bdi>', 'صعبة في الصيانة <bdi dir="ltr">(difficult to maintain)</bdi>', 'أداؤها ضعيف <bdi dir="ltr">(performing poorly)</bdi>']),
          grow(), small('<b>Therefore:</b> a <b>well-disciplined approach</b> to software development and management is necessary. This is called <b>engineering</b>.', '<b>النتيجة</b>: لازم <b>طريقة منضبطة</b> في تطوير وإدارة السوفتوير. وده اسمه <b>engineering</b>.')),

        pg(null,
          h2('Three failures from the slides', 'تلات حوادث من السلايدات'),
          small('Errors in computer software can have <b>devastating effects</b>.', 'أخطاء السوفتوير ممكن تعمل <b>كوارث</b>.'),
          tb('78px 1fr', [['1992 London Ambulance', ['<b>Overloaded.</b> It lost track of the ambulances, sent several units to some places and none to others, and generated many exception messages. <b>46 deaths</b>.', '<b>حمل زيادة (overload)</b>. النظام تاه عن أماكن العربيات، وبعت كذا عربية لمكان ومفيش لمكان تاني، وطلّع رسايل كتير. <b>46 حالة وفاة</b>.']], ['1996 Ariane 5', ['<b>Overflow:</b> a 64-bit number into a 16-bit space. 10 years and $7 billion, then a crash after <b>36.7 seconds</b>.', '<b>خطأ overflow</b>: رقم <bdi dir="ltr">64-bit</bdi> في مكان <bdi dir="ltr">16-bit</bdi>. شغل 10 سنين و 7 مليار دولار، والصاروخ وقع بعد <b>36.7 ثانية</b>.']], ['2009 UK flights', ['A <b>glitch</b> in an air traffic control system in Scotland (Saturday 3 October, London). They used <b>backup equipment</b>; fixed a few hours later. Dozens of flights delayed, no safety issue.', '<b>عطل</b> في نظام مراقبة جوية في اسكتلندا (السبت 3 أكتوبر). رجعوا <b>للأجهزة الاحتياطي</b> واتصلح بعد كام ساعة. عشرات الرحلات اتأخرت، ومفيش خطر على السلامة.']]], { nohead: true }),
          grow(), hand('Overload, overflow, glitch.', 'بالترتيب: overload وبعدها overflow وبعدها glitch.')),

        pg(null, fig('se-1-overflow', 'Four numbers go into 16 bits', 'أربع أرقام داخلين في مكان ضيق')),

        pg(null, pencil(t('Which failure is it?', 'أنهي حادثة؟'), 'Match each clue with its example.', 'وصّل كل معلومة بالحادثة بتاعتها.'),
          html`<${Match} id="m-fail" left=${A ? ['خطأ overflow', 'وقع بعد 36.7 ثانية وكلّف 7 مليار', '46 حالة وفاة', 'رجعوا للأجهزة الاحتياطي', 'مفيش عربيات راحت لأماكن'] : ['64-bit number, 16-bit space', '36.7 seconds, $7 billion', '46 deaths', 'Backup equipment was used', 'No unit sent to some places'].map(D)} right=${['London Ambulance (result)', 'UK flights 2009', 'Ariane 5 (error)', 'London Ambulance (error)', 'Ariane 5 (result)']} answer=${[2, 4, 0, 1, 3]} />`),

        pg(null, mq('q-bugs', /^Why do bugs and failures/),
          small('Developers make mistakes. Companies set the plans, times and requirements ‡.', 'المطور بيغلط، والشركة هي اللي بتحط الخطة والوقت والمتطلبات ‡.')),

        pg(t('Why it is essential', 'ليه ضرورية؟'),
          h1('Five challenges', 'خمس تحديات'),
          small('The need arises from <b>rapid changes in user requirements</b> and in the <b>environments</b> of the software. Software engineering is a <b>scientific process</b> to manage:', 'الاحتياج جه من <b>التغيير السريع في طلبات المستخدمين</b> وفي <b>البيئة</b>. والـ software engineering <b>طريقة علمية</b> نواجه بيها:'),
          tb('92px 1fr', [['Large software', ['a house requires more than bricks; big projects need a process for scale and complexity', 'البيت محتاج أكتر من طوب، والمشروع الكبير محتاج طريقة علمية']], ['Scalability', ['without it, scaling is <b>harder than recreating</b> the software', 'من غيرها التكبير <b>أصعب من إنك تعمله من الأول</b>']], ['Cost', ['hardware costs decreased; software <b>remains expensive</b> without proper processes', 'الـ hardware رخص، والسوفتوير <b>لسه غالي</b> من غير نظام']], ['Dynamic nature', ['software <b>constantly evolves</b> with user environments', 'السوفتوير <b>بيتغير دايمًا</b> مع بيئة المستخدم']], ['Quality management', ['a structured process ensures a <b>higher-quality</b> product', 'الطريقة المنظمة بتطلّع <b>جودة أعلى</b>']]], { nohead: true })),

        pg(null, fig('se-1-essential', 'Is this choice on the list?', 'الاختيار ده في القايمة؟')),
        pg(null, mq('q-ess', /^Software Engineering is Essential/),
          watch('<b>Large</b> software and <b>dynamic</b> nature. "Small" and "static" are the opposites.', 'القايمة فيها <b>large</b> و <b>dynamic</b>. أما small و static فعكسهم.')),

        pg(null,
          h2('Lab 1: five reasons it is important', 'اللاب الأول: خمس أسباب للأهمية'),
          ol(['It <b>improves software quality</b>: structured processes, fewer bugs, better performance.', 'It <b>manages complexity</b>.', 'It <b>saves time and cost</b>: planning, design and testing prevent expensive failures later.', 'It <b>ensures scalability and maintainability</b>: growth and future changes are easy.', 'It <b>increases reliability and security</b>: fewer crashes and vulnerabilities.'], ['<b>جودة أعلى</b>: خطوات منظمة، وأخطاء أقل، وأداء أحسن.', '<b>السيطرة على التعقيد</b>.', '<b>توفير وقت وفلوس</b>: التخطيط والتصميم والاختبار بيمنعوا فشل غالي بعدين.', 'النظام <b>يكبر ويتصان</b> بسهولة.', '<b>اعتمادية وأمان أعلى</b>: وقوع أقل وثغرات أقل.']),
          grow(), def('<b>In one line (Chapter 1 deck):</b> complex systems need a <b>disciplined approach</b> for designing, developing and managing them. Virtually <b>all countries</b> depend on complex computer-based systems.', '<b>في جملة</b>: الأنظمة المعقدة محتاجة <b>طريقة منضبطة</b> في التصميم والتطوير والإدارة. و<b>كل الدول تقريبًا</b> معتمدة على أنظمة كمبيوتر معقدة.')),

        pg(t('Programming and engineering', 'البرمجة والهندسة'),
          h1('Narrow against broad', 'ضيق قصاد واسع'),
          tb('72px 1fr 1fr', [['', 'Programming', 'Software engineering'], ['Scope', ['a <b>specific task</b> or problem', '<b>مهمة واحدة</b>'], ['the <b>entire system</b> and its lifecycle', '<b>النظام كله</b> من أوله لآخره']], ['Focus', ['functional code and logic', 'كود شغال ومنطق'], ['structured processes, architecture, teamwork', 'خطوات منظمة ومعمارية وشغل فريق']], ['Activity', ['coding, debugging, testing <b>individual components</b>', 'كتابة وتصليح واختبار <b>جزء لوحده</b>'], ['requirements, system design, testing, deployment, maintenance', 'متطلبات وتصميم واختبار وتسليم وصيانة']], ['Time', ['<b>hours or days</b>', '<b>ساعات أو أيام</b>'], ['<b>months or years</b>', '<b>شهور أو سنين</b>']], ['Example', ['one Flutter widget, or a SQL query', 'عنصر Flutter واحد أو SQL query'], ['a full mobile app, its ERD, network protocols, versions over time', 'تطبيق كامل، والـ ERD بتاعه، والشبكة، والنسخ']]]),
          grow(), small('<b>Programming</b> is the activity of <b>writing computer programs</b>. With recognized engineering standards it is a <b>proper part of</b> software engineering.', 'الـ <b>programming</b> هي <b>كتابة البرامج</b>. ولو بمعايير هندسية معروفة بتبقى <b>جزء من</b> الـ software engineering.')),

        pg(null,
          html`<${Fireside} sub=${t('Tonight: Programming and Software Engineering', 'الليلة: الـ Programming والـ Software Engineering')} />`,
          html`<${Chat} names=${['Programming', 'Engineering']} lines=${A ? [[0, 'أنا بخلص في يوم.'], [1, 'وأنا ممكن أقعد سنين مع نفس النظام.'], [0, 'الكود هو اللي بيشتغل في الآخر!'], [1, 'صح. بس مين حدد المطلوب؟ ومين هيصلحه السنة الجاية؟'], [0, 'مش أنا. أنا بكتب وبختبر الجزء بتاعي.'], [1, 'وأنا من المتطلبات لحد الصيانة.'], [0, 'يعني أنا مش مهم؟'], [1, 'إنت <b>جزء أساسي مني</b>.']] : [[0, 'I finish in a day.'], [1, 'I may stay years with one system.'], [0, 'In the end, it is the code that runs!'], [1, 'True. But who found out what was needed? Who fixes it next year?'], [0, 'Not me. I write and test my own part.'], [1, 'I go from requirements to maintenance.'], [0, 'So I am not important?'], [1, 'You are <b>a proper part of me</b>.']]} />`),

        pg(t('Software products', 'أنواع المنتجات'),
          h1('Who is it made for?', 'معمول لمين؟'),
          two(['Generic', 'Stand-alone systems, <b>marketed and sold to any customer</b> who wishes to buy them.', 'أنظمة جاهزة <b>بتتسوّق وتتباع لأي حد</b> عايز يشتريها.'], ['Customized', 'Also "bespoke": <b>commissioned by a specific customer</b> to meet their own needs.', 'اسمه كمان bespoke: معمول <b>بطلب من عميل معين</b> لاحتياجه هو.']),
          tb('74px 1fr 1fr', [['', 'Generic', 'Customized'], ['Examples', ['graphics programs, project management tools, CAD, appointments for dentists', 'برامج رسم، وإدارة مشاريع، و CAD، ومواعيد دكاترة الأسنان'], ['embedded control systems, air traffic control, traffic monitoring', 'تحكم مدمج، ومراقبة طيران، ومراقبة مرور']], [['Who owns the spec?', 'صاحب الـ specs'], ['the <b>developer</b>, who decides on changes', '<b>المطور</b>، وهو اللي يقرر التغيير'], ['the <b>customer</b>, who decides on changes', '<b>العميل</b>، وهو اللي يقرر التغيير']]]),
          watch('The dentist system is <b>generic</b>: a specific market, but any dentist can buy it.', 'نظام الأسنان <b>generic</b>: موجّه لسوق معين، بس أي دكتور يقدر يشتريه.')),

        pg(null, fig('se-1-owner', 'Follow the change request', 'امشي ورا طلب التعديل')),

        pg(t('Application types', 'أنواع التطبيقات'),
          h2('Eight application types', 'تمن أنواع تطبيقات'),
          tb('126px 1fr', [['Stand-alone', ['run on a local computer, all functionality inside, no network needed', 'على جهازك، وكل حاجة جواها، ومش محتاجة network']], ['Interactive transaction-based', ['execute on a remote computer, used from PCs or terminals; e-commerce', 'شغالة على جهاز بعيد وبتدخلها من جهازك، زي e-commerce']], ['Embedded control', ['control and manage hardware devices', 'بتتحكم في أجهزة hardware']], ['Batch processing', ['business data in large batches: many inputs, corresponding outputs', 'بيانات شغل بكميات كبيرة، وكل مدخل ليه ناتج']], ['Entertainment', ['for personal use, to entertain', 'استخدام شخصي للتسلية']], ['Modeling and simulation', ['scientists model physical processes: many interacting objects', 'علماء بيمثلوا ظواهر فيها أجسام كتير بتتفاعل']], ['Data collection', ['collect data with sensors, send it to other systems', 'بتجمع بيانات بالـ sensors وتبعتها لأنظمة تانية']], ['Systems of systems', ['composed of other software systems', 'متكونة من أنظمة سوفتوير تانية']]], { nohead: true })),

        pg(null,
          html`<${Game} id="g-app" ask=${['Our scenes. Tap the type.', 'المواقف من عندنا. دوس على النوع.']} choices=${['Stand-alone', 'Interactive transaction-based', 'Embedded control', 'Batch processing', 'Data collection']} scenes=${[
            { en: 'At the end of the month the program prints 60,000 electricity bills in one run.', ar: 'آخر الشهر البرنامج بيطلّع 60,000 فاتورة كهربا مرة واحدة.', a: 3, w: 'many inputs create corresponding outputs, in a large batch.', wa: 'مدخلات كتير وكل واحد ليه ناتج، على دفعة كبيرة.' },
            { en: 'You buy a book from a web shop; the program runs on its server.', ar: 'بتشتري كتاب من موقع، والبرنامج شغال على الـ server بتاعه.', a: 1, w: 'it executes on a remote computer; e-commerce is the example.', wa: 'شغال على جهاز بعيد، والـ e-commerce هو المثال.' },
            { en: 'Software inside a washing machine starts and stops the motor.', ar: 'سوفتوير جوه الغسالة بيشغّل ويوقف الموتور.', a: 2, w: 'it controls a hardware device.', wa: 'بيتحكم في جهاز hardware.' },
            { en: 'Sensors on a river send the water level to another system.', ar: 'فيه sensors على النهر بتبعت مستوى الميه لنظام تاني.', a: 4, w: 'it collects with sensors and sends the data for processing.', wa: 'بيجمع بالـ sensors ويبعت البيانات تتعالج.' },
            { en: 'A drawing program works on your PC with the network off.', ar: 'برنامج رسم شغال على جهازك والنت مقفول.', a: 0, w: 'all the functionality is on the local computer.', wa: 'كل الوظايف على جهازك.' }]} />`,
          grow(), small('Probably more <b>embedded systems</b> exist than any other type. The older lab lists only the first three types.', 'الـ <b>embedded</b> غالبًا أكتر نوع من ناحية العدد. واللاب القديم كاتب أول تلات أنواع بس.')),

        pg(t('The neighbour fields', 'المجالات القريبة'),
          h1('Four neighbours', 'أربع جيران'),
          tb('96px 1fr', [['Computer science', ['<b>theory and fundamentals</b>: scientific principles of information processes, structures and procedures', '<b>النظرية والأساسيات</b>: المبادئ العلمية لمعالجة المعلومات']], ['Software engineering', ['the <b>practicalities</b> of designing, developing and delivering useful software', '<b>الجانب العملي</b>: تصميم وتطوير وتسليم سوفتوير مفيد']], ['Systems engineering', ['<b>all aspects</b> of computer-based systems: <b>hardware + software + process</b>. Interdisciplinary, and older', '<b>كل الجوانب</b>: هاردوير وسوفتوير و process. بيجمع كذا تخصص، وأقدم']], ['Computer engineering', ['<b>architecture and design</b> of computing devices and systems', '<b>معمارية وتصميم</b> أجهزة وأنظمة الكمبيوتر']]], { nohead: true }),
          small('Software engineering is <b>part of</b> systems engineering, which focuses on how complex engineering projects should be <b>designed and managed</b>.', 'الـ software engineering <b>جزء من</b> الـ systems engineering، ودي بتركز على إزاي المشاريع الهندسية المعقدة <b>تتصمم وتتدار</b>.'),
          grow(), hand('Dijkstra: "Computer science is no more about computers than astronomy is about telescopes."', 'جملة Dijkstra معناها: الكمبيوتر أداة، زي التليسكوب لعالم الفلك.')),

        pg(null, fig('se-1-fields', 'One box is inside another', 'مربع جوه مربع')),
        pg(null, mq('q-ce', /^Computer engineering generally not/),
          watch('Look for the small word <b>not</b> in the sentence.', 'دوّر على كلمة <b>not</b> الصغيرة في الجملة.')),

        pg(t('The software process', 'الـ software process'),
          h1('Four activities', 'أربع أنشطة'),
          def('<b>Software process:</b> the <b>activities and results that produce a software product</b>.', 'الـ <b>software process</b>: <b>الأنشطة والنتائج اللي بتطلّع منتج سوفتوير</b>.'),
          tb('98px 1fr', [['1. Specification', ['customers and engineers <b>define the software</b> and the <b>constraints</b> on its operation', 'العميل والمهندسين <b>يحددوا المطلوب</b> و<b>القيود</b> على تشغيله']], ['2. Development', ['the software is <b>designed and programmed</b>', '<b>تصميم وبرمجة</b>']], ['3. Validation', ['checked to ensure it is <b>what the customer requires</b>', 'نتأكد إنه <b>اللي العميل عايزه</b>']], ['4. Evolution', ['<b>modified</b> to reflect changing customer and market requirements', '<b>يتعدل</b> لما العميل أو السوق يتغير']]], { nohead: true }),
          grow(), hand('Specify, develop, validate, evolve.', 'الترتيب: specification وبعدها development وبعدها validation وبعدها evolution.')),

        pg(null, fig('se-1-process', 'Step through the four', 'امشي في الأربعة')),
        pg(null, mq('q-dep', /software development activity that is not a part/)),

        pg(null,
          h2('Models of the process', 'نماذج الـ process'),
          def('<b>Software process model:</b> a description of the software process that represents <b>one view</b> of it.', 'الـ <b>software process model</b>: وصف للـ process من <b>زاوية واحدة</b>.'),
          tb('84px 1fr', [['Workflow', ['activities are <b>human actions</b>: input, output, dependencies', 'الأنشطة <b>شغل ناس</b>: مدخلات ومخرجات واعتماد']], ['Dataflow', ['activities are <b>transformations of information</b>: how input becomes output', 'الأنشطة <b>تحويل معلومات</b>: المدخل بيبقى ناتج إزاي']], ['Role/action', ['the <b>role of the people</b> in each step', '<b>دور كل واحد</b> في كل خطوة']]], { nohead: true }),
          small('<b>Three general process models</b> (Lecture 2 explains them):', '<b>تلات نماذج عامة</b>، والشرح في المحاضرة 2:'),
          ol(['the <b>waterfall</b> approach', '<b>iterative development</b>', '<b>component-based software engineering (CBSE)</b>: the system is assembled from existing components'], ['الـ <b>waterfall</b>', 'الـ <b>iterative development</b>', 'الـ <b>CBSE</b>: بنجمّع النظام من أجزاء موجودة أصلًا'])),

        pg(null, mq('q-ess2', /^The essence of software engineering practice/),
          grow(), hand('Understand, plan, carry out, examine.', 'افهم، خطط، نفّذ، راجع.')),
        pg(null,
          small('<b>Umbrella activities</b>, such as software quality assurance, are applied <b>throughout</b> the software process.', 'الـ <b>umbrella activities</b> زي الـ quality assurance شغالة <b>طول</b> الـ process.'),
          mq('q-umb', /umbrella activities are only applied/)),

        pg(t('Good software', 'السوفتوير الكويس'),
          h1('Three aspects of good software', 'تلات جوانب للجودة'),
          small('A well-engineered product is judged by <b>what it offers and its usability</b>, across three aspects. Learn the lists complete:', 'المنتج المعمول صح بيتقاس <b>باللي بيقدمه وسهولة استخدامه</b>، من تلات جوانب. احفظ القوايم كاملة:'),
          tb('96px 1fr', [['Operational', ['how well it performs in <b>operation</b> (8)<br><b>budget, usability, efficiency, correctness, functionality, dependability, security, safety</b>', 'أداؤه في <b>التشغيل</b> (تمن صفات)<span class="ltr"><b>budget, usability, efficiency, correctness, functionality, dependability, security, safety</b></span>']], ['Transitional', ['its ability to <b>move between platforms</b> (4)<br><b>portability, interoperability, reusability, adaptability</b>', 'قدرته <b>يتنقل بين الـ platforms</b> (أربعة)<span class="ltr"><b>portability, interoperability, reusability, adaptability</b></span>']], ['Maintenance', ['maintained in an <b>evolving environment</b> (4)<br><b>modularity, maintainability, flexibility, scalability</b>', 'يتصان في <b>بيئة بتتغير</b> (أربعة)<span class="ltr"><b>modularity, maintainability, flexibility, scalability</b></span>']]], { nohead: true }),
          grow(), small('<b>In essence:</b> efficient, durable, scalable, in-budget and on-time products.', '<b>الخلاصة</b>: منتج كفء، ويعيش، ويكبر، وفي الميزانية، وفي ميعاده.')),

        pg(null, fig('se-1-aspects', 'Five events, five answers', 'خمس مواقف وخمس إجابات')),
        pg(null, pencil(t('Which aspect?', 'أنهي جانب؟'), 'O = operational, T = transitional, M = maintenance.', 'اختار O للتشغيل و T للانتقال و M للصيانة.'),
          html`<${Sort} id="s-asp" bins=${[['O', 'Operational'], ['T', 'Transitional'], ['M', 'Maintenance']]} items=${[['Adaptability', 1], ['Flexibility', 2], ['Budget', 0], ['Interoperability', 1], ['Scalability', 2], ['Safety', 0], ['Modularity', 2], ['Efficiency', 0]].map(([s, b]) => [D(s), b])} />`),
        pg(null, mq('q-good', /^Good Software is satisfying/)),
        pg(null,
          mq('q-des', /objectives of its designers/),
          small('Software succeeds if it is consistent with the objectives of its <b>users and customers</b> ‡.', 'السوفتوير بينجح لما يحقق أهداف <b>المستخدمين والعملاء</b> ‡.')),

        pg(t('Essential attributes', 'الصفات الأساسية'),
          h1('Essential attributes', 'الصفات الأساسية'),
          def('Good software should deliver the <b>required functionality and performance</b> and should be <b>maintainable, dependable and usable</b>.', 'السوفتوير الكويس يقدم <b>الوظايف والأداء المطلوبين</b>، ويكون <b>maintainable و dependable و usable</b>.'),
          tb('106px 1fr', [['Maintainability', ['can <b>evolve</b> to meet changing needs; testability, extensibility', 'يقدر <b>يتطور</b> مع احتياج العميل؛ ومنها testability و extensibility']], ['Dependability and security', ['reliability, security, safety: <b>no physical or economic damage</b> on failure; malicious users kept out', 'اعتمادية وأمان وسلامة: لو وقع <b>ميسببش ضرر</b>، والمخربين ميدخلوش']], ['Efficiency', ['<b>no waste</b> of memory and processor: response time, processing time, memory use', '<b>ميضيّعش</b> الـ memory والـ processor: وقت الرد والمعالجة واستخدام الـ memory']], ['Usability', ['easy to learn, efficient to use, satisfying', 'سهل التعلم، وسريع في الاستخدام، ومريح']], ['Acceptability', ['understandable, usable, compatible with the users\' other systems', 'مفهوم، وسهل، ومتوافق مع الأنظمة التانية عندهم']]], { nohead: true })),

        pg(null, mq('q-attr', /^Attributes of good software/),
          small('The Chapter 1 deck ends its list with <b>usability</b>; the older slides and lab with <b>acceptability</b>.', 'سلايدات Chapter 1 آخرها <b>usability</b>، والسلايدات واللاب القديم آخرهم <b>acceptability</b>.')),

        pg(null,
          h2('What, how, and what matters', 'بيعمل إيه، وإزاي، وإيه المهم'),
          two([t('Functional', 'الـ functional'), 'About performance: <b>what the system does</b>.', 'عن الأداء: <b>النظام بيعمل إيه</b>.'], [t('Non-functional', 'الـ non-functional'), 'About quality: <b>how the system does it</b>.', 'عن الجودة: <b>بيعمله إزاي</b>.']),
          small('<b>Slide activity:</b> the key items of three systems.', '<b>نشاط السلايد</b>: أهم حاجات في تلات أنظمة.'),
          tb('106px 1fr', [['Interactive game', ['players, score, scenes, theme', 'لاعيبة ونتيجة ومشاهد وثيم']], ['Banking system', ['client accounts, stocks, bonds, money transfers', 'حسابات وأسهم وسندات وتحويلات']], ['Cardiac monitor (ICU)', ['heart rate, temperature, blood pressure', 'نبض وحرارة وضغط']]], { nohead: true }),
          grow(), watch('<b>Maintainability is critical</b>: software change is an <b>inevitable requirement</b> of a changing business environment.', 'الـ <b>maintainability صفة حرجة</b>: التغيير <b>جاي جاي</b> طول ما الشغل بيتغير.')),

        pg(t('Cost and methods', 'التكلفة والطرق'),
          h1('Where the money goes', 'الفلوس بتروح فين'),
          small('Roughly <b>60%</b> of the costs are <b>development</b> and <b>40%</b> are <b>testing</b>. For <b>custom software, evolution costs often exceed development costs</b>.', 'حوالي <b><bdi dir="ltr">60%</bdi></b> من التكلفة <b>تطوير</b> و<b><bdi dir="ltr">40%</bdi></b> <b>اختبار</b>. وفي السوفتوير المعمول بالطلب، <b>تكلفة الـ evolution غالبًا بتعدي التطوير</b>.'),
          small('Cost depends on <b>the process used</b> and <b>the type of software</b>.', 'التكلفة بتعتمد على <b>الـ process</b> و<b>نوع السوفتوير</b>.'),
          h2('The best method?', 'أحسن طريقة؟'),
          small('There is <b>no single best method</b>. But all projects must be <b>professionally managed and developed</b>.', '<b>مفيش طريقة واحدة أحسن للكل</b>. بس كل المشاريع لازم <b>تتدار وتتطور باحتراف</b>.'),
          two([t('Games', 'الألعاب'), 'a <b>series of prototypes</b>', '<b>سلسلة prototypes</b>'], [t('Safety critical control', 'الأنظمة الحرجة'), 'a <b>complete and analyzable specification</b>', '<b>مواصفات كاملة (specification)</b> تتحلل']),
          grow(), hand('60 development, 40 testing.', 'التطوير 60 والاختبار 40.')),

        pg(null, fig('se-1-costs', 'Five bars from the slides', 'خمس أعمدة من السلايدات')),

        pg(null,
          small('<b>CASE = Computer Aided Software Engineering:</b> programs that support <b>requirements analysis, system modeling, debugging and testing</b>.', 'الـ <b>CASE</b> اختصار <bdi dir="ltr">Computer Aided Software Engineering</bdi>: برامج بتساعد في <b>تحليل المتطلبات والنمذجة والـ debugging والاختبار</b>.'),
          mq('q-rev', /process of generating analysis/)),

        pg(t('Challenges and the web', 'التحديات والويب'),
          h1('Three key challenges', 'تلات تحديات أساسية'),
          tb('92px 1fr 1fr', [['', ['Why?', 'ليه؟'], ['Software needs to', 'السوفتوير لازم']], ['Heterogeneity', ['different computers, platforms, support systems', 'أجهزة و platforms وأنظمة مختلفة'], ['<b>cope with this variability</b>', '<b>يتعامل مع التنوع</b>']], ['Delivery', ['businesses are more responsive', 'الشركات بقت أسرع'], ['come in <b>shorter time</b> without compromising quality', 'يتسلم <b>أسرع</b> من غير ما الجودة تقل']], ['Trust', ['it is in work, study and leisure', 'داخل في الشغل والدراسة والتسلية'], ['<b>demonstrate it can be trusted</b>', '<b>يثبت إنه موثوق</b>']]]),
          small('FAQ words: <b>increasing diversity, reduced delivery times, trustworthy software</b>. The older lab lists the last two: software is <b>intertwined with all aspects of our lives</b>.', 'نفسهم في الأسئلة الشائعة:<span class="ltr"><b>increasing diversity, reduced delivery times, trustworthy software</b></span>واللاب القديم كاتب آخر اتنين بس، لأن السوفتوير <b>داخل في كل حياتنا</b>.')),

        pg(null,
          h2('What the web changed', 'الويب غيّر إيه؟'),
          small('It led to <b>software services</b>, <b>highly distributed service-based systems</b>, and advances in programming languages and <b>software reuse</b>. The web is now a <b>platform for running applications</b> (older slides).', 'جاب معاه <b>software services</b>، و<b>أنظمة موزعة مبنية على خدمات</b>، وتقدم في لغات البرمجة وفي <b>الـ reuse</b>. وبقى <b>مكان بيشغّل التطبيقات</b>.'),
          two(['Web services', 'application functionality <b>accessed over the web</b>', 'توصل لوظايف التطبيق <b>عن طريق الويب</b>'], ['Cloud computing', 'applications <b>run remotely</b>; users do not buy, they <b>pay according to use</b>', 'التطبيق <b>شغال بعيد</b>، ومش بتشتري، <b>بتدفع على قد الاستخدام</b>']),
          small('<b>Four points of web software engineering:</b>', '<b>أربع نقط في هندسة الويب</b>:'),
          ol(['<b>Software reuse</b> is the dominant approach', '<b>Incremental and agile</b>: impractical to specify all requirements in advance', '<b>Service-oriented</b>: components are stand-alone web services', '<b>Rich interfaces</b> in the browser: AJAX, HTML5'], ['<b>إعادة الاستخدام</b> هي الأساس', 'تطوير <b>incremental و agile</b>، لأن صعب تكتب كل المتطلبات من الأول', 'أنظمة <b>service-oriented</b> أجزاؤها web services مستقلة', '<b>واجهات غنية</b> في المتصفح: AJAX و HTML5'])),

        pg(null, mq('q-reuse', /^Planning ahead for software reuse/),
          relax('Web systems are complex and distributed, but the <b>fundamental principles apply in the same way</b> as to any other system.', 'أنظمة الويب معقدة وموزعة، بس <b>المبادئ الأساسية بتتطبق عليها زي أي نظام</b>.')),

        pg(t('History and the engineer', 'التاريخ والمهندس'),
          h2('Where the name came from', 'الاسم جه منين؟'),
          tb('74px 1fr', [['Before', ['a <b>largely artistic practice by creative individuals</b>, like craftsmen before the industrial revolution; professors then helped to regularize, define and automate it', '<b>شغل فني لأفراد مبدعين</b> زي الحرفيين قبل الثورة الصناعية؛ وبعدها أساتذة جامعات نظموه وعرّفوه وأتمتوه']], ['1968, 1969', ['the term first appeared at <b>NATO-sponsored conferences</b> in Germany and Italy, to provoke thought about the <b>software crisis</b>', 'المصطلح ظهر في <b>مؤتمرات NATO</b> في ألمانيا وإيطاليا، عشان يلفت النظر <b>لأزمة السوفتوير</b>']], ['Late 60s, 70s', ['industry and academia characterize better products and a business basis', 'الشركات والجامعات وصفت المنتج الكويس وعملت أساس تجاري']], ['1982', ['a task force of the U.S. Department of Defense: <b>SEI</b> at Carnegie Mellon, <b>STARS</b>, <b>Ada</b>', 'لجنة من وزارة الدفاع الأمريكية، وطلع منها <b>SEI</b> في Carnegie Mellon، و <b>STARS</b>، و <b>Ada</b>']]], { nohead: true }),
          grow(), small('<b>SEI</b> = Software Engineering Institute. <b>STARS</b> = Software Technology for Adaptable Reliable Systems.', 'الاختصارات:<span class="ltr"><b>SEI</b>: Software Engineering Institute</span><span class="ltr"><b>STARS</b>: Software Technology for Adaptable Reliable Systems</span>')),

        pg(null,
          h2('Why the hurry?', 'ليه الاستعجال؟'),
          ol(['New <b>semiconductor technology</b>.', 'National and international <b>economies depend on computers</b> more and more.', 'The <b>increase of software engineering cost</b>.'], ['تكنولوجيا <b>أشباه موصلات</b> جديدة.', '<b>اقتصاد الدول</b> بقى معتمد أكتر على الكمبيوتر.', '<b>تكلفة السوفتوير</b> بتزيد.']),
          small('<b>The solution:</b> <b>documentation based on certain standards</b>, which is software engineering.', '<b>الحل</b>: <b>documentation على معايير محددة</b>، وده الـ software engineering.'),
          def('<b>Another definition:</b> the science concerned with building software systems <b>larger than would normally be tackled by a single individual</b>. It uses engineering principles and has <b>technical and non-technical</b> aspects.', '<b>تعريف تاني</b>: علم بناء أنظمة <b>أكبر من إن فرد واحد يشيلها لوحده</b>. بمبادئ هندسية، وفيه جوانب <b>تقنية وغير تقنية</b>.'),
          grow(), small('<b>Industry:</b> the Software Productivity Consortium (U.S. aerospace) and the software division of the Micro-Electronics and Computer Consortium (computer manufacturers). Similar initiatives in Europe and Japan, largely under government sponsorship.', '<b>في الصناعة</b>: تجمع لشركات الطيران والفضاء الأمريكية، وتجمع لشركات تصنيع الكمبيوتر. وفي أوروبا واليابان مبادرات شبههم، أغلبها برعاية الحكومات.')),

        pg(null,
          html`<${Interview} title=${t('The Software Engineer', 'مهندس السوفتوير')} sub=${t('Our interview; the skills are from the slides', 'المقابلة من عندنا، والمهارات من السلايدات')} lines=${A ? [['إحنا', 'إنت بتكتب كود طول اليوم؟'], ['هو', 'لأ. لازم <b>أتواصل كلام وكتابة</b>.'], ['إحنا', 'مع مين؟'], ['هو', 'مع المستخدم. لازم <b>أفهم مشكلته وأترجمها</b> للسوفتوير.'], ['إحنا', 'والفلوس والمواعيد؟'], ['هو', 'لازم أفهم كمان <b>مشاكل إدارة المشروع</b>.']] : [['We', 'Do you write code all day?'], ['Eng.', 'No. I must communicate <b>orally and in writing</b>.'], ['We', 'With whom?'], ['Eng.', 'With users. I must <b>understand their problems</b> and translate them into the software domain.'], ['We', 'And money, and dates?'], ['Eng.', 'I must also understand the <b>project management problems</b> of software production.']]} />`),
        pg(null, mq('q-biz', /^Most software development projects/),
          grow(), hand('A need first, then a project.', 'الأول فيه احتياج، وبعده المشروع.')),

        pg(t('Exam corner', 'ركن الامتحان'),
          html`<${Dumb} qa=${A ? [['الـ computer science والـ software engineering واحد؟', 'لأ. الأولى <b>نظرية وأساسيات</b>، والتانية <b>الجانب العملي</b>.'], ['الـ validation ولا الـ evolution لو غيّرنا البرنامج بعد التسليم؟', 'الـ <b>evolution</b>. أما الـ validation فبتراجع إنه اللي العميل عايزه.'], ['الـ reusability والـ maintainability من نفس الجانب؟', 'لأ. الأولى <b>transitional</b>، والتانية <b>maintenance</b>.'], ['الـ re-engineering هي الـ reverse engineering؟', 'لأ. الـ reverse بتطلّع <b>مستندات التحليل والتصميم</b> من سوفتوير موجود. والـ re-engineering بتعيد <b>بناء السوفتوير نفسه</b> ‡.']] : [['Are computer science and software engineering the same?', 'No. The first is <b>theory and fundamentals</b>, the second is <b>the practicalities</b>.'], ['We change the program after delivery. Validation or evolution?', '<b>Evolution</b>. Validation checks that it is what the customer requires.'], ['Are reusability and maintainability in one aspect?', 'No. The first is <b>transitional</b>, the second is <b>maintenance</b>.'], ['Is re-engineering the same as reverse engineering?', 'No. Reverse engineering generates <b>analysis and design documents</b>. Re-engineering rebuilds <b>the software itself</b> ‡.']]} />`),

        pg(null, ww('w-five', 'Why is software engineering essential? Explain five challenges.', ['<b>Large software:</b> big projects demand a scientific process to manage scale and complexity.', '<b>Scalability:</b> without engineering principles, scaling software is harder than recreating it.', '<b>Cost:</b> hardware costs decreased; software remains expensive without proper processes.', '<b>Dynamic nature:</b> software constantly evolves with user environments.', '<b>Quality management:</b> a structured process ensures a better, higher-quality product.'], 'اكتب اسم التحدي وجملة واحدة قدامه.')),

        pg(t('Bullet points', 'الخلاصة'), html`<${Bullets} items=${A ? ['السوفتوير <b>برامج و documentation و data</b>، مش كود بس.', 'تعريف الـ IEEE: <b>تلات صفات على تلات مراحل</b>.', 'الـ <b>abstraction</b> بتشيل تفاصيل، والـ <b>decomposition</b> بتقسم.', 'التحديات خمسة، وفيهم <b>large</b> و <b>dynamic</b>.', 'الـ generic صاحبه <b>المطور</b>، والـ customized صاحبه <b>العميل</b>.', 'الـ software engineering <b>جزء من</b> الـ systems engineering.', 'الأنشطة أربعة، والـ <b>dependence</b> مش منهم.', 'الجوانب تلاتة: <b>operational و transitional و maintenance</b>.', 'التحديات الأساسية: تنوع وتسليم وثقة.'] : ['Software = <b>programs, documentation and data</b>, not only code.', 'IEEE: <b>systematic, disciplined, quantifiable</b>; development, operation, maintenance.', '<b>Abstraction</b> omits details; <b>decomposition</b> divides.', 'Five challenges: <b>large</b>, scalability, cost, <b>dynamic</b>, quality.', 'Generic: the <b>developer</b> owns the specification. Customized: the <b>customer</b>.', 'Software engineering is <b>part of</b> systems engineering.', 'Four activities; <b>dependence</b> is not one of them.', 'Three aspects: <b>operational, transitional, maintenance</b>.', 'Key challenges: heterogeneity, delivery, trust.']} />`),

        pg(null, html`<div className="hf-end">
            <${H1}>${t('Not just code any more.', 'مبقتش كود بس.')}</${H1}>
            <${P}>${t('Specification done, development done. Now validate: test yourself.', 'خلصنا الـ specification والـ development. دلوقتي validation: اختبر نفسك.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [1], t: Date.now() } }}>${t('Take the Lecture 1 quiz', 'حل كويز المحاضرة 1')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 1, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 1, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}></div>`)
      ].map((x, i, all) => i === all.length - 1 ? Object.assign(x, { center: true }) : x);
    }
  };
})();
