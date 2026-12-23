// Head First chapter for Computer Programming Lecture 9 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Passing arguments by value and by reference, results through references, default values, function overloading, the lab's cal_area, the exam area program,
// the function template minimum and the usual mistakes. Every fact comes from the lecture's notes and every program was compiled and run with g++; what is ours says "ours".
(function () {
  const H = window.HF; H.chapters.cp = H.chapters.cp || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';
  const TT = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  if (!document.getElementById('hf-css-cp9')) {
    const s = document.createElement('style'); s.id = 'hf-css-cp9';
    s.textContent = `
.hfb .hf-code, .hfb .hf-cp9-tb, .hfb .hf-cp9-q pre, .hfb .hf-cp9-bug{ font-variant-ligatures:none; }
.hfb .hf-cp9-q pre{ font-size:13px; line-height:1.35; margin:4px 0 2px; padding:5px 8px; white-space:pre; }
.hfb .hf-cp9-q .hf-opts pre{ display:inline-block; vertical-align:top; margin:0; padding:0 4px; border:0; background:none; }
.hfb .hf-cp9-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-cp9-tb > span{ padding:4px 6px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; overflow-wrap:anywhere; }
.hfb .hf-cp9-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-cp9-tb > span.k{ font:700 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-cp9-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-cp9-tb.mono > span{ font-family:var(--mono); font-size:13px; line-height:1.35; text-align:center; padding:4px 3px; } .hfb .hf-cp9-tb.mono > span.k{ text-align:left; padding-left:6px; font-weight:600; }
.hfb .hf-cp9-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; }
.hfb .hf-cp9-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-cp9-ol li > i{ position:absolute; left:0; top:0; width:20px; height:20px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/20px var(--body); text-align:center; }
.hf-ar .hf-cp9-ol li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-cp9-ol li > i{ left:auto; right:0; top:1px; }
.hfb .hf-cp9-out{ display:grid; grid-template-columns:auto minmax(0,1fr); gap:9px; border:1.6px solid var(--hf-line); border-radius:7px; padding:5px 10px; direction:ltr; font:600 13.5px/1.42 var(--mono); color:var(--ink); }
.hfb .hf-cp9-out small{ font:700 13px/1.45 var(--body); color:var(--graphite); }
.hfb .hf-cp9-bug{ background:var(--hf-grey); border-left:3px solid var(--hf-k); direction:ltr; padding:4px 0; }
.hfb .hf-cp9-bug button{ display:block; width:100%; border:0; margin:0; padding:0 9px; background:none; color:var(--ink); font:500 13px/19px var(--mono); text-align:left; white-space:pre; cursor:pointer; font-variant-ligatures:none; }
.hfb .hf-cp9-bug button.ok{ background:color-mix(in srgb, var(--ok) 20%, var(--paper)); font-weight:700; } .hfb .hf-cp9-bug button.no{ background:color-mix(in srgb, var(--hf-red) 14%, var(--paper)); }
.hfb .hf-cp9-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:54px; } .hf-ar .hf-cp9-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
`;
    document.head.appendChild(s);
  }

  // the practice program with five errors: tap the wrong lines
  const BUG = [['int area(int side)'], ['{ return side * side; }'],
    ['double area(int r)', 'Same signature as the first area. Write <code>double area(double r)</code>.', 'نفس signature الأولى. اكتب <code>double area(double r)</code>.'], ['{ return 3.14 * r * r; }'],
    ['int rect(int w = 2, int h)', 'The default must be on the last parameter: <code>int w, int h = 2</code>.', 'الـ default لازم على آخر parameter: <code>int w, int h = 2</code>'], ['{ return w * h; }'],
    ['void twice(int n)', 'It changes a copy only. Write <code>int&amp; n</code>.', 'بتغيّر نسخة بس. اكتب <code>int&amp; n</code>.'], ['{ n = n * 2; }'], ['int main() {'], ['  int x = 5;'],
    ['  twice(10);', 'A reference needs a variable: <code>twice(x)</code>.', 'الـ reference محتاج متغير: <code>twice(x)</code>.'], ['  cout << area(x) << endl;'], ['  cout << area(2.0) << endl;'],
    ['  cout << rect() << endl;', 'w has no default, so send it: <code>rect(3)</code>.', 'المتغير w مالوش default، فلازم تبعته: <code>rect(3)</code>.'], ['  return 0; }']];
  const BAD = BUG.map((b, j) => b[1] ? j : -1).filter(j => j >= 0);
  function BugGame() {
    const ar = useAr(), [pick, setPick] = H.K.useSlot('bug5', []), [last, setLast] = H.K.useSlot('bug5:l', null), hit = BAD.filter(j => pick.includes(j)).length, L = last == null ? null : BUG[last];
    return html`<div className="hf-cp9-bug hf-in">${BUG.map((b, j) => html`<button key=${j} className=${!pick.includes(j) ? '' : b[1] ? 'ok' : 'no'} aria-pressed=${String(pick.includes(j))} onClick=${() => { setPick(pick.includes(j) ? pick : pick.concat(j)); setLast(j); }}>${b[0]}</button>`)}</div>
      <p className="hf-cp9-fb">${L == null ? (ar ? 'اضغط على كل سطر فيه غلطة.' : 'Tap every line that has a mistake.') : L[1] ? TT((ar ? 'لقيتها! ' : 'Found it. ') + (ar ? L[2] : L[1])) : (ar ? 'السطر ده سليم.' : 'That line is fine.')}</p>
      <div className="hf-row"><span className="hf-score"><bdi dir="ltr">${hit} / 5</bdi></span><button className="hf-btn" onClick=${() => { setPick(BAD.slice()); setLast(null); }}>${ar ? 'ورّيني الأخطاء' : 'Show the mistakes'}</button><button className="hf-btn" onClick=${() => { setPick([]); setLast(null); }}>${ar ? 'امسح' : 'Clear'}</button></div>`;
  }

  // question code: break a line longer than 31 characters after a comma or before <<
  const dec = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'), enc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const wrap = l => { if (l.length <= 31) return l; let c = -1; for (let j = 8; j <= 31; j++) if (l.startsWith(' <<', j) || l[j - 1] === ',') c = j; return c < 0 ? l : l.slice(0, c) + '\n' + wrap(/^ */.exec(l)[0] + '    ' + l.slice(c).trim()); };
  const fold = s => s.replace(/<pre>([^]*?)<\/pre>/g, (_, c) => '<pre>' + dec(c).split('\n').map(wrap).map(enc).join('\n') + '</pre>');

  H.chapters.cp[9] = {
    title: 'Passing Arguments, Default Values and Overloading', kicker: 'Chapter 9', run: 'value, reference, overloading',
    ar: { title: 'تمرير الـ arguments والـ default values والـ overloading', kicker: 'الفصل 9', run: 'الـ value والـ reference والـ overloading' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Code, Box, Dumb, Bullets, Talk, Fireside, Chat, Fig, Sort, Match, MCQ, Reveal, Grow, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 9), arQ = ((window.AR && window.AR.cp && window.AR.cp.lectures && window.AR.cp.lectures[9]) || {}).quiz || [];
      const strip = s => dec(String(s).replace(/<[^>]+>/g, ''));
      // the doctors' questions (with src) and our practice questions (without); note = the program is on the page before, so the code is not repeated
      const ask = (id, re, src, note) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src), q = lec.quiz[i]; return html`<div className="hf-cp9-q"><${MCQ} id=${id} q=${q && Object.assign({}, q, { q: note ? q.q.replace(/<pre>[^]*<\/pre>/, ' <i>' + note + '</i>') : fold(q.q) })} why=${arQ[i]} /></div>`; };
      const mq = (id, re, note) => ask(id, re, true, note), pq = (id, re) => ask(id, re, false), PQ = t('Practice questions', 'أسئلة تدريب'), LE = t('From the doctors', 'من الدكاترة'), BEF = '(the program on the page before)';
      // part menu: names of the notes sections
      const SEC = A ? ["طريقتين لتمرير الـ arguments: بالقيمة وبالـ reference", "الـ pass by value: مثال addition", "تتبع الـ memory: النداء بالقيمة", "الـ pass by reference: علامة الـ ampersand ومثال duplicate", "تتبع الـ memory: النداء بالـ reference، والنسخة من غير الـ ampersand", "إرجاع أكتر من قيمة: prevnext", "القيم الافتراضية للـ parameters", "الـ function overloading: التعريف والقواعد", "أمثلة الـ overloading: square و operate", "برنامج الـ Lab: مساحة المربع والمستطيل والدايرة", "برنامج الامتحان: مساحتين بالـ overloading", "الـ function template: برنامج minimum (Sheet 9)", "اكتشف الغلطة: الأخطاء المشهورة"]
        : ["Two ways to pass arguments: by value and by reference", "Pass by value: the addition example", "Memory trace: call by value", "Pass by reference: the ampersand sign and the duplicate example", "Memory trace: call by reference, and the version without the ampersand", "More than one returned value: prevnext", "Default values in parameters", "Function overloading: definition and rules", "Overloading examples: square and operate", "Lab program: area of square, rectangle and circle", "Exam program: two areas with overloading", "Function template minimum (Sheet 9)", "Find the error: the usual mistakes"];
      let secWas = -1;
      const page = (el, sec) => { const go = typeof sec === 'number' && sec !== secWas && (sec > 0 || secWas < 0); if (go) secWas = sec; return { el, sec: typeof sec === 'number' ? (go ? SEC[sec] : undefined) : sec }; };
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const OL = ({ items }) => html`<ol className="hf-cp9-ol hf-in">${items.map((x, i) => html`<li key=${i}><i>${i + 1}</i>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows, mono }) => html`<div className=${'hf-cp9-tb hf-in' + (mono ? ' mono' : '')} dir=${mono ? 'ltr' : null} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Out = ({ lines }) => html`<div className="hf-cp9-out hf-in"><small>Output</small><div>${lines.map((l, i) => html`<div key=${i}>${l}</div>`)}</div></div>`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('A friend asks for your notebook. You can give him a <b>photocopy</b>, or the <b>notebook itself</b>. He writes on the page. In which case do you find his writing at home?', 'صاحبك طلب الكشكول بتاعك. ممكن تدّيله <b>صورة</b> منه، أو <b>الكشكول نفسه</b>. وهو كتب على الصفحة. في أنهي حالة هتلاقي كتابته عندك في البيت؟')}</${Box}>
          <${P} small=${true}>${X('That is half of this chapter (our analogy, not the slides\'). The photocopy is <b>by value</b>, the notebook is <b>by reference</b>.', 'ده نص الفصل (تشبيه من عندنا مش من السلايدز). الصورة هي الـ <b>value</b>، والكشكول نفسه هو الـ <b>reference</b>.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Trace on paper</b> before you open an answer.', '<b>اتتبّع على الورق</b> قبل ما تفتح الإجابة.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('True, but not written on the slides, or the slide has a mistake.', 'معلومة صح بس مش مكتوبة في السلايدز، أو السلايد فيه غلطة.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Every program here was compiled and run.', 'كل برنامج هنا اتعمله compile واتشغّل.')}</${Hand}>`, 0),

        page(html`
          <div className="hf-open"><div className="hf-chap"><span className="n">9</span><span className="t">${t('arguments, defaults, overloading', 'الـ arguments والـ defaults والـ overloading')}</span></div></div>
          <${H1}>${t('Copy, or the real thing?', 'نسخة ولا الأصل؟')}</${H1}>
          <${Talk} who="dev">${t('My function doubles x. I call it, print x, and it is still 5!', 'الـ function بتاعتي بتضاعف x. ناديتها وطبعت x ولسه 5!')}</${Talk}>
          <${Talk} who="mem" flip=${true}>${t('You sent a copy. She doubled the copy, and then I threw it away.', 'إنت بعت نسخة. هي ضاعفت النسخة، وأنا رميتها بعدها.')}</${Talk}>
          <${P}>${X('One sign fixes it: <b>&amp;</b>.', 'علامة واحدة بتحلها: <b>&amp;</b>.')}</${P}>
          <${Box} kind="exam" title=${t('Why this chapter pays', 'الفصل ده بيجيب درجات')}>${S('Two definitions that the papers love to swap, one sentence about overloading that came in <b>three finals</b>, and a full program "using function overloading".', 'تعريفين الامتحان بيحب يبدّلهم، وجملة عن الـ overloading جت في <b>تلات finals</b>، وبرنامج كامل بالـ function overloading.')}</${Box}>`, 0),

        page(html`
          <${H2}>${t('Two ways to pass arguments', 'طريقتين نبعت بيهم الـ arguments')}</${H2}>
          <${P} small=${true}>${X('Many programming languages have both: <b>pass-by-value</b> and <b>pass-by-reference</b>.', 'موجودين في لغات كتير: الـ <b>pass-by-value</b> والـ <b>pass-by-reference</b>.')}</${P}>
          <${Def}>${X('<b>By value:</b> when calling a function with parameters, <b>a copy of the argument\'s value</b> is made and passed to the called function. Changes to the copy <b>do not affect</b> the original variable\'s value in the caller.', 'الـ <b>value</b>: وإنت بتنادي الـ function بتتعمل <b>نسخة من قيمة</b> الـ argument وتتبعت. التغيير في النسخة <b>مش بيأثر</b> على المتغير الأصلي عند اللي نادى.')}</${Def}>
          <${Def}>${X('<b>By reference:</b> when calling a function with parameters, <b>the variable itself</b> is passed to the called function, and the original variable <b>can be modified directly</b> by the called function.', 'الـ <b>reference</b>: <b>المتغير نفسه</b> هو اللي بيتبعت، والـ function <b>تقدر تعدّل الأصل مباشرة</b>.')}</${Def}>
          <${Grow} />
          <${Hand}>${t('"copy" = value, "the variable itself" = reference', 'كلمة copy يعني value، والمتغير نفسه يعني reference')}</${Hand}>`, 0),

        page(html`
          <${H2}>${t('Side by side', 'الاتنين جنب بعض')}</${H2}>
          <${TB} cols="88px 1fr 1fr" rows=${A ? [['', 'Value', 'Reference'], ['بيتبعت إيه', 'نسخة من القيمة', 'المتغير نفسه'], ['شكل الـ parameter', '<code>int a</code>', '<code>int&amp; a</code>'], ['التغيير جوه', 'في النسخة بس', 'في الأصل'], ['النداء ينفع فيه', 'متغير أو رقم أو expression ‡', 'متغير من نفس النوع ‡'], ['المثال', '<code>addition</code>', '<code>duplicate</code>, <code>prevnext</code>']] : [['', 'By value', 'By reference'], ['Passed', 'A copy of the value', 'The variable itself'], ['Parameter', '<code>int a</code>', '<code>int&amp; a</code>'], ['A change inside', 'Changes the copy only', 'Changes the original'], ['The call may hold', 'A variable, a number or an expression ‡', 'A variable of the same type ‡'], ['Example', 'addition', 'duplicate, prevnext']]} />
          <${Talk} who="mem">${t('By value I make a new box. By reference I only write a second name on your box.', 'في الـ value بعمل خانة جديدة. في الـ reference بكتب اسم تاني على خانتك وخلاص.')}</${Talk}>`, 0),

        page(html`
          <${Box} kind="exam">${mq('x-val', /^Arguments passed by value to the functions/)}</${Box}>
          <${Dumb} qa=${A ? [['يعني بالـ value مش هعرف آخد نتيجة بره؟', 'تعرف: رجّعها بـ return. اللي مش هيحصل هو إن المتغير الأصلي يتغير لوحده.']] : [['So by value I can never get a result out?', 'You can: return it. What will not happen is the original variable changing by itself.']]} />`, 0),

        page(html`
          <${H2}>${t('Argument or parameter?', 'الـ argument ولا الـ parameter؟')}</${H2}>
          <${UL} items=${A ? ['الـ <b>argument</b> هو اللي بتكتبه في النداء: <code>addition(x, y)</code>', 'الـ <b>parameter</b> هو المتغير اللي في رأس الـ function: a و b. ولو الامتحان قال <b>formal parameters</b> يبقى قصده دول.'] : ['<b>Argument</b>: what you write in the call, x and y in <code>addition(x, y)</code>.', '<b>Parameter</b>: the variable in the function header, a and b. An exam may say "<b>formal parameters</b>": it means these.']} />
          <${Box} kind="exam">${mq('x-ref', /reference to the functions.*the variable itself/)}</${Box}>`, 0),

        page(html`
          <${H2}>${t('Value or reference?', 'الـ value ولا الـ reference؟')}</${H2}>
          <${Box} kind="pencil"><${Sort} id="vr" bins=${[['V', 'Value'], ['R', 'Reference']]} items=${A ? [['بتتعمل نسخة', 0], ['المتغير نفسه بيتبعت', 1], ['<code>int&amp; a</code>', 1], ['<code>int a</code>', 0], ['الأصل في أمان', 0], ['ينفع أبعت الرقم 5 ‡', 0], ['الأصل بيتعدّل مباشرة', 1]] : [['A copy is made', 0], ['The variable itself is passed', 1], ['<code>int&amp; a</code>', 1], ['<code>int a</code>', 0], ['The original is safe', 0], ['I may send the number 5 ‡', 0], ['The original is modified directly', 1]]} /></${Box}>
          <${Hand}>${t('The caller is the function that makes the call.', 'الـ caller هو اللي عمل النداء.')}</${Hand}>`, 0),

        page(html`
          <${Box} kind="watch">${S('The papers <b>swap the two definitions</b>. Do not read the sentence as a whole: find "by value" or "by reference", then find "copy" or "the variable itself".', 'الامتحان بيحب <b>يبدّل التعريفين</b>. متقراش الجملة على بعضها: دوّر على value ولا reference، وبعدها دوّر على copy ولا the variable itself.')}</${Box}>
          <${Box} kind="exam">${mq('x-swap', /reference to the functions.*a copy/)}</${Box}>`, 0),

        page(html`
          <${H2}>${t('By value: addition', 'الـ value: مثال addition')}</${H2}>
          <${Code} lines=${['#include <iostream>', 'using namespace std;', 'int addition (int a, int b)', '{', '  int r;', '  r = a + b;', '  return (r);', '}', 'int main ( )', '{', '  int x=5, y=3, z;', '  z = addition (x,y);', '  cout << "The result is "', '       << z;', '  return 0;', '}']} />
          <${Out} lines=${['The result is 8']} />
          <${P} small=${true}>${X('In the call, a and b become <b>5 and 3</b>. A change to a or b has <b>no effect on x and y</b>: only <b>copies of their values</b> were passed.', 'وقت النداء a بقت <b>5</b> و b بقت <b>3</b>. أي تعديل فيهم <b>مش هيأثر على x و y</b>، لأن اللي اتبعت نسخ بس.')}</${P}>`, 1),

        page(html`<${Fig} name="cp-argcopy" head=${t('Values go in, one value comes back', 'القيم بتدخل وقيمة واحدة بترجع')} />`, 1),

        page(html`
          <${H2}>${t('Change the copies on purpose (ours)', 'غيّر النسخ بالقصد (من عندنا)')}</${H2}>
          <${Code} lines=${['void change(int a, int b)', '{', '  a = a + 10;', '  b = b * a;', '  cout << "inside: " << a', '       << " " << b << endl;', '}', 'int main()', '{', '  int x = 2, y = 3;', '  change(x, y);', '  cout << "main: " << x', '       << " " << y << endl;', '  return 0;', '}']} />
          <${Reveal} id="r-chg" label=${t('What does it print?', 'هيطبع إيه؟')}><${Out} lines=${['inside: 12 36', 'main: 2 3']} /></${Reveal}>
          <${P} small=${true}>${X('<b>Four boxes</b> in memory: x and y belong to main, a and b to change.', 'فيه <b>أربع خانات</b> في الـ memory: x و y بتوع الـ main، و a و b بتوع change.')}</${P}>`, 2),

        page(html`<${Fig} name="cp-memval" head=${t('Four boxes, two owners', 'أربع خانات وصاحبين')} />`, 2),

        page(html`<${Box} kind="exam" title=${PQ}>${pq('p-f', /void f\(int a, int b\)/)}</${Box}>`, 2),

        page(html`
          <${H2}>${t('That trace, step by step', 'التتبع خطوة خطوة')}</${H2}>
          <${Reveal} id="s-f"><${TB} mono=${true} cols="1.7fr 1fr 1fr 1fr 1fr" rows=${[['step', 'x', 'y', 'a', 'b'], ['f(x, y)', '9', '4', '9', '4'], ['a = a - 3', '9', '4', '<b>6</b>', '4'], ['b = a * b', '9', '4', '6', '<b>24</b>'], ['in main', '9', '4', '-', '-']]} /></${Reveal}>
          <${P} small=${true}>${X('When the function ends, a and b <b>disappear</b>. To keep a result, <b>return</b> it or use a <b>reference</b> parameter.', 'لما الـ function تخلص خانات a و b <b>بتختفي</b>. لو محتاج النتيجة رجّعها بـ <b>return</b> أو استخدم <b>reference</b>.')}</${P}>
          <${Box} kind="exam">${mq('x-formal', /^In a function with call-by-value/)}</${Box}>`, 2),

        page(html`
          <${H2}>${t('By reference: one sign', 'الـ reference: علامة واحدة')}</${H2}>
          <${P} small=${true}>${X('We are <b>not passing a copy</b> of the value; we are somehow passing <b>the variable itself</b>. Any modification to the local variables <b>has an effect in their counterpart variables</b> passed in the call.', 'إحنا <b>مش بنبعت نسخة</b>، إحنا بنبعت <b>المتغير نفسه</b>. أي تعديل في الـ parameter <b>بيحصل في المتغير اللي قصاده</b> في النداء.')}</${P}>
          <${Def}>${X('Write the <b>ampersand sign (&amp;) after the type</b> of each parameter: <code>int&amp; a</code>. It specifies that the argument is passed by reference instead of by value.', 'اكتب علامة الـ <b>ampersand (&amp;) بعد الـ type</b> بتاع كل parameter: <code>int&amp; a</code>. هي اللي بتقول reference مش value.')}</${Def}>
          <${Box} kind="watch">${S('The &amp; goes in the <b>prototype and the definition</b>, not in the call ‡. The call is just:', 'علامة الـ &amp; بتتكتب في <b>الـ prototype والـ definition</b> مش في النداء ‡. النداء عادي خالص:')}<${Code} lines=${['duplicate (x, y, z);']} /></${Box}>
          <${Hand}>${t('look at the header first, not at the call', 'بص على الـ header الأول مش على النداء')}</${Hand}>`, 3),

        page(html`
          <${H2}>${t('The lecture program: duplicate', 'برنامج المحاضرة: duplicate')}</${H2}>
          <${Code} lines=${['#include <iostream>', 'using namespace std;', 'void duplicate (int& a,', '        int& b, int& c)', '{', '  a*=2;', '  b*=2;', '  c*=2;', '}', 'int main ()', '{', '  int x=1, y=3, z=7;', '  duplicate (x, y, z);', '  cout << "x=" << x << ", y="', '       << y << ", z=" << z;', '  return 0;', '}']} />
          <${P} small=${true}>${X('Decide what it prints, then turn the page. <b>Slide note:</b> on the slide the two braces of each body are drawn the wrong way round; this is the correct form ‡.', 'قرّر هيطبع إيه وبعدها اقلب الصفحة. <b>ملاحظة:</b> أقواس الـ body في السلايد مرسومة بالعكس، والصح هو اللي هنا ‡.')}</${P}>`, 3),

        page(html`
          <${Box} kind="exam" title=${LE}>${mq('x-dup', /^What is the output of the lecture program\?void duplicate/, BEF)}</${Box}>
          <${Reveal} id="s-dup" label=${t('Trace it line by line', 'اتتبّعه سطر سطر')}><${TB} mono=${true} cols="1.5fr 1fr 1fr 1fr" rows=${[['line', 'x = a', 'y = b', 'z = c'], ['the call', '1', '3', '7'], ['a*=2;', '<b>2</b>', '3', '7'], ['b*=2;', '2', '<b>6</b>', '7'], ['c*=2;', '2', '6', '<b>14</b>'], ['in main', '2', '6', '14']]} /></${Reveal}>`, 4),

        page(html`<${Fig} name="cp-dupref" head=${t('One box, two names', 'خانة واحدة باسمين')} />`, 4),

        page(html`
          <${Box} kind="exam" title=${LE}>${mq('x-noamp', /^If the function had been declared/)}</${Box}>
          <${Box} kind="watch">${S('A forgotten &amp; gives <b>no error message</b>. The program runs and prints the values <b>without having been modified</b>.', 'لو نسيت الـ &amp; <b>مفيش أي error</b>. البرنامج بيشتغل ويطبع القيم <b>من غير تعديل</b>.')}</${Box}>`, 4),

        page(html`
          <${H2}>${t('Swap: the classic use (ours)', 'التبديل: أشهر استخدام (من عندنا)')}</${H2}>
          <${Code} lines=${['void swapV(int a, int b)', '{ int t = a; a = b; b = t; }', 'void swapR(int& a, int& b)', '{ int t = a; a = b; b = t; }', 'int main()', '{', '  int x = 8, y = 3;', '  swapV(x, y);', '  cout << x << " "', '       << y << endl;', '  swapR(x, y);', '  cout << x << " "', '       << y << endl;', '  return 0;', '}']} />
          <${Reveal} id="r-swap" label=${t('What does it print?', 'هيطبع إيه؟')}><${Out} lines=${['8 3', '3 8']} /></${Reveal}>
          <${P} small=${true}>${X('The two bodies are the same. Only the headers differ.', 'الكود جوه الاتنين واحد. الفرق في الـ header بس.')}</${P}>`, 4),

        page(html`<${Fig} name="cp-swapref" head=${t('swapV, swapR, and one of each', 'التلاتة: نسخ، وأصل، وخليط')} />`, 4),

        page(html`<${Box} kind="exam" title=${PQ}>${pq('p-mix', /void mix\(int& a, int b\)/)}</${Box}>`, 4),

        page(html`
          <${H2}>${t('How to trace a mixed function', 'إزاي تتتبّع function خليط')}</${H2}>
          <${OL} items=${A ? ['<b>من غير &amp;</b>: ارسم خانة جديدة للـ parameter وانسخ فيها القيمة.', '<b>مع &amp;</b>: متعملش خانة، اكتب الاسم التاني على خانة الـ main.', 'امشي سطر سطر، وفي الآخر اشطب الخانات الجديدة.'] : ['<b>No &amp;</b>: draw a new box for the parameter and copy the value into it.', '<b>With &amp;</b>: no new box. Write the second name on main\'s box.', 'Go line by line. At the end, cross out the new boxes.']} />
          <${P} small=${true}>${X('The last question, <code>mix(int&amp; a, int b)</code> with x = 6, y = 2:', 'السؤال اللي فات، x بـ 6 و y بـ 2:<span class="ltr"><code>mix(int&amp; a, int b)</code></span>')}</${P}>
          <${Reveal} id="s-mix"><${TB} mono=${true} cols="1.6fr 1fr 1fr 1fr" rows=${[['line', 'x = a', 'y', 'b'], ['mix(x, y)', '6', '2', '2'], ['b = b + 1', '6', '2', '<b>3</b>'], ['a = a * b', '<b>18</b>', '2', '3'], ['in main', '18', '2', '-']]} /></${Reveal}>
          <${P} small=${true}>${X('In the picture it was the other way: <code>mix(int a, int&amp; b)</code> with a = a + b; b = a * 2; turned 4, 5 into <b>4, 18</b>.', 'في الرسمة كان العكس: الـ &amp; على b، فـ x فضلت <b>4</b> و y بقت <b>18</b>.')}</${P}>`, 4),

        page(html`
          <${Fireside} sub=${t('Tonight: Value and Reference', 'الليلة: الـ value والـ reference')} />
          <${Chat} names=${['Value', 'Reference']} lines=${A ? [[0, 'أنا باخد <b>نسخة</b>. الأصل عمره ما يتأذي مني.'], [1, 'وأنا باخد <b>المتغير نفسه</b>. اللي أعمله بيفضل.'], [0, 'ابعتلي 5 أو <code>x+1</code>، مفيش مشكلة ‡.'], [1, 'أنا لأ، لازم متغير من نفس النوع ‡.'], [0, 'عايز ترجّع نتيجة؟ return، وواحدة بس.'], [1, 'وأنا أطلّع نتيجتين أو تلاتة.'], [0, 'يبقى أنا للداخل.'], [1, 'وأنا للنتايج. اتفقنا.']] : [[0, 'I take a <b>copy</b>. The original is always safe with me.'], [1, 'I take <b>the variable itself</b>. What I do stays done.'], [0, 'Send me 5 or <code>x+1</code>, no problem ‡.'], [1, 'Not me. I need a variable of the same type ‡.'], [0, 'You want a result back? <code>return</code>, and only one.'], [1, 'I can carry out two results, or three.'], [0, 'So I am for the inputs.'], [1, 'And I am for the results. Deal.']]} />`, 5),

        page(html`
          <${H2}>${t('More than one result: prevnext', 'أكتر من نتيجة: prevnext')}</${H2}>
          <${P} small=${true}>${X('A <code>return</code> gives back <b>one</b> value. Each reference parameter carries one more result out.', 'الـ <code>return</code> بترجّع قيمة <b>واحدة</b>. وكل reference parameter بيطلّع نتيجة كمان.')}</${P}>
          <${Code} lines=${['#include <iostream>', 'using namespace std;', 'void prevnext (int x,', '       int& prev, int& next)', '{', '  prev = x-1;', '  next = x+1;', '}', 'int main ()', '{', '  int x=100, y, z;', '  prevnext (x, y, z);', '  cout << "Previous=" << y', '       << ", Next=" << z;', '  return 0;', '}']} />`, 5),

        page(html`
          <${Box} kind="exam" title=${LE}>${mq('x-prev', /^What does this lecture program print\?void prevnext/, BEF)}</${Box}>
          <${Reveal} id="s-prev" label=${t('Trace it', 'اتتبّعه')}><${TB} mono=${true} cols="1.7fr 1fr 1fr 1fr" rows=${[['line', 'x', 'y = prev', 'z = next'], ['the call', '100', '?', '?'], ['prev = x-1', '100', '<b>99</b>', '?'], ['next = x+1', '100', '99', '<b>101</b>']]} /></${Reveal}>
          <${Hand}>${t('inputs by value, results by reference', 'الداخل value والنتايج reference')}</${Hand}>`, 5),

        page(html`<${Fig} name="cp-prevnext" head=${t('Try your own x', 'جرّب x من عندك')} />`, 5),

        page(html`
          <${H2}>${t('Your turn: sum and average (ours)', 'دورك: المجموع والمتوسط (من عندنا)')}</${H2}>
          <${P} small=${true}>${X('Write one function that gives back the sum <b>and</b> the average of three integers. Header first!', 'اكتب function واحدة ترجّع مجموع <b>ومتوسط</b> تلات أرقام صحيحة. ابدأ بالـ header!')}</${P}>
          <${Reveal} id="r-stats"><${Code} lines=${['void stats(int a, int b, int c,', '      int& sum, double& avg)', '{ sum = a + b + c;', '  avg = sum / 3.0; }', 'int main()', '{', '  int s;', '  double v;', '  stats(4, 7, 10, s, v);', '  cout << "Sum = " << s', '       << ", Average = " << v;', '  return 0;', '}']} /><${Out} lines=${['Sum = 21, Average = 7']} /></${Reveal}>
          <${P} small=${true}>${X('Divide by <b>3.0</b>, not 3, to avoid integer division.', 'اقسم على <b>3.0</b> مش 3، عشان متبقاش integer division.')}</${P}>`, 5),
        page(html`
          <${H2}>${t('Default values', 'القيم الافتراضية')}</${H2}>
          <${Def}>${X('When declaring a function we can specify a <b>default value for each of the last parameters</b>, using the <b>assignment operator (=)</b> and a value: <code>int b=2</code>.', 'وإنت بتعلن الـ function تقدر تدّي <b>قيمة افتراضية لآخر parameters</b>، بعلامة الـ <b>assignment</b> وبعدها القيمة: <code>int b=2</code>')}</${Def}>
          <${OL} items=${A ? ['لو <b>مبعتّش</b> قيمة للـ parameter ده، <b>الـ default بيشتغل</b>.', 'لو <b>بعتّ</b> قيمة، الـ default <b>بيتلغي</b> وبتتاخد القيمة اللي بعتها.'] : ['Value <b>not passed</b> in the call: <b>the default value is used</b>.', 'Value <b>specified</b>: the default is <b>ignored</b> and the passed value is used instead.']} />
          <${Talk} who="cust">${t('One tea, please.', 'واحد شاي لو سمحت.')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${t('You did not say how much sugar, so you get two spoons. That is a default (our analogy).', 'مقلتش السكر كام، يبقى معلقتين. ده الـ default (تشبيه من عندنا).')}</${Talk}>
          <${Hand}>${t('say "four spoons" and the default is ignored', 'لو قلت أربعة، الـ default بيتلغي')}</${Hand}>`, 6),

        page(html`
          <${H2}>${t('The lecture program: divide', 'برنامج المحاضرة: divide')}</${H2}>
          <${Code} lines=${['#include <iostream>', 'using namespace std;', 'int divide (int a, int b=2)', '{', '  int r;', '  r=a/b;', '  return (r);', '}', 'int main ()', '{', '  cout << divide (12);', '  cout << endl;', '  cout << divide (20,4);', '  return 0;', '}']} />
          <${Box} kind="brain">${S('The first call sends one number to a function with two parameters. Is that an error?', 'النداء الأول باعت رقم واحد لـ function ليها اتنين parameters. ده error؟')}</${Box}>`, 6),

        page(html`
          <${Box} kind="exam" title=${LE}>${mq('x-div', /^What is the output of the lecture program\?int divide/, BEF)}</${Box}>
          <${Reveal} id="s-div" label=${t('Step by step', 'خطوة خطوة')}><${TB} mono=${true} cols="1.4fr .7fr 1.4fr 1fr" rows=${[['call', 'a', 'b', 'result'], ['divide(12)', '12', '2 (default)', '12/2 = <b>6</b>'], ['divide(20,4)', '20', '4 (passed)', '20/4 = <b>5</b>']]} /></${Reveal}>`, 6),

        page(html`<${Fig} name="cp-defaults" head=${t('Who fills each parameter?', 'مين بيملا كل parameter؟')} />`, 6),

        page(html`
          <${H2}>${t('Three rules for defaults', 'تلات قواعد للـ defaults')}</${H2}>
          <${H3}>${t('1. Defaults start from the right', 'الأولى: الـ defaults من اليمين')}</${H3}>
          <${Code} lines=${['int f(int a, int b=2, int c=3)', 'int f(int a=1, int b) // error']} />
          <${P} small=${true}>${X('In the second, b comes after a default and has none: compile error ‡.', 'في التانية b جاية بعد default ومالهاش default: يبقى compile error ‡.')}</${P}>
          <${H3}>${t('2. Arguments fill from the left', 'التانية: القيم بتتملي من الشمال')}</${H3}>
          <${P} small=${true}>${X('You cannot skip w and give only h ‡.', 'مينفعش تعدّي w وتبعت h بس ‡.')}</${P}>
          <${TB} mono=${true} cols="1fr 1.5fr" rows=${[['int l, int w=2, int h=3', 'l*w*h'], ['vol(4)', '4*2*3 = 24'], ['vol(4,5)', '4*5*3 = 60'], ['vol(4,5,6)', '4*5*6 = 120']]} />
          <${H3}>${t('3. Write the default once', 'التالتة: اكتب الـ default مرة واحدة')}</${H3}>
          <${P} small=${true}>${X('If there is a prototype, put it <b>in the prototype</b>, and not again in the definition below main ‡.', 'لو فيه prototype حطه <b>في الـ prototype</b>، ومتكررهوش في الـ definition تحت ‡.')}</${P}>`, 6),

        page(html`<${Box} kind="exam" title=${PQ}>${pq('p-box', /int box\(int l/)}</${Box}>`, 6),

        page(html`
          <${Reveal} id="s-box" label=${t('box, step by step', 'حل box خطوة خطوة')}><${TB} mono=${true} cols="1.2fr .5fr .5fr .5fr 1.4fr" rows=${[['call', 'l', 'w', 'h', 'result'], ['box(5)', '5', '3', '2', '5*3*2 = 30'], ['box(5,4)', '5', '4', '2', '5*4*2 = 40'], ['box(5,4,1)', '5', '4', '1', '5*4*1 = 20']]} /></${Reveal}>
          <${Box} kind="exam" title=${PQ}>${pq('p-legal', /^Which parameter list is legal/)}</${Box}>`, 6),

        page(html`
          <${H2}>${t('One name, many functions', 'اسم واحد لكذا function')}</${H2}>
          <${Def}>${X('In C++ two different functions can have the <b>same name</b> if their <b>parameter types or number are different</b> (different signatures). This is called <b>function overloading</b>.', 'في الـ <bdi dir="ltr">C++</bdi> ينفع أكتر من function ليهم <b>نفس الاسم</b> بشرط إن <b>أنواع الـ parameters أو عددهم</b> مختلف (يعني signatures مختلفة). ده اسمه <b>function overloading</b>.')}</${Def}>
          <${P} small=${true}>${X('It is used to create several functions of the same name that perform <b>similar tasks, but on different data types</b>.', 'بنستخدمه عشان نعمل كذا function بنفس الاسم بتعمل <b>شغل متشابه بس على أنواع داتا مختلفة</b>:<span class="ltr">"similar tasks, but on different data types"</span>')}</${P}>
          <${Talk} who="dev">${t('Two functions called square? How do you know which one I want?', 'اتنين functions اسمهم square؟ هتعرف إزاي أنا عايز أنهي؟')}</${Talk}>
          <${Talk} who="compiler" flip=${true}>${t('I read your arguments: how many, which types, in which order.', 'بقرا الـ arguments بتاعتك: كام واحد، وأنواعهم إيه، وبأنهي ترتيب.')}</${Talk}>`, 7),

        page(html`
          <${Box} kind="exam">${mq('x-multi', /^Function overloading allows multiple/)}</${Box}>
          <${Box} kind="relax">${S('You already use it. Many functions in the <b>math library</b> are overloaded: the C++ standard requires <b>float, double and long double</b> versions of them.', 'إنت بتستخدمه أصلًا. دوال كتير في الـ <b>math library</b> معمول لها overloading، والـ standard بيطلب تلات نسخ:<span class="ltr">float, double, long double</span>')}</${Box}>`, 7),

        page(html`
          <${Box} kind="exam">${mq('x-either', /^Function overloading is used to create the same name/)}</${Box}>
          <${Box} kind="watch">${S('<b>The return type does not count.</b> The signature is the name and the parameter types only (Lecture 8). Two functions that differ only in the return type: compilation error.', '<b>نوع الـ return مش محسوب.</b> الـ signature هي الاسم وأنواع الـ parameters بس (محاضرة 8). لو الفرق في الـ return type لوحده يبقى compilation error.')}</${Box}>`, 7),

        page(html`<${Fig} name="cp-sigcheck" head=${t('You be the compiler: five pairs', 'اعمل نفسك الـ compiler: خمس أزواج')} />`, 7),

        page(html`<${Box} kind="exam">${mq('x-similar', /^Function overloading is used to create several/)}<${K.Gap} h=${8} />${mq('x-can', /^Can we overload/)}</${Box}>`, 7),

        page(html`<${Box} kind="exam" title=${PQ}>${pq('p-exam', /^What does the C\+\+ compiler examine/)}</${Box}>
          <${Box} kind="watch">${S('A rectangle and a triangle both need <b>two doubles</b>. Two functions <code>area(double, double)</code> in one program have the <b>same signature</b>: compile error. Rename one.', 'المستطيل والمثلث الاتنين محتاجين <b>اتنين double</b>. لو سميتهم area في نفس البرنامج هيبقوا <b>نفس الـ signature</b>: يبقى compile error. غيّر اسم واحد.')}</${Box}>`, 7),

        page(html`
          <${H2}>${t('square: one for int, one for double', 'مثال square: نسخة int ونسخة double')}</${H2}>
          <${Code} lines=${['int square (int x)', '{ cout << "square of integer "', '       << x << " is ";', '  return (x * x); }', 'double square (double y)', '{ cout << "square of double "', '       << y << " is ";', '  return (y * y); }']} />
          <${P} small=${true}>${X('Each version prints its own sentence <b>first</b>, then returns the value.', 'كل نسخة بتطبع جملتها <b>الأول</b>، وبعدها بترجّع القيمة.')}</${P}>
          <${Box} kind="brain">${S('main will print <code>square (7)</code> and <code>square (7.5)</code>. Write the two output lines before you turn the page.', 'الـ main هتطبع <code>square (7)</code> وبعدها <code>square (7.5)</code>. اكتب السطرين قبل ما تقلب الصفحة.')}</${Box}>`, 8),

        page(html`
          <${H2}>${t('square: the main', 'مثال square: الـ main')}</${H2}>
          <${Code} lines=${['int main ( ) {', '  cout << square (7);', '  cout << "\\n";', '  cout << square (7.5);', '  cout << "\\n";', '  return 0;', '}']} />
          <${Reveal} id="r-sq"><${Out} lines=${['square of integer 7 is 49', 'square of double 7.5 is 56.25']} /></${Reveal}>
          <${P} small=${true}>${X('7 is an int, 7.5 is a double. The sentence is printed <b>inside</b> the function, and main prints the returned number after it.', 'الرقم 7 نوعه int، والرقم 7.5 نوعه double. الجملة بتتطبع <b>جوه</b> الـ function، وبعدها الـ main بتطبع الرقم اللي رجع.')}</${P}>
          <${Box} kind="watch" title=${t('Slide note ‡', 'ملاحظة على السلايد ‡')}>${S('The slide writes the texts <b>without the spaces</b>, so its code would really print:', 'السلايد كاتب النصوص <b>من غير مسافات</b>، فالكود بتاعه كان هيطبع:')}<${Out} lines=${['square of integer7is49']} /></${Box}>`, 8),

        page(html`
          <${H2}>${t('operate: same name, different work', 'مثال operate: نفس الاسم وشغل مختلف')}</${H2}>
          <${Code} lines=${['int operate (int a, int b)', '{ return (a*b); }', 'float operate (float a,', '               float b)', '{ return (a/b); }', 'int main () {', '  int x=5,y=2;', '  float n=5.0,m=2.0;', '  cout << operate (x,y);', '  cout << "\\n";', '  cout << operate (n,m);', '  cout << "\\n";', '  return 0;', '}']} />
          <${Hand}>${t('look at the types of x, y, n, m first', 'بص على أنواع المتغيرات الأول')}</${Hand}>`, 8),

        page(html`
          <${Box} kind="exam" title=${LE}>${mq('x-op', /^What is the output of the lecture program\?int operate/, BEF)}</${Box}>
          <${Reveal} id="s-op" label=${t('Step by step', 'خطوة خطوة')}><${TB} mono=${true} cols="1fr 1.1fr 1.7fr" rows=${[['call', 'types', 'result'], ['(x,y)', 'int, int', '5*2 = <b>10</b>'], ['(n,m)', 'float, float', '5.0/2.0 = <b>2.5</b>']]} /></${Reveal}>`, 8),

        page(html`<${Fig} name="cp-overpick" head=${t('Tap a call, see who answers', 'اضغط على نداء وشوف مين بيرد')} />`, 8),

        page(html`
          <${Box} kind="exam" title="Exam 2023/24 (10)">${S('What is the output of this program? Note: a = 97, b = 98.', 'البرنامج ده هيطبع إيه؟ معاك: a بـ 97 و b بـ 98.')}</${Box}>
          <${Code} lines=${['int sum (int x, int y) {', 'return x+ y;}', 'string sum (string x,', '            string y) {', 'return x+ y;}', '', 'int main () {', 'cout<<"the result is:\\t "', '    <<sum(3,4)<<endl;', 'cout<<"the result is:\\t"', '    <<sum(\'a\', \'b\')<<endl;', 'cout<<"the result is:\\t"', '    <<sum("a","b")<<endl;', 'return 0;', '}']} />
          <${Hand}>${t('one quote or two? that is the question', 'واحدة quote ولا اتنين؟ هو ده السؤال')}</${Hand}>`, 8),

        page(html`
          <${H2}>${t('The answer: 7, 195, ab', 'الإجابة: 7 و 195 و ab')}</${H2}>
          <${OL} items=${A ? ['النداء <code>sum(3,4)</code>: اتنين int، والناتج <b>7</b>.', 'النداء <code>sum(\'a\', \'b\')</code>: اتنين <b>char</b>. مفيش نسخة char، فبيروحوا لنسخة الـ int بالـ ASCII ‡:<span class="ltr">97 + 98 = 195</span>', 'النداء <code>sum("a","b")</code>: نصوص، فبتشتغل نسخة الـ string وعلامة الـ + بتلزقهم: <b>ab</b> ‡.'] : ['<code>sum(3,4)</code>: two ints, so 3 + 4 = <b>7</b>.', '<code>sum(\'a\', \'b\')</code>: two <b>chars</b>. There is no char version, so they go to the int version as ASCII codes ‡: 97 + 98 = <b>195</b>.', '<code>sum("a","b")</code>: text, so the string version runs, where + joins: <b>ab</b> ‡.']} />
          <${Box} kind="watch" title=${t('Ambiguous call ‡', 'نداء محيّر ‡')}>${S('<code>operate(5, 2.5f)</code> mixes int and float. Neither version fits better, so the compiler reports an <b>error</b>. <code>operate(5.0, 2.0)</code> fails too: 5.0 written directly is a <b>double</b>, not a float.', 'النداء <code>operate(5, 2.5f)</code> خلط int مع float. مفيش نسخة أنسب من التانية، فالـ compiler بيطلّع <b>error</b>. وكمان <code>operate(5.0, 2.0)</code> error، لأن 5.0 كده <b>double</b> مش float.')}</${Box}>`, 8),
        page(html`
          <${H2}>${t('The lab: one name, three areas', 'الـ Lab: اسم واحد وتلات مساحات')}</${H2}>
          <${P} small=${true}>${X('<b>Task:</b> calculate the area of a square, a rectangle and a circle.', '<b>المطلوب:</b> احسب مساحة مربع ومستطيل ودايرة.')}</${P}>
          <${Code} lines=${['int cal_area(int);', 'int cal_area(int, int);', 'double cal_area(double);']} />
          <${P} small=${true}>${X('Three prototypes: square, rectangle, circle. Below main come the bodies:', 'دي تلات prototypes: مربع ومستطيل ودايرة. وتحت الـ main بييجي الكود بتاعهم:')}</${P}>
          <${Code} lines=${['int cal_area(int l)', '{ return l*l; }', 'int cal_area(int L, int W)', '{ return L*W; }', 'double cal_area(double radius)', '{', '  double pi = 3.14;', '  double area', '    = pi * radius * radius;', '  return area;', '}']} />`, 9),

        page(html`
          <${H2}>${t('The lab: main', 'الـ Lab: الـ main')}</${H2}>
          <${Code} lines=${['int main() {', '  float rad = 0;', '  cout << "Enter Radius of "', '       << "circle \\n";', '  cin >> rad;', '  cout << "Circle Area = \\t"', '    << cal_area(rad) << endl;', '  cout', '    << "Area of Rectangle = "', '    << setw(20)', '    << cal_area(8, 4) << endl;', '  cout << "Area of Square = \\t"', '    << setw(20)', '    << cal_area(12) << endl;', '  return 0;', '}']} />
          <${P} small=${true}>${X('<code>setw</code> needs <code>#include &lt;iomanip&gt;</code>. Three calls with one name: say which version answers each, then check in the picture.', 'الـ <code>setw</code> محتاجة <code>#include &lt;iomanip&gt;</code>. دي تلات نداءات بنفس الاسم: قول أنهي نسخة هترد على كل واحد، وبعدها راجع في الرسمة.')}</${P}>`, 9),

        page(html`<${Fig} name="cp-calarea" head=${t('Three calls, three versions', 'تلات نداءات وتلات نسخ')} />`, 9),

        page(html`<${Box} kind="exam" title=${LE}>${mq('x-lab', /^In the lab program, cal_area/)}</${Box}>
          <${Hand}>${t('float widens to double ‡', 'الـ float بيوسع ويبقى double ‡')}</${Hand}>`, 9),

        page(html`
          <${H2}>${t('A fourth version, with a reference', 'نسخة رابعة، بـ reference')}</${H2}>
          <${Code} lines=${['void cal_area(double r,', '      double pi, double& area)', '{ area = pi*r*r; }']} />
          <${P} small=${true}>${X('Legal overloading: three parameters. It returns nothing; the result comes out in the third argument. The lab never calls it, but this works:', 'ده overloading سليم لأن العدد تلاتة. مش بترجّع حاجة، والنتيجة بتطلع في الـ argument التالت. الـ Lab مش بيناديها، بس ده شغّال:')}</${P}>
          <${Code} lines=${['double s;', 'cal_area(5, 3.14, s);', 'cout << s;   // 78.5']} />
          <${Box} kind="watch" title=${t('Lab slide errors ‡', 'أخطاء في سلايد الـ Lab ‡')}>
            <${TB} mono=${true} cols="1fr 1fr" rows=${[['slide', 'correct'], ['Flaot', 'float'], ['Cout', 'cout'], ['“text”', '"text"'], ['void main()', 'int main()']]} /></${Box}>`, 9),

        page(html`
          <${H2}>${t('The exam program', 'برنامج الامتحان')}</${H2}>
          <${Box} kind="exam" title="Exams 2023/24, 2022/23 (2nd)">${S('Write a C++ Program to calculate area of circle and area of rectangle using function overloading. (Area of rectangle=length*width, Area of circle=π*r*r)', 'اكتب برنامج يحسب مساحة دايرة ومساحة مستطيل باستخدام الـ function overloading:<span class="ltr">Area of rectangle=length*width</span><span class="ltr">Area of circle=π*r*r</span>')}</${Box}>
          <${H3}>${t('Where the marks are', 'الدرجات على إيه')}</${H3}>
          <${UL} items=${A ? ['نفس الاسم <b>مرتين</b>.', 'قايمتين parameters <b>مختلفتين</b>.', 'القوانين مظبوطة، و π تكتبها 3.14 أو 3.14159.', '<b>النداءين</b> في الـ main.'] : ['The same name, <b>twice</b>.', '<b>Different</b> parameter lists.', 'The right formulas, with π as 3.14 or 3.14159.', '<b>Both calls</b> in main.']} />
          <${Talk} who="lens">${t('areaCircle and areaRect are two names. That is not overloading!', 'لو سميتهم areaCircle و areaRect يبقوا اسمين مختلفين، وده مش overloading!')}</${Talk}>`, 10),

        page(html`
          <${H2}>${t('One pattern for all of them (ours)', 'قالب واحد ليهم كلهم (من عندنا)')}</${H2}>
          <${Code} lines=${['#include <iostream>', 'using namespace std;', 'double area(double r)', '{ return 3.14 * r * r; }', 'double area(double l, double w)', '{ return l * w; }', 'int main() {', '  double r, l, w;', '  cout << "Enter r, l and w: ";', '  cin >> r >> l >> w;', '  cout << "Circle = "', '       << area(r) << endl;', '  cout << "Rectangle = "', '       << area(l, w) << endl;', '  return 0; }']} />
          <${P} small=${true}>${X('With 3, 4 and 2.5 it prints:', 'لو دخّلت 3 و 4 و 2.5 هيطبع:')}</${P}>
          <${Out} lines=${['Circle = 28.26', 'Rectangle = 10']} />`, 10),

        page(html`
          <${Box} kind="exam" title="Exam 2024/25 (10)">${S('Write a C++ Program that compute the area of triangle and the area of the circle. Using function overloading. (Area of circle=3.14*r*r, area of triangle=0.5*b*h)', 'اكتب برنامج يحسب مساحة مثلث ومساحة دايرة بالـ function overloading:<span class="ltr">circle=3.14*r*r, triangle=0.5*b*h</span>')}</${Box}>
          <${Reveal} id="r-tri" label=${t('What changes?', 'إيه اللي هيتغير؟')}><${Code} lines=${['double area(double b, double h)', '{ return 0.5 * b * h; }']} />${S('The rest is the same pattern. r = 5, b = 6, h = 7 give <b>78.5</b> and <b>21</b>.', 'الباقي نفس القالب. مع 5 و 6 و 7 الناتج <b>78.5</b> و <b>21</b>.')}</${Reveal}>
          <${Box} kind="watch">${S('Never write <code>1/2*b*h</code>: 1/2 is integer division and gives <b>0</b>.', 'اوعى تكتب <code>1/2*b*h</code>: دي integer division وبتطلّع <b>صفر</b>.')}</${Box}>
          <${Hand}>${t('rectangle and triangle together? rename one', 'مستطيل ومثلث مع بعض؟ غيّر اسم واحد')}</${Hand}>`, 10),

        page(html`
          <${H2}>${t('Sheet 9: the template minimum', 'سؤال Sheet 9: الـ template')}</${H2}>
          <${P} small=${true}>${X('Templates are <b>not in the slides</b>; only Sheet 9 asks. Learn this one program.', 'الـ templates <b>مش في السلايدز</b>، Sheet 9 بس اللي طالبها. احفظ البرنامج ده.')}</${P}>
          <${Code} lines=${['template <class T>', 'T minimum(T a, T b)', '{ if (a < b)', '    return a;', '  else', '    return b; }', 'int main() {', '  cout << minimum(7, 3)', '       << endl;', '  cout << minimum(2.5, 4.1)', '       << endl;', "  cout << minimum('d', 'b')", '       << endl;', '  return 0;', '}']} />
          <${Reveal} id="r-min" label=${t('What does it print?', 'هيطبع إيه؟')}><${Out} lines=${['3', '2.5', 'b']} /></${Reveal}>`, 11),

        page(html`<${Fig} name="cp-minimum" head=${t('Watch T become a real type', 'شوف T وهي بتبقى نوع حقيقي')} />`, 11),

        page(html`<${H2}>${t('Which one is right?', 'أنهي واحدة صح؟')}</${H2}>${mq('x-tmpl', /^Consider function Template minimum/)}`, 11),

        page(html`
          <${H2}>${t('Templates in four lines ‡', 'الـ template في أربع سطور ‡')}</${H2}>
          <${UL} items=${A ? ['هي <b>function واحدة</b> لنوع عام اسمه <b>T</b>، والـ compiler بيحط النوع الحقيقي حسب النداء.', 'سطر <code>template &lt;class T&gt;</code> قبل الـ function على طول ومن غير semicolon. وبعده T هي نوع الـ return ونوع الاتنين parameters.', 'كتابة <code>template &lt;typename T&gt;</code> نفس المعنى.', 'لازم <b>الاتنين نفس النوع</b>: النداء <code>minimum(3, 4.5)</code> مش هيعمل compile. اكتب <code>minimum(3.0, 4.5)</code>.'] : ['<b>One function</b> written for a general type <b>T</b>. The compiler puts in the real type according to the call.', '<code>template &lt;class T&gt;</code> comes directly before the function, with no semicolon. T is then the return type and the type of both parameters.', '<code>template &lt;typename T&gt;</code> means the same.', '<b>Both arguments must have the same type.</b> <code>minimum(3, 4.5)</code> does not compile; write <code>minimum(3.0, 4.5)</code>.']} />
          <${TB} cols="1fr 1fr" rows=${A ? [['Overloading', 'Template'], ['بتكتب <b>كذا</b> function بنفس الاسم', 'بتكتب كود <b>واحد</b>'], ['الكود جواهم ممكن يختلف', 'بيشتغل على أنواع كتير']] : [['Overloading', 'Template'], ['You write <b>several</b> functions with one name', 'You write <b>one</b> body'], ['The bodies may differ', 'It works for many types']]} />`, 11),

        page(html`
          <${H2}>${t('Mistakes with & ‡', 'أخطاء الـ & المشهورة ‡')}</${H2}>
          <${P} small=${true}>${X('<b>Two kinds:</b> the compiler stops you, or the program runs with a <b>wrong result</b>. Only the first row runs. (dup = duplicate, one parameter.)', '<b>نوعين</b>: compile error، أو يشتغل و<b>الناتج غلط</b>. أول صف بس هو اللي بيشتغل. (كلمة dup اختصار duplicate.)')}</${P}>
          <${TB} cols="1.15fr 1fr 1fr" rows=${A ? [['الغلط', 'بيحصل إيه', 'الصح'], ['عايز تغيّر x بـ <code>dup(int a)</code>', 'بيشتغل بس x زي ما هي', '<code>dup(int&amp; a)</code>'], ['<code>dup(5)</code>', 'الـ 5 مش متغير: error', '<code>dup(x)</code>'], ['متغير x نوعه double', 'لازم نفس النوع: error', 'خلّي x نوعها int'], ['<code>dup(&amp;x)</code>', 'ده compile error', '<code>dup(x)</code>'], ['الـ &amp; في الـ prototype بس', 'مفيش definition مطابق: build error', 'نفس الـ header في الاتنين'], ['<code>cout &lt;&lt; dup(x);</code>', 'الـ void مالهاش قيمة: error', '<code>dup(x); cout &lt;&lt; x;</code>']] : [['Wrong', 'What happens', 'Right'], ['<code>dup(int a)</code> to change x', 'Runs, x unchanged', '<code>dup(int&amp; a)</code>'], ['<code>dup(5)</code>', 'Error: 5 is not a variable', '<code>dup(x)</code>'], ['<code>dup(x)</code>, x is double', 'Error: types must match', 'Declare x as int'], ['<code>dup(&amp;x)</code>', 'Compile error', '<code>dup(x)</code>'], ['&amp; in the prototype only', 'Build error: no matching definition', 'Same header in both'], ['<code>cout &lt;&lt; dup(x);</code>', 'Error: void has no value', '<code>dup(x); cout &lt;&lt; x;</code>']]} />`, 12),

        page(html`
          <${H2}>${t('Mistakes with defaults and names ‡', 'أخطاء الـ defaults والأسماء ‡')}</${H2}>
          <${TB} cols="1.1fr 1fr 1.1fr" rows=${A ? [['الغلط', 'بيحصل إيه', 'الصح'], ['<code>f(int a=1, int b)</code>', 'المتغير b مالوش default: error', '<code>f(int a, int b=1)</code>'], ['<code>divide()</code>', 'الـ arguments ناقصة: error', '<code>divide(12)</code>'], ['الـ default في الـ prototype والـ definition', 'ده compile error', 'في الـ prototype بس'], ['<code>int f(int a)</code><br><code>double f(int a)</code>', 'نفس الـ signature: error', 'غيّر نوع parameter أو العدد'], ['النداء <code>f(5)</code> مع:<br><code>f(int a)</code><br><code>f(int a, int b=2)</code>', 'نداء ambiguous: error', 'شيل الـ default أو نسخة منهم']] : [['Wrong', 'What happens', 'Right'], ['<code>f(int a=1, int b)</code>', 'Error: b has no default', '<code>f(int a, int b=1)</code>'], ['<code>divide()</code>', 'Error: too few arguments', '<code>divide(12)</code>'], ['Default in the prototype and again in the definition', 'Compile error', 'Keep it in the prototype only'], ['<code>int f(int a)</code><br><code>double f(int a)</code>', 'Error: same signature', 'Change a parameter type or the number'], ['<code>f(int a)</code><br><code>f(int a, int b=2)</code><br>then <code>f(5)</code>', 'Error: ambiguous call', 'Remove the default or one version']]} />`, 12),

        page(html`<${H2}>${t('Find five errors (ours)', 'لاقي خمس أخطاء (من عندنا)')}</${H2}>
          <${P} small=${true}>${X('twice() must double x in main; rect(3) should use height 2.', 'المطلوب: twice تضاعف x اللي في الـ main، و rect ارتفاعها الافتراضي 2.')}</${P}><${BugGame} />`, 12),

        page(html`
          <${H2}>${t('The corrected program', 'البرنامج بعد التصحيح')}</${H2}>
          <${Code} lines=${['int area(int side)', '{ return side * side; }', 'double area(double r)', '{ return 3.14 * r * r; }', 'int rect(int w, int h = 2)', '{ return w * h; }', 'void twice(int& n)', '{ n = n * 2; }', 'int main() {', '  int x = 5;', '  twice(x);', '  cout << area(x) << endl;', '  cout << area(2.0) << endl;', '  cout << rect(3) << endl;', '  return 0; }']} />
          <${Reveal} id="r-fix" label=${t('What does it print?', 'هيطبع إيه؟')}><${Out} lines=${['100', '12.56', '6']} /></${Reveal}>
          <${P} small=${true}>${X('x becomes 10, so 10*10; then 3.14*2*2; then 3*2.', 'المتغير x بقى 10، فالحسابات بالترتيب:<span class="ltr">10*10, 3.14*2*2, 3*2</span>')}</${P}>`, 12),

        page(html`
          <${H2}>${t('Send a whole array', 'ابعت array كاملة')}</${H2}>
          <${P} small=${true}>${X('In the function: <b>empty brackets</b> and the size. In the call: the <b>name only</b>.', 'في الـ function: <b>أقواس فاضية</b> ومعاها العدد. وفي النداء: <b>الاسم بس</b>.')}</${P}>
          <${Code} lines=${['void addOne(int a[], int size)', '{', '  for (int i = 0; i < size; i++)', '    a[i]++;', '}', 'int main() {', '  int m[3] = {7, 8, 9};', '  addOne(m, 3);', '  cout << m[0] << " " << m[1]', '       << " " << m[2];', '}']} />
          <${Out} lines=${['8 9 10']} />
          <${P} small=${true}>${X('The <b>original</b> changed, without any &amp;. The array name is the address of its first element, so no copy is made.', 'الـ array <b>الأصلية</b> اتغيرت من غير علامة الـ reference، لأن اسمها هو عنوان أول عنصر، فمفيش نسخة.')}</${P}>`, t('From the lecture notes book', 'من مذكرة المادة')),

        page(html`
          <${H2}>${t('One element is only a value', 'عنصر واحد يبقى قيمة عادية')}</${H2}>
          <${Code} lines=${['void change(int x) { x = 100; }', '// in main:', 'change(m[2]);']} />
          <${Reveal} id="oneel" label=${t('Does m[2] become 100?', 'العنصر هيبقى 100؟')}>${S('No. One element is passed <b>by value</b>: x is a copy, and m[2] stays as it was.', 'لأ. العنصر الواحد بيتبعت <b>by value</b>: الـ x نسخة، والأصل زي ما هو.')}</${Reveal}>
          <${TB} cols="1fr 1fr" rows=${[[t('You send', 'بتبعت'), t('The original', 'الأصل')], ['<code>f(m, 3)</code>', t('can change', 'ممكن يتغير')], ['<code>f(m[2])</code>', t('is safe', 'في أمان')]]} />
          <${Box} kind="watch">${S('For a 2D array only the <b>first</b> brackets may be empty: <code>int a[][4]</code>. The compiler must know how long a row is.', 'في الـ <bdi dir="ltr">2D</bdi> <b>أول قوس بس</b> ينفع يبقى فاضي: <code>int a[][4]</code>، عشان الـ compiler يعرف طول الصف.')}</${Box}>`, t('From the lecture notes book', 'من مذكرة المادة')),

        page(html`
          <${Bullets} items=${A ? ['الـ <b>value</b> نسخة والأصل في أمان. الـ <b>reference</b> المتغير نفسه.', 'علامة الـ &amp; بعد الـ type في الـ header، مش في النداء.', 'لو نسيت الـ &amp; القيم مش بتتغير، ومن غير أي error.', 'أكتر من نتيجة؟ reference parameters، زي prevnext.', 'الـ defaults على <b>آخر</b> parameters، ولو بعتّ قيمة الـ default بيتلغي.', 'الـ overloading: نفس الاسم وعدد أو أنواع parameters مختلفة.', 'الـ compiler بيختار من <b>عدد وأنواع وترتيب</b> الـ arguments.', 'نوع الـ return لوحده مش كفاية: compilation error.', 'الـ template كود واحد لنوع عام T ‡.'] : ['<b>By value</b>: a copy, the original is safe. <b>By reference</b>: the variable itself.', '&amp; goes after the type in the header, not in the call.', 'duplicate with &amp; gives 2, 6, 14; without it 1, 3, 7 and no error message.', 'More than one result? Reference parameters, as in prevnext.', 'Defaults belong to the <b>last</b> parameters; a passed value wins.', 'Overloading: same name, different number or types of parameters.', 'The compiler looks at the <b>number, types and order</b> of the arguments.', 'A different return type alone is a compilation error.', 'A template is one body for a general type T ‡.']} />`, 0),

        page(html`
          <div className="hf-end">
            <${H1}>${t('Your functions can change things now', 'الـ functions بتاعتك بقت بتغيّر بجد')}</${H1}>
            <${P}>${t('Copy or original: from now on, you choose.', 'نسخة ولا أصل: من هنا ورايح إنت اللي بتختار.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [9], t: Date.now() } }}>${t('Take the Lecture 9 quiz', 'حل كويز المحاضرة 9')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 9, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 9, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`, 0)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
