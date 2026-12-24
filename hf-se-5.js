// Head First chapter for Software Engineering Lecture 5 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Every fact comes from the lecture's notes (‡ = not written like this on the slides); analogies and scenes marked "ours" are ours.
// The two exam drawings come from window.SE5 (figs-5.js), whose links are the tables of the notes.
(function () {
  const H = window.HF; H.chapters.se = H.chapters.se || {};
  const { html, useState, useEffect } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-se5')) {
    const s = document.createElement('style'); s.id = 'hf-css-se5';
    s.textContent = `
.hfb .hf-se5-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-se5-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-se5-tb > span.h{ font:800 13px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-se5-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-se5-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-se5-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-se5-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-se5-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-se5-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-se5-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-se5-two p{ line-height:1.55; }
.hfb .hf-se5-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:sqa5; }
.hfb .hf-se5-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.36; color:var(--ink); counter-increment:sqa5; }
.hfb .hf-se5-ol li::before{ content:counter(sqa5); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-se5-ol[dir="rtl"] li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-se5-ol[dir="rtl"] li::before{ left:auto; right:0; top:2px; }
.hfb .hf-se5-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:6px; background:var(--paper); }
.hfb .hf-se5-tabs{ display:flex; gap:4px; }
.hfb .hf-se5-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-se5-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-se5-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-se5-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-se5-scn{ margin:0; min-height:58px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-se5-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-se5-pick{ display:grid; gap:3px; }
.hfb .hf-se5-pick button{ font:600 13.5px/1.2 var(--body); min-height:30px; padding:3px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:left; }
.hfb .hf-se5-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-se5-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-se5-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:38px; } .hf-ar .hf-se5-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-se5-pre{ margin:0; font:600 13px/1.45 var(--mono); white-space:pre; color:var(--ink); background:var(--hf-grey); padding:7px 9px; border-radius:6px; overflow:hidden; text-align:left; direction:ltr; }
.hfb .hf-se5-kit{ --fig-k:var(--hf-k); --fig-s:var(--hf-k); }
.hfb .hf-se5-kit p.hf-se5-fb{ min-height:42px; }
`;
    document.head.appendChild(s);
  }

  // a short game: read a scene, pick the right name; every answer explains itself
  function Game({ id, choices, scenes, ask }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {});
    const s = scenes[k], p = pick[k], right = scenes.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-se5-game hf-in">
      <div className="hf-se5-tabs" dir="ltr" role="group" aria-label="Scenes">${scenes.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Scene ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-se5-scn">${H.K.T(ar ? s.ar : s.en)}</p>
      <div className="hf-se5-pick" dir="ltr">${choices.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-se5-fb">${H.K.T(p == null ? ask[ar ? 1 : 0] : ar ? (p === s.a ? 'صح! ' : 'مش ده. بص على الأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w)}</p>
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
    const OL = ({ items, ltr }) => html`<ol className="hf-se5-ol hf-in" dir=${A && !ltr ? 'rtl' : 'ltr'}>${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
    return {
      A, t, X, small,
      pg: (sec, ...el) => ({ el: React.createElement(React.Fragment, null, ...el), sec }),
      h1: (en, ar) => html`<${K.H1}>${t(en, ar)}</${K.H1}>`, h2: (en, ar) => html`<${K.H2}>${t(en, ar)}</${K.H2}>`,
      p: (en, ar) => html`<${K.P}>${X(en, ar)}</${K.P}>`, def: (en, ar) => html`<${K.Def}>${X(en, ar)}</${K.Def}>`,
      hand: (en, ar, red) => html`<${K.Hand} red=${red}>${t(en, ar)}</${K.Hand}>`, grow: () => html`<${K.Grow} />`, gap: h => html`<${K.Gap} h=${h} />`,
      brain: (en, ar) => box('brain', en, ar), watch: (en, ar) => box('watch', en, ar), relax: (en, ar) => box('relax', en, ar), pencil: (title, en, ar) => box('pencil', en, ar, title),
      say: (who, en, ar, flip) => html`<${K.Talk} who=${who} flip=${!!flip}>${X(en, ar)}</${K.Talk}>`,
      ol: (en, ar) => html`<${OL} items=${A && ar ? ar : en} ltr=${!ar} />`, ul: (en, ar) => html`<${K.UL} items=${A ? ar : en} />`,
      tb: (cols, rows, o = {}) => html`<div className="hf-se5-tb hf-in" dir=${o.ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${!o.nohead && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(Array.isArray(c) ? t(c[0], c[1]) : c)}</span>`))}</div>`,
      two: (a, b) => html`<div className="hf-se5-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${X(a[1], a[2])}</p></div><div><b className="t">${T(b[0])}</b><p>${X(b[1], b[2])}</p></div></div>`,
      fig: (name, en, ar) => html`<${K.Fig} name=${name} head=${t(en, ar)} />`, pre: lines => html`<pre className="hf-se5-pre hf-in" dir="ltr">${lines.join('\n')}</pre>`,
      mq: (id, re) => html`<${Box} kind="exam">${ask(id, re, true)}</${Box}>`, pq: (id, re) => html`<${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${ask(id, re, false)}</${Box}>`,
      // a written exam question: papers, the question, then a model answer to compare with (English, as in the exam)
      wq: (id, src, q, ans, hintAr) => html`<${Box} kind="exam"><div className="hf-mcq"><p className="src" dir="ltr">${src}</p><p className="q" dir="ltr">${T(q)}</p></div>
        <${Reveal} id=${id} label=${t('I wrote mine. Show a model answer', 'كتبت إجابتي. ورّيني إجابة نموذجية')}><${OL} items=${ans} ltr=${true} />${A && hintAr ? html`<${K.Gap} h=${5} />` : null}${A && hintAr ? html`<${K.P} small=${true}>${T(hintAr)}</${K.P}>` : null}</${Reveal}></${Box}>`,
      check: (id, q, en, ar) => html`<div><p className="hf-p small" dir="ltr"><b>${q}</b></p><${Reveal} id=${id}>${small(en, ar)}</${Reveal}></div>`,
      D: s => '<bdi dir="ltr">' + s + '</bdi>'
    };
  }


  // the drawings come with the visuals (figs-5.js): wait for them, and ask for them when no visual has been opened yet
  function Kit({ draw }) { const kit = H.K.useKit(), [, tick] = useState(0);
    useEffect(() => { if (window.SE5) return; const id = setInterval(() => { if (window.SE5) { clearInterval(id); tick(1); } }, 120); return () => clearInterval(id); }, []);
    return html`<div className="hf-se5-kit hf-in">${window.SE5 ? draw(window.SE5) : html`<div style=${{ display: 'none' }}><${kit.FigBlock} name="se-5-office" nosave=${true} /></div>`}</div>`; }

  // draw the exam figure yourself: tap two boxes to join them, tap them again to take the line away
  function WireIn({ S, id, P }) {
    const ar = useAr(), [mine, setMine] = H.K.useSlot(id, []), [sel, setSel] = useState(null);
    const all = P.links.map(l => S.key(l[0], l[1])), on = all.map((k, j) => mine.includes(k) ? j : -1).filter(j => j >= 0), wrong = mine.filter(k => !all.includes(k));
    const tap = a => { if (sel == null) { setSel(a); return; } if (sel !== a) { const k = S.key(sel, a); setMine(mine.includes(k) ? mine.filter(x => x !== k) : mine.concat(k)); } setSel(null); };
    const done = on.length === all.length && !wrong.length;
    const msg = done ? (ar ? 'كاملة! كده ترسمها في الورقة من غير ما تبص.' : 'Complete! Now draw it on paper without looking.') : wrong.length ? (ar ? 'الخط الأحمر المتقطع مش موجود في رسمة السلايد. دوس على نفس الاتنين تاني عشان يتشال.' : 'The red dashed line is not in the slide. Tap the same two boxes again to remove it.') : sel != null ? (ar ? 'اخترت <bdi dir="ltr">' + S.nm(P, sel) + '</bdi>. دوس على المربع اللي يتوصل بيه.' : 'You picked ' + S.nm(P, sel) + '. Tap the box to join it to.') : (ar ? 'دوس على شكلين ورا بعض عشان توصلهم.' : 'Tap two shapes, one after the other, to join them.');
    return html`<div><${S.Net} P=${P} on=${on} mark=${sel != null ? { [sel]: 'on' } : {}} wrong=${wrong.map(k => [k[0], k[1]])} tap=${tap} />
      <p className="hf-se5-fb">${H.K.T(msg)}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => { setSel(null); setMine(all.slice()); }}>${ar ? 'ورّيني' : 'Show me'}</button><button className="hf-btn" onClick=${() => { setSel(null); setMine([]); }}>${ar ? 'امسح' : 'Clear'}</button><span className="hf-score"><bdi dir="ltr">${on.length} / ${all.length}</bdi></span></div></div>`;
  }
  const Wire = ({ id, which }) => html`<${Kit} draw=${S => html`<${WireIn} S=${S} id=${id} P=${S[which]} />`} />`;

  H.chapters.se[5] = {
    title: 'Requirements Definition and Software Specification', kicker: 'Chapter 5', run: 'requirements and specification',
    ar: { title: 'تعريف الـ requirements والـ software specification', kicker: 'الفصل 5', run: 'الـ requirements والـ specification' },
    pages(K, kit) {
      const { A, t, X, small, pg, h1, h2, p, def, hand, grow, gap, brain, watch, relax, pencil, say, ol, ul, tb, two, fig, pre, mq, pq, wq, check, D } = tools(K, kit, 5);
      const { Gap, H1, Sort, Match, Dumb, Bullets, Fireside, Chat, Interview, Go, P, Reveal } = K;
      return [
        pg(t('Before we start', 'قبل ما نبدأ'),
          h2('Same topic, older slides', 'نفس الموضوع بس سلايدز أقدم'),
          small('Lecture 4 taught the SRS from the <b>newest</b> slides. This chapter is from the <b>older slides</b> (Chapters 3 and 4). The finals from 2021/2022 to 2024/2025 asked it: definitions, true or false, and essays.', 'محاضرة 4 شرحت الـ SRS من السلايدز <b>الجديدة</b>. الفصل ده من <b>السلايدز القديمة</b> (Chapter 3 و Chapter 4). وامتحانات <bdi dir="ltr">2021/2022</bdi> لحد <bdi dir="ltr">2024/2025</bdi> جابت منه: تعريفات وصح وغلط ومقالي.'),
          small('<b>The road:</b>', '<b>خريطة الفصل:</b>'),
          ol(['Requirement or goal?', 'The requirements document: nine parts', 'The system model and two exam drawings', 'Writing requirements: natural or structured language', 'Database and non-functional requirements', 'Software specification: formal, interface, operational, data types'], ['الفرق بين requirement و goal', 'الـ requirements document بتسع أجزاء', 'الـ system model ورسمتين بتوع الامتحان', 'كتابة الـ requirements بلغة عادية أو structured', 'الـ database والـ non-functional requirements', 'الـ software specification بأنواعها']),
          grow(), hand('"Ours" = our example. ‡ = the slide differs or does not say it.', 'كلمة "من عندنا" يعني مثال بتاعنا، وعلامة ‡ يعني السلايد مختلف أو مقالش كده.')),

        pg(t('Requirements analysis and definition', 'الـ requirements analysis and definition'),
          html`<div className="hf-open hf-in"><div className="hf-chap"><span className="n">5</span><span className="t">${A ? html`الفصل الخامس<br/>إيه المطلوب بالظبط؟` : html`Chapter five<br/>What exactly do you want?`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Say What You Want', 'قول إنت عايز إيه')}</${H1}></div>`,
          say('cust', 'I want a fast program. And friendly!', 'عايز برنامج سريع. ويكون friendly!'),
          say('dev', 'Fast like what? One second? Ten?', 'سريع قد إيه؟ ثانية؟ عشرة؟', true),
          say('cust', 'You know... fast.', 'يعني... سريع كده.'),
          p('This chapter ends that conversation. First we find out <b>what</b> the user needs, then we write it so precisely that it can be <b>tested</b>.', 'الفصل ده بينهي الحوار ده. الأول نعرف المستخدم محتاج <b>إيه</b>، وبعدها نكتبه بدقة لدرجة إنه <b>يتختبر</b>.')),

        pg(null,
          h1('The first phase', 'أول مرحلة'),
          def('<b>Requirements analysis and definition:</b> the process of establishing <b>what services the system should provide</b> and the <b>constraints under which it must operate</b>.', 'الـ <b>requirements analysis and definition</b>: عملية تحديد <b>الخدمات اللي النظام هيقدمها</b> و<b>القيود اللي هيشتغل تحتها</b>.'),
          small('<b>In the first phase of any distinct software life cycles:</b>', '<b>في أول مرحلة من أي software life cycle:</b>'),
          two(['The user', 'defines his <b>requirements, goals and constraints</b>', 'بيحدد <b>الـ requirements والـ goals والـ constraints</b> بتوعه'], ['The software staff', 'must <b>fully understand all</b> the user\'s definitions and terminologies', 'لازم <b>يفهموا كل</b> تعريفات ومصطلحات المستخدم بالكامل']),
          grow(), hand('Three things from the user. ALL of it understood by the staff.', 'تلات حاجات من المستخدم، والفريق يفهمهم كلهم.')),

        pg(null, mq('q-first', /first phase of any distinct/)),
        pg(null, mq('q-proc', /^The process of establishing/)),

        pg(null,
          h2('How? Repetitive sessions', 'إزاي؟ جلسات متكررة'),
          ul(['Hold the sessions <b>at the user\'s site</b> (recommended).', '<b>Exclusive meetings for the software staff</b> come before and after the user\'s sessions.', 'The software engineers, under the supervision of the <b>system analyst</b>, must <b>differentiate between the user\'s goals and requirements</b>.'], ['الأفضل الجلسات تبقى <b>في مكان المستخدم</b>.', 'قبل وبعد كل جلسة فيه <b>اجتماع لفريق الـ software لوحده</b>.', 'الـ software engineers، تحت إشراف الـ <b>system analyst</b>، لازم <b>يفرقوا بين الـ goals والـ requirements</b>.']),
          mq('q-staff', /staff must fully understand/)),

        pg(null,
          h1('Requirement or goal?', 'ده requirement ولا goal؟'),
          def('<b>A requirement</b> is something that can be <b>tested</b>.', 'الـ <b>requirement</b> حاجة ينفع <b>تتختبر (tested)</b>.'),
          def('<b>A goal</b> is a <b>more general characteristic</b> which the system should exhibit. Slide example: "the system should be user friendly".', 'الـ <b>goal</b> <b>صفة عامة</b> المفروض تبان في النظام. مثال السلايد إن النظام يبقى user friendly.'),
          two(['Goal', '"The program should be fast."', 'البرنامج يبقى سريع.'], ['Requirement ‡', '"A search shall show its result <b>within 2 seconds</b>."', 'نتيجة البحث تظهر <b>في خلال ثانيتين</b>.']),
          grow(), hand('To turn a goal into a requirement, make it testable.', 'عشان تحول الـ goal لـ requirement خليه يتختبر.')),

        pg(null, fig('se-5-testable', 'Try to test each sentence', 'جرّب تختبر كل جملة')),
        pg(null, mq('q-req', /^A requirement is something/),
          check('w-req', 'Revision sheet: What is requirements analysis? Differentiate between a requirement and a goal.', '<b>Analysis:</b> establishing what services the system should provide and the constraints under which it must operate. <b>Requirement:</b> can be tested (within 2 seconds). <b>Goal:</b> a more general characteristic (user friendly).', 'اكتب تعريف الـ analysis بالحرف: <b>الخدمات والقيود</b>. وبعده الـ <b>requirement</b> بيتختبر (في خلال ثانيتين)، والـ <b>goal</b> صفة عامة (user friendly).')),

        pg(t('The requirements document', 'الـ requirements document'),
          h1('One document, nine parts', 'وثيقة واحدة بتسع أجزاء'),
          def('<b>Software requirements document:</b> a <b>set of precisely stated properties or constraints, which a software system must satisfy</b>.', 'الـ <b>software requirements document</b>: <b>مجموعة خصائص أو قيود مكتوبة بدقة، والنظام لازم يحققها</b>.'),
          tb('112px 1fr', [['1. Introduction', ['the <b>need</b> for the system, its context, its functions briefly, a <b>rationale</b>', '<b>ليه محتاجين</b> النظام، والسياق، والوظايف باختصار، والمبرر']], ['2. Hardware', ['special hardware and its interfaces; off-the-shelf: <b>minimal and optimal configurations</b>', 'الـ hardware الخاص والـ interfaces بتاعته. ولو جاهز: <b>أقل وأفضل configuration</b>']], ['3. Conceptual model', ['a <b>very high-level system view</b>: major services and their relationship', '<b>نظرة عامة جدًا</b>: الخدمات الأساسية وعلاقتها ببعض']], ['4. Functional requirements', ['the <b>services</b> provided for the user', '<b>الخدمات</b> اللي بتتقدم للمستخدم']]], { nohead: true })),

        pg(null,
          h2('Parts five to nine', 'من الجزء الخامس للتاسع'),
          tb('112px 1fr', [['5. Database requirements', ['the <b>logical organization</b> of the data and its inter-relationships', '<b>التنظيم المنطقي</b> للبيانات وعلاقاتها ببعض']], ['6. Non-functional requirements', ['the <b>constraints</b> under which the software must operate, related to the functional requirements', '<b>القيود</b> اللي الـ software بيشتغل تحتها، ومرتبطة بالـ functional requirements']], ['7. Maintenance information', ['the <b>fundamental assumptions</b> and the <b>anticipated changes</b> (hardware evolution, changing user needs)', '<b>الافتراضات الأساسية</b> و<b>التغييرات المتوقعة</b> (تطور الـ hardware واحتياجات المستخدم)']], ['8. Glossary', ['definitions of the <b>technical terms</b>', 'تعريف <b>المصطلحات التقنية</b>']], ['9. Index', ['one or more indexes to find things', 'فهرس أو أكتر عشان توصل للحاجة']]], { nohead: true }),
          grow(), hand('Our order aid ‡: 1-3 what it is, 4-6 what it must do and hold, 7-9 help for later.', 'للترتيب ‡: أول تلاتة تعريف بالنظام، وتاني تلاتة الـ requirements نفسها، وآخر تلاتة مساعدة لبعدين.')),

        pg(null,
          h2('How to write some of them', 'تفاصيل في كتابتها'),
          ul(['<b>Conceptual model:</b> best expressed <b>graphically</b>, for example <b>data-flow diagrams</b>.', '<b>Functional requirements:</b> natural language, a semi-formal language, a formal language, <b>or a mixture</b>.', '<b>Maintenance information:</b> specify explicitly what is <b>particularly subject to change</b>, whenever possible.', '<b>Glossary:</b> principally for the <b>non-technical user</b>, useful for development staff too. <b>No assumptions</b> about the experience of the reader.', '<b>Index:</b> alphabetic, per chapter, of functions. Best with <b>automatic aid</b>: easy to re-index after changes.'],
            ['الـ <b>conceptual model</b>: أحسن حاجة <b>الرسم</b>، زي الـ <b>data-flow diagrams</b>.', 'الـ <b>functional requirements</b>: لغة عادية أو semi-formal أو formal <b>أو خليط</b>.', 'الـ <b>maintenance information</b>: نكتب بوضوح <b>اللي غالبًا هيتغير</b> كل ما ينفع.', 'الـ <b>glossary</b>: أساسًا <b>للمستخدم غير التقني</b> وبيفيد المطورين. و<b>منفترضش أي خبرة</b> عند القارئ.', 'الـ <b>index</b>: أبجدي، ولكل chapter، وللـ functions. والأحسن <b>أوتوماتيك</b> عشان يتحدث بسهولة.'])),

        pg(null,
          h2('Where do I write this?', 'أكتب دي فين؟'),
          html`<${Game} id="g-doc" choices=${['Introduction', 'Hardware', 'Database requirements', 'Maintenance information', 'Glossary']} ask=${['Our scenes. Which part of the document?', 'المواقف من عندنا. دي تتكتب في أنهي جزء؟']} scenes=${[
            { en: 'The users may move to mobile phones within two years.', ar: 'المستخدمين ممكن ينقلوا على الموبايل في خلال سنتين.', a: 3, w: 'an <b>anticipated change</b>.', wa: 'ده <b>تغيير متوقع</b>.' },
            { en: 'The program needs 4 GB of memory, and 8 GB is best.', ar: 'البرنامج محتاج 4 جيجا memory، والأفضل 8.', a: 1, w: 'the <b>minimal and optimal configurations</b>.', wa: 'دي <b>أقل وأفضل configuration</b>.' },
            { en: 'The office loses paper forms, so a new system is needed.', ar: 'المكتب بيضيّع الورق، فمحتاجين نظام جديد.', a: 0, w: 'the <b>need</b> for the system.', wa: 'ده <b>سبب الاحتياج</b> للنظام.' },
            { en: '"Session" means the time between login and logout.', ar: 'كلمة session معناها الوقت من الدخول للخروج.', a: 4, w: 'the definition of a <b>technical term</b>.', wa: 'ده تعريف <b>مصطلح تقني</b>.' },
            { en: 'Each student has many grades; each grade belongs to one course.', ar: 'كل طالب له درجات كتير، وكل درجة تبع مادة واحدة.', a: 2, w: 'the <b>logical organization</b> of the data.', wa: 'ده <b>التنظيم المنطقي</b> للبيانات.' }]} />`),

        pg(null, wq('w-doc', 'Revision sheet', 'What is the software requirements document? List and explain its parts.', ['<b>Introduction:</b> the need, the context, a rationale.', '<b>Hardware:</b> special hardware, or minimal and optimal configurations.', '<b>Conceptual model:</b> major services, relationships.', '<b>Functional requirements:</b> services for the user.', '<b>Database requirements:</b> logical organization.', '<b>Non-functional requirements:</b> the constraints.', '<b>Maintenance information:</b> assumptions, anticipated changes.', '<b>Glossary:</b> technical terms.', '<b>Index:</b> one or more.'], 'ابدأ بتعريف الـ document، وبعده التسعة بالترتيب.')),

        pg(t('The system model', 'الـ system model'),
          h1('A model on paper', 'موديل على الورق'),
          small('After an <b>initial analysis of the user\'s needs</b>, the <b>first stage in requirement definition</b> is to produce a <b>conceptual model</b> of the software system.', 'بعد <b>التحليل المبدئي لاحتياج المستخدم</b>، <b>أول مرحلة في الـ requirement definition</b> إننا نعمل <b>conceptual model</b> للنظام.'),
          two(['Trivial system', 'The model may exist <b>only in the mind</b> of the engineer.', 'الموديل ممكن يفضل <b>في دماغ المهندس بس</b>.'], ['Non-trivial system', 'It needs an <b>explicit, precisely defined system model</b> at an <b>early stage</b>.', 'محتاج <b>موديل مكتوب ومحدد بدقة</b> من <b>بدري</b>.']),
          small('<b>Why?</b> The system is inherently complex, and mental models tend to be <b>incomplete</b> and contain <b>ambiguities and conflicts</b>.', '<b>ليه؟</b> النظام معقد، والموديل اللي في الدماغ بيبقى <b>ناقص</b> وفيه <b>غموض وتعارض</b>.'),
          grow(), hand('‡ The slide prints "mental needs". It means mental models.', '‡ السلايد كاتبة mental needs والمقصود mental models.')),

        pg(null,
          h2('Salter: three elements', 'تلات عناصر عند Salter'),
          small('Salter used <b>finite state machines</b> for system modeling. A general system model is a function of <b>control, function and data</b>.', 'الباحث Salter استخدم الـ <b>finite state machines</b>. وشايف إن أي system model مكون من <b>control و function و data</b>.'),
          tb('82px 1fr 1fr', [[['Element', 'العنصر'], ['What it is', 'يعني إيه'], ['ATM withdrawal ‡', 'السحب من الـ ATM ‡']], ['Function', ['<b>information transforms</b> in the system', '<b>تحويلات المعلومات</b> في النظام'], ['check PIN, update balance', 'مراجعة الـ PIN وتحديث الرصيد']], ['Data', ['the <b>inputs and outputs</b> of functions', '<b>الـ inputs والـ outputs</b> بتاعة الـ functions'], ['card number, amount, new balance', 'رقم الكارت والمبلغ والرصيد الجديد']], ['Control', ['the mechanism that <b>activates functions in the desired sequence</b>', 'اللي <b>بيشغّل الـ functions بالترتيب المطلوب</b>'], ['PIN first, only then withdraw', 'الـ PIN الأول، وبعدها السحب']]]),
          grow(), hand('Functions work, data moves, control says "now you".', 'الـ functions بتشتغل، والـ data بتتحرك، والـ control بيقول الدور على مين.')),

        pg(null, fig('se-5-control', 'The same functions, two PINs', 'نفس الـ functions ومعانا PIN صح و PIN غلط')),

        pg(t('Fig. 9: the office system', 'الرسمة رقم 9: الـ office system'),
          h1('Exam drawing one: the office', 'أول رسمة في الامتحان: المكتب'),
          small('It provides <b>four services</b>. The user is an <b>ellipse</b>, the rest are <b>rectangles</b>.', 'بيقدم <b>أربع خدمات</b>. الـ User <b>شكل بيضاوي</b> والباقي <b>مستطيلات</b>.'),
          tb('1fr 1.5fr', [['From', 'Joined to'], ['User', 'Electronic Mail, Document Preparation, Information Retrieval, Spreadsheet'], ['Electronic Mail', 'Communication System, Database System'], ['Document Preparation', 'Information Retrieval'], ['Spreadsheet', 'Information Retrieval'], ['Communication System', 'Database System'], ['Information Retrieval', 'Database System']], { ltr: true }),
          grow(), small('The two shared systems at the bottom are <b>not services the user joins directly</b>.', 'النظامين المشتركين اللي تحت <b>الـ User مش متوصل بيهم مباشرة</b>.')),

        pg(null, fig('se-5-office', 'Draw it with me', 'ارسمها معايا')),
        pg(null, h2('Now you: join the boxes', 'دورك: وصّل المربعات'), html`<${Wire} id="wr-off" which="OFFICE" />`),

        pg(null, wq('w-off', 'Exam 2021/22 (5 marks)', 'Illustrate a Conceptual model of an office system.', ['<b>Conceptual model:</b> a very high-level system view, showing the major services provided by the software and their relationship with each other.', '<b>User</b> (ellipse) to: Electronic Mail, Document Preparation, Information Retrieval, Spreadsheet.', '<b>Electronic Mail</b> to: Communication System, Database System.', '<b>Document Preparation</b> and <b>Spreadsheet</b> to: Information Retrieval.', '<b>Communication System</b> and <b>Information Retrieval</b> to: Database System.'], 'اكتب التعريف في سطر وارسم. وعِد: 6 مستطيلات و 10 خطوط.')),

        pg(t('Fig. 10: the mail system', 'الرسمة رقم 10: الـ mail system'),
          h1('Exam drawing two: the mail', 'تاني رسمة في الامتحان: الميل'),
          small('<b>The next step</b> in conceptual modeling: take <b>each major user service</b> and make a model for it. Electronic mail has <b>six services</b>.', '<b>الخطوة اللي بعدها</b>: ناخد <b>كل خدمة أساسية</b> ونعملها موديل لوحدها. والـ electronic mail فيه <b>ست خدمات</b>.'),
          tb('1fr 1.5fr', [['From', 'Joined to'], ['User', 'Send, File, Read, Acknowledge, Forward Mail'], ['Send Mail', 'Communication System'], ['Acknowledge Mail', 'Send Mail'], ['Forward Mail', 'Send Mail'], ['File Mail', 'Document Database'], ['Read Mail', 'Document Database'], ['Delete Mail', 'Document Database']], { ltr: true }),
          small('<b>Why ‡:</b> acknowledging and forwarding end by <b>sending</b>; filing, reading, deleting work on <b>stored</b> mail.', '<b>ليه ‡؟</b> الـ acknowledge والـ forward آخرهم <b>إرسال</b>، والـ file والـ read والـ delete شغالين على ميل <b>متخزن</b>.')),

        pg(null, fig('se-5-mail', 'Draw it with me', 'ارسمها معايا')),
        pg(null, h2('Now you: join the boxes', 'دورك: وصّل المربعات'), html`<${Wire} id="wr-mail" which="MAIL" />`),

        pg(null, wq('w-mail', 'Exam 2022/23 (5 marks)', 'Illustrate a Conceptual model of an electronic mail system.', ['<b>Conceptual model:</b> a very high-level system view, showing the major services and their relationship. Best expressed graphically.', '<b>User</b> to: Send, File, Read, Acknowledge, Forward Mail.', '<b>Send Mail</b> to: Communication System.', '<b>Acknowledge</b> and <b>Forward Mail</b> to: Send Mail.', '<b>File, Read</b> and <b>Delete Mail</b> to: Document Database.'], 'خلي بالك إن Delete Mail مالوش خط من الـ User.'),
          watch('The slide writes "Document database" <b>twice</b>, only to keep the lines short. One box is also correct.', 'السلايد كاتبة Document database <b>مرتين</b> عشان الخطوط تبقى قصيرة. ومربع واحد صح برضه.')),

        pg(t('Functional requirements', 'الـ functional requirements'),
          h1('What the user expects', 'اللي المستخدم متوقعه'),
          def('<b>Functional system requirements:</b> those <b>system services which are expected by the user</b>. Usually most of the document.', 'الـ <b>functional requirements</b>: <b>الخدمات اللي المستخدم متوقعها من النظام</b>. وغالبًا أكبر جزء في الـ document.'),
          small('The user is generally <b>uninterested in how</b> they are implemented, so the engineer <b>avoids implementation concepts</b> here.', 'المستخدم غالبًا <b>مش مهتم معمولة إزاي</b>، فالمهندس <b>بيبعد عن تفاصيل الـ implementation</b> هنا.'),
          tb('112px 1fr', [['Natural language', ['the <b>most used</b>: most expressive, understood by users and developers', '<b>الأكتر استخدامًا</b>: معبرة والكل بيفهمها']], ['Structured language', ['has rules, so tools can check <b>consistency and completeness</b>', 'ليها قواعد، فالأدوات تراجع الـ <b>consistency والـ completeness</b>']], ['Formal specification', ['still a <b>research problem</b>, very limited use in industry (as the slides say)', 'لسه <b>موضوع بحث</b> واستخدامها قليل، زي ما السلايدز بتقول']]], { nohead: true }),
          watch('Some analysts call this part a "functional specification". The slides <b>avoid the term</b>.', 'بعض الـ analysts بيسموه functional specification. السلايدز <b>بتتجنب الاسم</b> لأنه بيتستخدم بمعنى تاني.')),

        pg(null,
          h2('Numbered paragraphs', 'فقرات مرقمة'),
          small('The natural language method: set out the requirements as <b>numbered paragraphs</b>. Two from the <b>Stoneman document</b>, in short:', 'طريقة اللغة العادية: نكتب الـ requirements <b>فقرات مرقمة</b>. ودول اتنين من <b>Stoneman document</b> باختصار:'),
          tb('64px 1fr', [['4.A.5', ['The database shall support the generation and control of <b>configuration objects</b>, and allow access to the objects in a version group by an <b>incomplete name</b>.', 'الـ database تدعم إنشاء والتحكم في الـ <b>configuration objects</b>، وتسمح بالوصول ليهم <b>باسم ناقص</b>.']], ['4.C.1', ['A <b>virtual interface</b> independent of any host machine shall be provided for APSE communication.', 'يبقى فيه <b>virtual interface</b> مش معتمدة على أي جهاز، للـ APSE communication.']]], { nohead: true }),
          small('<b>Two major problems:</b>', '<b>مشكلتين كبار:</b>'),
          ol(['Functional, non-functional requirements and goals are <b>not clearly distinguished</b>.', 'One paragraph may hold <b>several individual requirements</b>, so consistency and completeness are very hard to check.'], ['الـ functional والـ non-functional والـ goals <b>مش مفصولين بوضوح</b>.', 'الفقرة ممكن فيها <b>كذا requirement</b>، فمراجعة الـ consistency والـ completeness صعبة جدًا.']),
          grow(), hand('4.A.5 has at least two requirements ‡. Problem 2!', 'الفقرة 4.A.5 فيها على الأقل اتنين requirements ‡. دي المشكلة التانية!')),

        pg(null, fig('se-5-mixed', 'Take this paragraph apart', 'فك الفقرة دي')),

        pg(t('Structured languages', 'الـ structured languages'),
          h1('Four things wrong with plain paragraphs', 'أربع عيوب في الفقرات العادية'),
          ol(['They rely on the <b>shared linguistic experience</b> of writer and reader. Dangerous: language is ambiguous, and there is no standard computing terminology yet.', 'They are <b>unable to express the functional architecture</b> clearly and concisely.', 'They are <b>over-flexible</b>: related requirements are written in completely different ways, and the reader must partition them.', 'They <b>do not partition requirements effectively</b>: to know the effect of a change you examine <b>every</b> requirement.'],
            ['بتعتمد على <b>خبرة لغوية مشتركة</b> بين الكاتب والقارئ. وده خطر لأن اللغة غامضة ومفيش مصطلحات موحدة لسه.', '<b>مش بتقدر توصف الـ functional architecture</b> بوضوح واختصار.', '<b>مرنة زيادة</b>: الـ requirements المرتبطة بتتكتب بطرق مختلفة، والقارئ هو اللي يقسمها.', '<b>مش بتقسم الـ requirements كويس</b>: عشان تعرف تأثير تغيير لازم تراجع <b>كل</b> الـ requirements.']),
          grow(), small('Natural language is probably the only means for <b>high-level</b> requirements. <b>More detail</b> is best in a <b>more restricted and machine-processable notation</b>.', 'اللغة العادية غالبًا الطريقة الوحيدة للـ requirements <b>العامة</b>. و<b>التفاصيل</b> أحسن بـ <b>notation مقيدة والكمبيوتر يعالجها</b>.')),

        pg(null,
          h2('Three requirements languages', 'تلات لغات للـ requirements'),
          def('<b>Functional architecture:</b> a description of the <b>activities performed by the system</b> and the <b>interacting entities</b> within it. It formalizes the conceptual model, so the notation must be <b>unambiguous</b>.', 'الـ <b>functional architecture</b>: وصف <b>للأنشطة اللي النظام بيعملها</b> و<b>الـ entities اللي بتتعامل مع بعض</b> جواه. صياغة formal للـ conceptual model، فلازم تبقى <b>من غير غموض</b>.'),
          tb('74px 1.2fr 1fr', [[['Language', 'اللغة'], ['Originally designed for', 'أصلها معمولة لـ'], ['Report tool?', 'بتطلع reports؟']], ['RSL', D('time-critical real-time systems'), ['yes', 'أيوه']], ['PSL/PSA', D('information processing systems'), ['yes', 'أيوه']], ['SADT', D('management information systems'), ['no: it is <b>finished documentation</b>', 'لأ، دي <b>documentation جاهزة</b>']]]),
          small('Each is intended as general purpose, but was born for one type of application.', 'كل واحدة معمولة تكون عامة، بس أصلها لنوع تطبيقات واحد.'),
          grow(), hand('Our aid ‡: the R of RSL is for Real-time.', 'للحفظ ‡: حرف R في RSL يفكرك بـ Real-time.')),

        pg(null, pencil(t('Who was born for what?', 'مين معمولة لإيه؟'), 'Match the left side with the right side.', 'وصّل كل واحدة باللي يناسبها.'),
          html`<${Match} id="m-lang" left=${['RSL', 'PSL/PSA', 'SADT', 'Data-flow diagram', 'Finite state machine']} right=${['Management information systems', 'Conceptual model', 'Real-time systems', "Salter's system modeling", 'Information processing systems']} answer=${[2, 4, 0, 1, 3]} />`),

        pg(t('Database requirements', 'الـ database requirements'),
          h1('Describe the data', 'وصف البيانات'),
          small('Many large systems need a <b>large database</b>: they take information from it and add to it. It may <b>exist independently</b> or be <b>created for</b> the system. In either case we define its <b>logical form</b>.', 'أنظمة كبيرة كتير محتاجة <b>database كبيرة</b>، بتاخد منها وبتضيف فيها. ممكن <b>موجودة أصلًا</b> أو <b>معمولة مخصوص</b>. وفي الحالتين بنعرّف <b>شكلها المنطقي</b>.'),
          def('<b>Relational model:</b> the logical data structure is a <b>set of tables</b>, some with <b>common keys</b>, defined <b>without considering the physical database organization</b>.', 'الـ <b>relational model</b>: البيانات <b>مجموعة جداول</b>، وبعضها بينه <b>common keys</b>، <b>من غير ما نفكر في التخزين الفعلي</b>.'),
          pre(['DOCUMENT(D#, title,', '         creation_time, owner)   ‡']),
          small('<b>Weak point:</b> data independence is kept, but the model <b>implies how data is to be physically structured</b>: the owner is reached <b>via D#</b>, not in his own right. The designer finds it hard to ignore that.', '<b>نقطة الضعف</b>: الـ data independence موجودة، بس الموديل <b>بيلمّح لطريقة التخزين</b>: بنوصل للـ owner <b>عن طريق D#</b> بس. والمصمم صعب يتجاهل التلميح.')),

        pg(null,
          h2('Binary relations', 'الـ binary relations'),
          small('They relate <b>two items at a time</b> ‡. Used in <b>RSL</b> and in a number of database systems.', 'بتربط <b>حاجتين بس في المرة</b> ‡. بتستخدم في <b>RSL</b> وفي أنظمة database تانية.'),
          pre(['D# --- owner', 'D# --- creation_time', 'owner --- creation_time']),
          two(['Relational', 'More <b>intuitive</b>, easier to formulate and to read.', '<b>أوضح</b>، وأسهل في الكتابة والقراية.'], ['Binary', 'Less intuitive, more difficult to formulate, harder to read, but <b>more general</b>.', 'أصعب في الفهم والكتابة والقراية، بس <b>أعم</b>.']),
          say('mgr', '<b>Management</b> decides whether the generality compensates for the difficulties.', '<b>الإدارة</b> هي اللي تقرر إذا كانت الميزة دي تستاهل الصعوبة.'),
          grow(), hand('The three small pairs above are our example.', 'التلات أزواج اللي فوق مثال من عندنا.')),

        pg(t('Non-functional requirements', 'الـ non-functional requirements'),
          h1('Constraints on the service', 'قيود على الخدمة'),
          def('<b>Non-functional system requirement:</b> some <b>restriction or constraint placed on the system service</b>.', 'الـ <b>non-functional requirement</b>: <b>قيد أو شرط محطوط على خدمة النظام</b>.'),
          ul(['constraints on system <b>response times</b>', 'limitations on the <b>amount of store</b> occupied by the software', 'restrictions on the <b>representation of system data</b>'], ['قيود على <b>الـ response time</b>', 'حد أقصى <b>لمساحة التخزين</b>', 'قيود على <b>طريقة تمثيل البيانات</b>']),
          small('Both kinds may change, but these are <b>particularly affected by changes in hardware technology</b>:', 'النوعين ممكن يتغيروا، بس دول <b>بيتأثروا أكتر بتغير الـ hardware</b>:'),
          ol(['Development takes <b>several years</b>: the hardware at the end is likely <b>more powerful</b> than at the start.', 'The hardware evolves during the life of the software, so they are modified <b>while it is in use</b>.'], ['التطوير بياخد <b>سنين</b>: الـ hardware في الآخر غالبًا <b>أقوى</b> من الأول.', 'الـ hardware بيتطور طول عمر الـ software، فبتتعدل <b>والبرنامج شغال</b>.'])),

        pg(null, mq('q-nf', /^A non-functional system/)),

        pg(null, pencil(t('Three bins', 'تلات سلات'), 'F = functional (a service), N = non-functional (a constraint), G = goal. Our sentences.', 'اختار F للخدمة و N للقيد و G للـ goal. الجمل من عندنا.'),
          html`<${Sort} id="s-fng" bins=${[['F', 'Functional'], ['N', 'Non-functional'], ['G', 'Goal']]} items=${[[t('A student can print the timetable', 'الطالب يقدر يطبع الجدول'), 0], [t('The timetable appears within 3 seconds', 'الجدول يظهر في خلال 3 ثواني'), 1], [t('The program uses at most 200 MB', 'البرنامج ياخد 200 ميجا بالكتير'), 1], [t('The system is pleasant to use', 'النظام مريح في الاستخدام'), 2], [t('The librarian searches by title', 'أمين المكتبة يبحث بالعنوان'), 0], [t('Dates are stored as YYYY-MM-DD', 'التواريخ تتخزن بشكل YYYY-MM-DD'), 1]]} />`),

        pg(t('Software specification', 'الـ software specification'),
          h1('Two documents, two readers', 'وثيقتين وقارئين'),
          tb('74px 1fr 1fr', [['', 'Requirement definition', 'Software specification'], [['For', 'لمين'], ['the <b>user</b>', '<b>المستخدم</b>'], ['the software <b>designer</b>', 'الـ <b>designer</b>']], [['Contains', 'فيها إيه'], ['the <b>services</b> the software must provide', '<b>الخدمات</b> اللي الـ software يقدمها'], ['<b>abstract definitions of software components</b>, <b>not</b> user services', '<b>تعريفات abstract للـ components</b>، <b>مش</b> user services']], [['Language', 'اللغة'], ['terms understandable to the user', 'كلام المستخدم يفهمه'], ['precise, <b>high-level</b> abstract way', 'دقيقة وبشكل <b>high-level</b> abstract']], [['Position', 'مكانها'], ['before design', 'قبل الـ design'], ['the <b>first stage of the design process</b>', '<b>أول مرحلة في الـ design</b>']]]),
          def('Software specification is <b>part of this design process, where the design is expressed in a high-level abstract way</b>.', 'الـ software specification <b>جزء من الـ design، وفيه التصميم بيتكتب بشكل high-level abstract</b>.'),
          grow(), hand('Two traps: "low-level", and a missing "not".', 'فخين في الامتحان: كلمة low-level، وكلمة not اللي بتتشال.')),

        pg(null,
          h2('Three stages of design', 'تلات مراحل للـ design'),
          small('For <b>large systems</b> (a small one may go directly to detailed design):', 'في <b>الأنظمة الكبيرة</b> (والصغير ممكن يدخل على الـ detailed design على طول):'),
          ol(['<b>Associate abstract software components with the services</b>, and construct <b>precise specifications</b> for them.', 'Construct a <b>high-level design</b>: how the components are <b>related to each other</b>.', 'A <b>detailed design for each abstract component</b>, in simpler abstractions, readily translated to <b>executable code</b>.'], ['نربط <b>الخدمات بـ abstract components</b> ونكتب ليهم <b>specification دقيقة</b>.', 'نعمل <b>high-level design</b>: الـ components <b>مرتبطة ببعض</b> إزاي.', 'نعمل <b>detailed design لكل component</b> بحاجات أبسط سهل تتحول <b>لكود</b>.']),
          two(['Specification', '<b>WHAT</b> the software should do.', 'بتقول الـ software هيعمل <b>إيه</b>.'], ['Design', '<b>HOW</b> the function should be provided.', 'بيقول الوظيفة هتتعمل <b>إزاي</b>.']),
          small('They are so closely connected that it is <b>impossible to separate them</b>: a specification is an <b>abstract representation of a design</b>.', 'الاتنين مرتبطين لدرجة إن <b>مستحيل نفصلهم</b>: الـ specification <b>صورة abstract من الـ design</b>.')),

        pg(null, fig('se-5-stages', 'One service goes down the stages', 'خدمة واحدة نازلة على المراحل')),
        pg(null, mq('q-low', /^Software specification is part of/), mq('q-not2', /^The S.W specification is made up/)),
        pg(null, mq('q-not1', /^The software specification is made up/), hand('One word decides again. Who reads the specification?', 'كلمة واحدة بتفرق تاني. مين اللي بيقرا الـ specification؟')),

        pg(null,
          html`<${Fireside} sub=${t('Tonight: Requirement Definition and Software Specification', 'الليلة: الـ Requirement Definition والـ Software Specification')} />`,
          html`<${Chat} names=${['Requirement', 'Specification']} lines=${A ? [[0, 'أنا بكلم <b>المستخدم</b> بكلامه.'], [1, 'وأنا بكلم <b>الـ designer</b>، وبدقة.'], [0, 'عندي خدمات. وإنت؟'], [1, 'عندي <b>components</b>، ومفيش user services.'], [0, 'طب ما إحنا ممكن نبقى زي بعض!'], [1, 'بس لو كل component قصاد خدمة واحدة (<b>one-to-one</b>).'], [0, 'وفي العادي؟'], [1, 'الخدمة محتاجة <b>كذا component</b>، فإحنا مختلفين.']] : [[0, 'I speak to the <b>user</b>, in his terms.'], [1, 'I speak to the <b>designer</b>, precisely.'], [0, 'I hold services. You?'], [1, '<b>Components.</b> No user services here.'], [0, 'We may well be equivalent!'], [1, 'Only with a <b>one-to-one relationship</b> between components and services.'], [0, 'And in general?'], [1, 'A service needs <b>several components</b>, so we are quite distinct.']]} />`),

        pg(t('Formal specification', 'الـ formal specification'),
          h1('Written in mathematics', 'مكتوبة بالرياضة'),
          def('<b>Formal software specification</b> implies that the <b>specification is expressed in a notation which is mathematically sound</b>.', 'الـ <b>formal software specification</b>: الـ <b>specification مكتوبة بـ notation سليمة رياضيًا</b>.'),
          small('Both <b>syntax</b> and <b>semantics</b> are formally designed, so the meaning is found <b>by reference to the language definition</b>. Syntax is the easy half (a restricted notation such as BNF ‡); semantics is <b>much more difficult</b>. Three approaches:', 'الـ <b>syntax</b> والـ <b>semantics</b> متعرفين formal، فالمعنى نعرفه <b>من تعريف اللغة</b>. الـ syntax هو السهل (notation مقيدة زي BNF ‡)، والـ semantics <b>أصعب بكتير</b>. وليه تلات طرق:'),
          tb('108px 1fr', [['Operational', ['the meaning is the <b>steps</b> an abstract machine takes ‡', 'المعنى هو <b>خطوات</b> ماكينة تخيلية ‡']], ['Denotational', ['the meaning is a <b>mathematical function</b> ‡', 'المعنى <b>دالة رياضية</b> ‡']], ['Axiomatic', ['the meaning is <b>logical rules</b>: what is true before and after ‡', 'المعنى <b>قواعد منطقية</b> قبل وبعد التنفيذ ‡']]], { nohead: true }),
          grow(), hand('‡ The slide prints "denotations" for denotational.', '‡ السلايد كاتبة denotations والمقصود denotational.')),

        pg(null, mq('q-form', /^Formal software specification implies/)),

        pg(null,
          h2('Three advantages, one problem', 'تلات مميزات ومشكلة'),
          ol(['Given a formal specification and a definition of the programming language semantics, it may be possible to <b>prove that a program meets its specification</b>.', 'They can be <b>studied mathematically</b>: for example, the <b>equivalence of specifications</b>.', 'They are <b>processable by computers</b>: tools may assist designers in <b>development, understanding and debugging</b>.'], ['لو معانا الـ formal specification وتعريف semantics لغة البرمجة، ممكن <b>نثبت إن البرنامج مطابق للـ specification</b>.', 'نقدر <b>ندرسها رياضيًا</b>، زي سؤال <b>هل اتنين specifications متكافئين</b>.', '<b>الكمبيوتر يقدر يعالجها</b>، فالأدوات تساعد في <b>الكتابة والفهم والـ debugging</b>.']),
          watch('<b>The fundamental problem:</b> for <b>large systems</b> they are often <b>very difficult to construct and to understand</b>.', '<b>المشكلة الأساسية</b>: في <b>الأنظمة الكبيرة</b> <b>صعبة جدًا في الكتابة والفهم</b>.'),
          grow(), hand('Prove, study, process. ‡ The slide prints "prosecutable" for processable.', 'إثبات ودراسة ومعالجة. ‡ السلايد كاتبة prosecutable والمقصود processable.')),

        pg(null, fig('se-5-formal', 'Each advantage doing its work', 'كل ميزة وهي بتشتغل')),

        pg(null, wq('w-form', 'Exam 2021/22 (5 marks)', 'What are the advantages of using formal specifications of software components?', ['Given a formal specification and a definition of the programming language semantics, it may be possible to <b>prove that a program meets its specification</b>.', 'Formal specifications can be <b>studied mathematically</b>, so questions concerning, for example, the <b>equivalence of specifications</b> can be answered.', 'Formal specifications are <b>processable by computers</b>: tools may assist designers in the <b>development, understanding and debugging</b> of specifications.'], 'زوّد في الأول تعريف الـ formal specification في سطر.')),

        pg(t('Interface and operational', 'الـ interface والـ operational'),
          h1('Conditions, or the way itself?', 'شروط ولا الطريقة نفسها؟'),
          def('<b>Interface specification</b> involves specifying <b>input and output constraints, which define the function of the software component</b>.', 'الـ <b>interface specification</b>: نحدد <b>قيود الـ input والـ output اللي بتعرّف وظيفة الـ component</b>.'),
          small('Also called <b>input/output specification</b>, and sometimes <b>pre/post-condition specification</b>.', 'اسمها كمان <b>input/output specification</b>، وأحيانًا <b>pre/post-condition specification</b>.'),
          def('<b>Operational specification</b> defines the <b>input/output transformation explicitly</b>. In an interface specification it is <b>not described</b>.', 'الـ <b>operational specification</b>: بتكتب <b>تحويل الـ input لـ output بوضوح</b>. والـ interface <b>مش بتوصف التحويل ده</b>.'),
          pre(['INTERFACE ‡', '  pre:  n >= 0', '  post: r = product of 1..n', '        (r = 1 if n = 0)', 'OPERATIONAL ‡', '  fact(n) = if n = 0 then 1', '            else n * fact(n - 1)'])),

        pg(null, fig('se-5-prepost', 'Factorial, specified twice', 'الـ factorial بطريقتين')),
        pg(null, mq('q-int', /^Interface specification involves specifying$/)),
        pg(null, mq('q-int2', /^Interface specification involves specifying input/),
          check('w-int', 'Revision sheet: What is an interface specification? How does it differ from an operational specification?', 'It specifies <b>input and output constraints, which define the function of the software component</b> (also input/output or pre/post-condition specification). An <b>operational</b> specification defines the input/output transformation <b>explicitly</b>; an interface specification does not describe it.', 'هي <b>قيود الـ input والـ output</b> اللي بتعرّف وظيفة الـ component، واسمها كمان input/output أو pre/post-condition. والفرق إن الـ <b>operational</b> بتكتب التحويل بوضوح، والـ interface مش بتوصفه.')),

        pg(null,
          h2('Is it a programming language?', 'دي لغة برمجة؟'),
          small('Its <b>main role</b> is to define <b>what the program should do</b>, not to carry it out. It is <b>designed for clarity of expression</b> ‡, with <b>no account</b> of implementation considerations.', '<b>دورها الأساسي</b> تحدد <b>البرنامج المفروض يعمل إيه</b>، مش إنها تنفذ. متصممة <b>للوضوح</b> ‡، و<b>مش بنفكر في الـ implementation</b>.'),
          def('<b>Applicative language</b> ‡: a language with <b>recursive function control mechanisms only, and conditional expressions</b>. Often <b>shorter and more readily understood</b> than Pascal.', 'الـ <b>applicative language</b> ‡: لغة فيها <b>recursion و conditional expressions بس</b>. وغالبًا <b>أقصر وأسهل في الفهم</b> من Pascal.'),
          html`<${Dumb} qa=${A ? [['ينفع specification تتنفذ؟', 'أيوه ممكن، وده مفيد في الـ <b>testing والـ prototyping</b>. بس محتاجة <b>run-time system تقيل</b> وممكن <b>أبطأ كذا مرة</b>.'], ['وفي المستقبل؟', 'ممكن تبقى لغات البرمجة بكرة، لو الـ hardware ساعد.']] : [['Can a specification be executed?', 'It may, which helps <b>testing and prototyping</b>. But <b>very heavy demands on a run-time system</b>, and maybe <b>several times slower</b>.'], ['And in the future?', 'They may be tomorrow\'s programming languages, if hardware can support them.']]} />`,
          grow(), hand('‡ Slide: "redesign" (be designed), "appreciative" (applicative).', '‡ المقصود be designed مش redesign، و applicative مش appreciative.')),

        pg(t('Data abstractions', 'الـ data abstractions'),
          h1('Know a type by its behavior', 'اعرف الـ type من سلوكه'),
          def('For specifications to be <b>complete</b>, it is important to define the <b>meaning of the data type by specifying the behavior of the type operations</b>.', 'عشان الـ specification تبقى <b>كاملة</b> لازم نعرّف <b>معنى الـ data type عن طريق سلوك العمليات بتاعته</b>.'),
          def('<b>Abstract data type:</b> a data type represented as a <b>set of operations and values</b>.', 'الـ <b>abstract data type</b>: نوع بيانات متمثل في <b>مجموعة operations و values</b>.'),
          small('<b>Benefits:</b> <b>structured specifications</b> can be constructed, and the implementation methodology results in <b>readily maintainable software</b>.', '<b>الفايدة</b>: نعمل <b>structured specifications</b>، ونوصل لـ <b>software سهل الـ maintenance</b>.'),
          two(['Abstract model', 'Describe the operations on a model. A stack ‡ = a sequence: push adds at the end, pop removes the last, top returns the last.', 'نوصف العمليات على موديل. الـ stack ‡ كأنه sequence: الـ push يضيف في الآخر، والـ pop يشيل الأخير، والـ top يرجعه.'], ['Algebraic', 'Describe the operations by <b>equations between them</b>. Next page.', 'نوصف العمليات <b>بمعادلات بينها</b>. الصفحة الجاية.'])),

        pg(null, mq('q-adt', /^For specifications to be complete/), hand('Behavior first. Now see how the behavior is written.', 'السلوك الأول. تعالى نشوف بيتكتب إزاي.')),

        pg(null,
          h2('Algebraic specification: two parts', 'الـ algebraic specification: جزئين'),
          small('<b>(i) Interface part:</b> names the allowed operations and specifies the <b>types of their parameters</b>.', '<b>الجزء الأول الـ interface part</b>: أسامي العمليات المسموحة و<b>أنواع الـ parameters</b>.'),
          pre(['new:     -> Stack', 'push:    Stack, Item -> Stack', 'pop:     Stack -> Stack', 'top:     Stack -> Item', 'isEmpty: Stack -> Boolean']),
          small('<b>(ii) Axioms part:</b> defines the <b>behavior</b> of these operations.', '<b>الجزء التاني الـ axioms part</b>: بيحدد <b>سلوك</b> العمليات دي.'),
          pre(['isEmpty(new) = true', 'isEmpty(push(s, x)) = false', 'pop(push(s, x)) = s', 'top(push(s, x)) = x']),
          grow(), hand('The stack is our example ‡. No array, no pointer.', 'مثال الـ stack من عندنا ‡. من غير array ولا pointer.')),

        pg(null, fig('se-5-axioms', 'Only four rules, and the answer comes out', 'أربع قواعد بس والإجابة بتطلع')),

        pg(t('Exam corner', 'ركن الامتحان'),
          watch('Words the papers change: <b>high-level</b> becomes low-level, <b>not</b> user services loses "not", <b>all</b> becomes some.', 'كلمات الامتحان بيلعب فيها: <b>high-level</b> بتبقى low-level، وكلمة <b>not</b> بتتشال، و <b>all</b> بتبقى some.'),
          K.html`${[['y1', 'Which language needs no report generator?', '<b>SADT</b>: its definition acts as finished documentation.', 'هي <b>SADT</b>، لأن التعريف نفسه documentation جاهزة.'], ['y2', 'Which mail service has no line from the user?', '<b>Delete Mail</b>. It is joined only to the document database.', 'هي <b>Delete Mail</b>، متوصلة بالـ document database بس.'], ['y3', 'Name the three approaches to semantics.', 'Operational, denotational, axiomatic.', 'التلاتة هم operational و denotational و axiomatic.'], ['y4', 'When are specification and requirement definition equivalent?', 'With a <b>one-to-one relationship</b> between components and user services.', 'لما كل component يقابل خدمة واحدة (<b>one-to-one</b>).']].map(([id, q, e, a]) => html`<div key=${id}>${check(id, q, e, a)}</div>`)}`),

        pg(t('Bullet points', 'الخلاصة'), html`<${Bullets} items=${A ? ['الـ <b>requirement</b> بيتختبر، والـ <b>goal</b> صفة عامة.', 'المستخدم بيحدد <b>requirements و goals و constraints</b>.', 'الـ requirements document فيها <b>تسع أجزاء</b>.', 'الـ system model هو <b>control و function و data</b>.', 'رسمة المكتب <b>10 خطوط</b>، ورسمة الميل <b>11</b>.', 'الـ <b>functional</b> خدمة، والـ <b>non-functional</b> قيد على الخدمة.', 'الـ specification بشكل <b>high-level</b>، عن الـ components <b>مش</b> الـ user services، وبتقول <b>إيه</b> مش إزاي.', 'الـ formal <b>سليمة رياضيًا</b>: إثبات ودراسة ومعالجة.', 'الـ interface <b>قيود</b>، والـ operational <b>التحويل نفسه</b>، والـ algebraic <b>interface و axioms</b>.'] : ['A <b>requirement</b> can be tested; a <b>goal</b> is a general characteristic.', 'The user defines his <b>requirements, goals and constraints</b>.', 'The requirements document has <b>nine parts</b>.', 'System model = <b>control, function, data</b>.', 'The office drawing has <b>10 lines</b>, the mail drawing <b>11</b>.', '<b>Functional</b> = a service. <b>Non-functional</b> = a constraint on it.', 'Specification: <b>high-level</b>, components and <b>not</b> user services, <b>what</b> and not how.', 'Formal = <b>mathematically sound</b>: prove, study, process.', 'Interface = <b>constraints</b>; operational = <b>the transformation</b>; algebraic = <b>interface and axioms parts</b>.']} />`),

        pg(null, html`<div className="hf-end">
            <${H1}>${t('Tested. You pass.', 'اتختبرت ونجحت.')}</${H1}>
            <${P}>${t('"I understand it" is a goal. "I solve the quiz" is a requirement. Test it.', 'جملة "أنا فاهم" دي goal. وجملة "حليت الكويز" دي requirement. جرّب.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [5], t: Date.now() } }}>${t('Take the Lecture 5 quiz', 'حل كويز المحاضرة 5')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 5, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 5, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}></div>`)
      ].map((x, i, all) => i === all.length - 1 ? Object.assign(x, { center: true }) : x);
    }
  };
})();
