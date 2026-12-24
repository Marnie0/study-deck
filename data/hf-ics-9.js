// Head First chapter for Introduction to Computer Science Lecture 9 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Python 1: first programs, data types, strings (index, slice, methods, escape), numbers and conversion, the math functions, two formulas as programs, lists and dictionaries.
// Every fact and program comes from the lecture's notes (‡ = not in the slides or labs, or a corrected lab line); scenarios marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.ics = H.chapters.ics || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-ics9')) {
    const s = document.createElement('style'); s.id = 'hf-css-ics9';
    s.textContent = `
.hfb .hf-ics9-io{ direction:ltr; text-align:left; border:1.5px solid var(--hf-line); border-radius:7px; overflow:hidden; font-variant-ligatures:none; }
.hfb .hf-ics9-io pre{ margin:0; padding:6px 9px; font:500 13.5px/1.45 var(--mono); white-space:pre; color:var(--ink); background:var(--hf-grey); }
.hfb .hf-ics9-io pre.o{ background:var(--paper); border-top:1.5px solid var(--hf-line); font-weight:700; }
.hfb .hf-ics9-io pre.x{ color:var(--hf-red); }
.hfb .hf-ics9-io p{ margin:0; padding:4px 9px 0; border-top:1.5px solid var(--hf-line); font:700 12.5px/1.2 var(--body); color:var(--graphite); } .hfb .hf-ics9-io p + pre.o{ border-top:0; padding-top:2px; }
.hf-ar .hf-ics9-io p{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-ics9-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-ics9-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; } .hfb .hf-ics9-tb code{ font-family:var(--mono); }
.hfb .hf-ics9-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-ics9-tb > span.k{ font:700 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-ics9-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.45; }
.hfb .hf-ics9-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-ics9-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-ics9-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-ics9-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-ics9-two p{ margin:0; font-size:13.5px; line-height:1.32; color:var(--ink); } .hf-ar .hf-ics9-two p{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.52; }
.hfb .hf-ics9-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:i9; }
.hfb .hf-ics9-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.34; color:var(--ink); counter-increment:i9; }
.hfb .hf-ics9-ol li::before{ content:counter(i9); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12.5px/19px var(--body); text-align:center; }
.hf-ar .hf-ics9-ol li{ padding-left:0; padding-right:26px; line-height:1.55; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-ics9-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-ics9-flow{ display:grid; justify-items:center; gap:3px; direction:ltr; font:700 14px/1 var(--body); color:var(--ink); }
.hfb .hf-ics9-flow span{ border:2px solid var(--hf-k); padding:9px 22px; background:var(--paper); } .hfb .hf-ics9-flow span.ov{ border-radius:999px; } .hfb .hf-ics9-flow span.pg{ transform:skewX(-16deg); } .hfb .hf-ics9-flow span.pg em{ display:block; font-style:normal; transform:skewX(16deg); } .hfb .hf-ics9-flow i{ font-style:normal; color:var(--hf-k); }
.hfb .hf-ics9-ch{ display:grid; direction:ltr; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-ics9-ch span{ text-align:center; font:700 13.5px/1.7 var(--mono); color:var(--graphite); min-width:0; } .hfb .hf-ics9-ch span.c{ font-size:19px; color:var(--ink); background:var(--hf-grey); border-block:1px solid var(--hf-line); }
.hfb .hf-ics9-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:8px; background:var(--paper); }
.hfb .hf-ics9-tabs{ display:flex; gap:4px; direction:ltr; }
.hfb .hf-ics9-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-ics9-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-ics9-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-ics9-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-ics9-pick{ display:grid; gap:5px; direction:ltr; }
.hfb .hf-ics9-pick button{ font:700 14px/1.2 var(--mono); min-height:36px; padding:4px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:left; }
.hfb .hf-ics9-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); } .hfb .hf-ics9-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-ics9-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:42px; } .hf-ar .hf-ics9-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-ics9-q .hf-mcq pre{ margin:5px 0; padding:5px 8px; font:500 13px/1.4 var(--mono); white-space:pre; background:var(--hf-grey); border-radius:5px; font-variant-ligatures:none; }
.hfb .hf-ics9-q .hf-mcq .hf-opts code{ font:600 12.5px/1.3 var(--mono); overflow-wrap:anywhere; font-variant-ligatures:none; } .hfb .hf-ics9-q .hf-mcq .q code, .hfb .hf-ics9-q .hf-why code{ font-family:var(--mono); font-size:.92em; }
`;
    document.head.appendChild(s);
  }

  // "Be Python": say what each line prints; one small program at a time
  const SLI = { pre: ['s = "COMPUTER"'], items: [
    { c: 'print(s[0:4])', o: ['COMPU', 'COMP', 'OMPU'], a: 1, en: 'positions 0, 1, 2, 3. Position 4 is not included.', ar: 'الأماكن 0 و 1 و 2 و 3. ومكان 4 مش محسوب.' },
    { c: 'print(s[3:5])', o: ['PU', 'PUT', 'MP'], a: 0, en: 'P is at 3 and U is at 4. T is at 5, so it stays out.', ar: 'حرف P في 3 و U في 4. أما T ففي 5، يعني بره.' },
    { c: 'print(s[-3:])', o: ['TE', 'PUT', 'TER'], a: 2, en: 'from -3 to the end: T, E, R.', ar: 'من <bdi dir="ltr">-3</bdi> لحد الآخر: آخر تلات حروف.' },
    { c: 'print(s[:-1])', o: ['COMPUTE', 'COMPUTER', 'OMPUTER'], a: 0, en: 'the end is -1, the last character, and the end is not included.', ar: 'النهاية <bdi dir="ltr">-1</bdi> يعني آخر حرف، والنهاية مش محسوبة.' },
    { c: 'print(s[-4:-2])', o: ['UTE', 'PU', 'UT'], a: 2, en: '-4 is U, -3 is T, and -2 is not included.', ar: 'مكان <bdi dir="ltr">-4</bdi> هو U، و <bdi dir="ltr">-3</bdi> هو T، و <bdi dir="ltr">-2</bdi> مش محسوب.' }] };
  const LIS = { pre: ['x = [10, 20, 30]'], items: [
    { c: 'x.append(40)\nprint(len(x))', o: ['3', '4', '40'], a: 1, en: 'one item was added at the end.', ar: 'عنصر واحد اتضاف في الآخر.' },
    { c: 'x.insert(1, 15)\nprint(x[1], x[2])', o: ['15 20', '20 30', '15 30'], a: 0, en: '15 takes index 1, and 20 moves to index 2.', ar: 'الـ 15 خدت مكان 1، والـ 20 اتزحزحت لمكان 2.' },
    { c: 'x.append([1, 2])\nprint(len(x))', o: ['5', '3', '4'], a: 2, en: 'append puts the whole list in as one item ‡', ar: 'الـ append دخّلت القايمة كلها كعنصر واحد ‡' },
    { c: 'x.extend([1, 2])\nprint(len(x))', o: ['5', '4', '3'], a: 0, en: 'extend adds the two elements one by one.', ar: 'الـ extend زوّدت العنصرين واحد واحد.' },
    { c: 'x.remove(20)\nprint(x[1])', o: ['20', '30', '10'], a: 1, en: 'after 20 goes, 30 moves to index 1.', ar: 'بعد ما 20 اتشالت، الـ 30 بقت في مكان 1.' },
    { c: 'x.pop(0)\nprint(x)', o: ['[10, 20]', '[10, 30]', '[20, 30]'], a: 2, en: 'pop(0) removes the item at index 0.', ar: 'الـ pop شالت العنصر اللي في مكان 0.' }] };
  function BePython({ id, d }) {
    const ar = useAr(), T = H.K.T, [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {});
    const it = d.items[k], p = pick[k], right = d.items.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-ics9-game hf-in">
      <div className="hf-ics9-tabs" role="group" aria-label="Programs">${d.items.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Program ' + (j + 1)}>${j + 1}</button>`)}</div>
      <div className="hf-ics9-io"><pre>${d.pre.concat(it.c).join('\n')}</pre></div>
      <div className="hf-ics9-pick">${it.o.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === it.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-ics9-fb">${p == null ? (ar ? 'إنت الـ Python دلوقتي: هتطبع إيه؟' : 'You are Python now. What do you print?') : T(ar ? (p === it.a ? 'صح! ' : 'مش دي. ') + it.ar : (p === it.a ? 'Right: ' : 'Not that one: ') + it.en)}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % d.items.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>
        <button className="hf-btn" onClick=${() => { const n = {}; d.items.forEach((x, j) => { n[j] = x.a; }); setPick(n); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button>
        ${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / ${d.items.length}</bdi></span>`}</div></div>`;
  }

  H.chapters.ics[9] = {
    title: 'Python 1: Basics, Strings, Numbers, Lists and Dictionaries', kicker: 'Chapter 9', run: 'python 1',
    ar: { title: 'أساسيات Python: strings وأرقام و lists و dictionaries', kicker: 'الفصل 9', run: 'أساسيات Python' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 9), arL = (window.AR && window.AR.ics && window.AR.ics.lectures && window.AR.ics.lectures[9]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the labs' own questions (with src) and our practice questions (without)
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<div className="hf-ics9-q"><${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} /></div>`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false);
      const LAB = t('From the lab sheets', 'من تمارين المعمل'), PRC = t('Practice question', 'سؤال تدريب');
      const page = (el, sec) => ({ el, sec });
      const OL = ({ items }) => html`<ol className="hf-ics9-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows, head }) => html`<div className="hf-ics9-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-ics9-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${T(a[1])}</p></div><div><b className="t">${T(b[0])}</b><p>${T(b[1])}</p></div></div>`;
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      // a program and what it prints (o: output lines, x: the output is an error)
      const PY = ({ c, o, x }) => html`<div className="hf-ics9-io hf-in"><pre>${c.join('\n')}</pre>${o && html`<p>${t('Output', 'الناتج')}</p><pre className=${'o' + (x ? ' x' : '')}>${o.join('\n')}</pre>`}</div>`;
      const Chars = ({ s, neg }) => html`<div className="hf-ics9-ch hf-in" style=${{ gridTemplateColumns: `repeat(${s.length}, 1fr)` }}>${[...s].map((c, i) => html`<span key=${'a' + i}>${i}</span>`)}${[...s].map((c, i) => html`<span key=${'b' + i} className="c">${c === ' ' ? '\u00a0' : c}</span>`)}${neg && [...s].map((c, i) => html`<span key=${'c' + i}>${i - s.length}</span>`)}</div>`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('A program asks for two numbers. You type 5 and then 3, and it adds them. It prints <b>53</b>. The computer is not broken. So what happened?', 'فيه برنامج طلب منك رقمين. كتبت 5 وبعدها 3، وهو جمعهم وطبع <b>53</b>. الكمبيوتر مش بايظ. أومال إيه اللي حصل؟')}</${Box}>
          <${P} small=${true}>${X('Keep your guess. By the middle of this chapter you will explain it to a friend.', 'خلّي تخمينك معاك، وهتعرف الحل في نص الفصل.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are the classic traps.', '<b>خلّي بالك!</b> دي الفخاخ المشهورة.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('marks what the slides and labs do not say, or a lab line we corrected.', 'معناها حاجة مش مكتوبة في الـ slides ولا المعامل، أو سطر في المعمل صلّحناه.')}</span></div>
          </div>
          <${Box} kind="relax">${S('No paper we have (five finals and the midterms) asks a Python question. But Python is an objective of this year\'s course, so it can still enter a new exam or a lab test.', 'مفيش ولا امتحان معانا (خمس finals والـ midterms) سأل في Python. بس هي من أهداف المادة السنة دي، فممكن تيجي في امتحان جديد أو معمل.')}</${Box}>
          <${Grow} />
          <${Hand}>${t('Every program here was really run.', 'كل برنامج هنا اتشغّل بجد.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">9</span><span className="t">${A ? html`الفصل التاسع<br/>Python 1` : html`Chapter nine<br/>Python 1`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Say It Almost in English', 'قولها كأنك بتتكلم إنجليزي')}</${H1}></div>
          <${Talk} who="dev">${X('I can draw a flowchart and write pseudocode. When do I get to <b>run</b> something?', 'بعرف أرسم flowchart وأكتب pseudocode. إمتى بقى <b>أشغّل</b> حاجة؟')}</${Talk}>
          <${Talk} who="interp" flip=${true}>${X('Now. Give me one line, and I run it.', 'دلوقتي. اديني سطر واحد وأنا أشغّله.')}</${Talk}>
          <${P} small=${true}>${X('In this chapter: first programs, <b>strings</b>, <b>numbers</b> and math, <b>lists</b>, and <b>dictionaries</b>. They are LAB 5, LAB 6 and LAB 7.', 'في الفصل ده: أول برامج، والـ <b>strings</b>، و <b>الأرقام</b> والـ math، والـ <b>lists</b>، والـ <b>dictionaries</b>. دول LAB 5 و LAB 6 و LAB 7.')}</${P}>`, t('What is Python?', 'يعني إيه Python؟')),

        page(html`
          <${H1}>${t('What is Python?', 'يعني إيه Python؟')}</${H1}>
          <${UL} items=${A ? ['<b>سهلة للمبتدئين</b> (Beginner-friendly): شبه الإنجليزي، فالمبتدئ بيفهمها بسرعة.', '<b>متعددة الاستخدام</b> (Versatile): من الويب للـ AI ومجالات كتير.', '<b>وراها مجتمع كبير</b> (Community-driven): ناس بتساعد ومكتبات ضخمة بتسهّل المعقد.'] : ['<b>Beginner-friendly:</b> its syntax resembles English, so newcomers grasp it quickly.', '<b>Versatile:</b> from web development to AI, its applications span numerous fields.', '<b>Community-driven:</b> a vast supportive community and extensive libraries make complex tasks simpler.']} />
          <${H2}>${t('From flowchart to code', 'من الـ flowchart للكود')}</${H2}>
          <div className="hf-ics9-flow hf-in"><span className="ov">START</span><i>↓</i><span className="pg"><em>Print Hello World!</em></span><i>↓</i><span className="ov">STOP</span></div>
          <${PY} c=${['print("Hello World!")']} o=${['Hello World!']} />`),

        page(html`
          <${H2}>${t('Your first real program', 'أول برنامج بجد')}</${H2}>
          <${P} small=${true}>${X('Three steps: (1) Open editor. (2) Write code. (3) Run program.', 'تلات خطوات: (1) افتح الـ editor. (2) اكتب الكود. (3) شغّل البرنامج.')}</${P}>
          <${PY} c=${['name = input("Enter your name: ")', 'print("Hello, " + name + "!")']} o=${['Enter your name: Mona', 'Hello, Mona!']} />
          <${TB} cols="74px 1fr" rows=${[['<code>input()</code>', t('shows a message and waits for the user', 'بتعرض رسالة وتستنى المستخدم يكتب')], ['<code>=</code>', t('stores what was typed in the variable name', 'بتخزن اللي اتكتب في name')], ['<code>+</code>', t('joins strings together', 'بتلزق الـ strings في بعض')]]} />
          <${P} small=${true}>${X('<b>The same in pseudocode:</b>', '<b>نفس البرنامج بالـ pseudocode:</b>')}</${P}>
          <${OL} items=${A ? ['ابدأ.', 'اعرض رسالة تطلب الاسم.', 'خزّن اللي اتكتب في name، واعرض الترحيب.', 'النهاية.'] : ['Start.', 'Display "Enter your name:".', 'Get user input and store it in name, display "Hello, name!".', 'End.']} />`),

        page(html`
          <${H2}>${t('Area of a square', 'مساحة المربع')}</${H2}>
          <${P} small=${true}>${X('The slide has three steps: <b>Get input, Calculate, Display</b>.', 'الـ slide فيها تلات خطوات: <b>خد المدخل، احسب، اعرض</b>.')}</${P}>
          <${PY} c=${['side_length = float(', '    input("Enter side length: "))', 'area = side_length * side_length', 'print("Area:", area)']} o=${['Enter side length: 4', 'Area: 16.0']} />
          <${Talk} who="dev" think=${true}>${X('I typed 4. Why 16.0 and not 16?', 'أنا كتبت 4. ليه طلع 16.0 مش 16؟')}</${Talk}>
          <${Talk} who="interp" flip=${true}>${X('What comes from input() is always <b>text</b> ‡ You asked <b>float()</b> to make it a number, and a float has a decimal part.', 'اللي بييجي من input دايمًا <b>نص</b> ‡ وإنت طلبت من <b>float()‎</b> تحوّله لرقم، والـ float فيه كسر عشري.')}</${Talk}>
          <${Grow} />`),

        page(html`
          <${H2}>${t('Where do I go next?', 'أكمّل إزاي بعد كده؟')}</${H2}>
          <${OL} items=${A ? ['<b>اتعلم الأساسيات</b>: variables و loops و functions.', '<b>اتمرّن</b>: حل مسائل برمجة.', '<b>ابني مشاريع</b>: برامج وتطبيقات صغيرة.', '<b>انضم للمجتمع</b>: اتكلم مع ناس بتتعلم، واطلب مساعدة لما تحتاج.'] : ['<b>Learn basics:</b> variables, loops and functions.', '<b>Practice:</b> solve coding challenges.', '<b>Build projects:</b> small programs and applications.', '<b>Join community:</b> engage with other learners and seek help when needed.']} />
          <${H2}>${t('Variables: just assign', 'الـ variables: اديله قيمة وخلاص')}</${H2}>
          <${P} small=${true}>${X('A variable is created <b>when you assign a value to it</b>. You do not write its type; <code>type(x)</code> tells you the type.', 'الـ variable بيتعمل <b>أول ما تديله قيمة</b>. مش بتكتب نوعه، و <code>type(x)</code> بتقولك نوعه إيه.')}</${P}>
          <${Def}>${X('A name may contain only <b>letters, digits and the underscore _</b>, and it must <b>not start with a digit</b> ‡', 'الاسم مسموح فيه بس <b>حروف وأرقام و underscore _</b>، ومينفعش <b>يبدأ برقم</b> ‡')}</${Def}>
          <${Grow} />
          <${Hand}>${t('side_length: fine. 1txt: no.', 'الاسم side_length تمام، لكن 1txt لأ.')}</${Hand}>`),

        page(html`
          <${H2}>${t('One real exam question', 'سؤال امتحان بجد')}</${H2}>
          <${Box} kind="exam">${mq('e-mod', /Modern#Academy/)}</${Box}>
          <${P} small=${true}>${X('It was asked about C++, but the rule is the same in Python.', 'السؤال كان عن C++، بس القاعدة هي هي في Python.')}</${P}>
          <${Grow} />
          <${Hand}>${t('Fine: side_length, txt1. Not fine: 1txt.', 'ينفع side_length و txt1. ومينفعش 1txt.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Five groups of data types', 'خمس مجموعات للـ data types')}</${H1}>
          <${TB} cols="1fr 1.35fr" head=${true} rows=${[[t('Group', 'المجموعة'), t('Types', 'الأنواع')], [t('Text type', 'النص (Text)'), '<code>str</code>'], [t('Numeric types', 'الأرقام (Numeric)'), '<code>int, float, complex</code>'], [t('Sequence types', 'المتسلسل (Sequence)'), '<code>list, tuple, range</code>'], [t('Mapping type', 'الربط (Mapping)'), '<code>dict</code>'], [t('Set types', 'المجموعات (Set)'), '<code>set, frozenset</code>']]} />
          <${P} small=${true}>${X('LAB 5 covers strings, LAB 6 numbers, LAB 7 lists and dictionaries. Tuple, range, set and frozenset are only named.', 'في LAB 5 الـ strings، وفي LAB 6 الأرقام، وفي LAB 7 الـ lists والـ dictionaries. والباقي مذكور بالاسم بس: tuple و range و set و frozenset.')}</${P}>
          <${Grow} />
          <${Hand}>${t('There is no "double" here. The decimal type is float.', 'مفيش نوع اسمه double هنا. الكسور نوعها float.')}</${Hand}>`, t('Data types', 'الـ data types')),

        page(html`
          <${H1}>${t('Strings: text in quotes', 'الـ strings: نص بين علامتين')}</${H1}>
          <${P} small=${true}>${X('Put the text between quotes, <b>double or single</b>.', 'حط النص بين علامتين تنصيص، <b>double أو single</b>.')}</${P}>
          <${PY} c=${['a = "Hello"', 'print(a)']} o=${['Hello']} />
          <${P} small=${true}>${X('Many lines? Use <b>three quotes</b> (single or double) at the start and at the end. The line breaks are kept.', 'النص كذا سطر؟ استخدم <b>تلات علامات</b> (single أو double) في الأول وفي الآخر. والسطور بتفضل زي ما هي.')}</${P}>
          <${PY} c=${['a = """Lorem ipsum dolor sit amet,', 'consectetur adipiscing elit."""', 'print(a)']} o=${['Lorem ipsum dolor sit amet,', 'consectetur adipiscing elit.']} />
          <${Hand}>${t('(the lab prints a longer text)', '(المعمل بيطبع نص أطول)')}</${Hand}>`, t('Strings', 'الـ strings')),

        page(html`
          <${H2}>${t('Every character has a number', 'كل حرف وله رقم')}</${H2}>
          <${P} small=${true}>${X('Use square brackets with the position (<b>index</b>).', 'أقواس مربعة وجواها رقم المكان (الـ <b>index</b>).')}</${P}>
          <${PY} c=${['a = "Hello, World!"', 'print(a[1])']} o=${['e']} />
          <${Hand} red=${true}>${t('Not H! The first character is number 0.', 'مش H! أول حرف رقمه 0.')}</${Hand}>
          <${P} small=${true}>${X('In fact every character has <b>two</b> indexes: from the front starting at 0, and from the back starting at -1.', 'وكل حرف له <b>رقمين</b>: من الأول بيبدأ من 0، ومن الآخر من <bdi dir="ltr">-1</bdi>.')}</${P}>
          <${Chars} s="Hello" neg=${true} />
          <${Grow} />
          <${Box} kind="brain">${S('The last character of any string: which index gets it, even if you do not know the length?', 'آخر حرف في أي string: أنهي رقم يجيبه، حتى لو مش عارف الطول؟')}
            <${Reveal} id="last"><${Hand}><bdi dir="ltr">a[-1]</bdi></${Hand}></${Reveal}></${Box}>`),
        page(html`
          <${H1}>${t('Cut a slice', 'اقطع حتة')}</${H1}>
          <${Def}>${X('The <b>slice syntax</b> returns a range of characters: the start index and the end index, separated by a colon: <code>b[start:end]</code>', 'الـ <b>slice</b> بترجّع مجموعة حروف ورا بعض: رقم البداية ورقم النهاية وبينهم نقطتين:<span class="ltr"><code>b[start:end]</code></span>')}</${Def}>
          <${PY} c=${['b = "Hello, World!"', 'print(b[2:5])']} o=${['llo']} />
          <${Hand} red=${true} arrow="up">${t('The start is in. The end is out.', 'البداية محسوبة، والنهاية لأ.')}</${Hand}>
          <${P} small=${true}>${X('<code>b[2:5]</code> takes positions 2, 3 and 4.', 'هنا <code>b[2:5]</code> بتاخد الأماكن 2 و 3 و 4.')}</${P}>
          <${Grow} />
          <${Box} kind="relax">${S('<b>Quick check:</b> with positive indexes in order, the number of characters is end - start: 5 - 2 = 3 (while both are inside the string) ‡', '<b>مراجعة سريعة:</b> لو الأرقام موجبة وبالترتيب، عدد الحروف هو النهاية ناقص البداية: <bdi dir="ltr">5 - 2 = 3</bdi>، طول ما الاتنين جوه الـ string ‡')}</${Box}>`, t('Slicing', 'الـ slicing')),

        page(html`<${Fig} name="ic-slice" head=${t('Move the start and the end', 'حرّك البداية والنهاية')} />`),

        page(html`
          <${H2}>${t('Three short forms', 'تلات أشكال مختصرة')}</${H2}>
          <${PY} c=${['b = "Hello, World!"', 'print(b[:5])', 'print(b[2:])', 'print(b[-5:-2])']} o=${['Hello', 'llo, World!', 'orl']} />
          <${UL} items=${A ? ['سبت البداية؟ هيبدأ من <b>أول حرف</b>.', 'سبت النهاية؟ هيكمّل <b>لحد الآخر</b>.', 'الأرقام <b>السالبة</b> بتبدأ العد من آخر الـ string.'] : ['No start: from the <b>first character</b>.', 'No end: <b>to the end</b>.', '<b>Negative</b> indexes: count from the end of the string.']} />
          <${H2}>${t('Trace b[-5:-2]', 'تتبع السالب خطوة خطوة')}</${H2}>
          <div className="hf-ics9-ch hf-in" style=${{ gridTemplateColumns: 'repeat(5, 1fr)' }}>${['o', 'r', 'l', 'd', '!'].map(c => html`<span key=${c} className="c">${c}</span>`)}${[-5, -4, -3, -2, -1].map(c => html`<span key=${c}>${c}</span>`)}</div>
          <${P} small=${true}>${X('From -5 up to but <b>not including</b> -2: o, r, l. So <b>orl</b>, without the d.', 'من <bdi dir="ltr">-5</bdi> لحد قبل <bdi dir="ltr">-2</bdi>: الناتج <b>orl</b> من غير حرف d.')}</${P}>`),

        page(html`
          <${Box} kind="exam" title=${LAB}>${mq('l-orl', /b\[-5:-2\]/)}</${Box}>
          <${Box} kind="exam" title=${PRC}>${pq('p-in', /character at index 5 is part/)}</${Box}>`),

        page(html`
          <${H2}>${t('Be Python: slices', 'إنت الـ Python: قطّع')}</${H2}>
          <${P} small=${true}>${X('Our own word. C is 0, and R is 7 or -1.', 'الكلمة دي من عندنا. الـ C رقمه 0، والـ R رقمه 7 أو <bdi dir="ltr">-1</bdi>.')}</${P}>
          <${Chars} s="COMPUTER" neg=${true} />
          <${BePython} id="sli" d=${SLI} />`),

        page(html`
          <${H1}>${t('Strings can do things', 'الـ strings بتعرف تعمل حاجات')}</${H1}>
          <${P} small=${true}>${X('A <b>method</b> is called with a dot after the string: <code>txt.upper()</code>. The exception is <code>len(txt)</code>: the string goes inside the brackets.', 'الـ <b>method</b> بتتنادى بنقطة بعد الـ string: <code>txt.upper()</code>. الاستثناء هو <code>len(txt)</code>، النص بيتحط جوه القوسين.')}</${P}>
          <${PY} c=${['print("Hello World".upper())', 'print("Hello WORLD".lower())', 'print("HELLO WORLD".isupper())', 'print("HELLO WORLD".islower())', 'txt = "I like Python"', 'print(txt.replace("I","WE"))']} o=${['HELLO WORLD', 'hello world', 'True', 'False', 'WE like Python']} />
          <${Grow} />
          <${P} small=${true}>${X('<b>is...()</b> asks a question. Only the letters are checked: the space in "HELLO WORLD" does not matter ‡', 'اللي بتبدأ بـ <b>is</b> بتسأل. والفحص على الحروف بس، المسافة مش بتفرق ‡')}</${P}>`, t('String methods', 'الـ string methods')),

        page(html`
          <${H2}>${t('Where is it? How many?', 'هي فين؟ وكام مرة؟')}</${H2}>
          <${PY} c=${['txt = "Hello, welcome to"', 'txt = txt + " my world."', 'print(txt.index("welcome"))']} o=${['7']} />
          <${P} small=${true}>${X('H is 0, and the comma and the space are counted too, so the w is at <b>7</b>.', 'الـ H رقمه 0، والفاصلة والمسافة محسوبين، فحرف w في مكان <b>7</b>.')}</${P}>
          <${PY} c=${['txt = "I love apples, apple are"', 'txt = txt + " my favorite fruit"', 'print(txt.count("fruit"))', 'print(len(txt))', 'print(txt.find("favorite"))']} o=${['1', '42', '28']} />
          <${P} small=${true}>${X('<code>len()</code> counts everything: letters, spaces and the comma.', 'الـ <code>len()</code> بتعد كل حاجة: حروف ومسافات والفاصلة.')}</${P}>`),

        page(html`<${Fig} name="ic-str-methods" head=${t('Try them on the same sentence', 'جرّبهم على نفس الجملة')} />`),

        page(html`
          <${Fireside} sub=${t('find() and index(): the table describes both with the same words.', 'الـ find والـ index: الجدول كاتب نفس الوصف للاتنين.')} />
          <${Chat} names=${['find()', 'index()']} lines=${A ? [
            [0, 'أنا بدوّر على قيمة وبرجّع مكانها.'], [1, 'وأنا كمان. نفس الكلام بالحرف.'], [0, 'طب لو القيمة مش موجودة؟'], [1, 'بوقّف البرنامج كله بـ <b>ValueError</b> ‡'], [0, 'يا ساتر. أنا برجّع <b><bdi dir="ltr">-1</bdi></b> بهدوء والبرنامج يكمّل ‡']
          ] : [
            [0, 'I search for a value and return its position.'], [1, 'So do I. Word for word.'], [0, 'And if the value is not there?'], [1, 'I stop the program with a <b>ValueError</b> ‡'], [0, 'Goodness. I calmly return <b>-1</b>, and the program goes on ‡']
          ]} />
          <${Grow} />
          <${Hand}>${t('Found? The same number from both.', 'لو موجودة، الاتنين بيرجّعوا نفس الرقم.')}</${Hand}>`),

        page(html`
          <${H2}>${t('The original does not change', 'الأصل مش بيتغيّر')}</${H2}>
          <${Talk} who="dev">${X('I wrote txt.upper() on its own line. Then print(txt) still shows small letters!', 'كتبت <code>txt.upper()</code>، والحروف لسه صغيرة!')}</${Talk}>
          <${Talk} who="interp" flip=${true}>${X('I made you a <b>new</b> string. You did not keep it.', 'أنا عملتلك string <b>جديدة</b>، وإنت مخزّنتهاش.')}</${Talk}>
          <${PY} c=${['txt = "I love python"', 'x = txt.upper()', 'print(txt)', 'print(x)']} o=${['I love python', 'I LOVE PYTHON']} />
          <${Grow} />
          <${Box} kind="watch">${S('A string cannot be edited in place either: <code>a[0] = "J"</code> is a <b>TypeError</b> ‡', 'ومينفعش كمان تغيّر حرف جوه الـ string نفسها. السطر <code>a[0] = "J"</code> بيدّي <b>TypeError</b> ‡')}</${Box}>`),

        page(html`
          <${H2}>${t('The table to know', 'الجدول اللي تحفظه')}</${H2}>
          <${TB} cols="92px 1fr" rows=${[
            ['upper()', 'Converts a string into upper case', 'بتحوّل كل الحروف لكبيرة'], ['lower()', 'Converts a string into lower case', 'بتحوّل كل الحروف لصغيرة'], ['isupper()', 'Returns True if all characters in the string are upper case', 'بترجّع True لو كل الحروف كبيرة'], ['islower()', 'Returns True if all characters in the string are lower case', 'بترجّع True لو كل الحروف صغيرة'], ['replace()', 'Returns a string where a specified value is replaced with a specified value', 'بترجّع string اتبدّلت فيها قيمة بقيمة'], ['index()', 'Searches the string for a specified value and returns the position of where it was found', 'بتدوّر على قيمة وترجّع مكانها'], ['count()', 'Returns the number of times a specified value occurs in a string', 'بترجّع القيمة اتكررت كام مرة'], ['len()', 'Returns the number of characters in the string', 'بترجّع عدد الحروف كلها'], ['find()', 'Searches the string for a specified value and returns the position of where it was found', 'بتدوّر على قيمة وترجّع مكانها، زي index']].map(r => ['<code>' + r[0] + '</code>', t(r[1], r[2])])} />
          <${Grow} />`),

        page(html`
          <${H1}>${t('Quotes inside quotes', 'علامات تنصيص جوه علامات')}</${H1}>
          <${PY} c=${['txt = "the so-called "Vikings""']} o=${['SyntaxError: invalid syntax']} x=${true} />
          <${P} small=${true}>${X('Python thinks the string <b>ended</b> before Vikings.', 'بايثون فاكرة إن النص <b>خلص</b> قبل كلمة Vikings.')}</${P}>
          <${Def}>${X('To insert characters that are <b>illegal in a string</b>, use an <b>escape character</b>: a backslash <code>\\</code> followed by the character you want to insert.', 'عشان تحط حرف <b>ممنوع جوه الـ string</b>، استخدم <b>escape character</b>: علامة backslash وبعدها الحرف اللي عايزه.')}</${Def}>
          <${PY} c=${['txt = "the so-called \\"Vikings\\""', 'print(txt)']} o=${['the so-called "Vikings"']} />
          <${Grow} />
          <${Hand}>${t('(the lab prints a longer sentence)', '(المعمل بيطبع جملة أطول)')}</${Hand}>`, t('Escape characters', 'الـ escape characters')),

        page(html`
          <${H2}>${t('Six useful codes', 'ست أكواد مفيدة')}</${H2}>
          <${TB} cols="70px 1fr" head=${true} rows=${[[t('Code', 'الكود'), t('Result', 'النتيجة')], ["<code>\\'</code>", 'Single Quote'], ['<code>\\"</code>', t('Double quote (the Vikings fix)', 'الـ double quote (حل Vikings)')], ['<code>\\\\</code>', 'Backslash'], ['<code>\\n</code>', t('New Line', 'سطر جديد (New Line)')], ['<code>\\t</code>', 'Tab'], ['<code>\\b</code>', 'Backspace']]} />
          <${PY} c=${['print("one\\ntwo")', "print('It\\'s')", 'print("C:\\\\new")']} o=${['one', 'two', "It's", 'C:\\new']} />
          <${Grow} />
          <${Hand} red=${true}>${t('"C:\\new" with one \\ would start a new line!', 'بـ backslash واحدة هينزل سطر جديد!')}</${Hand}>`),

        page(html`
          <${H2}>${t('LAB 5, exercise 1: H e W o', 'تمرين 1 في LAB 5: اطبع H e W o')}</${H2}>
          <${Chars} s="Hello World" />
          <${P} small=${true}>${X('H = 0, e = 1, W = 6 (the space is 5), o = 7.', 'الأماكن 0 و 1 و 6 و 7، لأن المسافة واخدة رقم 5.')}</${P}>
          <${PY} c=${['txt = "Hello World"', 'print(txt[0],txt[1],txt[6],txt[7])', 'print(txt[0]+txt[1]+txt[6]+txt[7])']} o=${['H e W o', 'HeWo']} />
          <${Two} a=${[t('comma ,', 'الفاصلة'), t('puts a <b>space</b> between the values', 'بتحط <b>مسافة</b> بين القيم')]} b=${[t('plus +', 'علامة +'), t('joins them with <b>nothing</b> between', 'بتلزقهم من <b>غير حاجة</b> بينهم')]} />
          <${Grow} />
          <${Hand}>${t('Two characters decide the answer here.', 'الفرق كله في علامة واحدة.')}</${Hand}>`, t('LAB 5 exercises', 'تمارين LAB 5')),

        page(html`
          <${H2}>${t('Exercise 2: I LEVE PYTHEN', 'تمرين 2: اطبع I LEVE PYTHEN')}</${H2}>
          <${PY} c=${['txt = "I love python"', 'x = txt.replace("o","e")', 'y = x.upper()', 'print(y)']} o=${['I LEVE PYTHEN']} />
          <${Box} kind="exam" title=${LAB}>${mq('l-leve', /I LEVE PYTHEN/)}</${Box}>`),

        page(html`
          <${H2}>${t('Exercise 3: learn python', 'تمرين 3: اطبع learn python')}</${H2}>
          <${PY} c=${['txt1 = "I LEARN"', 'txt2 = "PYTHON EVERY DAY "', 'x = txt1.lower()', 'y = txt2.lower()', 'print(x[2:7],y[:6])']} o=${['learn python']} />
          <${Chars} s="i learn" />
          <${UL} items=${A ? ['كلمة learn من مكان 2 لـ 6، فالنهاية نكتبها <b>7</b>.', 'كلمة python من مكان 0 لـ 5، فبنكتب <code>[:6]</code>.', 'الفاصلة اللي في print هي اللي حطت المسافة.'] : ['learn is positions 2 to 6, so the end is <b>7</b>.', 'python is positions 0 to 5, so <code>[:6]</code>.', 'The comma in print adds the space.']} />`),

        page(html`<${Box} kind="exam" title=${LAB}>${mq('l-hewo', /H e W o/)}</${Box}>`),

        page(html`<${Box} kind="exam" title=${LAB}>${mq('l-learn', /learn python/)}</${Box}>`),

        page(html`
          <${H1}>${t('Three kinds of numbers', 'تلات أنواع أرقام')}</${H1}>
          <${PY} c=${['x = 1', 'y = 2.8', 'z = 1j', 'print(type(x))', 'print(type(y))', 'print(type(z))']} o=${["<class 'int'>", "<class 'float'>", "<class 'complex'>"]} />
          <${UL} items=${A ? ['الـ <b>int</b>: عدد صحيح موجب أو سالب، <b>من غير كسر، وطوله مالوش حد</b>. زي <bdi dir="ltr">-3255522</bdi>.', 'الـ <b>float</b>: رقم موجب أو سالب <b>فيه كسر عشري</b>. زي 1.10 و 1.0 و <bdi dir="ltr">-35.59</bdi>.', 'الـ <b>complex</b>: بيتكتب بحرف <b>j للجزء التخيلي</b>. زي <bdi dir="ltr">3+5j</bdi> و <bdi dir="ltr">-5j</bdi>.'] : ['<b>int</b>, or integer: a whole number, positive or negative, <b>without decimals, of unlimited length</b>. Like -3255522.', '<b>float</b>, or "floating point number": positive or negative, <b>containing one or more decimals</b>. Like 1.10, 1.0, -35.59.', '<b>complex</b>: written with a <b>"j" as the imaginary part</b>. Like 3+5j, 5j, -5j.']} />
          <${Hand}>${t('In mathematics you usually write i. Here: j.', 'في الرياضة بنكتب i. هنا j.')}</${Hand}>`, t('Numbers', 'الأرقام')),

        page(html`
          <${H2}>${t('The float with an e', 'الـ float اللي فيه e')}</${H2}>
          <${P} small=${true}>${X('A float can be a <b>scientific number</b>: the "e" indicates the power of 10. So 35e3 = ' + "<math><mrow><mn>35</mn><mo>×</mo><msup><mn>10</mn><mn>3</mn></msup></mrow></math>" + '.', 'الـ float ممكن يتكتب <b>بالصيغة العلمية</b>: حرف e معناه أس العشرة. يعني 35e3 هي ' + "<math><mrow><mn>35</mn><mo>×</mo><msup><mn>10</mn><mn>3</mn></msup></mrow></math>" + '.')}</${P}>
          <${PY} c=${['print(35e3)', 'print(12E4)', 'print(1.10)']} o=${['35000.0', '120000.0', '1.1']} />
          <${P} small=${true}>${X('The lab examples: 35e3, 12E4, -87.7e100. All three are floats, even without a decimal point.', 'أمثلة المعمل: 35e3 و 12E4 و <bdi dir="ltr">-87.7e100</bdi>. التلاتة نوعهم float حتى لو مفيش نقطة.')}</${P}>
          <${Grow} />
          <${Box} kind="brain">${S('What does type(35e3) say: int or float?', 'لو سألت عن نوع 35e3، هيطلع int ولا float؟')}
            <${Reveal} id="t35"><${Hand}>${t('float: a number with an e is always a float.', 'النوع float: أي رقم فيه e نوعه float.')}</${Hand}></${Reveal}></${Box}>`),

        page(html`
          <${H2}>${t('Change the type', 'غيّر النوع')}</${H2}>
          <${PY} c=${['x = 1', 'y = 2.8', 'print(float(x))', 'print(int(y))', 'print(complex(x))']} o=${['1.0', '2', '(1+0j)']} />
          <${Hand} red=${true} arrow="up">${t('int() cuts. It does not round!', 'الـ int بتقطع الكسر، مش بتقرّب!')}</${Hand}>
          <${P} small=${true}>${X('int(2.8) is 2, not 3, and int(-2.8) is -2 ‡', 'الـ 2.8 بتبقى 2 مش 3، والـ <bdi dir="ltr">-2.8</bdi> بتبقى <bdi dir="ltr">-2</bdi> ‡')}</${P}>
          <${Grow} />
          <${Box} kind="watch">${S('<b>Lab note:</b> you cannot convert complex numbers into another number type. <code>int(1j)</code> is a <b>TypeError</b>.', '<b>ملحوظة المعمل:</b> مينفعش تحوّل complex لأي نوع أرقام تاني. لو كتبت <code>int(1j)</code> هيطلعلك <b>TypeError</b>.')}</${Box}>`, t('Type conversion', 'تحويل الأنواع')),

        page(html`
          <${Box} kind="exam" title=${LAB}>${mq('l-int', /b = int\(y\)/)}</${Box}>
          <${Talk} who="lens">${X('If you wanted 3, which function is the right one? Keep the question for two more topics.', 'لو كنت عايز 3، أنهي function الصح؟ خلّي السؤال معاك شوية.')}</${Talk}>`),

        page(html`
          <${H2}>${t('Back to the 53 mystery', 'نرجع للغز الـ 53')}</${H2}>
          <${Talk} who="dev">${X('input() gives <b>text</b>. And + between two texts joins them!', 'الـ input بترجّع <b>نص</b>. وعلامة + بين نصين بتلزقهم!')}</${Talk}>
          <${Talk} who="interp" flip=${true}>${X('Yes. "5" + "3" is "53". Change them first with int() or float(), and you get 8 or 8.0 ‡', 'بالظبط، فطلعت 53. حوّلهم الأول بـ int أو float، وهيطلع 8 أو 8.0 ‡')}</${Talk}>
          <${Def}>${X('That is why the labs always write <code>float(input(...))</code>', 'عشان كده المعمل دايمًا بيكتب:<span class="ltr"><code>float(input(...))</code></span>')}</${Def}>
          <${Grow} />
          <${Hand}>${t('Text joins. Numbers add.', 'النص بيتلزق، والأرقام بتتجمع.')}</${Hand}>`),

        page(html`<${Fig} name="ic-input-text" head=${t('Move the values, change the function', 'حرّك القيم وغيّر الـ function')} />`),

        page(html`
          <${H2}>${t('LAB 6: around a circle', 'محيط الدايرة في LAB 6')}</${H2}>
          <${P} small=${true}>${X('Circumference: ' + "<math><mrow><mn>2</mn><mi>π</mi><mi>r</mi></mrow></math>" + '. The lab solves it twice: with 3.14, and with <code>math.pi</code>, which is more accurate.', 'المحيط هو ' + "<math><mrow><mn>2</mn><mi>π</mi><mi>r</mi></mrow></math>" + '. المعمل حلّها مرتين: مرة بـ 3.14، ومرة بـ <code>math.pi</code> وهي أدق.')}</${P}>
          <${PY} c=${['import math', 'r = float(input("Enter radius: "))', 'print(2*3.14*r)', 'print(2*math.pi*r)']} o=${['Enter radius: 3', '18.84', '18.84955592153876']} />
          <${H2}>${t('and around a rectangle', 'ومحيط المستطيل')}</${H2}>
          <${PY} c=${['width = float(input("Width: "))', 'height = float(input("Height: "))', 'print(2*(width+height))']} o=${['Width: 6.23', 'Height: 4.12', '20.700000000000003']} />`, t('LAB 6 programs', 'برامج LAB 6')),

        page(html`
          <${Dumb} qa=${A ? [
            ['بالإيد المحيط 20.7 بالظبط. منين جت الزيادة ...003؟', 'ده طبيعي. الـ float بيتخزن binary، فبعض الكسور مش بتبقى مظبوطة تمامًا ‡ ولو عايزها 20.7 قرّبها:<span class="ltr"><code>round(20.700000000000003, 2)</code></span>'],
            ['ليه 18.84 في الأول و 18.8495 في التاني؟', 'عشان 3.14 تقريب للـ pi، و <code>math.pi</code> فيها أرقام أكتر.'],
            ['هو math.pi محتاجة إيه؟', 'لازم تكتب <code>import math</code> الأول. من غيرها بيطلع NameError.']
          ] : [
            ['By hand it is exactly 20.7. Where does ...003 come from?', 'It is normal: a float is stored in binary, so some decimals are not exact ‡ <code>round(20.700000000000003, 2)</code> gives 20.7.'],
            ['Why 18.84 first and 18.8495... after?', '3.14 is a short pi. <code>math.pi</code> has more digits.'],
            ['What does math.pi need?', '<code>import math</code> first. With no import you get a NameError.']
          ]} />
          <${Grow} />
          <${Hand}>${t('Your program was right. The float is just a little off.', 'برنامجك صح. الـ float بس مش دقيق للآخر.')}</${Hand}>`),
        page(html`
          <${H1}>${t('Ready-made math', 'رياضة جاهزة')}</${H1}>
          <${Two} a=${[t('Built in', 'جاهزة على طول'), t('min, max, round, abs, pow. They work <b>directly</b>.', 'الـ min و max و round و abs و pow. بتشتغل <b>من غير import</b>.')]} b=${[t('math module', 'الـ math module'), t('sqrt, log, floor, ceil, exp, and pi. <b>Import first</b>.', 'الـ sqrt و log و floor و ceil و exp، ومعاهم pi. لازم <b>import الأول</b>.')]} />
          <${PY} c=${['print(min(5, 10, 25))', 'print(max(5, 10, 25))', 'print(abs(-7.25))', 'print(pow(4, 3))']} o=${['5', '25', '7.25', '64']} />
          <${P} small=${true}>${X('min and max also accept a list. And pow(4, 3) is ' + "<math><msup><mn>4</mn><mn>3</mn></msup></math>" + '.', 'الـ min والـ max بيقبلوا list كمان. والـ pow(4, 3)‎ هي ' + "<math><msup><mn>4</mn><mn>3</mn></msup></math>" + '.')}</${P}>`, t('Math functions', 'دوال الـ math')),

        page(html`
          <${H2}>${t('round(): the nearest', 'الـ round: الأقرب')}</${H2}>
          <${PY} c=${['print(round(7.5))', 'print(round(9.3))', 'print(round(6.355,2))']} o=${['8', '9', '6.36']} />
          <${P} small=${true}>${X('round() gives the nearest integer; the second value is the number of decimals you want.', 'الـ round بتدّي أقرب عدد صحيح، والقيمة التانية هي عدد الأرقام العشرية اللي عايزها.')}</${P}>
          <${Grow} />
          <${Box} kind="watch">${S('Exact halves go to the <b>even</b> number in Python 3 ‡ round(7.5) = 8, round(3.5) = 4, but round(2.5) = <b>2</b>.', 'لو الكسر نص بالظبط، Python 3 بتروح للرقم <b>الزوجي</b> ‡ فالـ 7.5 بتبقى 8، والـ 3.5 بتبقى 4، لكن الـ 2.5 بتبقى <b>2</b>.')}</${Box}>
          <${Hand}>${t('(the lab only shows 7.5)', '(المعمل جايب 7.5 بس)')}</${Hand}>`),

        page(html`
          <${H2}>${t('Two ways to import', 'طريقتين للـ import')}</${H2}>
          <${TB} cols="1.35fr 1fr" head=${true} rows=${[[t('You write', 'لو كتبت'), t('Then you call', 'تنادي كده')], ['<code>import math</code>', '<code>math.sqrt(64)</code>'], ['<code>from math import*</code>', '<code>sqrt(64)</code>'], [t('nothing', 'مكتبتش حاجة'), '<b>NameError</b>']]} />
          <${PY} c=${['from math import*', 'print(sqrt(64))', 'print(floor(2.7))', 'print(ceil(2.3))', 'print(exp(220))']} o=${['8.0', '2', '3', '3.505790975238748e+95']} />
          <${P} small=${true}>${X('<b>sqrt always gives a float</b> (8.0). exp(220) is ' + "<math><msup><mi>e</mi><mn class=\"tml-sml-pad\">220</mn></msup></math>" + ', written in scientific form.', 'الـ <b>sqrt دايمًا بترجّع float</b> (8.0). والـ exp(220)‎ هي ' + "<math><msup><mi>e</mi><mn class=\"tml-sml-pad\">220</mn></msup></math>" + ' مكتوبة بالصيغة العلمية.')}</${P}>`),

        page(html`
          <${H2}>${t('log: which base?', 'الـ log: لأنهي أساس؟')}</${H2}>
          <${UL} items=${A ? ['قيمة <b>واحدة</b>: اللوغاريتم <b>الطبيعي</b> (الأساس e).', '<b>قيمتين</b>: اللوغاريتم للأساس اللي كاتبه. ' + "<math><mrow><msup><mn>2</mn><mn>3</mn></msup><mo>=</mo><mn>8</mn></mrow></math>" + '، فالناتج 3.0.'] : ['<b>One</b> value: the <b>natural logarithm</b> (base e).', '<b>Two</b> values: the logarithm to the base you give. ' + "<math><mrow><msup><mn>2</mn><mn>3</mn></msup><mo>=</mo><mn>8</mn></mrow></math>" + ', so log(8,2) = 3.0.']} />
          <${PY} c=${['from math import*', 'print(log(2.7183))', 'print(log(2), log(1))', 'print(log(8,2))', 'print(log(8))']} o=${['1.0000066849139877', '0.6931471805599453 0.0', '3.0', '2.0794415416798357']} />
          <${Grow} />
          <${Box} kind="watch">${S('The lab\'s comment says "log 8 to base 10". Wrong: 2.079 is the <b>natural</b> log. Base 10 is log10(8) = 0.903 ‡', 'المعمل كاتب إن log(8)‎ للأساس 10. ده غلط: الـ 2.079 هو <b>الطبيعي</b>. وللأساس 10 نكتب <code>log10(8)</code> وتطلع 0.903 ‡')}</${Box}>`),

        page(html`
          <${H2}>${t('LAB 6 question: ceil() or round()?', 'سؤال LAB 6: الفرق بين ceil و round')}</${H2}>
          <${Two} a=${['ceil()', t('always goes <b>up</b> to the next integer ("to the highest integer", says the lab)', 'دايمًا <b>لفوق</b>، للعدد الصحيح اللي بعده')]} b=${['round()', t('goes to the <b>nearest</b> integer', 'بتروح <b>لأقرب</b> عدد صحيح')]} />
          <${PY} c=${['from math import*', 'print(round(7.5))', 'print(round(7.3))', 'print(ceil(7.5))', 'print(ceil(7.3))']} o=${['8', '7', '8', '8']} />
          <${Hand} red=${true}>${t('They differ at 7.3: 7 and 8.', 'الفرق بيبان عند 7.3: واحدة 7 والتانية 8.')}</${Hand}>
          <${P} small=${true}>${X('floor() always goes down.', 'والـ floor دايمًا لتحت.')}</${P}>`),

        page(html`<${Fig} name="ic-rounding" head=${t('Slide x along the number line', 'حرّك x على خط الأعداد')} />`),

        page(html`<${Box} kind="exam" title=${LAB}>${mq('l-ceil', /print\(round\(7\.3\)\)/)}</${Box}>
          <${Grow} />
          <${Talk} who="interp">${X('So to get 3 from 2.8, you ask for round() or ceil(). Never int().', 'يعني عشان تجيب 3 من 2.8 تستخدم round أو ceil. لكن int لأ.')}</${Talk}>`),

        page(html`
          <${H2}>${t('The whole math table', 'جدول الـ math كله')}</${H2}>
          <${TB} cols="116px 1fr" rows=${[
            ['min()', 'Find the lowest value in an iterable', 'أقل قيمة'], ['max()', 'Find the highest value in an iterable', 'أعلى قيمة'], ['round()', 'A rounded version of the number, with the decimals you ask for (none: an int ‡)', 'بتقرّب الرقم لعدد الأرقام العشرية اللي تطلبه (ولو مطلبتش بترجّع int ‡)'], ['abs()', 'Returns the absolute (positive) value', 'القيمة المطلقة (الموجبة)'], ['pow()', 'Returns the value of x to the power of y', 'بتحسب x أس y'], ['math.sqrt()', 'Returns the square root of a number', 'الجذر التربيعي'], ['math.log()', 'Returns the natural logarithm of a number, or the logarithm of number to base', 'اللوغاريتم الطبيعي، أو للأساس اللي تحدده'], ['math.floor()', 'Rounds a number down to the nearest integer', 'بتنزّل لأقرب عدد صحيح تحت'], ['math.ceil()', 'Rounds a number up to the nearest integer', 'بتطلّع لأقرب عدد صحيح فوق'], ['math.exp()', 'Returns E raised to the power of x', 'بترجّع e أس x']].map(r => ['<code>' + r[0] + '</code>', t(r[1], r[2])])} />
          <${Grow} />`),

        page(html`
          <${H1}>${t('Turn a formula into Python', 'حوّل معادلة لكود')}</${H1}>
          <${P} small=${true}>${X('Read A, B and x, then compute:', 'اقرا A و B و x، وبعدين احسب:')}${X("<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>Y</mi><mo>=</mo><mi>B</mi><mspace width=\"0.1667em\"></mspace><msup><mi>X</mi><mi class=\"tml-med-pad\">A</mi></msup><mo>+</mo><msqrt><msup><mi>X</mi><mn class=\"tml-med-pad\">5</mn></msup></msqrt></mrow></math>" + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mspace width=\"2em\"></mspace><mo>+</mo><mn>20</mn><mrow><mspace width=\"0.1667em\"></mspace><mi>log</mi><mo>⁡</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>+</mo><mn>7</mn><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mn>2</mn><mi>x</mi></mrow></msup></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>Y</mi><mo>=</mo><mi>B</mi><mspace width=\"0.1667em\"></mspace><msup><mi>X</mi><mi class=\"tml-med-pad\">A</mi></msup><mo>+</mo><msqrt><msup><mi>X</mi><mn class=\"tml-med-pad\">5</mn></msup></msqrt></mrow></math>" + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mspace width=\"2em\"></mspace><mo>+</mo><mn>20</mn><mrow><mspace width=\"0.1667em\"></mspace><mi>log</mi><mo>⁡</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>+</mo><mn>7</mn><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mn>2</mn><mi>x</mi></mrow></msup></mrow></math>")}</${P}>
          <${Hand}>${t('One term, one variable. Then add them.', 'كل حد في variable لوحده، وبعدين اجمعهم.')}</${Hand}>
          <${Box} kind="pencil">
            ${S('Tap a term, then the code that computes it.', 'اضغط على الحد، وبعدها على الكود اللي بيحسبه.')}
            <${Match} id="terms" left=${["<math><mrow><mi>B</mi><msup><mi>X</mi><mi class=\"tml-med-pad\">A</mi></msup></mrow></math>", "<math><msqrt><msup><mi>X</mi><mn class=\"tml-med-pad\">5</mn></msup></msqrt></math>", "<math><mrow><mn>20</mn><mrow><mspace width=\"0.1667em\"></mspace><mi>log</mi><mo>⁡</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", "<math><mrow><mn>7</mn><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mn>2</mn><mi>x</mi></mrow></msup></mrow></math>"]} right=${['<code>20 * log(x)</code>', '<code>b * pow(x, a)</code>', '<code>7 * exp(2*x)</code>', '<code>sqrt(pow(x,5))</code>']} answer=${[1, 3, 0, 2]} /></${Box}>`, t('Formulas as programs', 'المعادلات كبرامج')),

        page(html`
          <${H2}>${t('Program 1, complete', 'البرنامج الأول كامل')}</${H2}>
          <${PY} c=${['from math import*', 'b = float(input("Enter b: "))', 'a = float(input("Enter a: "))', 'x = float(input("Enter x: "))', 'c = b * pow(x, a)', 'd = sqrt(pow(x,5))', 'g = 20 * log(x)', 'h = 7 * exp(2*x)', 'y = c + d + g + h', 'print(y)']} o=${['Enter b: 3', 'Enter a: 4', 'Enter x: 6', '1143295.5567531523']} />
          <${P} small=${true}>${X('<b>By hand:</b> ' + "<math><mrow><mn>3</mn><mo>×</mo><msup><mn>6</mn><mn>4</mn></msup><mo>=</mo><mn>3888</mn></mrow></math>" + '; ' + "<math><mrow><msqrt><mn>7776</mn></msqrt><mo>=</mo><mn>88.18</mn></mrow></math>" + '; ' + "<math><mrow><mn>20</mn><mrow><mspace width=\"0.1667em\"></mspace><mi>ln</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mn>6</mn><mo>=</mo><mn>35.84</mn></mrow></math>" + '; ' + "<math><mrow><mn>7</mn><msup><mi>e</mi><mn class=\"tml-sml-pad\">12</mn></msup><mo>=</mo><mn>1139283.54</mn></mrow></math>" + '. The sum is <b>1143295.56</b>.', '<b>بالإيد:</b> ' + "<math><mrow><mn>3</mn><mo>×</mo><msup><mn>6</mn><mn>4</mn></msup><mo>=</mo><mn>3888</mn></mrow></math>" + ' و ' + "<math><mrow><msqrt><mn>7776</mn></msqrt><mo>=</mo><mn>88.18</mn></mrow></math>" + ' و ' + "<math><mrow><mn>20</mn><mrow><mspace width=\"0.1667em\"></mspace><mi>ln</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mn>6</mn><mo>=</mo><mn>35.84</mn></mrow></math>" + ' و ' + "<math><mrow><mn>7</mn><msup><mi>e</mi><mn class=\"tml-sml-pad\">12</mn></msup><mo>=</mo><mn>1139283.54</mn></mrow></math>" + '. والمجموع <b>1143295.56</b>.')}</${P}>
          <${P} small=${true}>${X('Here log is the <b>natural</b> logarithm. The question also asks to print the received integers: add <code>print(a, b)</code> ‡', 'الـ log هنا هو <b>الطبيعي</b>. والسؤال طالب كمان تطبع الأرقام اللي اتقرت: زوّد <code>print(a, b)</code> ‡')}</${P}>`),

        page(html`
          <${H2}>${t('Program 2: the quadratic formula', 'البرنامج التاني: المعادلة التربيعية')}</${H2}>
          <${P} small=${true}>${X("<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>x</mi><mo>=</mo><mfrac><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mi>b</mi><mo>±</mo><msqrt><mrow><msup><mi>b</mi><mn>2</mn></msup><mo>−</mo><mn>4</mn><mi>a</mi><mi>c</mi></mrow></msqrt></mrow><mrow><mn>2</mn><mi>a</mi></mrow></mfrac></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>x</mi><mo>=</mo><mfrac><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mi>b</mi><mo>±</mo><msqrt><mrow><msup><mi>b</mi><mn>2</mn></msup><mo>−</mo><mn>4</mn><mi>a</mi><mi>c</mi></mrow></msqrt></mrow><mrow><mn>2</mn><mi>a</mi></mrow></mfrac></mrow></math>")}</${P}>
          <${PY} c=${['from cmath import*', 'a = float(input("Enter a: "))', 'b = float(input("Enter b: "))', 'c = float(input("Enter c: "))', 'd = pow(b,2) - (4*a*c)', 'sol1 = (-b - sqrt(d)) / (2*a)', 'sol2 = (-b + sqrt(d)) / (2*a)', 'print(sol1, sol2)']} o=${['Enter a: 1', 'Enter b: 5', 'Enter c: 6', '(-3+0j) (-2+0j)']} />
          <${P} small=${true}>${X('The ± becomes two lines. The roots of ' + "<math><mrow><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mn>5</mn><mi>x</mi><mo>+</mo><mn>6</mn><mo>=</mo><mn>0</mn></mrow></math>" + ' are <b>-3 and -2</b>. Check: 9 - 15 + 6 = 0 and 4 - 10 + 6 = 0.', 'علامة ± بقت سطرين. والجذور هي <b><bdi dir="ltr">-3</bdi> و <bdi dir="ltr">-2</bdi></b>. مراجعة: <bdi dir="ltr">9 - 15 + 6 = 0</bdi> و <bdi dir="ltr">4 - 10 + 6 = 0</bdi>.')}</${P}>`),

        page(html`
          <${H2}>${t('The lab\'s program has a bug', 'برنامج المعمل فيه غلطة')}</${H2}>
          <${Talk} who="bug">${X('Look at the message, then look at the variable. Hee hee.', 'بص على الرسالة، وبعدين بص على الـ variable. هاهاها.')}</${Talk}>
          <${PY} c=${['b = float(input(', '    "Enter value of a: "))', 'a = float(input(', '    "Enter value of b: "))']} />
          <${P} small=${true}>${X('a and b are <b>swapped</b>. For 1, 5, 6 it solves ' + "<math><mrow><mn>5</mn><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mi>x</mi><mo>+</mo><mn>6</mn><mo>=</mo><mn>0</mn></mrow></math>" + ' and prints complex roots (-0.1 ± 1.09j) instead of -3 and -2 ‡', 'الـ a والـ b <b>متبدّلين</b>. مع 1 و 5 و 6 بيحل ' + "<math><mrow><mn>5</mn><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mi>x</mi><mo>+</mo><mn>6</mn><mo>=</mo><mn>0</mn></mrow></math>" + ' ويطبع جذور complex <bdi dir="ltr">(-0.1 ± 1.09j)</bdi> بدل <bdi dir="ltr">-3</bdi> و <bdi dir="ltr">-2</bdi> ‡')}</${P}>
          <${Grow} />
          <${Box} kind="relax" title=${t('Why cmath?', 'ليه cmath؟')}>${S('The square root of a negative number is complex. <code>math.sqrt(-4)</code> stops with a <b>ValueError</b>; <code>cmath</code> (complex math) gives an answer with j. That is why the roots print as (-3+0j) ‡', 'جذر الرقم السالب complex. الـ <code>math.sqrt(-4)</code> بتقف بـ <b>ValueError</b>، والـ <code>cmath</code> (اختصار complex math) بتدّي إجابة فيها j. وعشان كده الجذور اتطبعت بالشكل ده: <bdi dir="ltr">(-3+0j)</bdi> ‡')}</${Box}>`),

        page(html`<${Fig} name="ic-quadratic" head=${t('Corrected, or the lab\'s lines?', 'المتصلّح ولا سطور المعمل؟')} />`),

        page(html`
          <${H1}>${t('One name, many items', 'اسم واحد وعناصر كتير')}</${H1}>
          <${Def}>${X('<b>Lists are used to store multiple items in a single variable.</b> They are written in square brackets.', 'الـ <b>lists بتخزن عناصر كتير في variable واحد</b>، وبتتكتب بين أقواس مربعة.')}</${Def}>
          <${PY} c=${['x = ["apple", "banana", "cherry"]', 'print(x)', 'print(type(x))']} o=${["['apple', 'banana', 'cherry']", "<class 'list'>"]} />
          <${P} small=${true}>${X('One of <b>4 built-in data types</b> that store collections of data. The other 3: <b>Tuple, Set and Dictionary</b>, all with different qualities and usage.', 'واحدة من <b>4 أنواع</b> جاهزة بتخزن مجموعات بيانات. والتلاتة التانيين: <b>Tuple و Set و Dictionary</b>، وكل نوع له صفاته واستخدامه.')}</${P}>
          <${Grow} />
          <${Talk} who="dev">${X('No more fruit1, fruit2, fruit3!', 'خلاص، مفيش fruit1 و fruit2 و fruit3 تاني!')}</${Talk}>`, t('Lists', 'الـ lists')),

        page(html`
          <${H2}>${t('Three properties', 'تلات صفات')}</${H2}>
          <${OL} items=${A ? ['<b>Ordered</b>: العناصر ليها ترتيب محدد ومش بيتغيّر (إلا لو إنت غيّرته، زي sort ‡).', '<b>Changeable</b>: تقدر تغيّر وتزوّد وتشيل عناصر بعد ما تعمل الـ list.', '<b>Allow duplicates</b>: ممكن عناصر ليها نفس القيمة.'].map(s => 'صفة الـ ' + s) : ['<b>Ordered:</b> the items have a defined order, and that order will not change (unless you change it yourself, for example with sort() ‡).', '<b>Changeable:</b> we can change, add, and remove items in a list after it has been created.', '<b>Allow duplicates:</b> lists can have items with the same value.']} />
          <${P} small=${true}>${X('Items can be of <b>any data type</b>, and one list can mix <b>different types</b>:', 'العناصر ممكن تبقى من <b>أي نوع</b>، والـ list الواحدة ممكن تخلط <b>أنواع مختلفة</b>:')}</${P}>
          <${PY} c=${['list4 = ["abc", 34, True, 40]']} />
          <${P} small=${true}>${X('The <b>list() constructor</b> also makes a list. Notice the <b>double round brackets</b>: list() takes one thing, here a tuple.', 'الـ <b>list()‎ constructor</b> كمان بيعمل list. خد بالك من <b>القوسين جوه بعض</b>: list()‎ بتاخد حاجة واحدة، وهي هنا tuple.')}</${P}>
          <${PY} c=${['x = list(("apple", "banana"))', 'print(x)']} o=${["['apple', 'banana']"]} />`),

        page(html`
          <${H2}>${t('Same index rules as strings', 'نفس قواعد الـ string')}</${H2}>
          <${PY} c=${['x = ["apple", "banana", "cherry",', ' "Mango", "Strawberry",', ' "Watermelon"]', 'print(x[1])', 'print(x[-1])', 'print(x[1:5])', 'print(x[-4:-1])']} o=${['banana', 'Watermelon', "['banana', 'cherry', 'Mango',", " 'Strawberry']", "['cherry', 'Mango', 'Strawberry']"]} />
          <${UL} items=${A ? ['أول عنصر 0، وآخر عنصر <bdi dir="ltr">-1</bdi>، والنهاية <b>مش محسوبة</b>.', 'الـ <code>x[:5]</code> من الأول لحد Strawberry.', 'الـ <code>x[-4:]</code> من cherry لحد الآخر.', 'الـ <code>x[:]</code> بترجّع الـ list كلها.'] : ['First item 0, last item -1, and the end is <b>not included</b>.', '<code>x[:5]</code>: from the start up to Strawberry.', '<code>x[-4:]</code>: from cherry to the end.', '<code>x[:]</code> returns the whole list.']} />
          <${Grow} />
          <${Hand}>${t('(long lines are broken to fit the page)', '(السطور الطويلة متقسمة عشان الصفحة)')}</${Hand}>`),

        page(html`<${Fig} name="ic-nested-list" head=${t('LAB 7: a list inside a list. Find the z', 'تمرين LAB 7: list جوه list. هات الـ z')} />`),

        page(html`<${Box} kind="exam" title=${LAB}>${mq('l-baz', /returns the 'z' in 'baz'/)}</${Box}>`),

        page(html`
          <${H1}>${t('Change what is there', 'غيّر اللي موجود')}</${H1}>
          <${P} small=${true}>${X('<b>One item:</b> refer to its index number.', '<b>عنصر واحد:</b> استخدم رقمه.')}</${P}>
          <${PY} c=${['x = ["apple", "banana", "cherry"]', 'x[1] = "Mango"', 'print(x)']} o=${["['apple', 'Mango', 'cherry']"]} />
          <${P} small=${true}>${X('<b>A range:</b> give a list with the new values. [1:3] means positions 1 and 2.', '<b>مدى كامل:</b> اديله list بالقيم الجديدة. من 1 لـ 3 يعني مكان 1 و 2 بس.')}</${P}>
          <${PY} c=${['x = ["apple", "banana", "cherry",', '  "orange", "kiwi", "Strawberry"]', 'x[1:3] = ["Mango", "watermelon"]', 'print(x)']} o=${["['apple', 'Mango', 'watermelon',", " 'orange', 'kiwi', 'Strawberry']"]} />
          <${Grow} />
          <${Hand}>${t('banana and cherry left. orange stayed.', 'مشيت banana و cherry، و orange فضلت.')}</${Hand}>`, t('Change, add, remove', 'تغيير وإضافة وحذف')),

        page(html`
          <${H2}>${t('Three ways to add (same start)', 'تلات طرق للإضافة (نفس البداية)')}</${H2}>
          <${PY} c=${['x.append("orange")']} o=${["['apple', 'banana', 'cherry',", " 'orange']"]} />
          <${PY} c=${['x.insert(2, "orange")']} o=${["['apple', 'banana', 'orange',", " 'cherry']"]} />
          <${PY} c=${['y = ["mango", "pineapple", "papaya"]', 'x.extend(y)']} o=${["['apple', 'banana', 'cherry',", " 'mango', 'pineapple', 'papaya']"]} />
          <${UL} items=${A ? ['الـ <b>append</b>: عنصر في <b>الآخر</b>.', 'الـ <b>insert</b>: عنصر <b>في مكان محدد</b>.', 'الـ <b>extend</b>: <b>عناصر</b> list تانية.'] : ['<b>append()</b>: an item at the <b>end</b>.', '<b>insert()</b>: an item <b>at a specified index</b>; the rest move one place.', '<b>extend()</b>: <b>the elements</b> of another list.']} />`),

        page(html`
          <${Box} kind="watch">${S('append(y) puts the whole list y in as <b>one</b> item. extend(y) adds its elements ‡', 'الـ append(y)‎ بتدخّل الـ list كلها كعنصر <b>واحد</b>. أما extend(y)‎ فبتزوّد عناصرها ‡')}</${Box}>
          <${PY} c=${['x = [1, 2]', 'x.append([3, 4])', 'print(x)']} o=${['[1, 2, [3, 4]]']} />
          <${PY} c=${['x = [1, 2]', 'x.extend([3, 4])', 'print(x)']} o=${['[1, 2, 3, 4]']} />
          <${Grow} />
          <${Talk} who="lens">${X('So what is len(x) in each one?', 'طب len(x)‎ بكام في كل واحدة؟')}</${Talk}>
          <${Reveal} id="len34"><${Hand}>${t('append: 3. extend: 4.', 'مع append تبقى 3، ومع extend تبقى 4.')}</${Hand}></${Reveal}>`),

        page(html`
          <${H2}>${t('Remove: by value or by index?', 'الحذف: بالقيمة ولا بالمكان؟')}</${H2}>
          <${PY} c=${['x = ["apple", "banana", "cherry",', '     "banana", "kiwi"]', 'x.remove("banana")', 'print(x)']} o=${["['apple', 'cherry', 'banana',", " 'kiwi']"]} />
          <${Hand} red=${true}>${t('Only the first banana left!', 'أول banana بس هي اللي مشيت!')}</${Hand}>
          <${PY} c=${['x = ["apple", "banana", "cherry"]', 'x.pop(1)', 'print(x)', 'x.pop()', 'print(x)']} o=${["['apple', 'cherry']", "['apple']"]} />
          <${P} small=${true}>${X('<b>remove()</b> takes a <b>value</b>. <b>pop()</b> takes an <b>index</b>; with no index it removes the <b>last</b> item.', 'الـ <b>remove</b> بتاخد <b>قيمة</b>. والـ <b>pop</b> بتاخد <b>رقم مكان</b>، ولو فاضية بتشيل <b>آخر عنصر</b>.')}</${P}>`),

        page(html`
          <${H2}>${t('del and clear()', 'الـ del والـ clear')}</${H2}>
          <${PY} c=${['x = ["apple", "banana", "cherry"]', 'del x[0]', 'print(x)', 'x.clear()', 'print(x)']} o=${["['banana', 'cherry']", '[]']} />
          <${P} small=${true}>${X('<b>clear()</b> empties the list: the list still remains, but it has no content.', 'الـ <b>clear</b> بتفضّي الـ list: لسه موجودة بس مفيهاش حاجة.')}</${P}>
          <${PY} c=${['x = ["apple", "banana", "cherry"]', 'del x', 'print(x)']} o=${["NameError: name 'x' is not defined"]} x=${true} />
          <${P} small=${true}>${X('<b>del x</b> with no index deletes the list <b>completely</b>.', 'لو كتبت <b>del x</b> من غير رقم، الـ list بتتمسح <b>خالص</b>.')}</${P}>`),

        page(html`<${Fig} name="ic-list-ops" head=${t('Run the lines yourself', 'شغّل السطور بنفسك')} />`),

        page(html`
          <${H2}>${t('Be Python: lists', 'إنت الـ Python: الـ lists')}</${H2}>
          <${P} small=${true}>${X('Our own numbers. Every program starts again from the same list.', 'الأرقام من عندنا. وكل برنامج بيبدأ من الأول بنفس الـ list.')}</${P}>
          <${BePython} id="lis" d=${LIS} />`),

        page(html`
          <${Interview} title=${t('An evening with sort() and reverse()', 'سهرة مع sort و reverse')} sub=${t('(our own interview)', '(لقاء من عندنا)')} lines=${A ? [
            ['المذيع', 'يا sort، بتعملي إيه من غير ما حد يقولك حاجة؟'], ['الـ sort', 'برتّب أبجدي أو رقمي، من الصغير للكبير. ده الـ default بتاعي.'], ['المذيع', 'ولو عايزين تنازلي؟'], ['الـ sort', 'اكتبلي جوه القوس <code>reverse = True</code>.'], ['المذيع', 'وإنتي يا reverse، بترتّبي بالعكس؟'], ['الـ reverse', 'لأ خالص! أنا بقلب الترتيب الموجود بس: الآخر يبقى الأول ‡'], ['المذيع', 'وبترجّعوا إيه؟'], ['الاتنين', 'ولا حاجة. إحنا بنغيّر الـ list نفسها ‡']
          ] : [
            ['Host', 'sort(), what do you do when nobody tells you anything?'], ['sort()', 'I sort alphanumerically, ascending. That is my default.'], ['Host', 'And descending?'], ['sort()', 'Write <code>reverse = True</code> in my brackets.'], ['Host', 'reverse(), so you sort backwards?'], ['reverse()', 'Not at all! I only turn the current order around: the last becomes the first ‡'], ['Host', 'What do you two return?'], ['Both', 'Nothing. We change the list itself ‡']
          ]} />
          <${Grow} />
          <${Box} kind="watch">${S('So <code>x = x.sort()</code> is a mistake: x becomes <b>None</b> ‡', 'يعني <code>x = x.sort()</code> غلطة: الـ x هتبقى <b>None</b> ‡')}</${Box}>`, t('Sort and reverse', 'الـ sort والـ reverse')),

        page(html`
          <${H2}>${t('See it happen', 'شوفها وهي بتحصل')}</${H2}>
          <${PY} c=${['x = ["orange", "mango", "kiwi",', '     "pineapple", "banana"]', 'x.sort()', 'print(x)']} o=${["['banana', 'kiwi', 'mango',", " 'orange', 'pineapple']"]} />
          <${P} small=${true}>${X('The same start, with <code>x.reverse()</code> instead:', 'نفس البداية، بس مع <code>x.reverse()</code>:')}</${P}>
          <${PY} c=${['x.reverse()', 'print(x)']} o=${["['banana', 'pineapple', 'kiwi',", " 'mango', 'orange']"]} />
          <${Grow} />
          <${P} small=${true}>${X('The lab says reverse() "reverses the sorting order of the elements". Look at the output: it is the original list read from the end ‡', 'المعمل بيقول إن reverse بتعكس ترتيب الـ sorting. بص على الناتج: دي الـ list الأصلية من الآخر للأول ‡')}</${P}>`),

        page(html`<${Fig} name="ic-sort-reverse" head=${t('LAB 7, exercise 1', 'تمرين 1 في LAB 7')} />`),

        page(html`<${Box} kind="exam" title=${LAB}>${mq('l-desc', /3,7,1,6,9,2,5,8/)}</${Box}>
          <${P} small=${true}>${X('Or in one line, with the keyword argument <b>reverse = True</b>:', 'أو في سطر واحد، ومعاها <b>reverse = True</b>:')}</${P}>
          <${PY} c=${['x = [100, 50, 65, 82, 23]', 'x.sort(reverse = True)', 'print(x)']} o=${['[100, 82, 65, 50, 23]']} />`),

        page(html`
          <${H2}>${t('All eleven list methods', 'الـ methods الحداشر كلها')}</${H2}>
          <${TB} cols="92px 1fr" rows=${[
            ['append()', 'Adds an element at the end of the list', 'عنصر في الآخر'], ['insert()', 'Adds an element at the specified position', 'عنصر في مكان محدد'], ['extend()', 'Add the elements of a list to the end of the current list', 'عناصر list تانية في الآخر'], ['pop()', 'Removes the element at the specified position', 'بتشيل برقم المكان'], ['remove()', 'Removes the item with the specified value', 'بتشيل بالقيمة'], ['clear()', 'Removes all the elements from the list', 'بتشيل كل العناصر'], ['sort()', 'Sorts the list', 'بترتّب'], ['reverse()', 'Reverses the order of the list', 'بتقلب الترتيب'], ['count()', 'Returns the number of elements with the specified value', 'القيمة موجودة كام مرة'], ['index()', 'Returns the index of the first element with the specified value', 'مكان أول عنصر بالقيمة دي'], ['len()', 'Returns the number of items in a list', 'عدد العناصر']].map(r => ['<code>' + r[0] + '</code>', t(r[1], r[2])])} />
          <${Grow} />`),

        page(html`
          <${H2}>${t('LAB 7, exercise 2', 'تمرين 2 في LAB 7')}</${H2}>
          <${P} small=${true}>${X('Join two lists <b>item by item</b>:', 'اجمع قايمتين <b>عنصر عنصر</b>:')}</${P}>
          <${PY} c=${['x = ["M", "na", "i", "Ke"]', 'y = ["y", "me", "s", "lly"]', 'z = [x[0]+y[0], x[1]+y[1],', '     x[2]+y[2], x[3]+y[3]]', 'print(z)']} o=${["['My', 'name', 'is', 'Kelly']"]} />
          <${P} small=${true}>${X('Here + joins <b>strings</b>. x + y would join the two <b>lists</b> into one list of 8 items ‡', 'الـ + هنا بتلزق <b>strings</b>. لو كتبت <code>x + y</code> هتطلع <b>list واحدة</b> فيها 8 عناصر ‡')}</${P}>
          <${Grow} />
          <${Hand}>${t('My name is Kelly!', 'اسمي Kelly!')}</${Hand}>`),

        page(html`
          <${H2}>${t('Exercise 3: squares', 'تمرين 3: المربعات')}</${H2}>
          <${P} small=${true}>${X('Turn every item into its <b>square</b>:', 'حوّل كل عنصر <b>لمربعه</b>:')}</${P}>
          <${PY} c=${['x = [1, 2, 3, 4]', 'z = [pow(x[0],2), pow(x[1],2),', '     pow(x[2],2), pow(x[3],2)]', 'print(z)']} o=${['[1, 4, 9, 16]']} />
          <${P} small=${true}>${X('The lab\'s second solution: <code>x[0]*x[0]</code> and so on. Many items? Use a loop (next lecture).', 'الحل التاني في المعمل: <code>x[0]*x[0]</code> وهكذا. ولو العناصر كتير استخدم loop (المحاضرة الجاية).')}</${P}>
          <${H2}>${t('Three questions to a list', 'تلات أسئلة لأي list')}</${H2}>
          <${PY} c=${['x = [5, 8, 5, 2]', 'print(x.count(5),x.index(5),len(x))']} o=${['2 0 4']} />
          <${P} small=${true}>${X('<b>count(5)</b>: how many 5s. <b>index(5)</b>: the position of the <b>first</b> 5. <b>len(x)</b>: the number of items.', 'الـ <b>count(5)‎</b>: كام 5 موجودة. والـ <b>index(5)‎</b>: مكان <b>أول</b> 5. والـ <b>len(x)‎</b>: عدد العناصر.')}</${P}>`),
        page(html`
          <${H1}>${t('Ask by name, not by number', 'اطلب بالاسم مش بالرقم')}</${H1}>
          <${Def}>${X('<b>Dictionaries are used to store data values in key:value pairs</b>, written in curly brackets.', 'الـ <b>dictionaries بتخزن البيانات على شكل أزواج key و value</b>، وبتتكتب بين أقواس معقوفة.')}</${Def}>
          <${PY} c=${['x = {', '  "brand": "Ford",', '  "model": "Mustang",', '  "year": 1964', '}', 'print(x)', 'print(type(x))']} o=${["{'brand': 'Ford',", " 'model': 'Mustang', 'year': 1964}", "<class 'dict'>"]} />
          <${Grow} />
          <${Talk} who="table">${X('Do not ask me for item 2. Ask me for the <b>year</b>.', 'متقوليش هات العنصر رقم 2. قولي هات الـ <b>year</b>.')}</${Talk}>`, t('Dictionaries', 'الـ dictionaries')),

        page(html`
          <${H2}>${t('Ordered*, changeable, no duplicates', 'مترتبة*، وبتتغيّر، ومن غير تكرار')}</${H2}>
          <${UL} items=${A ? ['صفة <b>ordered*</b>: النجمة مش مشروحة في الـ slide. الترتيب محفوظ من إصدار 3.7 وإنت طالع ‡', 'صفة <b>changeable</b>: تقدر تغيّر وتزوّد وتشيل.', 'صفة <b>no duplicates</b>: الكلام عن الـ <b>keys</b>. لو كتبت نفس الـ key مرتين، آخر قيمة هي اللي بتفضل ‡'] : ['<b>Ordered*:</b> the slide does not explain its star. Insertion order is kept from Python 3.7 on ‡', '<b>Changeable:</b> you can change, add and remove.', '<b>No duplicates:</b> this is about <b>keys</b>. Write the same key twice, and the last value wins ‡']} />
          <${P} small=${true}>${X('The <b>values</b> can be of any type, even a list:', 'الـ <b>values</b> ممكن تبقى من أي نوع، حتى list:')}</${P}>
          <${PY} c=${['x = {', '  "brand": "Ford",', '  "electric": False,', '  "year": 1964,', '  "colors": ["red", "white"]', '}']} />`),

        page(html`
          <${H2}>${t('Get a value', 'هات قيمة')}</${H2}>
          <${P} small=${true}>${X('The key name in square brackets, or <b>get()</b>. Same result.', 'قوسين مربعين أو <b>get()‎</b>: نفس النتيجة.')}</${P}>
          <${PY} c=${['print(x["model"])', 'print(x.get("model"))']} o=${['Mustang', 'Mustang']} />
          <${Two} a=${['<code>x["color"]</code>', t('Key missing? It stops with a <b>KeyError</b> ‡', 'الـ key مش موجود؟ بيقف بـ <b>KeyError</b> ‡')]} b=${['<code>x.get("color")</code>', t('Key missing? It gives <b>None</b> ‡', 'الـ key مش موجود؟ بترجّع <b>None</b> ‡')]} />
          <${P} small=${true}>${X('The <b>dict() constructor</b>: write =, and the keys have no quotes.', 'الـ <b>dict()‎ constructor</b>: علامة يساوي، والـ keys من غير تنصيص.')}</${P}>
          <${PY} c=${['x = dict(name = "John", age = 36,', '         country = "Norway")', 'print(x)']} o=${["{'name': 'John', 'age': 36,", " 'country': 'Norway'}"]} />`),

        page(html`
          <${H2}>${t('All the keys, all the values', 'كل الـ keys وكل الـ values')}</${H2}>
          <${PY} c=${['print(x.keys())', 'print(x.values())', 'print(x.items())']} o=${["dict_keys(['brand', 'model',", " 'year'])", "dict_values(['Ford', 'Mustang',", ' 1964])', "dict_items([('brand', 'Ford'),", " ('model', 'Mustang'),", " ('year', 1964)])"]} />
          <${P} small=${true}>${X('<b>items()</b> gives each item as a <b>tuple</b>: (key, value).', 'الـ <b>items</b> بتدّي كل زوج على شكل <b>tuple</b> فيها الـ key والـ value.')}</${P}>
          <${Grow} />
          <${Box} kind="watch">${S('The lab says these three "return a list", and that is what the doctors expect in an exam answer. In Python 3 it is really a <b>view object</b> with no index; <code>list(x.keys())</code> makes a real list ‡', 'المعمل بيقول إن التلاتة بيرجّعوا list، وده المتوقع في الامتحان. الحقيقة إنه في Python 3 <b>view object</b> من غير index، ولو عايز list بجد اكتب <code>list(x.keys())</code> ‡')}</${Box}>`),

        page(html`
          <${H2}>${t('Key exists: change. New key: add.', 'موجود؟ يتغيّر. جديد؟ يتضاف.')}</${H2}>
          <${PY} c=${['x["year"] = 2018', 'print(x["year"])', 'x.update({"year": 2020})', 'print(x["year"])']} o=${['2018', '2020']} />
          <${P} small=${true}>${X('A <b>new</b> key? The pair is added (first dictionary again):', 'لو الـ key <b>جديد</b> الزوج بيتضاف (من الـ dictionary الأولى تاني):')}</${P}>
          <${PY} c=${['x["color"] = "red"', 'print(x)']} o=${["{'brand': 'Ford',", " 'model': 'Mustang',", " 'year': 1964, 'color': 'red'}"]} />
          <${P} small=${true}>${X('<code>x.update({"color": "red"})</code> does the same: if the item does not exist, it will be added.', 'الـ update بتعمل نفس الحاجة، ولو العنصر مش موجود بيتضاف.')}</${P}>
`, t('Change, add, remove', 'تغيير وإضافة وحذف')),

        page(html`
          <${H2}>${t('Remove a pair', 'شيل زوج')}</${H2}>
          <${PY} c=${['x.pop("model")', 'print(x)', 'x.popitem()', 'print(x)']} o=${["{'brand': 'Ford', 'year': 1964}", "{'brand': 'Ford'}"]} />
          <${P} small=${true}>${X('<b>pop("model")</b>: the item with that key. <b>popitem()</b>: the <b>last inserted</b> item (before version 3.7, a random one).', 'الـ <b>pop</b>: العنصر اللي ده الـ key بتاعه. والـ <b>popitem</b>: <b>آخر عنصر دخل</b> (وقبل إصدار 3.7 كان واحد عشوائي).')}</${P}>
          <${Grow} />
          <${Hand}>${t('A list pops the last. A dictionary: popitem.', 'الـ list بتشيل الأخير بـ pop، ودي بـ popitem.')}</${Hand}>`),

        page(html`
          <${H2}>${t('del and clear(), again', 'الـ del والـ clear تاني')}</${H2}>
          <${PY} c=${['del x["model"]', 'print(x)', 'x.clear()', 'print(x)', 'del x', 'print(x)']} o=${["{'brand': 'Ford', 'year': 1964}", '{}', "NameError: name 'x' is not defined"]} />
          <${P} small=${true}>${X('Each program starts from the three pairs. <b>del</b> with a key: one pair. <b>clear()</b>: empty. <b>del x</b>: gone completely.', 'كل برنامج بيبدأ من التلات أزواج. الـ <b>del</b> ومعاها key: زوج واحد. والـ <b>clear</b>: فاضية. و <b>del x</b>: اتمسحت خالص.')}</${P}>
          <${Grow} />
          <${Talk} who="interp">${X('The same three words as with lists. You already knew this page.', 'نفس الكلام اللي قلناه في الـ lists. إنت كنت عارف الصفحة دي أصلًا.')}</${Talk}>`),

        page(html`<${Fig} name="ic-dict-ops" head=${t('Run the lines on the Ford', 'شغّل السطور على الـ Ford')} />`),

        page(html`
          <${H2}>${t('A dictionary of dictionaries', 'الـ dictionary اللي جواها dictionaries')}</${H2}>
          <${PY} c=${['x = {', '  "child1": {"name": "Emil",', '             "year": 2004},', '  "child2": {"name": "Tobias",', '             "year": 2007},', '  "child3": {"name": "Linus",', '             "year": 2011}', '}', 'print(x["child2"]["name"])']} o=${['Tobias']} />
          <${Hand}>${t('Start with the outer dictionary.', 'ابدأ من الخارجية وادخل لجوه.')}</${Hand}>
          <${Grow} />
          <${Box} kind="brain">${S('How do you get the year of Linus?', 'إزاي تجيب سنة Linus؟')}
            <${Reveal} id="linus"><p className="hf-p"><code>x["child3"]["year"]</code></p></${Reveal}></${Box}>`, t('Nested dictionaries', 'الـ nested dictionaries')),

        page(html`<${Fig} name="ic-nested-dict" head=${t('LAB 7: print the value of history', 'تمرين LAB 7: اطبع قيمة history')} />`),

        page(html`<${Box} kind="exam" title=${LAB}>${mq('l-hist', /value of the key history/)}</${Box}>`),

        page(html`
          <${H2}>${t('The dictionary methods', 'الـ methods بتاعة الـ dictionary')}</${H2}>
          <${TB} cols="88px 1fr" rows=${[
            ['get()', 'Returns the value of the specified key', 'بترجّع قيمة الـ key'], ['keys()', "Returns a list containing the dictionary's keys", 'بترجّع list فيها كل الـ keys'], ['values()', 'Returns a list of all the values in the dictionary', 'بترجّع list فيها كل القيم'], ['items()', 'Returns a list containing a tuple for each key value pair', 'بترجّع list فيها tuple لكل زوج'], ['update()', 'Updates the dictionary with the specified key-value pairs', 'بتحدّث الـ dictionary بالأزواج اللي تديهالها'], ['pop()', 'Removes the element with the specified key', 'بتشيل العنصر بالـ key'], ['popitem()', 'Removes the last inserted key-value pair', 'بتشيل آخر زوج دخل'], ['clear()', 'Removes all the elements from the dictionary', 'بتشيل كل العناصر'], ['len()', 'Returns the number of items in a dictionary', 'عدد العناصر']].map(r => ['<code>' + r[0] + '</code>', t(r[1], r[2])])} />
          <${Grow} />
          <${Hand}>${t('"Returns a list": the lab\'s words (see the view object).', 'كلمة list هنا كلام المعمل (افتكر الـ view object).')}</${Hand}>`),

        page(html`
          <${H2}>${t('List or dictionary?', 'تستخدم list ولا dictionary؟')}</${H2}>
          <${TB} cols="78px 1fr 1fr" head=${true} rows=${[['', 'List', 'Dictionary'], [t('Brackets', 'الأقواس'), t('square', 'مربعة') + ' <code>[ ]</code>', t('curly', 'معقوفة') + ' <code>{ }</code>'], [t('Access', 'الوصول'), t('by <b>index</b>', 'برقم الـ <b>index</b>'), t('by <b>key</b>', 'بالـ <b>key</b>')], [t('Duplicates', 'التكرار'), t('allowed', 'مسموح'), t('no duplicate keys', 'الـ key مش بيتكرر')]]} />
          <${Box} kind="pencil">
            ${S('<b>L</b> for list, <b>D</b> for dictionary (our own cases).', 'تختار <b>L</b> للـ list ولا <b>D</b> للـ dictionary؟ (من عندنا)')}
            <${Sort} id="ld" bins=${[['L', 'list'], ['D', 'dictionary']]} items=${[[t('marks in the order of the exams', 'درجات طالب بترتيب الامتحانات'), 0], [t('a phone number for each name', 'رقم تليفون لكل اسم'), 1], [t('names in a queue, some repeated', 'طابور ممكن الاسم يتكرر فيه'), 0], [t('brand, model and year of a car', 'ماركة وموديل وسنة عربية واحدة'), 1]]} /></${Box}>`),

        page(html`
          <${H2}>${t('Write it yourself', 'اكتبها بنفسك')}</${H2}>
          <${P} small=${true}>${X('Paper and pen first, then check.', 'ورقة وقلم الأول، وبعدين راجع.')}</${P}>
          <${P} small=${true}>${X('<b>1.</b> Sort [3,7,1,6,9,2,5,8] in descending order in one line.', '<b>السؤال الأول:</b> رتّب <bdi dir="ltr">[3,7,1,6,9,2,5,8]</bdi> تنازلي في سطر واحد.')}</${P}>
          <${Reveal} id="w1"><${PY} c=${['x.sort(reverse = True)']} /></${Reveal}>
          <${P} small=${true}>${X('<b>2.</b> Read the width and the height, and print the perimeter of the rectangle.', '<b>السؤال التاني:</b> اقرا العرض والطول، واطبع محيط المستطيل.')}</${P}>
          <${Reveal} id="w2"><${PY} c=${['width = float(input("Width: "))', 'height = float(input("Height: "))', 'print(2*(width+height))']} /></${Reveal}>
          <${P} small=${true}>${X('<b>3.</b> remove("b"), pop(1), del x[0], clear() on x = ["a", "b", "c"]: what is left each time?', '<b>السؤال التالت:</b> على <bdi dir="ltr">["a", "b", "c"]</bdi> جرّب <code>remove("b")</code> و <code>pop(1)</code> و <code>del x[0]</code> و <code>clear()</code>. إيه اللي بيفضل كل مرة؟')}</${P}>
          <${Reveal} id="w3"><${PY} c=${['["a", "c"]    # remove("b")', '["a", "c"]    # pop(1)', '["b", "c"]    # del x[0]', '[]            # clear()']} /></${Reveal}>`, t('Practice and summary', 'تدريب ومراجعة')),

        page(html`
          <${Bullets} items=${A ? [
            'الـ input بترجّع <b>نص</b> ‡ حوّله بـ float أو int.', 'العد من <b>0</b>، وآخر حرف <bdi dir="ltr">-1</bdi>، والنهاية في الـ slice <b>مش محسوبة</b>.', 'الـ string methods بترجّع نص جديد، والأصل زي ما هو ‡', 'الـ escape: علامة backslash قبل الحرف الممنوع.', 'الـ int بتقطع، والـ round للأقرب، والـ ceil لفوق، والـ floor لتحت.', 'الـ sqrt والـ log والـ floor والـ ceil والـ exp محتاجين import.', 'الـ list: مترتبة وبتتغيّر والتكرار مسموح.', 'الـ remove بالقيمة، والـ pop بالمكان، والـ reverse مش بترتّب ‡', 'الـ dictionary: بتوصل بالـ key، والـ key مش بيتكرر.'
          ] : [
            'input() gives <b>text</b> ‡ Change it with float() or int().', 'Count from <b>0</b>; the last is -1; the end of a slice is <b>not included</b>.', 'String methods return a new string; the original stays ‡', 'Escape: a backslash before the illegal character.', 'int() cuts, round() goes to the nearest, ceil() up, floor() down.', 'sqrt, log, floor, ceil and exp need an import.', 'List: ordered, changeable, duplicates allowed.', 'remove() by value, pop() by index; reverse() does not sort ‡', 'Dictionary: access by key, no duplicate keys.'
          ]} />`),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You speak Python now', 'بقيت بتتكلم Python')}</${H1}>
            <${P}>${t('And you know why 5 and 3 made 53.', 'وعرفت ليه 5 و 3 طلعوا 53.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [9], t: Date.now() } }}>${t('Take the Lecture 9 quiz', 'حل كويز المحاضرة 9')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 9, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 9, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
