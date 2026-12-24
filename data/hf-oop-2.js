// Head First chapter for Object Oriented Programming Lecture 2 (built on hf.js), English + Egyptian Arabic, same pages in both.
// The characteristics of OOP: class, object, abstraction, encapsulation, polymorphism, inheritance, association with composition and aggregation, the class Object, and how to recognise each one in a question.
// Every fact comes from the lecture's notes; every program was compiled with javac and run.
(function () {
  const H = window.HF; H.chapters.oop = H.chapters.oop || {};
  const { html } = H.K;

  if (!document.getElementById('hf-css-oop2')) {
    const s = document.createElement('style'); s.id = 'hf-css-oop2';
    s.textContent = `
.hfb .hf-code, .hfb .hf-oop2-tb, .hfb .hf-oop2-scr, .hfb .hf-mcq code, .hfb .hf-mcq pre{ font-variant-ligatures:none; }
.hfb .hf-oop2-snug .hf-mcq pre{ font-size:12px; line-height:1.3; padding:6px 8px; margin:4px 0; }
.hfb .hf-oop2-snug .hf-mcq .hf-opts button{ padding:4px 9px; }
.hfb .hf-oop2-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-oop2-tb > span{ padding:4px 6px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; overflow-wrap:anywhere; }
.hfb .hf-oop2-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-oop2-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-oop2-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); font-size:13px; line-height:1.48; }
.hfb .hf-oop2-tb.mono > span:not(.h):not(.k){ font-family:var(--mono); font-size:13px; } .hfb .hf-oop2-tb code{ font-family:var(--mono); font-size:13px; }
.hfb .hf-oop2-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-oop2-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; }
.hfb .hf-oop2-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); } .hf-ar .hf-oop2-two b.t{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-oop2-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-oop2-two p{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.52; }
.hfb .hf-oop2-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; }
.hfb .hf-oop2-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-oop2-ol li > i{ position:absolute; left:0; top:0; width:20px; height:20px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/20px var(--body); text-align:center; font-style:normal; }
.hf-ar .hf-oop2-ol li{ font-family:"IBM Plex Sans Arabic", var(--body); padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-oop2-ol li > i{ left:auto; right:0; top:1px; }
.hfb .hf-oop2-ol code, .hfb .hf-oop2-two code{ font-family:var(--mono); font-size:.88em; background:var(--hf-grey); padding:0 3px; border-radius:3px; }
.hfb .hf-oop2-scr{ border:1.5px solid var(--hf-line); border-radius:6px; padding:5px 9px 6px; direction:ltr; text-align:left; background:var(--paper); }
.hfb .hf-oop2-scr small{ display:block; font:700 12.5px/1.3 var(--body); color:var(--graphite); } .hf-ar .hf-oop2-scr small{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-oop2-scr div{ font:600 13px/1.38 var(--mono); white-space:pre-wrap; color:var(--ink); }
.hfb .hf-oop2-c .hf-code{ font-size:12.4px; line-height:1.38; padding:6px 7px; } .hfb .hf-oop2-c .hf-code > div{ min-height:1.38em; }
.hfb .hf-oop2-q{ margin:0; direction:ltr; text-align:left; font:600 14px/1.36 var(--body); color:var(--ink); }
.hfb .hf-oop2-uml{ width:172px; margin:0 auto; border:2px solid var(--hf-line); background:var(--paper); direction:ltr; text-align:left; } .hfb .hf-oop2-uml div{ font:600 13px/1.4 var(--mono); padding:4px 9px; border-top:2px solid var(--hf-line); white-space:pre; } .hfb .hf-oop2-uml div:first-child{ border-top:0; text-align:center; font-weight:800; background:color-mix(in srgb, var(--hf-k) 18%, var(--paper)); }
.hfb .hf-oop2-umlr{ display:grid; grid-template-columns:172px 1fr; gap:8px; direction:ltr; align-items:center; }
.hfb .hf-oop2-mem{ display:grid; gap:8px; direction:ltr; } .hfb .hf-oop2-mem > div{ display:grid; grid-template-columns:52px 30px 1fr; align-items:center; } .hfb .hf-oop2-mem b{ border:1.8px solid var(--hf-line); border-radius:7px; padding:6px 2px; text-align:center; font:700 13.5px/1.2 var(--mono); background:var(--paper); } .hfb .hf-oop2-mem i{ font:700 18px/1 var(--mono); font-style:normal; text-align:center; color:var(--hf-k); } .hfb .hf-oop2-mem span{ border:1.8px solid var(--hf-line); border-radius:9px; padding:6px 9px; font:600 13px/1.45 var(--mono); background:var(--hf-grey); }
.hfb .hf-oop2-idx{ display:flex; justify-content:center; direction:ltr; } .hfb .hf-oop2-idx span{ width:34px; text-align:center; border:1.6px solid var(--hf-line); margin-left:-1.6px; font:700 17px/32px var(--mono); background:var(--paper); } .hfb .hf-oop2-idx span small{ display:block; font:700 13px/20px var(--mono); background:var(--hf-grey); color:var(--hf-k); }
.hfb .hf-oop2-svg{ display:block; width:100%; height:auto; direction:ltr; } .hfb .hf-oop2-svg text{ font:600 14px/1 var(--body); fill:var(--ink); } .hfb .hf-oop2-svg .sh{ fill:var(--paper); stroke:var(--hf-line); stroke-width:1.8; } .hfb .hf-oop2-svg .sh.c{ fill:color-mix(in srgb, var(--hf-k) 16%, var(--paper)); stroke:var(--hf-k); } .hfb .hf-oop2-svg .ln{ fill:none; stroke:var(--hf-line); stroke-width:1.6; } .hfb .hf-oop2-svg .hd{ fill:var(--hf-line); }
`;
    document.head.appendChild(s);
  }

  // the programs of this book: each one was compiled with javac and run; OUT holds what Java really printed
  const C = {
    vehicles: ['class Vehicles', '{', '  int num_of_tyres, serial, horse_power;', '  double acceleration;', '  String brand, model;', '  double calc_acceleration(double d)', '  { return d * 100; }', '}'],
    Vehicle: ['class Vehicle', '{', '  int serial;', '  public static void main(String args[ ])', '  {', '    Vehicle v = new Vehicle( );', '    v.serial = 3273;', '    System.out.println(v.serial);', '  }', '}'],
    student: ['class Student', '{', '  String name;', '  int id, level;', '  double GPA;', '}'],
    Caps: ['class Vehicle', '{', '  private int x;', '  protected double y;', '  public void setX(int n) { x = n; }', '  public int getX( ) { return x; }', '}', 'class Test', '{', '  public static void main(String args[ ])', '  {', '    Vehicle v = new Vehicle( );', '    v.setX(5);     // allowed', '    // v.x = 5;    // error: private', '    System.out.println(v.getX( ));', '  }', '}'],
    encap: ['public class EncapTest', '{', '  private String name;', '  private String idNum;', '  private int age;', '  public int getAge( ) { return age; }', '  public String getName( )', '  { return name; }', '  public String getIdNum( )', '  { return idNum; }', '  public void setAge(int newAge)', '  { age = newAge; }', '  public void setName(String newName)', '  { name = newName; }', '  public void setIdNum(String newId)', '  { idNum = newId; }', '}'],
    RunEncap: ['public class RunEncap', '{', '  public static void main(String args[ ])', '  {', '    EncapTest encap = new EncapTest( );', '    encap.setName("James");', '    encap.setAge(20);', '    encap.setIdNum("12343ms");', '    System.out.print("Name : "', '        + encap.getName( )', '        + " Age : " + encap.getAge( ));', '  }', '}'],
    Vehicles: ['class Vehicles', '{', '  int num_of_tyres, serial, horse_power;', '  double acceleration;', '  double calc_acceleration(double d)', '  { return d * 100; }', '  double calc_acceleration(double d,', '                       double seconds)', '  { return d * seconds * 100; }', '  public static void main(String args[ ])', '  {', '    Vehicles truck = new Vehicles( );', '    Vehicles car = new Vehicles( );', '    truck.acceleration', '        = truck.calc_acceleration(120);', '    car.acceleration', '        = car.calc_acceleration(120, 30);', '    System.out.println(', '        truck.acceleration);', '    System.out.println(', '        car.acceleration);', '  }', '}'],
    Deer: ['interface Vegetarian { }', 'class Animal { }', 'public class Deer extends Animal', '                  implements Vegetarian', '{', '  public static void main(String args[ ])', '  {', '    Deer d = new Deer( );', '    Animal a = d;', '    Vegetarian v = d;', '    Object o = d;', '    System.out.println(a == d);', '    System.out.println(', '        o instanceof Animal);', '  }', '}'],
    virt1: ['class Employee', '{', '  String name;', '  Employee(String n) { name = n; }', '  void mailCheck( )', '  {', '    System.out.println("Employee "', '        + name);', '  }', '}', 'class Salary extends Employee', '{', '  double salary;', '  Salary(String n, double s)', '  { super(n); salary = s; }', '  void mailCheck( )', '  {', '    System.out.println("Salary "', '        + name + " " + salary);', '  }', '}'],
    VirtualDemo: ['public class VirtualDemo', '{', '  public static void main(String args[ ])', '  {', '    Salary s', '        = new Salary("Mohd", 3600.00);', '    Employee e', '        = new Salary("John", 2400.00);', '    s.mailCheck( );', '    e.mailCheck( );', '  }', '}'],
    moto1: ['class Vehicle', '{', '  int num_of_tyres, serial, horse_power;', '  String brand, model;', '  double acceleration;', '  double calc_acceleration(double d)', '  { return d * 100; }', '}', 'class Motorcycle extends Vehicle', '{', '  String license;         // added', '  Motorcycle( ) { num_of_tyres = 2; }', '}'],
    Moto: ['class Test', '{', '  public static void main(String args[ ])', '  {', '    Motorcycle m = new Motorcycle( );', '    m.brand = "Honda";    // inherited', '    m.license = "A123";   // its own', '    System.out.println(m.brand + " "', '        + m.num_of_tyres + " "', '        + m.license);', '    System.out.println(', '        m.calc_acceleration(5));', '  }', '}'],
    Programmer: ['class Employee', '{', '  float salary = 40000;', '}', 'class Programmer extends Employee', '{', '  int bonus = 10000;', '  public static void main(String args[ ])', '  {', '    Programmer p = new Programmer( );', '    System.out.println(', '        "Programmer salary is:"', '        + p.salary);', '    System.out.println(', '        "Bonus of Programmer is:"', '        + p.bonus);', '  }', '}'],
    Grade: ['class Doctor', '{', '  int setGrade( ) { return 95; }', '}', 'class Student', '{', '  int grade;', '}', 'class Test', '{', '  public static void main(String args[ ])', '  {', '    Doctor doctor = new Doctor( );', '    Student student = new Student( );', '    student.grade = doctor.setGrade( );', '    System.out.println(student.grade);', '  }', '}'],
    car: ['class Engine', '{', '  private String type;', '}', 'public class Car', '{', '  Engine engine;', '  public Car( )', '  {', '    engine = new Engine( );', '  }', '}'],
    team: ['import java.util.*;', 'public class Team {', '  //players can be 0 or more', '  private List players;', '  public Team ( ) {', '    players = new ArrayList( );', '  }', '}', '//Player Object', 'class Player { }'],
    Team: ['import java.util.*;', 'class Player', '{', '  String name;', '}', 'public class Team', '{', '  private List<Player> players;', '  public Team( )', '  { players = new ArrayList<Player>( ); }', '  void add(Player p) { players.add(p); }', '  public static void main(String args[ ])', '  {', '    Player p = new Player( );', '    p.name = "MSalah";', '    Team t = new Team( );', '    t.add(p);', '    t = null;     // no team any more', '    System.out.println(p.name);', '  }', '}'],
    addr1: ['class Address', '{', '  String city, state, country;', '  public Address(String city,', '      String state, String country)', '  {', '    this.city = city;', '    this.state = state;', '    this.country = country;', '  }', '}'],
    addr2: ['public class Emp', '{', '  int id;', '  String name;', '  Address address;   // HAS-A', '  public Emp(int id, String name,', '             Address address)', '  {', '    this.id = id;', '    this.name = name;', '    this.address = address;', '  }', '  void display( )', '  {', '    System.out.println(id + " " + name);', '    System.out.println(address.city', '        + " " + address.state', '        + " " + address.country);', '  }'],
    addr3: ['  public static void main(String[ ] args)', '  {', '    Address address1', '        = new Address("gzb", "UP",', '                      "india");', '    Address address2', '        = new Address("gno", "UP",', '                      "india");', '    Emp e = new Emp(111, "varun",', '                    address1);', '    Emp e2 = new Emp(112, "arun",', '                     address2);', '    e.display( );', '    e2.display( );', '  }', '}'],
    Circle: ['class Operation', '{', '  int square(int n) { return n * n; }', '}', 'class Circle', '{', '  Operation op;        // aggregation', '  double pi = 3.14;', '  double area(int radius)', '  {', '    op = new Operation( );', '    int rsquare = op.square(radius);', '    return pi * rsquare;', '  }', '  public static void main(String args[ ])', '  {', '    Circle c = new Circle( );', '    double result = c.area(5);', '    System.out.println(result);', '  }', '}']
  };
  const OUT = {
    Vehicle: ['3273'], Caps: ['5'], RunEncap: ['Name : James Age : 20'], Vehicles: ['12000.0', '360000.0'], Deer: ['true', 'true'], VirtualDemo: ['Salary Mohd 3600.0', 'Salary John 2400.0'], Moto: ['Honda 2 A123', '500.0'],
    Programmer: ['Programmer salary is:40000.0', 'Bonus of Programmer is:10000'], Grade: ['95'], Team: ['MSalah'], addr3: ['111 varun', 'gzb UP india', '112 arun', 'gno UP india'], Circle: ['78.5']
  };

  // several of the doctors' True / False questions together: tap T or F, one place for the reason
  if (!document.getElementById('hf-css-oop2t')) {
    const s = document.createElement('style'); s.id = 'hf-css-oop2t';
    s.textContent = `
.hfb .hf-oop2-tf{ display:grid; gap:9px; direction:ltr; text-align:left; }
.hfb .hf-oop2-tf .r{ display:grid; grid-template-columns:minmax(0,1fr) auto; gap:4px 8px; align-items:center; border-bottom:1px dotted var(--faint); padding-bottom:7px; }
.hfb .hf-oop2-tf .r p{ margin:0; font:600 14px/1.32 var(--body); color:var(--ink); } .hfb .hf-oop2-tf .r small{ display:block; font:600 12px/1.3 var(--body); color:var(--graphite); }
.hfb .hf-oop2-tf .b{ display:flex; gap:5px; } .hfb .hf-oop2-tf button{ width:38px; height:34px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); font:800 14px/1 var(--body); cursor:pointer; }
.hfb .hf-oop2-tf button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-oop2-tf button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-oop2-why{ margin:9px 0 0; min-height:76px; font-size:13.5px; line-height:1.38; color:var(--ink); background:var(--hf-grey); border-radius:6px; padding:7px 9px; } .hf-ar .hf-oop2-why{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
`;
    document.head.appendChild(s);
  }
  const TT = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;
  function TrueFalse({ id, qs }) {
    const ar = H.K.useKit().lang === 'ar', [pick, setPick] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null), L = last == null ? null : qs[last], p = pick[last];
    return html`<div><div className="hf-oop2-tf hf-in">${qs.map(([q], j) => html`<div key=${j} className="r"><p><small className="src">${q.src}</small>${TT(q.q)}</p><span className="b">${['T', 'F'].map((x, k) => html`<button key=${x} aria-label=${k ? 'False' : 'True'} aria-pressed=${String(pick[j] === k)} className=${pick[j] == null ? '' : k === q.a ? 'ok' : k === pick[j] ? 'no' : ''} onClick=${() => { if (pick[j] == null) setPick(Object.assign({}, pick, { [j]: k })); setLast(j); }}>${x}</button>`)}</span></div>`)}</div>
      <p className="hf-oop2-why" dir=${ar ? 'rtl' : 'ltr'}>${!L ? (ar ? 'اختار T أو F، والسبب هيظهر هنا.' : 'Tap T or F. The reason appears here.') : TT(ar && L[1] && L[1][p] ? L[1][p] : L[0].o[p][1])}</p></div>`;
  }

  H.chapters.oop[2] = {
    title: "The characteristics of OOP", kicker: 'Chapter 2', run: "the characteristics of OOP",
    ar: { title: "خصائص الـ OOP", kicker: 'الفصل 2', run: "خصائص الـ OOP" },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 2), arQ = ((window.AR && window.AR.oop && window.AR.oop.lectures && window.AR.oop.lectures[2]) || {}).quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without)
      const find = (re, src) => lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src);
      const ask = (id, re, src) => { const i = find(re, src); return html`<div className="hf-oop2-snug"><${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} /></div>`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false), PQ = t('Practice questions', 'أسئلة تدريب');
      const tf = (id, res) => html`<${TrueFalse} id=${id} qs=${res.map(re => { const i = find(re, true); return [lec.quiz[i], arQ[i]]; })} />`;
      let secWas = -1;
      const page = (el, sec) => { const go = typeof sec === 'number' && sec !== secWas && (sec > 0 || secWas < 0); if (go) secWas = sec; return { el, sec: go ? SEC[sec] : undefined }; };
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const Q = s => html`<p className="hf-oop2-q">${T(s)}</p>`;
      const OL = ({ items, from = 1 }) => html`<ol className="hf-oop2-ol hf-in">${items.map((x, i) => html`<li key=${i}><i>${i + from}</i>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows, mono }) => html`<div className=${'hf-oop2-tb hf-in' + (mono ? ' mono' : '')} dir=${mono ? 'ltr' : null} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Code = ({ lines }) => html`<div className="hf-oop2-c"><${K.Code} lines=${lines} /></div>`;
      const Two = ({ a, b }) => html`<div className="hf-oop2-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      const Scr = ({ out, note }) => html`<div className="hf-oop2-scr hf-in"><small>${note || t('Output', 'الناتج')}</small>${out.map((x, i) => html`<div key=${i}>${x}</div>`)}</div>`;
      const Mem = ({ rows }) => html`<div className="hf-oop2-mem hf-in">${rows.map(([n, v], i) => html`<div key=${i}><b>${n}</b><i>→</i><span>${v}</span></div>`)}</div>`;
      const Uml = ({ name, at, me }) => html`<div className="hf-oop2-uml hf-in">${[[name], at, me].map((x, i) => html`<div key=${i}>${x.join('\n')}</div>`)}</div>`;
      const end = (title, text) => html`<div className="hf-end"><${H1}>${title}</${H1}><${P}>${text}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [2], t: Date.now() } }}>${t('Take the Lecture 2 quiz', 'حل كويز المحاضرة 2')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 2, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 2, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}></div>`;
      const SEC = A ? ["خصائص الـ OOP: القايمة كاملة","الـ class والـ object","الـ abstraction","الـ encapsulation من المحاضرة","الـ encapsulation في الكتاب: getters و setters","الـ polymorphism من المحاضرة","الـ polymorphism في الكتاب: متغير من نوع الأب ماسك object من الابن","الـ inheritance","الـ association","الـ composition: العلاقة القوية","الـ aggregation: العلاقة الضعيفة","الفرق بين الـ aggregation والـ composition","الـ class اللي اسمها Object","إزاي تعرف الخاصية من السؤال"]
        : ["The characteristics of OOP: the whole list","1 and 2. Class and object","3. Abstraction","4. Encapsulation (the lecture)","Encapsulation in the book: private fields with getters and setters","5. Polymorphism (the lecture)","Polymorphism in the book: a parent reference to a child object","6. Inheritance","7. Association","7-a. Composition: the strong association","7-b. Aggregation: the weak association","Aggregation vs. composition","The class Object (book p101)","How to recognise the characteristic in a question"];
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You delete a <b>car</b> from a program. Should its engine disappear too? And if you delete a <b>team</b>, should its players disappear?', 'مسحت <b>عربية</b> من البرنامج. المحرك بتاعها يروح معاها؟ ولو مسحت <b>فريق</b>، اللاعيبة تروح معاه؟')}</${Box}>
          <${P} small=${true}>${X('The two answers are different, and each one has a name that the exam wants from you. By the end of the chapter you will have seven such names.', 'الإجابتين مختلفين، وكل واحدة ليها اسم الامتحان عايزه منك. وفي آخر الفصل هيبقى معاك سبع أسامي زي دول.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('Learn each definition <b>word for word</b>, together with its small code.', 'احفظ كل تعريف <b>بالنص</b> ومعاه الكود الصغير بتاعه.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('True, but not on the slides, or the slide or book has a mistake.', 'معلومة صح بس مش في السلايدز، أو السلايد أو الكتاب فيه غلطة.')}</span></div>
          </div>
          <${P} small=${true}>${X('From Chapter 1 you need: a class holds attributes and methods, and <code>new</code> makes an object.', 'محتاج من الفصل 1: الـ class فيه attributes و methods، وكلمة <code>new</code> بتعمل object.')}</${P}>`, 0),

        page(html`
          <div className="hf-open"><div className="hf-chap"><span className="n">2</span><span className="t">${t('The characteristics of OOP', 'خصائص الـ OOP')}</span></div></div>
          <${H1}>${t('Seven words that win marks', 'سبع كلمات بتجيب درجات')}</${H1}>
          <${Talk} who="lens">${t('Define two of them, with Java code. Seven marks.', 'عرّف اتنين منهم ومعاهم كود Java. سبع درجات.')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${t('Which two?', 'أنهي اتنين؟')}</${Talk}>
          <${Talk} who="lens">${t('I change them every year.', 'بغيّرهم كل سنة.')}</${Talk}>
          <${Box} kind="exam" title=${t('The most examined chapter', 'أكتر فصل بييجي منه')}>${S('Almost every exam we have asks here: a definition essay, "is an example of", "the relation among", and True or False.', 'تقريبًا كل امتحان معانا فيه أسئلة من هنا: مقالي تعريفات، و"ده مثال على إيه"، و"العلاقة بين"، وصح وغلط.')}</${Box}>`, 0),

        page(html`
          <${H2}>${t('The list, in the order of the slide', 'القايمة بترتيب السلايد')}</${H2}>
          <${OL} items=${['Class', 'Object', 'Abstraction', 'Encapsulation', 'Polymorphism', 'Inheritance', 'Association'].map(x => A ? 'خاصية <b>' + x + '</b>' : '<b>' + x + '</b>')} />
          <${Two} a=${['7-a. Composition', t('the strong form of association', 'النوع القوي من الـ association')]} b=${['7-b. Aggregation', t('the weak form of association', 'النوع الضعيف من الـ association')]} />
          <${P} small=${true}>${X('The book calls four of them the <b>fundamental OOP concepts</b>: encapsulation, inheritance, polymorphism, and abstraction.', 'الكتاب بيسمي أربعة منهم <b>الأفكار الأساسية</b>:<span class="ltr">encapsulation, inheritance, polymorphism, abstraction</span>')}</${P}>
          <${Hand}>${t('C, O, A, E, P, I, A: say the list aloud twice', 'قول القايمة بصوت عالي مرتين')}</${Hand}>`, 0),

        page(html`
          <${H3}>${t("The doctors' own words, 1 to 4", 'كلام الدكاترة بالنص: من 1 لـ 4')}</${H3}>
          <${TB} cols="104px 1fr" rows=${A ? [['الخاصية', 'التعريف والمثال'], ['Class', 'عيلة objects بينهم property أو أكتر<span class="ltr">stands for a family of objects that have a property or more in common</span>'], ['Object', 'نسخة من الـ class<span class="ltr">an instance of a class</span>'], ['Abstraction', 'نشيل الصفات الزيادة<span class="ltr">filtering out the extraneous properties of objects</span>'], ['Encapsulation', 'البيانات متخبية<span class="ltr">no direct access is granted to the data; instead, it is hidden</span>']]
            : [['Name', 'Definition and small example'], ['Class', 'stands for a family of objects that have a property or more in common <code>class Vehicles { ... }</code>'], ['Object', 'an instance of a class <code>Vehicle v = new Vehicle( );</code>'], ['Abstraction', 'filtering out the extraneous properties of objects <code>String name; double age;</code>'], ['Encapsulation', 'no direct access is granted to the data; instead, it is hidden <code>private int x; protected double y;</code>']]} />
          <${Hand}>${t('write the English sentence in the exam', 'في الامتحان اكتب الجملة الإنجليزي')}</${Hand}>`, 0),

        page(html`
          <${H3}>${t("The doctors' own words, 5 to 7", 'كلام الدكاترة بالنص: من 5 لـ 7')}</${H3}>
          <${TB} cols="104px 1fr" rows=${A ? [['الخاصية', 'التعريف والمثال'], ['Polymorphism', 'نفس الطلب، وكل object يرد بطريقته<span class="ltr">the ability of two different objects to respond to the same request message in their own unique way</span>'], ['Inheritance', 'الابن ياخد من الأب ويزود<span class="ltr">general characteristics of a class can be inherited by children classes and also be added to</span>'], ['Association', 'علاقة بين اتنين classes عن طريق الـ objects<span class="ltr">relation between two separate classes which establishes through their objects</span>']]
            : [['Name', 'Definition and small example'], ['Polymorphism', 'the ability of two different objects to respond to the same request message in their own unique way. Example: method overloading'], ['Inheritance', 'general characteristics of a class can be inherited by children classes and also be added to <code>class Motorcycle extends Vehicle</code>'], ['Association', 'relation between two separate classes which establishes through their objects. Forms: composition and aggregation']]} />
          <${Box} kind="watch">${S('The essay asks for the definition <b>and</b> a Java example. A definition alone is half an answer.', 'السؤال المقالي عايز التعريف <b>و</b>مثال بالكود. التعريف لوحده نص إجابة.')}</${Box}>`, 0),

        page(html`
          <${H2}>${t('1. Class', 'الأولى: الـ class')}</${H2}>
          <${Def}>${X('A class stands for a <b>family of objects that have a property or more in common</b>.', 'الـ class بيمثّل <b>عيلة objects بينهم property أو أكتر مشتركة</b>.')}</${Def}>
          <${Code} lines=${C.vehicles} />
          <${P} small=${true}>${X('Attributes first: num_of_tyres, serial, horse_power, acceleration, brand, model. Then the method calc_acceleration.', 'الأول الـ attributes: عدد الكاوتش والرقم والقوة والعجلة والماركة والموديل. وبعدها الـ method اللي بتحسب العجلة.')}</${P}>
          <${Hand}>${t('all vehicles have a serial. That is what they share.', 'كل العربيات ليها رقم. هو ده المشترك.')}</${Hand}>`, 1),

        page(html`
          <${H2}>${t('2. Object', 'التانية: الـ object')}</${H2}>
          <${Def}>${X('An object is an <b>instance of a class</b>.', 'الـ object هو <b>instance من الـ class</b>، يعني نسخة حقيقية منه.')}</${Def}>
          <${Code} lines=${C.Vehicle} />
          <${Scr} out=${OUT.Vehicle} />
          <${Box} kind="watch">${S('The slide declares <code>class Vehicles</code> but then writes <code>Vehicle</code>. In a real program the two names <b>must be the same</b>, or Java does not find the class ‡.', 'السلايد معرّف <code>class Vehicles</code> وبعدها كاتب <code>Vehicle</code>. في البرنامج الاسمين <b>لازم يبقوا زي بعض</b>، وإلا Java مش هتلاقي الـ class ‡.')}</${Box}>`, 1),

        page(html`
          <${H2}>${t('3. Abstraction', 'التالتة: الـ abstraction')}</${H2}>
          <${Def}>${X('<b>Filtering out the extraneous properties of objects.</b>', 'إننا <b>نصفّي الصفات الزيادة</b> من الـ object:<span class="ltr"><b>filtering out the extraneous properties of objects</b></span>')}</${Def}>
          <${P} small=${true}>${X('Keep only the properties that the program needs, and leave out the rest.', 'نسيب الصفات اللي البرنامج محتاجها بس، ونشيل الباقي.')}</${P}>
          <${Two} a=${[t('extraneous', 'كلمة extraneous'), t('extra, not needed here', 'يعني زيادة ومالهاش لازمة هنا')]} b=${[t('Slide example', 'مثال السلايد'), '<code>String name;</code><br/><code>double age;</code>']} />
          <${Talk} who="cust">${t('I have brown eyes, I am 180 cm tall and I love koshari.', 'أنا عيني بني وطولي 180 وبحب الكشري.')}</${Talk}>
          <${Talk} who="table" flip=${true}>${t('I am a college program. Name, id, level, GPA. Next!', 'أنا برنامج كلية. الاسم والـ id والمستوى والـ GPA. اللي بعده!')}</${Talk}>`, 2),

        page(html`<${Fig} name="oo-filter" head=${t('You are the filter', 'إنت الفلتر')} />`, 2),

        page(html`
          <${H3}>${t('The example to write in the exam', 'المثال اللي تكتبه في الامتحان')}</${H3}>
          <${Code} lines=${C.student} />
          <${Box} kind="watch">${S('<b>Declaring</b> a chosen property is abstraction: <code>String name;</code>, <code>double salary;</code>, <code>int id;</code>. But <code>student1.GPA=3;</code> is <b>not</b>: it <b>gives a value</b> to an attribute through an object.', '<b>الإعلان</b> عن صفة اخترناها يبقى abstraction، زي <code>String name;</code> و <code>int id;</code>. لكن <code>student1.GPA=3;</code> <b>مش</b> abstraction، لأنه <b>بيحط قيمة</b> عن طريق object.')}</${Box}>
          <${Dumb} qa=${A ? [['والـ abstract class اللي في الكتاب؟', 'الكتاب (ص 90) بيقصد قدرة إنك تخلي الـ class <b>abstract</b>، يعني مينفعش تعمل منه object. بس في سؤال "عرّف abstraction" اكتب جملة المحاضرة.']] : [['What about the abstract class in the book?', 'The book (p90) means the ability to make a class <b>abstract</b>, one that cannot be instantiated. For "define abstraction" write the sentence of the lecture.']]} />`, 2),

        page(html`<${Box} kind="exam">${mq('q-abs1', /^The following is an example of abstraction/)}<${Gap} h=${10} />${mq('q-abs2', /examples of abstraction except/)}</${Box}>`, 2),

        page(html`
          <${H2}>${t('4. Encapsulation', 'الرابعة: الـ encapsulation')}</${H2}>
          <${Def}>${X('<b>No direct access is granted to the data; instead, it is hidden.</b> If you want to gain access to the data, you have to interact with the object responsible for the data.', '<b>مفيش وصول مباشر للبيانات، هي متخبية.</b> عايز توصل لها؟ كلم الـ object المسؤول عنها.<span class="ltr"><b>No direct access is granted to the data; instead, it is hidden.</b></span>')}</${Def}>
          <${P} small=${true}>${X('<b>Example 1:</b> go through the object. You cannot write <code>serial = 3273;</code> alone from outside.', '<b>المثال الأول:</b> عدّي على الـ object. مينفعش من بره تكتب <code>serial = 3273;</code> لوحدها.')}</${P}>
          <${Code} lines=${['Vehicle v = new Vehicle( );', 'v.serial = 3273;']} />
          <${P} small=${true}>${X('<b>Example 2:</b> use <b>access modifiers</b> to grant certain privileges on member attributes and methods.', '<b>المثال التاني:</b> استخدم الـ <b>access modifiers</b> عشان تحدد مين يوصل للـ attributes والـ methods.')}</${P}>
          <${Code} lines=${['private int x;', 'protected double y;']} />`, 3),

        page(html`
          <${H3}>${t('Both ideas in one program', 'الفكرتين في برنامج واحد')}</${H3}>
          <${Code} lines=${C.Caps} />
          <${Scr} out=${OUT.Caps} />
          <${P} small=${true}>${X('Remove the two slashes before <code>v.x = 5;</code> and it does not compile: x has private access in Vehicle.', 'لو شيلت الشرطتين من قدام <code>v.x = 5;</code> مش هيعمل compile:<span class="ltr">x has private access in Vehicle</span>')}</${P}>`, 3),

        page(html`<${Box} kind="exam">${mq('q-enc1', /^Data protection is the target/)}<${Gap} h=${10} />${mq('q-enc2', /^Encapsulation makes sure that$/)}</${Box}>`, 3),

        page(html`
          <${Hand} big=${true}>${t('key word: data protection', 'الكلمة المفتاح: data protection')}</${Hand}>
          <${Box} kind="exam">${tf('tf-enc', [/^Encapsulation does not guarantee/, /^Encapsulation makes sure that data is protected/, /^Encapsulation means data protection/])}</${Box}>
          <${Hand} red=${true}>${t('one of them hides the word not', 'واحدة فيهم مستخبي فيها كلمة not')}</${Hand}>`, 3),

        page(html`
          <${Box} kind="exam">${mq('q-enc3', /^Which feature of OOP indicates code data protection/)}</${Box}>
          <${Grow} />
          <${Talk} who="disk">${t('Balance? Ask the account object. I open to nobody else.', 'عايز الرصيد؟ اسأل الـ object بتاع الحساب. مش بفتح لحد غيره.')}</${Talk}>`, 3),

        page(html`
          <${H2}>${t('Encapsulation in the book', 'الـ encapsulation في الكتاب')}</${H2}>
          <${Def}>${X('Making the <b>fields in a class private</b> and providing access to the fields <b>via public methods</b>.', 'نخلي <b>المتغيرات private</b>، ونوصل لها <b>عن طريق methods معمولة public</b>.')}</${Def}>
          <${UL} items=${A ? ['المتغير الـ private محدش بره الـ class يوصل له، فاسمها كمان <b>data hiding</b>.', 'هي <b>سور حماية</b> بيمنع أي كود بره الـ class يوصل للكود والبيانات بشكل عشوائي.', 'الـ methods اللي بترجّع قيمة اسمها <b>getters</b>، واللي بتغيّرها اسمها <b>setters</b>.'] : ['A private field cannot be accessed by anyone outside the class, so it is also called <b>data hiding</b>.', 'It is a <b>protective barrier</b> that prevents the code and data being randomly accessed by other code defined outside the class.', '<b>get</b> methods return a field, <b>set</b> methods change it: <b>getters and setters</b>.']} />
          <${Two} a=${['getter', t('returns the value, takes nothing: <code>int getAge( )</code>', 'بيرجّع القيمة ومش بياخد حاجة: <code>int getAge( )</code>')]} b=${['setter', t('takes the new value, returns nothing: <code>void setAge(int a)</code>', 'بياخد القيمة الجديدة ومش بيرجّع: <code>void setAge(int a)</code>')]} />
          <${Hand}>${t('(book p99)', '(الكتاب ص 99)')}</${Hand}>`, 4),

        page(html`
          <${H3}>${t('Three private fields, six public methods', 'تلات متغيرات private وستة methods')}</${H3}>
          <${Code} lines=${C.encap} />
          <${Box} kind="brain">${S('Which method can change idNum?', 'أنهي method تقدر تغيّر idNum؟')}<${Reveal} id="r-idn">${S('Only <b>setIdNum</b>. getIdNum just returns it.', 'الـ <b>setIdNum</b> بس. والـ getIdNum بترجّعها وخلاص.')}</${Reveal}></${Box}>`, 4),

        page(html`
          <${H3}>${t('Used from another class', 'نستخدمه من class تاني')}</${H3}>
          <${Code} lines=${C.RunEncap} />
          <${Scr} out=${OUT.RunEncap} />
          <${P} small=${true}>${X('RunEncap never sees name, idNum or age. It only talks to the methods. (The book prints the line without the spaces ‡.)', 'الـ class ده مش شايف المتغيرات خالص، بيتعامل مع الـ methods بس. (الكتاب طابع السطر من غير المسافات ‡.)')}</${P}>`, 4),

        page(html`<${Fig} name="oo-control" head=${t('Try to store an age of -5', 'جرّب تخزن عمر بالسالب')} />`, 4),

        page(html`
          <${H2}>${t('Benefits of encapsulation', 'فوايد الـ encapsulation')}</${H2}>
          <${OL} items=${A ? ['المتغيرات ممكن تبقى <b>read-only أو write-only</b>.', 'الـ class عنده <b>تحكم كامل</b> في اللي بيتخزن فيه.', 'اللي بيستخدم الـ class مش عارف <b>بيخزن بياناته إزاي</b>.', 'الـ class يقدر <b>يغيّر نوع المتغير</b>، واللي بيستخدمه مش محتاج يغيّر كوده.'] : ['The fields of a class can be made <b>read-only or write-only</b>.', 'A class can have <b>total control</b> over what is stored in its fields.', 'The users of a class do not know <b>how the class stores its data</b>.', 'A class can <b>change the data type</b> of a field, and its users do not need to change any of their code.']} />
          <${P} small=${true}>${X('<b>The main benefit:</b> we can modify our implemented code without breaking the code of others who use it. So it gives', '<b>الفايدة الأساسية:</b> نعدّل كودنا من غير ما نكسر كود اللي بيستخدمه. يعني بتدي:')}</${P}>
          <${Hand} big=${true}>maintainability, flexibility, extensibility</${Hand}>
          <${Box} kind="brain">${S('A field has a getter and <b>no</b> setter. Is it read-only or write-only?', 'متغير ليه getter ومالوش setter. يبقى read-only ولا write-only؟')}<${Reveal} id="r-ro">${S('<b>Read-only</b> from outside.', 'من بره <b>read-only</b>، يتقرا بس.')}</${Reveal}></${Box}>`, 4),

        page(html`
          <${H2}>${t('5. Polymorphism', 'الخامسة: الـ polymorphism')}</${H2}>
          <${Def}>${X('<b>The ability of two different objects to respond to the same request message in their own unique way.</b> Example: <b>method overloading</b>.', 'قدرة اتنين objects مختلفين إنهم <b>يردوا على نفس الطلب، كل واحد بطريقته</b>. والمثال: <b>method overloading</b>.<span class="ltr"><b>the ability of two different objects to respond to the same request message in their own unique way</b></span>')}</${Def}>
          <${Talk} who="cpu">${t('calc_acceleration, please!', 'عايز calc_acceleration لو سمحتم!')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${t('Truck: I multiply by 100.', 'أنا الـ truck: بضرب في 100.')}</${Talk}>
          <${Talk} who="cust" flip=${true}>${t('Car: I need the seconds too.', 'أنا الـ car: عايزة الثواني كمان.')}</${Talk}>
          <${Hand}>${t('same request, two answers', 'نفس الطلب وردّين')}</${Hand}>`, 5),

        page(html`<${Code} lines=${C.Vehicles} /><${Scr} out=${OUT.Vehicles} />`, 5),

        page(html`<${Fig} name="oo-overload" head=${t('Send one value or two', 'ابعت قيمة أو قيمتين')} />`, 5),

        page(html`
          <${H3}>${t('How Java chose', 'اختارت إزاي؟')}</${H3}>
          <${TB} mono=${true} cols="1fr 1.5fr" rows=${[['call', 'work'], ['truck (120)', '120 * 100 = 12000.0'], ['car (120, 30)', '120 * 30 * 100 = 360000.0']]} />
          <${P} small=${true}>${X('By the <b>number and types of the values</b> between the parentheses.', 'حسب <b>عدد القيم وأنواعها</b> اللي بين القوسين.')}</${P}>
          <${Box} kind="watch">${S('<b>Slide error ‡.</b> The second method is printed as <code>{return d*s*100;}</code> while the parameter is named <code>seconds</code>. It must be <code>d * seconds * 100</code>, or name the parameter s.', '<b>غلطة في السلايد ‡.</b> الـ method التانية مكتوب فيها <code>{return d*s*100;}</code> والـ parameter اسمه <code>seconds</code>. لازم الاسمين يبقوا زي بعض.')}</${Box}>`, 5),

        page(html`
          <${Box} kind="exam">${tf('tf-poly', [/^Method overloading is an example of inheritance/, /^Method overloading is an example of polymorphism/])}</${Box}>
          <${P} small=${true}>${X('Overloading happens <b>inside one class</b>. It needs no parent, so it cannot be inheritance.', 'الـ overloading بيحصل <b>جوه class واحد</b>، ومش محتاج أب، فمينفعش يبقى inheritance.')}</${P}>
          <${Grow} />
          <${Hand} big=${true}>${t('overloading? Always polymorphism.', 'كلمة overloading؟ دايمًا polymorphism')}</${Hand}>`, 5),

        page(html`<${Box} kind="exam">${mq('q-pol1', /^Method overloading is an example of:/)}<${Gap} h=${10} />${mq('q-pol2', /^The ability of different objects to the same class/)}</${Box}>`, 5),

        page(html`
          <${H2}>${t('In the book: many forms', 'في الكتاب: أشكال كتير')}</${H2}>
          <${P} small=${true}>${X('The ability of an object to <b>take on many forms</b>. Most common use: a <b>parent class reference refers to a child class object</b> (p86).', 'قدرة الـ object إنه <b>ياخد أشكال كتير</b>. وأشهر استخدام: <b>متغير نوعه الأب بيشاور على object من الابن</b> (ص 86).')}</${P}>
          <${Code} lines=${C.Deer} />
          <${Scr} out=${OUT.Deer} />
          <${Hand}>${t('one Deer, four names', 'غزال واحد بأربع أسامي')}</${Hand}>`, 6),

        page(html`
          <${H3}>${t('Four references, one object', 'أربع متغيرات و object واحد')}</${H3}>
          <svg className="hf-oop2-svg hf-in" viewBox="0 0 328 150" role="img" aria-label="Deer d, Animal a, Vegetarian v and Object o all point at the same Deer object.">
            ${[['Deer d', 6], ['Animal a', 42], ['Vegetarian v', 78], ['Object o', 114]].map(([x, y]) => html`<g key=${x}><rect x="4" y=${y} width="116" height="28" rx="6" className="sh" /><text x="62" y=${y + 19} textAnchor="middle">${x}</text><path d=${`M120 ${y + 14}L212 ${62 + y / 9}`} className="ln" /></g>`)}
            <rect x="214" y="44" width="108" height="60" rx="10" className="sh c" /><text x="268" y="70" textAnchor="middle">one Deer</text><text x="268" y="90" textAnchor="middle">object</text></svg>
          <${P} small=${true}>${X('A Deer <b>IS-A</b> Animal, IS-A Vegetarian, IS-A Deer and IS-A Object. An object that passes <b>more than one IS-A test</b> is polymorphic. In Java all objects are: each passes for its own type and for the class Object.', 'الغزال <b>IS-A</b> حيوان، وكمان نباتي، وكمان Deer، وكمان Object. وأي object بينجح في <b>أكتر من اختبار IS-A</b> يبقى polymorphic. وفي Java كلهم كده: كل واحد بينجح مع نوعه ومع الـ class اللي اسمه Object.')}</${P}>
          <${UL} items=${A ? ['الطريق الوحيد للـ object هو <b>متغير reference</b>.', '<b>نوع المتغير مش بيتغير</b>، بس ممكن يشاور على object تاني لو مش final.', 'نوعه هو اللي <b>بيحدد الـ methods</b> اللي تقدر تناديها.'] : ['The only way to access an object is through a <b>reference variable</b>.', 'Its <b>type cannot be changed</b>, but it can be reassigned to other objects if it is not final.', 'Its type <b>determines the methods</b> it can invoke.']} />`, 6),

        page(html`<${H3}>${t('Virtual methods: a parent and a child', 'الـ virtual methods: أب وابن')}</${H3}><${Code} lines=${C.virt1} />
          <${Hand}>${t('both have mailCheck( )', 'الاتنين عندهم mailCheck')}</${Hand}>`, 6),

        page(html`
          <${Code} lines=${C.VirtualDemo} />
          <${Reveal} id="r-virt"><${Scr} out=${OUT.VirtualDemo} /></${Reveal}>
          <${P} small=${true}>${X('<code>e</code> is an Employee reference, but the object is a Salary, so <b>the child\'s version runs</b>.', 'المتغير <code>e</code> نوعه Employee، بس الـ object نفسه Salary، <b>فاشتغلت نسخة الابن</b>.')}</${P}>
          <${Two} a=${[t('Compile time', 'وقت الـ compile'), t('The compiler checks that mailCheck( ) exists in Employee.', 'الـ compiler بيتأكد إن الـ method موجودة عند الأب.')]} b=${[t('Run time', 'وقت التشغيل'), t('The JVM invokes the version in Salary.', 'الـ JVM بيشغّل نسخة الابن.')]} />
          <${P} small=${true}>${X('This is <b>virtual method invocation</b>. It uses overriding: Chapter 4.', 'ده اسمه <b>virtual method invocation</b>، وبيستخدم الـ overriding اللي في الفصل 4.')}</${P}>`, 6),

        page(html`<${Fig} name="oo-virtual" head=${t('Change the types and run it again', 'غيّر الأنواع وشغّله تاني')} />`, 6),

        page(html`
          <${H2}>${t('6. Inheritance', 'السادسة: الـ inheritance')}</${H2}>
          <${Def}>${X('Most objects are classified according to <b>hierarchies</b>. General characteristics of a class can be <b>inherited by children classes and also be added to</b>.', 'أغلب الـ objects بتتصنف في <b>شجرة</b>. وصفات الـ class العامة <b>بيورثها الأبناء ويقدروا يزودوا عليها</b>.')}</${Def}>
          <${Code} lines=${C.moto1} />
          <${Hand}>${t('extends = give me everything you have', 'كلمة extends يعني: هات كل اللي عندك')}</${Hand}>`, 7),

        page(html`
          <${Code} lines=${C.Moto} />
          <${Scr} out=${OUT.Moto} />
          <${Box} kind="watch">${S('<b>Slide errors ‡.</b> (1) The parent is written <code>class Vehicles</code> but the child extends <code>Vehicle</code>: use one name. (2) <code>num_of_tyres=2;</code> alone in the class body does not compile: put it in a constructor or a method.', '<b>غلطات السلايد ‡.</b> (1) الأب مكتوب <code>class Vehicles</code> والابن بيورث من <code>Vehicle</code>، خليهم اسم واحد. (2) السطر <code>num_of_tyres=2;</code> لوحده جوه الـ class مش بيعمل compile، حطه في constructor أو method.')}</${Box}>`, 7),

        page(html`<${Fig} name="oo-child" head=${t('Look inside one Motorcycle object', 'بص جوه object واحد من Motorcycle')} />`, 7),

        page(html`
          <${H2}>${t('The words of the book', 'كلمات الكتاب')}</${H2}>
          <${P} small=${true}>${X('The process where one object <b>acquires the properties of another</b> (p73). It is the <b>IS-A</b> (parent-child) relationship.', 'إن object <b>ياخد صفات object تاني</b> (ص 73). وهي علاقة <b>IS-A</b> بين أب وابن.')}</${P}>
          <${Code} lines=${['class Subclass extends Superclass { }']} />
          <${Two} a=${['superclass', t('the inherited class, the parent', 'الـ class اللي بنورث منه، الأب')]} b=${['subclass', t('the new class, the child', 'الـ class الجديد، الابن')]} />
          <${H3}>${t('Why use it?', 'بنستخدمه ليه؟')}</${H3}>
          <${UL} items=${A ? ['عشان الـ <b>method overriding</b>، وبيه نوصل للـ runtime polymorphism.', 'عشان <b>code reusability</b>: نستخدم الكود تاني.'] : ['for <b>method overriding</b>, so runtime polymorphism can be achieved', 'for <b>code reusability</b>']} />
          <${H3}>${t('Two limits', 'حدّين')}</${H3}>
          <${UL} items=${A ? ['الابن بيورث كل حاجة <b>ما عدا الـ private</b>.', 'أب <b>واحد بس</b>: الـ class يورث من class واحد، وممكن ينفذ interface أو أكتر. التفاصيل في الفصل 4.'] : ['Subclasses inherit the properties of the superclass <b>except the private ones</b>.', '<b>Single inheritance</b>: a class cannot extend more than one class, but it can implement one or more interfaces. Chapter 4 has the rules.']} />`, 7),

        page(html`
          <${H3}>${t('Book example: whose salary is it?', 'مثال الكتاب: الـ salary بتاعة مين؟')}</${H3}>
          <${Code} lines=${C.Programmer} />
          <${Reveal} id="r-prog"><${Scr} out=${OUT.Programmer} /></${Reveal}>
          <${P} small=${true}>${X('The Programmer object uses its own field and the field of Employee. salary is a float, bonus is an int.', 'الـ object بيستخدم المتغير بتاعه والمتغير بتاع الأب. والـ salary نوعها float، والـ bonus نوعها int.')}</${P}>`, 7),

        page(html`<${Fig} name="oo-isatree" head=${t('Is a Dog an Animal? Climb and see', 'هو الكلب حيوان؟ اطلع وشوف')} />`, 7),

        page(html`
          <${H2}>${t('7. Association', 'السابعة: الـ association')}</${H2}>
          <${Def}>${X('<b>The relation between two separate classes which establishes through their objects.</b>', '<b>علاقة بين اتنين classes منفصلين، بتحصل عن طريق الـ objects بتاعتهم.</b><span class="ltr">relation between two separate classes which establishes through their objects</span>')}</${Def}>
          <${P} small=${true}>${X('An object communicates with another object to use the functionality and services provided by that object.', 'يعني object بيكلم object تاني عشان يستخدم الخدمات اللي عنده.')}</${P}>
          <svg className="hf-oop2-svg hf-in" viewBox="0 0 328 178" role="img" aria-label="Three ellipses inside each other: Association outside, Aggregation inside it, Composition in the middle.">
            <ellipse cx="164" cy="89" rx="158" ry="86" className="sh" /><text x="164" y="24" textAnchor="middle">Association</text>
            <ellipse cx="164" cy="102" rx="118" ry="66" className="sh" /><text x="164" y="58" textAnchor="middle">Aggregation</text>
            <ellipse cx="164" cy="116" rx="76" ry="40" className="sh c" /><text x="164" y="121" textAnchor="middle">Composition</text></svg>
          <${Hand}>${t('go inside: the tie becomes stronger', 'كل ما تدخل جوه العلاقة تقوى')}</${Hand}>`, 8),

        page(html`
          <${Code} lines=${C.Grade} />
          <${Scr} out=${OUT.Grade} />
          <${Box} kind="watch">${S('Different classes <b>communicate</b> = association. Objects <b>respond to the same request</b>, each in its own way = polymorphism.', 'كلمة <b>communicate</b> بين classes مختلفة يبقى association. وكلمة <b>respond</b> لنفس الطلب يبقى polymorphism.')}</${Box}>`, 8),

        page(html`<${Box} kind="exam">${mq('q-as1', /^The ability of different objects of different classes to communicate/)}<${Gap} h=${10} />${mq('q-as2', /^The statement student\.grade/)}</${Box}>`, 8),

        page(html`
          <${Box} kind="exam">${mq('q-as3', /^There are two types of association/)}</${Box}>
          <${Grow} />
          <${Hand} big=${true}>${t('strong = composition, weak = aggregation', 'القوي composition، والضعيف aggregation')}</${Hand}>`, 8),

        page(html`
          <${H2}>${t('7-a. Composition: the strong one', 'الـ composition: القوية')}</${H2}>
          <${Def}>${X('An association is composition if an object <b>owns</b> another object and the other object <b>cannot exist without the owner object</b>.', 'لو object <b>بيملك</b> object تاني، والتاني <b>مينفعش يعيش من غير صاحبه</b>، يبقى composition.')}</${Def}>
          <${P} small=${true}>${X('A Human has a heart: the heart cannot exist without the Human. In code: <b>new inside the owner\'s constructor</b>.', 'الإنسان عنده قلب، والقلب مش بيعيش من غيره. وفي الكود دوّر على <b>new جوه constructor المالك</b>.')}</${P}>
          <${Code} lines=${C.car} />
          <${P} small=${true}>${X('Other names in the exams: <b>strong association</b>, <b>strong dependency</b> among different objects, a <b>part-of</b> relation.', 'أسامي تانية في الامتحان:<span class="ltr"><b>strong association, strong dependency, part-of</b></span>')}</${P}>`, 9),

        page(html`<${Box} kind="exam">${mq('q-com1', /^The relation among objects of class Cars/)}<${Gap} h=${10} />${mq('q-com2', /^Strong dependency among different object is/)}</${Box}>`, 9),

        page(html`
          <${H2}>${t('7-b. Aggregation: the weak one', 'الـ aggregation: الضعيفة')}</${H2}>
          <${Def}>${X('Aggregation is a <b>weak association</b>: <b>both objects can exist independently</b>.', 'الـ aggregation هي <b>weak association</b>: <b>كل object يقدر يعيش لوحده</b>.')}</${Def}>
          <${P} small=${true}>${X('The revision sheet adds: it is when an object consists of a composite of other objects that work together. A team contains multiple players, but a player can exist without a team.', 'الـ revision sheet بيزود: لما object يبقى متكون من objects تانية بتشتغل مع بعض. الفريق فيه لاعيبة، بس اللاعب يقدر يعيش من غير فريق.')}</${P}>
          <${Code} lines=${C.team} />
          <${P} small=${true}>${X('The players are <b>not created</b> in the constructor: only an empty list is. (The slide has no import line; without it List is not found ‡.)', 'اللاعيبة <b>مش بيتعملوا</b> جوه الـ constructor، اللي بيتعمل قايمة فاضية بس. (السلايد ناقصه سطر الـ import ‡.)')}</${P}>`, 10),

        page(html`<${H3}>${t('Proof: the team dies, the player lives ‡', 'الدليل: الفريق راح واللاعب عايش ‡')}</${H3}><${Code} lines=${C.Team} /><${Scr} out=${OUT.Team} />`, 10),

        page(html`<${Box} kind="exam">${mq('q-ag1', /^The relation among objects of class Doctors/)}<${Gap} h=${10} />${mq('q-ag2', /^Aggregation is$/)}</${Box}>`, 10),

        page(html`
          <${H2}>${t('HAS-A, in the book', 'علاقة HAS-A في الكتاب')}</${H2}>
          <${P} small=${true}>${X('If a class has an <b>entity reference</b>, it is known as aggregation: the <b>HAS-A</b> relationship (p76). Van HAS-A Speed, Employee HAS-A Address. Why: <b>code reusability</b>.', 'لو الـ class جواه <b>متغير نوعه class تاني</b> يبقى aggregation، وده <b>HAS-A</b> (ص 76). زي Van و Speed، وزي الموظف والعنوان. والفايدة <b>code reusability</b>.')}</${P}>
          <${Code} lines=${C.addr1} />
          <${Two} a=${['IS-A', t('inheritance: a Dog is an Animal', 'دي inheritance: الكلب حيوان')]} b=${['HAS-A', t('aggregation: an employee has an address', 'دي aggregation: الموظف عنده عنوان')]} />`, 10),

        page(html`<${H3}>${t('The class that has it', 'الـ class اللي عنده العنوان')}</${H3}><${Code} lines=${C.addr2} /><${Hand}>${t('the rest of Emp is on the next page', 'باقي الـ class في الصفحة الجاية')}</${Hand}>`, 10),

        page(html`<${Code} lines=${C.addr3} /><${Scr} out=${OUT.addr3} />
          <${P} small=${true}>${X('The addresses are made <b>outside</b>, in main, and handed to the employee. If the employee goes, the address stays.', 'العناوين اتعملت <b>بره</b> في الـ main واتبعتت جاهزة. لو الموظف راح، العنوان لسه موجود.')}</${P}>`, 10),

        page(html`
          <${Code} lines=${C.Circle} />
          <${Scr} out=${OUT.Circle} />
          <${P} small=${true}>${X('<code>3.14 * 25 = 78.5</code>. Circle does not know how to square: it <b>delegates</b> the call to the Operation object.', 'الحساب <code>3.14 * 25 = 78.5</code>. الدايرة مش بتعرف تربّع، <b>فبتطلبها</b> من object تاني.')}</${P}>`, 10),

        page(html`<${Fig} name="oo-houses" head=${t('Houses, rooms and people: what dies with what?', 'بيوت وأوض وناس: مين بيموت مع مين؟')} />`, 11),

        page(html`
          <${H2}>${t('Aggregation vs. composition', 'الفرق بين الاتنين')}</${H2}>
          <${TB} cols="94px 1fr 1fr" rows=${A ? [['', 'Aggregation', 'Composition'], ['الاعتماد', 'الابن يعيش <b>من غير</b> الأب', 'الابن <b>مينفعش</b> يعيش من غير الأب'], ['العلاقة', 'has-a', 'part-of'], ['النوع', 'Weak', 'Strong'], ['أمثلة', 'البنك والموظف، والفريق واللاعب، والموظف والعنوان، والدكاترة والطالب', 'الإنسان والقلب، والعربية والمحرك'], ['في الكود', 'الـ Team شايل قايمة، واللاعيبة مش بتتعمل معاه', 'الـ constructor فيه <code>engine = new Engine( );</code>']] : [['', 'Aggregation', 'Composition'], ['Dependency', 'the child <b>can</b> exist independently of the parent', 'the child <b>cannot</b> exist independent of the parent'], ['Relationship', 'has-a', 'part-of'], ['Association', 'weak', 'strong'], ['Examples', 'Bank and Employee, Team and Player, Employee and Address, Doctors and Student', 'Human and heart, Car and Engine'], ['In the code', 'Team holds a list; the players are not created with it', 'the Car constructor writes <code>engine = new Engine( );</code>']]} />
          <${Box} kind="relax">${S('One test is enough: <b>delete the parent</b> in your mind. Is the child still there?', 'اختبار واحد كفاية: <b>امسح الأب</b> في دماغك. الابن لسه موجود؟')}</${Box}>`, 11),

        page(html`
          <${Fireside} sub=${t('Tonight: Composition and Aggregation', 'ضيوف الليلة: الـ composition والـ aggregation')} />
          <${Chat} names=${['Composition', 'Aggregation']} lines=${A ? [
            [0, 'أنا اللي بعمل أجزائي بإيدي، بـ <code>new</code> جوه الـ constructor.'], [1, 'وأنا بيجيلي ناس جاهزة، بشيل عناوينهم بس.'], [0, 'لو مشيت كلهم يمشوا معايا، فأنا <b>strong</b>.'], [1, 'لو مشيت كل واحد يروح لحاله، فأنا <b>weak</b>.'], [0, 'وكلمة dependency؟'], [1, 'دي بتاعتك إنت. متكتبهاش جنب weak في الامتحان.']
          ] : [
            [0, 'I make my parts myself, with <code>new</code> in my constructor.'], [1, 'Mine come ready made. I only keep a link.'], [0, 'If I go, they all go. So I am <b>strong</b>.'], [1, 'If I go, they live on. So I am <b>weak</b>.'], [0, 'And the word dependency?'], [1, 'It is yours. Never put it next to weak.']
          ]} />`, 11),

        page(html`
          <${Box} kind="exam">${tf('tf-as', [/^Strong association is a dependency/, /^Weak association is a dependency/])}</${Box}>
          <${Box} kind="watch">${S('One word turns the answer: <b>Strong</b> is True, <b>Weak</b> is False.', 'كلمة واحدة بتقلب الإجابة: <b>Strong</b> تبقى True، و <b>Weak</b> تبقى False.')}</${Box}>`, 11),

        page(html`<${Box} kind="exam">${mq('q-com3', /^Strong dependency among different objects is/)}<${Gap} h=${10} />${mq('q-ag3', /^Weak dependency among different object/)}</${Box}>`, 11),

        page(html`
          <${H2}>${t('Everybody has one parent: Object', 'أبو الكل: الـ class اللي اسمه Object')}</${H2}>
          <${P} small=${true}>${X('Java defines one special class, <b>Object</b>. <b>All other classes are subclasses of it</b>, so an Object variable can refer to an object of any class, and to any array (p101).', 'فيه class خاص في Java اسمه <b>Object</b>، و<b>كل الـ classes أبناء ليه</b>. فالمتغير اللي نوعه Object يشاور على أي object أو أي array (ص 101).')}</${P}>
          <${TB} cols="112px 1fr" rows=${A ? [['Method', 'بتعمل إيه'], ['clone( )', 'object جديد زي الأصلي'], ['equals( )', 'هل object بيساوي التاني؟'], ['finalize( )', 'قبل ما object مش مستخدم يتمسح (قديمة ‡)'], ['getClass( )', 'الـ class بتاع الـ object وقت التشغيل'], ['hashCode( )', 'الـ hash code بتاعه'], ['notify( )', 'تكمّل thread واحد مستني'], ['notifyAll( )', 'تكمّل كل اللي مستنيين'], ['toString( )', 'نص بيوصف الـ object'], ['wait( )', 'تستنى thread تاني، وممكن بوقت']] : [['Method', 'Purpose'], ['clone( )', 'a new object, the same as the one being cloned'], ['equals( )', 'is one object equal to another?'], ['finalize( )', 'runs before an unused object is recycled (old ‡)'], ['getClass( )', 'the class of an object at run time'], ['hashCode( )', 'the hash code of the object'], ['notify( )', 'resumes a thread waiting on the object'], ['notifyAll( )', 'resumes all of them'], ['toString( )', 'a string that describes the object'], ['wait( )', 'waits on another thread, also with a time']]} />`, 12),

        page(html`
          <${H3}>${t('Which ones may you change?', 'تقدر تغيّر أنهي فيهم؟')}</${H3}>
          <${P} small=${true}>${X('<b>getClass, notify, notifyAll and wait</b> are <b>final</b>. You may override the others.', 'الأربعة دول <b>final</b>، والباقي تقدر تعمله override:<span class="ltr"><b>getClass, notify, notifyAll, wait</b></span>')}</${P}>
          <${Sort} id="s-fin" bins=${[['F', 'final'], ['O', t('may override', 'ينفع override')]]} items=${[['<code>getClass( )</code>', 0], ['<code>equals( )</code>', 1], ['<code>wait( )</code>', 0], ['<code>toString( )</code>', 1], ['<code>notify( )</code>', 0]]} />
          <${Box} kind="watch">${S('<b>equals( ) ‡:</b> the book says it compares the contents. In a class that does not override it, it is true only for the <b>same object</b>. String overrides it to compare the characters.', '<b>الـ equals ‡:</b> الكتاب بيقول بتقارن المحتوى. بس لو الـ class معملهاش override، بتبقى true لـ <b>نفس الـ object</b> بس. والـ String بيقارن الحروف.')}</${Box}>`, 12),

        page(html`
          <${H2}>${t('Read the key word, write the answer', 'اقرا الكلمة المفتاح واكتب الإجابة')}</${H2}>
          <${TB} cols="1.45fr 1fr" rows=${[[t('The question says', 'السؤال بيقول'), t('Answer', 'الإجابة')], ['code reusability; extends', '<b>Inheritance</b>'], ['data protection; hidden; private', '<b>Encapsulation</b>'], ['method overloading; respond to the same request', '<b>Polymorphism</b>'], ['String name; double salary; int id;', '<b>Abstraction</b>'], ['communicate; doctor.setGrade( );', '<b>Association</b>'], ['strong; Cars and Engine', '<b>Composition</b>'], ['weak; Doctors and Student', '<b>Aggregation</b>'], ['an instance of a class', '<b>Object</b>']]} />
          <${Hand}>${t('cover the right side and test yourself', 'غطّي الناحية التانية واختبر نفسك')}</${Hand}>`, 13),

        page(html`<${Fig} name="oo-which" head=${t('Which characteristic is this?', 'دي أنهي خاصية؟')} />`, 13),

        page(html`
          <${H2}>${t('The essay: define X and Y', 'المقالي: عرّف اتنين')}</${H2}>
          <${OL} items=${A ? ['التعريف <b>بكلام المحاضرة</b>.', 'بعده class صغير ومعاه main بيستخدمه.', 'وفي الآخر سطر يقول الخاصية فين في الكود.'] : ['The definition, <b>in the lecture\'s words</b>.', 'A short class, with a main that uses it.', 'One line: where the characteristic is in your code.']} />
          <${TB} cols="130px 1fr" rows=${[[t('Paper', 'الامتحان'), t('Asked for', 'المطلوب')], ['Final 2024/25', 'object, polymorphism'], ['Final 2023/24', 'abstraction, encapsulation'], ['Final 2022/23, second term', 'object, polymorphism'], ['Final 2022/23, first term', 'polymorphism, abstraction'], ['Final 2021/22', 'object, encapsulation'], ['Midterm 2022/23, A, B, C', 'A: abstraction, B: encapsulation, C: aggregation']]} />
          <${P} small=${true}>${X('The revision sheets ask for all of them, and for association with its two types.', 'والـ revision sheets طالبين الكل، ومعاهم الـ association ونوعيها.')}</${P}>`, 13),

        page(html`
          <${Box} kind="exam" title="Final 2024/25">${Q('Define an object and polymorphism in object oriented programming, give Java code examples. (7 marks)')}</${Box}>
          <${Reveal} id="w-op">
            ${S('<b>Object:</b> an instance of a class. <code>Vehicle v = new Vehicle( );</code>', 'الـ <b>object</b>:<span class="ltr">an instance of a class</span><code>Vehicle v = new Vehicle( );</code>')}<${Gap} />
            ${S('<b>Polymorphism:</b> the ability of two different objects to respond to the same request message in their own unique way. Example: method overloading.', 'الـ <b>polymorphism</b>:<span class="ltr">the ability of two different objects to respond to the same request message in their own unique way</span>والمثال method overloading.')}<${Gap} />
            <${Code} lines=${['double calc_acceleration(double d)', '{ return d * 100; }', 'double calc_acceleration(double d,', '                         double s)', '{ return d * s * 100; }', '// in main:', 'truck.calc_acceleration(120);', 'car.calc_acceleration(120, 30);']} /><${Gap} />
            ${S('<b>Where?</b> The two objects answer the same name in two ways: 12000.0 and 360000.0.', '<b>فين؟</b> الاتنين ردوا على نفس الاسم بطريقتين: <bdi dir="ltr">12000.0</bdi> و <bdi dir="ltr">360000.0</bdi>.')}</${Reveal}>`, 13),

        page(html`
          <${Bullets} items=${A ? ['الـ abstraction: نصفّي الصفات الزيادة. الإعلان عن صفة مثال عليها.', 'الـ encapsulation: البيانات متخبية ومحمية بـ private و methods.', 'الـ polymorphism: نفس الطلب وردود مختلفة، والمثال overloading.', 'الـ inheritance: كلمة extends، وعلاقة IS-A، و code reusability.', 'الـ association: objects من classes مختلفة بتكلم بعض.', 'الـ composition: strong و part-of. العربية والمحرك.', 'الـ aggregation: weak و has-a. الدكاترة والطالب.', 'كل class في Java ابن لـ Object.'] : ['Abstraction: filter out the extraneous. Declaring a property is an example.', 'Encapsulation: data hidden and protected, private with public methods.', 'Polymorphism: same request, different answers. Example: overloading.', 'Inheritance: extends, IS-A, code reusability.', 'Association: objects of different classes communicate.', 'Composition: strong, part-of. Cars and Engine.', 'Aggregation: weak, has-a. Doctors and Student.', 'Every Java class is a subclass of Object.']} />`, 0),

        page(end(t('Seven words, all yours', 'السبع كلمات بقوا معاك'), t('Next chapter: methods, constructors and overloading in detail.', 'الفصل الجاي: الـ methods والـ constructors والـ overloading بالتفصيل.')), 0)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
