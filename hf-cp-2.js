// Head First chapter for Computer Programming Lecture 2 (built on hf.js), English + Egyptian Arabic, same pages in both.
// The first C++ program, comments, variables and their names, declaration, the six types, scope, const, escape sequences, streams, cin / cout, getline ‡,
// the percentage program, Lab 1, Lab 2, and find-the-error practice. Every fact comes from the lecture's notes; every program was compiled and run with g++; what is ours says "ours".
(function () {
  const H = window.HF; H.chapters.cp = H.chapters.cp || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';
  const TT = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  if (!document.getElementById('hf-css-cp2')) {
    const s = document.createElement('style'); s.id = 'hf-css-cp2';
    s.textContent = `
.hfb .hf-code, .hfb .hf-cp2-tb, .hfb .hf-cp2-scr, .hfb .hf-cp2-game{ font-variant-ligatures:none; }
.hfb .hf-code.hf-in{ font-size:13.5px; }
.hfb .hf-cp2-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-cp2-tb > span{ padding:4px 6px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; overflow-wrap:anywhere; }
.hfb .hf-cp2-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-cp2-tb > span.k{ font-weight:700; background:var(--hf-grey); } .hfb .hf-cp2-tb code{ font:600 13px/1.3 var(--mono); background:none; padding:0; }
.hf-ar .hf-cp2-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.45; }
.hfb .hf-cp2-scr{ border:1.6px solid var(--hf-line); border-radius:7px; padding:5px 9px 6px; background:var(--paper); direction:ltr; text-align:left; font:600 13.5px/1.4 var(--mono); color:var(--ink); }
.hfb .hf-cp2-scr small{ display:block; font:700 13px/1.25 var(--body); color:var(--graphite); } .hfb .hf-cp2-scr div{ white-space:pre-wrap; min-height:1.4em; overflow-wrap:anywhere; }
.hfb .hf-cp2-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; }
.hfb .hf-cp2-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-cp2-ol li > i{ position:absolute; left:0; top:0; width:20px; height:20px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/20px var(--body); text-align:center; }
.hf-ar .hf-cp2-ol li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-cp2-ol li > i{ left:auto; right:0; top:1px; }
.hfb .hf-cp2-ol code{ font-family:var(--mono); font-size:.88em; }
.hfb .hf-cp2-game{ border:2px solid var(--hf-line); border-radius:8px; padding:9px; display:grid; gap:8px; background:var(--paper); }
.hfb .hf-cp2-pick{ display:grid; grid-template-columns:1fr; gap:5px; direction:ltr; }
.hfb .hf-cp2-pick button{ font:600 13.5px/1.25 var(--mono); font-variant-ligatures:none; text-align:left; white-space:pre-wrap; min-height:33px; padding:4px 10px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-cp2-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-cp2-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-cp2-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:56px; } .hf-ar .hf-cp2-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-cp2-io{ display:grid; grid-template-columns:1fr 16px 1fr 16px 1fr; align-items:center; direction:ltr; text-align:center; font:800 13.5px/1.15 var(--body); color:var(--ink); }
.hfb .hf-cp2-io > b{ border:2px solid var(--hf-k); border-radius:8px; padding:10px 2px; background:color-mix(in srgb, var(--hf-k) 12%, var(--paper)); } .hfb .hf-cp2-io > i{ font-style:normal; color:var(--hf-k); }
.hfb .hf-cp2-mem{ display:grid; grid-template-columns:56px 70px 1fr; direction:ltr; font:600 13.5px/1.2 var(--mono); color:var(--ink); max-width:290px; } .hfb .hf-cp2-mem > span{ padding:7px 6px; } .hfb .hf-cp2-mem > b{ border:1.6px solid var(--hf-line); margin-top:-1.6px; padding:7px 6px; text-align:center; background:color-mix(in srgb, var(--hf-k) 14%, var(--paper)); } .hfb .hf-cp2-mem > em{ font:700 13px/1.2 var(--body); padding:4px 6px; color:var(--graphite); }
`;
    document.head.appendChild(s);
  }

  // read the code, pick what happens. it: { c: code lines, o: options, a: right index, en, ar }
  function PickGame({ id, items, ask }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {}), it = items[k], p = pick[k], right = items.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-cp2-game hf-in"><${H.K.Code} lines=${it.c} />
      <div className="hf-cp2-pick">${it.o.map((o, j) => html`<button key=${k + '-' + j} className=${p == null ? '' : j === it.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${o}</button>`)}</div>
      <p className="hf-cp2-fb">${p == null ? ask : TT((ar ? (p === it.a ? 'صح! ' : 'مش دي. ') : (p === it.a ? 'Right. ' : 'Not that one. ')) + (ar ? it.ar : it.en))}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % items.length)}>${ar ? 'اللي بعده' : 'Next one'}</button><button className="hf-btn" onClick=${() => { const n = {}; items.forEach((x, j) => { n[j] = x.a; }); setPick(n); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button><span className="hf-score"><bdi dir="ltr">${Object.keys(pick).length ? right + ' / ' + items.length : (k + 1) + ' / ' + items.length}</bdi></span></div></div>`;
  }
  const COMM = [
    { c: ['// cout << "x+y=\\t"<<x+y;'], o: ['x+y=', 'x+y=     and the sum', 'nothing'], a: 2, en: 'The whole line is a comment. (Midterms 2023/24 A and B, and both undated midterms.)', ar: 'السطر كله comment. (جه في midterm <bdi dir="ltr">2023/24 A, B</bdi> وفي الاتنين اللي من غير سنة.)' },
    { c: ['cout << "One ";', '/* cout << "Two ";', 'cout << "Three "; */', 'cout << "Four";'], o: ['One Four', 'One Three Four', 'One Two Three Four'], a: 0, en: 'The block comment covers the second and the third line.', ar: 'الـ block comment مغطي السطر التاني والتالت.' },
    { c: ['cout << "Hi"; // cout << "Bye";'], o: ['Hi', 'HiBye', 'nothing'], a: 0, en: 'Only what comes after // is a comment. The statement before it runs.', ar: 'اللي بعد الـ // بس هو الـ comment. الأمر اللي قبله بيتنفذ.' },
    { c: ['cout << "// Hi";'], o: ['// Hi', 'Hi', 'nothing'], a: 0, en: 'Inside double quotes // is ordinary text ‡.', ar: 'جوه الـ double quotes الـ // نص عادي ‡.' }];
  const ESCS = [
    { c: ['cout << " one\\two\\three";'], o: [' one\\two\\three', ' one     wo      hree', ' one two three'], a: 1, en: 'one, a tab, wo, a tab, hree: each <code>\\t</code> takes a letter t. (Midterm 2023/24, A and B.)', ar: 'الناتج فيه tab مرتين، وكل <code>\\t</code> أخدت حرف t من الكلمة. (جه في midterm 2023/24 نموذج A و B.)' },
    { c: ['cout << "C:\\\\new\\\\table";'], o: ['C:\\new\\table', 'C:\\\\new\\\\table', 'C:newtable'], a: 0, en: 'Each pair <code>\\\\</code> displays one backslash.', ar: 'كل <code>\\\\</code> بتطبع backslash واحدة.' },
    { c: ['cout << "Hello";', 'cout << "World";'], o: ['Hello\nWorld', 'Hello World', 'HelloWorld'], a: 2, en: 'A new cout does not start a new line, and it adds no space.', ar: 'كل cout جديدة مش بتنزل سطر ولا بتحط مسافة.' },
    { c: ['cout << "Say \\"Hi\\"";'], o: ['Say Hi', 'Say "Hi"', 'Say \\"Hi\\"'], a: 1, en: 'Each <code>\\"</code> displays a double quote without ending the text.', ar: 'كل <code>\\"</code> بتطبع علامة تنصيص من غير ما تقفل النص.' }];

  H.chapters.cp[2] = {
    title: 'C++ Basics: Variables, Data Types and Input / Output', kicker: 'Chapter 2', run: 'variables, types, cin and cout',
    ar: { title: 'أول برنامج: المتغيرات والأنواع والإدخال والإخراج', kicker: 'الفصل 2', run: 'المتغيرات والأنواع والـ cin والـ cout' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Code, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 2), arQ = ((window.AR && window.AR.cp && window.AR.cp.lectures && window.AR.cp.lectures[2]) || {}).quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without)
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false), PQ = t('Practice questions', 'أسئلة تدريب');
      // two finals ask the same sentence with different names, so these are found by their options
      const opt = (id, re) => { const i = lec.quiz.findIndex(x => x.src && x.o.some(o => re.test(strip(o[0])))); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      // part menu: names of the notes sections
      const SEC = A ? ["مقدمة عن البرمجة بـ C++", "أول برنامج، سطر سطر", "الـ Comments", "الـ Variables وقواعد التسمية الستة", "الكلمات المحجوزة وتمرين valid / not valid", "الـ declaration والـ initialization", "أنواع البيانات الأساسية", "الـ scope: متغير global ومتغير local", "الثوابت بكلمة const", "الـ Escape Sequences", "الـ input والـ output: الـ streams وcin وcout", "برنامج المحاضرة: النسبة المئوية", "لاب 1: Visual Studio وHello World والجمع", "لاب 2: المساحات والجذر التربيعي وإجمالي الثواني", "اكتشف الأخطاء: تدريب على الفاينال"]
        : ["Introduction to C++ programming", "The first program, line by line", "Comments", "Variables and the 6 naming rules", "Reserved words, and the valid / not valid exercise", "Declaring and initializing variables", "Basic C++ data types", "Scope of variables: global and local", "Constants with const", "Escape sequences", "Basic input and output: streams, cin and cout", "Lecture program: the percentage", "Lab 1: Visual Studio, Hello World and the sum", "Lab 2: areas, square root and total seconds", "Find the errors: practice for the final"];
      let secWas = -1;
      const page = (el, sec) => { const go = typeof sec === 'number' && sec !== secWas && (sec > 0 || secWas < 0); if (go) secWas = sec; return { el, sec: typeof sec === 'number' ? (go ? SEC[sec] : undefined) : sec }; };
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const OL = ({ items }) => html`<ol className="hf-cp2-ol hf-in">${items.map((x, i) => html`<li key=${i}><i>${i + 1}</i>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows }) => html`<div className="hf-cp2-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Out = ({ out, input }) => html`<div className="hf-cp2-scr hf-in">${input && html`<small>${'Typed by the user: ' + input}</small>`}<small>Screen</small>${out.map((x, i) => html`<div key=${i}>${x}</div>`)}</div>`;
      // a whole program with its real output (input = what the user types)
      const Prog = ({ lines, input, out }) => html`<${React.Fragment}><${Code} lines=${lines} />${out && html`<${Out} out=${out} input=${input} />`}</${React.Fragment}>`;
      const two = (a, b) => html`<${Box} kind="exam">${a}<${Gap} h=${10} />${b}</${Box}>`;
      const C = '<bdi dir="ltr">C++</bdi>';
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You will meet a line that looks perfect, compiles, and still prints a wrong answer. How would you notice, if the computer says nothing?', 'هتقابل سطر شكله سليم وبيعمل compile، ومع ذلك بيطبع إجابة غلط. هتكتشف إزاي والكمبيوتر ساكت؟')}</${Box}>
          <${P} small=${true}>${X('Last chapter we planned programs with shapes and pseudocode. Now we type them in C++: text on the screen, values in memory, input from the keyboard.', `الفصل اللي فات خططنا البرامج بأشكال و pseudocode. دلوقتي هنكتبها بـ ${C}: نص على الشاشة، وقيم في الـ memory، و input من الـ keyboard.`)}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('This mark means: true, but not written on the slides, or the slide has a mistake.', 'العلامة دي معناها: معلومة صح بس مش مكتوبة في السلايدز، أو السلايد فيه غلطة.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Type every program yourself. Reading code is not enough.', 'اكتب كل برنامج بإيدك. القراية لوحدها مش كفاية.')}</${Hand}>`, 0),

        page(html`
          <div className="hf-open"><div className="hf-chap"><span className="n">2</span><span className="t">${t('variables, data types, cin and cout', 'المتغيرات والأنواع والإدخال والإخراج')}</span></div></div>
          <${H1}>${t('Say hello to the machine', 'قول أهلاً للكمبيوتر')}</${H1}>
          <${Talk} who="dev">${t('I typed Cout instead of cout. One letter! Does it matter?', 'كتبت Cout بدل cout. حرف واحد! هتفرق؟')}</${Talk}>
          <${Talk} who="compiler" flip=${true}>${t('It does. For me Cout and cout are two different names, and I know only one.', 'تفرق طبعًا. دول عندي اسمين مختلفين، وأنا أعرف واحد بس.')}</${Talk}>
          <${Box} kind="exam" title=${t('Why this chapter pays', 'الفصل ده بيجيب درجات')}>${S('Finals ask about names, types, comments and escape sequences in true or false and in multiple choice, and four finals give a code and ask you to <b>find its errors</b>.', 'الفاينال بيسأل في الأسماء والأنواع والـ comments والـ escape sequences صح وغلط واختياري، وفي 4 امتحانات final جه كود و <b>طلّع الأخطاء</b>.')}</${Box}>`, 0),

        page(html`
          <${H2}>${t('What is a program?', 'يعني إيه program؟')}</${H2}>
          <${Def}>${X('<b>Program</b>: used to describe the <b>set of written instructions created by the programmer</b>.', 'الـ <b>program</b> هو <b>مجموعة التعليمات المكتوبة اللي عملها المبرمج</b>.')}</${Def}>
          <div className="hf-cp2-io hf-in"><b>C++ code</b><i>→</i><b>Compiler</b><i>→</i><b>Machine code</b></div>
          <${P} small=${true}>${X('A compiler automatically translates the high-level language. The computer stores and processes the instructions as binary digits (1\'s and 0\'s) called <b>machine code</b>.', 'الـ compiler بيترجم الـ high-level language أوتوماتيك. والكمبيوتر بيخزّن التعليمات وينفّذها كأصفار ووحايد اسمها <b>machine code</b>.')}</${P}>
          <${H3}>${X('Why C++?', `ليه ${C}؟`)}</${H3}>
          <${P} small=${true}>${X('It is very popular for <b>performance-critical applications that rely on speed</b>. The slide lists five uses:', 'مشهورة جدًا في <b>البرامج اللي السرعة فيها أساسية</b>. والسلايد كاتب خمس استخدامات:')}</${P}>
          <${OL} items=${A ? ['تصميم <b>web browsers</b>', 'تطبيقات <b>medical</b>', 'أنظمة <b>embedded</b>', 'تصميم <b>O.S.</b>', 'تصميم <b>compilers</b>'] : ['design web browsers', 'medical applications', 'embedded systems', 'design O.S.', 'design compilers']} />`, 0),

        page(html`
          <${H2}>${t('Your first program', 'أول برنامج ليك')}</${H2}>
          <${P} small=${true}>${X('The best way to start learning a programming language is by writing a program.', 'أحسن طريقة تبدأ بيها تعلّم لغة برمجة إنك تكتب برنامج.')}</${P}>
          <${Prog} lines=${['// printing a line of text.', '#include <iostream>', 'using namespace std;', 'int main ( )', '{', 'cout << "Hello World!";', 'return 0;', '}']} out=${['Hello World!']} />
          <${P} small=${true}>${X('<b>Six parts, in order:</b> comments, load iostream, declare namespace, main, print, exit.', 'البرنامج <b>ست أجزاء بالترتيب</b>: comments، وتحميل iostream، والـ namespace، و main، والطباعة، والخروج.')}</${P}>
          <${Hand}>${t('learn this skeleton by heart: every program starts here', 'احفظ الهيكل ده: كل برنامج بيبدأ منه')}</${Hand}>`, 1),

        page(html`<${Fig} name="cp-firstprog" head=${t('The six parts, one at a time', 'الست أجزاء واحد واحد')} />`, 1),

        page(html`
          <${H2}>${t('Line by line: before main', 'سطر سطر: اللي قبل main')}</${H2}>
          <${H3}><code>#include ${'<iostream>'}</code></${H3}>
          <${P} small=${true}>${X('Includes the contents of the file <code>&lt;iostream&gt;</code>, which includes input/output operations such as printing to the screen. Lines beginning with <b>#</b> are instructions to the compiler\'s <b>preprocessor</b>: "what follows is a file name, find that file and insert its contents right here".', 'بيحط محتوى الملف <code>&lt;iostream&gt;</code>، وفيه عمليات الـ input والـ output زي الطباعة. وأي سطر بيبدأ بـ <b>#</b> ده أمر للـ <b>preprocessor</b> بتاع الـ compiler: دوّر على الملف ده وحط محتواه هنا.')}</${P}>
          <${H3}><code>using namespace std;</code></${H3}>
          <${P} small=${true}>${X('All the elements of the standard C++ library are declared within a namespace named <b>std</b>. The lab adds: it avoids problems with other libraries which may also use these names.', `كل عناصر مكتبة ${C} الأساسية متعلنة جوه namespace اسمه <b>std</b>. واللاب زوّد: ده بيمنع المشاكل مع مكتبات تانية ممكن تستخدم نفس الأسماء.`)}</${P}>
          <${Box} kind="watch">${S('No semicolon after <code>#include &lt;iostream&gt;</code> and none after <code>int main ( )</code>. But <code>using namespace std;</code> needs one: the final 2021/22 left it out.', 'مفيش semicolon بعد <code>#include &lt;iostream&gt;</code> ولا بعد <code>int main ( )</code>. لكن <code>using namespace std;</code> لازم لها، ودي كانت غلطة في final 2021/22.')}</${Box}>`, 1),

        page(html`
          <${H2}>${t('Line by line: main', 'سطر سطر: الـ main')}</${H2}>
          <${TB} cols="92px 1fr" rows=${A ? [['السطر', 'معناه'], ['<code>int main ( )</code>', 'التنفيذ بيبدأ من هنا. أي برنامج فيه function أو أكتر، ولازم واحدة منهم main. وكلمة int معناها إنها "بترجّع" integer.'], ['<code>{ }</code>', 'القوس الشمال بيبدأ الـ body بتاع أي function، واليمين بيقفله.'], ['<code>cout &lt;&lt;</code>', 'بيطبع الـ string اللي بين علامات التنصيص.'], ['<code>return 0;</code>', 'خروج من الـ function. والصفر معناه إن البرنامج <b>خلص بنجاح</b>.']] : [['Line', 'What it means'], ['<code>int main ( )</code>', 'Program execution begins here. A program has one or more functions, one of which must be main. int: main "returns" an integer (whole number).'], ['<code>{ }</code>', 'A left brace begins the body of every function, a right brace ends it.'], ['<code>cout &lt;&lt;</code>', 'Prints the string of characters between the quotation marks.'], ['<code>return 0;</code>', 'A way to exit a function. 0 means the program <b>terminated successfully</b>.']]} />
          <${P} small=${true}>${X('<b>All statements must end with a semicolon ;</b>', 'كل الـ statements <b>لازم تنتهي بـ semicolon</b> <code>;</code>')}</${P}>
          <${Box} kind="watch" title=${t('void main() ‡', 'كتابة void main() ‡')}>${S('The labs and one slide write <code>void main()</code>. Visual Studio accepts it, but standard C++ does not: g++ says "::main must return int". In the exam write <code>int main()</code> and <code>return 0;</code>', `اللاب وسلايد واحدة كاتبين <code>void main()</code>. الـ Visual Studio بيقبلها، لكن ${C} القياسية لأ. في الامتحان اكتب <code>int main()</code> و <code>return 0;</code>`)}</${Box}>`, 1),

        page(two(mq('x-main', /^A program must have a main/), mq('x-semi', /^A C\+\+ code line ends/)), 1),
        page(two(mq('x-cout', /^Which of the following is the correct syntax to print/), mq('x-ios', /^To use cin and cout the program/)), 1),

        page(html`
          <${H2}>${t('Comments: notes for humans', 'الـ comments: كلام للبشر')}</${H2}>
          <${Def}>${X('A <b>comment</b> is a message to everyone who reads the source program and is used to <b>document source code</b>.', 'الـ <b>comment</b> رسالة لأي حد بيقرا الـ source program، وبنستخدمه <b>لتوثيق الكود</b>.')}</${Def}>
          <${UL} items=${A ? ['بيخلي البرنامج أسهل في القراية وشكله ملفت.', 'اسمه <b>non executable statement</b>، والـ compiler <b>دايمًا بيتجاهله</b>.', 'بيتكتب <b>في أي مكان وأي عدد من المرات</b>.', '<b>مش بيكبّر</b> حجم الـ executable file.'] : ['It makes the program more readable and eye catching.', 'It is a <b>non executable statement</b>, <b>always neglected by the compiler</b>.', 'It can be written <b>anywhere and any number of times</b>.', 'It does <b>not</b> increase the size of the executable file.']} />
          <${Box} kind="watch">${S('Forget the characters <code>//</code> or <code>/* */</code> and the compiler reads your words as C++ expressions: most likely one or several error messages.', `لو نسيت <code>//</code> أو <code>/* */</code>، الـ compiler هيقرا كلامك على إنه كود ${C}، وغالبًا هيطلعلك error أو أكتر.`)}</${Box}>
          <${Hand}>${t('a cout inside a comment prints nothing', 'أي cout جوه comment مش بتطبع حاجة')}</${Hand}>`, 2),

        page(html`
          <${H2}>${t('Two kinds of comments', 'نوعين من الـ comments')}</${H2}>
          <${P} small=${true}>${X('<b>1. Single line:</b> starts with <code>//</code>, ends with the end of the line. <b>2. Multiple line (block):</b> starts with <code>/*</code>, ends with <code>*/</code>.', 'الأول <b>single line</b>: بيبدأ بـ <code>//</code> وبيخلص بنهاية السطر. والتاني <b>multiple line</b> (أو block): بيبدأ بـ <code>/*</code> وبيخلص بـ <code>*/</code>.')}</${P}>
          <${Prog} lines=${['/* my second program in C++', 'with more comments */', '#include <iostream>', 'using namespace std;', 'int main ( )', '{', 'cout << "Hello World! ";', '// prints Hello World!', 'cout << "I\'m a C++ program";', "// prints I'm a C++ program", 'return 0;', '}']} out=${["Hello World! I'm a C++ program"]} />
          <${Hand}>${t('one line: nothing asked for a new one', 'سطر واحد: محدش طلب سطر جديد')}</${Hand}>`, 2),

        page(html`<${H2}>${t('What prints?', 'هيطبع إيه؟')}</${H2}>
          <${PickGame} id="comm" items=${COMM} ask=${t('Read the code, then choose what appears on the screen.', 'اقرا الكود واختار اللي هيظهر على الشاشة.')} />`, 2),

        page(two(mq('x-any', /^Comments can be written anywhere/), mq('x-multi', /^The characters \/\/ are added/)), 2),
        page(html`<${Box} kind="exam">${mq('x-stmt', /^Comments are statements/)}</${Box}>`, 2),

        page(html`
          <${H2}>${t('From your text to a running program', 'من الكود لبرنامج شغال')}</${H2}>
          <${OL} items=${A ? ['الـ <b>edit</b>: بتكتب الكود.', 'الـ <b>compile</b>: بيحوله لـ object code ويطلع أخطاء الـ syntax.', 'الـ <b>link</b>: الـ linker بيربطه بالمكتبات ويطلع الـ executable.', 'الـ <b>execute</b>: الـ CPU بينفذه أمر أمر.'] : ['<b>Edit:</b> you write the code.', '<b>Compile:</b> it becomes object code, and the syntax errors appear.', '<b>Link:</b> the linker joins it with the library routines and makes the executable.', '<b>Execute:</b> the CPU runs it one instruction at a time.']} />
          <${Box} kind="exam">${mq('x-carry', /^The computer will carry out/)}</${Box}>`, 2),

        page(html`
          <${Box} kind="exam">${mq('x-form', /^Which of the following is used for comments/)}</${Box}>
          <${Dumb} qa=${A ? [['ولو نسيت أقفل الـ <code>/*</code>؟', 'الـ compiler بيقف ويقول unterminated comment ‡.'], ['في السلايد screenshot فيها <code>clrscr()</code> و <code>getch()</code>. أكتبهم؟', `لأ، دي من compiler قديم (Turbo ${C}) ‡. ركّز على الـ comments بس: <code>// Input two numbers</code> سطر واحد، والتلات سطور اللي بين <code>/*</code> و <code>*/</code> block.`]] : [['What if I forget the closing */ ?', 'g++ stops with "unterminated comment" ‡.'], ['One slide shows <code>clrscr()</code> and <code>getch()</code>. Do I copy them?', 'No, it is an old compiler (Turbo C++) ‡. Look only at its comments: <code>// Input two numbers</code> is single line, and the three lines between <code>/*</code> and <code>*/</code> are a block.']]} />`, 2),

        page(html`
          <${H2}>${t('Variables: named places in memory', 'المتغيرات: أماكن ليها أسماء')}</${H2}>
          <${Def}>${X('A <b>variable</b> is a <b>name given to a memory location whose contents can be changed during program execution</b>.', 'الـ <b>variable</b> <b>اسم لمكان في الـ memory محتواه ممكن يتغير والبرنامج شغال</b>.')}</${Def}>
          <${P} small=${true}>${X('It holds <b>one value at a time</b>; a new value replaces the old one. Its unique name is called an <b>identifier</b>.', 'بيشيل <b>قيمة واحدة في المرة</b>، والجديدة بتمسح القديمة. واسمه المميز بنقول عليه <b>identifier</b>.')}</${P}>
          <div className="hf-cp2-mem hf-in"><em>name</em><em>L-value</em><em style=${{ textAlign: 'center' }}>R-value</em><span>num1</span><span>0x127e</span><b>65</b><span>num2</span><span>0x130e</span><b>100</b></div>
          <${UL} items=${A ? ['الـ <b>L-value</b> هو عنوان المكان في الـ memory.', 'الـ <b>R-value</b> هو القيمة اللي جوه المكان (65).'] : ['<b>L-value</b>: the memory address.', '<b>R-value</b>: the value within the memory (65).']} />
          <${Hand}>${t('ours: L = Location, R = what you Read there', 'من عندنا: الـ L يعني Location، والـ R اللي بتقراه جواه (Read)')}</${Hand}>`, 3),

        page(html`
          <${H2}>${t('The 6 naming rules', 'قواعد التسمية الستة')}</${H2}>
          <${OL} items=${A ? [`لغة ${C} <b>case sensitive</b>: الحرف الكبير غير الصغير. <code>Sum</code> و <code>sum</code> متغيرين.`, 'الاسم <b>كلمة واحدة</b>: حروف وأرقام و underscore <code>_</code> بس.', 'ممنوع <b>المسافات والرموز</b>:<span class="ltr"># * ? - @ ! $ % &amp;</span>', 'لازم <b>يبدأ بحرف</b>، وينفع يبدأ بـ underscore. عمره ما يبدأ برقم.', 'ماينفعش يكون من الـ <b>reserved key words</b>.', 'يكون له <b>معنى مناسب</b>.'] : ['C++ is <b>case sensitive</b>: <code>Sum</code> and <code>sum</code> are two variables.', 'Names must be <b>one word</b>: letters, digits and single underscores <code>_</code> only.', 'No <b>spaces or special characters</b>: # * ? - @ ! $ % &amp;', 'They must <b>begin with a letter</b>. They can also begin with an underscore. Never a digit.', 'They can\'t be one of the <b>reserved key words</b>.', 'They should have some <b>appropriate meaning</b>.']} />
          <${Talk} who="dev">${t('So Modern-Acadmy is not valid, but Modern_Acadmy is?', 'يعني Modern-Acadmy غلط، و Modern_Acadmy صح؟')}</${Talk}>
          <${Talk} who="compiler" flip=${true}>${t('Exactly. I read - as a minus sign.', 'بالظبط. الشرطة - عندي علامة طرح.')}</${Talk}>`, 3),

        page(html`<${Fig} name="cp-namecheck" head=${t('Try a name of your own', 'جرّب اسم من عندك')} />`, 4),

        page(html`
          <${H2}>${t('Valid or not valid?', 'الاسم صح ولا غلط؟')}</${H2}>
          <${Box} kind="pencil"><${Sort} id="nm" bins=${[['✓', 'Valid'], ['✗', 'Not valid']]} items=${[['Modern_Acadmy', 0], ['w234', 0], ['Temp?', 1], ['10rate', 1], ['A_3', 0], ['W#d', 1], ['Ahmed', 0], ['cin', 1]].map(([x, b]) => ['<bdi dir="ltr"><code>' + x + '</code></bdi>', b])} /></${Box}>`, 4),

        page(html`
          <${H2}>${t('The lecture exercise, solved', 'تمرين المحاضرة محلول')}</${H2}>
          <${P} small=${true}>${X('<b>7 valid:</b> <code>area</code>, <code>Modern_Acadmy</code>, <code>w234</code>, <code>Ahmed</code>, <code>A3</code>, <code>A_3</code>, <code>ModernAcadmy</code>. <b>7 not valid:</b>', 'السبعة <b>الصح</b>:<span class="ltr">area, Modern_Acadmy, w234, Ahmed, A3, A_3, ModernAcadmy</span>والسبعة <b>الغلط</b>:')}</${P}>
          <${TB} cols="124px 1fr" rows=${A ? [['الاسم', 'ليه غلط'], ['<code>Temp?</code>', 'فيه الرمز <code>?</code>'], ['<code>10rate</code>', 'بيبدأ برقم'], ['<code>W#d</code>', 'فيه الرمز <code>#</code>'], ['<code>1233</code>', 'بيبدأ برقم (ده رقم أصلًا)'], ['<code>cin</code>', 'كلمة محجوزة في المحاضرة'], ['<code>Modern-Acadmy</code>', 'فيه علامة الطرح'], ['<code>int</code>', 'كلمة محجوزة']] : [['Name', 'Why not'], ['<code>Temp?</code>', 'special character ?'], ['<code>10rate</code>', 'begins with a digit'], ['<code>W#d</code>', 'special character #'], ['<code>1233</code>', 'begins with a digit (it is a number)'], ['<code>cin</code>', 'reserved word in the course list'], ['<code>Modern-Acadmy</code>', 'special character - (minus)'], ['<code>int</code>', 'reserved word']]} />
          <${H3}>${t('The 24 reserved words on the slide', 'الـ 24 كلمة محجوزة في السلايد')}</${H3}>
          <${P} small=${true}><span className="ltr">int float double string short long for while if break default do case return cout continue goto char const void false class cin new</span></${P}>
          <${P} small=${true}>${X('Strictly, cin, cout and string are library names, not keywords ‡. In our exam: not valid.', 'في الأصل cin و cout و string أسماء من المكتبة مش keywords ‡. في امتحاننا: غلط.')}</${P}>`, 4),

        page(two(mq('x-valid', /^Which of the following variable names is valid/), mq('x-int', /^In the lecture exercise, why is int/)), 4),
        page(two(opt('x-num', /num_1234/), opt('x-var', /VAR_1234/)), 4),
        page(two(mq('x-spc', /^Variable names may contain spaces/), mq('x-let', /^Variable must start with a letter/)), 3),
        page(two(mq('x-case', /^Variables in C\+\+ are case/), mq('x-case2', /^Names in C\+\+ are case/)), 3),
        page(two(mq('x-chg', /^Variable is a name given/), mq('x-one', /^A variable can store only one/)), 3),

        page(html`
          <${H2}>${t('Declare it, then use it', 'أعلنه الأول، وبعدها استخدمه')}</${H2}>
          <${Def}>${X('A <b>declaration</b> is a statement that provides the <b>name of the variable and its data type</b>.', 'الـ <b>declaration</b> هو statement بيحدد <b>اسم المتغير ونوعه</b>.')}</${Def}>
          <${Code} lines=${['Data_type Variable_name;', 'int a;', 'int a = 2;', 'int n1, n2, sum;']} />
          <${UL} items=${A ? ['السطر التالت فيه <b>initialization</b>: أول قيمة مع الإعلان، وده اختياري.', 'من غيرها جوه المتغير قيمة مجهولة اسمها <b>garbage</b>، لحد ما تديله قيمة.', 'كذا متغير من نفس النوع: بينهم <b>commas</b>.'] : ['Line 3 also <b>initializes</b>: a first value in the same line. This is optional.', 'Without it the variable holds an unknown value called <b>garbage</b>, until it is assigned.', 'Several variables of one type: separate them with <b>commas</b>.']} />
          <${Box} kind="watch">${S('<code>int n1; n2;</code> is an error: the first semicolon ends the declaration. And after <code>int Total = 9;</code> the line <code>cout &lt;&lt; total;</code> does not compile: same letters, same case.', 'سطر <code>int n1; n2;</code> غلط: أول semicolon قفلت الإعلان. وبعد <code>int Total = 9;</code> السطر <code>cout &lt;&lt; total;</code> مش هيعمل compile: لازم نفس الحروف بالظبط.')}</${Box}>`, 5),

        page(html`<${Fig} name="cp-ram" head=${t('The RAM figure, step by step', 'رسمة الـ RAM خطوة خطوة')} />`, 5),
        page(two(mq('x-comma', /^The statement int A; b;/), mq('x-stm', /^Which of the following statements is correct/)), 5),

        page(html`
          <${H2}>${t('Six data types', 'ست أنواع بيانات')}</${H2}>
          <${TB} cols="60px 1fr 124px" rows=${A ? [['النوع', 'بيشيل إيه', 'الـ range'], ['<code>int</code>', 'رقم صحيح', '<span class="ltr">-2147483648 to 2147483647<br>unsigned: 0 to 4294967295</span>'], ['<code>char</code>', 'حرف واحد زي <code>\'a\'</code> أو <code>\'$\'</code>', 'مش في السلايد'], ['<code>bool</code>', 'قيمة Boolean: <bdi dir="ltr">1 (true)</bdi> أو <bdi dir="ltr">0 (false)</bdi>', '<span class="ltr">true or false</span>'], ['<code>float</code>', 'رقم حقيقي فيه كسر', '<span class="ltr">+/- 3.4e +/- 38 (~7 digits)</span>'], ['<code>double</code>', 'رقم عشري بدقة مضاعفة (double precision)', '<span class="ltr">+/- 1.7e +/- 308 (~15 digits)</span>'], ['<code>string</code>', 'حروف ورا بعض: كلمات أو جمل', 'مش في السلايد']] : [['Type', 'Description', 'Range'], ['<code>int</code>', 'Integer number', 'signed: -2147483648 to 2147483647; unsigned: 0 to 4294967295'], ['<code>char</code>', "Single character such as 'a', 'A', '$'", 'not on the slide'], ['<code>bool</code>', 'Boolean value: 1 (true) or 0 (false)', 'true or false'], ['<code>float</code>', 'Real number that has a fractional part', '+/- 3.4e +/- 38 (~7 digits)'], ['<code>double</code>', 'Double precision floating point number', '+/- 1.7e +/- 308 (~15 digits)'], ['<code>string</code>', 'Sequence of characters, such as words or sentences', 'not on the slide']]} />
          <${Hand}>${t('float 7 digits, double 15: double is about double', 'الـ float حوالي 7 أرقام، والـ double حوالي 15')}</${Hand}>`, 6),

        page(html`<${Fig} name="cp-sixtypes" head=${t('One example of each', 'مثال على كل نوع')} />`, 6),

        page(html`
          <${H2}>${t('Pick the right type', 'اختار النوع الصح')}</${H2}>
          <${Box} kind="pencil"><${Match} id="ty" left=${['String', 'Integer', 'Float', 'Character', 'Boolean']} answer=${[3, 0, 4, 1, 2]} right=${['7, 12, 999', "97 in ASCII is 'a'", 'TRUE, FALSE', 'hello world, Bob123', '3.15, 9.06, 00.13']} /></${Box}>
          <${Box} kind="watch">${S("<code>char ch = 'a';</code> takes <b>single</b> quotes, <code>string s = \"white\";</code> takes <b>double</b>. Write true and false in small letters ‡.", "الـ char بين <b>single quotes</b>: <code>char ch = 'a';</code> والـ string بين <b>double quotes</b>: <code>string s = \"white\";</code> واكتب true و false بحروف صغيرة ‡.")}</${Box}>
          <${P} small=${true}>${X('<code>int a = 3.99;</code> stores <b>3</b> ‡. Bytes ‡: char, bool 1; int, float 4; double 8.', 'السطر <code>int a = 3.99;</code> بيخزن <b>3</b> ‡. الأحجام ‡: الـ char والـ bool بايت، والـ int والـ float أربعة، والـ double تمانية.')}</${P}>`, 6),

        page(two(mq('x-bool', /^There are only two possible values/), mq('x-stor', /^All data types take up/)), 6),
        page(two(mq('x-1954', /^Using which of the following data type/), mq('x-flt', /^Float and double are related/)), 6),
        page(html`<${Box} kind="exam">${mq('x-real', /^Which one is not a correct variable type/)}</${Box}><${Box} kind="exam" title=${PQ}>${pq('p-3b', /^Which type can store the value 3000000000/)}</${Box}>`, 6),

        page(html`
          <${H2}>${t('Scope: who can see it?', 'الـ scope: مين شايفه؟')}</${H2}>
          <${UL} items=${A ? ['الـ <b>global</b>: متعلن في جسم الـ source code الأساسي، <b>بره كل الـ functions</b>.', 'الـ <b>local</b>: متعلن <b>جوه جسم function أو block</b>. والـ block هو الكود اللي بين <code>{ }</code>.'] : ['<b>Global</b> variable: declared in the main body of the source code, <b>outside all functions</b>.', '<b>Local</b> variable: declared <b>within the body of a function or a block</b>. A block is the code between { and }.']} />
          <${Prog} lines=${['#include <iostream>', 'using namespace std;', 'int g = 5;     // global', 'int main()', '{', 'int x = 2;     // local to main', 'cout << g + x; // prints 7', 'return 0;', '}']} out=${['7']} />
          <${P} small=${true}>${X('(Our example ‡.) A local variable is known only inside its own block.', '(المثال من عندنا ‡.) والـ local معروف جوه الـ block بتاعه بس.')}</${P}>`, 7),

        page(html`<${Fig} name="cp-globloc" head=${t('Which variables are known here?', 'مين معروف في السطر ده؟')} />`, 7),

        page(html`
          <${H2}>${t('Constants: hands off', 'الثوابت: ممنوع اللمس')}</${H2}>
          <${Def}>${X('<b>Constants</b> refer to <b>fixed values that the program may not alter</b>.', 'الـ <b>constants</b> <b>قيم ثابتة البرنامج مايقدرش يغيّرها</b>.')}</${Def}>
          <${Code} lines=${['const Data_type Constant_name', '      = Constant_value;']} />
          <${Code} lines=${['const int a = 10;', 'const float PI = 3.14;', 'const string name = "Ahmed";']} />
          <${P} small=${true}>${X('(The slide forgets the semicolon of the last one ‡.)', '(السلايد نسي الـ semicolon في آخر واحد ‡.)')}</${P}>
          <${TB} cols="1fr 98px" rows=${A ? [['الإعلان', 'صح ولا غلط'], ['<code>const int var;</code>', 'غلط: مفيش قيمة'], ['<code>const int var; var = 5;</code>', 'غلط: القيمة جت متأخر'], ['<code>const int var = 5;</code>', '<b>صح</b>']] : [['Declaration', 'Verdict'], ['<code>const int var;</code>', 'Wrong: no value'], ['<code>const int var; var = 5;</code>', 'Wrong: too late'], ['<code>const int var = 5;</code>', '<b>Right</b>']]} />
          <${Hand}>${t('value now, or never', 'القيمة دلوقتي أو عمرها')}</${Hand}>`, 8),

        page(html`
          <${H2}>${t('How many errors?', 'فيه كام غلطة؟')}</${H2}>
          <${Code} lines=${['#include <iostream>', 'using namespace std;', 'int main ()', '{', 'const int x;', 'x = 7;', 'return 0;', '}']} />
          <${Reveal} id="cst"><${OL} items=${A ? ['المتغير x لازم ياخد قيمته في الإعلان.', 'ماينفعش تغيّر const object بعد كده.'] : ['x must be initialized.', 'You cannot modify a const object.']} /><${Gap} h=${8} />${S('<b>2 errors</b>, one correction: <code>const int x = 7;</code>', 'فيه <b>غلطتين</b>، وتصليحة واحدة: <code>const int x = 7;</code>')}</${Reveal}>
          <${Box} kind="watch">${S('This is the slide\'s wrong program, and the final 2020/21 asked the same mistake.', 'ده البرنامج الغلط اللي في السلايد، ونفس الغلطة جت في final 2020/21.')}</${Box}>`, 8),

        page(html`
          <${Fireside} sub=${t('Tonight: Variable meets Constant', 'الليلة: المتغير والثابت')} />
          <${Chat} names=${['Variable', 'Constant']} lines=${A ? [[0, 'أنا بتغيّر براحتي طول البرنامج.'], [1, 'وأنا قيمتي من الإعلان، ومحدش يلمسها.']] : [[0, 'My contents can change while the program runs.'], [1, 'I get my value in the declaration, and nobody touches it.']]} />
          <${Box} kind="exam">${mq('x-const', /^Which declaration of a constant is right/)}</${Box}>`, 8),

        page(html`
          <${H2}>${t('Escape sequences', 'الـ escape sequences')}</${H2}>
          <${P} small=${true}>${X('They <b>represent certain special characters</b>, with two or more characters. The first is the backslash, called the <b>"Escape character"</b>; the rest determine the interpretation.', 'بتمثل <b>حروف خاصة معينة</b>، وبتتكوّن من حرفين أو أكتر. الأول الـ backslash واسمه <b>Escape character</b>، والباقي بيحدد المعنى.')}</${P}>
          <${TB} cols="52px 1fr" rows=${A ? [['الرمز', 'بيعمل إيه'], ['<code>\\b</code>', 'بيرجع خانة (Backspace)'], ['<code>\\n</code>', '<b>سطر جديد</b>: الكلام اللي بعده بينزل تحت'], ['<code>\\t</code>', 'الـ <b>horizontal tab</b>: بيحرك الـ cursor كام مسافة'], ['<code>\\\\</code>', 'بيطبع backslash'], ["<code>\\'</code>", 'بيطبع single quote'], ['<code>\\"</code>', 'بيطبع double quote'], ['<code>\\?</code>', 'بيطبع علامة استفهام']] : [['Escape', 'Description of action'], ['<code>\\b</code>', 'Backspace'], ['<code>\\n</code>', '<b>New line</b>. Words on the right of it go to next line'], ['<code>\\t</code>', '<b>Horizontal tab</b>: moves the cursor by a number of spaces'], ['<code>\\\\</code>', 'Displays a backslash character'], ["<code>\\'</code>", 'Displays a single-quote character'], ['<code>\\"</code>', 'Displays a double-quote character'], ['<code>\\?</code>', 'Displays a question mark']]} />
          <${Box} kind="watch">${S('The exams add two that make <b>no</b> new line ‡: <code>\\r</code> returns to the start of the same line, <code>\\a</code> is an alert (beep).', 'الامتحانات بتزود اتنين <b>مش</b> بينزلوا سطر ‡: <code>\\r</code> بيرجع لأول نفس السطر، و <code>\\a</code> صوت تنبيه.')}</${Box}>`, 9),

        page(html`<${Fig} name="cp-cursor" head=${t('Where is the cursor now?', 'الـ cursor فين دلوقتي؟')} />`, 9),

        page(html`
          <${H2}>${t("The slide's long example", 'مثال السلايد الطويل')}</${H2}>
          <${P} small=${true}>${X('It uses them all (one line in the program):', 'فيه كل الرموز (في البرنامج سطر واحد):')}</${P}>
          <${Code} lines=${['cout << "This will be followed', ' by a newline \\n and after this', ' I want a horizontal tab \\t.', ' Now here I want a backslash \\\\', ' and I want to write this', ' word in \\" double quotes \\"', " and this in \\' single quotes", " \\'. Let us see if all this", ' works correctly \\? Okay\\by";']} />
          <${UL} items=${A ? ['سطر جديد بعد newline، ومسافة واسعة عند الـ tab.', 'بتظهر backslash واحدة، والتنصيص، وعلامة الاستفهام.', 'الآخر <code>Okay\\by</code> بيظهر <b>Okay</b>: الـ <code>\\b</code> رجعت على الـ y، واتكتبت y فوقها.'] : ['A new line after "newline", and a wide gap at the tab.', 'One backslash, the quotes and the question mark appear.', '<code>Okay\\by</code> shows <b>Okay</b>: <code>\\b</code> goes back onto the y, and the new y is written over it.']} />
          <${Box} kind="watch" title=${t('Slide mistake ‡', 'غلطة في السلايد ‡')}>${S('That program ends with <code>Return 0;</code>. Capital R does not compile.', 'البرنامج ده آخره <code>Return 0;</code>، والـ R الكبيرة مش بتعمل compile.')}</${Box}>`, 9),

        page(two(mq('x-nl', /^For inserting a new line/), mq('x-tab', /^To move the cursor by a number/)), 9),

        page(html`<${H2}>${t('What is on the screen?', 'إيه اللي على الشاشة؟')}</${H2}>
          <${PickGame} id="esc" items=${ESCS} ask=${t('The compiler reads the backslash with the next character, even in the middle of a word.', 'الـ compiler بيقرا الـ backslash مع الحرف اللي بعدها، حتى لو في نص الكلمة.')} />`, 9),

        page(html`
          <${H2}>${t('Streams: bytes on the move', 'الـ streams: الـ bytes ماشية')}</${H2}>
          <${P} small=${true}>${X('C++ performs input and output as a <b>sequence of bytes</b>, more commonly known as <b>streams</b>.', `لغة ${C} بتعمل الـ input والـ output على شكل <b>سلسلة bytes</b> اسمها <b>streams</b>.`)}</${P}>
          <${Def}>${X('<b>Input stream:</b> bytes flow <b>from the device</b> (for example, keyboard) <b>to the main memory</b>.', 'الـ <b>input stream</b>: الـ bytes ماشية <b>من الجهاز</b> (زي الـ keyboard) <b>للـ main memory</b>.')}</${Def}>
          <${Def}>${X('<b>Output stream:</b> bytes flow <b>from main memory to the device</b> (display screen).', 'الـ <b>output stream</b>: العكس، <b>من الـ main memory للجهاز</b> (الشاشة).')}</${Def}>
          <${P} small=${true}>${X('<b>iostream</b> = standard input-output stream. This header file holds the definitions of <code>cin</code> and <code>cout</code>, so you <b>must include it</b> to use them.', 'الـ <b>iostream</b> يعني standard input-output stream. الـ header file ده فيه تعريف <code>cin</code> و <code>cout</code>، فـ <b>لازم تعمله include</b>.')}</${P}>
          <${P} small=${true}>${X('The slide calls them "functions"; they are objects ‡.', 'السلايد مسميهم functions، والصح إنهم objects ‡.')}</${P}>`, 10),

        page(html`
          <${H2}>${t('Follow the arrows', 'امشي مع الأسهم')}</${H2}>
          <${P} small=${true}>${X('<b><code>cout &lt;&lt;</code></b> prints; <b><code>cin &gt;&gt;</code></b> reads. The arrows show where the data goes. <code>cin &lt;&lt; x;</code> and <code>cout &gt;&gt; x;</code> are errors.', 'الـ <code>cout &lt;&lt;</code> بتطبع والـ <code>cin &gt;&gt;</code> بتقرا، والسهم بيوريك البيانات رايحة فين. السطرين <code>cin &lt;&lt; x;</code> و <code>cout &gt;&gt; x;</code> غلط.')}</${P}>
          <${UL} items=${A ? ['اللي بين double quotes بيتطبع <b>زي ما هو</b>، والاسم من غيرها بتتطبع <b>قيمته</b>.', 'السطر <code>cin &gt;&gt; a &gt;&gt; b;</code> بيملا المتغيرات <b>بترتيب الكتابة</b>.', 'سطر جديد؟ استخدم <code>"\\n"</code> أو <code>endl</code>.'] : ['Text in double quotes prints <b>as it is</b>; a name without quotes prints its <b>value</b>.', '<code>cin &gt;&gt; a &gt;&gt; b;</code> fills the variables <b>in the order written</b>.', 'A new line? Use <code>"\\n"</code> or <code>endl</code>.']} />
          <${Box} kind="exam" title=${t('Midterm: what prints?', 'من الـ midterm: هيطبع إيه؟')}>
            ${S('<b>2022/23 B</b>, y = 10: <code>cout &lt;&lt; "y = " &lt;&lt; y;</code>', 'امتحان <bdi dir="ltr">2022/23 B</bdi> والـ y بـ 10: <code>cout &lt;&lt; "y = " &lt;&lt; y;</code>')}
            <${Reveal} id="y10"><${Hand}>${T('<bdi dir="ltr">y = 10</bdi>')}</${Hand}></${Reveal}>
            ${S('<b>Undated, sets 1 and 2:</b> <code>cin &lt;&lt; x &lt;&lt; y;</code>', 'امتحانين من غير سنة: <code>cin &lt;&lt; x &lt;&lt; y;</code>')}
            <${Reveal} id="cinx">${S('<b>nothing</b>. cin does not print, and the arrows are wrong: a compilation error. Correct: <code>cin &gt;&gt; x &gt;&gt; y;</code>', 'الإجابة <b>nothing</b>: الـ cin مش بتطبع، والأسهم غلط فمش هيعمل compile. الصح <code>cin &gt;&gt; x &gt;&gt; y;</code>')}</${Reveal}></${Box}>`, 10),

        page(html`<${Fig} name="cp-streams" head=${t('The user types. Who gets what?', 'المستخدم بيكتب. مين ياخد إيه؟')} />`, 10),

        page(html`
          <${H2}>${t('getline ‡: the whole line', 'الـ getline ‡: السطر كله')}</${H2}>
          <${P} small=${true}>${X('Not in the slides, but the final 2025/26 asked it. <code>cin &gt;&gt; name;</code> stops at the first space and keeps only Ali.', 'مش في السلايدات بس جت في final 2025/26. السطر <code>cin &gt;&gt; name;</code> بيقف عند أول مسافة وياخد Ali بس.')}</${P}>
          <${Prog} lines=${['string name;', 'getline(cin, name);', 'cout << name;']} input="Ali Hassan" out=${['Ali Hassan']} />
          <${Box} kind="exam">${mq('x-getl', /^What is getline/)}</${Box}>`, 10),

        page(html`<${Box} kind="exam">${mq('x-op', /^Operator/)}</${Box}><${Box} kind="exam" title=${PQ}>${pq('p-inp', /^The flow of bytes from the keyboard/)}</${Box}>`, 10),

        page(html`
          <${H2}>${t('The percentage program', 'برنامج النسبة المئوية')}</${H2}>
          <${P} small=${true}>${X('<b>Lecture task:</b> input a student mark and the exam full mark; output the percentage. (Messages shortened.)', 'المطلوب في المحاضرة: دخّل درجة الطالب والدرجة الكاملة، واطبع النسبة. (الرسايل مختصرة.)')}</${P}>
          <${Prog} lines=${['#include <iostream>', 'using namespace std;', 'int main ( )', '{', 'float mark, fullexam;', 'float percentage;', 'cout << "Enter a mark: ";', 'cin >> mark;', 'cout << "Enter a full exam: ";', 'cin >> fullexam;', 'percentage = mark/fullexam*100;', 'cout << "The percentage is: ";', 'cout << percentage;', 'return 0;', '}']} />
          <${Hand}>${t('25 of 100 gives 25. 45 of 60: 0.75 * 100 = 75.', 'درجة 25 من 100 تطلع 25، ودرجة 45 من 60 تطلع 75')}</${Hand}>`, 11),

        page(html`<${Fig} name="cp-percent" head=${t('Same line, two types', 'نفس السطر بنوعين')} />`, 11),

        page(html`
          <${Box} kind="watch" title=${t('Slide mistake ‡', 'غلطة في السلايد ‡')}>${S('The slide writes <code>mark/fullexam *100%;</code>. The % is a syntax error: in C++ it is the modulus operator (Lecture 3). Write <code>* 100;</code>', `السلايد كاتب <code>mark/fullexam *100%;</code> وعلامة الـ % هنا syntax error، لأنها في ${C} الـ modulus operator (المحاضرة 3). اكتب <code>* 100;</code>`)}</${Box}>
          <${P} small=${true}>${X('<b>Why float?</b> With int, 45/60 is 0 and the program prints 0. It compiles, but the answer is wrong: a <b>logic error</b>.', 'طب <b>ليه float؟</b> لأن مع int قسمة 45 على 60 بتطلع 0 والبرنامج بيطبع 0. بيعمل compile بس الإجابة غلط: <b>logic error</b>.')}</${P}>
          <${Box} kind="exam" title=${PQ}>${pq('p-pct', /^The percentage program of the lecture/)}</${Box}>`, 11),

        page(html`
          <${H2}>${t('Lab 1: a new project', 'لاب 1: مشروع جديد')}</${H2}>
          <${P} small=${true}>${X('In Visual Studio:', 'الخطوات في الـ Visual Studio:')}</${P}>
          <${OL} items=${['File → New → Project', 'Visual C++ → Win32 Console Application', 'Write the project name → OK → Next', 'Check Empty Project → Finish', 'Solution Explorer: right click the project name → Add → New item', 'C++ File → write the file name → Add'].map(x => '<bdi dir="ltr">' + x + '</bdi>')} />
          <${UL} items=${A ? ['اسم المشروع يعبّر عن دوره.', 'لو قايمة مش ظاهرة افتح <b>View</b>. هتحتاج:<span class="ltr">Solution Explorer, Error List, Start Page</span>', 'شغّل البرنامج بـ <bdi dir="ltr"><b>Ctrl+F5</b></bdi>.'] : ['The project name should reflect the role it plays.', 'A menu does not appear? Open <b>View</b>. You will need Solution Explorer, Error List and Start Page.', 'Run the program with <b>Ctrl+F5</b>.']} />
          <${Hand}>${t('then try printing your own name', 'وبعدها جرّب تطبع اسمك')}</${Hand}>`, 12),

        page(html`
          <${H2}>${t('Lab 1: two programs', 'لاب 1: برنامجين')}</${H2}>
          <${Code} lines=${['cout << "Hello World \\n "', '     << endl;']} />
          <${P} small=${true}>${X('Prints Hello World, then goes down <b>two</b> lines: one for <code>\\n</code>, one for <code>endl</code>.', 'بيطبع Hello World وبعدها ينزل <b>سطرين</b>: واحد من <code>\\n</code> وواحد من <code>endl</code>.')}</${P}>
          <${H3}>${t('Example 1: add two numbers', 'مثال 1: اجمع رقمين')}</${H3}>
          <${Prog} lines=${['#include <iostream>', 'using namespace std;', 'int main()', '{', 'int n1, n2, sum;', 'cin >> n1;', 'cin >> n2;', 'sum = n1 + n2;', 'cout << sum;', 'return 0;', '}']} input="12 30" out=${['42']} />`, 12),

        page(html`
          <${H2}>${t('Lab 2: areas, the plan', 'لاب 2: المساحات، الخطة')}</${H2}>
          <${P} small=${true}>${X('Area of Square = Length*Length. Area of Rectangle = Length*Width.', 'المعطى:<span class="ltr">Area of Square = Length*Length<br>Area of Rectangle = Length*Width</span>')}</${P}>
          <${Code} lines=${['1 Begin', '2 Declare Length, Width', '3 Read Length, Width', '4 Calculate area of Square', '     = Length * Length', '5 Calculate area of Rectangle', '     = Length * Width', '6 Print area of Square', '7 Print area of Rectangle', '8 Stop']} />
          <${P} small=${true}>${X('<b>Flowchart:</b> Start, output "Enter Length and Width", input Length and Width, the two calculations, the two prints, End. A straight sequence.', 'الـ <b>flowchart</b>: Start، وبعدها رسالة "Enter Length and Width"، وبعدها input، وبعدها الحسبتين، وبعدها الطباعتين، و End. كله sequence.')}</${P}>
          <${Hand}>${t('ovals: Start, End. Parallelograms: input, output. Rectangles: calculations.', 'الـ oval للبداية والنهاية، والـ parallelogram للـ input والـ output، والـ rectangle للحساب')}</${Hand}>`, 13),

        page(html`
          <${H2}>${t('Lab 2: areas, the code', 'لاب 2: المساحات، الكود')}</${H2}>
          <${Prog} lines=${['#include <iostream>', 'using namespace std;', 'int main()', '{', 'float length, width;', 'float sqrArea, rectArea;', 'cin >> length;', 'cin >> width;', 'sqrArea = length*length;', 'rectArea = length*width;', 'cout << "Square = "', '     << sqrArea << "\\n";', 'cout << "Rectangle = "', '     << rectArea << "\\n";', 'return 0;', '}']} input="5 3" out=${['Square = 25', 'Rectangle = 15']} />
          <${P} small=${true}>${X('The lab also prints "Please enter length" and "Please enter width" before each cin.', 'اللاب كمان بيطبع رسالة قبل كل cin يطلب الطول والعرض.')}</${P}>`, 13),

        page(html`
          <${H2}>${t('Lab 2, task 1: square root', 'لاب 2، المهمة الأولى: الجذر')}</${H2}>
          <${P} small=${true}>${X('<b>Plan:</b> read num, calculate SquareRoot = sqrt(num), print it. (36 * 36 = 1296.) <code>sqrt</code> needs <code>#include &lt;math.h&gt;</code>.', 'الخطة: اقرا الرقم، احسب الجذر بـ <code>sqrt(num)</code>، واطبعه. والـ <code>sqrt</code> محتاجة <code>#include &lt;math.h&gt;</code>.')}</${P}>
          <${Prog} lines=${['#include <iostream>', '#include <math.h>', 'using namespace std;', 'int main()', '{', 'float number, root;', 'cin >> number;', 'root = sqrt(number);', 'cout << "Square root of "', '     << number', '     << " is " << root;', 'return 0;', '}']} input="1296" out=${['Square root of 1296 is 36']} />
          <${P} small=${true}>${X('Slide mistakes ‡: <code>Using</code> and <code>Void</code> with capitals, and curly quotes. C++ wants straight ones.', `غلطات السلايد ‡: <code>Using</code> و <code>Void</code> بحرف كبير، وعلامات تنصيص مايلة. لغة ${C} عايزاها عدلة.`)}</${P}>`, 13),

        page(html`
          <${H2}>${t('Lab 2, task 2: total seconds', 'لاب 2، المهمة التانية: الثواني')}</${H2}>
          <${P} small=${true}>${X('Input hours, minutes, seconds; print the total seconds. 1 min = 60 sec, 1 hr = 60 min = 3600 sec.', 'دخّل ساعات ودقايق وثواني، واطبع المجموع بالثواني. الدقيقة 60 ثانية، والساعة 3600 ثانية.')}</${P}>
          <${Code} lines=${['1  Begin', '2  DECLARE Hours, Minutes,', '     Seconds, TotalSeconds', '3  OUTPUT "Enter ... hours:"', '4  INPUT Hours', '5  OUTPUT "Enter ... minutes:"', '6  INPUT Minutes', '7  OUTPUT "Enter ... seconds:"', '8  INPUT Seconds', '9  TotalSeconds = (Hours*3600)', '     + (Minutes*60) + Seconds', '10 OUTPUT "Total number of', '     seconds is ", TotalSeconds', '11 Stop']} />
          <${P} small=${true}>${X('(... = "the number of".) The flowchart is again a sequence.', 'النقط مكان <bdi dir="ltr">"the number of"</bdi>. والـ flowchart برضه sequence.')}</${P}>`, 13),

        page(html`
          <${H2}>${t('Total seconds, the code', 'الثواني، الكود')}</${H2}>
          <${Prog} lines=${['#include <iostream>', 'using namespace std;', 'int main()', '{', 'int hours, mins, seconds;', 'int totalSeconds;', 'cin >> hours;', 'cin >> mins;', 'cin >> seconds;', 'totalSeconds = (hours*3600)', '     + (mins*60) + seconds;', 'cout << "The Total Seconds = "', '     << totalSeconds << "\\n";', 'return 0;', '}']} input="2 15 30" out=${['The Total Seconds = 8130']} />
          <${P} small=${true}>${X('By hand: 7200 + 900 + 30 = 8130. The lab prints a message before each cin.', 'بإيدك:<span class="ltr">7200 + 900 + 30 = 8130</span>واللاب بيطبع رسالة قبل كل cin.')}</${P}>`, 13),

        page(html`<${Fig} name="cp-labruns" head=${t('Run them with your numbers', 'شغّلهم بأرقامك')} />`, 13),

        page(html`
          <${H2}>${t('Find the errors: a checklist', 'طلّع الأخطاء: امشي بالترتيب')}</${H2}>
          <${OL} items=${A ? ['الـ semicolons', 'الحروف الكبيرة والصغيرة', 'كل متغير متعلن، وبين الأسماء commas', 'الأسهم: <code>cout &lt;&lt;</code> و <code>cin &gt;&gt;</code>', 'علامات التنصيص مقفولة ومن النوع الصح', 'الـ const له قيمة', 'الحسبة نفسها'] : ['semicolons', 'small and capital letters', 'every variable declared, commas between names', '<code>cout &lt;&lt;</code> and <code>cin &gt;&gt;</code>', 'quotes closed and of the right kind', 'const has a value', 'the calculation itself']} />
          <${UL} items=${A ? ['الـ <b>syntax error</b>: كاسر قواعد اللغة، والبرنامج مش بيعمل compile.', 'الـ <b>logic error</b>: البرنامج شغال بس الناتج غلط.'] : ['<b>Syntax error:</b> breaks the language rules; the program does not compile.', '<b>Logic error:</b> the program runs but the result is wrong.']} />
          <${Box} kind="exam" title=${t('Four finals', 'أربع امتحانات final')}>${S('They give a code and ask for its errors with corrections. The final 2025/26 asks for the <b>type</b> too.', 'بيدّوك كود ويطلبوا الأخطاء وتصليحها. وفي final 2025/26 طلبوا <b>نوع</b> الغلطة كمان.')}</${Box}>`, 14),

        page(html`
          <${H2}>${t('Eight one-line mistakes', 'تمن غلطات من سطر واحد')}</${H2}>
          <${P} small=${true}>${X('Cover the right column first. The last one is a <b>logic</b> error, the others are syntax.', 'غطّي العمود اليمين الأول. الأخيرة <b>logic</b> والباقي syntax.')}</${P}>
          <div dir="ltr"><${TB} cols="1fr 1fr" rows=${[['Wrong', 'Right'], ['<code>Cout &lt;&lt; "Hi";</code>', '<code>cout &lt;&lt; "Hi";</code>'], ['<code>cout &lt;&lt; Hi there;</code>', '<code>cout &lt;&lt; "Hi there";</code>'], ['<code>char ch = "a";</code>', "<code>char ch = 'a';</code>"], ["<code>string s = 'white';</code>", '<code>string s = "white";</code>'], ['<code>int 10rate = 3;</code>', '<code>int rate10 = 3;</code>'], ['<code>float num1; num2;</code>', '<code>float num1, num2;</code>'], ['<code>const float PI; PI = 3.14;</code>', '<code>const float PI = 3.14;</code>'], ['<code>cout &lt;&lt; "C:\\new";</code>', '<code>cout &lt;&lt; "C:\\\\new";</code>']]} /></div>
          <${Hand}>${t('the last one compiles, but \\n starts a new line', 'الأخيرة بتعمل compile، بس الـ n راحت في سطر جديد')}</${Hand}>`, 14),

        page(html`<${Fig} name="cp-fivebugs" head=${t('Five errors in each. Find them.', 'خمس غلطات في كل واحد. طلّعهم.')} />`, 14),

        page(html`
          <${H2}>${t('Practice A and B, corrected', 'التدريبين A و B بعد التصليح')}</${H2}>
          <${Prog} lines=${['int n1, n2, sum;', 'cout << "Enter two numbers";', 'cin >> n1 >> n2;', 'sum = n1 + n2;', 'cout << "Sum = " << sum;']} />
          <${P} small=${true}>${X('A: input 12 30 prints <b>Sum = 42</b> after the message, on the same line.', 'الأول: لو دخّلت 12 و 30 هيطبع بعد الرسالة <bdi dir="ltr"><b>Sum = 42</b></bdi>.')}</${P}>
          <${Prog} lines=${['const float full = 60;', 'float mark, percentage;', 'cin >> mark;', 'percentage = mark/full * 100;', 'cout << percentage;']} input="50" out=${['83.3333']} />
          <${P} small=${true}>${X('B: with <code>int percentage</code> it would print 83.', 'التاني: لو كانت <code>int percentage</code> كان هيطبع 83.')}</${P}>
          <${Hand}>${t('both inside int main() { ... return 0; }', 'الاتنين جوه الـ main، وفي الآخر return 0')}</${Hand}>`, 14),

        page(html`
          <${H2}>${t('Your turn: area of a circle', 'دورك: مساحة الدايرة')}</${H2}>
          <${P} small=${true}>${X('Five errors, with their types (our practice; the first two lines and main are fine).', 'خمس غلطات ونوع كل واحدة (تدريب من عندنا، وأول البرنامج سليم).')}</${P}>
          <${Code} lines=${['const float PI;', 'float radius, area', 'cin << radius;', 'area = PI * radius;', "cout << 'Area = ' << area;"]} />
          <${Reveal} id="circ"><${OL} items=${A ? ['غلطة syntax: <code>const float PI = 3.14;</code>', 'غلطة syntax، ناقص semicolon: <code>float radius, area;</code>', 'غلطة syntax: <code>cin &gt;&gt; radius;</code>', '<b>غلطة logic</b>: <code>PI * radius * radius</code>', 'غلطة syntax، عايزة double quotes: <code>"Area = "</code>'] : ['Syntax: <code>const float PI = 3.14;</code>', 'Syntax, missing semicolon: <code>float radius, area;</code>', 'Syntax: <code>cin &gt;&gt; radius;</code>', '<b>Logic</b>: <code>PI * radius * radius</code>', 'Syntax, text takes double quotes: <code>"Area = "</code>']} /><${Gap} h=${8} />
            ${S('Corrected, radius 2 prints <b>Area = 12.56</b>.', 'بعد التصليح، لو نصف القطر 2 هيطبع <bdi dir="ltr"><b>Area = 12.56</b></bdi>.')}</${Reveal}>`, 14),

        page(html`
          <${H2}>${t('How is A stored?', 'حرف A بيتخزن إزاي؟')}</${H2}>
          <${P} small=${true}>${X('A char takes <b>1 byte = 8 bits</b>. What is stored is its <b>ASCII code</b>. For A it is 65 = 64 + 1 (Lab 3):', 'الـ char بياخد <b>byte واحد يعني 8 bits</b>، واللي بيتخزن هو رقمه في الـ <b>ASCII</b>. حرف A رقمه 65، يعني 64 و 1 (من Lab 3):')}</${P}>
          <${Code} lines=${['128 64 32 16  8  4  2  1', '  0  1  0  0  0  0  0  1']} />
          <${Box} kind="brain">${S("The lab leaves this one to you: the letter <b>a</b> is 97. Which bits are on?", 'الـ Lab سايبلك ده: حرف <b>a</b> الصغير رقمه 97. أنهي bits هتبقى بواحد؟')}</${Box}>
          <${Reveal} id="ascii"><${Code} lines=${['128 64 32 16  8  4  2  1', '  0  1  1  0  0  0  0  1']} />${S('97 = 64 + 32 + 1.', 'لأن 97 هي 64 و 32 و 1.')}</${Reveal}>
          <${TB} cols="1fr 1fr" rows=${[[t('More integer types', 'أنواع أرقام زيادة'), t('Size', 'الحجم')], ['short', '2 bytes'], ['long int', '8 bytes (Lab 3)']]} />`, t('Lab 3', 'من Lab 3')),

        page(html`
          <${Bullets} items=${A ? ['الهيكل: include ثم namespace ثم main ثم <code>return 0;</code>. وكل statement بـ semicolon.', 'الـ comment الـ compiler بيتجاهله. سطر واحد <code>//</code> وكذا سطر <code>/* */</code>.', 'اسم المتغير بيبدأ بحرف أو underscore، من غير مسافات ولا رموز ولا كلمات محجوزة.', 'متغير من غير قيمة = garbage.', 'الأنواع: int و char و bool و float و double و string.', 'الـ global بره الـ functions، والـ local جوه function أو block.', 'الـ const بياخد قيمته في الإعلان.', 'سطر جديد <code>\\n</code>، و tab <code>\\t</code>، و backslash <code>\\\\</code>.', 'الطباعة <code>cout &lt;&lt;</code>، والقراية <code>cin &gt;&gt;</code>.', 'قسمة int على int بترمي الكسر.'] : ['Skeleton: include, namespace, main, <code>return 0;</code>. Every statement ends with a semicolon.', 'Comments are neglected by the compiler: <code>//</code> one line, <code>/* */</code> many.', 'Names begin with a letter or underscore: no spaces, symbols or reserved words. Case sensitive.', 'No first value = garbage.', 'Types: int, char, bool, float, double, string.', 'Global: outside all functions. Local: inside a function or block.', 'const takes its value in the declaration.', '<code>\\n</code> new line, <code>\\t</code> tab, <code>\\\\</code> backslash.', '<code>cout &lt;&lt;</code> prints, <code>cin &gt;&gt;</code> reads.', 'int / int drops the fraction.']} />`, 14),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You speak C++ now', 'بقيت بتكتب كود')}</${H1}>
            <${P}>${t('Next chapter: operators, and what % really does.', 'الفصل الجاي: الـ operators، وعلامة % بتعمل إيه فعلًا.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [2], t: Date.now() } }}>${t('Take the Lecture 2 quiz', 'حل كويز المحاضرة 2')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 2, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 2, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`, 0)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
