// Head First chapter for Computer Programming Lecture 8 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Why functions, the library headers, cmath, the three parts (prototype, call, definition), signature, the lecture's nine programs, the lab, Sheets 10 and 11, recursion, find the error, prime.
// Every fact comes from the lecture's notes; what is ours says "ours". Every program was compiled with g++ -Wall and run.
(function () {
  const H = window.HF; H.chapters.cp = H.chapters.cp || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';
  const TT = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  if (!document.getElementById('hf-css-cp8')) {
    const s = document.createElement('style'); s.id = 'hf-css-cp8';
    s.textContent = `
.hfb .hf-cp8-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; font-variant-ligatures:none; }
.hfb .hf-cp8-tb > span{ padding:4px 6px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; overflow-wrap:anywhere; }
.hfb .hf-cp8-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-cp8-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-cp8-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-cp8-tb.mono > span:not(.h){ font-family:var(--mono); font-size:13px; }
.hfb .hf-cp8-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-cp8-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; }
.hfb .hf-cp8-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); }
.hfb .hf-cp8-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); overflow-wrap:anywhere; } .hf-ar .hf-cp8-two p{ line-height:1.52; }
.hfb .hf-cp8-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; }
.hfb .hf-cp8-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-cp8-ol li > i{ position:absolute; left:0; top:0; width:20px; height:20px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/20px var(--body); text-align:center; }
.hf-ar .hf-cp8-ol li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-cp8-ol li > i{ left:auto; right:0; top:1px; }
.hfb .hf-cp8-ol code, .hfb .hf-cp8-tb code, .hfb .hf-cp8-two code{ font-family:var(--mono); font-size:.92em; font-variant-ligatures:none; }
.hfb .hf-cp8-out{ border:1.5px solid var(--hf-line); border-radius:6px; padding:5px 10px 6px; direction:ltr; text-align:left; font:600 13.5px/1.4 var(--mono); color:var(--ink); background:var(--paper); white-space:pre-wrap; overflow-wrap:anywhere; font-variant-ligatures:none; }
.hfb .hf-cp8-out small{ display:block; font:700 12px/1.3 var(--body); color:var(--graphite); }
.hfb .hf-cp8-q pre{ margin:4px 0; white-space:pre-wrap; overflow-wrap:anywhere; font:500 12.5px/1.35 var(--mono); font-variant-ligatures:none; }
.hfb .hf-cp8-bug{ border:2px solid var(--hf-line); border-radius:8px; padding:7px; display:grid; gap:2px; background:var(--paper); }
.hfb .hf-cp8-bug button.l{ display:block; width:100%; direction:ltr; text-align:left; font:500 13.5px/1.3 var(--mono); font-variant-ligatures:none; white-space:pre; min-height:25px; padding:2px 5px; border:1px solid transparent; border-radius:5px; background:var(--hf-grey); color:var(--ink); cursor:pointer; overflow:hidden; }
.hfb .hf-cp8-bug button.l.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 16%, var(--paper)); } .hfb .hf-cp8-bug button.l.no{ border-color:var(--hf-red); }
.hfb .hf-cp8-bug p{ margin:4px 0; font-size:13.5px; line-height:1.35; min-height:38px; color:var(--ink); } .hf-ar .hf-cp8-bug p{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
`;
    document.head.appendChild(s);
  }

  // every program of the book (compiled with g++ -Wall and run; the outputs on the pages are the real ones). TOP = the two lines that open every program
  const TOP = ['#include <iostream>', 'using namespace std;'];
  const PG = {
    square1: ['#include <iostream>', 'using namespace std;', ['int square(int);', '1 prototype'], 'int main() {', ['  cout << square(6);', '2 call'], '  return 0;', '}', ['int square(int y) {', '3 definition'], '  return y * y;', '}'],
    powr: ['int num1 = 2, num2 = 3;', 'int result = pow(num1, num2);', 'cout << result;'],
    savings: ['int main() {', '  double ib, p, B;', '  int n;', '  cout << "Balance: ";', '  cin >> ib;', '  cout << "Rate (percent): ";', '  cin >> p;', '  cout << "Years: ";', '  cin >> n;', '  B = ib * pow(1 + p/100.0, n);', '  cout << "Balance after " << n', '       << " years = " << B;', '  return 0;', '}'],
    test: ['int test(int x) {', '  if (x > 5)', '    return 1;', '  return 2;', '  cout << "done";', '}'],
    change: ['void change() {', '  int x = 10;', '  x++;', '}', 'int main() {', '  int x = 3;', '  change();', '  cout << x;', '}'],
    maxMain: ['int maximum(int, int, int);', 'int main() {', '  int grade1, grade2, grade3;', '  int maximumGrade;', '  cin >> grade1 >> grade2', '      >> grade3;', '  maximumGrade = maximum(', '      grade1, grade2, grade3);', '  cout << "Maximum = "', '       << maximumGrade << endl;', '  return 0;', '}'],
    maxDef: ['int maximum(int x, int y,', '            int z) {', '  int maximumValue = x;', '  if (y > maximumValue)', '    maximumValue = y;', '  if (z > maximumValue)', '    maximumValue = z;', '  return maximumValue;', '}'],
    root: ['#include <iostream>', '#include <cmath>', 'using namespace std;', 'int main() {', '  double number, squareRoot;', '  cout << "Enter a number: ";', '  cin >> number;', '  squareRoot = sqrt(number);', '  cout << "Square root of "', '       << number << " = "', '       << squareRoot;', '  return 0;', '}'],
    max2Main: ['int max(int num1, int num2);', 'int main() {', '  int a = 100, b = 200, ret;', '  ret = max(a, b);', '  cout << "Max value is : "', '       << ret << endl;', '  return 0;', '}'],
    max2Def: ['int max(int num1, int num2) {', '  int result;', '  if (num1 > num2)', '    result = num1;', '  else', '    result = num2;', '  return result;', '}'],
    room: ['float findArea(float, float);', 'int main() {', '  float roomL, roomW, roomArea;', '  cout << "Room width : ";', '  cin >> roomW;', '  cout << "Room length : ";', '  cin >> roomL;', '  roomArea =', '    findArea(roomW, roomL);', '  cout << "the area is: "', '       << roomArea;', '  return 0;', '}', 'float findArea(float W,', '               float L) {', '  return L * W;', '}'],
    prodMain: ['  float a, b;', '  cin >> a >> b;', '  cout << "the product is "', '       << Product(a, b)', '       << endl;', '  if (b != 0)', '    cout << "the division is "', '         << Quotient(a, b);', '  else', '    cout << "You couldn\'t "', '         << "divide by zero.";'],
    prodDef: ['float Product(float a,', '              float b) {', '  return a * b;', '}', 'float Quotient(float a,', '               float b) {', '  return a / b;', '}'],
    fahr: ['float convert(float);', 'int main() {', '  float Temp_Fah, Temp_Cen;', '  cout << "Fahrenheit: ";', '  cin >> Temp_Fah;', '  Temp_Cen = convert(Temp_Fah);', '  cout << "Centigrade: "', '       << Temp_Cen;', '  return 0;', '}', 'float convert(float Fah) {', '  float Cen;', '  Cen = (Fah - 32) * (5.0 / 9);', '  return Cen;', '}'],
    evenOdd: ['void Even_odd(int);', 'int main() {', '  int number;', '  cout << "Enter an integer: ";', '  cin >> number;', '  Even_odd(number);', '  return 0;', '}', 'void Even_odd(int n) {', '  if (n % 2 == 0)', '    cout << "Even" << endl;', '  else', '    cout << "odd" << endl;', '}'],
    posneg: ['void positive_negative(int n) {', '  if (n > 0)', '    cout << "positive";', '  else if (n < 0)', '    cout << "negative";', '  else', '    cout << "zero";', '}'],
    add1: ['int add(int x, int y, int z) {', '  int result = x + y + z;', '  return result;', '}'],
    add3: ['void add(int x, int y, int z) {', '  int result = x + y + z;', '  cout << result;', '}'],
    four: ['int sub(int x, int y) {', '  int result = x - y;', '  return result;', '}', 'int divide(int x, int y) {', '  int result = x / y;', '  return result;', '}'],
    fourMain: ['cout << "The Subtraction = "', '     << sub(z, w) << endl;'],
    sort: ['#include <iostream>', '#include <algorithm>', 'using namespace std;', 'int main() {', '  const int size = 5;', '  int arr[size];', '  for (int i=0; i < size; i++)', '    cin >> arr[i];', '  sort(arr, arr + size);', '  cout << "Sorted Elements: ";', '  for (int i=0; i < size; i++)', '    cout << arr[i] << "  ";', '  return 0;', '}'],
    quad: ['  float a, b, c;', '  cin >> a >> b >> c;', '  float bSquare = pow(b, 2);', '  float sqrtVal = sqrt(bSquare', '                - (4 * a * c));', '  float x1 = (-b + sqrtVal)', '             / (2 * a);', '  float x2 = (-b - sqrtVal)', '             / (2 * a);', '  cout << "x1 = " << x1', '       << " ,x2 = " << x2;'],
    pal: ['  char str1[10], str2[10];', '  cout << "Enter string: ";', '  cin >> str1;', '  int n = strlen(str1);', '  for (int i = 0; i < n; i++)', '    str2[i] = str1[n - 1 - i];', "  str2[n] = '\\0';", '  if (strcmp(str1, str2) == 0)', '    cout << "String is "', '         << "Palindrome";', '  else', '    cout << "String is not "', '         << "Palindrome";'],
    circle: ['double perimeter(float r);', 'double area(float r);', 'int main() {', '  float c;', '  cin >> c;', '  cout << "Perimeter = "', '       << perimeter(c) << endl;', '  cout << "Area = "', '       << area(c) << endl;', '  return 0;', '}', 'double perimeter(float r) {', '  return 2 * 3.14159 * r;', '}', 'double area(float r) {', '  return 3.14159 * r * r;', '}'],
    circleArea: ['double circleArea(double r) {', '  const double PI = 3.14159;', '  return PI * r * r;', '}'],
    circleMain: ['  double radius;', '  cout << "Enter the radius: ";', '  cin >> radius;', '  cout << "Area = "', '       << circleArea(radius);'],
    sheet: ['double k(double x) {', '  return 2 * (x + 1);', '}', 'double h(double x) {', '  return x * x + k(x) - 1;', '}', 'double g(double x) {', '  return 4 * h(x);', '}', 'double f(double x) {', '  return g(x) + sqrt(h(x));', '}'],
    fact: ['int fact(int n) {', '  if (n <= 1)', ['    return 1;', 'stop'], ['  return n * fact(n - 1);', 'itself'], '}'],
    bad: ['1  double average(double,', '1                 double)', '2  int main() {', '3    double a = 5, b = 8;', '4    cout << Average(a, b);', '5    return 0;', '6  }', '7  void average(double x, y) {', '8    double r = x + y / 2;', '9    return r;', '10 }'],
    good: ['double average(double,', '               double);', 'int main() {', '  double a = 5, b = 8;', '  cout << average(a, b);', '  return 0;', '}', 'double average(double x,', '               double y) {', '  double r = (x + y) / 2;', '  return r;', '}'],
    primeMain: ['int main() {', '  int num;', '  cout << "Enter an integer: ";', '  cin >> num;', '  if (isPrime(num) == 1)', '    cout << num << " is prime";', '  else', '    cout << num', '         << " is not prime";', '  return 0;', '}']
  };

  // tap the wrong lines of the practice program (line numbers from 0)
  const BUGS = {
    1: ['line 1: the prototype has no <b>;</b> at the end.', 'السطر 1: الـ prototype ناقصه <b>semicolon</b> في الآخر.'],
    4: ['line 4: <b>Average</b> must be <b>average</b>. C++ is case sensitive.', 'السطر 4: الاسم مكتوب بحرف كبير، ولازم يبقى زي الـ prototype بالحرف.'],
    7: ['line 7 has <b>two</b>: void must be double (it returns r), and y has no type.', 'السطر 7 فيه <b>غلطتين</b>: النوع لازم double مش void لأنها بترجع r، والـ y ملهاش نوع.'],
    8: ['line 8: a <b>logic error</b>. Write (x + y) / 2.', 'السطر 8: ده <b>logic error</b>، القوسين ناقصين حوالين الجمع.'] };
  function BugHunt() {
    const ar = useAr(), [hit, setHit] = H.K.useSlot('bug', []), [last, setLast] = H.K.useSlot('bug:l', null), key = j => j === 0 ? 1 : j, found = Object.keys(BUGS).filter(j => hit.includes(+j)).length;
    return html`<div className="hf-cp8-bug hf-in">${PG.bad.map((l, i) => { const j = key(i); return html`<button key=${i} className=${'l' + (hit.includes(j) ? (BUGS[j] ? ' ok' : ' no') : '')} onClick=${() => { if (!hit.includes(j)) setHit(hit.concat(j)); setLast(j); }}>${l}</button>`; })}
      <p>${last == null ? (ar ? 'اضغط على السطور الغلط. فيه أربع أماكن فيهم خمس أخطاء.' : 'Tap the wrong lines: four places, five errors.') : BUGS[last] ? TT(BUGS[last][ar ? 1 : 0]) : (ar ? 'السطر ده سليم. جرّب غيره.' : 'That line is fine. Try another one.')}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => { setHit([1, 4, 7, 8]); setLast(8); }}>${ar ? 'ورّيني كلهم' : 'Show all'}</button><button className="hf-btn" onClick=${() => { setHit([]); setLast(null); }}>${ar ? 'امسح' : 'Clear'}</button><span className="hf-score"><bdi dir="ltr">${found} / 4</bdi></span></div></div>`;
  }

  H.chapters.cp[8] = {
    title: 'Functions: Library and User-Defined', kicker: 'Chapter 8', run: 'functions',
    ar: { title: 'الـ functions: الجاهزة واللي بتكتبها', kicker: 'الفصل 8', run: 'الـ functions' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Code, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 8), arQ = ((window.AR && window.AR.cp && window.AR.cp.lectures && window.AR.cp.lectures[8]) || {}).quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without)
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<div className="hf-cp8-q"><${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} /></div>`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false), PQ = t('Practice questions', 'أسئلة تدريب');
      // part menu: names of the notes sections
      const SEC = A ? ["ليه بنستخدم الـ functions، وأنواعها", "الـ headers الجاهزة", "دوال الحساب الجاهزة", "أجزاء الـ function التلاتة، والتنفيذ بيتحرك إزاي", "الـ prototype، وامتى لازم تكتبه", "الـ definition وأجزاؤه الأربعة", "الـ signature، ومثال أكبر رقم من تلاتة", "برامج المحاضرة من 1 لـ 3", "برامج المحاضرة من 4 لـ 6، وأخطاء الـ slides فيها", "برامج المحاضرة من 7 لـ 9: دوال void", "الـ lab: جمع 3 أرقام، والعمليات الأربعة، والزوجي والفردي", "الـ lab: الترتيب، ومعادلة الدرجة التانية، والـ palindrome", "الـ sheet 10 و 11: تتبع الاستدعاءات، والـ recursion", "اكتشف الغلط، وإزاي تكتب function في الامتحان"]
        : ["Why functions, and the two types", "Standard Library headers", "Math library functions", "The three parts of a function and how control moves", "Function prototype, and when it is needed", "Function definition: its four parts", "Function signature, and the maximum of three numbers", "Lecture programs 1 to 3: sqrt, square, max", "Lecture programs 4 to 6: room area, product and quotient, Fahrenheit", "Lecture programs 7 to 9: void functions", "Lab: add three numbers, four operations, even or odd", "Lab: sort, quadratic equation, palindrome", "Sheets 10 and 11: call traces, and recursion", "Find the error, and writing a function in the exam"];
      let secWas = -1;
      const page = (el, sec) => { const go = typeof sec === 'number' && sec !== secWas && (sec > 0 || secWas < 0); if (go) secWas = sec; return { el, sec: typeof sec === 'number' ? (go ? SEC[sec] : undefined) : sec }; };
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const OL = ({ items, from = 1 }) => html`<ol className="hf-cp8-ol hf-in">${items.map((x, i) => html`<li key=${i}><i>${i + from}</i>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows, mono }) => html`<div className=${'hf-cp8-tb hf-in' + (mono ? ' mono' : '')} dir=${mono ? 'ltr' : null} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-cp8-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      const Out = ({ h, x }) => html`<div className="hf-cp8-out hf-in"><small>${h || 'Output'}</small>${x}</div>`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Your program prints a line of stars in five places. Now the boss wants dashes. How many places do you change?', 'برنامجك بيطبع سطر نجوم في خمس أماكن. المدير عايزها شرط بدل النجوم. هتعدّل في كام مكان؟')}</${Box}>
          ${S('With a <b>function</b> the answer is one. This chapter is about using the ready ones and writing your own.', 'مع الـ <b>function</b> الإجابة: مكان واحد. الفصل ده عن استخدام الدوال الجاهزة وكتابة دوال من عندك.')}
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('This mark means: true, but not written on the slides, or the slide has a mistake.', 'العلامة دي معناها: معلومة صح بس مش مكتوبة في السلايدز، أو السلايد فيه غلطة.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Every output in this book is from a real run.', 'كل output هنا طالع من تشغيل حقيقي.')}</${Hand}>`, 0),

        page(html`
          <div className="hf-open"><div className="hf-chap"><span className="n">8</span><span className="t">${t('library functions, your functions', 'دوال جاهزة ودوال من عندك')}</span></div></div>
          <${H1}>${t('Write it once, call it forever', 'اكتبها مرة، ونادي عليها على طول')}</${H1}>
          <${Talk} who="dev">${t('My main() is 200 lines and I am lost in it.', 'الـ main بتاعتي 200 سطر وأنا تايه فيها.')}</${Talk}>
          <${Talk} who="compiler" flip=${true}>${t('Cut it into small jobs. Give each job a name. Then just call the names.', 'قسّمها لمهام صغيرة، وادّي كل مهمة اسم، وبعدها نادي بالأسماء بس.')}</${Talk}>
          <${Box} kind="exam" title=${t('Why this chapter pays', 'الفصل ده بيجيب درجات')}>${S('Every final since 2020/21 has questions from it, and some ask for a full program: <b>Even_odd</b> (twice), <b>circleArea</b>, <b>prime</b>, <b>savings</b>.', 'بييجي منه أسئلة في الـ finals من <bdi dir="ltr">2020/21</bdi>، وكمان برامج كاملة:<span class="ltr">Even_odd, circleArea, prime, savings</span>')}</${Box}>`, 0),

        page(html`
          <${H2}>${t('What is a function?', 'يعني إيه function؟')}</${H2}>
          <${Def}>${X('A large program is divided into many <b>subprograms</b>. A subprogram is called a <b>function</b>: a group of statements that together perform <b>one single task</b>.', 'البرنامج الكبير بيتقسم لـ <b>subprograms</b>، وكل واحد اسمه <b>function</b>: مجموعة أوامر بتعمل مع بعض <b>مهمة واحدة</b>.')}</${Def}>
          ${S('Any program has <b>at least one function</b>: <code>main()</code>. There are two types:', 'أي برنامج فيه <b>على الأقل function واحدة</b>، وهي <code>main()</code>. والأنواع اتنين:')}
          <${Two} a=${['Predefined', t('"Prepackaged" in the <b>C++ Standard Library</b>. You only call them.', 'جاهزة في الـ <b>Standard Library</b>. إنت بتناديها بس.')]} b=${['User defined', t('New functions you write (also: <b>programmer-defined</b>).', 'دوال جديدة إنت اللي بتكتبها، واسمها كمان <b>programmer-defined</b>.')]} />
          ${S('A program combines both. The library has functions for <b>mathematical</b> calculations, <b>string</b> and <b>character</b> manipulations, <b>input/output</b>, <b>error checking</b> and more.', 'والبرنامج بيجمع بين الاتنين. الـ library فيها دوال للحسابات، والـ strings، والحروف، والـ <bdi dir="ltr">input/output</bdi>، واكتشاف الأخطاء، وغيرهم.')}`, 0),

        page(html`<${Fig} name="cp-fn-machine" head=${t('Input, one task, output', 'حاجة تدخل، مهمة واحدة، حاجة تطلع')} />`, 0),

        page(html`
          <${H2}>${t('Why bother?', 'وليه نتعب نفسنا؟')}</${H2}>
          <${UL} items=${A ? ['بتقسم البرنامج (<b>modularize</b>) لوحدات كل واحدة قايمة بنفسها.', 'بتسهّل الـ <b>debug</b> والـ <b>maintain</b>.', 'عشان الـ <b>reusability</b>: كل دالة مهمة واحدة واضحة، واسمها يقول بتعمل إيه.', 'الأوامر بتتكتب <b>مرة واحدة</b>، وتتنادى من كذا مكان، و<b>مخفية</b> عن باقي الدوال.'] : ['They <b>modularize</b> the program into self-contained units.', 'The program is <b>easier to debug and maintain</b>.', '<b>Software reusability</b>: one well-defined task each, and a name that expresses it.', 'The statements are <b>written only once</b>, <b>reused</b> from several places and <b>hidden</b> from other functions.']} />
          <${Box} kind="exam">${mq('x-used', /^A function is used to/)}</${Box}>`, 0),

        page(html`
          <${H2}>${t('Five headers', 'خمس headers')}</${H2}>
          <${TB} cols="92px 1fr" rows=${A ? [['الـ header', 'فيه إيه'], ['iostream', 'الـ standard input والـ output:<span class="ltr">cin, cout</span>'], ['iomanip', 'الـ stream manipulators، <b>تنسيق</b> بس:<span class="ltr">setfill, setw, setprecision</span>'], ['cmath', 'دوال الحساب:<span class="ltr">sqrt, pow, cos, log10, abs</span>'], ['cstdlib', 'تحويل الأرقام لنص والعكس، والـ memory allocation، والأرقام العشوائية'], ['ctime', 'التعامل مع الوقت والتاريخ']] : [['Header', 'Function prototypes for'], ['iostream', 'standard input and output: cin, cout'], ['iomanip', 'stream manipulators that <b>format</b> data: setfill, setw, setprecision'], ['cmath', 'math library functions: sqrt, pow, cos, log10, abs'], ['cstdlib', 'numbers to text and text to numbers, memory allocation, random numbers (rand ‡), other utilities'], ['ctime', 'manipulating the time and date (time ‡)']]} />
          ${S('The header holds the <b>prototypes</b>. When you <code>#include</code> it, its functions are available, in any program.', 'الـ header فيه الـ <b>prototypes</b>. أول ما تعمل <code>#include</code> تقدر تستخدم دواله، في أي برنامج.')}
          ${S('The lab writes <code>&lt;math.h&gt;</code>: the older C name of the same header. Write <code>&lt;cmath&gt;</code> ‡.', 'الـ lab كاتب <code>&lt;math.h&gt;</code>، وده الاسم القديم من لغة C لنفس الـ header. اكتب <code>&lt;cmath&gt;</code> ‡.')}`, 1),

        page(html`
          <${H2}>${t('Which header?', 'أنهي header؟')}</${H2}>
          <${Box} kind="pencil">${S('<b>io</b> = iostream, <b>im</b> = iomanip, <b>cm</b> = cmath', 'الاختصارات:<span class="ltr">io = iostream, im = iomanip, cm = cmath</span>')}
            <${Sort} id="hd" bins=${[['io', 'iostream'], ['im', 'iomanip'], ['cm', 'cmath']]} items=${[['cos(x)', 2], ['cin', 0], ['setw', 1], ['log10(x)', 2], ['cout', 0], ['setprecision', 1], ['abs(x)', 2], ['sqrt(x)', 2]].slice(1).map(([x, b]) => ['<bdi dir="ltr">' + x + '</bdi>', b])} /></${Box}>
          <${Hand} red=${true}>${t('iomanip never calculates. It only formats.', 'الـ iomanip عمره ما بيحسب، بينسّق بس')}</${Hand}>`, 1),

        page(html`<${Box} kind="exam">${mq('x-cos', /^To use cos/)}<${Gap} h=${10} />${mq('x-log', /^To use log/)}</${Box}>
          <${Hand} arrow="up">${t('nearly every year, same trap', 'نفس الفخ كل سنة تقريبًا')}</${Hand}>`, 1),

        page(html`<${Box} kind="exam">${mq('x-sin', /^To use sin/)}<${Gap} h=${10} />${mq('x-iom', /^&lt;iomanip/)}</${Box}>`, 1),

        page(html`
          <${H2}>${t('Calling a math function', 'إزاي تنادي دالة حساب')}</${H2}>
          ${S('The functions of <code>&lt;cmath&gt;</code> are <b>global functions</b>: they belong to no particular program. Write the <b>name</b>, then <b>parentheses</b> with the <b>arguments</b>.', 'دوال <code>&lt;cmath&gt;</code> اسمها <b>global functions</b>: مش تبع برنامج معين. اكتب <b>الاسم</b>، وبعده <b>أقواس</b> فيها الـ <b>arguments</b>.')}
          <${TB} cols="98px 1fr" rows=${A ? [['الـ argument', 'مثال'], ['رقم ثابت', '<code>sqrt(4)</code>'], ['متغير', '<code>sqrt(x)</code>'], ['تعبير كامل', '<code>sqrt(sqrt(x))</code><br><code>sqrt(3 - 6 * x)</code>']] : [['Argument', 'Example'], ['Constant', '<code>sqrt(4)</code>'], ['Variable', '<code>sqrt(x)</code>'], ['Complex expression', '<code>sqrt(sqrt(x))</code><br><code>sqrt(3 - 6 * x)</code>']]} />
          <${Box} kind="watch">${S('The slide writes <code>3 - 6x</code>. C++ needs the <b>*</b>: <code>3 - 6 * x</code> ‡.', 'السلايد كاتب <code>3 - 6x</code>. لازم علامة الضرب: <code>3 - 6 * x</code> ‡.')}</${Box}>
          ${S('Lecture example: <code>sqrt(900.0)</code> is 30.0.', 'مثال المحاضرة: <code>sqrt(900.0)</code> قيمتها <bdi dir="ltr">30.0</bdi>')}`, 2),

        page(html`
          <${H2}>${t('Powers, roots, logs', 'الأس والجذر واللوغاريتم')}</${H2}>
          <${TB} cols="72px 1fr 152px" rows=${A ? [['الدالة', 'بتعمل إيه', 'مثال'], ['pow(x, y)', 'الـ x أس y', 'pow(2, 7) = 128<br>pow(9, .5) = 3'], ['sqrt(x)', 'الجذر التربيعي، و x مش سالب', 'sqrt(9.0) = 3.0'], ['exp(x)', 'الـ e أس x', 'exp(1.0) = 2.718282<br>exp(2.0) = 7.389056'], ['log(x)', 'لوغاريتم طبيعي، أساسه <b>e</b>', 'log(2.718282) = 1.0<br>log(7.389056) = 2.0'], ['log10(x)', 'لوغاريتم أساسه <b>10</b>', 'log10(10.0) = 1.0<br>log10(100.0) = 2.0']] : [['Function', 'Description', 'Example'], ['pow(x, y)', 'x raised to power y', 'pow(2, 7) = 128<br>pow(9, .5) = 3'], ['sqrt(x)', 'square root of a nonnegative x', 'sqrt(9.0) = 3.0'], ['exp(x)', 'exponential function e<sup>x</sup>', 'exp(1.0) = 2.718282<br>exp(2.0) = 7.389056'], ['log(x)', 'natural logarithm (base <b>e</b>)', 'log(2.718282) = 1.0<br>log(7.389056) = 2.0'], ['log10(x)', 'logarithm (base <b>10</b>)', 'log10(10.0) = 1.0<br>log10(100.0) = 2.0']]} />
          <${Box} kind="watch">${S('<code>log</code> alone is base e, not 10. In <code>pow</code> the <b>base comes first</b>.', 'الـ <code>log</code> لوحدها أساسها e مش 10. وفي <code>pow</code> <b>الأساس الأول</b>.')}</${Box}>`, 2),

        page(html`
          <${H2}>${t('Rounding, remainder, angles', 'التقريب والباقي والزوايا')}</${H2}>
          <${TB} cols="78px 1fr 146px" rows=${A ? [['الدالة', 'بتعمل إيه', 'مثال'], ['ceil(x)', 'أصغر عدد صحيح مش أقل من x', 'ceil(9.2) = 10.0<br>ceil(-9.8) = -9.0'], ['floor(x)', 'أكبر عدد صحيح مش أكبر من x', 'floor(9.2) = 9.0<br>floor(-9.8) = -10.0'], ['fabs(x)', 'القيمة المطلقة', 'fabs(5.1) = 5.1<br>fabs(0.0) = 0.0<br>fabs(-8.76) = 8.76'], ['fmod(x, y)', 'باقي القسمة بالكسر', 'fmod(2.6, 1.2) = 0.2'], ['sin(x)', 'الجيب', 'sin(0.0) = 0'], ['cos(x)', 'جيب التمام', 'cos(0.0) = 1.0'], ['tan(x)', 'الظل', 'tan(0.0) = 0']] : [['Function', 'Description', 'Example'], ['ceil(x)', 'smallest integer not less than x', 'ceil(9.2) = 10.0<br>ceil(-9.8) = -9.0'], ['floor(x)', 'largest integer not greater than x', 'floor(9.2) = 9.0<br>floor(-9.8) = -10.0'], ['fabs(x)', 'absolute value', 'fabs(5.1) = 5.1<br>fabs(0.0) = 0.0<br>fabs(-8.76) = 8.76'], ['fmod(x, y)', 'remainder of x/y, floating-point', 'fmod(2.6, 1.2) = 0.2'], ['sin(x)', 'trigonometric sine', 'sin(0.0) = 0'], ['cos(x)', 'trigonometric cosine', 'cos(0.0) = 1.0'], ['tan(x)', 'trigonometric tangent', 'tan(0.0) = 0']]} />
          <${Hand}>${t('sin, cos, tan: x is in radians, not degrees', 'في sin و cos و tan الزاوية بالـ radians مش بالدرجات')}</${Hand}>`, 2),

        page(html`<${Fig} name="cp-fn-ceilfloor" head=${t('Start with -9.8', 'ابدأ بالرقم السالب')} />`, 2),

        page(html`<${Box} kind="exam" title=${t('Lecture examples', 'أمثلة المحاضرة')}>${mq('x-ceil', /ceil\(-9\.8\)/)}<${Gap} h=${10} />${mq('x-13', /^If c = 13/)}</${Box}>`, 2),


        page(html`
          <${H2}>${t('double in, double out', 'بتاخد double وترجّع double')}</${H2}>
          <${Code} lines=${['double pow(double base,', '           double exponent);', 'double cos(double x);', 'double sqrt(double x);', 'double log10(double x);', 'double abs(double x);']} />
          ${S('<b>Every parameter needs its own type</b>, like pow has: <code>(double x, double y)</code>. The short form is fine only when you declare ordinary variables.', '<b>كل parameter لازم يتكتب نوعه قبله</b> زي pow. أما الاختصار فينفع مع المتغيرات العادية بس:<span class="ltr"><code>(double x, double y)</code></span>')}
          <${Box} kind="exam">${mq('x-xy', /^Declaring function parameters/)}</${Box}>`, 2),

        page(html`
          <${H2}>${t('Where does the answer go?', 'الناتج بيروح فين؟')}</${H2}>
          <${Code} lines=${PG.powr} /><${Out} x="8" />
          ${S('The return value goes <b>where the call is written</b>: pow gives 8, and 8 is stored in <code>result</code>. num1 and num2 are its parameters.', 'القيمة الراجعة بتحل <b>مكان الاستدعاء</b>: الـ pow رجّعت 8، واتخزنت في <code>result</code>. و num1 و num2 هما الـ parameters.')}
          ${S('(The lab figure labels pow "calling function"; strictly it is the <b>called</b> function ‡.)', 'رسمة الـ lab مسمّية pow باسم calling function، والأدق إنها الـ <b>called</b> function ‡.')}
          <${Box} kind="watch">${S('C++ has <b>no power operator</b>. For x squared write <code>x * x</code> or <code>pow(x, 2)</code>. The symbol <code>^</code> is not a power ‡.', 'مفيش <b>علامة أس</b> في <bdi dir="ltr">C++</bdi>. للتربيع اكتب <code>x * x</code> أو <code>pow(x, 2)</code>. والرمز <code>^</code> مش أس ‡.')}</${Box}>`, 2),

        page(html`
          <${H2}>${t('The savings account', 'حساب التوفير')}</${H2}>
          <${Box} kind="exam" title="Exam 2025/26">${S('Design a C++ program that computes and prints the value of a savings account with an initial balance of <b>ib</b> after <b>n</b> years. If the interest rate is <b>p</b> percent, the balance is: ' + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>B</mi><mo>=</mo><mi>i</mi><mi>b</mi><mo>×</mo><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">(</mo><mn>1</mn><mo>+</mo><mfrac><mi>p</mi><mn>100.0</mn></mfrac><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">)</mo></mrow><mi>n</mi></msup></mrow></math>", 'اكتب برنامج بيحسب ويطبع رصيد حساب توفير بدأ بـ <b>ib</b> بعد عدد سنين <b>n</b>، ونسبة الفايدة <b>p</b> في المية:' + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>B</mi><mo>=</mo><mi>i</mi><mi>b</mi><mo>×</mo><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">(</mo><mn>1</mn><mo>+</mo><mfrac><mi>p</mi><mn>100.0</mn></mfrac><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">)</mo></mrow><mi>n</mi></msup></mrow></math>")}</${Box}>
          <${H3}>${t('By hand first', 'بإيدك الأول')}</${H3}>
          <${TB} mono=${true} cols="1fr 1fr" rows=${[['ib=1000 p=5 n=2', 'ib=2000 p=10 n=3'], ['1 + 0.05 = 1.05', '1 + 0.1 = 1.1'], ['1.05 * 1.05 = 1.1025', '1.1 ^ 3 = 1.331'], ['B = 1102.5', 'B = 2662']].map(r => r.map(x => x.replace('1.1 ^ 3', '1.1<sup>3</sup>')))} />
          <${Hand}>${t('a power, so: pow and cmath', 'فيه أس، يبقى pow و cmath')}</${Hand}>`, 2),

        page(html`
          <${H2}>${t('The program', 'البرنامج')}</${H2}>
          <${Code} lines=${PG.savings} />
          <${Out} h=${'Run: 1000, 5, 2'} x="Balance after 2 years = 1102.5" />
          ${S('Two includes on top: <code>&lt;iostream&gt;</code> and <code>&lt;cmath&gt;</code>. ib, p and B are double. <b>100.0</b> keeps the fraction even if p is an int.', 'فوقه الـ <code>&lt;iostream&gt;</code> والـ <code>&lt;cmath&gt;</code>. و ib و p و B نوعهم double. والـ <b><bdi dir="ltr">100.0</bdi></b> بتحافظ على الكسر حتى لو p نوعه int.')}`, 2),

        page(html`
          <${H2}>${t('Your own function: three parts', 'دالة من عندك: تلات أجزاء')}</${H2}>
          <${Code} lines=${PG.square1} />
          <${OL} items=${A ? ['الـ <b>prototype</b> (declaration): بيعلن عن الدالة، وآخره semicolon.', 'الـ <b>call</b>: بيشغّلها. وهنا الناتج <b>36</b>.', 'الـ <b>definition</b>: الكود نفسه، ومن غير semicolon بعد الـ header.'] : ['<b>Prototype</b> (declaration): announces it, ends with ;', '<b>Call</b>: makes it run. Here it prints <b>36</b>.', '<b>Definition</b>: the code itself, no ; after the header.']} />`, 3),

        page(html`
          <${H2}>${t('How control moves', 'الـ control بيتحرك إزاي')}</${H2}>
          <${OL} items=${A ? ['الـ system بينادي <b>main</b>، فالتنفيذ بيبدأ منها.', 'لما يوصل للاستدعاء جوه main، بيروح للدالة وينفّذ <b>كل الكود</b> اللي جواها.', 'وبعدها يرجع لـ main ويكمّل من <b>بعد الاستدعاء</b>.'] : ['The system calls <b>main()</b>: execution starts there.', 'At <code>function_name()</code> inside main, control moves to the function, and <b>all the code</b> inside it is executed.', 'Control moves back to main, to the code <b>after the call</b>.']} />
          <${Box} kind="exam">${mq('x-main', /^Where does the execution/)}</${Box}>`, 3),

        page(html`<${Fig} name="cp-fn-jump" head=${t('There and back', 'رايح جاي')} />`, 3),


        page(html`<${Box} kind="exam">${mq('x-call', /^Functions cannot call/)}<${Gap} h=${10} />${mq('x-nest', /^A function definition can contain/)}</${Box}>
          ${S('When the called function completes its task, it either <b>returns a result</b> or simply <b>returns control to the caller</b>.', 'لما الدالة تخلص شغلها، يا إما <b>ترجّع نتيجة</b>، يا إما ترجّع <b>الـ control</b> بس للي ناداها.')}
          <${Hand}>${t('call inside: yes. define inside: no ‡', 'تنادي جواها: ينفع. تعرّف جواها: لأ ‡')}</${Hand}>`, 3),

        page(html`
          <${H2}>${t('The three places must agree', 'التلات أماكن لازم يتفقوا')}</${H2}>
          <${Def}>${X('<b>Compilation errors</b> occur if the prototype, header and calls do not all agree in the <b>number, type and order</b> of arguments and parameters, and in the <b>return type</b>.', 'بيطلع <b>compilation error</b> لو الـ prototype والـ header والـ call مش متفقين في <b>عدد ونوع وترتيب</b> الـ parameters، وفي <b>نوع الـ return</b>.')}</${Def}>
          <${Talk} who="dev">${t('But sqrt(4) works, and 4 is an int!', 'بس sqrt(4)‎ شغالة، والـ 4 نوعها int!')}</${Talk}>
          <${Talk} who="compiler" flip=${true}>${t('Allowed: I convert an int to a double for you ‡.', 'مسموح: أنا بحوّل الـ int لـ double لوحدي ‡.')}</${Talk}>
          <${Talk} who="dev">${t('And if I swap two ints in the call?', 'طب لو بدّلت مكان اتنين int في الاستدعاء؟')}</${Talk}>
          <${Talk} who="compiler" flip=${true}>${t('Same types, so no error from me. You just get a wrong result ‡.', 'نفس النوع، فمش هقولك حاجة. بس الناتج هيطلع غلط ‡.')}</${Talk}>`, 3),

        page(html`<${Fig} name="cp-fn-agree" head=${t('Break it on purpose', 'اكسره بمزاجك')} />`, 3),

        page(html`
          <${H2}>${t('What the prototype says', 'الـ prototype بيقول إيه')}</${H2}>
          <${Code} lines=${['return_type function_name(', '    type1, type2, ...);', '', 'float findArea(float, float);']} />
          ${S('Also called a <b>function declaration</b>. It tells the compiler:', 'اسمه كمان <b>function declaration</b>. وبيقول للـ compiler:')}
          <${OL} items=${A ? ['<b>اسم</b> الدالة، و<b>نوع</b> اللي بترجعه.', '<b>عدد</b> الـ parameters.', '<b>أنواع</b> الـ parameters.', '<b>ترتيب</b> الـ parameters.'] : ['the <b>name</b> of the function and the <b>type of data it returns</b>', 'the <b>number</b> of parameters it expects to receive', 'the <b>types</b> of those parameters', 'the <b>order</b> of those parameters']} />
          ${S('It <b>ends with a semicolon</b>. Parameter names are optional, both are right:', 'لازم <b>آخره semicolon</b>. وأسماء الـ parameters اختيارية، والاتنين صح:')}
          <${Code} lines=${['int max(int, int);', 'int max(int num1, int num2);']} />
          <${Hand}>${t('it does NOT say what the body does', 'ومش بيقول الـ body بتعمل إيه')}</${Hand}>`, 4),

        page(html`
          <${H2}>${t('Do I need one?', 'محتاج prototype ولا لأ؟')}</${H2}>
          <${TB} cols="1fr 1fr" rows=${A ? [['الحالة', 'الـ prototype'], ['الدالة متعرّفة <b>تحت</b> الاستدعاء', '<b>لازم</b>، ومن غيره compilation error'], ['الدالة متعرّفة <b>فوق</b> الاستدعاء', '<b>مش محتاجه</b>: الـ definition بيقوم بدوره. برامج الـ lab كده'], ['دالة من الـ library', 'موجود في الـ header: اعمل <code>#include</code>']] : [['Case', 'Prototype'], ['Defined <b>after</b> the call', '<b>Required</b>. Without it: a compilation error'], ['Defined <b>before</b> the call', '<b>Unnecessary</b>: the definition also serves as the prototype. The lab programs do this'], ['Library function', 'It is in the header: use <code>#include</code> (sqrt is in <code>&lt;cmath&gt;</code>)']]} />
          <${Box} kind="exam">${mq('x-decl', /^Which is a correct function declaration/)}</${Box}>`, 4),


        page(html`
          <${H2}>${t('The definition has four parts', 'الـ definition أربع أجزاء')}</${H2}>
          <${Code} lines=${[['int square(int y)', t('header', 'الـ header')], '{', ['  return y * y;', t('body', 'الـ body')], '}']} />
          <${OL} items=${A ? ['الـ <b>Return Type</b>: نوع القيمة الراجعة. ولو مفيش قيمة، اكتب <b>void</b>.', 'الـ <b>Function Name</b>: اسم الدالة. والاسم مع الـ parameter list بيكوّنوا الـ <b>signature</b>.', 'الـ <b>Parameters</b>: نوعهم وترتيبهم وعددهم. وهما <b>اختياريين</b>.', 'الـ <b>Function Body</b>: الأوامر اللي بتحدد الدالة بتعمل إيه.'] : ['<b>Return Type:</b> the data type of the value the function returns, or the keyword <b>void</b> if it returns no value.', '<b>Function Name:</b> the actual name. Name + parameter list = the <b>function signature</b>.', '<b>Parameters:</b> their type, order and number. They are <b>optional</b>.', '<b>Function Body:</b> a collection of statements that define what the function does.']} />
          <${Two} a=${['Parameter', t('The variable in the header: <code>int y</code>', 'المتغير اللي في الـ header:<span class="ltr"><code>int y</code></span>')]} b=${['Argument', t('The value you send: <code>square(6)</code> sends 6', 'القيمة اللي بتبعتها:<span class="ltr"><code>square(6)</code></span>')]} />`, 5),

        page(html`
          <${Interview} title=${t("Tonight's guest: void", 'ضيف الليلة: void')} lines=${A ? [['إحنا', 'إنت نوع زي int؟'], ['هو', 'أنا كلمة معناها: الدالة مش بترجّع قيمة.'], ['إحنا', 'يعني مش بتعمل حاجة؟'], ['هو', 'بتعمل! ممكن تطبع مثلًا. بس مفيش قيمة بترجع لـ main.'], ['إحنا', 'ولو كتبنا جواك return 5؟'], ['هو', 'ده error.'], ['إحنا', 'وبتعمل إيه جوه القوسين؟'], ['هو', 'معناها مفيش parameters، زي ما تسيبهم فاضيين ‡.']] : [['HF', 'Are you a type like int?'], ['void', 'I am a keyword that says: this function returns no value.'], ['HF', 'So it does nothing?'], ['void', 'It does its operations. It may print, for example. Just no value goes back.'], ['HF', 'And <code>return 5;</code> inside you?'], ['void', 'An error.'], ['HF', 'Why are you also inside the parentheses?'], ['void', 'There I mean "no parameters". Empty parentheses say the same ‡.']]} />
          <${Code} lines=${['void draw_line(void);']} />
          <${Hand}>${t('nothing in, nothing back, and still legal', 'مفيش داخل ولا راجع، وبرضه سليمة')}</${Hand}>`, 5),

        page(html`<${Box} kind="exam">${mq('x-void', /^Function without return/)}<${Gap} h=${10} />${mq('x-none', /^It is possible to have/)}</${Box}>`, 5),

        page(html`<${Box} kind="exam">${mq('x-notret', /^Which of the following is not return/)}<${Gap} h=${10} />${mq('x-vr', /^A void function cannot/)}</${Box}>`, 5),

        page(html`
          <${H2}>${t('return is the exit door', 'الـ return باب الخروج')}</${H2}>
          ${S('It sends the value back <b>and ends the function</b> ‡. What does <code>cout &lt;&lt; test(5);</code> print?', 'بترجّع القيمة <b>وبتنهي الدالة</b> ‡. السطر ده هيطبع إيه؟<span class="ltr"><code>cout &lt;&lt; test(5);</code></span>')}
          <${Code} lines=${PG.test} />
          <${Reveal} id="r-test"><${OL} items=${A ? ['الشرط 5 أكبر من 5 طلع false، فـ return 1 مش هتتنفذ.', 'السطر return 2 اتنفذ، والدالة خلصت.', 'سطر done بعد الـ return، فعمره ما بيتنفذ. الناتج <b>2</b>.'] : ['5 &gt; 5 is false: return 1 is skipped.', 'return 2 runs, and the function ends.', 'The "done" line is never reached. Output: <b>2</b>']} /></${Reveal}>
          <${Box} kind="watch">${S('A non-void function must reach a <code>return</code> with a value on <b>every path</b> ‡.', 'الدالة اللي مش void لازم توصل لـ <code>return</code> بقيمة في <b>كل طريق</b> ‡.')}</${Box}>`, 5),

        page(html`
          <${H2}>${t('Two x, two different boxes', 'اتنين x مختلفين')}</${H2}>
          ${S('Variables declared inside a function are <b>local</b>. What is printed?', 'المتغير اللي جوه الدالة <b>local</b> ليها. إيه اللي هيتطبع؟')}
          <${Code} lines=${PG.change} />
          <${Reveal} id="r-loc"><${TB} mono=${true} cols="1.25fr 1fr 1fr" rows=${[['line', 'main x', 'change x'], ['int x = 10;', '3', '10'], ['x++;', '3', '11'], ['cout << x;', '3', 'gone']].map(r => r.map(x => x.replace(/</g, '&lt;')))} /><${Gap} />${S('It prints <b>3</b>: change works on its own x.', 'بيطبع <b>3</b>: الدالة change اشتغلت على الـ x بتاعتها هي.')}</${Reveal}>`, 5),

        page(html`
          <${H2}>${t('The signature', 'الـ signature')}</${H2}>
          <${Def}>${X('The portion of the prototype with the <b>name of the function</b> and the <b>types of its arguments</b>. It <b>does not specify the return type</b>.', 'الجزء من الـ prototype اللي فيه <b>اسم الدالة</b> و<b>أنواع الـ arguments</b>. و<b>نوع الـ return مش منها</b>.')}</${Def}>
          ${S('<b>Scope of a function:</b> the region of the program in which it is known and accessible. In the same scope, signatures must be <b>unique</b>. This is a <b>compilation error</b>:', 'الـ <b>scope</b>: الجزء من البرنامج اللي الدالة معروفة فيه. وفي نفس الـ scope لازم كل signature تبقى <b>مختلفة</b>. وده <b>compilation error</b>:')}
          <${Code} lines=${['int calc(int);', 'double calc(int);']} />
          <${Box} kind="exam" title=${PQ}>${pq('p-same', /^Two functions in the same scope/)}</${Box}>`, 6),


        page(html`
          <${H2}>${t('Maximum of three', 'الأكبر بين تلاتة')}</${H2}>
          <${Code} lines=${PG.maxMain} />
          <${Out} h="Run: 70 95 88" x="Maximum = 95" />
          ${S('The definition runs on the next page.', 'الـ definition شغالة قدامك في الصفحة الجاية.')}
          ${S('A prototype with <code>void</code> here is an <b>error</b>: it differs from the int in the header.', 'لو كتبت الـ prototype بـ <code>void</code> هيطلع <b>error</b>: مختلف عن الـ int اللي في الـ header.')}`, 6),

        page(html`<${Fig} name="cp-fn-maximum" head=${t('Assume x is the largest, then test', 'افترض إن x الأكبر، وبعدها قارن')} />`, 6),

        page(html`
          <${H2}>${t('Example 1: square root', 'مثال 1: الجذر التربيعي')}</${H2}>
          ${S('A <b>library function</b> is invoked directly. No need to write it.', 'الـ <b>library function</b> بتناديها على طول، ومش محتاج تكتبها.')}
          <${Code} lines=${PG.root} />
          <${Out} h="Run: 26" x=${'Enter a number: 26\nSquare root of 26 = 5.09902'} />`, 7),

        page(html`
          ${S('<b>Example 2</b> of the lecture: a programmer-defined function called in a loop.', 'المثال <b>التاني</b> في المحاضرة: دالة من عندك بتتنادى جوه loop.')}
          <${Box} kind="exam" title=${t('Lecture example', 'مثال المحاضرة')}>${mq('x-sq', /^What does this program print/)}</${Box}>`, 7),

        page(html`
          <${H2}>${t('Example 3: the bigger of two', 'مثال 3: الأكبر بين اتنين')}</${H2}>
          <${Code} lines=${PG.max2Main.concat(PG.max2Def)} />
          <${Reveal} id="r-mx">${S('100 &gt; 200 is false, so else runs: result = 200, then ret = 200. Output: <b>Max value is : 200</b>', 'الشرط طلع false، فالـ else اتنفذت، و result بقت 200، ورجعت لـ ret:<span class="ltr">Max value is : 200</span>')}</${Reveal}>`, 7),

        page(html`
          <${H2}>${t('Example 4: area of a room', 'مثال 4: مساحة أوضة')}</${H2}>
          <${Code} lines=${PG.room} />
          <${Out} h="Run: 4, 5 (messages shortened)" x="the area is: 20" />`, 8),

        page(html`
          <${H2}>${t("Example 4: the slide's mistakes", 'مثال 4: أخطاء السلايد')}</${H2}>
          <${Box} kind="pencil">${S('Cover the right column. What is wrong?', 'غطّي العمود الشمال في الجدول. إيه الغلط؟')}
            <${TB} cols="1fr 1.1fr" rows=${A ? [['على السلايد', 'الصح'], ['<bdi dir="ltr"><code>room L, room W</code></bdi>', 'مفيش مسافة في الاسم: <code>roomL</code>'], ['الاستدعاء من غير نهاية', 'لازم <b>semicolon</b> بعد الاستدعاء'], ['<code>findarea</code>', 'زي الـ definition بالظبط: <code>findArea</code>'], ['علامات تنصيص مايلة', 'علامات عدلة: <code>"</code>'], ['<code>void main</code>', 'اكتب <code>int main</code> ‡']] : [['On the slide', 'Right'], ['<code>room L</code>, <code>room W</code>, <code>room Area</code>', 'No space in a name: <code>roomL</code>'], ['nothing after the call', 'a <b>semicolon</b>'], ['<code>findarea</code> in the prototype and call', '<code>findArea</code>, as in the definition'], ['curly quotes', 'straight quotes <code>"</code>'], ['<code>void main</code>', '<code>int main</code> ‡']]} /></${Box}>
          <${Hand}>${t('exactly the kind of errors the exam hides', 'ده بالظبط نوع الأخطاء اللي بيستخبى في الامتحان')}</${Hand}>`, 8),

        page(html`
          <${H2}>${t('Example 5: product and quotient', 'مثال 5: الضرب والقسمة')}</${H2}>
          <${Code} lines=${PG.prodDef.concat('// in main:', PG.prodMain)} />`, 8),

        page(html`
          <${H2}>${t('When b is 0', 'لما b تبقى صفر')}</${H2}>
          <${TB} mono=${true} cols="58px 1fr" rows=${[['input', 'output'], ['8 2', 'the product is 16<br>the division is 4'], ['8 0', "the product is 0<br>You couldn't divide by zero."]]} />
          <${Box} kind="watch" title=${t('Slide error ‡', 'غلطة في السلايد ‡')}>${S('The slide tests b <b>inside</b> Quotient and only prints the message in the else. So for b = 0 a float function <b>returns nothing</b>, and main prints a meaningless value. It also writes <code>! =</code> with a space, which does not compile: write <code>!=</code>.', 'السلايد بيختبر b <b>جوه</b> Quotient، والـ else بتطبع رسالة بس. يعني لو b بصفر، دالة نوعها float <b>مرجّعتش حاجة</b>، و main بتطبع رقم ملوش معنى. وكمان مكتوب <code>! =</code> بمسافة وده مش بيعمل compile. اكتب <code>!=</code>')}</${Box}>
          <${Talk} who="lens">${t('Who decides if the call is safe? The caller. So main tests b first.', 'مين يقرر إن الاستدعاء آمن؟ اللي بينادي. فـ main تختبر b الأول.')}</${Talk}>`, 8),

        page(html`
          <${H2}>${t('Example 6: Fahrenheit to Celsius', 'مثال 6: من فهرنهايت لـ Celsius')}</${H2}>
          <${Code} lines=${PG.fahr} />
          ${S('100 gives <b>37.7778</b>, 212 gives <b>100</b>. Slide mistakes: <code>5 / 9</code> (next page), and the definition is named <code>covert</code> ‡.', 'الرقم 100 بيطلع <b><bdi dir="ltr">37.7778</bdi></b>، و 212 بيطلع <b>100</b>. أخطاء السلايد: كاتب <code>5 / 9</code> (الصفحة الجاية)، واسم الـ definition ناقص حرف: <code>covert</code> ‡.')}`, 8),

        page(html`<${Fig} name="cp-fn-ninths" head=${t('One dot changes everything', 'نقطة واحدة بتفرق')} />`, 8),

        page(html`
          <${H2}>${t('Example 7: odd or even', 'مثال 7: فردي ولا زوجي')}</${H2}>
          <${Box} kind="exam" title="Exam 2022/23, Exam 2021/22">${S('Write a program that the user inputs an integer number and passes it to a function <b>Even_odd</b>, which uses the modulus operator (%) to determine whether an integer is even. The function should take an integer argument and print "Even" if the integer is even and "odd" otherwise.', 'اكتب برنامج المستخدم بيدخّل فيه رقم صحيح، ويتبعت لدالة اسمها <b>Even_odd</b>. الدالة بتستخدم الـ modulus وتطبع Even لو زوجي، و odd لو فردي.')}</${Box}>
          <${Box} kind="brain">${S('It <b>prints</b>. So what is its return type, and how do you call it?', 'الدالة <b>بتطبع</b>. يبقى نوعها إيه؟ وتتنادى إزاي؟')}
            <${Reveal} id="r-eo">${S('<b>void</b>, called alone on a line: <code>Even_odd(number);</code>', 'النوع <b>void</b>، وتتنادى لوحدها في سطر:<span class="ltr"><code>Even_odd(number);</code></span>')}</${Reveal}></${Box}>
          ${S("The lecture's version is <code>void odd_even(int)</code>: 7 gives \"your number is odd\". Its slide writes <code>= =</code> with a space, which does not compile: write <code>==</code> ‡.", 'نسخة المحاضرة اسمها <code>odd_even</code>، والرقم 7 بيطلع odd. والسلايد كاتب <code>= =</code> بمسافة، وده مش بيعمل compile. اكتب <code>==</code> ‡.')}`, 9),

        page(html`
          <${H2}>${t('The full answer', 'الإجابة كاملة')}</${H2}>
          <${Code} lines=${PG.evenOdd} />
          <${TB} mono=${true} cols="1fr 1fr" rows=${[['input 4', 'input 7'], ['4 % 2 = 0', '7 % 2 = 1'], ['Even', 'odd']]} />`, 9),

        page(html`<${Fig} name="cp-fn-drawline" head=${t('Example 8: draw the pattern', 'مثال 8: ارسم الشكل')} />`, 9),

        page(html`
          <${H3}>${t('Example 8: the function', 'مثال 8: الدالة نفسها')}</${H3}>
          <${Code} lines=${['void draw_line(void) {', '  for (int i = 0; i < 5; i++)', '    cout << "* ";', '  cout << endl;', '}']} />
          ${S('Call it with <b>empty parentheses</b>. Without them it is not called ‡.', 'نادي عليها <b>بقوسين فاضيين</b>، ومن غيرهم مش بتتنادى ‡.')}
          <${H3}>${t('Example 9: positive or negative', 'مثال 9: موجب ولا سالب')}</${H3}>
          <${Code} lines=${PG.posneg} />
          ${S('-3: negative. 0: zero. The slide has only if and else, so it calls 0 "negative" ‡.', 'الصفر بيطلع zero. السلايد فيه if و else بس، فبيقول على الصفر negative ‡.')}`, 9),

        page(html`
          <${Fireside} sub=${t('Tonight: a void function and an int function', 'الليلة: دالة void ودالة int')} />
          <${Chat} names=${['void', 'int']} lines=${A ? [[0, 'أنا بطبع الإجابة <b>بنفسي</b>.'], [1, 'وأنا <b>برجّعها</b>، و main تتصرف فيها.'], [0, 'بتتنادي عليا <b>لوحدي</b> في سطر.'], [1, 'وأنا جوه <b>cout</b> أو في متغير أو في معادلة.'], [0, 'لو حطيتني جوه cout هيطلع error ‡.'], [1, 'عشان مفيش قيمة تتطبع. أما أنا فقيمتي بتحل مكان الاستدعاء.']] : [[0, 'I <b>print</b> the answer myself.'], [1, 'I <b>return</b> it. main decides what to do with it.'], [0, 'You call me <b>alone</b> on a line.'], [1, 'Use me inside <b>cout</b>, an assignment or an expression.'], [0, 'Put me inside cout and you get an error ‡.'], [1, 'Of course: you give no value to print. My value takes the place of the call.']]} />
          <${Code} lines=${[['odd_even(7);', t('right', 'صح')], ['cout << odd_even(7);', t('error ‡', 'غلط ‡')], ['cout << square(7);', t('right', 'صح')]]} />
          <${Grow} />
          <${Hand}>${t('does main need the answer? then return it', 'الـ main محتاجة الناتج؟ يبقى رجّعه')}</${Hand}>`, 9),

        page(html`
          <${H2}>${t('Lab: add, three ways', 'الـ lab: الجمع بتلات طرق')}</${H2}>
          <${Code} lines=${PG.add1} />
          <${OL} items=${A ? ['الأرقام من main، والناتج 18:<span class="ltr"><code>cout &lt;&lt; add(5, 6, 7);</code></span>', 'الأرقام من المستخدم، والدالة <b>متغيرتش</b>. مع 1 و 2 و 3 الناتج 6:<span class="ltr"><code>cout &lt;&lt; add(a, b, c);</code></span>', 'الدالة <b>void</b> وبتطبع بنفسها، فمفيش cout حوالين الاستدعاء. الناتج 6:'] : ['Numbers from main. Prints 18:<br><code>cout &lt;&lt; add(5, 6, 7);</code>', 'Numbers from the user; the function <b>does not change</b>. 1 2 3 gives 6:<br><code>cout &lt;&lt; add(a, b, c);</code>', '<b>void</b>: it prints the sum itself, so no cout around the call. 1 2 3 gives 6:']} />
          <${Code} lines=${PG.add3.concat('// in main:  add(a, b, c);')} />
          ${S('The lab slides type <code>Int</code> and <code>Cin</code>. C++ is case sensitive: <code>int</code>, <code>cin</code> ‡.', 'سلايدز الـ lab كاتبة <code>Int</code> و <code>Cin</code> بحرف كبير. لازم small ‡.')}`, 10),

        page(html`
          <${H2}>${t('Lab: four operations', 'الـ lab: العمليات الأربعة')}</${H2}>
          ${S('One function for each operation: <code>add</code>, <code>sub</code>, <code>multi</code>, <code>divide</code>. Two of them:', 'دالة لكل عملية:<span class="ltr"><code>add, sub, multi, divide</code></span>اتنين منهم:')}
          <${Code} lines=${PG.four} />
          <${Code} lines=${['// main: one line for each'].concat(PG.fourMain)} />
          <${Out} h="Run: 3 4" x=${'The Summation = 7\nThe Subtraction = -1\nThe Multiplication = 12\nThe Division = 0'} />`, 10),

        page(html`<${Box} kind="exam" title=${t('From the lab', 'من الـ lab')}>${mq('x-div', /^The program defines int divide/)}</${Box}>
          ${S('With <code>double divide(double x, double y)</code> it gives 0.75. Prevent dividing by 0 with an if ‡.', 'لو كل حاجة <code>double</code> هيطلع <bdi dir="ltr">0.75</bdi>. وامنع القسمة على صفر بـ if ‡.')}
          ${S('The lab also has <code>void EvenOrOdd(int x)</code>: 10 gives "The number is Even". Its slide puts <code>return 0;</code> in <code>void main()</code>, a contradiction: use <code>int main()</code> ‡.', 'وفي الـ lab كمان دالة <code>EvenOrOdd</code>، والرقم 10 بيطلع Even. والسلايد حاطط <code>return 0;</code> جوه <code>void main()</code> ودول ضد بعض. اكتب <code>int main()</code> ‡.')}`, 10),

        page(html`
          <${H2}>${t('Lab: sort 5 elements', 'الـ lab: رتّب 5 عناصر')}</${H2}>
          <${Code} lines=${PG.sort} />
          <${Out} h="Run: 1 7 6 8 0" x="Sorted Elements: 0 1 6 7 8" />
          ${S('<code>sort</code> takes the <b>start</b> of the array (its name is the address of the first element) and the position <b>just after the last</b>.', 'الدالة <code>sort</code> بتاخد <b>بداية</b> الـ array (اسمه هو عنوان أول عنصر)، والمكان اللي <b>بعد آخر عنصر</b>.')}`, 11),

        page(html`
          <${H2}>${t('Lab: the quadratic equation', 'الـ lab: معادلة الدرجة التانية')}</${H2}>
          ${S('For ax<sup>2</sup> + bx + c = 0:' + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>x</mi><mo>=</mo><mfrac><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mi>b</mi><mo>±</mo><msqrt><mrow><msup><mi>b</mi><mn>2</mn></msup><mo>−</mo><mn>4</mn><mi>a</mi><mi>c</mi></mrow></msqrt></mrow><mrow><mn>2</mn><mi>a</mi></mrow></mfrac></mrow></math>", 'القانون اللي بنكتبه مرتين، مرة بالزائد ومرة بالناقص:' + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>x</mi><mo>=</mo><mfrac><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mi>b</mi><mo>±</mo><msqrt><mrow><msup><mi>b</mi><mn>2</mn></msup><mo>−</mo><mn>4</mn><mi>a</mi><mi>c</mi></mrow></msqrt></mrow><mrow><mn>2</mn><mi>a</mi></mrow></mfrac></mrow></math>")}
          <${Code} lines=${PG.quad} />
          ${S('pow and sqrt need <code>&lt;cmath&gt;</code>. Keep the parentheses in <code>(2 * a)</code>.', 'الـ pow والـ sqrt محتاجين <code>&lt;cmath&gt;</code>. ومتنساش القوسين حوالين <code>(2 * a)</code>.')}`, 11),

        page(html`<${Box} kind="exam" title=${t('From the lab', 'من الـ lab')}>${mq('x-quad', /^The quadratic equation program/)}</${Box}>
          <${Reveal} id="r-quad"><${Out} h="By hand" x=${'b*b - 4ac = 16 - 12 = 4\nsqrt(4) = 2\nx1 = (4 + 2) / 2 = 3\nx2 = (4 - 2) / 2 = 1'} /></${Reveal}>
          ${S('If b<sup>2</sup> - 4ac is negative there is no real root: the program prints nan or -nan, not a valid result ‡.', 'لو اللي تحت الجذر سالب يبقى مفيش حل حقيقي، والبرنامج بيطبع nan، ودي مش إجابة ‡.')}`, 11),

        page(html`
          <${H2}>${t('Lab: palindrome', 'الـ lab: الـ palindrome')}</${H2}>
          <${Def}>${X('A string is a <b>palindrome</b> if its <b>reverse is equal to the original</b>. abcba: yes. abab: no (its reverse is baba).', 'الـ string يبقى <b>palindrome</b> لو <b>مقلوبه زي الأصل</b>. كلمة abcba أيوه، و abab لأ لأن مقلوبها baba.')}</${Def}>
          <${TB} cols="126px 1fr" rows=${A ? [['الدالة', 'بتعمل إيه'], ['strcpy(str2, str1)', 'بتنسخ str1 في str2'], ['_strrev(str2)', 'بتقلب الكلمة في مكانها'], ['strcmp(str1, str2)', 'بتقارن، وبترجّع <b>0 لو زي بعض</b>']] : [['Function', 'Job'], ['strcpy(str2, str1)', 'copies str1 into str2'], ['_strrev(str2)', 'reverses the string itself in place'], ['strcmp(str1, str2)', 'compares; returns <b>0 if identical</b>, otherwise nonzero']]} />
          <${Box} kind="watch">${S('Slide error ‡: the hint for strcpy_s says "from destination to source". It is <b>source into destination</b>. And <code>_strrev</code>, <code>strcpy_s</code> work only in Visual Studio.', 'غلطة في السلايد ‡: النسخ بيبقى <b>من الـ source للـ destination</b>، مش العكس. و <code>_strrev</code> و <code>strcpy_s</code> شغالين في Visual Studio بس.')}</${Box}>`, 11),

        page(html`
          <${H2}>${t('Palindrome on any compiler ‡', 'الـ palindrome على أي compiler ‡')}</${H2}>
          <${Code} lines=${PG.pal} />
          <${TB} mono=${true} cols="58px 1fr" rows=${[['input', 'output'], ['abcba', 'String is Palindrome'], ['abab', 'String is not Palindrome']]} />
          ${S('Needs <code>&lt;cstring&gt;</code>. The array of 10 holds at most 9 characters: the last place is for \\0.', 'محتاج <code>&lt;cstring&gt;</code>. والـ array بتشيل 9 حروف بالكتير، لأن آخر مكان للـ <code>\\0</code>')}`, 11),

        page(html`<${Box} kind="exam" title="Sheet 10">${mq('x-per', /^Write functions double perimeter/)}</${Box}>`, 12),

        page(html`
          <${H2}>${t('Sheet 10: the program', 'حل Sheet 10')}</${H2}>
          <${Code} lines=${PG.circle} />
          <${Out} h="Run: 5" x=${'Perimeter = 31.4159\nArea = 78.5397'} />`, 12),

        page(html`
          <${H2}>${t('The same idea in the exam', 'نفس الفكرة في الامتحان')}</${H2}>
          <${Box} kind="exam" title="Exam 2020/21">${S('Write a C++ program that prompts the user for the radius of a circle, and then calls function <b>circleArea</b> to calculate the area of that circle. (Area = π r<sup>2</sup>)', 'اكتب برنامج بيطلب من المستخدم نصف قطر دايرة، وبعدها ينادي دالة اسمها <b>circleArea</b> تحسب المساحة:<span class="ltr">Area = π r<sup>2</sup></span>')}</${Box}>
          <${Reveal} id="r-ca"><${Code} lines=${PG.circleArea.concat('// in main:', PG.circleMain)} /><${Gap} /><${Out} h="Run: 2" x="Area = 12.5664" /></${Reveal}>`, 12),

        page(html`
          ${S('<b>Method:</b> start from the innermost function, go outwards, write each value once.', 'الطريقة: ابدأ من أول دالة <b>جوه</b>، واطلع لبره، واكتب كل قيمة مرة واحدة.')}
          <${Box} kind="exam" title="Sheet 11">${mq('x-s1', /double x1 = f\(2\)/)}</${Box}>`, 12),

        page(html`<${Box} kind="exam" title="Sheet 11">${mq('x-s2', /double x2 = g/)}</${Box}>`, 12),

        page(html`<${Box} kind="exam" title="Sheet 11">${mq('x-s3', /double x3 = k/)}</${Box}>`, 12),

        page(html`<${Fig} name="cp-fn-sheet11" head=${t('The three answers, step by step', 'التلات إجابات خطوة خطوة')} />`, 12),

        page(html`
          <${H2}>${t('Recursion', 'الـ recursion')}</${H2}>
          ${S('Not in the current slides or lab. Asked once, in Exam 2021/22.', 'مش في السلايدز ولا الـ lab الحاليين. جت مرة واحدة في امتحان <bdi dir="ltr">2021/22</bdi>.')}
          <${Two} a=${['Direct', t('A function <b>calls itself</b>.', 'الدالة <b>بتنادي نفسها</b>.')]} b=${['Indirect ‡', t('A calls B, and B calls A.', 'دالة A بتنادي B، و B بتنادي A.')]} />
          <${Box} kind="exam">${mq('x-ind', /^Indirect recursion/)}</${Box}>
          ${S('Every recursion needs a <b>base case</b> that stops the calls. Without it they never end and the program crashes ‡.', 'أي recursion لازم ليها <b>base case</b> توقفها. من غيرها الاستدعاءات مش بتخلص والبرنامج بيقع ‡.')}`, 12),

        page(html`<${Fig} name="cp-fn-factorial" head=${t('fact(4): down, then up', 'الـ factorial: ننزل وبعدها نطلع')} />`, 12),

        page(html`
          <${H2}>${t('Find five errors', 'طلّع خمس أخطاء')}</${H2}>
          ${S('It should print the average of 5 and 8. (Practice, ours. The two usual lines are above it.)', 'المفروض يطبع متوسط 5 و 8. (تدريب من عندنا، وفوقه السطرين المعتادين.)')}
          <${BugHunt} />`, 13),

        page(html`
          <${H2}>${t('The corrected program', 'البرنامج بعد التصليح')}</${H2}>
          <${Code} lines=${PG.good} />
          <${Out} x="6.5" />
          <${UL} items=${A ? ['الأخطاء الأربعة الأولى (الـ semicolon، الاسم، الـ void، نوع y) <b>syntax / compilation errors</b>.', 'الخامسة <b>logic error</b>: البرنامج هيشتغل ويطبع 9:<span class="ltr">5 + 8 / 2 = 5 + 4 = 9</span>'] : ['Errors 1 to 4 (the ;, the name, void, the type of y) are <b>syntax / compilation errors</b>.', 'Error 5 is a <b>logic error</b>: alone, it lets the program run and print 5 + 4 = <b>9</b>.']} />`, 13),

        page(html`
          <${H2}>${t('Checklist for function errors', 'راجع الدالة بالترتيب ده')}</${H2}>
          <${OL} items=${A ? ['الـ <b>semicolon</b> بعد الـ prototype، ومفيش بعد header الـ definition.', 'نفس <b>الاسم</b> بالحرف في التلات أماكن.', 'نفس نوع الـ return، والعدد، والأنواع، والترتيب.', 'نوع قبل <b>كل</b> parameter.', 'فيه return بقيمة لو مش void، ومفيش لو void.', 'الـ <b>header</b> الصح لدوال الـ library.'] : ['the <b>semicolon</b> after the prototype, and none after the header of the definition', 'the same <b>name</b>, letter by letter, in the three places', 'the same return type, number, types and order', 'a type before <b>every</b> parameter', 'a return with a value if not void, none if void', 'the right <b>header</b> for library functions']} />
          <${H3}>${t('Writing a function in the exam', 'إزاي تكتب دالة في الامتحان')}</${H3}>
          <${OL} items=${A ? ['خد <b>الاسم بالظبط</b> من السؤال.', 'حدد إيه اللي داخل (parameters) وإيه اللي راجع (أو void لو بتطبع).', 'اكتب الـ prototype، وبعده main (اقرا، نادي، اطبع)، وبعده الـ definition.'] : ['Take the <b>exact name</b> from the question.', 'What goes in (parameters)? What comes out (return type, or void if it prints)?', 'Write the prototype, then main (read, call, print), then the definition.']} />`, 13),


        page(html`
          <${Box} kind="exam" title="Exam 2025/26">${S('Design a C++ program that checks if the given integer value is prime or not using function. The function should return 1 if the number is prime and 0 if not.', 'اكتب برنامج يشوف الرقم prime ولا لأ باستخدام دالة. الدالة ترجّع 1 لو prime، و 0 لو لأ.')}</${Box}>
          ${S('A yes/no function: try i from 2 to n - 1. A remainder of 0: return <b>0</b>. Return <b>1</b> only <b>after</b> the loop (next page). Its main:', 'جرّب كل i من 2 لحد اللي قبل n. أول باقي صفر رجّع <b>0</b>. والـ <b>1</b> <b>بعد</b> الـ loop بس. الدالة في الصفحة الجاية، ودي main:')}
          <${Code} lines=${PG.primeMain} />`, 13),

        page(html`<${Fig} name="cp-fn-prime" head=${t('Try 25 and 13, then 9 in the second version', 'جرّب 25 و 13، وبعدها 9 في النسخة التانية')} />`, 13),

        page(html`
          <${Bullets} items=${A ? ['دوال الحساب من <b>cmath</b>، والـ <b>iomanip</b> للتنسيق بس.', 'الـ ceil لفوق، والـ floor لتحت، حتى مع السالب.', 'التلات أجزاء: prototype آخره semicolon، و call، و definition.', 'التنفيذ بيبدأ من <b>main</b>، ويرجع لبعد الاستدعاء.', 'دالة فوق الاستدعاء مش محتاجة prototype.', 'الـ signature: الاسم وأنواع الـ arguments، <b>من غير</b> نوع الـ return.', 'نوع قبل <b>كل</b> parameter.', 'الـ void مش بترجّع قيمة، وتتنادى لوحدها.', 'قسمة int على int بتشيل الكسر، فاكتب <bdi dir="ltr">5.0 / 9</bdi>', 'دالة تنادي دالة: ينفع. تتعرّف جواها: لأ ‡.', 'استدعاء جوه استدعاء: احسب من جوه لبره.'] : ['Math functions: <b>cmath</b>. <b>iomanip</b> only formats.', 'ceil goes up, floor goes down, negatives too.', 'Three parts: prototype (with ;), call, definition.', 'Execution starts at <b>main</b> and returns to the code after the call.', 'Defined before the call? No prototype needed.', 'Signature = name + argument types, <b>not</b> the return type.', 'A type before <b>every</b> parameter.', 'void returns no value; call it alone on a line.', 'int / int cuts the fraction: write 5.0 / 9.', 'A function may call another, not contain its definition ‡.', 'Nested calls: work from the inside out.']} />`, 0),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You can write your own functions', 'بقيت تعرف تكتب دوال من عندك')}</${H1}>
            <${P}>${t('Small jobs, clear names, one call each.', 'مهام صغيرة، وأسماء واضحة، ونادي عليها.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [8], t: Date.now() } }}>${t('Take the Lecture 8 quiz', 'حل كويز المحاضرة 8')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 8, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 8, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`, 0)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
