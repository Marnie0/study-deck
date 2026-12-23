// Head First chapter for Computer Programming Lecture 7 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Two-dimensional arrays: rows and columns, subscripts, initializer lists, nested loops, printing as a table, reading, adding and multiplying matrices, sums, the diagonal,
// the table question, the lab assignment, find the error. Every fact comes from the lecture's notes; every program was compiled and run with g++; what is ours says "ours".
(function () {
  const H = window.HF; H.chapters.cp = H.chapters.cp || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-cp7')) {
    const s = document.createElement('style'); s.id = 'hf-css-cp7';
    s.textContent = `
.hfb .hf-code, .hfb .hf-cp7-tb, .hfb .hf-mcq pre, .hfb .hf-cp7-fill{ font-variant-ligatures:none; }
.hfb .hf-cp7-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-cp7-tb > span{ padding:4px 6px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; overflow-wrap:anywhere; }
.hfb .hf-cp7-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-cp7-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-cp7-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-cp7-tb.mono > span:not(.h):not(.k){ font-family:var(--mono); font-size:13px; } .hfb .hf-cp7-tb.mono > span{ text-align:center; padding:4px 3px; }
.hfb .hf-cp7-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-cp7-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; }
.hfb .hf-cp7-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); }
.hfb .hf-cp7-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-cp7-two p{ line-height:1.52; }
.hfb .hf-cp7-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; }
.hfb .hf-cp7-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-cp7-ol li > i{ position:absolute; left:0; top:0; width:20px; height:20px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/20px var(--body); text-align:center; }
.hf-ar .hf-cp7-ol li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-cp7-ol li > i{ left:auto; right:0; top:1px; }
.hfb .hf-cp7-out{ margin:0; font:600 13.5px/1.42 var(--mono); white-space:pre; direction:ltr; text-align:left; border:1.5px solid var(--hf-line); border-radius:6px; padding:6px 10px; background:var(--paper); color:var(--ink); overflow:hidden; font-variant-ligatures:none; }
.hfb .hf-cp7-out small{ display:block; font:700 12px/1.3 var(--body); color:var(--hf-k); }
.hfb .hf-cp7-game{ border:2px solid var(--hf-line); border-radius:8px; padding:9px; display:grid; gap:8px; background:var(--paper); }
.hfb .hf-cp7-fill{ display:grid; gap:4px; direction:ltr; margin:0 auto; } .hfb .hf-cp7-fill button{ width:46px; height:34px; border:1.6px solid var(--hf-line); border-radius:6px; background:var(--paper); color:var(--ink); font:700 16px/1 var(--mono); cursor:pointer; }
.hfb .hf-cp7-fill button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-cp7-fill button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-cp7-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:38px; } .hf-ar .hf-cp7-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
`;
    document.head.appendChild(s);
  }

  // tap a box to change its number, then check: what does each initializer list give?
  const FL = [{ id: 'a', code: ['int t[2][3] =', '      { {1}, {2, 3} };'], v: [1, 0, 0, 2, 3, 0] }, { id: 'b', code: ['int t[2][3] = { 1, 2, 3 };'], v: [1, 2, 3, 0, 0, 0] }];
  function FillGame({ Code }) {
    const ar = useAr(), [v, setV] = H.K.useSlot('fill', {}), [ck, setCk] = H.K.useSlot('fill:c', false), all = FL.every(f => f.v.every((x, j) => v[f.id + j] === x));
    return html`<div className="hf-cp7-game hf-in">${FL.map(f => html`<div key=${f.id} style=${{ display: 'grid', gap: '6px' }}><${Code} lines=${f.code} /><div className="hf-cp7-fill" style=${{ gridTemplateColumns: 'repeat(3, 46px)' }}>${f.v.map((x, j) => { const k = f.id + j, p = v[k]; return html`<button key=${j} className=${ck ? (p === x ? 'ok' : 'no') : ''} aria-label=${'row ' + Math.floor(j / 3) + ' column ' + j % 3} onClick=${() => { setCk(false); setV(Object.assign({}, v, { [k]: p == null ? 0 : (p + 1) % 4 })); }}>${p == null ? '?' : p}</button>`; })}</div></div>`)}
      <p className="hf-cp7-fb">${!ck ? (ar ? 'اضغط على كل خانة لحد ما تظهر القيمة الصح.' : 'Tap each box until it shows the right value.') : all ? (ar ? 'تمام! الأقواس هي اللي بتفرق.' : 'Exactly. The braces make the difference.') : (ar ? 'لسه. بالأقواس كل صف بيكمّل أصفار لوحده، ومن غيرها بنملا الصف الأول الأول.' : 'Not yet. With braces each row is completed with zeros; without them the first row fills up first.')}</p>
      <div className="hf-row"><button className="hf-btn solid" onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { const n = {}; FL.forEach(f => f.v.forEach((x, j) => { n[f.id + j] = x; })); setV(n); setCk(true); }}>${ar ? 'ورّيني الإجابات' : 'Show the answers'}</button></div></div>`;
  }

  H.chapters.cp[7] = {
    title: 'Two-Dimensional Arrays', kicker: 'Chapter 7', run: 'two-dimensional arrays',
    ar: { title: 'الـ 2D arrays: صفوف وأعمدة', kicker: 'الفصل 7', run: 'الـ 2D arrays' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Code, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 7), arQ = ((window.AR && window.AR.cp && window.AR.cp.lectures && window.AR.cp.lectures[7]) || {}).quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false), PQ = t('Practice questions', 'أسئلة تدريب'), SH = t("The doctors' sheets", 'من الـ sheets بتاعة الدكاترة'), LX = t('Lecture example', 'مثال المحاضرة');
      // part menu: names of the notes sections
      const SEC = A ? ["الـ multidimensional arrays: array بأكتر من بُعد", "الـ 2D array: صفوف وأعمدة", "الـ subscripts: رقم الصف ورقم العمود", "الـ initialization: تدي قيم وقت الـ declaration", "الـ nested loops: إزاي تلف على كل العناصر", "الطباعة على شكل جدول", "القراية من الـ user (لاب 7، المثال الأول)", "جمع مصفوفتين", "ضرب مصفوفتين", "مجموع كل العناصر", "مجموع الـ diagonal", "سؤال محلول: الـ array اللي اسمها table (شيت 6)", "واجب اللاب: عملية بين اتنين array حسب الـ operator", "طلّع الغلطة: تدريب"]
        : ["Multidimensional arrays", "Two-dimensional arrays: rows and columns", "Row and column subscripts", "Initializing a two-dimensional array", "Nested loops: visiting every element", "Printing in rows and columns", "Reading from the user (Lab 7, Example 1)", "Adding two matrices", "Multiplying two matrices", "Sum of all the elements", "Sum of the diagonal elements", "Worked question: the array table (Sheet 6)", "Lab assignment: +, -, * or / on two arrays", "Find the error: practice"];
      let secWas = -1;
      const page = (el, sec) => { const go = typeof sec === 'number' && sec !== secWas && (sec > 0 || secWas < 0); if (go) secWas = sec; return { el, sec: typeof sec === 'number' ? (go ? SEC[sec] : undefined) : sec }; };
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const OL = ({ items, from = 1 }) => html`<ol className="hf-cp7-ol hf-in">${items.map((x, i) => html`<li key=${i}><i>${i + from}</i>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows, mono }) => html`<div className=${'hf-cp7-tb hf-in' + (mono ? ' mono' : '')} dir=${mono ? 'ltr' : null} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-cp7-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      const Out = ({ lines, label }) => html`<div className="hf-cp7-out hf-in"><small>${label || 'Output'}</small>${lines.join('\n')}</div>`;
      const steps = t('Solve it step by step', 'الحل خطوة خطوة');
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Your exam seat is "row 3, seat 7". Your friend wrote only "seat 7" on his hand. Can he find his chair? How many numbers does he need? (our example)', 'مكانك في لجنة الامتحان: الصف 3 والكرسي 7. صاحبك كتب على إيده "كرسي 7" بس. هيعرف يوصل؟ محتاج كام رقم؟ (مثال من عندنا)')}</${Box}>
          <${P} small=${true}>${X('In Lecture 6 one number was enough: <code>x[7]</code>. This chapter puts the values in <b>rows and columns</b>, so every element needs <b>two</b> numbers.', 'في المحاضرة 6 رقم واحد كان كفاية: <code>x[7]</code>. الفصل ده بيحط القيم في <b>صفوف وأعمدة</b>، فكل عنصر محتاج <b>رقمين</b>.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('True, but not written on the slides, or the slide has a mistake.', 'معلومة صح بس مش مكتوبة في السلايدز، أو السلايد فيه غلطة.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Every program here was compiled and run.', 'كل برنامج هنا اتعمله compile واشتغل فعلًا.')}</${Hand}>`, 0),

        page(html`
          <div className="hf-open"><div className="hf-chap"><span className="n">7</span><span className="t">${t('two-dimensional arrays', 'الـ 2D arrays')}</span></div></div>
          <${H1}>${t('Rows meet columns', 'لما الصف يقابل العمود')}</${H1}>
          <${Talk} who="dev">${t('I have 5 rows with 5 numbers each. Do I make five arrays?', 'عندي 5 صفوف وكل صف فيه 5 أرقام. أعمل خمس arrays؟')}</${Talk}>
          <${Talk} who="table" flip=${true}>${t('One is enough. Give me two sizes, and call every element by its row and its column.', 'واحدة كفاية. إديني حجمين، ونادي كل عنصر برقم صفه ورقم عموده.')}</${Talk}>
          <${Box} kind="exam" title=${t('Why this chapter pays', 'الفصل ده بيجيب درجات')}>${S('A <b>10 mark</b> question came from here in 2021/22 (the array "table"), 2023/24 (sum of the diagonal) and 2024/25 (what is displayed?). All are solved in this chapter.', 'سؤال بـ <b>10 درجات</b> جه من هنا في 3 سنين: الـ array اللي اسمها table، ومجموع الـ diagonal، وسؤال output. كلهم محلولين في الفصل ده.')}</${Box}>`, 0),

        page(html`
          <${H2}>${t('More than one dimension', 'أكتر من بُعد واحد')}</${H2}>
          <${Def}>${X('Arrays with <b>two or more dimensions</b> are known as <b>multidimensional arrays</b>.', 'أي array ليها <b>بُعدين أو أكتر</b> اسمها <b>multidimensional array</b>.')}</${Def}>
          <${P} small=${true}>${X('C++ allows them, and they can have more than two dimensions. The general form of the declaration:', 'لغة <bdi dir="ltr">C++</bdi> بتسمح بيها، وممكن الأبعاد تزيد عن اتنين. الشكل العام للـ declaration:')}</${P}>
          <${Code} lines=${['type name[size1][size2]', '         ...[sizeN];']} />
          <${TB} cols="44px 74px 1fr 1fr" rows=${A ? [['', 'Shape', 'العناصر', 'الكود'], ['1D', '<bdi dir="ltr">(4)</bdi>', '4', '<code>x[4]</code>'], ['2D', '<bdi dir="ltr">(2, 3)</bdi>', '<bdi dir="ltr">2 × 3 = 6</bdi>', '<code>x[2][3]</code>'], ['3D', '<bdi dir="ltr">(4, 3, 2)</bdi>', '<bdi dir="ltr">4 × 3 × 2 = 24</bdi>', '<code>x[4][3][2]</code>']] : [['', 'Shape', 'Elements', 'C++ form'], ['1D', '(4)', '4', '<code>x[4]</code>'], ['2D', '(2, 3)', '2 × 3 = 6', '<code>x[2][3]</code>'], ['3D', '(4, 3, 2)', '4 × 3 × 2 = 24', '<code>x[4][3][2]</code>']]} />
          <${P} small=${true}>${X("The figure's values: 1D is 7 2 9 10; 2D is 5.2 3.0 4.5 over 9.1 0.1 0.3; 3D is a box of numbers.", 'القيم اللي في الرسمة، الـ 1D وبعدها صفين الـ 2D:<span class="ltr">7 2 9 10</span><span class="ltr">5.2 3.0 4.5 / 9.1 0.1 0.3</span>والـ 3D شكلها صندوق أرقام.')}</${P}>
          <${Hand}>${t('new dimension = new direction = one more subscript', 'كل بُعد جديد: اتجاه جديد و subscript زيادة')}</${Hand}>`, 0),

        page(html`<${Fig} name="cp-2d-box3" head=${t('int threedim[3][3][3]; the slide draws the tables one behind the other', 'الـ 3D array: السلايد راسم الجداول ورا بعض')} />
          <${Hand}>${t('231 on the figure: Array 2, Row 3, Column 1', 'الرقم 231 في الرسمة: الجدول 2، الصف 3، العمود 1')}</${Hand}>`, 0),

        page(html`<${Box} kind="exam" title=${PQ}>${pq('p-27', /^How many integers can be stored/)}</${Box}>
          <${Reveal} id="r-24" label=${X('And int t[2][3][4]?', 'طب و <bdi dir="ltr">int t[2][3][4];</bdi> فيها كام؟')}><${P} small=${true}>${X('2 × 3 × 4 = <b>24</b> elements. The first is <code>t[0][0][0]</code>, the last is <code>t[1][2][3]</code>: each size minus 1.', 'عددهم <b>24</b> عنصر. الأول <code>t[0][0][0]</code>، والأخير <code>t[1][2][3]</code>، يعني كل حجم ناقص واحد.')}</${P}></${Reveal}>`, 0),

        page(html`
          <${H2}>${t('The 2D array', 'الـ 2D array')}</${H2}>
          <${Def}>${X('The <b>two-dimensional array</b> is the <b>simplest form</b> of the multidimensional array: a <b>list of one-dimensional arrays</b>.', 'الـ <b>2D array</b> هي <b>أبسط شكل</b> من الـ multidimensional array: عبارة عن <b>list من الـ 1D arrays</b>.')}</${Def}>
          <${UL} items=${A ? ['في اللاب بنفس المعنى: تتخيلها <b>array of arrays</b>.', 'بتمثل غالبًا <b>tables of values</b>: معلومات مترتبة في <b>صفوف وأعمدة</b>.', 'لو فيها m صفوف و n أعمدة اسمها <b>m-by-n array</b>، وعدد عناصرها m في n.'] : ['The lab says the same: it can be visualized as an <b>array of arrays</b>.', 'It often represents <b>tables of values</b>: information arranged in <b>rows and columns</b>.', 'With m rows and n columns it is called an <b>m-by-n array</b>, and it has m × n elements.']} />
          <${Talk} who="dev">${t('Can row 0 be int and row 1 be double?', 'ينفع الصف 0 يبقى int والصف 1 double؟')}</${Talk}>
          <${Talk} who="compiler" flip=${true}>${t('No. You write one type in the declaration, so all my elements have that type.', 'لأ. إنت كاتب نوع واحد في الـ declaration، فكل العناصر من النوع ده.')}</${Talk}>
          <${Grow} /><${Hand}>${t('rows go across, columns go down', 'الصف بالعرض، والعمود بالطول')}</${Hand}>`, 1),

        page(html`
          <${H2}>${t('Declaring it', 'الـ declaration')}</${H2}>
          <${Code} lines=${['type arrayName[x][y];']} />
          <${TB} cols="92px 1fr" rows=${A ? [['الجزء', 'معناه'], ['type', 'أي data type صحيح في <bdi dir="ltr">C++</bdi>'], ['arrayName', 'أي identifier صحيح في <bdi dir="ltr">C++</bdi>'], ['x', 'عدد <b>الصفوف</b>'], ['y', 'عدد <b>الأعمدة</b>']] : [['Part', 'Meaning'], ['type', 'any valid C++ data type'], ['arrayName', 'a valid C++ identifier'], ['x', 'the number of <b>rows</b>'], ['y', 'the number of <b>columns</b>']]} />
          <${P} small=${true}>${X('The lab writes it <code>dataType arrayName[row][column];</code>', 'في اللاب مكتوبة كده:<span class="ltr">dataType arrayName[row][column];</span>')}</${P}>
          <${TB} cols="1.4fr 1fr 1fr" rows=${A ? [['المثال', 'الحجم', 'العناصر'], ['<code>int a[3][4];</code>', '3 صفوف، 4 أعمدة', '12'], ['<code>double arr[4][2];</code>', '4 صفوف، عمودين', '8']] : [['Example', 'Size', 'Elements'], ['<code>int a[3][4];</code>', '3 rows, 4 columns', '12'], ['<code>double arr[4][2];</code>', '4 rows, 2 columns', '8']]} />
          <${P} small=${true}>${X('Memory = rows × columns × size of one element. <code>int a[3][4]</code>: 12 × 4 = <b>48 bytes</b> when an int is 4 bytes ‡.', 'المساحة في الـ memory: الصفوف في الأعمدة في حجم العنصر. لو الـ int بـ 4 bytes ‡:<span class="ltr">3 × 4 × 4 = 48 bytes</span>')}</${P}>`, 1),

        page(html`<${Box} kind="exam">${mq('x-34', /^The declaration int arr\[3\]\[4\]/)}<${Gap} h=${12} />${mq('x-type', /^All elements in a 2D array/)}</${Box}>`, 1),

        page(html`<${Fig} name="cp-2d-index" head=${t('Tap an element and read its two numbers', 'اضغط على عنصر واقرا رقمينه')} />`, 2),

        page(html`
          <${H2}>${t('Two subscripts: row, then column', 'رقمين: الصف وبعده العمود')}</${H2}>
          <${TB} mono=${true} cols="48px 1fr 1fr 1fr 1fr" rows=${[['', 'Col 0', 'Col 1', 'Col 2', 'Col 3'], ...[0, 1, 2].map(i => ['Row ' + i].concat([0, 1, 2, 3].map(j => `a[${i}][${j}]`)))]} />
          <${UL} items=${A ? ['المتعارف عليه: <b>الأول رقم الصف</b> و<b>التاني رقم العمود</b>.', 'في <code>a[2][1]</code>: الـ a اسم الـ array، والـ 2 الـ row subscript، والـ 1 الـ column subscript.', 'العد من <b>0</b>: آخر عنصر في <code>int a[3][4];</code> هو <code>a[2][3]</code> مش <code>a[3][4]</code>.', 'رسمة اللاب مسمية الصفوف Row1 و Row2 والأعمدة Col1 و Col2، بس أول خانة مكتوب فيها <code>Arr[0][0]</code>. يعني الصف رقم n الـ subscript بتاعه <bdi dir="ltr">n − 1</bdi>.'] : ['By convention the <b>first identifies the row</b> and the <b>second identifies the column</b>.', 'In <code>a[2][1]</code>: a is the array name, 2 is the row subscript, 1 is the column subscript.', 'Subscripts start at <b>0</b>: the last element of <code>int a[3][4];</code> is <code>a[2][3]</code>, not <code>a[3][4]</code>.', 'The lab figure labels Row1, Row2, ... and Col1, Col2, ..., but its first box is <code>Arr[0][0]</code>. The nth row has subscript n − 1.']} />
          <${Hand} red=${true}>${t('"3rd row" is subscript 2', 'الصف التالت رقمه 2')}</${Hand}>`, 2),

        page(html`<${Box} kind="exam" title=${LX}>${mq('x-01', /what does this statement take/)}</${Box}>
          <${Hand}>${t('0 = the 1st row, 1 = the 2nd element', 'الـ 0 يعني الصف الأول، والـ 1 يعني تاني عنصر')}</${Hand}>`, 2),

        page(html`
          <${Box} kind="watch">${S('<b>No commas!</b> <code>a(0, 1)</code> will try to <b>call a function a</b>: a syntax error. Our compiler says: <code>\'a\' cannot be used as a function</code>. And <code>a[0, 1]</code> does not mean row 0, column 1: each subscript needs its own brackets ‡.', '<b>ممنوع الـ comma!</b> لو كتبت <code>a(0, 1)</code> الـ compiler هيحاول <b>ينادي function اسمها a</b>، وده syntax error:<span class="ltr">\'a\' cannot be used as a function</span>وكمان <code>a[0, 1]</code> مش معناها الصف 0 والعمود 1. كل رقم ليه قوسين لوحده ‡.')}</${Box}>
          <${Box} kind="exam" title=${LX}>${mq('x-paren', /prints the element in row 0 and column 1/)}</${Box}>`, 2),

        page(html`<${Box} kind="exam" title=${PQ}>${pq('p-70', /5,10,15,20/)}</${Box}>
          <${Reveal} id="s-70" label=${steps}><${TB} cols="78px 1fr 44px" rows=${A ? [['العنصر', 'فين؟', 'القيمة'], ['<code>a[0][3]</code>', 'أول صف، رابع عنصر', '20'], ['<code>a[2][1]</code>', 'تالت صف، تاني عنصر', '50'], ['+', 'جمع مش طباعة ورا بعض', '<b>70</b>']] : [['Element', 'Where', 'Value'], ['<code>a[0][3]</code>', '1st row, 4th element', '20'], ['<code>a[2][1]</code>', '3rd row, 2nd element', '50'], ['+', 'adds the two values', '<b>70</b>']]} /></${Reveal}>`, 2),

        page(html`
          <${H2}>${t('Values in the declaration', 'القيم في سطر الـ declaration')}</${H2}>
          <${P} small=${true}>${X('A multidimensional array can be <b>initialized in its declaration</b> much like a one-dimensional array, by specifying <b>bracketed values for each row</b>.', 'ينفع تدي القيم <b>في نفس سطر الـ declaration</b> زي الـ 1D، وبتكتب <b>قيم كل صف جوّه أقواس</b>.')}</${P}>
          <${H3}>${t('Full list', 'قايمة كاملة')}</${H3}>
          <${Code} lines=${['int b[2][2] =', '      { {1, 2}, {3, 4} };']} />
          <${TB} mono=${true} cols="1fr 1fr 1fr 1fr" rows=${[['b[0][0]', 'b[0][1]', 'b[1][0]', 'b[1][1]'], ['1', '2', '3', '4']]} />
          <${H3}>${t('A value is missing', 'فيه قيمة ناقصة')}</${H3}>
          <${Code} lines=${['int b[2][2] =', '      { {1}, {3, 4} };']} />
          <${TB} mono=${true} cols="1fr 1fr 1fr 1fr" rows=${[['b[0][0]', 'b[0][1]', 'b[1][0]', 'b[1][1]'], ['1', '<b>0</b>', '3', '4']]} />
          <${Grow} /><${Hand}>${t('missing values become 0', 'أي قيمة ناقصة بتبقى 0')}</${Hand}>`, 3),

        page(html`<${Fig} name="cp-2d-init" head=${t('Follow every value to its box', 'امشي مع كل قيمة لحد خانتها')} />`, 3),

        page(html`
          <${H2}>${t('Three rows of four', 'تلات صفوف في أربع أعمدة')}</${H2}>
          <${Code} lines=${['int a[3][4] = {', '  {0, 1, 2, 3},    // row 0', '  {4, 5, 6, 7},    // row 1', '  {8, 9, 10, 11}   // row 2', '};']} />
          <${P} small=${true}>${X('The <b>nested braces are optional</b>: they only indicate the intended row. This gives the same array, because the values fill it <b>row by row</b>:', 'الأقواس الداخلية <b>اختيارية</b>: بتوضح الصف وخلاص. ده بيدّي نفس الـ array لأن القيم بتتملى <b>صف صف</b>:')}</${P}>
          <${Code} lines=${['int a[3][4] =', '  {0,1,2,3,4,5,6,7,8,9,10,11};']} />
          <${H3}>${t('The lab example, two ways: write one', 'مثال اللاب بطريقتين: اكتب واحدة')}</${H3}>
          <${Code} lines=${['int arr[4][2] =', '  { {1234,56}, {1212,33},', '    {1434,80}, {1312,78} };']} />
          <${Code} lines=${['int arr[4][2] =', '  { 1234,56, 1212,33,', '    1434,80, 1312,78 };']} />`, 3),

        page(html`<${H2}>${t('Sharpen your pencil: fill the boxes', 'املا الخانات بإيدك')}</${H2}><${FillGame} Code=${Code} />`, 3),

        page(html`
          <${H2}>${t('Three rules about lists', 'تلات قواعد للقايمة')}</${H2}>
          <${OL} items=${A ? ['<b>لو القيم ناقصة، الأقواس بتفرق.</b> الأولى صفوفها<span class="ltr">1 0 0 / 2 3 0</span>والتانية<span class="ltr">1 2 3 / 0 0 0</span>'] : ['<b>With missing values the braces matter.</b> The first gives rows 1 0 0 and 2 3 0, the second gives 1 2 3 and 0 0 0.']} />
          <${Code} lines=${['int t[2][3] = { {1}, {2, 3} };', 'int t[2][3] = { 1, 2, 3 };']} />
          <${OL} from=${2} items=${A ? ['<b>قيم أكتر من المكان</b>: compilation error.'] : ['<b>Too many values</b> is a compilation error.']} />
          <${Code} lines=${['int b[2][2] = { {1,2,3}, {4} };', '// too many initializers']} />
          <${OL} from=${3} items=${A ? ['الحجم <b>الأول بس</b> ينفع يتساب فاضي لو فيه قايمة قيم ‡.'] : ['Only the <b>first</b> size may be left empty when there is an initializer list ‡.']} />
          <${Code} lines=${['int b[][2] = { {1,2}, {3,4} };', '// accepted', 'int b[2][] = { {1,2}, {3,4} };', '// not accepted']} />
          <${Grow} /><${Hand}>${t('the compiler can count rows, not columns', 'الـ compiler يعرف يعد الصفوف، مش الأعمدة')}</${Hand}>`, 3),

        page(html`<${Box} kind="exam" title=${LX}>${mq('x-b01', /what is the value of b\[0\]\[1\]/)}</${Box}>
          <${Hand}>${t('garbage only when there is no list at all', 'الـ garbage بس لما مفيش قايمة خالص')}</${Hand}>`, 3),

        page(html`<${Box} kind="exam">${mq('x-y12', /int y\[3\]\[3\]/)}</${Box}>
          <${Reveal} id="s-y12" label=${steps}><${TB} mono=${true} cols="52px 1fr 1fr 1fr" rows=${[['', '0', '1', '2'], ['row 0', '1', '2', '3'], ['row 1', '4', '5', '<b>6 ←</b>'], ['row 2', '7', '8', '9']]} /></${Reveal}>`, 3),

        page(html`<${Box} kind="exam">${mq('x-init', /^A one-dimensional array can be initialized/)}</${Box}>
          <${Box} kind="exam" title=${PQ}>${pq('p-flat', /^For a 3-by-4 array/)}</${Box}>`, 3),

        page(html`
          <${H2}>${t('Two loops, one inside the other', 'اتنين loops، واحدة جوّه التانية')}</${H2}>
          <${Def}>${X('A 2D array needs <b>two nested for loops</b>: the outer loop (i) goes over the <b>rows</b>, the inner loop (j) goes over the <b>columns</b>.', 'الـ 2D array محتاجة <b>اتنين for جوّه بعض</b>: الخارجية (i) بتلف على <b>الصفوف</b>، والداخلية (j) على <b>الأعمدة</b>.')}</${Def}>
          <${P} small=${true}>${X('For each value of i the inner loop runs <b>completely</b>, so we go row by row. Index trace of <code>{ {4, 7, 1}, {5, 2, 9} }</code>:', 'مع كل قيمة للـ i الـ loop الداخلية بتلف <b>لفة كاملة</b>، فبنمشي صف صف. ده تتبع الـ array دي:<span class="ltr">{ {4, 7, 1}, {5, 2, 9} }</span>')}</${P}>
          <${TB} mono=${true} cols="50px 1fr 1fr 1.6fr 1fr" rows=${[['Step', 'i', 'j', 'Element', 'Value'], ...[4, 7, 1, 5, 2, 9].map((v, q) => [String(q + 1), String(Math.floor(q / 3)), String(q % 3), `a[${Math.floor(q / 3)}][${q % 3}]`, String(v)])]} />
          <${P} small=${true}>${X('2 × 3 = <b>6</b> times. j goes back to <b>0</b> every time i changes. Going over all the elements is called <b>traversing</b> the array.', 'اتنفذت <b>6</b> مرات. الـ j بترجع <b>0</b> كل ما الـ i تتغيّر. إنك تعدّي على كل العناصر اسمه <b>traversing</b>.')}</${P}>
          <${Hand}>${t('make this table in the exam', 'اعمل الجدول ده في الامتحان')}</${Hand}>`, 4),

        page(html`<${Fig} name="cp-2d-loop" head=${t('i waits while j runs', 'الـ i مستنية والـ j بتلف')} />`, 4),

        page(html`
          <${H2}>${t("The lecture's program", 'برنامج المحاضرة')}</${H2}>
          <${Code} lines=${['// array example', '#include <iostream>', 'using namespace std;', 'int main() {', '  // 5 rows and 2 columns', '  int a[5][2] = { {0,0}, {1,2},', '         {2,4}, {3,6}, {4,8} };', '  // output each value', '  for (int i=0; i<5; i++)', '    for (int j=0; j<2; j++) {', '      cout << "a[" << i << "]["', '           << j << "]: ";', '      cout << a[i][j] << endl;', '    }', '  return 0;', '}']} />
          <${P} small=${true}>${X('i stops at 5 and j at 2: the numbers of the declaration, in the same order.', 'الـ i بتقف عند 5 والـ j عند 2: نفس أرقام الـ declaration وبنفس الترتيب.')}</${P}>
          <${Hand}>${t('How many lines will it print? Guess first.', 'هيطبع كام سطر؟ خمّن الأول.')}</${Hand}>`, 4),

        page(html`
          <${H2}>${t('Ten lines, one for each element', 'عشر سطور، سطر لكل عنصر')}</${H2}>
          <${Out} lines=${['a[0][0]: 0', 'a[0][1]: 0', 'a[1][0]: 1', 'a[1][1]: 2', 'a[2][0]: 2', 'a[2][1]: 4', 'a[3][0]: 3', 'a[3][1]: 6', 'a[4][0]: 4', 'a[4][1]: 8']} />
          <${P} small=${true}>${X('<b>Read the cout piece by piece</b> (i = 3, j = 1):', '<b>اقرا الـ cout حتة حتة</b> (الـ i بـ 3 والـ j بـ 1):')}</${P}>
          <${TB} mono=${true} cols="1fr 1fr 1fr 1fr 1fr" rows=${[['"a["', 'i', '"]["', 'j', '"]: "'], ['a[', '3', '][', '1', ']:']]} />
          <${P} small=${true}>${X('The text is <b>in quotes</b>. i and j are <b>outside</b> the quotes, so their values are printed.', 'النص <b>جوّه علامات التنصيص</b>، والـ i والـ j <b>برّاها</b> عشان تتطبع قيمتهم.')}</${P}>
          <${P} small=${true}>${X('The outer loop has no braces here: it holds <b>one</b> statement, the inner loop. With a second one, such as <code>cout &lt;&lt; endl;</code>, it needs <b>{ }</b>.', 'الـ loop الخارجية هنا من غير أقواس لأن جواها <b>حاجة واحدة</b>: الـ loop الداخلية. لو زودت بعدها <code>cout &lt;&lt; endl;</code> لازم تحط <b>أقواس</b>.')}</${P}>`, 4),

        page(html`
          <${H2}>${t('Lab: print it like a table', 'اللاب: اطبعها كجدول')}</${H2}>
          <${Code} lines=${['// #include, using: as always', 'int main() {', '  int arr[4][2] =', '    { {10,11}, {20,21},', '      {30,31}, {40,41} };', '  cout << "Print 2-D Array : "', '       << "\\n";', '  for (int i=0; i<4; i++) {', '    for (int j=0; j<2; j++)', '      cout << arr[i][j]<<"\\t";', '    cout << endl;', '  }', '  return 0;', '}']} />
          <${Out} lines=${['Print 2-D Array :', '10      11', '20      21', '30      31', '40      41']} />
          <${Hand}>${X('<code>"\\t"</code> lines up the columns', 'الـ <code>"\\t"</code> بتظبط الأعمدة تحت بعض')}</${Hand}>`, 5),

        page(html`<${Fig} name="cp-2d-endl" head=${t('Where you put endl changes the output', 'مكان الـ endl بيغيّر الشكل')} />`, 5),

        page(html`<${Box} kind="exam" title=${PQ}>${pq('p-endl', /cout &lt;&lt; endl;\s*\}\s*What is printed/)}</${Box}>`, 5),

        page(html`
          <${H2}>${t('Now the user types (Lab 7, Example 1)', 'دلوقتي الـ user بيكتب (لاب 7، المثال الأول)')}</${H2}>
          <${P} small=${true}>${X('Same two loops, but with <code>cin &gt;&gt; num[i][j];</code>', 'نفس الـ loops، بس معاهم <code>cin &gt;&gt; num[i][j];</code>')}</${P}>
          <${Code} lines=${['#include <iostream>', 'using namespace std;', 'int main() {', '  int num[2][2];', '  cout << "2-D Array Input: "', '       << endl;', '  // store input in the array', '  for (int i=0; i<2; i++) {', '    for (int j=0; j<2; j++) {', '      cout << "num[" << i', '        << "][" << j << "] = ";', '      cin >> num[i][j];', '    }', '  }', '  // printing: next page']} />
          <${Talk} who="table">${t('The prompt shows the subscripts, so the user knows which box he is filling.', 'الرسالة بتوري الـ subscripts عشان الـ user يعرف بيملا أنهي خانة.')}</${Talk}>`, 6),

        page(html`
          <${H2}>${t('... and we print it back', '... وبعدها نطبعها')}</${H2}>
          <${Code} lines=${['cout << "The 2-D Array: "', '     << endl;', 'for (int n=0; n<2; n++) {', '  for (int j=0; j<2; j++)', '    cout << "\\t" << num[n][j];', '  cout << endl;', '}', 'return 0;', '}']} />
          <${Out} label=${t('Run (1, 12, 20, 40 are typed)', 'Run')} lines=${['2-D Array Input: ', 'num[0][0] = 1', 'num[0][1] = 12', 'num[1][0] = 20', 'num[1][1] = 40', 'The 2-D Array: ', '        1       12', '        20      40']} />
          <${P} small=${true}>${X('The row counter is called n here. The name does not matter; its <b>place</b> does: first brackets = row.', 'عدّاد الصفوف هنا اسمه n. الاسم مش فارق، <b>المكان</b> هو المهم: أول قوسين للصف.')}</${P}>`, 6),

        page(html`
          <${Box} kind="pencil"><${P} small=${true}>${X('This is how the <b>lab slide</b> writes the print part and the prompt. Find the mistakes before you open the answer.', 'كده <b>سلايد اللاب</b> كاتب الرسالة وجزء الطباعة. لاقي الغلطات قبل ما تفتح الإجابة.')}</${P}></${Box}>
          <${Code} lines=${['cout << "num[ << i << "]["', '     << j << "] = ";', '...', 'for (int n=0; n<2; n++ {', '  for (int j=0; j<2; j++)', '    cout << "\\t" << num[n][j]', '         << endl;']} />
          <${Reveal} id="r-lab"><${OL} items=${A ? ['علامة التنصيص بعد <code>num[</code> ناقصة ‡.', 'الـ <code>n++ {</code> ناقصها قوس الـ for المقفول ‡.', 'فيه قوس إغلاق ناقص للـ loop ‡.', 'الـ endl جوّه الـ loop الداخلية، فكل عنصر هينزل في سطر لوحده مش جدول 2 في 2 ‡.', 'والـ sample run كاتب <code>num[0][1]</code> مرتين، والأخيرة المفروض <code>num[1][1]</code> ‡.'] : ['The quote after <code>num[</code> is missing ‡.', '<code>n++ {</code> misses the closing <code>)</code> of the for ‡.', 'A closing brace is missing ‡.', 'endl is inside the inner loop: each element would be on its own line, not the 2-by-2 table shown ‡.', 'The sample run also writes num[0][1] twice; the last one is <b>num[1][1]</b> ‡.']} /></${Reveal}>`, 6),

        page(html`<${Fig} name="cp-mat-add" head=${t('Adding: C[i][j] = A[i][j] + B[i][j]', 'الجمع: كل عنصر مع اللي في نفس مكانه')} />`, 7),

        page(html`
          <${H2}>${t('Add two 3-by-5 matrices', 'اجمع مصفوفتين 3 في 5')}</${H2}>
          <${P} small=${true}>${X('Rule: the <b>same size</b>, and the <b>same position</b>.', 'القاعدة: <b>نفس الحجم</b>، و<b>نفس المكان</b>.')}</${P}>
          <${Code} lines=${['// adding two matrices', '#include <iostream>', 'using namespace std;', 'int main() {', '  int A[3][5],B[3][5],C[3][5];', '  for (int i=0; i<3; i++)', '    for (int j=0; j<5; j++)', '      cin >> A[i][j];', '  for (int i=0; i<3; i++)', '    for (int j=0; j<5; j++)', '      cin >> B[i][j];', '  for (int i=0; i<3; i++) {', '    for (int j=0; j<5; j++) {', '      C[i][j]=A[i][j]+B[i][j];', '      cout << C[i][j] << "\\t";', '    }', '    cout << endl;', '  }', '  return 0;', '}']} />
    `, 7),

        page(html`
          <${H2}>${t('Run it', 'شغّله')}</${H2}>
          <${P} small=${true}>${X('A = 1 to 15 and B = 10, 20, ..., 150, entered row by row:', 'المصفوفة A من 1 لـ 15، و B من 10 لـ 150 بزيادة 10، والإدخال صف صف:')}</${P}>
          <${Out} lines=${['11   22   33   44   55', '66   77   88   99   110', '121  132  143  154  165']} />
          <${P} small=${true}>${X('Check one: C[1][2] = A[1][2] + B[1][2] = 8 + 80 = <b>88</b>.', 'اتأكد من عنصر واحد:<span class="ltr">C[1][2] = 8 + 80 = <b>88</b></span>')}</${P}>
          <${Box} kind="watch" title=${t('On the slide ‡', 'في السلايد ‡')}>${S('It prints <code>cout &lt;&lt; C[i][j];</code> with no space and no endl: all 15 numbers would be stuck together. We added <code>"\\t"</code> and <code>endl</code>. The slides also write <code>void main</code>; standard C++ needs <code>int main</code>.', 'بيطبع <code>cout &lt;&lt; C[i][j];</code> من غير مسافة ولا endl، فالـ 15 رقم هيطلعوا لازقين. زودنا <code>"\\t"</code> و <code>endl</code>. وكمان كاتب <code>void main</code>، والـ standard محتاج <code>int main</code>.')}</${Box}>
          <${Talk} who="dev">${t('A is 3 by 5 and B is 5 by 3. Can I add them?', 'واحدة 3 في 5 والتانية 5 في 3. ينفع أجمعهم؟')}</${Talk}>
          <${Talk} who="table" flip=${true}>${t('No. Both have 15 elements, but not the same size.', 'لأ. الاتنين فيهم 15 عنصر، بس الحجم مش واحد.')}</${Talk}>`, 7),

        page(html`
          <${H2}>${t('The user picks the size', 'الـ user بيختار الحجم')}</${H2}>
          <${P} small=${true}>${X('Lab 7, Example 2. The first two lines as always, then:', 'لاب 7، المثال التاني. أول سطرين زي كل مرة، وبعدهم:')}</${P}>
          <${Code} lines=${['int main() {', '  int m1[5][5], m2[5][5],', '      m3[5][5], i, j, r, c;', '  cout << "Rows (max 5): ";', '  cin >> r;', '  cout << "Columns (max 5): ";', '  cin >> c;', '  cout << "1st Matrix Input:"', '       << "\\n";', '  for (i=0; i<r; i++)', '    for (j=0; j<c; j++) {', '      cout << "matrix1[" << i', '        << "][" << j << "]= ";', '      cin >> m1[i][j];', '    }']} />
          <${P} small=${true}>${X('Then the same block for the 2nd matrix: text "2nd Matrix Input:" and "matrix2[", reading <code>m2[i][j]</code>.', 'وبعدها نفس الـ block للمصفوفة التانية، بيقرا <code>m2[i][j]</code> والرسايل بتاعته:<span class="ltr">"2nd Matrix Input:" , "matrix2["</span>')}</${P}>
          <${Hand}>${t('declare the maximum, loop to r and c', 'احجز الأكبر، ولف لحد r و c')}</${Hand}>`, 7),

        page(html`
          <${H2}>${t('... add, then print', '... اجمع وبعدها اطبع')}</${H2}>
          <${Code} lines=${['cout << "Adding Matrices...\\n";', 'for (i=0; i<r; i++)', '  for (j=0; j<c; j++)', '    m3[i][j]=m1[i][j]+m2[i][j];', 'cout << "The resultant "', '     << "Matrix is:\\n";', 'for (i=0; i<r; i++) {', '  for (j=0; j<c; j++)', '    cout << "\\t" << m3[i][j];', '  cout << endl;', '}', 'return 0;', '}']} />
          <${Out} label="2 rows, 2 columns, every element = 1" lines=${['Adding Matrices...', 'The resultant Matrix is:', '        2       2', '        2       2']} />
          <${P} small=${true}>${X('More than 5 goes <b>outside</b> the arrays: a safe program checks r and c first ‡.', 'أكبر من 5 معناه إننا خرجنا <b>برّه</b> الـ arrays: الأمان تتأكد من r و c الأول ‡.')}</${P}>`, 7),

        page(html`
          <${Fireside} sub=${t('Tonight: Addition and Multiplication', 'الليلة: الجمع والضرب')} />
          <${Chat} names=${[t('Addition', 'الجمع'), t('Multiplication', 'الضرب')]} lines=${A ? [
            [0, 'أنا محتاج المصفوفتين <b>نفس الحجم</b>.'], [1, 'وأنا محتاج <b>أعمدة A تساوي صفوف B</b>.'], [0, 'الناتج عندي نفس الحجم برضه.'], [1, 'الناتج عندي بياخد <b>صفوف A وأعمدة B</b>.'], [0, 'بكفّي نفسي بـ <b>2 loops</b>.'], [1, 'وأنا <b>3</b>: الـ i والـ j والـ k.'], [0, 'كل عنصر مع اللي في نفس مكانه.'], [1, 'عندي <b>صف كامل في عمود كامل</b>، ولازم أبدأ من 0.']
          ] : [
            [0, 'I need two matrices of the <b>same size</b>.'], [1, 'I need <b>columns of A = rows of B</b>.'], [0, 'My result has that size too.'], [1, 'Mine takes the <b>rows of A and the columns of B</b>.'], [0, '<b>Two</b> loops are enough for me.'], [1, 'I use <b>three</b>: i, j and k.'], [0, 'I take the elements in the same position.'], [1, 'I take a <b>whole row times a whole column</b>, and I must start from 0.']]} />
          <${Grow} />
          <${Hand} red=${true}>${t('multiplying is NOT same position times same position', 'الضرب مش نفس المكان في نفس المكان')}</${Hand}>`, 8),

        page(html`
          <${H2}>${t('Can you multiply them?', 'ينفع نضربهم؟')}</${H2}>
          <${Def}>${X('A (n × m) times B (m × k) gives C (<b>n × k</b>). The number of <b>columns of A must equal the number of rows of B</b>.', 'عدد <b>أعمدة A لازم يساوي عدد صفوف B</b>:<span class="ltr">(n × m) times (m × k) = (n × k)</span>')}</${Def}>
          <${Box} kind="pencil"><${Sort} id="can" bins=${[['Y', t('Yes', 'أيوه')], ['N', t('No', 'لأ')]]} items=${[['2 × 3 , 3 × 2', 0], ['2 × 3 , 2 × 3', 1], ['3 × 2 , 2 × 6', 0], ['4 × 3 , 4 × 5', 1], ['4 × 5 , 5 × 7', 0], ['6 × 2 , 3 × 6', 1]].map(([x, b]) => ['<bdi dir="ltr">' + x + '</bdi>', b])} /></${Box}>
          <${Hand}>${t('look at the two middle numbers', 'بص على الرقمين اللي في النص')}</${Hand}>`, 8),

        page(html`<${Box} kind="exam" title=${SH}>${mq('x-nk', /^Write a program that reads two arrays/)}</${Box}>
          <${Hand}>${t('m meets m and disappears', 'الـ m بتقابل الـ m وبتختفي')}</${Hand}>`, 8),

        page(html`
          <${H2}>${t('One row, one column, one number', 'صف واحد في عمود واحد بيطلع رقم واحد')}</${H2}>
          <${P} small=${true}>${X('C[i][j] = <b>row i of A times column j of B</b>: multiply the pairs and add them.', 'كل عنصر في الناتج هو <b>صف i من A في عمود j من B</b>: اضرب كل زوج واجمع.')}</${P}>
          <${Code} lines=${['A = 1 2 3     B =  7  8', '    4 5 6          9 10', '                  11 12']} />
          <${TB} mono=${true} cols="62px 1fr 44px" rows=${[['', 'row × column', ''], ['C[0][0]', '1*7 + 2*9 + 3*11', '<b>58</b>'], ['C[0][1]', '1*8 + 2*10 + 3*12', '<b>64</b>'], ['C[1][0]', '4*7 + 5*9 + 6*11', '<b>139</b>'], ['C[1][1]', '4*8 + 5*10 + 6*12', '<b>154</b>']]} />
          <${P} small=${true}>${X('A is 2 × 3 and B is 3 × 2, so C is <b>2 × 2</b>. Trace of k for C[0][0]:', 'حجم A هو <bdi dir="ltr">2 × 3</bdi> وحجم B هو <bdi dir="ltr">3 × 2</bdi>، فالناتج <bdi dir="ltr">2 × 2</bdi>. تتبع الـ k في أول عنصر:')}</${P}>
          <${TB} mono=${true} cols="1fr 1fr 1fr 1fr" rows=${[['start', 'k = 0', 'k = 1', 'k = 2'], ['0', '+ 1*7', '+ 2*9', '+ 3*11'], ['0', '7', '25', '<b>58</b>']]} />`, 8),

        page(html`<${Fig} name="cp-mat-mul" head=${t('Watch k walk along the row and down the column', 'الـ k ماشية على الصف ونازلة في العمود')} />`, 8),

        page(html`
          <${H2}>${t("The lecture's program, corrected", 'برنامج المحاضرة بعد التصليح')}</${H2}>
          <${P} small=${true}>${X('A is 4 × 5, B is 5 × 7, C is 4 × 7. Read A (i&lt;4, j&lt;5) and B (i&lt;5, j&lt;7) with the usual two loops, then:', 'الأحجام:<span class="ltr">A 4 × 5, B 5 × 7, C 4 × 7</span>اقرا A و B بالـ loops المعتادة، وبعدها:')}</${P}>
          <${Code} lines=${['float A[4][5],B[5][7],C[4][7];', '// ... read A, read B ...', 'for (int i=0; i<4; i++) {', '  for (int j=0; j<7; j++) {', '    C[i][j] = 0;', '    for (int k=0; k<5; k++)', '      C[i][j] = C[i][j]', '            + A[i][k]*B[k][j];', '    cout << C[i][j] << "\\t";', '  }', '  cout << endl;', '}']} />
          <${UL} items=${A ? ['الـ i لصفوف A، والـ j لأعمدة B، والـ <b>k للحجم المشترك</b>.', 'الـ k هي <b>العمود في A والصف في B</b>.', 'سطر <code>C[i][j] = 0;</code> لازم <b>قبل</b> loop الـ k وجوّه loop الـ j، وإلا المجموع يبدأ من garbage.'] : ['i: rows of A. j: columns of B. <b>k: the shared size</b>.', 'k is the <b>column in A and the row in B</b>.', '<code>C[i][j] = 0;</code> comes <b>before</b> the k loop, inside the j loop. Without it the sum starts from a garbage value.']} />`, 8),

        page(html`
          <${Box} kind="watch" title=${t('Slide error ‡', 'غلطة في السلايد ‡')}>${S('The third loop is written <code>j++</code> instead of <b>k++</b>. The slide also never prints C, and its comment says "add" instead of "multiply".', 'الـ loop التالتة مكتوبة <code>j++</code> بدل <b><code>k++</code></b>. وكمان السلايد مابيطبعش C، والـ comment كاتب add بدل multiply.')}</${Box}>
          <${Box} kind="exam" title=${PQ}>${pq('p-jpp', /third loop is written/)}</${Box}>`, 8),

        page(html`
          <${H2}>${t('Sheet 4: any sizes n, m, k', 'شيت 4: أي أحجام n و m و k')}</${H2}>
          <${Box} kind="exam" title="Sheet 4">${S('Write a program that reads two arrays (n*m), (m*k) from the user and multiply them.', 'اكتب برنامج يقرا اتنين arrays حجمهم <bdi dir="ltr">(n*m)</bdi> و <bdi dir="ltr">(m*k)</bdi> من الـ user ويضربهم.')}</${Box}>
          <${Code} lines=${['#include <iostream>', 'using namespace std;', 'int main() {', '  int A[10][10], B[10][10],', '      C[10][10], n, m, k;', '  cout << "Enter n, m, k "', '       << "(max 10): ";', '  cin >> n >> m >> k;', '  cout << "First array:\\n";', '  for (int i=0; i<n; i++)', '    for (int j=0; j<m; j++)', '      cin >> A[i][j];', '  cout << "Second array:\\n";', '  for (int i=0; i<m; i++)', '    for (int j=0; j<k; j++)', '      cin >> B[i][j];']} />`, 8),

        page(html`
          <${H2}>${t('... and the product', '... وحساب الضرب')}</${H2}>
          <${Code} lines=${['  cout << "Product:\\n";', '  for (int i=0; i<n; i++) {', '    for (int j=0; j<k; j++) {', '      C[i][j] = 0;', '      for (int x=0; x<m; x++)', '        C[i][j] +=', '          A[i][x] * B[x][j];', '      cout << C[i][j] << "\\t";', '    }', '    cout << endl;', '  }', '  return 0;', '}']} />
          <${P} small=${true}>${X('k is a <b>size</b> here, so the third loop variable is called <b>x</b>.', 'الـ k هنا اسم <b>حجم</b>، فسمّينا متغير الـ loop التالتة <b>x</b>.')}</${P}>
          <${Out} label="2 3 2, then 1 to 6, then 7 to 12" lines=${['Product:', '58      64', '139     154']} />
          <${Hand}>${t('same numbers as our worked example', 'نفس ناتج المثال اللي حسبناه بإيدنا')}</${Hand}>`, 8),

        page(html`<${Box} kind="exam" title=${SH}>${mq('x-ck', /^Write a program that multiplies two dimensional arrays/)}</${Box}>`, 8),

        page(html`
          <${H2}>${t('Sheet 8: both arrays N by N', 'شيت 8: الاتنين N في N')}</${H2}>
          <${P} small=${true}>${X('All three loops stop at N. After reading A and B as in Sheet 4:', 'الـ 3 loops بيقفوا عند N. بعد قراية A و B زي شيت 4:')}</${P}>
          <${Code} lines=${['const int N = 3;', 'int A[N][N], B[N][N], C[N][N];', '// ... read A, read B ...', 'for (int i=0; i<N; i++) {', '  for (int j=0; j<N; j++) {', '    C[i][j] = 0;', '    for (int k=0; k<N; k++)', '      C[i][j] +=', '        A[i][k] * B[k][j];', '    cout << C[i][j] << "\\t";', '  }', '  cout << endl;', '}']} />
          <${Out} label="A = 1 to 9, B = 9 down to 1" lines=${['30      24      18', '84      69      54', '138     114     90']} />
          <${P} small=${true}>${X('Check: 1*9 + 2*6 + 3*3 = 30.', 'اتأكد:<span class="ltr">1*9 + 2*6 + 3*3 = 30</span>')}</${P}>`, 8),

        page(html`
          <${H2}>${t('Find four errors', 'لاقي 4 غلطات')}</${H2}><${P} small=${true}>${X('This should multiply A[4][5] by B[5][7].', 'المفروض يضرب <code>A[4][5]</code> في <code>B[5][7]</code>.')}</${P}>
          <${Code} lines=${['for (int i=0; i<4; i++)', '  for (int j=0; j<7; j++) {', '    for (int k=0; k<5; j++)', '      C[i][j]=A[i][k]*B[j][k];', '  }']} />
          <${Reveal} id="r-4err"><${OL} items=${A ? ['مفيش تصفير: زوّد <code>C[i][j] = 0;</code> قبل loop الـ k.', 'الـ loop التالتة بتزوّد j. اكتب <code>k++</code> وإلا مش هتقف.', 'مفيش جمع: كل ناتج بيمسح اللي قبله.', 'أرقام B مقلوبة: الصح <code>B[k][j]</code>.'] : ['C[i][j] is not set to 0 before the k loop.', 'The k loop increases j. Write <b>k++</b>, or the loop does not end.', 'The products are not added: write C[i][j] = C[i][j] + ...', 'The subscripts of B are reversed: <b>B[k][j]</b>.']} /><${Gap} />
            <${Code} lines=${['for (int i=0; i<4; i++)', '  for (int j=0; j<7; j++) {', '    C[i][j] = 0;', '    for (int k=0; k<5; k++)', '      C[i][j] = C[i][j]', '            + A[i][k]*B[k][j];', '  }']} /></${Reveal}>`, 8),

        page(html`
          <${H2}>${t('Sum of all the elements', 'مجموع كل العناصر')}</${H2}>
          <${Code} lines=${['// reads 5*5, sums its elements', '#include <iostream>', 'using namespace std;', 'int main() {', '  int X[5][5], total = 0;', '  for (int i=0; i<5; i++)', '    for (int j=0; j<5; j++)', '      cin >> X[i][j];', '  for (int i=0; i<5; i++)', '    for (int j=0; j<5; j++)', '      total = total + X[i][j];', '  cout << "The summation of "', '    << "the array elements "', '    << "is " << total << endl;', '  return 0;', '}']} />
          <${Out} label="1 to 25" lines=${['The summation of the array', 'elements is 325']} />
          <${P} small=${true}>${X('(One line on the screen.) Check: 25 × 26 / 2 = 325.', '(سطر واحد على الشاشة.) اتأكد:<span class="ltr">25 × 26 / 2 = 325</span>')}</${P}>`, 9),

        page(html`<${Fig} name="cp-2d-sum" head=${t('0 first, add inside, print after', 'صفّر الأول، اجمع جوّه، اطبع بعدها')} />`, 9),

        page(html`<${Box} kind="exam" title=${PQ}>${pq('p-even', /\{3,8,5\}/)}</${Box}>
          <${Reveal} id="s-even" label=${steps}><${TB} mono=${true} cols="52px repeat(6, 1fr)" rows=${[['a[i][j]', '3', '8', '5', '6', '1', '4'], ['even?', 'no', 'yes', 'no', 'yes', 'no', 'yes'], ['s', '0', '8', '8', '14', '14', '<b>18</b>']]} /></${Reveal}>`, 9),

        page(html`<${Fig} name="cp-2d-diag" head=${t('The diagonal: row number = column number', 'الـ diagonal: رقم الصف زي رقم العمود')} />`, 10),

        page(html`
          <${Box} kind="exam" title=${'Exam 2023/24, Sheet 5'}>${S('Write a program that reads an array (5*5) from the user and sum its diagonal elements. (10 marks)', 'سؤال بـ 10 درجات: اكتب برنامج يقرا array حجمها <bdi dir="ltr">(5*5)</bdi> من الـ user ويجمع عناصر الـ diagonal.')}</${Box}>
          <${Code} lines=${['#include <iostream>', 'using namespace std;', 'int main() {', '  int X[5][5];', '  int sumdiagonal = 0;', '  for (int i=0; i<5; i++)', '    for (int j=0; j<5; j++)', '      cin >> X[i][j];', '  for (int i=0; i<5; i++)', '    for (int j=0; j<5; j++)', '      if (i == j)', '        sumdiagonal += X[i][j];', '  cout << "The summation of "', '    << "the diagonal elements "', '    << "is " << sumdiagonal;', '  return 0;', '}']} />`, 10),

        page(html`<${Box} kind="exam" title=${SH}>${mq('x-diag', /^Write a program that reads an array \(5\*5\)/)}</${Box}>
          <${P} small=${true}>${X('Our program with 1 to 25: 1 + 7 + 13 + 19 + 25 = <b>65</b>.', 'برنامجنا بالأرقام من 1 لـ 25:<span class="ltr">1 + 7 + 13 + 19 + 25 = <b>65</b></span>')}</${P}>`, 10),

        page(html`
          <${Box} kind="watch">${S('<code>if (i = j)</code> <b>assigns</b> j to i and damages the outer loop counter. You need <b>==</b>, two signs with no space. The slide shows a space between them, and that does not compile ‡.', 'الـ <code>if (i = j)</code> بتعمل <b>assignment</b>: بتحط j في i وتبوّظ عدّاد الصفوف. لازم علامتين <code>==</code> لازقين. السلايد فيه مسافة بينهم وده مش هيعمل compile ‡.')}</${Box}>
          <${H3}>${t('Shorter: one loop', 'أقصر: loop واحدة')}</${H3}>
          <${P} small=${true}>${X('Both subscripts are the same, so one counter is enough:', 'الرقمين زي بعض، فعدّاد واحد كفاية:')}</${P}>
          <${Code} lines=${['for (int i=0; i<5; i++)', '  sumdiagonal += X[i][i];']} />
          <${H3}>${t('The other diagonal ‡', 'القطر التاني ‡')}</${H3}>
          <${P} small=${true}>${X('From top right to bottom left of an N × N array: <b>i + j == N − 1</b>. For 5 × 5 that is i + j == 4.', 'من فوق يمين لتحت شمال، ومجموع الرقمين ثابت:<span class="ltr">i + j == N − 1</span>يعني 4 لو الحجم 5 في 5.')}</${P}>
          <${Box} kind="brain">${S('N = 4. Which elements are on the other diagonal?', 'لو N بـ 4، أنهي عناصر على القطر التاني؟')}
            <${Reveal} id="r-n4"><${P} small=${true}><span className="ltr">a[0][3], a[1][2], a[2][1], a[3][0]</span></${P}></${Reveal}></${Box}>`, 10),

        page(html`
          <${Box} kind="exam" title=${t('Exam 2024/25, 10 marks', 'امتحان 2024/25 (10 درجات)')}>${S('What will this program display?', 'البرنامج ده هيطبع إيه؟')}</${Box}>
          <${Code} lines=${['int a[5][5];', 'int i,j;', 'for(i=0;i<5;i++)', '  for(j=0;j<5;j++)', '    a[i][j]=i+j;', '', 'for(i=0;i<5;i++)', '  cout<< a[i][i];']} />
          <${Reveal} id="s-02468" label=${steps}><${P} small=${true}>${X('<b>1.</b> Every element holds i + j. <b>2.</b> The second loop prints only a[i][i], and i + i = 2i:', 'أول loops حطوا في كل عنصر مجموع رقمينه. والـ loop الأخيرة بتطبع القطر بس، يعني ضعف الـ i:')}</${P}><${Gap} />
            <${TB} mono=${true} cols="58px repeat(5, 1fr)" rows=${[['i', '0', '1', '2', '3', '4'], ['a[i][i]', '0', '2', '4', '6', '8']]} /><${Gap} />
            <${P} small=${true}>${X('<b>3.</b> No space and no endl, so the digits are stuck together. For 4 × 4 it would be 0246.', 'مفيش مسافة ولا endl فالأرقام لازقة. ولو الحجم 4 في 4 يطلع <bdi dir="ltr">0246</bdi>.')}</${P}><${Gap} />
            <${Out} lines=${['02468']} /></${Reveal}>`, 10),

        page(html`<${H2}>${t('The famous array "table" (Sheet 6)', 'الـ array المشهورة table (شيت 6)')}</${H2}>
          <${Box} kind="exam" title=${SH}>${mq('x-decl', /^Answer the following questions regarding an array called table/)}</${Box}>`, 11),

        page(html`<${Box} kind="exam" title=${SH}>${mq('x-nine', /^An array called table has 3 rows/)}</${Box}>`, 11),

        page(html`<${Box} kind="exam" title=${SH}>${mq('x-fill', /^Use a for statement to initialize/)}</${Box}>`, 11),

        page(html`
          <${Box} kind="exam" title=${t('Exam 2021/22, 10 marks: write it all', 'امتحان 2021/22 (10 درجات): اكتبه كله')}>${S('For "table": <b>a.</b> declare it (1 mark) <b>b.</b> number of elements (1) <b>c.</b> set each element to the sum of its subscripts (4) <b>d.</b> print it in tabular format (4).', 'المطلوب في table: الـ declaration (درجة)، وعدد العناصر (درجة)، وكل عنصر يبقى مجموع رقمينه (4)، والطباعة كجدول (4).')}</${Box}>
          <${Reveal} id="r-table"><${Code} lines=${['int table[arraySize]', '         [arraySize]; // a', '// b: 3 * 3 = 9 elements', 'for (i=0; i<arraySize; i++) //c', '  for (j=0; j<arraySize; j++)', '    table[i][j] = i + j;', '// d', 'for (i=0; i<arraySize; i++) {', '  for (j=0; j<arraySize; j++)', '    cout << table[i][j]<<"\\t";', '  cout << endl;', '}']} /><${Gap} />
            <${Out} lines=${['0       1       2', '1       2       3', '2       3       4']} /></${Reveal}>`, 11),

        page(html`<${Box} kind="exam" title=${SH}>${mq('x-show', /^Show the output when the array is printed/)}</${Box}>`, 11),

        page(html`
          <${H2}>${t('Lab 7: + - * or /', 'واجب لاب 7: أي عملية؟')}</${H2}>
          <${P} small=${true}>${X('The user fills FirstArray[3][3] and SecondArray[3][3], then types an operator. Do it between the two arrays. After the reading:', 'الـ user بيملا <code>FirstArray[3][3]</code> و <code>SecondArray[3][3]</code> وبعدهم operator، ونعمل العملية بينهم. بعد القراية:')}</${P}>
          <${Code} lines=${['for (int i=0; i<3; i++) {', ' for (int j=0; j<3; j++) {', '  int a = FirstArray[i][j];', '  int b = SecondArray[i][j];', '  switch (op) {', "  case '+': cout << a+b; break;", "  case '-': cout << a-b; break;", "  case '*': cout << a*b; break;", "  case '/':", '   if (b!=0) cout<<(double)a/b;', '   else cout << "div by 0";', '   break;', '  default:', '   cout << "wrong operator";', '  }', '  cout << "\\t";', ' }', ' cout << endl;', '}']} />`, 12),

        page(html`
          <${H2}>${t('Four runs, one program', 'برنامج واحد وأربع نتايج')}</${H2}>
          <${P} small=${true}>${X('First = 1 to 9, every element of Second = 2, <code>char op;</code> (a / separates the rows here):', 'الأولى من 1 لـ 9، وكل عناصر التانية 2، والـ op نوعه <code>char</code>. الشرطة هنا بتفصل الصفوف:')}</${P}>
          <${TB} mono=${true} cols="34px 1fr" rows=${[['op', 'result'], ['+', '3 4 5 / 6 7 8 / 9 10 11'], ['-', '-1 0 1 / 2 3 4 / 5 6 7'], ['*', '2 4 6 / 8 10 12 / 14 16 18'], ['/', '0.5 1 1.5 / 2 2.5 3 / 3.5 4 4.5']]} />
          <${Dumb} qa=${A ? [['ليه <code>(double)a / b</code>؟', 'لأن int على int بترمي الكسر: 1 على 2 كانت هتطلع 0. والقسمة على 0 بنتأكد منها الأول.'], ['الضرب هنا هو الـ matrix multiplication؟', 'لأ، ده عنصر في عنصر، والسؤال ماحددش النوع. لو طلبوا matrix multiplication استخدم الـ 3 loops اللي فيهم k.']] : [['Why <code>(double)a / b</code>?', 'int / int drops the fraction: 1 / 2 would give 0. Dividing by 0 is checked first.'], ['Is this * the matrix multiplication?', 'No, it is element by element, because the task does not say which kind. If you are asked for matrix multiplication, use the three loops with k.']]} />`, 12),

        page(html`<${Fig} name="cp-2d-limits" head=${t('Loops that leave the array', 'الـ loops اللي بتخرج برّه الـ array')} />`, 13),

        page(html`
          <${H2}>${t('Find the error: the usual suspects', 'طلّع الغلطة: المشتبه فيهم')}</${H2}>
          <${TB} cols="1.15fr 1fr" rows=${[[t('Wrong', 'غلط'), t('What is wrong, and the fix', 'المشكلة والحل')],
            ['<code>int a[3,4];</code>', t('Comma in one pair of brackets: <code>int a[3][4];</code>', 'فيه comma في قوس واحد: <code>int a[3][4];</code>')],
            ['<code>cout &lt;&lt; a(0,1);</code>', t('Calls a function: <code>a[0][1]</code>', 'بينادي function: <code>a[0][1]</code>')],
            ['<code>int b[2][2]= {{1,2},{3,4},{5}};</code>', t('3 rows of values for 2 rows: <code>b[3][2]</code>', 'فيه 3 صفوف قيم والمكان 2: <code>b[3][2]</code>')],
            ['<code>int m[2][5];</code> <code>i&lt;5; j&lt;2</code>', t('Limits swapped: <code>i&lt;2</code>, <code>j&lt;5</code>', 'الحدود متبدلة: <code>i&lt;2</code> و <code>j&lt;5</code>')],
            ['<code>for (i=0; i&lt;=3; i++)</code>', t('With 3 rows, row 3 does not exist: <code>i&lt;3</code>', 'لو 3 صفوف، مفيش صف رقم 3: <code>i&lt;3</code>')],
            ['<code>for (k=0; k&lt;5; j++)</code>', t('k never changes: <code>k++</code>', 'الـ k مش بتتغيّر: <code>k++</code>')],
            ['<code>if (i = j)</code>', t('Assignment, not comparison: <code>i == j</code>', 'دي assignment مش مقارنة: <code>i == j</code>')]]} />
          <${P} small=${true}>${X('<b>Going outside the array</b> is usually <b>not</b> reported by the compiler. The program runs and shows wrong values or crashes ‡.', '<b>الخروج برّه الـ array</b> غالبًا الـ compiler <b>مش</b> بيقول عليه. البرنامج بيشتغل ويطلّع قيم غلط أو يقع ‡.')}</${P}>`, 13),

        page(html`
          <${H2}>${t('The seven-point check', 'سبع حاجات تراجعهم بالترتيب')}</${H2}>
          <${OL} items=${A ? ['الأقواس: زوجين، ومن غير comma.', 'عدد القيم مقابل الحجم.', 'الـ i مع الصفوف والـ j مع الأعمدة.', 'علامة <code>&lt;</code> مش <code>&lt;=</code>.', 'كل loop بتزوّد المتغير بتاعها.', 'علامتين <code>==</code> في الـ if.', 'مكان الـ endl والأقواس.'] : ['Brackets: two pairs, no comma.', 'The number of values against the size.', 'i with rows, j with columns.', '&lt; and not &lt;=.', 'Each loop increases its own variable.', '== in the if.', 'The place of endl and the braces.']} />
          <${Interview} title=${t("Tonight's guest: the element outside the array", 'ضيف الليلة: العنصر اللي برّه الـ array')} lines=${A ? [['إحنا', 'اسمك إيه؟'], ['هو', 'أنا <code>a[3][4]</code> في array حجمها 3 في 4.'], ['إحنا', 'بس آخر عنصر هو <code>a[2][3]</code>!'], ['هو', 'بالظبط، أنا مش موجود. لو قريتني محدش يضمن هتلاقي إيه.']] : [['HF', 'What is your name?'], ['Guest', '<code>a[3][4]</code>, from an array of size 3 by 4.'], ['HF', 'But the last element is <code>a[2][3]</code>!'], ['Guest', 'Exactly. I do not exist. Read me, and nobody can promise what you get.']]} />`, 13),

        page(html`
          <${H2}>${t('Exam 2020/21: correct it', 'صلّح الغلط (2020/21)')}</${H2}>
          <${P} small=${true}>${X('Identify and correct the error(s), 1 mark for each part. Part a:', 'حدد الغلطات وصلّحها، درجة لكل جزء. الجزء a:')}</${P}>
          <${Code} lines=${['int arrayB[4][3]={ {1},{2,3},', '             {4},{5,6},{7} };', 'for(int i=0;i<3;i++)', '{ for(int j=0;j<4;j++)', '    cout<< arrayB[i][j];', '  cout<<endl; }']} />
          <${Reveal} id="s-b" label=${steps}><${OL} items=${A ? ['عد الصفوف: القايمة فيها <b>5</b> والـ array <b>4</b>، وده compilation error.', 'الـ loops متبدلة: الـ i للصفوف والـ j للأعمدة.'] : ['Count the rows: the list has <b>five</b>, the array only <b>4</b>. Compilation error.', 'The loops are swapped: i is for rows, j for columns.']} /><${Gap} />
            <${Code} lines=${['int arrayB[5][3]={ {1},{2,3},', '             {4},{5,6},{7} };', 'for(int i=0;i<5;i++)', '{ for(int j=0;j<3;j++)', '    cout<< arrayB[i][j];', '  cout<<endl; }']} />
            <${P} small=${true}>${X('It prints 100, 230, 400, 560, 700, one row on each line. Or keep [4][3], delete {7}, use i&lt;4, j&lt;3.', 'بيطبع كل صف في سطر:<span class="ltr">100, 230, 400, 560, 700</span>أو سيب الحجم زي ما هو وامسح آخر صف وخلي الحدود 4 و 3.')}</${P}></${Reveal}>`, 13),

        page(html`
          <${H2}>${t('Parts b and c', 'الجزء b و c')}</${H2}>
          <${Code} lines=${['int main ()', '{int y;', ' const int x;', ' x = 7;', ' y = x +2', ' cout<<y; }']} />
          <${Reveal} id="s-b2"><${P} small=${true}>${X('A constant must get its value when it is declared, and a semicolon is missing after x +2. Correct: <code>const int x = 7;</code> <code>y = x + 2;</code> It prints 9.', 'الـ const لازم ياخد قيمته وقت التعريف، وفيه semicolon ناقصة بعد <code>x +2</code>. الصح: <code>const int x = 7;</code> وبيطبع 9.')}</${P}></${Reveal}>
          <${Code} lines=${['void odd_even ( int ) ;', 'void main ( )', '{ int number,x ;', ' cout << " Please enter a "', '      << "number: " ;', ' cin >> number ;', ' x = odd_even ( number ) }']} />
          <${Reveal} id="s-b3"><${P} small=${true}>${X('odd_even is <b>void</b>: it returns nothing, so it cannot be assigned to x. The semicolon is missing too. Correct: <code>odd_even ( number ) ;</code> and delete x. Standard C++ also needs int main ‡. (Functions: Lecture 8.)', 'الدالة <b>void</b> مش بترجع قيمة فمينفعش تتساوى بـ x، وكمان الـ semicolon ناقصة. الصح: <code>odd_even ( number ) ;</code> وامسح x. والـ standard محتاج int main ‡. (الـ functions في المحاضرة 8.)')}</${P}></${Reveal}>`, 13),

        page(html`
          <${H2}>${t('Parts d and e', 'الجزء d و e')}</${H2}>
          <${Code} lines=${['if ( age >= 65 );', 'cout >> "Age is greater than', ' or equal to 65" << endl;', 'else', 'cout >> "Age is less than 65', ' << endl";']} />
          <${P} small=${true}>${X('(In the exam each cout is on one line.)', '(في الامتحان كل cout في سطر واحد.)')}</${P}>
          <${Reveal} id="s-b4"><${OL} items=${A ? ['الـ semicolon بعد الـ if قفلتها، فالـ else مالهاش if.', 'الـ cout محتاجة <code>&lt;&lt;</code> مش <code>&gt;&gt;</code>.', 'علامة التنصيص في مكان غلط: بقى endl جزء من النص.'] : ['The semicolon after the condition ends the if, so else has no if.', 'cout needs &lt;&lt;, not &gt;&gt;.', 'The closing quote is in the wrong place: &lt;&lt; endl became text.']} /></${Reveal}>
          <${Code} lines=${['if ( c => 7 )', 'cout << " c is less than 7\\n ";']} />
          <${Reveal} id="s-b5"><${P} small=${true}>${X('The operator is <b>&gt;=</b>, not =&gt;. The message does not match either: write "c is greater than or equal to 7", or change the condition to <code>c &lt; 7</code>.', 'العلامة الصح <code>&gt;=</code>. والرسالة مش ماشية مع الشرط: غيّر الرسالة لـ greater than or equal to 7، أو خلي الشرط <code>c &lt; 7</code>.')}</${P}></${Reveal}>`, 13),

        page(html`
          <${H2}>${t('Lab 7: the sum of each row', 'مثال Lab 7: مجموع كل صف')}</${H2}>
          <${P} small=${true}>${X('3 students, 5 marks each. Print one sum for each student:', 'عندنا 3 طلبة، وكل واحد ليه 5 درجات. اطبع مجموع لكل طالب:')}</${P}>
          <${Code} lines=${['int sum = 0;', 'for (int i = 0; i < 3; i++) {', '  for (int j = 0; j < 5; j++)', '    sum += arr[i][j];', '  cout << sum << endl;', '  sum = 0;', '}']} />
          <${Box} kind="brain">${S('The rows add up to 280, 411 and 434. What prints if you forget <code>sum = 0;</code> at the end?', 'مجاميع الصفوف 280 و 411 و 434. لو نسيت <code>sum = 0;</code> في الآخر هيطبع إيه؟')}</${Box}>
          <${Reveal} id="rowsum"><${Out} lines=${['280', '691', '1125']} />${S('Each row is added on top of the rows before it.', 'كل صف بيتجمع على اللي قبله.')}</${Reveal}>`, t('Lab 7', 'من Lab 7')),

        page(html`
          <${H2}>${t('Lab 7: the biggest element', 'مثال Lab 7: أكبر عنصر')}</${H2}>
          <${Code} lines=${['int max = arr[0][0];', 'for (int i = 0; i < 2; i++)', '  for (int j = 0; j < 3; j++)', '    if (max < arr[i][j])', '      max = arr[i][j];', 'cout << max;']} />
          <${P} small=${true}>${X('With 1 2 3 and 10 100 4 it prints <b>100</b>. Start from a real element, <code>arr[0][0]</code>, not from 0.', 'مع الصفين دول بيطبع <b>100</b>. ابدأ بعنصر حقيقي <code>arr[0][0]</code> مش بصفر.<span class="ltr">1 2 3 / 10 100 4</span>')}</${P}>
          <${Talk} who="dev">${t('And the smallest?', 'والأصغر؟')}</${Talk}>
          <${Talk} who="table" flip=${true}>${t('Turn the comparison around. Nothing else changes.', 'اعكس علامة المقارنة، والباقي زي ما هو.')}</${Talk}>`, t('Lab 7', 'من Lab 7')),

        page(html`
          <${H2}>${t('struct, union, enum', 'الـ struct والـ union والـ enum')}</${H2}>
          <${P} small=${true}>${X('Only in the lecture notes book; no paper we have asks it. An array holds one type. A <b>struct</b> groups <b>different</b> types:', 'دي في المذكرة بس، ومفيش امتحان عندنا سأل عنها. الـ array نوع واحد، والـ <b>struct</b> بتجمع أنواع <b>مختلفة</b>:')}</${P}>
          <${Code} lines=${['struct product {', '  int weight;', '  float price;', '};', 'product apple;', 'apple.price = 12.5;']} />
          <${TB} cols="62px 1fr" rows=${[['', t('In one line', 'في سطر')],
            ['struct', t('Every member has its own place. Reach it with a dot.', 'كل جزء ليه مكانه، وبتوصله بنقطة.')],
            ['union', t('All members share <b>one</b> place: one value at a time.', 'كل الأجزاء في مكان <b>واحد</b>: قيمة واحدة في المرة.')],
            ['enum', t('A list of names, numbered from 0.', 'أسماء مترقمة من صفر.')]]} />
          <${Hand}>${t('enum {black, blue, green}: green is 2', 'لو الألوان black و blue و green يبقى آخر واحد رقمه 2')}</${Hand}>`, t('From the lecture notes book', 'من مذكرة المادة')),

        page(html`
          <${Bullets} items=${A ? ['الـ 2D array هي list من الـ 1D arrays، وكل العناصر نوع واحد.', 'الـ <code>int a[3][4];</code> معناها 3 صفوف و 4 أعمدة و 12 عنصر.', 'العد من 0: أول عنصر <code>a[0][0]</code> وآخر عنصر <code>a[2][3]</code>.', 'القيمة الناقصة 0، والزيادة compilation error، والأقواس الداخلية اختيارية.', 'الـ i للصفوف والـ j للأعمدة، والـ endl بعد الـ loop الداخلية.', 'الجمع: نفس الحجم ونفس المكان و 2 loops.', 'الضرب: أعمدة A زي صفوف B، و 3 loops، وصفّر قبل الـ k.', 'المجموع بيبدأ من 0 قبل الـ loops ويتطبع بعدهم.', 'القطر لما <code>i == j</code>، والقطر التاني مجموع رقمينه N ناقص 1 ‡.'] : ['A 2D array is a list of 1D arrays; all elements have one type.', '<code>int a[3][4];</code> is 3 rows, 4 columns, 12 elements.', 'Count from 0: first <code>a[0][0]</code>, last <code>a[2][3]</code>.', 'Missing values are 0, too many is a compilation error, inner braces are optional.', 'i over rows, j over columns, endl after the inner loop.', 'Add: same size, same position, 2 loops.', 'Multiply: columns of A = rows of B, 3 loops, 0 before the k loop.', 'A sum starts at 0 before the loops and is printed after them.', 'Diagonal: <code>i == j</code>. The other one: i + j == N − 1 ‡.']} />`, 13),

        page(html`
          <div className="hf-end">
            <${H1}>${t('Rows and columns are yours', 'الصفوف والأعمدة بقوا في إيدك')}</${H1}>
            <${P}>${t('Next chapter: functions. Write it once, call it many times.', 'الفصل الجاي: الـ functions. اكتبها مرة ونادي عليها كتير.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [7], t: Date.now() } }}>${t('Take the Lecture 7 quiz', 'حل كويز المحاضرة 7')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 7, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 7, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`, 13)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
