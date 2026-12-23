// Head First chapter for Computer Programming Lecture 4 (built on hf.js), English + Egyptian Arabic, same pages in both.
// if, if…else, the conditional operator, else if chains, nested if, switch with break and default, the lab's CASE, the calculator, degree to grade, days in a month,
// the lab exercises, the exam's selection programs and finding errors. Every fact comes from the lecture's notes; what is ours says "ours".
(function () {
  const H = window.HF; H.chapters.cp = H.chapters.cp || {};
  const { html } = H.K; const { useState } = React;
  const useAr = () => H.K.useKit().lang === 'ar';
  const TT = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  if (!document.getElementById('hf-css-cp4')) {
    const s = document.createElement('style'); s.id = 'hf-css-cp4';
    s.textContent = `
.hfb .hf-cp4-tb, .hfb .hf-cp4-svg, .hfb .hf-cp4-game code{ font-variant-ligatures:none; }
.hfb .hf-cp4-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-cp4-tb > span{ padding:4px 6px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; overflow-wrap:anywhere; }
.hfb .hf-cp4-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-cp4-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-cp4-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-cp4-tb.mono > span:not(.h){ font:600 13px/1.4 var(--mono); }
.hfb .hf-cp4-svg{ display:block; width:100%; height:auto; direction:ltr; }
.hfb .hf-cp4-svg text{ font:500 14px/1 var(--body); fill:var(--ink); } .hfb .hf-cp4-svg text.b{ font-weight:800; } .hfb .hf-cp4-svg text.yn{ font-weight:700; fill:var(--hf-hand); }
.hfb .hf-cp4-svg .sh{ fill:var(--paper); stroke:var(--hf-line); stroke-width:1.8; }
.hfb .hf-cp4-svg .ln{ fill:none; stroke:var(--hf-line); stroke-width:1.6; } .hfb .hf-cp4-svg .hd{ fill:var(--hf-line); }
.hfb .hf-cp4-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-cp4-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; }
.hfb .hf-cp4-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); }
.hfb .hf-cp4-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-cp4-two p{ line-height:1.52; }
.hfb .hf-cp4-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; }
.hfb .hf-cp4-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-cp4-ol li > i{ position:absolute; left:0; top:0; width:20px; height:20px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/20px var(--body); text-align:center; }
.hf-ar .hf-cp4-ol li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-cp4-ol li > i{ left:auto; right:0; top:1px; }
.hfb .hf-cp4-game{ border:2px solid var(--hf-line); border-radius:8px; padding:9px; display:grid; gap:8px; background:var(--paper); }
.hfb .hf-cp4-pick{ display:grid; grid-template-columns:1fr 1fr; gap:6px; }
.hfb .hf-cp4-pick button{ font:700 13.5px/1.2 var(--mono); min-height:36px; padding:4px 6px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-cp4-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-cp4-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-cp4-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:56px; } .hf-ar .hf-cp4-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
`;
    document.head.appendChild(s);
  }

  // every program and fragment of this chapter: compiled with g++ -Wall and run; the pages print the real output
  const PR = {
    x100: ['if (x == 100)', '  cout << "x is 100";'],
    x100b: ['if (x == 100)', '{', '  cout << "x is ";', '  cout << x;', '}'],
    pass: ['if (grade >= 60)', '  cout << "passed";'],
    pos: ['#include <iostream>', 'using namespace std;', '', 'int main() {', '  int number;', '  cout << "Enter an integer: ";', '  cin >> number;', '  // checks if it is positive', '  if (number > 0) {', '    cout << "You entered a "', '      << "positive integer: "', '      << number << endl;', '  }', '  cout << "This statement is "', '       << "always executed.";', '  return 0;', '}'],
    sort: ['int Value1, Value2,', '    RememberValue1;', 'cout << "Enter two integers: ";', 'cin >> Value1 >> Value2;', 'if (Value1 > Value2) {', '  RememberValue1 = Value1;', '  Value1 = Value2;', '  Value2 = RememberValue1;', '}', 'cout << "The input in sorted "', '     << "order: " << Value1', '     << " " << Value2 << endl;'],
    abs: ['int value;', 'cout << "Input the number: ";', 'cin >> value;', '/* is the number negative? */', 'if (value < 0) {', '  /* make it positive */', '  value = -value;', '  cout << "The absolute "', '       << "number is: "', '       << value << endl;', '}'],
    x100e: ['if (x == 100)', '  cout << "x is 100";', 'else', '  cout << "x is not 100";'],
    pf: ['if (grade >= 60)', '  cout << "passed";', 'else', '  cout << "failed";'],
    cond: ['cout << (grade >= 60', '    ? "Passed" : "Failed");'],
    guess: ['int n;', 'const int secret = 10;', 'cout << "Enter a number: ";', 'cin >> n;', 'if (n == secret)', '  cout << "You guessed right.";', 'else', '  cout << "Try again, your "', '       << "guess is wrong.";'],
    sq: ['int n, squared;', 'cout << "Enter a number: "', '     << endl;', 'cin >> n;', 'if (n <= 100) {', '  squared = n * n;', '  cout << squared;', '}', 'else', '  cout << "Your number is "', '       << "greater than 100";'],
    max: ['int Value1, Value2, Max;', 'cout << "Enter two integers: "', '     << endl;', 'cin >> Value1 >> Value2;', 'if (Value1 < Value2) {', '  Max = Value2;', '}', 'else {', '  Max = Value1;', '}', 'cout << "Maximum of inputs "', '     << "is: " << Max << endl;'],
    posneg: ['if (number >= 0) {', '  cout << "You entered a "', '       << "positive integer: "', '       << number << endl;', '}', 'else {', '  cout << "You entered a "', '       << "negative integer: "', '       << number << endl;', '}', 'cout << "This line is "', '     << "always printed.";'],
    pnz: ['if (number > 0) {', '  cout << "You entered a "', '       << "positive integer: "', '       << number << endl;', '}', 'else if (number < 0) {', '  cout << "You entered a "', '       << "negative integer: "', '       << number << endl;', '}', 'else {', '  cout << "You entered 0."', '       << endl;', '}', 'cout << "This line is "', '     << "always printed.";'],
    nest: ['if (num != 0) {        // outer', '  if (num > 0) {       // inner', '    cout << "The number is "', '      << "positive." << endl;', '  }', '  else {               // inner', '    cout << "The number is "', '      << "negative." << endl;', '  }', '}', 'else {                 // outer', '  cout << "The number is 0 "', '       << "and it is neither "', '       << "positive nor "', '       << "negative." << endl;', '}', 'cout << "This line is "', '     << "always printed.";'],
    dang: ['int a = 5, b = 2;', 'if (a > 3)', '  if (b > 3)', '    cout << "X";', '  else', '    cout << "Y";', 'cout << "Z";'],
    grade: ['if (degree >= 0', '    && degree <= 100) {', '  if (degree >= 90)', '    cout << "Excellent...."', '         << "Your grade is A";', '  else if (degree >= 80)', '    cout << "Very Good...."', '         << "Your grade is B";', '  else if (degree >= 70)', '    cout << "Good...."', '         << "Your grade is C";', '  else', '    cout << "You Fail";', '}', 'else', '  cout << "You enter a wrong "', '       << "degree, you should "', '       << "enter a number "', '       << "between 0 and 100";'],
    wrong: ['int d = 95;', 'if (d >= 70)', '  cout << "C";', 'else if (d >= 80)', '  cout << "B";', 'else if (d >= 90)', '  cout << "A";'],
    three: ['int d = 85;', 'if (d >= 90) cout << "A";', 'if (d >= 80) cout << "B";', 'if (d >= 70) cout << "C";'],
    fall: ['switch (n) {', '  case 1: cout << "One ";', '  case 2: cout << "Two ";', '  case 3: cout << "Three ";', '  default: cout << "Other";', '}'],
    day: ['switch (dayNumber) {', '  case 1: cout << "Sunday";', '    break;', '  case 2: cout << "Monday";', '    break;', '  case 3: cout << "Tuesday";', '    break;', '  case 4: cout << "Wednesday";', '    break;', '  case 5: cout << "Thursday";', '    break;', '  case 6: cout << "Friday";', '    break;', '  case 7: cout << "Saturday";', '    break;', '  default:', '    cout << "Invalid day "', '         << "number";', '}'],
    course: ['switch (courseNumber) {', '  case 1: cout << "CS"; break;', '  case 2: cout << "Math";', '    break;', '  case 3: cout << "Physics";', '    break;', '  case 4: cout << "ICT"; break;', '  default:', '    cout << "Invalid course "', '         << "number";', '}'],
    klass: ['switch (year) {', '  case 10: cout << "Fresh man";', '    break;', '  case 11: cout << "Junior";', '    break;', '  case 12: cout << "Senior";', '    break;', '  default:', '    cout << "Invalid class "', '         << "year";', '}'],
    calc: ['switch (operation) {', "  case '+':", '    cout << num1 << " + "', '         << num2 << " = "', '         << num1 + num2;', '    break;', "  case '-':", '    cout << num1 << " - "', '         << num2 << " = "', '         << num1 - num2;', '    break;', "  // '*' and '/' the same way", '  default:', '    cout << "Error! operator "', '         << "is not correct";', '    break;', '}'],
    div: ["case '/':", '  if (num2 != 0)', '    cout << num1 / num2;', '  else', '    cout << "Cannot divide "', '         << "by zero";', '  break;'],
    ten: ['temp = degree / 10;', 'switch (temp) {', '  case 10: case 9:', '    cout << "Excellent...."', '         << "Your grade is A";', '    break;', '  case 8:', '    cout << "Very Good...."', '         << "Your grade is B";', '    break;', '  case 7:', '    cout << "Good...."', '         << "Your grade is C";', '    break;', '  case 6: case 5: case 4:', '  case 3: case 2: case 1:', '  case 0:', '    cout << "You Fail"; break;', '  default:   // wrong degree', '    cout << "You enter a wrong"', '         << " degree";', '}'],
    month: ['switch (month) {', '  case 1: case 3: case 5:', '  case 7: case 8: case 10:', '  case 12:', '    cout << "31 days"; break;', '  case 4: case 6: case 9:', '  case 11:', '    cout << "30 days"; break;', '  case 2:', '    cout << "Enter the year:";', '    cin >> year;', '    if ((year % 4 == 0', '         && year % 100 != 0)', '        || year % 400 == 0)', '      cout << "29 days";', '    else', '      cout << "28 days";', '    break;', '  default:', '    cout << "From 1 to 12";', '}'],
    shirt: ['if (tshirt != 10) {', '  cout << "Okay you have "', '       << "chosen the tshirt "', '       << "number:" << tshirt;', '}', 'else {', '  cout << "This t shirt is "', '       << "reserved!";', '}'],
    even: ['if (number % 2 == 0)', '  cout << number << " is even";', 'else', '  cout << number << " is odd";'],
    rate: ['switch (rate) {', '  case 1: cout << "Bad";', '    break;', '  case 2: cout << "Good";', '    break;', '  case 3: cout << "Very Good";', '    break;', '  case 4: cout << "Excellent";', '    break;', '  default:', '    cout << "wrong number";', '    break;', '}'],
    age: ['if (age >= 18 && age <= 30)', '  cout << "Accepted to our "', '       << "scholarship";', 'else', '  cout << "Not Accepted";'],
    age2: ['if (age >= 18) {', '  if (age <= 30)', '    cout << "Accepted to our "', '         << "scholarship";', '  else', '    cout << "Not Accepted";', '}', 'else', '  cout << "Not Accepted";'],
    letter: ["if (grade == 'A'", "    || grade == 'a')", '  cout << "from 85 to 100";', "else if (grade == 'B'", "    || grade == 'b')", '  cout << "from 75 to 84";', "else if (grade == 'C'", "    || grade == 'c')", '  cout << "from 60 to 74";', "else if (grade == 'F'", "    || grade == 'f')", '  cout << "from 50 to 59";', "else if (grade == 'D'", "    || grade == 'd')", '  cout << "from 0 to 49";', 'else', '  cout << "Wrong letter";'],
    marks: ['float m1, m2, m3, m4, m5, avg;', 'cout << "Enter five marks: ";', 'cin >> m1 >> m2 >> m3', '    >> m4 >> m5;', 'avg = (m1 + m2 + m3', '       + m4 + m5) / 5;', 'cout << "Average = " << avg', '     << endl;', 'if (avg >= 90)', '  cout << "Grade A";', 'else if (avg >= 80)', '  cout << "Grade B";', 'else if (avg >= 70)', '  cout << "Grade C";', 'else if (avg >= 60)', '  cout << "Grade D";', 'else', '  cout << "Grade F";'],
    salary: ['float sal1, sal2, sal3, avg;', 'cout << "Enter 3 salaries: ";', 'cin >> sal1 >> sal2 >> sal3;', 'avg = (sal1 + sal2 + sal3) / 3;', 'if (avg > 10000)', '  cout << "Rich";', 'else if (avg >= 2000)', '  cout << "Moderate";', 'else', '  cout << "Poor";'],
    five: ['int mark', 'cout << "Enter the mark: ";', 'cin << mark;', 'if (mark => 50)', '  cout << "Pass ";', '  cout << "well done";', 'Else', '  cout << "Fail";']
  };

  // flowchart drawings with the standard shapes: term (oval), io (parallelogram), proc (rectangle), dec (diamond)
  const P = a => a.map(p => p.join(',')).join(' ');
  function Shape({ t, x, y, w, h }) {
    const l = x - w / 2, r = x + w / 2, a = y - h / 2, b = y + h / 2;
    if (t === 'term') return html`<rect x=${l} y=${a} width=${w} height=${h} rx=${h / 2} className="sh" />`;
    if (t === 'io') return html`<polygon points=${P([[l + 11, a], [r, a], [r - 11, b], [l, b]])} className="sh" />`;
    if (t === 'dec') return html`<polygon points=${P([[x, a], [r, y], [x, b], [l, y]])} className="sh" />`;
    return html`<rect x=${l} y=${a} width=${w} height=${h} className="sh" />`;
  }
  const tip = p => { const [x, y] = p[p.length - 1], [u, v] = p[p.length - 2], g = Math.atan2(y - v, x - u), q = d => [x - 9 * Math.cos(g + d), y - 9 * Math.sin(g + d)].map(z => z.toFixed(1)); return P([[x, y], q(.46), q(-.46)]); };
  // n: [type, x, y, w, h, [lines]]; e: [[points], label, labelX, labelY]
  const Chart = ({ W = 328, h, n, e, label }) => html`<svg className="hf-cp4-svg hf-in" viewBox=${`0 0 ${W} ${h}`} role="img" aria-label=${label}>
    ${e.map(([p, l, x, y], j) => html`<g key=${'e' + j}><polyline points=${P(p)} className="ln" /><polygon points=${tip(p)} className="hd" />${l && html`<text x=${x} y=${y} className="yn">${l}</text>`}</g>`)}
    ${n.map(([t, x, y, w, hh, s], j) => html`<g key=${j}><${Shape} t=${t} x=${x} y=${y} w=${w} h=${hh} />${s.map((q, i) => html`<text key=${i} x=${x} y=${y + 5 + (i - (s.length - 1) / 2) * 17} textAnchor="middle" className=${t === 'term' ? 'b' : ''}>${q}</text>`)}</g>`)}</svg>`;

  // be the computer: what does each snippet print? (ours; all of them were run)
  const OUT = [
    { c: ['int x = 1;', 'if (x > 5);', '  cout << "Hi ";', 'cout << "Bye";'], o: ['Bye', 'Hi Bye', 'Hi', 'nothing'], a: 1, en: 'The ; ends the if, so both lines always run.', ar: 'الـ semicolon قفلت الـ if، فالسطرين بيتنفذوا دايمًا.' },
    { c: ['int t = 30;', 'if (t > 30)', '  cout << "Hot";', 'else if (t >= 20)', '  cout << "Warm";', 'else', '  cout << "Cold";'], o: ['Hot', 'Cold', 'Warm', 'HotWarm'], a: 2, en: '30 &gt; 30 is false; 30 &gt;= 20 is true.', ar: 'أول شرط false لأن 30 مش أكبر من نفسها، والتاني true.' },
    { c: ['int a = 4, b = 9, c = 7;', 'int m = a;', 'if (b > m) m = b;', 'if (c > m) m = c;', 'cout << m;'], o: ['9', '7', '4', '97'], a: 0, en: 'm is 4, then 9. 7 &gt; 9 is false, so m stays 9: the maximum of three.', ar: 'المتغير m كان 4 وبقى 9، والـ 7 مش أكبر منها. ده الأكبر بين تلاتة.' },
    { c: ['int x = 14;', 'switch (x % 4) {', '  case 0: cout << "zero"; break;', '  case 1: cout << "one"; break;', '  case 2: cout << "two"; break;', '  default: cout << "other";', '}'], o: ['zero', 'other', 'one', 'two'], a: 3, en: '14 % 4 = 2, so case 2 matches, then break.', ar: 'باقي 14 على 4 هو 2، فـ case 2 تطابق وبعدها break.' },
    { c: ["char c = 'b';", 'switch (c) {', "  case 'B': cout << 1; break;", "  case 'b': cout << 2;", "  case 'c': cout << 3; break;", '  default: cout << 4;', '}'], o: ['2', '23', '1', '234'], a: 1, en: "'b' is not 'B'. Case 'b' has no break, so 3 is printed too, then break.", ar: 'الحرف الصغير غير الكبير. ومفيش break بعد الـ 2 فالـ 3 بتتطبع كمان، وبعدها break.' }];
  function OutGame() {
    const ar = useAr(), [k, setK] = H.K.useSlot('out:k', 0), [pick, setPick] = H.K.useSlot('out', {}), s = OUT[k], p = pick[k], right = OUT.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-cp4-game hf-in"><${H.K.Code} lines=${s.c} />
      <div className="hf-cp4-pick" dir="ltr">${s.o.map((x, j) => html`<button key=${k + '-' + j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${x}</button>`)}</div>
      <p className="hf-cp4-fb">${p == null ? (ar ? 'هيطبع إيه؟' : 'What does it print?') : TT((ar ? (p === s.a ? 'صح! ' : 'لأ. ') + s.ar : (p === s.a ? 'Right: ' : 'No. ') + s.en))}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % OUT.length)}>${ar ? 'اللي بعده' : 'Next one'}</button><span className="hf-score"><bdi dir="ltr">${k + 1} / ${OUT.length}</bdi></span>${Object.keys(pick).length > 0 && html`<span className="hf-score">${ar ? 'صح: ' : 'right: '}<bdi dir="ltr">${right}</bdi></span>`}</div></div>`;
  }

  H.chapters.cp[4] = {
    title: 'Selection: if, if…else and switch', kicker: 'Chapter 4', run: 'if, if…else and switch',
    ar: { title: 'الاختيار: الـ if والـ if…else والـ switch', kicker: 'الفصل 4', run: 'الـ if والـ switch' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Code, Box, Dumb, Bullets, Talk, Fireside, Chat, Fig, Sort, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 4), arQ = ((window.AR && window.AR.cp && window.AR.cp.lectures && window.AR.cp.lectures[4]) || {}).quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without)
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false), PQ = t('Practice questions', 'أسئلة تدريب');
      // part menu: names of the notes sections
      const SEC = A ? ["أنواع الـ selection statements التلاتة", "الـ if: الكتابة والـ block والـ flowchart والـ pseudocode", "برامج الـ if: رقم موجب وترتيب رقمين والقيمة المطلقة", "الـ if…else", "برامج الـ if…else", "الـ nested if…else والـ else if: أكتر من شرطين", "تحويل الدرجة لتقدير بالـ else if", "الـ switch: بتشتغل إزاي", "الـ pseudocode بتاع الـ switch: جملة CASE من المعمل", "برنامج الـ switch الأول: آلة حاسبة", "برنامج الـ switch التاني: الدرجة لتقدير", "برنامج الـ switch التالت: عدد أيام الشهر", "تمارين المعمل محلولة", "طلّع الغلطة"]
        : ["The three selection statements", "The if statement: syntax, block, flowchart, pseudocode", "if programs: positive number, sorting two numbers, absolute value", "The if…else statement", "if…else programs", "Nested if…else (else if): more than two conditions", "Degree to grade with else if", "The switch statement: how it works", "Pseudocode of switch: the CASE statement (lab)", "switch program 1: simple calculator", "switch program 2: degree to grade", "switch program 3: number of days in a month", "Lab exercises solved", "Find the error"];
      let secWas = -1;
      const page = (el, sec) => { const go = typeof sec === 'number' && sec !== secWas && (sec > 0 || secWas < 0); if (go) secWas = sec; return { el, sec: typeof sec === 'number' ? (go ? SEC[sec] : undefined) : sec }; };
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const OL = ({ items }) => html`<ol className="hf-cp4-ol hf-in">${items.map((x, i) => html`<li key=${i}><i>${i + 1}</i>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows, mono }) => html`<div className=${'hf-cp4-tb hf-in' + (mono ? ' mono' : '')} dir=${mono ? 'ltr' : null} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-cp4-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      // the real runs of the program above: [input, output]
      const Runs = ({ rows, w = 84, h = ['Input', 'Prints'] }) => html`<${TB} mono=${true} cols=${w + 'px 1fr'} rows=${[h].concat(rows)} />`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('So far every line of your program runs, always. How would you write "print <b>passed</b>, but only for the students who passed"?', 'لحد دلوقتي كل سطر في برنامجك بيتنفذ دايمًا. إزاي تكتب "اطبع <b>passed</b> بس للي نجح"؟')}</${Box}>
          <${P} small=${true}>${X('You need a line that can be <b>skipped</b>. That is this whole chapter: choosing which statements run.', 'محتاج سطر ممكن <b>يتساب</b>. وده الفصل كله: إزاي نختار أنهي أوامر تتنفذ.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('Codes without <code>main</code> go <b>inside main</b>, after you declare the variables. Every output here is from a real run.', 'الكود اللي من غير <code>main</code> مكانه <b>جوّه main</b> بعد تعريف المتغيرات. وكل ناتج هنا من تشغيل حقيقي.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('True, but not written on the slides, or the slide has a mistake.', 'معلومة صح بس مش في السلايدز، أو السلايد فيه غلطة.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Long messages are cut into two << parts to fit the page.', 'الرسايل الطويلة مقسومة على سطرين عشان الصفحة.')}</${Hand}>`, 0),

        page(html`
          <div className="hf-open"><div className="hf-chap"><span className="n">4</span><span className="t">${t('if, if…else, switch', 'الـ if والـ if…else والـ switch')}</span></div></div>
          <${H1}>${t('It depends', 'على حسب')}</${H1}>
          <${Talk} who="dev">${t('Print "passed".', 'اطبع "passed".')}</${Talk}>
          <${Talk} who="cpu" flip=${true}>${t('For everybody?', 'لكل الناس؟')}</${Talk}>
          <${Talk} who="dev">${t('Only if the grade is 60 or more.', 'بس لو الدرجة 60 أو أكتر.')}</${Talk}>
          <${Talk} who="cpu" flip=${true}>${t('Now that is a condition. Put it in ( ) and I will check it.', 'أهو ده شرط. حطه بين قوسين وأنا هختبره.')}</${Talk}>
          <${Box} kind="exam" title=${t('Why this chapter pays', 'الفصل ده بيجيب درجات')}>${S('Three past midterms start with a selection program: day name, course name, salary status.', 'تلات midterms بدأت ببرنامج selection: اسم اليوم، واسم المادة، وحالة المرتب.')}</${Box}>`, 0),

        page(html`
          <${H2}>${t('Three ways to choose', 'تلات طرق للاختيار')}</${H2}>
          <${P} small=${true}>${X('<b>C++ provides three types of selection statements.</b>', 'عندنا <b>تلات أنواع</b> من الـ selection statements:')}</${P}>
          <${TB} cols="70px 1fr" rows=${A ? [['الجملة', 'بتعمل إيه'], ['if', 'الاسم <b>single-selection</b>: تنفّذ action لو الشرط true، أو تفوّته لو false.'], ['if…else', 'الاسم <b>double-selection</b>: action لو true، و action <b>مختلف</b> لو false.'], ['switch', 'الاسم <b>multiple-selection</b>: واحد من actions كتير، على حسب قيمة <b>integer expression</b>.']] : [['Statement', 'What it does'], ['if', '<b>Single-selection</b>: performs (selects) an action if a condition is true, or skips it if the condition is false.'], ['if…else', '<b>Double-selection</b>: performs an action if a condition is true, or a <b>different</b> action if it is false.'], ['switch', '<b>Multiple-selection</b>: performs one of many different actions, depending on the value of an <b>integer expression</b>.']]} />
          <${P} small=${true}>${X('Single, double, multiple count the <b>different actions</b> to choose from.', 'الكلمات single و double و multiple بتعدّ <b>الـ actions المختلفة</b> اللي بنختار منها.')}</${P}>
          <${Box} kind="relax">${S('The lab says: to execute a block <b>only when a given condition is true</b>, use an if statement OR switch case.', 'كلام المعمل: لو عايز block يتنفذ <b>بس لما شرط يتحقق</b>، استخدم if أو switch.')}</${Box}>`, 0),

        page(html`
          <${H2}>${t('The if statement', 'جملة الـ if')}</${H2}>
          <${H3}>${t('One statement', 'أمر واحد')}</${H3}>
          <${Code} lines=${PR.x100} />
          <${H3}>${t('More than one: a block in braces', 'أكتر من أمر: block بين أقواس')}</${H3}>
          <${Code} lines=${PR.x100b} />
          <${P} small=${true}>${X('Both print <code>x is 100</code> only if x is 100. The condition is always inside <code>( )</code>.', 'الاتنين بيطبعوا <code>x is 100</code> بس لو قيمة x هي 100. والشرط دايمًا بين <code>( )</code>.')}</${P}>
          <${Def}>${X('<code>if</code> is <b>single-selection</b> because it <b>selects or ignores an action</b>: a single statement, or a group of statements within <code>{ }</code>.', 'الـ <code>if</code> اسمها <b>single-selection</b> لأنها <b>بتنفّذ action أو تتجاهله</b>. الـ action أمر واحد، أو مجموعة أوامر بين <code>{ }</code>.')}</${Def}>
          <${Hand}>${t('no ; after the condition!', 'مفيش semicolon بعد الشرط!')}</${Hand}>`, 1),

        page(html`<${Fig} name="cp-if-braces" head=${t('Which lines belong to the if?', 'أنهي سطور تبع الـ if؟')} />`, 1),

        page(html`
          <${Box} kind="watch">${S('Without braces, only the <b>first</b> statement belongs to the if. Spaces at the start of a line mean nothing to C++ ‡.', 'من غير أقواس، <b>أول</b> أمر بس هو اللي تبع الـ if. والمسافات في أول السطر شكل بس ‡.')}</${Box}>
          <${Box} kind="exam">${mq('x-brackets', /^When must we put brackets/)}</${Box}>
          <${Hand} arrow="up">${t('from Lab sheet 2', 'من Lab sheet 2')}</${Hand}>`, 1),

        page(html`
          <${H2}>${t('Draw it, then say it', 'ارسمها وبعدين قولها')}</${H2}>
          <${Chart} h=${196} label="Flowchart of if: print passed" n=${[['dec', 140, 40, 150, 54, ['grade >= 60']], ['io', 140, 110, 150, 30, ['print "passed"']], ['proc', 140, 176, 180, 30, ['Statement just below if']]]} e=${[[[[140, 0], [140, 12]]], [[[140, 67], [140, 94]], 'True', 147, 85], [[[140, 125], [140, 160]]], [[[215, 40], [286, 40], [286, 176], [231, 176]], 'False', 228, 33]]} />
          <${P} small=${true}>${X('<b>True</b> goes down to the "Body of if". <b>False</b> goes around it, straight to the statement just below the if.', 'سهم الـ <b>True</b> بينزل على جسم الـ if. وسهم الـ <b>False</b> بيلف حواليه ويروح للأمر اللي بعده على طول.')}</${P}>
          <${H3}>${t('Pseudocode', 'الـ pseudocode')}</${H3}>
          <${Code} lines=${["if student's grade is greater", '   than or equal to 60', '   print "passed"']} />
          <${Runs} h=${['grade', 'Prints']} rows=${[['60', 'passed'], ['59', t('(nothing)', '(nothing)')]]} />`, 1),


        page(html`
          <${H2}>${t('A whole program: positive only', 'برنامج كامل: الموجب بس')}</${H2}>
          <${Code} lines=${PR.pos} />
          <${P} small=${true}>${X('Type 5: both messages. Type -5: only the last one.', 'اكتب 5: الرسالتين. اكتب <bdi dir="ltr">-5</bdi>: الأخيرة بس.')}</${P}>`, 2),

        page(html`<${Box} kind="exam">${mq('x-always', /^The lecture program "print positive number"/)}</${Box}>
          <${P} small=${true}>${X('The slide\'s sample run says "positive number", but its code prints "positive integer" ‡.', 'مثال التشغيل في السلايد كاتب positive number، بس الكود نفسه بيطبع positive integer ‡.')}</${P}>`, 2),

        page(html`
          <${H2}>${t('Sorting two numbers', 'ترتيب رقمين')}</${H2}>
          <${P} small=${true}>${X('If the first is bigger than the second, <b>swap</b> them. To swap two full cups you need a third, empty cup (our analogy).', 'لو الأول أكبر من التاني <b>بدّلهم</b>. عشان تبدّل كوبايتين مليانين محتاج كوباية تالتة فاضية (تشبيه من عندنا).')}</${P}>
          <${Code} lines=${PR.sort} />
          <${Runs} rows=${[['9 4', 'The input in sorted order: 4 9'], ['4 9', 'The input in sorted order: 4 9']]} />`, 2),

        page(html`<${Fig} name="cp-if-swap" head=${t('Watch the 9 being saved', 'شوف الـ 9 وهي بتتحفظ')} />`, 2),

        page(html`
          <${H3}>${t('Its flowchart', 'الـ flowchart بتاعه')}</${H3}>
          <${P} small=${true}>${X('Diamond <code>value2 &lt; value1</code> ("Are the numbers out of order?"). True: one rectangle with the three swap statements. False: go around it. Both paths meet: "The numbers are in order".', 'الـ diamond بيسأل <code>value2 &lt; value1</code> يعني الرقمين مش مترتبين؟ لو True: مستطيل فيه التلات أوامر. لو False: لف حواليه. والطريقين بيتقابلوا والرقمين مترتبين.')}</${P}>
          <${H3}>${t('Trace with input 9 4 (9 > 4 is true)', 'تتبّع مع 9 و 4 (الشرط true)')}</${H3}>
          <${TB} mono=${true} cols="1.9fr 1fr 1fr 1.2fr" rows=${[['after', 'V1', 'V2', 'Remem.'], ['start', '9', '4', '-'], ['Remem.=V1', '9', '4', '9'], ['V1=V2', '4', '4', '9'], ['V2=Remem.', '4', '9', '9']]} />
          <${Hand}>${t('forget the first line and the 9 is gone', 'لو نسيت أول سطر، الـ 9 هتضيع')}</${Hand}>`, 2),


        page(html`
          <${H2}>${t('Absolute value', 'القيمة المطلقة')}</${H2}>
          <${Code} lines=${PR.abs} />
          <${Runs} rows=${[['-8', 'The absolute number is: 8'], ['8', '(nothing after the prompt)']]} />
          <${P} small=${true}>${X('With -8: <code>value = -(-8) = 8</code>. With 8 the condition is false, and the <code>cout</code> is <b>inside</b> the braces, so it is skipped too.', 'مع <bdi dir="ltr">-8</bdi> الإشارة بتتقلب وتبقى 8. ومع 8 الشرط false، والـ <code>cout</code> <b>جوّه</b> الأقواس فاتساب هو كمان.')}</${P}>
          <${P} small=${true}>${X('<b>Flowchart:</b> diamond Value &lt; 0. True: Value = -Value. False: "our number is fine as is". After they meet, it is nonnegative.', 'الـ <b>flowchart</b>: الـ diamond بيسأل الرقم سالب؟ لو True اقلب الإشارة، ولو False سيبه زي ما هو. بعد ما يتقابلوا الرقم أكيد مش سالب.')}</${P}>`, 2),

        page(html`
          <${H2}>${t('if…else: always one of two', 'الـ if…else: دايمًا واحد من اتنين')}</${H2}>
          <${P} small=${true}>${X('Syntax: <code>if (Expression) Action1 else Action2</code>', 'الـ syntax:<span class="ltr">if (Expression) Action1 else Action2</span>')}</${P}>
          <${OL} items=${A ? ['لو <b>true</b>: جسم الـ if بيتنفذ، وجسم الـ else بيتساب.', 'لو <b>false</b>: جسم الـ if بيتساب، وجسم الـ else بيتنفذ.', 'مستحيل الاتنين سوا، ومستحيل ولا واحد.'] : ['<b>True</b>: the body of if is executed, the body of else is skipped.', '<b>False</b>: the body of if is skipped, the body of else is executed.', 'Never both, and never neither.']} />
          <${Code} lines=${PR.x100e} />
          <${P} small=${true}>${X('100 prints <code>x is 100</code>, 7 prints <code>x is not 100</code>. More than one statement? Group them in <code>{ }</code>.', 'مع 100 يطبع <code>x is 100</code>، ومع 7 يطبع <code>x is not 100</code>. أكتر من أمر؟ حطهم بين <code>{ }</code>.')}</${P}>
          <${Def}>${X('<code>if…else</code> is <b>double-selection</b>: it selects between <b>two different actions</b> (or groups of actions).', 'الـ <code>if…else</code> اسمها <b>double-selection</b>: بتختار بين <b>اتنين actions مختلفين</b> (أو مجموعتين).')}</${Def}>`, 3),

        page(html`<${Fig} name="cp-if-else" head=${t('Try 59, 60 and 61', 'جرّب 59 و 60 و 61')} />`, 3),

        page(html`
          <${H2}>${t('Passed or failed, two ways', 'ناجح ولا راسب، بطريقتين')}</${H2}>
          <${Code} lines=${PR.pf} />
          <${H3}>${t('The conditional operator does the same', 'الـ conditional operator بيعمل نفس الحاجة')}</${H3}>
          <${Code} lines=${PR.cond} />
          <${OL} items=${A ? ['الشرط، وبعده <code>?</code>', 'القيمة لو <b>true</b>، وبعدها <code>:</code>', 'القيمة لو <b>false</b>.'] : ['the condition, then <code>?</code>', 'the value if <b>true</b>, then <code>:</code>', 'the value if <b>false</b>.']} />
          <${H3}>${t('Pseudocode', 'الـ pseudocode')}</${H3}>
          <${Code} lines=${["if student's grade is greater", '   than or equal to 60', '   print "Passed"', 'else', '   print "Failed"']} />
          <${Hand}>${t('keep the ( ) around ? : inside cout', 'القوسين حوالين الـ ? : لازم مع cout')}</${Hand}>`, 3),

        page(html`<${Box} kind="exam">${mq('x-cond', /^The conditional operator/)}<${Gap} h=${10} />${mq('x-else', /^Every if statement must have/)}</${Box}>
          <${Hand} arrow="up">${t('every else needs an if, not the other way', 'كل else محتاجة if، مش العكس')}</${Hand}>`, 3),


        page(html`
          <${H2}>${t('Guess the secret number', 'خمّن الرقم السري')}</${H2}>
          <${Code} lines=${PR.guess} />
          <${Runs} rows=${[['10', 'You guessed right.'], ['7', 'Try again, your guess is wrong.']]} />
          <${Box} kind="watch">${S('Compare with <code>==</code>. One <code>=</code> means "store": the guess would always be right ‡.', 'المقارنة بـ <code>==</code>. علامة <code>=</code> الواحدة معناها خزّن، وساعتها أي تخمين هيطلع صح ‡.')}</${Box}>`, 4),

        page(html`
          <${H2}>${t('Square it, up to 100', 'ربّع الرقم لحد 100')}</${H2}>
          <${Code} lines=${PR.sq} />
          <${Runs} rows=${[['12', '144'], ['100', '10000'], ['101', 'Your number is greater than 100']]} />
          <${P} small=${true}>${X('Two statements after the if, so braces are needed. The slide\'s title says "less than 100", but <code>n &lt;= 100</code> includes 100 ‡.', 'فيه أمرين بعد الـ if، فالأقواس لازمة. عنوان السلايد بيقول أقل من 100، بس <code>n &lt;= 100</code> بتشمل الـ 100 نفسها ‡.')}</${P}>`, 4),

        page(html`
          <${H2}>${t('The maximum of two numbers', 'الأكبر بين رقمين')}</${H2}>
          <${Code} lines=${PR.max} />
          <${Runs} rows=${[['14 25', 'Maximum of inputs is: 25'], ['25 14', 'Maximum of inputs is: 25'], ['6 6', 'Maximum of inputs is: 6']]} />
          <${P} small=${true}>${X('<b>Flowchart:</b> diamond Value1 &lt; Value2. True: Max = Value2. False: Max = Value1. "Either case, Max is set correctly."', 'الـ <b>flowchart</b>: الـ diamond بيسأل الأول أصغر من التاني؟ لو True الـ Max هو التاني، ولو False هو الأول. في الحالتين الـ Max مظبوط.')}</${P}>`, 4),

        page(html`
          <${H2}>${t('Positive or negative', 'موجب ولا سالب')}</${H2}>
          <${Code} lines=${PR.posneg} />
          <${Runs} rows=${[['-4', 'You entered a negative integer: -4<br />This line is always printed.']]} />
          <${P} small=${true}>${X('This one tests <code>number &gt;= 0</code>, so 0 counts as positive here.', 'هنا الشرط <code>number &gt;= 0</code>، فالصفر محسوب موجب.')}</${P}>
          <${Hand}>${t('the last line is outside, so it always runs', 'آخر سطر بره، فبيتطبع دايمًا')}</${Hand}>`, 4),

        page(html`
          <${H2}>${t('The lab\'s version', 'نسخة المعمل')}</${H2}>
          <${Code} lines=${['Step1: START', 'Step2: PRINT "Enter a Number"', 'Step3: READ Num', 'Step4: IF Num>0', 'THEN PRINT "Number is Positive"', 'ELSE PRINT "Number is Negative"', 'END IF', 'Step5: END']} />
          <${H3}>${t('General form', 'الشكل العام')}</${H3}>
          <${Code} lines=${['IF condition THEN', '  sequence 1', 'ELSE', '  sequence 2', 'ENDIF']} />
          <${P} small=${true}>${X('It tests <code>Num&gt;0</code>, not <code>&gt;=</code>. That small difference will matter on the next page.', 'الشرط هنا <code>Num&gt;0</code> مش <code>&gt;=</code>. والفرق الصغير ده هيفرق في الصفحة الجاية.')}</${P}>`, 4),

        page(html`
          <${H2}>${t('The lab\'s flowchart', 'الـ flowchart بتاع المعمل')}</${H2}>
          <${Chart} h=${214} label="The lab's flowchart: positive or negative" n=${[['term', 164, 15, 80, 26, ['Start']], ['io', 164, 56, 196, 27, ['Print "Enter a Number"']], ['io', 164, 96, 110, 27, ['Read Num']], ['dec', 164, 146, 104, 44, ['Num>0']], ['io', 50, 199, 96, 27, ['Positive']], ['io', 276, 199, 100, 27, ['Negative']], ['term', 164, 199, 66, 26, ['End']]]} e=${[[[[164, 28], [164, 41]]], [[[164, 70], [164, 81]]], [[[164, 110], [164, 123]]], [[[112, 146], [50, 146], [50, 184]], 'Yes', 76, 139], [[[216, 146], [276, 146], [276, 184]], 'No', 226, 139], [[[93, 199], [130, 199]]], [[[231, 199], [198, 199]]]]} />
          <${UL} items=${A ? ['الـ oval للبداية والنهاية.', 'الـ parallelogram للقراية والطباعة.', 'الـ diamond للشرط، وعلى كل سهم اكتب Yes أو No.'] : ['Ovals: Start and End.', 'Parallelograms: every print and read.', 'Diamond: the condition. Write Yes and No on its arrows.']} />
          <${Box} kind="brain">${S('What does this chart print for 0?', 'الرسمة دي هتطبع إيه لو الرقم صفر؟')}
            <${Reveal} id="r-zero">${S('Number is Negative: 0 &gt; 0 is false, so No. That is wrong!', 'هتطبع Negative: لأن الصفر مش أكبر من صفر، فبنمشي مع No. وده غلط!')}</${Reveal}></${Box}>`, 4),

        page(html`
          <${H2}>${t('More than two cases: else if', 'أكتر من حالتين: else if')}</${H2}>
          <${P} small=${true}>${X('For 0 the lab\'s program says <b>Negative</b>, because <code>0 &gt; 0</code> is false. Wrong! We need a third case.', 'مع الصفر برنامج المعمل بيقول <b>Negative</b>، لأن <code>0 &gt; 0</code> طلعت false. وده غلط! محتاجين حالة تالتة.')}</${P}>
          <${Code} lines=${['if (testExpression1) {', '  // runs if 1 is true', '}', 'else if (testExpression2) {', '  // 1 is false, 2 is true', '}', 'else if (testExpression3) {', '  // 1, 2 false, 3 is true', '}', 'else {', '  // all are false', '}']} />
          <${Def}>${X('The <b>nested if…else</b> statement allows you to check for <b>multiple test expressions</b> and execute different codes for <b>more than two conditions</b>.', 'الـ <b>nested if…else</b> بتخليك تختبر <b>كذا شرط</b> وتنفّذ كود مختلف لـ <b>أكتر من حالتين</b>.')}</${Def}>
          <${Hand}>${t('top to bottom: the first true one wins', 'من فوق لتحت: أول true بيكسب')}</${Hand}>`, 5),

        page(html`
          <${H2}>${t('Every No is another question', 'كل False بيودي لسؤال جديد')}</${H2}>
          <${Chart} h=${238} label="Flowchart of nested if else" n=${[['dec', 82, 34, 140, 52, ['If Condition']], ['proc', 238, 34, 120, 28, ['If Body']], ['dec', 82, 112, 162, 54, ['Nested If Cond.']], ['proc', 238, 112, 120, 28, ['Nested If Body']], ['proc', 82, 172, 144, 28, ['Nested Else Body']], ['proc', 164, 222, 200, 28, ['Statement just below if']]]} e=${[[[[82, 0], [82, 7]]], [[[152, 34], [177, 34]], 'True', 146, 22], [[[82, 60], [82, 84]], 'False', 89, 78], [[[163, 112], [177, 112]], 'True', 152, 96], [[[82, 139], [82, 157]], 'False', 89, 153], [[[298, 34], [314, 34], [314, 222], [265, 222]]], [[[298, 112], [314, 112], [314, 222], [265, 222]]], [[[82, 186], [82, 207]]]]} />
          <${H3}>${t('Pseudocode', 'الـ pseudocode')}</${H3}>
          <${Code} lines=${['If Expression1', '   Action1', 'elseif Expression2', '   Action2', 'elseif Expression3', '   Action3', '   ...']} />
          <${P} small=${true}>${X('All bodies join at "Statement just below if".', 'كل الأجسام بتتجمع عند الأمر اللي تحت الـ if.')}</${P}>`, 5),

        page(html`
          <${H2}>${t('Positive, negative or zero', 'موجب، سالب، ولا صفر')}</${H2}>
          <${Code} lines=${PR.pnz} />
          <${Runs} rows=${[['0', 'You entered 0.<br />This line is always printed.']]} />
          <${Hand}>${t('also the lab exercise: add zero', 'ده حل تمرين المعمل: حالة الصفر')}</${Hand}>`, 5),

        page(html`<${Fig} name="cp-if-sign" head=${t('Three versions: try 0 in each', 'تلات نسخ: جرّب الصفر في كل واحدة')} />`, 5),

        page(html`
          <${H3}>${t('The lab\'s traces: > 0, then == 0, then else', 'تتبّع المعمل: أكبر من صفر، يساوي صفر، ثم else')}</${H3}>
          <${TB} mono=${true} cols="66px 1fr" rows=${[['number', 'What happens'], ['2', '1st true: its code runs'], ['0', '1st false, 2nd true'], ['-2', 'all false: else runs']]} />
          <${P} small=${true}>${X('Then all three jump to the <b>code after if</b>.', 'وبعدها التلاتة بينطوا على <b>الكود اللي بعد الـ if</b>.')}</${P}>
          <${Box} kind="exam">${mq('x-zero', /^The lecture program tests if \(number/)}</${Box}>`, 5),

        page(html`
          <${H2}>${t('An if inside an if', 'الـ if جوّه if')}</${H2}>
          <${Code} lines=${PR.nest} />
          <${P} small=${true}>${X('5: positive. -5: negative. 0 never enters the outer braces: it goes to the <b>outer else</b>. The last line always runs.', 'مع 5 يطلع positive، ومع <bdi dir="ltr">-5</bdi> يطلع negative. والصفر مش بيدخل الأقواس أصلًا: بيروح للـ <b>outer else</b>. وآخر سطر دايمًا.')}</${P}>`, 5),

        page(html`
          <${H2}>${t('Whose else is it?', 'الـ else دي بتاعة مين؟')}</${H2}>
          <${Code} lines=${PR.dang} />
          <${Box} kind="pencil">${S('Two ifs, one else, no braces. What is printed (ours)?', 'اتنين if و else واحدة ومفيش أقواس. هيطبع إيه (من عندنا)؟')}
            <${Reveal} id="r-dang"><${OL} items=${A ? ['الشرط <code>a &gt; 3</code> طلع true: ادخل.', 'الشرط <code>b &gt; 3</code> طلع false.', 'الـ else تبع <b>أقرب if</b>: اطبع Y.', 'سطر Z بره كل ده. الناتج: <b>YZ</b>.'] : ['<code>a &gt; 3</code>: 5 &gt; 3 is true, go in.', '<code>b &gt; 3</code>: 2 &gt; 3 is false.', 'The else belongs to <b>this nearest if</b>: print Y.', 'Z is outside both ifs: always printed. Output: <b>YZ</b>.']} /></${Reveal}></${Box}>
          <${Def}>${X('An else belongs to the <b>nearest if before it that has no else</b>, whatever the indentation ‡. Use braces to say what you mean.', 'الـ else دايمًا تبع <b>أقرب if قبلها ملهاش else</b>، مهما كانت المسافات ‡. حط أقواس وريّح نفسك.')}</${Def}>`, 5),

        page(html`
          <${H2}>${t('From degree to grade', 'من الدرجة للتقدير')}</${H2}>
          <${P} small=${true}>${X('First check the range, then find the grade. Inside main, after <code>cin &gt;&gt; degree;</code>', 'الأول نتأكد من المدى، وبعدها نجيب التقدير. جوّه main بعد <code>cin &gt;&gt; degree;</code>')}</${P}>
          <${Code} lines=${PR.grade} />`, 6),

        page(html`<${Fig} name="cp-if-grade" head=${t('Pick a degree and follow it down', 'اختار درجة وامشي معاها لتحت')} />`, 6),

        page(html`
          <${H2}>${t('The borders decide', 'الحدود هي اللي بتوقّع')}</${H2}>
          <${TB} cols="86px 1fr" rows=${A ? [['الدرجة', 'بيطبع'], ['95 و 90', 'التقدير A (علامة <code>&gt;=</code> بتشمل 90)'], ['89 و 80', 'التقدير B'], ['70', 'التقدير C'], ['69', '<bdi dir="ltr">You Fail</bdi>'], ['<bdi dir="ltr">101, -1</bdi>', 'رسالة الدرجة الغلط']] : [['Degree', 'Prints'], ['95 and 90', 'grade A (<code>&gt;=</code> includes 90)'], ['89 and 80', 'grade B'], ['70', 'grade C'], ['69', 'You Fail'], ['101 and -1', 'the wrong degree message']]} />
          <${Dumb} qa=${A ? [['ليه مكتبناش <code>&amp;&amp; degree &lt; 90</code> في الشرط التاني؟', 'لأننا مش بنوصله غير لو <code>degree &gt;= 90</code> طلعت false.'], ['ينفع أنسخ كود السلايد زي ما هو؟', 'لأ، مش هيعمل compile: فيه مسافة جوّه علامة أكبر من أو يساوي، وعلامات تنصيص مايلة، و <code>void main</code>، وناقصه <code>using namespace std;</code>. النسخة هنا متصلّحة ‡.']] : [['Why is there no <code>&amp;&amp; degree &lt; 90</code> in the second test?', 'We reach it only when <code>degree &gt;= 90</code> was false.'], ['Can I copy the slide\'s code as it is?', 'No, it does not compile: a space inside <code>&gt;=</code> and <code>&lt;=</code>, curly quotes, <code>void main</code>, and no <code>using namespace std;</code>. The version here is corrected ‡.']]} />`, 6),

        page(html`
          <${H2}>${t('Two ways to break the chain (ours)', 'طريقتين تبوّظ السلسلة (من عندنا)')}</${H2}>
          <${H3}>${t('1. The wrong order', 'الأولى: الترتيب غلط')}</${H3}>
          <${Code} lines=${PR.wrong} />
          <${Reveal} id="r-wrong">${S('Prints <b>C</b>: 95 &gt;= 70 is true, and the first true condition wins. Test the <b>highest limit first</b>.', 'بيطبع <b>C</b>: لأن 95 أكبر من 70، وأول شرط true بيكسب. ابدأ <b>بأكبر حد</b>.')}</${Reveal}>
          <${H3}>${t('2. No else between the tests', 'التانية: من غير else')}</${H3}>
          <${Code} lines=${PR.three} />
          <${Reveal} id="r-three">${S('Prints <b>BC</b>: three separate ifs, so each one is tested. 85 passes two of them.', 'بيطبع <b>BC</b>: تلات جمل if منفصلة، فكل واحدة بتتسأل لوحدها. والـ 85 بتعدّي من اتنين.')}</${Reveal}>`, 6),


        page(html`
          <${Fireside} sub=${t('Tonight: else if and switch, both choosing', 'الليلة: الـ else if والـ switch، والاتنين بيختاروا')} />
          <${Chat} names=${['else if', 'switch']} lines=${A ? [[0, 'أنا بقبل أي شرط: مدى، و <code>float</code>، وكذا متغير.'], [1, 'وأنا بشتغل على <b>متغير واحد</b> وقيم محددة. وساعتها أنا أحسن.'], [0, 'أحسن في إيه؟'], [1, 'في الغالب <b>أسرع</b>، والـ syntax بتاعي <b>أوضح وأسهل في الفهم</b>.'], [0, 'طب اختبر <code>average &gt; 10000</code>.'], [1, 'مقدرش. الـ case عندي قيمة ثابتة، مش مدى.']] : [[0, 'I take any condition: ranges, <code>float</code>, several variables.'], [1, 'I check the value of <b>a single variable</b>. Then I am the better choice.'], [0, 'Better how?'], [1, 'Often <b>faster</b>, and my syntax is <b>clearer and easier to understand</b>.'], [0, 'Then test <code>average &gt; 10000</code>.'], [1, 'I cannot. My labels are constants, not ranges.']]} />
          <${Two} a=${['else if', t('degree &gt;= 90, average &gt; 10000', 'مدى أو مقارنة:<br /><code>degree &gt;= 90</code>')]} b=${['switch', t('month number, operator, rating 1 to 4', 'رقم شهر، أو علامة، أو تقييم من 1 لـ 4')]} />`, 7),

        page(html`
          <${H2}>${t('The switch statement', 'جملة الـ switch')}</${H2}>
          <${Def}>${X('<code>switch</code> is <b>multiple-selection</b>: it selects among many different actions, depending on the value of an <b>integer expression</b> (<code>int</code> or <code>char</code>, not <code>float</code>).', 'الـ <code>switch</code> اسمها <b>multiple-selection</b>: بتختار من actions كتير حسب قيمة <b>integer expression</b>. الـ <code>int</code> والـ <code>char</code> ينفعوا، والـ <code>float</code> لأ.')}</${Def}>
          <${Code} lines=${['switch (n)', '{', '  case constant1:', '    // n equals constant1', '    break;', '  case constant2:', '    // n equals constant2', '    break;', '  ...', '  default:', '    // n matches no constant', '}']} />
          <${Hand}>${t('case ends with a colon, not a semicolon', 'بعد الـ case نقطتين، مش semicolon')}</${Hand}>`, 7),

        page(html`
          <${H2}>${t('How it runs', 'بتشتغل إزاي')}</${H2}>
          <${OL} items=${A ? ['البرنامج بيحسب الـ <b>controlling expression</b>: اللي بين القوسين بعد كلمة switch.', 'بيقارن قيمتها بـ <b>كل case label</b>.', 'لو فيه تطابق: بينفّذ الـ block بتاع الـ case دي، لحد <b>break</b> أو <b>آخر الـ switch</b>.', 'لو مفيش تطابق: الـ <b>default</b> بتتنفذ.'] : ['The program evaluates the <b>controlling expression</b>: the one in the parentheses after switch.', 'It compares the value with <b>each case label</b>.', 'On a match, control passes to the block of that case. It runs until a <b>break</b> or the <b>end of the switch</b>.', 'If no match occurs, the <b>default</b> case executes.']} />
          <${UL} items=${A ? ['الـ <b>break</b> بتنهي الـ switch، وبتمنع الكود يدخل على الـ case اللي بعدها.', 'من غير break: <b>كل الـ cases اللي بعد الصح بتتنفذ</b>، ومن غير مقارنة.', 'اكتب <b>default</b> دايمًا، خصوصًا لرسالة الغلط.', 'الـ case ممكن يبقى فيها كذا أمر <b>من غير أقواس</b>، عكس الـ if.'] : ['<b>break</b> terminates the switch and prevents the code running into the next case.', 'Without break, <b>all cases after the correct case are executed</b>, without comparing again.', '<b>Provide a default case</b> in switch statements.', 'A case can have multiple statements and <b>does not require braces</b>.']} />`, 7),

        page(html`<${Fig} name="cp-sw-break" head=${t('Start with no breaks and n = 2', 'ابدأ من غير break والـ n بـ 2')} />`, 7),

        page(html`<${Box} kind="exam" title=${PQ}>${pq('p-fall', /^What does this code print\?int n = 2;/)}</${Box}>`, 7),


        page(html`
          <${H2}>${t('The switch as a flowchart', 'الـ switch كـ flowchart')}</${H2}>
          <${Chart} h=${308} label="Flowchart of switch" n=${[['proc', 98, 18, 150, 30, ['single expression']], ...[0, 1, 2].flatMap(j => [['dec', 98, 80 + j * 68, 176, 46, ['= constant' + (j + 1) + ' ?']], ['proc', 254, 80 + j * 68, 88, 28, ['code ' + (j + 1)]]]), ['proc', 98, 276, 130, 28, ['Default code']], ['term', 236, 276, 74, 27, ['exit']]]} e=${[[[[98, 33], [98, 56]]], ...[0, 1, 2].flatMap(j => [[[[186, 80 + j * 68], [209, 80 + j * 68]], 'Yes', 183, 72 + j * 68], [[[98, 103 + j * 68], [98, j < 2 ? 124 + j * 68 : 261]], 'No', 105, 118 + j * 68], [[[298, 80 + j * 68], [312, 80 + j * 68], [312, 276], [274, 276]]]]), [[[163, 276], [198, 276]]]]} />
          <${P} small=${true}>${X('Each Yes: its code block, then the exit line (that is the <b>break</b>). Each No: the next diamond. The last No: the <b>default code</b>.', 'كل Yes: الكود بتاعها وبعدها خط الخروج (وده الـ <b>break</b>). كل No: الـ diamond اللي بعده. وآخر No: الـ <b>default code</b>.')}</${P}>
          <${Hand}>${t('midterms ask for this kind of chart', 'الـ midterm بيطلب رسمة من النوع ده')}</${Hand}>`, 7),

        page(html`
          <${H2}>${t('CASE: the lab\'s pseudocode', 'الـ CASE: الـ pseudocode بتاع المعمل')}</${H2}>
          <${P} small=${true}>${X('Four keywords, <b>CASE, OF, OTHERS, and ENDCASE</b>, and conditions indicate the various alternatives.', 'أربع keywords ومعاهم conditions:<span class="ltr">CASE, OF, OTHERS, ENDCASE</span>')}</${P}>
          <${Code} lines=${['CASE expression OF', '  condition 1 : sequence 1', '  condition 2 : sequence 2', '  ...', '  condition n : sequence n', '  OTHERS:', '  default sequence', 'ENDCASE']} />
          <${UL} items=${A ? ['الـ OTHERS والـ default sequence بتاعتها <b>اختياريين</b>.', 'الـ conditions عادةً <b>أرقام أو حروف</b> بتمثل قيمة الـ expression.', 'مفيش break في الـ pseudocode.'] : ['OTHERS with its default sequence is <b>optional</b>.', 'Conditions are normally <b>numbers or characters</b> indicating the value of "expression".', 'There is no break in pseudocode.']} />`, 8),

        page(html`<${Fig} name="cp-sw-case" head=${t('Pseudocode to C++, part by part', 'من الـ pseudocode للكود، حتة حتة')} />`, 8),

        page(html`
          <${H2}>${t('The day of the week', 'اسم اليوم')}</${H2}>
          <${P} small=${true}>${X('DAY from 1 to 7 displays the day of the week, and an error otherwise.', 'لو DAY من 1 لـ 7 اطبع اسم اليوم، وغير كده رسالة غلط.')}</${P}>
          <${Code} lines=${['CASE Day OF', '  1 : OUTPUT "Monday"', '  2 : OUTPUT "Tuesday"', '  3 : OUTPUT "Wednesday"', '  4 : OUTPUT "Thursday"', '  5 : OUTPUT "Friday"', '  6 : OUTPUT "Saturday"', '  7 : OUTPUT "Sunday"', '  OTHERWISE', '      OUTPUT "Day invalid"', 'ENDCASE']} />
          <${P} small=${true}>${X('4 outputs Thursday, 7 outputs Sunday, 8 outputs Day invalid. The rule says OTHERS, the example writes OTHERWISE: both mean "any other value".', 'مع 4 يطلع Thursday، ومع 7 يطلع Sunday، ومع 8 يطلع Day invalid. القاعدة بتقول OTHERS والمثال كاتب OTHERWISE، والاتنين معناهم أي قيمة تانية.')}</${P}>
          <${Hand} red=${true}>${t('here 1 is Monday; the exam used Sunday!', 'هنا 1 يعني Monday، وفي الامتحان Sunday!')}</${Hand}>`, 8),

        page(html`
          <${H2}>${t('From the exam: day name', 'من الامتحان: اسم اليوم')}</${H2}>
          <${Box} kind="exam" title="Midterm 2023/24 A">${S('Design a flowchart then write C++ program that takes a number between 1 and 7 and outputs the day name (Day1= Sunday). Show an error message for an invalid number.', 'ارسم flowchart واكتب برنامج ياخد رقم من 1 لـ 7 ويطبع اسم اليوم، واليوم الأول Sunday، ورسالة غلط لو الرقم مش صحيح.')}</${Box}>
          <${P} small=${true}>${X('<b>Flowchart:</b> Start; input dayNumber; seven diamonds (= 1? to = 7?), each Yes to its output, each No to the next; the last No outputs Invalid day number; all join at End.', 'الـ <b>flowchart</b>: Start، بعدها input، بعدها سبع diamonds: كل Yes تطبع يومها، وكل No للي بعده، وآخر No رسالة الغلط، وكله يتجمع عند End.')}</${P}>
          <${Runs} rows=${[['1', 'Sunday'], ['7', 'Saturday'], ['9', 'Invalid day number']]} />
          <${Box} kind="watch">${S('The printed solution starts from Monday. The question says Sunday: follow the question.', 'الحل المطبوع بادئ من Monday، بس السؤال بيقول Sunday: امشي على نص السؤال.')}</${Box}>`, 8),

        page(html`
          <${H3}>${t('The code (try it first)', 'الكود (جرّب الأول)')}</${H3}>
          <${Code} lines=${PR.day} />`, 8),

        page(html`
          <${H2}>${t('Same skeleton, two more', 'نفس الهيكل، مرتين كمان')}</${H2}>
          <${Box} kind="exam" title="Midterm 2023/24 B">${S('Read the course number, output the name: 1 CS, 2 Math, 3 Physics, 4 ICT.', 'اقرا رقم المادة واطبع اسمها:<span class="ltr">1 CS, 2 Math, 3 Physics, 4 ICT</span>')}
            <${Reveal} id="r-course"><${Code} lines=${PR.course} /></${Reveal}></${Box}>
`, 8),
        page(html`
          <${Box} kind="exam" title="Sheet 18">${S('Input a student\'s class year: 10 Fresh man, 11 Junior, 12 Senior.', 'دخّل سنة الطالب واطبع اسمها:<span class="ltr">10 Fresh man, 11 Junior, 12 Senior</span>')}
            <${Reveal} id="r-class">${S('The same switch: <code>case 10</code>, <code>case 11</code>, <code>case 12</code>, default. 11 prints Junior; 9 prints an error message.', 'نفس الـ switch: تلات cases ومعاهم default. مع 11 يطلع Junior، ومع 9 رسالة غلط.')}</${Reveal}></${Box}>`, 8),

        page(html`
          <${H2}>${t('A simple calculator', 'آلة حاسبة بسيطة')}</${H2}>
          <${P} small=${true}>${X('<code>char operation; float num1, num2;</code> are read first.', 'الأول بنقرا العلامة والرقمين:<span class="ltr">char operation; float num1, num2;</span>')}</${P}>
          <${Code} lines=${PR.calc} />
          <${Hand}>${t("a char label needs single quotes: '+'", 'الـ char label بين single quotes')}</${Hand}>`, 9),

        page(html`<${Fig} name="cp-sw-calc" head=${t('The lab\'s flowchart: pick an operator', 'رسمة المعمل: اختار علامة')} />`, 9),

        page(html`<${Box} kind="exam">${mq('x-calc', /^In the lecture's calculator/)}</${Box}>
          <${Hand}>${t('jump to case \'-\', print, break', 'نط على الـ case بتاعة الطرح، اطبع، اخرج')}</${Hand}>`, 9),

        page(html`
          <${H2}>${t('What if…', 'طب لو…')}</${H2}>
          <${Dumb} qa=${A ? [['لو كتبت <code>%</code>؟', 'مفيش case ليها، فالـ default بتطبع رسالة الغلط.'], ['لو شلت كل الـ breaks وكتبت علامة الطرح؟', 'هيطرح، وبعدها يضرب ويقسم ويطبع رسالة الغلط. الجمع لأ، لأنه <b>فوقها</b>.']] : [['And if I type <code>%</code>?', 'No case matches, so default prints Error! operator is not correct.'], ['And if I remove all the breaks and type <code>-</code>?', 'It also runs *, / and default after it. It does not run +, which is <b>above</b> it.']]} />
          <${Runs} w=${96} rows=${[['- 2.3 4.5', '2.3 - 4.5 = -2.2'], ['+ 3 4', '3 + 4 = 7'], ['% 5 2', 'Error! operator is not correct']]} />
          <${Hand}>${t('num1 and num2 are float, so / keeps the fraction', 'الرقمين float، فالقسمة بكسور')}</${Hand}>`, 9),

        page(html`
          <${H2}>${t('Dividing by zero', 'القسمة على صفر')}</${H2}>
          <${Box} kind="exam" title="Sheet 1">${S('Take two numbers and perform any of + - * /. Neither the slide nor the lab checks <b>division by zero</b>; a careful answer does ‡:', 'خد رقمين ونفّذ أي عملية من الأربعة. لا السلايد ولا المعمل بيتأكدوا من <b>القسمة على صفر</b>. الحل الأحسن ‡:')}
            <${Code} lines=${PR.div} /></${Box}>
          <${Runs} h=${['/', 'Prints']} rows=${[['9 2', '4.5'], ['7 2', '3.5'], ['7 0', 'Cannot divide by zero']]} />
          <${P} small=${true}>${X('In the flowchart: on the / path, first a diamond "num2 = 0?".', 'في الـ flowchart: على طريق القسمة حط الأول diamond بيسأل num2 بصفر؟')}</${P}>`, 9),

        page(html`
          <${H2}>${t('Degree to grade, with a switch', 'الدرجة لتقدير بالـ switch')}</${H2}>
          <${P} small=${true}>${X('A label is one constant, not "80 to 89". The trick: <b>int / int</b>. 85 / 10 = 8 and 89 / 10 = 8.', 'الـ label قيمة واحدة مش مدى. الفكرة: <b>قسمة صحيحة على 10</b>، فالـ 85 والـ 89 الاتنين يدّوا 8.')}</${P}>
          <${TB} mono=${true} cols="1.1fr .7fr 1.1fr" rows=${[['Degree', 'temp', 'Grade'], ['100', '10', 'A'], ['90 to 99', '9', 'A'], ['80 to 89', '8', 'B'], ['70 to 79', '7', 'C'], ['0 to 69', '0 to 6', 'You Fail'], ['110 or more', '11 or more', 'wrong degree']]} />
          <${Hand}>${t('ten numbers become one label', 'كل عشر أرقام بقوا label واحدة')}</${Hand}>`, 10),

        page(html`
          <${H3}>${t('The program (int degree, temp)', 'البرنامج (المتغيرين int)')}</${H3}>
          <${Code} lines=${PR.ten} />`, 10),

        page(html`<${Fig} name="cp-sw-ten" head=${t('Now try 105 and -5', 'دلوقتي جرّب الدرجات الغلط')} />`, 10),

        page(html`
          <${Box} kind="watch" title=${t('A mistake in this program ‡', 'غلطة في البرنامج ده ‡')}>${S('The range is not checked. 101 to 109 give 10: grade A! -9 to -1 give 0: You Fail. Put the switch inside <code>if (degree &gt;= 0 &amp;&amp; degree &lt;= 100)</code>.', 'المدى مش متأكدين منه. من 101 لـ 109 بيدّوا 10 فياخدوا A، والسالب لحد <bdi dir="ltr">-9</bdi> بيدّي صفر فيبقى راسب. حط الـ switch جوّه:<span class="ltr">if (degree &gt;= 0<br />&nbsp;&nbsp;&amp;&amp; degree &lt;= 100)</span>')}</${Box}>
          <${P} small=${true}>${X('<code>case 10: case 9:</code> with no break between them is <b>on purpose</b>: two values, one action.', 'الـ <code>case 10: case 9:</code> من غير break بينهم <b>مقصودة</b>: قيمتين ونفس الـ action.')}</${P}>
          <${Box} kind="exam" title=${PQ}>${pq('p-79', /^The switch grade program computes/)}</${Box}>`, 10),

        page(html`
          <${H2}>${t('Days in a month', 'عدد أيام الشهر')}</${H2}>
          <${Code} lines=${PR.month} />`, 11),

        page(html`<${Fig} name="cp-sw-month" head=${t('Run it: month and year', 'شغّله: شهر وسنة')} />`, 11),

        page(html`
          <${P} small=${true}>${X('We shortened the messages. The slide prints "The number of days in this month is 31 days", and by default "The month number should be in the range from 1 to 12".', 'إحنا اختصرنا الرسايل. السلايد بيطبع:<span class="ltr">The number of days in this month is 31 days</span>والـ default:<span class="ltr">The month number should be in the range from 1 to 12</span>')}</${P}>
          <${Box} kind="watch" title=${t('Slide error ‡', 'غلطة في السلايد ‡')}>${S('The slide tests only <code>year % 400 == 0</code>, so February 2024 gets 28 days. A leap year is divisible by 4 and not by 100, <b>or</b> divisible by 400.', 'السلايد بيختبر <code>year % 400 == 0</code> بس، ففبراير 2024 يطلع 28 يوم. الكبيسة: تقبل على 4 ومتقبلش على 100، <b>أو</b> تقبل على 400.')}</${Box}>
          <${Runs} h=${['month, year', 'Prints']} w=${110} rows=${[['1', '31 days'], ['4', '30 days'], ['2, 2024', '29 days'], ['2, 2023', '28 days'], ['2, 1900', '28 days'], ['2, 2000', '29 days'], ['13', 'From 1 to 12']]} />
          <${Hand}>${t('the year is asked only in case 2', 'السنة بتتسأل في case 2 بس')}</${Hand}>`, 11),

        page(html`
          <${H2}>${t('Lab exercises: 1 and 2', 'تمارين المعمل: 1 و 2')}</${H2}>
          <${P} small=${true}>${X('<b>T-shirt:</b> any number except 10, which is reserved.', 'تمرين <b>الـ T-shirt</b>: أي رقم مسموح إلا 10، لأنه محجوز.')}</${P}>
          <${Code} lines=${PR.shirt} />
          <${P} small=${true}>${X('<b>Even or odd</b> (also Lab 2 assignment, and Final 2020/21, 5 marks): the remainder of dividing by 2.', 'تمرين <b>زوجي ولا فردي</b> (وهو واجب Lab 2، وجه في final <bdi dir="ltr">2020/21</bdi> بـ 5 درجات): باقي القسمة على 2.')}</${P}>
          <${Code} lines=${PR.even} />
          <${P} small=${true}>${X('8 is even, 3 is odd, and 0 is even too.', 'الـ 8 زوجي، والـ 3 فردي، والصفر زوجي برضه.')}</${P}>`, 12),

        page(html`
          <${H2}>${t('Even or odd, the full answer', 'زوجي ولا فردي: الإجابة كاملة')}</${H2}>
          <${Chart} h=${232} label="Flowchart: even or odd" n=${[['term', 164, 15, 80, 26, ['Start']], ['io', 164, 58, 200, 28, ['Print "Enter a Number"']], ['io', 164, 102, 130, 28, ['Read number']], ['dec', 164, 158, 166, 50, ['number % 2 = 0?']], ['io', 54, 215, 104, 28, ['Print "Even"']], ['io', 274, 215, 104, 28, ['Print "ODD"']], ['term', 164, 215, 66, 26, ['End']]]} e=${[[[[164, 28], [164, 43]]], [[[164, 72], [164, 87]]], [[[164, 116], [164, 132]]], [[[81, 158], [50, 158], [50, 200]], 'Yes', 52, 150], [[[247, 158], [278, 158], [278, 200]], 'No', 254, 150], [[[101, 215], [130, 215]]], [[[227, 215], [198, 215]]]]} />
          <${Code} lines=${['Step1: START', 'Step2: PRINT "Enter a Number"', 'Step3: READ number', 'Step4: IF number % 2 = 0', '       THEN PRINT "Even"', '       ELSE PRINT "ODD"', '       END IF', 'Step5: END']} />
          <${Hand}>${t('one = in pseudocode, but == in C++', 'علامة = واحدة هنا، بس == في الكود')}</${Hand}>`, 12),

        page(html`
          <${H2}>${t('Lab exercise 3: product rating', 'تمرين 3: تقييم المنتج')}</${H2}>
          <${P} small=${true}>${X('1 bad, 2 good, 3 very good, 4 excellent. One variable, exact values: a switch.', 'من 1 لـ 4: كل رقم ليه كلمة. متغير واحد وقيم محددة، يبقى switch.')}</${P}>
          <${Code} lines=${PR.rate} />
          <${Runs} rows=${[['1', 'Bad'], ['4', 'Excellent'], ['9', 'wrong number']]} />`, 12),

        page(html`
          <${H2}>${t('Lab exercise 4: scholarship', 'تمرين 4: المنحة')}</${H2}>
          <${P} small=${true}>${X('Accepted if the person is between the ages of 18 and 30.', 'مقبول لو السن بين 18 و 30.')}</${P}>
          <${Code} lines=${PR.age} />
          <${H3}>${t('Or with nested if', 'أو بـ nested if')}</${H3}>
          <${Code} lines=${PR.age2} />
          <${P} small=${true}>${X('18 and 30: Accepted. 17 and 31: Not Accepted. The printed answer <code>age&gt;18 &amp;&amp; age&lt;30</code> refuses exactly 18 and 30 ‡.', 'مع 18 و 30 مقبول، ومع 17 و 31 مرفوض. الحل المطبوع من غير علامة يساوي، فبيرفض 18 و 30 نفسهم ‡.')}</${P}>`, 12),


        page(html`
          <${H2}>${t('Lab exercise 5: grade letter', 'تمرين 5: حرف التقدير')}</${H2}>
          <${Code} lines=${PR.letter} />
          <${P} small=${true}>${X('<code>||</code> accepts capital or small. a: from 85 to 100. x: Wrong letter. The printed answer swaps D and F; the exercise says F 50 to 59, D 0 to 49 ‡.', 'الـ <code>||</code> بتقبل الحرف كبير أو صغير. الحل المطبوع بدّل D و F، والتمرين نفسه بيقول F من 50 لـ 59، و D من 0 لـ 49 ‡.')}</${P}>`, 12),

        page(html`
          <${H2}>${t('Lab 3 assignment: five marks', 'واجب Lab 3: خمس درجات')}</${H2}>
          <${Code} lines=${PR.marks} />
          <${P} small=${true}>${X('95 88 76 90 81: sum 430, 430 / 5 = <b>86, Grade B</b>. F is ours; the sheet stops at 60 ‡.', 'الدرجات دي مجموعها 430 ومتوسطها <b>86، يعني B</b>:<span class="ltr">95 88 76 90 81</span>والـ F من عندنا، الشيت وقف عند 60 ‡.')}</${P}>`, 12),

        page(html`
          <${H2}>${t('From the exam: rich or poor?', 'من الامتحان: غني ولا فقير؟')}</${H2}>
          <${Box} kind="exam" title="Midterm 2022/23 B">${S('Flowchart then C++: input the salary of 3 months. Average &gt;10000: Rich; 2000-10000: Moderate; &lt;2000: Poor.', 'ارسم واكتب برنامج: مرتب 3 شهور، والمتوسط بيحدد:<span class="ltr">&gt;10000: Rich, &lt;2000: Poor<br />2000-10000: Moderate</span>')}</${Box}>
          <${Code} lines=${PR.salary} />
          <${Runs} w=${172} rows=${[['2000 2000 2000', 'Moderate'], ['1 2 3', 'Poor'], ['10000 10000 10001', 'Rich']]} />`, 12),

        page(html`
          <${H2}>${t('And its flowchart', 'والـ flowchart بتاعه')}</${H2}>
          <${Chart} h=${330} label="Flowchart: financial status" n=${[['term', 104, 15, 80, 26, ['Start']], ['io', 104, 60, 190, 28, ['Input sal1, sal2, sal3']], ['proc', 104, 114, 180, 44, ['avg =', '(sal1+sal2+sal3)/3']], ['dec', 104, 180, 168, 48, ['avg > 10000 ?']], ['io', 254, 180, 92, 28, ['Rich']], ['dec', 104, 248, 168, 48, ['avg >= 2000 ?']], ['io', 254, 248, 92, 28, ['Moderate']], ['io', 104, 310, 100, 28, ['Poor']], ['term', 238, 310, 72, 26, ['End']]]} e=${[[[[104, 28], [104, 45]]], [[[104, 74], [104, 91]]], [[[104, 136], [104, 155]]], [[[188, 180], [212, 180]], 'Yes', 184, 170], [[[104, 204], [104, 223]], 'No', 111, 219], [[[188, 248], [212, 248]], 'Yes', 184, 238], [[[104, 272], [104, 295]], 'No', 111, 289], [[[296, 180], [314, 180], [314, 310], [275, 310]]], [[[296, 248], [314, 248], [314, 310], [275, 310]]], [[[150, 310], [201, 310]]]]} />
          <${P} small=${true}>${X('10000 10000 10001 has the average 10000.33: Rich. With <code>int</code> (the printed solution) it is cut to 10000: Moderate.', 'التلات مرتبات الأخيرة متوسطها 10000.33، يعني Rich. لو المتغيرات <code>int</code> زي الحل المطبوع، الكسر بيترمي ويطلع Moderate.')}</${P}>
          <${Hand}>${t('2000 itself is Moderate, 10000 too', 'الـ 2000 نفسها Moderate، والـ 10000 كمان')}</${Hand}>`, 12),

        page(html`
          <${H2}>${t('Compile error, or quietly wrong?', 'غلطة بتظهر، ولا غلطة ساكتة؟')}</${H2}>
          <${P} small=${true}>${X('C: the compiler stops you. W: it runs, but wrong (harder to see).', 'اختار C لو الـ compiler هيوقفك، و W لو هيشتغل والنتيجة غلط (ودي أصعب).')}</${P}>
          <${Box} kind="pencil"><${Sort} id="err" bins=${[['C', t('Compile error', 'خطأ compile')], ['W', t('Runs, wrong result', 'بيشتغل ونتيجته غلط')]]} items=${[['if (x => 60)', 0], ['if (x = 100)', 1], ['if (x > 5);', 1], ['else (x < 0)', 0], ['if (0 <= d <= 100)', 1], ['case 1;', 0], ['a case without break;', 1], ['switch (f) with float f', 0]].map(([x, b]) => ['<bdi dir="ltr"><code>' + x.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') + '</code></bdi>', b])} /></${Box}>`, 13),

        page(html`
          <${H2}>${t('Every mistake and its cure', 'كل غلطة وعلاجها')}</${H2}>
          <${TB} mono=${true} cols="1.05fr 1fr" rows=${[['Wrong', 'Right'], ['x =&gt; 60', 'x &gt;= 60'], ['x &gt; = 60', 'x &gt;= 60'], ['if (x = 100)', 'if (x == 100)'], ['if (x &gt; 5);', 'if (x &gt; 5)'], ['else (x &lt; 0)', 'else if (x &lt; 0)'], ['0 &lt;= d &lt;= 100', 'd &gt;= 0 &amp;&amp; d &lt;= 100'], ['If, Else, Switch', 'if, else, switch'], ['case 1;', 'case 1:'], ['case d &gt; 90:', 'else if, or d / 10'], ['switch (float)', 'int or char']]} />
          <${UL} items=${A ? ['الـ <code>x = 100</code> بتخزّن 100، فالشرط <b>دايمًا true</b>.', 'الـ <code>0 &lt;= d &lt;= 100</code> برضه <b>دايمًا true</b> ‡.', 'أمرين بعد الـ if من غير أقواس وبعدهم else: خطأ compile، لأن الـ else ملهاش if قبلها.'] : ['<code>x = 100</code> stores 100, so the condition is <b>always true</b>.', '<code>0 &lt;= d &lt;= 100</code> is <b>always true</b> too ‡.', 'Two statements after if without { }, then else: compile error, the else has no if before it.']} />`, 13),

        page(html`
          <${H2}>${t('Find five errors', 'طلّع خمس غلطات')}</${H2}>
          <${Code} lines=${PR.five} />
          <${Reveal} id="r-five"><${OL} items=${A ? ['السطر <code>int mark</code> ناقصه semicolon.', 'الـ <code>cin</code> بتاخد <code>&gt;&gt;</code> مش <code>&lt;&lt;</code>.', 'العلامة الصح <code>&gt;=</code>.', 'أمرين بعد الـ if: محتاجين <code>{ }</code>.', 'كلمة <code>else</code> بحروف صغيرة.'] : ['<code>int mark</code> misses its semicolon.', '<code>cin &lt;&lt; mark</code> must be <code>cin &gt;&gt; mark</code>.', '<code>=&gt;</code> must be <code>&gt;=</code>.', 'The if has two statements: they need <code>{ }</code>.', '<code>Else</code> must be <code>else</code>.']} />
            <${Gap} />${S('Corrected: 70 prints <code>Pass well done</code>, 40 prints <code>Fail</code>.', 'بعد التصليح: 70 يطبع <code>Pass well done</code>، و 40 يطبع <code>Fail</code>.')}</${Reveal}>
          <${P} small=${true}>${X('The slides also write <code>void main()</code> and <code># include &lt;iostream.h&gt;</code>: old compilers. Write <code>int main()</code> and <code>#include &lt;iostream&gt;</code> ‡.', 'السلايدز كمان كاتبة <code>void main()</code> و <code>&lt;iostream.h&gt;</code>، ودي بتاعة compilers قديمة. اكتب <code>int main()</code> و <code>&lt;iostream&gt;</code> ‡.')}</${P}>`, 13),

        page(html`<${Box} kind="exam" title=${PQ}>${pq('p-assign', /^What does this code print\?int x = 5;/)}</${Box}>`, 13),

        page(html`
          <${H2}>${t('Be the computer (ours)', 'إنت الكمبيوتر (من عندنا)')}</${H2}>
          <${OutGame} />`, 13),

        page(html`
          <${Bullets} items=${A ? ['الـ if لوحدها: تنفّذ أو تفوّت. والـ else <b>اختيارية</b>.', 'الـ if…else: دايمًا واحد بالظبط من الاتنين.', 'أكتر من أمر يبقى <code>{ }</code>.', 'الـ conditional operator بديل مختصر للـ if…else.', 'في الـ else if أول شرط true بيكسب: ابدأ بأكبر حد.', 'الـ else تبع أقرب if ملهاش else ‡.', 'الـ switch: قيمة <code>int</code> أو <code>char</code>، والـ label ثابت مش مدى.', 'الـ break بتخرج، ومن غيرها بيكمّل على اللي تحت. والـ default لو مفيش تطابق.', 'القسمة على 10 بتحوّل المدى لرقم، بس اتأكد من المدى الأول ‡.', 'المقارنة بـ <code>==</code>، ومفيش semicolon بعد شرط الـ if.'] : ['if alone: do it or skip it. else is <b>optional</b>.', 'if…else: always exactly one of the two.', 'More than one statement needs <code>{ }</code>.', 'The conditional operator is a short if…else.', 'else if: the first true condition wins. Highest limit first.', 'An else belongs to the nearest if without an else ‡.', 'switch: an <code>int</code> or <code>char</code> value; a label is a constant, not a range.', 'break leaves the switch; without it the next cases run too. default: no match.', 'degree / 10 turns a range into a number; check the range first ‡.', 'Compare with <code>==</code>, and no semicolon after the condition.']} />`, 0),

        page(html`
          <div className="hf-end">
            <${H1}>${t('Your programs can choose', 'برامجك بقت بتختار')}</${H1}>
            <${P}>${t('Next chapter: they learn to repeat.', 'الفصل الجاي: هتتعلم تكرر.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [4], t: Date.now() } }}>${t('Take the Lecture 4 quiz', 'حل كويز المحاضرة 4')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 4, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 4, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`, 0)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
