// Head First chapter for Introduction to Computer Science Lecture 10 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Python 2 = LAB 8 (conditions and loops) + LAB 9 (functions). Every program was run with real Python 3; the visuals ic-py-* replay recorded runs. Lines marked ‡ are not on the slides; "ours" marks our own examples.
(function () {
  const H = window.HF; H.chapters.ics = H.chapters.ics || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-ics10')) {
    const s = document.createElement('style'); s.id = 'hf-css-ics10';
    s.textContent = `
.hfb .hf-ics10-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-ics10-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-ics10-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-ics10-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-ics10-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.45; }
.hfb .hf-ics10-num{ text-align:center; direction:ltr; }
.hfb .hf-ics10-tb code{ font-family:var(--mono); font-size:13px; font-variant-ligatures:none; background:none; padding:0; }
.hfb .hf-ics10-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-ics10-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; }
.hfb .hf-ics10-two b.t{ display:block; font:800 14.5px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); }
.hfb .hf-ics10-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-ics10-two p, .hf-ar .hf-ics10-two b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-ics10-py{ direction:ltr; text-align:left; border-radius:7px; overflow:hidden; border:1.5px solid var(--hf-line); }
.hfb .hf-ics10-src{ background:var(--hf-grey); padding:6px 9px; font:500 13px/1.42 var(--mono); color:var(--ink); font-variant-ligatures:none; }
.hfb .hf-ics10-src div, .hfb .hf-ics10-out div{ white-space:pre-wrap; overflow-wrap:anywhere; padding-left:2em; text-indent:-2em; min-height:1.42em; }
.hfb .hf-ics10-out{ background:#161B24; color:#E8EDF5; padding:5px 9px; font:500 13px/1.42 var(--mono); font-variant-ligatures:none; } .hfb .hf-ics10-out.bad{ color:#FF9C93; }
.hfb .hf-ics10-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:8px; background:var(--paper); }
.hfb .hf-ics10-tiles{ display:flex; flex-wrap:wrap; gap:6px; justify-content:center; direction:ltr; }
.hfb .hf-ics10-tiles button{ font:700 15px/1 var(--mono); min-width:38px; height:36px; padding:0 8px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-ics10-tiles button[aria-pressed="true"]{ background:#161B24; color:#E8EDF5; border-color:var(--hf-line); }
.hfb .hf-ics10-tiles button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-ics10-tiles button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-ics10-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:38px; } .hf-ar .hf-ics10-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-ics10-q pre{ margin:5px 0 2px; padding:5px 8px; border:0; border-left:3px solid var(--hf-k); border-radius:4px; background:var(--hf-grey); color:var(--ink); font:500 13px/1.4 var(--mono); white-space:pre-wrap; overflow-wrap:anywhere; font-variant-ligatures:none; direction:ltr; text-align:left; }
.hfb .hf-ics10-q code{ font-variant-ligatures:none; }
`;
    document.head.appendChild(s);
  }

  // a program and, under it, the screen with its real output
  const Rows = ({ s }) => s.split('\n').map((l, j) => { const pad = l.length - l.trimStart().length; return html`<div key=${j} style=${pad ? { marginLeft: pad + 'ch' } : null}>${l.trimStart() || ' '}</div>`; });
  const Py = ({ src, out, bad }) => html`<div className="hf-ics10-py hf-in">${src && html`<div className="hf-ics10-src"><${Rows} s=${src} /></div>`}${out && html`<div className=${'hf-ics10-out' + (bad ? ' bad' : '')}><${Rows} s=${out} /></div>`}</div>`;

  // Be Python: tap everything that reaches the screen
  function Predict({ id, src, tiles, ans, why }) {
    const ar = useAr(), [mine, setMine] = H.K.useSlot(id, []), [done, setDone] = H.K.useSlot(id + ':c', false), good = done && mine.length === ans.length && ans.every(x => mine.includes(x));
    return html`<div className="hf-ics10-game hf-in"><${Py} src=${src} />
      <div className="hf-ics10-tiles">${tiles.map(x => { const on = mine.includes(x); return html`<button key=${x} aria-pressed=${String(on)} className=${!done ? '' : on === ans.includes(x) ? (on ? 'ok' : '') : 'no'} onClick=${() => { setDone(false); setMine(on ? mine.filter(y => y !== x) : mine.concat(x)); }}>${x}</button>`; })}</div>
      <p className="hf-ics10-fb">${!done ? (ar ? 'اضغط على كل حاجة هتتطبع، وبعدها صحّح.' : 'Tap everything that is printed, then check.') : good ? H.K.T((ar ? 'صح! ' : 'Right! ') + (ar ? why[1] : why[0])) : (ar ? 'لسه. الأحمر يا إما زيادة يا إما ناقص.' : 'Not yet. A red tile is either extra or missing.')}</p>
      <div className="hf-row"><button className="hf-btn solid" disabled=${!mine.length} onClick=${() => setDone(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { setMine(ans.slice()); setDone(true); }}>${ar ? 'ورّيني' : 'Show me'}</button></div></div>`;
  }

  // Trace table by hand: i = 1, 4, 7 (our program, the one in the summary of the notes)
  const TR = [[1, ['0', '1', '4'], '1', 4], [4, ['4', '5', '8'], '5', 7], [7, ['7', '11', '12'], '12', 10]], LAST = ['12 7', '12 10', '22 13'];
  function TraceGame() {
    const ar = useAr(), [got, setGot] = H.K.useSlot('tr', 0), [bad, setBad] = H.K.useSlot('tr:b', null), fin = got === 3, end = got === 4;
    const opts = end ? [] : fin ? LAST : TR[got][1], right = fin ? '12 10' : end ? '' : TR[got][2];
    return html`<div className="hf-ics10-game hf-in"><${Py} src=${'i = 1\ns = 0\nwhile i < 10:\n  s += i\n  i += 3\nprint(s, i)'} out=${end ? '12 10' : ''} />
      <div className="hf-ics10-tb hf-ics10-num" style=${{ gridTemplateColumns: '1fr 1.5fr 1fr 1fr' }}><span className="h">i</span><span className="h">${'i < 10 ?'}</span><span className="h">new s</span><span className="h">new i</span>
        ${TR.map((r, j) => [html`<span key=${'a' + j} className="k">${j <= got ? r[0] : ' '}</span>`, html`<span key=${'b' + j}>${j <= got ? 'True' : ' '}</span>`, html`<span key=${'c' + j}><b>${j < got ? r[2] : j === got ? '?' : ' '}</b></span>`, html`<span key=${'d' + j}>${j < got ? r[3] : ' '}</span>`])}
        <span className="k">${got >= 3 ? '10' : ' '}</span><span>${got >= 3 ? 'False' : ' '}</span><span> </span><span> </span></div>
      ${!end && html`<div className="hf-ics10-tiles">${opts.map(o => html`<button key=${o} className=${bad === o ? 'no' : ''} onClick=${() => { if (o === right) { setGot(got + 1); setBad(null); } else setBad(o); }}>${o}</button>`)}</div>`}
      <p className="hf-ics10-fb">${end ? (ar ? 'تمام. الشرط بيقع لما i توصل 10، والـ 10 دي هي اللي بتتطبع.' : 'Done. The condition fails when i reaches 10, and that 10 is what print shows.') : bad != null ? (fin ? (ar ? 'لأ. إيه قيمة i اللي وقّعت الشرط؟' : 'No. Which value of i made the condition false?') : (ar ? 'لأ. الـ s الجديدة هي القديمة زائد i.' : 'No. The new s is the old s plus i.')) : fin ? (ar ? 'الـ loop خلصت. هيتطبع إيه؟' : 'The loop has ended. What does print show?') : (ar ? 'اختار قيمة s الجديدة.' : 'Pick the new value of s.')}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => { setGot(4); setBad(null); }}>${ar ? 'ورّيني الجدول' : 'Show the table'}</button><button className="hf-btn" disabled=${!got} onClick=${() => { setGot(0); setBad(null); }}>${ar ? 'امسح' : 'Clear'}</button></div></div>`;
  }

  H.chapters.ics[10] = {
    title: 'Python 2: Conditions, Loops and Functions', kicker: 'Chapter 10', run: 'conditions, loops, functions',
    ar: { title: 'بايثون 2: الشروط والـ Loops والـ Functions', kicker: 'الفصل 10', run: 'الشروط والـ loops والـ functions' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 10), arL = (window.AR && window.AR.ics && window.AR.ics.lectures && window.AR.ics.lectures[10]) || {}, Q = lec.quiz.concat(lec.extra || []), arQ = (arL.quiz || []).concat(arL.extra || []);
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without)
      const ask = (id, re, src) => { const i = Q.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<div className="hf-ics10-q"><${MCQ} id=${id} q=${Q[i]} why=${arQ[i]} /></div>`; };
      const mq = (id, re) => html`<${Box} kind="exam" title=${t('From the doctors\' labs', 'من معامل الدكاترة')}>${ask(id, re, true)}</${Box}>`, pq = (id, re) => html`<${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${ask(id, re, false)}</${Box}>`;
      const page = (el, sec) => ({ el, sec });
      const TB = ({ cols, rows, head, num }) => html`<div className=${'hf-ics10-tb hf-in' + (num ? ' hf-ics10-num' : '')} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((x, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(x)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-ics10-two hf-in"><div><b className="t">${T(a[0])}</b><p>${T(a[1])}</p></div><div><b className="t">${T(b[0])}</b><p>${T(b[1])}</p></div></div>`;
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const figp = (name, en, ar, sec) => page(html`<${Fig} name=${'ic-py-' + name} head=${t(en, ar)} />`, sec);
      return [
        page(html`
          <${H2}>${t('How this chapter works', 'إزاي تستخدم الفصل ده')}</${H2}>
          <${P}>${X('You will <b>be Python</b>. Read a short program, say what reaches the screen, then press the buttons and watch it run line by line.', 'هتبقى <b>انت بايثون</b>. اقرا برنامج صغير، وقول هيتطبع إيه، وبعدها اضغط الزراير وشوفه بيشتغل سطر سطر.')}</${P}>
          <${Box} kind="brain">${S('You tell a friend: "If it rains take the umbrella, else take the hat. Keep walking <b>while</b> the light is green." How many decisions did you just write? How many loops?', 'قلت لصاحبك: "لو بتمطر خد الشمسية، وإلا خد الكاب. وامشي <b>طول ما</b> الإشارة خضرا." كده كتبت كام قرار؟ وكام loop؟')}</${Box}>
          <${Talk} who="dev">${X('One decision and one loop. So I already speak Python?', 'قرار واحد و loop واحدة. يعني أنا بتكلم بايثون أصلًا؟')}</${Talk}>
          <${Talk} who="interp" flip=${true}>${X('Almost. I am strict about colons and spaces.', 'تقريبًا. بس أنا بدقّق في النقطتين والمسافات.')}</${Talk}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open"><div className="hf-chap"><span className="n">10</span><span className="t">${t('conditions, loops, functions', 'الشروط والـ loops والـ functions')}</span></div></div>
          <${H1}>${t('If, Again, and On Demand', 'لو، وتاني، ولما أناديك')}</${H1}>
          <${P}>${X('This chapter is <b>LAB 8</b> (conditions and loops) and <b>LAB 9</b> (functions).', 'الفصل ده هو <b>LAB 8</b> (الشروط والـ loops) و <b>LAB 9</b> (الـ functions).')}</${P}>
          <${Box} kind="relax">${S('No past paper we have asks Python. But it is lab work and an objective of this year\'s course, and the <b>logic</b> is the same as the flowchart and pseudocode questions of Lecture 8, which come in every final.', 'مفيش ولا امتحان من اللي معانا سأل في بايثون. بس هو شغل المعمل وهدف من أهداف كورس السنة دي، <b>والتفكير</b> هو نفس تفكير أسئلة الـ flowchart والـ pseudocode في المحاضرة 8، ودي بتيجي في كل final.')}</${Box}>
          <${Hand}>${t('a "sequence" was Chapter 9. Now: choose and repeat.', 'اللي فات كان خطوات ورا بعض. دلوقتي هنختار ونكرر.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Six ways to compare', 'ست طرق للمقارنة')}</${H2}>
          <${Def}>${X('Python supports the usual <b>logical conditions</b> from mathematics. A condition is a comparison whose result is <code>True</code> or <code>False</code>.', 'لغة بايثون بتفهم <b>شروط الرياضة</b> العادية. والشرط هو مقارنة نتيجتها يا إما <code>True</code> يا إما <code>False</code>.')}</${Def}>
          <${TB} head=${true} cols="1.7fr 1fr 1fr" rows=${[A ? ['الشرط', 'بايثون', 'مع 33 و 200'] : ['Condition', 'Python', 'a=33, b=200'], ['Equals', '<code>a == b</code>', 'False'], ['Not equals', '<code>a != b</code>', 'True'], ['Less than', '<code>a &lt; b</code>', 'True'], ['Less than or equal to', '<code>a &lt;= b</code>', 'True'], ['Greater than', '<code>a &gt; b</code>', 'False'], ['Greater than or equal to', '<code>a &gt;= b</code>', 'False']].map(r => r.map(x => '<bdi>' + x + '</bdi>'))} />
          ${S('Conditions are used in several ways, most commonly in <b>"if statements" and loops</b>.', 'الشروط بنستخدمها في كذا مكان، وأشهرهم <b>الـ if والـ loops</b>.')}`, t('Conditions', 'الشروط')),

        figp('compare', 'Change a and b', 'غيّر الرقمين'),

        page(html`
          <${Box} kind="watch">${S('One <code>=</code> <b>stores</b> a value in a variable. Two <code>==</code> <b>ask</b> if two values are equal. Writing <code>if a = b:</code> is a syntax error ‡.', 'علامة <code>=</code> واحدة <b>بتخزّن</b> قيمة. وعلامتين <code>==</code> <b>بيسألوا</b> هل القيمتين متساويين. لو كتبت <code>if a = b:</code> هيطلع syntax error ‡.')}</${Box}>
          ${pq('p-syn', /Which line gives a syntax error/)}`),

        page(html`
          <${H2}>${t('The if statement', 'جملة الـ if')}</${H2}>
          <${P}>${X('Four parts: the word <code>if</code>, a condition, a colon <code>:</code>, then the <b>indented</b> statements. They run only when the condition is true.', 'أربع أجزاء: كلمة <code>if</code>، والشرط، ونقطتين <code>:</code>، وبعدهم السطور <b>الداخلة لجوه</b>. السطور دي بتتنفذ بس لو الشرط صح.')}</${P}>
          <${Py} src=${'a = 33\nb = 200\nif b > a:\n  print("b is greater than a")'} out="b is greater than a" />
          <${Hand} arrow="up">${t('200 is greater than 33, so the line runs', 'الـ 200 أكبر من 33، فالسطر اتنفذ')}</${Hand}>
          <${Talk} who="dev">${X('And if b were 10?', 'ولو b كانت 10؟')}</${Talk}>
          <${Talk} who="interp" flip=${true}>${X('I skip the line and print nothing.', 'هنط السطر ومش هطبع حاجة.')}</${Talk}>`, t('if', 'الـ if')),

        page(html`
          <${H2}>${t('Spaces that mean something', 'مسافات ليها معنى')}</${H2}>
          <${Def}>${X('Python relies on <b>indentation</b> (whitespace at the beginning of a line) to define <b>scope</b> in the code. Other programming languages often use <b>curly-brackets</b> for this purpose.', 'لغة بايثون بتعتمد على الـ <b>indentation</b>، يعني المسافة الفاضية في أول السطر، عشان تحدد الـ <b>scope</b>. لغات تانية بتستخدم الأقواس <bdi dir="ltr">{ }</bdi> للغرض ده.')}</${Def}>
          <${Py} src=${'a = 33\nb = 200\nif b > a:\nprint("b is greater than a")'} out=${"IndentationError: expected an indented block after 'if' statement on line 3"} bad=${true} />
          <${Hand} red=${true} arrow="up">${t('line 4 must start with spaces', 'السطر الرابع لازم يبدأ بمسافة')}</${Hand}>
          ${S('The slides use 2 spaces in some examples and 4 in others. Both work, but all lines of the same block must have the same indentation ‡.', 'السلايدات مرة بتدخل مسافتين ومرة أربعة، والاتنين شغالين. المهم سطور نفس الـ block تبقى داخلة بنفس العدد ‡.')}`),

        page(html`${mq('q-ind', /if b > a:|if b &gt; a:/)}`),

        page(html`
          <${H2}>${t('elif: "then try this one"', 'الـ elif: "طب جرب دي"')}</${H2}>
          ${S('<code>elif</code> is Python\'s way of saying <b>"if the previous conditions were not true, then try this condition"</b>.', 'كلمة <code>elif</code> معناها: <b>لو الشروط اللي فاتت طلعت غلط، جرب الشرط ده</b>.')}
          <${Py} src=${'a = 33\nb = 33\nif b > a:\n  print("b is greater than a")\nelif a == b:\n  print("a and b are equal")'} out="a and b are equal" />
          <${H2}>${t('else: everything left over', 'الـ else: كل اللي فاضل')}</${H2}>
          ${S('<code>else</code> catches anything which isn\'t caught by the preceding conditions. It has <b>no condition</b> of its own.', 'كلمة <code>else</code> بتمسك أي حالة محدش من الشروط اللي قبلها مسكها. <b>وملهاش شرط</b> بتاعها.')}
          <${Box} kind="watch">${S('Only <b>one</b> branch of a chain runs: the first one whose condition is true. The rest are not even tested ‡. So the <b>order</b> of the tests matters.', 'السلسلة كلها بيتنفذ منها <b>فرع واحد بس</b>: أول واحد شرطه صح. والباقي مش بيتبص عليه أصلًا ‡. عشان كده <b>الترتيب</b> مهم.')}</${Box}>`, t('elif and else', 'الـ elif والـ else')),

        page(html`
          <${Py} src=${'a = 200\nb = 33\nif b > a:\n  print("b is greater than a")\nelif a == b:\n  print("a and b are equal")\nelse:\n  print("a is greater than b")'} out="a is greater than b" />
          <${Hand} arrow="up">${t('both conditions are not true: go to else', 'الشرطين غلط: نروح للـ else')}</${Hand}>
          ${S('You can also have an <code>else</code> <b>without</b> the <code>elif</code>:', 'وممكن تكتب <code>else</code> <b>من غير</b> أي <code>elif</code>:')}
          <${Py} src=${'if b > a:\n  print("b is greater than a")\nelse:\n  print("b is not greater than a")'} out="b is not greater than a" />`),

        figp('chain-1', 'Try the three pairs', 'جرّب التلات حالات'),

        page(html`
          ${pq('p-80', /for x = 80/)}`),

        page(html`
          <${H2}>${t('Short hand if', 'الـ short hand if')}</${H2}>
          ${S('Only <b>one statement</b> to execute? Put it on the same line as the if.', 'عندك <b>جملة واحدة</b> بس هتتنفذ؟ اكتبها على نفس سطر الـ if.')}
          <${Py} src=${'a = 200\nb = 33\nif a > b: print("a is greater than b")'} out="a is greater than b" />
          <${H2}>${t('Short hand if ... else', 'الـ short hand if ... else')}</${H2}>
          ${S('One statement for if and one for else, all on the same line:', 'جملة للـ if وجملة للـ else في سطر واحد:')}
          <${Py} src=${'print("A") if a > b else print("B")'} />
          <${TB} cols="1fr 1fr 1fr" num=${true} head=${true} rows=${[['1', '2', '3'], ['statement', 'if condition', 'else other statement']]} />
          ${S('Read it from the middle: test the condition first. True: do the left one. False: do the right one.', 'ابدأ القراية من النص: شوف الشرط الأول. لو صح نفّذ اللي على الشمال، ولو غلط نفّذ اللي على اليمين.')}`),

        page(html`${mq('q-sh', /print\("A"\) if/)}
          <${Hand}>${t('2 is not greater than 330', 'الـ 2 مش أكبر من 330')}</${Hand}>`),
        page(html`
          <${H2}>${t('and, or, not', 'الـ and والـ or والـ not')}</${H2}>
          ${S('Three logical operators. With <code>a = 200, b = 33, c = 500</code>:', 'تلات logical operators. مع القيم <code>a = 200, b = 33, c = 500</code>:')}
          <${Py} src=${'if a > b and c > a:\n  print("Both conditions are True")'} out="Both conditions are True" />
          ${S('<b>and</b> combines conditional statements: <b>both</b> parts must be true.', 'الـ <b>and</b> بتجمع شرطين، ولازم <b>الاتنين</b> يبقوا صح.')}
          <${Py} src=${'if a > b or a > c:\n  print("At least one of the conditions is True")'} out="At least one of the conditions is True" />
          ${S('<b>or</b> also combines: <b>at least one</b> part must be true. 200 > 500 is false, but 200 > 33 is enough.'.replace(/ > /g, ' &gt; '), 'الـ <b>or</b> كمان بتجمع، بس كفاية <b>واحد على الأقل</b>. الـ 200 مش أكبر من 500، بس أكبر من 33 وده كفاية.')}
          ${S('With <code>a = 33, b = 200</code>, <b>not</b> <b>reverses the result</b>:', 'والـ <b>not</b> <b>بتعكس النتيجة</b>. هنا <code>a = 33, b = 200</code>:')}
          <${Py} src=${'if not a > b:\n  print("a is NOT greater than b")'} out="a is NOT greater than b" />`, t('Logic', 'الـ and والـ or')),

        figp('logic', 'Switches and a lamp', 'مفاتيح ولمبة'),

        page(html`
          <${Box} kind="pencil">${S('<code>a = 200, b = 33, c = 500</code>. True or False?', 'القيم <code>a = 200, b = 33, c = 500</code>. صح ولا غلط؟')}</${Box}>
          <${Sort} id="tf" bins=${[['T', 'True'], ['F', 'False']]} items=${[['a > b and c > a', 0], ['a > b and b > c', 1], ['a > c or c > b', 0], ['b > a or a > c', 1], ['not a > b', 1], ['not b > a', 0], ['a != b and not a == c', 0], ['a <= b or b >= c', 1]].map(([s, v]) => ['<bdi dir="ltr"><code>' + s.replace(/</g, '&lt;').replace(/>/g, '&gt;') + '</code></bdi>', v])} />
          <${Hand}>${t('(our own exercise)', '(تمرين من عندنا)')}</${Hand}>`),

        page(html`
          <${H2}>${t('The full truth table', 'جدول الحالات كله')}</${H2}>
          <${TB} num=${true} head=${true} cols="1fr 1fr 1.2fr 1.2fr 1fr" rows=${[['A', 'B', 'A and B', 'A or B', 'not A'], ['True', 'True', '<b>True</b>', 'True', 'False'], ['True', 'False', 'False', 'True', 'False'], ['False', 'True', 'False', 'True', 'True'], ['False', 'False', 'False', '<b>False</b>', 'True']]} />
          <${Hand}>${t('and has one True row. or has one False row.', 'الـ and ليها صف واحد صح، والـ or ليها صف واحد غلط.')}</${Hand}>
          <${H2}>${t('pass: an empty box', 'الـ pass: مكان فاضي')}</${H2}>
          <${P}>${X('if statements <b>cannot be empty</b>. If for some reason you have one with no content, put in the <code>pass</code> statement to avoid getting an error.', 'جملة الـ if <b>مينفعش تبقى فاضية</b>. لو لسه معندكش كود تكتبه، حط <code>pass</code> عشان ميطلعش error.')}</${P}>
          <${Py} src=${'a = 33\nb = 200\nif b > a:\n  pass'} />
          <${Hand} arrow="up">${t('it runs and prints nothing', 'بيشتغل ومش بيطبع حاجة')}</${Hand}>`),

        page(html`
          <${H2}>${t('An if inside an if', 'الـ if جوه if')}</${H2}>
          <${P}>${X('You can have if statements <b>inside</b> if statements. This is called <b>nested if</b> statements.', 'ممكن تحط if <b>جوه</b> if تانية، وده اسمه <b>nested if</b>.')}</${P}>
          <${Py} src=${'num = 5\nif num > 0:\n    print("The number is positive.")\nelse:\n    if num < 0:\n        print("The number is negative.")\n    else:\n        print("The number is zero.")'} out="The number is positive." />
          ${S('5 is greater than 0, so the inner if is <b>never reached</b>. A negative number or 0 enters the outer <code>else</code>, and there the inner if decides.', 'الـ 5 أكبر من صفر، فالـ if الجوانية <b>محدش وصلها</b>. الرقم السالب أو الصفر بيدخل الـ <code>else</code> البرانية، والـ if الجوانية هي اللي بتفرّق بينهم.')}`),

        figp('chain-2', 'Send in 5, then -3, then 0', 'جرّب التلات أرقام'),

        page(html`
          <${H2}>${t('Two loops', 'نوعين من الـ loops')}</${H2}>
          <${P}>${X('Python has <b>two primitive loop commands</b>: <b>while</b> loops and <b>for</b> loops.', 'في بايثون <b>نوعين loops أساسيين</b>: الـ <b>while</b> والـ <b>for</b>.')}</${P}>
          <${Def}>${X('With the <code>while</code> loop we can execute a set of statements <b>as long as a condition is true</b>.', 'الـ <code>while</code> بتكرر مجموعة سطور <b>طول ما الشرط صح</b>.')}</${Def}>
          <${Py} src=${'i = 1\nwhile i < 6:\n  print(i)\n  i += 1'} out=${'1\n2\n3\n4\n5'} />
          ${S('<code>i += 1</code> means <code>i = i + 1</code>. The condition is tested <b>before</b> each round. If it is false at the start, the body does not run at all ‡.', 'السطر <code>i += 1</code> معناه زود واحد على <code>i</code>. والشرط بيتشاف <b>قبل</b> كل لفة، ولو غلط من الأول السطور مش هتتنفذ ولا مرة ‡.')}`, t('while', 'الـ while')),

        figp('while', 'Watch i climb to 6', 'شوف i وهي بتوصل 6'),

        page(html`
          <${H2}>${t('The same run as a table', 'نفس التشغيل في جدول')}</${H2}>
          <${TB} num=${true} head=${true} cols="0.6fr 1fr 1.1fr 1.3fr" rows=${[['i', 'i &lt; 6 ?', 'printed', 'after i += 1'], ['1', 'True', '1', '2'], ['2', 'True', '2', '3'], ['3', 'True', '3', '4'], ['4', 'True', '4', '5'], ['5', 'True', '5', '6'], ['6', 'False', 'loop ends', 'not executed']]} />
          ${S('6 is <b>not</b> printed, because 6 < 6 is false. After the loop, i is <b>6</b>.'.replace('6 < 6', '6 &lt; 6'), 'الـ 6 <b>مش</b> بتتطبع لأن الشرط بقى غلط. وبعد الـ loop قيمة <code>i</code> بتفضل <b>6</b>.')}
          <${Box} kind="watch">${S('Remember to <b>increment i</b>, or else the loop will continue <b>forever</b>.', 'متنساش <b>تزود i</b> جوه الـ loop، وإلا هتفضل تلف <b>للأبد</b>.')}</${Box}>
          <${Talk} who="interp">${X('1, 1, 1, 1, 1... please add i += 1.', 'واحد، واحد، واحد... زوّد i بالله عليك.')}</${Talk}>`),

        page(html`
          <${H2}>${t('Trace it yourself', 'تتبعها بنفسك')}</${H2}>
          <${TraceGame} />`),
        page(html`
          <${H2}>${t('Stop, or just skip', 'اقف، ولا نط بس')}</${H2}>
          <${Two} a=${A ? ['الـ break', 'بتوقف <b>الـ loop كلها</b> حتى لو شرط الـ while لسه صح.'] : ['break', 'We can <b>stop the loop</b> even if the while condition is true.']} b=${A ? ['الـ continue', 'بتوقف <b>اللفة الحالية</b> بس، وتكمل مع اللي بعدها.'] : ['continue', 'We can stop the <b>current iteration</b>, and continue with the next.']} />
          <${Py} src=${'i = 1\nwhile i < 6:\n  print(i)\n  if (i == 3):\n    break\n  i += 1'} out=${'1\n2\n3'} />
          <${Hand} arrow="up">${t('3 is printed first, then the loop stops', 'الـ 3 اتطبعت الأول، وبعدها وقفنا')}</${Hand}>`, t('break and continue', 'الـ break والـ continue')),

        page(html`
          <${Py} src=${'i = 0\nwhile i < 6:\n  i += 1\n  if i == 3:\n    continue\n  print(i)'} out=${'1\n2\n4\n5\n6'} />
          ${S('Only 3 is skipped. Look closely: i starts at <b>0</b>, and <code>i += 1</code> comes <b>before</b> the test. That is why 6 is printed, and why the loop does not get stuck.', 'الـ 3 بس هي اللي اتنطت. بص كويس: <code>i</code> بتبدأ من <b>0</b>، والزيادة مكتوبة <b>قبل</b> الشرط. عشان كده الـ 6 اتطبعت، والـ loop مش بتعلّق.')}
          <${Box} kind="watch">${S('If the increment came <b>after</b> <code>continue</code>, i would stay 3 forever ‡.', 'لو الزيادة مكتوبة <b>بعد</b> الـ <code>continue</code>، كانت <code>i</code> هتفضل 3 للأبد ‡.')}</${Box}>`),

        figp('wstop-2', 'continue, line by line', 'الـ continue سطر سطر'),

        page(html`${mq('q-cont', /What is printed, in order/)}`),

        page(html`
          <${Box} kind="pencil">${S('In the lab example print came <b>before</b> the test. Here it comes <b>after</b>. What reaches the screen?', 'في مثال المعمل الطباعة كانت <b>قبل</b> الشرط. هنا هي <b>بعده</b>. إيه اللي هيتطبع؟')}</${Box}>
          <${Predict} id="pr1" src=${'i = 1\nwhile i <= 6:\n  if i == 3:\n    break\n  print(i)\n  i += 1'} tiles=${['1', '2', '3', '4', '5', '6']} ans=${['1', '2']} why=${['When i is 3 the loop stops before print. With continue (and the increment before it) you would get 1 2 4 5 6.', 'لما <code>i</code> بقت 3 وقفنا قبل الطباعة. ومع continue (والزيادة قبلها) الناتج كان هيبقى <bdi dir="ltr">1 2 4 5 6</bdi>.']} />`),

        page(html`
          <${H2}>${t('while ... else', 'الـ while مع else')}</${H2}>
          <${P}>${X('With the else statement we can run a block of code <b>once when the condition no longer is true</b>.', 'مع الـ else بننفذ سطور <b>مرة واحدة لما الشرط يبقى غلط</b>.')}</${P}>
          <${Py} src=${'i = 1\nwhile i < 6:\n  print(i)\n  i += 1\nelse:\n  print("i is no longer less than 6")'} out=${'1\n2\n3\n4\n5\ni is no longer less than 6'} />
          ${S('After 5 is printed, i becomes 6, the condition is false and the message is printed.', 'بعد ما طبع 5 بقت <code>i</code> بـ 6، فالشرط وقع والرسالة اتطبعت.')}
          ${S('<b>Watch it:</b> if the loop is left by <code>break</code>, its else is <b>skipped</b>, exactly as with for ‡.', '<b>خلي بالك</b>: لو خرجت بـ <code>break</code>، الـ else <b>مش هتتنفذ</b>، زي الـ for بالظبط ‡.')}`),

        page(html`
          <${H2}>${t('The for loop', 'الـ for loop')}</${H2}>
          <${Def}>${X('A <code>for</code> loop is used for <b>iterating over a sequence</b> (that is either a list, a tuple, a dictionary, a set, or a string).', 'الـ <code>for</code> بتمشي على <b>sequence</b> عنصر عنصر. والـ sequence دي: list أو tuple أو dictionary أو set أو string.')}</${Def}>
          <${Py} src=${'fruits = ["apple", "banana", "cherry"]\nfor x in fruits:\n  print(x)'} out=${'apple\nbanana\ncherry'} />
          ${S('The statements run <b>once for each item</b>. No counter and no increment are needed.', 'السطور بتتنفذ <b>مرة لكل عنصر</b>. ومش محتاج عداد ولا تزوده بنفسك.')}
          ${S('It is less like the for of other languages, and works more like an <b>iterator method</b> of object-orientated languages.', 'هي مش شبه الـ for في اللغات التانية، هي أقرب للـ <b>iterator method</b> في اللغات الـ object-oriented.')}`, t('for', 'الـ for')),

        page(html`
          <${Fireside} sub=${t('while and for argue about who should repeat things', 'الـ while والـ for بيتخانقوا مين أحق بالتكرار')} />
          <${Chat} names=${['while', 'for']} lines=${A ? [[0, 'أنا بلف <b>طول ما الشرط صح</b>.'], [1, 'وأنا بلف <b>مرة لكل عنصر</b>.'], [0, 'مش لازم أعرف العدد من الأول.'], [1, 'وأنا مش محتاج حد يزوّد العداد.'], [0, 'مرة نسيوا يزوّدوا <code>i</code>، ولسه بلف لحد دلوقتي.'], [1, 'محصلتش معايا. العناصر بتخلص، فبقف.']]
            : [[0, 'I repeat <b>as long as a condition is true</b>.'], [1, 'I run <b>once for each item</b>.'], [0, 'I do not need to know the count first.'], [1, 'And I need nobody to increase a counter.'], [0, 'Someone forgot i += 1 once. I am still running.'], [1, 'My items end, so I end.']]} />
          <${Hand}>${t('condition: while. items or a known count: for.', 'فيه شرط؟ while. فيه عناصر أو عدد معروف؟ for.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Where you put break matters', 'مكان الـ break بيفرق')}</${H2}>
          ${S('We can stop the loop <b>before it has looped through all the items</b>. Print, then test:', 'ممكن نوقف الـ loop <b>قبل ما نخلص العناصر</b>. لو طبعنا الأول وبعدها الشرط:')}
          <${Py} src=${'for x in fruits:\n  print(x)\n  if x == "banana":\n    break'} out=${'apple\nbanana'} />
          ${S('Test, then print:', 'لو الشرط الأول وبعدها الطباعة:')}
          <${Py} src=${'for x in fruits:\n  if x == "banana":\n    break\n  print(x)'} out="apple" />`),

        page(html`${mq('q-app', /^What is printed\?fruits = \["apple"/)}`),

        page(html`
          <${H2}>${t('continue in a for loop', 'الـ continue مع الـ for')}</${H2}>
          ${S('<b>continue</b> stops the current iteration and goes on with the next item. banana is skipped, cherry is still printed:', 'الـ <b>continue</b> بتنط العنصر الحالي بس. كلمة banana مش هتتطبع لكن cherry هتتطبع عادي:')}
          <${Py} src=${'for x in fruits:\n  if x == "banana":\n    continue\n  print(x)'} out=${'apple\ncherry'} />
          <${H2}>${t('A string is a sequence too', 'الـ string كمان sequence')}</${H2}>
          <${P}>${X('A string is a sequence of characters, so for takes one character at a time.', 'الـ string عبارة عن حروف ورا بعض، فالـ for بتاخد حرف حرف.')}</${P}>
          <${Py} src=${'for x in "CS":\n  print(x)'} out=${'C\nS'} />
          <${Hand}>${t('(our example)', '(مثال من عندنا)')}</${Hand}>`),

        page(html`
          <${H2}>${t('range(): repeat n times', 'الـ range()‎: كرر عدد مرات')}</${H2}>
          <${Def}>${X('To loop <b>a specified number of times</b> we use <code>range()</code>. It returns a sequence of numbers, <b>starting from 0 by default</b>, <b>increments by 1 (by default)</b>, and ends at a specified number.', 'عشان نكرر <b>عدد مرات محدد</b> بنستخدم <code>range()</code>. بترجّع أرقام ورا بعض، <b>بتبدأ من 0</b> لو محددتش بداية، <b>وبتزيد 1</b> لو محددتش الزيادة، وبتقف عند رقم معين.')}</${Def}>
          <${TB} num=${true} head=${true} cols="1.35fr 1.7fr 0.6fr" rows=${[['Call', 'Values', 'Count'], ['<code>range(6)</code>', '0 1 2 3 4 5', '6'], ['<code>range(2, 6)</code>', '2 3 4 5', '4'], ['<code>range(2, 30, 3)</code>', '2 5 8 11 ... 26 29', '10'], ['<code>range(4, 0, -1)</code>', '4 3 2 1', '4'], ['<code>range(4, 0)</code>', 'none (empty) ‡', '0']]} />
          <${Box} kind="watch">${S('<b>range(6) is not the values of 0 to 6, but the values 0 to 5.</b> The end number is never included.', 'الـ <code>range(6)</code> مش من 0 لـ 6، دي <b>من 0 لـ 5</b>. رقم النهاية عمره ما بيدخل.')}</${Box}>`, 'range()'),

        figp('range', 'Build your own range', 'اعمل الـ range بتاعتك'),

        page(html`
          <${TB} head=${true} cols="1fr 1.4fr" rows=${A ? [['الجزء', 'معناه'], ['start', 'أول رقم (لو مكتبتوش يبقى 0)'], ['stop', 'بنقف قبله على طول'], ['step', 'الزيادة (لو مكتبتهاش تبقى 1)، وممكن تبقى سالب عشان نعد لتحت']] : [['Part', 'Meaning'], ['start', 'the first value (0 by default)'], ['stop', 'we end before it'], ['step', 'the increment (1 by default); it can be negative to count down']]} />
          <${Predict} id="pr2" src=${'for n in range(10, 0, -3):\n  print(n)'} tiles=${['10', '9', '7', '4', '3', '1', '0', '-2']} ans=${['10', '7', '4', '1']} why=${['10, 7, 4, 1. The next one, -2, passes the stop value 0.', 'القيم هي <bdi dir="ltr">10 7 4 1</bdi>. واللي بعدها <bdi dir="ltr">-2</bdi> عدّت رقم النهاية.']} />`),

        page(html`${mq('q-last', /last number printed by this loop/)}`),
        page(html`
          <${H2}>${t('for ... else', 'الـ for مع else')}</${H2}>
          <${P}>${X('The <code>else</code> of a for loop is executed <b>when the loop is finished</b>.', 'الـ <code>else</code> مع الـ for بتتنفذ <b>لما الـ loop تخلص</b>.')}</${P}>
          <${Py} src=${'for x in range(6):\n  print(x)\nelse:\n  print("Finally finished!")'} out=${'0\n1\n2\n3\n4\n5\nFinally finished!'} />
          <${Box} kind="watch">${S('The else block will <b>NOT</b> be executed if the loop is stopped by a <b>break</b> statement.', 'الـ else <b>مش</b> هتتنفذ لو الـ loop وقفت بـ <b>break</b>.')}</${Box}>
          <${Talk} who="interp">${X('else means "nobody broke me".', 'الـ else هنا معناها "محدش كسرني".')}</${Talk}>`, t('for: else, nested, pass', 'الـ for: else و nested و pass')),

        page(html`${mq('q-fe', /if x == 3:/)}`),

        page(html`
          <${H2}>${t('A loop inside a loop', 'الـ loop جوه loop')}</${H2}>
          <${P}>${X('The slide: the "inner loop" will be executed one time for each iteration of the "outer loop". Read it as: for <b>each</b> outer item, the inner loop runs <b>completely</b>.', 'السلايد بتقول إن الـ inner loop بتتنفذ مرة مع كل لفة من الـ outer loop. اقراها كده: مع <b>كل</b> لفة بره، الجوانية بتلف <b>كلها</b> من الأول للآخر.')}</${P}>
          <${Py} src=${'adj = ["red", "big", "tasty"]\nfruits = ["apple", "banana", "cherry"]\n\nfor x in adj:\n  for y in fruits:\n    print(x, y)'} />
          <${TB} num=${true} head=${true} cols="1fr 1fr 1fr" rows=${[['x = red', 'x = big', 'x = tasty'], ['red apple', 'big apple', 'tasty apple'], ['red banana', 'big banana', 'tasty banana'], ['red cherry', 'big cherry', 'tasty cherry']]} />
          <${Hand}>${t('3 outer × 3 inner = 9 prints. Read each column down.', 'اقرا كل عمود لتحت: 3 في 3 يبقى 9 سطور.')}</${Hand}>`),

        figp('more-3', 'Nine lines from two loops', 'تسع سطور من اتنين loop'),

        page(html`
          <${H2}>${t('pass, again', 'الـ pass تاني')}</${H2}>
          <${P}>${X('for loops <b>cannot be empty</b> either. No content yet? Put in <code>pass</code> to avoid getting an error.', 'الـ for كمان <b>مينفعش تبقى فاضية</b>. معندكش كود لسه؟ حط <code>pass</code> عشان ميطلعش error.')}</${P}>
          <${Py} src=${'for x in [0, 1, 2]:\n  pass'} />
          <${Hand} arrow="up">${t('three rounds, no output', 'تلات لفات ومفيش ناتج')}</${Hand}>
          <${Match} id="kw" left=${['break', 'continue', 'pass', 'else']} right=${A ? ['مش بتعمل حاجة، بس بتمنع الـ error', 'بتتنفذ لما الـ loop تخلص لوحدها', 'بتخرج من الـ loop كلها', 'بتنط اللفة الحالية بس'] : ['does nothing, but avoids an error', 'runs when the loop finishes by itself', 'leaves the whole loop', 'skips the current round only']} answer=${[2, 3, 0, 1]} />`),

        page(html`
          <${H2}>${t('LAB 8: squares of a list', 'المعمل LAB 8: مربعات list')}</${H2}>
          ${S('Turn every item of [1, 2, 3, 4] into its square, using loops.', 'المطلوب: كل رقم في الـ list يتحول لمربعه، باستخدام loops.')}
          <${Py} src=${'x = [1, 2, 3, 4]\ny = []\nfor i in x:\n    y.append(pow(i, 2))\nprint(y)'} out="[1, 4, 9, 16]" />
          <${Py} src=${'x = [1, 2, 3, 4]\ny = []\nindex = 0\nwhile index < len(x):\n    y.append(pow(x[index], 2))\n    index += 1\nprint(y)'} out="[1, 4, 9, 16]" />
          ${S('Empty list, visit each item, <code>append</code> its square. <b>for</b> takes the item itself; <b>while</b> needs an index, <code>len(x)</code> and <code>index += 1</code>.', 'بنبدأ بـ list فاضية، ونضيف مربع كل رقم بـ <code>append</code>. الـ <b>for</b> بتاخد الرقم نفسه، والـ <b>while</b> محتاجة index و <code>len(x)</code> وتزود بإيدك.')}`, 'LAB 8'),

        page(html`${mq('q-sq', /Which line completes it/)}`),

        page(html`
          <${H2}>${t('Every star shape, one idea', 'كل أشكال النجوم بفكرة واحدة')}</${H2}>
          <${Two} a=${A ? ['الـ loop البرانية', 'بتعمل <b>الصفوف</b>.'] : ['Outer loop', 'makes the <b>rows</b>.']} b=${A ? ['الـ loop الجوانية', 'بتعمل <b>نجوم الصف الواحد</b>.'] : ['Inner loop', 'makes the <b>stars of one row</b>.']} />
          <${Py} src=${'rows = int(input("Enter the number of rows: "))\nk = 1\nfor i in range(rows):\n    for j in range(k):\n        print("* ", end="")\n    k = k + 1\n    print()'} out=${'Enter the number of rows: 4\n*\n* *\n* * *\n* * * *'} />
          ${S('<code>end=""</code> stays on the same line. An empty <code>print()</code> goes to a new line. k starts at 1 and grows by 1, so the rows have 1, 2, 3, 4 stars.', 'الـ <code>end=""</code> بتخليك على نفس السطر، والـ <code>print()</code> الفاضية بتنزل سطر. و <code>k</code> بتبدأ بـ 1 وتزيد 1، فالنجوم بتطلع 1 وبعدها 2 وبعدها 3 وبعدها 4.')}`),

        figp('stars-2', 'Shape 2: decreasing', 'الشكل التاني: بيقل'),

        page(html`
          ${S('<code>range(rows, i, -1)</code> has <b>rows - i</b> values. For rows = 4 and i = 0, 1, 2, 3 that is 4, 3, 2, 1 stars.', 'الـ <code>range(rows, i, -1)</code> عدد أرقامها هو الصفوف ناقص <code>i</code>. مع 4 صفوف النجوم بتطلع 4 وبعدها 3 وبعدها 2 وبعدها 1.')}
          ${mq('q-star', /Which inner loop is right/)}`),

        figp('stars-3', 'Shape 3: shifted to the right', 'الشكل التالت: مزقوق لليمين'),

        page(html`
          <${H2}>${t('Shape 3 has two inner loops', 'الشكل التالت فيه اتنين loop جوه')}</${H2}>
          <${TB} num=${true} head=${true} cols="1fr 1.6fr 1.6fr" rows=${[['i', 'spaces: rows - i', 'stars: i'], ['4', '0', '4'], ['3', '1', '3'], ['2', '2', '2'], ['1', '3', '1']]} />
          ${S('The first prints the spaces, the second prints the stars. Here <code>end=" "</code> adds one more space after each star.', 'الأولى بتطبع المسافات والتانية بتطبع النجوم. وهنا <code>end=" "</code> بتزود مسافة كمان بعد كل نجمة.')}
          <${Box} kind="brain">${S('The <b>assignment</b>: a right star pyramid. The user enters the maximum number of stars on one line. For 4: 1, 2, 3, 4, 3, 2, 1. How many outer loops do you need? Think, then turn the page.', 'الـ <b>assignment</b>: هرم نجوم يمين. المستخدم بيدخل أكبر عدد نجوم في السطر. مع 4 النجوم بتزيد لحد 4 وترجع تقل لـ 1. محتاج كام loop برانية؟ فكّر وبعدها اقلب الصفحة.')}</${Box}>
          <${Talk} who="dev">${X('One that grows, one that shrinks: two.', 'واحدة بتزيد وواحدة بتقل، يبقى اتنين.')}</${Talk}>`),

        figp('stars-4', 'Assignment: right star pyramid', 'الـ assignment: هرم النجوم'),

        page(html`
          <${H2}>${t('Reading the pyramid', 'نفهم الهرم')}</${H2}>
          <${UL} items=${A ? ['الجزء الأول بيطبع من 1 لـ 4 نجوم.', 'الجزء التاني بيطبع <code>i - 1</code> نجمة، يعني 3 وبعدها 2 وبعدها 1. كده <b>الصف الكبير ميتكررش</b>.', 'آخر لفة (لما <code>i</code> تبقى 1) بتطبع صفر نجوم، سطر فاضي بس.'] : ['The first part prints 1 up to 4 stars.', 'The second part counts down with <code>i - 1</code> stars, so 3, 2, 1: <b>the widest row is not repeated</b>.', 'Its last round (i = 1) prints 0 stars, only an empty line.']} />
          <${Dumb} qa=${A ? [['السلايد كاتبة <code>print("\\r")</code> في آخر كل صف؟', 'أيوه، والـ shell عندهم طالع فيه سطر فاضي بين الصفوف. إحنا كاتبين <code>print()</code> عشان الشكل يطلع زي المطلوب ‡.'], ['ليه السلايدات حاطة <code>;</code> بعد الـ input؟', 'لغة بايثون مش محتاجاها، فمكتبناهاش ‡.']]
            : [['The slide ends each row with print("\\r")?', 'Yes, and its shell shows an empty line between the rows. We use <code>print()</code>, which gives the shape the assignment asks for ‡.'], ['Why is there a ; after the input lines on the slides?', 'Python does not need it, so we left it out ‡.']]} />
          <${Hand}>${t('any star question: how many in row i?', 'أي سؤال نجوم: الصف رقم i فيه كام نجمة؟')}</${Hand}>`),
        page(html`
          <${H2}>${t('Functions: code on demand', 'الـ functions: كود لما تناديه')}</${H2}>
          <${Def}>${X('A <b>function</b> is a block of code which <b>only runs when it is called</b>. You can pass data, known as <b>parameters</b>, into a function. A function can <b>return data</b> as a result.', 'الـ <b>function</b> هي block كود <b>مش بيشتغل غير لما تناديه</b>. ممكن تديها داتا اسمها <b>parameters</b>، وممكن <b>ترجّعلك نتيجة</b>.')}</${Def}>
          <${Py} src=${'def my_function():\n  print("Hello from a function")\nmy_function()'} out="Hello from a function" />
          <${UL} items=${A ? ['عشان <b>تعمل</b> function استخدم كلمة <code>def</code>. التعريف لوحده مش بيطبع حاجة.', 'عشان <b>تناديها</b> اكتب اسمها وبعده قوسين: <code>my_function()</code>.'] : ['<b>Create</b> it with the <code>def</code> keyword. Defining alone prints nothing: the slide shows an empty shell.', '<b>Call</b> it with the function name followed by parenthesis: <code>my_function()</code>.']} />
          <${Hand}>${t('def is the recipe. The call is the cooking. (ours)', 'الـ def هي الوصفة، والنداء هو الطبخ (تشبيه من عندنا)')}</${Hand}>`, t('Functions', 'الـ functions')),

        figp('fn-1', 'Three calls, one function', 'تلات نداءات و function واحدة'),

        page(html`
          <${H2}>${t('Parameter or argument?', 'الـ parameter ولا الـ argument؟')}</${H2}>
          ${S('Both terms can be used for the same thing: information that are passed into a function. Exactly:', 'الكلمتين ممكن يتقالوا على نفس الحاجة: المعلومات اللي بتدخل الـ function. بس الفرق الدقيق:')}
          <${Two} a=${A ? ['الـ parameter', 'الـ variable اللي جوه القوسين في <b>سطر التعريف</b>.'] : ['Parameter', 'the variable listed inside the parentheses in the function <b>definition</b>.']} b=${A ? ['الـ argument', 'القيمة اللي بتتبعت للـ function لما <b>تتنادى</b>.'] : ['Argument', 'the value that is sent to the function when it is <b>called</b>.']} />
          <${Py} src=${'def my_function(fname, lname):\n  print(fname + " " + lname)\n\nmy_function("Ali", "Ahmed")'} out="Ali Ahmed" />
          ${S('Arguments are specified after the function name, <b>inside the parentheses</b>. Add as many as you want, just separate them with a <b>comma</b>.', 'الـ arguments بتتكتب بعد الاسم <b>جوه القوسين</b>. حط أي عدد، بس افصل بينهم بـ <b>comma</b>.')}
          <${Hand}>${t('Parameter = in the Plan. Argument = the Actual value. (ours)', 'التعريف: parameter، والنداء: argument')}</${Hand}>`),

        page(html`
          <${H2}>${t('Count your arguments', 'عِد الـ arguments')}</${H2}>
          <${P}>${X('By default, a function must be called with the <b>correct number</b> of arguments. If it expects 2, call it with 2: <b>not more, and not less</b>.', 'لازم تنادي الـ function <b>بالعدد المظبوط</b>. لو مستنية 2 يبقى تبعت 2، <b>لا أكتر ولا أقل</b>.')}</${P}>
          <${Py} src=${'my_function("Ali")'} out=${"TypeError: my_function() missing 1 required positional argument: 'lname'"} bad=${true} />
          <${Py} src=${'my_function("Ali", "Ahmed", "Omer")'} out=${'TypeError: my_function() takes 2 positional arguments but 3 were given'} bad=${true} />
          <${Hand}>${t('(the second one is our own run)', '(التانية إحنا اللي شغلناها)')}</${Hand}>
          <${Talk} who="interp">${X('Read my errors. I even name the missing one: lname.', 'اقرا الـ errors بتاعتي. ده أنا بقولك مين الناقص بالاسم.')}</${Talk}>`),

        page(html`
          <${H2}>${t('Three ways to be flexible', 'تلات طرق للمرونة')}</${H2}>
          ${S('<b>*args:</b> you do not know how many arguments will come? Add a <code>*</code> before the parameter name. The function receives a <b>tuple</b>.', 'الـ <b>*args</b>: مش عارف هيتبعت كام argument؟ حط <code>*</code> قبل اسم الـ parameter، والـ function هتستلم <b>tuple</b>.')}
          <${Py} src=${'def my_function(*kids):\n  print("The youngest child is " + kids[2])\n\nmy_function("Ali", "Omer", "Ahmed")'} out="The youngest child is Ahmed" />
          ${S('<b>Keyword arguments:</b> send them as <i>key = value</i>, and the <b>order does not matter</b>.', 'الـ <b>keyword arguments</b>: ابعت الاسم ومعاه القيمة، وساعتها <b>الترتيب مش مهم</b>.')}
          <${Py} src=${'def my_function(child3, child2, child1):\n  print("The youngest child is " + child3)\n\nmy_function(child1 = "Ali", child2 = "Ahmed", child3 = "Omer")'} out="The youngest child is Omer" />`, t('Arguments', 'الـ arguments')),

        page(html`
          ${S('<b>Default parameter value:</b> if we call the function without argument, it uses the default value.', 'الـ <b>default value</b>: لو ناديت من غير argument، الـ function بتستخدم القيمة المكتوبة في التعريف.')}
          <${Py} src=${'def my_function(country = "Egypt"):\n  print("I am from " + country)\n\nmy_function("Sweden")\nmy_function("India")\nmy_function()\nmy_function("Brazil")'} out=${'I am from Sweden\nI am from India\nI am from Egypt\nI am from Brazil'} />
          <${Box} kind="watch">${S('The index starts from <b>0</b>: <code>kids[2]</code> is the <b>third</b> argument, not the second.', 'العد بيبدأ من <b>0</b>: يعني <code>kids[2]</code> هي القيمة <b>التالتة</b>، مش التانية.')}</${Box}>
          <${Hand}>${t('= in the definition: default. = in the call: keyword.', 'اليساوي في التعريف: default، وفي النداء: keyword')}</${Hand}>`),

        figp('args-2', '*args, keyword, default', 'الـ *args والـ keyword والـ default'),

        page(html`${mq('q-kids', /def my_function\(\*kids\)/)}`),

        page(html`${mq('q-eg', /third call print/)}`),

        page(html`
          <${H2}>${t('Send a list', 'ابعت list')}</${H2}>
          ${S('You can send any data type of argument (string, number, list, dictionary etc.), and it will be treated as the <b>same data type inside the function</b>. A List is still a List when it arrives.', 'ممكن تبعت أي نوع (string أو number أو list أو dictionary)، وهيفضل <b>نفس النوع جوه الـ function</b>. الـ list هتوصل list.')}
          <${Py} src=${'def my_function(food):\n  for x in food:\n    print(x)\n\nfruits = ["apple", "banana", "cherry"]\n\nmy_function(fruits)'} out=${'apple\nbanana\ncherry'} />
          <${H2}>${t('pass, the third time', 'الـ pass للمرة التالتة')}</${H2}>
          ${S('Function definitions <b>cannot be empty</b>. No content yet? Put in <code>pass</code> to avoid getting an error.', 'تعريف الـ function <b>مينفعش يبقى فاضي</b>. لسه مكتبتش الكود؟ حط <code>pass</code>.')}
          <${Py} src=${'def myfunction():\n  pass'} />`, t('List, return, pass', 'الـ list والـ return والـ pass')),

        page(html`
          <${H2}>${t('return: give it back', 'الـ return: رجّع النتيجة')}</${H2}>
          <${P}>${X('To let a function <b>return a value</b>, use the <code>return</code> statement.', 'عشان الـ function <b>ترجّع قيمة</b> استخدم <code>return</code>.')}</${P}>
          <${Py} src=${'def my_function(x):\n  return 5 * x\n\nprint(my_function(3))\nprint(my_function(5))\nprint(my_function(9))'} out=${'15\n25\n45'} />
          <${Two} a=${A ? ['الـ return', 'بتسلّم القيمة <b>للي نادى</b>: يطبعها أو يخزّنها أو يحسب بيها.'] : ['return', 'hands the value back <b>to the caller</b>, who may print it, store it or use it in a sum.']} b=${A ? ['الـ print', 'بتعرض القيمة على الشاشة <b>وبس</b>.'] : ['print', '<b>only shows</b> the value on the screen.']} />
          <${Box} kind="watch">${S('When Python reaches <code>return</code>, the function <b>ends at once</b>. Lines after it do not run ‡.', 'أول ما نوصل للـ <code>return</code> الـ function <b>بتخلص فورًا</b>، وأي سطر بعدها مش هيتنفذ ‡.')}</${Box}>`),

        figp('fn-3', 'Follow the value back', 'امشي ورا القيمة وهي راجعة'),

        page(html`
          <${Interview} title=${t('Tonight\'s guest: a function without return', 'ضيف الليلة: function من غير return')} sub=${t('our own example, not the lab\'s', 'المثال من عندنا، مش من المعمل')} lines=${A ? [['المذيع', 'بتعملي إيه بالظبط؟'], ['الـ function', 'باخد رقم وبضربه في 2.'], ['المذيع', 'جميل. والناتج راح فين؟'], ['الـ function', 'الناتج؟ حسبته... وضاع.'], ['المذيع', 'طب إيه اللي وصل للي نادى؟'], ['الـ function', 'وصله <code>None</code> ‡. محدش قالي أرجّع حاجة.']]
            : [['Host', 'What exactly do you do?'], ['twice', 'I take a number and multiply it by 2.'], ['Host', 'Lovely. And where is the result?'], ['twice', 'The result? I calculated it... and lost it.'], ['Host', 'So what does your caller get?'], ['twice', '<code>None</code> ‡. Nobody told me to return anything.']]} />
          <${Py} src=${'def twice(x):\n  x * 2\n\nprint(twice(4))'} out="None" />
          <${Hand} red=${true} arrow="up">${t('write: return x * 2', 'الصح نكتب return قبل الحسبة')}</${Hand}>`),
        page(html`
          <${H2}>${t('LAB 9: even numbers', 'المعمل LAB 9: الأرقام الزوجية')}</${H2}>
          ${S('Print the even numbers from a given list, using functions.', 'المطلوب: نطبع الأرقام الزوجية من list، باستخدام functions.')}
          <${Py} src=${'def is_even_num(x):\n    enum = []\n    for n in x:\n        if n % 2 == 0:\n            enum.append(n)\n    return enum\nprint(is_even_num([1, 2, 3, 4, 5, 6, 7, 8, 9]))'} out="[2, 4, 6, 8]" />
          ${S('<code>n % 2 == 0</code> means the <b>remainder</b> of dividing by 2 is 0. The function collects the even items in a new list.', 'الشرط <code>n % 2 == 0</code> معناه إن <b>باقي القسمة</b> على 2 صفر. وبنجمع الزوجي في list جديدة.')}
          <${Box} kind="watch">${S('<code>return</code> comes <b>after</b> the loop ends. Look at its indentation: under <code>for</code>, not inside it.', 'الـ <code>return</code> <b>بعد</b> ما الـ loop تخلص. بص على المسافة: تحت الـ <code>for</code> مش جواها. لو دخلت جوه هترجع بدري وغلط.')}</${Box}>`, 'LAB 9'),

        page(html`${mq('q-even', /def is_even_num/)}`),

        page(html`
          <${H2}>${t('LAB 9: the calculator (1)', 'المعمل LAB 9: الـ calculator (الجزء الأول)')}</${H2}>
          ${S('Receive two numbers and an operation (+, -, *, /) and show the result <b>using functions</b>. One function per operation, and each <b>returns</b> its result.', 'بناخد رقمين وعملية <bdi dir="ltr">(+, -, *, /)</bdi> ونعرض الناتج <b>باستخدام functions</b>. كل عملية ليها function <b>بترجّع</b> الناتج.')}
          <${Py} src=${'num1 = float(input("Enter first number: "))\nnum2 = float(input("Enter second number: "))\nop = input("Enter operation you want to apply: ")\ndef add(n1, n2):\n    return n1 + n2\ndef sub(n1, n2):\n    return n1 - n2\ndef mul(n1, n2):\n    return n1 * n2\ndef div(n1, n2):\n    return n1 / n2'} />
          <${Hand}>${t('float() is why 4 is shown as 4.0', 'الـ float()‎ هي سبب إن الـ 4 بتظهر 4.0')}</${Hand}>`),

        page(html`
          <${H2}>${t('The calculator (2): choose', 'الـ calculator (الجزء التاني): الاختيار')}</${H2}>
          <${Py} src=${'if (op == \'+\'):\n    print(num1, "+", num2, "=", add(num1, num2))\nelif (op == \'-\'):\n    print(num1, "-", num2, "=", sub(num1, num2))\nelif (op == \'*\'):\n    print(num1, "*", num2, "=", mul(num1, num2))\nelif (op == \'/\'):\n    print(num1, "/", num2, "=", div(num1, num2))\nelse:\n    print("Wrong choice! please try again")'} out="4.0 + 6.0 = 10.0" />
          <${Hand} arrow="up">${t('the user typed 4, then 6, then +', 'كتبنا 4 و 6 وعلامة الجمع')}</${Hand}>
          ${S('Any other symbol reaches <code>else</code>. Dividing by 0 is not handled in the lab: Python stops with <code>ZeroDivisionError</code> ‡.', 'أي علامة تانية بتوصل للـ <code>else</code>. والقسمة على صفر المعمل مش عامل حسابها: بايثون بتقف بـ <code>ZeroDivisionError</code> ‡.')}`),

        page(html`
          <${H2}>${t('Exam problems, in Python', 'مسائل امتحانات بـ بايثون')}</${H2}>
          ${S('The papers asked these as a <b>flowchart and pseudocode</b> (2021/22: flowchart and C++ code), never as Python. The steps are the same, so it is good practice.', 'الامتحانات طلبت المسائل دي <b>flowchart و pseudocode</b> (وفي <bdi dir="ltr">2021/22</bdi> كانت flowchart و <bdi dir="ltr">C++</bdi>)، ومجتش بايثون. بس الخطوات واحدة، فالتدريب مفيد.')}
          <${H3}>${t('Exam 2025/26: average of 3 quizzes for N students', 'امتحان 25/26: متوسط 3 quizzes لعدد N طلبة')}</${H3}>
          <${Py} src=${'n = int(input("Number of students: "))\nfor i in range(n):\n    q1 = float(input("Quiz1: "))\n    q2 = float(input("Quiz2: "))\n    q3 = float(input("Quiz3: "))\n    avg = (q1 + q2 + q3) / 3\n    print("Average =", avg)\n    if avg >= 20:\n        print("Passed")\n    else:\n        print("Failed")'} />
          ${S('Test: 1 student with 18, 20, 25. The sum is 63, 63 / 3 = <b>21.0</b>, so <b>Passed</b>.', 'التجربة: طالب واحد درجاته 18 و 20 و 25. المجموع 63، ومتوسطه <b>21.0</b>، يبقى <b>Passed</b>.')}`, t('Exam corner', 'ركن الامتحان')),

        page(html`
          <${H3}>${t('Exam 2022/23: N factorial, tested with N = 6', 'امتحان 22/23: الـ factorial، والتجربة مع 6')}</${H3}>
          <${Py} src=${'n = int(input("N = "))\nf = 1\nfor i in range(1, n + 1):\n    f = f * i\nprint("N! =", f)'} out=${'N = 6\nN! = 720'} />
          <${TB} num=${true} head=${true} cols="1fr 1fr 1fr 1fr 1fr 1fr 1.2fr" rows=${[['i', '1', '2', '3', '4', '5', '6'], ['f', '1', '2', '6', '24', '120', '720']]} />
          <${Box} kind="brain">${S('Why <code>n + 1</code> and not <code>n</code>? What would <code>range(1, n)</code> give for 6?', 'ليه <code>n + 1</code> مش <code>n</code>؟ ولو كتبنا <code>range(1, n)</code> الناتج كان هيبقى كام مع 6؟')}</${Box}>
          <${Reveal} id="w-fact">${S('The stop value is never included. <code>range(1, 6)</code> ends at 5, so f would be only <b>120</b>.', 'رقم النهاية مش بيدخل. الـ <code>range(1, 6)</code> آخرها 5، فالناتج كان هيبقى <b>120</b> بس.')}</${Reveal}>`),

        page(html`
          <${H3}>${t('Exam 2021/22: Tall or Short', 'امتحان 21/22: مين Tall ومين Short')}</${H3}>
          ${S('"Tall" if the height is 175 or more, "Short" if less, an error message if it is zero or less. Write it on paper first.', 'لو الطول 175 أو أكتر يبقى Tall، ولو أقل Short، ولو صفر أو أقل رسالة error. اكتبها على ورقة الأول.')}
          <${Reveal} id="w-tall"><${Py} src=${'h = float(input("Height in cm: "))\nif h <= 0:\n    print("Error")\nelif h >= 175:\n    print("Tall")\nelse:\n    print("Short")'} out=${'Height in cm: 175\nTall'} /><${Gap} h=${6} />${S('The error case is tested <b>first</b>. If it came last, a height of 0 would already be caught by "Short". 174 gives Short.', 'حالة الـ error <b>الأول</b>. لو سبناها للآخر، الصفر هيتحسب Short قبل ما نوصلها. والـ 174 بتطلع Short.')}</${Reveal}>
          <${Box} kind="pencil">${S('Also write by hand: squares (for and while), the three star shapes and the pyramid, the calculator, the even numbers. These are the lab programs.', 'اكتب بإيدك كمان: المربعات بالـ for وبالـ while، وأشكال النجوم التلاتة والهرم، والـ calculator، والأرقام الزوجية. دي برامج المعمل.')}</${Box}>`),

        page(html`
          <${Bullets} items=${A ? ['المقارنات ستة. علامة <code>=</code> بتخزّن، و <code>==</code> بتسأل.', 'بعد النقطتين السطور <b>تدخل لجوه</b>، وإلا <code>IndentationError</code>.', 'فرع <b>واحد</b> بس من if و elif و else بيتنفذ ‡.', 'الـ <b>and</b> عايزة الاتنين، والـ <b>or</b> واحد على الأقل، والـ <b>not</b> بتعكس.', 'الـ <b>while</b> بتلف طول ما الشرط صح، والـ <b>for</b> مرة لكل عنصر.', 'الـ <code>range(6)</code> من 0 لـ 5.', 'الـ <b>break</b> بتخرج من الـ loop، والـ <b>continue</b> بتنط لفة، والـ else بتتنط مع break.', 'النجوم: البرانية للصفوف، والجوانية للنجوم.', 'الـ parameter في التعريف، والـ argument في النداء.', 'الـ <b>return</b> بترجّع، والـ <b>print</b> بتعرض بس.', 'أي block فاضي محتاج <code>pass</code>.']
            : ['Six comparisons. <code>=</code> stores, <code>==</code> asks.', 'After a colon the lines are <b>indented</b>, or you get an <code>IndentationError</code>.', 'Only <b>one</b> branch of if / elif / else runs ‡.', '<b>and</b>: both. <b>or</b>: at least one. <b>not</b>: reverses.', '<b>while</b>: as long as a condition is true. <b>for</b>: once for each item.', '<code>range(6)</code> is 0 to 5.', '<b>break</b> leaves the loop, <b>continue</b> skips one round, and break also skips the else.', 'Stars: outer loop for rows, inner loop for stars.', 'Parameter: in the definition. Argument: in the call.', '<b>return</b> gives back, <b>print</b> only shows.', 'An empty block needs <code>pass</code>.']} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('return', 'النهاية')}</${H1}>
            <${P}>${t('The chapter ends here and hands you back to the site.', 'الفصل خلص، وبيرجّعك للموقع.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [10], t: Date.now() } }}>${t('Take the Lecture 10 quiz', 'حل كويز المحاضرة 10')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 10, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 10, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
