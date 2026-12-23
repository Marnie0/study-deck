// Head First chapter for Introduction to Computer Science Lecture 3 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Number Systems and Conversions: base and digits, counting, place value, the map of methods, the calculators, groups of bits, n bits, Sheet 2 and the final exams' conversions.
// The worked examples are read from the lecture's own notes, so book and notes can never differ.
(function () {
  const H = window.HF; H.chapters.ics = H.chapters.ics || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-ics3')) {
    const s = document.createElement('style'); s.id = 'hf-css-ics3';
    s.textContent = `
.hfb .hf-ics3-w{ display:grid; gap:3px; }
.hfb .hf-ics3-w .hf-code{ line-height:1.3; padding:5px 9px; } .hfb .hf-ics3-w .hf-code > div{ min-height:1.3em; }
.hfb .hf-ics3-e{ margin:0; display:flex; flex-wrap:wrap; justify-content:space-between; gap:2px 10px; align-items:baseline; direction:ltr; font:700 14.5px/1.35 var(--mono); color:var(--ink); }
.hfb .hf-ics3-e sub{ font-size:11.5px; line-height:0; } .hfb .hf-ics3-e span.c{ font:600 13.5px/1.3 var(--body); color:var(--hf-k); }
.hfb .hf-ics3-m{ margin:0; padding:5px 9px; direction:ltr; text-align:left; font:600 13.5px/1.38 var(--mono); color:var(--ink); background:var(--hf-grey); border-radius:6px; }
.hfb .hf-ics3-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; direction:ltr; }
.hfb .hf-ics3-tb > span{ padding:3px 7px; font:600 14px/1.3 var(--mono); border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-ics3-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-ics3-tb > span.k{ background:var(--hf-grey); } .hfb .hf-ics3-tb > span.m{ background:color-mix(in srgb, var(--hf-k) 14%, var(--paper)); }
.hfb .hf-ics3-tb > span.a, .hfb .hf-ics3-tb > span.b{ font-family:var(--body); font-size:13.5px; }
.hf-ar .hf-ics3-tb > span.a{ font-family:"IBM Plex Sans Arabic", var(--body); direction:rtl; text-align:right; }
.hfb .hf-ics3-tb.t > span{ padding:0 4px; line-height:19.5px; font-size:13.5px; } .hfb .hf-ics3-tb.t > span.h{ font-size:13px; line-height:20px; }
.hfb .hf-ics3-li{ display:grid; grid-template-columns:auto auto; justify-content:space-between; gap:3px 10px; direction:ltr; font:600 13.5px/1.4 var(--mono); color:var(--ink); } .hfb .hf-ics3-li b{ color:var(--hf-k); } .hfb .hf-ics3-li sub{ font-size:11.5px; line-height:0; }
.hfb .hf-ics3-st{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:i3; }
.hfb .hf-ics3-st li{ position:relative; padding-left:27px; font-size:14px; line-height:1.34; color:var(--ink); counter-increment:i3; min-height:20px; }
.hfb .hf-ics3-st li::before{ content:counter(i3); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-ics3-st li{ padding-left:0; padding-right:27px; line-height:1.55; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-ics3-st li::before{ left:auto; right:0; top:2px; }
.hfb .hf-ics3-d{ display:grid; justify-content:center; gap:4px 8px; direction:ltr; padding:8px; border:2px solid var(--hf-line); border-radius:8px; background:var(--paper); }
.hfb .hf-ics3-d > span{ font:700 16px/31px var(--mono); color:var(--ink); white-space:pre; text-align:right; }
.hfb .hf-ics3-d button{ font:700 17px/1 var(--mono); min-width:40px; height:31px; padding:0; border-radius:6px; border:1.5px dashed var(--graphite); background:var(--hf-grey); color:var(--hf-hand); cursor:pointer; }
.hfb .hf-ics3-d button.ok{ border:1.5px solid var(--ok); } .hfb .hf-ics3-d button.no{ border:2px solid var(--hf-red); }
.hfb .hf-ics3-lad{ display:grid; grid-template-columns:repeat(8, minmax(0,1fr)); gap:3px; direction:ltr; } .hfb .hf-ics3-lad span{ text-align:center; font:700 17px/1.3 var(--mono); border:1.5px solid var(--hf-line); border-radius:6px; padding:3px 0; background:var(--paper); color:var(--ink); } .hfb .hf-ics3-lad span i{ display:block; font:600 12.5px/1.2 var(--body); color:var(--graphite); font-style:normal; } .hfb .hf-ics3-lad span.on{ background:color-mix(in srgb, var(--hf-k) 20%, var(--paper)); }
`;
    document.head.appendChild(s);
  }

  // Fill the empty cells yourself: tap a cell to change its digit. rows = [text, wanted digit]; cyc = the digits a cell can show
  function Fill({ id, rows, cyc }) {
    const ar = useAr(), [v, setV] = H.K.useSlot(id, {}), [chk, setChk] = H.K.useSlot(id + ':c', false), miss = rows.filter((r, i) => (v[i] || '') !== r[1]).length, R = [''].concat(cyc);
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}><div className="hf-ics3-d" style=${{ gridTemplateColumns: 'auto auto' }}>${rows.map(([a, w], i) => { const x = v[i] || ''; return html`<${React.Fragment} key=${i}><span>${a}</span><button className=${chk ? (x === w ? 'ok' : 'no') : ''} aria-label=${a + ' ' + (x || 'empty')} onClick=${() => { setChk(false); setV(Object.assign({}, v, { [i]: R[(R.indexOf(x) + 1) % R.length] })); }}>${x}</button></${React.Fragment}>`; })}</div>
      <div className="hf-row"><button className="hf-btn solid" onClick=${() => setChk(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { const o = {}; rows.forEach((r, i) => { o[i] = r[1]; }); setV(o); setChk(true); }}>${ar ? 'ورّيني الحل' : 'Show me'}</button>
        ${chk && html`<span className="hf-score">${miss ? (ar ? html`لسه <bdi>${miss}</bdi> غلط` : miss + ' to fix') : (ar ? 'كله صح!' : 'All right!')}</span>`}</div></div>`;
  }

  H.chapters.ics[3] = {
    title: 'Number Systems and Conversions', kicker: 'Chapter 3', run: 'number systems',
    ar: { title: 'أنظمة الأعداد والتحويل بينها', kicker: 'الفصل 3', run: 'أنظمة الأعداد' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, Code, Reveal, MCQ, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 3), arQ = ((window.AR && window.AR.ics && window.AR.ics.lectures && window.AR.ics.lectures[3]) || {}).quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, ''), un = s => s.replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/&amp;/g, '&');
      // questions found by a piece of their text: mq = the doctors' (with a source), pq = ours
      const q0 = (id, re, own) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !x.src === !!own); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => q0(id, re), pq = (id, re) => q0(id, re, true), SHEET = t('From Sheet 2', 'من الشيت التاني'), PRAC = t('Practice questions', 'أسئلة تدريب');
      const two = (id1, r1, id2, r2, ti) => html`<${Box} kind="exam" title=${ti || SHEET}>${(ti === PRAC ? pq : mq)(id1, r1)}<${Gap} h=${10} />${(ti === PRAC ? pq : mq)(id2, r2)}</${Box}>`;
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small hf-in">${X(en, ar)}</p>`;
      const Steps = ({ items }) => html`<ol className="hf-ics3-st hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows, words = [], tight, mark }) => html`<div className=${'hf-ics3-tb hf-in' + (tight ? ' t' : '')} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${(i === 0 ? 'h' : j === 0 ? 'k' : mark && mark(i, j) ? 'm' : '') + (/[\u0600-\u06ff]/.test(c) ? ' a' : words.includes(j) ? ' b' : '')}>${T(c)}</span>`))}</div>`;
      const E = (head, check) => html`<p className="hf-ics3-e"><span>${T(head)}</span>${check && html`<span className="c">${check}</span>`}</p>`;
      const M = (...l) => html`<p className="hf-ics3-m hf-in">${l.map((x, i) => html`<span key=${i} style=${{ display: 'block' }}>${T(x)}</span>`)}</p>`;
      const W = (head, check, lines) => html`<div className="hf-ics3-w hf-in">${E(head, check)}<${Code} lines=${lines} /></div>`;
      // a worked example of the notes: section and how the numbers of the point start; drawings and sums come from the notes
      const Ex = (sec, start, check, all) => { const p = lec.notes[sec].pts.find(p => strip(p).replace(/^[^(]*\([^)]*\):|^[^:]*:/, '').trim().startsWith(start) || strip(p).includes(': ' + start)); const L = p.replace(/^<b>[^<]*<\/b>/, '').split('<br>'), pre = [...p.matchAll(/<pre>([\s\S]*?)<\/pre>/g)].map(m => un(m[1]).split('\n'));
        const h0 = p.split('<br>').map(x => x.replace(/<\/?b>/g, '')), head = ((h0.find(x => strip(x).includes(start) && x.includes(' = (')) || h0[0]).match(/\([0-9A-F.]+\)<sub>\d+<\/sub> = \([^)]*\)<sub>\d+<\/sub>/) || [''])[0], sums = L.slice(1).filter(x => /^[\d=]/.test(x.trim())); return pre.length ? html`<div className="hf-ics3-w hf-in">${E(head, check)}${pre.slice(0, all ? 9 : 1).map((l, i) => html`<${Code} key=${i} lines=${l} />`)}</div>` : html`<div className="hf-ics3-w hf-in">${E(head, check)}${sums.length ? M(...sums) : ''}</div>`; };
      const Li = rows => html`<div className="hf-ics3-li hf-in">${rows.map(([a, b], i) => html`<${React.Fragment} key=${i}><span>${T(a)}</span><span>${T(b)}</span></${React.Fragment}>`)}</div>`;
      const n_ = (s, b) => `(${s})<sub>${b}</sub>`, eq = (a, x, b, y) => [n_(a, x), '= <b>' + n_(b, y) + '</b>'], EQ = (...r) => Li(r.map(z => eq(...z)));
      const fig = (name, en, ar) => html`<${Fig} name=${name} head=${t(en, ar)} />`;
      // a written question of a paper: tap to see the working
      const Rv = (id, qn, el) => html`${E(qn)}<${Reveal} id=${id}><div className="hf-ics3-w">${el}</div></${Reveal}>`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You have ten fingers, so you count in tens. A wire has two states: on or off. How would <b>you</b> count to five with only on and off?', 'عندك عشر صوابع، فبتعد بالعشرات. السلك ليه حالتين بس: شغال أو مطفي. إزاي <b>إنت</b> تعد لحد خمسة بـ شغال ومطفي بس؟')}</${Box}>
          ${S('Our answer comes in a few pages. You will see that all number systems follow <b>one rule</b>. Only one number changes: the base.', 'الإجابة بعد كام صفحة. هتلاقي إن كل الأنظمة ماشية <b>بقاعدة واحدة</b>. اللي بيتغير رقم واحد بس: الـ base.')}
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Use paper.</b> Convert first, then look.', '<b>هات ورقة.</b> حوّل الأول، وبعدين بص.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('is not in the course files, or corrects them.', 'معناها إن الكلام مش في ملفات المادة، أو تصحيح ليها.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Every calculator in this book also takes your own numbers.', 'كل آلة حاسبة في الكتاب ده بتقبل أرقامك إنت كمان.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">3</span><span className="t">${A ? html`الفصل الثالث<br/>أنظمة الأعداد` : html`Chapter three<br/>Number systems`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('One Number, Four Costumes', 'رقم واحد بأربع لبس')}</${H1}></div>
          <${Talk} who="dev">${X('I am 87 years old!', 'أنا عندي 87 سنة!')}</${Talk}>
          <${Talk} who="cpu" flip=${true}>${X('You mean <b>1010111</b>.', 'قصدك <bdi dir="ltr"><b>1010111</b></bdi>.')}</${Talk}>
          <${Talk} who="mem">${X('Easier to read: <b>127</b> in octal, or <b>57</b> in hexadecimal.', 'الأسهل في القراية: <b>127</b> بالـ octal، أو <b>57</b> بالـ hexadecimal.')}</${Talk}>
          <${P}>${X('All of them are right. The <b>value</b> is the same; only the way of writing changes. In this chapter you move between the four systems in every direction.', 'كلهم صح. <b>القيمة</b> واحدة، وطريقة الكتابة هي اللي بتتغير. في الفصل ده هتحوّل بين الأنظمة الأربعة في كل الاتجاهات.')}</${P}>
          <${Hand} arrow="down">${t('first: what is a system?', 'الأول: يعني إيه نظام؟')}</${Hand}>`),

        page(html`
          <${H1}>${t('Digits and base', 'الأرقام والـ base')}</${H1}>
          <${Def}>${X('A <b>number system</b> represents values with a set of symbols called <b>digits</b>.', 'الـ <b>number system</b> طريقة نكتب بيها القيم بمجموعة رموز اسمها <b>digits</b>.')}</${Def}>
          <${Def}>${X('<b>Base (radix):</b> the number of digits allowed in the system.', 'الـ <b>base</b> أو الـ <b>radix</b>: عدد الأرقام المسموح بيها في النظام.')}</${Def}>
          <${TB} cols="1.35fr .6fr 1.25fr 1fr" words=${[0, 2, 3]} rows=${[['System', 'Base', 'Digits', 'Biggest'], ['Decimal', '10', '0 to 9', '9'], ['Binary', '2', '0, 1', '1'], ['Octal', '8', '0 to 7', '7'], ['Hexadecimal', '16', '0 to 9, A to F', 'F = 15']]} />
          ${S('The biggest single digit is always <b>base − 1</b>. The digit "8" does not exist in base 8.', 'أكبر رقم في خانة واحدة هو دايمًا <b>الـ base ناقص 1</b>. يعني رقم 8 مش موجود أصلًا في base 8.')}
          <${Grow} />
          <${Box} kind="watch">${S('An octal answer with an 8 or a 9 is wrong. A binary answer with a 2 is wrong. Look before you hand in the paper.', 'لو ناتج octal فيه 8 أو 9 يبقى غلط. ولو ناتج binary فيه 2 يبقى غلط. بص قبل ما تسلم الورقة.')}</${Box}>`, t('Number systems', 'أنظمة الأعداد')),

        page(html`
          <${H2}>${t('Decimal and binary', 'الـ decimal والـ binary')}</${H2}>
          <${UL} items=${A ? ['الـ <b>decimal</b>: أساسه 10، وده اللي بنستخدمه كل يوم. مثال <bdi dir="ltr">(536)<sub>10</sub></bdi>', 'الـ <b>binary</b>: أساسه 2، وفيه 0 و 1 بس. ده النظام الوحيد اللي الكمبيوتر نفسه بيستخدمه. مثال <bdi dir="ltr">(110100)<sub>2</sub></bdi>', 'الـ <b>machine language</b> مكتوبة بالـ binary بس.'] : ['<b>Decimal:</b> base 10, the system we use every day. Example (536)<sub>10</sub>.', '<b>Binary:</b> base 2, only 0 and 1. It is the only system the computer itself uses. Example (110100)<sub>2</sub>.', '<b>Machine language</b> is written in binary codes only.']} />
          <${Def}>${X('<b>Bit</b> = <b>b</b>inary dig<b>it</b>: one 0 or one 1. It is the <b>smallest unit of data</b>. 8 bits = 1 byte.', 'الـ <b>bit</b> اختصار binary digit: يعني 0 واحد أو 1 واحد. وهي <b>أصغر وحدة بيانات</b>. وكل 8 bits بيعملوا byte.')}</${Def}>
          <${Talk} who="cpu">${X('On is 1, off is 0. I never learned the rest.', 'شغال يعني 1، ومطفي يعني 0. الباقي ماتعلمتوش.')}</${Talk}>
          <${Grow} />
          <${Hand}>${t('one switch = one bit', 'مفتاح واحد يعني bit واحدة')}</${Hand}>`),

        page(html`
          <${H2}>${t('Octal and hexadecimal', 'الـ octal والـ hexadecimal')}</${H2}>
          <${UL} items=${A ? ['الـ <b>octal</b>: أساسه 8، من 0 لـ 7. مثال <bdi dir="ltr">(121)<sub>8</sub></bdi>', 'الـ <b>hexadecimal</b> أو الـ hexa: أساسه 16. خليط من <b>10 أرقام</b> عشرية من 0 لـ 9، و <b>6 حروف</b>. مثال <bdi dir="ltr">(D1CE)<sub>16</sub></bdi>'] : ['<b>Octal:</b> base 8, digits 0 to 7. Example (121)<sub>8</sub>.', '<b>Hexadecimal (hexa):</b> base 16. It mixes the <b>ten</b> decimal digits 0 to 9 with <b>six letters</b>. Example (D1CE)<sub>16</sub>.']} />
          <${TB} cols="repeat(6, 1fr)" rows=${[['A', 'B', 'C', 'D', 'E', 'F'], ['10', '11', '12', '13', '14', '15']]} />
          <${Hand}>${t('hexa = six (letters), decimal = ten (digits): 6 + 10 = 16', 'الـ hexa يعني ست حروف، والـ decimal عشر أرقام: المجموع 16')}</${Hand}>
          <${Box} kind="brain">${S('Why letters? Because 10 needs <b>one</b> symbol here. If you write "10", the reader sees two digits.', 'ليه حروف؟ عشان الـ 10 هنا محتاجة رمز <b>واحد</b>. لو كتبتها 10، اللي بيقرا هيشوفها رقمين.')}</${Box}>
          <${Grow} />
          <${Box} kind="watch">${S('Write the base after the bracket. (101)<sub>2</sub> is <b>five</b>; (101)<sub>10</sub> is <b>one hundred and one</b>.', 'اكتب الـ base بعد القوس. الرقم <bdi dir="ltr">(101)<sub>2</sub></bdi> قيمته <b>خمسة</b>، لكن <bdi dir="ltr">(101)<sub>10</sub></bdi> قيمته <b>مية وواحد</b>.')}</${Box}>`),
        page(two('s-small', /smallest unit of data/, 's-ml', /written in binary codes only/)),
        page(two('s-bits', /0’s and 1’s in binary/, 's-oct', /octal number system, the base is/)),
        page(two('s-hexd', /including 6 letters/, 's-mix', /are a mixture of/)),
        page(two('e-five', /five of which are/, 'e-two', /There are two digits/, t('Final 2021/22', 'فاينال 2021/22'))),
        page(two('e-base8', /value of base in an octal/, 'e-switch', /status of a switch/, t('From past exams', 'من الامتحانات اللي فاتت'))),

        page(html`
          <${H1}>${t('Counting: one rule for all', 'العد: قاعدة واحدة للكل')}</${H1}>
          <${Def}>${X('When a place reaches its <b>biggest digit</b>, it goes back to <b>0</b> and the next place on the <b>left</b> grows by 1.', 'لما الخانة توصل <b>لأكبر رقم</b> عندها بترجع <b>0</b>، والخانة اللي على <b>شمالها</b> بتزيد 1.')}</${Def}>
          ${Li([['decimal', '8, 9, <b>10</b>, 11'], ['octal', '6, 7, <b>10</b>, 11'], ['hexadecimal', 'E, F, <b>10</b>, 11'], ['binary', '0, 1, <b>10</b>, 11']])}
          ${S('So "10" always means <b>the base itself</b>:', 'يعني "10" في أي نظام معناها <b>الـ base نفسه</b>:')}
          ${EQ(['10', 2, '2', 10], ['10', 8, '8', 10], ['10', 16, '16', 10])}
          <${Grow} />
          <${Box} kind="brain">${S('Back to the first page: five with on and off is <b>101</b>. Count it: 1, 10, 11, 100, 101.', 'نرجع لسؤال أول صفحة: خمسة بـ شغال ومطفي هي <b>101</b>. عدها:<span class="ltr">1, 10, 11, 100, 101</span>')}</${Box}>`, t('Counting', 'العد')),
        page(fig('ic-count', 'Press +1 and watch who goes back to 0', 'اضغط ‎+1 وشوف مين اللي بيرجع 0')),
        page(html`
          <${H2}>${t('From 0 to 23 in the four systems', 'من 0 لـ 23 في الأنظمة الأربعة')}</${H2}>
          <${TB} tight=${true} cols=".8fr 1.35fr .8fr .8fr .8fr 1.35fr .8fr .8fr" rows=${[['Dec', 'Binary', 'Oct', 'Hex', 'Dec', 'Binary', 'Oct', 'Hex']].concat(lec.notes[1].table.slice(1, 13).map((r, i) => r.concat(lec.notes[1].table[i + 13].map((c, j) => j ? c : '<b>' + c + '</b>'))))} />
          <${Hand}>${t('learn rows 0 to 15 by heart: every quick conversion uses them', 'احفظ من 0 لـ 15: كل التحويلات السريعة بتستخدمهم')}</${Hand}>
          <${Grow} />
          <${Dumb} qa=${A ? [['ليه الناس بتستخدم octal و hexadecimal والكمبيوتر binary بس؟ ‡', 'عشان أقصر في الكتابة. الرقم 1010110110 بيبقى 2B6 بس.']] : [['Why use octal and hexadecimal if the computer uses only binary? ‡', 'They are shorter to write: 1010110110 is just 2B6.']]} />`),

        page(html`
          <${H1}>${t('The place makes the price', 'المكان هو اللي بيحدد القيمة')}</${H1}>
          ${S('In a <b>positional</b> system the value of a digit depends on its place:', 'في النظام الـ <b>positional</b> قيمة الرقم بتتحدد بمكانه:')}
          ${M('value = digit × base<sup>position</sup>')}
          ${S('Positions are counted from the point: 0, 1, 2 ... going <b>left</b>, and −1, −2 ... going <b>right</b>. The number is the <b>sum</b> of all the digit values.', 'بنعد الأماكن من عند العلامة: ناحية <b>الشمال</b> 0 و 1 و 2، وناحية <b>اليمين</b> سالب 1 وسالب 2. والرقم كله هو <b>مجموع</b> قيم أرقامه.')}
          <${TB} cols="1fr 1.6fr" rows=${[['The 2 in', 'is worth'], ['(1259)<sub>10</sub>', '2×10<sup>2</sup> = 200'], ['(1257)<sub>8</sub>', '2×8<sup>2</sup> = 128']]} />
          <${Hand}>${t('same place, other base, other value', 'نفس المكان، base تاني، قيمة تانية')}</${Hand}>
          <${Grow} />
          <${Talk} who="cust">${X('I am Roman. My <b>X</b> is ten wherever it stands!', 'أنا روماني. الـ <b>X</b> بتاعتي بعشرة في أي مكان!')}</${Talk}>
          ${S('Decimal, binary, octal and hexadecimal are all positional. <b>Roman numbers are not.</b>', 'الـ decimal والـ binary والـ octal والـ hexadecimal كلهم positional. <b>الـ Roman numbers لأ.</b>')}`, t('Place value', 'قيمة الخانة')),
        page(html`
          <${H2}>${t('Price list of the places', 'قايمة قيم الأماكن')}</${H2}>
          <${TB} cols=".8fr 1fr 1fr 1fr" rows=${[['Position', 'Binary', 'Octal', 'Hexa'], ['4', '16', '4096', '65536'], ['3', '8', '512', '4096'], ['2', '4', '64', '256'], ['1', '2', '8', '16'], ['0', '1', '1', '1']]} />
          <${Hand} red=${true}>${t('here is the point', 'هنا العلامة')}</${Hand}>
          <${TB} cols=".62fr .85fr 1.2fr 1.3fr" rows=${[[t('Place', 'المكان'), 'Binary', 'Octal', 'Hexa'], ['−1', '0.5', '0.125', '0.0625'], ['−2', '0.25', '0.015625', '0.00390625'], ['−3', '0.125', '0.001953125', '0.000244...']]} />
          ${M('16<sup>−3</sup> = 1/4096 = 0.000244140625')}
          ${S('Going left, multiply by the base. Going right, divide by the base. Position 0 is worth 1 in every system.', 'كل ما تمشي شمال اضرب في الـ base، وكل ما تمشي يمين اقسم عليه. والمكان رقم 0 قيمته 1 في كل الأنظمة.')}`),
        page(html`
          <${H2}>${t('The two ends of a binary number', 'طرفين الرقم الـ binary')}</${H2}>
          <div className="hf-ics3-lad hf-in" style=${{ gridTemplateColumns: 'repeat(5, minmax(0,1fr))' }}>${[['1', 16], ['0', 8], ['1', 4], ['0', 2], ['0', 1]].map(([b, w], i) => html`<span key=${i} className=${i === 0 || i === 4 ? 'on' : ''}>${b}<i>${w}</i>${i === 0 ? html`<i><b>MSB</b></i>` : i === 4 ? html`<i><b>LSB</b></i>` : html`<i> </i>`}</span>`)}</div>
          <${UL} items=${A ? ['الـ <b>MSB</b> (most significant bit): أول bit على <b>الشمال</b>، وليها أكبر قيمة.', 'الـ <b>LSB</b> (least significant bit): آخر bit على <b>اليمين</b>، وليها أصغر قيمة.', 'لو الـ LSB بـ <b>1</b> الرقم <b>فردي</b>، ولو <b>0</b> يبقى <b>زوجي</b>.'] : ['<b>MSB</b> = most significant bit: the <b>leftmost</b> bit, with the largest place value.', '<b>LSB</b> = least significant bit: the <b>rightmost</b> bit, with the smallest place value.', 'LSB = 1: the number is <b>odd</b>. LSB = 0: it is <b>even</b>.']} />
          <${Grow} />
          <${Box} kind="exam" title=${SHEET}>${mq('s-msb', /MSB bit of 10100/)}</${Box}>`),
        page(fig('ic-weights', 'Be the byte: tap the bits', 'خليك إنت الـ byte: اضغط على الـ bits')),
        page(two('s-lsb', /LSB bit in binary/, 's-pos', /not a positional/)),

        page(html`
          <${H1}>${t('12 roads, 4 methods', '12 طريق و 4 طرق حل')}</${H1}>
          ${S('Four systems give 12 possible conversions. Do not learn 12 things. Learn <b>four</b>, and choose first.', 'الأربع أنظمة بينهم 12 تحويل. متحفظش 12 حاجة. احفظ <b>أربعة</b>، واختار الطريقة الأول.')}
          <${TB} cols="1fr 1.35fr" words=${[0, 1]} rows=${A ? [['التحويل', 'الطريقة'], ['لـ <b>decimal</b>', 'اضرب كل رقم في قيمة مكانه واجمع'], ['من <b>decimal</b>', 'الصحيح: اقسم، والبواقي من تحت لفوق<br>الكسر: اضرب، والأرقام من فوق لتحت'], ['بين <b>binary</b> و octal أو hexa', 'مجموعات 3 bits أو 4 bits'], ['بين <b>octal</b> و hexa', 'عدّي على الـ binary']] : [['Road', 'Method'], ['<b>to</b> decimal', 'multiply each digit by its place value and add'], ['<b>from</b> decimal', 'whole part: divide, remainders bottom to top<br>fraction: multiply, digits top to bottom'], ['binary with octal or hexa', 'groups of 3 bits or 4 bits, from the point'], ['octal with hexa', 'go through binary']]} />
          <${Hand}>${t('to decimal: the base you come FROM. from decimal: the base you go TO.', 'رايح للـ decimal: اضرب في قوى اللي جاي منه. جاي من الـ decimal: اقسم على اللي رايح له.')}</${Hand}>
          <${Grow} />
          ${S('Why 3 and 4 bits? Because 2<sup>3</sup> = 8 and 2<sup>4</sup> = 16. No arithmetic is needed there.', 'ليه 3 و 4؟ عشان 2 أس 3 يساوي 8، و 2 أس 4 يساوي 16. فهناك مفيش حسابات.')}`, t('The map', 'الخريطة')),
        page(fig('ic-map', 'Choose a road: which method?', 'اختار الطريق: أنهي طريقة؟')),
        page(html`
          <${H2}>${t('Which method? Decide, do not calculate', 'أنهي طريقة؟ قرر بس، من غير حساب')}</${H2}>
          <${Sort} id="so-map" bins=${[['×', t('multiply by powers and add', 'اضرب في القوى واجمع')], ['÷', t('divide, read remainders', 'اقسم واقرا البواقي')], ['3|4', t('groups of bits', 'مجموعات bits')], ['bin', t('through binary', 'عن طريق الـ binary')]]} items=${[['(723)<sub>8</sub> → base 10', 0], ['(1000)<sub>10</sub> → base 16', 1], ['(375)<sub>8</sub> → base 2', 2], ['(56A)<sub>16</sub> → base 8', 3], ['(1010111)<sub>2</sub> → base 10', 0], ['(1101011)<sub>2</sub> → base 16', 2], ['(156)<sub>10</sub> → base 8', 1]].map(([a, b]) => ['<bdi dir="ltr">' + a + '</bdi>', b])} />`),

        page(html`
          <${H1}>${t('Method 1: to decimal', 'الطريقة الأولى: لـ decimal')}</${H1}>
          <${Steps} items=${A ? ['اكتب قيمة كل مكان فوق الـ bits، من عند العلامة للشمال: 1 و 2 و 4 و 8 و 16.', 'اجمع القيم اللي تحتها <b>1</b> بس.'] : ['Write the place values above the bits, from the point to the left: 1, 2, 4, 8, 16 ...', 'Add the values that have a <b>1</b> under them.']} />
          <div className="hf-ics3-lad hf-in" style=${{ gridTemplateColumns: 'repeat(7, minmax(0,1fr))' }}>${[...'1010111'].map((b, i) => html`<span key=${i} className=${b === '1' ? 'on' : ''}><i>${64 >> i}</i>${b}</span>`)}</div>
          ${Ex(4, '(1010111)')}
          <${Hand}>${t('the CPU was right: 87', 'الـ CPU كان عنده حق: 87')}</${Hand}>
          ${Ex(4, '(1011100)')}
          ${S('The last two bits are 0, but they still have places. Do not forget them when you count.', 'آخر خانتين أصفار، بس ليهم مكان. متنساهمش وإنت بتعد.')}`, t('Binary to decimal', 'من binary لـ decimal')),
        page(fig('ic-bin-dec', 'Any binary number to decimal', 'أي رقم binary لـ decimal')),
        page(html`
          <${H2}>${t('After the point: halves', 'بعد العلامة: أنصاص')}</${H2}>
          ${M('... 8 4 2 1 <b>.</b> 0.5 0.25 0.125 0.0625')}
          ${Ex(4, '(10100.101)')}
          ${Ex(4, '(10110100.11)')}
          ${M('128 + 32 + 16 + 4 = 180', '0.5 + 0.25 = 0.75')}
          <${Hand} red=${true}>${t('a student summary writes 181 first. 180.75 is right ‡', 'ملخص طلبة كاتب 181 الأول. الصح 180.75 ‡')}</${Hand}>
          <${Grow} />
          <${Box} kind="watch">${S('.101 is <b>not</b> "point one hundred and one". It is 0.5 + 0.125 = <b>0.625</b>.', 'الـ 101 اللي بعد العلامة <b>مش</b> مية وواحد. دي قيمتها:<span class="ltr">0.5 + 0.125 = 0.625</span>')}</${Box}>`),
        page(html`
          <${H2}>${t('Sheet 2 asks this one', 'سؤال من الشيت التاني')}</${H2}>
          ${Ex(4, '(101111.0111)')}
          ${M('32 + 8 + 4 + 2 + 1 = 47', '0.25 + 0.125 + 0.0625 = 0.4375')}
          <${Hand}>${t('the first place after the point is 0, so no 0.5', 'أول خانة بعد العلامة 0، فمفيش 0.5')}</${Hand}>
          <${Grow} />
          <${Box} kind="exam" title=${SHEET}>${mq('s-frac', /binary number 0.0111/)}</${Box}>`),
        page(html`
          <${Box} kind="pencil">${S('Solve these on paper, then look.', 'حل دول على ورقة، وبعدين بص.')}
            ${Li([['10101', '11101'], ['11011', '100110'], ['1110101', '10011100'], ['10001000', '11110000.101']])}
            <${Reveal} id="r-b2d">${Li([['<b>21</b>', '<b>29</b>'], ['<b>27</b>', '<b>38</b>'], ['<b>117</b>', '<b>156</b>'], ['<b>136</b>', '<b>240.625</b>']])}</${Reveal}></${Box}>
          <${Box} kind="exam" title=${PRAC}>${pq('p-1101', /1101.011/)}</${Box}>`),

        page(html`
          <${H1}>${t('Octal to decimal', 'من octal لـ decimal')}</${H1}>
          ${S('The same method. Only the powers change:', 'نفس الطريقة. القوى بس هي اللي بتتغير:')}
          ${M('... 512 64 8 1 <b>.</b> 0.125 0.015625')}
          ${Ex(5, '(723)')}
          ${Ex(5, '(675)', t('Sheet 2', 'الشيت التاني'))}
          ${Ex(5, '(24.5)')}
          <${Hand} red=${true}>${t('5 × 0.125 = 0.625, not 0.0625 as a summary writes ‡', 'الكسر 0.625، مش 0.0625 زي ما الملخص كاتب ‡')}</${Hand}>`, t('Octal and hexa to decimal', 'من octal و hexa لـ decimal')),
        page(html`
          <${H2}>${t('Hexadecimal to decimal', 'من hexadecimal لـ decimal')}</${H2}>
          ${S('Powers of 16. Change every letter to its number <b>first</b>.', 'قوى الـ 16. وحوّل كل حرف لرقمه <b>الأول</b>.')}
          ${M('... 4096 256 16 1 <b>.</b> 0.0625 0.00390625')}
          ${Ex(5, '(3A)')}
          ${Ex(5, '(1BD)')}
          ${Ex(5, '(15C)', t('Sheet 2', 'الشيت التاني'))}
          <${Grow} />
          <${Talk} who="dev">${X('(675)<sub>8</sub> and (1BD)<sub>16</sub> are both 445. Two costumes, one number!', 'الرقم <bdi dir="ltr">(675)<sub>8</sub></bdi> والرقم <bdi dir="ltr">(1BD)<sub>16</sub></bdi> الاتنين 445. رقم واحد بلبسين!')}</${Talk}>`),
        page(html`
          <${H2}>${t('A hexadecimal fraction', 'كسر hexadecimal')}</${H2}>
          ${Ex(5, '(D5.21)')}
          ${S('First place after the point: 1/16 = 0.0625. Second place: 1/256 = 0.00390625.', 'أول مكان بعد العلامة 1 على 16، والتاني 1 على 256:<span class="ltr">0.0625 , 0.00390625</span>')}
          <${Box} kind="watch">${S('A student summary writes 1.25391 for this fraction. Impossible: a fraction is always <b>less than 1</b> ‡.', 'فيه ملخص كاتب الكسر ده 1.25391. مستحيل: الكسر دايمًا <b>أقل من 1</b> ‡.')}</${Box}>
          <${Grow} />
          <${Box} kind="exam" title=${t('Final 2025/26', 'فاينال 2025/26')}>${Rv('x-4056', '(4056)<sub>8</sub> = ( ? )<sub>10</sub>', html`${M('4×512 + 0×64 + 5×8 + 6×1', '= 2048 + 0 + 40 + 6 = <b>2094</b>')}${S('A zero digit still keeps its place: start at 4×512, not 4×64.', 'الصفر ليه مكان برضه: ابدأ بـ 512 مش بـ 64.')}`)}</${Box}>`),
        page(fig('ic-base-dec', 'Any octal or hexadecimal number to decimal', 'أي رقم octal أو hexadecimal لـ decimal')),
        page(html`
          <${Box} kind="pencil">${S('Five octal numbers. Solve, then look.', 'خمس أرقام octal. حلهم، وبعدين بص.')}
            <${Reveal} id="r-o2d">${EQ(['127', 8, '87', 10], ['234', 8, '156', 10], ['356', 8, '238', 10], ['57', 8, '47', 10], ['47.1', 8, '39.125', 10])}</${Reveal}></${Box}>
          <${Box} kind="exam" title=${PRAC}>${pq('p-207', /\(207\)8 in decimal/)}</${Box}>`),

        page(html`
          <${H1}>${t('Method 2: divide by 2', 'الطريقة التانية: اقسم على 2')}</${H1}>
          <${Steps} items=${A ? ['اقسم الرقم على 2.', 'اكتب الباقي: <b>1</b> لو الرقم فردي، و <b>0</b> لو زوجي.', 'خد الجزء الصحيح بس من الناتج واقسم تاني.', 'اقف لما الناتج يبقى <b>0</b>.', 'اقرا البواقي <b>من تحت لفوق</b>.'] : ['Divide the number by 2.', 'Write the remainder: <b>1</b> if the number is odd, <b>0</b> if it is even.', 'Keep only the whole part of the result and divide again.', 'Stop when the quotient is <b>0</b>.', 'Read the remainders <b>from bottom to top</b>.']} />
          ${Ex(6, '(87)', '64+16+4+2+1 = 87')}
          <${Hand} arrow="up">${t('read this way: 1010111', 'اقرا في الاتجاه ده')}</${Hand}>`, t('Decimal to binary', 'من decimal لـ binary')),
        page(fig('ic-dec-bin', 'Any whole number to binary', 'أي رقم صحيح لـ binary')),
        page(html`
          ${Ex(6, '(20)', '16 + 4 = 20')}
          ${Ex(6, '(156)', '128+16+8+4 = 156')}
          <${Hand} red=${true}>${t('the first remainders are 0. Keep them: they are the last places', 'أول بواقي أصفار. متشيلهمش: دول آخر أماكن')}</${Hand}>`),
        page(html`
          ${Ex(6, '(179)', '128+32+16+2+1 = 179')}
          <${UL} items=${A ? ['أول باقي هو الـ <b>LSB</b>، وآخر باقي هو الـ <b>MSB</b>.', 'آخر سطر دايمًا 1 على 2 بـ 0 والباقي 1. يعني أي رقم صحيح أكبر من 0 <b>بيبدأ بـ 1</b>.'] : ['The first remainder is the <b>LSB</b>; the last one is the <b>MSB</b>.', 'The last line is always 1 / 2 = 0 remainder 1. So a whole number bigger than 0 always <b>starts with 1</b>.']} />
          <${Box} kind="relax">${S('<b>Quick way ‡:</b> take away the biggest power of 2 each time. 87 = 64 + 16 + 4 + 2 + 1: put 1 under these places and 0 under the others.', '<b>طريقة سريعة ‡:</b> اطرح أكبر قوة من قوى الـ 2 كل مرة. حط 1 تحت الأماكن دي و 0 تحت الباقي:<span class="ltr">87 = 64 + 16 + 4 + 2 + 1</span>')}</${Box}>
          <${Grow} />
          <${Talk} who="lens">${X('179 is odd and ends with 1. 156 is even and ends with 0. I check that first.', 'الرقم 179 فردي وآخره 1. والرقم 156 زوجي وآخره 0. أنا ببص على دي الأول.')}</${Talk}>`),
        page(html`
          <${H2}>${t('Now you: 75 to binary', 'دورك: حوّل 75 لـ binary')}</${H2}>
          ${S('Tap each box until the remainder is right.', 'اضغط على كل خانة لحد ما الباقي يبقى صح.')}
          <${Fill} id="d-75" cyc=${['0', '1']} rows=${[['75 / 2 = 37  r', '1'], ['37 / 2 = 18  r', '1'], ['18 / 2 =  9  r', '0'], [' 9 / 2 =  4  r', '1'], [' 4 / 2 =  2  r', '0'], [' 2 / 2 =  1  r', '0'], [' 1 / 2 =  0  r', '1']]} />
          <${Grow} />
          ${S('Then read them in the right direction, and choose on the next page.', 'بعدها اقراهم في الاتجاه الصح، واختار في الصفحة الجاية.')}`),
        page(html`
          <${Box} kind="exam" title=${PRAC}>${pq('p-75', /\(75\)10 in binary/)}</${Box}>
          ${EQ(['17', 10, '10001', 2], ['21', 10, '10101', 2], ['31', 10, '11111', 2], ['33', 10, '100001', 2], ['49', 10, '110001', 2], ['63', 10, '111111', 2])}`),

        page(html`
          <${H1}>${t('And the fraction? Multiply', 'والكسر؟ اضرب')}</${H1}>
          ${S('<b>Split</b> the number at the point. The whole part is divided. The fraction is <b>multiplied</b>. Join the two answers with a point.', '<b>افصل</b> الرقم عند العلامة. الجزء الصحيح بالقسمة، والكسر <b>بالضرب</b>. وبعدها اجمعهم بعلامة.')}
          <${Steps} items=${A ? ['اضرب الكسر في 2.', 'الرقم الصحيح اللي طلع (0 أو 1) هو الخانة الجاية.', 'خد <b>الكسر الجديد بس</b> واضرب تاني.', 'اقف لما الكسر يبقى 0، أو لما تكتب عدد خانات كفاية.', 'اقرا الأرقام <b>من فوق لتحت</b>.'] : ['Multiply the fraction by 2.', 'The whole digit of the result (0 or 1) is the next digit.', 'Keep <b>only the new fraction</b> and multiply again.', 'Stop when the fraction is 0, or after enough digits.', 'Read the digits <b>from top to bottom</b>.']} />
          ${Ex(7, '(20.625)', '0.5 + 0.125 = 0.625')}
          <${Hand} arrow="down">${t('read this way: .101 (and 20 gives 10100)', 'اقرا في الاتجاه ده، والـ 20 طلعت 10100')}</${Hand}>`, t('Decimal fractions to binary', 'كسور الـ decimal لـ binary')),
        page(fig('ic-frac-bin', 'Any number with a fraction to binary', 'أي رقم بكسر لـ binary')),
        page(html`
          ${Ex(7, '(55.75)', t('55 gives 110111', '55 → 110111'))}
          ${Ex(7, '(133.25)', t('133 gives 10000101', '133 → 10000101'))}
          <${Hand} red=${true}>${t('the first digit is 0 and must be written: .01, not .1', 'أول خانة 0 ولازم تتكتب')}</${Hand}>
          <${H2}>${t('The one that never ends', 'اللي مش بيخلص')}</${H2}>
          ${Ex(7, '(42.55)', t('42 gives 101010', '42 → 101010'))}`),
        page(html`
          <${UL} items=${A ? ['في 42.55 الكسر <b>0.2 رجع تاني</b>، فالأرقام 0011 بتتكرر على طول. اكتب كام خانة وبعدها <b>تلات نقط</b>.', 'فيه ملخص طلبة حاطط رقم 2 جوه الناتج ده. الـ binary مفيهوش 2 ‡.'] : ['In 42.55 the fraction <b>0.2 has come back</b>, so the digits 0011 repeat for ever. Write some digits, then <b>three dots</b>.', 'A student summary puts a digit 2 inside this answer. Binary has no 2 ‡.']} />
          <${Box} kind="exam" title=${PRAC}>${pq('p-03', /fraction 0.3 can be written/)}</${Box}>
          <${Grow} />
          <${Box} kind="brain">${S('A fraction ends in binary only when its places can add up to it: halves, quarters, eighths ... ‡ Does 0.375 end?', 'الكسر بيخلص في الـ binary بس لو الأنصاص والأرباع والأتمان بتجمعه ‡. الكسر 0.375 بيخلص؟')}
            <${Reveal} id="r-375">${M('0.375 = 0.25 + 0.125 = (.011)<sub>2</sub>')}</${Reveal}></${Box}>`),
        page(html`
          <${H2}>${t('Sheet 2: (67.24)₁₀ to base 2', 'الشيت التاني: حوّل 67.24 لـ binary')}</${H2}>
          ${M('67: 1000011 (64 + 2 + 1)')}
          ${Ex(7, '(67.24)')}
          ${S('The sheet solution stops after these ten digits. The fraction goes on, so put the dots.', 'حل الـ sheet وقف بعد العشر خانات دول. الكسر لسه بيكمل، فحط النقط.')}`),
        page(html`
          <${Fireside} sub=${t('Division and Multiplication: who reads from where?', 'القسمة والضرب: مين بيتقري منين؟')} />
          <${Chat} names=${[t('Division', 'القسمة'), t('Multiplication', 'الضرب')]} lines=${A ? [[0, 'أنا بتاع الجزء الصحيح. بطلع <b>بواقي</b>.'], [1, 'وأنا بتاع الكسر. بطلع <b>أرقام صحيحة</b>.'], [0, 'أنا <b>دايمًا بخلص</b>، لما الناتج يبقى 0.'], [1, 'أنا <b>ممكن مخلصش</b> أبدًا. زي 0.55.'], [0, 'بيقروني من <b>تحت لفوق</b>.'], [1, 'وأنا من <b>فوق لتحت</b>. ليه عكس بعض؟'], [0, 'مش عكس بعض! أول رقم بيطلع مني مكانه <b>جنب العلامة</b> على طول.'], [1, 'وأنا كمان! أول رقم عندي هو <b>الأقرب للعلامة</b> ‡.']] : [[0, 'I take the whole part and give <b>remainders</b>.'], [1, 'I take the fraction and give <b>whole digits</b>.'], [0, 'I <b>always end</b>, when the quotient is 0.'], [1, 'I <b>may never end</b>. Look at 0.55.'], [0, 'They read me from <b>bottom to top</b>.'], [1, 'And me from <b>top to bottom</b>. Why the opposite?'], [0, 'It is not! My first digit sits <b>right next to the point</b>.'], [1, 'Mine too! The first digit found is the <b>nearest to the point</b> ‡.']]} />`),
        page(html`
          <${H1}>${t('Same trick, base 8 and 16', 'نفس الفكرة مع 8 و 16')}</${H1}>
          ${S('Divide by <b>8</b> for octal, by <b>16</b> for hexadecimal, and read bottom to top. How do you get the remainder with a calculator?', 'اقسم على <b>8</b> للـ octal، وعلى <b>16</b> للـ hexadecimal، واقرا من تحت لفوق. طب إزاي تجيب الباقي بالآلة الحاسبة؟')}
          ${M('156 ÷ 8 = 19.5')}
          <${TB} cols="1fr 1fr" words=${[0, 1]} rows=${A ? [['طريقة 1', 'طريقة 2'], ['خد 19، والباقي هو:<span class="ltr">19 × 8 = 152</span><span class="ltr">156 − 152 = <b>4</b></span>', 'خد الكسر واضربه في الـ base:<span class="ltr">0.5 × 8 = <b>4</b></span>']] : [['Way 1', 'Way 2'], ['Keep 19. Then 19 × 8 = 152, and 156 − 152 = <b>4</b>.', 'Take the decimal part and multiply it by the base: 0.5 × 8 = <b>4</b>.']]} />
          ${Ex(8, '(156)', '2×64 + 3×8 + 4 = 156')}
          <${Grow} />
          <${Box} kind="watch">${S('Last line: 2 is smaller than 8, so it comes down as it is. Quotient 0, remainder 2. <b>Do not forget it.</b>', 'آخر سطر: الـ 2 أصغر من 8، فبتنزل زي ما هي. الناتج 0 والباقي 2. <b>متنساهاش.</b>')}</${Box}>`, t('Decimal to octal and hexa', 'من decimal لـ octal و hexa')),
        page(html`
          <${H2}>${t('Two more to octal', 'مثالين كمان لـ octal')}</${H2}>
          ${Ex(8, '(95)', '64 + 24 + 7 = 95')}
          ${Ex(8, '(159)', t('Sheet 2', 'الشيت التاني'))}
          <${Grow} />
          <${Box} kind="exam" title=${t('Final 2025/26', 'فاينال 2025/26')}>${Rv('x-665', '(665)<sub>10</sub> = ( ? )<sub>8</sub>', html`<${Code} lines=${['665 / 8 = 83  r 1', ' 83 / 8 = 10  r 3', ' 10 / 8 =  1  r 2', '  1 / 8 =  0  r 1']} />${M('= <b>(1231)<sub>8</sub></b>', '512 + 128 + 24 + 1 = 665')}`)}</${Box}>`),
        page(html`
          <${H2}>${t('To hexadecimal: letters appear', 'لـ hexadecimal: الحروف ظهرت')}</${H2}>
          ${Ex(8, '(1000)', '3×256 + 14×16 + 8 = 1000')}
          ${S('1000 ÷ 16 = 62.5, and 0.5 × 16 = 8.', 'أول باقي بالآلة الحاسبة:<span class="ltr">1000 ÷ 16 = 62.5 , 0.5 × 16 = 8</span>')}
          ${Ex(8, '(1516)', '5×256 + 14×16 + 12 = 1516')}
          <${Grow} />
          <${Box} kind="exam" title=${t('Final 2022/23', 'فاينال 2022/23')}>${Rv('x-1245', '(1245)<sub>10</sub> = ( ? )<sub>16</sub>', html`<${Code} lines=${['1245 / 16 = 77  r 13 = D', '  77 / 16 =  4  r 13 = D', '   4 / 16 =  0  r 4']} />${M('= <b>(4DD)<sub>16</sub></b>', '1024 + 208 + 13 = 1245')}`)}</${Box}>`),
        page(fig('ic-dec-base', 'Any whole number to octal or hexadecimal', 'أي رقم صحيح لـ octal أو hexadecimal')),
        page(html`
          <${H2}>${t('Or go through binary', 'أو عدّي على الـ binary')}</${H2}>
          ${M('(120)<sub>10</sub> = (1111000)<sub>2</sub>', '0111 1000 = (78)<sub>16</sub>')}
          <${H3}>${t('More, all checked', 'أمثلة كمان، ومتأكدين منها')}</${H3}>
          ${EQ(['39', 10, '47', 8], ['87', 10, '127', 8], ['155', 10, '233', 8], ['43', 10, '2B', 16], ['188', 10, 'BC', 16])}
          <${Box} kind="exam" title=${PRAC}>${pq('p-430', /\(430\)10 in hexa/)}</${Box}>`),

        page(html`
          <${H1}>${t('Fractions to octal and hexa', 'الكسور لـ octal و hexa')}</${H1}>
          ${S('Multiply the fraction by <b>8</b> or <b>16</b>, take the whole digit, keep the new fraction, read top to bottom.', 'اضرب الكسر في <b>8</b> أو <b>16</b>، خد الرقم الصحيح، وكمل بالكسر الجديد، واقرا من فوق لتحت.')}
          ${W('(39.125)<sub>10</sub> = (47.1)<sub>8</sub>', '', ['39 -> 47', '0.125 x 8 = 1.0  -> 1'])}
          ${W('(55.75)<sub>10</sub> = (67.6)<sub>8</sub>', '', ['55 -> 67', '0.75 x 8 = 6  -> 6'])}
          ${W('(133.25)<sub>10</sub> = (205.2)<sub>8</sub>', '', ['133 -> 205', '0.25 x 8 = 2  -> 2'])}
          <${Hand} red=${true}>${t('a summary writes 241 for 133. But 128 + 0 + 5 = 133: 205 ‡', 'الملخص كاتب 241 للرقم 133. الصح 205 ‡')}</${Hand}>
          ${W('(43.125)<sub>10</sub> = (2B.2)<sub>16</sub>', '', ['43 -> 2B', '0.125 x 16 = 2.0  -> 2'])}`, t('Fractions to octal and hexa', 'الكسور لـ octal و hexa')),
        page(html`
          <${H2}>${t('Two that never end', 'اتنين مش بيخلصوا')}</${H2}>
          ${Ex(9, '(35.45)', t('35 gives 43', '35 → 43'))}
          <${Hand}>${t('next comes 0.6 again', 'بعدها الـ 0.6 بترجع تاني')}</${Hand}>
          ${Ex(9, '(42.55)', t('42 gives 52', '42 → 52'))}
          <${Box} kind="watch">${S('A summary forgets the first digit and writes 52.314631. The right answer starts with <b>.4</b> ‡.', 'فيه ملخص نسي أول رقم وكتب 52.314631. الصح يبدأ بـ <b>4</b> بعد العلامة ‡.')}</${Box}>`),
        page(html`
          <${H2}>${t('The long one, in hexadecimal', 'المثال الطويل بالـ hexadecimal')}</${H2}>
          ${Ex(9, '(188.342)', t('188 gives BC', '188 → BC'))}
          <${Hand}>${t('13 became D and 15 became F', 'الـ 13 بقت D والـ 15 بقت F')}</${Hand}>
          <${Grow} />
          <${Dumb} qa=${A ? [['أكتب كام خانة لو الكسر مش بيخلص؟ ‡', 'لو السؤال مش محدد، اكتب من 4 لـ 6 خانات وبعدها تلات نقط. ولو الأرقام بتتكرر قول كده.']] : [['How many digits do I write if it never ends? ‡', 'If the question does not say, write 4 to 6 digits, then three dots. If the digits repeat, say so.']]} />`),
        page(fig('ic-frac-base', 'Any fraction to octal or hexadecimal', 'أي كسر لـ octal أو hexadecimal')),

        page(html`
          <${H1}>${t('Method 3: groups of three', 'الطريقة التالتة: مجموعات تلاتة')}</${H1}>
          ${S('8 = 2<sup>3</sup>, so one octal digit is exactly <b>3 bits</b>, with the weights <b>4 2 1</b>.', 'الـ 8 هي 2 أس 3، فكل رقم octal بيساوي <b>3 bits</b> بالظبط، وقيمهم من الشمال <b>4</b> وبعدها <b>2</b> وبعدها <b>1</b>.')}
          <${TB} tight=${true} cols="repeat(4, 1fr)" rows=${[['Octal', 'Binary', 'Octal', 'Binary'], ['0', '000', '<b>4</b>', '100'], ['1', '001', '<b>5</b>', '101'], ['2', '010', '<b>6</b>', '110'], ['3', '011', '<b>7</b>', '111']]} />
          <${Steps} items=${A ? ['ابدأ من العلامة (أو من أقصى اليمين) وقسم كل 3 bits ناحية الشمال.', 'لو آخر مجموعة ناقصة، زود أصفار على <b>شمالها</b>.', 'اجمع القيم جوه كل مجموعة.', 'اكتب الأرقام جنب بعض. <b>متجمعهاش</b> على بعض.'] : ['Start at the point (or at the right end) and cut groups of 3 bits going left.', 'If the last group is short, add zeros on its <b>left</b>.', 'Add the weights in each group.', 'Write the digits side by side. Do <b>not</b> add them together.']} />
          <${Hand}>${t('in 110: 4 + 2 = 6', 'المجموعة 110 فيها 4 و 2، يعني 6')}</${Hand}>`, t('Binary and octal', 'بين binary و octal')),
        page(html`
          ${Ex(10, '(010110110)')}
          ${Ex(10, '(10100)')}
          <${Hand}>${t('one zero was added on the left', 'زودنا صفر واحد على الشمال')}</${Hand}>
          ${Ex(10, '(10111.1011)')}
          <${Box} kind="watch">${S('After the point, groups go from left to right, and the missing zeros are added on the <b>right</b> ‡.', 'بعد العلامة بنقسم من الشمال لليمين، والأصفار الناقصة بتتزود على <b>اليمين</b> ‡.')}</${Box}>
          <${Grow} />
          <${Talk} who="bug">${X('I love students who cut from the left. (10100) becomes 101 00, and I win!', 'أنا بحب اللي بيقسم من الشمال. الرقم 10100 بيبقى 101 و 00، وأنا أكسب!')}</${Talk}>`),
        page(html`
          <${H2}>${t('Octal to binary: open every digit', 'من octal لـ binary: افتح كل رقم')}</${H2}>
          ${S('Write every digit as <b>3 bits</b>, zeros included.', 'كل رقم يتكتب <b>3 bits</b> كاملين بالأصفار.')}
          ${Ex(10, '(375)')}
          ${Ex(10, '(732.41)')}
          <${UL} items=${A ? ['أصفار <b>أقصى الشمال</b> في الصحيح أو <b>أقصى اليمين</b> في الكسر ممكن تتشال:<span class="ltr">(011111101)<sub>2</sub> = (11111101)<sub>2</sub></span>', 'الأصفار اللي <b>في النص</b> عمرها ما تتشال:<span class="ltr">(703)<sub>8</sub> = (111000011)<sub>2</sub></span>'] : ['Zeros at the <b>far left</b> of a whole number, or the <b>far right</b> of a fraction, can be dropped: (011111101)<sub>2</sub> = (11111101)<sub>2</sub>.', 'Zeros <b>inside</b> can never be dropped: (703)<sub>8</sub> = (111000011)<sub>2</sub>.']} />
          <${Grow} />
          <${Box} kind="exam" title=${t('Midterm 2023/24', 'ميدترم 2023/24')}>${Rv('x-25', '(25)<sub>8</sub> to ( ____ )<sub>2</sub>', M('2 = 010, 5 = 101', '<b>(010101)<sub>2</sub> = (10101)<sub>2</sub></b>', '2×8 + 5 = 21 = 16 + 4 + 1'))}</${Box}>`),
        page(fig('ic-oct-groups', 'Cut it in threes, or open the digits', 'قسم كل 3، أو افتح الأرقام')),
        page(html`
          <${Box} kind="pencil">${S('Five to solve in your head. Then look.', 'خمسة تحلهم في دماغك. وبعدين بص.')}
            ${Li([['100001 → 8', '110101 → 8'], ['247 → 2', '453.76 → 2'], ['142.753 → 2', '']])}
            <${Reveal} id="r-b2o">${EQ(['100001', 2, '41', 8], ['110101', 2, '65', 8], ['247', 8, '010100111', 2])}${M('(453.76)<sub>8</sub> = <b>(100101011.111110)<sub>2</sub></b>', '(142.753)<sub>8</sub> =', '&nbsp;&nbsp;<b>(001100010.111101011)<sub>2</sub></b>')}</${Reveal}></${Box}>
          <${Grow} />
          <${Talk} who="lens">${X('The answer 2 + 6 + 6 = 14 is my favourite wrong answer. The digits stand side by side: 266.', 'الإجابة 14 هي أكتر إجابة غلط بشوفها. الأرقام بتتكتب جنب بعض: 266.')}</${Talk}>`),

        page(html`
          <${H1}>${t('Groups of four', 'مجموعات أربعة')}</${H1}>
          ${S('16 = 2<sup>4</sup>, so one hexadecimal digit is exactly <b>4 bits</b>, weights <b>8 4 2 1</b>. Two hexadecimal digits make one byte.', 'الـ 16 هي 2 أس 4، فكل رقم hexadecimal بيساوي <b>4 bits</b>، وقيمهم من الشمال 8 وبعدها 4 وبعدها 2 وبعدها 1. ورقمين hexadecimal بيعملوا byte.')}
          <${TB} cols="repeat(4, 1fr)" rows=${[['Hexa', 'Binary', 'Hexa', 'Binary']].concat([0, 1, 2, 3, 4, 5, 6, 7].map(i => { const h = lec.notes[11].table, r = h[i + 1], z = h[i + 9]; return [r[0], r[2], z[0] === z[1] ? z[0] : `${z[0]} = ${z[1]}`, z[2]]; }))} />
          <${Hand}>${t('A is 1010, F is 1111. Count between them.', 'الـ A هي 1010، والـ F هي 1111. عد بينهم.')}</${Hand}>
          ${S('Same steps: cut groups of 4 from the point, fill with zeros on the left, add the weights, and change 10 to 15 into letters.', 'نفس الخطوات: قسم كل 4 من عند العلامة، كمّل بأصفار على الشمال، اجمع القيم، وحوّل من 10 لـ 15 لحروف.')}`, t('Binary and hexadecimal', 'بين binary و hexadecimal')),
        page(html`
          ${Ex(11, '(1010110110)')}
          <${Hand}>${t('1011: 8 + 2 + 1 = 11 = B', 'المجموعة 1011 قيمتها 11، يعني B')}</${Hand}>
          ${Ex(11, '(1010101011)')}
          ${Ex(11, '(1101010)')}
          <${Box} kind="watch">${S('One student page writes this last answer as 610. Wrong: 10 must be the letter <b>A</b> ‡.', 'فيه ورقة طلبة كاتبة الناتج الأخير 610. غلط: الـ 10 لازم تتكتب <b>A</b> ‡.')}</${Box}>`),
        page(html`
          <${H2}>${t('Match the digit with its bits', 'وصّل كل رقم بالـ bits بتاعته')}</${H2}>
          <${Match} id="m-hex" left=${['A', 'B', 'C', 'D', 'E', 'F']} right=${['1101', '1111', '1010', '1110', '1011', '1100']} answer=${[2, 4, 5, 0, 3, 1]} />
`),
        page(html`
          <${H2}>${t('Sheet 2, and a fraction', 'الشيت التاني، وكسر')}</${H2}>
          ${W('(1101011)<sub>2</sub> = (6B)<sub>16</sub>', t('Sheet 2', 'الشيت التاني'), ['0110 1011', ' 6    B'])}
          ${W('(11011001)<sub>2</sub> = (D9)<sub>16</sub>', t('Sheet 2', 'الشيت التاني'), ['1101 1001', ' D    9'])}
          ${W('(101001101)<sub>2</sub> = (14D)<sub>16</sub>', t('Sheet 2', 'الشيت التاني'), ['0001 0100 1101', ' 1    4    D'])}
          <${Hand}>${t('the last one needs three added zeros', 'الأخيرة محتاجة 3 أصفار زيادة')}</${Hand}>
          ${Ex(11, '(110101.101)', '‡')}
          ${S('After the point, fill with zeros on the <b>right</b>: 101 becomes 1010 = A.', 'بعد العلامة كمّل الأصفار على <b>اليمين</b>: الـ 101 بقت 1010 يعني A.')}`),
        page(html`
          <${H2}>${t('Hexadecimal to binary', 'من hexadecimal لـ binary')}</${H2}>
          ${S('Write every digit as <b>4 bits</b>.', 'كل رقم يتكتب <b>4 bits</b>.')}
          ${Ex(11, '(5B)')}
          ${Ex(11, '(4A7.8D)')}
          <${Grow} />
          <${Box} kind="exam" title=${SHEET}>${mq('s-7bd', /hexadecimal number 7BD/)}</${Box}>`),
        page(fig('ic-hex-groups', 'Cut it in fours, or open the digits', 'قسم كل 4، أو افتح الأرقام')),
        page(html`
          <${Box} kind="pencil">${S('Practice in both directions. Solve, then look.', 'تدريب في الاتجاهين. حل، وبعدين بص.')}
            ${Li([['100001 → 16', '101111 → 16'], ['12C → 2', '15C → 2'], ['1AF → 2', '']])}
            <${Reveal} id="r-b2h">${EQ(['100001', 2, '21', 16], ['101111', 2, '2F', 16], ['12C', 16, '000100101100', 2], ['15C', 16, '101011100', 2], ['1AF', 16, '000110101111', 2])}</${Reveal}></${Box}>
          <${Box} kind="exam" title=${t('Final 2023/24', 'فاينال 2023/24')}>${Rv('x-bf0', '(BF0)<sub>16</sub> to ( ______ )<sub>2</sub>', html`${M('B = 1011, F = 1111, 0 = 0000', '= <b>(101111110000)<sub>2</sub></b>')}${S('The last 0 is <b>four</b> zeros. Check: both are 3056.', 'الصفر الأخير بيتكتب <b>أربع أصفار</b>. للتأكد: الاتنين 3056.')}`)}</${Box}>`),

        page(html`
          <${H1}>${t('Method 4: change the glasses', 'الطريقة الرابعة: غيّر النضارة')}</${H1}>
          ${S('Octal to hexadecimal, or back: there is no direct road. The <b>bits stay the same</b>, you only cut them again.', 'من octal لـ hexadecimal أو العكس مفيش طريق مباشر. <b>الـ bits هي هي</b>، إنت بس بتقسمها من جديد.')}
          <${Steps} items=${A ? ['حوّل كل رقم لـ bits: <b>3</b> للـ octal، و <b>4</b> للـ hexadecimal.', 'الزق الـ bits كلها، و <b>قسمها تاني من عند العلامة</b> بالحجم التاني.'] : ['Change every digit to bits: <b>3</b> for octal, <b>4</b> for hexadecimal.', 'Join all the bits and <b>group again from the point</b> with the other size.']} />
          ${Ex(12, '(753)', '', true)}
          <${Hand}>${t('check: both are 491 in decimal', 'للتأكد: الاتنين 491 بالعشري')}</${Hand}>
          <${Grow} />
          ${M('octal → 3 bits each → groups of 4 → hexa', 'hexa → 4 bits each → groups of 3 → octal')}`, t('Octal and hexadecimal', 'بين octal و hexadecimal')),
        page(html`
          ${Ex(12, '(354)', '011 101 100')}
          <${Hand}>${t('the zero at the far left was dropped', 'الصفر اللي على أقصى الشمال اتشال')}</${Hand}>
          ${W('(57)<sub>8</sub> = (2F)<sub>16</sub>', '', ['101 111 = 101111', '0010 1111', ' 2    F'])}
          ${Ex(12, '(56A)', '', true)}`),
        page(html`
          ${Ex(12, '(45)', '0100 0101')}
          <${Hand} red=${true}>${t('the middle group is 000. Write its 0!', 'المجموعة اللي في النص 000. اكتب الصفر بتاعها!')}</${Hand}>
          ${Ex(12, '(3C.A)', '0011 1100 . 1010 ‡')}
          ${S('Group to the left and to the right of the point <b>separately</b>.', 'قسم شمال العلامة لوحده ويمينها <b>لوحده</b>.')}
          <${Grow} />
          <${Box} kind="exam" title=${PRAC}>${pq('p-726', /\(726\)8 in hexa/)}</${Box}>`),
        page(fig('ic-regroup', 'Same bits, cut again', 'نفس الـ bits بتقسيم جديد')),
        page(html`
          <${Box} kind="exam" title=${t('Final 2023/24', 'فاينال 2023/24')}>${Rv('x-532', '(532)<sub>8</sub> to ( ______ )<sub>16</sub>', html`<${Code} lines=${['101 011 010', '0001 0101 1010', ' 1    5    A']} />${M('= <b>(15A)<sub>16</sub></b>  (346)')}`)}</${Box}>
          <${Box} kind="exam" title=${t('Midterm 2023/24', 'ميدترم 2023/24')}>${Rv('x-360', '(360)<sub>8</sub> to ( ____ )<sub>16</sub>', html`<${Code} lines=${['011 110 000', '1111 0000', ' F    0']} />${M('= <b>(F0)<sub>16</sub></b>  (240)')}`)}</${Box}>`),
        page(html`
          <${Box} kind="exam" title=${t('Final 2021/22', 'فاينال 2021/22')}>${Rv('x-abc', t('(ABC25)<sub>16</sub> to octal', '(ABC25)<sub>16</sub> → ( ? )<sub>8</sub>'), html`<${Code} lines=${['1010 1011 1100 0010 0101', '010 101 011 110 000 100 101', ' 2   5   3   6   0   4   5']} />${M('= <b>(2536045)<sub>8</sub></b>  (703525)')}`)}</${Box}>
          <${Gap} h=${10} />
          <${Box} kind="exam" title=${PRAC}>${pq('p-5d', /\(1011101\)2 in hexa/)}</${Box}>
          <${Grow} />
          <${Hand}>${t('in brackets: the decimal check', 'بين القوسين: التأكد بالعشري')}</${Hand}>`),

        page(html`
          <${H1}>${t('How much fits in n bits?', 'كام قيمة في n bits؟')}</${H1}>
          <${Def}>${X('<b>n bits</b> can represent <b>2<sup>n</sup></b> different values, from <b>0</b> to <b>2<sup>n</sup> − 1</b>.', 'عدد القيم اللي نقدر نكتبها بـ <b>n bits</b> هو <b>2 أس n</b>، من <b>0</b> لحد <b>2 أس n ناقص 1</b>.')}</${Def}>
          <${TB} cols="1fr 1fr 1fr" rows=${[['Bits', 'Values', 'Largest'], ['6', '64', '63'], ['8 (1 byte)', '256', '255']]} />
          ${S('Sheet 2 asks about 6 bits: 64 numbers, and the largest is (111111)<sub>2</sub> = (63)<sub>10</sub>. Not 64, because counting starts at <b>0</b>. The places of one byte run from 2<sup>0</sup> to 2<sup>7</sup>.', 'الشيت التاني بيسأل عن 6 bits: عندنا 64 رقم، وأكبر رقم 63 مش 64، عشان بنبدأ العد من <b>0</b>. وأماكن الـ byte من 2 أس 0 لحد 2 أس 7.')}
          <${Grow} />
          <${Box} kind="exam" title=${SHEET}>${mq('s-byte', /A byte is/)}</${Box}>`, t('How many values', 'كام قيمة')),
        page(fig('ic-nbits', 'Add one bit: the values double', 'زوّد bit واحدة: القيم بتتضاعف')),
        page(html`
          <${H2}>${t('Bytes in a long number', 'كام byte في رقم طويل')}</${H2}>
          ${S('Count the bits and divide by 8.', 'عد الـ bits واقسم على 8.')}
          <${Box} kind="exam" title=${SHEET}>${mq('s-bytes', /How many bytes are there/)}</${Box}>
          <${H2}>${t('Base 18?', 'طب base 18؟')}</${H2}>
          <${Box} kind="exam" title=${SHEET}>${S('What symbols might you use for the decimal numbers 10 through 17?', 'إيه الرموز اللي تستخدمها للأرقام من 10 لـ 17؟')}
            <${Reveal} id="x-18">${M('<b>A, B, C, D, E, F, G, H</b>', 'G = 16, H = 17')}${S('18 symbols are needed: ten digits and eight letters.', 'محتاجين 18 رمز: عشر أرقام وتمن حروف.')}</${Reveal}></${Box}>`),
        page(html`
          <${H2}>${t('How many ones are there in 891?', 'كام 1 في الرقم 891؟')}</${H2}>
          ${S('A Sheet 2 question, in base 2, base 10 and base 16. The sheet solution writes the decimal number 891 in each base and <b>counts the digit 1</b>.', 'سؤال من الشيت التاني، في base 2 و 10 و 16. حل الـ sheet بيكتب الرقم العشري 891 في كل نظام <b>ويعد الرقم 1</b>.')}
          <${TB} cols=".7fr 1.6fr .7fr" rows=${[['Base', '891 is', 'Ones'], ['2', '1101111011', '<b>8</b>'], ['10', '891', '<b>1</b>'], ['16', '37B', '<b>0</b>']]} />
          <${H2}>${t('Always check', 'راجع دايمًا')}</${H2}>
          <${UL} items=${A ? ['رجّع الناتج لـ <b>decimal</b>. لازم يطلع نفس الرقم.', 'بص على الـ <b>LSB</b>: 1 للفردي و 0 للزوجي.', 'الرقم مسموح بيه في النظام ده؟'] : ['Convert the answer back to <b>decimal</b>. It must give the same number.', 'Look at the <b>LSB</b>: 1 for odd, 0 for even.', 'Is every digit <b>allowed</b> in this base?']} />
          <${Grow} />
          <${Talk} who="lens">${X('A check takes ten seconds. A wrong answer takes the whole mark.', 'المراجعة بتاخد عشر ثواني. والغلطة بتاخد الدرجة كلها.')}</${Talk}>`),
        page(html`
          <${H1}>${t('Five mistakes that lose marks', '5 غلطات بيضيعوا الدرجات')}</${H1}>
          <${Steps} items=${A ? ['قراءة البواقي <b>من فوق لتحت</b>.', 'تقسيم الجزء الصحيح <b>من الشمال</b>.', 'كتابة <b>10</b> بدل A.', 'نسيان <b>صفر</b> جوه الرقم.', 'تكميل مجموعة <b>الكسر</b> بأصفار على الشمال.'] : ['Reading the remainders <b>from top to bottom</b>.', 'Grouping whole bits <b>from the left</b>.', 'Writing <b>10</b> instead of A.', 'Dropping <b>zeros inside</b> a number.', 'Filling a <b>fraction</b> group with zeros on the left.']} />
          ${S('Right or wrong? Choose for each line.', 'صح ولا غلط؟ اختار لكل سطر.')}
          <${Sort} id="so-err" bins=${[['✓', t('right', 'صح')], ['✗', t('wrong', 'غلط')]]} items=${[['(1101010)<sub>2</sub> = (610)<sub>16</sub>', 1], ['(703)<sub>8</sub> = (111000011)<sub>2</sub>', 0], ['(75)<sub>10</sub> = (1101001)<sub>2</sub>', 1], ['(10111.1011)<sub>2</sub> = (27.54)<sub>8</sub>', 0], ['(45)<sub>16</sub> = (15)<sub>8</sub>', 1]].map(([a, b]) => ['<bdi dir="ltr">' + a + '</bdi>', b])} />
          <${Grow} />
          <${Hand}>${t('found the mistake number of each wrong line?', 'عرفت كل سطر غلط فيه أنهي غلطة؟')}</${Hand}>`, t('Mistakes', 'الغلطات')),
        page(html`
          <${H1}>${t('Exam corner', 'ركن الامتحان')}</${H1}>
          ${S('Conversions came in <b>every</b> paper we have except one. Solve first, then tap.', 'التحويلات جت في <b>كل</b> الامتحانات اللي معانا إلا واحد. حل الأول، وبعدين اضغط.')}
          <${Box} kind="exam" title=${t('Final 2025/26', 'فاينال 2025/26')}>${Rv('x-100', '(100001.101)<sub>2</sub> = ( ? )<sub>10</sub>', M('32 + 1 = 33', '0.5 + 0.125 = 0.625', '= <b>(33.625)<sub>10</sub></b>'))}</${Box}>
          <${Box} kind="exam" title=${t('Final 2022/23 (also in Sheet 2)', 'فاينال 2022/23 (وفي الشيت التاني)')}>${Rv('x-101', '(10100.1101)<sub>2</sub> = ( ? )<sub>10</sub>', M('16 + 4 = 20', '0.5 + 0.25 + 0.0625 = 0.8125', '= <b>(20.8125)<sub>10</sub></b>'))}</${Box}>
          <${Box} kind="exam" title=${t('Midterm 2023/24', 'ميدترم 2023/24')}>${Rv('x-197', '(11000101)<sub>2</sub> to ( ____ )<sub>10</sub>', M('128 + 64 + 4 + 1 = <b>197</b>'))}</${Box}>`, t('Exam corner', 'ركن الامتحان')),
        page(html`
          <${Box} kind="exam" title=${t('Final 2023/24', 'فاينال 2023/24')}>${Rv('x-1147', '(10001111011)<sub>2</sub> to ( __ )<sub>10</sub>', M('1024 + 64 + 32 + 16 + 8 + 2 + 1', '= <b>(1147)<sub>10</sub></b>'))}</${Box}>
          <${Box} kind="exam" title=${t('Final 2023/24', 'فاينال 2023/24')}>${Rv('x-243', '(243.50)<sub>10</sub> to ( ______ )<sub>2</sub>', html`<${Code} lines=${['243 / 2 = 121  r 1', '121 / 2 =  60  r 1', ' 60 / 2 =  30  r 0', ' 30 / 2 =  15  r 0', ' 15 / 2 =   7  r 1', '  7 / 2 =   3  r 1', '  3 / 2 =   1  r 1', '  1 / 2 =   0  r 1', '0.50 x 2 = 1.0  -> 1']} />${M('= <b>(11110011.1)<sub>2</sub></b>', '128+64+32+16+2+1 = 243')}`)}</${Box}>`),
        page(html`
          <${Box} kind="exam" title=${t('Midterm 2023/24', 'ميدترم 2023/24')}>${Rv('x-1247', '(1247.20)<sub>10</sub> to ( ____ )<sub>2</sub>', html`<${Code} lines=${['1247 / 2 = 623  r 1', ' 623 / 2 = 311  r 1', ' 311 / 2 = 155  r 1', ' 155 / 2 =  77  r 1', '  77 / 2 =  38  r 1', '  38 / 2 =  19  r 0', '  19 / 2 =   9  r 1', '   9 / 2 =   4  r 1', '   4 / 2 =   2  r 0', '   2 / 2 =   1  r 0', '   1 / 2 =   0  r 1']} /><${Gap} h=${4} /><${Code} lines=${['0.2 x 2 = 0.4  -> 0', '0.4 x 2 = 0.8  -> 0', '0.8 x 2 = 1.6  -> 1', '0.6 x 2 = 1.2  -> 1', '0.2 x 2 = 0.4  -> repeats']} />${M('= <b>(10011011111.00110011...)<sub>2</sub></b>')}`)}</${Box}>
          <${Hand}>${t('0011 repeats for ever, so end with three dots', 'الأرقام 0011 بتتكرر على طول، فاقفل بتلات نقط')}</${Hand}>`),
        page(html`
          <${H2}>${t('The names of the two methods', 'أسامي الطريقتين')}</${H2}>
          ${S('Lecture 03 asks for them by name: "Which method is used to convert ...?"', 'المحاضرة التالتة بتسأل عنهم بالاسم: أنهي method بتحول من كذا لكذا؟')}
          <${UL} items=${A ? ['من decimal لـ binary: <b>division method</b>. اقسم على 2 واقرا البواقي لفوق.', 'من binary لـ decimal: <b>expansion method</b>. اضرب كل رقم في قيمة مكانه واجمع.'] : ['Decimal to binary: the <b>division method</b>. Divide by 2, read the remainders upward.', 'Binary to decimal: the <b>expansion method</b>. Multiply each digit by its place value and add.']} />
          <${Box} kind="exam" title=${t('Midterm 2021/22, Form A', 'ميدترم 2021/22 نموذج A')}>${Rv('x-736', '(736)<sub>10</sub> = ( ____ )<sub>8</sub>', M('remainders 0, 4, 3, 1, read upward', '= <b>(1340)<sub>8</sub></b>'))}</${Box}>
          <${Box} kind="exam" title=${t('Midterm 2021/22, Form B', 'ميدترم 2021/22 نموذج B')}>${Rv('x-756', '(756)<sub>10</sub> = ( ____ )<sub>8</sub>', M('remainders 4, 6, 3, 1, read upward', '= <b>(1364)<sub>8</sub></b>'))}</${Box}>`),
        page(html`
          <${H2}>${t('Sheet 2, question 1: all ten', 'الشيت التاني، السؤال الأول: العشرة كلهم')}</${H2}>
          ${S('Perform the following conversions. Cover the answers and time yourself.', 'اعمل التحويلات دي. غطي الإجابات وشوف وقتك.')}
          ${Li([['1) (1101011)<sub>2</sub>', 'to base 16'], ['2) (67.24)<sub>10</sub>', 'to base 2'], ['3) (10100.1101)<sub>2</sub>', 'to base 10'], ['4) (11011001)<sub>2</sub>', 'to base 16'], ['5) (101111.0111)<sub>2</sub>', 'to base 10'], ['6) (15C)<sub>16</sub>', 'to base 2'], ['7) (675)<sub>8</sub>', 'to base 10'], ['8) (101001101)<sub>2</sub>', 'to base 16'], ['9) (15C)<sub>16</sub>', 'to base 10'], ['10) (159)<sub>10</sub>', 'to base 8']])}
          <${Reveal} id="x-sheet">${Li([['1) <b>6B</b>', '2) <b>1000011.0011110101...</b>'], ['3) <b>20.8125</b>', '4) <b>D9</b>'], ['5) <b>47.4375</b>', '6) <b>000101011100</b>'], ['7) <b>445</b>', '8) <b>14D</b>'], ['9) <b>348</b>', '10) <b>237</b>']])}</${Reveal}>`),
        page(html`
          <${H2}>${t('One number, all the methods', 'رقم واحد بكل الطرق')}</${H2}>
          <${Box} kind="pencil">${S('Convert (213.375)<sub>10</sub> to binary, octal and hexadecimal, and check.', 'حوّل <bdi dir="ltr">(213.375)<sub>10</sub></bdi> لـ binary و octal و hexadecimal، وراجع.')}
            <${Reveal} id="x-213">${M('213 → 11010101', '0.375 → 0, 1, 1', '<b>(11010101.011)<sub>2</sub></b>')}<${Gap} h=${5} /><${Code} lines=${['011 010 101 . 011', ' 3   2   5  .  3', '', '1101 0101 . 0110', ' D    5   .  6']} />${M('<b>(325.3)<sub>8</sub></b> and <b>(D5.6)<sub>16</sub></b>', '3×64 + 2×8 + 5 = 213, 3÷8 = 0.375', '13×16 + 5 = 213, 6÷16 = 0.375')}</${Reveal}></${Box}>
          `),
        page(html`
          <${H2}>${t('Explain it in words', 'اشرحها بالكلام')}</${H2}>
          <${Box} kind="pencil">${S('Explain how to convert (527)<sub>8</sub> to hexadecimal.', 'اشرح إزاي تحوّل <bdi dir="ltr">(527)<sub>8</sub></bdi> لـ hexadecimal.')}
            <${Reveal} id="x-527">${M('5 = 101, 2 = 010, 7 = 111', '0001 0101 0111 = <b>(157)<sub>16</sub></b>  (343)')}</${Reveal}></${Box}>
          <${Gap} h=${14} />
          <${Box} kind="relax">${S('Longer roads are right too: decimal to binary, then group. Use one road to <b>solve</b> and the other to <b>check</b>.', 'الطريق الطويل صح برضه: من decimal لـ binary وبعدها مجموعات. <b>حل</b> بطريق <b>وراجع</b> بالتاني.')}</${Box}>`),

        page(html`
          <${Bullets} items=${A ? ['الـ base هو عدد الأرقام، وأكبر رقم هو الـ base ناقص 1.', 'الـ bit أصغر وحدة بيانات، والـ byte فيها 8 bits.', 'الـ MSB على الشمال، والـ LSB على اليمين. والـ LSB بـ 1 يعني فردي.', '<b>لـ decimal:</b> اضرب كل رقم في قيمة مكانه واجمع.', '<b>من decimal:</b> الصحيح بالقسمة من تحت لفوق، والكسر بالضرب من فوق لتحت.', '<b>مجموعات:</b> 3 bits للـ octal و 4 bits للـ hexadecimal، من عند العلامة.', 'الأصفار الناقصة: شمال الصحيح، ويمين الكسر ‡.', '<b>بين octal و hexadecimal:</b> عن طريق الـ binary.', 'عدد القيم في n bits هو 2 أس n، وأكبر رقم أقل منه بـ 1.', 'اكتب الـ base بعد القوس، وراجع بالعشري.'] : ['Base = number of digits. Biggest digit = base − 1.', 'A bit is the smallest unit of data. 8 bits = 1 byte.', 'MSB is leftmost, LSB is rightmost. LSB = 1 means odd.', '<b>To decimal:</b> digit × place value, then add.', '<b>From decimal:</b> whole part, divide and read bottom to top; fraction, multiply and read top to bottom.', '<b>Groups:</b> 3 bits for octal, 4 bits for hexadecimal, from the point.', 'Missing zeros go on the left of a whole part and on the right of a fraction ‡.', '<b>Octal with hexadecimal:</b> through binary.', 'n bits hold 2<sup>n</sup> values; the largest is 2<sup>n</sup> − 1.', 'Write the base after the bracket, and check in decimal.']} />`, t('Bullet points', 'الخلاصة')),
        page(html`
          <div className="hf-end">
            <${H1}>${t('You speak four systems now', 'بقيت بتتكلم 4 أنظمة')}</${H1}>
            <${P}>${t('Same number, any costume. Go and check yourself.', 'نفس الرقم بأي لبس. روح اختبر نفسك.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [3], t: Date.now() } }}>${t('Take the Lecture 3 quiz', 'حل كويز المحاضرة 3')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 3, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 3, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
