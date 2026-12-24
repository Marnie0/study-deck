// Head First chapter for Computer Programming Lecture 6 (built on hf.js), English + Egyptian Arabic, same pages in both.
// One-dimensional arrays: index, value and order, "fourth element" against "array element 4", declaring, initializing, loops over an array, setw tables, trace exercises,
// addresses, sizeof, expressions in the list, sum, maximum and its index, parallel arrays, validation, find the error, char arrays. Every program was compiled and run with g++.
(function () {
  const H = window.HF; H.chapters.cp = H.chapters.cp || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';
  const TT = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  if (!document.getElementById('hf-css-cp6')) {
    const s = document.createElement('style'); s.id = 'hf-css-cp6';
    s.textContent = `
.hfb .hf-cp6-tb, .hfb .hf-cp6-out, .hfb .hf-cp6-ln, .hfb .hf-code{ font-variant-ligatures:none; }
.hfb .hf-cp6-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-cp6-tb > span{ padding:4px 6px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; overflow-wrap:anywhere; }
.hfb .hf-cp6-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-cp6-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-cp6-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-cp6-tb.mono > span:not(.h):not(.k){ font-family:var(--mono); font-size:13px; text-align:center; } .hfb .hf-cp6-tb.mono > span{ text-align:center; padding:4px 3px; }
.hfb .hf-cp6-tb.ml > span:not(.h){ font-family:var(--mono); font-size:13px; text-align:left; } .hfb .hf-cp6-tb.ml > span{ text-align:left; }
.hfb .hf-cp6-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; }
.hfb .hf-cp6-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-cp6-ol li > i{ position:absolute; left:0; top:0; width:20px; height:20px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/20px var(--body); text-align:center; }
.hf-ar .hf-cp6-ol li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-cp6-ol li > i{ left:auto; right:0; top:1px; }
.hfb .hf-cp6-ol code, .hfb .hf-cp6-fb code, .hfb .hf-cp6-tb code{ font-family:var(--mono); font-size:.88em; background:var(--hf-grey); padding:0 3px; border-radius:3px; }
.hfb .hf-cp6-out{ border:1.6px solid var(--hf-line); border-radius:7px; background:var(--paper); padding:5px 10px 6px; font:600 13.5px/1.42 var(--mono); color:var(--ink); direction:ltr; text-align:left; white-space:pre-wrap; } .hfb .hf-cp6-out small{ display:block; font:800 12px/1.3 var(--body); color:var(--graphite); }
.hfb .hf-cp6-sm .hf-code{ font-size:13px; line-height:1.38; }
.hfb .hf-cp6-ar{ display:grid; gap:2px; direction:ltr; } .hfb .hf-cp6-ar > div{ text-align:center; } .hfb .hf-cp6-ar b{ display:block; border:1.6px solid var(--hf-line); font:700 13.5px/28px var(--mono); height:31px; background:var(--paper); color:var(--ink); } .hfb .hf-cp6-ar i{ font:600 12px/1.4 var(--mono); color:var(--hf-k); }
.hfb .hf-cp6-game{ border:2px solid var(--hf-line); border-radius:8px; padding:9px; display:grid; gap:8px; background:var(--paper); }
.hfb .hf-cp6-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:56px; } .hf-ar .hf-cp6-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-cp6-ln{ display:grid; direction:ltr; background:var(--hf-grey); border-radius:6px; overflow:hidden; } .hfb .hf-cp6-ln button{ font:500 13px/1.3 var(--mono); font-variant-ligatures:none; text-align:left; white-space:pre; padding:4px 8px; min-height:28px; border:0; border-left:4px solid transparent; background:none; color:var(--ink); cursor:pointer; } .hfb .hf-cp6-ln button.no{ border-left-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 13%, var(--paper)); } .hfb .hf-cp6-ln button.ok{ border-left-color:var(--ok); }
`;
    document.head.appendChild(s);
  }

  // every program of the chapter: c = the lines on the page, out = its real output (g++), in = what the user types, pre / post = hidden lines needed to run a fragment
  const PR = {
    sum3: { pre: ['int c[12] = {-45, 6, 0, 72, 1543, -89, 0, 62, -3, 1, 6453, 78}, x;'], c: ['cout << c[0] + c[1] + c[2]', '     << endl;', 'x = c[6] / 2;'], post: ['cout << x;'], out: ['-39', '0'] },
    oneby: { c: ['double balance[5];', 'balance[0] = 1000.0;', 'balance[1] = 2.0;', 'balance[2] = 3.4;', 'balance[3] = 7.0;', 'balance[4] = 50.0;'], post: ['for (double b : balance) cout << b << " ";'], out: ['1000 2 3.4 7 50 '] },
    onest: { c: ['double balance[5] = {1000.0,', '       2.0, 3.4, 7.0, 50.0};'], post: ['for (double b : balance) cout << b << " ";'], out: ['1000 2 3.4 7 50 '] },
    read5: { c: ['#include <iostream>', 'using namespace std;', 'int main() {', '  int numbers[5];', '  cout << "Enter 5 numbers: "', '       << endl;', '  for (int i = 0; i < 5; ++i)', '    cin >> numbers[i];', '  cout << "The numbers are: ";', '  for (int n = 0; n < 5; ++n)', '    cout << numbers[n] << " ";', '  return 0;', '}'], in: '11 12 13 14 15', out: ['Enter 5 numbers: ', 'The numbers are: 11 12 13 14 15 '] },
    prog1: { c: ['#include <iomanip>', '// iostream, std, main as usual', 'int n[10] = {32, 27, 64, 18,', '       95, 14, 90, 70, 60, 37};', 'cout << "Element" << setw(13)', '     << "Value" << endl;', 'for (int i = 0; i < 10; ++i)', '  cout << setw(7) << i', '       << setw(13) << n[i]', '       << endl;'], out: ['Element        Value', '      0           32', '      1           27', '      2           64', '      3           18', '      4           95', '      5           14', '      6           90', '      7           70', '      8           60', '      9           37'] },
    prog2: { c: ['int n[10];', 'for (int i = 0; i < 10; i++) {', '  n[i] = i + 100;', '}'], post: ['for (int x : n) cout << x << " ";'], out: ['100 101 102 103 104 105 106 107 108 109 '] },
    prog3: { c: ['const int arraySize = 10;', 'int s[arraySize];', 'for (int i = 0;', '     i < arraySize; ++i)', '  s[i] = 2 + 2 * i;'], post: ['for (int x : s) cout << x << " ";'], out: ['2 4 6 8 10 12 14 16 18 20 '] },
    ex3: { c: ['int list[10] = {2, 1, 2, 4, 1,', '                2, 0, 2, 1, 2};', 'int line[10];', 'for (int h = 0; h < 10; h++)', '  line[h] = list[9 - h];', 'for (int k = 0; k < 10; k++)', '  cout << list[k];', 'cout << endl;', 'for (int k = 0; k < 10; k++)', '  cout << line[k];'], out: ['2124120212', '2120214212'] },
    ex3s: { hide: 1, pre: ['int list[10] = {2, 1, 2, 4, 1, 2, 0, 2, 1, 2}, line[10]; for (int h = 0; h < 10; h++) line[h] = list[9 - h];'], c: ['for (int k = 0; k < 10; k++)', '  cout << list[k] << endl', '       << line[k];'], out: ['2', '21', '12', '24', '01', '22', '10', '42', '21', '12', '2'] },
    addr: { free: 1, pre: ['int a[6] = {1, 44, 63, -66, 8, 79};'], c: ['for (int j = 0; j < 6; j++)', '  cout << "a[" << j << "] ="', '       << setw(4) << a[j]', '       << "  address "', '       << &a[j] << endl;', 'cout << a << endl;'] },
    size: { c: ['const int arraySize1 = 10;', 'int c[arraySize1] = {12, 24,', '  94, 300, 83, 18, 85, -1,', '  50, 87};', 'for (int i = 0; i < (sizeof c)', '     / (sizeof c[0]); ++i)', '  cout << "c[" << setw(3) << i', '       << setw(3) << "]" << "="', '       << c[i] << endl;', 'cout << sizeof c << " "', '     << sizeof c[0] << " "', '     << sizeof c / sizeof c[0];'], out: ['c[  0  ]=12', 'c[  1  ]=24', 'c[  2  ]=94', 'c[  3  ]=300', 'c[  4  ]=83', 'c[  5  ]=18', 'c[  6  ]=85', 'c[  7  ]=-1', 'c[  8  ]=50', 'c[  9  ]=87', '40 4 10'] },
    expr: { c: ['float n = 6.5;', 'const int arraySize1 = 10;', 'float c[arraySize1] =', '  {2*3, 1+4, 5%4, 3*n,', '   n++, n--, n+=2};'], post: ['for (float x : c) cout << x << " ";'], out: ['6 5 1 19.5 6.5 7.5 8.5 0 0 0 '] },
    sum: { c: ['double numbers[6];', 'for (int i = 0; i < 6; i++)', '  cin >> numbers[i];', 'double sum = 0, count = 0;', 'cout << "The numbers are: ";', 'for (int i = 0; i < 6; i++) {', '  cout << numbers[i] << " ";', '  sum += numbers[i];', '  ++count;', '}', 'cout << "\\nTheir Sum = "', '     << sum;', 'double average = sum / count;', 'cout << "\\nTheir Average = "', '     << average;'], in: '7 5 6 12 35 27', out: ['The numbers are: 7 5 6 12 35 27 ', 'Their Sum = 92', 'Their Average = 15.3333'] },
    max: { c: ['int mylist[5] = {5,7,9,12,20};', 'int max = mylist[0];', 'int indexOfMax = 0;', 'for (int i = 1; i < 5; i++) {', '  if (mylist[i] > max) {', '    max = mylist[i];', '    indexOfMax = i;', '  }', '}', 'cout << " Maximum: " << max;', 'cout << "\\n Index: "', '     << indexOfMax;'], out: [' Maximum: 20', ' Index: 4'] },
    par: { c: ['string names[4] = {"Mona",', '       "Omar", "Sara", "Ziad"};', 'float marks[4] =', '        {31, 46, 28, 46};', 'float highest = marks[0];', 'for (int i = 1; i < 4; i++)', '  if (marks[i] > highest)', '    highest = marks[i];', 'for (int i = 0; i < 4; i++)', '  if (marks[i] == highest)', '    cout << names[i] << endl;'], out: ['Omar', 'Ziad'] },
    rev: { c: ['int a[5];', 'cout << "Enter 5 numbers: ";', 'for (int i = 0; i < 5; i++)', '  cin >> a[i];', 'cout << "In reverse order: ";', 'for (int i = 4; i >= 0; i--)', '  cout << a[i] << " ";'], in: '3 8 1 9 4', out: ['Enter 5 numbers: In reverse order: 4 9 1 8 3 '] },
    valid: { pre: ['float marks[1]; int i = 0;'], c: ['cin >> marks[i];', 'while (marks[i] < 0 ||', '       marks[i] > 50) {', '  cout << "Invalid, again: ";', '  cin >> marks[i];', '}'], in: '60 -3 45', post: ['cout << marks[0];'], out: ['Invalid, again: Invalid, again: 45'] },
    even: { c: ['const int SIZE = 100;', 'int numbers[SIZE];', 'int even = 0, odd = 0;', 'for (int i = 0; i < SIZE; i++)', '  cin >> numbers[i];', 'for (int i = 0; i < SIZE; i++)', '  if (numbers[i] % 2 == 0)', '    even++;', '  else', '    odd++;', 'cout << "Even elements = "', '     << even << endl;', 'cout << "Odd elements = "', '     << odd << endl;'], in: Array.from({ length: 100 }, (x, i) => i + 1).join(' '), out: ['Even elements = 50', 'Odd elements = 50'] },
    find1: { pre: ['string names[5] = {"Ahmed", "Ali", "Doaa", "Mohamed", "Osama"}; float grades[5] = {15, 17, 10, 12, 16};'], c: ['string name;', 'bool found = false;', 'cin >> name;', 'for (int i = 0; i < 5; i++)', '  if (names[i] == name) {', '    cout << "Grade = "', '         << grades[i] << endl;', '    found = true;', '  }', 'if (found == false)', '  cout << "Name not found";'], in: 'Ali', out: ['Grade = 17'] },
    find2: { pre: ['string names[5] = {"Ahmed", "Ali", "Doaa", "Mohamed", "Osama"}; float grades[5] = {15, 17, 10, 12, 16};'], c: ['int maxIndex = 0;', 'for (int i = 1; i < 5; i++)', '  if (grades[i] >', '      grades[maxIndex])', '    maxIndex = i;', 'cout << names[maxIndex];'], out: ['Ali'] },
    marks: { c: ['const int SIZE = 10;', 'string names[SIZE];', 'float marks[SIZE], sum = 0;', 'for (int i = 0; i < SIZE; i++)', '{', '  cin >> names[i] >> marks[i];', '  while (marks[i] < 0 ||', '         marks[i] > 50)', '    cin >> marks[i];', '  sum += marks[i];', '}', 'cout << "Average = "', '     << sum / SIZE << endl;', 'float highest = marks[0];', 'for (int i = 1; i < SIZE; i++)', '  if (marks[i] > highest)', '    highest = marks[i];', 'for (int i = 0; i < SIZE; i++)', '  if (marks[i] == highest)', '    cout << names[i] << endl;'], in: 'A 30 B 45 C 20 D 45 E 10 F 25 G 40 H 35 I 50 J 50', out: ['Average = 35', 'I', 'J'] },
    temp: { c: ['const int DAYS = 365;', 'float temp[DAYS];', 'for (int i = 0; i < DAYS; i++)', '{', '  cin >> temp[i];', '  while (temp[i] < -25 ||', '         temp[i] > 100)', '    cin >> temp[i];', '}', 'float max = temp[0];', 'for (int i = 1; i < DAYS; i++)', '  if (temp[i] > max)', '    max = temp[i];', 'cout << max << endl;', 'for (int i = 0; i < DAYS; i++)', '  if (temp[i] > 30)', '    cout << i + 1 << endl;'], in: Array.from({ length: 365 }, (x, i) => i === 4 ? 31 : i === 200 ? 42 : i === 9 ? 120 + ' ' + 30 : 20).join(' '), out: ['42', '5', '201'] },
    temp20: { pre: ['float temp[365]; for (int i = 0; i < 365; i++) temp[i] = i - 30;'], c: ['float max = temp[0];', 'for (int i = 1; i < 20; i++)', '  if (temp[i] > max)', '    max = temp[i];'], post: ['cout << max;'], out: ['-11'] },
    fix25: { c: ['#include <iostream>', 'using namespace std;', 'int main ( ) {', 'int number[50];', 'int total = 0;', 'float average;', 'for(int i=0;i<50;i++)', '{cout<< " Enter a number";', ' cin>> number[i];', ' total = total + number[i];}', 'average = total/50.0;', 'cout<< "The average is: "', '    << average;', 'return 0;}'], in: Array.from({ length: 50 }, (x, i) => i + 1).join(' '), out: [' Enter a number'.repeat(50) + 'The average is: 25.5'] },
    fix21: { c: ['#include <iostream>', 'using namespace std;', 'int main() {', ' double numbers[6] =', '   {7, 5, 6, 12, 35, 27};', ' double sum = 0;', ' double average;', ' for (int i=0; i<6; i++) {', '  sum += numbers[i];', ' }', ' cout << "Their Sum = "', '      << sum << endl;', ' average = sum / 6;', ' cout << "Their Average = "', '      << average << endl;', ' return 0;}'], out: ['Their Sum = 92', 'Their Average = 15.3333'] },
    fixp: { hide: 1, c: ['int marks[4] = {10, 15, 20, 12};', 'double sum = 0;', 'for (int i = 0; i < 4; i++)', '  sum = sum + marks[i];', 'cout << "Average = " << sum / 4;'], out: ['Average = 14.25'] },
    out7: { hide: 1, c: ['int array[] = {0, 2, 4, 6, 7, 5, 3}, result = 0;', 'for (int n = 0; n < 7; n++) result += array[n];', 'cout << result;'], out: ['27'] },
    frac: { c: ['const int arraySize = 10;', 'double fractions[arraySize]', '  = {0};', 'fractions[9] = 1.667;', 'fractions[6] = 3.333;', 'cout << fixed', '     << setprecision(2);', 'cout << fractions[6] << " "', '     << fractions[9] << endl;', 'for (int i = 0; i < arraySize;', '     i++)', '  cout << "fractions[" << i', '       << "] = "', '       << fractions[i] << endl;'], out: ['3.33 1.67', ...Array.from({ length: 10 }, (x, i) => `fractions[${i}] = ${i === 6 ? '3.33' : i === 9 ? '1.67' : '0.00'}`)] },
    grades: { c: ['float grades[4];', 'for (int i = 0; i < 4; i++) {', '  cout << "Enter grade "', '       << i + 1 << ": ";', '  cin >> grades[i];', '}', 'cout << "The grades are: ";', 'for (int i = 0; i < 4; i++)', '  cout << grades[i] << " ";'], in: '80 75.5 90 66', out: ['Enter grade 1: Enter grade 2: Enter grade 3: Enter grade 4: The grades are: 80 75.5 90 66 '] },
    shop: { c: ['const int MAX = 100;', 'double price[MAX], total = 0;', 'int n;', 'cin >> n;', 'while (n < 1 || n > MAX)', '  cin >> n;', 'for (int i = 0; i < n; i++) {', '  cin >> price[i];', '  total += price[i];', '}', 'int m = 0;', 'for (int i = 1; i < n; i++)', '  if (price[i] > price[m])', '    m = i;', 'cout << "Item " << m + 1', '     << ", price " << price[m]', '     << "\\nTotal = " << total;'], in: '4 25.5 120 60 14.5', out: ['Item 2, price 120', 'Total = 220'] },
    chars: { c: ['char plant[] = "Tree";', 'cout << plant << " "', '     << sizeof(plant);'], out: ['Tree 5'] }
  };

  // tap the wrong lines (the practice program of the notes: average of 4 marks)
  const BL = [
    ['int main() {'],
    ['  int marks[3] = {10,15,20,12};', 'Size 3 with four initializers: <b>syntax</b> error. Write <code>marks[4]</code>.', 'الحجم 3 والقيم أربعة: ده <b>syntax</b> error. اكتب الحجم 4.'],
    ['  double sum = 1;', 'The sum must start from 0: <b>logic</b> error.', 'المجموع لازم يبدأ من 0: ده <b>logic</b> error.'],
    ['  for (int i = 0; i <= 4; i++)', '<code>i &lt;= 4</code> reads marks[4], <b>outside</b> the array: <b>logic</b> error. Write <code>i &lt; 4</code>.', 'الشرط بيوصل للمكان 4 وده <b>بره</b> الـ array: ده <b>logic</b> error. شيل علامة يساوي.'],
    ['    sum + marks[i] = sum;', 'The variable must be on the left of =: <b>syntax</b> error. Write <code>sum = sum + marks[i];</code>', 'المتغير لازم يبقى على شمال علامة يساوي: ده <b>syntax</b> error. الصح:<span class="ltr"><code>sum = sum + marks[i];</code></span>'],
    ['  cout << "Average = "'],
    ['       >> sum / 4;', 'cout uses <code>&lt;&lt;</code>: <b>syntax</b> error.', 'مع cout بنستخدم <code>&lt;&lt;</code>: ده <b>syntax</b> error.'],
    ['  return 0;'], ['}']];
  const NB = BL.filter(x => x[1]).length;
  function BugHunt() {
    const ar = useAr(), [f, setF] = H.K.useSlot('hunt', []), [k, setK] = H.K.useSlot('hunt:k', null), got = f.filter(j => BL[j][1]).length, tap = j => { setK(j); if (!f.includes(j)) setF(f.concat(j)); };
    return html`<div className="hf-cp6-game hf-in"><div className="hf-cp6-ln">${BL.map((x, j) => html`<button key=${j} className=${!f.includes(j) ? '' : x[1] ? 'no' : 'ok'} onClick=${() => tap(j)}>${x[0]}</button>`)}</div>
      <p className="hf-cp6-fb" style=${{ minHeight: '76px' }}>${k == null ? (ar ? 'فيه 5 سطور غلط. اضغط على كل سطر شاكك فيه.' : 'Five lines are wrong. Tap every line you suspect.') : BL[k][1] ? TT(ar ? BL[k][2] : BL[k][1]) : (ar ? 'السطر ده سليم.' : 'This line is fine.')}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => { setF(BL.map((x, j) => j).filter(j => BL[j][1])); setK(null); }}>${ar ? 'ورّيني السطور' : 'Show the lines'}</button><button className="hf-btn" onClick=${() => { setF([]); setK(null); }}>${ar ? 'امسح' : 'Clear'}</button><span className="hf-score"><bdi dir="ltr">${got} / ${NB}</bdi></span></div></div>`;
  }

  H.chapters.cp[6] = {
    title: 'One-Dimensional Arrays', kicker: 'Chapter 6', run: 'one-dimensional arrays',
    ar: { title: 'الـ arrays اللي ليها بُعد واحد', kicker: 'الفصل 6', run: 'الـ one-dimensional arrays' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Code, Box, Dumb, Bullets, Talk, Fireside, Chat, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en), l = x => `<bdi dir="ltr">${x}</bdi>`;
      const lec = kit.course.lectures.find(q => q.n === 6), arQ = ((window.AR && window.AR.cp && window.AR.cp.lectures && window.AR.cp.lectures[6]) || {}).quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without)
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false);
      // part menu: names of the notes sections
      const SEC = A ? ["يعني إيه array؟", "الـ index أو الـ subscript: إزاي تشاور على عنصر واحد", "الـ subscript كـ expression، والفرق بين \"fourth element\" و \"array element 4\"", "تعريف الـ array", "إزاي تدي الـ array قيم من الأول", "الوصول للعناصر، والقراية والطباعة بـ loop", "برامج المحاضرة: طباعة الـ array في جدول", "تمارين تتبع على الـ index", "العناوين واسم الـ array والـ sizeof", "برامج تانية: expressions وأصفار وحجم متساب", "المجموع والمتوسط والـ maximum ومكانه (Lab 6)", "أنماط البرامج في الـ Sheet وواجب الـ Lab", "تدريب: طلّع الغلط", "الـ char arrays والـ \\0 ‡ (إضافة صغيرة)"]
        : ["What an array is", "Index (subscript): naming one element", "Subscript expressions, and \"fourth element\" versus \"array element 4\"", "Declaring arrays", "Initializing arrays", "Accessing elements; reading and printing with a loop", "Lecture programs: printing an array as a table", "Trace exercises on indexes", "Addresses, the array name, and sizeof", "More initializer programs: expressions, zeros, omitted size", "Sum, average, maximum and its index (Lab 6)", "Program patterns from the sheet and the lab assignment", "Find the error: practice", "Char arrays and \\0 ‡ (short extra)"];
      let secWas = -1;
      const page = (el, sec) => { const go = typeof sec === 'number' && sec !== secWas && (sec > 0 || secWas < 0); if (go) secWas = sec; return { el, sec: typeof sec === 'number' ? (go ? SEC[sec] : undefined) : sec }; };
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const two = (a, b, title) => html`<${Box} kind="exam" title=${title}>${a}${b && html`<${Gap} h=${10} />`}${b}</${Box}>`;
      const OL = ({ items, from = 1 }) => html`<ol className="hf-cp6-ol hf-in">${items.map((x, i) => html`<li key=${i}><i>${i + from}</i>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows, kind = '' }) => html`<div className=${'hf-cp6-tb hf-in ' + kind} dir=${kind ? 'ltr' : null} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Row = ({ v, from = 0 }) => html`<div className="hf-cp6-ar hf-in" style=${{ gridTemplateColumns: `repeat(${v.length}, 1fr)` }}>${v.map((x, j) => html`<div key=${j}><b>${x}</b><i>[${j + from}]</i></div>`)}</div>`;
      const Out = ({ s }) => html`<div className="hf-cp6-out hf-in"><small>Screen</small>${s}</div>`;
      const Prog = ({ n, sm, from = 0, to }) => html`<div className=${sm ? 'hf-cp6-sm' : ''}><${Code} lines=${PR[n].c.slice(from, to)} /></div>`;
      const ScrOf = ({ n, from = 0, to }) => html`<${Out} s=${PR[n].out.slice(from, to).join('\n')} />`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('A class has <b>27 students</b>. Write a program that reads the 27 grades and prints them <b>in reverse order</b>. With what you know now, how many variables do you need?', 'فصل فيه <b>27 طالب</b>. عايزين برنامج يقرا الـ 27 درجة ويطبعهم <b>بالعكس</b>. باللي تعرفه لحد دلوقتي، محتاج كام متغير؟')}</${Box}>
          <${P} small=${true}>${X('27 variables, 27 times <code>cin</code>, 27 times <code>cout</code>. And next year the class has 100 students. This chapter does it with <b>one name</b> and two short loops.', 'محتاج 27 متغير، و 27 مرة <code>cin</code>، و 27 مرة <code>cout</code>. والسنة الجاية الفصل يبقى 100 طالب. الفصل ده بيعملها <b>باسم واحد</b> و loops اتنين صغيرين.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('True, but not written on the slides, or the slide has a mistake.', 'معلومة صح بس مش مكتوبة في السلايدز، أو السلايد فيه غلطة.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Short programs leave out the usual first lines.', 'البرامج القصيرة هنا من غير أول سطرين المعتادين.')}</${Hand}>`, 0),

        page(html`
          <div className="hf-open"><div className="hf-chap"><span className="n">6</span><span className="t">${t('one-dimensional arrays', 'الـ one-dimensional arrays')}</span></div></div>
          <${H1}>${t('One name, many boxes', 'اسم واحد وخانات كتير')}</${H1}>
          <${Talk} who="dev">${t('I need number0, number1, number2 ... up to number99.', 'محتاج 100 متغير، كل واحد باسم مختلف.')}</${Talk}>
          <${Talk} who="mem" flip=${true}>${t('Or ask me once: 100 boxes in a row, all called numbers. You only tell me which box.', 'أو اطلب مني مرة واحدة: 100 خانة جنب بعض بنفس الاسم. وإنت بس تقولّي أنهي خانة.')}</${Talk}>
          <${Code} lines=${['int numbers[100];']} />
          <${Box} kind="exam" title=${t('Why this chapter pays', 'الفصل ده بيجيب درجات')}>${S('Every final from 2020/21 to 2025/26 has array questions, short ones and at least one written question.', 'كل فاينال من <bdi dir="ltr">2020/21</bdi> لحد <bdi dir="ltr">2025/26</bdi> فيه أسئلة arrays: أسئلة قصيرة وسؤال مكتوب على الأقل.')}</${Box}>`, 0),

        page(html`
          <${H2}>${t('What is an array?', 'يعني إيه array؟')}</${H2}>
          <${P} small=${true}>${X('<b>Data structures</b> are collections of related data items. C++ provides one called the array.', 'الـ <b>data structures</b> هي مجموعات من داتا ليها علاقة ببعض. والـ array واحدة منهم.')}</${P}>
          <${Def}>${X('An <b>array</b> stores a <b>fixed-size sequential collection of elements of the same type</b>.', 'الـ <b>array</b> بتخزّن مجموعة عناصر ورا بعض، <b>حجمها ثابت</b> وكلها <b>من نفس النوع</b>.')}</${Def}>
          <${P} small=${true}>${X('It is often more useful to think of it as <b>a collection of variables of the same type</b>.', 'والأسهل تتخيلها على إنها <b>شوية variables من نفس النوع</b>.')}</${P}>
          <${Row} v=${[10, 0, 20, 0, 30]} />
          <${UL} items=${A ? ['العناصر في <b>أماكن جنب بعض</b> في الـ memory.', 'بتوصل لأي عنصر باسم الـ array ومعاه <b>index</b>.', '<b>أصغر عنوان</b> بتاع أول عنصر، و<b>أكبر عنوان</b> بتاع آخر عنصر.'] : ['The elements are in <b>adjacent memory locations</b>.', 'Each one is referenced by adding an <b>index</b> to the unique name.', 'The <b>lowest address</b> is the first element, the <b>highest address</b> the last element.']} />`, 0),

        page(html`
          <${H2}>${t('Good news, bad news', 'المميزات والعيب')}</${H2}>
          <${H3}>${t('Advantages (Lab 6)', 'المميزات (Lab 6)')}</${H3}>
          <${OL} items=${A ? ['كود أقل:<span class="ltr">code optimization (less code)</span>', 'توصل لأي عنصر على طول:<span class="ltr">random access</span>', 'سهل تلف على الداتا:<span class="ltr">easy to traverse data</span>', 'سهل تعدّل فيها:<span class="ltr">easy to manipulate data</span>', 'سهل ترتبها:<span class="ltr">easy to sort data</span>'] : ['Code optimization (less code)', 'Random access', 'Easy to traverse data', 'Easy to manipulate data', 'Easy to sort data']} />
          <${H3}>${t('Disadvantage', 'العيب')}</${H3}>
          <${P} small=${true}>${X('<b>Fixed size</b>: the number of elements cannot change after the declaration.', 'الـ <b>fixed size</b>: عدد العناصر مش هيتغيّر بعد التعريف.')}</${P}>
          <${H3}>${t('Two types in C++', 'فيه نوعين')}</${H3}>
          <${P} small=${true}>${X('<b>Single dimensional</b> (this chapter) and <b>multidimensional</b> (Lecture 7).', 'الـ <b>single dimensional</b> وده الفصل ده، والـ <b>multidimensional</b> وده في المحاضرة 7.')}</${P}>`, 0),

        page(two(mq('chr', /characteristics of an array/), mq('dif', /elements of the different type/)), 0),

        page(html`
          <${H2}>${t('Which box? The index', 'أنهي خانة؟ الـ index')}</${H2}>
          <${P} small=${true}>${X('To refer to one element: the <b>array name</b>, then the <b>position number</b> in square brackets. <code>c[0]</code> is pronounced "c sub zero".', 'عشان تشاور على عنصر: <b>اسم الـ array</b> وبعده <b>رقم المكان</b> بين أقواس مربعة. والـ <code>c[0]</code> بتتنطق<span class="ltr">"c sub zero"</span>')}</${P}>
          <${Def}>${X('The position number is formally called a <b>subscript</b> or <b>index</b>: the <b>number of elements from the beginning</b> of the array.', 'رقم المكان اسمه الرسمي <b>subscript</b> أو <b>index</b>، ومعناه <b>العنصر بعيد كام عنصر عن أول الـ array</b>.')}</${Def}>
          <${UL} items=${A ? ['أول عنصر الـ subscript بتاعه <b>0</b>، واسمه كمان <b>zeroth element</b>.', 'أعلى subscript هو <b>عدد العناصر ناقص 1</b>. لو الحجم n يبقى الأخير ' + l('n - 1') + '.', 'اسم الـ array بيمشي على نفس قواعد أسماء المتغيرات.'] : ['The first element has <b>subscript 0</b>. It is sometimes called the <b>zeroth element</b>.', 'The highest subscript is <b>1 less than the number of elements</b>: size n, last index n-1.', 'Array names follow the same rules as other variable names.']} />
          <${P} small=${true}>${t('Lab example, size 6:', 'مثال الـ Lab والحجم 6:')}</${P}>
          <${Row} v=${[19, 10, 8, 17, 9, 15]} />
          <${Hand}>${t('first x[0] = 19, last x[5] = 15', 'أول واحد 19، وآخر واحد 15 ومكانه 5')}</${Hand}>`, 1),

        page(html`<${Fig} name="cp-arrbox" head=${t("The lecture's array c, 12 elements", 'الـ array بتاعة المحاضرة: 12 عنصر')} />`, 1),

        page(html`
          <${H2}>${t('Use it like any variable', 'استخدمه زي أي متغير')}</${H2}>
          <${Prog} n="sum3" />
          <${P} small=${true}>${X('In the lecture figure c[0] is -45, c[1] is 6 and c[2] is 0, so the first line prints <b>-39</b>. c[6] is 0, so x becomes <b>0</b>.', 'في رسمة المحاضرة أول تلات قيم هم <bdi dir="ltr">-45</bdi> و 6 و 0، فأول جملة بتطبع <b><bdi dir="ltr">-39</bdi></b>. والعنصر اللي مكانه 6 قيمته 0، فـ <code>x</code> بقت <b>0</b>.')}</${P}>
          <${Box} kind="exam">${mq('zer', /^The first element of an array has subscript 0/)}</${Box}>`, 1),

        page(two(mq('typ', /^How many types of elements/), mq('eac', /^Each individual element/)), 1),
        page(two(mq('kno', /these numbers are known as/), mq('l5', /^If we stored five elements/)), 1),
        page(two(mq('l10', /^If we stored ten elements/), mq('m39', /^In the lecture figure c\[0\]/)), 1),

        page(html`
          <${H2}>${t('An expression can be the index', 'الـ index ممكن يبقى expression')}</${H2}>
          <${P} small=${true}>${X('A subscript must be an <b>integer or an integer expression</b>. The program <b>evaluates the expression first</b>.', 'الـ subscript لازم يبقى <b>رقم صحيح أو expression ناتجه رقم صحيح</b>. والبرنامج <b>بيحسبه الأول</b>.')}</${P}>
          <${Code} lines=${['// a is 5, b is 6', 'C[a+b] = 2;    // C[11] = 2']} />
          <${P} small=${true}>${X('It can even be another element: in <code>list[list[2]]</code> find <code>list[2]</code> first, then use its value as the index. Always <b>from the inside to the outside</b>.', 'وممكن كمان يبقى عنصر تاني. في <code>list[list[2]]</code> هات القيمة اللي جوّه الأول، واستخدمها كـ index. دايمًا <b>من جوّه لبره</b>.')}</${P}>
          <${Box} kind="watch">${S('C++ does <b>not check</b> that the index is inside the array ‡. With 10 elements, <code>a[10]</code> compiles, but it uses memory outside the array: the result is unpredictable.', 'الـ <bdi dir="ltr">C++</bdi> <b>مش بيراجع</b> إن المكان جوّه الـ array ‡. لو عندك 10 عناصر، <code>a[10]</code> بتعمل compile عادي، بس بتروح لمكان بره الـ array والنتيجة مش مضمونة.')}</${Box}>`, 2),

        page(html`
          <${H2}>${t('Fourth element or element 4?', 'العنصر الرابع ولا element 4؟')}</${H2}>
          <${UL} items=${A ? ['جملة <b>the fourth element</b> دي ترتيب: عد 0 و 1 و 2 و 3. يبقى الـ subscript <b>3</b>.', 'جملة <b>array element 4</b> فيها الـ subscript نفسه: <b>4</b>، وده <b>العنصر الخامس</b>.', 'القاعدة: كلمة الترتيب اطرح منها 1، والرقم بعد element خده زي ما هو.'] : ['"The <b>fourth element</b>" is an order: count 0, 1, 2, 3. Its subscript is <b>3</b>.', '"<b>Array element 4</b>" gives the subscript itself: <b>4</b>. It is the <b>fifth element</b>.', 'Rule: the n-th element has subscript n - 1; array element n has subscript n.']} />
          `, 2),
        page(html`<${H2}>${t('Your turn: which subscript?', 'دورك: أنهي subscript؟')}</${H2}><${Box} kind="pencil"><${Sort} id="nth" bins=${[['3', '[3]'], ['4', '[4]'], ['6', '[6]'], ['7', '[7]']]} items=${[['the fourth element', 0], ['array element 4', 1], ['the seventh element', 2], ['array element 7', 3], ['the fifth element', 1]].map(([x, b]) => ['<bdi dir="ltr">' + x + '</bdi>', b])} /></${Box}>`, 2),

        page(html`<${Fig} name="cp-arrnth" head=${t("The slide's array arr of size 5", 'الـ array بتاعة السلايد وحجمها 5')} />`, 2),

        page(two(mq('cab', /^Assume a is equal to 5/), mq('i4', /what will be the index number of the fourth element/)), 2),
        page(two(mq('g4', /gives the 4th element/), mq('e6', /"array element 6"/)), 2),
        page(two(mq('e5', /"array element 5" has a subscript of$/), mq('t5', /"array element 5" has a subscript of 6/)), 2),
        page(two(mq('t4', /"array element 4" has a subscript of 3/), mq('s4', /name the fourth element of the array/)), 2),
        page(two(mq('s9', /assign the value 1.667/), mq('s7', /assign the value 3.333/)), 2),
        page(html`
          <${H2}>${t('Declaring an array', 'تعريف الـ array')}</${H2}>
          <${Code} lines=${['type arrayName[arraySize];', '', 'double balance[10];', 'int b[100], x[27];', '', 'const int arraySize = 10;', 'int s[arraySize];']} />
          <${UL} items=${A ? ['محتاج <b>النوع</b>، وبعده <b>الاسم</b>، وبعده <b>عدد العناصر</b>.', 'النوع أي data type صحيح. والحجم لازم يبقى <b>رقم صحيح ثابت أكبر من صفر</b>.', 'ممكن تعرّف أكتر من array من نفس النوع في سطر واحد.', 'الأنضف تحط الحجم في <b>constant variable</b>: تغيّر سطر واحد والبرنامج كله يمشي وراه.'] : ['You give the <b>type</b>, the <b>name</b> and the <b>number</b> of elements.', 'The type is any valid C++ data type. The size must be an <b>integer constant greater than zero</b>.', 'Arrays of the same type can be declared together.', 'A <b>constant variable</b> is the clean way: change one line and the whole program follows.']} />
          <${Hand}>${t('this is a single-dimension array', 'ده اسمه single-dimension array')}</${Hand}>`, 3),

        page(two(mq('d25', /^Which is the correct way to declare/), mq('d21', /correctly declares an array in C\+\+/)), 3),

        page(html`
          <${H2}>${t('How much memory?', 'بتاخد كام byte؟')}</${H2}>
          <${P} small=${true}>${X('The compiler <b>reserves the memory at the declaration</b>: size × bytes of one element.', 'الـ compiler <b>بيحجز المكان ساعة التعريف</b>: عدد العناصر في حجم العنصر الواحد.')}</${P}>
          <${TB} kind="ml" cols="1.4fr 1fr" rows=${[['Declaration', 'Bytes'], ['int c[10];', '10 × 4 = 40'], ['double balance[10];', '10 × 8 = 80']]} />
          <${Talk} who="dev">${t('I only filled 2 of my 10 ints. So 8 bytes?', 'أنا مليت 2 بس من العشرة. يبقى 8 bytes؟')}</${Talk}>
          <${Talk} who="mem" flip=${true}>${t('No, 40. I keep all ten boxes for you, full or empty.', 'لأ، 40. أنا حاجزلك العشر خانات، مليانة أو فاضية.')}</${Talk}>
          `, 3),
        page(html`<${Box} kind="exam">${mq('mem', /^The amount of memory used by an array/)}</${Box}>`, 3),

        page(html`
          <${H2}>${t('Giving it values, one by one', 'تدّيها قيم: عنصر عنصر')}</${H2}>
          <${Prog} n="oneby" />
          <${Box} kind="watch" title=${t('Slide error ‡', 'غلطة في السلايد ‡')}>${S('The slide writes <code>double balance[0]=1000.0;</code> with the type on every line. That does not compile: with the type in front it is a new declaration, not an assignment.', 'السلايد كاتب كلمة <code>double</code> قدام كل سطر. ده مش بيعمل compile: النوع في الأول معناه تعريف جديد مش إنك بتحط قيمة.')}</${Box}>
          <${H3}>${t('Or all in one statement', 'أو كله في جملة واحدة')}</${H3}>
          <${Prog} n="onest" />
          <${P} small=${true}>${X('(The slide writes 17.0 in the statement and 7.0 in the figure: a typing slip ‡.)', '(القيمة الرابعة في السلايد مكتوبة 17.0 في الجملة و 7.0 في الرسمة: غلطة كتابة ‡.)')}</${P}>`, 4),

        page(html`
          <${H2}>${t('Too few, too many, no size', 'ناقص، زيادة، ومن غير حجم')}</${H2}>
          <${TB} cols="112px 1fr" rows=${A ? [['القيم', 'اللي بيحصل'], ['أقل من الحجم', 'الباقي على اليمين بيبقى <b>أصفار</b>. مثلًا <code>int n[5] = {4, 9};</code> بتدّي:<span class="ltr">4, 9, 0, 0, 0</span>'], ['أكتر من الحجم', 'ده <b>compilation (syntax) error</b>. العدد لازم يبقى <b>أقل من أو يساوي</b> الحجم.'], ['من غير حجم', 'الـ compiler بيعد القيم: n قيمة تعمل n عنصر.'], ['أصفار كلها', 'اكتب <code>{0}</code> أو <code>{}</code>.'], ['من غير قيم خالص', 'جوّه الـ main العناصر فيها <b>garbage values</b> ‡.']] : [['Initializers', 'What happens'], ['Fewer than the size', 'The remaining (rightmost) elements are <b>zero</b>. <code>int n[5] = {4, 9};</code> gives 4, 9, 0, 0, 0.'], ['More than the size', 'A <b>compilation (syntax) error</b>. The number must be <b>less than or equal to</b> the size.'], ['Size omitted', 'The compiler counts: n initializers create n elements.'], ['All zeros', 'Write <code>{0}</code> or <code>{}</code>.'], ['No list at all', 'Inside a function: <b>garbage values</b> ‡.']]} />
          <${Box} kind="watch">${S('<code>int n[5] = {1};</code> is 1, 0, 0, 0, 0. It is <b>not</b> five ones.', 'جملة <code>int n[5] = {1};</code> بتدّي 1 وبعده أربع أصفار، <b>مش</b> خمس وحايد.')}</${Box}>
          <${Hand}>${t('int a[]; alone is an error: nothing to count ‡', 'لو سبت الحجم فاضي ومن غير قيم ده error ‡')}</${Hand}>`, 4),

        page(html`<${Fig} name="cp-arrinit" head=${t('Be the compiler', 'خليك إنت الـ compiler')} />`, 4),

        page(two(mq('i25', /^Which of the following is correct to initialize/), mq('six', /^What is the result of int n\[5\]/)), 4),
        page(two(mq('sde', /declare an array with arraySize elements/), pq('p5', /stores the value 5 in all ten/)), 4),

        page(html`
          <${H2}>${t('Arrays love the for loop', 'الـ arrays والـ for أصحاب')}</${H2}>
          <${P} small=${true}>${X('Three concepts in every array program: <b>(1) declaration, (2) assignment, (3) accessing arrays</b>.', 'أي برنامج arrays فيه تلات حاجات: <b>التعريف</b>، و<b>إنك تحط قيم</b>، و<b>إنك توصل للعناصر</b>.')}</${P}>
          <${Code} lines=${['double salary = balance[9];', 'balance[4] = 50.0;', '', 'for (int i = 0; i < size; i++)']} />
          <${UL} items=${A ? ['أول سطر بياخد العنصر <b>العاشر</b>. والتاني بيحط قيمة في <b>الخامس</b>.', 'بنستخدم for لأن عدد العناصر معروف. ابدأ من <b>0</b> واستخدم <code>&lt;</code> من غير يساوي.', 'لما تزور كل العناصر ده اسمه <b>traverse</b>.'] : ['Line 1 takes the <b>10th</b> element. Line 2 assigns to the <b>5th</b>.', 'for, because the number of elements is known. Start at <b>0</b> and use <code>&lt;</code>, not <code>&lt;=</code>.', 'Visiting every element is called <b>traversing</b> the array.']} />
          <${Box} kind="watch">${S('<code>cin &gt;&gt; numbers;</code> is an error, and <code>cout &lt;&lt; numbers;</code> prints an <b>address</b>. A number array is read and printed element by element.', 'جملة <code>cin &gt;&gt; numbers;</code> دي error، وجملة <code>cout &lt;&lt; numbers;</code> بتطبع <b>عنوان</b>. الـ array بتتقري وتتطبع عنصر عنصر.')}</${Box}>`, 5),

        page(html`<${Fig} name="cp-arrloop" head=${t('Traverse an array (lab program)', 'لف على الـ array (برنامج الـ Lab)')} />`, 5),

        page(html`
          <${H2}>${t('Store, then use', 'خزّن وبعدين استخدم')}</${H2}>
          <${P} small=${true}>${t('Lab Example 1: take 5 integers from the user and store them in an array.', 'مثال 1 في الـ Lab: خد 5 أرقام من المستخدم وخزّنهم في array.')}</${P}>
          <${Prog} n="read5" sm=${true} />
          <${ScrOf} n="read5" from=${1} />
          <${P} small=${true}>${X('Typed: 11 12 13 14 15. Each round of the first loop reads into the <b>next</b> element, because i grows.', 'المستخدم كتب الأرقام من 11 لـ 15. كل لفة في أول loop بتقرا في العنصر <b>اللي بعده</b> لأن <code>i</code> بتزيد.')}</${P}>`, 5),

        page(html`
          <${H2}>${t('Print it as a table: setw', 'اطبعها جدول: setw')}</${H2}>
          <${P} small=${true}>${X('<code>setw(n)</code> comes from <code>&lt;iomanip&gt;</code>. It prints the <b>next item only</b> in a field of n columns, pushed to the right.', 'الـ <code>setw(n)</code> جاية من <code>&lt;iomanip&gt;</code>. بتحجز n خانة <b>للحاجة اللي بعدها بس</b>، والكلام بيتزق لليمين.')}</${P}>
          <${Prog} n="prog1" sm=${true} />
          <${ScrOf} n="prog1" to=${4} />
          <${P} small=${true}>${X('... and so on to element 9, value 37. "Value" has 5 letters, so <code>setw(13)</code> puts <b>8 spaces</b> before it.', 'وهكذا لحد المكان 9 وقيمته 37. كلمة Value خمس حروف، فالـ <code>setw(13)</code> بتحط قبلها <b>8 مسافات</b>.')}</${P}>`, 6),

        page(html`
          <${H2}>${t('Let the loop do the filling', 'خلّي الـ loop هي اللي تملا')}</${H2}>
          <${H3}>${t('Program 2', 'البرنامج التاني')}</${H3}>
          <${Prog} n="prog2" />
          <${P} small=${true}>${X('Values <b>100, 101, ..., 109</b>. (The slide\'s comment says "initialize elements to 0", but the code sets i + 100 ‡.)', 'القيم من <b>100</b> لـ <b>109</b>. (الـ comment في السلايد بيقول أصفار، بس الكود بيحط المكان زائد 100 ‡.)')}</${P}>
          <${H3}>${t('Program 3: the even integers 2 to 20', 'البرنامج التالت: الأرقام الزوجية من 2 لـ 20')}</${H3}>
          <${Prog} n="prog3" />
          <${ScrOf} n="prog3" />
          <${Hand}>${t('both then print the same setw table', 'والاتنين بعدها بيطبعوا نفس جدول الـ setw')}</${Hand}>`, 6),

        page(html`<${Fig} name="cp-arrfill" head=${t('Fill it, round by round', 'املاها لفة لفة')} />`, 6),
        page(html`<${Box} kind="exam">${mq('ex1', /list\[2 \* h \+ 1\]/)}</${Box}>`, 7),
        page(html`<${Fig} name="cp-arrnest" head=${t('Exercise 2: from the inside to the outside', 'تمرين 2: من جوّه لبره')} />`, 7),
        page(html`<${Box} kind="exam">${mq('ex2', /list\[list\[list\[2\]\]\]/)}</${Box}>`, 7),
        page(html`
          <${H2}>${t('Exercise 3: the reversed copy', 'تمرين 3: النسخة المعكوسة')}</${H2}>
          <${Prog} n="ex3" sm=${true} to=${5} />
          <${P} small=${true}>${t('Then print each array in its own loop, with an endl between them:', 'وبعدها اطبع كل array في loop لوحدها، وبينهم endl:')}</${P}>
          <${ScrOf} n="ex3" />
          <${P} small=${true}>${X('The opposite index is always <b>size - 1 - h</b>.', 'المكان المقابل دايمًا:<span class="ltr">size - 1 - h</span>')}</${P}>
          <${Box} kind="watch" title=${t('Slide slips ‡', 'غلطات في السلايد ‡')}>${S('A missing semicolon, and one loop with <code>endl</code> between list[k] and line[k]: it really prints 11 short lines (2, 21, 12, 24, 01, 22, 10, 42, 21, 12, 2). Also <code>void main()</code> should be <code>int main()</code>.', 'فيه semicolon ناقصة، والـ endl في نص الطباعة، فالناتج الحقيقي 11 سطر:<span class="ltr">2, 21, 12, 24, 01, 22, 10, 42, 21, 12, 2</span>وكمان <code>void main()</code> صحها <code>int main()</code>.')}</${Box}>`, 7),

        page(html`<${Fig} name="cp-arrmirror" head=${t('Copy it backwards', 'انسخها بالعكس')} />`, 7),

        page(html`
          <${H2}>${t('Where does it live? The address', 'ساكن فين؟ الـ address')}</${H2}>
          <${P} small=${true}>${X('The <b>address operator is &amp;</b>. <code>a[j]</code> is the value; <code>&amp;a[j]</code> is its place in memory.', 'الـ <b>address operator</b> هو <code>&amp;</code>. الـ <code>a[j]</code> هي القيمة، والـ <code>&amp;a[j]</code> هو مكانها في الـ memory.')}</${P}>
          <${Prog} n="addr" sm=${true} />
          <${P} small=${true}>${X("The slide's run prints a[0] = 1 at 0x9ffde0, a[1] = 44 at 0x9ffde4, ... Then <code>cout &lt;&lt; a</code> prints <b>0x9ffde0</b> again. Addresses are hexadecimal and change from run to run ‡.", 'في السلايد أول عنصر عنوانه <code>0x9ffde0</code> واللي بعده <code>0x9ffde4</code>. وبعدها طباعة <code>a</code> لوحدها طلعت <b>نفس عنوان أول عنصر</b>. العناوين hexadecimal وبتتغيّر كل تشغيلة ‡.')}</${P}>
          <${Def}>${X('<b>The name of the array is the address of the first element.</b>', '<b>اسم الـ array لوحده هو عنوان أول عنصر.</b>')}</${Def}>
          <${P} small=${true}>${X('The slide reads the size from the user and writes <code>int a[arraySize];</code>. g++ accepts it, but the rule wants a <b>constant</b> size ‡.', 'السلايد بياخد الحجم من المستخدم. الـ <bdi dir="ltr">g++</bdi> بيقبلها، بس القاعدة إن الحجم يبقى <b>ثابت</b> ‡.')}</${P}>`, 8),

        page(html`<${Fig} name="cp-arraddr" head=${t("The slide's six numbers in memory", 'الست أرقام بتوع السلايد في الـ memory')} />`, 8),

        page(html`
          <${Fireside} sub=${t('Tonight: a[0] and a, who look like twins', 'الليلة: الـ a[0] والـ a، شكلهم توأم')} />
          <${Chat} names=${['a[0]', 'a']} lines=${A ? [
            [0, 'أنا <b>قيمة</b>. في السلايد أنا 1.'], [1, 'وأنا <b>عنوان</b>: المكان اللي إنت ساكن فيه.'], [0, 'يعني لو طبعوك يطلع إيه؟'], [1, 'رقم غريب زي <code>0x9ffde0</code>، مش العناصر.'], [0, 'وليه الاسم بتاعك مالوش أقواس؟'], [1, 'عشان كده بالظبط. أول ما تحط index بتبقى قيمة.'], [0, 'طب و <code>&amp;a[0]</code>؟'], [1, 'ده أنا باسم تاني. نفس العنوان.']
          ] : [
            [0, 'I am a <b>value</b>. On the slide I am 1.'], [1, 'I am an <b>address</b>: the place where you live.'], [0, 'So if they print you?'], [1, 'Something like <code>0x9ffde0</code>, not the elements.'], [0, 'Because you have no brackets?'], [1, 'Exactly. Add an index and you get a value.'], [0, 'And <code>&amp;a[0]</code>?'], [1, 'That is me with another name. Same address.']]} />
          <${Grow} />
          <${Hand} arrow="up">${t('exam hook: "address of the first element" = the name alone', 'للحفظ: عنوان أول عنصر هو الاسم لوحده')}</${Hand}>`, 8),

        page(two(mq('amp', /is the address operator/), mq('pad', /printing the address of the first element/)), 8),
        page(two(mq('mad', /^The memory address of the first element/), mq('adj', /^All arrays consist of adjacent/)), 8),

        page(html`
          <${H2}>${t('How many elements? Ask sizeof', 'كام عنصر؟ اسأل sizeof')}</${H2}>
          <${Prog} n="size" sm=${true} />
          <${P} small=${true}>${X('It prints c[  0  ]=12 down to c[  9  ]=87, then <b>40 4 10</b>: the array in bytes, one int in bytes, the number of elements.', 'بيطبع العشر عناصر، وبعدها <b>40</b> (الـ array كلها بالـ bytes) و <b>4</b> (عنصر واحد) و <b>10</b> (عدد العناصر).')}</${P}>
          <${Def}><span className="ltr">sizeof(array) / sizeof(array[0])</span></${Def}>
          <${P} small=${true}>${X('40 / 4 = 10. The whole divided by one, never the other way.', 'يعني 40 على 4 بـ 10. الكل على الواحد، مش العكس.')}</${P}>
          <${P} small=${true}>${X('Slide slips ‡: <code>&lt;&lt; &lt;&lt;</code> twice in a row, one <code>&lt;&lt;</code> missing before the last expression, and no endl in the loop.', 'غلطات السلايد ‡: علامة طباعة مكررة، وعلامة ناقصة قبل آخر تعبير، ومفيش endl في الـ loop.')}</${P}>`, 8),

        page(two(mq('szt', /^sizeof\(arr\)\/sizeof/), mq('num', /^Number of elements in an array can be/)), 8),

        page(html`
          <${H2}>${t('Expressions in the list', 'في القيم expressions')}</${H2}>
          <${Prog} n="expr" />
          <${ScrOf} n="expr" />
          <${UL} items=${A ? ['الحساب من الشمال لليمين، و <code>n</code> بتتغيّر في السكة.', 'العلامة بعد المتغير زي <code>n++</code> بتدّي القيمة <b>القديمة</b>. لكن <code>n += 2</code> بتدّي <b>الجديدة</b>.', 'سبع قيم لعشر عناصر، فآخر تلاتة <b>أصفار</b>.'] : ['Computed left to right; n changes on the way.', '<code>n++</code> and <code>n--</code> give the <b>old</b> value. <code>n += 2</code> gives the <b>new</b> one.', 'Seven initializers for ten elements: the last three are <b>0</b>.']} />
          <${H3}>${t('Two more slide programs', 'برنامجين كمان في السلايدز')}</${H3}>
          <${P} small=${true}>${X('<code>int c[10] = {};</code> prints ten zeros. <code>int c[] = {12, 24, ..., 9};</code> has <b>43</b> values, so it runs from c[0] = 12 to <b>c[42] = 9</b> (172 bytes). Write <code>const int</code> for the size; two slides forget const ‡.', 'جملة <code>int c[10] = {};</code> بتطبع عشر أصفار. والقايمة الطويلة من غير حجم فيها <b>43</b> قيمة، فآخر مكان <b>42</b> وقيمته 9 (يعني 172 byte). واكتب الحجم <code>const int</code>، سلايدين ناسيين const ‡.')}</${P}>`, 9),

        page(html`<${Fig} name="cp-arrexpr" head=${t('Seven expressions, ten boxes', 'سبع expressions وعشر خانات')} />`, 9),
        page(html`<${Box} kind="exam">${mq('c6', /^What value is stored in c\[6\]/)}</${Box}>`, 9),

        page(html`
          <${H2}>${t('Sum and average (Lab 6)', 'المجموع والمتوسط (Lab 6)')}</${H2}>
          <${P} small=${true}>${t('First read the six numbers into the array, as before. Then:', 'الأول اقرا الست أرقام في الـ array زي ما عملنا. وبعدها:')}</${P}>
          <${Prog} n="sum" sm=${true} from=${3} />
          <${ScrOf} n="sum" from=${1} />
          <${UL} items=${A ? ['المجموع خطوة خطوة:<span class="ltr">7, 12, 18, 30, 65, 92</span>', 'المتغيرات double. لو int على int هيطلع 15.'] : ['Trace of sum: 7, 12, 18, 30, 65, <b>92</b>. Then 92 / 6.', 'The variables are double, so the fraction is kept. int / int would give 15.']} />`, 10),

        page(html`
          <${H2}>${t('The biggest, and where it is', 'الأكبر ومكانه فين')}</${H2}>
          <${Prog} n="max" sm=${true} to=${9} />
          <${P} small=${true}>${X('After the loop it prints <b>Maximum: 20</b> and <b>Index: 4</b>.', 'بعد الـ loop بيطبع الأكبر <b>20</b> والمكان <b>4</b>.')}</${P}>
          <${Box} kind="watch" title=${t('Slide error ‡', 'غلطة في السلايد ‡')}>${S('The lab slide has <b>no braces after the if</b>: the index is always 4. It looks right only because 20 is the last element.', 'السلايد ناسي <b>أقواس الـ if</b>، فالمكان دايمًا 4. طلع صح بالصدفة لأن الـ 20 آخر عنصر.')}</${Box}>
          <${P} small=${true}>${X('Start from the <b>first element</b>, not 0 (all-negative numbers!). For the <b>minimum</b>, change &gt; to &lt;.', 'ابدأ من <b>أول عنصر</b> مش من 0، عشان لو كل الأرقام سالبة الصفر هيكسب. وللـ <b>minimum</b> اعكس علامة المقارنة.')}</${P}>`, 10),

        page(html`<${Fig} name="cp-arrmax" head=${t('Run the three versions', 'شغّل التلات نسخ')} />`, 10),

        page(html`
          <${H2}>${t('Parallel arrays', 'اتنين arrays ماشيين مع بعض')}</${H2}>
          <${P} small=${true}>${X('Names in one array, marks in another. <b>The same index is the same person.</b>', 'الأسماء في array والدرجات في array تانية. <b>نفس الـ index هو نفس الشخص.</b>')}</${P}>
          <${Prog} n="par" sm=${true} />
          <${ScrOf} n="par" />
          <${P} small=${true}>${X('Two loops: first <b>find</b> the highest, then print <b>every</b> name that has it. Omar and Ziad both have 46.', 'فيه loops اتنين: الأولى <b>تلاقي</b> أعلى درجة، والتانية تطبع <b>كل</b> اسم جابها. هنا اتنين جابوا 46.')}</${P}>
          <${Hand}>${t('"name(s)" in the question = second loop', 'لو السؤال قال name(s)‎ يبقى لازم loop تانية')}</${Hand}>`, 10),
        page(html`
          <${H2}>${t('Only the middle line changes', 'سطر واحد بس اللي بيتغيّر')}</${H2}>
          <${P} small=${true}>${X('<b>Store in one loop, then use the stored values in another.</b> Set up before the loop, print after it.', '<b>خزّن في loop، واستخدم القيم في loop تانية.</b> جهّز قبل الـ loop واطبع بعدها.')}</${P}>
          <${TB} kind="ml" cols="80px 92px 1fr" rows=${[['Task', 'Before', 'Inside the loop'], ['Sum', 'sum = 0', 'sum += a[i];'], ['Count', 'count = 0', 'if (condition) count++;'], ['Max', 'max = a[0]', 'if (a[i] &gt; max) max = a[i];'], ['Min', 'min = a[0]', 'if (a[i] &lt; min) min = a[i];'], ['Reverse', '', 'i from size-1 down to 0'], ['Copy', '', 'b[i] = a[i];']]} />
          <${UL} items=${A ? ['جملة <b>older than 18</b> يعني أكبر من 18 بس. و <b>18 or older</b> معناها إن 18 محسوبة.', 'الزوجي والفردي: اختبر <b>العنصر</b> مش مكانه.'] : ['"Older than 18" is <code>&gt; 18</code>; "18 or older" is <code>&gt;= 18</code>.', 'Even or odd: test the <b>element</b> a[i], not the index i.']} />
          <${Code} lines=${['if (a[i] % 2 == 0) even++;']} />`, 11),

        page(html`<${Box} kind="exam">${mq('s18', /older than 18/)}</${Box}>`, 11),
        page(html`<${Box} kind="exam">${mq('s13', /^The marks of 100 students/)}</${Box}>`, 11),

        page(html`
          <${H2}>${t('Backwards, and only valid input', 'بالعكس، وقيم صح بس')}</${H2}>
          <${P} small=${true}>${t('Sheet 15: read forward, print backward.', 'مسألة Sheet 15: اقرا من الأول واطبع من الآخر.')}</${P}>
          <${Prog} n="rev" sm=${true} />
          <${P} small=${true}>${X('With 3 8 1 9 4 it prints <b>4 9 1 8 3</b>.', 'لو دخّلت <bdi dir="ltr">3 8 1 9 4</bdi> هيطبع <b><bdi dir="ltr">4 9 1 8 3</bdi></b>.')}</${P}>
          <${H3}>${t('Validation: marks from 0 to 50', 'الـ validation: الدرجات من 0 لـ 50')}</${H3}>
          <${Prog} n="valid" sm=${true} />
          <${P} small=${true}>${X('A <b>while</b>, not an if: with 60, then -3, then 45 it asks twice and keeps 45.', 'استخدم <b>while</b> مش if: لو كتب 60 وبعدها <bdi dir="ltr">-3</bdi> وبعدها 45، هيسأل تاني مرتين ويحتفظ بـ 45.')}</${P}>`, 11),

        page(html`<${Box} kind="exam">${mq('s15', /prints them in reverse order/)}</${Box}>`, 11),

        page(html`
          <${H2}>${t('Exam corner: even and odd', 'ركن الامتحان: زوجي وفردي')}</${H2}>
          <${Box} kind="exam" title="Exam 2025/26">${S('Take 100 numbers and store them. Then use the stored values to count and print the number of even and odd elements. <b>(10 marks)</b>', 'خد 100 رقم وخزّنهم. وبعدها استخدم القيم المتخزنة عشان تعد وتطبع عدد الزوجي والفردي. <b>(10 درجات)</b>')}</${Box}>
          <${Reveal} id="w1"><${Prog} n="even" sm=${true} /><${Gap} />
            ${S('With 1 to 100 it prints 50 and 50. Marks: array of 100, reading loop, counters from 0, % 2 on the element, printing after the loop.', 'مع الأرقام من 1 لـ 100 بيطبع 50 و 50. الدرجات على: array من 100، و loop القراية، والعدّادات من 0، واختبار العنصر نفسه، والطباعة بعد الـ loop.')}</${Reveal}>`, 11),

        page(html`
          <${Box} kind="exam" title="Exam 2024/25"><div className="hf-cp6-sm"><${Code} lines=${['string names[5] = {"Ahmed",', '  "Ali", "Doaa", "Mohamed",', '  "Osama"};', 'float grades[5] =', '  {15,17,10,12,16};']} /></div><${Gap} />${S('<b>i.</b> Read a name and print the grade. <b>ii.</b> Print the name with the highest grade. (10 marks)', '<b>الأولى:</b> اقرا اسم واطبع درجته. <b>التانية:</b> اطبع اسم صاحب أعلى درجة. (10 درجات)')}</${Box}>
          <${Reveal} id="w2"><${Prog} n="find1" sm=${true} /><${Gap} />${S('Ali prints Grade = 17. Part ii is on the next page.', 'لو كتب Ali هيطبع <bdi dir="ltr">Grade = 17</bdi>. والجزء التاني في الصفحة الجاية.')}</${Reveal}>`, 10),

        page(html`
          <${P} small=${true}>${X('<b>Part ii</b>, the highest grade:', '<b>الجزء التاني</b>، صاحب أعلى درجة:')}</${P}>
          <${Reveal} id="w3"><${Prog} n="find2" sm=${true} /><${Gap} />${S('It prints <b>Ali</b>.', 'بيطبع <b>Ali</b>.')}</${Reveal}>
          <${P} small=${true}>${X('Keep the <b>index</b> of the largest grade, not only the grade: the same index gives the name.', 'احفظ <b>مكان</b> أعلى درجة مش الدرجة بس، لأن نفس المكان هو اللي بيجيب الاسم.')}</${P}>
          <${Box} kind="exam" title="Exam 2022/23 Second Term">${S('Store one temperature per day for 365 days. Display the maximum <b>in the first 20 days</b>. (10 marks) Which loop changes?', 'خزّن حرارة 365 يوم، واطبع الأعلى <b>في أول 20 يوم</b>. (10 درجات) أنهي loop هتتغيّر؟')}</${Box}>
          <${Reveal} id="w7"><${Prog} n="temp20" sm=${true} /><${Gap} />${S('Read all 365, but search only indexes <b>0 to 19</b>.', 'اقرا الـ 365 كلهم، بس دوّر في الأماكن من <b>0 لـ 19</b>.')}</${Reveal}>`, 10),

        page(html`
          <${Box} kind="exam" title="Sheet 3, Exam 2023/24">${S('Input the names and marks of 10 students (out of 50). Calculate the average. Display the name(s) with the highest mark. <b>(15 marks)</b>', 'دخّل أسماء ودرجات 10 طلاب (من 50). احسب المتوسط. واطبع اسم أو أسماء أصحاب أعلى درجة. <b>(15 درجة)</b>')}</${Box}>
          <${Reveal} id="w5"><${Prog} n="marks" sm=${true} to=${13} /><${Gap} />${S('Then the two loops of the parallel arrays program, up to SIZE: find the highest, print every name that has it. Add a cout message before each cin. With 30, 45, 20, 45, 10, 25, 40, 35, 50, 50 it prints 35 and the last two names.', 'وبعدها الاتنين loops بتوع برنامج الـ parallel arrays لحد SIZE: هات الأعلى واطبع كل اسم جابه. وزوّد رسالة <code>cout</code> قبل كل قراية. جربناه بعشر درجات: المتوسط 35 وطبع آخر اسمين.')}</${Reveal}>`, 10),

        page(html`
          <${Box} kind="exam" title="Exam 2021/22">${S('Store 365 daily temperatures, valid from -25 to 100 <b>inclusive</b>. <b>i.</b> Display the highest. <b>ii.</b> Display the day numbers above 30. (10 marks)', 'خزّن حرارة 365 يوم، والمسموح من <bdi dir="ltr">-25</bdi> لـ 100 <b>والاتنين محسوبين</b>. اطبع الأعلى، وأرقام الأيام اللي فوق 30. (10 درجات)')}</${Box}>
          <${Reveal} id="w6"><${Prog} n="temp" sm=${true} /><${Gap} />${S('Day number = index + 1. max starts from temp[0].', 'رقم اليوم هو المكان زائد 1. والأكبر بيبدأ من أول عنصر.')}</${Reveal}>`, 10),

        page(html`
          <${Box} kind="exam" title="Exam 2022/23 First Term">${S('Store the names and salaries of <b>500 employees</b>; display the name(s) with the maximum salary. Minimum 1000, maximum 40000. (10 marks) What is new?', 'خزّن أسماء ومرتبات <b>500 موظف</b>، واطبع أصحاب أعلى مرتب. المسموح من 1000 لـ 40000. (10 درجات) إيه الجديد؟')}</${Box}>
          <${Reveal} id="w4">${S('Size 500, and validation: read again <code>while (salary[i] &lt; 1000 || salary[i] &gt; 40000)</code>. The rest is the parallel arrays program.', 'الحجم 500، والـ validation دي، والباقي برنامج الـ parallel arrays:<span class="ltr"><code>salary[i] &lt; 1000 || salary[i] &gt; 40000</code></span>')}</${Reveal}>
          <${Box} kind="exam" title=${t('Exam 2022/23 Second Term: the output?', 'امتحان 2022/23 التيرم التاني: إيه الناتج؟')}><div className="hf-cp6-sm"><${Code} lines=${['int array[] = {0,2,4,6,7,5,3};', 'int n, result = 0;', 'for (n = 0 ;n < 8 ;n++) {', 'result += array[n];', '}', 'cout << result;']} /></div></${Box}>
          <${Reveal} id="w8">${S('0, 2, 6, 12, 19, 24, <b>27</b>, then + array[7], which is <b>outside</b> (7 elements): the real output is not predictable. Write: "the sum is <b>27</b>; the condition should be n &lt; 7".', 'المجموع:<span class="ltr">0, 2, 6, 12, 19, 24, 27</span>وبعدها قيمة من <b>بره</b> الـ array، فالناتج الحقيقي مش مضمون. اكتب المجموع <b>27</b> والشرط الصح <bdi dir="ltr">n &lt; 7</bdi>.')}</${Reveal}>`, 10),

        page(html`
          <${H2}>${t('Find the error', 'طلّع الغلطة')}</${H2}>
          <${P} small=${true}>${t('Finals love a short program with five errors. Check in this order:', 'الفاينال بيحب برنامج قصير فيه 5 غلطات. راجع بالترتيب ده:')}</${P}>
          <${OL} items=${A ? ['الـ header والـ semicolons', 'حجم الـ array مع عدد القيم', 'بداية الـ loop والشرط والخطوة', 'القيمة الابتدائية للمجموع أو الأكبر', 'العنصر مكتوب كامل: <code>a[i]</code>', 'الأقواس المعقوفة', 'علامة <code>&lt;&lt;</code> مع cout وعلامة <code>&gt;&gt;</code> مع cin', 'القسمة'] : ['Header and semicolons', 'Array size against the list', 'Loop start, condition and step', 'Starting value of sum or max', 'The element written fully: <code>a[i]</code>', 'Braces', '<code>&lt;&lt;</code> with cout, <code>&gt;&gt;</code> with cin', 'The division']} />
          <${Box} kind="watch">${S('Name the <b>type</b> too. <b>Syntax</b>: stops the compilation. <b>Logic</b>: compiles, wrong result. <b>Run-time</b>: for example dividing an int by 0 ‡.', 'اكتب <b>نوع</b> الغلطة كمان. الـ <b>syntax</b> بيوقف الـ compile. الـ <b>logic</b> بيشتغل والناتج غلط. والـ <b>run-time</b> زي قسمة int على صفر ‡.')}</${Box}>`, 12),

        page(html`
          <${H2}>${t('Wrong and right', 'الغلط والصح')}</${H2}>
          <${TB} kind="ml" cols="1.15fr 1fr" rows=${[['Wrong', 'Correct'], ['int a(5);', 'int a[5];'], ['int a[5] = 1,2,3;', 'int a[5] = {1,2,3};'], ['i &lt;= 5 (size 5)', 'i &lt; 5'], ['i-- (going up)', 'i++'], ['sum += a;', 'sum += a[i];'], ['b = a;', 'b[i] = a[i]; in a loop'], ['average = sum / 0;', 'sum / size']]} />
          <${UL} items=${A ? ['اسم الـ array لوحده عنوان، فماينفعش تجمعه على المجموع.', 'ماينفعش تساوي array بـ array ‡. انسخ عنصر عنصر.', 'لو الحجم 5 وكتبت أصغر من أو يساوي 5، هتستخدم مكان بره الـ array.'] : ['a alone is an address, so it cannot be added to the sum.', 'An array cannot be assigned to an array ‡: copy element by element.', 'With size 5, &lt;= also uses a[5], outside the array.']} />`, 12),

        page(html`
          <${H2}>${t('Hunt five errors', 'اصطاد خمس غلطات')}</${H2}>
          <${BugHunt} />
          <${Hand}>${t('our practice: the average of 4 marks. Corrected: 14.25', 'تدريب من عندنا: متوسط 4 درجات، وبعد التصليح 14.25')}</${Hand}>`, 12),

        page(html`
          <${H2}>${t('Five errors, 10 marks', 'خمس غلطات بـ 10 درجات')}</${H2}>
          <${Box} kind="exam" title="Exam 2025/26"><div className="hf-cp6-sm"><${Code} lines=${['#include <iostream>;', 'using namespace std;', 'int main ( ) {', 'int number[50];', ' int total =1, average;', 'for(int i=0;i<50;i++)', '{cout<< " Enter a number";', ' cin>> number[i];', ' total + number[i] = total;}', 'average = total/0;', 'cout<< "The average is: "', '    >> average;', ' return 0;}']} /></div><${Gap} />${S('It should read 50 numbers and give the total and average. Define the errors and their types, then correct them.', 'المفروض يقرا 50 رقم ويحسب المجموع والمتوسط. حدد الغلطات وأنواعها وصلّحها.')}</${Box}>
          <${Hand}>${t('solve it on paper, then turn the page', 'حلها على ورقة وبعدها اقلب الصفحة')}</${Hand}>`, 12),

        page(html`
          <${Reveal} id="w9"><${OL} items=${A ? ['الـ semicolon بعد include: <b>syntax</b>. احذفها. (الـ <bdi dir="ltr">g++</bdi> بيدّي warning بس ‡.)', 'المجموع بادئ من 1: <b>logic</b>. ابدأ من <code>0</code>.', 'الجمع مكتوب بالعكس: <b>syntax</b>. الصح:<span class="ltr"><code>total = total + number[i];</code></span>', 'القسمة على صفر: <b>run-time</b>. الصح:<span class="ltr"><code>average = total/50;</code></span>', 'علامة <code>&gt;&gt;</code> مع cout: <b>syntax</b>. الصح <code>&lt;&lt;</code>.'] : ['<code>#include &lt;iostream&gt;;</code> <b>Syntax</b>: no semicolon there. (g++ gives only a warning ‡.)', '<code>total =1</code> <b>Logic</b>: start from 0.', '<code>total + number[i] = total;</code> <b>Syntax</b>: write <code>total = total + number[i];</code>', '<code>total/0</code> <b>Run-time</b>: division by zero. Write <code>total/50</code>.', '<code>&gt;&gt; average</code> <b>Syntax</b>: cout uses <code>&lt;&lt;</code>.']} /><${Gap} />
            <${Prog} n="fix25" sm=${true} from=${4} to=${13} /><${Gap} />${S('1 to 50 give 25.5. float and 50.0 are our improvement: int / int would print 25.', 'الأرقام من 1 لـ 50 بتدّي 25.5. الـ float والـ 50.0 تحسين من عندنا، لأن int على int هيطبع 25.')}</${Reveal}>`, 12),

        page(html`
          <${H2}>${t('Five errors, once more', 'خمس غلطات كمان')}</${H2}>
          <${Box} kind="exam" title="Exam 2021/22"><div className="hf-cp6-sm"><${Code} lines=${['#include <iostream>', 'using namespace std', 'int main() {', ' double numbers[5] =', '   {7, 5, 6, 12, 35, 27};', ' double sum = 0;', ' double average;', ' for (int i=0; i<5; i--) {', '  sum += n;', ' cout << "Their Sum = "', '      << sum << endl;', ' average = sum / 5;', ' cout << "Their Average = "', '      << average << endl;', ' return 0;}']} /></div></${Box}>
          <${Hand}>${t('sum and average of the array: find 5 errors (5 marks)', 'مجموع ومتوسط الـ array: طلّع 5 غلطات (5 درجات)')}</${Hand}>`, 12),

        page(html`
          <${H3}>${t('The five errors of 2021/22', 'الخمس غلطات')}</${H3}>
          <${Reveal} id="w10"><${OL} items=${A ? ['الـ semicolon ناقصة بعد <code>std</code>.', 'ست قيم والحجم 5: اكتب الحجم 6، والشرط والقسمة معاه.', 'العدّاد بينقص: اكتب <code>i++</code>.', 'المتغير <code>n</code> مش متعرف: اكتب <code>numbers[i]</code>.', 'قوس قفل الـ for ناقص قبل أول cout.'] : ['The semicolon after <code>std</code> is missing.', 'Six initializers, size 5: write 6 (and i &lt; 6, sum / 6).', '<code>i--</code> never reaches the end: write <code>i++</code>.', '<code>n</code> is not declared: write <code>numbers[i]</code>.', 'The } of the for is missing before the first cout.']} /><${Gap} />
            <${Prog} n="fix21" sm=${true} from=${3} to=${13} /><${Gap} />${S('It prints Their Sum = 92 and Their Average = 15.3333.', 'بيطبع المجموع 92 والمتوسط 15.3333.')}</${Reveal}>`, 12),

        page(html`
          <${H2}>${t('The fractions question', 'سؤال fractions')}</${H2}>
          <${Box} kind="exam" title="Exam 2020/21, Sheet 2">${S('Array <b>fractions</b>: (1) constant arraySize = 10; (2) declare it as double, all 0; (3) name the fourth element and array element 4; (4) put 1.667 in element 9 and 3.333 in the seventh; (5) print elements 6 and 9 with two decimals; (6) print all with a for. <b>(10 marks)</b>', 'الـ array اسمها <b>fractions</b>: عرّف الحجم ثابت 10، وعرّفها double وكلها أصفار، وسمّي العنصر الرابع و array element 4، وحط 1.667 في element 9 و 3.333 في السابع، واطبع 6 و 9 برقمين عشريين، واطبع الكل بـ for. <b>(10 درجات)</b>')}</${Box}>
          <${Reveal} id="w11"><${Prog} n="frac" sm=${true} to=${5} /><${Gap} />${S('(3) The fourth element is <code>fractions[3]</code>; array element 4 is <code>fractions[4]</code>. The <b>seventh</b> element has subscript 6.', 'العنصر الرابع مكانه 3، والـ element 4 مكانه 4. والعنصر <b>السابع</b> مكانه 6.')}</${Reveal}>
          <${Hand}>${t('parts 5 and 6: next page', 'طباعة العناصر في الصفحة الجاية')}</${Hand}>`, 6),

        page(html`
          <${Reveal} id="w12"><${Prog} n="frac" sm=${true} from=${5} /><${Gap} /><${ScrOf} n="frac" to=${9} /></${Reveal}>
          <${P} small=${true}>${X('... then fractions[8] = 0.00 and fractions[9] = 1.67. <code>fixed</code> ‡ and <code>setprecision(2)</code> need <code>&lt;iomanip&gt;</code>. Unlike setw, they stay active.', 'وبعدهم مكان 8 بـ 0.00 ومكان 9 بـ 1.67. الـ <code>fixed</code> ‡ والـ <code>setprecision(2)</code> محتاجين <code>&lt;iomanip&gt;</code>، وبيفضلوا شغالين عكس setw.')}</${P}>`, 6),

        page(html`
          <${H2}>${t('Letters in an array ‡', 'حروف في array ‡')}</${H2}>
          <${P} small=${true}>${X('Not in the slides, but the 2020/21 final asked it ‡. A text is an array of <b>char</b> that ends with the <b>null character \\0</b>.', 'مش في السلايدز، بس فاينال <bdi dir="ltr">2020/21</bdi> سأل عليها ‡. الكلمة ممكن تبقى array من <b>char</b> وآخرها الـ <b>null character</b>:<span class="ltr">\\0</span>')}</${P}>
          <${Prog} n="chars" />
          <${Row} v=${['T', 'r', 'e', 'e', '\\0']} />
          <${UL} items=${A ? ['مع double quotes الـ null بيتضاف لوحده، فالحجم <b>5</b> ‡.', 'مع حروف منفصلة لازم تكتبه بإيدك ‡. من غيره دي مش string سليمة، والطباعة بتكمل بعد آخرها.', 'الحجم 80 تمام والباقي أصفار. لكن الحجم 4 للكلمة دي <b>compilation error</b> ‡.', 'هنا <code>cout &lt;&lt; plant;</code> بتطبع <b>الكلام</b> مش العنوان ‡.'] : ['Double quotes add the \\0 for you, so there are <b>5</b> elements ‡.', "Single letters: write '\\0' yourself ‡. Without it this is not a proper string, and cout reads past its end.", '<code>char plant[80] = "Tree";</code> is fine, the rest is 0. Size 4 is a <b>compilation error</b> ‡.', 'Here <code>cout &lt;&lt; plant;</code> prints the <b>text</b>, not the address ‡.']} />`, 13),

        page(html`
          <${Box} kind="exam">${mq('inc', /incorrect initialization/)}</${Box}>
          <${Dumb} qa=${A ? [['ليه العد بيبدأ من 0؟', 'لأن الـ index هو عدد العناصر اللي <b>قبل</b> العنصر.'], ['ينفع أكبّر الـ array بعد التعريف؟', 'لأ. الـ <b>fixed size</b> هو العيب المكتوب في الـ Lab.']] : [['Why does counting start at 0?', 'The index is the number of elements <b>before</b> the element.'], ['Can I make the array bigger later?', 'No. <b>Fixed size</b> is the disadvantage the lab lists.']]} />`, 13),

        page(html`
          <${H2}>${t('Lab 6 assignment (1)', 'واجب Lab 6 (الأول)')}</${H2}>
          <${Box} kind="exam" title="Lab 6">${S('<b>Student Grades:</b> take four student grades and print them, using arrays.', 'درجات الطلاب: خد درجات أربع طلاب واطبعهم باستخدام array.')}</${Box}>
          <${Reveal} id="g1"><${Prog} n="grades" sm=${true} /><${Gap} />${S('For 80 75.5 90 66 the last line is: The grades are: 80 75.5 90 66', 'آخر سطر بيطلع:<span class="ltr">The grades are: 80 75.5 90 66</span>')}</${Reveal}>
          <${Box} kind="brain">${S('<b>Grocery Store:</b> take the number of items and their prices, print the most expensive item and the total. How is the size still <b>constant</b>?', 'محل البقالة: خد عدد الأصناف وأسعارهم، واطبع أغلى صنف والمجموع. إزاي الحجم يفضل <b>ثابت</b>؟')}</${Box}>`, 11),

        page(html`
          <${H2}>${t('Lab 6 assignment (2)', 'واجب Lab 6 (التاني)')}</${H2}>
          <${Reveal} id="g2"><${Prog} n="shop" sm=${true} /><${Gap} />${S('4 items: 25.5, 120, 60, 14.5. It prints Item 2, price 120 and Total = 220.', 'مع أربع أسعار (25.5 و 120 و 60 و 14.5) الأغلى الصنف 2 بسعر 120، والمجموع 220.')}</${Reveal}>
          <${P} small=${true}>${X('A large array (100), only the first n places used. The <b>index</b> of the maximum gives the item number (index + 1) and the price.', 'عرّف array كبيرة (100) واستخدم أول n مكان بس. جربناه بأربع أسعار. احفظ <b>مكان</b> الأغلى، لأنه بيدّيك رقم الصنف (المكان زائد 1) والسعر.')}</${P}>`, 11),

        page(html`
          <${Bullets} items=${A ? ['الـ array: حجم ثابت، نفس النوع، وأماكن جنب بعض.', 'أول index هو 0، والأخير الحجم ناقص 1.', 'العنصر الرابع مكانه <b>3</b>. لكن array element 4 مكانه <b>4</b>.', 'الـ memory حسب <b>النوع والحجم</b>، مش اللي اتملا.', 'قيم أقل: الباقي أصفار. قيم أكتر: <b>error</b>.', 'الـ loop من 0 وبعلامة أصغر من بس.', 'علامة <code>&amp;</code> للعنوان، واسم الـ array لوحده هو عنوان أول عنصر.', 'عدد العناصر: حجم الكل على حجم عنصر واحد.', 'المجموع يبدأ من 0، والأكبر من <b>أول عنصر</b>.', 'سطرين تحت if محتاجين أقواس.', 'الـ parallel arrays: نفس الـ index لنفس الشخص.'] : ['Array: fixed size, same type, adjacent memory.', 'First index 0, last index size - 1.', 'The fourth element is <b>[3]</b>; array element 4 is <b>[4]</b>.', 'Memory depends on <b>type and size</b>, not on what is filled.', 'Fewer initializers: zeros. More: <b>compilation error</b>.', 'Loop from 0 with &lt;, not &lt;=.', '&amp; gives the address; the name alone is the address of the first element.', 'Count = sizeof(a) / sizeof(a[0]).', 'sum starts from 0, max from the <b>first element</b>.', 'Two lines under an if need braces.', 'Parallel arrays: same index, same person.']} />`, 0),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You own a row of boxes', 'بقى عندك صف خانات')}</${H1}>
            <${P}>${t('Next chapter: rows and columns, the two-dimensional array.', 'الفصل الجاي: صفوف وأعمدة، يعني array ببُعدين.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [6], t: Date.now() } }}>${t('Take the Lecture 6 quiz', 'حل كويز المحاضرة 6')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 6, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 6, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`, 0)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
