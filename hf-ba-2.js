// Head First chapter for Business Administration Lecture 2 (built on hf.js), English + Egyptian Arabic, same pages in both.
// The Evolution of Management Thought: the three schools and their comparison table, Taylor, Fayol, Weber, Mayo and Hawthorne, McGregor's X and Y, contingency,
// decision making and the open system, the historical background, the periods and all the scholars.
// Every fact comes from the lecture's notes; analogies, scenes and factory numbers marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.ba = H.chapters.ba || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-ba2')) {
    const s = document.createElement('style'); s.id = 'hf-css-ba2';
    s.textContent = `
.hfb .hf-ba2-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-ba2-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-ba2-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-ba2-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-ba2-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-ba2-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-ba2-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-ba2-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-ba2-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-ba2-two p{ margin:0; font-size:13.5px; line-height:1.32; color:var(--ink); } .hf-ar .hf-ba2-two p{ line-height:1.52; }
.hfb .hf-ba2-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:b2; }
.hfb .hf-ba2-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.34; color:var(--ink); counter-increment:b2; }
.hfb .hf-ba2-ol li::before{ content:counter(b2); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-ba2-ol li{ padding-left:0; padding-right:26px; line-height:1.55; } .hf-ar .hf-ba2-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-ba2-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:8px; background:var(--paper); }
.hfb .hf-ba2-tabs{ display:flex; gap:4px; }
.hfb .hf-ba2-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-ba2-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-ba2-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-ba2-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-ba2-scn{ margin:0; min-height:76px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-ba2-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); font-size:14.5px; line-height:1.6; }
.hfb .hf-ba2-pick{ display:grid; gap:4px; }
.hfb .hf-ba2-pick button{ font:600 13.5px/1.2 var(--body); min-height:34px; padding:4px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:left; }
.hfb .hf-ba2-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-ba2-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-ba2-pick button b{ display:inline-block; width:22px; color:var(--hf-k); }
.hfb .hf-ba2-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:54px; } .hf-ar .hf-ba2-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-ba2-flow{ display:grid; grid-template-columns:1fr 14px 1fr 14px 1fr; align-items:stretch; }
.hfb .hf-ba2-flow > div{ border:1.6px solid var(--hf-k); border-radius:8px; padding:6px; text-align:center; font-size:13.5px; line-height:1.3; color:var(--ink); }
.hfb .hf-ba2-flow > div b{ display:block; font:800 13.5px/1.2 var(--body); color:var(--hf-k); margin-bottom:3px; }
.hfb .hf-ba2-flow > i{ align-self:center; text-align:center; font-style:normal; color:var(--hf-k); }
.hf-ar .hf-ba2-flow > div{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; } .hf-ar .hf-ba2-flow > div b{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-ba2-ten{ columns:2; column-gap:12px; margin:0; padding:0; list-style:none; } .hfb .hf-ba2-ten li{ break-inside:avoid; font-size:13.5px; line-height:1.32; color:var(--ink); padding:3px 0; border-bottom:1px solid var(--hf-grey2); } .hf-ar .hf-ba2-ten li{ line-height:1.5; } .hfb .hf-ba2-ten b{ color:var(--hf-k); }
.hfb .hf-ba2-rec{ display:grid; grid-template-columns:1fr 1fr; gap:4px; direction:ltr; }
.hfb .hf-ba2-rec button{ display:grid; grid-template-columns:20px 1fr; gap:4px; align-items:center; text-align:left; font:600 13px/1.18 var(--body); min-height:36px; padding:3px 6px; border-radius:6px; border:1.5px dashed var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-ba2-rec button.k{ border-style:solid; border-color:var(--hf-k); color:var(--ink); } .hfb .hf-ba2-rec button i{ font:800 13px/1 var(--body); color:var(--hf-k); font-style:normal; }
.hfb .hf-ba2-chain{ display:grid; gap:2px; justify-items:center; direction:ltr; } .hfb .hf-ba2-chain span{ border:1.6px solid var(--hf-k); border-radius:99px; padding:4px 14px; font:700 14px/1.25 var(--body); color:var(--ink); background:var(--paper); } .hfb .hf-ba2-chain span:last-child{ background:var(--hf-k); color:var(--paper); } .hfb .hf-ba2-chain i{ font-style:normal; line-height:1; color:var(--hf-k); }
`;
    document.head.appendChild(s);
  }

  // Whose idea is it? six scenes of our own, six names
  const WHO = ['Frederick Taylor', 'Henri Fayol', 'Max Weber', 'Elton Mayo', 'Douglas McGregor', 'Contingency (Burns, Stalker, Thompson)'];
  const SCN = [
    { a: 3, en: 'A strong worker could do much more, but he keeps to the amount his group accepts.', ar: 'عامل قوي يقدر ينتج أكتر بكتير، بس بيمشي على الكمية اللي مجموعته راضية بيها.', w: 'social norms, not physical capacity, decide the amount of work.', wa: 'أعراف المجموعة هي اللي بتحدد كمية الشغل، مش القدرة الجسدية.' },
    { a: 0, en: 'With a watch in his hand he studies every movement of a worker, looking for one method to teach everybody.', ar: 'ماسك ساعة وبيدرس كل حركة للعامل، عشان يطلّع طريقة واحدة يعلّمها للكل.', w: 'time and motion study, to reach the One Best Way.', wa: 'دي الـ time and motion study عشان يوصل للـ One Best Way.' },
    { a: 5, en: '"New team? Exact orders. Experts? Let them choose. Ask me about the case first."', ar: 'مدير بيقول: لو الفريق جديد أدّيهم أوامر واضحة، ولو خبراء أسيبهم يختاروا. قولّي الأول الموقف إيه.', w: 'the best method depends on the situation.', wa: 'أحسن طريقة بتتحدد حسب الموقف.' },
    { a: 2, en: 'Higher offices supervise the lower ones, and every action is kept in a written file.', ar: 'المكاتب الأعلى بتشرف على الأقل، وكل حاجة محفوظة في ملف مكتوب.', w: 'office hierarchy and written documents are principles 2 and 3 of bureaucracy.', wa: 'التدرج الوظيفي والمستندات المكتوبة هم المبدأ التاني والتالت للبيروقراطية.' },
    { a: 4, en: 'Two managers have the same employees. One sees lazy people, the other sees people who enjoy their work.', ar: 'مديرين عندهم نفس الموظفين. واحد شايفهم كسالى، والتاني شايفهم مستمتعين بشغلهم.', w: 'Theory (X) and Theory (Y) are the perceptions managers hold.', wa: 'نظرية X ونظرية Y هم نظرة المدير للموظفين.' },
    { a: 1, en: 'His list starts with division of work, ends with initiative, and has fourteen lines.', ar: 'عنده قايمة أولها تقسيم العمل وآخرها المبادرة، وفيها 14 سطر.', w: 'the fourteen principles of management.', wa: 'دي مبادئ الإدارة الـ 14.' }
  ];
  function WhoGame() {
    const ar = useAr(), [k, setK] = H.K.useSlot('who:k', 0), [pick, setPick] = H.K.useSlot('who', {});
    const s = SCN[k], p = pick[k], right = SCN.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-ba2-game hf-in">
      <div className="hf-ba2-tabs" dir="ltr" role="group" aria-label="Scenes">${SCN.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Scene ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-ba2-scn">${ar ? s.ar : s.en}</p>
      <div className="hf-ba2-pick" dir="ltr">${WHO.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-ba2-fb">${p == null ? (ar ? 'الفكرة دي بتاعة مين؟' : 'Whose idea is this?') : ar ? (p === s.a ? 'صح! ' : 'مش هو. الإجابة اللي بالأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not him. The green one: ') + s.w}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % SCN.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>
        <button className="hf-btn" onClick=${() => { const n = {}; SCN.forEach((x, j) => { n[j] = x.a; }); setPick(n); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button>
        ${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / 6</bdi></span>`}</div></div>`;
  }

  // Say Fayol's list from memory, then tap to check
  const FAY = ['Division of work', 'Authority and responsibility', 'Discipline', 'Unity of command', 'Unity of direction', 'Subordination of personal interest', 'Remuneration', 'Centralization', 'Scalar chain', 'Order', 'Equity', 'Stability of tenure', 'Span of cooperation', 'Initiative'];
  function Recall() {
    const ar = useAr(), [open, setOpen] = H.K.useSlot('fay', []);
    return html`<div className="hf-ba2-game hf-in"><div className="hf-ba2-rec">${FAY.map((f, j) => { const on = open.includes(j); return html`<button key=${j} className=${on ? 'k' : ''} aria-label=${on ? f : 'Principle ' + (j + 1) + ', hidden'} onClick=${() => setOpen(on ? open.filter(x => x !== j) : open.concat(j))}><i>${j + 1}</i>${on ? f : f[0] + ' . . .'}</button>`; })}</div>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setOpen(FAY.map((_, j) => j))}>${ar ? 'ورّيني الكل' : 'Show all'}</button><button className="hf-btn" disabled=${!open.length} onClick=${() => setOpen([])}>${ar ? 'خبّي الكل' : 'Hide all'}</button><span className="hf-score"><bdi dir="ltr">${open.length} / 14</bdi></span></div></div>`;
  }

  H.chapters.ba[2] = {
    title: 'The Evolution of Management Thought', kicker: 'Chapter 2', run: 'management thought',
    ar: { title: 'تطور الفكر الإداري', kicker: 'الفصل 2', run: 'تطور الفكر الإداري' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 2), arL = (window.AR && window.AR.ba && window.AR.ba.lectures && window.AR.ba.lectures[2]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without)
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false);
      const page = (el, sec) => ({ el, sec });
      const OL = ({ items }) => html`<ol className="hf-ba2-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
      const Ten = ({ items }) => html`<ul className="hf-ba2-ten hf-in">${items.map((x, i) => html`<li key=${i}><b>${i + 1}.</b> ${T(x)}</li>`)}</ul>`;
      const TB = ({ cols, rows, head }) => html`<div className="hf-ba2-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(A && /^[A-Z]/.test(c) ? L(c) : c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-ba2-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${T(a[1])}</p></div><div><b className="t">${T(b[0])}</b><p>${T(b[1])}</p></div></div>`;
      const Chain = ({ items }) => html`<div className="hf-ba2-chain hf-in">${items.map((x, i) => [i ? html`<i key=${'i' + i}>↓</i>` : null, html`<span key=${i}>${x}</span>`])}</div>`;
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const L = s => '<bdi dir="ltr" style="white-space:nowrap">' + s + '</bdi>';
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('A small factory. The workers are slow today. What will you change first: the <b>work</b>, the <b>workers</b>, or the way you deal with the <b>world outside</b>?', 'مصنع صغير، والعمال شغلهم بطيء النهارده. هتغيّر إيه الأول: <b>الشغل</b> نفسه، ولا تهتم <b>بالعمال</b>، ولا تبص <b>للعالم اللي بره</b>؟')}</${Box}>
          <${P} small=${true}>${X('Remember your answer. Three groups of thinkers gave three different answers, and each one forgot something. That is the whole chapter.', 'افتكر إجابتك. فيه تلات مجموعات من المفكرين جاوبوا تلات إجابات مختلفة، وكل واحدة منهم نسيت حاجة. هو ده الفصل كله.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">${t('book', 'كتاب')}</span><span>${t('Marked "book": it is in the course book, not on the slides. Learn the slides first.', 'المكتوب عليه "من الكتاب" موجود في الكتاب ومش في الـ slides. ذاكر الـ slides الأول.')}</span></div>
            <div className="row"><span className="hf-hand">${t('ours', 'مننا')}</span><span>${t('Examples marked "ours" are not from the slides or the book.', 'الأمثلة المكتوب عليها "من عندنا" مش من الـ slides ولا الكتاب.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Tap the page edges, swipe, or use the arrow keys.', 'اضغط على طرف الصفحة، أو اسحب، أو استخدم الأسهم.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">2</span><span className="t">${A ? html`الفصل التاني<br/>تطور الفكر` : html`Chapter two<br/>Management thought`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Work, Workers, World', 'الشغل، والعمال، والعالم اللي بره')}</${H1}></div>
          <${Talk} who="mgr">${X('Just tell me the <b>one best way</b> to manage.', 'قولّي بس <b>أحسن طريقة واحدة</b> للإدارة.')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Best for the <b>work</b>? For the <b>people</b>? Or for this <b>situation</b>?', 'أحسن طريقة <b>للشغل</b>؟ ولا <b>للناس</b>؟ ولا <b>للموقف</b> ده؟')}</${Talk}>
          <${P} small=${true}>${X('In this chapter you will:', 'في الفصل ده هتقدر:')}</${P}>
          <${OL} items=${A ? ['تفرّق بين <b>المدارس التلاتة</b>.', 'تعرف إسهامات علماء الـ <b>Classical School</b>.', 'تعرف إسهامات علماء الـ <b>Behavioral School</b>.', 'تشرح شوية من نظريات الـ <b>Contemporary Developments</b>.'] : ['distinguish the main differences between the <b>three schools</b>', 'identify the contributions of major scholars in the <b>Classical School</b>', 'determine the contributions of famous scholars in the <b>Behavioral School</b>', 'explain some of the broad theories of the <b>Contemporary Developments School</b>']} />`, t('Three schools', 'المدارس التلاتة')),

        page(html`
          <${H1}>${t('Where did it begin?', 'بدأت منين؟')}</${H1}>
          <${Def}>${X('The formal study of management began as a part or reflection of the <b>"Industrial Revolution"</b>.', 'الدراسة الرسمية للإدارة بدأت كجزء أو انعكاس <b>للثورة الصناعية</b>.<span class="ltr">"Industrial Revolution"</span>')}</${Def}>
          <${Hand} arrow="up">${t('the book adds: from 100 to 120 years only', 'الكتاب بيقول: من 100 لـ 120 سنة بس')}</${Hand}>
          <${P} small=${true}>${X('Then the thinking was grouped into <b>three schools</b>:', 'وبعدها الفكر الإداري اتقسم على <b>تلات مدارس</b>:')}</${P}>
          <${TB} cols="auto 1fr" rows=${A ? [['1', 'مدرسة الـ <b>Classical</b>'], ['2', 'مدرسة الـ <b>Behavioral</b>'], ['3', 'مدرسة الـ <b>Contemporary Developments</b> (الفكر الإداري الحديث)']] : [['1', '<b>Classical</b> School'], ['2', '<b>Behavioral</b> School'], ['3', '<b>Contemporary Developments</b> School (modern management thought)']]} />
          <${Grow} />
          <${Box} kind="watch">${S('Which revolution? Only the <b>industrial</b> one. Not communication, not knowledge, not Russian.', 'أنهي ثورة؟ <b>الصناعية</b> بس. مش الاتصالات، ولا المعرفة، ولا الروسية.')}</${Box}>`),

        page(html`<${Box} kind="exam">${mq('e-rev', /reflection of the:$/)}<${Gap} h=${10} />${mq('e-com', /Communication and Information Revolution/)}</${Box}>`),
        page(html`<${Fig} name="ba-schools" head=${t('The diagram on slide 4', 'الرسمة اللي في slide 4')} />`),

        page(html`
          <${H2}>${t('One box, two homes', 'مربع واحد وليه بيتين')}</${H2}>
          <${Two} a=${[t('The slide', 'الـ slide'), t('Decision Making Theory is drawn under <b>Behavioral</b>.', 'حاطة الـ Decision Making Theory تحت الـ <b>Behavioral</b>.')]} b=${[t('The book', 'الكتاب'), t('Herbert Simon and Chester Barnard are under <b>Contemporary Developments</b> (pp. 117-118).', 'حاطط Herbert Simon وزميله Chester Barnard تحت الـ <b>Contemporary Developments</b> (صفحة 117 و118).')]} />
          <${P} small=${true}>${X('If the question follows the slide diagram, answer <b>Behavioral</b>.', 'لو السؤال على رسمة الـ slide، جاوب <b>Behavioral</b>.')}</${P}>
          <${Box} kind="exam">${mq('e-among', /Among the theories of the behavioral/)}</${Box}>`),

        page(html`
          <${H1}>${t('The table they love', 'الجدول اللي بيحبوه')}</${H1}>
          <${P} small=${true}>${X('It is the most examined table of the lecture. Learn it <b>word for word</b>. Row 1 and the first half of row 2:', 'ده أكتر جدول بييجي في الامتحان من المحاضرة. احفظه <b>بالنص</b>. الصف الأول ونص التاني:')}</${P}>
          <${TB} cols="auto 1fr 1.15fr" head=${true} rows=${A ? [['', 'التركيز (Focus)', 'الافتراض (Assumption)'], ['Classical', 'الشغل والإنتاج <bdi dir="ltr">(work)</bdi>', 'إنسان <b>rational</b> (عقلاني)، احتياجاته مادية وجسدية'], ['Behavioral', 'العمال والناس <bdi dir="ltr">(workers)</bdi>', 'إنسان <b>social</b> (اجتماعي)، احتياجاته نفسية واجتماعية'], ['Contem-<br>porary', 'البيئة الخارجية', 'المنظمة نظام مفتوح <bdi dir="ltr">(open system)</bdi>، والنجاح حسب الموقف']] : [['', 'Focus', 'Assumption'], ['Classical', 'Focused on <b>work</b> (production).', 'Man is <b>rational</b> and has his own <b>financial and physical</b> needs.'], ['Behavioral', 'Focused on <b>workers</b> (people).', 'Man is <b>social</b> and has his own <b>psychological and social</b> needs.'], ['Contem-<br>porary', 'Focused on <b>external environment</b>.', 'Any organization is an <b>open system</b>. The organizational success depends on the <b>situation</b>.']]} />
          <${Grow} />
          <${P} small=${true}>${X('<b>Open system</b> here means an interdependence relationship between the organization and its external environment.', 'كلمة <b>open system</b> هنا معناها علاقة اعتماد متبادل بين المنظمة وبيئتها الخارجية.')}</${P}>
          <${Hand} red=${true}>${t('Our trick: rational money man, social friendly man', 'حيلة من عندنا: rational مع الفلوس، و social مع الصحاب')}</${Hand}>`, t('The comparison table', 'جدول المقارنة')),

        page(html`
          <${H2}>${t('How do we get more productivity?', 'نزوّد الإنتاجية إزاي؟')}</${H2}>
          <${Two} a=${['Classical', t('Improving <b>financial and physical conditions</b> of work<br>• <b>Division of labor</b><br>• <b>Time and motion study</b>', 'تحسين <b>الظروف المادية والجسدية</b> للشغل<br>• تقسيم العمل <bdi dir="ltr">(division of labor)</bdi><br>• دراسة الوقت والحركة <bdi dir="ltr">(time and motion study)</bdi>')]} b=${['Behavioral', t('Improving <b>psychological and social conditions</b> of work<br>• <b>Job enlargement</b><br>• <b>Motivation</b>', 'تحسين <b>الظروف النفسية والاجتماعية</b> للشغل<br>• توسيع الوظيفة <bdi dir="ltr">(job enlargement)</bdi><br>• التحفيز <bdi dir="ltr">(motivation)</bdi>')]} />
          <${Box} kind="watch">${S('These two look alike. ‡<br><b>Division of labor:</b> split the job into small parts, each worker repeats one part.<br><b>Job enlargement:</b> give the worker more tasks at the same level, so the job is less boring.', 'الاتنين دول بيتلخبطوا في بعض. ‡<br>الـ <b>division of labor</b>: تقسّم الشغلانة لأجزاء، وكل عامل يكرر جزء واحد.<br>الـ <b>job enlargement</b>: تدي العامل مهام أكتر في نفس المستوى، عشان الشغل مايبقاش ممل.')}</${Box}>
          <${Grow} />
          <${Talk} who="cust">${X('I tighten the same screw all day. Give me <b>job enlargement</b>!', 'أنا بربط نفس المسمار طول اليوم. عايز <b>job enlargement</b>!')}</${Talk}>`),

        page(html`
          <${H2}>${t('What was wrong with each one?', 'العيب في كل مدرسة إيه؟')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['Classical', 'عاملت الناس كأنهم <b>مكن</b>، وشافت الحوافز المالية أهم حاجة بتحفّز الناس.<span class="ltr">"dealt with people as machines"</span>'], ['Behavioral', 'ركزت على المتغيرات <b>الداخلية</b>، وأهملت <b>البيئة الخارجية</b>.<span class="ltr">"focused on the internal variables"</span>'], ['Contem-<br>porary', 'أهملت <b>الكفاءة والسلطة</b> جوه المنظمة.<span class="ltr">"ignored the efficiency and power considerations"</span>']] : [['Classical', 'Dealt with people as <b>machines</b>, and considered the <b>financial incentives</b> as the most important factor which motivates people to perform their work.'], ['Behavioral', 'Focused on the <b>internal variables</b> of the organization, and ignored (neglected) the variables of the <b>external environment</b>.'], ['Contem-<br>porary', 'Ignored the <b>efficiency and power considerations</b> inside the organization.']]} />
          <${Talk} who="lens" >${X('None of the three is complete alone. New thoughts <b>supplement</b> the old ones.', 'مفيش مدرسة كاملة لوحدها. الأفكار الجديدة <b>بتكمّل</b> القديمة.')}</${Talk}>
          <${Grow} />
          <${Box} kind="watch">${S('The question names one school and offers the criticism of the <b>other two</b>. Use the focus: looked at <b>work</b>, forgot the <b>human</b>. Looked <b>inside</b>, forgot the <b>outside</b>. Looked <b>outside</b>, forgot the <b>inside</b>.', 'السؤال بيقول اسم مدرسة ويحط لك نقد <b>المدرستين التانيين</b>. اربطه بالتركيز: بصّت <b>للشغل</b> فنسيت <b>الإنسان</b>. بصّت <b>جوه</b> فنسيت <b>بره</b>. بصّت <b>بره</b> فنسيت <b>جوه</b>.')}</${Box}>`),

        page(html`<${Fig} name="ba-look-forgot" head=${t('Tap a school: what does it see?', 'اضغط على مدرسة: شايفة إيه؟')} />`),

        page(html`
          <${Box} kind="pencil" title=${t('Which school says it?', 'مين اللي بيقول كده؟')}>${S('C = Classical, B = Behavioral, D = Contemporary Developments.', 'الحروف: C يعني Classical، و B يعني Behavioral، و D يعني Contemporary Developments.')}</${Box}>
          <${Sort} id="sch" bins=${[['C', 'Classical'], ['B', 'Behavioral'], ['D', 'Contemporary']]} items=${A ? [
            ['الإنسان اجتماعي', 1], ['دراسة الوقت والحركة', 0], ['النجاح حسب الموقف', 2], ['أهملت البيئة الخارجية', 1], ['عاملت الناس كأنهم مكن', 0], ['أهملت الكفاءة والسلطة جوه المنظمة', 2], ['توسيع الوظيفة والتحفيز', 1], ['الإنسان عقلاني', 0]
          ] : [
            ['Man is social', 1], ['Time and motion study', 0], ['Success: the situation', 2], ['Neglected the external environment', 1], ['Dealt with people as machines', 0], ['Ignored efficiency and power inside', 2], ['Job enlargement and motivation', 1], ['Man is rational', 0]
          ]} />`),

        page(html`
          <${Fireside} sub=${t("Tonight's talk: what makes people work more? (the voices are ours, the ideas are the lecture's)", 'كلام الليلة: إيه اللي بيخلي الناس تنتج أكتر؟ (الحوار من عندنا، والأفكار من المحاضرة)')} />
          <${Chat} names=${['Classical', 'Behavioral']} lines=${A ? [
            [0, 'الإنسان <b>عقلاني</b>. ادفع كويس وحسّن المكان، هينتج.'], [1, 'والإنسان كمان <b>اجتماعي</b>. مين زمايله؟ ومين بيشرف عليه؟'],
            [0, 'أنا بقسّم الشغل وبحسب كل <b>حركة</b>.'], [1, 'وعشان كده الناس بتقول عليك بتعاملهم كأنهم <b>مكن</b>!'],
            [0, 'وإنت بتبص <b>جوه</b> المنظمة بس.'], [1, 'عندك حق. <b>البيئة الخارجية</b> أنا أهملتها.']
          ] : [
            [0, 'Man is <b>rational</b>. Pay well, improve the place, and he will produce.'], [1, 'Man is also <b>social</b>. Who are his colleagues? Who supervises him?'],
            [0, 'I divide the work and time every <b>motion</b>.'], [1, 'And that is why they say you deal with people as <b>machines</b>!'],
            [0, 'And you look only <b>inside</b> the organization.'], [1, 'True. I neglected the <b>external environment</b>.']
          ]} />
          <${Grow} />
          <${Talk} who="cust" think=${true}>${X('Hello? We are out here. Is anybody looking?', 'إحنا هنا بره! حد شايفنا؟')}</${Talk}>`),

        page(html`
          <${H2}>${t('Focus: did it stick?', 'التركيز: ثبت معاك؟')}</${H2}>
          <${Box} kind="exam">${mq('e-foc', /School" focused on:/)}<${Gap} h=${10} />${mq('e-ext', /contemporary developments school focused on the external/)}</${Box}>`, t('Exam corner: the table', 'ركن الامتحان: الجدول')),
        page(html`<${Box} kind="exam">${mq('e-ras', /According to the "Classical School" assumptions/)}<${Gap} h=${10} />${mq('e-clx', /classical school focused on the external/)}</${Box}>`),
        page(html`<${Box} kind="exam">${mq('e-rab', /is the main assumption of the/)}</${Box}>
          <${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${pq('p-case', /the method depends on the case/)}</${Box}>`),
        page(html`<${Box} kind="exam">${mq('e-crb', /criticisms of the "Behavioral School"/)}</${Box}>`),
        page(html`<${Box} kind="exam">${mq('e-crc', /criticisms of the “Classical School” in management/)}</${Box}>`),
        page(html`<${Box} kind="exam">${mq('e-mac', /criticisms of the behavioral school in management is that it dealt/)}</${Box}>
          <${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${pq('p-con', /criticism of the Contemporary/)}</${Box}>`),

        page(html`
          <${H1}>${t('Frederick Taylor', 'العالم Frederick Taylor')}</${H1}>
          <${Def}>${X('<b>"The Father of Scientific Management"</b> (1856-1915). Classical School.', 'لقبه <b>أبو الإدارة العلمية</b>، من مدرسة الـ Classical.<span class="ltr">"The Father of Scientific Management" (1856-1915)</span>')}</${Def}>
          <${P} small=${true}>${X('He emphasized the use of <b>scientific method</b> in performing work, "time and motion study", in order to reach the "One Best Way", that would help the organization in achieving maximum productivity.', 'ركّز على استخدام <b>الأسلوب العلمي</b> في تنفيذ الشغل، عن طريق الـ time and motion study، عشان يوصل للـ One Best Way، ودي بتساعد المنظمة توصل لأقصى إنتاجية.')}</${P}>
          <${Chain} items=${['scientific method', 'time and motion study', 'One Best Way', 'maximum productivity']} />
          <${Grow} />
          <${Talk} who="dev" think=${true}>${X('So "One Best Way" is one fixed method for a job, taught to everybody.', 'يعني الـ One Best Way طريقة واحدة ثابتة للشغلانة، والكل بيتعلمها.')}</${Talk}>`, t('Taylor', 'العالم Taylor')),

        page(html`<${Fig} name="ba-motion" head=${t('Your turn with the watch', 'دورك تمسك الساعة')} />`),
        page(html`
          <${Box} kind="watch">${S('They keep the title and swap the <b>name</b>.', 'بيسيبوا اللقب ويبدّلوا <b>الاسم</b>.')}</${Box}>
          <${Box} kind="exam">${mq('e-tay', /^Frederick Taylor is referred to as:/)}<${Gap} h=${10} />${mq('e-tfh', /Taylor is referred to as the "Father of Human/)}</${Box}>`),
        page(html`<${Box} kind="exam">${mq('e-sim', /Herbert Simon is referred/)}</${Box}>
          <${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${pq('p-tay', /measures how long each movement/)}</${Box}>`),

        page(html`
          <${H2}>${t('Taylor in the book', 'كلام الكتاب عن Taylor')}</${H2}>
          <${P} small=${true}>${X('Followers who refined and popularized his ideas: <b>Henry Gantt, the Gilbreths and Emerson</b>. (The book prints "Gilberths". ‡)', 'اللي طوّروا أفكاره ونشروها: <b>Henry Gantt</b> والـ <b>Gilbreths</b> ومعاهم <b>Emerson</b>. (الكتاب كاتبها Gilberths. ‡)')}</${P}>
          <${P} small=${true}><b>${t('Four underlying principles', 'أربع مبادئ أساسية')}</b></${P}>
          <${OL} items=${A ? ['تكوين <b>علم حقيقي</b> للشغل', '<b>اختيار</b> العمال بطريقة علمية', '<b>تعليمهم وتطويرهم</b> بطريقة علمية', '<b>تعاون وثيق</b> بين الإدارة والعمال'] : ['the development of a <b>true science</b>', 'the <b>scientific selection</b> of the workers', 'their scientific <b>education and development</b>', '<b>intimate cooperation</b> between management and their men']} />
          <${Grow} />
          <${P} small=${true}>${X('<b>His contribution:</b> a rational approach for solving organizational problems, and a great deal to the <b>professionalization</b> of management. New ideas: time and motion studies, scientific selection of workers, work design, and one best way for doing a job.', 'إسهامه: <b>أسلوب عقلاني</b> لحل مشاكل المنظمة، وإن الإدارة بقت <b>مهنة احترافية</b>. أفكاره الجديدة: دراسة الوقت والحركة، والاختيار العلمي للعمال، وتصميم الشغل، والـ one best way.')}</${P}>
          <${Hand}>${t('they fit all other business units, not only industrial ones', 'أفكاره تنفع في أي business، مش المصانع بس')}</${Hand}>`),

        page(html`
          <${H2}>${t('His philosophy: five points (book)', 'فلسفته خمس نقط (من الكتاب)')}</${H2}>
          <${OL} items=${A ? ['الوصول <b>لأحسن طريقة واحدة</b> لكل شغلانة. المعايير بتتحدد علميًا، واللي ينتج فوق المعيار ياخد <b>أجر تشجيعي</b>. ولازم job analysis وتوحيد للأدوات والمعدات والماكينات.', '<b>اختيار</b> العمال علميًا، وتطويرهم <b>بتدريب</b> مناسب.', 'إدارة <b>بأسلوب علمي</b>: بحث وتجارب في كل مجالات الشغل.', '<b>تعاون قريب</b> بين المديرين والعمال، عشان نتايج وتفاهم أحسن.', 'إزالة <b>التعارض</b> بين الطرق والناس.'] : ['The development of <b>"one best way"</b> of doing a job. Standards are decided scientifically, and <b>incentive wages</b> are paid for all production above the standard. Job analysis and <b>standardization</b> of tools, equipment, machinery are required.', '<b>Scientific selection</b> of workers and their development through proper <b>training</b>.', '<b>Scientific approach</b> by management: investigation and experiments in all fields of work activity.', '<b>Close cooperation</b> of managers and workers, for better results and understandings.', 'Elimination of <b>conflict between methods and men</b>.']} />
          <${Grow} />
          <${Talk} who="cust">${X('A new method? I liked the old one!', 'طريقة جديدة؟ أنا كنت مرتاح في القديمة!')}</${Talk}>
          <${Talk} who="mgr" flip=${true}>${X("Taylor's answer to resistance: give workers an opportunity to <b>earn more wages</b>.", 'حل Taylor للمقاومة: ادي العمال فرصة <b>يكسبوا أكتر</b>.')}</${Talk}>`),

        page(html`
          <${H2}>${t('Ten complaints (book)', 'عشر انتقادات (من الكتاب)')}</${H2}>
          <${P} small=${true}>${X('From employers, workers, trade unions and theorists:', 'من أصحاب الشغل والعمال والنقابات والمنظّرين:')}</${P}>
          <${Ten} items=${A ? ['محتاجة استثمار ضخم', 'التغيير المفاجئ ممكن يلخبط الشغل', 'مش مناسبة للوحدات الصغيرة', 'فوايدها بعد مدة طويلة', 'مصاريف إضافية كبيرة', 'حمل تقيل على العمال', 'بتقلل المبادرة عند العمال', 'احتمال بطالة', 'استغلال للعمال', 'ممكن تأثر بالسلب على وحدة العمال'] : ['Huge investment required', 'Sudden change may disturb existing working arrangements', 'Unsuitable to small units', 'Benefits after a long period', 'Huge overhead expenses required', 'Heavy burden on workers', 'Reducing initiative among workers', 'Possibility of unemployment', 'Exploitation of workers', 'Possible adverse effects on workers unity']} />
          <${Grow} />
          <${Box} kind="relax">${S('The book defends him: this criticism "is not based on sound reasoning". The investment is huge, but it is likely to give a <b>greater return</b> in due course, and scientific management <b>brings down the cost</b>, so it enhances the profits.', 'الكتاب بيدافع عنه وبيقول إن النقد ده مش مبني على منطق سليم. الاستثمار كبير، بس غالبًا هيرجّع <b>عائد أكبر</b> مع الوقت، والإدارة العلمية <b>بتقلل التكلفة</b> فالأرباح بتزيد.')}</${Box}>`),

        page(html`
          <${H1}>${t('Henri Fayol (book)', 'العالم Henri Fayol (كتاب)')}</${H1}>
          <${Def}>${X('<b>Father of the modern theory of general and industrial management</b> (1841-1925), recognized as the founder of modern management theory.', '<b>أبو النظرية الحديثة للإدارة العامة والصناعية</b>، ومعروف كمؤسس نظرية الإدارة الحديثة.<span class="ltr">"father of the modern theory of general and industrial management" (1841-1925)</span>')}</${Def}>
          <${P} small=${true}>${X('An engineer who became chief executive of a <b>coal mining</b> company. His book: <i>General and Industrial Management</i>, in French in <b>1916</b>, translated into English in <b>1930</b>.', 'مهندس بقى chief executive في شركة <b>مناجم فحم</b>. نشر كتابه بالفرنساوي سنة <bdi dir="ltr">1916</bdi>، واترجم للإنجليزي سنة <bdi dir="ltr">1930</bdi>.<span class="ltr">"General and Industrial Management"</span>')}</${P}>
          <${P} small=${true}>${X('The first thinker who gave the conceptual framework of the <b>functions of management</b>: planning, organizing, staffing, commanding, coordinating, and controlling.', 'أول مفكر حط إطار <b>لوظايف الإدارة</b>: التخطيط، والتنظيم، والتوظيف، وإصدار الأوامر، والتنسيق، والرقابة.')}</${P}>
          <${Grow} />
          <${Box} kind="watch">${S('Two fathers: <b>Taylor</b> is the father of <b>scientific</b> management. <b>Fayol</b> is the father of <b>general and industrial</b> management.', 'فيه لقبين قريبين: <b>Taylor</b> أبو الإدارة <b>العلمية</b>، أما <b>Fayol</b> فهو أبو الإدارة <b>العامة والصناعية</b>.')}</${Box}>`, t('Fayol', 'العالم Fayol')),

        page(html`
          <${H2}>${t('His fourteen principles', 'مبادئه الـ 14')}</${H2}>
          <${TB} cols="24px 1fr" rows=${(A ? ['تقسيم العمل <bdi dir="ltr">(division of work)</bdi>', 'السلطة والمسؤولية', 'الانضباط <bdi dir="ltr">(discipline)</bdi>', 'وحدة الأمر <bdi dir="ltr">(unity of command)</bdi>', 'وحدة التوجيه <bdi dir="ltr">(unity of direction)</bdi>', 'مصلحة المنظمة قبل المصلحة الشخصية', 'المكافأة والأجر <bdi dir="ltr">(remuneration)</bdi>', 'المركزية <bdi dir="ltr">(centralization)</bdi>', 'تسلسل السلطة <bdi dir="ltr">(scalar chain)</bdi>', 'النظام والترتيب <bdi dir="ltr">(order)</bdi>', 'العدالة <bdi dir="ltr">(equity)</bdi>', 'الاستقرار الوظيفي <bdi dir="ltr">(stability of tenure)</bdi>', 'مدى التعاون <bdi dir="ltr">(span of cooperation)</bdi>', 'المبادرة <bdi dir="ltr">(initiative)</bdi>'] : ['Division of work', 'Authority and responsibility', 'Discipline', 'Unity of command', 'Unity of direction', 'Subordination of personal interest to organizational interests', 'Remuneration', 'Centralization', 'Scalar chain', 'Order', 'Equity', 'Stability of tenure', 'Span of cooperation', 'Initiative']).map((x, i) => [String(i + 1), x])} />
          <${Grow} />
          <${Hand}>${t('13 is "esprit de corps" in other books ‡. In the exam write your book\'s name.', 'رقم 13 اسمه في كتب تانية esprit de corps ‡')}</${Hand}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Say it, then tap it', 'قولها وبعدها اضغط')}>${S('Only the first letter is left. Say the principle aloud, then tap to check.', 'سايبين لك أول حرف بس. قول المبدأ بصوتك، وبعدها اضغط وشوف.')}</${Box}>
          <${Recall} />
          <${Grow} />
          <${Hand}>${t('start with division, end with initiative', 'أولهم division وآخرهم initiative')}</${Hand}>`),

        page(html`
          <${H2}>${t('Not only for factories', 'مش للمصانع بس')}</${H2}>
          <${P} small=${true}>${X('The principles are <b>universal</b>: practical, result-oriented, and useful in business and also in:', 'المبادئ دي <b>عامة</b> <bdi dir="ltr">(universal)</bdi>: عملية وهدفها النتايج، وتنفع في الشركات وكمان في:')}</${P}>
          <${UL} items=${A ? ['الكليات والمستشفيات', 'المؤسسات الخيرية', 'المصالح الحكومية'] : ['colleges and hospitals', 'charitable institutions', 'government departments']} />
          <${P} small=${true}>${X('He recommended the <b>selection and training</b> of workers and managers, advocated the use of <b>organization charts</b>, and suggested six <b>qualities of managers</b>:', 'أوصى <b>باختيار وتدريب</b> العمال والمديرين، وشجّع استخدام الـ <b>organization charts</b>، وحدد <b>صفات للمدير</b>:')}</${P}>
          <${TB} cols="1fr 1fr 1fr" rows=${[[t('physical', 'جسدية'), t('mental', 'عقلية'), t('moral', 'أخلاقية')], [t('educational', 'تعليمية'), t('technical', 'فنية'), t('experience', 'خبرة')]]} />
          <${Grow} />
          <${Talk} who="lens">${X('His theory was the <b>first complete theory of management</b>.', 'نظريته كانت <b>أول نظرية كاملة في الإدارة</b>.')}</${Talk}>`),

        page(html`
          <${H1}>${t('Max Weber (book)', 'العالم Max Weber (كتاب)')}</${H1}>
          <${Def}>${X('<b>Bureaucracy</b> is the <b>ideal form of the large-scale organizations</b>. (Max Weber, 1864-1920)', '<b>البيروقراطية</b> هي <b>الشكل المثالي للمنظمات الكبيرة</b>.<span class="ltr">"the ideal form of the large-scale organizations" (Max Weber, 1864-1920)</span>')}</${Def}>
          <${P} small=${true}>${X('The closer an organization is to the main characteristics of bureaucracy, the closer it is to that ideal form.', 'كل ما المنظمة تقرّب من خصائص البيروقراطية، تقرّب من الشكل المثالي ده.')}</${P}>
          <${TB} cols="auto 1fr" head=${true} rows=${A ? [['السلطة', 'جاية منين'], ['Charismatic', 'جاذبية قائد استثنائي'], ['Traditional', 'زي سلطة شيخ القبيلة'], ['Rational/ legal', 'عقلانية وقانونية: <b>الأكفأ</b>، وأساس البيروقراطية']] : [['Authority', 'It comes from'], ['Charismatic', 'the appeal of an extraordinary leader'], ['Traditional', 'such as the authority of a tribal chief'], ['Rational/ legal', 'the <b>most efficient</b> of the three, the basis of his theory of bureaucracy']]} />
          <${Grow} />
          <${P} small=${true}>${X('The other two are essentially <b>irrational and extra-legal</b>.', 'النوعين التانيين في الأصل <b>مش عقلانيين وخارج إطار القانون</b>.')}</${P}>`, t('Weber', 'العالم Weber')),

        page(html`<${Fig} name="ba-office" head=${t('Build his office', 'ابني المكتب بتاعه')} />`),

        page(html`
          <${H2}>${t('Six principles of bureaucracy', 'مبادئ البيروقراطية الستة')}</${H2}>
          <${OL} items=${A ? ['<b>اختصاصات رسمية ثابتة</b>، محددة بقوانين ولوايح.', '<b>تدرج وظيفي</b>: المكاتب الأعلى بتشرف على الأقل.', 'الشغل قايم على <b>مستندات مكتوبة</b> محفوظة. والشغل منفصل عن الحياة الخاصة، وفلوسه ومعداته منفصلة عن ممتلكات الموظف.', 'محتاجة <b>تدريب كامل ومتخصص</b>.', 'محتاجة <b>طاقة الموظف كلها</b>. زمان الشغل الرسمي كان نشاط ثانوي.', '<b>قواعد عامة</b>: شبه ثابتة، وشبه شاملة، وممكن تتعلمها. ومعرفتها علم فني خاص بيشمل القانون أو الإدارة العامة أو إدارة الأعمال.'] : ['<b>Fixed and official jurisdictional areas</b>, ordered by laws or administrative regulations.', '<b>Office hierarchy</b> and levels of graded authority: higher offices supervise the lower ones.', 'Based upon <b>written documents (the files)</b> which are preserved. Official activity is separate from private life, and public money and equipment from private property.', 'Usually presupposes <b>thorough and expert training</b>.', 'Demands the <b>full working capacity</b> of the official. Formerly, it was a secondary activity.', 'Follows <b>general rules</b>, more or less stable, more or less exhaustive, which can be learned. Knowing them is a special technical learning (jurisprudence, administrative, or business management).']} />
          <${Grow} />
          <${Hand}>${t('officials + equipment + files = a "bureau", and so "bureaucracy" ‡', 'الموظفين مع الأدوات والملفات اسمهم bureau، ومنها جت كلمة bureaucracy ‡')}</${Hand}>`),

        page(html`
          <${H1}>${t('Elton Mayo', 'العالم Elton Mayo')}</${H1}>
          <${Def}>${X('<b>"The Father of the Human Relations School"</b> (1880-1949). Behavioral School, Human Relations Movement.', 'لقبه <b>أبو مدرسة العلاقات الإنسانية</b>، من مدرسة الـ Behavioral.<span class="ltr">"The Father of the Human Relations School" (1880-1949)</span>')}</${Def}>
          <${P} small=${true}>${X('He and his teamwork studied the <b>influence of social attitudes and relationships of work groups on performance and productivity</b> at the <b>"Hawthorne"</b> plant of the <b>"Western Electric"</b> company.', 'هو وفريقه درسوا <b>تأثير الاتجاهات الاجتماعية وعلاقات مجموعات العمل على الأداء والإنتاجية</b>، في مصنع <b>Hawthorne</b> التابع لشركة <b>Western Electric</b>.')}</${P}>
          <${Box} kind="bullets" title=${t('They concluded', 'النتيجة')}>${S('<b>Psychological incentives and type of supervision are very important.</b>', '<b>الحوافز النفسية ونوع الإشراف مهمين جدًا.</b><span class="ltr">"psychological incentives and type of supervision are very important"</span>')}</${Box}>
          <${Grow} />
          <${Box} kind="watch">${S('The revision sheet also accepts "<b>human relations</b> are very important". The wrong versions: "a need for teaching management" and "financial incentives are very important".', 'ورقة المراجعة قبلت كمان إن <b>العلاقات الإنسانية</b> مهمة جدًا. أما الصيغ الغلط فهي: الحاجة لتدريس الإدارة، أو إن الحوافز المالية مهمة جدًا.')}</${Box}>`, t('Mayo and Hawthorne', 'العالم Mayo ودراسات Hawthorne')),

        page(html`<${Box} kind="exam">${mq('e-haw', /studies concluded that:/)}<${Gap} h=${10} />${mq('e-may', /^Elton Mayo is referred to as:/)}</${Box}>`),
        page(html`<${Box} kind="exam">${mq('e-hr', /human relations are very important/)}<${Gap} h=${10} />${mq('e-tea', /important need for teaching management in general/)}</${Box}>`),

        page(html`
          <${H2}>${t('Inside the plant (book)', 'جوه المصنع (من الكتاب)')}</${H2}>
          <${P} small=${true}>${X('USA, <b>1927 to 1932</b>. Aim: evaluate the attributes and psychological reactions of workers in on-the-job situations. Associates: John Dewey (printed "Dewery" ‡), Kurt Lewin, and others.', 'أمريكا، من <bdi dir="ltr">1927</bdi> لـ <bdi dir="ltr">1932</bdi>. الهدف: يقيّموا صفات العمال وردود فعلهم النفسية وهم في الشغل. ومن زمايله John Dewey (الكتاب كاتبها Dewery ‡) وكمان Kurt Lewin.')}</${P}>
          <${P} small=${true}><b>${t('Four conclusions', 'النتايج الأربعة')}</b></${P}>
          <${OL} items=${A ? ['كمية الشغل مش بتحددها القدرة الجسدية، بتحددها <b>أعراف المجموعة</b> <bdi dir="ltr">(social norms)</bdi>.', '<b>المكافآت غير المادية</b> ليها دور كبير في سلوك العمال.', 'العمال غالبًا مش بيتصرفوا كأفراد، بيتصرفوا <b>كأعضاء في مجموعة</b>.', '<b>القادة غير الرسميين</b> ليهم دور مهم في وضع أعراف المجموعة وتطبيقها.'] : ['The amount of work to be done by a worker is not determined by his physical capacity, but by the <b>social norms</b>.', '<b>Non-economic rewards</b> play a significant role in influencing the behavior of the workers.', 'Generally the workers do not react as individuals, but as <b>members of groups</b>.', '<b>Informal leaders</b> play an important part in setting and enforcing the group norms.']} />
          <${Grow} />
          <${Hand}>${t('Our key words: norms, rewards, groups, leaders', 'كلمات مفتاح من عندنا: أعراف، ومكافآت، ومجموعة، وقادة')}</${Hand}>`),

        page(html`<${Fig} name="ba-norm" head=${t('The strongest worker stops at the norm', 'أقوى عامل بيقف عند عُرف المجموعة')} />`),

        page(html`
          <${Interview} title=${t('Elton Mayo, exposed', 'العالم Mayo على المكشوف')} sub=${t('The interview is ours, the ideas are from the book.', 'الحوار من عندنا، والأفكار من الكتاب.')} lines=${A ? [
            ['المذيع', 'يعني فترات الراحة هي السبب في زيادة الإنتاج؟'], ['الضيف', 'مش عامل واحد. دي <b>مجموعة عوامل</b>: إشراف أقل تشديدًا، واستقلالية للعمال، ومجموعات صغيرة مترابطة.'],
            ['المذيع', 'والمصنع إيه بالنسبة لك؟'], ['الضيف', 'مش مكان شغل بس، ده كمان <b>بيئة اجتماعية</b>. ومن هنا فكرة الـ <b>social man</b>.'],
            ['المذيع', 'والتنظيم غير الرسمي؟'], ['الضيف', '<b>حقيقة موجودة</b>، والمنظمة نفسها نظام اجتماعي.'],
            ['المذيع', 'والمدير يعمل إيه؟'], ['الضيف', 'يفهم إن الإدارة <b>دراسة للناس</b> مش عملية ميكانيكية. والقيادة الديمقراطية والـ participative management مهمين.']
          ] : [
            ['Head First', 'So rest pauses raised the productivity?'], ['Mayo', 'Not a single factor. A <b>combination</b>: less restrictive supervision, autonomy to workers, and small cohesive groups.'],
            ['Head First', 'What is a factory to you?'], ['Mayo', 'Not only a workplace but also a <b>social environment</b>. That is the concept of the <b>"social man"</b>.'],
            ['Head First', 'And informal organization?'], ['Mayo', 'It is a <b>reality</b>. The organization is a social system.'],
            ['Head First', 'What should managers remember?'], ['Mayo', 'Management is not a mechanical process but a <b>study of people</b>. Democratic leadership and <b>participative management</b> are important.']
          ]} />`),

        page(html`
          <${H2}>${t('Mayo: credit and limits (book)', 'اللي ليه واللي عليه (من الكتاب)')}</${H2}>
          <${UL} items=${A ? ['من أكبر المدافعين عن الـ <b>neo-classical theory</b>.', 'ليه الفضل في إن الإدارة بقت <b>إنسانية</b>.', 'أول واحد طبّق <b>المدخل النفسي</b> في الإدارة، بأساليب إكلينيكية وتشخيصية.', 'الإنتاجية مش مجرد مسألة <b>هندسية</b> زي الـ classical: تعاون الموظفين وروح الفريق ورضاهم بيزوّدوها.'] : ['A leading advocate of <b>neo-classical theory</b>.', 'Has the credit of the <b>humanization</b> of management.', 'Applied the <b>psychological approach</b> to management for the first time, with clinical and diagnostic methods.', 'Unlike the classical approach, productivity is not merely an <b>engineering problem</b>: cooperation, team spirit, and satisfaction of employees raise it.']} />
          <${P} small=${true}><b>${t('Four limitations of the approach', 'عيوب المدخل ده أربعة')}</b></${P}>
          <${OL} items=${A ? ['اهتمام <b>زيادة</b> بالموظفين والاحتياجات الاجتماعية.', 'توجهه للموظف <b>محدود</b>.', '<b>افتراض غلط</b> في النظرية.', 'اهتمام محدود <b>بالحوافز الاقتصادية</b>.'] : ['Too much importance to employees and social needs.', 'Employee-oriented approach to a limited extent.', 'Faulty assumption in the theory.', 'Limited importance to economic incentives.']} />
          <${Grow} />
          <${Talk} who="cust">${X('Kind words are nice. My rent is still due.', 'الكلام الحلو جميل. بس الإيجار لسه عليّا.')}</${Talk}>
          <${Hand}>${t('(limitation 4, in our words)', '(ده العيب الرابع بكلامنا)')}</${Hand}>`),

        page(html`
          <${H1}>${t('McGregor: X and Y (book)', 'نظرية X ونظرية Y (كتاب)')}</${H1}>
          <${P} small=${true}>${X('<b>Douglas McGregor</b> (1906-1964), a management professor, <b>1960s</b>. Theories of <b>human motivation</b>: two contrasting models of workforce motivation.', 'العالم <b>Douglas McGregor</b> <bdi dir="ltr">(1906-1964)</bdi> كان أستاذ إدارة، وعملهم في <b>الستينات</b>. النظريتين عن <b>تحفيز البشر</b>، وبيوصفوا نموذجين عكس بعض.')}</${P}>
          <${TB} cols="auto 1fr 1fr" head=${true} rows=${A ? [['', 'نظرية (X)', 'نظرية (Y)'], ['الشغل', 'الناس بتكرهه وبتهرب منه', 'بيستمتعوا بيه، طبيعي زي اللعب'], ['الموظف', 'كسول، وطموحه قليل، وبيهرب من المسؤولية', 'ممكن يكون طموح ومتحفز من نفسه، وبيراقب نفسه، وبيدوّر على المسؤولية'], ['الحافز', 'الفلوس بس، مع تهديد وإجبار وبرنامج حوافز مغري', 'الرضا عن شغل اتعمل كويس']] : [['', 'Theory (X)', 'Theory (Y)'], ['Work', 'Basically disliked and avoided', 'Enjoyed, as natural as play'], ['Em-<br>ployee', 'Inherently lazy, little ambition, avoids responsibility', 'May be ambitious, self-motivated, exercises self-control, seeks out responsibility'], ['Moti-<br>vation', 'Money is the sole purpose; threat and coercion, and an enticing incentive program', 'The satisfaction of doing a good job']]} />
          <${Grow} />
          <${Box} kind="watch">${S('They are the <b>perceptions managers hold</b>, not how employees generally behave. "It is an attitude not attributes."', 'النظريتين عن <b>نظرة المدير</b> للموظفين، مش عن سلوكهم الحقيقي.<span class="ltr">"It is an attitude not attributes."</span>')}</${Box}>`, t('McGregor', 'العالم McGregor')),

        page(html`<${Fig} name="ba-theory-xy" head=${t('Same workers, two managers', 'نفس العمال، ومديرين مختلفين')} />`),

        page(html`
          <${H2}>${t('What happens next?', 'والنتيجة إيه؟')}</${H2}>
          <${Two} a=${[t('Under (X)', 'مع مدير (X)'), t('Close supervision, comprehensive controls, a hierarchy with <b>narrow span of control</b>. Result: <b>mistrust</b> and a punitive atmosphere. It blames the <b>person</b> first, not the system, policy, or lack of training.', 'إشراف لصيق، ورقابة شاملة، وتسلسل بنطاق إشراف <b>ضيق</b>. النتيجة <b>عدم ثقة</b> وجو عقاب. وبيلوم <b>الشخص</b> الأول، مش السيستم ولا السياسة ولا قلة التدريب.')]} b=${[t('Under (Y)', 'مع مدير (Y)'), t('Open communication, a smaller difference between superior and subordinate, a comfortable environment, <b>sharing of decision making</b>. Result: a <b>climate of trust</b> that uses creative talents, underused in most organizations.', 'كلام مفتوح، وفرق أقل بين الرئيس والمرؤوس، وبيئة مريحة، و<b>مشاركة في القرار</b>. النتيجة <b>جو ثقة</b> بيستغل المواهب المبدعة اللي مش مستغلة في أغلب المنظمات.')]} />
          <${P} small=${true}>${X('<b>The major flaw of the (X) style:</b> it is much more likely to cause <b>diseconomies of scale</b> in large business. (Y) managers are more likely to develop the trust that human resources development needs. (X) managers rely on threat and coercion (Michael J. Papa).', 'أكبر عيب في أسلوب X إنه غالبًا بيسبب <b>diseconomies of scale</b> في الشركات الكبيرة، يعني التكلفة بتزيد مع كبر الحجم. ومدير Y أقرب إنه يبني الثقة اللي تطوير الموارد البشرية محتاجها. ومدير X معتمد على التهديد والإجبار (Michael J. Papa).')}</${P}>
          <${Grow} />
          <${Hand} red=${true}>${t('X is a cross: no trust. Y is for yes. ‡', 'حرف X زي علامة الغلط، وحرف Y من كلمة yes ‡')}</${Hand}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Manager X or manager Y?', 'مدير X ولا مدير Y؟')}>${S('Read what the manager says or does.', 'اقرا المدير بيقول إيه أو بيعمل إيه.')}</${Box}>
          <${Sort} id="xy" bins=${[['X', 'Theory (X)'], ['Y', 'Theory (Y)']]} items=${A ? [
            ['بيراقب كل خطوة', 0], ['بيشارك الموظفين في القرار', 1], ['شايف إن الفلوس هي الهدف الوحيد', 0], ['شايف الشغل طبيعي زي اللعب', 1], ['بيلوم الشخص قبل السيستم', 0], ['واثق إن الموظف بيراقب نفسه', 1], ['بيعتمد على التهديد', 0], ['بيتكلم مع الناس بصراحة', 1]
          ] : [
            ['Watches every step closely', 0], ['Shares decision making', 1], ['"Money is their sole purpose"', 0], ['"Work is as natural as play"', 1], ['Blames the person before the system', 0], ['Trusts employees to control themselves', 1], ['Relies on threat and coercion', 0], ['Communicates openly', 1]
          ]} />`),

        page(html`
          <${H1}>${t('Contingency Theory', 'الـ Contingency Theory')}</${H1}>
          <${Def}>${X('The management task is to try to identify which method, <b>in a particular situation, under particular circumstances, and at a particular time</b>, is the best to contribute to the achievement of the organizational goals and objectives.', 'مهمة الإدارة إنها تحدد أنهي طريقة، <b>في موقف معين، وتحت ظروف معينة، وفي وقت معين</b>، هي الأحسن عشان توصل لأهداف المنظمة.')}</${Def}>
          <${P} small=${true}>${X('In other words: <b>choosing the best method which will work the best in this situation</b>. The exam writes it as "choosing the best method for a particular situation".', 'بكلام تاني: <b>تختار أحسن طريقة للموقف ده بالذات</b>. والامتحان بيكتبها كده:<span class="ltr">"Choosing the best method for a particular situation"</span>')}</${P}>
          <${Hand} arrow="up">${t('other names: situational approach, situational theory', 'اسمها كمان situational approach و situational theory')}</${Hand}>
          <${Grow} />
          <${Box} kind="watch">${S('Do not mix it with the <b>expectancy</b> theory (motivation, Lecture 6). Key word <b>situation</b> = contingency.', 'متخلطش بينها وبين الـ <b>expectancy</b> theory بتاعة التحفيز (المحاضرة السادسة). لو شفت كلمة <b>situation</b> تبقى contingency.')}</${Box}>`, t('Contingency', 'نظرية الـ Contingency')),

        page(html`<${Fig} name="ba-situation" head=${t('Change the situation', 'غيّر الموقف')} />`),

        page(html`
          <${H2}>${t('Why did it appear? (book)', 'ظهرت ليه؟ (من الكتاب)')}</${H2}>
          <${P} small=${true}>${X('Each earlier school stressed one aspect <b>at the cost of others</b>:', 'كل مدرسة قبلها ركزت على جانب واحد <b>على حساب الباقي</b>:')}</${P}>
          <${TB} cols="auto 1fr" rows=${A ? [['Classical', 'المهام <bdi dir="ltr">(tasks)</bdi>'], ['Behavioral', 'الناس <bdi dir="ltr">(people)</bdi>'], ['Quantitative', 'القرارات الرياضية <bdi dir="ltr">(mathematical decision making)</bdi>']] : [['Classical', '"tasks"'], ['Behavioral', '"people"'], ['Quantitative', '"mathematical decision making"']]} />
          <${P} small=${true}>${X('Contingency is the <b>latest addition</b> and an <b>extension of the systems approach</b>. There is <b>no single best way</b> of managing applicable to all situations, and the principles of the schools have no universal applicability.', 'الـ contingency هي <b>أحدث إضافة</b> و<b>امتداد للـ systems approach</b>. <b>مفيش طريقة واحدة أحسن</b> لكل المواقف، ومبادئ المدارس مش بتنفع بشكل عام في كل الظروف.')}</${P}>
          <${P} small=${true}>${X('The internal functioning must be consistent with the needs and demands of the <b>external environment</b>. Managers need <b>situational sensitivity and practical selectivity</b>.', 'الشغل الداخلي لازم يمشي مع متطلبات <b>البيئة الخارجية</b>. والمدير محتاج <b>يحس بالموقف</b> و<b>يعرف يختار عمليًا</b>.')}</${P}>
          <${Grow} />
          <${Talk} who="mgr">${X('One best way?', 'فين الـ One Best Way؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Taylor would say yes. Here the answer is: <b>it depends</b>.', 'العالم Taylor كان هيقولك موجودة. هنا الإجابة: <b>على حسب الموقف</b>.')}</${Talk}>`),

        page(html`
          <${H2}>${t('Used where, and by whom? (book)', 'بتتطبق فين؟ ومين أصحابها؟ (كتاب)')}</${H2}>
          <${UL} items=${A ? ['تصميم الهيكل التنظيمي', 'تحديد درجة اللامركزية', 'نظم الاتصال والرقابة', 'أساليب التحفيز والقيادة'] : ['designing organizational structure', 'deciding the degree of decentralization', 'communication and control systems', 'motivational and leadership approaches']} />
          <${P} small=${true}>${X('It is the outcome of research by <b>Tom Burns, G. W. Stalker, James Thompson</b>, and others.', 'هي نتيجة أبحاث <b>Tom Burns</b> وكمان <b>G. W. Stalker</b> ومعاهم <b>James Thompson</b> وغيرهم.')}</${P}>
          <${P} small=${true}>${X('<b>Criticism:</b> it lacks a <b>theoretical base</b>. The manager has no ready principles to act upon, so he must:', 'النقد: <b>مالهاش أساس نظري</b>. المدير معندوش مبادئ جاهزة، فلازم:')}</${P}>
          <${OL} items=${A ? ['يحلل الموقف', 'يفحص المبادئ والأساليب المختلفة', 'يختار الأسلوب اللي يناسب الموقف', 'ينفّذ اختياره'] : ['analyze the situation', 'examine the different principles and techniques', 'choose by matching the technique to the situation', 'execute his choice']} />
          <${Grow} />
          <${Hand}>${t('so it needs more qualities and skills', 'فالمدير محتاج صفات ومهارات أكتر')}</${Hand}>`),

        page(html`<${Box} kind="exam">${mq('e-sit', /Match the term.*Situational Approach/)}</${Box}>`),
        page(html`<${Box} kind="exam">${mq('e-cho', /Choosing the best method for a particular situation is the concept/)}</${Box}>
          <${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${pq('p-not', /way to increase productivity/)}</${Box}>`),

        page(html`
          <${H1}>${t('Deciding with numbers (book)', 'القرار بالأرقام (كتاب)')}</${H1}>
          <${Def}>${X('<b>Herbert Simon</b> (1916-2001) and <b>Chester Barnard</b> (1886-1961): <b>management in general is a process of decision making</b>.', 'العالم <b>Herbert Simon</b> <bdi dir="ltr">(1916-2001)</bdi> وزميله <b>Chester Barnard</b> <bdi dir="ltr">(1886-1961)</bdi> قالوا إن <b>الإدارة عمومًا عملية اتخاذ قرارات</b>.')}</${Def}>
          <${P} small=${true}>${X('Decisions about objectives, priorities, tasks, choosing staff members, etc. So the organization has to determine its <b>main and sub-goals</b> well, to assure the right decision.', 'قرارات عن الأهداف والأولويات والمهام واختيار الموظفين. فلازم المنظمة تحدد <b>أهدافها الرئيسية والفرعية</b> كويس عشان تاخد القرار الصح.')}</${P}>
          <${P} small=${true}><b>${t('The logic of the quantitative approach', 'منطق الـ quantitative approach')}</b></${P}>
          <${OL} items=${A ? ['قرارات المدير <b>عقلانية</b>، والعقلانية مبنية على <b>المنطق</b>.', 'الرياضيات كمان مبنية على <b>المنطق</b>.', 'يبقى <b>النماذج الرياضية</b> تحل مشاكل الإدارة.'] : ['Managers make <b>rational</b> decisions, and rationality is based on <b>logic</b>.', 'Mathematics is also based on <b>logic</b>.', 'So <b>mathematical models</b> can solve managerial problems.']} />
          <${Grow} />
          <${P} small=${true}>${X('Teams of scientists, physicists, mathematicians, and statisticians did it in the military in the <b>UK in World War II</b>: the <b>operation researchers</b>. After the war it extended to the industry.', 'فرق علماء وفيزيائيين ورياضيين وإحصائيين عملوا كده في الجيش في <b>بريطانيا في الحرب العالمية التانية</b>، وكان اسمهم <b>operation researchers</b>. وبعد الحرب انتقلت للصناعة.')}</${P}>`, t('Decisions and systems', 'القرارات والأنظمة')),

        page(html`
          <${H1}>${t('The open system (book)', 'النظام المفتوح (كتاب)')}</${H1}>
          <${Def}>${X('<b>System:</b> a set of interrelated and interdependent parts arranged in a manner that produces a <b>unified whole</b>. Each system has an <b>input, a process, and an output</b>.', 'الـ <b>system</b>: مجموعة أجزاء مترابطة ومعتمدة على بعض، ومترتبة بشكل يطلّع <b>كيان واحد</b>. وكل نظام فيه <b>مدخلات ومعالجة ومخرجات</b>.')}</${Def}>
          <${Def}>${X('<b>Open system:</b> the organization <b>constantly interacts with its environment</b>, receives external inputs, transforms them into outputs, and adjusts itself by <b>feedback</b>.', 'الـ <b>open system</b>: المنظمة <b>في تفاعل مستمر مع البيئة</b>، بتاخد مدخلات من بره، وتحوّلها لمخرجات، وتعدّل نفسها بالـ <b>feedback</b>.')}</${Def}>
          <${P} small=${true}>${X('Developed after <b>1950</b>. All activities are interrelated: total performance is effective only when the units are <b>coordinated</b>.', 'ظهر بعد سنة <bdi dir="ltr">1950</bdi>. كل الأنشطة مترابطة، والأداء الكلي مش هينجح غير لما الوحدات <b>تنسّق مع بعض</b>.')}</${P}>
          <${Grow} />
          <${Talk} who="proc">${X('I am an efficient <b>manufacturing</b> division!', 'أنا قسم <b>تصنيع</b> كفء جدًا!')}</${Talk}>
          <${Talk} who="cust" flip=${true}>${X('You still need the support of an efficient <b>marketing</b> division.', 'برضه محتاج قسم <b>تسويق</b> كفء يدعمك.')}</${Talk}>`),

        page(html`<${Fig} name="ba-open-system" head=${t('Watch it breathe', 'شوفه وهو بيتنفس')} />`),

        page(html`
          <${H2}>${t('Systems approach: names and criticism', 'الـ systems approach: الأسماء والنقد')}</${H2}>
          <${P} small=${true}>${X('<b>Contributors:</b> Chester Barnard, Ludwig Von Bertalanffy, Russell Ackoff, Kenneth Boulding, and William Scott.', 'أهم المساهمين:<span class="ltr">Chester Barnard, Ludwig Von Bertalanffy, Russell Ackoff, Kenneth Boulding, William Scott</span>')}</${P}>
          <${P} small=${true}><b>${t('Criticism, six points', 'النقد ست نقط')}</b></${P}>
          <${OL} items=${A ? ['<b>مجرد وغامض</b> زيادة.', '<b>صعب تطبقه</b> على المشاكل العملية بسهولة.', 'مش بيدي المديرين <b>أدوات محددة</b>.', 'مش بيعترف <b>بالفروق بين الأنظمة</b>.', 'مش بيوضح <b>التفاعل</b> بين المنظمة وبيئتها الخارجية.', 'مش بيقدم <b>معرفة موحدة</b>.'] : ['It is too <b>abstract and vague</b>.', '<b>Difficult to apply</b> to practical problems directly and easily.', 'Gives no specific <b>tools and techniques</b> for executives.', 'Does not recognize <b>differences in systems</b>.', 'Fails to clearly identify the <b>interactions</b> between an organization and its external environment.', 'Offers no <b>unified body of knowledge</b>.']} />
          <${Grow} />
          <${Box} kind="relax">${S('The book puts the contributions after <b>1960</b> under modern management theories. They are <b>based on the classical and behavioral theories</b>, but consider the management problems as they developed in recent years.', 'الكتاب حاطط اللي بعد سنة <bdi dir="ltr">1960</bdi> تحت النظريات الحديثة. وهي <b>مبنية على الكلاسيكية والسلوكية</b>، بس بتبص لمشاكل الإدارة زي ما ظهرت في السنين الأخيرة.')}</${Box}>`),

        page(html`
          <${H1}>${t('Older than the pyramids (book)', 'أقدم من الأهرامات (كتاب)')}</${H1}>
          <${P} small=${true}>${X('Management thought is <b>as old as human civilization itself</b>. It is an <b>evolutionary concept</b>: new thoughts <b>supplement</b> the existing ones, with contributions from economics, psychology, sociology, and mathematics.', 'الفكر الإداري <b>قديم قد الحضارة نفسها</b>. وهو <b>مفهوم متطور</b>: الأفكار الجديدة <b>بتكمّل</b> القديمة، وشارك فيه علماء اقتصاد وعلم نفس واجتماع ورياضيات.')}</${P}>
          <${P} small=${true}>${X('The recorded use of organized management dates back to <b>5000 B.C.</b>, with the agricultural revolution in <b>India, China, and Egypt</b>.', 'أول استخدام مسجّل للإدارة المنظمة يرجع لسنة <bdi dir="ltr">5000 B.C.</bdi> مع الثورة الزراعية في <b>الهند والصين ومصر</b>.')}</${P}>
          <${Def}>${X('<b>Peter Drucker:</b> these irrigation civilizations represented mankind\'s most productive age of social and political innovation.', 'العالم <b>Peter Drucker</b> قال إن حضارات الري دي كانت أكتر عصر منتج في الابتكار الاجتماعي والسياسي.')}</${Def}>
          <${Grow} />
          <${Box} kind="brain">${S('One pyramid: <b>1,000,000</b> men for <b>20 years</b>, 13 acres, <b>2.3 million</b> blocks, each an average of <b>2.5 tons</b>. Which managerial functions did they need?', 'هرم واحد: <b>مليون</b> راجل في <b>20 سنة</b>، على 13 acre، و<b>2.3 مليون</b> حجر، متوسط الواحد <b>2.5 طن</b>. محتاجين أنهي وظايف إدارية؟')}</${Box}>
          <${Reveal} id="pyr"><${Hand}>${t('The book: planning, organizing, and controlling', 'الكتاب قال: التخطيط والتنظيم والرقابة')}</${Hand}></${Reveal}>`, t('History and periods', 'التاريخ والفترات')),

        page(html`<${Fig} name="ba-periods" head=${t('Six civilizations, three periods', 'ست حضارات وتلات فترات')} />`),

        page(html`
          <${H2}>${t('Who gave what?', 'مين قدّم إيه؟')}</${H2}>
          <${P} small=${true}>${X('One keyword for each civilization. Tap a civilization, then what it gave.', 'اضغط على الحضارة، وبعدها على اللي قدّمته.')}</${P}>
          <${Match} id="civ" left=${['Sumerians', 'Egyptians', 'Greeks', 'Romans', 'Ancient India', 'Italy']} right=${A ? ['محاورات سقراط: أصل المنهج العلمي', 'القيد المزدوج، Luca Pacioli سنة 1494', 'مستندات فيها ممارسات الرقابة', 'كتاب Arthashastra لـ Kautilya', 'إمبراطورية من بريطانيا لسوريا', 'الأهرامات'] : ['Socratic discourses: the scientific method', 'double-entry book-keeping, Luca Pacioli, 1494', 'documents with control practices', 'the Arthashastra of Kautilya', 'an empire from Britain to Syria', 'the pyramids']} answer=${[2, 5, 0, 4, 3, 1]} />
          <${Grow} />
          <${P} small=${true}>${X('India also has the administration of <b>Mohenjodaro and Harappa</b> (2000 B.C.), and Buddha\'s order and the <b>Sangha</b> (530 B.C.). The Arthashastra: about 321 B.C.', 'والهند فيها كمان إدارة <b>Mohenjodaro and Harappa</b> <bdi dir="ltr" style="white-space:nowrap">(2000 B.C.)</bdi>، ونظام Buddha والـ <b>Sangha</b> <bdi dir="ltr" style="white-space:nowrap">(530 B.C.)</bdi>. وكتاب Arthashastra حوالي <bdi dir="ltr" style="white-space:nowrap">321 B.C.</bdi>')}</${P}>`),

        page(html`
          <${H2}>${t('Three stages, their streams (book)', 'تلات مراحل وفروعها (من الكتاب)')}</${H2}>
          <${TB} cols="auto 1fr" head=${true} rows=${A ? [['النظرية', 'فروعها'], ['Classical', 'الإدارة العلمية، والإدارة الإدارية <bdi dir="ltr">(administrative)</bdi>، والبيروقراطية'], ['Behavioral', 'مدخل العلاقات الإنسانية، ومدخل الموارد البشرية'], ['Modern', 'المدخل الكمي <bdi dir="ltr">(operations research)</bdi>، ومدخل النظم، ومدخل الـ contingency']] : [['Theory', 'Streams'], ['Classical', 'scientific management, administrative management, bureaucracy'], ['Behavioral', 'human relations approach, human resources approach'], ['Modern', 'quantitative approach (operations research), systems approach, contingency approach']]} />
          <${TB} cols="1fr auto" head=${true} rows=${[[t('School', 'المدرسة'), t('Period', 'الفترة')], ['Classical School', L(t('1900 to 1930', '1900 - 1930'))], ['Neo-Classical School', L(t('1930 to 1960', '1930 - 1960'))], ['Modern School', t('1960 onwards', 'من 1960 وطالع')]]} />
          <${Grow} />
          <${Box} kind="relax">${S('The periods are <b>approximate</b>: it is difficult to state the exact period of each stage.', 'الفترات دي <b>تقريبية</b>، وصعب نحدد فترة كل مرحلة بالظبط.')}</${Box}>`),

        page(html`
          <${H2}>${t('Another map: five theories (book)', 'تقسيمة تانية: خمس نظريات (كتاب)')}</${H2}>
          <${OL} items=${A ? ['نظرية <b>الإدارة العلمية</b>: تحسين علاقة الشخص بالمهمة عشان الكفاءة تزيد، ومنها التخصص وتقسيم العمل. والـ lean production والـ total quality management امتداد لأفكار Taylor.', 'نظرية <b>الإدارة الإدارية</b>: Weber و Fayol، مبادئ البيروقراطية والإدارة.', 'نظرية <b>الإدارة السلوكية</b>: فيها X و Y، ومعاها <b>Mary Parker Follett</b> اللي اتجاهلوا شغلها لحد ما الظروف اتغيرت.', 'نظرية <b>علم الإدارة</b>: أساليب كمية دقيقة تدي المدير تحكم أكبر في الموارد.', 'نظرية <b>بيئة المنظمة</b>: دراسة البيئة الخارجية، ووضحت في الستينات بعد الـ open systems والـ contingency.'] : ['<b>Scientific Management Theory:</b> improving person-task relationships to increase efficiency; job specialization and division of labor. Lean production and total quality management are advances on Taylor\'s principles.', '<b>Administrative Management Theory:</b> Weber and Fayol, principles of bureaucracy and administration.', '<b>Behavioral Management Theory:</b> includes (X) and (Y), and <b>Mary Parker Follett</b>, whose work was largely ignored until conditions changed.', '<b>Management Science Theory:</b> rigorous quantitative techniques, for more control over the use of resources.', '<b>Organizational Environment Theory:</b> the external environment; clear after open-systems and contingency theory during the 1960s.']} />
          <${Grow} />
          <${P} small=${true}>${X('<b>Strategic management</b> and <b>total quality management</b> help managers make better use of organizational resources.', 'الـ <b>strategic management</b> والـ <b>total quality management</b> بيساعدوا المدير يستخدم موارد المنظمة أحسن.')}</${P}>`, t('All the scholars', 'كل العلماء')),

        page(html`
          <${H2}>${t('All the names in one look', 'كل الأسماء في نظرة واحدة')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['Taylor', 'مدرسة Classical: أبو الإدارة العلمية، والـ One Best Way'], ['Fayol', 'مدرسة Classical: أبو الإدارة العامة والصناعية، و 14 مبدأ'], ['Weber', 'مدرسة Classical: البيروقراطية، و 3 سلطات، و 6 مبادئ'], ['Mayo', 'مدرسة Behavioral: أبو العلاقات الإنسانية، ودراسات Hawthorne'], ['McGregor', 'مدرسة Behavioral: نظرية X ونظرية Y'], ['Simon,<br>Barnard', 'مدرسة Contemporary في الكتاب (والـ slide حاطة اتخاذ القرار تحت Behavioral): الإدارة عملية اتخاذ قرارات'], ['Burns, Stalker,<br>Thompson', 'مدرسة Contemporary: مدخل الـ contingency']] : [['Taylor', 'Classical. Father of Scientific Management; One Best Way'], ['Fayol', 'Classical. Father of general and industrial management; 14 principles'], ['Weber', 'Classical. Bureaucracy; 3 types of authority; 6 principles'], ['Mayo', 'Behavioral. Father of the Human Relations School; Hawthorne'], ['McGregor', 'Behavioral. Theory (X) and Theory (Y)'], ['Simon,<br>Barnard', 'Contemporary in the book (Decision Making Theory is under Behavioral on the slide). Management is a process of decision making'], ['Burns, Stalker,<br>Thompson', 'Contemporary. Contingency approach']]} />
          <${Grow} />
          <${Hand} red=${true}>${t('Taylor and Mayo are on the slides: learn them first', 'العالم Taylor وزميله Mayo في الـ slides: ذاكرهم الأول')}</${Hand}>`),

        page(html`
          <${H2}>${t('Whose idea is it? (6 scenes, ours)', 'الفكرة دي بتاعة مين؟ (6 مواقف من عندنا)')}</${H2}>
          <${WhoGame} />`),

        page(html`<${Box} kind="exam">${mq('e-mat', /Match the term.*Classical School/)}</${Box}>`, t('Exam corner', 'ركن الامتحان')),

        page(html`
          <${H2}>${t('Written: give the term', 'مقالي: اكتب المصطلح')}</${H2}>
          <${P} small=${true}>${X('<b>2022/23 and 2024/25:</b> "Choosing the best method for a particular situation."', 'امتحان <bdi dir="ltr">2022/23</bdi> وامتحان <bdi dir="ltr">2024/25</bdi>:<span class="ltr">"Choosing the best method for a particular situation."</span>')}</${P}>
          <${Reveal} id="w1"><${Hand}>Contingency Theory (situational approach)</${Hand}></${Reveal}>
          <${P} small=${true}>${X('<b>2024/25:</b> "The managerial school which assumed that man is social and has his own psychological and social needs." (2023/24 wrote "The <b>theory</b> which assumed...", same answer.)', 'امتحان <bdi dir="ltr">2024/25</bdi> (وفي <bdi dir="ltr">2023/24</bdi> كتبوا theory بدل school، ونفس الإجابة):<span class="ltr">"The managerial school which assumed that man is social and has his own psychological and social needs."</span>')}</${P}>
          <${Reveal} id="w2"><${Hand}>The Behavioral School</${Hand}></${Reveal}>
          <${P} small=${true}>${X('<b>Revision sheet, complete:</b> According to the "Classical School" assumptions: Man is ____ and has his own ____ and ____ needs.', 'ورقة المراجعة، أكمل:<span class="ltr">According to the "Classical School" assumptions: Man is ____ and has his own ____ and ____ needs.</span>')}</${P}>
          <${Reveal} id="w4"><${Hand}>rational, financial, physical</${Hand}></${Reveal}>
          <${P} small=${true}>${X('The same sentence for the "Behavioral School":', 'نفس الجملة بس عن الـ Behavioral School:')}</${P}>
          <${Reveal} id="w5"><${Hand}>social, psychological, social</${Hand}></${Reveal}>`),

        page(html`
          <${H2}>${t("The chapter's own questions", 'أسئلة الـ chapter نفسه')}</${H2}>
          <${P} small=${true}>${X('<b>1.</b> Distinguish the major differences between the three schools: Focus, Assumptions, and Criticism.', 'السؤال الأول: فرّق بين المدارس التلاتة في التركيز والافتراضات والنقد.')}</${P}>
          <${Reveal} id="c1"><${Hand}>${t('Write the whole table: 3 schools, 3 rows', 'اكتب الجدول كله: 3 مدارس في 3 صفوف')}</${Hand}></${Reveal}>
          <${P} small=${true}>${X('<b>2.</b> Identify the main contributions of Frederick Taylor and Elton Mayo.', 'السؤال التاني: إسهامات Taylor وكمان Mayo.')}</${P}>
          <${Reveal} id="c2"><${Hand}>${t('title + what he studied + what he reached', 'اللقب، ودرس إيه، ووصل لإيه')}</${Hand}></${Reveal}>
          <${P} small=${true}>${X('<b>3.</b> Explain the Contingency Theory.', 'السؤال التالت: اشرح الـ Contingency Theory.')}</${P}>
          <${Reveal} id="c3"><${Hand}>${t('situation + circumstances + time, and no single best way', 'موقف وظروف ووقت، ومفيش طريقة واحدة أحسن للكل')}</${Hand}></${Reveal}>
          <${Grow} />
          <${P} small=${true}>${X('The book (p. 129) also asks for the <b>historical background</b>, the <b>comparison</b> of the three schools, and the <b>contributions of the famous scholars</b>. Full answers are in the Q&amp;A of this lecture.', 'والكتاب (صفحة 129) بيسأل كمان عن <b>الخلفية التاريخية</b>، و<b>مقارنة</b> المدارس، و<b>إسهامات العلماء</b>. الإجابات الكاملة في الـ Q&amp;A بتاعة المحاضرة.')}</${P}>`),

        page(html`<${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${pq('p-dia', /In the diagram of the management schools/)}</${Box}>
          <${Grow} />
          <${Dumb} qa=${A ? [['الـ contingency بتدّي مبادئ جاهزة؟', 'لأ، وده النقد بتاعها. المدير لازم يحلل ويختار بنفسه.']] : [['Does contingency give ready principles?', 'No, and that is its criticism. The manager must analyze and choose.']]} />`),

        page(html`
          <${Bullets} items=${A ? [
            'الدراسة الرسمية للإدارة بدأت كانعكاس <b>للثورة الصناعية</b>.', 'مدرسة Classical: الشغل، وإنسان rational، والنقد إنها عاملت الناس كمكن والفلوس أهم حافز.', 'مدرسة Behavioral: العمال، وإنسان social، والنقد إنها أهملت البيئة الخارجية.', 'مدرسة Contemporary: البيئة الخارجية، و open system، والنقد إنها أهملت الكفاءة والسلطة جوه.', 'العالم <b>Taylor</b>: أبو الإدارة العلمية، والـ One Best Way.', 'العالم <b>Mayo</b>: أبو العلاقات الإنسانية، والحوافز النفسية ونوع الإشراف مهمين جدًا.', 'الـ <b>contingency</b>: أحسن طريقة لموقف معين.', 'من الكتاب: Fayol ومبادئه الـ 14، و Weber والبيروقراطية، و McGregor ونظريتين X و Y، و Simon واتخاذ القرار.', 'الفترات: <bdi dir="ltr">1900</bdi> ثم <bdi dir="ltr">1930</bdi> ثم <bdi dir="ltr">1960</bdi>.'
          ] : [
            'The formal study of management began as a reflection of the <b>Industrial Revolution</b>.', 'Classical: work, rational man; criticism: people as machines, money first.', 'Behavioral: workers, social man; criticism: neglected the external environment.', 'Contemporary: external environment, open system; criticism: ignored efficiency and power inside.', '<b>Taylor:</b> Father of Scientific Management, One Best Way.', '<b>Mayo:</b> Father of the Human Relations School; psychological incentives and type of supervision are very important.', '<b>Contingency:</b> the best method for a particular situation.', 'Book: Fayol and 14 principles, Weber and bureaucracy, McGregor and X / Y, Simon and decision making.', 'Periods: Classical 1900, Neo-Classical 1930, Modern 1960 onwards.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('So, what will you change first?', 'ها، هتغيّر إيه الأول؟')}</${H1}>
            <${P}>${t('Work, workers, or the world outside: now you can say who thought so, and what he forgot.', 'الشغل، ولا العمال، ولا العالم اللي بره: دلوقتي تقدر تقول مين قال كده، ونسي إيه.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [2], t: Date.now() } }}>${t('Take the Lecture 2 quiz', 'حل كويز المحاضرة 2')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 2, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 2, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
