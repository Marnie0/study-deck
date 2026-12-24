// Head First chapter for Statistics Lecture 9 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Tests of hypothesis: H0 and H1, the two errors, the tails, the critical value, the five steps, which test, every example of the slides, the sheet and the book (z, t, proportion), the p-value.
// Every fact, example and number comes from the lecture's notes; analogies and drills marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.stat = H.chapters.stat || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-stat9')) {
    const s = document.createElement('style'); s.id = 'hf-css-stat9';
    s.textContent = `
.hfb .hfp math.tml-display{ margin:.28em 0; overflow:hidden; } .hfb .hfp .mw-d{ margin:.2em 0; line-height:1.9; }
.hfb .hfp math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.22em; }
.hfb .hf-stat9-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 6px; background:var(--paper); }
.hfb .hf-stat9-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-stat9-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; }
.hfb .hf-stat9-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-stat9-ex > p, .hf-ar .hf-stat9-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-stat9-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-stat9-tb > span{ padding:4px 7px; font-size:13.8px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; display:flex; align-items:center; }
.hfb .hf-stat9-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-stat9-tb > span.k{ background:var(--hf-grey); font-weight:600; }
.hfb .hf-stat9-tb.num > span{ justify-content:center; text-align:center; padding:4px 2px; }
.hf-ar .hf-stat9-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-stat9-ol{ display:grid; gap:4px; margin:0; padding:0; list-style:none; counter-reset:s9; }
.hfb .hf-stat9-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.38; color:var(--ink); counter-increment:s9; min-width:0; }
.hfb .hf-stat9-ol li::before{ content:counter(s9); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-stat9-ol li{ padding-left:0; padding-right:26px; line-height:1.58; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-stat9-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-stat9-rp{ display:grid; gap:5px; direction:ltr; }
.hfb .hf-stat9-rp .st{ margin:0 0 2px; font:500 13.5px/1.36 var(--body); color:var(--ink); background:var(--hf-grey); border-left:3px solid var(--hf-line); padding:5px 8px; } .hfb .hf-stat9-rp .st small, .hfb .hf-stat9-rp .q small{ font:600 12.5px/1 var(--body); color:var(--graphite); }
.hfb .hf-stat9-rp .q{ margin:0; font:600 13.8px/1.35 var(--body); color:var(--ink); }
.hfb .hf-stat9-rp .os{ display:grid; gap:4px; margin-top:3px; }
.hfb .hf-stat9-rp .tf{ display:grid; grid-template-columns:minmax(0,1fr) 112px; gap:8px; align-items:center; } .hfb .hf-stat9-rp .tf .os{ margin:0; }
.hfb .hf-stat9-rp .os button{ font:600 13.5px/1.2 var(--body); min-height:32px; padding:3px 4px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; min-width:0; }
.hfb .hf-stat9-rp .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-stat9-rp .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-stat9-rp .w{ margin:0; min-height:56px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-stat9-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-stat9-rp pre{ margin:3px 0 0; font:600 12.6px/1.4 var(--mono); white-space:pre; overflow:hidden; }
.hfb .hf-stat9-svg{ display:block; width:100%; height:auto; direction:ltr; } .hfb .hf-stat9-svg text{ fill:var(--ink); font:600 14.5px var(--body); direction:ltr; unicode-bidi:isolate; } .hfb .hf-stat9-svg text.r{ fill:var(--hf-red); font-weight:800; } .hfb .hf-stat9-svg text.g{ fill:var(--graphite); }
.hfb .hf-stat9-svg .in{ fill:color-mix(in srgb, var(--hf-k) 15%, var(--paper)); } .hfb .hf-stat9-svg .rj{ fill:color-mix(in srgb, var(--hf-red) 55%, var(--paper)); } .hfb .hf-stat9-svg .cv{ fill:none; stroke:var(--hf-k); stroke-width:2.6; } .hfb .hf-stat9-svg .ax{ fill:none; stroke:var(--graphite); stroke-width:1.4; } .hfb .hf-stat9-svg .ct{ fill:none; stroke:var(--hf-red); stroke-width:2; }
.hfb .hf-stat9-game{ border:2px solid var(--hf-line); border-radius:8px; padding:9px 10px; display:grid; gap:7px; background:var(--paper); }
.hfb .hf-stat9-dots{ display:flex; gap:5px; direction:ltr; } .hfb .hf-stat9-dots button{ flex:1 1 0; min-width:0; min-height:30px; padding:0; font:700 13px/1 var(--body); border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; } .hfb .hf-stat9-dots button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-stat9-dots button.no{ border-color:var(--hf-red); color:var(--hf-red); } .hfb .hf-stat9-dots button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-stat9-big{ margin:0; text-align:center; font:700 16px/1.45 var(--body); color:var(--ink); direction:ltr; }
.hfb .hf-stat9-fb{ margin:0; min-height:42px; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-stat9-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; font-size:13.5px; }
`;
    document.head.appendChild(s);
  }

  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const noref = s => String(s).replace(/\s*\(L\d[^()]*\)\s*/g, ' ').trim();
  const Ex = ({ t, k, children }) => html`<div className=${'hf-stat9-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${[].concat(children).filter(Boolean).map((x, i) => html`<p key=${i}>${typeof x === 'string' ? T(x) : x}</p>`)}</div>`;
  const TB = ({ cols, rows, head = true, num }) => html`<div className=${'hf-stat9-tb hf-in' + (num ? ' num' : '')} dir=${num ? 'ltr' : null} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(String(c))}</span>`))}</div>`;
  const OL = ({ items }) => html`<ol className="hf-stat9-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;

  // the doctors' questions, several on a page: a story is printed once, every question is answered on its own, and the reason of the last tap is shown below
  const shortSrc = s => strip(s).replace(/^Exam /, '').replace(' BS', ' · BS');
  function Rapid({ id, qs, cols = 3, story }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null);
    const why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    return html`<div className="hf-stat9-rp hf-in">${story && html`<p className="st">${T(story)} <small>${shortSrc(qs[0][0].src)}</small></p>`}
      ${qs.map(([q], i) => html`<div key=${i} className=${q.o.length === 2 ? 'tf' : ''}><p className="q">${T((i + 1) + '. ' + q.q)} ${!story && q.src && html`<small>${shortSrc(q.src)}</small>`}</p>
        <div className="os" style=${{ gridTemplateColumns: `repeat(${q.o.length === 2 ? 2 : [].concat(cols)[i] || [].concat(cols)[0]}, minmax(0,1fr))` }}>${q.o.map((o, j) => html`<button key=${j} className=${p[i] == null ? '' : j === q.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((ar ? 'سؤال ' : 'Question ') + (last + 1) + ': ' + noref(why)) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }

  const nPdf = x => Math.exp(-x * x / 2), mi = v => String(v).replace('-', '−');
  // a bell curve with its rejection region: tail -1 left, 1 right, 0 both; c = critical value; z = the statistic
  function Bell({ tail, c, z, h = 92, name = 'z' }) {
    const R = Math.max(3.6, z == null ? 0 : Math.abs(z) + .6), X = v => 160 + v / R * 150, B = h - 20, Y = v => B - (B - 22) * nPdf(v), ln = (a, b) => Array.from({ length: 51 }, (_, i) => { const v = a + (b - a) * i / 50; return X(v).toFixed(1) + ' ' + Y(v).toFixed(1); }).join('L'), ar = (a, b) => `M${X(a)} ${B}L${ln(a, b)}L${X(b)} ${B}Z`;
    const cs = tail ? [tail * c] : [-c, c], lab = z == null ? '' : `${name} = ${mi(z)}`, hw = lab.length * 4.4 + 2;
    return html`<svg className="hf-stat9-svg hf-in" viewBox=${'0 0 320 ' + h} role="img" aria-label=${`Bell curve, critical value ${cs.map(mi).join(' and ')}${lab ? ', ' + lab : ''}`}><path className="in" d=${ar(-R, R)} />${tail <= 0 && html`<path className="rj" d=${ar(-R, -c)} />`}${tail >= 0 && html`<path className="rj" d=${ar(c, R)} />`}<path className="cv" d=${'M' + ln(-R, R)} /><path className="ax" d=${`M6 ${B}H314`} />
      ${cs.map(v => html`<g key=${v}><path className="ct" d=${`M${X(v)} ${B + 4}V${B - 28}`} /><text className="r" x=${X(v)} y=${h - 4} textAnchor="middle">${mi(v)}</text></g>`)}
      ${z != null && html`<g><path d=${`M${X(z)} 18V${B}`} stroke="var(--ink)" strokeWidth="1.3" strokeDasharray="3 3" /><circle cx=${X(z)} cy=${B} r="5.5" fill="var(--ink)" /><text x=${Math.max(hw, Math.min(320 - hw, X(z)))} y="13" textAnchor="middle">${lab}</text></g>`}</svg>`;
  }

  // Be the judge (ours): the rule is worked out from the sign in H1, so the answers cannot be mistyped
  const CASES = [['≠', -2.31, 1.96], ['>', 1.41, 1.645], ['<', -2.05, 1.645], ['>', -4, 2.33], ['≠', 2.4, 2.58], ['<', 1.9, 1.645], ['≠', -2.7, 2.58], ['>', 2.05, 1.88]];
  const verdict = ([s, z, c]) => s === '≠' ? Math.abs(z) > c : s === '>' ? z > c : z < -c;
  function Judge() {
    const ar = useAr(), [k, setK] = H.K.useSlot('jd:k', 0), [p, setP] = H.K.useSlot('jd', {}), C = CASES[k], [s, z, c] = C, ans = p[k], v = verdict(C), good = CASES.filter((x, i) => p[i] === verdict(x)).length, rule = s === '≠' ? `|z| > ${c}` : s === '>' ? `z > ${c}` : `z < −${c}`;
    const side = s === '≠' ? '' : z * (s === '>' ? 1 : -1) < 0;
    return html`<div className="hf-stat9-game hf-in"><div className="hf-stat9-dots" role="group" aria-label="Cases">${CASES.map((x, i) => html`<button key=${i} aria-pressed=${String(i === k)} aria-label=${'Case ' + (i + 1)} className=${p[i] == null ? '' : p[i] === verdict(x) ? 'ok' : 'no'} onClick=${() => setK(i)}>${i + 1}</button>`)}</div>
      <p className="hf-stat9-big">H₁: μ ${s} μ₀, z = ${mi(z)}, table: ${c}</p>
      ${ans == null ? html`<svg className="hf-stat9-svg" viewBox="0 0 320 92" aria-hidden="true"><text className="g" x="160" y="50" textAnchor="middle">?</text></svg>` : html`<${Bell} tail=${s === '≠' ? 0 : s === '>' ? 1 : -1} c=${c} z=${z} />`}
      <div className="hf-row"><button className="hf-btn" disabled=${ans != null} onClick=${() => setP(Object.assign({}, p, { [k]: true }))}>${ar ? 'أرفض ' : 'Reject '}<bdi>H₀</bdi></button><button className="hf-btn" disabled=${ans != null} onClick=${() => setP(Object.assign({}, p, { [k]: false }))}>${ar ? 'ما أرفضش' : 'Do not reject'}</button><span className="hf-score"><bdi dir="ltr">${good} / ${CASES.length}</bdi></span></div>
      <p className="hf-stat9-fb">${ans == null ? (ar ? 'بص على العلامة الأول، وبعدين الرقم.' : 'Look at the sign first, then at the number.') : T(ar ? `${ans === v ? 'صح!' : 'مش كده.'} القاعدة: ارفض لو <bdi dir="ltr">${rule.replace(/</g, '&lt;')}</bdi>.${side ? ' وهنا المحسوبة في الناحية العكس، فمفيش رفض.' : ''}` : `${ans === v ? 'Right!' : 'No.'} The rule: reject if ${rule.replace(/</g, '&lt;')}.${side ? ' Here z is on the opposite side, so there is no rejection.' : ''}`)}</p>
      <div className="hf-row"><button className="hf-btn" disabled=${k === CASES.length - 1} onClick=${() => setK(k + 1)}>${ar ? 'اللي بعدها' : 'Next case'}</button><button className="hf-btn" onClick=${() => { setP({}); setK(0); }}>${ar ? 'من الأول' : 'Start again'}</button></div></div>`;
  }

  H.chapters.stat[9] = {
    title: 'Tests of Hypothesis', kicker: 'Chapter 9', run: 'reject or not?',
    ar: { title: 'اختبار الفروض', kicker: 'الفصل 9', run: 'نرفض ولا لأ؟' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, Reveal, Grow, Gap, UL, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 9), arQ = ((window.AR && window.AR.stat && window.AR.stat.lectures && window.AR.stat.lectures[9]) || {}).quiz || [];
      const norm = s => strip(s).replace(/[\s\u2061]+/g, '');   // the pattern sees a question without spaces and tags
      const find = (re, own) => { const hit = lec.quiz.map((x, i) => i).filter(i => !lec.quiz[i].src === !!own && re.test(norm(lec.quiz[i].q))); if (window.HFLOG) window.HFLOG.push([String(re), hit]); return hit.length ? hit[0] : -1; };
      const get = (re, from, own) => { const i = find(re, own), q = lec.quiz[i]; if (!q) return null; const c = from ? q.q.search(from) : 0; if (c < 0) throw new Error('no such part: ' + from); return [c ? Object.assign({}, q, { q: q.q.slice(c) }) : q, arQ[i]]; };
      const rq = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(r => get(r)).filter(Boolean)} />`;
      const own = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(r => get(r, null, true)).filter(Boolean)} />`;
      const sq = (id, cols, story, ...res) => html`<${Rapid} id=${id} cols=${cols} story=${story} qs=${res.map(([r, from]) => get(r, from)).filter(Boolean)} />`;
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small hf-in">${X(en, ar)}</p>`;
      const ex = (tt, lines, k) => html`<${Ex} t=${tt} k=${k}>${lines}</${Ex}>`;
      const exam = (el, title) => html`<${Box} kind="exam" title=${title}>${el}</${Box}>`;
      const watch = (en, ar) => html`<${Box} kind="watch">${S(en, ar)}</${Box}>`;
      const b = s => '<bdi dir="ltr">' + s + '</bdi>';

      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('A company says: "our battery lives at least 65 months". You try 15 batteries and get 63 on average. Is the company lying, or were you just unlucky?', 'شركة بتقول «البطارية بتاعتنا بتعيش 65 شهر على الأقل». جربت 15 بطارية وطلع المتوسط 63. الشركة بتكدب، ولا إنت حظك وحش بس؟')}</${Box}>
          <${P} small=${true}>${X('A sample is <b>never</b> exactly equal to the claim. This chapter tells you when the difference is <b>too big to be luck</b>. (You will solve these batteries yourself.)', 'العينة <b>عمرها</b> ما هتطلع زي الادعاء بالظبط. الفصل ده بيقولك إمتى الفرق يبقى <b>أكبر من إنه يكون حظ</b>. (وهتحل مسألة البطاريات بنفسك.)')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A misprint in the slides, sheet or book, corrected, or a small addition of ours.', 'غلطة مطبوعة في السلايدز أو الشيت أو الكتاب واتصلّحت، أو إضافة صغيرة من عندنا.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('You need from Lecture 8: the standard error σ/√n.', 'محتاج من محاضرة 8: الـ standard error.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">9</span><span className="t">${A ? html`الفصل التاسع<br/>اختبار الفروض` : html`Chapter nine<br/>Tests of hypothesis`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Innocent Until the Sample Speaks', 'بريء لحد ما العينة تتكلم')}</${H1}></div>
          <${Talk} who="scales">${X('Every claim enters my court as <b>innocent</b>. I need strong evidence to say it is false.', 'أي ادعاء بيدخل المحكمة عندي وهو <b>بريء</b>. ولازم دليل قوي عشان أقول إنه غلط.')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${X('And the evidence is the sample?', 'والدليل هو العينة؟')}</${Talk}>
          <${Talk} who="scales">${X('Yes. One number, z or t, says how far it is from the claim. One line on the curve decides.', 'أيوه. رقم واحد، z أو t، بيقول العينة بعيدة عن الادعاء قد إيه. وخط واحد على المنحنى بيقرر.')}</${Talk}>
          <${Grow} />
          <${Hand}>${t('The court is the book\'s own picture. Keep it in your head.', 'المحكمة دي تشبيه الكتاب نفسه. خليها في دماغك.')}</${Hand}>`, t('What a hypothesis is', 'يعني إيه فرض')),

        page(html`
          <${H1}>${t('What is a hypothesis?', 'يعني إيه hypothesis؟')}</${H1}>
          <${Def}>${X('<b>Hypothesis:</b> a statement about the value of a <b>population parameter</b> developed for the purpose of testing.', 'الـ <b>hypothesis</b>: جملة عن قيمة <b>population parameter</b> بنقولها عشان نختبرها. والتعريف بالإنجليزي:<span class="ltr">"A statement about the value of a population parameter developed for the purpose of testing."</span>')}</${Def}>
          ${S('Slide example: "The mean monthly income for systems analysts is 3625."', 'مثال السلايد: متوسط الدخل الشهري لمحللي النظم 3625.')}
          <${Def}>${X('<b>Hypothesis testing</b> (book): a procedure based on <b>sample evidence and probability theory</b> to determine whether the hypothesis is a <b>reasonable</b> statement.', 'الـ <b>hypothesis testing</b> (الكتاب): طريقة مبنية على <b>دليل من العينة ونظرية الاحتمالات</b>، بنعرف بيها الفرض ده كلام <b>معقول</b> ولا لأ.')}</${Def}>
          <${Hand}>${t('We hold only a sample. We speak about everybody.', 'معانا عينة بس، وبنتكلم عن الناس كلها.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Two sides in court', 'طرفين في المحكمة')}</${H1}>
          <${TB} head=${false} cols="auto 1fr" rows=${[[tex`H_0`, t('<b>Null hypothesis:</b> a claim about a population parameter that is <b>assumed to be true until it is declared false</b>.', 'الـ <b>null hypothesis</b>: كلام عن الـ population بنعتبره <b>صح لحد ما يثبت إنه غلط</b>.')], [tex`H_1`, t('<b>Alternative hypothesis:</b> a claim about a population parameter that will be true <b>if the null hypothesis is false</b>.', 'الـ <b>alternative hypothesis</b>: كلام بيبقى صح <b>لو الـ null طلع غلط</b>.')]]} />
          ${S('So when ' + tex`H_0` + ' is rejected, ' + tex`H_1` + ' is accepted.', 'يعني لما نرفض ' + tex`H_0` + ' بنقبل ' + tex`H_1` + '.')}
          <${Box} kind="watch"><${TB} cols="1fr 1fr" num=${true} rows=${[[tex`H_0`, tex`H_1`], [tex`=\quad\ge\quad\le`, tex`\ne\quad<\quad>`]]} /><${Gap} h=${5} />${S('<b>"Equal" always lives in ' + tex`H_0` + '.</b> A choice with ' + tex`<` + ' or ' + tex`>` + ' in ' + tex`H_0` + ' is wrong.', '<b>علامة اليساوي دايمًا في ' + tex`H_0` + '.</b> أي اختيار فيه ' + tex`<` + ' أو ' + tex`>` + ' لوحدها في ' + tex`H_0` + ' اشطبه.')}</${Box}>
          ${S('And only ' + tex`\mu` + ' or ' + tex`p` + ': ' + tex`H_0:\bar{x}=50` + ' is <b>not</b> a hypothesis. We already know ' + tex`\bar{x}` + ' from the sample.', 'والفرض بيتكتب بـ ' + tex`\mu` + ' أو ' + tex`p` + ' بس. لو كتبت ' + tex`H_0:\bar{x}=50` + ' ده <b>مش</b> فرض، لأن ' + tex`\bar{x}` + ' إحنا حاسبينه وعارفينه.')}`),

        page(html`${exam(rq('r-def', [2, 2, 2], /^Astatementmadeaboutapopulation/, /^Iftheassumedhypothesisistestedforrejectionconsideringittobetrue,itiscalled$/, /^Ifthenullhypothesisisfalse,thenwhich/))}`),

        page(html`${exam(rq('r-def2', [1], /^Atestofhypothesisisalwaysabout/, /iscalledcompositehypothesis/))}
          <${Talk} who="dev">${X('So a hypothesis is about the <b>parameter</b>, and the sample is only the witness.', 'يعني الفرض عن الـ <b>parameter</b>، والعينة مجرد شاهد.')}</${Talk}>`),

        page(html`
          <${H1}>${t('Even a good judge makes mistakes', 'حتى القاضي الشاطر بيغلط')}</${H1}>
          <${TB} cols="1fr 1.15fr 1.15fr" rows=${[[t('Decision', 'القرار'), t(tex`H_0` + ' is true', 'الفرض صح'), t(tex`H_0` + ' is false', 'الفرض غلط')], [t('Do not reject', 'ما رفضناش'), t('Correct decision', 'قرار سليم'), t('<b>Type II</b> or β error', 'غلطة <b>Type II</b> (بيتا)')], [t('Reject', 'رفضنا'), t('<b>Type I</b> or α error', 'غلطة <b>Type I</b> (ألفا)'), t('Correct decision', 'قرار سليم')]]} />
          ${ex('Type I error', [t('A <b>true</b> null hypothesis is <b>rejected</b>. Its probability is ' + tex`\alpha` + ', the <b>significance level</b>. In court: an innocent person is convicted.', 'فرض <b>صح</b> و <b>رفضناه</b>. احتمالها ' + tex`\alpha` + '، وده هو الـ <b>significance level</b>. في المحكمة: بريء واتسجن.')], true)}
          ${ex('Type II error', [t('A <b>false</b> null hypothesis is <b>not rejected</b>. Its probability is ' + tex`\beta` + '. In court: a guilty person goes home.', 'فرض <b>غلط</b> و <b>ما رفضناهوش</b>. احتمالها ' + tex`\beta` + '. في المحكمة: مذنب وخد براءة.')])}
          <${Hand}>${t('Our trick: I = Innocent in jail.', 'حيلة من عندنا: حرف I يعني Innocent، بريء اتظلم.')}</${Hand}>`, t('The two errors', 'النوعين من الغلط')),

        page(html`<${Fig} name="st-court" head=${t('Hold 100 trials and count the errors', 'اعمل 100 محاكمة وعد الغلطات')} />`),

        page(html`
          <${H2}>${t('Confidence and significance', 'الثقة والمعنوية')}</${H2}>
          ${ex(null, [texd`\text{confidence level}=1-\alpha`], true)}
          <${TB} num=${true} cols="1fr 1fr 1fr 1fr" rows=${[[t('confidence', 'الثقة'), '95%', '98%', '99%'], [tex`\alpha`, '0.05', '0.02', '0.01']]} />
          ${S('An exam may give either one.', 'الامتحان ممكن يديك أي واحد فيهم.')}
          <${Box} kind="pencil" title=${t('Which error is it? (ours)', 'أنهي غلطة؟ (تدريب)')}><${Sort} id="s-err" bins=${[['I', 'Type I'], ['II', 'Type II'], ['✓', t('correct', 'قرار سليم')]]} items=${A ? [['ظبطنا ماكينة سليمة.', 0], ['سيبنا ماكينة خربانة.', 1], ['بريء وخد براءة.', 2], ['رفضنا 50، وهو فعلًا 50.', 0], ['ما رفضناش 50، وهو 53.', 1]] : [['We adjust a machine that is fine. ' + tex`H_0` + ': it is fine.', 0], ['We leave a bad machine alone.', 1], ['An innocent person is acquitted.', 2], ['We reject ' + tex`\mu=50` + ', and it really is 50.', 0], ['We do not reject ' + tex`\mu=50` + ', but it is 53.', 1]]} /></${Box}>`),

        page(html`${exam(rq('r-err', [2, 2, 2], /^Therejectionprobabilityofthenull/, /^Type1erroroccurs/, /^AtypeIIerrorismade/))}`),

        page(html`
          <${H1}>${t('H₁ points at the red zone', 'العلامة بتشاور على الرفض')}</${H1}>
          ${S('The <b>alternative hypothesis</b> decides the type of test. Its sign is an arrow:', 'الـ <b>alternative hypothesis</b> هو اللي بيحدد نوع الاختبار. علامته سهم:')}
          <${TB} cols="1.05fr 1fr 1fr 1fr" rows=${[['', 'Two-tailed', 'Left-tailed', 'Right-tailed'], [tex`H_0`, tex`=`, tex`=` + ' / ' + tex`\ge`, tex`=` + ' / ' + tex`\le`], [tex`H_1`, tex`\ne`, tex`<`, tex`>`], [t('reject in', 'الرفض'), t('both tails', 'الناحيتين'), t('left tail', 'الشمال'), t('right tail', 'اليمين')], [t('area', 'المساحة'), t(tex`\alpha/2` + ' each', 'كل ناحية ' + tex`\alpha/2`), tex`\alpha`, tex`\alpha`]]} />
          <${Bell} tail=${0} c=${1.96} h=${70} /><${Bell} tail=${1} c=${1.645} h=${70} />
          ${S('<b>One-tailed</b> = one rejection region. <b>Two-tailed</b> = two regions, and ' + tex`\alpha` + ' is divided equally.', 'الـ <b>one-tailed</b> منطقة رفض واحدة. والـ <b>two-tailed</b> منطقتين، و ' + tex`\alpha` + ' بتتقسم عليهم بالتساوي.')}`, t('Tails', 'ناحية ولا ناحيتين')),

        page(html`<${Fig} name="st-tails" head=${t('Move the sign, move α, move z', 'غيّر العلامة وغيّر α وحرّك z')} />`),

        page(html`
          <${H1}>${t('Find the sign in the words', 'العلامة مستخبية في الكلام')}</${H1}>
          <${TB} cols="1.35fr 1fr auto" rows=${[[t('The words', 'الكلام'), t('mean', 'معناه'), t('test', 'الاختبار')], [t('is different from, has changed, is not, whether or not it equals', 'مختلف، اتغير، مش بيساوي ' + b('(has changed, is different)')), tex`H_1:\ne`, t('two', 'ناحيتين')], [t('at least 65', 'على الأقل 65 ' + b('(at least)')), tex`H_0:\mu\ge65`, t('left', 'شمال')], [t('not more than 10, at most 10', 'مش أكتر من 10 ' + b('(at most)')), tex`H_0:\mu\le10`, t('right', 'يمين')], [t('40% or more', '40% أو أكتر'), tex`H_0:p\ge0.40`, t('left', 'شمال')], [t('has increased, over 22, higher than 600', 'زاد، أكتر من 22، أعلى من 600'), tex`H_1:>`, t('right', 'يمين')], [t('has decreased, less than', 'قل، أقل من'), tex`H_1:<`, t('left', 'شمال')]]} />
          ${watch('Words that <b>contain equality</b> go to ' + tex`H_0` + ', the others to ' + tex`H_1` + '.', 'الكلام اللي <b>فيه يساوي</b> بيروح ' + tex`H_0` + '، واللي مفيهوش بيروح ' + tex`H_1` + '.')}`),

        page(html`
          <${Box} kind="pencil">${S('Read the claim, choose the sign of ' + tex`H_1` + '.', 'اقرا الكلام واختار علامة ' + tex`H_1` + '.')}<${Sort} id="s-sign" bins=${[['≠', '≠'], ['<', '<'], ['>', '>']]} items=${A ? [['السن الحالي <b>مختلف</b> عن 48؟', 0], ['بتعيش <b>على الأقل</b> 65 شهر', 1], ['الشرايح التالفة <b>مش أكتر</b> من 4%', 2], ['طول الطلبة <b>زاد</b> عن 145', 2], ['الإنتاج <b>اتغير</b> عن 200', 0], ['محتاج <b>على الأقل</b> 80% من الأصوات', 1], ['هتخس <b>أكتر من</b> 22 رطل', 2]] : [['Is the mean age <b>different</b> from 48?', 0], ['Good for <b>at least</b> 65 months', 1], ['<b>Not more than</b> 4% are defective', 2], ['The height has <b>increased</b> from 145', 2], ['Production <b>has changed</b> from 200', 0], ['He needs <b>at least</b> 80% of the votes', 1], ['You lose <b>over</b> 22 pounds', 2]]} /></${Box}>
          ${S('<b>Same thing, two styles:</b> the book writes ' + tex`H_0:\mu=\mu_0` + ' even for a one-tailed test; the slides write ' + tex`\ge` + ' or ' + tex`\le` + '. Both are right: the number in the formula is the same.', '<b>نفس الحاجة بشكلين:</b> الكتاب بيكتب ' + tex`H_0:\mu=\mu_0` + ' حتى لو ناحية واحدة، والسلايدز بتكتب ' + tex`\ge` + ' أو ' + tex`\le` + '. الاتنين صح، والرقم في القانون واحد.')}`),

        page(html`
          <${H1}>${t('Two numbers meet', 'رقمين بيتقابلوا')}</${H1}>
          ${ex(t('Test statistic: from the sample', 'الـ test statistic: من العينة'), [t('The observed value of z or t (' + tex`z_{cal}` + '), used to determine whether to reject ' + tex`H_0` + '. It is the <b>rule or formula</b> of the test:', 'القيمة المحسوبة (' + tex`z_{cal}` + ')، وبيها بنقرر نرفض ' + tex`H_0` + ' ولا لأ. وهي <b>قانون</b> الاختبار:'), texd`\frac{\text{observed}-\text{expected}}{\text{standard error}}`, t('Standard error of the mean: ' + tex`\sigma/\sqrt{n}` + '.', 'والـ standard error للمتوسط هو ' + tex`\sigma/\sqrt{n}` + '.')], true)}
          ${ex(t('Critical value: from a table', 'الـ critical value: من الجدول'), [t('The <b>point where the null hypothesis gets rejected</b> (' + tex`z_{tab}` + ', critical point). It separates the rejection region from the non-rejection region.', '<b>النقطة اللي عندها بيترفض الفرض</b> (' + tex`z_{tab}` + ' أو critical point). بتفصل منطقة الرفض عن منطقة عدم الرفض.')])}
          <${Talk} who="curve">${X('One is my <b>ball</b>, the other is my <b>red line</b>. (Our picture.)', 'واحدة هي <b>الكورة</b>، والتانية هي <b>الخط الأحمر</b>. (تشبيه من عندنا.)')}</${Talk}>`, t('Critical value and statistic', 'الحرجة والمحسوبة')),

        page(html`${exam(rq('r-cv', [2, 1], /^Thepointwherethenullhypothesisgetsrejectediscalled$/, /^Acriticalvalueisthevalue/))}`),

        page(html`${exam(rq('r-cv2', [2, 2], /^Thetypeoftestisdefined/, /^Whichofthefollowingisdefinedastheruleorformula/, /getsrejectediscalledcriticalvalue/))}`),

        page(html`
          <${H1}>${t('The five steps', 'الخمس خطوات')}</${H1}>
          <${OL} items=${A ? ['اكتب ' + tex`H_0` + ' و ' + tex`H_1` + '.<span class="ltr">State the hypotheses</span>', 'حدد مستوى المعنوية.<span class="ltr">Select the level of significance</span>', 'اختار الـ test statistic واحسبه.<span class="ltr">Select the test statistic</span>', 'اكتب قاعدة القرار.<span class="ltr">Formulate the decision rule</span>', 'خد القرار وفسّره.<span class="ltr">Make a decision and interpret the result</span>'] : ['State ' + tex`H_0` + ' and ' + tex`H_1` + '.', 'Select the <b>level of significance</b>.', 'Select the <b>test statistic</b> (and calculate it).', 'Formulate the <b>decision rule</b>.', 'Make a <b>decision</b> and interpret the result.']} />
          ${ex(t('Other wording (small samples, ANOVA)', 'صيغة تانية (العينات الصغيرة و ANOVA)'), [t('1 state the hypotheses, 2 select the distribution, 3 determine the rejection and non-rejection regions, 4 calculate the test statistic, 5 make a decision.', 'بالترتيب: الفرضين، ثم التوزيع، ثم مناطق الرفض وعدم الرفض، ثم المحسوبة، ثم القرار.')])}
          <${Hand}>${t('Both lists are the course\'s own. Write one of them, complete.', 'الصيغتين من المنهج. اكتب واحدة منهم كاملة.')}</${Hand}>`, t('The five steps', 'الخمس خطوات')),

        page(html`
          <${H2}>${t('Step 4 in detail: the rule', 'خطوة 4 بالتفصيل: القاعدة')}</${H2}>
          <${TB} cols="auto 1fr" rows=${[[t('test', 'الاختبار'), t('reject ' + tex`H_0` + ' if', 'ارفض ' + tex`H_0` + ' لو')], [t('two-tailed', 'ناحيتين'), tex`|z_{cal}|>z_{\alpha/2}`], [t('right-tailed', 'يمين'), tex`z_{cal}>z_{\alpha}`], [t('left-tailed', 'شمال'), tex`z_{cal}<-z_{\alpha}`]]} />
          ${watch('The slides compare ' + tex`|z_{cal}|` + ' with ' + tex`z_{tab}` + ' in one-tailed examples too. That works only when z is on the side ' + tex`H_1` + ' points to. If ' + tex`H_1:\mu>10` + ' and ' + tex`z=-4` + ', do <b>not</b> reject ‡.', 'السلايدز بتقارن ' + tex`|z_{cal}|` + ' بالجدول حتى في الناحية الواحدة. ده يمشي بس لو z في الناحية اللي ' + tex`H_1` + ' بيشاور عليها. لو ' + tex`H_1:\mu>10` + ' وطلعت ' + tex`z=-4` + ' يبقى <b>مفيش</b> رفض ‡.')}
          <${Bell} tail=${1} c=${2.05} z=${-4} h=${92} />`),

        page(html`
          <${H2}>${t('How to say it', 'القرار بيتقال إزاي')}</${H2}>
          ${ex(t('In the red zone', 'جوه المنطقة الحمرا'), [t('"Reject ' + tex`H_0` + ' and accept ' + tex`H_1` + '."', 'نرفض ' + tex`H_0` + ' ونقبل ' + tex`H_1` + '.')], true)}
          ${ex(t('Outside it', 'برّاها'), [t('"Do not reject (fail to reject) ' + tex`H_0` + '."', 'مش هنرفض ' + tex`H_0` + '، وبالإنجليزي ' + b('fail to reject') + '.')])}
          <${Talk} who="dev">${X('So ' + tex`H_0` + ' is proved?', 'يعني ' + tex`H_0` + ' كده اتأكد؟')}</${Talk}>
          <${Talk} who="scales" flip=${true}>${X('No! The sample did not give <b>enough evidence</b>. "Not guilty" is not "proved innocent" ‡.', 'لأ! العينة ما جابتش <b>دليل كفاية</b>. «براءة لعدم كفاية الأدلة» مش معناها إنه بريء فعلًا ‡.')}</${Talk}>`),

        page(html`<${H2}>${t('Be the judge', 'إنت القاضي')}</${H2}><${Judge} />
          <${Hand}>${t('Our own drill. Cases 4 and 6 are the trap.', 'تدريب من عندنا. القضية 4 و 6 هما الفخ.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Reading the normal table', 'اقرا جدول الـ normal')}</${H1}>
          ${S('The course\'s table gives the area <b>from 0 to z</b>. So:', 'جدول المنهج بيدي المساحة <b>من صفر لحد z</b>. يبقى:')}
          <${TB} cols="1fr 1fr" num=${true} rows=${[[t('one-tailed', 'ناحية واحدة'), t('two-tailed', 'ناحيتين')], [tex`0.5-\alpha`, tex`0.5-\alpha/2`]]} />
          ${S('Look for that area <b>inside</b> the table, then read z from the edges.', 'دوّر على المساحة دي <b>جوه</b> الجدول، وبعدين اقرا z من الأطراف.')}
          ${ex(t('Slide: α = 0.01, two-tailed', 'السلايد: 0.01 من ناحيتين'), [texd`0.01/2=0.005`, texd`0.5-0.005=0.4950`, t('The slide marks 0.4951 (row 2.5, column 0.08): <b>z = ±2.58</b>. (0.4949 at 2.57 is just as close.)', 'السلايد معلّمة على 0.4951 (صف 2.5 وعمود 0.08): ' + b('<b>z = ±2.58</b>') + '. (و 0.4949 عند 2.57 قريبة زيها.)')], true)}
          ${ex(t('α = 0.05, one-tailed', 'ألفا 0.05 من ناحية واحدة'), [t('0.4500 is exactly between 1.64 (.4495) and 1.65 (.4505). The course uses 1.64, 1.645 and 1.65: <b>take the one the question gives</b>.', 'المساحة 0.4500 بالظبط بين 1.64 و 1.65. المنهج بيستخدم 1.64 و 1.645 و 1.65، <b>خد اللي السؤال مديهولك</b>.')])}`, t('Critical values from the tables', 'القيم الحرجة من الجداول')),

        page(html`<${Fig} name="st-crit-table" head=${t('Three trips into the tables', 'تلات رحلات جوه الجداول')} />`),

        page(html`
          <${H2}>${t('The five z values of every exam', 'قيم z بتاعة كل امتحان')}</${H2}>
          <${TB} num=${true} cols="1fr 1fr 1fr" rows=${[[tex`\alpha`, 'one-tailed', 'two-tailed'], ['0.10', '1.28', '1.645'], ['0.05', '1.645', '1.96'], ['0.03', '1.88', '2.17'], ['0.02', '2.05', '2.33'], ['0.01', '2.33', '2.58']]} />
          ${S('Left-tailed? The same number with a <b>minus</b>.', 'الاختبار شمال؟ نفس الرقم بس <b>بالسالب</b>.')}
          <${Box} kind="brain">${S('1.645 and 2.33 appear <b>twice</b> in the table. Why?', 'الرقمين 1.645 و 2.33 مكررين <b>مرتين</b> في الجدول. ليه؟')}<${Reveal} id="b-dup">${S('0.10 in two tails leaves 0.05 in each one, the same line as 0.05 in one tail. The same for 0.02 and 0.01.', 'لأن 0.10 على ناحيتين يعني 0.05 في كل ناحية، ونفس الخط بتاع 0.05 في ناحية واحدة. ونفس الكلام في 0.02 و 0.01.')}</${Reveal}></${Box}>`),

        page(html`
          <${H2}>${t('The t table wants two things', 'جدول t عايز حاجتين')}</${H2}>
          ${ex(null, [texd`\alpha\quad\text{and}\quad df=n-1`], true)}
          ${S('The course file has <b>two pages</b>: one for one-tailed tests, one for two-tailed tests. Open the right page first.', 'ملف المنهج فيه <b>صفحتين</b>: واحدة للـ one-tailed وواحدة للـ two-tailed. افتح الصفحة الصح الأول.')}
          ${ex(t('n = 25, α = 0.01, two-tailed', 'العينة 25 و ألفا 0.01 من ناحيتين'), [texd`df=25-1=24`, texd`t=\pm2.797`])}
          ${ex(t('Your α is not a column?', 'ألفا بتاعتك مالهاش عمود؟'), [t('Two-tailed 0.02 has no column. Use the <b>one-tailed page with ' + tex`\alpha/2` + '</b>: 0.01 at ' + tex`df=25` + ' gives <b>2.485</b>.', 'لو 0.02 من ناحيتين مش موجودة، روح <b>صفحة الناحية الواحدة عند ' + tex`\alpha/2` + '</b>: عند 0.01 و ' + tex`df=25` + ' تطلع <b>2.485</b>.')])}
          ${watch('On the two-tailed page the column is ' + tex`\alpha` + ' itself. Do not halve it a second time.', 'في صفحة الـ two-tailed العمود هو ' + tex`\alpha` + ' نفسها. ما تقسمهاش مرة تانية.')}`),

        page(html`
          <${H1}>${t('z or t?', 'أستخدم z ولا t؟')}</${H1}>
          <${TB} head=${false} cols="auto 1fr" rows=${[['<b>z</b>', t('if ' + tex`\sigma` + ' of the population is known <b>or</b> the sample is greater than 30', 'لو ' + tex`\sigma` + ' بتاعة الـ population معروفة <b>أو</b> العينة أكبر من 30')], ['<b>t</b>', t('if ' + tex`\sigma` + ' is unknown <b>and</b> the sample is less than 30', 'لو ' + tex`\sigma` + ' مش معروفة <b>و</b> العينة أقل من 30')]]} />
          ${S('Ask in this order:', 'اسأل بالترتيب ده:')}
          <${OL} items=${A ? ['متوسط ولا <b>نسبة مئوية</b>؟ النسبة ليها اختبار proportion.', 'لو متوسط: معاك ' + tex`\sigma` + ' بتاعة الـ <b>population</b>؟ أيوه يبقى z.', 'معاك ' + tex`s` + ' بتاعة العينة بس؟ بص على n: أكبر من 30 يبقى z، أقل من 30 يبقى t.'] : ['A mean or a <b>percentage</b>? A percentage means the proportion test.', 'A mean: is ' + tex`\sigma` + ' of the <b>population</b> given? Yes: z.', 'Only the sample\'s ' + tex`s` + '? Look at n: more than 30 is z, less than 30 is t.']} />
          ${watch('The word is <b>and</b>: t needs both. A sample of 20 with a known ' + tex`\sigma` + ' is still z.', 'الكلمة هي <b>و</b>: عشان t لازم الشرطين. عينة 20 ومعاها ' + tex`\sigma` + ' معروفة تبقى z برضه.')}`, t('Which test?', 'أنهي اختبار؟')),

        page(html`<${Fig} name="st-which-test" head=${t('Answer three questions', 'جاوب على تلات أسئلة')} />`),

        page(html`
          <${H2}>${t('σ or s? Listen to the sentence', 'سيجما ولا s؟ اسمع الجملة')}</${H2}>
          <${TB} cols="1.7fr auto" rows=${[[t('The question says', 'السؤال بيقول'), t('it is', 'يبقى')], ['<bdi dir="ltr">"the population standard deviation is"</bdi>', tex`\sigma`], ['<bdi dir="ltr">"the standard deviation of <b>all</b> such calls"</bdi>', tex`\sigma`], ['<bdi dir="ltr">"is known to be"</bdi>', tex`\sigma`], ['<bdi dir="ltr">"a sample of 25 showed a mean of 46 <b>with</b> a standard deviation of 5"</bdi>', tex`s`]]} />
          ${ex(t('Exactly n = 30?', 'العينة 30 بالظبط؟'), [t('The lecture says z for ' + tex`n>30` + ', t for ' + tex`n<30` + '. The revision sheet writes "large" as ' + tex`n\ge30` + '. So 30 is large: z.', 'المحاضرة: z لو ' + tex`n>30` + ' و t لو ' + tex`n<30` + '. وورقة المراجعة بتكتب الكبيرة ' + tex`n\ge30` + '. يبقى 30 كبيرة: z.')])}
          ${ex(t('Two samples?', 'عينتين؟'), [t('Not in this course: not in the lectures, the sheets, the book chapter or the past papers we have. It goes from <b>one</b> sample to <b>three or more</b> means (ANOVA).', 'مش في المنهج: لا في المحاضرات ولا الشيتات ولا فصل الكتاب ولا الامتحانات اللي معانا. بينط من عينة <b>واحدة</b> لـ <b>3 متوسطات أو أكتر</b> (ANOVA).')])}`),

        page(html`
          <${H2}>${t('The whole choice in one table', 'الاختيار كله في جدول')}</${H2}>
          <${TB} cols="1.25fr 1fr" rows=${[[t('The question', 'السؤال'), t('Use', 'استخدم')], [t('one mean, ' + tex`\sigma` + ' known (normal population if n is small)', 'متوسط، و ' + tex`\sigma` + ' معروفة (normal لو العينة صغيرة)'), tex`z=\frac{\bar{x}-\mu}{\sigma/\sqrt{n}}`], [t('one mean, ' + tex`\sigma` + ' unknown, ' + tex`n>30`, 'متوسط، ' + tex`\sigma` + ' مش معروفة، ' + tex`n>30`), tex`z=\frac{\bar{x}-\mu}{s/\sqrt{n}}`], [t('one mean, ' + tex`\sigma` + ' unknown, ' + tex`n<30` + ', normal population', 'متوسط، ' + tex`\sigma` + ' مش معروفة، ' + tex`n<30` + ' و normal'), tex`t=\frac{\bar{x}-\mu}{s/\sqrt{n}}`], [t('one proportion, ' + tex`np>5` + ' and ' + tex`nq>5`, 'نسبة، و ' + tex`np>5` + ' و ' + tex`nq>5`), tex`z=\frac{\hat{p}-p}{\sqrt{pq/n}}`], [t('three or more means, same variance', '3 متوسطات أو أكتر بنفس التباين'), 'ANOVA, ' + tex`F`]]} />`),

        page(html`
          <${Box} kind="pencil">${S('All from the lecture, the sheet or the book. Choose the test.', 'كلهم من المحاضرة أو الشيت أو الكتاب. اختار الاختبار.')}<${Sort} id="s-test" bins=${[['z', 'z'], ['t', 't'], ['p', t('proportion', 'proportion')]]} items=${A ? [['العينة 25، والانحراف في العينة 5', 1], ['العينة 50، و ' + tex`\sigma=16`, 0], ['14 شريحة تالفة من 200', 2], ['العينة 56، و ' + tex`s=10.2`, 0], ['العينة 20، و ' + tex`\sigma=7` + ' و normal', 0], ['العينة 15، و ' + tex`s=2`, 1], ['نسبة 29% من 400 شخص', 2]] : [['n = 25, sample standard deviation 5', 1], ['n = 50, ' + tex`\sigma=16`, 0], ['14 of 200 chips are defective', 2], ['n = 56, ' + tex`s=10.2`, 0], ['n = 20, normal, ' + tex`\sigma=7`, 0], ['n = 15, ' + tex`s=2`, 1], ['29% of 400 people', 2]]} /></${Box}>`),

        page(html`
          <${H1}>${t('Slide 1: two-tailed', 'مثال 1: ناحيتين')}</${H1}>
          ${ex(null, [texd`\mu=50,\ \bar{x}=49,\ \sigma=5,\ n=36,\ \alpha=0.05`])}
          <${OL} items=${[t('', 'الفرضين: ') + tex`H_0:\mu=50` + t(', ', '، و ') + tex`H_1:\mu\ne50`, t('Two tails: ', 'ناحيتين: ') + tex`0.05/2=0.025` + t(' in each', ' في كل واحدة'), t('', 'المحسوبة:') + texd`z=\frac{49-50}{5/\sqrt{36}}=\frac{-1}{0.8333}=-1.2`, t('Reject if ', 'ارفض لو ') + tex`|z|>1.96`, t(tex`1.2` + ' is not greater than 1.96: <b>do not reject ' + tex`H_0` + '</b>.', 'الـ 1.2 مش أكبر من 1.96: <b>مش هنرفض ' + tex`H_0` + '</b>.')]} />
          <${Bell} tail=${0} c=${1.96} z=${-1.2} />
          ${watch('The 2023 revision sheet (Question 11) prints the rule reversed: "reject if ' + tex`Z_{cal}<Z_{tab}` + '". The right rule is ' + tex`|Z_{cal}|>Z_{tab}` + '. Its decision is right ‡.', 'شيت المراجعة 2023 (سؤال 11) طابع القاعدة بالعكس: ارفض لو ' + tex`Z_{cal}<Z_{tab}` + '. الصح ' + tex`|Z_{cal}|>Z_{tab}` + '. وقرارهم النهائي صح ‡.')}`, t('Large samples with z', 'العينات الكبيرة بـ z')),

        page(html`
          <${H2}>${t('Slides 2 and 3: one tail', 'مثال 2 و 3: ناحية واحدة')}</${H2}>
          ${ex(t('Right-tailed', 'يمين'), [t('', 'الفرضين: ') + tex`H_0:\mu\le10` + t(', ', '، و ') + tex`H_1:\mu>10`, texd`\bar{x}=12,\ \sigma=3,\ n=36,\ \alpha=0.02`, texd`z=\frac{12-10}{3/\sqrt{36}}=\frac{2}{0.5}=4`, t(tex`4>2.05` + ': <b>reject ' + tex`H_0` + ', accept ' + tex`H_1` + '</b>.', 'عندنا ' + tex`4>2.05` + ' يبقى <b>نرفض ' + tex`H_0` + ' ونقبل ' + tex`H_1` + '</b>.')], true)}
          ${ex(t('Left-tailed', 'شمال'), [t('', 'الفرضين: ') + tex`H_0:\mu\ge220` + t(', ', '، و ') + tex`H_1:\mu<220`, texd`\bar{x}=215,\ \sigma=15,\ n=64,\ \alpha=0.03`, texd`z=\frac{215-220}{15/\sqrt{64}}=\frac{-5}{1.875}=-2.67`, t(tex`-2.67<-1.88` + ': <b>reject ' + tex`H_0` + ', accept ' + tex`H_1` + '</b>.', 'عندنا ' + tex`-2.67<-1.88` + ' يبقى <b>نرفض ' + tex`H_0` + ' ونقبل ' + tex`H_1` + '</b>.')], true)}
          ${S('Slide slips ‡: it cuts −2.67 to −2.66, and its solution slide repeats the data of the example before (12, 3, 36). The right data are 215, 15, 64.', 'غلطات السلايد ‡: كاتبة ' + b('−2.66') + ' بدل ' + b('−2.67') + '، وشريحة الحل ناقلة بيانات المثال اللي قبله (12 و 3 و 36). الصح 215 و 15 و 64.')}`),

        page(html`
          <${H2}>${t('A mean of 50.1', 'متوسط 50.1')}</${H2}>
          ${S('A normal population is believed to have mean 50.1. A sample of 36 has mean 53.2; the population standard deviation is 4; ' + tex`\alpha=0.05` + '. Alternative: "not equal to 50.1".', 'مجتمع normal بيقولوا متوسطه 50.1. عينة 36 طلع متوسطها 53.2، وانحراف الـ population هو 4، و ' + tex`\alpha=0.05` + '. والبديل: «لا يساوي 50.1».')}
          ${ex(null, [texd`H_0:\mu=50.1,\quad H_1:\mu\ne50.1`, texd`z=\frac{53.2-50.1}{4/\sqrt{36}}=\frac{3.1}{0.6667}=4.65`, t(tex`4.65>1.96` + ': <b>reject ' + tex`H_0` + ' and accept ' + tex`H_1` + '</b>.', 'عندنا ' + tex`4.65>1.96` + ' يبقى <b>نرفض ' + tex`H_0` + ' ونقبل ' + tex`H_1` + '</b>.')], true)}
          <${Bell} tail=${0} c=${1.96} z=${4.65} />
          <${Talk} who="curve">${X('4.65 standard errors away? That is not luck.', 'بعيدة 4.65 standard error؟ ده مش حظ.')}</${Talk}>`, t('Word problems, two-tailed', 'مسايل كلامية من ناحيتين')),

        page(html`
          <${H2}>${t('Vodafone calls', 'مكالمات Vodafone')}</${H2}>
          ${S('The mean call was 12.44 minutes in 2009. Now 150 calls have mean 13.71; the standard deviation of <b>all</b> such calls is 2.65. Is the current mean <b>different</b> from 12.44?', 'متوسط المكالمة كان 12.44 دقيقة في 2009. دلوقتي 150 مكالمة متوسطهم 13.71، وانحراف <b>كل</b> المكالمات 2.65. المتوسط الحالي <b>مختلف</b> عن 12.44؟')}
          ${ex(null, [texd`H_0:\mu=12.44,\quad H_1:\mu\ne12.44`, texd`z=\frac{13.71-12.44}{2.65/\sqrt{150}}=\frac{1.27}{0.2164}=5.87`, t(tex`5.87>2.58` + ': <b>reject ' + tex`H_0` + '</b>. The mean length of current calls is different from 12.44 minutes.', 'عندنا ' + tex`5.87>2.58` + ' يبقى <b>نرفض ' + tex`H_0` + '</b>. متوسط المكالمات دلوقتي مختلف عن 12.44 دقيقة.')], true)}
          ${watch('Slide slips ‡: the question says <b>2%</b> but the solution uses 0.01 and 2.58; for 2% it is ' + tex`\pm2.33` + '. The decision line copies "4.65 > 1.96" from the example before; it must be ' + tex`5.87>2.58` + '. Reject in every case.', 'غلطات السلايد ‡: السؤال قايل <b>2%</b> والحل ماشي بـ 0.01 و 2.58، والـ 2% قيمتها ' + tex`\pm2.33` + '. وسطر القرار منقول من اللي قبله ' + b('(4.65 &gt; 1.96)') + '، والصح ' + tex`5.87>2.58` + '. القرار رفض في كل الأحوال.')}`),

        page(html`
          <${H2}>${t('J S Company desks', 'مكاتب J S Company')}</${H2}>
          ${S('Weekly production of the Model A325 desk is normal, mean 200, ' + tex`\sigma=16` + '. New methods, new employees. Has production <b>changed</b>? ' + tex`n=50` + ', ' + tex`\bar{x}=203.5` + ', confidence 99%.', 'إنتاج المكتب A325 في الأسبوع normal بمتوسط 200 و ' + tex`\sigma=16` + '. دخلوا طرق جديدة وموظفين جداد. الإنتاج <b>اتغير</b>؟ ' + tex`n=50` + ' و ' + tex`\bar{x}=203.5` + ' والثقة 99%.')}
          <${OL} items=${[t('', 'الفرضين: ') + tex`H_0:\mu=200` + t(', ', '، و ') + tex`H_1:\mu\ne200`, t('', 'المستوى: ') + tex`\alpha=0.01` + t(', ', '، و ') + tex`0.01/2=0.005` + t(', ', '، و ') + tex`0.5-0.005=0.4950` + t(', so ', '، يبقى ') + tex`z=\pm2.58`, t('z, because ' + tex`\sigma` + ' is known.', 'نستخدم z لأن ' + tex`\sigma` + ' معروفة.'), t('Reject if ', 'ارفض لو ') + tex`|z|>z_{\alpha/2}` + ':' + texd`\left|\frac{203.5-200}{16/\sqrt{50}}\right|=\frac{3.5}{2.2627}=1.55`, t('1.55 is not greater than 2.58: ' + tex`H_0` + ' is <b>not rejected</b>. The sample does not show that the production rate has changed from 200 per week.', 'الـ 1.55 مش أكبر من 2.58: <b>مش هنرفض</b> ' + tex`H_0` + '. العينة ما أثبتتش إن الإنتاج اتغير عن 200 في الأسبوع.')]} />
          <${Hand}>${t('The slide marks its keyword: "has changed".', 'السلايد معلّمة على الكلمة المفتاح: اتغير.')}</${Hand}>`),

        page(html`<${Fig} name="st-steps-z" head=${t('Nine z examples, one machine', 'تسع أمثلة z وماكينة واحدة')} />`),

        page(html`
          <${H1}>${t('Did they get taller?', 'هما طولوا فعلًا؟')}</${H1}>
          ${S('Slides: five years ago the average 7th grader was 145 cm, standard deviation 20 cm. The school nurse thinks it has <b>increased</b>. 200 students have mean 147.', 'السلايدز: من خمس سنين متوسط طول طالب 7th grade كان 145 سم بانحراف 20. ممرضة المدرسة شايفة إنه <b>زاد</b>. 200 طالب متوسطهم 147.')}
          ${ex(null, [texd`H_0:\mu\le145,\quad H_1:\mu>145`, texd`z=\frac{147-145}{20/\sqrt{200}}=\frac{2}{1.4142}=1.414`, t('At 0.05: ' + tex`1.414<1.645` + ', so <b>fail to reject ' + tex`H_0` + '</b>. The data do not prove that they are taller now.', 'عند 0.05: ' + tex`1.414<1.645` + ' يبقى <b>مش هنرفض ' + tex`H_0` + '</b>. البيانات ما أثبتتش إنهم بقوا أطول.')], true)}
          <${Bell} tail=${1} c=${1.645} z=${1.414} />
          <${Hand}>${t('So close to the line, but outside is outside.', 'قريبة أوي من الخط، بس بره يعني بره.')}</${Hand}>`, t('Word problems, one-tailed', 'مسايل كلامية من ناحية واحدة')),

        page(html`${exam(sq('r-nurse', [1, 3], 'The nurse again: mean 145 cm, standard deviation 20 cm, "has increased", 200 students with mean 147 cm.', [/^Theaverageheightofa7thgrader.*giventby|^Theaverageheightofa7thgrader.*aregivenby$/, /The null hypothesis and/], [/^Theaverageheightofa7thgrader.*Z-teststatisticisequalto$/, /The Z-test/]))}`),
        page(html`${exam(sq('r-nurseb', [1], 'The nurse again: mean 145 cm, standard deviation 20 cm, "has increased", 200 students with mean 147 cm.', [/^Theaverageheightofa7thgrader.*conclusionwillbe$/, /If the level of/]))}`),

        page(html`
          <${H2}>${t('Girls and the SAT', 'البنات وامتحان الـ SAT')}</${H2}>
          ${S('Revision sheet: do girls score <b>higher than 600</b> on average? ' + tex`n=20` + ', ' + tex`\bar{x}=641` + ', standard deviation for girls\' scores 100.', 'ورقة المراجعة: البنات بيجيبوا في المتوسط <b>أعلى من 600</b>؟ ' + tex`n=20` + ' و ' + tex`\bar{x}=641` + '، وانحراف درجات البنات 100.')}
          ${ex(null, [texd`H_0:\mu\le600,\quad H_1:\mu>600`, texd`z=\frac{641-600}{100/\sqrt{20}}=\frac{41}{22.36}=1.833`, t(tex`1.833>1.645` + ': <b>reject ' + tex`H_0` + '</b>. Girls score better than 600 on average.', 'عندنا ' + tex`1.833>1.645` + ' يبقى <b>نرفض ' + tex`H_0` + '</b>. البنات متوسطهم أعلى من 600.')], true)}
          <${Dumb} qa=${A ? [['ليه z والعينة 20 بس؟', 'الشيت طالب Z-test، والـ 100 معناها انحراف درجات <b>كل</b> البنات، يعني ' + tex`\sigma` + ' معروفة. وده محتاج درجات normal ‡. لو الـ 100 من العينة كان هيبقى t بـ ' + tex`df=19` + ' (الحرجة 1.729) والقرار نفسه ‡.']] : [['Why z with only 20 girls?', 'The sheet asks for the "Z-test statistic", and 100 is read as the standard deviation of <b>all</b> girls\' scores: ' + tex`\sigma` + ' is known. It needs normal scores ‡. If 100 came from the sample it would be t with ' + tex`df=19` + ' (critical 1.729), same decision ‡.']]} />`),

        page(html`${exam(sq('r-sat', [1, 3], 'The SAT again: "higher than 600", 20 girls with mean 641, standard deviation for girls\' scores 100.', [/^Wewanttotestwhethergirls.*alternativehypothesisare$/, /The null hypothesis and/], [/^Wewanttotestwhethergirls.*Z-teststatisticisequalto$/, /The Z-test/]))}`),
        page(html`${exam(sq('r-satb', [1], 'The SAT again: "higher than 600", 20 girls with mean 641, standard deviation for girls\' scores 100.', [/^Wewanttotestwhethergirls.*conclusionwillbe$/, /If the level of/]))}`),

        page(html`
          <${H2}>${t('The diet program (Sheet 2, 7 points)', 'برنامج الدايت (Sheet 2، عليه 7 درجات)')}</${H2}>
          ${S('A brochure: participants are expected to lose <b>over 22</b> pounds. 56 participants: mean 23.5, ' + tex`s=10.2` + ', ' + tex`\alpha=0.05` + ' (' + tex`z=1.64` + ').', 'إعلان بيقول المشتركين هيخسوا <b>أكتر من 22</b> رطل. 56 مشترك متوسطهم 23.5 و ' + tex`s=10.2` + ' و ' + tex`\alpha=0.05` + ' (' + tex`z=1.64` + ').')}
          ${ex(null, [texd`H_0:\mu\le22,\quad H_1:\mu>22`, t(tex`n=56>30` + ', so z with ' + tex`s` + ':', 'العينة ' + tex`56>30` + ' يبقى z ومعاها ' + tex`s` + ':'), texd`z=\frac{23.5-22}{10.2/\sqrt{56}}=\frac{1.5}{1.3630}=1.10`, t(tex`1.10<1.64` + ': <b>do not reject ' + tex`H_0` + '</b>. The brochure\'s statement cannot be substantiated by these findings.', 'عندنا ' + tex`1.10<1.64` + ' يبقى <b>مش هنرفض ' + tex`H_0` + '</b>. كلام الإعلان مالوش دليل كفاية من العينة دي.')], true)}
          ${watch('<b>The sample mean alone decides nothing.</b> 23.5 is above 22 and 147 is above 145, but the difference is small next to the standard error: it can be chance.', '<b>متوسط العينة لوحده ما بيقررش.</b> الـ 23.5 أكبر من 22 والـ 147 أكبر من 145، بس الفرق صغير جنب الـ standard error، فممكن يكون صدفة.')}`),

        page(html`${exam(sq('r-tube', [1], 'The standard deviation of the life for a particular brand of ultraviolet tube is known to be 500 hr, and the operating life of the tubes is normally distributed. The manufacturer claims that average tube life is at least 9000 hr. A sample of 30 tubes is chosen, and the sample mean is 8800 hr.', [/^Thestandarddeviationofthelife.*canbewrittenas$/, /the null hypothesis/]))}`, t('Exam questions with z', 'أسئلة امتحانات على z')),

        page(html`${exam(sq('r-tube1', [2], 'The same tubes: σ = 500 hr, claim at least 9000 hr, n = 30, sample mean 8800 hr.', [/^Thestandarddeviationofthelife.*Theteststatisticsis$/, /The test statistics is/]))}`),
        page(html`${exam(sq('r-tube2', [2, 1], 'The same tubes: σ = 500 hr, claim at least 9000 hr, n = 30, sample mean 8800 hr.', [/^Thestandarddeviationofthelife.*Thevalueoftheteststatisticsis$/, /The value of the test/], [/^Thestandarddeviationofthelife.*yourconclusionis$/, /If the critical value/]))}`),

        page(html`
          <${Box} kind="pencil">${S('Do it on paper: ' + tex`z=\frac{8800-9000}{500/\sqrt{30}}` + '. Then compare.', 'احسبها على الورق: ' + tex`z=\frac{8800-9000}{500/\sqrt{30}}` + '. وبعدين قارن.')}<${Reveal} id="b-tube">${ex(null, [texd`z=\frac{-200}{91.29}=-2.19`, t(tex`-2.19<-1.64` + ': reject, the claim is not supported.', 'عندنا ' + tex`-2.19<-1.64` + ' يبقى نرفض، والادعاء مش مدعوم.')], true)}</${Reveal}></${Box}>
          ${exam(rq('r-81', [2], /120.*against.*120\.Asampleof81/), t('From the book', 'من الكتاب'))}`),

        page(html`
          <${Interview} title=${t('An interview with t', 'لقاء مع توزيع t')} sub=${t('The distribution of small samples (our interview)', 'توزيع العينات الصغيرة (اللقاء من عندنا)')} lines=${A ? [['سؤال', 'إمتى بيندهوا عليك؟'], ['الـ t', 'لما <b>التلاتة</b> يتحققوا: العينة صغيرة ' + tex`n<30` + '، والـ population تقريبًا <b>normal</b>، و ' + tex`\sigma` + ' <b>مش معروفة</b>.'], ['سؤال', 'وشغلك مختلف عن z؟'], ['الـ t', 'نفس الخمس خطوات. الجدول بس اللي بيتغير، وبحتاج ' + tex`df=n-1` + '.'], ['سؤال', 'أشهر غلطة معاك؟'], ['الـ t', 'ياخدوا ' + tex`df=n` + '، أو يفتحوا صفحة الـ two-tailed والاختبار ناحية واحدة.']] : [['Q', 'When do they call you?'], ['t', 'When <b>all three</b> are true: the sample is small, ' + tex`n<30` + '; the population is approximately <b>normal</b>; and ' + tex`\sigma` + ' is <b>unknown</b>.'], ['Q', 'Is your work different from z?'], ['t', 'The same five steps. Only the table changes, and I need ' + tex`df=n-1` + '.'], ['Q', 'The most common mistake with you?'], ['t', 'They take ' + tex`df=n` + ', or read the two-tailed page for a one-tailed test.']]} />
          ${ex(null, [texd`t=\frac{\bar{x}-\mu}{s/\sqrt{n}},\qquad df=n-1`], true)}`, t('Small samples with t', 'العينات الصغيرة بـ t')),

        page(html`${exam(rq('r-large', [4, 2, 2], /^Asamplesizeisconsideredlargeinwhich/, /^Asamplesizeisconsideredlargeifn/, /^Thetdistributionparametersare/))}
          <${Talk} who="lens">${X('t has <b>one</b> parameter, its degrees of freedom. ' + tex`\alpha` + ' is your choice, not a part of the distribution.', 'توزيع t ليه parameter <b>واحد</b>: درجات الحرية. أما ' + tex`\alpha` + ' فإنت اللي بتختارها، مش جزء من التوزيع.')}</${Talk}>`),

        page(html`
          <${H2}>${t('How old are the CEOs?', 'المديرين عندهم كام سنة؟')}</${H2}>
          ${S('The mean age was 48 in 1991. A sample of 25 CEOs has mean 46, ' + tex`s=5` + '; ages are approximately normal; ' + tex`\alpha=0.01` + '. Is the current mean <b>different</b>?', 'متوسط السن كان 48 في 1991. عينة 25 مدير متوسطها 46 و ' + tex`s=5` + '، والأعمار تقريبًا normal، و ' + tex`\alpha=0.01` + '. المتوسط الحالي <b>مختلف</b>؟')}
          <${OL} items=${[t('', 'الفرضين: ') + tex`H_0:\mu=48` + t(', ', '، و ') + tex`H_1:\mu\ne48`, t('Small n, normal population, ' + tex`\sigma` + ' unknown: use <b>t</b>.', 'العينة صغيرة، والـ population توزيعه normal، و ' + tex`\sigma` + ' مش معروفة: <b>t</b>.'), t('Each tail ', 'كل ناحية ') + tex`0.01/2=0.005` + t(', ', '، و ') + tex`df=24` + t(': critical values ', '، والحرجة ') + tex`\pm2.797`, t('', 'المحسوبة:') + texd`t=\frac{46-48}{5/\sqrt{25}}=\frac{-2}{1}=-2`, t('−2 is between −2.797 and 2.797: <b>fail to reject ' + tex`H_0` + '</b>. The mean age is not different from that of 1991.', 'القيمة ' + b('−2') + ' بين الحرجتين: <b>مش هنرفض ' + tex`H_0` + '</b>. متوسط السن ما اختلفش عن 1991.')]} />
          <${Bell} tail=${0} c=${2.797} z=${-2} name="t" />`),

        page(html`
          <${H2}>${t('Never Die batteries', 'بطاريات Never Die')}</${H2}>
          ${S('The claim: good, on average, for <b>at least 65</b> months. 15 batteries: mean 63, ' + tex`s=2` + '; life is approximately normal; ' + tex`\alpha=0.05` + '.', 'الادعاء: البطارية بتعيش في المتوسط <b>65 شهر على الأقل</b>. 15 بطارية متوسطهم 63 و ' + tex`s=2` + '، والعمر تقريبًا normal، و ' + tex`\alpha=0.05` + '.')}
          <${OL} items=${[t('', 'الفرضين: ') + tex`H_0:\mu\ge65` + t(', ', '، و ') + tex`H_1:\mu<65`, t('t: small n, normal, ' + tex`\sigma` + ' unknown.', 'نستخدم t: العينة صغيرة و normal و ' + tex`\sigma` + ' مش معروفة.'), t('The whole 0.05 is in the left tail, ', 'الـ 0.05 كلها في الناحية الشمال، و ') + tex`df=14` + t(': critical value ', '، والحرجة ') + tex`-1.761`, t('', 'المحسوبة:') + texd`t=\frac{63-65}{2/\sqrt{15}}=\frac{-2}{0.5164}=-3.873`, t(tex`-3.873<-1.761` + ': <b>reject ' + tex`H_0` + '</b>. The company\'s claim is not supported.', 'عندنا ' + tex`-3.873<-1.761` + ' يبقى <b>نرفض ' + tex`H_0` + '</b>. كلام الشركة مش مظبوط.')]} />
          <${Bell} tail=${-1} c=${1.761} z=${-3.873} name="t" />
          <${Hand}>${t('That is the answer to page one: not bad luck.', 'ودي إجابة أول صفحة: مش حظ وحش.')}</${Hand}>`),

        page(html`<${Fig} name="st-steps-t" head=${t('Four t examples, same machine', 'أربع أمثلة t ونفس الماكينة')} />`),

        page(html`
          <${H2}>${t('The one the slide left for you', 'المسألة اللي السلايد سابتهالك')}</${H2}>
          ${ex(t('Production line ‡ (our solution)', 'خط الإنتاج ‡ (الحل من عندنا)'), [t('<b>Varies</b> from 60? ' + tex`n=26` + ', ' + tex`\bar{x}=56.42` + ', ' + tex`S=10.04` + ', ' + tex`\alpha=0.02` + '. (Normal population.)', 'المتوسط <b>بيختلف</b> عن 60؟ ' + tex`n=26` + ' و ' + tex`\bar{x}=56.42` + ' و ' + tex`S=10.04` + ' و ' + tex`\alpha=0.02` + '. (واعتبرنا الـ population توزيعه normal.)'), t('', 'الفرضين: ') + tex`H_0:\mu=60` + t(', ', '، و ') + tex`H_1:\mu\ne60` + t('; ', '، و ') + tex`df=25` + t(', critical ', '، والحرجة ') + tex`\pm2.485`, texd`t=\frac{56.42-60}{10.04/\sqrt{26}}=\frac{-3.58}{1.9690}=-1.82`, t('Between the two: <b>do not reject ' + tex`H_0` + '</b>.', 'بين القيمتين: <b>مش هنرفض ' + tex`H_0` + '</b>.')], true)}
          ${ex(t('Walking age (book)', 'سن المشي (الكتاب)'), [t('Claim 12.5 months. 18 children: 12.9, ' + tex`s=0.80` + ', normal, ' + tex`\alpha=0.01` + ', "different".', 'الادعاء 12.5 شهر. 18 طفل: 12.9 و ' + tex`s=0.80` + ' و normal و ' + tex`\alpha=0.01` + '، والسؤال «مختلف».'), texd`t=\frac{12.9-12.5}{0.80/\sqrt{18}}=\frac{0.4}{0.1886}=2.121`, t(tex`df=17` + ', critical ' + tex`\pm2.898` + ': <b>do not reject ' + tex`H_0:\mu=12.5` + '</b>.', 'عند ' + tex`df=17` + ' الحرجة ' + tex`\pm2.898` + ': <b>مش هنرفض ' + tex`H_0:\mu=12.5` + '</b>.')])}
          ${S('‡ The book prints 2.567 (<b>one-tailed</b>) and 12.19 for 12.9. Same decision.', 'الكتاب كاتب 2.567 (<b>ناحية واحدة</b>) و 12.19 بدل 12.9. القرار نفسه ‡.')}`),

        page(html`${exam(sq('r-gpa', [2], 'For a large [group] of juniors and seniors majoring in accounting, a random sample of 12 students has a mean grade-point average of 2.70 with a sample standard deviation of 0.40. Grade-point averages are assumed to be approximately normally distributed. The hypothesis: the overall average is at least 3. (t for df = 11 and 0.01 in one tail is 2.718.)', [/^Foralarge.*Thenullhypothesisis/, /The null hypothesis is/], [/^Foralarge.*Theteststatisticsiszdistribution\.$/, /The test statistics is/], [/^Foralarge.*thenthenullhypothesiscannotberejected\.$/, /If the level of/]))}
          <${Reveal} id="b-gpa" label=${t('Show the calculation', 'ورّيني الحساب')}>${S(texd`t=\frac{-0.3}{0.1155}=-2.598>-2.718`, texd`t=\frac{-0.3}{0.1155}=-2.598>-2.718`)}</${Reveal}>`),

        page(html`
          <${H1}>${t('Testing a percentage', 'اختبار نسبة مئوية')}</${H1}>
          ${S('<b>When?</b> The question gives a percentage, or a count "x out of n".', '<b>إمتى؟</b> لما السؤال يديك نسبة مئوية، أو «كذا واحد من كذا».')}
          <${TB} head=${false} cols="auto 1fr" rows=${[[tex`p`, t('the hypothesized population proportion, from ' + tex`H_0`, 'نسبة الـ population اللي في ' + tex`H_0`)], [tex`q`, tex`1-p`], [tex`\hat{p}`, t('the sample proportion, ' + tex`x/n` + ' (the book writes ' + tex`\bar{p}` + ')', 'نسبة العينة، ' + tex`x/n` + ' (والكتاب بيكتبها ' + tex`\bar{p}` + ')')]]} />
          ${ex(t('Condition', 'الشرط'), [t(tex`np` + ' and ' + tex`nq` + ' <b>both greater than 5</b> (the book: at least 5). Then ' + tex`\hat{p}` + ' is approximately normal with mean ' + tex`p` + ' and standard deviation ' + tex`\sqrt{pq/n}` + ': use z.', 'لازم ' + tex`np` + ' و ' + tex`nq` + ' <b>الاتنين أكبر من 5</b> (الكتاب: 5 على الأقل). ساعتها ' + tex`\hat{p}` + ' تقريبًا normal بمتوسط ' + tex`p` + ' وانحراف ' + tex`\sqrt{pq/n}` + '، فنستخدم z.')])}
          ${ex(null, [texd`z=\frac{\hat{p}-p}{\sqrt{pq/n}}`], true)}
          ${watch('Under the root use ' + tex`p` + ' from ' + tex`H_0` + ', <b>not</b> ' + tex`\hat{p}` + '.', 'تحت الجذر حط ' + tex`p` + ' بتاعة ' + tex`H_0` + '، <b>مش</b> ' + tex`\hat{p}` + '.')}`, t('A proportion', 'النسبة proportion')),

        page(html`
          <${H2}>${t('Crest toothpaste', 'معجون Crest')}</${H2}>
          ${S('Crest had 31.2% of the market. In a sample of 400 people, 29% use it. Is the share <b>different</b> now? ' + tex`\alpha=0.01`, 'نصيب Crest كان 31.2% من السوق. في عينة 400 شخص، 29% بيستخدموه. النسبة <b>اختلفت</b>؟ ' + tex`\alpha=0.01`)}
          ${ex(null, [texd`H_0:p=0.312,\quad H_1:p\ne0.312`, texd`np=400(0.312)=124.8>5`, texd`nq=400(0.688)=275.2>5`, texd`z=\frac{0.29-0.312}{\sqrt{(0.312)(0.688)/400}}`, texd`=\frac{-0.022}{0.0232}=-0.95`, t('Critical values ' + tex`\pm2.58` + '. −0.95 lies between them: <b>fail to reject ' + tex`H_0` + '</b>.', 'الحرجة ' + tex`\pm2.58` + '، والـ ' + b('−0.95') + ' بينهم: <b>مش هنرفض ' + tex`H_0` + '</b>.')], true)}
          ${S('The 2023 revision sheet (Question 15) prints ' + tex`nq=400(0.988)` + '. The right number is ' + tex`q=1-0.312=0.688` + '; its result 275.2 is right ‡.', 'شيت المراجعة 2023 (سؤال 15) طابع ' + tex`nq=400(0.988)` + '. الصح ' + tex`q=1-0.312=0.688` + '، والناتج 275.2 صح ‡.')}`),

        page(html`
          <${H2}>${t('Calculator chips', 'شرايح الآلة الحاسبة')}</${H2}>
          ${S('A good machine makes <b>not more than 4%</b> defective chips. 14 of 200 are defective. Does it need an adjustment? ' + tex`\alpha=0.05`, 'الماكينة السليمة بتطلع شرايح تالفة <b>مش أكتر من 4%</b>. طلع 14 تالفة من 200. محتاجة ضبط؟ ' + tex`\alpha=0.05`)}
          ${ex(null, [texd`H_0:p\le0.04,\quad H_1:p>0.04`, texd`\hat{p}=14/200=0.07`, texd`np=8>5,\quad nq=192>5`, texd`z=\frac{0.07-0.04}{\sqrt{(0.04)(0.96)/200}}=\frac{0.03}{0.0139}=2.16`, t('Critical value 1.65 (area ' + tex`0.5-0.05=0.4500` + '). ' + tex`2.16>1.65` + ': <b>reject ' + tex`H_0` + '</b>, the machine needs an adjustment.', 'الحرجة 1.65 (المساحة ' + tex`0.5-0.05=0.4500` + '). و ' + tex`2.16>1.65` + ' يبقى <b>نرفض ' + tex`H_0` + '</b>، والماكينة محتاجة ضبط.')], true)}
          <${Bell} tail=${1} c=${1.65} z=${2.16} />
          ${S('Slide notes ‡: it prints 0.096 where ' + tex`q=0.96` + ' is meant. Without rounding first, z is 2.17; 2.16 is the course\'s number. Both reject.', 'ملحوظتين ‡: السلايد كاتبة 0.096 والمقصود ' + tex`q=0.96` + '. ومن غير تقريب الأول z بتطلع 2.17، والـ 2.16 رقم المنهج. والاتنين رفض.')}`),

        page(html`
          <${H2}>${t('Will the governor return?', 'المحافظ هيرجع؟')}</${H2}>
          ${S('Book: he needs <b>at least 80%</b> of the votes. In a survey of 2000, 1550 plan to vote for him. ' + tex`\alpha=0.05`, 'الكتاب: محتاج <b>80% على الأقل</b> من الأصوات. في استطلاع 2000 شخص، 1550 ناويين ينتخبوه. ' + tex`\alpha=0.05`)}
          ${ex(null, [texd`H_0:p\ge0.80,\quad H_1:p<0.80`, texd`\hat{p}=\frac{1550}{2000}=0.775`, texd`z=\frac{0.775-0.80}{\sqrt{(0.80)(0.20)/2000}}=\frac{-0.025}{0.00894}=-2.80`, t('Left-tailed at 0.05: −1.645. ' + tex`-2.80<-1.645` + ': <b>reject ' + tex`H_0` + '</b>; the evidence does not support his return.', 'شمال عند 0.05: ' + b('−1.645') + '. و ' + tex`-2.80<-1.645` + ' يبقى <b>نرفض ' + tex`H_0` + '</b>، والدليل مش في صالح رجوعه.')], true)}
          <${Bell} tail=${-1} c=${1.645} z=${-2.8} />
          ${S('The book prints −2.79 and draws two tails with ' + tex`\pm1.96` + '. Its ' + tex`H_1` + ' is ' + tex`<` + ', so only the left tail with −1.645 is right ‡.', 'الكتاب كاتب ' + b('−2.79') + ' وراسم ناحيتين بـ ' + tex`\pm1.96` + '. طالما ' + tex`H_1` + ' فيها ' + tex`<` + ' يبقى الشمال بس عند ' + b('−1.645') + ' ‡.')}`),

        page(html`<${Fig} name="st-steps-p" head=${t('Three percentages, same machine', 'تلات نسب ونفس الماكينة')} />`),

        page(html`${exam(sq('r-ret', [2], 'This claim is to be investigated at 0.01 level: "40% or more of those persons who retired from an industrial job before the age of [number missing in the paper] would return to work if a suitable job were available". 74 persons out of the 200 sampled said they would return to work.', [/^Thisclaim.*canbeusedastheteststatistics\.$/, /Z distribution/], [/^Thisclaim.*thenullhypothesisandalternativehypothesisare/, /the null hypothesis and/], [/^Thisclaim.*thevalueoftheteststatistics/, /the value of the test/], [/^Thisclaim.*yourdecisionregarding/, /your decision/]))}`),

        page(html`
          <${Box} kind="pencil">${S('The same question on paper: ' + tex`\hat{p}=74/200=0.37` + ', ' + tex`p=0.40` + '. Find z and decide at 0.01.', 'نفس السؤال على الورق: ' + tex`\hat{p}=74/200=0.37` + ' و ' + tex`p=0.40` + '. هات z وقرر عند 0.01.')}<${Reveal} id="b-ret">${ex(null, [texd`np=80>5,\quad nq=120>5`, texd`z=\frac{0.37-0.40}{\sqrt{(0.40)(0.60)/200}}=\frac{-0.03}{0.0346}=-0.87`, t('Left tail, critical −2.33. −0.87 is not less: <b>do not reject ' + tex`H_0` + '</b>.', 'ناحية شمال، والحرجة ' + b('−2.33') + '. والـ ' + b('−0.87') + ' مش أصغر: <b>مش هنرفض ' + tex`H_0` + '</b>.')], true)}</${Reveal}></${Box}>
          <${Box} kind="pencil" title=${t('From the book', 'من الكتاب')}>${S('Test ' + tex`H_0:p=0.82` + ' against ' + tex`H_1:p\ne0.82` + ' at 2%. A sample of 600 gave ' + tex`\hat{p}=0.86` + '.', 'اختبر ' + tex`H_0:p=0.82` + ' ضد ' + tex`H_1:p\ne0.82` + ' عند 2%. عينة 600 طلعت ' + tex`\hat{p}=0.86` + '.')}<${Reveal} id="b-82">${S(tex`np=492` + ', ' + tex`nq=108` + '. Critical ' + tex`\pm2.33` + '.' + texd`z=\frac{0.86-0.82}{\sqrt{(0.82)(0.18)/600}}=\frac{0.04}{0.01568}=2.55` + '<b>Reject ' + tex`H_0` + '</b>.', 'عندنا ' + tex`np=492` + ' و ' + tex`nq=108` + '، والحرجة ' + tex`\pm2.33` + '.' + texd`z=\frac{0.86-0.82}{\sqrt{(0.82)(0.18)/600}}=\frac{0.04}{0.01568}=2.55` + '<b>نرفض ' + tex`H_0` + '</b>.')}</${Reveal}></${Box}>`),

        page(html`
          <${H1}>${t('The p-value (book only)', 'الـ p-value (من الكتاب بس)')}</${H1}>
          <${Def}>${X('<b>p-value:</b> the probability of observing a sample value as extreme as, or more extreme than, the value observed, <b>given that the null hypothesis is true</b>.', 'الـ <b>p-value</b>: احتمال إننا نشوف عينة متطرفة زي اللي طلعت أو أكتر، <b>لو الـ null hypothesis كان صح</b>.')}</${Def}>
          <${TB} head=${false} cols="1fr 1fr" rows=${[[tex`p\text{-value}<\alpha`, t('reject ' + tex`H_0`, 'ارفض ' + tex`H_0`)], [tex`p\text{-value}\ge\alpha`, t('do not reject ' + tex`H_0`, 'ما ترفضش ' + tex`H_0`)]]} />
          ${ex(t('From the z table ‡', 'من جدول z ‡'), [t('One-tailed: ' + tex`0.5-\text{area of }|z|` + ' (when z is on the side of ' + tex`H_1` + ').', 'ناحية واحدة: ' + tex`0.5-\text{area of }|z|` + ' (لو z في ناحية ' + tex`H_1` + ').'), t('Two-tailed: ' + tex`2(0.5-\text{area of }|z|)` + '.', 'ناحيتين: ' + tex`2(0.5-\text{area of }|z|)` + '.')], true)}
          <${Hand}>${t('Small p: this sample would be a miracle if H₀ were true.', 'لو p صغيرة يبقى العينة دي شبه معجزة لو الفرض صح.')}</${Hand}>`, t('The p-value', 'الـ p-value')),

        page(html`
          <${H2}>${t('Sweden Food Corporation', 'شركة Sweden Food')}</${H2}>
          ${S('New workers took 90 minutes on average to learn a job. On a new machine 20 workers took 85; times are normal, population standard deviation 7; ' + tex`\alpha=0.01` + '. Is the mean <b>different</b>?', 'العمال الجداد كانوا بيتعلموا الشغلانة في 90 دقيقة في المتوسط. على ماكينة جديدة 20 عامل أخدوا 85. الأوقات normal وانحراف الـ population هو 7 و ' + tex`\alpha=0.01` + '. المتوسط <b>مختلف</b>؟')}
          ${ex(null, [texd`H_0:\mu=90,\quad H_1:\mu\ne90`, texd`z=\frac{85-90}{7/\sqrt{20}}=\frac{-5}{1.5652}=-3.19`, t('z although ' + tex`n=20` + ': ' + tex`\sigma` + ' is known and the population is normal. Beyond ' + tex`\pm2.58` + ': <b>reject ' + tex`H_0` + '</b>.', 'استخدمنا z مع إن ' + tex`n=20` + ' لأن ' + tex`\sigma` + ' معروفة والـ population توزيعه normal. وهي أبعد من ' + tex`\pm2.58` + ': <b>نرفض ' + tex`H_0` + '</b>.')], true)}
          ${ex(t('The p-value ‡ (the book asks, but prints no answer)', 'الـ p-value ‡ (الكتاب طلبها وما كتبش الحل)'), [t('Area for 3.19 is 0.4993.', 'المساحة عند 3.19 هي 0.4993.'), texd`p=2(0.5-0.4993)=0.0014`, t(tex`0.0014<0.01` + ': reject, the same decision.', 'عندنا ' + tex`0.0014<0.01` + ' يبقى نرفض، نفس القرار.')])}`),

        page(html`<${Fig} name="st-pvalue" head=${t('Watch the red area shrink', 'شوف المساحة الحمرا بتصغر')} />`),

        page(html`
          <${H1}>${t('Your plan in the exam', 'خطتك في الامتحان')}</${H1}>
          <${OL} items=${A ? ['اكتب <b>سطر المعطيات</b> قبل أي حساب: ' + tex`\mu` + ' و ' + tex`n` + ' و ' + tex`\bar{x}` + ' و ' + tex`\sigma` + ' أو ' + tex`s` + ' و ' + tex`\alpha` + '.', 'الرقم اللي في <b>الادعاء</b> هو ' + tex`\mu` + ' (أو ' + tex`p` + ')، واللي <b>طلع من العينة</b> هو ' + tex`\bar{x}` + ' (أو ' + tex`\hat{p}` + ').', 'بعدها الخمس خطوات.', 'وآخر سطر <b>جملة بالكلام</b> ترد على السؤال: فيه دليل كفاية إن... أو مفيش دليل كفاية إن...'] : ['Before calculating, write the <b>data line</b>: ' + tex`\mu` + ', ' + tex`n` + ', ' + tex`\bar{x}` + ', ' + tex`\sigma` + ' or ' + tex`s` + ', ' + tex`\alpha` + '.', 'The number in the <b>claim</b> is ' + tex`\mu` + ' (or ' + tex`p` + '); the number <b>found in the sample</b> is ' + tex`\bar{x}` + ' (or ' + tex`\hat{p}` + ').', 'Then the five steps.', 'The last line is a <b>sentence in words</b>: "there is enough evidence that..." or "there is not enough evidence that...".']} />
          <${Box} kind="pencil" title=${t('Try it (book)', 'جرّب (الكتاب)')}>${S(tex`H_0:\mu=40` + ', ' + tex`H_1:\mu\ne40` + ', ' + tex`\alpha=0.01` + ', ' + tex`n=64` + ', ' + tex`\bar{x}=38.4` + ', ' + tex`\sigma=6` + '.', 'المعطى: ' + tex`H_0:\mu=40` + ' و ' + tex`H_1:\mu\ne40` + ' و ' + tex`\alpha=0.01` + ' و ' + tex`n=64` + ' و ' + tex`\bar{x}=38.4` + ' و ' + tex`\sigma=6` + '.')}<${Reveal} id="b-40">${S(texd`z=\frac{38.4-40}{6/\sqrt{64}}=\frac{-1.6}{0.75}=-2.13` + tex`2.13<2.58` + ': <b>do not reject ' + tex`H_0` + '</b>. (At 5% it would be rejected.)', 'المحسوبة:' + texd`z=\frac{38.4-40}{6/\sqrt{64}}=\frac{-1.6}{0.75}=-2.13` + 'عندنا ' + tex`2.13<2.58` + ' يبقى <b>مش هنرفض ' + tex`H_0` + '</b>. (وعند 5% كنا هنرفض.)')}</${Reveal}></${Box}>`, t('In the exam', 'في الامتحان')),

        page(html`
          <${Box} kind="watch"><${UL} items=${A ? ['<b>تنسى ' + tex`\sqrt{n}` + '.</b> المقام ' + tex`\sigma/\sqrt{n}` + ' مش ' + tex`\sigma` + '.', '<b>تقسم ' + tex`\alpha` + '</b> في ناحية واحدة، أو ما تقسمهاش في ناحيتين.', '<b>تقبل ' + tex`H_1` + '</b> والمحسوبة بره منطقة الرفض. بره المنطقة الإجابة: مش هنرفض ' + tex`H_0` + '.', '<b>تحط الادعاء في ' + tex`H_0` + '</b> من غير ما تبص على علامته. «أكتر من 22» مفيهاش يساوي يبقى ' + tex`H_1` + '، و «على الأقل 65» فيها يساوي يبقى ' + tex`H_0` + '.'] : ['<b>Forgetting ' + tex`\sqrt{n}` + '.</b> The denominator is ' + tex`\sigma/\sqrt{n}` + ', not ' + tex`\sigma` + '.', '<b>Splitting ' + tex`\alpha` + '</b> in a one-tailed test, or not splitting it in a two-tailed test.', '<b>Accepting ' + tex`H_1` + '</b> when z is not in the rejection region. Say "do not reject ' + tex`H_0` + '".', '<b>Putting the claim in ' + tex`H_0` + '</b>: "Over 22" has no equality: ' + tex`H_1` + '. "At least 65" has equality: ' + tex`H_0` + '.']} /></${Box}>
          <${Box} kind="exam" title=${t('Practice question (ours)', 'سؤال تدريب من عندنا')}>${own('o-75', [2], /^Atwo-tailedtestof/)}</${Box}>`),

        page(html`
          <${Bullets} items=${A ? ['الفرض ' + tex`H_0` + ' صح لحد ما يثبت غلطه، ومعاه <b>علامة اليساوي</b> دايمًا.', 'النوع الأول: رفضت فرض <b>صح</b> (' + tex`\alpha` + '). النوع التاني: ما رفضتش فرض <b>غلط</b> (' + tex`\beta` + ').', 'علامة ' + tex`H_1` + ' بتشاور على الرفض: ' + tex`<` + ' شمال، ' + tex`>` + ' يمين، ' + tex`\ne` + ' ناحيتين و ' + tex`\alpha/2` + '.', 'المحسوبة من <b>العينة</b>، والحرجة من <b>الجدول</b>.', 'الـ t بس لو ' + tex`\sigma` + ' مش معروفة <b>و</b> العينة أقل من 30، و ' + tex`df=n-1` + '.', 'النسبة: ' + tex`np` + ' و ' + tex`nq` + ' أكبر من 5، وتحت الجذر ' + tex`p` + ' بتاعة ' + tex`H_0` + '.', 'مش هنرفض معناها <b>الدليل مش كفاية</b>، مش إنه اتأكد ‡.', 'الـ p-value أصغر من ' + tex`\alpha` + '؟ ارفض.', 'اختم بجملة عن المسألة نفسها.'] : [tex`H_0` + ' is true until declared false, and <b>always has the equal sign</b>.', 'Type I: rejected a <b>true</b> one (' + tex`\alpha` + '). Type II: did not reject a <b>false</b> one (' + tex`\beta` + ').', 'The sign of ' + tex`H_1` + ' points at the rejection region: ' + tex`<` + ' left, ' + tex`>` + ' right, ' + tex`\ne` + ' both, with ' + tex`\alpha/2` + '.', 'Test statistic: from the <b>sample</b>. Critical value: from a <b>table</b>.', 't only if ' + tex`\sigma` + ' is unknown <b>and</b> ' + tex`n<30` + '; ' + tex`df=n-1` + '.', 'Proportion: ' + tex`np` + ' and ' + tex`nq` + ' above 5, and ' + tex`p` + ' of ' + tex`H_0` + ' under the root.', '"Do not reject" means <b>not enough evidence</b>, not proof ‡.', 'p-value below ' + tex`\alpha` + '? Reject.', 'End with a sentence about the story.']} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('Court is closed', 'رُفعت الجلسة')}</${H1}>
            <${P}>${t('One claim, one sample, one red line. Next: three means at once.', 'ادعاء واحد وعينة واحدة وخط أحمر. الجاي: تلات متوسطات مرة واحدة.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [9], t: Date.now() } }}>${t('Take the Lecture 9 quiz', 'حل كويز المحاضرة 9')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 9, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 9, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
