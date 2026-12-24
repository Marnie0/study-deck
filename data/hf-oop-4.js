// Head First chapter for Object Oriented Programming Lecture 4 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Inheritance: extends and Object, parent constructor first, super, benefits, what is not inherited, types, IS-A and HAS-A, overriding against overloading and its rules, super.method( ),
// variable type against object type, dynamic method dispatch, output tracing and the exam programs. Every fact comes from the lecture's notes (‡ = not on the slides); every program was compiled and run.
(function () {
  const H = window.HF; H.chapters.oop = H.chapters.oop || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-oop4')) {
    const s = document.createElement('style'); s.id = 'hf-css-oop4';
    s.textContent = `
.hfb .hf-code, .hfb .hf-oop4-tb, .hfb .hf-oop4-tf code, .hfb .hf-mcq code, .hfb .hf-mcq pre{ font-variant-ligatures:none; }
.hfb .hf-oop4-c .hf-code, .hfb .hf-oop4-c.hf-code{ font-size:13px; line-height:1.36; padding:6px 9px; } .hfb .hf-oop4-c .hf-code > div{ min-height:1.36em; }
.hfb .hf-oop4-snug .hf-mcq pre{ font-size:11.5px; line-height:1.28; padding:5px 9px; margin:4px 0; } .hfb .hf-oop4-snug .hf-mcq .hf-opts button{ padding:3px 9px; }
.hfb .hf-oop4-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-oop4-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; overflow-wrap:anywhere; }
.hfb .hf-oop4-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); } .hfb .hf-oop4-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-oop4-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; } .hfb .hf-oop4-tb code{ font-family:var(--mono); font-size:13px; }
.hfb .hf-oop4-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; } .hfb .hf-oop4-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; }
.hfb .hf-oop4-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); } .hfb .hf-oop4-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-oop4-two p{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.52; }
.hfb .hf-oop4-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; } .hfb .hf-oop4-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-oop4-ol li > i{ position:absolute; left:0; top:0; width:20px; height:20px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/20px var(--body); text-align:center; font-style:normal; }
.hf-ar .hf-oop4-ol li{ font-family:"IBM Plex Sans Arabic", var(--body); padding-left:0; padding-right:27px; line-height:1.52; } .hf-ar .hf-oop4-ol li > i{ left:auto; right:0; top:1px; } .hfb .hf-oop4-ol code{ font-family:var(--mono); font-size:.88em; background:var(--hf-grey); padding:0 3px; border-radius:3px; }
.hfb .hf-oop4-scr{ border:1.5px solid var(--hf-line); border-radius:6px; padding:5px 9px 6px; direction:ltr; text-align:left; background:var(--paper); } .hfb .hf-oop4-scr small{ display:block; font:700 12.5px/1.3 var(--body); color:var(--graphite); } .hfb .hf-oop4-scr div{ font:600 13.5px/1.36 var(--mono); white-space:pre-wrap; overflow-wrap:anywhere; color:var(--ink); min-height:1.36em; }
.hfb .hf-oop4-tf{ display:grid; gap:9px; direction:ltr; text-align:left; } .hfb .hf-oop4-tf .r{ display:grid; grid-template-columns:minmax(0,1fr) auto; gap:4px 8px; align-items:center; border-bottom:1px dotted var(--faint); padding-bottom:7px; }
.hfb .hf-oop4-tf .r p{ margin:0; font:600 14px/1.32 var(--body); color:var(--ink); } .hfb .hf-oop4-tf .r small{ display:block; font:600 12.5px/1.3 var(--body); color:var(--graphite); } .hfb .hf-oop4-tf .b{ display:flex; gap:5px; }
.hfb .hf-oop4-tf button{ width:38px; height:34px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); font:800 14px/1 var(--body); cursor:pointer; } .hfb .hf-oop4-tf button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-oop4-tf button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-oop4-why{ margin:9px 0 0; min-height:76px; font-size:13.5px; line-height:1.38; color:var(--ink); background:var(--hf-grey); border-radius:6px; padding:7px 9px; } .hf-ar .hf-oop4-why{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-oop4-q{ margin:0; direction:ltr; text-align:left; font:600 14px/1.36 var(--body); color:var(--ink); }
.hfb .hf-oop4-tr{ display:grid; gap:7px; } .hfb .hf-oop4-tr .cd{ direction:ltr; text-align:left; font:500 13px/1.36 var(--mono); font-variant-ligatures:none; white-space:pre; overflow:hidden; border:1.5px solid var(--hf-line); border-radius:6px; padding:5px 0; background:var(--paper); color:var(--ink); } .hfb .hf-oop4-tr .cd > div{ padding:0 7px; border-left:4px solid transparent; min-height:1.36em; } .hfb .hf-oop4-tr .cd > div.cu{ border-color:var(--hf-k); background:color-mix(in srgb, var(--hf-k) 20%, var(--paper)); font-weight:700; }
.hfb .hf-oop4-tr p.nt{ margin:0; min-height:40px; font-size:14px; line-height:1.36; color:var(--ink); padding-left:9px; border-left:3px solid var(--hf-k); } .hf-ar .hf-oop4-tr p.nt{ font-family:"IBM Plex Sans Arabic", var(--body); font-size:13.5px; line-height:1.55; padding-left:0; border-left:0; padding-right:9px; border-right:3px solid var(--hf-k); }
.hfb .hf-oop4-er button{ display:block; width:100%; text-align:left; font:500 13px/1.3 var(--mono); font-variant-ligatures:none; white-space:pre; overflow:hidden; border:1.3px solid transparent; border-left:4px solid var(--hf-grey2); border-radius:5px; padding:2px 7px; min-height:23px; background:var(--paper); color:var(--ink); cursor:pointer; } .hfb .hf-oop4-er{ display:grid; gap:1px; direction:ltr; } .hfb .hf-oop4-er button.ok{ border-color:var(--ok); font-weight:700; } .hfb .hf-oop4-er button.no{ opacity:.6; border-color:var(--graphite); }
`;
    document.head.appendChild(s);
  }

  const Scr = ({ out, note, two }) => { const l = out.map((x, i) => html`<div key=${i}>${x}</div>`); return html`<div className="hf-oop4-scr hf-in"><small>${note || 'Screen'}</small>${two ? html`<section style=${{ columns: 2 }}>${l}</section>` : l}</div>`; };
  const Code = ({ lines }) => html`<div className="hf-oop4-c"><${H.K.Code} lines=${lines} /></div>`;

  // several of the doctors' True / False questions together: tap T or F, one place for the reason
  function TrueFalse({ id, qs }) {
    const ar = useAr(), [pick, setPick] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null), L = last == null ? null : qs[last], p = pick[last];
    return html`<div><div className="hf-oop4-tf hf-in">${qs.map(([q], j) => html`<div key=${j} className="r"><p><small className="src">${q.src}</small>${T(q.q)}</p><span className="b">${['T', 'F'].map((x, k) => html`<button key=${x} aria-label=${k ? 'False' : 'True'} aria-pressed=${String(pick[j] === k)} className=${pick[j] == null ? '' : k === q.a ? 'ok' : k === pick[j] ? 'no' : ''} onClick=${() => { if (pick[j] == null) setPick(Object.assign({}, pick, { [j]: k })); setLast(j); }}>${x}</button>`)}</span></div>`)}</div>
      <p className="hf-oop4-why" dir=${ar ? 'rtl' : 'ltr'}>${!L ? (ar ? 'اختار T أو F، والسبب هيظهر هنا.' : 'Tap T or F. The reason appears here.') : T(ar && L[1] && L[1][p] ? L[1][p] : L[0].o[p][1])}</p></div>`;
  }

  // output tracing, one step at a time. steps: [lines, printed line or null, note, Arabic note]; line: everything is printed on one line, so each step gives the whole line
  function Trace({ id, code, steps, line }) {
    const ar = useAr(), [i, setI] = H.K.useSlot(id, 0), s = steps[i], out = steps.slice(0, i + 1).map(x => x[1]).filter(x => x != null).slice(line ? -1 : 0);
    return html`<div className="hf-oop4-tr hf-in"><div className="cd">${code.map((l, j) => html`<div key=${j} className=${[].concat(s[0]).includes(j) ? 'cu' : ''}>${l}</div>`)}</div>
      <p className="nt">${T(ar ? s[3] : s[2])}</p><${Scr} two=${out.length > 5} out=${out.length ? out : [' ']} />
      <div className="hf-row"><button className="hf-btn" disabled=${i === 0} aria-label="Previous step" onClick=${() => setI(i - 1)}>${ar ? 'اللي قبلها' : 'Back'}</button><button className="hf-btn solid" disabled=${i === steps.length - 1} aria-label="Next step" onClick=${() => setI(i + 1)}>${ar ? 'الخطوة الجاية' : 'Next step'}</button><span className="hf-score"><bdi dir="ltr">${i + 1} / ${steps.length}</bdi></span></div></div>`;
  }

  // find the errors: tap a line. lines: [text, corrected text or nothing, reason, Arabic reason]
  function Errors({ id, lines }) {
    const ar = useAr(), [got, setGot] = H.K.useSlot(id, []), [last, setLast] = H.K.useSlot(id + ':l', null), all = lines.map((x, j) => x[1] ? j : -1).filter(j => j >= 0), n = got.filter(j => all.includes(j)).length, z = last == null ? null : lines[last];
    return html`<div className="hf-in"><div className="hf-oop4-er">${lines.map((x, j) => html`<button key=${j} className=${got.includes(j) ? (x[1] ? 'ok' : 'no') : ''} onClick=${() => { if (!got.includes(j)) setGot(got.concat(j)); setLast(j); }}>${got.includes(j) && x[1] ? x[1] : x[0]}</button>`)}</div>
      <p className="hf-oop4-why" style=${{ minHeight: '58px' }} dir=${ar ? 'rtl' : 'ltr'}>${z ? (z[1] ? T(ar ? z[3] : z[2]) : ar ? 'السطر ده سليم.' : 'This line is fine.') : ar ? 'اضغط على السطر الغلط، وهيتصلح لوحده.' : 'Tap a wrong line. It corrects itself.'}</p>
      <div className="hf-row" style=${{ marginTop: '6px' }}><button className="hf-btn" onClick=${() => { setGot(all); setLast(all[all.length - 1]); }}>${ar ? 'ورّيني كلهم' : 'Show all'}</button><button className="hf-btn" onClick=${() => { setGot([]); setLast(null); }}>${ar ? 'من الأول' : 'Start again'}</button><span className="hf-score"><bdi dir="ltr">${n} / ${all.length}</bdi></span></div></div>`;
  }

  // the programs of this book: every one was compiled and run, and `o` is its real output (err: it must not compile)
  const C = {
    parent: { s: ['class Parent {', '  int x;', '  Parent( ) { }', '}', 'class Child extends Parent {', '  Child( ) { x = 100; }', '  public static void main(String a[]) {', '    Child c = new Child( );', '    Parent p = new Parent( );', '    System.out.println(c.x);', '    System.out.println(p.x);', '  }', '}'], o: ['100', '0'] },
    dev: { s: ['class Electrical_Devices {   // parent', '  float volt, watt;', '  String name;', '  Electrical_Devices( ) { volt = 120; }', '  float get_energy(float v, float w)', '  { return v * w; }', '}', 'class Mobiles', '      extends Electrical_Devices {', '  String brand;', '  Mobiles( ) { }', '  Mobiles(float v1) {', '    name = "mobile";', '    brand = "Sony";', '    volt = v1;', '  }', '  public static void main(String a[]) {', '    Mobiles m1 = new Mobiles( );', '    System.out.println(', '      "volt = " + m1.volt);', '    Mobiles m2 = new Mobiles(200);', '    System.out.println(', '      "volt = " + m2.volt);', '    System.out.println(', '      m1.get_energy(m1.volt, 2));', '  }', '}'], o: ['volt = 120.0', 'volt = 200.0', '240.0'] },
    abc: { s: ['class A {', '  A( ) { System.out.print("A "); }', '}', 'class B extends A {', '  B( ) { System.out.print("B "); }', '}', 'class C extends B {', '  C( ) { System.out.print("C "); }', '  public static void main(String a[]) {', '    new C( );', '  }', '}'], o: ['A B C '] },
    bird0: { err: 1, s: ['class Animal {', '  String name;', '  Animal(String s) { name = s; }', '}', 'class Bird extends Animal {', '  Bird( ) { name = "bird"; }', '}'], o: [] },
    bird1: { s: ['class Animal {', '  String name;', '  Animal(String s) { name = s; }', '}', 'class Bird extends Animal {', '  Bird( ) { super("bird"); }', '  public static void main(String a[]) {', '    Bird b = new Bird( );', '    System.out.println(b.name);', '  }', '}'], o: ['bird'] },
    prog: { s: ['class Employee {', '  float salary = 40000;', '}', 'class Programmer extends Employee {', '  int bonus = 10000;', '  public static void main(String a[]) {', '    Programmer p = new Programmer( );', '    System.out.println("Programmer "', '      + "salary is:" + p.salary);', '    System.out.println("Bonus of "', '      + "Programmer is:" + p.bonus);', '  }', '}'], o: ['Programmer salary is:40000.0', 'Bonus of Programmer is:10000'] },
    inst: { s: ['class Animal { }', 'class Mammal extends Animal { }', 'class Dog extends Mammal {', '  public static void main(String x[]) {', '    Animal a = new Animal( );', '    Mammal m = new Mammal( );', '    Dog d = new Dog( );', '    System.out.println(', '      m instanceof Animal);', '    System.out.println(', '      d instanceof Mammal);', '    System.out.println(', '      d instanceof Animal);', '    System.out.println(', '      a instanceof Dog);', '  }', '}'], o: ['true', 'true', 'true', 'false'] },
    circle: { s: ['class Operation {', '  int square(int n) { return n * n; }', '}', 'class Circle {', '  Operation op;     // HAS-A', '  double pi = 3.14;', '  double area(int radius) {', '    op = new Operation( );', '    int rsquare = op.square(radius);', '    return pi * rsquare;', '  }', '  public static void main(String a[]) {', '    Circle c = new Circle( );', '    System.out.println(c.area(5));', '  }', '}'], o: ['78.5'] },
    emp: { s: ['class Address {', '  String city, state, country;', '  Address(String c, String s,', '          String t) {', '    city = c; state = s; country = t; }', '}', 'class Emp {', '  int id;  String name;', '  Address address;       // HAS-A', '  Emp(int i, String n, Address d)', '  { id = i; name = n; address = d; }', '  void display( ) {', '    System.out.println(id+" "+name);', '    System.out.println(address.city+" "', '      + address.state + " "', '      + address.country);', '  }', '  public static void main(String a[]) {', '    Address a1 = new Address("gzb",', '                       "UP", "india");', '    Address a2 = new Address("gno",', '                       "UP", "india");', '    new Emp(111,"varun",a1).display( );', '    new Emp(112,"arun",a2).display( );', '  }', '}'], o: ['111 varun', 'gzb UP india', '112 arun', 'gno UP india'] },
    move: { s: ['class Animal {', '  String name;  int num_legs, wings;', '  Animal( ) { }             // added ‡', '  Animal(String s) { name = s; }', '  void move( )', '  { System.out.println("I can move"); }', '  void move(int n) {   // overloading', '    System.out.println("I move with "', '                       + n + "legs"); }', '}', 'class Bird extends Animal {', '  Bird( ) { name="bird"; num_legs=2; }', '  void move( ) {       // overriding', '    System.out.println(', '      "I can move and fly"); }', '  public static void main(String a[]) {', '    Bird b1 = new Bird( );', '    b1.move( );', '    b1.move(2);', '    Animal a1 = new Animal( );', '    a1.move( );', '  }', '}'], o: ['I can move and fly', 'I move with 2legs', 'I can move'] },
    essay: { s: ['class Animal {', '  void move( ) {', '    System.out.println("I can move");', '  }', '}', 'class Bird extends Animal {', '  void move( ) {          // overriding', '    System.out.println(', '      "I can move and fly");', '  }', '  public static void main(String a[]) {', '    Animal a1 = new Animal( );', '    a1.move( );', '    Bird b1 = new Bird( );', '    b1.move( );', '  }', '}'], o: ['I can move', 'I can move and fly'] },
    printer: { s: ['class Device {', '  void start( )', '  { System.out.println("Device on"); }', '}', 'class Printer extends Device {', '  void start( ) {      // overriding', '    System.out.println(', '      "Printer ready"); }', '  public static void main(String a[]) {', '    Device d = new Device( );', '    d.start( );', '    Printer p = new Printer( );', '    p.start( );', '  }', '}'], o: ['Device on', 'Printer ready'] },
    dog: { s: ['class Animal {', '  public void move( ) {', '    System.out.println(', '      "Animals can move"); }', '}', 'class Dog extends Animal {', '  public void move( ) {', '    super.move( );  // from Animal', '    System.out.println(', '      "Dogs can walk and run"); }', '}', 'class TestDog {', '  public static void main(String a[]) {', '    Animal b = new Dog( );', '    b.move( );', '  }', '}'], o: ['Animals can move', 'Dogs can walk and run'] },
    disp: { s: ['class A {', '  void callme( ) { System.out.println(', '    "Inside A\'s callme method"); }', '}', 'class B extends A {', '  void callme( ) { System.out.println(', '    "Inside B\'s callme method"); }', '}', 'class C extends A {', '  void callme( ) { System.out.println(', '    "Inside C\'s callme method"); }', '}', 'class Dispatch {', '  public static void main(String x[]) {', '    A a = new A( );', '    B b = new B( );', '    C c = new C( );', '    A r;', '    r = a;  r.callme( );', '    r = b;  r.callme( );', '    r = c;  r.callme( );', '  }', '}'], o: ["Inside A's callme method", "Inside B's callme method", "Inside C's callme method"] },
    person: { s: ['class Person {', '  String name;  int level;', '  Person( ) { name = "Tom";', '    System.out.println("Person"); }', '}', 'class Student extends Person {', '  double gpa;', '  Student( ) { level = 1;', '    System.out.println("Student"); }', '  Student(String s) { name = s; }', '  public static void main(String a[]) {', '   Student x = new Student( );', '   Student y = new Student("Emily");', '   System.out.println(x.name+x.level);', '   System.out.println(y.name+y.level);', '   System.out.println(y.gpa);', '  }', '}'], o: ['Person', 'Student', 'Person', 'Tom1', 'Emily0', '0.0'] },
    ab: { s: ['class A {', '  A( ) { System.out.print("1 "); }', '  A(int x) { System.out.print("2 "); }', '}', 'class B extends A {', '  B( ) { System.out.print("3 "); }', '  B(int x) {', '    super(x);', '    System.out.print("4 ");', '  }', '  public static void main(String a[]) {', '    new B(5);', '    new B( );', '  }', '}'], o: ['2 4 1 3 '] },
    game: { s: ['class Game {', '  void play( ) {', '    start( );', '    System.out.print("play "); }', '  void start( )', '  { System.out.print("start "); }', '}', 'class Chess extends Game {', '  void start( )', '  { System.out.print("white "); }', '  public static void main(String a[]) {', '    new Chess( ).play( );', '  }', '}'], o: ['white play '] },
    sub: { s: ['class Base {', '  void f(int x)', '  { System.out.print("B" + x + " "); }', '}', 'class Sub extends Base {', '  void f(int x) {', '    super.f(x + 1);', '    System.out.print("S" + x + " "); }', '  public static void main(String a[]) {', '    Base b = new Sub( );', '    b.f(3);', '    new Base( ).f(3);', '  }', '}'], o: ['B4 S3 B3 '] },
    truck: { s: ['class Vehicle {', '  String model, color;', '  double speed, distance;', '  double get_time(double d, double s)', '  { return d / s; }', '}', 'class Truck extends Vehicle {', '  Truck(String c) { color = c; }', '  public static void main(String a[]) {', '    Truck t1 = new Truck("red");', '    System.out.println(t1.color);', '    System.out.println(', '      t1.get_time(200, 80));', '  }', '}'], o: ['red', '2.5'] },
    manager: { s: ['class Employee {', '  String name, department;', '  double salary, overtime;', '  double calc_over(double hours,', '                   double salary_hour)', '  { return hours * salary_hour; }', '}', 'class Manager extends Employee {', '  Manager(String d) { department = d; }', '  public static void main(String a[]) {', '    Manager m1 = new Manager("Sales");', '    m1.overtime = m1.calc_over(10, 50);', '    System.out.println(m1.department);', '    System.out.println(m1.overtime);', '  }', '}'], o: ['Sales', '500.0'] },
    saving: { s: ['class Account {', '  public double balance;', '  Account( ) { }', '  Account(double b) { balance = b; }', '  public void print( ) {', '   System.out.println("B = "+balance);}', '}', 'class Saving extends Account {', '  Saving( ) { balance = 500; }', '  public void print( ) {', '   System.out.println("S = "+balance);}', '  public static void main(String a[]) {', '    Saving s = new Saving( );', '    s.print( );', '  }', '}'], o: ['S = 500.0'] },
    narrow: { err: 1, s: ['class Parent {', '  public void show( ) { }', '}', 'class Child extends Parent {', '  void show( ) { }    // error', '}'], o: [] },
    age: { err: 1, s: ['class Human {', '  String name = "Tom";', '  private double age = 20;', '}', 'class Student extends Human {', '  void print( ) {', '    System.out.println(name);   // fine', '    System.out.println(age);   // error', '  }', '}'], o: [] },
    bark: { err: 1, s: ['class Animal {', '  public void move( ) { }', '}', 'class Dog extends Animal {', '  public void move( ) { }', '  public void bark( ) { }', '}', 'class TestDog {', '  public static void main(String a[]) {', '    Animal b = new Dog( );', '    b.move( );', '    b.bark( );    // error', '  }', '}'], o: [] }
  };

  H.chapters.oop[4] = {
    title: 'Inheritance and Method Overriding', kicker: 'Chapter 4', run: 'inheritance, overriding',
    ar: { title: 'الـ inheritance والـ method overriding', kicker: 'الفصل 4', run: 'الـ inheritance والـ overriding' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 4), arL = (window.AR && window.AR.oop && window.AR.oop.lectures && window.AR.oop.lectures[4]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without)
      const find = (re, src) => lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src);
      const ask = (id, re, src) => { const i = find(re, src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => html`<div className="hf-oop4-snug">${ask(id, re, false)}</div>`, PQ = t('Practice question', 'سؤال تدريب');
      const tf = (id, res) => html`<${TrueFalse} id=${id} qs=${res.map(re => { const i = find(re, true); return [lec.quiz[i], arQ[i]]; })} />`;
      const secs = lec.notes.map((s, i) => (A && arL.notes && arL.notes[i] && arL.notes[i].h) || s.h);
      let secWas = -1;
      const page = (el, sec) => { const go = typeof sec === 'number' && sec !== secWas; if (go) secWas = sec; return { el, sec: typeof sec === 'number' ? (go ? secs[sec] : undefined) : sec }; };
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const Q = s => html`<p className="hf-oop4-q">${T(s)}</p>`;
      const OL = ({ items, from = 1 }) => html`<ol className="hf-oop4-ol hf-in">${items.map((x, i) => html`<li key=${i}><i>${i + from}</i>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows, ltr }) => html`<div className="hf-oop4-tb hf-in" dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-oop4-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      const Prog = ({ p, from = 0, to }) => html`<${Code} lines=${C[p].s.slice(from, to)} />`, Out = ({ p }) => html`<${Scr} out=${C[p].o} />`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You wrote class Phone, 200 lines. Now you need class SmartPhone: everything a Phone has, and an app store. Do you copy the 200 lines? And when a bug is found in line 57, how many files do you fix?', 'كتبت class اسمه Phone في 200 سطر. دلوقتي محتاج SmartPhone: كل اللي في الـ Phone ومعاه app store. هتنسخ الـ 200 سطر؟ ولو طلعت غلطة في سطر 57، هتصلح كام ملف؟')}</${Box}>
          <${Reveal} id="b0">${S('Copy nothing: write <code>class SmartPhone extends Phone</code>. The code is written once and fixed once.', 'متنسخش حاجة. اكتب <code>class SmartPhone extends Phone</code>. الكود يتكتب مرة ويتصلح مرة.')}</${Reveal}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Tracing pages:</b> say the next output line before you tap.', '<b>صفحات التتبع:</b> قول السطر اللي هيتطبع قبل ما تضغط.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('True, but not on the slides, or the slide has a mistake.', 'معلومة صح بس مش في السلايدز، أو السلايد فيه غلطة.')}</span></div>
          </div>
          ${S('From Chapter 3 you need two things: a constructor runs once for each new, and the default one comes only if none is written.', 'من الفصل 3 محتاج حاجتين: الـ constructor بيشتغل مرة مع كل new، والـ default بييجي بس لو مفيش ولا واحد مكتوب.')}`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open"><div className="hf-chap"><span className="n">4</span><span className="t">${t('extends, super, overriding, dispatch', 'الـ extends والـ super والـ overriding')}</span></div></div>
          <${H1}>${t('It runs in the family', 'العيلة كلها كده')}</${H1}>
          <${Talk} who="cust">${X('My name is Dog. I wrote nothing about moving, and still I can move!', 'أنا اسمي Dog. مكتبتش أي حاجة عن الحركة، ومع ذلك بتحرك!')}</${Talk}>
          <${Talk} who="mgr" flip=${true}>${X('You got it from me, son. I am Animal, your <b>superclass</b>.', 'وارثها مني يا ابني. أنا Animal، الـ <b>superclass</b> بتاعك.')}</${Talk}>
          <${Box} kind="exam" title=${t('Why this chapter pays', 'الفصل ده بيجيب درجات')}>${S('"Define method overriding with code" came for <b>6 marks</b>, and "create a child class" for <b>6 marks</b>. The parent constructor question comes again and again.', 'تعريف الـ method overriding بالكود جه بـ <b>6 درجات</b>، و"اعمل child class" بـ <b>6 درجات</b>. وسؤال constructor الأب بيتكرر على طول.')}</${Box}>`, 0),

        page(html`
          <${H2}>${t('A class made from a class', 'الـ class اللي طالع من class')}</${H2}>
          <${Def}>${X('<b>Inheritance</b> is a mechanism where you can <b>derive a class from another class</b>, for a hierarchy of classes that share a set of attributes and methods.', 'الـ <b>inheritance</b>: إنك <b>تعمل class من class تاني</b>، فيبقى عندك عيلة classes مشتركة في نفس الـ attributes والـ methods.')}</${Def}>
          <${Two} a=${A ? ['superclass = parent', 'الأصلي. بيدي الـ attributes والـ methods بتاعته.'] : ['superclass = parent', 'The class we derive from. It gives its attributes and methods.']} b=${A ? ['subclass = child', 'الـ class المشتق. بياخدهم، ويزود عليهم، وممكن يعمل override.'] : ['subclass = child', 'The derived class. It takes them, adds its own, may override methods.']} />
          <${Box} kind="watch">${S('In Java each class can be derived from <b>one</b> other class only. One parent may have many children; a child has one parent.', 'في Java كل class بيورث من <b>class واحد بس</b>. الأب ممكن يبقى ليه أولاد كتير، والابن ليه أب واحد.')}</${Box}>
          <${Hand}>${t('superclass is the parent, not the "better" one', 'كلمة superclass معناها الأب، مش "الأحسن"')}</${Hand}>`, 0),

        page(html`
          <${H2}>IS-A</${H2}>
          <${P}>${X('Inheritance represents the <b>IS-A</b> relationship, also known as the <b>parent-child relationship</b>.', 'الـ inheritance هي علاقة <b>IS-A</b>، يعني "نوع من". واسمها كمان <b>parent-child relationship</b>.')}</${P}>
          <${Code} lines=${['A Bird   IS-A Animal', 'A Mobile IS-A electrical device']} />
          ${S('<b>The book (5.1):</b> one object acquires the properties of another. New classes are <b>built upon existing classes</b>: you <b>reuse</b> the methods and fields of the parent, and you can <b>add new</b> ones also.', '<b>كلام الكتاب:</b> بتبني class جديد <b>فوق class موجود</b>: <b>تستخدم</b> اللي فيه، و<b>تزود</b> عليه.')}
          <${Box} kind="pencil">${S('Test: say it aloud. Does "is a" make sense?', 'اختبار: قولها بصوت عالي. كلمة "نوع من" راكبة؟')}
            <${Sort} id="isa" bins=${[['✓', t('extends fits', 'تنفع extends')], ['✗', t('extends does not fit', 'متنفعش extends')]]} items=${[['Truck, Vehicle', 0], ['Car, Engine', 1], ['Programmer, Employee', 0], ['Employee, Address', 1]]} /></${Box}>`, 0),

        page(html`
          <${H2}>${t('The keyword: extends', 'الكلمة هي extends')}</${H2}>
          <${Prog} p="parent" /><${Out} p="parent" />
          ${S('The <b>child comes first</b>, the parent after extends. Child never declares x, but it writes <code>x = 100;</code>, because x is <b>inherited</b>. p is a separate Parent object: its x is 0.', '<b>الابن الأول</b>، وبعد extends الأب. الـ Child معرفش x خالص، ومع ذلك كتب <code>x = 100;</code> لأنه <b>وارثها</b>. والـ p ده object تاني من الأب، فالـ x بتاعته صفر.')}`, 1),

        page(html`
          <${H2}>${t('The grandfather of everybody', 'جد الكل')}</${H2}>
          <${P}>${X('If you do not declare a superclass, your class <b>implicitly extends the class Object</b>.', 'لو مكتبتش extends، الـ class بتاعك <b>بيورث لوحده من Object</b>.')}</${P}>
          <${Code} lines=${['class Cat { }', '// the same as:', 'class Cat extends Object { }']} />
          <${UL} items=${A ? ['الـ Object هو <b>أصل الشجرة كلها</b> (the root of all inheritance hierarchies).', 'وهو <b>الوحيد</b> اللي مبيورثش من حد.'] : ['Object is the <b>root of all inheritance hierarchies</b>.', 'It is the <b>only</b> class in Java that does not extend another class.']} />
          <${Dumb} qa=${A ? [['يعني كل class ليه أب؟', 'أيوه، ما عدا Object نفسه.'], ['والـ object بتاع الابن جواه إيه؟', 'جواه attributes الأب <b>كمان</b>، مش بتاعته بس.']] : [['So every class has a parent?', 'Yes, except Object itself.'], ['What is inside an object of the child?', 'The attributes of the parent <b>too</b>, not only its own.']]} />`, 1),

        page(html`<div className="hf-oop4-snug"><${Box} kind="exam">${mq('q-ach', /^The keyword extends is used to achieve/)}${mq('q-key', /^The following keyword is used to apply/)}</${Box}></div>`, 1),
        page(html`<div className="hf-oop4-snug"><${Box} kind="exam">${mq('q-app', /^The keyword extends is used to apply/)}${mq('q-ex', /^The following is an example of inheritance/)}</${Box}></div>`, 1),

        page(html`
          <${H2}>${t('The doctors\' example: Mobiles', 'مثال الدكاترة: Mobiles')}</${H2}>
          <${Prog} p="dev" to=${16} />
          ${S('The child adds <b>brand</b> and has two constructors: that is <b>constructor overloading</b>. Now main makes m1 with <code>new Mobiles( )</code> and m2 with <code>new Mobiles(200)</code>. Guess volt in each one.', 'الابن زوّد <b>brand</b>، وعنده اتنين constructors، وده <b>constructor overloading</b>. الـ main هتعمل m1 بـ <code>new Mobiles( )</code> و m2 بـ <code>new Mobiles(200)</code>. خمّن الـ volt في كل واحد.')}`, 2),

        page(html`<${H2}>${t('One object, two parts', 'الـ object واحد، والأجزاء اتنين')}</${H2}><${Fig} name="oo-mobiles" />`, 2),

        page(html`
          <${TB} cols="70px 1.3fr 1fr" ltr=${true} rows=${[['', 'm1', 'm2'], ['volt', '120.0 (from the parent)', '200.0'], ['watt', '0.0', '0.0'], ['name', 'null', 'mobile'], ['brand', 'null', 'Sony']]} />
          <${Scr} note="m1.volt, m2.volt, m1.get_energy(m1.volt, 2)" out=${C.dev.o} />
          ${S('<b>The child uses the parent\'s method too:</b> Mobiles never defines get_energy, and still it returns 240.0.', '<b>الابن بيستخدم method الأب كمان:</b> الـ Mobiles مفيهاش get_energy، ومع ذلك رجّعت 240.0.')}
          <${Box} kind="watch">${S('volt is a float, so Java prints <b>120.0</b>. The drawing on the slide writes 120, and brand = "null" in quotes: it is really the value <b>null</b>, not a String ‡.', 'الـ volt نوعها float، فـ Java بتطبع <b>120.0</b>. رسمة السلايد كاتبة 120، وكاتبة null بين علامات تنصيص، وهي في الحقيقة القيمة <b>null</b> مش String ‡.')}</${Box}>`, 2),

        page(html`
          <${H2}>${t('Parents speak first', 'الكبير يتكلم الأول')}</${H2}>
          <${Def}>${X('When an object of a child class is created, <b>the constructor of the parent is called first</b>, then the body of the child constructor runs.', 'لما تعمل object من الابن، <b>constructor الأب بيشتغل الأول</b>، وبعده جسم constructor الابن.')}</${Def}>
          <${Prog} p="abc" />
          <${Reveal} id="abc" label=${t('What does new C( ) print?', 'السطر \u2066new C( )\u2069 هيطبع إيه؟')}><${Out} p="abc" /></${Reveal}>
          <${Hand}>${t('three levels: from the top down', 'تلات مستويات: من فوق لتحت')}</${Hand}>`, 3),

        page(html`<${H2}>${t('Up with the calls, down with the bodies', 'النداء طالع، والتنفيذ نازل')}</${H2}><${Fig} name="oo-chain" />`, 3),

        page(html`
          <${H2}>super( )</${H2}>
          <${P}>${X('<b>super( )</b> is the way to call the constructor of the parent class. Write it as the <b>first line</b> of the child constructor.', 'الـ <b>\u2066super( )‎\u2069</b> هي اللي بتنادي constructor الأب. اكتبها <b>أول سطر</b> في constructor الابن.')}</${P}>
          <${TB} cols="118px 1fr" rows=${A ? [['بتكتب', 'اللي بيحصل'], ['ولا حاجة', 'بتتحط <code>super( )</code> فاضية لوحدها ‡. ده معنى "automatically" في السلايد'], ['<code>super(s);</code>', 'بيشتغل constructor الأب اللي بياخد String'], ['<code>super(a, b);</code>', 'بيشتغل اللي بياخد قيمتين (مثال Rectangle في الكتاب)']] : [['You write', 'What happens'], ['nothing', 'Java puts an empty <code>super( )</code> for you ‡: the "automatically" of the slide'], ['<code>super(s);</code>', 'the parent constructor that takes a String runs'], ['<code>super(a, b);</code>', 'the one with two values runs (Rectangle, book p96)']]} />
          <${Hand}>${t('children never forget to call home', 'الابن عمره ما ينسى ينادي على البيت')}</${Hand}>`, 3),

        page(html`<div className="hf-oop4-snug"><${Box} kind="exam">${mq('q-first', /^When an object is created of a child class/)}${mq('q-super', /is a method to call the constructor of the parent class/)}</${Box}></div>`, 3),

        page(html`
          <${H2}>${t('The trap: no empty constructor', 'الفخ: مفيش constructor فاضي')}</${H2}>
          <${Errors} id="er-bird" lines=${[['class Animal {'], ['  String name;'], ['  Animal(String s) { name = s; }'], ['}'], ['class Bird extends Animal {'], ['  Bird( ) { name = "bird"; }', '  Bird( ) { super("bird"); }', 'Java puts an empty super( ) here, and Animal has <b>only</b> a constructor with a String. Nothing to call: compile error.', 'هنا Java حطت \u2066super( )‎\u2069 فاضية، والأب عنده constructor بـ String <b>بس</b>. مفيش حد تناديه: compile error.'], ['}']]} />
          ${S('<b>Two corrections:</b> write <code>super("bird");</code> in the child, or add <code>Animal( ) { }</code> to the parent.', '<b>ليها حلين:</b> تكتب <code>super("bird");</code> عند الابن، أو تضيف <code>Animal( ) { }</code> عند الأب.')}
          <${Box} kind="watch">${S('The slide\'s own Animal and Bird code has <b>exactly this error</b> ‡. Our version adds <code>Animal( ) { }</code>.', 'كود Animal و Bird في السلايد نفسه فيه <b>نفس الغلطة</b> ‡. إحنا زودنا <code>Animal( ) { }</code>.')}</${Box}>`, 3),

        page(html`
          <${H2}>${t('Trace 1: which parent constructor?', 'تتبع 1: أنهي constructor عند الأب؟')}</${H2}>
          <${Trace} id="tr-ab" code=${C.ab.s.slice(0, 14)} steps=${[
            [[11, 6, 7], null, '<code>new B(5)</code>: the first line is super(x), so 5 goes to <code>A(int x)</code>.', 'مع <code>new B(5)</code> أول سطر \u2066super(x)‎\u2069، فالـ 5 راحت لـ <code>A(int x)</code>.'],
            [2, '2', 'The parent runs first.', 'الأب اشتغل الأول.'],
            [8, '2 4', 'Then the rest of the child constructor.', 'وبعده باقي constructor الابن.'],
            [[12, 5], '2 4', '<code>new B( )</code>: no super line, so Java calls the empty <code>A( )</code>.', 'مع <code>new B( )</code> مفيش سطر super، فـ Java هتنادي <code>A( )</code> الفاضي.'],
            [1, '2 4 1', 'The parent first, again.', 'برضه الأب الأول.'],
            [5, '2 4 1 3', 'And the child. Only <b>one</b> parent constructor runs for each object.', 'وبعده الابن. مع كل object بيشتغل constructor <b>واحد</b> بس من عند الأب.']]} line=${true} />`, 3),

        page(html`
          <${H2}>${t('Trace 2: Person and Student', 'تتبع 2: Person و Student')}</${H2}>
          <${Trace} id="tr-per" code=${C.person.s.slice(0, 16)} steps=${[
            [[11, 2, 3], 'Person', 'new Student( ): first the parent. name = Tom.', 'مع \u2066new Student( )\u2069 الأب الأول. الاسم بقى Tom.'],
            [[7, 8], 'Student', 'Then its own body: level = 1.', 'وبعده جسم الابن: الـ level بـ 1.'],
            [[12, 2, 3], 'Person', 'The second object also calls <b>Person( )</b> first.', 'الـ object التاني برضه نادى <b>\u2066Person( )‎\u2069</b> الأول.'],
            [[12, 9], null, 'Then <code>Student(String s)</code>: name becomes Emily. It prints nothing and never sets level.', 'وبعدها <code>Student(String s)</code>: الاسم بقى Emily. مطبعش حاجة ومخزنش level.'],
            [13, 'Tom1', 'x: name from the parent, level from the child.', 'الـ x: الاسم من الأب، والـ level من الابن.'],
            [14, 'Emily0', 'y: nobody set its level, so 0.', 'الـ y: محدش إدى الـ level قيمة، يبقى صفر.'],
            [15, '0.0', 'gpa is a double nobody set.', 'الـ gpa نوعها double ومحدش لمسها.']]} />`, 3),

        page(html`
          <${H2}>${t('Four benefits (learn the wording)', 'أربع فوايد (احفظ الصيغة)')}</${H2}>
          <${OL} items=${A ? ['كود يتكتب مرة ويتستخدم كتير: <b>code reusability</b>', 'فيه <b>superclass واحد يخدم كذا subclass</b> في العيلة', 'بيمنع <b>التكرار</b> (duplicity and data redundancy)', 'بيقلل <b>المساحة والوقت</b> (space complexity and time complexity)'] : ['Frequent use of code written once, i.e. <b>code reusability</b>', '<b>One superclass can be used for the number of subclasses</b> in a hierarchy', 'It <b>avoids duplicity and data redundancy</b>', 'It is used to <b>avoid space complexity and time complexity</b>']} />
          <${Hand}>${t('reuse, one parent for many, no copies, less space and time', 'استخدم تاني، أب للكل، من غير نسخ، ومساحة ووقت أقل')}</${Hand}>`, 4),

        page(html`
          <${Box} kind="exam">${mq('q-reuse', /^Which feature of OOP indicates code reusability/)}</${Box}>
          ${S('<b>The book asks "why use inheritance in Java?" and gives two reasons:</b> for <b>method overriding</b> (so runtime polymorphism can be achieved) and for <b>code reusability</b>.', '<b>والكتاب بيقول سببين:</b> عشان الـ <b>method overriding</b> (فيبقى عندنا runtime polymorphism)، وعشان الـ <b>code reusability</b>.')}`, 4),

        page(html`
          <${H3}>${t('The book\'s example', 'مثال الكتاب')}</${H3}>
          <${Prog} p="prog" /><${Out} p="prog" />
          ${S('p uses the field of its own class (bonus) <b>as well as</b> the field of Employee (salary). salary is a float, so it prints 40000.0.', 'الـ p بيستخدم الـ bonus بتاعه <b>ومعاه</b> الـ salary اللي وارثه من Employee. ولأن salary نوعها float طبعت 40000.0.')}
          <${Hand}>${t('salary is written once, for every kind of employee', 'الـ salary اتكتبت مرة، لكل أنواع الموظفين')}</${Hand}>`, 4),

        page(html`
          <${H2}>${t('Not everything is inherited', 'مش كل حاجة بتتورث')}</${H2}>
          <${P}>${X('With extends the subclass inherits all the properties of the superclass <b>except for the private properties</b>.', 'مع extends الابن بيورث كل حاجة من الأب <b>ما عدا الـ private</b>.')}</${P}>
          <${Prog} p="age" to=${8} />
          ${S('<b>Error:</b> age has private access in Human. <b>Correction:</b> remove private, or make it public or protected (Lecture 5).', '<b>الـ error:</b> الـ age عليها private. <b>التصحيح:</b> شيل private، أو خليها public أو protected (المحاضرة 5).')}
          <${TB} cols="1.3fr 1fr" rows=${A ? [['عند الأب', 'الابن بياخده؟'], ['مش private', 'أيوه ‡ (الـ default في نفس الـ package)'], ['عليه private', 'لأ'], ['الـ constructors', 'لأ، بيناديها بس بـ <code>super( )</code>']] : [['In the parent', 'Does the child get it?'], ['not private', 'yes ‡ (default: in the same package)'], ['private', 'no'], ['constructors', 'no, only called with <code>super( )</code>']]} />`, 5),

        page(html`<${H2}>${t('What does Student get?', 'الـ Student هياخد إيه؟')}</${H2}><${Fig} name="oo-inherit" />`, 5),

        page(html`
          <${Box} kind="watch">${S('One word decides: <b>ALL</b> = False. Without it, the 2023/24 B key says True.', 'كلمة واحدة بتفرق: <b>ALL</b>. لو موجودة يبقى False. ومن غيرها، الـ key بتاع midterm <bdi dir="ltr">2023/24 B</bdi> معلم True.')}</${Box}>
          <${Box} kind="exam">${tf('tf1', [/^Inheritance allows the child class to inherit ALL/, /^Inheritance allows the child class to get a copy of methods/])}</${Box}>`, 5),
        page(html`<${Box} kind="exam">${tf('tf3', [/^Inheritance allows child class to get a copy of all/, /^Inheritance is achieved in Java/, /^When an object of a child class is created, constructor of parent/])}</${Box}>`, 5),

        page(html`
          <${H2}>${t('Family shapes', 'أشكال العيلة')}</${H2}>
          <${Fig} name="oo-shapes" />`, 6),

        page(html`
          <${P}>${X('<b>On the basis of class there can be three types</b> of inheritance in Java: single, multilevel and hierarchical. <b>Multiple and hybrid</b> are supported <b>through interface only</b>.', 'بالـ classes عندنا <b>3 أنواع</b>: single و multilevel و hierarchical. والـ <b>multiple والـ hybrid</b> عن طريق الـ <b>interface بس</b>.')}</${P}>
          <${Box} kind="pencil">
            <${Match} id="types" left=${['B from A', 'B from A, C from B', 'B from A, C from A', 'one child, two parents', 'a mix of types']} right=${['hierarchical', 'hybrid', 'single', 'multiple', 'multilevel']} answer=${[2, 4, 0, 3, 1]} /></${Box}>
          <${Hand}>${t('multiLEVEL is a chain, multiPLE is two parents', 'الـ multilevel سلسلة، والـ multiple أبين')}</${Hand}>`, 6),

        page(html`
          <${H3}>${t('The book\'s family', 'عيلة الكتاب')}</${H3}>
          <${Code} lines=${['class Animal { }', 'class Mammal extends Animal { }', 'class Reptile extends Animal { }', 'class Dog extends Mammal { }']} />
          <${UL} items=${A ? ['الـ Animal هو الـ superclass بتاع Mammal و Reptile.', 'الـ Mammal والـ Reptile الاتنين subclasses من Animal.', 'الـ Dog يعتبر subclass من <b>الاتنين</b>: Mammal و Animal.'] : ['Animal is the superclass of Mammal and of Reptile.', 'Mammal and Reptile are subclasses of Animal.', 'Dog is the subclass of <b>both</b> Mammal and Animal.']} />
          <${Box} kind="watch">${S('A class <b>cannot extend more than one class</b>: <code>class Dog extends Animal, Mammal { }</code> is illegal. (The book prints this line without the class name ‡.)', 'مينفعش class يعمل extends <b>لأكتر من واحد</b>: السطر <code>class Dog extends Animal, Mammal { }</code> غلط. (الكتاب كاتبه وناسي اسم الـ class ‡.)')}</${Box}>
          ${S('<b>However, a class can implement one or more interfaces.</b> That is how Java gets multiple inheritance (Lecture 7): <code>class Test extends Frame implements ActionListener</code>', '<b>لكن الـ class ينفع يعمل implements لواحد أو أكتر من الـ interfaces.</b> وده شكل الـ multiple inheritance في Java (المحاضرة 7): <code>class Test extends Frame implements ActionListener</code>')}`, 6),

        page(html`<${H2}>${t('Ask the object: instanceof', 'اسأل الـ object: instanceof')}</${H2}><${Fig} name="oo-isa" />`, 7),

        page(html`
          ${S('<b>instanceof</b> is the operator that checks IS-A and gives true or false. Mammal IS-A Animal, Dog IS-A Mammal, hence <b>Dog IS-A Animal as well</b>.', 'الـ <b>instanceof</b> بتسأل عن الـ IS-A والإجابة true أو false. الـ Mammal نوع من الـ Animal، والـ Dog نوع من الـ Mammal، يبقى الـ Dog <b>نوع من الـ Animal كمان</b>.')}
          <${Code} lines=${['Animal a = new Animal( );', 'Mammal m = new Mammal( );', 'Dog d = new Dog( );', '// print each one:', 'm instanceof Animal    // true', 'd instanceof Mammal    // true', 'd instanceof Animal    // true', 'a instanceof Dog       // false']} />
          ${S('The first three are the book\'s; we added the last one.', 'التلاتة الأولانيين بتوع الكتاب، والأخير إحنا زودناه.')}
          <${Box} kind="relax">${S('<b>implements</b> also gives IS-A: with <code>interface Animal { }</code> and <code>class Mammal implements Animal { }</code> the three lines are true again. A class <b>never extends</b> an interface.', 'كلمة <b>implements</b> كمان بتعمل IS-A: مع <code>interface Animal { }</code> و <code>class Mammal implements Animal { }</code> التلات سطور true برضه. والـ class <b>عمره ما يعمل extends</b> لـ interface.')}</${Box}>`, 7),

        page(html`
          <${H2}>${t('HAS-A: I own one', 'الـ HAS-A: عندي واحد')}</${H2}>
          ${S('<b>HAS-A</b> is based on usage: a class <b>has</b> a certain thing. In Java it is <b>aggregation</b>: an attribute whose type is another class (an entity reference).', 'الـ <b>HAS-A</b> معناها إن الـ class <b>عنده</b> حاجة. في Java دي الـ <b>aggregation</b>: attribute نوعه class تاني.')}
          <${Code} lines=${['class Van extends Vehicle {', '  private Speed sp;', '}']} />
          <${Two} a=${A ? ['الـ IS-A', 'الـ Van نوع من الـ Vehicle: extends.'] : ['IS-A', 'Van IS-A Vehicle: extends.']} b=${A ? ['الـ HAS-A', 'الـ Van عنده Speed: attribute.'] : ['HAS-A', 'Van HAS-A Speed: an attribute.']} />
          ${S('Why use it? For <b>code reusability</b>: it reduces duplication of code as well as bugs, and Speed can be reused in other applications. Employee, with id, name and <code>Address address;</code>, HAS-A address.', 'فايدته الـ <b>code reusability</b>: بيقلل التكرار والأخطاء، والـ Speed تتستخدم في برامج تانية. والـ Employee اللي جواه id و name و <code>Address address;</code> عنده Address.')}
          <${Hand}>${t('extends = I am one. Attribute = I have one', 'الـ extends يعني أنا نوع منه، والـ attribute يعني عندي واحد')}</${Hand}>`, 7),

        page(html`
          <${H3}>${t('Circle asks its Operation', 'الـ Circle بتطلب من الـ Operation')}</${H3}>
          <${Prog} p="circle" /><${Out} p="circle" />
          ${S('Circle does not calculate the square itself, it asks its Operation object: square(5) = 25, and 3.14 * 25 = <b>78.5</b>.', 'الـ Circle مش بتحسب المربع بنفسها، بتطلبه من الـ object اللي اسمه op:<span class="ltr">square(5) = 25, 3.14 * 25 = 78.5</span>')}`, 7),

        page(html`
          <${H3}>${t('Emp and Address', 'مثال Emp و Address')}</${H3}>
          <${Prog} p="emp" to=${17} />
          <${Out} p="emp" />
          ${S('Each Emp receives an Address <b>object</b> in its constructor.', 'كل Emp بياخد <b>object</b> من Address في الـ constructor.')}`, 7),

        page(html`
          <${H2}>${t('Same method, my way', 'نفس الـ method، بس بطريقتي')}</${H2}>
          <${Def}>${X('<b>Method overriding</b> is two or more methods within a <b>class and its parent class</b>, having the <b>same name, parameter types, number and arrangement</b>. Also they have the <b>same return type</b>.', 'الـ <b>method overriding</b>: methods موجودة في <b>الـ class والأب بتاعه</b>، بنفس <b>الاسم ونوع وعدد وترتيب الـ parameters</b>، وكمان <b>نفس الـ return type</b>.')}</${Def}>
          <${Box} kind="exam">${mq('q-redef', /means redefinition of the same method/)}</${Box}>`, 8),

        page(html`
          <${Prog} p="move" to=${15} />
          <${Two} a=${A ? ['الـ \u2066move( )‎\u2069 في Bird', 'دي <b>overriding</b> للي عند الأب.'] : ['move( ) in Bird', '<b>Overrides</b> the one in Animal.']} b=${A ? ['الـ \u2066move(int n)‎\u2069', 'دي <b>overloading</b> جوه Animal.'] : ['move(int n)', '<b>Overloading</b> inside Animal.']} />
          ${S('‡ As printed, the slide does not compile: Animal has only Animal(String s). <code>Animal( ) { }</code> is our addition.', 'ملحوظة ‡: كود السلايد زي ما هو مش بيعمل compile، لأن الأب عنده constructor بـ String بس. سطر <code>Animal( ) { }</code> إحنا اللي زودناه.')}`, 8),

        page(html`
          <${H3}>${t('Trace 3: who moves how?', 'تتبع 3: مين بيتحرك إزاي؟')}</${H3}>
          ${S('In short: the child <b>redefines</b> a method of its parent. The benefit: a behavior <b>specific to the subclass type</b>.', 'بالمختصر: الابن <b>بيعيد تعريف</b> method موجودة عند الأب، عشان يبقى ليه <b>تصرف خاص بيه</b>.')}
          <${Trace} id="tr-mv" code=${['Bird b1 = new Bird( );', 'b1.move( );', 'b1.move(2);', 'Animal a1 = new Animal( );', 'a1.move( );']} steps=${[
            [0, null, 'Animal( ) first, then Bird( ): name = bird, num_legs = 2.', 'الأب الأول، وبعده الابن: الاسم bird و num_legs بـ 2.'],
            [1, 'I can move and fly', 'The version of Bird.', 'نسخة Bird.'],
            [2, 'I move with 2legs', 'Bird <b>inherits</b> move(int n). The slide leaves no space before legs.', 'الـ Bird <b>وارث</b> اللي بتاخد رقم. والسلايد مش سايبة مسافة قبل legs.'],
            [3, null, 'A plain Animal.', 'ده object عادي من الأب.'],
            [4, 'I can move', 'Overriding does <b>not change the parent</b>.', 'الـ overriding <b>مغيرش حاجة عند الأب</b>.']]} />`, 8),

        page(html`
          <${Box} kind="exam" title="Final 2022/23, Second Term (6 marks)">${Q('Define, with java code examples, method overriding.')}</${Box}>
          <${Reveal} id="w-ovr">${S('The definition of two pages ago, then:', 'التعريف اللي فات، وبعده:')}<${Gap} /><${Prog} p="essay" /><${Gap} />${S('<b>Add the rules:</b> access not narrower than the parent\'s, final methods cannot be overridden, static by static only.', '<b>زوّد القواعد:</b> الـ access ميبقاش أضيق من الأب، والـ final مينفعش، والـ static بـ static بس.')}</${Reveal}>`, 8),

        page(html`
          <${H2}>Overloading vs. overriding</${H2}>
          <${TB} cols="116px 1fr 1fr" rows=${A ? [['', 'overloading', 'overriding'], ['فين؟', 'نفس الـ class', 'الـ class والأب بتاعه'], ['الاسم', 'نفسه', 'نفسه'], ['الـ parameters', '<b>مختلفة</b>', '<b>نفسها بالظبط</b>'], ['الـ return type', 'حر، لو الـ parameters اختلفت', 'نفسه'], ['محتاج inheritance؟', 'لأ', 'أيوه'], ['للـ constructors؟', 'أيوه', 'لأ'], ['بيتحدد إمتى؟', 'وقت الـ compile ‡', 'وقت التشغيل (نوع الـ object)']] : [['', 'Overloading', 'Overriding'], ['Where', 'same class', 'class and its parent class'], ['Name', 'same', 'same'], ['Parameters', '<b>different</b>', '<b>the same exactly</b>'], ['Return type', 'free, if the parameters differ', 'the same'], ['Needs inheritance?', 'no', 'yes'], ['For constructors?', 'yes', 'no'], ['Chosen at', 'compile time ‡', 'run time (object type)']]} />
          ${S('Different means: <b>types, number, arrangement or all</b>. This is Essay 12 of the revision sheet: write the two definitions and one code each.', 'كلمة مختلفة يعني: <b>النوع أو العدد أو الترتيب أو كله</b>. وده سؤال Essay 12 في الـ revision sheet: اكتب التعريفين ومع كل واحد كود.')}`, 9),

        page(html`
          <${Fireside} sub=${t('Tonight: two words that sound alike', 'الليلة: كلمتين شبه بعض')} />
          <${Chat} names=${['Overloading', 'Overriding']} lines=${A ? [[0, 'أنا شغال جوه class واحد.'], [1, 'أنا محتاج أب وابن.'], [0, 'لازم الـ parameters عندي تختلف.'], [1, 'وأنا لازم تبقى نفسها بالظبط.'], [0, 'الـ constructors بيحبوني.'], [1, 'أنا عمري ما قربت منهم.'], [0, 'الـ compiler بيختار من بدري ‡.'], [1, 'وأنا بستنى لحد التشغيل، وأشوف الـ object.'], [0, 'واحنا الاتنين polymorphism.'], [1, 'في دي عندك حق.']] : [[0, 'I live inside one class.'], [1, 'I need a parent and a child.'], [0, 'My parameters must differ.'], [1, 'Mine must be exactly the same.'], [0, 'Constructors love me.'], [1, 'I never touch them.'], [0, 'The compiler picks early ‡.'], [1, 'I wait for run time and look at the object.'], [0, 'We are both polymorphism.'], [1, 'There you are right.']]} />
          <${Hand}>${t('overLOAD: more load in one class. overRIDE: the child rides over the parent (our trick)', 'حيلة من عندنا: الـ load حمل زيادة في نفس الـ class، والـ ride الابن راكب فوق الأب')}</${Hand}>`, 9),

        page(html`<${H2}>${t('Turn the three switches', 'لعب في التلات مفاتيح')}</${H2}><${Fig} name="oo-versus" />`, 9),

        page(html`
          <${H2}>${t('Three traps', 'تلات فخاخ')}</${H2}>
          <${OL} items=${A ? ['نفس الاسم ونفس الـ parameters في <b>نفس الـ class</b>: لا دي ولا دي، ده <b>compile error</b>.', 'نفس الاسم و parameters <b>مختلفة</b> عند الأب والابن: بتعريفات المادة لا دي ولا دي. في Java الحقيقية اسمها overloading ‡، والأكيد إنها <b>مش overriding</b>.', 'لو الجملة قالت <b>constructor</b> overriding تبقى غلط: الصح <b>method</b> overriding.'] : ['Same name and <b>same</b> parameters in the <b>same</b> class: neither. It is a <b>compile error</b>.', 'Same name and <b>different</b> parameters in parent and child: by the course definitions neither. Real Java calls it overloading ‡. It is certainly <b>not overriding</b>.', 'If the sentence says <b>constructor</b> overriding, it is wrong: it is <b>method</b> overriding.']} />
          <${Hand} red=${true}>${t('read three words: the same or different? one class or two? method or constructor?', 'اقرا تلات كلمات: نفسها ولا مختلفة؟ class واحد ولا اتنين؟ method ولا constructor؟')}</${Hand}>`, 9),

        page(html`
          <${Box} kind="exam">${mq('q-none', /^Two methods with the same name and different parameters defined in parent/)}</${Box}>
          <${Box} kind="watch">${S('Five things must be the same: name, types, number, arrangement, return type. And there must be <b>a parent and a child</b>.', 'خمس حاجات لازم تبقى زي بعض: الاسم والأنواع والعدد والترتيب والـ return type. ولازم يبقى فيه <b>أب وابن</b>.')}</${Box}>`, 9),

        page(html`<${Box} kind="exam">${tf('tf2', [/^Two or more methods with same name and parameters defined in parent and child/, /^Overriding is defining two methods/, /^Two methods with same name and parameters defined in the same class/])}</${Box}>`, 9),

        page(html`
          <${H2}>${t('The rules of the house (book)', 'قوانين البيت (من الكتاب)')}</${H2}>
          <${OL} items=${A ? ['الـ <b>argument list</b> نفسها بالظبط.', 'الـ <b>return type</b> نفسه أو <b>subtype</b> منه.', 'الـ <b>access</b> مينفعش يبقى <b>أضيق</b>: لو الأصلية public، متبقاش private ولا protected.', 'لازم الـ method تكون <b>متورثة</b> أصلًا.', 'الـ <b>final</b> مينفعش يتعملها override.', 'الـ <b>static</b> مبيتعملهاش override، بس ممكن تتكتب تاني (<b>re-declared</b>).'] : ['The <b>argument list</b> should be exactly the same.', 'The <b>return type</b> should be the same or a <b>subtype</b> of it.', 'The <b>access level cannot be more restrictive</b>: if the superclass method is public, the new one cannot be private or protected.', 'Instance methods can be overridden only if they are <b>inherited</b>.', 'A method declared <b>final</b> cannot be overridden.', 'A method declared <b>static</b> cannot be overridden but can be <b>re-declared</b>.']} />
          <${Box} kind="watch">${S('Lecture 6 says rule 6 as "static methods are overridden by static methods only". Use <b>that wording</b> in the exam.', 'المحاضرة 6 بتقول القاعدة 6 كده: <span class="ltr">"static methods are overridden by static methods only"</span> اكتب <b>الصيغة دي</b> في الامتحان.')}</${Box}>`, 10),

        page(html`<${H2}>${t('Compile the rules', 'جرّب القواعد بنفسك')}</${H2}><${Fig} name="oo-overrule" />`, 10),

        page(html`
          <${H3}>${t('Rules 7 to 11', 'القواعد من 7 لـ 11')}</${H3}>
          <${OL} from=${7} items=${A ? ['اللي <b>مبيتورثش مبيتعملوش override</b>.', 'في <b>نفس الـ package</b>: أي method مش private ومش final.', 'في <b>package تانية</b>: بس الـ public والـ protected اللي مش final.', 'ممكن ترمي أي <b>unchecked exception</b>. لكن مش checked exception جديدة أو أوسع من الأصلية، ينفع أضيق أو أقل.', 'الـ <b>constructors</b> مينفعش يتعملها override.'] : ['If a method <b>cannot be inherited</b>, it cannot be overridden.', 'A subclass in the <b>same package</b> can override any method that is not <b>private or final</b>.', 'A subclass in a <b>different package</b>: only the non-final methods declared <b>public or protected</b>.', 'It can throw any <b>unchecked exceptions</b>, but not <b>checked</b> ones that are new or broader; narrower or fewer is fine.', '<b>Constructors</b> cannot be overridden.']} />
          <${Code} lines=${C.narrow.s} />
          ${S('Rule 3 broken: no modifier is <b>narrower than public</b>. <b>Correction:</b> <code>public void show( ) { }</code>', 'هنا القاعدة 3 اتكسرت: من غير modifier يبقى <b>أضيق من public</b>. <b>التصحيح:</b> <code>public void show( ) { }</code>')}`, 10),

        page(html`
          <${Box} kind="pencil">${S('This method is in the parent. Can a child in the same package override it?', 'الـ method دي عند الأب. ينفع ابن في نفس الـ package يعملها override؟')}
            <${Sort} id="can" bins=${[['✓', t('can be overridden', 'ينفع')], ['✗', t('cannot', 'مينفعش')]]} items=${[['<code>void show( )</code>', 0], ['<code>public void show( )</code>', 0], ['<code>final void show( )</code>', 1], ['<code>private void show( )</code>', 1], ['<code>protected void show( )</code>', 0], [t('a constructor', 'الـ constructor'), 1]]} /></${Box}>
          ${S('<code>public</code> can be overridden by public <b>only</b>. <code>private</code> is not inherited, so there is nothing to override.', 'الـ <code>public</code> بـ public <b>بس</b>. والـ <code>private</code> مبتتورثش، فمفيش حاجة تتعمل override أصلًا.')}
          <${Hand}>${t('final, private, constructor: three times no', 'الـ final والـ private والـ constructor: تلات مرات لأ')}</${Hand}>`, 10),

        page(html`
          <${H2}>${t('super has two jobs', 'كلمة super ليها شغلتين')}</${H2}>
          <${Two} a=${A ? ['<code>super( )</code>', 'بتنادي <b>constructor</b> الأب.'] : ['<code>super( )</code>', 'calls the parent\'s <b>constructor</b>.']} b=${A ? ['<code>super.move( )</code>', 'بتنادي <b>نسخة الأب</b> من method معمولها override.'] : ['<code>super.move( )</code>', 'calls the <b>superclass version</b> of an overridden method.']} />
          <${Prog} p="dog" to=${15} />
          <${Reveal} id="dog" label=${t('What does it print?', 'هيطبع إيه؟')}><${Out} p="dog" /></${Reveal}>`, 11),

        page(html`
          <${H2}>${t('Animal b = new Dog( );', 'السطر \u2066Animal b = new\u00a0\u2066Dog( )\u2069;\u2069')}</${H2}>
          <${P}>${X('A <b>superclass reference can refer to a subclass object</b>. The opposite, <code>Dog d = new Animal( );</code>, does not compile ‡.', '<b>متغير من نوع الأب ينفع يشاور على object من الابن</b>. العكس <code>Dog d = new Animal( );</code> مش بيعمل compile ‡.')}</${P}>
          <${Talk} who="compiler">${X('I look at the <b>variable</b>. It says Animal. Does Animal have move( )? Yes. Pass.', 'أنا ببص على <b>المتغير</b>. مكتوب Animal. الـ Animal عنده \u2066move( )‎\u2069؟ أيوه. عدّي.')}</${Talk}>
          <${Talk} who="cpu" flip=${true}>${X('I look at the <b>object</b>. It is a Dog. So I run the move( ) of Dog.', 'وأنا ببص على <b>الـ object</b>. ده Dog. يبقى أشغّل الـ \u2066move( )‎\u2069 بتاعة Dog.')}</${Talk}>
          <${Box} kind="bullets">${S('<b>Compile time: reference type. Run time: object type.</b>', '<b>وقت الـ compile: نوع المتغير. وقت التشغيل: نوع الـ object.</b>')}</${Box}>`, 11),

        page(html`<${H2}>${t('Two questions, two times', 'سؤالين، في وقتين')}</${H2}><${Fig} name="oo-dispatch" />`, 11),

        page(html`
          <${H2}>${t('The dog that cannot bark', 'الكلب اللي مش عارف يهوهو')}</${H2}>
          <${Errors} id="er-bark" lines=${[['class Animal {'], ['  public void move( ) { }'], ['}'], ['class Dog extends Animal {'], ['  public void move( ) { }'], ['  public void bark( ) { }'], ['}'], ['// in main:'], ['Animal b = new Dog( );', 'Dog b = new Dog( );', 'The error appears at b.bark( ): cannot find symbol. This is the line to <b>correct</b> ‡: make b a Dog.', 'الـ error بيظهر عند \u2066b.bark( )\u2069، بس ده السطر اللي <b>بيتصلح</b> ‡: خلي المتغير نوعه Dog.'], ['b.move( );'], ['b.bark( );    // error is here']]} />
          ${S('<b>Reason:</b> b\'s reference type Animal does not have a method by the name of bark. It does not matter that the object is a Dog. Message: <i>cannot find symbol, method bark( ), location class Animal</i>.', '<b>السبب:</b> نوع المتغير Animal، والـ Animal مفيهوش method اسمها bark. مش فارق إن الـ object نفسه Dog. والرسالة:<span class="ltr">cannot find symbol, method bark( )</span>')}`, 11),

        page(html`
          <${H2}>Dynamic method dispatch</${H2}>
          <${Def}>${X('The mechanism by which <b>a call to an overridden method is resolved at run time</b>, rather than compile time.', 'الـ <b>dynamic method dispatch</b>: Java بتحدد أنهي نسخة من الـ method اللي معمولها override هتشتغل <b>وقت التشغيل</b>، مش وقت الـ compile.')}</${Def}>
          <${UL} items=${A ? ['ده اللي بيعمل الـ <b>run-time polymorphism</b> في Java.', 'الـ class العام يحدد الـ methods المشتركة، وكل ابن يكتب طريقته.', '<b>القاعدة:</b> اللي بيحدد النسخة هو <b>نوع الـ object</b>، مش نوع المتغير.'] : ['This is how Java implements <b>run-time polymorphism</b>.', 'A general class specifies the methods common to all of its derivatives; subclasses define the specific implementation of some or all of them.', '<b>The rule:</b> it is the <b>type of the object being referred to</b>, not the type of the reference variable, that determines which version is executed.']} />
          ${S('<b>Polymorphism</b> (book 5.2) is the ability of an object to take on many forms. Its most common use: a <b>parent class reference refers to a child class object</b>.', 'الـ <b>polymorphism</b>: قدرة الـ object إنه ياخد كذا شكل. وأشهر استخدام ليه: <b>متغير من نوع الأب يشاور على object من الابن</b>.')}
          <${Hand}>${t('ask the object, not the variable', 'اسأل الـ object، مش المتغير')}</${Hand}>`, 12),

        page(html`
          <${H3}>${t('Trace 4: one variable, three answers', 'تتبع 4: متغير واحد، وتلات إجابات')}</${H3}>
          ${S('B and C extend A. Each class has its own <code>callme( )</code>.', 'الـ B والـ C وارثين من A، وكل class ليه <code>callme( )</code> بتاعته.')}
          <${Trace} id="tr-disp" code=${C.disp.s.slice(14, 21).map(l => l.trim())} steps=${[
            [[0, 1, 2], null, 'Three objects: an A, a B and a C.', 'تلاتة objects: واحد A وواحد B وواحد C.'],
            [3, null, 'r is of type A, <b>all the time</b>. No object yet.', 'الـ r نوعه A <b>طول الوقت</b>. لسه مفيش object.'],
            [4, C.disp.o[0], 'r refers to the A object.', 'الـ r بيشاور على object من A.'],
            [5, C.disp.o[1], 'Now it refers to a B object, so the version of B runs.', 'دلوقتي بيشاور على object من B، فنسخة B اشتغلت.'],
            [6, C.disp.o[2], 'And now a C. If the variable type decided, we would see A three times.', 'ودلوقتي C. لو نوع المتغير هو اللي بيحدد كنا شفنا A تلات مرات.']]} />`, 12),

        page(html`
          <${H3}>${t('Trace 5: super inside an override', 'تتبع 5: كلمة super جوه الـ override')}</${H3}>
          <${Trace} id="tr-sub" line=${true} code=${C.sub.s.slice(0, 13)} steps=${[
            [[10, 5], null, 'b is a Base variable, the object is a Sub: run f of <b>Sub</b> with x = 3.', 'المتغير Base والـ object Sub: نشغّل f بتاعة <b>Sub</b> والـ x بـ 3.'],
            [[6, 2], 'B4', 'super.f(x + 1) sends 4 to the parent version.', 'السطر \u2066super.f(x + 1)\u2069 بعت 4 لنسخة الأب.'],
            [7, 'B4 S3', 'x of Sub is still <b>3</b>: only a copy was sent.', 'الـ x بتاعة Sub لسه <b>3</b>: اللي اتبعت نسخة.'],
            [[11, 2], 'B4 S3 B3', 'A plain Base object: only the parent version.', 'هنا object عادي من Base: نسخة الأب بس.']]} />`, 12),

        page(html`
          <${Box} kind="pencil">${S('<b>Trace 6, alone.</b> play( ) is written in Game only. What is printed?', '<b>تتبع 6، لوحدك.</b> الـ \u2066play( )‎\u2069 مكتوبة في Game بس. هيتطبع إيه؟')}
            <${Prog} p="game" /><${Gap} />
            <${Reveal} id="game"><${Out} p="game" /><${Gap} h=${4} />${S('play( ) is inherited, but the object is a <b>Chess</b>, so <code>start( )</code> inside it is the one of Chess.', 'الـ \u2066play( )‎\u2069 متورثة، بس الـ object نوعه <b>Chess</b>، فـ <code>start( )</code> اللي جواها هي بتاعة Chess.')}</${Reveal}></${Box}>`, 12),

        page(html`
          <${Box} kind="exam" title="Midterm 2022/23, Form C (6 marks)">${Q('Create a class called Employee: a name and a department (strings), salary and overtime (double). calc_over returns the result of multiplying number of overtime hours by salary per hour. Create another class which is a child of Employee called Manager; its constructor receives his department as a parameter and initializes the department attribute by it.')}</${Box}>
          <${Box} kind="relax">${S('<b>The plan:</b> shared attributes and the calculating method in the parent. In the child: <b>extends</b>, and a constructor that puts its parameter into an <b>inherited</b> attribute.', '<b>الخطة:</b> الـ attributes المشتركة والـ method عند الأب. وعند الابن: <b>extends</b>، و constructor بيحط الـ parameter في attribute <b>وارثه</b>.')}</${Box}>
          <${Hand} red=${true}>${t('do not declare department again in Manager', 'متعرفش department تاني في Manager')}</${Hand}>`, 13),

        page(html`
          <${Reveal} id="w-man"><${Prog} p="manager" /><${Gap} /><${Out} p="manager" /><${Gap} />
          ${S('main is not asked for; it only shows that the classes work. department and calc_over are written once and used by inheritance.', 'الـ main مش مطلوبة، بس بتوري إن الكود شغال. الـ department والـ calc_over اتكتبوا مرة واحدة والابن وارثهم.')}</${Reveal}>`, 13),

        page(html`
          <${H3}>${t('The same pattern again: Truck', 'نفس الفكرة تاني: Truck')}</${H3}>
          ${S('Vehicle: model, color (strings), speed, distance (double); get_time returns distance over speed. Truck is a child whose constructor receives its color.', 'الـ Vehicle: model و color و speed و distance، والـ get_time بترجّع المسافة على السرعة. والـ Truck ابن، والـ constructor بتاعه بياخد اللون.')}
          <${Reveal} id="w-tr"><${Prog} p="truck" /><${Gap} /><${Out} p="truck" /></${Reveal}>`, 13),

        page(html`
          <${H2}>${t('Two classes, find the errors: checklist', 'اتنين classes وطلّع الغلط: راجع دول')}</${H2}>
          <${OL} items=${A ? ['الابن بيستخدم حاجة <b>private</b> عند الأب؟', 'الأب عنده <b>constructor فاضي</b>، لو الابن مش كاتب \u2066super(...)‎\u2069؟ ومش private؟', 'الـ override عامل <b>access أضيق</b> أو return type تاني؟', 'فيه أكتر من class بعد <b>extends</b>؟', 'الأب عليه <b>final</b>؟ يبقى مبيتورثش.', 'الاتنين في <b>packages مختلفة</b>؟ اللي الابن بيستخدمه، حتى الـ constructor، لازم public أو protected، والـ import مظبوط (المحاضرة 5).', 'الكتابة: String و extends والحروف الكبيرة، و new بأقواس.'] : ['Does the child use a <b>private</b> member of the parent?', 'Does the parent have an <b>empty constructor</b>, if the child does not call super(...)? Is it private?', 'Does an overriding method have <b>narrower access</b> or another return type?', 'More than one class after <b>extends</b>?', 'Is the parent class <b>final</b>? Then it cannot be extended.', 'Are they in <b>different packages</b>? The members and the constructor the child uses must be public or protected, and the import must match (Lecture 5).', 'Spelling: String, extends, capital letters, new with parentheses.']} />`, 13),

        page(html`
          <${H3}>${t('Use the checklist: three errors', 'استخدم اللستة: تلات غلطات')}</${H3}>
          <${Errors} id="er-sav" lines=${[['class Account {'], ['  private double balance;', '  public double balance;', 'balance is <b>private</b>, and the child uses it. Public or protected.', 'الـ balance عليها <b>private</b> والابن بيستخدمها. خليها public أو protected.'], ['  Account(double b) { balance = b; }'], ['  public void print( ) {'], ['   System.out.println("B = "+balance);}'], ['}'], ['class Saving extends Account {'], ['  Saving( ) { balance = 500; }', '  Saving( ) { super(500); }', 'Account has no empty constructor for the automatic super( ). Or add <code>Account( ) { }</code> to the parent.', 'الأب معندوش constructor فاضي للـ \u2066super( )‎\u2069 اللي بتتحط لوحدها. أو ضيف <code>Account( ) { }</code> عند الأب.'], ['  void print( ) {', '  public void print( ) {', 'The parent method is <b>public</b>: the child cannot be more restrictive.', 'الـ method عند الأب <b>public</b>، والابن مينفعش يضيق الـ access.'], ['   System.out.println("S = "+balance);}'], ['}']]} />
          <${Reveal} id="sav-o" label=${t('new Saving( ).print( ) after correction', 'الناتج بعد التصحيح')}><${Out} p="saving" /></${Reveal}>`, 13),

        page(html`
          <${H2}>${t('Write it as the doctors do', 'اكتبها زي الدكاترة')}</${H2}>
          <${TB} cols="1fr 1fr 1fr" rows=${[[t('Error line', 'السطر الغلط'), t('Reason', 'السبب'), t('Correction', 'التصحيح')], ['<code>void print( )</code>', t('more restrictive than public', 'أضيق من public'), '<code>public void print( )</code>']]} />
          ${S('Then the output after correction, and the class diagram if asked.', 'وبعدها الـ output بعد التصحيح، والـ class diagram لو مطلوب.')}
          <${H3}>${t('Trace the output in this order', 'تتبع الـ output بالترتيب ده')}</${H3}>
          <${OL} items=${A ? ['الـ constructor بتاع الأب', 'جسم constructor الابن', 'سطور الـ main واحد واحد'] : ['the parent constructor', 'the child constructor body', 'the lines of main, one by one']} />
          <${Box} kind="watch">${S('An attribute nobody set prints null, 0 or 0.0. And <b>void Student( ) is not a constructor</b>: new does not run it.', 'اللي محدش إداله قيمة بيطلع null أو صفر. و <code>void Student( )</code> <b>مش constructor</b>: الـ new مش بتشغّلها.')}</${Box}>`, 13),

        page(html`
          <${H3}>${t('One more override for your essay', 'مثال override كمان للـ essay')}</${H3}>
          <${Prog} p="printer" /><${Out} p="printer" />
          ${S('The object of the parent uses the original version, the object of the child uses the new one. (Revision Sheet 1, Essay 3)', 'الـ object بتاع الأب بيستخدم النسخة الأصلية، وبتاع الابن بيستخدم الجديدة. (Revision Sheet 1، سؤال Essay 3)')}`, 13),

        page(html`
          <${Bullets} items=${A ? ['الـ <b>extends</b>: الابن الأول وبعده الأب. أب واحد بس.', 'من غير extends الـ class بيورث من <b>Object</b>.', 'الـ <b>constructor بتاع الأب الأول</b>، و \u2066super( )‎\u2069 أول سطر.', 'مبيتورثش: الـ <b>private</b> والـ <b>constructors</b>.', 'بالـ classes: single و multilevel و hierarchical. والـ multiple والـ hybrid بالـ interface بس.', 'الـ IS-A بـ extends، والـ HAS-A بـ attribute.', 'الـ overloading: نفس الـ class و parameters مختلفة. الـ overriding: أب وابن وكل حاجة نفسها.', 'الـ access عند الابن ميبقاش <b>أضيق</b>.', 'الـ compile بيبص على <b>المتغير</b>، والتشغيل على <b>الـ object</b>.'] : ['<b>extends</b>: child first, then parent. One parent only.', 'No extends: the class extends <b>Object</b>.', 'The <b>parent constructor runs first</b>; super( ) is the first line.', 'Not inherited: <b>private</b> members and <b>constructors</b>.', 'By classes: single, multilevel, hierarchical. Multiple and hybrid: interface only.', 'IS-A = extends. HAS-A = an attribute.', 'Overloading: same class, different parameters. Overriding: parent and child, all the same.', 'The access in the child is never <b>narrower</b>.', 'Compile time looks at the <b>variable</b>, run time at the <b>object</b>.']} />`, 13),

        page(html`
          <div className="hf-end">
            <${H1}>${t('Welcome to the family', 'نورت العيلة')}</${H1}>
            <${P}>${t('Next chapter: public, protected, default, private. Who may open which door?', 'الفصل الجاي: الـ public والـ protected والـ default والـ private. مين يفتح أنهي باب؟')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [4], t: Date.now() } }}>${t('Take the Lecture 4 quiz', 'حل كويز المحاضرة 4')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 4, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 4, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`, 13)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
