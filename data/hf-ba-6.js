// Head First chapter for Business Administration Lecture 6 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Leadership and Influencing Processes: the four definitions, management vs leadership, the three styles and Lewin's study, Maslow, the
// expectancy theory, interpersonal communication, barriers and skills, then the course book's extras (power, traits, roles, situational
// theories, motives, Herzberg, equity, behavior modification, goal setting, rewards, forms of communication). Every fact comes from the
// lecture's notes; analogies and small scenarios of our own are marked as ours.
(function () {
  const H = window.HF; H.chapters.ba = H.chapters.ba || {};
  const { html } = H.K; const { useState } = React;
  const useAr = () => H.K.useKit().lang === 'ar';
  const T6 = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  if (!document.getElementById('hf-css-ba6')) {
    const s = document.createElement('style'); s.id = 'hf-css-ba6';
    s.textContent = `
.hfb .hf-ba6-tb{ display:grid; grid-template-columns:auto 1fr; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-ba6-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); }
.hfb .hf-ba6-tb > span:nth-child(-n+2){ border-top:0; }
.hfb .hf-ba6-tb.w{ grid-template-columns:minmax(0,1fr) minmax(0,2fr); }
.hfb .hf-ba6-tb > span.k{ font:800 13.5px/1.26 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-ba6-tb > span, .hf-ar .hf-ba6-vs > span{ line-height:1.45; font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-ba6-vs{ display:grid; grid-template-columns:1fr 1fr; border:2px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-ba6-vs > span{ padding:5px 8px; font-size:13.5px; line-height:1.32; border-top:1px solid var(--hf-grey2); color:var(--ink); }
.hfb .hf-ba6-vs > span.h{ font:800 14.5px/1.2 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-ba6-vs > span.r{ grid-column:1 / -1; font-weight:700; color:var(--hf-k); background:var(--hf-grey); }
.hfb .hf-ba6-ol{ display:grid; gap:4px; margin:0; padding:0; list-style:none; counter-reset:b6; }
.hfb .hf-ba6-ol li{ position:relative; padding-left:25px; font-size:14px; line-height:1.32; color:var(--ink); counter-increment:b6; }
.hfb .hf-ba6-ol li::before{ content:counter(b6); position:absolute; left:0; top:0; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-ba6-ol li{ padding-left:0; padding-right:25px; line-height:1.5; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-ba6-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-ba6-cyc{ display:grid; grid-template-columns:1fr 26px 1fr; gap:6px 4px; align-items:center; direction:ltr; }
.hfb .hf-ba6-cyc > div{ border:1.6px solid var(--hf-line); border-radius:9px; padding:6px 7px; text-align:center; background:var(--paper); font-size:13px; line-height:1.25; color:var(--ink); }
.hfb .hf-ba6-cyc > div b{ display:block; font:800 14.5px/1.2 var(--body); color:var(--hf-k); }
.hfb .hf-ba6-cyc > i{ font:800 19px/1 var(--body); text-align:center; color:var(--hf-k); }
.hfb .hf-ba6-dials{ display:grid; gap:7px; border:2px solid var(--hf-line); border-radius:8px; padding:9px; background:var(--paper); }
.hfb .hf-ba6-dials button.d{ display:grid; grid-template-columns:1fr auto; gap:8px; align-items:center; text-align:start; font:600 14px/1.25 var(--body); padding:7px 10px; border-radius:7px; border:1.6px solid var(--ok); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-ba6-dials button.d.off{ border-color:var(--hf-red); border-style:dashed; }
.hfb .hf-ba6-dials button.d i{ font:800 13px/1 var(--body); color:var(--ok); } .hfb .hf-ba6-dials button.d.off i{ color:var(--hf-red); }
.hf-ar .hf-ba6-dials button.d, .hf-ar .hf-ba6-dials button.d i, .hf-ar .hf-ba6-dials p{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-ba6-dials p{ margin:0; min-height:58px; font-size:14px; line-height:1.4; color:var(--ink); padding:6px 9px; background:var(--hf-grey); }
.hfb .hf-ba6-eq{ display:grid; grid-template-columns:auto 1fr 1fr; gap:6px; align-items:center; font-size:14px; color:var(--ink); }
.hfb .hf-ba6-eq b{ text-align:center; } .hfb .hf-ba6-eq .st{ display:flex; gap:5px; align-items:center; justify-content:center; direction:ltr; font:800 16px/1 var(--mono); }
.hfb .hf-ba6-eq .st button{ width:32px; height:32px; border-radius:7px; border:1.5px solid var(--hf-line); background:var(--paper); color:var(--ink); font:800 16px/1 var(--body); cursor:pointer; }
`;
    document.head.appendChild(s);
  }

  // What is holding him back? three conditions of performance, each can be switched off
  function Performance() {
    const ar = useAr(), [off, setOff] = H.K.useSlot('perf', null);
    const D = ar ? [['التحفيز (motivation): الرغبة في الشغل', 'المشكلة في الحماس، ودي <b>الأصعب</b>: التحفيز بيحدد الأداء، وكمان حاجة مش ملموسة.'], ['القدرة (ability): يعرف يعمل الشغل', 'المشكلة في القدرة: المدير يقدر <b>يدرّب</b> الموظف أو <b>يغيّره</b>.'], ['بيئة العمل: أدوات وخامات ومعلومات', 'المشكلة في البيئة: المدير يقدر <b>يظبطها</b>.']]
      : [['Motivation: the desire to do the job', 'Motivation is the problem, and that is the <b>more challenging</b> task: it determines performance and it is intangible.'], ['Ability: the capability to do the job', 'Ability is missing: the manager can <b>train</b> or <b>replace</b> the worker.'], ['Work environment: tools, materials, information', 'The environment is the problem: the manager can <b>make adjustments</b>.']];
    return html`<div className="hf-ba6-dials hf-in">${D.map((d, j) => html`<button key=${j} className=${'d' + (off === j ? ' off' : '')} aria-pressed=${String(off === j)} onClick=${() => setOff(off === j ? null : j)}><span>${d[0]}</span><i>${off === j ? (ar ? '✗ ناقص' : '✗ missing') : '✓'}</i></button>`)}
      <p>${T6(off == null ? (ar ? 'التلاتة موجودين، فالأداء كويس. <b>دوس على واحد</b> عشان تشيله.' : 'All three are there, so he performs. <b>Tap one</b> to take it away.') : D[off][1])}</p></div>`;
  }

  // Equity: your outputs relative to your inputs, compared with a colleague (numbers are ours)
  function Equity() {
    const ar = useAr(), [v, setV] = H.K.useSlot('eq', [4, 2, 4, 4]);
    const set = (i, d) => { const n = v.slice(); n[i] = Math.max(1, Math.min(9, n[i] + d)); setV(n); };
    const st = i => html`<span className="st"><button aria-label="less" onClick=${() => set(i, -1)}>−</button>${v[i]}<button aria-label="more" onClick=${() => set(i, 1)}>+</button></span>`;
    const d = v[1] * v[2] - v[3] * v[0];
    const msg = d === 0 ? (ar ? 'النسبتين زي بعض: حاسس بالعدل، <b>فراضي ومتحمس</b>.' : 'Same ratio: he feels treated fairly, so he is <b>satisfied and motivated</b>.')
      : d < 0 ? (ar ? 'بيدي أكتر من اللي بياخده مقارنة بزميله: <b>زعلان</b>.' : 'He gives too much for what he receives, compared with the other: <b>dissatisfaction</b>.')
        : (ar ? 'بياخد أكتر من زميله على نفس المجهود. الكتاب بيتكلم بس عن العدل، وعن اللي بيدي أكتر من اللي بياخده.' : 'He receives more than the other for the same work. The book describes only the fair case and the case of giving too much.');
    return html`<div className="hf-ba6-dials hf-in"><div className="hf-ba6-eq"><span></span><b>${ar ? 'أنت' : 'You'}</b><b>${ar ? 'زميلك' : 'Colleague'}</b>
      <span>${ar ? 'بتدي (inputs)' : 'Gives (inputs)'}</span>${st(0)}${st(2)}<span>${ar ? 'بتاخد (outputs)' : 'Gets (outputs)'}</span>${st(1)}${st(3)}</div><p>${T6(msg)}</p></div>`;
  }

  H.chapters.ba[6] = {
    title: 'Leadership and Influencing', kicker: 'Chapter 6', run: 'leadership and influencing',
    ar: { title: 'القيادة والتأثير في الناس', kicker: 'الفصل 6', run: 'القيادة والتأثير' },
    pages(K, kit) {
      const { H1, H2, P, UL, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, T } = K;
      const A = kit.lang === 'ar';
      const t = (en, ar) => A ? ar : en;
      const X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 6);
      const arL = (window.AR && window.AR.ba && window.AR.ba.lectures && window.AR.ba.lectures[6]) || {};
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      const ask = (id, re, src) => { for (const k of ['quiz', 'extra']) { const i = (lec[k] || []).findIndex(x => (src ? x.src && src.test(x.src) : !x.src) && re.test(strip(x.q))); if (i >= 0) return html`<${MCQ} id=${id} q=${lec[k][i]} why=${(arL[k] || [])[i]} />`; } return null; };
      const mq = (id, re, src) => ask(id, re, src || /^Exam/);   // the doctors' final papers
      const sq = (id, re) => ask(id, re, /sheet/i);              // the course coordinator's final revision sheet
      const pq = (id, re) => ask(id, re);                        // the site's own practice questions
      const page = (el, sec) => sec ? { el, sec } : { el };
      const p = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const bp = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const Tb = (rows, w) => html`<div className=${'hf-ba6-tb hf-in' + (w ? ' w' : '')}>${rows.map(([k, v], i) => html`<${React.Fragment} key=${i}><span className="k">${T(k)}</span><span>${T(v)}</span></${React.Fragment}>`)}</div>`;
      const OL = items => html`<ol className="hf-ba6-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
      const Vs = (h, rows) => html`<div className="hf-ba6-vs hf-in"><span className="h">${h[0]}</span><span className="h">${h[1]}</span>${rows.map(([r, a, b], i) => html`<${React.Fragment} key=${i}><span className="r">${r}</span><span>${T(a)}</span><span>${T(b)}</span></${React.Fragment}>`)}</div>`;
      const book = () => html`<${Hand}>${t('from the course book, not the slides', 'من كتاب المادة، مش من الـ slides')}</${Hand}>`;
      const figp = (name, sec) => page(html`<${Fig} name=${name} />`, sec);
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${bp('Two supervisors leave the room for an hour. In the first room everybody stops working. In the second room nobody even notices. What did the second supervisor <b>do differently</b>, long before leaving?', 'اتنين مشرفين خرجوا ساعة من الأوضة. في الأولى كل الناس بطّلت شغل. في التانية محدش أخد باله أصلًا. المشرف التاني كان <b>بيعمل إيه مختلف</b> من زمان؟')}</${Box}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises.</b> Sort, match, break a chain and climb a pyramid.', '<b>حل التمارين.</b> رتّب ووصّل واكسر سلسلة واطلع هرم.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X("<b>Watch it!</b> marks the traps in the doctors' papers.", '<b>خلّي بالك!</b> دي فخاخ امتحانات الدكاترة.')}</span></div>
            <div className="row"><span>${K.ICON.exam}</span><span>${X('The first half is the <b>slides</b>. The second half is <b>extra from the course book</b>, which the three past papers we have did not ask.', 'النص الأول هو الـ <b>slides</b>. والنص التاني <b>زيادات من الكتاب</b>، ومجتش في التلات امتحانات اللي معانا.')}</span></div>
          </div><${Grow} />
          <${Hand}>${t('Tap the page edges, swipe, or use the arrow keys to turn pages.', 'اضغط على طرف الصفحة، أو اسحب، أو استخدم الأسهم عشان تقلّب.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">6</span><span className="t">${A ? html`الفصل السادس<br/>إدارة الأعمال` : html`Chapter six<br/>Business Administration`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Get People Moving', 'خلّي الناس تتحرك')}</${H1}>
            <p className="hf-hand" style=${{ marginTop: '4px' }}>${t('leadership and influencing processes', 'القيادة وعمليات التأثير')}</p></div>
          <${Talk} who="mgr">${X('The plan is perfect. So why is <b>nobody</b> doing it?', 'الخطة ممتازة. طب ليه <b>محدش</b> بينفذها؟')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${X('Because nobody told us where we are going, or why we should care!', 'عشان محدش قال لنا رايحين فين، ولا ده يهمنا في إيه!')}</${Talk}>
          <${P}>${X('Three jobs fix that: <b>leading</b>, <b>motivating</b> and <b>communicating</b>. Together they are called <b>influencing</b>, and they are this whole chapter.', 'الحل في تلات حاجات: <b>القيادة</b> و<b>التحفيز</b> و<b>التواصل</b>. التلاتة مع بعض اسمهم <b>influencing</b>، وهما الفصل كله.')}</${P}>`, t('Influencing', 'الـ influencing')),

        page(html`
          <${H1}>${t('What is influencing?', 'يعني إيه influencing؟')}</${H1}>
          <${Def}>${X('<b>Influencing</b> is the process of <b>guiding the activities of organization members in appropriate directions</b>.', 'الـ <b>influencing</b> هو عملية <b>توجيه أنشطة أعضاء المنظمة في الاتجاهات المناسبة</b>.<span class="ltr">"guiding the activities of organization members in appropriate directions"</span>')}</${Def}>
          ${p('It involves three management activities. The book calls them "the most important ones":', 'تحته تلات أنشطة إدارية، والكتاب بيقول إنهم الأهم:')}
          ${OL(A ? ['القيادة (<b>leading</b>): التعريف والأنواع.', 'التحفيز (<b>motivating</b>): التعريف والنظريات.', 'التواصل (<b>communicating</b>): التعريف والعناصر والعوائق.'] : ['<b>Leading</b>: definition and styles.', '<b>Motivating</b>: definition and theories.', '<b>Communicating</b>: definition, elements, barriers.'])}
          <${Grow} />
          <${Box} kind="watch">${bp('The exam puts one definition under another name. Learn the key word: <b>activities</b> = influencing, <b>behavior</b> = leadership, <b>internal state</b> = motivation, <b>common understanding</b> = communication.', 'الامتحان بيحط تعريف تحت اسم تاني. احفظ الكلمة المفتاح: <b>أنشطة</b> للـ influencing، و<b>سلوك</b> للقيادة، و<b>حالة داخلية</b> للتحفيز، و<b>فهم مشترك</b> للتواصل.')}</${Box}>`),
        figp('ba-four-defs'),

        page(html`
          <${H1}>${t('Leadership', 'القيادة (leadership)')}</${H1}>
          <${Def}>${X('<b>Leadership</b> is the process of <b>directing the behavior of others toward the accomplishment of objectives</b>.', 'الـ <b>leadership</b> هي عملية <b>توجيه سلوك الآخرين ناحية تحقيق الأهداف</b>.<span class="ltr">"directing the behavior of others toward the accomplishment of objectives"</span>')}</${Def}>
          <${Hand} arrow="up">${t('one final wrote "goals" instead of "objectives": same definition', 'امتحان منهم كتب goals بدل objectives، ونفس التعريف')}</${Hand}>
          <${Talk} who="dev">${X('So a leader is just a manager?', 'يعني القائد هو المدير؟')}</${Talk}>
          <${Talk} who="mgr" flip=${true}>${X('Clearly related, but <b>not the same</b>.', 'فيه علاقة واضحة، بس <b>مش نفس الحاجة</b>.')}</${Talk}>
          <${P}>${X('A person can be a <b>manager</b>, a <b>leader</b>, <b>both</b>, or <b>neither</b>. They differ in four things: creating an agenda, developing the human network for it, executing plans, and the outcomes.', 'الشخص ممكن يبقى <b>مدير</b> بس، أو <b>قائد</b> بس، أو <b>الاتنين</b>، أو <b>ولا واحد</b>. والفرق في أربع حاجات: وضع الـ agenda، وتجهيز الناس اللي هتنفذها، وتنفيذ الخطط، والنتائج.')}</${P}>`, t('Leadership vs management', 'القيادة والإدارة')),
        page(html`
          <${H2}>${t('Management or leadership? (1)', 'إدارة ولا قيادة؟ (الجزء الأول)')}</${H2}>
          ${Vs(t(['Management', 'Leadership'], ['الإدارة', 'القيادة']), A ? [
            ['وضع الـ agenda', '<b>تخطيط وميزانية (planning and budgeting)</b>: خطوات ومواعيد بالتفصيل، وتوزيع الموارد اللازمة.', '<b>تحديد الاتجاه (establishing direction)</b>: رؤية للمستقبل، غالبًا البعيد، واستراتيجيات للتغيير اللي يوصّل ليها.'],
            ['تجهيز الناس', '<b>تنظيم وتوظيف (organizing and staffing)</b>: هيكل للخطة وناس فيه، وتفويض مسئولية وسلطة، وسياسات وإجراءات، ونظم متابعة.', '<b>جمع الناس على الرؤية (aligning people)</b>: توصيل الاتجاه بالكلام والفعل لكل اللي محتاجين تعاونهم، عشان تتكون فرق فاهمة الرؤية ومقتنعة بيها.']]
            : [['Creating an agenda', '<b>Planning and budgeting:</b> detailed steps and timetables; allocating the necessary resources.', '<b>Establishing direction:</b> a vision of the (often distant) future, and strategies for the changes that reach it.'],
              ['Developing the human network', '<b>Organizing and staffing:</b> a structure with individuals in it, delegated responsibility and authority, policies and procedures, systems to monitor.', '<b>Aligning people:</b> communicating the direction by words and deeds, to create teams and coalitions that understand the vision and accept it.']])}
          <${Grow} />${book()}`),
        page(html`
          <${H2}>${t('Management or leadership? (2)', 'إدارة ولا قيادة؟ (الجزء التاني)')}</${H2}>
          ${Vs(t(['Management', 'Leadership'], ['الإدارة', 'القيادة']), A ? [
            ['تنفيذ الخطط', '<b>رقابة وحل مشاكل (controlling and problem solving)</b>: مقارنة النتائج بالخطة، وتحديد الانحرافات، وتخطيط حلها.', '<b>تحفيز وإلهام (motivating and inspiring)</b>: طاقة للناس تعدّي عوائق التغيير السياسية والبيروقراطية والموارد، بإشباع احتياجات إنسانية أساسية.'],
            ['النتائج', '<b>نظام ونتائج متوقعة</b>: العميل يلاقي كل حاجة في ميعادها، والمساهم يلاقي الميزانية مظبوطة.', '<b>تغيير</b>، وساعات كبير جدًا: منتجات جديدة العملاء عايزينها، وطرق جديدة في علاقات العمل.']]
            : [['Executing plans', '<b>Controlling and problem solving:</b> monitoring results vs. plan, identifying deviations, planning to solve them.', '<b>Motivating and inspiring:</b> energizing people to overcome political, bureaucratic and resource barriers, by satisfying basic human needs.'],
              ['Outcomes', 'A degree of <b>predictability and order</b>: always on time for customers, on budget for stockholders.', '<b>Change</b>, often dramatic: new products that customers want, new approaches to labor relations.']])}
          <${Grow} />
          <${Hand} red=${true}>${t('management gives ORDER, leadership gives CHANGE', 'الإدارة بتطلع نظام، والقيادة بتطلع تغيير')}</${Hand}>`),
        page(html`
          <${H2}>${t('Sharpen your pencil: M or L?', 'امسك القلم: إدارة ولا قيادة؟')}</${H2}>
          <${Sort} id="ml" bins=${t([['M', 'Management'], ['L', 'Leadership']], [['إ', 'إدارة'], ['ق', 'قيادة']])} items=${A ? [['تحط جدول مواعيد وميزانية', 0], ['ترسم رؤية للمستقبل', 1], ['تعمل هيكل وتعيّن ناس فيه', 0], ['تجمع الناس على الرؤية', 1], ['تراقب النتائج وتلاقي الانحرافات', 0], ['تلهم الناس تعدّي العوائق', 1], ['نتيجتها نظام ونتائج متوقعة', 0], ['نتيجتها تغيير', 1]]
            : [['Set timetables and a budget', 0], ['Draw a vision of the future', 1], ['Build a structure and staff it', 0], ['Align people behind the vision', 1], ['Monitor results and find deviations', 0], ['Inspire people to overcome barriers', 1], ['Outcome: predictability and order', 0], ['Outcome: change', 1]]} />`),

        page(html`
          <${H1}>${t('Three leadership styles', 'أنواع القيادة التلاتة')}</${H1}>
          ${Tb(A ? [['1. Authoritarian (Autocratic)', 'القائد بيقرر <b>لوحده</b>، ورأي المجموعة <b>قليل أو مش موجود</b>.'], ['2. Participative (Democratic)', 'القائد <b>بيوجّه</b> المجموعة، وكمان <b>بيسمح برأيها</b>.'], ['3. Delegative (Laissez-Faire)', 'القائد توجيهه <b>قليل أو مش موجود</b>، <b>وبيسيب القرار</b> للمجموعة.']]
            : [['1. Authoritarian (Autocratic)', 'They make decisions <b>independently</b> with <b>little or no input</b> from group members.'], ['2. Participative (Democratic)', 'They offer <b>guidance</b> to group members, but they also <b>allow input</b> from them.'], ['3. Delegative (Laissez-Faire)', 'They offer <b>little or no guidance</b> to group members, and <b>leave decision making up to them</b>.']], 1)}
          <${Hand}>${t('the slide prints "Laissez-Fair"; correct: Laissez-Faire ‡', 'الـ slide كاتبها Laissez-Fair، والصح Laissez-Faire ‡')}</${Hand}>
          <${Grow} />
          <${Box} kind="exam">${bp('The three styles came as a comparison in the <b>2024/25</b> final and as an essay in <b>2023/24</b>. Write both names of each style.', 'التلات أنواع جم مقارنة في فاينل <b>2024/25</b> وسؤال مقالي في <b>2023/24</b>. اكتب الاسمين بتوع كل نوع.')}</${Box}>`, t('Leadership styles', 'أنواع القيادة')),
        figp('ba-lead-styles'),
        page(html`
          <${H2}>${t('Where the styles come from: 1939', 'الأنواع دي جت منين؟ سنة 1939')}</${H2}>
          ${p('Researchers led by the psychologist <b>Kurt Lewin</b> put school children in <b>three groups</b>, each with an authoritarian, democratic or laissez-faire leader, gave them an <b>arts and crafts project</b>, and observed how they behaved.', 'باحثين بقيادة عالم النفس <b>Kurt Lewin</b> قسّموا أطفال مدرسة <b>تلات مجموعات</b>، كل واحدة بقائد من نوع مختلف، وإدّوهم <b>مشروع أشغال فنية</b> وراقبوا سلوكهم.')}
          ${Tb(A ? [['Authoritarian', 'القرارات <b>أقل إبداعًا</b>، بس الإنتاج أكتر من المجموعة الديمقراطية.'], ['Democratic', 'الإنتاج أقل من الأولى، بس <b>الجودة أعلى بكتير</b>. ده <b>أكتر نوع فعّال</b> بشكل عام.'], ['Laissez-Faire', '<b>الأقل إنتاجًا</b> في التلاتة. طلبات أكتر من القائد وتعاون قليل، ومقدروش يشتغلوا لوحدهم.']]
            : [['Authoritarian', '<b>Less creative</b> decision making, but more productive than the democratic group.'], ['Democratic', 'Less productive than the authoritarian group, but <b>much higher quality</b>. <b>Generally the most effective</b> style.'], ['Laissez-Faire', '<b>Least productive</b> of all three. More demands on the leader, little cooperation, unable to work independently.']])}
          <${Grow} />
          <${Box} kind="watch">${bp('"Most effective" does <b>not</b> mean "most productive". The democratic group won on <b>quality</b>.', 'كلمة "أكتر نوع فعّال" <b>مش</b> معناها "أكتر إنتاج". المجموعة الديمقراطية كسبت في <b>الجودة</b>.')}</${Box}>${book()}`),
        page(html`
          <${H2}>${t('When does each style fit?', 'كل نوع يناسب إمتى؟')}</${H2}>
          <${UL} items=${A ? ['الـ <b>authoritarian</b> بيحدد إيه وإمتى وإزاي، وفيه فاصل واضح بينه وبين التابعين. <b>يناسب</b> الوقت القليل، أو لما القائد أكتر واحد فاهم. ولو زاد عن حده بيتشاف متحكم وديكتاتور.', 'التحويل من authoritarian لـ democratic <b>أصعب</b> من العكس.', 'الـ <b>participative</b> بيشارك مع المجموعة ويشجعها تشارك، بس <b>الكلمة الأخيرة ليه</b>. والناس بتحس إنها مندمجة، ومتحمسة ومبدعة أكتر.', 'الـ <b>delegative</b> ينفع لو الأعضاء <b>خبراء جدًا</b>، بس غالبًا الأدوار بتبقى مش واضحة والحماس بيقل.']
            : ['<b>Authoritarian:</b> clear expectations (what, when, how) and a clear division between leader and followers. <b>Best when</b> there is little time, or the leader is the most knowledgeable. Abused, it looks controlling, bossy and dictatorial.', 'It is <b>harder</b> to move from authoritarian to democratic than vice versa.', '<b>Participative:</b> the leader also takes part and encourages members, but <b>retains the final say</b>. Members feel engaged, more motivated and creative.', '<b>Delegative:</b> can work when members are <b>highly qualified</b>, but often leads to poorly defined roles and a lack of motivation.']} />
          <${Grow} />
          <${Box} kind="brain">${bp('A fire alarm rings in the factory. Which style do you want from the safety chief in that minute?', 'جرس الحريق ضرب في المصنع. عايز مسئول الأمان يبقى أنهي نوع في الدقيقة دي؟')}<${Reveal} id="fire">${bp('Authoritarian: there is no time for group decision making. (Our example.)', 'الـ authoritarian، لأن مفيش وقت لقرار جماعي. (مثال من عندنا.)')}</${Reveal}></${Box}>`),
        page(html`
          <${Fireside} sub=${t('Tonight: Autocratic and Democratic argue about who gets the work done.', 'الليلة: الـ autocratic والـ democratic بيتخانقوا مين بيخلّص الشغل.')} />
          <${Chat} names=${['Autocratic', 'Democratic']} lines=${A ? [
            [0, 'الأطفال بتوعي في تجربة 1939 أنتجوا <b>أكتر</b> من بتوعك.'], [1, 'صح. بس شغل بتوعي كانت <b>جودته أعلى بكتير</b>.'], [0, 'أنا بقرر في ثانية. إنت لسه بتسمع آراء.'], [1, 'بسمع، وفي الآخر <b>الكلمة الأخيرة ليا</b>. والناس بتبقى متحمسة.'], [0, 'ولو الوقت ضيق؟'], [1, 'ساعتها دورك إنت. أو لو إنت أكتر واحد فاهم.'], [0, 'طب والـ laissez-faire فين؟'], [1, 'سايب المجموعة تقرر لوحدها، زي عادته.']]
            : [[0, 'In 1939 my children produced <b>more</b> than yours.'], [1, 'True. But the work of mine was of a <b>much higher quality</b>.'], [0, 'I decide in a second. You are still collecting opinions.'], [1, 'I listen, and then I <b>keep the final say</b>. People feel engaged.'], [0, 'And when there is little time?'], [1, 'Then it is your turn. Or when you know the most.'], [0, 'Where is Laissez-Faire, by the way?'], [1, 'He left that decision to the group.']]} />`),
        page(html`
          <${H2}>${t('Name that style', 'قول النوع')}</${H2}>${p('Our own situations, the notes\' definitions.', 'المواقف من عندنا، والتعريفات من النوتس.')}
          <${Sort} id="sty" bins=${[['A', 'Authoritarian'], ['P', 'Participative'], ['D', 'Delegative']]} items=${A ? [['"اسمعوني كويس: ده القرار، ونفّذوه."', 0], ['"قولولي رأيكم، وأنا هقرر بكرة."', 1], ['"قرروا إنتوا، أنا مش هتدخل."', 2], ['قائد بيحدد إيه وإمتى وإزاي', 0], ['خبراء كبار وسايبهم يقرروا', 2], ['بيوجّه وبيسمح بالمشاركة', 1]]
            : [['"Listen: this is the decision. Do it."', 0], ['"Tell me your views. I decide tomorrow."', 1], ['"You decide. I will not interfere."', 2], ['Sets what, when and how', 0], ['Top experts, left to decide', 2], ['Guides, and allows input', 1]]} />`),
        figp('ba-team-grid', t('The people/production grid', 'مربع الناس والإنتاج')),

        page(html`
          <${H1}>${t('Motivation', 'التحفيز (motivation)')}</${H1}>
          <${Def}>${X('<b>Motivation</b> is the <b>internal state</b> that causes an individual to behave in a way that ensures the <b>accomplishment of goals and objectives</b>.', 'الـ <b>motivation</b> هي <b>الحالة الداخلية</b> اللي بتخلي الشخص يتصرف بطريقة تضمن <b>تحقيق الأهداف</b>.<span class="ltr">"the internal state that causes an individual to behave in a way that ensures the accomplishment of goals and objectives"</span>')}</${Def}>
          ${p('The book adds two other wordings:', 'الكتاب بيزوّد صيغتين:')}
          <${UL} items=${A ? ['قوى جوه الفرد بتفسر <b>اتجاه ومستوى واستمرار</b> مجهوده في الشغل.', 'مجموعة قوى بتخلي الناس <b>تختار سلوك معين</b> من وسط بدايل كتير.'] : ['the individual forces that account for the <b>direction, level, and persistence</b> of a person\'s effort expended at work;', 'the set of forces that cause people to <b>choose certain behaviors</b> from among the many alternatives open to them.']} />
          <${Grow} />
          ${p('<b>Why understand it?</b> To <b>understand</b> the causes of behavior, to <b>predict</b> the effects of any managerial action, and to <b>direct</b> behavior so that organizational and individual goals are achieved.', '<b>نفهمه ليه؟</b> عشان <b>نفهم</b> أسباب السلوك، <b>ونتوقع</b> تأثير أي قرار إداري، <b>ونوجّه</b> السلوك لأهداف المنظمة والفرد.')}`, t('Motivation', 'التحفيز')),
        page(html`
          <${H2}>${t('What is holding him back?', 'إيه اللي معطّله؟')}</${H2}>
          ${p('Individual <b>performance</b> is generally determined by three things. Take one away:', '<b>أداء</b> الفرد بيتحدد بتلات حاجات. شيل واحدة وشوف:')}
          <${Performance} />
          <${Grow} />
          ${p('<b>From the book\'s conclusion:</b> the purpose of motivating employees is to get them to <b>achieve results and commitment</b>. Other contributors to productivity are abilities, skills, technology, and group norms.', '<b>من خاتمة الفصل:</b> هدف التحفيز إن الموظفين <b>يحققوا نتائج ويلتزموا</b>. وفيه عوامل تانية بتأثر على الإنتاجية: القدرات والمهارات والتكنولوجيا وأعراف المجموعة.')}`),

        page(html`
          <${H1}>${t("Maslow's pyramid", 'هرم Maslow')}</${H1}>
          ${p('<b>Abraham Maslow</b> developed a famous <b>hierarchy of needs</b>: people are motivated to satisfy <b>five levels</b> of needs.', 'العالم <b>Abraham Maslow</b> عمل <b>هرم الاحتياجات</b> المشهور: الناس بتتحفز عشان تشبع <b>خمس مستويات</b>.')}
          ${Tb(A ? [['5. Self-actualization', 'تحقيق الذات: الإنجاز والنجاح'], ['4. Esteem', 'التقدير: احترام النفس واحترام الناس ليك'], ['3. Social', 'الاجتماعية: الصداقة والانتماء'], ['2. Security', 'الأمان: السلامة والأمان الوظيفي'], ['1. Physiological', 'احتياجات الجسم: أكل ومية وراحة']]
            : [['5. Self-actualization', 'achievement and success'], ['4. Esteem', 'self respect and respect from others'], ['3. Social', 'friendship and affiliation (the book also says "belongingness")'], ['2. Security', 'safety and job security'], ['1. Physiological', 'food, water, and rest']])}
          <${Hand} arrow="up">${t('read it from the bottom up', 'اقراه من تحت لفوق')}</${Hand}>
          <${Grow} />
          <${Box} kind="grey">${bp('<b>The rule of movement:</b> when needs are satisfied at one level, the person <b>looks toward satisfaction at a higher level</b>. The book adds: satisfied needs are <b>no longer motivators</b>.', '<b>قاعدة الحركة:</b> لما مستوى يتشبع، الشخص بيبص على <b>المستوى اللي فوقه</b>. والكتاب بيزوّد إن الاحتياج اللي اتشبع <b>مبقاش بيحفز</b>.')}</${Box}>`, t("Maslow's hierarchy", 'هرم Maslow')),
        figp('ba-maslow'),
        page(html`
          <${H2}>${t('Draw it for the exam', 'ارسمه في الامتحان')}</${H2}>
          ${OL(A ? ['ارسم مثلث واقسمه خمس طبقات.', 'اكتب الخمس أسماء جواه، واحتياجات الجسم في القاعدة العريضة.', 'اكتب <b>الأمثلة</b> جنب كل مستوى، لأن السؤال بيطلبها.'] : ['Draw a triangle with five layers.', 'Write the five names inside, physiological at the base.', 'Write the <b>examples</b> beside every level.'])}
          <${Box} kind="watch">${bp('The slides number the base <b>1</b>; the book numbers the same pyramid from the top (<b>5</b> = physiological). Follow the slides, and write names, not only numbers.', 'القاعدة رقم <b>1</b> في الـ slides، ورقم <b>5</b> في الكتاب، والهرم واحد. امشي على الـ slides واكتب الأسماء مش أرقام بس.')}</${Box}>
          <${Match} id="mas" left=${['Physiological', 'Security', 'Social', 'Esteem', 'Self-actualization']} right=${['friendship, affiliation', 'achievement, success', 'food, water, rest', 'respect from others', 'job security']} answer=${[2, 4, 0, 3, 1]} />`),

        page(html`
          <${H1}>${t('Expectancy theory', 'نظرية التوقع (expectancy)')}</${H1}>
          <${Def}>${X('A person will be motivated if he <b>believes or expects</b> that <b>effort</b> will lead to <b>performance</b>, and performance will lead to a <b>reward</b>, and the reward will satisfy an important <b>need</b>, and the need satisfaction is important enough to make the effort seem <b>worthwhile</b>.', 'الشخص هيتحفز لو <b>متوقع</b> إن <b>المجهود</b> هيوصل <b>لأداء</b>، والأداء هيوصل <b>لمكافأة</b>، والمكافأة هتشبع <b>احتياج</b> مهم، والإشباع ده مهم كفاية إنه <b>يستاهل التعب</b>.')}</${Def}>
          <${Talk} who="dev">${X('I study hard because I expect a high grade, the grade gives a scholarship, and the scholarship covers a need that matters to me.', 'بذاكر بجد عشان متوقع درجة عالية، والدرجة تجيب منحة، والمنحة تغطي احتياج مهم عندي.')}</${Talk}>
          <${Grow} />
          <${Hand} red=${true}>${t('it is a chain: one broken link and motivation is lost', 'دي سلسلة: حلقة واحدة تتكسر والحماس يروح')}</${Hand}>`, t('Expectancy theory', 'نظرية التوقع')),
        figp('ba-expectancy'),
        page(html`
          <${Dumb} qa=${A ? [
            ['الـ expectancy والـ contingency نفس الحاجة؟', 'لأ. الـ expectancy عن التحفيز. أما الـ contingency (محاضرة 2) فاختيار أحسن طريقة <b>لموقف معين</b>.'],
            ['طب والـ goal setting؟', 'دي عن أهداف <b>محددة وصعبة ومقبولة</b>. الورقة بتحط سلسلة التوقع تحت اسم Goal Theory، والإجابة False.'],
            ['نظرية التوقع بتختلف إزاي عن Maslow؟', 'هرم Maslow من نوع <b>need-based (content)</b>، وبيشرح <b>إيه</b> اللي بيحفز. والتوقع من نوع <b>process-based</b>، وبتشرح التحفيز بيحصل <b>إزاي</b>.'],
            ['أعرفها في الامتحان بإيه؟', 'بكلمة <b>expects</b> وبالسلسلة: مجهود وأداء ومكافأة واحتياج.']]
            : [['Are expectancy and contingency the same?', 'No. Expectancy is about motivation. The contingency theory (Lecture 2) is choosing the best method for a <b>particular situation</b>.'],
              ['And goal setting?', 'That is about <b>specific, difficult, accepted</b> goals. The final revision sheet puts the expectancy chain under the name "Goal Theory": False.'],
              ['How is it different from Maslow?', 'Maslow is <b>need-based (content)</b>: <b>what</b> motivates people. Expectancy is <b>process-based</b>: <b>how</b> motivation occurs.'],
              ['How do I recognize it in the exam?', 'By the word <b>expects</b> and the chain effort, performance, reward, need.']]} />`),

        page(html`
          <${H1}>${t('Interpersonal communication', 'التواصل بين الناس')}</${H1}>
          <${Def}>${X('<b>Interpersonal communication</b> is the process of <b>sharing information between two or more individuals or groups to reach a common understanding</b>.', 'الـ <b>interpersonal communication</b> هو <b>مشاركة معلومات بين شخصين أو مجموعتين أو أكتر عشان يوصلوا لفهم مشترك</b>.<span class="ltr">"sharing information between two or more individuals or groups to reach a common understanding"</span>')}</${Def}>
          <${Talk} who="cust">${X('"Press 1. Press 4. Press 2…" I hang up!', '"اضغط 1. اضغط 4. اضغط 2…" أنا هقفل السكة!')}</${Talk}>
          ${p('No common understanding, so communication has <b>not taken place</b>, even with all those messages.', 'مفيش فهم مشترك، يبقى التواصل <b>محصلش</b>، رغم كل الرسايل دي.')}
          <${Grow} />
          ${p('<b>Two remarks in the book:</b> (1) however electronic it is, communication is a <b>human endeavor</b> between individuals and groups; (2) it does not take place <b>unless a common understanding is reached</b>.', '<b>ملحوظتين من الكتاب:</b> (1) مهما كان إلكتروني، التواصل <b>نشاط إنساني</b> بين أفراد ومجموعات. (2) مبيحصلش <b>غير لما نوصل لفهم مشترك</b>.')}`, t('Communication', 'التواصل')),
        page(html`
          <${H2}>${t('Four elements', 'العناصر الأربعة')}</${H2}>
          ${Tb(A ? [['1. Encoder (Source/ Sender)', 'الشخص اللي <b>بيحوّل المعلومة</b> اللي عايز يشاركها مع غيره.'], ['2. Message', 'هي <b>المعلومة بعد ما اتحولت</b> لكلام أو إشارة أو كتابة.'], ['3. Decoder (Destination/ Receiver)', 'الشخص اللي المرسل <b>بيحاول يشارك</b> معاه المعلومة.'], ['4. Feedback', '<b>رد فعل المستقبل</b> على الرسالة. المرسل بيستخدمه عشان يتأكد إن التواصل نجح.']]
            : [['1. Encoder (Source/ Sender)', 'the person who <b>encodes information</b> that he wants to share with others'], ['2. Message', 'the <b>encoded information</b>'], ['3. Decoder (Destination/ Receiver)', 'the person with whom the encoder is <b>attempting to share information</b>'], ['4. Feedback', 'the <b>decoder\'s reaction to the message</b>; the encoder can use it to ensure successful communication']], 1)}
          <${Box} kind="watch">${bp('Asked for a <b>diagram</b>? Three boxes in a row (Sender, Message, Receiver), arrows to the right, and the line that <b>returns</b> to the sender labelled <b>Feedback</b>. Do not forget the return line.', 'لو طلب <b>رسم</b>: تلات مربعات جنب بعض للمرسل والرسالة والمستقبل، وأسهم ناحية المستقبل، وسهم <b>راجع</b> للمرسل مكتوب عليه <b>Feedback</b>. متنساش السهم الراجع.')}</${Box}>
          <${Grow} /><${Hand}>${t('asked in 2022/23 (elements) and 2024/25 (diagram)', 'جه في 2022/23 (العناصر) وفي 2024/25 (الرسم)')}</${Hand}>`),
        figp('ba-comm-process'),
        page(html`
          <${H2}>${t("The book's bigger picture", 'الصورة الأكبر في الكتاب')}</${H2}>
          <${UL} items=${A ? ['<b>مرحلتين:</b> الـ transmission phase المعلومة بتتبعت فيها، والـ feedback phase بنتأكد فيها إن الفهم مشترك.', '<b>الخطوات:</b> المرسل عنده فكرة ويحوّلها لكود (كلام، أو تعبير وش، أو إشارة، أو تعبير فني، أو حركة)، وتمشي في <b>قناة</b>، والمستقبل يستلمها ويفكها ويفهمها. ولو رد، الرد رسالة جديدة راجعة بنفس الطريقة.', '<b>القنوات المشهورة:</b> اجتماعات ومذكرات وخطابات وتقارير وإيميلات ومكالمات.', '<b>التشويش (noise)</b> ممكن يعطّل التواصل في <b>أي مرحلة</b>: كحة، أو عربية نقل معدية، أو ناس بتتكلم جنبك، أو جواب ضاع، أو خط قطع، أو حد اتنده عليه.']
            : ['<b>Two phases:</b> in the <b>transmission phase</b> information is shared; in the <b>feedback phase</b> a common understanding is ensured.', '<b>Steps:</b> a thought is encoded (words, facial expressions, gestures, artistic expressions, physical actions), goes through a <b>channel or medium</b>, then reception, decoding, understanding. The response is a new message that goes back the same way.', '<b>Common channels:</b> meetings, memos, letters, reports, e-mails, telephone calls.', '<b>Noise</b> may disrupt it <b>anywhere along the way</b>: coughing, a truck driving by, people talking close at hand, a lost letter, a dead line, a participant called away.']} />
          <${Grow} />
          <${Box} kind="grey">${bp('<b>Unsuccessful communication:</b> what the encoder wants to share and what the decoder derives from the message are <b>different</b>.', '<b>التواصل الفاشل:</b> اللي المرسل عايز يوصله <b>غير</b> اللي المستقبل فهمه من الرسالة.')}</${Box}>`),

        page(html`
          <${H1}>${t('Seven barriers', 'العوائق السبعة')}</${H1}>
          ${OL(A ? ['قلة الحماس والاهتمام (low motivation and interest).', 'لغة مش مناسبة (inappropriate language).', 'كلام مش صادق وتصفية (dishonest dialog and <b>filtering</b>): تخبي جزء من الرسالة أو تغيّره.', 'تواصل <b>غير لفظي</b> قليل: لغة جسم وتعبير وش ونبرة صوت.', 'معلومات زيادة (<b>information overload</b>): أكتر من اللي المستقبل يستوعبه ‡.', 'مهارات تواصل ضعيفة (poor communication skills).', 'مشاكل التواصل الإلكتروني (electronic communication problems).']
            : ['Low motivation and interest.', 'Inappropriate language.', 'Dishonest dialog and <b>filtering</b>: hiding or changing part of the message.', 'Insufficient <b>non verbal</b> communication: too little body language, facial expression and tone.', '<b>Information overload</b>: more than the receiver can handle ‡.', 'Poor communication skills.', 'Electronic communication problems.'])}
          <${Grow} />
          <${Box} kind="watch">${bp('Two finals listed four of these and called them "essential <b>skills</b> of successful communication". The answer is <b>False</b>: they are <b>barriers</b>.', 'امتحانين كتبوا أربعة من دول وقالوا إنهم <b>skills</b> أساسية للتواصل الناجح. الإجابة <b>False</b>، لأنهم <b>barriers</b>.')}</${Box}>`, t('Barriers and skills', 'العوائق والمهارات')),
        page(html`
          <${H2}>${t('Skills that fix them', 'المهارات اللي بتحلها')}</${H2}>
          ${p('<b>As senders</b>, managers should:', '<b>المدير وهو مرسل:</b>')}
          ${OL(A ? ['يبعت رسالة واضحة وكاملة.', 'يستخدم رموز المستقبل فاهمها.', 'يختار وسيلة مناسبة للرسالة.', 'يختار وسيلة المستقبل بيتابعها.', 'يبعد عن التصفية والتحريف.', 'يحط طريقة للـ feedback في الرسالة.', 'يدي معلومات دقيقة عشان الإشاعات متنتشرش.'] : ['Send messages that are clear and complete.', 'Encode messages in symbols that the receiver understands.', 'Select a medium that is appropriate for the message.', 'Select a medium that the receiver monitors.', 'Avoid filtering and information distortion.', 'Ensure that a feedback mechanism is built into messages.', 'Provide accurate information, so misleading rumors are not spread.'])}
          ${p('<b>As receivers:</b>', '<b>المدير وهو مستقبل:</b>')}
          ${OL(A ? ['يركز.', 'يبقى مستمع كويس.', 'يحط نفسه مكان اللي بيكلمه (empathetic).'] : ['Pay attention.', 'Be a good listener.', 'Be empathetic.'])}
          <${Grow} />${book()}`),
        figp('ba-barrier-skill'),
        page(html`
          <${H2}>${t('Whose fault is it?', 'الغلط من مين؟')}</${H2}>
          ${Tb(A ? [['المرسل', 'رسالة مش واضحة أو ناقصة أو صعبة، أو وسيلة غلط، أو مفيش مكان للـ feedback.'], ['المستقبل', 'مش مركز، أو مش بيسمع، أو مش بيحاول يفهم.'], ['التكنولوجيا', 'أحيانًا، زي الرد الآلي، لما العنصر البشري يغيب.']] : [['Senders', 'messages that are unclear, incomplete or difficult to understand, sent over an inappropriate medium, or with no provision for feedback'], ['Receivers', 'pay no attention, do not listen, or make no effort to understand'], ['Technology', 'sometimes, such as automated phone systems, when the human element is missing']])}
          ${p('<b>Why it matters:</b>', '<b>الموضوع مهم ليه؟</b>')}
          ${Vs(t(['Ineffective', 'Effective'], ['تواصل ضعيف', 'تواصل فعال']), [[t('leads to', 'النتيجة'), t('poor performance, strained interpersonal relations, poor-quality service, dissatisfied customers', 'أداء وحش وعلاقات متوترة وخدمة سيئة وعملاء زعلانين'), t('more efficiency, quality and responsiveness to customers, and so a <b>competitive advantage</b>', 'كفاءة وجودة واستجابة أكتر للعملاء، وده <b>ميزة تنافسية</b>')]])}
          <${Grow} />
          <${Talk} who="mgr">${X('I sent it, so they know it. Right? Only when the <b>feedback</b> says so.', 'أنا بعتّها، يبقى عرفوا؟ بس لما الـ <b>feedback</b> يقول كده.')}</${Talk}>`),

        page(html`
          <${H1}>${t('Five kinds of power', 'أنواع القوة الخمسة')}</${H1}>${book()}
          ${p('<b>Power</b> is the <b>ability to affect the behavior of others</b>. You can have it without using it: a football coach can bench a player, but he seldom has to, because the players know the power exists.', 'الـ <b>power</b> هي <b>القدرة على التأثير في سلوك الآخرين</b>. ممكن تبقى معاك من غير ما تستخدمها، زي مدرب الكورة اللي يقدر يقعّد لاعب على الدكة، واللاعيبة عارفين.')}
          ${Tb(A ? [['1. Legitimate', 'قوة <b>المنصب</b>، من الهيكل التنظيمي'], ['2. Reward', 'تدي أو تمنع <b>المكافآت</b>: زيادة وحوافز وترقية ومدح وتقدير ومهام ممتعة'], ['3. Coercive', 'الإجبار <b>بتهديد</b> نفسي أو عاطفي أو جسدي'], ['4. Referent', 'قوة شخصية: <b>قدوة</b> وتقليد وولاء وكاريزما'], ['5. Expert', 'قوة شخصية: <b>معلومات أو خبرة</b>']]
            : [['1. Legitimate', 'granted through the organizational hierarchy to people in particular <b>positions</b>'], ['2. Reward', 'to give or withhold <b>rewards</b>: raises, bonuses, promotions, praise, recognition, interesting assignments'], ['3. Coercive', 'to force compliance by psychological, emotional, or physical <b>threat</b>'], ['4. Referent', '<b>personal</b>: identification, imitation, loyalty, or charisma'], ['5. Expert', '<b>personal</b>: information or expertise']])}`, t('Book extra: power', 'زيادة من الكتاب: القوة')),
        page(html`
          <${H2}>${t('Seven ways to use power', 'سبع طرق لاستخدام القوة')}</${H2}>
          ${OL(A ? ['<b>طلب رسمي (legitimate request)</b>: الموظف بينفذ لأن ده حق المدير. ده أغلب التعامل اليومي.', '<b>التنفيذ عشان المكافأة (instrumental compliance)</b>: مبني على reinforcement theory.', '<b>التهديد (coercion)</b>: عقاب أو فصل أو توبيخ.', '<b>الإقناع (rational persuasion)</b>: ده في مصلحتك.', '<b>القدوة (personal identification)</b>: المدير يعمل السلوك بنفسه، ومحتاج referent power.', '<b>القيم (inspirational appeal)</b>: يطلب باسم قيمة عالية زي الولاء.', '<b>تحريف المعلومات (information distortion)</b>: يخبي أو يحرّف.']
            : ['<b>Legitimate request:</b> he complies because the manager has the right to ask. Most day-to-day interactions.', '<b>Instrumental compliance:</b> he complies to get the reward (reinforcement theory of motivation).', '<b>Coercion:</b> he will be punished, fired, or reprimanded.', '<b>Rational persuasion:</b> compliance is in his best interest.', '<b>Personal identification:</b> the manager is a model of the desired behavior (needs referent power).', '<b>Inspirational appeal:</b> in the name of higher ideals or values, such as loyalty.', '<b>Information distortion:</b> withholding or distorting information.'])}
          <${Grow} />
          <${Box} kind="watch">${bp('Way 7 is <b>dubious and dangerous</b>: it may be unethical, and if the subordinates find out, they lose confidence and trust in the manager.', 'الطريقة السابعة <b>خطيرة</b>: ممكن تبقى غير أخلاقية، ولو الموظفين اكتشفوا هيفقدوا الثقة في المدير.')}</${Box}>`),
        page(html`
          <${Interview} title=${t('An interview with Expert Power', 'مقابلة مع قوة الخبرة')} sub=${t('Case 6 in the book: Liane Pelletier and ACS', 'حالة 6 في الكتاب: Liane Pelletier وشركة ACS')} lines=${A ? [
            ['إحنا', 'مين أشهر واحدة استخدمتك؟'], ['الخبرة', 'هي Liane Pelletier. كان عندها <b>أكتر من 15 سنة</b> في الاتصالات لما بقت CEO لشركة Alaska Communications Systems.'], ['إحنا', 'ولقت إيه هناك؟'], ['الخبرة', 'شركة مركزة على <b>المنتجات</b> مش العملاء.'], ['إحنا', 'فعملت إيه؟'], ['الخبرة', 'أعادت تنظيمها حوالين <b>العملاء</b>، ودمجت المبيعات والخدمات، ودربت الموظفين على كل المنتجات.'], ['إحنا', 'والنتيجة؟'], ['الخبرة', 'الأرباح وسعر السهم زادوا.']]
            : [['HF', 'Who made you famous?'], ['Expert', 'Liane Pelletier. She had <b>over 15 years</b> in telecommunications when she became CEO of Alaska Communications Systems (ACS).'], ['HF', 'What did she find?'], ['Expert', 'A company focused on <b>products</b> rather than customers.'], ['HF', 'And then?'], ['Expert', 'She restructured it around <b>customers</b>, integrated sales and services, and trained employees on all the products.'], ['HF', 'The result?'], ['Expert', 'Earnings and the stock price rose.']]} />
          <${Grow} /><${Hand}>${t('not her chair, not a threat: her expertise', 'مش الكرسي ولا التهديد: الخبرة')}</${Hand}>`),
        page(html`
          <${H2}>${t('Match the power', 'وصّل القوة')}</${H2}>${p('Our examples, the book\'s five kinds.', 'الأمثلة من عندنا، والأنواع الخمسة من الكتاب.')}
          <${Match} id="pow" left=${['Legitimate', 'Reward', 'Coercive', 'Referent', 'Expert']} right=${A ? ['"هتعمل كده وإلا هتتفصل."', 'الكل بيسمع لها عشان أكتر واحدة فاهمة.', '"أنا مدير القسم، ودي مهمتك."', '"اللي يخلص له حافز."', 'كلهم عايزين يبقوا زيه.'] : ['"Do it, or you are fired."', 'They listen because she knows the most.', '"I head this department; this is your task."', '"Finish it and you get a bonus."', 'Everyone wants to be like him.']} answer=${[2, 3, 0, 4, 1]} />`),

        page(html`
          <${H2}>${t('Ten traits of successful leaders', 'عشر صفات للقائد الناجح')}</${H2}>
          ${Tb(A ? [['Mission', 'عارف المنظمة موجودة ليه'], ['Vision', 'المنظمة تروح فين: تتخيلها وتمشي وراها'], ['Goal', 'إزاي نحقق الاتنين: محدد ويتقاس'], ['Competency', 'خبير في مجاله أو في القيادة'], ['Strong team', 'ناس خبرة بتكمّل نواقصه وبيثق فيهم'], ['Communication', 'بيوصّل الفكرة بسهولة، والأحسن وش لوش (MBWA)'], ['Interpersonal', 'مرتاح مع الناس وسهل تكلمه'], ['"Can do"', 'بيخلّص في الميعاد، فالثقة فيه بتزيد'], ['Inspiration', 'حد الناس بتبص له للتوجيه والحماس'], ['Ambition', 'مش بيكتفي بنجاح قديم']]
            : [['Mission', 'knows why the organization exists'], ['Vision', 'where it should go: abstract enough to imagine, concrete enough to follow'], ['Goal', 'how to achieve both; specific, measurable'], ['Competency', 'an expert in the field or in leadership'], ['A strong team', 'experienced, trusted people who fill the gaps in his skills'], ['Communication skills', 'conveys ideas easily, best face-to-face; Management by Walking Around (MBWA)'], ['Interpersonal skills', 'comfortable with people, builds rapport, approachable'], ['"Can do, get it done"', 'results on time, so credibility increases'], ['Inspiration', 'someone to look up to'], ['Ambition', 'never rests on past success']])}`, t('Book extra: traits and roles', 'زيادة من الكتاب: الصفات والأدوار')),
        page(html`
          <${H2}>${t('Born or made?', 'القائد بيتولد ولا بيتعلم؟')}</${H2}>
          ${p('The <b>trait approach</b> was the <b>first organized approach</b> to studying leadership. It assumed that some basic traits differentiate leaders from non-leaders: intelligence, assertiveness, above-average height, good vocabulary, attractiveness, self-confidence, and similar attributes.', 'الـ <b>trait approach</b> كان <b>أول طريقة منظمة</b> لدراسة القيادة. افترض إن فيه صفات بتفرق القائد عن غيره: ذكاء وحزم وطول وكلام حلو وجاذبية وثقة بالنفس وغيرهم.')}
          <${Talk} who="dev">${X('I am not tall. Should I quit?', 'أنا مش طويل. أستسلم؟')}</${Talk}>
          <${Talk} who="mgr" flip=${true}>${X('No! Many leaders <b>learn along the way</b>, with hard work.', 'لأ! ناس كتير <b>بتتعلم في السكة</b> بالشغل الجامد.')}</${Talk}>
          ${p('Not all executives have the ten traits from the start, and <b>competency grows</b> with on-the-job experience.', 'مش كل المديرين عندهم العشر صفات من الأول، <b>والكفاءة بتزيد</b> مع الخبرة في الشغل.')}
          <${Grow} />
          <${Box} kind="grey">${bp('A leader\'s roles come from <b>four basic responsibilities</b>: directing, coaching, supporting, delegating. One must master all four, and these skills <b>can be learned and developed</b>.', 'أدوار القائد من <b>أربع مسئوليات</b>: directing وcoaching وsupporting وdelegating. لازم يتقن الأربعة، والمهارات دي <b>بتتعلم</b>.')}</${Box}>`),
        page(html`
          <${H2}>${t('Four roles', 'الأدوار الأربعة')}</${H2}>
          ${Tb(A ? [['Directing', 'الشغل يفضل على <b>الطريق الصح</b>: اشرح كل حاجة ومعاها السبب، وخليك ظاهر، واسمع الآراء المعارضة بموضوعية.'], ['Coaching', 'القائد ماسك المهمة وبيبني <b>شبكة دعم متبادل</b>: قول "إحنا" مش "أنا"، واسمع الاعتراضات واللي مش مفهوم، واشرح ليه وإيه وإزاي.'], ['Supporting', 'دعم <b>معنوي وعملي</b>: امدح المجهود، واتكلم عن مشاعرك بصراحة، واسأل "مالك؟".'], ['Delegating', 'اختار <b>الشخص المناسب</b>: اشرح المطلوب بالظبط، وثق فيه، وسيبه يقرر الطريقة، بس <b>المسئولية بتفضل عليك</b>.']]
            : [['Directing', 'keeps work <b>on the right track</b>: explain completely, with the "why is"; remain visible; objectively consider opposing views'], ['Coaching', 'stays in control of the task, but develops a <b>mutual support network</b>: say "we", not "I"; listen for objections and misunderstanding; explain the "why is, what is, and how is"'], ['Supporting', '<b>emotionally as well as physically</b>: praise efforts; disclose own feelings openly and honestly; never hesitate to ask "what is wrong?"'], ['Delegating', '<b>select the proper person</b>: brief him on exactly what is expected; have confidence in him; let him decide the best course of action, but <b>do not abdicate responsibility</b>']])}`),
        page(html`
          <${H2}>${t('It depends on the situation', 'على حسب الموقف')}</${H2}>
          ${p('<b>Situational models</b> assume that appropriate leader behavior <b>varies from one situation to another</b>. Their goal: identify the important situational factors and how they interact.', 'النظريات <b>الموقفية</b> بتقول إن سلوك القائد المناسب <b>بيختلف من موقف لموقف</b>. هدفها تحدد عوامل الموقف المهمة وإزاي بتأثر مع بعض.')}
          ${Tb(A ? [['LPC', 'النوع المناسب بيختلف حسب <b>ملاءمة الموقف</b> للقائد'], ['Path-goal', 'القائد يوفر <b>المكافآت</b> اللي الناس عايزاها، ويوضح <b>السلوك</b> اللي بيوصّل ليها'], ['Vroom-Yetton-Jago (VYJ)', 'بيتوقع كل موقف محتاج <b>درجة مشاركة</b> قد إيه من المجموعة'], ['LMX', 'القائد ليه <b>علاقات مختلفة</b> مع كل مرءوس'], ['Life cycle', 'السلوك المناسب حسب <b>نضج التابعين</b>']]
            : [['LPC', 'the appropriate style varies with <b>situational favorableness</b>'], ['Path-goal', 'make valued <b>rewards</b> available, and clarify the <b>behavior</b> that will lead to them'], ['Vroom-Yetton-Jago (VYJ)', 'predicts what situations call for what degrees of <b>group participation</b>'], ['Leader-member exchange (LMX)', '<b>different kinds of relationships</b> with different subordinates'], ['Life cycle', 'depends on the <b>maturity of the followers</b>']], 1)}
          <${Grow} /><${Hand}>${t('the first three are the most important', 'أول تلاتة هما الأهم')}</${Hand}>`, t('Book extra: situational theories', 'زيادة من الكتاب: النظريات الموقفية')),
        page(html`
          <${H2}>${t('Three newer perspectives', 'تلات اتجاهات جديدة')}</${H2}>
          ${OL(A ? ['<b>بدايل القيادة (substitutes for leadership)</b>: صفات المرءوس أو المهمة أو المنظمة <b>بتلغي دور القائد أو بتقوم مكانه</b>. ظهرت لأن النظريات التانية مش بتفسر المواقف اللي مش محتاجة قائد.', '<b>القيادة الكاريزمية (charismatic)</b>: الكاريزما <b>صفة في الشخص</b>، زي نظريات الصفات. وهي جاذبية بتخلي الناس تدعمك وتقبلك.', '<b>القيادة التحويلية (transformational)</b>، واسمها كمان inspirational أو symbolic: <b>بتعدي التوقعات العادية</b>، بإحساس بالرسالة وتجارب تعلّم وتفكير جديد. مهمة عشان التغيير السريع والبيئة المتقلبة.']
            : ['<b>Substitutes for leadership:</b> leader behaviors are <b>neutralized or replaced</b> by characteristics of the subordinate, the task, and the organization. The other theories do not account for situations in which leadership is not needed.', '<b>Charismatic leadership:</b> charisma is an <b>individual characteristic</b> of the leader, as in the trait theories. It is a form of interpersonal attraction that inspires support and acceptance.', '<b>Transformational leadership</b> (inspirational, symbolic): goes <b>beyond ordinary expectations</b> by transmitting a sense of mission, stimulating learning experiences, and inspiring new ways of thinking. Vital because of rapid change and turbulent environments.'])}
          <${Grow} />
          <${Box} kind="brain">${bp('An expert employee does a very clear task. Which of the three explains why he hardly needs a leader?', 'موظف خبير وشغله واضح جدًا. أنهي واحد من التلاتة بيفسر إنه تقريبًا مش محتاج قائد؟')}<${Reveal} id="sub">${bp('Substitutes for leadership.', 'بدايل القيادة (substitutes for leadership).')}</${Reveal}></${Box}>`),

        page(html`
          <${H1}>${t('Three kinds of motives', 'أنواع الدوافع التلاتة')}</${H1}>
          ${p('Two questions decide: is it <b>learned</b>? Is it <b>physiologically based</b>?', 'سؤالين بيحددوا: الدافع <b>متعلَّم</b>؟ وأصله <b>في الجسم</b>؟')}
          ${Tb(A ? [['Primary', '<b>مش متعلَّم، وأصله الجسم</b>: جوع وعطش ونوم وتجنب الألم'], ['General', '<b>مش متعلَّم، ومش من الجسم</b>: فضول، وتحريك الأشياء، ونشاط، وممكن العاطفة'], ['Secondary', '<b>متعلَّم</b>: قوة وإنجاز وانتماء وأمان ومكانة']] : [['Primary', '<b>unlearned, physiological</b>: hunger, thirst, sleep, avoidance of pain'], ['General', '<b>unlearned, not physiological</b>: curiosity, manipulation, activity, possibly affection'], ['Secondary', '<b>learned</b>: power, achievement, affiliation, security, status']])}
          <${UL} items=${A ? ['كلمة primary <b>مش</b> معناها الأهم دايمًا. في المنظمات الـ <b>secondary</b> هي الأهم، وبعدها الـ general.', 'الـ primary بتقلل التوتر. والـ general بتخليك <b>تزوّد</b> الإثارة، فاسمها <b>stimulus motives</b>. لو موظف قعد 8 ساعات ورا مكتب ممكن تتخنق.', 'العاطفة (affection) محيّرة، وساعات بتتحط في التلاتة.'] : ['"Primary" does <b>not</b> mean "always first". In organizations <b>secondary motives are the most important</b>, then general.', 'Primary needs reduce tension or stimulation; general needs <b>increase</b> stimulation: <b>stimulus motives</b>. Eight hours behind a machine or a desk may stifle them.', '<b>Affection</b> is complex: sometimes placed in all three.']} />`, t('Book extra: motives, Herzberg', 'زيادة من الكتاب: الدوافع وHerzberg')),
        page(html`
          <${H2}>${t('Need-based: WHAT motivates?', 'المبنية على الاحتياج: إيه اللي بيحفز؟')}</${H2}>
          <div className="hf-ba6-cyc hf-in" dir="ltr"><div><b>Need</b>${t('deprivation', 'حاجة ناقصة')}</div><i>→</i><div><b>Drive</b>${t('tensions to fulfil the need', 'توتر عشان يشبعها')}</div><i>↑</i><i></i><i>↓</i><div><b>Satisfaction</b>${t('the drive is reduced', 'الدافع بيقل')}</div><i>←</i><div><b>Actions</b>${t('goal-directed behavior', 'سلوك ناحية الهدف')}</div></div>
          <${Hand}>${t('and back to a need (book figure 16)', 'وترجع لاحتياج من الأول (شكل 16)')}</${Hand}>
          ${p('Need-based (content) approaches ask "what factors in the workplace motivate people?" The two well-known ones: <b>Maslow\'s hierarchy</b> and the <b>two-factor theory</b>.', 'النظريات دي بتسأل: إيه العوامل اللي بتحفز الناس في الشغل؟ أشهر اتنين <b>هرم Maslow</b> و<b>نظرية العاملين</b>.')}
          <${Grow} />
          <${Box} kind="grey">${bp('<b>Two content views:</b> labor leaders often argue for <b>more pay, shorter hours, better working conditions</b>. Some experts suggest <b>more autonomy and greater responsibility</b>. Both answer "what?", so both are need-based.', '<b>رأيين من النوع ده:</b> قادة العمال بيقولوا <b>مرتب أعلى وساعات أقل وظروف أحسن</b>. وبعض الخبراء بيقولوا <b>استقلالية ومسئولية أكبر</b>. الاتنين بيجاوبوا على "إيه؟"، فالاتنين need-based.')}</${Box}>`),
        page(html`
          <${H2}>${t("Frederick Herzberg's two factors", 'نظرية العاملين بتاعة Herzberg')}</${H2}>
          ${p('The two-factor theory, or <b>dual-structure approach</b>:', 'الـ <b>two-factor theory</b> بتاعة Frederick Herzberg، واسمها كمان dual-structure:')}
          ${Vs(['Motivators (satisfiers)', 'Hygiene (dissatisfiers)'], A ? [
            ['بتتعلق بإيه؟', '<b>محتوى</b> الشغل نفسه، واحتياجات المستوى العالي', '<b>البيئة</b> حوالين الشغل، واحتياجات المستوى الأقل'], ['أمثلة النص', 'إنجاز وتقدير وفرصة ترقي', 'سياسة الشركة وإدارتها وأمان وظيفي ومرتب'], ['زيادات شكل 18', 'نمو ومسئولية وتحدي', 'ظروف عمل وإشراف ومكانة وزملا وحياة شخصية'], ['لو موجودة', 'الرضا والحماس <b>بيزيدوا</b> (ولو غايبة التأثير محايد)', '<b>بتمنع الزعل بس</b>، ومش بتعمل رضا ولا حماس']]
            : [['Relate to', 'job <b>content</b>, higher-level needs', 'job <b>context</b>, lower-level needs'], ['In the text', 'achievement, recognition, opportunity for advancement', 'company policy and administration, job security, salaries'], ['Figure 18 adds', 'growth, responsibility, job challenge', 'working conditions, supervision, status, co-workers, personal life'], ['When present', 'satisfaction and motivation <b>increase</b> (absent: neutral)', 'they <b>prevent dissatisfaction</b>, but create no satisfaction or motivation']])}
          <${Hand} red=${true}>${t('"not dissatisfied" is not "motivated"', 'مش زعلان مش معناها متحمس')}</${Hand}>`),
        figp('ba-herzberg'),
        page(html`
          <${H2}>${t('Process-based: HOW? Equity', 'المبنية على العملية: إزاي؟ العدالة')}</${H2}>
          ${p('<b>Process-based approaches</b>: why people choose certain behaviors to satisfy their needs, and how they evaluate their satisfaction afterwards. The two popular ones: <b>expectancy</b> and <b>equity</b>.', 'النظريات دي بتسأل: ليه الناس بتختار سلوك معين، وإزاي بتقيّم رضاها بعده؟ أشهر اتنين <b>التوقع</b> و<b>العدالة</b>.')}
          <${Def}>${X('<b>Equity</b> is the belief that one is being treated fairly <b>relative to the treatment of others</b>.', 'الـ <b>equity</b> هي إحساس الشخص إنه بيتعامل بعدل <b>مقارنة بغيره</b>.')}</${Def}>
          <${Equity} />
          <${Grow} />
          <${Hand}>${t('the numbers are ours; the idea is the book\'s', 'الأرقام من عندنا، والفكرة من الكتاب')}</${Hand}>`, t('Book extra: equity, goals, rewards', 'زيادة من الكتاب: العدالة والأهداف')),
        page(html`
          <${H2}>${t('Behavior modification', 'تعديل السلوك')}</${H2}>
          ${p('The <b>most systematic</b> method of motivating people: reward the right responses, punish or ignore the wrong ones. Based on the <b>law of effect</b>: behavior that leads to positive consequences tends to be repeated.', '<b>أكتر طريقة منظمة</b> للتحفيز: نكافئ الصح، ونعاقب الغلط أو نتجاهله. مبني على <b>قانون الأثر (law of effect)</b>: السلوك اللي نتيجته حلوة بيتكرر.')}
          ${Tb(A ? [['Positive reinforcement', 'مكافأة بعد السلوك الصح، <b>فبيقوى</b>'], ['Avoidance', 'الشخص يختار سلوك <b>عشان يتجنب</b> نتيجة وحشة، وممكن يقوّي السلوك الصح'], ['Punishment', 'نتيجة وحشة عشان <b>نضعف</b> السلوك الغلط'], ['Extinction', '<b>نتجاهل</b> السلوك الغلط ومنكافئوش لحد ما ينتهي']] : [['Positive reinforcement', 'a reward after a desired behavior; <b>strengthens</b> it'], ['Avoidance', 'the individual chooses a behavior <b>to avoid</b> unpleasant consequences; can strengthen desired behavior'], ['Punishment', 'unpleasant consequences to <b>weaken</b> undesired behavior'], ['Extinction', 'ending undesired behavior by <b>ignoring</b> and not reinforcing it']])}`),
        page(html`
          <${H2}>${t('Which strategy is it?', 'أنهي طريقة دي؟')}</${H2}>${p('Our own examples. R = positive reinforcement, A = avoidance, P = punishment, E = extinction.', 'الأمثلة من عندنا. الحروف بالترتيب: مكافأة وتجنب وعقاب وتجاهل.')}
          <${Sort} id="bm" bins=${[['R', 'Positive reinforcement'], ['A', 'Avoidance'], ['P', 'Punishment'], ['E', 'Extinction']]} items=${A ? [['بييجي بدري عشان متتلامش', 1], ['خصم على الإهمال', 2], ['محدش بيرد على زعيقه لحد ما يبطّل', 3], ['مكافأة على شغل ممتاز', 0]] : [['Comes early to avoid blame', 1], ['Pay cut for carelessness', 2], ['Nobody reacts to his shouting', 3], ['A bonus for excellent work', 0]]} />
          <${Grow} />${pq('x2', /compared|bad jokes/)}`),
        page(html`
          <${H2}>${t('Goal setting', 'تحديد الأهداف (goal setting)')}</${H2}>
          ${p('Goal <b>difficulty, specificity, acceptance, and commitment</b> determine goal-directed effort. With organizational support and individual abilities and traits, effort becomes performance, then intrinsic and extrinsic rewards, then satisfaction.', '<b>صعوبة</b> الهدف <b>وتحديده وقبوله والالتزام</b> بيه بيحددوا المجهود. ومع دعم المنظمة وقدرات الفرد، المجهود يبقى أداء، وبعده مكافآت داخلية وخارجية، وبعدها رضا.')}
          ${OL(A ? ['الهدف المحدد أحسن من العام.', 'كل ما الهدف أصعب الأداء أحسن.', 'الهدف <b>المقبول</b> بس هو اللي بيحسّن الأداء.', 'الهدف أقوى لما نقيّم بيه الأداء.', 'الهدف يتربط بالـ feedback والمكافآت.', 'مهم المجموعة تحط الهدف سوا.'] : ['Specific goals are better than generalized goals.', 'The more difficult the goal, the better the performance.', 'Only goals that are <b>accepted</b> improve performance.', 'Goals are more effective when used to evaluate performance.', 'Goals should be linked to feedback and rewards.', 'Group goal setting is important.'])}
          <${Grow} />
          <${Box} kind="grey">${bp('<b>Organizational reward system:</b> the formal and informal mechanisms by which performance is <b>defined, evaluated, and rewarded</b>. It is the most basic tool for managing motivation: <b>sufficient</b> rewards, <b>equitable</b>, at the individual level. Modern ones: merit and incentive systems.', '<b>نظام المكافآت:</b> الطرق الرسمية وغير الرسمية اللي بيها الأداء <b>بيتحدد ويتقيّم ويتكافئ</b>. أهم أداة أساسية للتحفيز: مكافآت <b>كفاية وعادلة</b> لكل فرد. ومن الحديث أنظمة الجدارة (merit) والحوافز.')}</${Box}>`),

        page(html`
          <${H2}>${t('Say it or write it?', 'تقولها ولا تكتبها؟')}</${H2}>
          ${Vs(t(['Oral', 'Written'], ['شفوي (oral)', 'مكتوب (written)']), A ? [['شكله', 'كلام وش لوش، ومناقشات، ومكالمات', 'مذكرات وخطابات وتقارير وملاحظات'], ['الأفضل لما الرسالة', '<b>شخصية ومش روتينية وقصيرة</b>', '<b>رسمية أكتر وروتينية وأطول</b>']] : [['Forms', 'face-to-face conversation, group discussions, telephone calls', 'memos, letters, reports, notes'], ['Best when the message is', '<b>personal, non-routine, and brief</b>', 'more <b>impersonal, routine, and longer</b>']])}
          <${UL} items=${A ? ['<b>الموقف</b> هو اللي بيحدد، وممكن تجمع: مكالمة تحدد الاجتماع (رد فوري)، وبعدها رسالة تذكير (إثبات).', 'الموبايل والفاكس والشبكات قربوا الفرق بين الاتنين.', '<b>التكنولوجيا:</b> الأول الآلة الكاتبة الإلكترونية وماكينة التصوير، وبعدها الكمبيوتر، ودلوقتي <b>teleconference</b> وكل مدير في مكانه.'] : ['<b>The situation determines the best medium</b>, and you can combine: a quick call to set up a meeting (immediate response), then a reminder note (a record).', 'Mobile telephones, facsimile machines and computer networks blur the difference.', '<b>Technology:</b> electronic typewriters and photocopiers first, then computers, now <b>teleconferences</b> with each manager at his own location.']} />
          <${Grow} />${book()}`, t('Book extra: forms of communication', 'زيادة من الكتاب: أشكال التواصل')),
        page(html`
          <${H2}>${t('Formal: up, down, sideways', 'الرسمي: لفوق ولتحت وبالجنب')}</${H2}>
          ${p('<b>Formal</b> communication <b>follows</b> the lines of the organizational chart. <b>Informal</b> does <b>not</b>.', 'التواصل <b>الرسمي</b> ماشي على خطوط الهيكل التنظيمي. و<b>غير الرسمي</b> <b>مش</b> ماشي عليها.')}
          ${Tb(A ? [['Upward (Bottom-Up)', 'من المرءوسين للرؤساء: اقتراحات وشكاوى وطلبات وردود ومعلومات مهمة ومالية'], ['Downward (Up-Down)', 'من الرؤساء للمرءوسين: تعليمات وأوامر ومسئوليات جديدة وتقييم أداء ومعلومات عامة'], ['Horizontal (Lateral)', 'بين زملا في نفس المستوى: تنسيق بين الأقسام']] : [['Upward (Bottom-Up)', 'subordinates to superiors: suggestions, complaints, requests, responses to requests, important and financial information'], ['Downward (Up-Down)', 'superiors to subordinates: instructions and commands, new responsibilities, performance feedback, general information'], ['Horizontal (Lateral/ Side-way)', 'peers at the same level: coordinating departments']], 1)}
          <${UL} items=${A ? ['<b>الرأسي</b> بين اتنين أو كذا مستوى، والأفضل <b>في الاتجاهين</b> ومعاه feedback.', '<b>الأفقي</b> للتنسيق وحل المشاكل سوا وفرق العمل، وغالبًا بين المديرين أكتر.'] : ['<b>Vertical</b> may involve two persons or several levels, and should usually be <b>two-way</b>: active feedback is more effective.', '<b>Horizontal</b>: coordination, joint problem solving, work teams. Probably more among managers than non-managers.']} />`),
        figp('ba-comm-directions'),
        page(html`
          <${H2}>${t('Case 7: one scanner, many countries', 'حالة 7: جهاز واحد ودول كتير')}</${H2}>
          ${p('<b>GE Healthcare Technologies</b> built its Light-Speed VCT scanner with teams in Japan, France, China, India, the USA and Haifa.', 'شركة <b>GE Healthcare Technologies</b> عملت جهاز الأشعة Light-Speed VCT بفرق في اليابان وفرنسا والصين والهند وأمريكا وحيفا.')}
          ${p('It succeeded through <b>effective communication</b>:', 'النجاح جه من <b>التواصل الفعال</b>:')}
          ${OL(A ? ['مكالمات جماعية كل يوم.', 'موقع داخلي.', 'تشجيع الفرق تطلب مساعدة من بعض.', '<b>اجتماعات وش لوش</b>.'] : ['Daily conference calls.', 'An internal website.', 'Encouraging teams to ask one another for help.', '<b>Face-to-face meetings</b>.'])}
          <${Hand} red=${true}>${t('the book says "Volume Controlled Tomography"; correct: Volume Computed Tomography ‡', 'الكتاب كاتب معنى VCT غلط، والصح Volume Computed Tomography ‡')}</${Hand}>
          <${Grow} />
          <${Box} kind="brain">${bp('They had calls and a website. Why did they still meet face to face?', 'عندهم مكالمات وموقع. ليه برضه بيتقابلوا وش لوش؟')}<${Reveal} id="ge">${bp('Our answer: a call or a website carries less of the body language and expression that a meeting gives, and insufficient non verbal communication is barrier 4.', 'رأينا إحنا: المكالمة والموقع مش بينقلوا لغة الجسم وتعبير الوش زي المقابلة، وقلة التواصل غير اللفظي هي العائق رقم 4.')}</${Reveal}></${Box}>`),

        page(html`
          <${Box} kind="exam" title=${t("From the doctors' finals", 'من فاينالات الدكاترة')}>${bp('All seven choice questions on this lecture from the 2022/23, 2023/24 and 2024/25 finals, then the written ones.', 'كل أسئلة الاختيار السبعة على المحاضرة من فاينل 2022/23 و2023/24 و2024/25، وبعدهم المقالي.')}</${Box}>
          ${mq('e1', /Friendship and affiliation/)}`, t('Exam corner', 'ركن الامتحان')),
        page(html`${mq('e2', /Leadership.*sharing information/)}<${Gap} h=${6} />${mq('e3', /Abraham Maslow/)}`),
        page(html`${mq('e4', /^Dishonest dialog/)}<${Gap} h=${6} />${mq('e5', /^Low motivation and interest/)}`),
        page(html`${mq('e6', /Esteem Needs/)}`),
        page(html`${mq('e7', /common barriers to successful/)}<${Grow} /><${Talk} who="lens">${X('Barriers and skills are swapped in all three finals. Read that word twice.', 'العوائق جت في التلات فاينالات. اقرا كلمة barriers أو skills مرتين.')}</${Talk}>`),
        page(html`
          <${H2}>${t('Written questions', 'الأسئلة المقالية')}</${H2}>
          ${p('<b>Scientific terms.</b> Name it, then check:', '<b>المصطلح العلمي.</b> قول الاسم وبعدين اتأكد:')}
          ${[['w1', '2022/23', 'The process of directing the behavior of others toward the accomplishment of goals.', 'Leadership'], ['w2', '2023/24', 'The process of sharing information between two or more individuals or groups to reach a common understanding.', 'Interpersonal communication'], ['w3', '2023/24', 'The theory which stated that a person will be motivated if he expects that effort will lead to performance, and performance will lead to a reward, and the reward will satisfy an important need.', 'The expectancy theory']].map(([id, y, q, a]) => html`<div key=${id} className="hf-box hf-in" dir="ltr" style=${{ textAlign: 'left' }}><p className="hf-p small"><b>${y}</b> · ${q}</p><${Reveal} id=${id}><p className="hf-hand">${a}</p></${Reveal}></div>`)}`),
        page(html`
          <${H2}>${t('Essays that came', 'المقالي اللي جه')}</${H2}>
          <${Box} kind="grey">${bp('<b>2024/25:</b> compare the leadership styles (3). <b>2023/24:</b> explain the three styles.', '<b>فاينل 2024/25:</b> قارن بين أنواع القيادة. <b>وفاينل 2023/24:</b> اشرح التلات أنواع.')}
            <${Reveal} id="s1">${bp('Autocratic: decides independently, little or no input. Democratic: guidance, and input allowed. Laissez-faire: little or no guidance, the group decides.', 'الـ autocratic بيقرر لوحده ورأي المجموعة قليل. الـ democratic بيوجّه وبيسمح بالرأي. الـ laissez-faire توجيه قليل والقرار للمجموعة.')}</${Reveal}></${Box}>
          <${Box} kind="grey">${bp('<b>2022/23:</b> draw Maslow\'s hierarchy, with examples.', '<b>فاينل 2022/23:</b> ارسم هرم Maslow بالأمثلة.')}
            <${Reveal} id="s2">${bp('Base to top: physiological (food, water, rest), security (safety, job security), social (friendship, affiliation), esteem (self respect, respect from others), self-actualization (achievement, success).', 'من تحت لفوق: الجسم (أكل ومية وراحة)، والأمان (السلامة والوظيفة)، والاجتماعي (صداقة وانتماء)، والتقدير (احترام النفس والناس)، وتحقيق الذات (إنجاز ونجاح).')}</${Reveal}></${Box}>
          <${Box} kind="grey">${bp('<b>2022/23:</b> the four elements of communication. <b>2024/25:</b> draw the process.', '<b>فاينل 2022/23:</b> عناصر التواصل الأربعة. <b>وفاينل 2024/25:</b> ارسم العملية.')}
            <${Reveal} id="s3">${bp('Encoder (sender), message, decoder (receiver), feedback. Three boxes, arrows to the right, and a feedback line back to the sender.', 'المرسل (encoder) والرسالة والمستقبل (decoder) والـ feedback. تلات مربعات بأسهم، وسهم feedback راجع للمرسل.')}</${Reveal}></${Box}>`),
        page(html`
          <${Box} kind="exam" title=${t('From the final revision sheet', 'من شيت مراجعة الفاينل')}>${bp('The course coordinator\'s sheet, with printed answers. Find the wrong word in each.', 'شيت منسقة المادة وإجاباته مطبوعة. طلّع الكلمة الغلط في كل جملة.')}</${Box}>
          ${sq('q1', /Motivation.*directing the behavior/)}<${Gap} h=${2} />${sq('q2', /Democratic leaders always/)}`),
        page(html`${sq('q3', /Goal Theory/)}<${Grow} /><${Hand}>${t('"expects" = expectancy', 'كلمة expects يعني expectancy')}</${Hand}>`),
        page(html`
          <${Box} kind="exam" title=${t('Practice questions', 'أسئلة تدريب')}>${bp("The site's own questions, not the doctors'.", 'أسئلة من الموقع، مش من امتحانات الدكاترة.')}</${Box}>
          ${pq('p1', /enough food and rest/)}`, t('Practice questions', 'أسئلة تدريب')),
        page(html`${pq('p2', /improves its salaries and policies/)}`),
        page(html`${pq('p3', /identification, imitation, loyalty/)}<${Gap} h=${6} />${pq('p4', /inventory is running low/)}`),

        page(html`
          <${Bullets} items=${A ? ['الـ <b>influencing</b> توجيه أنشطة الأعضاء: قيادة وتحفيز وتواصل.', 'القيادة توجيه <b>سلوك</b> الآخرين. والتحفيز <b>حالة داخلية</b>. والتواصل <b>فهم مشترك</b>.', 'الإدارة بتطلع نظام، والقيادة بتطلع تغيير.', 'الـ autocratic بيقرر لوحده، والـ democratic بيسمع والكلمة الأخيرة ليه، والـ laissez-faire بيسيب القرار للمجموعة.', 'هرم Maslow من تحت: الجسم، والأمان، والاجتماعي، والتقدير، وتحقيق الذات.', 'سلسلة التوقع: مجهود وأداء ومكافأة واحتياج يستاهل التعب.', 'عناصر التواصل أربعة: encoder وmessage وdecoder وfeedback.', 'العوائق سبعة، وهي <b>مش</b> skills.']
            : ['<b>Influencing</b> guides the activities of members: leading, motivating, communicating.', 'Leadership directs <b>behavior</b>; motivation is an <b>internal state</b>; communication reaches a <b>common understanding</b>.', 'Management gives order; leadership gives change.', 'Autocratic decides alone; democratic listens and keeps the final say; laissez-faire leaves it to the group.', 'Maslow from the base: physiological, security, social, esteem, self-actualization.', 'Expectancy: effort, performance, reward, an important need, worth the effort.', 'Four elements: encoder, message, decoder, feedback.', 'Seven barriers, and they are <b>not</b> skills.']} />`, t('Bullet points', 'الخلاصة')),
        page(html`
          ${p('And the book extras:', 'وزيادات الكتاب:')}
          <${Bullets} items=${A ? ['القوة خمسة: المنصب والمكافأة والتهديد والقدوة والخبرة.', 'أدوار القائد أربعة: يوجّه ويدرّب ويدعم ويفوّض.', 'النظريات الموقفية: LPC وpath-goal وVYJ، وبعدهم LMX وlife cycle.', 'الدوافع: primary من الجسم، وgeneral زي الفضول، وsecondary متعلَّمة.', 'نظرية Herzberg: الـ motivators بتعمل رضا، والـ hygiene بتمنع الزعل بس.', 'العدالة مقارنة بغيرك. وتعديل السلوك أربع طرق: مكافأة وتجنب وعقاب وتجاهل.', 'الأهداف: محددة وصعبة ومقبولة، ومربوطة بـ feedback ومكافآت.', 'التواصل الرسمي ماشي على الهيكل: لفوق ولتحت وأفقي. وغير الرسمي لأ.']
            : ['Power: legitimate, reward, coercive, referent, expert.', 'Roles: directing, coaching, supporting, delegating.', 'Situational: LPC, path-goal, VYJ; then LMX and life cycle.', 'Motives: primary (body), general (curiosity), secondary (learned).', 'Herzberg: motivators create satisfaction; hygiene factors only prevent dissatisfaction.', 'Equity: fairness relative to others. Behavior modification: positive reinforcement, avoidance, punishment, extinction.', 'Goals: specific, difficult, accepted, linked to feedback and rewards.', 'Formal communication follows the chart: upward, downward, horizontal. Informal does not.']} />`),
        Object.assign(page(html`
          <div className="hf-end">
            <${H1}>${t('You made it through Chapter 6!', 'خلّصت الفصل السادس!')}</${H1}>
            <${Talk} who="mgr">${t('People are moving. Next chapter: are they moving in the right direction? Controlling.', 'الناس اتحركت. الفصل الجاي: ماشيين صح ولا لأ؟ الرقابة (controlling).')}</${Talk}>
            <${P}>${t("Lock it in while it's fresh:", 'ثبّت المعلومة وهي لسه طازة:')}</${P}>
            <div className="hf-row" style=${{ justifyContent: 'center' }}>
              <${K.Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [6], t: Date.now() } }}>${t('Quiz me on Lecture 6', 'امتحنّي في محاضرة 6')}</${K.Go}>
              <${K.Go} to=${{ mode: 'cards', cardLec: 6, cardFocus: null }}>${t('Flip the cards', 'قلّب الكروت')}</${K.Go}>
            </div>
            <${K.Go} to=${{ mode: 'read', lec: 6, anchor: null }}>${t('Back to the notes', 'ارجع للنوتس')}</${K.Go}>
          </div>`), { center: true })
      ];
    }
  };
})();
