// Head First chapter for Introduction to Information Systems Lecture 11 (built on hf.js), English + Egyptian Arabic, same pages in both.
// The office labs: Word (window, views, saving, printing, margins, tabs, keys), PowerPoint (ribbons, slides, transitions, show), Excel (sheet, formatting, conditional formatting),
// and Excel formulas (order of operations, relative and absolute references, functions, TRUE / FALSE and IF).
// Every fact comes from the lecture's notes (‡ = not in the lab files); analogies, scenes and numbers marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.is = H.chapters.is || {};
  const { html } = H.K; const { useState } = React;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-is11')) {
    const s = document.createElement('style'); s.id = 'hf-css-is11';
    s.textContent = `
.hfb .hf-is11-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-is11-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-is11-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-is11-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-is11-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.45; }
.hfb .hf-is11-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-is11-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; }
.hfb .hf-is11-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-is11-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-is11-two p{ margin:0; font-size:13.5px; line-height:1.32; color:var(--ink); } .hf-ar .hf-is11-two p{ line-height:1.52; }
.hfb .hf-is11-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:i11; }
.hfb .hf-is11-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.34; color:var(--ink); counter-increment:i11; }
.hfb .hf-is11-ol li::before{ content:counter(i11); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-is11-ol[dir="rtl"] li{ padding-left:0; padding-right:26px; line-height:1.55; } .hf-ar .hf-is11-ol[dir="rtl"] li::before{ left:auto; right:0; top:2px; }
.hfb .hf-is11-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:8px; background:var(--paper); }
.hfb .hf-is11-pick{ display:grid; gap:5px; }
.hfb .hf-is11-pick button{ font:600 14px/1.25 var(--body); min-height:36px; padding:4px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:left; min-width:0; }
.hf-ar .hf-is11-pick[dir="rtl"] button{ text-align:right; font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-is11-pick button b{ display:inline-block; width:22px; color:var(--hf-k); }
.hfb .hf-is11-pick button.c{ text-align:center; padding:4px 2px; font-weight:700; }
.hfb .hf-is11-pick button[aria-pressed="true"]{ border-color:var(--hf-k); background:color-mix(in srgb, var(--hf-k) 16%, var(--paper)); }
.hfb .hf-is11-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-is11-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-is11-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:38px; } .hf-ar .hf-is11-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-is11-sh{ display:grid; gap:1px; background:var(--hf-grey2); border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-is11-sh > *{ background:var(--paper); color:var(--ink); font:600 13.5px/1.3 var(--body); padding:5px 2px; text-align:center; min-height:29px; min-width:0; border:0; margin:0; border-radius:0; }
.hfb .hf-is11-cg .hf-is11-sh > *{ min-height:24px; padding:3px 2px; } .hfb .hf-is11-sh > .h{ background:var(--hf-grey); font-weight:800; } .hfb .hf-is11-sh > button{ cursor:pointer; }
.hfb .hf-is11-sh > .ok{ background:color-mix(in srgb, var(--ok) 28%, var(--paper)); } .hfb .hf-is11-sh > .no{ background:color-mix(in srgb, var(--hf-red) 25%, var(--paper)); } .hfb .hf-is11-sh > .on{ box-shadow:inset 0 0 0 2.5px var(--hf-k); }
.hfb .hf-is11-al{ display:grid; grid-template-columns:repeat(4, 1fr); gap:7px; direction:ltr; }
.hfb .hf-is11-al > div{ border:1.5px solid var(--hf-line); border-radius:6px; padding:7px 6px 5px; font:700 13px/1.2 var(--body); text-align:center; color:var(--ink); }
.hfb .hf-is11-al i{ display:block; height:4px; border-radius:2px; background:var(--hf-k); margin:0 0 5px; }
.hfb .hf-is11-svg{ display:block; width:100%; height:auto; } .hfb .hf-is11-svg text{ fill:var(--ink); font-family:var(--body); }
`;
    document.head.appendChild(s);
  }

  // save safely in the lab: tap the steps in order
  const SAVE = [['Click File, then Save As', 'دوس File وبعدين Save As'], ['Specify a location: your flash drive', 'حدد المكان: الفلاشة بتاعتك'], ['Specify a meaningful name', 'اكتب اسم ليه معنى'], ['If needed, choose another format', 'لو محتاج، اختار صيغة تانية'], ['Click Save', 'دوس Save'], ['Go to the flash drive and verify the document is there', 'افتح الفلاشة واتأكد إن الملف موجود']], SHOWN = [4, 1, 5, 0, 3, 2];
  function SaveGame() {
    const ar = useAr(), [seq, setSeq] = H.K.useSlot('save', []), full = seq.length === 6, good = full && seq.every((x, i) => x === i);
    return html`<div className="hf-is11-game hf-in">
      <div className="hf-is11-pick" dir=${ar ? 'rtl' : 'ltr'}>${SHOWN.map(j => { const at = seq.indexOf(j); return html`<button key=${j} className=${full ? (at === j ? 'ok' : 'no') : ''} aria-pressed=${String(at >= 0)} onClick=${() => { if (full) return; setSeq(at >= 0 ? seq.filter(x => x !== j) : seq.concat(j)); }}><b>${at >= 0 ? at + 1 : '·'}</b>${SAVE[j][ar ? 1 : 0]}</button>`; })}</div>
      <p className="hf-is11-fb">${!full ? (ar ? 'اضغط على الخطوات بالترتيب. لو غلطت اضغط على الخطوة تاني.' : 'Tap the steps in order. Tap a step again to take it back.') : good ? (ar ? 'تمام! وآخر خطوة هي اللي بتنقذك: اتأكد بنفسك.' : 'Exactly. The last step is the one that saves you: check with your own eyes.') : (ar ? 'مش مظبوط. ابدأ من تبويب File، واختم بالتأكد.' : 'Not quite. Start at the File tab and finish with the check.')}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setSeq([0, 1, 2, 3, 4, 5])}>${ar ? 'ورّيني الترتيب' : 'Show the order'}</button><button className="hf-btn" disabled=${!seq.length} onClick=${() => setSeq([])}>${ar ? 'امسح' : 'Clear'}</button></div></div>`;
  }

  // which pages come out of the printer?
  const WANT = [1, 4, 6, 7, 8, 9];
  function PrintGame() {
    const ar = useAr(), [on, setOn] = H.K.useSlot('print', []), [ck, setCk] = H.K.useSlot('print:c', false), good = on.length === 6 && WANT.every(x => on.includes(x));
    return html`<div className="hf-is11-game hf-in"><div className="hf-is11-pick" dir="ltr" style=${{ gridTemplateColumns: 'repeat(5, 1fr)' }}>${Array.from({ length: 10 }, (_, j) => j + 1).map(j => { const p = on.includes(j), w = WANT.includes(j); return html`<button key=${j} aria-pressed=${String(p)} className=${'c' + (ck ? (w ? (p ? ' ok' : ' no') : p ? ' no' : '') : '')} aria-label=${'Page ' + j} onClick=${() => { setCk(false); setOn(p ? on.filter(x => x !== j) : on.concat(j)); }}>${j}</button>`; })}</div>
      <p className="hf-is11-fb">${!ck ? (ar ? html`اضغط على كل صفحة هتتطبع لما تكتب <code>1,4,6-9</code>.` : html`Tap every page that is printed when you type <code>1,4,6-9</code>.`) : good ? (ar ? html`مظبوط: <bdi dir="ltr">1, 4, 6, 7, 8, 9</bdi> يعني <b>6 صفحات</b>.` : html`Right: 1, 4, 6, 7, 8, 9 = <b>6 pages</b>.`) : (ar ? 'لسه. الشرطة معناها من كذا لكذا، والطرفين داخلين.' : 'Not yet. The dash is a range with both ends included.')}</p>
      <div className="hf-row"><button className="hf-btn solid" disabled=${!on.length} onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { setOn(WANT.slice()); setCk(true); }}>${ar ? 'ورّيني' : 'Show me'}</button></div></div>`;
  }

  // find the cell
  const FIND = ['B5', 'D2', 'A3', 'C4'];
  function CellGame() {
    const ar = useAr(), [k, setK] = H.K.useSlot('cell:k', 0), [hit, setHit] = H.K.useSlot('cell', null), w = FIND[k], ok = hit === w;
    return html`<div className="hf-is11-game hf-is11-cg hf-in"><p className="hf-is11-fb" style=${{ minHeight: '0' }}>${ar ? 'اضغط على الخلية ' : 'Tap the cell '}<bdi dir="ltr"><b>${w}</b></bdi>.</p>
      <div className="hf-is11-sh" dir="ltr" style=${{ gridTemplateColumns: '34px repeat(4, 1fr)' }}><span className="h"></span>${['A', 'B', 'C', 'D'].map(c => html`<span key=${c} className="h">${c}</span>`)}${[1, 2, 3, 4, 5].map(r => [html`<span key=${r} className="h">${r}</span>`, ...['A', 'B', 'C', 'D'].map(c => { const n = c + r; return html`<button key=${n} aria-label=${'Cell ' + n} className=${hit === n ? (ok ? 'ok' : 'no') : ''} onClick=${() => setHit(n)}>${hit === n ? n : ''}</button>`; })])}</div>
      <p className="hf-is11-fb" style=${{ minHeight: '0' }}>${!hit ? (ar ? 'الحرف للعمود، والرقم للصف.' : 'The letter is the column, the number is the row.') : ok ? (ar ? 'صح!' : 'Right!') : (ar ? html`دي <bdi dir="ltr">${hit}</bdi>. جرّب تاني.` : 'That is ' + hit + '. Try again.')}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => { setK((k + 1) % 4); setHit(null); }}>${ar ? 'اللي بعده' : 'Next one'}</button></div></div>`;
  }

  // AutoFill: pull Monday to the right
  const DAY = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], COL = 'BCDEFGH';
  function FillGame() {
    const ar = useAr(), [n, setN] = H.K.useSlot('fill', 0);
    return html`<div className="hf-is11-game hf-in"><div className="hf-is11-sh" dir="ltr" style=${{ gridTemplateColumns: 'repeat(4, 1fr)' }}>${DAY.map((d, j) => html`<span key=${j} className=${j <= n ? 'on' : ''}><small style=${{ display: 'block', fontSize: '13px', color: 'var(--graphite)' }}>${COL[j]}3</small>${j <= n ? d : html`<span> </span>`}</span>`)}<span className="h" style=${{ display: 'grid', placeItems: 'center', fontSize: '22px' }}>+</span></div>
      <input type="range" min="0" max="6" value=${n} dir="ltr" style=${{ width: '100%', margin: 0, accentColor: 'var(--hf-k)' }} onInput=${e => setN(+e.target.value)} onChange=${() => {}} aria-label="Drag to the right" />
      <p className="hf-is11-fb">${ar ? html`سحبت من <bdi dir="ltr">B3</bdi> لحد <bdi dir="ltr">${COL[n]}3</bdi>. آخر خلية فيها <b>${DAY[n]}</b>.` : html`Dragged from B3 to ${COL[n]}3. The last cell shows <b>${DAY[n]}</b>.`}</p></div>`;
  }

  // One, Two, Three under three tab stops
  const TabStops = () => html`<svg className="hf-is11-svg hf-in" viewBox="0 0 340 122" role="img" aria-label="Words under a left, a center and a right tab">
    <rect x="1" y="1" width="338" height="22" rx="3" fill="var(--hf-grey)" stroke="var(--hf-line)" />${Array.from({ length: 11 }, (_, j) => html`<path key=${j} d=${`M${20 + j * 30} 1v7`} stroke="var(--hf-line)" />`)}
    ${[[50, 'M50 9v10h8'], [170, 'M170 9v10M163 19h14'], [290, 'M290 9v10h-8']].map(([x, d]) => html`<g key=${x}><path d=${d} stroke="var(--hf-red)" strokeWidth="3" fill="none" /><path d=${`M${x} 24V96`} stroke="var(--hf-red)" strokeDasharray="4 4" /></g>`)}
    ${['One', 'Two', 'Three'].map((w, j) => html`<g key=${w} fontSize="16" fontWeight="600"><text x="50" y=${44 + j * 23}>${w}</text><text x="170" y=${44 + j * 23} textAnchor="middle">${w}</text><text x="290" y=${44 + j * 23} textAnchor="end">${w}</text></g>`)}
    ${[[50, 'left'], [170, 'center'], [290, 'right']].map(([x, w]) => html`<text key=${w} x=${x} y="116" textAnchor="middle" fontSize="15" style=${{ fill: 'var(--hf-red)', fontWeight: 700 }}>${w}</text>`)}</svg>`;

  // the four alignments
  const Aligns = () => html`<div className="hf-is11-al hf-in">${[['Left', [100, 70, 88, 50], '0 auto 5px 0'], ['Centered', [100, 70, 88, 50], '0 auto 5px'], ['Right', [100, 70, 88, 50], '0 0 5px auto'], ['Justified', [100, 100, 100, 50], '0 auto 5px 0']].map(([n, w, m]) => html`<div key=${n}>${w.map((x, j) => html`<i key=${j} style=${{ width: x + '%', margin: m }}></i>`)}${n}</div>`)}</div>`;

  H.chapters.is[11] = {
    title: 'Word, PowerPoint and Excel in the Lab', kicker: 'Chapter 11', run: 'the office labs',
    ar: { title: 'الـ Word والـ PowerPoint والـ Excel في اللاب', kicker: 'الفصل 11', run: 'اللابات' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Code, Box, Dumb, Bullets, Talk, Fireside, Chat, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 11), arL = (window.AR && window.AR.is && window.AR.is.lectures && window.AR.is.lectures[11]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the labs' own questions (with src) and our practice questions (without)
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const LAB = t('From the labs', 'من اللابات'), PRA = t('Practice question', 'سؤال تدريب');
      const mq = (id, re) => html`<${Box} kind="exam" title=${LAB}>${ask(id, re, true)}</${Box}>`, pq = (id, re) => html`<${Box} kind="exam" title=${PRA}>${ask(id, re, false)}</${Box}>`;
      const page = (el, sec) => ({ el, sec });
      const OL = ({ items, ltr }) => html`<ol className="hf-is11-ol hf-in" dir=${A && !ltr ? 'rtl' : 'ltr'}>${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
      const L = s => A ? '<bdi dir="ltr">' + s + '</bdi>' : s;
      const TB = ({ cols, rows, head, ltr }) => html`<div className="hf-is11-tb hf-in" dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-is11-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${T(a[1])}</p></div><div><b className="t">${T(b[0])}</b><p>${T(b[1])}</p></div></div>`;
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You wrote a report in the lab, clicked Save, and went home. Next morning the file is gone. Nobody touched it. What happened?', 'كتبت تقرير في اللاب، ودوست Save، وروّحت. تاني يوم الصبح الملف مش موجود، ومحدش لمسه. إيه اللي حصل؟')}</${Box}>
          <${P} small=${true}>${X('The answer is in this chapter, with everything else from the four labs.', 'الإجابة جوه الفصل ده، ومعاها كل حاجة في اللابات الأربعة.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Sit at a computer</b> and do each thing as you read it.', '<b>اقعد على جهاز</b> وجرّب كل حاجة وإنت بتقراها.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are the usual mistakes.', '<b>خلّي بالك!</b> دي الغلطات المشهورة.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A fact that is not written in the lab files.', 'معلومة مش مكتوبة في ملفات اللاب.')}</span></div>
            <div className="row"><span className="hf-hand">${t('ours', 'مننا')}</span><span>${X('Our own example, not the labs\'.', 'مثال من عندنا، مش من اللابات.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Tap the page edges, swipe, or use the arrow keys.', 'اضغط على طرف الصفحة، أو اسحب، أو استخدم الأسهم.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">11</span><span className="t">${A ? html`الفصل 11<br/>اللابات` : html`Chapter eleven<br/>The labs`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Hands on the Keyboard', 'إيدك على الـ Keyboard')}</${H1}></div>
          <${Talk} who="dev">${X('I read the Excel lab three times. I still cannot write one formula.', 'أنا قريت لاب الـ Excel تلات مرات، ولسه مش عارف أكتب معادلة واحدة.')}</${Talk}>
          <${Talk} who="table" flip=${true}>${X('Because you <b>read</b> me. Type <code>=5+3</code> and press Enter. Now we are talking.', 'عشان إنت <b>قريتني</b> بس. اكتب <code>=5+3</code> ودوس Enter. كده بدأنا نتكلم.')}</${Talk}>
          <${Grow} />
          <${P}>${X('In this chapter: <b>Word</b>, then <b>PowerPoint</b>, then <b>Excel</b>, and finally <b>Excel formulas</b> up to the IF function.', 'في الفصل ده: الـ <b>Word</b>، وبعده الـ <b>PowerPoint</b>، وبعده الـ <b>Excel</b>، وفي الآخر <b>معادلات الـ Excel</b> لحد دالة الـ IF.')}</${P}>`),

        page(html`
          <${H1}>${t('Four labs, 10 marks', 'أربع لابات بـ 10 درجات')}</${H1}>
          <${TB} cols="auto 1fr" rows=${[[t('Lab', 'اللاب'), t('What is in it', 'فيه إيه')], ['Lab 1', 'Word'], ['Lab 2', 'PowerPoint'], ['Lab 3', 'Excel'], ['Lab 4', t('Excel formulas', 'معادلات الـ Excel')]]} head=${true} />
          <${P} small=${true}>${X('The text of the labs uses <b>Microsoft Office 2010</b>. Many screenshots are from newer or older versions, so a button can look a little different on your computer.', 'كلام اللابات مكتوب على <b>Microsoft Office 2010</b>. وصور كتير من نسخ أحدث أو أقدم، فممكن تلاقي زرار شكله مختلف شوية عندك.')}</${P}>
          <${Grow} />
          <${Box} kind="relax">${S('Not one of the past papers we have asks anything from the labs. They carry their own <b>10 marks</b> out of 100: attendance 5, midterm 20, <b>lab 10</b>, assignment 5, final 60. So practise here, and give your written revision time to the other chapters.', 'مفيش ولا امتحان من اللي معانا جاب سؤال من اللابات. ليها <b>10 درجات</b> لوحدها من الـ 100: الحضور 5، والميدتيرم 20، و <b>اللاب 10</b>، والـ assignment بـ 5، والفاينال 60. يعني اتدرب هنا، ووقت المذاكرة النظري خليه لباقي الفصول.')}</${Box}>`, t('The four labs', 'اللابات الأربعة')),

        page(html`
          <${H1}>${t('What is Word for?', 'الـ Word بيعمل إيه؟')}</${H1}>
          <${Def}>${X('<b>Word processing</b> is the use of computer software to <b>enter and edit text</b>.', 'الـ <b>word processing</b> هو استخدام software عشان <b>تكتب نص وتعدّل فيه</b>.<span class="ltr">"the use of computer software to enter and edit text"</span>')}</${Def}>
          <${P} small=${true}>${X('With it you easily create and edit letters, reports, and newsletters with pictures and graphics.', 'بتعمل بيه بسهولة جوابات وتقارير ونشرات فيها صور ورسومات.')}</${P}>
          <${P} small=${true}>${X('<b>Microsoft Word</b> creates and edits <b>personal and business documents</b>: letters, reports, invoices, emails and books.', 'برنامج <b>Microsoft Word</b> بيعمل ويعدّل <b>مستندات شخصية ومستندات شغل</b>: جوابات وتقارير وفواتير وإيميلات وكتب.')}</${P}>
          <${Grow} />
          <${Hand} red=${true}>${t('Word 2010 saves as .docx', html`الامتداد في Word 2010 هو <bdi dir="ltr">.docx</bdi>`)}</${Hand}>`, t('Word: the window', 'شاشة الـ Word')),

        page(html`
          <${H2}>${t('Five purposes', 'خمس استخدامات')}</${H2}>
          <${P} small=${true}>${X('Word can be used:', 'بتستخدم الـ Word عشان:')}</${P}>
          <${OL} items=${A ? ['تعمل <b>مستندات شغل</b> فيها صور ورسوم بيانية و diagrams.', '<b>تخزّن محتوى جاهز</b> وتستخدمه تاني، زي صفحة الغلاف والـ sidebars.', 'تعمل <b>جوابات وترويسات</b> (letterheads) شخصية أو للشغل.', '<b>تصمم مستندات</b> زي الـ CV وكروت الدعوة.', 'تعمل <b>مراسلات</b> من أول مذكرة مكتب بسيطة لحد النسخ القانونية والمراجع.'] : ['to create <b>business documents</b> having various graphics including pictures, charts, and diagrams', 'to <b>store and reuse readymade content</b> and formatted elements such as cover pages and sidebars', 'to create <b>letters and letterheads</b> for personal and business purpose', 'to <b>design different documents</b> such as resumes or invitation cards', 'to create a <b>range of correspondence</b> from a simple office memo to legal copies and reference documents']} />
          <${Grow} />
          <${Hand}>${t('Our memory line: business, reuse, letters, design, correspondence.', 'للحفظ من عندنا: شغل، تخزين، جوابات، تصميم، مراسلات.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Open it', 'افتحه')}</${H2}>
          <${P} small=${true}>${X('Starting Word (Windows, Office 2010):', 'تشغيل الـ Word على Windows في نسخة 2010:')}</${P}>
          <${OL} items=${A ? ['دوس على زرار <b>Start</b> في الـ taskbar.', 'اختار <b>All Programs</b>.', 'افتح فولدر Microsoft Office.', 'دوس على Microsoft Office Word 2010.'] : ['Click the <b>Start</b> button on the taskbar.', 'Click <b>All Programs</b> on the Start menu.', 'Click the Microsoft Office folder.', 'Click Microsoft Office Word 2010.']} />
          <${H3}>${t('The start screen', 'شاشة البداية')}</${H3}>
          <div dir="ltr"><${Two} a=${[t('Left', 'على الشمال'), t('<b>Recently opened files.</b> Click one to open it. Not listed? Click <b>Open Other Documents</b>.', '<span dir="rtl" style="display:block">الملفات اللي <b>فتحتها قريب</b>. مش لاقي ملفك؟ دوس <b>Open Other Documents</b>.</span>')]} b=${[t('Right', 'على اليمين'), t('<b>Templates:</b> preformatted documents.', '<span dir="rtl" style="display:block">الـ <b>templates</b>، يعني مستندات جاهزة ومتنسقة.</span>')]} /></div>
          <${Grow} />
          <${Talk} who="dev" think=${true}>${X('So a template is a document somebody already formatted for me.', 'يعني الـ template مستند حد نسّقه قبلي وأنا أملاه بس.')}</${Talk}>`),

        page(html`
          <${H1}>${t('The Ribbon runs the show', 'الـ Ribbon هو الكل في الكل')}</${H1}>
          <${P}>${X('The <b>Ribbon</b> provides access to <b>all functions</b>. Its <b>tabs</b> run along the top: Home, Insert, Design, Layout, References, ...', 'الـ <b>Ribbon</b> بيوصّلك <b>لكل الأوامر</b>. والـ <b>tabs</b> بتاعته فوق: Home و Insert و Design و Layout و References وغيرهم.')}</${P}>
          <${UL} items=${A ? ['تبويب <b>File</b> فيه الأساسيات: Save و New و Print.', 'الـ <b>scroll bar</b> على اليمين.', 'تحت خالص: الـ <b>status bar</b> وزراير الـ <b>views</b> والـ <b>zoom</b>.'] : ['The <b>File</b> tab is a menu of basic functions: Save, New, Print.', 'The <b>scroll bar</b> is on the right.', 'Along the bottom: the <b>status bar</b>, the <b>view buttons</b> and the <b>zoom</b>.']} />
          <${P} small=${true}>${X('Sometimes the Ribbon cannot display all the options. Then you need <b>drop down menus</b> and <b>dialog boxes</b>.', 'ساعات الـ Ribbon مش بيقدر يعرض كل الاختيارات، فبتحتاج <b>drop down menu</b> أو <b>dialog box</b>.')}</${P}>
          <${Grow} />
          <${Hand} arrow="up">${t('The small arrow in the corner of a group opens its dialog box ‡', 'السهم الصغير في ركن المجموعة بيفتح الـ dialog box بتاعها ‡')}</${Hand}>
          <${Box} kind="watch">${S('Zoom changes only how big the page <b>looks</b>. The font size and the printed page do not change ‡.', 'الـ zoom بيغيّر <b>شكل الصفحة على الشاشة</b> بس. حجم الخط والورقة المطبوعة زي ما هم ‡.')}</${Box}>
          <${Hand}>${t('Rulers: View tab, tick the Ruler checkbox. One across the top, one down the left.', 'المسطرة: من تبويب View علّم على Ruler. واحدة فوق وواحدة على الشمال.')}</${Hand}>`),

        page(html`<${Fig} name="is-lab-window" head=${t('Tap the parts of the window', 'اضغط على أجزاء الشاشة')} />`),

        page(html`
          <${H2}>${t('Who does what?', 'مين بيعمل إيه؟')}</${H2}>
          <${P} small=${true}>${X('Tap an element, then its function.', 'اضغط على الجزء، وبعدين على وظيفته.')}</${P}>
          <${Match} id="win" left=${['Ribbon', 'Quick Access Toolbar', 'Insertion point', 'Status bar', 'View buttons', 'Zoom slider']} right=${A ? ['بيوريك الكلام هيتكتب فين', 'فيه الأوامر متقسمة على tabs', 'بيكبّر ويصغّر المستند على الشاشة', 'فيه زراير الأوامر المشهورة', 'فيه معلومات عن المستند الحالي', 'بيغيّر طريقة العرض بسرعة'] : ['Shows where text will appear', 'Commands organized by tabs', 'Changes the size on-screen', 'Buttons for common commands', 'Information about the current document', 'Change views quickly']} answer=${[1, 3, 0, 4, 5, 2]} />`),

        page(html`
          <${H1}>${t('One document, five views', 'مستند واحد وخمس طرق عرض')}</${H1}>
          <${TB} cols="112px 1fr" rows=${A ? [['Print Layout', 'المستند زي ما هيطلع <b>مطبوع</b>'], ['Full Screen Reading', 'كلام سهل القراءة، و <b>الـ Ribbon مستخبي</b>'], ['Web Layout', 'بيقلّد شكله <b>كصفحة ويب</b>، والكلام والصور زي ما هيظهروا في المتصفح'], ['Outline', '<b>العناوين والنص كهيكل</b>، فتشوف الترتيب وتعيد تنظيمه بسهولة'], ['Draft', '<b>النص بس</b> من غير ترتيبه في الصفحة، و <b>الصور مش بتظهر</b>']] : [['Print Layout', 'How the document will look when it is <b>printed</b>'], ['Full Screen Reading', 'Text in a format that is easy to read; <b>hides the Ribbon</b>'], ['Web Layout', 'Simulates the document as a <b>Web page</b>; text and graphics appear as in a Web browser'], ['Outline', '<b>Headings and text in outline form</b>: see the structure and reorganize easily'], ['Draft', '<b>Only the text</b>, without its arrangement; <b>pictures do not appear</b>']]} />
          <${Grow} />
          <${Hand}>${t('paper, reading, browser, structure, text only', 'ورقة، قراءة، متصفح، هيكل، نص بس')}</${Hand}>
          <${Box} kind="watch">${S('A view changes how you <b>see</b> the document, not what is in it. The pictures hidden in Draft are still in the file ‡.', 'الـ view بيغيّر <b>طريقة العرض</b>، مش المحتوى. الصور اللي اختفت في الـ Draft لسه في الملف ‡.')}</${Box}>`, t('The five views', 'طرق العرض الخمسة')),

        page(html`<${Fig} name="is-lab-views" head=${t('The same trip, five times', 'نفس المستند خمس مرات')} />`),

        page(html`
          <${Box} kind="pencil" title=${t('Which view do you need?', 'محتاج أنهي view؟')}>${S('P Print Layout, F Full Screen Reading, W Web Layout, O Outline, D Draft. The situations are ours.', 'الحروف: P يعني Print Layout، و F يعني Full Screen Reading، و W يعني Web Layout، و O يعني Outline، و D يعني Draft. والمواقف من عندنا.')}</${Box}>
          <${Sort} id="views" bins=${[['P', 'Print Layout'], ['F', 'Full Screen Reading'], ['W', 'Web Layout'], ['O', 'Outline'], ['D', 'Draft']]} items=${A ? [['هتطبع، وعايز تشوف الورقة الأول', 0], ['عايز تنقل عنوان كامل مكان عنوان تاني', 3], ['عايز النص بس من غير صور', 4], ['المستند هيتعرض في المتصفح', 2], ['هتقرا 20 صفحة ومش عايز الـ Ribbon', 1]] : [['You will print; how does the paper look?', 0], ['You want to reorganize the headings', 3], ['You want the text without pictures', 4], ['It will be opened in a Web browser', 2], ['You will read 20 pages, no Ribbon please', 1]]} />`),

        page(html`
          <${H1}>${t('A new document', 'مستند جديد')}</${H1}>
          <${P}>${X('Click the <b>File</b> tab, then <b>New</b>: the templates appear. Need another one? Type descriptive text and click the <b>magnifying glass</b> to search the web.', 'دوس على <b>File</b> وبعدين <b>New</b>، هتظهر الـ templates. عايز غيرهم؟ اكتب وصف ودوس على <b>العدسة</b> عشان يدوّر على الإنترنت.')}</${P}>
          <${Talk} who="mic">${X('Nobody told me anything, so I <b>assumed</b> a font type, a font size, one inch margins and multiple line spacing.', 'محدش قالّي حاجة، فأنا <b>افترضت</b> نوع خط، وحجم، وهوامش 1 inch، ومسافة أسطر multiple.')}</${Talk}>
          <${Hand}>${t('(Word is speaking)', '(الـ Word هو اللي بيتكلم)')}</${Hand}>
          <${P} small=${true}>${X('When creating a new document, <b>Word makes a lot of assumptions</b>. They can all be controlled from the Ribbon.', 'لما تعمل مستند جديد <b>الـ Word بيفترض حاجات كتير</b>، وكلها تقدر تغيّرها من الـ Ribbon.')}</${P}>
          <${Grow} />
          <${Box} kind="brain">${S('Which of these four would you change first for a report?', 'لو بتكتب تقرير، هتغيّر أنهي واحدة من الأربعة الأول؟')}</${Box}>`, t('New, save, print', 'جديد وحفظ وطباعة')),

        page(html`
          <${H1}>${t('Save. But where?', 'احفظ. بس فين؟')}</${H1}>
          <${Talk} who="disk">${X('You saved on <b>me</b>, the lab computer. That is the default.', 'إنت حفظت <b>عندي أنا</b>، على جهاز اللاب. ده الافتراضي.')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${X('Great. See you tomorrow!', 'حلو. أشوفك بكرة!')}</${Talk}>
          <${Talk} who="disk">${X('Tomorrow I will not remember you. There is a <b>nightly refresh</b> on lab machines.', 'بكرة مش هفتكرك. أجهزة اللاب بيتعملها <b>refresh كل ليلة</b>.')}</${Talk}>
          <${P}>${X('That is the answer to page 1: the file was <b>erased</b>. Be careful where you put it, and save on your <b>flash drive</b>.', 'هي دي إجابة أول صفحة: الملف <b>اتمسح</b>. خد بالك بتحفظ فين، واحفظ على <b>الفلاشة</b> بتاعتك.')}</${P}>
          <${Grow} />
          <${P} small=${true}>${X('Word can also save the document as <b>pdf, txt, rtf, html</b>.', 'الـ Word بيحفظ كمان بصيغ تانية: <bdi dir="ltr"><b>pdf, txt, rtf, html</b></bdi>.')}</${P}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Six steps to a safe file', 'ست خطوات لملف في أمان')}>${S('Put the steps of saving in the lab in order.', 'رتّب خطوات الحفظ في اللاب.')}</${Box}>
          <${SaveGame} />`),
        page(html`
          <${H1}>${t('Print without wasting paper', 'اطبع من غير ما تضيّع ورق')}</${H1}>
          <${P}>${X('Click <b>File</b>, then <b>Print</b>. Always check the <b>print preview</b> first: it will save you a lot of paper.', 'دوس <b>File</b> وبعدين <b>Print</b>. وبص دايمًا على الـ <b>print preview</b> الأول، هيوفر عليك ورق كتير.')}</${P}>
          <${P} small=${true}>${X('You can choose:', 'تقدر تختار:')}</${P}>
          <${UL} items=${A ? ['كذا نسخة', '<b>الطابعة</b> (في اللاب لازم تحددها)', 'صفحات معينة، زي <code>1,4,6-9</code>', 'الورقة بالعرض (<b>landscape</b>)', 'مقاس الورق (legal أو envelope)', 'كذا صفحة في الورقة الواحدة'] : ['multiple copies', 'the <b>printer</b> (in the lab you must specify it)', 'specific pages, for example <code>1,4,6-9</code>', 'change to <b>landscape</b>', 'change paper size (legal, envelope)', 'multiple pages per sheet']} />
          <${Grow} />
          <${Hand} arrow="up">${t('The comma separates items. The dash is a range, both ends included.', 'الفاصلة بتفصل، والشرطة معناها من كذا لكذا والطرفين داخلين.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Be the printer', 'اعمل نفسك الطابعة')}</${H2}>
          <${PrintGame} />
          <${Grow} />
          <${Box} kind="relax">${S('Not sure? Count the items first (three here), then open the range: 6, 7, 8, 9 is four pages. 2 + 4 = 6.', 'مش متأكد؟ عدّ الحاجات اللي بين الفواصل (هنا تلاتة)، وبعدين افتح المدى: 6 و 7 و 8 و 9 يعني أربع صفحات. يبقى <bdi dir="ltr">2 + 4 = 6</bdi>.')}</${Box}>`),

        page(html`
          <${H1}>${t('Margins first', 'الهوامش الأول')}</${H1}>
          <${P}>${X('On the <b>Layout</b> ribbon (called Page Layout in Word 2010 ‡) click the <b>Margins</b> arrow. Pick predefined margins, or define your own with <b>Custom Margins</b>.', 'من <b>Layout</b> (اسمه Page Layout في نسخة 2010 ‡) دوس على سهم <b>Margins</b>. اختار هامش جاهز، أو اعمل واحد بتاعك من <b>Custom Margins</b>.')}</${P}>
          <${P} small=${true}>${X('It is best to specify margins <b>first</b>. In the <b>Page Setup</b> dialog the <b>Apply to</b> list offers:', 'الأحسن تحدد الهوامش <b>في الأول</b>. وفي شاشة <b>Page Setup</b> خانة <b>Apply to</b> فيها:')}</${P}>
          <${UL} items=${A ? ['المستند كله (whole document)', 'من النقطة دي ونازل (this point forward)', 'النص المتعلّم عليه (selected text)'] : ['whole document', 'this point forward', 'selected text']} />
          <${Grow} />
          <${Box} kind="watch">${S('The slide says margins can be specified for the entire document, <b>a paragraph</b>, or selected text. One paragraph alone is moved in or out with <b>indents</b>, not margins ‡.', 'السلايد بيقول إن الهوامش تنفع للمستند كله أو <b>لفقرة</b> أو لنص متعلّم عليه. لكن الفقرة الواحدة بتتحرك لجوّه وبرّه بالـ <b>indents</b>، مش بالهوامش ‡.')}</${Box}>`, t('Formatting in Word', 'التنسيق في الـ Word')),

        page(html`<${Fig} name="is-lab-margins" head=${t('Six ready-made margins', 'ستة هوامش جاهزة')} />`),

        page(html`
          <${H2}>${t('Lines and edges', 'السطور والأطراف')}</${H2}>
          <${P} small=${true}>${X('The <b>Paragraph</b> dialog box sets the spacing <b>Before</b> and <b>After</b> the paragraph (the example: 0 pt and 6 pt) and the <b>Line spacing</b> (the example: 1.5 lines). Then OK.', 'شاشة الـ <b>Paragraph</b> بتحدد المسافة <b>قبل</b> الفقرة و <b>بعدها</b> (في المثال <bdi dir="ltr">0 pt</bdi> و <bdi dir="ltr">6 pt</bdi>) و <b>المسافة بين السطور</b> (في المثال سطر ونص). وبعدين OK.')}</${P}>
          <${H3}>${t('Four alignments', 'أربع محاذاات')}</${H3}>
          <${Aligns} />
          <${UL} items=${A ? ['<b>الشمال</b> (left) هو الافتراضي.', 'الـ <b>justified</b> بيفرد السطر للناحيتين ‡.', 'أسهل طريقة: علّم على النص، ومن <b>Home</b> دوس على زراير مجموعة <b>Paragraph</b>.'] : ['<b>Left aligned</b> is the default.', '<b>Justified</b> spreads the line to both edges ‡.', 'Easiest way: select the text and, on the <b>Home</b> ribbon, click the <b>Paragraph</b> group\'s buttons.']} />
          <${Grow} />
          <${Hand}>${t('Look at any newspaper column: which alignment is it?', 'بص على أي عمود في جرنال: دي أنهي محاذاة؟')}</${Hand}>`),

        page(html`
          <${H2}>${t('Tabs: columns without a table', 'الـ tabs: أعمدة من غير جدول')}</${H2}>
          <${P} small=${true}>${X('Tabs are good for <b>aligning columnar info</b>. Types: left, right, center. <b>Default: a left tab every half inch.</b>', 'الـ tabs مفيدة عشان <b>ترص كلام في أعمدة</b>. أنواعها: شمال ويمين ووسط. <b>والافتراضي tab شمال كل نص inch.</b>')}</${P}>
          <${TabStops} />
          <${P} small=${true}>${X('Create them <b>before entering text</b>:', 'اعملها <b>قبل ما تكتب</b>:')}</${P}>
          <${OL} items=${A ? ['اختار النوع من الـ <b>tab alignment selector</b> على شمال المسطرة.', 'دوس <b>على المسطرة</b> في المكان اللي عايزه.'] : ['Select the tab type from the <b>tab alignment selector</b>, at the left end of the ruler.', 'Click <b>on the ruler</b> where you want it.']} />
          <${Grow} />
          <${Hand}>${t('Left: they start together. Center: centered on it. Right: they end together.', 'شمال: بيبدأوا سوا. وسط: متوسطين عليه. يمين: بيخلصوا سوا.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Leave the mouse alone', 'سيب الماوس في حاله')}</${H1}>
          <${TB} cols=${A ? '108px 1fr' : '118px 1fr'} rows=${[['Right arrow', t('Right one character', 'حرف لليمين')], ['Left arrow', t('Left one character', 'حرف للشمال')], ['Down arrow', t('To the next line', 'للسطر اللي بعده')], ['Up arrow', t('To the previous line', 'للسطر اللي قبله')], ['End', t('To the end of the line', 'لآخر السطر')], ['Home', t('To the beginning of the line', 'لأول السطر')], ['Page Down', t('To the next page', 'للصفحة اللي بعدها')], ['Page Up', t('To the previous page', 'للصفحة اللي قبلها')], ['Ctrl + right', t('To the beginning of the next word', 'لأول الكلمة اللي بعدها')], ['Ctrl + left', t('To the beginning of the previous word', 'لأول الكلمة اللي قبلها')], ['Ctrl + End', t('To the end of the document', 'لآخر المستند')], ['Ctrl + Home', t('To the beginning of the document', 'لأول المستند')]].map(r => [L(r[0]), r[1]])} />
          <${Grow} />
          <${Hand} red=${true}>${t('Ctrl makes the jump bigger: character to word, line to document.', 'زرار Ctrl بيكبّر النطة: من حرف لكلمة، ومن سطر لمستند.')}</${Hand}>`, t('Keyboard shortcuts', 'اختصارات الـ keyboard')),

        page(html`<${Fig} name="is-lab-keys" head=${t('Drive the insertion point', 'سوق مكان الكتابة')} />`),

        page(html`
          <${H2}>${t('Two quick ones', 'سؤالين على السريع')}</${H2}>
          <${P} small=${true}>${X('You are in the middle of a long document. Which keys take you to the beginning of the <b>document</b>?', 'إنت في نص مستند طويل. تدوس إيه عشان تروح لأول <b>المستند</b>؟')}</${P}>
          <${Reveal} id="r-home"><${Hand}>${t('Ctrl + Home. Home alone stops at the beginning of the line.', html`الإجابة <bdi dir="ltr">Ctrl + Home</bdi>. لأن Home لوحده بيقف عند أول السطر.`)}</${Hand}></${Reveal}>
          <${Gap} h=${8} />
          ${pq('p-draft', /In which Word view do pictures/)}`),

        page(html`
          <${H1}>${t('PowerPoint: the show', 'الـ PowerPoint: العرض')}</${H1}>
          <${Def}>${X('<b>PowerPoint</b> is a <b>closed source commercial presentation program</b> developed by Microsoft. It creates <b>dynamic slide presentations</b>, which can include animation, narration, images, videos, and much more.', 'برنامج <b>PowerPoint</b> هو <b>برنامج عروض تجاري مغلق المصدر</b> من Microsoft. بيعمل <b>عروض شرايح</b> فيها animation وتعليق صوتي وصور وفيديوهات وأكتر.<span class="ltr">"a closed source commercial presentation program developed by Microsoft"</span>')}</${Def}>
          <${P} small=${true}>${X('<b>The Ribbon</b> is the strip of buttons across the top of the main window. Everything the program offers is reached through it.', 'الـ <b>Ribbon</b> هو شريط الزراير اللي فوق في الشاشة الرئيسية، ومنه توصل لأي حاجة في البرنامج.')}</${P}>
          <${TB} cols="1fr 1.2fr 84px" head=${true} rows=${[[t('Task', 'المهمة'), t('Menu', 'القايمة'), t('Shortcut', 'الاختصار')], [t('New', 'عرض جديد'), 'File, New', 'Ctrl + N'], [t('Open', 'فتح عرض'), 'File, Open', 'Ctrl + O'], [t('Save with a new name', 'حفظ باسم جديد'), 'File, Save As', 'F12'], [t('Start the show', 'تشغيل العرض'), 'Slide Show', 'F5']].map((r, i) => i ? [r[0], L(r[1]), L(r[2])] : r)} />
          <${Grow} />
          <${Hand}>${t('N for New, O for Open. F5 runs, F12 saves as.', 'حرف N من New، وحرف O من Open. و F5 للتشغيل، و F12 للحفظ باسم.')}</${Hand}>`, 'PowerPoint'),

        page(html`
          <${H2}>${t('Build a slide', 'ابني شريحة')}</${H2}>
          <${H3}>${t('Add a slide', 'ضيف شريحة')}</${H3}>
          <${UL} items=${A ? ['من <b>Home</b> دوس على زرار <b>New Slide</b>.', 'أو دوس في الـ <b>slide pane</b> (الصور المصغرة على الشمال) واضغط <b>Enter</b>.'] : ['<b>Home</b> ribbon, <b>New Slide</b> button.', 'Or select the <b>slide pane</b> (the thumbnails on the left) and press <b>Enter</b>.']} />
          <${H3}>${t('Resize a picture', 'غيّر حجم الصورة')}</${H3}>
          <${P} small=${true}>${X('Click the picture: a <b>blue box</b> surrounds it. Drag the <b>corner dot</b> away from the center to make it larger, toward the center to make it smaller.', 'دوس على الصورة يظهر حواليها <b>مربع أزرق</b>. اسحب <b>نقطة الركن</b> بعيد عن النص تكبر، وناحية النص تصغر.')}</${P}>
          <${H3}>${t('Format fonts', 'نسّق الخط')}</${H3}>
          <${P} small=${true}>${X('<b>Home</b> ribbon: change the font size and style of the text.', 'من <b>Home</b> غيّر حجم الخط وشكله.')}</${P}>
          <${Grow} />
          <${Talk} who="cust">${X('Why is there an empty slide 9? I only pressed Enter!', 'ليه فيه شريحة 9 فاضية؟ أنا دوست Enter بس!')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('In the slide pane, Enter <b>adds a slide</b>.', 'جوه الـ slide pane زرار Enter <b>بيضيف شريحة</b>.')}</${Talk}>`),

        page(html`
          <${H2}>${t('Everything you add: Insert', 'أي حاجة بتضيفها: Insert')}</${H2}>
          <${TB} cols="84px 1fr" rows=${A ? [['Picture', 'من Insert اختار Picture، وهات الصورة من الفولدر، ودوس Insert في الشاشة'], ['Clip Art', 'من Insert اختار Clip Art، واكتب كلمة البحث في الـ pane اللي على اليمين، واختار الصورة'], ['Header and Footer', 'من Insert اختار Header and Footer. بتضيف منها التاريخ والوقت على الشريحة'], ['Hyperlink', 'من Insert افتح Links واختار Hyperlink، وانسخ لينك الموقع والصقه في خانة اللينك (مكتوب عليها Address في الصورة)'], ['Table', 'من Insert اختار Table، وحرّك الماوس على الرسمة لحد المقاس اللي عايزه'], ['Chart', 'من Insert اختار Chart، وبعدين Area أو Bar أو Line أو Pie أو غيرهم']] : [['Picture', 'Insert, Picture; locate the image file in its folder; select Insert in the dialog box'], ['Clip Art', 'Insert, Clip Art; enter search terms in the search pane on the right; select the image'], ['Header and Footer', 'Insert, Header and Footer; lets you add a date and time on the slide'], ['Hyperlink', 'Insert, Links, Hyperlink; copy and paste the link from the website into the link box (labelled Address in the screenshot)'], ['Table', 'Insert, Table; move the mouse over the table illustration to select the size'], ['Chart', 'Insert, Chart button; choose Area, Bar, Line, Pie and several others']]} />
          <${Grow} />
          <${Hand}>${t('The table in the screenshot is 3x5: 3 columns and 5 rows.', html`الجدول اللي في الصورة <bdi dir="ltr">3x5</bdi>: يعني 3 أعمدة و 5 صفوف.`)}</${Hand}>`),

        page(html`
          <${H2}>${t('Looks, moves, order', 'الشكل والحركة والترتيب')}</${H2}>
          <${Two} a=${[t('Theme', 'الـ theme'), t('<b>Design</b> ribbon: select a design theme from the Themes toolbar.', 'من تبويب <b>Design</b> اختار شكل من الـ Themes.')]} b=${[t('Transition', 'الـ transition'), t('<b>Transitions</b> ribbon: None, Cut, Fade, Push, Wipe, Split, ...', 'من تبويب <b>Transitions</b>: زي Cut و Fade و Push و Wipe و Split.')]} />
          <${Box} kind="watch">${S('A <b>transition</b> is the effect when moving from one slide to the next. An <b>animation</b> moves things inside a slide ‡.', 'الـ <b>transition</b> حركة الانتقال من شريحة للي بعدها. والـ <b>animation</b> بتحرّك حاجات جوه الشريحة نفسها ‡.')}</${Box}>
          <${H3}>${t('Rearrange slides', 'رتّب الشرايح')}</${H3}>
          <${UL} items=${A ? ['شريحة واحدة: دوس على الصورة المصغرة في العمود الشمال واسحبها لمكانها.', 'كذا شريحة <b>ورا بعض</b>: اضغط <b>Shift</b> وإنت بتختارهم، وبعدين اسحبهم.'] : ['One slide: click its thumbnail in the left column, then drag and drop it.', '<b>Consecutive</b> slides at one time: hold <b>Shift</b> as you select them, then drag and drop.']} />
          <${Grow} />
          <${Hand}>${t('Slides 4, 5 and 6 together? Shift.', 'عايز 4 و 5 و 6 سوا؟ يبقى Shift.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Show it, then print it', 'اعرضه وبعدين اطبعه')}</${H2}>
          <${P} small=${true}>${X('<b>Preview:</b> on the <b>Slide Show</b> ribbon choose where to begin: <b>From Beginning</b> or <b>From Current Slide</b>. The shortcut key is <b>F5</b>.', 'تشغيل العرض: من تبويب <b>Slide Show</b> اختار تبدأ منين: <b>From Beginning</b> أو <b>From Current Slide</b>. والاختصار <b>F5</b>.')}</${P}>
          <${Hand}>${t('F5 starts from the beginning, Shift + F5 from the current slide ‡', html`زرار F5 من الأول، و <bdi dir="ltr">Shift + F5</bdi> من الشريحة الحالية ‡`)}</${Hand}>
          <${Two} a=${['Slides', t('The <b>default</b> view.', 'العرض <b>الافتراضي</b>.')]} b=${['Outline', t('The second option: the show as <b>outline notes</b>.', 'الاختيار التاني: العرض <b>كنقط مكتوبة</b>.')]} />
          <${P} small=${true}>${X('<b>Print handouts:</b> File, then Print. Change the printer, select the number of copies, or print <b>handouts</b>: several slides on one page (4 in the screenshot).', 'الطباعة: من File اختار Print. غيّر الطابعة، وحدد عدد النسخ، أو اطبع <b>handouts</b>، يعني كذا شريحة في الورقة (في الصورة 4).')}</${P}>
          <${Grow} />
          <${Box} kind="brain">${S('Your talk has 24 slides. How many sheets do you need with 4 slides on a page?', 'عندك 24 شريحة. محتاج كام ورقة لو الورقة فيها 4 شرايح؟')}</${Box}>
          <${Reveal} id="r-hand"><${Hand}>${t('24 / 4 = 6 pages (our numbers)', html`<bdi dir="ltr">24 / 4 = 6</bdi> صفحات (الأرقام من عندنا)`)}</${Hand}></${Reveal}>`),

        page(html`
          <${H2}>${t('Which ribbon?', 'أنهي تبويب؟')}</${H2}>
          ${S('H Home, I Insert, D Design, T Transitions, S Slide Show.', 'الحروف: H يعني Home، و I يعني Insert، و D يعني Design، و T يعني Transitions، و S يعني Slide Show.')}
          <${Sort} id="ribbon" bins=${[['H', 'Home'], ['I', 'Insert'], ['D', 'Design'], ['T', 'Transitions'], ['S', 'Slide Show']]} items=${A ? [['تضيف شريحة جديدة', 0], ['تختار theme', 2], ['تضيف جدول', 1], ['تشغّل العرض من الأول', 4], ['تغيّر حجم الخط', 0], ['تختار Fade بين الشرايح', 3], ['تضيف hyperlink', 1]] : [['Add a new slide', 0], ['Choose a theme', 2], ['Add a table', 1], ['Start the show', 4], ['Change the font size', 0], ['Choose Fade', 3], ['Add a hyperlink', 1]]} />`),

        page(html`
          <${Dumb} qa=${A ? [
            ['طب أنا حفظت الملف، ليه أفتح الفلاشة تاني؟', 'عشان تتأكد إنه هناك فعلًا. ممكن يكون اتحفظ في المكان الافتراضي، وده بيتمسح بالليل.'],
            ['هو الـ Draft مسح الصور بتاعتي؟', 'لأ، هو مش بيعرضها بس. ارجع لـ Print Layout هتلاقيها ‡.'],
            ['ليه الـ Word ماسك 1 inch في الهوامش؟', 'ده افتراض من عنده، وهو نفسه الهامش اللي اسمه Normal. وتقدر تغيّره.'],
            ['الـ F12 والـ <bdi dir="ltr">Ctrl + N</bdi> زي بعض؟', 'لأ. الأول بيحفظ العرض باسم جديد، والتاني بيفتح عرض جديد خالص.']
          ] : [
            ['I clicked Save. Why open the flash drive again?', 'To verify that the document is there. It may have gone to the default place, and that one is erased at night.'],
            ['Did Draft view delete my pictures?', 'No. It only does not show them. Go back to Print Layout and they are there ‡.'],
            ['Why does Word use one inch margins?', 'It is one of its assumptions, and the same as the margin called Normal. You can change it.'],
            ['Are F12 and Ctrl + N the same?', 'No. F12 saves this show with a new name. Ctrl + N creates a new show.']
          ]} />`),

        page(html`
          <${H1}>${t('Excel: named cells', 'الـ Excel: شبكة ليها أسامي')}</${H1}>
          <${P} small=${true}>${X('Spreadsheets are displayed in a <b>grid layout</b>. <b>Column headings are letters, rows are numbers.</b> Click a letter to highlight its column.', 'الـ spreadsheet معروض كـ <b>شبكة</b>. <b>الأعمدة حروف والصفوف أرقام.</b> دوس على الحرف تعلّم على العمود كله.')}</${P}>
          <${Def}>${X('A <b>cell</b> is a letter combined with a number: column B with row 5 gives <b>B5</b>, letter first.', 'الـ <b>cell</b> اسمها حرف ومعاه رقم: العمود B مع الصف 5 يبقى <b>B5</b>. والحرف دايمًا الأول.')}</${Def}>
          <${CellGame} />
          <${Grow} />
          <${Hand}>${A ? html`<bdi dir="ltr">1,048,576</bdi> صف (<bdi dir="ltr">2<sup>20</sup></bdi> ‡) و <bdi dir="ltr">16,384</bdi> عمود (<bdi dir="ltr">2<sup>14</sup></bdi> ‡)` : html`1,048,576 rows (2<sup>20</sup> ‡) and 16,384 columns (2<sup>14</sup> ‡)`}</${Hand}>`, t('Excel: the sheet', 'شيت الـ Excel')),

        page(html`
          <${H2}>${t('Sheets and data', 'الشيتات والبيانات')}</${H2}>
          <${P} small=${true}>${X('<b>Manage worksheets:</b> insert, move, rename, delete. By default they are named <b>Sheet1, Sheet2 and Sheet3</b> (newer versions start with one sheet ‡).', 'إدارة الـ <b>worksheets</b>: تضيف، وتنقل، وتغيّر الاسم، وتمسح. والافتراضي تلاتة، من Sheet1 لـ Sheet3 (النسخ الأحدث بتبدأ بواحد ‡).')}</${P}>
          <${P} small=${true}>${X('<b>To rename:</b> right click on the sheet tab of Sheet1, then choose <b>Rename</b>.', 'عشان تغيّر الاسم: كليك يمين على اسم Sheet1 تحت، واختار <b>Rename</b>.')}</${P}>
          <${H3}>${t('Entering text and numbers', 'اكتب نص وأرقام')}</${H3}>
          <div className="hf-is11-sh hf-in" dir="ltr" style=${{ gridTemplateColumns: '34px 1fr 1fr 1fr' }}><span className="h"></span><span className="h">A</span><span className="h">B</span><span className="h">C</span>${['Numbers', '3', '6', '9', ''].map((v, j) => [html`<span key=${'h' + j} className="h">${j + 1}</span>`, html`<span key=${j} className=${j === 4 ? 'on' : ''}>${v}</span>`, html`<span key=${'b' + j}></span>`, html`<span key=${'c' + j}></span>`])}</div>
          <${P} small=${true}>${X('Type Numbers in A1 and hit <b>Enter</b>: the active cell moves <b>down</b> one, to A2. Type 3, hit Enter, and so on. After the 9 the active cell is <b>A5</b>.', 'اكتب Numbers في A1 ودوس <b>Enter</b>: الخلية النشطة بتنزل <b>لتحت</b> على A2. اكتب 3 ودوس Enter، وهكذا. بعد الـ 9 هتبقى واقف على <b>A5</b>.')}</${P}>
          <${Grow} />
          <${Hand} arrow="up">${t('Enter = one cell down', 'زرار Enter ينزّلك خلية لتحت')}</${Hand}>`),

        page(html`
          <${H2}>${t('Same number, other clothes', 'نفس الرقم بلبس تاني')}</${H2}>
          <${P} small=${true}>${X('Data types: <b>text</b> and <b>numbers</b>. A <b>number format</b> distinguishes between types of numbers, like <b>currency, percentages, or dates</b>:', 'أنواع البيانات: <b>نص</b> و <b>أرقام</b>. والـ <b>number format</b> بيفرّق بين أنواع الأرقام، زي <b>الفلوس والنسبة المئوية والتاريخ</b>:')}</${P}>
          <${OL} items=${A ? ['علّم على الخلايا.', 'من <b>Home</b> دوس على السهم في خانة <b>General</b>.', 'اختار الشكل.'] : ['Select the cells.', 'Click the <b>Home</b> tab, then the arrow in the <b>General</b> box.', 'Pick a number format.']} />
          <${Talk} who="bug">${X('You show me 80%. So you store 80?', 'إنت بتوريني 80%. يعني مخزّن 80؟')}</${Talk}>
          <${Talk} who="mem" flip=${true}>${X('No. I store <b>0.8</b> ‡. The format changes only how it <b>looks</b>.', 'لأ. أنا مخزّن <b>0.8</b> ‡. الـ format بيغيّر <b>الشكل</b> بس.')}</${Talk}>
          <${Grow} />
          <${Box} kind="brain">${S('A cell shows 80%. Another cell multiplies it by 200. What is the result? (our numbers)', 'خلية ظاهر فيها 80%، وخلية تانية بتضربها في 200. الناتج كام؟ (أرقام من عندنا)')}</${Box}>
          <${Reveal} id="r-pct"><${Hand}>${t('0.8 x 200 = 160', html`<bdi dir="ltr">0.8 x 200 = 160</bdi>`)}</${Hand}></${Reveal}>`),

        page(html`
          <${H2}>${t('My Chocolate Addiction', 'مثال الشوكولاتة')}</${H2}>
          <${P} small=${true}>${X('That is the title of the lab\'s <b>AutoFill</b> example. Type Monday in <b>B3</b>. At the <b>bottom right corner</b> of the cell the cursor becomes a <b>black cross</b>: hold the left mouse button, drag to <b>H3</b>, let go.', 'ده مثال اللاب على الـ <b>AutoFill</b>. اكتب Monday في <b>B3</b>. عند <b>الركن اللي تحت على اليمين</b> الماوس بيبقى <b>علامة زائد سودا</b>: دوس بالزرار الشمال واسحب لحد <b>H3</b> وسيب.')}</${P}>
          <${FillGame} />
          <${Grow} />
          <${P} small=${true}>${X('The same slide names two more helpers. <b>Auto complete</b> offers to finish a word you already typed in that column ‡. <b>Auto correct</b> fixes common typing mistakes ‡.', 'نفس السلايد فيه مساعدين كمان. الـ <b>auto complete</b> بيقترح يكمّل كلمة كتبتها قبل كده في نفس العمود ‡. والـ <b>auto correct</b> بيصلّح غلطات الكتابة المشهورة ‡.')}</${P}>`),

        page(html`
          <${H2}>${t('Where is that button?', 'الزرار ده فين؟')}</${H2}>
          <${P} small=${true}>${X('Inside the cell: mostly the <b>Alignment</b> group on <b>Home</b>.', 'شكل الكلام جوه الخلية: أغلبه في مجموعة <b>Alignment</b> من تبويب <b>Home</b>.')}</${P}>
          <${TB} cols="118px 1fr" rows=${[[t('Center a number', 'رقم في النص'), 'Home, Alignment group'], [t('Font color', 'لون الخط'), 'Home, Font group'], [t('Merge cells', 'دمج خلايا'), 'Home, Alignment, Merge and Center'], [t('Rotate text', 'لف الكلام'), 'Home, Alignment, Orientation, then the option'], [t('Long text on several lines', 'كلام طويل على كذا سطر'), 'Home, Alignment, Wrap Text'], [t('Justify', 'فرد الكلام (Justify)'), 'Alignment tab, box under Horizontal, Justify']].map(r => [r[0], L(r[1])])} />
          <${P} small=${true}>${X('The same group also has <b>Top Align</b> and <b>Align Text Left</b>.', 'ونفس المجموعة فيها كمان <b>Top Align</b> و <b>Align Text Left</b>.')}</${P}>
          <${Grow} />
          <${Box} kind="watch">${S("Merging keeps only the <b>upper left</b> cell's content ‡.", 'الدمج بيسيب محتوى <b>أول خلية فوق على الشمال</b> بس ‡.')}</${Box}>`, t('Excel: formatting', 'التنسيق في الـ Excel')),

        page(html`
          <${H2}>${t('Rows, columns, and the rest', 'الصفوف والأعمدة والباقي')}</${H2}>
          <${TB} cols="118px 1fr" rows=${[[t('Column width to fit', 'عرض العمود على قد الكلام'), 'Home, Cells, Format, Cell Size, AutoFit Column Width'], [t('Row height to fit', 'ارتفاع الصف على قد الكلام'), 'Select the rows; Home, Cells, Format, Cell Size, AutoFit Row Height'], [t('Insert rows', 'إضافة صفوف'), 'Home, Cells, Insert, Insert Sheet Rows'], [t('Delete', 'مسح'), 'Home, Cells, Delete: Delete Cells or Delete Sheet Rows'], [t('Sort, Filter', 'ترتيب وفلترة'), 'Data tab, Sort &amp; Filter panel'], [t('Conditional formatting', 'تنسيق بشرط'), 'Home, Styles group']].map(r => [r[0], L(r[1])])} />
          <${Grow} />
          <${Hand}>${t('Sizes, inserting, deleting: the Cells group.', 'المقاسات والإضافة والمسح: كله في مجموعة Cells.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Delete, sort, filter', 'مسح وترتيب وفلترة')}</${H2}>
          <${P} small=${true}>${X('<b>Delete cells:</b> a dialog box asks what to do:', 'لما <b>تمسح خلايا</b> بتظهر شاشة تسألك:')}</${P}>
          <${UL} items=${['Shift cells left', 'Shift cells up', 'Entire row', 'Entire column'].map((x, i) => A ? ['حرّك الباقي شمال', 'حرّك الباقي لفوق', 'امسح الصف كله', 'امسح العمود كله'][i] + ' (<bdi dir="ltr">' + x + '</bdi>)' : x)} />
          <${P} small=${true}>${X('<b>Delete rows or columns:</b> the others shift <b>up</b> or to the <b>left</b> automatically.', 'لما تمسح <b>صف أو عمود</b>، الباقي بيتحرك لوحده <b>لفوق</b> أو <b>للشمال</b>.')}</${P}>
          <${TB} cols="58px 1fr" rows=${[['Sort', t('Puts the rows <b>in order</b>. The dialog: Sort by a column, Sort On values, Order A to Z, and the box My data has headers.', 'بيحط الصفوف <b>بالترتيب</b>. بتختار العمود، والقيم، والترتيب من A لـ Z، وتعلّم على My data has headers لو أول صف عناوين.')], ['Filter', t('Shows only the rows that <b>match</b> and hides the others ‡.', 'بيظهر الصفوف <b>المطلوبة</b> بس، ويخبّي الباقي ‡.')]]} />
          <${Grow} />
          <${Hand}>${t('Sort moves rows. Filter hides rows.', 'الـ Sort بيحرّك الصفوف. الـ Filter بيخبّيها.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Cells that blush', 'خلايا بتحمرّ لوحدها')}</${H2}>
          <${Def}>${X('<b>Conditional formatting</b> changes a cell\'s look when its value <b>meets a rule</b>.', 'الـ <b>conditional formatting</b> بيغيّر شكل الخلية لما قيمتها <b>تحقق شرط</b>.')}</${Def}>
          <${P} small=${true}>${X('The lab uses: <b>Colour Scales</b>, More Rules; <b>Clear Rules</b>, From Entire Sheet (removes the rules); and <b>Format only cells that contain</b>.', 'اللاب استخدم: <b>Colour Scales</b> وجواها More Rules، و <b>Clear Rules</b> ومنها From Entire Sheet (بتشيل القواعد)، و <b>Format only cells that contain</b>.')}</${P}>
          <${P} small=${true}>${X('Lab example, colour the values <b>less than 50</b>:', 'مثال اللاب، لوّن القيم <b>الأقل من 50</b>:')}</${P}>
          <${OL} items=${A ? ['افتح New Formatting Rule واختار <b>Format only cells that contain</b>.', 'حدد Cell Value، وبعدها <b>less than</b>، واكتب <b>50</b>.', 'دوس على زرار <b>Format</b>.', 'من تبويب <b>Fill</b> اختار اللون.', 'دوس OK.'] : ['New Formatting Rule, <b>Format only cells that contain</b>.', 'Cell Value, <b>less than</b>, <b>50</b>.', 'Click the <b>Format</b> button.', 'Open the <b>Fill</b> tab and choose a colour.', 'OK.']} />
          <${Grow} />
          <${Box} kind="watch">${S('The slide\'s text says less than 50, but its <b>picture</b> uses between 0 and 50. Not the same! Turn the page ‡.', 'كلام السلايد بيقول أقل من 50، لكن <b>الصورة</b> فيها between من 0 لـ 50. مش زي بعض! اقلب الصفحة ‡.')}</${Box}>`),

        page(html`<${Fig} name="is-lab-condfmt" head=${t('Who gets coloured at exactly 50?', 'الـ 50 بالظبط هتتلوّن في أنهي واحدة؟')} />`),

        page(html`
          <${H1}>${t('Three things a cell can hold', 'الخلية بيبقى فيها واحد من تلاتة')}</${H1}>
          <${TB} cols="82px 1fr" rows=${[['Label', t('Anything that is <b>just text</b>, with no numerical value: Name, Wage, Days', 'أي <b>نص</b> ملوش قيمة رقمية: زي Name و Wage و Days')], ['Constant', t('Any <b>number</b>: 5, 3.75, -7.4', 'أي <b>رقم</b>: زي <bdi dir="ltr">5</bdi> أو <bdi dir="ltr">3.75</bdi> أو <bdi dir="ltr">-7.4</bdi>')], ['Formula', t('A <b>math equation</b> used to calculate: <code>=5+3</code>, <code>=8*5+3</code>', '<b>معادلة</b> بتحسب: زي <code>=5+3</code> و <code>=8*5+3</code>')]]} />
          <${Def}>${X('A formula must have an <b>equals sign (=) as the first character</b>. It tells Excel that the contents of the cell is a formula.', 'المعادلة لازم <b>أول حرف فيها يبقى علامة يساوي</b>. هي اللي بتقول للـ Excel إن اللي في الخلية معادلة.')}</${Def}>
          <${Code} lines=${[['5+3', t('  shows 5+3', '  → 5+3')], ['=5+3', t('  shows 8', '  → 8')], ['=8*5+3', t('  shows 43', '  → 43')]]} />
          <${Grow} />
          <${Hand} red=${true} arrow="up">${t('No = sign, no calculation: just text.', 'من غير علامة يساوي مفيش حساب: كلام وبس.')}</${Hand}>`, t('Excel formulas', 'معادلات الـ Excel')),

        page(html`
          <${Box} kind="pencil" title=${t('Label, constant or formula?', 'نص ولا رقم ولا معادلة؟')}>${S('L Label, C Constant, F Formula.', 'الحروف: L يعني Label، و C يعني Constant، و F يعني Formula.')}</${Box}>
          <${Sort} id="types" bins=${[['L', 'Label'], ['C', 'Constant'], ['F', 'Formula']]} items=${[['<code>Wage</code>', 0], ['<code>3.75</code>', 1], ['<code>=5+3</code>', 2], ['<code>8*5+3</code>', 0], ['<code>-7.4</code>', 1], ['<code>=a1*b1</code>', 2], ['<code>Days</code>', 0]]} />
          <${Grow} />
          <${Hand}>${t('Careful with 8*5+3. What is missing?', 'خد بالك من السطر الرابع. ناقصه إيه؟')}</${Hand}>`),

        page(html`
          <${H2}>${t('Numbers inside, or addresses?', 'أرقام ولا عناوين؟')}</${H2}>
          <${P} small=${true}>${X('A formula can use explicit (literal) values, cell references, or both:', 'المعادلة ممكن تستخدم أرقام مكتوبة، أو عناوين خلايا، أو الاتنين:')}</${P}>
          <${TB} cols="1fr 1.3fr" rows=${[[t('Only references', 'عناوين بس'), '<code>=a1*b1</code>'], [t('Only values', 'أرقام بس'), t('<code>=100/27</code> (about 3.7037)', 'المعادلة <code>=100/27</code> تطلع حوالي 3.7037')], [t('Both', 'الاتنين'), t('<code>=a1/100</code> (A1 = 5 gives 0.05)', 'المعادلة <code>=a1/100</code> تطلع 0.05 لو A1 فيها 5')]]} />
          <${P} small=${true}>${X('Capital or small letters make no difference ‡. And why references? When A1 changes, every formula that refers to it <b>recalculates by itself</b> ‡.', 'حروف كبيرة أو صغيرة مش فارقة ‡. وليه نكتب عنوان؟ لأن لو A1 اتغيّرت، كل معادلة بتستخدمها <b>بتتحسب من جديد لوحدها</b> ‡.')}</${P}>
          <${H3}>${t('With A1 = 5 and B1 = 5', html`لو <bdi dir="ltr">A1 = 5</bdi> و <bdi dir="ltr">B1 = 5</bdi>`)}</${H3}>
          <${TB} cols="1fr 50px 1fr 60px" head=${true} rows=${[[t('Operation', 'العملية'), t('Symbol', 'الرمز'), t('Formula', 'المعادلة'), t('Answer', 'الناتج')], [t('Multiply', 'ضرب'), '*', '<code>=A1*B1</code>', '25'], [t('Divide', 'قسمة'), '/', '<code>=A1/B1</code>', '1'], [t('Add', 'جمع'), '+', '<code>=A1+B1</code>', '10'], [t('Subtract', 'طرح'), '-', '<code>=A1-B1</code>', '0']]} />
          <${Grow} />
          `),

        page(html`<${Fig} name="is-lab-formula" head=${t('Type it. What does Excel show?', 'اكتبها. الـ Excel هيعرض إيه؟')} />`),

        page(html`
          <${H2}>${t('Who goes first?', 'مين الأول؟')}</${H2}>
          <${P} small=${true}>${X('Order of operations ‡: <b>brackets</b> first, then <b>* and /</b>, then <b>+ and -</b>.', 'ترتيب العمليات ‡: <b>الأقواس</b> الأول، وبعدين <b>الضرب والقسمة</b>، وبعدين <b>الجمع والطرح</b>.')}</${P}>
          <${Code} lines=${[['=2+3*4', '  → 2+12 → 14'], ['=(2+3)*4', '  → 5*4 → 20']]} />
          <${P} small=${true}>${X('Your turn, with A1 = 12 and B1 = 4: what do <code>=A1+B1/2</code> and <code>=(A1+B1)/2</code> give?', 'دورك: لو A1 فيها 12 و B1 فيها 4، احسب <code>=A1+B1/2</code> و <code>=(A1+B1)/2</code>.')}</${P}>
          <${Reveal} id="r-ord"><${Code} lines=${[['=A1+B1/2', '  → 12+2 → 14'], ['=(A1+B1)/2', '  → 16/2 → 8']]} /></${Reveal}>
          <${Grow} />
          <${Hand}>${t('No brackets? Look for * and / before anything else.', 'مفيش أقواس؟ دوّر على الضرب والقسمة الأول.')}</${Hand}>`),

        page(html`${mq('l-div', /which formula gives the answer 1/)}
          <${Grow} />
          <${Hand}>${t('Four symbols: * multiply, / divide, + add, - subtract.', 'العلامات أربعة: النجمة ضرب، والشرطة المايلة قسمة، ومعاهم الجمع والطرح.')}</${Hand}>`),
        page(html`
          <${H1}>${t('Copy me, and I move', 'انسخني وأنا أتحرك')}</${H1}>
          <${Def}>${X('By default, all cell references are <b>relative references</b>. When copied across multiple cells, they <b>change based on the relative position</b> of rows and columns.', 'الافتراضي إن كل العناوين <b>relative references</b>. لما تتنسخ على كذا خلية، <b>بتتغير حسب المكان النسبي</b> للصفوف والأعمدة.')}</${Def}>
          <${Code} lines=${['row 1:  =A1+B1', 'row 2:  =A2+B2']} />
          <${P} small=${true}>${X('Convenient whenever you need to <b>repeat the same calculation</b> across multiple rows or columns.', 'مفيدة كل ما تحتاج <b>تكرر نفس الحسبة</b> على صفوف أو أعمدة كتير.')}</${P}>
          <${Def}>${X('<b>Absolute references</b> do <b>not</b> change when copied or filled. Use one to keep referring to the <b>same cell</b>. It is marked by the <b>dollar sign ($)</b>.', 'الـ <b>absolute references</b> <b>مش</b> بتتغير لما تنسخ أو تسحب. استخدمها عشان تفضل تشاور على <b>نفس الخلية</b>. وعلامتها <b>الدولار</b>.')}</${Def}>
          <${Grow} />
          <${Hand}>${t('Relative: "the cell on my left". Absolute: "the cell at this address". (Our words.)', 'الـ relative: "الخلية اللي على شمالي". الـ absolute: "الخلية اللي في العنوان ده". (كلام من عندنا)')}</${Hand}>`, t('Relative and absolute', 'العناوين النسبية والثابتة')),

        page(html`
          <${H2}>${t('Read the dollar', 'اقرا الدولار')}</${H2}>
          <${P}>${X('The $ locks what comes right <b>after</b> it.', 'الدولار بيثبّت اللي <b>بعده على طول</b>.')}</${P}>
          <${TB} cols="74px 1fr" head=${true} rows=${[[t('Written', 'مكتوب'), t('What happens when copied', 'بيحصل إيه لما يتنسخ')], ['<code>A2</code>', t('The column and the row can both change (relative)', 'العمود والصف ممكن يتغيروا (relative)')], ['<code>$A$2</code>', t('The column and the row do not change', 'لا العمود ولا الصف بيتغير')], ['<code>A$2</code>', t('The row does not change', 'الصف ثابت')], ['<code>$A2</code>', t('The column does not change', 'العمود ثابت')]]} />
          <${P} small=${true}>${X('In <code>A$2</code> it stands before the 2, so the <b>row</b> is locked. In <code>$A2</code> it stands before the A, so the <b>column</b> is locked.', 'في <code>A$2</code> هو قبل الـ 2، يبقى <b>الصف</b> ثابت. وفي <code>$A2</code> هو قبل الـ A، يبقى <b>العمود</b> ثابت.')}</${P}>
          <${Grow} />
          <${Box} kind="brain">${S('You want every copy to read row 1, but the column may move. Where do you put the $?', 'عايز كل النسخ تقرا من الصف 1، والعمود يتحرك عادي. تحط الدولار فين؟')}</${Box}>
          <${Reveal} id="r-dol"><${Hand}>${t('Before the row number: A$1', html`قبل رقم الصف: <bdi dir="ltr">A$1</bdi>`)}</${Hand}></${Reveal}>`),

        page(html`<${Fig} name="is-lab-copy" head=${t('Fill nine cells and watch the letters', 'املا تسع خلايا وراقب الحروف والأرقام')} />`),

        page(html`
          <${Fireside} sub=${t("Tonight's talk: A1 meets $A$1 (the chat is ours, the facts are the lab's)", html`كلام الليلة: <bdi dir="ltr">A1</bdi> قصاد <bdi dir="ltr">$A$1</bdi> (الحوار من عندنا، والمعلومات من اللاب)`)} />
          <${Chat} names=${['Relative', 'Absolute']} lines=${A ? [
            [0, 'أنا <b>الافتراضي</b>. محدش محتاج يكتب معايا أي علامة.'], [1, 'وأنا معايا <b>علامة الدولار</b>، عشان الناس تعرف إني مش بتحرك.'],
            [0, 'اكتبني مرة، واسحبني على 100 صف، وكل صف يحسب <b>بتاعه</b>.'], [1, 'ولو الـ 100 صف محتاجين <b>نفس</b> نسبة الضريبة؟'],
            [0, 'ساعتها هتحرك وأقرا خلايا فاضية...'], [1, 'عشان كده بيكتبونا <b>سوا</b> في نفس المعادلة.']
          ] : [
            [0, 'I am the <b>default</b>. Nobody has to type a special sign for me.'], [1, 'I carry the <b>dollar sign</b>, so everybody knows I do not move.'],
            [0, 'Write me once, fill me down 100 rows, and each row calculates with <b>its own</b> cells.'], [1, 'And when all 100 rows need the <b>same</b> tax rate?'],
            [0, 'Then I walk away and read empty cells...'], [1, 'That is why they write us <b>together</b> in one formula.']
          ]} />
          <${Grow} />
          <${Hand}><bdi dir="ltr">=B2*$E$1</bdi></${Hand}>`),

        page(html`<${Fig} name="is-lab-tax" head=${t('The tax example (our numbers)', 'مثال الضريبة (أرقام من عندنا)')} />`),

        page(html`
          <${H2}>${t('One dollar each', 'دولار لكل واحد')}</${H2}>
          <${P} small=${true}>${X('Ours: <code>=A$1+$B1</code> is in C1. You copy it to <b>D3</b>: one column right, two rows down. What does it become?', 'من عندنا: المعادلة <code>=A$1+$B1</code> في C1، ونسختها لـ <b>D3</b>: عمود يمين وصفين لتحت. هتبقى إيه؟')}</${P}>
          <${Reveal} id="r-mix"><${TB} cols="70px 1fr" rows=${[['<code>A$1</code>', t('column moves to B, row stays 1', 'العمود بقى B، والصف ثابت 1')], ['<code>$B1</code>', t('column stays B, row becomes 3', 'العمود ثابت B، والصف بقى 3')], [t('Result', 'الناتج'), '<code>=B$1+$B3</code>']]} /></${Reveal}>
          <${Grow} />
          ${mq('l-copy', /from row 1 to row 2/)}`),

        page(html`
          <${H1}>${t('Functions: formulas already made', 'الـ functions: معادلات جاهزة')}</${H1}>
          <${P} small=${true}>${X('A <b>formula</b> is an expression which calculates the value of a cell. <b>Functions</b> are <b>predefined formulas</b>, already available in Excel.', 'الـ <b>formula</b> تعبير بيحسب قيمة الخلية. والـ <b>functions</b> <b>معادلات جاهزة</b> موجودة في الـ Excel أصلًا.')}</${P}>
          <${P} small=${true}>${X('<b>A1:A8</b> is a range: all the cells from A1 to A8. In the lab they hold 9, 7, 6, 7, 8, 4, 3, 9.', 'المدى <bdi dir="ltr"><b>A1:A8</b></bdi> يعني كل الخلايا من A1 لحد A8. في اللاب فيهم <bdi dir="ltr">9, 7, 6, 7, 8, 4, 3, 9</bdi>.')}</${P}>
          <${TB} cols="1.35fr 1.2fr 56px" head=${true} rows=${[['Function', t('Returns', 'بترجع'), t('Result', 'الناتج')], ['=SUM(A1:A8)', t('the total', 'المجموع'), '53'], ['=AVERAGE(A1:A8)', t('the arithmetic mean', 'المتوسط'), '6.625'], ['=COUNT(A1:A8)', t('how many cells contain numbers', 'عدد الخلايا اللي فيها أرقام'), '8'], ['=MAX(A1:A8)', t('the maximum number', 'أكبر رقم'), '9'], ['=MIN(A1:A8)', t('the minimum number', 'أصغر رقم'), '3']].map((r, i) => i ? [L(r[0]), r[1], r[2]] : r)} />
          <${Grow} />
          <${Hand}>${t('53 / 8 = 6.625, so AVERAGE is SUM divided by COUNT.', html`<bdi dir="ltr">53 / 8 = 6.625</bdi> يعني المتوسط هو SUM على COUNT.`)}</${Hand}>`, t('Functions', 'الدوال (functions)')),

        page(html`<${Fig} name="is-lab-functions" head=${t('Switch the function, change the cells', 'بدّل الـ function وغيّر الخلايا')} />`),

        page(html`
          <${H2}>${t('Two ways to enter one', 'طريقتين تدخّل بيهم function')}</${H2}>
          <${H3}>${t('Way 1: the fx button', html`الأولى: زرار <bdi dir="ltr">fx</bdi>`)}</${H3}>
          <${OL} items=${A ? ['دوس <b>fx</b> جنب شريط المعادلة (اللاب بيسميه Formula Wizard).', 'تظهر شاشة <b>Insert Function</b>: اختار AVERAGE ودوس OK.', 'في <b>Function Arguments</b> اكتب <bdi dir="ltr">A1:A8</bdi> في خانة Number1. الناتج بيبان قبل ما تدوس OK.'] : ['Click <b>fx</b> next to the formula bar (the lab calls it the Formula Wizard).', 'The <b>Insert Function</b> dialogue box appears: choose AVERAGE, click OK.', 'In <b>Function Arguments</b> type A1:A8 in Number1. The box shows the result before you click OK.']} />
          <${H3}>${t('Way 2: the Ribbon', 'التانية: الـ Ribbon')}</${H3}>
          <${OL} items=${A ? ['دوس على خلية الناتج.', 'افتح <b>Formulas</b>، هتلاقي <b>Function Library</b> متقسمة أنواع.', 'الأسهل: السهم اللي تحت <b>AutoSum</b>، وفيه Sum و Average و Count Numbers و Max و Min.'] : ['Click the cell for the answer.', 'Click <b>Formulas</b> and find the <b>Function Library</b> panel, split into categories.', 'Easiest: the down arrow on <b>AutoSum</b>: Sum, Average, Count Numbers, Max, Min.']} />
          <${Grow} />
          <${Hand}>${t("The slide's text answers in B9, its pictures in A9. Both work: the range is typed inside ‡.", 'كلام السلايد بيحط الناتج في B9 والصور في A9. الاتنين شغالين، لأن المدى مكتوب جوه ‡.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Somebody was absent', 'فيه حد كان غايب')}</${H2}>
          <${P} small=${true}>${X('A1:A4 holds 10, absent, 20, 30. SUM, AVERAGE and COUNT <b>skip text and empty cells</b> ‡:', 'الخلايا <bdi dir="ltr">A1:A4</bdi> فيها 10 وكلمة absent و 20 و 30. الـ SUM والـ AVERAGE والـ COUNT <b>مش بيحسبوا النص ولا الخلايا الفاضية</b> ‡:')}</${P}>
          <${TB} cols="1fr 1.6fr" rows=${[['COUNT', '<b>3</b>'], ['SUM', '10 + 20 + 30 = <b>60</b>'], ['AVERAGE', '60 / 3 = <b>20</b>']].map(r => [r[0], L(r[1])])} />
          <${Hand} red=${true}>${t('Not 60 / 4 = 15!', html`مش <bdi dir="ltr">60 / 4 = 15</bdi>`)}</${Hand}>
          <${Grow} />
          <${Box} kind="brain">${S('Which is fairer to the class average: to skip the absent student, or to count a zero?', 'أنهي أعدل لمتوسط الفصل: نسيب الغايب بره الحساب، ولا نحسبه بصفر؟')}</${Box}>`),

        page(html`${mq('l-avg', /What is the result of =AVERAGE/)}
          <${Grow} />
          <${Hand}>${t('Add first, then divide by how many.', 'اجمع الأول، وبعدين اقسم على العدد.')}</${Hand}>`),

        page(html`
          <${H1}>${t('TRUE or FALSE?', html`<bdi dir="ltr">TRUE</bdi> ولا <bdi dir="ltr">FALSE</bdi>؟`)}</${H1}>
          <${P} small=${true}>${X('<b>Boolean logic</b> allows us to understand if a statement is true or false. Type a logical expression as a formula and Excel returns <b>TRUE</b> or <b>FALSE</b>.', 'الـ <b>Boolean logic</b> بيعرّفنا الجملة صح ولا غلط. اكتب مقارنة كمعادلة، والـ Excel يرد عليك <b>TRUE</b> أو <b>FALSE</b>.')}</${P}>
          <${P} small=${true}>${X('<code>=A1=B1</code> is TRUE if the two cells contain the <b>same value</b>. The first = starts the formula, the second = is the comparison.', 'المعادلة <code>=A1=B1</code> تطلع TRUE لو الخليتين فيهم <b>نفس القيمة</b>. علامة يساوي الأولى بتبدأ المعادلة، والتانية هي المقارنة.')}</${P}>
          <${TB} cols="1.1fr 1.3fr 70px" head=${true} rows=${[[t('Expression', 'المقارنة'), t('Formula', 'المعادلة'), t('Result', 'الناتج')], ['2=2', '<code>=(2=2)</code>', 'TRUE'], ['1&gt;0', '<code>=(1&gt;0)</code>', 'TRUE'], ['"a"="b"', '<code>=("a"="b")</code>', 'FALSE'], ['(1+1)=(2+1)', '<code>=(1+1)=(2+1)</code>', 'FALSE'], ['(1+1)=(3-1)', '<code>=(1+1)=(3-1)</code>', 'TRUE']].map((r, i) => i ? [L(r[0]), r[1], r[2]] : r)} />
          <${Grow} />
          <${Talk} who="dice">${X('So the answer is never "maybe"?', 'يعني عمره ما هيقول "يمكن"؟')}</${Talk}>
          <${Talk} who="cpu" flip=${true}>${X('Never. Only two answers.', 'عمره. إجابتين بس.')}</${Talk}>`, t('TRUE, FALSE and IF', 'الـ TRUE والـ FALSE والـ IF')),

        page(html`${mq('l-bool', /What does Excel return for/)}
          <${Grow} />
          <${Hand}>${t('Work out each side first, then compare.', 'احسب كل ناحية لوحدها، وبعدين قارن.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Practice 1: the bonus', 'التدريب الأول: البونص')}</${H2}>
          <${P} small=${true}>${X('If the value in the <b>% Change</b> column is bigger than 0, the salesperson gets a bonus. Type <code>=L2&gt;0</code>, push Enter, then copy the formula down the column.', 'لو القيمة في عمود <b><bdi dir="ltr">% Change</bdi></b> أكبر من صفر، البياع ياخد بونص. اكتب <code>=L2&gt;0</code> ودوس Enter، وبعدين انسخها لتحت.')}</${P}>
          <${TB} cols="1fr 1fr 1fr 1fr" rows=${[['5%', '0%', '-3%', '12%'].map(L), ['TRUE', 'FALSE', 'FALSE', 'TRUE']]} />
          <${Hand}>${t('(our numbers)', '(أرقام من عندنا)')}</${Hand}>
          <${Grow} />
          ${mq('l-bonus', /gets a bonus if the value/)}`),

        page(html`
          <${H1}>${t('IF: do this, otherwise that', html`الـ IF: اعمل كده، وإلا كده`)}</${H1}>
          <${Def}>${X('<b>IF(Something is True, then do something, otherwise do something else)</b>', 'دالة الـ IF ترتيبها: <b>الشرط، وبعدين لو صح، وبعدين لو غلط</b>.<span class="ltr">IF(Something is True, then do something, otherwise do something else)</span>')}</${Def}>
          <${P} small=${true}>${X('It makes logical comparisons between <b>a value and what you expect</b>. Two results: the first if the comparison is True, the second if it is False.', 'بتقارن بين <b>قيمة واللي إنت متوقعه</b>. وليها نتيجتين: الأولى لو المقارنة صح، والتانية لو غلط.')}</${P}>
          <${Grow} />
          <${Talk} who="cust">${X('IF I finish the lab, THEN I go home, OTHERWISE I stay.', 'لو خلّصت اللاب أروّح، وإلا أقعد أكمّل.')}</${Talk}>
          <${Hand}>${t('(You already speak IF. Our example.)', '(إنت بتتكلم IF من زمان. مثال من عندنا.)')}</${Hand}>`),

        page(html`
          <${H2}>${t('Practice 2: bigger than 60 means passed', 'التدريب التاني: أكبر من 60 يبقى نجح')}</${H2}>
          <${OL} items=${A ? ['دوس على <b>E2</b>.', 'اختار <b>IF</b> من الـ function wizard.', 'في خانة Logical test اكتب <code>B2&gt;60</code>.', 'لو صح اكتب <b>Pass</b>، ولو غلط اكتب <b>Fail</b>.', 'انسخ المعادلة لتحت.'] : ['Click into <b>E2</b>.', 'Choose the <b>IF</b> function from the function wizard.', 'Logical test: <code>B2&gt;60</code>.', 'Value if true = <b>Pass</b>, Value if false = <b>Fail</b>.', 'Copy the formula down the column.']} />
          <${Code} lines=${['=IF(B2>60,"Pass","Fail")']} />
          <${Grow} />
          <${Hand}>${t('By hand, text needs "double quotes"; the wizard adds them ‡. Some computers want ; instead of , ‡', 'لو بتكتب بإيدك، النص بين علامتين تنصيص، والـ wizard بيحطهم لوحده ‡. وبعض الأجهزة عايزة فاصلة منقوطة ‡')}</${Hand}>`),

        page(html`<${Fig} name="is-lab-if" head=${t('The four scores are ours', 'الدرجات الأربعة من عندنا')} />`),

        page(html`${mq('l-if', /Which formula is right/)}
          <${Grow} />
          <${Hand}>${t('The table of the lab file Practice 4 is not among our material: numbers ours, formulas and steps the lab\'s.', html`جدول ملف <bdi dir="ltr">Practice 4</bdi> مش معانا: الأرقام من عندنا، والمعادلات والخطوات من اللاب.`)}</${Hand}>`),

        page(html`
          <${H2}>${t('Say it without looking', 'قولها من غير ما تبص')}</${H2}>
          <${P} small=${true}>${X('<b>1.</b> Name the five document views in Word.', 'السؤال الأول: قول طرق العرض الخمسة في الـ Word.')}</${P}>
          <${Reveal} id="w1"><${Hand}>${t('Print Layout, Full Screen Reading, Web Layout, Outline, Draft', html`<bdi dir="ltr">Print Layout, Full Screen Reading, Web Layout, Outline, Draft</bdi>`)}</${Hand}></${Reveal}>
          <${P} small=${true}>${X('<b>2.</b> The three types of data in a cell, with an example of each.', 'السؤال التاني: أنواع البيانات التلاتة في الخلية ومثال لكل واحد.')}</${P}>
          <${Reveal} id="w2"><${Hand}>${t('Label: Name. Constant: 3.75. Formula: =5+3', html`<bdi dir="ltr">Label: Name. Constant: 3.75. Formula: =5+3</bdi>`)}</${Hand}></${Reveal}>
          <${P} small=${true}>${X('<b>3.</b> <code>=B2*$E$1</code> is copied one row down. What does it become?', 'السؤال التالت: لو نسخت <code>=B2*$E$1</code> صف لتحت هتبقى إيه؟')}</${P}>
          <${Reveal} id="w3"><${Hand}><bdi dir="ltr">=B3*$E$1</bdi></${Hand}></${Reveal}>
          <${P} small=${true}>${X('<b>4.</b> A1 to A4 contain 4, 10, 6, 8. What is <code>=MAX(A1:A4)-MIN(A1:A4)</code>?', 'السؤال الرابع: الخلايا من A1 لـ A4 فيها <bdi dir="ltr">4, 10, 6, 8</bdi>. احسب <code>=MAX(A1:A4)-MIN(A1:A4)</code>.')}</${P}>
          <${Reveal} id="w4"><${Hand}><bdi dir="ltr">10 - 4 = 6</bdi></${Hand}></${Reveal}>
          <${Grow} />`, t('Check yourself', 'اختبر نفسك')),

        page(html`
          <${Bullets} items=${A ? [
            'الـ Ribbon فيه كل الأوامر، والـ insertion point هو مكان الكتابة.', 'طرق العرض خمسة، والـ Draft هو اللي مش بيعرض الصور.', 'احفظ على <b>الفلاشة</b>: أجهزة اللاب بتتمسح كل ليلة.', 'زرار Ctrl بيكبّر النطة: كلمة بدل حرف، ومستند بدل سطر.', 'في الـ PowerPoint: الإضافة من Insert، والشكل من Design، والانتقال من Transitions.', 'المعادلة <b>أولها علامة يساوي</b>، وإلا هتتعرض كنص.', 'العناوين relative في الأصل، و <b>الدولار بيثبّت اللي بعده</b>.', 'الدوال: SUM و AVERAGE و COUNT و MAX و MIN.', 'الـ IF: الشرط، وبعدين لو صح، وبعدين لو غلط. والـ 60 مش أكبر من 60.'
          ] : [
            'The Ribbon holds all commands; the insertion point is where text appears.', 'Five views; Draft is the one without pictures.', 'Save on the <b>flash drive</b>: lab machines are refreshed every night.', 'Ctrl makes the jump bigger: word, not character; document, not line.', 'PowerPoint: add with Insert, themes in Design, movement in Transitions.', 'A formula <b>starts with =</b>, otherwise it is displayed as text.', 'References are relative by default; <b>$ locks what comes after it</b>.', 'Functions: SUM, AVERAGE, COUNT, MAX, MIN.', 'IF: test, value if true, value if false. And 60 is not bigger than 60.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('Now open Excel', 'دلوقتي افتح الـ Excel')}</${H1}>
            <${P}>${t('Ten marks are waiting for your hands, not your eyes.', 'العشر درجات مستنيين إيدك، مش عينك.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [11], t: Date.now() } }}>${t('Take the Lecture 11 quiz', 'حل كويز المحاضرة 11')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 11, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 11, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
