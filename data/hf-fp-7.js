// Head First chapter for File Processing Lecture 7 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Trees: ISAM, B-tree (order m, worst-case depth, insertion), B+ tree (copy up, push up, borrow, merge), and Quiz 3 / Quiz 5.
// All trees were checked with a simulator that reproduces the doctors' own figures.
// lectures: [7]
(function () {
  const H = window.HF; H.chapters.fp = H.chapters.fp || {};
  const { html } = H.K;
  const T = H.K.T;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-fp7')) {
    const s = document.createElement('style'); s.id = 'hf-css-fp7';
    s.textContent = `
.hfb .hf-fp7-giv{ font:700 13.5px/1.45 var(--mono); color:var(--ink); background:var(--hf-grey); border-radius:6px; padding:5px 8px; text-align:center; }
.hfb .hf-fp7-cr{ display:grid; grid-template-columns:minmax(0,1fr) 78px 14px; gap:1px 6px; align-items:center; padding:2px 4px; border:1.5px solid transparent; border-radius:6px; }
.hfb .hf-fp7-cr.hf-fp7-ok{ border-color:var(--ok); } .hfb .hf-fp7-cr.hf-fp7-no{ border-color:var(--hf-red); }
.hfb .hf-fp7-cl{ font:600 14px/1.25 var(--body); color:var(--ink); }
.hfb.hf-ar .hf-fp7-cl{ font-family:"IBM Plex Sans Arabic", var(--body); font-size:13.5px; line-height:1.4; }
.hfb .hf-fp7-in{ width:100%; box-sizing:border-box; height:30px; font:700 15px/1 var(--mono); text-align:center; padding:0 3px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); }
.hfb .hf-fp7-in:focus{ outline:2px solid var(--hf-hand); outline-offset:0; }
.hfb .hf-fp7-mark{ font:800 14px/1 var(--body); }
.hfb .hf-fp7-ok .hf-fp7-mark{ color:var(--ok); } .hfb .hf-fp7-no .hf-fp7-mark{ color:var(--hf-red); }
.hfb .hf-fp7-work{ grid-column:1 / -1; font:600 13px/1.25 var(--mono); color:var(--hf-hand); }
.hfb .hf-fp7-tab{ width:100%; border-collapse:collapse; table-layout:fixed; font-size:13.5px; line-height:1.3; color:var(--ink); }
.hfb .hf-fp7-tab th, .hfb .hf-fp7-tab td{ border:1px solid var(--hf-line); padding:4px 6px; text-align:start; vertical-align:middle; }
.hfb .hf-fp7-tab thead th{ background:var(--hf-grey); font-weight:800; }
.hfb .hf-fp7-tab tbody th{ font-weight:700; }
.hfb.hf-ar .hf-fp7-tab{ font-family:"IBM Plex Sans Arabic", var(--body); font-size:13px; line-height:1.4; }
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
      <div className="hf-fp7-giv" dir="ltr">${T(given)}</div>
      ${rows.map((r, i) => { const st = chk ? (okAt(rows, v, i) ? ' hf-fp7-ok' : ' hf-fp7-no') : '';
        return html`<div key=${i} className=${'hf-fp7-cr' + st}>
          <span className="hf-fp7-cl">${T(ar ? r[1] : r[0])}</span>
          <input className="hf-fp7-in" value=${v[i] == null ? '' : v[i]} inputMode="numeric" maxLength="7" aria-label=${r[0].replace(/<[^>]+>/g, '')}
            onInput=${e => { setV(Object.assign({}, v, { [i]: e.target.value })); setChk(false); }} />
          <span className="hf-fp7-mark">${chk ? (okAt(rows, v, i) ? '✓' : '✗') : ''}</span>
          ${chk && html`<span className="hf-fp7-work" dir="ltr">${r[3]} = <b>${r[2]}</b></span>`}
        </div>`; })}
      <div className="hf-row" style=${{ marginTop: '2px' }}>
        <button className="hf-btn solid" disabled=${!Object.keys(v).length} onClick=${() => setChk(true)}>${ar ? 'صحّح' : 'Check'}</button>
        <button className="hf-btn" onClick=${() => { const m = {}; rows.forEach((r, i) => { m[i] = String(r[2]); }); setV(m); setChk(true); }}>${ar ? 'ورّيني الحل' : 'Show me'}</button>
        ${chk && html`<span className="hf-score"><bdi dir="ltr">${right} / ${rows.length}</bdi></span>`}
      </div>
    </div>`;
  }

  const CodeH = ({ head, lines }) => html`<div className="hf-in" style=${{ display: 'grid', gap: '2px' }}><p className="hf-p small"><b>${head}</b></p><${H.K.Code} lines=${lines} /></div>`;
  // a tree from text: levels split by |, one [node] per page, keys inside. key+ = new or moved, key- = removed, ]! = over/underflow, {..} = overflow page under a leaf
  // o.stack draws the leaf pages as columns, so a wide tree stays readable on a phone; fpTree gives the wide drawing on a wide screen and the stacked one on a narrow one
  const fpTree = (spec, o) => '<div class="fpt-w">' + treeSVG(spec, o) + '</div><div class="fpt-n">' + treeSVG(spec, Object.assign({}, o, { stack: true, minW: 310 })) + '</div>';
  function treeSVG(spec, o) {
    o = o || {}; const FS = o.fs || 15, CW = FS * .6, H = 25, VG = o.vg || 34, GAP = o.stack ? 6 : 8, RH = 21;
    const lv = spec.split('|').map(l => { const out = []; l.replace(/\[([^\]]*)\](!?)((?:\{[^}]*\})*)/g, (m, k, bad, ov) => { out.push({ k: k.trim() ? k.trim().split(/\s+/).map(x => ({ t: x.replace(/[+-]$/, '').replace(/_/g, ' '), c: /\+$/.test(x) ? 'n' : /-$/.test(x) ? 'd' : '' })) : [{ t: '', c: '' }], bad: !!bad, ov: (ov.match(/\{[^}]*\}/g) || []).map(x => x.slice(1, -1).trim().split(/\s+/)) }); return m; }); return out; });
    const cw = k => Math.max(1.2, k.t.length) * CW + 6, nw = n => n.k.reduce((a, k) => a + cw(k), 0);
    const leaves = lv[lv.length - 1]; let x = 4; leaves.forEach(n => { n.w = o.stack ? Math.max(...n.k.concat(n.ov.flat().map(t => ({ t: t.replace(/[+-]$/, '') }))).map(cw)) : nw(n); n.h = o.stack ? n.k.length * RH + 3 : H; n.x = x; x += n.w + GAP; }); let W = x - GAP + 4;
    for (let d = lv.length - 2; d >= 0; d--) { let c = 0; lv[d].forEach(n => { const nk = n.k.filter(k => k.t && k.c !== 'd').length, m = Math.min(lv[d + 1].length - c, (d === lv.length - 2 && n.k.some(k => k.c === 'd') && o.keep) ? n.k.length + 1 : nk + 1); n.ch = lv[d + 1].slice(c, c + m); c += m; const a = n.ch[0], b = n.ch[n.ch.length - 1]; n.w = nw(n); n.x = a ? (a.x + b.x + b.w) / 2 - n.w / 2 : 4; }); for (let i = 1; i < lv[d].length; i++) { const p = lv[d][i - 1], n = lv[d][i]; if (n.x < p.x + p.w + 8) n.x = p.x + p.w + 8; } }
    lv.forEach(l => l.forEach(n => { W = Math.max(W, n.x + n.w + 4); }));
    const ovn = Math.max(0, ...leaves.map(n => n.ov.length)), HT = (lv.length - 1) * (H + VG) + 8 + (o.stack ? Math.max(...leaves.map(n => n.h + n.ov.reduce((a, k) => a + 10 + k.length * RH + 3, 0))) : H + ovn * (H + 10)), Y = d => 4 + d * (H + VG);
    let s = '', off = 0; const minW = o.minW || 0; if (W < minW) { off = (minW - W) / 2; W = minW; }
    const acc = 'var(--k-fp)', red = 'var(--pen)';
    lv.forEach((l, d) => l.forEach(n => { if (n.ch) { let px = n.x; const ps = [n.x]; n.k.forEach(k => { px += cw(k); if (k.c !== 'd' || n.ch.length > n.k.filter(q => q.c !== 'd').length + 1) ps.push(px); }); n.ch.forEach((c, i) => { s += `<path d="M${(ps[Math.min(i, ps.length - 1)]).toFixed(1)} ${Y(d) + H} L${(c.x + c.w / 2).toFixed(1)} ${Y(d + 1) - 1}" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" fill="none"/>`; }); } }));
    if (o.link) leaves.forEach((n, i) => { if (i < leaves.length - 1) { const y = Y(lv.length - 1) + H / 2; s += `<path d="M${n.x + n.w} ${y} h${GAP}" stroke="${acc}" stroke-width="2"/>`; } });
    const box = (n, y, ks, w, x0, bad, dash) => { let px = x0, r = `<rect x="${x0.toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="${H}" rx="4" fill="var(--paper)" stroke="${bad ? red : 'currentColor'}" stroke-width="${bad ? 2.4 : 1.3}"${dash ? ' stroke-dasharray="4 3"' : ''}/>`; ks.forEach((k, i) => { const c = cw(k); if (k.c === 'n') r += `<rect x="${(px + 1.5).toFixed(1)}" y="${y + 1.5}" width="${(c - 3).toFixed(1)}" height="${H - 3}" rx="3" fill="${acc}" fill-opacity=".24"/>`; if (i) r += `<path d="M${px.toFixed(1)} ${y} v${H}" stroke="currentColor" stroke-opacity=".35"/>`; r += `<text x="${(px + c / 2).toFixed(1)}" y="${y + H / 2 + FS * .35}" text-anchor="middle" font-size="${FS}" font-weight="700" font-family="var(--mono)" fill="${k.c === 'd' ? red : 'currentColor'}"${k.c === 'd' ? ' text-decoration="line-through"' : ''}>${k.t}</text>`; px += c; }); return r; };
    const pile = (ks, x0, y0, w, bad, dash) => { const h = ks.length * RH + 3; let r = `<rect x="${x0.toFixed(1)}" y="${y0}" width="${w.toFixed(1)}" height="${h}" rx="4" fill="var(--paper)" stroke="${bad ? red : 'currentColor'}" stroke-width="${bad ? 2.4 : 1.3}"${dash ? ' stroke-dasharray="4 3"' : ''}/>`; ks.forEach((k, i) => { const y = y0 + 1.5 + i * RH; if (k.c === 'n') r += `<rect x="${(x0 + 1.5).toFixed(1)}" y="${y}" width="${(w - 3).toFixed(1)}" height="${RH}" rx="3" fill="${acc}" fill-opacity=".24"/>`; r += `<text x="${(x0 + w / 2).toFixed(1)}" y="${y + RH / 2 + FS * .35}" text-anchor="middle" font-size="${FS}" font-weight="700" font-family="var(--mono)" fill="${k.c === 'd' ? red : 'currentColor'}"${k.c === 'd' ? ' text-decoration="line-through"' : ''}>${k.t}</text>`; }); return r; };
    lv.forEach((l, d) => l.forEach(n => { const col = o.stack && d === lv.length - 1; let oy = Y(d) + n.h; s += col ? pile(n.k, n.x, Y(d), n.w, n.bad) : box(n, Y(d), n.k, n.w, n.x, n.bad); n.ov.forEach((ks, j) => { const kk = ks.map(t => ({ t: t.replace(/[+-]$/, ''), c: /\+$/.test(t) ? 'n' : /-$/.test(t) ? 'd' : '' })), w = kk.reduce((a, k) => a + cw(k), 0), y = Y(d) + (j + 1) * (H + 10); if (col) { s += `<path d="M${n.x + 10} ${oy} v10" stroke="${acc}" stroke-width="2"/>` + pile(kk, n.x, oy + 10, n.w, false, true); oy += 10 + kk.length * RH + 3; return; } s += `<path d="M${n.x + 10} ${y - 10} v10" stroke="${acc}" stroke-width="2"/>` + box(n, y, kk, w, n.x, false, true); }); }));
    return `<svg viewBox="${(-off).toFixed(1)} 0 ${W.toFixed(1)} ${HT}" width="${Math.round(W * 1.15)}" style="max-width:100%;height:auto;display:block;margin:6px auto;color:var(--ink)" role="img" aria-label="Tree: ${spec.replace(/[+!]/g, '').replace(/"/g, '')}">${s}</svg>`;
  }

  const Tree = ({ s, o }) => html`<div className="hf-in" dir="ltr" dangerouslySetInnerHTML=${{ __html: treeSVG(s, Object.assign({ minW: 200 }, o || {})) }}></div>`;

  H.chapters.fp[7] = {
    title: 'Tree Indexes', kicker: 'Chapter 7', run: 'ISAM, B-tree, B+ tree',
    ar: { title: 'الـ Tree Indexes', kicker: 'الفصل 7', run: 'الـ ISAM والـ B-tree والـ B+ tree' },
    pages(K, kit) {
      const { H1, H2, P, UL, Hand, Def, Code, Box, Dumb, Bullets, Talk, Fireside, Chat, Fig, Sort, Match, MCQ, Reveal, Grow, Gap } = K;
      const A = kit.lang === 'ar';
      const t = (en, ar) => A ? ar : en;
      const X = (en, ar) => T(A ? ar : en);
      const L = s => '<span class="ltr">' + s + '</span>';
      const B = s => '<bdi dir="ltr">' + s + '</bdi>';
      // the doctors' questions of this lecture (quiz items with src) and the site's own practice questions (extra), with the Arabic "why" of every choice
      const lec = kit.course.lectures.find(l => l.n === 7);
      const arL = (window.AR && window.AR.fp && window.AR.fp.lectures && window.AR.fp.lectures[7]) || {};
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      const find = (list, ar, re, src) => { const i = (list || []).findIndex(x => re.test(strip(x.q)) && (src ? !!x.src : !x.src)); return i < 0 ? {} : { q: list[i], why: (ar || [])[i] }; };
      const mq = (id, re) => { const r = find(lec.quiz, arL.quiz, re, true); return html`<${MCQ} id=${id} q=${r.q} why=${r.why} />`; };
      const px = (id, re) => { const r = find(lec.extra, arL.extra, re, false); return html`<${MCQ} id=${id} q=${r.q} why=${r.why} />`; };
      const page = (el, o) => Object.assign({ el }, o || {});
      const fig = (name, en, ar, o, after) => page(html`<${H2}>${t(en, ar)}</${H2}><${Fig} name=${name} />${after || null}`, o);
      const tab = (hd, rows, cols) => html`<table className="hf-fp7-tab hf-in">${cols ? html`<colgroup>${cols.map((w, i) => html`<col key=${i} style=${{ width: w }} />`)}</colgroup>` : null}
        <thead><tr>${hd.map((h, i) => html`<th key=${i}>${T(h)}</th>`)}</tr></thead><tbody>${rows.map((r, i) => html`<tr key=${i}>${r.map((c, j) => j ? html`<td key=${j}>${T(c)}</td>` : html`<th key=${j}>${T(c)}</th>`)}</tr>`)}</tbody></table>`;
      const S = (en, ar) => ({ sec: t(en, ar) });
      const small = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      return [
        // 0 · before we start
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${P} small=${true}>${X('Last chapter in three lines:', 'الفصل اللي فات في 3 سطور:')}</${P}>
          <${UL} items=${A ? [
            'الـ <b>index</b> أزواج key و reference مترتبة بالـ key.',
            'البحث فيه binary search، وبعدين access واحد للـ data block.',
            'لو الـ index نفسه كبر، نعمله index هو كمان: <b>multilevel index</b>.'
          ] : [
            'An <b>index</b> is a list of (key, reference) pairs sorted by key.',
            'You binary-search it, then read one data block.',
            'If the index itself gets big, build an index on it: a <b>multilevel index</b>.'
          ]} />
          <${Box} kind="brain">${small('An index on an index on an index... What <b>shape</b> do you get when you draw it?', 'لو عملنا index على index على index... لو رسمتهم هيطلع <b>شكل</b> إيه؟')}</${Box}>
          <${Grow} />
          <${Talk} who="lens">${X("Lecture 7 is where the drawing questions live: Quiz 3 and Quiz 5 are both about these trees. Keep a pen and paper next to you.", 'محاضرة 7 هي بتاعة أسئلة الرسم: الـ Quiz 3 والـ Quiz 5 الاتنين على الـ trees دي. خلّي جنبك ورقة وقلم.')}</${Talk}>
        `, S('Before we start', 'قبل ما نبدأ')),
        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">7</span><span className="t">${A ? html`الفصل السابع<br/>File Processing` : html`Chapter seven<br/>File Processing`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Wide, Not Tall', 'عريضة مش طويلة')}</${H1}>
            <p className="hf-hand" style=${{ marginTop: '4px' }}>${t('ISAM, B-tree and B+ tree', 'الـ ISAM والـ B-tree والـ B+ tree')}</p></div>
          <${Talk} who="disk">${X('Every level of your tree is another trip to me. How many levels have you got?', 'كل level في الـ tree مشوار جديد ليّا. عندك كام level؟')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${X('A million keys... so about 20, if each node has two children.', 'مليون key... يعني حوالي 20، لو كل node ليها 2 children.')}</${Talk}>
          <${Talk} who="disk">${X('Give each node <b>hundreds</b> of children and it is <b>three</b>.', 'إدي كل node <b>مئات</b> الـ children وهيبقوا <b>3</b> بس.')}</${Talk}>
          <${P}>${X("In this chapter you'll grow trees by hand: split nodes, promote keys, borrow and merge, exactly as the quizzes ask.", 'في الفصل ده هتكبّر trees بإيدك: تقسم nodes، وتطلّع keys، وتستلف وتدمج، زي ما الـ quizzes بتطلب بالظبط.')}</${P}>
        `, S('Why trees?', 'ليه trees؟')),
        page(html`
          <${H1}>${t('Why not a binary tree?', 'ليه مش binary tree؟')}</${H1}>
          <${P}>${X('A <b>binary tree</b> has at most <b>2 children</b> per node. For large files it becomes <b>too high</b>: there is a limit on the children and there are not enough keys per record.', 'الـ <b>binary tree</b> كل node فيها ليها <b>2 children</b> بحد أقصى. مع الـ files الكبيرة بتبقى <b>عالية زيادة</b>: الـ children محدودة والـ keys في كل record قليلة.')}</${P}>
          <${P} small=${true}>${X('So the lecture gives you two better trees:', 'فالمحاضرة بتديك نوعين أحسن:')}</${P}>
          <${UL} items=${A ? ['الـ <b>ISAM</b>، يعني Indexed Sequential Access Method: tree <b>ثابتة</b>.', 'الـ <b>B-tree</b> وأختها الـ <b>B+ tree</b>: بتكبر وتصغر و <b>متوازنة</b> دايمًا.'] : ['<b>ISAM</b>, the Indexed Sequential Access Method: a <b>static</b> tree.', 'The <b>B-tree</b> and its sister the <b>B+ tree</b>: they grow, shrink and stay <b>balanced</b>.']} />
          <${Def}>${X('The upper nodes are the <b>non-leaf pages</b>. The bottom level is the <b>leaf pages</b>.', 'الـ nodes اللي فوق اسمها <b>non-leaf pages</b>. والمستوى اللي تحت خالص هو الـ <b>leaf pages</b>.')}</${Def}>
          <${Grow} />
          <${Hand}>${t('one node = one disk page, so one level = one disk read', 'كل node هي disk page، فكل level = قراية من الـ disk')}</${Hand}>
        `),

        // 3 · ISAM
        page(html`
          <${H1}>${t('ISAM: the tree that never moves', 'الـ ISAM: الـ tree اللي مش بتتحرك')}</${H1}>
          <${UL} items=${A ? [
            'كل node هي <b>disk page</b>، وكل الداتا في الـ <b>leaf pages</b>.',
            'الـ index entry وظيفته يوجّه البحث:' + L('&lt;search key value, page id&gt;'),
            'وممكن الـ data records تبقى في file لوحدها، والـ leaf pages فيها:' + L('&lt;key, rid&gt;')
          ] : [
            'Each node is a <b>disk page</b>; all the data resides in the <b>leaf pages</b>.',
            'An index entry is <b>&lt;search key value, page id&gt;</b>: it directs the search.',
            'The data records can live in a separate file; the leaf pages then hold <b>&lt;key, rid&gt;</b> pairs.'
          ]} />
          <${Def}>${X('ISAM is a <b>static structure</b>: only the leaf nodes change, the non-leaf index does not.', 'الـ ISAM <b>static structure</b>: الـ leaf nodes بس اللي بتتغير، والـ index اللي فوق لأ.')}</${Def}>
          <${Grow} />
          <${Talk} who="table">${X('So what happens when my leaf is full and nobody is allowed to change the index?', 'طيب لو الـ leaf بتاعتي اتملت ومحدش مسموح له يغيّر الـ index؟')}</${Talk}>
          <${Talk} who="disk" flip=${true}>${X('You go to an <b>overflow page</b>, chained to your leaf.', 'هتروح <b>overflow page</b> مربوطة بالـ leaf بتاعتك.')}</${Talk}>
        `, S('ISAM', 'الـ ISAM')),
        page(html`
          <${H2}>${t('Search, insert, delete', 'الـ search والـ insert والـ delete')}</${H2}>
          <${UL} items=${A ? [
            '<b>الـ search</b>: ابدأ من الـ root وانزل في الـ sub-tree اللي الـ search key بيقول عليها.',
            '<b>الـ insert</b>: لاقي الـ page وضيف الـ record. لو مليانة، ضيف <b>overflow page</b> مربوطة بـ pointer بالـ primary page.',
            '<b>الـ delete</b>: لاقي الـ record وامسحه. الـ <b>overflow page</b> لو فضيت بتتشال، والـ <b>leaf page</b> لو فضيت بتفضل للإضافات الجاية.'
          ] : [
            '<b>Search</b>: start at the root and go down the sub-tree the search key points to.',
            '<b>Insert</b>: find the page and add the record. If it is full, add an <b>overflow page</b>, chained with a pointer to the primary page.',
            '<b>Delete</b>: find the record and remove it. An empty <b>overflow</b> page is removed; an empty <b>leaf</b> page is kept for future insertions.'
          ]} />
          <${Box} kind="watch">${small('After deleting 51, the value 51 can <b>still appear in the index levels</b> but not in a leaf. That is normal, not a mistake in your drawing.', 'بعد ما نمسح 51، ممكن القيمة دي <b>تفضل ظاهرة في الـ index</b> وهي مش في الـ leaf. ده طبيعي، مش غلطة في رسمتك.')}</${Box}>
          <${Grow} />
          <${P} small=${true}>${X('Overflow pages reduce efficiency: they are <b>scanned sequentially</b>. So ISAM is created with about <b>20% free space</b> in the leaves.', 'الـ overflow pages بتقلل الكفاءة لأنها بتتقرا <b>sequentially</b>. فبنعمل الـ ISAM ونسيب حوالي <b>20% فاضي</b> في الـ leaves.')}</${P}>
        `),
        fig('fp-isam', 'Insert 23, 48, 41, 42 and delete', 'ضيف 23 و 48 و 41 و 42 وبعدين امسح'),
        page(html`
          <${H2}>${t('ISAM: good or bad?', 'الـ ISAM: ميزة ولا عيب؟')}</${H2}>
          <${P} small=${true}>${X('A written question asks for both lists. Tap <b>A</b> advantage or <b>D</b> disadvantage.', 'سؤال الكتابة بيطلب الاتنين. دوس <b>A</b> للميزة أو <b>D</b> للعيب.')}</${P}>
          <${Sort} id="isam" bins=${[['A', t('Advantage', 'ميزة')], ['D', t('Disadvantage', 'عيب')]]} items=${A ? [
            ['أحسن من الـ binary search على الـ sequential files', 0], ['الـ overflow pages بتتقرا sequentially', 1], ['كويسة للـ files الصغيرة أو قليلة التعديل', 0], ['الـ index pages مش محتاجة lock', 0], ['حوالي 20% من الـ leaves فاضية', 1], ['كويسة في الـ equality والـ range search', 0]
          ] : [
            ['Improves on binary searches of sequential files', 0], ['Overflow pages are sequentially scanned', 1], ['Efficient for small or low-update files', 0], ['Index pages do not have to be locked', 0], ['About 20% free space in the leaves', 1], ['Good for equality and range searches', 0]
          ]} />
          <${Grow} />
          <${Hand}>${t('no locks on index pages = many users at once (concurrency)', 'من غير lock على الـ index = ناس كتير في نفس الوقت (concurrency)')}</${Hand}>
        `),

        // 7 · B-tree
        page(html`
          <${H1}>${t('The B-tree', 'الـ B-tree')}</${H1}>
          <${Def}>${X('A <b>balanced</b> tree structure with all branches of <b>equal length</b>. A node can have <b>many children</b>, depending on the disk block.', 'tree <b>متوازنة</b> وكل الفروع <b>طولها واحد</b>. والـ node ممكن يبقى ليها <b>children كتير</b> حسب الـ disk block.')}</${Def}>
          <${UL} items=${A ? [
            'عملية أكتر للـ indexing: بتحافظ على التوازن بسهولة، وبتشيل keys كتير في records قليلة.',
            'أحسن حاجة للـ <b>files الكبيرة أو اللي بتتعدل كتير</b>.',
            'الـ overflow مش مشكلة بسبب التوازن.',
            'التمن: شوية <b>overhead</b> في صيانة الـ tree.'
          ] : [
            'More realistic for indexing files: it keeps its balance easily and stores many keys in a few records.',
            'Best for <b>large or dynamic files</b> (many updates).',
            'Overflow is not a problem, thanks to the balancing.',
            'The price: some <b>overhead</b> in maintaining the tree.'
          ]} />
          <${Grow} />
          <${Hand} red=${true}>${t('ISAM: small, quiet files. B-tree: big, busy files.', 'الـ ISAM للـ files الصغيرة الهادية، والـ B-tree للكبيرة اللي بتتعدل كتير.')}</${Hand}>
        `, S('The B-tree', 'الـ B-tree')),
        page(html`
          <${H2}>${t('A B-tree of order m: the five rules', 'الـ B-tree من order m: القواعد الخمسة')}</${H2}>
          <${UL} items=${A ? [
            'كل page ليها <b>m</b> children <b>بحد أقصى</b>.',
            'كل page غير الـ root والـ leaves ليها <b>على الأقل</b> ' + B('<b>⌈m/2⌉</b>') + ' children.',
            'الـ root ليها <b>2</b> children على الأقل (إلا لو هي leaf).',
            'كل الـ leaves على <b>نفس الـ level</b>.',
            'مستوى الـ leaves بيعمل index <b>كامل ومترتب</b> للـ data file.'
          ] : [
            'Every page has a <b>maximum of m</b> children.',
            'Every page, except the root and the leaves, has <b>at least ⌈m/2⌉</b> children.',
            'The root has at least <b>two</b> children (unless it is a leaf).',
            'All the leaves appear on the <b>same level</b>.',
            'The leaf level forms a <b>complete, ordered index</b> of the data file.'
          ]} />
          <${Desk} id="order" given="keys in a node = children − 1" rows=${[
            ['m = 5: most keys in a node', 'لما m = 5: أكبر عدد keys في node', 4, '5 - 1'], ['m = 5: fewest children', 'لما m = 5: أقل عدد children', 3, 'ceil(5 / 2)'], ['m = 5: fewest keys', 'لما m = 5: أقل عدد keys', 2, '3 - 1']
          ]} />
        `),
        page(html`
          <${Box} kind="watch" title=${t('Two drawings of "order 5" ‡', 'رسمتين لـ "order 5" ‡')}>${small('Slide 17 repeats each parent key as the <b>largest key of its child</b>, with up to 5 keys in a leaf:', 'سلايد 17 بيكرر كل key في الـ parent كـ <b>أكبر key في الـ child</b>، ولحد 5 keys في الـ leaf:')}</${Box}>
          <${Code} lines=${['[10 20 30 64]', '[1 3 4 7 10] [12 13 15 20]', '[21 22 23 24 30] [32 33 35 47 64]']} />
          <${P} small=${true}>${X('The insertion slides and the board use the usual form: at most <b>m − 1 = 4 keys</b>, and a promoted key is <b>not repeated</b>.', 'لكن سلايدز الـ insertion والسبورة بيستخدموا الشكل المعتاد: <b>4 keys بحد أقصى</b>، والـ key اللي بيطلع <b>مش بيتكرر</b>.')}</${P}>
          <${Tree} s="[60] | [40 50] [70 80]" />
          <${Grow} />
          <${Hand} red=${true}>${t("in the exam, use the board's form", 'في الامتحان امشي على شكل السبورة')}</${Hand}>
        `),

        // 10 · depth
        page(html`
          <${H1}>${t('How deep can it get?', 'أعمق حاجة توصلها كام؟')}</${H1}>
          <${P} small=${true}>${X('The tree is deepest when it is as <b>empty</b> as allowed: every node has the <b>minimum</b> number of children.', 'الـ tree بتبقى أعمق ما يمكن لما تبقى <b>فاضية</b> على قد ما مسموح: كل node فيها <b>الحد الأدنى</b> من الـ children.')}</${P}>
          ${tab(A ? ['الـ level', 'أقل عدد'] : ['Level', 'At least'], [[A ? '1 (الـ root)' : '1 (root)', '2'], ['2', '<bdi dir="ltr">2·⌈m/2⌉</bdi>'], ['3', '<bdi dir="ltr">2·⌈m/2⌉²</bdi>'], ['d', '<bdi dir="ltr">2·⌈m/2⌉<sup>d−1</sup></bdi>']], ['40%', '60%'])}
          <${P} small=${true}>${X('With N keys in the leaves:', 'لو عندنا N من الـ keys في الـ leaves:')}</${P}>
          <div className="hf-fp7-giv" dir="ltr">${T('N ≥ 2·(m/2)<sup>d−1</sup><br><b>d ≤ 1 + log<sub>m/2</sub>(N/2)</b>')}</div>
          <${Grow} />
          <${Box} kind="exam" title=${t('Quiz 3 and Quiz 5, part (iv)', 'الجزء (iv) في Quiz 3 و Quiz 5')}>${small('"Deduce the relation between the most level (d), the number of keys (N) and the order m": write this table, then the two lines.', 'لو طلب "Deduce the relation between d, N and m": اكتب الجدول ده وبعده السطرين.')}</${Box}>
        `, S('Worst-case depth', 'أسوأ عمق')),
        fig('fp-depth', 'Try other sizes', 'جرّب أحجام تانية'),
        page(html`
          <${Box} kind="pencil" title=${t('With a calculator', 'بالآلة الحاسبة')}>${small('Your calculator has no log₂₅₆? Divide: <b>ln x / ln base</b>.', 'الآلة الحاسبة مفيهاش log للـ base ده؟ اقسم:' + L('ln x / ln base'))}</${Box}>
          <${P} small=${true}>${X('<b>Slide</b>: N = 1,000,000 and m = 512.', '<b>السلايد</b>:' + L('N = 1,000,000 ; m = 512'))}</${P}>
          <${Reveal} id="d1"><${Code} lines=${['d <= 1 + log256(500000)', '   = 1 + 13.122 / 5.545 = 3.37', 'at most 3 levels']} /></${Reveal}>
          <${P} small=${true}>${X('<b>Quiz</b>: N = 10,000 and m = 128.', '<b>الـ Quiz</b>:' + L('N = 10,000 ; m = 128'))}</${P}>
          <${Reveal} id="d2"><${Code} lines=${['d <= 1 + log64(5000)', '   = 1 + 8.517 / 4.159 = 3.05', 'at most 3 levels']} /></${Reveal}>
          <${Grow} />
          <${Talk} who="disk" flip=${true}>${X('A million keys, three reads. Now we are talking.', 'مليون key وتلات قرايات. هو ده الكلام.')}</${Talk}>
          <${Hand}>${t('d is a whole number, so round DOWN: d ≤ 3.37 means 3', 'الـ d رقم صحيح فقرّب لتحت: 3.37 يعني 3')}</${Hand}>
        `),

        // 13 · B-tree insertion
        page(html`
          <${H1}>${t('Insert into a B-tree', 'الإضافة في الـ B-tree')}</${H1}>
          <${P} small=${true}>${X('<b>Case 1</b>: there is an empty place. Put the key in its sorted position. Finished.', '<b>الحالة 1</b>: فيه مكان فاضي. حط الـ key في ترتيبه وخلاص.')}</${P}>
          <${P} small=${true}>${X('<b>Case 2</b>: no empty place, <b>overflow</b>. <b>Split</b> the node in two and <b>promote the middle key</b> to the parent. If the parent is full too, it splits as well, possibly up to the root.', '<b>الحالة 2</b>: مفيش مكان، يعني <b>overflow</b>. <b>اقسم</b> الـ node اتنين و <b>طلّع الـ middle key</b> للـ parent. ولو الـ parent مليان بيتقسم هو كمان، وممكن لحد الـ root.')}</${P}>
          <${Hand}>${t("the board's example: order 5, insert 80", 'مثال السبورة: order 5، ضيف 80')}</${Hand}>
          <${Tree} s="[40 50 60 70 80+]!" />
          <${Tree} s="[60+] | [40 50] [70 80]" />
          <${Grow} />
          <${Hand} red=${true}>${t('5 keys, middle = the 3rd. It LEAVES the node.', 'الـ keys بقوا 5، والـ middle هو التالت. وبيسيب الـ node خالص.')}</${Hand}>
        `, S('Inserting into a B-tree', 'الإضافة في الـ B-tree')),
        fig('fp-btree-ins', 'Step through the slides', 'امشي مع السلايدز خطوة خطوة'),
        page(html`
          <${Box} kind="pencil" title=${t('Your turn', 'دورك')}>${small('B-tree of order 5 (at most 4 keys). Insert <b>25</b>, then <b>5</b>. Numbers are ours.', 'عندك B-tree من order 5 (4 keys بحد أقصى). ضيف <b>25</b> وبعدين <b>5</b>. ')}</${Box}>
          <${Tree} s="[10 20 30 40]" />
          <${Reveal} id="bt1" label=${t('Show insert 25', 'ورّيني إضافة 25')}>${small('10 20 <b>25</b> 30 40: overflow, the middle key 25 moves up.', 'بقوا 5 keys: الـ middle key 25 بيطلع لفوق.')}<${Tree} s="[25+] | [10 20] [30 40]" /></${Reveal}>
          <${Reveal} id="bt2" label=${t('Show insert 5', 'ورّيني إضافة 5')}>${small('There is an empty place in the left node: case 1.', 'فيه مكان فاضي في الـ node الشمال: الحالة 1.')}<${Tree} s="[25] | [5+ 10 20] [30 40]" /></${Reveal}>
          <${Hand}>${t('a tree grows taller only when the ROOT splits', 'الـ tree بتزيد level لما الـ root يتقسم')}</${Hand}>
        `),

        // 16 · B+ tree
        page(html`
          <${H1}>${t('The B+ tree', 'الـ B+ tree')}</${H1}>
          <${Def}>${X('A <b>B+ tree</b> is a B-tree in which the <b>data records are in the leaf nodes</b>, and faster sequential access is possible.', 'الـ <b>B+ tree</b> هي B-tree بس الـ <b>data records كلها في الـ leaf nodes</b>، والـ sequential access فيها أسرع.')}</${Def}>
          <${Tree} s="[30] | [10 20] [30 40]" o=${{ link: true }} />
          <${UL} items=${A ? [
            'الـ leaves مربوطة ببعض في <b>linked list</b>.',
            'الـ keys اللي فوق <b>بتوجّه</b> البحث بس، وبتتكرر تحت.',
            'كل بحث بينزل لحد leaf.'
          ] : [
            'The leaves are connected as a <b>linked list</b>.',
            'The upper keys only <b>direct</b> the search; they are repeated below.',
            'Every search goes down to a leaf.'
          ]} />
          <${Grow} />
          <${Talk} who="table">${X('Range search? Find the first leaf, then just walk along the list.', 'عايز range؟ لاقي أول leaf وبعدين امشي على الـ list.')}</${Talk}>
        `, S('The B+ tree', 'الـ B+ tree')),
        page(html`${mq('internal', /points to another node/i)}<${Grow} /><${Hand}>${t('asked twice: May 2023 and the revision sheet', 'اتسأل مرتين: May 2023 وورقة الـ revision')}</${Hand}>`),
        page(html`${mq('link', /link the leaf nodes/i)}<${Gap} h=${6} />${mq('cx', /search has the complexity/i)}<${Grow} /><${Talk} who="table" flip=${true}>${X('From the board: "linked list, and all keys reside in the leaf nodes".', 'من السبورة:' + L('"linked list and all keys reside in the leaf nodes"'))}</${Talk}>`),
        page(html`
          <${H2}>${t('How much fits in a node?', 'الـ node بتشيل كام؟')}</${H2}>
          <${P} small=${true}>${X('Questions describe the size in <b>three different ways</b>. Translate first, draw second.', 'الأسئلة بتوصف الحجم بـ <b>3 طرق مختلفة</b>. ترجم الأول، وبعدين ارسم.')}</${P}>
          ${tab(A ? ['السؤال بيقول', 'أكبر عدد keys', 'أقل عدد'] : ['The question says', 'Most keys', 'Fewest'], A ? [
            ['<bdi dir="ltr">n pointers</bdi> في الـ node', '<bdi dir="ltr">n − 1</bdi>', 'الـ leaf: <bdi dir="ltr">⌈(n−1)/2⌉</bdi>'],
            ['<bdi dir="ltr">order m</bdi> (B-tree)', '<bdi dir="ltr">m − 1</bdi>', '<bdi dir="ltr">⌈m/2⌉ − 1</bdi>'],
            ['<bdi dir="ltr">order d</bdi> (B+ tree)', '<bdi dir="ltr">2d</bdi>', '<bdi dir="ltr">d</bdi>']
          ] : [
            ['n pointers fit in a node', 'n − 1', 'leaf: ⌈(n−1)/2⌉'], ['order m (B-tree)', 'm − 1', '⌈m/2⌉ − 1'], ['order d (B+ tree)', '2d', 'd']
          ], ['44%', '24%', '32%'])}
          <${P} small=${true}>${X('In a B+ tree with n pointers, a non-leaf node has at least ⌈n/2⌉ pointers.', 'وفي الـ B+ tree الـ non-leaf node فيها على الأقل:' + L('⌈n/2⌉ pointers'))}</${P}>
          <${Grow} />
          <${Box} kind="watch">${small('‡ The same tree is "order d = 4" in Quiz 3 and "order d = 2" in Quiz 5. Both mean <b>at most 4 entries</b> in a page: count the boxes in the drawing.', '‡ نفس الـ tree مكتوب عليها "d = 4" في Quiz 3 و "d = 2" في Quiz 5. والاتنين معناهم <b>4 entries بحد أقصى</b>: عدّ المربعات في الرسمة.')}</${Box}>
        `),

        // 21 · B+ insertion
        page(html`
          <${H1}>${t('Insert into a B+ tree', 'الإضافة في الـ B+ tree')}</${H1}>
          <${P} small=${true}>${X('Find the correct leaf <b>L</b>. Enough space? Put the entry there, done. Else:', 'لاقي الـ leaf المناسبة <b>L</b>. فيها مكان؟ حط الـ entry وخلاص. مفيش؟')}</${P}>
          <${Def}>${X('<b>Split the leaf: copy up.</b> Redistribute evenly into L and L2, put the middle key in L2, and <b>copy</b> it to the parent. It <b>stays in the leaf</b>.', '<b>الـ leaf split: يعني copy up.</b> وزّع بالتساوي على L و L2، والـ middle key في L2، و <b>انسخه</b> في الـ parent: <b>بيفضل في الـ leaf</b>.')}</${Def}>
          <${Def}>${X('<b>Split an index node: push up.</b> Redistribute evenly, but the middle key <b>moves</b> up: it appears <b>only once</b> in the index.', '<b>الـ index split: يعني push up.</b> الـ middle key <b>بيتنقل</b> لفوق وبيظهر <b>مرة واحدة بس</b>.')}</${Def}>
          <${Hand}>${t('at most 4 entries, insert 25 into [10 20 30 40]:', 'الحد الأقصى 4، وعايزين نضيف 25 للـ leaf اللي فيها 10 و 20 و 30 و 40:')}</${Hand}>
          <${Tree} s="[25+] | [10 20] [25+ 30 40]" o=${{ link: true }} />
          <${Grow} />
          <${Hand} red=${true}>${t('compare with the B-tree page: there, 25 left the leaf', 'قارنها بصفحة الـ B-tree: هناك الـ 25 سابت الـ leaf')}</${Hand}>
        `, S('Inserting into a B+ tree', 'الإضافة في الـ B+ tree')),
        fig('fp-bplus-ins', 'Insert 16, then 8', 'ضيف 16 وبعدين 8'),
        page(html`
          <${Fireside} sub=${t('Tonight: Copy Up and Push Up. One word apart, one mark apart.', 'قعدة الليلة: الـ Copy Up والـ Push Up. الفرق كلمة، والكلمة بدرجة.')} />
          <${Chat} names=${[t('Copy up', 'الـ Copy up'), t('Push up', 'الـ Push up')]} lines=${A ? [
            [0, 'لما <b>leaf</b> في B+ tree تتقسم بينادوني أنا. ببعت <b>نسخة</b> من الـ middle key للـ parent.'],
            [1, 'نسخة؟ ليه متبعتوش هو نفسه وخلاص؟'],
            [0, 'لأن الـ leaves فيها <b>كل الـ data entries</b>. لو الـ key مشي، الـ record بتاعه ضاع.'],
            [1, 'مفهوم. أنا بشتغل فوق، في الـ <b>index nodes</b>. هناك الـ key مجرد علامة طريق، فبنقله ومش محتاج أسيب نسخة.'],
            [0, 'يعني الـ key بتاعك بيظهر مرة واحدة بس.']
          ] : [
            [0, 'When a <b>leaf</b> of a B+ tree splits, they call me. I send a <b>copy</b> of the middle key to the parent.'],
            [1, 'A copy? Why not just send the key?'],
            [0, 'Because the leaves hold <b>all the data entries</b>. If the key left, its record would be lost.'],
            [1, 'Fair. I work upstairs, on the <b>index nodes</b>. A key there is only a road sign, so I move it and leave nothing behind.'],
            [0, 'So your key shows up only once.']
          ]} />
        `, S('Copy up vs push up', 'الـ copy up والـ push up')),
        page(html`
          <${Chat} names=${[t('Copy up', 'الـ Copy up'), t('Push up', 'الـ Push up')]} start=${5} lines=${A ? [
            [1, 'بالظبط، مرة واحدة في الـ index. وساعات بنشتغل ورا بعض: ضيف 8 في مثال السلايدز.'],
            [0, 'صح: الـ leaf بتتقسم، فبعمل <b>copy up للـ 5</b>...'],
            [1, '...والـ root يبقى فيه 5 keys، فبعمل <b>push up للـ 17</b>، والـ tree تزيد level.'],
            [0, 'وفي الـ B-tree؟'],
            [1, 'هناك كله <b>بيتنقل</b>، حتى من الـ leaf. مفيش نسخ خالص.']
          ] : [
            [1, 'Exactly once in the index. And sometimes we work back to back: insert 8 in the slides\' example.'],
            [0, 'Right: the leaf splits, so I <b>copy up 5</b>...'],
            [1, '...the root then holds five keys, so I <b>push up 17</b>, and the tree gets one level taller.'],
            [0, 'And in a B-tree?'],
            [1, 'There everything <b>moves</b>, even from a leaf. No copies at all.']
          ]} />
          <${Grow} />
          <${Box} kind="exam" title=${t('Written question', 'سؤال كتابة')}>${small('"Explain the difference between copy up and push up": leaf or index node, stays or moves, and why (all data entries must stay in the leaves).', 'لو السؤال عن الفرق بينهم: leaf ولا index node، بيفضل ولا بيتنقل، وليه (لأن كل الـ data entries لازم تفضل في الـ leaves).')}</${Box}>
        `),

        // 25 · deletion
        page(html`
          <${H1}>${t('Delete from a B+ tree', 'المسح من الـ B+ tree')}</${H1}>
          <${P} small=${true}>${X('Start at the root, find leaf L, remove the entry. Still <b>at least half-full</b>? Done. Only <b>d − 1</b> entries left is an <b>underflow</b>:', 'ابدأ من الـ root ولاقي الـ leaf وامسح الـ entry. لسه <b>نصها مليان على الأقل</b>؟ خلاص. لو بقى فيها ' + B('<b>d − 1</b>') + ' بس يبقى <b>underflow</b>:')}</${P}>
          <${UL} items=${A ? [
            '<b>الأول: استلف</b> (redistribute) من <b>sibling</b>، يعني node جنبها ليها <b>نفس الـ parent</b>. والـ key اللي في الـ parent بيتغير.',
            '<b>منفعش؟ ادمج</b> (merge) الاتنين، وامسح من الـ parent الـ entry بتاع واحدة فيهم.',
            '<b>الـ merge ممكن يطلع لفوق</b> لحد الـ root، والارتفاع يقل. وبين الـ index pages بنعمل <b>pull down</b> للـ key بتاع الـ parent.'
          ] : [
            '<b>First, borrow</b> (redistribute) from a <b>sibling</b>: an adjacent node with the <b>same parent</b>. The key in the parent changes.',
            '<b>Not possible? Merge</b> the two, and delete the entry pointing to one of them from the parent.',
            '<b>A merge can climb</b> to the root and decrease the height. Between index pages the parent\'s key is <b>pulled down</b>.'
          ]} />
          <${Grow} />
          <${Box} kind="watch">${small('Cousins don\'t count: a neighbour under a <b>different parent</b> is not a sibling.', 'ولاد العم مش محسوبين: الـ node اللي جنبك بس ليها <b>parent تاني</b> مش sibling.')}</${Box}>
        `, S('Deleting from a B+ tree', 'المسح من الـ B+ tree')),
        fig('fp-bplus-del', 'Delete 19, 20 and 24', 'امسح 19 و 20 و 24'),
        page(html`
          <${Box} kind="pencil" title=${t('What happens next?', 'هيحصل إيه؟')}>${small('B+ tree, d = 2 (2 to 4 entries). Tap <b>OK</b> nothing more, <b>B</b> borrow, <b>M</b> merge.', 'عندك B+ tree والـ d = 2 (من 2 لـ 4 entries). دوس <b>OK</b> خلاص، أو <b>B</b> استلف، أو <b>M</b> ادمج.')}</${Box}>
          <${Sort} id="del" bins=${[['OK', t('Done', 'خلاص')], ['B', t('Borrow', 'استلف')], ['M', t('Merge', 'ادمج')]]} items=${A ? [
            ['الـ leaf فضل فيها 3', 0], ['الـ leaf فضل فيها 1، والـ sibling فيها 4', 1], ['الـ leaf فضل فيها 1، والـ sibling فيها 2', 2], ['الـ leaf فضل فيها 2', 0], ['الـ leaf فضل فيها 1، والـ sibling فيها 3', 1], ['الـ index page فضل فيها 1، والـ sibling فيها 2', 2]
          ] : [
            ['The leaf keeps 3 entries', 0], ['The leaf keeps 1; its sibling has 4', 1], ['The leaf keeps 1; its sibling has 2', 2], ['The leaf keeps 2 entries', 0], ['The leaf keeps 1; its sibling has 3', 1], ['An index page keeps 1 key; its sibling has 2', 2]
          ]} />
          <${Grow} />
          <${Hand}>${t("the board's summary for both trees: at least the minimum → done; else borrow, else merge", 'ملخص السبورة للاتنين: لو الحد الأدنى موجود خلاص، لو لأ استلف، لو منفعش ادمج')}</${Hand}>
        `),
        page(html`
          <${Dumb} qa=${A ? [
            ['ليه بنستلف الأول ومش بندمج على طول؟', 'لأن الاستلاف بيغيّر key واحد في الـ parent وخلاص. الـ merge بيشيل key من الـ parent، فممكن هو كمان يعمل underflow والموضوع يطلع لفوق.'],
            ['مسحت key وهو لسه مكتوب في الـ index. غلط؟', 'لأ. الـ keys اللي فوق علامات طريق بس. بنغيّرها لما نستلف أو ندمج.'],
            ['في السلايدز الـ leaf مرة "14 15" ومرة "14 16". أنهي الصح؟ ‡', 'دي غلطة كتابة بين سلايدز الـ insertion والـ deletion، ومش بتغيّر الطريقة.']
          ] : [
            ['Why borrow first instead of merging right away?', 'Borrowing changes one key in the parent and stops. A merge removes a key from the parent, so the parent can underflow too and the work climbs up the tree.'],
            ['I deleted a key but it is still in the index. Wrong?', 'No. The upper keys are only road signs. They change when you borrow or merge.'],
            ['The slides show a leaf as "14 15" and later "14 16". Which is right? ‡', 'It is a typing slip between the insertion and the deletion slides; it does not change the method.']
          ]} />
        `),

        // 29 · comparison
        page(html`
          <${H2}>${t('B-tree or B+ tree?', 'الـ B-tree ولا الـ B+ tree؟')}</${H2}>
          ${tab(['', 'B-tree', 'B+ tree'], A ? [
            ['الـ pointers للداتا', 'في <b>كل الـ levels</b>', 'في الـ <b>leaves بس</b>'], ['keys متكررة', 'لأ، بس محتاجة <b>pointers زيادة</b>', 'أيوه، في الـ leaves'], ['الـ leaf split', 'الـ key <b>بيتنقل</b>', 'الـ key <b>بيتنسخ</b>'], ['الـ leaves', 'مش مربوطة', '<b>linked list</b>'], ['الـ sequential access', 'أبطأ', '<b>أسرع</b>']
          ] : [
            ['Pointers to data records', 'at <b>all levels</b>', 'only at the <b>leaf level</b>'], ['Repeated keys', 'none, but it needs <b>additional pointers</b>', 'yes, <b>redundant</b> key values'], ['Leaf split', 'middle key <b>moves</b> up', 'middle key is <b>copied</b> up'], ['Leaves', 'not linked', 'a <b>linked list</b>'], ['Sequential access', 'slower', '<b>faster</b>']
          ], ['32%', '34%', '34%'])}
          <${Grow} />
          <${Box} kind="exam" title=${t('Quiz 3 and Quiz 5, part (v)', 'الجزء (v) في Quiz 3 و Quiz 5')}>${small('"What are the main differences between B-Tree and B+ Tree?" The first two rows are the slide\'s own answer.', 'سؤال الفروق بين الاتنين: أول صفين هما إجابة السلايد نفسه.')}</${Box}>
        `, S('B-tree vs B+ tree', 'الـ B-tree والـ B+ tree')),

        // 30 · quiz ex 1
        page(html`
          <${H1}>${t('The quiz, exercise 1', 'الـ Quiz، التمرين 1')}</${H1}>
          <${P} small=${true}>${X('<b>Three pointers</b> fit in one node, and the records arrive in this order:', 'الـ node فيها <b>3 pointers</b>، والـ records بتيجي بالترتيب ده:')}</${P}>
          <div className="hf-fp7-giv" dir="ltr">Sundin, Fleury, Bure, Lindros, Federov</div>
          <${UL} items=${A ? ['ارسم الـ B-tree والـ B+ tree.', 'وبعدين ضيف <b>Yashin</b>.', 'وبعدين امسح <b>Fleury</b>.'] : ['Draw the B-tree and the B+ tree.', 'Then insert <b>Yashin</b>.', 'Then delete <b>Fleury</b>.']} />
          <${Box} kind="pencil" title=${t('Before you turn the page', 'قبل ما تقلب الصفحة')}>${small('How many <b>keys</b> fit in a node? And which key goes up first?', 'كام <b>key</b> بيدخل في الـ node؟ وأنهي key هيطلع الأول؟')}
            <${Reveal} id="q1">${small('3 pointers → <b>2 keys</b>. Bure, Fleury, Sundin overflow: <b>Fleury</b>, the middle one alphabetically, goes up.', 'الـ 3 pointers معناهم <b>2 keys</b>. لما يبقوا Bure و Fleury و Sundin بيحصل overflow، و <b>Fleury</b> هو اللي في النص بالترتيب الأبجدي فبيطلع.')}</${Reveal}></${Box}>
          <${Grow} />
          <${Hand} red=${true}>${t('names? the order is alphabetical', 'لو أسامي يبقى الترتيب أبجدي')}</${Hand}>
        `, S('The quiz, solved', 'الـ Quiz محلول')),
        fig('fp-quiz-names', 'Both trees, step by step', 'الـ trees الاتنين خطوة خطوة'),
        page(html`
          <${H1}>${t('The quiz, exercise 2', 'الـ Quiz، التمرين 2')}</${H1}>
          <${P} small=${true}>${X('A B+ tree with at most <b>4 entries</b> per page (d = 2). <b>Every part starts again from this tree</b>:', 'عندك B+ tree فيها <b>4 entries</b> بحد أقصى في الـ page (d = 2). و <b>كل جزء بيبدأ من الـ tree دي من جديد</b>:')}</${P}>
          <${Code} lines=${['root   [50]', 'index  [8 18 32 40]   [73 85]', 'leaves [1 2 5 6] [8 10] [18 27]', '       [32 39] [41 45]', '       [52 58] [73 80] [91 99]']} />
          <${UL} items=${A ? ['ضيف 9.', 'ضيف 3، وكام page read و page write؟', 'امسح 8 (جرّب الـ sibling الشمال).', 'امسح 8 (جرّب الـ sibling اليمين).', 'ضيف 46 وبعدين امسح 52.'] : ['Insert 9.', 'Insert 3. How many page reads and writes?', 'Delete 8, checking the left sibling.', 'Delete 8, checking the right sibling.', 'Insert 46, then delete 52.']} />
          <${Grow} />
          <${Hand} red=${true}>${t('part 2: 5 page writes, 4 page reads, 2 new pages', 'الجزء التاني: 5 page writes و 4 page reads و 2 new pages')}</${Hand}>
        `),
        fig('fp-quiz-bplus', 'Parts 1 to 5', 'الأجزاء من 1 لـ 5'),
        page(html`
          <${Box} kind="pencil" title=${t('One more: delete 91', 'كمان واحد: امسح 91')}>${small('Part 6 of the quiz. The model answer cancels it, so the solution is ours. Start from the original tree.', 'ده الجزء 6 في الـ quiz. الـ model answer لاغيه، فالحل من عندنا. ابدأ من الـ tree الأصلية.')}</${Box}>
          <${Reveal} id="q6a" label=${t('Step 1: the leaf', 'الخطوة 1: الـ leaf')}>${small('[99] underflows. Its sibling [73 80] is at the minimum, so <b>merge</b> and remove 85 from the parent. The index page keeps only 73: underflow.', 'فضل 99 لوحدها فـ underflow. والـ sibling على الحد الأدنى، فـ <b>merge</b> ونشيل 85 من الـ parent. الـ index page فضل فيها 73 بس: underflow.')}</${Reveal}>
          <${Reveal} id="q6b" label=${t('Step 2: the index page', 'الخطوة 2: الـ index page')}>${small('Its sibling [8 18 32 40] can lend: 50 comes down, 40 goes up.', 'الـ sibling بتاعها فيها 4 فتقدر تسلّف: الـ 50 بتنزل والـ 40 بتطلع.')}<${Code} lines=${['root   [40]', 'index  [8 18 32]   [50 73]', 'leaves [1 2 5 6] [8 10] [18 27]', '       [32 39]', '       [41 45] [52 58] [73 80 99]']} /></${Reveal}>
          <${Grow} />
          <${Hand}>${t('parts 7 and 8 are solved in Past papers', 'الجزء 7 والجزء 8 محلولين في الـ Past papers')}</${Hand}>
        `),

        // 35 · practice
        page(html`
          <${Box} kind="exam" title=${t('Practice questions', 'أسئلة تدريب')}>${small("The site's own practice questions, not the doctors'.", 'دي أسئلة تدريب من الموقع، مش من الدكاترة.')}</${Box}>
          ${px('x1', /In an ISAM tree a full leaf/)}
        `, S('Practice questions', 'أسئلة تدريب')),
        page(html`${px('x2', /The full leaf \[10 20 30 40\]/)}<${Gap} h=${6} />${px('x3', /After a deletion a leaf has 1 entry/)}`),
        page(html`
          <${H2}>${t('Who is who?', 'مين ده؟')}</${H2}>
          <${P} small=${true}>${t('Tap a term, then its meaning.', 'دوس على المصطلح، وبعدين على معناه.')}</${P}>
          <${Match} id="terms" left=${['Copy up', 'Push up', 'Sibling', 'Overflow page', 'Internal node', 'Pull down']}
            right=${A ? ['node بتشاور على node تانية', 'الـ key بيطلع وبيفضل في الـ leaf', 'مربوطة بـ leaf مليانة في الـ ISAM', 'الـ key بيتنقل من index node لفوق', 'الـ parent key بينزل وقت الـ merge', 'node جنبها ليها نفس الـ parent']
              : ['A node that points to another node', 'The key goes up and stays in the leaf', 'Chained to a full leaf in ISAM', 'The key moves up from an index node', 'The parent key comes down in a merge', 'An adjacent node with the same parent']}
            answer=${[1, 3, 5, 2, 0, 4]} />
        `, S('Exercises', 'التمارين')),
        page(html`
          <${Bullets} items=${A ? [
            'الـ <b>ISAM</b> ثابتة: الـ leaves بس بتتغير، ومعاها <b>overflow pages</b>، وحوالي <b>20%</b> فاضي، والـ index من غير lock.',
            'الـ <b>B-tree</b> من order m: من ' + B('⌈m/2⌉') + ' لـ m children، والـ root على الأقل 2، وكل الـ leaves على نفس الـ level.',
            'العمق:' + L('d ≤ 1 + log<sub>m/2</sub>(N/2)'),
            'الـ overflow: اقسم وطلّع الـ middle key. الـ B+ leaf <b>copy up</b>، والـ index <b>push up</b>.',
            'الـ underflow: <b>استلف</b> من الـ sibling، ولو منفعش <b>ادمج</b>.',
            'الـ B+ tree: كل الداتا في الـ leaves، مربوطة في <b>linked list</b>، والبحث بـ ' + B('O(log<sub>m</sub> N)') + '.'
          ] : [
            '<b>ISAM</b> is static: only leaves change, with <b>overflow pages</b>, about <b>20%</b> free space, no locks on index pages.',
            '<b>B-tree of order m</b>: ⌈m/2⌉ to m children, root at least 2, all leaves on the same level.',
            'Depth: <b>d ≤ 1 + log<sub>m/2</sub>(N/2)</b>.',
            'Overflow: split, send the middle key up. B+ leaf: <b>copy up</b>. Index node: <b>push up</b>.',
            'Underflow: <b>borrow</b> from a sibling; if that fails, <b>merge</b>.',
            '<b>B+ tree</b>: all the data in the leaves, linked as a <b>list</b>; search O(log<sub>m</sub> N).'
          ]} />
        `, S('Bullet points', 'الخلاصة')),
        page(html`
          <div className="hf-end">
            <${H1}>${t('You made it through Chapter 7!', 'خلّصت الفصل السابع!')}</${H1}>
            <${Talk} who="disk">${t('A million records, three trips. You may keep your tree.', 'مليون record وتلات مشاوير. خلّي الـ tree دي معاك.')}</${Talk}>
            <${P}>${t("Lock it in while it's fresh:", 'ثبّت المعلومة وهي لسه طازة:')}</${P}>
            <div className="hf-row" style=${{ justifyContent: 'center' }}>
              <${K.Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [7], t: Date.now() } }}>${t('Quiz me on Lecture 7', 'امتحنّي في محاضرة 7')}</${K.Go}>
              <${K.Go} to=${{ mode: 'cards', cardLec: 7, cardFocus: null }}>${t('Flip the cards', 'قلّب الكروت')}</${K.Go}>
            </div>
            <${K.Go} to=${{ mode: 'read', lec: 7, anchor: null }}>${t('Back to the notes', 'ارجع للنوتس')}</${K.Go}>
          </div>
        `, { center: true })
      ];
    }
  };
})();
