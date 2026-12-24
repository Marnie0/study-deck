// Head First chapter for Computer Architecture Lecture 6 (built on hf.js), English + Egyptian Arabic, same pages in both.
// The hierarchy, what the cache moves, the read flowchart, logical and physical caches, the three mappings with their address fields, hits and misses, replacement, write policy.
// Addresses are split and traces are run by the code below; the 2-way tags are the computed ones (five labels on the slide are wrong).
(function () {
  const H = window.HF; H.chapters.arch = H.chapters.arch || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-arch6')) {
    const s = document.createElement('style'); s.id = 'hf-css-arch6';
    s.textContent = `
.hfb .hf-arch6-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:7px; overflow:hidden; }
.hfb .hf-arch6-tb > span{ padding:4px 7px; font:500 13.5px/1.3 var(--body); border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-arch6-tb > span.h{ font-weight:800; background:var(--hf-line); color:var(--paper); border-top:0; } .hfb .hf-arch6-tb > span.k{ font-weight:700; background:var(--hf-grey); }
.hf-ar .hf-arch6-tb:not([dir="ltr"]) > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-arch6-tb.mono > span:not(.h){ font-family:var(--mono); font-size:13px; } .hfb .hf-arch6-tb.slim > span{ padding:2px 6px; }
.hfb .hf-arch6-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-arch6-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; } .hfb .hf-arch6-two > div:first-child{ border-color:var(--hf-k); }
.hfb .hf-arch6-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:3px; color:var(--ink); } .hfb .hf-arch6-two p{ margin:0; font-size:13.5px; line-height:1.32; color:var(--ink); } .hf-ar .hf-arch6-two p, .hf-ar .hf-arch6-two b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-arch6-u{ margin:0; direction:ltr; text-align:left; font:700 13.5px/1.5 var(--mono); color:var(--ink); padding:6px 10px; background:var(--hf-grey); border-left:3px solid var(--hf-k); } .hfb .hf-arch6-u b{ color:var(--hf-k); }
.hfb .hf-arch6-ans{ margin:0 0 4px; font-size:13.5px; line-height:1.34; color:var(--ink); direction:ltr; text-align:left; }
.hfb .hf-arch6-bar{ display:flex; direction:ltr; height:40px; border:1.6px solid var(--hf-line); border-radius:7px; overflow:hidden; } .hfb .hf-arch6-bar span{ min-width:52px; display:grid; place-items:center; text-align:center; font:700 13px/1.15 var(--body); color:var(--ink); border-left:1.6px solid var(--hf-line); } .hfb .hf-arch6-bar span:first-child{ border-left:0; background:var(--hf-line); color:var(--paper); } .hfb .hf-arch6-bar span:nth-child(2){ background:var(--hf-grey2); }
.hfb .hf-arch6-pyr{ display:grid; gap:5px; justify-items:center; } .hfb .hf-arch6-pyr button{ min-height:40px; padding:4px 6px; font:700 13.5px/1.15 var(--body); border:1.6px solid var(--hf-line); border-radius:7px; background:var(--paper); color:var(--ink); cursor:pointer; } .hfb .hf-arch6-pyr button[aria-pressed="true"]{ background:var(--hf-line); color:var(--paper); }
.hfb .hf-arch6-ord{ display:grid; gap:4px; direction:ltr; } .hfb .hf-arch6-ord button{ display:flex; gap:8px; align-items:center; text-align:left; min-height:34px; padding:4px 8px; font:500 13.5px/1.2 var(--body); border:1.5px solid var(--faint); border-radius:7px; background:var(--paper); color:var(--ink); cursor:pointer; } .hfb .hf-arch6-ord button b{ flex:none; width:20px; text-align:center; } .hfb .hf-arch6-ord button.ok{ border-color:var(--ok); } .hfb .hf-arch6-ord button.no{ border-color:var(--hf-red); }
`;
    document.head.appendChild(s);
  }

  /* ── the arithmetic: fields of an address, and a run of block numbers through a cache ── */
  const bin = (n, w) => w <= 0 ? '' : n.toString(2).padStart(w, '0');
  const nib = b => { const o = []; for (let e = b.length; e > 0; e -= 4) o.unshift(b.slice(Math.max(0, e - 4), e)); return o; };
  const hex = b => nib(b).map(g => parseInt(g, 2).toString(16).toUpperCase()).join('');
  const cut = (h, len, x, w) => { const b = bin(parseInt(h, 16), len), t = len - x - w; return { t: hex(b.slice(0, t)), x: hex(b.slice(t, t + x)), w: hex(b.slice(t + x)), bt: nib(b.slice(0, t)).join(' '), bx: nib(b.slice(t, t + x)).join(' '), bw: b.slice(t + x), b: nib(b).join(' ') }; };
  const run = (seq, m, k, fifo) => { const n = m / k, slot = Array(m).fill(null), born = [], used = [];
    return seq.map((b, t) => { const s = b % n, L = Array.from({ length: k }, (_, j) => s * k + j); let at = L.find(j => slot[j] === b), hit = at !== undefined, out = null;
      if (!hit) { at = L.find(j => slot[j] === null); if (at === undefined) { const c = fifo ? born : used; at = L.reduce((p, q) => c[q] < c[p] ? q : p); out = slot[at]; } slot[at] = b; born[at] = t; }
      used[at] = t; return { b, s, hit, out }; }); };
  const trace = (seq, m, k, fifo) => { const r = run(seq, m, k, fifo); return { cells: r.map(x => x.hit ? '<b>H</b>' : 'M' + (x.out === null ? '' : ' (-' + x.out + ')')), hits: r.filter(x => x.hit).length }; };

  // tap the three levels of the pyramid
  const PY = [['Inboard memory', 'registers, cache, main memory', 'فيه registers و cache و main memory', 46], ['Outboard storage', 'magnetic disk, CD-ROM, CD-RW, DVD+RW, DVD-RAM', 'فيه magnetic disk و CD-ROM و CD-RW و DVD+RW و DVD-RAM', 70], ['Off-line storage', 'magnetic tape, MO, WORM', 'فيه magnetic tape و MO و WORM', 98]];
  function Pyramid() { const ar = useAr(), [k, setK] = H.K.useSlot('pyr', 0);
    return html`<div className="hf-in"><div className="hf-arch6-pyr" dir="ltr">${PY.map((p, i) => html`<button key=${i} style=${{ width: p[3] + '%' }} aria-pressed=${String(i === k)} onClick=${() => setK(i)}>${p[0]}</button>`)}</div><p className="hf-p small" style=${{ marginTop: '7px', minHeight: '40px' }}>${T(ar ? PY[k][2] : '<b>' + PY[k][0] + ':</b> ' + PY[k][1])}</p></div>`; }

  // tap the boxes in the order of the miss path
  const OB = ['Deliver RA word + load block', 'Is block containing RA in cache?', 'Allocate cache line for the block', 'Receive address RA from CPU', 'Access main memory for the block'], OA = [3, 1, 4, 2, 0];
  function Order() { const ar = useAr(), [p, setP] = H.K.useSlot('order', []), full = p.length === OB.length, good = p.filter((x, i) => x === OA[i]).length;
    return html`<div className="hf-in"><div className="hf-arch6-ord">${OB.map((s, i) => { const at = p.indexOf(i); return html`<button key=${i} className=${full ? (OA[at] === i ? 'ok' : 'no') : ''} onClick=${() => setP(at >= 0 ? p.filter(x => x !== i) : p.concat(i))}><b>${at >= 0 ? at + 1 : '·'}</b>${s}</button>`; })}</div>
      <div className="hf-row" style=${{ marginTop: '7px' }}><button className="hf-btn" onClick=${() => setP(OA.slice())}>${ar ? 'ورّيني الترتيب' : 'Show the order'}</button><button className="hf-btn" onClick=${() => setP([])}>${ar ? 'امسح' : 'Clear'}</button>${full && html`<span className="hf-score"><bdi dir="ltr">${good} / ${OB.length}</bdi></span>`}</div></div>`; }

  // four lines of a full set: who leaves under each algorithm? The victim is computed from the numbers
  const VB = [{ b: 12, born: 1, used: 9, hits: 6 }, { b: 20, born: 4, used: 5, hits: 3 }, { b: 28, born: 6, used: 8, hits: 1 }, { b: 36, born: 3, used: 7, hits: 4 }], VK = [['FIFO', 'born'], ['LRU', 'used'], ['Fewest hits', 'hits']];
  function Victim() { const ar = useAr(), [k, setK] = H.K.useSlot('victim', null), v = k === null ? null : VB.reduce((a, b) => b[VK[k][1]] < a[VK[k][1]] ? b : a);
    const why = k === null ? ['A new block arrives and all four lines are full. Guess first, then tap an algorithm.', 'فيه block جديد جاي والأربع lines مليانين. خمّن الأول، وبعدين دوس على algorithm.'] : [[`entered first, at time ${v.born}`, `أول واحد دخل، عند الوقت ${v.born}`], [`its last use is the oldest, time ${v.used}`, `آخر استخدام ليه هو الأقدم، الوقت ${v.used}`], [`it has only ${v.hits} hit`, `عنده أقل عدد hits: ${v.hits}`]][k];
    return html`<div className="hf-in"><div className="hf-arch6-tb mono" dir="ltr" style=${{ gridTemplateColumns: '1fr 1fr 1fr 1fr' }}>${['Block', 'Entered', 'Last use', 'Hits'].map(x => html`<span key=${x} className="h">${x}</span>`)}${VB.map(r => [r.b, r.born, r.used, r.hits].map((x, j) => html`<span key=${r.b + '-' + j} style=${v === r ? { background: 'var(--hf-line)', color: 'var(--paper)' } : null}>${x}</span>`))}</div>
      <div className="hf-row" dir="ltr" style=${{ margin: '8px 0' }}>${VK.map((x, i) => html`<button key=${i} className=${'hf-btn' + (i === k ? ' solid' : '')} onClick=${() => setK(i)}>${x[0]}</button>`)}</div>
      <p className="hf-p small" style=${{ minHeight: '40px' }}>${T(k === null ? why[ar ? 1 : 0] : ar ? `اللي هيمشي block <b>${v.b}</b>: ${why[1]}.` : `Block <b>${v.b}</b> leaves: ${why[0]}.`)}</p></div>`; }

  H.chapters.arch[6] = {
    title: 'Cache Memory', kicker: 'Chapter 6', run: 'cache memory',
    ar: { title: 'الـ Cache Memory', kicker: 'الفصل 6', run: 'الـ cache memory' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Fig, Sort, MCQ, Reveal, Grow, Gap, UL, Go, Code } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(t(en, ar));
      const lec = kit.course.lectures.find(l => l.n === 6), arQ = ((window.AR && window.AR.arch && window.AR.arch.lectures && window.AR.arch.lectures[6]) || {}).quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true);
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small hf-in">${X(en, ar)}</p>`;
      const L2 = s => `<bdi dir="ltr">${s}</bdi>`;
      const TB = ({ cols, rows, head, ltr, mono, thin }) => html`<div className=${'hf-arch6-tb hf-in' + (mono ? ' mono' : '') + (thin ? ' slim' : '')} dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(String(c))}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-arch6-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      const U = (...s) => html`<p className="hf-arch6-u hf-in">${T(s.join('<br>'))}</p>`;
      const Ans = ({ lines }) => html`<div>${lines.map((l, i) => html`<p key=${i} className="hf-arch6-ans">${T(l)}</p>`)}</div>`;
      const Fields = ({ f }) => html`<div className="hf-arch6-bar hf-in">${f.map((x, i) => html`<span key=${i} style=${{ flex: x[1] }}>${x[0]}<br/>${x[1]} bits</span>`)}</div>`;
      const fig = (name, en, ar) => html`<${Fig} name=${name} head=${t(en, ar)} />`;
      const N = (en, ar) => html`<${Hand}>${t(en, ar)}</${Hand}>`;
      const E1 = cut('16339C', 24, 14, 2), E2 = cut('16339C', 24, 13, 2), E0 = cut('16339C', 24, 0, 2);
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You are studying. The book you need now is on your desk, the others are on the shelf, and the rest are in the library across town. Why not keep all of them on the desk?', 'انت بتذاكر. الكتاب اللي محتاجه دلوقتي على المكتب، والباقي على الرف، والبقية في مكتبة في آخر البلد. ليه متحطش كله على المكتب؟')}</${Box}>
          ${S('Our picture, not the slides\': the desk is the <b>cache</b>. This chapter is about what to put on it, where, and what to throw off when it is full.', 'تشبيه من عندنا: المكتب ده هو الـ <b>cache</b>. والفصل ده عن نحط عليه إيه، وفين، ونشيل إيه لما يتملي.')}
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.exam}</span><span>${X('<b>Cache mapping came in every final we have.</b> Those pages carry this sign.', '<b>الـ mapping جه في كل final عندنا.</b> وصفحاته عليها العلامة دي.')}</span></div>
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Tap things.</b> The tags and hits are computed live.', '<b>دوس وجرّب.</b> الـ tags والـ hits بتتحسب قدامك.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('is not on the slides, or corrects them.', 'معناها إن الكلام مش في الـ slides، أو تصحيح ليها.')}</span></div>
          </div>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">6</span><span className="t">${A ? html`الفصل السادس<br/>الـ cache` : html`Chapter six<br/>Cache memory`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Small, Fast and Always Full', 'صغيرة وسريعة ودايمًا مليانة')}</${H1}></div>
          <${Talk} who="cpu">${X('I need word 16339C. Now.', 'عايز الـ word اللي في العنوان <bdi dir="ltr">16339C</bdi>. دلوقتي.')}</${Talk}>
          <${Talk} who="mem" flip=${true}>${X('Coming... I am big, not fast.', 'جاية... أنا كبيرة، مش سريعة.')}</${Talk}>
          <${P}>${X('By the end you will cut any address into its fields, draw the three mappings, count hits and misses by hand, and choose who leaves a full cache.', 'في آخر الفصل هتقسّم أي عنوان لأجزائه، وترسم التلات mappings، وتعد الـ hits والـ misses بإيدك، وتختار مين يمشي لما الـ cache تتملي.')}</${P}>`),

        page(html`
          <${H1}>${t('You cannot have it all', 'مش هتاخد كل حاجة')}</${H1}>
          ${S('There is a <b>trade-off</b> among the three key characteristics of memory: <b>capacity, access time, and cost</b>.', 'فيه <b>مقايضة</b> بين تلات صفات للذاكرة: <b>السعة، ووقت الوصول، والتكلفة</b>.')}
          <${UL} items=${A ? ['وقت وصول أسرع: تكلفة أكبر لكل bit.', 'سعة أكبر: تكلفة أقل لكل bit.', 'سعة أكبر: وقت وصول أبطأ.'] : ['Faster access time: greater cost per bit.', 'Greater capacity: smaller cost per bit.', 'Greater capacity: slower access time.']} />
          <${Def}>${X('The answer: do not rely on a single memory component or technology, but employ a <b>memory hierarchy</b>.', 'الحل: منعتمدش على نوع ذاكرة واحد، ونستخدم <b>memory hierarchy</b> (هرم ذاكرة).')}</${Def}>
          <${Grow} />
          <${Talk} who="mgr">${X('Fast, big and cheap: pick two at most.', 'سريعة وكبيرة ورخيصة: اختار اتنين بالكتير.')}</${Talk}>`, t('The memory hierarchy', 'هرم الذاكرة')),

        page(html`
          <${H2}>${t('The pyramid', 'الهرم')}</${H2}>
          <${Pyramid} />
          ${S('<b>Going down, four things happen:</b>', '<b>وانت نازل، أربع حاجات بتحصل:</b>')}
          <${UL} items=${A ? ['تكلفة الـ bit <b>بتقل</b>.', 'السعة <b>بتزيد</b>.', 'وقت الوصول <b>بيزيد</b>.', 'عدد مرات وصول الـ processor للذاكرة دي <b>بيقل</b>.'] : ['<b>decreasing</b> cost per bit;', '<b>increasing</b> capacity;', '<b>increasing</b> access time;', '<b>decreasing</b> frequency of access of the memory by the processor.']} />
          ${S('The slide\'s list from the top: registers; cache (L1, L2, L3); main memory; magnetic disk; CD-ROM; CD R/W; DVD; magnetic tape.', 'قايمة الـ slide من فوق: <span class="ltr">registers; cache (L1, L2, L3); main memory; magnetic disk; CD-ROM; CD R/W; DVD; magnetic tape</span>')}`),

        page(html`
          <${Box} kind="pencil">${S('You go one level <b>down</b> the pyramid. Up or down?', 'نزلت درجة في الهرم. بيزيد ولا بيقل؟')}
            <${Sort} id="down" bins=${A ? [['+', 'بيزيد'], ['−', 'بيقل']] : [['+', 'increases'], ['−', 'decreases']]} items=${A ? [['السعة', 0], ['تكلفة الـ bit', 1], ['وقت الوصول', 0], ['مرات وصول الـ processor', 1]] : [['Capacity', 0], ['Cost per bit', 1], ['Access time', 0], ['Frequency of access', 1]]} /></${Box}>
          <${Grow} />
          <${Talk} who="lens">${X('Long access time is <b>slower</b>. "Increasing access time" is bad news, not good news.', 'وقت وصول أكبر يعني <b>أبطأ</b>. فكلمة increasing access time خبر وحش مش حلو.')}</${Talk}>
          ${N('good trick: it works because the fast top is used most', 'الفكرة نافعة عشان اللي فوق هو اللي بيتستخدم أكتر')}`),

        page(html`
          <${H1}>${t('What is the cache?', 'يعني إيه cache؟')}</${H1}>
          <${Def}>${X('<b>Cache:</b> a small amount of fast memory that sits between normal main memory and the CPU. It may be located on the CPU chip or module.', 'الـ <b>cache</b>: ذاكرة صغيرة وسريعة قاعدة بين الـ main memory والـ CPU. وممكن تكون على chip الـ CPU نفسه أو على module.')}</${Def}>
          <${Code} lines=${['CPU <=word=> Cache <=block=> Main', '     fast            slow']} />
          ${S('The CPU and the cache exchange a <b>word</b>. The cache and main memory exchange a whole <b>block</b>.', 'بين الـ CPU والـ cache بتتنقل <b>word</b>. وبين الـ cache والـ main memory بيتنقل <b>block</b> كامل.')}
          ${S('With three levels:', 'ولو فيه تلات مستويات:')}
          <${Code} lines=${['CPU <=> L1    fastest', 'L1  <=> L2    fast', 'L2  <=> L3    less fast', 'L3  <=> Main  slow']} />`, t('What the cache is', 'يعني إيه cache')),

        page(html`
          <${H2}>${t('Lines, blocks and a name tag', 'الـ lines والـ blocks وبطاقة الاسم')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['Main memory', L2('2<sup>n</sup>') + ' من الـ words، عناوينها من 0 لحد ' + L2('2<sup>n</sup> − 1') + '، متقسمة blocks كل واحد K words. عدد الـ blocks: ' + L2('2<sup>n</sup> / K')], ['Cache', 'فيها C من الـ lines، من 0 لحد ' + L2('C − 1') + '. كل line فيه <b>block</b> واحد ومعاه <b>tag</b>'], ['Tag', 'بيقول <b>أنهي block</b> من الـ main memory قاعد في الـ line ده دلوقتي'], ['Line = slot', 'الـ slides بتستخدم الكلمتين لنفس الحاجة']] : [['Main memory', '2<sup>n</sup> words, addresses 0 to 2<sup>n</sup> − 1, seen as blocks of K words. Number of blocks: 2<sup>n</sup> / K'], ['Cache', 'C lines, numbered 0 to C − 1. Each line holds one <b>block</b> and a <b>tag</b>'], ['Tag', 'identifies <b>which block</b> of main memory is in the line now'], ['Line = slot', 'the slides use both words for the same thing']]} />
          <${Box} kind="brain">${S('Why does main memory not need a tag for every block, but the cache does?', 'ليه الـ main memory مش محتاجة tag لكل block، والـ cache محتاجة؟')}
            <${Reveal} id="whytag">${S('The cache has far fewer lines than memory has blocks. Many blocks take turns in one line, so the line must say who is sitting there.', 'عدد الـ lines أقل بكتير من عدد الـ blocks. blocks كتير بتتبدل على نفس الـ line، فلازم الـ line يقول مين اللي قاعد.')}</${Reveal}></${Box}>`),
        page(fig('ac-6-move', 'Ask for a word, get a block', 'اطلب word، ييجي block')),

        page(html`
          <${H1}>${t('Hit or miss', 'يا hit يا miss')}</${H1}>
          <${UL} items=${A ? ['الـ CPU <b>بيطلب</b> محتوى مكان في الذاكرة.', '<b>ندور</b> عليه في الـ cache.', 'موجود (<b>hit</b>): يتسلم للـ processor، وده سريع.', 'مش موجود (<b>miss</b>): نقرا الـ block المطلوب من الـ main memory للـ cache، وبعدين نسلم من الـ cache للـ CPU.'] : ['The CPU <b>requests</b> the contents of a memory location.', '<b>Check</b> the cache for this data.', 'Present (<b>hit</b>): it is delivered to the processor, fast.', 'Not present (<b>miss</b>): read the required block from main memory to the cache, then deliver from the cache to the CPU.']} />
          <${H2}>${t('How it is connected', 'متوصلة إزاي')}</${H2}>
          ${S('The cache connects to the processor via <b>data, control and address lines</b>. The data and address lines also attach to <b>data and address buffers</b>, which attach to a <b>system bus</b>.', 'الـ cache متوصلة بالـ processor عن طريق <b>data و control و address lines</b>. والـ data والـ address lines متوصلين كمان بـ <b>buffers</b>، والـ buffers متوصلة بالـ <b>system bus</b>.')}
          <${Grow} />
          ${N('RA = the address that is read', 'الـ RA هو العنوان اللي بنقراه')}`, t('Cache operation', 'الـ cache بتشتغل إزاي')),
        page(fig('ac-6-read', 'The read flowchart', 'الـ flowchart بتاع القراية')),
        page(html`
          <${Box} kind="pencil">${S('A <b>miss</b>. Tap the boxes in the order they happen.', 'حصل <b>miss</b>. دوس على الخطوات بالترتيب.')}<${Order} /></${Box}>
          <${Box} kind="watch">${S('Three things are easy to forget in the drawing: the <b>Yes</b> and <b>No</b> labels, that the last two boxes occur <b>in parallel</b>, and that <b>both</b> branches end at DONE.', 'تلات حاجات بتتنسي في الرسمة: كلمة <b>Yes</b> وكلمة <b>No</b>، وإن آخر خطوتين بيحصلوا <b>مع بعض</b>، وإن <b>الفرعين</b> بينتهوا عند DONE.')}</${Box}>`),
        page(html`<${Box} kind="exam">${mq('e-cache', /^To reduce the memory access time/)}</${Box}>`, t('Exam question', 'سؤال امتحان')),

        page(html`
          <${H1}>${t('Four design decisions', 'أربع قرارات في التصميم')}</${H1}>
          <${UL} items=${A ? ['<b>العنونة</b>: cache addressing.', '<b>الحجم</b>: size.', '<b>الـ mapping</b> من الذاكرة للـ cache ومعاه الـ <b>replacement algorithm</b>: direct أو associative أو set associative.', '<b>الـ write policy</b>: write through أو write back.'] : ['Cache <b>addressing</b>', '<b>Size</b>', '<b>Mapping</b> memory to cache and <b>replacement algorithm</b>: direct, associative, set associative', '<b>Write policy</b>: write through, write back']} />
          ${S('Older slides list seven: they split mapping and replacement into two, and add <b>block size</b> and <b>number of caches</b>.', 'الـ slides القديمة كاتبة سبعة: فصلت الـ mapping عن الـ replacement، وزودت <b>block size</b> و <b>number of caches</b>.')}
          <${H2}>${t('Size does matter', 'الحجم بيفرق')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['التكلفة', 'كل ما الـ cache تكبر تبقى أغلى'], ['السرعة', 'كل ما تكبر تبقى أسرع، بس <b>لحد معين</b>، لأن التدوير جوه الـ cache نفسه بياخد وقت']] : [['Cost', 'more cache is expensive'], ['Speed', 'more cache is faster, but only <b>up to a point</b>: checking the cache for data takes time']]} />`, t('Elements of cache design', 'عناصر تصميم الـ cache')),
        page(html`
          <${H2}>${t('Before or after the translator?', 'قبل المترجم ولا بعده؟')}</${H2}>
          ${S('The <b>MMU</b> (memory management unit) translates a logical (virtual) address into a physical one. Where does the cache sit?', 'الـ <b>MMU</b> بتحوّل العنوان من logical (virtual) لـ physical. طب الـ cache قاعدة فين؟')}
          <${Code} lines=${['(a) logical cache', 'Processor -+-> MMU --> Main memory', '           |', '         Cache', '(b) physical cache', 'Processor --> MMU -+-> Main memory', '                   |', '                 Cache']} />
          <${Two} a=${[t('Logical (virtual)', 'الـ logical (virtual)'), t('Stores data using <b>virtual addresses</b>. Accessed directly, before the translation: faster.', 'بتخزن بالـ <b>virtual addresses</b>. الـ processor بيوصلها على طول قبل الترجمة، فهي أسرع.')]} b=${[t('Physical', 'الـ physical'), t('Stores data using main memory <b>physical addresses</b>, after the MMU.', 'بتخزن بالـ <b>physical addresses</b> بتاعة الـ main memory، بعد الـ MMU.')]} />`),
        page(html`
          <${Fireside} sub=${t('Tonight: Logical Cache and Physical Cache', 'الليلة: الـ logical cache والـ physical cache')} />
          <${Chat} names=${['Logical', 'Physical']} lines=${A ? [[0, 'أنا أسرع. مش بستنى الـ MMU تترجم.'], [1, 'وكل ما البرنامج يتغير بيمسحوك كلك.'], [0, 'دي حقيقة. البرامج المختلفة بتستخدم <b>نفس الـ virtual address space</b>.'], [1, 'يعني نفس العنوان بيانات مختلفة. فلازم <b>flush مع كل context switch</b>.'], [0, 'بس بين الـ switches محدش يلحقني.'], [1, 'وأنا عنواني حقيقي، فمش محتاج أتمسح.']] : [[0, 'I am faster. I do not wait for the MMU to translate.'], [1, 'And they wipe you every time the program changes.'], [0, 'True. Different applications use the <b>same virtual address space</b>.'], [1, 'So one address, different data. You must be <b>flushed on each context switch</b>.'], [0, 'Between switches nobody catches me.'], [1, 'My addresses are the real ones. No flush.']]} />`),
        page(html`
          <${H1}>${t('Direct mapping: one block, one place', 'الـ direct mapping: لكل block مكان واحد')}</${H1}>
          <${Def}>${X('<b>Direct mapping</b> maps each block of main memory into <b>only one possible cache line</b>. If the block is in the cache, it must be in that one place.', 'الـ <b>direct mapping</b> بيحط كل block من الـ main memory في <b>line واحد بس</b>. لو الـ block موجود في الـ cache يبقى أكيد في المكان ده.')}</${Def}>
          ${U('i = j modulo m', 'i = cache line number', 'j = main memory block number', 'm = number of lines in the cache')}
          <${UL} items=${A ? [`مثال المحاضرة، 8 lines والـ block رقم 19: <span class="ltr">19 = 2 × 8 + 3, line ${19 % 8}</span>`, `الـ cache فيها 16 line والـ block رقم 45: <span class="ltr">45 = 2 × 16 + 13, line ${45 % 16}</span>`] : [`Lecture example, 8 lines, block 19: 19 = 2 × 8 + 3, so <b>line ${19 % 8}</b>.`, `16 lines, block 45: 45 = 2 × 16 + 13, so <b>line ${45 % 16}</b>.`]} />
          <${Grow} />
          ${N('mod = the remainder, nothing more', 'كلمة mod يعني باقي القسمة وخلاص')}`, t('Direct mapping', 'الـ direct mapping')),
        page(fig('ac-6-direct', 'Tap a block: which line?', 'دوس على block: أنهي line؟')),
        page(html`
          <${H2}>${t('Who shares a line?', 'مين بيشارك مين؟')}</${H2}>
          ${S('The first m blocks (B<sub>0</sub> to B<sub>m−1</sub>) go to lines L<sub>0</sub> to L<sub>m−1</sub> in order. The next m blocks start again from L<sub>0</sub>.', 'أول m من الـ blocks بينزلوا على الـ lines بالترتيب من <bdi dir="ltr">L<sub>0</sub></bdi>. والـ m اللي بعدهم يبدأوا من <bdi dir="ltr">L<sub>0</sub></bdi> تاني.')}
          <${TB} ltr=${true} head=${true} cols="auto 1fr" rows=${[['Cache line', 'Main memory blocks held'], ['0', '0, m, 2m, 3m ... 2<sup>s</sup> − m'], ['1', '1, m+1, 2m+1 ... 2<sup>s</sup> − m + 1'], ['...', '...'], ['m − 1', 'm − 1, 2m − 1, 3m − 1 ... 2<sup>s</sup> − 1']]} />
          ${S('In the slide\'s drawing b = length of block in bits and t = length of tag in bits.', 'في رسمة الـ slide حرف b هو طول الـ block بالـ bits، وحرف t طول الـ tag بالـ bits.')}
          <${Grow} />
          <${Talk} who="table">${X(`Blocks ${[0, 1, 2, 3].map(q => q * 8 + 3).join(', ')} all want my line 3. I have one chair.`, `الـ blocks رقم ${L2([0, 1, 2, 3].map(q => q * 8 + 3).join(', '))} كلهم عايزين line 3. وأنا عندي كرسي واحد.`)}</${Talk}>`),

        page(html`
          <${H1}>${t('Cutting the address', 'تقسيم العنوان')}</${H1}>
          ${S('<b>The lecture system</b>, used for all three mappings:', '<b>نظام المحاضرة</b>، وهو هو في التلات أنواع:')}
          <${UL} items=${A ? ['الـ cache حجمها <bdi dir="ltr">64 KB</bdi> والـ block بـ 4 bytes.', 'عدد الـ lines: <span class="ltr">64 K / 4 = 16 K = 2<sup>14</sup></span>', 'الـ main memory <bdi dir="ltr">16 MB</bdi>، يعني العنوان 24 bit.'] : ['cache of 64 KB, block of 4 bytes;', 'lines: 64 K / 4 = 16 K = 2<sup>14</sup>;', 'main memory of 16 MB = 2<sup>24</sup>, so 24-bit addresses.']} />
          ${U('w = log<sub>2</sub> 4 = 2', 's = 24 − 2 = 22', 'r = log<sub>2</sub> 2<sup>14</sup> = 14', 'tag = s − r = 22 − 14 = <b>8</b>')}
          <${Fields} f=${[['Tag', 8], ['Line', 14], ['Word', 2]]} />
          <${Grow} />
          ${N('always check: 8 + 14 + 2 = 24', 'راجع دايمًا إن المجموع 24')}`, t('Direct: address structure', 'الـ direct: أجزاء العنوان')),
        page(html`
          <${H2}>${t('What each field does', 'كل جزء بيعمل إيه')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['Word (w)', 'أقل bits في العنوان: بتحدد word معينة جوه الـ block'], ['الـ s bits', 'الـ bits الباقية: بتحدد واحد من ' + L2('2<sup>s</sup>') + ' blocks في الـ main memory. وبتتقسم اتنين:'], ['Line (r)', 'بيختار line في الـ cache. واسمه كمان slot'], ['Tag (s − r)', 'أعلى bits: بيقول مين من الـ blocks المشتركين في الـ line هو اللي قاعد']] : [['Word (w)', 'the least significant bits: a unique word within a block'], ['The s bits', 'the most significant bits: one of the 2<sup>s</sup> blocks of main memory. They are split into two:'], ['Line (r)', 'chooses the cache line (or slot)'], ['Tag (s − r)', 'the most significant part: which of the blocks that share the line is stored']]} />
          <${Def}>${X('<b>No two blocks in the same line have the same tag field.</b> So the check is: find the line, then compare its tag.', '<b>مفيش اتنين blocks على نفس الـ line ليهم نفس الـ tag.</b> فالتأكد سهل: روح للـ line، وقارن الـ tag.')}</${Def}>`),
        page(html`
          <${H2}>${t('Draw this in the exam', 'ارسم دي في الامتحان')}</${H2}>
          <${Code} lines=${['address: [ Tag | Line | Word ]', '            |     |', '            |     v', '            |  line Li: [tag|data]', '            |             |', '            +-> Compare <-+', '                |     |', '             match  no match', '              HIT    MISS', '               |       |', '       word (by the   block Bj', '       Word field)    from main', '       from line Li   memory']} />
          <${UL} items=${A ? ['الـ line field (الـ r bits) بيختار <bdi dir="ltr">L<sub>i</sub></bdi>.', 'الـ tag المتخزن و tag العنوان يدخلوا <b>Compare</b>.', 'زي بعض: <b>hit</b>. مختلفين: <b>miss</b>، والعنوان كله (<bdi dir="ltr">s + w</bdi> bits) يروح للـ main memory.'] : ['The line field (r bits) selects L<sub>i</sub>.', 'Its stored tag and the tag of the address enter <b>Compare</b>.', 'Match: <b>hit</b>. No match: <b>miss</b>, and the full address (s + w bits) goes to main memory.']} />`, t('Direct: organization', 'الـ direct: التنظيم')),

        page(html`
          <${H1}>${t('16339C, by hand', 'العنوان 16339C بإيدك')}</${H1}>
          <${UL} items=${A ? ['اكتب الـ hex <b>binary</b>، كل رقم بـ 4 bits.', 'اقطع <b>2 bits من اليمين</b> (word)، وبعدهم <b>14</b> (line)، والـ <b>8</b> الباقيين tag.', 'حوّل كل جزء لـ hex، والتجميع <b>من يمينه هو</b>.'] : ['Write the hex in <b>binary</b>, 4 bits a digit.', 'Cut <b>2 bits from the right</b> (word), then <b>14</b> (line). The <b>8</b> left are the tag.', 'Write each part in hex, grouping <b>from its own right end</b>.']} />
          <${Code} lines=${[E1.b, '', 'tag  (8)  = ' + E1.bt, '          = ' + E1.t, 'line (14) = ' + E1.bx, '          = ' + E1.x, 'word (2)  = ' + E1.bw, '          = ' + E1.w]} />
          <${Grow} />
          <${Box} kind="watch">${S('The line is 14 bits, so its first hex digit has only <b>2</b> bits. Group from the left and everything is wrong.', 'الـ line 14 bit، فأول رقم hex فيه <b>2</b> bits بس. لو جمّعت من الشمال كله هيطلع غلط.')}</${Box}>`, t('Direct: worked example', 'الـ direct: مثال محلول')),
        page(fig('ac-6-split', 'The address splitter', 'قسّم أي عنوان')),
        page(html`
          <${H2}>${t('The slide\'s cache', 'الـ cache بتاعة الـ slide')}</${H2}>
          <${TB} ltr=${true} mono=${true} thin=${true} head=${true} cols="auto auto auto 1fr" rows=${[['Address', 'Tag', 'Line', 'In cache?'], ...[['000000', 1], ['160000', 0], ['160004', 1], ['16339C', 1], ['FFFFF8', 1], ['16FFFC', 1], ['FFFFFC', 0]].map(([h, y]) => { const c = cut(h, 24, 14, 2); return [h, c.t, c.x, y ? 'yes' : '<b>no</b>']; })]} />
          ${S('000000 and 160000 both want line 0000 with different tags, 00 and 16: only one can stay. The same happens to 16FFFC and FFFFFC at line 3FFF, which holds tag 16.', 'العنوانين <bdi dir="ltr">000000</bdi> و <bdi dir="ltr">160000</bdi> الاتنين عايزين line 0000 والـ tags مختلفة، فواحد بس يقعد. ونفس الحكاية <bdi dir="ltr">16FFFC</bdi> و <bdi dir="ltr">FFFFFC</bdi> على line 3FFF اللي فيه tag 16.')}
          <${Box} kind="pencil">${S('Split 2AEF38 yourself.', 'قسّم العنوان <bdi dir="ltr">2AEF38</bdi> بنفسك.')}
            <${Reveal} id="r-2ae">${U(...(c => [`tag ${c.t}`, `line ${c.bx} = ${c.x}`, `word ${c.w}`])(cut('2AEF38', 24, 14, 2)))}</${Reveal}></${Box}>`),
        page(html`
          <${H2}>${t('Direct mapping: the summary', 'ملخص الـ direct mapping')}</${H2}>
          ${U('address length = (s + w) bits', 'addressable units = 2<sup>s+w</sup>', '&nbsp; (words or bytes)', 'block size = line size = 2<sup>w</sup>', 'blocks in main memory', '&nbsp; = 2<sup>s+w</sup> / 2<sup>w</sup> = 2<sup>s</sup>', 'lines in cache = m = 2<sup>r</sup>', 'size of tag = (s − r) bits')}
          <${Two} a=${[t('Pros', 'المميزات'), t('Simple. Inexpensive.', 'بسيط ورخيص.')]} b=${[t('Cons', 'العيوب'), t('Fixed location for a given block. If a program accesses 2 blocks that map to the same line repeatedly, cache misses are very high.', 'مكان ثابت لكل block. لو البرنامج بيستخدم 2 blocks على نفس الـ line كل شوية، الـ misses بتبقى عالية جدًا.')]} />
          ${S('<b>Replacement: no choice.</b> Each block maps to one line, so replace that line.', '<b>الـ replacement مفيهوش اختيار:</b> كل block ليه line واحد، فبنشيل اللي فيه.')}`, t('Direct: summary', 'الـ direct: الملخص')),
        page(html`
          <${Box} kind="exam" title=${t('Written, Exam 2023/24, second term', 'مقالي، امتحان 2023/24، الترم التاني')}>
            <p className="hf-arch6-ans"><b>Describe in details the Direct Mapping in the Cache Memory.</b></p>
            ${S('Say it aloud first. Seven points:', 'قولها بصوت عالي الأول. سبع نقط:')}
            <${Reveal} id="x-direct"><${Ans} lines=${['<b>1. Idea:</b> each block of main memory maps to only one possible cache line.', '<b>2. Rule:</b> i = j modulo m. With 8 lines, block 19 goes to line 3.', '<b>3. Address:</b> tag (s − r) 8 bits, line (r) 14, word (w) 2.', '<b>4. Drawing:</b> line field selects a line, its tag is compared: match = hit, no match = miss, read main memory.', '<b>5. Example:</b> 16339C gives tag ' + E1.t + ', line ' + E1.x + ', word ' + E1.w + '.', '<b>6. Summary:</b> 2<sup>s</sup> blocks, m = 2<sup>r</sup> lines, tag s − r bits. Replacement: no choice.', '<b>7. Pros:</b> simple, inexpensive. <b>Cons:</b> fixed location, so two blocks of one line cause many misses.']} /></${Reveal}></${Box}>
          <${Grow} />
          ${N('this order works for all three mappings', 'نفس الترتيب ده ينفع للتلات أنواع')}`, t('Exam: direct mapping', 'امتحان: الـ direct mapping')),
        page(html`
          <${H1}>${t('Associative: sit anywhere', 'الـ associative: اقعد في أي حتة')}</${H1}>
          <${Def}>${X('<b>Associative mapping</b> (also: fully associative): a main memory block can load into <b>any line</b> of the cache.', 'الـ <b>associative mapping</b> (واسمه كمان fully associative): الـ block ممكن يقعد في <b>أي line</b> في الـ cache.')}</${Def}>
          ${S('With 8 slots, block 19 may be in any of slots 0 to 7. It is like one set that holds all the slots: 19 mod 1 = 0.', 'لو عندنا 8 slots، الـ block رقم 19 ينفع في أي واحد من 0 لـ 7. كأنها set واحدة كبيرة: <span class="ltr">19 mod 1 = 0</span>')}
          <${Fields} f=${[['Tag', 22], ['Word', 2]]} />
          ${S('The address is only <b>tag and word</b>. The tag uniquely identifies the block of memory. The 22-bit tag must be stored with each 32-bit block of data.', 'العنوان <b>tag و word</b> بس. والـ tag بيحدد الـ block لوحده. ولازم نخزن الـ 22 bit دول مع كل block بيانات حجمه 32 bit.')}
          ${S('The slide writes "19 mod 1 = set 1". The remainder is 0 ‡.', 'الـ slide كاتب <bdi dir="ltr">19 mod 1 = set 1</bdi>، والباقي الصح 0 ‡.')}`, t('Associative mapping', 'الـ associative mapping')),
        page(html`
          <${H2}>${t('The tag that looks nothing like the address', 'الـ tag اللي مش شبه العنوان')}</${H2}>
          <${Code} lines=${['16339C =', E0.b, '', 'tag = leftmost 22 bits', E0.bt, ' ' + [...E0.t].join('    '), 'tag  = ' + E0.t, 'word = ' + E0.bw]} />
          ${S('Dropping 2 bits from the right moves every digit. That is why 16339C becomes 058CE7.', 'لما بنشيل 2 bits من اليمين كل الأرقام بتتحرك. عشان كده <bdi dir="ltr">16339C</bdi> بقى <bdi dir="ltr">058CE7</bdi>.')}
          <${Box} kind="watch">${S('Group from the <b>right</b> end of the 22 bits, so the first group has only 2 bits (00).', 'التجميع من <b>يمين</b> الـ 22 bit، فأول مجموعة على الشمال فيها 2 bits بس (00).')}</${Box}>
          <${Grow} />
          ${N('same as dividing the address by 4', 'كأنك قسمت العنوان على 4')}`),
        page(html`
          <${H2}>${t('Ask every line at once', 'اسأل كل الـ lines')}</${H2}>
          <${Code} lines=${['address: [    Tag    | Word ]', '              |', '              v', '           Compare <-- tags of', '           |     |     ALL lines', '        match  no match', '         HIT    MISS', '          |       |', '  word (by the   block Bj', '  Word field)    from main', '  from that line memory']} />
          <${UL} items=${A ? ['الـ cache control logic لازم يفحص <b>tag كل line</b>.', 'لو hit: الـ word field يختار الـ word. لو miss: الـ block ييجي من الـ main memory.', 'في رسمة الـ mapping: block واحد طالع منه أسهم لكل الـ lines، من <bdi dir="ltr">L<sub>0</sub></bdi> لحد <bdi dir="ltr">L<sub>m−1</sub></bdi>.'] : ['The cache control logic must examine <b>every line\'s tag</b> for a match.', 'Hit: the word field picks the word. Miss: the block comes from main memory.', 'In the mapping figure one block has arrows to every line, L<sub>0</sub> to L<sub>m−1</sub>.']} />`, t('Associative: organization', 'الـ associative: التنظيم')),
        page(html`
          <${H2}>${t('The line number tells nothing', 'رقم الـ line ملوش معنى')}</${H2}>
          <${TB} ltr=${true} mono=${true} thin=${true} head=${true} cols="auto auto auto 1fr" rows=${[['Address', 'Tag', 'Line', 'Data'], ...[['FFFFF8', '0000', '11223344'], ['16339C', '0001', 'FEDCBA98'], ['FFFFF4', '3FFD', '33333333'], ['000000', '3FFE', '13579246'], ['FFFFFC', '3FFF', '24682468']].map(([h, l, d]) => [h, cut(h, 24, 0, 2).t, l, d])]} />
          ${S('Tag 058CE7 is in line 0001 only because that line was chosen.', 'الـ tag <bdi dir="ltr">058CE7</bdi> قاعد في line 0001 عشان ده اللي اتاختار وخلاص.')}
          ${U('address length = (s + w) bits', 'addressable units = 2<sup>s+w</sup>', 'block size = line size = 2<sup>w</sup>', 'blocks in memory = 2<sup>s</sup>', 'lines in cache = undetermined', 'size of tag = s bits')}
          ${S('<b>Undetermined:</b> no field of the address gives the line, so the address does not tell how many lines exist (here still 16 K).', 'كلمة <b>undetermined</b>: مفيش جزء في العنوان للـ line، فالعنوان مش بيقول عددهم (وهنا لسه <bdi dir="ltr">16 K</bdi>).')}`),
        page(html`
          <${Box} kind="exam" title=${t('Written, Exam 2024/25, first term', 'مقالي، امتحان 2024/25، الترم الأول')}>
            <p className="hf-arch6-ans"><b>Draw and describe in detail the associative mapping between memory and cache.</b></p>
            <${Reveal} id="x-assoc"><${Ans} lines=${['<b>Idea:</b> a main memory block can load into any line. <b>Draw</b> one block with arrows to L0 ... Lm−1, each line [tag | block].', '<b>Address:</b> tag 22 bits, word 2 bits; no line field. The tag uniquely identifies the block and is stored with each 32-bit block.', '<b>Draw the organization:</b> tag of the address and the tags of ALL lines into Compare; match = hit, word from the line; no match = miss, block from main memory.', '<b>Example:</b> 16339C gives tag ' + E0.t + ', word ' + E0.bw + '.', '<b>Summary:</b> address s + w bits, block 2<sup>w</sup>, 2<sup>s</sup> blocks, lines undetermined, tag s bits.', '<b>Pros and cons:</b> flexible ‡; searching gets expensive, longer tag, needs a replacement algorithm.']} /></${Reveal}></${Box}>
          <${Grow} />
          ${N('draw = two drawings: mapping and organization', 'كلمة Draw يعني رسمتين')}`, t('Exam: associative mapping', 'امتحان: الـ associative')),
        page(html`
          <${Box} kind="exam" title=${t('Written, Exam Summer 2024/25, 5 marks', 'مقالي، امتحان صيف 2024/25، 5 درجات')}>
            <p className="hf-arch6-ans"><b>What are the pros & cons for direct and associative mapping?</b></p>
            <${Reveal} id="x-pros"><${TB} ltr=${true} head=${true} cols="auto 1fr 1fr" rows=${[['', 'Direct', 'Associative'], ['+', 'simple; inexpensive; one tag to check; no replacement algorithm needed', 'flexible: a new block can go to any line, so two blocks do not fight for one place ‡'], ['−', 'fixed location for a given block: 2 blocks of the same line used repeatedly give very high misses', 'cache searching gets expensive (every tag); longer tag, 22 bits against 8; needs a replacement algorithm']]} /></${Reveal}></${Box}>
          <${Grow} />
          <${Talk} who="cust">${X('One is cheap but stubborn, the other is flexible but expensive. Is there something in the middle?', 'واحد رخيص بس عنيد، والتاني مرن بس غالي. مفيش حاجة في النص؟')}</${Talk}>`, t('Exam: pros and cons', 'امتحان: المميزات والعيوب')),

        page(html`
          <${H1}>${t('Set-associative: the deal', 'الـ set-associative: الحل الوسط')}</${H1}>
          <${Def}>${X('A <b>compromise</b> that exhibits the strengths of both the direct and associative approaches while reducing their disadvantages.', '<b>حل وسط</b> بياخد مميزات الـ direct والـ associative، ويقلل عيوبهم.')}</${Def}>
          ${S('The cache is divided into <b>sets</b>, each with a number of lines. A block maps to <b>any line in a given set</b>.', 'الـ cache متقسمة <b>sets</b>، وكل set فيها كام line. والـ block بيقعد في <b>أي line جوه set محددة</b>.')}
          ${U('m = n × k', 'i = j modulo n', 'i = cache set number', 'j = main memory block number', 'm = lines in the cache', 'n = number of sets', 'k = lines in each set')}
          ${S('k lines per set = <b>k-way</b>. With 2 lines per set a block can be in one of 2 lines in only one set.', 'لو في كل set عدد k من الـ lines يبقى اسمها <b>k-way</b>. وفي الـ 2-way الـ block قدامه مكانين في set واحدة.')}`, t('Set-associative mapping', 'الـ set-associative mapping')),
        page(html`
          <${H2}>${t('Block 19 again', 'الـ block رقم 19 تاني')}</${H2}>
          ${S('8 slots, 2-way: n = 8 / 2 = 4 sets. 19 mod 4 = <b>set 3</b>, slots 6 or 7.', 'عندنا 8 slots و 2-way: <span class="ltr">n = 8 / 2 = 4 sets, 19 mod 4 = 3</span>يبقى <b>set 3</b>، يعني slot 6 أو 7.')}
          <${Code} lines=${['set:     0     1     2     3', 'slots: [0 1] [2 3] [4 5] [6 7]', '                           ^', '                       block 19']} />
          <${UL} items=${A ? [`على set 3 كمان: ${L2(Array.from({ length: 8 }, (_, q) => q * 4 + 3).join(', '))}. رسمة الـ slide ناسية تلوّن 31، والكلام صح ‡.`, 'في الرسمة: أول v من الـ blocks (قد عدد الـ sets) كل واحد لـ set. والـ <bdi dir="ltr">B<sub>0</sub></bdi> ليه أسهم لكل الـ k lines في set 0، والـ <bdi dir="ltr">B<sub>v−1</sub></bdi> لكل lines الـ set الأخيرة.'] : [`Also in set 3: blocks ${Array.from({ length: 8 }, (_, q) => q * 4 + 3).join(', ')}. (The drawing leaves 31 uncoloured, the text is right ‡.)`, 'Figure: the first v blocks (v = number of sets) go one to each set. B<sub>0</sub> has arrows to all k lines of set 0, B<sub>v−1</sub> to all k lines of set v − 1.']} />`),
        page(fig('ac-6-where', 'One block, three rules', 'نفس الـ block وتلات قواعد')),
        page(html`
          <${H1}>${t('9 + 13 + 2', 'التقسيم: 9 و 13 و 2')}</${H1}>
          ${S('Same lecture system, 2-way: 16 K lines / 2 = 8 K = 2<sup>13</sup> sets. The set is the block number modulo 2<sup>13</sup>.', 'نفس نظام المحاضرة بس 2-way. عدد الـ sets: <span class="ltr">16 K / 2 = 8 K = 2<sup>13</sup></span>ورقم الـ set هو رقم الـ block modulo العدد ده.')}
          <${Fields} f=${[['Tag', 9], ['Set', 13], ['Word', 2]]} />
          <${Code} lines=${['16339C:', 'tag  (9)  = ' + E2.bt, '          = ' + E2.t, 'set  (13) = ' + E2.bx, '          = ' + E2.x, 'word (2)  = ' + E2.bw]} />
          <${UL} items=${A ? ['الـ <b>set field</b> بيقول نبص في أنهي set.', 'الـ <b>tag field</b> بيتقارن مع الـ k tags بتوع الـ set دي، ونشوف فيه hit ولا لأ.'] : ['Use the <b>set field</b> to determine which cache set to look in.', 'Compare the <b>tag field</b> with the k tags of that set to see if we have a hit.']} />`, t('Set-associative: address', 'الـ set-associative: العنوان')),
        page(html`
          <${H2}>${t('The k-way organization', 'تنظيم الـ k-way')}</${H2}>
          <${Code} lines=${['address: [ Tag | Set | Word ]', '            |     |', '            |     v', '            |  set: k lines', '            |  k x [tag|data]', '            |        |  k tags', '            +-> Compare', '                |     |', '             match  no match', '              HIT    MISS']} />
          <${UL} items=${A ? ['الـ lines من <bdi dir="ltr">F<sub>0</sub></bdi> لـ <bdi dir="ltr">F<sub>k−1</sub></bdi> هي set 0، ومن <bdi dir="ltr">F<sub>k</sub></bdi> لـ <bdi dir="ltr">F<sub>2k−1</sub></bdi> هي set 1.', 'الـ d bits تختار الـ set، والـ k tags بتوعها (كل واحد <bdi dir="ltr">s − d</bdi> bits) يدخلوا Compare.', 'الـ w bits تختار الـ word. ولو miss العنوان كله (<bdi dir="ltr">s + w</bdi> bits) يروح للـ main memory.'] : ['Lines F<sub>0</sub> to F<sub>k−1</sub> are set 0, F<sub>k</sub> to F<sub>2k−1</sub> are set 1.', 'The d bits choose the set; its k tags (s − d bits each) go to Compare.', 'The w bits pick the word. On a miss the whole address (s + w bits) goes to main memory.']} />`),
        page(html`
          <${H2}>${t('The slide\'s 2-way example, corrected', 'مثال الـ 2-way بعد التصحيح')}</${H2}>
          <${TB} ltr=${true} mono=${true} thin=${true} head=${true} cols="auto auto auto 1fr" rows=${[['Address', 'Tag', 'Set', 'Slide tag'], ...[['000000', '000'], ['000004', '000'], ['00FFF8', '000'], ['00FFFC', '000'], ['160000', '02C'], ['160004', '02C'], ['16339C', '02C'], ['16FFFC', '02C'], ['FF0000', '1FF'], ['FF0004', '1FF'], ['FFFFF8', '1FF'], ['FFFFFC', '1FF']].map(([h, sl]) => { const c = cut(h, 24, 13, 2); return [h, '<b>' + c.t + '</b>', c.x, c.t === sl ? sl : sl + ' ✗ ‡']; })]} />
          ${S('<b>Watch it!</b> The bold line on the slide cuts after 8 bits, but the tag is <b>9</b> bits. Five labels are wrong ‡.', '<b>خلّي بالك!</b> الخط في الـ slide قاطع بعد 8 bits، والـ tag <b>9</b> bits. فيه خمس tags غلط ‡.')}
          ${S('000000 and 160000 share set 0000 and <b>both stay</b>. So do 16FFFC and FFFFFC in 1FFF.', 'العنوانين <bdi dir="ltr">000000</bdi> و <bdi dir="ltr">160000</bdi> في set 0000 <b>والاتنين قاعدين</b>. وكمان <bdi dir="ltr">16FFFC</bdi> و <bdi dir="ltr">FFFFFC</bdi> في 1FFF.')}`, t('The 2-way example', 'مثال الـ 2-way')),
        page(fig('ac-6-look', 'Look it up: which tags are compared?', 'دوّر: أنهي tags بتتقارن؟')),
        page(html`
          <${H2}>${t('Set-associative: the summary', 'ملخص الـ set-associative')}</${H2}>
          ${U('address length = (s + w) bits', 'addressable units = 2<sup>s+w</sup>', 'block size = line size = 2<sup>w</sup>', 'blocks in main memory = 2<sup>s</sup>', 'lines in set = k', 'sets = v = 2<sup>d</sup>', 'lines in cache = k × 2<sup>d</sup>', 'size of tag = (s − d) bits')}
          <${Box} kind="watch" title=${t('Two more slide errors', 'كمان غلطتين في الـ slides')}><${UL} items=${A ? ['الملخص كاتب عدد الـ blocks <bdi dir="ltr">2<sup>d</sup></bdi>. الصح <b><bdi dir="ltr">2<sup>s</sup></bdi></b> ‡.', `مكتوب إن العناوين دي على نفس الـ set: <span class="ltr">000000, 00A000, 00B000, 00C000</span>وهي في الحقيقة على sets: <span class="ltr">${['000000', '00A000', '00B000', '00C000'].map(h => cut(h, 24, 13, 2).x).join(', ')}</span>الصح بينهم <bdi dir="ltr">32 KB</bdi> ‡: <span class="ltr">000000, 008000, 010000, 018000</span>`] : ['It prints 2<sup>d</sup> blocks in main memory. Right: <b>2<sup>s</sup></b> ‡.', `"000000, 00A000, 00B000, 00C000 map to same set": they give sets ${['000000', '00A000', '00B000', '00C000'].map(h => cut(h, 24, 13, 2).x).join(', ')}. Same set = 32 KB (8000 hex) apart: <b>000000, 008000, 010000, 018000</b> ‡.`]} /></${Box}>`, t('Set-associative: summary', 'الـ set-associative: الملخص')),
        page(html`
          <${H2}>${t('One bit moves house', 'فيه bit بتعزّل')}</${H2}>
          ${S('The same address 2AEF38 in two caches (our example):', 'نفس العنوان <bdi dir="ltr">2AEF38</bdi> في اتنين caches (مثال من عندنا):')}
          <${TB} ltr=${true} mono=${true} head=${true} cols="auto auto 1fr" rows=${[['', 'Tag', 'Index'], ['Direct', cut('2AEF38', 24, 14, 2).t, 'line ' + cut('2AEF38', 24, 14, 2).x], ['2-way', cut('2AEF38', 24, 13, 2).t, 'set ' + cut('2AEF38', 24, 13, 2).x]]} />
          ${S('The top bit of the line field moved to the tag. So 3BCE became 1BCE and the tag grew from 8 to 9 bits.', 'أعلى bit في الـ line اتنقلت للـ tag. فـ <bdi dir="ltr">3BCE</bdi> بقت <bdi dir="ltr">1BCE</bdi>، والـ tag بقى 9 bits بدل 8.')}
          <${Box} kind="brain">${S('What do you get with k = 1? And with one set of k = m lines?', 'يطلع إيه لو <bdi dir="ltr">k = 1</bdi>؟ ولو set واحدة فيها كل الـ lines؟')}
            <${Reveal} id="ext">${S('k = 1 is direct mapping. One set is fully associative ‡.', 'الأولى direct mapping، والتانية fully associative ‡.')}</${Reveal}></${Box}>`),
        page(html`
          <${Box} kind="exam" title=${t('Written, Exam 2023/24, first term, 10 marks', 'مقالي، امتحان 2023/24، الترم الأول، 10 درجات')}><p className="hf-arch6-ans"><b>What are the differences between direct mapping, associative mapping, and set-associative mapping?</b></p></${Box}>
          <${TB} ltr=${true} thin=${true} head=${true} cols="auto 1fr 1fr 1fr" rows=${[['', 'Direct', 'Assoc.', 'Set-assoc.'], ['Block goes to', 'one line only', 'any line', 'any line of one set'], ['Rule', 'i = j mod m', 'none', 'i = j mod n'], ['Fields', 'tag, line, word', 'tag, word', 'tag, set, word'], ['Lecture', '8 + 14 + 2', '22 + 2', '9 + 13 + 2 (2-way)'], ['Block 19, 8 slots', 'slot 3', 'any slot', 'set 3: slot 6 or 7']]} />
          <${Grow} />
          ${N('half the answer: turn the page', 'ده نص الإجابة، اقلب الصفحة')}`, t('The three side by side', 'التلاتة جنب بعض')),
        page(html`
          <${H2}>${t('The other half of the answer', 'النص التاني من الإجابة')}</${H2}>
          <${TB} cols="auto 1fr 1fr" head=${true} rows=${A ? [['النوع', 'المميزات', 'العيوب'], ['Direct', 'بسيط ورخيص', 'مكان ثابت، و misses كتير لو 2 blocks على نفس الـ line'], ['Associative', 'مرن، وأقل خناق على الأماكن', 'التدوير في كل الـ tags غالي'], ['Set-associative', 'حل وسط: مميزات الاتنين', 'لسه فيه شوية مقارنات ومحتاج replacement algorithm']] : [['Mapping', 'Pros', 'Cons'], ['Direct', 'simple, inexpensive', 'fixed location, many misses if 2 blocks share a line'], ['Associative', 'flexible, fewest conflicts', 'searching every tag is expensive'], ['Set-associative', 'compromise: strengths of both', 'some comparing and a replacement algorithm still needed']]} />
          <${TB} ltr=${true} head=${true} thin=${true} cols="auto 1fr 1fr 1fr" rows=${[['', 'Direct', 'Assoc.', 'Set-assoc.'], ['Tags compared', '1', 'all lines', 'k'], ['Replacement algorithm', 'no choice', 'needed', 'needed inside the set']]} />`),
        page(html`
          <${H1}>${t('New numbers? Five steps', 'أرقام جديدة؟ خمس خطوات')}</${H1}>
          <${UL} items=${A ? ['<b>طول العنوان</b> من حجم الـ memory.', '<b>الـ word</b>: <span class="ltr">log<sub>2</sub>(block size)</span>', '<b>عدد الـ lines</b>: <span class="ltr">cache size / block size</span>', '<b>الـ line أو الـ set</b>: <span class="ltr">log<sub>2</sub>(lines) or log<sub>2</sub>(lines / k)</span>', '<b>الـ tag</b>: كل اللي فاضل.'] : ['<b>Address bits</b> from the memory size.', '<b>Word</b> = log<sub>2</sub>(block size).', '<b>Lines</b> = cache size / block size.', '<b>Line</b> = log<sub>2</sub>(lines), or <b>set</b> = log<sub>2</sub>(lines / k).', '<b>Tag</b> = what is left.']} />
          ${S('Try: memory 1 MB, cache 16 KB, block 16 bytes.', 'جرّب: memory بـ <bdi dir="ltr">1 MB</bdi>، و cache بـ <bdi dir="ltr">16 KB</bdi>، و block بـ 16 bytes.')}
          <${Reveal} id="r-size">${U('1 MB = 2<sup>20</sup>: address 20', 'word = log<sub>2</sub> 16 = 4', 'lines = 16 KB / 16 = 1024', 'line = 10', 'tag = 20 − 10 − 4 = <b>6</b>')}</${Reveal}>`, t('Field sizes from scratch', 'حساب الأجزاء من الصفر')),
        page(html`
          <${H2}>${t('A5C37 in four caches', 'العنوان A5C37 في أربع caches')}</${H2}>
          ${U('A5C37 = ' + cut('A5C37', 20, 10, 4).b)}
          <${TB} ltr=${true} thin=${true} head=${true} cols="auto auto auto auto" rows=${[['1 MB, 16 KB, 16 B', 'Sizes', 'Tag', 'Index'], ...[['Direct, 1024 lines', 10, 'line '], ['2-way, 512 sets', 9, 'set '], ['4-way, 256 sets', 8, 'set '], ['Associative', 0, '']].map(([n, x, p]) => { const c = cut('A5C37', 20, x, 4); return [n, (16 - x) + (x ? ' + ' + x : '') + ' + 4', '<b>' + c.t + '</b>', x ? p + c.x : 'none']; })]} />
          ${S('The word is 7 every time. <b>Doubling the ways moves one bit from the set to the tag.</b>', 'الـ word بـ 7 في كل مرة. و<b>كل ما نضاعف عدد الـ ways، فيه bit بتتنقل من الـ set للـ tag.</b>')}
          <${Grow} />
          <${Talk} who="dev">${X('So 1C3 for line and set, but C3 with 4 ways: 8 bits, two hex digits.', 'يعني <bdi dir="ltr">1C3</bdi> في الـ line والـ set، بس <bdi dir="ltr">C3</bdi> مع 4 ways: 8 bits يعني رقمين hex.')}</${Talk}>`),
        page(fig('ac-6-size', 'Your own cache', 'صمم الـ cache بتاعتك')),
        page(html`
          <${H1}>${t('Count the misses', 'عِد الـ misses')}</${H1}>
          ${S('8 slots, blocks 3, 11, 3, 11, 19, 3, LRU. M = miss, H = hit, (-3) = block 3 was removed.', 'عندنا 8 slots والـ blocks بالترتيب <bdi dir="ltr">3, 11, 3, 11, 19, 3</bdi> والـ LRU. حرف M يعني miss و H يعني hit، و <bdi dir="ltr">(-3)</bdi> يعني block 3 اتشال.')}
          ${(q => { const r = [1, 2, 8].map(k => trace(q, 8, k, false)); return html`<${TB} ltr=${true} mono=${true} head=${true} cols="auto 1fr 1fr 1fr" rows=${[['Block', 'Direct', '2-way', 'Assoc.'], ...q.map((b, i) => [b, ...r.map(x => x.cells[i])]), ['Hits', ...r.map(x => '<b>' + x.hits + '</b>')]]} />`; })([3, 11, 3, 11, 19, 3])}
          <${UL} items=${A ? ['في الـ direct كلهم عايزين slot 3، فكله miss.', 'في الـ 2-way كلهم على set 3 وفيها مكانين.', 'في الـ associative فيه مكان للتلاتة.'] : ['Direct: all want slot 3, so every access misses.', '2-way: all want set 3, which has two places.', 'Associative: there is room for all three.']} />`, t('Hits and misses', 'الـ hits والـ misses')),
        page(fig('ac-6-sim', 'The hit and miss simulator', 'جرّب أي ترتيب blocks')),

        page(html`
          <${H1}>${t('Full! Who leaves?', 'اتملت! مين يمشي؟')}</${H1}>
          ${S('Direct mapping: <b>no choice</b>. In associative and set-associative mapping an algorithm chooses. It is implemented in <b>hardware</b>, for speed.', 'في الـ direct: <b>مفيش اختيار</b>. في الـ associative والـ set-associative فيه algorithm بيختار، ومعمول في <b>الهاردوير</b> عشان السرعة.')}
          <${TB} cols="1fr 1.3fr" head=${true} rows=${A ? [['الـ algorithm', 'مين اللي بيتشال'], ['First in first out (FIFO)', 'الـ block اللي بقاله أطول وقت في الـ cache'], ['Least recently used (LRU)', 'الـ block اللي متستخدمش من أطول وقت ‡'], ['Fewest hits (least frequently used)', 'الـ block اللي عنده أقل عدد hits'], ['Random', 'أي block']] : [['Algorithm', 'Block that is replaced'], ['1. First in first out (FIFO)', 'has been in the cache longest'], ['2. Least recently used (LRU)', 'not used for the longest time ‡'], ['3. Fewest hits (least frequently used)', 'has had the fewest hits'], ['4. Random', 'any block']]} />
          <${Box} kind="watch">${S('The newest slides name number 3 "Most Recently used" but describe the fewest hits: that is <b>least frequently used</b> ‡. Write the description.', 'الـ slides الجديدة مسمية رقم 3 <bdi dir="ltr">Most Recently used</bdi> والوصف بتاعه أقل hits، وده <b>least frequently used</b> ‡. اكتب الوصف.')}</${Box}>`, t('Replacement algorithms', 'الـ replacement algorithms')),
        page(html`
          <${Box} kind="pencil" title=${t('Pick the victim', 'اختار اللي هيمشي')}><${Victim} /></${Box}>
          ${S('<b>LRU in 2-way</b> asks one question: which of the 2 blocks is LRU? One bit per line is enough ‡.', '<b>الـ LRU في الـ 2-way</b> سؤاله واحد: مين من الاتنين متستخدمش من زمان؟ و bit واحدة لكل line تكفي ‡.')}
          ${S('Another fewest hits example: block 3 has 5 hits, block 7 has 2. A new block replaces block 7.', 'مثال كمان على أقل hits: لو block 3 عنده 5 و block 7 عنده 2، الجديد يشيل 7.')}`),
        page(html`
          <${H2}>${t('FIFO forgets that you just used it', 'الـ FIFO مش فارق معاه إنك لسه مستخدمه')}</${H2}>
          ${S('One 2-way set, blocks 3, 7, 3, 11, 3:', 'عندنا set واحدة 2-way والـ blocks بالترتيب <bdi dir="ltr">3, 7, 3, 11, 3</bdi>:')}
          ${(q => { const r = [false, true].map(f => trace(q, 2, 2, f)); return html`<${TB} ltr=${true} mono=${true} head=${true} cols="auto 1fr 1fr" rows=${[['Block', 'LRU', 'FIFO'], ...q.map((b, i) => [b, ...r.map(x => x.cells[i])]), ['Hits', ...r.map(x => '<b>' + x.hits + '</b>')]]} />`; })([3, 7, 3, 11, 3])}
          ${S('When 11 arrives, LRU removes 7 because 3 has just been used. FIFO removes 3, the oldest to enter, and then misses it.', 'لما 11 ييجي، الـ LRU بيشيل 7 عشان 3 لسه متستخدم. والـ FIFO بيشيل 3 عشان هو الأقدم، وبعدها على طول يحتاجه ويطلع miss.')}
          <${Grow} />
          ${N('a hit changes LRU order, never FIFO order', 'الـ hit بيغير ترتيب الـ LRU، ومش بيغير الـ FIFO')}`),

        page(html`
          <${H1}>${t('And when the CPU writes?', 'طب لما الـ CPU يكتب؟')}</${H1}>
          ${S('<b>The rule:</b> must not overwrite a cache block unless main memory is up to date. The difficulty: multiple CPUs may have individual caches.', '<b>القاعدة:</b> مينفعش نكتب فوق block في الـ cache إلا لو الـ main memory متحدثة. والصعوبة إن ممكن يبقى فيه أكتر من CPU وكل واحد ليه cache.')}
          <${TB} cols="1fr 1fr" head=${true} rows=${A ? [['Write through', 'Write back'], ['كل الكتابة بتروح للـ main memory وللـ cache', 'التعديل في الأول في الـ cache بس'], ['الـ main memory متحدثة دايمًا', 'الـ update bit بتاعة الـ slot بتبقى 1 لما يحصل تعديل'], ['الـ CPUs تقدر تراقب حركة الـ main memory وتحدّث الـ cache بتاعتها', 'الـ caches التانية بتبقى مش متزامنة'], ['زحمة كتير، وبتبطّأ الكتابة', 'وقت الاستبدال نكتب في الـ main memory بس لو الـ update bit بـ 1'], ['الـ I/O ممكن يوصل للـ main memory مباشرة', 'الـ I/O لازم يعدّي من خلال الـ cache']] : [['Write through', 'Write back'], ['all writes go to main memory as well as cache', 'updates initially made in cache only'], ['main memory is always up to date', 'update bit for the cache slot is set when an update occurs'], ['multiple CPUs can monitor main memory traffic to keep local cache up to date', 'other caches get out of sync'], ['lots of traffic, slows down writes', 'if the block is to be replaced, write to main memory only if the update bit is set'], ['I/O may address main memory directly', 'I/O must access main memory through the cache']]} />`, t('Write policy', 'الـ write policy')),
        page(fig('ac-6-write', 'Same writes, two policies', 'نفس الكتابة بطريقتين')),
        page(html`
          <${Dumb} qa=${A ? [['يعني إيه update bit؟', 'علامة إن الـ block ده اتغير. لو 0 وقت الاستبدال، الـ main memory عندها نفس البيانات ومش بنكتب حاجة.'], ['كتبت 10 مرات على نفس الـ block وبعدين اتشال. كام كتابة؟', 'الـ write through: 10 كتابات في الـ main memory. والـ write back: واحدة وقت الاستبدال. (مثال من عندنا)'], ['مين فيهم الأحسن؟', 'الـ write through بسيطة وآمنة بس زحمة. والـ write back بتوفر الزحمة، بس الـ main memory ممكن تبقى قديمة لفترة.']] : [['What is the update bit?', 'A note that says "this block was changed". If it is 0 at replacement, main memory already has the same data and nothing is written.'], ['A block is written 10 times, then replaced. How many memory writes?', 'Write through: 10. Write back: 1, at replacement. (Our example.)'], ['Which one is better?', 'Write through is simple and safe but busy. Write back saves traffic, but main memory can be old for a while.']]} />`),

        page(html`
          <${H2}>${t('What will they ask you?', 'هيسألوك في إيه؟')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['جه في الامتحانات', 'سؤال mapping في كل final: الـ direct بالتفصيل، والـ associative بالرسم، ومقارنة التلاتة، ومميزات وعيوب الـ direct والـ associative'], ['لسه مجاش لوحده', 'الـ set-associative، والـ flowchart، والـ replacement، والـ write policy. كلهم في أسئلة مراجعة الشابتر، فذاكرهم']] : [['Asked', 'one mapping question in every final: direct in detail, associative with drawing, the three compared, pros and cons of direct and associative'], ['Not alone yet', 'set-associative, the read flowchart, replacement algorithms, write policy. They are review questions of the chapter: prepare them']]} />
          ${S('Review questions of the slides. Can you answer each one aloud?', 'أسئلة المراجعة في الـ slides. تقدر تجاوب كل واحد بصوت عالي؟')}
          <${Ans} lines=${['1. What is the Cache? 2. State the cache operation. 3. Draw the cache read operation flowchart.', '4. Differences among the three mappings. 5. List and define the fields of the main memory address for each. 6. Pros &amp; cons of each.', '7. Describe the replacement algorithms. 8. What are the write policies?']} />`, t('Exam corner', 'ركن الامتحان')),
        page(html`
          <${Bullets} items=${A ? [
            'الـ cache صغيرة وسريعة بين الـ CPU والـ main memory: word من ناحية، و block من الناحية التانية.', 'وانت نازل في الهرم: التكلفة والوصول المتكرر يقلوا، والسعة والوقت يزيدوا.', 'الـ direct: line واحد، <bdi dir="ltr">i = j mod m</bdi>، وتقسيمه <bdi dir="ltr">8 + 14 + 2</bdi>.', 'الـ associative: أي line، وتقسيمه <bdi dir="ltr">22 + 2</bdi>، وبيقارن كل الـ tags.', 'الـ set-associative: أي line في set واحدة، <bdi dir="ltr">i = j mod n</bdi>، وتقسيمه <bdi dir="ltr">9 + 13 + 2</bdi>.', 'التجميع لـ hex من يمين كل جزء.', 'الـ FIFO بيشيل الأقدم دخولًا، والـ LRU اللي متستخدمش من زمان.', 'الـ write through بيكتب كل مرة، والـ write back عند الاستبدال لو الـ update bit بـ 1.'
          ] : [
            'Cache: small, fast, between the CPU (words) and main memory (blocks).', 'Down the hierarchy: cost per bit and frequency of access fall; capacity and access time rise.', 'Direct: one line, i = j mod m, 8 + 14 + 2.', 'Associative: any line, 22 + 2, every tag compared.', 'Set-associative: any line of one set, i = j mod n, 9 + 13 + 2 for 2-way.', 'Hex digits are grouped from the right end of each field.', 'FIFO removes the first to enter, LRU the one not used for longest.', 'Write through writes every time; write back at replacement, if the update bit is set.'
          ]} />`, t('Bullet points', 'الخلاصة')),
        page(html`
          <div className="hf-end">
            <${H1}>${t('That is a hit', 'كده hit')}</${H1}>
            <${P}>${t('The chapter is in your cache now. Use it before it gets replaced.', 'الفصل بقى في الـ cache بتاعتك. استخدمه قبل ما يتشال.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [6], t: Date.now() } }}>${t('Take the Lecture 6 quiz', 'حل كويز المحاضرة 6')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 6, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 6, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
