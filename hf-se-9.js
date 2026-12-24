// Head First chapter for Software Engineering Lecture 9 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Every fact comes from the lecture's notes (‡ = not written like this on the slides); analogies and scenes marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.se = H.chapters.se || {};
  const { html } = H.K; const { useState, useEffect } = React;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-se9')) {
    const s = document.createElement('style'); s.id = 'hf-css-se9';
    s.textContent = `
.hfb .hf-se9-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-se9-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-se9-tb > span.h{ font:800 13px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-se9-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-se9-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-se9-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-se9-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-se9-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-se9-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-se9-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-se9-two p{ line-height:1.55; }
.hfb .hf-se9-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:secn; }
.hfb .hf-se9-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.36; color:var(--ink); counter-increment:secn; }
.hfb .hf-se9-ol li::before{ content:counter(secn); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-se9-ol[dir="rtl"] li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-se9-ol[dir="rtl"] li::before{ left:auto; right:0; top:2px; }
.hfb .hf-se9-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:6px; background:var(--paper); }
.hfb .hf-se9-tabs{ display:flex; gap:4px; }
.hfb .hf-se9-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-se9-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-se9-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-se9-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-se9-scn{ margin:0; min-height:58px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-se9-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-se9-pick{ display:grid; gap:3px; }
.hfb .hf-se9-pick button{ font:600 13.5px/1.2 var(--body); min-height:30px; padding:3px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:left; }
.hfb .hf-se9-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-se9-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-se9-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:38px; } .hf-ar .hf-se9-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-se9-pre{ margin:0; font:600 13px/1.45 var(--mono); white-space:pre; color:var(--ink); background:var(--hf-grey); padding:7px 9px; border-radius:6px; overflow:hidden; text-align:left; direction:ltr; }
.hfb .hf-se9-dr svg{ display:block; margin:0 auto; } .hfb .hf-se9-dr{ --paper-2:var(--paper); }
.hfb .hf-se9-sy{ display:grid; grid-template-columns:92px 1fr; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; direction:ltr; } .hfb .hf-se9-sy > *{ border-top:1px solid var(--hf-grey2); min-width:0; } .hfb .hf-se9-sy > *:nth-child(-n+2){ border-top:0; }
.hfb .hf-se9-sy > div{ background:var(--paper); padding:3px 2px; display:grid; align-items:center; } .hfb .hf-se9-sy > p{ margin:0; padding:4px 8px; font-size:13.5px; line-height:1.3; color:var(--ink); align-self:center; } .hf-ar .hf-se9-sy > p{ direction:rtl; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; text-align:right; }
.hfb .hf-se9-mrow{ display:grid; grid-template-columns:78px repeat(5,minmax(0,1fr)); gap:4px; align-items:center; } .hfb .hf-se9-mrow b{ font:700 13px/1.1 var(--body); color:var(--ink); } .hfb .hf-se9-mrow button{ font:700 13px/1 var(--mono); min-height:32px; padding:0; min-width:0; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; } .hfb .hf-se9-mrow button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
`;
    document.head.appendChild(s);
  }

  // the drawings come with the visuals (figs-9.js, window.SE9): wait for them, and ask for them when no visual has been opened yet
  function Draw({ fn }) { const kit = H.K.useKit(), [, tick] = useState(0);
    useEffect(() => { if (window.SE9) return; const id = setInterval(() => { if (window.SE9) { clearInterval(id); tick(1); } }, 120); return () => clearInterval(id); }, []);
    return html`<div className="hf-se9-dr">${window.SE9 ? fn(window.SE9) : html`<div style=${{ display: 'none' }}><${kit.FigBlock} name="se-9-rel" nosave=${true} /></div>`}</div>`; }

  // read a pair of multiplicities: every sentence is made from the two chosen numbers
  const MU = ['1', '0..1', '0..*', '1..*', '1..5'], SAY = { '1': ['exactly one', 'واحد بالظبط'], '0..1': ['zero or one', 'صفر أو واحد'], '0..*': ['zero or more', 'صفر أو أكتر'], '1..*': ['one or more', 'واحد أو أكتر'], '1..5': ['from one to five', 'من واحد لخمسة'] };
  function MultLab() {
    const ar = useAr(), [v, setV] = H.K.useSlot('mult', [1, 3]), [l, r] = v, set = (e, j) => setV(e ? [l, j] : [j, r]);
    const row = (e, name) => html`<div className="hf-se9-mrow" dir="ltr"><b>${name}</b>${MU.map((m, j) => html`<button key=${m} aria-pressed=${String(v[e] === j)} aria-label=${name + ' ' + m} onClick=${() => set(e, j)}>${m}</button>`)}</div>`;
    const line = (one, m, many) => ar ? `كل <b>${one}</b> مربوط بـ <b>${SAY[m][1]}</b> من الـ ${many}.` : `One <b>${one}</b> is linked with <b>${SAY[m][0]}</b> ${many}.`;
    return html`<div className="hf-se9-game hf-in">
      <${Draw} fn=${S => html`<${S.Svg} h=${56} label="Two classes and their multiplicities"><rect x="3" y="12" width="86" height="34" className="sev9-bx" /><${S.Tx} x=${46} y=${29} t="Team" c="b" /><rect x="205" y="12" width="92" height="34" className="sev9-bx" /><${S.Tx} x=${251} y=${29} t="Employee" c="b" /><${S.Edge} p=${[[89, 29], [205, 29]]} /><${S.Tx} x=${95} y=${17} t=${MU[l]} e="start" c="n" /><${S.Tx} x=${200} y=${17} t=${MU[r]} e="end" c="n" /></${S.Svg}>`} />
      ${row(0, 'Team end')}${row(1, 'Employee end')}
      <p className="hf-se9-fb">${H.K.T(line('Team', MU[r], ar ? 'employees' : MU[r] === '1' || MU[r] === '0..1' ? 'employee' : 'employees'))}</p>
      <p className="hf-se9-fb">${H.K.T(line('Employee', MU[l], ar ? 'teams' : MU[l] === '1' || MU[l] === '0..1' ? 'team' : 'teams'))}</p></div>`;
  }

  // a short game: read a scene, pick the right name; every answer explains itself
  function Game({ id, choices, scenes, ask }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {});
    const s = scenes[k], p = pick[k], right = scenes.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-se9-game hf-in">
      <div className="hf-se9-tabs" dir="ltr" role="group" aria-label="Scenes">${scenes.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Scene ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-se9-scn">${H.K.T(ar ? s.ar : s.en)}</p>
      <div className="hf-se9-pick" dir="ltr">${choices.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-se9-fb">${H.K.T(p == null ? ask[ar ? 1 : 0] : ar ? (p === s.a ? 'صح! ' : 'مش ده. بص على الأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w)}</p>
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
    const OL = ({ items, ltr }) => html`<ol className="hf-se9-ol hf-in" dir=${A && !ltr ? 'rtl' : 'ltr'}>${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
    return {
      A, t, X, small,
      pg: (sec, ...el) => ({ el: React.createElement(React.Fragment, null, ...el), sec }),
      h1: (en, ar) => html`<${K.H1}>${t(en, ar)}</${K.H1}>`, h2: (en, ar) => html`<${K.H2}>${t(en, ar)}</${K.H2}>`,
      p: (en, ar) => html`<${K.P}>${X(en, ar)}</${K.P}>`, def: (en, ar) => html`<${K.Def}>${X(en, ar)}</${K.Def}>`,
      hand: (en, ar, red) => html`<${K.Hand} red=${red}>${t(en, ar)}</${K.Hand}>`, grow: () => html`<${K.Grow} />`, gap: h => html`<${K.Gap} h=${h} />`,
      brain: (en, ar) => box('brain', en, ar), watch: (en, ar) => box('watch', en, ar), relax: (en, ar) => box('relax', en, ar), pencil: (title, en, ar) => box('pencil', en, ar, title),
      say: (who, en, ar, flip) => html`<${K.Talk} who=${who} flip=${!!flip}>${X(en, ar)}</${K.Talk}>`,
      ol: (en, ar) => html`<${OL} items=${A && ar ? ar : en} ltr=${!ar} />`, ul: (en, ar) => html`<${K.UL} items=${A ? ar : en} />`,
      tb: (cols, rows, o = {}) => html`<div className="hf-se9-tb hf-in" dir=${o.ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${!o.nohead && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(Array.isArray(c) ? t(c[0], c[1]) : c)}</span>`))}</div>`,
      two: (a, b) => html`<div className="hf-se9-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${X(a[1], a[2])}</p></div><div><b className="t">${T(b[0])}</b><p>${X(b[1], b[2])}</p></div></div>`,
      fig: (name, en, ar) => html`<${K.Fig} name=${name} head=${t(en, ar)} />`, pre: lines => html`<pre className="hf-se9-pre hf-in" dir="ltr">${lines.join('\n')}</pre>`,
      mq: (id, re) => html`<${Box} kind="exam">${ask(id, re, true)}</${Box}>`, pq: (id, re) => html`<${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${ask(id, re, false)}</${Box}>`,
      mq2: (a, ra, b, rb) => html`<${Box} kind="exam">${ask(a, ra, true)}<${K.Gap} h=${10} />${ask(b, rb, true)}</${Box}>`,
      // a written exam question: papers, the question, then a model answer to compare with (English, as in the exam)
      wq: (id, src, q, ans, hintAr) => html`<${Box} kind="exam"><div className="hf-mcq"><p className="src" dir="ltr">${src}</p><p className="q" dir="ltr">${T(q)}</p></div>
        <${Reveal} id=${id} label=${t('I wrote mine. Show a model answer', 'كتبت إجابتي. ورّيني إجابة نموذجية')}><${OL} items=${ans} ltr=${true} />${A && hintAr ? html`<${K.Gap} h=${5} />` : null}${A && hintAr ? html`<${K.P} small=${true}>${T(hintAr)}</${K.P}>` : null}</${Reveal}></${Box}>`,
      check: (id, q, en, ar) => html`<div><p className="hf-p small" dir="ltr"><b>${q}</b></p><${Reveal} id=${id}>${small(en, ar)}</${Reveal}></div>`,
      dr: fn => html`<${Draw} fn=${fn} />`,
      // a symbol table: the drawing, then its name and meaning
      sy: rows => html`<div className="hf-se9-sy hf-in">${rows.map(([fn, en, ar], i) => html`<${React.Fragment} key=${i}><div><${Draw} fn=${S => html`<${S.Svg} w=${86} h=${36} max=${86}>${fn(S)}</${S.Svg}>`} /></div><p>${X(en, ar)}</p></${React.Fragment}>`)}</div>`,
      D: s => '<bdi dir="ltr">' + s + '</bdi>'
    };
  }

  const EL = (S, t, x = 43) => html`<${S.Oval} x=${x} y=${18} rx=${40} ry=${15} t=${t} />`;

  H.chapters.se[9] = {
    title: 'UML Diagrams', kicker: 'Chapter 9', run: 'uml diagrams',
    ar: { title: 'رسومات الـ UML', kicker: 'الفصل 9', run: 'رسومات الـ UML' },
    pages(K, kit) {
      const { A, t, small, pg, h1, h2, p, def, hand, grow, brain, watch, relax, pencil, say, ol, ul, tb, two, fig, pre, pq, wq, dr, sy, D } = tools(K, kit, 9);
      const { Gap, H1, Sort, Bullets, Dumb, Fireside, Chat, Go, P, Reveal } = K;
      return [
        pg(t('Before we start', 'قبل ما نبدأ'),
          h2('How this chapter works', 'الفصل ده ماشي إزاي'),
          small('You already know what the system must do and how it is designed. Now you <b>draw</b> it. This is the lab material of this term.', 'إنت عارف السيستم المفروض يعمل إيه وبيتصمم إزاي. دلوقتي هتعرف <b>ترسمه</b>. ودي مادة السكشن الترم ده.'),
          ol(['Use case diagram: <b>who</b> wants what', 'Activity diagram: the <b>steps</b>', 'Class diagram: the <b>parts</b> and their relationships', 'Sequence diagram: the <b>messages</b> in time', 'State machine: the <b>life</b> of one object', 'The other diagrams, in short'], ['الـ use case diagram: <b>مين</b> عايز إيه', 'الـ activity diagram: <b>الخطوات</b>', 'الـ class diagram: <b>الأجزاء</b> وعلاقاتها', 'الـ sequence diagram: <b>الرسايل</b> بترتيب الوقت', 'الـ state machine: <b>حياة</b> object واحد', 'باقي الرسومات باختصار']),
          relax('<b>No exam paper we have asks this lecture.</b> UML appears there only as a wrong option. It can come in the lab exam, so this chapter keeps to what the labs do.', '<b>مفيش أي امتحان عندنا سأل في المحاضرة دي</b>، والـ UML ظهر كاختيار غلط بس. لكنها ممكن تيجي في امتحان العملي، فالفصل ماشي على شغل السكاشن.'),
          grow(), hand('‡ = the slide differs or does not say it.', 'علامة ‡ يعني السلايد مختلف أو مقالش كده.')),

        pg(t('What UML is', 'يعني إيه UML'),
          html`<div className="hf-open hf-in"><div className="hf-chap"><span className="n">9</span><span className="t">${A ? html`الفصل التاسع<br/>الـ UML` : html`Chapter nine<br/>UML diagrams`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('One Drawing, Everybody Agrees', 'رسمة واحدة والكل فاهم')}</${H1}></div>`,
          say('mgr', 'I explained the ATM in four pages. The team built four different ATMs.', 'شرحت الـ ATM في أربع صفحات، والفريق عمل أربع ماكينات مختلفة.'),
          say('dev', 'Next time, draw it. With the <b>same symbols</b> for everybody.', 'المرة الجاية ارسمها، وبـ <b>نفس الرموز</b> للكل.', true),
          p('Those shared symbols are <b>UML</b>, the Unified Modeling Language.', 'الرموز المشتركة دي هي الـ <b>UML</b>.'),
          grow(), hand('Take a pencil. You learn this chapter with your hand.', 'هات قلم. الفصل ده بيتذاكر بالإيد.')),

        pg(null,
          h1('Four verbs', 'أربع أفعال'),
          def('<b>UML:</b> a <b>graphical language for visualizing, specifying, constructing, and documenting the artifacts of a software-intensive system</b>.', 'الـ <b>UML</b> <b>لغة رسم</b> بنستخدمها في أربع حاجات بالترتيب ده لأجزاء السيستم:<span class="ltr">visualizing, specifying, constructing, documenting</span>'),
          tb('100px 1fr', [['Visualizing', ['everyone speaks the same language: fewer errors in communication', 'كلنا بنتكلم نفس اللغة، فالغلط في التفاهم أقل']], ['Specifying', ['models that are <b>precise, unambiguous, complete</b>', 'الـ models <b>دقيقة وواضحة وكاملة</b>']], ['Constructing', ['connected to languages (Java, C++, Visual Basic) and database tables; forward and reverse engineering', 'متوصلة بلغات زي Java وبجداول الـ database، رايح وراجع (forward و reverse engineering)']], ['Documenting', ['architecture, requirements, tests, project planning, release management', 'توثيق الـ architecture والمتطلبات والاختبارات وخطة المشروع والإصدارات']]], { nohead: true }),
          grow(), hand('Learn the four in this order.', 'احفظ الأربعة بالترتيب ده.')),

        pg(null,
          h2('A language, not a method', 'لغة مش طريقة شغل'),
          small('<b>Goal of UML:</b> give users a <b>ready-to-use, expressive visual modeling language</b>, so they can develop and exchange meaningful models. It is a notation. It is <b>not a method or procedure</b>.', '<b>هدف الـ UML</b>: يديك <b>لغة رسم جاهزة ومعبرة</b> تعمل بيها models وتتبادلها مع غيرك. وهو رموز بس، <b>مش method ولا خطوات شغل</b>.'),
          small('It is an industry standard for object oriented design notation, supported by the <b>Object Management Group (OMG)</b>.', 'وهو standard للـ object oriented design، وبتدعمه منظمة <b>OMG</b>.'),
          def('<b>Model:</b> a <b>complete description of a system from a particular perspective</b>; a simplification of reality.', 'الـ <b>model</b>: <b>وصف كامل للسيستم من زاوية معينة</b>، يعني تبسيط للواقع.'),
          small('<b>Modeling achieves four aims:</b>', '<b>الـ modeling بيحقق أربع أهداف</b>:'),
          ol(['<b>Visualize</b> a system as you want it to be', '<b>Specify</b> its structure or behavior', 'Give a <b>template</b> that guides construction', '<b>Document</b> the decisions you have made'], ['<b>تتخيل</b> السيستم زي ما إنت عايزه', '<b>تحدد</b> الـ structure أو الـ behavior', 'يبقى معاك <b>template</b> تمشي عليه وإنت بتبني', '<b>توثق</b> القرارات اللي أخدتها'])),

        pg(null,
          h2('Four principles of modeling', 'أربع مبادئ للـ modeling'),
          ol(['The model you choose <b>influences how the problem is attacked</b>.', 'Every model may be expressed at <b>different levels of precision</b>.', 'The best models are <b>connected to reality</b>.', '<b>No single model</b> is sufficient.'], ['الـ model اللي تختاره <b>بيأثر على طريقة الحل</b>.', 'كل model ينفع يتعمل <b>بدرجات دقة مختلفة</b>.', 'أحسن model هو <b>المربوط بالواقع</b>.', '<b>مفيش model واحد</b> كفاية.']),
          html`<${Dumb} qa=${A ? [['طب أرسم كام diagram؟', 'على حسب. مفيش سيستم كبير بيتفهم من زاوية واحدة، فنفس الـ class ممكن يظهر في كذا class diagram، وفي state machine، وكـ instances في sequence.']] : [['How many diagrams do I draw?', 'It depends. No complex system can be understood from one perspective, so the same class may appear on several class diagrams, in a state machine, and as instances on a sequence diagram.']]} />`,
          small('<b>History:</b> the methods of Booch, Rumbaugh (OMT) and Jacobsen (OOSE) were joined.', '<b>التاريخ</b>: طرق Booch و <bdi dir="ltr">Rumbaugh (OMT)</bdi> و <bdi dir="ltr">Jacobsen (OOSE)</bdi> اتجمعوا في لغة واحدة.'),
          pre(['0.8   1995', '0.9   the "3 amigos"', '1.1   accepted by the OMG, 11/1997', '2.0   2005        2.2   2008'])),

        pg(t('The two groups', 'المجموعتين'),
          h1('Two groups of diagrams', 'مجموعتين رسومات'),
          two(['Structural', 'The elements of the specification, <b>irrespective of time</b>.', 'أجزاء السيستم <b>من غير زمن</b>.'], ['Behavioral', 'The behavioral features of a system or a business process.', '<b>سلوك</b> السيستم أو البيزنس.']),
          tb('88px 1fr', [['Structural', 'Class, component, deployment, object, composite structure, package (and profile in UML 2.2)'], ['Behavioral', 'Activity, state machine, use case, and the interaction diagrams'], ['Interaction', 'Sequence, communication, interaction overview, timing']], { nohead: true, ltr: true }),
          small('<b>Interaction</b> is a part of behavioral. It emphasizes how objects interact.', 'والـ <b>interaction</b> جزء من الـ behavioral، وبيركز على تعامل الـ objects مع بعض.'),
          small('<b>Count:</b> one deck draws <b>13</b> (6 + 7). UML 2.2 has <b>14</b>: it adds <b>profile</b>. The lab lists <b>ten</b>: use case, activity, class, communication, component, deployment, object, package, sequence, state.', '<b>العدد</b>: فيه سلايدز راسمة <b>13</b> (6 و 7)، والـ <bdi dir="ltr">UML 2.2</bdi> فيه <b>14</b> لأنه زوّد الـ <b>profile</b>. والسكشن عادد <b>عشرة</b>:<span class="ltr">use case, activity, class, communication, component, deployment, object, package, sequence, state</span>')),

        pg(null, fig('se-9-map', 'Tap every name once', 'دوس على كل اسم مرة')),

        pg(null,
          h2('Two models, five views', 'اتنين models وخمس views'),
          tb('80px 1fr', [['Use-case model', ['intended functions and environment; a <b>contract between the customer and the developers</b>. Use case, activity, sequence', 'وظايف السيستم وبيئته، و<b>عقد بين العميل والمبرمجين</b>. فيه use case و activity و sequence']], ['Design model', ['how use cases are realized by design elements. Class, component, communication, sequence, state machine', 'الـ use cases بتتنفذ إزاي. فيه class و component و communication و sequence و state machine']]], { nohead: true }),
          small('<b>Different people, different views:</b>', '<b>كل واحد ليه view</b>:'),
          tb('104px 1fr', [['Use-case', ['<b>end user</b>: functionality', 'للـ <b>end user</b>: الوظايف']], ['Logical', ['<b>analysts, designers</b>: structure', 'للـ <b>analysts والمصممين</b>: الـ structure']], ['Implementation', ['<b>programmers</b>: software management', 'لل<b>مبرمجين</b>: إدارة السوفتوير']], ['Process', ['<b>system integrators</b>: performance, scalability, throughput', 'للـ <b>integrators</b>: الأداء والـ scalability والـ throughput']], ['Deployment', ['<b>system engineering</b>: topology, delivery, installation, communication', 'للـ <b>system engineering</b>: التوزيع والتسليم والتركيب والاتصال']]], { nohead: true })),

        pg(t('Use case diagram', 'الـ use case diagram'),
          h1('Who wants what?', 'مين عايز إيه؟'),
          def('<b>Use case:</b> a set of <b>scenarios</b> describing an interaction between a user and a system. It gives something of <b>measurable value to an actor</b>.', 'الـ <b>use case</b>: مجموعة <b>scenarios</b> بتوصف تعامل المستخدم مع السيستم، وبتدي الـ actor <b>حاجة ليها قيمة</b>.'),
          def('<b>Actor:</b> a <b>person, organization, or external system</b> that plays a role in interactions with your system.', 'الـ <b>actor</b>: <b>شخص أو مؤسسة أو سيستم خارجي</b> ليه دور مع السيستم بتاعك.'),
          small('These are the <b>two main components</b>. The diagram shows the relationship among them, from an <b>external point of view</b>.', 'ودول <b>الجزئين الأساسيين</b>. والرسمة بتوضح علاقتهم ببعض <b>من بره السيستم</b>.'),
          brain('Must an actor be human?', 'لازم الـ actor يبقى بني آدم؟'),
          html`<${Reveal} id="r-act">${small('No. In course registration the <b>Course Catalog</b> (register for courses, select courses to teach) and the <b>Billing System</b> (close registration) are actors.', 'لأ. في تسجيل المواد الـ <b>Course Catalog</b> (مع التسجيل واختيار المواد) والـ <b>Billing System</b> (مع قفل التسجيل) الاتنين actors.')}</${Reveal}>`),

        pg(null,
          h2('Six symbols', 'ست رموز'),
          sy([[S => html`<${S.Actor} x=${43} y=${0} t="" />`, '<b>Actor</b>: stick figure, the name under it', 'الـ <b>actor</b>: راجل عصايات واسمه تحته'],
            [S => EL(S, 'Login'), '<b>Use case</b>: horizontal ellipse', 'الـ <b>use case</b>: شكل بيضاوي بالعرض'],
            [S => html`<${S.Edge} p=${[[6, 18], [80, 18]]} />`, '<b>Association</b>: solid line between actor and use case', 'الـ <b>association</b>: خط متصل بين الـ actor والـ use case'],
            [S => html`<rect x="8" y="4" width="70" height="28" className="sev9-sys" />`, '<b>System boundary</b>: rectangle; actors stay <b>outside</b>', '<b>حدود السيستم</b>: مستطيل، والـ actors <b>بره</b>'],
            [S => html`<g><${S.Edge} d=${true} b="open" p=${[[6, 26], [80, 26]]} /><${S.Tx} x=${43} y=${11} t="«include»" /></g>`, '<b>include</b>: the base always uses the other one', 'الـ <b>include</b>: الأساسي بيستخدم التاني دايمًا'],
            [S => html`<g><${S.Edge} d=${true} b="open" p=${[[6, 26], [80, 26]]} /><${S.Tx} x=${43} y=${11} t="«extend»" /></g>`, '<b>extend</b>: optional extra behavior', 'الـ <b>extend</b>: سلوك زيادة واختياري']]),
          grow(), hand('Two solid shapes, two dashed arrows. That is all.', 'شكلين متصلين وسهمين مقطعين. بس كده.')),

        pg(null,
          h2('Find them by asking', 'اسأل عشان تلاقيهم'),
          small('<b>Actors</b>, five questions:', '<b>الـ actors</b>، خمس أسئلة:'),
          ol(['Who will use the main functionality? (<b>primary</b>)', 'Who will maintain, administrate, and keep it working? (<b>secondary</b>)', 'Which <b>hardware devices</b> does it need to handle?', 'With which <b>other systems</b> does it interact?', 'Who or what has an <b>interest in the results</b>?'], ['مين هيستخدم الوظايف الأساسية؟ (<b>primary</b>)', 'مين هيصون ويدير السيستم ويخليه شغال؟ (<b>secondary</b>)', 'أنهي <b>أجهزة</b> هيتعامل معاها؟', 'أنهي <b>أنظمة تانية</b> هيكلمها؟', 'مين <b>مهتم بالنتايج</b>؟']),
          small('<b>Use cases</b>, three questions:', '<b>الـ use cases</b>، تلات أسئلة:'),
          ol(['Which <b>functions</b> does the actor require?', 'Does the actor need to <b>read, create, destroy, modify, or store</b> information?', 'Does the actor have to be <b>notified</b> about events?'], ['الـ actor محتاج أنهي <b>وظايف</b>؟', 'محتاج <b>يقرا أو ينشئ أو يمسح أو يعدل أو يخزن</b> معلومات؟', 'لازم <b>يوصله إشعار</b> بأحداث في السيستم؟'])),

        pg(null, fig('se-9-incext', 'Always, or only sometimes?', 'دايمًا ولا ساعات؟')),

        pg(null,
          h2('Two reasons to include', 'نعمل include ليه؟'),
          ol(['<b>Split a large use case.</b> Check out: scan item, calculate total and tax, payment.', '<b>Extract the common part</b> of two or more use cases.'], ['<b>نقسم use case كبير</b>. الـ Check out فيه: scan item، وحساب الإجمالي والضريبة، والدفع.', '<b>نطلّع الجزء المشترك</b> بين اتنين أو أكتر.']),
          small('<b>extend</b> is a directed relation that specifies <b>how and when extra behavior is added</b>. It is always optional.', 'والـ <b>extend</b> علاقة ليها اتجاه بتحدد <b>السلوك الزيادة بيتضاف إمتى وإزاي</b>. ودايمًا اختياري.'),
          pq('p-ext', /Order Water/)),

        pg(t('The ATM', 'الـ ATM'),
          h1('Read the text like a detective', 'اقرا النص زي المحقق'),
          small('Several ATMs are connected by a wide area network to a <b>central server</b>, which keeps the customer, account and debit card records. Each ATM has a card reader, a cash dispenser, a keyboard/display and a receipt printer.', 'كذا ATM متوصلين بشبكة على <b>سيرفر مركزي</b>، وعليه سجلات العملاء والحسابات والكروت. وكل ماكينة فيها قارئ كروت، ومخرج فلوس، ولوحة وشاشة، وطابعة إيصالات.'),
          small('A <b>customer</b> can withdraw cash (checking or savings), query the balance, transfer funds. An <b>operator</b> starts up and closes down the ATM to add cash and for maintenance.', '<b>العميل</b> يسحب (checking أو savings)، ويستعلم عن الرصيد، ويحول. والـ <b>operator</b> يشغّل الماكينة ويقفلها عشان يملاها فلوس وللصيانة.'),
          tb('80px 1fr', [['Card, PIN', ['not expired, PIN matches, not lost or stolen. <b>Three attempts</b>; then, or if reported lost or stolen, the card is <b>confiscated</b>', 'مش منتهي، والـ PIN صح، ومش ضايع أو مسروق. <b>3 محاولات</b>، وبعدها أو لو متبلغ عنه <b>يتسحب</b>']], ['Withdraw', ['(1) funds in the account, (2) under the <b>daily limit</b>, (3) funds in the dispenser', 'لازم: (1) الرصيد كفاية (2) مش معدي <b>الحد اليومي</b> (3) الماكينة فيها فلوس']], ['Transfer', ['at least <b>two accounts</b>, and funds in the debited one', '<b>حسابين</b> على الأقل ورصيد كفاية في اللي هيتسحب منه']], ['After', ['receipt printed, card ejected. <b>Cancel</b> at any time ends it and ejects the card', 'إيصال والكارت يخرج. والـ <b>cancel</b> في أي وقت ينهي العملية ويخرج الكارت']]], { nohead: true })),

        pg(null, fig('se-9-atmuse', 'Actors, use cases, common part', 'الـ actors وبعدها الـ use cases وبعدها المشترك')),

        pg(null, wq('w-atm', 'Lecture example', 'A bank ATM lets customers withdraw, query and transfer after their PIN is validated. An operator adds cash, starts it up and shuts it down. Describe its use case diagram.', ['<b>Actors:</b> ATM Customer and Operator, outside the system rectangle.', '<b>Customer</b> (solid lines): Withdraw Funds, Query Account, Transfer Funds.', '<b>Operator:</b> Add Cash, Startup, Shutdown.', '<b>Common part:</b> Validate PIN; a dashed arrow with «include» goes from each of the three customer use cases to it.'], 'ارسمها الأول من غير ما تبص، وبعدين قارن اتجاه الأسهم.'),
          small('<b>Older slides, another ATM:</b> customer (check balances, deposit, withdraw, transfer), ATM technician (maintenance, repair), and the <b>Bank</b> as an actor joined to all six. Maintenance includes replenishing, upgrades and diagnostics; Repair includes diagnostics.', '<b>في السلايدز القديمة ATM تاني</b>: العميل (رصيد وإيداع وسحب وتحويل)، والفني (maintenance و repair)، و<b>البنك</b> نفسه actor متوصل بالستة. والـ maintenance جواها replenishing و upgrades و diagnostics، والـ repair جواها diagnostics.')),

        pg(t('More examples', 'أمثلة تانية'),
          h2('The library: 4 actors, 12 use cases', 'المكتبة: 4 actors و 12 use case'),
          small('A Library Management System stores the details of many books; users add, search, borrow and return.', 'سيستم المكتبة بيخزن بيانات كتب كتير، وفيه إضافة وبحث واستعارة وإرجاع.'),
tb('124px 1fr', [['Who', 'Use cases'], ['All four', 'login, search book, logout'], ['Administrator, librarian', 'add/edit book record, search member record, update book record, update member record'], ['Librarian only', 'issue book'], ['Administrator only', 'delete records, maintain database'], ['Faculty member, student', 'download e-books, reserve book']], { ltr: true }),
          small('Count the lines: the administrator has <b>9</b> use cases, the librarian <b>8</b>, the faculty member and the student the same <b>5</b>.', 'عد الخطوط: الـ administrator ليه <b>9</b>، والـ librarian ليه <b>8</b>، وعضو هيئة التدريس والطالب نفس الـ <b>5</b>.'),
          hand('‡ The slide puts arrowheads on these lines. A plain solid line is usual.', 'علامة ‡: السلايد حاطط رؤوس أسهم، والمعتاد خط متصل عادي.')),

        pg(null,
          h2('One ellipse, explained in words', 'نشرح ellipse واحد بالكلام'),
          def('<b>Use case description:</b> a table that explains one ellipse in words. Example: <b>Login</b>.', 'الـ <b>use case description</b>: جدول بيشرح ellipse واحد بالكلام. والمثال <b>Login</b>.'),
          tb('112px 1fr', [['Use case ID', '1'], ['Actors', 'Admin, student, librarian, staff'], ['Preconditions', 'Admin, student and librarian must do registration'], ['Postconditions', 'Login successfully'], ['Normal flow', '1. Insert user name<br>2. Insert password<br>3. Login'], ['Alternative flows', 'In step 1: insert the incorrect user name.<br>In step 2: insert the incorrect password']], { nohead: true, ltr: true }),
          grow(), hand('Pre = before it starts. Post = true after it ends.', 'الـ pre قبل ما يبدأ، والـ post اللي بقى صح بعد ما يخلص.')),

        pg(null, wq('w-search', 'Lecture example', 'Explain the (Search) use case.', ['<b>Actors:</b> administrator, librarian, faculty member, students.', '<b>Precondition:</b> the book or student to be searched is registered in the database.', '<b>Main scenario:</b> the user logs in;', 'enters the book name, ISBN or author name and presses search;', 'the book is displayed.', 'For a student: the administrator or staff logs in and enters the student\'s id.', 'For a staff member: the administrator enters his login id; if successful he can search for any of them.', '<b>Alternatives:</b> the login fails; the user can re-register; a member not found should be added by the administrator; a book not found should be added.'])),

        pg(null,
          h2('The restaurant: water is extra', 'المطعم: المية زيادة'),
          tb('72px 1fr', [['Waiter', 'order food (receive order), serve food (place order), pay for food (facilitate payment)'], ['Chef', 'order food (confirm order), cook food'], ['Client', 'eat food, pay for food'], ['Cashier', 'pay for food (accept payment)']], { nohead: true, ltr: true }),
          small('Everything with water is an <b>extend</b>:', 'أي حاجة فيها مية بتبقى <b>extend</b>:'),
          tb('1fr 1fr', [['Extra → base', 'Condition'], ['order water → order food', ' '], ['serve water → serve food', '{if water was ordered}'], ['drink water → eat food', '{if water was served}'], ['pay for water → pay for food', '{if water was consumed}']], { ltr: true }),
          grow(), say('cust', 'I pay for water only if I drank it.', 'أنا بدفع تمن المية لو شربتها بس.')),

        pg(null,
          h2('Four more figures', 'أربع رسومات كمان'),
          tb('76px 1fr', [['Clinic', ['<b>Patient:</b> cancel, make appointment, request medication, pay bill. <b>Receptionist:</b> the appointments. <b>Doctor:</b> medication. <b>Clerk:</b> pay bill', '<b>المريض</b>: يحجز ويلغي ويطلب دوا ويدفع. والـ <b>receptionist</b> للمواعيد، و<b>الدكتور</b> للدوا، والـ <b>clerk</b> للدفع']], ['Small library', ['<b>User:</b> searches articles, prints them. <b>Staff:</b> administration and catalogue. <b>Supplier:</b> catalogue only', '<b>المستخدم</b>: يدور ويطبع. و<b>الموظفين</b>: الإدارة والكتالوج. و<b>المورد</b>: الكتالوج بس']], ['Telephone catalog', ['<b>Customer:</b> check status, place order, establish credit. <b>Salesperson:</b> check status, place order. <b>Shipping clerk:</b> fill orders. <b>Supervisor:</b> establish credit', '<b>العميل</b>: check status و place order و establish credit. و<b>البائع</b>: أول اتنين. و<b>موظف الشحن</b>: fill orders. و<b>المشرف</b>: establish credit']], ['Course registration', ['<b>Student:</b> report card, register, login. <b>Professor:</b> login, select courses to teach, submit grades. <b>Registrar:</b> login, professor and student information, close registration', '<b>الطالب</b>: report card و register و login. و<b>الأستاذ</b>: login ويختار مواده ويسلم الدرجات. والـ <b>registrar</b>: login وبيانات الأساتذة والطلبة ويقفل التسجيل']]], { nohead: true }),
          small('Clinic: request medication <b>includes</b> check patient record; pay by installment <b>extends</b> pay bill.', 'العيادة: طلب الدوا <b>include</b> لمراجعة سجل المريض، والتقسيط <b>extend</b> على الدفع.')),

        pg(null, pencil(t('Include or extend?', 'الـ include ولا الـ extend؟'), 'I = always happens, E = optional.', 'اختار I لو بيحصل دايمًا و E لو اختياري.'),
          html`<${Sort} id="s-ie" bins=${[['I', 'include'], ['E', 'extend']]} items=${[['Withdraw Funds, Validate PIN', 0], ['Eat food, drink water', 1], ['Request medication, check patient record', 0], ['Pay bill, pay by installment', 1], ['Repair, diagnostics', 0], ['Check out, payment', 0]].map(([s, b]) => [D(s), b])} />`,
          grow(), hand('Ask: can the base finish without it?', 'اسأل: الأساسي ينفع يكمل من غيرها؟')),

        pg(t('Activity diagram', 'الـ activity diagram'),
          h1('A flowchart that grew up', 'الـ flowchart لما كبر'),
          def('<b>Activity diagram:</b> essentially a <b>flowchart that shows activities performed by a system</b>. It describes the <b>flow of control</b>.', 'الـ <b>activity diagram</b>: زي <b>flowchart بيوضح الأنشطة اللي السيستم بيعملها</b> وترتيبها (flow of control).'),
          sy([[S => html`<${S.Start} x=${43} y=${18} />`, '<b>Start</b>: filled black circle', 'الـ <b>start</b>: دايرة سودا مليانة'],
            [S => html`<${S.Round} x=${43} y=${18} w=${74} t="Action" />`, '<b>Activity / action</b>: rounded rectangle', 'الـ <b>activity أو action</b>: مستطيل حوافه مدورة'],
            [S => html`<${S.Edge} b="open" p=${[[8, 18], [78, 18]]} />`, '<b>Connector</b>: the flow goes on after a step is completed', 'الـ <b>flow</b>: الخطوة تخلص فنكمل مع السهم'],
            [S => html`<${S.Dia} x=${43} y=${18} />`, '<b>Decision</b>: at least two paths with conditions; also merges flows', 'الـ <b>decision</b>: طريقين على الأقل بشروط، وبيستخدم في الـ merge كمان'],
            [S => html`<${S.Sync} x=${8} y=${18} w=${70} />`, '<b>Fork / join</b>: thick synchronization bar', 'الـ <b>fork والـ join</b>: خط تخين (synchronization bar)'],
            [S => html`<${S.End} x=${43} y=${18} />`, '<b>End</b>: black circle inside a ring', 'الـ <b>end</b>: دايرة سودا جوه حلقة']]),
          small('For business rules and operations, a use case, or a business process. The object-oriented equivalent of flow charts and DFDs.', 'لقواعد البيزنس أو use case أو process. وهو مقابل الـ flow charts والـ DFDs في الـ object-oriented.')),

        pg(null,
          html`<${Fireside} sub=${t('Tonight: Decision and Fork (our scene)', 'الليلة: الـ Decision والـ Fork (المشهد من عندنا)')} />`,
          html`<${Chat} names=${['Decision', 'Fork']} lines=${(A ? [[0, 'أنا بسأل سؤال، وبمشي في <b>طريق واحد</b>.'], [1, 'وأنا مبسألش. بشغّل <b>كل الطرق</b> مع بعض.'], [0, 'كل طريق عندي عليه <b>guard</b> بين قوسين مربعين.'], [1, 'ومفيش guards عندي. كله هيشتغل.'], [0, 'وأنا كمان بعمل <b>merge</b>، بنفس المعين.'], [1, 'وأخويا الـ <b>join</b> بيستنى الكل، وبعده نشاط واحد بس في الوقت.']] : [[0, 'I ask a question, and I take <b>one</b> of the paths.'], [1, 'I ask nothing. I start <b>all</b> the paths together.'], [0, 'Each of my paths has a <b>guard</b> in square brackets, like [graphics needed].'], [1, 'No guards here. Everybody runs.'], [0, 'I also <b>merge</b> flows, with the same diamond.'], [1, 'My brother the <b>join</b> waits for all of them. After him one activity occurs at a time again.']])} />`,
          grow(), small('<b>Swimlanes</b> ‡ (the name is not on the slide): columns, one for each role (stakeholder, requirements analyst, enterprise architect). Each activity is drawn in the column of whoever does it.', 'الـ <b>swimlanes</b> ‡ (الاسم مش في السلايد): أعمدة، عمود لكل دور (stakeholder و requirements analyst و enterprise architect)، وكل نشاط في عمود اللي بيعمله.')),

        pg(null, fig('se-9-activity', 'A loop, and a fork', 'واحدة فيها loop وواحدة فيها fork')),

        pg(null,
          h2('Three slide drawings to repair', 'تلات رسومات نصلحهم'),
          small('‡ <b>Login page:</b> the slide draws a solid arrow from the end node to its note. A note is attached with a <b>dashed line without an arrow</b>, and no arrow leaves the end.', '‡ <b>صفحة الـ login</b>: السلايد راسم سهم متصل من النهاية للـ note. الصح <b>خط مقطع من غير سهم</b>، ومفيش سهم بيخرج من الـ end.'),
          small('‡ <b>Older lab login:</b> its end is a plain black circle, with an arrow going out to "Access the internal functionalities". That activity comes <b>before</b> the end, and the end has a <b>ring</b>.', '‡ <b>الـ login القديم</b>: النهاية دايرة سودا من غير حلقة وطالع منها سهم لـ "Access the internal functionalities". الصح إن دي <b>قبل</b> النهاية، والنهاية جوه <b>حلقة</b>.'),
          small('‡ <b>Banking:</b> "Check account" had two arrows straight out, which means both start together. Put a <b>decision</b>. And "Withdraw not allowed" needs an end. Repaired:', '‡ <b>البنك</b>: طالع من Check account سهمين على طول، وده معناه الاتنين مع بعض. حط <b>decision</b>. و "Withdraw not allowed" محتاجة نهاية. بعد التصليح:'),
          pre(['(●) → [Check account] → <decision>', ' ├ [deposit] → [Deposit] ──────┐', ' └ [withdrawal] → [Withdrawal] │', '     → <decision>              │', '     ├ No → [Withdraw not      │', '     │       allowed] → (◉)    │', '     └ Yes → [Withdraw amount] │', '              ↓                ↓', '    [Update account balance] → (◉)'])),

        pg(null,
          h2('Draw it: process order', 'ارسمها: معالجة طلب'),
          small('Receive the order. <b>Rejected:</b> close it. <b>Accepted:</b> fill it; then at the same time ship it, and send the invoice, make the payment, accept the payment. When both are done, close the order.', 'نستلم الطلب. <b>مرفوض</b>: نقفله. <b>مقبول</b>: نجهزه، وبعدين في نفس الوقت: شحن في ناحية، وفي الناحية التانية فاتورة ودفع وقبول الدفع. ولما الاتنين يخلصوا نقفل الطلب.'),
          html`<${Reveal} id="r-po" label=${t('I drew it. Show the diagram', 'رسمتها. ورّيني الرسمة')}>${dr(S => html`<${S.Svg} h=${262} label="Activity diagram: process order">
            <${S.Start} x=${10} y=${20} /><${S.Edge} b="open" p=${[[17, 20], [32, 20]]} /><${S.Round} x=${84} y=${20} w=${104} t="Receive Order" /><${S.Edge} b="open" p=${[[136, 20], [150, 20]]} /><${S.Dia} x=${162} y=${20} />
            <${S.Edge} b="open" p=${[[174, 20], [290, 20], [290, 240], [166, 240]]} /><${S.Tx} x=${234} y=${9} t="[order rejected]" c="s" /><${S.Edge} b="open" p=${[[162, 32], [162, 53]]} /><${S.Tx} x=${168} y=${41} t="[order accepted]" e="start" c="s" />
            <${S.Round} x=${162} y=${66} w=${84} t="Fill Order" /><${S.Edge} b="open" p=${[[162, 79], [162, 92]]} /><${S.Sync} x=${14} y=${95} w=${230} /><${S.Edge} b="open" p=${[[60, 98], [60, 137]]} /><${S.Round} x=${60} y=${150} w=${88} t="Ship Order" /><${S.Edge} b="open" p=${[[60, 163], [60, 202]]} />
            <${S.Edge} b="open" p=${[[180, 98], [180, 107]]} /><${S.Round} x=${180} y=${118} w=${122} h=${22} t="Send Invoice" /><${S.Edge} b="open" p=${[[180, 129], [180, 139]]} /><${S.Round} x=${180} y=${150} w=${122} h=${22} t="Make Payment" /><${S.Edge} b="open" p=${[[180, 161], [180, 171]]} /><${S.Round} x=${180} y=${182} w=${122} h=${22} t="Accept Payment" /><${S.Edge} b="open" p=${[[180, 193], [180, 202]]} />
            <${S.Sync} x=${14} y=${205} w=${230} /><${S.Edge} b="open" p=${[[118, 208], [118, 227]]} /><${S.Round} x=${118} y=${240} w=${96} t="Close Order" /><${S.Edge} b="open" p=${[[70, 240], [44, 240]]} /><${S.End} x=${34} y=${240} /></${S.Svg}>`)}</${Reveal}>`),

        pg(null,
          h2('Two more from the slides', 'اتنين كمان من السلايدز'),
          small('<b>Word editing:</b>', '<b>كتابة مستند</b>:'),
          ol(['Create file, save file, type document', '[graphics needed]: open the graphics package', '[table needed]: open the spreadsheet', 'Save file, print hard copy, exit office'], ['نعمل الملف ونحفظه ونكتب', 'لو الشرط <bdi dir="ltr">[graphics needed]</bdi>: نفتح برنامج الرسومات', 'لو الشرط <bdi dir="ltr">[table needed]</bdi>: نفتح الـ spreadsheet', 'نحفظ ونطبع ونقفل الـ office']),
          small('Printing also <b>sends a signal</b> "Print file" (a box with a pointed right side). The :Printer object <b>receives</b> it (a box with a notch).', 'والطباعة كمان <b>بتبعت signal</b> اسمه "Print file" (مستطيل ناحيته اليمين مدببة)، والـ <bdi dir="ltr">:Printer</bdi> <b>بيستقبله</b> (مستطيل فيه فتحة).'),
          dr(S => html`<${S.Svg} h=${40} label="Send signal and receive signal symbols"><path d="M6 6h104l16 13l-16 13h-104z" className="sev9-bx" /><${S.Tx} x=${60} y=${19} t="Print file" /><path d="M176 6h118v26h-118l16 -13z" className="sev9-bx" /><${S.Tx} x=${244} y=${19} t="Print file" /></${S.Svg}>`),
          small('<b>Employee deletion</b> (the figure that names the parts):', '<b>مسح موظف</b> (الرسمة اللي عليها أسامي الأجزاء):'),
          ol(['Receive employee ID, retrieve record, validate deletion', 'Decision: <b>cancel</b> goes back, <b>confirm</b> continues', 'Fork: mark for deletion and prepare final check', 'Join, then provide confirmation'], ['نستلم الـ ID ونجيب السجل ونتأكد من المسح', 'بعدها decision: الـ <b>cancel</b> يرجع، والـ <b>confirm</b> يكمل', 'بعدها fork: mark for deletion ومعاها prepare final check', 'بعدها join، وبعدين رسالة تأكيد'])),

        pg(t('Class diagram', 'الـ class diagram'),
          h1('The class box', 'مربع الـ class'),
          def('<b>Class diagram:</b> shows the <b>classes of the system, their inter-relationships, and the operations and attributes</b> of the classes. <b>Static structure, no temporal information.</b>', 'الـ <b>class diagram</b>: بيوضح <b>الـ classes وعلاقاتها والـ attributes والـ operations</b>. وده <b>شكل ثابت مفيهوش زمن</b>.'),
          def('<b>Class:</b> the description of a <b>set of objects</b> having similar attributes, operations, relationships and behavior.', 'الـ <b>class</b>: وصف <b>لمجموعة objects</b> ليهم نفس الـ attributes والـ operations والعلاقات والسلوك.'),
          dr(S => html`<${S.Svg} h=${170} label="Class box with three compartments"><${S.ClassBox} x=${4} y=${2} w=${190} t="Drawing :: Shape" at=${['+origin', '#width: int', '-height: int = 10']} op=${['+move()', '#resize(): boolean', '-display(x1: boolean', '\u00a0\u00a0\u00a0\u00a0= true): boolean']} /><${S.Tx} x=${204} y=${14} t="name" e="start" /><${S.Tx} x=${204} y=${54} t="attributes" e="start" /><${S.Tx} x=${204} y=${118} t="operations" e="start" /></${S.Svg}>`),
          small('<b>Elements:</b> class, attributes, operations, relationships. <code>Drawing :: Shape</code> = class Shape inside package Drawing ‡.', '<b>العناصر</b>: class و attributes و operations و relationships. و <code>Drawing :: Shape</code> يعني Shape جوه package اسمه Drawing ‡.')),

        pg(null,
          h2('How to write one line', 'تكتب السطر إزاي'),
          pre(['-height: int = 10', '│  │     │     └ initial value', '│  │     └ type', '│  └ name', '└ visibility']),
          pre(['+opName(param1 : type =', '   initial_value) : return-type']),
          tb('40px 1fr', [['+', '<b>public</b>'], ['#', '<b>protected</b>'], ['-', '<b>private</b>']], { nohead: true, ltr: true }),
          small('Both names start with a <b>lower case</b> letter.', 'الـ attribute والـ operation بيبدأوا بحرف <b>small</b>.'),
          small('<b>Uses:</b> explore domain concepts (domain model), analyze requirements (conceptual/analysis model), depict the detailed design. Older slides: static view, responsibilities, base for component and deployment diagrams.', '<b>الاستخدام</b>: فهم الـ domain، وتحليل المتطلبات، والـ design التفصيلي. وفي القديم: الـ static view والمسؤوليات، وأساس للـ component والـ deployment.'),
          grow(), hand('Plus: come in. Minus: keep out. Hash: family only.', 'علامة + للكل، و - ليا أنا بس، و # للعيلة بس.')),

        pg(t('Class relationships', 'علاقات الـ classes'),
          h1('Six lines', 'ست خطوط'),
          sy([[S => html`<${S.Edge} p=${[[5, 18], [81, 18]]} />`, '<b>Association</b>: solid line; may have an arrow and multiplicities', 'الـ <b>association</b>: خط متصل، وممكن سهم وأرقام'],
            [S => html`<${S.Edge} a="dia" p=${[[5, 18], [81, 18]]} />`, '<b>Aggregation</b>: empty diamond at the whole. Car, Wheel', 'الـ <b>aggregation</b>: معين فاضي عند الكل. Car و Wheel'],
            [S => html`<${S.Edge} a="black" p=${[[5, 18], [81, 18]]} />`, '<b>Composition</b>: filled diamond at the whole. Person, Head', 'الـ <b>composition</b>: معين مليان عند الكل. Person و Head'],
            [S => html`<${S.Edge} b="tri" p=${[[5, 18], [81, 18]]} />`, '<b>Generalization</b>: empty triangle at the parent. Student to Person', 'الـ <b>generalization</b>: مثلث فاضي عند الـ parent. من Student لـ Person'],
            [S => html`<${S.Edge} d=${true} b="open" p=${[[5, 18], [81, 18]]} />`, '<b>Dependency</b>: dashed, open arrow at the class that is used', 'الـ <b>dependency</b>: مقطع، وسهم مفتوح عند اللي بيتستخدم'],
            [S => html`<${S.Edge} d=${true} b="tri" p=${[[5, 18], [81, 18]]} />`, '<b>Realization</b>: dashed, empty triangle at what is implemented', 'الـ <b>realization</b>: مقطع، ومثلث فاضي عند اللي بيتنفذ']]),
          grow(), hand('Diamond = parts. Triangle = parent. Dashed = weaker.', 'المعين أجزاء، والمثلث أب، والمقطع علاقة أضعف.')),

        pg(null, fig('se-9-rel', 'Pick a line, then delete the whole', 'اختار خط، وبعدين امسح الكل')),

        pg(null,
          h2('Multiplicity: read it from the other side', 'الأرقام: اقراها من الناحية التانية'),
          small('A number is written <b>at the end of the class it counts</b>. Our example; change both ends:', 'الرقم بيتكتب <b>عند الـ class اللي بيعده</b>. المثال من عندنا، غيّر الطرفين:'),
          html`<${MultLab} />`,
          small('<b>Navigation:</b> an arrow gives the direction; arrows on both sides mean bidirectional.', '<b>الاتجاه</b>: السهم بيوضح مين يوصل لمين، وسهمين يعني في الاتجاهين.'),
          small('<b>Role names</b> describe the behavior of an object in the association: an instructor <b>teaches</b> 1..* students, a student <b>learns from</b> 1..* instructors.', 'الـ <b>role names</b> بتوصف دور كل طرف: الـ instructor <b>teaches</b> لطالب أو أكتر، والطالب <b>learns from</b> instructor أو أكتر.')),

        pg(null,
          h1('Who survives?', 'مين اللي بيعيش؟'),
          small('Both are <b>special cases of association</b>: an object of one class "owns" an object of another.', 'الاتنين <b>حالات خاصة من الـ association</b>: object "عنده" object تاني.'),
          two(['Aggregation', 'The child <b>can exist independently</b> of the parent. Delete the Class: the Students still exist.', 'الـ child <b>يعيش لوحده</b>. امسح الفصل، والطلبة موجودين.'], ['Composition', 'The child <b>cannot exist</b> without the parent. No House, no Room.', 'الـ child <b>ميعيش</b> من غير الـ parent. مفيش بيت يبقى مفيش أوضة.']),
          ul(['<b>Composition:</b> Person with head, hand, leg. Coffee Table (1) with 1 TableTop and 4 legs.', '<b>Aggregation:</b> Car with engine and wheel; the same Engine also belongs to EngineInspection. Car with 2..* doors, House with 1..* doors.'], ['الـ <b>composition</b>: Person ليه head و hand و leg. و Coffee Table واحدة ليها TableTop واحد و 4 legs.', 'الـ <b>aggregation</b>: Car ليها engine و wheel، ونفس الـ Engine تبع EngineInspection كمان. و Car ليها <bdi dir="ltr">2..*</bdi> أبواب، و House ليه <bdi dir="ltr">1..*</bdi>.']),
          watch('‡ One deck decides by the higher concept. Use the lab\'s rule, about the life of the <b>part</b>. And the older lab draws <b>Library and books</b> with small squares: the mark is a <b>diamond</b>, and an empty one fits, because books can exist without the library.', '‡ فيه سلايد بيحكم بالكل. امشي على قاعدة السكشن: حياة <b>الجزء</b>. والسكشن القديم راسم <b>المكتبة والكتب</b> بمربع صغير، والصح <b>معين</b>، والفاضي أقرب لأن الكتب تعيش من غير المكتبة.')),

        pg(null,
          h2('Parents, users, implementers', 'اللي بيورث واللي بيستخدم واللي بينفذ'),
          small('<b>Generalization:</b> Student and Employee are Persons; Manager is an Employee.', 'الـ <b>generalization</b>: الـ Student والـ Employee من Person، والـ Manager من Employee.'),
          tb('126px 1fr', [[['No parents', 'ملوش parents'], '<b>base</b> or <b>root</b> class'], [['No children', 'ملوش children'], '<b>leaf</b> class'], [['Exactly one parent', 'ليه parent واحد'], '<b>single</b> inheritance'], [['More than one', 'أكتر من واحد'], '<b>multiple</b> inheritance']], { nohead: true }),
          small('<b>Dependency:</b> one class <b>uses</b> another: Accounting System, dashed arrow, Receipt.', 'الـ <b>dependency</b>: الـ class <b>بيستخدم</b> التاني: من Accounting System سهم مقطع لـ Receipt.'),
          small('<b>Realization</b> (older slides): the implementation of functionality defined in one class by another class (Printer Setup to Printer).', 'الـ <b>realization</b> (سلايدز قديمة): class بينفذ الوظايف اللي class تاني معرّفها (من Printer Setup لـ Printer).'),
          watch('‡ Older slides draw dependency from supplier to client with a solid arrow. Correct: <b>dashed, from the client (who uses) to the supplier (who is used)</b>.', '‡ السلايدز القديمة راسمة الـ dependency من الـ supplier للـ client بخط متصل. الصح: <b>مقطع، ومن الـ client اللي بيستخدم للـ supplier</b>.')),

        pg(t('Class diagram exercises', 'تمارين الـ class diagram'),
          h1('From text to boxes', 'من النص للمربعات'),
          tb('1fr 1fr', [[['In the text', 'في النص'], ['In the diagram', 'في الرسمة']], [['nouns with their own data', 'أسماء ليها بيانات'], '<b>classes</b>'], [['their details', 'تفاصيلهم'], '<b>attributes</b>'], [['"the system should produce / change ..."', 'السيستم يطلّع أو يغيّر'], '<b>operations</b>'], [['"one", "up to five", "more than one"', 'واحد، لحد خمسة، أكتر من واحد'], '<b>multiplicities</b>']]),
          small('<b>Lab exercise.</b> Keep: researcher name, title, position, date began current position, number of years at current position; university name, location, enrollment; research interests.', '<b>تمرين السكشن</b>. نحفظ عن الباحث اسمه ولقبه ومنصبه وتاريخ بدايته وعدد السنين فيه، وعن الجامعة اسمها ومكانها وعدد طلابها، ومعاهم الاهتمامات البحثية.'),
          small('Each researcher has <b>one institution</b> and <b>up to five</b> interests. Many can share an interest; the best researcher of each interest is tracked.', 'كل باحث في <b>جامعة واحدة</b> وليه <b>لحد 5</b> اهتمامات. وممكن كذا باحث في نفس الاهتمام، وبنتابع أحسن باحث في كل اهتمام.'),
          small('Operations: number of researchers at each university, contact information, interests without researchers, change rankings.', 'المطلوب من السيستم: عدد الباحثين في كل جامعة، وبيانات التواصل، والاهتمامات اللي ملهاش باحثين، وتغيير الترتيب.')),

        pg(null, fig('se-9-research', 'Draw first, then press Next', 'ارسم الأول وبعدين دوس Next')),

        pg(null,
          h2('Orders and shopping', 'الطلبات والتسوق'),
          small('<b>Older slides:</b> Customer (name, location; ask order(), receive order()) and Order (date, number; confirm(), cancel()), <b>one to many</b>: 1 customer, n orders. Special orders <b>inherit</b> all of Order and add their own functions.', '<b>سلايدز قديمة</b>: Customer (name و location، ومعاهم <code>ask order()</code> و <code>receive order()</code>) و Order (date و number، ومعاهم <code>confirm()</code> و <code>cancel()</code>). والعلاقة <b>one to many</b>. والأنواع الخاصة <b>بتورث</b> كل حاجة من Order وتزود.'),
          small('<b>Online shopping:</b>', '<b>التسوق أونلاين</b>:'),
          pre(['Purchase Int. ─▷ User Interface', 'Browse Int.   ─▷ User Interface', 'Purchase Int. 1 ─→ 1 Browse Int.', 'Purchase Int. * ─→ 1 CheckOut', 'CheckOut 1 ─→ 1 Credit Card Auth.', 'Browse Interface * ─→ 1 Item DB', 'Item DB 1 ◇─── * Item', 'CheckOut ┄┄> Purchase Info']),
          small('The interfaces inherit display(). Item DB <b>aggregates</b> Item (name, price). CheckOut <b>depends</b> on Purchase Info. ‡ UML draws the navigation arrow <b>open</b>, not filled as on the slide.', 'الواجهتين بيورثوا <code>display()</code>. والـ Item DB <b>بيجمع</b> Item (name و price). والـ CheckOut <b>بيستخدم</b> Purchase Info. ‡ سهم الـ association في الـ UML <b>مفتوح</b>، مش مليان زي السلايد.')),

        pg(null,
          h2('Teams, airplanes, students', 'فرق وطيارات وطلبة'),
          pre(['Team 0..* ◇──── 1..* Employee', 'Team 0..1 ◇──── 0..* Team', 'Team 1 ─builds─ 1..* Airplane', 'Airplane 1 ◆──── 1..* Component', 'Student 0..* ──── 1..* Course', '             ┆', '         Enrollment', 'Employee 1 ◇──→ * Paycheck']),
          small('The second Team is a <b>sub-team</b>. HourlyEmployee and SalariedEmployee inherit from Employee.', 'الـ Team التاني <b>sub-team</b>. و HourlyEmployee و SalariedEmployee بيورثوا من Employee.'),
          small('<b>Association class:</b> Enrollment (enrollment date; enroll, drop, cancel) is joined by a <b>dashed line</b> to the middle of the association.', 'الـ <b>association class</b>: الـ Enrollment (تاريخ، ومعاه enroll و drop و cancel) متوصل <b>بخط مقطع</b> بنص العلاقة.'),
          small('<b>Constraint</b> in braces, on Student: {must be 18 years of age or older}.', 'الـ <b>constraint</b> بين أقواس عند Student:<span class="ltr">{must be 18 years of age or older}</span>'),
          watch('‡ A Component can be made of smaller components. The slide writes 0..* at that filled diamond, but a part belongs to <b>at most one</b> whole: 0..1.', '‡ الـ Component ممكن يتكون من components أصغر، والسلايد كاتب <bdi dir="ltr">0..*</bdi> عند المعين المليان. والجزء تبع <b>كل واحد بالكتير</b>، فالصح <bdi dir="ltr">0..1</bdi>.')),

        pg(null,
          h2('The forest and the land parcel', 'الغابة وقطعة الأرض'),
          pre(['Forest ◆──── Tree', 'Employees ◇──── Woodcutter', 'Woodcutter ─▷ Person(gender, name)', 'Woodcutter 1..* ─cuts─ 1..* Tree', '', 'Parcel ◆─── 1..2 CadastralBoundary', 'Parcel 1..* ──◇ 0..*', '                AdministrativeZone']),
          small('A parcel has 1..2 boundaries and lies in 0..* zones. A zone contains 1..* parcels and does not depend on them: aggregation.', 'القطعة ليها حد أو اتنين، وبتقع في صفر أو أكتر من المناطق. والمنطقة فيها قطعة أو أكتر ومش معتمدة عليهم، يبقى aggregation.'),
          small('‡ The slide also writes 1..* at the filled diamond of Parcel; the maximum there is 1. The deck says <b>several solutions are possible</b>.', '‡ السلايد كاتب <bdi dir="ltr">1..*</bdi> عند المعين المليان بتاع Parcel، وأقصى رقم هناك 1. والسلايد بيقول إن <b>فيه أكتر من حل صح</b>.'),
          def('<b>When you draw one</b> (older slides): (1) a meaningful name; (2) the elements and their relationships; (3) the responsibilities of each class.', '<b>وإنت بترسم</b> (سلايدز قديمة): اسم معبر للرسمة، وبعده العناصر وعلاقاتها، وبعده مسؤولية كل class.')),

        pg(t('Sequence diagram', 'الـ sequence diagram'),
          h1('Who says what, and when?', 'مين قال إيه وإمتى؟'),
          def('<b>Sequence diagram:</b> models the <b>collaboration of objects based on a time sequence</b>: how objects interact in a particular scenario of a use case. Precise, so it suits design and implementing communications.', 'الـ <b>sequence diagram</b>: بيوضح <b>تعامل الـ objects مع بعض بترتيب الوقت</b> في scenario معين من use case. ودقيق، فينفع للـ design وللتنفيذ.'),
          small('Three things: (1) <b>objects</b>, (2) <b>messages</b>, (3) <b>time</b>, which goes down: what is lower happens later. Older slides count four parts: participants, activation boxes, messages, lifelines.', 'فيه تلات حاجات: <b>objects</b> و <b>messages</b> و<b>الزمن</b>، وهو نازل لتحت. والسلايدز القديمة بتعد أربعة: participants و activation boxes و messages و lifelines.'),
          sy([[S => html`<g><rect x="6" y="7" width="74" height="22" className="sev9-bx" /><${S.Tx} x=${43} y=${18} t=":Service" u=${true} /></g>`, '<b>Object</b>: rectangle, underlined name', 'الـ <b>object</b>: مستطيل والاسم تحته خط'],
            [S => html`<path d="M43 1V35" className="sev9-ln d" />`, '<b>Lifeline</b>: vertical dashed line; the object\'s presence over time', 'الـ <b>lifeline</b>: خط رأسي مقطع، وجود الـ object مع الوقت'],
            [S => html`<g><path d="M43 1V35" className="sev9-ln d" /><rect x="39" y="6" width="8" height="24" className="sev9-bx" /></g>`, '<b>Activation</b>: thin rectangle on the lifeline', 'الـ <b>activation</b>: مستطيل رفيع على الـ lifeline'],
            [S => html`<g><rect x="4" y="3" width="78" height="30" className="sev9-sys" /><path d="M4 3h34v9l-7 7h-27z" className="sev9-bx" /><${S.Tx} x=${19} y=${10} t="alt" c="s" /></g>`, '<b>Combined fragment</b>: frame with ref, opt, loop or alt', 'الـ <b>combined fragment</b>: إطار عليه ref أو opt أو loop أو alt']])),

        pg(null,
          h2('Three arrows', 'تلات أسهم'),
          sy([[S => html`<${S.Edge} b="full" p=${[[5, 18], [81, 18]]} />`, '<b>Call (synchronous)</b>: solid, <b>filled</b> head. The sender <b>waits</b> for the receiver to carry out the operation', 'الـ <b>call أو synchronous</b>: متصل وراسه <b>مليانة</b>. واللي بعت <b>بيستنى</b>'],
            [S => html`<${S.Edge} b="open" p=${[[5, 18], [81, 18]]} />`, '<b>Asynchronous</b>: solid, <b>open</b> head. The sender <b>doesn\'t wait</b>', 'الـ <b>asynchronous</b>: متصل وراسه <b>مفتوحة</b>. واللي بعت <b>مش بيستنى</b>'],
            [S => html`<${S.Edge} d=${true} b="open" p=${[[81, 18], [5, 18]]} />`, '<b>Return</b>: <b>dashed</b>, open head, going back', 'الـ <b>return</b>: <b>مقطع</b> وراسه مفتوحة، راجع']]),
          say('clock', 'A phone call waits for an answer. A text message does not. (Our analogy)', 'المكالمة بتستنى رد، والرسالة لأ. (تشبيه من عندنا)'),
          def('<b>Execution (activation):</b> a period when the participant is <b>executing</b> a unit of behavior, <b>sending</b> a signal, or <b>waiting</b> for a reply. Two occurrences mark it: <b>start</b> and <b>finish</b>.', 'الـ <b>execution أو activation</b>: الفترة اللي الـ object فيها <b>شغال</b> أو <b>بيبعت signal</b> أو <b>مستني رد</b>. وليها <b>start</b> و <b>finish</b>.'),
          small('Drawn as a thin grey or white rectangle.', 'بيترسم مستطيل رفيع رمادي أو أبيض.')),

        pg(null,
          h2('Which frame?', 'أنهي إطار؟'),
          tb('52px 1fr', [['ref', ['references <b>another interaction</b> (interaction use)', 'بيشاور على <b>interaction تاني</b>']], ['opt', ['executed <b>if</b> the guard is true', 'بيتنفذ <b>لو</b> الشرط صح']], ['loop', ['executed <b>as long as</b> the first guard is true', 'بيتكرر <b>طول ما</b> الشرط صح']], ['alt', ['[condition] and [else]: <b>only one</b> part runs', 'جزئين، شرط و else، و<b>واحد بس</b> بيتنفذ']]], { nohead: true }),
          html`<${Game} id="g-fr" ask=${['Pick the frame (our scenes).', 'اختار الإطار (المواقف من عندنا).']} choices=${['ref', 'opt', 'loop', 'alt']} scenes=${[
            { a: 2, en: 'Delete the employee while there are more marked employees.', ar: 'امسح الموظف طول ما فيه موظفين متعلم عليهم.', w: 'it repeats as long as the guard is true.', wa: 'بيتكرر طول ما الشرط صح.' },
            { a: 3, en: 'PIN valid: ask for the amount. Else: eject the card.', ar: 'لو الـ PIN صح اطلب المبلغ، ولو غلط خرّج الكارت.', w: 'two parts, and only one runs.', wa: 'جزئين وواحد بس بيتنفذ.' },
            { a: 1, en: 'Print a receipt if the customer wants one.', ar: 'اطبع إيصال لو العميل عايز.', w: 'one part with one guard, and no else.', wa: 'جزء واحد بشرط، ومفيش else.' },
            { a: 0, en: 'The login messages are drawn in another diagram.', ar: 'رسايل الـ login مرسومة في رسمة تانية.', w: 'it references another interaction.', wa: 'بيشاور على interaction تاني.' }]} />`),

        pg(t('Sequence examples', 'أمثلة الـ sequence'), fig('se-9-atmseq', 'Card, PIN, funds: three alt frames', 'الكارت والـ PIN والرصيد: تلات alt')),

        pg(null,
          h2('Enroll in a seminar', 'التسجيل في seminar'),
          dr(S => html`<${S.SeqDraw} i=${1} c=${{ n: 'enroll in a seminar', k: 3, names: ['aStudent:Student', ':Seminar', ':Course'], X: [57, 170, 262], bw: [112, 72, 66], steps: [[6], [6]], rows: [[0, 1, 'enrollStudent', 's'], [1, 2, 'isStudentEligible', 's'], [2, 0, 'getSeminarHistory', 's'], [0, 2, 'seminarHistory', 'r'], [2, 1, 'eligibilityStatus', 'r'], [1, 0, 'enrollmentStatus', 'r']] }} />`),
          small('Each call (solid) gets its answer (dashed). <b>The last call is answered first.</b>', 'كل call بخط متصل ليه رد بخط مقطع. و<b>آخر call هو أول واحد يترد عليه</b>.'),
          relax('Older slides: these diagrams are also called <b>event diagrams</b>. They are a good way to visualize and validate runtime scenarios, and help to predict how a system will behave.', 'السلايدز القديمة: اسمها كمان <b>event diagrams</b>. وبتساعدك تراجع الـ scenarios وتتوقع السيستم هيتصرف إزاي.'),
          hand('‡ The ATM slide prints "Alternative". The keyword is alt.', 'علامة ‡: سلايد الـ ATM كاتب Alternative، والكلمة الصح alt.')),

        pg(null,
          h2('Online shopping: text to messages', 'التسوق أونلاين: من النص للرسايل'),
          ol(['Customer browses the catalog, selects items', 'goes to checkout', 'fills out shipping information', 'System presents full pricing, with shipping', 'Customer fills in credit card information', 'System authorizes purchase', 'confirms sale immediately', 'sends confirming email'], ['العميل يتصفح الكتالوج ويختار', 'يروح للـ checkout', 'يكتب بيانات الشحن', 'السيستم يعرض السعر الكامل بالشحن', 'العميل يكتب بيانات الـ credit card', 'السيستم يوافق على الشراء', 'يأكد البيع على طول', 'يبعت إيميل تأكيد']),
          def('<b>Rule:</b> a message sent <b>to</b> an object is an <b>operation of that object\'s class</b>. queryItems() is in Item DB.', '<b>القاعدة</b>: الرسالة اللي <b>رايحة</b> لـ object بتبقى <b>operation في الـ class بتاعه</b>. يعني <code>queryItems()</code> في Item DB.'),
          small('<b>Exception:</b> messages to the customer, who is a person and not a class. displaySelectedItems() and displayPriceInfo() are operations of the sender, Purchase Interface.', '<b>الاستثناء</b>: الرسايل اللي رايحة للعميل، لأنه شخص مش class. فـ <code>displaySelectedItems()</code> و <code>displayPriceInfo()</code> في الـ class اللي بيبعت، Purchase Interface.')),

        pg(null,
          h2('Its twelve messages', 'الـ 12 رسالة'),
          tb('162px 1fr', [['From → to', 'Message'], ['Customer → Browse', 'browseItems'], ['Browse → ItemDB', 'queryItems'], ['Customer → Browse', 'selectItems'], ['Customer → Purchase', 'purchase'], ['Purchase → Browse', 'getSelectedItems'], ['Purchase → ItemDB', 'queryPriceInfo'], ['Purchase → Customer', 'displaySelectedItems'], ['Purchase → Customer', 'displayPriceInfo'], ['Purchase → Checkout', 'authorizePurchase'], ['Checkout → CreditCard', 'authorizeCredit'], ['Purchase → Customer', 'immediateNotification'], ['Checkout → Customer', 'sendEmail']], { ltr: true }),
          small('Return arrows are left out on the slide.', 'أسهم الرجوع مش مرسومة في السلايد.')),

        pg(null,
          h2('Three more conversations', 'تلات محادثات كمان'),
          small('<b>Medical system.</b> Receptionist → P:PatientInfo: ViewInfo(PID). P → D (database): Report(Info, PID, UID). D → AS:Authorization: Authorize(Info, UID), and the Authorization comes back. Then <b>alt</b>: [Authorization OK] Patient Info; [Authorization Fail] Error (No Access).', '<b>السيستم الطبي</b>: الـ receptionist بيبعت <code>ViewInfo(PID)</code> لـ PatientInfo، وده بيبعت Report للـ database، والـ database بتسأل Authorization وبيرد عليها. وبعدها <b>alt</b>: لو مسموح ترجع بيانات المريض، ولو لأ يرجع <bdi dir="ltr">Error (No Access)</bdi>.'),
          small('<b>Registration form</b>, 13 messages:', '<b>استمارة التسجيل</b>، 13 رسالة:'),
          pre([' 1 fill in info    8 add(Joe)', ' 2 submit          9 add(Joe)', ' 3 add course(Joe, 10 added', '   math 101)      11 added', ' 4 are you open?  12 Joe added', ' 5 are you open?  13 registered', ' 6 ack   7 ack']),
          small('Message 4 goes to math 101, message 5 to section 1.', 'الرسالة 4 رايحة لـ math 101، والرسالة 5 رايحة لـ section 1.'),
          small('<b>Web site registration</b> (older slides): Student, Web Site, Web Server, Admin, DB. The admin verifies the student. Invalid data returns errors and the student re-enters it; valid data is saved and an acceptance email is sent.', '<b>التسجيل على موقع</b> (سلايدز قديمة): Student و Web Site و Web Server و Admin و DB. الـ admin بيراجع: لو غلط ترجع errors والطالب يكتب تاني، ولو صح تتحفظ ويوصله إيميل قبول.')),

        pg(t('State machine diagram', 'الـ state machine diagram'),
          h1('The life of one object', 'حياة object واحد'),
          def('<b>State diagram:</b> presents the <b>states an object can be in</b> along with the <b>transitions</b> between the states, and shows the starting point and endpoint of a sequence of state changes.', 'الـ <b>state diagram</b>: بيوضح <b>الحالات اللي الـ object ممكن يكون فيها</b> والـ <b>transitions</b> بينها، والبداية والنهاية.'),
          small('<b>Difference:</b> the other diagrams model a <b>group</b> of classes, objects or use cases. This one shows a <b>single object</b>.', '<b>الفرق</b>: باقي الرسومات بتوصف <b>مجموعة</b> classes أو objects أو use cases. ودي بتوصف <b>object واحد</b>.'),
          sy([[S => html`<${S.Round} x=${43} y=${18} w=${72} t="State" />`, '<b>State</b>: rounded rectangle; may hold do /, entry /, exit /', 'الـ <b>state</b>: مستطيل حوافه مدورة، وجواه ممكن do و entry و exit'],
            [S => html`<g><${S.Edge} b="open" p=${[[5, 27], [81, 27]]} /><${S.Tx} x=${43} y=${12} t="event" /></g>`, '<b>Transition</b>: arrow with its event; [condition] = guard', 'الـ <b>transition</b>: سهم عليه الـ event، والشرط بين قوسين مربعين'],
            [S => html`<g><${S.Start} x=${24} y=${18} /><${S.End} x=${62} y=${18} /></g>`, 'Filled circle = <b>start</b>; circle in a ring = <b>end</b>', 'دايرة مليانة <b>بداية</b>، ودايرة جوه حلقة <b>نهاية</b>']])),

        pg(null,
          h2('Where states hide', 'الحالات مستخبية فين'),
          ul(['A <b>light</b> switches from Off to On.', 'A <b>remote control</b> changes the TV channel.', 'A <b>washing machine</b>, after an appropriate time, goes from Washing to Rinsing.', 'A <b>project</b>: submitted, evaluated, accepted, rejected, monitored, audited, finished, delayed.'], ['<b>لمبة</b> من Off لـ On.', '<b>ريموت</b> بيغير قناة التليفزيون.', '<b>غسالة</b> بعد وقت معين من Washing لـ Rinsing.', '<b>مشروع</b>:<span class="ltr">submitted, evaluated, accepted, rejected, monitored, audited, finished, delayed</span>']),
          small('<b>Taxi:</b>', '<b>التاكسي</b>:'),
          dr(S => html`<${S.Svg} h=${48} label="State diagram of a person taking a taxi"><${S.Start} x=${9} y=${32} /><${S.Edge} b="open" p=${[[16, 32], [30, 32]]} /><${S.Round} x=${62} y=${32} w=${62} t="Waiting" /><${S.Edge} b="open" p=${[[93, 32], [150, 32]]} /><${S.Tx} x=${118} y=${9} t="Get_Taxi" c="s" /><${S.Round} x=${178} y=${32} w=${56} t="Riding" /><${S.Edge} b="open" p=${[[206, 32], [278, 32]]} /><${S.Tx} x=${234} y=${9} t="Reach_Destination" c="s" /><${S.End} x=${288} y=${32} /></${S.Svg}>`),
          grow(), say('bulb', 'I am a light bulb. Two states, one switch. An easy life.', 'أنا لمبة. حالتين وزرار واحد. حياة سهلة.')),

        pg(null,
          h2('Two small machines', 'اتنين machines صغيرين'),
          small('The diagram also shows how an entity <b>responds to events</b> by changing state. Two figures:', 'والرسمة بتوضح كمان الحاجة <b>بترد على الأحداث</b> إزاي. رسمتين:'),
          pre(['(●) → [Start]', ' ─digit(n)→ [Partial Dial]', '[Partial Dial] ─digit(n)→ itself', ' ─[number.isValid()]→ (◉)']),
          pre(['(●) → [Enrollment]', ' ─term started→ [Being Taught]', ' ─classes end→ [Final Exams]', ' ─closed→ (◉)', '[Enrollment] ─canceled→ (◉)', '[Being Taught]', ' ─student dropped→ (●)', '  ├[seminar size > 0]', '  │    → [Being Taught]', '  └[seminar size = 0]→ (◉)']),
          small('Dialing: Start has <b>entry</b> / start dial tone, <b>exit</b> / stop dial tone. Seminar: the circle after "student dropped" is a <b>junction</b>, not a start ‡.', 'في الاتصال: الـ Start فيه <b>entry</b> تشغّل الـ dial tone و <b>exit</b> توقفه. وفي الـ seminar: الدايرة بعد student dropped اسمها <b>junction</b> مش بداية ‡.')),

        pg(null, wq('w-car', 'Lab sheet', 'Car agency: the customer enters the car, the car\'s papers are reviewed, then the car is investigated. If the repair takes one day it is queued; if it is more than one day it is stored in the garage and moved to the queue when the repair day is today. After it is repaired it goes to customer check: if not satisfied it is queued, if satisfied it is released. Draw the state machine diagram.', ['Start, (Enter car) <b>Entered</b>, (Review paper) <b>Reviewed</b>, (investigate car) <b>Car investigated</b>.', '[num_of_days = 1] to <b>Queued</b>; [num_of_days > 1] to <b>Stored in Garage</b>, then [repair = 1 day] to Queued.', '(Repair) <b>Repaired</b>, (Review) <b>Customer Review</b>.', 'Not satisfied: back to Queued. Satisfied: <b>Released</b>, then the end.'].map(x => x.replace(' > ', ' &gt; ')))),

        pg(null, fig('se-9-car', 'Compare it with your drawing', 'قارنها برسمتك')),

        pg(null, fig('se-9-hotel', 'Make somebody wait, then help him', 'خلي حد يستنى، وبعدين حلها له')),

        pg(null,
          h2('Event over action', 'الـ event فوق والـ action تحت'),
          tb('1fr 1fr 62px', [['Transition', 'Event', 'Rooms'], ['Requested → Confirmed', 'room available', '-1'], ['Requested → On waiting list', 'no room / put on list', ' '], ['Waiting → Confirmed', 'room available', '-1'], ['Waiting → Canceled', 'customer gives up / remove from list', ' '], ['Confirmed → Canceled', 'customer cancels', '+1'], ['Confirmed → Used', 'customer moves in / none', ' '], ['Used → Archived', 'customer pays', '+1']], { ltr: true }),
          grow(), hand('Paying frees the room. Moving in does not take a new one.', 'الدفع بيفضّي الأوضة، والدخول مش بياخد أوضة جديدة.')),

        pg(null,
          h2('The microwave and the ATM', 'الميكروويف والـ ATM'),
          small('<b>Microwave.</b> Waiting → full power (600) or half power (300), and you can switch between them before the timer → Set time (the number stays there). <b>Door closed: Enabled</b> (\'Ready\'). <b>Door open: Disabled</b> (\'Waiting\'). Start → Operation. From Operation, open door → Disabled; cancel → Waiting.', '<b>الميكروويف</b>: من Waiting تختار <bdi dir="ltr">full (600)</bdi> أو <bdi dir="ltr">half (300)</bdi>، وينفع تبدل بينهم قبل الـ timer. وبعدها Set time. <b>الباب مقفول يبقى Enabled</b> ويكتب Ready، و<b>مفتوح يبقى Disabled</b> ويكتب Waiting. والـ start يودي لـ Operation. ومنها: لو فتحت الباب تروح Disabled، والـ cancel يرجع لـ Waiting.'),
          small('<b>ATM.</b> Reading card → Reading PIN → Choosing transaction → Performing transaction → Ejecting card → end.', '<b>الـ ATM</b> حالاته بالترتيب:<span class="ltr">Reading card → Reading PIN → Choosing transaction → Performing transaction → Ejecting card → end</span>'),
          ul(['Unreadable card, or Cancel while reading the PIN or choosing: <b>Ejecting card</b>.', '"Customer wants to do another": back to <b>Choosing</b>.', '<b>Too many invalid PINs:</b> straight to the end, <b>card retained</b>.'], ['كارت مش مقروء، أو cancel وقت الـ PIN أو الاختيار: يروح <b>Ejecting card</b>.', 'العميل عايز عملية تانية: يرجع <b>Choosing</b>.', '<b>الـ PIN غلط كتير</b>: على النهاية على طول و<b>الكارت بيتسحب</b>.'])),

        pg(t('The other diagrams', 'باقي الرسومات'),
          h1('Software, machines, folders', 'برامج وأجهزة وفولدرات'),
          tb('106px 1fr', [
            ['Communication', ['old name: collaboration. Like sequence, but focuses on the <b>relationships of objects</b> rather than time. Objects joined by <b>links</b>; order = <b>numbers on the messages</b>', 'اسمه القديم collaboration. زي الـ sequence بس بيركز على <b>علاقات الـ objects</b> مش الزمن. بينهم <b>links</b>، والترتيب <b>بأرقام الرسايل</b>']],
            ['Component', ['<b>dependencies among software components</b> and the artifacts that implement them (source, binary, executables, scripts, tables). Hidden behind an <b>interface</b>', '<b>اعتماد أجزاء السوفتوير</b> على بعضها والملفات اللي بتنفذها. وكل جزء مستخبي ورا <b>interface</b>']],
            ['Deployment', ['<b>which artifacts reside on which hardware</b> at run time, and the middleware between machines. A node is a <b>3D box</b>', '<b>أنهي ملف على أنهي جهاز</b> وقت التشغيل، والـ middleware بينهم. والـ node <b>صندوق 3D</b>']],
            ['Object', ['<b>instances instead of classes</b>: <code>mathStat:Department</code>, underlined. Useful for complicated, <b>recursive</b> relationships', 'فيه <b>instances بدل classes</b>، زي <code>mathStat:Department</code> وتحتها خط. مفيد للعلاقات المعقدة والـ <b>recursive</b>']],
            ['Package', ['a <b>collection of logically related UML elements</b>, drawn as a <b>file folder</b>. Dashed arrows = dependencies (UI to Ordering)', '<b>عناصر قريبة من بعض</b> في <b>فولدر</b>. والسهم المقطع dependency (من UI لـ Ordering)']]], { nohead: true })),

        pg(null,
          h2('Three rare ones', 'تلاتة نادرين'),
          tb('106px 1fr', [
            ['Composite structure', ['the <b>internal structure (parts and connectors)</b> of a structured classifier or collaboration, and its run-time instances', '<b>التركيب الداخلي</b> (parts و connectors)، وإزاي الـ instances بتتعاون وقت التشغيل']],
            ['Timing', ['a <b>special form of a sequence diagram</b> with the <b>axes reversed</b>: time from <b>left to right</b>, lifelines in compartments one above the other', '<b>نوع خاص من الـ sequence</b> و<b>المحاور معكوسة</b>: الزمن من <b>الشمال لليمين</b>، والـ lifelines فوق بعض']],
            ['Interaction overview', ['a <b>variant of the activity diagram</b> whose <b>nodes are interactions</b>. Messages and lifelines are hidden', '<b>نوع من الـ activity</b> بس <b>كل node فيه interaction</b>. والرسايل والـ lifelines مستخبيين']]], { nohead: true }),
          small('<b>Communication example</b>, process order:', '<b>مثال communication</b>، معالجة طلب:'),
          pre(['1: press()', '   Customer → :UI.FillButton', '2: fillOrder()', '   → :ProcessOrderControl', '3: setStatus()      → :Order', '4: updateQuantity() → :Product', '5: changeStatus() →:UI.OrderDetail']),
          small('<b>Timing example:</b> Printer (idle, receive data, printing) above PC (idle, processing, reporting), one time axis from 0 to 10.', '<b>مثال timing</b>: الـ Printer (idle و receive data و printing) فوق الـ PC (idle و processing و reporting)، على محور زمن واحد من 0 لـ 10.')),

        pg(null,
          h2('Their notation', 'الرموز بتاعتهم'),
          dr(S => html`<${S.Svg} h=${168} label="Component with a provided and a required interface; deployment nodes">
            <rect x="60" y="6" width="112" height="44" className="sev9-bx" /><path d="M150 12h14v16h-14zM146 15h8v4h-8zM146 21h8v4h-8z" className="sev9-bx" /><${S.Tx} x=${108} y=${34} t="Component" /><path d="M60 28H42" className="sev9-ln" /><circle cx="35" cy="28" r="7" className="sev9-bx" /><${S.Tx} x=${34} y=${58} t="provides" c="s" />
            <path d="M172 28H196M205 18a10 10 0 0 0 0 20" className="sev9-ln" /><${S.Tx} x=${216} y=${28} t="requires" e="start" c="s" />
            ${[[4, [':Web', 'Server']], [112, [':Application', 'Server']], [228, [':DB', 'Server']]].map(([x, s], j) => { const w = [56, 84, 56][j]; return html`<g key=${j}><path d=${`M${x} 100l10 -10h${w}v42l-10 10h-${w}zM${x} 100h${w}v42M${x + w} 100l10 -10`} className="sev9-bx" /><${S.Tx} x=${x + w / 2} y=${121} t=${s} c="s" /></g>`; })}
            <path d="M70 116H112M206 116H228" className="sev9-ln" /><${S.Tx} x=${91} y=${156} t="«RMI»" c="s" /><${S.Tx} x=${217} y=${156} t="«JDBC»" c="s" /></${S.Svg}>`),
          ul(['<b>Component:</b> rectangle with a small icon. Provided interface = <b>small circle</b>; required = <b>half circle</b> or a dashed arrow to it.', '<b>Deployment:</b> 3D boxes; the line carries the connection type. <b>Artifact</b> = a physical file on a node.', '<b>Composite structure:</b> a dashed ellipse for the collaboration (Enroll in Seminar), lines with role names to its parts.', '<b>Interaction overview:</b> activity symbols with frames <b>sd</b> (a drawn interaction) and <b>ref</b> (a reference to one).'], ['الـ <b>component</b>: مستطيل بأيقونة. اللي بيقدمه <b>دايرة صغيرة</b>، واللي محتاجه <b>نص دايرة</b> أو سهم مقطع.', 'الـ <b>deployment</b>: صناديق 3D، والخط عليه نوع الاتصال. والـ <b>artifact</b> ملف على جهاز.', 'الـ <b>composite structure</b>: ellipse مقطعة للتعاون (Enroll in Seminar)، وخطوط عليها role names للأجزاء.', 'الـ <b>interaction overview</b>: رموز activity ومعاها إطار <b>sd</b> لـ interaction مرسوم و <b>ref</b> لإشارة لواحد.'])),

        pg(null,
          h2('The question says ..., you draw ...', 'السؤال قال كذا، ترسم إيه؟'),
          tb('1fr 104px', [['If the question says', 'Diagram'], ...[['Actors and what the system offers them', 'Use case'], ['Flow of steps, decisions, parallel work', 'Activity'], ['Classes, attributes, inheritance', 'Class'], ['Messages in time order', 'Sequence'], ['Messages with numbers, links between objects', 'Communication'], ['Life of one object, events change it', 'State machine'], ['Which software is on which hardware', 'Deployment'], ['Software parts and interfaces', 'Component'], ['Instances at one moment', 'Object'], ['Folders of related classes', 'Package']]], { ltr: true }),
          grow(), small('‡ A DFD (listed in an older lab) is <b>not a UML diagram</b>. "Collaboration" is the old name of <b>communication</b>: behavioral, not structure as one deck says.', '‡ الـ DFD <b>مش من الـ UML</b> مع إن سكشن قديم عادده. والـ collaboration هو <b>communication</b>، ومكانه behavioral مش structure.')),

        pg(null, pencil(t('Which diagram?', 'أنهي رسمة؟'), 'Our scenes. Pick one.', 'المواقف من عندنا. اختار واحدة.'),
          html`<${Game} id="g-wh" ask=${['Look for the key word in the scene.', 'دوّر على الكلمة المهمة في الموقف.']} choices=${['Use case', 'Activity', 'Class', 'Sequence', 'State machine', 'Deployment']} scenes=${[
            { a: 4, en: 'A traffic light goes red, green, yellow.', ar: 'إشارة مرور بتبقى أحمر وأخضر وأصفر.', w: 'one object and its states.', wa: 'ده object واحد وحالاته.' },
            { a: 0, en: 'What can the librarian do in the system?', ar: 'الـ librarian يقدر يعمل إيه في السيستم؟', w: 'an actor and what the system offers.', wa: 'فيه actor والسيستم بيقدمله إيه.' },
            { a: 5, en: 'The web application runs on one server, the database on another.', ar: 'الموقع على سيرفر والـ database على سيرفر تاني.', w: 'software on hardware nodes.', wa: 'برامج على أجهزة.' },
            { a: 1, en: 'Pack the order and send the invoice at the same time, then close it.', ar: 'غلّف الطلب وابعت الفاتورة في نفس الوقت وبعدين اقفله.', w: 'steps with parallel work: fork and join.', wa: 'خطوات وشغل مع بعض: fork و join.' },
            { a: 3, en: 'The ATM asks the server, then the server asks the account.', ar: 'الـ ATM تسأل السيرفر، وبعدين السيرفر يسأل الحساب.', w: 'messages in time order.', wa: 'رسايل بترتيب الوقت.' },
            { a: 2, en: 'A manager is an employee; a team has many employees.', ar: 'الـ manager هو employee، والـ team فيه employees كتير.', w: 'inheritance and multiplicity between classes.', wa: 'وراثة وأرقام بين classes.' }]} />`),

        pg(t('Practice corner', 'ركن التدريب'), pq('p-asy', /does the sender NOT wait/)),

        pg(t('Bullet points', 'الخلاصة'), html`<${Bullets} items=${A ? ['الـ UML <b>لغة رسم</b> مش method. والرسومات <b>structural</b> (من غير زمن) و <b>behavioral</b>.', 'الـ <b>include</b> دايمًا وسهمه من الأساسي. والـ <b>extend</b> اختياري وسهمه للأساسي.', 'الـ <b>decision</b> طريق واحد، والـ <b>fork</b> كل الطرق، والـ <b>join</b> بيستنى الكل.', 'مربع الـ class: اسم، وبعده attributes، وبعده operations. والعلامات: <code>+</code> public و <code>#</code> protected و <code>-</code> private.', 'المعين عند <b>الكل</b>: فاضي aggregation، ومليان composition. والمثلث عند الـ <b>parent</b>.', 'الرقم بيعد الـ class اللي <b>جنبه</b>.', 'الـ sequence زمنه نازل: راس مليانة بتستنى، وراس مفتوحة لأ، والرد مقطع.', 'الـ state machine لـ <b>object واحد</b>: event على السهم والشرط بين قوسين مربعين.', '<b>اتدرب ترسم</b>: الـ ATM (use case و sequence)، والـ login، والباحثين، ومركز العربيات.'] : ['UML is a <b>graphical language</b>, not a method. Diagrams are <b>structural</b> (irrespective of time) or <b>behavioral</b>.', '<b>include</b>: always, arrow from the base. <b>extend</b>: optional, arrow to the base.', '<b>Decision</b> takes one path, <b>fork</b> starts all, <b>join</b> waits for all.', 'Class box: name, attributes, operations. <code>+</code> public, <code>#</code> protected, <code>-</code> private.', 'Diamond at the <b>whole</b>: empty = aggregation, filled = composition. Triangle at the <b>parent</b>.', 'A multiplicity counts the class <b>beside it</b>.', 'Sequence: time goes down; filled head waits, open head does not, return is dashed.', 'State machine: <b>one object</b>, events on the arrows, [guards].', '<b>Practise drawing:</b> the ATM, the login page, the researchers, the car agency.']} />`),

        pg(null, html`<div className="hf-end">
            <${H1}>${t('Put the pencil down.', 'سيب القلم بقى.')}</${H1}>
            <${P}>${t('Your state changed: from "I read UML" to "I draw UML".', 'الـ state بتاعتك اتغيرت: من "بقرا UML" لـ "برسم UML".')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [9], t: Date.now() } }}>${t('Take the Lecture 9 quiz', 'حل كويز المحاضرة 9')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 9, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 9, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}></div>`)
      ].map((x, i, all) => i === all.length - 1 ? Object.assign(x, { center: true }) : x);
    }
  };
})();
