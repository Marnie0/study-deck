// Head First chapter for Object Oriented Programming Lecture 1 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Structured programming against OOP, writing a class, objects in memory, new and the dot, source files, what Java is, the first program, variables, operators, loops, switch and String.
// Every fact comes from the lecture's notes; every program was compiled with javac and run.
(function () {
  const H = window.HF; H.chapters.oop = H.chapters.oop || {};
  const { html } = H.K;

  if (!document.getElementById('hf-css-oop1')) {
    const s = document.createElement('style'); s.id = 'hf-css-oop1';
    s.textContent = `
.hfb .hf-code, .hfb .hf-oop1-tb, .hfb .hf-oop1-scr, .hfb .hf-mcq code, .hfb .hf-mcq pre{ font-variant-ligatures:none; }
.hfb .hf-oop1-snug .hf-mcq pre{ font-size:12px; line-height:1.3; padding:6px 8px; margin:4px 0; }
.hfb .hf-oop1-snug .hf-mcq .hf-opts button{ padding:4px 9px; }
.hfb .hf-oop1-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-oop1-tb > span{ padding:4px 6px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; overflow-wrap:anywhere; }
.hfb .hf-oop1-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-oop1-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-oop1-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); font-size:13px; line-height:1.48; }
.hfb .hf-oop1-tb.mono > span:not(.h):not(.k){ font-family:var(--mono); font-size:13px; } .hfb .hf-oop1-tb code{ font-family:var(--mono); font-size:13px; }
.hfb .hf-oop1-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-oop1-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; }
.hfb .hf-oop1-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); } .hf-ar .hf-oop1-two b.t{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-oop1-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-oop1-two p{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.52; }
.hfb .hf-oop1-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; }
.hfb .hf-oop1-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-oop1-ol li > i{ position:absolute; left:0; top:0; width:20px; height:20px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/20px var(--body); text-align:center; font-style:normal; }
.hf-ar .hf-oop1-ol li{ font-family:"IBM Plex Sans Arabic", var(--body); padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-oop1-ol li > i{ left:auto; right:0; top:1px; }
.hfb .hf-oop1-ol code, .hfb .hf-oop1-two code{ font-family:var(--mono); font-size:.88em; background:var(--hf-grey); padding:0 3px; border-radius:3px; }
.hfb .hf-oop1-scr{ border:1.5px solid var(--hf-line); border-radius:6px; padding:5px 9px 6px; direction:ltr; text-align:left; background:var(--paper); }
.hfb .hf-oop1-scr small{ display:block; font:700 12.5px/1.3 var(--body); color:var(--graphite); } .hf-ar .hf-oop1-scr small{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-oop1-scr div{ font:600 13px/1.38 var(--mono); white-space:pre-wrap; color:var(--ink); }
.hfb .hf-oop1-c .hf-code{ font-size:12.4px; line-height:1.38; padding:6px 7px; } .hfb .hf-oop1-c .hf-code > div{ min-height:1.38em; }
.hfb .hf-oop1-q{ margin:0; direction:ltr; text-align:left; font:600 14px/1.36 var(--body); color:var(--ink); }
.hfb .hf-oop1-uml{ width:172px; margin:0 auto; border:2px solid var(--hf-line); background:var(--paper); direction:ltr; text-align:left; } .hfb .hf-oop1-uml div{ font:600 13px/1.4 var(--mono); padding:4px 9px; border-top:2px solid var(--hf-line); white-space:pre; } .hfb .hf-oop1-uml div:first-child{ border-top:0; text-align:center; font-weight:800; background:color-mix(in srgb, var(--hf-k) 18%, var(--paper)); }
.hfb .hf-oop1-umlr{ display:grid; grid-template-columns:172px 1fr; gap:8px; direction:ltr; align-items:center; }
.hfb .hf-oop1-mem{ display:grid; gap:8px; direction:ltr; } .hfb .hf-oop1-mem > div{ display:grid; grid-template-columns:52px 30px 1fr; align-items:center; } .hfb .hf-oop1-mem b{ border:1.8px solid var(--hf-line); border-radius:7px; padding:6px 2px; text-align:center; font:700 13.5px/1.2 var(--mono); background:var(--paper); } .hfb .hf-oop1-mem i{ font:700 18px/1 var(--mono); font-style:normal; text-align:center; color:var(--hf-k); } .hfb .hf-oop1-mem span{ border:1.8px solid var(--hf-line); border-radius:9px; padding:6px 9px; font:600 13px/1.45 var(--mono); background:var(--hf-grey); }
.hfb .hf-oop1-idx{ display:flex; justify-content:center; direction:ltr; } .hfb .hf-oop1-idx span{ width:34px; text-align:center; border:1.6px solid var(--hf-line); margin-left:-1.6px; font:700 17px/32px var(--mono); background:var(--paper); } .hfb .hf-oop1-idx span small{ display:block; font:700 13px/20px var(--mono); background:var(--hf-grey); color:var(--hf-k); }
.hfb .hf-oop1-svg{ display:block; width:100%; height:auto; direction:ltr; } .hfb .hf-oop1-svg text{ font:600 14px/1 var(--body); fill:var(--ink); } .hfb .hf-oop1-svg .sh{ fill:var(--paper); stroke:var(--hf-line); stroke-width:1.8; } .hfb .hf-oop1-svg .sh.c{ fill:color-mix(in srgb, var(--hf-k) 16%, var(--paper)); stroke:var(--hf-k); } .hfb .hf-oop1-svg .ln{ fill:none; stroke:var(--hf-line); stroke-width:1.6; } .hfb .hf-oop1-svg .hd{ fill:var(--hf-line); }
`;
    document.head.appendChild(s);
  }

  // the programs of this book: each one was compiled with javac and run; OUT holds what Java really printed
  const C = {
    cpp: ['//C++ program to add two integers', '//using functions', '#include <iostream>', 'using namespace std;', 'int sum(int, int);', 'int main()', '{', '  int num1, num2, x;', '  cout<<"Enter two integer numbers: ";', '  cin>>num1>>num2;', '  //This will call the first function', '  cout<<"Result: "', '      <<sum(num1, num2)<<endl;', '} //end of main', 'int sum(int a, int b){ return a+b; }'],
    Sum: ['class Sum', '{', '  int x, y, result;', '  int sum(int a, int b)', '  { return a+b; }', '  public static void main(String args[ ])', '  {', '    Sum s = new Sum( );', '    s.x = 100; s.y = 200;', '    s.result = s.sum(s.x, s.y);', '    Sum m = new Sum( );', '    m.x = 50; m.y = 60;', '    m.result = m.sum(m.x, m.y);', '    System.out.println(s.result);', '    System.out.println(m.result);', '  } //end of main', '} //end of class'],
    form: ['class class_name', '{', '  int x, y, z;  //Attributes', '  long a, b, c;', '', '  int class_method( )  //Methods', '  { return 1; }', '} //end of class'],
    dog: ['public class Dog', '{', '  String breed;        // state', '  int age;', '  String color;', '  void barking( ) { }  // behavior', '  void hungry( ) { }', '  void sleeping( ) { }', '}'],
    Vehicle: ['class Vehicle', '{', '  int serial;      // attribute', '  void show( )     // method', '  { System.out.println(serial); }', '  public static void main(String args[ ])', '  {', '    Vehicle v = new Vehicle( );', '    v.serial = 3273;', '    v.show( );', '  }', '}'],
    human: ['class Human', '{', '  String name, address, gender;', '  float age;', '  void printname( )', '  { System.out.println(name); }', '  public static void main(String args[ ])', '  {', '    Human h1 = new Human( );', '    h1.name = "Ahmed";', '    h1.age = 30;', '    h1.gender = "male";', '    Human h2 = new Human( );', '    h2.name = "Heba";', '    h2.age = 20;', '    h2.gender = "female";', '  }', '}'],
    Puppy: ['public class Puppy', '{', '  int puppyAge;', '  public Puppy(String name)', '  {', '    System.out.println(', '        "Passed Name is :" + name);', '  }', '  public void setAge(int age)', '  { puppyAge = age; }', '  public int getAge( )', '  {', '    System.out.println(', '        "Puppy\'s age is :" + puppyAge);', '    return puppyAge;', '  }', '  public static void main(String args[ ])', '  {', '    Puppy myPuppy = new Puppy("tommy");', '    myPuppy.setAge(2);', '    myPuppy.getAge( );', '    System.out.println("Variable Value :"', '        + myPuppy.puppyAge);', '  }', '}'],
    emp: ['public class Employee', '{', '  String name;', '  int age;', '  String designation;', '  double salary;', '  public Employee(String name)', '  { this.name = name; }', '  public void empAge(int empAge)', '  { age = empAge; }', '  public void empDesignation(String d)', '  { designation = d; }', '  public void empSalary(double s)', '  { salary = s; }', '  public void printEmployee( )', '  {', '    System.out.println("Name:" + name);', '    System.out.println("Age:" + age);', '    System.out.println("Designation:"', '        + designation);', '    System.out.println("Salary:"', '        + salary);', '  }', '}'],
    EmployeeTest: ['public class EmployeeTest', '{', '  public static void main(String args[ ])', '  {', '    Employee empOne', '        = new Employee("balu");', '    Employee empTwo', '        = new Employee("swapna");', '    empOne.empAge(23);', '    empOne.empDesignation(', '        "Senior Software Engineer");', '    empOne.empSalary(100000);', '    empOne.printEmployee( );', '    empTwo.empAge(25);', '    empTwo.empDesignation(', '        "Software Engineer");', '    empTwo.empSalary(50000);', '    empTwo.printEmployee( );', '  }', '}'],
    file: ['package Pack;          // 1', 'import java.io.*;      // 2', 'public class Employee  // 3', '{ }'],
    MyFirstJavaProgram: ['public class MyFirstJavaProgram', '{', '  /* This is my first java program.', "   * This will print 'Hello World'", '   * as the output */', '  public static void main(String[ ] args)', '  {', '    // prints Hello World', '    System.out.println("Hello World");', '  }', '}'],
    FreshJuiceTest: ['class FreshJuice', '{', '  enum FreshJuiceSize', '  { SMALL, MEDIUM, LARGE }', '  FreshJuiceSize size;', '}', 'public class FreshJuiceTest', '{', '  public static void main(String args[ ])', '  {', '    FreshJuice juice = new FreshJuice( );', '    juice.size', '      = FreshJuice.FreshJuiceSize.MEDIUM;', '    System.out.println(juice.size);', '  }', '}'],
    pup: ['public class Test', '{', '  public void pupAge( )', '  {', '    int age = 0;   // local variable', '    age = age + 7;', '    System.out.println("Puppy age is : "', '        + age);', '  }', '  public static void main(String args[ ])', '  {', '    Test test = new Test( );', '    test.pupAge( );', '  }', '}'],
    ransika: ['public class Employee', '{', '  public String name;', '  private double salary;', '  public Employee(String empName)', '  { name = empName; }', '  public void setSalary(double empSal)', '  { salary = empSal; }', '  public void printEmp( ) {', '    System.out.println("name : " + name);', '    System.out.println("salary :"', '        + salary);', '  }', '  public static void main(String args[ ])', '  {', '    Employee empOne', '        = new Employee("Ransika");', '    empOne.setSalary(1000);', '    empOne.printEmp( );', '  }', '}'],
    constant: ['public class Employee', '{', '  private static double salary;', '  public static final String DEPARTMENT', '      = "Development ";', '  public static void main(String args[ ])', '  {', '    salary = 1000;', '    System.out.println(DEPARTMENT', '        + "average salary:" + salary);', '  }', '}'],
    incr: ['int a = 10, b = 20, c = 25, d = 25;', 'System.out.println(b % a);', 'System.out.println(c % a);', 'System.out.println(a++);', 'System.out.println(a--);', 'System.out.println(d++);', 'System.out.println(++d);'],
    Car: ['class Vehicle { }', 'public class Car extends Vehicle', '{', '  public static void main(String args[ ])', '  {', '    Vehicle ab = new Car( );', '    boolean result = ab instanceof Car;', '    System.out.println(result);', '  }', '}'],
    jump: ['int[ ] numbers = {10, 20, 30, 40, 50};', 'for (int x : numbers)', '{', '  if (x == 30) { break; }', '  System.out.print(x + " ");', '}'],
    buf: ['StringBuffer b', '    = new StringBuffer("Hello");', 'b.append(" Java");', 'b.insert(5, "!");', 'b.delete(5, 6);', 'b.replace(0, 5, "Hi");']
  };
  const OUT = {
    Sum: ['300', '110'], Vehicle: ['3273'], Puppy: ['Passed Name is :tommy', "Puppy's age is :2", 'Variable Value :2'],
    EmployeeTest: ['Name:balu', 'Age:23', 'Designation:Senior Software Engineer', 'Salary:100000.0', 'Name:swapna', 'Age:25', 'Designation:Software Engineer', 'Salary:50000.0'],
    MyFirstJavaProgram: ['Hello World'], FreshJuiceTest: ['MEDIUM'], pup: ['Puppy age is : 7'], ransika: ['name : Ransika', 'salary :1000.0'], constant: ['Development average salary:1000.0'], incr: ['0', '5', '10', '11', '25', '27'], Car: ['true']
  };

  H.chapters.oop[1] = {
    title: "From structured programming to classes and objects", kicker: 'Chapter 1', run: "classes and objects",
    ar: { title: "من الـ structured programming للـ classes والـ objects", kicker: 'الفصل 1', run: "الـ classes والـ objects" },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 1), arQ = ((window.AR && window.AR.oop && window.AR.oop.lectures && window.AR.oop.lectures[1]) || {}).quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without)
      const find = (re, src) => lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src);
      const ask = (id, re, src) => { const i = find(re, src); return html`<div className="hf-oop1-snug"><${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} /></div>`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false), PQ = t('Practice questions', 'أسئلة تدريب');
      let secWas = -1;
      const page = (el, sec) => { const go = typeof sec === 'number' && sec !== secWas && (sec > 0 || secWas < 0); if (go) secWas = sec; return { el, sec: go ? SEC[sec] : undefined }; };
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const Q = s => html`<p className="hf-oop1-q">${T(s)}</p>`;
      const OL = ({ items, from = 1 }) => html`<ol className="hf-oop1-ol hf-in">${items.map((x, i) => html`<li key=${i}><i>${i + from}</i>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows, mono }) => html`<div className=${'hf-oop1-tb hf-in' + (mono ? ' mono' : '')} dir=${mono ? 'ltr' : null} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Code = ({ lines }) => html`<div className="hf-oop1-c"><${K.Code} lines=${lines} /></div>`;
      const Two = ({ a, b }) => html`<div className="hf-oop1-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      const Scr = ({ out, note }) => html`<div className="hf-oop1-scr hf-in"><small>${note || t('Output', 'الناتج')}</small>${out.map((x, i) => html`<div key=${i}>${x}</div>`)}</div>`;
      const Mem = ({ rows }) => html`<div className="hf-oop1-mem hf-in">${rows.map(([n, v], i) => html`<div key=${i}><b>${n}</b><i>→</i><span>${v}</span></div>`)}</div>`;
      const Uml = ({ name, at, me }) => html`<div className="hf-oop1-uml hf-in">${[[name], at, me].map((x, i) => html`<div key=${i}>${x.join('\n')}</div>`)}</div>`;
      const end = (title, text) => html`<div className="hf-end"><${H1}>${title}</${H1}><${P}>${text}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [1], t: Date.now() } }}>${t('Take the Lecture 1 quiz', 'حل كويز المحاضرة 1')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 1, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 1, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}></div>`;
      const SEC = A ? ["يعني إيه structured programming؟","يعني إيه OOP؟","الفرق بين الـ structured programming والـ OOP","إزاي تكتب class في Java","مثال Human: اتنين objects في الـ memory","تعمل object بـ new وتوصل لحاجته بالنقطة","مثال Employee وقواعد الملف والـ package والـ import","يعني إيه Java: مميزاتها وتاريخها","أول برنامج وتشغيله والأسماء والـ comments","المتغيرات: local و instance و static","الـ operators في Java باختصار","الـ loops والقرارات باختصار","الـ String والـ StringBuffer باختصار"]
        : ["What is structured programming?","What is object oriented programming (OOP)?","Structured programming vs. OOP","How to write a class in Java","The Human example: two objects in memory","Creating an object with new, and reaching its members with the dot","Employee case study, source file rules, package and import","What Java is: features and short history","First program, running it, names and comments","Variables: local, instance and class (static)","Operators of Java (compact)","Loops and decisions (compact)","String and StringBuffer (compact)"];
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You must store the name, age and address of <b>200 students</b>. That is 600 values. How do you make sure that the age of Heba never ends up beside the name of Ahmed?', 'عايز تخزن الاسم والسن والعنوان لـ <b>200 طالب</b>، يعني 600 قيمة. هتضمن إزاي إن سن هبة عمره ما يتلخبط مع اسم أحمد؟')}</${Box}>
          <${P} small=${true}>${X('One idea solves it: keep the values of one student <b>together, in one thing</b>. Java calls that thing an object, and this chapter is about making it.', 'فكرة واحدة بتحلها: خلي بيانات كل طالب <b>مع بعض في حاجة واحدة</b>. الحاجة دي اسمها object، والفصل ده عن إزاي تعملها.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Run the code in your head</b> before you look at the output.', '<b>شغّل الكود في دماغك</b> قبل ما تبص على الناتج.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('True, but not on the slides, or the slide or book has a mistake.', 'معلومة صح بس مش في السلايدز، أو السلايد أو الكتاب فيه غلطة.')}</span></div>
          </div>
          <${P} small=${true}>${X('The first part is the lecture, and the exams ask it. The second part is chapters 1 to 3 of the course book: Java itself.', 'الجزء الأول هو المحاضرة، وده اللي بييجي في الامتحان. والجزء التاني من فصول 1 و 2 و 3 في كتاب المادة، وده عن لغة Java نفسها.')}</${P}>`, 0),

        page(html`
          <div className="hf-open"><div className="hf-chap"><span className="n">1</span><span className="t">${t('Structured programming, OOP, class, object', 'الـ structured والـ OOP والـ class والـ object')}</span></div></div>
          <${H1}>${t('Keep things together', 'خلي كل حاجة مع أصحابها')}</${H1}>
          <${Talk} who="dev">${t('I have 40 variables and 12 functions. I no longer know who uses what.', 'عندي 40 متغير و 12 function، ومبقتش عارف مين بيستخدم إيه.')}</${Talk}>
          <${Talk} who="compiler" flip=${true}>${t('Then stop leaving them loose. Put the data and its functions in one class.', 'متسيبهمش سايبين. حط البيانات والـ functions بتاعتها في class واحد.')}</${Talk}>
          <${Box} kind="exam" title=${t('What the exams ask here', 'الامتحان بيسأل في إيه هنا')}>${S('"To create an object of type Bird, do the following", and "Any class contains only shared properties". These two came again and again.', 'سؤالين اتكرروا كتير: إزاي تعمل object من class اسمه Bird، وجملة إن الـ class فيه properties بس.')}</${Box}>`, 0),

        page(html`
          <${H2}>${t('First, the older way', 'الأول الطريقة الأقدم')}</${H2}>
          <${Def}>${X('<b>Structured programming</b> follows a <b>top-down approach</b>: the big problem is divided into smaller parts (functions), and the main program calls them in order.', 'الـ <b>structured programming</b> ماشي <b>top-down</b>: نقسم المشكلة الكبيرة لأجزاء صغيرة (functions)، والبرنامج الأساسي ينادي عليهم بالترتيب.')}</${Def}>
          <${P} small=${true}>${X('<b>Aim:</b> improving the <b>clarity, quality, and development time</b> of a computer program.', '<b>الهدف</b> تلات حاجات: الوضوح والجودة ووقت التطوير، وبالإنجليزي: <span class="ltr"><b>clarity, quality, development time</b></span>')}</${P}>
          <${P} small=${true}>${X('<b>How:</b> by making extensive use of', '<b>إزاي؟</b> بالاعتماد على:')}</${P}>
          <${UL} items=${A ? ['الاختيار <b>selection</b>: بـ if/then/else', 'التكرار <b>repetition</b>: بـ while و for', 'الـ <b>block structures</b>', 'الـ <b>subroutines</b> يعني الـ functions'] : ['<b>selection</b> (if/then/else)', '<b>repetition</b> (while and for)', '<b>block structures</b>', '<b>subroutines</b>']} />
          <${Hand}>${t('top-down: from the big problem to small functions', 'من فوق لتحت: من المشكلة الكبيرة للـ functions الصغيرة')}</${Hand}>`, 0),

        page(html`
          <${H2}>${t('What it runs away from: goto', 'هو هربان من إيه؟ من goto')}</${H2}>
          <svg className="hf-oop1-svg hf-in" viewBox="0 0 328 170" role="img" aria-label="Structured code runs straight down. goto code jumps everywhere.">
            <text x="70" y="14" textAnchor="middle">structured</text><text x="240" y="14" textAnchor="middle">goto</text>
            ${[0, 1, 2, 3].map(i => html`<g key=${i}><rect x="30" y=${24 + i * 37} width="80" height="24" rx="4" className="sh c" /><text x="70" y=${41 + i * 37} textAnchor="middle">step ${i + 1}</text>${i < 3 && html`<path d=${`M70 ${48 + i * 37}v11`} className="ln" />`}<rect x="205" y=${24 + i * 37} width="70" height="24" rx="4" className="sh" /><text x="240" y=${41 + i * 37} textAnchor="middle">line ${i + 1}</text></g>`)}
            <path d="M205 36C150 40 150 145 205 146M275 146C330 140 325 75 275 72M205 74C165 80 168 106 205 109M275 108C305 104 305 42 275 36" className="ln" />
          </svg>
          <${P} small=${true}>${X('Unstructured code, such as the <code>goto</code> statement, can lead to <b>"spaghetti code"</b>: potentially difficult to follow and maintain.', 'الكود اللي من غير تنظيم زي <code>goto</code> بينط من سطر لسطر، والنتيجة <b>spaghetti code</b>: صعب تتبعه وصعب تصلحه.')}</${P}>
          <${Talk} who="bug">${t('I love goto. Nobody ever finds me in there.', 'بحب الـ goto جدًا. محدش بيلاقيني جواه.')}</${Talk}>`, 0),

        page(html`
          <${H3}>${t("The lecture's C++ program: a function stands alone", 'برنامج المحاضرة: الـ function واقفة لوحدها')}</${H3}>
          <${Code} lines=${C.cpp} />
          <${Scr} note=${t('With the input 5 7', 'لو دخّلت 5 و 7')} out=${['Enter two integer numbers: Result: 12']} />
          <${P} small=${true}>${X('No class anywhere. <code>main</code> owns the data and <b>sends</b> it to <code>sum</code>. (<code>x</code> is declared and never used ‡.)', 'مفيش class خالص. الـ main معاها البيانات و<b>بتبعتها</b> للـ function. (والمتغير <code>x</code> متعرّف ومحدش استخدمه ‡.)')}</${P}>
          <${Hand}>${t('data in one place, the function in another', 'البيانات في مكان والـ function في مكان')}</${Hand}>`, 0),

        page(html`
          <${H2}>${t('Now the new way: OOP', 'دلوقتي الطريقة الجديدة: الـ OOP')}</${H2}>
          <${Def}>${X('<b>Object oriented programming (OOP)</b> is a <b>programming paradigm</b> that includes or relies on the concept of <b>classes and objects</b>.', 'الـ <b>OOP</b> هو <b>programming paradigm</b>، يعني طريقة تفكير في البرمجة، قايمة على فكرة الـ <b>classes والـ objects</b>.')}</${Def}>
          <${P} small=${true}>${X('It structures a program into simple, <b>reusable</b> pieces of code, <b>blueprints</b> (classes), which are used to create individual <b>instances of objects</b>.', 'بيقسم البرنامج لقطع بسيطة <b>بنستخدمها أكتر من مرة</b>، وهي رسومات <b>blueprints</b> اسمها classes، ومنها بنعمل الـ <b>objects</b>.')}</${P}>
          <${Two} a=${[t('A class', 'الـ class'), t('the drawing of the house. Nobody lives in it.', 'رسمة البيت على الورق. محدش ساكن فيها.')]} b=${[t('An object', 'الـ object'), t('a real house built from it. You can build many.', 'بيت حقيقي مبني من الرسمة، وتقدر تبني كتير.')]} />
          <${Hand}>${t('(our analogy)', '(تشبيه من عندنا)')}</${Hand}>
          <${Box} kind="watch">${S('OOP is a <b>paradigm, not a language</b>. Many languages support it, including <b>C++, Java, and Python</b>.', 'الـ OOP <b>طريقة مش لغة</b>. ولغات كتير بتدعمها، منها:<span class="ltr"><b>C++, Java, Python</b></span>')}</${Box}>`, 1),

        page(html`
          <${H3}>${t('The same addition, in Java, with two objects', 'نفس الجمع في Java باتنين objects')}</${H3}>
          <${Code} lines=${C.Sum} />
          <${Scr} out=${OUT.Sum} />
          <${P} small=${true}>${X('The two <code>println</code> lines are ours, to see the results ‡.', 'سطرين الطباعة إحنا اللي زودناهم عشان نشوف الناتج ‡.')}</${P}>`, 1),

        page(html`
          <${H2}>${t('Read it: s and m', 'اقراه: عندنا s و m')}</${H2}>
          <${Mem} rows=${[['s', 'x = 100  y = 200 result = 300'], ['m', 'x = 50   y = 60 result = 110']]} />
          <${P} small=${true}>${X('<code>s</code> and <code>m</code> are two <b>instances (objects)</b> of the class <code>Sum</code>. Each one has its own x, y and result.', 'الاتنين دول <b>instances يعني objects</b> من نفس الـ class. وكل واحد معاه x و y و result بتوعه.')}</${P}>
          <${Box} kind="brain">${S('After the last line we write <code>m.x = 7;</code>. What is <code>s.x</code> now?', 'لو زودنا في الآخر <code>m.x = 7;</code> تبقى <code>s.x</code> بكام؟')}
            <${Reveal} id="r-sx">${S('Still <b>100</b>. Changing m does not touch s. (And m.result stays 110: nobody called sum again.)', 'لسه <b>100</b>. تغيير واحد مش بيأثر على التاني. (والـ result بتاعة m فضلت 110 لأن محدش نادى sum تاني.)')}</${Reveal}></${Box}>
          <${Talk} who="mem">${t('Two objects, two drawers. I never mix them.', 'كل object ليه درج لوحده، وعمري ما بخلطهم.')}</${Talk}>`, 1),

        page(html`<${Fig} name="oo-twoshapes" head=${t('One job, two shapes: press Play or step', 'شغلانة واحدة بشكلين: امشي خطوة خطوة')} />`, 2),

        page(html`
          <${H2}>${t('Structured vs. OOP: four rows', 'المقارنة في أربع صفوف')}</${H2}>
          <${TB} cols="90px 1fr 1fr" rows=${A ? [['', 'الـ structured', 'الـ OOP'], ['Focus', 'على <b>العملية</b> الأول وبعدها البيانات: ننادي function، وبعدها الأوامر تستخدم البيانات.', '<b>البيانات</b> هي المهمة، ومرتبطة ببعض، وده بيمنع تكرارها.'], ['Approach', 'ماشي top-down: الأمر متعرّف كامل وبيستخدم في أماكن تانية.', 'كل object بيورث سلوكه من الـ class اللي فوقه.'], ['Security', 'أقل أمانًا.', 'أأمن، لأن الـ <b>data hiding</b> ممكنة.'], ['Reuse, flexibility', 'أقل، لأن الـ <b>functions معتمدة على بعضها</b> أكتر.', 'أكتر مرونة، ونقدر نستخدمها تاني.']]
            : [['', 'Structured', 'OOP'], ['Focus', 'on the <b>process</b> and then data: we first call a function, then the instruction uses data.', '<b>Data</b> is important, all data are related to each other: it prevents data repetition.'], ['Approach', 'Top-down: an instruction is completely defined and used in other places.', 'Every object inherits its behavior from its upper class.'], ['Security', 'Less secured.', 'More secure, because <b>data hiding</b> can happen.'], ['Reusability, flexibility', 'Less: there is <b>more function dependency</b>.', 'More flexible and reusable.']]} />
          <${Hand} big=${true}>${t('structured: process first. OOP: data first.', 'الـ structured: العملية الأول. الـ OOP: البيانات الأول.')}</${Hand}>`, 2),

        page(html`
          <${H3}>${t('The two figures of the slide', 'رسمتين السلايد')}</${H3}>
          <svg className="hf-oop1-svg hf-in" viewBox="0 0 328 262" role="img" aria-label="Structured: ask, receive, process, return, one line. Object oriented: load program to draw window; button and text input to window; window to draw window; draw window to ready.">
            ${['Ask for input', 'Receive input', 'Process input', 'Return results'].map((x, i) => html`<g key=${i}><rect x="4" y=${6 + i * 66} width="120" height="34" rx="5" className="sh c" /><text x="64" y=${28 + i * 66} textAnchor="middle">${x}</text>${i < 3 && html`<path d=${`M64 ${40 + i * 66}v26M59 ${60 + i * 66}l5 6 5-6`} className="ln" />`}</g>`)}
            ${[['Load program', 160, 6, 160], ['Draw window', 160, 72, 160], ['Ready to use', 160, 138, 160], ['Window', 226, 204, 94], ['Button', 146, 186, 64], ['Text input', 138, 224, 72]].map(([x, a, b, w]) => html`<g key=${x}><rect x=${a} y=${b} width=${w} height="30" rx="5" className="sh" /><text x=${a + w / 2} y=${b + 20} textAnchor="middle">${x}</text></g>`)}
            <path d="M240 36v36M235 66l5 6 5-6M240 102v36M235 132l5 6 5-6M210 201h16M210 239q8 0 16-12M323 204q4-60-2-104M317 107l4-8 5 7" className="ln" />
          </svg>
          <${P} small=${true}>${X('Left: <b>one straight line</b>, from asking the user to returning the results. Right: <b>parts that talk to each other</b>. Button and Text input go to Window, Window goes to Draw window.', 'على الشمال <b>خط واحد نازل</b> من سؤال المستخدم لحد الناتج. وعلى اليمين <b>أجزاء بتكلم بعض</b>: الزرار ومكان الكتابة بيروحوا للـ Window، وهي بتروح لرسم الشاشة.')}</${P}>`, 2),

        page(html`
          <${Fireside} sub=${t('Tonight: Structured and OOP, on who should own the data', 'ضيوف الليلة: الـ structured والـ OOP، والموضوع مين يملك البيانات')} />
          <${Chat} names=${['Structured', 'OOP']} lines=${A ? [
            [0, 'أنا بسيط: خطوات من فوق لتحت، والبيانات سايبة للكل.'], [1, 'عشان كده مش مأمّنة. أنا بقدر <b>أخبي البيانات</b>.'], [0, 'وأنا كمان بستخدم functions تاني.'], [1, 'انقل واحدة لبرنامج تاني، هتلاقيها <b>معتمدة</b> على خمسة غيرها.'], [0, 'وإنت بتنقل إيه؟'], [1, 'الـ class كله: بياناته و methods بتاعته سوا.']
          ] : [
            [0, 'I am simple: steps, top-down. The data is loose; any function takes it.'], [1, 'That is why you are less secured. I can <b>hide the data</b>.'], [0, 'But I have functions to reuse too.'], [1, 'Try to move one. It <b>depends</b> on five others.'], [0, 'And what do you move?'], [1, 'The whole class: its data and its methods together.']
          ]} />`, 2),

        page(html`
          <${Box} kind="pencil">${S('<b>S</b> = structured programming, <b>O</b> = OOP.', 'اختار <b>S</b> للـ structured أو <b>O</b> للـ OOP.')}</${Box}>
          <${Sort} id="s-so" bins=${[['S', 'Structured'], ['O', 'OOP']]} items=${(A ? [['بيركز على العملية وبعدها البيانات', 0], ['الـ data hiding ممكنة فيه', 1], ['الـ functions معتمدة على بعضها أكتر', 0], ['كل object بيورث سلوكه من اللي فوقه', 1], ['أسلوبه top-down', 0], ['أكتر مرونة وإعادة استخدام', 1]] : [['Focuses on the process and then data', 0], ['Data hiding can happen', 1], ['More function dependency', 0], ['An object inherits its behavior from its upper class', 1], ['Top-down approach', 0], ['More flexible and reusable', 1]])} />`, 2),

        page(html`
          <${H2}>${t('How to write a class', 'إزاي تكتب class')}</${H2}>
          <${Def}>${X('<b>A class stands for a family of objects that have something in common.</b>', 'الـ <b>class بيمثّل عيلة objects بينهم حاجة مشتركة</b>.')}</${Def}>
          <${Code} lines=${C.form} />
          <${Two} a=${['Attributes', t('also called <b>properties</b>: the data', 'اسمهم كمان <b>properties</b>: البيانات')]} b=${['Methods', t('also called <b>functions</b>: the actions', 'اسمهم كمان <b>functions</b>: الأفعال')]} />
          <${P} small=${true}>${X('A class holds <b>both kinds</b> of members. An object of the class carries <b>both</b> too.', 'الـ class جواه <b>النوعين</b>، والـ object كمان شايل <b>الاتنين</b>.')}</${P}>
          <${Hand}>${t('no ; after the last brace in Java', 'من غير ; بعد القوس الأخير في Java')}</${Hand}>`, 3),

        page(html`
          <${Box} kind="watch">${S('Look for the word <b>only</b>. A class contains shared attributes <b>and</b> methods, so "only properties" and "only methods" are both False.', 'دوّر على كلمة <b>only</b>. الـ class فيه الـ attributes <b>و</b>الـ methods، فالجملتين اللي فيهم only غلط.')}</${Box}>
          <${Box} kind="exam">${mq('q-onlyp', /^Any class contains only shared properties/)}</${Box}>`, 3),

        page(html`<${Box} kind="exam">${mq('q-onlym', /^Any class contains only shared methods/)}<${Gap} h=${12} />${mq('q-both', /^Any class contains shared attributes and methods/)}</${Box}>`, 3),

        page(html`
          <${Box} kind="exam">${mq('q-carries', /^An object of a class carries/)}</${Box}>
          <${Grow} />
          <${Talk} who="lens">${t('The same idea in four sentences. Learn it once.', 'نفس الفكرة في أربع جمل. احفظها مرة واحدة.')}</${Talk}>`, 3),

        page(html`
          <${H2}>${t('States and behaviors', 'الـ state والـ behavior')}</${H2}>
          <${P} small=${true}>${X("The book's words: a class is a <b>template / blueprint</b> that describes the behaviors and states that objects of its type support. An <b>object</b> has <b>states and behaviors</b> and is an <b>instance of a class</b>.", 'كلام الكتاب: الـ class هو <b>template أو blueprint</b> بيوصف الـ states والـ behaviors بتاعة الـ objects. والـ <b>object</b> عنده <b>states و behaviors</b>، وهو <b>instance من الـ class</b>.')}</${P}>
          <${Code} lines=${C.dog} />
          <${P} small=${true}>${X('A dog has states (color, name, breed) and behaviors (wagging, barking, eating). In software the <b>state is stored in fields</b> and the <b>behavior is shown via methods</b>.', 'الكلب عنده لون واسم وسلالة، وبينبح وياكل. و<b>الـ state في المتغيرات</b>، و<b>الـ behavior في الـ methods</b>.')}</${P}>
          <${P} small=${true}>${X('Methods operate on the internal state; objects communicate via methods.', 'الـ methods بتشتغل على البيانات اللي جوه، والـ objects بتكلم بعض بيها.')}</${P}>
          <${P} small=${true}>${X('<b>Java supports (book p50):</b> polymorphism, inheritance, encapsulation, abstraction, classes, objects, instance, method, message parsing.', 'الأفكار اللي <b>Java بتدعمها</b> (الكتاب ص 50):<span class="ltr">polymorphism, inheritance, encapsulation, abstraction, classes, objects, instance, method, message parsing</span>')}</${P}>`, 3),

        page(html`
          <${H2}>${t('Draw it: class with a figure', 'ارسمه: الـ class بالرسمة')}</${H2}>
          <${P} small=${true}>${X('In UML a class is a rectangle with <b>three parts</b>.', 'في الـ UML الـ class مستطيل من <b>تلات أجزاء</b>.')}</${P}>
          <div className="hf-oop1-umlr"><${Uml} name="RentalCar" at=${['size', 'color', 'make', 'model']} me=${['rentOut( )', 'checkIn( )', 'service( )']} />
            <div dir=${A ? 'rtl' : 'ltr'}><${UL} items=${A ? ['فوق: اسم الـ class', 'في النص: الـ attributes', 'تحت: الـ methods يعني operations'] : ['top: the class name', 'middle: the attributes', 'bottom: the methods (operations)']} /></div></div>
          <${P} small=${true}>${X('Each class has a name that differentiates it from all other classes: usually <b>nouns or short phrases</b>, beginning with an <b>uppercase letter</b>. An attribute describes a property possessed by <b>all objects</b> of the class.', 'كل class ليه اسم يميزه عن الباقي: غالبًا <b>اسم أو جملة قصيرة</b>، وبيبدأ بـ <b>حرف كبير</b>. والـ attribute صفة موجودة عند <b>كل الـ objects</b> بتاعة الـ class.')}</${P}>
          <${Box} kind="exam" title="Revision sheet">${Q('What is a class? Give an example with figures.')}${S('This page is the answer: the definition, then the rectangle.', 'الصفحة دي هي الإجابة: التعريف وبعده المستطيل.')}</${Box}>`, 3),

        page(html`
          <${Box} kind="exam" title="Revision sheet 1">${Q('Define: a class and an object. Give examples in Java.')}</${Box}>
          <${Reveal} id="w-def">
            ${S('<b>Class:</b> it stands for a family of objects that have a property or more in common. It contains attributes and methods. <b>Object:</b> it is an instance of a class.', 'الـ <b>class</b> بيمثّل عيلة objects بينهم property أو أكتر مشتركة، وفيه attributes و methods. والـ <b>object</b> هو instance من الـ class.')}<${Gap} />
            <${Code} lines=${C.Vehicle} /><${Gap} /><${Scr} out=${OUT.Vehicle} /></${Reveal}>`, 3),

        page(html`
          <${H2}>${t('The Human example', 'مثال Human')}</${H2}>
          <${Code} lines=${C.human} />
          <${Box} kind="brain">${S('What is stored in <code>h1.address</code>? And in <code>h2.age</code>?', 'هيبقى إيه جوه <code>h1.address</code>؟ وجوه <code>h2.age</code>؟')}
            <${Reveal} id="r-hum">${S('<b>null</b>, because nobody gave it a value, and <b>20.0</b>, because age is a float.', 'الأولى <b>null</b> لأن محدش إداها قيمة، والتانية <bdi dir="ltr"><b>20.0</b></bdi> لأن النوع float.')}</${Reveal}></${Box}>`, 4),

        page(html`<${Fig} name="oo-humanmem" head=${t('Run it: main, line by line', 'شغّله: الـ main سطر سطر')} />`, 4),

        page(html`
          <${H3}>${t('The same story in a table', 'نفس الحكاية في جدول')}</${H3}>
          <${TB} mono=${true} cols="64px 1fr 1fr 1fr 1fr" rows=${[['', 'h1 new', 'h1 end', 'h2 new', 'h2 end'], ['name', 'null', 'Ahmed', 'null', 'Heba'], ['address', 'null', 'null', 'null', 'null'], ['gender', 'null', 'male', 'null', 'female'], ['age', '0.0', '30.0', '0.0', '20.0']]} />
          <${P} small=${true}>${X('Right after <code>new</code>, a String is <b>null</b> and a float is <b>0.0</b>. The second <code>new</code> makes a new object with its own default values. It does not copy h1.', 'بعد <code>new</code> على طول أي String بـ <b>null</b> والـ float بـ <bdi dir="ltr"><b>0.0</b></bdi>. وكلمة <code>new</code> التانية عملت object جديد بقيمه الافتراضية، ومنقلتش حاجة من الأول.')}</${P}>
          <${Box} kind="watch">${S('<b>Slide error ‡.</b> The slide writes <code>h1.age = 20;</code> for Heba, but its drawing gives 20.0 to h2. The meant line is <code>h2.age = 20;</code>. As printed, Ahmed becomes 20.0 and Heba stays 0.0. Also use straight quotes: <code>"Ahmed"</code>.', '<b>غلطة في السلايد ‡.</b> مكتوب <code>h1.age = 20;</code> لهبة، والرسمة حاطة 20 عند h2. المقصود <code>h2.age = 20;</code>. لو كتبتها زي السلايد، أحمد هيبقى 20 وهبة صفر. وكمان استخدم علامات تنصيص عدلة.')}</${Box}>`, 4),

        page(html`
          <${H2}>${t('The most repeated line of the course', 'أكتر سطر اتكرر في المادة')}</${H2}>
          <${Code} lines=${['Bird b = new Bird( );']} />
          <${P} small=${true}>${X('The keyword <b>new</b> + the constructor (the class name) + <b>parentheses</b>. One line, three steps:', 'كلمة <b>new</b>، وبعدها الـ constructor (اسم الـ class)، وبعده <b>القوسين</b>. سطر واحد فيه تلات خطوات:')}</${P}>
          <${TB} cols="98px 84px 1fr" rows=${A ? [['الخطوة', 'الجزء', 'بتعمل إيه'], ['Declaration', '<code>Bird b</code>', 'اسم متغير ومعاه نوع object'], ['Instantiation', '<code>new</code>', 'بتعمل الـ object'], ['Initialization', '<code>Bird( )</code>', 'نداء الـ constructor اللي بيجهز الـ object']] : [['Step', 'Part', 'What it does'], ['Declaration', '<code>Bird b</code>', 'a variable name with an object type'], ['Instantiation', '<code>new</code>', 'creates the object'], ['Initialization', '<code>Bird( )</code>', 'the constructor call initializes the new object']]} />
          <${Box} kind="brain">${S('In <code>Human h = new Human( );</code> which word does the instantiation?', 'في السطر <code>Human h = new Human( );</code> أنهي كلمة بتعمل الـ instantiation؟')}<${Reveal} id="r-new">${S('The keyword <b>new</b>.', 'كلمة <b>new</b>.')}</${Reveal}></${Box}>`, 5),

        page(html`<${Fig} name="oo-newline" head=${t('Take one word away and compile', 'شيل كلمة واحدة وجرّب')} />`, 5),

        page(html`<${Box} kind="exam">${mq('q-bird', /^To create an object of type Bird/)}<${Gap} h=${10} />${mq('q-cars', /^To create an object of class Cars/)}</${Box}>`, 5),

        page(html`
          <${Box} kind="exam">${mq('q-cats', /^To create an object of class Cats/)}</${Box}>
          <${Box} kind="watch">${S('<b>A declaration alone makes no object.</b> After <code>Bird b;</code> inside main, using <code>b.age</code> does not compile: "variable b might not have been initialized" ‡.', '<b>الـ declaration لوحده مش بيعمل object.</b> لو كتبت <code>Bird b;</code> جوه الـ main واستخدمت <code>b.age</code> الـ compiler هيرفض ‡:<span class="ltr">variable b might not have been initialized</span>')}</${Box}>`, 5),

        page(html`
          <${H2}>${t('The dot opens the object', 'النقطة بتدخلك الـ object')}</${H2}>
          <${Code} lines=${['ObjectReference.variableName', 'ObjectReference.methodName( )']} />
          <${Two} a=${['<code>h1.name = "Ahmed";</code>', t('writes an attribute', 'بيكتب في attribute')]} b=${['<code>h1.printname( );</code>', t('calls a method', 'بينادي method')]} />
          <${Hand}>${t('( ) after the name? It is a method.', 'فيه قوسين بعد الاسم؟ يبقى method')}</${Hand}>
          <${H3}>${t('The constructor, in short', 'الـ constructor باختصار')}</${H3}>
          <${UL} items=${A ? ['كل class عنده constructor <b>بنفس اسم الـ class</b>.', 'لو مكتبناش واحد، الـ compiler بيبني <b>default constructor</b>.', 'مع كل object جديد لازم constructor واحد على الأقل يشتغل.', 'الـ class ممكن يبقى فيه أكتر من واحد. والتفاصيل في الفصل 3.'] : ['Every class has a constructor, with the <b>same name as the class</b>.', 'If we do not write one, the Java compiler builds a <b>default constructor</b>.', 'Each time a new object is created, at least one constructor is invoked.', 'A class can have more than one. Details in Chapter 3.']} />`, 5),

        page(html`<${H3}>${t('Puppy: guess the three lines first', 'مثال Puppy: خمّن التلات سطور')}</${H3}><${Code} lines=${C.Puppy} />`, 5),

        page(html`
          <${H3}>${t('Puppy, traced', 'نتتبع Puppy')}</${H3}>
          <${OL} items=${A ? ['السطر <code>new Puppy("tommy")</code> شغّل الـ constructor، فطبع الاسم.', 'السطر <code>myPuppy.setAge(2);</code> خزّن 2 في puppyAge، ومطبعش حاجة.', 'السطر <code>myPuppy.getAge( );</code> طبع السن (ورجّعه، ومحدش استخدمه).', 'السطر الأخير قرا المتغير نفسه بالنقطة.'] : ['<code>new Puppy("tommy")</code> runs the constructor, which prints the name.', '<code>myPuppy.setAge(2);</code> stores 2 in puppyAge and prints nothing.', '<code>myPuppy.getAge( );</code> prints the age (and returns it; nobody uses that).', 'The last line reads the variable itself with the dot.']} />
          <${Reveal} id="r-pup"><${Scr} out=${OUT.Puppy} /></${Reveal}>
          <${Hand}>${t('storing prints nothing. Only println prints.', 'التخزين مش بيطبع. اللي بيطبع هو println بس.')}</${Hand}>`, 5),

        page(html`
          <${H3}>${t('Case study, file 1: Employee.java', 'مثال كامل، الملف الأول: Employee.java')}</${H3}>
          <${Code} lines=${C.emp} />
          <${P} small=${true}>${X('<b>Four instance variables</b>, one constructor with a parameter, and methods. No main here.', '<b>أربع متغيرات instance</b>، و constructor بياخد الاسم، و methods. ومفيش main هنا.')}</${P}>`, 6),

        page(html`
          <${H3}>${t('File 2: EmployeeTest.java', 'الملف التاني: EmployeeTest.java')}</${H3}>
          <${Code} lines=${C.EmployeeTest} />
          <${P} small=${true}>${X('It has the <code>main</code> method, creates <b>two objects</b> and invokes the methods for each one.', 'فيه الـ <code>main</code>، وبيعمل <b>اتنين objects</b> وينادي الـ methods لكل واحد.')}</${P}>`, 6),

        page(html`
          <${Scr} out=${OUT.EmployeeTest} />
          <${Box} kind="watch">${S('<b>Book slip ‡.</b> The printed result there starts with swapna, age 23, and gives both the title Software Engineer. Java prints what you see here.', '<b>غلطة في الكتاب ‡.</b> الناتج المطبوع هناك بادئ بـ swapna وسنها 23، ومدّي الاتنين نفس الوظيفة. الصح هو اللي فوق.')}</${Box}>
          <${Box} kind="brain">${S('We passed 100000. Why does it print 100000.0?', 'إحنا بعتنا 100000. ليه بيطبع <bdi dir="ltr">100000.0</bdi>؟')}
            <${Reveal} id="r-sal">${S('salary is a <b>double</b>, so it always prints with a decimal part.', 'الـ salary نوعها <b>double</b>، فلازم تتطبع بكسر.')}</${Reveal}></${Box}>`, 6),

        page(html`
          <${H2}>${t('Source file rules', 'قواعد ملف الـ source')}</${H2}>
          <${OL} items=${A ? ['مسموح <b>class واحد بس public</b> في الملف.', 'ممكن يبقى فيه <b>أكتر من class مش public</b>.', 'اسم الملف هو <b>اسم الـ class الـ public</b> وبعده <code>.java</code>.', 'لو الـ class جوه package، يبقى سطر الـ <b>package هو أول سطر</b>.', 'الـ <b>import</b> بين الـ package والـ class. ولو مفيش package يبقى هو أول سطر.', 'الـ import والـ package بيتطبقوا على <b>كل الـ classes</b> اللي في الملف.'] : ['There can be <b>only one public class</b> per source file.', 'A source file can have <b>multiple non public classes</b>.', 'The <b>public class name should be the name of the source file</b>, with <code>.java</code> at the end.', 'Class inside a package? The <b>package statement should be the first statement</b>.', '<b>Import</b> goes between package and class. With no package, it is the first line.', 'Both apply to <b>all the classes</b> in the file.']} />`, 6),

        page(html`
          <${H3}>${t('package and import', 'الـ package والـ import')}</${H3}>
          <${Two} a=${['package', t('a way of <b>categorizing the classes and interfaces</b>', 'طريقة <b>لتصنيف الـ classes والـ interfaces</b>')]} b=${['import', t('gives the <b>proper location</b> for the compiler to find a particular class', 'بيقول للـ compiler <b>مكان</b> الـ class فين')]} />
          <${P} small=${true}>${X('<code>import java.io.*;</code> asks the compiler to load all the classes available in java/io.', 'السطر <code>import java.io.*;</code> بيطلب كل الـ classes اللي في الفولدر java/io.')}</${P}>
          <${Code} lines=${C.file} />
          <${Hand}>${t('order: package, import, class', 'الترتيب: الـ package ثم الـ import ثم الـ class')}</${Hand}>
          <${Dumb} qa=${A ? [['هو الـ class نوع واحد بس؟', 'لأ. الكتاب ذاكر <b>abstract</b> و <b>final</b> و <b>inner</b> و <b>anonymous</b>، وفيه مستويات وصول. الـ access في الفصل 5، والـ final في 6.']] : [['Is there only one kind of class?', 'No. The book names <b>abstract</b>, <b>final</b>, <b>inner</b> and <b>anonymous</b> classes, and classes have several access levels. Access is Chapter 5, final is Chapter 6.']]} />`, 6),

        page(html`
          <${H2}>${t('So what is Java?', 'طيب إيه هي Java؟')}</${H2}>
          <${P} small=${true}>${X('Originally developed by <b>Sun Microsystems</b>, initiated by <b>James Gosling</b>, released in <b>1995</b> as a core component of Sun\'s Java platform (Java 1.0).', 'طورتها شركة <b>Sun Microsystems</b>، وبدأها <b>James Gosling</b>، ونزلت سنة <b>1995</b> باسم Java 1.0.')}</${P}>
          <${TB} cols="92px 1fr" rows=${A ? [['التاريخ', 'اللي حصل'], ['June 1991', 'بدأ المشروع عشان أجهزة set-top box'], ['Oak', 'أول اسم، على شجرة بلوط قدام مكتبه'], ['Green, Java', 'الاسم اتغير لـ Green وبعدها Java من قايمة كلمات عشوائية'], ['1995', 'نزلت Java 1.0'], ['13 Nov 2006', 'معظمها بقى open source برخصة GNU GPL'], ['8 May 2007', 'خلصت العملية']] : [['When', 'What'], ['June 1991', "Gosling starts it for a set-top box project"], ['Oak', 'first name, after an oak tree outside his office'], ['Green, Java', 'later names; Java came from a list of random words'], ['1995', 'Java 1.0'], ['13 Nov 2006', 'much of it becomes free and open source (GNU GPL)'], ['8 May 2007', 'the process is finished']]} />
          <${P} small=${true}>${X('<b>Editions:</b> J2EE for enterprise and J2ME for mobile applications, renamed <b>Java SE, Java EE and Java ME</b>.', '<b>الإصدارات:</b> كان فيه J2EE للشركات و J2ME للموبايل، والأسامي بقت:<span class="ltr"><b>Java SE, Java EE, Java ME</b></span>')}</${P}>
          <${Hand}>${t('Write Once, Run Anywhere (WORA)', 'اكتبها مرة وشغّلها في أي مكان: WORA')}</${Hand}>`, 7),

        page(html`<${Fig} name="oo-jvm" head=${t('Why the same file runs everywhere', 'ليه نفس الملف بيشتغل في كل مكان')} />`, 7),

        page(html`
          <${Interview} title=${t('An interview with byte code', 'حوار مع الـ byte code')} sub=${t('Our scene, the book\'s facts', 'المشهد من عندنا، والمعلومات من الكتاب')} lines=${A ? [
            ['المذيع', 'إنت machine code؟'], ['الـ byte code', 'لأ. أنا طالع من الـ <b>javac</b>، ومش تبع أي جهاز معين.'], ['المذيع', 'أمال مين بيشغلك؟'], ['الـ byte code', 'الـ <b>JVM</b> بتاع كل platform. بيترجمني وأنا شغال، والترجمة <b>مش بتتخزن</b>.'], ['المذيع', 'ده مش بطيء؟'], ['الـ byte code', 'عندي <b>Just-In-Time compilers</b> عشان السرعة.']
          ] : [
            ['Host', 'Are you machine code?'], ['Byte code', 'No. <b>javac</b> made me, and I belong to no particular platform.'], ['Host', 'Then who runs you?'], ['Byte code', 'The <b>JVM</b> of each platform interprets me on the fly. The translation <b>is not stored anywhere</b>.'], ['Host', 'Is that not slow?'], ['Byte code', 'There are <b>Just-In-Time compilers</b> for high performance.']
          ]} />
          <${Hand} big=${true}>${t('source, javac, byte code, JVM', 'الـ source ثم javac ثم byte code ثم JVM')}</${Hand}>`, 7),

        page(html`
          <${H3}>${t('The 12 features, 1 to 6', 'المميزات الـ 12: من 1 لـ 6')}</${H3}>
          <${TB} cols="106px 1fr" rows=${A ? [['لغة Java', 'كلام الكتاب'], ['Object oriented', 'كل حاجة object، وسهل نزود عليها (الأنواع البسيطة زي int استثناء ‡)'], ['Platform independent', 'بتتحول لـ byte code مش لـ machine code، والـ JVM بيترجمه'], ['Simple', 'معمولة عشان تتعلم بسهولة'], ['Secure', 'أنظمة من غير فيروسات ولا تلاعب، والتحقق بـ public-key encryption'], ['Architectural-neutral', 'الملف الناتج بيشتغل على processors كتير طالما فيه Java runtime'], ['Portable', 'مفيش في المواصفات حاجة بتعتمد على جهاز معين']] : [['Java is', 'What the book says'], ['Object oriented', 'everything is an object, easily extended (simple types such as int are the exception ‡)'], ['Platform independent', 'compiled into byte code, not machine code; the JVM interprets it'], ['Simple', 'designed to be easy to learn'], ['Secure', 'virus-free, tamper-free systems; authentication based on public-key encryption'], ['Architectural-neutral', 'an architecture-neutral object file, executable on many processors with the Java runtime system'], ['Portable', 'architecture-neutral, no implementation dependent aspects of the specification']]} />`, 7),

        page(html`
          <${H3}>${t('The 12 features, 7 to 12', 'المميزات الـ 12: من 7 لـ 12')}</${H3}>
          <${TB} cols="106px 1fr" rows=${A ? [['لغة Java', 'كلام الكتاب'], ['Robust', 'بتقلل الأخطاء بفحص وقت الـ compile ووقت التشغيل'], ['Multithreaded', 'البرنامج يعمل مهام كتير في نفس الوقت'], ['Interpreted', 'الـ byte code بيتترجم وقت التشغيل ومش بيتخزن'], ['High performance', 'باستخدام Just-In-Time compilers'], ['Distributed', 'معمولة لبيئة الإنترنت الموزعة'], ['Dynamic', 'بتتكيف مع البيئة، وشايلة معلومات وقت التشغيل للتأكد من الوصول للـ objects']] : [['Java is', 'What the book says'], ['Robust', 'eliminates error prone situations by compile time and runtime checking'], ['Multithreaded', 'programs can do many tasks simultaneously'], ['Interpreted', 'byte code is translated on the fly and not stored anywhere'], ['High performance', 'with Just-In-Time compilers'], ['Distributed', 'designed for the distributed environment of the internet'], ['Dynamic', 'adapts to an evolving environment; carries run-time information to verify accesses to objects']]} />
          <${P} small=${true}>${X('<b>Tools:</b> the Java JDK and a text editor: <b>Notepad</b>, or an IDE, <b>Netbeans</b> (open source and free) or <b>Eclipse</b>. Set the <b>Path</b> to the bin folder of the JDK so that <code>javac</code> works from any folder.', '<b>الأدوات:</b> الـ JDK ومحرر زي <b>Notepad</b>، أو IDE زي <b>Netbeans</b> (مجاني) أو <b>Eclipse</b>. واظبط الـ <b>Path</b> على فولدر bin عشان <code>javac</code> يشتغل من أي مكان.')}</${P}>`, 7),

        page(html`
          <${H2}>${t('The first program', 'أول برنامج')}</${H2}>
          <${P} small=${true}>${X('A Java program is a collection of objects that communicate via invoking each other\'s methods.', 'برنامج Java هو مجموعة objects بتكلم بعض عن طريق الـ methods.')}</${P}>
          <${Code} lines=${C.MyFirstJavaProgram} />
          <${H3}>${t('Save, compile, run', 'احفظ واعمل compile وشغّل')}</${H3}>
          <${OL} items=${A ? ['احفظ الملف باسم <code>MyFirstJavaProgram.java</code>', 'افتح الـ command prompt في نفس الفولدر', 'اكتب <code>javac MyFirstJavaProgram.java</code>', 'اكتب <code>java MyFirstJavaProgram</code>'] : ['Save it as <code>MyFirstJavaProgram.java</code>', 'Open a command prompt in its folder', 'Type <code>javac MyFirstJavaProgram.java</code>', 'Type <code>java MyFirstJavaProgram</code>']} />
          <${Hand}>${t('javac with .java, java without it', 'مع javac اكتب الامتداد، ومع java من غيره')}</${Hand}>`, 8),

        page(html`
          <${H2}>${t('Names matter', 'الأسامي بتفرق')}</${H2}>
          <${TB} cols="92px 1fr" rows=${A ? [['الحاجة', 'القاعدة'], ['Case', 'اللغة case sensitive: كلمتين Hello و hello مختلفتين'], ['Class', 'أول حرف كبير وكل كلمة جوه كمان: <code>MyFirstJavaClass</code>'], ['Method', 'أول حرف صغير والكلمات اللي بعده كبيرة: <code>myMethodName( )</code>'], ['File', 'نفس اسم الـ class بالظبط وبعده <code>.java</code>، وإلا مش هيعمل compile (ده إجباري لو الـ class معمول public ‡)'], ['main', 'التنفيذ بيبدأ منها، وهي إجبارية']] : [['Thing', 'Rule'], ['Case', 'Java is case sensitive: Hello and hello are different'], ['Class', 'first letter upper case, and each inner word: <code>MyFirstJavaClass</code>'], ['Method', 'starts lower case, each inner word upper case: <code>myMethodName( )</code>'], ['File', 'exactly the class name plus <code>.java</code>, or it will not compile (enforced for a public class ‡)'], ['main', 'processing starts from it; mandatory in every Java program']]} />
          <${Code} lines=${['public static void main(String args[ ])']} />`, 8),

        page(html`
          <${H2}>${t('Is this name legal?', 'الاسم ده ينفع؟')}</${H2}>
          <${P} small=${true}>${X('<b>Identifiers</b> are names of classes, variables and methods. They begin with a letter, <code>$</code> or <code>_</code>. After that: letters, digits, <code>$</code>, <code>_</code> ‡. A <b>keyword cannot</b> be an identifier. They are case sensitive.', 'الـ <b>identifiers</b> هي أسماء الـ classes والمتغيرات والـ methods. تبدأ بحرف أو <code>$</code> أو <code>_</code>، وبعدها حروف وأرقام والعلامتين دول ‡. والـ <b>keyword مينفعش</b>، والحروف الكبيرة غير الصغيرة.')}</${P}>
          <${Sort} id="s-id" bins=${[['✓', t('legal', 'ينفع')], ['✗', t('illegal', 'مينفعش')]]} items=${[['<code>age</code>', 0], ['<code>123abc</code>', 1], ['<code>$salary</code>', 0], ['<code>-salary</code>', 1], ['<code>__1_value</code>', 0], ['<code>_value</code>', 0], ['<code>class</code>', 1]]} />
          <${Grow} />`, 8),

        page(html`
          <${Box} kind="exam" title=${PQ}>${pq('p-case', /^Java is a case sensitive language/)}</${Box}>
          <${H3}>${t('Four small things', 'أربع حاجات صغيرة')}</${H3}>
          <${UL} items=${A ? ['الـ <b>comments</b> الـ compiler بيتجاهلها: <code>//</code> لسطر، و <code>/* */</code> لأكتر من سطر، زي <bdi dir="ltr">C++</bdi>.', 'الـ <b>access modifiers</b> أربعة:<span class="ltr">default, public, protected, private</span>', 'الـ <b>non-access modifiers</b>:<span class="ltr">final, abstract, strictfp</span>', 'الـ <b>array</b> نفسها object على الـ heap، بتشيل متغيرات كتير من نفس النوع.'] : ['<b>Comments</b> are ignored by the compiler: <code>//</code> for one line, <code>/* */</code> for many, as in C and C++.', '<b>Access modifiers:</b> default, public, protected, private.', '<b>Non-access modifiers:</b> final, abstract, strictfp.', 'An <b>array</b> is itself an object on the heap. It stores multiple variables of the same type.']} />`, 8),

        page(html`
          <${H2}>${t('enum: only these values', 'الـ enum: القيم دي بس')}</${H2}>
          <${P} small=${true}>${X('<b>Enums</b> (Java 5.0): a variable takes one of a few predefined values. This <b>reduces bugs</b>.', 'الـ <b>enum</b> (من Java 5.0) بتحصر المتغير في كام قيمة، وده <b>بيقلل الأخطاء</b>.')}</${P}>
          <${Code} lines=${C.FreshJuiceTest} />
          <${Scr} out=${OUT.FreshJuiceTest} />
          <${P} small=${true}>${X('Alone or inside a class; may have methods, variables, constructors. (In the book, Class with a capital C does not compile, and it prints nothing ‡.)', 'تتكتب لوحدها أو جوه class، ويبقى فيها methods ومتغيرات و constructors. (الكتاب كاتب Class بحرف كبير وده غلط ‡.)')}</${P}>`, 8),

        page(html`
          <${H2}>${t('Variables: a named storage', 'المتغيرات: مكان ليه اسم')}</${H2}>
          <${P} small=${true}>${X('A <b>variable</b> gives a <b>named storage</b> our programs can manipulate. Its type decides the size and layout of the memory, the range of values, and the operations. Declare it before you use it.', 'المتغير هو <b>مكان في الـ memory ليه اسم</b>. ونوعه بيحدد الحجم والقيم المسموحة والعمليات. ولازم تعرّفه قبل ما تستخدمه.')}</${P}>
          <${Code} lines=${['int a, b, c;          // three ints', 'int a = 10, b = 10;   // initialization', 'byte B = 22;', 'double pi = 3.14159;', "char a = 'a';"]} />
          <${P} small=${true}>${X('Each line is a separate example: a name cannot be declared twice in one block ‡.', 'كل سطر مثال لوحده، لأن مينفعش تعرّف نفس الاسم مرتين في نفس الـ block ‡.')}</${P}>
          <${P} small=${true}>${X('The simple types ‡: byte, short, int, long, float, double, char, boolean.', 'الأنواع البسيطة ‡:<span class="ltr">byte, short, int, long, float, double, char, boolean</span>')}</${P}>
          <${Hand}>${t('and there are three kinds of variables. Turn the page.', 'وفيه تلات أنواع متغيرات. اقلب الصفحة.')}</${Hand}>`, 9),

        page(html`
          <${H3}>${t('Local, instance, class (static)', 'الـ local والـ instance والـ static')}</${H3}>
          <${TB} cols="70px 1fr 1fr 1fr" rows=${A ? [['', 'Local', 'Instance', 'Static'], ['مكانه', 'جوه method أو constructor أو block', 'في الـ class بره أي method', 'زي الـ instance ومعاه static'], ['بيتولد', 'لما ندخل الـ block', 'مع <code>new</code>', 'مع بداية البرنامج'], ['بيموت', 'لما نخرج منه', 'مع الـ object', 'مع نهاية البرنامج'], ['التخزين', 'Stack', 'Heap', 'Static memory'], ['Default', '<b>مفيش</b>', '0, false, null', '0, false, null'], ['Access modifier', 'ممنوع', 'ينفع، والأفضل private', 'ينفع، وأغلبه public'], ['بيتشاف', 'جوه الـ block بس', 'في الـ class كله', 'زي الـ instance'], ['النسخ', 'واحدة كل دخول', 'واحدة لكل object', 'واحدة للـ class']]
            : [['', 'Local', 'Instance', 'Static'], ['Declared', 'in methods, constructors, blocks', 'in the class, outside any method', 'the same, with static'], ['Created', 'when the block is entered', 'with <code>new</code>', 'when the program starts'], ['Destroy&shy;ed', 'on exit', 'with the object', 'when it stops'], ['Stored', 'stack', 'heap', 'static memory'], ['Default', '<b>none</b>', '0, false, null', '0, false, null'], ['Access modi&shy;fiers', 'cannot be used', 'yes (better private)', 'yes (most are public)'], ['Visible', 'only in its block', 'in the whole class', 'like instance'], ['Copies', 'one each entry', 'one per object', 'one per class']]} />`, 9),

        page(html`<${Fig} name="oo-vars" head=${t('Three kinds, live', 'التلات أنواع قدامك')} />`, 9),

        page(html`
          <${H3}>${t('Local: born in the method', 'الـ local: بيتولد جوه الـ method')}</${H3}>
          <${Code} lines=${C.pup} />
          <${Scr} out=${OUT.pup} />
          <${Box} kind="watch">${S('Write only <code>int age;</code> and it does not compile: a local variable has <b>no default value</b>.', 'لو كتبت <code>int age;</code> بس مش هيعمل compile، لأن الـ local <b>ملوش قيمة افتراضية</b>:')}<span className="ltr" style=${{ font: '600 13px/1.4 var(--mono)' }}>variable age might not have been initialized</span></${Box}>`, 9),

        page(html`
          <${H3}>${t('Instance: one copy in each object', 'الـ instance: نسخة في كل object')}</${H3}>
          <${Code} lines=${C.ransika} />
          <${Scr} out=${OUT.ransika} />
          <${P} small=${true}>${X('Inside the class: just the name. From static or outside: <code>ObjectReference.VariableName</code>.', 'جوه الـ class: اسمه بس. ومن static أو بره: object ونقطة.')}</${P}>`, 9),

        page(html`
          <${H3}>${t('Static and constants', 'الـ static والثوابت')}</${H3}>
          <${P} small=${true}>${X('<b>One copy per class</b>, called with <code>ClassName.VariableName</code>. A <b>constant</b> is static and <b>final</b>: it never changes, and its name is written in <b>upper case</b>.', 'نسخة <b>واحدة للـ class كله</b>، وبنناديها باسم الـ class والنقطة. و<b>الثابت</b> بيبقى static و <b>final</b>: مش بيتغير، واسمه <b>بحروف كبيرة</b>.')}</${P}>
          <${Code} lines=${C.constant} />
          <${Scr} out=${OUT.constant} />
          <${P} small=${true}>${X('From outside: <code>Employee.DEPARTMENT</code>. The value is given in the declaration, the constructor, or a static block. (The book prints 1000 ‡.)', 'من بره: <code>Employee.DEPARTMENT</code>. والقيمة تتحط مع التعريف أو في الـ constructor أو static block. (الكتاب طابع 1000 ‡.)')}</${P}>
          <${P} small=${true}>${X('<b>Slip, p51 ‡:</b> instance variables are made with <code>new</code>, not "when the class is loaded".', '<b>زلة في فصل 3 (ص 51) ‡:</b> الـ instance مش بيتعمل مع تحميل الـ class، ده بيتعمل مع <code>new</code>.')}</${P}>`, 9),

        page(html`
          <${H2}>${t('Operators, in one table', 'الـ operators في جدول واحد')}</${H2}>
          <${TB} cols="88px 1fr" rows=${A ? [['المجموعة', 'أمثلة'], ['Arithmetic', '<span class="ltr">+ - * / % ++ --</span>مع 10 و 20:<span class="ltr">A - B = -10, B / A = 2</span>'], ['Relational', '<span class="ltr">== != &gt; &lt; &gt;= &lt;=</span>'], ['Bitwise', '<span class="ltr">&amp; | ^ ~ &lt;&lt; &gt;&gt; &gt;&gt;&gt;</span>'], ['Logical', '<span class="ltr">&amp;&amp; || !</span>مع true و false:<span class="ltr">A &amp;&amp; B false, A || B true</span>'], ['Assignment', '<span class="ltr">= += -= *= /= %= &lt;&lt;= &gt;&gt;= &amp;= ^= |=</span>مع 15 و 10:<span class="ltr">C /= A is 1, C %= A is 5</span>'], ['Misc', 'الـ <code>?:</code> والـ <code>instanceof</code>']]
            : [['Group', 'Operators'], ['Arithmetic', '<span class="ltr">+ - * / % ++ --</span> A = 10, B = 20: A - B = -10, B / A = 2, B % A = 0'], ['Relational', '<span class="ltr">== != &gt; &lt; &gt;= &lt;=</span> A == B is false, A &lt; B is true'], ['Bitwise', '<span class="ltr">&amp; | ^ ~ &lt;&lt; &gt;&gt; &gt;&gt;&gt;</span>'], ['Logical', '<span class="ltr">&amp;&amp; || !</span> A true, B false: A &amp;&amp; B false, A || B true, !(A &amp;&amp; B) true'], ['Assignment', '<span class="ltr">= += -= *= /= %= &lt;&lt;= &gt;&gt;= &amp;= ^= |=</span> C += A is C = C + A. C = 15, A = 10: C /= A gives 1, C %= A gives 5'], ['Misc', '<code>?:</code> and <code>instanceof</code>']]} />
          <${Hand}>${t('as in C++. No past exam we have asks them.', 'زي السي بلس بلس، ومفيش امتحان عندنا سأل فيهم')}</${Hand}>`, 10),

        page(html`
          <${H3}>${t('Six prints. Write them down first.', 'ست سطور طباعة. اكتب الناتج الأول.')}</${H3}>
          <${Code} lines=${C.incr} />
          <${Reveal} id="r-inc"><${Scr} out=${OUT.incr} /></${Reveal}>
          <${P} small=${true}>${X('<code>a++</code> gives the <b>old</b> value, then adds. <code>++a</code> <b>adds first</b>.', 'السطر <code>a++</code> بيدي القيمة <b>القديمة</b> وبعدها يزود. و <code>++a</code> <b>بيزود الأول</b>.')}</${P}>
          <${Hand}>${t('after the name: give, then add. Before it: add, then give.', 'بعد الاسم: ادّي وبعدين زوّد. قبله: زوّد وبعدين ادّي.')}</${Hand}>`, 10),

        page(html`<${Fig} name="oo-incr" head=${t('Watch the value given and the value kept', 'شوف القيمة اللي اتطبعت والقيمة اللي اتخزنت')} />`, 10),

        page(html`
          <${H3}>${t('instanceof, ?: and who goes first', 'الـ instanceof والـ ?: ومين الأول')}</${H3}>
          <${P} small=${true}>${X('<b>instanceof</b> works on object reference variables only. True if the object passes the <b>IS-A</b> check.', 'الـ <b>instanceof</b> للـ objects بس، وبيطلع true لو الـ object نجح في اختبار <b>IS-A</b>.')}</${P}>
          <${Code} lines=${C.Car} />
          <${Hand}>${t('prints true (the book writes True ‡)', 'بيطبع true (الكتاب كاتب True ‡)')}</${Hand}>
          <${P} small=${true}>${X('<b>Conditional:</b> with a = 10, <code>b = (a == 1) ? 20 : 30;</code> gives 30, and <code>(a == 10)</code> gives 20.', '<b>الـ conditional:</b> لو a بـ 10، السطر <code>b = (a == 1) ? 20 : 30;</code> بيدي 30، ومع <code>(a == 10)</code> بيدي 20.')}</${P}>
          <${P} small=${true}>${X('<b>Precedence:</b> <code>7 + 3 * 2</code> is <b>13</b>, not 20. High to low: postfix, unary, * / %, + -, shift, relational, equality, &amp;, ^, |, &amp;&amp;, ||, ?:, assignment, comma. Left to right, except <b>unary, conditional and assignment</b>.', '<b>الأولوية:</b> ناتج <code>7 + 3 * 2</code> هو <b>13</b> مش 20. من الأعلى:<span class="ltr">postfix, unary, * / %, + -, shift, relational, equality, &amp;, ^, |, &amp;&amp;, ||, ?:, assignment, comma</span>من الشمال لليمين، ما عدا الـ <b>unary والـ conditional والـ assignment</b>.')}</${P}>`, 10),

        page(html`
          <${H2}>${t('Loops: four forms', 'الـ loops: أربع أشكال')}</${H2}>
          <${TB} cols="84px 1fr 1fr" rows=${A ? [['النوع', 'الشكل', 'ملحوظة'], ['while', '<code>while (cond) { }</code>', 'ممكن ما تشتغلش خالص'], ['do...while', '<code>do { } while (cond);</code>', 'مرة على الأقل'], ['for', '<code>for (init; cond; update)</code>', 'لما نعرف العدد'], ['enhanced for', '<code>for (int x : numbers)</code>', 'للـ arrays، من Java 5']] : [['Loop', 'Form', 'Note'], ['while', '<code>while (cond) { }</code>', 'might not ever run'], ['do...while', '<code>do { } while (cond);</code>', 'at least one time'], ['for', '<code>for (init; cond; update)</code>', 'when you know how many times'], ['enhanced for', '<code>for (int x : numbers)</code>', 'mainly for arrays, as of Java 5']]} />
          <${P} small=${true}>${X('<b>for order:</b> initialization (once), Boolean expression, body, update, expression again. <code>for (int x = 10; x &lt; 20; x = x+1)</code> prints 10 to 19.', '<b>ترتيب الـ for:</b> البداية مرة واحدة، وبعدها شرط ثم جسم ثم تحديث ثم شرط تاني. والسطر <code>for (int x = 10; x &lt; 20; x = x+1)</code> بيطبع من 10 لـ 19.')}</${P}>
          <${P} small=${true}>${X('<b>Enhanced for:</b> <code>(declaration : expression)</code>. The variable type is compatible with the array elements. The expression is the array, or a method call that returns an array.', '<b>الـ enhanced for:</b> شكله <code>(declaration : expression)</code>. نوع المتغير مناسب لعناصر الـ array، والـ expression هو الـ array أو method بترجّع array.')}</${P}>`, 11),

        page(html`<${Fig} name="oo-loops" head=${t('Trace all four', 'اتتبع الأربعة')} />`, 11),

        page(html`
          <${H2}>${t('break or continue?', 'الـ break ولا الـ continue؟')}</${H2}>
          <${Code} lines=${C.jump} />
          <${TB} mono=${true} cols="92px 1fr" rows=${[['line 4', 'prints'], ['break', '10 20'], ['continue', '10 20 40 50']]} />
          <${P} small=${true}>${X('<b>break</b> stops the entire (innermost) loop. <b>continue</b> jumps to the next iteration: in a for loop to the <b>update</b> statement, in while and do/while to the <b>Boolean expression</b>.', 'الـ <b>break</b> بيوقف الـ loop كلها (الداخلية). والـ <b>continue</b> بينط للفة الجاية: في الـ for لـ <b>التحديث</b>، وفي الـ while والـ do/while لـ <b>الشرط</b>.')}</${P}>
          <${H3}>${t('if, else if, else', 'الـ if والـ else')}</${H3}>
          <${UL} items=${A ? ['ممكن صفر أو <b>else واحدة</b>، وتيجي بعد أي else if.', 'ممكن من صفر لأي عدد <b>else if</b>، وقبل الـ else.', 'أول واحد يتحقق، <b>الباقي مش بيتسأل</b>.', 'الـ nested if دايمًا مسموحة.'] : ['Zero or <b>one else</b>, after any else if.', 'Zero to many <b>else if</b>, before the else.', 'Once one succeeds, <b>none of the rest is tested</b>.', 'Nested if is always legal.']} />`, 11),

        page(html`
          <${H2}>${t('switch rules', 'قواعد الـ switch')}</${H2}>
          <${UL} items=${A ? ['المتغير يبقى byte أو short أو int أو char (ودلوقتي String و enum كمان ‡).', 'كل قيمة case من <b>نفس النوع</b>، وتبقى constant أو literal.', 'الأوامر بتشتغل لحد أول <b>break</b>.', 'من غير break بيحصل <b>fall through</b> للـ cases اللي بعدها.', 'الـ <b>default</b> اختيارية وبتيجي في الآخر.'] : ['The variable can only be a byte, short, int, or char (Java today also accepts String and enum ‡).', 'Each case value has the <b>same type</b>, and is a constant or a literal.', 'Statements run until a <b>break</b>.', 'With no break the control <b>falls through</b> to the next cases.', 'The <b>default</b> is optional and comes at the end.']} />
          <${Box} kind="brain">${S("In the book's program, <code>case 'D'</code> prints You passed and has <b>no break</b>. Next is <code>case 'F'</code>: Better try again. What does D print?", "في برنامج الكتاب <code>case 'D'</code> بيطبع You passed <b>ومفيهوش break</b>، وبعده <code>case 'F'</code> بيطبع Better try again. حرف D هيطبع إيه؟")}
            <${Reveal} id="r-sw"><${Scr} out=${['You passed', 'Better try again', 'Your grade is D']} /></${Reveal}></${Box}>`, 11),

        page(html`<${Fig} name="oo-switch" head=${t('Choose a grade and fall', 'اختار grade وشوف هيقع فين')} />`, 11),

        page(html`
          <${H2}>${t('String: it never changes', 'الـ String مش بيتغير')}</${H2}>
          <${P} small=${true}>${X('A <b>String</b> is a sequence of characters, and it is an <b>object</b>. Once created it cannot be changed: <b>immutable</b>. For changeable strings use <b>StringBuffer</b>. Both classes are <b>final</b>: no subclasses.', 'الـ <b>String</b> حروف ورا بعض، وهو <b>object</b>. بعد ما يتعمل مش بيتغير، يعني <b>immutable</b>. ولو عايز تعدّل استخدم <b>StringBuffer</b>. والاتنين <b>final</b>، يعني محدش يورث منهم.')}</${P}>
          <div className="hf-oop1-idx hf-in">${[...'Hello'].map((x, i) => html`<span key=${i}>${x}<small>${i}</small></span>`)}</div>
          <${Hand}>${t('the first index is 0, so length( ) 5 ends at index 4', 'أول index هو 0، فآخر حرف رقمه 4')}</${Hand}>
          <${UL} items=${A ? ['السطر <code>String str = "abc";</code> زي ما تبنيه من char array بـ <code>new String(data)</code>.', 'السطر <code>new String( )</code> بيعمل String فاضي، و <code>new String(str)</code> بينسخ.', 'علامة <code>+</code> بتلزق، وبتحوّل الطرف التاني لـ String.', 'قارن النص بـ <code>equals( )</code>.', 'الـ <code>compareTo</code>: سالب لو قبله، موجب لو بعده، وصفر لو زي بعض.'] : ['<code>String str = "abc";</code> equals building it from a char array with <code>new String(data)</code>.', '<code>new String( )</code> is empty; <code>new String(str)</code> copies.', '<code>+</code> joins, and converts the other operand to a String.', 'Compare text with <code>equals( )</code>.', '<code>compareTo</code>: negative if it comes before the argument, positive after, zero if equal.']} />`, 12),

        page(html`
          <${H3}>${t('String methods', 'الـ methods بتاعة String')}</${H3}>
          <${TB} mono=${true} cols="1.75fr 1fr" rows=${[['call', 'gives'], ['"Hello".length( )', '5'], ['"Hello".charAt(0)', 'H'], ['"Java".equals("java")', 'false'], ['"Java" .equalsIgnoreCase("java")', 'true'], ['"abc".compareTo("abd")', '-1'], ['"Hello".indexOf(\'l\')', '2 (first), or -1'], ['"unhappy".substring(2)', 'happy'], ['"smiles".substring(1, 5)', 'mile'], ['"Hello".concat(" World")', 'Hello World'], ['"Hello".replace(\'l\', \'p\')', 'Heppo'], ['"Hello".toUpperCase( )', 'HELLO']]} />
          <${Hand}>${t('substring(a, b) stops at b - 1. toLowerCase( ) is the opposite of toUpperCase( ).', 'الـ substring بتقف قبل الرقم التاني بواحد. وفيه toLowerCase للحروف الصغيرة.')}</${Hand}>`, 12),

        page(html`
          <${H2}>${t('StringBuffer: the same object changes', 'الـ StringBuffer: نفس الـ object بيتغير')}</${H2}>
          <${Code} lines=${C.buf} />
          <${P} small=${true}>${X('What is in <code>b</code> after each of the last four lines?', 'جوه <code>b</code> إيه بعد كل سطر من آخر أربعة؟')}</${P}>
          <${Reveal} id="r-buf"><${Scr} note="b" out=${['Hello Java', 'Hello! Java', 'Hello Java', 'Hi Java']} /></${Reveal}>
          <${P} small=${true}>${X('<b>append</b> always adds at the end, <b>insert</b> at a specified point; both are overloaded for data of any type. <code>delete(start, end)</code> goes up to end - 1. Also <code>replace(start, end, str)</code> and <code>substring(start)</code>.', 'الـ <b>append</b> بتزود في الآخر، والـ <b>insert</b> في مكان تحدده، والاتنين overloaded لأي نوع بيانات. والـ <code>delete(start, end)</code> بتقف قبل end بواحد. وفيه كمان <code>replace(start, end, str)</code> و <code>substring(start)</code>.')}</${P}>
          <${P} small=${true}>${X('Constructors: <code>StringBuffer( )</code>, <code>StringBuffer(int size)</code>, <code>StringBuffer(String str)</code>.', 'الـ constructors تلاتة: فاضي، أو بـ size، أو بـ String.')}</${P}>`, 12),

        page(html`
          <${Bullets} items=${A ? ['الـ structured: العملية الأول، top-down، functions سايبة.', 'الـ OOP: البيانات الأول، أأمن وأكتر مرونة وإعادة استخدام.', 'الـ class فيه attributes <b>و</b> methods. كلمة only تغلّط الجملة.', 'الـ object هو instance من الـ class، وليه نسخته من البيانات.', 'اعمله كده:<span class="ltr"><b>Bird b = new Bird( );</b></span>', 'بعد new على طول: الـ String بـ null، والـ float بـ <bdi dir="ltr">0.0</bdi>.', 'الـ javac بيطلع byte code، والـ JVM بيشغله في أي مكان.', 'الـ local ملوش default. الـ instance لكل object. الـ static للـ class كله.', 'الـ break بتوقف الـ loop، والـ continue بتفوّت لفة.'] : ['Structured: process first, top-down, functions on their own.', 'OOP: data first; more secure, flexible and reusable.', 'A class holds attributes <b>and</b> methods. The word "only" makes it False.', 'An object is an instance of a class, with its own copy of the data.', 'Create it: <b>Bird b = new Bird( );</b>', 'Right after new: String is null, float is 0.0.', 'javac makes byte code; the JVM runs it anywhere.', 'Local: no default. Instance: one per object. Static: one per class.', 'break stops the loop; continue skips one round.']} />`, 0),

        page(end(t('You can make objects', 'بقيت تعرف تعمل objects'), t('Next chapter: the characteristics of OOP, the most examined definitions of the course.', 'الفصل الجاي: خصائص الـ OOP، وهي أكتر تعريفات بتيجي في الامتحان.')), 0)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
