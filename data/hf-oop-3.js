// Head First chapter for Object Oriented Programming Lecture 3 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Constructors (what, usages, no return type, overloading, default, can and cannot), method overloading, the parts of a method, passing by value, command line and varargs,
// garbage collection, recursion, and the exam program. Every fact comes from the lecture's notes (‡ = not on the slides); every program was compiled and run.
(function () {
  const H = window.HF; H.chapters.oop = H.chapters.oop || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-oop3')) {
    const s = document.createElement('style'); s.id = 'hf-css-oop3';
    s.textContent = `
.hfb .hf-code, .hfb .hf-oop3-tb, .hfb .hf-oop3-tf code, .hfb .hf-mcq code, .hfb .hf-mcq pre{ font-variant-ligatures:none; }
.hfb .hf-oop3-c .hf-code, .hfb .hf-oop3-c.hf-code{ font-size:13px; line-height:1.36; padding:6px 9px; } .hfb .hf-oop3-c .hf-code > div{ min-height:1.36em; }
.hfb .hf-oop3-snug .hf-mcq pre{ font-size:11.5px; line-height:1.28; padding:5px 9px; margin:4px 0; } .hfb .hf-oop3-snug .hf-mcq .hf-opts button{ padding:3px 9px; }
.hfb .hf-oop3-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-oop3-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; overflow-wrap:anywhere; }
.hfb .hf-oop3-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); } .hfb .hf-oop3-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-oop3-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; } .hfb .hf-oop3-tb code{ font-family:var(--mono); font-size:13px; }
.hfb .hf-oop3-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; } .hfb .hf-oop3-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; }
.hfb .hf-oop3-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); } .hfb .hf-oop3-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-oop3-two p{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.52; }
.hfb .hf-oop3-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; } .hfb .hf-oop3-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-oop3-ol li > i{ position:absolute; left:0; top:0; width:20px; height:20px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/20px var(--body); text-align:center; font-style:normal; }
.hf-ar .hf-oop3-ol li{ font-family:"IBM Plex Sans Arabic", var(--body); padding-left:0; padding-right:27px; line-height:1.52; } .hf-ar .hf-oop3-ol li > i{ left:auto; right:0; top:1px; } .hfb .hf-oop3-ol code{ font-family:var(--mono); font-size:.88em; background:var(--hf-grey); padding:0 3px; border-radius:3px; }
.hfb .hf-oop3-scr{ border:1.5px solid var(--hf-line); border-radius:6px; padding:5px 9px 6px; direction:ltr; text-align:left; background:var(--paper); } .hfb .hf-oop3-scr small{ display:block; font:700 12.5px/1.3 var(--body); color:var(--graphite); } .hfb .hf-oop3-scr div{ font:600 13.5px/1.36 var(--mono); white-space:pre-wrap; overflow-wrap:anywhere; color:var(--ink); min-height:1.36em; }
.hfb .hf-oop3-tf{ display:grid; gap:9px; direction:ltr; text-align:left; } .hfb .hf-oop3-tf .r{ display:grid; grid-template-columns:minmax(0,1fr) auto; gap:4px 8px; align-items:center; border-bottom:1px dotted var(--faint); padding-bottom:7px; }
.hfb .hf-oop3-tf .r p{ margin:0; font:600 14px/1.32 var(--body); color:var(--ink); } .hfb .hf-oop3-tf .r small{ display:block; font:600 12.5px/1.3 var(--body); color:var(--graphite); } .hfb .hf-oop3-tf .b{ display:flex; gap:5px; }
.hfb .hf-oop3-tf button{ width:38px; height:34px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); font:800 14px/1 var(--body); cursor:pointer; } .hfb .hf-oop3-tf button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-oop3-tf button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-oop3-why{ margin:9px 0 0; min-height:76px; font-size:13.5px; line-height:1.38; color:var(--ink); background:var(--hf-grey); border-radius:6px; padding:7px 9px; } .hf-ar .hf-oop3-why{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-oop3-q{ margin:0; direction:ltr; text-align:left; font:600 14px/1.36 var(--body); color:var(--ink); }
.hfb .hf-oop3-tr{ display:grid; gap:7px; } .hfb .hf-oop3-tr .cd{ direction:ltr; text-align:left; font:500 13px/1.36 var(--mono); font-variant-ligatures:none; white-space:pre; overflow:hidden; border:1.5px solid var(--hf-line); border-radius:6px; padding:5px 0; background:var(--paper); color:var(--ink); } .hfb .hf-oop3-tr .cd > div{ padding:0 7px; border-left:4px solid transparent; min-height:1.36em; } .hfb .hf-oop3-tr .cd > div.cu{ border-color:var(--hf-k); background:color-mix(in srgb, var(--hf-k) 20%, var(--paper)); font-weight:700; }
.hfb .hf-oop3-tr p.nt{ margin:0; min-height:40px; font-size:14px; line-height:1.36; color:var(--ink); padding-left:9px; border-left:3px solid var(--hf-k); } .hf-ar .hf-oop3-tr p.nt{ font-family:"IBM Plex Sans Arabic", var(--body); font-size:13.5px; line-height:1.55; padding-left:0; border-left:0; padding-right:9px; border-right:3px solid var(--hf-k); }
.hfb .hf-oop3-er button{ display:block; width:100%; text-align:left; font:500 13px/1.3 var(--mono); font-variant-ligatures:none; white-space:pre; overflow:hidden; border:1.3px solid transparent; border-left:4px solid var(--hf-grey2); border-radius:5px; padding:2px 7px; min-height:23px; background:var(--paper); color:var(--ink); cursor:pointer; } .hfb .hf-oop3-er{ display:grid; gap:1px; direction:ltr; } .hfb .hf-oop3-er button.ok{ border-color:var(--ok); font-weight:700; } .hfb .hf-oop3-er button.no{ opacity:.6; border-color:var(--graphite); }
`;
    document.head.appendChild(s);
  }

  const Scr = ({ out, note }) => html`<div className="hf-oop3-scr hf-in"><small>${note || 'Screen'}</small>${out.map((x, i) => html`<div key=${i}>${x}</div>`)}</div>`;
  const Code = ({ lines }) => html`<div className="hf-oop3-c"><${H.K.Code} lines=${lines} /></div>`;

  // several of the doctors' True / False questions together: tap T or F, one place for the reason
  function TrueFalse({ id, qs }) {
    const ar = useAr(), [pick, setPick] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null), L = last == null ? null : qs[last], p = pick[last];
    return html`<div><div className="hf-oop3-tf hf-in">${qs.map(([q], j) => html`<div key=${j} className="r"><p><small className="src">${q.src}</small>${T(q.q)}</p><span className="b">${['T', 'F'].map((x, k) => html`<button key=${x} aria-label=${k ? 'False' : 'True'} aria-pressed=${String(pick[j] === k)} className=${pick[j] == null ? '' : k === q.a ? 'ok' : k === pick[j] ? 'no' : ''} onClick=${() => { if (pick[j] == null) setPick(Object.assign({}, pick, { [j]: k })); setLast(j); }}>${x}</button>`)}</span></div>`)}</div>
      <p className="hf-oop3-why" dir=${ar ? 'rtl' : 'ltr'}>${!L ? (ar ? 'اختار T أو F، والسبب هيظهر هنا.' : 'Tap T or F. The reason appears here.') : T(ar && L[1] && L[1][p] ? L[1][p] : L[0].o[p][1])}</p></div>`;
  }

  // output tracing, one step at a time. steps: [lines, printed line or null, note, Arabic note]; line: everything is printed on one line, so each step gives the whole line
  function Trace({ id, code, steps, line }) {
    const ar = useAr(), [i, setI] = H.K.useSlot(id, 0), s = steps[i], out = steps.slice(0, i + 1).map(x => x[1]).filter(x => x != null).slice(line ? -1 : 0);
    return html`<div className="hf-oop3-tr hf-in"><div className="cd">${code.map((l, j) => html`<div key=${j} className=${[].concat(s[0]).includes(j) ? 'cu' : ''}>${l}</div>`)}</div>
      <p className="nt">${T(ar ? s[3] : s[2])}</p><${Scr} out=${out.length ? out : [' ']} />
      <div className="hf-row"><button className="hf-btn" disabled=${i === 0} aria-label="Previous step" onClick=${() => setI(i - 1)}>${ar ? 'اللي قبلها' : 'Back'}</button><button className="hf-btn solid" disabled=${i === steps.length - 1} aria-label="Next step" onClick=${() => setI(i + 1)}>${ar ? 'الخطوة الجاية' : 'Next step'}</button><span className="hf-score"><bdi dir="ltr">${i + 1} / ${steps.length}</bdi></span></div></div>`;
  }

  // find the errors: tap a line. lines: [text, corrected text or nothing, reason, Arabic reason]
  function Errors({ id, lines }) {
    const ar = useAr(), [got, setGot] = H.K.useSlot(id, []), [last, setLast] = H.K.useSlot(id + ':l', null), all = lines.map((x, j) => x[1] ? j : -1).filter(j => j >= 0), n = got.filter(j => all.includes(j)).length, z = last == null ? null : lines[last];
    return html`<div className="hf-in"><div className="hf-oop3-er">${lines.map((x, j) => html`<button key=${j} className=${got.includes(j) ? (x[1] ? 'ok' : 'no') : ''} onClick=${() => { if (!got.includes(j)) setGot(got.concat(j)); setLast(j); }}>${got.includes(j) && x[1] ? x[1] : x[0]}</button>`)}</div>
      <p className="hf-oop3-why" style=${{ minHeight: '58px' }} dir=${ar ? 'rtl' : 'ltr'}>${z ? (z[1] ? T(ar ? z[3] : z[2]) : ar ? 'السطر ده سليم.' : 'This line is fine.') : ar ? 'اضغط على السطر الغلط، وهيتصلح لوحده.' : 'Tap a wrong line. It corrects itself.'}</p>
      <div className="hf-row" style=${{ marginTop: '6px' }}><button className="hf-btn" onClick=${() => { setGot(all); setLast(all[all.length - 1]); }}>${ar ? 'ورّيني كلهم' : 'Show all'}</button><button className="hf-btn" onClick=${() => { setGot([]); setLast(null); }}>${ar ? 'من الأول' : 'Start again'}</button><span className="hf-score"><bdi dir="ltr">${n} / ${all.length}</bdi></span></div></div>`;
  }

  // the programs of this book: every one was compiled and run, and `o` is its real output
  const C = {
    test: { s: ['class Test {', '  Test( ) { }', '  Test(int x)', '  { System.out.println(x); }', '', '  public static void main(String a[]) {', '    new Test( );', '    new Test(7);', '  }', '}'], o: ['7'] },
    human: { s: ['class Human {', '  String name;', '  int age;', '  Human( ) { name = "X"; }', '', '  public static void main(String a[]) {', '    Human h1 = new Human( );', '    System.out.println(', '      h1.name + " " + h1.age);', '    h1.name = "Ahmed";', '    System.out.println(', '      h1.name + " " + h1.age);', '  }', '}'], o: ['X 0', 'Ahmed 0'] },
    student: { s: ['class Student {', '  String name;  int level;', '  void Student( ) {', '    name = "Emily";', '    level = 1;', '  }', '  public static void main(String a[]) {', '    Student s = new Student( );', '    System.out.println(s.name);', '    System.out.println(s.level);', '    s.Student( );', '    System.out.println(s.name);', '  }', '}'], o: ['null', '0', 'Emily'] },
    over: { s: ['class Human {', '  String name;', '  int age;', '  Human( ) { name = "X"; }', '  Human(String s) { name = s; }', '', '  public static void main(String a[]) {', '    Human h1 = new Human( );', '    Human h2 = new Human("Hassan");', '    System.out.println(h1.name);', '    System.out.println(h2.name);', '    System.out.println(h2.age);', '  }', '}'], o: ['X', 'Hassan', '0'] },
    book: { s: ['class Book {', '  String title;  int pages;', '  Book( )', '  { title = "None"; pages = 1; }', '  Book(String t) { title = t; }', '  Book(String t, int p)', '  { title = t; pages = p; }', '  public static void main(String a[]) {', '    Book x = new Book( );', '    Book y = new Book("Java");', '    Book z = new Book("OOP", 250);', '   System.out.println(x.title+x.pages);', '   System.out.println(y.title+y.pages);', '   System.out.println(z.title+z.pages);', '  }', '}'], o: ['None1', 'Java0', 'OOP250'] },
    city: { s: ['class City {', '  String name;', '  City(String name) { name = name; }', '  public static void main(String a[]) {', '    City c = new City("Cairo");', '    System.out.println(c.name);', '  }', '}'], o: ['null'] },
    city2: { s: ['class City {', '  String name;', '  City(String name)', '  { this.name = name; }', '  public static void main(String a[]) {', '    City c = new City("Cairo");', '    System.out.println(c.name);', '  }', '}'], o: ['Cairo'] },
    my1: { s: ['class MyClass {', '  int x;', '  MyClass( ) { x = 10; }', '  public static void main(String a[]) {', '    MyClass t1 = new MyClass( );', '    MyClass t2 = new MyClass( );', '    System.out.println(t1.x+" "+t2.x);', '  }', '}'], o: ['10 10'] },
    my2: { s: ['class MyClass {', '  int x;', '  MyClass(int i) { x = i; }', '  public static void main(String a[]) {', '    MyClass t1 = new MyClass(10);', '    MyClass t2 = new MyClass(20);', '    System.out.println(t1.x+" "+t2.x);', '  }', '}'], o: ['10 20'] },
    area2: { s: ['class Shapes {', '  double getArea(double r) {', '    return 3.14 * r * r;', '  }', '  double getArea(double length,', '                 double width) {', '    return length * width;', '  }', '  public static void main(String a[]) {', '    Shapes s = new Shapes( );', '    System.out.println(s.getArea(10));', '    System.out.println(s.getArea(4,5));', '  }', '}'], o: ['314.0', '20.0'] },
    shapes: { s: ['class Shapes {', '  float width, height, radius, base;', '  float getArea(float radius) // circle', '  { return 3.14f * radius * radius; }', '  float getArea(float width,', '                float height)', '  { return width * height; } // rect.', '  float getArea(float base,', '       float height, String s)', '  { return 0.5f * base * height; }', '                          // triangle', '  public static void main(String a[]) {', '    Shapes s = new Shapes( );', '    System.out.println(s.getArea(10));', '    System.out.println(s.getArea(4,5));', '    System.out.println(', '      s.getArea(4, 5, "t"));', '  }', '}'], o: ['314.0', '20.0', '10.0'] },
    min: { s: ['class ExampleOverloading {', '  static int minFunction(int n1,', '                         int n2) {', '    if (n1 > n2) return n2;', '    else return n1;', '  }', '  static double minFunction(double n1,', '                           double n2) {', '    if (n1 > n2) return n2;', '    else return n1;', '  }', '  public static void main(String a[]) {', '    int r1 = minFunction(11, 6);', '    double r2 = minFunction(7.3, 9.4);', '    System.out.println(', '      "Minimum = " + r1);', '    System.out.println(', '      "Minimum = " + r2);', '  }', '}'], o: ['Minimum = 6', 'Minimum = 7.3'] },
    rank: { s: ['class Rank {', '  static void methodRankPoints(', '                       double points) {', '    if (points >= 202.5)', '      System.out.println("Rank:A1");', '    else if (points >= 122.4)', '      System.out.println("Rank:A2");', '    else', '      System.out.println("Rank:A3");', '  }', '  public static void main(String a[]) {', '    methodRankPoints(255.7);', '  }', '}'], o: ['Rank:A1'] },
    swap: { s: ['class SwappingExample {', '  static void swapFunction(int a,', '                           int b) {', '    int c = a;', '    a = b;', '    b = c;', '    System.out.println(', '      "Inside: " + a + " " + b);', '  }', '  public static void main(String x[]) {', '    int a = 30;', '    int b = 45;', '    swapFunction(a, b);', '    System.out.println(', '      "After: " + a + " " + b);', '  }', '}'], o: ['Inside: 45 30', 'After: 30 45'] },
    cmd: { s: ['class CommandLine {', '  public static void main(', '                      String args[]) {', '    for (int i=0; i<args.length; i++)', '      System.out.println(', '        "args[" + i + "]: " + args[i]);', '  }', '}'], args: 'this is a command line 200 -100', o: ['args[0]: this', 'args[1]: is', 'args[2]: a', 'args[3]: command', 'args[4]: line', 'args[5]: 200', 'args[6]: -100'] },
    max: { s: ['class VarargsDemo {', '  static void printMax(', '                double... numbers) {', '    if (numbers.length == 0) {', '      System.out.println(', '        "No argument passed");', '      return;', '    }', '    double result = numbers[0];', '    for (int i=1; i<numbers.length;i++)', '      if (numbers[i] > result)', '        result = numbers[i];', '    System.out.println(', '      "The max value is " + result);', '  }', '  public static void main(String a[]) {', '    printMax(34, 3, 3, 2, 56.5);', '    printMax(new double[]{1, 2, 3});', '    printMax( );', '  }', '}'], o: ['The max value is 56.5', 'The max value is 3.0', 'No argument passed'] },
    fact: { s: ['class Factorial {', '  int fact(int n) {', '    int result;', '    if (n == 1) return 1;', '    result = fact(n - 1) * n;', '    return result;', '  }', '}', 'class Recursion {', '  public static void main(String a[]) {', '    Factorial f = new Factorial( );', '    System.out.println(f.fact(3));', '    System.out.println(f.fact(4));', '    System.out.println(f.fact(5));', '  }', '}'], o: ['6', '24', '120'], main: 'Recursion' },
    arr: { s: ['class RecTest {', '  int values[];', '  RecTest(int i)', '  { values = new int[i]; }', '  void printArray(int i) {', '    if (i == 0) return;', '    else printArray(i - 1);', '    System.out.println("[" + (i-1)', '                + "] " + values[i-1]);', '  }', '}', 'class Recursion2 {', '  public static void main(String a[]) {', '    RecTest ob = new RecTest(10);', '    for (int i=0; i<10; i++)', '      ob.values[i] = i;', '    ob.printArray(10);', '  }', '}'], o: ['[0] 0', '[1] 1', '[2] 2', '[3] 3', '[4] 4', '[5] 5', '[6] 6', '[7] 7', '[8] 8', '[9] 9'], main: 'Recursion2' },
    laptop: { s: ['class Laptop {', '  String brand, owner;', '  double price, discount;', '  Laptop( ) { brand = "HP"; }', '  Laptop(String s) { owner = s; }', '  double get_final(double p,', '                   double d) {', '    return p - d;', '  }', '  public static void main(String a[]) {', '    Laptop p1 = new Laptop( );', '    Laptop p2 = new Laptop("Mona");', '    System.out.println(p1.brand);', '    System.out.println(p2.owner);', '    System.out.println(', '      p1.get_final(15000, 1500));', '  }', '}'], o: ['HP', 'Mona', '13500.0'] },
    stud: { s: ['class Student {', '  String name, department;', '  double GPA, age;', '  Student( ) { department = "CS"; }', '  Student(String s) { name = s; }', '  double get_GPA(double hours,', '                 double subjects) {', '    return hours / subjects;', '  }', '  public static void main(String a[]) {', '    Student s1 = new Student( );', '    Student s2 = new Student("Ahmed");', '    s1.GPA = s1.get_GPA(18, 5);', '    System.out.println(s1.department);', '    System.out.println(s2.name);', '    System.out.println(s1.GPA);', '  }', '}'], o: ['CS', 'Ahmed', '3.6'] },
    books: { s: ['class Books {', '  String title, id, author;', '  double price;', '  Books( ) { title = "Science"; }', '  Books(String s) { author = s; }', '  double get_price(double delivery,', '                   double price) {', '    return delivery + price;', '  }', '  public static void main(String a[]) {', '    Books b1 = new Books( );', '    Books b2 = new Books("Ahmed");', '    b1.price = 100;', '    System.out.println(b1.title);', '    System.out.println(b2.author);', '    System.out.println(', '      b1.get_price(20, b1.price));', '  }', '} // Science, Ahmed, 120.0'], o: ['Science', 'Ahmed', '120.0'] },
    car: { s: ['class Car {', '  String model, color;', '  double price, horsepower;', '  Car( ) { }', '  Car(String s) { color = s; }', '  double calc_acc(double speed,', '                  double time) {', '    return speed / time;', '  }', '  public static void main(String a[]) {', '    Car c1 = new Car("red");', '    System.out.println(c1.color);', '    System.out.println(', '      c1.calc_acc(100, 8));', '  }', '} // red, 12.5'], o: ['red', '12.5'] },
    stud2: { s: ['class Student {', '  String name, address;', '  int id, level;', '  Student( ) { }', '  Student(int L) { level = L; }', '  double calc_GPA(double marks,', '                 double num_subjects) {', '    return marks / num_subjects;', '  }', '  public static void main(String a[]) {', '    Student s1 = new Student(1);', '    System.out.println(s1.level);', '    System.out.println(', '      s1.calc_GPA(17, 5));', '  }', '} // 1, 3.4'], o: ['1', '3.4'] },
    player: { s: ['class Player {', '  String name;', '  int goals;', '  Player(String s) { name = s; }', '  int addGoals(int g) {', '    goals = goals + g; return goals; }', '  public static void main(String a[]) {', '    Player p = new Player("Omar");', '    p.addGoals(3);', '    System.out.println(p.goals);', '  }', '}'], o: ['3'] }
  };

  H.chapters.oop[3] = {
    title: 'Constructors and Method Overloading', kicker: 'Chapter 3', run: 'constructors, overloading',
    ar: { title: 'الـ constructors والـ method overloading', kicker: 'الفصل 3', run: 'الـ constructors والـ overloading' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 3), arL = (window.AR && window.AR.oop && window.AR.oop.lectures && window.AR.oop.lectures[3]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without)
      const find = (re, src) => lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src);
      const ask = (id, re, src) => { const i = find(re, src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => html`<div className="hf-oop3-snug">${ask(id, re, false)}</div>`, PQ = t('Practice question', 'سؤال تدريب');
      const tf = (id, res) => html`<${TrueFalse} id=${id} qs=${res.map(re => { const i = find(re, true); return [lec.quiz[i], arQ[i]]; })} />`;
      const secs = lec.notes.map((s, i) => (A && arL.notes && arL.notes[i] && arL.notes[i].h) || s.h);
      let secWas = -1;
      const page = (el, sec) => { const go = typeof sec === 'number' && sec !== secWas; if (go) secWas = sec; return { el, sec: typeof sec === 'number' ? (go ? secs[sec] : undefined) : sec }; };
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const Q = s => html`<p className="hf-oop3-q">${T(s)}</p>`;
      const OL = ({ items, from = 1 }) => html`<ol className="hf-oop3-ol hf-in">${items.map((x, i) => html`<li key=${i}><i>${i + from}</i>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows, ltr }) => html`<div className="hf-oop3-tb hf-in" dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-oop3-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      const Prog = ({ p, from = 0, to }) => html`<${Code} lines=${C[p].s.slice(from, to)} />`, Out = ({ p }) => html`<${Scr} out=${C[p].o} />`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You buy a new phone. Before you touch it, somebody already gave it a language, a date and a name. Who does that job for a Java object, and <b>when</b>?', 'اشتريت موبايل جديد. قبل ما تلمسه، حد كان حاطط فيه لغة وتاريخ واسم. مين بيعمل الشغلانة دي للـ object في Java، و<b>إمتى</b>؟')}</${Box}>
          <${Reveal} id="b0">${S('The <b>constructor</b>, at the very moment of <b>new</b>. That is the first half of this chapter.', 'اللي بيعملها هو الـ <b>constructor</b>، في نفس لحظة <b>new</b>. وده النص الأول من الفصل.')}</${Reveal}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Trace on paper</b> before you open an answer.', '<b>اعمل trace على ورقة</b> قبل ما تفتح الإجابة.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('True, but not on the slides, or the slide has a mistake.', 'معلومة صح بس مش في السلايدز، أو السلايد فيه غلطة.')}</span></div>
          </div>
          ${S('To save room we write <code>main(String a[])</code>. In the exam write <code>public static void main(String args[])</code>: only the name differs.', 'عشان المساحة بنكتب <code>main(String a[])</code>. في الامتحان اكتب <code>public static void main(String args[])</code>، والفرق في الاسم بس.')}`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open"><div className="hf-chap"><span className="n">3</span><span className="t">${t('constructors, overloading, memory, recursion', 'الـ constructors والـ overloading والـ memory')}</span></div></div>
          <${H1}>${t('Born ready', 'مولود جاهز')}</${H1}>
          <${Talk} who="dev">${X('I wrote <code>new Human( )</code>. Why does it have parentheses? I am not calling a method!', 'أنا كتبت <code>new Human( )</code>. ليه فيها أقواس؟ أنا مش بنادي على method!')}</${Talk}>
          <${Talk} who="cpu" flip=${true}>${X('You are. You call the <b>constructor</b>. I run it once for every new.', 'لأ بتنادي. بتنادي على الـ <b>constructor</b>، وأنا بشغّله مرة مع كل new.')}</${Talk}>
          <${Box} kind="exam" title=${t('Why this chapter pays', 'الفصل ده بيجيب درجات')}>${S('All five midterms we have ask for a class <b>with a constructor</b> (6 marks), and "define method overloading" came for <b>4 marks</b> in both 2023/24 forms.', 'الخمس midterms اللي معانا كلهم طالبين class <b>فيه constructor</b> (6 درجات)، وتعريف الـ method overloading جه بـ <b>4 درجات</b> في النموذجين بتوع <bdi dir="ltr">2023/24</bdi>.')}</${Box}>`, 0),

        page(html`
          <${H2}>${t('A method with the name of the class', 'الـ method اللي اسمها اسم الـ class')}</${H2}>
          <${Def}>${X('A <b>constructor</b> is a <b>method (function) with the same name of the class</b>.', 'الـ <b>constructor</b> هو <b>method اسمها نفس اسم الـ class</b>.')}</${Def}>
          <${Prog} p="test" />
          <${Out} p="test" />
          ${S('It may receive <b>none or any number</b> of parameters, as any method. Here <code>new Test( )</code> prints nothing and <code>new Test(7)</code> prints 7.', 'ممكن ياخد <b>ولا parameter أو أي عدد</b>، زي أي method. هنا <code>new Test( )</code> مطبعتش حاجة، و <code>new Test(7)</code> طبعت 7.')}`, 0),

        page(html`
          <${H2}>${t('Spot the constructor', 'طلّع الـ constructor')}</${H2}>
          ${S('Two signs: (1) its name is <b>exactly</b> the class name, same capital letters; (2) <b>nothing</b> stands between the access modifier and the name, not even void.', 'ليه علامتين: (1) اسمه هو اسم الـ class <b>بالظبط</b>، بنفس الحروف الكبيرة. (2) <b>مفيش حاجة</b> بين الـ access modifier والاسم، ولا حتى void.')}
          <${Code} lines=${['class Exam {', '  Exam( ) { }       // constructor', '  void Exam( ) { }  // a method', '}']} />`, 0),

        page(html`
          <${Box} kind="pencil">${S('We are inside <code>class Exam</code>. Constructor (C) or not (N)?', 'إحنا جوه <code>class Exam</code>. ده constructor (C) ولا لأ (N)؟')}
            <${Sort} id="spot" bins=${[['C', t('constructor', 'constructor')], ['N', t('not a constructor', 'مش constructor')]]} items=${[['<code>public Exam( ) { }</code>', 0], ['<code>public void Exam( ) { }</code>', 1], ['<code>Exam(int i) { }</code>', 0], ['<code>exam( ) { }</code>', 1], ['<code>int Exam(int i) { return i; }</code>', 1], ['<code>Exam(int i, String s) { }</code>', 0]]} /></${Box}>
          <${Hand}>${t('exam( ) does not even compile', 'السطر الرابع مش بيعمل compile أصلًا')}</${Hand}>`, 0),

        page(html`<div className="hf-oop3-snug"><${Box} kind="exam">${mq('q-exam', /^In class Exam/)}${mq('q-test', /^In class Test/)}</${Box}></div>`, 0),

        page(html`
          <${H2}>${t('Nobody wrote it, and it is there', 'محدش كتبه، ومع ذلك موجود')}</${H2}>
          <${P}>${X('A constructor is <b>created automatically even when it is not written</b>. So writing one is your choice.', 'الـ constructor <b>بيتعمل لوحده حتى لو مكتبتوش</b>. يعني كتابته اختيارك.')}</${P}>
          <${TB} cols="1fr 74px" rows=${A ? [['السؤال', 'الإجابة'], ['لازم <b>تكتب</b> constructor عشان تعمل class؟', 'لأ'], ['لازم <b>تكتب</b> constructor عشان تعمل object؟', 'لأ'], ['لازم <b>تنادي</b> الـ constructor عشان تعمل object؟', 'أيوه']] : [['Question', 'Answer'], ['Must you <b>create</b> (write) one to create a class?', 'No'], ['Must you <b>create</b> one to create an object?', 'No'], ['Must you <b>call</b> one to create an object?', 'Yes']]} />
          <${Box} kind="watch">${S('The exam changes only one verb. <b>create</b> the constructor: not needed. <b>call</b> the constructor: needed.', 'الامتحان بيغيّر الفعل بس. لو قال <b>create</b> يبقى مش لازم، ولو قال <b>call</b> يبقى لازم.')}</${Box}>
          <${Talk} who="compiler">${X('You forgot the constructor? Relax. I put one in for you.', 'نسيت الـ constructor؟ ولا يهمك، أنا حطيت واحد مكانك.')}</${Talk}>`, 0),

        page(html`<${Box} kind="exam">${tf('tf1', [/it is your choice to create/, /^In order to create a class, you must/, /^In order to create an object, you must create/])}</${Box}>`, 0),
        page(html`<${Box} kind="exam">${tf('tf2', [/^When you create a class in java, you must/, /there is no need to call the constructor/, /you must call the constructor/])}</${Box}>`, 0),

        page(html`
          <${H2}>${t('What is it good for?', 'بيفيدنا في إيه؟')}</${H2}>
          <${Two} a=${A ? ['1. نعمل object', 'سطر واحد فيه new واسم الـ constructor والأقواس.'] : ['1. Create an object', 'One line: new, the constructor name, the parentheses.']} b=${A ? ['2. ندي قيم ابتدائية', 'الـ attributes بتاخد أول قيمة ليها جواه.'] : ['2. Initialize attributes', 'Inside it the attributes get their first values.']} />
          <${Code} lines=${['Test t = new Test( );']} />
          ${S('Three things after the <code>=</code>: the word <b>new</b>, the <b>constructor name</b>, the <b>parentheses</b>. Forget one and it is an error:', 'بعد علامة <code>=</code> فيه 3 حاجات: كلمة <b>new</b> و<b>اسم الـ constructor</b> و<b>الأقواس</b>. لو نسيت واحدة يبقى error:')}
          <${Code} lines=${['Test t = Test( );   // no new', 'Test t = new Test;  // no ( )']} />
          <${Grow} /><${Hand} red=${true}>${t('both lines are wrong', 'السطرين غلط')}</${Hand}>`, 1),

        page(html`<div className="hf-oop3-snug"><${Box} kind="exam">${mq('q-used', /^Constructors are used to do/)}<${Gap} h=${10} />${mq('q-init', /^Initialization of attributes internally is the responsibility of\s*$/)}</${Box}></div>`, 1),

        page(html`
          <${H2}>${t('The word that kills a constructor', 'الكلمة اللي بتموّت الـ constructor')}</${H2}>
          <${Fig} name="oo-voidtrap" />`, 1),

        page(html`
          <${Def}>${X('A constructor can <b>NOT</b> have a return type. With a return type it becomes an <b>ordinary (regular) method</b>. <b>void counts as a return type.</b>', 'الـ constructor <b>ملوش return type</b>. لو كتبت له نوع بيبقى <b>method عادية</b>. و<b>كلمة void محسوبة return type</b>.')}</${Def}>
          <${Box} kind="watch">${S('In a "find the errors" question the void line <b>compiles</b>. It is not a compile error, but it changes the output. Write: <i>"with void it is a regular method, so it is not called by new"</i>.', 'في سؤال الأخطاء سطر الـ void <b>بيعمل compile</b>. مش compile error، بس بيغيّر الناتج. اكتب: <span class="ltr">"with void it is a regular method, so it is not called by new"</span>')}</${Box}>
          <${Hand} red=${true}>${t('void is a return type. Say it three times.', 'كلمة void هي return type. قولها تلات مرات.')}</${Hand}>`, 1),

        page(html`<div className="hf-oop3-snug"><${Box} kind="exam">${mq('q-named', /^When a method is named with the same name/)}<${Gap} h=${10} />${mq('q-init2', /^Initialization of attributes internally is the responsibility of…/)}</${Box}></div>`, 1),

        page(html`<${Box} kind="exam">${tf('tf3', [/^A constructor is a method with the same name of the class that has a void/, /^A constructor must not have a return type/, /^Constructor is a method with the same name of class, it may receive/])}</${Box}>`, 1),

        page(html`
          <${H2}>${t('Meet h1', 'اتعرف على h1')}</${H2}>
          <${Prog} p="human" />
          <${Out} p="human" />
          ${S('Any object created with this constructor will be with <b>name = X</b>. Nobody gave age a value, so it holds the default 0.', 'أي object يتعمل بالـ constructor ده هيبقى <b>اسمه X</b>. والـ age محدش إداله قيمة ففضل صفر.')}`, 2),

        page(html`
          <${H2}>${t('Watch it happen in memory', 'شوفها وهي بتحصل في الـ memory')}</${H2}>
          <${Fig} name="oo-human" />`, 2),

        page(html`
          <${Box} kind="pencil">${S('How many times does the word <b>made</b> appear?', 'كلمة <b>made</b> هتتطبع كام مرة؟')}
            <${Code} lines=${['class Cup {', '  Cup( )', '  { System.out.print("made "); }', '  Cup(int n)', '  { System.out.print("made "); }', '  public static void main(String a[])', '  {', '    Cup x = new Cup( );', '    Cup y = new Cup(3);', '    Cup z;', '    Cup w = x;', '  }', '}']} />
            <${Gap} /><${Reveal} id="cup">${S('<b>Twice.</b> A constructor runs once for each <b>new</b>. z has no object, and w is a second name for the object of x.', '<b>مرتين.</b> الـ constructor بيشتغل مرة مع كل <b>new</b>. الـ z ملهاش object، والـ w اسم تاني لنفس الـ object بتاع x.')}</${Reveal}></${Box}>
          <${Hand}>${t('count the word new, not the variables', 'عد كلمة new، مش المتغيرات')}</${Hand}>`, 2),

        page(html`
          <${H2}>${t('More than one way to be born', 'أكتر من طريقة للولادة')}</${H2}>
          <${Def}>${X('<b>Constructor overloading</b>: more than one constructor in the same class, with <b>different parameters</b>.', 'الـ <b>constructor overloading</b>: أكتر من constructor في نفس الـ class، بـ <b>parameters مختلفة</b>.')}</${Def}>
          <${Prog} p="over" />
          <${Out} p="over" />`, 3),

        page(html`
          <${TB} cols="1.35fr 1.1fr 66px 40px" ltr=${true} rows=${[['Creation line', 'Runs', 'name', 'age'], ['<code>new Human( )</code>', 'Human( )', 'X', '0'], ['<code>new Human( "Hassan")</code>', 'Human( String s)', 'Hassan', '0']]} />
          <${P}>${X('Java chooses by the <b>arguments</b>: empty parentheses match <code>Human( )</code>, a String matches <code>Human(String s)</code>. h1 and h2 are two separate objects.', 'اختيار Java على حسب <b>اللي بين القوسين</b>: الفاضي يروح لـ <code>Human( )</code>، والـ String يروح لـ <code>Human(String s)</code>. و h1 و h2 اتنين objects منفصلين.')}</${P}>
          <${Hand}>${t('the parentheses choose the constructor', 'اللي بين القوسين هو اللي بيختار')}</${Hand}>`, 3),

        page(html`
          <${P}>${X('It allows programmers to create objects of the same class with <b>different initializations</b>. Learn this sentence:', 'فايدته إنك تعمل objects من نفس الـ class <b>بقيم ابتدائية مختلفة</b>. احفظ الجملة دي:')}</${P}>
          <${Box} kind="exam">${tf('tf4', [/^Constructor overloading allows programmers/, /^Constructor overloading allows creation/])}</${Box}>`, 3),

        page(html`
          <${H2}>${t('Who answers this call?', 'مين هيرد على النداء ده؟')}</${H2}>
          <${Fig} name="oo-ctorpick" />`, 3),

        page(html`
          <${H2}>${t('Trace: three books', 'تتبع: تلات كتب')}</${H2}>
          <${Trace} id="tr-bk" code=${C.book.s.slice(1, 14)} steps=${[
            [[7, 1, 2], null, 'Empty parentheses: <code>Book( )</code>. title = None, pages = 1.', 'القوس فاضي: <code>Book( )</code>. الـ title بـ None والـ pages بـ 1.'],
            [[8, 3], null, 'One String: <code>Book(String t)</code>. It does not touch pages.', 'قيمة String واحدة: <code>Book(String t)</code>. وده مبيلمسش الـ pages.'],
            [[9, 4, 5], null, 'A String and an int: both are stored.', 'قيمة String و int: الاتنين اتخزنوا.'],
            [10, 'None1', 'The + glues the String and the number.', 'علامة الجمع لزقت الـ String في الرقم.'],
            [11, 'Java0', 'pages was never set, so it is the default <b>0</b>.', 'الـ pages محدش إداها قيمة، فهي <b>صفر</b>.'],
            [12, 'OOP250', 'Three objects, three constructors.', 'تلاتة objects، بتلاتة constructors.']]} />`, 3),

        page(html`
          <${H2}>${t('this: when an object says "me"', 'كلمة this يعني "أنا"')}</${H2}>
          <${Prog} p="city" />
          <${Hand} red=${true}>${t('It prints null! ‡', 'الناتج null ‡!')}</${Hand}>
          ${S('Both names are the same, so inside the constructor <code>name</code> means the <b>parameter</b>. The line copies the parameter into itself.', 'الاسمين زي بعض، فجوه الـ constructor كلمة <code>name</code> معناها <b>الـ parameter</b>. يعني السطر بينسخ الـ parameter في نفسه.')}
          <${Code} lines=${['{ this.name = name; }  // prints Cairo']} />
          <${Talk} who="proc">${X('<b>this</b> means me, the object being made. <code>this.name</code> is <b>my</b> name. The other one is what you passed.', 'كلمة <b>this</b> يعني أنا، الـ object اللي بيتعمل. و <code>this.name</code> يعني اسمي <b>أنا</b>. والتاني هو اللي إنت بعته.')}</${Talk}>`, 3),

        page(html`
          <${H2}>${t('The default constructor', 'الـ default constructor')}</${H2}>
          <${P}>${X('<b>All classes have constructors</b>, whether you define one or not, because Java <b>automatically provides a default constructor</b>.', '<b>كل class ليه constructor</b>، سواء كتبته أو لأ، لأن Java <b>بتعمل default constructor لوحدها</b>.')}</${P}>
          ${S('<b>Its purpose:</b> it provides the <b>default values</b> to the objects. The book says "zero"; exactly ‡:', '<b>وظيفته:</b> يدي الـ object <b>القيم الـ default</b>. الكتاب بيقول صفر، وبالتفصيل ‡:')}
          <${TB} cols="1fr 1fr" ltr=${true} rows=${[['Type', 'Default'], ['int', '0'], ['float, double', '0.0'], ['boolean', 'false'], ['String, other objects', 'null']]} />
          <${Box} kind="watch">${S('The compiler creates it <b>only if there is no constructor in the class</b>. Define your own, and the default one is no longer used.', 'بيتعمل <b>بس لو الـ class مفيهوش أي constructor</b>. أول ما تكتب واحد، الـ default بيختفي.')}</${Box}>`, 4),

        page(html`<${H2}>${t('When does Java make it?', 'إمتى Java بتعمله؟')}</${H2}><${Fig} name="oo-defctor" />`, 4),

        page(html`
          <${H2}>${t('The famous error', 'أشهر غلطة')}</${H2}>
          <${Errors} id="er-car" lines=${[['class Car {'], ['  String color;'], ['  Car(String s) { color = s; }'], ['  public static void main(String a[]) {'], ['    Car c1 = new Car("red");'], ['    Car c2 = new Car( );', '    Car c2 = new Car("blue");', 'Car(String s) is written, so Java does <b>not</b> make <code>Car( )</code>.', 'فيه <code>Car(String s)</code> مكتوب، فـ Java <b>معملتش</b> <code>Car( )</code>.'], ['  }'], ['}']]} />
          ${S('<b>Two corrections:</b> pass a String, as here, or add <code>Car( ) { }</code> to the class.', '<b>ليها حلين:</b> تبعت String زي هنا، أو تضيف <code>Car( ) { }</code> في الـ class.')}
          <${Hand}>${t('you wrote one? Java adds nothing', 'كتبت واحد؟ يبقى Java مش هتضيف حاجة')}</${Hand}>`, 4),

        page(html`
          <${H2}>${t('One value for all, or one each', 'قيمة للكل، ولا لكل واحد قيمته')}</${H2}>
          <${Code} lines=${['MyClass( ) { x = 10; }', '// t1 and t2 made by new MyClass( )']} /><${Out} p="my1" />
          <${Code} lines=${['MyClass(int i) { x = i; }', '// new MyClass(10), new MyClass(20)']} /><${Out} p="my2" />
          ${S('These are the two examples of the book: <code>t1.x+" "+t2.x</code>. A parameter lets every object start with its own value.', 'دول مثالين الكتاب، والطباعة <code>t1.x+" "+t2.x</code>. الـ parameter بيخلي كل object يبدأ بقيمته هو.')}
          <${Box} kind="exam" title=${t('Exam language', 'لغة الامتحان')}>${S('In a question, "the <b>default constructor</b> should set department to CS" means the one <b>without parameters, written by you</b>: <code>Student( ) { department = "CS"; }</code>', 'في السؤال ممكن يقصدوا بالـ <b>default constructor</b> اللي <b>من غير parameters وإنت اللي بتكتبه</b>: <code>Student( ) { department = "CS"; }</code>')}</${Box}>`, 4),

        page(html`
          <${H2}>${t('What it can and cannot do', 'ينفع معاه إيه ومينفعش إيه')}</${H2}>
          <${TB} cols="1fr 118px" rows=${A ? [['الـ constructor...', 'الإجابة'], ['اسمه اسم الـ class', 'أيوه'], ['ليه return type (و void كمان)', 'لأ'], ['بياخد parameters', 'أي عدد، أو ولا واحد'], ['يتعمله <b>overload</b>', 'أيوه'], ['يتعمله <b>override</b> أو يتورث', 'لأ'], ['يبقى final', 'لأ'], ['يبقى static ‡', 'لأ'], ['يبقى private', 'لأ (إجابة المادة) ‡']] : [['A constructor...', 'Answer'], ['has the name of the class', 'yes'], ['has a return type (void too)', 'no'], ['receives parameters', 'none or any number'], ['is <b>overloaded</b>', 'yes'], ['is <b>overridden</b> or inherited', 'no'], ['is final', 'no'], ['is static ‡', 'no'], ['is private', 'no (course answer) ‡']]} />
          <${Box} kind="watch">${S('<b>private:</b> the sheet marks it False and its error table says "Constructors cannot be private". Real Java accepts it; it only stops <b>other classes</b> from calling it ‡. In the exam answer as the course does.', '<b>الـ private:</b> الـ sheet معلم عليها False. في Java الحقيقية بيعمل compile، بس بيمنع <b>أي class تاني</b> يناديه ‡. في الامتحان جاوب زي المادة.')}</${Box}>`, 5),

        page(html`
          <${Interview} title=${t('An interview with the constructor', 'لقاء مع الـ constructor')} sub=${t('Every question here is in Essay 1 of the revision sheet', 'كل سؤال هنا موجود في Essay 1 في الـ revision sheet')} lines=${A ? [['إحنا', 'مين حضرتك؟'], ['هو', 'أنا زي الـ method، بجهز حالة الـ object. اسمي اسم الـ class، وبشتغل وقت ما الـ object يتعمل.'], ['إحنا', 'بترجّع قيمة؟'], ['هو', 'مبرجعش قيمة، بس <b>برجّع object</b>: الـ current instance.'], ['إحنا', 'ولادك بيورثوك؟'], ['هو', '<b>لأ</b>. وعشان كده محدش يقدر يعملي override. وكمان اسم الابن غير اسمي.'], ['إحنا', 'تنفع تبقى final؟'], ['هو', '<b>لأ</b>، ده compile error.'], ['إحنا', 'طب وأخوك الـ default؟'], ['هو', 'بيدي القيم الـ default، وبييجي بس لو مفيش حد مننا في الـ class.']] : [['We', 'Who are you?'], ['He', 'I am like a method, used to initialize the state of an object. I have the name of the class, and I am invoked at the time of object creation.'], ['We', 'Do you return a value?'], ['He', 'No value. But I <b>return an object</b>: the current instance.'], ['We', 'Do your children inherit you?'], ['He', '<b>No.</b> So nobody can override me. The child has another name anyway.'], ['We', 'Can you be final?'], ['He', '<b>No.</b> That is a compile error.'], ['We', 'And your brother, the default one?'], ['He', 'He provides the default values, and he comes only if none of us is in the class.']]} />`, 5),

        page(html`<div className="hf-oop3-snug"><${Box} kind="exam">${mq('q-cannot', /^Constructors cannot be/)}<${Gap} h=${10} />${mq('q-can', /^Constructors can be\s*$/)}</${Box}></div>`, 5),
        page(html`<div className="hf-oop3-snug"><${Box} kind="exam">${mq('q-cannot2', /^A constructor cannot be/)}<${Gap} h=${10} />${mq('q-can2', /^A constructor can be/)}</${Box}></div>`, 5),
        page(html`<${Box} kind="exam">${tf('tf5', [/^A constructor does not return a value/, /^Constructors can be private/, /^Constructors can be overridden/])}</${Box}>`, 5),

        page(html`
          <${H2}>${t('One name, many methods', 'اسم واحد، وكذا method')}</${H2}>
          <${Box} kind="exam" title=${t('Midterm 2023/24, forms A and B: 4 marks', 'امتحان midterm 2023/24، النموذجين: 4 درجات')}>${Q('Define method overloading. Give examples in Java.')}</${Box}>
          <${Def}>${X('<b>Method overloading</b> is defining more than one method with these conditions:', 'الـ <b>method overloading</b> هو تعريف أكتر من method بالشروط دي:')}</${Def}>
          <${OL} items=${A ? ['الـ methods ليها <b>نفس الاسم</b> (same name)', 'الـ <b>parameters مختلفة</b>: في النوع أو العدد أو الاتنين (type, number or both)', 'كلهم <b>جوه نفس الـ class</b> (within the same class)'] : ['Methods with the <b>same name</b>', 'Methods with <b>different parameters</b> (type, number or both)', 'Methods are defined <b>within the same class</b>']} />
          ${S('The slide shows it with constructors:', 'السلايد موضحاها بالـ constructors:')}
          <${Code} lines=${['Test( ) { }', 'Test(int x) { }', 'Test(int x, String s) { }']} />
          <${Hand}>${t('constructor overloading is the same idea', 'الـ constructor overloading نفس الفكرة')}</${Hand}>`, 6),

        page(html`
          <${H2}>${t('The example for your answer', 'المثال اللي تكتبه في الإجابة')}</${H2}>
          <${Prog} p="area2" /><${Out} p="area2" />
          <${Box} kind="watch">${S('The printed key names the parameter radius and then uses r: that does not compile. Use <b>one</b> name.', 'الـ key المطبوع مسمي الـ parameter باسم radius وبيستخدم r جوه، وده مش بيعمل compile. استخدم اسم <b>واحد</b>.')}</${Box}>`, 6),

        page(html`<${H2}>${t('Overloading or not?', 'دي overloading ولا لأ؟')}</${H2}><${Fig} name="oo-overtest" />`, 6),

        page(html`
          <${H2}>${t('Only the list counts', 'العبرة بالـ parameters بس')}</${H2}>
          <${TB} cols="1.05fr 1.2fr 108px" rows=${[[t('First', 'الأولى'), t('Second', 'التانية'), t('Overloading?', 'overloading؟')], ['<code>f(int a)</code>', '<code>f(double a)</code>', t('yes, type', 'أيوه، النوع')], ['<code>f(int a)</code>', '<code>f(int a, int b)</code>', t('yes, number', 'أيوه، العدد')], ['<code>f(int a, String s)</code>', '<code>f(String s, int a)</code>', t('yes, order', 'أيوه، الترتيب')], ['<code>int f(int a)</code>', '<code>double f(int a)</code>', t('no: error', 'لأ، error')], ['<code>f(int a)</code>', '<code>f(int b)</code>', t('no: error', 'لأ، error')], ['<code>f(int a)</code>', '<code>g(int a, int b)</code>', t('no: other name', 'لأ، اسم تاني')]]} />
          <${Box} kind="watch">${S('<b>Return type alone is not enough:</b> <code>int area(int r)</code> with <code>double area(int r)</code> gives "method area(int) is already defined". Sheet Essay 12 says overloading can be with "different return types": true only when the <b>parameters differ too</b> ‡.', '<b>الـ return type لوحده مش كفاية:</b> <code>int area(int r)</code> مع <code>double area(int r)</code> بيطلع compile error إنها متعرفة قبل كده. إجابة Essay 12 في الـ sheet بتقول ممكن يختلف، وده صح بس لو <b>الـ parameters اختلفت كمان</b> ‡.')}</${Box}>`, 6),

        page(html`<div className="hf-oop3-snug"><${Box} kind="exam">${mq('q-two', /^When two methods with the same name/)}${mq('q-mine', /can be overloaded by the following/)}</${Box}></div>`, 6),

        page(html`
          <${Dumb} qa=${A ? [['إيه علاقة الـ overloading بالـ polymorphism؟', 'الـ overloading <b>مثال على الـ polymorphism</b>، وده بيتكرر في الـ sheet.'], ['وفايدته إيه؟', 'البرنامج بيبقى أسهل في القراية: اسم واحد لنفس الشغلانة على بيانات مختلفة.']] : [['What has it to do with polymorphism?', 'Overloading is an <b>example of polymorphism</b>. The sheet asks it twice.'], ['What is the gain?', 'The program is readable: one name for the same job on different data.']]} />
          <${H3}>${t('And if no list fits exactly?', 'ولو مفيش نوع مطابق؟')}</${H3}>
          <${P}>${X('Java may <b>widen</b> int to double: with only <code>f(double x)</code>, the call <code>f(4)</code> works and x is 4.0. The opposite is an error: a double is not put into an int parameter ‡.', 'الـ int ممكن <b>يتوسع</b> لـ double: لو عندنا <code>f(double x)</code> بس، النداء <code>f(4)</code> شغال والـ x بـ 4.0. العكس error: الـ double ميدخلش في parameter نوعه int ‡.')}</${P}>
          <${Hand}>${t('int into double: fine. double into int: no', 'الـ int يدخل في double، والعكس لأ')}</${Hand}>`, 6),

        page(html`
          <${Box} kind="exam" title=${t('Revision sheet, Essay 7', 'الـ Revision sheet، سؤال Essay 7')}>${Q('Create a class named Shapes containing width, height, radius and base as float numbers. The class should have three methods named float getArea( ), to calculate and return the area of a rectangle, a triangle and a circle. Show different parameters of the three versions and state with reasons which characteristic(s) of OOP is/are achieved.')}</${Box}>
          <${Box} kind="brain">${S('A circle needs one float. A rectangle needs two. A triangle needs two as well. What is the problem?', 'الدايرة محتاجة رقم، والمستطيل رقمين، والمثلث رقمين برضه. فين المشكلة؟')}
            <${Reveal} id="tri">${S('Rectangle and triangle would be <b>the same method</b>: compile error. So the triangle takes an extra <b>String</b>, only to make its list different.', 'المستطيل والمثلث هيبقوا <b>نفس الـ method</b> ويطلع compile error. عشان كده المثلث بياخد <b>String</b> زيادة، بس عشان الـ parameters تختلف.')}</${Reveal}></${Box}>`, 7),

        page(html`
          <${Prog} p="shapes" to=${11} />
          <${Code} lines=${['// in main, with Shapes s:', 's.getArea(10)          // 314.0', 's.getArea(4,5)         // 20.0', 's.getArea(4, 5, "t")   // 10.0']} />
          ${S('<b>Characteristics:</b> abstraction, class, and polymorphism (method overloading).', '<b>الخصائص:</b> الـ abstraction، والـ class، والـ polymorphism (method overloading).')}
          <${Box} kind="watch">${S('The sheet returns <code>3.14 * ...</code> from a float method. 3.14 is a double: it does not compile. Write <b>3.14f</b> and <b>0.5f</b> ‡. And the name asked for is getArea, not calc_area.', 'الـ sheet بترجّع <code>3.14 * ...</code> من method نوعها float، والرقم ده double فمش بيعمل compile. اكتب <b>3.14f</b> و <b>0.5f</b> ‡. والاسم المطلوب getArea مش calc_area.')}</${Box}>`, 7),

        page(html`
          <${H2}>${t('Same name, Java picks', 'نفس الاسم، و Java بتختار')}</${H2}>
          <${Prog} p="min" from=${1} to=${18} />
          <${Out} p="min" />
          ${S('The integers use the first method and the doubles use the second.', 'الأرقام الـ int راحت للأولى، والـ double للتانية.')}`, 7),

        page(html`
          <${H2}>${t('The parts of a method', 'أجزاء الـ method')}</${H2}>
          ${S('A <b>Java method</b> is a collection of statements that are grouped together to perform an operation. Definition = <b>method header</b> + <b>method body</b>.', 'الـ <b>method</b> مجموعة أوامر متجمعة عشان تعمل عملية معينة. وتعريفها = <b>header</b> + <b>body</b>.')}
          <${Code} lines=${['modifier returnType name(ParameterList)', '{ // method body }']} />
          <${TB} cols="128px 1fr" rows=${A ? [['الجزء', 'معناه'], ['modifier', 'نوع الـ access للـ method، واختياري'], ['returnType', 'ممكن الـ method ترجّع قيمة'], ['nameOfMethod', 'الاسم. والـ <b>signature</b> = الاسم + الـ parameter list'], ['Parameter List', 'نوع وترتيب وعدد الـ parameters، وممكن تبقى فاضية'], ['method body', 'الأوامر اللي بتقول الـ method بتعمل إيه']] : [['Part', 'What it is'], ['modifier', 'defines the access type; optional to use'], ['returnType', 'the method may return a value'], ['nameOfMethod', 'the name. <b>Signature</b> = name + parameter list'], ['Parameter List', 'type, order and number of parameters; optional'], ['method body', 'defines what the method does with statements']]} />
          <${Hand}>${t('the return type is not in the signature', 'الـ return type مش من الـ signature')}</${Hand}>`, 8),

        page(html`
          <${H3}>${t('Name the parts', 'سمّي الأجزاء')}</${H3}>
          <${Code} lines=${['public static int funcName(int a, int b)']} />
          <${Match} id="parts" left=${['<code>public static</code>', '<code>int</code>', '<code>funcName</code>', '<code>a, b</code>', '<code>int a, int b</code>']} right=${['function name', 'list of parameters', 'modifier', 'formal parameters', 'return type']} answer=${[2, 4, 0, 3, 1]} />
          <${Two} a=${A ? ['الـ procedure', 'لو الـ method <b>مش بترجّع</b> قيمة.'] : ['Procedure', 'A method that does <b>not</b> return a value.']} b=${A ? ['الـ function', 'لو الـ method <b>بترجّع</b> قيمة.'] : ['Function', 'A method that <b>returns</b> a value.']} />`, 8),

        page(html`
          <${H3}>${t('Go there, come back', 'روح وارجع')}</${H3}>
          ${S('When you call a method, <b>program control</b> is transferred to it. It returns to the caller in two conditions: a <b>return statement is executed</b>, or it <b>reaches the method ending closing brace</b>.', 'لما تنادي method، <b>التنفيذ</b> بيروح لها. وبيرجع في حالتين: <b>return اتنفذت</b>، أو وصلنا <b>للقوس الأخير</b> بتاعها.')}
          <${Prog} p="rank" to=${10} />
          ${S('<b>void</b> = no value comes back, so the call is a <b>statement</b> with a semicolon. A method with a value can stand in an expression.', 'الـ <b>void</b> يعني مفيش قيمة راجعة، فالنداء <b>سطر لوحده</b> وآخره semicolon. واللي بترجّع قيمة ينفع تتحط في متغير.')}
          <${Code} lines=${['methodRankPoints(255.7);  // Rank:A1', 'int result = sum(6, 9);']} />
          <${Hand}>${t('and 150? Rank:A2. And 100? Rank:A3', 'ومع 150 يبقى A2، ومع 100 يبقى A3')}</${Hand}>`, 8),

        page(html`
          <${Box} kind="watch">${S('<b>Book slip ‡:</b> page 60 talks about a method max( ) that returns the maximum, but the code printed there is minFunction: it returns the <b>minimum</b>. 11 and 6 give 6.', '<b>غلطة في الكتاب ‡:</b> صفحة 60 بتتكلم عن method اسمها max بترجّع الأكبر، لكن الكود المكتوب minFunction وبيرجّع <b>الأصغر</b>. يعني 11 و 6 بيدوا 6.')}</${Box}>
          <${H2}>${t('A copy goes in, not the variable', 'اللي بيدخل نسخة، مش المتغير')}</${H2}>
          <${Def}>${X('<b>Passing by value</b>: the argument <b>value is copied</b> to the parameter. The arguments <b>remain the same</b> after the method invocation.', 'الـ <b>passing by value</b>: <b>نسخة من القيمة</b> بتروح للـ parameter. والمتغيرات الأصلية <b>مبتتغيرش</b> بعد النداء.')}</${Def}>
          ${S('<b>Order matters:</b> arguments should be in the same order as their respective parameters in the method specification.', '<b>الترتيب مهم:</b> ابعت القيم بنفس ترتيب الـ parameters المكتوبة في الـ method.')}
          ${S('<b>Precisely ‡:</b> the book says by value or by reference, but Java <b>always</b> passes by value. For an object the copied value is its <b>reference</b>, so a method can change the object\'s attributes.', '<b>الأدق ‡:</b> الكتاب بيقول value أو reference، لكن Java <b>دايمًا</b> بالقيمة. مع الـ object اللي بيتنسخ هو <b>الـ reference</b>، فالـ method تقدر تغيّر الـ attributes بتاعته.')}`, 9),

        page(html`<${H2}>${t('The swap that does not swap', 'الـ swap اللي مبيبدلش')}</${H2}><${Fig} name="oo-swap" />`, 9),

        page(html`
          <${H2}>${t('Talking to main from outside', 'تكلم الـ main من بره')}</${H2}>
          ${S('A <b>command-line argument</b> is the information that directly follows the program\'s name when it is executed. It is stored as a <b>string</b> in the String array passed to main( ).', 'الـ <b>command-line argument</b> هو الكلام اللي بعد اسم البرنامج وإنت بتشغله. بيتخزن <b>String</b> في الـ array بتاعة الـ main.')}
          <${Prog} p="cmd" />
          <${Scr} note="java CommandLine this is a command line 200 -100" out=${C.cmd.o} />
          <${Hand}>${t('args[0] is not the program name', 'أول كلمة مكانها صفر، ومش اسم البرنامج')}</${Hand}>
          ${S('<b>200 is a String too.</b> To calculate: Integer.parseInt ‡.', '<b>حتى 200 هنا String.</b> للحساب: Integer.parseInt ‡.')}`, 10),

        page(html`
          <${H2}>${t('Varargs: as many as you like', 'الـ varargs: ابعت قد ما تحب')}</${H2}>
          ${S('<b>Variable arguments</b> (JDK 1.5): a variable number of arguments of the <b>same type</b>. Form: <code>typeName... parameterName</code>, the type followed by an ellipsis.', 'الـ <b>variable arguments</b> (JDK 1.5): أي عدد من القيم من <b>نفس النوع</b>. بتتكتب بالنوع وبعده 3 نقط: <code>typeName... parameterName</code>')}
          <${Box} kind="pencil">${S('<b>Two rules:</b> only <b>one</b> in a method, and it must be the <b>last</b> parameter. Which headers are legal?', '<b>ليها قاعدتين:</b> <b>واحد بس</b> في الـ method، ولازم <b>آخر</b> parameter. أنهي سطور صح؟')}
            <${Sort} id="va" bins=${[['✓', t('legal', 'صح')], ['✗', t('illegal', 'غلط')]]} items=${[['<code>void f(int... a)</code>', 0], ['<code>void f(int... a, String s)</code>', 1], ['<code>void f(String s, int... a)</code>', 0], ['<code>void f(int... a, int... b)</code>', 1], ['<code>void f(int x, double y, int... a)</code>', 0]]} /></${Box}>
          <${Hand}>${t('regular parameters first, the dots last', 'العادي الأول، والنقط في الآخر')}</${Hand}>`, 10),

        page(html`
          <${H3}>${t('Inside, it is an array', 'جوه الـ method بتبقى array')}</${H3}>
          <${Prog} p="max" from=${1} to=${15} />
          <${Scr} note="printMax(34, 3, 3, 2, 56.5), printMax(new double[]{1, 2, 3}), printMax( )" out=${C.max.o} />
          ${S('<code>numbers.length</code> works because numbers is an array inside the method. It prints <b>3.0</b>, not 3: the type is double.', 'ينفع نكتب <code>numbers.length</code> لأنها array جوه الـ method. وطبعت <b>3.0</b> مش 3، لأن النوع double.')}`, 10),

        page(html`
          <${H2}>${t('The end of an object', 'نهاية الـ object')}</${H2}>
          ${S('The aim of a <b>destructor</b> in any OOP language:', 'هدف الـ <b>destructor</b> في أي لغة OOP:')}
          <${OL} items=${A ? ['يفضي الـ memory (free up the memory)', 'ينضف أي resources تانية، زي إنه يقفل file مفتوح'] : ['Free up the memory', 'Clean up any other resources, like closing an open file stream']} />
          <${Fireside} sub=${t('Tonight: who takes out the garbage?', 'الليلة: مين يرمي الزبالة؟')} />
          <${Chat} names=${[t('C++ delete', 'الـ delete بتاعة \u2066C++\u2069'), t('Java garbage collection', 'الـ garbage collection')]} lines=${A ? [[0, 'عندي المبرمج بيمسح كل object بإيده.'], [1, 'عندي مفيش destructor أصلًا. أنا بعملها لوحدي.'], [0, 'وتعرف منين إن محدش محتاجه؟'], [1, 'لما <b>ميبقاش فيه أي reference</b> بيشاور عليه.'], [0, 'وبتشتغل فورًا؟'], [1, 'لأ. على فترات، وممكن <b>مشتغلش خالص</b>.']] : [[0, 'With me the programmer releases every object by hand.'], [1, 'There is <b>no destructor in Java</b>. I take care of it.'], [0, 'How do you know nobody needs it?'], [1, 'When <b>no references to it exist</b>.'], [0, 'And then you run at once?'], [1, 'No. Only sporadically, <b>if at all</b>.']]} />`, 11),

        page(html`<${H2}>${t('Count the arrows', 'عد الأسهم')}</${H2}><${Fig} name="oo-garbage" />`, 11),

        page(html`
          <${H2}>${t('finalize( ): the last words', 'الـ \u2066finalize( )‎\u2069: آخر كلام')}</${H2}>
          <${Code} lines=${['protected void finalize( ) { }']} />
          ${S('It holds the actions to do <b>just before</b> an object is reclaimed by the garbage collector. It is called just prior to garbage collection, <b>not</b> when an object goes out of scope.', 'بتكتب فيها اللي يحصل <b>قبل</b> ما الـ object يتمسح بالظبط. مش بتتنادى لمجرد إن المتغير خرج من الـ scope.')}
          <${Box} kind="watch">${S('Do <b>not</b> rely on it: the GC may never be invoked. The book\'s advice: write your own method, say <code>cleanUp( )</code>, and call it at the appropriate place. In new Java versions finalize( ) is deprecated ‡.', 'متعتمدش عليها: الـ GC ممكن <b>متشتغلش</b>. نصيحة الكتاب: اعمل method بنفسك زي <code>cleanUp( )</code> ونادي عليها في مكانها. وفي نسخ Java الجديدة بقت deprecated ‡.')}</${Box}>
          <${H3}>TestGC</${H3}>
          ${S('The book\'s program makes <b>10000</b> objects in a loop, asks for collection with <code>System.gc( )</code> and prints <code>rt.freeMemory( )</code> before and after. Each finalize( ) prints the id of its object. The ids are <b>not always sequential</b>: another output in every run.', 'برنامج الكتاب بيعمل <b>10000</b> object، وبيطلب التنضيف بـ <code>System.gc( )</code>، وبيطبع <code>rt.freeMemory( )</code> قبل وبعد. وكل finalize بتطبع رقم الـ object بتاعها. الأرقام <b>مش لازم بالترتيب</b>، والناتج بيختلف كل مرة.')}`, 11),

        page(html`
          <${H2}>${t('A method that calls itself', 'الـ method اللي بتنادي نفسها')}</${H2}>
          <${Def}>${X('<b>Recursion</b> is the process of defining something in terms of itself. In Java it allows <b>a method to call itself</b>; such a method is <b>recursive</b>.', 'الـ <b>recursion</b>: تعريف الحاجة بنفسها. في Java يعني <b>الـ method بتنادي على نفسها</b>، واسمها <b>recursive</b>.')}</${Def}>
          ${S('The <b>factorial</b> of N is the product of all the whole numbers between 1 and N: 3 factorial = 1 × 2 × 3 = 6.', 'الـ <b>factorial</b> بتاع N هو حاصل ضرب كل الأرقام من 1 لحد N. يعني:<span class="ltr">3 factorial = 1 × 2 × 3 = 6</span>')}
          <${Prog} p="fact" to=${8} />
          <${Scr} note="fact(3), fact(4), fact(5)" out=${C.fact.o} />`, 12),

        page(html`<${H2}>${t('fact(4), down and up', 'حساب \u2066fact(4)‎\u2069، نازل وطالع')}</${H2}><${Fig} name="oo-recur" />`, 12),

        page(html`
          <${Box} kind="watch">${S('The stopping line <code>if (n == 1) return 1;</code> ends the calls. Without it the method calls itself until the program stops with StackOverflowError ‡.', 'سطر الوقوف <code>if (n == 1) return 1;</code> هو اللي بينهي النداءات. من غيره الـ method تنادي نفسها لحد ما البرنامج يقع بـ StackOverflowError ‡.')}</${Box}>
          <${H3}>${t('Second book example: printArray', 'المثال التاني في الكتاب: printArray')}</${H3}>
          <${Prog} p="arr" from=${4} to=${10} />
          ${S('It calls itself <b>first</b> and prints <b>after</b> the call returns. So with 10 values the lines come in rising order, from <code>[0] 0</code> to <code>[9] 9</code>.', 'بتنادي نفسها <b>الأول</b> وبتطبع <b>بعد ما ترجع</b>. عشان كده مع 10 قيم الطباعة بتطلع بالترتيب، من <code>[0] 0</code> لحد <code>[9] 9</code>.')}
          <${Box} kind="brain">${S('And if the print stood <b>before</b> the call?', 'ولو الطباعة كانت <b>قبل</b> النداء؟')}<${Reveal} id="pa">${S('Falling order: <code>[9] 9</code> first, <code>[0] 0</code> last.', 'بالعكس: <code>[9] 9</code> الأول، و <code>[0] 0</code> في الآخر.')}</${Reveal}></${Box}>`, 12),


        page(html`
          <${H2}>${t('The 6 marks program', 'برنامج الـ 6 درجات')}</${H2}>
          ${S('Every midterm asks it. Always write in this order: <b>attributes, constructor(s), method, main</b>. Translate the words:', 'السؤال ده في كل midterm. اكتب دايمًا بالترتيب: <b>attributes وبعدها constructors وبعدها method وبعدها main</b>. وترجم الكلام كده:')}
          <${TB} cols="1fr 1.15fr" ltr=${true} rows=${[['The question says', 'You write'], ['names (strings)', '<code>String a, b;</code>'], ['receives a parameter used to set X', '<code>Laptop(String s) { X = s; }</code>'], ['the default constructor should set X to v', '<code>Laptop( ) { X = v; }</code>'], ['returns the result of dividing', 'a <code>double</code> method with <code>return a / b;</code>']]} />
          <${Box} kind="watch">${S('<b>Use double for a division.</b> With two int parameters 18 / 5 is an integer division: 3, not 3.6.', '<b>في القسمة استخدم double.</b> لو الاتنين int، ناتج 18 على 5 هيطلع 3 مش 3.6.')}</${Box}>`, 13),

        page(html`
          <${H3}>${t('Model answer on a new example', 'إجابة نموذجية على مثال جديد')}</${H3}>
          ${S('get_final returns price minus discount.', 'الـ get_final بترجّع السعر بعد الخصم.')}
          <${Prog} p="laptop" /><${Out} p="laptop" />`, 13),

        page(html`
          <${Box} kind="exam" title="Midterm 2023/24, Form A (6 marks)">${Q('Create a class called Student: a name and a department (string), a GPA and age (double). A method get_GPA returns the result of dividing number of hours over number of subjects. Create two constructors: the default constructor sets department to "CS", and the other receives a parameter (string) used to set the name. In main, create two objects using both constructors.')}</${Box}>
          <${Box} kind="relax">${S('<b>Where the marks are:</b> the four attributes with their types, the method with <b>return</b>, two constructors <b>without a return type</b>, two objects in main.', '<b>الدرجات على إيه؟</b> الأربع attributes بأنواعهم، والـ method وفيها <b>return</b>، واتنين constructors <b>من غير return type</b>، واتنين objects في الـ main.')}</${Box}>`, 13),

        page(html`
          <${Reveal} id="w-stud"><${Prog} p="stud" /><${Gap} /><${Out} p="stud" /><${Gap} />
          ${S('The printed key uses <b>int</b> hours and subjects. Then 18 / 5 gives 3.0, not 3.6. Take them as double.', 'الـ key المطبوع مستخدم <b>int</b>، وساعتها 18 على 5 بتطلع 3.0 مش 3.6. خليهم double.')}</${Reveal}>`, 13),

        page(html`
          <${Box} kind="exam" title="Midterm 2023/24, Form B (6 marks)">${Q('Class Books: title, id, author (strings), price (double). get_price returns cost of delivery + book price. The default constructor sets title to "Science", the other receives the author. Create two objects.')}</${Box}>
          <${Reveal} id="w-books"><${Prog} p="books" /></${Reveal}>`, 13),

        page(html`
          <${Box} kind="exam" title="Midterm 2022/23, Form A (6 marks)">${Q('Class Car: model and color (strings), price and horsepower (double). calc_acc returns speed over time. Create a constructor that receives the color and initializes the color by it.')}</${Box}>
          <${Reveal} id="w-car"><${Prog} p="car" /></${Reveal}>
          ${S('<code>Car( ) { }</code> is there so that <code>new Car( )</code> still works.', 'سطر <code>Car( ) { }</code> مكتوب عشان <code>new Car( )</code> يفضل شغال.')}`, 13),

        page(html`
          <${Box} kind="exam" title="Midterm 2022/23, Form B (6 marks)">${Q('Class Student: a name and an address (strings), an id and level (integers). calc_GPA returns the result of dividing total marks over number of subjects. Create a constructor that receives the student\'s level and initializes his/her level by it.')}</${Box}>
          <${Reveal} id="w-stud2"><${Prog} p="stud2" /></${Reveal}>`, 13),

        page(html`
          <${H2}>${t('Find the three errors', 'طلّع التلات غلطات')}</${H2}>
          <${Errors} id="er-pl" lines=${[['class Player {'], ['  string name;', '  String name;', 'The class is <b>String</b>, with a capital S.', 'الـ class اسمه <b>String</b> بحرف S كبير.'], ['  int goals;'], ['  void Player(String s) { name = s; }', '  Player(String s) { name = s; }', 'With void it is a regular method, so no constructor takes a String and <code>new Player("Omar")</code> does not compile.', 'مع void دي method عادية، فمفيش constructor بياخد String، والسطر <code>new Player("Omar")</code> مش هيعمل compile.'], ['  int addGoals(int g) {'], ['    goals = goals + g; }', '    goals = goals + g; return goals; }', 'The return type is int, but nothing is <b>returned</b>. (Or make it void.)', 'الـ return type نوعه int، ومفيش <b>return</b>. (أو خليها void.)'], ['  public static void main(String a[]) {'], ['    Player p = new Player("Omar");'], ['    p.addGoals(3);'], ['    System.out.println(p.goals);'], ['  }'], ['}']]} />
          <${Reveal} id="pl-out" label=${t('Output after correction', 'الناتج بعد التصحيح')}><${Out} p="player" /></${Reveal}>`, 13),

        page(html`
          <${H2}>${t('Mistakes that lose marks', 'غلطات بتضيع درجات')}</${H2}>
          <${UL} items=${A ? ['كلمة String بحرف s صغير', 'كلمة void قبل الـ constructor', 'اسم الـ constructor غير اسم الـ class: <code>laptop( )</code>', 'كلمة new من غير أقواس', 'الـ method بتطبع، والسؤال قال return', 'نسيت الـ object التاني'] : ['string with a small s', 'void before the constructor', 'a constructor name different from the class name: <code>laptop( )</code>', 'new without parentheses', 'a method that prints when the question says return', 'forgetting the second object']} />
          <${Bullets} items=${A ? ['الـ constructor: اسم الـ class، ومفيش return type، وبيشتغل مرة مع كل new.', 'الـ default بييجي بس لو مفيش ولا constructor.', 'الـ overloading: نفس الاسم، و parameters مختلفة، ونفس الـ class.', 'الـ passing by value: الأصل مبيتغيرش.', 'الـ recursion: الـ method بتنادي نفسها ولازم سطر وقوف.'] : ['Constructor: name of the class, no return type, runs once for each new.', 'The default one comes only if no constructor is written.', 'Overloading: same name, different parameters, same class.', 'Passing by value: the original never changes.', 'Recursion: a method calls itself and needs a stopping line.']} />`, 13),

        page(html`
          <div className="hf-end">
            <${H1}>${t('Your objects are born ready', 'الـ objects بتاعتك بتتولد جاهزة')}</${H1}>
            <${P}>${t('Next chapter: classes that have children, and which constructor speaks first.', 'الفصل الجاي: الـ classes اللي ليها أولاد، ومين فيهم الـ constructor بتاعه يتكلم الأول.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [3], t: Date.now() } }}>${t('Take the Lecture 3 quiz', 'حل كويز المحاضرة 3')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 3, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 3, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`, 13)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
