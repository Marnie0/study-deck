// Head First chapter for Object Oriented Programming Lecture 6 (built on hf.js), English + Egyptian Arabic, same pages in both.
// static (shared memory, why main is static, static methods and block), final (attribute, method, class), overriding with access modifiers (16 combinations), all ways to override,
// static with overriding and overloading, abstract in short, planted errors and three solved exam codes. Every fact comes from the lecture's notes; every program was compiled and run.
(function () {
  const H = window.HF; H.chapters.oop = H.chapters.oop || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';
  const TT = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  if (!document.getElementById('hf-css-oop6')) {
    const s = document.createElement('style'); s.id = 'hf-css-oop6';
    s.textContent = `
.hfb .hf-oop6-c .hf-code{ font-size:13px; line-height:1.36; padding:5px 7px; } .hfb .hf-oop6-c .hf-code > div{ min-height:1.36em; }
.hfb .hf-oop6-c small{ display:block; font:700 12.5px/1.3 var(--body); color:var(--graphite); margin-bottom:2px; } .hf-ar .hf-oop6-c small{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-oop6-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-oop6-tb > span{ padding:4px 6px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; overflow-wrap:anywhere; }
.hfb .hf-oop6-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-oop6-tb > span.k{ font-weight:700; background:var(--hf-grey); }
.hf-ar .hf-oop6-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-oop6-tb.yn > span:not(.h):not(.k){ text-align:center; font:800 15px/1.3 var(--mono); }
.hfb .hf-oop6-tb code, .hfb .hf-oop6-ol code{ font-family:var(--mono); font-size:12.5px; background:var(--hf-grey); padding:0 2px; border-radius:3px; }
.hfb .hf-oop6-code, .hfb .hf-oop6-tb, .hfb .hf-oop6-ol, .hfb .hf-mcq code, .hfb .hf-mcq pre{ font-variant-ligatures:none; }
.hfb .hf-oop6-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-oop6-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; }
.hfb .hf-oop6-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); }
.hfb .hf-oop6-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-oop6-two p{ line-height:1.52; } .hfb .hf-oop6-two code{ font-family:var(--mono); font-size:12.5px; }
.hfb .hf-oop6-ol{ display:grid; gap:6px; margin:0; padding:0; list-style:none; }
.hfb .hf-oop6-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-oop6-ol li > i{ position:absolute; left:0; top:0; width:20px; height:20px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/20px var(--body); text-align:center; font-style:normal; }
.hf-ar .hf-oop6-ol li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-oop6-ol li > i{ left:auto; right:0; top:1px; }
.hfb .hf-oop6-scr{ border:1.5px solid var(--hf-line); border-radius:6px; padding:5px 9px 6px; direction:ltr; text-align:left; background:var(--paper); }
.hfb .hf-oop6-scr small{ display:block; font:700 12px/1.3 var(--body); color:var(--graphite); } .hfb .hf-oop6-scr div{ font:600 13.5px/1.38 var(--mono); white-space:pre-wrap; color:var(--ink); overflow-wrap:anywhere; }
.hfb .hf-oop6-scr.err{ border-color:var(--hf-red); } .hfb .hf-oop6-scr.err small{ color:var(--hf-red); }
.hfb .hf-oop6-tf{ display:grid; gap:9px; direction:ltr; text-align:left; }
.hfb .hf-oop6-tf .r{ display:grid; grid-template-columns:minmax(0,1fr) auto; gap:4px 8px; align-items:center; border-bottom:1px dotted var(--faint); padding-bottom:7px; }
.hfb .hf-oop6-tf .r p{ margin:0; font:600 14px/1.32 var(--body); color:var(--ink); } .hfb .hf-oop6-tf .r small{ display:block; font:600 12px/1.3 var(--body); color:var(--graphite); }
.hfb .hf-oop6-tf .b{ display:flex; gap:5px; } .hfb .hf-oop6-tf button{ width:38px; height:34px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); font:800 14px/1 var(--body); cursor:pointer; }
.hfb .hf-oop6-tf button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-oop6-tf button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-oop6-why{ margin:9px 0 0; min-height:76px; font-size:13.5px; line-height:1.38; color:var(--ink); background:var(--hf-grey); border-radius:6px; padding:7px 9px; } .hf-ar .hf-oop6-why{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-oop6-qk{ display:grid; gap:9px; direction:ltr; text-align:left; } .hfb .hf-oop6-qk p{ margin:0 0 4px; font:600 14px/1.3 var(--body); color:var(--ink); } .hfb .hf-oop6-qk small{ display:block; font:600 12px/1.3 var(--body); color:var(--graphite); }
.hfb .hf-oop6-qk > div > div{ display:grid; grid-template-columns:1fr 1fr; gap:4px; } .hfb .hf-oop6-qk button{ min-height:31px; min-width:0; padding:4px 7px; text-align:left; font:500 13px/1.22 var(--body); border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; overflow-wrap:anywhere; }
.hfb .hf-oop6-qk button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); } .hfb .hf-oop6-qk button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 10%, var(--paper)); }
.hfb .hf-oop6-q{ margin:0; direction:ltr; text-align:left; font:600 14px/1.36 var(--body); color:var(--ink); }
.hfb .hf-oop6-uml{ display:grid; justify-items:center; direction:ltr; } .hfb .hf-oop6-uml > div{ width:236px; border:1.8px solid var(--hf-line); background:var(--paper); }
.hfb .hf-oop6-uml p{ margin:0; padding:3px 8px; font:600 13px/1.36 var(--mono); color:var(--ink); text-align:left; white-space:pre; } .hfb .hf-oop6-uml p.n{ text-align:center; font:800 14px/1.4 var(--body); background:color-mix(in srgb, var(--hf-k) 14%, var(--paper)); } .hfb .hf-oop6-uml p + p{ border-top:1.4px solid var(--hf-line); }
.hfb .hf-oop6-uml svg{ display:block; width:24px; height:34px; color:var(--hf-line); }
.hfb .hf-oop6-spot{ display:grid; gap:0; direction:ltr; background:var(--hf-grey); border-left:3px solid var(--hf-k); padding:3px 0; } .hfb .hf-oop6-spot button{ display:block; width:100%; text-align:left; border:0; border-left:4px solid transparent; background:none; color:var(--ink); font:500 13px/1.2 var(--mono); font-variant-ligatures:none; white-space:pre; padding:1px 5px; min-height:18px; cursor:pointer; overflow:hidden; }
.hfb .hf-oop6-spot button.sel{ border-left-color:var(--hf-hand); background:color-mix(in srgb, var(--hf-hand) 16%, var(--paper)); } .hfb .hf-oop6-spot button.ok{ border-left-color:var(--ok); background:color-mix(in srgb, var(--ok) 18%, var(--paper)); font-weight:700; } .hfb .hf-oop6-spot button.no{ border-left-color:var(--faint); text-decoration:line-through; } .hfb .hf-oop6-spot button.miss{ border-left-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 14%, var(--paper)); font-weight:700; }
`;
    document.head.appendChild(s);
  }

  // what the program prints (run with java) or what javac answers (err)
  const Scr = ({ out, note, err }) => html`<div className=${'hf-oop6-scr hf-in' + (err ? ' err' : '')}><small>${note}</small>${out.map((x, i) => html`<div key=${i}>${x}</div>`)}</div>`;
  // several of the doctors' True / False questions together: tap T or F, one place for the reason
  function TrueFalse({ id, qs }) {
    const ar = useAr(), [pick, setPick] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null), L = last == null ? null : qs[last], p = pick[last];
    return html`<div><div className="hf-oop6-tf hf-in">${qs.map(([q], j) => html`<div key=${j} className="r"><p><small>${q.src}</small>${TT(q.q)}</p><span className="b">${['T', 'F'].map((x, k) => html`<button key=${x} aria-label=${k ? 'False' : 'True'} aria-pressed=${String(pick[j] === k)} className=${pick[j] == null ? '' : k === q.a ? 'ok' : k === pick[j] ? 'no' : ''} onClick=${() => { if (pick[j] == null) setPick(Object.assign({}, pick, { [j]: k })); setLast(j); }}>${x}</button>`)}</span></div>`)}</div>
      <p className="hf-oop6-why" dir=${ar ? 'rtl' : 'ltr'}>${!L ? (ar ? 'اختار T أو F، والسبب هيظهر هنا.' : 'Tap T or F. The reason appears here.') : TT(ar && L[1] && L[1][p] ? L[1][p] : L[0].o[p][1])}</p></div>`;
  }
  // two or three short questions of the doctors on one page: options in two columns, one place for the reason
  function Quick({ id, qs }) {
    const ar = useAr(), [pick, setPick] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null), L = last == null ? null : qs[last], p = pick[last];
    return html`<div><div className="hf-oop6-qk hf-in">${qs.map(([q], j) => html`<div key=${j}><p><small>${q.src}</small>${TT(q.q)}</p><div>${q.o.map((o, k) => html`<button key=${k} aria-pressed=${String(pick[j] === k)} className=${pick[j] == null ? '' : k === q.a ? 'ok' : k === pick[j] ? 'no' : ''} onClick=${() => { if (pick[j] == null) setPick(Object.assign({}, pick, { [j]: k })); setLast(j); }}>${q.o.length > 2 ? 'ABCD'[k] + '. ' : ''}${TT(o[0])}</button>`)}</div></div>`)}</div>
      <p className="hf-oop6-why" dir=${ar ? 'rtl' : 'ltr'}>${!L ? (ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Tap an answer. The reason appears here.') : TT(ar && L[1] && L[1][p] ? L[1][p] : L[0].o[p][1])}</p></div>`;
  }
  // tap the wrong lines of an exam code, then check
  function Spot({ id, lines, bad }) {
    const ar = useAr(), [sel, setSel] = H.K.useSlot(id, []), [chk, setChk] = H.K.useSlot(id + ':c', false), hit = bad.filter(j => sel.includes(j)).length;
    return html`<div className="hf-in"><div className="hf-oop6-spot">${lines.map((l, j) => html`<button key=${j} aria-pressed=${String(sel.includes(j))} className=${chk ? (bad.includes(j) ? (sel.includes(j) ? 'ok' : 'miss') : sel.includes(j) ? 'no' : '') : sel.includes(j) ? 'sel' : ''} onClick=${() => { if (chk) { setChk(false); } setSel(sel.includes(j) ? sel.filter(x => x !== j) : sel.concat(j)); }}>${l || ' '}</button>`)}</div>
      <div className="hf-row" style=${{ marginTop: '7px' }}><button className="hf-btn solid" disabled=${!sel.length} onClick=${() => setChk(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { setSel(bad.slice()); setChk(true); }}>${ar ? 'ورّيني' : 'Show me'}</button>${chk && html`<span className="hf-score">${hit} / ${bad.length}</span>`}</div></div>`;
  }
  // class diagram: each class = [name, [attributes], [methods]]; the triangle is at the child, as the lecture draws it
  const Uml = ({ cls, inh }) => html`<div className="hf-oop6-uml hf-in">${cls.map(([n, a, m], i) => html`<${React.Fragment} key=${i}>${i > 0 && (inh ? html`<svg viewBox="0 0 24 34" aria-hidden="true"><path d="M12 0V16" stroke="currentColor" strokeWidth="1.8" /><path d="M12 16L3 33H21Z" fill="var(--paper)" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg>` : html`<i style=${{ height: '12px' }}></i>`)}<div><p className="n">${n}</p><p>${a.join('\n') || ' '}</p><p>${m.join('\n')}</p></div></${React.Fragment}>`)}</div>`;

  // the programs of this book (each one compiled with javac and run; the outputs and messages on the pages are the real ones)
  const C = {
    sal: ['class Customer', '{ public static double salary;', '  public static void main(String a[])', '  { Customer c1 = new Customer( );', '    c1.salary = 1000;', '    Customer c2 = new Customer( );', '    c2.salary = 2000;', '    System.out.println(c1.salary);', '    System.out.println(c2.salary);', '  }', '}'],
    cnt: ['class Student', '{ static int count = 0;', '  int id = 0;', '  Student( )', '  { count++; id++; }', '  public static void main(String a[])', '  { Student s1 = new Student( );', '    Student s2 = new Student( );', '    Student s3 = new Student( );', '    System.out.println(s3.count);', '    System.out.println(s3.id);', '  }', '}'],
    demo: ['class StaticDemo', '{ static int a = 42;', '  static int b = 99;', '  static void callme( )', '  { System.out.println("a = " + a); }', '}', 'class StaticByName', '{ public static void main(String x[])', '  { StaticDemo.callme( );', '    System.out.println("b = "', '      + StaticDemo.b);', '  }', '}'],
    wrong: ['class T', '{ int x = 5;', '  void show( )', '  { System.out.println(x); }', '  public static void main(String a[])', '  { show( ); }', '}'],
    use: ['class UseStatic', '{ static int a = 3;', '  static int b;', '  static void meth(int x)', '  { System.out.println("x = " + x);', '    System.out.println("a = " + a);', '    System.out.println("b = " + b); }', '  static', '  { System.out.println(', '      "Static block initialized.");', '    b = a * 4; }', '  public static void main(String z[])', '  { meth(42); }', '}'],
    cons: ['final int FILE_NEW = 1;', 'final int FILE_OPEN = 2;', 'final int FILE_SAVE = 3;', 'final int FILE_SAVEAS = 4;', 'final int FILE_QUIT = 5;'],
    fmeth: ['class A', '{ final void meth( )', '  { System.out.println(', '      "This is a final method."); }', '}', 'class B extends A', '{ void meth( )', '  { System.out.println("Illegal!"); }', '}'],
    fovl: ['class A', '{ final void meth( )', '  { System.out.println("no value"); }', '  final void meth(int i)', '  { System.out.println("int " + i); }', '  void meth(String s)', '  { System.out.println("text " + s); }', '}', 'class B extends A', '{ void meth(double d)', '  { System.out.println("double "', '      + d); }', '  public static void main(String x[])', '  { B b = new B( );', '    b.meth( );', '    b.meth(4);', '    b.meth("hi");', '    b.meth(2.5);', '  }', '}'],
    add: ['class T', '{ void add(int a)', '  { System.out.println("one: " + a); }', '  static void add(int a, int b)', '  { System.out.println("two: "', '      + (a + b)); }', '  public static void main(String x[])', '  { T.add(2, 3);', '    T t = new T( );', '    t.add(9);', '  }', '}'],
    abs: ['abstract class A', '{ abstract void callme( );', '  void callmetoo( )', '  { System.out.println(', '      "This is a concrete method."); }', '}', 'class B extends A', '{ void callme( )', '  { System.out.println("B\'s "', '    + "implementation of callme."); }', '}', 'class AbstractDemo', '{ public static void main(String x[])', '  { B b = new B( );', '    b.callme( );', '    b.callmetoo( );', '  }', '}'],
    per: ['package Pack;', 'public class Person', '{ private String name;', '  public double age;', '  Person( )', '  { name = "Rose"; age = 25; }', '  protected void printData( )', '  { System.out.println("Name: " + name', '      + "Age: " + age); }', '}'],
    cus: ['package Pack;', 'protected class Customer', '{ public static double salary;', '  public static void main(String a[])', '  { Person p1 = new Person ( );', '    p1.name="Jane";', '    System.out.println("age = "', '      + p1.age);', '    Customer c1=new Customer( );', '    c1.salary = 1000;', '    Customer c2=new Customer( );', '    c2.salary = 2000;', '    System.out.println("salary = "', '      + c1.salary);', '    System.out.println("salary = "', '      + c2.salary);', '  }', '}'],
    emp: ['package Pack;', 'final class Employee', '{ String name;', '  public double age;', '  protected void print_name( )', '  { System.out.println(name); }', '}', 'package Pack;          // second file', 'class Manager extends Employee', '{ public double salary;', '  @override', '  private void print_name( )', '  { System.out.println(name); }', '}'],
    par: ['package pack;', 'private class Parent', '{ private int x;', '  protected float y;', '  public double d;', '  abstract public void my_fun( )', '  { System.out.println(d); }', '}', 'package pack;          // second file', 'class Child extends Parent, Frame', '{ public final int z;', '  int test;', '  protected void my_fun( )', '  { System.out.println(z); }', '}'],
    parfix: ['abstract class Parent', '{ private int x; protected float y;', '  public double d;', '  abstract public void my_fun( );', '}', 'class Child extends Parent', '{ public final int z = 100; int test;', '  public void my_fun( )', '  { System.out.println(z); }', '}']
  };

  H.chapters.oop[6] = {
    title: 'static, final and overriding', kicker: 'Chapter 6', run: 'static, final, overriding',
    ar: { title: 'الـ static والـ final والـ overriding', kicker: 'الفصل 6', run: 'الـ static والـ final والـ overriding' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 6), arQ = ((window.AR && window.AR.oop && window.AR.oop.lectures && window.AR.oop.lectures[6]) || {}).quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without); text = a shorter wording when the code is already on the page before
      const find = (re, src) => lec.quiz.findIndex(x => re.test(strip(x.q) + ' @' + (x.src || '')) && !!x.src === src);
      const ask = (id, re, src, text) => { const i = find(re, src), q = lec.quiz[i]; return html`<${MCQ} id=${id} q=${text ? Object.assign({}, q, { q: text }) : q} why=${arQ[i]} />`; };
      const mq = (id, re, text) => ask(id, re, true, text), pq = (id, re) => ask(id, re, false), PQ = t('Practice questions', 'أسئلة تدريب');
      const tf = (id, res) => html`<${TrueFalse} id=${id} qs=${res.map(re => { const i = find(re, true); return [lec.quiz[i], arQ[i]]; })} />`;
      const qk = (id, res) => html`<${Quick} id=${id} qs=${res.map(re => { const i = find(re, true); return [lec.quiz[i], arQ[i]]; })} />`;
      // part menu: names of the notes sections
      const SEC = A ? ["الـ static والـ final والـ abstract: مش بيتحكموا في الوصول", "الـ static: ذاكرة مشتركة، وليه main معمولة static", "مثال الـ salary: قيمة واحدة للكل", "الـ static methods والـ static block (من الكتاب)", "الـ final attributes: ثوابت", "الـ final methods والـ final classes", "الـ overriding مع الـ access modifiers", "سؤال: اكتب كل طرق الـ override الممكنة", "الـ static مع الـ overriding والـ overloading", "الـ abstract باختصار", "الأخطاء المزروعة من المحاضرة دي", "محلولة من الدكاترة: Person و Customer", "تدريب 5: abstract و final وأبين"]
        : ["static, final, abstract: modifiers that do not control access", "static: shared memory, and why main is static", "The salary example: one shared value", "Static methods and the static block (book)", "final attributes: constants", "final methods and final classes", "Overriding with respect to access modifiers", "\"Show all possible ways to override the method\"", "static with overriding and overloading", "abstract in short", "Planted errors of this lecture", "Solved by the doctors: Person and Customer (Revision sheet, Essay 16)", "Practice code 5: abstract, final and two parents"];
      let secWas = -1;
      const page = (el, sec) => { const go = typeof sec === 'number' && sec !== secWas && (sec > 0 || secWas < 0); if (go) secWas = sec; return { el, sec: typeof sec === 'number' ? (go ? SEC[sec] : undefined) : sec }; };
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const Q = s => html`<p className="hf-oop6-q">${T(s)}</p>`;
      const OL = ({ items, from = 1 }) => html`<ol className="hf-oop6-ol hf-in">${items.map((x, i) => html`<li key=${i}><i>${i + from}</i>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows, yn }) => html`<div className=${'hf-oop6-tb hf-in' + (yn ? ' yn' : '')} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Code = ({ lines, f }) => html`<div className="hf-oop6-c">${f && html`<small>${f}</small>`}<${K.Code} lines=${lines} /></div>`;
      const Two = ({ a, b }) => html`<div className="hf-oop6-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      const out = t('Output', 'الناتج'), jc = t('javac answers', 'رد الـ compiler'), F1 = t('First file', 'الملف الأول'), F2 = t('Second file', 'الملف التاني');
      const ERC = [t('Error', 'الغلط'), t('Reason', 'السبب'), t('Correction', 'التصحيح')];
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          ${S('You need one line from Chapter 5. Say it without looking:', 'محتاج سطر واحد من الفصل 5. قوله من غير ما تبص:')}
          <${Reveal} id="r-line" label=${t('From the narrowest to the widest', 'من الأضيق للأوسع')}><${Scr} out=${['private → default → protected → public']} note=${t('Chapter 5', 'الفصل 5')} /></${Reveal}>
          <${Box} kind="brain">${S('A family shares <b>one</b> water tank, but each person has <b>his own</b> glass. Somebody drinks from the tank. Who notices? Somebody drinks from his glass. Who notices? (Our analogy.)', 'العيلة ليها <b>خزان مية واحد</b>، وكل واحد ليه <b>الكوباية بتاعته</b>. لو حد خد من الخزان مين هيلاحظ؟ ولو شرب من كوبايته مين هيلاحظ؟ (تشبيه من عندنا)')}</${Box}>
          <${P} small=${true}>${X('The tank is <b>static</b>. The glass is a normal attribute. Keep this picture for the salary example.', 'الخزان هو الـ <b>static</b>، والكوباية هي الـ attribute العادي. خلي الصورة دي معاك لحد مثال الـ salary.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Write the output on paper</b> before you open it.', '<b>اكتب الناتج على ورقة</b> قبل ما تفتحه.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('True, but not on the slides, or the slide has a mistake.', 'معلومة صح بس مش في السلايدز، أو السلايد فيه غلطة.')}</span></div>
          </div>`, 0),

        page(html`
          <div className="hf-open"><div className="hf-chap"><span className="n">6</span><span className="t">${t('static, final, overriding', 'الـ static والـ final والـ overriding')}</span></div></div>
          <${H1}>${t('One for all, and never again', 'واحدة للكل، وممنوع التغيير')}</${H1}>
          <${Talk} who="dev">${t('I stored 1000 in c1 and 2000 in c2. It printed 2000 twice!', 'خزّنت 1000 في c1 و 2000 في c2، وطبع 2000 مرتين!')}</${Talk}>
          <${Talk} who="mem" flip=${true}>${t('You wrote static. I keep one place for all of you.', 'إنت كاتب static. أنا عندي مكان واحد ليكم كلكم.')}</${Talk}>
          <${Box} kind="exam" title=${t('Why this chapter pays', 'الفصل ده بيجيب درجات')}>${S('static, final and "which method can override which" came in <b>every final we have</b>. With the midterms: 21 short questions, and two full codes.', 'الـ static والـ final وسؤال "مين يعمل override لمين" موجودين في <b>كل فاينل معانا</b>. ومع الـ midterms: 21 سؤال قصير، وكودين كاملين.')}</${Box}>`, 0),

        page(html`
          <${H2}>${t('Three words that lock no door', 'تلات كلمات مش بيقفلوا أبواب')}</${H2}>
          <${TB} cols="80px 92px 1fr" rows=${A ? [['الكلمة', 'قبل', 'بتعمل إيه'], ['<code>static</code>', 'الـ methods والـ attributes', 'مكان واحد مشترك في الذاكرة لكل الـ objects، وبتستخدم من غير object'], ['<code>final</code>', 'الـ attributes والـ methods والـ classes', 'قيمة ثابتة، ومفيش overriding، ومفيش inheritance'], ['<code>abstract</code>', 'الـ methods والـ classes', 'الـ method من غير body، والـ class مفيش منه object']] : [['Word', 'Given to', 'What it does'], ['<code>static</code>', 'methods, attributes', 'one shared memory location for all objects; used without an object'], ['<code>final</code>', 'attributes, methods, classes', 'constant value; no overriding; no inheritance'], ['<code>abstract</code>', 'methods, classes', 'a method without a body; a class that cannot be instantiated']]} />
          <${Box} kind="watch" title=${t('Two names for them', 'ليهم اسمين')}>${S('The slides say "static <b>access modifier</b>" and "final <b>access modifier</b>". The book says <b>non-access modifiers</b>, because they do not decide who can see the member. If an exam asks about "access modifiers to a class", final counts as allowed and static does not.', 'السلايدز بتقول عليهم <b>access modifiers</b>، والكتاب بيقول <b>non-access modifiers</b> لأنهم مش بيحددوا مين يشوف. لو الامتحان سأل عن الـ access modifiers بتاعة الـ class، الـ final محسوبة مسموحة والـ static لأ.')}</${Box}>`, 0),

        page(html`
          <${H3}>${t('They can stand together (book)', 'ينفع يتجمعوا مع بعض (من الكتاب)')}</${H3}>
          <${Code} lines=${['private boolean myFlag;', 'static final double weeks = 9.5;', 'protected static final', '    int BOXWIDTH = 42;']} />
          ${S('A modifier comes before the rest of the statement. The book also lists <b>synchronized</b> and <b>volatile</b>, used for threads.', 'الـ modifier بيتكتب في الأول قبل باقي السطر. والكتاب بيذكر كمان <b>synchronized</b> و <b>volatile</b>، ودول للـ threads.')}
          <${Box} kind="exam">${qk('q-cls', [/^All of the following can be access modifiers to a class except/])}</${Box}>`, 0),

        page(html`
          <${H2}>${t('static: one place in memory', 'الـ static: مكان واحد في الذاكرة')}</${H2}>
          <${Def}>${X('The <b>static</b> access modifier gives a <b>shared memory location to all objects</b>. It is given to <b>methods</b> and <b>attributes</b>.', 'الـ <b>static</b> بتدي <b>مكان مشترك في الذاكرة لكل الـ objects</b>. وبتتكتب قبل الـ <b>methods</b> والـ <b>attributes</b>.')}</${Def}>
          <${Scr} err=${true} out=${['static class Person{ }', 'modifier static not allowed here']} note=${jc} />
          ${S('From the book: static instance variables are, essentially, <b>global variables</b>. When objects are declared, <b>no copy</b> of a static variable is made; all instances share the same one.', 'من الكتاب: المتغير الـ static زي <b>global variable</b>. لما تعمل objects <b>مفيش نسخة</b> جديدة منه، كلهم شايفين نفس المتغير.')}
          <${Hand}>${t('normal attribute: one per object. static: one per class', 'العادي: واحد لكل object. الـ static: واحد للـ class كله')}</${Hand}>`, 1),

        page(html`
          <${H2}>${t('Why is main static?', 'ليه الـ main معمولة static؟')}</${H2}>
          <${Def}>${X('The main method is static because it can be called <b>without the creation of an object</b>, or <b>before the creation of an object</b> of the class.', 'الـ main معمولة static لأنها بتتنده <b>من غير ما نعمل object</b>، أو <b>قبل ما أي object يتعمل</b> من الـ class.')}</${Def}>
          <${Code} lines=${['public static void main(', '    String args[ ])']} />
          <${TB} cols="70px 1fr" rows=${A ? [['الكلمة', 'ليه؟'], ['<code>public</code>', 'عشان Java تندهها من بره الـ class'], ['<code>static</code>', 'عشان مش محتاجة object'], ['<code>void</code>', 'ده <b>return type</b>، مش modifier'], ['<code>final</code>', 'ممكن تتزود: بيعمل compile وبيشتغل']] : [['Word', 'Why'], ['<code>public</code>', 'Java can call it from outside the class'], ['<code>static</code>', 'no object is needed'], ['<code>void</code>', 'its <b>return type</b>, not a modifier'], ['<code>final</code>', 'may be added: it compiles and runs']]} />
          ${S('The slide says the compiler calls main. Really it is the Java interpreter that runs it ‡.', 'السلايد بيقول الـ compiler هو اللي بينده الـ main. الحقيقة إن الـ interpreter هو اللي بيشغلها ‡.')}`, 1),

        page(html`
          <${Box} kind="exam">${qk('q-main1', [/^main method is static because main method/, /^main method is static because @/])}</${Box}>
          <${Hand}>${t('two papers, one reason', 'امتحانين، وسبب واحد')}</${Hand}>`, 1),

        page(html`
          <${Box} kind="exam">${qk('q-main2', [/^main method in java must be.*Form A/, /^main method in java must be.*Form B/])}</${Box}>
          <${Hand} red=${true}>${t('read all the options before you choose "public"', 'اقرا كل الاختيارات قبل ما تختار public')}</${Hand}>`, 1),

        page(html`
          <${Box} kind="exam">${qk('q-main3', [/^All of the following can be access modifiers to a main method/, /^No object is needed to call the main method/])}</${Box}>
          <${Talk} who="lens">${t('"except" questions: find the word that is not of the same family. void is a type.', 'أسئلة except: دوّر على الكلمة اللي مش من نفس العيلة. الـ void نوع.')}</${Talk}>`, 1),

        page(html`
          <${H2}>${t('The salary example', 'مثال الـ salary')}</${H2}>
          <${Code} lines=${C.sal} />
          <${Box} kind="brain">${S('Two objects, two stores. What are the two printed lines?', 'اتنين objects، ومرتين تخزين. السطرين اللي هيتطبعوا إيه؟')}
            <${Reveal} id="r-sal"><${Scr} out=${['2000.0', '2000.0']} note=${out} /><${Gap} />${S('c1 and c2 share <b>one memory location</b>, so the last value stored is the value of both.', 'الـ c1 والـ c2 بيبصوا على <b>مكان واحد</b>، فآخر قيمة اتخزنت هي قيمة الاتنين.')}</${Reveal}></${Box}>
          <${Hand}>${t('this is the core of a real exam code', 'ده قلب كود جه في الامتحان')}</${Hand}>`, 2),

        page(html`<${Fig} name="oo-salary" head=${t('With static, and without it', 'بالـ static، ومن غيرها')} />`, 2),

        page(html`
          <${H3}>${t('The same thing as a table', 'نفس الكلام في جدول')}</${H3}>
          <${TB} cols="1.1fr 1fr 1fr" rows=${[[t('After', 'بعد السطر'), t('static: c1 / c2', 'مع static:<br>c1 / c2'), t('not static: c1 / c2', 'من غيرها:<br>c1 / c2')], ['<code>c1.salary = 1000;</code>', t('1000.0 (shared)', '<bdi dir="ltr">1000.0</bdi> مشتركة'), t('1000.0 / (no c2 yet)', '<bdi dir="ltr">1000.0</bdi> ولسه مفيش c2')], ['<code>c2 = new Customer( );</code>', '1000.0 / 1000.0', '1000.0 / 0.0'], ['<code>c2.salary = 2000;</code>', '<b>2000.0 / 2000.0</b>', '<b>1000.0 / 2000.0</b>']]} />
          ${S('Delete the word static and run again: <b>1000.0</b> then <b>2000.0</b>, because now each object has its own salary.', 'امسح كلمة static وشغّل تاني: هيطلع <b><bdi dir="ltr">1000.0</bdi></b> وبعدها <b><bdi dir="ltr">2000.0</bdi></b>، لأن كل object بقى ليه salary بتاعته.')}
          <${Box} kind="watch">${S('Before you write any output, look for the word <b>static</b> in front of the attribute.', 'قبل ما تكتب أي ناتج، دوّر على كلمة <b>static</b> قبل الـ attribute.')}</${Box}>`, 2),

        page(html`
          <${H2}>${t('Counting objects', 'عد الـ objects')}</${H2}>
          <${Code} lines=${C.cnt} />
          <${Reveal} id="r-cnt"><${Scr} out=${['3', '1']} note=${out} /><${Gap} />${S('<b>count</b> is shared, so three constructors made it 3. Each object has its own <b>id</b>, increased once: 1.', 'الـ <b>count</b> مشتركة، فالـ constructor اشتغل 3 مرات ووصلها 3. أما الـ <b>id</b> فكل object ليه واحدة وزادت مرة واحدة: 1.')}</${Reveal}>`, 2),

        page(html`<${Fig} name="oo-counter" head=${t('Make objects and watch both counters', 'اعمل objects وراقب العدادين')} />`, 2),

        page(html`
          <${H2}>${t('Calling without an object', 'نداء من غير object')}</${H2}>
          ${S('A static member can be accessed <b>before any objects of its class are created</b>. From outside, use the <b>class name</b>: <code>classname.method( )</code> and <code>classname.variable</code>.', 'الـ static بيتستخدم <b>قبل ما أي object يتعمل</b>. ومن بره استخدم <b>اسم الـ class</b>:<span class="ltr"><code>classname.method( )</code></span><span class="ltr"><code>classname.variable</code></span>')}
          <${Code} lines=${C.demo} />
          <${Scr} out=${['a = 42', 'b = 99']} note=${out} />
          <${Hand}>${t('look: no "new" anywhere', 'بص: مفيش كلمة new في الكود كله')}</${Hand}>`, 3),

        page(html`
          <${H3}>${t('Three restrictions of static methods', 'تلات قيود على الـ static methods')}</${H3}>
          <${OL} items=${A ? ['تنده <b>static methods</b> بس.', 'تستخدم <b>static data</b> بس.', 'مينفعش تستخدم <code>this</code> أو <code>super</code> بأي شكل.'] : ['They can only call other <b>static methods</b>.', 'They must only access <b>static data</b>.', 'They cannot refer to <code>this</code> or <code>super</code> in any way.']} />
          <${Code} lines=${C.wrong} />
          <${Scr} err=${true} out=${['non-static method show( ) cannot be referenced from a static context']} note=${jc} />
          ${S('Correction: <code>T t = new T( ); t.show( );</code> It prints <b>5</b>. The rules are about direct use: with an object a static method can use everything ‡.', 'التصحيح: اعمل object، وهيطبع <b>5</b>:<span class="ltr"><code>T t = new T( ); t.show( );</code></span>القيود دي على الاستخدام المباشر، لكن مع object ينفع أي حاجة ‡.')}`, 3),

        page(html`
          <${H2}>${t('The static block (book)', 'الـ static block (من الكتاب)')}</${H2}>
          ${S('Need computation to initialize static variables? Declare a <b>static block</b>. It is executed <b>exactly once</b>, when the class is first loaded.', 'محتاج تحسب حاجة عشان تدي قيمة لـ static variable؟ اعمل <b>static block</b>. بيتنفذ <b>مرة واحدة بس</b>، أول ما الـ class يتحمّل.')}
          <${Code} lines=${C.use} />
          <${Hand}>${t('which line is printed first?', 'أنهي سطر هيتطبع الأول؟')}</${Hand}>`, 3),

        page(html`
          <${Box} kind="exam">${mq('x-use', /^In the book example, what is the first line of the output/, 'In the program on the page before, what is the <b>first</b> line of the output?')}</${Box}>
          <${Reveal} id="r-use" label=${t('Show the whole output', 'ورّيني الناتج كله')}><${Scr} out=${['Static block initialized.', 'x = 42', 'a = 3', 'b = 12']} note=${out} /></${Reveal}>`, 3),

        page(html`<${Fig} name="oo-staticorder" head=${t('The order, step by step', 'الترتيب خطوة خطوة')} />`, 3),

        page(html`
          <${H2}>${t('final attribute: a constant', 'الـ final attribute: ثابت')}</${H2}>
          <${Def}>${X('The <b>final</b> access modifier causes the attribute to have a <b>constant value</b>. final attributes <b>must be initialized</b> and <b>can not be modified</b>.', 'الـ <b>final</b> بتخلي الـ attribute ليه <b>قيمة ثابتة</b>. الـ final attributes <b>لازم تاخد قيمة</b>، و<b>مينفعش تتغير</b>.')}</${Def}>
          <${TB} cols="1.15fr 1fr" rows=${[[t('Code', 'الكود'), t('Result', 'النتيجة')], ['<code>final int x = 100;</code>', t('Correct', 'صح')], ['<code>final int x;</code>', t('Error: x is not initialized', 'خطأ: ماخدتش قيمة')], ['<code>final int x = 30; x = 50;</code>', t('Error: cannot assign a value to final variable x', 'خطأ: مينفعش تتغير')]]} />
          <${Box} kind="watch">${S('Real Java also accepts <code>final int x;</code> if every constructor gives x its value once ‡. The course\'s rule, and the exam answer: <b>initialize it when it is declared</b>.', 'لغة Java بتقبل <code>final int x;</code> لو كل constructor إدّاها قيمة مرة واحدة ‡. بس قاعدة المادة وإجابة الامتحان: <b>ادّيها قيمة في نفس السطر</b>.')}</${Box}>`, 4),

        page(html`
          <${Box} kind="exam">${qk('q-fin1', [/^What happens with the attribute declaration final int x.*Midterm/, /^final attributes must be initialized/])}</${Box}>
          <${Hand} red=${true}>${t('never "initializes x to zero": final gets no default', 'عمرها ما تبقى صفر: الـ final ملهاش قيمة افتراضية')}</${Hand}>`, 4),

        page(html`
          <${Box} kind="exam">${qk('q-fin2', [/^What happens with the attribute declaration final int x.*@Exam/])}</${Box}>
          <${H3}>${t('Constants of the book', 'ثوابت من الكتاب')}</${H3}>
          <${Code} lines=${C.cons} />
          ${S('The rest of the program can use them without fear that a value has been changed. Constants are usually written in <b>capital letters</b>.', 'باقي البرنامج يستخدمها وهو مطمن إن محدش غيّرها. والثوابت غالبًا بتتكتب <b>حروف كبيرة</b>.')}`, 4),

        page(html`
          <${H2}>${t('final method: closed for overriding', 'الـ final method: مقفولة على الـ override')}</${H2}>
          <${Def}>${X('final methods <b>can not be overridden</b>, but <b>can be overloaded</b> by final or non-final methods.', 'الـ final methods <b>مينفعش يتعملها override</b>، لكن <b>ينفع overloading</b> بـ final أو من غير.')}</${Def}>
          <${Code} lines=${C.fmeth} />
          <${Hand}>${t('what happens with this one?', 'الكود ده هيعمل إيه؟')}</${Hand}>`, 5),

        page(html`
          <${Box} kind="exam">${mq('x-fm', /^What happens with the book example below/, 'What happens with the code on the page before?')}</${Box}>
          <${Reveal} id="r-fm" label=${t('What does javac say?', 'رد الـ compiler؟')}><${Scr} err=${true} out=${['meth( ) in B cannot override meth( ) in A', 'overridden method is final']} note=${jc} /></${Reveal}>`, 5),

        page(html`
          <${H3}>${t('Overloading a final method works', 'الـ overloading مع final شغال')}</${H3}>
          <${Code} lines=${C.fovl} />
          <${Hand}>${t('different parameters = different methods', 'الـ parameters مختلفة، يبقى methods مختلفة')}</${Hand}>`, 5),

        page(html`
          <${Scr} out=${['no value', 'int 4', 'text hi', 'double 2.5']} note=${out} />
          <${Box} kind="exam">${tf('tf-fin', [/^final methods must be overridden by final methods only/, /^final methods can be overloaded by final and non-final/])}</${Box}>
          <${Hand} red=${true}>${t('one letter changes the answer: overRIDDEN, overLOADED', 'بص على الكلمة كويس: overridden ولا overloaded')}</${Hand}>`, 5),

        page(html`
          <${H2}>${t('final class: no children', 'الـ final class: من غير أبناء')}</${H2}>
          <${Code} lines=${['final class A', '{ }', 'class B extends A   // ERROR', '{ }']} />
          <${Scr} err=${true} out=${['cannot inherit from final A']} note=${jc} />
          <${UL} items=${A ? ['الـ final classes <b>مينفعش تتورث</b>.', 'الـ class نفسه بيعمل compile، وتعمل منه objects عادي. المرفوض هو <code>extends</code> بس.', 'من الكتاب: كل الـ <b>methods</b> بتاعته بتبقى final لوحدها.', 'مينفعش class يبقى <b>abstract و final</b> مع بعض: الـ abstract معتمد على أبنائه.'] : ['final classes <b>can NOT be inherited</b>.', 'The class still compiles, and you can create objects from it. Only <code>extends</code> is refused.', 'Book: all of its <b>methods</b> are implicitly final too.', 'A class both <b>abstract and final</b> is illegal: an abstract class relies upon its subclasses.']} />
          <${Hand}>${t('final: value, method, class. Always "the last version"', 'كلمة final يعني دي آخر نسخة')}</${Hand}>`, 5),

        page(html`
          <${Box} kind="exam">${qk('q-fc1', [/^The following class cannot be extended/, /^What is the result of the declaration final class Person/])}</${Box}>`, 5),

        page(html`
          <${Box} kind="exam">${qk('q-fc2', [/^The following class can be extended/, /^Classes can never be final/])}</${Box}>
          ${S('Here <code>default class Parent{ }</code> means a class with <b>no modifier</b>. The word default is not really typed.', 'هنا <code>default class Parent{ }</code> مقصود بيها class <b>من غير modifier</b>. الكلمة نفسها مش بتتكتب.')}`, 5),

        page(html`<${Fig} name="oo-final" head=${t('Guess, then compile', 'خمّن، وبعدها جرّب')} />`, 5),

        page(html`
          <${H3}>${t('Early and late binding (book)', 'الـ early والـ late binding (من الكتاب)')}</${H3}>
          <${Two} a=${[t('Early binding', 'الـ early binding'), t('The call is resolved at <b>compile time</b>. Possible for <b>final</b> methods, because there is only one version.', 'النداء بيتحدد وقت الـ <b>compile</b>. ينفع مع الـ <b>final</b> methods لأن فيه نسخة واحدة.')]} b=${[t('Late binding', 'الـ late binding'), t('The call is resolved at <b>run time</b>. This is how <b>normal</b> calls work.', 'النداء بيتحدد وقت <b>التشغيل</b>. ودي طريقة النداءات <b>العادية</b>.')]} />
          ${S('That is why final methods can give a <b>performance enhancement</b>.', 'عشان كده الـ final methods ممكن تدّي <b>أداء أحسن</b>.')}
          <${Talk} who="compiler">${t('A obj = new B( ); I check only the type of the variable: does A have this method?', html`أنا ببص على نوع المتغير بس. هل الأب عنده الـ method دي؟<span className="ltr"><code>A obj = new B( );</code></span>`)}</${Talk}>
          <${Talk} who="interp" flip=${true}>${t('And I look at the object that is really there. It is a B, so B\'s version runs.', 'وأنا ببص على الـ object اللي موجود فعلًا. ده ابن، يبقى نسخة الابن هي اللي تشتغل.')}</${Talk}>`, 5),

        page(html`<${Fig} name="oo-binding" head=${t('Type of the variable, type of the object', 'نوع المتغير ونوع الـ object')} />`, 5),

        page(html`
          <${H2}>${t('Overriding: only to the right', 'الـ overriding: لليمين بس')}</${H2}>
          <${Scr} out=${['private → default → protected → public']} note=${t('The line of Chapter 5', 'سطر الفصل 5')} />
          ${S('The child may keep the <b>same</b> access or move to the <b>right</b> (wider). It may never move to the left (narrower).', 'الابن يسيب <b>نفس</b> الـ access أو يتحرك <b>لليمين</b> (أوسع). ومينفعش أبدًا يتحرك للشمال (أضيق).')}
          <${TB} cols="92px 1fr 84px" rows=${A ? [['في الأب', 'الابن يكتب', 'مرفوض'], ['<code>private</code>', 'الأربعة (قاعدة السلايد)', 'مفيش'], ['<code>default</code>', '<bdi dir="ltr">default, protected, public</bdi>', 'private'], ['<code>protected</code>', '<bdi dir="ltr">protected, public</bdi>', 'private, default'], ['<code>public</code>', 'الـ public بس', 'التلاتة التانيين']] : [['Parent', 'Child may write', 'Refused'], ['<code>private</code>', 'private, default, protected, public (slide rule)', 'nothing'], ['<code>default</code>', 'default, protected, public', 'private'], ['<code>protected</code>', 'protected, public', 'private, default'], ['<code>public</code>', 'public only', 'the other three']]} />
          <${Hand}>${t('a child may open more, never close', 'الابن يفتح أكتر، عمره ما يقفل')}</${Hand}>`, 6),

        page(html`<${Fig} name="oo-override16" head=${t('All 16 combinations. Guess first', 'الـ 16 احتمال. خمّن الأول')} />`, 6),

        page(html`
          <${H3}>${t('What the compiler says when you narrow', 'رد الـ compiler لما تضيّق')}</${H3}>
          <${Scr} err=${true} out=${['print( ) in Child cannot override print( ) in Parent', 'attempting to assign weaker access privileges; was protected']} note=${jc} />
          <${Box} kind="watch" title=${t('Leaving the word out is not neutral', 'لو نسيت الكلمة، ده مش محايد')}>${S('Parent: <code>protected void print( )</code>. Child: <code>void print( )</code>. The child is <b>default</b>, which is narrower: <b>error</b>.', 'الأب كاتب <code>protected void print( )</code> والابن كاتب <code>void print( )</code>. الابن كده <b>default</b>، وده أضيق: <b>error</b>.')}</${Box}>
          <${Box} kind="exam">${tf('tf-pubo', [/^public modifier can be overridden only by public/])}</${Box}>`, 6),

        page(html`
          <${H3}>${t('The strange first row: private', 'أول صف غريب: الـ private')}</${H3}>
          <${Two} a=${[t('In the exam', 'في الامتحان'), t('private can be overridden by <b>all four</b> (the slide).', 'الـ private يتعملها override <b>بالأربعة</b> (السلايد).')]} b=${[t('In real Java ‡', 'في Java الحقيقية ‡'), t('A private method is not inherited. The child\'s method is a <b>new</b> one; <code>@Override</code> above it is refused.', 'الـ private method مش بتتورث. اللي في الابن method <b>جديدة</b>، و <code>@Override</code> فوقها بيترفض.')]} />
          <${H3}>${t('The book\'s rules', 'قواعد الكتاب')}</${H3}>
          <${UL} items=${A ? ['الـ public في الأب لازم تبقى <b>public</b> في كل الأبناء.', 'الـ protected في الأب تبقى <b>protected أو public</b>، ومينفعش private.', 'الـ private methods مش بتتورث أصلًا، فملهاش قاعدة.'] : ['public in a superclass must be <b>public</b> in all subclasses.', 'protected must be <b>protected or public</b> in subclasses, it cannot be private.', 'private methods are not inherited at all, so there is no rule for them.']} />
          <${Box} kind="watch">${S('One line of the book is wrong: it says a method with no modifier "can be declared more private in subclasses". default to private does not compile ‡.', 'سطر واحد في الكتاب غلط: بيقول إن الـ method اللي من غير modifier ممكن تبقى أضيق في الابن. من default لـ private مش بيعمل compile ‡.')}</${Box}>`, 6),

        page(html`
          <${Box} kind="exam">${qk('q-ov', [/^In a child class, the method int mine/])}</${Box}>
          <${Hand}>${t('no word in the parent = default = three ways', 'من غير كلمة في الأب يعني default، يعني تلات طرق')}</${Hand}>
          <${Talk} who="dev">${t('int mine( ) has no modifier at all. Where do I start on the line?', 'الـ method دي من غير أي modifier. أبدأ منين على السطر؟')}</${Talk}>
          <${Talk} who="compiler" flip=${true}>${t('At default. Everything from default to the right is allowed.', 'من default. وكل اللي على يمينها مسموح.')}</${Talk}>`, 6),

        page(html`
          <${Box} kind="exam">${qk('q-ov2', [/^In a child class, the method protected void method/])}</${Box}>
          <${Reveal} id="r-ov2" label=${t('Why is the first option there?', 'أول اختيار موجود ليه؟')}>${S('It is a trap. <code>method(int i)</code> has different parameters, so it does <b>not</b> override <code>method( )</code>: it is <b>overloading</b>.', 'ده فخ. الـ <code>method(int i)</code> الـ parameters بتاعتها مختلفة، فهي <b>مش</b> override، دي <b>overloading</b>.')}</${Reveal}>
          <${Hand} red=${true}>${t('new parameters = a new method', 'الـ parameters اتغيرت، يبقى method جديدة')}</${Hand}>`, 6),

        page(html`
          <${H2}>${t('"Show all possible ways"', 'سؤال "اكتب كل الطرق الممكنة"')}</${H2}>
          ${S('Keep the <b>same name, same parameters, same return type</b>. Change only the access modifier. Write one line for each allowed level.', 'سيب <b>الاسم والـ parameters والـ return type</b> زي ما هم، وغيّر الـ modifier بس. واكتب سطر لكل مستوى مسموح.')}
          <${TB} cols="1.05fr 1.5fr 34px" rows=${[[t('Parent', 'الأب'), t('All ways in the child', 'كل الطرق في الابن'), t('No.', 'كام')], ['<code>void def_method( ) { }</code>', '<code>void def_method( ) { }</code><br><code>protected void def_method( ) { }</code><br><code>public void def_method( ) { }</code>', '3'], ['<code>protected void printData( ) { }</code>', '<code>protected void printData( ) { }</code><br><code>public void printData( ) { }</code>', '2'], ['<code>public void show( ) { }</code>', '<code>public void show( ) { }</code>', '1'], ['<code>final void meth( ) { }</code>', t('none', 'مفيش'), '0']]} />
          <${Hand}>${t('default 3, protected 2, public 1, final 0', 'الـ default تلاتة، والـ protected اتنين، والـ public واحد')}</${Hand}>`, 7),

        page(html`
          <${Box} kind="pencil">${S('How many ways can the child override it?', 'الابن يقدر يعملها override بكام طريقة؟')}</${Box}>
          <${Sort} id="s-ways" bins=${[['0', '0'], ['1', '1'], ['2', '2'], ['3', '3']]} items=${[['<code>int mine( )</code>', 3], ['<code>public int size( )</code>', 1], ['<code>protected void method( )</code>', 2], ['<code>final void stop( )</code>', 0], ['<code>void go(int a)</code>', 3], ['<code>public final void end( )</code>', 0]]} />
          <${Hand}>${t('look for final first', 'دوّر على final الأول')}</${Hand}>`, 7),

        page(html`
          <${H2}>${t('static meets overriding', 'الـ static مع الـ overriding')}</${H2}>
          <${TB} cols="1fr 1fr 1.5fr" rows=${A ? [['الأب', 'الابن', 'النتيجة'], ['static', 'static', '<b>مقبول</b>'], ['non-static', 'non-static', '<b>مقبول</b>'], ['static', 'non-static', '<bdi dir="ltr">overridden method is static</bdi>'], ['non-static', 'static', '<bdi dir="ltr">overriding method is static</bdi>']] : [['Parent', 'Child', 'Result'], ['static', 'static', '<b>accepted</b>'], ['non-static', 'non-static', '<b>accepted</b>'], ['static', 'non-static', 'error: overridden method is static'], ['non-static', 'static', 'error: overriding method is static']]} />
          ${S('static by static only, non static by non-static only. Java\'s own name for static by static is <b>hiding</b> ‡; in the exam use the slides\' word, overridden.', 'الـ static بـ static بس، والعادية بعادية بس. لغة Java بتسمي الأولى <b>hiding</b> ‡، بس في الامتحان استخدم كلمة السلايدز: overridden.')}
          <${Hand}>${t('both the same, or no compile', 'زي بعض، يا إما مفيش compile')}</${Hand}>`, 8),

        page(html`
          <${Box} kind="exam">${tf('tf-st', [/^static methods can be overridden by static or non-static/, /^static methods can be overridden by static and non-static/])}</${Box}>
          <${Talk} who="lens">${t('"or" in one paper, "and" in the other. The answer did not change.', 'مرة or ومرة and. والإجابة هي هي.')}</${Talk}>`, 8),

        page(html`
          <${H3}>${t('In overloading, mixing is allowed', 'في الـ overloading الخلط مسموح')}</${H3}>
          ${S('Method overloading of non static methods can be done by static methods and vice versa: the parameters differ anyway.', 'الـ overloading لـ non static method ينفع بـ static method، والعكس: الـ parameters مختلفة أصلًا.')}
          <${Code} lines=${C.add} />
          <${Scr} out=${['two: 5', 'one: 9']} note=${out} />
          ${S('<code>T.add(2, 3)</code> needs no object. <code>add(int a)</code> is not static, so it is called with t.', 'النداء <code>T.add(2, 3)</code> مش محتاج object. أما <code>add(int a)</code> فمش static، فاتندهت بـ t.')}`, 8),

        page(html`<${Fig} name="oo-spotter" head=${t('Ten pairs: overriding, overloading or error?', 'عشر أزواج: override ولا overload ولا error؟')} />`, 8),

        page(html`
          <${Fireside} sub=${t('Overriding and Overloading argue about the rules', 'الـ overriding والـ overloading بيتخانقوا على القواعد')} />
          <${Chat} names=${A ? ['الـ overriding', 'الـ overloading'] : ['Overriding', 'Overloading']} lines=${A ? [[0, 'أنا بكتب نفس الـ method تاني في الابن.'], [1, 'وأنا نفس الاسم، بس parameters تانية.'], [0, 'لازم آخد بالي: مش أضيق من الأب، ومش final، والـ static زي بعض.'], [1, 'أنا ولا حاجة من دي بتقيدني.'], [0, 'عشان إنت method جديدة. أنا باخد مكان واحدة موجودة.']] : [[0, 'I write the same method again in the child.'], [1, 'I keep the name and change the parameters.'], [0, 'I must be careful: not narrower, never over final, and static with static only.'], [1, 'None of these rules stops me.'], [0, 'Because you are a new method. I take the place of an old one.']]} />
          <${Hand}>${t('look at the parameters first', 'بص على الـ parameters الأول')}</${Hand}>`, 8),

        page(html`
          <${H2}>${t('abstract in short', 'الـ abstract باختصار')}</${H2}>
          <${Two} a=${[t('abstract class', 'الـ abstract class'), t('<b>Cannot be instantiated.</b> Its fields, methods and constructors still exist and are used through a subclass.', '<b>مينفعش تعمل منه object.</b> الـ fields والـ methods والـ constructors موجودين، وبيتستخدموا من الابن.')]} b=${[t('abstract method', 'الـ abstract method'), t('A signature but <b>no body</b>: a semicolon, not curly braces.', 'سطر التعريف بس، <b>من غير body</b>: بيخلص بـ semicolon مش أقواس.')]} />
          <${Code} lines=${['abstract public void my_fun( );']} />
          <${H3}>${t('Two results', 'نتيجتين')}</${H3}>
          <${OL} items=${A ? ['الـ class اللي فيه abstract method لازم يبقى <b>abstract هو كمان</b>.', 'الابن لازم يعمل <b>override</b> للـ abstract method، أو يبقى <b>abstract</b> هو كمان.'] : ['A class that contains an abstract method must be declared <b>abstract as well</b>.', 'A child class must <b>override</b> the abstract method, or declare itself <b>abstract</b>.']} />
          <${Scr} err=${true} out=${['new A( ):  A is abstract; cannot be instantiated']} note=${jc} />`, 9),

        page(html`
          <${H3}>${t('Example of the book', 'مثال الكتاب')}</${H3}>
          <${Code} lines=${C.abs} />
          <${Reveal} id="r-abs"><${Scr} out=${["B's implementation of callme.", 'This is a concrete method.']} note=${out} /></${Reveal}>
          ${S('Concrete methods are still allowed in abstract classes. The full topic continues with interfaces in Lecture 7.', 'الـ methods العادية مسموحة جوه الـ abstract class. والموضوع بيكمل مع الـ interfaces في المحاضرة 7.')}`, 9),

        page(html`<${Fig} name="oo-contract" head=${t('Sign the contract, or stay abstract', 'نفّذ العقد، أو افضل abstract')} />`, 9),

        page(html`
          <${H2}>${t('Planted errors of this lecture', 'الأخطاء المزروعة من المحاضرة دي')}</${H2}>
          <${TB} cols="1.15fr 1.1fr .95fr" rows=${A ? [ERC, ['الـ <code>final class Employee</code> وحد بيورث منه', 'الـ final class مينفعش يتورث', 'شيل final'], ['الأب <code>protected</code> والابن <code>private</code> لنفس الـ method', 'الـ protected يتعملها override بـ protected أو public بس', 'خليها protected أو public'], ['سطر <code>public final int z;</code>', 'الـ final لازم تاخد قيمة', '<code>public final int z = 100;</code>'], ['سطر <code>static class Student</code>', 'الـ static للـ methods والـ attributes بس', '<code>class Student</code>'], ['الأب static والابن لأ، أو العكس', 'الـ static بـ static بس، والعادية بعادية', 'خليهم زي بعض'], ['كلمة <code>@override</code>', 'الحروف بتفرق', '<code>@Override</code>']]
            : [ERC, ['<code>final class Employee</code>, and a child extends it', 'final classes can not be inherited', 'remove final'], ['parent <code>protected</code>, child <code>private</code>, same method', 'protected only by protected or public', 'protected or public'], ['<code>public final int z;</code>', 'a final variable must be initialized', '<code>public final int z = 100;</code>'], ['<code>static class Student</code>', 'static is for methods and attributes only', '<code>class Student</code>'], ['parent static, child not (or the opposite)', 'static by static only, non static by non static', 'make both the same'], ['<code>@override</code>', 'Java is case sensitive', '<code>@Override</code>']]} />`, 10),

        page(html`
          <${H3}>${t('A quick check list', 'راجع بالترتيب ده')}</${H3}>
          <${OL} items=${A ? ['أي method موجودة في <b>الاتنين</b>: قارن الـ access، وهل هي static، وهل هي final.', 'كل <b>final attribute</b>: واخد قيمة؟', 'كل <b>رأس class</b>: فيه كلمة ممنوعة؟ فيه extends لـ final؟'] : ['Every method that is in <b>both</b> classes: compare access level, static or not, final or not.', 'Every <b>final attribute</b>: does it have a value?', 'Every <b>class header</b>: a forbidden word? extends a final class?']} />
          <${Box} kind="relax">${S('<code>@Override</code> asks the compiler to check that the method really overrides one of the parent ‡. It is optional, but it is written with a <b>capital O</b>.', 'كلمة <code>@Override</code> بتخلي الـ compiler يتأكد إن الـ method فعلًا بتعمل override لواحدة في الأب ‡. هي اختيارية، بس بتتكتب بحرف <b>O كبير</b>.')}</${Box}>`, 10),

        page(html`
          <${Box} kind="exam" title=${t('Sheet Essay 16 = Final 2022/2023, first term', 'سؤال 16 في الشيت، وفاينل 2022/2023 ترم أول')}>
            <${OL} items=${A ? ['طلّع الأخطاء وبررها وصلّحها، وارسم الـ class diagram.', 'اكتب الناتج بعد التصحيح.', 'اكتب كل الطرق الممكنة لعمل override للـ <code>printData( )</code> (في الشيت).'] : ['Find, justify and correct errors, then draw the class diagram.', 'State the output after correction.', 'Show all possible ways to override <code>printData( )</code> (in the sheet).']} /></${Box}>
          <${Code} f=${F1} lines=${C.per} />
          <${Hand}>${t('the second file is on the next page', 'الملف التاني في الصفحة الجاية')}</${Hand}>`, 11),

        page(html`
          <${H3}>${t('Second file: tap the two wrong lines', 'الملف التاني: اضغط على السطرين الغلط')}</${H3}>
          <${Spot} id="w-cus" lines=${C.cus} bad=${[1, 5]} />
          ${S('Then write the three printed lines on paper.', 'وبعدها اكتب التلات سطور اللي هيتطبعوا على ورقة.')}`, 11),

        page(html`
          <${H3}>${t('The solution', 'الحل')}</${H3}>
          <${TB} cols="1.18fr 1fr 1.05fr" rows=${A ? [ERC, ['<code>protected class Customer</code>', 'الـ class مينفعش يبقى protected', 'اكتب <code>class Customer</code> أو <code>public class Customer</code>'], ['<code>p1.name="Jane";</code>', 'الـ private مينفعش class تاني يوصلها', 'خليها <code>public String name;</code> في <code>Person</code>']] : [ERC, ['<code>protected class Customer</code>', 'Classes cannot be protected', '<code>class Customer</code> or <code>public class Customer</code>'], ['<code>p1.name="Jane";</code>', 'Private attributes cannot be accessed by other classes', '<code>public String name;</code> in Person']]} />
          <${Scr} out=${['age = 25.0', 'salary = 2000.0', 'salary = 2000.0']} note=${out} />
          ${S('The sheet writes 25, 2000, 2000; Java prints doubles with .0 ‡. printData( ) is <b>never called</b>, so neither Rose nor Jane is printed.', 'الشيت كاتب 25 و 2000 و 2000، وJava بتطبع الـ double ومعاه <bdi dir="ltr">.0</bdi> ‡. والـ <code>printData( )</code> <b>محدش نداها</b>، فلا Rose ولا Jane هيتطبعوا.'.replace('وJava', 'و Java'))}
          <${Code} f=${t('(iii) protected, so two ways', 'الجزء التالت: الأب protected، يبقى طريقتين')} lines=${['protected void printData( ) { }', 'public void printData( ) { }']} />`, 11),

        page(html`
          <${H3}>${t('Two rectangles, no arrow', 'مستطيلين من غير سهم')}</${H3}>
          <${Uml} cls=${[['+ Person', ['+ name : String', '+ age : double'], ['  Person( )', '# void printData( )']], ['Customer', ['+ salary : double'], ['+ static void', '    main(String [ ])']]]} />
          <${UL} items=${A ? ['مفيش <code>extends</code>، يبقى مفيش خط inheritance.', 'لو صلّحتها <code>public class Customer</code> اكتب + قدام الاسم زي الشيت.', 'الـ <code>Person( )</code> معمولة default، وده كفاية: الاتنين في نفس الـ package.'] : ['There is no <code>extends</code>, so there is no inheritance line.', 'If you corrected it to <code>public class Customer</code>, write + Customer, as the sheet does.', 'Person( ) is default, and that is enough: both classes are in Pack.']} />`, 11),

        page(html`
          <${Box} kind="exam" title=${t('Final 2021/2022', 'فاينل 2021/2022')}>${S('Find, justify and correct errors. Three lines.', 'طلّع الأخطاء وبررها وصلّحها. تلات سطور.')}</${Box}>
          <${Spot} id="w-emp" lines=${C.emp} bad=${[1, 10, 11]} />`, t('Final 2021/2022, solved', 'فاينل 2021/2022 محلول')),

        page(html`
          <${TB} cols="1fr 1.2fr 1fr" rows=${A ? [ERC, ['<code>final class Employee</code>', 'الـ Manager بيورث منه، والـ final class مينفعش يتورث', '<code>class Employee</code>'], ['<code>private void print_name( )</code>', 'في الأب protected، ويتعملها override بـ protected أو public بس', 'خليها <code>protected</code> أو <code>public</code>'], ['<code>@override</code>', 'لغة Java بتفرق بين الحروف', '<code>@Override</code>']] : [ERC, ['<code>final class Employee</code>', 'Manager extends it, and a final class can NOT be inherited', '<code>class Employee</code>'], ['<code>private void print_name( )</code>', 'the parent has protected: only protected or public can override it', '<code>protected</code> or <code>public void print_name( )</code>'], ['<code>@override</code>', 'Java is case sensitive', '<code>@Override</code>']]} />
          ${S('The small o may be only a printing slip, so write it last. There is <b>no main method</b>, so there is <b>no output</b>.', 'حرف الـ o الصغير ممكن يكون غلطة طباعة، فاكتبه في الآخر. و<b>مفيش main</b>، يبقى <b>مفيش ناتج</b>.')}
          <${Hand}>${t('no main? say "no output" and go on', 'مفيش main؟ اكتب مفيش ناتج وكمّل')}</${Hand}>`),

        page(html`
          <${H2}>${t('Practice code 5: five errors', 'تدريب 5: خمس غلطات')}</${H2}>
          ${S('From the class Drive collection. Tap six lines: one error sits on two lines.', 'من ملفات الدفعة. اضغط على 6 سطور: فيه غلطة واحدة على سطرين.')}
          <${Spot} id="w-par" lines=${C.par} bad=${[1, 5, 6, 9, 10, 12]} />`, 12),

        page(html`
          <${TB} cols="1.05fr 1.2fr" rows=${A ? [['الغلط', 'السبب'], ['<code>private class Parent</code>', 'الـ class مينفعش private، والـ abstract method لازم تبقى جوه abstract class'], ['الـ <code>my_fun( )</code> في الأب ليها body', 'الـ abstract method ملهاش body'], ['<code>extends Parent, Frame</code>', 'الـ class بيورث من class واحد بس'], ['<code>public final int z;</code>', 'الـ final لازم تاخد قيمة'], ['<code>protected void my_fun( )</code>', 'الـ public مينفعش يتعملها override بـ protected']] : [['Error', 'Reason'], ['<code>private class Parent</code>', 'A class can not be private, and an abstract method must exist in an abstract class'], ['<code>my_fun( ) { ... }</code> in Parent', 'An abstract method has no body'], ['<code>extends Parent, Frame</code>', 'A class can extend only one class'], ['<code>public final int z;</code>', 'A final variable must be initialized'], ['<code>protected void my_fun( )</code>', 'A public method can not be overridden by a protected method']]} />
          <${Code} f=${t('After correction', 'بعد التصحيح')} lines=${C.parfix} />`, 12),

        page(html`
          <${Dumb} qa=${A ? [['في تدريب 5، الـ private x مش غلطة؟', 'لأ، لأن الابن مش بيستخدمها. الـ private attribute في الأب مسموح عادي.'], ['وليه مفيش ناتج؟', 'لأن الكود مفيهوش main.']] : [['In practice 5, is private x in Parent an error?', 'No, because Child never uses it. A private attribute in a parent is legal.'], ['And why is there no output?', 'There is no main method.']]} />
          <${Box} kind="pencil"><${Match} id="m-mod" left=${['<code>static</code>', '<code>final</code>', '<code>abstract</code>']} answer=${[2, 0, 1]} right=${A ? ['آخر نسخة: مفيش تغيير بعدها', 'الابن هو اللي يكمّلها', 'واحدة مشتركة للكل'] : ['the last version: no change after it', 'the child must complete it', 'one shared by all']} /></${Box}>`, 12),

        page(html`
          <${Bullets} items=${A ? ['الـ <b>static</b>: مكان واحد للكل، ومن غير object.', 'الـ <b>main</b>: لازم public و static، وكلمة void نوع إرجاع.', 'الـ <b>final</b>: attribute بقيمة ثابتة، و method من غير override، و class من غير أبناء.', 'الـ final method ينفع تتعملها <b>overloading</b>.', 'الابن في الـ override: نفس الـ access أو أوسع.', 'الـ static بـ static بس، والعادية بعادية بس.', 'الـ abstract: من غير body ومن غير objects.'] : ['<b>static</b>: one place for all, no object needed.', '<b>main</b> must be public and static; void is a return type.', '<b>final</b>: constant attribute, method not overridden, class not inherited.', 'A final method can still be <b>overloaded</b>.', 'Overriding: the same access or wider.', 'static by static only, non static by non-static only.', 'abstract: no body, no objects.']} />`, 12),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You know what may change', 'بقيت عارف إيه اللي يتغير')}</${H1}>
            <${P}>${t('Next chapter: abstract classes in full, interfaces, and windows with buttons.', 'الفصل الجاي: الـ abstract classes بالتفصيل، والـ interfaces، وشبابيك فيها زراير.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [6], t: Date.now() } }}>${t('Take the Lecture 6 quiz', 'حل كويز المحاضرة 6')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 6, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 6, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`, 0)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
