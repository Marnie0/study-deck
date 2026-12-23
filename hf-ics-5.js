// Head First chapter for Introduction to Computer Science Lecture 5 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Databases and business intelligence: the data hierarchy, entities and keys, the two approaches, modeling and ER diagrams, the relational model, select / project / join / link,
// DBMS functions, access paths, administration, warehouses, data mining, OLAP and the other database systems. The tables are the slides'; stories marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.ics = H.chapters.ics || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-ics5')) {
    const s = document.createElement('style'); s.id = 'hf-css-ics5';
    s.textContent = `
.hfb .hf-ics5-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-ics5-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-ics5-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hfb .hf-ics5-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hf-ar .hf-ics5-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.45; }
.hfb .hf-ics5-tb.ltr5{ direction:ltr; text-align:left; } .hfb .hf-ics5-tb.ltr5 > span{ font-size:13px; padding:3px 4px; font-family:var(--body); line-height:1.3; }
.hfb .hf-ics5-cap{ margin:0; font:800 14px/1.2 var(--body); color:var(--ink); } .hf-ar .hf-ics5-cap{ direction:ltr; text-align:left; }
.hfb .hf-ics5-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-ics5-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-ics5-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-ics5-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-ics5-two p{ margin:0; font-size:13.5px; line-height:1.36; color:var(--ink); } .hf-ar .hf-ics5-two p{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-ics5-ol{ display:grid; gap:6px; margin:0; padding:0; list-style:none; counter-reset:i5; }
.hfb .hf-ics5-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.34; color:var(--ink); counter-increment:i5; min-height:20px; }
.hfb .hf-ics5-ol li::before{ content:counter(i5); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-ics5-ol li{ padding-left:0; padding-right:26px; line-height:1.55; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-ics5-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-ics5-ord{ display:grid; gap:5px; direction:ltr; }
.hfb .hf-ics5-ord button{ font:700 14px/1.2 var(--body); min-height:36px; padding:5px 10px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:left; }
.hfb .hf-ics5-ord button b{ display:inline-block; width:24px; color:var(--hf-k); }
.hfb .hf-ics5-ord button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-ics5-ord button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-ics5-fb{ margin:0; font-size:14px; line-height:1.35; color:var(--ink); min-height:40px; } .hf-ar .hf-ics5-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
`;
    document.head.appendChild(s);
  }

  // Tap the items in the right order; shown = the order on the page, items are listed in the right order
  function Order({ id, items, shown, tip, done }) {
    const ar = useAr(), [seq, setSeq] = H.K.useSlot(id, []), full = seq.length === items.length, good = full && seq.every((x, i) => x === i);
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '8px' }}>
      <div className="hf-ics5-ord">${shown.map(j => { const at = seq.indexOf(j); return html`<button key=${j} className=${full ? (at === j ? 'ok' : 'no') : ''} aria-pressed=${String(at >= 0)} onClick=${() => setSeq(at >= 0 ? seq.filter(x => x !== j) : seq.concat(j))}><b>${at >= 0 ? at + 1 : '·'}</b>${items[j]}</button>`; })}</div>
      <p className="hf-ics5-fb">${!full ? (ar ? 'اضغط عليهم بالترتيب. لو غلطت اضغط على نفس الزرار تاني.' : 'Tap them in order. Tap one again to take it back.') : good ? done : tip}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setSeq(items.map((_, j) => j))}>${ar ? 'ورّيني الترتيب' : 'Show the order'}</button><button className="hf-btn" disabled=${!seq.length} onClick=${() => setSeq([])}>${ar ? 'امسح' : 'Clear'}</button></div></div>`;
  }

  H.chapters.ics[5] = {
    title: 'Database Systems and Business Intelligence', kicker: 'Chapter 5', run: 'databases',
    ar: { title: 'الـ Databases والـ Business Intelligence', kicker: 'الفصل 5', run: 'الـ databases' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Code, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 5), arL = (window.AR && window.AR.ics && window.AR.ics.lectures && window.AR.ics.lectures[5]) || {};
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // this lecture has no past-exam questions: all of these are our practice questions, from the Quiz tab (quiz, then extra)
      const pq = (id, re) => { for (const f of ['quiz', 'extra']) { const i = lec[f].findIndex(x => re.test(strip(x.q))); if (i >= 0) return html`<${MCQ} id=${id} q=${lec[f][i]} why=${(arL[f] || [])[i]} />`; } return null; };
      const Q = ({ children }) => html`<${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${children}</${Box}>`;
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small hf-in">${X(en, ar)}</p>`;
      const OL = ({ items }) => html`<ol className="hf-ics5-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
      // rows of cells; head = the first row is the head; the first column is the key; ltr = an English data table in both languages
      const TB = ({ cols, rows, head, ltr }) => html`<div className=${'hf-ics5-tb hf-in' + (ltr ? ' ltr5' : '')} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-ics5-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${T(a[1])}</p></div><div><b className="t">${T(b[0])}</b><p>${T(b[1])}</p></div></div>`;
      const cap = s => html`<p className="hf-ics5-cap">${s}</p>`;
      const quote = s => `<span class="ltr">"${s}"</span>`;
      const ours = html`<${Hand}>${t('(our own example)', '(مثال من عندنا)')}</${Hand}>`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Open the contacts on your phone. What does each line hold? How does the phone find one person among hundreds?', 'افتح الأسماء على موبايلك. كل سطر جواه إيه؟ والموبايل بيلاقي شخص واحد وسط المئات إزاي؟')}</${Box}>
          ${S('Every contact has the same parts: a name, a number. That is already a small <b>organized collection of data</b>. This chapter gives every part its real name.', 'كل اسم فيه نفس الأجزاء: اسم ورقم. دي أصلًا <b>مجموعة data منظمة</b> صغيرة. والفصل ده هيقولك اسم كل جزء فيها.')}
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are easy mistakes.', '<b>خلّي بالك!</b> دي غلطات سهل تقع فيها.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('is not in the slides: we added or corrected it.', 'معناها إن الكلام مش في السلايدات: إضافة أو تصحيح.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('This chapter is mostly definitions. Learn the key words.', 'الفصل ده أغلبه تعريفات. احفظ الكلمات المفتاح.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">5</span><span className="t">${A ? html`الفصل الخامس<br/>الـ databases` : html`Chapter five<br/>Databases`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Everything in Its Table', 'كل حاجة في جدولها')}</${H1}></div>
          <${Talk} who="mgr">${X('Who manages the <b>Sales manual</b> project? I have three tables and no answer.', 'مين مدير project الـ <b>Sales manual</b>؟ عندي تلات جداول ومفيش جواب.')}</${Talk}>
          <${Talk} who="table" flip=${true}>${X('You do have it. You only need to <b>link</b> us.', 'الجواب عندك. بس محتاج <b>تربطنا</b> ببعض.')}</${Talk}>
          <${P}>${X('In this chapter: what a database is, how to <b>design</b> one, how to <b>ask</b> it questions, and how big companies use it to make <b>decisions</b>.', 'في الفصل ده: يعني إيه database، وإزاي <b>نصممها</b>، وإزاي <b>نسألها</b>، والشركات الكبيرة بتستخدمها إزاي عشان <b>تاخد قرارات</b>.')}</${P}>`),

        page(html`
          <${H1}>${t('Data, program, person', 'بيانات وبرنامج وشخص')}</${H1}>
          <${Def}>${X('<b>Database</b>: an <b>organized collection of data</b>.', 'الـ <b>database</b>: مجموعة data <b>منظمة</b>.' + quote('an organized collection of data'))}</${Def}>
          <${Def}>${X('<b>Database management system (DBMS)</b>: a <b>group of programs that manipulate the database</b> and <b>provide an interface</b> between the database and its users and other application programs.', 'الـ <b>DBMS</b>: <b>مجموعة programs</b> بتتعامل مع الـ database، وبتوفّر <b>interface</b> بينها وبين الـ users والبرامج التانية.')}</${Def}>
          <${Def}>${X("<b>Database administrator (DBA)</b>: a <b>skilled IS professional</b> who directs all activities related to an organization's database.", 'الـ <b>DBA</b>: <b>شخص متخصص</b> في الـ IS، بيدير كل الأنشطة الخاصة بالـ database بتاعة المؤسسة.')}</${Def}>
          <${Grow} />
          <${Box} kind="watch">${S('The DBMS is <b>not</b> the data and the DBA is <b>not</b> a program. Data, program, person: keep the three apart.', 'الـ DBMS <b>مش</b> هو البيانات، والـ DBA <b>مش</b> برنامج. بيانات، وبرنامج، وشخص.')}</${Box}>`, t('First definitions', 'أول التعريفات')),

        page(html`
          <${H2}>${t('From raw facts to a decision', 'من حقايق خام لقرار')}</${H2}>
          ${S('<b>Data consists of raw facts.</b> To transform data into useful <b>information</b>, it must first be <b>organized in a meaningful way</b>.', 'الـ <b>data</b> حقايق خام (raw facts). عشان تبقى <b>information</b> مفيدة لازم الأول <b>تتنظم بشكل له معنى</b>.')}
          <${Two} a=${[t('Data', 'الـ Data'), '<bdi dir="ltr">12, 7, 15</bdi>']} b=${[t('Information', 'الـ Information'), t('Absences: Sunday 12, Monday 7, Tuesday 15', 'الغياب: الحد 12، والاتنين 7، والتلات 15')]} />
          ${ours}
          ${S('<b>Data management:</b> without data and the ability to process it, an organization could not successfully complete most business activities. Data is one of the <b>most valuable resources</b> of a firm.', 'الـ <b>data management</b>: من غير data وقدرة على معالجتها، المؤسسة مش هتعرف تكمّل معظم شغلها. الـ data من <b>أغلى الموارد</b> عند أي شركة.')}
          <${Def}>${X('<b>Business intelligence (BI)</b>: the process of getting <b>enough of the right information</b> in a <b>timely manner</b> and <b>usable form</b>.', 'الـ <b>Business intelligence</b>: إنك تجيب <b>كمية كفاية من المعلومات الصح</b>، في <b>الوقت المناسب</b>، و <b>بشكل ينفع تستخدمه</b>.')}</${Def}>
          <${Grow} />
          <${Hand} red=${true} arrow="up">${t('enough + right + on time + usable', 'كفاية + صح + في وقتها + تنفع')}</${Hand}>`),


        page(html`
          <${H1}>${t('Six floors of data', 'ست أدوار للـ data')}</${H1}>
          <${TB} cols="auto 1fr" rows=${A ? [['Bit', 'رقم binary: دايرة يا on يا off'], ['Byte', 'غالبًا 8 bits، والواحد بيشيل character'], ['Character', 'أصغر وحدة بنبني منها المعلومة، زي حرف F'], ['Field', 'اسم أو رقم أو مجموعة حروف بتوصف حاجة واحدة، زي Fiske'], ['Record', 'مجموعة <b>fields</b> مرتبطة: موظف واحد'], ['File', 'مجموعة <b>records</b> مرتبطة: الـ personnel file'], ['Database', 'مجموعة <b>files</b> متكاملة ومرتبطة']]
            : [['Bit', 'A binary digit: a circuit that is either on or off'], ['Byte', 'Typically made up of eight bits; holds one character'], ['Character', 'Basic building block of information, e.g. F'], ['Field', 'Name, number, or combination of characters that describes an aspect of a business object or activity, e.g. Fiske'], ['Record', 'Collection of related data <b>fields</b>'], ['File', 'Collection of related <b>records</b>, e.g. the personnel file'], ['Database', 'Collection of integrated and related <b>files</b>']]} />
          <${Hand} arrow="up">${t('each one is a collection of the one above it', 'كل واحد متجمع من اللي فوقه')}</${Hand}>
          <${Grow} />
          ${S('The slide lists six levels: <b>bits, characters, fields, records, files, databases</b>. The byte is only the box that holds a character.', 'السلايد كاتب ست مستويات، والـ byte مجرد المكان اللي بيشيل الـ character:<span class="ltr">bits, characters, fields, records, files, databases</span>')}`, t('The hierarchy of data', 'التدرج الهرمي')),

        page(html`<${Fig} name="ic-levels" head=${t('Climb from one bit to a database', 'اطلع من bit واحد لـ database')} />`),

        page(html`
          <${Box} kind="pencil" title=${t('Smallest to largest', 'من الأصغر للأكبر')}>${S('No looking back. Tap the six levels in order.', 'من غير ما ترجع. اضغط على الست مستويات بالترتيب.')}</${Box}>
          <${Order} id="ord-h" items=${['Bits', 'Characters', 'Fields', 'Records', 'Files', 'Databases']} shown=${[3, 1, 5, 0, 4, 2]} tip=${t('Not yet. Related fields make a record, related records make a file.', 'لسه. الـ fields بتعمل record، والـ records بتعمل file.')} done=${t('Exactly the order on the slide.', 'تمام، ده ترتيب السلايد بالظبط.')} />
          <${Grow} />
          ${S('The figure writes F as <code>1000110</code>, the 7-bit ASCII code. In a full byte it is <code>01000110</code> (decimal 70) ‡.', 'الرسمة كاتبة حرف F كده <code>1000110</code>، وده كود ASCII من 7 bits. وفي byte كامل بيبقى <code>01000110</code>، وقيمته 70 بالعشري ‡.')}`),

        page(html`<${Q}>${pq('p-hier', /hierarchy of data from the/)}<${Gap} h=${10} />${pq('p-rec', /In the personnel file/)}</${Q}>`),
        page(html`
          <${H1}>${t('Who, what, and the value', 'مين، وإيه، والقيمة')}</${H1}>
          <${Def}>${X('<b>Entity</b>: a <b>generalized class of people, places, or things (objects)</b> for which data is collected, stored, and maintained.', 'الـ <b>entity</b>: <b>فئة عامة من ناس أو أماكن أو أشياء</b> بنجمع عنها data ونخزنها ونحافظ عليها.')}</${Def}>
          <${Def}>${X('<b>Attribute</b>: a <b>characteristic of an entity</b>.', 'الـ <b>attribute</b>: <b>صفة</b> من صفات الـ entity.')}</${Def}>
          <${Def}>${X('<b>Data item</b>: the <b>specific value of an attribute</b>.', 'الـ <b>data item</b>: <b>القيمة المحددة</b> للـ attribute.')}</${Def}>
          <${TB} cols="auto 1fr" rows=${[['Entity', 'Employee'], ['Attribute', 'last name, first name, hire date, department number'], ['Data item', 'Buckley']].map(r => A ? r.map(c => `<bdi dir="ltr">${c}</bdi>`) : r)} />
          <${Grow} />
          <${Talk} who="dev">${X('So "last name" is the question, and "Buckley" is the answer.', 'يعني last name هي السؤال، و Buckley هي الإجابة.')}</${Talk}>`, t('Entities, attributes, keys', 'الـ entity والـ attribute والـ key')),

        page(html`
          <${H2}>${t('The key that opens one record', 'المفتاح اللي بيفتح record واحد')}</${H2}>
          <${Two} a=${['Primary key', t('A field or set of fields that <b>uniquely identifies</b> the record.', 'الـ field (أو مجموعة fields) اللي بيحدد الـ record <b>بشكل فريد</b>.')]} b=${['Key', t('A field or set of fields in a record that is <b>used to identify</b> the record.', 'الـ field (أو مجموعة fields) اللي <b>بنتعرف بيه</b> على الـ record.')]} />
          <${Hand} red=${true} arrow="up">${t('the whole difference is one word: uniquely', 'الفرق كله كلمة واحدة: uniquely')}</${Hand}>
          ${S('In the slide\'s table the primary key is the <b>employee number</b>: no two employees share it.', 'في جدول السلايد الـ primary key هو <b>رقم الموظف</b>: مفيش اتنين ليهم نفس الرقم.')}
          <${Box} kind="brain">${S('Why not use the <b>last name</b> as the primary key? And the hire date?', 'ليه منستخدمش <b>اسم العيلة</b> كـ primary key؟ وتاريخ التعيين؟')}</${Box}>
          <${Reveal} id="r-key">${S('Two employees can have the same last name, or start on the same day. Then the value does not point at one record only.', 'ممكن موظفين يبقى ليهم نفس اسم العيلة، أو يتعينوا في نفس اليوم. ساعتها القيمة مش هتدلنا على record واحد.')}</${Reveal}>
          <${Grow} />
          ${S('Reading the table: <b>columns = attributes (fields)</b>, <b>rows = entities (records)</b>, employee number = <b>key field</b>.', 'اقرا الجدول كده: <b>الأعمدة</b> هي الـ attributes (fields)، و <b>الصفوف</b> هي الـ entities (records)، ورقم الموظف هو الـ <b>key field</b>.')}`),

        page(html`<${Fig} name="ic-table" head=${t('Tap the word, see the part', 'اضغط على الكلمة وشوف مكانها')} />`),
        page(html`<${Q}>${pq('p-att', /These two are, in order/)}<${Gap} h=${10} />${pq('p-pk', /A primary key is a field/)}</${Q}>`),

        page(html`
          <${H1}>${t('The old way: a file for everyone', 'زمان: كل واحد بملفه')}</${H1}>
          <${Def}>${X('<b>Traditional approach to data management</b>: <b>separate data files</b> are created and stored for <b>each application program</b>.', 'الـ <b>traditional approach</b>: بنعمل ونخزن <b>data files منفصلة</b> لـ <b>كل application program</b>.')}</${Def}>
          <${Talk} who="proc">${X('I am the payroll program. This is <b>my</b> employee file. Hands off!', 'أنا برنامج المرتبات، وده ملف الموظفين <b>بتاعي</b>. محدش يلمسه!')}</${Talk}>
          <${Talk} who="cust" flip=${true}>${X('I moved house. I told payroll. Why does invoicing still have my old address?', 'أنا عزّلت وبلّغت المرتبات. ليه الفواتير لسه عندها عنواني القديم؟')}</${Talk}>
          ${ours}
          <${Grow} />
          ${S('These applications often have <b>program-data dependence</b>: programs and data developed for one application are <b>incompatible</b> with those of another ‡.', 'المشكلة المعروفة هنا اسمها <b>program-data dependence</b>: البرامج والـ data المعمولة لتطبيق <b>مش متوافقة</b> مع تطبيق تاني ‡.')}`, t('Two approaches', 'الطريقتين')),

        page(html`
          <${H1}>${t('The new way: one shared pool', 'دلوقتي: مجموعة واحدة للكل')}</${H1}>
          <${Def}>${X('<b>Database approach to data management</b>: a <b>pool of related data is shared by multiple application programs</b>.', 'الـ <b>database approach</b>: <b>مجموعة data مرتبطة</b> بيشارك فيها <b>كذا application program</b>.')}</${Def}>
          ${S('The slide figure, from left to right:', 'رسمة السلايد من الشمال لليمين:')}
          <${OL} items=${A ? ['الـ <b>database</b>: بيانات المرتبات والمخزون والفواتير وغيرها', 'الـ <b>interface</b>: هو الـ DBMS', 'الـ <b>application programs</b>: المرتبات، والفواتير، ومراقبة المخزون، واستفسارات الإدارة', 'الـ <b>users</b>: بتوصلهم الـ reports'] : ['<b>Database</b>: payroll, inventory, invoicing and other data', '<b>Interface</b>: the DBMS', '<b>Application programs</b>: payroll program, invoicing program, inventory control program, management inquiries', '<b>Users</b>, who get the reports']} />
          <${Grow} />
          <${Hand}>${t('No program touches the data without passing the DBMS.', 'مفيش برنامج بيوصل للـ data غير عن طريق الـ DBMS.')}</${Hand}>`),

        page(html`<${Fig} name="ic-approach" head=${t('Same company, two approaches', 'نفس الشركة بطريقتين')} />`),

        page(html`
          <${H2}>${t('Nothing is free: three disadvantages', 'مفيش حاجة ببلاش: 3 عيوب')}</${H2}>
          <${OL} items=${A ? ['<b>أعقد</b> (more complexity): الـ DBMS ممكن يبقى صعب في التركيب والتشغيل، ولازم قرارات كتير تتاخد صح، والـ users لازم يتعلموا إجراءات جديدة.', '<b>أصعب في الرجوع بعد العطل</b> (recover from a failure): في الطريقة التقليدية عطل file بيأثر على برنامج واحد. مع الـ DBMS العطل ممكن يوقف الـ database كلها.', '<b>أغلى</b> (more expensive): في الشرا والتشغيل. فيه تكلفة الـ database، والمتخصصين زي الـ DBA، وممكن أجهزة زيادة.']
            : ['<b>More complexity.</b> DBMSs can be difficult to set up and operate. Many decisions must be made correctly, and users have to learn new procedures.', '<b>More difficult to recover from a failure.</b> With the traditional approach, a failure of a file affects only a single program. With a DBMS, a failure can shut down the entire database.', '<b>More expensive</b> to purchase and operate: the cost of the database, specialized personnel such as a DBA, and possibly additional hardware.']} />
          <${Grow} />
          ${S('The slides list only the <b>disadvantages</b>. The main <b>advantages</b>: less data redundancy, better data integrity, easier updating, data and program independence, shared data ‡.', 'السلايدات كاتبة <b>العيوب</b> بس. أهم <b>المميزات</b>: تكرار أقل، ودقة أعلى، وتعديل أسهل، واستقلال البرنامج عن الـ data، ومشاركة الـ data ‡.')}`),

        page(html`
          <${Fireside} sub=${t("Tonight's talk: separate files or one database? (the talk is ours)", 'كلام الليلة: ملفات منفصلة ولا database واحدة؟ (الحوار من عندنا)')} />
          <${Chat} names=${A ? ['التقليدي', 'الـ Database'] : ['Traditional', 'Database']} lines=${A ? [
            [0, 'لو ملف عندي وقع، برنامج <b>واحد</b> بس بيقف.'], [1, 'صح. عطلي ممكن يوقف <b>كله</b>. بس الـ data عندي مش متكررة في كل حتة ‡.'],
            [0, 'وأنا أرخص، ومش محتاج DBA.'], [1, 'وأنا أدق، وتعديلي أسهل: بتعدّل مرة واحدة ‡.'], [0, 'محدش محتاج يتعلم إجراءات جديدة.'], [1, 'بس عندي كل البرامج بتشارك نفس الـ data.']
          ] : [
            [0, 'If my file fails, only <b>one</b> program stops.'], [1, 'True. My failure can stop <b>everything</b>. But my data is not repeated everywhere ‡.'],
            [0, 'I am cheaper. I need no DBA.'], [1, 'I am more correct and easier to update: change it once ‡.'], [0, 'Nobody has to learn new procedures.'], [1, 'With me, all the programs share the same data.']
          ]} />`),

        page(html`<${Q}>${pq('p-trad', /In the traditional approach/)}<${Gap} h=${10} />${pq('p-dis', /disadvantage of the database approach/)}</${Q}>`),
        page(html`
          <${H2}>${t('Four questions before you build', '4 أسئلة قبل ما تبني')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['Content', '<b>المحتوى</b>: هنجمع أنهي data، وبتكلفة كام؟'], ['Access', '<b>الوصول</b>: نوفّر أنهي data، لأنهي users، وإمتى؟'], ['Logical structure', '<b>الترتيب المنطقي</b>: نرتبها إزاي عشان الـ user يفهمها؟'], ['Physical organization', '<b>المكان الفعلي</b>: الـ data تتخزن فين؟']]
            : [['Content', '<b>What data</b> should be collected and at what <b>cost</b>?'], ['Access', 'What data for <b>which users</b>, and <b>when</b>?'], ['Logical structure', 'How should data be <b>arranged</b> so that it <b>makes sense</b> to a given user?'], ['Physical organization', '<b>Where</b> should data be physically <b>located</b>?']]} />
          <${Grow} />
          <${Q}>${pq('p-acc', /belongs to which consideration/)}</${Q}>`, t('Data modeling', 'الـ data modeling')),

        page(html`
          <${H2}>${t('Two designs, in this order', 'نوعين design بالترتيب ده')}</${H2}>
          <${Two} a=${[t('1. Logical design', 'الأول: Logical'), t("An <b>abstract model</b> of how data should be structured and arranged to meet an organization's information needs.", 'نموذج <b>مجرد (abstract)</b> بيقول الـ data تتنظم وتترتب إزاي عشان تلبي احتياج المؤسسة.')]} b=${[t('2. Physical design', 'التاني: Physical'), t('<b>Starts from the logical</b> database design and <b>fine-tunes it for performance and cost</b> considerations.', '<b>بيبدأ من الـ logical</b> وبعدين <b>يظبطه عشان الأداء والتكلفة</b>.')]} />
          <${Hand} red=${true}>${t('performance and cost = physical', 'أداء وتكلفة = physical')}</${Hand}>
          <${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${pq('p-phys', /physical design do/)}</${Box}>`),

        page(html`
          <${H1}>${t('Draw the data first', 'ارسم الـ data الأول')}</${H1}>
          <${Def}>${X('<b>Data model</b>: a <b>diagram of data entities and their relationships</b>.', 'الـ <b>data model</b>: <b>رسمة للـ entities والعلاقات</b> اللي بينها.')}</${Def}>
          <${Def}>${X('<b>Enterprise data modeling</b>: starts by investigating the general data and information needs of the organization at the <b>strategic level</b>.', 'الـ <b>enterprise data modeling</b>: بيبدأ بدراسة احتياجات المؤسسة العامة من الـ data والمعلومات على <b>المستوى الاستراتيجي</b>.')}</${Def}>
          <${Def}>${X('<b>Entity-relationship (ER) diagrams</b>: data models that use <b>basic graphical symbols</b> to show the organization of and relationships between data.', 'الـ <b>ER diagram</b>: نوع data model بيستخدم <b>رموز رسم بسيطة</b> عشان يوضح تنظيم الـ data والعلاقات بينها.')}</${Def}>
          <${Grow} />
          ${S('<b>Why draw it?</b> It helps ensure that the <b>logical structure of application programs is consistent</b> with the data relationships in the database.', '<b>طب ليه نرسم؟</b> عشان نضمن إن <b>التركيب المنطقي للبرامج</b> ماشي مع العلاقات اللي في الـ database.')}`),

        page(html`<${Fig} name="ic-er" head=${t('A customer order, drawn', 'طلب customer مرسوم')} />`),

        page(html`
          <${H2}>${t('Say the lines out loud', 'اقرا الخطوط بصوت عالي')}</${H2}>
          <${TB} ltr=${true} head=${true} cols="1fr .9fr 1.1fr" rows=${[['From', 'Verb', 'To'], ['Salesperson', 'serves', 'Customer (many)'], ['Customer', 'places', 'Orders (many)'], ['Orders', 'includes', 'Line items (many)'], ['Line items (many)', 'specifies', 'Product'], ['Orders', 'generates', 'Invoice (one)']]} />
          ${S('The fork is the <b>crow\'s foot</b>: it means <b>many</b> ‡.', 'الشوكة اسمها <b>crow\'s foot</b>، ومعناها <b>كتير</b> ‡.')}
          <${Grow} />
          <${Q}>${pq('p-fork', /no "many" fork/)}</${Q}>`),


        page(html`
          <${H1}>${t('Put it in tables', 'حطها في جداول')}</${H1}>
          <${Def}>${X('<b>Relational model</b>: describes data using a <b>standard tabular format</b>. All data elements are placed in <b>two-dimensional tables</b>, also called <b>relations</b>.', 'الـ <b>relational model</b>: بيوصف الـ data في <b>شكل جداول قياسي</b>. كل حاجة بتتحط في <b>جداول من بُعدين</b>، والجدول اسمه كمان <b>relation</b>.')}</${Def}>
          <${UL} items=${A ? ['كل <b>صف</b> بيمثل <b>data entity</b>', 'كل <b>عمود</b> بيمثل <b>attribute</b>', 'الـ <b>domain</b>: <b>القيم المسموح بيها</b> للـ attribute. مثلًا رقم الشهر من 1 لـ 12 ‡'] : ['Each <b>row</b> represents a <b>data entity</b>', '<b>Columns</b> represent <b>attributes</b>', '<b>Domain</b>: the <b>allowable values</b> for data attributes. A month number: 1 to 12 ‡']} />
          <${Grow} />
          <${Box} kind="watch">${S('More exactly, the entity is the whole class (Manager) and a row is <b>one instance</b> of it ‡. But if the exam uses the slide\'s sentence "each row represents a data entity", it is <b>true</b>.', 'بدقة أكتر، الـ entity هي الفئة كلها (المديرين) والصف <b>واحد منهم</b> ‡. بس لو الامتحان جاب جملة السلايد اعتبرها <b>صح</b>:' + quote('each row represents a data entity'))}</${Box}>`, t('The relational model', 'الـ relational model')),

        page(html`
          <${H2}>${t('Three tables, one company', 'تلات جداول وشركة واحدة')}</${H2}>
          ${cap('Project')}
          <${TB} ltr=${true} head=${true} cols=".8fr 1.3fr 1fr" rows=${[['Project', 'Description', 'Dept. no.'], ['155', 'Payroll', '257'], ['498', 'Widgets', '632'], ['226', 'Sales manual', '598']]} />
          ${cap('Department')}
          <${TB} ltr=${true} head=${true} cols=".8fr 1.3fr 1fr" rows=${[['Dept.', 'Dept. name', 'Manager SSN'], ['257', 'Accounting', '005-10-6321'], ['632', 'Manufacturing', '549-77-1001'], ['598', 'Marketing', '098-40-1370']]} />
          ${cap('Manager')}
          <${TB} ltr=${true} head=${true} cols="86px 1fr 1.1fr 73px 41px" rows=${[['SSN', 'Last', 'First', 'Hire date', 'Dept.'], ['005-10-6321', 'Johns', 'Francine', '10-07-1997', '257'], ['549-77-1001', 'Buckley', 'Bill', '02-17-1979', '632'], ['098-40-1370', 'Fiske', 'Steven', '01-05-1985', '598']]} />
          <${Grow} />
          <${Hand} arrow="up">${t('which columns appear in more than one table?', 'أنهي أعمدة موجودة في أكتر من جدول؟')}</${Hand}>`),

        page(html`
          <${H2}>${t('The common element', 'العنصر المشترك')}</${H2}>
          ${S('As long as tables share <b>at least one common element</b>, they can be <b>linked</b> to output useful information.', 'طول ما الجداول فيها <b>عنصر مشترك واحد على الأقل</b>، نقدر <b>نربطها</b> ونطلع معلومة مفيدة.')}
          <${UL} items=${A ? ['<b>رقم القسم</b> مشترك في <b>التلات</b> جداول', 'الـ <b>SSN</b> بتاع المدير مشترك بين جدول الأقسام وجدول المديرين'] : ['The <b>department number</b> is common to all <b>three</b> tables', "The <b>manager's SSN</b> is common to Department and Manager"]} />
          ${S('Some organizations might use an <b>employee number instead of the Social Security number (SSN)</b> in the Department and Manager tables.', 'بعض المؤسسات بتستخدم <b>رقم الموظف بدل الـ SSN</b> في جدول الأقسام وجدول المديرين.')}
          <${TB} ltr=${true} head=${true} cols="1fr 1fr 1.3fr" rows=${[['From', 'Verb', 'To'], ['Manager', 'supervises', 'Department (many)'], ['Department', 'performs', 'Project (many)']]} />
          ${S('This is the slide\'s simplified ER diagram: one manager <b>can</b> supervise many departments, and one department <b>can</b> perform many projects.', 'ده الـ ER diagram المبسط في السلايد: مدير واحد <b>ممكن</b> يشرف على كذا قسم، وقسم واحد <b>ممكن</b> ينفذ كذا project.')}
          <${Grow} />
          <${Talk} who="table">${X('No common column, no link. Sorry.', 'مفيش عمود مشترك؟ يبقى مفيش ربط. آسف.')}</${Talk}>`),
        page(html`
          <${H1}>${t('Four ways to handle tables', '4 عمليات على الجداول')}</${H1}>
          <${TB} cols="auto 1fr" rows=${A ? [['Selecting', 'بيشيل <b>صفوف</b> حسب شرط معين.<br>مثال: المديرين اللي اتعينوا بعد 1980، فيفضل Johns و Fiske.'], ['Projecting', 'بيشيل <b>أعمدة</b> من الجدول.<br>مثال: سيب اسم العيلة وتاريخ التعيين بس.'], ['Joining', '<b>بيجمع</b> جدولين أو أكتر.<br>مثال: الـ Project مع الـ Department في جدول واحد.'], ['Linking', 'بيتعامل مع جدولين أو أكتر بينهم <b>attribute مشترك</b> واحد على الأقل.<br>مثال: من project لاسم مديره.']]
            : [['Selecting', '<b>Eliminates rows</b> according to certain criteria.<br><i>e.g.</i> managers hired after 1980: keep Johns and Fiske, drop Buckley'], ['Projecting', '<b>Eliminates columns</b> in a table.<br><i>e.g.</i> keep only last name and hire date'], ['Joining', '<b>Combines</b> two or more tables.<br><i>e.g.</i> Project + Department in one table'], ['Linking', 'Manipulating two or more tables that <b>share at least one common data attribute</b>.<br><i>e.g.</i> from a project to the name of its manager']]} />
          <${Grow} />
          <${Hand} red=${true}>${t('select = rows, project = columns', 'الـ select صفوف، والـ project أعمدة')}</${Hand}>
          <${Box} kind="watch">${S('<b>Projecting</b> has nothing to do with the Project <b>table</b>. It is only the name of the operation.', 'كلمة <b>projecting</b> ملهاش علاقة <b>بجدول</b> الـ Project. ده اسم العملية بس.')}</${Box}>`, t('Manipulating data', 'التعامل مع الـ data')),

        page(html`<${Fig} name="ic-sift" head=${t('Take rows out, take columns out', 'شيل صفوف وشيل أعمدة')} />`),
        page(html`<${Fig} name="ic-follow" head=${t('Answer the manager: follow the common element', 'رد على المدير: امشي ورا العنصر المشترك')} />`),

        page(html`
          <${H2}>${t('Joining, on paper', 'الـ joining على الورق')}</${H2}>
          ${S('Join <b>Project</b> and <b>Department</b> on the department number. Every project row gets the row of its department:', 'نجمع الـ <b>Project</b> مع الـ <b>Department</b> عن طريق رقم القسم. كل project ياخد صف القسم بتاعه جنبه:')}
          <${TB} ltr=${true} head=${true} cols="41px 1fr 42px 95px 84px" rows=${[['Proj.', 'Descr.', 'Dept.', 'Dept. name', 'Mgr. SSN'], ['155', 'Payroll', '257', 'Accounting', '005-10-6321'], ['498', 'Widgets', '632', 'Manufacturing', '549-77-1001'], ['226', 'Sales manual', '598', 'Marketing', '098-40-1370']]} />
          <${Hand} arrow="up">${t('3 rows, and the department number is written once', '3 صفوف، ورقم القسم مكتوب مرة واحدة')}</${Hand}>
          <${Grow} />
          <${Def}>${X('<b>Data cleanup</b>: the process of <b>looking for and fixing inconsistencies</b> to ensure that data is <b>accurate and complete</b>.', 'الـ <b>data cleanup</b>: <b>ندوّر على التناقضات ونصلحها</b> عشان الـ data تبقى <b>دقيقة وكاملة</b>.')}</${Def}>
          ${S('It eliminates <b>redundancies</b> (needless repetition) and <b>anomalies</b> (problems and irregularities in the data).', 'بيشيل الـ <b>redundancies</b> (تكرار من غير لازمة) والـ <b>anomalies</b> (مشاكل وحاجات شاذة في الـ data).')}`),

        page(html`
          <${H2}>${t('Which operation?', 'أنهي عملية؟')}</${H2}>
          ${S('S = selecting, P = projecting, J = joining, L = linking. (Our own examples)', 'الحروف: S يعني selecting، و P يعني projecting، و J يعني joining، و L يعني linking. (الأمثلة من عندنا)')}
          <${Sort} id="ops" bins=${[['S', 'Selecting'], ['P', 'Projecting'], ['J', 'Joining'], ['L', 'Linking']]} items=${A ? [
            ['سيب المديرين بتوع القسم 598 بس', 0], ['سيب عمود اسم القسم بس', 1], ['اعمل جدول واحد من Project و Department', 2], ['هات اسم مدير الـ Payroll عن طريق رقم القسم والـ SSN', 3], ['شيل عمود الـ SSN من جدول المديرين', 1], ['شيل كل project رقمه أقل من 200', 0]
          ] : [
            ['Keep only managers of dept. 598', 0], ['Keep only the name column', 1], ['One table from Project and Department', 2], ['Payroll → dept. number → SSN → its manager', 3], ['Drop the SSN column', 1], ['Drop projects numbered below 200', 0]
          ]} />`),

        page(html`<${Q}>${pq('p-rows', /eliminates rows/)}<${Gap} h=${10} />${pq('p-size', /size of the result/)}</${Q}>`),
        page(html`<${Q}>${pq('p-wid', /who manages the Widgets/)}</${Q}>
          <${Grow} /><${Hand}>${t('Same path as before: project, department, manager.', 'نفس الطريق: من الـ project للقسم للمدير.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Pick your DBMS size', 'اختار مقاس الـ DBMS')}</${H1}>
          ${S('The <b>right</b> database system supports both <b>business activities and goals</b>. Capabilities and types vary considerably.', 'الـ database system <b>الصح</b> بيخدم <b>شغل المؤسسة وأهدافها</b>. والأنواع والإمكانيات بتختلف جدًا.')}
          <${TB} cols="auto 1fr" rows=${A ? [['Flat file', 'برنامج بسيط، والـ records فيه <b>مفيش بينها علاقة</b>'], ['Single user', '<b>شخص واحد بس</b> في المرة.<br><bdi dir="ltr">Access, FileMaker, InfoPath</bdi>'], ['Multiple user', '<b>عشرات أو مئات</b> على نفس الـ database في نفس الوقت.<br><bdi dir="ltr">Oracle, Sybase, IBM</bdi>']]
            : [['Flat file', 'Simple database program whose records have <b>no relationship to one another</b>'], ['Single user', '<b>Only one person</b> can use the database at a time.<br>Access, FileMaker, and InfoPath'], ['Multiple user', 'Allows <b>dozens or hundreds</b> of people to access the same database system at the same time.<br>Oracle, Sybase, and IBM']]} />
          ${S('IBM is the company; its multiple-user product is <b>DB2</b> ‡. In the exam write the slide\'s examples.', 'كلمة IBM اسم الشركة، والمنتج بتاعها اسمه <b>DB2</b> ‡. في الامتحان اكتب أمثلة السلايد.')}
          <${Grow} />
          <${Talk} who="cust">${X('My bakery has one computer and one me.', 'المخبز بتاعي فيه كمبيوتر واحد، وأنا لوحدي.')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Single user is enough for you.', 'يبقى single user كفاية عليك.')}</${Talk}>`, t('DBMS types and functions', 'أنواع الـ DBMS ووظايفه')),

        page(html`
          <${H2}>${t('Four basic functions of a DBMS', 'أربع وظايف للـ DBMS')}</${H2}>
          <${OL} items=${A ? ['يوفّر <b>user views</b>', '<b>ينشئ الـ database ويعدّلها</b>', '<b>يخزن الـ data ويسترجعها</b>', '<b>يتعامل مع الـ data ويطلع reports</b>'] : ['Providing <b>user views</b>', '<b>Creating and modifying</b> the database', '<b>Storing and retrieving</b> data', '<b>Manipulating data and generating reports</b>']} />
          ${S('Once a database is set up and loaded, it can produce <b>reports, documents, and other outputs</b>.', 'بعد ما الـ database تتجهز وتتملي، تقدر تطلع <b>reports و documents ومخرجات تانية</b>.')}
          <${Hand} arrow="down">${t('the next pages take them in this order', 'الصفحات الجاية ماشية بنفس الترتيب')}</${Hand}>
          <${Q}>${pq('p-ora', /Oracle, Sybase and IBM/)}</${Q}>`),
        page(html`
          <${H1}>${t('Map, language, dictionary', 'خريطة ولغة وقاموس')}</${H1}>
          <${Def}>${X('<b>Schema</b>: used to <b>describe the entire database</b>. It can be part of the database or a <b>separate schema file</b>.', 'الـ <b>schema</b>: <b>وصف الـ database كلها</b>. ممكن تبقى جزء من الـ database، أو في <b>file لوحدها</b>.')}</${Def}>
          ${S('The DBMS can <b>reference a schema</b> to find where to access the requested data in relation to another piece of data.', 'الـ DBMS بيرجع للـ schema عشان يعرف الـ data المطلوبة <b>مكانها فين</b> بالنسبة لـ data تانية.')}
          <${Def}>${X('<b>Data definition language (DDL)</b>: a collection of <b>instructions and commands used to define and describe data and relationships</b> in a specific database.', 'الـ <b>DDL</b>: مجموعة <b>أوامر بنعرّف ونوصف بيها الـ data والعلاقات</b> في database معينة.')}</${Def}>
          ${S("The database's creator uses it to describe what the <b>schema</b> will contain.", 'اللي بينشئ الـ database بيستخدمها عشان يوصف محتوى الـ <b>schema</b>.')}
          <${Def}>${X('<b>Data dictionary</b>: a <b>detailed description of all the data used in the database</b>.', 'الـ <b>data dictionary</b>: <b>وصف مفصل لكل الـ data</b> المستخدمة في الـ database.')}</${Def}>
          <${Grow} />
          <${Hand}>${t('Our picture: map, pen that draws it, dictionary.', 'تشبيه من عندنا: خريطة، والقلم اللي بيرسمها، وقاموس.')}</${Hand}>`, t('Schema, DDL, dictionary', 'الـ schema والـ DDL')),

        page(html`
          <${H2}>${t('One page of a data dictionary', 'صفحة من data dictionary')}</${H2}>
          <${Code} lines=${['NORTHWESTERN MANUFACTURING', 'Prepared by:  D. Bordwell', 'Date:         04 August 2007', 'Approved by:  J. Edwards', 'Date:         13 October 2007', 'Version:      3.1', 'Page:         1 of 1', 'Data element: PARTNO', 'Description:  Inventory part number', 'Other names:  PTNO', 'Value range:  100 to 5000', 'Data type:    Numeric', 'Positions:    4 positions/columns']} />
          ${S('One element, <code>PARTNO</code>, and everything about it: description, other names, value range, type, positions, plus <b>who</b> prepared and approved it and <b>when</b>.', 'عنصر واحد اسمه <code>PARTNO</code> وكل حاجة عنه: وصفه، واسمه التاني، والقيم المسموحة، ونوعه، وعدد خاناته، و <b>مين</b> جهزه ووافق عليه و <b>إمتى</b>.')}
          <${Grow} />
          <${Box} kind="brain">${S('"100 to 5000": which word from the relational model is this?', 'القيم من <bdi dir="ltr">100</bdi> لـ <bdi dir="ltr">5000</bdi>: دي أنهي كلمة من الـ relational model؟')}</${Box}>`),

        page(html`<${Q}>${pq('p-dom', /PARTNO gives the value range/)}<${Gap} h=${10} />${pq('p-ddl', /contained in the schema belongs/)}</${Q}>`),

        page(html`
          <${H1}>${t('Ask the DBMS first', 'اسأل الـ DBMS مش الديسك')}</${H1}>
          ${S('When an application program needs data, it <b>requests the data through the DBMS</b>. It does not go to the storage device directly.', 'لما برنامج يحتاج data، <b>بيطلبها من الـ DBMS</b>. مش بيروح للـ storage device بنفسه.')}
          <${Two} a=${['LAP', t('<b>Logical access path</b>: between the <b>DBMS and what asks</b> for data (management inquiries, other software, application programs).', 'الـ <b>Logical access path</b>: بين <b>اللي بيطلب</b> (استفسارات الإدارة، و software تاني، والبرامج) <b>والـ DBMS</b>.')]} b=${['PAP', t('<b>Physical access path</b>: between the <b>DBMS and the data on the storage device</b>.', 'الـ <b>Physical access path</b>: بين <b>الـ DBMS والـ data على الـ storage device</b>.')]} />
          ${S('<b>Concurrency control</b> is used to avoid a potential problem: two or more users or programs accessing (and changing) the <b>same record at the same time</b> ‡. A picture of it is coming.', 'الـ <b>concurrency control</b> بيمنع مشكلة محتملة: اتنين أو أكتر يوصلوا <b>لنفس الـ record ويعدلوه في نفس الوقت</b> ‡. هتشوفها بعد شوية.')}
          <${Grow} />
          <${Talk} who="proc">${X('Disk, give me department 598!', 'يا ديسك، هات بيانات القسم 598!')}</${Talk}>
          <${Talk} who="disk" flip=${true}>${X('I only talk to the DBMS. Take the logical path.', 'أنا بكلم الـ DBMS بس. خد الطريق الـ logical.')}</${Talk}>`, t('Storing and retrieving', 'التخزين والاسترجاع')),

        page(html`<${Fig} name="ic-access" head=${t('One request, two paths', 'طلب واحد وطريقين')} />`),
        page(html`<${Q}>${pq('p-pap', /physical access path \(PAP\)/)}<${Gap} h=${10} />${pq('p-sch', /describe the entire database/)}</${Q}>`),
        page(html`<${Fig} name="ic-clash" head=${t('Concurrency control: two sellers, one record', 'الـ concurrency control: بياعين و record واحد')} />`),

        page(html`
          <${H1}>${t('Commands for the data', 'أوامر الـ data نفسها')}</${H1}>
          <${Def}>${X('<b>Data manipulation language (DML)</b>: <b>commands that manipulate the data</b> in a database.', 'الـ <b>DML</b>: <b>أوامر بتتعامل مع الـ data</b> اللي جوه الـ database.')}</${Def}>
          <${Def}>${X('<b>Structured Query Language (SQL)</b>: adopted by the <b>American National Standards Institute (ANSI)</b> as the <b>standard query language for relational databases</b>.', 'الـ <b>SQL</b>: منظمة <b>ANSI</b> الأمريكية اعتمدتها كـ <b>لغة الاستعلام القياسية للـ relational databases</b>.')}</${Def}>
          <${Code} lines=${['SELECT LastName, HireDate', 'FROM Manager', 'WHERE DeptNumber = 598;', '-- Fiske | 01-05-1985']} />
          ${S('<code>WHERE</code> does the <b>selecting</b>, the column list after <code>SELECT</code> does the <b>projecting</b> ‡.', 'الشرط بعد <code>WHERE</code> بيعمل الـ <b>selecting</b>، وأسماء الأعمدة بعد <code>SELECT</code> بتعمل الـ <b>projecting</b> ‡.')}
          <${Box} kind="relax">${S('SQL code is not in the slides. For the exam you only need the definition.', 'كود الـ SQL مش في السلايدات. المطلوب منك التعريف بس.')}</${Box}>`, t('DML and SQL', 'الـ DML والـ SQL')),

        page(html`
          <${Box} kind="pencil" title=${t('Five terms, five jobs', '5 مصطلحات و 5 وظايف')}>${S('Tap a term, then its job.', 'اضغط على المصطلح، وبعدين على وظيفته.')}</${Box}>
          <${Match} id="m-lang" left=${['Schema', 'DDL', 'Data dictionary', 'DML', 'SQL']} right=${A ? ['أوامر بتتعامل مع الـ data', 'وصف الـ database كلها', 'لغة الاستعلام القياسية اللي ANSI اعتمدتها', 'وصف مفصل لكل الـ data', 'أوامر بتعرّف الـ data والعلاقات'] : ['Commands that manipulate the data', 'Describes the entire database', 'Standard query language, adopted by ANSI', 'Detailed description of all the data used', 'Commands that define data and relationships']} answer=${[1, 4, 3, 0, 2]} />
          <${Grow} />
          <${Hand} red=${true}>${t('D for Define: DDL. M for Manipulate: DML.', 'حرف D من define في الـ DDL، وحرف M من manipulate في الـ DML.')}</${Hand}>`),

        page(html`<${Q}>${pq('p-sql', /statement about SQL/)}<${Gap} h=${10} />${pq('p-only', /only projecting/)}</${Q}>`),
        page(html`
          <${Interview} title=${t('The DBA, exposed', 'الـ DBA على المكشوف')} sub=${t('This week\'s interview: the person behind the database. (the talk is ours)', 'حوار الأسبوع: الشخص اللي ورا الـ database. (الحوار من عندنا)')} lines=${A ? [
            ['المذيع', 'إنت بتشتغل مع مين؟'], ['الـ DBA', 'مع الـ <b>users</b>، عشان نقرر <b>محتوى</b> الـ database.'],
            ['المذيع', 'ومين تاني؟'], ['الـ DBA', 'مع الـ <b>programmers</b> وهم بيبنوا التطبيقات، عشان برامجهم تلتزم <b>بمعايير الـ DBMS وقواعده</b>.'],
            ['المذيع', 'يعني إنت الـ data administrator؟'], ['الـ DBA', 'لأ، ده زميلي. هو المسؤول عن <b>وضع وتطبيق مبادئ موحدة</b> لموضوعات الـ data المختلفة.']
          ] : [
            ['Head First', 'Who do you work with?'], ['DBA', 'With <b>users</b>, to decide the <b>content</b> of the database.'],
            ['Head First', 'And who else?'], ['DBA', 'With <b>programmers</b> as they build applications, to ensure that their programs <b>comply with DBMS standards and conventions</b>.'],
            ['Head First', 'So you are the data administrator?'], ['DBA', 'No, that is my colleague: responsible for <b>defining and implementing consistent principles</b> for a variety of data issues.']
          ]} />
          <${Grow} />
          <${Box} kind="watch">${S('Two different jobs. "Consistent principles" points to the <b>data administrator</b>.', 'دول وظيفتين مختلفتين. كلمة "consistent principles" يعني <b>data administrator</b>.')}</${Box}>`, t('Administration and use', 'الإدارة والاستخدام')),

        page(html`<${Q}>${pq('p-dad', /consistent principles/)}<${Gap} h=${10} />${pq('p-dbms', /group of programs/)}</${Q}>`),

        page(html`
          <${H2}>${t('Buy, rent, or special order', 'تشتري ولا تأجّر ولا تفصيل؟')}</${H2}>
          ${S('<b>Popular DBMSs for end users:</b> Microsoft\'s Access, and FileMaker Pro (from another company ‡).', 'أشهر DBMSs للـ <b>end users</b>: برنامج Access بتاع Microsoft، وبرنامج FileMaker Pro.')}
          <${Def}>${X('<b>Database as a Service (DaaS)</b>: an emerging database system in which <b>database administration is provided by the service provider</b>.', 'الـ <b>DaaS</b>: نظام جديد بتكون فيه <b>إدارة الـ database على مقدم الخدمة</b>.')}</${Def}>
          <${Def}>${X('<b>Special-purpose database systems</b>: specialized packages used for <b>specific purposes or in specific industries</b>.', 'الـ <b>special-purpose</b> systems: برامج متخصصة <b>لغرض معين أو صناعة معينة</b>.')}</${Def}>
          <${UL} items=${A ? ['قاعدة بيانات المحرقة:<span class="ltr">Israeli Holocaust Database (www.yadvashem.org)</span>', 'كتالوج الأغاني والفيديو بتاع <b>iTunes store</b>', 'الـ <b>Morphbank</b>: أكتر من <bdi dir="ltr">96,000</bdi> صورة بيولوجية، والباحثين بيحدّثوها ويزودوا عليها:<span class="ltr">www.morphbank.net</span>'] : ['Israeli Holocaust Database (www.yadvashem.org)', 'The <b>iTunes store</b> music and video catalog', '<b>Morphbank</b> (www.morphbank.net): researchers continually update and expand a library of over 96,000 biological images']} />`),

        page(html`
          <${H2}>${t('Choosing a DBMS: six things', 'تختار DBMS إزاي؟ 6 حاجات')}</${H2}>
          <${OL} items=${A ? ['<b>حجم</b> الـ database (size)', '<b>تكلفة</b> الـ database (cost)', 'عدد الـ users <b>في نفس الوقت</b> (concurrent users)', '<b>الأداء</b> (performance)', '<b>التكامل</b> مع الأنظمة التانية (integration)', '<b>الشركة البائعة</b> (vendor)'] : ['Database <b>size</b>', 'Database <b>cost</b>', '<b>Concurrent users</b>', '<b>Performance</b>', '<b>Integration</b>', '<b>Vendor</b>']} />
          <${Grow} />
          <${H2}>${t('In front, or behind?', 'قدام ولا ورا؟')}</${H2}>
          <${Two} a=${['Front-end', t('Interacts <b>directly with people or users</b>.', 'بيتعامل مع <b>الناس مباشرة</b>.')]} b=${['Back-end', t('Interacts with <b>other programs or applications</b>.', 'بيتعامل مع <b>برامج أو تطبيقات تانية</b>.')]} />
          ${S('A DBMS can act as either one.', 'الـ DBMS ممكن يشتغل بأي شكل من الاتنين.')}`),

        page(html`
          <${H2}>${t('Database applications', 'الـ database applications')}</${H2}>
          ${S('They <b>manipulate the content</b> of a database to produce useful information. Common manipulations:', '<b>بتشتغل على محتوى</b> الـ database عشان تطلع معلومات مفيدة. أشهر العمليات:')}
          <${TB} cols="auto 1fr" rows=${A ? [['Searching', 'البحث'], ['Filtering', 'التصفية'], ['Synthesizing', 'التركيب'], ['Assimilating', 'الدمج والاستيعاب']] : [['1', 'Searching'], ['2', 'Filtering'], ['3', 'Synthesizing'], ['4', 'Assimilating']]} />
          <${Grow} />
          <${H2}>${t('Databases on the Internet', 'الـ databases على الـ Internet')}</${H2}>
          <${Def}>${X('<b>The Semantic Web</b>: developing a <b>seamless integration of traditional databases with the Internet</b>.', 'الـ <b>Semantic Web</b>: <b>تكامل سلس بين الـ databases التقليدية والـ Internet</b>.')}</${Def}>
          ${S('It allows people to access and manipulate a <b>number of traditional databases at the same time</b> through the Internet.', 'بيخلي الناس توصل لـ <b>كذا database تقليدية في نفس الوقت</b> وتتعامل معاها من خلال الـ Internet.')}`),

        page(html`
          <${H1}>${t('The big store room', 'المخزن الكبير')}</${H1}>
          <${Def}>${X('<b>Data warehouse</b>: a database that holds <b>business information from many sources in the enterprise</b>.', 'الـ <b>data warehouse</b>: database فيها <b>معلومات الشغل من مصادر كتير في المؤسسة</b>.')}</${Def}>
          ${S('Warehouses are relational DBMSs specifically designed to <b>support management decision making</b>.', 'وهي relational DBMSs معمولة مخصوص عشان <b>تساعد الإدارة في اتخاذ القرار</b>.')}
          <${Def}>${X("<b>Data mart</b>: a <b>subset of a data warehouse</b>. Example: only the sales department's part ‡.", 'الـ <b>data mart</b>: <b>جزء من الـ data warehouse</b>. زي الجزء بتاع قسم المبيعات بس ‡.')}</${Def}>
          <${Def}>${X('<b>Data mining</b>: an information-analysis tool that involves the <b>automated discovery of patterns and relationships</b> in a data warehouse.', 'الـ <b>data mining</b>: أداة تحليل <b>بتكتشف الأنماط والعلاقات أوتوماتيك</b> جوه الـ data warehouse.')}</${Def}>
          <${Grow} />
          <${Hand}>${t('warehouse = all, mart = a part, mining = digging', 'الـ warehouse الكل، والـ mart جزء، والـ mining تنقيب')}</${Hand}>`, t('Data warehouse and mining', 'الـ warehouse والـ mining')),

        page(html`<${Fig} name="ic-warehouse" head=${t('How a sale reaches the manager', 'البيعة بتوصل للمدير إزاي؟')} />`),

        page(html`
          <${Box} kind="pencil" title=${t('Build the warehouse line', 'ركّب خط الـ warehouse')}>${S('The six elements, in the order of the slide figure.', 'العناصر الستة بترتيب رسمة السلايد.')}</${Box}>
          <${Order} id="ord-w" items=${['Sources (databases, flat files, spreadsheets)', 'Data extraction process', 'Data cleanup process', 'Data warehouse', 'Query and analysis tools', 'End-user access']} shown=${[4, 2, 0, 5, 3, 1]} tip=${t('Not yet. Take it out, clean it, and only then store it.', 'لسه. اسحب، ونضّف، وبعدها خزّن.')} done=${t('Right: cleanup comes just before the warehouse.', 'صح: التنضيف قبل التخزين على طول.')} />`),

        page(html`<${Q}>${pq('p-bef', /immediately before/)}<${Gap} h=${10} />${pq('p-mart', /subset of a data warehouse/)}</${Q}>`),

        page(html`
          <${H2}>${t('Seven jobs for data mining', '7 تطبيقات للـ data mining')}</${H2}>
          <${TB} cols="112px 1fr" rows=${A ? [['Branding and positioning', 'يشوف <b>أماكن المنافسين</b> في السوق على خريطة من بُعدين أو تلاتة بس'], ['Customer churn', 'العملا اللي غالبًا <b>هيروحوا لمنافس</b>'], ['Direct marketing', 'الناس اللي غالبًا <b>هترد على حملة</b> مباشرة'], ['Fraud detection', 'العمليات اللي غالبًا <b>فيها خداع أو غير قانونية</b>'], ['Market basket analysis', 'حاجات <b>بتتشري مع بعض</b>، زي المانيكير والروج'], ['Market segmentation', '<b>تقسيم العملا لمجموعات</b>: هم مين أو بيفضلوا إيه'], ['Trend analysis', 'المتغيرات المهمة <b>بتتغير إزاي مع الوقت</b>']]
            : [['Branding and positioning', "Visualize competitors' <b>positions in the market</b> on a map of only two or three dimensions"], ['Customer churn', 'Current customers likely to <b>switch to a competitor</b>'], ['Direct marketing', 'Prospects most likely to <b>respond to a campaign</b>'], ['Fraud detection', 'Transactions most likely to be <b>deceptive or illegal</b>'], ['Market basket analysis', 'Products <b>purchased at the same time</b> (nail polish and lipstick)'], ['Market segmentation', '<b>Group customers</b> by who they are or what they prefer'], ['Trend analysis', 'How key variables <b>vary over time</b>']]} />
          <${Grow} />
          ${S('Branding uses performance (or other) data on <b>dozens of key features</b> of the product, then condenses it into that <b>perceptual map</b>.', 'الـ branding بياخد بيانات عن <b>عشرات الخصايص</b> في المنتج، ويلخصها في الخريطة دي، واسمها <b>perceptual map</b>.')}`),

        page(html`
          <${Box} kind="pencil" title=${t('Hire the right miner', 'اختار التطبيق الصح')}>${S('Tap an application, then the question it answers.', 'اضغط على التطبيق، وبعدين على السؤال اللي بيجاوبه.')}</${Box}>
          <${Match} id="m-mine" left=${['Customer churn', 'Market basket', 'Segmentation', 'Trend analysis', 'Fraud detection', 'Direct marketing']} right=${A ? ['المبيعات اتغيرت إزاي في 5 سنين؟', 'مين هيرد على رسالة العرض؟', 'مين هيسيبنا؟', 'أنهي عملية شكلها مش قانوني؟', 'إيه اللي بيتشري مع العيش؟', 'العملا بتوعنا كام مجموعة؟'] : ['How did sales change in 5 years?', 'Who will answer our mail offer?', 'Who is about to leave us?', 'Which payment looks illegal?', 'What is bought together with bread?', 'Which groups of customers do we have?']} answer=${[2, 4, 5, 0, 3, 1]} />
          <${Grow} />
          ${ours}`),

        page(html`<${Q}>${pq('p-churn', /phone company/)}<${Gap} h=${10} />${pq('p-bask', /nail polish and lipstick are/)}</${Q}>`),
        page(html`
          <${Fig} name="ic-olap" head=${t('OLAP: turn the same data around', 'الـ OLAP: لف نفس الـ data')} />`, t('OLAP', 'الـ OLAP')),

        page(html`
          <${H1}>${t('You ask, OLAP answers', 'إنت تسأل والـ OLAP يجاوب')}</${H1}>
          <${Def}>${X('<b>OLAP (online analytical processing)</b>: software to <b>explore data from a number of different perspectives</b>.', 'الـ <b>OLAP</b>: software بيخليك <b>تستكشف الـ data من كذا زاوية</b>. اسمه الكامل:<span class="ltr">online analytical processing</span>')}</${Def}>
          ${S('<b>Leading OLAP vendors:</b>', 'أشهر <b>شركات الـ OLAP</b>:')}
          <${TB} ltr=${true} cols="1fr 1fr" rows=${[['Microsoft', 'Cognos'], ['SAP', 'Business Objects'], ['MicroStrategy', 'Applix'], ['Infor', 'Oracle']].map(r => [`<span style="color:var(--ink);font-weight:500">${r[0]}</span>`, r[1]])} />
          <${Grow} />
          <${Fireside} sub=${t('OLAP and Data Mining (the talk is ours)', 'الـ OLAP والـ Data Mining (الحوار من عندنا)')} />
          <${Chat} names=${['OLAP', 'Data mining']} lines=${A ? [[0, 'اسألني وأنا أجاوب. ماشي <b>من فوق لتحت</b>.'], [1, 'أنا بلاقي حاجات <b>محدش سأل عنها</b>. ماشي من تحت لفوق.']] : [[0, 'Ask me a question. I work <b>top-down</b>.'], [1, 'I find patterns <b>nobody asked about</b>. I work bottom-up.']]} />`),

        page(html`
          <${H2}>${t('Same purpose, opposite direction', 'نفس الهدف، واتجاه عكسي')}</${H2}>
          <${TB} cols="78px 1fr 1fr" head=${true} rows=${A ? [['المقارنة', 'الـ OLAP', 'الـ Data mining'], ['الهدف', 'تحليل الـ data واتخاذ القرار', 'تحليل الـ data واتخاذ القرار'], ['نوع التحليل', '<bdi dir="ltr"><b>Top-down</b>, query-driven</bdi>', '<bdi dir="ltr"><b>Bottom-up</b>, discovery-driven</bdi>'], ['مهارة الـ user', 'لازم يبقى <b>عارف كويس جدًا</b> الـ data وظروف الشغل بتاعها', 'لازم <b>يثق في الأدوات</b> إنها هتكشف فرضيات صحيحة ومفيدة']]
            : [['', 'OLAP', 'Data mining'], ['Purpose', 'Supports data analysis and decision making', 'Supports data analysis and decision making'], ['Type of analysis', '<b>Top-down, query-driven</b> data analysis', '<b>Bottom-up, discovery-driven</b> data analysis'], ['Skills of user', 'Must be <b>very knowledgeable</b> of the data and its business context', 'Must <b>trust in data-mining tools</b> to uncover valid and worthwhile hypotheses']]} />
          <${Hand} red=${true}>${t('query = top-down, discovery = bottom-up', 'سؤال = top-down، واكتشاف = bottom-up')}</${Hand}>`),

        page(html`
          <${H1}>${t('One database, many places', 'مكان واحد مش كفاية: database متوزعة')}</${H1}>
          <${Def}>${X('<b>Distributed database</b>: a database in which the data may be <b>spread across several smaller databases connected via telecommunications devices</b>.', 'الـ <b>distributed database</b>: الـ data فيها ممكن تبقى <b>متوزعة على كذا database أصغر، متوصلين بأجهزة اتصالات</b>.')}</${Def}>
          ${S('It gives corporations <b>more flexibility</b> in how databases are organized and used.', 'بتدّي الشركات <b>مرونة أكتر</b> في تنظيم الـ databases واستخدامها.')}
          ${S('<b>Slide example, a clothing manufacturer.</b> Computers at headquarters, the research and development center, the warehouse, and a company-owned retail store. All users can access the same distributed database <b>no matter where the data is actually stored</b>.', '<b>مثال السلايد مصنع هدوم.</b> فيه كمبيوترات في المقر الرئيسي، ومركز الأبحاث والتطوير، والمخزن، ومحل تابع للشركة. وأي user بيوصل لنفس الـ database <b>مهما كان مكان تخزين الـ data</b>.')}
          <${Def}>${X('<b>Replicated database</b>: holds a <b>duplicate set of frequently used data</b>.', 'الـ <b>replicated database</b>: فيها <b>نسخة مكررة من الـ data اللي بتتستخدم كتير</b>.')}</${Def}>
          <${Grow} />
          <${Hand} red=${true}>${t('distributed = spread, replicated = copied', 'الـ distributed متوزعة، والـ replicated منسوخة')}</${Hand}>`, t('Other database systems', 'أنواع تانية')),


        page(html`<${Q}>${pq('p-olap', /OLAP supports bottom-up/)}<${Gap} h=${10} />${pq('p-dist', /spread across several smaller/)}</${Q}>`),

        page(html`
          <${H2}>${t('The rest of the family', 'باقي العيلة')}</${H2}>
          <${TB} cols="104px 1fr" rows=${A ? [['Object-oriented database', 'بتخزن <b>الـ data ومعاها تعليمات معالجتها</b>. وبتستخدم <b>OODBMS</b> للـ user interface والتوصيل بالبرامج التانية'], ['ORDBMS', 'بيسمح لـ <b>third parties يضيفوا data types وعمليات جديدة</b>'], ['Visual databases', 'ممكن تتخزن في بعض الـ object-relational databases، أو في special-purpose systems'], ['Virtual database systems', 'شركات زي <b>IBM</b> بتطورها. كذا database مختلفة تشتغل كأنها واحدة ‡'], ['Spatial data technology', 'تخزين الـ data والوصول ليها <b>حسب الأماكن اللي بتوصفها</b>']]
            : [['Object-oriented database', 'Stores <b>both data and its processing instructions</b>. Uses an <b>OODBMS</b> to provide a user interface and connections to other programs'], ['ORDBMS', 'Lets <b>third parties add new data types and operations</b> to the database'], ['Visual databases', 'Can be stored in some object-relational databases or special-purpose database systems'], ['Virtual database systems', 'Being developed by companies such as <b>IBM</b>. Several databases work together as if they were one ‡'], ['Spatial data technology', 'Stores and accesses data <b>according to the locations it describes</b>']]} />
          <${Grow} />
          ${S('OODBMS = object-oriented DBMS. ORDBMS = object-<b>relational</b> DBMS.', 'الاختصارين بالكامل:<span class="ltr">OODBMS = object-oriented DBMS<br>ORDBMS = object-<b>relational</b> DBMS</span>')}`),

        page(html`
          <${Box} kind="pencil" title=${t('Name that database', 'سمّي الـ database')}>${S('Tap a type, then its description.', 'اضغط على النوع، وبعدين على وصفه.')}</${Box}>
          <${Match} id="m-type" left=${['Distributed', 'Replicated', 'Object-oriented', 'ORDBMS', 'Spatial']} right=${A ? ['حسب المكان اللي الـ data بتوصفه', 'نسخة مكررة من المستخدم كتير', 'الـ data ومعاها تعليمات معالجتها', 'متوزعة على databases أصغر', 'أطراف تالتة تضيف data types جديدة'] : ['Data by the locations it describes', 'A duplicate set of frequently used data', 'Data and its processing instructions', 'Spread across several smaller databases', 'Third parties add new data types']} answer=${[3, 1, 2, 4, 0]} />`),

        page(html`
          <${Dumb} qa=${A ? [
            ['الـ database والـ DBMS مش حاجة واحدة؟', 'لأ. الـ database هي البيانات المنظمة، والـ DBMS هو البرامج اللي بتديرها.'],
            ['الـ joining والـ linking مش نفس الكلام؟', 'قريبين. الـ joining بيجمع جدولين أو أكتر. والـ linking بيتعامل مع جداول بينها attribute مشترك عشان توصل من واحد للتاني.'],
            ['الـ data warehouse هي نفسها الـ database العادية؟', 'هي database برضه، بس بتجمع من مصادر كتير ومعمولة لدعم قرارات الإدارة.'],
            ['لو الـ OLAP والـ data mining هدفهم واحد، أفرّق إزاي؟', 'شوف مين بدأ. لو الـ user سأل يبقى OLAP، ولو الأداة اكتشفت يبقى data mining.']
          ] : [
            ['Aren\'t the database and the DBMS the same thing?', 'No. The database is the organized data. The DBMS is the group of programs that manipulates it.'],
            ['Aren\'t joining and linking the same?', 'They are close. Joining combines two or more tables. Linking works on tables that share a common attribute, to go from one to the other.'],
            ['Is a data warehouse just a normal database?', 'It is a database, but it holds information from many sources and is designed to support management decisions.'],
            ['If OLAP and data mining have the same purpose, how do I tell them apart?', 'Ask who starts. If the user asks, it is OLAP. If the tool discovers, it is data mining.']
          ]} />`, t('Questions and summary', 'أسئلة وخلاصة')),

        page(html`
          <${H2}>${t('Write it like an exam answer', 'اكتبها كأنك في الامتحان')}</${H2}>
          <${Hand}>${t('Our practice questions. Paper first, then tap.', 'أسئلة تدريب من عندنا. اكتب الأول، وبعدين اضغط.')}</${Hand}>
          ${S('<b>1.</b> Give three disadvantages of the database approach.', 'السؤال الأول: 3 عيوب للـ database approach.')}
          <${Reveal} id="w1">${S('More complexity; more difficult to recover from a failure; more expensive.', 'الإجابة:<span class="ltr">More complexity<br>More difficult to recover from a failure<br>More expensive</span>')}</${Reveal}>
          ${S('<b>2.</b> List the four basic functions of a DBMS.', 'السؤال التاني: الوظايف الأربعة للـ DBMS.')}
          <${Reveal} id="w2">${S('Providing user views; creating and modifying the database; storing and retrieving data; manipulating data and generating reports.', 'الإجابة:<span class="ltr">Providing user views<br>Creating and modifying the database<br>Storing and retrieving data<br>Manipulating data, generating reports</span>')}</${Reveal}>
          ${S('<b>3.</b> Who manages the Payroll project?', 'السؤال التالت: مين مدير project الـ Payroll؟')}
          <${Reveal} id="w3">${S('Payroll has dept. 257. Department 257 (Accounting) has manager SSN 005-10-6321. That is <b>Francine Johns</b>.', 'الـ Payroll قسمه 257، وده Accounting، والـ SSN بتاع مديره <bdi dir="ltr">005-10-6321</bdi>، يعني <b>Francine Johns</b>.')}</${Reveal}>`),

        page(html`
          <${Bullets} items=${A ? [
            'الـ <b>database</b> مجموعة data منظمة، والـ <b>DBMS</b> البرامج اللي بتديرها، والـ <b>DBA</b> الشخص المسؤول.', 'الترتيب:<span class="ltr">bits, characters, fields, records, files, databases</span>', 'الـ entity فئة، والـ attribute صفة، والـ data item قيمة. والـ <b>primary key</b> بيحدد الـ record بشكل فريد.', 'التقليدي ملفات لكل برنامج، والـ database approach مجموعة واحدة مشتركة. عيوبها: أعقد، وأصعب في الرجوع، وأغلى.', 'قبل البنا: content و access و logical structure و physical organization.', 'الـ logical design الأول، وبعده الـ physical عشان الأداء والتكلفة.', 'الـ selecting بيشيل صفوف، والـ projecting أعمدة، والـ joining بيجمع، والـ linking بيمشي بالمشترك.'
          ] : [
            '<b>Database</b> = organized data, <b>DBMS</b> = the programs, <b>DBA</b> = the person.', 'Bits, characters, fields, records, files, databases.', 'Entity = class, attribute = characteristic, data item = value. A <b>primary key</b> identifies the record <b>uniquely</b>.', 'Traditional = separate files per program. Database approach = one shared pool, but more complex, harder to recover, more expensive.', 'Before building: content, access, logical structure, physical organization.', 'Logical design first, then physical design for performance and cost.', 'Selecting drops rows, projecting drops columns, joining combines, linking follows a common attribute.'
          ]} />`),

        page(html`
          <${Bullets} items=${A ? [
            'الـ <b>schema</b> وصف الـ database كلها، والـ <b>DDL</b> بتعرّف، والـ <b>DML</b> بتتعامل مع الـ data، والـ <b>data dictionary</b> وصف مفصل.', 'الـ <b>SQL</b> لغة الاستعلام القياسية من ANSI.', 'الـ LAP بين اللي بيطلب والـ DBMS، والـ PAP بين الـ DBMS والـ storage.', 'الأنواع: flat file و single user و multiple user.', 'الـ <b>warehouse</b>: مصادر، وسحب، وتنضيف، وتخزين، وأدوات تحليل، و end user. والـ <b>mart</b> جزء منها.', 'الـ <b>OLAP</b> ماشي top-down بسؤال، والـ <b>data mining</b> ماشي bottom-up باكتشاف.', 'الـ distributed متوزعة، والـ replicated منسوخة.', 'الـ <b>BI</b>: معلومات صح وكفاية، في وقتها، وبشكل ينفع.'
          ] : [
            '<b>Schema</b> describes the entire database, <b>DDL</b> defines, <b>DML</b> manipulates, the <b>data dictionary</b> details all the data.', '<b>SQL</b>: the ANSI standard query language.', 'LAP: between what asks and the DBMS. PAP: between the DBMS and storage.', 'Types: flat file, single user, multiple user.', '<b>Warehouse</b>: sources, extraction, cleanup, warehouse, query tools, end users. A <b>mart</b> is a subset.', '<b>OLAP</b> is top-down and query-driven. <b>Data mining</b> is bottom-up and discovery-driven.', 'Distributed = spread. Replicated = duplicated.', '<b>BI</b>: enough of the right information, timely and usable.'
          ]} />`),

        page(html`
          <div className="hf-end">
            <${H1}>${t('Query complete', 'الاستعلام خلص')}</${H1}>
            <${P}>${t('Now store it for good: practise until it comes back on its own.', 'دلوقتي خزّنها صح: اتمرن لحد ما ترجعلك لوحدها.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [5], t: Date.now() } }}>${t('Take the Lecture 5 quiz', 'حل كويز المحاضرة 5')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 5, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 5, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
