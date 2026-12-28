// Head First chapter for File Processing Lecture 6 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Indexing: what an index is, primary / clustering / secondary, dense and sparse, the two index problems of the slides, the six operations, inverted files and multi-lists.
// The desk numbers (20,000 records of 200 bytes) are ours; everything else is from the slides and the doctors' revision sheet.
// lectures: [6]
(function () {
  const H = window.HF; H.chapters.fp = H.chapters.fp || {};
  const { html } = H.K;
  const T = H.K.T;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-fp6')) {
    const s = document.createElement('style'); s.id = 'hf-css-fp6';
    s.textContent = `
.hfb .hf-fp6-giv{ font:700 13.5px/1.45 var(--mono); color:var(--ink); background:var(--hf-grey); border-radius:6px; padding:5px 8px; text-align:center; }
.hfb .hf-fp6-cr{ display:grid; grid-template-columns:minmax(0,1fr) 78px 14px; gap:1px 6px; align-items:center; padding:2px 4px; border:1.5px solid transparent; border-radius:6px; }
.hfb .hf-fp6-cr.hf-fp6-ok{ border-color:var(--ok); } .hfb .hf-fp6-cr.hf-fp6-no{ border-color:var(--hf-red); }
.hfb .hf-fp6-cl{ font:600 14px/1.25 var(--body); color:var(--ink); }
.hfb.hf-ar .hf-fp6-cl{ font-family:"IBM Plex Sans Arabic", var(--body); font-size:13.5px; line-height:1.4; }
.hfb .hf-fp6-in{ width:100%; box-sizing:border-box; height:30px; font:700 15px/1 var(--mono); text-align:center; padding:0 3px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); }
.hfb .hf-fp6-in:focus{ outline:2px solid var(--hf-hand); outline-offset:0; }
.hfb .hf-fp6-mark{ font:800 14px/1 var(--body); }
.hfb .hf-fp6-ok .hf-fp6-mark{ color:var(--ok); } .hfb .hf-fp6-no .hf-fp6-mark{ color:var(--hf-red); }
.hfb .hf-fp6-work{ grid-column:1 / -1; font:600 13px/1.25 var(--mono); color:var(--hf-hand); }
.hfb .hf-fp6-tab{ width:100%; border-collapse:collapse; table-layout:fixed; font-size:13.5px; line-height:1.3; color:var(--ink); }
.hfb .hf-fp6-tab th, .hfb .hf-fp6-tab td{ border:1px solid var(--hf-line); padding:4px 6px; text-align:start; vertical-align:middle; }
.hfb .hf-fp6-tab thead th{ background:var(--hf-grey); font-weight:800; }
.hfb .hf-fp6-tab tbody th{ font-weight:700; }
.hfb.hf-ar .hf-fp6-tab{ font-family:"IBM Plex Sans Arabic", var(--body); font-size:13px; line-height:1.4; }
`;
    document.head.appendChild(s);
  }

  // an answer desk: rows of [english, arabic, right number, the working]
  const okAt = (rows, v, i) => v[i] != null && String(v[i]).trim() !== '' && +String(v[i]).replace(/[, ]/g, '') === rows[i][2];
  function Desk({ id, given, rows }) {
    const ar = useAr();
    const [v, setV] = H.K.useSlot(id, {});
    const [chk, setChk] = H.K.useSlot(id + ':c', false);
    const right = rows.filter((_, i) => okAt(rows, v, i)).length;
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '4px' }}>
      <div className="hf-fp6-giv" dir="ltr">${T(given)}</div>
      ${rows.map((r, i) => { const st = chk ? (okAt(rows, v, i) ? ' hf-fp6-ok' : ' hf-fp6-no') : '';
        return html`<div key=${i} className=${'hf-fp6-cr' + st}>
          <span className="hf-fp6-cl">${T(ar ? r[1] : r[0])}</span>
          <input className="hf-fp6-in" value=${v[i] == null ? '' : v[i]} inputMode="numeric" maxLength="7" aria-label=${r[0].replace(/<[^>]+>/g, '')}
            onInput=${e => { setV(Object.assign({}, v, { [i]: e.target.value })); setChk(false); }} />
          <span className="hf-fp6-mark">${chk ? (okAt(rows, v, i) ? '✓' : '✗') : ''}</span>
          ${chk && html`<span className="hf-fp6-work" dir="ltr">${r[3]} = <b>${r[2]}</b></span>`}
        </div>`; })}
      <div className="hf-row" style=${{ marginTop: '2px' }}>
        <button className="hf-btn solid" disabled=${!Object.keys(v).length} onClick=${() => setChk(true)}>${ar ? 'صحّح' : 'Check'}</button>
        <button className="hf-btn" onClick=${() => { const m = {}; rows.forEach((r, i) => { m[i] = String(r[2]); }); setV(m); setChk(true); }}>${ar ? 'ورّيني الحل' : 'Show me'}</button>
        ${chk && html`<span className="hf-score"><bdi dir="ltr">${right} / ${rows.length}</bdi></span>`}
      </div>
    </div>`;
  }

  const CodeH = ({ head, lines }) => html`<div className="hf-in" style=${{ display: 'grid', gap: '2px' }}><p className="hf-p small"><b>${head}</b></p><${H.K.Code} lines=${lines} /></div>`;

  H.chapters.fp[6] = {
    title: 'Indexing', kicker: 'Chapter 6', run: 'indexing',
    ar: { title: 'الـ Indexing', kicker: 'الفصل 6', run: 'الـ indexing' },
    pages(K, kit) {
      const { H1, H2, P, UL, Hand, Def, Code, Box, Dumb, Bullets, Talk, Fireside, Chat, Fig, Sort, Match, MCQ, Reveal, Grow, Gap } = K;
      const A = kit.lang === 'ar';
      const t = (en, ar) => A ? ar : en;
      const X = (en, ar) => T(A ? ar : en);
      const L = s => '<span class="ltr">' + s + '</span>';
      const B = s => '<bdi dir="ltr">' + s + '</bdi>';
      // the doctors' questions of this lecture (quiz items with src) and the site's own practice questions (extra), with the Arabic "why" of every choice
      const lec = kit.course.lectures.find(l => l.n === 6);
      const arL = (window.AR && window.AR.fp && window.AR.fp.lectures && window.AR.fp.lectures[6]) || {};
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      const find = (list, ar, re, src) => { const i = (list || []).findIndex(x => re.test(strip(x.q)) && (src ? !!x.src : !x.src)); return i < 0 ? {} : { q: list[i], why: (ar || [])[i] }; };
      const mq = (id, re) => { const r = find(lec.quiz, arL.quiz, re, true); return html`<${MCQ} id=${id} q=${r.q} why=${r.why} />`; };
      const px = (id, re) => { const r = find(lec.extra, arL.extra, re, false); return html`<${MCQ} id=${id} q=${r.q} why=${r.why} />`; };
      const page = (el, o) => Object.assign({ el }, o || {});
      const fig = (name, en, ar, o, after) => page(html`<${H2}>${t(en, ar)}</${H2}><${Fig} name=${name} />${after || null}`, o);
      const tab = (hd, rows, cols) => html`<table className="hf-fp6-tab hf-in">${cols ? html`<colgroup>${cols.map((w, i) => html`<col key=${i} style=${{ width: w }} />`)}</colgroup>` : null}
        <thead><tr>${hd.map((h, i) => html`<th key=${i}>${T(h)}</th>`)}</tr></thead><tbody>${rows.map((r, i) => html`<tr key=${i}>${r.map((c, j) => j ? html`<td key=${j}>${T(c)}</td>` : html`<th key=${j}>${T(c)}</th>`)}</tr>`)}</tbody></table>`;
      const S = (en, ar) => ({ sec: t(en, ar) });
      const small = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      return [
        // 0 · before we start
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${P} small=${true}>${X('So far you have met three files, and each one has a problem:', 'لحد دلوقتي قابلت 3 أنواع files، وكل واحد فيه مشكلة:')}</${P}>
          <${UL} items=${A ? [
            'الـ <b>heap</b>: الإضافة رخيصة، بس البحث بيقرا نص الـ file.',
            'الـ <b>sorted</b>: البحث سريع بالـ binary search، بس الإضافة بتزق نص الـ file.',
            'الـ <b>hashed</b>: البحث بخطوة واحدة، بس مفيش ترتيب، فالـ range search بيقرا كل حاجة.'
          ] : [
            '<b>Heap</b>: cheap inserts, but a search reads half the file.',
            '<b>Sorted</b>: fast binary search, but an insert shifts half the file.',
            '<b>Hashed</b>: one-step search, but no order, so a range search reads everything.'
          ]} />
          <${Box} kind="brain">${small('Could a file stay <b>unsorted</b>, take new records at the end, and still be searched with <b>binary search</b>?', 'ينفع الـ file يفضل <b>مش مترتب</b>، ونضيف في آخره براحتنا، ومع ذلك ندوّر فيه بـ <b>binary search</b>؟')}</${Box}>
          <${Grow} />
          <${Talk} who="lens">${X("This chapter follows Lecture 6. The doctors' index questions sit on the pages where their topic is taught.", 'الفصل ده ماشي مع محاضرة 6. وأسئلة الدكاترة على الـ index هتلاقيها في صفحات الموضوع بتاعها.')}</${Talk}>
        `, S('Before we start', 'قبل ما نبدأ')),

        // 1 · opener
        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">6</span><span className="t">${A ? html`الفصل السادس<br/>File Processing` : html`Chapter six<br/>File Processing`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Look It Up First', 'دوّر في الفهرس الأول')}</${H1}>
            <p className="hf-hand" style=${{ marginTop: '4px' }}>${t('indexing', 'الـ indexing')}</p></div>
          <${Talk} who="dev">${X('My file has 3000 blocks and it is a mess. Sorting it again after every insert will kill me.', 'الـ file بتاعي 3000 block ومتلخبط. لو رتبته بعد كل إضافة هموت.')}</${Talk}>
          <${Talk} who="table" flip=${true}>${X("Don't sort <b>me</b>. Sort a small list that says where I am.", 'متتعبش نفسك وترتبني <b>أنا</b>. رتّب list صغيرة بتقول أنا فين.')}</${Talk}>
          <${P}>${X("That small list is an <b>index</b>. In this chapter you'll meet its three types, count the block accesses it saves, keep it up to date, and search on several keys at once.", 'الـ list الصغيرة دي هي الـ <b>index</b>. في الفصل ده هتعرف أنواعه التلاتة، وتحسب بيوفّر كام block access، وتحافظ عليه متحدّث، وتدوّر بأكتر من key.')}</${P}>
        `, S('What is an index?', 'يعني إيه index؟')),

        // 2 · definition
        page(html`
          <${H1}>${t('A table of keys and places', 'جدول keys وأماكن')}</${H1}>
          <${Def}>${X('An <b>index</b> is a table containing a list of <b>keys</b>, each associated with a <b>reference field</b> pointing to the record where the information referenced by the key can be found.', 'الـ <b>index</b> جدول فيه list من الـ <b>keys</b>، وكل key معاه <b>reference field</b> بيشاور على الـ record اللي فيه المعلومة.')}</${Def}>
          <${P}>${X('In short: pairs <b>(key, reference), sorted by key</b>.', 'يعني باختصار أزواج <b>مترتبة بالـ key</b>:' + L('(key, reference)'))}</${P}>
          <${UL} items=${A ? ['الـ <b>key</b>: ممكن يبقى primary أو secondary.', 'الـ <b>reference</b>: يا إما relative record address يا إما block address.'] : ['<b>Key</b>: primary or secondary.', '<b>Reference</b>: a relative record address or a block address.']} />
          <${Grow} />
          <${Hand}>${t("Our analogy, not the slides': the index at the back of a book. The pages never move; the sorted words tell you where to go.", 'تشبيه من عندنا: الفهرس اللي في آخر الكتاب. الصفحات مش بتتحرك، والكلمات المترتبة بتقولك تروح فين.')}</${Hand}>
        `),

        // 3 · why
        page(html`
          <${H2}>${t('Three reasons to have one', '3 أسباب عشان تعمل index')}</${H2}>
          <${UL} items=${A ? [
            'بيخليك <b>ترتب الـ file من غير ما تحرّك الـ records بتاعته</b>.',
            'بيديك <b>direct access للـ files اللي فيها variable-length records</b>.',
            '<b>مش محتاج تعيد تنظيم الـ file أو ترتّبه</b>.'
          ] : [
            'It lets you <b>impose order on a file without rearranging the file</b>.',
            'It provides <b>direct access for files with variable-length records</b>.',
            'It <b>eliminates the need to re-organize or sort the file</b>.'
          ]} />
          <${Dumb} qa=${A ? [
            ['ليه الـ variable-length records محتاجة index؟', 'لأن الـ RRN بيتحول لمكان بضرب الرقم في حجم الـ record، وده محتاج حجم ثابت. الـ index بيحفظ مكان كل record جاهز.']
          ] : [
            ['Why do variable-length records need an index?', 'With an RRN you find the place by multiplying by the record size, and that needs one fixed size. The index stores the place of each record ready-made.']
          ]} />
          <${Grow} />
          <${Box} kind="exam" title=${t('Written question', 'سؤال كتابة')}>${small('"What is an index, and what are its advantages?" The definition on the last page plus these three lines is the full answer.', 'لو جالك "يعني إيه index وإيه مميزاته؟": التعريف اللي في الصفحة اللي فاتت ومعاه التلات سطور دول هما الإجابة كاملة.')}</${Box}>
        `),

        // 4
        page(html`
          <${P} small=${true}>${X('One row of the index has its own name. The doctors ask for it in both the May 2023 exam and the revision sheet:', 'الصف الواحد في الـ index ليه اسم، والدكاترة سألوا عليه في امتحان May 2023 وفي ورقة الـ revision:')}</${P}>
          ${mq('entry', /consists of a search-key value/i)}
          <${Grow} />
          <${Hand}>${t('entry = value + pointer(s)', 'الـ entry = قيمة + pointer أو أكتر')}</${Hand}>
        `),

        // 5 · types
        page(html`
          <${H1}>${t('Three types of index', '3 أنواع من الـ index')}</${H1}>
          ${tab(A ? ['النوع', 'معمول على', 'الـ entries'] : ['Type', 'Built on', 'Entries'], A ? [
            ['الـ primary (simple)', 'الـ <b>key</b> اللي الـ file مترتب بيه، وقيمته مش بتتكرر', 'واحد لكل <b>block</b>'],
            ['الـ clustering', 'field الـ file مترتب بيه بس <b>مش key</b>، يعني القيم بتتكرر', 'واحد لكل <b>قيمة مختلفة</b>'],
            ['الـ secondary (multiple)', 'أي field <b>تاني</b> الـ file مش مترتب بيه', 'واحد لكل <b>record</b>']
          ] : [
            ['Primary (simple)', 'the <b>key</b> field that orders the file; its values are distinct', 'one per <b>block</b>'],
            ['Clustering', 'a field that orders the file but is <b>not a key</b>: values repeat', 'one per <b>distinct value</b>'],
            ['Secondary (multiple)', 'any <b>other</b> field; the file is not sorted on it', 'one per <b>record</b>']
          ], ['27%', '45%', '28%'])}
          <${Grow} />
          <${Hand} red=${true}>${t('ask two things: is the file sorted on this field? do its values repeat?', 'اسأل سؤالين: الـ file مترتب بالـ field ده؟ والقيم بتتكرر؟')}</${Hand}>
          <${Talk} who="table">${X('A file is sorted one way only. So I can have <b>one</b> primary or clustering index, and as many secondary ones as you like.', 'الـ file بيترتب بطريقة واحدة بس. فليّا primary أو clustering <b>واحد</b>، و secondary زي ما تحب.')}</${Talk}>
        `, S('Types of index', 'أنواع الـ index')),
        page(html`
          ${mq('method', /indexing method/i)}
          <${Grow} />
          <${Talk} who="lens" flip=${true}>${X('When three choices are all on the slide of types, look for "All of the above".', 'لو التلات اختيارات كلهم موجودين في سلايد الأنواع، دوّر على "All of the above".')}</${Talk}>
        `),

        // 7 · clustered
        page(html`
          <${H1}>${t('Clustered or unclustered?', 'الـ clustered ولا الـ unclustered؟')}</${H1}>
          <${Def}>${X('<b>Clustered</b>: the ordering of the data records is the <b>same as, or close to</b>, the ordering of the data entries in the index.', '<b>الـ clustered</b>: ترتيب الـ data records <b>هو نفسه أو قريب من</b> ترتيب الـ data entries في الـ index.')}</${Def}>
          <${Def}>${X('<b>Unclustered</b>: the order of the records is random, defined only by their physical order.', '<b>الـ unclustered</b>: ترتيب الـ records عشوائي، ومتحدد بمكانها الفعلي بس.')}</${Def}>
          <${P} small=${true}>${X('On the slides: the arrows of a clustered index <b>don\'t cross</b>; the arrows of an unclustered one cross each other.', 'في السلايدز: أسهم الـ clustered <b>مش بتقاطع بعض</b>، وأسهم الـ unclustered داخلة في بعض.')}</${P}>
          <${Grow} />
          <${Box} kind="watch">${small('Two pairs of names mean the same thing in the revision sheet: <b>clustering = primary</b> indices, and <b>nonclustered = secondary</b> indices.', 'في ورقة الـ revision فيه اسمين لكل حاجة: الـ <b>clustering هو الـ primary</b>، والـ <b>nonclustered هو الـ secondary</b>.')}</${Box}>
        `, S('Clustered and dense', 'الـ clustered والـ dense')),
        page(html`${mq('clus', /In ordered indices/i)}<${Grow} /><${Hand}>${t('"also defines the sequential order of the file" → clustered', 'جملة "also defines the sequential order" معناها clustered')}</${Hand}>`),
        page(html`${mq('noncl', /Indices whose search key specifies/i)}<${Grow} /><${Hand}>${t('an order DIFFERENT from the file: nonclustered = secondary', 'ترتيب مختلف عن الـ file يبقى nonclustered، وهو هو secondary')}</${Hand}>`),

        // 10 · dense sparse
        page(html`
          <${H1}>${t('Dense or sparse?', 'الـ dense ولا الـ sparse؟')}</${H1}>
          <${Def}>${X('<b>Dense</b>: at least one data entry for <b>every</b> search-key value that appears in the file.<br/><b>Sparse</b>: entries for only <b>some</b> of the values.', '<b>الـ dense</b>: فيه entry واحد على الأقل لـ <b>كل</b> search-key value موجودة في الـ file.<br/><b>الـ sparse</b>: فيه entries لـ <b>بعض</b> القيم بس.')}</${Def}>
          <${UL} items=${A ? [
            'الـ sparse عادةً <b>أصغر بكتير</b>.',
            '<b>مينفعش sparse إلا لو clustered</b>، فواحد بس بحد أقصى لكل file.',
            'فيه optimization techniques مفيدة بتحتاج الـ index يبقى dense.'
          ] : [
            'A sparse index is typically <b>much smaller</b>.',
            'We <b>cannot build a sparse index that is not clustered</b>, so there is at most one per file.',
            'Some very useful optimization techniques need a dense index.'
          ]} />
          <${Grow} />
          <${Box} kind="brain">${small('Why must a sparse index be clustered? Think about finding a value that has <b>no entry</b>.', 'ليه الـ sparse لازم يبقى clustered؟ فكّر هتلاقي إزاي قيمة <b>ملهاش entry</b>.')}
            <${Reveal} id="whysparse">${small('You go to the block of the largest entry that is not bigger than your value and look inside. That works only if the file itself is sorted on this key.', 'بتروح للـ block بتاع أكبر entry مش أكبر من القيمة بتاعتك وتدوّر جواه. وده ينفع بس لو الـ file نفسه مترتب بالـ key ده.')}</${Reveal}></${Box}>
        `),
        fig('fp-dense', 'Press an entry, watch the arrow', 'دوس على entry وشوف السهم'),
        page(html`${mq('points', /Sparse index items/i)}<${Grow} /><${Talk} who="disk" flip=${true}>${X('One entry per block: Ashby, Cass, Smith. I read the block, you find the record inside it.', 'واحد لكل block:' + L('Ashby, Cass, Smith') + 'أنا بقرا الـ block وإنت تلاقي الـ record جواه.')}</${Talk}>`),
        page(html`${mq('some', /index entry appears for only some/i)}<${Grow} /><${Hand} red=${true}>${t('the sheet prints "Dense" here by mistake: its own explanation says sparse', 'الورقة كاتبة Dense هنا بالغلط، والشرح اللي تحتها نفسه بيقول sparse')}</${Hand}>`),
        page(html`${mq('dcl', /clustering index, the index record contains/i)}`),

        // 15 · primary
        page(html`
          <${H1}>${t('The primary index', 'الـ primary index')}</${H1}>
          <${P}>${X('It contains a <b>primary key</b> and a <b>pointer</b> to a record in the file. Each entry identifies uniquely a single record.', 'فيه الـ <b>primary key</b> ومعاه <b>pointer</b> على record في الـ file. وكل entry بيحدد record واحد بس.')}</${P}>
          <${Code} lines=${['without: log2(b)', '   b  = number of data blocks', 'with:    log2(bi) + 1', '   bi = number of index blocks']} />
          <${Talk} who="disk">${X('What is the <b>+ 1</b> for?', 'الـ <b>1</b> الزيادة دي بتاعة إيه؟')}</${Talk}>
          <${Talk} who="table" flip=${true}>${X('For me. The binary search happens in the <b>index</b>; then you still have to read the <b>data block</b>.', 'بتاعتي أنا. الـ binary search بيحصل في الـ <b>index</b>، وبعدين لسه لازم تقرا الـ <b>data block</b>.')}</${Talk}>
          <${Grow} />
          <${Box} kind="watch">${small('Forgetting the + 1 is the easiest way to lose a mark in an index problem.', 'نسيان الـ 1 الزيادة أسهل طريقة تضيّع بيها درجة في مسألة الـ index.')}</${Box}>
        `, S('The three types up close', 'الأنواع التلاتة من قريب')),

        // 16 · clustering index
        page(html`
          <${H2}>${t('The clustering index', 'الـ clustering index')}</${H2}>
          <${P} small=${true}>${X('The file is ordered, but on a <b>non-key</b> field. One entry for each <b>distinct value</b>, pointing to the <b>first block</b> that contains it. It is another <b>nondense</b> index, and insertion and deletion are relatively straightforward.', 'الـ file مترتب، بس بـ field <b>مش key</b>. فيه entry لكل <b>قيمة مختلفة</b>، وبيشاور على <b>أول block</b> فيه القيمة دي. وده كمان <b>nondense</b>، والإضافة والمسح معاه سهلين نسبيًا.')}</${P}>
          <${CodeH} head=${t('ordered by DEPTNUMBER', 'مترتب بالـ DEPTNUMBER')} lines=${['B1: 1 1 1 2    B4: 5 5 5 5', 'B2: 2 3 3 3    B5: 6 6 6 6', 'B3: 3 3 4 4    B6: 6 8 8 8']} />
          <${Box} kind="pencil" title=${t('Sharpen your pencil', 'بالقلم')}>${small('Which entries does the index hold, and which block does each one point to?', 'الـ index فيه أنهي entries، وكل واحد بيشاور على أنهي block؟')}
            <${Reveal} id="dept"><${Code} lines=${['1 -> B1    2 -> B1    3 -> B2', '4 -> B3    5 -> B4    6 -> B5', '8 -> B6']} />${small('Seven entries for 24 records. The 2 points to block 1, because the first 2 is there.', 'يعني 7 entries لـ 24 record. الـ 2 بتشاور على أول block لأن أول 2 موجودة فيه.')}</${Reveal}></${Box}>
        `),

        // 17 · secondary
        page(html`
          <${H2}>${t('The secondary index', 'الـ secondary index')}</${H2}>
          <${P} small=${true}>${X('A secondary key can identify <b>multiple records</b>. The slide\'s file, indexed on two other fields:', 'الـ secondary key ممكن يحدد <b>أكتر من record</b>. الـ file بتاع السلايد معمول له index على 2 fields تانيين:')}</${P}>
          <${Code} lines=${['GPA            St-name', '3.1 -> 15      Adam  -> 15', '3.0 -> 25      Ahmed -> 0', '3.0 -> 75      Ali   -> 45', '2.5 -> 0       Mona  -> 25', '2.2 -> 45      Omer  -> 75']} />
          <${UL} items=${A ? [
            'محتاج <b>مساحة أكبر ووقت بحث أطول</b> من الـ primary، لأن <b>الـ entries أكتر</b>.',
            'بس <b>التحسين أكبر بكتير</b>: من غيره هنعمل <b>linear search</b>، أما من غير الـ primary لسه فيه binary search.'
          ] : [
            'It needs <b>more storage and a longer search time</b> than a primary index: it has <b>more entries</b>.',
            'But the <b>improvement is much greater</b>: without it, only a <b>linear search</b>; without a primary index, binary search still works.'
          ]} />
          <${Grow} />
          <${Hand}>${t('3.0 appears twice: two students, two entries', 'الـ 3.0 ظهرت مرتين: طالبين يعني 2 entries')}</${Hand}>
        `),

        // 18-19 · fireside
        page(html`
          <${Fireside} sub=${t('Tonight: Primary Index and Secondary Index. Who matters more?', 'قعدة الليلة: الـ Primary Index والـ Secondary Index. مين أهم؟')} />
          <${Chat} names=${[t('Primary', 'الـ Primary'), t('Secondary', 'الـ Secondary')]} lines=${A ? [
            [0, 'أنا صغير ورشيق: <b>entry واحد لكل block</b>. الـ file بتاع السلايد كله في 45 index block.'],
            [1, 'وأنا <b>entry لكل record</b>، يعني 442 block. أيوه أتخن منك.'],
            [0, 'وأسرع منك: 7 accesses وإنت 10.'],
            [1, 'صح. بس شيلنا إحنا الاتنين كده وشوف مين هيوحشهم.'],
            [0, 'من غيري؟ الـ file مترتب بيّا، فـ binary search: 12 access. وفّرت 5.']
          ] : [
            [0, "I'm small and tidy: <b>one entry per block</b>. The slide's whole file in 45 index blocks."],
            [1, 'I keep <b>one entry per record</b>: 442 blocks. Yes, I am heavier.'],
            [0, 'And slower. I need 7 accesses, you need 10.'],
            [1, 'True. Now remove us both and see who they miss.'],
            [0, 'Without me? The file is sorted on my key, so binary search: 12 accesses. I saved 5.']
          ]} />
        `, S('Primary vs secondary', 'الـ primary والـ secondary')),
        page(html`
          <${Chat} names=${[t('Primary', 'الـ Primary'), t('Secondary', 'الـ Secondary')]} start=${5} lines=${A ? [
            [1, 'ومن غيري؟ الـ file مش مترتب بالـ field بتاعي، فـ <b>linear search</b>: 1500 access. وفّرت <b>1490</b>.'],
            [0, 'طيب... دي كتير.'],
            [1, 'وممكن يبقى فيه مني كتير، وإنت واحد بس.'],
            [0, 'لأن الـ file بيترتب بطريقة واحدة. وعشان كده أنا اللي ينفع أبقى sparse وإنت لأ.']
          ] : [
            [1, 'Without me? The file is not sorted on my field, so <b>linear search</b>: 1500 accesses. I saved <b>1490</b>.'],
            [0, 'Fine. That is a lot.'],
            [1, 'And a file can have many of me, but only one of you.'],
            [0, 'Because a file is sorted one way only. That is also why I can be sparse and you cannot.']
          ]} />
          <${Grow} />
          <${Box} kind="exam" title=${t('Written question', 'سؤال كتابة')}>${small('"Why does a secondary index need more space, yet give a greater improvement?" More entries, so bigger and slower; but without it the search is linear.', 'لو السؤال ليه الـ secondary مساحته أكبر ومع ذلك تحسينه أكبر: الـ entries أكتر فهو أكبر وأبطأ، بس من غيره البحث linear.')}</${Box}>
        `),

        // 20 · sort
        page(html`
          <${Box} kind="pencil" title=${t('Which index is it?', 'ده أنهي index؟')}>${small('Tap <b>P</b> primary, <b>C</b> clustering or <b>S</b> secondary.', 'دوس <b>P</b> للـ primary أو <b>C</b> للـ clustering أو <b>S</b> للـ secondary.')}</${Box}>
          <${Sort} id="which" bins=${[['P', 'Primary'], ['C', 'Clustering'], ['S', 'Secondary']]} items=${A ? [
            ['الـ entries عددها = عدد الـ data blocks', 0], ['الـ entries عددها = عدد الـ records', 2], ['واحد لكل قيمة مختلفة', 1], ['الـ file مترتب بـ department والقيم بتتكرر', 1],
            ['الـ file مترتب بـ student ID والـ index عليه', 0], ['الـ file مترتب بـ ID والـ index على الـ GPA', 2], ['من غيره بنعمل linear search', 2]
          ] : [
            ['#entries = #data blocks', 0], ['#entries = #records', 2], ['One entry per distinct value', 1], ['File sorted by department, values repeat', 1],
            ['File sorted by student ID, index on it', 0], ['File sorted by ID, index on GPA', 2], ['Without it: linear search', 2]
          ]} />
        `),

        // 21 · recipe
        page(html`
          <${H1}>${t('The index problem, step by step', 'مسألة الـ index خطوة بخطوة')}</${H1}>
          <${Code} lines=${['entry  = V (key) + P (pointer)', 'Bfr    = floor(block / record)', 'Bfr(i) = floor(block / entry)', 'b      = ceil(records / Bfr)', '#entries = b        (primary)', '         = #records (secondary)', 'b(i)   = ceil(#entries / Bfr(i))', 'with   = ceil(log2 b(i)) + 1', 'without= ceil(log2 b)  (primary)', '       = b / 2         (secondary)']} />
          <${P} small=${true}>${X('Only two lines differ between the two problems: the <b>number of entries</b> and what you <b>compare with</b>.', 'الفرق بين المسألتين في سطرين بس: <b>عدد الـ entries</b> و <b>هتقارن بإيه</b>.')}</${P}>
          <${Grow} />
          <${Hand} red=${true}>${t('floor for "how many fit", ceil for "how many blocks / accesses"', 'التقريب لتحت لما تحسب كام واحد يدخل، ولفوق لما تحسب كام block أو access')}</${Hand}>
        `, S('The index problem', 'مسألة الـ index')),
        page(html`
          <${H2}>${t('Example 1: a primary index', 'مثال 1: primary index')}</${H2}>
          <div className="hf-fp6-giv" dir="ltr">30,000 records × 100 B, block 1024 B<br/>V = 9 B, P = 6 B</div>
          <${CodeH} head=${t('without the index', 'من غير index')} lines=${['Bfr = floor(1024 / 100) = 10', 'b   = 30000 / 10 = 3000 blocks', 'ceil(log2 3000) = 12 accesses']} />
          <${CodeH} head=${t('with the index', 'بالـ index')} lines=${['entry  = 9 + 6 = 15 B', 'Bfr(i) = floor(1024 / 15) = 68', '#entries = 3000        (blocks)', 'b(i)   = ceil(3000 / 68) = 45 blocks', 'ceil(log2 45) + 1 = 6 + 1 = 7']} />
          <${Grow} />
          <${Hand} red=${true}>${t('saved = 12 − 7 = 5 block accesses', 'وفّرنا 5 block accesses (12 ناقص 7)')}</${Hand}>
        `),
        page(html`
          <${H2}>${t('Example 2: a secondary index', 'مثال 2: secondary index')}</${H2}>
          <${P} small=${true}>${X('Same file, same sizes. The field is not the one that orders the file.', 'نفس الـ file ونفس الأحجام. بس الـ field مش هو اللي مرتب الـ file.')}</${P}>
          <${CodeH} head=${t('without the index', 'من غير index')} lines=${['linear search: 3000 / 2 = 1500']} />
          <${CodeH} head=${t('with the index', 'بالـ index')} lines=${['#entries = 30000       (records)', 'b(i) = ceil(30000 / 68) = 442 blocks', 'ceil(log2 442) + 1 = 9 + 1 = 10']} />
          <${Hand} red=${true}>${t('saved = 1500 − 10 = 1490 block accesses', 'وفّرنا 1490 block access (1500 ناقص 10)')}</${Hand}>
          <${Grow} />
          <${Dumb} qa=${A ? [['إزاي أحسب log2 من غير زرار ليها؟', 'اقسم ln على ln:' + L('ln 442 / ln 2 = 8.79 → 9') + 'أو اسأل نفسك: 2 أس كام توصل للرقم؟ 2 أس 9 بـ 512.']]
            : [['How do I get log2 without a key for it?', 'Divide logs: ln 442 / ln 2 = 8.79 → 9. Or ask which power of 2 reaches the number: 2⁹ = 512 is the first above 442.']]} />
        `),
        fig('fp-index-acc', 'Change the numbers', 'غيّر الأرقام'),
        page(html`
          <${Box} kind="pencil" title=${t('Your turn: our numbers', 'دورك: أرقام من عندنا')}>${small('A new file. Find the block accesses with a <b>secondary</b> index, and what it saves.', 'عندك file جديد. احسب الـ block accesses بـ <b>secondary</b> index، وبيوفّر كام.')}</${Box}>
          <${Desk} id="desk" given="20,000 records × 200 B, block 2048 B<br>V = 12 B, P = 4 B" rows=${[
            ['Data blocks b', 'عدد الـ data blocks', 2000, '20000 / floor(2048 / 200)'],
            ['Bfr(i) of the index', 'الـ Bfr(i)‎ بتاع الـ index', 128, 'floor(2048 / 16)'],
            ['Index blocks b(i)', 'عدد الـ index blocks', 157, 'ceil(20000 / 128)'],
            ['Accesses with the index', 'الـ accesses بالـ index', 9, 'ceil(log2 157) + 1 = 8 + 1'],
            ['Saved', 'وفّرنا كام', 991, '2000 / 2 - 9']
          ]} />
        `),

        // 26-27 · operations
        page(html`
          <${H1}>${t('Keeping the index alive', 'إزاي تحافظ على الـ index')}</${H1}>
          <${P} small=${true}>${X('The slides list <b>six basic operations</b>. The first three are about the index file itself:', 'السلايدز فيها <b>6 عمليات أساسية</b>. أول 3 عن الـ index file نفسه:')}</${P}>
          <${UL} items=${A ? [
            '<b>إنشاء الـ files</b>: الـ data file بالداتا الأول، وبعدين index file فاضي بـ primary key (الـ record ID، أو أكتر من field مع بعض).',
            '<b>تحميل الـ index في الـ memory قبل الاستخدام</b>: بيبقى <b>array of records</b>، والـ records قصيرة فبنقرا عدد كبير مرة واحدة.',
            '<b>كتابته تاني بعد الاستخدام</b>: لو اتغير لازم الجديد يتكتب على الـ disk.'
          ] : [
            '<b>Create</b> the original empty files: the data file with its data, then an empty index with a primary key (the record ID, or two or more fields together).',
            '<b>Load the index into memory</b> before using it: an <b>array of records</b>. They are short, so many are read at once.',
            '<b>Rewrite the index file</b> from memory after using it: if it changed, the new data must be written.'
          ]} />
          <${Grow} />
          <${Talk} who="mem">${X('Because I hold the whole index, the binary search costs no disk access at all.', 'ولأن الـ index كله عندي، الـ binary search مش بيكلّف ولا disk access.')}</${Talk}>
          <${Hand}>${t('(the index problems count the index blocks as read from disk)', '(مسائل الـ index بتحسب إن الـ index blocks بتتقرا من الـ disk)')}</${Hand}>
        `, S('Operations', 'العمليات')),
        page(html`
          <${H2}>${t('Add, delete, update', 'إضافة ومسح وتعديل')}</${H2}>
          <${UL} items=${A ? [
            '<b>إضافة record</b>: في الـ data file يروح <b>أي مكان</b>، بس احفظ الـ <b>byte offset</b>. وفي الـ index يروح <b>مكانه المترتب</b>، فبنزق كل اللي بعده.',
            '<b>مسح record</b>: امسح الـ entry من الـ index وحطه في الـ <b>AVAIL LIST</b>. الداتا نفسها فاضلة: دي <b>logical deletion</b>.',
            '<b>تعديل الـ key</b>: اعتبره <b>مسح وبعده إضافة</b>.',
            '<b>تعديل field تاني</b>: لو الحجم زي ما هو عدّل الـ record بس. لو اتغير اعمل delete وبعدها insert.'
          ] : [
            '<b>Add</b>: in the data file the record can go <b>anywhere</b>, but save its <b>byte offset</b>. In the index it goes in its <b>sorted place</b>: shift every entry after it.',
            '<b>Delete</b>: take the entry out of the index and insert it into the <b>AVAIL LIST</b>. The data stays: a <b>logical deletion</b>.',
            '<b>Update the key</b>: treat it as a <b>deletion followed by an insertion</b>.',
            '<b>Update another field</b>: same size, just modify the record; different size, delete then insert.'
          ]} />
          <${Grow} />
          <${Hand} red=${true}>${t('data file: anywhere. index: exactly one right place.', 'الـ data file: أي مكان. الـ index: مكان واحد بس صح.')}</${Hand}>
        `),
        fig('fp-index-ops', 'Delete, then add', 'امسح وبعدين ضيف'),
        page(html`${mq('insidx', /While inserting the record/i)}`),

        // 30 · multikey
        page(html`
          <${H1}>${t('More than one way in', 'أكتر من باب للـ file')}</${H1}>
          <${P} small=${true}>${X('<b>Multikey file organization</b>: the records are accessed based on <b>more than one key</b>. In a bank, the account holder searches by account number; the loan officer wants every account with a given overdue limit.', '<b>الـ multikey file organization</b>: بنوصل للـ records بـ <b>أكتر من key</b>. في البنك صاحب الحساب بيدوّر برقم الحساب، وموظف القروض عايز كل الحسابات اللي ليها overdue limit معين.')}</${P}>
          <${P} small=${true}>${X('The file is stored sequentially on the primary key, with <b>more than one index table</b> on different keys. Two approaches: <b>inverted file</b> and <b>multi-list</b>.', 'الـ file متخزن sequentially بالـ primary key، ومعاه <b>أكتر من index</b> على keys مختلفة. وفيه طريقتين: <b>inverted file</b> و <b>multi-list</b>.')}</${P}>
          <${Def}>${X('<b>Inverted file</b>: the inversion index holds <b>all</b> the values of the key, and each entry points to <b>all the records</b> with that value. The file is <b>inverted on that key</b>.', '<b>الـ inverted file</b>: الـ inversion index فيه <b>كل</b> قيم الـ key، وكل entry بيشاور على <b>كل الـ records</b> اللي ليها القيمة. وبنقول إن الـ file <b>inverted على الـ key ده</b>.')}</${Def}>
          <${Grow} />
          <${Hand}>${t('advantage: fast search. disadvantage: large storage space.', 'الميزة: بحث سريع. العيب: مساحة كبيرة.')}</${Hand}>
        `, S('Several keys', 'أكتر من key')),
        page(html`
          <${H2}>${t('Five employees, inverted', '5 موظفين، inverted')}</${H2}>
          ${tab(['', 'E#', 'Occupation', 'Gender', 'Salary'], [['A', '800', 'Programmer', 'M', '10000'], ['B', '510', 'Analyst', 'F', '15000'], ['C', '950', 'Analyst', 'F', '12000'], ['D', '750', 'Programmer', 'F', '12000'], ['E', '620', 'Programmer', 'M', '9000']], ['9%', '15%', '34%', '20%', '22%'])}
          <${Box} kind="pencil" title=${t('Write the inversion indexes', 'اكتب الـ inversion indexes')}>${small('For Occupation, Gender and Salary: which records does each value point to?', 'للـ Occupation والـ Gender والـ Salary: كل قيمة بتشاور على أنهي records؟')}
            <${Reveal} id="inv"><${Code} lines=${['Analyst    -> B, C', 'Programmer -> A, D, E', 'female -> B, C, D     male -> A, E', '9000 -> E       10000 -> A', '12000 -> C, D   15000 -> B']} /></${Reveal}></${Box}>
          <${Grow} />
          <${P} small=${true}>${X('The entries are sorted, so <b>binary search</b> can be used. Every new record must also get its entries here.', 'الـ entries مترتبة فينفع <b>binary search</b>. وكل record جديد لازم الـ entries بتاعته تتضاف هنا كمان.')}</${P}>
        `),
        page(html`
          <${H2}>${t('Multi-list: follow the chain', 'الـ multi-list: امشي ورا الـ chain')}</${H2}>
          <${Def}>${X('<b>Multi-list</b>: the entry points only to the <b>first</b> record with that value. That record points to the second, and so on: a <b>linked list of data records</b>.', '<b>الـ multi-list</b>: الـ entry بيشاور على <b>أول</b> record بس. والـ record ده بيشاور على التاني وهكذا: <b>linked list من الـ records</b>.')}</${Def}>
          <${CodeH} head=${t('value, length, first record', 'القيمة، الطول، أول record')} lines=${['analyst    2 B    B -> C', 'programmer 3 E    E -> D -> A', 'female     3 B    B -> D -> C', 'male       2 E    E -> A', '<=9000     1 E    E', '<=12000    3 D    D -> A -> C', '<=15000    1 B    B']} />
          <${P} small=${true}>${X('E# is indexed by ranges, "maximum E# in list": 700 → 2 records from B, 900 → 2 from D, 1100 → 1 from C. A link of <b>0</b> ends a chain.', 'الـ E# معمول له ranges، يعني أكبر E# في الـ list:' + L('700: 2 B ; 900: 2 D ; 1100: 1 C') + 'والـ link اللي قيمته <b>0</b> هو آخر الـ chain.')}</${P}>
          <${Grow} />
          <${Hand}>${t('chains are usually bidirectional, sometimes circular: easier updates', 'الـ chains عادةً bidirectional وأحيانًا circular، عشان التعديل يبقى أسهل')}</${Hand}>
        `),
        fig('fp-multikey', 'Same question, two files', 'نفس السؤال على الـ files الاتنين'),
        page(html`
          <${H2}>${t('Inverted or multi-list?', 'الـ inverted ولا الـ multi-list؟')}</${H2}>
          <${P} small=${true}>${X('What they share: the index may be <b>tabular or tree-structured</b>, and its entries may or may not be sorted. Now the differences: tap <b>I</b> for inverted or <b>M</b> for multi-list.', 'اللي مشترك: الـ index ممكن يبقى <b>جدول أو tree</b>، والـ entries مترتبة أو لأ. دلوقتي الاختلافات: دوس <b>I</b> للـ inverted أو <b>M</b> للـ multi-list.')}</${P}>
          <${Sort} id="im" bins=${[['I', 'Inverted file'], ['M', 'Multi-list']]} items=${A ? [
            ['الـ entry بيشاور على كل record ليه القيمة', 0], ['الـ entry بيشاور على أول record بس', 1], ['الـ index records طولها ثابت', 1], ['الـ index records طولها متغير', 0], ['الـ query response أحسن', 0], ['الـ records نفسها فيها links', 1]
          ] : [
            ['An entry points to each record with the value', 0], ['An entry points to the first record only', 1], ['Fixed-length index records', 1], ['Variable-length index records', 0], ['Better query response', 0], ['The data records contain links', 1]
          ]} />
        `),

        // 35 · revision terms
        page(html`
          <${H2}>${t('Three terms from the revision sheet', '3 مصطلحات من ورقة الـ revision')}</${H2}>
          <${P} small=${true}>${X('<b>Multilevel</b>: an index on the index. <b>Composite</b>: a search key with more than one attribute. <b>Bulk loading</b>: many entries at a time.', '<b>الـ multilevel</b>: index على الـ index. <b>الـ composite</b>: search key فيه أكتر من attribute. <b>الـ bulk loading</b>: entries كتير مرة واحدة.')}</${P}>
          ${mq('multi', /indices values are larger/i)}
        `, S('Exam corner', 'ركن الامتحان')),
        page(html`${mq('compo', /more than one attribute/i)}<${Gap} h=${6} />${mq('bulk', /Insertion of a large number/i)}<${Grow} /><${Hand}>${t('multilevel is the door to the next chapter: an index of an index of an index is a tree', 'الـ multilevel هو باب الفصل الجاي: index على index على index يبقى tree')}</${Hand}>`),

        // 38 · practice
        page(html`
          <${Box} kind="exam" title=${t('Practice questions', 'أسئلة تدريب')}>${small("The site's own practice questions, not the doctors'.", 'دي أسئلة تدريب من الموقع، مش من الدكاترة.')}</${Box}>
          ${px('x1', /2000 data blocks and 20,000 records/)}
        `, S('Practice questions', 'أسئلة تدريب')),
        page(html`${px('x2', /An index occupies 100 blocks/)}<${Gap} h=${6} />${px('x3', /at most one sparse index/)}`),

        // match
        page(html`
          <${H2}>${t('Who is who?', 'مين ده؟')}</${H2}>
          <${P} small=${true}>${t('Tap a term, then its meaning.', 'دوس على المصطلح، وبعدين على معناه.')}</${P}>
          <${Match} id="terms" left=${['AVAIL LIST', 'Index entry', 'Dense', 'Multi-list', 'Composite key', 'Bfr(i)']}
            right=${A ? ['عدد الـ entries اللي بتدخل في block', 'فيه entry لكل search-key value', 'مكان الـ records الممسوحة', 'قيمة ومعاها pointer أو أكتر', 'فيه أكتر من attribute', 'الـ entry على أول record والباقي chain']
              : ['How many entries fit in a block', 'Has an entry for every search-key value', 'Holds the deleted records\' entries', 'A value with one or more pointers', 'Has more than one attribute', 'Entry points to the first record, the rest are chained']}
            answer=${[2, 3, 1, 5, 4, 0]} />
        `, S('Exercises', 'التمارين')),

        // bullets
        page(html`
          <${Bullets} items=${A ? [
            'الـ <b>index</b> أزواج key و reference <b>مترتبة بالـ key</b>: ترتيب من غير ما نحرّك الـ file.',
            'الـ <b>primary</b>: entry لكل <b>block</b>. الـ <b>clustering</b>: لكل <b>قيمة مختلفة</b>. الـ <b>secondary</b>: لكل <b>record</b>.',
            'الـ <b>dense</b> كل القيم. الـ <b>sparse</b> بعضها، وبيشاور على <b>blocks</b>، ولازم clustered، وواحد بس.',
            'بالـ index:' + L('⌈log₂ b(i)⌉ + 1') + 'من غيره: binary للـ primary، ونص الـ blocks للـ secondary.',
            'أرقام السلايد: الـ primary وفّر <b>5</b>، والـ secondary وفّر <b>1490</b>.',
            'المسح <b>logical</b> عن طريق الـ AVAIL LIST. وتغيير الـ key مسح وبعده إضافة.',
            'الـ <b>inverted</b> بيشاور على كل record (طول متغير، أسرع). الـ <b>multi-list</b> على أول واحد (طول ثابت).'
          ] : [
            'An <b>index</b> is a list of (key, reference) pairs <b>sorted by key</b>: order without moving the file.',
            '<b>Primary</b>: an entry per <b>block</b>. <b>Clustering</b>: per <b>distinct value</b>. <b>Secondary</b>: per <b>record</b>.',
            '<b>Dense</b>: every value. <b>Sparse</b>: some values, points to <b>blocks</b>, must be clustered, at most one.',
            'With an index: <b>⌈log₂ b(i)⌉ + 1</b>. Without: ⌈log₂ b⌉ for primary, b / 2 for secondary.',
            'Slide numbers: primary saves <b>5</b>, secondary saves <b>1490</b>.',
            'Deletion is <b>logical</b>, through the AVAIL LIST. Changing a key = delete + insert.',
            '<b>Inverted</b>: points to every record (variable length, faster). <b>Multi-list</b>: to the first (fixed length).'
          ]} />
        `, S('Bullet points', 'الخلاصة')),
        page(html`
          <div className="hf-end">
            <${H1}>${t('You made it through Chapter 6!', 'خلّصت الفصل السادس!')}</${H1}>
            <${Talk} who="table">${t('Leave me where I am. Just keep my index sorted.', 'سيبني مكاني. بس خلّي الـ index بتاعي مترتب.')}</${Talk}>
            <${P}>${t("Lock it in while it's fresh:", 'ثبّت المعلومة وهي لسه طازة:')}</${P}>
            <div className="hf-row" style=${{ justifyContent: 'center' }}>
              <${K.Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [6], t: Date.now() } }}>${t('Quiz me on Lecture 6', 'امتحنّي في محاضرة 6')}</${K.Go}>
              <${K.Go} to=${{ mode: 'cards', cardLec: 6, cardFocus: null }}>${t('Flip the cards', 'قلّب الكروت')}</${K.Go}>
            </div>
            <${K.Go} to=${{ mode: 'read', lec: 6, anchor: null }}>${t('Back to the notes', 'ارجع للنوتس')}</${K.Go}>
          </div>
        `, { center: true })
      ];
    }
  };
})();
