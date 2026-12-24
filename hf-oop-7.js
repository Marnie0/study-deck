// Head First chapter for Object Oriented Programming Lecture 7 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Abstract classes and methods, interfaces, the two types of inheritance, abstract class against interface, events and the three steps, the doctors' GUITest window, the methods the exams ask about,
// and the book's JButton, JPanel, JFrame, ActionCommand and check boxes. Every fact comes from the lecture's notes; every program was compiled, and every program without a window was run.
(function () {
  const H = window.HF; H.chapters.oop = H.chapters.oop || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';
  const TT = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  if (!document.getElementById('hf-css-oop7')) {
    const s = document.createElement('style'); s.id = 'hf-css-oop7';
    s.textContent = `
.hfb .hf-oop7-c .hf-code{ font-size:13px; line-height:1.36; padding:5px 7px; } .hfb .hf-oop7-c .hf-code > div{ min-height:1.36em; }
.hfb .hf-oop7-c small{ display:block; font:700 12.5px/1.3 var(--body); color:var(--graphite); margin-bottom:2px; } .hf-ar .hf-oop7-c small{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-oop7-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-oop7-tb > span{ padding:4px 6px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; overflow-wrap:anywhere; }
.hfb .hf-oop7-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-oop7-tb > span.k{ font-weight:700; background:var(--hf-grey); }
.hf-ar .hf-oop7-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-oop7-tb.yn > span:not(.h):not(.k){ text-align:center; font:800 15px/1.3 var(--mono); }
.hfb .hf-oop7-tb code, .hfb .hf-oop7-ol code{ font-family:var(--mono); font-size:12.5px; background:var(--hf-grey); padding:0 2px; border-radius:3px; }
.hfb .hf-oop7-code, .hfb .hf-oop7-tb, .hfb .hf-oop7-ol, .hfb .hf-mcq code, .hfb .hf-mcq pre{ font-variant-ligatures:none; }
.hfb .hf-oop7-snug .hf-mcq pre{ font-size:11.5px; line-height:1.28; padding:6px 10px; margin:4px 0; }
.hfb .hf-oop7-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-oop7-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; }
.hfb .hf-oop7-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); }
.hfb .hf-oop7-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-oop7-two p{ line-height:1.52; } .hfb .hf-oop7-two code{ font-family:var(--mono); font-size:12.5px; }
.hfb .hf-oop7-ol{ display:grid; gap:6px; margin:0; padding:0; list-style:none; }
.hfb .hf-oop7-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-oop7-ol li > i{ position:absolute; left:0; top:0; width:20px; height:20px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/20px var(--body); text-align:center; font-style:normal; }
.hf-ar .hf-oop7-ol li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-oop7-ol li > i{ left:auto; right:0; top:1px; }
.hfb .hf-oop7-scr{ border:1.5px solid var(--hf-line); border-radius:6px; padding:5px 9px 6px; direction:ltr; text-align:left; background:var(--paper); }
.hfb .hf-oop7-scr small{ display:block; font:700 12px/1.3 var(--body); color:var(--graphite); } .hfb .hf-oop7-scr div{ font:600 13.5px/1.38 var(--mono); white-space:pre-wrap; color:var(--ink); overflow-wrap:anywhere; }
.hfb .hf-oop7-scr.err{ border-color:var(--hf-red); } .hfb .hf-oop7-scr.err small{ color:var(--hf-red); }
.hfb .hf-oop7-tf{ display:grid; gap:9px; direction:ltr; text-align:left; }
.hfb .hf-oop7-tf .r{ display:grid; grid-template-columns:minmax(0,1fr) auto; gap:4px 8px; align-items:center; border-bottom:1px dotted var(--faint); padding-bottom:7px; }
.hfb .hf-oop7-tf .r p{ margin:0; font:600 14px/1.32 var(--body); color:var(--ink); } .hfb .hf-oop7-tf .r small{ display:block; font:600 12px/1.3 var(--body); color:var(--graphite); }
.hfb .hf-oop7-tf .b{ display:flex; gap:5px; } .hfb .hf-oop7-tf button{ width:38px; height:34px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); font:800 14px/1 var(--body); cursor:pointer; }
.hfb .hf-oop7-tf button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-oop7-tf button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-oop7-why{ margin:9px 0 0; min-height:76px; font-size:13.5px; line-height:1.38; color:var(--ink); background:var(--hf-grey); border-radius:6px; padding:7px 9px; } .hf-ar .hf-oop7-why{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-oop7-qk{ display:grid; gap:9px; direction:ltr; text-align:left; } .hfb .hf-oop7-qk small{ display:block; font:600 12px/1.3 var(--body); color:var(--graphite); } .hfb .hf-oop7-qk p{ margin:0 0 4px; font:600 14px/1.3 var(--body); color:var(--ink); }
.hfb .hf-oop7-qk .r > div{ display:grid; grid-template-columns:1fr 1fr; gap:4px; } .hfb .hf-oop7-qk button{ text-align:left; font:500 13px/1.22 var(--body); padding:4px 7px; min-height:31px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; min-width:0; overflow-wrap:anywhere; }
.hfb .hf-oop7-qk button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); } .hfb .hf-oop7-qk button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 10%, var(--paper)); }
.hfb .hf-oop7-q{ margin:0; direction:ltr; text-align:left; font:600 14px/1.36 var(--body); color:var(--ink); }
.hfb .hf-oop7-uml{ display:grid; justify-items:center; direction:ltr; } .hfb .hf-oop7-uml > div{ width:236px; border:1.8px solid var(--hf-line); background:var(--paper); }
.hfb .hf-oop7-uml p{ margin:0; padding:3px 8px; font:600 13px/1.36 var(--mono); color:var(--ink); text-align:left; white-space:pre; } .hfb .hf-oop7-uml p.n{ text-align:center; font:800 14px/1.4 var(--body); background:color-mix(in srgb, var(--hf-k) 14%, var(--paper)); } .hfb .hf-oop7-uml p + p{ border-top:1.4px solid var(--hf-line); }
.hfb .hf-oop7-uml svg{ display:block; width:24px; height:34px; color:var(--hf-line); }
.hfb .hf-oop7-spot{ display:grid; gap:0; direction:ltr; background:var(--hf-grey); border-left:3px solid var(--hf-k); padding:3px 0; } .hfb .hf-oop7-spot button{ display:block; width:100%; text-align:left; border:0; border-left:4px solid transparent; background:none; color:var(--ink); font:500 13px/1.2 var(--mono); font-variant-ligatures:none; white-space:pre; padding:1px 5px; min-height:18px; cursor:pointer; overflow:hidden; }
.hfb .hf-oop7-spot button.sel{ border-left-color:var(--hf-hand); background:color-mix(in srgb, var(--hf-hand) 16%, var(--paper)); } .hfb .hf-oop7-spot button.ok{ border-left-color:var(--ok); background:color-mix(in srgb, var(--ok) 18%, var(--paper)); font-weight:700; } .hfb .hf-oop7-spot button.no{ border-left-color:var(--faint); text-decoration:line-through; } .hfb .hf-oop7-spot button.miss{ border-left-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 14%, var(--paper)); font-weight:700; }
`;
    document.head.appendChild(s);
  }

  // what the program prints (run with java) or what javac answers (err)
  const Scr = ({ out, note, err }) => html`<div className=${'hf-oop7-scr hf-in' + (err ? ' err' : '')}><small>${note}</small>${out.map((x, i) => html`<div key=${i}>${x}</div>`)}</div>`;
  // several of the doctors' True / False questions together: tap T or F, one place for the reason
  function TrueFalse({ id, qs }) {
    const ar = useAr(), [pick, setPick] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null), L = last == null ? null : qs[last], p = pick[last];
    return html`<div><div className="hf-oop7-tf hf-in">${qs.map(([q], j) => html`<div key=${j} className="r"><p><small>${q.src}</small>${TT(q.q)}</p><span className="b">${['T', 'F'].map((x, k) => html`<button key=${x} aria-label=${k ? 'False' : 'True'} aria-pressed=${String(pick[j] === k)} className=${pick[j] == null ? '' : k === q.a ? 'ok' : k === pick[j] ? 'no' : ''} onClick=${() => { if (pick[j] == null) setPick(Object.assign({}, pick, { [j]: k })); setLast(j); }}>${x}</button>`)}</span></div>`)}</div>
      <p className="hf-oop7-why" dir=${ar ? 'rtl' : 'ltr'}>${!L ? (ar ? 'اختار T أو F، والسبب هيظهر هنا.' : 'Tap T or F. The reason appears here.') : TT(ar && L[1] && L[1][p] ? L[1][p] : L[0].o[p][1])}</p></div>`;
  }
  // several short multiple choice questions of the doctors on one page: options in two columns, one place for the reason
  function Quick({ id, qs }) {
    const ar = useAr(), [pick, setPick] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null), L = last == null ? null : qs[last], p = pick[last];
    return html`<div><div className="hf-oop7-qk hf-in">${qs.map(([q], j) => html`<div key=${j} className="r"><small>${q.src}</small><p>${TT(q.q)}</p><div>${q.o.map((o, k) => html`<button key=${k} aria-pressed=${String(pick[j] === k)} className=${pick[j] == null ? '' : k === q.a ? 'ok' : k === pick[j] ? 'no' : ''} onClick=${() => { if (pick[j] == null) setPick(Object.assign({}, pick, { [j]: k })); setLast(j); }}>${TT(String.fromCharCode(65 + k) + '. ' + o[0])}</button>`)}</div></div>`)}</div>
      <p className="hf-oop7-why" dir=${ar ? 'rtl' : 'ltr'}>${!L ? (ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Tap an answer. The reason appears here.') : TT(ar && L[1] && L[1][p] ? L[1][p] : L[0].o[p][1])}</p></div>`;
  }
  // tap the wrong lines of an exam code, then check
  function Spot({ id, lines, bad }) {
    const ar = useAr(), [sel, setSel] = H.K.useSlot(id, []), [chk, setChk] = H.K.useSlot(id + ':c', false), hit = bad.filter(j => sel.includes(j)).length;
    return html`<div className="hf-in"><div className="hf-oop7-spot">${lines.map((l, j) => html`<button key=${j} aria-pressed=${String(sel.includes(j))} className=${chk ? (bad.includes(j) ? (sel.includes(j) ? 'ok' : 'miss') : sel.includes(j) ? 'no' : '') : sel.includes(j) ? 'sel' : ''} onClick=${() => { if (chk) { setChk(false); } setSel(sel.includes(j) ? sel.filter(x => x !== j) : sel.concat(j)); }}>${l || ' '}</button>`)}</div>
      <div className="hf-row" style=${{ marginTop: '7px' }}><button className="hf-btn solid" disabled=${!sel.length} onClick=${() => setChk(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { setSel(bad.slice()); setChk(true); }}>${ar ? 'ورّيني' : 'Show me'}</button>${chk && html`<span className="hf-score">${hit} / ${bad.length}</span>`}</div></div>`;
  }
  // class diagram: each class = [name, [attributes], [methods]]; the triangle is at the child, as the lecture draws it
  const Uml = ({ cls, inh }) => html`<div className="hf-oop7-uml hf-in">${cls.map(([n, a, m], i) => html`<${React.Fragment} key=${i}>${i > 0 && (inh ? html`<svg viewBox="0 0 24 34" aria-hidden="true"><path d="M12 0V16" stroke="currentColor" strokeWidth="1.8" /><path d="M12 16L3 33H21Z" fill="var(--paper)" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg>` : html`<i style=${{ height: '12px' }}></i>`)}<div><p className="n">${n}</p><p>${a.join('\n') || ' '}</p><p>${m.join('\n')}</p></div></${React.Fragment}>`)}</div>`;

  // the programs of this book (each one compiled with javac and run; the outputs and messages on the pages are the real ones)
  const C = {
    abs: ['abstract class A', '{', '  abstract void callme( );', '  void callmetoo( )', '  { System.out.println(', '      "This is a concrete method."); }', '}', 'class B extends A', '{', '  void callme( )', '  { System.out.println(', '    "B\'s implementation of callme."); }', '}'],
    absMain: ['B b = new B( );', 'b.callme( );', 'b.callmetoo( );'],
    fig: ['abstract class Figure', '{ double dim1;  double dim2;', '  Figure(double a, double b)', '  { dim1 = a; dim2 = b; }', '  abstract double area( );', '}', 'class Rectangle extends Figure', '{ Rectangle(double a, double b)', '  { super(a, b); }', '  double area( )', '  { System.out.println(', '      "Inside Area for Rectangle.");', '    return dim1 * dim2; }', '}'],
    tri: ['class Triangle extends Figure', '{ Triangle(double a, double b)', '  { super(a, b); }', '  double area( )', '  { System.out.println(', '      "Inside Area for Triangle.");', '    return dim1 * dim2 / 2; }', '}'],
    sal: ['Salary s = new Salary(', '  "Mohd Mohtashim", "Ambehta, UP",', '  3, 3600.00);', 'Employee e = new Salary(', '  "John Adams", "Boston, MA",', '  2, 2400.00);', 's.mailCheck( );', 'e.mailCheck( );'],
    al: ['public interface ActionListener', '{', '  void actionPerformed(ActionEvent e);', '}'],
    a6: ['interface Printable', '{ void print( ); }', '', 'class A6 implements Printable', '{', '  public void print( )', '  { System.out.println("Hello"); }', '  public static void main(String a[])', '  { A6 obj = new A6( );', '    obj.print( ); }', '}'],
    full: ['class Parent { }', 'interface Printable { void print( ); }', 'interface Showable { void show( ); }', ['class Child1 extends Parent { }', 'single'], ['class Child2 extends Parent', 'multiple'], '  implements Printable, Showable', '{ public void print( )', '  { System.out.println("print"); }', '  public void show( )', '  { System.out.println("show"); } }'],
    a7: ['interface Printable { void print( ); }', 'interface Showable { void show( ); }', '', 'class A7', '  implements Printable, Showable', '{ public void print( )', '  { System.out.println("Hello"); }', '  public void show( )', '  { System.out.println("Welcome"); }', '}'],
    same: ['interface Printable { void print( ); }', 'interface Showable { void print( ); }', 'class TestInterface1', '  implements Printable, Showable', '{ public void print( )', '  { System.out.println("Hello"); }', '}'],
    inh: ['interface Printable { void print( ); }', 'interface Showable extends Printable', '{ void show( ); }', 'class TestInterface2', '  implements Showable', '{ /* writes print( ) AND show( ) */ }'],
    both: ['interface A', '{ void a( ); void b( );', '  void c( ); void d( ); }', 'abstract class B implements A', '{ public void c( )', '  { System.out.println("I am C"); } }', 'class M extends B', '{ public void a( )', '  { System.out.println("I am a"); }', '  public void b( )', '  { System.out.println("I am b"); }', '  public void d( )', '  { System.out.println("I am d"); } }', '// in main:', 'A a = new M( );', 'a.a( ); a.b( ); a.c( ); a.d( );'],
    st1: ['class Test extends Frame', '           implements ActionListener'],
    st2: ['public void actionPerformed(', '    ActionEvent e)', '{ /* my_code */ }'],
    st3: ['button1.addActionListener(this);'],
    test: ['class Test extends Frame', '    implements ActionListener // step 1', '{ Button button1 = new Button("Print");', '  Test( )', '  { setLayout(null);', '    setBounds(0, 0, 500, 400);', '    button1.setBounds(100,100,50,40);', '    add(button1);', '    // step 3', '    button1.addActionListener(this);', '    setVisible(true); }', '  // step 2', '  public void actionPerformed(', '      ActionEvent e)', '  { System.out.println("Welcome"); }', '  public static void main(String a[])', '  { new Test( ); }', '}'],
    g1: ['package guitest;', 'import java.awt.Button;', 'import java.awt.Color;', 'import java.awt.Frame;', 'import java.awt.event.ActionEvent;', 'import java.awt.event.ActionListener;', 'public class GUITest extends Frame', '    implements ActionListener', '{', '  Button b1=new Button("Print");', '  Button b2=new Button("Exit");', '  Button b3=new Button("Color");'],
    g2: ['  GUITest()', '  { setLayout(null);', '    setBounds(0,0,500,400);', '    b1.setBounds(100,100,50,40);', '    b2.setBounds(200,100,50,40);', '    b3.setBounds(300,100,50,40);', '    add(b1); add(b2); add(b3);', '    setVisible(true);', '    b1.addActionListener(this);', '    b2.addActionListener(this);', '    b3.addActionListener(this); }', '  public static void main(String[]args)', '  { GUITest g=new GUITest(); }'],
    g3: ['  @Override', '  public void actionPerformed(', '      ActionEvent ae)', '  { if(ae.getSource()==b1)', '      System.out.println("Welcom");', '    if(ae.getSource()==b2)', '      System.exit(0);', '    if(ae.getSource()==b3)', '      setBackground(Color.BLUE); }', '}'],
    my: ['class MyButtons', '{ private JButton b;', '  public MyButtons(ActionListener a)', '  { b = new JButton("MyButton");', '    b.addActionListener(a); }', '}', 'class MyListener', '    implements ActionListener', '{ public void actionPerformed(', '      ActionEvent evt)', '  { /* what to do */ }', '}'],
    pan: ['class ButtonPanel extends JPanel', '    implements ActionListener', '{ private JButton redButton;', '  public ButtonPanel( )', '  { redButton = new JButton("Red");', '    redButton.addActionListener(this);', '    add(redButton); }', '  public void actionPerformed(', '      ActionEvent evt)', '  { setBackground(Color.red);', '    repaint( ); }', '}'],
    frm: ['class ButtonFrame extends JFrame', '    implements WindowListener', '{ private Container contentPane;', '  public ButtonFrame( )', '  { setTitle("ButtonTest");', '    setSize(300, 200);', '    addWindowListener(this);', '    contentPane = getContentPane( );', '    contentPane.add(new ButtonPanel());', '  }', '  public void windowClosing(', '      WindowEvent e)', '  { System.exit(0); }', '  // six stubs with an empty body { }', '}'],
    src: ['Object source = evt.getSource( );', 'Color color = getBackground( );', 'if (source == yellowButton)', '  color = Color.yellow;', 'else if (source == blueButton)', '  color = Color.blue;', 'else if (source == redButton)', '  color = Color.red;', 'setBackground(color);', 'repaint( );'],
    cmd: ['yellowButton', '  .setActionCommand("YELLOW");', '// in actionPerformed:', 'String cmd = evt.getActionCommand( );', 'if (cmd.equals("YELLOW"))', '  color = Color.yellow;'],
    add6: ['public void addListener(', '    ActionListener o)', '{ yellowButton.addActionListener(o);', '  blueButton.addActionListener(o);', '  redButton.addActionListener(o); }'],
    four: ['b1.addListener(b1); b1.addListener(b2);', 'b2.addListener(b1); b2.addListener(b2);', 'contentPane.setLayout(', '  new BorderLayout( ));', 'contentPane.add(b1, "North");', 'contentPane.add(b2, "South");'],
    cb: ['redBox = new JCheckBox("Red");', 'redBox.addActionListener(this);', 'redBox.setSelected(false);', 'add(redBox);   // the same for blueBox'],
    cbIf: ['Color color = getBackground( );', 'if (blueBox.isSelected( ))', '  color = Color.blue;', 'if (redBox.isSelected( ))', '  color = Color.red;', 'if (blueBox.isSelected( )', '    && redBox.isSelected( ))', '  color = Color.green;', 'setBackground(color);', 'repaint( );'],
    err: ['interface Printable{void print( );}', 'abstract class Shape {', '  String name;', '  Shape(String n) { name = n; }', '  abstract double area( ) { }', '}', 'class Circle extends Shape', '    implements Printable {', '  double r;', '  Circle(String n, double r)', '  { this.r = r; }', '  double area( )', '  { return 3.14 * r * r; }', '  void print( )', '  { System.out.println(name + " "', '      + area( )); }', ' public static void main(String a[])', '  { Shape s = new Shape("any");', '    Circle c=new Circle("Coin", 2);', '    c.print( );', '  }', '}'],
    red: ['class MyWindow extends Frame', '    implements ActionListener', '{ Button b1 = new Button("Red");', '  Button b2 = new Button("Exit");', '  MyWindow( )', '  { setLayout(null);', '    setBounds(0, 0, 400, 300);', '    b1.setBounds(80, 100, 60, 40);', '    b2.setBounds(200, 100, 60, 40);', '    add(b1); add(b2);', '    b1.addActionListener(this);', '    b2.addActionListener(this);', '    setVisible(true); }', '  public void actionPerformed(', '      ActionEvent e)', '  { if (e.getSource( ) == b1)', '      setBackground(Color.RED);', '    if (e.getSource( ) == b2)', '      System.exit(0); }', '  public static void main(String a[])', '  { new MyWindow( ); }', '}']
  };

  H.chapters.oop[7] = {
    title: 'Interfaces, Events and GUI: somebody pressed the button', kicker: 'Chapter 7', run: 'interfaces, events and GUI',
    ar: { title: 'الـ interfaces والـ events والـ GUI: حد ضغط على الزرار', kicker: 'الفصل 7', run: 'الـ interfaces والـ events والـ GUI' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 7), arQ = ((window.AR && window.AR.oop && window.AR.oop.lectures && window.AR.oop.lectures[7]) || {}).quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without); text = a shorter wording when the code is already on the page before
      const find = (re, src, nth = 0) => lec.quiz.map((x, i) => i).filter(i => re.test(strip(lec.quiz[i].q)) && !!lec.quiz[i].src === src)[nth];
      const ask = (id, re, src, text, nth) => { const i = find(re, src, nth), q = lec.quiz[i]; return html`<div className="hf-oop7-snug"><${MCQ} id=${id} q=${text ? Object.assign({}, q, { q: text }) : q} why=${arQ[i]} /></div>`; };
      const mq = (id, re, text, nth) => ask(id, re, true, text, nth), pq = (id, re) => ask(id, re, false), PQ = t('Practice questions', 'أسئلة تدريب');
      const tf = (id, res) => html`<${TrueFalse} id=${id} qs=${res.map(re => { const i = find(re, true); return [lec.quiz[i], arQ[i]]; })} />`;
      const qk = (id, res) => html`<${Quick} id=${id} qs=${res.map(r => { const [re, nth] = [].concat(r), i = find(re, true, nth); return [lec.quiz[i], arQ[i]]; })} />`;
      // part menu: names of the notes sections
      const SEC = A ? ["الـ abstract class والـ abstract method", "مثال محلول: الـ class اللي اسمه Figure", "مثال محلول: Employee و Salary", "يعني إيه interface؟", "أنواع الـ inheritance: الـ single والـ multiple", "الـ multiple inheritance عن طريق الـ interfaces", "الفرق بين الـ abstract class والـ interface", "يعني إيه event؟", "إزاي تتعامل مع event: الـ 3 خطوات", "برنامج الدكاترة: GUITest سطر بسطر", "الـ methods اللي بتيجي في الامتحان", "الكتاب 7.1: الزرار والـ panel والـ frame في Swing", "تلات زراير ولوحتين: الـ getSource والـ ActionCommand", "الكتاب 7.2: الـ checkbox"]
        : ["Abstract classes and abstract methods (book 5.3)", "Worked example: abstract class Figure", "Worked example: abstract Employee and Salary", "What is an interface?", "Types of inheritance: single and multiple", "Multiple inheritance through interfaces", "Abstract class versus interface", "What is an event?", "How to handle an event in Java: the 3 steps", "The doctors' GUI program: GUITest", "Methods the exams ask about, and the listener names", "Book 7.1: JButton, JPanel, JFrame and WindowListener", "Three buttons, two panels: getSource and ActionCommand", "Book 7.2: check boxes"];
      let secWas = -1;
      const page = (el, sec) => { const go = typeof sec === 'number' && sec !== secWas && (sec > 0 || secWas < 0); if (go) secWas = sec; return { el, sec: typeof sec === 'number' ? (go ? SEC[sec] : undefined) : sec }; };
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const S2 = ({ en, ar }) => S(en, ar), Q2 = ({ s }) => Q(s);
      const Q = s => html`<p className="hf-oop7-q">${T(s)}</p>`;
      const OL = ({ items, from = 1 }) => html`<ol className="hf-oop7-ol hf-in">${items.map((x, i) => html`<li key=${i}><i>${i + from}</i>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows, yn }) => html`<div className=${'hf-oop7-tb hf-in' + (yn ? ' yn' : '')} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Code = ({ lines, f }) => html`<div className="hf-oop7-c">${f && html`<small>${f}</small>`}<${K.Code} lines=${lines} /></div>`;
      const Two = ({ a, b }) => html`<div className="hf-oop7-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      const out = t('Output', 'الناتج'), jc = t('javac answers', 'رد الـ compiler'), F1 = t('First file', 'الملف الأول'), F2 = t('Second file', 'الملف التاني');
      const ERC = [t('Error', 'الغلط'), t('Reason', 'السبب'), t('Correction', 'التصحيح')];
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('A restaurant menu says "soup of the day". It has a name and a price, but <b>nobody can eat the words</b>. Who decides what the soup really is? And how does the kitchen know that you want it: does it ask every table all the time, or does it wait for the bell?', 'المنيو مكتوب فيه "شوربة اليوم". ليها اسم وسعر، بس <b>محدش هياكل الكلام المكتوب</b>. مين اللي بيقرر الشوربة نوعها إيه؟ والمطبخ بيعرف إنك طلبت إزاي: بيسأل كل ترابيزة طول الوقت، ولا مستني الجرس؟')}</${Box}>
          <${P} small=${true}>${X('The first half of this chapter is the menu: classes and interfaces that say <b>what</b>, not <b>how</b>. The second half is the bell: <b>events</b>. (Our analogy, not the slides\'.)', 'نص الفصل الأول هو المنيو: classes و interfaces بتقول <b>إيه</b> المطلوب، مش <b>إزاي</b>. والنص التاني هو الجرس: الـ <b>events</b>. (تشبيه من عندنا)')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span className="mk">‡</span><span>${X('True, but not in the lecture or the book, or their text has a mistake.', 'معلومة صح بس مش في المحاضرة ولا الكتاب، أو فيهم غلطة.')}</span></div>
            <div className="row"><span>${K.ICON.exam}</span><span>${X('Every code was compiled. Error texts are javac\'s own words.', 'كل كود هنا جربناه. رسايل الـ error هي كلام الـ compiler نفسه.')}</span></div>
          </div>`, 0),

        page(html`
          <div className="hf-open"><div className="hf-chap"><span className="n">7</span><span className="t">${t('abstract, interface, event, listener', 'الـ abstract والـ interface والـ events')}</span></div></div>
          <${H1}>${t('Somebody pressed the button', 'حد ضغط على الزرار')}</${H1}>
          <${Talk} who="dev">${t('I wrote actionPerformed. Where do I call it?', 'كتبت الـ actionPerformed. أنده عليها فين؟')}</${Talk}>
          <${Talk} who="compiler" flip=${true}>${t('Nowhere. You promise with implements, you register, and Java calls it.', 'ولا مكان. إنت بتوعد بـ implements وبتسجّل نفسك، ولغة Java هي اللي بتنده.')}</${Talk}>
          <${Box} kind="exam" title=${t('Why this chapter pays', 'الفصل ده بيجيب درجات')}>${S('Two essays keep coming back: "types of inheritance with code" and "what is an event, and the steps to handle it". Up to <b>7 marks</b> each.', 'سؤالين مقاليين بييجوا كتير: "أنواع الـ inheritance بالكود" و"يعني إيه event وخطوات التعامل معاه". كل واحد لحد <b>7 درجات</b>.')}</${Box}>`, 0),

        page(html`
          <${H2}>${t('A class that nobody may create', 'ممنوع حد يعمل منه object')}</${H2}>
          <${Def}>${X('An <b>abstract class</b> is one that <b>cannot be instantiated</b>: you cannot create an object of it with <code>new</code>.', 'الـ <b>abstract class</b> هو class <b>مينفعش تعمل منه object</b> بـ <code>new</code>.')}</${Def}>
          <${UL} items=${A ? ['باقي حاجاته موجودة عادي: الـ <b>fields</b> والـ <b>methods</b> والـ <b>constructors</b>.', 'ملوش لازمة كبيرة غير لما حد <b>يورث منه</b>. الأب فيه الحاجات المشتركة بين الأبناء، بس هو نفسه <b>عام زيادة عن اللزوم</b> إنه يتستخدم لوحده.', 'بنكتب <code>abstract</code> في أي حتة قبل كلمة <code>class</code>:<span class="ltr"><code>public abstract class Employee</code></span>'] : ['Everything else still exists: its <b>fields, methods and constructors</b>.', 'It has little use unless it is <b>subclassed</b>. The parent holds what the children share, but is itself <b>too abstract to be used on its own</b>.', 'Write <code>abstract</code> somewhere before the word <code>class</code>: <code>public abstract class Employee</code>.']} />
          <${Hand}>${t('"figure", "employee", "shape": ideas, not things', 'شكل، موظف، رسمة: دي أفكار مش حاجات تمسكها')}</${Hand}>`, 0),

        page(html`
          <${H2}>${t('A method with a semicolon for a body', 'مكان الـ body فيه semicolon')}</${H2}>
          <${P}>${X('An <b>abstract method</b> has a <b>signature and no body</b>. Its real implementation is <b>determined by the child classes</b>.', 'الـ <b>abstract method</b> ليها <b>signature ومن غير body</b>. والتنفيذ الحقيقي <b>بيحدده الأبناء</b>.')}</${P}>
          <${Code} lines=${['abstract void callme( );']} />
          <${H3}>${t('Declaring it has two results', 'كتابتها ليها نتيجتين')}</${H3}>
          <${OL} items=${A ? ['الـ class كله <b>لازم يبقى abstract</b> هو كمان.', 'أي ابن لازم يا إما يعمل <b>override</b> للـ method، يا إما <b>يعلن نفسه abstract</b>.'] : ['The <b>class must also be declared abstract</b>.', 'Any child must either <b>override</b> the method or <b>declare itself abstract</b>.']} />
          <${S2} en="Sooner or later <b>some descendant must implement it</b>. Otherwise you have a family of abstract classes and not one object." ar="في الآخر <b>لازم حد من الأحفاد يكتبها</b>. غير كده هيبقى عندك عيلة كلها abstract ومفيش ولا object." />
          <${Box} kind="watch">${S('A semicolon, <b>not</b> curly braces. <code>{ }</code> is a body, an empty one.', 'المطلوب semicolon <b>مش</b> أقواس. الأقواس الفاضية <code>{ }</code> برضه body، بس فاضي.')}</${Box}>`, 0),

        page(html`
          <${H3}>${t('The book\'s demonstration', 'مثال الكتاب')}</${H3}>
          <${Code} lines=${C.abs} />
          <${Code} f=${t('Inside main', 'جوه الـ main')} lines=${C.absMain} />
          <${Hand}>${t('two lines come out. Which class prints each one?', 'هيطلع سطرين. كل سطر من أنهي class؟')}</${Hand}>`, 0),

        page(html`
          <${Scr} out=${["B's implementation of callme.", 'This is a concrete method.']} note=${out} />
          ${S('Line 1 comes from B, which overrides <code>callme( )</code>. Line 2 is <b>inherited from A</b> as it is.', 'السطر الأول من الابن لأنه عمل override. والسطر التاني <b>متورث من الأب</b> زي ما هو.')}
          <${Dumb} qa=${A ? [['ينفع abstract class يبقى فيه method كاملة؟', 'أيوه، زي <code>callmetoo( )</code>. اسمها <b>concrete</b> method، واكتب منها زي ما تحب.'], ['لازم يبقى فيه abstract method واحدة على الأقل؟', 'لأ. ممكن الـ class يبقى abstract <b>من غير ولا abstract method</b>، وبرضه مينفعش تعمل منه object.']] : [['May an abstract class have a complete method?', 'Yes, like <code>callmetoo( )</code>. It is called a <b>concrete</b> method, and you may have as many as you want.'], ['Must it have at least one abstract method?', 'No. A class can be abstract <b>without any abstract method</b>. It still cannot be instantiated.']]} />
          <${Hand}>${t('concrete = complete, with a body', 'كلمة concrete يعني كاملة وليها body')}</${Hand}>`, 0),

        page(html`
          <${H3}>${t('Three mistakes, three answers from javac', 'تلات غلطات وتلات ردود')}</${H3}>
          <${TB} cols="118px 1fr" rows=${[[t('You wrote', 'إنت كتبت'), jc], ['<code>new A( )</code>', '<code>A is abstract; cannot be instantiated</code>'], ['<code>abstract void f( ) { }</code>', '<code>abstract methods cannot have a body</code>'], ['<code>abstract final void f( );</code>', '<code>illegal combination of modifiers: abstract and final</code> ‡']]} />
          ${S('Why the last one? abstract <b>demands</b> an override, and final <b>forbids</b> it.', 'abstract <b>بتطلب</b> override، و final <b>بتمنعه</b>.')}
          <${Box} kind="exam" title=${PQ}>${pq('p-decl', /^Which line correctly declares an abstract method/)}</${Box}>`, 0),

        page(html`
          <${H2}>${t('What is the area of "a figure"?', 'مساحة "شكل" كام؟')}</${H2}>
          ${S('Of which figure? There is no answer, so <code>area( )</code> is abstract. <b>All classes derived from Figure must override it.</b>', 'شكل إيه بالظبط؟ مفيش إجابة، فالـ <code>area( )</code> معمولة abstract. و<b>كل الأبناء لازم يعملوا لها override</b>.')}
          <${Code} lines=${C.fig} />
          <${Hand}>${t('an abstract class CAN have a constructor: super(a, b) calls it', 'الـ abstract class ممكن يبقى ليه constructor، والابن بينده عليه بـ super')}</${Hand}>`, 1),

        page(html`
          <${Code} lines=${C.tri} />
          <${H3}>${t('One name, two objects', 'اسم واحد واتنين objects')}</${H3}>
          <${UL} items=${A ? ['السطر <code>new Figure(10, 10)</code> <b>غلط</b>.', 'السطر <code>Figure figref;</code> <b>سليم</b>: ده <b>reference</b> بس، ومفيش object اتعمل.', 'الـ reference ده ممكن يشاور على object من <b>أي class وارث من Figure</b>.', 'لو ابن نسي <code>area( )</code> هتاخد <b>compile-time error</b>.'] : ['<code>new Figure(10, 10)</code> is <b>illegal</b>.', '<code>Figure figref;</code> is <b>OK</b>: only a <b>reference</b>, no object is created.', 'That reference can refer to an object of <b>any class derived from Figure</b>.', 'A child that forgets <code>area( )</code> gives a <b>compile-time error</b>.']} />
          <${Box} kind="watch">${S('In the book\'s printed code the words <code>double area( )</code> of Rectangle are swallowed by the comment line above them. The code here is corrected ‡.', 'في كود الكتاب، كلمتين <code>double area( )</code> بتوع المستطيل واقعين جوه الـ comment اللي فوقهم. الكود هنا متصلّح ‡.')}</${Box}>`, 1),

        page(html`<${Fig} name="oo-figref" head=${t('The same line runs two different methods', 'نفس السطر بيشغّل اتنين methods مختلفين')} />`, 1),

        page(html`
          <${Scr} out=${['Inside Area for Rectangle.', 'Area is 45.0', 'Inside Area for Triangle.', 'Area is 40.0']} note=${out} />
          <${Box} kind="brain">${S('Why is "Inside Area" printed <b>before</b> "Area is", although it is called inside that println?', 'ليه جملة "Inside Area" اتطبعت <b>قبل</b> "Area is"، مع إن النداء مكتوب جوه الـ println نفسها؟')}
            <${Reveal} id="r-ord">${S('<code>area( )</code> must <b>finish first</b>. Only then can println join its result to the text.', 'لازم <code>area( )</code> <b>تخلص الأول</b>، وبعدها الـ println تلزق الناتج في الكلام.')}</${Reveal}></${Box}>
          <${Box} kind="watch" title=${t('Say it like the book', 'قولها زي الكتاب')}>${S('It is through <b>superclass reference variables</b> that overridden methods are resolved at <b>run time</b>. The object decides which version runs, not the type of the reference.', 'الـ override بيتحدد <b>وقت التشغيل</b> عن طريق <b>reference من نوع الأب</b>. الـ object هو اللي بيقرر أنهي نسخة، مش نوع الـ reference.')}</${Box}>`, 1),

        page(html`
          <${Box} kind="exam" title=${PQ}>${pq('p-shape', /^What is the output\?abstract class Shape/)}</${Box}>`, 1),

        page(html`
          <${H2}>${t('You cannot hire "an employee"', 'مينفعش تعيّن "موظف" وخلاص')}</${H2}>
          ${S('The book\'s <code>public abstract class Employee</code> has <b>three fields</b> (name, address, number), <b>one constructor</b> and <b>seven methods</b>: computePay, mailCheck, toString, getName, getAddress, setAddress, getNumber. Only the word abstract is special.', 'في الكتاب <code>public abstract class Employee</code> فيه <b>3 fields</b> (الاسم والعنوان والرقم) و<b>constructor واحد</b> و<b>7 methods</b>:<span class="ltr">computePay, mailCheck, toString, getName, getAddress, setAddress, getNumber</span>كله عادي ما عدا كلمة abstract.')}
          <${Scr} err=${true} out=${['Employee is abstract; cannot be instantiated']} note=${t('javac, for new Employee("George W.", ...)', 'رد الـ compiler على new Employee')} />
          <${Code} f=${t('Both are correct: the object is a Salary', 'الاتنين صح: الـ object نوعه Salary')} lines=${C.sal} />`, 2),

        page(html`
          <${Scr} out=${['Constructing an Employee', 'Constructing an Employee', 'Call mailCheck using Salary reference --', 'Within mailCheck of Salary class', 'Mailing check to Mohd Mohtashim with salary 3600.0', ' Call mailCheck using Employee reference--', 'Within mailCheck of Salary class', 'Mailing check to John Adams with salary 2400.0']} note=${out} />
          ${S('The <b>Salary</b> version ran both times. Salary <code>extends Employee</code>, calls <code>super(name, address, number)</code>, and overrides mailCheck and computePay.', 'نسخة الـ <b>Salary</b> هي اللي اشتغلت المرتين. الابن بينده <code>super(name, address, number)</code> وعامل override للـ mailCheck والـ computePay.')}
          <${Hand}>${t('the parent constructor runs for each object', 'الـ constructor بتاع الأب بيشتغل مع كل object')}</${Hand}>`, 2),

        page(html`
          <${H3}>${t('Second version: the pay itself is abstract', 'النسخة التانية: المرتب نفسه abstract')}</${H3}>
          <${Code} lines=${['public abstract double computePay( );']} />
          ${S('Now Salary is <b>required</b> to implement computePay( ). It returns <code>salary/52</code>: a yearly salary divided by the weeks. For 3600.0 that is about <b>69.23</b>.', 'دلوقتي الابن <b>مجبر</b> يكتب <code>computePay( )</code>. بترجّع <code>salary/52</code>، يعني المرتب السنوي على عدد الأسابيع. لو المرتب 3600.0 الناتج حوالي <b>69.23</b>.')}
          <${Talk} who="mgr">${t('I don\'t care how each kind is paid. I care that nobody forgets to say it.', 'مش فارق معايا كل نوع بيقبض إزاي. اللي يهمني إن محدش ينسى يكتبها.')}</${Talk}>
          <${Box} kind="brain">${S('What if a child is <b>only</b> made of promises: all methods abstract, no bodies at all? Java has a special name for that.', 'طب لو عندنا حاجة <b>كلها وعود</b>: كل الـ methods من غير body خالص؟ لغة Java مدياها اسم لوحدها.')}</${Box}>`, 2),

        page(html`
          <${H2}>${t('An interface: a list of promises', 'الـ interface: قايمة وعود')}</${H2}>
          <${Def}>${X('<b>An interface is a blueprint of a class. It contains functions with no body. It is usually used in event handling.</b>', 'الـ <b>interface</b> هي <b>blueprint</b> للـ class. فيها functions <b>من غير body</b>، وغالبًا بتتستخدم في الـ event handling.<span class="ltr">"An interface is a blueprint of a class. It contains functions with no body."</span>')}</${Def}>
          <${Code} f=${t('Java gives you this one ready', 'دي جاهزة في Java')} lines=${C.al} />
          <${UL} items=${A ? ['الكتاب بيزوّد: فيها <b>static constants و abstract methods بس</b>.', 'بتمثّل علاقة <b>IS-A</b> برضه.', '<b>مينفعش تعمل منها object</b>، زي الـ abstract class.'] : ['The book adds: it has <b>static constants and abstract methods only</b>.', 'It also represents an <b>IS-A</b> relationship.', 'It <b>cannot be instantiated</b>, just like an abstract class.']} />`, 3),

        page(html`
          <${H3}>${t('Three reasons to use an interface', '3 أسباب نستخدم عشانهم interface')}</${H3}>
          <${OL} items=${A ? ['تحقيق <b>fully abstraction</b>.', 'دعم فكرة الـ <b>multiple inheritance</b>.', 'تحقيق <b>loose coupling</b>.'] : ['To achieve <b>fully abstraction</b>.', 'To support the functionality of <b>multiple inheritance</b>.', 'To achieve <b>loose coupling</b>.']} />
          <${H3}>${t('Words the compiler adds by itself', 'كلام الـ compiler بيزوّده لوحده')}</${H3}>
          <${TB} cols="1fr 1.5fr" rows=${[[t('You write', 'إنت بتكتب'), t('Java reads', 'لغة Java بتقراها')], ['<code>void print( );</code>', '<code>public abstract void print( );</code>'], ['<code>int MAX = 30;</code>', '<code>public static final int MAX = 30;</code>']]} />
          ${S('So with <code>interface Limits { int MAX = 30; }</code> you read <code>Limits.MAX</code>, and you can never change it: it is <b>final</b>.', 'يعني لو كتبنا <code>interface Limits { int MAX = 30; }</code> هنقراها <code>Limits.MAX</code>، ومينفعش تتغير أبدًا لأنها <b>final</b>.')}
          <${Hand}>${t('methods: public abstract. fields: public static final', 'الـ methods والـ fields: احفظ الكلمات اللي في الجدول')}</${Hand}>`, 3),

        page(html`
          <${H2}>${t('Keep the promise: implements', 'نفّذ الوعد: implements')}</${H2}>
          <${Code} lines=${C.a6} />
          <${Scr} out=${['Hello']} note=${out} />
          <${Box} kind="watch">${S('Write <b>public</b> before the method. Without it javac says "attempting to assign weaker access privileges; was public".', 'اكتب <b>public</b> قبل الـ method. من غيرها الـ compiler بيقول:<span class="ltr">attempting to assign weaker access privileges; was public</span>')}</${Box}>
          ${S('Leave one method out and the class does not compile, unless you declare the class itself <b>abstract</b>.', 'لو سبت method واحدة، الـ class مش هيعمل compile، إلا لو خليت الـ class نفسه <b>abstract</b>.')}`, 3),

        page(html`<${Box} kind="exam">${mq('x-if1', /^An interface in java$/, null, 0)}</${Box}>
          <${Hand}>${t('interface goes with implements, always', 'كلمة interface دايمًا معاها implements')}</${Hand}>`, 3),

        page(html`
          <${H2}>${t('Two types of inheritance', 'نوعين من الـ inheritance')}</${H2}>
          <${Def}>${X('<b>(1) Single:</b> a class extends <b>only one class</b>.', 'أول نوع <b>Single inheritance</b>: الـ class بيورث من <b>class واحد بس</b>.')}</${Def}>
          <${Code} lines=${['class Test extends Parent']} />
          <${Def}>${X('<b>(2) Multiple:</b> a class extends <b>only one class</b> and implements <b>one or more interfaces</b>.', 'تاني نوع <b>Multiple inheritance</b>: الـ class بيورث من <b>class واحد بس</b>، ومعاه implements لـ <b>interface أو أكتر</b>.')}</${Def}>
          <${Code} lines=${['class Test extends Parent', '           implements ActionListener']} />
          <${Box} kind="watch">${S('<code>class Test extends Frame, Parent</code> is an <b>error</b>. Java never allows two classes after extends.', 'السطر ده <b>error</b>، لأن مينفعش اتنين classes بعد extends:<span class="ltr"><code>class Test extends Frame, Parent</code></span>')}</${Box}>`, 4),

        page(html`<${Fig} name="oo-header" head=${t('Build a header, then ask javac', 'ركّب السطر واسأل الـ compiler')} />`, 4),

        page(html`
          <${H3}>${t('Who uses which word', 'مين بياخد أنهي كلمة')}</${H3}>
          <${TB} cols="76px 66px 78px 1fr" rows=${[[t('From', 'من'), t('To', 'إلى'), t('Keyword', 'الكلمة'), t('How many', 'العدد')], ['class', 'class', '<code>extends</code>', t('one only', 'واحد بس')], ['class', 'interface', '<code>imple&shy;ments</code>', t('one or more', 'واحدة أو أكتر')], ['interface', 'interface', '<code>extends</code>', t('one or more', 'واحدة أو أكتر')]]} />
          ${S('<b>Order matters:</b> extends first, implements second. <code>class X implements P extends Q</code> does not compile ‡.', '<b>الترتيب مهم:</b> الـ extends الأول وبعدها implements. السطر <code>class X implements P extends Q</code> مش بيعمل compile ‡.')}
          ${S('So in <code>class Test extends Frame implements ActionListener</code>: Frame is a class, ActionListener is an interface.', 'يعني في السطر ده الـ Frame هو class والـ ActionListener هي interface:<span class="ltr"><code>class Test extends Frame</code><br><code>implements ActionListener</code></span>')}
          <${Hand}>${t('same kind: extends. class to interface: implements', 'نفس النوع: extends. من class لـ interface: كلمة implements')}</${Hand}>`, 4),

        page(html`<${Box} kind="exam">${tf('tf-kw', [/^The keyword implements is used in order to use the ActionListener interface/, /^The keyword extends is used in order to use the ActionListener/, /^An interface in java is extended for multiple inheritance/])}</${Box}>`, 4),
        page(html`<${Box} kind="exam">${mq('x-single', /^Single inheritance is achieved/)}</${Box}>
          <${Hand}>${t('read what stands after extends, then look for implements', 'بص بعد extends، وبعدها دوّر على implements')}</${Hand}>`, 4),
        page(html`<${Box} kind="exam">${qk('q-if', [/^The keyword implements is used in order to use the following/, [/^An interface in java$/, 1]])}</${Box}>`, 4),

        page(html`
          <${Box} kind="exam" title=${t('Final essay, 6 to 7 marks', 'مقالي الفاينال، من 6 لـ 7 درجات')}>
          <${Q2} s="Describe types of inheritance. Write code examples in Java." /></${Box}>
          <${Code} lines=${C.full} />
          ${S('Add: the book also names <b>multilevel</b> and <b>hierarchical</b> (Lecture 4).', 'زوّد: الكتاب ذاكر كمان <b>multilevel</b> و <b>hierarchical</b>.')}`, 4),

        page(html`
          <${H2}>${t('Two promises, one class', 'وعدين و class واحد')}</${H2}>
          <${Def}>${X('If a class implements multiple interfaces, <b>or</b> an interface extends multiple interfaces, this is known as <b>multiple inheritance</b>.', 'لو class عمل implements لأكتر من interface، <b>أو</b> interface عملت extends لأكتر من interface، ده اسمه <b>multiple inheritance</b>.')}</${Def}>
          <${Code} lines=${C.a7} />
          <${Scr} out=${['Hello', 'Welcome']} note=${t('Output of print( ) then show( )', 'الناتج: print وبعدها show')} />
          <${Hand}>${t('both methods must be written', 'لازم الاتنين يتكتبوا')}</${Hand}>`, 5),

        page(html`
          <${H3}>${t('Why interfaces and not classes?', 'ليه مع الـ interfaces ومش مع الـ classes؟')}</${H3}>
          ${S('Two parent classes could both give a <b>body</b> to print( ). Which one is inherited? That is <b>ambiguity</b>. Interfaces carry no bodies: the implementation comes from <b>the class itself</b>.', 'لو فيه أبين، كل واحد ممكن يكون عنده <b>body</b> مختلف لـ <code>print( )</code>. نورث أنهي واحد؟ دي الـ <b>ambiguity</b>. الـ interfaces مفيهاش bodies، والتنفيذ بييجي من <b>الـ class نفسه</b>.')}
          <${Code} f=${t('The proof: the same method in both', 'الدليل: نفس الـ method في الاتنين')} lines=${C.same} />
          <${Scr} out=${['Hello']} note=${out} />
          <${Talk} who="compiler">${t('Two people asked for print( ). You wrote it once. Both are happy, and so am I.', 'اتنين طلبوا نفس الـ method، وإنت كتبتها مرة واحدة. الاتنين راضيين وأنا كمان.')}</${Talk}>`, 5),

        page(html`
          <${H3}>${t('An interface may inherit too', 'الـ interface كمان بتورث')}</${H3}>
          <${Code} lines=${C.inh} />
          ${S('The class must implement the methods of <b>both</b>. Output: Hello, then Welcome.', 'الـ class لازم يكتب methods <b>الاتنين</b>. الناتج: Hello وبعدها Welcome.')}
          <${Def}>${X('A <b>marker (tagged) interface</b> has <b>no member</b>. Examples: Serializable, Cloneable, Remote. It gives essential information to the JVM so that it may perform some useful operation.', 'الـ <b>marker (tagged) interface</b> هي interface <b>فاضية مفيهاش ولا member</b>، زي Serializable و Cloneable و Remote. بتدّي معلومة للـ JVM عشان يعمل عملية مفيدة.')}</${Def}>
          <${Code} lines=${['public interface Serializable { }']} />`, 5),

        page(html`
          <${H3}>${t('Abstract class or interface? The table', 'الـ abstract class ولا الـ interface؟ الجدول')}</${H3}>
          <${TB} cols="1fr 1fr" rows=${A ? [['Abstract class', 'Interface'], ['فيه methods بـ body ومن غير', 'فيها abstract methods بس'], ['<b>مش</b> بيدعم multiple inheritance', '<b>بتدعم</b> multiple inheritance'], ['المتغيرات: final وعادية، static وعادية', 'المتغيرات: static و final بس'], ['ممكن فيه static methods و main و constructor', 'مينفعش فيها الحاجات دي'], ['يقدر ينفّذ interface', 'متقدرش تنفّذ abstract class'], ['كلمته <code>abstract</code>', 'كلمتها <code>interface</code>']]
            : [['Abstract class', 'Interface'], ['abstract and non-abstract methods', 'only abstract methods'], ['<b>no</b> multiple inheritance', '<b>supports</b> multiple inheritance'], ['final, non-final, static, non-static variables', 'only static and final variables'], ['can have static methods, main, constructor', 'can\'t have any of them'], ['can provide the implementation of an interface', 'can\'t implement an abstract class'], ['keyword <code>abstract</code>', 'keyword <code>interface</code>']]} />
          ${S('The 7th row is the example: <code>public abstract void draw( );</code> inside an abstract class Shape, <code>void draw( );</code> inside an interface Drawable.', 'الصف السابع هو المثال: جوه الـ abstract class بنكتب <code>public abstract void draw( );</code> وجوه الـ interface بنكتب <code>void draw( );</code> بس.')}
          <${Hand}>${t('partial (0 to 100%) against fully (100%)', 'جزئي من 0 لـ 100% قصاد كامل 100%')}</${Hand}>`, 6),

        page(html`
          <${Fireside} sub=${t('Tonight: who is more abstract?', 'الليلة: مين فيهم abstract أكتر؟')} />
          <${Chat} names=${['Abstract class', 'Interface']} lines=${A ? [[0, 'أنا class عادي، بس فيا حتت فاضية.'], [1, 'وأنا قايمة باللي لازم يتعمل، وبس.'], [0, 'عندي constructor و fields بتتغير.'], [1, 'عندي ثوابت: static و final.'], [0, 'الابن بياخدني أنا <b>بس</b> بعد extends.'], [1, 'وبياخدني أنا وصحابي كلهم بعد implements.'], [0, 'بس إحنا الاتنين محدش يعمل مننا object.'], [1, 'وإحنا الاتنين موجودين عشان الـ abstraction.']]
            : [[0, 'I am a normal class with some parts left empty.'], [1, 'I am only a list of what must be done.'], [0, 'I have a constructor and fields that change.'], [1, 'I have constants: static and final.'], [0, 'A child takes <b>only me</b> after extends.'], [1, 'And me with all my friends after implements.'], [0, 'Still, nobody can instantiate either of us.'], [1, 'And both of us are here for abstraction.']]} />
          <${Box} kind="watch">${S('Since Java 8 an interface may also have static and default methods with a body ‡. <b>The course answers follow the table.</b>', 'من Java 8 بقى ينفع static و default methods ليها body جوه الـ interface ‡. <b>إجابات المادة ماشية على الجدول.</b>')}</${Box}>`, 6),

        page(html`
          <${H3}>${t('Both in one program', 'الاتنين في برنامج واحد')}</${H3}>
          <${Code} lines=${C.both} />
          <${Hand}>${t('B wrote only c( ). Why is that allowed? turn the page', 'الـ class اللي في النص كتب method واحدة بس. ينفع؟ اقلب الصفحة')}</${Hand}>`, 6),

        page(html`
          <${Scr} out=${['I am a', 'I am b', 'I am C', 'I am d']} note=${out} />
          <${UL} items=${A ? ['الـ interface فيها 4 methods. الـ class <code>B</code> كتب <code>c( )</code> بس، وده مسموح <b>لأنه abstract</b>.', 'الـ class <code>M</code> ورث منه وكتب الباقي: a و b و d.', 'السطر <code>A a = new M( );</code> معناه إن الـ reference ممكن يبقى <b>من نوع interface</b> كمان، زي <code>Figure figref</code>.', 'الكود بيطبع C كبيرة، والناتج المطبوع في الكتاب c صغيرة.'] : ['The interface has 4 methods. B writes only <code>c( )</code>, and that is allowed <b>because B is abstract</b>.', 'M extends B and writes the rest: a, b and d.', '<code>A a = new M( );</code> shows that a reference may be of an <b>interface type</b>, exactly like <code>Figure figref</code>.', 'The code prints a capital C; the book\'s printed output shows a small c.']} />
          <${Box} kind="brain">${S('Remove the word abstract in front of <code>class B</code>. What happens?', 'امسح كلمة abstract اللي قبل <code>class B</code>. إيه اللي يحصل؟')}
            <${Reveal} id="r-absb">${S('It does not compile: B leaves a, b and d without a body, so it "is not abstract and does not override abstract method".', 'مش هيعمل compile، لأن فيه 3 methods من غير body:<span class="ltr">B is not abstract and does not override abstract method ...</span>')}</${Reveal}></${Box}>`, 6),

        page(html`
          <${H3}>${t('Whose sentence is it?', 'الجملة دي بتاعة مين؟')}</${H3}>
          <${Sort} id="s-ai" bins=${[['A', 'abstract class'], ['I', 'interface'], ['2', t('both', 'الاتنين')]]} items=${A ? [['مينفعش تعمل منه object', 2], ['ممكن يبقى فيه constructor', 0], ['متغيراته static و final بس', 1], ['بيدعم multiple inheritance', 1], ['ممكن فيه methods كاملة', 0], ['ممكن يعلن abstract methods', 2], ['بنستخدمه بكلمة implements', 1], ['بنستخدمه بكلمة extends مع class', 0]] : [['cannot be instantiated', 2], ['can have a constructor', 0], ['only static and final variables', 1], ['supports multiple inheritance', 1], ['can have complete methods', 0], ['can declare abstract methods', 2], ['a class uses it with implements', 1], ['a class uses it with extends', 0]]} />`, 6),

        page(html`
          <${H2}>${t('Now ring the bell: the event', 'دلوقتي رنّ الجرس: الـ event')}</${H2}>
          <${Def}>${X('<b>An event is an action done by the user which needs a response from the running application.</b>', 'الـ <b>event</b> هو فعل بيعمله المستخدم ومحتاج رد من البرنامج اللي شغال.<span class="ltr">"An event is an action done by the user which needs a response from the running application."</span>')}</${Def}>
          <${UL} items=${A ? ['أمثلة المحاضرة: ضغطة ماوس، أو <b>double click</b>، أو <b>right click</b>، أو زرار في الكيبورد، أو <b>screen swipe</b>.', '<b>المبرمج</b> هو اللي لازم يعمل handle للـ events دي عشان البرنامج يرد الرد المناسب.', 'صيغة الـ revision sheet: فعل بيعمله المستخدم و<b>مستني رد من البرنامج</b>.'] : ['Lecture examples: a mouse click, a double click, a right click, a keyboard stroke, a screen swipe.', 'Any of them should be <b>handled by the programmer</b> in order to give the appropriate response.', 'The revision sheet: an action taken by the user and <b>waiting for a response from the application</b>.']} />
          <${Hand}>${t('user acts, program answers', 'المستخدم يعمل، والبرنامج يرد')}</${Hand}>`, 7),

        page(html`
          <${H3}>${t('Three players', 'تلات لاعيبة')}</${H3}>
          <${TB} cols="92px 1fr 1fr" rows=${A ? [['اللاعب', 'هو مين', 'مثال'], ['Source', 'الـ component اللي حصل عليه الفعل', '<code>button1</code>'], ['Event', 'الـ object اللي عارف إيه اللي حصل', '<code>ActionEvent e</code>'], ['Listener', 'الـ object اللي الـ method بتاعته بتتنده', '<code>this</code>']] : [['Player', 'Who is it', 'Example'], ['Source', 'the component', '<code>button1</code>'], ['Event', 'the object that knows what happened', '<code>ActionEvent e</code>'], ['Listener', 'the object whose method is called', '<code>this</code>']]} />
          ${S('Programs that wait for events and respond to them are called <b>event driven</b> (book, Chapter 7). After the window appears the program <b>waits</b>, and each user action makes a method run ‡.', 'البرامج اللي بتستنى events وترد عليها اسمها <b>event driven</b> (الكتاب، Chapter 7). بعد ما الشباك يظهر البرنامج <b>بيستنى</b>، وكل فعل من المستخدم بيشغّل method ‡.')}
          <${Talk} who="interp" flip=${true}>${t('Alive and listening. I sit behind the window and wait for you.', 'عايش وسامع. قاعد ورا الشباك ومستنيك.')}</${Talk}>`, 7),

        page(html`
          <${H2}>${t('The 3 steps. Learn them by heart', 'التلات خطوات. احفظهم')}</${H2}>
          <${P} small=${true}>${X('<b>Step 1. Implement the appropriate interface</b> for the case.', 'أول خطوة: <b>اعمل implements للـ interface المناسبة</b>.')}</${P}>
          <${Code} lines=${C.st1} />
          <${P} small=${true}>${X('<b>Step 2. Override ALL methods</b> predefined in the implemented interface.', 'تاني خطوة: <b>اعمل override لكل الـ methods</b> اللي في الـ interface.')}</${P}>
          <${Code} lines=${C.st2} />
          <${P} small=${true}>${X('<b>Step 3. Add the appropriate listener</b> to the component that responds to the user.', 'تالت خطوة: <b>ضيف الـ listener المناسب</b> للـ component اللي هيرد على المستخدم.')}</${P}>
          <${Code} lines=${C.st3} />
          <${Hand}>${t('implement, override, add', 'بالترتيب: implement وبعدها override وبعدها add')}</${Hand}>`, 8),

        page(html`<${Fig} name="oo-click" head=${t('Follow one click. Then remove a step', 'امشي ورا ضغطة واحدة، وبعدها شيل خطوة')} />`, 8),

        page(html`
          <${H3}>${t('The three steps in one small class', 'التلات خطوات في class صغير')}</${H3}>
          <${Code} lines=${C.test} />
          <${Hand}>${t('this = the present object, and it is a listener', 'كلمة this = الـ object نفسه، وهو listener')}</${Hand}>`, 8),

        page(html`
          <${H3}>${t('One step is missing. What do you see?', 'خطوة ناقصة. هتشوف إيه؟')}</${H3}>
          <${TB} cols="92px 1fr" rows=${A ? [['الناقص', 'اللي بيحصل'], ['خطوة 1', 'السطر <code>addActionListener(this)</code> مش بيعمل compile'], ['خطوة 2', 'الـ class مش بيعمل compile'], ['خطوة 3', 'البرنامج بيشتغل والزرار ظاهر، بس <b>الضغط مش بيعمل حاجة</b> ‡']] : [['Missing', 'What happens'], ['step 1', '<code>addActionListener(this)</code> does not compile'], ['step 2', 'the class does not compile'], ['step 3', 'it runs, the button appears, but <b>pressing it does nothing</b> ‡']]} />
          <${Dumb} qa=${A ? [['محتاج method واحدة من سبعة. أكتب الباقي؟', 'أيوه، <b>ALL معناها كلهم</b>. الباقي ممكن body فاضي <code>{ }</code>.'], ['لو كتبت <code>actionPerformed( )</code> من غير parameter؟', 'دي method تانية: <b>overloading مش overriding</b>. الأصلية لسه ناقصة والكود مش هيعمل compile ‡.']] : [['I need one method of seven. Must I write the rest?', 'Yes, <b>ALL means all</b>. The others may have an empty body <code>{ }</code>.'], ['What if I write <code>actionPerformed( )</code> with no parameter?', 'That is a different method: <b>overloading, not overriding</b>. The real one is still missing, so it does not compile ‡.']]} />
          <${Hand} red=${true}>${t('and you never call actionPerformed yourself', 'وعمرك ما بتنده على الـ actionPerformed بنفسك')}</${Hand}>`, 8),

        page(html`<${Box} kind="exam">${qk('q-ev', [/^An action done by a user such as mouse click/, /^The following steps are involved in event handling/])}</${Box}>`, 8),

        page(html`<${Box} kind="exam">${qk('q-all', [/^When an interface is implemented, ……… methods/, /^When we implement an interface, the following is done/])}</${Box}>
          <${Hand}>${t('all, and overridden. Two words, one mark', 'كلمتين: all و overridden')}</${Hand}>`, 8),

        page(html`<${Box} kind="exam">${tf('tf-ov', [/^When an interface is implemented, we only override the needed/, /^When an interface is implemented, you override only the methods/])}</${Box}>
          <${Talk} who="lens">${t('"only the needed ones" comes back in every version of the exam. It is always wrong.', 'جملة "اللي محتاجه بس" بتيجي في كل نسخة من الامتحان، وهي غلط دايمًا.')}</${Talk}>`, 8),
        page(html`<${Box} kind="exam">${tf('tf-call', [/^Calling actionPerformed/, /^After overriding the method actionPerformed/, /^Method actionPerformed\( \) must be overridden and called/])}</${Box}>`, 8),
        page(html`
          <${Box} kind="exam" title=${t('Final essay, 5 to 7 marks', 'مقالي الفاينال، من 5 لـ 7 درجات')}>
          <${Q2} s="What is an event? State the basic steps required to handle an event showing code statements in java." /></${Box}>
          <${H3}>${t('A full answer has 4 pieces', 'الإجابة الكاملة 4 حتت')}</${H3}>
          <${OL} items=${A ? ['<b>التعريف</b> وبعده مثالين أو تلاتة.', '<b>Implement the appropriate interface</b> ومعاها سطر الـ class.', '<b>Override ALL methods</b> ومعاها <code>actionPerformed</code>.', '<b>Add the appropriate listener</b> ومعاها <code>button1.addActionListener(this);</code>'].map((x, i) => i ? 'خطوة ' + i + ': ' + x : x) : ['The <b>definition</b>, with two or three examples.', '<b>Implement the appropriate interface</b> + the class header.', '<b>Override ALL methods</b> + actionPerformed.', '<b>Add the appropriate listener</b> + <code>button1.addActionListener(this);</code>']} />
          ${S('For the full mark add the small class of a few pages back, with the comments 1, 2, 3.', 'عشان الدرجة كاملة زوّد الـ class الصغير اللي فات من كام صفحة، وعليه comments بأرقام 1 و 2 و 3.')}
          <${Hand}>${t('write each step in words AND in code', 'كل خطوة بالكلام وبالكود')}</${Hand}>`, 8),

        page(html`
          <${H2}>${t('GUITest: the program of the doctors', 'برنامج الدكاترة: GUITest')}</${H2}>
          ${S('A window 500 wide and 400 high at the top left corner of the screen, with three buttons side by side: <b>Print, Exit, Color</b>.', 'شباك عرضه 500 وارتفاعه 400 في الركن الشمال اللي فوق، وفيه 3 زراير جنب بعض: <b>Print</b> و <b>Exit</b> و <b>Color</b>.')}
          <${Code} lines=${C.g1} />
          <${UL} items=${A ? ['الـ <code>extends Frame</code> بتخلي الـ class نفسه <b>شباك</b>.', 'الـ <code>implements ActionListener</code> بتخليه <b>يسمع</b> الزراير (خطوة 1).', 'الكلام اللي بين القوسين هو المكتوب على الزرار.'] : ['<code>extends Frame</code> makes the class itself a <b>window</b>.', '<code>implements ActionListener</code> makes it able to <b>listen</b> (step 1).', 'The text in the parentheses is the label written on the button.']} />
        `, 9),

        page(html`
          <${Code} lines=${C.g2} />
          <${UL} items=${A ? ['الـ <code>setLayout(null)</code>: من غير ترتيب أوتوماتيك.', 'الـ <code>setBounds(x, y, width, height)</code>: المكان وبعده المقاس.', 'الـ <code>add(b1)</code> بتحط الزرار جوه الـ frame.', 'الـ <code>setVisible(true)</code> بتظهره، ومع false بتخفيه.', 'الـ Print بيخلص عند 150 والـ Exit بيبدأ عند 200: المسافة <b>50</b>.'] : ['<code>setLayout(null)</code>: no automatic arrangement, we place everything.', '<code>setBounds(x, y, width, height)</code>: the place, then the size.', '<code>add(b1)</code> puts the button inside the frame.', '<code>setVisible(true)</code> shows it, false hides it.', 'Print ends at 100 + 50 = 150 and Exit starts at 200: a gap of <b>50</b>.']} />
        `, 9),

        page(html`<${Fig} name="oo-window" head=${t('Watch the window appear', 'شوف الشباك وهو بيظهر')} />`, 9),

        page(html`
          <${H3}>${t('One method for three buttons', 'method واحدة لـ 3 زراير'.replace('method', 'الـ method'))}</${H3}>
          <${Code} lines=${C.g3} />
          ${S('<code>ae.getSource( )</code> answers: <b>which component was the source of the event?</b> We compare with <code>==</code>.', 'الـ <code>ae.getSource( )</code> بترد على سؤال: <b>مين الـ component اللي حصل عليه الـ event؟</b> وبنقارن بـ <code>==</code>.')}
          <${TB} cols="64px 1fr" rows=${A ? [['الزرار', 'الرد'], ['Print', 'بيكتب Welcom على الـ <b>console</b> (مكتوبة كده في الصورة)'], ['Exit', 'بيقفل البرنامج'], ['Color', 'خلفية الـ <b>frame</b> بتبقى زرقا']] : [['Button', 'Response'], ['Print', 'writes Welcom on the <b>console</b> (spelled this way in the picture)'], ['Exit', 'ends the program'], ['Color', 'the background of the <b>frame</b> becomes blue']]} />`, 9),

        page(html`<${Fig} name="oo-gui" head=${t('Press the buttons', 'اضغط على الزراير')} />`, 9),

        page(html`
          <${H3}>${t('"Which method is used to ...?"', 'سؤال: أنهي method بتعمل كذا؟')}</${H3}>
          <${TB} cols="178px 1fr" rows=${A ? [['Method', 'بتعمل إيه'], ['<code>setVisible(true/false)</code>', 'بتظهر الـ frame أو تخفيه'], ['<code>setBounds(x, y, w, h)</code>', 'المكان والمقاس'], ['<code>setSize(w, h)</code>', 'المقاس بس (الكتاب)'], ['<code>setTitle("...")</code>', 'عنوان الشباك (الكتاب)'], ['<code>setLayout(null)</code>', 'من غير ترتيب أوتوماتيك'], ['<code>add(b1)</code>', 'بتحط component جوه الـ container'], ['<code>setBackground(...)</code>', 'لون الخلفية'], ['<code>getSource( )</code>', 'مين عمل الـ event'], ['<code>getActionCommand( )</code>', 'الكلمة بتاعة الزرار (الكتاب)'], ['<code>isSelected( )</code>', 'الـ check box متعلم ولا لأ (الكتاب)'], ['<code>System.exit(0)</code>', 'بتقفل البرنامج']]
            : [['Method', 'What it does'], ['<code>setVisible(true/false)</code>', 'shows or hides the frame'], ['<code>setBounds(x, y, w, h)</code>', 'position and dimensions'], ['<code>setSize(w, h)</code>', 'dimensions only (book)'], ['<code>setTitle("...")</code>', 'title of the window (book)'], ['<code>setLayout(null)</code>', 'no automatic arrangement'], ['<code>add(b1)</code>', 'puts a component in the container'], ['<code>setBackground(...)</code>', 'background colour'], ['<code>getSource( )</code>', 'which component caused the event'], ['<code>getActionCommand( )</code>', 'the command text of the button (book)'], ['<code>isSelected( )</code>', 'is a check box ticked? (book)'], ['<code>System.exit(0)</code>', 'ends the program']]} />`, 10),

        page(html`<${Box} kind="exam">${qk('q-show', [/^The following method is called to show or hide/, /^You can specify the dimensions of a frame/])}</${Box}>`, 10),

        page(html`
          <${Dumb} qa=${A ? [['الـ getSource بترجّع اسم الزرار؟', 'لأ، بترجّع <b>الـ object</b> نفسه. الامتحان كاتب "اسم الزرار" وبرضه الإجابة <code>getSource( )</code>.'], ['ولو عايز الكلمة نفسها؟', 'الكتاب بيستخدم <code>getActionCommand( )</code>.'], ['ليه <code>show( )</code> غلط؟', 'بتظهر الشباك بس ومش بتخفيه، وكمان بقت deprecated ‡. السؤال بيقول show <b>or hide</b>.']] : [['Does getSource( ) return the name of the button?', 'No, the <b>object</b> itself. The exam writes "get the name of the pressed button" and still means <code>getSource( )</code>.'], ['And if I want the text?', 'The book uses <code>getActionCommand( )</code>.'], ['Why is <code>show( )</code> wrong?', 'The book uses it in ButtonTest, but it only shows a window and is deprecated ‡. The question says show <b>or hide</b>.']]} />
          <${Box} kind="watch">${S('The wrong choices are invented names that look logical: <code>view( )</code>, <code>setDimensions( )</code>, <code>getPressed( )</code>, <code>addListener( )</code>.', 'الاختيارات الغلط أسماء متألفة شكلها منطقي:<span class="ltr"><code>view( )</code> <code>setDimensions( )</code> <code>getPressed( )</code> <code>addListener( )</code></span>')}</${Box}>`, 10),

        page(html`
          <${H3}>${t('The name tells you the method', 'الاسم بيقولك الـ method')}</${H3}>
          ${S('The method that registers a listener is <b>add + the full name of the interface</b> ‡. Match them:', 'الـ method اللي بتسجّل الـ listener هي <b>add وبعدها اسم الـ interface كامل</b> ‡. وصّل:')}
          <${Match} id="m-add" left=${['ActionListener', 'WindowListener', 'MouseListener']} right=${['add<wbr>MouseListener<wbr>(this)', 'add<wbr>ActionListener<wbr>(this)', 'add<wbr>WindowListener<wbr>(this)']} answer=${[1, 2, 0]} />
          ${S('Mouse actions follow the same three steps. MouseListener has <b>5</b> methods to override: mouseClicked, mousePressed, mouseReleased, mouseEntered, mouseExited ‡.', 'الماوس بنفس التلات خطوات. الـ MouseListener فيها <b>5</b> methods كلهم لازم override ‡:<span class="ltr">mouseClicked, mousePressed, mouseReleased, mouseEntered, mouseExited</span>')}
          <${Hand}>${t('5 for the mouse, 7 for the window, 1 for the action', 'الماوس 5 والشباك 7 والـ action واحدة')}</${Hand}>`, 10),

        page(html`<${Box} kind="exam">${qk('q-src', [/^Which of these methods can be used to get the name of the pressed/, /^Which of these methods are used to register a mouse/])}</${Box}>`, 10),

        page(html`
          <${H2}>${t('The book\'s way: Swing', 'طريقة الكتاب: Swing')}</${H2}>
          ${S('A <b>button</b> is a graphical object that can be clicked, and that is all a user can do with it. In Swing its class is <code>JButton</code>. One click runs actionPerformed in <b>each</b> listener associated with it.', 'الـ <b>button</b> حاجة مرسومة بتتضغط، وده كل اللي المستخدم يعمله فيها. الـ class بتاعها في Swing هو <code>JButton</code>. والضغطة بتشغّل actionPerformed عند <b>كل</b> listener متسجّل عليها.')}
          <${Code} f=${t('The listener may be another class, not this', 'الـ listener ممكن يبقى class تاني مش this')} lines=${C.my} />
          <${Hand}>${t('one button, many listeners. one listener, many buttons', 'زرار واحد وكذا listener، أو العكس')}</${Hand}>`, 11),

        page(html`
          <${H3}>${t('A button needs a panel', 'الزرار محتاج panel')}</${H3}>
          <${Code} lines=${C.pan} />
          <${TB} cols="96px 1fr" rows=${A ? [['من بره لجوه', 'الدور'], ['<code>JFrame</code>', 'الشباك، وهو طبقات واحدة منهم الـ ContentPane'], ['ContentPane', 'هنا بنعمل add'], ['<code>JPanel</code>', 'شايل الزراير، ومينفعش يظهر لوحده'], ['<code>JButton</code>', 'اللي بيتضغط']] : [['Outside in', 'Its job'], ['<code>JFrame</code>', 'the window, made of layers; one is the ContentPane'], ['ContentPane', 'the place where we add'], ['<code>JPanel</code>', 'holds the buttons; cannot be displayed directly'], ['<code>JButton</code>', 'the thing you click']]} />
          <${Hand}>${t('after the colour changes: repaint( )', 'بعد ما اللون يتغير بننده repaint')}</${Hand}>`, 11),

        page(html`
          <${H3}>${t('The frame that can close itself', 'الـ frame اللي بيعرف يقفل')}</${H3}>
          <${Code} lines=${C.frm} />
          ${S('A JFrame generates <b>seven types of events</b>, so WindowListener has 7 methods: windowClosing, windowActivated, windowClosed, windowDeactivated, windowDeiconified, windowIconified, windowOpened.', 'الـ JFrame بيطلع <b>7 أنواع events</b>، عشان كده الـ WindowListener فيها 7 methods:<span class="ltr">windowClosing, windowActivated, windowClosed, windowDeactivated, windowDeiconified, windowIconified, windowOpened</span>')}`, 11),

        page(html`
          <${Dumb} qa=${A ? [['ليه الستة الباقيين مكتوبين فاضيين؟', 'اسمهم <b>stubs</b> (dummies). لازم يتكتبوا عشان ALL methods، والـ <code>windowClosing</code> بس هي اللي فيها شغل.'], ['لو windowClosing فاضية؟', 'الشباك هيختفي، بس البرنامج <b>هيفضل شغال "invisibly"</b>.'], ['مين بيختار أنهي method من السبعة؟', 'الـ Swing لوحدها. إنت مش بتكتب أي if هنا.']] : [['Why are the other six written empty?', 'They are <b>stubs</b> (dummies). ALL methods must be there; only <code>windowClosing</code> does something.'], ['What if windowClosing is empty too?', 'The window disappears, but the Java program <b>continues to run "invisibly"</b>.'], ['Who picks one of the seven?', 'Swing decides by itself. We write no case analysis.']]} />
          <${Code} f=${t('main shows it', 'الـ main بتظهره')} lines=${['JFrame frame = new ButtonFrame( );', 'frame.show( );']} />
          ${S('Today we write <code>frame.setVisible(true)</code> ‡. The window: title "ButtonTest", 300 by 200, one button, Red.', 'دلوقتي بنكتب <code>frame.setVisible(true)</code> ‡. الشباك عنوانه "ButtonTest" ومقاسه 300 في 200، وفيه زرار واحد Red.')}`, 11),

        page(html`
          <${H3}>${t('Three buttons, one listener', '3 زراير و listener واحد'.replace('3', 'تلات'))}</${H3}>
          ${S('Yellow, Blue and Red in one panel. The panel listens to all three, so it handles events from <b>multiple sources</b> and must ask who it was.', 'الزراير Yellow و Blue و Red في panel واحد. الـ panel بيسمع للتلاتة، يعني عنده events من <b>أكتر من source</b> ولازم يسأل مين.')}
          <${Code} lines=${C.src} />
          <${Box} kind="brain">${S('Why start with <code>getBackground( )</code>?', 'ليه بدأنا بـ <code>getBackground( )</code>؟')}
            <${Reveal} id="r-bg">${S('It reads the <b>current</b> colour first. If no condition is true, the background stays as it was.', 'بتقرا اللون <b>الحالي</b> الأول. لو مفيش شرط اتحقق، الخلفية تفضل زي ما هي.')}</${Reveal}></${Box}>`, 12),

        page(html`
          <${H3}>${t('Two panels: getSource is not enough', 'اتنين panels: الـ getSource مش كفاية')}</${H3}>
          ${S('Now each click must colour <b>both</b> panels. But a panel has references only to <b>its own</b> three buttons. The solution: give each button a text, the <b>ActionCommand</b>.', 'دلوقتي كل ضغطة لازم تلوّن <b>الاتنين</b>. بس كل panel معاه references لـ <b>زرايره هو</b> بس. الحل: كل زرار ياخد كلمة اسمها <b>ActionCommand</b>.')}
          <${Code} lines=${C.cmd} />
          ${S('The panel offers its own method. It is written by the programmer, it is <b>not</b> a ready Java method:', 'الـ panel بيقدّم method بتاعته. المبرمج هو اللي كاتبها، <b>مش</b> جاهزة في Java:')}
          <${Code} lines=${C.add6} />
          <${Hand}>${t('texts are compared with equals', 'الكلام بيتقارن بـ equals')}</${Hand}>`, 12),

        page(html`<${Fig} name="oo-twopanels" head=${t('Press one button. How many panels change?', 'اضغط زرار واحد. كام panel هيتغير؟')} />`, 12),

        page(html`
          <${H3}>${t('Four calls and a place for each panel', 'أربع نداءات ومكان لكل panel')}</${H3}>
          <${Code} f=${t('In the frame', 'جوه الـ frame')} lines=${C.four} />
          ${S('Each panel becomes a listener for <b>both</b> sets of buttons. North and South keep the two panels from overlapping.', 'كل panel بقى listener لـ <b>الست زراير</b>. والـ North والـ South عشان الاتنين ميركبوش على بعض.')}
          ${S('We ran it: Blue in b1 makes both blue, then Red in b2 makes both red.', 'جربناها: Blue من الأول خلت الاتنين أزرق، وبعدها Red من التاني خلت الاتنين أحمر.')}
          <${Box} kind="brain">${S('Delete the call <code>b1.addListener(b2)</code>. Press Blue in b1. What changes?', 'امسح السطر <code>b1.addListener(b2)</code> واضغط Blue في الأول. إيه اللي يتغير؟')}
            <${Reveal} id="r-four">${S('Only b1. Panel b2 is no longer registered on the buttons of b1.', 'الأول بس، لأن التاني مبقاش متسجّل على زراير الأول.')}</${Reveal}></${Box}>`, 12),

        page(html`
          <${H2}>${t('Check boxes: a button that remembers', 'الـ check box: زرار بيفتكر')}</${H2}>
          <${Def}>${X('A <b>checkbox</b> is a button with a <b>one-bit state</b>: "selected" or "not selected". Class <code>JCheckBox</code>.', 'الـ <b>checkbox</b> زرار ليه <b>one-bit state</b>: يا selected يا not selected. الـ class اسمه <code>JCheckBox</code>.')}</${Def}>
          <${Code} lines=${C.cb} />
          <${UL} items=${A ? ['كل اللي بيحصل عليه ضغطة، فالـ listener هو نفسه: <b><code>ActionListener</code></b>. والضغطة بتعمل <b>toggle</b>.', 'الـ <code>isSelected( )</code> بتقرا الحالة، والـ <code>setSelected(false)</code> بتحددها.', 'الـ panel جوه JFrame اسمه <code>CheckBoxFrame</code> (عنوانه "BoxTest"، ومقاسه 300 في 200، وهو WindowListener لنفسه)، والـ main في <code>CheckBoxTest</code>.'] : ['The only action is a click, so its listener is the same: <b><code>ActionListener</code></b>. A click <b>toggles</b> the state.', '<code>isSelected( )</code> reads the state, <code>setSelected(false)</code> sets it.', 'The panel sits in a JFrame, <code>CheckBoxFrame</code> ("BoxTest", 300 by 200, its own WindowListener); <code>CheckBoxTest</code> has main.']} />`, 13),

        page(html`
          <${Code} lines=${C.cbIf} />
          <${TB} cols="70px 70px 1fr" rows=${A ? [['Red', 'Blue', 'الخلفية'], ['لأ', 'لأ', 'مش بتتغير'], ['لأ', 'أيوه', 'أزرق (blue)'], ['أيوه', 'لأ', 'أحمر (red)'], ['أيوه', 'أيوه', 'أخضر (green)']] : [['Red', 'Blue', 'Background'], ['no', 'no', 'does not change'], ['no', 'yes', 'blue'], ['yes', 'no', 'red'], ['yes', 'yes', 'green']]} />
          <${Box} kind="watch">${S('Three separate ifs, <b>not else if</b>. With both ticked the colour becomes blue, then red, then green. <b>The last one wins.</b>', 'تلات ifs منفصلين، <b>مش else if</b>. لو الاتنين متعلمين اللون بيبقى أزرق وبعدها أحمر وبعدها أخضر. <b>الأخيرة بتكسب.</b>')}</${Box}>`, 13),

        page(html`<${Fig} name="oo-checkbox" head=${t('Tick, untick, and change the order', 'علّم وشيل، وغيّر الترتيب')} />`, 13),
        page(html`
          <${Box} kind="pencil" title=${t('Four errors. Tap them', 'فيه 4 أخطاء. اضغط عليهم')}>
          <${Spot} id="sp-err" lines=${C.err} bad=${[4, 10, 13, 17]} /></${Box}>`, 'Exercise'.replace('Exercise', t('Find the errors', 'طلّع الأخطاء'))),

        page(html`
          <${H3}>${t('Find, justify, correct', 'طلّع وبرّر وصلّح')}</${H3}>
          <${TB} cols="1fr 1.1fr 1fr" rows=${A ? [['الغلط', 'السبب', 'التصحيح'], ['<code>abstract double area( ) { }</code>', 'الـ abstract method ملهاش body', '<code>abstract double area( );</code>'], ['<code>{ this.r = r; }</code>', 'الأب عنده constructor بـ String بس، ولازم ننده عليه الأول', '<code>{ super(n); this.r = r; }</code>'], ['<code>void print( )</code>', 'الـ method في الـ interface نوعها public، ومينفعش نضيّقها', '<code>public void print( )</code>'], ['<code>new Shape("any")</code>', 'الـ abstract class مينفعش نعمل منه object', 'امسح السطر']] : [['Error', 'Reason', 'Correction'], ['<code>abstract double area( ) { }</code>', 'an abstract method has no body', '<code>abstract double area( );</code>'], ['<code>{ this.r = r; }</code>', 'Shape has only a constructor with a String, so call it first', '<code>{ super(n); this.r = r; }</code>'], ['<code>void print( )</code>', 'the interface method is public; the new one cannot be weaker', '<code>public void print( )</code>'], ['<code>new Shape("any")</code>', 'an abstract class cannot be instantiated', 'delete the line']]} />
          <${Scr} out=${['Coin 12.56']} note=${t('Output after the corrections', 'الناتج بعد التصحيح')} />
          ${S('3.14 * 2 * 2 = 12.56', 'الحساب:<span class="ltr">3.14 * 2 * 2 = 12.56</span>')}`),

        page(html`
          <${Bullets} items=${A ? ['الـ abstract class مينفعش منه object، بس ممكن يبقى فيه constructor و methods كاملة.', 'الـ abstract method ليها signature وبعدها semicolon.', 'الـ interface هي blueprint للـ class، فيها functions من غير body، وغالبًا للـ event handling.', 'الـ methods جواها public abstract، والـ fields جواها public static final.', 'النوع Single بيورث من class واحد، والنوع Multiple معاه كمان interface أو أكتر.', 'الـ event: فعل من المستخدم محتاج رد من البرنامج.', 'الخطوات: اعمل implements، وبعدها override لكل الـ methods، وبعدها ضيف الـ listener.', 'لغة Java هي اللي بتنده <code>actionPerformed</code>.', 'الـ <code>getSource( )</code> بترجّع الـ object، والـ <code>getActionCommand( )</code> بترجّع الكلمة.'] : ['An abstract class cannot be instantiated, but it may have a constructor and complete methods.', 'An abstract method: a signature and a semicolon.', 'An interface is a blueprint of a class: functions with no body, usually for event handling.', 'Its methods are public abstract; its fields are public static final.', 'Single: extends only one class. Multiple: only one class plus one or more interfaces.', 'Event: an action done by the user which needs a response from the running application.', 'Steps: implement the interface, override ALL methods, add the listener.', 'Java calls <code>actionPerformed</code>, never you.', '<code>getSource( )</code> returns the object, <code>getActionCommand( )</code> its text.']} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('The bell rang, and you answered', 'الجرس رن، وإنت رديت')}</${H1}>
            <${P}>${t('Now try the questions, or read the notes again.', 'دلوقتي جرّب الأسئلة، أو راجع الشرح.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [7], t: Date.now() } }}>${t('Quiz on Lecture 7', 'كويز على المحاضرة 7')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 7, cardFocus: null }}>${t('Flashcards', 'كروت المراجعة')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 7, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
            <${Hand}>${t('next: draw the program before you write it', 'اللي جاي: نرسم البرنامج قبل ما نكتبه')}</${Hand}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
