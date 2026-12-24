// Head First chapter for Database Lecture 4 (built on hf.js), English + Egyptian Arabic, same pages in both.
// ER diagrams and mapping to a schema: the design process, entities, keys, attributes, relationships, cardinality, participation, weak entities, the method from a story to an ERD,
// the method from an ERD to tables, the Library and COMPANY examples, and every story of the past papers and the projects sheet, drawn.
// The drawings come from the lecture's visuals (figs-db.js, window.DBER): db-q-<story> is a page with the tabs Story, ER diagram, Schema, Why. "Ours" = our own example or analogy. ‡ = not on the slides.
(function () {
  const H = window.HF; H.chapters.db = H.chapters.db || {};
  const { html } = H.K;
  if (!document.getElementById('hf-css-db4')) {
    const s = document.createElement('style'); s.id = 'hf-css-db4';
    s.textContent = `
.hfb .hf-db4-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-db4-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-db4-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-db4-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-db4-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-db4-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-db4-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-db4-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-db4-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-db4-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-db4-two p{ line-height:1.55; }
.hfb .hf-db4-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:d4; }
.hfb .hf-db4-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.36; color:var(--ink); counter-increment:d4; }
.hfb .hf-db4-ol li::before{ content:counter(d4); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-db4-ol[dir="rtl"] li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-db4-ol[dir="rtl"] li::before{ left:auto; right:0; top:2px; }
.hfb .hf-db4-svg{ display:block; width:100%; height:auto; } .hfb .hf-db4-svg text{ fill:var(--ink); font:700 13px var(--body); }
`;
    document.head.appendChild(s);
  }
  // the slide's relationship set of WORKS_FOR: seven instances
  const INST = [[1, 1], [2, 2], [3, 1], [4, 2], [5, 3], [6, 1], [7, 3]];
  const Inst = () => html`<svg className="hf-db4-svg hf-in" viewBox="0 0 328 176" role="img" aria-label="Relationship set WORKS_FOR: r1 joins e1 and d1, r2 e2 and d2, r3 e3 and d1, r4 e4 and d2, r5 e5 and d3, r6 e6 and d1, r7 e7 and d3">
    <text x="42" y="13" textAnchor="middle">EMPLOYEE</text><text x="164" y="13" textAnchor="middle">WORKS_FOR</text><text x="284" y="13" textAnchor="middle">DEPARTMENT</text>
    ${INST.map(([e, d], i) => { const y = 31 + i * 22, z = 46 + (d - 1) * 46; return html`<g key=${i}><path d=${`M56 ${y}H150M178 ${y}L262 ${z}`} stroke="var(--hf-k)" strokeWidth="1.8" fill="none" /><text x="42" y=${y + 5} textAnchor="middle">e${e}</text><rect x="150" y=${y - 9} width="28" height="18" rx="3" fill="var(--paper)" stroke="var(--hf-line)" strokeWidth="1.4" /><text x="164" y=${y + 5} textAnchor="middle">r${i + 1}</text></g>`; })}
    ${[1, 2, 3].map(d => html`<g key=${d}><rect x="262" y=${32 + (d - 1) * 46} width="44" height="28" rx="5" fill="var(--hf-grey)" stroke="var(--hf-line)" strokeWidth="1.4" /><text x="284" y=${51 + (d - 1) * 46} textAnchor="middle">d${d}</text></g>`)}</svg>`;

  H.chapters.db[4] = {
    title: 'ER Diagrams and Mapping to a Schema', kicker: 'Chapter 4', run: 'er diagrams',
    ar: { title: 'الـ ER Diagrams والتحويل لجداول', kicker: 'الفصل 4', run: 'الـ ER diagrams' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T, Code } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 4), arL = (window.AR && window.AR.db && window.AR.db.lectures && window.AR.db.lectures[4]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without)
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false), PQ = t('Practice questions', 'أسئلة تدريب');
      const page = (el, sec) => ({ el, sec });
      const L = s => A ? '<bdi dir="ltr">' + s + '</bdi>' : s;
      const OL = ({ items }) => html`<ol className="hf-db4-ol hf-in" dir=${A ? 'rtl' : 'ltr'}>${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows, ltr }) => html`<div className="hf-db4-tb hf-in" dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-db4-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${T(a[1])}</p></div><div><b className="t">${T(b[0])}</b><p>${T(b[1])}</p></div></div>`;
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      // a small drawing with its height kept, so the page does not move while the visuals load
      const Mini = ({ name, h }) => html`<div className="hf-in" style=${{ height: h + 'px', overflow: 'hidden' }}><${kit.FigBlock} name=${'db-d-' + name} ar=${A} nosave=${true} /></div>`;
      const fig = (name, en, ar, sec) => page(html`<${Fig} name=${name} head=${t(en, ar)} />`, sec);
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Somebody tells you a story: "I have a bank, it has branches, the branches have accounts..." You must turn it into tables. Where do you start?', 'حد بيحكيلك حكاية: "عندي بنك، وله فروع، والفروع فيها حسابات..." وإنت مطلوب منك تحولها لجداول. هتبدأ منين؟')}</${Box}>
          ${S('Every <b>final</b> and every <b>midterm</b> asks two things about a story: (a) draw its <b>ER model</b>, (b) draw its <b>referential constraints schema</b>. This chapter gives you a method for any story.', 'كل <b>فاينال</b> وكل <b>ميدتيرم</b> بيطلب حاجتين على قصة: (أ) ترسم الـ <b>ER model</b>، و(ب) ترسم الـ <b>referential constraints schema</b>. الفصل ده بيديك طريقة تمشي على أي قصة.')}
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Take a pencil and paper.</b> You learn drawing by drawing.', '<b>هات ورقة وقلم.</b> الرسم بيتعلم بالرسم.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('This mark means: true, but not on the slides.', 'العلامة دي معناها: معلومة صح، بس مش في السلايدات.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('"Ours" = our own example or joke.', 'لو كتبنا "من عندنا" يبقى المثال بتاعنا إحنا.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">4</span><span className="t">${A ? html`الفصل الرابع<br/>ER Diagrams` : html`Chapter four<br/>ER Diagrams`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Tell Me a Story, I Draw You a Database', 'احكيلي حكاية، أرسملك database')}</${H1}></div>
          <${Talk} who="cust">${X('So... I have employees. They work in departments. Oh, and some of them have children!', 'بص يا سيدي... عندي موظفين، وشغالين في أقسام. آه، وفيه منهم عندهم عيال!')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${X('Stop there. Rectangle, diamond, rectangle. And the children get a <b>double</b> rectangle.', 'استنى عندك. مستطيل، ومعين، ومستطيل. والعيال ليهم مستطيل <b>مزدوج</b>.')}</${Talk}>
          <${P}>${X('First the <b>shapes</b>, then <b>method 1</b> (story to diagram), then <b>method 2</b> (diagram to tables), then the real exam stories, all drawn.', 'الأول <b>الأشكال</b>، وبعدين <b>الطريقة الأولى</b> من القصة للرسمة، وبعدين <b>الطريقة التانية</b> من الرسمة للجداول، وفي الآخر قصص الامتحانات كلها مرسومة.')}</${P}>
          <${Grow} />
          <${Hand}>${t('The most examined lecture of the course.', 'أكتر محاضرة بييجي عليها درجات في المادة.')}</${Hand}>`, t('The design process', 'خطوات التصميم')),

        page(html`
          <${H1}>${t('Four phases of design', 'أربع مراحل للتصميم')}</${H1}>
          <${OL} items=${A ? [
            'الـ <b>requirements collection and analysis</b>: بيعملوا <b>interview مع المستخدمين</b>. الناتج: الـ <b>user\'s requirements</b>، ومعاها الـ <b>functional requirements</b>، يعني العمليات اللي هتتعمل على الداتا.',
            'الـ <b>conceptual design</b>: بيطلع الـ <b>conceptual schema</b>، وصف للـ entity types والعلاقات والـ constraints. <b>هنا بنرسم الـ ERD</b>. مفيش تفاصيل تنفيذ، فأي حد يفهمه.',
            'الـ <b>logical design</b> واسمه كمان <b>data model mapping</b>: بيحول الرسمة لـ <b>database schema</b>، يعني جداول.',
            'الـ <b>physical design</b>: شكل التخزين والـ file organizations والـ <b>indexes</b> والـ access paths.'
          ] : [
            '<b>Requirements collection and analysis:</b> <b>interview the users</b>. Result: the <b>user\'s requirements</b>, plus the <b>functional requirements</b> (the retrievals and updates they will apply).',
            '<b>Conceptual design:</b> gives the <b>conceptual schema</b>, a description of entity types, relationships and constraints. <b>The ERD is drawn here.</b> No implementation details, so nontechnical users understand it.',
            '<b>Logical design (data model mapping):</b> turns it into a <b>database schema</b> in the data model of the DBMS: tables.',
            '<b>Physical design:</b> storage structures, file organizations, <b>indexes</b>, access paths.'
          ]} />
          <${Grow} />
          <${Box} kind="watch">${S('ERD = <b>conceptual</b>. Tables = <b>logical</b>. Indexes = <b>physical</b>.', 'الرسمة يعني <b>conceptual</b>، والجداول يعني <b>logical</b>، والـ indexes يعني <b>physical</b>.')}</${Box}>`),

        page(html`
          <${H2}>${t('Two columns, side by side', 'عمودين ماشيين جنب بعض')}</${H2}>
          ${S('The book draws the process like this. The miniworld feeds the requirements, then the work splits:', 'الكتاب راسم الشغل كده. الـ miniworld بيدّينا المتطلبات، وبعدها الشغل بيتقسم:')}
          <${TB} ltr=${true} cols="1fr 1fr" rows=${[['Functional requirements', 'Data requirements'], ['Functional analysis', 'Conceptual design'], ['Application program design', 'Logical design'], ['Transaction implementation', 'Physical design']]} />
          <${P} small=${true}>${X('<b>In parallel:</b> while you design the data, programs are designed and implemented as <b>database transactions</b>.', '<b>وبالتوازي:</b> وإنت بتصمم الداتا، فيه برامج بتتصمم وتتنفذ كـ <b>database transactions</b>.')}</${P}>
          <${Two} a=${[t('DBMS-independent', 'مش مربوط بـ DBMS'), t('Everything up to the <b>conceptual</b> design.', 'كل حاجة لحد الـ <b>conceptual</b> design.')]} b=${[t('DBMS-specific', 'مربوط بـ DBMS'), t('From the <b>logical</b> design on.', 'من أول الـ <b>logical</b> design.')]} />`),

        page(html`
          <${H1}>${t('Entities', 'الـ entities')}</${H1}>
          <${Def}>${X('<b>Entity:</b> a thing in the real world with an <b>independent existence</b>. Physical (a person, a car, a house) or conceptual (a company, a job, a university course).', 'الـ <b>entity</b>: حاجة في الدنيا ليها <b>وجود مستقل</b>. ملموسة زي شخص أو عربية أو بيت، أو فكرة زي شركة أو وظيفة أو مادة.')}</${Def}>
          <${Def}>${X('<b>Attributes:</b> the particular <b>properties</b> that describe the entity.', 'الـ <b>attributes</b>: الصفات اللي <b>بتوصف</b> الـ entity.')}</${Def}>
          <${TB} ltr=${true} cols="1fr 1fr" rows=${[['Employee e1', 'Company c1'], ['Name = John Smith', 'Name = Sunco Oil'], ['Address = 2311 Kirby, Houston, Texas 77001', 'Headquarters = Houston'], ['Age = 55', 'President = John Smith'], ['Home_phone = 713-749-2630', '']]} />
          <${Grow} />
          <${Hand}>${t('Two entities, two different lists of properties.', 'اتنين entities، وكل واحد له صفاته.')}</${Hand}>`, t('Entities and keys', 'الـ entities والـ keys')),

        page(html`
          <${H2}>${t('The type and the set', 'النوع والمجموعة')}</${H2}>
          <${UL} items=${A ? ['الـ <b>entity type</b>: كل الـ entities اللي ليها <b>نفس الـ attributes</b>، زي EMPLOYEE. ده الـ <b>intension</b>، ونادرًا ما بيتغير.', 'الـ <b>entity set</b>: كل الموجودين <b>دلوقتي</b> من النوع ده <bdi dir="ltr">{e1, e2, ...}</bdi>. ده الـ <b>extension</b>، وبيتغير كتير.'] : ['<b>Entity type:</b> entities that have the <b>same attributes</b>, such as EMPLOYEE (Name, Age, Salary). It is the schema, or <b>intension</b>. Changes rarely.', '<b>Entity set:</b> all of them in the database <b>right now</b>, {e1, e2, e3, ...}. The <b>extension</b>. Changes often.']} />
          <${Talk} who="cust">${X('John Smith resigned today. Do we change the diagram?', 'جون سميث استقال النهارده. نغيّر الرسمة؟')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${X('No. The <b>set</b> lost one employee. The <b>type</b> EMPLOYEE is the same. In an ERD you draw types, never John.', 'لأ. الـ <b>set</b> نقص واحد. والـ <b>type</b> زي ما هو. في الـ ERD بنرسم النوع، مش جون نفسه.')}</${Talk}>
          <${Grow} />
          ${S('<b>Value set (domain):</b> the values allowed for an attribute, e.g. Age from 16 to 70. Value sets are <b>not displayed</b> in ER diagrams.', 'الـ <b>value set</b> أو الـ domain: القيم المسموحة، زي السن من <bdi dir="ltr">16</bdi> لـ <bdi dir="ltr">70</bdi>. ودي <b>مش بتترسم</b> في الـ ERD.')}`),

        page(html`
          <${H1}>${t('Keys: one is enough, two is fine', 'الـ keys: واحد كفاية، واتنين عادي')}</${H1}>
          <${Def}>${X('<b>Key attribute:</b> its values are <b>distinct for each entity</b> in the set. This must hold for <b>every</b> entity set, not only for today\'s data. Underline the name.', 'الـ <b>key attribute</b>: قيمته <b>مختلفة لكل entity</b>. ولازم يفضل كده <b>دايمًا</b>، مش في داتا النهارده بس. وبنحط خط تحت اسمه.')}</${Def}>
          <${UL} items=${A ? ['<b>مفتاحين منفصلين:</b> القسم له Name مميز و Number مميز. حط خط تحت <b>كل واحد لوحده</b>.', '<b>مفتاح composite:</b> أجزاء مميزة مع بعض بس. العربية مفتاحها Registration من State و Number، وليها كمان Vehicle_id. ولازم يبقى <b>minimal</b>: مفيش جزء زيادة.'] : ['<b>Two separate keys:</b> DEPARTMENT has a unique Name and a unique Number. Underline <b>each one</b>.', '<b>Composite key:</b> unique only together. CAR has the key Registration (State, Number), and a second key Vehicle_id. It must be <b>minimal</b>: no superfluous attribute.']} />
          <${Box} kind="watch">${S('The book: "there is no concept of primary key in the ER model that we present here". It is <b>chosen during mapping</b>. One exam statement (soon) uses the words loosely.', 'الكتاب بيقول إن الـ ER model مفيهوش فكرة الـ primary key، وإنك <b>بتختاره وقت التحويل</b> لجداول. وفيه جملة امتحان جاية مستخدمة الكلمة بمعنى أوسع.')}</${Box}>`),

        page(html`
          <${H1}>${t('The picture has a name', 'الرسمة ليها اسم')}</${H1}>
          <${Def}>${X('<b>ERD (Lab 1):</b> a graphical representation that depicts <b>relationships among people, objects, places, concepts or events</b> within an information technology (IT) system.', 'الـ <b>ERD</b> من السكشن: رسم بيوضح <b>العلاقات بين ناس وأشياء وأماكن ومفاهيم وأحداث</b> جوه نظام IT.')}</${Def}>
          ${S('<b>Why it matters:</b> a <b>visual starting point</b> for database design. It also helps determine information system requirements throughout the organization.', '<b>أهميته:</b> <b>نقطة بداية مرئية</b> لتصميم الـ database، وبيساعد كمان نحدد متطلبات النظام في المؤسسة كلها.')}
          ${S('<b>Three components:</b> entities, relationships, attributes.', '<b>مكوناته تلاتة:</b> entities وعلاقات و attributes.')}
          <${Two} a=${[t('Double = special', 'المزدوج له معنى'), t('Rectangle: weak entity. Diamond: identifying. Oval: multivalued. Line: total.', 'المستطيل weak، والمعين identifying، والبيضاوي multivalued، والخط total.')]} b=${[t('Dashed = two uses', 'المتقطع نوعين'), t('Dashed <b>oval</b>: derived. Dashed <b>underline</b>: partial key.', 'بيضاوي متقطع: derived. وخط متقطع <b>تحت الاسم</b>: partial key.')]} />
          <${Grow} />
          <${Hand}>${t('Other notations exist. In the exam use the one of the slides.', 'فيه طرق رسم تانية كتير. في الامتحان استخدم رموز السلايدات.')}</${Hand}>`, t('Symbols', 'الرموز')),

        fig('db-symbols', 'All the symbols: tap each one', 'الرموز كلها: دوس على كل واحد'),

        page(html`
          <${Box} kind="pencil" title=${t('Which shape?', 'أنهي شكل؟')}></${Box}>
          <${Match} id="m1" left=${[L('Weak entity'), L('Derived attribute'), L('Multivalued attribute'), L('Identifying relationship'), L('Total participation'), L('Partial key')]} right=${A ? ['خط مزدوج', 'بيضاوي متقطع', 'خط متقطع تحت الاسم', 'مستطيل مزدوج', 'معين مزدوج', 'بيضاوي مزدوج'] : ['Double line', 'Dashed oval', 'Dashed underline', 'Double rectangle', 'Double diamond', 'Double oval']} answer=${[3, 1, 5, 4, 0, 2]} />`),

        page(html`<${Box} kind="exam" title=${PQ}>${pq('p-phase', /ER diagram is the result of/)}<${Gap} h=${10} />${pq('p-dbl', /a double rectangle represents/)}</${Box}>`),

        page(html`
          <${H1}>${t('Attributes come in kinds', 'الـ attributes أنواع')}</${H1}>
          <${TB} cols="92px 1fr" rows=${A ? [['النوع', 'معناه ومثاله'], ['<bdi dir="ltr">Simple</bdi>', 'مبيتقسمش، واسمه كمان atomic. زي Sex و Salary.'], ['<bdi dir="ltr">Composite</bdi>', 'بيتقسم لأجزاء ليها معنى. الاسم: Fname و Minit و Lname.'], ['<bdi dir="ltr">Single-valued</bdi>', 'قيمة واحدة لكل entity. زي السن.'], ['<bdi dir="ltr">Multivalued</bdi>', 'كذا قيمة لنفس الـ entity: ألوان العربية، أماكن القسم.'], ['<bdi dir="ltr">Derived</bdi>', 'بيتحسب من غيره: السن من تاريخ الميلاد، وعدد الموظفين بالعدّ. والأصل اسمه <b>stored</b>.'], ['<bdi dir="ltr">Key</bdi>', 'مميز لكل واحد: Ssn و Roll_no.']] : [['Kind', 'Meaning and example'], ['Simple', 'Cannot be divided (atomic): Sex, Salary.'], ['Composite', 'Divided into parts with their own meaning. Name: Fname, Minit, Lname.'], ['Single-valued', 'One value for an entity: Age.'], ['Multivalued', 'A set of values for the same entity: Colors of a car, Locations of a department.'], ['Derived', 'Calculated: Age from Birth_date, Number_of_employees by counting. The source is <b>stored</b>.'], ['Key', 'Different for every entity: Ssn, Roll_no.']]} />
          <${UL} items=${A ? ['الـ composite ممكن يبقى <b>تقسيم جوه تقسيم</b>: العنوان فيه الشارع، والشارع فيه رقم واسم وشقة.', 'الـ multivalued ممكن يبقى له حد أقل وأكبر: من لون لتلات ألوان.'] : ['Composite parts can form a <b>hierarchy</b>: Address has Street_address, which has Number, Street, Apartment_number.', 'Multivalued may have bounds: one to three colors.']} />
          <${Grow} />
          <${Hand}>${t('Lab 1 asks for these six by name.', 'السكشن طالب الستة دول بالاسم.')}</${Hand}>`, t('Kinds of attributes', 'أنواع الـ attributes')),

        page(html`
          <${H2}>${t('Lab 1: one STUDENT, all six', 'من السكشن: طالب واحد فيه الستة')}</${H2}>
          <div className="hf-in" style=${{ height: '196px', overflow: 'hidden' }}><${kit.FigBlock} name="db-erd-student" ar=${A} nosave=${true} /></div>
          <${UL} items=${A ? ['الـ <b>Roll_no</b> هو الـ key: تحته خط.', 'الـ <b>Name</b> والـ <b>Address</b> composite: طالع منهم بيضاويات. (الأجزاء اللي راسمينها من عندنا.)', 'الـ <b>Mob_no</b> والـ <b>Email_id</b> multivalued: بيضاوي مزدوج.', 'الـ <b>Age</b> derived من <b>DOB</b>: بيضاوي متقطع. والـ DOB نفسه stored.'] : ['<b>Roll_no</b> is the key: underlined.', '<b>Name</b> and <b>Address</b> are composite: smaller ovals attached. (The parts drawn here are ours.)', '<b>Mob_no</b> and <b>Email_id</b> are multivalued: double ovals.', '<b>Age</b> is derived from <b>DOB</b>: dashed oval. DOB itself is stored.']} />
          <${Grow} />
          ${S('If users only need the attribute <b>as a whole</b>, keep it simple. In a story divide it only when the parts are written.', 'لو محدش محتاج الأجزاء سيبه simple. وفي القصة قسّم بس لما الأجزاء تبقى مكتوبة.')}`),

        page(html`
          <${Box} kind="watch">${S('<b>One</b> address with street, city and state = <b>composite</b>. <b>Several</b> phones of the same kind = <b>multivalued</b>. Several locations, each with a city and a street = <b>both</b>.', 'عنوان <b>واحد</b> فيه شارع ومدينة يبقى <b>composite</b>. و <b>كذا</b> تليفون يبقى <b>multivalued</b>. وكذا مكان وكل مكان له مدينة وشارع يبقى <b>الاتنين</b>.')}</${Box}>
          <${H2}>${t('Composite, multivalued or derived?', 'أنهي نوع؟')}</${H2}>
          <${Sort} id="s1" bins=${[['C', 'Composite'], ['M', 'Multivalued'], ['D', 'Derived']]} items=${A ? [['الاسم الأول والأخير', 0], ['القسم له كذا مكان', 1], ['احسب عدد الموظفين', 2], ['السن من تاريخ الميلاد', 2], ['العنوان: مدينة وولاية وكود', 0]] : [['First name and last name', 0], ['A department has several locations', 1], ['Calculate the number of employees', 2], ['Age, from the birth date', 2], ['Location: address, city, state, postcode', 0]]} />`),

        page(html`
          <${H2}>${t('Nested: complex attributes', 'جوه بعض: الـ complex attributes')}</${H2}>
          ${S('Composite and multivalued inside each other. <b>( )</b> for composite parts, <b>{ }</b> for multivalued. A person with several residences, each with an address and several phones:', 'لما الـ composite والـ multivalued يبقوا جوه بعض. الأقواس العادية <bdi dir="ltr">( )</bdi> للـ composite، والأقواس <bdi dir="ltr">{ }</bdi> للـ multivalued. شخص له كذا سكن، وكل سكن له عنوان وكذا تليفون:')}
          <${Code} lines=${['{Address_phone(', '  {Phone(Area_code, Phone_number)},', '  Address(Street_address(Number,', '    Street, Apartment_number),', '    City, State, Zip) )}']} />
          <${H2}>${t('NULL: nothing to write', 'الـ NULL: مفيش حاجة تتكتب')}</${H2}>
          <${UL} items=${A ? ['<b>القيمة ملهاش معنى هنا</b> (not applicable): رقم الشقة لبيت مستقل.', '<b>القيمة مش معروفة</b> (unknown)، ودي حالتين: موجودة بس <b>ناقصة</b> زي الطول، أو <b>مش عارفين أصلًا</b> هي موجودة زي تليفون البيت.'] : ['<b>Not applicable:</b> Apartment_number of a single-family home.', '<b>Unknown</b>, in two cases: it exists but is <b>missing</b> (Height), or it is <b>not known whether it exists</b> (Home_phone).']} />
          <${Grow} />
          <${Hand}>${t('No flat, or I forgot to ask? In the table both look the same.', 'معندوش شقة ولا نسيت أسأل؟ في الجدول شكلهم واحد.')}</${Hand}>`),

        page(html`<${Box} kind="brain">${S('Your phone number and your birth city: which one needs a double oval? Why?', 'رقم موبايلك ومدينة ميلادك: أنهي فيهم محتاج بيضاوي مزدوج؟ وليه؟')}</${Box}>
          <${Box} kind="exam">${mq('q-comp', /What are composite attributes/)}</${Box}>`),
        page(html`<${Box} kind="exam">${mq('q-pk', /We can specify primary key/)}<${Gap} h=${12} />${mq('q-der', /Derived attributes can be directly/)}</${Box}>`),

        page(html`
          <${H1}>${t('Relationships', 'العلاقات')}</${H1}>
          <${Def}>${X('A <b>relationship</b> exists when an attribute of one entity type <b>refers to another entity type</b>. A <b>relationship type</b> defines a set of associations; that set is the <b>relationship set</b>.', 'الـ <b>relationship</b> بتظهر لما attribute عند entity <b>يشاور على entity تاني</b>. والـ <b>relationship type</b> بيعرّف مجموعة ارتباطات، والمجموعة دي هي الـ <b>relationship set</b>.')}</${Def}>
          <${Inst} />
          ${S('Each <b>relationship instance</b> joins one entity from each side: seven instances here. e1, e3, e6 work for d1.', 'كل <b>relationship instance</b> بيربط واحد من كل ناحية، وهنا سبعة. الموظفين <bdi dir="ltr">e1, e3, e6</bdi> شغالين في <bdi dir="ltr">d1</bdi>.')}
          <${Grow} />
          <${Hand}>${t('You can think of it as an attribute (Department inside EMPLOYEE). Draw a diamond anyway. Later this idea becomes the foreign key.', 'ممكن تتخيلها attribute عند الموظف. بس ارسمها معين، وبعدين هتبقى foreign key.')}</${Hand}>`, t('Relationships', 'العلاقات')),

        page(html`
          <${H2}>${t('Degree: how many entity types?', 'الـ degree: كام entity type مشترك؟')}</${H2}>
          ${S('Two = <b>binary</b> (most common). Three = <b>ternary</b>: supplier, part, project.', 'اتنين يبقى <b>binary</b> وده الأشهر. وتلاتة <b>ternary</b>: مورد وقطعة ومشروع.')}
          <${Mini} name="tern" h=${138} />
          <${H2}>${t('Recursive: the same type twice', 'الـ recursive: نفس النوع مرتين')}</${H2}>
          <${Mini} name="rec" h=${138} />
          ${S('<b>Role names</b>: <b>must</b> be written in a recursive relationship. Its degree is still two. ‡', 'الـ <b>role name</b> في الـ recursive <b>لازم</b> يتكتب. ودرجتها برضه اتنين. ‡')}
          ${S('On the slide e5 supervises e1 and e4; e1 supervises e2, e3; e4 supervises e6, e7.', 'في السلايد: <bdi dir="ltr">e5</bdi> مشرف على <bdi dir="ltr">e1, e4</bdi>، وكل واحد منهم مشرف على اتنين.')}`),

        page(html`
          <${H1}>${t('Cardinality: two questions', 'الـ cardinality: سؤالين بس')}</${H1}>
          <${Def}>${X('<b>Cardinality ratio</b> (binary): the <b>maximum</b> number of relationship instances an entity can participate in. 1:1, 1:N, N:1, M:N. N = no maximum.', 'الـ <b>cardinality ratio</b>: <b>أقصى عدد</b> مرات يشترك فيها الـ entity في العلاقة. الأنواع <bdi dir="ltr">1:1, 1:N, N:1, M:N</bdi>. وحرف N يعني مفيش حد أقصى.')}</${Def}>
          <${OL} items=${A ? ['<b>واحد</b> من A مع كام من B بالكتير؟ اكتب الإجابة <b>جنب B</b>.', '<b>واحد</b> من B مع كام من A بالكتير؟ اكتبها <b>جنب A</b>.'] : ['ONE A is related to at most how many B? Write it <b>beside B</b>.', 'ONE B is related to at most how many A? Write it <b>beside A</b>.']} />
          <${Mini} name="n1" h=${108} />
          ${S('One employee: <b>one</b> department, so 1 beside DEPARTMENT. One department: <b>many</b> employees, so N beside EMPLOYEE.', 'الموظف الواحد له قسم <b>واحد</b>: الـ <bdi dir="ltr">1</bdi> جنب القسم. والقسم الواحد فيه <b>كتير</b>: الـ N جنب الموظف.')}
          <${Grow} />
          <${Hand}>${t('The answer goes to the OTHER side. Swapped numbers: the most common mistake!', 'الإجابة بتتكتب في الناحية التانية. وعكس الأرقام أشهر غلطة!')}</${Hand}>`, t('Cardinality', 'الـ cardinality')),

        fig('db-pairs', 'Join the rows and try to break the rule', 'وصّل الصفوف وحاول تكسر القاعدة'),

        page(html`
          <${H2}>${t('Pairs you should know', 'أمثلة لازم تعرفها')}</${H2}>
          <${TB} cols="50px 1fr" rows=${A ? [['النوع', 'أمثلة المحاضرة والسكشن'], [L('1:1'), 'الموظف يدير قسم والقسم له مدير؛ الشخص والباسبور؛ الدولة وعاصمتها'], [L('1:N'), 'القسم وموظفينه؛ البايع وعملاؤه'], [L('M:N'), 'الموظفين والمشاريع؛ الطلبة والدكاترة']] : [['Ratio', 'Examples of the lecture and Lab 1'], ['1:1', 'manager and department; person and passport; country and capital'], ['1:N', 'department and employees; salesman and customers'], ['M:N', 'employees and projects; students and doctors']]} />
          <${UL} items=${A ? ['الحروف: السلايد كاتب <bdi dir="ltr">M:N</bdi> و <bdi dir="ltr">M:M</bdi> والسكشن <bdi dir="ltr">N:N</bdi>، وكلهم <b>كتير مع كتير</b>.', 'سؤال السكشن: ليه الأجر في جدول لوحده وهو <bdi dir="ltr">1:1</bdi> مع الموظف؟ عشان بيانات <b>حساسة</b>، ونقدر نقفله على ناس معينة.', 'السكشن كاتب إن الشخص والاسم <bdi dir="ltr">1:1</bdi>، بس اتنين ممكن يبقى لهم نفس الاسم. ‡'] : ['Letters: M:N, M:M, or N:N in Lab 1. All mean <b>many to many</b>.', 'Lab 1: Employee (EmployeeId, FirstName, LastName, PayId) is 1:1 with Pay (PayId, HourlyRate). Why two tables? The rate is <b>sensitive</b>: only certain users see it.', 'Lab 1 calls person and name 1:1, but two people can share a name. ‡']} />
          <${Grow} />
          <${Hand}>${t('For 1:N the book writes N, the model answers often M.', 'في الكتاب بيكتبوا N، والإجابات النموذجية كتير بتكتب M.')}</${Hand}>`),

        page(html`
          <${Box} kind="exam">${mq('q-mn', /^Many-to-many \(N:M\) relationship/)}</${Box}>
          <${Box} kind="exam" title=${PQ}>${pq('p-prof', /Each project is managed by one professor/)}</${Box}>`),

        page(html`
          <${H1}>${t('Participation: must everyone come?', 'الـ participation: لازم الكل ييجي؟')}</${H1}>
          <${Def}>${X('<b>Participation constraint:</b> does the <b>existence</b> of an entity depend on its being related to another one? It is the <b>minimum</b> number of instances (minimum cardinality constraint).', 'الـ <b>participation constraint</b>: هل <b>وجود</b> الـ entity معتمد على إنه يبقى مرتبط بواحد تاني؟ يعني <b>أقل عدد</b>، واسمه كمان minimum cardinality constraint.')}</${Def}>
          <${Two} a=${[L('Total ═'), t('<b>Every</b> entity takes part: existence dependency. Every employee works for a department.', '<b>كل</b> واحد لازم يشترك، واسمها existence dependency. كل موظف في قسم.')]} b=${[L('Partial ─'), t('Only <b>some</b> take part. Not every employee manages a department.', '<b>بعضهم</b> بس. مش كل موظف بيدير قسم.')]} />
          ${S('<b>Structural constraints</b> = cardinality ratio + participation, together.', 'الـ <b>structural constraints</b> يعني الـ cardinality ratio مع الـ participation.')}
          <${Grow} />
          <${Talk} who="dev" flip=${true}>${X('So WORKS_FOR is double beside EMPLOYEE, and MANAGES is single.', 'يبقى خط WORKS_FOR مزدوج جنب الموظف، وخط MANAGES مفرد.')}</${Talk}>`, t('Participation', 'الـ participation')),

        fig('db-sentence', 'Change the words, watch the line', 'غيّر الكلام وشوف الخط'),

        page(html`
          <${H2}>${t('Four phrases, four drawings', 'أربع جمل وأربع رسمات')}</${H2}>
          ${S('For the sentence "Each A is related to ... B":', 'لو الجملة بتبدأ بـ Each A وبتتكلم عن B:')}
          <${TB} ltr=${true} cols="1.3fr .8fr 1fr" rows=${[['The words', 'Beside B', 'Line beside A'], ['exactly one', '1', 'double (total)'], ['at most one', '1', 'single (partial)'], ['one or more, at least one', 'N', 'double (total)'], ['zero or more, any number', 'N', 'single (partial)']]} />
          <${Box} kind="watch">${S('"Each ACCOUNT is related to exactly one BRANCH": the <b>1</b> goes beside BRANCH, the <b>double line</b> beside ACCOUNT. Opposite sides!', 'لو كل حساب تبع فرع واحد بالظبط: الـ <bdi dir="ltr">1</bdi> جنب <b>الفرع</b>، والخط المزدوج جنب <b>الحساب</b>. ناحيتين مختلفتين!')}<${Mini} name="acct" h=${54} /></${Box}>`),

        page(html`
          <${H2}>${t('Another way to write it: (min, max)', 'طريقة تانية للكتابة')}</${H2}>
          <${Mini} name="minmax" h=${54} />
          ${S('Here a pair describes <b>its own</b> entity: each ACCOUNT takes part once, a BRANCH zero or more times. min 0 = partial, min 1 or more = total.', 'في <bdi dir="ltr">(min, max)</bdi> كل زوج بيوصف الـ entity <b>اللي جنبه</b>: الحساب مرة واحدة، والفرع من صفر لكتير. أول رقم صفر يعني partial، وواحد أو أكتر يعني total.')}
          <${Grow} />
          <${Box} kind="relax">${S('<b>The story is silent?</b> The book: ask the users. In the exam choose what is reasonable and <b>write your assumption</b> beside the diagram.', '<b>القصة ساكتة؟</b> الكتاب بيقول اسأل المستخدمين. وفي الامتحان خد افتراض منطقي و <b>اكتبه</b> جنب الرسمة.')}</${Box}>
          <${Talk} who="dev">${X('My line: "I assume that every course has at least one trainee."', 'هكتب مثلًا: بفترض إن كل كورس فيه متدرب واحد على الأقل.')}</${Talk}>`),

        page(html`
          <${H1}>${t('Weak entities', 'الـ weak entities')}</${H1}>
          <${Def}>${X('<b>Weak entity type:</b> it has <b>no key attribute of its own</b>. It is identified by its <b>owner</b> (identifying) entity type. A type with a key is <b>strong</b>.', 'الـ <b>weak entity type</b>: <b>ملوش key خاص بيه</b>، وبنعرفه عن طريق الـ <b>owner</b> بتاعه. واللي عنده key اسمه <b>strong</b>.')}</${Def}>
          <${Mini} name="weak" h=${176} />
          <${UL} items=${A ? ['العلاقة اسمها <b>identifying relationship</b>: معين مزدوج. وناحية الـ weak دايمًا <b>total</b>.', 'الـ <b>partial key</b> بيميز اللي تبع <b>نفس الـ owner</b> بس: خط متقطع. والـ key الكامل هو مفتاح الـ owner مع الـ partial key.'] : ['It is joined by the <b>identifying relationship</b>, a double diamond. The weak side is always <b>total</b>.', '<b>Partial key:</b> tells apart the weak entities of the <b>same owner</b>. Full key = owner key + partial key.']} />`, t('Weak entities', 'الـ weak entities')),

        fig('db-weak', 'Lab 1: PAYMENT of a LOAN', 'من السكشن: دفعات القرض'),

        page(html`
          <${H2}>${t('Strong or weak? (Lab 1)', 'الفرق بين strong و weak من السكشن')}</${H2}>
          <${TB} ltr=${true} cols="1fr 1fr" rows=${[['Strong entity', 'Weak entity'], ['Always has its own primary key', 'Cannot be uniquely identified using its own attributes'], ['The primary key is an attribute within the entity', 'Primary key = partial key + primary key of the strong entity'], ['Existence independent of any other entity', 'Existence dependent on the strong entity'], ['Single rectangle', 'Double rectangle']]} />
          <${Box} kind="watch">${S('<b>Total does not mean weak.</b> A DRIVER_LICENSE cannot exist without a PERSON, but it has its own License_number. It is strong.', '<b>مش كل total يبقى weak.</b> رخصة السواقة لازم ليها شخص، بس عندها License_number خاص بيها، فهي strong.')}</${Box}>
          ${S('<b>Words that give it away:</b> "unique among the ... of the same ...", "leg 1, leg 2 of the flight", "dependents of each employee".', '<b>كلمات بتكشفه:</b> مميز بين حاجات نفس الـ owner، أو أجزاء مترقمة جوه حاجة، أو dependents لكل موظف.')}`),

        page(html`
          <${Fireside} sub=${t('Tonight: Strong Entity and Weak Entity (our scene)', 'الليلة: الـ Strong والـ Weak (مشهد من عندنا)')} />
          <${Chat} names=${['LOAN', 'PAYMENT']} lines=${A ? [[0, 'أنا رقمي L-10 ومفيش غيري. إنت رقمك كام؟'], [1, 'أنا رقم واحد.'], [0, 'ما فيه رقم واحد في كل قرض!'], [1, 'عارف. عشان كده بقول اسم العيلة معايا: القرض L-10 والدفعة واحد.'], [0, 'ولو أنا اتلغيت؟'], [1, 'أختفي معاك. عشان كده خطي مزدوج، ومستطيلي مزدوج.']] : [[0, 'I am L-10. There is only one of me. What is your number?'], [1, 'I am number 1.'], [0, 'Every loan has a number 1!'], [1, 'I know. So I always say my family name too: loan L-10, payment 1.'], [0, 'And if I am cancelled?'], [1, 'I disappear with you. That is why my line is double, and my rectangle.']]} />
          <${Grow} />
          ${S('An owner may itself be weak. And a small weak entity with no other relationships can also be written as a complex attribute.', 'والـ owner نفسه ممكن يبقى weak. والـ weak entity الصغير اللي ملوش علاقات تانية ممكن يتكتب complex attribute.')}`),

        page(html`
          <${H1}>${t('Diamonds can carry ovals', 'المعين كمان له بيضاويات')}</${H1}>
          <${Mini} name="mn" h=${102} />
          <${TB} cols="50px 1fr" rows=${A ? [['النوع', 'الـ attribute يروح فين؟'], [L('1:1'), 'ينفع يتنقل لأي ناحية. الـ Start_date للقسم أو للموظف.'], [L('1:N'), 'لناحية الـ <b>N</b> بس. تاريخ بداية الموظف في قسمه يروح للموظف.'], [L('M:N'), '<b>لازم يفضل على العلاقة</b> (السلايد مسميها bridge). زي Hours.']] : [['Ratio', 'Where can the attribute live?'], ['1:1', 'It can move to either entity type: Start_date to DEPARTMENT or EMPLOYEE.'], ['1:N', 'Only to the <b>N side</b>: the date an employee started in his department goes to EMPLOYEE.'], ['M:N', '<b>Must stay on the relationship</b> (the slide says: the bridge). Hours.']]} />
          ${S('<b>Test:</b> "How many hours?" You must ask "on which project?". So Hours belongs to the pair.', '<b>اختبار:</b> كام ساعة؟ لازم تسأل "في أنهي مشروع؟". يبقى الساعات تبع الاتنين مع بعض.')}
          <${Grow} />
          ${S('<b>Good names:</b> choose names that convey the meaning. <b>Nouns</b> for entity types, <b>verbs</b> for relationships, readable from left to right and from top to bottom.', '<b>أسماء كويسة:</b> الاسم يوضح المعنى. <b>الأسماء</b> للـ entities و <b>الأفعال</b> للعلاقات، والرسمة تتقري من الشمال لليمين ومن فوق لتحت.')}`, t('Relationship attributes', 'صفات العلاقات')),

        page(html`
          <${Box} kind="pencil" title=${t('Entity or diamond?', 'على الـ entity ولا على المعين؟')}>${S('Where does the oval hang? E = on an entity, R = on the relationship.', 'البيضاوي يتعلق فين؟ E على entity، و R على العلاقة.')}</${Box}>
          <${Sort} id="s2" bins=${[['E', 'Entity'], ['R', 'Relationship']]} items=${A ? [['درجة الطالب في الكورس', 1], ['سعر القطعة', 0], ['الكمية المطلوبة من القطعة في الأوردر', 1], ['الكمية الموجودة في المخزن', 0], ['نسبة ملكية المالك في العقار', 1], ['ساعات الموظف على المشروع', 1]] : [['Grade of a trainee in a course', 1], ['Price of a part', 0], ['Quantity of a part in an order', 1], ['Quantity of a part in stock', 0], ['Percent of a property that an owner owns', 1], ['Hours of an employee on a project', 1]]} />
          <${Grow} />
          <${Hand}>${t('Two different quantities! Mail order asks exactly that.', 'خد بالك: كميتين مختلفتين! قصة الـ mail order فيها ده.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Method 1: story to diagram', 'الطريقة الأولى: من القصة للرسمة')}</${H1}>
          <${OL} items=${A ? [
            '<b>الـ entities:</b> اسم له <b>قايمة صفات</b>. الاسم اللي ملوش صفات يبقى attribute.',
            '<b>الـ key:</b> كلمة unique أو identified by أو number أو code أو ID. لو اتنين، خط تحت الاتنين.',
            '<b>نوع الصفة:</b> كلمة several بيضاوي مزدوج، والأجزاء composite، وكلمة calculate متقطع.',
            '<b>الـ weak:</b> رقمه مميز جوه الـ owner بس؟',
            '<b>العلاقات:</b> كل فعل بيربط اتنين يبقى معين. فعلين بين نفس الاتنين يبقى <b>معينين</b>. نفس الـ entity مرتين؟ اكتب الأدوار.',
            '<b>الـ cardinality:</b> السؤالين بتوع الواحد.',
            '<b>الـ participation:</b> هل لازم كل واحد يشترك؟ لو آه، خط مزدوج.',
            '<b>صفات العلاقات والمراجعة:</b> الساعات والدرجة والكمية على المعين. وبعدها اقرا القصة تاني.'
          ] : [
            '<b>Entities:</b> nouns with their <b>own list of properties</b>. A noun with nothing to describe it is an attribute.',
            '<b>Key:</b> "unique", "identified by", number, code, ID, SSN. Two unique ones? Underline both.',
            '<b>Kind:</b> "several" = double oval; written parts = composite; "calculate" = dashed.',
            '<b>Weak:</b> is its number unique only inside its owner?',
            '<b>Relationships:</b> every verb that joins two entities. Two verbs = <b>two diamonds</b>. Same entity twice = write roles.',
            '<b>Cardinality:</b> ask the two "ONE of A" questions.',
            '<b>Participation:</b> must every one take part? Yes = double line.',
            '<b>Relationship attributes, then check:</b> Hours, Grade, Quantity on the diamond. Read the story again.'
          ]} />
          <${Grow} />
          <${Hand}>${t('Never draw a foreign key as an oval!', 'أوعى ترسم foreign key كبيضاوي!')}</${Hand}>`, t('Method 1', 'الطريقة الأولى')),

        fig('db-story-b', 'A new story (ours), sentence by sentence', 'قصة جديدة من عندنا، جملة جملة'),
        fig('db-q-train', 'The training centre, complete', 'مركز التدريب كامل'),
        fig('db-mistake', 'Six drawings, six mistakes', 'ست رسمات وست غلطات'),

        page(html`
          <${H1}>${t('Method 2: diagram to tables', 'الطريقة التانية: من الرسمة للجداول')}</${H1}>
          ${S('<b>What to draw:</b> each table is a row of boxes with its name. <b>Underline the primary key.</b> Draw an <b>arrow from every foreign key</b> to the primary key it references.', '<b>المطلوب:</b> كل جدول صف خانات فوقه اسمه. <b>خط تحت الـ primary key</b>. و <b>سهم من كل foreign key</b> للـ primary key اللي بيشاور عليه.')}
          <${Box} kind="brain">${S('A department has 200 employees. Can you write 200 employee numbers in one box of the department row? And how many departments does one employee have?', 'القسم فيه <bdi dir="ltr">200</bdi> موظف. ينفع تكتب <bdi dir="ltr">200</bdi> رقم في خانة واحدة عند القسم؟ طب الموظف له كام قسم؟')}</${Box}>
          <${UL} items=${A ? ['<b>علاقة <bdi dir="ltr">1:N</bdi>:</b> الـ foreign key يروح <b>ناحية الـ N</b>. خانة واحدة Dno عند الموظف تكفي.', '<b>علاقة <bdi dir="ltr">1:1</bdi>:</b> ناحية الـ <b>total</b>. الـ Mgr_ssn عند القسم، لأن عند الموظف هيبقى NULL لأغلب الناس. والـ Start_date معاه.', '<b>علاقة <bdi dir="ltr">M:N</bdi>:</b> <b>جدول جديد</b>، والمفتاحين مع بعض primary key.'] : ['<b>1:N:</b> the foreign key goes to the <b>N side</b>. One box, Dno, is enough in the employee\'s row.', '<b>1:1:</b> the side with <b>total</b> participation. Mgr_ssn is in DEPARTMENT; in EMPLOYEE it would be NULL for nearly everyone. Start_date goes with it.', '<b>M:N:</b> a <b>new table</b>. Both keys together are its primary key.']} />`, t('Method 2', 'الطريقة التانية')),

        fig('db-map', 'Ten rules, one at a time', 'عشر قواعد واحدة واحدة'),

        page(html`
          <${H2}>${t('The rules: entities and attributes', 'القواعد: الـ entities والـ attributes')}</${H2}>
          <${TB} ltr=${true} cols="108px 1fr" rows=${[['In the ERD', 'In the schema (COMPANY example)'], ['Strong entity', 'A table; its key is the primary key (PROJECT)'], ['Composite', 'Only its simple parts (Fname, Minit, Lname)'], ['Derived', 'No column (Number_of_employees)'], ['Multivalued', 'A table: owner key + value, both the key (DEPT_LOCATIONS)'], ['Weak entity', 'A table: owner key + partial key (DEPENDENT)']]} />`),
        page(html`
          <${H2}>${t('The rules: relationships', 'القواعد: العلاقات')}</${H2}>
          <${TB} ltr=${true} cols="108px 1fr" rows=${[['In the ERD', 'In the schema (COMPANY example)'], ['1:N', 'Foreign key on the N side (Dno in EMPLOYEE)'], ['1:1', 'Foreign key on the total side, with the attributes (Mgr_ssn, Mgr_start_date)'], ['M:N', 'A table: both keys + the attributes (WORKS_ON)'], ['Recursive 1:N', 'Foreign key to the same table (Super_ssn)'], ['Ternary', 'A table with the three keys (SUPPLY)']]} />
          <${Grow} />
          ${S('Ternary with a 1 side: that key is a foreign key <b>outside</b> the primary key. ‡', 'في الـ ternary لو ناحية منهم <bdi dir="ltr">1</bdi>، مفتاحها يبقى foreign key <b>بره</b> الـ primary key. ‡')}`),

        page(html`
          <${Box} kind="watch">${S('Mistakes in the solved papers:', 'غلطات ظهرت في الامتحانات المحلولة:')}
          <${UL} items=${A ? ['خط تحت <b>عمود واحد بس</b> في جدول الـ multivalued أو الـ <bdi dir="ltr">M:N</bdi>.', '<b>نسيان الـ foreign key</b> بتاع <bdi dir="ltr">1:N</bdi>، فالعلاقة تضيع.', '<b>جدول زيادة</b> لعلاقة <bdi dir="ltr">1:N</bdi> وهي محتاجة عمود بس.', 'تخزين <b>derived attribute</b>.', 'أخد <b>نص المفتاح</b>: لو المفتاح عمودين خد العمودين. الحساب محتاج Bank_Code و Branch_No.'] : ['Underlining <b>only one column</b> in a multivalued or M:N table.', '<b>Forgetting the foreign key</b> of a 1:N: the relationship is lost.', 'Making <b>a table for a 1:N</b> that needs only a column.', 'Storing a <b>derived attribute</b>.', 'Taking <b>half a key</b>. If the key has two columns take both: ACCOUNT needs (Bank_Code, Branch_No).']} /></${Box}>
          <${Def}>${X('<b>Count check:</b> tables = entity types (strong and weak) + multivalued attributes + M:N + ternary.', '<b>راجع بالعدد:</b> الجداول تساوي الـ entity types (الـ strong والـ weak) زائد الـ multivalued زائد علاقات <bdi dir="ltr">M:N</bdi> زائد الـ ternary.')}</${Def}>
          <${Grow} />
          ${S('Training centre: 4 + 1 + 1 = 6. COMPANY: 4 + 1 + 1 = 6.', 'مركز التدريب <bdi dir="ltr">4 + 1 + 1 = 6</bdi>، والـ COMPANY كمان <bdi dir="ltr">4 + 1 + 1 = 6</bdi>.')}`),

        page(html`<${Box} kind="exam">${mq('q-union', /For a binary many to many relationships/)}</${Box}>`),
        page(html`<${Box} kind="exam" title=${PQ}>${pq('p-man', /^MANAGES is 1:1 between/)}</${Box}>`),

        fig('db-q-library', 'Slide example 1: the Library', 'مثال السلايد الأول: المكتبة', t('Slide examples', 'أمثلة السلايدات')),

        page(html`
          <${H2}>${t('Three SQL commands on the same slides', 'تلات أوامر SQL في نفس السلايدات')}</${H2}>
          <${Code} lines=${['CREATE TABLE Publisher', '( Publisher_ID CHAR(15) NOT NULL,', '  Name  VARCHAR(15) NOT NULL,', '  City  VARCHAR(15) NOT NULL,', '  Phone VARCHAR(15),', '  PRIMARY KEY (Publisher_ID) );', '', 'SELECT Title, Price', 'FROM   Book;', 'INSERT INTO Publisher', "VALUES ('305', 'Pub-Company',", "        'Cairo', '01033344455');"]} />
          ${S('<b>Corrected here ‡:</b> the slide has a column D_ID int where City should be, misses the last bracket, writes Publisher-ID with a hyphen, and uses curly double quotes. Lectures 5 and 6 explain the commands.', '<b>متصلح هنا ‡:</b> السلايد كاتب D_ID int مكان المدينة، وناسي القوس الأخير، وحاطط شرطة في Publisher-ID، وعلامات تنصيص غلط. والشرح في محاضرة <bdi dir="ltr">5</bdi> و <bdi dir="ltr">6</bdi>.')}`),

        page(html`
          <${H1}>${t('Slide example 2: COMPANY', 'مثال السلايد التاني: COMPANY')}</${H1}>
          <div className="hf-in" dir="ltr" style=${{ font: '500 13.2px/1.36 var(--body)', color: 'var(--ink)' }}>
          <p style=${{ margin: '0 0 5px' }}>${T('The company is organized into employees, departments, and projects. Each <b>department</b> has a unique name, a unique number, several locations and a particular employee who manages it (calculate the number of employees in each department). Keep the start date when that employee began managing. A department controls a number of <b>projects</b>, each with a unique name, a unique number, and a single location.')}</p>
          <p style=${{ margin: 0 }}>${T('Store each <b>employee\'s</b> name, Social Security number, address, salary, sex (gender), and birth date. An employee is assigned to one department, but may work on several projects; keep the hours per week on each project and the direct supervisor. Keep the <b>dependents</b> of each employee for insurance: first name, sex, birth date, and relationship to the employee.')}</p></div>
          <${Grow} />
          <${Box} kind="pencil">${S('Underline the nouns, circle the verbs, then turn the page.', 'حط خط تحت الأسماء ودايرة على الأفعال، وبعدين اقلب الصفحة.')}</${Box}>`, t('COMPANY', 'الـ COMPANY')),

        page(html`
          <${H2}>${t('First design: links as attributes', 'أول تصميم: الروابط لسه attributes')}</${H2}>
          <${TB} ltr=${true} cols="104px 1fr" rows=${[['Entity type', 'Attributes (slide 36)'], ['DEPARTMENT', 'Name, Number, Locations, <b>Manager, Manager_start_date</b>'], ['PROJECT', 'Name, Number, Location, <b>Controlling_department</b>'], ['EMPLOYEE', 'Name (Fname, Minit, Lname), Ssn, Sex, Address, Salary, Birth_date, <b>Department, Supervisor, Works_on (Project, Hours)</b>'], ['DEPENDENT', '<b>Employee</b>, Dependent_name, Sex, Birth_date, Relationship']]} />
          ${S('<b>Refining:</b> the bold ones refer to other entity types, so they become <b>six relationships</b> and are <b>removed</b>: least redundancy.', '<b>التحسين:</b> اللي بالخط التقيل بيتحول لـ <b>ست علاقات</b> و <b>بيتشال</b> من مكانه، عشان أقل تكرار.')}
          <${Grow} />
          <${Talk} who="dev">${X('Works_on was multivalued <b>and</b> composite!', 'الـ Works_on كان multivalued <b>وكمان</b> composite!')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Because it was really an M:N relationship in disguise.', 'لأنه في الحقيقة علاقة <bdi dir="ltr">M:N</bdi> متنكرة.')}</${Talk}>`),

        fig('db-ovals', 'The four entity types and their ovals', 'الأربع entities والبيضاويات بتاعتهم'),
        fig('db-company-b', 'The six relationships, one by one', 'العلاقات الستة واحدة واحدة'),
        fig('db-erd-comprel', 'All together (plus the ovals of the last pages)', 'كله مع بعض (ومعاه البيضاويات اللي فاتت)'),

        page(html`
          <${H2}>${t('Six diamonds: why these lines?', 'ست معينات: ليه الخطوط كده؟')}</${H2}>
          <${TB} ltr=${true} cols="134px 1fr" rows=${[['Relationship', 'Ratio and participation'], ['WORKS_FOR', 'DEPARTMENT 1 : N EMPLOYEE. Both total'], ['MANAGES', 'EMPLOYEE 1 (partial) : 1 DEPARTMENT (total). Start_date'], ['CONTROLS', 'DEPARTMENT 1 (partial) : N PROJECT (total)'], ['SUPERVISION', 'supervisor 1 : N supervisee. Both partial'], ['WORKS_ON', 'EMPLOYEE M : N PROJECT. Both total. Hours'], ['DEPENDENTS_OF', 'EMPLOYEE 1 (partial) : N DEPENDENT (total)']]} />
          <${UL} items=${A ? ['مش كل موظف مدير، بس كل قسم لازم له مدير (بعد سؤال المستخدمين).', 'فيه أقسام مالهاش مشاريع.', 'مش كل موظف مشرف، ومش كل موظف له مشرف: الناحيتين partial.'] : ['Not every employee manages, but a department must always have a manager (after asking the users).', 'Some departments control no projects.', 'Not every employee supervises, and not every one has a supervisor: both sides partial.']} />
`),

        fig('db-sch-company', 'The schema: 6 tables, 8 arrows', 'الجداول: 6 جداول و 8 أسهم'),

        page(html`
          <${H2}>${t('The schema in SQL: two of the six', 'الجداول بالـ SQL: اتنين من الستة')}</${H2}>
          <${Code} lines=${['CREATE TABLE DEPARTMENT', '( Dname   VARCHAR(15) NOT NULL,', '  Dnumber INT         NOT NULL,', '  Mgr_ssn CHAR(9)     NOT NULL,', '  Mgr_start_date DATE,', '  PRIMARY KEY (Dnumber),', '  UNIQUE (Dname),', '  FOREIGN KEY (Mgr_ssn)', '    REFERENCES EMPLOYEE(Ssn) );']} />
          <${Code} lines=${['CREATE TABLE WORKS_ON', '( Essn  CHAR(9)      NOT NULL,', '  Pno   INT          NOT NULL,', '  Hours DECIMAL(3,1) NOT NULL,', '  PRIMARY KEY (Essn, Pno),', '  FOREIGN KEY (Essn)', '    REFERENCES EMPLOYEE(Ssn),', '  FOREIGN KEY (Pno)', '    REFERENCES PROJECT(Pnumber) );']} />
          ${S('Every arrow = one FOREIGN KEY. <b>UNIQUE</b> = the second underlined key. All six are in the notes; Lecture 5 explains them.', 'كل سهم بقى FOREIGN KEY. وكلمة <b>UNIQUE</b> هي المفتاح التاني. والستة كاملين في الشرح، ومحاضرة <bdi dir="ltr">5</bdi> بتشرحهم.')}`),

        page(html`
          <${H2}>${t('Where did every diamond go?', 'كل معين راح فين؟')}</${H2}>
          <${TB} ltr=${true} cols="118px 1fr" rows=${[['In the ERD', 'In the schema'], ['WORKS_FOR', 'Dno in EMPLOYEE'], ['SUPERVISION', 'Super_ssn, back to the same table'], ['MANAGES', 'Mgr_ssn, Mgr_start_date in DEPARTMENT'], ['CONTROLS', 'Dnum in PROJECT'], ['WORKS_ON', 'its own table, with Hours'], ['DEPENDENTS_OF', 'Essn inside DEPENDENT']]} />
          ${S('A foreign key may have <b>another name</b> than the key it references (Dno, Dnum, Dnumber). The arrow is what matters. ‡ Some systems refuse to create EMPLOYEE first, because its Dno points to a table that does not exist yet: that foreign key is added later.', 'الـ foreign key ممكن يبقى <b>اسمه مختلف</b> عن الأصل <bdi dir="ltr">(Dno, Dnum, Dnumber)</bdi>. المهم السهم. ‡ وبعض الأنظمة مش هتعمل EMPLOYEE الأول، لأن Dno بيشاور على جدول لسه مش موجود، فبنضيف الـ foreign key ده بعدين.')}
          <${Box} kind="watch">${S('<b>The exam changes the story.</b> Project with several locations: its own locations table. Department with one location: a plain column. Start <b>and end</b> dates: two columns. No dependents: no DEPENDENT table.', '<b>الامتحان بيغيّر القصة.</b> مشروع له كذا مكان: جدول أماكن. قسم له مكان واحد: عمود عادي. تاريخ بداية <b>ونهاية</b>: عمودين. مفيش dependents: مفيش جدول.')}</${Box}>`),

        page(html`
          <${H1}>${t('Now the real stories', 'دلوقتي القصص الحقيقية')}</${H1}>
          ${S('Every page from here is one story: <b>ten</b> from the finals and midterms, then <b>eight</b> pages from the projects sheet. Five of the thirteen papers use the company story, each time changed. (The Library was a midterm story too.)', 'كل صفحة من هنا قصة: <b>عشرة</b> من الفاينال والميدتيرم، وبعدهم <b>تمن</b> قصص من شيت المشاريع. خمسة من التلتاشر امتحان على قصة الشركة، وكل مرة متغيرة. والمكتبة كمان جت في ميدتيرم.')}
          <${OL} items=${A ? ['اقرا الـ <bdi dir="ltr">Story</bdi> و <b>ارسم على ورقة</b>.', 'افتح <bdi dir="ltr">ER diagram</bdi> وقارن: الأرقام والخطوط المزدوجة والخط تحت الـ key.', 'اكتب الجداول بنفسك، وبعدين افتح <bdi dir="ltr">Schema</bdi>.', 'اقرا <bdi dir="ltr">Why</bdi>: أنهي كلمة في القصة عملت أنهي خط.'] : ['Read <b>Story</b> and <b>draw it on paper</b>.', 'Open <b>ER diagram</b> and compare: numbers, double lines, underlines.', 'Write the tables yourself, then open <b>Schema</b>.', 'Read <b>Why</b>: which word of the story made which line.']} />
          <${Box} kind="relax">${S('Your drawing may look different: other places, other verb names. Check the shapes, the numbers and the lines.', 'رسمتك ممكن يبقى شكلها مختلف، بأماكن أو أسماء أفعال تانية. راجع الأشكال والأرقام والخطوط.')}</${Box}>
          <${Grow} />
          <${Hand}>${t('Marks: 12 to 15 for the ERD and 7 to 9 for the schema in a final.', 'الدرجات في الفاينال: من 12 لـ 15 للرسمة، ومن 7 لـ 9 للجداول.')}</${Hand}>`, t('Exam stories', 'قصص الامتحانات')),

        fig('db-q-bank', 'The Bank', 'البنك'),
        fig('db-q-market', 'The Market', 'الماركت'),
        fig('db-q-college', 'The College, with hours', 'الكلية ومعاها الساعات'),
        fig('db-q-compa', 'Company: departments and projects', 'الشركة: أقسام ومشاريع'),
        fig('db-q-compb', 'Company: departments and dependents', 'الشركة: أقسام و dependents'),
        fig('db-q-compf', 'Company in the final', 'الشركة في الفاينال'),
        fig('db-q-collega', 'College: courses, instructors, students', 'الكلية: كورسات ومدرسين وطلبة'),
        fig('db-q-collegd', 'College with many departments', 'كلية فيها أقسام كتير'),
        fig('db-q-emppro', 'Small company: employees and projects', 'شركة صغيرة: موظفين ومشاريع'),
        fig('db-q-empdep', 'Small company: employees and departments', 'شركة صغيرة: موظفين وأقسام'),
        fig('db-q-univ', 'The University', 'الجامعة', t('Projects sheet', 'شيت المشاريع')),
        fig('db-sch-univ', 'The University: the schema', 'جداول الجامعة'),
        fig('db-q-ups', 'UPS shipping', 'شحن UPS'),
        fig('db-q-hospital', 'The Hospital', 'المستشفى'),
        fig('db-q-mail', 'Mail order', 'الطلبات بالبريد'),
        fig('db-q-air1', 'Airline, part 1: a chain of weak entities', 'الطيران، الجزء الأول: سلسلة weak entities'),
        fig('db-q-air2', 'Airline, part 2: airports and airplanes', 'الطيران، الجزء التاني: مطارات وطيارات'),
        fig('db-q-estate', 'Real estate firm', 'شركة العقارات'),
        fig('db-q-grad', 'Graduation projects', 'مشاريع التخرج'),

        fig('db-q-club', 'One more (ours): from diagram to tables', 'واحدة كمان من عندنا: من الرسمة للجداول'),

        page(html`
          <${Dumb} qa=${A ? [
            ['ينفع أكتب N مكان M؟', 'آه. السلايد والسكشن والإجابات النموذجية مختلفين في الحروف، وكلهم معناهم كتير.'],
            ['أرسم البنك أو الشركة نفسها entity؟', 'لو هي النظام كله لأ، زي UPS والماركت. في قصة البنك فيه <b>كذا بنك</b> ولكل واحد كود، فهو entity.'],
            ['علاقة <bdi dir="ltr">1:1</bdi> ينفع أحط الـ foreign key في أي ناحية؟', 'الأحسن ناحية الـ total، عشان ميبقاش NULL عند أغلب الصفوف.'],
            ['نسيت أكتب الأدوار في الـ recursive؟', 'لازم تكتبها، من غيرها محدش عارف مين المشرف ومين اللي تحته.']
          ] : [
            ['May I write N where the slide has M?', 'Yes. The slides, Lab 1 and the model answers differ in the letters. All mean many.'],
            ['Do I draw the company itself as an entity?', 'Not when it is the whole system (UPS, the market). In the Bank story there are <b>many banks</b>, each with a Code, so BANK is an entity.'],
            ['In 1:1, may the foreign key go to either side?', 'Better the total side: on the other side it is NULL in most rows.'],
            ['Can I skip the roles in a recursive relationship?', 'No. Without them nobody knows who supervises whom.']
          ]} />`, t('Questions', 'أسئلة')),

        page(html`
          <${Bullets} items=${A ? [
            'الـ <b>مزدوج</b>: weak و identifying و multivalued و total. والـ <b>متقطع</b>: derived و partial key.', 'الـ cardinality <b>أقصى عدد</b> ويتكتب في الناحية التانية. والـ participation <b>أقل عدد</b> وخطها جنب صاحبها.', 'مميز جوه نفس الـ owner بس يبقى <b>weak</b>، ومفتاحه الاتنين مع بعض.', 'القيمة اللي محتاجة الاتنين مكانها <b>المعين</b>.', 'علاقة <bdi dir="ltr">1:N</bdi> عمود ناحية الـ N، وعلاقة <bdi dir="ltr">1:1</bdi> ناحية الـ total، وعلاقة <bdi dir="ltr">M:N</bdi> جدول.', 'الـ multivalued جدول، والـ derived ولا حاجة، والـ composite أجزاؤه.', 'قصة COMPANY فيها <b><bdi dir="ltr">6</bdi> جداول و <bdi dir="ltr">8</bdi> أسهم</b>.', 'اكتب <b>افتراضاتك</b> جنب الرسمة.'
          ] : [
            '<b>Double:</b> weak, identifying, multivalued, total. <b>Dashed:</b> derived, partial key.', 'Cardinality = <b>maximum</b>, written on the other side. Participation = <b>minimum</b>, its line stays beside its own entity.', 'Unique only inside the same owner = <b>weak</b>. Its key is the owner key + the partial key.', 'A value that needs both entities hangs on the <b>diamond</b>.', '1:N = a column on the N side. 1:1 = on the total side. M:N = a table.', 'Multivalued = a table. Derived = nothing. Composite = its parts.', 'COMPANY: <b>6 tables, 8 arrows</b>.', 'Write your <b>assumptions</b> beside the diagram.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You can draw any story now.', 'دلوقتي تقدر ترسم أي قصة.')}</${H1}>
            <${P}>${t('Tomorrow, draw the Bank again from memory. Both parts.', 'بكرة ارسم قصة البنك تاني من دماغك، الرسمة والجداول.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [4], t: Date.now() } }}>${t('Take the Lecture 4 quiz', 'حل كويز المحاضرة 4')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 4, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 4, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
