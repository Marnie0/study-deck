// Head First chapter for Mobile Application Development Lecture 5 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Intents: what they are, three uses, the activities figure, explicit intents with the full two-activity app, implicit intents and how the system delivers them, the comparison,
// and from the older slides and the book: the Intent object, intent filters, Context, extras and results. Every fact comes from the lecture's notes (‡ = not on the slides, or a slip of the slide).
(function () {
  const H = window.HF; H.chapters.mob = H.chapters.mob || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-mob5')) {
    const s = document.createElement('style'); s.id = 'hf-css-mob5';
    s.textContent = `
.hfb .hf-mob5-c .hf-code{ font-size:13px; line-height:1.36; padding:6px 9px; font-variant-ligatures:none; } .hfb .hf-mob5-c .hf-code > div{ min-height:1.36em; }
.hfb .hf-mob5-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-mob5-tb code{ font-size:12.4px; white-space:normal; overflow-wrap:anywhere; padding:0 3px; }
.hfb .hf-mob5-tb code{ font-size:12.4px; white-space:normal; overflow-wrap:anywhere; padding:0 3px; }
.hfb .hf-mob5-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-mob5-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); } .hfb .hf-mob5-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-mob5-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; } .hfb .hf-mob5-tb code{ font-family:var(--mono); font-size:13px; }
.hfb .hf-mob5-ol{ display:grid; gap:6px; margin:0; padding:0; list-style:none; } .hfb .hf-mob5-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.36; color:var(--ink); }
.hfb .hf-mob5-ol li > i{ position:absolute; left:0; top:0; width:20px; height:20px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/20px var(--body); text-align:center; font-style:normal; }
.hf-ar .hf-mob5-ol li{ font-family:"IBM Plex Sans Arabic", var(--body); padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-mob5-ol li > i{ left:auto; right:0; top:1px; } .hfb .hf-mob5-ol code{ font-family:var(--mono); font-size:.88em; background:var(--hf-grey); padding:0 3px; border-radius:3px; }
.hfb .hf-mob5-q{ margin:0; direction:ltr; text-align:left; font:600 14.5px/1.4 var(--body); color:var(--ink); }
.hfb .hf-mob5-scr{ border:5px solid var(--hf-line); border-radius:14px; padding:10px; direction:ltr; text-align:center; background:var(--paper); display:grid; gap:7px; justify-items:center; font:600 13.5px/1.3 var(--body); color:var(--ink); min-width:0; } .hfb .hf-mob5-scr i{ font-style:normal; border:1.5px solid var(--hf-line); border-radius:7px; padding:5px 8px; font:700 13px/1.2 var(--body); } .hfb .hf-mob5-scr pre{ margin:0; text-align:left; font:600 13px/1.4 var(--mono); }
.hfb .hf-mob5-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; direction:ltr; }
.hfb .hf-mob5-ord{ display:grid; gap:4px; direction:ltr; } .hfb .hf-mob5-ord button{ display:grid; grid-template-columns:24px minmax(0,1fr); gap:6px; align-items:center; text-align:left; font:500 13px/1.3 var(--mono); font-variant-ligatures:none; white-space:pre; overflow:hidden; border:1.4px solid var(--hf-grey2); border-radius:6px; padding:5px 6px; min-height:32px; background:var(--paper); color:var(--ink); cursor:pointer; } .hfb .hf-mob5-ord button b{ font:800 14px/1 var(--body); color:var(--hf-k); text-align:center; } .hfb .hf-mob5-ord button.ok{ border-color:var(--ok); } .hfb .hf-mob5-ord button.no{ border-color:var(--hf-red); }
.hfb .hf-mob5-er{ display:grid; gap:1px; direction:ltr; } .hfb .hf-mob5-er button{ display:block; width:100%; text-align:left; font:500 13px/1.3 var(--mono); font-variant-ligatures:none; white-space:pre; overflow:hidden; border:1.3px solid transparent; border-left:4px solid var(--hf-grey2); border-radius:5px; padding:3px 7px; min-height:25px; background:var(--paper); color:var(--ink); cursor:pointer; } .hfb .hf-mob5-er button.ok{ border-color:var(--ok); font-weight:700; } .hfb .hf-mob5-er button.no{ opacity:.6; border-color:var(--graphite); }
.hfb .hf-mob5-why{ margin:8px 0 0; min-height:62px; font-size:13.5px; line-height:1.38; color:var(--ink); background:var(--hf-grey); border-radius:6px; padding:7px 9px; } .hf-ar .hf-mob5-why{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
`;
    document.head.appendChild(s);
  }

  const Code = ({ lines }) => html`<div className="hf-mob5-c"><${H.K.Code} lines=${lines} /></div>`;
  const Screen = ({ text, btn }) => html`<div className="hf-mob5-scr hf-in"><span>${text}</span>${btn && html`<i>${btn}</i>`}</div>`;

  // put the lines in order: tap them one after the other. show: the order they are listed in (indexes of `lines`)
  function Order({ id, lines, show }) {
    const ar = useAr(), [got, setGot] = H.K.useSlot(id, []), full = got.length === lines.length, ok = full && got.every((x, i) => x === i);
    const tap = j => setGot(got.includes(j) ? got.slice(0, got.indexOf(j)) : got.concat(j));
    return html`<div className="hf-in"><div className="hf-mob5-ord">${show.map(j => { const at = got.indexOf(j); return html`<button key=${j} aria-pressed=${String(at >= 0)} className=${full ? (at === j ? 'ok' : 'no') : ''} onClick=${() => tap(j)}><b>${at >= 0 ? at + 1 : '·'}</b><span>${lines[j]}</span></button>`; })}</div>
      <div className="hf-row" style=${{ marginTop: '7px' }}><button className="hf-btn" onClick=${() => setGot(lines.map((_, i) => i))}>${ar ? 'ورّيني الترتيب' : 'Show the order'}</button><button className="hf-btn" onClick=${() => setGot([])}>${ar ? 'من الأول' : 'Start again'}</button>${full && html`<span className="hf-score">${ok ? (ar ? 'تمام!' : 'Right!') : (ar ? 'لسه' : 'Not yet')}</span>`}</div></div>`;
  }

  // find the errors: tap a line. lines: [text, corrected text or nothing, reason, Arabic reason]
  function Errors({ id, lines }) {
    const ar = useAr(), [got, setGot] = H.K.useSlot(id, []), [last, setLast] = H.K.useSlot(id + ':l', null), all = lines.map((x, j) => x[1] ? j : -1).filter(j => j >= 0), n = got.filter(j => all.includes(j)).length, z = last == null ? null : lines[last];
    return html`<div className="hf-in"><div className="hf-mob5-er">${lines.map((x, j) => html`<button key=${j} className=${got.includes(j) ? (x[1] ? 'ok' : 'no') : ''} onClick=${() => { if (!got.includes(j)) setGot(got.concat(j)); setLast(j); }}>${got.includes(j) && x[1] ? x[1] : x[0]}</button>`)}</div>
      <p className="hf-mob5-why" dir=${ar ? 'rtl' : 'ltr'}>${z ? (z[1] ? T(ar ? z[3] : z[2]) : ar ? 'السطر ده سليم.' : 'This line is fine.') : ar ? 'اضغط على السطر الغلط، وهيتصلح لوحده.' : 'Tap a wrong line. It corrects itself.'}</p>
      <div className="hf-row" style=${{ marginTop: '6px' }}><button className="hf-btn" onClick=${() => { setGot(all); setLast(all[all.length - 1]); }}>${ar ? 'ورّيني كلهم' : 'Show all'}</button><button className="hf-btn" onClick=${() => { setGot([]); setLast(null); }}>${ar ? 'من الأول' : 'Start again'}</button><span className="hf-score"><bdi dir="ltr">${n} / ${all.length}</bdi></span></div></div>`;
  }

  H.chapters.mob[5] = {
    title: 'Intents and Intent Filters', kicker: 'Chapter 5', run: 'intents and intent filters',
    ar: { title: 'الـ intents والـ intent filters', kicker: 'الفصل 5', run: 'الـ intents والـ intent filters' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Fig, Sort, Match, MCQ, Reveal, Gap, UL, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 5), arL = (window.AR && window.AR.mob && window.AR.mob.lectures && window.AR.mob.lectures[5]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without)
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false), PQ = t('Practice question', 'سؤال تدريب');
      const secs = lec.notes.map((s, i) => (A && arL.notes && arL.notes[i] && arL.notes[i].h) || s.h);
      let secWas = -1;
      const page = (el, sec) => { const go = typeof sec === 'number' && sec !== secWas; if (go) secWas = sec; return { el, sec: typeof sec === 'number' ? (go ? secs[sec] : undefined) : sec }; };
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const OL = ({ items }) => html`<ol className="hf-mob5-ol hf-in">${items.map((x, i) => html`<li key=${i}><i>${i + 1}</i>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows }) => html`<div className="hf-mob5-tb hf-in" style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You are in a chat app and you tap a link. The <b>browser</b> opens, and it already knows the address. The chat app does not contain a browser. Who carried the request?', 'إنت في تطبيق شات ودست على لينك. فتح <b>الـ browser</b> وهو عارف العنوان. تطبيق الشات مفيهوش browser أصلًا. مين اللي شال الطلب ووصّله؟')}</${Box}>
          <${Reveal} id="b0">${S('An <b>intent</b>: a message from one component to another. The whole chapter is about writing it, sending it, and who receives it.', 'اللي شاله <b>intent</b>: رسالة من component للتاني. والفصل كله عن إزاي نكتبها ونبعتها ومين يستلمها.')}</${Reveal}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Write the code on paper</b> before you open an answer.', '<b>اكتب الكود على ورقة</b> قبل ما تفتح الإجابة.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('True, but not on the slides, or the slide has a slip.', 'معلومة صح بس مش في السلايدات، أو السلايد فيه غلطة.')}</span></div>
          </div>
          ${S('Pages marked <b>older slides</b> come from the 2024 set; the <b>book</b> pages come from the course book.', 'الصفحات اللي عليها <b>سلايدات قديمة</b> من نسخة 2024، وصفحات <b>الكتاب</b> من كتاب المادة.')}`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open"><div className="hf-chap"><span className="n">5</span><span className="t">${t('explicit, implicit, filters, extras', 'الـ explicit والـ implicit والـ filters')}</span></div></div>
          <${H1}>${t('You have a message', 'عندك رسالة')}</${H1}>
          <${Talk} who="dev">${X('I have two screens. How do I jump from the first to the second?', 'عندي شاشتين. أنقل من الأولى للتانية إزاي؟')}</${Talk}>
          <${Talk} who="os" flip=${true}>${X('You do not jump. You <b>ask me</b>, in writing, and I open it.', 'مش إنت اللي بتنقل. إنت <b>بتطلب مني</b> برسالة، وأنا اللي بفتحها.')}</${Talk}>
          <${Box} kind="exam" title=${t('Why this chapter pays', 'الفصل ده بيجيب درجات')}>${S('"What is intent? What is the purpose of using intents? Describe types of intents" came for <b>8 marks</b> in the summer final 2023/24.', 'سؤال تعريف الـ intent وفايدته وأنواعه جه بـ <b>8 درجات</b> في فاينل الصيف <bdi dir="ltr">2023/24</bdi>.')}</${Box}>`, 0),

        page(html`
          <${H2}>${t('Independent, but they cooperate', 'مستقلين، بس بيتعاونوا')}</${H2}>
          <${UL} items=${A ? ['التطبيق ممكن يكون فيه <b>أي عدد من الـ activities</b>.', 'كل activity <b>مستقلة</b>، بس في العادي <b>بيتعاونوا</b> ويبعتوا لبعض data و actions.', 'واحدة منهم بتتحدد إنها <b>الأولى (الـ main)</b>، ودي اللي بتظهر لما التطبيق يفتح.', 'من السلايدات القديمة: الـ activity بتستخدم <code>setContentView(...)</code> عشان تعرض في العادي <b>UI واحدة</b>، والمستخدم يعمل منها كذا action.'] : ['An application could include <b>any number of activities</b>.', 'Activities are <b>independent</b>, but they usually <b>cooperate</b>, exchanging data and actions.', 'One of them is designated as the <b>first one (main)</b>: the user sees it when the application is launched.', 'Older slides: an activity uses <code>setContentView(...)</code> to expose (usually) a <b>single UI</b>, from which a number of actions can be performed.']} />
          <${Hand}>${t('so something must carry the request and the data', 'يبقى لازم حاجة تشيل الطلب والـ data')}</${Hand}>
          <${P}>${X('That thing is the <b>intent</b>.', 'والحاجة دي هي الـ <b>intent</b>.')}</${P}>`, 0),

        page(html`
          <${H2}>${t('The definition', 'التعريف')}</${H2}>
          <${Def}>${X('An <b>Android intent</b> is the <b>message that is passed between components</b> such as activities, content providers, broadcast receivers, services etc.', 'الـ <b>intent</b> هو <b>الرسالة اللي بتتنقل بين الـ components</b>، زي الـ activities والـ content providers والـ broadcast receivers والـ services.')}</${Def}>
          <${P}>${X('<b>Moving from one activity to another</b> is accomplished by asking the current activity to <b>execute an intent</b>.', '<b>عشان تنقل من activity لـ activity</b> بتطلب من الـ activity الحالية إنها <b>تنفذ intent</b>.')}</${P}>
          ${S('It is generally used with <code>startActivity( )</code> to invoke an activity. The slide adds broadcast receivers to that sentence; a receiver is reached with <code>sendBroadcast( )</code> ‡.', 'غالبًا بنستخدمه مع <code>startActivity( )</code> عشان نفتح activity. السلايد حاطط الـ broadcast receivers في نفس الجملة، بس دول بنوصلهم بـ <code>sendBroadcast( )</code> ‡.')}
          <${Hand} red=${true}>${t('learn it word by word', 'احفظ التعريف بالنص')}</${Hand}>`, 1),

        page(html`
          <${H2}>${t('Nobody writes new Activity2( )', 'محدش بيكتب new Activity2( )')}</${H2}>
          <${Talk} who="dev">${X('It is a Java class. Why not make it with <code>new</code>?', 'دي class عادية في Java. ليه معملهاش بـ <code>new</code>؟')}</${Talk}>
          <${Talk} who="os" flip=${true}>${X('Because activities are mine to start. Send me a message asking for it.', 'عشان فتح الـ activities شغلتي أنا. ابعتلي رسالة اطلبها فيها.')}</${Talk}>
          ${S('From the book: we <b>never create an activity ourselves</b>. We send the operating system a message, and the system starts it.', 'من الكتاب: <b>عمرنا ما بنعمل activity بنفسنا</b>. بنبعت رسالة لنظام التشغيل وهو اللي يفتحها.')}
          <${Box} kind="relax">${S('The revision sheet gives intents a long name: the <b>interprocess communication protocol among activities</b>. Same thing.', 'الـ revision sheet مدي الـ intents اسم طويل:<span class="ltr">interprocess communication protocol among activities</span>وهي هي نفس الحاجة.')}</${Box}>`, 1),

        page(html`<${Box} kind="exam">${mq('q-comm', /^What is used to allow components to communicate/)}</${Box}>`, 1),
        page(html`<${Box} kind="exam">${mq('q-send', /^How to send messages between activities/)}<${Gap} h=${10} />${mq('q-ipc', /^Interprocess communication protocol/)}</${Box}>`, 1),

        page(html`
          <${H2}>${t('Three uses, three methods', 'تلات استخدامات بتلات methods')}</${H2}>
          <${TB} cols="1fr 1.35fr" rows=${A ? [['الاستخدام', 'الـ method والمثال'], ['1. تشغيل activity', '<code>startActivity( )</code><br>تنقل من الشاشة الأولى للتانية'], ['2. تشغيل service', '<code>startService( )</code><br>تحميل ملف في الخلفية'], ['3. إرسال broadcast', '<code>sendBroadcast( )</code><br>البطارية ضعيفة: Android بيبلّغ كل التطبيقات']] : [['Use', 'Method and example'], ['1. Starting an activity', '<code>startActivity( )</code><br>move from the first screen to the second'], ['2. Starting a service', '<code>startService( )</code><br>start a file download in the background'], ['3. Delivering a broadcast', '<code>sendBroadcast( )</code><br>the battery is low: Android passes a message to all applications']]} />
          ${S('<code>startActivity( )</code> starts <b>a new activity or an existing one</b>. <code>startService( )</code> can also send a request to a service that already exists.', 'مع <code>startActivity( )</code> بتتفتح <b>activity جديدة أو واحدة موجودة</b>. ومع <code>startService( )</code> ممكن نبعت طلب لـ service موجودة بالفعل.')}
          <${Hand}>${t('this is the "purpose" part of the essay', 'ده جزء الـ purpose في السؤال المقالي')}</${Hand}>`, 2),

        page(html`<${Fig} name="mo-5-uses" head=${t('Which method takes this intent?', 'الـ intent ده يتبعت لأنهي method؟')} />`, 2),

        page(html`
          <${Box} kind="pencil">${S('Activity (A), service (S) or broadcast (B)?', 'ده activity (A) ولا service (S) ولا broadcast (B)؟')}
          <${Sort} id="uses" bins=${[['A', 'startActivity'], ['S', 'startService'], ['B', 'sendBroadcast']]} items=${A ? [['نفتح الشاشة التانية', 0], ['نبلّغ كل التطبيقات إن البطارية ضعيفة', 2], ['نحمّل ملف في الخلفية', 1], ['نفتح تطبيق الإيميل', 0]] : [['open the second screen', 0], ['tell all applications the battery is low', 2], ['download a file in the background', 1], ['open the email app', 0]]} /></${Box}>
          <${Box} kind="watch">${S('Two slips of the slide ‡. It lists "email or web browser opening" under the service, but those are screens: <code>startActivity( )</code>. And it writes <code>content.startActivity()</code>: the object is a <b>Context</b>.', 'غلطتين في السلايد ‡. حاطط فتح الإيميل والـ browser تحت الـ service، بس دي شاشات وبتتفتح بـ <code>startActivity( )</code>. وكاتب كلمة content، والصح إن الـ object اسمه <b>Context</b>.')}</${Box}>`, 2),

        page(html`<${Fig} name="mo-5-figure" head=${t('The figure: intents, results, extras', 'الرسمة: الـ intents والـ results والـ extras')} />
          ${S('The slide stacks several applications; the front one shows its activities.', 'السلايد راسم كذا تطبيق فوق بعض، واللي قدام ظاهر جواه الـ activities بتاعته.')}`, 3),

        page(html`
          <${H2}>${t('Type 1: the explicit intent', 'النوع الأول: الـ explicit intent')}</${H2}>
          <${Def}>${X('An <b>explicit intent specifies the component</b>: it provides the <b>external class to be invoked</b>.', 'الـ <b>explicit intent بيحدد الـ component</b>: بيدّي اسم <b>الـ class اللي هيتفتح</b>.')}</${Def}>
          <${Code} lines=${['Intent i = new Intent(this,', '    SecondActivity.class);', 'startActivity(i);']} />
          <${OL} items=${A ? ['<b>اعمل</b> الـ intent باتنين arguments: الـ context الحالي (<code>this</code>) والـ class المطلوب.', '<b>ابعته</b> لـ <code>startActivity( )</code>.'] : ['<b>Build</b> the intent with two arguments: the current context (<code>this</code>) and the class to open.', '<b>Send</b> it with <code>startActivity( )</code>.']} />
          ${S('Used for a component <b>in your own app</b>, because you <b>know its class name</b>. Examples: a new activity after a user action, a service that downloads a file in the background.', 'بنستخدمه <b>جوه تطبيقنا</b> لأننا <b>عارفين اسم الـ class</b>. أمثلة: شاشة جديدة لما المستخدم يعمل حاجة، أو service تحمّل ملف في الخلفية.')}`, 4),

        page(html`
          <${H3}>${t('Older slides: another first argument', 'سلايدات قديمة: أول argument مختلف')}</${H3}>
          <${Code} lines=${['Intent i = new Intent(', '    getApplicationContext(),', '    ActivityTwo.class);', 'startActivity(i);']} />
          <${Box} kind="watch">${S('Building the intent alone <b>opens nothing</b>. Forget <code>startActivity(i);</code> and the message stays in your pocket.', 'لو عملت الـ intent بس <b>مفيش حاجة هتتفتح</b>. لو نسيت <code>startActivity(i);</code> الرسالة هتفضل في جيبك.')}</${Box}>
          <${Box} kind="brain">${S('And <code>new Intent(this, "Activity2")</code>, with the name in quotes?', 'طيب و <code>new Intent(this, "Activity2")</code> والاسم بين علامات تنصيص؟')}<${Reveal} id="quo">${S('No. The second argument is a <b>class</b>, <code>Activity2.class</code>, not text.', 'لأ. تاني argument لازم يكون <b>class</b>، يعني <code>Activity2.class</code>، مش نص.')}</${Reveal}></${Box}>`, 4),

        page(html`<${Fig} name="mo-5-open" head=${t('Break it, then fix it', 'خرّبه وبعدين صلّحه')} />`, 4),

        page(html`
          <${H2}>${t('A full app: four files', 'تطبيق كامل: 4 ملفات')}</${H2}>
          ${S('Two layouts, <code>activity_main.xml</code> and <code>activity_2.xml</code>, and two classes, <code>MainActivity.java</code> and <code>Activity2.java</code>. First layout, the root:', 'اتنين layouts للشكل واتنين classes للشغل: كل شاشة ليها ملف XML وملف Java. أول layout، والجذر بتاعه:')}
          <${Code} lines=${['<!-- activity_main.xml -->', '<RelativeLayout', '  xmlns:android="http://schemas', '    .android.com/apk/res/android"', '  xmlns:tools="http://schemas', '    .android.com/tools"', '  android:layout_width=', '    "match_parent"', '  android:layout_height=', '    "match_parent"', '  tools:context="com.example', '    .application.myapplication', '    .MainActivity">']} />
          ${S('We broke the long addresses to fit the page. In a real file each one is on <b>one line</b>.', 'العناوين الطويلة اتقسمت عشان الصفحة. في الملف الحقيقي كل عنوان على <b>سطر واحد</b>.')}`, 5),

        page(html`
          <${H3}>${t('Inside it: a text and a button', 'وجواه: نص وزرار')}</${H3}>
          <${Code} lines=${['<TextView', '  android:id="@+id/textView"', '  ... wrap_content, both sizes', '  android:layout_centerHorizontal=', '    "true"', '  android:layout_centerVertical=', '    "true"', '  android:text=', '    "This is First Activity" />', '<Button', '  android:id="@+id/button"', '  ... wrap_content, both sizes', '  android:layout_below=', '    "@id/textView"', '  android:layout_centerHorizontal=', '    "true"', '  android:text=', '    "GO TO OTHER ACTIVITY" />', '</RelativeLayout>']} />
          ${S('The text is in the centre, and <code>layout_below</code> puts the button <b>below</b> it. In place of the dots write <code>layout_width</code> and <code>layout_height</code>, both <code>wrap_content</code>.', 'النص في وسط الشاشة، و <code>layout_below</code> حط الزرار <b>تحته</b>. ومكان النقط اكتب <code>layout_width</code> و <code>layout_height</code> بالقيمة <code>wrap_content</code>.')}`, 5),

        page(html`
          <${H2}>${t('activity_2.xml: three changes', 'الملف التاني: 3 تغييرات')}</${H2}>
          <${OL} items=${A ? ['الـ <code>tools:context</code> بينتهي بـ <code>Activity2</code>.', 'النص بقى:<span class="ltr">"This is Second Activity"</span>', 'كلام الزرار بقى:<span class="ltr">"open activity 2"</span>'] : ['<code>tools:context</code> ends with <code>Activity2</code>.', 'The text is "This is Second Activity".', 'The button text is "open activity 2".']} />
          ${S('The output picture has better button names than the XML slides: the second button goes <b>back</b> to the first screen ‡.', 'صورة الـ output فيها أسماء أحسن للزراير من سلايد الـ XML، لأن زرار الشاشة التانية <b>بيرجّعك</b> للأولى ‡.')}
          <div className="hf-mob5-two"><${Screen} text="This is First Activity" btn="Go To Second Activity" /><${Screen} text="This is Second Activity" btn="Go To Home Activity" /></div>
          <${Box} kind="watch">${S('Both activities must be declared in <code>AndroidManifest.xml</code>. If the second one is not, it <b>does not appear</b> when you try to start it.', 'لازم الاتنين يتسجلوا في <code>AndroidManifest.xml</code>. لو التانية مش متسجلة <b>مش هتظهر</b> لما تحاول تفتحها.')}</${Box}>`, 5),

        page(html`
          <${H2}>${t('MainActivity.java, part 1', 'كود MainActivity: الجزء 1')}</${H2}>
          <${Code} lines=${['public class MainActivity', '    extends AppCompatActivity {', '  private Button button;', '', '  @Override', '  protected void onCreate(', '      Bundle savedInstanceState) {', '    super.onCreate(', '        savedInstanceState);', '    setContentView(', '        R.layout.activity_main);', '    button = (Button)', '        findViewById(R.id.button);']} />
          <${OL} items=${A ? ['اعرض الـ layout.', 'هات الزرار بالـ <b>id</b> بتاعه.'] : ['Show the layout.', 'Find the button by its <b>id</b>.']} />
          <${Hand}>${t('the button still does nothing', 'الزرار لسه مبيعملش حاجة')}</${Hand}>`, 6),

        page(html`
          <${H3}>${t('Part 2: the tap and the intent', 'الجزء 2: الضغطة والـ intent')}</${H3}>
          <${Code} lines=${['    button.setOnClickListener(', '      new View.OnClickListener() {', '      @Override', '      public void onClick(View v) {', '        openActivity2();', '      }', '    });', '  }', '', '  public void openActivity2() {', '    // Explicit Intent', '    Intent intent = new Intent(', '        this, Activity2.class);', '    startActivity(intent);', '  }', '}']} />
          ${S('The button gets a <b>listener</b>. The click calls <code>openActivity2()</code>, which builds the explicit intent and starts it.', 'الزرار خد <b>listener</b>. الضغطة بتنادي <code>openActivity2()</code>، ودي بتعمل الـ explicit intent وتبعته.')}`, 6),

        page(html`
          <${H3}>${t('Activity2 is the mirror image', 'الـ Activity2 نفس الكود بالعكس')}</${H3}>
          <${Code} lines=${['setContentView(', '    R.layout.activity_2);', '// the click calls openActivity1()', '', 'public void openActivity1() {', '  Intent intent = new Intent(', '      this, MainActivity.class);', '  startActivity(intent);', '}']} />
          <${Box} kind="watch">${S('The slide of Activity2.java imports only AppCompatActivity and Bundle. It also needs these, or it does not compile ‡:', 'سلايد الـ Activity2 فيه اتنين imports بس. محتاج كمان دول، وإلا مش هيعمل compile ‡:')}
          <${Code} lines=${['import android.content.Intent;', 'import android.view.View;', 'import android.widget.Button;']} /></${Box}>`, 6),

        page(html`<${Fig} name="mo-5-twoscreens" head=${t('One tap, step by step', 'ضغطة واحدة خطوة خطوة')} />`, 6),

        page(html`
          <${H3}>${t('The output', 'الـ output')}</${H3}>
          <${OL} items=${A ? ['التطبيق فتح، ومكتوب:<span class="ltr">"This is First Activity"</span>', 'دوست على الزرار، فظهرت:<span class="ltr">"This is Second Activity"</span>', 'دوست على زرار التانية، فظهرت الشاشة الأولى تاني.'] : ['The app opens: "This is First Activity".', 'Press its button: "This is Second Activity".', 'Press the button there: the first screen appears again.']} />
          <${Dumb} qa=${A ? [['ليه عملنا method لوحدها اسمها openActivity2؟', 'عشان جوه الـ listener كلمة <code>this</code> معناها <b>الـ listener نفسه</b> مش الـ activity. فيا تكتب <code>MainActivity.this</code> زي الكتاب، يا تنادي method من الـ activity زي السلايد ‡.']] : [['Why a separate method openActivity2( )?', 'Inside the listener, <code>this</code> means <b>the listener</b>, not the activity. Write <code>MainActivity.this</code>, as the book does, or call a method of the activity, as the slide does ‡.']]} />`, 6),

        page(html`
          <${H2}>${t('Write it from memory', 'اكتبه من دماغك')}</${H2}>
          <${Box} kind="pencil">${S('A button opens Activity2. Tap the lines in the right order.', 'زرار بيفتح Activity2. اضغط على السطور بالترتيب الصح.')}
          <${Order} id="ord" lines=${['public void onClick(View v) {', '  openActivity2(); }', 'public void openActivity2() {', '  Intent intent =', '    new Intent(this,', '      Activity2.class);', '  startActivity(intent); }']} show=${[4, 0, 6, 2, 5, 1, 3]} /></${Box}>`, 6),

        page(html`
          <${H2}>${t('Type 2: the implicit intent', 'النوع التاني: الـ implicit intent')}</${H2}>
          <${Def}>${X('An <b>implicit intent does not specify the component</b>. It provides information of the <b>available components provided by the system</b> that is to be invoked.', 'الـ <b>implicit intent مش بيحدد الـ component</b>. إنت بتقول عايز إيه يتعمل، والسيستم يشوف <b>مين متاح عنده</b> يعمله.')}</${Def}>
          <${Code} lines=${['Intent intent =', '    new Intent(Intent.ACTION_VIEW);', 'intent.setData(Uri.parse(', '    "http://www.storename.com"));', 'startActivity(intent);']} />
          <${UL} items=${A ? ['الـ <b>action</b>: عايز إيه؟ هنا <code>ACTION_VIEW</code>.', 'الـ <b>data</b>: على إيه؟ عنوان URI من <code>Uri.parse</code>.', 'اسم الـ class: <b>مش موجود خالص</b>.'] : ['The <b>action</b>, what to do: <code>ACTION_VIEW</code>.', 'The <b>data</b>, on what: a URI made by <code>Uri.parse</code>.', 'A class name: <b>nowhere</b>.']} />`, 7),

        page(html`
          <${H3}>${t('Somebody else does the job', 'حد تاني يعمل الشغل')}</${H3}>
          <${P}>${X('It communicates between two activities of <b>different applications</b>.', 'بيوصل بين اتنين activities في <b>تطبيقين مختلفين</b>.')}</${P}>
          <${UL} items=${A ? ['سلايدات 2025: تعرض للمستخدم معلومات متجر أونلاين عن طريق تطبيق تاني يقدر يعرضها.', 'السلايدات القديمة والـ revision sheet: تعرض مكان على الخريطة عن طريق تطبيق خرائط.'] : ['2025 slides: show the user online info of a store by asking another capable app.', 'Older slides and revision sheet: show a location on a map by asking a map app.']} />
          <${H3}>${t('The book: one line, and the user types the address', 'الكتاب: سطر واحد، والعنوان من المستخدم')}</${H3}>
          <${Code} lines=${['String url = editText1', '    .getText().toString();', 'Intent intent = new Intent(', '    Intent.ACTION_VIEW,', '    Uri.parse(url));', 'startActivity(intent);']} />
          ${S('Type the address, press <b>Visit</b>, and the browser opens the page.', 'اكتب العنوان ودوس <b>Visit</b>، والـ browser هيفتح الصفحة.')}`, 7),

        page(html`
          <${H2}>${t('How does the system find somebody?', 'السيستم بيلاقي حد إزاي؟')}</${H2}>
          <${P}>${X('It <b>compares the contents of the intent to the intent filters</b> declared in the <b>manifest file</b> of other apps on the device.', '<b>بيقارن محتوى الـ intent بالـ intent filters</b> المكتوبة في <b>الـ manifest</b> بتاع التطبيقات التانية على الجهاز.')}</${P}>
          ${S('The figure has three numbered arrows. Draw it with them:', 'الرسمة فيها 3 أسهم مترقمة. ارسمها بيهم:')}
          <${OL} items=${A ? ['الـ <b>Activity A</b> بتعمل Intent فيه action، وتبعته لـ <code>startActivity()</code>.', 'الـ <b>Android System</b> بيدور في كل التطبيقات على intent filter مطابق.', 'لما يلاقي المطابق، بيشغل <b>Activity B</b> بإنه ينادي <code>onCreate()</code> بتاعتها ويديها الـ Intent.'] : ['<b>Activity A</b> creates an Intent with an action description and passes it to <code>startActivity()</code>.', 'The <b>Android System</b> searches all apps for an intent filter that matches the intent.', 'When a match is found, the system starts the matching activity (<b>Activity B</b>) by invoking its <code>onCreate()</code> method and passing it the Intent.']} />
          <${Box} kind="watch">${S('<b>Several</b> filters are compatible? The system <b>displays a dialog</b>, and the user picks the app.', 'لو <b>أكتر من واحد</b> مطابق، السيستم <b>بيعرض dialog</b> والمستخدم يختار التطبيق.')}</${Box}>`, 8),

        page(html`<${Fig} name="mo-5-deliver" head=${t('Try a web page, then a map', 'جرّب صفحة ويب وبعدها خريطة')} />`, 8),
        page(html`<${Box} kind="exam" title=${PQ}>${pq('p-dialog', /^An app sends an intent with ACTION_VIEW/)}</${Box}>`, 8),
        page(html`<${Box} kind="exam" title=${PQ}>${pq('p-where', /^Where are intent filters declared/)}<${Gap} h=${10} />${pq('p-tf', /^An implicit intent contains the class name/)}</${Box}>`, 8),

        page(html`
          <${H2}>${t('Side by side', 'جنب بعض')}</${H2}>
          <${TB} cols="84px 1fr 1fr" rows=${A ? [['النقطة', 'الـ explicit', 'الـ implicit'], ['الـ component', 'متحدد باسم الـ class', 'مش متحدد'], ['بتدّي إيه', 'الـ context والـ class', 'الـ action والـ data'], ['مكانه', 'جوه تطبيقك', 'بين activities في تطبيقات مختلفة'], ['مين بيلاقي الهدف', 'إنت مسميه', 'السيستم، بالـ intent filters'], ['أكتر من مطابق', 'مستحيل، الـ class واحد', 'بيظهر dialog'], ['الكود', '<code>new Intent(this, X.class)</code>', '<code>new Intent(Intent.ACTION_VIEW)</code> ومعاها <code>setData</code>']] : [['Point', 'Explicit', 'Implicit'], ['Component', 'specified by its class name', 'not specified'], ['You give', 'context and class', 'action and data'], ['Usual place', 'inside your own app', 'between activities of different applications'], ['Who finds the target', 'you name it', 'the system, by the intent filters'], ['More than one match', 'not possible, one class is named', 'a dialog lets the user pick'], ['Code', '<code>new Intent(this, X.class)</code>', '<code>new Intent(Intent.ACTION_VIEW)</code> + <code>setData</code>']]} />
          <${Hand}>${X('quick test: is there a <code>.class</code> in the line?', 'اختبار سريع: دوّر على <bdi dir="ltr"><code>.class</code></bdi> في السطر')}</${Hand}>`, 9),

        page(html`<${Fig} name="mo-5-which" head=${t('Explicit or implicit?', 'ده explicit ولا implicit؟')} />`, 9),

        page(html`
          <${Fireside} sub=${t('Tonight: who needs a name?', 'الليلة: مين محتاج اسم؟')} />
          <${Chat} names=${[t('Explicit', 'الـ explicit'), t('Implicit', 'الـ implicit')]} lines=${A ? [[0, 'أنا بكتب <b>اسم الـ class</b> على الظرف. مفيش لخبطة.'], [1, 'وأنا بكتب <b>المطلوب</b> بس: اعرض العنوان ده.'], [0, 'وتعرف منين مين هيستلم؟'], [1, 'السيستم بيقارنني بالـ <b>intent filters</b>.'], [0, 'ولو تلاتة ينفعوا؟'], [1, 'بيظهر <b>dialog</b> والمستخدم يختار.'], [0, 'أنا شغلي جوه التطبيق بتاعي.'], [1, 'وأنا بوصل لتطبيقات عمرك ما شفت الكود بتاعها.']] : [[0, 'I write the <b>class name</b> on the envelope. No confusion.'], [1, 'I write only <b>the job</b>: view this address.'], [0, 'Then who receives you?'], [1, 'The system compares me with the <b>intent filters</b>.'], [0, 'And if three apps fit?'], [1, 'A <b>dialog</b> appears and the user picks.'], [0, 'I work inside my own app.'], [1, 'I reach apps whose code you have never seen.']]} />`, 9),

        page(html`
          <${Box} kind="exam" title=${t('Final 2023/24, summer (8 marks)', 'فاينل الصيف 2023/24 (8 درجات)')}><p className="hf-mob5-q">What is intent? What is the purpose of using intents? Describe types of intents.</p></${Box}>
          ${S('Also Essay 7 of the revision sheet. Write yours first: definition, <b>three</b> uses, <b>two</b> types with code.', 'وهو كمان Essay 7 في الـ revision sheet. اكتب إجابتك الأول: التعريف و<b>3</b> استخدامات و<b>نوعين</b> بالكود.')}
          <${Reveal} id="es1">
            ${S('<b>Intent:</b> the message that is passed between components such as activities, content providers, broadcast receivers and services.', 'التعريف: <span class="ltr"><b>Intent:</b> the message that is passed between components such as activities, content providers, broadcast receivers and services.</span>')}<${Gap} />
            <${TB} cols="1fr 1fr" rows=${[[t('Purpose', 'الـ purpose'), t('Pass it to', 'ابعته لـ')], [t('1. Start an activity', '1. تشغيل activity'), '<code>startActivity( )</code>'], [t('2. Start a service', '2. تشغيل service'), '<code>startService( )</code>'], [t('3. Deliver a broadcast (battery low)', '3. إرسال broadcast (البطارية ضعيفة)'), '<code>sendBroadcast( )</code>']]} />
          </${Reveal}>`, 9),

        page(html`
          <${H3}>${t('The same answer: the types', 'باقي الإجابة: الأنواع')}</${H3}>
          ${S('<b>1. Explicit:</b> specifies the component by its <b>class name</b>. Usually inside your own app.', '<b>الأول explicit:</b> بيحدد الـ component <b>باسم الـ class</b>. وغالبًا جوه تطبيقك.')}
          <${Code} lines=${['Intent i = new Intent(this,', '    SecondActivity.class);', 'startActivity(i);']} />
          ${S('<b>2. Implicit:</b> does not specify it. It gives the action and data; the system compares them with the <b>intent filters</b> in the manifest files. Several matches: a dialog.', '<b>التاني implicit:</b> مش بيحدده. بيدّي action و data، والسيستم يقارنهم بالـ <b>intent filters</b> في الـ manifest. ولو فيه أكتر من مطابق بيظهر dialog.')}
          <${Code} lines=${['Intent intent =', '    new Intent(Intent.ACTION_VIEW);', 'intent.setData(Uri.parse(', '    "http://www.storename.com"));', 'startActivity(intent);']} />`, 9),

        page(html`
          <${H2}>${t('Older slides: open the envelope', 'سلايدات قديمة: افتح الظرف')}</${H2}>
          <${P}>${X('An <b>Intent object</b> carries two kinds of information:', 'الـ <b>Intent object</b> شايل نوعين معلومات:')}</${P}>
          <${UL} items=${A ? ['حاجات <b>السيستم</b> بيعرف منها يشغل أنهي component.', 'حاجات <b>الـ component المستقبل</b> محتاجها عشان ينفذ المطلوب صح.'] : ['what the <b>system</b> uses to determine which component to start;', 'what the <b>recipient component</b> uses to perform the action properly.']} />
          ${S('Six things: <b>Component Name, Action, Data, Category, Extras, Flag</b>.', 'جواه 6 حاجات بالترتيب:<span class="ltr"><b>Component Name, Action, Data, Category, Extras, Flag</b></span>')}
          <${TB} cols="100px 1fr" rows=${A ? [['الحاجة', 'الـ methods'], ['1. الـ component name', 'بنحطه بـ <code>setComponent()</code> أو <code>setClass()</code> أو <code>setClassName()</code><br>وبنقراه بـ <code>getComponent()</code>'], ['2. الـ action', 'بنحطها بـ <code>setAction()</code><br>وبنقراها بـ <code>getAction()</code>']] : [['Thing', 'Methods'], ['1. Component name', 'set: <code>setComponent()</code>, <code>setClass()</code>, <code>setClassName()</code><br>read: <code>getComponent()</code>'], ['2. Action: the general task', 'set: <code>setAction()</code><br>read: <code>getAction()</code>']]} />`, 10),

        page(html`<${Fig} name="mo-5-six" head=${t('Tap each of the six', 'اضغط على كل واحدة من الستة')} />`, 10),

        page(html`
          <${H3}>${t('Older slides: the actions', 'سلايدات قديمة: الـ actions')}</${H3}>
          <${TB} cols="148px 1fr" rows=${[[t('Action', 'الـ action'), t('Meaning', 'المعنى')], ['<code>ACTION_CALL</code>', t('start a call from the device', 'يبدأ مكالمة من الجهاز')], ['<code>ACTION_EDIT</code>', t('edit the data the user sees', 'تعديل الـ data اللي قدام المستخدم')], ['<code>ACTION_MAIN</code>', t('initial activity of a task; no input, no output', 'أول activity في الـ task، من غير input ولا output')], ['<code>ACTION_DIAL</code>', t('display a dialer', 'يعرض لوحة الاتصال')], ['<code>ACTION_HEADSET_PLUG</code>', t('headset plugged in or out', 'السماعة اتوصلت أو اتشالت')], ['<code>ACTION_SCREEN_ON</code>', t('the screen has turned on ‡', 'الشاشة فتحت ‡')], ['<code>ACTION_BATTERY_LOW</code>', t('warning: low battery', 'تحذير إن البطارية ضعيفة')], ['<code>ACTION_VIEW</code>', t('display data to the user', 'يعرض data للمستخدم')]]} />
          <${Box} kind="watch">${S('The slide prints ACTION_SCREENON "for turning on the screen". The constant is <code>ACTION_SCREEN_ON</code>, and the system broadcasts it <b>after</b> the screen turns on ‡.', 'السلايد كاتبها ACTION_SCREENON وإنها بتفتح الشاشة. الصح إن السيستم بيبعتها <b>بعد</b> ما الشاشة تفتح ‡.')}</${Box}>`, 10),

        page(html`
          <${H2}>${t('Older slides: 3. Data', 'سلايدات قديمة: رقم 3 الـ data')}</${H2}>
          <${P}>${X('The <b>URI</b> (Uniform Resource Identifier) of the data, and often its <b>type</b> (MIME type) too.', 'عنوان الـ data اللي هو <b>الـ URI</b> (Uniform Resource Identifier)، ومهم كمان <b>نوعها</b> (MIME type).')}</${P}>
          ${S('Why the type? An activity that displays images probably cannot play an audio file, even if the URIs look similar. The type helps the system find the <b>best component</b>.', 'ليه النوع؟ لأن اللي بيعرض صور غالبًا مش هيعرف يشغل صوت حتى لو شكل العنوان قريب. النوع بيساعد السيستم يلاقي <b>أنسب component</b>.')}
          ${S('The action generally dictates the type of data. With <code>ACTION_EDIT</code>, the data should be the URI of the document to edit.', 'والـ action هو اللي بيحدد نوع الـ data في العادي. مع <code>ACTION_EDIT</code> لازم تبعت URI الملف اللي هيتعدل.')}
          <${Code} lines=${['Uri imageUri = Uri.parse(', '  "file:///storage/emulated/0/"', '  + "Pictures/profile.jpg");']} />
          ${S('The slide wrote this example in Kotlin; this is the Java form ‡.', 'السلايد كاتب المثال ده Kotlin، وده شكله بالـ Java ‡.')}`, 11),

        page(html`
          <${H3}>${t('4. Category: optional, any number', 'رقم 4 الـ category: اختيارية وبأي عدد')}</${H3}>
          ${S('Additional information about the <b>kind of component</b> that should handle the intent.', 'معلومة زيادة عن <b>نوع الـ component</b> اللي المفروض يتعامل مع الـ intent.')}
          <${TB} cols="106px 1fr" rows=${A ? [['الـ category', 'معناها'], ['BROWSABLE', 'ينفع يتفتح من الـ browser عشان يعرض data أو رسالة'], ['GADGET', 'الـ activity تتحط جوه component بيستضيف gadgets'], ['HOME', 'بتعرض الصفحة الرئيسية للجهاز']] : [['Category', 'Meaning'], ['BROWSABLE', 'can be invoked in browsers to display data or a message'], ['GADGET', 'can be added inside components that host gadgets'], ['HOME', 'displays the home page of the device']]} />
          ${S('Add with <code>addCategory()</code>, delete with <code>removeCategory()</code>, get them all with <code>getCategories()</code>. The slide misprints the last two ‡.', 'بنضيف بـ <code>addCategory()</code>، ونمسح بـ <code>removeCategory()</code>، ونجيبهم كلهم بـ <code>getCategories()</code>. السلايد كاتب آخر اسمين غلط ‡.')}
          `, 11),

        page(html`
          <${H3}>${t('5. Extras and 6. Flag', 'رقم 5 الـ extras ورقم 6 الـ flag')}</${H3}>
          <${UL} items=${A ? ['الـ <b>extras</b>: أزواج key و value بنضيفها بـ <code>putExtra()</code>.', 'الـ <b>flags</b>: بنضيفها بـ <code>addFlags()</code> وبتقول للسيستم يتعامل مع الـ intent إزاي. الكتاب مستخدم <code>FLAG_INCLUDE_STOPPED_PACKAGES</code> عشان الـ broadcast يوصل لتطبيق واقف.'] : ['<b>Extras</b>: key-value pairs, added with <code>putExtra()</code>.', '<b>Flags</b>: added with <code>addFlags()</code>; they tell the system how to treat the intent. The book uses <code>FLAG_INCLUDE_STOPPED_PACKAGES</code> to let a broadcast reach a stopped app.']} />
          <${Box} kind="exam" title=${PQ}>${pq('p-set', /Which method does not set the component name/)}</${Box}>`, 11),

        page(html`
          <${H2}>${t('Older slides: the intent filter', 'سلايدات قديمة: الـ intent filter')}</${H2}>
          <${Def}>${X('<b>Intent filters</b> are expressions in the <b>manifest file</b>, nested inside a component, that say which intents the component accepts.', 'الـ <b>intent filters</b> تعبيرات مكتوبة في <b>الـ manifest</b> جوه الـ component، وبتقول هو بيقبل أنهي intents.')}</${Def}>
          <${TB} cols="100px 1fr" rows=${A ? [['العنصر', 'بيحدد إيه'], ['<code>&lt;action&gt;</code>', 'الـ action اللي بيقبله'], ['<code>&lt;data&gt;</code>', 'الـ data المقبولة: أجزاء الـ URI (scheme, host, port, path) والـ MIME type'], ['<code>&lt;category&gt;</code>', 'الـ category المقبولة']] : [['Element', 'What it defines'], ['<code>&lt;action&gt;</code>', 'the intent action that it accepts'], ['<code>&lt;data&gt;</code>', 'the acceptable data: parts of the URI (scheme, host, port, path) and the MIME type'], ['<code>&lt;category&gt;</code>', 'the intent category that is acceptable']]} />
          <${Box} kind="watch">${S('Write the <b>literal string</b> <code>"android.intent.action.SEND"</code>, not the constant <code>Intent.ACTION_SEND</code>. And the tag is <code>&lt;action&gt;</code>; the slide once prints &lt;actions&gt; ‡.', 'اكتب <b>الـ string كامل</b> <code>"android.intent.action.SEND"</code> مش الـ constant بتاع Java. والـ tag اسمه <code>&lt;action&gt;</code>، والسلايد كاتبه مرة بالجمع ‡.')}</${Box}>`, 12),

        page(html`
          <${H3}>${t('Read this filter', 'اقرا الـ filter ده')}</${H3}>
          <${Code} lines=${['<activity', '  android:name="com.ivangarzab', '    .examples.SendActivity"', '  android:exported="false">', '  <intent-filter>', '    <action android:name=', '     "android.intent.action.SEND"/>', '    <category android:name=', '     "android.intent.category', '     .DEFAULT"/>', '    <data android:mimeType=', '     "text/plain"/>', '  </intent-filter>', '</activity>']} />
          ${S('<b>SendActivity</b> accepts the action <b>SEND</b>, category <b>DEFAULT</b>, data of type <b>text/plain</b>. An intent that shares a picture does not match. (Long names are broken only for this page.)', 'الـ <b>SendActivity</b> بتقبل action اسمه <b>SEND</b> مع category اسمها <b>DEFAULT</b> ونص عادي <code>text/plain</code>. لو حد بيشارك صورة مش هتطابق. (الأسماء الطويلة اتقسمت عشان الصفحة بس.)')}`, 12),

        page(html`<${Fig} name="mo-5-filter" head=${t('Does the intent pass?', 'الـ intent هيعدي؟')} />`, 12),

        page(html`
          <${H3}>${t('Small print of the filter', 'تفاصيل صغيرة في الـ filter')}</${H3}>
          <${UL} items=${A ? ['مكتوب <code>exported="false"</code> يعني <b>التطبيق نفسه بس</b> يقدر يفتحها. عشان تستقبل من تطبيقات تانية لازم <code>"true"</code> ‡.', 'الـ activity محتاجة <b>DEFAULT</b> عشان تستقبل implicit intents من <code>startActivity( )</code> ‡.', 'من الكتاب: الـ filter ممكن يتحط على <b>activity أو service أو broadcast receiver</b>.', 'مثال الكتاب بيقبل VIEW مع السطر ده، فيقدر يرد على طلب عرض صفحة ويب:<span class="ltr"><code>&lt;data android:scheme="http"/&gt;</code></span>'] : ['<code>exported="false"</code> means <b>only the same app</b> can start this activity. To receive intents from other apps it must be <code>"true"</code> ‡.', 'An activity needs the <b>DEFAULT</b> category to receive implicit intents from <code>startActivity( )</code> ‡.', 'The book: filters can be linked with an <b>activity, service or broadcast receiver</b>.', 'Its example accepts VIEW with <code>&lt;data android:scheme="http"/&gt;</code>, so it can answer a request to show a web page.']} />
          <${Box} kind="brain">${S('An app shares a <b>picture</b> with the action SEND. Will SendActivity get it?', 'تطبيق بيشارك <b>صورة</b> بـ action اسمه SEND. هتوصل للـ SendActivity؟')}<${Reveal} id="pic">${S('No: the action matches, but the type is not text/plain.', 'لأ: الـ action مطابق، بس النوع مش نص عادي.')}</${Reveal}></${Box}>`, 12),

        page(html`
          <${H2}>${t('From the book: what is a Context?', 'من الكتاب: يعني إيه Context؟')}</${H2}>
          <${P}>${X('The first argument of <code>new Intent(...)</code> is a <b>Context</b>: an abstract class, a <b>superclass of Activity</b>, that refers to information about the current running environment.', 'أول argument في <code>new Intent(...)</code> هو الـ <b>Context</b>: ده abstract class، <b>والـ Activity بترث منه</b>، وبيشاور على معلومات البيئة اللي شغالين فيها.')}</${P}>
          ${S('The second argument is the class that should get the message, like the <b>address on the envelope</b>.', 'والـ argument التاني هو الـ class اللي هيستلم، زي <b>العنوان على الظرف</b>.')}
          <${TB} cols="1fr 1fr" rows=${A ? [['نوع الـ context', 'عايش لحد إمتى'], ['الـ Activity context', 'طول ما الـ activity موجودة، وبيختفي بعد <code>onDestroy()</code>'], ['الـ Application context', 'طول ما التطبيق عايش']] : [['Context', 'How long it lives'], ['Activity context', 'as long as the activity exists; it goes after <code>onDestroy()</code>'], ['Application context', 'as long as the application does']]} />
          <${Hand}>${t('that is why both this and getApplicationContext( ) work', 'عشان كده الشكلين اللي فاتوا شغالين')}</${Hand}>`, 13),

        page(html`
          <${H3}>${t('Put data in the envelope', 'حط data جوه الظرف')}</${H3}>
          <${Code} lines=${['Intent i = new Intent(', '    getApplicationContext(),', '    ActivityTwo.class);', 'i.putExtra("Value1",', '    "Android By Javatpoint");', 'i.putExtra("Value2",', '    "Simple Tutorial");', 'startActivity(i);']} />
          ${S('<code>putExtra(key, value)</code> adds a key-value pair, <b>before</b> <code>startActivity(i)</code>.', 'النداء <code>putExtra(key, value)</code> بيضيف زوج key و value <b>قبل</b> سطر <code>startActivity(i)</code>.')}
          <${Box} kind="watch">${S('In the printed book the last line was swallowed by a comment. Without <code>startActivity(i);</code> nothing opens ‡.', 'في الكتاب المطبوع آخر سطر وقع جوه comment بالغلط. من غير <code>startActivity(i);</code> مفيش حاجة هتتفتح ‡.')}</${Box}>`, 13),

        page(html`
          <${H3}>${t('Take it out in ActivityTwo', 'طلّعها في الشاشة التانية')}</${H3}>
          <${Code} lines=${['Bundle extras =', '    getIntent().getExtras();', 'String value1 =', '    extras.getString("Value1");', 'String value2 =', '    extras.getString("Value2");', 'Toast.makeText(', '    getApplicationContext(),', '    "Values are:\\n First value: "', '    + value1 + "\\n Second Value: "', '    + value2,', '    Toast.LENGTH_LONG).show();']} />
          <div className="hf-mob5-scr hf-in"><pre>${['Values are:', ' First value: Android By Javatpoint', ' Second Value: Simple Tutorial'].join('\n')}</pre></div>
          <${Hand} red=${true}>${t('same keys on both sides', 'نفس الـ keys في الناحيتين')}</${Hand}>`, 13),

        page(html`<${Fig} name="mo-5-extras" head=${t('Two values travel by key', 'قيمتين مسافرين بالـ key')} />`, 13),

        page(html`
          <${H3}>${t('Getting a result back', 'لو عايز نتيجة ترجع')}</${H3}>
          <${OL} items=${A ? ['افتح الشاشة بـ <code>startActivityForResult()</code>.', 'لما تخلص، النتيجة بتوصل للـ callback <code>onActivityResult()</code> في الـ activity <b>الأولى</b>.'] : ['Start the activity with <code>startActivityForResult()</code>.', 'When it completes, the result arrives at the <code>onActivityResult()</code> callback of the <b>first</b> activity.']} />
          <${Hand}>${t('the "results" arrow of the figure', 'ده سهم الـ results اللي في الرسمة')}</${Hand}>
          <${Match} id="who" left=${['<code>putExtra</code>', '<code>getExtras</code>', '<code>setData</code>', '<code>onActivityResult</code>', '<code>startActivity</code>']} right=${A ? ['بتستقبل النتيجة', 'بتبعت الـ intent', 'بتحط key و value', 'بتحط الـ URI', 'بترجّع Bundle']  : ['receives the result', 'sends the intent', 'adds a key and a value', 'gives the URI', 'returns a Bundle']} answer=${[2, 4, 3, 0, 1]} />`, 13),

        page(html`
          <${H2}>${t('Find the three mistakes', 'طلّع التلات غلطات')}</${H2}>
          ${S('A tap should open Activity2 with a name in the extras.', 'الضغطة المفروض تفتح Activity2 ومعاها اسم في الـ extras.')}
          <${Errors} id="er" lines=${[['b.setOnClickListener('], [' new View.OnClickListener() {'], [' public void onClick(View v) {'], ['  Intent i = new Intent('], ['    this,', '    MainActivity.this,', 'Inside the listener <b>this</b> is the listener, not a Context ‡.', 'جوه الـ listener كلمة <b>this</b> هي الـ listener نفسه، مش Context ‡.'], ['    "Activity2");', '    Activity2.class);', 'An explicit intent needs the <b>class</b>, not its name as text.', 'الـ explicit intent عايز <b>الـ class</b> نفسه، مش اسمه كنص.'], ['  i.putExtra("name", "Mona");'], ['  // open it', '  startActivity(i);', 'The intent was built but never <b>sent</b>.', 'الـ intent اتعمل بس <b>متبعتش</b>.'], [' }'], ['});']]} />`, 13),

        page(html`
          <${Bullets} items=${A ? ['الـ intent رسالة بين الـ components.', 'ليه 3 استخدامات: activity و service و broadcast، وكل واحد له method.', 'الـ explicit فيه اسم الـ class، وبيشتغل جوه تطبيقك.', 'الـ implicit فيه action و data، والسيستم يقارن بالـ intent filters في الـ manifest.', 'أكتر من مطابق يعني dialog.', 'الرسمة بالترتيب: Activity A وبعدها الـ Android System وبعدها Activity B بـ <code>onCreate()</code>.', 'الـ Intent object فيه 6 حاجات، والـ filter فيه 3 عناصر.', 'الـ extras بتتحط بـ <code>putExtra</code> وتتقري بنفس الـ key.', 'من غير <code>startActivity(i);</code> مفيش حاجة بتتفتح.'] : ['An intent is a message passed between components.', 'Three uses: activity, service, broadcast, each with its own method.', 'Explicit: names the class, inside your own app.', 'Implicit: action and data; the system compares with the intent filters in the manifest.', 'Several matches: a dialog.', 'The figure: Activity A, Android System, Activity B with <code>onCreate()</code>.', 'The Intent object has six parts; a filter has three elements.', 'Extras go in with <code>putExtra</code> and come out with the same key.', 'Without <code>startActivity(i);</code> nothing opens.']} />`, 13),

        page(html`
          <div className="hf-end">
            <${H1}>${t('Message delivered', 'الرسالة وصلت')}</${H1}>
            <${P}>${t('You can write an intent, send it, and say who will open it.', 'بقيت تعرف تكتب intent وتبعته وتقول مين هيفتحه.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [5], t: Date.now() } }}>${t('Take the Lecture 5 quiz', 'حل كويز المحاضرة 5')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 5, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 5, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`, 13)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
