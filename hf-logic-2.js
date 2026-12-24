// Head First chapter for Logic Design Lecture 2 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Number systems and codes: place value, conversions, registers, octal and hexadecimal in memory, binary arithmetic, signed numbers and complements, subtraction in 8 bits,
// BCD and BCD addition, parity. Facts and examples come from the lecture's notes (‡ = not on the slides, or a slide mistake put right); analogies and drills marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.logic = H.chapters.logic || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-logic2')) {
    const s = document.createElement('style'); s.id = 'hf-css-logic2';
    s.textContent = `
.hfb .hf-logic2-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 7px; background:var(--paper); }
.hfb .hf-logic2-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-logic2-ex > b.t{ display:block; font:800 14px/1.3 var(--body); color:var(--hf-k); margin-bottom:3px; }
.hfb .hf-logic2-ex > p{ margin:0; font-size:14.2px; line-height:1.42; color:var(--ink); } .hf-ar .hf-logic2-ex > p, .hf-ar .hf-logic2-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-logic2-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; direction:ltr; }
.hfb .hf-logic2-tb > span{ padding:3px 8px; font-size:13.8px; line-height:1.35; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; display:flex; align-items:center; }
.hfb .hf-logic2-tb > span.h{ font:800 13.2px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-logic2-tb > span.k{ background:var(--hf-grey); font-weight:700; } .hfb .hf-logic2-tb.m > span:not(.h){ font-family:var(--mono); justify-content:center; padding:2px 4px; } .hfb .hf-logic2-tb.m > span.h{ justify-content:center; text-align:center; padding:3px 3px; }
.hf-ar .hf-logic2-tb:not(.m) > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-logic2-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:c2; }
.hfb .hf-logic2-ol li{ position:relative; padding-left:27px; font-size:14.4px; line-height:1.4; color:var(--ink); counter-increment:c2; }
.hfb .hf-logic2-ol li::before{ content:counter(c2); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-logic2-ol li{ padding-left:0; padding-right:27px; line-height:1.58; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-logic2-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-logic2-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-logic2-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; }
.hfb .hf-logic2-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); } .hfb .hf-logic2-two p{ margin:0; font-size:14px; line-height:1.36; color:var(--ink); } .hf-ar .hf-logic2-two p{ font-size:13.6px; line-height:1.55; }
.hfb .hf-logic2-big{ margin:0; text-align:center; direction:ltr; font:700 17px/1.45 var(--mono); color:var(--ink); background:var(--hf-grey); border-radius:7px; padding:6px 6px; } .hfb .hf-logic2-big small{ font:500 13px var(--body); color:var(--graphite); }
.hfb .hf-logic2-dr{ border:2px solid var(--hf-line); border-radius:8px; padding:9px; display:grid; gap:9px; background:var(--paper); }
.hfb .hf-logic2-tabs{ display:flex; gap:4px; direction:ltr; } .hfb .hf-logic2-tabs button{ flex:1 1 0; font:700 13.5px/1 var(--body); min-width:0; padding:0; min-height:30px; border-radius:5px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-logic2-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-logic2-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-logic2-dr p{ margin:0; font:600 14.5px/1.4 var(--body); color:var(--ink); min-height:40px; } .hf-ar .hf-logic2-dr p{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; min-height:45px; } .hfb .hf-logic2-dr p.f{ font-weight:500; padding:0 9px; border-inline-start:3px solid var(--hf-k); }
.hfb .hf-logic2-bits{ display:grid; justify-content:center; gap:5px; direction:ltr; } .hfb .hf-logic2-bits button{ height:38px; padding:0; font:700 18px/1 var(--mono); border-radius:6px; border:1.6px solid var(--hf-line); background:var(--paper); color:var(--ink); cursor:pointer; } .hfb .hf-logic2-bits button.on{ background:color-mix(in srgb, var(--hf-k) 22%, var(--paper)); border-color:var(--hf-k); }
`;
    document.head.appendChild(s);
  }

  // small helpers: every bit pattern in this chapter is made from its number
  const L = s => `<bdi dir="ltr" style="white-space:nowrap">${s}</bdi>`;
  const B = (v, n) => (n ? ((v % 2 ** n) + 2 ** n) % 2 ** n : v).toString(2).padStart(n || 1, '0');
  const g4 = s => s.replace(/(.)(?=(.{4})+$)/g, '$1 ');

  const TB = ({ cols, rows, head = true, m }) => html`<div className=${'hf-logic2-tb hf-in' + (m ? ' m' : '')} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(String(c))}</span>`))}</div>`;
  const OL = ({ items }) => html`<ol className="hf-logic2-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
  const Ex = ({ t, k, children }) => html`<div className=${'hf-logic2-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${children}</div>`;
  const Two = ({ a, b }) => html`<div className="hf-logic2-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
  const Big = ({ children }) => html`<p className="hf-logic2-big hf-in">${T([].concat(children).join(''))}</p>`;

  // set the bits yourself. items: { q:[en, ar], n: bits, a: right pattern, why:[en, ar] }
  function Drill({ id, items }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [st, setSt] = H.K.useSlot(id, {}), it = items[k], n = it.a.length, cur = st[k] || { b: '0'.repeat(n), c: 0 }, ok = cur.b === it.a;
    const put = o => setSt(Object.assign({}, st, { [k]: Object.assign({}, cur, o) })), per = n > 8 ? n / 2 : n;
    return html`<div className="hf-logic2-dr hf-in"><div className="hf-logic2-tabs" role="group" aria-label="Questions">${items.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${st[j] && st[j].c && st[j].b === x.a ? 'ok' : ''} onClick=${() => setK(j)}>${j + 1}</button>`)}</div>
      <p>${T(it.q[ar ? 1 : 0])}</p>
      <div className="hf-logic2-bits" style=${{ gridTemplateColumns: `repeat(${per}, ${per > 6 ? 31 : 38}px)` }}>${[...cur.b].map((x, j) => html`<button key=${j} className=${x === '1' ? 'on' : ''} aria-label=${'Bit ' + (j + 1) + ': ' + x} onClick=${() => put({ b: cur.b.slice(0, j) + (1 - x) + cur.b.slice(j + 1), c: 0 })}>${x}</button>`)}</div>
      <div className="hf-row"><button className="hf-btn solid" onClick=${() => put({ c: 1 })}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => put({ b: it.a, c: 1 })}>${ar ? 'ورّيني' : 'Show me'}</button><button className="hf-btn" onClick=${() => setK((k + 1) % items.length)}>${ar ? 'اللي بعده' : 'Next'}</button></div>
      <p className="f">${cur.c ? html`${ok ? (ar ? 'صح! ' : 'Right! ') : (ar ? 'لسه. جرب تاني، أو دوس ورّيني.' : 'Not yet. Try again, or tap Show me.')}${ok && T(it.why[ar ? 1 : 0])}` : ar ? 'دوس على كل bit عشان تغيّره.' : 'Tap a bit to change it.'}</p></div>`;
  }

  H.chapters.logic[2] = {
    title: 'Number Systems and Codes', kicker: 'Chapter 2', run: 'numbers and codes',
    ar: { title: 'أنظمة الأرقام والأكواد', kicker: 'الفصل 2', run: 'الأرقام والأكواد' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Interview, Fireside, Chat, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, Code } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 2), arL = (window.AR && window.AR.logic && window.AR.logic.lectures && window.AR.logic.lectures[2]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      const mq = (id, re) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const exam = (...q) => page(html`<${Box} kind="exam">${q.map((x, i) => html`<${React.Fragment} key=${i}>${i > 0 && html`<${Gap} h=${10} />`}${mq(...x)}</${React.Fragment}>`)}</${Box}>`);
      const fig = (name, en, ar, sec) => page(html`<${Fig} name=${name} head=${t(en, ar)} />`, sec);
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Your phone shows <b>150</b>. Inside it there are only two kinds of things: 0 and 1. How would you write 150 with them? And how would you write <b>−150</b>, when there is no minus sign in the box?', 'الموبايل كاتب <b>150</b>. وجواه مفيش غير 0 و 1. هتكتب 150 بيهم إزاي؟ وهتكتب 150 بالسالب إزاي، ومفيش علامة ناقص أصلًا؟')}</${Box}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('True, but not on the slides (or a slide mistake put right).', 'معلومة صح بس مش في السلايدات، أو غلطة سلايد متصلحة.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Take a pencil. Exams come back to this chapter again and again, and it is all practice.', 'هات قلم. الامتحانات بترجع للفصل ده كتير، وكله تمرين.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">2</span><span className="t">${A ? html`الفصل الثاني<br/>الأرقام والأكواد` : html`Chapter two<br/>Numbers and codes`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('One Number, Many Costumes', 'رقم واحد ولبس كتير')}</${H1}></div>
          <${Talk} who="dev">${X('I am twenty-three.', 'أنا تلاتة وعشرين.')}</${Talk}>
          <${Talk} who="mem" flip=${true}>${X(`In here you are ${B(23)}.`, `عندي هنا إنت ${L(B(23))}`)}</${Talk}>
          <${Talk} who="cpu">${X(`Printed in hexadecimal you are ${(23).toString(16)}. Same person!`, `وفي الـ hexadecimal إنت ${L(23..toString(16))}، ونفس الشخص!`)}</${Talk}>
          <${P}>${X('The <b>value</b> never changes. Only the <b>way of writing</b> it does. This chapter teaches you to change costumes, then to add, subtract and send numbers safely.', '<b>القيمة</b> مبتتغيرش. اللي بيتغير هو <b>طريقة الكتابة</b>. في الفصل ده هنتعلم نغيّر اللبس، وبعدين نجمع ونطرح ونبعت الأرقام من غير أخطاء.')}</${P}>`, t('Number systems', 'أنظمة الأرقام')),

        page(html`
          <${H2}>${t('Four systems', 'أربع أنظمة')}</${H2}>
          <${TB} cols="1.15fr .6fr 1.8fr" rows=${[['System', 'Base', 'Digits'], ['Decimal', 10, '0 to 9'], ['Binary', 2, '0, 1'], ['Octal', 8, '0 to 7'], ['Hexadecimal', 16, '0 to 9, A, B, C, D, E, F']]} />
          ${S('The <b>base (radix)</b> = the <b>number of digits</b>. The largest digit is base − 1: no 8 in octal. The base is written small: (756)<sub>8</sub>, (F0C)<sub>16</sub>.', 'الـ <b>base</b> (أو radix) هو <b>عدد الأرقام</b>، وأكبر رقم أقل منه بواحد: مفيش 8 في الـ octal. والـ base بيتكتب صغير تحت، زي <bdi dir="ltr">(756)<sub>8</sub></bdi>.')}
          ${S('A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.', 'الحروف من A لـ F قيمتها من 10 لـ 15.')}
          <${Grow} />
          <${Talk} who="lens">${X('How many <b>letters</b> has hexadecimal? <b>Six.</b> An exam sentence says "four": False.', 'كام <b>حرف</b> في الـ hexadecimal؟ <b>ستة.</b> جملة الامتحان قالت أربعة، وده غلط.')}</${Talk}>`),

        page(html`
          <${H2}>${t('Where a digit stands is what it is worth', 'قيمة الرقم في مكانه')}</${H2}>
          <${Ex} t=${t('Place value in decimal', 'قيمة المكان في العشري')}><p><bdi dir="ltr">23 = 2 × 10 + 3 × 1 = 20 + 3</bdi></p></${Ex}>
          ${S('The weights are powers of the base. After the point the powers are <b>negative</b> and get smaller, beginning with 10<sup>−1</sup>:', 'الأوزان هي قوى الـ base. وبعد العلامة القوى <b>سالبة</b> وبتصغر، وأولها <bdi dir="ltr">10<sup>−1</sup></bdi>:')}
          <${Big}>${'10<sup>2</sup> 10<sup>1</sup> 10<sup>0</sup> . 10<sup>−1</sup> 10<sup>−2</sup> 10<sup>−3</sup>'}</${Big}>
          <${Def}>${X('<b>Any base to decimal:</b> multiply each digit by its weight, then add.', '<b>من أي نظام للعشري:</b> اضرب كل رقم في وزنه واجمع.')}</${Def}>
          <${Ex} k=${true}><p><bdi dir="ltr">(756)<sub>8</sub> = 7 × 64 + 5 × 8 + 6 × 1</bdi><br/><bdi dir="ltr">= 448 + 40 + 6 = <b>${parseInt('756', 8)}</b></bdi></p></${Ex}>
          <${Ex} k=${true}><p><bdi dir="ltr">(F0C)<sub>16</sub> = 15 × 256 + 0 × 16 + 12 × 1</bdi><br/><bdi dir="ltr">= 3840 + 0 + 12 = <b>${parseInt('F0C', 16)}</b></bdi></p></${Ex}>`, t('Place value', 'قيمة المكان')),

        page(html`
          <${H1}>${t('Binary: two digits only', 'الـ binary: رقمين بس')}</${H1}>
          <${TB} m=${true} cols="repeat(9, 1fr)" rows=${[[8, 7, 6, 5, 4, 3, 2, 1, 0].map(k => '2<sup>' + k + '</sup>'), [8, 7, 6, 5, 4, 3, 2, 1, 0].map(k => 2 ** k)]} />
          ${S('Base two: each weight is <b>double</b> the one on its right. The leftmost bit is the most significant bit (<b>MSB</b>), the rightmost is the least significant bit (<b>LSB</b>).', 'الـ base هنا 2: كل وزن <b>ضعف</b> اللي على يمينه. أول bit على الشمال اسمه <b>MSB</b> وهو الأكبر وزنًا، وآخر واحد على اليمين <b>LSB</b>.')}
          <${Def}>${X('With <b>n bits</b> you can count up to <b>2<sup>n</sup> − 1</b>. The number of different values, 0 included, is 2<sup>n</sup>.', 'بـ <b>n bits</b> تقدر تعد لحد <b><bdi dir="ltr">2<sup>n</sup> − 1</bdi></b>. وعدد القيم المختلفة بالصفر <bdi dir="ltr">2<sup>n</sup></bdi>.')}</${Def}>
          <${TB} m=${true} cols="1fr 1fr 1fr" rows=${[['bits', 'values', 'largest']].concat([4, 8, 12].map(n => [n, 2 ** n, 2 ** n - 1]))} />
          <${Hand}>${t('Largest = all the bits are 1.', 'أكبر رقم يعني كل الـ bits بـ 1.')}</${Hand}>`, t('Binary to decimal', 'من binary لعشري')),

        page(html`
          <${H2}>${t('After the binary point', 'بعد العلامة')}</${H2}>
          ${S('The weights are <b>negative powers of two</b>. Each one is half of the one before it.', 'الأوزان <b>قوى سالبة للـ 2</b>، وكل وزن نص اللي قبله.')}
          <${TB} m=${true} cols="1fr 1fr 1.3fr" rows=${[['power', 'fraction', 'weight']].concat([1, 2, 3, 4, 5, 6].map(k => [`2<sup>−${k}</sup>`, `1/${2 ** k}`, 2 ** -k]))} />
          <${Box} kind="watch">${S('The slide prints 0.625 under 1/16. The right value is <b>0.0625</b> ‡.', 'السلايد كاتب <bdi dir="ltr">0.625</bdi> تحت <bdi dir="ltr">1/16</bdi>. الصح <b><bdi dir="ltr">0.0625</bdi></b> ‡.')}</${Box}>
          <${Grow} />
          <${Hand}>${t('Half, quarter, eighth... like cutting a pizza.', 'نص، ربع، تمن... زي تقطيع البيتزا.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Read three numbers', 'اقرا تلات أرقام')}</${H2}>
          ${S('Add the weights that stand over a <b>1</b>. Skip the zeros.', 'اجمع أوزان <b>الوحايد</b> بس، وسيب الأصفار.')}
          <${Ex} t="(a) (1001001.011)<sub>2</sub>"><p><bdi dir="ltr">64 + 8 + 1 + 0.25 + 0.125 = <b>${parseInt('1001001011', 2) / 8}</b></bdi></p></${Ex}>
          <${Ex} t="(b) (101111.0111)<sub>2</sub>"><p><bdi dir="ltr">32 + 8 + 4 + 2 + 1 + 0.25 + 0.125 + 0.0625</bdi><br/><bdi dir="ltr">= <b>${parseInt('1011110111', 2) / 16}</b></bdi></p></${Ex}>
          <${Ex} t="(c) (0.1110100)<sub>2</sub>"><p><bdi dir="ltr">0.5 + 0.25 + 0.125 + 0.03125 = <b>${parseInt('1110100', 2) / 128}</b></bdi></p></${Ex}>
          ${S('In (c) the two zeros at the end of the fraction change nothing.', 'في المثال الأخير، الصفرين اللي في آخر الكسر ملهمش أي تأثير.')}
          <${Grow} />
          <${Talk} who="lens">${X('Lecture examples. Cover the answers and do them again.', 'دي أمثلة المحاضرة. غطي الإجابات وحلها تاني.')}</${Talk}>`),

        page(html`
          <${H1}>${t('From decimal: buy it with weights', 'من عشري: ادفع بالأوزان')}</${H1}>
          ${S('Think of the weights as banknotes, one of each (our analogy). Pay 150 with the <b>largest note that fits</b>, again and again.', 'تخيل إن الأوزان ورق فلوس، من كل فئة ورقة واحدة (تشبيه من عندنا). ادفع 150 بـ <b>أكبر ورقة تدخل</b>، وكرر.')}
          <${Code} lines=${['150 - 128 = 22', ' 22 -  16 =  6', '  6 -   4 =  2', '  2 -   2 =  0']} />
          <${Big}>${'150 = 128 + 16 + 4 + 2 = ' + B(150)}</${Big}>
          ${S('Used weight = 1, unused weight = 0. Now the question on the slide says: store it in a <b>2-byte register</b>. Two bytes are <b>16 bits</b>, so fill with zeros on the <b>left</b>:', 'وزن استخدمناه يبقى 1، ومستخدمناهوش يبقى 0. سؤال السلايد بيقول: خزنه في <b>register من 2 byte</b>، يعني <b>16 bits</b>، فنكمل أصفار على <b>الشمال</b>:')}
          <${Big}>${B(150, 16).replace(/(.{8})/, '$1 ')}</${Big}>
          <${Grow} />
          <${Hand} red=${true}>${t('Zeros on the right would change the value!', 'الأصفار على اليمين بتغيّر القيمة!')}</${Hand}>`, t('Decimal to binary', 'من عشري لـ binary')),

        fig('lo-scale', 'Put weights until it balances', 'حط أوزان لحد ما يتوازن'),

        page(html`
          <${H2}>${t('Or divide by 2 until nothing is left', 'أو اقسم على 2 لحد الصفر')}</${H2}>
          ${S('<b>Lecture example:</b> 615 in a 12-bit register.', '<b>مثال المحاضرة:</b> 615 في register من 12 bits.')}
          <${Code} lines=${(() => { const o = []; for (let v = 615; v > 0; v = v >> 1) o.push(`${String(v).padStart(3)} / 2 = ${String(v >> 1).padStart(3)}  r ${v % 2}${v === 615 ? '  LSB' : v === 1 ? '  MSB' : ''}`); return o; })()} />
          ${S(`Read the remainders <b>from the last to the first</b>: ${B(615)}. That is ${B(615).length} bits, so add two zeros on the left:`, `اقرا البواقي <b>من الآخر للأول</b>: ${L(B(615))}. دول ${B(615).length} bits، فزود صفرين على الشمال:`)}
          <${Big}>${g4(B(615, 12))}</${Big}>
          ${S('Check: 512 + 64 + 32 + 4 + 2 + 1 = 615.', 'التأكد: <bdi dir="ltr">512 + 64 + 32 + 4 + 2 + 1 = 615</bdi>.')}`),

        exam(['q0', /^615 is converted/], ['q1', /^The decimal number 150/]),

        page(html`
          <${H2}>${t('True or false? First, one costume', 'صح ولا غلط؟ وحّد اللبس الأول')}</${H2}>
          ${S('Change both sides to decimal, then compare. All six are from the slide.', 'حوّل الطرفين لعشري وبعدين قارن. الستة كلهم من السلايد.')}
          <${Sort} id="cmp" bins=${[['T', 'True'], ['F', 'False']]} items=${[['1001<sub>2</sub> &lt; 5<sub>10</sub>', 1], ['0111<sub>2</sub> = 111<sub>10</sub>', 1], ['1001<sub>2</sub> &gt; 1101<sub>2</sub>', 1], ['1011<sub>2</sub> = 11<sub>10</sub>', 0], ['0000<sub>2</sub> &lt; 0<sub>10</sub>', 1], ['10111<sub>2</sub> &lt; 25<sub>10</sub>', 0]]} />
          <${Reveal} id="cmpw" label=${t('Show both sides in decimal', 'ورّيني الطرفين بالعشري')}><${Big}>${'9 &lt; 5, 7 = 111, 9 &gt; 13<br/>11 = 11, 0 &lt; 0, 23 &lt; 25'}</${Big}></${Reveal}>`),

        exam(['q2', /^1001 *2? *&lt; 5|^10012 &lt; 510/], ['q3', /^101112 &lt; 2510/]),

        page(html`
          <${H2}>${t('The fraction: multiply by 2', 'الكسر: اضرب في 2')}</${H2}>
          ${S('Take the whole part (0 or 1) as the next bit, keep the rest, repeat. Read <b>from the first to the last</b>.', 'خد الجزء الصحيح (0 أو 1) وكمل بالباقي. والقراية هنا <b>من الأول للآخر</b>.')}
          <${Ex} t="50.75"><p><bdi dir="ltr">50 = ${B(50)}</bdi><br/><bdi dir="ltr">0.75 × 2 = 1.5 → 1, 0.5 × 2 = 1.0 → 1</bdi><br/><b><bdi dir="ltr">${B(50)}.11</bdi></b></p></${Ex}>
          <${Ex} t=${t('42.74, 5 bits after the point', 'الرقم <bdi dir="ltr">42.74</bdi> مع 5 bits بعد العلامة')} k=${true}><p><bdi dir="ltr">42 = ${B(42)}</bdi><br/>${(() => { const o = []; let f = 74; for (let i = 0; i < 5; i++) { const p = f * 2; o.push(html`<${React.Fragment} key=${i}><bdi dir="ltr">0.${f} × 2 = ${Math.floor(p / 100)}.${String(p % 100).padStart(2, '0')} → ${Math.floor(p / 100)}</bdi><br/></${React.Fragment}>`); f = p % 100; } return o; })()}<b><bdi dir="ltr">101010.10111</bdi></b></p></${Ex}>
          ${S('This fraction never ends, so we stop at 5 bits: the value is 42.71875. Rounding to the nearest would give 101010.11000 = 42.75 ‡; the step method gives the first one.', 'الكسر ده مش بينتهي فبنقف عند 5 bits، والقيمة <bdi dir="ltr">42.71875</bdi>. لو قربنا لأقرب قيمة تبقى <bdi dir="ltr">101010.11000</bdi> ‡، وطريقة الخطوات بتطلع الأولى.')}`),

        page(html`
          <${H1}>${t('Decimal to any base R', 'من عشري لأي base')}</${H1}>
          <${Two} a=${[t('Whole part', 'الجزء الصحيح'), t('<b>Divide</b> by R. Read the remainders <b>last to first</b>.', '<b>اقسم</b> على الـ base، واقرا البواقي <b>من الآخر للأول</b>.')]} b=${[t('Fraction', 'الكسر'), t('<b>Multiply</b> by R. Read the integers <b>first to last</b>.', '<b>اضرب</b> في الـ base، واقرا الأرقام الصحيحة <b>من الأول للآخر</b>.')]} />
          ${S('<b>Lecture example:</b> (745.853)<sub>10</sub> to octal.', '<b>مثال المحاضرة:</b> <bdi dir="ltr">745.853</bdi> لـ octal.')}
          <${TB} m=${true} cols="1fr 1.25fr" rows=${(() => { const o = [['÷ 8', '× 8']]; let w = 745, f = 853; for (let i = 0; i < 4; i++) { const p = f * 8; o.push([`${w}/8 = ${w >> 3} r <b>${w % 8}</b>`, `.${f}×8 = <b>${Math.floor(p / 1000)}</b>.${p % 1000}`]); w >>= 3; f = p % 1000; } return o; })()} />
          <${Big}>${'(1351.6645)<sub>8</sub>'}</${Big}>
          ${S('Check the whole part: 1 × 512 + 3 × 64 + 5 × 8 + 1 = 745. The fraction goes on; the slide stops at four digits.', 'التأكد: <bdi dir="ltr">512 + 192 + 40 + 1 = 745</bdi>. والكسر لسه مكمل، بس السلايد وقفت عند 4 أرقام.')}`, t('Decimal to any base', 'من عشري لأي base')),

        fig('lo-belts', 'Watch both columns fill up', 'اتفرج على العمودين وهم بيتملوا'),

        exam(['q11', /^50\.75 in binary/], ['q5', /^The octal equivalent of \(745/]),

        page(html`
          <${H1}>${t('Octal and hex: short names for bits', 'الـ octal والـ hex: أسماء مختصرة للـ bits')}</${H1}>
          ${S('Memory holds only 0 and 1. Most digital systems work with groups that are multiples of <b>four bits</b>, so hexadecimal is very convenient.', 'الـ memory فيها 0 و 1 بس. ومعظم الأنظمة بتشتغل بمجموعات من مضاعفات <b>4 bits</b>، فالـ hexadecimal مريح جدًا.')}
          <${Two} a=${['1 hex digit', '= <b>4 bits</b>']} b=${['1 octal digit', '= <b>3 bits</b>']} />
          <${TB} m=${true} head=${false} cols="repeat(4, 1fr)" rows=${[0, 1, 2, 3].map(r => [0, 4, 8, 12].map(c => `<b>${(r + c).toString(16).toUpperCase()}</b>&nbsp;${B(r + c, 4)}`))} />
          <${Ex} t=${t('(F0C)<sub>16</sub> in memory', 'الرقم <bdi dir="ltr">(F0C)<sub>16</sub></bdi> في الـ memory')}><p><bdi dir="ltr"><b>${[...'F0C'].map(d => B(parseInt(d, 16), 4)).join(' ')}</b></bdi><br/>${X('The 0 in the middle needs its four zeros.', 'الصفر اللي في النص لازم ياخد أربع أصفار.')}</p></${Ex}>
          <${Ex} t=${t('(756)<sub>8</sub> in memory', 'الرقم <bdi dir="ltr">(756)<sub>8</sub></bdi> في الـ memory')}><p><bdi dir="ltr"><b>${[...'756'].map(d => B(+d, 3)).join(' ')}</b></bdi></p></${Ex}>`, t('Octal and hexadecimal', 'الـ octal والـ hexadecimal')),

        page(html`
          <${H2}>${t('An IP address, undressed', 'الـ IP address على حقيقته')}</${H2}>
          ${S('<b>66.220.159.255</b> is four decimal numbers, each stored in <b>8 bits</b>.', 'العنوان <b><bdi dir="ltr">66.220.159.255</bdi></b> عبارة عن أربع أرقام عشرية، كل واحد في <b>8 bits</b>.')}
          <${TB} m=${true} cols="1fr 1.5fr .8fr" rows=${[['decimal', 'binary', 'hex']].concat([66, 220, 159, 255].map(v => [v, g4(B(v, 8)), v.toString(16).toUpperCase()]))} />
          <${Big}>${'42.DC.9F.FF'}</${Big}>
          ${S('How? Divide by 16: 220 = 13 × 16 + 12, so D then C. As one 32-bit number it is (42DC9FFF)<sub>16</sub> = <b>' + parseInt('42DC9FFF', 16).toLocaleString('en-US') + '</b>.', 'إزاي؟ اقسم على 16: <bdi dir="ltr">220 = 13 × 16 + 12</bdi> يعني D وبعدها C. ولو اعتبرناه رقم واحد من 32 bit يبقى <b><bdi dir="ltr">' + parseInt('42DC9FFF', 16).toLocaleString('en-US') + '</bdi></b>.')}
          <${Grow} />
          <${Talk} who="mem">${X('You see four numbers and three dots. I see 32 bits.', 'إنت شايف أربع أرقام وتلات نقط. أنا شايفة 32 bit.')}</${Talk}>`),

        page(html`
          <${H2}>${t('In and out of binary', 'دخول وخروج من الـ binary')}</${H2}>
          <${Ex} t=${t('To binary: replace each digit', 'لـ binary: بدّل كل رقم بالـ bits بتاعته')}><p><bdi dir="ltr">(271.A)<sub>16</sub></bdi><br/><bdi dir="ltr">= ${[...'271'].map(d => B(+d, 4)).join(' ')} . ${B(10, 4)}</bdi><br/><bdi dir="ltr">= <b>(${[...'271'].map(d => B(+d, 4)).join('')}.${B(10, 4)})<sub>2</sub></b></bdi></p></${Ex}>
          <${Ex} k=${true} t=${t('From binary: make groups', 'من binary: اعمل مجموعات')}><p>${X('Start <b>at the point</b>: go left for the whole part, right for the fraction. Groups of <b>3</b> for octal, <b>4</b> for hex. Complete the last group with zeros on its <b>outer</b> side.', 'ابدأ <b>من عند العلامة</b>: شمال للجزء الصحيح ويمين للكسر. مجموعات <b>3</b> للـ octal و <b>4</b> للـ hex. وكمّل آخر مجموعة بأصفار من <b>برة</b>.')}</p></${Ex}>
          <${Ex} t=${t('Lecture example', 'مثال المحاضرة')}><p><bdi dir="ltr">(0.011010101)<sub>2</sub> = 0 . 011 010 101</bdi><br/><bdi dir="ltr">= <b>(0.325)<sub>8</sub></b></bdi><br/>${X('The slide writes 0.3250: the same value.', 'السلايد كاتباها <bdi dir="ltr">0.3250</bdi> ونفس القيمة.')}</p></${Ex}>`),

        fig('lo-cut', 'Cut from the point, then cut wrong on purpose', 'قسّم من عند العلامة، وبعدين غلّط بمزاجك'),

        exam(['q4', /^How is \(756\)8 represented/], ['q6', /^The binary equivalent of \(271/]),

        exam(['q7', /^The octal equivalent of \(0\.011/], ['q29', /101100111001010100001/]),

        page(html`
          <${H2}>${t('Octal to hex: change trains at Binary', 'من octal لـ hex: غيّر في محطة الـ binary')}</${H2}>
          ${S('Octal cuts by 3, hex cuts by 4. So open the digits into bits, then cut <b>again</b>.', 'الـ octal بيقسم تلاتات والـ hex أربعات. يبقى افتح الأرقام لـ bits، وقسّم <b>من جديد</b>.')}
          <${Code} lines=${['(756)8', '= 111 101 110', '= 1 1110 1110', '= 0001 1110 1110', '= (1EE)16', 'both = ' + parseInt('1EE', 16)]} />
          <${Box} kind="pencil">${S('Your turn (ours): (3A7)<sub>16</sub> to octal.', 'دورك (من عندنا): حوّل <bdi dir="ltr">(3A7)<sub>16</sub></bdi> لـ octal.')}<${Reveal} id="r3a7"><${Code} lines=${['0011 1010 0111', '001 110 100 111', '= (' + parseInt('3A7', 16).toString(8) + ')8']} /></${Reveal}></${Box}>
          <${Grow} />
          <${Hand}>${t('Count first: 21 bits = 7 octal digits. Any other length is out.', 'عد الأول: 21 bit يعني 7 أرقام octal. أي طول تاني اشطبه.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Adding with two digits', 'الجمع برقمين بس')}</${H1}>
          ${S('0 + 0 = 0, 0 + 1 = 1, 1 + 0 = 1, and 1 + 1 = <b>10</b>: write 0, carry 1. The carry goes into the next column, so a column can have <b>three</b> bits.', 'القواعد سهلة: واحد زائد واحد يساوي <b><bdi dir="ltr">10</bdi></b>، يعني اكتب 0 وشيل 1. والـ carry بيدخل على العمود اللي بعده، فالعمود ممكن يبقى فيه <b>تلات</b> bits.')}
          <${TB} m=${true} cols="1.2fr .7fr .7fr .8fr 1.2fr" rows=${[['carry in', 'A', 'B', 'sum', 'carry out']].concat([0, 1, 2, 3, 4, 5, 6, 7].map(v => { const c = v >> 2, a = v >> 1 & 1, b = v & 1, s = a + b + c; return [c, a, b, s % 2, s >> 1]; }))} />
          ${S('The last row is the one to remember: 1 + 1 + 1 = <b>11</b>, sum 1 and carry 1.', 'آخر صف هو المهم: <bdi dir="ltr">1 + 1 + 1 = <b>11</b></bdi>، يعني اكتب 1 وشيل 1.')}
          <${Hand}>${t('Keep this table. It comes back as a circuit later.', 'احفظ الجدول ده، هيرجعلك بعدين على شكل دايرة.')}</${Hand}>`, t('Binary arithmetic', 'الحساب الـ binary')),

        page(html`
          <${H2}>${X('11 + 7, bit by bit', 'جمع <bdi dir="ltr">11 + 7</bdi> عمود عمود')}</${H2}>
          <${Code} lines=${[' 1111    carries', '  1011   11', '+ 0111    7', '-------', ' ' + B(18) + '   18']} />
          <${OL} items=${A ? ['أول عمود من اليمين: <bdi dir="ltr">1 + 1 = 10</bdi>، اكتب 0 وشيل 1.', 'تاني عمود: <bdi dir="ltr">1 + 1 + 1 = 11</bdi>، اكتب 1 وشيل 1.', 'تالت عمود: <bdi dir="ltr">0 + 1 + 1 = 10</bdi>، اكتب 0 وشيل 1.', 'رابع عمود: <bdi dir="ltr">1 + 0 + 1 = 10</bdi>، اكتب 0، والـ 1 تنزل.'] : ['Right column: 1 + 1 = 10, write 0, carry 1.', 'Next: 1 + 1 + 1 = 11, write 1, carry 1.', 'Next: 0 + 1 + 1 = 10, write 0, carry 1.', 'Last: 1 + 0 + 1 = 10, write 0, and the carry comes down.']} />
          <${Box} kind="watch">${S('The slide\'s picture prints "0 + 1 = 0", "1 + 0 = 0" and "1 + 1 + 1 = 10". The columns beside them are right: the results must be <b>1, 1 and 11</b> ‡.', 'صورة السلايد كاتبة <bdi dir="ltr">0 + 1 = 0</bdi> و <bdi dir="ltr">1 + 0 = 0</bdi> و <bdi dir="ltr">1 + 1 + 1 = 10</bdi>. الأعمدة اللي جنبهم صح، والمفروض <b>1 و 1 و <bdi dir="ltr">11</bdi></b> ‡.')}</${Box}>
          <${Grow} />
          <${Hand}>${t('Always check with decimal at the end.', 'دايمًا اتأكد بالعشري في الآخر.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Subtracting: ask your neighbour', 'الطرح: استلف من جارك')}</${H2}>
          <${TB} m=${true} cols="1fr 1.6fr" rows=${[['column', 'result'], ['0 − 0', '0'], ['1 − 0', '1'], ['1 − 1', '0'], ['0 − 1', '1, borrow 1']]} />
          ${S('A borrowed 1 comes from the next more significant bit. In the column that takes it, it is worth <b>2</b>: 10 − 1 = 1.', 'الـ 1 المستلف بييجي من الـ bit اللي على الشمال، وقيمته في العمود اللي أخده <b>2</b>: يعني <bdi dir="ltr">10 − 1 = 1</bdi>.')}
          <${Code} lines=${['  10101    21', '- 00111   - 7', '-------   ---', '  ' + B(14, 5) + '    14']} />
          ${S('Right to left: 1 − 1 = 0. Then three borrows in a row: 1, 1, 1. The last 1 already lent its value, so 0 − 0 = 0.', 'من اليمين: <bdi dir="ltr">1 − 1 = 0</bdi>. بعدها تلات استلافات ورا بعض بيطلعوا 1 و 1 و 1. وآخر 1 كان مسلّف خلاص، فيبقى <bdi dir="ltr">0 − 0 = 0</bdi>.')}`),

        fig('lo-columns', 'Every column, every carry, every borrow', 'كل عمود وكل carry وكل borrow'),

        page(html`
          <${H1}>${t('Where do we put the minus?', 'نحط علامة الناقص فين؟')}</${H1}>
          ${S('Digital systems must handle <b>positive and negative</b> numbers. A signed number has two pieces of information: the <b>sign</b>, and the <b>magnitude</b> (the value).', 'الأنظمة الرقمية لازم تتعامل مع <b>الموجب والسالب</b>. والرقم بالإشارة فيه معلومتين: <b>sign</b> يعني الإشارة، و <b>magnitude</b> يعني القيمة.')}
          <${OL} items=${A ? ['طريقة <b>sign-magnitude</b>: أقل واحدة مستخدمة.', 'طريقة <b>1\'s complement</b>.', 'طريقة <b>2\'s complement</b>: الأهم.'] : ['<b>Sign-magnitude</b>: the least used.', '<b>1\'s complement</b>.', '<b>2\'s complement</b>: the most important.']} />
          <${Def}>${X('<b>Sign-magnitude:</b> the <b>leftmost</b> bit is the sign bit (0 positive, 1 negative). The remaining bits are the magnitude.', 'طريقة <b>sign-magnitude</b>: أول bit على <b>الشمال</b> هو الإشارة (0 موجب و 1 سالب)، والباقي هو القيمة.')}</${Def}>
          <${Ex} t=${t('53 in 8 bits', 'الرقم 53 في 8 bits')}><p><bdi dir="ltr">+53 = <b>0</b> ${B(53, 7)}</bdi><br/><bdi dir="ltr">−53 = <b>1</b> ${B(53, 7)}</bdi><br/>${X('Same magnitude bits. Only the sign bit changes.', 'نفس bits القيمة، والإشارة بس هي اللي اتغيرت.')}</p></${Ex}>`, t('Signed numbers', 'الأرقام بالإشارة')),

        page(html`
          <${H2}>${t('How far can 4 bits go?', 'الـ 4 bits توصل لحد فين؟')}</${H2}>
          <${Two} a=${[t('Unsigned', 'من غير إشارة'), t('0 to 15<br/>(0 to F)', 'من 0 لـ 15<br/>يعني من 0 لـ F')]} b=${[t('Sign-magnitude', 'بالإشارة'), t('1 sign bit + 3 bits:<br/><b>−7 to +7</b>', 'إشارة و 3 bits:<br/>من <bdi dir="ltr">−7</bdi> لـ <bdi dir="ltr">+7</bdi>')]} />
          <${Big}>${'−(2<sup>n−1</sup> − 1)<br/>to<br/>+(2<sup>n−1</sup> − 1)'}</${Big}>
          <${Box} kind="watch">${S('The slide writes the lower limit as −2<sup>(4−1)</sup> − 1. Without the brackets that is −9. Its last line, −7 to +7, is the right one ‡.', 'السلايد كاتب الحد الأدنى <bdi dir="ltr">−2<sup>(4−1)</sup> − 1</bdi> من غير أقواس، وده يطلع <bdi dir="ltr">−9</bdi>. السطر الأخير فيها هو الصح: من <bdi dir="ltr">−7</bdi> لـ <bdi dir="ltr">+7</bdi> ‡.')}</${Box}>
          <${Box} kind="brain">${S('In sign-magnitude, what is 1000? And what is 0000? See the problem?', 'في الـ sign-magnitude، الـ <bdi dir="ltr">1000</bdi> بكام؟ والـ <bdi dir="ltr">0000</bdi> بكام؟ شايف المشكلة؟')}<${Reveal} id="z2">${S('−0 and +0: <b>two zeros</b> ‡.', 'واحد <bdi dir="ltr">−0</bdi> والتاني <bdi dir="ltr">+0</bdi>، يعني <b>صفرين</b> ‡.')}</${Reveal}></${Box}>`),

        page(html`
          <${H1}>${t('Flip. Then flip and add 1.', 'اقلب. وبعدين اقلب وزود 1.')}</${H1}>
          <${Def}>${X('<b>1\'s complement:</b> change all 0s to 1s and all 1s to 0s.', 'الـ <b>1\'s complement</b>: كل 0 يبقى 1، وكل 1 يبقى 0.')}</${Def}>
          <${Def}>${X('<b>2\'s complement:</b> add 1 to the LSB of the 1\'s complement.', 'الـ <b>2\'s complement</b>: زود 1 على آخر bit في الـ 1\'s complement.')}</${Def}>
          <${Code} lines=${['number  ' + B(202, 8), "1's     " + B(255 - 202, 8), "2's     " + B(-202, 8)]} />
          <${Ex} k=${true} t=${t('Shortcut ‡', 'طريقة سريعة ‡')}><p>${X('From the right, copy up to and including the <b>first 1</b>. Invert the rest.', 'من اليمين انقل زي ما هو لحد <b>أول 1</b> وهو معاك، وبعدها اقلب الباقي.')}<br/><bdi dir="ltr">110001 <b>100</b> → 001110 <b>100</b></bdi></p></${Ex}>
          <${Hand} red=${true}>${t('A positive number is never changed. Complement only the negative.', 'الموجب بيفضل زي ما هو. السالب بس هو اللي بيتقلب.')}</${Hand}>`, t('Complements', 'الـ complements')),

        exam(['q25', /1100 is 0101/], ['q26', /^The right most bit/]),

        exam(['q24', /complement of 11001101/], ['q30', /complement of 110001100/]),

        page(html`
          <${H2}>${t('Write a negative, read a negative', 'اكتب سالب واقرا سالب')}</${H2}>
          <${Ex} t=${t('Write −6 in 4 bits', 'اكتب <bdi dir="ltr">−6</bdi> في 4 bits')}><p>${X('Write <b>+6</b> in the full number of bits, then take the 2\'s complement.', 'اكتب <b><bdi dir="ltr">+6</bdi></b> بعدد الـ bits كله، وبعدين هات الـ 2\'s complement.')}<br/><bdi dir="ltr">${B(6, 4)} → ${B(9, 4)} → <b>${B(-6, 4)}</b></bdi></p></${Ex}>
          ${S('Exam 2024/25 asked exactly this. (The paper printed 1010 three times among the choices, so it is not a question to tap here.)', 'امتحان 2024/25 سأل السؤال ده بالظبط. (الورقة طابعة <bdi dir="ltr">1010</bdi> تلات مرات في الاختيارات، عشان كده مش حاطينه تدوس عليه.)')}
          <${Ex} t=${t('Read 11101011', 'اقرا <bdi dir="ltr">11101011</bdi>')}><p>${X('Sign bit 1: it is negative. Its 2\'s complement gives the size.', 'الإشارة 1 يعني سالب. والـ 2\'s complement بتاعه هو القيمة.')}<br/><bdi dir="ltr">${B(0b00010100, 8)} + 1 = ${B(21, 8)} = 21</bdi><br/>${X('So it is <b>−21</b>.', 'يبقى الرقم <b><bdi dir="ltr">−21</bdi></b>.')}</p></${Ex}>
          <${Grow} />
          <${Hand}>${t('Complement twice and you are home again.', 'اعمل complement مرتين ترجع لنفس الرقم.')}</${Hand}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Set the bits', 'ظبّط الـ bits')}>${S('Six small jobs. The numbers are ours, except −20.', 'ست مهمات صغيرة. الأرقام من عندنا ما عدا <bdi dir="ltr">−20</bdi>.')}</${Box}>
          <${Drill} id="dr" items=${[
            { q: ['1\'s complement of ' + B(0b10110010, 8), 'هات الـ 1\'s complement لـ ' + L(B(0b10110010, 8))], a: B(255 - 0b10110010, 8), why: ['Every bit is flipped.', 'كل bit اتقلب.'] },
            { q: ['2\'s complement of ' + B(0b01101000, 8), 'هات الـ 2\'s complement لـ ' + L(B(0b01101000, 8))], a: B(-0b01101000, 8), why: ['Copy 1000, invert 0110.', 'انقل <bdi dir="ltr">1000</bdi> واقلب <bdi dir="ltr">0110</bdi>.'] },
            { q: ['−20 in sign-magnitude, 8 bits', 'اكتب <bdi dir="ltr">−20</bdi> بالـ sign-magnitude في 8 bits'], a: '1' + B(20, 7), why: ['Sign 1, then 20 in 7 bits.', 'الإشارة 1 وبعدها 20 في 7 bits.'] },
            { q: ['−20 in 1\'s complement, 8 bits', 'اكتب <bdi dir="ltr">−20</bdi> بالـ 1\'s complement في 8 bits'], a: B(255 - 20, 8), why: ['+20 = ' + B(20, 8) + ', inverted.', 'اقلب ' + L('+20 = ' + B(20, 8))] },
            { q: ['−20 in 2\'s complement, 8 bits', 'اكتب <bdi dir="ltr">−20</bdi> بالـ 2\'s complement في 8 bits'], a: B(-20, 8), why: ['One more than the 1\'s complement.', 'زيادة 1 عن الـ 1\'s complement.'] },
            { q: ['+5 in 2\'s complement, 4 bits (careful!)', 'اكتب <bdi dir="ltr">+5</bdi> بالـ 2\'s complement في 4 bits، وخد بالك!'], a: B(5, 4), why: ['Positive: written as it is.', 'موجب، فبيتكتب زي ما هو.'] }
          ]} />`),

        fig('lo-ring', 'Sixteen codes, four ways to read them', '16 كود وأربع طرق لقرايتهم'),

        page(html`
          <${H2}>${t('The three forms side by side', 'التلات طرق جنب بعض')}</${H2}>
          <${TB} m=${true} cols=".8fr 1.2fr 1fr 1fr" rows=${[['', 'sign-mag.', "1's", "2's"]].concat([7, 6, 1, 0, '−0', -1, -6, -7, -8].map(v => v === '−0' ? ['−0', '1000', '1111', '(none)'] : v === -8 ? ['−8', '(none)', '(none)', B(-8, 4)] : v < 0 ? ['−' + -v, '1' + B(-v, 3), B(15 + v, 4), B(v, 4)] : ['+' + v, B(v, 4), B(v, 4), B(v, 4)]))} />
          ${S('Range of n bits in <b>2\'s complement</b> ‡: −2<sup>n−1</sup> to +(2<sup>n−1</sup> − 1).', 'مدى الـ n bits في الـ <b>2\'s complement</b> ‡: من <bdi dir="ltr">−2<sup>n−1</sup></bdi> لـ <bdi dir="ltr">+(2<sup>n−1</sup> − 1)</bdi>.')}
          <${TB} m=${true} head=${false} cols="1fr 2fr" rows=${[4, 8].map(n => [n + ' bits', `−${2 ** (n - 1)} to +${2 ** (n - 1) - 1}`])} />
          <${Hand}>${X("Only 2's complement has one zero. The spare code became −8.", 'الـ 2\'s complement فيه صفر واحد بس، والكود الفاضي بقى سالب 8.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Subtract by adding', 'اطرح بالجمع')}</${H1}>
          <${Big}>A − B = A + (−B)</${Big}>
          <${OL} items=${A ? ['اكتب الرقمين في <b>8 bits</b>.', 'هات الـ 2\'s complement للرقم <b>السالب بس</b>.', 'اجمع.', '<b>ارمي الـ carry</b> اللي طالع من الـ bit الثامن.', 'شوف الإشارة: لو 0 يبقى موجب واقراه. ولو 1 يبقى سالب، وهات الـ 2\'s complement بتاعه عشان تعرف قيمته.'] : ['Write both numbers in <b>8 bits</b>.', 'Take the 2\'s complement of the <b>negative</b> number only.', 'Add.', '<b>Discard the carry</b> out of the 8th bit.', 'Sign bit 0: positive, read it. Sign bit 1: negative, take its 2\'s complement to read the size.']} />
          <${Code} lines=${['   ' + B(26, 8) + '   (+26)', ' + ' + B(-13, 8) + '   (-13)', ' ----------', ' 1 ' + B(13, 8) + '   (+13)', ' ^ discard']} />
          <${Hand}>${t('One machine is enough: an adder.', 'آلة واحدة تكفي: آلة جمع.')}</${Hand}>`, t('Subtraction in 8 bits', 'الطرح في 8 bits')),

        page(html`
          <${H2}>${t('When the answer is negative', 'لما الناتج يطلع سالب')}</${H2}>
          ${S('<b>(b) 29 − 36.</b> 36 is ' + B(36, 8) + ', so −36 is ' + B(-36, 8) + '.', 'مثال <b><bdi dir="ltr">29 − 36</bdi></b>: الـ 36 هي ' + L(B(36, 8)) + '، يبقى السالب ' + L(B(-36, 8)) + '.')}
          <${Code} lines=${['   ' + B(29, 8) + '   (+29)', ' + ' + B(-36, 8) + '   (-36)', ' ----------', '   ' + B(-7, 8) + '   (-7)']} />
          ${S('Sign bit 1. Its 2\'s complement is ' + B(7, 8) + ' = 7, so <b>−7</b>.', 'الإشارة 1، والـ 2\'s complement ' + L(B(7, 8) + ' = 7') + '، يبقى <b><bdi dir="ltr">−7</bdi></b>.')}
          ${S('<b>(c) 18 − 19.</b> 19 is ' + B(19, 8) + ', so −19 is ' + B(-19, 8) + '.', 'مثال <b><bdi dir="ltr">18 − 19</bdi></b>: الـ 19 هي ' + L(B(19, 8)) + '، يبقى السالب ' + L(B(-19, 8)) + '.')}
          <${Code} lines=${['   ' + B(18, 8) + '   (+18)', ' + ' + B(-19, 8) + '   (-19)', ' ----------', '   ' + B(-1, 8) + '   (-1)']} />
          <${Hand}>${t('All ones is always −1.', 'كله وحايد يعني دايمًا سالب 1.')}</${Hand}>`),

        fig('lo-sub8', 'Step by step, as on the exam paper', 'خطوة خطوة زي ورقة الامتحان'),

        exam(['q8', /^10101 − 00111/], ['q9', /^29 − 36 in 8 bits/]),

        exam(['q10', /^In the sum 26/], ['q27', /four of which are alphabetic/]),

        page(html`
          <${Box} kind="exam" title=${t('Midterm 2022/23, Question 2', 'ميدتيرم 2022/23، السؤال 2')}>${S('Convert to binary, then add in 2\'s complement form.', 'حوّل لـ binary، وبعدين اجمع بالـ 2\'s complement.')}
            <${Big}>Form A: −46 and 25</${Big}><${Gap} h=${5} /><${Reveal} id="mA"><${Code} lines=${['46   =   ' + B(46, 8), '-46  =   ' + B(-46, 8), '25   = + ' + B(25, 8), '       ----------', '         ' + B(-21, 8) + ' = -21']} /></${Reveal}>
            <${Gap} h=${8} /><${Big}>Form B: −92 and 35</${Big}><${Gap} h=${5} /><${Reveal} id="mB"><${Code} lines=${['92   =   ' + B(92, 8), '-92  =   ' + B(-92, 8), '35   = + ' + B(35, 8), '       ----------', '         ' + B(-57, 8) + ' = -57']} /></${Reveal}></${Box}>
          ${S('Show every line: the positive form, the complement, the sum, and the reading of the result.', 'اكتب كل السطور: الموجب، والـ complement، والمجموع، وقراية الناتج.')}`),

        page(html`
          <${H2}>${t('Overflow: the odometer lies ‡', 'الـ overflow: العداد بيكدب ‡')}</${H2}>
          <${Code} lines=${['   ' + B(100, 8) + '   (+100)', ' + ' + B(50, 8) + '   (+50)', ' ----------', '   ' + B(150, 8) + '   (-106 ?!)']} />
          ${S('Two positives gave a <b>negative</b>. The true answer, +150, is above +127, the largest value of 8 bits.', 'موجبين جمعناهم طلعوا <b>سالب</b>! الناتج الحقيقي 150 أكبر من 127، وده أكبر رقم في 8 bits.')}
          <${Def}>${X('<b>Overflow:</b> two numbers of the <b>same</b> sign give a result of the <b>other</b> sign. The answer does not fit in the bits.', 'الـ <b>overflow</b>: رقمين <b>نفس الإشارة</b> وطلع الناتج بالإشارة <b>العكس</b>. يعني الناتج مش داخل في عدد الـ bits.')}</${Def}>
          <${Dumb} qa=${A ? [['طب الـ carry اللي بنرميه مش overflow؟', 'لأ. في <bdi dir="ltr">26 − 13</bdi> رمينا الـ carry والناتج صح. بص على الإشارات، مش على الـ carry.']] : [['Is the carry we discard an overflow?', 'No. In 26 − 13 we discard a carry and the answer is right. Look at the signs, not at the carry.']]} />`),

        page(html`
          <${H1}>${t('BCD: one digit at a time', 'الـ BCD: كل خانة لوحدها')}</${H1}>
          <${Def}>${X('<b>Binary Coded Decimal:</b> code <b>each decimal digit separately</b> by a 4-bit group, from 0000 for zero to 1001 for nine.', 'الـ <b>Binary Coded Decimal</b>: كل خانة عشرية بتتكود <b>لوحدها</b> في 4 bits، من <bdi dir="ltr">0000</bdi> للصفر لحد <bdi dir="ltr">1001</bdi> للتسعة.')}</${Def}>
          <${TB} m=${true} cols=".6fr 1fr .6fr 1fr" rows=${[['digit', 'BCD', 'digit', 'BCD']].concat([0, 1, 2, 3, 4].map(d => [d, B(d, 4), `<b>${d + 5}</b>`, B(d + 5, 4)]))} />
          ${S('The weights are <b>8, 4, 2, 1</b>, so it is a <b>weighted code</b>, called the <b>8421 code</b>. From 10 on you need two groups: 10 = 0001 0000, 11 = 0001 0001, 12 = 0001 0010.', 'الأوزان <b>8 و 4 و 2 و 1</b>، فهو <b>weighted code</b> واسمه <b>8421 code</b>. ومن 10 وطالع محتاج مجموعتين، زي <bdi dir="ltr">12 = 0001 0010</bdi>.')}
          <${TB} m=${true} head=${false} cols=".6fr 2fr" rows=${[357, 85, 572, 8579].map(v => [v, [...String(v)].map(d => B(+d, 4)).join(' ')])} />`, t('BCD code', 'كود الـ BCD')),

        page(html`
          <${H2}>${t('BCD is not binary', 'الـ BCD مش هو الـ binary')}</${H2}>
          <${TB} m=${true} cols=".5fr 1fr 1.2fr" rows=${[['', 'binary', 'BCD']].concat([12, 85].map(v => [v, B(v), [...String(v)].map(d => B(+d, 4)).join(' ')]))} />
          <${Two} a=${[t('Advantages', 'المميزات'), t('Easy conversion between decimal and binary form. Many important applications, especially <b>digital displays</b>.', 'تحويل سهل بين العشري والـ binary. وتطبيقات مهمة كتير، خصوصًا <b>الشاشات الرقمية</b>.')]} b=${[t('Disadvantage', 'العيب'), t('<b>Wasteful</b>: the states between 1010 (10) and 1111 (15) are not used.', '<b>مضيّع</b>: الأكواد من <bdi dir="ltr">1010</bdi> لحد <bdi dir="ltr">1111</bdi> مش مستخدمة.')]} />
          <${Box} kind="watch">${S('Six codes are invalid: 1010, 1011, 1100, 1101, 1110, 1111. An option with one of them can be crossed out at once.', 'فيه 6 أكواد غلط: كل اللي أكبر من <bdi dir="ltr">1001</bdi>. أي اختيار فيه واحد منهم اشطبه فورًا.')}</${Box}>`),

        page(html`
          <${Box} kind="exam">${mq('q18', /single decimal digit in BCD/)}</${Box}>
          <${Box} kind="pencil">${S('Exam 2024/25: the BCD representation of 37?', 'امتحان 2024/25: كود الـ BCD للرقم 37؟')}<${Reveal} id="b37">${S('<b>0011 0111</b>. (The paper printed the right choice twice.)', 'الكود <b><bdi dir="ltr">0011 0111</bdi></b>. (والورقة طابعة الاختيار الصح مرتين.)')}</${Reveal}></${Box}>`),

        exam(['q19', /decimal number 795/], ['q12', /^The BCD code of 572/]),

        page(html`
          <${H1}>${t('Adding in BCD: the magic 6 ‡', 'الجمع في الـ BCD: الستة السحرية ‡')}</${H1}>
          ${S('Not on the slides, but a <b>written question in both first-term 2022/23 finals</b>. Add the groups from right to left:', 'مش في السلايدات، بس جه <b>سؤال مقالي في ورقتين فاينل 2022/23 ترم أول</b>. اجمع المجموعات من اليمين للشمال:')}
          <${Two} a=${[t('Keep it', 'سيبها'), t('The sum is <b>9 or less</b> and no carry came out.', 'المجموع <b>9 أو أقل</b> ومفيش carry طلع.')]} b=${[t('Add 0110', 'زود <bdi dir="ltr">0110</bdi>'), t('The sum is <b>greater than 9</b>, or a <b>carry</b> came out. Pass 1 to the next group.', 'المجموع <b>أكبر من 9</b>، أو طلع <b>carry</b>. وشيل 1 للمجموعة اللي بعدها.')]} />
          <${Box} kind="brain">${S('Why 6, and not 5 or 7?', 'اشمعنى 6؟ مش 5 ولا 7؟')}<${Reveal} id="six">${S('Four bits count to 15, but BCD stops at 9. The <b>six</b> codes 1010 to 1111 are unused. Adding 6 jumps over them ‡.', 'الـ 4 bits بتعد لحد 15، والـ BCD بيقف عند 9. فيه <b>6</b> أكواد فاضية، فبنزود 6 عشان ننط من فوقهم ‡.')}</${Reveal}></${Box}>
          <${Grow} />
          <${Hand} red=${true}>${t('Write the 0110 line: the correction is the point of the question.', 'اكتب سطر الـ 0110، لأن التصحيح هو لب السؤال.')}</${Hand}>`, t('BCD addition', 'جمع الـ BCD')),

        page(html`
          <${Box} kind="exam" title=${t('Exam 2022/23 first term: 65 + 58', 'امتحان 2022/23 ترم أول: جمع 65 و 58')}>
            <${Code} lines=${['  0110 0101    65', '+ 0101 1000    58', '-----------', '  1011 1101    both > 9', '+ 0110 0110    add 6', '-----------', '1 0010 0011    = 123']} />
            <${Gap} h=${6} />
            ${S('<b>Right group:</b> 5 + 8 = 13 = 1101. Add 0110: 1 0011. Write 0011, carry 1.', '<b>المجموعة اليمين:</b> المجموع 13 يعني <bdi dir="ltr">1101</bdi>. زود <bdi dir="ltr">0110</bdi> يبقى <bdi dir="ltr">1 0011</bdi>. اكتب <bdi dir="ltr">0011</bdi> وشيل 1.')}
            ${S('<b>Left group:</b> 6 + 5 = 11 = 1011. Add 0110 and the carry: 1 0010.', '<b>المجموعة الشمال:</b> المجموع 11 يعني <bdi dir="ltr">1011</bdi>. زود <bdi dir="ltr">0110</bdi> والـ carry يبقى <bdi dir="ltr">1 0010</bdi>.')}
          </${Box}>
          <${Big}>0001 0010 0011 = ${65 + 58}</${Big}>
          <${Grow} />
          <${Hand}>${t('The last carry is a digit too: write it as 0001.', 'آخر carry خانة كمان: اكتبه 0001.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Three more faces of it', 'تلات أشكال كمان')}</${H2}>
          <${Ex} t=${t('No correction. Exam: 113 + 101', 'من غير تصحيح. امتحان: <bdi dir="ltr">113 + 101</bdi>')}><p><bdi dir="ltr">0001 0001 0011 + 0001 0000 0001</bdi><br/><bdi dir="ltr">= <b>0010 0001 0100 = ${113 + 101}</b></bdi><br/>${X('Every group is 9 or less.', 'كل المجموعات 9 أو أقل.')}</p></${Ex}>
          <${Ex} k=${true} t=${t('The hidden case: 29 + 18', 'الحالة المستخبية: <bdi dir="ltr">29 + 18</bdi>')}><p>${X('Right group: 1001 + 1000 = <b>1</b> 0001. The four bits look valid, but a <b>carry came out</b>. Add 0110: 0111, carry 1.', 'اليمين: <bdi dir="ltr">1001 + 1000 = <b>1</b> 0001</bdi>. شكلها سليمة، بس <b>طلع carry</b>. زود <bdi dir="ltr">0110</bdi> تبقى <bdi dir="ltr">0111</bdi> وشيل 1.')}<br/><bdi dir="ltr"><b>0100 0111 = ${29 + 18}</b></bdi></p></${Ex}>
          <${Ex} t=${t('One correction: 47 + 35', 'تصحيح واحد: <bdi dir="ltr">47 + 35</bdi>')}><p><bdi dir="ltr">0111 + 0101 = 1100, + 0110 = 1 0010</bdi><br/><bdi dir="ltr">0100 + 0011 + 1 = 1000</bdi><br/><bdi dir="ltr"><b>1000 0010 = ${47 + 35}</b></bdi></p></${Ex}>
          <${Hand}>${t('Always check with the decimal sum.', 'دايمًا اتأكد بالجمع العشري.')}</${Hand}>`),

        fig('lo-bcdadd', 'Group by group, with the 6 ‡', 'مجموعة مجموعة، ومعاهم الـ 6 ‡'),

        page(html`
          <${H1}>${t('The parity bit: a cheap guard', 'الـ parity bit: حارس رخيص')}</${H1}>
          ${S('Bits can change on the way. Many systems attach one extra bit for bit <b>error detection</b>.', 'الـ bits ممكن تتغير في الطريق. فأنظمة كتير بتزود bit واحد عشان <b>تكتشف الخطأ</b>.')}
          <${Two} a=${[t('Even parity', 'نوع even'), t('The total number of 1s, with the parity bit, is always <b>even</b>.', 'عدد الوحايد كله بالـ parity bit دايمًا <b>زوجي</b>.')]} b=${[t('Odd parity', 'نوع odd'), t('The total number of 1s, with the parity bit, is always <b>odd</b>.', 'عدد الوحايد كله بالـ parity bit دايمًا <b>فردي</b>.')]} />
          <${Ex} k=${true} t=${t('One group, two guards', 'مجموعة واحدة وحارسين')}><p>${X('0111 has three 1s. Even parity adds <b>1</b> (four 1s). Odd parity adds <b>0</b> (still three).', 'المجموعة <bdi dir="ltr">0111</bdi> فيها 3 وحايد. الـ even يزود <b>1</b> فيبقوا أربعة، والـ odd يزود <b>0</b> فيفضلوا تلاتة.')}</p></${Ex}>
          ${S('It can stand at the <b>beginning or the end</b> of the code. One system uses even <b>or</b> odd, <b>not both</b>.', 'مكانه في <b>أول الكود أو آخره</b>. والنظام بيستخدم even <b>أو</b> odd، <b>مش الاتنين</b>.')}
          <${Grow} />
          <${Talk} who="lens">${X('I only count. I never read the message.', 'أنا بعد بس. عمري ما بقرا الرسالة.')}</${Talk}>`, t('Parity', 'الـ parity')),

        page(html`
          <${H2}>${t('The parity bit of every BCD digit', 'الـ parity bit لكل خانة BCD')}</${H2}>
          <${TB} m=${true} cols=".6fr 1fr 1fr 1fr" rows=${[['digit', 'BCD', 'even P', 'odd P']].concat([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(d => { const p = [...B(d, 4)].filter(x => x === '1').length % 2; return [d, B(d, 4), p, 1 - p]; }))} />
          ${S('The two columns are always opposite. Count the 1s of the BCD code: odd count, even P = 1.', 'العمودين دايمًا عكس بعض. عد الوحايد في كود الـ BCD: لو فردي يبقى even P بـ 1.')}
          <${Hand}>${t('Cover the last two columns and fill them yourself.', 'غطي آخر عمودين واملاهم بنفسك.')}</${Hand}>`),

        page(html`
          <${H2}>${t('What the guard sees, and what he misses', 'الحارس بيشوف إيه ويفوته إيه')}</${H2}>
          ${S('<b>The receiver counts the 1s.</b> Even system: an odd count means an error has occurred. Odd system: an even count means an error.', '<b>المستقبل بيعد الوحايد.</b> في نظام even لو العدد فردي يبقى حصل خطأ. وفي نظام odd لو العدد زوجي يبقى حصل خطأ.')}
          <${TB} m=${true} cols="1fr 1fr 1.1fr" rows=${[['sent (odd)', 'received', 'result'], ['10011', '10<b>0</b>01', 'two 1s: caught'], ['10011', '10<b>1</b>0<b>1</b>', 'three 1s: missed']]} />
          <${Def}>${X('The parity bit provides for the detection of a <b>single bit error only</b> and cannot check for two errors in a group.', 'الـ parity bit بيكتشف <b>خطأ في bit واحد بس</b>، ومبيكتشفش خطأين في نفس المجموعة.')}</${Def}>
          ${S('More exactly (same slide): it detects an <b>odd number</b> of errors, not an even number. It does not say <b>which</b> bit is wrong, so it cannot correct ‡.', 'وبدقة أكتر من نفس السلايد: بيكتشف <b>عدد فردي</b> من الأخطاء، ومش بيكتشف الزوجي. ومش بيقول <b>أنهي</b> bit الغلط، فمش بيصلح ‡.')}
          <${Hand}>${t('Two thieves together walk past him.', 'لو حراميين مع بعض هيعدوا من قدامه.')}</${Hand}>`),

        fig('lo-parity', 'Spoil a bit. Then spoil two.', 'اخرب bit. وبعدين اخرب اتنين.'),

        page(html`
          <${Box} kind="pencil" title=${t('Lecture example 1: even parity bit?', 'مثال المحاضرة 1: الـ even parity bit بكام؟')}>${S('Count the 1s. Even count: 0. Odd count: 1.', 'عد الوحايد. لو العدد زوجي حط 0، ولو فردي حط 1.')}</${Box}>
          <${Sort} id="ev" bins=${[['0', 'P = 0'], ['1', 'P = 1']]} items=${['1010', '111000', '101101', '100011100101', '10110101111'].map(s => [`<code>${s}</code>`, [...s].filter(x => x === '1').length % 2])} />
          <${Reveal} id="evw"><${Code} lines=${['1010', '111000', '101101', '100011100101', '10110101111'].map(s => { const n = [...s].filter(x => x === '1').length; return `${n} ones: ${n % 2} ${s}`; })} />${S('Here the parity bit is written at the beginning.', 'هنا الـ parity bit مكتوب في الأول.')}</${Reveal}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Lecture example 2: an odd parity system', 'مثال المحاضرة 2: نظام odd parity')}>${S('It receives these groups. Which are correct, which are in error?', 'النظام استقبل المجموعات دي. مين سليم ومين فيه خطأ؟')}</${Box}>
          <${Sort} id="od" bins=${[['OK', t('correct', 'سليم')], ['ERR', t('error', 'خطأ')]]} items=${['10110', '11010', '110011', '110101110100', '1100010101010'].map(s => [`<code>${s}</code>`, [...s].filter(x => x === '1').length % 2 ? 0 : 1])} />
          <${Reveal} id="odw"><${Code} lines=${['10110', '11010', '110011', '110101110100', '1100010101010'].map(s => { const n = [...s].filter(x => x === '1').length; return `${s.padEnd(13)} ${n} ${n % 2 ? 'odd, ok' : 'even, ERROR'}`; })} /></${Reveal}>`),

        exam(['q13', /^An odd parity system receives four/], ['q20', /^A parity check usually/]),

        exam(['q23', /even-parity bit error/], ['q31', /odd-parity bit error/]),

        page(html`
          <${H2}>${t('Two cousins from the exams ‡', 'اتنين قرايب من الامتحانات ‡')}</${H2}>
          <${Two} a=${['CRC', t('Cyclic redundancy check. <b>Detects</b> errors. Does not correct them.', '<b>بيكتشف</b> الأخطاء بس، ومش بيصلحها.')]} b=${['Hamming code', t('<b>Detects and corrects</b> a <b>single-bit</b> error.', '<b>بيكتشف ويصلح</b> خطأ في <b>bit واحد</b>.')]} />
          <${Box} kind="exam">${mq('q22', /^CRC code is used/)}</${Box}>`),

        exam(['q21', /^An error in a given code/], ['q28', /^The Hamming code/]),

        page(html`
          <${Dumb} qa=${A ? [
            ['ممكن موجب زائد سالب يعمل overflow؟', 'عمره ما يحصل ‡. الناتج مش هيبقى أكبر في القيمة من أكبر واحد فيهم.'],
            ['هو كل رقم ليه 2\'s complement؟', 'أيوه كعملية، بس <b>كتابة</b> الموجب بتفضل زي ما هي. الـ 2\'s complement بيغيّر الإشارة.'],
            ['ليه لازم أعرف عدد الـ bits؟', 'لأن الإشارة أول bit. الـ <bdi dir="ltr">−6</bdi> في 4 bits هي ' + L(B(-6, 4)) + ' وفي 8 bits هي ' + L(B(-6, 8)) + '.'],
            ['الكود <bdi dir="ltr">1000 0101</bdi> بكام؟', 'حسب اللبس: في الـ BCD بـ 85، وكرقم binary من غير إشارة بـ 133. لازم حد يقولك النوع.'],
            ['نزود 6 إمتى؟', 'في جمع الـ <b>BCD</b> بس. عمرك ما تزودها في الـ binary العادي.']
          ] : [
            ['Can a positive plus a negative overflow?', 'Never ‡. The result is not bigger in size than the larger of the two.'],
            ['Does every number have a 2\'s complement?', 'As an operation, yes: it changes the sign. But a positive number is <b>written</b> as it is.'],
            ['Why must I know the number of bits?', `Because the sign is the leftmost bit. −6 is ${B(-6, 4)} in 4 bits and ${B(-6, 8)} in 8 bits.`],
            ['What is 1000 0101 worth?', `It depends on the costume: 85 in BCD, ${0b10000101} as unsigned binary. Somebody must tell you which.`],
            ['When do I add 6?', 'Only in <b>BCD</b> addition. Never in normal binary.']
          ]} />`, t('Questions and summary', 'أسئلة وخلاصة')),

        page(html`
          <${Bullets} items=${A ? [
            'لعشري: كل رقم في وزنه واجمع. ومن عشري: قسمة للصحيح وضرب للكسر.', 'أكبر رقم في n bits هو <bdi dir="ltr">2<sup>n</sup> − 1</bdi>.', 'الـ octal كل رقم 3 bits، والـ hex كل رقم 4 bits، والتقسيم من عند العلامة.', 'الـ hex فيه <b>6</b> حروف.', 'الإشارة أول bit على <b>الشمال</b>.', 'الـ 1\'s اقلب، والـ 2\'s اقلب وزود 1.', 'الطرح: complement للسالب بس، واجمع، وارمي الـ carry.', 'الـ BCD كل خانة 4 bits، والجمع: أكبر من 9 أو فيه carry زود <bdi dir="ltr">0110</bdi> ‡.', 'الـ parity بيكتشف bit واحد غلط، ومبيصلحش.'
          ] : [
            'To decimal: digit × weight, then add. From decimal: divide the whole part, multiply the fraction.', 'n bits count up to <b>2<sup>n</sup> − 1</b>.', 'Octal digit = 3 bits, hex digit = 4 bits. Cut from the point.', 'Hexadecimal has <b>six</b> letters.', 'The sign bit is the <b>leftmost</b> bit.', '1\'s complement: invert. 2\'s complement: invert, then add 1.', 'A − B: complement only the negative number, add, discard the carry.', 'BCD: 4 bits for each digit. Adding: greater than 9, or a carry, add 0110 ‡.', 'Parity detects a single bit error. It corrects nothing.'
          ]} />`),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You speak four number languages.', 'بقيت بتتكلم أربع لغات أرقام.')}</${H1}>
            <${P}>${t('Now do it fast, without the book.', 'دلوقتي حلها بسرعة من غير الكتاب.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [2], t: Date.now() } }}>${t('Take the Lecture 2 quiz', 'حل كويز المحاضرة 2')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 2, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 2, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
