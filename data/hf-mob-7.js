// Head First chapter for Mobile Application Development Lecture 7 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Broadcast receivers: what they are, broadcasting and receiving, static and dynamic, the system events, the class, both registrations, sending your own broadcast,
// and the three comparisons (static / dynamic, receiver / service, receiver / listener). Every fact comes from the lecture's notes (‡ = not on the slides).
(function () {
  const H = window.HF; H.chapters.mob = H.chapters.mob || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-mob7')) {
    const s = document.createElement('style'); s.id = 'hf-css-mob7';
    s.textContent = `
.hfb .hf-mob7-tb, .hfb .hf-mob7-tf code, .hfb .hf-mcq code{ font-variant-ligatures:none; }
.hfb .hf-mob7-c .hf-code{ font-size:13px; line-height:1.36; padding:6px 9px; } .hfb .hf-mob7-c .hf-code > div{ min-height:1.36em; }
.hfb .hf-mob7-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-mob7-tb code{ font-size:12.4px; white-space:normal; overflow-wrap:anywhere; padding:0 3px; }
.hfb .hf-mob7-tb code{ font-size:12.4px; white-space:normal; overflow-wrap:anywhere; padding:0 3px; }
.hfb .hf-mob7-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-mob7-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); } .hfb .hf-mob7-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-mob7-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; } .hfb .hf-mob7-tb code{ font-family:var(--mono); font-size:13px; }
.hfb .hf-mob7-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; } .hfb .hf-mob7-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; }
.hfb .hf-mob7-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); } .hfb .hf-mob7-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); overflow-wrap:anywhere; } .hf-ar .hf-mob7-two p, .hf-ar .hf-mob7-two b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.52; }
.hfb .hf-mob7-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; } .hfb .hf-mob7-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-mob7-ol li > i{ position:absolute; left:0; top:0; width:20px; height:20px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12.5px/20px var(--body); text-align:center; font-style:normal; }
.hf-ar .hf-mob7-ol li{ font-family:"IBM Plex Sans Arabic", var(--body); padding-left:0; padding-right:27px; line-height:1.52; } .hf-ar .hf-mob7-ol li > i{ left:auto; right:0; top:1px; } .hfb .hf-mob7-ol code{ font-family:var(--mono); font-size:.88em; background:var(--hf-grey); padding:0 3px; border-radius:3px; }
.hfb .hf-mob7-tf{ display:grid; gap:9px; direction:ltr; text-align:left; } .hfb .hf-mob7-tf .r{ display:grid; grid-template-columns:minmax(0,1fr) auto; gap:4px 8px; align-items:center; border-bottom:1px dotted var(--faint); padding-bottom:7px; }
.hfb .hf-mob7-tf .r p{ margin:0; font:600 14px/1.32 var(--body); color:var(--ink); } .hfb .hf-mob7-tf .r small{ display:block; font:600 13px/1.3 var(--body); color:var(--graphite); } .hfb .hf-mob7-tf .b{ display:flex; gap:5px; }
.hfb .hf-mob7-tf button{ width:38px; height:34px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); font:800 14px/1 var(--body); cursor:pointer; } .hfb .hf-mob7-tf button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-mob7-tf button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-mob7-why{ margin:9px 0 0; min-height:76px; font-size:13.5px; line-height:1.38; color:var(--ink); background:var(--hf-grey); border-radius:6px; padding:7px 9px; } .hf-ar .hf-mob7-why{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-mob7-q{ margin:0; direction:ltr; text-align:left; font:600 14px/1.36 var(--body); color:var(--ink); }
.hfb .hf-mob7-er{ display:grid; gap:1px; direction:ltr; } .hfb .hf-mob7-er button{ display:block; width:100%; text-align:left; font:500 13px/1.3 var(--mono); font-variant-ligatures:none; white-space:pre; overflow:hidden; border:1.3px solid transparent; border-left:4px solid var(--hf-grey2); border-radius:5px; padding:3px 7px; min-height:24px; background:var(--paper); color:var(--ink); cursor:pointer; } .hfb .hf-mob7-er button.ok{ border-color:var(--ok); font-weight:700; } .hfb .hf-mob7-er button.no{ opacity:.6; border-color:var(--graphite); }
`;
    document.head.appendChild(s);
  }

  const Code = ({ lines }) => html`<div className="hf-mob7-c"><${H.K.Code} lines=${lines} /></div>`;

  // several of the doctors' True / False questions together: tap T or F, one place for the reason
  function TrueFalse({ id, qs }) {
    const ar = useAr(), [pick, setPick] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null), L = last == null ? null : qs[last], p = pick[last];
    return html`<div><div className="hf-mob7-tf hf-in">${qs.map(([q], j) => html`<div key=${j} className="r"><p><small className="src">${q.src}</small>${T(q.q)}</p><span className="b">${['T', 'F'].map((x, k) => html`<button key=${x} aria-label=${k ? 'False' : 'True'} aria-pressed=${String(pick[j] === k)} className=${pick[j] == null ? '' : k === q.a ? 'ok' : k === pick[j] ? 'no' : ''} onClick=${() => { if (pick[j] == null) setPick(Object.assign({}, pick, { [j]: k })); setLast(j); }}>${x}</button>`)}</span></div>`)}</div>
      <p className="hf-mob7-why" dir=${ar ? 'rtl' : 'ltr'}>${!L ? (ar ? 'اختار T أو F، والسبب هيظهر هنا.' : 'Tap T or F. The reason appears here.') : T(ar && L[1] && L[1][p] ? L[1][p] : L[0].o[p][1])}</p></div>`;
  }

  // find the errors: tap a line. lines: [text, corrected text or nothing, reason, Arabic reason]
  function Errors({ id, lines }) {
    const ar = useAr(), [got, setGot] = H.K.useSlot(id, []), [last, setLast] = H.K.useSlot(id + ':l', null), all = lines.map((x, j) => x[1] ? j : -1).filter(j => j >= 0), n = got.filter(j => all.includes(j)).length, z = last == null ? null : lines[last];
    return html`<div className="hf-in"><div className="hf-mob7-er">${lines.map((x, j) => html`<button key=${j} className=${got.includes(j) ? (x[1] ? 'ok' : 'no') : ''} onClick=${() => { if (!got.includes(j)) setGot(got.concat(j)); setLast(j); }}>${got.includes(j) && x[1] ? x[1] : x[0]}</button>`)}</div>
      <p className="hf-mob7-why" dir=${ar ? 'rtl' : 'ltr'}>${z ? (z[1] ? T(ar ? z[3] : z[2]) : ar ? 'السطر ده سليم.' : 'This line is fine.') : ar ? 'اضغط على السطر الغلط، وهيتصلح لوحده.' : 'Tap a wrong line. It corrects itself.'}</p>
      <div className="hf-row" style=${{ marginTop: '6px' }}><button className="hf-btn" onClick=${() => { setGot(all); setLast(all[all.length - 1]); }}>${ar ? 'ورّيني كلهم' : 'Show all'}</button><button className="hf-btn" onClick=${() => { setGot([]); setLast(null); }}>${ar ? 'من الأول' : 'Start again'}</button><span className="hf-score"><bdi dir="ltr">${n} / ${all.length}</bdi></span></div></div>`;
  }

  H.chapters.mob[7] = {
    title: 'Broadcast Receivers', kicker: 'Chapter 7', run: 'broadcast receivers',
    ar: { title: 'الـ Broadcast Receivers', kicker: 'الفصل 7', run: 'الـ broadcast receivers' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 7), arL = (window.AR && window.AR.mob && window.AR.mob.lectures && window.AR.mob.lectures[7]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without)
      const find = (re, src) => lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src);
      const ask = (id, re, src) => { const i = find(re, src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), PQ = t('Practice question', 'سؤال تدريب');
      const tf = (id, res) => html`<${TrueFalse} id=${id} qs=${res.map(re => { const i = find(re, true); return [lec.quiz[i], arQ[i]]; })} />`;
      const secs = lec.notes.map((s, i) => (A && arL.notes && arL.notes[i] && arL.notes[i].h) || s.h);
      let secWas = -1;
      const page = (el, sec) => { const go = typeof sec === 'number' && sec !== secWas; if (go) secWas = sec; return { el, sec: typeof sec === 'number' ? (go ? secs[sec] : undefined) : sec }; };
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const Q = s => html`<p className="hf-mob7-q">${T(s)}</p>`;
      const OL = ({ items, from = 1 }) => html`<ol className="hf-mob7-ol hf-in">${items.map((x, i) => html`<li key=${i}><i>${i + from}</i>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows, ltr }) => html`<div className="hf-mob7-tb hf-in" dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-mob7-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Your alarm app must set tomorrow\'s alarm again after the phone restarts. But after a restart <b>nobody has opened your app</b>. So who runs your code?', 'تطبيق المنبه بتاعك لازم يظبط منبه بكرة تاني بعد ما الموبايل يعمل restart. بس بعد الـ restart <b>محدش فتح تطبيقك</b>. طيب مين هيشغّل الكود بتاعك؟')}</${Box}>
          <${Reveal} id="b0">${S('The <b>system</b>. It announces "boot completed", and a <b>broadcast receiver</b> of your app that waits for this message is called.', 'اللي هيشغّله هو <b>السيستم</b>. بيعلن إن الموبايل خلص فتح، والـ <b>broadcast receiver</b> بتاعك اللي مستني الرسالة دي بيتنادى.')}</${Reveal}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Answer first</b>, then open the answer.', '<b>جاوب الأول</b>، وبعدين افتح الإجابة.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('True, but not on the slides, or the slide has a slip.', 'معلومة صح بس مش في السلايدز، أو السلايد فيه سهو.')}</span></div>
          </div>
          ${S('Two comparisons of this chapter were <b>exam essays</b>: 8 marks and 6 marks.', 'في الفصل ده مقارنتين جم <b>أسئلة مقالية</b>: واحدة بـ 8 درجات وواحدة بـ 6.')}`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open"><div className="hf-chap"><span className="n">7</span><span className="t">${t('events, intents, static, dynamic', 'أحداث و intents و static و dynamic')}</span></div></div>
          <${H1}>${t('Something just happened', 'فيه حاجة حصلت حالًا')}</${H1}>
          <${Talk} who="os">${X('Attention everybody! The <b>battery is low</b>. I repeat: the battery is low.', 'انتباه للجميع! <b>البطارية ضعفت</b>. بكرر: البطارية ضعفت.')}</${Talk}>
          <${Talk} who="proc" flip=${true}>${X('That is my message! I am a <b>receiver</b>. I will turn the heavy animations off and go back to sleep.', 'دي الرسالة اللي مستنيها! أنا <b>receiver</b>. هوقف الحركة التقيلة وأرجع أنام.')}</${Talk}>
          <${P}>${X('The word that marks a broadcast receiver is <b>event</b>: something happened in the system, and the receiver <b>responds accordingly</b>.', 'الكلمة اللي تميز الـ broadcast receiver هي <b>event</b>: حصلت حاجة في السيستم، والـ receiver <b>بيرد عليها</b>.')}</${P}>`, 0),

        page(html`
          <${H2}>${t('Third of four', 'التالت من أربعة')}</${H2}>
          ${S('The <b>four core components</b> of a mobile application. Activities and services are finished; this chapter is the third.', 'دول <b>الـ 4 components الأساسية</b>. خلصنا الـ activities والـ services، والفصل ده عن التالت.')}
          <${TB} cols="98px 1fr" rows=${A ? [['الـ component', 'هو إيه'], ['Activity', 'شاشة واحدة (single screen) المستخدم شايفها'], ['Service', 'جزء من التطبيق شغال <b>وقت طويل في الخلفية</b> (مش process ولا thread لوحده)'], ['Broadcast receiver', 'بيستنى <b>events معينة من سيستم Android</b>، زي إن جهاز wireless اتلاقى، ويرد عليها'], ['Content provider', 'بيدير <b>بيانات التطبيق</b> (غالبًا في database) والوصول ليها. ده المحاضرة 8']] : [['Component', 'What it is'], ['Activity', 'A "single screen" that is visible to the user'], ['Service', '<b>Long-running background</b> "part" of the app (not a separate process or thread)'], ['Broadcast receiver', '<b>Listens for particular Android system "events"</b>, e.g. "found wireless device", and responds accordingly'], ['Content provider', 'Manages <b>app data</b> (usually stored in a database) and data access for queries (Lecture 8)']]} />
          <${Hand}>${t('screen, background, event, data', 'شاشة، خلفية، حدث، بيانات')}</${Hand}>`, 0),

        page(html`
          <${Box} kind="pencil">${S('Which component does each job?', 'كل شغلانة لأنهي component؟')}
            <${Match} id="m4" left=${['Activity', 'Service', 'Broadcast receiver', 'Content provider']} right=${A ? ['يشغّل موسيقى والشاشة مقفولة', 'يدي تطبيق تاني جهات الاتصال', 'يعرض شاشة الدخول', 'يرد لما الشاحن يتوصل'] : ['plays music with the screen off', 'gives the contacts to another app', 'shows the login screen', 'reacts when the charger is connected']} answer=${[2, 0, 3, 1]} /></${Box}>
          <${Hand}>${t('look for the word that names an event', 'دوّر على الكلمة اللي فيها حدث')}</${Hand}>`, 0),

        page(html`
          <${H2}>${t('A dedicated listener', 'مستمع متخصص')}</${H2}>
          <${Def}>${X('A <b>broadcast receiver</b> is a component that <b>responds to different messages (intents)</b> that are <b>broadcasted by the system or other applications</b>.', 'الـ <b>broadcast receiver</b> هو component <b>بيرد على رسايل مختلفة (intents)</b> <b>السيستم أو تطبيقات تانية بتذيعها</b>.')}</${Def}>
          ${S('It is a <b>dedicated listener</b> that waits for system-wide or locally transmitted messages. Examples of its events:', 'هو <b>مستمع متخصص</b> مستني رسايل من السيستم كله أو من جوه التطبيق. أمثلة الأحداث:')}
          <${UL} items=${A ? ['البطارية ضعيفة (low battery)', 'مكالمات و SMS جاية', 'الـ wifi بقى متاح', 'جهاز bluetooth أو الشاحن اتوصل'] : ['low battery', 'incoming calls and SMS', 'wifi availability', 'connection of bluetooth devices or of the charger']} />
          <${Hand}>${t('learn four of them for the exam', 'احفظ أربعة منهم للامتحان')}</${Hand}>`, 1),

        page(html`
          <${H2}>${t('What it never does', 'اللي عمره ما يعمله')}</${H2}>
          <${Two} a=${A ? ['مالوش UI', 'الـ receiver مبيعرضش شاشة. لو عايز ينبه المستخدم بيستخدم <b>notification</b>.'] : ['No interface', 'It does <b>not display</b> a user interface. It usually uses the <b>notification</b> mechanism to request the user\'s attention.']} b=${A ? ['مفيش شغل طويل', 'مش معمول للـ <b>long-running tasks</b>. يخلص بسرعة ويرجّع التحكم للسيستم.'] : ['No long work', 'Not intended for <b>long-running tasks</b>: it executes quickly and returns control to the system.']} />
          <${Talk} who="cust">${X('So how did my phone tell me about the SMS?', 'طيب الموبايل قاللي على الـ SMS إزاي؟')}</${Talk}>
          <${Talk} who="proc" flip=${true}>${X('I heard the event, posted a <b>notification</b>, and I was finished before you looked.', 'أنا سمعت الحدث، وبعت <b>notification</b>، وخلصت قبل ما تبص.')}</${Talk}>`, 1),

        page(html`
          <${H2}>${t('What older slides add', 'إضافات السلايدات الأقدم')}</${H2}>
          <${OL} items=${A ? ['الـ receiver ممكن يرد إنه <b>يفتح activity معينة</b> أو يبعت notification.', 'بيتسجل عند السيستم بـ <b>filter شغال زي المفتاح</b>. لما الرسالة <b>تطابق المفتاح</b>، الـ receiver يشتغل.', 'الشغل السريع المعتاد: <b>يحدّث الـ UI، أو يشغّل component تاني، أو يبعت notification</b>.', 'بيستقبل broadcasts من النوعين: <b>implicit و explicit</b>.'] : ['A receiver could respond by <b>executing a specific activity</b> or by a notification.', 'It registers with the system by means of a <b>filter acting as a key</b>. When the broadcasted message <b>matches the key</b>, the receiver is activated.', 'Typical quick operations: <b>updating the UI, launching another component, sending a notification</b>.', 'Receivers can receive both <b>implicit and explicit</b> broadcasts.']} />
          <${Box} kind="exam" title=${t('The purpose, in one phrase', 'الغرض في كلمتين')}>${S('Receivers <b>handle communication</b> between the system, the apps and your app. User interaction belongs to activities, background processing to services.', 'الـ receivers بتعمل <b>handle communication</b> بين السيستم والتطبيقات وتطبيقك. التعامل مع المستخدم للـ activity، والشغل في الخلفية للـ service.')}</${Box}>`, 1),

        page(html`<${Box} kind="exam">${mq('q-purpose', /^What is the purpose of Broadcast Receivers/)}</${Box}>`, 1),
        page(html`<${Box} kind="exam">${mq('q-responds', /^What responds to the broadcasting messages/)}</${Box}>`, 1),
        page(html`<${Box} kind="exam">${tf('tf1', [/^Broadcast receivers and services do not need/])}</${Box}>
          <${Dumb} qa=${A ? [['يعني الـ receiver ممنوع يفتح شاشة خالص؟', 'هو نفسه مالوش شاشة، بس ممكن <b>يشغّل activity</b> لو محتاج. الشاشة ساعتها بتاعة الـ activity.']] : [['So a receiver can never lead to a screen?', 'It has no screen of its own, but it can <b>start an activity</b> if needed. The screen then belongs to the activity.']]} />`, 1),

        page(html`
          <${H2}>${t('Two sides of one message', 'جانبين لرسالة واحدة')}</${H2}>
          <${H3}>${t('1. Broadcasting an intent', 'الجانب الأول: الإرسال')}</${H3}>
          <${OL} items=${A ? ['نعمل <b>intent object</b>', 'نحدد له <b>action</b> معين', 'نحط فيه <b>الرسالة</b> للـ receiver', '<b>نذيعه</b> (broadcast it)'] : ['Create an <b>intent object</b>', 'Assign a specific <b>action</b> to it', '<b>Attach a message</b> to a broadcast receiver', '<b>Broadcast it</b>']} />
          <${H3}>${t('2. Receiving the broadcasted intent', 'الجانب التاني: الاستقبال')}</${H3}>
          <${OL} items=${A ? ['نعمل class بيعمل <b>extends</b> من BroadcastReceiver', 'نكتب <code>onReceive( )</code>', '<b>نسجل الـ receiver</b> في AndroidManifest.xml'] : ['Create a class that <b>extends BroadcastReceiver</b>', 'Implement the <code>onReceive( )</code> method', '<b>Register the receiver</b> in AndroidManifest.xml']} />
          <${Box} kind="watch">${S('This slide mentions only the manifest. Registration has <b>two ways</b>: the manifest (static) or <code>registerReceiver( )</code> in Java (dynamic).', 'السلايد دي ذكرت الـ manifest بس. التسجيل له <b>طريقتين</b>: الـ manifest للـ static، أو <code>registerReceiver( )</code> من الكود للـ dynamic.')}</${Box}>`, 2),

        page(html`
          <${H2}>${t('Think of a radio', 'تخيل راديو')}</${H2}>
          <${TB} cols="1fr 1.2fr" rows=${A ? [['الراديو', 'في Android'], ['المحطة اللي بتذيع', 'اللي بيبعت الـ broadcast'], ['التردد', 'الـ <b>action string</b>'], ['التردد اللي الراديو مظبوط عليه', 'الـ <b>intent filter</b>'], ['صوت من السماعة', 'السيستم ينادي <code>onReceive( )</code>']] : [['Radio', 'Android'], ['The station', 'the sender of the broadcast'], ['The frequency', 'the <b>action string</b>'], ['The frequency your radio is set to', 'the <b>intent filter</b>'], ['Sound comes out', 'the system calls <code>onReceive( )</code>']]} />
          ${S('Only a <b>matching pair</b> is heard. The station does not know who is listening, and it does not care.', 'مش هتسمع غير لو <b>الاتنين متطابقين</b>. والمحطة متعرفش مين بيسمعها، ومش فارق معاها.')}
          <${Hand}>${t('same string = same station', 'نفس الـ string = نفس المحطة')}</${Hand}>`, 2),

        page(html`<${H2}>${t('Tune in: who hears it?', 'اظبط التردد: مين هيسمع؟')}</${H2}><${Fig} name="mo-7-radio" />`, 2),

        page(html`
          <${H2}>${t('Two types', 'نوعين')}</${H2}>
          <${H3}>${t('Static (System) receivers', 'الـ static أو System')}</${H3}>
          <${OL} items=${A ? ['<b>شغال حتى لو التطبيق مقفول</b>', 'بيتكتب جوه <b>AndroidManifest.xml</b>', 'مناسب لـ <b>broadcasts السيستم كله</b> زي إن الموبايل خلص فتح'] : ['They <b>work even when the app is closed</b>', 'Declared inside the <b>AndroidManifest.xml</b> file', 'Suitable for <b>system-wide broadcasts</b> like device boot completion']} />
          <${H3}>${t('Dynamic (Custom) receivers', 'الـ dynamic أو Custom')}</${H3}>
          <${OL} items=${A ? ['<b>مش بيشتغل والتطبيق مقفول</b>. لازم التطبيق يكون <b>active</b> أو <b>minimized ولسه موجود في الخلفية</b>', 'هو الـ <b>ideal والتطبيق active</b>، زي متابعة تغيير الشبكة'] : ['They <b>don\'t work when the app is closed</b>: only in the <b>active state</b>, or <b>minimized but still present in the background</b>', '<b>Ideal for receiving broadcasts while an app is active</b>, such as changing in network connectivity']} />
          ${S('Older slides, conclusion: both types can be useful for <b>different types of events and use cases</b>.', 'خلاصة السلايدات الأقدم: النوعين مفيدين، وكل واحد <b>لأحداث واستخدامات مختلفة</b>.')}`, 3),

        page(html`<${H2}>${t('Close the app and send again', 'اقفل التطبيق وابعت تاني')}</${H2}><${Fig} name="mo-7-states" />`, 3),

        page(html`
          <${Box} kind="watch">${S('<b>"Minimized" is not "closed".</b> A dynamic receiver still works in a minimized app, until it is unregistered or the app is closed.', '<b>الـ minimized مش هو المقفول.</b> الـ dynamic لسه شغال والتطبيق minimized، لحد ما يتلغي تسجيله أو التطبيق يتقفل.')}</${Box}>
          <${Box} kind="pencil">${S('Static (S) or dynamic (D)?', 'ده static (S) ولا dynamic (D)؟')}
            <${Sort} id="s-type" bins=${[['S', 'static'], ['D', 'dynamic']]} items=${A ? [['مكتوب في الـ manifest', 0], ['بيستنى إن الموبايل يخلص فتح', 0], ['بيتلغي تسجيله وقت التشغيل', 1], ['بيتابع الشبكة والتطبيق مفتوح', 1]] : [['written in the manifest', 0], ['waits for boot completion', 0], ['unregistered at runtime', 1], ['follows the network while the app is open', 1]]} /></${Box}>`, 3),

        page(html`<${Box} kind="exam">${mq('q-ideal', /^The following component is ideal for receiving/)}</${Box}>`, 3),
        page(html`
          <${H2}>${t('Static: the night guard', 'الـ static: حارس الليل')}</${H2}>
          ${S('Defined in the <b>app\'s manifest file</b>, with an <b>intent filter</b> that specifies the type of event it can handle. It responds to system-wide events <b>even when the app is not running</b>.', 'متعرف في <b>الـ manifest</b>، ومعاه <b>intent filter</b> بيحدد نوع الحدث. بيرد على أحداث السيستم <b>حتى لو التطبيق مش شغال</b>.')}
          <${TB} cols="1.35fr 1fr" rows=${[[t('Event: Intent. ...', 'الحدث: <bdi dir="ltr">Intent. ...</bdi>'), t('Description', 'معناه')], ['<code>ACTION_BOOT_<wbr>COMPLETED</code>', t('Boot completed. <b>Requires a permission</b>', 'الموبايل خلص فتح. <b>محتاج permission</b>')], ['<code>ACTION_POWER_<wbr>CONNECTED</code>', t('Power got connected', 'الشاحن اتوصل')], ['<code>ACTION_POWER_<wbr>DISCONNECTED</code>', t('Power got disconnected', 'الشاحن اتفصل')], ['<code>ACTION_BATTERY_<wbr>LOW</code>', t('Low battery: reduce activities that consume power', 'البطارية ضعفت: قلل اللي بيسحب كهربا')], ['<code>ACTION_BATTERY_<wbr>OKAY</code>', t('Battery status good again', 'البطارية رجعت كويسة')]]} />
          <${Hand} red=${true}>${t('one word each, no space inside', 'كل اسم كلمة واحدة من غير مسافات')}</${Hand}>`, 4),

        page(html`<${H2}>${t('Make the phone speak', 'خلي الموبايل يتكلم')}</${H2}><${Fig} name="mo-7-events" />`, 4),

        page(html`
          <${H3}>${t('The example: Boot Completed Receiver', 'المثال: Boot Completed Receiver')}</${H3}>
          ${S('It listens for <code>ACTION_BOOT_COMPLETED</code>, triggered when the device <b>finishes booting up</b>. It runs even if the app is not running. Only this event of the five needs a permission:', 'بيستنى <code>ACTION_BOOT_COMPLETED</code> اللي بيتبعت لما الموبايل <b>يخلص فتح</b>، حتى لو التطبيق مش شغال. وهو بس في الخمسة اللي محتاج permission:')}
          <${Code} lines=${['android.permission.', '    RECEIVE_BOOT_COMPLETED']} />
          <${Box} kind="watch">${S('<b>On a real phone ‡:</b> for apps that target Android 8.0 or later, most implicit system broadcasts, such as battery low and power connected, no longer reach the manifest type. They must be registered in code. Boot completed is still allowed. <b>In the exam follow the slide.</b>', '<b>على موبايل حقيقي ‡:</b> التطبيقات اللي بتستهدف Android 8.0 أو أحدث، معظم broadcasts السيستم زي البطارية والشاحن مابقتش توصل للـ receiver اللي في الـ manifest، ولازم تتسجل من الكود. الـ boot لسه مسموح. <b>في الامتحان امشي على السلايد.</b>')}</${Box}>
          <${Hand}>${t('boot = permission', 'الـ boot محتاج permission')}</${Hand}>`, 4),

        page(html`
          <${H2}>${t('Dynamic: here while you are here', 'الـ dynamic: موجود طول ما إنت موجود')}</${H2}>
          ${S('<b>Registered and unregistered at runtime</b>. It can only respond to events <b>while the app is running</b>. Typically for events <b>specific to the app</b>: <b>user actions</b> or <b>data changes</b>.', '<b>بيتسجل ويتلغي تسجيله وقت التشغيل</b>، وبيرد على الأحداث <b>طول ما التطبيق شغال بس</b>. غالبًا لأحداث <b>خاصة بالتطبيق</b>: <b>فعل من المستخدم</b> أو <b>تغيير في البيانات</b>.')}
          <${TB} cols="1fr 1fr" rows=${A ? [['Button Click Receiver', 'Location Change Receiver'], ['بيستنى ضغطات الزرار', 'بيستنى <code>android.location.<wbr>PROVIDERS_CHANGED</code> (سلايدات أقدم)'], ['بيرد إنه <b>يفتح activity جديدة أو يحدّث الـ UI</b>', 'الحدث: <b>إعدادات الـ location provider</b> اتغيرت. ممكن يشغّل location update service أو يحدّث الـ UI بالمكان الجديد']] : [['Button Click Receiver', 'Location Change Receiver'], ['listens for button click events', 'listens for <code>android.location.<wbr>PROVIDERS_CHANGED</code> (older slides)'], ['responds by <b>starting a new activity or updating the UI</b>', 'the <b>location provider settings</b> were changed: it can start a location update service or update the UI with the new location']]} />
          <${Hand}>${t('user actions = dynamic', 'فعل المستخدم = dynamic')}</${Hand}>`, 5),

        page(html`<${Box} kind="exam">${tf('tf2', [/^Static broadcast receivers cannot work/, /^static broadcast receivers are defined in/, /^dynamic broadcast receivers are registered and unregistered/])}</${Box}>`, 5),

        page(html`
          <${H2}>${t('Step 1: the class', 'الخطوة 1: الـ class')}</${H2}>
          ${S('A new Java class that <b>extends BroadcastReceiver</b> and <b>overrides onReceive( )</b>. The same class for static and dynamic.', 'نعمل class جديد <b>بيعمل extends من BroadcastReceiver</b> ونعمل <b>override لـ onReceive( )‎</b>. نفس الـ class للـ static والـ dynamic.')}
          <${Code} lines=${['public class MyReceiver', '       extends BroadcastReceiver {', '    @Override', '    public void onReceive(', '            Context context,', '            Intent intent) {', '        // Do something when the', '        // broadcast is received', '    }', '}']} />
          <${Two} a=${A ? ['Context', 'المكان اللي الـ receiver شغال فيه.'] : ['Context', 'the context in which the receiver runs']} b=${A ? ['Intent', 'اللي اتذاع: الـ action والـ extra data.'] : ['Intent', 'what was broadcast: its action and its extra data']} />
          <${Hand}>${t('Context first, then Intent', 'الـ Context الأول وبعده الـ Intent')}</${Hand}>`, 6),

        page(html`
          <${Box} kind="watch">${S('<b>You never call onReceive( ) yourself.</b> The system calls it when a matching broadcast arrives. When it returns, the receiver has finished.', '<b>إنت مش بتنادي onReceive( )‎ بنفسك.</b> السيستم بيناديها لما ييجي broadcast مطابق. ولما تخلص، الـ receiver خلص.')}</${Box}>
          <${H3}>${t('How long may it take?', 'مسموح لها بقد إيه؟')}</${H3}>
          ${S('The 2025 slide: <b>less than 10 seconds</b>. The course book: <b>5 seconds</b>. In the exam use the slide\'s <b>10 seconds</b>.', 'السلايد (2025) بيقول <b>أقل من 10 ثواني</b>، والكتاب بيقول <b>5 ثواني</b>. في الامتحان اكتب <b>10 ثواني</b>.')}
          <${Box} kind="exam">${tf('tf4', [/^Method onReceive\( \) is called/])}</${Box}>`, 6),

        page(html`
          <${H2}>${t('Step 2, static: the manifest', 'الخطوة 2: التسجيل الـ static')}</${H2}>
          ${S('Declare a <code>&lt;receiver&gt;</code> element in <b>AndroidManifest.xml</b>, inside <code>&lt;application&gt;</code>.', 'نكتب عنصر <code>&lt;receiver&gt;</code> في <b>AndroidManifest.xml</b> جوه <code>&lt;application&gt;</code>.')}
          <${Code} lines=${['<uses-permission android:name=', ' "android.permission.', '     RECEIVE_BOOT_COMPLETED" />', '<application ... >', '  <receiver', '      android:name=".MyReceiver"', '      android:exported="true">', '    <intent-filter>', '      <action android:name=', '       "android.intent.action.', '           BOOT_COMPLETED" />', '    </intent-filter>', '  </receiver>', '</application>']} />
          ${S('Not on the slide ‡: the <b>permission</b> line for boot, and <code>android:exported</code>, which a receiver with an intent filter must state since Android 12.', 'مش في السلايد ‡: سطر <b>الـ permission</b> بتاع الـ boot، و <code>android:exported</code> اللي بقى لازم من Android 12 مع أي intent filter.')}
          <${Hand}>${t('we cut the two long names to fit the page', 'قسمنا الاسمين الطوال عشان المساحة')}</${Hand}>`, 7),

        page(html`
          <${H3}>${t('Read the parts', 'اقرا الأجزاء')}</${H3}>
          <${Match} id="m-man" left=${['<code>android:name</code>', '<code>&lt;intent-filter&gt;</code>', '<code>&lt;action&gt;</code>', '<code>&lt;uses-permission&gt;</code>']} right=${A ? ['اسم الحدث (action string)', 'بيسمح بحدث الـ boot', 'اسم الـ class بتاع الـ receiver', 'عايز أنهي broadcasts'] : ['the action string of the event', 'allows the boot event', 'the receiver class', 'which broadcasts it wants']} answer=${[2, 3, 0, 1]} />
          <${Box} kind="watch">${S('The name must be the <b>same as your class</b>. The slide says MyReceiver in step 1 and MyBroadcastReceiver in step 2: in one app use <b>one</b> name ‡.', 'الاسم لازم يبقى <b>نفس اسم الـ class</b>. السلايد كاتب MyReceiver في خطوة 1 و MyBroadcastReceiver في خطوة 2: في التطبيق الواحد استخدم اسم <b>واحد</b> ‡.')}</${Box}>`, 7),

        page(html`<${H2}>${t('Break it, then boot', 'بوّظه وبعدين افتح الموبايل')}</${H2}><${Fig} name="mo-7-manifest" />`, 7),
        page(html`
          <${H2}>${t('Step 2, dynamic: three lines', 'الخطوة 2: التسجيل الـ dynamic')}</${H2}>
          ${S('Register it <b>in the activity or service</b> with <code>registerReceiver( )</code>. The example of the slide is airplane mode.', 'بنسجله <b>من جوه activity أو service</b> بـ <code>registerReceiver( )</code>. ومثال السلايد هو وضع الطيران.')}
          <${Code} lines=${['IntentFilter filter =', '  new IntentFilter(Intent.', '    ACTION_AIRPLANE_MODE_CHANGED);', 'MyReceiver receiver =', '  new MyReceiver();', 'registerReceiver(receiver,filter);', '', '// later, when not needed:', 'unregisterReceiver(receiver);']} />
          <${OL} items=${A ? ['نعمل <b>IntentFilter</b> بالـ action', 'نعمل <b>object</b> من الـ receiver class', 'ننادي <code>registerReceiver</code>: الـ <b>receiver الأول</b> وبعده الـ filter'] : ['Make an <b>IntentFilter</b> with the action', 'Make an <b>object of the receiver class</b>', 'Call <code>registerReceiver</code>: the <b>receiver first</b>, then the filter']} />
          <${Hand}>${t('filter, object, register', 'اعمل filter ثم object ثم سجّل')}</${Hand}>`, 8),

        page(html`<${H2}>${t('Birth, life, silence', 'اتولد، اشتغل، سكت')}</${H2}><${Fig} name="mo-7-dynamic" />`, 8),

        page(html`
          <${H3}>${t('Say goodbye properly', 'ودّعه صح')}</${H3}>
          ${S('Course book: when the receiver is no longer needed, call <code>unregisterReceiver(receiver)</code> with a <b>reference to the same receiver object</b>. So keep the object in a variable.', 'الكتاب بيقول: لما مانبقاش محتاجينه ننادي <code>unregisterReceiver(receiver)</code> <b>بنفس الـ object</b>. عشان كده احتفظ بيه في متغير.')}
          <${Box} kind="watch"><${Code} lines=${['unregisterReceiver(', '    new MyReceiver()); // wrong']} />
            ${S('This is a <b>new</b> object. It was never registered.', 'ده object <b>جديد</b>، وعمره ما اتسجل.')}</${Box}>
          <${Two} a=${A ? ['في onStart( )‎', 'سجّل الـ receiver.'] : ['onStart( )', 'register the receiver']} b=${A ? ['في onStop( )‎', 'الغي التسجيل.'] : ['onStop( )', 'unregister it']} />
          ${S('A good habit: a receiver that stays registered after its activity is destroyed is a <b>leak</b> ‡.', 'عادة كويسة: لو فضل متسجل بعد ما الـ activity اتدمرت، ده اسمه <b>leak</b> ‡.')}`, 8),

        page(html`
          <${H2}>${t('Find the three mistakes', 'طلّع التلات غلطات')}</${H2}>
          <${Errors} id="er-dyn" lines=${[['class NetReceiver'], ['    extends Broadcast {', '    extends BroadcastReceiver {', 'The class to extend is <b>BroadcastReceiver</b>.', 'الـ class اللي بنعمل منه extends اسمه <b>BroadcastReceiver</b>.'], ['  public void onReceive('], ['      Context c, Intent i) { }'], ['}'], ['// in the activity:'], ['Intent f = new Intent(', 'IntentFilter f = new IntentFilter(', 'Registration needs an <b>IntentFilter</b>. An Intent is what gets broadcast.', 'التسجيل محتاج <b>IntentFilter</b>. الـ Intent هو اللي بيتذاع.'], ['  "com.example.Done");'], ['NetReceiver r = new NetReceiver();'], ['registerReceiver(f, r);', 'registerReceiver(r, f);', 'The <b>receiver first</b>, then the filter.', 'الـ <b>receiver الأول</b> وبعده الـ filter.']]} />`, 8),

        page(html`
          <${H2}>${t('Now you are the station', 'دلوقتي إنت المحطة')}</${H2}>
          <${Code} lines=${['Intent intent = new Intent();', 'intent.setAction(', '    "com.example.Broadcast");', 'intent.putExtra("MyData", 1000);', 'sendBroadcast(intent);']} />
          ${S('A <b>broadcast intent</b> is an Intent sent with <code>sendBroadcast( )</code>, <code>sendOrderedBroadcast( )</code> or <code>sendStickyBroadcast( )</code>. Apps send messages between components with it; the system announces key events with it.', 'الـ <b>broadcast intent</b> هو Intent بنبعته بـ <code>sendBroadcast( )</code> أو <code>sendOrderedBroadcast( )</code> أو <code>sendStickyBroadcast( )</code>. التطبيقات بتبعت بيه رسايل بين الـ components، والسيستم بيعلن بيه أحداثه.')}
          <${TB} cols="104px 1fr" rows=${A ? [['بيشيل', 'إزاي'], ['action string', '<b>لازم</b>، وبشكل اسم الـ package'], ['data', 'اختياري: key و value بـ <code>putExtra( )</code>'], ['category', 'اختياري بـ <code>addCategory( )</code>']] : [['It carries', 'How'], ['action string', '<b>required</b>, written like the Java package name'], ['data', 'optional key-value pairs, <code>putExtra( )</code>'], ['category', 'optional, <code>addCategory( )</code>']]} />`, 9),

        page(html`<${H2}>${t('Follow one message', 'امشي ورا رسالة واحدة')}</${H2}><${Fig} name="mo-7-send" />`, 9),

        page(html`
          <${H3}>${t('Asleep since installation', 'التطبيقات المتوقفة')}</${H3}>
          ${S('Since <b>Android 3.0</b> a launch control security measure prevents components of <b>stopped applications</b> from being launched by an intent. To allow it, add a flag <b>before sending</b>:', 'من <b>Android 3.0</b> فيه حماية بتمنع أي intent يشغّل component في <b>تطبيق stopped</b>. لو عايز تسمح، ضيف flag <b>قبل الإرسال</b>:')}
          <${Code} lines=${['intent.addFlags(Intent.', '  FLAG_INCLUDE_STOPPED_PACKAGES);']} />
          <${H3}>${t('Action or data?', 'الـ action ولا الـ data؟')}</${H3}>
          <${Two} a=${A ? ['الـ action', 'بيقول <b>إيه اللي حصل</b> أو إيه المطلوب.'] : ['Action', 'says <b>what happened</b> or what to do']} b=${A ? ['الـ data', 'بتقول <b>على إيه</b>، على شكل <b>Uri</b>، زي شخص في الـ contacts.'] : ['Data', 'says <b>on what</b>, as a <b>Uri</b>, such as a person record in the contacts database']} />
          <${Box} kind="brain">${S('The receiver reads <code>intent.getIntExtra("MyData", 0)</code>. What does it get? ‡', 'الـ receiver بيقرا <code>intent.getIntExtra("MyData", 0)</code>. هياخد كام؟ ‡')}
            <${Reveal} id="b9">${S('<b>1000</b>, the value stored under the key MyData.', 'هياخد <b>1000</b>، القيمة المتخزنة بالمفتاح ده.')}</${Reveal}></${Box}>`, 9),

        page(html`
          <${H2}>${t('Static vs. dynamic: five features', 'الـ static ضد الـ dynamic: خمس نقط')}</${H2}>
          <${TB} cols="102px 1fr 1fr" rows=${A ? [['النقطة', 'Static', 'Dynamic'], ['Registration', 'في AndroidManifest.xml', 'وقت التشغيل بـ <code>register<wbr>Receiver( )</code>'], ['App running', 'بيستقبل <b>حتى لو التطبيق مش شغال</b>', 'بس لو التطبيق شغال'], ['Lifecycle', '<b>مستقل</b> عن الـ components', '<b>مربوط</b> باللي سجله، زي activity'], ['Performance', 'ممكن يستهلك موارد أكتر', '<b>أوفر</b>: active وقت الحاجة بس'], ['Examples', 'أحداث السيستم: الـ boot والبطارية', 'أحداث وقت الاستخدام: الشبكة وضغط الزرار']] : [['Feature', 'Static', 'Dynamic'], ['Registration', 'in AndroidManifest.xml', 'at runtime using <code>register<wbr>Receiver( )</code>'], ['App running', 'can receive <b>even if the app is not running</b>', 'only when the app is running'], ['Lifecycle', 'exists <b>independently</b> of app components', '<b>tied</b> to the registering component (e.g. activity)'], ['Performance', 'may consume more resources', '<b>more efficient</b>: active only when needed'], ['Examples', 'system events: device boot, battery changes', 'app usage: network changes, button clicks']]} />
          <${Hand}>${t('exams love the lifecycle row', 'الامتحان بيحب صف الـ lifecycle')}</${Hand}>`, 10),

        page(html`<${Box} kind="exam">${tf('tf6', [/^Broadcast receivers which are triggered by an action of the user/, /^Dynamic broadcast receivers are registered using Java code/, /^Lifecycle of a static broadcast receiver/])}</${Box}>
          ${S('The five features in order: Registration, App running requirements, Lifecycle, Performance, Examples.', 'الخمس نقط بالترتيب:<span class="ltr">Registration, App running requirements, Lifecycle, Performance, Examples</span>')}`, 10),

        page(html`
          <${Fireside} sub=${t('Tonight: who is the better listener?', 'الليلة: مين فيهم بيسمع أحسن؟')} />
          <${Chat} names=${['Static', 'Dynamic']} lines=${A ? [[0, 'أنا صاحي حتى لو التطبيق مقفول.'], [1, 'وبتستهلك موارد أكتر. أنا active وقت الحاجة بس.'], [0, 'طيب مين بيسمع الـ boot؟ إنت ساعتها مش موجود أصلًا.'], [1, 'عندك حق. بس والتطبيق مفتوح أنا الـ ideal.'], [0, 'عمري مش مربوط بحد من الـ components.'], [1, 'وأنا مربوط بالـ activity اللي سجلتني. كل واحد لشغلته.']] : [[0, 'I am awake even when the app is closed.'], [1, 'And you may consume more resources. I am active only when needed.'], [0, 'Who hears the boot, then? You do not even exist at that moment.'], [1, 'True. But while the app is open I am the ideal one.'], [0, 'My life depends on no other component.'], [1, 'Mine is tied to the activity that registered me. Each of us has his use cases.']]} />`, 10),

        page(html`
          <${H2}>${t('Receiver vs. service', 'الـ receiver ضد الـ service')}</${H2}>
          <${Box} kind="exam" title="Exam 2024/25 (8 marks)">${Q('Compare between services and broadcast receivers.')}</${Box}>
          <${TB} cols="82px 1fr 1fr" rows=${A ? [['النقطة', 'Receiver', 'Service'], ['Purpose', 'بيرد على أحداث: <b>event driven</b>', 'شغل طويل في الخلفية: <b>task driven</b>'], ['Execution time', 'قصير: أقل من <b>10 ثواني</b>', 'ممكن تفضل <b>indefinitely</b> لحد ما نوقفها'], ['Trigger', 'بيشتغل بـ <b>broadcasts</b>', 'لما <b>نشغلها بنفسنا</b>'], ['UI', 'مالوش UI مباشر، بس ممكن <b>يفتح activity</b>', 'مالهاش UI، شغالة في الخلفية']] : [['Feature', 'Receiver', 'Service'], ['Purpose', 'responds to system-wide or app specific events: <b>event driven</b>', 'long running background operations: <b>task driven</b>'], ['Execution time', 'short lived: less than <b>10 seconds</b>', 'can run <b>indefinitely</b> until stopped'], ['Trigger', 'triggered by <b>broadcasts</b>', 'starts when <b>explicitly invoked</b>'], ['UI', 'no direct UI, but can <b>start activities</b> if needed', 'no UI, operates in the background']]} />`, 11),

        page(html`
          <${TB} cols="102px 1fr 1fr" rows=${A ? [['النقطة', 'Receiver', 'Service'], ['Registration', 'في الـ manifest <b>أو</b> وقت التشغيل', 'في الـ manifest بس'], ['Resources', 'أقل موارد', 'ممكن تستهلك أكتر'], ['Aliveness', 'بيخلص لما <code>onReceive( )</code> تخلص', 'بتكمل حتى لو التطبيق minimized أو destroyed'], ['Examples', 'أحداث زي الـ connectivity', 'تشغيل موسيقى، تحميل ملفات']] : [['Feature', 'Receiver', 'Service'], ['Registration', 'declared in manifest <b>or</b> registered at runtime', 'declared in manifest'], ['Resources', 'minimum usage', 'may consume more'], ['Aliveness', 'finished once <code>onReceive( )</code> completes', 'continues even when the app is minimized or destroyed'], ['Examples', 'events like connectivity', 'playing music, downloading files']]} />
          <${Box} kind="watch">${S('The slide adds "otherwise it is <b>static</b> so it runs indefinitely". Meaning: a static receiver <b>stays registered</b> and is called again for the next event. Its code does not run all the time ‡.', 'السلايد بيزود إن الـ <b>static</b> "runs indefinitely". المعنى: <b>بيفضل متسجل</b> وهيتنادى تاني مع الحدث الجاي. مش إن الكود شغال على طول ‡.')}</${Box}>`, 11),

        page(html`
          <${Box} kind="pencil">${S('Receiver (R) or service (S)?', 'ده receiver (R) ولا service (S)؟')}
            <${Sort} id="s-rs" bins=${[['R', 'receiver'], ['S', 'service']]} items=${A ? [['بيخلص في أقل من 10 ثواني', 0], ['يحمّل ملف كبير', 1], ['بنشغله إحنا بنفسنا', 1], ['ممكن يتسجل وقت التشغيل', 0], ['شغله task driven', 1], ['أقل استهلاك للموارد', 0], ['بيكمل والتطبيق اتقفل من قدامك', 1]] : [['finishes in less than 10 seconds', 0], ['downloads a large file', 1], ['starts when explicitly invoked', 1], ['may be registered at runtime', 0], ['is task driven', 1], ['minimum resource usage', 0], ['continues when the app is minimized', 1]]} /></${Box}>`, 11),

        page(html`
          <${H3}>${t('Older slides, about services', 'السلايدات الأقدم عن الـ services')}</${H3}>
          <${UL} items=${A ? ['بنشغلها ونوقفها (<b>started and stopped</b>)', 'ممكن تبقى <b>bound</b> لـ components تانية عشان يتواصلوا', 'شغالة في الـ <b>foreground</b> بـ notification ثابتة، أو في الـ <b>background</b>'] : ['They are <b>started and stopped</b>', 'They can be <b>bound</b> to other components to communicate', 'They run in the <b>foreground</b> (with a persistent notification) or in the <b>background</b>']} />
          <${Def}>${X('"The main difference is the <b>type of tasks</b> they are designed to handle": quick, event-driven tasks against long-running, background operations.', 'الفرق الأساسي هو <b>نوع الشغل</b>: شغل سريع مربوط بحدث، ضد شغل طويل في الخلفية.')}</${Def}>
          <${Box} kind="brain">${S('An event arrives and needs a large download. What should <code>onReceive( )</code> do?', 'جه حدث ومحتاج تحميل ملف كبير. <code>onReceive( )</code> تعمل إيه؟')}
            <${Reveal} id="b11">${S('Only <b>start a service</b> that downloads the file, and return quickly.', 'بس <b>تشغّل service</b> تحمّل الملف، وترجع بسرعة.')}</${Reveal}></${Box}>`, 11),

        page(html`<${H2}>${t('Race against 10 seconds', 'سباق مع 10 ثواني')}</${H2}><${Fig} name="mo-7-limit" />`, 11),

        page(html`
          <${H2}>${t('Receiver vs. listener', 'الـ receiver ضد الـ listener')}</${H2}>
          <${Box} kind="exam" title="Exam 2025/26 (6 marks)">${Q('Compare between broadcast receivers and listeners.')}</${Box}>
          <${Box} kind="watch">${S('"Listeners" is <b>not</b> "services". The services table is a different essay. And <b>no slide has this table</b>: it is built from Lectures 3, 4 and 7.', 'كلمة listeners <b>غير</b> services، وجدول الـ services سؤال تاني. و<b>مفيش سلايد فيها الجدول ده</b>: اتجمع من المحاضرات 3 و 4 و 7.')}</${Box}>
          <${P}>${X('<b>What they share:</b> both wait for an event, and then a <b>callback method</b> runs. The slide even calls a receiver "a dedicated listener".', '<b>المشترك بينهم:</b> الاتنين بيستنوا event، وبعدها <b>callback method</b> بتشتغل. حتى السلايد سمّى الـ receiver مستمع متخصص.')}</${P}>`, 12),

        page(html`
          <${TB} cols="78px 1fr 1fr" rows=${A ? [['النقطة', 'Receiver', 'Listener'], ['هو إيه', 'بيعمل extends BroadcastReceiver، من الـ components', 'هو interface على view زي OnClickListener'], ['بيستنى', 'الـ intents من السيستم أو تطبيقات تانية', 'فعل من المستخدم على widget واحد: click أو long-tap'], ['الـ method', '<code>onReceive( Context, Intent)</code>', '<code>onClick( View v)</code>'], ['التسجيل', 'الـ manifest أو <code>registerReceiver( )</code>', 'بـ <code>setOnClick<wbr>Listener( )</code>، مش الـ manifest'], ['المدى', 'السيستم كله', 'الـ view بتاعته بس ‡'], ['مقفول؟', 'الـ static شغال', 'مش شغال ‡'], ['الـ UI', 'مالوش', 'تبع view على الشاشة']] : [['Point', 'Receiver', 'Listener'], ['What', 'core component: extends BroadcastReceiver', 'interface attached to a view: OnClickListener'], ['Waits for', 'intents from the system or other apps', 'a user action on one widget: click, long-tap'], ['Method', '<code>onReceive( Context, Intent)</code>', '<code>onClick( View v)</code>'], ['Register', 'manifest or <code>registerReceiver( )</code>', 'code: <code>setOnClick<wbr>Listener( )</code>, never the manifest'], ['Scope', 'system-wide', 'only its view ‡'], ['App closed', 'static type still works', 'does not work ‡'], ['UI', 'none', 'belongs to a view on the screen']]} />`, 12),

        page(html`
          <${H3}>${t('A listener in code', 'الـ listener في الكود')}</${H3}>
          <${Code} lines=${['btn.setOnClickListener(', '  new View.OnClickListener() {', '    @Override', '    public void onClick(View v) {', '      // respond to the click', '    }', '});']} />
          <${H3}>${t('A receiver in code', 'الـ receiver في الكود')}</${H3}>
          <${Code} lines=${['IntentFilter f = new IntentFilter(', '    Intent.ACTION_BATTERY_LOW);', 'MyReceiver r = new MyReceiver();', 'registerReceiver(r, f);']} />
          <${Box} kind="watch">${S('In real code a click first reaches an <code>OnClickListener</code>. A receiver hears about it only if <code>onClick( )</code> sends a broadcast ‡.', 'في الكود الحقيقي الضغطة بتروح الأول لـ <code>OnClickListener</code>. والـ receiver مش هيعرف بيها إلا لو <code>onClick( )</code> بعتت broadcast ‡.')}</${Box}>
          <${Hand}>${t('one waits for a finger, one for a message', 'واحد مستني صباع، والتاني مستني رسالة')}</${Hand}>`, 12),

        page(html`<${H2}>${t('Who reacts?', 'مين هيرد؟')}</${H2}><${Fig} name="mo-7-hear" />`, 12),

        page(html`
          <${H2}>${t('Choose the type', 'اختار النوع')}</${H2}>
          <${Box} kind="pencil" title=${PQ}>${Q('An app must (a) start a daily alarm again after the phone restarts, and (b) show "offline" on its screen while the user is using it. Which receiver type fits each one, and why?')}</${Box}>
          <${Reveal} id="w1"><${OL} items=${A ? ['الجزء (a) <b>static</b>: الـ boot حدث من السيستم وبيحصل والتطبيق مقفول. نكتبه في الـ manifest بـ BOOT_COMPLETED ومعاه الـ permission.', 'الجزء (b) <b>dynamic</b>: الرسالة مهمة والتطبيق active بس. نسجله بـ <code>registerReceiver( )</code> ونلغيه لما الشاشة تختفي. وده أوفر.'] : ['Part (a) is <b>static</b>: boot is a system-wide event and it happens while the app is closed. Declare it in the manifest with BOOT_COMPLETED and add the permission.', 'Part (b) is <b>dynamic</b>: it matters only while the app is active. Register with <code>registerReceiver( )</code>, unregister when the screen is no longer shown. More efficient.']} /></${Reveal}>`, 12),

        page(html`
          <${H2}>${t('Mistakes that lose marks', 'غلطات بتضيع درجات')}</${H2}>
          <${UL} items=${A ? ['تكتب إن الـ minimized زي المقفول', 'تعكس الترتيب: <code>registerReceiver(filter, receiver)</code>', 'تنادي <code>onReceive( )</code> بنفسك', 'تنسى الـ permission مع الـ boot', 'تجاوب بالـ services والسؤال عن الـ listeners', 'تكتب إن الـ receiver هو task driven'] : ['Writing that minimized means closed', 'The wrong order: <code>registerReceiver(filter, receiver)</code>', 'Calling <code>onReceive( )</code> yourself', 'Forgetting the permission of the boot event', 'Answering with services when the question says listeners', 'Writing that a receiver is task driven']} />
          <${Dumb} qa=${A ? [['ينفع أسجل service بالكود زي الـ receiver؟', 'لأ. في الجدول الـ service بتتكتب في الـ manifest بس، والـ receiver هو اللي ليه الاختيارين.']] : [['Can I register a service in Java, like a receiver?', 'No. In the table a service is declared in the manifest only. The receiver is the one with two ways.']]} />`, 12),

        page(html`
          <${Bullets} items=${A ? ['الـ receiver بيرد على <b>intents</b> السيستم أو التطبيقات بتذيعها. مالوش UI، ومش للشغل الطويل.', 'فيه جانبين: <b>إرسال</b> (intent و action و broadcast) و<b>استقبال</b> (class و onReceive وتسجيل).', 'الـ <b>static</b>: في الـ manifest، شغال والتطبيق مقفول، ومستقل.', 'الـ <b>dynamic</b>: بـ registerReceiver، شغال مع التطبيق بس، ومربوط باللي سجله، وأوفر.', 'أحداث السيستم خمسة: boot (محتاج permission)، شاحن اتوصل، اتفصل، بطارية ضعفت، رجعت.', 'الـ filter مفتاح: لازم نفس الـ action string.', 'الـ receiver <b>event driven</b> وأقل من 10 ثواني، والـ service <b>task driven</b>.', 'الـ listener مستني المستخدم على view واحدة وبيشغّل onClick.'] : ['A receiver responds to <b>intents</b> broadcast by the system or other apps. No UI, no long tasks.', 'Two aspects: <b>broadcasting</b> (intent, action, broadcast) and <b>receiving</b> (class, onReceive, register).', '<b>Static</b>: in the manifest, works when the app is closed, independent.', '<b>Dynamic</b>: registerReceiver, only while the app runs, tied to its component, more efficient.', 'Five system events: boot (permission!), power connected, power disconnected, battery low, battery okay.', 'The filter is a key: the action string must be the same.', 'Receiver: <b>event driven</b>, under 10 seconds. Service: <b>task driven</b>.', 'A listener waits for the user on one view and runs onClick.']} />`, 12),

        page(html`
          <div className="hf-end">
            <${H1}>${t('Message received', 'الرسالة وصلت')}</${H1}>
            <${P}>${t('Next chapter: content providers, the component that shares data.', 'الفصل الجاي: الـ content providers، الـ component اللي بيشارك البيانات.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [7], t: Date.now() } }}>${t('Take the Lecture 7 quiz', 'حل كويز المحاضرة 7')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 7, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 7, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`, 12)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
