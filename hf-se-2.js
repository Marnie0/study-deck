// Head First chapter for Software Engineering Lecture 2 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Every fact comes from the lecture's notes (‡ = not written like this on the slides); analogies and scenes marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.se = H.chapters.se || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-se2')) {
    const s = document.createElement('style'); s.id = 'hf-css-se2';
    s.textContent = `
.hfb .hf-se2-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-se2-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-se2-tb > span.h{ font:800 13px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-se2-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-se2-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-se2-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-se2-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-se2-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-se2-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-se2-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-se2-two p{ line-height:1.55; }
.hfb .hf-se2-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:lc2; }
.hfb .hf-se2-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.36; color:var(--ink); counter-increment:lc2; }
.hfb .hf-se2-ol li::before{ content:counter(lc2); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-se2-ol[dir="rtl"] li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-se2-ol[dir="rtl"] li::before{ left:auto; right:0; top:2px; }
.hfb .hf-se2-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:6px; background:var(--paper); }
.hfb .hf-se2-tabs{ display:flex; gap:4px; }
.hfb .hf-se2-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-se2-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-se2-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-se2-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-se2-scn{ margin:0; min-height:58px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-se2-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-se2-pick{ display:grid; gap:3px; }
.hfb .hf-se2-pick button{ font:600 13.5px/1.2 var(--body); min-height:30px; padding:3px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:left; }
.hfb .hf-se2-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-se2-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-se2-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:38px; } .hf-ar .hf-se2-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
`;
    document.head.appendChild(s);
  }

  // a short game: read a scene, pick the right name; every answer explains itself
  function Game({ id, choices, scenes, ask }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {});
    const s = scenes[k], p = pick[k], right = scenes.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-se2-game hf-in">
      <div className="hf-se2-tabs" dir="ltr" role="group" aria-label="Scenes">${scenes.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Scene ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-se2-scn">${H.K.T(ar ? s.ar : s.en)}</p>
      <div className="hf-se2-pick" dir="ltr">${choices.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-se2-fb">${H.K.T(p == null ? ask[ar ? 1 : 0] : ar ? (p === s.a ? 'صح! ' : 'مش ده. بص على الأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w)}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % scenes.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>
        <button className="hf-btn" onClick=${() => { const n = {}; scenes.forEach((x, j) => { n[j] = x.a; }); setPick(n); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button>
        ${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / ${scenes.length}</bdi></span>`}</div></div>`;
  }

  // put the phases in order: tap them one by one; each button shows the number you gave it
  function Order({ id, items, mix }) {
    const ar = useAr(), [seq, setSeq] = H.K.useSlot(id, []), full = seq.length === items.length, right = seq.filter((x, i) => x === i).length;
    return html`<div className="hf-se2-game hf-in"><div className="hf-se2-pick" dir="ltr">${mix.map(j => { const at = seq.indexOf(j); return html`<button key=${j} className=${full ? (at === j ? 'ok' : 'no') : ''} aria-pressed=${String(at >= 0)} onClick=${() => at < 0 && setSeq(seq.concat(j))}><b>${at < 0 ? '?' : at + 1}</b> ${items[j]}</button>`; })}</div>
      <p className="hf-se2-fb">${H.K.T(full ? (right === items.length ? (ar ? 'صح! الترتيب كله مظبوط.' : 'Right! The whole order is correct.') : (ar ? 'مش كله مظبوط. امسح وجرب تاني، أو شوف الحل.' : 'Not all of it. Clear and try again, or see the order.')) : (ar ? 'دوس عليهم بالترتيب، من الأول للآخر.' : 'Tap them in order, from first to last.'))}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setSeq([])}>${ar ? 'امسح' : 'Clear'}</button><button className="hf-btn" onClick=${() => setSeq(items.map((x, j) => j))}>${ar ? 'ورّيني الترتيب' : 'Show the order'}</button></div></div>`;
  }

  // the page helpers: every text is a pair, English then Egyptian Arabic
  function tools(K, kit, N) {
    const { Box, Reveal, MCQ, T } = K, A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
    const lec = kit.course.lectures.find(l => l.n === N), arL = (window.AR && window.AR.se && window.AR.se.lectures && window.AR.se.lectures[N]) || {}, arQ = arL.quiz || [];
    const strip = s => String(s).replace(/<[^>]+>/g, '');
    const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
    const small = (en, ar) => html`<${K.P} small=${true}>${X(en, ar)}</${K.P}>`;
    const box = (kind, en, ar, title) => html`<${Box} kind=${kind} title=${title}>${small(en, ar)}</${Box}>`;
    const OL = ({ items, ltr }) => html`<ol className="hf-se2-ol hf-in" dir=${A && !ltr ? 'rtl' : 'ltr'}>${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
    return {
      A, t, X, small,
      pg: (sec, ...el) => ({ el: React.createElement(React.Fragment, null, ...el), sec }),
      h1: (en, ar) => html`<${K.H1}>${t(en, ar)}</${K.H1}>`, h2: (en, ar) => html`<${K.H2}>${t(en, ar)}</${K.H2}>`,
      p: (en, ar) => html`<${K.P}>${X(en, ar)}</${K.P}>`, def: (en, ar) => html`<${K.Def}>${X(en, ar)}</${K.Def}>`,
      hand: (en, ar, red) => html`<${K.Hand} red=${red}>${t(en, ar)}</${K.Hand}>`, grow: () => html`<${K.Grow} />`, gap: h => html`<${K.Gap} h=${h} />`,
      brain: (en, ar) => box('brain', en, ar), watch: (en, ar) => box('watch', en, ar), relax: (en, ar) => box('relax', en, ar), pencil: (title, en, ar) => box('pencil', en, ar, title),
      say: (who, en, ar, flip) => html`<${K.Talk} who=${who} flip=${!!flip}>${X(en, ar)}</${K.Talk}>`,
      ol: (en, ar) => html`<${OL} items=${A && ar ? ar : en} ltr=${!ar} />`, ul: (en, ar) => html`<${K.UL} items=${A ? ar : en} />`,
      tb: (cols, rows, o = {}) => html`<div className="hf-se2-tb hf-in" dir=${o.ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${!o.nohead && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(Array.isArray(c) ? t(c[0], c[1]) : c)}</span>`))}</div>`,
      two: (a, b) => html`<div className="hf-se2-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${X(a[1], a[2])}</p></div><div><b className="t">${T(b[0])}</b><p>${X(b[1], b[2])}</p></div></div>`,
      fig: (name, en, ar) => html`<${K.Fig} name=${name} head=${t(en, ar)} />`,
      mq: (id, re) => html`<${Box} kind="exam">${ask(id, re, true)}</${Box}>`, pq: (id, re) => html`<${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${ask(id, re, false)}</${Box}>`,
      // a written exam question: papers, the question, then a model answer to compare with (English, as in the exam)
      wq: (id, src, q, ans, hintAr) => html`<${Box} kind="exam"><div className="hf-mcq"><p className="src" dir="ltr">${src}</p><p className="q" dir="ltr">${T(q)}</p></div>
        <${Reveal} id=${id} label=${t('I wrote mine. Show a model answer', 'كتبت إجابتي. ورّيني إجابة نموذجية')}><${OL} items=${ans} ltr=${true} />${A && hintAr ? html`<${K.Gap} h=${5} />` : null}${A && hintAr ? html`<${K.P} small=${true}>${T(hintAr)}</${K.P}>` : null}</${Reveal}></${Box}>`,
      check: (id, q, en, ar) => html`<div><p className="hf-p small" dir="ltr"><b>${q}</b></p><${Reveal} id=${id}>${small(en, ar)}</${Reveal}></div>`,
      D: s => '<bdi dir="ltr">' + s + '</bdi>'
    };
  }


  const usd = v => '$' + String(v).replace(/\B(?=(\d{3})+$)/g, ',');
  const FIVE = ['Requirements analysis and definition', 'System and software design', 'Implementation and unit testing', 'System testing', 'Operation and maintenance'];
  const FIG4 = [['Command and control', 46, 20, 34], ['Space borne', 34, 20, 46], ['Operating systems', 33, 17, 50], ['Scientific', 44, 26, 30], ['Business', 44, 28, 28]];

  H.chapters.se[2] = {
    title: 'Software Life Cycle and Process Models', kicker: 'Chapter 2', run: 'life cycle and process models',
    ar: { title: 'دورة حياة السوفتوير والـ process models', kicker: 'الفصل 2', run: 'دورة الحياة والـ models' },
    pages(K, kit) {
      const { A, t, X, small, pg, h1, h2, p, def, hand, grow, gap, brain, watch, relax, pencil, say, ol, ul, tb, two, fig, mq, pq, wq, check, D } = tools(K, kit, 2);
      const { Gap, H1, Sort, Match, Dumb, Bullets, Fireside, Chat, Go, P, Reveal } = K;
      return [
        pg(t('Before we start', 'قبل ما نبدأ'),
          h2('Where we stopped', 'وقفنا فين؟'),
          small('Chapter 1 said what software engineering is. This chapter asks: in what <b>order</b> do we do the work, and what happens when something goes <b>wrong</b>?', 'الفصل 1 قال يعني إيه software engineering. الفصل ده بيسأل: بنعمل الشغل <b>بأي ترتيب</b>، ولما حاجة <b>تغلط</b> بيحصل إيه؟'),
          small('<b>The road:</b>', '<b>خريطة الفصل:</b>'),
          ol(['What a life cycle model is, and why', 'The five phases (the classic essay)', 'What the phases cost', 'Seven models, from waterfall to Agile', 'XP and Scrum', 'Which model is best, and why?'], ['يعني إيه life cycle model وليه', 'الخمس مراحل (السؤال المقالي المشهور)', 'المراحل بتتكلف كام', 'سبع نماذج من الـ waterfall للـ Agile', 'الـ XP والـ Scrum', 'أنهي نموذج أحسن وليه']),
          grow(), hand('‡ = not written like this on the slides. "Ours" = our own example.', 'علامة ‡ يعني مش مكتوبة كده في السلايدز، و"من عندنا" يعني مثال بتاعنا.')),

        pg(t('Life cycle model', 'الـ life cycle model'),
          html`<div className="hf-open hf-in"><div className="hf-chap"><span className="n">2</span><span className="t">${A ? html`الفصل التاني<br/>الـ process models` : html`Chapter two<br/>Process models`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Who Goes First?', 'مين يبدأ الأول؟')}</${H1}></div>`,
          say('dev', 'I started coding. What are we building, by the way?', 'أنا بدأت أكتب كود. هو إحنا بنعمل إيه صحيح؟'),
          say('mgr', 'And I have no idea how far you are.', 'وأنا مش عارف إنت وصلت لفين.', true),
          grow(), hand('A life cycle model exists to stop exactly this conversation.', 'الـ life cycle model معمول عشان الحوار ده ميحصلش.')),

        pg(null,
          h1('A map of the software\'s life', 'خريطة لحياة السوفتوير'),
          def('A <b>software life cycle model</b> (also: <b>process model</b>) is a <b>descriptive and diagrammatic representation of the software life cycle</b>.', 'الـ <b>software life cycle model</b> أو الـ <b>process model</b>: <b>تمثيل بالوصف والرسم</b> لدورة حياة السوفتوير.'),
          small('It outlines <b>all activities</b> required for a product to move through its phases, <b>and the order</b> in which they are undertaken.', 'بيحدد <b>كل الأنشطة</b> المطلوبة عشان المنتج يعدي على مراحله، <b>وترتيبها</b>.'),
          small('It maps them <b>from inception to retirement</b>. Models may map the activities to phases in different ways, but <b>all models include these core activities</b>.', 'وبيغطي المنتج <b>من أول الفكرة لحد ما يتشال من الخدمة</b>. النماذج بتختلف في التوزيع، بس <b>الأنشطة الأساسية موجودة فيهم كلهم</b>.'),
          grow(), hand('SDLC = Software Development Life Cycle.', 'اختصار SDLC معناه Software Development Life Cycle.')),

        pg(null, watch('The paper printed "software <b>building</b>" where the slide says "software life cycle". It is the same definition.', 'ورقة الامتحان كتبت building بدل life cycle. هو <b>نفس التعريف</b>.'),
          mq('q-sdlc', /^A descriptive and diagrammatic/)),

        pg(null,
          h2('Why do we need a model?', 'محتاجين model ليه؟'),
          ol(['It defines clear <b>entry and exit criteria</b> for each phase: a phase begins only when its <b>prerequisites are met</b>.', 'Project managers can <b>monitor progress</b> effectively.', 'It prevents team members <b>working in isolation without coordination</b>.'], ['بيحدد <b>شروط دخول وخروج</b> لكل مرحلة: المرحلة متبدأش إلا لما <b>المطلوب قبلها يخلص</b>.', 'المدير يقدر <b>يتابع التقدم</b>.', 'بيمنع إن كل واحد <b>يشتغل لوحده من غير تنسيق</b>.']),
          small('<b>Five common models</b> on the slide: classical waterfall, iterative waterfall, prototyping, evolutionary, spiral. The lecture then adds the <b>V-model</b> and <b>Agile</b>.', 'السلايد فيها <b>خمس نماذج مشهورة</b>: الـ waterfall الكلاسيكي، والتكراري، والـ prototyping، والـ evolutionary، والـ spiral. وبعدهم الـ <b>V-model</b> والـ <b>Agile</b>.'),
          brain('"Design may begin only after the SRS is approved." Which of the three is this?', 'القاعدة بتقول: التصميم ميبدأش إلا بعد الموافقة على الـ SRS. دي أنهي فايدة من التلاتة؟'),
          html`<${Reveal} id="r-entry">${small('An <b>entry criterion</b> of the design phase: the prerequisite is an approved SRS.', 'ده <b>entry criterion</b> لمرحلة التصميم: الشرط إن الـ SRS متوافق عليه.')}</${Reveal}>`),

        pg(t('The SDLC steps', 'خطوات الـ SDLC'),
          h1('Six steps in Lab 1', 'ست خطوات في Lab 1'),
          tb('124px 1fr', [['1. Planning', ['the project\'s <b>goals, scope</b> and required <b>resources</b>', '<b>الأهداف والحدود</b> و<b>الموارد</b> المطلوبة']], ['2. Analysis', ['gathering <b>user requirements</b>: what exactly must the software do', 'نجمع <b>طلبات المستخدم</b> ونفهم المطلوب بالظبط']], ['3. Design', ['the <b>blueprints</b>: user interface, architecture, database structures', '<b>الرسومات</b>: الواجهة والمعمارية وقاعدة البيانات']], ['4. Implemen&shy;tation', ['writing the <b>actual code</b>, based on the design', '<b>كتابة الكود</b> على أساس التصميم']], ['5. Testing & Integration', ['checking for <b>bugs</b>; all parts work together smoothly', 'ندور على الـ <b>bugs</b> ونتأكد إن الأجزاء شغالة مع بعض']], ['6. Maintenance', ['<b>updating, fixing, improving</b> after the release', '<b>تحديث وإصلاح وتحسين</b> بعد التسليم']]], { nohead: true })),

        pg(null,
          h2('Same work, three lists of names', 'نفس الشغل بتلات تسميات'),
          tb('1fr 1fr 1.15fr', [['Lab 1 (6)', 'Older lab (5)', 'Older slides (5)'], ['Planning', 'not separate', 'not separate'], ['Analysis', 'Requirements analysis', 'Requirements analysis and definition'], ['Design', 'Design', 'System and software design'], ['Implemen&shy;tation', 'Implemen&shy;tation', 'Implementation and unit testing'], ['Testing and integration', 'Testing (unit, integration, system)', 'System testing'], ['Maintenance', 'Documentation and maintenance', 'Operation and maintenance']], { ltr: true }),
          watch('"<b>Phases</b> of the software life cycle"? Write the <b>five phases</b> of the last column: that is the doctors\' own answer.', 'لو السؤال عن الـ <b>phases</b>، اكتب <b>الخمسة</b> اللي في آخر عمود: دي إجابة الدكاترة.')),

        pg(t('The five phases', 'الخمس مراحل'),
          h1('The five phases', 'الخمس مراحل'),
          small('Asked in four finals. Before the details: do you already feel the order?', 'السؤال ده جه في أربع امتحانات. قبل التفاصيل: حاسس بالترتيب؟'),
          html`<${Order} id="o-five" items=${FIVE} mix=${[3, 0, 4, 2, 1]} />`,
          grow(), hand('Ask, plan it on paper, build pieces, test the whole, live with it. (Ours.)', 'اسأل، ارسم، ابني حتت، اختبر الكل، وعيش معاه. (من عندنا.)')),

        pg(null,
          h2('1. Requirements analysis and definition', 'المرحلة 1: المتطلبات'),
          small('The <b>services</b> of the system, the <b>constraints</b> and the <b>goals</b> are defined by <b>consultation with the system user</b>. Once agreed, they must be defined in a manner <b>understandable by both users and development staff</b>.', 'بنحدد <b>خدمات</b> السيستم و<b>القيود</b> و<b>الأهداف</b> <b>بالتشاور مع المستخدم</b>. وبعد الاتفاق تتكتب بشكل <b>يفهمه المستخدم وفريق التطوير</b>.'),
          h2('2. System and software design', 'المرحلة 2: التصميم'),
          two([D('System design'), 'the requirements are <b>partitioned to either hardware or software systems</b>', '<b>بنوزع المتطلبات</b> على hardware أو software'], [D('Software design'), 'represents the <b>functions</b> of each software system so they can be <b>readily transformed to programs</b>', 'بيمثل <b>الـ functions</b> بشكل <b>سهل يتحول لبرامج</b>']),
          grow(), hand('Partition first, then represent.', 'وزّع الأول، وبعدين مثّل.')),

        pg(null,
          h2('3. Implementation and unit testing', 'المرحلة 3: التنفيذ والـ unit testing'),
          small('The software design is realized as a <b>set of programs or program units</b> written in some executable programming language. <b>Unit testing</b> verifies that <b>each unit meets its specification</b>.', 'التصميم بيتحول <b>لبرامج أو وحدات برامج</b> مكتوبة بلغة برمجة. والـ <b>unit testing</b> بيتأكد إن <b>كل وحدة مطابقة للـ specification بتاعتها</b>.'),
          h2('4. System testing', 'المرحلة 4: اختبار السيستم'),
          small('The units are <b>integrated and tested as a complete system</b> to ensure that the <b>software requirements</b> have been met. After testing, the system is <b>delivered to the customer</b>.', 'الوحدات <b>بتتجمع وتتختبر كسيستم كامل</b> عشان نتأكد إن <b>المتطلبات</b> اتحققت. وبعد الاختبار السيستم <b>بيتسلم للعميل</b>.'),
          h2('5. Operation and maintenance', 'المرحلة 5: التشغيل والصيانة'),
          small('Normally the <b>longest</b> phase. The system is installed and put into <b>practical use</b>. Maintenance has three jobs:', 'غالبًا <b>أطول</b> مرحلة. السيستم بيتركب و<b>يشتغل فعلًا</b>. والصيانة ليها تلات شغلانات:'),
          ol(['<b>correcting errors</b> not discovered in earlier stages', '<b>improving the implementation</b> of system units', '<b>enhancing the services</b> as new requirements are perceived'], ['<b>تصليح أخطاء</b> ماظهرتش في المراحل اللي قبلها', '<b>تحسين تنفيذ</b> وحدات السيستم', '<b>تطوير الخدمات</b> لما تظهر متطلبات جديدة'])),

        pg(null, fig('se-2-phases', 'Fig. 3: practise drawing it', 'رسمة Fig. 3: اتدرب ترسمها')),

        pg(null, mq('q-seven', /^The software life cycle consists of seven/),
          grow(), hand('Five in the older slides. No list in the course has seven.', 'المراحل خمسة في السلايدز القديمة، ومفيش أي قايمة في المادة فيها سبعة.')),

        pg(null, wq('w-five', 'Finals 2021/22, 2022/23, 2023/24 (both) · Revision sheet', 'Explain in details the different phases of the software life cycle. <i>(5 marks)</i>', ['<b>Requirements analysis and definition:</b> services, constraints and goals, by consultation with the user, understandable by users and staff.', '<b>System and software design:</b> partition to hardware or software; represent the functions so they can become programs.', '<b>Implementation and unit testing:</b> programs or program units; each unit meets its specification.', '<b>System testing:</b> units integrated, tested as a complete system, then delivered.', '<b>Operation and maintenance:</b> the longest. Correct errors, improve units, enhance services.'], 'اكتب الأسماء الخمسة الأول، وبعدها سطرين لكل واحدة، وارسم Fig. 3 بالأسهم الراجعة.')),

        pg(t('What the phases cost', 'تكلفة المراحل'),
          h1('Where does the money go?', 'الفلوس بتروح فين؟'),
          small('<b>Fig. 4</b> (older slides), in %. <b>Maintenance is not in it.</b> Every row adds to 100.', 'رسمة <b>Fig. 4</b> من السلايدز القديمة، بالنسبة المئوية. <b>الصيانة مش محسوبة</b>، وكل صف مجموعه 100.'),
          tb('1.5fr 1fr .8fr .8fr', [['System type', 'Req. + design', 'Impl.', 'Test']].concat(FIG4.map(r => r.map(String))), { ltr: true }),
          ul(['Implementation is the <b>smallest</b> part, except in business systems, where it <b>equals</b> testing.', 'Testing is highest for <b>operating systems</b>.', 'Requirements and design is highest for <b>command and control</b>.'], ['كتابة الكود <b>أقل</b> جزء، إلا في أنظمة الأعمال <b>بتساوي</b> الاختبار.', 'أعلى اختبار في <b>أنظمة التشغيل</b>.', 'أعلى تحليل وتصميم في <b>أنظمة التحكم</b>.'])),

        pg(null, fig('se-2-cost', 'Choose a system and a budget', 'اختار نظام وميزانية')),

        pg(null,
          h2('Work one out by hand', 'احسب واحدة بإيدك'),
          small('An operating system costs <b>$200,000</b> without maintenance (our numbers, Fig. 4 percentages):', 'نظام تشغيل تكلفته <bdi dir="ltr"><b>$200,000</b></bdi> من غير الصيانة (الرقم من عندنا والنسب من Fig. 4):'),
          tb('1.5fr .6fr 1fr', [['Part', '%', 'Money']].concat([['Requirements and design', 1], ['Implementation', 2], ['Testing', 3]].map(([n, j]) => [n, String(FIG4[2][j]), usd(2000 * FIG4[2][j])])).concat([['Sum', String(FIG4[2][1] + FIG4[2][2] + FIG4[2][3]), usd(2000 * (FIG4[2][1] + FIG4[2][2] + FIG4[2][3]))]]), { ltr: true }),
          grow(), check('r-300', 'Your turn: the same system for $300,000. Testing?', '50% of 300,000 = <b>' + usd(3000 * FIG4[2][3]) + '</b>.', 'الحل: <span class="ltr">50% × 300,000 = ' + usd(3000 * FIG4[2][3]) + '</span>'),
          check('r-pay', 'Development costs $80,000. Maintenance, by the factor 2 to 4?', '2 × 80,000 = ' + usd(160000) + ' to 4 × 80,000 = <b>' + usd(320000) + '</b>.', 'الحل: <span class="ltr">' + usd(2 * 80000) + ' to ' + usd(4 * 80000) + '</span>')),

        pg(null,
          h2('The bill that comes later', 'الفاتورة اللي بتيجي بعدين'),
          def('Maintenance costs more than development <b>by a factor of 2 to 4</b>, so it is counted separately.', 'الصيانة أكبر من التطوير <b>من مرتين لأربع مرات</b>، عشان كده بتتحسب لوحدها.'),
          small('Slide example: an avionics system cost <b>$30</b> per instruction to develop and <b>$4000</b> to maintain. That is about ' + Math.round(4000 / 30) + ' times: an extreme case ‡.', 'مثال السلايد: نظام طيران اتكلف <bdi dir="ltr"><b>$30</b></bdi> لكل instruction في التطوير و<bdi dir="ltr"><b>$4000</b></bdi> في الصيانة. يعني حوالي ' + Math.round(4000 / 30) + ' ضعف، وده حالة متطرفة ‡.'),
          watch('Maintenance is expensive <b>not because of system errors</b>, but because of the <b>changing system requirements</b>.', 'الصيانة غالية <b>مش بسبب أخطاء السيستم</b>، لكن بسبب <b>تغيير المتطلبات</b>.'),
          small('Exact requirements make maintenance and the whole life cycle cheaper. This orientation creates the <b>evolutionary model</b>.', 'لو المتطلبات مظبوطة، تكلفة الصيانة ودورة الحياة كلها بتقل. والتفكير ده طلّع الـ <b>evolutionary model</b>.')),

        pg(null,
          h2('Software evolution', 'الـ software evolution'),
          small('Large software systems are <b>not static objects</b>. Their environment changes constantly.', 'السوفتوير الكبير <b>مش حاجة ثابتة</b>. البيئة حواليه بتتغير طول الوقت.'),
          say('os', 'The tax law changed this morning.', 'قانون الضرايب اتغير النهارده الصبح.'),
          say('proc', 'Then <b>change me or discard me</b>.', 'يبقى <b>يا تعدلني يا ترميني</b>.', true),
          small('So maintenance does two things: it <b>corrects existing errors</b> and it <b>reflects environmental changes</b>. The results reach the users as <b>system releases</b>.', 'يبقى الصيانة بتعمل حاجتين: <b>بتصلح الأخطاء الموجودة</b> و<b>بتواكب تغييرات البيئة</b>. والنتيجة بتنزل للمستخدمين على شكل <b>system releases</b>.'),
          grow(), hand('The tax scene is ours; "change it or discard it" is the slide\'s idea.', 'مشهد الضرايب من عندنا، بس فكرة "عدّله أو ارميه" من السلايد.')),

        pg(t('Classical waterfall', 'الـ classical waterfall'),
          h1('Water never climbs', 'المية مش بتطلع لفوق'),
          def('The <b>classical waterfall model</b> is a <b>sequential approach</b> to software development. Its most important feature is <b>linearity</b>.', 'الـ <b>classical waterfall</b> طريقة <b>تسلسلية</b> (sequential)، وأهم ميزة فيه الـ <b>linearity</b>: مرحلة ورا مرحلة.'),
          small('It is a <b>theoretical model, not practical for actual projects</b>, because of its <b>rigid nature</b>. However, it <b>forms the basis</b> for many other models.', 'هو <b>نظري ومش عملي</b> للمشاريع الحقيقية لأنه <b>جامد</b>. بس هو <b>الأساس</b> لنماذج كتير تانية.'),
          say('dev', 'I am in Testing and the design is wrong. How do I go back?', 'أنا في الـ Testing والتصميم طلع غلط. أرجع إزاي؟'),
          grow(), hand('You do not: in the figure the arrows go down only.', 'مفيش رجوع: في الرسمة الأسهم لتحت بس.')),

        pg(null,
          h2('Its six phases', 'المراحل الستة بتاعته'),
          tb('128px 1fr', [['1. Feasibility study', ['<b>financial and technical</b> viability', 'ينفع <b>ماليًا وتقنيًا</b>؟']], ['2. Requirements analysis and specification', ['understands and documents the customer needs: the <b>SRS</b>', 'نفهم احتياج العميل ونكتبه: الـ <b>SRS</b>']], ['3. Design', ['requirements become an <b>implementable structure</b> (software architecture)', 'المتطلبات بتبقى <b>هيكل نقدر ننفذه</b> (المعمارية)']], ['4. Coding and unit testing', ['design becomes source code; <b>individual modules</b> are tested', 'التصميم بيبقى كود، و<b>كل module</b> بيتختبر']], ['5. Integration and system testing', ['combines the modules, tests the entire system <b>against the SRS</b>', 'نجمع الـ modules ونختبر الكل <b>على الـ SRS</b>']], ['6. Maintenance', ['corrects errors, improves, <b>adapts</b> to new environments', 'تصليح وتحسين و<b>تكييف</b> مع بيئات جديدة']]], { nohead: true })),

        pg(null,
          h2('When is it appropriate?', 'ينفع إمتى؟'),
          small('Older lab: only when the requirements are <b>well understood</b> and changes will be <b>fairly limited</b> during the design process. <b>Few business systems have stable requirements.</b>', 'اللاب القديم: بس لما المتطلبات <b>مفهومة كويس</b> والتغييرات <b>محدودة</b> أثناء التصميم. و<b>قليل من أنظمة الأعمال متطلباتها ثابتة</b>.'),
          small('Its figure uses other names: Requirements, Design, Development, Testing, <b>Deployment</b>, Maintenance.', 'ورسمته بأسامي تانية:<span class="ltr">Requirements, Design, Development, Testing, Deployment, Maintenance</span>'),
          mq('q-seq', /^The classical model is a sequential/)),

        pg(null, mq('q-lin', /^The most important feature of the Waterfall/)),

        pg(t('Iterative waterfall', 'الـ iterative waterfall'),
          h1('Nobody makes mistakes. Right?', 'محدش بيغلط، صح؟'),
          small('The classical model is <b>idealistic</b>: it assumes <b>no errors are made</b>. In reality defects occur in <b>every phase</b> and are often detected <b>much later</b>.', 'الكلاسيكي <b>مثالي زيادة</b>: بيفترض إن <b>محدش بيغلط</b>. والواقع إن الأخطاء بتحصل في <b>كل مرحلة</b>، وغالبًا بتتكشف <b>متأخر أوي</b>.'),
          small('<b>Sources of defects:</b> wrong assumptions, use of inappropriate technology, a communication gap among the project engineers, and others.', '<b>مصادر الأخطاء:</b> افتراضات غلط، وتكنولوجيا مش مناسبة، وسوء تواصل بين المهندسين، وغيرها.'),
          h2('Three shortcomings', 'تلات عيوب'),
          ol(['<b>Error detection:</b> found late, so costly rework', '<b>Rework required:</b> go back to earlier phases and redo work', '<b>Impracticality:</b> rigid and sequential, real development is not'], ['<b>كشف الأخطاء</b>: متأخر، فالإعادة غالية', '<b>إعادة الشغل</b>: لازم نرجع لمراحل قديمة ونعيدها', '<b>مش عملي</b>: جامد وتسلسلي والواقع معقد'])),

        pg(null,
          h2('The repair: a way back', 'الحل: سكة رجوع'),
          small('So in practical work it is <b>not possible to strictly follow</b> the classical model.', 'يعني في الشغل الحقيقي <b>مش ممكن نمشي بالحرف</b> على الكلاسيكي.'),
          def('The <b>iterative waterfall</b> introduces <b>feedback paths for error correction</b>.', 'الـ <b>iterative waterfall</b> بيضيف <b>feedback paths</b> لتصليح الأخطاء.'),
          small('Detecting an error <b>in the same phase where it occurs</b> significantly reduces the correction effort.', 'ولو مسكنا الغلطة <b>في نفس المرحلة اللي حصلت فيها</b> مجهود التصليح بيقل جدًا.'),
          small('<b>The figure:</b> Requirement Specifications; System Design and Software Design; Implementation and Unit Testing; Integration and System Testing; Operation and Maintenance. Solid arrows go down, <b>dashed arrows go back</b> from the last phase to every earlier one.', '<b>الرسمة</b> خمس صناديق:<span class="ltr">Requirement Specifications</span><span class="ltr">System Design and Software Design</span><span class="ltr">Implementation and Unit Testing</span><span class="ltr">Integration and System Testing</span><span class="ltr">Operation and Maintenance</span>أسهم عادية لتحت، و<b>أسهم منقطة راجعة</b> من آخر مرحلة لكل اللي قبلها.')),

        pg(null, fig('se-2-fall', 'One mistake, two waterfalls', 'غلطة واحدة في نموذجين')),

        pg(t('Prototyping', 'الـ prototyping'),
          h1('Build a toy first', 'اعمل لعبة الأول'),
          def('A <b>prototype</b> is a <b>"toy implementation"</b> of the system, with <b>limited functionality and reliability</b>: usually a <b>very crude version</b> of the actual system.', 'الـ <b>prototype</b> <b>نسخة لعبة</b> من السيستم: <b>وظايفها واعتماديتها محدودة</b>، وغالبًا <b>بدائية جدًا</b>.'),
          small('It helps to:', 'بيساعدنا:'),
          ol(['understand <b>customer needs</b>', 'visualize <b>user interfaces</b>', 'resolve <b>technical issues</b>'], ['نفهم <b>احتياج العميل</b>', 'نشوف شكل <b>الواجهة</b>', 'نحل <b>مشاكل تقنية</b>']),
          small('Use it when the requirements are <b>incomplete</b> or the solutions are <b>unclear</b>.', 'استخدمه لما المتطلبات <b>ناقصة</b> أو الحل <b>مش واضح</b>.'),
          grow(), say('cust', 'I will know what I want when I see it.', 'أنا هعرف أنا عايز إيه لما أشوفه.')),

        pg(null, fig('se-2-proto', 'Round and round until "yes"', 'نلف لحد ما يقول أيوه')),

        pg(null, small('<b>The figure in words:</b> Initial Requirements, then the loop Design, Prototyping, Customer Evaluation, Review & Updation. <b>Customer satisfied</b>: Development, Test, Maintain.', '<b>الرسمة بالكلام:</b> متطلبات مبدئية، وبعدها اللفة. ولما <b>العميل يرضى</b> نخرج للتطوير.'),
          mq('q-gui', /^Which SDLC would you follow for developing GUI/)),

        pg(t('Evolutionary model', 'الـ evolutionary model'),
          h1('Small, but it works', 'صغير بس شغال'),
          def('In the <b>evolutionary model</b> a <b>simple working model</b> is built first. Then it undergoes <b>functional improvements</b>, and we keep <b>adding new functions</b> until the desired system is built.', 'الـ <b>evolutionary model</b>: نبني <b>نسخة بسيطة شغالة</b>، وبعدها <b>نحسّن ونضيف وظايف</b> لحد ما نوصل للسيستم المطلوب.'),
          small('Two other names: <b>successive versions model</b> and <b>incremental model</b>.', 'ليه اسمين تانيين: <b>successive versions model</b> و <b>incremental model</b>.'),
          two([t('Advantages', 'المميزات'), 'The user <b>experiments with a partially developed system</b>. Errors are reduced: <b>core modules get tested thoroughly</b>.', 'المستخدم <b>بيجرب السيستم وهو بيتبني</b>. والأخطاء بتقل لأن <b>الأجزاء الأساسية بتتختبر كويس</b>.'], [t('Disadvantage', 'العيب'), 'It is <b>difficult to divide the problem into several versions</b> acceptable to the customer and delivered incrementally.', '<b>صعب نقسم المشكلة لنسخ</b> العميل يقبلها وتتسلم واحدة واحدة.'])),

        pg(null, fig('se-2-evo', 'Watch the test column', 'بص على عمود الاختبار')),

        pg(null,
          h2('The figure: Evolutionary Delivery', 'رسمة الـ Evolutionary Delivery'),
          small('<b>Before the loop</b>, with arrows back between the three:', '<b>قبل اللفة</b>، وبين التلاتة أسهم رجوع:'),
          ol(['Software Concept', 'Preliminary Requirements Analysis', 'Design of Architecture and System Core']),
          small('<b>The loop:</b>', '<b>اللفة:</b>'),
          ol(['Develop a Version', 'Deliver the Version', 'Elicit Customer Feedback', 'Incorporate Customer Feedback, then back to 1']),
          small('<b>At the end:</b> Deliver Final Version.', '<b>في الآخر</b>: نسلم النسخة النهائية (Deliver Final Version).'),
          grow(), hand('Elicit = ask for it and get it out. ‡', 'كلمة elicit يعني تسأل العميل وتطلّع منه رأيه ‡.')),

        pg(null, html`<${Fireside} sub=${t('Tonight: the Prototype and Version 1 (our scene)', 'الليلة: الـ Prototype والنسخة الأولى (من عندنا)')} />`,
          html`<${Chat} names=${[t('Prototype', 'الـ Prototype'), t('Version 1', 'النسخة 1')]} lines=${A ? [[0, 'إحنا الاتنين صغيرين. يبقى زي بعض!'], [1, 'لأ. أنا <b>شغالة فعلًا</b>، وبتسلم للعميل.'], [0, 'وأنا العميل بيشوفني برضه.'], [1, 'بيشوفك عشان <b>يقيّمك</b>. إنت <b>لعبة</b> بنفهم بيها المطلوب.'], [0, 'وبعد ما يرضى؟'], [1, 'يبدأ التطوير. إنما أنا <b>بكبر</b> لحد ما أبقى السيستم النهائي.']] : [[0, 'We are both small. So we are the same!'], [1, 'No. I <b>really work</b>, and I am delivered.'], [0, 'The customer sees me too.'], [1, 'To <b>evaluate</b> you. You are a <b>crude toy</b> that shows what is needed.'], [0, 'And when he is satisfied?'], [1, 'Then development starts. I <b>grow</b> into the final system.']]} />`),

        pg(t('Spiral', 'الـ spiral'),
          h1('Fear, organized', 'الخوف بس منظم'),
          def('<b>Each loop</b> of the spiral represents a <b>phase</b> of the software process. Each phase is split into <b>four quadrants</b>. The most important feature is <b>risk management</b>.', '<b>كل لفة</b> في الـ spiral <b>مرحلة</b>، ومتقسمة <b>أربع أرباع</b>. وأهم ميزة هي الـ <b>risk management</b>.'),
          small('The <b>innermost</b> loop might be the feasibility study, the next one requirements specification, the next one design, and so on.', 'اللفة <b>اللي جوه خالص</b> ممكن تكون دراسة الجدوى، واللي بعدها المتطلبات، واللي بعدها التصميم، وهكذا.'),
          small('A <b>progressively more complete version</b> gets built with each iteration.', 'ومع كل لفة بتطلع <b>نسخة أكمل</b> من اللي قبلها.'),
          watch('Loop = <b>phase</b>. Quadrant = a <b>quarter of one phase</b>. Do not swap them.', 'اللفة <b>مرحلة</b>، والربع <b>جزء من المرحلة</b>. متبدلهمش.')),

        pg(null,
          h2('The four quadrants', 'الأربع أرباع'),
          tb('118px 1fr', [['1. Objective setting', ['Identify the <b>objectives</b> of the phase. <b>Examine the risks</b> associated with them.', 'نحدد <b>أهداف</b> المرحلة و<b>نبص على مخاطرها</b>.']], ['2. Risk assessment and reduction', ['A <b>detailed analysis</b> for each identified project risk. Steps are taken to <b>reduce</b> the risks.', '<b>تحليل مفصل</b> لكل خطر، وخطوات <b>تقلله</b>.']], ['3. Development and validation', ['<b>Develop and validate</b> the next level of the product after resolving the risks.', '<b>نطور ونتأكد</b> من المستوى الجاي بعد حل المخاطر.']], ['4. Review and planning', ['<b>Review</b> the results with the customer and <b>plan</b> the next iteration.', '<b>نراجع</b> مع العميل و<b>نخطط</b> للفة الجاية.']]], { nohead: true }),
          grow(), brain('The requirements may be inappropriate. What do you build, and in which quadrant?', 'خايفين المتطلبات تكون مش مناسبة. نبني إيه، وفي أنهي ربع؟'),
          html`<${Reveal} id="r-risk">${small('A <b>prototype</b> system, in quadrant <b>2</b>. This is the slide\'s own example.', 'نبني <b>prototype</b> في الربع <b>التاني</b>. وده مثال السلايد نفسه.')}</${Reveal}>`),

        pg(null, fig('se-2-spiral', 'Follow the red dot', 'امشي ورا النقطة الحمرا')),

        pg(null,
          h2('Labels to write on the drawing', 'الكلام اللي بيتكتب على الرسمة'),
          tb('112px 1fr', [['Vertical axis', ['<b>cumulative cost</b>', '<b>التكلفة التراكمية</b>']], ['Left end of the horizontal axis', D('Review')], ['Top left', D('Objective Identification')], ['Top right', D('Alternate Evaluation: Risk Management, Prototypes')], ['Bottom right', D('Product Development: Design, Code, Integration, Test, Implementation')], ['Bottom left', D('Next Phase Planning')], ['End of the arrow', D('Release')]], { nohead: true }),
          small('It turns <b>clockwise</b> from the centre.', 'بتلف <b>مع عقارب الساعة</b> من النص.')),

        pg(null,
          h2('The older lab\'s version', 'نسخة اللاب القديم'),
          small('A <b>combination of the sequential and prototype models</b>, best for <b>large projects with continuous enhancements</b>. Each iteration outputs a <b>small prototype</b> of the large software. Its four parts:', '<b>خليط من التسلسلي والـ prototype</b>، وأحسن حاجة <b>للمشاريع الكبيرة اللي بتتحسن باستمرار</b>. وكل لفة بتطلع <b>prototype صغير</b>. وأجزاؤه:'),
          tb('88px 1fr', [['Planning', ['gather requirements, feasibility study, reviews and walkthroughs. <b>Output:</b> requirements understanding document, finalized list', 'جمع المتطلبات ودراسة الجدوى والمراجعات. <b>الناتج</b>: مستند المتطلبات وقايمتها النهائية']], ['Risk analysis', ['brainstorm the risks, then a mitigation strategy. <b>Output:</b> document of risks and plans', 'نطلع المخاطر وخطة تقليلها. <b>الناتج</b>: مستند المخاطر والخطط']], ['Engineering', ['development and testing. <b>Output:</b> code, test cases and results, test summary, defect report', 'تطوير واختبار. <b>الناتج</b>: الكود والاختبارات ونتايجها وتقرير العيوب']], ['Evaluation', ['customers give feedback and approval. <b>Output:</b> features implemented document', 'رأي العميل وموافقته. <b>الناتج</b>: مستند المميزات اللي اتنفذت']]], { nohead: true })),

        pg(null, mq('q-spi', /^The most important feature of the Spiral/)),

        pg(t('V-model', 'الـ V-model'),
          h1('Test before you code', 'اختبر قبل ما تكتب كود'),
          small('The drawbacks of other models are overcome if <b>testing starts at the beginning of the project</b>.', 'عيوب النماذج التانية بتتحل لو <b>الاختبار بدأ من أول المشروع</b>.'),
          def('The <b>V-model</b> <b>incorporates testing into the entire development life cycle</b>. Its most important feature is <b>testing</b>.', 'الـ <b>V-model</b> <b>بيدخل الاختبار في دورة التطوير كلها</b>. وأهم ميزة فيه الـ <b>testing</b>.'),
          two([t('Left side, going down', 'الشمال نازل'), '<b>Verification.</b> Each level prepares the <b>test plan</b> of the level opposite.', 'اسمه <b>verification</b>، وكل مستوى بيجهز <b>خطة الاختبار</b> اللي قصاده.'], [t('Right side, going up', 'اليمين طالع'), '<b>Validation.</b> The tests are run, from unit to acceptance.', 'اسمه <b>validation</b>، وبنعمل الاختبارات من الـ unit للـ acceptance.']),
          small('The <b>code</b> is at the bottom. The result: <b>proper quality checks throughout</b> the project.', 'والـ <b>code</b> تحت في القاع. والنتيجة <b>فحص جودة طول المشروع</b>.')),

        pg(null, pencil(t('Connect the two sides', 'وصّل الناحيتين'), 'Tap a level on the left, then the test that faces it.', 'دوس على مستوى من الشمال، وبعده الاختبار اللي قصاده.'),
          html`<${Match} id="m-v" left=${['Requirements specifications', 'Functional specifications', 'System design', 'Unit design'].map(D)} right=${['Unit test', 'Acceptance test', 'Integration test', 'System test'].map(D)} answer=${[1, 3, 2, 0]} />`,
          grow(), small('<b>The links:</b> acceptance test plan, system test plan, integration test plan, and (for the unit) test cases.', '<b>الوصلات</b> من فوق لتحت:<span class="ltr">Acceptance test plan</span><span class="ltr">System test plan</span><span class="ltr">Integration test plan</span><span class="ltr">Test cases</span>')),

        pg(null, fig('se-2-vbug', 'Hide a mistake, find its test', 'خبي غلطة ولاقي اختبارها')),

        pg(null,
          h2('What each test looks for', 'كل اختبار بيدور على إيه'),
          tb('96px 1fr', [['Unit', ['faults that occur when <b>writing code</b>', 'أخطاء <b>كتابة الكود</b>']], ['Integration', ['errors that occur in <b>interfaces</b>', 'أخطاء الـ <b>interfaces</b> بين الأجزاء']], ['System', ['adequacy of <b>performance in a production setting</b>', '<b>الأداء في بيئة التشغيل</b> الحقيقية']], ['Acceptance', ['performed by the <b>customers</b>: does it meet the <b>business requirements</b>?', 'بيعمله <b>العميل</b>: هل محقق <b>متطلبات الشغل</b>؟']]], { nohead: true }),
          mq('q-v', /^The most important feature of the V Model/)),

        pg(t('Agile', 'الـ Agile'),
          h1('Change? Bring it on', 'تغيير؟ أهلًا بيه'),
          def('The <b>Agile model</b> <b>responds to changes quickly and smoothly</b>. Its control mechanism is the <b>feedback from people</b>, so its most important feature is <b>feedback</b>.', 'الـ <b>Agile</b> <b>بيستجيب للتغيير بسرعة وسلاسة</b>. ووسيلة التحكم فيه <b>رأي الناس</b>، عشان كده أهم ميزة الـ <b>feedback</b>.'),
          ul(['Feedback helps to <b>break work into small pieces</b>, tested and refined with <b>user input</b>.', 'Software is developed in <b>incremental rapid cycles</b>: small incremental releases.', 'Every release is <b>built on the previous</b> one.', '<b>Each release is tested</b>: bugs are detected and resolved before the product is released.'], ['رأي الناس بيخلينا <b>نقسم الشغل لحتت صغيرة</b> تتختبر وتتحسن.', 'التطوير في <b>دورات سريعة</b> بتطلع إصدارات صغيرة.', 'كل release <b>مبني على اللي قبله</b>.', '<b>كل release بيتختبر</b> وأخطاؤه تتحل قبل ما ينزل.'])),

        pg(null,
          h2('Phases of the Agile SDLC', 'مراحل الـ Agile SDLC'),
          small('Drawn as a circle, clockwise. After the last one, start again:', 'مرسومة دايرة مع عقارب الساعة. وبعد الأخيرة نبدأ تاني:'),
          ol(['Requirement Gathering', 'Design the Requirements', 'Coding', 'Testing', 'Deployment', '<b>Feedback</b>']),
          h2('Agile principles (older lab)', 'مبادئ الـ agile (اللاب القديم)'),
          ol(['customer involvement', 'incremental delivery (the slide: "incremental driven" ‡)', 'people not process', 'extreme programming'], ['العميل مشارك', 'التسليم تدريجي (السلايد كاتبة driven ‡)', 'الناس أهم من الـ process', 'الـ extreme programming'])),

        pg(null, mq('q-agi', /^The most important feature of the Agile/)),

        pg(null,
          h2('Good and bad', 'الحلو والوحش'),
          two([t('Benefits', 'المميزات'), 'Analysis and documentation <b>much less</b> than in waterfall. Easier <b>customer feedback</b>. Customers <b>gain value earlier</b>.', 'تحليل وتوثيق <b>أقل بكتير</b> من الـ waterfall. وأسهل ناخد <b>رأي العميل</b>. والعميل <b>بيستفيد بدري</b>.'], [t('Problems', 'المشاكل'), 'The <b>process is not visible</b>. Managers need <b>regular deliverables</b> to measure progress.', 'الـ <b>process مش ظاهرة</b>. والمدير محتاج <b>حاجات تتسلم بانتظام</b> عشان يقيس التقدم.']),
          mq('q-only', /^In agile process models the only/)),

        pg(t('XP and Scrum', 'الـ XP والـ Scrum'),
          h1('Extreme programming (XP)', 'الـ extreme programming'),
          small('XP is one of the agile approaches. <b>Its cycle:</b>', 'الـ XP طريقة من طرق الـ agile. <b>ودورته</b>:'),
          ol(['<b>Select</b> a user story', '<b>Divide</b> the story into tasks (cards)', '<b>Deliver</b> a release (version)', '<b>Evaluate</b> the version'], ['<b>نختار</b> user story', '<b>نقسمها</b> tasks على كروت', '<b>نسلّم</b> release', '<b>نقيّم</b> النسخة']),
          small('<b>Its principles:</b>', '<b>ومبادئه</b>:'),
          ol(['incremental planning (story cards)', 'small releases', 'simple design', 'test', 'refactoring', 'pair programmers']),
          grow(), small('‡ <b>Refactoring:</b> improve the structure of the code, same behaviour. <b>Pair programming:</b> two programmers together on the same code.', '‡ الـ <b>refactoring</b>: نحسن شكل الكود ووظيفته زي ما هي. والـ <b>pair programming</b>: اتنين على نفس الكود سوا.')),

        pg(null,
          h2('Why Scrum?', 'ليه Scrum؟'),
          small('The standard approach to project management is <b>plan-driven</b>: managers plan <b>what</b> should be delivered, <b>when</b>, and <b>who</b> will work on it. Agile needs a different approach, adapted to <b>incremental development</b>.', 'الإدارة العادية <b>plan-driven</b>: المدير بيخطط <b>إيه</b> يتسلم و<b>إمتى</b> و<b>مين</b> يشتغل. والـ agile محتاج طريقة تانية تناسب <b>التطوير التدريجي</b>.'),
          def('<b>Scrum</b> is an <b>agile method that focuses on managing iterative development</b>.', 'الـ <b>Scrum</b> <b>طريقة agile بتركز على إدارة التطوير التكراري</b>.'),
          mq('q-scr', /^Define Agile scrum/)),

        pg(null,
          h2('Who and what', 'مين وإيه'),
          tb('112px 1fr', [['Development team', ['<b>no more than 7</b> people, responsible for developing the software', '<b>7 بالكتير</b>، مسؤولين عن تطوير السوفتوير']], ['Product owner', ['a customer or product manager whose job is to <b>define the software requirements</b>', 'عميل أو product manager شغلته <b>يحدد المتطلبات</b>']], ['Scrum master', ['ensures that the <b>scrum process is followed</b>, and guides the team', 'بيتأكد إن <b>طريقة الـ Scrum ماشية</b> وبيوجه الفريق']], ['Product backlog', ['a <b>"to do" list</b>: feature definitions, software requirements, user stories', '<b>قايمة شغل</b>: مميزات ومتطلبات و user stories']]], { nohead: true }),
          h2('Four benefits of Scrum', 'أربع فوايد للـ Scrum'),
          ol(['The project is broken down into <b>manageable and understandable chunks</b>.', 'The whole team has <b>visibility of everything</b>, so communication is improved.', 'Customers see <b>on-time delivery</b> and get feedback on how the product works.', '<b>Trust</b> between customers and developers is established.'], ['المشروع متقسم <b>لحتت مفهومة وسهل إدارتها</b>.', 'الفريق كله <b>شايف كل حاجة</b>، فالتواصل أحسن.', 'العميل بيشوف <b>تسليم في الميعاد</b> وبيعرف المنتج شغال إزاي.', '<b>الثقة</b> بتتبني بين العميل والمطورين.'])),

        pg(null, fig('se-2-scrum', 'One item\'s journey', 'رحلة بند من القايمة')),

        pg(null, h2('Who is it?', 'مين ده؟'),
          small('The lab also writes "Scrum: daily meeting", a <b>short face-to-face meeting for the whole team</b> (usually called the daily scrum ‡).', 'اللاب كاتب كمان <b>daily meeting</b>: <b>اجتماع قصير وش لوش للفريق كله</b> (اسمه المعروف daily scrum ‡).'),
          html`<${Game} id="g-scrum" ask=${['Tap the name that fits.', 'دوس على الاسم المناسب.']} choices=${['Development team', 'Product owner', 'Scrum master', 'Product backlog']} scenes=${[
            { en: '"The customers must be able to pay in cash. Write that down as a requirement."', ar: 'بيقول: العميل لازم يقدر يدفع كاش، اكتبوها في المتطلبات.', a: 1, w: 'the product owner defines the software requirements.', wa: 'الـ product owner هو اللي بيحدد المتطلبات.' },
            { en: '"We skipped the daily meeting twice. That is not how we agreed to work."', ar: 'بيقول: فوّتنا الاجتماع اليومي مرتين، ومش ده اتفاقنا.', a: 2, w: 'the scrum master ensures that the process is followed.', wa: 'الـ scrum master بيتأكد إن الطريقة ماشية.' },
            { en: 'It holds user stories and feature definitions, and it cannot talk.', ar: 'فيه user stories ومميزات، ومبيتكلمش.', a: 3, w: 'the product backlog is a "to do" list.', wa: 'الـ product backlog قايمة شغل.' },
            { en: 'Six programmers write and test the ordering screen.', ar: 'ستة مبرمجين بيكتبوا شاشة الطلبات ويختبروها.', a: 0, w: 'the development team, no more than 7 people.', wa: 'الـ development team، 7 بالكتير.' }]} />`),

        pg(t('Three process types', 'تلات أنواع'),
          h1('The older lab\'s three types', 'التلات أنواع في اللاب القديم'),
          tb('112px 1fr', [['Plan-driven', ['<b>separate phases</b> of specification and development', '<b>مراحل منفصلة</b> للـ specification والتطوير']], ['Incremental', ['specification, development and validation are <b>interleaved</b>', 'الـ specification والتطوير والـ validation <b>متداخلين</b>']], ['Integration and configuration', ['the system is <b>assembled from existing</b> configurable components', 'السيستم <b>بيتجمع من أجزاء جاهزة</b> بتتظبط']]], { nohead: true }),
          small('In practice, most <b>large systems</b> incorporate elements from <b>all</b> of these models.', 'وعمليًا أغلب <b>الأنظمة الكبيرة</b> بتاخد من <b>كل</b> الأنواع.'),
          small('<b>Incremental figure:</b> an <b>outline description</b> enters the three activities (arrows in both directions). They produce the <b>initial version</b>, <b>intermediate versions</b> and the <b>final version</b>.', '<b>رسمة الـ incremental</b>: <b>وصف عام</b> بيدخل على التلات أنشطة (والأسهم في الاتجاهين)، وبيطلع <b>نسخة أولى</b> ثم <b>نسخ في النص</b> ثم <b>النسخة النهائية</b>.')),

        pg(null,
          h2('Ready-made parts: COTS', 'أجزاء جاهزة: الـ COTS'),
          small('Integration and configuration is sometimes called <b>COTS</b>: <b>commercial-off-the-shelf</b> systems (the lab writes "cost-commercial" ‡). <b>Reused elements</b> may be configured to adapt their behaviour and functionality to the user\'s requirements.', 'النوع التالت ساعات اسمه <b>COTS</b>، يعني <b>commercial-off-the-shelf</b> (اللاب كاتبها غلط ‡). و<b>الأجزاء المعاد استخدامها</b> بنظبط سلوكها ووظايفها على متطلبات المستخدم.'),
          small('<b>Reuse is now the standard approach</b> for many types of business system. Its figure: developer, configuration, integration, delivery, user, and <b>feedback</b> back to the developer.', '<b>إعادة الاستخدام بقت الطريقة العادية</b> في أنظمة أعمال كتير. ورسمتها:<span class="ltr">Developer, configuration, integration, delivery, user</span>و<b>رأي المستخدم</b> بيرجع للمطور.'),
          h2('The project budget', 'ميزانية المشروع'),
          tb('1fr 1fr', [['Hardware', 'Software'], ['20%', '80%'], ['40%', '60%']], { ltr: true }),
          hand('Two splits in the lab. Software takes the bigger part in both.', 'تقسيمتين في اللاب، والسوفتوير الأكبر في الاتنين.')),

        pg(t('Which model is best?', 'أنهي نموذج أحسن؟'),
          h1('And the winner is...', 'والفايز هو...'),
          say('dev', 'Agile! It is the modern one.', 'الـ Agile طبعًا! ده الحديث.'),
          say('lens', '<b>There is no single best model.</b> Tell me about the project first.', '<b>مفيش نموذج واحد أحسن دايمًا.</b> احكيلي عن المشروع الأول.', true),
          small('The choice depends on <b>project requirements, team expertise and project characteristics</b>.', 'الاختيار على حسب <b>متطلبات المشروع وخبرة الفريق وطبيعة المشروع</b>.'),
          ul(['<b>Waterfall:</b> linear; well-defined projects, stable requirements. Lacks flexibility.', '<b>Agile:</b> iterative, adaptive, collaborative; dynamic projects, continuous feedback.', '<b>Spiral:</b> waterfall + iteration, risk management and flexibility; large, complex projects.'], ['الـ <b>waterfall</b>: مشروع واضح ومتطلبات ثابتة، ومفيش مرونة.', 'الـ <b>Agile</b>: متكرر ومرن وفيه تعاون، لمشاريع بتتغير ومحتاجة رأي مستمر.', 'الـ <b>spiral</b>: خليط من التسلسلي والتكراري مع إدارة مخاطر ومرونة، للمشاريع الكبيرة المعقدة.'])),

        pg(null,
          h2('Seven models, seven clues', 'سبع نماذج وسبع علامات'),
          tb('86px 1fr 1.2fr', [['Model', ['Feature', 'أهم ميزة'], ['Choose it when', 'اختاره لما']], ['Classical waterfall', D('Linearity'), ['well-defined, stable requirements', 'المشروع واضح ومتطلباته ثابتة']], ['Iterative waterfall', D('Feedback paths'), ['clear requirements, errors corrected on the way', 'المتطلبات واضحة والأخطاء هتتصلح في السكة']], ['Prototyping', D('Toy version'), ['requirements incomplete, UI unclear', 'المتطلبات ناقصة أو الواجهة مش واضحة']], ['Evolutionary', D('Working versions'), ['it can be divided into accepted versions', 'ينفع يتقسم لنسخ مقبولة']], ['Spiral', D('Risk management'), ['large, complex, risky', 'كبير ومعقد وفيه مخاطر']], ['V-model', D('Testing'), ['testing starts with the project', 'الاختبار لازم يبدأ مع المشروع']], ['Agile', D('Feedback'), ['requirements change', 'المتطلبات بتتغير']]])),

        pg(null, fig('se-2-pick', 'Ask the project (our order of questions)', 'اسأل المشروع (ترتيب الأسئلة من عندنا)')),

        pg(null, mq('q-txt', /^Which SDLC would you follow for developing a new text/),
          grow(), hand('No official key: this answer is our choice, with the slide\'s reason.', 'مفيش إجابة رسمية: ده اختيارنا، والسبب من السلايد.')),

        pg(null, wq('w-best', 'Final 2025/2026, Question 2(b)', 'From your studying for many SDLC models, which one is Best and Why?', ['<b>No single model is best.</b> It depends on project requirements, team expertise and project characteristics.', '<b>Waterfall:</b> linear and sequential; well-defined projects with stable requirements; lacks flexibility.', '<b>Agile:</b> iterative and adaptive; dynamic projects where continuous feedback is crucial.', '<b>Spiral:</b> combines waterfall and iterative development with risk management; large, complex projects.', '<b>Conclusion:</b> Agile is favored for its adaptability, but with stable requirements Waterfall or Spiral may be more appropriate. Assess the project and the team, then choose.'], 'ابدأ بجملة إن مفيش أحسن دايمًا، وبعدها كل نموذج ومناسب لإيه، واختم بالـ Agile.')),

        pg(t('Exam corner', 'ركن الامتحان'),
          h2('One clue, one model', 'علامة واحدة ونموذج واحد'),
          html`<${Game} id="g-models" ask=${['Which model is it?', 'ده أنهي نموذج؟']} choices=${['Classical waterfall', 'Prototyping', 'Evolutionary', 'Spiral', 'V-model', 'Agile']} scenes=${[
            { en: 'A crude toy with limited functionality is shown to the customer.', ar: 'نسخة لعبة وظايفها محدودة بتتعرض على العميل.', a: 1, w: 'a toy implementation is a prototype.', wa: 'النسخة اللعبة هي الـ prototype.' },
            { en: 'Its other name is the successive versions model.', ar: 'اسمه التاني successive versions model.', a: 2, w: 'evolutionary = successive versions = incremental.', wa: 'الـ evolutionary هو النسخ المتتالية.' },
            { en: 'The functional specifications already prepare the system test plan.', ar: 'الـ functional specifications بتجهز خطة الـ system test.', a: 4, w: 'in the V-model each level prepares a test plan.', wa: 'الـ V-model كل مستوى فيه بيجهز خطة اختبار.' },
            { en: 'It assumes that no errors are made.', ar: 'بيفترض إن محدش بيغلط.', a: 0, w: 'the classical waterfall is idealistic.', wa: 'الـ waterfall الكلاسيكي مثالي زيادة.' },
            { en: 'The vertical axis of its figure is the cumulative cost.', ar: 'المحور الرأسي في رسمته هو التكلفة التراكمية.', a: 3, w: 'the spiral grows outward as the cost grows.', wa: 'الـ spiral بيكبر لبره مع التكلفة.' }]} />`),

        pg(null, html`<${Dumb} qa=${A ? [['المراحل خمسة ولا ستة؟', 'الخمسة هي <b>phases of the software life cycle</b>. والستة يا إما خطوات Lab 1 يا إما الـ classical waterfall.'], ['الـ waterfall فيه feedback؟', 'الكلاسيكي <b>لأ</b>. الـ <b>iterative</b> فيه feedback paths. بس "أهم ميزة feedback" يعني <b>Agile</b>.'], ['الـ Agile يعني من غير توثيق؟', 'لأ. توثيق <b>أقل</b>، مش صفر.'], ['مين بيعمل الـ acceptance test؟', '<b>العميل</b>، مش المبرمج.']] : [['Five phases or six?', 'Five are the <b>phases of the software life cycle</b>. Six are the Lab 1 steps, or the classical waterfall.'], ['Does waterfall have feedback?', 'The classical one: <b>no</b>. The <b>iterative</b> one has feedback paths. But "most important feature: feedback" means <b>Agile</b>.'], ['Is Agile "no documentation"?', 'No. <b>Less</b>, not zero.'], ['Who performs acceptance tests?', 'The <b>customers</b>, not the programmers.']]} />`),

        pg(t('Bullet points', 'الخلاصة'), html`<${Bullets} items=${A ? ['الـ life cycle model وصف ورسم: <b>الأنشطة وترتيبها</b>.', 'الخمس مراحل: متطلبات، تصميم، تنفيذ، اختبار سيستم، <b>تشغيل وصيانة (الأطول)</b>.', 'الصيانة من مرتين لأربع مرات التطوير، بسبب <b>تغيير المتطلبات</b>.', 'الـ waterfall أهم ميزة فيه الـ <b>linearity</b>، والـ iterative بيضيف feedback paths.', 'الـ prototype: <b>نسخة لعبة</b> للـ GUI والمتطلبات الناقصة.', 'الـ evolutionary: <b>نسخ شغالة</b> ورا بعض.', 'الـ spiral: كل لفة مرحلة، و<b>risk management</b>.', 'الـ V-model فيه <b>testing</b> من الأول، والـ acceptance بيعمله العميل.', 'الـ Agile أهم ميزة فيه الـ <b>feedback</b>، والـ Scrum معناه incremental progress.', '<b>مفيش نموذج أحسن دايمًا.</b>'] : ['A life cycle model describes and draws <b>the activities and their order</b>.', 'Five phases: requirements, design, implementation, system testing, <b>operation and maintenance (longest)</b>.', 'Maintenance costs 2 to 4 times development, because <b>requirements change</b>.', 'Waterfall: <b>linearity</b>. Iterative adds feedback paths.', 'Prototype: a <b>toy version</b>, for a GUI or incomplete requirements.', 'Evolutionary: successive <b>working versions</b>.', 'Spiral: each loop is a phase; <b>risk management</b>.', 'V-model: <b>testing</b> from the start; customers do acceptance.', 'Agile: <b>feedback</b>. Scrum: incremental progress.', '<b>No single model is best.</b>']} />`),

        pg(null, html`<div className="hf-end">
            <${H1}>${t('One full cycle. Well done.', 'لفة كاملة. برافو عليك.')}</${H1}>
            <${P}>${t('Like every good model, this one has a feedback path: go back wherever you felt unsure.', 'زي أي نموذج شاطر، فيه سكة رجوع: ارجع لأي حتة مش متأكد منها.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [2], t: Date.now() } }}>${t('Take the Lecture 2 quiz', 'حل كويز المحاضرة 2')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 2, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 2, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}></div>`)
      ].map((x, i, all) => i === all.length - 1 ? Object.assign(x, { center: true }) : x);
    }
  };
})();
