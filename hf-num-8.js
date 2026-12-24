// Head First chapter for Numerical Analysis Lecture 8 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Lagrange interpolation (two, three, four nodes), its error, and Newton's divided differences from the course book.
// Every fact, example and number comes from the lecture's notes; analogies and drills marked "ours" are ours. The tables are computed here from the nodes and the y values.
(function () {
  const H = window.HF; H.chapters.num = H.chapters.num || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-num8')) {
    const s = document.createElement('style'); s.id = 'hf-css-num8';
    s.textContent = `
.hfb .hfp math.tml-display{ margin:.28em 0; overflow:hidden; } .hfb .hfp .mw-d{ margin:.2em 0; line-height:1.9; }
.hfb .hf-num8-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 6px; background:var(--paper); }
.hfb .hf-num8-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-num8-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; }
.hfb .hf-num8-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-num8-ex > p, .hf-ar .hf-num8-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-num8-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-num8-tb > span{ padding:4px 7px; font-size:13.6px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); display:flex; align-items:center; }
.hfb .hf-num8-tb > span.h{ font:800 13.4px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-num8-tb > span.k{ background:var(--hf-grey); font-weight:600; }
.hfb .hf-num8-tb.n{ direction:ltr; } .hfb .hf-num8-tb.n > span{ justify-content:center; text-align:center; padding:4px 2px; font-variant-numeric:tabular-nums; }
.hf-ar .hf-num8-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-num8-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:n8; }
.hfb .hf-num8-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.38; color:var(--ink); counter-increment:n8; }
.hfb .hf-num8-ol li::before{ content:counter(n8); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-num8-ol li{ padding-left:0; padding-right:26px; line-height:1.58; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-num8-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-num8-rp{ display:grid; gap:6px; direction:ltr; }
.hfb .hf-num8-rp .q{ margin:0; font:600 13.8px/1.4 var(--body); color:var(--ink); } .hfb .hf-num8-rp .q small{ font:600 12.5px/1 var(--body); color:var(--graphite); }
.hfb .hf-num8-rp .os{ display:grid; gap:4px; margin-top:4px; }
.hfb .hf-num8-rp .os button{ font:600 13.5px/1.2 var(--body); min-height:34px; padding:3px 4px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; }
.hfb .hf-num8-rp .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-num8-rp .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-num8-rp .w{ margin:0; min-height:50px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-num8-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-num8-svg{ display:block; width:100%; height:auto; } .hfb .hf-num8-svg text{ fill:var(--ink); font:600 14.5px var(--body); direction:ltr; }
.hfb .hf-num8-svg .c{ fill:none; stroke:var(--hf-k); stroke-width:3; } .hfb .hf-num8-svg .l{ fill:none; stroke:var(--hf-red); stroke-width:2.4; } .hfb .hf-num8-svg .g{ fill:none; stroke:var(--graphite); stroke-width:1.3; } .hfb .hf-num8-svg .d{ stroke-dasharray:5 4; }
.hfb .hf-num8-pf{ display:grid; gap:7px; }
.hfb .hf-num8-pf .a{ margin:0; font:600 14px/1.4 var(--body); color:var(--ink); } .hf-ar .hf-num8-pf .a, .hf-ar .hf-num8-pf .m{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-num8-pf .r{ display:grid; grid-template-columns:repeat(4, minmax(0,1fr)); gap:5px; direction:ltr; }
.hfb .hf-num8-pf .r button{ font:600 13.8px/1.2 var(--body); min-height:36px; padding:3px 2px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-num8-pf .r button[aria-pressed=true]{ border-color:var(--hf-k); background:color-mix(in srgb, var(--hf-k) 16%, var(--paper)); }
.hfb .hf-num8-pf .f{ display:grid; justify-items:center; direction:ltr; font:600 14px/1.5 var(--body); color:var(--ink); min-height:46px; } .hfb .hf-num8-pf .f span + span{ border-top:1.6px solid var(--ink); padding:0 8px; }
.hfb .hf-num8-pf .m{ margin:0; min-height:58px; font-size:13.8px; line-height:1.4; color:var(--ink); }
`;
    document.head.appendChild(s);
  }

  /* the method, so that the tables below are computed and not typed */
  const L = (xs, k, x) => xs.reduce((p, v, i) => i === k ? p : p * (x - v) / (xs[k] - v), 1);
  const lag = (xs, ys, x) => xs.reduce((s, _, k) => s + ys[k] * L(xs, k, x), 0);
  const divided = (xs, ys) => { const c = [ys]; for (let j = 1; j < xs.length; j++) c.push(c[j - 1].slice(1).map((v, i) => (v - c[j - 1][i]) / (xs[i + j] - xs[i]))); return c; };
  const nm = (v, d = 6) => String(+v.toFixed(d) || 0).replace('-', '−'), fx = (v, d) => v.toFixed(d).replace('-', '−');
  const INV = [[2, 2.75, 4], [1 / 2, 4 / 11, 1 / 4]], Q4 = [[0, 1, 2, 5], [2, 3, 12, 14]], N3 = [0, .6, .9], BK = [[5, 7, 11, 13, 17], [150, 392, 1452, 2366, 5202]];
  const FN = [['cos x', Math.cos], ['√(1+x)', x => Math.sqrt(1 + x)], ['ln(x+1)', x => Math.log(1 + x)], ['tan x', Math.tan]];
  // one row per node: the weight at x, the y value and their product, then the sums
  const valueRows = ([xs, ys], x, ly, d) => [...xs.map((v, k) => [String(k), nm(v), nm(L(xs, k, x), 6), ly[k], nm(L(xs, k, x) * ys[k], d)]), ['Σ', '', nm(xs.reduce((s, _, k) => s + L(xs, k, x), 0)), '', '<b>' + nm(lag(xs, ys, x), d) + '</b>']];

  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const noref = s => String(s).replace(/\s*\(L\d[^()]*\)\s*$/, '');
  const Ex = ({ t, k, children }) => html`<div className=${'hf-num8-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${[].concat(children).filter(Boolean).map((x, i) => html`<p key=${i}>${typeof x === 'string' ? T(x) : x}</p>`)}</div>`;
  const TB = ({ cols, rows, head, n }) => html`<div className=${'hf-num8-tb hf-in' + (n ? ' n' : '')} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
  const OL = ({ items }) => html`<ol className="hf-num8-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;

  const shortSrc = s => strip(s).replace(/^Exam /, '').replace(/, Exam /g, ', ').replace(/ Version (\d)/g, ' v$1');
  // two or three short questions on one page: every one is answered on its own, and the reason of the last tap is shown below
  function Rapid({ id, qs, cols }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null);
    const why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    return html`<div className="hf-num8-rp hf-in">${qs.map(([q], i) => html`<div key=${i}><p className="q">${T((i + 1) + '. ' + q.q)} <small>${q.src ? shortSrc(q.src) : ''}</small></p>
        <div className="os" style=${{ gridTemplateColumns: `repeat(${cols[i]}, minmax(0,1fr))` }}>${q.o.map((o, j) => html`<button key=${j} className=${p[i] == null ? '' : j === q.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((ar ? 'سؤال ' : 'Question ') + (last + 1) + ': ' + noref(why)) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }
  // build the top of a weight: tap the factors that belong to it; the bottom follows by itself
  function PickFactors({ id, xs, ks }) {
    const ar = useAr(), [r, setR] = H.K.useSlot(id, 0), [on, setOn] = H.K.useSlot(id + ':o', []), [chk, setChk] = H.K.useSlot(id + ':c', false);
    const k = ks[r], ok = on.length === xs.length - 1 && !on.includes(k), own = on.includes(k), list = xs.map((v, i) => i).filter(i => on.includes(i));
    const flip = i => { setChk(false); setOn(on.includes(i) ? on.filter(j => j !== i) : on.concat(i)); };
    const msg = !chk ? (ar ? 'دوس على الأقواس اللي تخص الوزن ده.' : 'Tap the factors that belong to this weight.') : ok ? (ar ? `صح! النقطة ${xs[k]} نفسها مش موجودة فوق. والمقام قيمته <b><bdi dir="ltr">${nm(xs.reduce((p, v, i) => i === k ? p : p * (xs[k] - v), 1))}</bdi></b>.` : `Right! The own node ${xs[k]} is left out. The bottom is <b>${nm(xs.reduce((p, v, i) => i === k ? p : p * (xs[k] - v), 1))}</b>.`)
      : own ? (ar ? `فيه قوس النقطة ${xs[k]} نفسها، فالوزن هيبقى صفر عندها، والمفروض 1. والمقام كمان هيبقى صفر.` : `It holds the own node ${xs[k]}: the weight would be 0 there, and the bottom 0 too. It must be 1.`) : (ar ? 'ناقص قوس: فيه نقطة تانية لسه الوزن مش صفر عندها.' : 'A factor is missing: at one other node this is not zero yet.');
    return html`<div className="hf-num8-pf hf-in"><p className="a">${T(ar ? `النقط: <bdi dir="ltr">${xs.join(', ')}</bdi>. ابني الوزن <b><bdi dir="ltr">L<sub>${k}</sub></bdi></b>` : `Nodes ${xs.join(', ')}. Build <b>L<sub>${k}</sub></b>.`)}</p>
      <div className="r">${xs.map((v, i) => html`<button key=${i} aria-pressed=${String(on.includes(i))} onClick=${() => flip(i)}>(x − ${v})</button>`)}</div>
      <div className="f"><span>${list.length ? list.map(i => `(x − ${xs[i]})`).join('') : '?'}</span><span>${list.length ? list.map(i => `(${xs[k]} − ${xs[i]})`).join('') : '?'}</span></div>
      <div className="hf-row"><button className="hf-btn solid" disabled=${!on.length} onClick=${() => setChk(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { setChk(false); setOn([]); setR((r + 1) % ks.length); }}>${ar ? 'وزن تاني' : 'Another weight'}</button></div>
      <p className="m">${T(msg)}</p></div>`;
  }
  const pth = (f, a, b, X, Y) => Array.from({ length: 61 }, (_, i) => { const x = a + (b - a) * i / 60; return (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(f(x)).toFixed(1); }).join('');
  const Svg = ({ h, label, children }) => html`<svg className="hf-num8-svg hf-in" viewBox=${'0 0 320 ' + h} role="img" aria-label=${label} dir="ltr">${children}</svg>`;
  const Pt = ({ x, y, red }) => html`<circle cx=${x} cy=${y} r="5" fill=${red ? 'var(--hf-red)' : 'var(--hf-k)'} />`;

  H.chapters.num[8] = {
    title: 'Lagrange Interpolation', kicker: 'Chapter 8', run: 'one weight for every point',
    ar: { title: 'الاستكمال بطريقة Lagrange', kicker: 'الفصل 8', run: 'وزن لكل نقطة' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 8), arQ = ((window.AR && window.AR.num && window.AR.num.lectures && window.AR.num.lectures[8]) || {}).quiz || [];
      const norm = s => strip(s).replace(/[\s\u2061]+/g, '');
      // the doctors' questions have a source; the pattern sees the text without spaces and tags; `from` picks one of two questions with the same text
      const get = (re, own, from) => { const i = lec.quiz.findIndex(x => !!x.src === !own && re.test(norm(x.q)) && (!from || from.test(x.src))), q = lec.quiz[i]; return q ? [Object.assign({}, q, { o: q.o.map(o => [o[0], noref(o[1])]) }), arQ[i] && arQ[i].map(noref)] : null; };
      const mq = (id, re, from) => { const g = get(re, false, from); return g && html`<${MCQ} id=${id} q=${g[0]} why=${g[1]} />`; };
      const rq = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(r => get(r)).filter(Boolean)} />`;
      const own = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(r => get(r, true)).filter(Boolean)} />`;
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const ex = (tt, lines, k) => html`<${Ex} t=${tt} k=${k}>${lines}</${Ex}>`;
      const exam = (el, title) => html`<${Box} kind="exam" title=${title}>${el}</${Box}>`;
      const b = s => '<bdi dir="ltr">' + s + '</bdi>';
      const essay = (id, src, en, ar, lines) => html`<${Box} kind="exam" title=${src}>${S(en, ar)}<${Gap} h=${6} /><${Reveal} id=${id}>${ex(null, lines)}</${Reveal}></${Box}>`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('At 2 o\'clock it was 4 degrees, at 5 o\'clock it was 1 degree. What was it at 3 o\'clock? Which of the two readings do you trust more, and by how much?', 'الساعة 2 كانت الحرارة 4، والساعة 5 بقت 1. كانت كام الساعة 3؟ وأنهي قراءة تثق فيها أكتر، وبقد إيه؟')}</${Box}>
          <${P} small=${true}>${X('3 is nearer to 2, so the first reading counts more: two thirds of it, and one third of the other. Those shares are this whole chapter. (Our story.)', 'الساعة 3 أقرب لـ 2، فالقراءة الأولى وزنها أكبر: تلتينها، وتلت التانية. والفصل كله عن الأوزان دي. (قصة من عندنا.)')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A slip in the book, corrected, or a small addition of ours.', 'غلطة في الكتاب واتصلحت، أو إضافة صغيرة من عندنا.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Calculator in radians, please.', 'الآلة على radians لو سمحت.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">8</span><span className="t">${A ? html`الفصل الثامن<br/>طريقة Lagrange` : html`Chapter eight<br/>Lagrange interpolation`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('A Weight for Every Point', 'وزن لكل نقطة')}</${H1}></div>
          <${Talk} who="dev">${X('My table has x = 0, 1, 2, 5. What is h?', 'الجدول عندي فيه ' + b('x = 0, 1, 2, 5') + '. قيمة h كام؟')}</${Talk}>
          <${Talk} who="table" flip=${true}>${X('I have no h. My steps are 1, 1 and 3.', 'مفيش h خالص. خطواتي 1 و 1 و 3.')}</${Talk}>
          <${P}>${X('Then Newton\'s formulas of Lecture 7 are out. You need the <b>Lagrange interpolating polynomial</b>.', 'يبقى قوانين Newton بتاعة المحاضرة 7 مش هتنفع. إنت محتاج <b>Lagrange interpolating polynomial</b>.')}</${P}>
          <${Hand} arrow="right">${t('One question of this chapter is in five of six finals!', 'فيه سؤال من الفصل ده جه في خمس امتحانات من ستة!')}</${Hand}>`),

        page(html`
          <${H1}>${t('When the steps are not equal', 'لما الخطوات مش متساوية')}</${H1}>
          <${TB} head=${true} cols="auto 1fr" rows=${[['x', t('the steps', 'الخطوات')], ...[[0, .1, .2, .3], [0, 1, 2, 5], INV[0]].map(xs => { const d = xs.slice(1).map((v, i) => +(v - xs[i]).toFixed(6)), eq = d.every(v => v === d[0]); return [b(xs.join(', ')), t(eq ? '<b>equal</b>: ' : '<b>unequal</b>: ', eq ? '<b>متساوية</b>: ' : '<b>مش متساوية</b>: ') + b(d.join(', '))]; })]} />
          <${P} small=${true}>${X('The formulas of Lecture 7 need a <b>fixed step h</b>. Their disadvantage (course book): they are used <b>only for equal intervals</b>. For <b>unequally spaced arguments</b> use Lagrange.', 'قوانين المحاضرة 7 محتاجة <b>خطوة ثابتة h</b>. وعيبها زي ما الكتاب بيقول إنها <b>للفترات المتساوية بس</b>. لو المسافات <b>مش متساوية</b> استخدم Lagrange.')}</${P}>
          <${P} small=${true}>${X('Lagrange also works when the spacing <b>is</b> equal; Newton is only quicker there. And there is <b>no difference table</b>: you use x and y directly.', 'وطريقة Lagrange شغالة كمان لو المسافات <b>متساوية</b>، بس Newton أسرع ساعتها. و <b>مفيش جدول فروق</b>: بتعوض بـ x و y على طول.')}</${P}>
          <${Hand}>${t('No h, no p, no table.', 'من غير h ولا p ولا جدول.')}</${Hand}>`, t('Why Lagrange', 'ليه Lagrange')),

        page(html`
          <${H2}>${t('What "interpolating" means', 'يعني إيه interpolating')}</${H2}>
          <${Svg} h=${124} label="A curve f and a straight line P that agree at two points"><path className="g" d="M20 106H305" /><path className="c" d=${pth(x => 24 + (x - 50) * 76 / 240 + .0025 * (x - 76) * (x - 236), 36, 260, x => x, y => y)} /><path className="l" d="M50 24L290 100" /><${Pt} x=${76} y=${32.2} /><${Pt} x=${236} y=${82.9} /><text x="76" y="122" textAnchor="middle">x₀</text><text x="236" y="122" textAnchor="middle">x₁</text><text x="196" y="42">f</text><text x="112" y="68">P</text></${Svg}>
          <${P} small=${true}>${X('Finding a line through the <b>distinct</b> points ' + tex`(x_0,y_0)` + ' and ' + tex`(x_1,y_1)` + ' is the same as approximating a function f, with ' + tex`f(x_0)=y_0` + ' and ' + tex`f(x_1)=y_1` + ', by a first-degree polynomial.', 'لما نجيب خط بيعدي على نقطتين <b>مختلفتين</b> ' + tex`(x_0,y_0)` + ' و ' + tex`(x_1,y_1)` + ' كأننا بنقرب دالة f بخط من الدرجة الأولى، والدالة عندها ' + tex`f(x_0)=y_0` + ' و ' + tex`f(x_1)=y_1` + '.')}</${P}>
          <${Def}>${X('P <b>interpolates</b> f: it <b>agrees with</b> the values of f at the given points.', 'كلمة <b>interpolates</b> معناها إن P <b>بيتفق مع</b> قيم f عند النقط المعطاة.')}</${Def}>
          <${P} small=${true}>${X('Using it <b>within the interval given by the endpoints</b> is called <b>polynomial interpolation</b>.', 'واستخدامه <b>جوه الفترة بين الطرفين</b> اسمه <b>polynomial interpolation</b>.')}</${P}>`),

        page(html`
          <${H1}>${t('Two switches', 'مفتاحين نور')}</${H1}>
          <${P} small=${true}>${X('We need a function that is <b>on</b> at one point and <b>off</b> at the other. (Our analogy.)', 'محتاجين دالة <b>منورة</b> عند نقطة و <b>مطفية</b> عند التانية. (تشبيه من عندنا.)')}</${P}>
          <${Def}>${T(texd`L_0(x)=\frac{x-x_1}{x_0-x_1}\qquad L_1(x)=\frac{x-x_0}{x_1-x_0}`)}</${Def}>
          <${TB} n=${true} head=${true} cols="1fr 1fr 1fr" rows=${[['', tex`x=x_0`, tex`x=x_1`], [tex`L_0`, '<b>1</b>', '0'], [tex`L_1`, '0', '<b>1</b>']]} />
          <${P} small=${true}>${X('Put ' + tex`x=x_1` + ' in ' + tex`L_0` + ': the top is 0. Put ' + tex`x=x_0` + ': top and bottom are the same, so 1.', 'عوض بـ ' + tex`x_1` + ' في ' + tex`L_0` + ': البسط بيبقى صفر. وعوض بـ ' + tex`x_0` + ': البسط زي المقام يعني 1.')}</${P}>
          <${Box} kind="watch">${S(tex`L_0` + ' contains ' + tex`x_1` + ' on top, <b>not</b> ' + tex`x_0` + '. Each L names the <b>other</b> point.', 'الـ ' + tex`L_0` + ' فيها ' + tex`x_1` + ' فوق، <b>مش</b> ' + tex`x_0` + '. كل L بتكتب النقطة <b>التانية</b>.')}</${Box}>`, t('The linear polynomial', 'القانون الخطي')),

        page(html`
          <${H2}>${t('Now give each switch its y', 'دلوقتي كل مفتاح ياخد الـ y بتاعته')}</${H2}>
          <${Def}>${T(t('<b>The linear Lagrange interpolating polynomial</b>', '<b>قانون Lagrange الخطي</b>') + texd`P(x)=L_0(x)f(x_0)+L_1(x)f(x_1)` + texd`=\frac{x-x_1}{x_0-x_1}f(x_0)+\frac{x-x_0}{x_1-x_0}f(x_1)`)}</${Def}>
          ${ex(t('Does it hit the points?', 'بيعدي على النقطتين؟'), [texd`P(x_0)=1\cdot f(x_0)+0\cdot f(x_1)=y_0`, texd`P(x_1)=0\cdot f(x_0)+1\cdot f(x_1)=y_1`], true)}
          <${P} small=${true}>${X('So P is the <b>unique</b> polynomial of <b>degree at most one</b> through the two points.', 'يبقى P هو كثيرة الحدود <b>الوحيدة</b> من <b>الدرجة الأولى بالكتير</b> اللي بتعدي على النقطتين.')}</${P}>
          <${Talk} who="lens">${X('This formula is a choice question in <b>every paper that has choice questions</b>.', 'القانون ده سؤال اختياري في <b>كل امتحان فيه اختيارات</b>.')}</${Talk}>`),

        page(html`<${Fig} name="nu-8-mix" head=${t('Slide x: who counts more?', 'حرك x: مين وزنه أكبر؟')} />`),

        page(html`${exam(mq('q-f1', /^ThelinearLagrangeinterpolatingpolynomialthrough/, /2025/))}`),
        page(html`${exam(mq('q-f2', /^ThelinearLagrangeinterpolatingpolynomialthrough/, /2022/))}
          <${Hand}>${t('Look for: two fractions, each times its own f.', 'دور على كسرين، كل كسر مضروب في f بتاعته.')}</${Hand}>`),
        page(html`
          <${H1}>${t('The most repeated question', 'أكتر سؤال متكرر')}</${H1}>
          <${P} small=${true}>${X('<b>Determine the linear Lagrange interpolating polynomial that passes through (2, 4) and (5, 1).</b> In five of the six finals.', 'هات القانون الخطي اللي بيعدي على ' + b('(2, 4)') + ' و ' + b('(5, 1)') + '. جه في خمس امتحانات من ستة.')}</${P}>
          ${ex(t('Step 1: the two weights', 'الخطوة 1: الوزنين'), [texd`L_0=\frac{x-5}{2-5}=-\frac13(x-5)`, texd`L_1=\frac{x-2}{5-2}=\frac13(x-2)`])}
          ${ex(t('Step 2: times y, and add', 'الخطوة 2: اضرب في y واجمع'), [texd`P=-\tfrac13(x-5)\cdot4+\tfrac13(x-2)\cdot1`, texd`=-\tfrac43x+\tfrac{20}3+\tfrac13x-\tfrac23`, texd`=\mathbf{-x+6}`], true)}
          <${P} small=${true}>${X('<b>Check:</b> P(2) = 4 and P(5) = 1. It is a falling line.', '<b>مراجعة:</b> عند 2 بيدي 4، وعند 5 بيدي 1. خط نازل.')}</${P}>`, t('The points (2, 4), (5, 1)', 'مثال النقطتين')),

        page(html`${exam(mq('q-25', /^ThelinearLagrangeinterpolatingpolynomialthatpasses/))}
          <${Hand} red=${true}>${t('Do not solve. Test 2, then 5.', 'ما تحلش. جرب 2 وبعدين 5.')}</${Hand}>`),

        page(html`<${Fig} name="nu-8-test" head=${t('Every option of every paper, tested', 'كل اختيارات الامتحانات تحت الاختبار')} />`),

        page(html`
          ${essay('e-25', t('Final 2022/2023, version 2 (essay)', 'فاينال 2022/2023 نسخة 2 (مقالي)'), 'b) Determine the linear Lagrange interpolating polynomial that passes through the points (2, 4) and (5, 1).', 'السؤال مقالي: هات القانون الخطي اللي بيعدي على ' + b('(2, 4)') + ' و ' + b('(5, 1)') + '. اكتبه في ورقة الأول.', [texd`P=\frac{x-x_1}{x_0-x_1}y_0+\frac{x-x_0}{x_1-x_0}y_1`, texd`=\frac{x-5}{2-5}(4)+\frac{x-2}{5-2}(1)`, texd`=-\tfrac43(x-5)+\tfrac13(x-2)=-x+6`, t('Check: 4 at x = 2, and 1 at x = 5.', 'للتأكد: عند 2 بيدي 4 وعند 5 بيدي 1.')])}
          <${Box} kind="watch">${S('Many papers print the points as (2.4) and (5.1). They mean (2, 4) and (5, 1).', 'ورق كتير مطبوع فيه ' + b('(2.4)') + ' و ' + b('(5.1)') + '، والمقصود ' + b('(2, 4)') + ' و ' + b('(5, 1)') + '.')}</${Box}>
          <${Hand}>${t('In an essay: formula, numbers, result, check.', 'في المقالي: القانون، التعويض، الناتج، المراجعة.')}</${Hand}>`),

        page(html`<${Box} kind="exam" title=${t('Practice questions (ours)', 'أسئلة تدريب من عندنا')}>${own('o-1', [2, 4], /^ThelinearLagrangepolynomialthrough\(1,5\)/, /^Alinepassesthrough\(1,2\)/)}</${Box}>
          <${Hand}>${t('For a value: put x in the weights at once.', 'لو عايز قيمة: عوض في الأوزان على طول.')}</${Hand}>`),

        page(html`
          <${H1}>${t('More points, same trick', 'نقط أكتر ونفس الفكرة')}</${H1}>
          <${Svg} h=${128} label="The curves y = f(x) and y = P(x) meet at every node and differ a little between the nodes"><path className="g" d="M16 108H308" />${[50, 120, 200, 280].map((x, i) => html`<path key=${i} className="g d" d=${'M' + x + ' 108V' + [70, 40, 62, 30][i]} />`)}<path className="c" d="M50 70C70 40 95 34 120 40S175 66 200 62S250 50 280 30" /><path className="l" d="M50 70C72 52 90 46 120 40S170 52 200 62S262 56 280 30" />${[[50, 70], [120, 40], [200, 62], [280, 30]].map((p, i) => html`<${Pt} key=${i} x=${p[0]} y=${p[1]} />`)}${['x₀', 'x₁', 'x₂', 'xₙ'].map((s, i) => html`<text key=${s} x=${[50, 120, 200, 280][i]} y="124" textAnchor="middle">${s}</text>`)}<text x="60" y="24">y = f(x)</text><text x="222" y="84">y = P(x)</text></${Svg}>
          <${P} small=${true}>${X('Take <b>n + 1</b> points ' + tex`(x_0,f(x_0)),\ldots,(x_n,f(x_n))` + '. We want a polynomial of <b>degree at most n</b>. The two curves <b>meet at every node</b> and differ a little between the nodes.', 'عندنا <b>n زائد 1</b> نقطة ' + tex`(x_0,f(x_0)),\ldots,(x_n,f(x_n))` + '، وعايزين كثيرة حدود <b>درجتها n بالكتير</b>. المنحنيين <b>بيتقابلوا عند كل نقطة</b> وبيبعدوا شوية بينهم.')}</${P}>
          <${Def}>${T(t('For each k = 0, 1, …, n build one function:', 'لكل نقطة رقم k نبني دالة واحدة:') + texd`L_{n,k}(x_i)=0\ (i\neq k),\qquad L_{n,k}(x_k)=1`)}</${Def}>
          <${P} small=${true}>${X('The numbers ' + tex`x_k` + ' are called <b>nodes</b>.', 'الأرقام ' + tex`x_k` + ' اسمها <b>nodes</b>.')}</${P}>`, t('The general polynomial', 'القانون العام')),

        page(html`
          <${H2}>${t('The recipe for one weight', 'وصفة الوزن الواحد')}</${H2}>
          <${Def}>${T(texd`L_k(x)=\prod_{i\neq k}\frac{x-x_i}{x_k-x_i}`)}</${Def}>
          <${OL} items=${A ? ['<b>البسط:</b> x ناقص كل نقطة <b>تانية</b>. ده بيعمل الأصفار.', '<b>المقام:</b> نقطتي ناقص كل نقطة <b>تانية</b>. ده بيخلي القيمة 1.', 'نقطتي <b>مش بتظهر</b> في البسط أبدا.', 'عدد الأقواس: n فوق و n تحت لما يكون عندنا n زائد 1 نقطة.'] : ['<b>Top:</b> x minus every <b>other</b> node. This makes the zeros.', '<b>Bottom:</b> own node minus every <b>other</b> node. This makes the 1.', 'The own node <b>never</b> stands in the top.', 'n + 1 nodes give n factors on top and n below.']} />
          <${P} small=${true}>${X('The ' + tex`\prod` + ' sign means: multiply them all.', 'علامة ' + tex`\prod` + ' معناها: اضربهم كلهم.')}</${P}>
          <${Box} kind="watch">${S('The nodes must all be <b>different</b>, otherwise a denominator is zero.', 'النقط لازم تبقى كلها <b>مختلفة</b>، وإلا فيه مقام هيبقى صفر.')}</${Box}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Sharpen your pencil: which factors? (ours)', 'امسك القلم: أنهي أقواس؟ (من عندنا)')}><${PickFactors} id="s-pf" xs=${[1, 3, 4, 6]} ks=${[2, 0, 3, 1]} /></${Box}>
          <${Hand}>${t('Counting starts at 0!', 'العد بيبدأ من صفر!')}</${Hand}>`),

        page(html`<${Fig} name="nu-8-build" head=${t('Each factor plants one zero', 'كل قوس بيزرع صفر')} />`),

        page(html`
          <${H2}>${t('Add them all up', 'اجمعهم كلهم')}</${H2}>
          <${Def}>${T(t('<b>The Lagrange polynomial</b>', '<b>قانون Lagrange العام</b>') + texd`P(x)=\sum_{k=0}^{n}L_k(x)f(x_k)`)}</${Def}>
          ${ex(t('For three points', 'لو تلات نقط'), [texd`P=\frac{(x-x_1)(x-x_2)}{(x_0-x_1)(x_0-x_2)}y_0`, texd`+\frac{(x-x_0)(x-x_2)}{(x_1-x_0)(x_1-x_2)}y_1`, texd`+\frac{(x-x_0)(x-x_1)}{(x_2-x_0)(x_2-x_1)}y_2`], true)}
          <${P} small=${true}>${X('At the node ' + tex`x_k` + ' every term is 0 except one: ' + tex`1\cdot f(x_k)` + '. So P passes through every point.', 'عند النقطة ' + tex`x_k` + ' كل الحدود بصفر ما عدا واحد: ' + tex`1\cdot f(x_k)` + '. عشان كده P بيعدي على كل النقط.')}</${P}>`),

        page(html`<${Fig} name="nu-8-weights" head=${t('The curves that add up to P', 'المنحنيات اللي مجموعها P')} />`),

        page(html`
          <${Interview} title=${t('This week: an interview with a weight', 'لقاء الأسبوع مع وزن')} sub=${t('L₁ of the nodes 2, 2.75, 4', 'الوزن بتاع النقطة 2.75')} lines=${A ? [
            ['المذيع', 'شغلتك إيه بالظبط؟'], ['الوزن', 'أبقى 1 عند 2.75، وأختفي عند 2 و 4.'],
            ['المذيع', 'وبينهم؟'], ['الوزن', 'أي قيمة. عند 3 مثلا أنا ' + tex`\frac{16}{15}` + '، أكبر من 1.'],
            ['المذيع', 'وده مش غريب؟'], ['الوزن', 'لأ. زميلي الأول عندها ' + tex`-\frac16` + ' والتالت ' + tex`\frac1{10}` + '، ومجموعنا 1 دايما ‡.'],
            ['المذيع', 'بتهتم بقيم y؟'], ['الوزن', 'خالص. أنا معمول من x بس. غير الدالة وهفضل زي ما أنا.']
          ] : [
            ['Host', 'What exactly is your job?'], ['L₁', 'To be 1 at 2.75, and to vanish at 2 and at 4.'],
            ['Host', 'And in between?'], ['L₁', 'Anything. At 3 I am ' + tex`\frac{16}{15}` + ', more than 1.'],
            ['Host', 'Is that not strange?'], ['L₁', 'No. At 3, L₀ is ' + tex`-\frac16` + ' and L₂ is ' + tex`\frac1{10}` + '. Together we are always 1 ‡.'],
            ['Host', 'Do you care about the y values?'], ['L₁', 'Not at all. I am made of x only. Change the function: I stay the same.']
          ]} />`),
        page(html`
          <${H1}>${X('Three nodes for 1/x', 'تلات نقط لـ ' + b('1/x'))}</${H1}>
          <${P} small=${true}>${X('(a) Use the nodes 2, 2.75 and 4 to find the <b>second</b> Lagrange interpolating polynomial for ' + tex`f(x)=\frac1x` + '.', 'المطلوب (a): استخدم النقط 2 و 2.75 و 4 وهات كثيرة حدود Lagrange من <b>الدرجة التانية</b> للدالة ' + tex`f(x)=\frac1x` + '.')}</${P}>
          <${TB} n=${true} cols="1fr 1fr 1fr 1fr" rows=${[['x', '2', '2.75', '4'], [tex`1/x`, tex`\frac12`, tex`\frac4{11}`, tex`\frac14`]]} />
          ${ex(t('Step 1: the coefficient polynomials', 'الخطوة 1: الأوزان'), [texd`L_0=\frac{(x-2.75)(x-4)}{(-0.75)(-2)}=\tfrac23(x-2.75)(x-4)`, texd`L_1=\frac{(x-2)(x-4)}{(0.75)(-1.25)}=-\tfrac{16}{15}(x-2)(x-4)`, texd`L_2=\frac{(x-2)(x-2.75)}{(2)(1.25)}=\tfrac25(x-2)(x-2.75)`], true)}
          <${Hand}>${t('Bottoms: 1.5, −0.9375, 2.5. Turn them over.', 'المقامات اقلبها. وخلي بالك التاني سالب.')}</${Hand}>`, t('Example 2: 1/x', 'مثال 2')),

        page(html`
          <${H2}>${t('Multiply and add', 'اضرب واجمع')}</${H2}>
          ${ex(t('Step 2: each L times its own y', 'الخطوة 2: كل L في الـ y بتاعتها'), [texd`P=\tfrac13(x-2.75)(x-4)`, texd`-\tfrac{64}{165}(x-2)(x-4)`, texd`+\tfrac1{10}(x-2)(x-2.75)`])}
          ${ex(t('Step 3: collect', 'الخطوة 3: فك واجمع'), [texd`P(x)=\mathbf{\frac1{22}x^2-\frac{35}{88}x+\frac{49}{44}}`], true)}
          <${P} small=${true}>${X('Where do the numbers come from? ' + tex`\frac23\cdot\frac12=\frac13` + ', ' + tex`-\frac{16}{15}\cdot\frac4{11}=-\frac{64}{165}` + ', ' + tex`\frac25\cdot\frac14=\frac1{10}` + '.', 'الأرقام جت منين؟ ' + tex`\frac23\cdot\frac12=\frac13` + ' و ' + tex`-\frac{16}{15}\cdot\frac4{11}=-\frac{64}{165}` + ' و ' + tex`\frac25\cdot\frac14=\frac1{10}` + '.')}</${P}>
          <${Box} kind="watch">${S('Multiply by the y of the <b>same</b> node, not of a neighbour.', 'اضرب في y بتاعة <b>نفس</b> النقطة، مش اللي جنبها.')}</${Box}>`),

        page(html`${exam(rq('q-L', [2, 2], /^Withthenodes/, /^Forthepoints\(2,4\)/))}`),

        page(html`
          <${H2}>${X('(b) Now approximate f(3)', 'المطلوب (b): نقدر قيمة ' + b('f(3)'))}</${H2}>
          ${ex(t('From the polynomial', 'من كثيرة الحدود'), [texd`f(3)\approx\tfrac1{22}(3)^2-\tfrac{35}{88}(3)+\tfrac{49}{44}`, texd`=\tfrac{29}{88}\approx\mathbf{0.32955}`], true)}
          ${ex(t('How wrong?', 'غلطان قد إيه؟'), [texd`\tfrac13=0.33333,\quad |E|\approx0.0038` + ' ‡'])}
          <${Talk} who="dev">${X('All that algebra for one number?', 'كل الفك ده عشان رقم واحد؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('No need! If they ask only for a <b>value</b>, do not expand. Put x = 3 into every L first. Turn the page.', 'مش لازم! لو طالبين <b>قيمة</b> بس ما تفكش أقواس. عوض بـ 3 في كل L الأول. اقلب الصفحة.')}</${Talk}>`, t('f(3), the short way', 'الطريقة المختصرة')),

        page(html`
          <${H2}>${t('The short way: Final 2020/2021', 'الطريقة المختصرة: فاينال 2020/2021')}</${H2}>
          <${P} small=${true}>${X('An essay gave this table and asked to approximate f(3):', 'سؤال مقالي إدى الجدول ده وطلب قيمة تقريبية عند 3:')}</${P}>
          ${ex(null, [texd`L_0(3)=\frac{(0.25)(-1)}{(-0.75)(-2)}=-\tfrac16`, texd`L_1(3)=\frac{(1)(-1)}{(0.75)(-1.25)}=\tfrac{16}{15}`, texd`L_2(3)=\frac{(1)(0.25)}{(2)(1.25)}=\tfrac1{10}`])}
          <${TB} n=${true} head=${true} cols=".4fr .7fr 1.2fr .7fr 1.2fr" rows=${[['k', 'x', 'L(3)', 'y', 'L · y'], ...valueRows(INV, 3, ['1/2', '4/11', '1/4'], 6)]} />
          <${Hand}>${t('So f(3) ≈ 0.32955, in five lines.', 'الناتج 0.32955 تقريبا في خمس سطور.')}</${Hand}>`),

        page(html`<${Fig} name="nu-8-value" head=${t('The exam table, row by row', 'جدول الامتحان صف صف')} />`),

        page(html`
          <${H2}>${t('The one-second check', 'مراجعة في ثانية')}</${H2}>
          <${Def}>${T(t('The L values always add up to <b>1</b> ‡', 'مجموع قيم L دايما <b>1</b> ‡') + texd`-\tfrac16+\tfrac{16}{15}+\tfrac1{10}=1`)}</${Def}>
          <${P} small=${true}>${X('Why? Interpolate the constant 1: every y is 1, and the answer must be 1. A <b>negative</b> L is normal.', 'ليه؟ لو كل قيم y بـ 1 لازم الناتج يطلع 1. و L <b>سالبة</b> حاجة عادية.')}</${P}>
          <${Box} kind="exam" title=${t('Practice questions (ours)', 'أسئلة تدريب من عندنا')}>${own('o-neg', [2], /^TrueorFalse:atanyx/)}</${Box}>`),

        page(html`<${Fig} name="nu-8-outside" head=${t('Leave the nodes at your own risk', 'بره النقط على مسؤوليتك')} />`),

        page(html`
          <${H1}>${t('A y that is zero is a gift', 'لما y بصفر دي هدية')}</${H1}>
          <${P} small=${true}>${X('<b>Final 2023/2024:</b> the points (0, 0), (1, 1), (3, 0). Two y values are 0, so their terms vanish. Only ' + tex`L_1` + ' is needed:', '<b>فاينال 2023/2024:</b> النقط ' + b('(0, 0)') + ' و ' + b('(1, 1)') + ' و ' + b('(3, 0)') + '. قيمتين y بصفر فحدودهم بتختفي، ومحتاجين ' + tex`L_1` + ' بس:')}</${P}>
          ${ex(null, [texd`P(x)=1\cdot\frac{(x-0)(x-3)}{(1-0)(1-3)}`, texd`=-\tfrac12x(x-3)=\mathbf{\tfrac12(3x-x^2)}`], true)}
          <${TB} n=${true} head=${true} cols="1fr 1fr 1fr 1fr" rows=${[['x', '0', '1', '3'], ['P(x)', ...[0, 1, 3].map(x => nm(lag([0, 1, 3], [0, 1, 0], x)))]]} />
          <${Hand}>${t('Look at the y row before you start.', 'بص على صف y قبل ما تبدأ.')}</${Hand}>`, t('Three and four nodes', 'تلات وأربع نقط')),

        page(html`${exam(mq('q-013', /^Forthegiventhreepoints/))}`),

        page(html`
          ${essay('e-q4', t('Final 2022/2023, version 1 (essay)', 'فاينال 2022/2023 نسخة 1 (مقالي)'), 'a) Find the polynomial by using the Lagrange formula, and then find f(3).<br>x: 0, 1, 2, 5<br>F(x): 2, 3, 12, 14', 'المطلوب: هات كثيرة الحدود بقانون Lagrange وبعدين القيمة عند 3.<span class="ltr">x: 0, 1, 2, 5</span><span class="ltr">F(x): 2, 3, 12, 14</span>', [t('Four nodes: degree at most 3.', 'أربع نقط: الدرجة 3 بالكتير.'), texd`P=2\,\tfrac{(x-1)(x-2)(x-5)}{-10}+3\,\tfrac{x(x-2)(x-5)}{4}`, texd`+12\,\tfrac{x(x-1)(x-5)}{-6}+14\,\tfrac{x(x-1)(x-2)}{60}`, texd`=-\tfrac{73}{60}x^3+\tfrac{153}{20}x^2-\tfrac{163}{30}x+2`])}
          <${P} small=${true}>${X('The common textbook table ends with 147, which gives f(3) = ' + nm(lag(Q4[0], [2, 3, 12, 147], 3)) + ' ‡. This paper prints 14.', 'الجدول المشهور في الكتب آخره 147 وبيدي ' + nm(lag(Q4[0], [2, 3, 12, 147], 3)) + ' ‡، لكن الورقة كاتبة 14.')}</${P}>
          <${Hand}>${t('Write the bottoms first: −10, 4, −6, 60.', 'احسب المقامات الأول وخلي بالك من السالب.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Its second half: f(3)', 'النص التاني من السؤال')}</${H2}>
          ${ex(t('The four weights at x = 3', 'الأربع أوزان عند 3'), [texd`L_0=\tfrac{(2)(1)(-2)}{(-1)(-2)(-5)}=0.4`, texd`L_1=\tfrac{(3)(1)(-2)}{(1)(-1)(-4)}=-1.5`, texd`L_2=\tfrac{(3)(2)(-2)}{(2)(1)(-3)}=2`, texd`L_3=\tfrac{(3)(2)(1)}{(5)(4)(3)}=0.1`])}
          <${TB} n=${true} head=${true} cols=".4fr .7fr 1fr .7fr 1fr" rows=${[['k', 'x', 'L(3)', 'y', 'L · y'], ...valueRows(Q4, 3, Q4[1].map(String), 6)]} />
          <${P} small=${true}>${X('<b>f(3) = 21.7</b>.', '<b>الناتج 21.7</b>.')}</${P}>`),
        page(html`
          <${H1}>${t('The solved exercise', 'التمرين المحلول')}</${H1}>
          <${P} small=${true}>${X('Let ' + tex`x_0=0,\ x_1=0.6,\ x_2=0.9` + '. Construct polynomials of degree <b>at most one</b> and <b>at most two</b> to approximate f(0.45), and find the <b>absolute error</b>.', 'عندنا ' + tex`x_0=0,\ x_1=0.6,\ x_2=0.9` + '. اعمل كثيرة حدود من الدرجة <b>الأولى بالكتير</b> و <b>التانية بالكتير</b> وقدر القيمة عند 0.45، وهات <b>الخطأ المطلق</b>.')}</${P}>
          <${TB} n=${true} cols="1fr 1fr" rows=${[['a) ' + tex`\cos x`, 'b) ' + tex`\sqrt{1+x}`], ['c) ' + tex`\ln(x+1)`, 'd) ' + tex`\tan x`]]} />
          <${P} small=${true}>${X('We start with a). The y values:', 'نبدأ بـ a). قيم y هي:')}</${P}>
          <${TB} n=${true} head=${true} cols="1fr 1fr 1fr 1fr" rows=${[['x', ...N3.map(String)], ['cos x', ...N3.map(x => nm(Math.cos(x)))]]} />
          <${Box} kind="watch">${S('Angles are in <b>radians</b>. In degrees cos 0.6 would be ' + fx(Math.cos(.6 * Math.PI / 180), 5) + ', and everything after it is wrong.', 'الزوايا بالـ <b>radians</b>. لو الآلة على degrees هتطلع لك cos بـ ' + fx(Math.cos(.6 * Math.PI / 180), 5) + ' وكل اللي بعدها غلط.')}</${Box}>`, t('Exercise: cos x', 'تمرين cos')),

        page(html`
          <${H2}>${t('Degree two (solved on the slide)', 'الدرجة التانية (محلولة في السلايد)')}</${H2}>
          ${ex(null, [texd`P_2=\tfrac{(x-0.6)(x-0.9)}{(0-0.6)(0-0.9)}(1)`, texd`+\tfrac{(x-0)(x-0.9)}{(0.6-0)(0.6-0.9)}(0.825336)`, texd`+\tfrac{(x-0)(x-0.6)}{(0.9-0)(0.9-0.6)}(0.62161)`])}
          ${ex(t('Multiplied out', 'بعد الفك'), [texd`-0.4310868667x^2-0.0324551886x+1`])}
          ${ex(t('Value and error', 'القيمة والخطأ'), [texd`P_2(0.45)=\mathbf{0.8981000746}`, texd`\cos0.45=0.9004471024`, texd`|E|=\mathbf{0.002347}`], true)}
          <${P} small=${true}>${X('By weights: 0.125, 1.125, −0.25 (sum 1).', 'بالأوزان: 0.125 و 1.125 و ' + b('−0.25') + ' ومجموعهم 1.')}</${P}>`),

        page(html`
          <${H2}>${t('Degree one (left by the slide)', 'الدرجة الأولى (السلايد سابها)')}</${H2}>
          <${P} small=${true}>${X('Only two nodes: take the two <b>around</b> 0.45, that is 0 and 0.6.', 'نقطتين بس: خد اللي <b>حوالين</b> 0.45، يعني 0 و 0.6.')}</${P}>
          ${ex(null, [texd`L_0=\frac{0.45-0.6}{0-0.6}=0.25`, texd`L_1=\frac{0.45-0}{0.6-0}=0.75`, texd`P_1=0.25(1)+0.75(0.825336)`, texd`=\mathbf{0.869002},\qquad |E|=0.031445`], true)}
          <${P} small=${true}>${X('The second degree is about <b>' + nm((Math.cos(.45) - lag(N3.slice(0, 2), N3.slice(0, 2).map(Math.cos), .45)) / (Math.cos(.45) - lag(N3, N3.map(Math.cos), .45)), 0) + ' times</b> better here.', 'الدرجة التانية أدق حوالي <b>' + nm((Math.cos(.45) - lag(N3.slice(0, 2), N3.slice(0, 2).map(Math.cos), .45)) / (Math.cos(.45) - lag(N3, N3.map(Math.cos), .45)), 0) + ' مرة</b> هنا.')}</${P}>
          <${Box} kind="brain">${S('Why not the nodes 0.6 and 0.9 for degree one? (0.45 is not between them: that would be outside the interval.)', 'ليه ما أخدناش 0.6 و 0.9؟ (لأن 0.45 مش بينهم، كده نبقى بره الفترة.)')}</${Box}>`),

        page(html`<${Box} kind="exam" title=${t('Lecture example', 'من مثال المحاضرة')}>${rq('q-cos', [2, 2], /^Forf\(x\)=cosx/, /^Theinterpolationofcosx/)}</${Box}>`),

        page(html`
          <${H1}>${t('Three more for the price of one', 'تلاتة كمان ببلاش')}</${H1}>
          <${P} small=${true}>${X('The slide gives only the table of b) and stops. But the nodes and x do not change, so the <b>weights stay the same</b>:', 'السلايد كتب جدول b) ووقف. بس النقط و x زي ما هي، يعني <b>الأوزان ثابتة</b>:')}</${P}>
          <${Def}>${T(texd`P_1=0.25y_0+0.75y_1` + texd`P_2=0.125y_0+1.125y_1-0.25y_2`)}</${Def}>
          <${TB} n=${true} head=${true} cols="1.1fr 1fr 1fr 1fr" rows=${[['f(x)', 'y₀', 'y₁', 'y₂'], ...FN.slice(1).map(([s, f]) => [s, ...N3.map(x => nm(f(x)))])]} />
          ${ex(t('b) as an example', 'مثلا b)'), [texd`P_2=0.125+1.125(1.264911)`, texd`-0.25(1.378405)=1.203424`], true)}`, t('Exercises b, c, d', 'باقي التمرين')),

        page(html`
          <${H2}>${t('All the answers', 'كل الإجابات')}</${H2}>
          <${TB} n=${true} head=${true} cols="1.05fr 1fr 1fr 1fr" rows=${[['f(0.45)', t('degree 1', 'الأولى'), t('degree 2', 'التانية'), t('true', 'الحقيقي')], ...FN.flatMap(([s, f]) => { const y = N3.map(f), v = f(.45), a = lag(N3.slice(0, 2), y.slice(0, 2), .45), c = lag(N3, y, .45); return [['<b>' + s + '</b>', fx(a, 6), fx(c, 6), fx(v, 6)], ['|E|', fx(Math.abs(v - a), 6), fx(Math.abs(v - c), 6), '']]; })]} />
          ${ex(t('The polynomials of degree two', 'كثيرات الحدود من الدرجة التانية'), [t('b) ', 'تمرين b: ') + tex`-0.070229x^2+0.483656x+1`, t('c) ', 'تمرين c: ') + tex`-0.233895x^2+0.923676x`, t('d) ', 'تمرين d: ') + tex`0.866493x^2+0.620332x`])}
          <${P} small=${true}>${X('c) and d) have no constant term, because f(0) = 0.', 'تمرين c و d مفيهمش ثابت لأن الدالة بصفر عند الصفر.')}</${P}>`),

        page(html`<${Fig} name="nu-8-degree" head=${t('Is a higher degree always better?', 'الدرجة الأعلى دايما أحسن؟')} />`),

        page(html`<${Box} kind="exam" title=${t('Lecture exercises', 'من تمارين المحاضرة')}>${rq('q-bc', [2, 2], /^For.*withnodes0and0\.6/, /^Forf\(x\)=ln/)}</${Box}>
          <${Hand}>${t('Usually better, not always much better (tan x!).', 'غالبا أحسن، بس مش دايما بفرق كبير.')}</${Hand}>`),

        page(html`
          <${H1}>${t('The book\'s other road', 'الطريق التاني في الكتاب')}</${H1}>
          <${P} small=${true}>${X('A <b>second method for unequal intervals</b>: Newton\'s <b>divided differences</b>. Only in the course book: not in the slides, not in any paper.', '<b>طريقة تانية للفترات المش متساوية</b>: اسمها <b>divided differences</b> بتاعة Newton. في كتاب المادة بس، مش في السلايدات ولا جت في أي امتحان.')}</${P}>
          <${Def}>${T(t('<b>First:</b> a slope', '<b>الأول:</b> ميل') + texd`[x_0,x_1]=\frac{y_1-y_0}{x_1-x_0}` + t('<b>Second:</b> a slope of slopes', '<b>التاني:</b> ميل الميول') + texd`[x_0,x_1,x_2]=\frac{[x_1,x_2]-[x_0,x_1]}{x_2-x_0}`)}</${Def}>
          ${ex(t('The formula', 'القانون'), [texd`f(x)=y_0+(x-x_0)[x_0,x_1]`, texd`+(x-x_0)(x-x_1)[x_0,x_1,x_2]+\cdots`], true)}
          <${Hand} red=${true}>${t('Divide by the WHOLE span: last x minus first x.', 'اقسم على المسافة كلها: آخر x ناقص أول x.')}</${Hand}>`, t('Divided differences (book)', 'من كتاب المادة')),

        page(html`
          <${H2}>${t('The book\'s example: f(9)', 'مثال الكتاب: القيمة عند 9')}</${H2}>
          <${TB} n=${true} head=${true} cols=".6fr 1fr .8fr .8fr .8fr .8fr" rows=${[['x', 'y', '1st', '2nd', '3rd', '4th'], ...BK[0].map((x, i) => [String(x), ...divided(...BK).map(c => i < c.length ? nm(c[i]) : '')])]} />
          ${ex(t('The top row, one by one', 'الصف الأول واحد واحد'), [texd`\tfrac{392-150}{7-5}=121,\quad\tfrac{265-121}{11-5}=24`, texd`\tfrac{32-24}{13-5}=1,\quad\tfrac{1-1}{17-5}=0`])}
          ${ex(t('Put x = 9', 'نعوض بـ 9'), [texd`150+4(121)+4(2)(24)+4(2)(-2)(1)`, texd`=150+484+192-16=\mathbf{810}`], true)}`),

        page(html`<${Fig} name="nu-8-divided" head=${t('Fill it column by column', 'املا الجدول عمود عمود')} />`),

        page(html`
          <${H2}>${t('Lagrange agrees', 'وطريقة Lagrange موافقة')}</${H2}>
          ${ex(t('The same five points, x = 9', 'نفس الخمس نقط عند 9'), [texd`-\tfrac{50}3+\tfrac{3136}{15}+\tfrac{3872}3-\tfrac{2366}3+\tfrac{578}5`, texd`=\mathbf{810}`], true)}
          <${P} small=${true}>${X('No surprise: the interpolating polynomial is <b>unique</b>. Here it is ' + tex`x^3+x^2` + ', whatever road you take.', 'مش صدفة: كثيرة الحدود دي <b>وحيدة</b>. وهي هنا ' + tex`x^3+x^2` + ' من أي طريق.')}</${P}>
          <${Box} kind="watch">${S('The book prints (11 − 8) in one denominator of this example. It must be (11 − 5) ‡.', 'الكتاب كاتب ' + b('(11 − 8)') + ' في مقام من المقامات. والصح ' + b('(11 − 5)') + ' ‡.')}</${Box}>
          <${Talk} who="dev">${X('Five points, but only degree 3?', 'خمس نقط والدرجة 3 بس؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('"At most 4" allows 3. The 4th difference is 0.', 'قلنا 4 <b>بالكتير</b>، فالـ 3 تنفع. والفرق الرابع بصفر.')}</${Talk}>`),

        page(html`<${Box} kind="exam" title=${t('From the book', 'من الكتاب')}>${rq('q-dd', [4, 4], /^Giventhevaluesx:5/, /^Forx=5,7,11/)}</${Box}>`),
        page(html`
          <${Fireside} sub=${t('Newton (Lecture 7) and Lagrange', 'الضيوف: Newton من المحاضرة 7 و Lagrange')} />
          <${Chat} names=${['Newton', 'Lagrange']} lines=${A ? [
            [0, 'أنا أسرع. جدول واحد وخلاص.'], [1, 'لو الخطوات <b>متساوية</b> بس. أنا باخد أي مسافات.'],
            [0, 'بس لازم تختار forward ولا backward، ده تفكير!'], [1, 'أنا مفيش عندي اختيار أصلا. محتاج x و y بس.'],
            [0, 'وإنت بتكتب كسور كتير.'], [1, 'وإنت محتاج h و p وجدول فروق.'],
            [0, 'لو نفس النقط، مين فينا صح؟'], [1, 'إحنا الاتنين. كثيرة الحدود <b>هي هي</b>.']
          ] : [
            [0, 'I am quicker. One table and done.'], [1, 'Only for <b>equal</b> steps. I take any spacing.'],
            [0, 'With me you choose forward or backward. That is thinking!'], [1, 'With me there is no choice to make. I need only x and y.'],
            [0, 'You write a lot of fractions.'], [1, 'You need h, p and a difference table.'],
            [0, 'Same points: which of us is right?'], [1, 'Both. The polynomial is <b>the same</b>.']
          ]} />`, t('Newton or Lagrange', 'أختار مين فيهم')),

        page(html`
          <${H2}>${t('Look at the x row first', 'بص على صف x الأول')}</${H2}>
          <${P} small=${true}>${X('Equal steps and the words "forward" or "backward": <b>Newton</b>. Unequal steps, or the word "Lagrange": <b>this lecture</b>.', 'خطوات متساوية ومكتوب forward أو backward: يبقى <b>Newton</b>. خطوات مش متساوية أو مكتوب Lagrange: يبقى <b>المحاضرة دي</b>.')}</${P}>
          <${Box} kind="pencil" title=${t('Which method? (ours)', 'أنهي طريقة؟ (من عندنا)')}><${Sort} id="s-nl" bins=${[['N', 'Newton'], ['L', 'Lagrange']]} items=${[
            [t('x = 0.1, 0.2, 0.3, 0.4, forward', 'قيم x هي ' + b('0.1, 0.2, 0.3, 0.4') + ' ومكتوب forward'), 0], [t('x = 2, 2.75, 4', 'قيم x هي ' + b('2, 2.75, 4')), 1], [t('x = 0, 1, 2, 5', 'قيم x هي ' + b('0, 1, 2, 5')), 1],
            [t('x = 10, 20, 30, 40, backward', 'قيم x هي ' + b('10, 20, 30, 40') + ' ومكتوب backward'), 0], [t('"by the Lagrange formula", x = 0, 1, 2', 'مكتوب استخدم Lagrange و x هي ' + b('0, 1, 2')), 1]]} /></${Box}>`),

        page(html`
          <${H2}>${t('The usual mistakes', 'الأخطاء المشهورة')}</${H2}>
          <${OL} items=${A ? [
            '<b>تبديل</b> ' + tex`L_0` + ' مع ' + tex`L_1` + '. اختبار: عوض بـ ' + tex`x_0` + ' في ' + tex`L_0` + ' لازم تطلع 1.', '<b>ضياع إشارة المقام</b>، زي ' + tex`2-5=-3` + '. الترتيب دايما: <b>نقطتي ناقص التانية</b>.', '<b>نسيان الضرب في y</b>، أو الضرب في y بتاعة نقطة تانية.', '<b>الآلة على degrees</b> في cos و tan. كل الأمثلة هنا radians.'
          ] : [
            '<b>Swapping</b> ' + tex`L_0` + ' and ' + tex`L_1` + '. Test: ' + tex`x=x_0` + ' in ' + tex`L_0` + ' must give 1.', '<b>Losing the sign</b> of a bottom, such as ' + tex`2-5=-3` + '. Always <b>own node minus other node</b>.', '<b>Forgetting the y value</b>, or taking the y of another node.', '<b>Degrees</b> for cos x and tan x. All the examples are in radians.'
          ]} />
          <${TB} head=${true} cols="1fr 1fr 1fr" rows=${A ? [['', 'Newton', 'Lagrange'], ['المسافات', 'متساوية بس', 'أي مسافات'], ['محتاج', 'جدول فروق و h و p', 'قيم x و y بس'], ['لازم تختار', 'يا forward يا backward', 'مفيش'], ['الناتج', 'واحد', 'واحد']] : [['', 'Newton', 'Lagrange'], ['Spacing of x', 'equal only', 'any'], ['Needs', 'difference table, h and p', 'only x and y'], ['To choose', 'forward or backward', 'none'], ['Polynomial', 'the same', 'the same']]} />`),

        page(html`
          <${Dumb} qa=${A ? [['ينفع أستخدم Lagrange لو الخطوات متساوية؟', 'أيوه، القانون شغال مع أي نقط مختلفة. بس Newton أسرع.'], ['لازم أرتب النقط؟', 'لأ. لو بدلت الترتيب الحدود بس هي اللي بتتبدل، والمجموع زي ما هو ‡.'], ['أفك الأقواس ولا أسيبها؟', 'لو طلب <b>كثيرة الحدود</b> فكها. لو طلب <b>قيمة</b> بس عوض على طول.'], ['هيطلبوا divided differences؟', 'مفيش أي امتحان من اللي معانا طلبها.']] : [['May I use Lagrange when the steps are equal?', 'Yes. It works for any distinct nodes. Newton is only quicker.'], ['Must I sort the points?', 'No. Another order only swaps the terms, and the sum stays the same ‡.'], ['Should I expand the brackets?', 'If they ask for the <b>polynomial</b>, yes. If they ask only for a <b>value</b>, put x in at once.'], ['Will they ask for divided differences?', 'No paper on file does.']]} />`, t('No dumb questions', 'مفيش أسئلة غبية')),

        page(html`<${Box} kind="exam" title=${t('Practice questions (ours)', 'أسئلة تدريب من عندنا')}>${own('o-2', [4, 4, 2, 2], /^ForLagrange'sfunctions/, /^BytheLagrangepolynomialthrough\(0,1\)/, /^Atablehas5points/, /^TrueorFalse:theLagrangeformula/)}</${Box}>`),

        page(html`
          <${Bullets} items=${A ? [
            'الخطوات مش متساوية؟ استخدم Lagrange، من غير h ولا p.', 'كل L بـ <b>1</b> عند نقطتها و <b>صفر</b> عند الباقي.', 'القانون الخطي: ' + tex`\frac{x-x_1}{x_0-x_1}f(x_0)+\frac{x-x_0}{x_1-x_0}f(x_1)` + '.', 'سؤال ' + b('(2, 4), (5, 1)') + ' ناتجه ' + tex`-x+6` + '.', 'العام: ' + tex`P=\sum L_k(x)f(x_k)` + ' والدرجة <b>n بالكتير</b> لـ n زائد 1 نقطة.', 'المقام: <b>نقطتي ناقص التانية</b>، وخلي بالك من السالب.', 'مجموع الأوزان <b>1</b> ‡، والسالب عادي.', 'لو y بصفر الحد كله بيختفي.', 'أسئلة القيمة عند 3: مرة 0.32955 ومرة 21.7.', 'الـ divided differences من الكتاب، وبتدي نفس الناتج.'
          ] : [
            'Unequal steps? Lagrange. No h, no p.', 'Each L is <b>1</b> at its own node and <b>0</b> at the others.', 'Linear: ' + tex`\frac{x-x_1}{x_0-x_1}f(x_0)+\frac{x-x_0}{x_1-x_0}f(x_1)` + '.', 'Points (2, 4), (5, 1): ' + tex`-x+6` + '.', 'General: ' + tex`P=\sum L_k(x)f(x_k)` + ', degree <b>at most n</b> for n + 1 points.', 'Bottom: <b>own node minus other node</b>. Mind the sign.', 'The weights add up to <b>1</b> ‡; a negative one is normal.', 'If y is 0, the whole term is gone.', 'f(3) in the essays: 0.32955 once, 21.7 once.', 'Divided differences (book only) give the same polynomial.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('Any points, any spacing', 'أي نقط وأي مسافات')}</${H1}>
            <${P}>${t('One weight for each point, and they all add up.', 'وزن لكل نقطة، والمجموع هو الإجابة.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [8], t: Date.now() } }}>${t('Take the Lecture 8 quiz', 'حل كويز المحاضرة 8')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 8, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 8, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
