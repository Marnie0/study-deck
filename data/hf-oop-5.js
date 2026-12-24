// Head First chapter for Object Oriented Programming Lecture 5 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Access modifiers: the four levels, public, private, getters and setters, protected (and through which object), default, package and import, the Y / N table, what a class and a constructor
// can be, how to answer "find, justify and correct errors", and the solved exam codes. Every fact comes from the lecture's notes; every program was compiled and run.
(function () {
  const H = window.HF; H.chapters.oop = H.chapters.oop || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';
  const TT = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  if (!document.getElementById('hf-css-oop5')) {
    const s = document.createElement('style'); s.id = 'hf-css-oop5';
    s.textContent = `
.hfb .hf-oop5-c .hf-code{ font-size:13px; line-height:1.36; padding:5px 7px; } .hfb .hf-oop5-c .hf-code > div{ min-height:1.36em; }
.hfb .hf-oop5-c small{ display:block; font:700 12.5px/1.3 var(--body); color:var(--graphite); margin-bottom:2px; } .hf-ar .hf-oop5-c small{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-oop5-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-oop5-tb > span{ padding:4px 6px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; overflow-wrap:anywhere; }
.hfb .hf-oop5-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-oop5-tb > span.k{ font-weight:700; background:var(--hf-grey); }
.hf-ar .hf-oop5-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-oop5-tb.yn > span{ padding:4px 3px; } .hfb .hf-oop5-tb.yn > span.h{ font-size:12px; }
.hfb .hf-oop5-tb.yn > span:not(.h):not(.k){ text-align:center; font:800 15px/1.3 var(--mono); }
.hfb .hf-oop5-tb code, .hfb .hf-oop5-ol code{ font-family:var(--mono); font-size:12.5px; background:var(--hf-grey); padding:0 2px; border-radius:3px; }
.hfb .hf-oop5-code, .hfb .hf-oop5-tb, .hfb .hf-oop5-ol, .hfb .hf-mcq code, .hfb .hf-mcq pre{ font-variant-ligatures:none; }
.hfb .hf-oop5-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-oop5-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; }
.hfb .hf-oop5-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); }
.hfb .hf-oop5-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-oop5-two p{ line-height:1.52; } .hfb .hf-oop5-two code{ font-family:var(--mono); font-size:12.5px; }
.hfb .hf-oop5-ol{ display:grid; gap:6px; margin:0; padding:0; list-style:none; }
.hfb .hf-oop5-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-oop5-ol li > i{ position:absolute; left:0; top:0; width:20px; height:20px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/20px var(--body); text-align:center; font-style:normal; }
.hf-ar .hf-oop5-ol li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-oop5-ol li > i{ left:auto; right:0; top:1px; }
.hfb .hf-oop5-scr{ border:1.5px solid var(--hf-line); border-radius:6px; padding:5px 9px 6px; direction:ltr; text-align:left; background:var(--paper); }
.hfb .hf-oop5-scr small{ display:block; font:700 12px/1.3 var(--body); color:var(--graphite); } .hfb .hf-oop5-scr div{ font:600 13.5px/1.38 var(--mono); white-space:pre-wrap; color:var(--ink); overflow-wrap:anywhere; }
.hfb .hf-oop5-scr.err{ border-color:var(--hf-red); } .hfb .hf-oop5-scr.err small{ color:var(--hf-red); }
.hfb .hf-oop5-tf{ display:grid; gap:9px; direction:ltr; text-align:left; }
.hfb .hf-oop5-tf .r{ display:grid; grid-template-columns:minmax(0,1fr) auto; gap:4px 8px; align-items:center; border-bottom:1px dotted var(--faint); padding-bottom:7px; }
.hfb .hf-oop5-tf .r p{ margin:0; font:600 14px/1.32 var(--body); color:var(--ink); } .hfb .hf-oop5-tf .r small{ display:block; font:600 12px/1.3 var(--body); color:var(--graphite); }
.hfb .hf-oop5-tf .b{ display:flex; gap:5px; } .hfb .hf-oop5-tf button{ width:38px; height:34px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); font:800 14px/1 var(--body); cursor:pointer; }
.hfb .hf-oop5-tf button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-oop5-tf button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-oop5-why{ margin:9px 0 0; min-height:76px; font-size:13.5px; line-height:1.38; color:var(--ink); background:var(--hf-grey); border-radius:6px; padding:7px 9px; } .hf-ar .hf-oop5-why{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-oop5-qk{ display:grid; gap:9px; direction:ltr; text-align:left; } .hfb .hf-oop5-qk p{ margin:0 0 4px; font:600 14px/1.3 var(--body); color:var(--ink); } .hfb .hf-oop5-qk small{ display:block; font:600 12px/1.3 var(--body); color:var(--graphite); }
.hfb .hf-oop5-qk > div > div{ display:grid; grid-template-columns:1fr 1fr; gap:4px; } .hfb .hf-oop5-qk button{ min-height:31px; min-width:0; padding:4px 7px; text-align:left; font:500 13px/1.22 var(--body); border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; overflow-wrap:anywhere; }
.hfb .hf-oop5-qk button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); } .hfb .hf-oop5-qk button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 10%, var(--paper)); }
.hfb .hf-oop5-q{ margin:0; direction:ltr; text-align:left; font:600 14px/1.36 var(--body); color:var(--ink); }
.hfb .hf-oop5-uml{ display:grid; justify-items:center; direction:ltr; } .hfb .hf-oop5-uml > div{ width:236px; border:1.8px solid var(--hf-line); background:var(--paper); }
.hfb .hf-oop5-uml p{ margin:0; padding:3px 8px; font:600 13px/1.36 var(--mono); color:var(--ink); text-align:left; white-space:pre; } .hfb .hf-oop5-uml p.n{ text-align:center; font:800 14px/1.4 var(--body); background:color-mix(in srgb, var(--hf-k) 14%, var(--paper)); } .hfb .hf-oop5-uml p + p{ border-top:1.4px solid var(--hf-line); }
.hfb .hf-oop5-uml svg{ display:block; width:24px; height:34px; color:var(--hf-line); }
.hfb .hf-oop5-spot{ display:grid; gap:0; direction:ltr; background:var(--hf-grey); border-left:3px solid var(--hf-k); padding:3px 0; } .hfb .hf-oop5-spot button{ display:block; width:100%; text-align:left; border:0; border-left:4px solid transparent; background:none; color:var(--ink); font:500 13px/1.2 var(--mono); font-variant-ligatures:none; white-space:pre; padding:1px 5px; min-height:18px; cursor:pointer; overflow:hidden; }
.hfb .hf-oop5-spot button.sel{ border-left-color:var(--hf-hand); background:color-mix(in srgb, var(--hf-hand) 16%, var(--paper)); } .hfb .hf-oop5-spot button.ok{ border-left-color:var(--ok); background:color-mix(in srgb, var(--ok) 18%, var(--paper)); font-weight:700; } .hfb .hf-oop5-spot button.no{ border-left-color:var(--faint); text-decoration:line-through; } .hfb .hf-oop5-spot button.miss{ border-left-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 14%, var(--paper)); font-weight:700; }
`;
    document.head.appendChild(s);
  }

  // what the program prints (run with java) or what javac answers (err)
  const Scr = ({ out, note, err }) => html`<div className=${'hf-oop5-scr hf-in' + (err ? ' err' : '')}><small>${note}</small>${out.map((x, i) => html`<div key=${i}>${x}</div>`)}</div>`;
  // several of the doctors' True / False questions together: tap T or F, one place for the reason
  function TrueFalse({ id, qs }) {
    const ar = useAr(), [pick, setPick] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null), L = last == null ? null : qs[last], p = pick[last];
    return html`<div><div className="hf-oop5-tf hf-in">${qs.map(([q], j) => html`<div key=${j} className="r"><p><small>${q.src}</small>${TT(q.q)}</p><span className="b">${['T', 'F'].map((x, k) => html`<button key=${x} aria-label=${k ? 'False' : 'True'} aria-pressed=${String(pick[j] === k)} className=${pick[j] == null ? '' : k === q.a ? 'ok' : k === pick[j] ? 'no' : ''} onClick=${() => { if (pick[j] == null) setPick(Object.assign({}, pick, { [j]: k })); setLast(j); }}>${x}</button>`)}</span></div>`)}</div>
      <p className="hf-oop5-why" dir=${ar ? 'rtl' : 'ltr'}>${!L ? (ar ? 'اختار T أو F، والسبب هيظهر هنا.' : 'Tap T or F. The reason appears here.') : TT(ar && L[1] && L[1][p] ? L[1][p] : L[0].o[p][1])}</p></div>`;
  }
  // two or three short questions of the doctors on one page: options in two columns, one place for the reason
  function Quick({ id, qs }) {
    const ar = useAr(), [pick, setPick] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null), L = last == null ? null : qs[last], p = pick[last];
    return html`<div><div className="hf-oop5-qk hf-in">${qs.map(([q], j) => html`<div key=${j}><p><small>${q.src}</small>${TT(q.q)}</p><div>${q.o.map((o, k) => html`<button key=${k} aria-pressed=${String(pick[j] === k)} className=${pick[j] == null ? '' : k === q.a ? 'ok' : k === pick[j] ? 'no' : ''} onClick=${() => { if (pick[j] == null) setPick(Object.assign({}, pick, { [j]: k })); setLast(j); }}>${q.o.length > 2 ? 'ABCD'[k] + '. ' : ''}${TT(o[0])}</button>`)}</div></div>`)}</div>
      <p className="hf-oop5-why" dir=${ar ? 'rtl' : 'ltr'}>${!L ? (ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Tap an answer. The reason appears here.') : TT(ar && L[1] && L[1][p] ? L[1][p] : L[0].o[p][1])}</p></div>`;
  }
  // tap the wrong lines of an exam code, then check
  function Spot({ id, lines, bad }) {
    const ar = useAr(), [sel, setSel] = H.K.useSlot(id, []), [chk, setChk] = H.K.useSlot(id + ':c', false), hit = bad.filter(j => sel.includes(j)).length;
    return html`<div className="hf-in"><div className="hf-oop5-spot">${lines.map((l, j) => html`<button key=${j} aria-pressed=${String(sel.includes(j))} className=${chk ? (bad.includes(j) ? (sel.includes(j) ? 'ok' : 'miss') : sel.includes(j) ? 'no' : '') : sel.includes(j) ? 'sel' : ''} onClick=${() => { if (chk) { setChk(false); } setSel(sel.includes(j) ? sel.filter(x => x !== j) : sel.concat(j)); }}>${l || ' '}</button>`)}</div>
      <div className="hf-row" style=${{ marginTop: '7px' }}><button className="hf-btn solid" disabled=${!sel.length} onClick=${() => setChk(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { setSel(bad.slice()); setChk(true); }}>${ar ? 'ورّيني' : 'Show me'}</button>${chk && html`<span className="hf-score">${hit} / ${bad.length}</span>`}</div></div>`;
  }
  // class diagram: each class = [name, [attributes], [methods]]; the triangle is at the child, as the lecture draws it
  const Uml = ({ cls, inh }) => html`<div className="hf-oop5-uml hf-in">${cls.map(([n, a, m], i) => html`<${React.Fragment} key=${i}>${i > 0 && (inh ? html`<svg viewBox="0 0 24 34" aria-hidden="true"><path d="M12 0V16" stroke="currentColor" strokeWidth="1.8" /><path d="M12 16L3 33H21Z" fill="var(--paper)" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg>` : html`<i style=${{ height: '12px' }}></i>`)}<div><p className="n">${n}</p><p>${a.join('\n') || ' '}</p><p>${m.join('\n')}</p></div></${React.Fragment}>`)}</div>`;

  // the programs of this book (each one compiled with javac and run; the outputs and messages on the pages are the real ones)
  const C = {
    pubA: ['package p1;', 'public class A', '{', '  public void display()', '  {', '    System.out.println("I\'m a public"', '      + " method in a public class");', '  }', '}'],
    pubB: ['package p2;', 'import p1.*;', 'class B', '{', '  public static void main(', '      String args[])', '  {', '    A obj = new A();', '    obj.display();', '  }', '}'],
    prv: ['package p1;', 'class A', '{', '  private void display()', '  {', '    System.out.println(', '      "private method");', '  }', '}', 'class B', '{', '  public static void main(', '      String args[])', '  {', '    A obj = new A();', '    obj.display();', '  }', '}'],
    log: ['public class Logger', '{', '  private String format;', '  public String getFormat( )', '  { return this.format; }', '  public void setFormat(String format)', '  { this.format = format; }', '}'],
    acc: ['class Account', '{ private double balance = 50;', '  public void add(double x)', '  { balance = balance + x; }', '  public double getBalance( )', '  { return balance; }', '}', 'class T', '{ public static void main(String a[])', '  { Account a1 = new Account( );', '    a1.add(30);', '    a1.add(-10);', '    System.out.println(', '      a1.getBalance( ));', '  }', '}'],
    proA: ['package p1;', 'public class A', '{ protected void display()', '  { System.out.println(', '      "A protected method"); }', '}'],
    proB: ['package p2;', 'import p1.*; // all classes in p1', '// class B is a subclass of A', 'class B extends A', '{ public static void main(', '      String args[])', '  { B obj = new B();', '    obj.display();', '  }', '}'],
    xA: ['package p1;', 'public class A', '{ protected int x = 5; }'],
    xB: ['package p2;', 'import p1.*;', 'class B extends A', '{ public static void main(', '      String args[])', '  { B b = new B( );', '    b.x = 7;      // line 1', '    A a = new A( );', '    a.x = 9;      // line 2', '  }', '}'],
    defA: ['package p1;', '// class Test has default access', 'class Test', '{ void display()', '  { System.out.println(', '      "Hello World!"); }', '}'],
    defB: ['package p2;', 'import p1.*;', 'class TestNew', '{ public static void main(', '      String args[])', '  { // class Test is from package p1', '    Test obj = new Test();', '    obj.display();', '  }', '}'],
    pack: ['package mypack;', 'public class Simple', '{ public static void main(', '      String args[])', '  { System.out.println(', '      "Welcome to package"); }', '}'],
    human: ['package Pack;', 'class Human', '{ String name;', '  private double age;', '  private Human( )', '  { name = "Tom"; age = 20; }', '}', 'package Pack;          // second file', 'public class Student extends Human', '{ public String Level;', '  void Student( )', '  { name = "Emily"; Level="one"; }', '  public static void main(String a[])', '  { Student s1 = new Student( );', '    System.out.println("Name = "', '      + s1.name);', '    System.out.println("Level = "', '      + s1.Level);', '    System.out.println("age = "', '      + s1.age); } }'],
    pr1: ['package pack;', 'class Test', '{ protected int x;', '  private int y;', '  int addition(int I, int j)', '  { return i + j; }', '}', 'package pack;          // second file', 'class Test1 extends Test', '{ public static void main(String a[])', '  { x=100;', '    y=30;', '    int z = addition(x , y);', '  }', '}'],
    pr1fix: ['Test1 t1 = new Test1();', 't1.x=100;', 't1.y=30;', 'int z = t1.addition(t1.x , t1.y);'],
    pr2: ['package pack;', 'public class Test', '{ protected int x;', '  public int y;', '  int addition(int i, int j)', '  { return i + j; }', '}', 'package pack1;         // second file', 'import pack.*;', 'class Test1 extends Test', '{ int z;', '  public static void main(String a[])', '  { Test t = new Test( );', '    Test1 t1 = new Test1( );', '    t1.z = t.addition(t.x , t.y);', '  }', '}'],
    pr4: ['private class Employee', '{ String name;', '  protected int department;', '  public double age;', '  Employee( )', '  { name = "Sam"; }', '  protected void my_fun()', '  { System.out.println(name); }', '}', 'class Manager extends Employee', '{ public int salary;', '  int test;', '  Employee( )', '  { }', '  public static void main(String a[])', '  { Manager m1 = new Manager ( );', '    System.out.println(name);', '  }', '}'],
    f25: ['package Pack1;', 'public class Human', '{ String name;', '  public double age;', '  void Human( )', '  { name = "Tom"; age = 20; }', '}', 'package Pack2;         // second file', 'import pack1.*;', 'static class Student extends Human', '{ public String Level;', '  Student( )', '  { name = "Emily"; Level="one"; }', '  public static void main(String a[])', '  { Student s1 = new Student( );', '    System.out.println("Level = "', '      + s1.Level);', '    System.out.println("Level = "', '      + s1.age); } }'],
    f23: ['package Pack;', 'public class Person', '{ String name;', '  public double age;', '  Person( )', '  { name = "Rose"; age = 25; }', '}', 'package Pack1;         // second file', 'import Pack.*;', 'protected class Customer', '    extends Person', '{ public double salary;', '  void Customer( )', '  { Salary = 1000; name = "Sam"; }', '  public static void main(String a[])', '  { Customer c1=new Customer( );', '    System.out.println("salary = "', '      + c1.salary);', '    System.out.println("Name = "', '      + c1.name); } }']
  };

  H.chapters.oop[5] = {
    title: 'Access Modifiers: who may open this door?', kicker: 'Chapter 5', run: 'access modifiers',
    ar: { title: 'الـ access modifiers: مين يفتح الباب ده؟', kicker: 'الفصل 5', run: 'الـ access modifiers' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 5), arQ = ((window.AR && window.AR.oop && window.AR.oop.lectures && window.AR.oop.lectures[5]) || {}).quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without); text = a shorter wording when the code is already on the page before
      const find = (re, src) => lec.quiz.findIndex(x => re.test(strip(x.q) + ' @' + (x.src || '')) && !!x.src === src);
      const ask = (id, re, src, text) => { const i = find(re, src), q = lec.quiz[i]; return html`<${MCQ} id=${id} q=${text ? Object.assign({}, q, { q: text }) : q} why=${arQ[i]} />`; };
      const mq = (id, re, text) => ask(id, re, true, text), pq = (id, re) => ask(id, re, false), PQ = t('Practice questions', 'أسئلة تدريب');
      const tf = (id, res) => html`<${TrueFalse} id=${id} qs=${res.map(re => { const i = find(re, true); return [lec.quiz[i], arQ[i]]; })} />`;
      const qk = (id, res) => html`<${Quick} id=${id} qs=${res.map(re => { const i = find(re, true); return [lec.quiz[i], arQ[i]]; })} />`;
      // part menu: names of the notes sections
      const SEC = A ? ["يعني إيه access modifier: أربع مستويات", "الـ public", "الـ private", "نوصل للـ private إزاي: getters و setters", "الـ protected", "الـ default أو friendly", "الـ package والـ import", "جدول التلخيص اللي لازم يتحفظ", "الـ class ينفع يبقى إيه؟ والـ constructor؟", "إزاي تحل سؤال find, justify and correct errors", "محلولة من الدكاترة: Human و Student", "تدريب 1: نفس الـ package ومفيش object في main", "تدريب 2: package تانية", "تدريب 4: private class و constructor الأب جوه الابن"]
        : ["What an access modifier is: the four levels", "public", "private", "Reaching private data: getter and setter methods", "protected", "default (friendly)", "package and import", "Summarizing access modifiers: the table to memorise", "What can a class be? What can a constructor be?", "How to answer: find, justify and correct errors", "Solved by the doctors: Human and Student (Revision sheet, Essay 9)", "Practice code 1: same package, no object in main", "Practice code 2: another package", "Practice code 4: private class and a parent constructor in the child"];
      let secWas = -1;
      const page = (el, sec) => { const go = typeof sec === 'number' && sec !== secWas && (sec > 0 || secWas < 0); if (go) secWas = sec; return { el, sec: typeof sec === 'number' ? (go ? SEC[sec] : undefined) : sec }; };
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const Q = s => html`<p className="hf-oop5-q">${T(s)}</p>`;
      const OL = ({ items, from = 1 }) => html`<ol className="hf-oop5-ol hf-in">${items.map((x, i) => html`<li key=${i}><i>${i + from}</i>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows, yn }) => html`<div className=${'hf-oop5-tb hf-in' + (yn ? ' yn' : '')} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Code = ({ lines, f }) => html`<div className="hf-oop5-c">${f && html`<small>${f}</small>`}<${K.Code} lines=${lines} /></div>`;
      const Two = ({ a, b }) => html`<div className="hf-oop5-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      const out = t('Output', 'الناتج'), jc = t('javac answers', 'رد الـ compiler'), F1 = t('First file', 'الملف الأول'), F2 = t('Second file', 'الملف التاني');
      const ERC = [t('Error', 'الغلط'), t('Reason', 'السبب'), t('Correction', 'التصحيح')];
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Your flat has a front door, a fridge and a safe. Who may open each one: you, your neighbour in the same building, your son who lives in another city, a stranger?', 'في شقتك باب وتلاجة وخزنة. مين يفتح كل واحدة: إنت، ولا جارك في نفس العمارة، ولا ابنك اللي عايش في بلد تانية، ولا حد غريب؟')}</${Box}>
          <${P} small=${true}>${X('You gave different answers for different <b>things</b> and different <b>people</b>. Java asks you to decide the same way for every class, attribute, constructor and method. That is this chapter. (Our analogy, not the slides\'.)', 'إجابتك اختلفت حسب <b>الحاجة</b> وحسب <b>الشخص</b>. لغة Java بتطلب منك نفس القرار مع كل class و attribute و constructor و method. هو ده الفصل كله. (تشبيه من عندنا)')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Decide with a pencil</b> before you open an answer.', '<b>قرّر بالقلم</b> قبل ما تفتح الإجابة.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('True, but not on the slides, or the slide has a mistake.', 'معلومة صح بس مش في السلايدز، أو السلايد فيه غلطة.')}</span></div>
            <div className="row"><span>${K.ICON.exam}</span><span>${X('We compiled every code. The error texts here are javac\'s own words.', 'كل كود هنا جربناه. رسايل الـ error هي كلام الـ compiler نفسه.')}</span></div>
          </div>`, 0),

        page(html`
          <div className="hf-open"><div className="hf-chap"><span className="n">5</span><span className="t">${t('public, protected, default, private', 'الـ public والـ private واللي بينهم')}</span></div></div>
          <${H1}>${t('Who may open this door?', 'مين يفتح الباب ده؟')}</${H1}>
          <${Talk} who="dev">${t('My attribute is right there in the parent class. Why can\'t the child print it?', 'الـ attribute موجود قدامي في الأب. ليه الابن مش عارف يطبعه؟')}</${Talk}>
          <${Talk} who="compiler" flip=${true}>${t('Because you wrote private in front of it. I only follow the word on the door.', 'عشان إنت كاتب قدامه private. أنا بنفذ الكلمة المكتوبة على الباب.')}</${Talk}>
          <${Box} kind="exam" title=${t('Why this chapter pays', 'الفصل ده بيجيب درجات')}>${S('"Find, justify and correct errors, then state the output and draw the class diagram": up to <b>12 marks</b> in the finals, and access modifiers are in it every time.', 'سؤال "طلّع الأخطاء وبررها وصلّحها واكتب الناتج وارسم الـ class diagram" عليه لحد <b>12 درجة</b> في الفاينال، والـ access modifiers فيه كل مرة.')}</${Box}>`, 0),

        page(html`
          <${H2}>${t('A word in front changes the meaning', 'كلمة في الأول بتغيّر المعنى')}</${H2}>
          <${Def}>${X('<b>Modifiers</b> are keywords that you add to definitions to change their meanings. <b>Access modifiers</b> set access levels for classes, variables, methods and constructors.', 'الـ <b>modifiers</b> كلمات بتتكتب قبل التعريف عشان تغيّر معناه. والـ <b>access modifiers</b> بتحدد مين يوصل للـ classes والـ variables والـ methods والـ constructors.')}</${Def}>
          <${P}>${X('The lecture has four: <b>public, private, protected and default (friendly)</b>. From the most restrictive to the widest:', 'المحاضرة فيها أربعة: <b>public</b> و <b>private</b> و <b>protected</b> و <b>default</b> (اسمها كمان friendly). من الأضيق للأوسع:')}</${P}>
          <${Scr} out=${['private → default → protected → public']} note=${t('Learn this line', 'احفظ السطر ده')} />
          <${Hand}>${t('you will need the same line in Chapter 6', 'نفس السطر ده هتحتاجه في الفصل 6')}</${Hand}>
          <${Box} kind="watch">${S('protected is <b>wider</b> than default. Many students put them the other way round.', 'الـ protected <b>أوسع</b> من الـ default. ناس كتير بتعكسهم.')}</${Box}>`, 0),

        page(html`
          <${H2}>${t('Always ask about the place', 'اسأل دايمًا عن المكان')}</${H2}>
          ${S('Access is a question about <b>place</b>. Is the code that uses the member in the same class, in the same package, in a subclass, or in any class of another package?', 'الـ access سؤال عن <b>المكان</b>: الكود اللي بيستخدم الحاجة دي واقف في نفس الـ class، ولا في نفس الـ package، ولا في ابن، ولا في أي class في package تانية؟')}
          <${TB} cols="100px 92px 1fr" rows=${A ? [['بيتشاف من', 'بتتكتب', 'تتحط قبل'], ['الكل', '<code>public</code>', 'الـ class والـ attribute والـ constructor والـ method'], ['الـ package والأبناء', '<code>protected</code>', 'التلاتة غير الـ class'], ['الـ package بس (default)', 'مفيش كلمة', 'الأربعة'], ['الـ class بس', '<code>private</code>', 'التلاتة غير الـ class العادي']]
            : [['Visible to', 'You write', 'Given to'], ['the world', '<code>public</code>', 'classes, attributes, constructors, methods'], ['the package and all subclasses', '<code>protected</code>', 'variables, methods, constructors (not a class)'], ['the package, the default', 'nothing', 'classes, variables, methods, constructors'], ['the class only', '<code>private</code>', 'variables, methods, constructors (not a top level class)']]} />
          <${Hand} red=${true}>${t('two of the four refuse to stand before a class', 'اتنين من الأربعة مينفعوش قبل class')}</${Hand}>`, 0),

        page(html`<${Fig} name="oo-doors" head=${t('Four modifiers, five places. Tap a door', 'أربع modifiers وخمس أماكن. اضغط على باب')} />`, 0),

        page(html`
          <${H2}>${t('public: the door is off its hinges', 'الـ public: مفيش باب أصلًا')}</${H2}>
          ${S('public has the <b>widest scope</b> among all access modifiers. What is declared public is <b>accessible from everywhere</b> in the program, with <b>no restriction</b>.', 'الـ public ليها <b>أوسع scope</b>. أي حاجة معمولة public <b>بتتشاف من أي مكان</b> في البرنامج، <b>من غير أي قيود</b>.')}
          <${TB} cols="100px 1fr" rows=${[[t('Given to', 'بتتكتب قبل'), t('Example', 'مثال')], [t('Classes', 'الـ class'), '<code>public class Test{ }</code>'], [t('Attributes', 'الـ attribute'), '<code>public int x;</code>'], [t('Constructors', 'الـ constructor'), '<code>public Test( ) { }</code>'], [t('Methods', 'الـ method'), '<code>public void method( ) { }</code>']]} />
          ${S('From the book: all public methods and variables of a class are <b>inherited</b> by its subclasses. A public class in a different package must still be <b>imported</b>.', 'من الكتاب: كل الـ methods والـ variables الـ public <b>بيورثها الأبناء</b>. والـ public class اللي في package تانية لازم برضه تعمله <b>import</b>.')}
          <${Hand}>${t('no lock, no question, everywhere', 'من غير قفل ومن غير سؤال، من أي مكان')}</${Hand}>`, 1),

        page(html`
          <${H3}>${t('The lecture\'s example: B is a stranger in p2', 'مثال المحاضرة: اللي بيستخدم غريب وفي package تانية')}</${H3}>
          <${Code} f=${F1} lines=${C.pubA} />
          <${Code} f=${F2} lines=${C.pubB} />`, 1),

        page(html`
          <${Scr} out=${["I'm a public method in a public class"]} note=${out} />
          <${H3}>${t('Why it works: three things are there', 'اشتغل ليه؟ عشان 3 حاجات موجودة')}</${H3}>
          <${OL} items=${A ? ['الـ class نفسه <b>public</b>.', 'الـ method <code>display( )</code> كمان <b>public</b>.', 'الملف التاني كاتب <code>import p1.*;</code>'] : ['The class A is <b>public</b>.', 'Its method <code>display( )</code> is <b>public</b> too.', 'B wrote <code>import p1.*;</code>']} />
          <${Box} kind="brain">${S('Delete only the word public in front of <code>class A</code>. The method stays public. Does B still compile?', 'امسح كلمة public اللي قبل <code>class A</code> بس، وسيب الـ method زي ما هي. الملف التاني لسه بيعمل compile؟')}
            <${Reveal} id="r-pub">${S('<b>No.</b> A becomes default, so nobody outside p1 sees the class. A public method inside a hidden class does not help.', '<b>لأ.</b> الـ class بقى default، ومحدش بره <code>p1</code> شايفه. والـ method الـ public جوه class مستخبي مش هتنفع.')}</${Reveal}></${Box}>
          <${Talk} who="compiler">${t('First I look at the class, then at the member. Both must let you in.', 'ببص على الـ class الأول، وبعدها على الحاجة اللي جواه. لازم الاتنين يدخّلوك.')}</${Talk}>`, 1),

        page(html`
          <${H2}>${t('private: only me', 'الـ private: أنا بس')}</${H2}>
          <${Def}>${X('Methods or data members declared <b>private</b> are accessible <b>only within the class in which they are declared</b>.', 'أي method أو data member معمولة <b>private</b> بتتشاف <b>جوه الـ class اللي اتعرّفت فيه بس</b>.')}</${Def}>
          <${UL} items=${A ? ['أي class تاني في <b>نفس الـ package مش هيقدر</b> يوصلها.', '<b>الابن كمان لأ</b>. عشان كده الـ private attributes بتاعة الأب عمرها ما تتستخدم على طول جوه الابن.', 'الـ <b>top level class مينفعش يبقى private</b>.'] : ['Any other class of the <b>same package will not be able</b> to access them.', '<b>A subclass cannot either.</b> That is why private attributes of a parent can never be used directly in the child.', '<b>Top level classes can not be declared private.</b>']} />
          <${Box} kind="watch" title=${t('Write this reason', 'اكتب السبب ده')}>${S('private means "<b>only visible within the enclosing class</b>", and a top level class has no enclosing class around it.', 'الـ private معناها <b>يتشاف جوه الـ class اللي حواليه بس</b>، والـ top level class مفيش حواليه class.<span class="ltr">"only visible within the enclosing class"</span>')}</${Box}>
          <${Hand}>${t('neighbours no, children no, strangers no', 'لا الجار ولا الابن ولا الغريب')}</${Hand}>`, 2),

        page(html`
          <${Box} kind="exam">${tf('tf-prv', [/^public classes cannot be inherited/, /^Classes can never be private/, /^private access modifier can be used in declaration/])}</${Box}>
          <${H3}>${t('How to read the last one', 'السؤال الأخير بيتقري إزاي')}</${H3}>
          ${S('"classes, methods, constructors and attributes": one wrong word in a list makes the whole sentence False. Here it is <b>classes</b>.', 'لما الجملة فيها قايمة، كلمة واحدة غلط بتخلي الجملة كلها False. هنا الكلمة هي <b>classes</b>.')}`, 2),

        page(html`
          <${H3}>${t('The lecture\'s example of private', 'مثال المحاضرة على الـ private')}</${H3}>
          <${Code} lines=${C.prv} />
          <${Box} kind="watch">${S('The slide says "from different package", but both classes are in <b>the same</b> package, and it still fails ‡.', 'السلايد كاتبة package تانية، بس الاتنين في <b>نفس</b> الـ package، وبرضه بيقع ‡.')}</${Box}>`, 2),

        page(html`
          <${Box} kind="exam">${mq('x-prv', /^What does this program display\?/, 'What does the program on the page before display?')}</${Box}>
          ${S('To correct it, give display( ) any <b>wider</b> modifier: default, protected or public. Here default is enough, because A and B are in the same package.', 'التصحيح: إدّي الـ <code>display( )</code> أي modifier <b>أوسع</b>: default أو protected أو public. وهنا الـ default كفاية، لأن الاتنين في نفس الـ package.')}`, 2),

        page(html`
          <${Box} kind="exam">${mq('x-par', /^private attributes of a parent class can be accessed/)}</${Box}>
          <${Hand}>${t('for private, the package does not matter', 'مع الـ private، الـ package مش بتفرق')}</${Hand}>`, 2),

        page(html`
          <${H2}>${t('So how does anyone read it?', 'طب حد هيقراها إزاي؟')}</${H2}>
          ${S('private is the <b>most restrictive</b> level, and the main way that an object <b>encapsulates</b> itself and hides data from the outside world. Private variables can still be accessed outside the class <b>if public getter methods are present</b>.', 'الـ private هو <b>أضيق مستوى</b>، وهو الطريقة الأساسية اللي الـ object بيعمل بيها <b>encapsulation</b> ويخبي بياناته. ولسه ينفع نوصل للقيمة من بره <b>لو فيه public getter</b>.')}
          <${Code} lines=${C.log} />
          <${Two} a=${[t('getter', 'الـ getter'), t('<code>getFormat( )</code> <b>returns</b> the value.', 'الـ <code>getFormat( )</code> <b>بترجّع</b> القيمة.')]} b=${[t('setter', 'الـ setter'), t('<code>setFormat(String)</code> <b>sets</b> the value.', 'الـ <code>setFormat(String)</code> <b>بتغيّر</b> القيمة.')]} />
          ${S('There is no way for other classes to retrieve or set <code>format</code> <b>directly</b>.', 'مفيش أي طريقة تانية لأي class بره إنه يقرا أو يغيّر <code>format</code> <b>على طول</b>.')}`, 3),

        page(html`
          <${H3}>${t('Inside its own class it is used normally', 'جوه الـ class بتاعه بيشتغل عادي')}</${H3}>
          <${Code} lines=${C.acc} />
          <${Scr} out=${['70.0']} note=${out} />
          ${S('50 + 30 - 10 = 70. T never touches balance: it <b>asks</b> Account.', 'اللي بره ملمسش الـ balance، هو <b>طلب</b> من Account يعملها.')}`, 3),

        page(html`<${Fig} name="oo-gate" head=${t('Try to break into the account', 'جرّب تدخل على الحساب')} />`, 3),

        page(html`
          <${H2}>${t('protected: family and neighbours', 'الـ protected: العيلة والجيران')}</${H2}>
          <${Def}>${X('Protected members of a superclass can be accessed <b>only by the subclasses in other package or any class within the package</b> of the protected members\' class.', 'الـ protected بيتشاف من <b>الأبناء اللي في package تانية، ومن أي class في نفس الـ package</b>، وبس.')}</${Def}>
          <${UL} items=${A ? ['بتتكتب قبل: <b>variables</b> و <b>methods</b> و <b>constructors</b>، ومينفعش قبل <b>class</b>.', 'الفكرة من الكتاب: تدّي الابن فرصة يستخدم الـ method أو المتغير، وتمنع أي class ملوش علاقة.'] : ['Given to: <b>variables, methods, and constructors</b>. It cannot be applied to a class.', 'The idea (book): give the subclass a chance to use the helper method or variable, while preventing a non-related class from trying to use it.']} />
          <${Box} kind="watch" title=${t('Write this reason', 'اكتب السبب ده')}>${S('protected means "<b>only visible within the enclosing class and any subclasses</b>". A top level class has no enclosing class.', 'الـ protected معناها يتشاف جوه الـ class اللي حواليه وأبناءه بس، والـ top level class مفيش حواليه class.<span class="ltr">"only visible within the enclosing class and any subclasses"</span>')}</${Box}>
          <${Scr} err=${true} out=${['modifier protected not allowed here']} note=${jc} />`, 4),

        page(html`
          <${Box} kind="exam">${qk('q-pro1', [/^What is the result of the declaration protected class Person/, /^What is the result of the attribute declaration protected int x/])}</${Box}>`, 4),

        page(html`
          <${Box} kind="exam">${qk('q-pro2', [/^All of the following can be access modifiers to a class except/, /^Any class can be protected/, /^Protected attributes and methods must exist within/])}</${Box}>`, 4),

        page(html`
          <${H3}>${t('The lecture\'s example of protected', 'مثال المحاضرة على الـ protected')}</${H3}>
          <${Code} f=${F1} lines=${C.proA} />
          <${Code} f=${F2} lines=${C.proB} />
          <${Hand}>${t('another package, but look for the word extends', 'الـ package مختلفة، بس دوّر على كلمة extends')}</${Hand}>`, 4),

        page(html`
          <${Box} kind="exam">${mq('x-prob', /^What is the output of the lecture example of protected/, 'What is the output of the example on the page before?')}</${Box}>
          ${S('Delete <code>extends A</code> and B becomes an unrelated class of another package: the program stops compiling. And the method lives in a <b>public</b> class: protected members do not need a protected class.', 'لو مسحت <code>extends A</code> يبقى ده class غريب في package تانية، والكود مش هيعمل compile. ولاحظ إن الـ method عايشة في <b>public class</b> عادي، مش محتاجة protected class.')}`, 4),

        page(html`
          <${H2}>${t('Whose object is it?', 'الـ object بتاع مين؟')}</${H2}>
          <${Code} f=${F1} lines=${C.xA} />
          <${Code} f=${F2} lines=${C.xB} />
          <${Scr} err=${true} out=${['line 2: x has protected access in A']} note=${jc} />
          ${S('Child in <b>another package</b>: use the name directly, or an object <b>of the child</b>. An object <b>of the parent</b> is refused.', 'ابن في <b>package تانية</b>: استخدم الاسم على طول، أو object <b>من نوع الابن</b>. أما object <b>من نوع الأب</b> فمرفوض.')}`, 4),

        page(html`<${Fig} name="oo-protobj" head=${t('Change one thing and compile', 'غيّر حاجة واحدة وجرّب')} />`, 4),

        page(html`
          <${H3}>${t('Two corrections for line 2', 'تصحيحين للسطر التاني')}</${H3}>
          <${OL} items=${A ? ['خلي <code>x</code> معمولة <b>public</b> في الأب.', 'أو استخدم <b>object الابن</b>: <code>b.x = 9;</code>'] : ['Make x <b>public</b> in A.', 'Or use the <b>child\'s object</b>: <code>b.x = 9;</code>']} />
          ${S('In the <b>same package</b> there is no such problem: any class may use protected members through any object.', 'في <b>نفس الـ package</b> مفيش المشكلة دي خالص: أي class يستخدم الـ protected مع أي object.')}
          <${H3}>${t('Why protected? The AudioPlayer story (book)', 'ليه أصلًا protected؟ قصة AudioPlayer من الكتاب')}</${H3}>
          <${Code} lines=${['protected boolean', '    openSpeaker(Speaker sp)']} />
          <${TB} cols="92px 1fr" rows=${A ? [['لو كانت', 'مين يستخدمها'], ['<code>private</code>', 'الـ AudioPlayer بس'], ['<code>public</code>', 'كل اللي بره'], ['<code>protected</code>', 'الابن <b>StreamingAudioPlayer</b>، وده المطلوب']] : [['If it were', 'Who could use it'], ['<code>private</code>', 'AudioPlayer only'], ['<code>public</code>', 'all the outside world'], ['<code>protected</code>', 'the subclass <b>StreamingAudioPlayer</b>: the intention']]} />
          ${S('The book\'s child forgets <code>extends AudioPlayer</code>, and its openSpeaker has no modifier. With extends it must be protected or public ‡.', 'كود الكتاب ناسي <code>extends AudioPlayer</code>، والـ method في الابن من غير modifier. مع الـ extends لازم تبقى protected أو public ‡.')}`, 4),

        page(html`
          <${Fireside} sub=${t('protected and default: who is wider?', 'الـ protected والـ default: مين أوسع؟')} />
          <${Chat} names=${A ? ['الـ protected', 'الـ default'] : ['protected', 'default']} lines=${A ? [[0, 'أنا وإنت بنفتح لكل الـ package.'], [1, 'والغريب اللي بره مش بيدخل عند حد فينا. يبقى إحنا واحد!'], [0, 'لأ. لو ليا ابن في package تانية، أنا بفتحله.'], [1, 'أنا لأ. بره الـ package مفيش عندي قرايب.'], [1, 'بس أنا ينفع أقف قبل class، وإنت لأ.']] : [[0, 'You and I both open for the whole package.'], [1, 'And no stranger from outside enters. So we are the same!'], [0, 'No. If I have a child in another package, I open for him.'], [1, 'I do not. Outside my package I have no relatives.'], [1, 'But I can stand before a class, and you can not.']]} />
          <${Hand}>${t('one difference in place: the child in another package', 'فرق واحد في المكان: الابن اللي في package تانية')}</${Hand}>`, 4),

        page(html`
          <${H2}>${t('default (friendly): write nothing', 'الـ default أو friendly: متكتبش حاجة')}</${H2}>
          <${Def}>${X('When <b>no access modifier is specified</b> for a class, method or data member, it has the <b>default</b> access modifier. It is accessible <b>only within the same package</b>.', 'لما <b>متكتبش أي access modifier</b> قبل class أو method أو data member، يبقى <b>default</b>، وبيتشاف <b>في نفس الـ package بس</b>.')}</${Def}>
          <${Box} kind="exam">${tf('tf-fr', [/keyword friendly/])}</${Box}>
          ${S('<b>friendly is a name, not a keyword.</b> Write <code>class Person{ }</code>; with the word friendly it does not compile.', '<b>كلمة friendly اسم، مش keyword.</b> اكتب <code>class Person{ }</code>. ولو كتبت كلمة friendly الكود مش هيعمل compile.')}`, 5),

        page(html`
          <${H3}>${t('The lecture\'s example of default', 'مثال المحاضرة على الـ default')}</${H3}>
          <${Code} f=${F1} lines=${C.defA} />
          <${Code} f=${F2} lines=${C.defB} />
          <${Hand}>${t('import is written correctly. Is that enough?', 'الـ import مكتوب صح. كفاية؟')}</${Hand}>`, 5),

        page(html`
          <${Box} kind="exam">${mq('x-def', /^The two files below are compiled together/, 'The two files on the page before are compiled together. What is the output?')}</${Box}>
          ${S('<code>import</code> does not give permission; it only <b>shortens the name</b>. With both in p1 it prints <b>Hello World!</b>', 'الـ <code>import</code> مش بيدّي إذن، هو بس <b>بيختصر الاسم</b>. ولو الاتنين في <code>p1</code> هيطبع <b>Hello World!</b>')}
          ${S('<code>import p1.*;</code> brings <b>all classes</b> of p1. Without it B does not know the name A:', 'السطر <code>import p1.*;</code> بيجيب <b>كل الـ classes</b> من <code>p1</code>. من غيره الاسم مش معروف:')}
          <${Scr} err=${true} out=${['cannot find symbol ... class A']} note=${jc} />`, 5),

        page(html`<${Fig} name="oo-import" head=${t('What does import really open?', 'الـ import بيفتح إيه فعلًا؟')} />`, 5),

        page(html`
          <${H3}>${t('More default members, and one exception (book)', 'أمثلة default كمان، واستثناء من الكتاب')}</${H3}>
          <${Code} lines=${['String version ="1.5.1";', 'boolean processOrder( )', '{ return true; }']} />
          ${S('Both are default. <b>In an interface it is different:</b> its fields are implicitly public static final and its methods are by default <b>public</b>.', 'الاتنين default. <b>جوه الـ interface الوضع مختلف:</b> الـ fields لوحدها public static final، والـ methods لوحدها <b>public</b>.')}
          <${Box} kind="watch" title=${t('Interface rules from the book', 'قواعد الـ interface من الكتاب')}><${UL} items=${A ? ['الـ protected مينفعش قبل class ولا <b>interface</b>.', 'الـ methods والـ fields <b>اللي جوه</b> الـ interface مينفعش تبقى protected.', 'الـ interface زي الـ class، مينفعش يبقى private.'] : ['protected cannot be applied to a class or an <b>interface</b>.', 'Methods and fields <b>inside</b> an interface cannot be declared protected.', 'An interface, like a class, cannot be private.']} /></${Box}>`, 5),

        page(html`
          <${Box} kind="pencil">${S('Which modifier fits? Pick the <b>narrowest</b> one that works.', 'أنهي modifier يناسب؟ اختار <b>أضيق</b> واحد ينفع.')}</${Box}>
          <${Sort} id="s-mod" bins=${[['pub', 'public'], ['prot', 'protected'], ['def', 'default'], ['priv', 'private']]} items=${A ? [['محدش يشوفها غير الـ class نفسه', 3], ['كل الـ classes في الـ package، وبس', 2], ['الـ package، ومعاهم ابن في package تانية', 1], ['غريب في package تانية', 0], ['متغير بيستخدمه ابن في نفس الـ package', 2]] : [['Nobody but the class itself', 3], ['Every class of the package, no one else', 2], ['The package, and a child in another package', 1], ['A stranger in another package', 0], ['A field used by a child in the same package', 2]]} />`, 5),

        page(html`
          <${H2}>${t('What is a package?', 'يعني إيه package؟')}</${H2}>
          <${Def}>${X('A Java <b>package</b> is a group of similar types of classes, interfaces and sub-packages.', 'الـ <b>package</b> مجموعة من الـ classes والـ interfaces والـ sub-packages اللي شبه بعض.')}</${Def}>
          <${Two} a=${[t('Built-in', 'الـ built-in'), t('java, lang, awt, javax, swing, net, io, util, sql, etc.', 'جاهزة من Java:<br><bdi dir="ltr">java, lang, awt, javax, swing, net, io, util, sql</bdi>')]} b=${[t('User-defined', 'الـ user-defined'), t('You create it with the keyword <b>package</b>.', 'إنت اللي بتعملها بكلمة <b>package</b>.')]} />
          <${H3}>${t('Three advantages', 'المميزات تلاتة')}</${H3}>
          <${OL} items=${A ? ['بترتب الـ classes والـ interfaces عشان <b>الصيانة تبقى سهلة</b>.', 'بتدي <b>access protection</b>.', 'بتمنع <b>naming collision</b>: يعني اتنين classes بنفس الاسم.'] : ['It <b>categorizes</b> classes and interfaces so that they can be easily maintained.', 'It provides <b>access protection</b>.', 'It removes <b>naming collision</b>.']} />
          <${Hand}>${t('organise, protect, no name clash', 'ترتيب، وحماية، ومفيش أسماء بتتخبط')}</${Hand}>`, 6),

        page(html`
          <${H3}>${t('Make one, compile it, import it', 'اعمل واحدة، واعملها compile، واستخدمها')}</${H3}>
          <${Code} lines=${C.pack} />
          <${Scr} out=${['Welcome to package']} note=${out} />
          ${S('<code>package</code> is the <b>first statement</b> of the file ‡.', 'سطر الـ <code>package</code> هو <b>أول سطر</b> في الملف ‡.')}
          <${Code} lines=${['javac -d directory javafilename', 'javac -d . Simple.java']} />
          ${S('<b>-d</b>: where to put the generated class file. <b>.</b> means the same directory.', 'الـ <b><bdi dir="ltr">-d</bdi></b>: الملف الناتج يتحط فين. والنقطة: نفس المكان.')}
          <${Box} kind="watch">${S('Java is <b>case sensitive</b>: <code>package Pack1;</code> with <code>import pack1.*;</code> gives <code>package pack1 does not exist</code>.', 'لغة Java <b>بتفرّق بين الحروف</b>. لو الـ package اسمها <code>Pack1</code> وكتبت <code>import pack1.*;</code> هيطلع error:<span class="ltr">package pack1 does not exist</span>')}</${Box}>`, 6),

        page(html`
          <${H2}>${t('The table to memorise', 'الجدول اللي لازم يتحفظ')}</${H2}>
          <${TB} yn=${true} cols=${A ? '92px .8fr 1.1fr 1.2fr .8fr' : '92px 1fr 1fr 1.15fr 1fr'} rows=${A ? [['', 'جوه الـ class', 'نفس الـ package', 'الأبناء (جوه وبره الـ package)', 'أي class بره'], ['<code>public</code>', 'Y', 'Y', 'Y', 'Y'], ['<code>protected</code>', 'Y', 'Y', 'Y', 'N'], ['<code>default</code>', 'Y', 'Y', 'جوه Y<br>بره N', 'N'], ['<code>private</code>', 'Y', 'N', 'N', 'N']] : [['', 'Within the class', 'Other class&shy;es [pack&shy;age]', 'Sub&shy;classes [this and other pack&shy;ages]', 'Any class [other pack&shy;ages]'], ['<code>public</code>', 'Y', 'Y', 'Y', 'Y'], ['<code>protected</code>', 'Y', 'Y', 'Y', 'N'], ['<code>default</code>', 'Y', 'Y', 'Same: Y<br>Other: N', 'N'], ['<code>private</code>', 'Y', 'N', 'N', 'N']]} />
          ${S('Y = accessible, N = not accessible. We tested every cell with real packages; the compiler agrees with all of them.', 'الـ Y يعني يتشاف والـ N يعني لأ. جربنا كل خانة بـ packages حقيقية، والـ compiler موافق عليها كلها.')}
          <${UL} items=${A ? ['الـ <b>private</b>: الـ class بتاعي.', 'الـ <b>default</b>: الـ package بتاعتي.', 'الـ <b>protected</b>: الـ package بتاعتي، وأبنائي في أي مكان.', 'الـ <b>public</b>: كل مكان.'] : ['<b>private</b> = my class.', '<b>default</b> = my package.', '<b>protected</b> = my package + my children anywhere.', '<b>public</b> = everywhere.']} />`, 7),

        page(html`<${Fig} name="oo-ynquiz" head=${t('Close the page, fill the table', 'املا الجدول من دماغك')} />`, 7),

        page(html`
          <${H3}>${t('The book splits it into five places', 'الكتاب بيقسمه 5 أماكن')}</${H3}>
          <${TB} yn=${true} cols="84px 1fr 1fr 1.2fr .9fr" rows=${[[t('Different package', 'بره الـ package'), 'private', 'default', 'protected', 'public'].map((x, i) => i ? `<span style="font-size:12px">${x}</span>` : x), [t('subclass', 'ابن'), 'N', 'N', '<b>Y</b>', 'Y'], [t('non-subclass', 'مش ابن'), 'N', 'N', 'N', 'Y']]} />
          <${H3}>${t('The error text tells you the modifier', 'رسالة الـ error بتقولك الـ modifier')}</${H3}>
          <${Match} id="m-err" left=${['<code>private</code>', '<code>protected</code>', '<code>default</code>']} answer=${[1, 2, 0]} right=${['x is not public in A; cannot be accessed from outside package', 'x has private access in A', 'x has protected access in A']} />`, 7),

        page(html`
          <${H2}>${t('What can a class be?', 'الـ class ينفع يبقى إيه؟')}</${H2}>
          <${TB} cols="1.25fr 1fr" rows=${A ? [['السطر', 'بيعمل compile؟'], ['<code>public class Person{ }</code>', 'آه: يتشاف من أي مكان'], ['<code>class Person{ }</code>', 'آه: default، في الـ package'], ['<code>final class Person{ }</code>', 'آه، بس مش بيتورث'], ['<code>abstract class Person{ }</code>', 'آه، بس مفيش منه object'], ['<code>private class Person{ }</code>', '<b>لأ</b>'], ['<code>protected class Person{ }</code>', '<b>لأ</b>'], ['<code>static class Person{ }</code>', '<b>لأ</b>']] : [['Header', 'Compiles?'], ['<code>public class Person{ }</code>', 'Yes, seen everywhere'], ['<code>class Person{ }</code>', 'Yes, default: in its package'], ['<code>final class Person{ }</code>', 'Yes, but not inherited'], ['<code>abstract class Person{ }</code>', 'Yes, but no object from it'], ['<code>private class Person{ }</code>', '<b>No</b>'], ['<code>protected class Person{ }</code>', '<b>No</b>'], ['<code>static class Person{ }</code>', '<b>No</b>']]} />
          ${S('A class written <b>inside</b> another class may be private, protected or static ‡.', 'الـ class <b>اللي جوه</b> class تاني ينفع يبقى التلاتة دول ‡.')}
          <${Hand} red=${true}>${t('never before a class: private, protected, static', 'عمرهم ما يقفوا قبل class: التلاتة دول')}</${Hand}>`, 8),

        page(html`<${Fig} name="oo-wordtest" head=${t('Which word may stand here?', 'أنهي كلمة ينفع تتكتب هنا؟')} />`, 8),

        page(html`
          <${H2}>${t('And a constructor?', 'والـ constructor؟')}</${H2}>
          <${Two} a=${[t('Can be', 'ينفع'), t('public, protected, default, and <b>overloaded</b>', 'الـ public والـ protected والـ default، وينفع يبقى <b>overloaded</b>')]} b=${[t('Cannot be', 'مينفعش'), t('final, static, or <b>overridden</b>', 'الـ final والـ static، ومينفعش يتعمله <b>override</b>')]} />
          <${Box} kind="exam" title=${t('Sheet: private constructor', 'من الشيت: private constructor')}>${S('The doctors\' answer: constructors <b>cannot be private</b> (the sheet\'s True / False: False). Write this in the exam.', 'إجابة الدكاترة: الـ constructor <b>مينفعش يبقى private</b> (سؤال صح وغلط في الشيت: False). اكتب كده في الامتحان.')}</${Box}>
          ${S('Real Java allows the line itself, but then no other class can create the object or extend the class: <code>Human( ) has private access in Human</code> ‡.', 'لغة Java نفسها بتقبل السطر، بس بعدها محدش بره يقدر يعمل object أو يورث ‡:<span class="ltr">Human( ) has private access in Human</span>')}
          ${S('And a class: <b>a public class can be inherited</b> from any package, only a final class cannot. If an option says <code>default class Parent{ }</code>, it means a class with no modifier. If you really type the word default, it does not compile.', 'والـ class: <b>الـ public class بيتورث</b> من أي package، اللي مش بيتورث هو الـ final بس. ولو شفت في الاختيارات <code>default class Parent{ }</code> فالمقصود class من غير modifier. لو كتبت كلمة default فعلًا مش هيعمل compile.')}`, 8),

        page(html`
          <${H2}>${t('Find, justify, correct: five steps', 'طلّع وبرر وصلّح: خمس خطوات')}</${H2}>
          <${OL} items=${A ? ['اقرا أول سطر في كل ملف: <b>نفس الـ package ولا لأ؟</b> ده بيحسم الـ default والـ protected.', 'راجع <b>رأس كل class</b>، واكتب جنب كل حاجة جواه الـ modifier بتاعها.', 'امشي على الملف التاني <b>سطر سطر</b>: ده يتشاف من هنا؟ واكتب جدول: <b>الغلط والسبب والتصحيح</b>.', 'اكتب <b>ناتج</b> الكود بعد التصحيح.', 'ارسم الـ <b>class diagram</b> بعد التصحيح. وسهم الـ inheritance لو فيه <code>extends</code> بس.'] : ['Read the first line of each file. <b>Same package or not?</b> This one fact decides about default and protected.', 'Check each <b>class header</b>, then write the modifier next to each attribute, constructor and method.', 'Go through the second file <b>line by line</b>: is this member visible here? Write a table: <b>Error, Reason, Correction</b>.', 'Write the <b>output</b> of the corrected code.', 'Draw the <b>class diagram</b> of the corrected code. Draw the inheritance arrow only if there is <code>extends</code>.']} />
          <${TB} cols="1fr 1fr 1fr" rows=${[['String', 'int', 'double'], ['<code>null</code>', '<code>0</code>', '<code>0.0</code>']]} />
          <${Hand}>${t('what an attribute prints when nobody gave it a value', 'اللي بيتطبع لو محدش إدّى الـ attribute قيمة')}</${Hand}>`, 9),

        page(html`
          <${H3}>${t('Planted errors, part 1: wrong modifier', 'الأخطاء المزروعة 1: modifier غلط')}</${H3}>
          <${TB} cols="1fr 1.15fr 1fr" rows=${A ? [ERC, ['كلمة <code>private</code> أو <code>protected</code> أو <code>static</code> قبل class', 'الـ class مينفعش يبقى كده', 'من غير كلمة، أو <code>public class X</code>'], ['الـ attribute معمول private ومستخدم في class تاني', 'بيتشاف جوه الـ class بتاعه بس', 'خليه <code>public</code>'], ['الـ attribute معمول default ومستخدم من package تانية', 'لنفس الـ package بس، حتى الابن لأ', 'خليه <code>public</code>، أو protected لو ابن'], ['الـ <code>Person( )</code> معمول default والابن في package تانية', 'إنشاء الابن بينده عليه، وهو مش باين هناك', '<code>public Person( )</code>'], ['<code>private Human( )</code>', 'الـ constructor مينفعش private، والابن لازم ينده عليه', '<code>public Human( )</code>']]
            : [ERC, ['<code>private</code>, <code>protected</code> or <code>static class X</code>', 'a class cannot be private, protected or static', '<code>class X</code> or <code>public class X</code>'], ['a private attribute used in another class', 'seen only inside its class', 'make it <code>public</code>'], ['a default attribute used in another package, even by a child', 'default is only for the same package', '<code>public</code> (or protected for a child)'], ['a default <code>Person( )</code> and a child in another package', 'creating the child calls the parent constructor, not visible there', '<code>public Person( )</code>'], ['<code>private Human( )</code>', 'constructors cannot be private; the child must call it', '<code>public Human( )</code>']]} />`, 9),

        page(html`
          <${H3}>${t('Planted errors, part 2: everything else', 'الأخطاء المزروعة 2: الباقي')}</${H3}>
          <${TB} cols="1fr 1.1fr 1fr" rows=${A ? [ERC, ['السطر <code>x = 100;</code> جوه الـ static main', 'مفيش object في الـ main', '<code>t1.x = 100;</code> بعد ما تعمل object'.replace('<code>', 'اكتب <code>')], ['كتابة <code>Salary</code> بدل salary، و <code>pack1</code> بدل Pack1', 'الحروف بتفرق في Java', 'نفس الحروف بالظبط'], ['الـ class بيورث من <code>final class</code>', 'الـ final class مش بيتورث (المحاضرة 6)', 'شيل final']]
            : [ERC, ['<code>x = 100;</code> inside static main', 'there is no object in main', 'create an object: <code>t1.x = 100;</code>'], ['<code>Salary</code> for salary, <code>pack1</code> for Pack1', 'Java is case sensitive', 'write the same letters'], ['a class that extends a <code>final class</code>', 'final classes cannot be inherited (Lecture 6)', 'remove final']]} />
          <${Box} kind="watch" title=${t('The trap that is not an error', 'الفخ اللي مش error')}>${S('<code>void Human( )</code>: with void it is a <b>regular method</b>, not a constructor. It compiles, nobody calls it, so its values are never stored. Mention this in your answer.', 'السطر <code>void Human( )</code> فيه void، فده <b>method عادية</b> مش constructor. بيعمل compile، ومحدش بينده عليها، فالقيم اللي جواها مش بتتخزن. اكتب الملحوظة دي في إجابتك.')}</${Box}>
          <${TB} cols="1fr 1fr 1fr 1fr" rows=${[['+', '-', '#', t('no sign', 'من غير')], ['public', 'private', 'protected', 'default']]} />`, 9),

        page(html`<${Fig} name="oo-finderr" head=${t('Three errors in two packages', 'تلات غلطات في اتنين packages')} />`, 9),

        page(html`
          <${Box} kind="exam" title=${t('Sheet Essay 9 = Final 2023/2024 (12 marks)', 'سؤال 9 في الشيت، وفاينل 2023/2024 (12 درجة)')}>${S('Tap every line you would <b>change</b>, then check.', 'اضغط على كل سطر <b>هتغيّره</b>، وبعدها صحّح.')}</${Box}>
          <${Spot} id="w-hum" lines=${C.human} bad=${[3, 4]} />`, 10),

        page(html`
          <${H3}>${t('The doctors\' solution', 'حل الدكاترة')}</${H3}>
          <${TB} cols="1fr 1.15fr 1fr" rows=${A ? [ERC, ['<code>private Human( )</code>', 'الـ constructor مينفعش يبقى private', '<code>public Human( )</code>'], ['طباعة <code>s1.age</code>', 'الـ <code>age</code> معمولة private، فالـ class <code>Student</code> مش بيوصلها', '<code>public double age;</code>']] : [ERC, ['<code>private Human( )</code>', 'Constructors cannot be private', '<code>public Human( )</code>'], ['printing <code>s1.age</code>', 'Attribute age has private access modifier, it cannot be accessed by Student class', '<code>public double age;</code>']]} />
          <${Scr} out=${['Name = Tom', 'Level = null', 'age = 20.0']} note=${out} />
          ${S('The sheet writes age = 20; Java prints 20.0 because age is a double ‡. <code>name</code> is default and both classes are in Pack, so it is fine.', 'الشيت كاتب 20، بس Java بتطبع <bdi dir="ltr">20.0</bdi> لأن النوع double ‡. والـ <code>name</code> معمولة default والاتنين في نفس الـ package، فمفيهاش مشكلة.')}
          <${Hand}>${t('why Tom, and not Emily?', 'ليه Tom مش Emily؟')}</${Hand}>`, 10),

        page(html`<${Fig} name="oo-newstudent" head=${t('Watch new Student( ) work', 'اتفرج على إنشاء الـ Student')} />`, 10),

        page(html`
          <${H3}>${t('The class diagram after correction', 'الـ class diagram بعد التصحيح')}</${H3}>
          <${Uml} inh=${true} cls=${[['Human', ['  name : String', '+ age : double'], ['+ Human( )']], ['+ Student', ['+ Level : String'], ['  void Student( )', '+ static void', '    main(String [ ])']]]} />
          <${UL} items=${A ? ['الـ <code>name</code> من غير علامة لأنها default، والـ <code>age</code> بقت + بعد التصحيح.', 'الـ class <code>Human</code> من غير علامة كمان: مكتوب من غير modifier.', 'المثلث عند <b>الابن</b> زي رسم المحاضرة. الـ UML القياسي بيحطه عند الأب ‡.'] : ['name has no sign (default); age is + after the correction.', 'Human has no sign too: its header has no modifier.', 'The triangle is at <b>the child</b>, as the lecture draws it. Standard UML puts it at the parent ‡.']} />`, 10),

        page(html`
          <${H2}>${t('Practice code 1: same package', 'تدريب 1: نفس الـ package')}</${H2}>
          ${S('Which lines must change? (Five lines, three kinds of errors.)', 'أنهي سطور لازم تتغير؟ (خمس سطور، وتلات أنواع غلطات)')}
          <${Spot} id="w-pr1" lines=${C.pr1} bad=${[3, 4, 10, 11, 12]} />`, 11),

        page(html`
          <${TB} cols="1fr 1.1fr 1.1fr" rows=${A ? [ERC, ['<code>y=30;</code>', 'الـ y معمولة private في الأب', 'في الأب: <code>public int y;</code>'], ['استخدام <code>x</code> و <code>y</code> و <code>addition</code> على طول', 'الـ main معمولة static ومفيش object جواها', 'اعمل object من <code>Test1</code> واستخدمه'], ['الـ <code>int I</code> ومعاها <code>return i + j;</code>', 'الحروف بتفرق: الـ parameter اسمه I مش i', '<code>int addition(int i, int j)</code>']] : [ERC, ['<code>y=30;</code>', 'y is private in class Test, so Test1 cannot use it', 'in Test: <code>public int y;</code>'], ['x, y and addition used directly', 'main is static and there is no object in it', 'create an object of Test1 and use it'], ['<code>int I</code> with <code>return i + j;</code>', 'Java is case sensitive: the parameter is I, not i', '<code>int addition(int i, int j)</code>']]} />
          <${H3}>${t('The main method after correction', 'الـ main بعد التصحيح')}</${H3}>
          <${Code} lines=${C.pr1fix} />
          ${S('z is <b>130</b>. The code prints <b>nothing</b>, because it has no println. protected x is fine: same package.', 'الـ z بتساوي <b>130</b>، والكود <b>مش بيطبع حاجة</b> لأن مفيهوش <code>println</code>. والـ x الـ protected سليمة: نفس الـ package.')}
          ${S('The I / i error is not in the original table. The compiler reports it: <code>cannot find symbol: variable i</code>.', 'غلطة I و i مش في الجدول الأصلي، بس الـ compiler بيطلعها:<span class="ltr">cannot find symbol: variable i</span>')}`, 11),

        page(html`
          <${H2}>${t('Practice code 2: another package', 'تدريب 2: package تانية')}</${H2}>
          ${S('Only two lines change. Look at the package lines first.', 'سطرين بس اللي بيتغيروا. بص على سطور الـ package الأول.')}
          <${Spot} id="w-pr2" lines=${C.pr2} bad=${[4, 14]} />`, 12),

        page(html`
          <${TB} cols="1.12fr 1.2fr 1.12fr" rows=${A ? [ERC, ['<code>t.addition(...)</code>', 'الـ method معمولة default، فمش باينة من <code>pack1</code>', '<code>public int addition(...)</code> في الأب'.replace('<code>public', 'خليها <code>public')], ['<code>t.x</code>', 'الـ x معمولة protected، ومن package تانية مينفعش بـ object الأب', 'خلي x <code>public</code>، أو استخدم <code>t1.x</code>']] : [ERC, ['<code>t.addition(...)</code>', 'addition has default access, so it is not accessible from pack1', 'in Test: <code>public int addition(...)</code>'], ['<code>t.x</code>', 'x is protected, and in another package it cannot be accessed through an object of the parent', 'make x <code>public</code>, or use the child\'s object: <code>t1.x</code>']]} />
          <${H3}>${t('One line, after correction', 'السطر بعد التصحيح')}</${H3}>
          <${Code} lines=${['t1.z = t.addition(t1.x , t.y);']} />
          ${S('z is <b>0</b>: nobody gave x and y values, and an int attribute starts at 0. y is public, so <code>t.y</code> was never a problem.', 'الـ z بتساوي <b>0</b>: محدش إدّى x و y قيم، والـ int attribute بيبدأ بصفر. والـ y أصلًا public.')}
          <${Box} kind="brain">${S('Would <code>t1.addition(...)</code> work without any correction, because t1 is the child\'s object?', 'طب <code>t1.addition(...)</code> كانت هتنفع من غير تصحيح، عشان ده object الابن؟')}<${Reveal} id="r-pr2">${S('<b>No.</b> That trick is for protected only. default is closed for every other package.', '<b>لأ.</b> دي للـ protected بس. الـ default مقفول بره الـ package.')}</${Reveal}></${Box}>`, 12),

        page(html`
          <${H2}>${t('Practice code 4: private class', 'تدريب 4: الـ private class')}</${H2}>
          ${S('Three lines must change.', 'تلات سطور لازم يتغيروا.')}
          <${Spot} id="w-pr4" lines=${C.pr4} bad=${[0, 12, 16]} />`, 13),

        page(html`
          <${TB} cols="1.12fr 1.1fr 1fr" rows=${A ? [ERC, ['<code>private class Employee</code>', 'الـ class مينفعش يبقى private', '<code>class Employee</code>'], ['الـ <code>Employee( )</code> جوه الابن', 'الـ constructor بتاع الأب مينفعش يتعمله override', '<code>void Employee( )</code>، أو امسحها'.replace('<code>void', 'خليها <code>void')], ['طباعة <code>name</code> في الـ main', 'الـ main معمولة static، والـ name محتاجة object', '<code>m1.name</code>']] : [ERC, ['<code>private class Employee</code>', 'a class can not be private', '<code>class Employee</code>'], ['<code>Employee( )</code> in the child', 'the constructor of the parent can not be overridden', '<code>void Employee( )</code>, or remove it'], ['<code>println(name)</code> in main', 'main is static, and name needs an object', '<code>m1.name</code>']]} />
          <${Scr} out=${['Sam']} note=${out} />
          ${S('Employee( ) of the parent runs first and stores Sam in m1. The third error is missing in the original table; the compiler finds it.', 'الـ constructor بتاع الأب بيشتغل الأول ويخزن Sam. والغلطة التالتة ناقصة من الجدول الأصلي، والـ compiler هو اللي طلعها.')}
          <${Scr} err=${true} out=${['invalid method declaration; return type required', 'non-static variable name cannot be referenced from a static context']} note=${t('javac, errors 2 and 3', 'رد الـ compiler على 2 و 3')} />
          ${S('For Java, a method without a return type must have the name of <b>its own</b> class.', 'method من غير return type لازم تبقى باسم الـ class.')}`, 13),

        page(html`
          <${Box} kind="exam" title=${t('Final 2024/2025 (12 marks)', 'فاينل 2024/2025 (12 درجة)')}>${S('Three lines must change. Two packages!', 'تلات سطور لازم يتغيروا. وخد بالك: اتنين packages!')}</${Box}>
          <${Spot} id="w-f25" lines=${C.f25} bad=${[2, 8, 9]} />`, t('Finals, solved', 'أسئلة فاينل محلولة')),

        page(html`
          <${TB} cols="1fr 1.2fr 1fr" rows=${A ? [ERC, ['<code>static class Student</code>', 'الـ class مينفعش يبقى static', '<code>class Student</code> أو <code>public class Student</code>'.replace('<code>class', '<code>class')], ['<code>name = "Emily";</code>', 'الـ name معمولة default في Pack1، والابن في Pack2', '<code>public String name;</code> في Human'.replace('<code>public', 'خليها <code>public')], ['<code>import pack1.*;</code>', 'الحروف بتفرق، والـ package اسمها Pack1', '<code>import Pack1.*;</code>']] : [ERC, ['<code>static class Student</code>', 'a class cannot be static', '<code>class Student</code> or <code>public class Student</code>'], ['<code>name = "Emily";</code>', 'name is default in Pack1; even a child in Pack2 cannot reach it', '<code>public String name;</code> in Human'], ['<code>import pack1.*;</code>', 'Java is case sensitive, the package is Pack1', '<code>import Pack1.*;</code>']]} />
          <${Scr} out=${['Level = one', 'Level = 0.0']} note=${out} />
          <${Box} kind="watch">${S('<code>void Human( )</code> is not an error: a regular method that nobody calls, so age keeps 0.0. If you turn it into <code>public Human( )</code>, the second line is <b>20.0</b>. Say which version you corrected.', 'السطر <code>void Human( )</code> مش error: method محدش نداها، فالـ age <bdi dir="ltr">0.0</bdi>. لو حوّلتها لـ <code>public Human( )</code> السطر التاني يبقى <b><bdi dir="ltr">20.0</bdi></b>. اكتب صلّحت أنهي نسخة.')}</${Box}>`),

        page(html`
          <${H3}>${t('Its class diagram', 'الـ class diagram بتاعه')}</${H3}>
          <${Uml} inh=${true} cls=${[['+ Human', ['+ name : String', '+ age : double'], ['  void Human( )']], ['Student', ['+ Level : String'], ['  Student( )', '+ static void', '    main(String [ ])']]]} />
          <${Hand}>${t('extends in the code, so the arrow is there', 'فيه extends في الكود، يبقى فيه سهم')}</${Hand}>`),

        page(html`
          <${Box} kind="exam" title=${t('Final 2022/2023, second term (12 marks)', 'فاينل 2022/2023 ترم تاني (12 درجة)')}>${S('Four lines must change this time.', 'أربع سطور المرة دي.')}</${Box}>
          <${Spot} id="w-f23" lines=${C.f23} bad=${[2, 4, 9, 13]} />`),

        page(html`
          <${TB} cols="1fr 1.2fr 1fr" rows=${A ? [ERC, ['<code>protected class Customer</code>', 'الـ class مينفعش يبقى protected', '<code>class Customer</code>'], ['استخدام <code>name</code>', 'معمولة default، والابن في package تانية', '<code>public String name;</code>'], ['<code>Person( )</code>', 'إنشاء الابن بينده عليها، وهي default ومش باينة في Pack1', '<code>public Person( )</code>'], ['<code>Salary = 1000;</code>', 'الحروف بتفرق: اسمها salary', '<code>salary = 1000;</code>']] : [ERC, ['<code>protected class Customer</code>', 'a class cannot be protected', '<code>class Customer</code>'], ['using <code>name</code>', 'default access, and Customer is in another package', '<code>public String name;</code>'], ['<code>Person( )</code>', 'creating a Customer calls it, and default is not visible in Pack1', '<code>public Person( )</code>'], ['<code>Salary = 1000;</code>', 'Java is case sensitive: the attribute is salary', '<code>salary = 1000;</code>']]} />
          <${Scr} out=${['salary = 0.0', 'Name = Rose']} note=${out} />
          ${S('<code>void Customer( )</code> is again a regular method. If you also remove void, the output is 1000.0 and Sam: write clearly what you corrected. <b>Diagram:</b> + Person above, Customer below, as in the last one.', 'السطر <code>void Customer( )</code> برضه method عادية. لو شلت كلمة void الناتج يبقى <bdi dir="ltr">1000.0</bdi> و Sam، فاكتب بوضوح إنت صلّحت إيه. <b>الرسمة:</b> زي اللي فاتت، الأب فوق والابن تحت.')}`),

        page(html`
          <${Bullets} items=${A ? ['الترتيب من الأضيق للأوسع:<span class="ltr">private → default → protected → public</span>', 'الـ <b>private</b>: جوه الـ class بس. نوصله بـ public getter و setter.', 'الـ <b>default</b>: نفس الـ package، ومفيش keyword اسمها friendly.', 'الـ <b>protected</b>: الـ package ومعاها الأبناء بره، بـ object الابن.', 'الـ <b>public</b>: من كل مكان، بشرط الـ class نفسه يبقى public.', 'الـ class مينفعش private ولا protected ولا static.', 'الـ constructor مينفعش private (إجابة الدكاترة)، ومينفعش final ولا static.', 'الـ import بيدّي الاسم، مش الإذن.', 'أي <code>void</code> قبل اسم الـ class بتخليها method عادية.'] : ['Order: private → default → protected → public.', '<b>private:</b> only in the class. Reach it with a public getter and setter.', '<b>default:</b> the same package. friendly is not a keyword.', '<b>protected:</b> the package, and children outside it through the child\'s object.', '<b>public:</b> everywhere, if the class itself is public too.', 'A class cannot be private, protected or static.', 'A constructor cannot be private (the doctors\' answer), final or static.', 'import gives the name, not the permission.', '<code>void</code> before the class name makes a regular method.']} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You know who may enter', 'بقيت عارف مين يدخل')}</${H1}>
            <${P}>${t('Next chapter: static, final, and what happens to these four words when a child overrides a method.', 'الفصل الجاي: الـ static والـ final، وإيه اللي بيحصل للأربع كلمات دول لما الابن يعمل override.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [5], t: Date.now() } }}>${t('Take the Lecture 5 quiz', 'حل كويز المحاضرة 5')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 5, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 5, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`, 0)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
