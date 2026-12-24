// Head First chapter for Mobile Application Development Lecture 6 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Services (three types, callbacks, lifecycle figure, bound against unbound, started and bound together, the FirstService code) and threads (time figure, concurrency, the comparison, the UI thread rules, worker threads).
// Every fact comes from the lecture's notes (‡ = not on the slides).
(function () {
  const H = window.HF; H.chapters.mob = H.chapters.mob || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-mob6')) {
    const s = document.createElement('style'); s.id = 'hf-css-mob6';
    s.textContent = `
.hfb .hf-mob6-c .hf-code{ font-size:13px; line-height:1.38; padding:6px 9px; } .hfb .hf-mob6-c .hf-code > div{ min-height:1.38em; }
.hfb .hf-mob6-snug .hf-mcq .hf-opts button{ padding:3px 9px; }
.hfb .hf-mob6-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-mob6-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-mob6-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); } .hfb .hf-mob6-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-mob6-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; } .hfb .hf-mob6-tb code{ font-family:var(--mono); font-size:12.5px; }
.hfb .hf-mob6-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; } .hfb .hf-mob6-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; }
.hfb .hf-mob6-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); } .hfb .hf-mob6-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-mob6-two p{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.52; }
.hfb .hf-mob6-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; } .hfb .hf-mob6-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-mob6-ol li > i{ position:absolute; left:0; top:0; width:20px; height:20px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/20px var(--body); text-align:center; font-style:normal; }
.hf-ar .hf-mob6-ol li{ font-family:"IBM Plex Sans Arabic", var(--body); padding-left:0; padding-right:27px; line-height:1.52; } .hf-ar .hf-mob6-ol li > i{ left:auto; right:0; top:1px; } .hfb .hf-mob6-ol code{ font-family:var(--mono); font-size:.88em; background:var(--hf-grey); padding:0 3px; border-radius:3px; }
.hfb .hf-mob6-tf{ display:grid; gap:9px; direction:ltr; text-align:left; } .hfb .hf-mob6-tf .r{ display:grid; grid-template-columns:minmax(0,1fr) auto; gap:4px 8px; align-items:center; border-bottom:1px dotted var(--faint); padding-bottom:7px; }
.hfb .hf-mob6-tf .r p{ margin:0; font:600 14px/1.32 var(--body); color:var(--ink); } .hfb .hf-mob6-tf .r small{ display:block; font:600 12.5px/1.3 var(--body); color:var(--graphite); } .hfb .hf-mob6-tf .b{ display:flex; gap:5px; }
.hfb .hf-mob6-tf button{ width:38px; height:34px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); font:800 14px/1 var(--body); cursor:pointer; } .hfb .hf-mob6-tf button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-mob6-tf button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-mob6-why{ margin:9px 0 0; min-height:76px; font-size:13.5px; line-height:1.38; color:var(--ink); background:var(--hf-grey); border-radius:6px; padding:7px 9px; } .hf-ar .hf-mob6-why{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-mob6-q{ margin:0; direction:ltr; text-align:left; font:600 14px/1.36 var(--body); color:var(--ink); }
.hfb .hf-mob6-or{ direction:ltr; display:grid; gap:6px; } .hfb .hf-mob6-or .got{ min-height:96px; border:1.5px solid var(--hf-line); border-radius:6px; padding:6px 8px; display:flex; flex-wrap:wrap; gap:4px 5px; align-content:flex-start; } .hfb .hf-mob6-or .got span{ font:700 13px/1.5 var(--mono); color:var(--ink); }
.hfb .hf-mob6-or .pk{ display:flex; flex-wrap:wrap; gap:5px; } .hfb .hf-mob6-or .pk button{ font:600 13px/1.2 var(--mono); min-height:31px; padding:4px 8px; border:1.5px solid var(--faint); border-radius:7px; background:var(--paper); color:var(--ink); cursor:pointer; } .hfb .hf-mob6-or .pk button.no{ border-color:var(--hf-red); } .hfb .hf-mob6-or .pk button:disabled{ opacity:.3; cursor:default; }
`;
    document.head.appendChild(s);
  }

  const Code = ({ lines }) => html`<div className="hf-mob6-c"><${H.K.Code} lines=${lines} /></div>`;

  // several of the doctors' True / False questions together: tap T or F, one place for the reason
  function TrueFalse({ id, qs }) {
    const ar = useAr(), [pick, setPick] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null), L = last == null ? null : qs[last], p = pick[last];
    return html`<div><div className="hf-mob6-tf hf-in">${qs.map(([q], j) => html`<div key=${j} className="r"><p><small className="src">${q.src}</small>${T(q.q)}</p><span className="b">${['T', 'F'].map((x, k) => html`<button key=${x} aria-label=${k ? 'False' : 'True'} aria-pressed=${String(pick[j] === k)} className=${pick[j] == null ? '' : k === q.a ? 'ok' : k === pick[j] ? 'no' : ''} onClick=${() => { if (pick[j] == null) setPick(Object.assign({}, pick, { [j]: k })); setLast(j); }}>${x}</button>`)}</span></div>`)}</div>
      <p className="hf-mob6-why" dir=${ar ? 'rtl' : 'ltr'}>${!L ? (ar ? 'اختار T أو F، والسبب هيظهر هنا.' : 'Tap T or F. The reason appears here.') : T(ar && L[1] && L[1][p] ? L[1][p] : L[0].o[p][1])}</p></div>`;
  }

  // put the steps in order: tap what comes next. steps = the right order; show = the order of the buttons; extra = buttons that belong nowhere
  function Order({ id, steps, show }) {
    const ar = useAr(), [n, setN] = H.K.useSlot(id, 0), [bad, setBad] = H.K.useSlot(id + ':b', null), done = n >= steps.length;
    return html`<div className="hf-mob6-or hf-in"><div className="got">${n ? steps.slice(0, n).map((x, j) => html`<span key=${j}>${x}${j < steps.length - 1 ? ' →' : ''}</span>`) : html`<span> </span>`}</div>
      <div className="pk">${show.map(x => { const at = steps.indexOf(x), used = at >= 0 && at < n; return html`<button key=${x} disabled=${used} className=${bad === x ? 'no' : ''} onClick=${() => { if (done) return; if (at === n) { setN(n + 1); setBad(null); } else setBad(x); }}>${x}</button>`; })}</div>
      <div className="hf-row"><button className="hf-btn" onClick=${() => { setN(steps.length); setBad(null); }}>${ar ? 'ورّيني' : 'Show me'}</button><button className="hf-btn" onClick=${() => { setN(0); setBad(null); }}>${ar ? 'من الأول' : 'Start again'}</button><span className="hf-score">${done ? (ar ? 'تمام!' : 'Complete!') : bad ? (ar ? 'مش دي' : 'Not that one') : ''}</span></div></div>`;
  }

  H.chapters.mob[6] = {
    title: 'Services and Threads', kicker: 'Chapter 6', run: 'services and threads',
    ar: { title: 'الـ services والـ threads', kicker: 'الفصل 6', run: 'الـ services والـ threads' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, MCQ, Reveal, Grow, UL, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 6), arL = (window.AR && window.AR.mob && window.AR.mob.lectures && window.AR.mob.lectures[6]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (the ones with src)
      const find = (re, src) => lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src);
      const ask = (id, re, src) => { const i = find(re, src); return html`<div className="hf-mob6-snug"><${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} /></div>`; };
      const mq = (id, re) => ask(id, re, true);
      const tf = (id, res) => html`<${TrueFalse} id=${id} qs=${res.map(re => { const i = find(re, true); return [lec.quiz[i], arQ[i]]; })} />`;
      const secs = lec.notes.map((s, i) => (A && arL.notes && arL.notes[i] && arL.notes[i].h) || s.h);
      let secWas = -1;
      const page = (el, sec) => { const go = typeof sec === 'number' && sec !== secWas; if (go) secWas = sec; return { el, sec: typeof sec === 'number' ? (go ? secs[sec] : undefined) : sec }; };
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const Q = s => html`<p className="hf-mob6-q">${T(s)}</p>`;
      const OL = ({ items, from = 1 }) => html`<ol className="hf-mob6-ol hf-in">${items.map((x, i) => html`<li key=${i}><i>${i + from}</i>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows, ltr }) => html`<div className="hf-mob6-tb hf-in" dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-mob6-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      const ltr = s => `<span class="ltr">${s}</span>`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You start a song, then you open your mail. The music app has <b>no screen in front of you</b> any more. Who is still playing the song?', 'شغلت أغنية وبعدها فتحت الإيميل. تطبيق الموسيقى <b>مابقاش ليه شاشة قدامك</b>. مين اللي لسه مشغل الأغنية؟')}</${Box}>
          <${Reveal} id="b0">${S('A <b>service</b>: the part of an app that works without a user interface.', 'اللي مشغلها <b>service</b>: الجزء من التطبيق اللي بيشتغل من غير شاشة.')}</${Reveal}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Draw the lifecycle figure by hand</b> at least twice. It was an exam question more than once.', '<b>ارسم الـ lifecycle بإيدك</b> مرتين على الأقل. جت في الامتحان أكتر من مرة.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('True, but not on the slides.', 'معلومة صح بس مش في السلايدات.')}</span></div>
          </div>
          ${S('"Older slides" means the set of the years before. The 2025 slides lead.', 'لما نقول "السلايدات القديمة" يبقى قصدنا بتاعة السنين اللي فاتت. الأساس هو سلايدات 2025.')}`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open"><div className="hf-chap"><span className="n">6</span><span className="t">${t('services, lifecycle, threads', 'الـ services والـ lifecycle والـ threads')}</span></div></div>
          <${H1}>${t('The worker without a face', 'الموظف اللي محدش بيشوفه')}</${H1}>
          <${Talk} who="dev">${X('My activity plays music. I press Home and the screen is gone. How does the work go on?', 'الـ activity بتاعتي بتشغل موسيقى. ضغطت Home والشاشة راحت. الشغل يكمل إزاي؟')}</${Talk}>
          <${Talk} who="os" flip=${true}>${X('Give the work to a <b>service</b>. I keep it alive without a screen.', 'اديه لـ <b>service</b>، وأنا أخليها عايشة من غير شاشة.')}</${Talk}>
          <${Box} kind="exam" title=${t('Why this chapter pays', 'الفصل ده بيجيب درجات')}>${S('Three written questions: threads against services (<b>8 marks</b>), bound against unbound with a figure (<b>8 marks</b>), and the lifecycle figure alone (<b>6 marks</b>).', 'فيه 3 أسئلة مقالي: مقارنة الـ threads والـ services بـ <b>8 درجات</b>، والفرق بين bound و unbound بالرسم بـ <b>8 درجات</b>، ورسمة الـ lifecycle لوحدها بـ <b>6 درجات</b>.')}</${Box}>`, 0),

        page(html`
          <${H2}>${t('What is a service?', 'يعني إيه service؟')}</${H2}>
          <${Def}>${X('A <b>service</b> is a special component that facilitates an application to <b>run in the background</b> in order to perform <b>long-running operation tasks</b>.', 'الـ <b>service</b> هي component خاص بيخلي التطبيق <b>يشتغل في الخلفية</b> عشان ينفذ <b>شغل طويل</b> (long-running operations).')}</${Def}>
          ${S('The three examples of the slide:', 'أمثلة السلايد التلاتة:')}
          <${UL} items=${A ? ['تشغيل موسيقى (playing music)', 'تحميل ملفات (downloading files)', 'التعامل مع الـ database (handling database operations)'] : ['playing music', 'downloading files', 'handling database operations']} />
          <${Box} kind="relax" title=${t('The prime aim', 'الهدف الأساسي')}>${S('The app remains active in the background, so that the user can operate <b>multiple applications at the same time</b>.', 'التطبيق يفضل شغال في الخلفية، فالمستخدم يقدر يستخدم <b>أكتر من تطبيق في نفس الوقت</b>.')}</${Box}>`, 0),

        page(html`
          <${H2}>${t('No screen, own life', 'من غير شاشة، وليها حياتها')}</${H2}>
          <${Two} a=${A ? ['مفيش UI', 'معمولة تشتغل وقت طويل <b>من غير تدخل المستخدم</b>.'] : ['No UI', 'It runs long processes <b>without any user intervention</b>.']} b=${A ? ['ليها lifecycle', '<b>مستقل</b> عن الـ activity أو الـ fragment اللي عملها.'] : ['Own lifecycle', '<b>Independent</b> of the activity or fragment that created it.']} />
          ${S('So it can run continuously even if the application is closed or the user switches to another application.', 'عشان كده ممكن تكمل حتى لو التطبيق اتقفل أو المستخدم راح لتطبيق تاني.')}
          <${Box} kind="watch">${S('The revision sheet says a service is "a special type of activity" without a UI, and marks it <b>True</b>. Answer True. In reality it is a separate component with its own class ‡.', 'الـ sheet بيقول إن الـ service نوع خاص من الـ activity من غير UI، والإجابة <b>True</b>. جاوب كده. بس في الحقيقة هي component مستقل وليه class لوحده ‡.')}</${Box}>
          <${Hand}>${t('service = work, activity = screen', 'الـ service للشغل، والـ activity للشاشة')}</${Hand}>`, 0),

        page(html`<${Box} kind="exam">${mq('q-bg', /^What handles background application/)}</${Box}>
          <${Talk} who="lens">${X('The key words are <b>background</b> and <b>long-running</b>. See them, think service.', 'الكلمتين المهمين: <b>background</b> و <b>long-running</b>. تشوفهم يبقى service.')}</${Talk}>`, 0),

        page(html`
          <${H2}>${t('Three types, not two', 'تلات أنواع، مش اتنين')}</${H2}>
          <${TB} cols="96px 1fr" rows=${A ? [['النوع', 'في كلمتين'], ['Foreground', 'بتبلغ المستخدم بـ notification'], ['Background', 'بتشتغل في صمت'], ['Bound', 'فيه components مربوطة بيها']] : [['Type', 'In a few words'], ['Foreground', 'notifies the user'], ['Background', 'works silently'], ['Bound', 'components are tied to it']]} />
          <${H3}>${t('1. Foreground services', 'النوع الأول: الـ foreground')}</${H3}>
          ${S('Also called <b>started services</b>. They <b>notify the user</b> about their ongoing operations, and the user can interact with the service by the notifications.', 'اسمها كمان <b>started services</b>. بتبلغ المستخدم بالشغل اللي ماشي، والمستخدم بيتعامل معاها من الـ <b>notifications</b>.')}
          ${S('<b>Example:</b> playing an audio track or downloading a file. The user follows the progress, pauses and resumes.', '<b>مثال:</b> تشغيل صوت أو تحميل ملف. المستخدم يتابع التقدم، ويوقف ويكمل.')}`, 1),

        page(html`
          <${H2}>${t('The rules of the foreground', 'قوانين الـ foreground')}</${H2}>
          <${OL} items=${A ? ['لازم <b>تعرض notification</b> عشان المستخدم يبقى عارف إنها شغالة.', 'الـ notification <b>مش بتتشال</b> إلا لو الـ service <b>وقفت</b> أو <b>خرجت من الـ foreground</b>.', 'بتفضل <b>عايشة حتى لو التطبيق اتقفل</b>.'] : ['It <b>must display a notification</b>, so that users are actively aware that the service is running.', 'The notification <b>cannot be dismissed</b> unless the service is <b>stopped</b> or <b>removed from the foreground</b>.', 'It <b>stays alive even when the app is terminated</b>.']} />
          <${Box} kind="exam">${mq('q-file', /^File download is an example/)}</${Box}>`, 1),

        page(html`
          <${H2}>${t('2. Background services', 'النوع التاني: الـ background')}</${H2}>
          ${S('Also called <b>started services</b>. They <b>do not notify the user</b> and need no user intervention. <b>Example:</b> an app uses a service to <b>compact its storage</b>.', 'اسمها برضه <b>started services</b>، بس <b>مش بتبلغ المستخدم</b> ومش محتاجة تدخله. <b>مثال:</b> تطبيق بيضغط المساحة بتاعته (compact its storage).')}
          <${UL} items=${A ? ['بيبدأها component زي الـ activity بـ <code>startService()</code>، وتفضل شغالة من غير وقت محدد.', '<b>عايشة طول ما التطبيق شغال بس</b>، ولما يتقفل تقف معاه.', 'المستخدم مايقدرش يوصل لها (السلايدات القديمة).'] : ['An application component, like an activity, calls <code>startService()</code>. It runs indefinitely.', '<b>Alive only when the app is running</b>, terminated when the app is terminated.', 'Users cannot access it (older slides).']} />
          <${Box} kind="watch">${S('The first slides say a service continues "even if the application is closed". That is the general sentence. When the question says <b>background</b>, it ends with the app.', 'أول السلايدات بتقول إن الـ service بتكمل بعد قفل التطبيق. دي جملة عامة. لو السؤال قال <b>background</b> بالاسم، يبقى بتقف مع التطبيق.')}</${Box}>`, 2),

        page(html`<${H2}>${t('Now close the app', 'دلوقتي اقفل التطبيق')}</${H2}><${Fig} name="mo-6-types" />`, 2),

        page(html`
          <${H2}>${t('3. Bound services', 'النوع التالت: الـ bound')}</${H2}>
          <${Def}>${X('A <b>bound service</b> allows the components of the application, like an activity, to <b>bind themselves with it</b>.', 'الـ <b>bound service</b> بتسمح للـ components زي الـ activity إنها <b>تربط نفسها بيها</b>.')}</${Def}>
          <${UL} items=${A ? ['بعد الربط الـ component <b>يبعت ويستقبل data</b> أو <b>يتحكم</b> في الـ service.', 'الربط بـ <code>bindService( )</code>، وممكن <b>أكتر من component</b> في نفس الوقت.', 'بتشتغل <b>طول ما فيه component مربوط</b> بيها. لما <b>كلهم</b> يفكوا بتتدمر.'] : ['Once bound, the components <b>send and receive data</b> or <b>control its behavior</b>.', 'The method is <code>bindService( )</code>. <b>More than one component</b> may be bound at a time.', 'It runs <b>only as long as another component is bound to it</b>. When <b>all</b> of them unbind, it is destroyed.']} />
          <${Hand}>${t('last one out turns off the light', 'آخر واحد خارج يطفي النور')}</${Hand}>`, 3),

        page(html`
          <${H3}>${t('Client and server, inside a phone', 'الـ client والـ server جوه الموبايل')}</${H3}>
          <${Two} a=${A ? ['الـ server', 'هي الـ <b>service</b>: بتستقبل الطلب وترد بالنتيجة.'] : ['Server', 'The <b>service</b>: it answers.']} b=${A ? ['الـ client', 'اللي عمل bind: <b>activity أو fragment</b> أو غيرهم.'] : ['Client', 'The <b>binding component</b>: activity, fragment, etc.']} />
          ${S('Clients send requests and receive results, even across processes with <b>interprocess communication (IPC)</b>.', 'الـ clients بيبعتوا طلبات ويستلموا نتايج، حتى بين processes مختلفة عن طريق الـ <b>IPC</b> (interprocess communication).')}
          <${Box} kind="exam">${mq('q-init', /is used to initiate foreground and background/)}</${Box}>`, 3),

        page(html`
          <${Box} kind="pencil">${S('Foreground (F), background (B) or bound (Bo)?', 'النوع إيه: foreground (F) ولا background (B) ولا bound (Bo)؟')}
            <${Sort} id="types" bins=${[['F', 'Foreground'], ['B', 'Background'], ['Bo', 'Bound']]} items=${A ? [['لازم تعرض notification', 0], ['بتضغط المساحة في صمت', 1], ['فيها client و server', 2], ['بتموت مع التطبيق', 1], ['بتكمل بعد قفل التطبيق', 0], ['بتتدمر لما الكل يفك الربط', 2]] : [['must display a notification', 0], ['compacts the storage silently', 1], ['client-server interaction', 2], ['terminated with the app', 1], ['survives the end of the app', 0], ['destroyed when all unbind', 2]]} /></${Box}>`, 3),

        page(html`<${Box} kind="exam">${tf('tf-types', [/^There are two types of services/, /^Bound Services allow the components/, /^Background services stay alive even/])}</${Box}>`, 3),

        page(html`
          <${H2}>${t('The trickiest sentence of 2025/26', 'أصعب جملة في امتحان 2025/26')}</${H2}>
          <${Box} kind="exam">${mq('q-conv', /^Started services can be converted/)}</${Box}>
          <${Hand}>${t('read it twice: who becomes what?', 'اقراها مرتين: مين بيبقى مين؟')}</${Hand}>`, 4),

        page(html`
          <${H2}>${t('What each slide set says', 'كل سلايدات بتقول إيه')}</${H2}>
          <${H3}>${t('2025 slides (they lead)', 'سلايدات 2025 (الأساس)')}</${H3}>
          ${Q('"A bound service can be a started service, but started service cannot be a bound service."')}
          ${S('Why? A started service starts by <code>startService()</code>. A bound service has <b>two ways</b>: a component binds and that starts it, or <code>startService()</code> first <b>and then binding</b>.', 'ليه؟ الـ started بتبدأ بـ <code>startService()</code>. أما الـ bound فليها <b>طريقتين</b>: component يربط فتشتغل، أو <code>startService()</code> الأول <b>وبعدها الربط</b>.')}
          <${H3}>${t('Older slides', 'السلايدات القديمة')}</${H3}>
          ${Q('"These two paths aren\'t entirely separate. You can bind to a service that is already started with startService()"')}
          ${S('And "any service, no matter how it\'s started, can potentially allow clients to bind to it".', `وكمان بتقول: ${ltr('"any service, no matter how it\'s started, can potentially allow clients to bind to it"')}`)}`, 4),

        page(html`<${H2}>${t('Put the sentence on trial', 'حاكم الجملة')}</${H2}><${Fig} name="mo-6-swap" />`, 4),

        page(html`
          <${TB} cols="1fr 88px 104px" rows=${A ? [['الاتجاه', 'سلايدات 2025', 'السلايدات القديمة'], ['الـ bound تبقى started كمان', '<b>آه</b>', 'مش منفي'], ['الـ started تتربط', '<b>لأ</b>', '<b>آه</b>']] : [['Direction', '2025 slides', 'Older slides'], ['bound can also be started', '<b>yes</b>', 'not denied'], ['started can be bound', '<b>no</b>', '<b>yes</b>']]} />
          ${S('They disagree on <b>one half only</b>, and real Android behaves like the older slides ‡.', 'الخلاف في <b>نص واحد بس</b>، والـ Android الحقيقي زي السلايدات القديمة ‡.')}
          <${Box} kind="watch" title=${t('What to answer', 'تجاوب إيه')}>${S('"started into bound but <b>not vice versa</b>": <b>False</b> with both sets. The 2025 sentence itself: <b>True</b>.', 'لو قال الـ started تبقى bound <b>والعكس لأ</b>: الإجابة <b>False</b> مع الاتنين. لو جاب جملة سلايد 2025 نفسها: <b>True</b>.')}</${Box}>
          <${Hand} red=${true}>${t('"not vice versa" is the wrong part', 'كلمة not vice versa هي الغلط')}</${Hand}>`, 4),

        page(html`
          <${H2}>${t('Build one: extend and override', 'اعمل واحدة: extend و override')}</${H2}>
          ${S('Create a <b>subclass of Service</b> (or use an existing subclass), then <b>override some callback methods</b>.', 'اعمل <b>subclass من Service</b> أو استخدم واحد جاهز، وبعدها اعمل <b>override لشوية callback methods</b>.')}
          <${TB} cols="132px 1fr" rows=${A ? [['الـ callback', 'السيستم بيناديها إمتى'], ['<code>onCreate( )</code>', 'أول ما الـ service تتعمل، قبل الاتنين اللي بعدها. للتجهيز مرة واحدة.'], ['<code>onStartCommand( )</code>', 'بعد ما component ينادي <code>startService( )</code>. هنا الشغل.'], ['<code>onBind( )</code>', 'بعد ما component ينادي <code>bindService( )</code>. هنا الربط.'], ['<code>onDestroy( )</code>', 'لما الـ service مابقتش مستخدمة. بتنضف الـ resources، وهي آخر نداء.']] : [['Callback', 'When, and what for'], ['<code>onCreate( )</code>', 'initially created, before the next two. One-time setup.'], ['<code>onStartCommand( )</code>', 'after a component calls <code>startService( )</code>. The work.'], ['<code>onBind( )</code>', 'after a component calls <code>bindService( )</code>. The binding.'], ['<code>onDestroy( )</code>', 'no longer used. Clean up resources: registered listeners, receivers (older slides add threads). The last call.']]} />
          <${Hand}>${t('you call start and bind, the system calls on...', 'إنت بتنادي start و bind، والسيستم بينادي on...')}</${Hand}>`, 5),

        page(html`
          <${H3}>${t('First the request, then the callback', 'الأول الطلب، وبعده الـ callback')}</${H3}>
          <${Code} lines=${['startService( )       // you', 'onStartCommand( )     // the system']} />
          <${H3}>${t('Who stops it?', 'مين يوقفها؟')}</${H3}>
          ${S('A started service runs indefinitely. <b>It is your responsibility to stop it</b> when the work is complete.', 'الـ started بتفضل شغالة. <b>إنت المسؤول توقفها</b> لما الشغل يخلص.')}
          <${Two} a=${['stopSelf()', t('called by <b>the service itself</b>', 'الـ <b>service نفسها</b> بتناديها')]} b=${['stopService()', t('called by <b>another component</b>', 'بيناديها <b>component تاني</b>')]} />
          <${H3}>${t('Three details of the older slides', 'تلات تفاصيل من السلايدات القديمة')}</${H3}>
          <${OL} items=${A ? ['لازم تكتب <code>onBind( )</code> دايما، وبترجع <b>IBinder</b>: الـ interface اللي الـ clients بيكلموها بيه. مش عايز ربط؟ <b>رجع null</b>.', 'لو عايز binding بس، مش محتاج <code>onStartCommand( )</code>.', 'لو الـ service شغالة أصلا، <code>onCreate( )</code> <b>مش بتتنادى تاني</b>.'] : ['<code>onBind( )</code> must always be implemented. It returns an <b>IBinder</b>, the interface that clients use to communicate. No binding? <b>Return null</b>.', 'Only binding? You do not need <code>onStartCommand( )</code>.', 'If the service is already running, <code>onCreate( )</code> is <b>not called again</b>.']} />`, 5),

        page(html`<${Box} kind="exam">${mq('q-res', /remove allocated resources/)}</${Box}>
          <${Talk} who="mem">${X('Three of these names are easy to mix up. <b>stopSelf</b> and <b>stopService</b> ask for the end. <b>onDestroy</b> is where you clean.', 'الأسماء دي بتتلخبط. الـ <b>stopSelf</b> والـ <b>stopService</b> بيطلبوا النهاية، والـ <b>onDestroy</b> هي مكان التنضيف.')}</${Talk}>`, 5),

        page(html`<${H2}>${t('The figure of the exam', 'رسمة الامتحان')}</${H2}><${Fig} name="mo-6-life" />`, 6),

        page(html`
          <${H2}>${t('Now without looking', 'دلوقتي من غير ما تبص')}</${H2}>
          ${S('The <b>unbounded</b> column. One button belongs to the activity, not here.', 'عمود الـ <b>unbounded</b>. فيه زرار بتاع الـ activity ومالوش مكان هنا.')}
          <${Order} id="or-un" steps=${['startService()', 'onCreate()', 'onStartCommand()', 'running', 'stopped', 'onDestroy()', 'shut down']} show=${['onDestroy()', 'onStartCommand()', 'onPause()', 'running', 'startService()', 'shut down', 'stopped', 'onCreate()']} />
          <${Grow} /><${Hand}>${t('stopped by itself, or by a client', 'وقفت نفسها، أو client وقفها')}</${Hand}>`, 6),

        page(html`
          ${S('The <b>bounded</b> column. Again one button is a stranger.', 'عمود الـ <b>bounded</b>. وبرضه فيه زرار غريب.')}
          <${Order} id="or-bo" steps=${['bindService()', 'onCreate()', 'onBind()', 'clients bound', 'unbindService()', 'onUnbind()', 'onDestroy()', 'shut down']} show=${['onUnbind()', 'bindService()', 'onDestroy()', 'clients bound', 'onStop()', 'onBind()', 'shut down', 'unbindService()', 'onCreate()']} />
          <${Hand}>${t('ALL clients call unbindService( )', 'لازم كل الـ clients يعملوا unbindService')}</${Hand}>`, 6),

        page(html`
          <${Box} kind="exam" title=${t('Final 2025/26: 6 marks', 'فاينال 2025/26: 6 درجات')}>${Q('Show by figure only the service lifecycle of bound and unbound services.')}</${Box}>
          ${S('"Figure only": no text needed. Check your drawing against this list:', 'السؤال قال رسم بس، يعني مش محتاج كلام. راجع رسمتك على القايمة دي:')}
          <${OL} items=${A ? ['عمودين جنب بعض، والاسمين تحتهم: <bdi dir="ltr">Unbounded</bdi> و <bdi dir="ltr">Bounded</bdi>.', 'فيه onCreate و onDestroy و shut down في <b>العمودين</b>.', 'الشمال فيه onStartCommand، واليمين فيه onBind و onUnbind.', 'المربع المظلل اسمه <b>active lifetime</b>: من onStartCommand أو onBind لحد الوقوف. والـ onCreate والـ onDestroy <b>بره</b>.'] : ['Two columns, names under them: <b>Unbounded service</b>, <b>Bounded service</b>.', 'onCreate, onDestroy and shut down in <b>both</b>.', 'Left has onStartCommand. Right has onBind and onUnbind.', 'A shaded box, the <b>active lifetime</b>: from onStartCommand or onBind down to the stop. onCreate and onDestroy are <b>outside</b>.']} />
          <${Box} kind="watch">${S('There is <b>no paused state</b>. Paused belongs to the activity.', '<b>مفيش حالة paused</b> هنا. دي بتاعة الـ activity.')}</${Box}>`, 6),

        page(html`<${Box} kind="exam">${mq('q-state', /is not a state in the service lifecycle/)}</${Box}>`, 6),
        page(html`<${Box} kind="exam">${mq('q-unlife', /^The life cycle of an unbound service/)}</${Box}>`, 6),

        page(html`
          <${H2}>${t('Bound against unbound', 'الـ bound قصاد الـ unbound')}</${H2}>
          <${TB} cols="78px 1fr 1fr" rows=${A ? [['النقطة', 'الـ bound', 'الـ unbound (started)'], ['العلاقة', 'الـ components بتربط نفسها بيها', 'مش مربوطة بحد'], ['البداية', '<code>bindService( )</code>', '<code>startService( )</code>'], ['الـ callback', '<code>onBind( )</code> <code>onUnbind( )</code>', '<code>onStartCommand( )</code>'], ['عايشة', 'طول ما فيه حد مربوط', 'لحد ما حد يوقفها'], ['النهاية', 'الكل ينادي <code>unbindService( )</code>', '<code>stopSelf( )</code> <code>stopService( )</code>'], ['التواصل', 'طلبات ونتايج و IPC', 'بتشتغل لوحدها'], ['الأنواع', 'نوع واحد', 'الـ foreground والـ background']] : [['Point', 'Bound', 'Unbound (started)'], ['Relation', 'components bind themselves with it', 'not bound, works independently'], ['Begins', '<code>bindService( )</code>', '<code>startService( )</code>'], ['Callback', '<code>onBind( )</code> <code>onUnbind( )</code>', '<code>onStartCommand( )</code>'], ['Lives', 'as long as any component is bound', 'until it is stopped'], ['Ends', 'all call <code>unbindService( )</code>', '<code>stopSelf( )</code> <code>stopService( )</code>'], ['Talk', 'client-server, IPC', 'does its task alone'], ['Kinds', 'bound', 'foreground, background']]} />`, 7),

        page(html`
          <${Fireside} sub=${t('Tonight: Started and Bound', 'الليلة: الـ Started والـ Bound')} />
          <${Chat} names=${['Started', 'Bound']} lines=${A ? [[0, 'حد ينادي <code>startService</code> وأنا أشتغل لوحدي.'], [1, 'أنا بشتغل مع clients. بيسألوا وأنا أرد.'], [0, 'ولو اللي شغلني مشي؟ أنا مكمل.'], [1, 'لو <b>كلهم</b> مشيوا، أنا كمان بمشي.'], [0, 'مين بيوقفك؟'], [1, 'محدش. مش محتاج <code>stopSelf</code>.'], [0, 'وأنا نوعين: foreground و background.']] : [[0, 'Somebody calls <code>startService</code> and I work alone.'], [1, 'I work with clients. They ask, I answer.'], [0, 'If the one who started me leaves, I go on.'], [1, 'When <b>all</b> of mine leave, I leave too.'], [0, 'Who stops you?'], [1, 'Nobody has to. I need no <code>stopSelf</code>.'], [0, 'And I come in two kinds: foreground and background.']]} />`, 7),

        page(html`
          <${Box} kind="exam" title=${t('Final 2023/24 Summer: 8 marks', 'فاينال صيف 2023/24: 8 درجات')}>${Q('Describe and show by figure the difference between bound and unbound services.')}</${Box}>
          <${H3}>${t('Three parts, in this order', 'تلات أجزاء بالترتيب ده')}</${H3}>
          <${OL} items=${A ? ['<b>الـ bound:</b> الـ components بتربط نفسها بـ <code>bindService( )</code>، وهي server وهم clients، وبتتدمر لما كلهم يفكوا.', '<b>الـ unbound (started):</b> مستقلة، بتبدأ بـ <code>startService( )</code> وتقف بـ <code>stopSelf( )</code> أو <code>stopService( )</code>. تبقى <b>foreground</b> بـ notification أو <b>background</b> من غيرها.', '<b>الرسمة</b> بالعمودين. من غيرها درجات بتروح.'] : ['<b>Bound:</b> components bind with <code>bindService( )</code>. It is the server, they are its clients. Destroyed when all unbind.', '<b>Unbound (started):</b> independent. Starts with <code>startService( )</code>, stops with <code>stopSelf( )</code> or <code>stopService( )</code>. Either <b>foreground</b> (notification) or <b>background</b> (none).', '<b>The figure</b> with the two columns. The question asks for it.']} />
          <${Hand}>${t('the same question is Essay 9 of the sheet', 'نفس السؤال هو Essay 9 في الـ sheet')}</${Hand}>`, 7),

        page(html`<${Box} kind="exam">${tf('tf-des', [/^To destroy any type of services/, /^To create a service, you override startCommand/])}</${Box}>
          <${Hand} red=${true}>${t('beware of "any", and of startCommand( ): no such name', 'خد بالك من كلمة any، ومفيش حاجة اسمها startCommand')}</${Hand}>
          ${S('Only bound services end by <code>unbindService( )</code>. A started one ends by <code>stopSelf( )</code> or <code>stopService( )</code>.', 'الـ bound بس اللي بتخلص بـ <code>unbindService( )</code>. الـ started بتخلص بـ <code>stopSelf( )</code> أو <code>stopService( )</code>.')}`, 7),

        page(html`
          <${H2}>${t('Two paths, and one that mixes them', 'طريقين، وطريق بيخلطهم')}</${H2}>
          <${Two} a=${A ? ['طريق 1: started', 'بتتعمل بـ <code>startService()</code>، ولازم تقف بـ <code>stopSelf()</code> أو <code>stopService()</code>، وبعدها السيستم يدمرها.'] : ['Path 1: started', 'Created by <code>startService()</code>. Must be stopped: <code>stopSelf()</code> or <code>stopService()</code>. Then the system destroys it.']} b=${A ? ['طريق 2: bound', 'بتتعمل بـ <code>bindService()</code>، والكلام بـ IBinder، والقفل بـ <code>unbindService()</code>. <b>مش محتاجة</b> توقف نفسها.'] : ['Path 2: bound', 'Created by <code>bindService()</code>. Talks through an IBinder, closed by <code>unbindService()</code>. It does <b>not</b> need to stop itself.']} />
          <${H3}>${t('Both together (older slides)', 'الاتنين مع بعض (سلايدات قديمة)')}</${H3}>
          ${S('Start a music service with <code>startService()</code>. Later an activity binds to it to control the player. Now <code>stopService()</code> or <code>stopSelf()</code> <b>does not actually stop it until all of the clients unbind</b>.', 'شغلت موسيقى بـ <code>startService()</code>، وبعدها activity ربطت عشان تتحكم. دلوقتي <code>stopService()</code> أو <code>stopSelf()</code> <b>مش هتوقفها فعلا غير لما كل الـ clients يفكوا</b>.')}
          <${Hand}>${t('try it on the next page', 'جربها في الصفحة الجاية')}</${Hand}>`, 8),

        page(html`<${H2}>${t('You are Android', 'إنت الـ Android')}</${H2}><${Fig} name="mo-6-sim" />`, 8),

        page(html`
          <${Box} kind="pencil">${S('Write the callbacks <b>in order</b>. Is the service still alive?', 'اكتب الـ callbacks <b>بالترتيب</b>. وهل الـ service لسه عايشة؟')}
            <${H3}>${t('1. A and B bind, then A unbinds', 'رقم 1: A و B ربطوا، وبعدها A فك')}</${H3}>
            <${Reveal} id="s2">${S('onCreate, onBind. <b>Alive</b>: B is still bound.', `الترتيب: ${ltr('onCreate, onBind')}<b>عايشة</b>، لأن B لسه مربوط.`)}</${Reveal}>
            <${H3}>${t('2. startService, A binds, stopService', 'رقم 2: startService وبعدها A ربط وبعدها stopService')}</${H3}>
            <${Reveal} id="s3">${S('onCreate, onStartCommand, onBind. <b>Alive</b> until A unbinds.', `الترتيب: ${ltr('onCreate, onStartCommand, onBind')}<b>عايشة</b> لحد ما A يفك.`)}</${Reveal}>
            <${H3}>${t('3. startService twice, stopService once', 'رقم 3: startService مرتين و stopService مرة')}</${H3}>
            <${Reveal} id="s4">${S('onCreate, onStartCommand, onStartCommand, onDestroy. <b>Not alive.</b>', `الترتيب: ${ltr('onCreate, onStartCommand, onStartCommand, onDestroy')}<b>مش عايشة.</b>`)}</${Reveal}></${Box}>`, 8),

        page(html`
          <${H2}>${t('Two lifetimes', 'عمرين مش عمر واحد')}</${H2}>
          <${TB} cols="74px 1fr 1fr" rows=${A ? [['العمر', 'بيبدأ', 'بينتهي'], ['Entire', 'أول ما <code>onCreate()</code> تتنادى', 'لما <code>onDestroy()</code> تخلص'], ['Active', '<code>onStartCommand()</code> <code>onBind()</code>', 'في الـ started مع نهاية الـ entire. وفي الـ bound لما <code>onUnbind()</code> تخلص']] : [['Lifetime', 'Begins', 'Ends'], ['Entire', 'when <code>onCreate()</code> is called', 'when <code>onDestroy()</code> returns'], ['Active', 'with <code>onStartCommand()</code> or <code>onBind()</code>', 'started: with the entire lifetime. Bound: when <code>onUnbind()</code> returns']]} />
          ${S('Setup in onCreate, release all remaining resources in onDestroy. These two are called for <b>all</b> services.', 'التجهيز في onCreate، وتسيب كل الـ resources في onDestroy. والاتنين دول بيتنادوا في <b>كل</b> الـ services.')}
          <${Box} kind="watch">${S('A service has <b>no onStop( ) callback</b>. When a started service is stopped, <code>onDestroy()</code> is the only callback it receives.', '<b>مفيش onStop</b> في الـ service. لما توقف الـ started، الـ callback الوحيد اللي بييجي هو <code>onDestroy()</code>.')}</${Box}>`, 8),

        page(html`
          <${H2}>${t('The smallest service', 'أصغر service في الدنيا')}</${H2}>
          <${Code} lines=${['public class FirstService', '    extends Service {', '  private static String TAG =', '      "FirstService";', '  @Override', '  public IBinder onBind(Intent arg0) {', '    return null;  // no binding', '  }', '  @Override', '  public int onStartCommand(', '      Intent intent, int flags,', '      int startId) {', '    Log.d(TAG,', '        "FirstService started");', '    stopSelf();   // work finished', '    return START_NOT_STICKY;', '  }  // onDestroy: next page']} />
          ${S('<b>extends Service</b>, a null binder, and the work in onStartCommand.', 'فيها <b>extends Service</b>، والـ onBind بترجع null، والشغل في onStartCommand.')}`, 9),

        page(html`
          <${Code} lines=${['  @Override', '  public void onDestroy() {', '    super.onDestroy();', '    Log.d(TAG,', '        "FirstService destroyed");', '  }', '}']} />
          <${H3}>${t('Declare it in AndroidManifest.xml', 'سجلها في الـ AndroidManifest.xml')}</${H3}>
          ${S('Like every component, inside <code>&lt;application&gt;</code>:', 'زي أي component، جوه <code>&lt;application&gt;</code>:')}
          <${Code} lines=${[`${'<'}service`, '  android:name=".FirstService">', `${'<'}/service>`]} />
          <${H3}>${t('Start it with an explicit intent', 'شغلها بـ explicit intent')}</${H3}>
          <${Code} lines=${['Intent i = new Intent(this,', '    FirstService.class);', 'startService(i);']} />`, 9),

        page(html`<${H2}>${t('Follow the log', 'امشي ورا الـ log')}</${H2}><${Fig} name="mo-6-code" />`, 9),

        page(html`
          <${H3}>${t('What if Android kills it?', 'ولو الـ Android قتلها؟')}</${H3}>
          ${S('The value returned by <code>onStartCommand()</code> tells Android what to do:', 'القيمة اللي بترجعها <code>onStartCommand()</code> بتقول للسيستم يعمل إيه:')}
          <${TB} cols="1fr 118px" rows=${[[t('Value', 'القيمة'), t('Meaning', 'معناها')], ['<code>START_STICKY</code>', t('restart it (older slides)', 'رجعها (سلايدات قديمة)')], ['<code>START_REDELIVER_INTENT</code>', t('restart it (older slides)', 'رجعها (سلايدات قديمة)')], ['<code>START_NOT_STICKY</code>', t('do not recreate it ‡', 'ماترجعهاش ‡')]]} />
          <${Box} kind="watch">${S('The book overrides the old method <code>onStart(intent, startId)</code>. It was replaced by <code>onStartCommand()</code>, the name in the slides. Write the slides\' name ‡.', 'الكتاب بيستخدم method قديمة اسمها <code>onStart(intent, startId)</code>. مكانها دلوقتي <code>onStartCommand()</code> زي السلايدات. اكتب اسم السلايدات ‡.')}</${Box}>
          <${Hand}>${t('sticky = it sticks, it comes back', 'كلمة sticky يعني لازقة، بترجع تاني')}</${Hand}>`, 9),

        page(html`
          <${H2}>${t('And now: threads', 'ودلوقتي: الـ threads')}</${H2}>
          <${Def}>${X('A <b>thread</b>, also called a <b>lightweight process</b>, is a <b>single sequential flow</b> of programming operations, with a definite <b>beginning and an end</b>.', 'الـ <b>thread</b>، واسمه كمان <b>lightweight process</b>، هو <b>مسار واحد متسلسل</b> (single sequential flow) من الأوامر، ليه <b>بداية ونهاية</b>.')}</${Def}>
          <${UL} items=${A ? ['طول عمره فيه <b>نقطة تنفيذ واحدة</b> بس (single point of execution).', 'هو <b>مش برنامج</b>، لأنه مايقدرش يشتغل لوحده. بيشتغل <b>جوه برنامج</b>.', 'الـ <b>multithreading</b>: مهمتين أو أكتر شغالين <b>concurrently</b> جوه برنامج واحد.'] : ['During its lifetime there is only a <b>single point of execution</b>.', 'It is <b>not a program</b>: it cannot run on its own. It <b>runs within a program</b>, as an independent path of execution.', '<b>Multithreading</b>: two or more tasks executing <b>concurrently</b> within a single program.']} />
          <${Talk} who="proc">${X('I am the process. My threads live inside me.', 'أنا الـ process، والـ threads عايشين جوايا.')}</${Talk}>`, 10),

        page(html`<${H2}>${t('Who is running now?', 'مين شغال دلوقتي؟')}</${H2}><${Fig} name="mo-6-time" />`, 10),

        page(html`
          <${H2}>${t('Concurrent is not parallel', 'الـ concurrent مش parallel')}</${H2}>
          <${Fig} name="mo-6-par" />`, 10),

        page(html`<${Box} kind="exam">${tf('tf-conc', [/^Threads run in a concurrent manner/, /^Concurrency and parallelism terms/])}</${Box}>
          <${Hand}>${t('one cook, two pots: concurrency. Two cooks: parallelism', 'طباخ واحد وحلتين: concurrency. طباخين: parallelism')}</${Hand}>
          ${S('<i>The cook is our analogy, not the slides\'.</i> ‡', '<i>مثال الطباخ من عندنا، مش من السلايدات.</i> ‡')}`, 10),

        page(html`
          <${H2}>${t('The word "background" lies', 'كلمة background بتخدع')}</${H2}>
          <${Interview} title=${t('An interview with a service', 'لقاء مع service')} sub=${t('Are you a background thread?', 'إنتي background thread؟')} lines=${A ? [['إحنا', 'إنتي بتشتغلي في الخلفية، يبقى إنتي background thread؟'], ['هي', '<b>لأ.</b> أنا بشتغل على <b>نفس الـ thread اللي اتعملت عليه</b>.'], ['إحنا', 'أمال إنتي إيه؟'], ['هي', 'أنا <b>Android component</b> بيعمل شغل طويل من غير UI، والمستخدم ممكن مايعرفش عنه حاجة.'], ['إحنا', 'والـ thread؟'], ['هي', 'ده ميزة من <b>نظام التشغيل</b> عشان تعمل شغل في الخلفية.']] : [['We', 'You work in the background, so you are a background thread?'], ['It', '<b>No.</b> I run on the <b>same thread that I am created on</b>.'], ['We', 'Then what are you?'], ['It', 'An <b>Android component</b>. I perform a long-running operation about which the user might not be aware, because I have no UI.'], ['We', 'And a thread?'], ['It', 'A feature provided by the <b>operating system</b> to perform operations in the background.']]} />`, 11),

        page(html`
          <${H2}>${t('The three rows (2025)', 'التلات صفوف (2025)')}</${H2}>
          <${TB} cols="1fr 1fr" rows=${A ? [['الـ service', 'الـ thread'], ['هي component شغال في خلفية التطبيق', 'ميزة على مستوى الـ OS بتقسم الـ process لمهام خفيفة'], ['لو اتدمرت بسبب error زي النت، السيستم <b>بيرجعها أو يكملها</b>', 'لو اتدمر، الـ OS <b>مش ضامن</b> يرجعه'], ['ليها <b>lifecycle خاص</b> مستقل عن الـ activity: بتكمل بعدها إلا لو وقفتها', 'عمره معتمد على <b>الـ process</b>: لما تتدمر، الـ threads بتاعتها تقف']] : [['Service', 'Thread'], ['A running component in the background of an application', 'An OS level feature that divides a process into lightweight tasks'], ['Destroyed, e.g. by a network error: Android makes sure to <b>restart or resume</b> it', 'Destroyed: the OS will <b>not guarantee</b> to restart it'], ['<b>Own lifecycle</b>, independent of the activity: still runs after it, unless stopped explicitly', 'Depends on the <b>containing process</b>: when it is destroyed, its threads are stopped or killed']]} />
          <${Hand}>${t('what it is, restart, lifecycle', 'هي إيه، بترجع ولا لأ، والـ lifecycle')}</${Hand}>`, 11),

        page(html`<${H2}>${t('What happens if...', 'إيه اللي يحصل لو...')}</${H2}><${Fig} name="mo-6-cmp" />`, 11),

        page(html`
          <${H3}>${t('Extra rows (older slides and the sheet)', 'صفوف زيادة (سلايدات قديمة والـ sheet)')}</${H3}>
          <${UL} items=${A ? ['<b>الذاكرة قليلة:</b> الـ service ليها <b>priority level</b> لما السيستم يقفل تطبيقات. الـ threads مش بيبص لها.', '<b>الرجوع:</b> الـ service بترجع لو <code>onStartCommand()</code> رجعت <code>START_STICKY</code> أو <code>START_REDELIVER_INTENT</code>.', '<b>الـ UI:</b> الـ thread مايقدرش يغيره مباشرة، محتاج <b>handler</b>.'] : ['<b>Low memory:</b> a service is an Android level component with a <b>priority level</b> when Android destroys apps. Threads are not considered.', '<b>Restart:</b> if <code>onStartCommand()</code> returned <code>START_STICKY</code> or <code>START_REDELIVER_INTENT</code>.', '<b>UI:</b> a thread cannot update it directly; it needs a <b>handler</b>.']} />
          <${Box} kind="watch">${S('The older table says a thread stops when the <b>activity</b> is destroyed. The 2025 table corrects it: it depends on the <b>process</b>. Use the 2025 wording ‡.', 'الجدول القديم بيقول إن الـ thread بيقف مع الـ <b>activity</b>. جدول 2025 صلحها: معتمد على الـ <b>process</b>. اكتب صيغة 2025 ‡.')}</${Box}>`, 11),

        page(html`
          <${Box} kind="exam" title=${t('Final 2023/24 Summer: 8 marks', 'فاينال صيف 2023/24: 8 درجات')}>${Q('Compare between threads and services.')}</${Box}>
          ${S('Write it as a table with these headings. Say each row aloud before you open it.', 'اكتبها جدول بالعناوين دي. قول كل صف بصوتك قبل ما تفتح الإجابة.')}
          <${OL} items=${A ? ['هو إيه؟', 'لو اتدمر؟', 'الـ lifecycle؟', 'بيشتغل فين؟', 'بيستخدم في إيه؟', 'لما الذاكرة تقل؟'] : ['What is it?', 'If it is destroyed?', 'Lifecycle?', 'Where does it run?', 'Used for?', 'When memory is low?']} />
          <${Reveal} id="cmp">${S('Service first: (1) Android component / OS feature. (2) restarted / no guarantee. (3) own / of the process. (4) <b>on the creating thread</b> / its own path. (5) long operations without UI / concurrent work in one program. (6) has a priority / not considered.', 'الـ service الأول: (1) component في Android، والـ thread ميزة في الـ OS. (2) بترجع، وهو مش مضمون. (3) lifecycle خاص، وهو مع الـ process. (4) <b>على الـ thread اللي عملها</b>، وهو مسار لوحده. (5) شغل طويل من غير UI، وهو شغل concurrent. (6) ليها أولوية، وهو لأ.')}</${Reveal}>`, 11),

        page(html`<${Box} kind="exam">${tf('tf-same', [/^Services are a special type of activity/, /^Services can be considered as background threads/, /^Threads and services are the same/])}</${Box}>`, 11),

        page(html`
          <${H2}>${t('The main thread', 'الـ main thread')}</${H2}>
          ${S('When an application is launched, the system creates a thread of execution for it: the <b>main thread</b>. It is in charge of <b>dispatching events and rendering the user interface</b>, so it is also called the <b>UI thread</b>.', 'أول ما التطبيق يفتح، السيستم بيعمل له thread اسمه <b>main thread</b>. شغلته <b>يوزع الأحداث ويرسم الشاشة</b>، عشان كده اسمه كمان <b>UI thread</b>.')}
          ${S('All components and their code run in the <b>same process</b> and, <b>by default, in the UI thread</b>. So a service that does long work directly <b>blocks the screen</b>.', 'كل الـ components بتشتغل في <b>نفس الـ process</b>، و<b>بشكل افتراضي على الـ UI thread</b>. فلو الـ service عملت الشغل الطويل بنفسها، <b>الشاشة هتقف</b>.')}
          <${Talk} who="os">${X('Network or database work on my UI thread? The app <b>freezes</b>, and after a few seconds I show: <b>application not responding (ANR)</b>.', 'شغل نت أو database على الـ UI thread؟ التطبيق <b>هيتجمد</b>، وبعد كام ثانية هطلع رسالة <b>ANR</b>.')}</${Talk}>
          <${Hand}>${t('ANR comes from the book', 'معلومة الـ ANR من الكتاب')}</${Hand}>
          <${Box} kind="brain">${S('A 30-second download loop directly inside <code>onStartCommand( )</code>. What does the user notice?', 'حطيت loop بتحمل 30 ثانية جوه <code>onStartCommand( )</code> على طول. المستخدم هيلاحظ إيه؟')}
            <${Reveal} id="loop">${S('The screen freezes: the service runs on the UI thread. It needs its own thread inside.', 'الشاشة هتتجمد، لأن الـ service على الـ UI thread. لازم تعمل جواها thread.')}</${Reveal}></${Box}>`, 12),

        page(html`
          <${H2}>${t('The two rules', 'القاعدتين')}</${H2}>
          <${OL} items=${A ? ['<b>ماتشغلش شغل طويل على الـ main thread</b>، عشان الـ UI مايقفش.', '<b>ماتغيرش الـ UI خالص من background thread</b>، من الـ main thread بس. السبب: أدوات الـ UI في Android <b>مش thread-safe</b>.'] : ['<b>Do not run long tasks on the main thread</b>, to avoid blocking the UI.', '<b>Do not change the UI at all from a background thread</b>, only from the main thread. The Android UI toolkit is <b>not thread-safe</b>.']} />
          <${Box} kind="exam">${tf('tf-up', [/^Uploading and downloading data/])}</${Box}>`, 12),

        page(html`<${H2}>${t('Break the rules and watch', 'اكسر القواعد وشوف')}</${H2}><${Fig} name="mo-6-freeze" />`, 12),

        page(html`
          <${H3}>${t('A service, a thread, or both?', 'أعمل service ولا thread ولا الاتنين؟')}</${H3}>
          <${UL} items=${A ? ['محتاج الشغل يكمل <b>والتطبيق مش مفتوح</b>: اعمل service.', 'الشغل مهم <b>والمستخدم جوه التطبيق بس</b>: الـ thread كفاية ‡.', 'عملت service بنفسك: إنت اللي بتعمل الـ background thread جواها، إلا لو استخدمت <b>IntentService</b> (بقت deprecated ‡).'] : ['Work <b>while your app is not open</b>: create a service.', 'Work that matters <b>only while the user is in the app</b>: a thread is enough ‡.', 'A custom service: you still manage the background threads yourself, unless <b>IntentService</b> is used (deprecated now ‡).']} />
          <${H3}>${t('The figure: threads live in a process', 'الرسمة: الـ threads جوه الـ process')}</${H3}>
          <${Code} lines=${['CPU', ' +- Process 1', ' +- Process 2', ' +- Process 3', ' |     +- main', ' |     +- run', ' |     +- draw', ' +- Process 4']} />
          <${Hand}>${t('three threads, one process', 'تلات threads في process واحدة')}</${Hand}>`, 12),

        page(html`
          <${H2}>${t('The worker hands over the last step', 'الـ worker بيسلم آخر خطوة')}</${H2}>
          ${S('A <b>worker</b> (background) thread does the long work. To touch the UI it uses one of these three:', 'الـ <b>worker</b> thread بيعمل الشغل الطويل. وعشان يلمس الـ UI بيستخدم واحدة من التلاتة دول:')}
          <${Code} lines=${['Activity.runOnUiThread(Runnable)', 'View.post(Runnable)', 'View.postDelayed(Runnable, long)']} />
          <${H3}>${t('One process for all', 'الكل في process واحدة')}</${H3}>
          ${S('By default all components run in the same process. The manifest attribute <code>android:process</code> can put a component in another one.', 'بشكل افتراضي كل الـ components في نفس الـ process. والـ attribute اللي اسمه <code>android:process</code> في الـ manifest ممكن ينقل component لواحدة تانية.')}
          ${S('When memory is needed, Android shuts down the <b>less important</b> processes first, for example one whose activities are no longer visible.', 'لما الذاكرة تقل، السيستم بيقفل الـ processes <b>الأقل أهمية</b> الأول، زي اللي شاشاتها مابقتش ظاهرة.')}`, 13),

        page(html`
          <${H3}>${t('Both rules in one program', 'القاعدتين في برنامج واحد')}</${H3}>
          <${Code} lines=${['public void onClick(View v) {', '  new Thread(new Runnable() {', '    public void run() {', '      // a time consuming task', '      final Bitmap bitmap =', '          processBitMap("image.png");', '      imageView.post(new Runnable() {', '        public void run() {', '          imageView', '              .setImageBitmap(bitmap);', '        }', '      });', '    }', '  }).start();', '}']} />
          <${Box} kind="brain">${S('Which line runs on the UI thread?', 'أنهي سطر جوه الـ threads دي بيشتغل على الـ UI thread؟')}
          <${Reveal} id="ui">${S('Only <code>setImageBitmap</code>, through <code>post</code>. The picture is processed on the new thread.', 'بس <code>setImageBitmap</code>، عن طريق <code>post</code>. ومعالجة الصورة على الـ thread الجديد.')}</${Reveal}></${Box}>`, 13),

        page(html`
          <${H2}>${t('Attached or not attached', 'مربوط ولا مش مربوط')}</${H2}>
          ${S('The book divides threading components into two categories:', 'الكتاب بيقسم أدوات الـ threading نوعين:')}
          <${Two} a=${A ? ['مربوطين (attached)', 'بـ activity أو fragment وبيخلصوا معاها: <b>AsyncTask</b> و <b>Loaders</b>.'] : ['Attached', 'to an activity or fragment, and end with it: <b>AsyncTask</b>, <b>Loaders</b>.']} b=${A ? ['مش مربوطين (not attached)', 'ممكن يكملوا بعدها: الـ <b>Service</b>.'] : ['Not attached', 'can run beyond it: <b>Service</b>.']} />
          <${UL} items=${A ? ['<b>الـ AsyncTask:</b> الشغل في <code>doInBackground()</code> على thread تاني، والنتيجة في <code>onPostExecute()</code> على الـ UI thread. مشكلته <b>لما الشاشة تلف</b>، لأن الـ activity بتتدمر.', '<b>الـ Loaders:</b> بتقف لما الـ activity تتدمر، وتبدأ تاني لما تتعمل من جديد.', 'الاتنين بقوا deprecated ‡.'] : ['<b>AsyncTask:</b> <code>doInBackground()</code> works on another thread, then <code>onPostExecute()</code> uses the result on the UI thread. It falls short <b>if the screen rotates</b>: the activity is destroyed.', '<b>Loaders</b> stop when the activity is destroyed and restart after it is recreated.', 'Both are deprecated now ‡.']} />`, 13),

        page(html`
          <${H2}>${t('Mistakes that lose marks', 'غلطات بتضيع درجات')}</${H2}>
          <${UL} items=${A ? ['تقول إن فيه نوعين services بس', 'ترسم paused أو onStop في الـ service', 'تنسى onUnbind في عمود الـ bounded', 'تكتب إن الـ service هي background thread', 'تقول الـ background بتكمل بعد قفل التطبيق'] : ['saying there are only two types', 'drawing paused or onStop in a service', 'forgetting onUnbind in the bounded column', 'writing that a service is a background thread', 'letting a background service survive its app']} />
          <${Bullets} items=${A ? ['الأنواع: foreground بـ notification، و background في صمت، و bound بالـ clients.', 'الـ started: onCreate وبعدها onStartCommand وبعدها onDestroy.', 'الـ bound: onCreate وبعدها onBind وبعدها onUnbind وبعدها onDestroy.', 'الـ service على نفس الـ thread اللي عملها.', 'الشغل الطويل بره الـ UI thread، والـ UI من جوه الـ UI thread بس.'] : ['Types: foreground notifies, background is silent, bound has clients.', 'Started: onCreate, onStartCommand, onDestroy.', 'Bound: onCreate, onBind, onUnbind, onDestroy.', 'A service runs on the thread that created it.', 'Long work outside the UI thread, UI changes only on it.']} />`, 13),

        page(html`
          <div className="hf-end">
            <${H1}>${t('The music plays on', 'والموسيقى لسه شغالة')}</${H1}>
            <${P}>${t('You can draw the lifecycle, and you know why a service still needs a thread.', 'بقيت تعرف ترسم الـ lifecycle، وعارف ليه الـ service لسه محتاجة thread.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [6], t: Date.now() } }}>${t('Take the Lecture 6 quiz', 'حل كويز المحاضرة 6')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 6, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 6, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`, 13)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
