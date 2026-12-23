// Head First chapter for Introduction to Computer Science Lecture 4 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Binary Arithmetic and Complements: the three habits, binary addition, subtraction by borrowing, the 1's and 2's complement, subtraction with both, multiplication, division,
// octal and hexadecimal arithmetic, and the final exams' written questions. The worked examples are read from the lecture's own notes, so book and notes can never differ.
(function () {
  const H = window.HF; H.chapters.ics = H.chapters.ics || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-ics4')) {
    const s = document.createElement('style'); s.id = 'hf-css-ics4';
    s.textContent = `
.hfb .hf-ics4-w{ display:grid; gap:3px; }
.hfb .hf-ics4-w .hf-code{ line-height:1.3; padding:5px 9px; } .hfb .hf-ics4-w .hf-code > div{ min-height:1.3em; }
.hfb .hf-ics4-div .hf-code{ line-height:1.12; } .hfb .hf-ics4-div .hf-code > div{ min-height:1.12em; }
.hfb .hf-ics4-e{ margin:0; display:flex; flex-wrap:wrap; justify-content:space-between; gap:2px 10px; align-items:baseline; direction:ltr; font:700 14px/1.3 var(--mono); color:var(--ink); }
.hfb .hf-ics4-e span{ font:600 13.5px/1.3 var(--body); color:var(--hf-k); }
.hfb .hf-ics4-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; direction:ltr; }
.hfb .hf-ics4-tb > span{ padding:4px 7px; font:600 14px/1.3 var(--mono); border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-ics4-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-ics4-tb > span.k{ background:var(--hf-grey); }
.hf-ar .hf-ics4-tb > span.a{ font-family:"IBM Plex Sans Arabic", var(--body); direction:rtl; text-align:right; }
.hfb .hf-ics4-tb > span.a, .hfb .hf-ics4-tb > span.b{ font-family:var(--body); font-size:13.5px; }
.hfb .hf-ics4-li{ display:grid; grid-template-columns:auto auto; justify-content:space-between; gap:3px 12px; direction:ltr; font:600 14px/1.35 var(--mono); color:var(--ink); }
.hfb .hf-ics4-li b{ color:var(--hf-k); } .hfb .hf-ics4-li span:nth-child(even){ font:500 13.5px/1.35 var(--body); color:var(--graphite); }
.hfb .hf-ics4-d{ display:grid; justify-content:center; gap:4px; direction:ltr; padding:8px; border:2px solid var(--hf-line); border-radius:8px; background:var(--paper); }
.hfb .hf-ics4-d > span{ font:700 18px/32px var(--mono); text-align:center; color:var(--ink); } .hfb .hf-ics4-d > span.l{ font:600 13.5px/32px var(--body); color:var(--graphite); text-align:right; padding-right:6px; }
.hfb .hf-ics4-d > i{ grid-column:1 / -1; border-top:2px solid var(--hf-line); }
.hfb .hf-ics4-d button{ font:700 18px/1 var(--mono); height:32px; padding:0; border-radius:6px; border:1.5px dashed var(--graphite); background:var(--hf-grey); color:var(--hf-hand); cursor:pointer; }
.hfb .hf-ics4-d button.c{ color:var(--hf-red); }
.hfb .hf-ics4-d button.ok{ border:1.5px solid var(--ok); } .hfb .hf-ics4-d button.no{ border:2px solid var(--hf-red); }
.hfb .hf-ics4-st{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:i4; }
.hfb .hf-ics4-st li{ position:relative; padding-left:27px; font-size:14px; line-height:1.34; color:var(--ink); counter-increment:i4; min-height:20px; }
.hfb .hf-ics4-st li::before{ content:counter(i4); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-ics4-st li{ padding-left:0; padding-right:27px; line-height:1.55; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-ics4-st li::before{ left:auto; right:0; top:2px; }
`;
    document.head.appendChild(s);
  }

  // Fill the working yourself: tap a cell to change its digit. top = the carry or borrow row, res = the result row
  function Drill({ id, n, lab, a, b, op, top, res, cyc }) {
    const ar = useAr(), [v, setV] = H.K.useSlot(id, {}), [chk, setChk] = H.K.useSlot(id + ':c', false);
    const pad = s => [...Array(n - s.length).fill(''), ...s], R = ['', '0', '1'], cell = (k, want, list, i) => { const key = k + i, x = v[key] || ''; return html`<button key=${key} className=${(k === 't' ? 'c' : '') + (chk ? (x === want ? ' ok' : ' no') : '')} aria-label=${(k === 't' ? lab : 'result') + ' digit ' + (i + 1) + ': ' + (x || 'empty')} onClick=${() => { setChk(false); setV(Object.assign({}, v, { [key]: list[(list.indexOf(x) + 1) % list.length] })); }}>${x}</button>`; };
    const all = [...top.map((w, i) => ['t' + i, w]), ...res.map((w, i) => ['r' + i, w])], miss = all.filter(([k, w]) => (v[k] || '') !== w).length;
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}><div className="hf-ics4-d" style=${{ gridTemplateColumns: `54px repeat(${n}, 32px)` }}>
        <span className="l">${lab}</span>${top.map((w, i) => cell('t', w, cyc, i))}
        <span></span>${pad(a).map((c, i) => html`<span key=${'a' + i}>${c}</span>`)}<span>${op}</span>${pad(b).map((c, i) => html`<span key=${'b' + i}>${c}</span>`)}<i></i>
        <span></span>${res.map((w, i) => cell('r', w, R, i))}</div>
      <div className="hf-row"><button className="hf-btn solid" onClick=${() => setChk(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { const o = {}; all.forEach(([k, w]) => { o[k] = w; }); setV(o); setChk(true); }}>${ar ? 'ورّيني الحل' : 'Show me'}</button>
        ${chk && html`<span className="hf-score">${miss ? (ar ? html`لسه <bdi>${miss}</bdi> غلط` : miss + ' to fix') : (ar ? 'كله صح!' : 'All right!')}</span>`}</div></div>`;
  }

  H.chapters.ics[4] = {
    title: 'Binary Arithmetic and Complements', kicker: 'Chapter 4', run: 'binary arithmetic',
    ar: { title: 'حساب الـ binary والـ complements', kicker: 'الفصل 4', run: 'حساب الـ binary' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Fig, Sort, Code, Reveal, MCQ, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 4), arQ = ((window.AR && window.AR.ics && window.AR.ics.lectures && window.AR.ics.lectures[4]) || {}).quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions, found by a piece of their text
      const mq = (id, re) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && x.src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${(arQ[i] || []).map(w => w.replace(/([12]'s)/g, '\u200e$1'))} />`; };
      const two = (id1, r1, id2, r2) => html`<${Box} kind="exam" title=${/^s1[6-9]/.test(id1) ? t('Lecture examples', 'من أمثلة المحاضرة') : t('From Sheet 2', 'من الشيت التاني')}>${mq(id1, r1)}<${Gap} h=${10} />${mq(id2, r2)}</${Box}>`;
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small hf-in">${X(en, ar)}</p>`;
      const Steps = ({ items }) => html`<ol className="hf-ics4-st hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
      // rows of cells; the first row is the head; words = the columns that hold words
      const TB = ({ cols, rows, words = [] }) => html`<div className="hf-ics4-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${(i === 0 ? 'h' : j === 0 ? 'k' : '') + (/[\u0600-\u06ff]/.test(c) ? ' a' : words.includes(j) ? ' b' : '')}>${T(c)}</span>`))}</div>`;
      // a worked example: the drawing comes from the notes (section, how its point starts); check = the decimal check
      const work = (head, check, lines) => html`<div className="hf-ics4-w hf-in"><p className="hf-ics4-e">${head}${check && html`<span>${check}</span>`}</p><${Code} lines=${lines} /></div>`;
      const Ex = (sec, head, check) => { const p = lec.notes[sec].pts.find(p => strip(p).startsWith(head) && /<pre>/.test(p)); return work(head, check, p.match(/<pre>([\s\S]*?)<\/pre>/)[1].split('\n')); };
      const List = rows => html`<div className="hf-ics4-li hf-in">${rows.map(([a, b], i) => html`<${React.Fragment} key=${i}><span>${T(a)}</span><span>${b}</span></${React.Fragment}>`)}</div>`;
      const fig = (name, en, ar) => html`<${Fig} name=${name} head=${t(en, ar)} />`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('In school you write 7 + 5 like this: put down 2, carry 1. Why is the carry <b>1</b>, when you moved <b>ten</b>?', 'في المدرسة كنت بتجمع 7 و 5 كده: اكتب 2 وشيل 1. ليه بنشيل <b>واحد</b>، مع إننا نقلنا <b>عشرة</b>؟')}</${Box}>
          ${S('Because one place to the left, a 1 <b>is</b> ten. In binary, one place to the left a 1 is <b>two</b>. That is the only thing that changes in this chapter.', 'عشان الـ 1 في الخانة اللي على الشمال <b>قيمته</b> عشرة. وفي الـ binary الـ 1 في الخانة اللي على الشمال قيمته <b>اتنين</b>. هو ده الفرق الوحيد في الفصل كله.')}
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Use paper.</b> Solve first, then look.', '<b>هات ورقة.</b> حل الأول، وبعدين بص.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('is not in the course files, or corrects them.', 'معناها إن الكلام مش في ملفات المادة، أو تصحيح ليها.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Every calculator in this book also takes your own numbers.', 'كل آلة حاسبة في الكتاب ده بتقبل أرقامك إنت كمان.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">4</span><span className="t">${A ? html`الفصل الرابع<br/>حساب الـ binary` : html`Chapter four<br/>Binary arithmetic`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Counting With Two Fingers', 'الحساب بصباعين بس')}</${H1}></div>
          <${Talk} who="cpu">${X('I add, subtract, multiply and divide all day. And I only know <b>0</b> and <b>1</b>.', 'أنا بجمع وبطرح وبضرب وبقسم طول اليوم. وكل اللي أعرفه <b>0</b> و <b>1</b>.')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${X('Then what do you do with 1 + 1?', 'طب بتعمل إيه لما تجمع 1 مع 1؟')}</${Talk}>
          <${P}>${X('In this chapter: <b>+ − × ÷</b> in binary (base 2), then <b>+</b> and <b>−</b> in octal (base 8) and hexadecimal (base 16), and a trick that turns every subtraction into an <b>addition</b>.', 'في الفصل ده: الجمع والطرح والضرب والقسمة في الـ <b>binary</b>، وبعدها الجمع والطرح في الـ <b>octal</b> والـ <b>hexadecimal</b>، وحيلة بتحوّل أي طرح <b>لجمع</b>.')}</${P}>
          <${Hand} arrow="down">${t('three habits first', 'الأول 3 عادات')}</${Hand}>`),

        page(html`
          <${H1}>${t('Three habits that save marks', '3 عادات بيحموا الدرجات')}</${H1}>
          <${Steps} items=${A ? [
            '<b>رص الأرقام صح.</b> من اليمين. ولو فيه كسر، <b>العلامة تحت العلامة</b>. الأماكن الفاضية املاها أصفار.',
            '<b>افتكر الأساس.</b> العمود اللي يوصل للأساس بيطلع carry بـ 1. والـ 1 اللي بتستلفه قيمته <b>أساس كامل</b>: 2 في الـ binary، و 8 في الـ octal، و 16 في الـ hexadecimal. مش 10.',
            '<b>اتأكد بالعشري.</b> حوّل الرقمين والناتج، واعمل نفس العملية.'] : [
            '<b>Line up</b> from the right. With a fraction, put <b>the point under the point</b>. Fill empty places with zeros.',
            '<b>Remember the base.</b> A column that reaches the base gives a carry of 1. A borrowed 1 is worth <b>one whole base</b>: 2 in binary, 8 in octal, 16 in hexadecimal. Not 10.',
            '<b>Check in decimal.</b> Convert both numbers and the result, and do the same operation.']} />
          <${Grow} />
          <${Box} kind="watch">${S('The final 2024/25 asks for habit 3 in words: "check your answer by converting it into a decimal". The check is part of the answer.', 'فاينال <bdi dir="ltr">2024/25</bdi> طلب العادة التالتة بالنص، يعني التأكد جزء من الإجابة:<span class="ltr">"check your answer by converting it into a decimal"</span>')}</${Box}>`, t('Three habits', '3 عادات')),

        page(html`
          <${H2}>${t('Two kinds of question', 'المسائل نوعين')}</${H2}>
          <${UL} items=${A ? ['الأرقام <b>binary جاهزة</b>: اشتغل على طول.', 'الأرقام في <b>نظام تاني</b>: حوّلها لـ binary الأول، وبعدين اجمع.'] : ['The numbers are <b>already binary</b>: work directly.', 'The numbers are in <b>another system</b>: convert them to binary first, then add.']} />
          ${S('The second kind: add 122 and 60 in binary.', 'مثال على النوع التاني: اجمع 122 و 60 بالـ binary.')}
          <${Code} lines=${['122 = 1111010', ' 60 =  111100']} />
          ${(() => { const p = lec.notes[0].pts.find(p => /<pre>/.test(p)); return work('1111010 + 111100 = 10110110', '122 + 60 = 182', p.match(/<pre>([\s\S]*?)<\/pre>/)[1].split('\n')); })()}
          ${S('10110110 is 128 + 32 + 16 + 4 + 2 = 182.', 'نتأكد:<span class="ltr">10110110 = 128 + 32 + 16 + 4 + 2 = 182</span>')}
          <${Grow} />
          <${Hand}>${t('The next pages show where those carries come from.', 'الصفحات الجاية هتوريك الـ carries دي جت منين.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Adding: the whole rulebook', 'الجمع: كل القواعد')}</${H1}>
          <${TB} cols="1.6fr .8fr .8fr .8fr" rows=${[['Column', 'Sum', 'Write', 'Carry'], ['0 + 0', '0', '0', '0'], ['0 + 1', '1', '1', '0'], ['1 + 0', '1', '1', '0'], ['1 + 1', '10', '0', '1'], ['1 + 1 + 1', '11', '1', '1'], ['1 + 1 + 1 + 1', '100', '0', '10']]} />
          ${S('Start from the <b>rightmost</b> column and move left. <b>Write</b> the right digit of the sum and <b>carry</b> the left digit to the next column.', 'ابدأ من العمود اللي <b>على أقصى اليمين</b> وامشي شمال. <b>اكتب</b> الرقم اليمين من المجموع، و <b>شيل</b> الرقم الشمال للعمود اللي بعده.')}
          ${S('The last row (four ones) appears only when you add <b>more than two rows</b>, as in multiplication.', 'آخر صف (أربع وحايد) بيظهر بس لما تجمع <b>أكتر من صفين</b>، زي في الضرب.')}
          <${Grow} />
          <${Box} kind="watch">${S('If the last column still gives a carry, <b>write it</b> as a new digit on the left. In plain addition you never throw it away.', 'لو آخر عمود طلع carry، <b>اكتبه</b> خانة جديدة على الشمال. في الجمع العادي عمرك ما ترميه.')}</${Box}>`, t('Binary addition', 'جمع الـ binary')),

        page(fig('ic-column', 'Two ones become one two', 'كل 1 مع 1 بيبقوا 2 واحدة')),

        page(html`
          <${H2}>${t('Slowly, one column at a time', 'براحة، عمود عمود')}</${H2}>
          ${Ex(2, '1011 + 111 = 10010', '11 + 7 = 18')}
          <${Steps} items=${A ? ['اتنين وحايد: المجموع <bdi dir="ltr">10</bdi>، نكتب 0 ونشيل 1.', 'تلات وحايد: المجموع <bdi dir="ltr">11</bdi>، نكتب 1 ونشيل 1.', 'صفر واتنين وحايد: المجموع <bdi dir="ltr">10</bdi>، نكتب 0 ونشيل 1.', 'اتنين وحايد: المجموع <bdi dir="ltr">10</bdi>، نكتب 0، والـ carry يبقى خانة جديدة.'] : ['1 + 1 = 10: write 0, carry 1.', '1 + 1 + 1 = 11: write 1, carry 1.', '0 + 1 + 1 = 10: write 0, carry 1.', '1 + 1 = 10: write 0, and the carry becomes the new digit.']} />
          <${Hand} red=${true} arrow="up">${t('the carry row: the 1 that ARRIVED in that column', 'صف الـ carry: الـ 1 اللي وصل للعمود ده')}</${Hand}>
          ${!A && Ex(2, '1010 + 1101 = 10111', '10 + 13 = 23')}
          ${A && List([['1010 + 1101 = <b>10111</b>', '10 + 13 = 23']])}
          <${Hand}>${t('only the leftmost column carries here', 'هنا آخر عمود بس هو اللي طلع carry')}</${Hand}>`),

        page(fig('ic-add', 'Type your own two numbers', 'اكتب رقمين من عندك')),

        page(html`
          <${H2}>${t('Now you: Sheet 2', 'دورك: من الشيت التاني')}</${H2}>
          ${S('1011 + 1110. Tap a cell to change it. Fill the <b>carry row</b> too (leave it empty where nothing arrives).', 'اضغط على الخانة عشان تغيّرها. واملا <b>صف الـ carry</b> كمان، وسيبه فاضي لو مفيش حاجة وصلت.<span class="ltr">1011 + 1110</span>')}
          <${Drill} id="d-add" n=${5} lab="carry" a="1011" b="1110" op="+" cyc=${['', '1']} top=${['1', '1', '1', '', '']} res=${['1', '1', '0', '0', '1']} />
          <${Grow} />
          <${Talk} who="lens">${X('I read the carry row first. It shows me <b>how</b> you got there.', 'أنا ببص على صف الـ carry الأول. هو اللي بيوريني وصلت <b>إزاي</b>.')}</${Talk}>
          ${S('Check: 11 + 14 = 25, and 11001 = 16 + 8 + 1 = 25.', 'نتأكد بالعشري:<span class="ltr">11 + 14 = 25</span><span class="ltr">11001 = 16 + 8 + 1 = 25</span>')}`),

        page(html`
          <${H2}>${t('Carries that travel', 'لما الـ carry يمشي مسافة')}</${H2}>
          ${Ex(2, '10101011 + 11001 = 11000100', '171 + 25 = 196')}
          ${Ex(2, '10101011 + 1101 = 10111000', '171 + 13 = 184')}
          <${Hand} arrow="up">${t('shorter number? empty places are 0', 'الرقم التاني أقصر؟ الفاضي يعني 0')}</${Hand}>
          ${Ex(2, '1011001 + 1100100 = 10111101', '89 + 100 = 189')}`),

        page(html`
          ${two('s0', /1010 \+ 1010/, 's1', /1011 \+ 1110/)}`),
        page(html`
          <${Box} kind="exam" title=${t('From Sheet 2', 'من الشيت التاني')}>${mq('s2', /11101 \+ 1010/)}</${Box}>
          <${H2}>${t('More, already checked', 'أمثلة كمان، ومتأكدين منها')}</${H2}>
          ${List([['10101 + 1000 = <b>11101</b>', '21 + 8 = 29'], ['1101 + 0111 = <b>10100</b>', '13 + 7 = 20'], ['1101 + 1111 = <b>11100</b>', '13 + 15 = 28'], ['11110000 + 1111 = <b>11111111</b>', '255']])}
          ${S('The first one is also from Sheet 2. The last one is 240 + 15, and it has no carry at all.', 'الأولى برضه من الشيت التاني. والأخيرة مفيهاش ولا carry.')}`),

        page(html`
          <${H1}>${t('The point is not a wall', 'العلامة مش حيطة')}</${H1}>
          ${S('Put the point under the point. The carry <b>crosses</b> it normally, from the first place after the point to the units. The point of the result stays in the same column.', 'حط العلامة تحت العلامة. الـ carry <b>بيعدّيها عادي</b>، من أول خانة بعد العلامة للآحاد. وعلامة الناتج بتفضل في نفس العمود.')}
          ${Ex(3, '1010.11 + 111.01 = 10010.00', '10.75 + 7.25 = 18')}
          ${Ex(3, '11011.111 + 1010.010 = 100110.001', '')}
          ${S('Check: 27.875 + 10.25 = 38.125.', 'نتأكد بالعشري:<span class="ltr">27.875 + 10.25 = 38.125</span>')}`, t('Fractions', 'الكسور')),
        page(html`
          ${Ex(3, '10101.110 + 11110.111 = 110100.101', '')}
          ${S('Check: 21.75 + 30.875 = 52.625. Both numbers have three places after the point, so they line up at once.', 'الرقمين عندهم 3 خانات بعد العلامة، فمترصين جاهزين. نتأكد:<span class="ltr">21.75 + 30.875 = 52.625</span>')}
          <${Box} kind="watch">${S('110.11 + 11.011: do <b>not</b> push both numbers to the right edge. Line up the points and fill with zeros: 110.110 + 011.011.', 'في المسألة دي <b>أوعى</b> ترص الرقمين على أقصى اليمين. رص العلامات واملا أصفار:<span class="ltr">110.11 + 11.011</span><span class="ltr">110.110 + 011.011</span>')}</${Box}>
          <${Box} kind="pencil">${S('Solve it on paper, then look.', 'حلها على ورقة، وبعدين بص.')}
            <${Reveal} id="r-frac">${List([['110.110 + 011.011 = <b>1010.001</b>', '6.75 + 3.375 = 10.125']])}</${Reveal}></${Box}>
          <${Grow} />
`),

        page(html`
          <${H1}>${t('Subtracting: lend me a one', 'الطرح: سلّفني واحد')}</${H1}>
          ${S('The course gives <b>three ways</b>: (1) borrowing, (2) the 1\'s complement, (3) the 2\'s complement. If the question names a method, <b>use that method</b>.', 'المادة فيها <b>3 طرق</b>: الاستلاف، والـ \u200e1\'s complement، والـ \u200e2\'s complement. لو السؤال حدد طريقة، <b>لازم تحل بيها</b>.')}
          <${TB} cols="1fr .8fr 1.9fr" words=${[2]} rows=${[['Column', 'Result', 'Borrow'], ['0 − 0', '0', t('no', 'لأ')], ['1 − 0', '1', t('no', 'لأ')], ['1 − 1', '0', t('no', 'لأ')], ['0 − 1', '1', t('borrow 1 from the next column', 'استلف 1 من العمود اللي بعده')]]} />
          <${UL} items=${A ? ['<b>صفر ناقص واحد:</b> استلف من الخانة اللي على الشمال. هي تبقى 0، وإنت تبقى <bdi dir="ltr">10</bdi> يعني 2. و 2 ناقص 1 يبقى 1.', '<b>الجار صفر كمان؟</b> كمل شمال لحد أول 1. الـ 1 ده يبقى 0، وكل صفر عديت عليه يبقى 1، وإنت تبقى 2.'] : ['<b>0 − 1:</b> borrow from the next column on the left. It becomes 0, and your 0 becomes 10, which is 2. Then 2 − 1 = 1.', '<b>The neighbour is 0 too?</b> Keep going left to the first 1. That 1 becomes 0, every 0 you passed becomes 1, and you become 2.']} />
          <${Grow} />
          <${Talk} who="dev">${X('My neighbour is broke, so he asks <b>his</b> neighbour.', 'جاري معهوش، فبيسأل <b>جاره</b>.')}</${Talk}>`, t('Subtraction by borrowing', 'الطرح بالاستلاف')),
        page(html`
          <${H2}>${t('How to read the borrow row', 'إزاي تقرا صف الـ borrow')}</${H2}>
          ${S('The top row shows the <b>new value</b> of every digit that changed. Subtract the bottom digit from that new value.', 'الصف اللي فوق بيوريك <b>القيمة الجديدة</b> لكل رقم اتغير. اطرح الرقم اللي تحت من القيمة الجديدة دي.')}
          ${Ex(4, '1101 − 100 = 1001', '13 − 4 = 9')}
          <${Hand}>${t('no borrowing needed', 'مش محتاجين نستلف')}</${Hand}>
          ${Ex(4, '10010110 − 101100 = 01101010', '150 − 44 = 106')}
          ${S('Column 4 takes from the 1 beside it. Column 6 is 0 − 1 too, but column 7 is 0, so the borrow comes from column <b>8</b>.', 'العمود الرابع خد من الـ 1 اللي جنبه. والسادس محتاج هو كمان، بس السابع صفر، فالاستلاف جه من <b>التامن</b>.')}`),
        page(fig('ic-borrow', 'Watch the borrow travel', 'تابع الاستلاف وهو ماشي')),
        page(html`
          <${H2}>${t('A lender can become a borrower', 'اللي سلّف ممكن يستلف')}</${H2}>
          ${Ex(4, '1010110 − 101010 = 0101100', '86 − 42 = 44')}
          ${Ex(5, '100010110 − 1111010 = 010011100', '278 − 122 = 156')}
          <${Hand} red=${true}>${t('over three zeros in a row!', 'عدّى على 3 أصفار ورا بعض!')}</${Hand}>
          ${Ex(5, '101101 − 100111 = 000110', '45 − 39 = 6')}
          <${Hand}>${t('column 3 lends to column 2, then borrows from column 4', 'العمود التالت سلّف التاني، وبعدين استلف من الرابع')}</${Hand}>`),
        page(html`
          <${H2}>${t('Now you: 1001 − 11', 'دورك: من الشيت التاني')}</${H2}>
          ${S('From Sheet 2. Fill the borrow row with the <b>new values</b> (empty = the digit did not change), then the result.', 'املا صف الـ borrow <b>بالقيم الجديدة</b> (فاضي يعني الرقم متغيرش)، وبعدين الناتج.<span class="ltr">1001 − 11</span>')}
          <${Drill} id="d-sub" n=${4} lab="borrow" a="1001" b="0011" op="−" cyc=${['', '0', '1', '2']} top=${['0', '1', '2', '']} res=${['0', '1', '1', '0']} />
          <${Grow} />
          <${Box} kind="brain">${S('Add up the borrow row: 0×8 + 1×4 + 2×2 + 1×1. What do you get? Why must it be the top number?', 'احسب قيمة الصف اللي فوق بعد الاستلاف. طلع كام؟ وليه لازم يساوي الرقم الأول؟<span class="ltr">0×8 + 1×4 + 2×2 + 1×1</span>')}
            <${Reveal} id="r-same">${S('9. Borrowing only changes the coins, never the amount.', 'طلع 9. الاستلاف بيفك الفلوس بس، والمبلغ زي ما هو.')}</${Reveal}></${Box}>`),
        page(html`
          <${H2}>${t('Borrowing across the point', 'الاستلاف بيعدّي العلامة')}</${H2}>
          ${Ex(5, '1111011.11 − 1010101.10 = 0100110.01', '')}
          ${S('Check: 123.75 − 85.5 = 38.25.', 'نتأكد بالعشري:<span class="ltr">123.75 − 85.5 = 38.25</span>')}
          ${Ex(5, '101100.011 − 11010.101 = 010001.110', '')}
          ${S('The first fraction place borrows from the <b>other side of the point</b>. Check: 44.375 − 26.625 = 17.75.', 'أول خانة بعد العلامة استلفت من <b>الناحية التانية</b> من العلامة. نتأكد:<span class="ltr">44.375 − 26.625 = 17.75</span>')}
          <${Grow} />
          ${S('Without any borrow:', 'ومن غير استلاف خالص:')}
          ${List([['1011011 − 10010 = <b>1001001</b>', '91 − 18 = 73'], ['1100 − 1000 = <b>0100</b>', '12 − 8 = 4']])}`),
        page(two('s3', /1011 - 11/, 's4', /1001 - 11/)),
        page(two('s5', /1101 - 111/, 's6', /1101 - 11 /)),
        page(html`
          <${H1}>${t('8 − 12: nobody left to ask', 'لو الأول أصغر من التاني')}</${H1}>
          ${S('1000 − 1100. The borrowing method gets <b>stuck</b>: there is no 1 left to borrow from.', 'في المسألة دي الاستلاف <b>بيقف</b>، لأن مفيش 1 نستلف منه:<span class="ltr">1000 − 1100</span>')}
          <${Steps} items=${A ? ['اطرح <b>بالعكس</b>:<span class="ltr">1100 − 1000 = 0100</span>', 'حط <b>سالب</b>:<span class="ltr">1000 − 1100 = <b>−0100</b></span><span class="ltr">8 − 12 = −4</span>'] : ['Subtract the <b>other way round</b>: 1100 − 1000 = 0100.', 'Put a <b>minus</b>: 1000 − 1100 = <b>−0100</b>. Check: 8 − 12 = −4.']} />
          <${Grow} />
          <${Talk} who="cpu">${X('Borrowing? Swapping? Too many rules. I turn every subtraction into an <b>addition</b>.', 'استلاف؟ وأقلب الأرقام؟ قواعد كتير. أنا بحوّل أي طرح <b>لجمع</b>.')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${X('How?', 'إزاي؟')}</${Talk}>
          <${Hand} arrow="right" big=${true}>${t('with a complement', 'بالـ complement')}</${Hand}>`),

        page(html`
          <${H1}>${t('Two mirrors for a number', 'مرايتين لكل رقم')}</${H1}>
          <${Def}>${X('<b>1\'s complement:</b> invert every bit. 0 becomes 1, and 1 becomes 0.', 'الـ <b>\u200e1\'s complement</b>: اعكس كل bit. الـ 0 يبقى 1، والـ 1 يبقى 0.')}</${Def}>
          ${List([['1001101 → <b>0110010</b>', ''], ['00110001 → <b>11001110</b>', '']])}
          <${Def}>${X('<b>2\'s complement, way 1:</b> find the 1\'s complement, then <b>add 1</b> to it.', 'الـ <b>\u200e2\'s complement، الطريقة الأولى</b>: هات الـ \u200e1\'s complement، وبعدين <b>اجمع عليه 1</b>.')}</${Def}>
          ${List([['01011010 → 10100101 + 1 = <b>10100110</b>', ''], ['110110 → 001001 + 1 = <b>001010</b>', '']])}
          <${Def}>${X('<b>Way 2, by eye:</b> from the right, copy the digits <b>up to and including the first 1</b>, then invert everything to its left.', 'بالنظر <b>(الطريقة التانية)</b>: من اليمين، نزّل الأرقام زي ما هي <b>لحد أول 1 وهو معاهم</b>، وبعدين اعكس كل اللي على الشمال.')}</${Def}>
          ${List([['010110|10 → <b>101001|10</b>', '']])}
          <${Grow} />
          <${Hand}>${t('both ways always give the same answer', 'الطريقتين دايمًا نفس الناتج')}</${Hand}>`, t('Complements', 'الـ complements')),
        page(fig('ic-complement', 'Both complements of any number', 'الـ complement لأي رقم')),
        page(html`
          <${H2}>${t('Two traps in one step', 'فخين في خطوة واحدة')}</${H2}>
          <${Box} kind="watch" title=${t('Watch it! The fraction', 'خلّي بالك من الكسر')}>${S('"Add 1" means add it to the <b>last place on the right</b>, not to the units. 11011.10 → 00100.01, then + 0.01 = <b>00100.10</b>.', 'لما نقول اجمع 1، يبقى على <b>آخر خانة على اليمين</b>، مش على الآحاد:<span class="ltr">11011.10 → 00100.01</span><span class="ltr">00100.01 + 0.01 = <b>00100.10</b></span>')}</${Box}>
          <${Box} kind="watch" title=${t('Watch it! The length', 'خلّي بالك من الطول')}>${S('A complement depends on the <b>number of bits</b>. Write the zeros on the left <b>before</b> you invert. As 4 bits: 0101 → 1010. As 6 bits: 000101 → 111010.', 'الـ complement بيعتمد على <b>عدد الـ bits</b>. اكتب الأصفار اللي على الشمال <b>قبل</b> ما تعكس. نفس الرقم مرة 4 خانات ومرة 6:<span class="ltr">0101 → 1010</span><span class="ltr">000101 → 111010</span>')}</${Box}>
          <${Grow} />
          <${Box} kind="pencil">${S('Find the 2\'s complement of 0110.10.', 'هات الـ \u200e2\'s complement للرقم <bdi dir="ltr">0110.10</bdi>')}
            <${Reveal} id="r-c1">${List([['0110.10 → 1001.01', t('invert', 'اعكس')], ['1001.01 + 0.01 = <b>1001.10</b>', t('last place', 'آخر خانة')]])}</${Reveal}></${Box}>`),
        page(two('s16', /1001101/, 's17', /110110/)),

        page(html`
          <${H1}>${t('Subtract with the 1\'s complement', 'الطرح بالـ \u200e1\'s complement')}</${H1}>
          <${Steps} items=${A ? ['خلي الرقمين <b>نفس الطول</b>، بأصفار على الشمال (وعلى يمين الكسر).', 'هات الـ \u200e1\'s complement للرقم <b>التاني بس</b>. الأول زي ما هو.', 'حوّل الطرح <b>لجمع</b> واجمع.', 'بص على الـ <b>final carry</b>. لو <b>1</b>: الناتج <b>موجب</b>، واجمع الـ 1 على الناتج (اسمه end-around carry ‡). لو <b>0</b>: الناتج <b>سالب</b>، وهات الـ \u200e1\'s complement للناتج وحط سالب.'] : ['Make the two numbers the <b>same length</b>: zeros on the left (and on the right of a fraction).', 'Find the 1\'s complement of the <b>second number only</b>. The first stays as it is.', 'Change the subtraction to an <b>addition</b> and add.', 'Look at the <b>final carry</b>. <b>1</b>: the result is <b>positive</b>; add that 1 to it (the end-around carry ‡). <b>0</b>: the result is <b>negative</b>; take its 1\'s complement and put a minus.']} />
          ${Ex(7, '1100 − 0101 = 0111', '12 − 5 = 7')}
          <${Hand}>${t('0101 inverted is 1010', 'عكس 0101 هو 1010')}</${Hand}>`, t("Subtraction with the 1's", 'الطرح بالـ \u200e1\'s complement')),
        page(fig('ic-ones', "The 1's method, step by step", 'طريقة الـ \u200e1\'s خطوة خطوة')),
        page(html`
          <${H2}>${t('Final carry 0: a negative answer', 'الـ final carry بـ 0: الناتج سالب')}</${H2}>
          ${Ex(7, '0101 − 1100 = −0111', '5 − 12 = −7')}
          <${Box} kind="watch">${S('The scanned pages print this result as 0111, <b>without the minus</b>. The right answer is −0111 ‡. No final carry means negative.', 'الورق المصور كاتب الناتج 0111 <b>من غير السالب</b>. والصح إنه سالب ‡. مفيش final carry يعني سالب.')}</${Box}>
          ${Ex(7, '101011 − 111001 = −001110', '43 − 57 = −14')}
          ${S('The 1\'s complement of 111001 is 000110.', 'الـ \u200e1\'s complement للرقم 111001 هو 000110.')}`),
        page(html`
          <${H2}>${t('Final carry 1: add it back', 'الـ final carry بـ 1: اجمعه')}</${H2}>
          ${Ex(7, '110101 − 100101 = 010000', '53 − 37 = 16')}
          ${Ex(7, '11001 − 1111 = 01010', '25 − 15 = 10')}
          <${Hand} red=${true}>${t('different lengths: 01111 first, then invert', 'الطول مختلف: اكتب 01111 الأول وبعدين اعكس')}</${Hand}>
          ${List([['1011 − 0100 = <b>0111</b>', '11 − 4 = 7'], ['100001 − 11101 = <b>000100</b>', '33 − 29 = 4'], ['0110 − 1011 = <b>−0101</b>', '6 − 11 = −5']])}`),

        page(html`
          <${H1}>${t('Subtract with the 2\'s complement', 'الطرح بالـ \u200e2\'s complement')}</${H1}>
          <${Steps} items=${A ? ['خلي الرقمين <b>نفس الطول</b>.', 'هات الـ \u200e2\'s complement للرقم <b>التاني بس</b>.', 'حوّل الطرح <b>لجمع</b> واجمع.', 'بص على الـ <b>final carry</b>. لو <b>1</b>: الناتج <b>موجب</b>، و <b>احذف الـ carry</b>. لو <b>0</b>: الناتج <b>سالب</b>، وهات الـ \u200e2\'s complement للناتج وحط سالب.'] : ['Make the two numbers the <b>same length</b>.', 'Find the 2\'s complement of the <b>second number only</b>.', 'Change the subtraction to an <b>addition</b> and add.', 'Look at the <b>final carry</b>. <b>1</b>: the result is <b>positive</b>; <b>drop the carry</b>. <b>0</b>: the result is <b>negative</b>; take its 2\'s complement and put a minus.']} />
          ${Ex(8, '110110 − 010110 = 100000', '54 − 22 = 32')}
          <${Hand}>${t('the 2\'s complement of 010110 is 101010', 'الـ \u200e2\'s complement للرقم 010110 هو 101010')}</${Hand}>
          <${Grow} />
          <${Talk} who="cpu">${X('Positive? I just <b>drop</b> the carry. Done.', 'موجب؟ <b>بحذف</b> الـ carry وخلاص.')}</${Talk}>`, t("Subtraction with the 2's", 'الطرح بالـ \u200e2\'s complement')),
        page(fig('ic-twos', "The 2's method, step by step", 'طريقة الـ \u200e2\'s خطوة خطوة')),
        page(html`
          <${H2}>${t('The minus that got lost', 'السالب اللي ضاع')}</${H2}>
          ${Ex(8, '10110 − 11010 = −00100', '22 − 26 = −4')}
          ${S('11010 → <b>00110</b>. Final carry 0, so take the 2\'s complement of 11100: 00011 + 1 = 00100. The scanned pages leave the <b>minus</b> out; the right answer is −00100 ‡.', 'الـ \u200e2\'s complement للرقم 11010 هو <b>00110</b>. الـ final carry بـ 0، فنجيب الـ \u200e2\'s complement للناتج 11100. الورق المصور ناسي <b>السالب</b>، والصح إنه موجود ‡.')}
          ${Ex(8, '1101001 − 10110 = 1010011', '105 − 22 = 83')}
          ${S('Different lengths (our example): 10110 becomes 0010110, and then 1101010.', 'مثال من عندنا والطول مختلف: الرقم 10110 يبقى 0010110، وبعدها 1101010.')}`),
        page(html`
          <${H2}>${t('The same, with a point', 'نفس الكلام، ومعاه علامة')}</${H2}>
          ${Ex(8, '1010.11 − 1001.01 = 0001.10', '10.75 − 9.25 = 1.5')}
          ${S('1001.01 → 0110.10, + 0.01 = <b>0110.11</b>. (One student summary writes 0110.10 here. That is only the 1\'s complement ‡.)', 'الـ \u200e2\'s complement للرقم التاني هو <bdi dir="ltr"><b>0110.11</b></bdi>. فيه ملخص كاتبه <bdi dir="ltr">0110.10</bdi>، وده الـ \u200e1\'s complement بس ‡.')}
          ${Ex(8, '10100.01 − 11011.10 = −00111.01', '')}
          ${S('11011.10 → 00100.10. Final carry 0: 11000.11 → 00111.00 + 0.01 = 00111.01, with a minus. Check: 20.25 − 27.5 = −7.25.', 'الـ final carry بـ 0، فنجيب الـ \u200e2\'s complement للناتج ونحط سالب. نتأكد:<span class="ltr">20.25 − 27.5 = −7.25</span>')}`),
        page(two('s18', /0101 - 1100/, 's19', /10110 - 11010/)),

        page(html`
          <${Fireside} sub=${t("Tonight: 1's complement and 2's complement", 'الليلة: الـ \u200e1\'s والـ \u200e2\'s وجهًا لوجه')} />
          <${Chat} names=${A ? ['\u200e1\'s', '\u200e2\'s'] : ["1's", "2's"]} lines=${A ? [
            [0, 'أنا الأسهل: اعكس وخلاص.'], [1, 'وأنا بعكس وبجمع 1. خطوة واحدة زيادة.'],
            [0, 'بس لما الـ final carry يبقى 1، أنا <b>بجمعه</b> على الناتج.'], [1, 'عشان إنت لسه ما جمعتش الـ 1. أنا جمعته من الأول، <b>فبحذف</b> الـ carry.'],
            [0, 'ولو الـ carry بـ 0؟'], [1, 'زيك بالظبط: الناتج سالب. وكل واحد بيستخدم <b>نفس</b> الـ complement بتاعه على الناتج.'],
            [0, 'يعني اختبار الإشارة واحد عندنا.'], [1, 'أيوه: 1 موجب، و 0 سالب. الفرق في آخر خطوة بس.']
          ] : [
            [0, 'I am the easy one: just invert.'], [1, 'I invert and add 1. One step more.'],
            [0, 'When the final carry is 1, I <b>add</b> it to the result.'], [1, 'Because you never added the 1. I did it at the start, so I <b>drop</b> the carry.'],
            [0, 'And when the carry is 0?'], [1, 'Same as you: negative. Each of us uses <b>the same complement he started with</b> on the result.'],
            [0, 'So our sign test is the same.'], [1, 'Yes: 1 is positive, 0 is negative. Only the last step differs.']
          ]} />
          <${Grow} />
          <${Hand}>${t("1's: add the 1. 2's: drop the 1.", 'الـ \u200e1\'s يجمع، والـ \u200e2\'s يحذف')}</${Hand}>`, t("1's or 2's?", 'الـ \u200e1\'s ولا الـ \u200e2\'s؟')),
        page(fig('ic-final-carry', 'Four endings, one question', 'أربع نهايات وسؤال واحد')),
        page(html`
          <${Box} kind="pencil" title=${t('What is the last step?', 'إيه آخر خطوة؟')}>
          ${S('<b>A</b> add the 1. <b>D</b> drop the 1. <b>N</b> complement the result and put a minus.', 'الحرف <b>A</b>: اجمع الـ 1. والحرف <b>D</b>: احذف الـ 1. والحرف <b>N</b>: هات الـ complement للناتج وحط سالب.')}
          <${Sort} id="so-end" bins=${[['A', t('add the 1', 'اجمع الـ 1')], ['D', t('drop the 1', 'احذف الـ 1')], ['N', t('complement and minus', 'complement وسالب')]]} items=${[
            ["<bdi dir=\"ltr\">1's: 1100 + 1010 = 10110</bdi>", 0], ["<bdi dir=\"ltr\">2's: 110110 + 101010 = 1100000</bdi>", 1], ["<bdi dir=\"ltr\">1's: 0101 + 0011 = 1000</bdi>", 2], ["<bdi dir=\"ltr\">2's: 10110 + 00110 = 11100</bdi>", 2], ["<bdi dir=\"ltr\">2's: 1010.11 + 0110.11 = 10001.10</bdi>", 1], ["<bdi dir=\"ltr\">1's: 101011 + 000110 = 110001</bdi>", 2]]} /></${Box}>
          <${Grow} />
          <${Hand} arrow="up">${t('count the digits: one digit MORE than the two numbers = final carry 1', 'عد الخانات: لو زادت خانة عن الرقمين يبقى الـ carry بـ 1')}</${Hand}>`),
        page(html`<${Dumb} qa=${A ? [
          ['إزاي أعرف الـ final carry بسرعة؟', 'عد خانات الناتج بعد الجمع. لو <b>زادت خانة</b> يبقى 1، ولو <b>نفس العدد</b> يبقى 0:<span class="ltr">1100 + 1010 = 10110</span><span class="ltr">0101 + 0011 = 1000</span>'],
          ['لو الناتج سالب، ينفع أبدأ بالـ \u200e1\'s وأصلّح بالـ \u200e2\'s؟', 'لأ. استخدم <b>نفس</b> النوع اللي بدأت بيه.'],
          ['ولو الرقمين متساويين؟ ‡', 'الناتج صفر في الطريقتين، والصفر مالوش إشارة. بالـ \u200e2\'s:<span class="ltr">0110 + 1010 = (1) 0000</span>وبالـ \u200e1\'s:<span class="ltr">0110 + 1001 = (0) 1111 → 0000</span>'],
          ['إزاي أتأكد من الـ \u200e2\'s complement؟ ‡', 'اجمعه على الرقم نفسه. لازم يطلع 1 وبعده أصفار:<span class="ltr">01011010 + 10100110 = 100000000</span>']
        ] : [
          ['How do I see the final carry quickly?', 'Count the digits after adding. <b>One digit more</b> than the two numbers: the final carry is 1 (1100 + 1010 = 10110). The <b>same</b> number of digits: it is 0 (0101 + 0011 = 1000).'],
          ["If the result is negative, may I start with the 1's and finish with the 2's?", 'No. Use the <b>same</b> complement you started with.'],
          ['What if the two numbers are equal? ‡', "The answer is 0 in both methods, and zero has no sign. 2's: 0110 + 1010 = (1) 0000. 1's: 0110 + 1001 = (0) 1111, and its 1's complement is 0000."],
          ["How do I check a 2's complement? ‡", 'Add it to the number itself. You must get 1 followed by zeros: 01011010 + 10100110 = 100000000.']
        ]} />`),

        page(html`
          <${H2}>${t('Multiplying: copy or zero', 'الضرب: يا تنسخ يا أصفار')}</${H2}>
          <${TB} cols="1fr 1fr 1fr 1fr" rows=${[['0 × 0', '1 × 0', '0 × 1', '1 × 1'], ['0', '0', '0', '1']]} />
          ${S('There is <b>no carry while multiplying</b>. Carries appear only when you add the rows. Two stages, as in decimal: 123 × 456 = 738 + 6150 + 49200 = 56088.', 'مفيش <b>carry وإنت بتضرب</b>، بيظهر بس وإنت بتجمع. زي العشري:<span class="ltr">738 + 6150 + 49200 = 123 × 456 = 56088</span>')}
          <${Steps} items=${A ? ['<b>اضرب:</b> صف لكل رقم في العدد التاني، وكل صف متزحلق خانة شمال. الرقم 1 بينسخ العدد الأول، والـ 0 بيدي صف أصفار.', '<b>اجمع</b> الصفوف.'] : ['<b>Multiply:</b> one row for each digit of the second number, each shifted one place to the left. A 1 copies the first number; a 0 gives zeros.', '<b>Add</b> the rows.']} />
          ${Ex(10, '1011 × 101 = 110111', '11 × 5 = 55')}
          <${Grow} />
          <${Hand} red=${true}>${t('you may skip the zero row, but never its shift', 'ممكن تسيب صف الأصفار، بس أوعى تنسى زحلقته')}</${Hand}>`, t('Binary multiplication', 'ضرب الـ binary')),
        page(fig('ic-multiply', 'Row by row, then column by column', 'صف صف، وبعدين عمود عمود')),
        page(html`
          ${Ex(10, '1011 × 111 = 1001101', '11 × 7 = 77')}
          <${Hand}>${t('three equal rows, shifted 0, 1 and 2 places', 'تلات صفوف زي بعض، متزحلقين 0 و 1 و 2')}</${Hand}>
          ${Ex(10, '10101 × 1101 = 100010001', '21 × 13 = 273')}
          <${Hand}>${t('the second row is all zeros', 'الصف التاني كله أصفار')}</${Hand}>`),
        page(html`
          <${H2}>${t('Where does the point go?', 'العلامة تتحط فين؟')}</${H2}>
          ${S('Ignore the points and multiply. Then count the digits after the point in <b>both</b> numbers. In decimal: 387 × 53 = 20511, so 3.87 × 5.3 = 20.511 (2 + 1 = 3 places).', 'انسى العلامة واضرب. وبعدين عد الخانات اللي بعد العلامة في <b>الرقمين</b>. مثال بالعشري فيه 3 خانات:<span class="ltr">387 × 53 = 20511</span><span class="ltr">3.87 × 5.3 = 20.511</span>')}
          ${Ex(10, '1011.01 × 110.1 = 1001001.001', '')}
          ${S('The first row under the line is the carries. One column adds to 1 + 1 + 1 + 1 = 100: write 0, carry <b>10</b>. Places: 2 + 1 = 3. Check: 11.25 × 6.5 = 73.125.', 'أول صف تحت الخط هو الـ carries. فيه عمود مجموعه <bdi dir="ltr">100</bdi>، فنكتب 0 ونشيل <bdi dir="ltr"><b>10</b></bdi>. والعلامة بعد 3 خانات. نتأكد:<span class="ltr">11.25 × 6.5 = 73.125</span>')}
          <${Grow} />
          ${S('Also: 10.1 × 1.1 = 11.11, because 101 × 11 = 1111 with 2 places (2.5 × 1.5 = 3.75).', 'مثال كمان فيه خانتين:<span class="ltr">10.1 × 1.1 = 11.11</span><span class="ltr">2.5 × 1.5 = 3.75</span>')}`),
        page(two('s7', /100 × 111/, 's8', /101 × 101/)),
        page(html`
          <${Box} kind="exam" title=${t('From Sheet 2', 'من الشيت التاني')}>${mq('s9', /101 × 110/)}</${Box}>
          <${H2}>${t('More, already checked', 'أمثلة كمان، ومتأكدين منها')}</${H2}>
          ${List([['100 × 11 = <b>1100</b>', '4 × 3 = 12'], ['100 × 011 = <b>1100</b>', '4 × 3 = 12'], ['0011 × 0101 = <b>0001111</b>', '3 × 5 = 15'], ['111 × 11 = <b>10101</b>', '7 × 3 = 21']])}
          ${S('The first one is also from Sheet 2.', 'الأولى برضه من الشيت التاني.')}`),

        page(html`
          <${H1}>${t('Dividing: does it fit? ‡', 'القسمة: يدخل ولا لأ؟ ‡')}</${H1}>
          ${S('Division is asked in the final 2024/25, but it is not worked in the course files we have. This is the standard long division ‡.', 'القسمة جت في فاينال <bdi dir="ltr">2024/25</bdi>، بس مش مشروحة في ملفات المادة اللي عندنا. دي القسمة المطولة العادية ‡.')}
          <${Steps} items=${A ? ['خد أرقام من شمال المقسوم.', 'المقسوم عليه <b>يدخل</b>؟ اكتب 1 فوق واطرحه. <b>ما يدخلش</b>؟ اكتب 0.', 'نزّل الرقم اللي بعده وكرر.'] : ['Take digits of the dividend from the left.', 'The divisor <b>fits</b>? Write 1 above and subtract it. It does <b>not fit</b>? Write 0.', 'Bring down the next digit and repeat.']} />
          ${Ex(11, '11011 ÷ 11', '27 ÷ 3 = 9')}
          ${S('Quotient <b>1001</b>. Two zeros in a row: 11 does not fit in 0, and it does not fit in 1.', 'خارج القسمة <b>1001</b>. فيه صفرين ورا بعض: الـ 11 ما يدخلش في 0، ولا في 1.')}
          <${Grow} />
          <${Hand}>${t('only 0 or 1: nothing to guess!', 'يا 0 يا 1: مفيش تخمين!')}</${Hand}>`, t('Binary division ‡', 'قسمة الـ binary ‡')),
        page(fig('ic-divide', 'Long division, one digit at a time ‡', 'القسمة المطولة رقم رقم ‡')),
        page(html`
          <${H2}>${t('Something left? Two endings', 'فضل باقي؟ عندك نهايتين')}</${H2}>
          <div className="hf-ics4-div">${Ex(11, '1110 ÷ 100', '14 ÷ 4 = 3.5')}</div>
          ${S('<b>Go on after the point:</b> bring down a zero. Quotient <b>11.1</b>.', '<b>كمل بعد العلامة:</b> نزّل صفر. الناتج <bdi dir="ltr"><b>11.1</b></bdi>')}
          <div className="hf-ics4-div">${Ex(11, '11010 ÷ 101', '5 × 5 + 1 = 26')}</div>
          ${S('<b>Or stop at the units:</b> quotient <b>101</b>, remainder <b>1</b>.', '<b>أو قف عند الآحاد:</b> خارج القسمة <b>101</b> والباقي <b>1</b>.')}`),
        page(html`
          <${H2}>${t('The shortcut ‡', 'الطريقة السريعة ‡')}</${H2}>
          ${S('Dividing by 10, 100, 1000 in binary (2, 4, 8) moves the point 1, 2, 3 places to the <b>left</b>.', 'القسمة على 2 أو 4 أو 8 بتحرك العلامة خانة أو خانتين أو 3 <b>شمال</b>.')}
          ${List([['1110 ÷ 100 = <b>11.10</b>', '14 ÷ 4 = 3.5']])}
          <${Box} kind="pencil">${S('Solve 100101 ÷ 110. Give the quotient and the remainder ‡.', 'حل المسألة دي، وهات خارج القسمة والباقي ‡:<span class="ltr">100101 ÷ 110</span>')}
            <${Reveal} id="r-div">${html`<${Steps} items=${A ? ['الـ 110 ما يدخلش في 100، فناخد 1001:<span class="ltr">1001 − 110 = 11</span>نكتب 1.', 'ننزل 0:<span class="ltr">110 − 110 = 0</span>نكتب 1.', 'ننزل 1: ما يدخلش، نكتب 0.', 'خارج القسمة <b>110</b> والباقي <b>1</b>:<span class="ltr">6 × 6 + 1 = 37</span>'] : ['110 does not fit in 100, so take 1001: 1001 − 110 = 11, write 1.', 'Bring down 0: 110 − 110 = 0, write 1.', 'Bring down 1: it does not fit, write 0.', 'Quotient <b>110</b>, remainder <b>1</b>. Check: 6 × 6 + 1 = 37.']} />`}</${Reveal}></${Box}>
          <${Grow} />
          <${Talk} who="dev">${X('In decimal, dividing by 100 moves the point too.', 'زي القسمة على 100 في العشري!')}</${Talk}>`),

        page(html`
          <${H1}>${t('Same game, more fingers', 'نفس اللعبة، بصوابع أكتر')}</${H1}>
          ${S('Octal and hexadecimal addition: add the column <b>in decimal</b>.', 'جمع الـ octal والـ hexadecimal: اجمع العمود <b>بالعشري</b>.')}
          <${UL} items=${A ? ['أقل من الأساس؟ <b>اكتبه</b>.', 'وصل للأساس؟ <b>اطرح الأساس</b>، واكتب الباقي، وشيل 1.'] : ['Less than the base? <b>Write it</b>.', 'It reaches the base? <b>Subtract the base</b>, write what is left, carry 1.']} />
          <${TB} cols="1fr 1fr 1fr 1fr 1fr 1fr" rows=${[['A', 'B', 'C', 'D', 'E', 'F'], ['10', '11', '12', '13', '14', '15']]} />
          <${Box} kind="watch">${S('<b>Octal:</b> digits 0 to 7. If you ever write an 8 or a 9, there is a mistake.', 'الـ <b>octal</b> أرقامه من 0 لـ 7. لو كتبت 8 أو 9 يبقى فيه غلطة.')}${S('<b>Hexadecimal:</b> a sum from 10 to 15 is a <b>letter with no carry</b>.', 'الـ <b>hexadecimal</b>: المجموع من 10 لـ 15 بيتكتب <b>حرف من غير carry</b>.')}</${Box}>
          ${Ex(12, '2103 + 1162 = 3265', '1091 + 626 = 1717')}
          <${Hand}>${t('octal, and no column reaches 8', 'ده octal، ومفيش عمود وصل 8')}</${Hand}>`, t('Octal and hexadecimal +', 'جمع الـ octal والـ hexadecimal')),
        page(html`
          ${Ex(12, '5471 + 3754 = 11445', '2873 + 2028 = 4901')}
          ${A ? S('', 'ده octal، من اليمين:<span class="ltr">1 + 4 = 5</span><span class="ltr">7 + 5 = 12, 12 − 8 = 4, carry 1</span><span class="ltr">4 + 7 + 1 = 12, 12 − 8 = 4, carry 1</span><span class="ltr">5 + 3 + 1 = 9, 9 − 8 = 1, carry 1</span>') : html`<${UL} items=${['Octal. 1 + 4 = 5.', '7 + 5 = 12, 12 − 8 = 4, carry 1.', '4 + 7 + 1 = 12: write 4, carry 1.', '5 + 3 + 1 = 9, 9 − 8 = 1, carry 1.']} />`}
          ${Ex(12, '5BA9 + D058 = 12C01', '')}
          ${A ? S('', 'ده hexadecimal، من اليمين:<span class="ltr">9 + 8 = 17, 17 − 16 = 1, carry 1</span><span class="ltr">10 + 5 + 1 = 16, write 0, carry 1</span><span class="ltr">11 + 0 + 1 = 12 = C</span><span class="ltr">5 + 13 = 18, 18 − 16 = 2, carry 1</span><span class="ltr">23465 + 53336 = 76801</span>') : html`<${UL} items=${['Hexadecimal. 9 + 8 = 17, 17 − 16 = 1, carry 1.', 'A + 5 + 1 = 16: write 0, carry 1.', 'B + 0 + 1 = 12 = C. 5 + D = 18, 18 − 16 = 2, carry 1.', 'Check: 23465 + 53336 = 76801.']} />`}`),
        page(fig('ic-base-add', 'Octal and hexadecimal, your numbers', 'جمع بالـ octal والـ hexadecimal')),
        page(html`
          ${Ex(12, 'A10C + 8162 = 1226E', '')}
          ${S('C + 2 = 14 = E. 0 + 6 = 6. 1 + 1 = 2. A + 8 = 18: write 2, carry 1. Check: 41228 + 33122 = 74350.', 'العمود الأول 14 وهي الحرف E. والأخير 18، نكتب 2 ونشيل 1. نتأكد:<span class="ltr">41228 + 33122 = 74350</span>')}
          <${Box} kind="exam" title=${t('From Sheet 2', 'من الشيت التاني')}>${mq('s10', /2103/)}</${Box}>`),

        page(html`
          <${H1}>${t('Borrow a whole base', 'استلف أساس كامل')}</${H1}>
          ${S('If the top digit is smaller, borrow 1 from the next column. It is worth <b>8 in octal</b> and <b>16 in hexadecimal</b>, and the column you borrowed from goes <b>down by 1</b>.', 'لو الرقم اللي فوق أصغر، استلف 1 من الخانة اللي جنبه. قيمته <b>8 في الـ octal</b> و <b>16 في الـ hexadecimal</b>، والخانة اللي سلفتك <b>بتنقص 1</b>.')}
          ${Ex(13, '7403 − 1162 = 6221', '3843 − 626 = 3217')}
          ${S('3 − 2 = 1. Then 0 + 8 = 8, 8 − 6 = 2. The 4 is now 3: 3 − 1 = 2. 7 − 1 = 6.', 'العمود التاني 8 ناقص 6 يبقى 2، والـ 4 بقت 3.')}
          ${Ex(13, '6225 − 3276 = 2727', '3221 − 1726 = 1495')}
          ${S('5 + 8 = 13, 13 − 6 = 7. The 2 is now 1: 1 + 8 = 9, 9 − 7 = 2. Next 2 the same: 9 − 2 = 7. The 6 is now 5: 5 − 3 = 2.', 'كل 2 سلّفت فبقت 1، وبعدين استلفت:<span class="ltr">13 − 6 = 7, 9 − 7 = 2</span><span class="ltr">9 − 2 = 7, 5 − 3 = 2</span>')}`, t('Octal and hexadecimal −', 'طرح الـ octal والـ hexadecimal')),
        page(html`
          <${H2}>${t('Hexadecimal: 25 is a value, not a digit', 'الـ 25 دي قيمة مش رقم')}</${H2}>
          ${S('The borrow row is written in <b>decimal</b>, so 25 means 9 + 16.', 'صف الـ borrow <b>بالعشري</b>: 25 يعني 9 ومعاها 16.')}
          ${Ex(13, 'A5B9 − 580D = 4DAC', '')}
          ${S('25 − 13 = 12 = C. B is now 10: 10 − 0 = A. 5 + 16 = 21, 21 − 8 = 13 = D. A is now 9: 9 − 5 = 4. Check: 42425 − 22541 = 19884.', 'الـ B بقت 10، والـ A بقت 9:<span class="ltr">25 − 13 = 12 = C, 10 − 0 = A</span><span class="ltr">21 − 8 = 13 = D, 9 − 5 = 4</span><span class="ltr">42425 − 22541 = 19884</span>')}
          ${Ex(13, 'DF21 − 70E6 = 6E3B', '')}
          ${S('17 − 6 = 11 = B. 17 − 14 = 3. F is now 14: 14 − 0 = E. 13 − 7 = 6. Check: 57121 − 28902 = 28219.', 'الـ F بقت 14:<span class="ltr">17 − 6 = 11 = B, 17 − 14 = 3</span><span class="ltr">14 − 0 = E, 13 − 7 = 6</span><span class="ltr">57121 − 28902 = 28219</span>')}`),
        page(fig('ic-base-sub', 'Borrow 8, borrow 16', 'استلف 8 أو استلف 16')),
        page(html`
          <${Box} kind="relax">${S('Check without decimal: <b>result + second number = first number</b>. 4DAC + 580D = A5B9 in hexadecimal.', 'اتأكد من غير تحويل: <b>الناتج مع الرقم التاني لازم يرجعوا الرقم الأول</b>:<span class="ltr">4DAC + 580D = A5B9</span>')}</${Box}>
          <${Box} kind="exam" title=${t('From Sheet 2', 'من الشيت التاني')}>${mq('s11', /7403/)}</${Box}>`),
        page(two('s12', /6225/, 's13', /A10C/)),
        page(two('s14', /A5B9/, 's15', /DF21/)),

        page(html`
          <${H1}>${t('Exam corner', 'ركن الامتحان')}</${H1}>
          ${S('Written questions from the finals. Solve on paper, write the check, then open the answer.', 'أسئلة مقالية من الفاينال. حل على ورقة، واكتب التأكد، وبعدين افتح الإجابة.')}
          <${Box} kind="exam" title=${t('Final 2025/26', 'فاينال 2025/26')}>
            <p className="hf-ics4-e">(10101)₂ + (10001)₂ = ( ? )₂</p>
            <${Reveal} id="x1">${work('= 100110', '21 + 17 = 38', ['carry 1       1', '        1 0 1 0 1', '    +   1 0 0 0 1', '     ------------', '      1 0 0 1 1 0'])}</${Reveal}></${Box}>
          <${Box} kind="exam" title=${t('Final 2025/26', 'فاينال 2025/26')}>
            <p className="hf-ics4-e">(110011)₂ − (10110)₂ = ( ? )₂</p>
            <${Reveal} id="x2">${work('= 11101', '51 − 22 = 29', ['borrow 0 2 1 2', '       1 1 0 0 1 1', '     - 0 1 0 1 1 0', '      ------------', '       0 1 1 1 0 1'])}</${Reveal}></${Box}>`, t('Exam corner', 'ركن الامتحان')),
        page(html`
          <${Box} kind="exam" title=${t('Final 2024/25: use the 2\'s complement', 'فاينال 2024/25: بالـ \u200e2\'s complement')}>
            <p className="hf-ics4-e">(101101011)₂ − (11010101)₂</p>
            <${Reveal} id="x3">${S('Same length: 011010101 → 100101010 + 1 = <b>100101011</b>.', 'نفس الطول الأول، وبعدين الـ \u200e2\'s complement:<span class="ltr">011010101 → <b>100101011</b></span>')}
              ${work('= 10010110', '363 − 213 = 150', ['carry    1 1   1   1 1', '       1 0 1 1 0 1 0 1 1', '     + 1 0 0 1 0 1 0 1 1', '      ------------------', '  (1)  0 1 0 0 1 0 1 1 0'])}</${Reveal}></${Box}>
          <${Box} kind="exam" title=${t('Final 2024/25: use the 2\'s complement', 'فاينال 2024/25: بالـ \u200e2\'s complement')}>
            <p className="hf-ics4-e">(11010111)₂ − (101101011)₂</p>
            <${Reveal} id="x4">${S('Second number: 101101011 → 010010100 + 1 = <b>010010101</b>.', 'الـ \u200e2\'s complement للرقم التاني:<span class="ltr">101101011 → <b>010010101</b></span>')}
              ${work('= −10010100', '215 − 363 = −148', ['carry  1     1   1 1 1', '       0 1 1 0 1 0 1 1 1', '     + 0 1 0 0 1 0 1 0 1', '      ------------------', '  (0)  1 0 1 1 0 1 1 0 0', "2's    0 1 0 0 1 0 1 0 0"])}</${Reveal}></${Box}>`),
        page(html`
          <${Box} kind="exam" title=${t('Final 2024/25', 'فاينال 2024/25')}>
            <p className="hf-ics4-e">1101.01 × 101.1</p>
            <${Reveal} id="x5">${work('= 1001000.111', '13.25 × 5.5 = 72.875', ['                1  1  0  1  0  1', 'x                     1  0  1  1', ' -------------------------------', '    1  1  1 10  1  1', '                1  1  0  1  0  1', '             1  1  0  1  0  1  0', '          0  0  0  0  0  0  0  0', '       1  1  0  1  0  1  0  0  0', ' -------------------------------', '    1  0  0  1  0  0  0  1  1  1'])}</${Reveal}></${Box}>`),
        page(html`
          <${Box} kind="exam" title=${t('Final 2022/23', 'فاينال 2022/23')}>
            <p className="hf-ics4-e">1001 × 1101</p>
            <${Reveal} id="x7">${work('= 1110101', '9 × 13 = 117', ['            1 0 0 1', '    x       1 1 0 1', '     --------------', 'carry     1', '            1 0 0 1', '          0 0 0 0 0', '        1 0 0 1 0 0', '      1 0 0 1 0 0 0', '     --------------', '      1 1 1 0 1 0 1'])}</${Reveal}></${Box}>
          <${Box} kind="exam" title=${t('Final 2022/23 (also in Sheet 2)', 'فاينال 2022/23 (وفي الشيت التاني)')}>
            ${List([['(5471)₈ + (3754)₈', ''], ['5BA9 + D058', '']])}
            <${Reveal} id="x8">${List([['<b>(11445)₈</b>', '2873 + 2028 = 4901'], ['<b>(12C01)₁₆</b>', '23465 + 53336 = 76801']])}</${Reveal}></${Box}>`),
        page(html`
          <${Box} kind="exam" title=${t('Final 2024/25 ‡', 'فاينال 2024/25 ‡')}>
            <p className="hf-ics4-e">(1101)₂ / (100)₂</p>
            <${Reveal} id="x6"><div className="hf-ics4-div">${work('= 11.01', '13 / 4 = 3.25', ['           1 1 . 0 1', '      --------------', '100 )  1 1 0 1 . 0 0', '       1 0 0', '         1 0 1', '         1 0 0', '             1   0 0', '             1   0 0', '                   0'])}</div></${Reveal}></${Box}>
          <${Grow} />
          <${Talk} who="lens">${X('Same exercises, year after year. Show the <b>rows</b>, and show the <b>check</b>.', 'نفس المسائل بتتكرر. اكتب <b>الصفوف</b>، واكتب <b>التأكد</b>.')}</${Talk}>`),

        page(html`
          <${Bullets} items=${A ? [
            'رص العلامة تحت العلامة، واملا أصفار، واتأكد بالعشري.', 'الجمع: مجموع 2 نكتب 0 ونشيل 1، ومجموع 3 نكتب 1 ونشيل 1. وآخر carry بيتكتب.', 'الطرح: الـ 1 المستلف قيمته أساس كامل. والأصفار اللي في السكة تبقى 1 في الـ binary.', 'الـ \u200e1\'s نعكس. والـ \u200e2\'s نعكس ونجمع 1 على آخر خانة.', 'الـ complement للرقم <b>التاني بس</b>، وبعد توحيد الطول.', 'الـ final carry بـ 1 يعني موجب: الـ \u200e1\'s يجمعه، والـ \u200e2\'s يحذفه.', 'الـ final carry بـ 0 يعني سالب: نفس نوع الـ complement للناتج، ومعاه <b>سالب</b>.', 'الضرب: صفوف متزحلقة وبعدين جمع. والعلامة بعد مجموع خانات الكسر في الرقمين.', 'القسمة ‡: يدخل نكتب 1 ونطرح، ما يدخلش نكتب 0.', 'الـ octal نطرح 8، والـ hexadecimal نطرح 16، والمجموع من 10 لـ 15 حرف.'
          ] : [
            'Point under point, fill with zeros, check in decimal.', 'Add: 1 + 1 = 10 (write 0, carry 1); 1 + 1 + 1 = 11 (write 1, carry 1). The last carry is written.', 'Subtract: a borrowed 1 is worth one whole base. In binary the zeros on the way become 1.', "1's complement: invert. 2's: invert, then add 1 at the last place.", 'Complement the <b>second number only</b>, after making the lengths equal.', "Final carry 1 = positive: the 1's method adds it, the 2's method drops it.", 'Final carry 0 = negative: the same complement of the result, with a <b>minus</b>.', 'Multiply: shifted rows, then add. The point: count the places of both numbers.', 'Divide ‡: fits, write 1 and subtract; does not fit, write 0.', 'Octal: subtract 8. Hexadecimal: subtract 16; a sum of 10 to 15 is a letter.'
          ]} />`, t('Bullet points', 'الخلاصة')),
        page(html`
          <div className="hf-end">
            <${H1}>${t('Two fingers are enough', 'صباعين كفاية')}</${H1}>
            <${P}>${t('Nothing left to carry. Go and check yourself.', 'مفيش حاجة تتشال تاني. روح اختبر نفسك.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [4], t: Date.now() } }}>${t('Take the Lecture 4 quiz', 'حل كويز المحاضرة 4')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 4, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 4, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
