// Head First chapter for Mobile Application Development Lecture 10, Flutter and Dart (built on hf.js), English + Egyptian Arabic, same pages in both.
// What Flutter is, its advantages and disadvantages, Dart and its runtime modes, variables and null safety, lists, functions, classes, a project, the widget tree, state, Scaffold, Row and Column,
// visible and input widgets, Lab 7, JSON and REST. Every fact comes from the lecture's notes (‡ = not on the slides, or a slide corrected); every Dart program was run with Dart 3.11.
(function () {
  const H = window.HF; H.chapters.mob = H.chapters.mob || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-mob10')) {
    const s = document.createElement('style'); s.id = 'hf-css-mob10';
    s.textContent = `
.hfb .hf-mob10-c .hf-code{ font-size:13px; line-height:1.36; padding:6px 9px; } .hfb .hf-mob10-c .hf-code > div{ min-height:1.36em; }
.hfb .hf-mob10-sn .hf-mcq pre{ font-size:11.5px; line-height:1.28; padding:5px 9px; margin:4px 0; } .hfb .hf-mob10-sn .hf-mcq .hf-opts button{ padding:3px 9px; }
.hfb .hf-mob10-sn .hf-mcq pre{ letter-spacing:-.4px; }
.hfb .hf-mob10-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-mob10-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-mob10-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); } .hfb .hf-mob10-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-mob10-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; } .hfb .hf-mob10-tb code{ font-family:var(--mono); font-size:13px; }
.hf-ar .hf-mob10-tb[dir="ltr"] > span{ line-height:1.32; } .hfb .hf-mob10-tb.sm > span{ font-size:13px; padding:4px 5px; }
.hfb .hf-mob10-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; } .hfb .hf-mob10-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; }
.hfb .hf-mob10-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); } .hfb .hf-mob10-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-mob10-two p{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.52; }
.hfb .hf-mob10-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; } .hfb .hf-mob10-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-mob10-ol li > i{ position:absolute; left:0; top:0; width:20px; height:20px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/20px var(--body); text-align:center; font-style:normal; }
.hf-ar .hf-mob10-ol li{ font-family:"IBM Plex Sans Arabic", var(--body); padding-left:0; padding-right:27px; line-height:1.52; } .hf-ar .hf-mob10-ol li > i{ left:auto; right:0; top:1px; } .hfb .hf-mob10-ol code{ font-family:var(--mono); font-size:.88em; background:var(--hf-grey); padding:0 3px; border-radius:3px; }
.hfb .hf-mob10-scr{ border:1.5px solid var(--hf-line); border-radius:6px; padding:5px 9px 6px; direction:ltr; text-align:left; background:var(--paper); } .hfb .hf-mob10-scr small{ display:block; font:700 12.5px/1.3 var(--body); color:var(--graphite); } .hfb .hf-mob10-scr div{ font:600 13.5px/1.36 var(--mono); white-space:pre-wrap; overflow-wrap:anywhere; color:var(--ink); min-height:1.36em; }
.hfb .hf-mob10-q{ margin:0; direction:ltr; text-align:left; font:600 14px/1.36 var(--body); color:var(--ink); }
.hfb .hf-mob10-why{ margin:7px 0 0; min-height:56px; font-size:13.5px; line-height:1.38; color:var(--ink); background:var(--hf-grey); border-radius:6px; padding:7px 9px; } .hf-ar .hf-mob10-why{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-mob10-er button{ display:block; width:100%; text-align:left; font:500 13px/1.3 var(--mono); font-variant-ligatures:none; white-space:pre; overflow:hidden; border:1.3px solid transparent; border-left:4px solid var(--hf-grey2); border-radius:5px; padding:2px 7px; min-height:25px; background:var(--paper); color:var(--ink); cursor:pointer; } .hfb .hf-mob10-er{ display:grid; gap:1px; direction:ltr; } .hfb .hf-mob10-er button.ok{ border-color:var(--ok); font-weight:700; } .hfb .hf-mob10-er button.no{ opacity:.6; border-color:var(--graphite); }
`;
    document.head.appendChild(s);
  }

  const Scr = ({ out, note }) => html`<div className="hf-mob10-scr hf-in"><small>${note || 'Screen'}</small>${out.map((x, i) => html`<div key=${i}>${x}</div>`)}</div>`;
  const Code = ({ lines }) => html`<div className="hf-mob10-c"><${H.K.Code} lines=${lines} /></div>`;

  // find the errors: tap a line. lines: [text, corrected text or nothing, reason, Arabic reason]
  function Errors({ id, lines }) {
    const ar = useAr(), [got, setGot] = H.K.useSlot(id, []), [last, setLast] = H.K.useSlot(id + ':l', null), all = lines.map((x, j) => x[1] ? j : -1).filter(j => j >= 0), n = got.filter(j => all.includes(j)).length, z = last == null ? null : lines[last];
    return html`<div className="hf-in"><div className="hf-mob10-er">${lines.map((x, j) => html`<button key=${j} className=${got.includes(j) ? (x[1] ? 'ok' : 'no') : ''} onClick=${() => { if (!got.includes(j)) setGot(got.concat(j)); setLast(j); }}>${got.includes(j) && x[1] ? x[1] : x[0]}</button>`)}</div>
      <p className="hf-mob10-why" dir=${ar ? 'rtl' : 'ltr'}>${z ? (z[1] ? T(ar ? z[3] : z[2]) : ar ? 'السطر ده سليم.' : 'This line is fine.') : ar ? 'اضغط على السطر الغلط، وهيتصلح لوحده.' : 'Tap a wrong line. It corrects itself.'}</p>
      <div className="hf-row" style=${{ marginTop: '6px' }}><button className="hf-btn" onClick=${() => { setGot(all); setLast(all[all.length - 1]); }}>${ar ? 'ورّيني كلهم' : 'Show all'}</button><button className="hf-btn" onClick=${() => { setGot([]); setLast(null); }}>${ar ? 'من الأول' : 'Start again'}</button><span className="hf-score"><bdi dir="ltr">${n} / ${all.length}</bdi></span></div></div>`;
  }

  // the Dart programs of this book: every one was run, and `o` is its real output
  const C = {
    vars: { s: ['void main() {', '  String name = "Alice";', '  int age = 25;', '  double height = 5.7;', '  bool isStudent = false;', '  print("Name: $name, Age: $age");', "  print('3 + 5 = ${3 + 5}');", '  String? city;  // may be null', '  print(city);', "  print(city ?? 'none');", '}'], o: ['Name: Alice, Age: 25', '3 + 5 = 8', 'null', 'none'] },
    flow: { s: ['void main() {', '  int num = 10;', '  if (num > 0) {', '    print("Positive number");', '  } else {', '    print("Negative number");', '  }', '  for (int i = 0; i < 3; i++)', '    print(i);', "  for (var c in ['Cairo', 'Giza'])", '    print(c);', "  switch ('Terminated') {", "    case 'Closed':", "      print('Closed');", '      break;', "    case 'Terminating':", "    case 'Terminated':", "      print('Closing');", '      break;', '  }', '}'], o: ['Positive number', '0', '1', '2', 'Cairo', 'Giza', 'Closing'] },
    map: { s: ['void main() {', '  Map<String, int> ages = {', "    'Ahmed': 20, 'Salah': 22};", "  ages.addAll({'Sama': 24});", "  ages.remove('Ahmed');", '  ages.forEach((k, v) {', "    print('$k is $v years old');", '  });', '}'], o: ['Salah is 22 years old', 'Sama is 24 years old'] },
    even: { s: ['bool isEven(int n) {', '  return n % 2 == 0;', '}', 'void main() {', '  print(isEven(4));', '  print(isEven(7));', '}'], o: ['true', 'false'] },
    area: { s: ['int add(int a, [int b = 5])', '    => a + b;', 'int area({required int w,', '    int h = 2}) => w * h;', 'void main() {', '  print(add(20, 10));', '  print(add(20));', '  print(area(h: 4, w: 3));', '  print(area(w: 3));', '}'], o: ['30', '25', '12', '6'] },
    laptop: { s: ['class Laptop {', '  int id;', '  String name;', '  int ram;', '  Laptop(this.id, this.name, this.ram);', '  void display() {', "    print('ID: $id, $name, $ram GB');", '  }', '}', 'void main() {', "  Laptop l1 = Laptop(1, 'Dell', 8);", "  Laptop l2 = Laptop(2, 'HP', 16);", "  Laptop l3 = Laptop(3, 'Lenovo', 32);", '  l1.display(); l2.display();', '  l3.display();', '}'], o: ['ID: 1, Dell, 8 GB', 'ID: 2, HP, 16 GB', 'ID: 3, Lenovo, 32 GB'] },
    casc: { s: ['class Employee {', '  String name;', '  Employee(this.name);', '  String get empName => name;', '  set empName(String n) { name = n; }', '  void show() => print(empName);', '}', 'void main() {', "  Employee('Kasper')", "    ..empName = 'Lars'", '    ..show();  // Lars', '}'], o: ['Lars'] },
    car: { s: ['class Car {', '  String brand, model;', '  int year;', '  Car(this.brand, this.model,', '      this.year);', '  void displayInfo() => print(', "      'Car: $brand $model ($year)');", '}', 'class ElectricCar extends Car {', '  int batteryLife;', '  ElectricCar(String b, String m,', '      int y, this.batteryLife)', '      : super(b, m, y);', '  @override', '  void displayInfo() {', "    print('Electric Car: $brand '", "        '$model ($year) - Battery '", "        'Life: ${batteryLife}km');", '  }', '}', 'void main() {', "  Car('Toyota', 'Corolla', 2020)", '      .displayInfo();', "  ElectricCar('Tesla', 'Model S',", '      2022, 500).displayInfo();', '}'], o: ['Car: Toyota Corolla (2020)', 'Electric Car: Tesla Model S (2022) - Battery Life: 500km'] },
    mix: { s: ['mixin HasAC {', '  double temperature = 20;', '  void decrease(double by) {', '    temperature -= by;', '  }', '}', 'class Car with HasAC {}', 'void main() {', '  var car = Car();', '  car.decrease(5);', '  print(car.temperature);', '}'], o: ['15.0'] },
    json: { s: ["import 'dart:convert';", 'void main() {', "  final data = {'name': 'John Doe',", "    'age': 32};", '  String s = jsonEncode(data);', '  print(s);', '  final back = jsonDecode(s);', "  print(back['age'] + 1);", '}'], o: ['{"name":"John Doe","age":32}', '33'] },
    ways: { s: ['void main() {', '  print(List<int>.filled(3, 0));', '  print(List<int>.of([1, 2, 3]));', '  print(List<int>.generate(', '      5, (i) => i * 2));', '}'], o: ['[0, 0, 0]', '[1, 2, 3]', '[0, 2, 4, 6, 8]'] },
    ops: { s: ['void main() {', '  print(10 / 4);', '  print(10 ~/ 4);', '  print(10 % 4);', '}'], o: ['2.5', '2', '2'] }
  };

  H.chapters.mob[10] = {
    title: 'Flutter and Dart', kicker: 'Chapter 10', run: 'flutter and dart',
    ar: { title: 'الـ Flutter والـ Dart', kicker: 'الفصل 10', run: 'الـ Flutter والـ Dart' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Gap, UL, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 10), arL = (window.AR && window.AR.mob && window.AR.mob.lectures && window.AR.mob.lectures[10]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without); nth = which one, when the exam repeats the same wording
      const ask = (id, re, src, nth = 0) => { const i = lec.quiz.map((x, j) => re.test(strip(x.q)) && !!x.src === src ? j : -1).filter(j => j >= 0)[nth]; return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re, nth) => ask(id, re, true, nth), pq = (id, re) => html`<div className="hf-mob10-sn">${ask(id, re, false)}</div>`, PQ = t('Practice question', 'سؤال تدريب');
      const Ex = ({ children }) => html`<div className="hf-mob10-sn"><${Box} kind="exam">${children}</${Box}></div>`;
      const secs = lec.notes.map((s, i) => (A && arL.notes && arL.notes[i] && arL.notes[i].h) || s.h);
      let secWas = -1;
      const page = (el, sec) => { const go = typeof sec === 'number' && sec !== secWas; if (go) secWas = sec; return { el, sec: typeof sec === 'number' ? (go ? secs[sec] : undefined) : sec }; };
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const Q = s => html`<p className="hf-mob10-q">${T(s)}</p>`;
      const OL = ({ items }) => html`<ol className="hf-mob10-ol hf-in">${items.map((x, i) => html`<li key=${i}><i>${i + 1}</i>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows, ltr, sm }) => html`<div className=${'hf-mob10-tb hf-in' + (sm ? ' sm' : '')} dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-mob10-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      const Prog = ({ p, from = 0, to }) => html`<${Code} lines=${C[p].s.slice(from, to)} />`, Out = ({ p }) => html`<${Scr} out=${C[p].o} />`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You must build the same app for Android, iPhone and the web. Three teams, three languages, three times the bugs. What would you wish for?', 'مطلوب منك نفس الـ app على Android و iPhone والويب. تلات فرق، وتلات لغات، والغلطة بتلاتة. نفسك في إيه؟')}</${Box}>
          <${Reveal} id="b0">${S('<b>One code for all of them.</b> That is the promise of Flutter, and this whole chapter.', '<b>كود واحد ليهم كلهم.</b> ده وعد Flutter، وده الفصل كله.')}</${Reveal}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Decide on paper</b> before you open an answer.', '<b>جاوب على ورقة</b> قبل ما تفتح الإجابة.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('True, but not on the slides, or the slide has a mistake.', 'معلومة صح بس مش في السلايدز، أو السلايد فيه غلطة.')}</span></div>
          </div>
          ${S('<b>Sources:</b> the 2025 lab decks (1 to 5 and 7; Lab 6 was not in the files), Chapter 5 of the book, and the older slides. The Dart here was run with Dart 3.11.', '<b>المصادر:</b> سلايدز الـ labs بتاعة 2025 (من 1 لـ 5 و 7، و Lab 6 مش موجود)، و Chapter 5 من الكتاب، والسلايدز القديمة. والكود هنا اتجرب على Dart 3.11.')}`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open"><div className="hf-chap"><span className="n">10</span><span className="t">${t('dart, widgets, state, layout', 'الـ Dart والـ widgets والـ state')}</span></div></div>
          <${H1}>${t('Everything is a widget', 'كل حاجة widget')}</${H1}>
          <${Talk} who="dev">${X('The lectures are Android. Why am I reading Flutter?', 'المحاضرات Android. أنا بذاكر Flutter ليه؟')}</${Talk}>
          <${Talk} who="mgr" flip=${true}>${X('Because <b>the labs are Flutter now</b>: your practical exam and your project.', 'عشان <b>الـ labs دلوقتي Flutter</b>: يعني العملي والمشروع.')}</${Talk}>
          <${Box} kind="exam" title=${t('Where was it asked?', 'جه فين قبل كده؟')}>${S('<b>Only in the 2023/2024 papers</b> (the older Flutter syllabus): in the final 2 essays, 4 code questions and 16 choices; in the midterm 9 of 20. The Android finals (Summer 2023/24, 2024/25, 2025/26) had no Flutter.', '<b>في أوراق 2023/2024 بس</b> (منهج Flutter القديم): في الـ final سؤالين مقالي و 4 أكواد و 16 اختياري، وفي الـ midterm 9 من 20. أما finals الـ Android فماجاش فيها Flutter.')}</${Box}>`, 0),

        page(html`
          <${H2}>${t('What is Flutter?', 'يعني إيه Flutter؟')}</${H2}>
          <${Def}>${X('<b>Flutter</b> is an <b>open source framework by Google</b> for building beautiful, <b>natively compiled, multi-platform</b> applications from a <b>single codebase</b>.', 'الـ <b>Flutter</b> هو <b>framework مفتوح المصدر من Google</b>، بيعمل apps لكذا منصة <b>من كود واحد</b>، والكود بيتحول لـ native.')}</${Def}>
          ${S('Released in <b>May 2017</b>. Platforms: iOS, Android, web, Windows, macOS, Linux, embedded.', 'نزل في <b>مايو 2017</b>. المنصات: iOS و Android والويب و Windows و macOS و Linux والـ embedded.')}
          <${H3}>${t('Two parts (Lab 1)', 'مكون من جزئين (في Lab 1)')}</${H3}>
          <${Two} a=${[t('SDK', 'الـ SDK'), t('Tools that help you develop, including the tools that compile to <b>native machine code</b>.', 'أدوات التطوير، ومنها اللي بتحول الكود لـ <b>native machine code</b>.')]} b=${[t('Framework', 'الـ framework'), t('A UI library of <b>reusable widgets</b>: buttons, text inputs, sliders.', 'مكتبة <b>widgets جاهزة</b>: زراير، وخانات كتابة، و sliders.')]} />
          <${Box} kind="relax">${S('<b>Hot reload:</b> save the change and see it in the running app almost instantly, <b>without losing the state</b>.', 'الـ <b>hot reload</b>: احفظ التعديل تشوفه في الـ app الشغال على طول، <b>من غير ما الـ state تضيع</b>.')}</${Box}>`, 1),

        page(html`
          <${H3}>${t('Why Flutter? Six words from the older slides', 'ليه Flutter؟ ست كلمات من السلايدز القديمة')}</${H3}>
          ${S('<b>Fast</b> (compiles to ARM or Intel machine code and JavaScript), <b>flexible</b> (controls every pixel), <b>beautiful</b>, <b>productive</b> (hot reload), <b>open</b>, <b>portable</b>.', 'هو <b>fast</b> (بيتحول لـ machine code بتاع ARM أو Intel ولـ JavaScript)، و <b>flexible</b> (بيتحكم في كل pixel)، و <b>beautiful</b>، و <b>productive</b>، و <b>open</b>، و <b>portable</b>.')}
          <${P}>${X('<b>Everything is a widget:</b> the screen, a section of it, a tiny part of it. You build widget upon widget, and the result is a <b>widget tree</b>.', '<b>كل حاجة widget</b>: الشاشة، وجزء منها، وأصغر حتة فيها. بتركب widget جوه widget فيطلع لك <b>widget tree</b>.')}</${P}>
          <${H3}>${t('Layers of the architecture (book), from the top', 'الطبقات في الكتاب، من فوق لتحت')}</${H3}>
          <${OL} items=${A ? ['الـ widgets بتاعة النظام: Material لـ Android، و Cupertino لـ iOS ‡', 'الـ widgets بتاعة Flutter نفسه', 'الـ rendering', 'الـ animation والـ gestures'] : ['Widgets for the specific system: Material for Android, Cupertino for iOS ‡', 'Native Flutter widgets', 'Rendering', 'Animation and gestures']} />
          <${Box} kind="watch">${S('The book says the code "is compiled into Java". It is compiled to <b>native machine code</b>, as the slides say ‡.', 'الكتاب كاتب إن الكود بيتحول لـ Java. الصح <b>native machine code</b> زي ما السلايدز قايلة ‡.')}</${Box}>`, 1),

        page(html`<${Ex}>${mq('q-fw', /^Which open-source framework creates/)}<${Gap} h=${4} />${mq('q-fw2', /is an open-source framework developed/)}</${Ex}>`, 1),

        page(html`
          <${Box} kind="exam" title=${t('Final 2023/24, question 3 (5 marks)', 'امتحان final 2023/24، السؤال التالت (5 درجات)')}>${Q('What\'s the Advantage and Disadvantage of Flutter?')}</${Box}>
          <${TB} cols="1.35fr 1fr" rows=${A ? [['المميزات', 'العيوب'], ['الأداء: high performance', 'حجم كبير: large file sizes'], ['تحديث فوري: immediate updates', 'مكتبات قليلة: lack of third-party libraries'], ['واجهة أسرع: custom widgets for quick UI coding', 'مشاكل: issues with iOS'], ['سهل التعلم: mild learning curve', ' ']] : [['Advantages', 'Disadvantages'], ['High performance', 'Large file sizes'], ['Immediate updates', 'Lack of third-party libraries'], ['Custom widgets for quick UI coding', 'Issues with iOS'], ['Mild learning curve', ' ']]} />
          <${H3}>${t('One line for each advantage', 'سطر شرح لكل ميزة')}</${H3}>
          <${UL} items=${A ? ['الأداء عالي عشان بيتحول لـ machine code', 'التحديث الفوري هو الـ hot reload', 'الـ custom widgets بتسرع كتابة الواجهة', 'سهل لو تعرف Java أو JavaScript'] : ['Performance: compiled to machine code', 'Immediate updates: hot reload', 'Custom widgets: quick UI coding', 'Easy if you know Java or JavaScript']} />
          <${Hand}>${t('4 good, 3 bad: count them in the exam', '4 مميزات و 3 عيوب، عدهم وإنت بتكتب')}</${Hand}>`, 2),

        page(html`
          <${H3}>${t('The other two lists', 'القايمتين التانيين')}</${H3}>
          <${TB} cols="58px 1.2fr 1fr" rows=${A ? [['المصدر', 'مميزات', 'عيوب'], ['Lab 1', 'كود واحد لأي جهاز، و prototyping أسرع، وكود أقل، و widgets ومكتبات غنية، ودعم Fuchsia OS', 'حجم كبير بسبب الـ widgets، ومكتبات محدودة، وصعوبة إحساس المنصة، وتأخر الخصائص الجديدة'], ['الكتاب', 'كود واحد، و widgets خاصة بيه، و hot reload، وشغال على نسخ Android، ومجتمع', 'أخطاء عند التحويل من Dart لـ JavaScript، ومفيش backend framework للـ Dart']] : [['Source', 'Advantages', 'Disadvantages'], ['Lab 1', 'Single codebase for any device; faster prototyping; lesser code; rich libraries and widgets; Fuchsia OS support', 'Large files because of widgets; limitation in libraries; getting platform specific feel; delayed functionality introduction'], ['Book', 'Single codebase; own set of widgets; hot reload; portability over Android versions; community support', 'Bugs when converting Dart to JavaScript; no backend framework for Dart']]} />
          <${H3}>${t('Flutter and React Native (book)', 'الـ Flutter والـ React Native (الكتاب)')}</${H3}>
          <${TB} cols="1fr 1fr" ltr=${true} rows=${[['Flutter', 'React Native'], ['2017, Google, Dart', '2015, Facebook, React JS'], ['Paints every pixel itself', 'Native components through a <b>JavaScript bridge</b>']]} />`, 2),

        page(html`
          <${H2}>${t('And the language is Dart', 'واللغة اسمها Dart')}</${H2}>
          <${Def}>${X('<b>Dart</b> is a programming language <b>designed for client development</b> (web and mobile apps), <b>developed by Google</b>.', 'الـ <b>Dart</b> لغة برمجة <b>معمولة للـ client development</b> (ويب وموبايل)، <b>من Google</b>.')}</${Def}>
          ${S('It can also build server and desktop applications. Designers: Lars Bak and Kasper Lund. Shown in October 2011; version 1.0 in November 2013.', 'وينفع كمان للـ server والـ desktop. اللي صمموها Lars Bak و Kasper Lund. ظهرت في أكتوبر 2011، ونسخة 1.0 في نوفمبر 2013.')}
          ${S('<b>Its nature:</b> object-oriented, class-based, garbage-collected, with C-style syntax.', '<b>صفاتها:</b> object-oriented، و class-based، و garbage-collected، وشكل الكود زي C.')}
          <${H3}>${t('Three benefits', 'فوايدها تلاتة')}</${H3}>
          <${OL} items=${A ? ['هي <b>optimized for UI</b>', 'فيها <b>productive development</b> بسبب الـ hot reload', 'وهي <b>fast on all platforms</b>: كود ARM و x64، أو JavaScript للويب'] : ['<b>Optimized for UI</b>', '<b>Productive development</b> (hot reload)', '<b>Fast on all platforms</b>: ARM and x64 machine code, or JavaScript for the web']} />
          <${Hand}>${t('drag and drop is not on this list', 'الـ drag and drop مش منهم')}</${Hand}>`, 3),

        page(html`<${Ex}>${mq('q-dart', /is a programming language designed for client/)}<${Gap} h=${4} />${mq('q-ben', /not a benefit of Dart/)}</${Ex}>`, 3),

        page(html`
          <${H3}>${t('Two ways to compile', 'طريقتين للـ compile')}</${H3}>
          <${Two} a=${[t('JIT', 'الـ JIT'), t('<b>Just-In-Time.</b> While developing: it serves hot reload ‡.', 'اختصار <b>Just-In-Time</b>. وإنت بتطور، وبيخدم الـ hot reload ‡.')]} b=${[t('AOT', 'الـ AOT'), t('<b>Ahead-Of-Time.</b> For the released app: it makes it fast ‡.', 'اختصار <b>Ahead-Of-Time</b>. للنسخة اللي هتنزل، عشان تبقى سريعة ‡.')]} />
          <${Ex}>${mq('q-comp', /main purpose of the Dart compiler/)}</${Ex}>`, 3),

        page(html`
          <${Fireside} sub=${t('Production mode and Checked mode', 'الـ production mode والـ checked mode')} />
          <${Chat} names=${['Production', 'Checked']} lines=${A ? [[0, 'أنا الـ <b>default</b>. محدش بيختارني، أنا موجود لوحدي.'], [1, 'وأنا <b>صاحب المبرمج</b>. بيشغلني وهو بيطور وبيعمل debug.'], [0, 'أنا معمول <b>للسرعة</b>. بتجاهل الـ <b>assert statements والـ static types</b>.'], [1, 'وأنا بمسك <b>أخطاء الـ types وقت التشغيل</b>.'], [0, 'مثال؟'], [1, 'حط حاجة مش رقم في متغير <code>num</code>، <b>هرمي exception</b>.'], [0, 'الـ app النهائي بينزل بيا.'], [1, 'بعد ما أنضفه أنا.']] : [[0, 'I am the <b>default</b>. Nobody has to choose me.'], [1, 'I am <b>developer-friendly</b>. They develop and debug in me.'], [0, 'I am optimized for <b>speed</b>. I <b>ignore assert statements and static types</b>.'], [1, 'I catch some <b>type errors at run time</b>.'], [0, 'For example?'], [1, 'Assign a non-number to a variable declared as <code>num</code>: I <b>throw an exception</b>.'], [0, 'The finished app is deployed in me.'], [1, 'After I have cleaned it.']]} />`, 3),

        page(html`
          <${Box} kind="exam" title=${t('Final 2023/24, question 4 (5 marks)', 'امتحان final 2023/24، السؤال الرابع (5 درجات)')}>${Q('Dart has two different runtime modes, Describe both of them?')}</${Box}>
          <${Reveal} id="w-modes">${html`<${OL} items=${A ? ['الـ <b>production mode</b>: الـ default، معمول للسرعة، وبيتجاهل الـ assert والـ static types. بننشر عليه.', 'الـ <b>checked mode</b>: للمبرمج، بيمسك أخطاء types وقت التشغيل، وبيرمي exception لو <code>num</code> خد حاجة مش رقم. بنطور عليه.'] : ['<b>Production mode:</b> the default. Optimized for speed; ignores assert statements and static types. Deploy in it.', '<b>Checked mode:</b> developer-friendly. Catches some type errors at run time: a non-number in a <code>num</code> variable throws an exception. Develop and debug in it.']} />`}</${Reveal}>
          <${Box} kind="watch">${S('These are the modes of <b>Dart 1</b>. Current Dart always checks types; only assert is still off by default ‡. In the exam write the slide answer.', 'الكلام ده بتاع <b>Dart 1</b>. دلوقتي الـ types بتتراجع دايمًا، والـ assert بس مقفول ‡. في الامتحان اكتب إجابة السلايد.')}</${Box}>`, 3),
        page(html`
          <${H2}>${t('Dart among its cousins', 'الـ Dart وقرايبها')}</${H2}>
          <${TB} cols="86px 1fr 1fr 1fr" sm=${true} ltr=${true} rows=${[['Feature', 'Dart', 'Java / C#', 'JavaScript'], ['Type system', 'Optional, dynamic (static, sound today ‡)', 'Strong, static', 'Weak, dynamic'], ['First class functions', 'Yes', 'Can simulate with anonymous functions', 'Yes'], ['Closures', 'Yes', 'Yes, with anonymous classes', 'Yes'], ['Classes', 'Yes, single inheritance', 'Yes, single inheritance', 'Prototypal'], ['Interfaces', 'Yes, multiple', 'Yes, multiple', 'No'], ['Concurrency', '<b>Isolates</b>', 'Threads', 'HTML5 web workers']]} />
          <${Hand}>${t('classes from Java, functions from JavaScript', 'الـ classes زي Java، والـ functions زي JavaScript')}</${Hand}>`, 4),

        page(html`
          <${H2}>${t('Five basics', 'خمس أساسيات')}</${H2}>
          <${OL} items=${A ? ['أي حاجة في متغير هي <b>object</b>: الأرقام والـ functions والـ null. وكله من class اسمه <b>Object</b> (والـ null من Null ‡).', '<b>مفيش</b> public ولا protected ولا private. الاسم اللي أوله <code>_</code> يبقى <b>private جوه الـ library بتاعته</b>.', 'الـ <b>warning</b> مابيوقفش البرنامج. الـ <b>compile-time error</b> بيمنعه يشتغل، والـ <b>run-time error</b> بيرمي exception وهو شغال.', 'الـ <code>main( )</code> لازم تبقى موجودة، والتنفيذ بيبدأ منها. ممكن تاخد <code>List&lt;String&gt; args</code>.', 'الـ package بتيجي بكلمة <code>import</code>:'] : ['<b>Everything in a variable is an object</b>: numbers, functions and null too. All come from the class <b>Object</b> (null is of class Null ‡).', '<b>No public, protected, private.</b> A name that starts with <code>_</code> is <b>private to its library</b>.', 'A <b>warning</b> does not stop the program. A <b>compile-time error</b> prevents running; a <b>run-time error</b> raises an exception while running.', '<code>main( )</code> is the required top-level function where execution starts. It may take <code>List&lt;String&gt; args</code>.', 'A package comes with <code>import</code>:']} />
          <${Code} lines=${["import 'package:flutter/", "    material.dart';"]} />
          ${S('In the file it is <b>one line</b>.', 'في الملف دي <b>سطر واحد</b>.')}`, 4),

        page(html`<${Ex}>${mq('q-imp', /^How do you import a package/)}<${Gap} h=${4} />${mq('q-fun', /^What are functions in programming/)}</${Ex}>`, 4),

        page(html`
          <${H2}>${t('Boxes with a type', 'صناديق ليها نوع')}</${H2}>
          ${S('<b>Types:</b> int and double (both are <b>num</b>), String, bool, List, Map, Set.', '<b>الأنواع:</b> int و double (والاتنين <b>num</b>)، و String و bool و List و Map و Set.')}
          <${Prog} p="vars" /><${Out} p="vars" />
          ${S('<code>??</code> means "and if it is null, use this".', 'علامة <code>??</code> معناها "ولو null استخدم دي".')}`, 5),

        page(html`
          <${H3}>${t('Four ways to be flexible', 'أربع درجات من المرونة')}</${H3}>
          <${TB} cols="112px 1fr" rows=${A ? [['بتكتب', 'اللي بيحصل'], ['<code>var a = 10;</code>', 'النوع <b>ثبت</b> على int. لو كتبت بعدها <code>a = "John"</code> يبقى compile error'], ['<code>var b;</code>', 'من غير قيمة بيفضل <b>dynamic</b>: رقم وبعده نص عادي'], ['<code>Object</code>', 'بيقبل أي نوع في أي وقت'], ['<code>dynamic</code>', 'زيه، وكمان تنادي أي method، والمراجعة وقت التشغيل ‡']] : [['You write', 'What happens'], ['<code>var a = 10;</code>', 'The type is <b>fixed</b>: int. Then <code>a = "John"</code> is a compile error'], ['<code>var b;</code>', 'No value: it stays <b>dynamic</b>. A number, then a text: fine'], ['<code>Object</code>', 'Always accepts a new type'], ['<code>dynamic</code>', 'The same, and you can call any method; the check is at run time ‡']]} />
          <${H3}>${t('Null safety', 'الـ null safety')}</${H3}>
          <${P}>${X('By default a variable <b>cannot be null</b>. Add <code>?</code> to allow it: <code>String? name1;</code> prints null.', 'المتغير العادي <b>ماينفعش يبقى null</b>. حط <code>?</code> عشان تسمح بيها: <code>String? name1;</code> بيطبع null.')}</${P}>
          ${S('The older slides say every uninitialized variable is null, numbers too. That was before Dart 2.12 ‡. Now it is true only for types with ? and for var without a value.', 'السلايدز القديمة بتقول أي متغير من غير قيمة بيبقى null. ده كان قبل <bdi dir="ltr">Dart 2.12</bdi> ‡. دلوقتي بس للأنواع اللي عليها ? وللـ var الفاضي.')}
          <${Box} kind="watch">${S('String, List, Map and Object start with a <b>capital letter</b>. The slides print list, map, object in small letters: that does not compile ‡.', 'كلمات String و List و Map و Object أولها <b>حرف كبير</b>. السلايدز كاتباها small وده مش بيعمل compile ‡.')}</${Box}>`, 5),

        page(html`<${H2}>${t('Runs, or not?', 'هيشتغل ولا لأ؟')}</${H2}><${Fig} name="mo-10-vars" />`, 5),

        page(html`
          <${H2}>${t('The dollar sign and the slash', 'علامة الدولار والقسمة')}</${H2}>
          ${S('<code>$name</code> puts a variable in a text, <code>${3 + 5}</code> an expression. <code>\\$</code> prints the <b>dollar sign itself</b>.', 'كتابة <code>$name</code> بتحط متغير جوه النص، و <code>${3 + 5}</code> بتحط ناتج عملية. و <code>\\$</code> بتطبع <b>علامة الدولار نفسها</b>.')}
          <${TB} cols="1fr 1fr 1fr" ltr=${true} rows=${[['10 / 4', '10 ~/ 4', '10 % 4'], [C.ops.o[0], C.ops.o[1], C.ops.o[2]]]} />
          ${S('<code>/</code> always gives a double, <code>~/</code> an integer, <code>%</code> the remainder ‡.', 'علامة <code>/</code> دايمًا double، و <code>~/</code> رقم صحيح، و <code>%</code> باقي القسمة ‡.')}
          <${Box} kind="exam" title=${t('Practice: the slip of Lab 2 ‡', 'تدريب: غلطة Lab 2 ‡')}>${pq('p-dol', /^In the lab loop the line is/)}</${Box}>`, 5),

        page(html`
          <${H2}>${t('const, final, late', 'الـ const والـ final والـ late')}</${H2}>
          <${TB} cols="76px 1fr 1fr 1fr" rows=${A ? [['السؤال', 'const', 'final', 'late'], ['القيمة تتعرف', 'وقت الـ compile', 'وقت الـ compile أو التشغيل', 'بعدين، قبل الاستخدام'], ['بيتغير؟', 'لأ', 'لأ', '<b>أيوه</b>'], ['في نفس السطر؟', 'لازم: <code>const int a = 10;</code>', 'غالبًا، والـ field ممكن من الـ constructor', 'لأ: <code>late int c;</code>']] : [['Point', 'const', 'final', 'late'], ['Value known at', 'compile time', 'compile or run time', 'later, before use'], ['Can change?', 'no', 'no', '<b>yes</b>'], ['In the line?', 'must be: <code>const int a = 10;</code>', 'usual; a field may wait for the constructor', 'no: <code>late int c;</code>']]} />
          ${S('In a class: <code>static const</code>. Using an empty late variable gives a run-time <b>LateInitializationError</b>.', 'جوه الـ class بنكتب <code>static const</code>. و late فاضي بيطلع <b>LateInitializationError</b> وقت التشغيل.')}
          <${Dumb} qa=${A ? [['أقدر أضيف في final list؟', 'أيوه، الثابت هو المتغير بس ‡. لكن add في <b>const list</b> بتدي error.'], ['ليه const في Flutter؟', 'بيتبني مرة واحدة، فالشاشة أسرع ‡.']] : [['Can I add to a final list?', 'Yes, only the variable is fixed ‡. In a <b>const list</b>, add throws an error.'], ['Why const in Flutter?', 'A const widget is created once and is not rebuilt, so the screen is faster ‡.']]} />`, 6),

        page(html`
          <${H3}>${t('What does it print?', 'هيطبع إيه؟')}</${H3}>
          <${Prog} p="flow" />
          <${Reveal} id="w-flow"><${Scr} out=${[C.flow.o.join(' | ')]} note=${t('7 lines, written here with | between them', '7 سطور، وهنا بينهم علامة |')} /></${Reveal}>`, 7),

        page(html`
          <${H3}>${t('What you should notice', 'اللي تاخد بالك منه')}</${H3}>
          <${UL} items=${A ? ['الـ <b>if و else</b> زي C++ و Java. الشرط لازم <b>bool</b>، والأقواس ممكن تتشال مع سطر واحد.', 'الـ <b>ternary</b>: <code>condition ? a : b</code>. دي expression، فتنفع جوه print أو بعد السهم.', 'الـ <b>loops</b>: الـ for والـ for in والـ while والـ do while، و method اسمها <b>forEach</b>. ومعاهم break و continue.', 'الـ <b>switch</b> مع أرقام ونصوص وثوابت. <b>الـ case الفاضية بتكمل على اللي بعدها</b>: Terminating و Terminated ليهم نفس الكود.'] : ['<b>if, else if, else</b> as in C++ and Java. The condition must be a <b>bool</b>. Braces may be dropped with one statement.', '<b>Ternary:</b> <code>condition ? a : b</code>. It is an expression: use it inside print or after =>.', '<b>Loops:</b> for, for in, while, do while, and the method <b>forEach</b>. break and continue as usual.', '<b>switch</b> works with integers, strings and constants. <b>Empty cases fall through:</b> Terminating and Terminated share one body.']} />
          <${Box} kind="watch">${S('The star triangle on the slide names its function <b>print</b>, so the calls inside call the function itself, and it does not compile ‡. Also, print always ends the line: build the row in a String first.', 'مثال مثلث النجوم في السلايد مسمي الـ function بتاعته <b>print</b>، فبتنادي نفسها ومش بتعمل compile ‡. وكمان print بتنزل سطر دايمًا، فاجمع الصف في String الأول.')}</${Box}>`, 7),
        page(html`<${H2}>${t('A list, a map', 'الـ List والـ Map')}</${H2}><${Fig} name="mo-10-listmap" />`, 8),

        page(html`
          ${S('<b>List:</b> an <b>ordered group</b> of objects, like an array; the first index is 0.', 'الـ <b>List</b> مجموعة <b>مترتبة</b> زي الـ array، وأول index صفر.')}
          <${TB} cols="1.7fr 1fr" ltr=${true} rows=${[['Code', 'Result'], ['<code>[1, 2, 3]</code>', '[1, 2, 3]'], ['<code>List&lt;int&gt;.filled(3, 0)</code>', C.ways.o[0]], ['<code>List&lt;int&gt;.of([1, 2, 3])</code>', C.ways.o[1]], ['<code>const [1, 2, 3]</code>', t('cannot be changed', 'ثابتة')]]} />
          <${Ex}>${mq('q-gen', /generate\(/)}</${Ex}>`, 8),

        page(html`
          <${TB} cols="50px 1fr 1fr" rows=${A ? [['النوع', 'الـ methods', 'الـ properties'], ['List', 'الـ add، والـ remove (بالقيمة)، و <code>n[0] = 10</code>', 'first, last, isEmpty, isNotEmpty, length, reversed'], ['Map', 'الـ addAll والـ clear والـ remove (بالـ key) والـ forEach', 'keys, values, length, isEmpty, isNotEmpty']] : [['Type', 'Methods', 'Properties'], ['List', 'add, remove (by value), <code>n[0] = 10</code>', 'first, last, isEmpty, isNotEmpty, length, reversed'], ['Map', 'addAll, clear, remove (by key), forEach', 'keys, values, length, isEmpty, isNotEmpty']]} />
          ${S('<b>Map:</b> a collection of <b>key-value pairs</b>. Each key has exactly one value; a missing key gives <b>null</b>.', 'الـ <b>Map</b> مجموعة <b>أزواج key و value</b>. كل key ليه قيمة واحدة، والـ key الناقص بيرجع <b>null</b>.')}
          <${Prog} p="map" /><${Out} p="map" />
          ${S('<b>Also:</b> <b>Set</b>, with no repeated elements, and Queue.', '<b>وكمان:</b> الـ <b>Set</b> من غير تكرار، والـ Queue.')}`, 8),

        page(html`
          <${H2}>${t('Functions: the exam one first', 'الـ functions: ونبدأ ببتاعة الامتحان')}</${H2}>
          <${Box} kind="exam" title=${t('Final 2023/24, code question 1', 'امتحان final 2023/24، سؤال الكود الأول')}>${Q('Write a function in Dart called isEven that takes a number as an argument and returns True if the number is even, and False otherwise.')}</${Box}>
          <${Reveal} id="w-even"><${Prog} p="even" /><${Gap} /><${Out} p="even" /></${Reveal}>
          ${S('The remainder of the division by 2 is 0 for an even number. <b>The comparison itself is the result</b>: no if is needed.', 'باقي قسمة الرقم الزوجي على 2 بيساوي صفر. <b>المقارنة نفسها هي النتيجة</b>، ومش محتاج if.')}`, 9),

        page(html`
          <${H3}>${t('The arrow form', 'الشكل المختصر بالسهم')}</${H3}>
          <${Code} lines=${['bool isEven(int n) => n % 2 == 0;', 'int square(int x) => x * x;']} />
          ${S('<code>=&gt; expr;</code> is short for <code>{ return expr; }</code>. Only an <b>expression</b>: no if statement, but the ternary is allowed.', 'السهم <code>=&gt; expr;</code> اختصار <code>{ return expr; }</code>. لازم <b>expression</b>، فمفيش if، بس الـ ternary ينفع.')}
          ${S('A <b>function</b> is a group of statements that together perform a specific task. Write the return type; <b>void</b> returns nothing.', 'الـ <b>function</b> مجموعة أوامر بتعمل مهمة معينة. بتكتب نوع اللي بترجعه، و <b>void</b> يعني مفيش.')}
          <${Talk} who="proc">${X('<b>First class functions:</b> I am an object too. Store me in a variable, or pass me to another function, as you do with <code>onPressed</code>.', 'الـ <b>first class functions</b>: أنا كمان object. حطني في متغير، أو ابعتني لـ function تانية، زي ما بتعمل في <code>onPressed</code>.')}</${Talk}>`, 9),

        page(html`
          <${Prog} p="area" /><${Out} p="area" />
          <${Two} a=${[t('Square brackets', 'القوس المربع [ ]'), t('<b>Optional positional</b>, at the end: add(20). The slide calls them "named" ‡.', '<b>اختياري بالترتيب</b>، وفي الآخر. السلايد مسمياه named ‡.')]} b=${[t('Curly braces', 'القوس المجعد { }'), t('<b>Named</b>, in any order. <b>required</b> makes one a must. All Flutter widgets use them.', '<b>بالاسم</b> وبأي ترتيب. و <b>required</b> يعني إجباري. وكل widgets الـ Flutter كده.')]} />
          ${S('Optional with no default must be nullable: <code>[String? user]</code>. The slide writes <code>[string user]</code> ‡.', 'الاختياري من غير default لازم يقبل null: <code>[String? user]</code>. السلايد كاتباه <code>[string user]</code> ‡.')}`, 9),

        page(html`
          <${Ex}>${mq('q-add', /^What is the output\?int add/)}</${Ex}>
          <${Hand}>${t('b has a value waiting: 5', 'الـ b عندها قيمة جاهزة: 5')}</${Hand}>`, 9),

        page(html`
          <${Box} kind="exam" title=${t('Final 2023/24, code question 2', 'امتحان final 2023/24، سؤال الكود التاني')}>${Q('Write a Dart program to create a class Laptop with properties [id, name, ram] and create 3 objects of it and print all details.')}</${Box}>
          <${Reveal} id="w-lap"><${Prog} p="laptop" /><${Gap} h=${3} /><${Out} p="laptop" /></${Reveal}>`, 10),

        page(html`
          <${H3}>${t('Inside a class', 'جوه الـ class')}</${H3}>
          ${S('A <b>class</b> is a blueprint for objects. It holds <b>fields, getters and setters, constructors, functions</b>.', 'الـ <b>class</b> رسمة بنعمل منها objects. فيها <b>fields، و getters و setters، و constructors، و functions</b>.')}
          <${Prog} p="casc" />
          <${UL} items=${A ? ['الـ <code>this.name</code> في الـ constructor بيملى الـ field. ولو مكتبتش constructor، الـ Dart بتعمل واحد فاضي.', 'كلمة <b>new اختيارية</b>.', 'الـ getter والـ setter بيتستخدموا زي الـ field.', 'الـ <b>cascade</b> <code>..</code> بينادي ويرجع <b>نفس الـ object</b>.'] : ['<code>this.name</code> in the constructor fills the field. With no constructor written, Dart gives an empty one.', '<b>new is optional.</b>', 'A getter and a setter are used like a field.', '<b>Cascade</b> <code>..</code> calls, then returns the <b>original object</b>.']} />`, 10),

        page(html`
          <${H2}>${t('Lab 2 assignment: two cars', 'واجب Lab 2: عربيتين')}</${H2}>
          ${S('<b>extends</b> gives the child the properties and methods. The parent\'s values (brand, model, year) go up by <b>super</b>.', 'كلمة <b>extends</b> بتدي الابن الـ properties والـ methods. وقيم الأب (brand و model و year) بتطلع بـ <b>super</b>.')}
          <${Prog} p="car" from=${5} to=${20} />
          <${Out} p="car" />`, 11),

        page(html`
          ${S('<b>Four principles of OOP</b> (Lab 2): encapsulation, inheritance, polymorphism, abstraction. Dart has <b>single inheritance</b> and multiple interfaces.', '<b>مبادئ الـ OOP أربعة</b> في Lab 2: الـ encapsulation والـ inheritance والـ polymorphism والـ abstraction. والـ Dart فيها <b>أب واحد</b> و interfaces كتير.')}
          <${Ex}>${mq('q-shape', /^What does this print\?class Shape/)}</${Ex}>`, 11),

        page(html`
          <${H2}>${t('Mixins: included, not inherited', 'الـ mixins: إضافة مش وراثة')}</${H2}>
          ${S('A way to <b>reuse code in many class hierarchies</b>, with the keyword <code>with</code>: <code>class Bird with Fly, Walk</code>. It avoids the ambiguity of multiple inheritance.', 'طريقة <b>تستخدم نفس الكود في كذا class</b> بكلمة <code>with</code>، زي <code>class Bird with Fly, Walk</code>. وبتبعدك عن لخبطة الـ multiple inheritance.')}
          <${Prog} p="mix" />
          <${Reveal} id="w-mix">${S('<b>15.0</b>. It is a double, so not 15 ‡.', 'بيطبع <b><bdi dir="ltr">15.0</bdi></b> مش 15، عشان النوع double ‡.')}</${Reveal}>
          ${S('<b>Restrictions in the slides:</b> no constructor, its superclass is Object, no calls to super.', '<b>شروطه في السلايدز:</b> مفيش constructor، والأب بتاعه Object، ومفيش نداء super.')}
          ${S('The slides write <code>abstract class HasAC</code>. Dart 3 refuses it: write <code>mixin HasAC</code> ‡.', 'السلايدز كاتبة <code>abstract class HasAC</code>. الـ Dart 3 بترفضها، اكتب <code>mixin HasAC</code> ‡.')}`, 11),
        page(html`
          <${H2}>${t('Four commands for the practical', 'أربع أوامر للعملي')}</${H2}>
          <${Match} id="cmd" left=${['<code>flutter doctor</code>', '<code>flutter create</code>', '<code>flutter pub get</code>', '<code>flutter run</code>']} right=${A ? ['بيجيب الـ packages المكتوبة في pubspec.yaml', 'بيراجع التسطيب ويقولك إيه الناقص', 'بيعمل compile ويشغل على الجهاز أو الـ emulator', 'بيعمل مشروع جديد'] : ['Gets the packages written in pubspec.yaml', 'Checks the installation, reports what is missing', 'Compiles and runs on the device or emulator', 'Creates a new project']} answer=${[1, 3, 0, 2]} />
          ${S('<b>Install:</b> download the Flutter SDK, add <code>flutter\\bin</code> to PATH, install Android Studio (or VS Code) and the <b>Flutter and Dart plugins</b>, then flutter doctor.', '<b>التسطيب:</b> نزل الـ Flutter SDK، وحط <code>flutter\\bin</code> في الـ PATH، ونزل Android Studio أو VS Code ومعاه <b>plugin الـ Flutter والـ Dart</b>، وبعدها flutter doctor.')}`, 12),

        page(html`
          <${H3}>${t('What is in the folder?', 'الفولدر فيه إيه؟')}</${H3}>
          <${TB} cols="112px 1fr" rows=${A ? [['المكان', 'وظيفته'], ['lib/main.dart', 'البداية، وهنا بتكتب الكود'], ['android, ios, web, windows, linux, macos', 'فولدر لكل منصة'], ['test', 'الاختبارات'], ['pubspec.yaml', 'الاسم والنسخة والـ SDK والـ <b>dependencies والـ assets والـ fonts</b>. المسافات فيه بتفرق ‡']] : [['Place', 'Job'], ['lib/main.dart', 'The entry point: you write the code here'], ['android, ios, web, windows, linux, macos', 'One folder for each platform'], ['test', 'The tests'], ['pubspec.yaml', 'Name, version, SDK range, <b>dependencies, assets, fonts</b>. Spaces matter in it ‡']]} />
          ${S('<b>Changed pubspec.yaml? Run flutter pub get:</b> it fetches new dependencies, updates versions, links assets and fonts.', '<b>غيرت pubspec.yaml؟ شغل flutter pub get</b>: بيجيب الجديد، ويحدث النسخ، ويربط الصور والخطوط.')}
          ${S('<b>The package name</b> (com.example.app) cannot be changed after the release: make it unique.', '<b>اسم الـ package</b> زي com.example.app ماينفعش يتغير بعد ما الـ app ينزل، فخليه مميز.')}`, 12),

        page(html`
          <${H3}>${t('Create your first project', 'اعمل أول مشروع')}</${H3}>
          <${Code} lines=${['flutter create hello_world', 'cd hello_world', ['code .', t('opens VS Code', 'بيفتح VS Code')]]} />
          ${S('<b>Android Studio:</b> File, New, New Flutter Project, Flutter Application, name and location, Finish.', '<b>من Android Studio:</b> File ثم New ثم New Flutter Project، واختار Flutter Application، واكتب الاسم والمكان، و Finish.')}
          <${Ex}>${mq('q-create', /^Which Flutter command is used to create/)}</${Ex}>`, 12),

        page(html`<${H2}>${t('The tree and the phone', 'الشجرة والموبايل')}</${H2}><${Fig} name="mo-10-tree" />`, 13),

        page(html`
          <${H3}>${t('The whole app, in code', 'الـ app كله، كود')}</${H3}>
          <${Code} lines=${['void main() {', '  runApp(const HelloWorldApp());', '}', 'class HelloWorldApp', '    extends StatelessWidget {', '  const HelloWorldApp({super.key});', '  @override', '  Widget build(BuildContext context)', '  {', '    return MaterialApp(', '      home: Scaffold(', '        appBar: AppBar(title:', "        const Text('Hello World App')),", '        body: const SafeArea(', '          child: Center(', '            child:', "              Text('Hello, World!')),", '        ),', '      ),', '    );', '  }', '}']} />
          <${Hand}>${t('first line: import material.dart', 'أول سطر قبله: import للـ material')}</${Hand}>`, 13),

        page(html`
          <${H3}>${t('Who does what?', 'مين بيعمل إيه؟')}</${H3}>
          <${TB} cols="104px 1fr" rows=${A ? [['الاسم', 'وظيفته'], ['main( )', 'بتبدأ البرنامج وبتنادي runApp'], ['runApp( )', 'بتاخد widget واحد وتحطه على الشاشة، يعني <b>بتشغل الـ app</b>'], ['MaterialApp', 'الغلاف الكبير بتاع Material Design. فيه title و theme و home'], ['build( )', '<b>بترجع الـ widgets</b>. كل اللي بتشوفه مكتوب فيها'], ['child', 'الـ widget الواحد: Center و Container و Padding'], ['children', 'الـ list: Row و Column و ListView'], ['SafeArea', 'بتبعد المحتوى عن الـ notch وشريط النظام'], ['Key', 'اسم مميز (identifier) للـ widgets والـ elements والـ semantics nodes']] : [['Name', 'Job'], ['main( )', 'Starts the program and calls runApp'], ['runApp( )', 'Takes one widget and puts it on the screen: it <b>starts the app</b>'], ['MaterialApp', 'Root wrapper, Material Design: title, theme, home'], ['build( )', '<b>Returns the widgets.</b> All you see is written in it'], ['child', 'One widget: Center, Container, Padding'], ['children', 'A list: Row, Column, ListView'], ['SafeArea', 'Keeps away from the notch and system bars'], ['Key', 'Identifier for widgets, elements and semantics nodes']]} />
          ${S('<code>debugShowCheckedModeBanner: false</code> in MaterialApp hides the DEBUG ribbon. <code>{super.key}</code> passes the Key, so Flutter knows which widget is which ‡.', 'كتابة <code>debugShowCheckedModeBanner: false</code> بتشيل شريط DEBUG. و <code>{super.key}</code> بتبعت الـ Key، فـ Flutter يعرف مين مين ‡.')}`, 13),

        page(html`<${Ex}>${mq('q-run', /^What is the purpose of the runApp/)}<${Gap} h=${4} />${mq('q-build', /houses the widgets/)}</${Ex}>`, 13),
        page(html`<${Ex}>${mq('q-key', /used as identifiers for widgets/)}<${Gap} h=${4} />${mq('q-wid', /^What is a "widget" in Flutter/)}</${Ex}>`, 13),

        page(html`
          <${H2}>${t('Does it remember anything?', 'بيفتكر حاجة ولا لأ؟')}</${H2}>
          <${Two} a=${[t('Stateless', 'الـ stateless'), t('<b>Immutable.</b> Its properties cannot change after it is built. Redrawn only when its input data changes <b>from outside</b>. Examples: Text, Icon.', '<b>ثابت (immutable)</b>. مابيتغيرش بعد ما يتبني. وبيترسم تاني بس لو الداتا اتغيرت <b>من بره</b>. زي Text و Icon.')]} b=${[t('Stateful', 'الـ stateful'), t('Stores variables, the <b>state</b>, and rebuilds itself when they change. It <b>refreshes the screen</b>. Examples: Checkbox, Radio, Slider, Form, TextField.', 'عنده متغيرات اسمها <b>state</b>، ولما تتغير بيبني نفسه تاني، يعني <b>بيعمل refresh</b>. زي Checkbox و Radio و Slider و Form و TextField.')]} />
          <${P}>${X('A stateful widget is <b>two classes</b>: the widget with <code>createState( )</code>, and the separate <b>State</b> class with the variables and <code>build( )</code>.', 'الـ stateful بيتكتب <b>اتنين classes</b>: الـ widget وفيه <code>createState( )</code>، والـ <b>State</b> وفيه المتغيرات والـ <code>build( )</code>.')}</${P}>
          <${Box} kind="watch">${S('The slides also list InkWell as stateful: in the Flutter source it is stateless ‡. They put buttons once with the static and once with the stateful ones: ElevatedButton is stateful inside ‡.', 'السلايدز حاطة InkWell مع الـ stateful، وهي stateless في كود Flutter ‡. والزراير مرة هنا ومرة هنا، والحقيقة إن ElevatedButton من جواها stateful ‡.')}</${Box}>`, 14),

        page(html`<${H2}>${t('Tap both phones', 'دوس على الموبايلين')}</${H2}><${Fig} name="mo-10-setstate" />`, 14),

        page(html`
          <${H3}>${t('The counter: write it by heart', 'العداد: اكتبه من دماغك')}</${H3}>
          <${Code} lines=${['class Counter extends StatefulWidget {', '  const Counter({super.key});', '  @override', '  State<Counter> createState() =>', '      _CounterState();', '}', 'class _CounterState', '    extends State<Counter> {', '  int count = 0;', '  @override', '  Widget build(BuildContext context) {', '    return Scaffold(', '      body: Center(child:', "          Text('Count: $count')),", '      floatingActionButton:', '          FloatingActionButton(', '        onPressed: () {', '          setState(() { count++; });', '        },', '        child: const Icon(Icons.add),', '      ),', '    );', '  }', '}']} />
          <${Hand}>${t('no setState, no new build', 'من غير setState مفيش build جديد')}</${Hand}>`, 14),

        page(html`<${Ex}>${mq('q-ref', /allows us to refresh the screen/)}<${Gap} h=${4} />${mq('q-sless', /^What is the purpose of the Stateless Widget/)}</${Ex}>`, 14),

        page(html`
          <${Interview} title=${t('An interview with setState', 'لقاء مع setState')} sub=${t('Our own interview, from the facts of the lecture', 'لقاء من عندنا، بمعلومات المحاضرة')} lines=${A ? [['إحنا', 'شغلتك إيه بالظبط؟'], ['هي', 'بقول لـ Flutter إن الـ <b>state اتغيرت</b>، فالـ build تشتغل تاني.'], ['إحنا', 'ولو نسيناكي؟'], ['هي', 'المتغير هيتغير، والشاشة <b>لأ</b>. ضغطتين، والمتغير 2، والشاشة لسه صفر.'], ['إحنا', 'بترسمي الـ app كله؟'], ['هي', 'الكتاب بيقول <b>الـ widgets بتاعة الـ state دي بس</b>، مش الـ app كله.'], ['إحنا', 'والـ state نفسها إيه؟'], ['هي', 'هي <b>data objects</b>.']] : [['We', 'What exactly is your job?'], ['She', 'I tell Flutter that the <b>state changed</b>, so build runs again.'], ['We', 'And if we forget you?'], ['She', 'The variable changes, the screen does <b>not</b>. Two taps: the variable is 2, the screen still says 0.'], ['We', 'Do you redraw the whole application?'], ['She', 'The book says: <b>only the widgets that belong to the state</b> are drawn again.'], ['We', 'And what are states?'], ['She', '<b>Data objects.</b>']]} />`, 14),
        page(html`
          <${H2}>${t('Scaffold: the skeleton of a page', 'الـ Scaffold: هيكل الصفحة')}</${H2}>
          ${S('<b>Scaffold</b> is the <b>basic structure</b> (layout) of a page. It saves you from making each visual part by hand.', 'الـ <b>Scaffold</b> هو <b>الهيكل الأساسي</b> لأي صفحة، وبيوفر عليك تعمل كل جزء بإيدك.')}
          <${TB} cols="150px 1fr" rows=${A ? [['الـ property', 'هي إيه'], ['appBar', 'شريط بالعرض فوق'], ['body', 'محتوى الصفحة'], ['floatingActionButton', 'زرار مدور فوق المحتوى، تحت على اليمين'], ['drawer', 'لوحة جانبية مستخبية، بتفتح بالسحب'], ['bottomNavigationBar', 'شريط أيقونات أو كلام تحت']] : [['Property', 'What it is'], ['appBar', 'Horizontal bar at the top'], ['body', 'The main content of the page'], ['floatingActionButton', 'Circular icon button over the content, bottom right, main action'], ['drawer', 'Side panel, usually hidden; swipe to open'], ['bottomNavigationBar', 'Bar of icons or texts at the bottom']]} />
          ${S('<b>Others:</b> backgroundColor, endDrawer, bottomSheet, persistentFooterButtons, floatingActionButtonLocation, resizeToAvoidBottomInset.', '<b>وفي كمان:</b> backgroundColor و endDrawer و bottomSheet و persistentFooterButtons و floatingActionButtonLocation و resizeToAvoidBottomInset.')}
          ${S('<b>AppBar:</b> leading (left), title, actions (right, a list), backgroundColor, centerTitle, elevation.', 'الـ <b>AppBar</b> فيه leading (شمال)، و title، و actions (يمين، list)، و backgroundColor، و centerTitle، و elevation.')}`, 15),

        page(html`<${H2}>${t('Switch the parts on and off', 'شغّل واقفل الأجزاء')}</${H2}><${Fig} name="mo-10-scaffold" />`, 15),

        page(html`
          <${Box} kind="exam" title=${t('Final 2023/24, code question 3', 'امتحان final 2023/24، سؤال الكود التالت')}>${Q('Write the code of these widgets only. (The picture: Hello World in the center of the screen, and a round button with + at the bottom right.)')}</${Box}>
          <${Reveal} id="w-hello"><${Code} lines=${['Center(', "  child: Text('Hello World'),", '),', 'floatingActionButton:', '    FloatingActionButton(', '  onPressed: () { /* your code */ },', '  child: Icon(Icons.add),', '),']} /></${Reveal}>
          ${S('In a full page both are properties of the Scaffold: the Center is the <b>body</b>. Without Center the body starts at the <b>top left corner</b>.', 'في الصفحة الكاملة الاتنين جوه الـ Scaffold، والـ Center هو الـ <b>body</b>. ومن غير Center الـ body بيبدأ <b>من فوق على الشمال</b>.')}
          ${S('One slide titles property 5 "drawer" again; its text is about <b>bottomNavigationBar</b> ‡. Another starts runApp with a Scaffold only: put MaterialApp around it ‡.', 'سلايد كاتبة عنوان رقم 5 drawer تاني، والكلام عن <b>bottomNavigationBar</b> ‡. وسلايد تانية فيها Scaffold لوحده في runApp، حط MaterialApp حواليه ‡.')}`, 15),

        page(html`<${Ex}>${mq('q-sc1', /^What is the purpose of the Scaffold widget/, 0)}<${Gap} h=${4} />${mq('q-sc2', /^What is the purpose of the Scaffold widget/, 1)}</${Ex}>`, 15),

        page(html`
          <${Box} kind="exam" title=${t('Final 2023/24, code question 4', 'امتحان final 2023/24، سؤال الكود الرابع')}>${Q('Write the result of the given code:')}</${Box}>
          <${Code} lines=${['Row(', '  children: <Widget>[', '    Expanded(', "      child: Text(", "        'Deliver features faster',", '        textAlign: TextAlign.center),', '    ),', '    Expanded(', '      child: Text(', "        'Craft beautiful UIs',", '        textAlign: TextAlign.center),', '    ),', '    Expanded(', '      child: FittedBox(', '        fit: BoxFit.contain,', '        child: const FlutterLogo(),', '      ),', '    ),', '  ],', ')']} />
          <${Hand}>${t('draw it before you turn the page', 'ارسمها قبل ما تقلب الصفحة')}</${Hand}>`, 16),

        page(html`<${H3}>${t('Draw this, and write why', 'ارسم دي، واكتب السبب')}</${H3}><${Fig} name="mo-10-examrow" />`, 16),

        page(html`
          <${H2}>${t('Row, Column and their axis', 'الـ Row والـ Column والمحور')}</${H2}>
          ${S('<b>Layout widgets on the slide:</b> Container, Center, Column, Row, SingleChildScrollView.', '<b>الـ layout widgets في السلايد:</b> Container و Center و Column و Row و SingleChildScrollView.')}
          <${Two} a=${[t('Row', 'الـ Row'), t('Children horizontally. Main axis: <b>horizontal</b>.', 'بيرص بالعرض. الـ main axis <b>بالعرض</b>.')]} b=${[t('Column', 'الـ Column'), t('Children vertically. Main axis: <b>vertical</b>.', 'بيرص بالطول. الـ main axis <b>بالطول</b>.')]} />
          <${TB} cols="118px 1fr" rows=${A ? [['mainAxisAlignment', 'تلات صناديق 60 على 360'], ['spaceBetween', '<bdi dir="ltr">0, 150, 300</bdi>: لازقين في الحروف'], ['spaceAround', '<bdi dir="ltr">30, 150, 270</bdi>: مسافة حوالين كل واحد']] : [['mainAxisAlignment', 'Three boxes of 60 on 360 start at'], ['spaceBetween', '0, 150, 300: touching the edges'], ['spaceAround', '30, 150, 270: space around each']]} />
          ${S('The others: start, end, center, spaceEvenly. <b>crossAxisAlignment</b> works on the <b>other</b> axis: start, center, end, stretch ‡.', 'والباقي start و end و center و spaceEvenly. أما <b>crossAxisAlignment</b> فبيشتغل على <b>المحور التاني</b>: start و center و end و stretch ‡.')}
          ${S('<b>Expanded</b> fills the free space; <b>flex</b> is its share. <b>SizedBox</b> with a width or height makes a <b>gap between widgets</b>.', 'الـ <b>Expanded</b> بياخد الفاضي، و <b>flex</b> نصيبه. والـ <b>SizedBox</b> بعرض أو طول بيعمل <b>مسافة بين الـ widgets</b>.')}
          ${S('The older lab prints <code>Row(</code> in the code of its Column example ‡.', 'الـ lab القديم كاتب <code>Row(</code> في كود مثال الـ Column ‡.')}`, 16),

        page(html`<${H3}>${t('Your turn: move the boxes', 'دورك: حرك الصناديق')}</${H3}><${Fig} name="mo-10-layout" />`, 16),

        page(html`<${Box} kind="exam" title=${PQ}>${pq('p-flex', /^A Row on a screen of width 360/)}</${Box}>
          <${H3}>${t('Container: a box', 'الـ Container: صندوق')}</${H3}>
          ${S('width, height, color, <b>padding (inside)</b>, <b>margin (outside)</b>, alignment, decoration. <code>EdgeInsets.all(10)</code>: all four sides. Use color <b>or</b> decoration, not both: put the color inside BoxDecoration ‡.', 'فيه width و height و color، و <b>padding من جوه</b>، و <b>margin من بره</b>، و alignment و decoration. و <code>EdgeInsets.all(10)</code> يعني الأربع جهات. حط color <b>أو</b> decoration مش الاتنين: اللون جوه BoxDecoration ‡.')}
          ${S('<b>Center</b> centers its child. <b>Padding</b> gives space around its child. <b>SingleChildScrollView</b> scrolls one widget when the space is too small (one slide writes SingleScrollView ‡).', 'الـ <b>Center</b> بيوسط. والـ <b>Padding</b> مسافة حوالين الـ child. والـ <b>SingleChildScrollView</b> بيعمل scroll لما المكان يضيق (سلايد كاتباه SingleScrollView ‡).')}`, 16),

        page(html`<${Ex}>${mq('q-dist', /specify the distance between widgets/)}<${Gap} h=${4} />${mq('q-lay', /^Which of the following widgets are used for layout/)}</${Ex}>`, 16),

        page(html`<${H3}>${t('Inside or outside?', 'من جوه ولا من بره؟')}</${H3}><${Fig} name="mo-10-box" />`, 16),
        page(html`
          <${H2}>${t('Widgets you can see', 'الـ widgets اللي بتشوفها')}</${H2}>
          ${S('<b>Visible widgets on the slide:</b> Text, Image, Button, Icon, Slider.', '<b>الـ visible widgets في السلايد:</b> Text و Image و Button و Icon و Slider.')}
          ${S('<b>Text</b> has a single style from <b>TextStyle</b>: fontSize, fontWeight, color, fontStyle, letterSpacing, fontFamily. Also textAlign, maxLines, overflow.', 'الـ <b>Text</b> شكله من <b>TextStyle</b>: fontSize و fontWeight و color و fontStyle و letterSpacing و fontFamily. وليه كمان textAlign و maxLines و overflow.')}
          <${Code} lines=${["Text('Hello Flutter',", '  style: TextStyle(fontSize: 24,', '      color: Colors.blue)),', "Image.asset('assets/logo.png'),", 'Icon(Icons.audiotrack,', '  color: Colors.green, size: 30.0),']} />
          ${S('<b>Image</b> comes from a URL, assets, a file or memory: NetworkImage, AssetImage, FileImage, MemoryImage. Short: <code>Image.network(url)</code>, <code>Image.asset(path)</code>. <b>errorBuilder</b> shows something else if loading fails.', 'الـ <b>Image</b> من الإنترنت أو الـ assets أو ملف أو الـ memory: NetworkImage و AssetImage و FileImage و MemoryImage. والمختصر <code>Image.network(url)</code> و <code>Image.asset(path)</code>. و <b>errorBuilder</b> بيعرض بديل لو التحميل فشل.')}
          ${S('<b>Add an image:</b> (1) make an assets directory, (2) put the image in it, (3) write it in pubspec.yaml.', '<b>إضافة صورة:</b> (1) اعمل فولدر assets، (2) حط الصورة فيه، (3) اكتبها في pubspec.yaml.')}`, 17),

        page(html`
          <${H3}>${t('Buttons changed their names', 'الزراير غيرت أساميها')}</${H3}>
          <${TB} cols="1fr 1fr" ltr=${true} rows=${[['Older slides and exam', 'Now (Lab 5)'], ['RaisedButton', '<b>ElevatedButton</b> ‡'], ['FlatButton', '<b>TextButton</b> ‡'], [' ', 'OutlinedButton, IconButton']]} />
          ${S('<b>onPressed</b> runs on a press. If it is null the button is <b>disabled</b> ‡. Buttons are for user interaction and form submission; the Lab 5 slide says "displaying icons" by mistake ‡.', 'الـ <b>onPressed</b> بتشتغل لما تدوس. ولو null الزرار <b>مقفول</b> ‡. الزراير للتفاعل وإرسال الـ forms، وسلايد Lab 5 كاتبة لعرض الأيقونات بالغلط ‡.')}
          <${Ex}>${mq('q-btn', /^Which widget is used to create a button/)}</${Ex}>`, 17),

        page(html`<${Ex}>${mq('q-img', /^Which widget is used to display an image/)}</${Ex}>
          ${S('<b>CircleAvatar:</b> an image or initials in a circle: radius, backgroundColor, foregroundColor, backgroundImage. radius 100 gives a circle <b>200</b> wide.', 'الـ <b>CircleAvatar</b> صورة أو حروف جوه دايرة: radius و backgroundColor و foregroundColor و backgroundImage. و radius بـ 100 يعني عرض <b>200</b>.')}`, 17),

        page(html`
          <${H2}>${t('Widgets that listen', 'الـ widgets اللي بتسمع')}</${H2}>
          <${UL} items=${A ? ['الـ <b>TextField</b> بياخد نص. وفي <b>InputDecoration</b>: الـ labelText (العنوان)، والـ hintText (تلميح)، والـ <code>border: OutlineInputBorder( )</code>. و <code>obscureText: true</code> بيخفي الـ password.', 'الـ <b>TextFormField</b> بيزود <b>validator</b>: ترجع رسالة لو غلط، و<b>null لو صح</b>. بتشتغل لما <code>validate( )</code> بتاعة الـ Form تتنادى ‡.', 'الـ <b>TextEditingController</b> ماسك النص: <code>int.parse(c.text)</code> بتحوله لرقم (تطبيق Add Two Numbers).', 'الـ <b>Slider</b> بيختار قيمة بين min و max.'] : ['<b>TextField</b> takes text. In its <b>InputDecoration</b>: labelText (the title), hintText (a hint), <code>border: OutlineInputBorder( )</code>. <code>obscureText: true</code> hides a password.', '<b>TextFormField</b> adds a <b>validator</b>: return a message if wrong, <b>null if right</b>. It runs when <code>validate( )</code> of the Form is called ‡.', '<b>TextEditingController</b> listens and holds the text: <code>int.parse(c.text)</code> makes it a number (Add Two Numbers app).', '<b>Slider</b> selects a value between min and max.']} />
          <${H3}>${t('Another page, and back', 'صفحة تانية، وارجع')}</${H3}>
          <${Code} lines=${['Navigator.push(context,', '  MaterialPageRoute(', '    builder: (context) =>', '        FirstScreen()));', 'Navigator.pop(context);  // back ‡']} />
          ${S('<b>Login page of the older lab:</b> AppBar, logo Image, two TextFields in Padding, Forgot Password text button, Login button.', '<b>صفحة الـ login في الـ lab القديم:</b> AppBar، وصورة اللوجو، واتنين TextField جوه Padding، وزرار نص لـ Forgot Password، وزرار Login.')}`, 18),

        page(html`<${H3}>${t('Assignment 2: the BMI calculator', 'واجب 2: حاسبة الـ BMI')}</${H3}><${Fig} name="mo-10-bmi" />`, 18),

        page(html`
          <${H3}>${t('Behind that screen', 'ورا الشاشة دي')}</${H3}>
          ${S('A <b>stateful</b> widget (height, weight, bmi), Scaffold, SingleChildScrollView, Column, two sliders and a button. <b>BMI = weight in kg / (height in m)²</b>. For 170 cm and 50 kg: 50 / 2.89 = <b>17.3</b> ‡.', 'محتاجة <b>stateful</b> فيه height و weight و bmi، و Scaffold و SingleChildScrollView و Column، واتنين sliders وزرار. القانون <b>الوزن على مربع الطول بالمتر</b>. ومع 170 سم و 50 كيلو الناتج <b><bdi dir="ltr">17.3</bdi></b> ‡.')}
          <${Code} lines=${['double height = 170, weight = 50,', '    bmi = 0;', 'Slider(', '  value: height,', '  min: 100, max: 220,', '  onChanged: (v) {', '    setState(() { height = v; });', '  },', '),', 'ElevatedButton(', '  onPressed: () {', '    setState(() {', '      final m = height / 100;', '      bmi = weight / (m * m);', '    });', '  },', "  child: Text('Calculate'),", '),']} />
          <${Hand} red=${true}>${t('meters, not centimeters!', 'بالمتر، مش بالسنتي!')}</${Hand}>`, 18),
        page(html`
          <${H2}>${t('Lab 7: ready-made lists', 'الـ Lab 7: قوايم جاهزة')}</${H2}>
          ${S('<b>Material Design:</b> a design system by Google that gives consistency across platforms.', 'الـ <b>Material Design</b> نظام تصميم من Google بيخلي الشكل ثابت على كل المنصات.')}
          <${Match} id="lab7" left=${['Card', 'ListTile', 'ListView', 'GridView', 'ThemeData']} right=${A ? ['قايمة بتعمل scroll، عنصر ورا التاني', 'بيظبط شكل الـ app كله من مكان واحد', 'مساحة صغيرة عن موضوع واحد، بحواف مدورة وظل', 'شبكة بتعمل scroll', 'صف جاهز: leading و title و subtitle و trailing'] : ['A scrollable list, one after the other', 'Styles the whole app from one place', 'A compact surface about one subject, rounded corners and shadow', 'A scrollable grid', 'One row: leading, title, subtitle, trailing']} answer=${[2, 4, 0, 3, 1]} />
          ${S('<b>ListTile:</b> leading is the start, trailing the end, and <b>onTap</b>. <code>GridView.count(crossAxisCount: 2)</code>: <b>2 items in each row</b>. The shadow of a Card is its <b>elevation</b>.', 'في الـ <b>ListTile</b> الـ leading أول الصف والـ trailing آخره، ومعاهم <b>onTap</b>. و <code>GridView.count(crossAxisCount: 2)</code> يعني <b>عنصرين في كل صف</b>. وظل الـ Card اسمه <b>elevation</b>.')}`, 19),

        page(html`
          <${H3}>${t('The product app', 'تطبيق المنتجات')}</${H3}>
          <${Code} lines=${['ListView.builder(', '  itemCount: products.length,', '  itemBuilder: (context, index) {', '    final p = products[index];', '    return Card(', '      color: index.isEven', '          ? Colors.blue', '          : Colors.green,', '      child: ListTile(', '        title: Text(p.name),', '        subtitle: Text(', "  '\\$${p.price.toStringAsFixed(2)}'),", '      ),', '    );', '  },', ')']} />
          ${S('<b>ListView.builder</b> makes only the items that are needed. index.isEven gives blue and green cards in turn. The first dollar is printed, the second starts the value: <b>$999.99</b>.', 'الـ <b>ListView.builder</b> بيبني العناصر اللي محتاجها بس. و index.isEven بتبدل أزرق وأخضر. والدولار الأولاني بيتطبع والتاني بيجيب القيمة: <b><bdi dir="ltr">$999.99</bdi></b>.')}
          ${S('<b>ThemeData</b> goes in MaterialApp: colors, typography, shapes, light and dark. <code>primarySwatch: Colors.blue</code> sets the main color; <b>cardTheme</b> changes all the cards (new versions write CardThemeData, not CardTheme ‡).', 'الـ <b>ThemeData</b> بيتحط في MaterialApp: ألوان وخطوط وأشكال و light و dark. و <code>primarySwatch: Colors.blue</code> اللون الأساسي، و <b>cardTheme</b> بيغير كل الـ cards (الجديد CardThemeData بدل CardTheme ‡).')}`, 19),

        page(html`
          <${H2}>${t('JSON: how apps talk', 'الـ JSON: لغة الكلام بين الـ apps')}</${H2}>
          ${S('<b>JSON</b> (JavaScript Object Notation): a lightweight data format, the standard for sending data between a server and an application.', 'الـ <b>JSON</b> (اختصار JavaScript Object Notation) شكل خفيف للداتا بين الـ server والـ app.')}
          <${TB} cols="60px 1.25fr 1.1fr" ltr=${true} rows=${[['Form', 'It is', 'Example'], ['array', 'a list of values', '<code>["a", "m", "y"]</code>'], ['object', 'properties and values (a hash)', '<code>{"name": "value"}</code>']]} />
          <${Prog} p="json" /><${Out} p="json" />
          ${S('<b>jsonEncode:</b> map to text. <b>jsonDecode:</b> text to map.', 'الـ <b>jsonEncode</b> من map لنص، والـ <b>jsonDecode</b> من نص لـ map.')}`, 20),

        page(html`
          <${Box} kind="pencil">${S('Valid JSON (V) or not (N)?', 'ده JSON سليم (V) ولا لأ (N)؟')}
            <${Sort} id="json" bins=${[['V', t('valid', 'سليم')], ['N', t('not valid', 'مش سليم')]]} items=${[['<code>{ name: "John" }</code>', 1], ['<code>{ }</code>', 0], ['<code>null</code>', 0], ['<code>[32, 0xFFF]</code>', 1], ['<code>["one", "two", ]</code>', 1], ['<code>{"names": ["John"]}</code>', 0], ["<code>['one']</code>", 1], ['<code>undefined</code>', 1]]} /></${Box}>
          <${Hand}>${t('the rules are on the next page', 'القواعد في الصفحة الجاية')}</${Hand}>`, 20),

        page(html`
          <${H3}>${t('The rules', 'القواعد')}</${H3}>
          <${UL} items=${A ? ['الـ object والـ array الفاضيين تمام، و <code>null</code> لوحدها سليمة.', 'الأسماء بين <b>double quotes</b>.', 'القيم: String و Number و Boolean و Object و Array و null. <b>مفيش</b> functions ولا تواريخ ولا undefined.', 'الأرقام <b>decimal بس</b>، و<b>مفيش فاصلة في الآخر</b>.', 'في JavaScript الاتنين اسمهم stringify و parse.'] : ['Empty objects and arrays are fine; <code>null</code> alone is valid.', 'Property names in <b>double quotes</b>.', 'Values: String, Number, Boolean, Object, Array or null. <b>No</b> functions, dates or undefined.', 'Numbers are <b>decimal</b> only, and <b>no trailing comma</b>.', 'In JavaScript the two functions are JSON.stringify and JSON.parse.']} />
          <${H3}>${t('REST API in six steps', 'الـ REST API في ست خطوات')}</${H3}>
          ${S('The app sends a <b>GET, POST, PUT or DELETE</b> request and gets JSON, HTML or XML back.', 'الـ app بيبعت طلب <b>GET أو POST أو PUT أو DELETE</b>، وبيرجعله JSON أو HTML أو XML.')}
          <${OL} items=${A ? ['هات الـ <b>URL</b> والـ endpoints', 'ضيف <b>packages</b> زي http أو dio', 'اعمل <b>constants file</b> للـ URLs', 'اعمل <b>model class</b> تفك الـ JSON', 'اعمل ملف فيه الـ <b>methods</b> اللي بتجيب وتفك', '<b>استخدم الداتا</b> في الـ app'] : ['Get the <b>URL</b> and endpoints', 'Add <b>packages</b> such as http or dio', 'A <b>constants file</b> for the URLs', 'A <b>model class</b> to parse the JSON', 'A file with the <b>methods</b> that fetch and parse', '<b>Use the data</b> in the app']} />`, 20),

        page(html`
          <${H2}>${t('Small points, still points', 'نقط صغيرة، بس عليها درجات')}</${H2}>
          <${Dumb} qa=${A ? [['أي Flutter app بيتكون من إيه (كتاب 5.2)؟', 'أربع حاجات: widgets، و gestures، وفكرة الـ state، و layers.'], ['مين بيحس باللمس؟', 'الـ tapping والـ dragging والـ swiping كلهم <b>gestures</b>، وبيستقبلهم widget مش باين اسمه <b>GestureDetector</b>.'], ['ليه عملوا Dart أصلًا؟', 'البرامج الكبيرة صعبة بالـ JavaScript: ناقصها طرق تنظيم الكود، والأدوات، والـ editors، والـ code analyzers. والهدف نكتب client apps معقدة وجودتها عالية للويب الحديث.'], ['صفات تانية للـ Dart؟', 'كله object حتى int، و optional static typing، و lexical scoping و closures، وأب واحد مع mixins، و functions بره أي class أو جوه function تانية.']] : [['What does a Flutter app consist of (book 5.2)?', 'Mainly four: widgets, gestures, the concept of state, layers.'], ['Who feels my finger?', 'Tapping, dragging and swiping are <b>gestures</b>. An invisible widget handles them: the <b>GestureDetector</b>.'], ['Why was Dart made?', 'Large applications are hard to write in JavaScript: it lacks structuring mechanisms, tools, editors and code analyzers. The goal: help developers write complex, high fidelity client apps for the modern web.'], ['More features?', 'Purely object-oriented (even int), optional static typing, lexical scoping and closures, single inheritance with mixins, top-level functions and functions inside functions.']]} />`, 21),

        page(html`
          <${Box} kind="pencil">${S('Structural (S), functional (F) or styling (Y)? The three jobs of Lab 4.', 'التقسيم بتاع Lab 4: structural (S) ولا functional (F) ولا styling (Y)؟')}
            <${Sort} id="jobs" bins=${[['S', t('structural', 'بيرتب الشاشة')], ['F', t('functional', 'بيستقبل المستخدم')], ['Y', t('styling', 'للشكل')]]} items=${[['Column', 0], ['GestureDetector', 1], ['Padding', 2], ['Container', 0], ['Button', 1], ['TextStyle', 2]]} /></${Box}>
          <${H3}>${t('Back to basics (Dart 1 slides)', 'نقط صغيرة من السلايدز القديمة')}</${H3}>
          ${S('<b>Comments:</b> <code>//</code> for one line, <code>/* ... */</code> for many. An <b>identifier</b> starts with a letter or <code>_</code>, then letters, <code>_</code> and digits.', '<b>الـ comments:</b> <code>//</code> لسطر واحد و <code>/* ... */</code> لكذا سطر. والـ <b>identifier</b> بيبدأ بحرف أو <code>_</code>، وبعدها حروف و <code>_</code> وأرقام.')}`, 21),

        page(html`
          <${H2}>${t('Fix the old code', 'صلّح الكود القديم')}</${H2}>
          <${Errors} id="er-old" lines=${[['void main() {'], ['  var a = 10;'], ['  a = "John";', '  a = 20;', 'The first value fixed the type: int.', 'أول قيمة ثبتت النوع على int.'], ['  string s = "Hi";', '  String s = "Hi";', 'The type is <b>String</b>, with a capital letter.', 'النوع اسمه <b>String</b> بحرف كبير.'], ['  final int b = 1;'], ['  b = 2;', '  print(b);', 'final is assigned <b>once</b>.', 'الـ final بياخد قيمة <b>مرة واحدة</b>.'], ['  String t;', '  String? t;', 'Never given a value, so it must allow null: add <b>?</b>', 'محدش إداله قيمة، فلازم يسمح بالـ null: حط <b>?</b>'], ['  print(t);'], ['  print("$a $s");'], ['}']]} />
          <${Hand}>${t('four lines are wrong', 'فيه أربع سطور غلط')}</${Hand}>
          ${S('<code>String firstName;</code> alone in a class is an error today: it needs <code>late</code>, <code>?</code> or the constructor ‡.', 'لو كتبت <code>String firstName;</code> لوحدها يبقى error دلوقتي: محتاجة <code>late</code> أو <code>?</code> أو الـ constructor ‡.')}`, t('Exam corner', 'ركن الامتحان')),

        page(html`
          <${Bullets} items=${A ? ['الـ Flutter: framework مفتوح المصدر من Google، كود واحد لكذا منصة.', 'المميزات 4 والعيوب 3، والـ modes اتنين: production و checked.', 'الـ var بيثبت على أول قيمة، و ? بتسمح بالـ null، والـ final مرة واحدة.', 'الـ <bdi dir="ltr">[ ]</bdi> اختياري بالترتيب، والـ <bdi dir="ltr">{ }</bdi> بالاسم.', 'الشجرة: MaterialApp ثم Scaffold ثم Center ثم Text.', 'الـ main بتنادي runApp، والـ build بترجع الـ widgets.', 'الـ stateful مع setState هو اللي بيعمل refresh.', 'الـ Expanded بيقسم الفاضي، والـ SizedBox مسافة، والـ padding جوه، والـ margin بره.'] : ['Flutter: open source framework by Google, single codebase, many platforms.', '4 advantages, 3 disadvantages; 2 modes: production and checked.', 'var keeps the type of its first value; ? allows null; final is set once.', '[ ] optional positional, { } named.', 'The tree: MaterialApp, Scaffold, Center, Text.', 'main calls runApp; build returns the widgets.', 'Stateful with setState refreshes the screen.', 'Expanded shares the free space, SizedBox is a gap, padding inside, margin outside.']} />
          <${Hand}>${t('and the code questions: isEven, Laptop, Center + button, Row', 'وأسئلة الكود: isEven و Laptop والـ Center مع الزرار والـ Row')}</${Hand}>`, t('Exam corner', 'ركن الامتحان')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('One codebase, all in your head', 'كود واحد، وكله في دماغك')}</${H1}>
            <${P}>${t('Now open a real project: flutter create, flutter run, and break something with hot reload.', 'دلوقتي افتح مشروع بجد: flutter create وبعدها flutter run، وجرب وغيّر بالـ hot reload.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [10], t: Date.now() } }}>${t('Take the Lecture 10 quiz', 'حل كويز المحاضرة 10')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 10, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 10, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`, 21)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
