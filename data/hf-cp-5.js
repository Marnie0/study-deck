// Head First chapter for Computer Programming Lecture 5 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Repetition: the three loops, the four steps of for, sums, nested loops and shapes, while (factorial, binary, sentinel, validation), do…while, pseudocode, infinite loops,
// break and continue, find the error, the sheet programs. Every fact comes from the lecture's notes; every program was compiled and run.
(function () {
  const H = window.HF; H.chapters.cp = H.chapters.cp || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';
  const TT = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  if (!document.getElementById('hf-css-cp5')) {
    const s = document.createElement('style'); s.id = 'hf-css-cp5';
    s.textContent = `
.hfb .hf-code, .hfb .hf-cp5-tb, .hfb .hf-cp5-svg, .hfb .hf-cp5-tf code, .hfb .hf-mcq code, .hfb .hf-mcq pre{ font-variant-ligatures:none; }
.hfb .hf-cp5-snug .hf-mcq pre{ font-size:11.5px; line-height:1.28; padding:6px 10px; margin:4px 0; }
.hfb .hf-cp5-snug .hf-mcq .hf-opts button{ padding:3px 9px; }
.hfb .hf-cp5-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-cp5-tb > span{ padding:4px 6px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; overflow-wrap:anywhere; }
.hfb .hf-cp5-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-cp5-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-cp5-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-cp5-tb.mono > span:not(.h):not(.k){ font-family:var(--mono); font-size:13px; } .hfb .hf-cp5-tb.mono > span{ text-align:center; padding:4px 3px; }
.hfb .hf-cp5-tb code{ font-family:var(--mono); font-size:13px; }
.hfb .hf-cp5-svg{ display:block; width:100%; height:auto; direction:ltr; }
.hfb .hf-cp5-svg text{ font:500 14px/1 var(--body); fill:var(--ink); } .hfb .hf-cp5-svg text.b{ font-weight:800; } .hfb .hf-cp5-svg text.yn{ font-weight:700; fill:var(--hf-hand); }
.hfb .hf-cp5-svg .sh{ fill:var(--paper); stroke:var(--hf-line); stroke-width:1.8; } .hfb .hf-cp5-svg .sh.c{ fill:color-mix(in srgb, var(--hf-k) 14%, var(--paper)); stroke:var(--hf-k); }
.hfb .hf-cp5-svg .ln{ fill:none; stroke:var(--hf-line); stroke-width:1.6; } .hfb .hf-cp5-svg .hd{ fill:var(--hf-line); }
.hfb .hf-cp5-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-cp5-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; }
.hfb .hf-cp5-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); }
.hfb .hf-cp5-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-cp5-two p{ line-height:1.52; }
.hfb .hf-cp5-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; }
.hfb .hf-cp5-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-cp5-ol li > i{ position:absolute; left:0; top:0; width:20px; height:20px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/20px var(--body); text-align:center; font-style:normal; }
.hf-ar .hf-cp5-ol li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-cp5-ol li > i{ left:auto; right:0; top:1px; }
.hfb .hf-cp5-ol code{ font-family:var(--mono); font-size:.88em; background:var(--hf-grey); padding:0 3px; border-radius:3px; }
.hfb .hf-cp5-scr{ border:1.5px solid var(--hf-line); border-radius:6px; padding:5px 9px 6px; direction:ltr; text-align:left; background:var(--paper); }
.hfb .hf-cp5-scr small{ display:block; font:700 12px/1.3 var(--body); color:var(--graphite); }
.hfb .hf-cp5-scr div{ font:600 13.5px/1.38 var(--mono); white-space:pre-wrap; color:var(--ink); }
.hfb .hf-cp5-tf{ display:grid; gap:9px; direction:ltr; text-align:left; }
.hfb .hf-cp5-tf .r{ display:grid; grid-template-columns:minmax(0,1fr) auto; gap:4px 8px; align-items:center; border-bottom:1px dotted var(--faint); padding-bottom:7px; }
.hfb .hf-cp5-tf .r p{ margin:0; font:600 14px/1.32 var(--body); color:var(--ink); } .hfb .hf-cp5-tf .r small{ display:block; font:600 12px/1.3 var(--body); color:var(--graphite); }
.hfb .hf-cp5-tf .b{ display:flex; gap:5px; } .hfb .hf-cp5-tf button{ width:38px; height:34px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); font:800 14px/1 var(--body); cursor:pointer; }
.hfb .hf-cp5-tf button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-cp5-tf button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-cp5-why{ margin:9px 0 0; min-height:76px; font-size:13.5px; line-height:1.38; color:var(--ink); background:var(--hf-grey); border-radius:6px; padding:7px 9px; } .hf-ar .hf-cp5-why{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-cp5-c .hf-code{ font-size:13.5px; line-height:1.36; padding:6px 10px; } .hfb .hf-cp5-c .hf-code > div{ min-height:1.36em; }
.hfb .hf-cp5-q{ margin:0; direction:ltr; text-align:left; font:600 14px/1.36 var(--body); color:var(--ink); }
`;
    document.head.appendChild(s);
  }

  // flowchart drawings with the standard shapes: term (oval), io (parallelogram), proc (rectangle), dec (diamond), dot (UML circle), act (UML action)
  const P = a => a.map(p => p.join(',')).join(' ');
  function Shape({ t, x, y, w, h, c }) {
    const l = x - w / 2, r = x + w / 2, a = y - h / 2, b = y + h / 2, k = 'sh ' + (c || '');
    if (t === 'term') return html`<rect x=${l} y=${a} width=${w} height=${h} rx=${h / 2} className=${k} />`;
    if (t === 'act') return html`<rect x=${l} y=${a} width=${w} height=${h} rx="9" className=${k} />`;
    if (t === 'io') return html`<polygon points=${P([[l + 11, a], [r, a], [r - 11, b], [l, b]])} className=${k} />`;
    if (t === 'dec') return html`<polygon points=${P([[x, a], [r, y], [x, b], [l, y]])} className=${k} />`;
    if (t === 'dot') return html`<g>${c === 'end' && html`<circle cx=${x} cy=${y} r=${h / 2} className="sh" />`}<circle cx=${x} cy=${y} r=${c === 'end' ? h / 2 - 4 : h / 2} className="hd" /></g>`;
    return html`<rect x=${l} y=${a} width=${w} height=${h} className=${k} />`;
  }
  const tip = p => { const [x, y] = p[p.length - 1], [u, v] = p[p.length - 2], g = Math.atan2(y - v, x - u), q = d => [x - 9 * Math.cos(g + d), y - 9 * Math.sin(g + d)].map(z => z.toFixed(1)); return P([[x, y], q(.46), q(-.46)]); };
  // n: [type, x, y, w, h, [lines], class]; e: [[points], label, labelX, labelY]
  const Chart = ({ W = 328, h, n, e, label }) => html`<svg className="hf-cp5-svg hf-in" viewBox=${`0 0 ${W} ${h}`} role="img" aria-label=${label}>
    ${e.map(([p, l, x, y], j) => html`<g key=${'e' + j}><polyline points=${P(p)} className="ln" /><polygon points=${tip(p)} className="hd" />${l && html`<text x=${x} y=${y} className="yn">${l}</text>`}</g>`)}
    ${n.map(([t, x, y, w, hh, s, c], j) => html`<g key=${j}><${Shape} t=${t} x=${x} y=${y} w=${w} h=${hh} c=${c} />${s.map((q, i) => html`<text key=${i} x=${x} y=${y + 5 + (i - (s.length - 1) / 2) * 17} textAnchor="middle" className=${t === 'term' ? 'b' : ''}>${q}</text>`)}</g>`)}</svg>`;
  const Scr = ({ out, note }) => html`<div className="hf-cp5-scr hf-in"><small>${note || 'Screen'}</small>${out.map((x, i) => html`<div key=${i}>${x}</div>`)}</div>`;

  // several of the doctors' True / False questions together: tap T or F, one place for the reason
  function TrueFalse({ id, qs }) {
    const ar = useAr(), [pick, setPick] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null), L = last == null ? null : qs[last], p = pick[last];
    return html`<div><div className="hf-cp5-tf hf-in">${qs.map(([q], j) => html`<div key=${j} className="r"><p><small>${q.src}</small>${TT(q.q)}</p><span className="b">${['T', 'F'].map((x, k) => html`<button key=${x} aria-label=${k ? 'False' : 'True'} aria-pressed=${String(pick[j] === k)} className=${pick[j] == null ? '' : k === q.a ? 'ok' : k === pick[j] ? 'no' : ''} onClick=${() => { if (pick[j] == null) setPick(Object.assign({}, pick, { [j]: k })); setLast(j); }}>${x}</button>`)}</span></div>`)}</div>
      <p className="hf-cp5-why" dir=${ar ? 'rtl' : 'ltr'}>${!L ? (ar ? 'اختار T أو F، والسبب هيظهر هنا.' : 'Tap T or F. The reason appears here.') : TT(ar && L[1] && L[1][p] ? L[1][p] : L[0].o[p][1])}</p></div>`;
  }

  // the programs of this book (each one compiled with g++ and run; the outputs printed on the pages are its real outputs)
  const C = {
    five: ['cout << " Good morning \\n";', 'cout << " Good morning \\n";', 'cout << " Good morning \\n";', 'cout << " Good morning \\n";', 'cout << " Good morning \\n";'],
    fiveLoop: ['for (int i = 1; i <= 5; i++)', '  cout << " Good morning \\n";'],
    comma: ['int n, i;', 'for (n = 0, i = 100;', '     n != i; n++, i--)', '{', '  // whatever here...', '}', 'cout << n << " " << i;'],
    scope: ['int i;   // before the loop', 'for (i = 0; i < 3; i++)', '  cout << i;', 'cout << " then " << i;'],
    count: ['#include <iostream>', 'using namespace std;', '', 'int main() {', '  for (int n = 10; n > 0; n--)', '  {', '    cout << n << ", ";', '  }', '  cout << "FIRE!\\n";', '  return 0;', '}'],
    one5: ['for (int i = 1; i <= 5; ++i) {', '  cout << i << " ";', '}'],
    sum: ['#include <iostream>', 'using namespace std;', 'int main() {', '  int sum = 0;', '  for (int i = 0; i <= 10; i++)', '  {', '    sum = sum + i;', '  }', '  cout << "Summation = "', '       << sum;', '  return 0;', '}'],
    firstN: ['int num, sum;', 'sum = 0;', 'cout << "Enter a positive "', '     << "integer: ";', 'cin >> num;', 'for (int i = 1; i <= num; ++i)', '{', '  sum += i;', '}', 'cout << "Sum = " << sum;'],
    tables: ['int x, i, j;', 'cout << "enter x: ";', 'cin >> x;', 'cout << "\\n\\n";', 'for (i = 1; i <= x; i++)', '{', '  for (j = 1; j <= x; j++)', '    cout << i << "*" << j', '         << "=" << i * j', '         << endl;', '  cout << "============="', '       << endl;', '}'],
    nums: ['for (int row = 1; row <= 5;', '     row++)', '{', '  for (int num = 1; num <= row;', '       num++)', '    cout << row << " ";', '  cout << endl;', '}'],
    star: ['cin >> n;', 'for (int row = 1; row <= n;', '     row++)', '{', '  for (int star = 1;', '       star <= row; star++)', '    cout << "* ";', '  cout << endl;', '}'],
    down: ['cin >> N;', 'for (int Row = 1; Row <= N;', '     Row++) {', '  for (int Stars = 1;', '       Stars <= (N + 1 - Row);', '       Stars++)', '    cout << "*";', '  cout << endl;', '}'],
    slide5: ['for (int star = 5; star >= row;', '     star--)'],
    natural: ['int num = 1;', 'while (num <= 5)', '{', '  cout << num << "\\n";', '  num++;', '}'],
    morning: ['int i = 0;   // initialization', 'while (i < 5)          // test', '{', '  cout << "Good morning\\n";', '  i++;               // update', '}'],
    threeFor: ['for (int i = 3; i <= 15;', '     i += 4)', '  cout << i << " ";'],
    threeWhile: ['int i = 3;', 'while (i <= 15) {', '  cout << i << " ";', '  i += 4;', '}'],
    threeDo: ['int i = 3;', 'do {', '  cout << i << " ";', '  i += 4;', '} while (i <= 15);'],
    fact: ['#include <iostream>', 'using namespace std;', '', 'int main() {', '  int num = 1, c = 1, res = 1;', '  cout << "Enter a number: ";', '  cin >> num;', '  while (c <= num)', '  {', '    res = res * c;', '    c++;', '  }', '  cout << "Factorial = "', '       << res;', '  return 0;', '}'],
    fact2: ['int N, Fact = 1;', 'cin >> N;', 'while (N >= 1)', '{', '  Fact = Fact * N;', '  N = N - 1;', '}', 'cout << Fact;'],
    binary: ['int num, bin;', 'cout << "Enter a decimal "', '     << "number: ";', 'cin >> num;', 'cout << "The binary "', '     << "equivalent of "', '     << num << " is ";', 'while (num != 0)', '{', '  bin = num % 2;', '  cout << bin;', '  num = num / 2;', '}'],
    binRight: ['int num, result = 0, place = 1;', 'cin >> num;', 'while (num != 0)', '{', '  result = result', '         + (num % 2) * place;', '  place = place * 10;', '  num = num / 2;', '}', 'cout << result;'],
    lab: ['int number, sum = 0;', 'cout << "Enter a number: ";', 'cin >> number;', 'while (number >= 0) {', '  sum += number;', '  cout << "Enter a number: ";', '  cin >> number;', '}', 'cout << "\\nThe sum is " << sum', '     << endl;'],
    p999: ['int number;', 'cout << "Enter a number "', '     << "(999 to stop): ";', 'cin >> number;', 'while (number != 999) {', '  if (number >= 100)', '    cout << number << endl;', '  cout << "Enter a number "', '       << "(999 to stop): ";', '  cin >> number;', '}'],
    digits: ['int number, sum = 0;', 'cout << "Please enter number ";', 'cin >> number;', 'if (number < 0)', '  number = -number;', 'while (number > 0) {', '  sum = sum + number % 10;', '  number = number / 10;', '}', 'cout << "The sum =" << sum;'],
    valid: ['int mark, invalid = 0;', 'cin >> mark;', 'while (mark < 0', '       || mark > 100) {', '  invalid++;', '  cin >> mark;', '}', 'cout << mark << " " << invalid;'],
    passed: ['float mark;  int invalid = 0;', 'cout << "Enter the mark: ";', 'cin >> mark;', 'while (mark < 0', '       || mark > 100) {', '  invalid++;', '  cout << "Invalid, again: ";', '  cin >> mark;', '}', 'if (mark > 50)', '  cout << "Passed" << endl;', 'else', '  cout << "Failed" << endl;', 'cout << "Invalid entries = "', '     << invalid << endl;'],
    series: ['int counter = 1;', 'do', '{', '  cout << counter << " ";', '  ++counter;', '} while (counter <= 10);', 'cout << endl;'],
    break2: ['int sum = 0, num;', 'for (int count = 0; count < 10;', '     ++count) {', '  cout << "Enter a number "', '       << "to add, "', '       << "or 0 to exit: ";', '  cin >> num;', '  if (num == 0)', '    break;', '  sum += num;', '}', 'cout << "The sum of all "', '     << "the numbers you "', '     << "entered is " << sum;'],
    break3: ['int num;', 'while (true)   // infinite loop', '{', '  cout << "Enter 0 to exit or "', '    << "anything else to "', '    << "continue: ";', '  cin >> num;', '  if (num == 0)', '    break;', '}', 'cout << "We\'re out!\\n";'],
    cont1: ['for (int count = 1;', '     count <= 10;', '     ++count)', '{', '  if (count == 5)', '    continue;', '  cout << count << " ";', '}', 'cout << "\\nUsed continue to "', '     << "skip printing 5"', '     << endl;'],
    sheet17: ['int i = 10;', 'while (i < 20) {', '  i++;          // update first', '  if (i == 14 || i == 15', '      || i == 17)', '    continue;', '  cout << i << " ";', '}'],
    cont5: ['for (int i = 5; i <= 50;', '     i += 5)', '{', '  if (i == 25 || i == 45)', '    continue;', '  cout << i << " ";', '}'],
    bad5: ['int total =0, counter =50,', '    average, number;', 'cout<< "Enter 50 numbers, one"', '       " at a time";', 'Do', '{cout<< " Enter a number";', ' cin>> number;', ' total + number = total;', ' number = number + 1;}', ' while (counter >50);', 'average = number + counter;', 'cout<< "The average is: "', '    << average;'],
    good5: ['int total = 0, counter = 0,', '    average, number;', 'cout<< "Enter 50 numbers, one"', '       " at a time";', 'do', '{cout<< " Enter a number";', ' cin>> number;', ' total = total + number;', ' counter = counter + 1;}', ' while (counter < 50);', 'average = total / counter;', 'cout<< "The average is: "', '    << average;'],
    sheet12: ['float weight, sum = 0;', 'int light = 0, heavy = 0;', 'for (int i = 1; i <= 50; i++) {', '  cout << "Enter weight ";', '  cin >> weight;', '  while (weight < 10', '         || weight > 300) {', '    cout << "Invalid, again: ";', '    cin >> weight;', '  }', '  if (weight < 80) {', '    sum += weight;  light++;', '  }', '  if (weight > 100)  heavy++;', '}', 'if (light > 0)', '  cout << "Average below 80 = "', '       << sum / light << endl;', 'cout << "Heavier than 100 = "', '     << heavy << endl;'],
    sheet14: ['int age, accepted = 0;', 'int rejected = 0;', 'for (int i = 1; i <= 150;', '     i++) {', '  cin >> age;', '  while (age < 1 || age > 80)', '    cin >> age;', '  if (age > 12)', '    accepted++;', '  else', '    rejected++;', '}', 'cout << "Accepted = "', '     << accepted << endl;', 'cout << "Rejected = "', '     << rejected << endl;'],
    sheet16: ['float mark, sum = 0, average;', 'for (int i = 1; i <= 50; i++) {', '  cin >> mark;', '  while (mark<0 || mark>100)', '    cin >> mark;', '  sum += mark;', '}', 'average = sum / 50;', 'if (average >= 70)', '  cout << "Good performance";', 'else', '  cout << "Bad performance";'],
    posneg: ['float sum = 0;  int number;', 'int counterp = 0, countern = 0;', 'for (int i = 1; i <= 50; i++) {', '  cin >> number;', '  if (number >= 0) {', '    sum = sum + number;', '    counterp++;', '  }', '  else', '    countern++;', '}', 'if (counterp > 0)', '  cout << sum / counterp', '       << endl;', 'cout << countern << endl;'],
    survey: ['char type;', 'int senior = 0, adult = 0;', 'int child = 0;', 'cin >> type;', "while (type != 'Z') {", "  if (type == 'S')", '    senior = senior + 1;', "  else if (type == 'A')", '    adult = adult + 1;', "  else if (type == 'C')", '    child = child + 1;', '  cin >> type;', '}', 'cout << "Seniors " << senior', '     << endl;', 'cout << "Adults " << adult', '     << endl;', 'cout << "Children " << child', '     << endl;']
  };

  H.chapters.cp[5] = {
    title: 'Repetition: for, while, do…while', kicker: 'Chapter 5', run: 'for, while, do…while',
    ar: { title: 'التكرار: الـ for والـ while والـ do…while', kicker: 'الفصل 5', run: 'الـ for والـ while والـ do…while' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 5), arQ = ((window.AR && window.AR.cp && window.AR.cp.lectures && window.AR.cp.lectures[5]) || {}).quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without)
      const find = (re, src) => lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src);
      const ask = (id, re, src) => { const i = find(re, src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false), PQ = t('Practice questions', 'أسئلة تدريب');
      const tf = (id, res) => html`<${TrueFalse} id=${id} qs=${res.map(re => { const i = find(re, true); return [lec.quiz[i], arQ[i]]; })} />`;
      // part menu: names of the notes sections
      const SEC = A ? ["أوامر التكرار: 3 أنواع وإمتى نستخدم كل واحد", "أمر for: الشكل والـ 4 خطوات والـ flowchart", "برامج for: العد التنازلي والمجاميع", "الـ nested loops وجدول الضرب", "رسم الأشكال بالـ nested loops", "أمر while: الشرط في الأول", "برامج while: الـ factorial والتحويل لـ binary", "الـ loops اللي بتقف حسب المدخل: رقم إيقاف وتحقق وعدادات", "أمر do…while: الشرط في الآخر", "الـ pseudocode والـ infinite loops", "أمر break", "أمر continue", "طلع الغلط: أخطاء الـ loops في الامتحان", "برامج الـ Sheet: قراءة وتحقق وعد ومتوسط"]
        : ["Repetition statements: three types and when to use each", "The for statement: syntax, 4 steps, header and flowchart", "for programs: countdown, sums, first n numbers", "Nested loops and the time tables program", "Printing shapes with nested loops", "The while statement: pre tested loop", "while programs: factorial and decimal to binary", "Loops that stop on the input: sentinel, digits, validation, counters", "The do…while statement: post tested loop", "Pseudocode of the three loops, and infinite loops", "The break statement", "The continue statement", "Find the error: loop mistakes the exams use", "Sheet programs: read many values, validate, count and average"];
      let secWas = -1;
      const page = (el, sec) => { const go = typeof sec === 'number' && sec !== secWas && (sec > 0 || secWas < 0); if (go) secWas = sec; return { el, sec: typeof sec === 'number' ? (go ? SEC[sec] : undefined) : sec }; };
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const Q = s => html`<p className="hf-cp5-q">${T(s)}</p>`;
      const OL = ({ items, from = 1 }) => html`<ol className="hf-cp5-ol hf-in">${items.map((x, i) => html`<li key=${i}><i>${i + from}</i>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows, mono }) => html`<div className=${'hf-cp5-tb hf-in' + (mono ? ' mono' : '')} dir=${mono ? 'ltr' : null} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Code = ({ lines }) => html`<div className="hf-cp5-c"><${K.Code} lines=${lines} /></div>`;
      const Two = ({ a, b }) => html`<div className="hf-cp5-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      const out = t('Output', 'الناتج على الشاشة');
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Your teacher says: write "I will be on time" 100 times. You know <b>one</b> sentence and <b>one</b> number. How would you tell a computer to do it without typing 100 lines?', 'المدرس قالك اكتب "هاجي في ميعادي" 100 مرة. إنت معاك <b>جملة واحدة</b> و<b>رقم واحد</b>. تقول للكمبيوتر يعملها إزاي من غير ما تكتب 100 سطر؟')}</${Box}>
          <${P} small=${true}>${X('You need three things: something that <b>counts</b>, a <b>question</b> that says go on or stop, and a line that <b>changes the count</b>. That is this whole chapter.', 'محتاج تلات حاجات: حاجة <b>تعد</b>، و<b>سؤال</b> يقول كمّل ولا اقف، وسطر <b>يغيّر العداد</b>. هو ده الفصل كله.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Trace on paper</b> before you open an answer.', '<b>اعمل trace على ورقة</b> قبل ما تفتح الإجابة.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('True, but not on the slides, or the slide has a mistake.', 'معلومة صح بس مش في السلايدز، أو السلايد فيه غلطة.')}</span></div>
          </div>
          <${P} small=${true}>${X('To save room, many programs here show only what is inside <code>main</code>. In the exam write the full frame: <code>#include</code>, <code>using namespace std;</code>, <code>int main()</code>, <code>return 0;</code>.', 'عشان المساحة، برامج كتير هنا مكتوب منها اللي جوه <code>main</code> بس. في الامتحان اكتب الإطار كله: <code>#include</code> و <code>using namespace std;</code> و <code>int main()</code> و <code>return 0;</code>.')}</${P}>`, 0),

        page(html`
          <div className="hf-open"><div className="hf-chap"><span className="n">5</span><span className="t">${t('for, while, do…while, break, continue', 'الـ for والـ while والـ do…while')}</span></div></div>
          <${H1}>${t('Say it once, run it many times', 'اكتبها مرة، وشغّلها مرات')}</${H1}>
          <${Talk} who="dev">${t('I need this line five times. Copy, paste, paste, paste, paste?', 'عايز السطر ده خمس مرات. أعمل copy و paste أربع مرات؟')}</${Talk}>
          <${Talk} who="cpu" flip=${true}>${t('Tell me once, and tell me when to stop. Repeating is what I do best.', 'قولهالي مرة، وقولّي أقف إمتى. التكرار ده أحسن حاجة بعملها.')}</${Talk}>
          <${Box} kind="exam" title=${t('Why this chapter pays', 'الفصل ده بيجيب درجات')}>${S('Loops are in every final we have: true / false, "what prints", find the error, and a program for <b>10 marks</b>.', 'الـ loops موجودة في كل final معانا: صح وغلط، و"إيه الناتج"، وطلّع الغلطة، وبرنامج بـ <b>10 درجات</b>.')}</${Box}>`, 0),

        page(html`
          <${H2}>${t('Lab 5 starts with five equal lines', 'الـ Lab بيبدأ بخمس سطور زي بعض')}</${H2}>
          <${Code} lines=${C.five} />
          <${P}>${X('One loop with a counter prints the same five lines:', 'والـ loop الواحدة بعداد بتطبع نفس الخمس سطور:')}</${P}>
          <${Code} lines=${C.fiveLoop} />
          <${Def}>${X('A <b>repetition statement</b> (looping statement) performs the same action, or group of actions, repeatedly <b>while a condition remains true</b>. That condition is the <b>loop-continuation condition</b>.', 'الـ <b>repetition statement</b> (الـ loop) بيعيد نفس الأمر أو مجموعة أوامر <b>طول ما الشرط true</b>. والشرط ده اسمه <b>loop-continuation condition</b>.')}</${Def}>
          <${Hand}>${t('true = go round again, false = leave', 'الـ true يعني لف تاني، والـ false يعني اخرج')}</${Hand}>`, 0),

        page(html`
          <${H2}>${t('C++ has three of them', 'عندنا 3 أنواع')}</${H2}>
          <${TB} cols="78px 1fr 1fr 1fr" rows=${A ? [['', 'for', 'while', 'do…while'], ['الشرط', 'قبل الجسم', 'قبل الجسم', '<b>بعد</b> الجسم'], ['اسمها كمان', 'الـ pre tested ‡', 'الـ pre tested أو entry control', 'الـ post tested أو exit control'], ['أقل عدد', '0', '0', '<b>1</b>'], ['إمتى؟', 'العدد معروف', 'العدد مش معروف', 'لازم مرة على الأقل'], ['الـ semicolon', 'اتنين جوه القوس', 'مفيش', 'في الآخر، إجباري']] : [['', 'for', 'while', 'do…while'], ['Condition', 'before the body', 'before the body', '<b>after</b> the body'], ['Also called', 'pre tested ‡', 'pre tested, entry control', 'post tested, exit control'], ['Fewest runs', '0', '0', '<b>1</b>'], ['Best when', 'the count is known', 'the count is not known', 'it must run at least once'], ['Semicolon', 'two, inside ( )', 'none', 'at the end, required']]} />
          ${S('If the condition is false at the very beginning, the body of <b>for</b> and <b>while</b> does not run at all: zero or more times. <b>do…while</b> runs one or more times.', 'لو الشرط false من الأول، جسم الـ <b>for</b> والـ <b>while</b> مش هيتنفذ خالص: صفر أو أكتر. أما الـ <b>do…while</b> فمرة أو أكتر.')}
          <${Box} kind="watch">${S('The slide says for repeats "until a particular condition is satisfied". Precisely: it repeats <b>as long as</b> the condition is true ‡.', 'السلايد بتقول إن الـ for بتكرر لحد ما الشرط يتحقق. الأدق: بتكرر <b>طول ما</b> الشرط true ‡.')}</${Box}>`, 0),

        page(html`
          <${Box} kind="exam">${mq('x-known25', /^Which loop is best when number of iterations is known/)}<${Gap} h=${10} />${mq('x-known24', /^Which of the following loops is best when we know/)}</${Box}>`, 0),

        page(html`
          <${H2}>${t('for: four steps in one line', 'الـ for: أربع خطوات في سطر واحد')}</${H2}>
          <${Code} lines=${['for (initialization; condition;', '     increase/decrease)', '{', '  statement1;', '  statement2;', '}']} />
          <${OL} items=${A ? ['الـ <b>initialization</b>: بيدّي العداد قيمة البداية. بيتنفذ <b>مرة واحدة بس</b>.', 'الـ <b>condition</b>: لو true كمّل، ولو false الـ loop خلصت والجسم بيتساب.', 'الـ <b>statement</b>: أمر واحد، أو block بين قوسين <code>{ }</code>.', 'الـ <b>increase</b> بيتنفذ، ونرجع <b>للخطوة 2</b>.'] : ['<b>Initialization</b> is executed: it gives the counter its starting value. <b>Only once.</b>', 'The <b>condition</b> is checked. True: go on. False: the loop ends and the statement is skipped.', 'The <b>statement</b> is executed: a single statement, or a block in braces <code>{ }</code>.', 'The <b>increase</b> field is executed, and the loop goes back to <b>step 2</b>.']} />
          ${S('With a single statement the braces can be left out.', 'لو الجسم أمر واحد، ممكن تشيل القوسين <code>{ }</code>.')}
          <${Hand} red=${true}>${t('back to step 2, never to step 1', 'بنرجع للخطوة 2، عمرنا ما بنرجع للخطوة 1')}</${Hand}>`, 1),

        page(html`<${Fig} name="cp-forsteps" head=${t('Which step runs now?', 'أنهي خطوة بتتنفذ دلوقتي؟')} />`, 1),

        page(html`
          <${H2}>${t('Name every part of the header', 'سمّي كل حتة في سطر الـ for')}</${H2}>
          <${Code} lines=${['for (int counter = 1;', '     counter <= 10; counter++)']} />
          <${Box} kind="pencil"><${Match} id="hdr" left=${['<code>for</code>', '<code>counter</code>', '<code>1</code>', '<code>counter &lt;= 10</code>', '<code>10</code>', '<code>counter++</code>']} answer=${[3, 5, 0, 4, 1, 2]}
            right=${A ? ['القيمة الابتدائية', 'آخر قيمة الشرط معاها true', 'زيادة متغير التحكم', 'الـ for keyword', 'الـ loop-continuation condition', 'اسم متغير التحكم'] : ['Initial value', 'Final value (condition still true)', 'Increment of the control variable', 'The for keyword', 'Loop-continuation condition', 'Control variable name']} /></${Box}>`, 1),

        page(html`
          <${Box} kind="exam">${mq('x-syntax', /^What is correct syntax of for loop/)}</${Box}>
          ${S('The <b>two semicolons</b> are required separators. Commas there do not compile.', 'الـ <b>2 semicolon</b> إجباريين. لو كتبت مكانهم comma مش هيعمل compile.')}
          <${H3}>${t('The same idea in the words of Lab 5', 'نفس الفكرة بكلام الـ Lab')}</${H3}>
          ${S('The condition is verified <b>before</b> entering the loop block, and the loop runs a <b>specified number of times</b>. A <b>loop variable</b> is first initialized, then checked against its limit, and finally updated.', 'الشرط بيتشاف <b>قبل</b> ما ندخل الجسم، والـ loop بتلف <b>عدد مرات محدد</b>. ومتغير الـ loop بياخد قيمة، وبعدها يتقارن بالحد، وفي الآخر يتحدّث.')}`, 1),

        page(html`
          <${H2}>${t('The flowchart of for', 'الـ flowchart بتاع الـ for')}</${H2}>
          <${Chart} h=${262} label="Flowchart of the for statement" n=${[['proc', 140, 20, 190, 32, ['ForInit: int i = 1'], 'c'], ['dec', 140, 92, 160, 54, ['ForExpr: i <= 5 ?']], ['proc', 140, 159, 170, 30, ['Action: cout << i']], ['proc', 140, 211, 170, 30, ['PostExpr: i++'], 'c'], ['term', 268, 176, 100, 44, ['next', 'statement']]]}
            e=${[[[[140, 36], [140, 64]]], [[[140, 119], [140, 143]], 'true', 147, 137], [[[140, 174], [140, 195]]], [[[140, 226], [140, 246], [22, 246], [22, 50], [138, 50]]], [[[220, 92], [268, 92], [268, 153]], 'false', 230, 85]]} />
          <${UL} items=${A ? ['الـ <b>ForInit</b> بيتحسب مرة واحدة في الأول.', 'الـ <b>ForExpr</b> بيتحسب في أول <b>كل</b> لفة.', 'الـ <b>PostExpr</b> بيتحسب بعد ما الـ Action تخلص، والسهم بيرجع للـ diamond.'] : ['<b>ForInit</b> is evaluated once at the beginning.', '<b>ForExpr</b> is evaluated at the start of <b>each</b> iteration.', '<b>PostExpr</b> is evaluated after the action has completed; the arrow goes back to the diamond.']} />`, 1),

        page(html`
          <${H2}>${t('How many times does it run?', 'هتلف كام مرة؟')}</${H2}>
          <${TB} cols="1fr 110px" rows=${[[t('Header', 'سطر الـ for'), t('Passes', 'عدد اللفات')], ['<code>i = 1; i &lt;= n; i++</code>', '<b>n</b>'], ['<code>i = 0; i &lt; n; i++</code>', '<b>n</b>'], ['<code>i = 0; i &lt;= n; i++</code>', '<b>n + 1</b>']]} />
          <${P}>${X('When the loop ends, i holds the <b>first value that made the condition false</b>.', 'لما الـ loop تخلص، i بيبقى فيها <b>أول قيمة خلت الشرط false</b>.')}</${P}>
          <${Box} kind="brain">${S('<code>for (int k = 20; k &gt; 2; k -= 4)</code> How many passes?', 'السطر ده بيلف كام مرة؟<br><code>for (int k = 20; k &gt; 2; k -= 4)</code>')}
            <${Reveal} id="r-cnt">${S('<b>5</b>: k takes 20, 16, 12, 8, 4. The next value, 0, makes the condition false. <b>Write the values, then count them.</b>', 'الإجابة <b>5</b>: القيم 20 و 16 و 12 و 8 و 4، والقيمة اللي بعدها 0 خلت الشرط false. <b>اكتب القيم وبعدها عدّها.</b>')}</${Reveal}></${Box}>
          <${Hand}>${t('0 to < n: the usual C++ way, n passes', 'من 0 لحد أصغر من n: دي n لفة')}</${Hand}>`, 1),

        page(html`
          <${H2}>${t('Two counters: the comma operator', 'عدادين مرة واحدة: الـ comma')}</${H2}>
          ${S('The <b>comma operator ( , )</b> is an expression separator: more than one expression where only one is expected.', 'الـ <b>comma operator</b> بيفصل بين التعبيرات: بيحط أكتر من تعبير في خانة المفروض فيها واحد بس.')}
          <${Box} kind="exam">${mq('x-comma', /^How many times does the body of this loop run/)}</${Box}>`, 1),

        page(html`
          <${H2}>${t('Two traps in the header', 'فخين في سطر الـ for')}</${H2}>
          <${H3}>${t('1. The counter lives inside the loop ‡', 'الفخ الأول: العداد عايش جوه الـ loop بس ‡')}</${H3}>
          ${S('<code>for (int i = 0; ...)</code>: after the loop the name i does not exist, and using it does not compile. Need it later? Declare it before:', 'لو عرّفت i جوه القوس، بعد الـ loop الاسم مش موجود، واستخدامه مش بيعمل compile. محتاجه بعدها؟ عرّفه قبلها:')}
          <${Code} lines=${C.scope} />
          ${S('It prints <b>012 then 3</b>. The comma loop declared n and i before it too, so <code>cout &lt;&lt; n &lt;&lt; " " &lt;&lt; i;</code> after it prints <b>50 50</b>.', 'بيطبع <b><bdi dir="ltr">012 then 3</bdi></b>. والـ loop بتاعة الـ comma عرّفت المتغيرين قبلها برضه، فلو طبعتهم بعدها هيطلع <b><bdi dir="ltr">50 50</bdi></b>.')}
          <${H3}>${t('2. The semicolon that eats the body ‡', 'الفخ التاني: semicolon بتاكل الجسم ‡')}</${H3}>
          <${Code} lines=${['for (int i = 1; i <= 5; i++);']} />
          ${S('The semicolon at the end makes the body <b>empty</b>. The block below runs only once.', 'الـ semicolon اللي في الآخر بتخلي الجسم <b>فاضي</b>. والـ block اللي تحت بيتنفذ مرة واحدة بس.')}`, 1),

        page(html`
          <${Box} kind="exam" title=${PQ}>${pq('p-semi', /^How many times is Hi printed/)}</${Box}>
          <${Box} kind="watch" title=${t('Slides are typed by Word ‡', 'السلايدز مكتوبة على Word ‡')}>${S('They show <code>void main()</code>, <code>&lt; =</code> with a space, and curly quotes. Write <code>int main()</code> with <code>return 0;</code>, <code>&lt;=</code>, and straight quotes.', 'فيها <code>void main()</code> وعلامة <code>&lt; =</code> بمسافة وتنصيص مايل. إنت اكتب <code>int main()</code> ومعاها <code>return 0;</code> وعلامة <code>&lt;=</code> وتنصيص عادي.')}</${Box}>`, 1),

        page(html`
          <${H2}>${t('Countdown', 'العد التنازلي')}</${H2}>
          <${Code} lines=${C.count.slice(4, 9)} />
          <${Scr} out=${['10, 9, 8, 7, 6, 5, 4, 3, 2, 1, FIRE!']} note=${out} />
          ${S('It runs 10 times. When n becomes 0, <code>n &gt; 0</code> is false, so 0 is not printed.', 'بتلف 10 مرات. لما n تبقى 0 الشرط بيبقى false، فالـ 0 مش بيتطبع.')}
          <${H3}>${t('And counting up (Lab 5)', 'والعد لفوق (Lab 5)')}</${H3}>
          <${Code} lines=${C.one5} />
          ${S('It prints <b>1 2 3 4 5</b>. The lab slide shows 12345, but the program prints a space ‡. In the header, ++i and i++ give the same loop.', 'بيطبع <b><bdi dir="ltr">1 2 3 4 5</bdi></b>. سلايد الـ Lab كاتبة 12345، بس البرنامج بيطبع مسافة ‡. وجوه القوس <bdi dir="ltr">++i</bdi> زي <bdi dir="ltr">i++</bdi>.')}`, 2),

        page(html`
          <${H2}>${t('Add the numbers from 0 to 10', 'اجمع الأرقام من 0 لـ 10')}</${H2}>
          <${Code} lines=${C.sum.slice(3, 10)} />
          <${Scr} out=${['Summation = 55']} note=${out} />
          <${Box} kind="watch">${S('<code>sum</code> must start at 0. An uninitialized variable holds a <b>garbage value</b>.', 'الـ <code>sum</code> لازم تبدأ بـ 0. المتغير اللي ملوش قيمة جواه <b>garbage value</b>.')}</${Box}>
          <${TB} cols="1fr 1fr 64px" rows=${[[t('Change', 'التغيير'), t('It adds', 'بيجمع'), t('Sum', 'المجموع')], ['<code>i = 0; i &lt;= 100; i += 2</code>', t('even numbers', 'الأرقام الزوجية'), '<b>2550</b>'], ['<code>i = 1; i &lt;= 100; i += 2</code>', t('odd numbers', 'الأرقام الفردية'), '<b>2500</b>']]} />`, 2),

        page(html`<${Fig} name="cp-sums" head=${t('The three sums, pass by pass', 'التلات مجاميع لفة لفة')} />`, 2),

        page(html`
          <${H2}>${t('Sum of the first n numbers', 'مجموع أول n رقم')}</${H2}>
          <${Code} lines=${C.firstN} />
          ${S('Lab 5: input 10 prints <b>Sum = 55</b>. The trace for input <b>4</b>, one row for each check:', 'مثال الـ Lab: لو دخلت 10 بيطبع <b><bdi dir="ltr">Sum = 55</bdi></b>. والـ trace لو دخلت <b>4</b>، صف لكل مرة الشرط يتشاف:')}
          <${TB} mono=${true} cols="40px 74px 1fr 62px" rows=${[['i', 'i &lt;= 4', 'sum += i', '++i'], ['1', 'true', '0 + 1 = 1', '2'], ['2', 'true', '1 + 2 = 3', '3'], ['3', 'true', '3 + 3 = 6', '4'], ['4', 'true', '6 + 4 = 10', '5'], ['5', 'false', 'ends, sum = 10', '']]} />`, 2),

        page(html`
          <${H2}>${t('A loop inside a loop', 'الـ loop جوه loop')}</${H2}>
          <${Def}>${X('In a <b>nested loop</b>, for <b>every single pass</b> of the outer loop, the inner loop runs <b>completely</b> from its start.', 'الـ <b>nested loop</b>: مع <b>كل لفة واحدة</b> من اللي بره، اللي جوه بتلف <b>كلها</b> من الأول.')}</${Def}>
          <${Talk} who="clock">${t('Like me: for every hour, my minute hand goes all the way round. (Our analogy.)', 'زيي كده: مع كل ساعة، عقرب الدقايق بيلف لفة كاملة. (تشبيه من عندنا)')}</${Talk}>
          <${H3}>${t('Time tables for x = 2, traced', 'جدول الضرب مع 2، خطوة خطوة')}</${H3}>
          <${TB} mono=${true} cols="34px 118px 1fr" rows=${[['i', 'j', 'printed'], ['1', '1', '1*1=1'], ['1', '2', '1*2=2'], ['1', '3: false', '= line, i = 2'], ['2', '1 (again!)', '2*1=2'], ['2', '2', '2*2=4'], ['2', '3: false', '= line, i = 3'], ['3', 'not reached', 'i <= 2 false, end'.replace('<', '&lt;')]]} />
          <${Hand}>${t('j starts again from 1 for every i', 'مع كل i، الـ j بترجع 1 من تاني')}</${Hand}>`, 3),

        page(html`
          <${H2}>${t('The time tables program', 'برنامج جدول الضرب')}</${H2}>
          <${Code} lines=${C.tables} />
          ${S('For x = 5 it prints 1*1=1 … 1*5=5, the = line, then 2*1=2 … and ends with 5*5=25 and the last line. The inner cout runs 5 × 5 = <b>25</b> times, the = line <b>5</b> times.', 'مع 5 بيطبع جدول 1 وبعده الخط، وبعدها جدول 2، لحد 5 في 5 بـ 25 وآخر خط. سطر الضرب اتنفذ <b>25</b> مرة، والخط <b>5</b> مرات.')}
          <${Box} kind="watch">${S('The inner for has <b>no braces</b>: its body is only the first statement after it. The = line belongs to the <b>outer</b> loop.', 'الـ for اللي جوه <b>من غير أقواس</b>: جسمها أول أمر بس. فخط الـ = تبع اللي <b>بره</b>.')}</${Box}>`, 3),

        page(html`<${Fig} name="cp-timetables" head=${t('Watch j start again', 'شوف j وهي بتبدأ من الأول')} />`, 3),

        page(html`
          <${H2}>${t('Quick fire: true or false?', 'صح ولا غلط؟ بسرعة')}</${H2}>
          <${Box} kind="exam">${tf('tf1', [/loop executes 6 times/, /^Nested loops are allowed/, /^Loops are used when we need our program to make a choice/])}</${Box}>
          <${Hand}>${t('a loop repeats; choosing is the job of if and switch', 'الـ loop بتكرر، والاختيار شغلة الـ if والـ switch')}</${Hand}>`, 3),

        page(html`
          <${H2}>${t('Shapes: one recipe', 'الأشكال: وصفة واحدة')}</${H2}>
          <${OL} items=${A ? ['الـ loop اللي <b>بره</b> بتعد <b>الصفوف</b>.', 'الـ loop اللي <b>جوه</b> بتطبع اللي <b>جوه الصف الواحد</b>.', 'بعد اللي جوه: <code>cout &lt;&lt; endl;</code> بتنهي الصف.'] : ['The <b>outer</b> loop counts the <b>rows</b>.', 'The <b>inner</b> loop prints what is <b>inside one row</b>.', 'After the inner loop, <code>cout &lt;&lt; endl;</code> ends the row.']} />
          <${H3}>${t('Numbers triangle: row r prints r, r times', 'مثلث الأرقام: الصف بيطبع رقمه بعدد رقمه')}</${H3}>
          <${Code} lines=${C.nums} />
          <${Scr} out=${['1', '2 2', '3 3 3', '4 4 4 4', '5 5 5 5 5']} note=${out} />
          ${S('1 + 2 + … + n = <b>n(n+1)/2</b>; 5 rows: 15 items.', 'عدد المطبوع مع 5 صفوف 15:<span class="ltr">1 + 2 + … + n = n(n + 1)/2</span>')}`, 4),

        page(html`
          <${H2}>${t('Stars up (lecture)', 'نجوم بتزيد (المحاضرة)')}</${H2}>
          <${Code} lines=${C.star.slice(1)} />
          ${S('n = 5 gives rows of 1, 2, 3, 4, 5 stars.', 'مع 5 الصفوف فيها 1 و 2 و 3 و 4 و 5 نجوم.')}
          <${H2}>${t('Upside down (assignment)', 'بالمقلوب (الواجب)')}</${H2}>
          <${Code} lines=${C.down.slice(1)} />
          ${S('N = 5: row 1 gives 5 + 1 - 1 = <b>5</b> stars, row 5 gives 5 + 1 - 5 = <b>1</b>.', 'مع 5: الصف الأول فيه <b>5</b> نجوم والخامس فيه <b>1</b>:<span class="ltr">5 + 1 - 1 = 5, 5 + 1 - 5 = 1</span>')}`, 4),

        page(html`<${Fig} name="cp-shapes" head=${t('Build a shape', 'ابني شكل')} />`, 4),

        page(html`
          <${H2}>${t('Small change, new shape', 'تغيير صغير، شكل جديد')}</${H2}>
          <${TB} cols="1fr 52px 1fr" rows=${[[t('Inner loop (n = 4)', 'اللي جوه (مع 4)'), t('Prints', 'بيطبع'), t('Rows', 'الصفوف')], ['<code>j = 1; j &lt;= row</code>', '<code>row</code>', '<bdi dir="ltr">1 / 22 / 333 / 4444</bdi>'], ['<code>j = 1; j &lt;= row</code>', '<code>"*"</code>', '<bdi dir="ltr">* / ** / *** / ****</bdi>'], ['<code>j = 1; j &lt;= n+1-row</code>', '<code>"*"</code>', '<bdi dir="ltr">**** / *** / ** / *</bdi>'], ['<code>j = 1; j &lt;= row</code> ‡', '<code>j</code>', '<bdi dir="ltr">1 / 12 / 123 / 1234</bdi>'], ['<code>j = 1; j &lt;= n</code> ‡', '<code>"*"</code>', '<bdi dir="ltr">**** (4 rows)</bdi>'], ['<code>j = 1; j &lt;= n+1-row</code> ‡', '<code>j</code>', '<bdi dir="ltr">1234 / 123 / 12 / 1</bdi>']]} />
          <${Box} kind="watch" title=${t("The slides' other version ‡", 'نسخة السلايد التانية ‡')}>
            ${S('<code>for (int star = 5; star &gt;= row; star--)</code> is right <b>only for n = 5</b>. With n = 3 it prints 5, 4, 3 stars; with n = 7 the last two rows are empty. Write <code>star = n</code>.', 'السطر ده صح <b>مع 5 بس</b>:<br><code>for (int star = 5; star &gt;= row; star--)</code><br> مع 3 الشكل غلط، ومع 7 آخر صفين فاضيين. اكتب <code>star = n</code>.')}</${Box}>`, 4),

        page(html`
          <${H2}>${t('while: ask first', 'الـ while: اسأل الأول')}</${H2}>
          <${Def}>${X('A <b>while</b> loop executes a block repeatedly according to a condition at the <b>beginning</b>: a <b>pre tested</b> or <b>entry control</b> loop.', 'الـ <b>while</b> بتكرر block حسب شرط موجود في <b>الأول</b>، فاسمها <b>pre tested</b> أو <b>entry control</b>.')}</${Def}>
          <${Code} lines=${['initialization;', 'while (condition)', '{', '  statement;', '  increment;', '}']} />
          ${S('The condition is checked first. As long as it remains <b>true</b> the block executes; as soon as it is <b>false</b> the execution of the block stops.', 'الشرط بيتشاف الأول. طول ما هو <b>true</b> الـ block بيتنفذ، وأول ما يبقى <b>false</b> بيقف.')}
          <${Box} kind="watch">${S('No semicolon after the condition. <code>while (i &lt; 5);</code> has an empty body, and i never changes: it never ends ‡.', 'مفيش semicolon بعد الشرط. السطر ده جسمه فاضي و i مش بتتغير، فمش هتقف ‡:<br><code>while (i &lt; 5);</code>')}</${Box}>
          <${Hand}>${t('three parts again: start, test, update', 'نفس التلات حاجات: بداية وشرط وتحديث')}</${Hand}>`, 5),

        page(html`
          <${H2}>${t('Its flowchart: print 1 to 5', 'الـ flowchart: اطبع من 1 لـ 5')}</${H2}>
          <${Chart} h=${278} label="Flowchart of the series of natural numbers" n=${[['term', 140, 16, 84, 27, ['Start']], ['proc', 140, 62, 120, 29, ['num = 1']], ['dec', 140, 126, 140, 50, ['num <= 5 ?'], 'c'], ['io', 140, 185, 140, 29, ['Write: num']], ['proc', 140, 233, 150, 29, ['num = num + 1']], ['term', 274, 185, 84, 27, ['Stop']]]}
            e=${[[[[140, 30], [140, 46]]], [[[140, 77], [140, 100]]], [[[140, 151], [140, 169]], 'T', 147, 164], [[[140, 200], [140, 217]]], [[[140, 248], [140, 264], [28, 264], [28, 88], [138, 88]]], [[[210, 126], [274, 126], [274, 170]], 'F', 222, 119]]} />
          <${OL} items=${A ? ['التحكم بيوصل للـ while، وبعدها يروح <b>للشرط</b>.', 'لو <b>true</b>: الجسم، وبعده الـ updation، ونرجع للشرط.', 'لو <b>false</b>: روح للأوامر اللي بره الـ loop.'] : ['Control reaches while, then goes to the <b>condition</b>.', '<b>True:</b> the body, then the updation, then back to the condition.', '<b>False:</b> go to the statements outside the loop.']} />`, 5),

        page(html`
          <${H2}>${t('Two small while programs', 'برنامجين while صغيرين')}</${H2}>
          <${Code} lines=${C.natural} />
          ${S('It prints 1, 2, 3, 4, 5, each on its own line. The slide forgets the closing <code>}</code> of the loop; without it the program does not compile ‡.', 'بيطبع من 1 لـ 5، كل رقم في سطر. السلايد ناسية قوس قفل الـ loop <code>}</code>، ومن غيره مفيش compile ‡.')}
          <${Code} lines=${C.morning} />
          ${S('Lab 5: <b>Good morning</b> on 5 lines, for i = 0, 1, 2, 3, 4.', 'مثال الـ Lab: بيطبع <b>Good morning</b> في 5 سطور، و i من 0 لـ 4.')}
          ${S('Start from <code>i = 1</code>, test <code>i &lt;= 5</code>, print <code>i</code> and a space, and it prints 1 2 3 4 5 (Example 1 of the lab).', 'ولو بدأت من <code>i = 1</code> والشرط <code>i &lt;= 5</code> وطبعت <code>i</code> ومسافة، هيطبع من 1 لـ 5 (المثال الأول في الـ Lab).')}`, 5),

        page(html`
          <${H2}>${t('One loop, three costumes', 'نفس الـ loop بتلات أشكال')}</${H2}>
          ${S('Every for can be written as while: move the initialization <b>before</b> the loop and the increase to the <b>end of the body</b> ‡.', 'أي for ينفع تتكتب while: البداية تطلع <b>قبل</b> الـ loop، والزيادة تنزل <b>آخر الجسم</b> ‡.')}
          <${Code} lines=${C.threeFor} />
          <${Code} lines=${C.threeWhile} />
          <${Code} lines=${C.threeDo} />
          <${Scr} out=${['3 7 11 15']} note=${t('All three print', 'التلاتة بيطبعوا')} />
          ${S('do…while gives the same only because the condition is <b>true at the start</b>.', 'الـ do…while طلعت زيهم بس عشان الشرط <b>true من الأول</b>.')}`, 5),

        page(html`
          <${H2}>${t('Factorial of a given number', 'الـ factorial')}</${H2}>
          <${P} small=${true}><span className="ltr">n! = 1 × 2 × 3 × … × n</span></${P}>
          <${Code} lines=${C.fact} />
          ${S('Input 3 prints <b>Factorial = 6</b>.', 'لو دخلت 3 بيطبع <b><bdi dir="ltr">Factorial = 6</bdi></b>.')}
          <${Hand} red=${true}>${t('res starts at 1: anything times 0 is 0', 'الـ res بتبدأ بـ 1، لأن الضرب في صفر بصفر')}</${Hand}>`, 6),

        page(html`<${Fig} name="cp-factorial" head=${t('Two flowcharts, and one mistake', 'اتنين flowcharts وغلطة')} />`, 6),

        page(html`
          <${H2}>${t('Another way: N down to 1', 'طريقة تانية: من N لحد 1')}</${H2}>
          <${Code} lines=${C.fact2} />
          <${Box} kind="watch" title=${t('Slide error ‡', 'غلطة في السلايد ‡')}>${S('Its diamond asks "Is Fact &gt;= 1". The right question is <b>N &gt;= 1</b>. With the slide\'s test and N = 3, Fact becomes 3, 6, 6, then N = 0 makes it 0: it would print <b>0</b> instead of 6.', 'الـ diamond بيسأل عن Fact، والصح يسأل عن <b>N</b>:<span class="ltr">N &gt;= 1</span>بسؤال السلايد مع 3 هيطبع <b>0</b> بدل 6.')}</${Box}>
          <${TB} mono=${true} cols="50px 86px 1fr" rows=${[['N = 3', 'N &gt;= 1', 'Fact * N'], ['3', 'true', '1 * 3 = 3'], ['2', 'true', '3 * 2 = 6'], ['1', 'true', '6 * 1 = 6'], ['0', 'false', 'print 6']]} />`, 6),

        page(html`
          <${H2}>${t('Decimal to binary', 'من decimal لـ binary')}</${H2}>
          ${S('Divide by 2 again and again. The <b>remainders</b> are the bits.', 'اقسم على 2 مرة ورا مرة، و<b>البواقي</b> هي الـ bits.')}
          <${Code} lines=${C.binary} />
          <${Scr} out=${['Enter a decimal number: 52', 'The binary equivalent of 52 is 001011']} note=${out} />
          <${Box} kind="brain">${S('But 52 in binary is 110100. What happened?', 'بس الرقم 52 بالـ binary هو 110100. إيه اللي حصل؟')}</${Box}>`, 6),

        page(html`<${Fig} name="cp-tobinary" head=${t('Where do the bits come from?', 'الـ bits بتيجي منين؟')} />`, 6),

        page(html`
          <${H2}>${t('Two slide errors, and the cure ‡', 'غلطتين في السلايد، والحل ‡')}</${H2}>
          <${OL} items=${A ? ['السلايد كاتبة <code>num / 2;</code>: بتحسب وترمي الناتج، فالرقم مش بيتغير والـ loop <b>infinite</b>. الصح <code>num = num / 2;</code>', 'الـ bits بتطلع من الآخر للأول: المطبوع 001011 مش 110100. اقراه <b>من اليمين للشمال</b>.'] : ['The slide writes <code>num / 2;</code>: it calculates and throws the result away, so the loop is <b>infinite</b>. It must be <code>num = num / 2;</code>', 'The bits come out from the last to the first: it prints 001011, not 110100. Read it <b>from right to left</b>.']} />
          <${H3}>${t('Print them in the right order ‡', 'اطبعهم بالترتيب الصح ‡')}</${H3}>
          <${Code} lines=${C.binRight} />
          ${S('52 gives <b>110100</b>. Each bit goes one place further left. Good for numbers up to 511, so that it fits in int.', 'مع 52 بيطلع <b>110100</b>. كل bit بتتحط في خانة أبعد شوية. ده لحد الرقم 511 عشان الناتج يكفي في int.')}`, 6),

        page(html`
          <${Box} kind="exam">${mq('x-bin', /^With num = num \/ 2; written correctly/)}</${Box}>`, 6),

        page(html`
          <${H2}>${t('Stop when the user says so', 'اقف لما المستخدم يقول')}</${H2}>
          ${S('Lab 5: add positive numbers. A negative number ends the loop and is <b>not</b> added.', 'مثال الـ Lab: اجمع الأرقام الموجبة. أول رقم سالب بيوقف الـ loop و<b>مش</b> بيتجمع.')}
          <${Code} lines=${C.lab} />
          ${S('6, 12, 7, 0, -2 gives <b>The sum is 25</b>. Zero does not stop it.', 'الأرقام دي ناتجها <b>25</b>، والصفر مش بيوقف:<span class="ltr">6, 12, 7, 0, -2</span>')}
          <${Def}>${X('<b>The pattern:</b> read once <b>before</b> the loop, process, then read again at the <b>end</b> of the body. Every value meets the condition before it is used.', '<b>القالب:</b> اقرا مرة <b>قبل</b> الـ loop، وعالج الرقم، واقرا اللي بعده في <b>آخر</b> الجسم. كده كل قيمة بتعدي على الشرط قبل ما تتستخدم.')}</${Def}>`, 7),

        page(html`<${Fig} name="cp-inputloops" head=${t('Four loops that depend on the input', 'أربع loops بتعتمد على المدخل')} />`, 7),

        page(html`
          <${Box} kind="exam" title=${t('Final 2022/2023, first term (10 marks)', 'امتحان final 2022/2023 ترم أول (10 درجات)')}>${Q('Write a C++ program that reads some numbers and print out any numbers that are greater than or equal to 100. The number 999 stops the program.')}</${Box}>
          <${Reveal} id="w-999"><${Code} lines=${C.p999} /><${Gap} />
            ${S('5, 100, 250, 99, 999 prints 100 and 250. 999 is bigger than 100, but it must <b>not</b> be printed: the condition sees it first.', 'الأرقام دي بتطبع 100 و 250:<span class="ltr">5, 100, 250, 99, 999</span>الـ 999 أكبر من 100 بس <b>ماينفعش</b> تتطبع، والشرط بيشوفها الأول.')}</${Reveal}>
          <${Hand}>${t('a value that ends the input is a sentinel ‡', 'القيمة اللي بتوقف الإدخال اسمها sentinel ‡')}</${Hand}>`, 7),

        page(html`
          <${Box} kind="exam" title=${t('Final 2024/2025 (10 marks)', 'امتحان final 2024/2025 (10 درجات)')}>${Q('Design a C++ program that reads from the user number then find the sum of all digits in this number.<br><i>Please enter number 125<br>The sum =8</i>')}</${Box}>
          ${S('<code>n % 10</code> is the last digit, <code>n / 10</code> removes it.', 'آخر رقم هو <code>n % 10</code>، والقسمة <code>n / 10</code> بتشيله.')}
          <${Reveal} id="w-dig"><${Code} lines=${C.digits.map((l, i) => i === 4 ? [l, t('no minus sign', 'من غير السالب')] : l)} /><${Gap} h=${4} />
            <${TB} mono=${true} cols="1fr 1fr 1fr" rows=${[['number % 10', 'sum', 'number / 10'], ['125 → 5', '5', '12'], ['12 → 2', '7', '1'], ['1 → 1', '8', '0, stop']]} /></${Reveal}>`, 7),

        page(html`
          <${H2}>${t('Validation: ask again while it is wrong', 'الـ validation: اسأل تاني طول ما هي غلط')}</${H2}>
          <${Code} lines=${C.valid} />
          ${S('A mark is valid from 0 to 100. Input 130, -4, 88 prints <b>88 2</b>: the accepted mark, and 2 wrong entries.', 'الدرجة الصح من 0 لـ 100. المدخل ده بيطبع <b><bdi dir="ltr">88 2</bdi></b>: الدرجة المقبولة وعدد الغلطات:<span class="ltr">130, -4, 88</span>')}
          <${Box} kind="watch">${S('<code>mark &lt; 0 && mark &gt; 100</code> is <b>always false</b>: no number is both. Nothing is ever rejected.'.replace('&&', '&amp;&amp;'), 'لو كتبت AND الشرط <b>دايمًا false</b>، لأن مفيش رقم الاتنين مع بعض، فمفيش حاجة هتترفض:<br><code>mark &lt; 0 &amp;&amp; mark &gt; 100</code>')}</${Box}>`, 7),

        page(html`
          <${H2}>${t('Counter, accumulator, average', 'العداد والمجموع والمتوسط')}</${H2}>
          <${TB} cols="96px 60px 1fr" rows=${A ? [['النوع', 'البداية', 'كل لفة'], ['الـ counter', '0', '<code>count++</code>'], ['الـ accumulator', '0', '<code>sum += x</code>'], ['المتوسط', '', 'المجموع على عدد <b>نفس</b> المجموعة']] : [['Kind', 'Start', 'Each pass'], ['Counter', '0', '<code>count++</code>'], ['Accumulator', '0', '<code>sum += x</code>'], ['Average', '', 'sum / count of the <b>same</b> group']]} />
          ${S('Make sum a float, and check that count is not 0 before dividing ‡.', 'خلي sum نوعها float، واتأكد إن العدد مش 0 قبل القسمة ‡.')}
          <${Box} kind="pencil">${S('Read 4 values: 10, -5, 20, 30. Average of the positive ones?', 'اقرا 4 قيم: 10 وسالب 5 و 20 و 30. متوسط الموجب كام؟')}<${Reveal} id="r-avg">${S('<b>20</b>: 60 / 3. Not 60 / 4: divide by the count of the positive ones.', 'الإجابة <b>20</b>: المجموع 60 على 3. مش على 4، لأننا بنقسم على عدد الموجب بس.')}</${Reveal}></${Box}>
          <${Hand}>${t('both start at 0, before the loop', 'الاتنين بيبدأوا بـ 0 قبل الـ loop')}</${Hand}>`, 7),

        page(html`
          <${Box} kind="exam" title=${t('Final 2022/2023, second term (10 marks)', 'امتحان final 2022/2023 ترم تاني (10 درجات)')}>${Q('Write a C++ program that takes from the user a mark. If the mark is greater than 50 then print passed, otherwise display failed (Quiz is out of 100). Count how many times the user entered invalid data.')}</${Box}>
          <${Reveal} id="w-mark"><${Code} lines=${C.passed} /><${Gap} />
            ${S('120, -3, 51: Passed, Invalid entries = 2. Exactly 50 prints <b>Failed</b>.', 'الدرجة 50 بالظبط بتطبع <b>Failed</b>. و <bdi dir="ltr">120, -3, 51</bdi> بتطبع Passed وغلطتين.')}</${Reveal}>`, 7),

        page(html`
          <${H2}>${t('do…while: act first, ask later', 'الـ do…while: نفّذ الأول واسأل بعدين')}</${H2}>
          <${Def}>${X('The condition is at the <b>end</b>, after the block is executed once: a <b>post tested</b> or <b>exit control</b> loop.', 'الشرط في <b>الآخر</b>، بعد ما الـ block يتنفذ مرة، فاسمها <b>post tested</b> أو <b>exit control</b>.')}</${Def}>
          <${Code} lines=${['do', '{', '  statement;', '} while (condition);']} />
          <${OL} items=${A ? ['التحكم بيوصل لـ do، و<b>الجسم</b> يتنفذ وبعده الـ updation.', 'بعدها <b>الشرط</b>: لو true ارجع لأول الجسم.', 'لو false: روح للأوامر اللي بره.'] : ['Control reaches do. The <b>body</b> is executed, then the updation.', 'Then the <b>condition</b>. True: go back to the beginning of the body.', 'False: go to the statements outside the loop.']} />
          ${S('Even if the condition is false the first time, the block is executed <b>at least once</b>.', 'حتى لو الشرط false من أول مرة، الـ block اتنفذ <b>مرة على الأقل</b>.')}
          <${Hand} red=${true}>${t('the last semicolon is required', 'الـ semicolon اللي في الآخر إجبارية')}</${Hand}>`, 8),

        page(html`
          <${H2}>${t('1 to 10, and its UML diagram', 'من 1 لـ 10، ومعاه رسمة UML')}</${H2}>
          <${Code} lines=${C.series} />
          ${S('It prints <b>1 2 3 4 5 6 7 8 9 10</b>.', 'بيطبع <b><bdi dir="ltr">1 2 3 4 5 6 7 8 9 10</bdi></b>.')}
          <${Chart} h=${230} label="UML activity diagram of the do while program" n=${[['dot', 150, 12, 18, 18, []], ['act', 150, 56, 220, 32, ['Display the counter value']], ['act', 150, 112, 250, 32, ['Increment the control variable']], ['dec', 150, 164, 32, 30, [], 'c'], ['dot', 150, 215, 22, 22, [], 'end']]}
            e=${[[[[150, 21], [150, 38]]], [[[150, 72], [150, 94]]], [[[150, 128], [150, 147]]], [[[134, 164], [12, 164], [12, 56], [38, 56]], '[counter <= 10]', 18, 157], [[[150, 179], [150, 202]], '[counter > 10]', 160, 197]]} />
          ${S('The small diamond means "Determine whether looping should continue". The dot inside a ring is the end.', 'الـ diamond الصغير معناه: نكمّل ولا لأ؟ والنقطة اللي جوه دايرة هي النهاية.')}`, 8),

        page(html`<${Fig} name="cp-whiledo" head=${t('Same condition, false from the start', 'نفس الشرط، وهو false من الأول')} />`, 8),

        page(html`
          <${Box} kind="exam">${mq('x-gm', /^How many times is Good morning printed/)}</${Box}>
          <${Hand}>${t('with while: not at all', 'لو كانت while: ولا مرة')}</${Hand}>`, 8),

        page(html`
          <${Fireside} sub=${t('Tonight: who should ask the question?', 'الليلة: نسأل الأول ولا في الآخر؟')} />
          <${Chat} names=${['while', 'do…while']} lines=${A ? [[0, 'أنا بسأل <b>قبل</b> ما ألمس الجسم. الأمان أولًا.'], [1, 'وأنا بنفّذ الأول. ساعات لازم الشغل يتعمل <b>مرة</b> قبل ما يبقى فيه سؤال.'], [0, 'ولو الشرط false من الأول؟ أنا مش بطبع حاجة.'], [1, 'أنا بطبع مرة واحدة. ده مش عيب، دي وظيفتي.'], [0, 'وأنا من غير semicolon بعد الشرط.'], [1, 'وأنا لو نسيتها البرنامج مش بيعمل compile.']] : [[0, 'I ask <b>before</b> I touch the body. Safety first.'], [1, 'I act first. Some jobs must be done <b>once</b> before there is anything to ask.'], [0, 'And if the condition is false from the start? I print nothing.'], [1, 'I print once. That is not a bug, it is my job.'], [0, 'I have no semicolon after my condition.'], [1, 'Forget mine and the program does not compile.']]} />
          ${S('The sum with do…while (Lab 5) uses a trick: number starts at <b>0</b> and the adding comes <b>before</b> the reading, so the negative number is never added.', 'حيلة الـ Lab في المجموع بالـ do…while: ابدأ بـ <b>0</b> واجمع <b>قبل</b> ما تقرا، فالسالب مش بيتجمع.')}`, 8),

        page(html`
          <${H2}>${t('Four finals ask who runs "at least once"', 'مين اللي بتلف مرة على الأقل؟')}</${H2}>
          <${Box} kind="exam">${tf('tf2', [/^While is a loop that will iterate at least once/, /^Do\.\.\.While is a loop/, /^The body of a while loop always executes/])}</${Box}>
          <${Hand}>${t('read the first word twice: While or Do…While?', 'اقرا أول كلمة مرتين: دي While ولا Do…While؟')}</${Hand}>`, 8),

        page(html`
          <${H2}>${t('Whose fact is it?', 'المعلومة دي بتاعة مين؟')}</${H2}>
          <${Box} kind="pencil"><${Sort} id="who" bins=${[['W', 'while'], ['D', 'do…while']]} items=${A ? [['الاسم: entry control', 0], ['الاسم: post tested', 1], ['ممكن تلف 0 مرة', 0], ['لازم semicolon بعد الشرط', 1], ['الاسم: pre tested', 0], ['الجسم قبل السؤال', 1], ['الاسم: exit control', 1]] : [['Entry control', 0], ['Post tested', 1], ['May run 0 times', 0], ['Semicolon after the condition', 1], ['Pre tested', 0], ['Body before the question', 1], ['Exit control', 1]]} /></${Box}>`, 8),

        page(html`
          <${H2}>${t('The three loops in pseudocode (Lab 5)', 'التلاتة بالـ pseudocode (Lab 5)')}</${H2}>
          ${S('Each prints 0 to 4:', 'كل واحدة بتطبع من 0 لـ 4:')}
          <${Code} lines=${['Step1: Start', 'Step2: Init i = 0', 'Step3: WHILE i < 5 DO', '         Output i', '         Compute i++', '       ENDWHILE', 'Step4: END']} />
          <${Code} lines=${['Step2: Init i', 'Step3: FOR i = 0 to i < 5 DO', '         Output i', '         Compute i++', '       ENDFOR']} />
          <${Code} lines=${['Step2: Init i = 0', 'Step3: REPEAT', '         Output i', '         Compute i++', '       UNTIL i >= 5']} />
          <${Hand}>${t('Step1 and Step4 are the same in all three', 'الخطوة الأولى والأخيرة زي بعض في التلاتة')}</${Hand}>`, 9),

        page(html`
          <${H2}>${t('UNTIL is upside down', 'الـ UNTIL بالعكس')}</${H2}>
          <${Box} kind="watch" title=${t('Lab slide error ‡', 'غلطة في سلايد الـ Lab ‡')}>${S('It writes UNTIL i &lt; 5. UNTIL gives the condition that <b>stops</b> the loop, so it must be <b>UNTIL i &gt;= 5</b>. With i &lt; 5 it prints only 0 and stops.', 'كاتبة UNTIL ومعاها أصغر من 5. بس UNTIL بتاخد شرط <b>الوقوف</b>، فالصح:<span class="ltr">UNTIL i &gt;= 5</span>بشرط السلايد هتطبع 0 بس وتقف.')}</${Box}>
          <${Two} a=${['REPEAT…UNTIL', t('Tests at the end. Stops when its condition is <b>true</b>.', 'شرطها في الآخر. بتقف لما يبقى <b>true</b>.')]} b=${['do…while', t('Tests at the end. Continues when its condition is <b>true</b>.', 'شرطها في الآخر. بتكمّل لما يبقى <b>true</b>.')]} />
          ${S('So one condition is the opposite of the other: <code>UNTIL i &gt;= 5</code> is <code>while (i &lt; 5);</code>', 'يعني كل شرط عكس التاني. الاتنين دول نفس المعنى:<br><code>UNTIL i &gt;= 5</code><br><code>while (i &lt; 5);</code>')}
          <${Box} kind="brain">${S('Turn <code>UNTIL x = 0</code> into do…while.', 'حوّل <code>UNTIL x = 0</code> لـ do…while.')}<${Reveal} id="r-until"><${Code} lines=${['} while (x != 0);']} /></${Reveal}></${Box}>`, 9),

        page(html`
          <${H2}>${t('Loops that never end', 'الـ loops اللي مش بتقف')}</${H2}>
          ${S('<b>Infinite loop:</b> its condition never becomes false. Lab 5 shows one of each kind:', 'الـ <b>infinite loop</b> شرطها عمره ما بيبقى false. الـ Lab جايب واحدة من كل نوع:')}
          <${Code} lines=${['while (true) { }', '', 'int count = 1;', 'do { } while (count == 1);', '', 'for (int i = 1; i > 0; i++) { }']} />
          <${H3}>${t('Usual causes', 'الأسباب المعتادة')}</${H3}>
          <${UL} items=${A ? ['نسيت التحديث <code>i++</code>، أو بتحدّث في الاتجاه الغلط.', 'أمر مش بيخزن الناتج: <code>num / 2;</code>', 'علامة <code>=</code> مكان <code>==</code> في الشرط ‡.', 'الـ semicolon بعد <code>while (condition)</code> ‡.'] : ['Forgetting the update <code>i++</code>, or updating in the wrong direction.', 'A statement that does not store its result: <code>num / 2;</code>', '<code>=</code> instead of <code>==</code> in the condition ‡.', 'A semicolon after <code>while (condition)</code> ‡.']} />
          <${Box} kind="relax">${S('Sometimes it is written <b>on purpose</b>, with a <b>break</b> inside to leave it. Turn the page.', 'ساعات بنكتبها <b>قاصدين</b>، ونحط جواها <b>break</b> عشان نخرج. اقلب الصفحة.')}</${Box}>`, 9),

        page(html`
          <${H2}>${t('break: leave the loop now', 'الـ break: اخرج دلوقتي')}</${H2}>
          <${Def}>${X('<b>break</b>, when executed in a <b>while, for, do…while or switch</b>, causes <b>immediate exit</b> from that statement. Execution continues with the <b>first statement after</b> the structure.', 'الـ <b>break</b> جوه while أو for أو do…while أو switch بتعمل <b>خروج فوري</b>، والتنفيذ بيكمل من <b>أول أمر بعد</b> الـ structure.')}</${Def}>
          <${UL} items=${A ? ['الاستخدام الأول: تخرج بدري من loop.', 'الاستخدام التاني: تنط باقي الـ switch.'] : ['Common use 1: escape early from a loop.', 'Common use 2: skip the remainder of a switch.']} />
          ${S("In the lecture's example (next page) the body is <b>fully executed only four times</b> instead of 10, and the increment is <b>not</b> executed after break.", 'في مثال المحاضرة (الصفحة الجاية) الجسم بيتنفذ <b>كامل 4 مرات بس</b> بدل 10، والزيادة <b>مش</b> بتتنفذ بعد الـ break.')}
          <${Box} kind="watch">${S('In nested loops, break leaves only the <b>innermost</b> loop that contains it. The outer loop continues ‡.', 'في الـ nested loops، الـ break بتخرج من <b>أقرب loop</b> هي جواها بس. اللي بره بتكمّل ‡.')}</${Box}>
          <${Talk} who="cpu">${t('break: I do not finish the pass, I do not count up, I just go.', 'مع break مش بكمّل اللفة ولا بزوّد العداد، بمشي على طول.')}</${Talk}>`, 10),

        page(html`
          <div className="hf-cp5-snug"><${Box} kind="exam">${mq('x-break', /^What is the output of the lecture's break example/)}</${Box}></div>`, 10),

        page(html`
          <${H2}>${t('Up to 10 numbers, 0 to exit', 'لحد 10 أرقام، والصفر يخرّجك')}</${H2}>
          <${Code} lines=${C.break2} />
          ${S('5, 8, 2, 0 prints <b>The sum of all the numbers you entered is 15</b>.', 'الأرقام <bdi dir="ltr">5, 8, 2, 0</bdi> بتطبع:<span class="ltr">The sum of all the numbers you entered is 15</span>')}
          <${Hand}>${t('two ways out: after 10 numbers, or at the first 0', 'مخرجين: بعد 10 أرقام، أو عند أول صفر')}</${Hand}>`, 10),

        page(html`
          <${H2}>${t('Break out of an infinite loop', 'اخرج من infinite loop')}</${H2}>
          <${Code} lines=${C.break3} />
          ${S("Input 4, 7, 0: it asks <b>three times</b>, then prints We're out!", 'لو دخلت 4 و 7 و 0 هيسأل <b>3 مرات</b>، وبعدها يطبع:<span class="ltr">We\'re out!</span>')}
          <${Box} kind="brain">${S('What would happen without the if and the break?', 'إيه اللي هيحصل من غير الـ if والـ break؟')}<${Reveal} id="r-out">${S('The condition is always true, so it would ask forever.', 'الشرط true على طول، فهيفضل يسأل للأبد.')}</${Reveal}></${Box}>`, 10),

        page(html`
          <${H2}>${t('continue: skip the rest of this pass', 'الـ continue: نط باقي اللفة دي')}</${H2}>
          <${Def}>${X('<b>continue</b> skips the <b>remaining statements in the body</b> and proceeds with the <b>next iteration</b>. It does not end the loop.', 'الـ <b>continue</b> بتنط <b>باقي أوامر الجسم</b> وتروح <b>للفة اللي بعدها</b>. مش بتنهي الـ loop.')}</${Def}>
          <${Two} a=${['while, do…while', t('The <b>test</b> evaluates immediately.', 'بنروح <b>للشرط</b> على طول.')]} b=${['for', t('The <b>increment</b> executes, then the test.', 'الـ <b>زيادة</b> بتتنفذ، وبعدها الشرط.')]} />
          <${Hand}>${t('break = leave the loop, continue = leave this pass', 'الـ break بتسيب الـ loop، والـ continue بتسيب اللفة')}</${Hand}>
          ${S('Both almost always stand inside an <b>if</b>.', 'الاتنين غالبًا بيبقوا جوه <b>if</b>.')}
          <${Dumb} qa=${A ? [['ينفع continue جوه switch من غير loop؟', 'لأ. الـ continue للـ loops بس، أما الـ break فللـ loops والـ switch.']] : [['Can continue stand in a switch with no loop around it?', 'No. continue is for loops only; break is for loops and switch.']]} />`, 11),

        page(html`
          <${H2}>${t('Skip printing 5', 'نط طباعة 5')}</${H2}>
          <${Code} lines=${C.cont1} />
          <${Scr} out=${['1 2 3 4 6 7 8 9 10', 'Used continue to skip printing 5']} note=${out} />
          ${S('After 5 the loop goes on <b>five more times</b>.', 'بعد الـ 5 الـ loop بتكمّل <b>5 لفات كمان</b>.')}`, 11),

        page(html`<${Fig} name="cp-breakcontinue" head=${t('Follow every number', 'امشي مع كل رقم')} />`, 11),

        page(html`
          <${Box} kind="exam" title=${t('Midterm (undated), sets 1 and 2: what prints?', 'امتحان midterm من غير سنة، set 1 و 2')}>
            <${Code} lines=${['for (int count=1; count<=10;', '     ++count)', '{if (count ==5)', ['   ____;', t('continue / break', 'اختار')], ' cout<< count;}']} /><${Gap} />
            <${Reveal} id="w-bc"><${TB} mono=${true} cols="1fr 1fr" rows=${[['set 1: continue', 'set 2: break'], ['1234678910', '1234']]} /><${Gap} />
              ${S('No spaces in the cout: the numbers are <b>stuck together</b>.', 'مفيش مسافات، فالأرقام <b>لازقة في بعض</b>.')}</${Reveal}></${Box}>
          <${Box} kind="exam">${tf('tf3', [/^continue terminates the whole program/])}</${Box}>`, 11),

        page(html`
          <${Box} kind="exam">${mq('x-div4', /^This program prints the numbers from 0 to 20/)}</${Box}>
          <${Reveal} id="r-div4" label=${t('Show the numbers', 'ورّيني الأرقام')}><${P} small=${true}><span className="ltr">1 2 3 5 6 7 9 10 11 13 14 15 17 18 19</span></${P}></${Reveal}>`, 11),

        page(html`
          <${Box} kind="exam" title=${PQ}>${pq('p-trap', /^What happens when this code runs/)}</${Box}>
          <${Reveal} id="r-cure" label=${t('What is the cure?', 'إيه الحل؟')}>${S('Do the update <b>before</b> the continue ‡.', 'خلي الزيادة <b>قبل</b> الـ continue ‡.')}</${Reveal}>`, 11),

        page(html`
          <${Box} kind="exam">${mq('x-s17', /^Write C\+\+ program using while loop and continue command/)}</${Box}>`, 11),

        page(html`
          <${H2}>${t('The whole answer of Sheet 17', 'الحل الكامل لسؤال Sheet 17')}</${H2}>
          <${Code} lines=${C.sheet17} />
          <${Box} kind="exam" title=${t('Final 2020/2021 (5 marks)', 'امتحان final 2020/2021 (5 درجات)')}>${Q('Using <b>continue</b> command to print the following statement:<br>5 10 15 20 30 35 40 50')}
            <${Gap} /><${Reveal} id="w-c5"><${Code} lines=${C.cont5} /></${Reveal}></${Box}>
          <${Hand}>${t('find the step, then the missing numbers', 'هات الخطوة، وبعدها الأرقام الناقصة')}</${Hand}>`, 11),

        page(html`
          <${H2}>${t('Find the error: check five places', 'طلّع الغلطة: بص على 5 أماكن')}</${H2}>
          ${S('In every loop: the <b>starting values</b>, the <b>condition</b>, the <b>update</b>, the <b>assignment direction</b>, and the <b>line after the loop</b>.', 'في كل loop: قيم <b>البداية</b>، والـ <b>condition</b>، والـ <b>update</b>، و<b>اتجاه</b> الـ assignment، و<b>السطر اللي بعد</b> الـ loop.')}
          <${Hand}>${t('write the wrong line, say why, write the correct line', 'اكتب السطر الغلط، وقول ليه، واكتب الصح')}</${Hand}>
          <${TB} cols="1fr 1fr" rows=${[[t('Wrong', 'غلط'), t('What happens', 'بيحصل إيه')], ['<code>for (i=0, i&lt;5, i++)</code>', t('does not compile: commas', 'مفيش compile: comma مكان semicolon')], ['<code>Do {...} While (x);</code>', t('does not compile: capital letters', 'مفيش compile: حروف capital')], ['<code>total + n = total;</code>', t('does not compile: left side not a variable', 'مفيش compile: الشمال لازم متغير')], ['<code>i &lt; = 5</code>', t('does not compile: space inside', 'مفيش compile: مسافة جوه العلامة')], ['<code>while (i = 5)</code>', t('assigns 5: infinite ‡', 'بيحط 5، دايمًا true: مش بتقف ‡')], ['<code>num / 2;</code>', t('result lost: infinite', 'الناتج ضاع: مش بتقف')], ['<code>int fact = 0;</code>', t('every product is 0', 'كل ضرب بصفر')]]} />`, 12),

        page(html`<${Fig} name="cp-fixloop" head=${t('Average of 20 prices: five errors', 'متوسط 20 سعر: خمس غلطات')} />`, 12),

        page(html`
          <${Box} kind="exam" title=${t('Final 2022/2023, first term (10 marks)', 'امتحان final 2022/2023 ترم أول (10 درجات)')}>${Q('This section of program code asks for 50 numbers to be entered. The total and average of the numbers are calculated. There are five errors in this code. Locate these errors and suggest code corrections to remove each error.')}</${Box}>
          <${Code} lines=${C.bad5} />
          <${Hand}>${t('find them on paper, then turn the page', 'طلّعهم على ورقة، وبعدها اقلب')}</${Hand}>`, 12),

        page(html`
          <${H2}>${t('The five corrections', 'الخمس تصحيحات')}</${H2}>
          <${Reveal} id="w-five"><${TB} cols="1fr 1fr" rows=${[[t('Wrong', 'الغلط'), t('Correct', 'الصح')], ['<code>counter =50</code>', '<code>counter = 0</code>'], ['<code>total + number = total;</code>', '<code>total = total + number;</code>'], ['<code>number = number + 1;</code>', '<code>counter = counter + 1;</code>'], ['<code>while (counter &gt;50);</code>', '<code>while (counter &lt; 50);</code>'], ['<code>average = number + counter;</code>', '<code>average = total / counter;</code>']]} /><${Gap} />
            ${S('<b>Why:</b> the counter starts from 0; the left side of = must be a variable; count the <b>counter</b>, not the number; go on while fewer than 50 were read; an average is a division.', '<b>ليه:</b> العداد بيبدأ من 0، وشمال علامة = لازم متغير، وبنزوّد <b>العداد</b> مش الرقم، وبنكمّل لحد 50، والمتوسط قسمة.')}<${Gap} />
            <${Box} kind="watch">${S('<b>Do</b> with a capital D does not compile either: write <code>do</code>. Add it as a sixth line. With 1 to 50 it prints 25; the exact average is 25.5, because int / int drops the fraction ‡.', 'كمان <b>Do</b> بحرف capital مش بتعمل compile: اكتب <code>do</code>، وزوّدها كسطر سادس. من 1 لـ 50 بيطبع 25 مش 25.5، لأن قسمة int على int بتضيّع الكسر ‡.')}</${Box}></${Reveal}>`, 12),

        page(html`
          <${H2}>${t('The skeleton of a sheet program', 'هيكل برامج الـ Sheet')}</${H2}>
          <${OL} items=${A ? ['العدادات والمجاميع بـ 0.', 'الـ <b>for</b> لعدد القيم المعروف.', 'اقرا قيمة واحدة.', 'الـ <b>while</b> تعيد القراية طول ما القيمة غلط.', 'الـ if / else تعد أو تجمع.', '<b>بعد</b> الـ loop: اطبع النواتج.'] : ['Set counters and sums to 0.', 'A <b>for</b> loop for the known number of values.', 'Read one value.', 'A <b>while</b> loop repeats the reading while the value is invalid.', 'if / else to count or add.', '<b>After</b> the loop, print the results.']} />
          <${Box} kind="watch">${S('"<b>Inclusive</b>" means the ends are valid, so the invalid test uses &lt; and &gt; without =.', 'كلمة <b>inclusive</b> معناها إن الطرفين مقبولين، فشرط الغلط من غير علامة يساوي.')}</${Box}>
          ${S('<b>No array needed:</b> each value is used once and then forgotten. An array (Lecture 6) is needed only when the values are used again after they are all read.', '<b>مش محتاج array:</b> كل قيمة بتستخدمها مرة وتنساها. الـ array (المحاضرة 6) بنحتاجها لو هنستخدم القيم تاني بعد ما نقراها كلها.')}`, 13),

        page(html`
          <${Box} kind="exam">${mq('x-s12', /^Valid weights are between 10 and 300 inclusive/)}</${Box}>
          <${H3}>${t('How we tested the program on the next page', 'جربنا البرنامج اللي في الصفحة الجاية إزاي')}</${H3}>
          ${S('Input: 5 and 301 (refused), then 20 weights of 60, ten of 71, one 80, one 100, 18 of 120. Output: average <b>63.6667</b>, heavier <b>18</b>. Divide by the count of the light people, not by 50. 80 and 100 enter neither group.', 'دخّلنا 5 و 301 (اترفضوا)، وبعدهم 20 وزن بـ 60، و 10 بـ 71، وواحد 80، وواحد 100، و 18 بـ 120. الناتج: المتوسط <b>63.6667</b> والتقال <b>18</b>. اقسم على عدد الخفاف مش على 50. والـ 80 والـ 100 مش في أي مجموعة.')}`, 13),

        page(html`
          <${Box} kind="exam" title="Sheet 12">${Q('Read 50 weights (valid: 10 to 300 inclusive). Display the average of those lighter than 80 kg and the number heavier than 100 kg.')}</${Box}>
          <${Reveal} id="w-s12"><${Code} lines=${C.sheet12} /></${Reveal}>`, 13),

        page(html`
          <${Box} kind="exam" title="Sheet 14">${Q('A game is only permitted for ages above 12. Take 150 ages (valid: 1 to 80 inclusive). Output the number of people accepted and rejected.')}</${Box}>
          <${Reveal} id="w-s14"><${Code} lines=${C.sheet14} /></${Reveal}>
          <${Hand}>${t('"above 12": age 12 itself is rejected', 'كلمة above 12 معناها إن 12 نفسها مرفوضة')}</${Hand}>`, 13),

        page(html`
          <${Box} kind="exam" title="Sheet 16">${Q("Design a program that takes from the user 50 marks of a CS quiz (out of 100). If the class average is greater than or equal to 70 then output Good performance. If the class average is below 70 then output Bad performance. Don't forget to validate the marks.")}</${Box}>
          <${Reveal} id="w-s16"><${Code} lines=${C.sheet16} /><${Gap} />
            ${S('25 marks of 60 and 25 of 80: the average is exactly 70, so <b>Good performance</b>.', 'مع 25 درجة بـ 60 و 25 بـ 80 المتوسط 70 بالظبط، فيطبع <b>Good performance</b>.')}</${Reveal}>`, 13),

        page(html`
          <${H2}>${t('One too many: off-by-one', 'لفة زيادة: الـ off-by-one')}</${H2}>
          <${P} small=${true}>${X('An <b>off-by-one error</b>: the loop runs one time more or less than it should. It compiles, so nobody warns you.', 'الـ <b>off-by-one error</b>: الـ loop بتلف مرة زيادة أو ناقصة. بيعمل compile عادي، فمحدش هينبهك.')}</${P}>
          <${TB} mono=${true} cols="1.5fr 1fr" rows=${[['header, 5 wanted', 'times'], ['i = 0; i &lt; 5', '5'], ['i = 1; i &lt;= 5', '5'], ['i = 0; i &lt;= 5', '6'], ['i = 1; i &lt; 5', '4']]} />
          <${Box} kind="watch">${S('A typed solution of the 50 numbers question (final 2022/23, first term) starts the counter at 0 and writes <code>counter &lt;= 50</code>. It reads <b>51</b> numbers. Write <code>counter &lt; 50</code>.', 'فيه حل مكتوب لسؤال الـ 50 رقم (فاينل <bdi dir="ltr">2022/23</bdi> ترم أول) بادئ العداد من صفر والشرط <code>counter &lt;= 50</code>، فبيقرا <b>51</b> رقم. اكتب <code>counter &lt; 50</code>.')}</${Box}>
          <${Hand}>${t('from 0: less than. From 1: less or equal', 'من صفر: أصغر بس. من واحد: أصغر أو يساوي')}</${Hand}>`, t('From the lecture notes book', 'من مذكرة المادة')),

        page(html`
          <${Box} kind="exam" title=${t('Midterm (undated), set 1', 'امتحان midterm من غير سنة، set 1')}>${Q('Design a flowchart then write C++ program that inputs 50 numbers and outputs the average of the positive numbers and the count of negative numbers.')}</${Box}>
          <${Reveal} id="w-pos"><${Code} lines=${C.posneg} /><${Gap} />
            ${S('-10 to 39 gives 19.5 and 10. 0 counts with the positives, as in the printed solution. That one keeps sum as int and loses the fraction.', 'الأرقام من <bdi dir="ltr">-10</bdi> لـ 39 بتدي 19.5 و 10. والصفر مع الموجب زي الحل المطبوع، بس sum عنده int فالكسر بيضيع.')}</${Reveal}>`, 13),

        page(html`
          <${H3}>${t('Its flowchart, in order', 'الـ flowchart بتاعه بالترتيب')}</${H3}>
          <${OL} items=${A ? ['الـ oval: Start', 'الـ rectangle: العدادين والمجموع بـ 0، و i بـ 1', 'الـ diamond: هل <code>i &lt;= 50</code>؟', 'لو Yes: الـ parallelogram يقرا number', 'الـ diamond: هل <code>number &gt;= 0</code>؟ لو Yes زوّد sum و counterp، ولو No زوّد countern', 'الـ rectangle: <code>i = i + 1</code> وارجع للخطوة 3', 'لو No من الخطوة 3: اطبع <code>sum / counterp</code> و countern', 'الـ oval: End'] : ['Oval: Start', 'Rectangle: counterp = 0, countern = 0, sum = 0, i = 1', 'Diamond: <code>i &lt;= 50</code> ?', 'Yes: parallelogram, Input number', 'Diamond: <code>number &gt;= 0</code> ? Yes: add to sum and counterp. No: countern = countern + 1', 'Rectangle: <code>i = i + 1</code>, back to step 3', 'No from step 3: Output <code>sum / counterp</code> and countern', 'Oval: End']} />
          <${Box} kind="brain">${S('What if all 50 numbers are negative?', 'ولو الـ 50 رقم كلهم سالب؟')}<${Reveal} id="r-neg">${S('counterp is 0 and the division fails. That is why the program asks <code>if (counterp &gt; 0)</code> first.', 'الـ counterp هتبقى 0 والقسمة تبوظ. عشان كده البرنامج بيسأل الأول <code>if (counterp &gt; 0)</code>.')}</${Reveal}></${Box}>`, 13),

        page(html`
          <${H3}>${t('Midterm (undated), set 2: the survey', 'امتحان midterm من غير سنة، set 2')}</${H3}>
          ${Q('S for Senior, A for Adult, C for Child; other values are ignored, apart from Z which ends the process. Output the number of each.')}
          <${Reveal} id="w-sur"><${Code} lines=${C.survey} /></${Reveal}>`, 13),

        page(html`
          ${S('<b>Run the survey:</b> S A x C S Z prints Seniors 2, Adults 1, Children 1. Its flowchart is in Chapter 1.', '<b>شغّل الـ survey:</b> الحروف <bdi dir="ltr">S A x C S Z</bdi> بتطبع 2 و 1 و 1. والـ flowchart بتاعه في الفصل 1.')}
          <${Box} kind="watch">${S("The printed solution tests <code>type != 'z'</code>, a small z. C++ is case sensitive, so Z would never stop it.", "الحل المطبوع كاتب حرف z صغير، والـ <bdi dir=\"ltr\">C++</bdi> بتفرّق بين الـ capital والـ small، فحرف Z مش هيوقفه:<br><code>type != 'z'</code>")}</${Box}>
          <${Bullets} items=${A ? ['عارف العدد: <b>for</b>. مش عارفه: <b>while</b>. لازم مرة: <b>do…while</b>.', 'الترتيب في الـ for: البداية مرة، وبعدها شرط وجسم وزيادة وشرط.', 'من 0 مع أصغر من أو يساوي n: عدد اللفات n وزيادة واحدة.', 'المجموع بيبدأ بـ 0، وحاصل الضرب بـ 1.', 'الـ nested: اللي بره للصفوف، واللي جوه لمحتوى الصف.', 'الـ break بتسيب الـ loop، والـ continue بتسيب اللفة.'] : ['Count known: <b>for</b>. Not known: <b>while</b>. At least once: <b>do…while</b>.', 'for: initialization once, then condition, body, increase, condition.', '0 to &lt;= n runs n + 1 times.', 'A sum starts at 0, a product at 1.', 'Nested: outer = rows, inner = inside a row.', 'break leaves the loop; continue leaves the iteration.']} />`, 13),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You can make it repeat', 'بقيت تعرف تكرر')}</${H1}>
            <${P}>${t('Next chapter: arrays, where loops do most of the work.', 'الفصل الجاي: الـ arrays، والـ loops هي اللي بتشتغل فيها.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [5], t: Date.now() } }}>${t('Take the Lecture 5 quiz', 'حل كويز المحاضرة 5')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 5, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 5, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`, 0)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
