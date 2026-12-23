// Head First chapter for Business Administration Lecture 1 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Fundamentals of Management: the definition, science and art, the characteristics, the importance and the levels, the five functions, the functions of the organization, old and new manager,
// effectiveness and efficiency, the eight practices, the challenges, and the book's part: kinds of managers, skills, activities, legal forms, the systems approach, the environment.
// Every fact comes from the lecture's notes; analogies and scenes marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.ba = H.chapters.ba || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-ba1')) {
    const s = document.createElement('style'); s.id = 'hf-css-ba1';
    s.textContent = `
.hfb .hf-ba1-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-ba1-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-ba1-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-ba1-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-ba1-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.48; }
.hfb .hf-ba1-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-ba1-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-ba1-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-ba1-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-ba1-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-ba1-two p{ line-height:1.52; }
.hfb .hf-ba1-ol{ display:grid; gap:6px; margin:0; padding:0; list-style:none; }
.hfb .hf-ba1-ol li{ display:grid; grid-template-columns:20px minmax(0,1fr); gap:7px; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-ba1-ol li > i{ width:20px; height:20px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/20px var(--body); text-align:center; }
.hf-ar .hf-ba1-ol li{ line-height:1.52; }
.hfb .hf-ba1-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:8px; background:var(--paper); }
.hfb .hf-ba1-tabs{ display:flex; gap:4px; }
.hfb .hf-ba1-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-ba1-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-ba1-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-ba1-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-ba1-scn{ margin:0; min-height:78px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-ba1-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-ba1-pick{ display:grid; gap:5px; }
.hfb .hf-ba1-pick button{ font:600 14px/1.2 var(--body); min-height:36px; padding:4px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:left; }
.hfb .hf-ba1-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-ba1-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-ba1-fb{ margin:0; font-size:13.5px; line-height:1.38; color:var(--ink); min-height:56px; } .hf-ar .hf-ba1-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
`;
    document.head.appendChild(s);
  }

  // Which function? our own scenes from one restaurant, one for each function
  const FN = ['Planning', 'Organizing', 'Staffing', 'Influencing', 'Controlling'];
  const SCN = [
    { a: 2, en: '40 people applied for the job of chef. The owner interviews them and chooses the right one.', ar: 'فيه 40 واحد قدّموا على وظيفة الشيف. صاحبة المطعم قابلتهم واختارت المناسب.', w: 'a pool of applicants, then a choice from that pool.', wa: 'جمعنا متقدمين واخترنا منهم، وده الـ pool of applicants.' },
    { a: 4, en: 'Orders should take 15 minutes, but today they take 25. She finds out why and fixes it.', ar: 'الطلب المفروض ياخد 15 دقيقة، والنهارده بياخد 25. عرفت السبب وصلّحته.', w: 'measurement and correction of performance.', wa: 'قسنا الأداء وصلّحناه، وده الـ measurement and correction.' },
    { a: 0, en: '"To open the second branch in June, which jobs must be done?" She writes the list.', ar: 'سألت نفسها: عشان نفتح الفرع التاني في يونيو، إيه المهام اللي لازم تتعمل؟ وكتبت القايمة.', w: 'determining the tasks that attain the goal.', wa: 'حددنا المهام المطلوبة عشان الهدف، وده الـ determining tasks.' },
    { a: 3, en: 'The team is tired. She talks to them, encourages them, and shows them the way.', ar: 'الفريق تعبان. اتكلمت معاهم وشجعتهم ووضّحت لهم الطريق.', w: 'guiding members in appropriate directions, by communicating and motivating.', wa: 'وجّهنا الناس في الاتجاه الصح بالتواصل والتحفيز، وده الـ guiding.' },
    { a: 1, en: 'She takes the list and gives each task to someone: Omar the decoration, Sara the suppliers. She also divides the budget.', ar: 'مسكت القايمة ووزّعتها: عمر للديكور، وسارة للموردين. وقسّمت كمان الميزانية.', w: 'assigning the tasks, and orderly uses for the resources.', wa: 'وزّعنا المهام ونظمنا الموارد، وده الـ assigning tasks.' }
  ];
  function FunctionGame() {
    const ar = useAr(), [k, setK] = H.K.useSlot('fn:k', 0), [pick, setPick] = H.K.useSlot('fn', {});
    const s = SCN[k], p = pick[k], right = SCN.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-ba1-game hf-in">
      <div className="hf-ba1-tabs" dir="ltr" role="group" aria-label="Scenes">${SCN.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Scene ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-ba1-scn">${ar ? s.ar : s.en}</p>
      <div className="hf-ba1-pick" dir="ltr">${FN.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-ba1-fb">${p == null ? (ar ? 'اختار الوظيفة اللي صاحبة المطعم بتعملها.' : 'Pick the function the owner is performing.') : ar ? (p === s.a ? 'صح! ' : 'مش دي. الإجابة اللي بالأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % SCN.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>
        <button className="hf-btn" onClick=${() => { const n = {}; SCN.forEach((x, j) => { n[j] = x.a; }); setPick(n); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button>
        ${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / 5</bdi></span>`}</div></div>`;
  }

  H.chapters.ba[1] = {
    title: 'Fundamentals of Management', kicker: 'Chapter 1', run: 'fundamentals of management',
    ar: { title: 'أساسيات الـ Management', kicker: 'الفصل 1', run: 'أساسيات الإدارة' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 1), arL = (window.AR && window.AR.ba && window.AR.ba.lectures && window.AR.ba.lectures[1]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without)
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false);
      const page = (el, sec) => ({ el, sec });
      const OL = ({ items, from = 1 }) => html`<ol className="hf-ba1-ol hf-in">${items.map((x, i) => html`<li key=${i}><i>${i + from}</i><span>${T(x)}</span></li>`)}</ol>`;
      // rows of cells; the first row is the head when head is set, the first column is the key
      const TB = ({ cols, rows, head }) => html`<div className="hf-ba1-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-ba1-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${T(a[1])}</p></div><div><b className="t">${T(b[0])}</b><p>${T(b[1])}</p></div></div>`;
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const PS = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const prac = t('Practice questions', 'أسئلة تدريب');
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You and six friends want to run a one-day football tournament. You have some money, a pitch, and one week. What must somebody do so that it really happens?', 'إنت وستة من صحابك عايزين تعملوا دورة كورة يوم واحد. معاكم شوية فلوس وملعب وأسبوع واحد. إيه اللي لازم حد يعمله عشان الدورة تحصل فعلًا؟')}</${Box}>
          ${PS('Decide the tasks, share them out, choose the referee, push everyone, check. That is this whole chapter.', 'تحدد المهام، وتوزعها، وتختار الحكم، وتشجع الناس، وتتابع. هو ده الفصل كله.')}
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">${t('ours', 'مننا')}</span><span>${t('"Ours" = not from the slides or the book. "Book" = only in the book.', '"من عندنا" يعني مش من السلايدز ولا الكتاب. و"من الكتاب" يعني مش في السلايدز.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Tap the page edges, swipe, or use the arrow keys.', 'اضغط على طرف الصفحة، أو اسحب، أو استخدم الأسهم.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">1</span><span className="t">${A ? html`الفصل الأول<br/>Management` : html`Chapter one<br/>Management`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Getting Things Done, With People', 'إزاي تخلّص الشغل، بالناس')}</${H1}></div>
          <${Talk} who="dev">${X('I will do everything myself. It is faster!', 'أنا هعمل كل حاجة بنفسي. أسرع!')}</${Talk}>
          <${Talk} who="mgr" flip=${true}>${X('For one task, maybe. For a hospital, a hotel, or a school? Somebody must <b>coordinate</b> all these people.', 'لو مهمة واحدة ماشي. بس مستشفى أو فندق أو مدرسة؟ لازم حد <b>ينسّق</b> بين كل الناس دي.')}</${Talk}>
          <${P}>${X('In this chapter: what management is, its <b>5 characteristics</b>, <b>3 levels</b>, <b>5 functions</b>, the old and the new manager, <b>8 practices</b>, <b>5 challenges</b>, and then the book\'s extra part.', 'في الفصل ده: يعني إيه إدارة، و <b>5 خصائص</b>، و <b>3 مستويات</b>، و <b>5 وظايف</b>، والمدير القديم والحديث، و <b>8 ممارسات</b>، و <b>5 تحديات</b>، وبعدها الزيادة اللي في الكتاب.')}</${P}>`, t('What is management?', 'يعني إيه management؟')),

        page(html`
          <${H1}>${t('What is management?', 'يعني إيه management؟')}</${H1}>
          <${Def}>${X('<b>Management</b> is the process of using different <b>resources</b> (human/ physical/ financial/ technical, etc.) to achieve specific <b>objectives</b>, through carrying out the <b>functions</b> of planning, organizing, staffing, leading, and controlling.', 'الـ <b>management</b> هي عملية استخدام <b>موارد</b> مختلفة (بشرية ومادية ومالية وفنية وغيرها) عشان نحقق <b>أهداف</b> محددة، عن طريق <b>الوظايف</b> الخمسة: التخطيط والتنظيم والـ staffing والقيادة والرقابة.')}</${Def}>
          <${Def}>${X('<b>Manager</b>: a person responsible for the work performance of other people.', 'الـ <b>manager</b> هو شخص مسؤول عن أداء شغل ناس تانية.')}</${Def}>
          ${PS('The slide introduces this definition as the one of <b>Herbert Simon</b>. The book gives the same definition without naming him.', 'الـ slide بتقول إن ده تعريف <b>Herbert Simon</b>. والكتاب كاتب نفس التعريف من غير اسمه.')}
          <${Grow} />
          <${Box} kind="watch">${S('<b>The process</b> = management. <b>The person</b> = manager. The exam has asked for both, so read that word first.', 'لو السؤال قال <b>process</b> يبقى management، ولو قال <b>person</b> يبقى manager. الاتنين جم في الامتحان، فاقرا الكلمة دي الأول.')}</${Box}>`),

        page(html`<${Fig} name="ba-define" head=${t('Three parts, one process', 'تلات أجزاء في عملية واحدة')} />`),

        page(html`
          <${H2}>${t('Write the scientific term', 'اكتب المصطلح العلمي')}</${H2}>
          ${PS('<b>Final 2022/23:</b> "The process of using different resources to achieve specific objectives through carrying out the managerial functions."', 'امتحان <bdi dir="ltr">2022/23</bdi>:<span class="ltr">"The process of using different resources to achieve specific objectives through carrying out the managerial functions."</span>')}
          <${Reveal} id="w1"><${Hand}>Management</${Hand}></${Reveal}>
          ${PS('<b>Final 2024/25:</b> "The person who is responsible for the work performance of other people."', 'امتحان <bdi dir="ltr">2024/25</bdi>:<span class="ltr">"The person who is responsible for the work performance of other people."</span>')}
          <${Reveal} id="w2"><${Hand}>Manager</${Hand}></${Reveal}>
          <${Grow} />
          <${Box} kind="relax">${S('<b>Process</b> (book): a series of activities/ operations undertaken and conducted for achieving a specific objective. It is a systematic way of doing things.', 'كلمة <b>process</b> في الكتاب معناها سلسلة أنشطة بنعملها عشان نوصل لهدف محدد، يعني طريقة منظمة لعمل الحاجة.')}</${Box}>`),

        page(html`
          <${H2}>${t('What the big names said', 'الأسامي الكبيرة قالت إيه')}</${H2}>
          <${TB} cols="82px 1fr" rows=${[
            ['George R. Terry', 'a distinct process consisting of planning, organizing, actuating, and controlling, performed to determine and accomplish stated objectives by the use of human beings and other resources'],
            ['Henri Fayol', 'to manage is to forecast and to plan, to organize, to command, to coordinate, and to control'],
            ['Peter Drucker', 'a multi-purpose organ that manages business, and manages managers, and manages workers and work'],
            ['Harold Koontz', 'the art of getting things done through and with people in formally organized groups'],
            ['Mary Parker Follett ‡', 'the art of getting things done through people']].map(r => r.map(c => '<bdi dir="ltr">' + c + '</bdi>'))} />
          ${PS('‡ The book prints her name "Fallett".', 'الكتاب كاتب اسمها Fallett ‡')}
          <${Grow} />
          <${Hand}>${t('forecast = Fayol. organ = Drucker. actuating = Terry.', 'كلمة forecast تفكرك بـ Fayol')}</${Hand}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Who said it?', 'مين اللي قال؟')}>${S('Tap a name, then the words that belong to it.', 'اضغط على الاسم، وبعده على الكلام بتاعه.')}</${Box}>
          <${Match} id="who" left=${['Terry', 'Fayol', 'Drucker', 'Koontz', 'Follett']} right=${['multi-purpose organ', 'through people (the short one)', 'planning, organizing, actuating, controlling', 'forecast, command, coordinate', 'formally organized groups']} answer=${[2, 3, 0, 4, 1]} />`),

        page(html`
          <${H2}>${t('In simple words (book)', 'بكلام بسيط من الكتاب')}</${H2}>
          <${Def}>${X('Utilizing <b>available resources</b> in the <b>best possible manner</b>, for achieving <b>well-defined objectives</b>.', 'إنك تستخدم <b>الموارد المتاحة</b> <b>بأحسن شكل ممكن</b>، عشان توصل لـ <b>أهداف واضحة</b>.')}</${Def}>
          <${TB} cols="auto 1fr" rows=${A ? [['المدخلات (6)', 'كلهم بيبدأوا بحرف M:<br><span class="ltr">men, money, materials, machines, methods, markets</span>'], ['الناتج', 'تحقيق الأهداف']] : [['6 basic inputs', 'men, money, materials, machines, methods, and markets'], ['Output', 'the achievement of objectives']]} />
          <${H2}>${t('Across borders', 'بره الحدود')}</${H2}>
          ${PS('<b>International management</b>: the practice of managing business operations in <b>more than one country</b>, for a <b>multinational organization</b>. It requires more knowledge:', 'الـ <b>international management</b> هي إدارة الشغل في <b>أكتر من دولة</b>، لمنظمة اسمها <b>multinational organization</b>. ومحتاجة معرفة زيادة:')}
          <${UL} items=${A ? ['قوانين الشغل في كل دولة', 'العادات والقوانين المحلية', 'التعامل بأكتر من عملة'] : ['the business regulations of each nation', 'local customs and laws', 'handling transactions in multiple currencies']} />
          <${Grow} />
          <${Talk} who="mgr" think=${true}>${X('Same goal, three countries, three currencies. I need to study more.', 'نفس الهدف، بس تلات دول وتلات عملات. لازم أذاكر أكتر.')}</${Talk}>`),

        page(html`
          <${H1}>${t('Science or art?', 'علم ولا فن؟')}</${H1}>
          <${Two} a=${[t('Science', 'العلم (science)'), t('knowledge, principles, theories', 'معرفة ومبادئ ونظريات')]} b=${[t('Art', 'الفن (art)'), t('talent, skills, experience', 'موهبة ومهارات وخبرة')]} />
          <${Hand}>${t('Science + Art = Management', 'العلم + الفن = الإدارة')}</${Hand}>
          <${Def}>${X('Science and art are <b>complementary</b> in management.', 'العلم والفن <b>بيكمّلوا بعض</b> في الإدارة، والكلمة المطلوبة في الامتحان هي <b>complementary</b>.')}</${Def}>
          <${UL} items=${A ? ['مدير من غير نظريات ومبادئ <b>مش هيعرف يمارس</b> الإدارة.', 'ومعرفة المبادئ لوحدها <b>مش بتضمن النجاح</b> لو مش عارف فن استخدامها.'] : ['Managers without theories or principles <b>cannot practise</b>.', 'Knowledge of principles alone <b>will not guarantee</b> successful results if one does not know the art of using them.']} />
          <${Grow} />
          <${Talk} who="dev">${X('So a cook needs the recipe <b>and</b> the hand that cooks!', 'يعني الطباخ محتاج الوصفة <b>و</b> كمان النَفَس في الطبيخ!')}</${Talk}>
          <${Hand}>${t('(our analogy)', '(تشبيه من عندنا)')}</${Hand}>`, t('Science and art', 'علم وفن')),

        page(html`
          <${H2}>${t('How science works (book)', 'العلم بيشتغل إزاي (من الكتاب)')}</${H2}>
          <${OL} items=${A ? ['نحدد الحقايق <b>(facts)</b> بالملاحظة، ونفضل نتأكد منها.', 'ندور على علاقة سبب ونتيجة، ودي <b>hypotheses</b> وبنختبر دقتها.', 'اللي يطلع صح منها يبقى <b>principles</b>، وبتتوقع اللي هيحصل في المواقف الشبه بعض.', 'مجموعة مبادئ مرتبطة ببعض اسمها <b>theory</b>.'] : ['Determine the <b>facts</b> by observation and keep verifying them.', 'Look for causal relations. These generalizations are <b>hypotheses</b>, tested for accuracy.', 'Hypotheses found to be true are <b>principles</b>. They predict what will happen in similar situations.', 'A set of related principles is a <b>theory</b>.']} />
          <${Def}>${X('<b>Science</b> is a set of related and accumulated knowledge, collected by the scientific method. It explains phenomena in order to <b>understand and describe</b> them, <b>interpret</b> the reasons, <b>predict</b> the following behavior, and finally <b>control</b> it.', 'الـ <b>science</b> معرفة مترابطة ومتراكمة اتجمعت بالطريقة العلمية. هدفها <b>نفهم ونوصف</b> الظاهرة، و <b>نفسّر</b> أسبابها، و <b>نتوقع</b> اللي جاي، وفي الآخر <b>نتحكم</b> فيه.')}</${Def}>
          <${Grow} />
          <${Hand} arrow="up">${t('facts, hypotheses, principles, theory', 'حقايق، وبعدها فروض، وبعدها مبادئ، وبعدها نظرية')}</${Hand}>`),

        page(html`
          <${H2}>${t('Which kind? (figure 1)', 'أنهي نوع من العلوم؟ (figure 1)')}</${H2}>
          <${TB} cols="auto auto 1fr" head=${true} rows=${[['Kind', 'Branch', 'Examples'], ['Social', '(one group)', 'psychology, sociology, economics, <b>management</b>'], ['Exact', 'Natural', 'physics, chemistry'], ['Exact', 'Applied', 'engineering, medicine'], ['Exact', 'Formal', 'mathematics, statistics']].map(r => r.map(c => '<bdi dir="ltr">' + c + '</bdi>'))} />
          ${PS('Management is a <b>social science</b>. Exact sciences have a predictive power; all social sciences have lacked exactness.', 'الإدارة <b>علم اجتماعي</b>. العلوم الدقيقة بتقدر تتوقع، أما العلوم الاجتماعية فمفيهاش الدقة دي.')}
          <${Grow} />
          <${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${pq('p-soc', /belongs to which kind of sciences/)}</${Box}>`),

        page(html`
          <${Fireside} sub=${t("Tonight's talk: who solves the manager's problem? (the talk is ours, the facts are the book's)", 'كلام الليلة: مين يحل مشكلة المدير؟ (الحوار من عندنا، والمعلومات من الكتاب)')} />
          <${Chat} names=${A ? ['العلم', 'الفن'] : ['Science', 'Art']} lines=${A ? [
            [0, 'أنا بحل المشكلة بشكل <b>منطقي وموضوعي ومنظم</b>: بيانات، ونماذج رقمية، وأساليب اتخاذ قرار.'], [1, 'وأنا بقرر <b>بالحدس والخبرة</b> والإحساس الشخصي.'],
            [0, 'المشاكل <b>الروتينية الواضحة</b> بتاعتي.'], [1, 'والمشاكل <b>الغريبة اللي مش روتين</b> بتاعتي، ولما الاختيارات كلها شكلها حلو.'],
            [0, 'محتاج مهارات <b>technical</b> و <b>diagnostic</b>.'], [1, 'وأنا محتاج مهارات <b>conceptual</b> و <b>interpersonal</b>.']
          ] : [
            [0, 'I am <b>rational, logical, objective, systematic</b>: data, quantitative models, decision making techniques.'], [1, 'I decide by <b>intuition, experience, instinct</b>, and personal insights.'],
            [0, '<b>Routine and straightforward</b> issues are mine.'], [1, '<b>Unusual, non-routine</b> problems are mine. So are options that look equally attractive.'],
            [0, 'I need <b>technical and diagnostic</b> skills.'], [1, 'I need <b>conceptual and interpersonal</b> skills.']
          ]} />
          <${Grow} />
          ${PS('<b>Chapter question:</b> "Management is an art"; give your opinion.', 'من أسئلة الشابتر:<span class="ltr">"Management is an art"; give your opinion.</span>')}
          <${Reveal} id="w3">${PS('True but not complete: it is <b>both</b> a science and an art, and the two are <b>complementary</b>.', 'الجملة صح بس ناقصة: الإدارة <b>علم وفن مع بعض</b>، والاتنين <b>complementary</b>.')}</${Reveal}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Science or art?', 'علم ولا فن؟')}>${S('S = science side, A = art side.', 'الحرف S يعني العلم، والحرف A يعني الفن.')}</${Box}>
          <${Sort} id="sa" bins=${[['S', 'Science'], ['A', 'Art']]} items=${A ? [['نظريات ومبادئ', 0], ['موهبة وخبرة', 1], ['نماذج رقمية وبيانات', 0], ['قرار بالحدس', 1], ['مشكلة روتينية وواضحة', 0], ['مشكلة أول مرة تحصل', 1]] : [['theories and principles', 0], ['talent and experience', 1], ['quantitative models and data', 0], ['a decision by intuition', 1], ['a routine, straightforward issue', 0], ['an unusual, non-routine problem', 1]]} />
`),

        page(html`
          <${Box} kind="exam">${mq('e-comp', /Science and art are/)}</${Box}>
          <${H2}>${t('Where do the skills come from? (figure 2)', 'المهارات بتيجي منين؟ (figure 2)')}</${H2}>
          <${OL} items=${A ? ['<b>تعليم</b>: أساس تعليمي كويس، وتعليم مستمر طول العمر.', '<b>خبرة</b>: أول شغل، وبعده خبرات مستمرة في مهام متنوعة.'] : ['<b>Education</b>: a sound educational base and continued life-long educational experiences.', '<b>Experience</b>: initial job experiences and continued experiences through a variety of job assignments.']} />
          ${PS('Together: successful acquisition and utilization of basic management skills.', 'الاتنين مع بعض: تكتسب مهارات الإدارة الأساسية وتستخدمها بنجاح.')}`),
        page(html`
          <${H1}>${t('Five characteristics', 'خمس خصائص')}</${H1}>
          <${OL} items=${A ? ['عملية اجتماعية <b>(social process)</b>.', 'نشاط قايم على الفعل <b>(action-based)</b>.', 'بتحقق نتايج <b>عن طريق تنسيق مجهود ناس تانية</b>.', 'الكمبيوتر <b>بيساعدها بس مش بيحل محلها</b>.', 'متغيرة ومتجددة <b>(dynamic and innovative)</b>.'] : ['Management is a <b>social process</b>.', 'Management is an <b>action-based</b> activity.', 'Management involves <b>achieving results through coordinating the efforts of others</b>.', 'Management is <b>aided, but not replaced by computers</b>.', 'Management is <b>dynamic and innovative</b>.']} />
          <${UL} items=${A ? ['كلمة <b>dynamic</b>: بتتكيف مع التغيرات الاقتصادية والاجتماعية والسياسية والتكنولوجية وتغيرات الموارد البشرية.', 'كلمة <b>innovative</b>: الأساليب بتتعدل حسب كل موقف، فمش لازم مدير يكرر قرارات مدير تاني.'] : ['<b>Dynamic</b>: it adjusts itself to economic, social, political, technological, and human resources changes.', '<b>Innovative</b>: techniques are adjusted to each situation, so one manager need not repeat the decisions of another.']} />
          <${Grow} />
          <${Box} kind="watch">${S('<b>Social process</b> = it <b>takes place through people</b>. It does <b>not</b> mean "it aims at predetermined objectives".', 'معنى <b>social process</b> إنها <b>بتتم من خلال الناس</b>، و <b>مش</b> معناها إنها بتهدف لأهداف محددة مسبقًا.')}</${Box}>`, t('Characteristics', 'الخصائص')),

        page(html`
          <${H2}>${t('The same trap, asked twice', 'نفس الفخ جه مرتين')}</${H2}>
          <${Box} kind="exam">${mq('e-soc1', /social process means that:/)}</${Box}>
          <${Grow} />
          <${Talk} who="cpu">${X('I supply information, process data, and give feedback.', 'أنا بدّي معلومات، وبعالج البيانات، وبدّي feedback.')}</${Talk}>
          <${Talk} who="mgr" flip=${true}>${X('You <b>aid</b> me. You do not <b>replace</b> me.', 'إنت <b>بتساعدني</b>، بس مش <b>بتاخد مكاني</b>.')}</${Talk}>`),
        page(html`
          <${Box} kind="exam">${mq('e-soc2', /social process means that it aims/)}<${Gap} h=${12} />${mq('e-dyn', /dynamic and innovative process/)}</${Box}>`),

        page(html`
          <${H2}>${t("The book's 16, part one", 'الـ 16 خاصية في الكتاب، أول نص')}</${H2}>
          <${TB} cols="112px 1fr" rows=${A ? [['1. A managerial process', 'عملية، مش مجرد مجموعة أفراد. بتخطط وتنظم وتوجه وتوحّد مجهود الناس.'], ['2. A social process', 'بتتم من خلال الناس.'], ['3. Action-based', 'بتدور على نتايج (مبيعات وأرباح)، مش فلسفة نظرية.'], ['4. Results through others', 'المدير بيوجه ويحفز اللي معاه.'], ['5. A group activity', 'نشاط جماعي مش فردي.'], ['6. Intangible', 'مش بتتشاف، زي روح خفية، بس بتبان في النتايج.'], ['7. Aided, not replaced', 'الكمبيوتر أداة قوية، والمدير أساسي.'], ['8. All-pervasive', 'موجودة في كل الأقسام والأنشطة والموظفين.']] : [['1. A managerial process', 'A process, not merely a body of individuals: planning, organizing, directing, unifying human efforts.'], ['2. A social process', 'Takes place through people.'], ['3. Action-based', 'Result-oriented (sales, profit), not an abstract philosophy.'], ['4. Results through the efforts of others', 'Managers guide and motivate subordinates.'], ['5. A group activity', 'Collective, not an isolated individual one.'], ['6. Intangible', 'Like an invisible spirit; noticed in concrete results.'], ['7. Aided, not replaced by computers', 'A powerful tool, but managers remain essential.'], ['8. All-pervasive', 'Covers all departments, activities, and employees; universal.']]} />`),

        page(html`
          <${H2}>${t("The book's 16, part two", 'الـ 16 خاصية في الكتاب، تاني نص')}</${H2}>
          <${TB} cols="112px 1fr" rows=${A ? [['9. Art, science, profession', 'فن: مهارات خاصة بالفرد. علم: معرفة منظمة. مهنة: قايمة على معرفة متقدمة.'], ['10. Coordination', 'التنسيق جوهر الإدارة: وحدة وانسجام، ومحتاج تواصل فعال.'], ['11. Innovative', 'الأساليب بتتعدل حسب الموقف.'], ['12. Operational levels', 'المستويات العليا مهامها أهم، والأقل بتعمل الروتين.'], ['13. Different from ownership', 'المدير بيدير نيابة عن الملاك، ومش هو المالك.'], ['14. Vast scope', 'بتغطي كل جوانب البيزنس.'], ['15. Dynamic', 'بتتكيف بالتوقعات وتغيير السياسات.'], ['16. Predetermined objectives', 'المنظمة موجودة عشان تحقق أهداف محددة.']] : [['9. An art, a science, and a profession', 'Unique skills; organized knowledge; advanced and cultivated knowledge.'], ['10. Aims at coordination', 'The essence of management: unity and harmony; needs effective communication.'], ['11. Innovative', 'Techniques are adjusted as the situation requires.'], ['12. Different operational levels', 'Higher: more important duties. Lower: routine functions.'], ['13. Different from ownership', 'Managers manage on behalf of the owners.'], ['14. Vast scope', 'Covers all aspects of business.'], ['15. Dynamic', 'Adjusts by suitable forecasts and policy changes.'], ['16. Predetermined objectives', 'An organization exists to attain specific objectives.']]} />
          <${Grow} />
          <${Hand} arrow="up">${t('number 16 is the one they swap with number 2', 'رقم 16 هي اللي بتتبدل مع رقم 2 في الأسئلة')}</${Hand}>`),

        page(html`
          <${H1}>${t('Why do we need it?', 'محتاجينها ليه؟')}</${H1}>
          <${Def}>${X('The importance of management stems from the <b>need for coordination of human efforts</b> for achieving the <b>organizational goals</b>.', 'أهمية الإدارة جاية من <b>الحاجة لتنسيق مجهود الناس</b> عشان نحقق <b>أهداف المنظمة</b>.')}</${Def}>
          <${UL} items=${A ? ['في <b>كل المنظمات</b>: تجارية وعامة وتطوعية، مستشفيات وفنادق ومدارس وغيرها.', 'وعلى <b>كل المستويات</b>.'] : ['In <b>all organizations</b>: business, public, voluntary; hospitals, hotels, schools, etc.', 'At <b>all levels</b>.']} />
          <${Grow} />
          <${Box} kind="watch">${S('"<b>Only</b> in business", "<b>only</b> in the public sector", "<b>only</b> at the top level": all <b>False</b>.', 'أي جملة فيها <b>only</b> (بس الشركات، أو بس القطاع العام، أو بس الإدارة العليا) إجابتها <b>غلط</b>.')}</${Box}>
          <${Talk} who="cust">${X('A charity has no profit. Does it need a manager?', 'جمعية خيرية ومفيش مكسب. محتاجة مدير؟')}</${Talk}>
          <${Talk} who="mgr" flip=${true}>${X('It has people, money, and a goal. So yes!', 'عندها ناس وفلوس وهدف. يبقى أكيد!')}</${Talk}>`, t('Importance and levels', 'الأهمية والمستويات')),

        page(html`
          <${Box} kind="exam">${mq('e-pub', /only in the public sector/)}<${Gap} h=${12} />${mq('e-prof', /only in the profit-seeking/)}</${Box}>`),

        page(html`
          <${H2}>${t('Six reasons (book)', 'ست أسباب (من الكتاب)')}</${H2}>
          <${OL} items=${A ? ['توجيه وتنسيق ورقابة مجهود المجموعة.', 'تحقيق أهداف الشغل بشكل منظم.', 'تنفيذ الوظايف الإدارية الأساسية.', 'تواصل فعال على كل المستويات.', 'تحفيز الموظفين.', 'نجاح المنظمة واستقرارها.'] : ['Direction, coordination, and control of group efforts.', 'Orderly achievement of business objectives.', 'Performance of basic managerial functions.', 'Effective communication at all levels.', 'Motivation of employees.', 'Success and stability of the business enterprise.']} />
          ${PS('Management is like a <b>human brain</b>, and its role is accepted in all sectors: private, public, joint, and cooperative. George Terry: "ineffective management cuts at the very roots of economy of an enterprise".', 'الكتاب بيشبّه الإدارة بـ <b>مخ الإنسان</b>، ودورها مقبول في كل القطاعات: الخاص والعام والمشترك والتعاوني. وقال George Terry إن الإدارة الفاشلة بتقطع جذور اقتصاد المنظمة.')}
          <${H2}>${t('Why do so many people study it?', 'ليه ناس كتير بتدرسها؟')}</${H2}>
          <${OL} items=${A ? ['الموارد <b>غالية وقليلة</b>، والمديرين بيقرروا نستخدمها إزاي.', 'كلنا بنتعامل مع <b>مديرين وزمايل</b>.', 'طريق لشغل <b>مرتبه كويس</b> وممتع ومُرضي.'] : ['Resources are <b>valuable and scarce</b>, and managers decide how they are used.', 'Almost all of us deal with <b>bosses and coworkers</b>.', 'It is a path to a job that <b>pays well</b> and gives an interesting, satisfying career.']} />`),

        page(html`<${Fig} name="ba-levels" head=${t('Three levels. Draw this pyramid.', 'تلات مستويات. اتعلم ترسم الهرم ده.')} />`),
        page(html`<${Box} kind="exam">${mq('e-imp', /importance of management stems/)}<${Gap} h=${12} />${mq('e-heads', /Heads of departments/)}</${Box}>`),

        page(html`
          <${H1}>${t('Five functions', 'خمس وظايف')}</${H1}>
          <${TB} cols="108px 1fr" rows=${A ? [['1. Planning', 'تحديد <b>المهام</b> المطلوبة عشان نحقق الأهداف، الطويلة والقصيرة المدى.'], ['2. Organizing', '<b>توزيع</b> المهام اللي طلعت من التخطيط على الناس، وتنظيم استخدام كل الموارد.'], ['3. Staffing', 'نجمع <b>متقدمين</b> ونختار منهم الشخص المناسب، في المكان المناسب، في الوقت المناسب.'], ['4. Influencing (Leading)', '<b>توجيه</b> أنشطة المنظمة وأعضائها في الاتجاهات المناسبة: تواصل وتحفيز وقيادة وتوجيه.'], ['5. Controlling (Monitoring)', 'عملية <b>مستمرة</b>: <b>قياس الأداء وتصحيحه</b> عشان نتأكد إن الأهداف والخطط اتحققت.']] : [['1. Planning', '<b>Determining tasks</b> (jobs) that must be performed to attain the organizational goals, long-term and short-term.'], ['2. Organizing', '<b>Assigning the tasks</b> developed during planning to different members, and establishing orderly uses for all resources.'], ['3. Staffing', 'Creates a <b>pool of applicants</b> and makes a choice from it, to provide the right person in the right place at the right time.'], ['4. Influencing (Leading)', '<b>Guiding</b> the activities of the organization and its members in appropriate directions: communicating, motivating, leading, directing.'], ['5. Controlling (Monitoring)', 'An <b>ongoing</b> process: the <b>measurement and correction</b> of performance, to make sure that objectives and plans are accomplished.']]} />
`, t('The five functions', 'الوظايف الخمسة')),

        page(html`<${Fig} name="ba-cycle" head=${t('A circle, not a line', 'دايرة مش خط')} />`),
        page(html`
          <${H2}>${t('Name that function (a restaurant, ours)', 'سمّي الوظيفة (مطعم من عندنا)')}</${H2}>
          <${FunctionGame} />`),
        page(html`
          <${H2}>${t('Whose definition is it?', 'التعريف ده بتاع مين؟')}</${H2}>
          <${Box} kind="exam">${mq('e-org', /"Organizing" is the process/)}<${Gap} h=${12} />${mq('e-inf', /"Influencing" is the process/)}</${Box}>`),
        page(html`
          <${Box} kind="exam">${mq('e-con', /Controlling is an ongoing/)}</${Box}>
          <${Grow} />
          <${Box} kind="watch">${S('The exam puts the definition of one function under the <b>name of another</b>. Match the bold words, then look at the name.', 'الامتحان بيجيب تعريف وظيفة ويحط عليه <b>اسم وظيفة تانية</b>. دوّر على الكلمة التقيلة الأول، وبعدها بص على الاسم.')}</${Box}>`),

        page(html`
          <${H1}>${t('Functions of the organization', 'وظايف المنظمة')}</${H1}>
          ${PS('The slide draws a second circle, with <b>six</b> functions:', 'الـ slide رسمت دايرة تانية فيها <b>ست</b> وظايف:')}
          <${TB} cols="1fr 1fr" rows=${A ? [['الإنتاج', 'الموارد البشرية'], ['التسويق', 'التمويل'], ['العلاقات العامة', 'البحث والتطوير <bdi dir="ltr">(R&amp;D)</bdi>']] : [['Production', 'Human resources'], ['Marketing', 'Finance'], ['Public relations', 'R&amp;D (research and development)']]} />
          <${Def}>${X('Functions of management and functions of the organization are <b>interrelated and complementary</b>, so we <b>cannot separate</b> between them.', 'وظايف الإدارة ووظايف المنظمة <b>مرتبطين وبيكمّلوا بعض</b>، فـ <b>مينفعش نفصل بينهم</b>.')}</${Def}>
          <${Grow} />
          <${Box} kind="relax">${S('The revision sheet accepts a shorter list as True (production, marketing, finance, HR). In an essay, write all six.', 'شيت المراجعة اعتبر قايمة أقصر صح (إنتاج وتسويق وتمويل وموارد بشرية). في المقالي اكتب الستة.')}</${Box}>`, t('Functions of the organization', 'وظايف المنظمة')),

        page(html`
          <${Box} kind="pencil" title=${t('Management or organization?', 'إدارة ولا منظمة؟')}>${S('M = function of management, O = function of the organization.', 'الحرف M يعني وظيفة إدارة، والحرف O يعني وظيفة منظمة.')}</${Box}>
          <${Sort} id="mo" bins=${[['M', 'Management'], ['O', 'Organization']]} items=${A ? [['التخطيط (planning)', 0], ['التمويل (finance)', 1], ['الـ staffing', 0], ['الموارد البشرية (human resources)', 1], ['الرقابة (controlling)', 0], ['العلاقات العامة (public relations)', 1], ['التوجيه (influencing)', 0]] : [['planning', 0], ['finance', 1], ['staffing', 0], ['human resources', 1], ['controlling', 0], ['public relations', 1], ['influencing', 0]]} />`),
        page(html`<${Box} kind="exam">${mq('e-f5', /functions of management are planning/)}<${Gap} h=${10} />${mq('e-f4', /functions of the organization are represented/)}</${Box}>`),
        page(html`
          <${Box} kind="exam">${mq('e-sep', /We can separate between/)}</${Box}>
          <${Box} kind="watch">${S('Here only the word "<b>can</b>" is wrong. The second half (each depends on the other) is the very reason why we <b>cannot</b>.', 'الغلط هنا في كلمة <b>can</b> بس. وتاني نص الجملة (كل واحدة معتمدة على التانية) هو نفسه السبب إننا <b>مينفعش</b> نفصل.')}</${Box}>
          <${Grow} />
          <${Talk} who="mgr">${X('My marketing department plans, organizes, and controls too. The two circles meet everywhere.', 'قسم التسويق عندي بيخطط وينظم ويراقب برضه. الدايرتين بيتقابلوا في كل حتة.')}</${Talk}>`),
        page(html`<${Fig} name="ba-old-new" head=${t('The boss and the team leader', 'الـ boss وقائد الفريق')} />`, t('Old and new manager', 'المدير القديم والحديث')),

        page(html`
          <${Interview} title=${t('The Old Manager, exposed', 'المدير القديم على المكشوف')} sub=${t('The talk is ours. The five points are the slide\'s.', 'الحوار من عندنا. والخمس نقط من الـ slide.')} lines=${A ? [
            ['المذيع', 'إنت شايف نفسك إيه؟'], ['القديم', 'أنا <b>boss</b>. أنا بدير الناس اللي في المجموعة.'],
            ['المذيع', 'وإيه اللي يهمك؟'], ['القديم', '<b>الأوامر والتعليمات</b>. وأغلب قراراتي باخدها <b>لوحدي</b>.'],
            ['المذيع', 'والموظفين يعرفوا الخطة؟'], ['القديم', 'لأ طبعًا. أنا <b>بخبي</b> المعلومات.'],
            ['الحديث', 'أنا <b>قائد فريق</b>، بشتغل <b>مع الناس وعشانهم</b>، ويهمني <b>النتايج</b>، وبدعوهم <b>يشاركوا في القرار</b>، و <b>بشارك</b> المعلومات.']
          ] : [
            ['Head First', 'How do you see yourself?'], ['Old', 'I am a <b>boss</b>. I <b>manage</b> group members.'],
            ['Head First', 'And what matters to you?'], ['Old', '<b>Commands and instructions</b>. I make most of my decisions <b>alone</b>.'],
            ['Head First', 'Do your people know the plan?'], ['Old', 'Of course not. I <b>hide</b> information.'],
            ['New', 'I am a <b>team leader</b>. I work <b>with and for</b> group members, I care about <b>results</b>, I <b>invite others</b> to join in decision making, and I <b>share</b> information.']
          ]} />
          <${Grow} />
          <${Box} kind="watch">${S('Slide: works "<b>with and for</b>"; book: "for". Write the slide\'s. And "<b>both</b> are bosses" or "<b>both</b> hide" is <b>False</b>.', 'في الصف التاني الـ slide كاتبة "with and for" والكتاب كاتب "for" بس. اكتب كلام الـ slide. وأي جملة بتقول إن <b>الاتنين</b> bosses أو بيخبوا المعلومات <b>غلط</b>.')}</${Box}>`),

        page(html`<${Box} kind="exam">${mq('e-oldn', /not one of the old manager/)}<${Gap} h=${10} />${mq('e-both', /Both the new manager and the old/)}</${Box}>`),

        page(html`
          <${H1}>${t('Right things, or things right?', 'الحاجة الصح ولا بطريقة صح؟')}</${H1}>
          <${Two} a=${['Effectiveness', t('Doing the <b>right things</b>.<br><br>Concerned about <b>meeting the planned goals</b>.', 'تعمل <b>الحاجة الصح</b>.<br><span class="ltr">doing the right things</span>بتهتم <b>بتحقيق الأهداف المخططة</b>.')]} b=${['Efficiency', t('Doing <b>things right</b>.<br><br>Concerned about <b>reducing costs</b> (money, time, effort).', 'تعمل الحاجة <b>بطريقة صح</b>.<br><span class="ltr">doing things right</span>بتهتم <b>بتقليل التكلفة</b> (فلوس ووقت ومجهود).')]} />
          <${Def}>${X('They are <b>both needed</b> to maximize the organizational performance and success. So management is concerned about <b>doing the right things right</b>.', '<b>الاتنين مطلوبين</b> عشان أداء المنظمة ونجاحها يوصلوا لأعلى مستوى. فالإدارة بتهتم بـ:<span class="ltr">doing the right things right</span>')}</${Def}>
          <${UL} items=${A ? ['القياس (من الكتاب): الـ effectiveness بنشوف المنظمة <b>قربت قد إيه من أهدافها</b>.', 'والـ efficiency بنشوف <b>نسبة الموارد</b> اللي اتستخدمت في الإنتاج.'] : ['Measured (book): effectiveness by <b>how close</b> organizations come to achieving their goals.', 'Efficiency by the <b>proportion of resources</b> used during the production process.']} />
          <${Grow} />
          <${Hand}>${t('effiCiency = Costs (our memory trick)', 'حرف الـ C في efficiency يفكرك بـ Costs (حيلة من عندنا)')}</${Hand}>`, t('Effectiveness and efficiency', 'الـ effectiveness والـ efficiency')),

        page(html`<${Fig} name="ba-eff-eff" head=${t('Four cases (figure 7, book)', 'أربع حالات (figure 7 من الكتاب)')} />`),
        page(html`
          <${Box} kind="exam">${mq('e-effc', /Effectiveness is concerned about reducing/)}</${Box}>
          <${Box} kind="exam">${mq('e-right', /doing the right things right/)}</${Box}>`),
        page(html`
          <${Box} kind="exam">${mq('e-eff', /"Efficiency" is concerned/)}</${Box}>
          <${Grow} />
          <${Def}>${X('<b>Organizational performance</b> (book): a measure of how <b>efficiently and effectively</b> managers use available resources to <b>satisfy customers</b> and <b>achieve organizational goals</b>. It increases in direct proportion to increases in efficiency and effectiveness.', 'الـ <b>organizational performance</b> (من الكتاب): مقياس لـ <b>كفاءة وفعالية</b> المديرين في استخدام الموارد، عشان <b>يرضوا العملاء</b> و <b>يحققوا الأهداف</b>. وبيزيد كل ما الاتنين يزيدوا.')}</${Def}>`),

        page(html`
          <${H1}>${t('Eight practices of successful organizations', 'تمن ممارسات للمنظمات الناجحة')}</${H1}>
          <${OL} items=${A ? ['<b>الأمان الوظيفي</b>: الموظف مش حاسس طول الوقت إنه ممكن يتمشي.', '<b>معايير عالية في اختيار الناس</b>: بنجذب متقدمين كتير وندور على الأكفأ لكل الوظايف.', '<b>لا مركزية القرار</b>: فرق بتدير نفسها وعندها سلطة تقرر، والمديرين بياخدوا قرارات كتير باستقلال.', '<b>مرتبات عالية نسبيًا حسب الأداء</b>: أحسن من المنافسين، وعلى قد أداء الموظف نفسه.'] : ['<b>Employment security</b>: workers do not feel a constant threat of being downsized or laid off.', '<b>High standards in selecting personnel</b>: attract a large number of applicants and find highly qualified candidates for all positions.', '<b>Decentralization of decision making</b>: self-managed teams with the authority to decide; managers can make many decisions independently.', '<b>Comparatively high compensation based on performance</b>: better than the competitors, and based on the employees\' own performance.']} />
          <${Grow} />
          <${Box} kind="watch">${S('It is <b>de</b>centralization. "<b>Centralization</b> of decision making" makes the sentence False.', 'الكلمة <b>de</b>centralization. لو السؤال شال أول حرفين وكتب centralization يبقى <b>غلط</b>.')}</${Box}>`, t('The eight practices', 'الممارسات التمانية')),
        page(html`
          <${H2}>${t('Practices 5 to 8', 'الممارسات من 5 لـ 8')}</${H2}>
          <${OL} from=${5} items=${A ? ['<b>تدريب كتير للموظفين</b>: الناس المتدربة بتزود الأرباح على المدى الطويل.', '<b>تقليل الفروق</b> بين الإدارة العليا وباقي الموظفين، زي تقليل فرق المرتبات، عشان محدش يحس إنه أقل قيمة.', '<b>مشاركة المعلومات</b>: مشاركة الأداء المالي والخطط بتبني الثقة، والمعلومة المفيدة بتحسّن الشغل.', '<b>الترقية من جوه</b>: الولاء بيزيد لما الموظف يصدق إن عنده فرصة يترقى.'] : ['<b>Extensive employees training</b>: a well-trained workforce contributes to profits in the long run.', '<b>Reduction of status differences</b> between higher management and other employees, e.g. smaller differences in compensation among levels.', '<b>Information sharing</b>: sharing financial performance and plans builds trust; useful information helps workers perform better.', '<b>Promotion from within</b>: loyalty is enhanced when employees believe they have a chance to be promoted.']} />
          <${Grow} />
          <${Talk} who="lens">${X('2023/24: "Outline <b>some</b> of the key managerial practices of successful organizations." Can you say all eight?', 'السؤال ده جه مقالي في <bdi dir="ltr">2023/24</bdi>. تقدر تقول التمانية؟')}</${Talk}>
          <${Reveal} id="w4"><${Hand}>${t('secure, select, decentralize, pay, train, level, share, promote', 'أمان، اختيار، لا مركزية، مرتبات، تدريب، تقليل فروق، معلومات، ترقية')}</${Hand}></${Reveal}>`),
        page(html`<${Box} kind="exam">${mq('e-share', /Sharing information is not/)}<${Gap} h=${12} />${mq('e-cent', /Centralization of decision making/)}</${Box}>`),

        page(html`
          <${H1}>${t('Five modern challenges', 'خمس تحديات حديثة')}</${H1}>
          ${PS('In <b>every final we have</b>. Learn all five.', 'جم في <b>كل final عندنا</b>. احفظ الخمسة.')}
          <${OL} items=${A ? ['<b>المعلومات والتكنولوجيا الرقمية</b>: الـ big data بتخلي البحث واستهداف العميل أدق، والإنترنت والسوشيال ميديا والتطبيقات بيوسّعوا السوق، والذكاء الاصطناعي والروبوتات وصلونا لـ <b>Industry 4.0</b>، والعمليات الداخلية ممكن تتأتمت.', '<b>التغيير والتنوع</b>: القاعدة <b>مرونة بدل الجمود</b> لأن العالم مبقاش متوقع: الشركة تتعود على التغيير، أو تعيد تنظيم نفسها بالكامل. والموظفين مختلفين في الخبرات ووجهات النظر، والمطلوب نستفيد من ده.', '<b>المسؤولية الاجتماعية والتنمية المستدامة</b>: المكسب لوحده مش كفاية. لازم أخلاق واهتمام بالمجتمع والبيئة، وده كمان بيجذب موظفين أحسن.'] : ['<b>Information and digital technology</b>: big data makes research and targeting more precise; internet, social media, and apps extend market reach; AI and robotics led to <b>Industry 4.0</b>; in-company processes can be automated.', '<b>Change and diversity</b>: <b>elasticity instead of rigidity</b>, because the world is unpredictable: get the company accustomed to change, or completely reorganize it. The workforce has vastly differing people and world views: make that a benefit.', '<b>Social responsibility and sustainable development</b>: being profitable is not enough. Be ethical and engaged with social and environmental issues; it also helps to hire better professionals.']} />`, t('Modern challenges', 'التحديات الحديثة')),
        page(html`
          <${OL} from=${4} items=${A ? ['<b>زيادة المنافسة</b>: التكنولوجيا والتوصيل المباشر للعميل خلّوها بين القارات، والمنافس ييجي من أي حتة.', '<b>الأزمات العالمية</b>: اضطراب اقتصادي أو سياسي أو بيئي أو بيولوجي أو اجتماعي ممكن يعطل سلاسل التوريد والأسواق، فالمدير بيقلل اعتماده على غيره ‡.'] : ['<b>Increased competition</b>: digital technology and direct-to-customer delivery made it intercontinental; it comes from any corner of the globe.', '<b>Global crisis</b>: economic, political, environmental, biological, and social turmoil can disrupt supply and delivery chains and markets, so managers limit dependability on others ‡.']} />
          ${PS('The book adds a sixth heading, <b>ownership</b>: conglomerates take over other companies (The Walt Disney Company bought Twenty-First Century Fox): different bosses, a changed culture.', 'الكتاب زوّد عنوان سادس وهو <b>الملكية</b> (ownership): شركات كبيرة بتشتري شركات تانية، زي Disney لما اشترت Fox، فالمديرين والثقافة بيتغيروا.')}
          <${Box} kind="brain">${S('Your phone, your delivery app, a virus that closes airports: which challenge is each one? (ours)', 'تليفونك، وتطبيق التوصيل، وفيروس بيقفل المطارات: كل واحد أنهي تحدي؟ (من عندنا)')}</${Box}>
          <${Grow} />
          ${PS('<b>Final 2022/23, essay:</b> outline some of the new challenges of management.', 'امتحان <bdi dir="ltr">2022/23</bdi> مقالي: اكتب بعض التحديات الجديدة للإدارة.')}
          <${Reveal} id="w5"><${Hand}>${t('digital, change + diversity, responsibility, competition, crisis', 'تكنولوجيا، تغيير وتنوع، مسؤولية، منافسة، أزمات')}</${Hand}></${Reveal}>`),
        page(html`<${Box} kind="exam">${mq('e-ch1', /are among the new challenges/)}</${Box}>`),
        page(html`
          <${Box} kind="exam">${mq('e-ch2', /are not among the new challenges/)}</${Box}>
          <${Box} kind="watch">${S('One small word decides: <b>not</b>, <b>only</b>, <b>both</b>, <b>can</b>. Circle it before you answer.', 'كلمة صغيرة بتقلب الإجابة: <b>not</b> أو <b>only</b> أو <b>both</b> أو <b>can</b>. حط عليها دايرة قبل ما تجاوب.')}</${Box}>`),

        page(html`
          <${H2}>${t('Top fifteen challenges (book)', 'أهم 15 تحدي (من الكتاب)')}</${H2}>
          <${TB} cols="24px 1fr 24px 1fr" rows=${(A ? ['عدم اليقين في المستقبل', 'راحة الموظفين', 'متابعة إنتاجية الفريق', 'تشكيل ثقافة الشركة', 'تعيين الناس المناسبة وتهيئتهم', 'دعم التنوع والشمول', 'التواصل بين الفرق', 'القوانين والالتزام بيها', 'التكنولوجيا والرقمنة', 'فجوة المهارات', 'كترة ترك الشغل', 'فرق مبتكرة', 'كسر العزلة بين الأقسام (silos)', 'ضياع المعرفة وهجرة العقول', 'اندماج الموظفين في شغلهم'] : ['Uncertainty about the future', 'Wellbeing of employees', 'Tracking team productivity', 'Shaping company culture', 'Recruiting and onboarding the right employees', 'Supporting diversity and inclusion', 'Managing communication between teams', 'Regulation and compliance', 'Technology and digitalization', 'Mind the skills gap', 'High staff turnover', 'Creating innovative teams', 'Breaking down silos', 'Knowledge loss and brain drain', "Employees' engagement"]).reduce((r, x, i, a) => i < 8 ? r.concat([[String(i + 1), x, a[i + 8] ? '<b>' + (i + 9) + '</b>' : '', a[i + 8] || '']]) : r, [])} />
          <${Grow} />
          <${Hand}>${t('The exam asks about the slide\'s five.', 'الامتحان بيسأل في الخمسة بتوع الـ slide.')}</${Hand}>`),
        page(html`
          <${H1}>${t("The book's part: kinds of managers", 'جزء الكتاب: أنواع المديرين')}</${H1}>
          ${PS('Managers are differentiated by <b>level</b> and by <b>area</b>. Figure 4: the pyramid of levels, cut into areas.', 'المديرين بيتقسموا حسب <b>المستوى</b> وحسب <b>المجال</b>. وده figure 4: هرم المستويات متقطع لمجالات.')}
          <${TB} cols="64px 1fr" rows=${A ? [['Top', 'مجموعة صغيرة نسبيًا بتدير المنظمة كلها (رئيس، ونايب رئيس، و <b>CEO</b>). بتحط الأهداف والاستراتيجية العامة وسياسات التشغيل، وبتمثل المنظمة رسميًا بره.'], ['Middle', 'غالبًا <b>أكبر مجموعة</b> (مدير مصنع، ومدير عمليات، ورئيس قطاع). بتنفّذ سياسات وخطط العليا، وبتشرف على مديرين المستوى الأقل. شركات كتير قللتهم عشان التكلفة والبيروقراطية.'], ['First-line', 'بتشرف على الموظفين المنفذين (supervisor و coordinator و office manager). وقت كبير في الإشراف، وغالبًا دي <b>أول</b> وظيفة إدارية.']] : [['Top', 'A relatively small group that manages the overall organization (president, vice president, <b>CEO</b>). They establish goals, overall strategy, and operating policies, and officially represent it to the external environment.'], ['Middle', 'Probably the <b>largest group</b> (plant manager, operations manager, division head). They implement the policies and plans of top managers and supervise lower-level managers. Many organizations thinned their ranks to lower costs and eliminate excess bureaucracy.'], ['First-line', 'Supervise operating employees (supervisor, coordinator, office manager). A large proportion of their time is supervising. Often the <b>first</b> management position held.']]} />`, t('Kinds of managers', 'أنواع المديرين')),
        page(html`
          <${H2}>${t('By area', 'حسب المجال')}</${H2}>
          <${TB} cols="110px 1fr" rows=${A ? [['Marketing', 'يخلّي العميل يشتري: منتجات جديدة، وترويج، وتوزيع'], ['Financial', 'حسابات، وإدارة سيولة، واستثمارات'], ['Operations', 'رقابة الإنتاج والمخزون والجودة، وتخطيط المصنع، واختيار الموقع'], ['Human resources', 'تعيين الناس وتطويرهم: تخطيط واستقطاب وتدريب ومرتبات وتقييم وإنهاء خدمة'], ['Administrative (general)', 'عنده فكرة عن كل حاجة، ومش مربوط بتخصص'], ['Other', 'مديرين علاقات عامة، وبحث وتطوير، وغيرهم']] : [['Marketing', 'Getting consumers and clients to buy: new product development, promotion, distribution'], ['Financial', 'Accounting, cash management, investments'], ['Operations', 'Production, inventory, and quality control; plant layout; site selection'], ['Human resources', 'Hiring and developing employees: planning, recruiting, training, compensation, appraisal, discharging'], ['Administrative (general)', 'Generalists, not tied to one specialty'], ['Other', 'Public relations managers, R&amp;D managers, and others']]} />
          <${Grow} />
          <${Talk} who="cust">${X('I hire, I sell, I check the budget. No specialty!', 'أنا بعيّن وبسوّق وبراجع الميزانية. ومليش تخصص!')}</${Talk}>
          <${Hand}>${t('An administrative (general) manager. (our example)', 'مدير إداري أو عام (مثال من عندنا)')}</${Hand}>`),
        page(html`
          <${H1}>${t('Three managerial skills', 'تلات مهارات إدارية')}</${H1}>
          <${TB} cols="90px 1fr" rows=${A ? [['Conceptual', 'تحلل الموقف وتشخّصه، وتفرّق بين <b>السبب والنتيجة</b>، وتشوف الصورة الكبيرة'], ['Human', 'تفهم سلوك <b>الأفراد والمجموعات</b>، وتغيّره، وتقوده، وتتحكم فيه'], ['Technical', 'المعرفة والأساليب <b>الخاصة بالشغلانة</b> نفسها']] : [['Conceptual', 'Analyze and diagnose a situation, distinguish between <b>cause and effect</b>; seeing the big picture'], ['Human', 'Understand, alter, lead, and control the <b>behavior of individuals and groups</b>'], ['Technical', 'The <b>job-specific</b> knowledge and techniques required to perform an organizational role']]} />
          ${PS('They come through <b>education and experience</b>. Feedback from superiors, peers, and subordinates helps to develop human skills.', 'بييجوا <b>بالتعليم والخبرة</b>. ورأي رؤسائك وزمايلك واللي تحتك بينمّي الـ human skills.')}
          <${Def}>${X('<b>Core competency</b>: the specific set of departmental skills, knowledge, and experience that allows one organization to <b>outperform its competitors</b>.', 'الـ <b>core competency</b>: مجموعة مهارات ومعرفة وخبرات في قسم معين، بتخلّي المنظمة <b>تتفوق على منافسيها</b>.')}</${Def}>
          <${Grow} />
          <${Talk} who="cust">${X("Dell's <b>materials management</b> let it make PCs for less than its competitors. That is a competitive advantage.", 'مثال الكتاب Dell: شطارتها في <b>إدارة الخامات</b> خلّتها تعمل كمبيوترات أرخص من المنافسين. ودي ميزة تنافسية.')}</${Talk}>`),
        page(html`<${Fig} name="ba-skills" head=${t('Move up the pyramid', 'اطلع لفوق في الهرم')} />`),

        page(html`
          <${H1}>${t('What does the manager actually do?', 'المدير بيعمل إيه بالظبط؟')}</${H1}>
          ${PS('<b>Planning</b>: making decisions about the future.', 'التخطيط <b>(planning)</b> هو قرارات عن المستقبل.')}
          <${TB} cols="88px 1fr" rows=${A ? [['Long-term', 'اسمه <b>strategic</b> وبتعمله <b>الإدارة العليا</b>: تحديد الاتجاه، وسياسات الشركة، ومساعدتها تتعامل مع البيئة الخارجية'], ['Short-term', 'اسمه <b>operational</b> وبتعمله <b>الوسطى والمباشرة</b>: ميزانيات التشغيل، وجداول الشغل']] : [['Long-term', '<b>Strategic</b>, top management: setting a direction, developing corporate policies, helping to deal with the external environment'], ['Short-term', '<b>Operational</b>, middle and first-line: formulating operating budgets, developing work schedules']]} />
          ${PS('<b>Organizing</b> creates a mechanism to put plans into action:', 'التنظيم <b>(organizing)</b> بيعمل وسيلة لتنفيذ الخطط:')}
          <${UL} items=${A ? ['تحديد المهام، وتوضيح الأولويات ومعايير الأداء', 'شرح السياسات والقواعد والإجراءات', 'شبكة علاقات: عملاء وموردين ومنافسين وجهات حكومية', 'تقسيم الموارد وتوزيعها'] : ['identifying assignments; clarifying priorities and performance standards', 'explaining policies, rules, and procedures', 'a network of relationships: clients, suppliers, competitors, governmental agencies', 'dividing and allocating resources']} />
          ${PS('<b>Staffing</b>: recruiting and hiring; explaining how performance will be evaluated; training; compensating and promoting; terminating.', 'الـ <b>staffing</b>: تعيين، وشرح طريقة تقييم الأداء، وتدريب، ومرتبات وترقيات، وإنهاء خدمة.')}`, t("The manager's activities", 'أنشطة المدير')),
        page(html`
          <${H2}>${t('Influencing: the longest list', 'الـ Influencing: أطول قايمة')}</${H2}>
          <${UL} items=${A ? ['<b>مع الناس</b>: تشجيع وطمأنة، و feedback ونصايح لتحسين الأداء، واجتماعات دورية، ورفع المعنويات، وحل خلافات وشكاوى', '<b>مع باقي المنظمة</b>: تعاون مع الوحدات، ومستشار فني، واقتراح أفكار جديدة', '<b>مع بره</b>: تمثيل رسمي، وتقارير للجهات، وتفاوض مع الموردين، وكلام مع العملاء', '<b>لنفسه</b>: قراية ومتابعة الجديد، ومؤتمرات ومعارض وبرامج تعليمية'] : ['<b>With people</b>: encouragement and reassurance; feedback and advice; periodic staff meetings; raising group morale; handling conflicts and complaints', '<b>Inside</b>: cooperating with other units; serving as a technical advisor; suggesting innovative ideas', '<b>Outside</b>: representing the organization officially; reporting formally to inside and outside groups; negotiating with suppliers; talking with customers', '<b>For himself</b>: reading and searching to keep up to date; professional meetings, trade shows, educational programs']} />
          <${Hand}>${t('(the four groups are ours)', '(تقسيمة الأربع مجموعات من عندنا، والأنشطة من الكتاب)')}</${Hand}>
          <${H2}>${t('Three notes', 'تلات ملاحظات')}</${H2}>
          <${OL} items=${A ? ['الوظايف <b>مرتبطة</b>: أداء كل واحدة معتمد على التانيين.', 'وقت <b>الإشراف على الأفراد</b> بيزيد في الإدارة <b>المباشرة</b>.', 'وقت متابعة <b>البيئة الخارجية</b> بيزيد في الإدارة <b>العليا</b>.'] : ['The functions are <b>interrelated</b>: each depends on the others.', 'Time spent <b>supervising individuals</b> increases in <b>first-line</b> management.', 'Time spent monitoring the <b>external environment</b> increases in <b>upper</b> management.']} />
`),
        page(html`
          <${H2}>${t('Controlling', 'الرقابة (Controlling)')}</${H2}>
          <${UL} items=${A ? ['معايير وأنظمة تقيس الإنتاجية والتكلفة والأداء', 'متابعة استخدام المعدات والمكان، وتقدّم المهام', 'جمع معلومات عن الأداء الفعلي ومقارنتها بالمعايير الموضوعة', 'طرق جديدة لتحسين الإنتاج بالتغيير التنظيمي'] : ['systems and criteria that measure productivity, cost, and performance', 'overseeing equipment and facilities; following up tasks', 'comparing actual performance to pre-established standards', 'improving production through organizational change']} />
          ${PS('<b>Figure 6</b>, other classifications (our answer stays the slides\' <b>five</b>):', 'رسمة <b>figure 6</b> فيها تقسيمات تانية (إجابتنا تفضل <b>الخمسة</b>):')}
          <${TB} cols="28px 1fr" rows=${[['A', t('<b>6</b> functions between the six inputs and the objectives: planning, organising, leading, motivating, controlling, staffing', 'المدخلات الستة بتعدي على <b>6</b> وظايف لحد الأهداف:<span class="ltr">planning, organising, leading, motivating, controlling, staffing</span>')], ['B', t('<b>8</b> elements around "achievement of objectives": planning, organising, directing, co-ordinating, controlling, motivating, staffing, communicating', 'فيه <b>8</b> عناصر حوالين تحقيق الأهداف:<span class="ltr">planning, organising, directing, co-ordinating, controlling, motivating, staffing, communicating</span>')]]} />
`),
        page(html`<${Box} kind="exam" title=${prac}>${pq('p-org', /divides the budget among/)}<${Gap} h=${10} />${pq('p-ceo', /Chief Executive Officer/)}</${Box}>`),

        page(html`
          <${H1}>${t('Where do we find management?', 'بنلاقي الإدارة فين؟')}</${H1}>
          ${PS('Any group of <b>two or more persons</b> working together to achieve a goal, with human, material, financial, or informational resources, requires the practice of management.', 'أي <b>اتنين أو أكتر</b> بيشتغلوا مع بعض لهدف، وعندهم موارد بشرية أو مادية أو مالية أو معلومات، محتاجين إدارة.')}
          <${TB} cols="96px 1fr" rows=${A ? [['Profit-seeking', '<b>شركات كبيرة</b>: بقاءها معتمد على الـ efficiency والـ effectiveness.<br><b>صغيرة وناشئة</b>: الإدارة الفعالة فيها ساعات <b>أهم</b>.<br><b>إدارة دولية</b>: ومش للربح بس، فيه اتحادات رياضية وسفارات والكنيسة الكاثوليكية.'], ['Not-for-profit', 'أهدافها غالبًا <b>مش ملموسة</b>: تعليم، وخدمات اجتماعية، وحماية عامة، وترفيه. وبرضه لازم إدارة سليمة وفلوس بكفاءة وفعالية.']] : [['Profit-seeking', '<b>Large businesses</b>: survival depends on efficiency and effectiveness.<br><b>Small and start-up</b>: in some respects effective management is <b>more</b> important.<br><b>International management</b>: not confined to profit (sports federations, embassies, the Roman Catholic Church).'], ['Not-for-profit', 'Aims are often <b>intangible</b>: education, social services, public protection, recreation. They must still employ sound practices and handle money efficiently and effectively.']]} />
          <${Grow} />
          <${Talk} who="mgr">${X('And who pays if the business fails? Turn the page.', 'ولو الشغل خسر، مين يدفع؟ اقلب الصفحة.')}</${Talk}>`, t('Scope and legal forms', 'النطاق والأشكال القانونية')),
        page(html`<${Fig} name="ba-legal" head=${t('Four legal forms', 'أربع أشكال قانونية')} />`),
        page(html`
          <${H2}>${t('Legal forms: the small print', 'الأشكال القانونية: التفاصيل')}</${H2}>
          <${TB} cols="108px 1fr" rows=${A ? [['Sole proprietorship', 'صاحبها ممكن يخلط فلوسه بفلوس الشغل، وبيكتب الدخل والمصاريف في إقراره الشخصي. مينفعش يجمع رأس مال ببيع حصة ‡، ولو باع الشغل مبقاش المالك.'], ['General partnership', 'سهلة ورخيصة نسبيًا وإجراءاتها قليلة. الشركا بيشتركوا في الإدارة والأرباح، وبيقرروا بالأغلبية أو بنسبة الملكية.'], ['Limited liability company', 'تكلفتها أعلى من الشراكة، وفيها أوراق دورية ورسوم سنوية، ومش مناسبة لطرح أسهم أو جمع رأس مال.'], ['Corporation', 'المساهمين بيعينوا مجلس إدارة، والمجلس بيعين المديرين التنفيذيين. بتجمع رأس مال ببيع أوراق مالية. بتدفع ضرايبها، والمساهم بيدفع على أرباحه، إلا في subchapter S ‡ بيكتب نصيبه في إقراره. أغلى في التأسيس، واجتماعات وأوراق ورسوم سنوية.']] : [['Sole proprietorship', 'The owner may mix business and personal assets and reports income and expenses on the personal tax return. Cannot raise capital by selling an interest ‡; after a sale he is no longer the proprietor.'], ['General partnership', 'Relatively easy and inexpensive, few formalities. Partners share management and profits, and decide by majority or by percentage ownership.'], ['Limited liability company', 'Costs more to form than a partnership; periodic filings and annual fees; not appropriate for going public or raising capital.'], ['Corporation', 'Shareholders appoint a board of directors; the board appoints the officers. Raises capital by selling securities. Pays its own taxes, shareholders pay tax on dividends; in a subchapter S ‡ corporation they report their share themselves. More expensive to form; annual meetings, filings, fees.']]} />
          ${PS('‡ The book prints "selling <b>and</b> interest".', 'علامة ‡ الأولى عشان الكتاب كاتب "selling and interest" بدل "an interest".')}`),

        page(html`<${Fig} name="ba-systems" head=${t("The organization is an open system (David Easton)", 'المنظمة نظام مفتوح (David Easton)')} />`, t('Systems and environment', 'النظم والبيئة')),
        page(html`
          <${H2}>${t('Everybody wants something', 'كل واحد عايز حاجة')}</${H2}>
          <${Talk} who="cust">${X('I want a <b>lower price</b>.', 'أنا عايز <b>سعر أقل</b>.')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${X('I want a <b>higher salary</b>.', 'وأنا عايز <b>مرتب أعلى</b>.')}</${Talk}>
          ${PS('The goals of the <b>claimants</b> often contradict each other. <b>The manager\'s job is to reconcile these divergent needs and goals.</b> Among the outputs the book also lists goods, services, and goal integration.', 'أهداف الأطراف <b>(claimants)</b> كتير بتتعارض، و <b>شغلة المدير إنه يوفّق بينهم</b>. والكتاب بيعدّ كمان في المخرجات: السلع والخدمات وتكامل الأهداف.')}
          <${H2}>${t('And the world outside?', 'والعالم اللي بره؟')}</${H2}>
          <${Def}>${X('<b>Global environment</b>: a set of forces and conditions in the world <b>outside an organization\'s boundary</b> that affects the way it operates and shapes its behavior.', 'الـ <b>global environment</b>: قوى وظروف في العالم <b>بره حدود المنظمة</b>، بتأثر في طريقة شغلها وبتشكّل سلوكها.')}</${Def}>
          <${Two} a=${['Opportunities', t('new production technology, lower-cost components, new global markets', 'تكنولوجيا إنتاج جديدة، ومكونات أرخص، وأسواق عالمية جديدة')]} b=${['Threats', t('new global competitors, a recession, an oil shortage', 'منافسين عالميين جداد، وركود، ونقص بترول')]} />`),
        page(html`<${Fig} name="ba-rings" head=${t('Three circles (figure 9)', 'تلات دواير (figure 9)')} />`),
        page(html`
          <${Dumb} qa=${A ? [
            ['إيه الفرق بين الـ task والـ general environment؟', 'الـ <b>task</b> قريبة: موردين وموزعين وعملاء ومنافسين، وتأثيرها مباشر وكل يوم. والـ <b>general</b> واسعة: اقتصادية وتكنولوجية واجتماعية ثقافية وسكانية وسياسية وقانونية، وأصعب تلاحظها وترد عليها.'],
            ['هو الـ influencing غير الـ leading؟', 'لأ، نفس الوظيفة باسمين. وكمان الـ controlling اسمها التاني monitoring.'],
            ['لو شغلي efficient يبقى أنا ناجح؟', 'مش لازم. ممكن تعمل بكفاءة منتج محدش عايزه.']
          ] : [
            ['Task or general environment: what is the difference?', '<b>Task</b> is close: suppliers, distributors, customers, competitors; immediate, direct, daily. <b>General</b> is wide: economic, technological, socio-cultural, demographic, political, legal; often more difficult to identify and respond to.'],
            ['Is influencing different from leading?', 'No, one function with two names. Controlling is also called monitoring.'],
            ['If I am efficient, am I successful?', 'Not necessarily. You can efficiently make a product that nobody wants.']
          ]} />
          <${Grow} />
          ${PS("<b>The book's conclusion:</b> management will keep changing (globalization, fast changing technology, energy shortages, pollution, inflation, R&amp;D). Expert managers are an investment, and <b>the future must be considered as an opportunity and not as a problem</b>.", 'خاتمة الكتاب: الإدارة هتفضل تتغير مع العولمة والتكنولوجيا السريعة ونقص الطاقة والتلوث والتضخم والـ <bdi dir="ltr">R&amp;D</bdi>. والمدير الخبير استثمار، و <b>المستقبل لازم نشوفه فرصة مش مشكلة</b>.')}`),

        page(html`
          <${H2}>${t('Exam corner: say it without looking', 'ركن الامتحان: قولها من غير ما تبص')}</${H2}>
          ${PS('<b>Final 2024/25:</b> compare managerial effectiveness and efficiency.', 'امتحان <bdi dir="ltr">2024/25</bdi>: قارن بين الـ effectiveness والـ efficiency.')}
          <${Reveal} id="w6">${PS('Doing the <b>right things</b>, the planned goals. Doing <b>things right</b>, reducing costs (money, time, effort). Both are needed to maximize the organizational performance and success.', 'الأولى: الحاجة الصح والأهداف المخططة. والتانية: بطريقة صح وتقليل التكلفة. والاتنين مطلوبين لأقصى أداء ونجاح.')}</${Reveal}>
          ${PS('<b>Chapter question:</b> illustrate the hierarchy of management using a diagram.', 'من أسئلة الشابتر: وضّح مستويات الإدارة برسمة.')}
          <${Reveal} id="w7">${PS('A pyramid: <b>top</b> (chairman), <b>middle</b> (heads of departments), <b>first-line</b> (office manager).', 'ارسم هرم: <b>top</b> ومثاله chairman، و <b>middle</b> ومثاله heads of departments، و <b>first-line</b> ومثاله office manager.')}</${Reveal}>
          ${PS('<b>Chapter question:</b> clarify the importance and main characteristics of management.', 'من أسئلة الشابتر: وضّح أهمية الإدارة وخصائصها الأساسية.')}
          <${Reveal} id="w8">${PS('Coordination of human efforts for the goals, in all organizations and at all levels. Then the five: social, action-based, through others, aided not replaced by computers, dynamic and innovative.', 'تنسيق مجهود الناس للأهداف، في كل المنظمات والمستويات. وبعدها الخمسة: اجتماعية، وقايمة على الفعل، ومن خلال مجهود غيرك، والكمبيوتر بيساعد بس، ومتغيرة ومتجددة.')}</${Reveal}>`, t('Exam corner', 'ركن الامتحان')),

        page(html`
          <${Bullets} items=${A ? [
            'الإدارة <b>عملية</b>: موارد، ووظايف، وأهداف. والمدير <b>شخص</b>.', 'العلم والفن <b>complementary</b>، والإدارة علم اجتماعي.', 'كلمة social معناها <b>من خلال الناس</b>.', 'مطلوبة في <b>كل</b> المنظمات والمستويات: top و middle و first-line.', 'الوظايف: planning ثم organizing ثم staffing ثم influencing ثم controlling.', 'وظايف المنظمة ستة، ومينفعش تتفصل عن وظايف الإدارة.', 'المدير الحديث قائد فريق وبيشارك المعلومات.', 'الـ effectiveness للأهداف، والـ efficiency للتكلفة.', 'تمن ممارسات (منهم الـ <b>de</b>centralization)، وخمس تحديات.', 'لفوق في الهرم: conceptual بتزيد، و technical بتقل، و human مهمة دايمًا.'
          ] : [
            'Management is a <b>process</b>: resources, functions, goals. A manager is a <b>person</b>.', 'Science and art are <b>complementary</b>. Management is a social science.', 'Social process = <b>through people</b>.', 'Needed in <b>all</b> organizations, at <b>all</b> levels: top, middle, first-line.', 'Functions: planning, organizing, staffing, influencing, controlling.', 'The organization has six functions; we cannot separate them from management\'s.', 'The new manager is a team leader who shares information.', 'Effectiveness: goals. Efficiency: costs. Both needed.', 'Eight practices (<b>de</b>centralization!) and five challenges.', 'Going up: conceptual more, technical less, human always.'
          ]} />`, t('Bullet points', 'الخلاصة')),
        page(html`
          <div className="hf-end">
            <${H1}>${t('First chapter: managed', 'أول فصل خلص بإدارة ممتازة')}</${H1}>
            <${P}>${t('You did the right things. Now check that you did them right.', 'عملت الحاجة الصح. اتأكد بقى إنك عملتها بطريقة صح.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [1], t: Date.now() } }}>${t('Take the Lecture 1 quiz', 'حل كويز المحاضرة 1')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 1, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 1, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
