// Head First chapter for Software Engineering Lecture 4 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Every fact comes from the lecture's notes (‡ = not written like this on the slides); analogies and scenes marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.se = H.chapters.se || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-se4')) {
    const s = document.createElement('style'); s.id = 'hf-css-se4';
    s.textContent = `
.hfb .hf-se4-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-se4-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-se4-tb > span.h{ font:800 13px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-se4-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-se4-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-se4-tn{ font:800 13.5px/1.1 var(--body); color:var(--ink); margin:0 0 3px; text-align:left; }
.hfb .hf-se4-data{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-se4-data > span{ padding:2px 6px; font:500 13px/1.4 var(--body); border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-se4-data > span.h{ font-weight:800; background:var(--hf-grey); border-top:0; }
.hfb .hf-se4-data > span.m{ background:color-mix(in srgb, var(--hf-k) 22%, var(--paper)); font-weight:700; }
.hfb .hf-se4-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-se4-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-se4-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-se4-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-se4-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-se4-two p{ line-height:1.55; }
.hfb .hf-se4-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:se4n; }
.hfb .hf-se4-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.36; color:var(--ink); counter-increment:se4n; }
.hfb .hf-se4-ol li::before{ content:counter(se4n); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-se4-ol[dir="rtl"] li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-se4-ol[dir="rtl"] li::before{ left:auto; right:0; top:2px; }
.hfb .hf-se4-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:6px; background:var(--paper); }
.hfb .hf-se4-grid{ display:grid; grid-template-columns:repeat(4, minmax(0,1fr)); gap:5px; }
.hfb .hf-se4-grid button{ font:700 13.5px/1.1 var(--body); min-height:34px; padding:2px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-se4-grid button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-se4-grid button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-se4-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:38px; } .hf-ar .hf-se4-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-se4-pre{ margin:0; font:600 13px/1.45 var(--mono); white-space:pre; color:var(--ink); background:var(--hf-grey); padding:7px 9px; border-radius:6px; overflow:hidden; text-align:left; direction:ltr; }
`;
    document.head.appendChild(s);
  }

  // the page helpers: every text is a pair, English then Egyptian Arabic
  function tools(K, kit, N) {
    const { Box, Reveal, MCQ, T } = K, A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
    const lec = kit.course.lectures.find(l => l.n === N), arL = (window.AR && window.AR.se && window.AR.se.lectures && window.AR.se.lectures[N]) || {}, arQ = arL.quiz || [];
    const strip = s => String(s).replace(/<[^>]+>/g, '');
    const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
    const small = (en, ar) => html`<${K.P} small=${true}>${X(en, ar)}</${K.P}>`;
    const box = (kind, en, ar, title) => html`<${Box} kind=${kind} title=${title}>${small(en, ar)}</${Box}>`;
    const OL = ({ items, ltr }) => html`<ol className="hf-se4-ol hf-in" dir=${A && !ltr ? 'rtl' : 'ltr'}>${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
    return {
      A, t, X, small,
      pg: (sec, ...el) => ({ el: React.createElement(React.Fragment, null, ...el), sec }),
      h1: (en, ar) => html`<${K.H1}>${t(en, ar)}</${K.H1}>`, h2: (en, ar) => html`<${K.H2}>${t(en, ar)}</${K.H2}>`,
      p: (en, ar) => html`<${K.P}>${X(en, ar)}</${K.P}>`, def: (en, ar) => html`<${K.Def}>${X(en, ar)}</${K.Def}>`,
      hand: (en, ar, red) => html`<${K.Hand} red=${red}>${t(en, ar)}</${K.Hand}>`, grow: () => html`<${K.Grow} />`, gap: h => html`<${K.Gap} h=${h} />`,
      brain: (en, ar) => box('brain', en, ar), watch: (en, ar) => box('watch', en, ar), relax: (en, ar) => box('relax', en, ar), pencil: (title, en, ar) => box('pencil', en, ar, title),
      say: (who, en, ar, flip) => html`<${K.Talk} who=${who} flip=${!!flip}>${X(en, ar)}</${K.Talk}>`,
      ol: (en, ar) => html`<${OL} items=${A && ar ? ar : en} ltr=${!ar} />`, ul: (en, ar) => html`<${K.UL} items=${A ? ar : en} />`,
      tb: (cols, rows, o = {}) => html`<div className="hf-se4-tb hf-in" dir=${o.ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${!o.nohead && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(Array.isArray(c) ? t(c[0], c[1]) : c)}</span>`))}</div>`,
      data: (name, cols, rows, mark) => html`<div dir="ltr" className="hf-in">${name && html`<p className="hf-se4-tn">${name}</p>`}<div className="hf-se4-data" style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : mark && mark(r, j, i) ? 'm' : ''}>${c}</span>`))}</div></div>`,
      two: (a, b) => html`<div className="hf-se4-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${X(a[1], a[2])}</p></div><div><b className="t">${T(b[0])}</b><p>${X(b[1], b[2])}</p></div></div>`,
      fig: (name, en, ar) => html`<${K.Fig} name=${name} head=${t(en, ar)} />`, pre: lines => html`<pre className="hf-se4-pre hf-in" dir="ltr">${lines.join('\n')}</pre>`,
      mq: (id, re) => html`<${Box} kind="exam">${ask(id, re, true)}</${Box}>`, pq: (id, re) => html`<${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${ask(id, re, false)}</${Box}>`,
      // a written exam question: papers, the question, then a model answer to compare with (English, as in the exam)
      wq: (id, src, q, ans, hintAr, pic) => html`<${Box} kind="exam"><div className="hf-mcq"><p className="src" dir="ltr">${src}</p><p className="q" dir="ltr">${T(q)}</p></div>
        <${Reveal} id=${id} label=${t('I wrote mine. Show a model answer', 'كتبت إجابتي. ورّيني إجابة نموذجية')}>${pic || null}<${OL} items=${ans} ltr=${true} />${A && hintAr ? html`<${K.Gap} h=${5} />` : null}${A && hintAr ? html`<${K.P} small=${true}>${T(hintAr)}</${K.P}>` : null}</${Reveal}></${Box}>`,
      check: (id, q, en, ar) => html`<div><p className="hf-p small" dir="ltr"><b>${q}</b></p><${Reveal} id=${id}>${small(en, ar)}</${Reveal}></div>`,
      D: s => '<bdi dir="ltr">' + s + '</bdi>'
    };
  }

  // the DevOps infinity loop drawn as on the slide: two rings and a crossed middle (Release passes over Plan)
  const LP = [
    { n: 'PLAN', c: '#c0322b', tools: [] }, { n: 'CODE', c: '#1d6fb8', arc: [78, -45, -135], tools: ['Confluence', 'Jira', 'Git'] },
    { n: 'BUILD', c: '#15803d', arc: [78, -135, -225], tools: ['sbt', 'Maven'] }, { n: 'TEST', c: '#b45309', arc: [78, 135, 45], tools: ['Selenium', 'JUnit'] },
    { n: 'RELEASE', c: '#15803d', tools: ['Jenkins', 'Codeship'] }, { n: 'DEPLOY', c: '#b45309', arc: [242, -135, -45], tools: ['DC/OS', 'Docker', 'AWS'] },
    { n: 'OPERATE', c: '#c0322b', arc: [242, -45, 45], tools: ['Chef', 'Ansible', 'Kubernetes'] }, { n: 'MONITOR', c: '#1d6fb8', arc: [242, 45, 135], tools: ['Nagios', 'Splunk', 'Datadog'] }];
  const CW = { I: 0.34, M: 0.9, O: 0.8, D: 0.76, P: 0.68, R: 0.7, N: 0.76, U: 0.74, C: 0.74, E: 0.62, L: 0.58, T: 0.64, A: 0.74, Y: 0.68, B: 0.7, S: 0.66 };   // letter widths of the bold font, in em
  const LR = 58, LY = 78, rad = a => a * Math.PI / 180, r1 = v => Math.round(v * 10) / 10;
  const lpt = (cx, a, r) => [r1(cx + r * Math.cos(rad(a))), r1(LY + r * Math.sin(rad(a)))];
  const larc = (cx, a, b, r) => `M${lpt(cx, a, r).join(' ')} A${r} ${r} 0 0 ${b > a ? 1 : 0} ${lpt(cx, b, r).join(' ')}`;
  // on = the lit stage (-1: all of them), show(j) = is the name written yet, side = write Dev / Ops in the rings
  function Loop({ on = -1, show = () => true, side }) {
    const dim = j => on >= 0 && on !== j, col = j => dim(j) ? `color-mix(in srgb, ${LP[j].c} 26%, var(--paper))` : LP[j].c;
    const ink = j => ({ fill: dim(j) ? 'var(--ink)' : '#fff', font: '700 14px var(--body)' });
    const band = j => html`<path key=${'b' + j} d=${LP[j].arc ? larc(LP[j].arc[0], LP[j].arc[1], LP[j].arc[2], LR) : j ? 'M119 119 L201 37' : 'M201 119 L119 37'} fill="none" strokeWidth="32" style=${{ stroke: col(j) }} />`;
    const tip = j => { const a = LP[j].arc, s = a && a[2] > a[1] ? 1 : -1, p = a ? lpt(a[0], a[2], LR) : j ? [201, 37] : [119, 37], q = Math.SQRT1_2, d = a ? [-s * Math.sin(rad(a[2])), s * Math.cos(rad(a[2]))] : j ? [q, -q] : [-q, -q];
      const pts = [[p[0] - d[1] * 16, p[1] + d[0] * 16], [p[0] + d[0] * 10, p[1] + d[1] * 10], [p[0] + d[1] * 16, p[1] - d[0] * 16]].map(v => v.map(r1).join(' '));
      return html`<path key=${'t' + j} d=${'M' + pts.join(' L')} strokeWidth="2" style=${{ fill: col(j), stroke: 'var(--paper)' }} />`; };
    const word = j => { const w = show(j) ? LP[j].n : '?', a = LP[j].arc;
      if (!a) return html`<text key=${'w' + j} textAnchor="middle" transform=${j ? 'translate(163.5 81.5) rotate(-45)' : 'translate(127.5 52.5) rotate(45)'} style=${ink(j)}>${w}</text>`;
      // letters are placed one by one along the ring; k: which way the word is read, up: 1 when the letters point away from the middle
      const k = j === 1 || j === 5 || j === 6 ? 1 : -1, r = LR - 5 * k, W = [...w].map(c => CW[c] || 0.68), all = W.reduce((x, y) => x + y, 0);
      let at = (a[1] + a[2]) / 2 + (a[2] > a[1] ? 5 : -5) - k * all * 7 * 180 / Math.PI / LR;
      return html`<g key=${'w' + j}>${[...w].map((c, i) => { const g = at + k * W[i] * 7 * 180 / Math.PI / LR; at += k * W[i] * 14 * 180 / Math.PI / LR; const p = lpt(a[0], g, r);
        return html`<text key=${i} textAnchor="middle" transform=${`translate(${p[0]} ${p[1]}) rotate(${r1(g + 90 * k)})`} style=${ink(j)}>${c}</text>`; })}</g>`; };
    return html`<svg viewBox="0 0 320 156" role="img" aria-label="Infinity loop: Plan, Code, Build, Test, Release, Deploy, Operate, Monitor, and back to Plan. Release crosses over Plan in the middle." style=${{ display: 'block', width: '100%', height: 'auto', maxWidth: '420px', margin: '0 auto' }}>
      ${[0, 1, 2, 3, 5, 6, 7].map(band)}<path d="M125 113 L195 43" fill="none" strokeWidth="37" style=${{ stroke: 'var(--paper)' }} />${band(4)}${[0, 1, 2, 3, 4, 5, 6, 7].map(tip)}${[0, 1, 2, 3, 4, 5, 6, 7].map(word)}
      ${side && [['Dev ‡', 78], ['Ops ‡', 242]].map(([s, x]) => html`<text key=${s} x=${x} y="83" textAnchor="middle" style=${{ fill: 'var(--ink)', font: '800 16px var(--body)' }}>${s}</text>`)}</svg>`;
  }

  // put the eight names back on the empty loop, in the right order
  const MIX = [5, 2, 7, 0, 4, 1, 6, 3], cap1 = s => s[0] + s.slice(1).toLowerCase();
  function LoopGame() {
    const ar = useAr(), [n, setN] = H.K.useSlot('lg', 0), [bad, setBad] = H.K.useSlot('lg:b', null), done = n >= 8;
    const say = done ? (ar ? 'برافو! وبعد Monitor نرجع لـ Plan، والدورة مش بتخلص.' : 'Done! After Monitor we go back to Plan: the loop never ends.')
      : bad != null ? (ar ? 'مش دي. ' : 'Not that one. ') + (n ? (ar ? `إيه اللي بييجي بعد ${cap1(LP[n - 1].n)}؟` : `What comes after ${cap1(LP[n - 1].n)}?`) : (ar ? 'هنبدأ بإيه قبل ما نكتب كود؟' : 'What do we do before writing any code?'))
      : n ? (ar ? `تمام. واللي بعد ${cap1(LP[n - 1].n)}؟` : `Good. What comes after ${cap1(LP[n - 1].n)}?`) : (ar ? 'ابدأ بالمرحلة الأولى.' : 'Start with stage 1.');
    return html`<div className="hf-se4-game hf-in"><div dir="ltr"><${Loop} show=${j => j < n} /></div>
      <p className="hf-se4-fb">${H.K.T(say)}</p>
      <div className="hf-se4-grid" dir="ltr">${MIX.map(j => html`<button key=${j} className=${j < n ? 'ok' : bad === j ? 'no' : ''} disabled=${j < n} onClick=${() => { if (j === n) { setN(n + 1); setBad(null); } else setBad(j); }}>${cap1(LP[j].n)}</button>`)}</div>
      <div className="hf-row"><button className="hf-btn" onClick=${() => { setN(0); setBad(null); }}>${ar ? 'من الأول' : 'Start again'}</button><button className="hf-btn" onClick=${() => { setN(8); setBad(null); }}>${ar ? 'ورّيني الحل' : 'Show the answer'}</button><span className="hf-score"><bdi dir="ltr">${n} / 8</bdi></span></div></div>`;
  }

  // the sales promotion policy: the full table and the simplified one are computed from the rule itself
  const ACT = ['5% discount', 'Additional 5%', '$25 bonus coupon', '$5 bonus coupon'];
  const deal = (p, o, c) => !p ? [3] : !o ? [2] : c ? [0, 1] : [0];
  const FULL = [0, 1, 2, 3, 4, 5, 6, 7].map(r => { const v = [!(r & 4), !(r & 2), !(r & 1)]; return { c: v.map(x => x ? 'Y' : 'N'), a: deal(...v), n: 1 }; });
  const SIMPLE = FULL.reduce((out, x) => { const m = out.find(y => y.a.join() === x.a.join()); if (m) { m.c = m.c.map((v, i) => v === x.c[i] ? v : '-'); m.n++; } else out.push({ c: x.c.slice(), a: x.a, n: 1 }); return out; }, []);
  const promoRows = cols => [['Rule'].concat(cols.map((x, i) => i + 1))].concat(['Preferred', 'Order $1000+', 'Used card'].map((n, j) => [n].concat(cols.map(x => x.c[j]))), ACT.map((n, j) => [n].concat(cols.map(x => x.a.includes(j) ? 'X' : ''))));

  H.chapters.se[4] = {
    title: 'DevOps, Requirements and the SRS Document', kicker: 'Chapter 4', run: 'devops, requirements, srs',
    ar: { title: 'الـ DevOps والـ Requirements ومستند الـ SRS', kicker: 'الفصل 4', run: 'الـ DevOps والـ SRS' },
    pages(K, kit) {
      const { A, t, X, small, pg, h1, h2, p, def, hand, grow, gap, brain, watch, relax, pencil, say, ol, ul, tb, data, two, fig, pre, mq, wq, check, D } = tools(K, kit, 4);
      const { Gap, H1, Sort, Match, Dumb, Bullets, Interview, Go, P } = K;
      const loop = side => html`<div dir="ltr" className="hf-in"><${Loop} side=${!!side} /></div>`;
      return [
        pg(t('Before we start', 'قبل ما نبدأ'),
          h2('The road', 'خريطة الفصل'),
          small('Two big questions: how does code reach the users again and again, and how do we write down what they want in the first place?', 'سؤالين كبار: الكود بيوصل للمستخدمين إزاي مرة ورا مرة؟ وإزاي نكتب اللي هما عايزينه من الأول؟'),
          ol(['DevOps: the loop, and DevOps against Agile', 'Git and GitHub', 'Requirements, the analyst, the stakeholders', 'Functional and non-functional', 'The SRS: parts, properties, problems, template', 'Decision trees and decision tables'], ['الـ DevOps: الدورة، والفرق عن الـ Agile', 'الـ Git والـ GitHub', 'الـ requirements والـ analyst والـ stakeholders', 'الـ functional والـ non-functional', 'الـ SRS: أجزاؤه وصفاته ومشاكل غيابه والـ template', 'الـ decision tree والـ decision table']),
          grow(), hand('"Ours" = our example. ‡ = the slide differs or does not say it.', 'كلمة "من عندنا" يعني مثال بتاعنا، وعلامة ‡ يعني السلايد مختلف أو مقالش كده.')),

        pg(t('What is DevOps?', 'يعني إيه DevOps؟'),
          html`<div className="hf-open hf-in"><div className="hf-chap"><span className="n">4</span><span className="t">${A ? html`الفصل الرابع<br/>الـ DevOps والـ SRS` : html`Chapter four<br/>DevOps and the SRS`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Nobody Throws It Over the Wall', 'محدش يرمي الشغل من فوق السور')}</${H1}></div>`,
          say('dev', 'Version finished! I threw it over to operations. Bye.', 'خلصت النسخة! رميتها لفريق التشغيل. سلام.'),
          say('mgr', 'It has been failing all night, and you hear about it now?', 'دي واقعة من بالليل، وإنت لسه عارف دلوقتي؟', true),
          small('Two teams that work apart find problems <b>late</b> ‡. One team with <b>automatic steps</b> shortens the time between writing code and using it.', 'لما كل فريق يشتغل لوحده المشاكل بتبان <b>متأخر</b> ‡. فريق واحد و<b>خطوات آلية</b> يعني وقت أقل بين كتابة الكود واستخدامه.'),
          grow(), hand('(The scene is ours.)', '(المشهد من عندنا.)')),

        pg(null,
          h1('DevOps, word for word', 'تعريف الـ DevOps بالحرف'),
          def('<b>DevOps</b> is a <b>culture</b> which promotes <b>collaboration between Development and Operations Team</b> to deploy code to production <b>faster</b> in an <b>automated and repeatable</b> way.', 'الـ <b>DevOps</b> <b>ثقافة</b> بتشجع <b>التعاون بين فريق الـ development وفريق الـ operations</b> عشان الكود ينزل الـ production <b>أسرع</b> وبطريقة <b>آلية وتتكرر</b>.'),
          p('The word is a combination of two words: <b>development</b> and <b>operations</b>.', 'الكلمة متركبة من كلمتين: <b>development</b> و <b>operations</b>.'),
          grow(),
          brain('Which word of the definition tells you that DevOps is <b>not a program</b> you install?', 'أنهي كلمة في التعريف بتقولك إن الـ DevOps <b>مش برنامج</b> بتسطبه؟'),
          html`<${K.Reveal} id="r-cul">${small('<b>Culture.</b> The tools on the next pages only help it.', 'كلمة <b>culture</b>، يعني ثقافة شغل. والأدوات اللي جاية بتساعدها بس.')}</${K.Reveal}>`),

        pg(t('The DevOps loop', 'دورة الـ DevOps'), fig('se-4-loop', 'Walk once round the loop', 'لف لفة كاملة')),

        pg(null,
          h2('The drawing of the slide', 'رسمة السلايد'),
          loop(true),
          ul(['<b>Left ring:</b> Code on top, Build on the left, Test at the bottom.', '<b>Right ring:</b> Deploy on top, Operate on the right, Monitor at the bottom.', '<b>The cross:</b> Release goes from Test <b>up to Deploy</b>, over Plan. Plan goes from Monitor <b>up to Code</b>.'],
            ['<b>الحلقة الشمال</b>: فوق Code، وعلى الشمال Build، وتحت Test.', '<b>الحلقة اليمين</b>: فوق Deploy، وعلى اليمين Operate، وتحت Monitor.', '<b>التقاطع</b>: الـ Release طالعة من Test <b>لـ Deploy</b> ومعدية فوق Plan. والـ Plan طالعة من Monitor <b>لـ Code</b>.']),
          grow(), small('‡ The slide does not print "Dev" and "Ops" on the rings.', '‡ السلايد مش كاتب كلمتين Dev و Ops على الحلقات.')),

        pg(null,
          h2('Eight stages and their tools', 'المراحل الـ 8 وأدواتها'),
          tb('86px 1fr 92px', [[['Stage', 'المرحلة'], ['What happens ‡', 'بيحصل إيه ‡'], ['Tools', 'الأدوات']],
            [D('1. Plan'), ['features and tasks of the next release', 'مهام النسخة الجاية'], ['none', 'مفيش']], [D('2. Code'), ['write code, keep versions', 'نكتب الكود ونحفظ نسخه'], 'Confluence, Jira, Git'], [D('3. Build'), ['compile and package', 'نعمل برنامج جاهز'], 'sbt, Maven'], [D('4. Test'), ['automatic tests', 'اختبارات آلية'], 'Selenium, JUnit'],
            [D('5. Release'), ['approve and prepare', 'نوافق ونجهز'], 'Jenkins, Codeship'], [D('6. Deploy'), ['put it into production', 'ننزّلها للـ production'], 'DC/OS, Docker, AWS'], [D('7. Operate'), ['configure and run it', 'نظبط ونشغّل'], 'Chef, Ansible, Kubernetes'], [D('8. Monitor'), ['watch it, collect feedback', 'نراقب ونجمع feedback'], 'Nagios, Splunk, Datadog']]),
          small('The names and tools are the slide\'s; the explanations are standard ‡.', 'الأسامي والأدوات من السلايد، والشرح معلومة عامة ‡.')),

        pg(null, pencil(t('Fill the empty loop', 'املا الدورة الفاضية'), 'Tap the names in order, from stage 1.', 'دوس على الأسامي بالترتيب من أول مرحلة.'), html`<${LoopGame} />`),

        pg(null, pencil(t('One tool for each stage', 'أداة لكل مرحلة'), 'Tap a tool, then its stage on the slide.', 'دوس على الأداة، وبعدها على مرحلتها في السلايد.'),
          html`<${Match} id="m-tool" left=${['Git', 'Maven', 'JUnit', 'Jenkins', 'Docker', 'Kubernetes', 'Nagios']} right=${['Deploy', 'Test', 'Monitor', 'Code', 'Release', 'Build', 'Operate']} answer=${[3, 5, 1, 4, 0, 6, 2]} />`),

        pg(null, wq('w-dev', 'Final 2025/2026, Question 2 (a)', 'Describe with drawing the DevOps model?', ['<b>Definition:</b> a culture which promotes collaboration between Development and Operations Team to deploy code to production faster in an automated and repeatable way.', '<b>Drawing:</b> the infinity loop with the eight names in the right order.', '<b>Monitor feeds back to Plan</b>, so the loop never ends.'], 'التعريف، وبعده الرسمة. وكمّل بالصفحة الجاية.', html`<div>${loop()}<${K.Gap} h=${6} /></div>`)),

        pg(null,
          h2('The same answer, second half', 'باقي نفس الإجابة'),
          small('<b>One line for each stage, with a tool:</b>', '<b>سطر لكل مرحلة ومعاه أداة</b>:'),
          pre(['1 Plan     next features  (none)', '2 Code     write code     Git', '3 Build    package it     Maven', '4 Test     automatic      JUnit', '5 Release  approve        Jenkins', '6 Deploy   to production  Docker', '7 Operate  run it         Chef', '8 Monitor  watch it       Nagios']),
          small('<b>Then the features</b>, from the comparison with Agile:', '<b>وبعدها المميزات</b>، من جدول المقارنة مع الـ Agile:'),
          ul(['agility in both development and operations', 'processes such as CI, CD, CT', 'timeliness and quality have equal priority', 'smaller release cycles with immediate feedback', 'feedback from self (monitoring tools); automation'], ['المرونة في الـ development والـ operations', 'فيه processes زي CI و CD و CT', 'الوقت والجودة ليهم نفس الأولوية', 'نسخ صغيرة ومعاها feedback فوري', 'الـ feedback من أدوات المراقبة، وفيه automation'])),

        pg(t('DevOps vs Agile', 'الـ DevOps والـ Agile'),
          h1('DevOps vs Agile', 'الـ DevOps قصاد الـ Agile'),
          tb('82px 1fr 1fr', [[['Feature', 'النقطة'], 'DevOps', 'Agile'], ['Agility', ['in both Development and Operations', 'في الـ Development والـ Operations'], ['in only Development', 'في الـ Development بس']], ['Processes / practices', ['CI, CD, CT, etc.', D('CI, CD, CT, etc.')], ['Agile Scrum, Agile Kanban, etc.', D('Agile Scrum, Agile Kanban, etc.')]], ['Key focus', ['timeliness and quality: equal priority', 'الوقت والجودة نفس الأولوية'], ['timeliness is the main priority', 'الوقت هو الأولوية']], ['Release cycles / sprints', ['smaller, with immediate feedback', 'صغيرة ومعاها feedback فوري'], ['smaller', 'صغيرة']], ['Feedback', ['from self (monitoring tools)', 'من أدوات المراقبة'], ['from customers', 'من العملاء']], ['Scope of work', ['agility and need for automation', 'مرونة و automation'], ['agility only', 'مرونة بس']]]),
          grow(), small('‡ CI = continuous integration, CD = continuous delivery or deployment, CT = continuous testing.', '‡ الـ CI هي continuous integration، والـ CD هي continuous delivery أو deployment، والـ CT هي continuous testing.')),

        pg(null, fig('se-4-vs-agile', 'Six features, one by one', 'الست نقط واحدة واحدة')),

        pg(t('Git and GitHub', 'الـ Git والـ GitHub'),
          h1('Git is not GitHub', 'الـ Git غير الـ GitHub'),
          tb('66px 1fr 1fr', [['', 'Git', 'GitHub'], [['It is', 'هو إيه'], ['<b>local</b>: installed version control software on your machine', '<b>محلي</b>: برنامج version control متسطب على جهازك'], ['<b>cloud</b>: a hosting service that manages your Git repositories online', '<b>على الـ cloud</b>: خدمة بتستضيف الـ repositories أونلاين']], [['Core function', 'وظيفته'], ['tracks every change made to your source code over time', 'بيسجل كل تغيير في الكود'], ['the remote, centralized hub for local Git projects', 'المركز البعيد اللي بيجمع مشاريع Git']], [['Benefits', 'فايدته'], ['experiment safely; revert instantly if the code breaks', 'تجرب براحتك وترجع لنسخة قديمة فوراً'], ['back up, collaborate with teammates, submit lab projects', 'نسخة احتياطي، وشغل مع زمايلك، وتسليم مشاريع السكشن']]]),
          small('Git works <b>without</b> GitHub. GitHub needs Git projects to host. In the DevOps loop, Git is a tool of <b>Code</b>.', 'الـ Git بيشتغل <b>من غير</b> GitHub، لكن الـ GitHub محتاج مشاريع Git. ومكان الـ Git في الدورة هو مرحلة <b>Code</b>.')),

        pg(t('Requirements', 'الـ requirements'),
          h1('What do they want?', 'هما عايزين إيه؟'),
          def('<b>Requirement:</b> a <b>condition or capability needed by a user</b> to solve a problem or achieve a specific objective.', 'الـ <b>requirement</b>: <b>شرط أو إمكانية المستخدم محتاجها</b> عشان يحل مشكلة أو يوصل لهدف معين.'),
          def('<b>Requirements Engineering:</b> the disciplined process of <b>gathering, analyzing, and documenting</b> these needs. The <b>bridge between what the client imagines and what the developers finally build</b>.', 'الـ <b>Requirements Engineering</b>: عملية منظمة <b>بنجمع ونحلل ونوثق</b> بيها الاحتياجات دي. وهي <b>الكوبري بين اللي العميل متخيله واللي المبرمجين هيبنوه</b>.'),
          small('The SRS deck says it in two halves:', 'وسلايدات الـ SRS بتقولها على نصين:'),
          ul(['<b>what the software must do</b>: operations, user interactions, data processing', '<b>the constraints under which it should operate</b>: limitations and boundaries'], ['<b>البرنامج لازم يعمل إيه</b>: عمليات وتعامل مع المستخدم ومعالجة بيانات', '<b>القيود اللي هيشتغل جواها</b>: الحدود بتاعته'])),

        pg(null,
          h2('Six questions of the analyst', 'أسئلة الـ analyst الستة'),
          small('The <b>analyst</b> starts by collecting all information from the customer. To obtain a good product he must clearly understand:', 'الـ <b>analyst</b> بيبدأ يجمع كل المعلومات من العميل. وعشان المنتج يطلع كويس لازم يفهم:'),
          ol(['What is the <b>problem</b>?', '<b>Why</b> is it important to solve the problem?', 'What are the <b>possible solutions</b>?', 'What exactly are the data <b>input</b> to the system and the data <b>output</b> by it?', 'What are the likely <b>complexities</b> while solving it?', 'If external software or hardware must interface with it, what exactly would the <b>data interchange formats</b> be?'],
            ['إيه <b>المشكلة</b>؟', '<b>ليه</b> مهم نحلها؟', 'إيه <b>الحلول الممكنة</b>؟', 'إيه بالظبط البيانات <b>الداخلة</b> والبيانات <b>الخارجة</b>؟', 'إيه <b>الصعوبات</b> اللي ممكن تقابلنا؟', 'لو هنتعامل مع software أو hardware خارجي، <b>شكل تبادل البيانات</b> هيبقى إيه بالظبط؟']),
          grow(), hand('Problem, why, solutions, data, complexities, outside.', 'المشكلة، ليه، الحلول، البيانات، الصعوبات، برّه.')),

        pg(t('Stakeholders', 'الـ stakeholders'),
          h1('Who cares about it?', 'مين يهمه الموضوع؟'),
          def('<b>Stakeholder:</b> anyone who has a <b>direct or indirect interest</b> in the software being built.', 'الـ <b>stakeholder</b>: أي حد ليه <b>مصلحة مباشرة أو غير مباشرة</b> في البرنامج.'),
          tb('96px 1fr', [['End users', ['interact directly with the software <b>daily</b> to accomplish their tasks', 'بيستخدموا البرنامج <b>كل يوم</b> في شغلهم']], ['Clients and sponsors', ['individuals or organizations <b>paying</b> for the project and defining the business goals', 'اللي <b>بيدفعوا</b> وبيحددوا أهداف البيزنس']], ['Development team', ['engineers, designers, testers, managers: <b>build and maintain</b> the system', 'مهندسين ومصممين ومختبرين ومديرين: <b>بيبنوا السيستم ويصونوه</b>']]], { nohead: true }),
          grow(), say('cust', 'I never open the app. But I pay for it, so I count!', 'أنا مبفتحش التطبيق، بس أنا اللي بدفع، يبقى ليا رأي!')),

        pg(null,
          h2('Example: a ride-sharing app', 'مثال: تطبيق مشاوير'),
          small('<b>Primary</b> stakeholders use the service itself:', 'الـ <b>primary</b> بيستخدموا الخدمة نفسها:'),
          tb('94px 1fr', [['Riders', ['quick booking, accurate ETAs, safe transportation', 'حجز سريع، وميعاد وصول مظبوط، ومشوار آمن']], ['Drivers', ['fair compensation, clear navigation routing, consistent ride requests', 'أجر عادل، وطريق واضح، وطلبات مستمرة']]], { nohead: true }),
          small('<b>Secondary</b> stakeholders are around it:', 'والـ <b>secondary</b> حواليها:'),
          tb('94px 1fr', [['Regulators', ['government bodies: compliance with local transport laws', 'جهات حكومية: الالتزام بقوانين النقل']], ['Payment gateways', ['financial services handling secure transactions', 'خدمات مالية للدفع الآمن']], ['Support admins', ['internal staff: user disputes and platform safety', 'موظفين الدعم: مشاكل المستخدمين وأمان المنصة']]], { nohead: true })),

        pg(t('Functional and non-functional', 'الـ functional والـ non-functional'),
          h1('What, and how', 'إيه، وإزاي'),
          def('<b>Functional requirements</b> define exactly <b>what the system must do</b> to solve the user\'s problem: software features, calculations, data manipulation, business rules.', 'الـ <b>functional requirements</b>: <b>السيستم لازم يعمل إيه</b> بالظبط عشان يحل مشكلة المستخدم: features وحسابات وتعديل بيانات وقواعد بيزنس.'),
          def('<b>Non-functional requirements</b> define <b>how the system behaves</b>: quality attributes such as performance, security, reliability, usability, scalability.', 'الـ <b>non-functional requirements</b>: <b>السيستم بيتصرف إزاي</b>، يعني صفات الجودة: performance و security و reliability و usability و scalability.'),
          small('<b>In the lecture\'s words:</b> characteristics which <b>cannot be expressed as functions</b>, such as <b>maintainability, portability and usability</b>.', '<b>بكلام المحاضرة</b>: خصائص <b>مينفعش تتكتب كـ functions</b>، زي <b>maintainability و portability و usability</b>.'),
          grow(), hand('A new ability? Functional. A limit or a quality? Non-functional.', 'قدرة جديدة؟ functional. حد أو جودة؟ non-functional.')),

        pg(null,
          h2('Real sentences', 'جمل حقيقية'),
          small('<b>Functional:</b>', '<b>أمثلة functional</b>:'),
          ul(['The system must allow users to log in using a valid email and password.', 'The system must automatically calculate the total cart price including a 15% regional tax.'], ['المستخدم يعمل login بإيميل وباسورد صح.', 'السيستم يحسب إجمالي الـ cart لوحده ومعاه ضريبة 15%.']),
          small('<b>Non-functional:</b>', '<b>أمثلة non-functional</b>:'),
          ul(['The app homepage must load within 2 seconds for 95% of incoming requests.', 'All user passwords must be securely encrypted using the SHA-256 algorithm.'], ['الصفحة الرئيسية تفتح في ثانيتين لـ 95% من الطلبات.', 'كل الباسوردات تتأمن بـ SHA-256.']),
          watch('‡ The slide says "encrypted", but SHA-256 is a <b>hashing</b> algorithm, not encryption.', '‡ السلايد كاتب encrypted، بس الـ SHA-256 في الحقيقة <b>hashing</b> مش encryption.')),

        pg(null, fig('se-4-what-how', 'Eight sentences from an e-commerce shop', 'تمن جمل من متجر أونلاين')),

        pg(null, mq('q-fr', /^What is a Functional Requirement\?/), grow(), hand('Functional = the tasks the program must complete.', 'الـ functional يعني المهام اللي البرنامج لازم يعملها.')),

        pg(t('The SRS', 'الـ SRS'),
          h1('Write it down: the SRS', 'اكتبها: الـ SRS'),
          def('<b>Software Requirements Specification:</b> the official document that comprehensively details <b>all functional and non-functional requirements</b>. A strict <b>agreement and contract between the customers and the development team</b>.', 'الـ <b>SRS</b>: المستند الرسمي اللي فيه <b>كل الـ functional والـ non-functional requirements</b> بالتفصيل. وهو <b>اتفاق وعقد بين العميل وفريق التطوير</b>.'),
          small('<b>A well-written SRS:</b>', '<b>لو مكتوب كويس</b>:'),
          ul(['minimizes misunderstandings', 'reduces development costs', 'serves as a blueprint for testing and final validation'], ['بيقلل سوء الفهم', 'بيقلل تكلفة التطوير', 'بيبقى المرجع للـ testing والتأكد النهائي']),
          small('<b>Older slides (lab 4):</b> also called the <b>requirement specification document</b>; a documentation for a project, proposed to the customer for <b>approval</b>.', '<b>السلايدات القديمة (سكشن 4)</b>: اسمه كمان <b>requirement specification document</b>، وهو توثيق للمشروع بيتقدم للعميل <b>عشان يوافق عليه</b>.')),

        pg(null,
          h2('Three important parts', 'التلات أجزاء المهمة'),
          ol(['<b>Functional requirements</b> of the system', '<b>Non-functional requirements</b> of the system', '<b>Goals of implementation</b>'], ['الـ <b>functional requirements</b>', 'الـ <b>non-functional requirements</b>', 'الـ <b>goals of implementation</b>']),
          small('<b>Figure:</b> the system performs a set of functions {f<sub>i</sub>}. Each one turns some input into some output:', '<b>الرسمة</b>: السيستم صندوق جواه مجموعة functions، وكل واحدة بتحول input لـ output:'),
          pre(['       ┌────────┐', 'i1 ──→ │        │ ──→ o1', 'i2 ──→ │  {fi}  │ ──→ o2', ' :     │        │      :', 'in ──→ │        │ ──→ on', '       └────────┘', 'Input              Output'])),

        pg(null,
          h2('Goals of implementation', 'الـ goals of implementation'),
          p('This section might document issues such as:', 'الجزء ده ممكن يوثق حاجات زي:'),
          ol(['<b>revisions to the system functionalities</b> that may be required in the future', '<b>new devices to be supported</b> in the future', '<b>reusability</b> issues'], ['<b>تعديلات على وظايف السيستم</b> ممكن تتطلب في المستقبل', '<b>أجهزة جديدة هندعمها</b> بعدين', 'موضوع الـ <b>reusability</b>']),
          small('Developers <b>keep them in their mind during development</b>, so that the system may meet some aspects that are <b>not required immediately</b>.', 'المبرمجين <b>بيحطوها في دماغهم وهما شغالين</b>، عشان السيستم يستوعب حاجات <b>مش مطلوبة دلوقتي</b>.'),
          grow(),
          brain('"The product should later support fingerprint readers, although nobody needs them now." Which part?', 'المنتج بعدين يدعم قارئ بصمة، بس محدش محتاجه دلوقتي. يتكتب في أنهي جزء؟'),
          html`<${K.Reveal} id="r-goal">${small('<b>Goals of implementation:</b> a new device for the future.', 'في الـ <b>goals of implementation</b>: جهاز جديد للمستقبل.')}</${K.Reveal}>`),

        pg(t('Writing functional requirements', 'كتابة الـ functional requirements'),
          h1('From a problem to R1.1', 'من المشكلة لـ R1.1'),
          ol(['Give each function a <b>number and a name</b>.', 'Write its <b>input</b>.', 'Write its <b>output</b>.', 'If the user goes through steps, split it into <b>sub-requirements</b>: R1.1, R1.2, ...'], ['ادي كل function <b>رقم واسم</b>.', 'اكتب الـ <b>input</b>.', 'اكتب الـ <b>output</b>.', 'لو المستخدم بيمشي في خطوات، قسمها <b>لأرقام فرعية</b> زي R1.1 و R1.2.']),
          small('<b>Example 1, the library system:</b>', '<b>مثال 1، سيستم المكتبة</b>:'),
          pre(['F1: Search Book function', 'Input : an author\'s name', 'Output: details of the author\'s', '        books and the location of', '        these books in the library'])),

        pg(null,
          h2('Example 2: withdraw cash', 'مثال 2: سحب فلوس من الـ ATM'),
          pre(['R1: withdraw cash', ' R1.1 select withdraw amount option', '  Input : "withdraw amount" option', '  Output: user prompted to enter', '          the account type', ' R1.2 select account type', '  Input : user option', '  Output: prompt to enter amount', ' R1.3 get required amount', '  Input : amount to be withdrawn', '  Output: the requested cash and', '          printed transaction', '          statement']),
          small('<b>The amount:</b> integer values <b>greater than 100 and less than 10,000 in multiples of 100</b>. Smallest valid: 200. Largest: 9,900 ‡.', '<b>المبلغ</b>: رقم صحيح <b>أكبر من 100 وأقل من 10,000 ومن مضاعفات 100</b>. أقل مبلغ 200 وأكبر مبلغ 9,900 ‡.')),

        pg(null, fig('se-4-atm', 'Play the three requirements', 'جرّب التلات خطوات بنفسك')),

        pg(t('A good SRS', 'الـ SRS الكويس'),
          h1('Six properties', 'ست صفات'),
          tb('108px 1fr', [['Concise', ['and at the same time <b>unambiguous, consistent, complete</b>', 'مختصر، وفي نفس الوقت <b>واضح ومش متناقض وكامل</b>']], ['Structured', ['easy to <b>understand and modify</b>', 'سهل <b>يتفهم ويتعدل</b>']], ['Black-box view', ['specify only <b>what</b> the system should do, not <b>how</b>', 'بيقول السيستم <b>بيعمل إيه</b>، مش <b>إزاي</b>']], ['Conceptual integrity', ['so that the reader can <b>easily understand</b> it', 'أفكاره متماسكة، فالقارئ <b>يفهمه بسهولة</b>']], ['Response to undesired events', ['characterizes <b>acceptable responses</b> to them', 'بيحدد <b>الرد المقبول</b> على الأحداث غير المرغوبة']], ['Verifiable', ['<b>all requirements</b> as documented should be verifiable', '<b>كل requirement</b> فيه نقدر نتأكد منه']]], { nohead: true }),
          grow(),
          check('c-ver', '"The system shall be fast and easy." Which property is broken?', '<b>Verifiable.</b> There is no measurable limit to test.', 'صفة الـ <b>verifiable</b>، لأن مفيش رقم نقيس عليه.')),

        pg(null,
          h2('Two lists of problems', 'قايمتين مشاكل'),
          small('<b>Without an SRS document:</b>', '<b>لو مفيش SRS</b>:'),
          ol(['Not implemented according to <b>customer needs</b>.', '<b>Developers</b> would not know what exactly is required.', 'Very difficult for <b>maintenance engineers</b> to understand the functionality.', 'Very difficult to write the <b>users\' manuals</b> properly.'], ['السيستم مش هيطلع زي <b>احتياج العميل</b>.', '<b>المبرمجين</b> مش هيعرفوا المطلوب بالظبط.', '<b>مهندسين الصيانة</b> هيتعبوا في فهم الوظايف.', 'صعب نكتب <b>الـ users\' manuals</b> صح.']),
          small('<b>With an unstructured specification:</b>', '<b>لو الـ SRS مش منظم</b>:'),
          ol(['Very difficult to <b>understand</b>.', 'Very difficult to <b>modify</b>.', '<b>Conceptual integrity</b> would not be shown.', 'Might be <b>ambiguous</b> and inconsistent ‡.'], ['صعب <b>يتفهم</b>.', 'صعب <b>يتعدل</b>.', 'مش هيبان فيه <b>conceptual integrity</b>.', 'ممكن يبقى <b>ambiguous</b> ومتناقض ‡.']),
          grow(), small('‡ The slide prints "unambiguous": a slip, that is a good property.', '‡ السلايد كاتب unambiguous، ودي غلطة كتابة لأنها صفة كويسة.')),

        pg(null, pencil(t('Missing or messy?', 'مش موجود ولا مش منظم؟'), 'N = no SRS at all, U = an unstructured SRS.', 'اختار N لو مفيش SRS خالص، و U لو موجود بس مش منظم.'),
          html`<${Sort} id="s-prob" bins=${[['N', t('No SRS', 'مفيش SRS')], ['U', t('Unstructured', 'مش منظم')]]} items=${[[t('Manuals are hard to write', 'صعب نكتب الـ manuals'), 0], [t('Hard to modify the document', 'صعب نعدل المستند'), 1], [t('Developers do not know what is required', 'المبرمجين مش عارفين المطلوب'), 0], [t('Conceptual integrity not shown', 'مفيش conceptual integrity باينة'), 1], [t('Customer needs are not met', 'احتياج العميل متحققش'), 0], [t('The text is ambiguous', 'الكلام غامض'), 1]]} />`,
          grow(), hand('No SRS hurts people. A messy SRS hurts the document.', 'غياب الـ SRS بيضر الناس. والمش منظم مشكلته في المستند نفسه.')),

        pg(t('Decision trees and tables', 'الـ decision tree والـ decision table'),
          h1('Draw the logic', 'ارسم المنطق'),
          def('<b>Decision tree:</b> a <b>graphic view of the processing logic</b> involved in decision making and the corresponding actions taken. <b>Edges = conditions. Leaf nodes = actions.</b>', 'الـ <b>decision tree</b>: <b>رسمة لمنطق اتخاذ القرار</b> والـ actions اللي بتتعمل. <b>الـ edges هي الشروط، والـ leaf nodes هي الـ actions.</b>'),
          def('<b>Decision table</b> ‡: the same logic as a grid. Conditions above, actions below, each column is one <b>rule</b>.', 'الـ <b>decision table</b> ‡: نفس المنطق في جدول. الشروط فوق، والـ actions تحت، وكل عمود <b>rule</b>.'),
          ul(['<b>x</b> = do this action', '<b>dash</b> in a condition = it does not matter'], ['علامة <b>x</b> يعني نفذ الـ action', 'والـ <b>شرطة</b> في الشروط يعني مش فارقة']),
          grow(), small('First example: <b>Library Membership Automation Software (LMS)</b> with three options: new member, renewal, cancel membership.', 'أول مثال: <b>برنامج عضوية المكتبة (LMS)</b> وفيه 3 اختيارات: عضو جديد، تجديد، إلغاء.')),

        pg(null,
          h2('The LMS tree', 'شجرة الـ LMS'),
          pre(['User output → Valid selection?', '├─ Yes', '│  ├─ New member', '│  │    Ask for member\'s name,', '│  │      address, etc.', '│  │    Create membership details', '│  │    Print bill', '│  ├─ Renewal', '│  │    Ask for membership details', '│  │    Update expiry date', '│  │    Print bill', '│  └─ Cancellation', '│       Ask for membership details', '│       Delete membership record', '│       Print cheque', '└─ No (invalid option)', '       Display error message']),
          small('Four leaves, so four rules in the table.', 'فيها 4 نهايات، يبقى الجدول فيه 4 rules.')),

        pg(null, fig('se-4-lms', 'Press an option, light a rule', 'دوس على اختيار ونوّر الـ rule')),

        pg(t('The sales promotion policy', 'سياسة الخصومات'),
          h1('The lecture question', 'سؤال المحاضرة'),
          ul(['<b>Preferred</b> customers who order <b>more than 1000$</b>: <b>5% discount</b>, and an <b>additional 5%</b> if they used our charge card.', '<b>Preferred</b> customers who do <b>not</b> order more than 1000$: a <b>25$ bonus coupon</b>.', '<b>All other</b> customers: a <b>5$ bonus coupon</b>.'], ['العميل <b>المميز</b> اللي طلب <b>بأكتر من 1000 دولار</b>: خصم <b>5%</b>، و<b>5% كمان</b> لو استخدم الـ charge card بتاعنا.', 'العميل <b>المميز</b> اللي <b>مطلبش</b> أكتر من 1000: كوبون بـ <b>25 دولار</b>.', '<b>أي عميل تاني</b>: كوبون بـ <b>5 دولار</b>.']),
          pencil(t('Your turn first', 'جرّب الأول'), 'Represent it with a decision tree and a decision table. Ask in order: preferred, then the order, then the card.', 'ارسم decision tree و decision table. اسأل بالترتيب: مميز؟ وبعدها حجم الطلب، وبعدها الكارت.'),
          grow(), hand('No paper we have asked it yet. It is solved in the slides, so be ready.', 'لسه مجاش في أي ورقة عندنا، بس محلول في السلايدات، فخليك جاهز.')),

        pg(null, fig('se-4-promo', 'Step 1: the tree (circles decide, squares end)', 'الخطوة 1: الشجرة (الدواير قرار والمربعات نهاية)')),

        pg(null,
          h2('Step 2: the full table', 'الخطوة 2: الجدول الكامل'),
          small('3 yes/no conditions: 2<sup>3</sup> = <b>8 rules</b>. Fill the rows in halves, then mark the actions of each column.', 'عندنا 3 شروط، يبقى <bdi dir="ltr">2<sup>3</sup> = 8</bdi> rules. املا الصفوف بالنص، وبعدها علّم الـ actions في كل عمود.'),
          data(null, '1fr repeat(8, 25px)', promoRows(FULL), (r, j) => j > 0 && r[j] === 'X'),
          pre(['row 1: YYYY NNNN', 'row 2: YY NN YY NN', 'row 3: Y N Y N Y N Y N']),
          grow(), hand('Four conditions? 16 rules. Each one doubles the columns.', 'لو 4 شروط يبقوا 16. كل شرط بيضرب العدد في 2.')),

        pg(null, fig('se-4-merge', 'Step 3: merge what does not matter', 'الخطوة 3: ادمج اللي مش فارق')),

        pg(null,
          h2('The simplified table', 'الجدول المبسط'),
          data(null, '1fr repeat(4, 34px)', promoRows(SIMPLE), (r, j) => j > 0 && r[j] === 'X'),
          small('<b>Check:</b> ' + SIMPLE.length + ' rules = 4 squares of the tree. And ' + SIMPLE.map(x => x.n).join(' + ') + ' = 8, so every column is covered.', '<b>راجع</b>: عندنا ' + SIMPLE.length + ' rules زي الـ 4 مربعات. ومجموع الأعمدة <bdi dir="ltr">' + SIMPLE.map(x => x.n).join(' + ') + ' = 8</bdi>، يعني غطينا الكل.'),
          watch('‡ An order of <b>exactly 1000$</b>: the question says "more than 1000$" (so the 25$ coupon), but the slides draw "&gt;= $1,000" (so the 5%). Copy the condition exactly as the question states it.', '‡ طلب بـ <b>1000 بالظبط</b>: السؤال قايل أكتر من 1000 (يعني كوبون 25)، والسلايد راسم 1000 أو أكتر (يعني خصم 5%). اكتب الشرط زي ما هو في السؤال.')),

        pg(t('Components of an SRS', 'مكونات الـ SRS'),
          h1('Three core components', 'المكونات الأساسية'),
          tb('100px 1fr', [[D('1. Introduction'), ['purpose, document scope, definitions and acronyms ‡: everyone understands the <b>context</b>', 'الغرض والـ scope والتعريفات والاختصارات ‡: عشان الكل يفهم <b>السياق</b>']], [D('2. Overall description'), ['user characteristics, operating environment, constraints or assumptions', 'صفات المستخدمين وبيئة التشغيل والقيود أو الافتراضات']], [D('3. Specific requirements'), ['<b>the core</b>: detailed functional, non-functional, interface rules', '<b>القلب</b>: الـ functional والـ non-functional وقواعد الـ interface']]], { nohead: true }),
          small('<b>LibrarySys, part 1:</b>', '<b>مثال LibrarySys، الجزء الأول</b>:'),
          tb('86px 1fr', [['Purpose', ['manage borrowing, returns, inventory for the university library', 'إدارة الاستعارة والإرجاع والمخزون في مكتبة الجامعة']], ['Scope', ['secure web portal for registered students and library staff', 'بوابة ويب آمنة للطلبة المسجلين والموظفين']], ['Users', ['students: intuitive UI. Librarians: powerful admin dashboard', 'الطلبة: واجهة سهلة. والأمناء: dashboard قوية']], ['Constraint', ['any modern browser, no external plugins', 'أي browser حديث من غير plugins']]], { nohead: true })),

        pg(null,
          h2('LibrarySys, section 3', 'الجزء التالت في LibrarySys'),
          pre(['3.1 Functional', 'REQ-01: a student may borrow a', '  maximum of 3 books at a time', 'REQ-02: automatically email users', '  24 hours before a book is due', '3.2 Non-functional', 'PERF-01: catalog search queries', '  resolve in under 500 ms', 'SEC-01: only users with the', '  \'Librarian\' role can modify or', '  delete inventory records']),
          small('Each requirement has its own <b>ID</b>, so it can be <b>traced and tested</b>.', 'كل requirement ليه <b>ID</b> بتاعه، عشان <b>نتابعه ونختبره</b>.'),
          grow(), small('‡ In part 1 the slide\'s words are printed out of order: "Purpose, Document, Definitions, Scoped Acronyms".', '‡ كلمات الجزء الأول مطبوعة ملخبطة في السلايد:<span class="ltr">"Purpose, Document, Definitions, Scoped Acronyms"</span>')),

        pg(null,
          h2('A second example: the calculator', 'مثال تاني: الآلة الحاسبة'),
          tb('104px 1fr', [['Introduction', ['an application to ease numerical operations on digital devices', 'تطبيق يسهل العمليات الحسابية على الأجهزة']], ['Functional', ['(1) addition and subtraction; (2) multiplication and division with precision and accuracy', 'جمع وطرح، وضرب وقسمة بدقة']], ['Non-functional', ['rapid response, intuitive design, fail-safe mechanisms', 'رد سريع، وتصميم سهل، وأمان ضد الأعطال']], ['System features', ['basic calculator module (essential operations); calculation history (a visual catalog of prior computations)', 'الـ module الأساسي للعمليات، والـ history بتاع الحسابات القديمة']]], { nohead: true }),
          pencil(t('Lab deliverable', 'المطلوب في السكشن'), 'Write an SRS document for your group project. Identify <b>all key stakeholders, functional requirements and non-functional requirements</b>.', 'اكتب SRS لمشروع الجروب، وحدد <b>كل الـ stakeholders والـ functional والـ non-functional requirements</b>.')),

        pg(t('Importance and the RTM', 'أهمية الـ SRS والـ RTM'),
          h2('Why the SRS matters', 'الـ SRS مهم ليه؟'),
          ol(['<b>Communication tool:</b> a mediator, eliminating misunderstandings between clients and developers.', '<b>Development foundation:</b> a cornerstone for the system design and development.', '<b>Validation and verification:</b> benchmarks to check the software against the user specifications.'], ['<b>أداة تواصل</b>: وسيط بيمنع سوء الفهم بين العميل والمبرمج.', '<b>أساس للتطوير</b>: حجر الأساس للـ design والشغل.', 'الـ <b>validation والـ verification</b>: مرجع نقيس عليه البرنامج بعد ما يخلص.']),
          small('<b>More components:</b>', '<b>مكونات تانية</b>:'),
          tb('112px 1fr', [['External interfaces', ['user and system interaction interfaces', 'تعامل المستخدم والأنظمة مع البرنامج']], ['System features', ['the software in modular components, one feature at a time', 'البرنامج متقسم لأجزاء، feature ورا feature']], ['Data requirements', ['data management protocols: integrity and usability of data', 'إدارة البيانات وسلامتها وسهولة استخدامها']]], { nohead: true })),

        pg(null,
          h2('Requirements Traceability Matrix', 'الـ RTM'),
          def('<b>RTM:</b> a table whose rows and columns record the lineage of each requirement, connecting <b>the origin of a requirement to its fulfillment in the final software product</b>.', 'الـ <b>RTM</b>: جدول بيسجل تاريخ كل requirement، وبيربط <b>أصله بتنفيذه في المنتج النهائي</b>.'),
          tb('108px 1fr', [['Requirement lineage', ['traces each requirement from inception to implementation', 'بيتابع الـ requirement من أوله للتنفيذ']], ['Accountability', ['every requirement is accounted for', 'مفيش requirement بيتنسي']], ['Traceability', ['efficient tracking and management amidst changes and project evolution', 'متابعة سهلة مع أي تغيير في المشروع']]], { nohead: true }),
          grow(), hand('An empty cell = work that nobody did.', 'خانة فاضية يعني شغل محدش عمله.')),

        pg(null, fig('se-4-rtm', 'Erase a cell and see', 'امسح خانة وشوف')),

        pg(null,
          h2('Appendices and conclusion', 'الـ appendices والخلاصة'),
          small('<b>Appendices:</b> extra information that supports the main document.', 'الـ <b>appendices</b>: معلومات زيادة بتدعم المستند الأساسي.'),
          tb('112px 1fr', [['Glossary', ['defines technical terms', 'بيشرح المصطلحات']], ['References', ['authoritative sources', 'مصادر موثوقة']], ['Supporting documents', ['additional resources and background material', 'مواد إضافية وخلفية عن الموضوع']]], { nohead: true }),
          small('<b>Conclusion:</b> the SRS is a dynamic blueprint that gives:', '<b>الخلاصة</b>: الـ SRS خريطة متجددة بتدي:'),
          tb('112px 1fr', [['Clarity', ['clear communication, mutual understanding', 'تواصل واضح وفهم مشترك']], ['Guidance', ['a roadmap for systematic development and quality assurance', 'خريطة للتطوير المنظم وضمان الجودة']], ['Quality', ['precise requirements enhance software quality', 'المتطلبات الدقيقة بتعلي جودة البرنامج']]], { nohead: true })),

        pg(t('The SRS template', 'الـ template بتاع الـ SRS'),
          h1('The template, five sections', 'الـ template: خمس أقسام'),
          tb('92px 1fr', [[D('1. Introduction'), D('1.1 Purpose, 1.2 Scope, 1.3 Definitions, acronyms and abbreviations, 1.4 References, 1.5 Overview')], [D('2. The Overall Description'), D('2.1 Product perspective (operations, site adaptation), 2.2 Product functions, 2.3 User characteristics, 2.4 General constraints, 2.5 Assumptions and dependencies')]], { nohead: true, ltr: true }),
          grow(), brain('Which section would you give to the customer, and which to the developer?', 'أنهي قسم تديه للعميل، وأنهي قسم للمبرمج؟'),
          html`<${K.Reveal} id="r-sec">${small('Section <b>2</b> to the customer, section <b>3</b> to the developer.', 'القسم <b>2</b> للعميل، والقسم <b>3</b> للمبرمج.')}</${K.Reveal}>`),

        pg(null,
          h2('The template, continued', 'باقي الـ template'),
          tb('92px 1fr', [[D('3. Specific Requirements'), D('3.1 External interfaces (system, user, hardware, software, communications), 3.2 Functional, 3.3 Use cases, 3.4 Classes / objects, 3.5 Non-functional, 3.6 Inverse, 3.7 Logical database, 3.8 Design constraints (standards compliance)')], [D('4. Analysis Models'), D('4.1 Sequence, 4.2 Data flow, 4.3 State-transition diagrams')], [D('5. Supporting Information'), D('Appendix A: background research; Appendix B: data dictionary')]], { nohead: true, ltr: true }),
          small('<b>3.5 has six:</b> performance, reliability, availability, security, maintainability, portability.', '<b>القسم 3.5 فيه ستة</b>:<span class="ltr">performance, reliability, availability, security, maintainability, portability</span>')),

        pg(null,
          h2('Who reads what', 'مين بيقرا إيه'),
          small('Write <b>what</b> the system must do so that designers can ultimately build it. <b>"Do not use this document for design!"</b>', 'اكتب السيستم <b>بيعمل إيه</b> عشان المصممين يبنوه. و<b>متستخدمش المستند ده للـ design</b>.'),
          ul(['It opens with a <b>revision history</b> (date, description, author, comments) and a <b>document approval</b> table (signature, printed name, title, date).', '<b>Section 1:</b> purpose and audience; scope: name the product, what it <b>will and will not do</b>, benefits, objectives, goals; the overview says how the rest is organized.', '<b>Section 2:</b> background in plain English <b>for the customer</b>.', '<b>Section 3:</b> the largest and most important, <b>for the developers</b>.', 'The scope is an <b>executive-level summary</b>: do not list all the requirements there.'],
            ['بيبدأ بجدول <b>revision history</b> (التاريخ والوصف والكاتب والملاحظات) وجدول <b>approval</b> (التوقيع والاسم والوظيفة والتاريخ).', '<b>القسم 1</b>: الغرض ومين هيقرا. والـ scope: اسم المنتج، و<b>هيعمل إيه ومش هيعمل إيه</b>، وفوايده وأهدافه. والـ overview بيقول الباقي مترتب إزاي.', '<b>القسم 2</b>: خلفية بلغة بسيطة <b>للعميل</b>.', '<b>القسم 3</b>: الأكبر والأهم، <b>للمبرمجين</b>.', 'الـ scope <b>ملخص للإدارة</b>، متكتبش فيه كل الـ requirements.'])),

        pg(null,
          h2('Constraint or assumption?', 'قيد ولا افتراض؟'),
          small('<b>General constraints (2.4):</b> anything that <b>limits the developer\'s options</b>:', 'الـ <b>general constraints (2.4)</b>: أي حاجة <b>بتقلل اختيارات المبرمج</b>:'),
          tb('1fr 1fr', [['regulatory policies', 'higher-order language requirements'], ['hardware limitations', 'signal handshake protocols'], ['interface to other applications', 'reliability requirements'], ['parallel operation', 'criticality of the application'], ['audit functions, control functions', 'safety and security considerations']], { nohead: true, ltr: true }),
          small('<b>Assumptions and dependencies (2.5):</b> not design constraints, but factors <b>whose change would change the SRS</b>.', 'الـ <b>assumptions and dependencies (2.5)</b>: مش قيود على التصميم، دي عوامل <b>لو اتغيرت الـ SRS نفسه يتغير</b>.'),
          small('Example: we assume a specific operating system will be available. If it is not, the SRS must change.', 'مثال: فرضنا إن نظام تشغيل معين موجود. لو طلع مش موجود، لازم الـ SRS يتعدل.')),

        pg(null,
          h2('Each requirement: eight things', 'كل requirement لازم يكون 8 حاجات'),
          tb('1fr 1fr', [['1. correct', '5. prioritized'], ['2. traceable (forward and backward)', '6. complete'], ['3. unambiguous', '7. consistent'], ['4. verifiable (testable)', '8. uniquely identifiable (like 3.4.5.6)']], { nohead: true, ltr: true }),
          small('<b>For each functional requirement write five things:</b>', '<b>ولكل functional requirement اكتب 5 حاجات</b>:'),
          pre(['introduction → inputs → processing', '→ outputs → error handling']),
          small('<b>Non-functional requirements</b> are stated in <b>measurable terms</b>:', 'والـ <b>non-functional</b> تتكتب <b>بأرقام تتقاس</b>:'),
          ul(['95% of transactions processed in less than a second', 'downtime not more than 1 minute per day'], ['نسبة 95% من العمليات تخلص في أقل من ثانية', 'السيستم ميقعش أكتر من دقيقة في اليوم'])),

        pg(null,
          h2('Smaller rules, real marks', 'قواعد صغيرة بس مهمة'),
          watch('SQL Server because <b>you like it</b>: a <b>design choice</b>. SQL Server because <b>the customer requires it</b>: a <b>requirement</b>.', 'اخترت SQL Server عشان <b>عاجبك</b>: ده <b>design choice</b>. ولو <b>العميل طالبه</b>: يبقى <b>requirement</b>.'),
          ul(['<b>Site adaptation (2.1.2):</b> what the customer must buy, install or change at the site before the software works.', 'A section does not apply? <b>Do not delete it.</b> Write "The system has no hardware interface requirements", so the reader knows it was not forgotten.', '<b>Each analysis model</b> (section 4) has an introduction and a description, and is traceable to the requirements.'],
            ['الـ <b>site adaptation (2.1.2)</b>: اللي العميل لازم يشتريه أو يركبه أو يغيره في مكانه قبل ما البرنامج يشتغل.', 'قسم مش محتاجه؟ <b>متمسحوش</b>. اكتب إن مفيش متطلبات هنا، عشان القارئ يعرف إنك منسيتهوش.', '<b>كل analysis model</b> في القسم 4 ليه مقدمة ووصف، ونقدر نرجعه للـ requirements.'])),

        pg(null,
          h2('The shorter outline', 'النسخة الأقصر'),
          small('Older slides (lab 4):', 'من السلايدات القديمة (سكشن 4):'),
          tb('108px 1fr', [[D('1. Introduction'), D('purpose, scope, definitions and abbreviations, references')], [D('2. Overall description'), D('product perspective, product functions, user characteristics, constraints, assumptions, <b>apportioning of requirements</b>')], [D('3. Specific requirements'), D('user, hardware and software interfaces; functional requirements for each user class: the user, the owner, the administrator')]], { nohead: true, ltr: true }),
          grow(),
          html`<${Dumb} qa=${A ? [['الأجزاء المهمة تلاتة ولا المكونات تلاتة؟', '<b>المحاضرة</b>: functional و non-functional و goals of implementation. و<b>السكشن</b>: introduction و overall description و specific requirements.']] : [['Three important parts, or three core components?', '<b>Lecture</b> (important parts): functional, non-functional, goals of implementation. <b>Lab</b> (core components): introduction, overall description, specific requirements.']]} />`),

        pg(t('Exam corner', 'ركن الامتحان'),
          h2('Say it in one breath', 'قولها في نفس واحد'),
          K.html`${[['y1', 'Which stage comes directly after Test?', '<b>Release</b>, crossing up to Deploy.', 'بعدها <b>Release</b>، وبتطلع لـ Deploy.'], ['y2', 'Small release cycles: DevOps or Agile?', '<b>Both.</b> DevOps adds immediate feedback.', '<b>الاتنين</b>. والـ DevOps بيزود الـ feedback الفوري.'], ['y3', 'Name the six properties of a good SRS.', 'Concise, structured, black-box view, conceptual integrity, response to undesired events, verifiable.', 'الستة هم:<span class="ltr">concise, structured, black-box view, conceptual integrity, response to undesired events, verifiable</span>'], ['y4', 'Edges and leaves of a decision tree?', 'Edges: <b>conditions</b>. Leaves: <b>actions</b>.', 'الـ edges <b>شروط</b>، والـ leaves <b>actions</b>.'], ['y5', 'Not preferred, 2500$, with the card?', 'The <b>5$ bonus coupon</b>: rule 4.', 'ياخد كوبون بـ <b>5 دولار</b>: دي rule رقم 4.']].map(([id, q, e, a]) => html`<div key=${id}>${check(id, q, e, a)}</div>`)}`),

        pg(t('Bullet points', 'الخلاصة'), html`<${Bullets} items=${A ? ['الـ DevOps <b>ثقافة</b> تعاون: نزول أسرع، وآلي، وبيتكرر.', 'الدورة:<span class="ltr">Plan, Code, Build, Test, Release, Deploy, Operate, Monitor</span>وترجع لـ Plan.', 'الـ Release معدية فوق Plan في النص. و Plan ملهاش أداة.', 'الـ Git على جهازك، والـ GitHub على الـ cloud.', 'الـ functional يعني <b>إيه</b>، والـ non-functional يعني <b>إزاي</b>.', 'الـ SRS <b>عقد</b> بين العميل والفريق، وليه 6 صفات.', 'الـ decision table: عدد الـ rules بيساوي 2 أس عدد الشروط، وبعدها ادمج.', 'الـ RTM بيتابع كل requirement من أصله للمنتج.'] : ['DevOps is a <b>culture</b> of collaboration: faster, automated, repeatable.', 'The loop: Plan, Code, Build, Test, Release, Deploy, Operate, Monitor, and back to Plan.', 'Release crosses over Plan in the middle. Plan has no tool.', 'Git is local. GitHub is in the cloud.', 'Functional = <b>what</b>. Non-functional = <b>how</b> it behaves.', 'The SRS is a <b>contract</b>, with six properties.', 'Decision table: 2 to the power n rules, then merge.', 'The RTM follows each requirement from origin to product.']} />`),

        pg(null, html`<div className="hf-end">
            <${H1}>${t('Released. Now monitor yourself.', 'نزلت النسخة. دلوقتي راقب نفسك.')}</${H1}>
            <${P}>${t('Draw the loop once from memory, then take the quiz: feedback goes back to Plan.', 'ارسم الدورة مرة من دماغك وبعدها حل الكويز، والـ feedback يرجع للـ Plan.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [4], t: Date.now() } }}>${t('Take the Lecture 4 quiz', 'حل كويز المحاضرة 4')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 4, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 4, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}></div>`)
      ].map((x, i, all) => i === all.length - 1 ? Object.assign(x, { center: true }) : x);
    }
  };
})();
