// Head First chapter for Computer Architecture Lecture 7 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Inside a disk, tracks and the ST506 sector, CAV against CLV, cylinders, access time, then RAID 0 to 6 with parity you can compute and disks you can break, optical disks and tape.
(function () {
  const H = window.HF; H.chapters.arch = H.chapters.arch || {};
  const { html, T, useState } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-arch7')) {
    const s = document.createElement('style'); s.id = 'hf-css-arch7';
    s.textContent = `
.hfb .hf-arch7-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:7px; overflow:hidden; }
.hfb .hf-arch7-tb > span{ padding:4px 7px; font:500 13.5px/1.3 var(--body); border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-arch7-tb > span.h{ font-weight:800; background:var(--hf-line); color:var(--paper); border-top:0; } .hfb .hf-arch7-tb > span.k{ font-weight:700; background:var(--hf-grey); }
.hf-ar .hf-arch7-tb:not([dir="ltr"]) > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-arch7-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-arch7-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; } .hfb .hf-arch7-two > div:first-child{ border-color:var(--hf-k); }
.hfb .hf-arch7-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:3px; color:var(--ink); } .hfb .hf-arch7-two p{ margin:0; font-size:13.5px; line-height:1.32; color:var(--ink); } .hf-ar .hf-arch7-two p{ line-height:1.52; }
.hfb .hf-arch7-u{ margin:0; direction:ltr; text-align:left; font:700 14px/1.5 var(--mono); color:var(--ink); padding:6px 10px; background:var(--hf-grey); border-left:3px solid var(--hf-k); } .hfb .hf-arch7-u b{ color:var(--hf-k); }
.hfb .hf-arch7-ans{ margin:0 0 4px; font-size:13.5px; line-height:1.34; color:var(--ink); direction:ltr; text-align:left; }
.hfb .hf-arch7-qq{ margin:0 0 6px; font:600 14.5px/1.32 var(--body); color:var(--ink); direction:ltr; text-align:left; }
.hfb .hf-arch7-ch{ display:grid; gap:5px; direction:ltr; } .hfb .hf-arch7-ch button{ min-width:0; font:700 13.5px/1.1 var(--body); min-height:34px; padding:3px 4px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-arch7-ch button.on{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-arch7-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:7px; background:var(--paper); }
.hfb .hf-arch7-gd{ display:grid; gap:3px; direction:ltr; } .hfb .hf-arch7-gd span{ min-width:0; text-align:center; font:700 13px/1 var(--body); padding:6px 0; border:1.5px solid var(--faint); border-radius:5px; background:var(--paper); color:var(--ink); white-space:nowrap; overflow:hidden; }
.hfb .hf-arch7-gd span.h{ border-color:transparent; background:none; color:var(--graphite); padding:3px 0; } .hfb .hf-arch7-gd span.p{ background:color-mix(in srgb, var(--hf-k) 22%, var(--paper)); border-color:var(--hf-k); } .hfb .hf-arch7-gd span.q{ background:color-mix(in srgb, var(--ok) 20%, var(--paper)); border-color:var(--ok); } .hfb .hf-arch7-gd span.m{ border-style:dashed; }
.hfb .hf-arch7-bar{ display:grid; grid-template-columns:64px minmax(0,1fr) 28px; gap:4px 7px; align-items:center; direction:ltr; font:700 13px/1 var(--body); color:var(--ink); } .hfb .hf-arch7-bar i{ display:block; height:17px; border-radius:3px; background:linear-gradient(90deg, var(--graphite) var(--d), var(--hf-k) var(--d)); }
`;
    document.head.appendChild(s);
  }

  const bin = v => v.toString(2).padStart(4, '0');
  const Chips = ({ items, on, pick, cols }) => html`<div className="hf-arch7-ch" style=${{ gridTemplateColumns: `repeat(${cols || items.length}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} className=${on === j ? 'on' : ''} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${x}</button>`)}</div>`;
  // a figure of blocks on disks; the class of a cell comes from its name
  const Grid = ({ heads, rows }) => html`<div className="hf-arch7-gd hf-in" style=${{ gridTemplateColumns: `repeat(${rows[0].length}, minmax(0,1fr))` }}>${heads.map((x, j) => html`<span key=${'h' + j} className="h">${x}</span>`)}${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${/^P|p$|^X4/.test(c) ? 'p' : /q$/.test(c) ? 'q' : ''}>${c}</span>`))}</div>`;
  const D5 = [0, 1, 2, 3, 4].map(j => 'Disk ' + j);
  const raid0 = Array.from({ length: 4 }, (_, r) => [0, 1, 2, 3].map(j => 'strip ' + (4 * r + j)));
  const raid4 = Array.from({ length: 4 }, (_, r) => [...[0, 1, 2, 3].map(j => String(4 * r + j)), `P${4 * r}-${4 * r + 3}`]);
  const raid5 = Array.from({ length: 5 }, (_, r) => { const o = [0, 1, 2, 3].map(j => String(4 * r + j)); o.splice(4 - r, 0, `P${4 * r}-${4 * r + 3}`); return o; });
  const raid6 = Array.from({ length: 5 }, (_, r) => { const o = Array(5), p = (8 - r) % 5, L = 'ABCDE'[r]; o[p] = L + 'p'; o[(p + 1) % 5] = L + 'q'; let i = 1; for (let j = 0; j < 5; j++) if (!o[j]) o[j] = L + i++; return o; });

  // how many disks does each level need for N data disks?
  const NEED = [['RAID 0', n => n], ['RAID 1', n => 2 * n], ['RAID 3, 4, 5', n => n + 1], ['RAID 6', n => n + 2]];
  function Need() {
    const ar = useAr(), O = [2, 3, 4, 6, 8], [k, setK] = H.K.useSlot('need', 2), n = O[k];
    return html`<div className="hf-arch7-game hf-in"><${Chips} items=${O.map(x => 'N = ' + x)} on=${k} pick=${setK} />
      <div className="hf-arch7-bar" style=${{ gridTemplateColumns: '92px minmax(0,1fr) 26px' }}>${NEED.map(([l, f]) => html`<${React.Fragment} key=${l}><span>${l}</span><i style=${{ width: f(n) / 16 * 100 + '%', '--d': n / f(n) * 100 + '%' }}></i><b>${f(n)}</b></${React.Fragment}>`)}</div>
      <p className="hf-p small">${T(ar ? 'الرمادي هو أقراص البيانات، والملوّن هو الزيادة.' : 'Gray = data disks, colour = the redundant ones.')}</p></div>`;
  }
  // the parity sum, one XOR at a time
  function Xor({ id, terms, name }) {
    const ar = useAr(), [i, setI] = H.K.useSlot(id, 0), rows = []; let a = terms[0][1];
    for (let j = 1; j < terms.length; j++) { const r = a ^ terms[j][1]; rows.push([a, terms[j], r]); a = r; }
    return html`<div className="hf-arch7-game hf-in"><p className="hf-arch7-u">${T(terms.map(([n, v], j) => `${n} = ${bin(v)}` + (j === terms.length - 1 ? '' : j % 2 ? '<br>' : '&nbsp;&nbsp;&nbsp; ')).join(''))}</p>
      <div style=${{ minHeight: '66px' }}>${rows.slice(0, i).map(([p, q, r], j) => html`<p key=${j} className="hf-arch7-u" style=${{ background: 'none', padding: '0 10px' }}>${T(`${bin(p)} ⊕ ${bin(q[1])} = <b>${bin(r)}</b>` + (j === rows.length - 1 ? ` = ${name}` : ''))}</p>`)}</div>
      <div className="hf-row"><button className="hf-btn solid" disabled=${i >= rows.length} onClick=${() => setI(i + 1)}>${ar ? 'الـ XOR اللي بعده' : 'Next XOR'}</button><button className="hf-btn" disabled=${!i} onClick=${() => setI(0)}>${ar ? 'من الأول' : 'Again'}</button></div></div>`;
  }

  H.chapters.arch[7] = {
    title: 'External Storage and RAID', kicker: 'Chapter 7', run: 'external storage and raid',
    ar: { title: 'الـ External Storage والـ RAID', kicker: 'الفصل 7', run: 'التخزين الخارجي والـ RAID' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(t(en, ar));
      const lec = kit.course.lectures.find(l => l.n === 7), arQ = ((window.AR && window.AR.arch && window.AR.arch.lectures && window.AR.arch.lectures[7]) || {}).quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false);
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small hf-in">${X(en, ar)}</p>`;
      const L2 = s => `<bdi dir="ltr">${s}</bdi>`;
      const PT = t('Practice questions', 'أسئلة تدريب');
      const Pr = ({ children }) => html`<${Box} kind="exam" title=${PT}>${children}</${Box}>`;
      const TB = ({ cols, rows, head, ltr }) => html`<div className="hf-arch7-tb hf-in" dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-arch7-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      const U = (...s) => html`<p className="hf-arch7-u hf-in">${T(s.join('<br>'))}</p>`;
      const fig = (name, en, ar) => html`<${Fig} name=${name} head=${t(en, ar)} />`;
      // a written question of the doctors with a model answer behind a button
      const Wr = ({ id, from, q, lines }) => html`<${Box} kind="exam" title=${from}><p className="hf-arch7-qq">${T(q)}</p><${Reveal} id=${id} label=${t('Show a model answer', 'ورّيني إجابة نموذجية')}>${lines.map((l, i) => html`<p key=${i} className="hf-arch7-ans">${T(l)}</p>`)}</${Reveal}></${Box}>`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Your phone keeps two copies of a photo: one here, one in the cloud. Safe, but you pay for the space twice. Can you survive a dead disk with <b>less</b> than a full second copy?', 'صورك محفوظة مرتين: مرة عندك ومرة على الـ cloud. أمان، بس دافع المساحة مرتين. ينفع تنجو من قرص مات <b>بأقل</b> من نسخة كاملة؟')}</${Box}>
          ${S('Yes, with one trick you already know: XOR. By the end of this chapter you will bring a dead disk back by hand.', 'أيوه، بحيلة انت عارفها: الـ XOR. وفي آخر الفصل هترجّع قرص ميت بإيدك.')}
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Break things.</b> The disks in this chapter are there to fail.', '<b>خرّب براحتك.</b> الأقراص هنا معمولة عشان تعطل.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('is not on the slides, or corrects them.', 'معناها إن الكلام مش في الـ slides، أو تصحيح ليها.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('⊕ means XOR: same = 0, different = 1', 'العلامة ⊕ يعني XOR: زي بعض 0، مختلفين 1')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">7</span><span className="t">${A ? html`الفصل السابع<br/>التخزين الخارجي` : html`Chapter seven<br/>External storage`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Disks That Refuse to Die', 'أقراص مش راضية تموت')}</${H1}></div>
          <${Talk} who="cpu">${X('I do billions of things a second. Then I ask the disk for something and grow old.', 'أنا بعمل مليارات العمليات في الثانية. وبعدين أطلب حاجة من القرص وأعجّز وأنا مستني.')}</${Talk}>
          <${Talk} who="disk" flip=${true}>${X('I have <b>moving parts</b>! First I move, then I wait, then I read.', 'أنا جوايا <b>حاجات بتتحرك</b>! بتحرك الأول، وبعدين أستنى، وبعدين أقرا.')}</${Talk}>
          <${P}>${X('First: one disk, how it stores bits and why it is slow. Then: many disks working as one, fast <b>and</b> hard to kill. Last: CDs, DVDs and tape.', 'الأول: قرص واحد، بيخزن إزاي وليه بطيء. بعدها: أقراص كتير شغالة كأنها واحد، سريعة <b>وصعب</b> تموت. وفي الآخر: الـ CD والـ DVD والـ tape.')}</${P}>`),

        page(html`
          <${H1}>${t('Three families', 'تلات عائلات')}</${H1}>
          ${S('The types of external storage in the slides:', 'أنواع الـ external storage في الـ slides:')}
          <${TB} cols="auto 1fr" rows=${A ? [['Magnetic disk', 'منه الـ <b>RAID</b> والـ <b>removable</b>'], ['Optical', 'منه الـ CD-ROM والـ CD-R (recordable) والـ CD-R/W والـ DVD'], ['Magnetic tape', 'الشرايط']] : [['Magnetic disk', '<b>RAID</b>, <b>removable</b>'], ['Optical', 'CD-ROM, CD-Recordable (CD-R), CD-R/W, DVD'], ['Magnetic tape', 'the tapes']]} />
          ${S('Two names to know:', 'واسمين لازم تعرفهم:')}
          <${UL} items=${A ? ['الـ <b>MO (magneto-optical disk)</b>: أشهر نوع optical disk بيتمسح ويتكتب عليه تاني.', 'الـ <b>WORM (Write-Once-Read-Many)</b>: شرايط رخيصة نخزن عليها بيانات <b>مش بيتكتب فوقها</b>.'] : ['<b>MO (magneto-optical disk)</b>: the most common type of erasable and rewritable optical disk.', '<b>WORM (Write-Once-Read-Many)</b> tapes: a cost effective means of storing data in a non-rewriteable format.']} />
          <${Grow} />
          <${Hand}>${t('write once, read many: like carving in stone', 'اكتب مرة واقرا كتير: زي النقش على الحجر')}</${Hand}>`, t('Types of external storage', 'أنواع الـ external storage')),

        page(html`
          <${H1}>${t('A plate covered in rust', 'طبق متغطي صدأ')}</${H1}>
          <${Def}>${X('A <b>magnetic disk</b> is a circular platter of <b>nonmagnetic</b> material, called the <b>substrate</b>, coated with <b>magnetized</b> material (iron oxide, "rust").', 'الـ <b>magnetic disk</b> قرص دائري من مادة <b>مش مغناطيسية</b> اسمها الـ <b>substrate</b>، ومتغطي بطبقة <b>مغناطيسية</b> (iron oxide، يعني صدأ).')}</${Def}>
          ${S('The substrate used to be <b>aluminium</b>. Now it is a mix of <b>glass and ceramic</b>. Why? (Review question 1)', 'زمان الـ substrate كان <b>ألومنيوم</b>، ودلوقتي خليط <b>glass and ceramic</b>. ليه؟ (سؤال مراجعة 1)')}
          <${TB} cols="1fr 1fr" head=${true} rows=${A ? [['الميزة', 'النتيجة'], ['سطح متساوي أكتر', 'الـ reliability بتزيد'], ['عيوب أقل في السطح', 'أخطاء قراية وكتابة أقل'], ['أصلب (stiffness)', 'اهتزاز القرص أقل'], ['بيقاوم أكتر', 'بيستحمل الصدمات والتلف']] : [['Benefit', 'Result'], ['Improved surface uniformity', 'Increases disk reliability'], ['Fewer surface defects', 'Reduced read/write errors'], ['Better stiffness', 'Reduces disk dynamics'], ['Better resistance', 'Against shock and damage']]} />
          <${Grow} />
          <${Hand}>${t('uniform, clean, stiff, tough', 'متساوي، نضيف، صلب، بيستحمل')}</${Hand}>`, t('The magnetic disk', 'الـ magnetic disk')),

        page(html`
          <${H1}>${t('The head stands still', 'الـ head واقف مكانه')}</${H1}>
          ${S('Recording and retrieval are done by a conductive coil called a <b>head</b>. There may be one read/write head, or separate ones.', 'التسجيل والقراية بيتموا بملف (coil) اسمه الـ <b>head</b>. ممكن يبقى واحد للاتنين، أو واحد لكل عملية.')}
          <${Box} kind="watch">${S('During read/write the <b>head is stationary</b> and the <b>platter rotates</b>. Not the other way round.', 'وقت القراية والكتابة الـ <b>head ثابت</b> والـ <b>platter هو اللي بيلف</b>. مش العكس.')}</${Box}>
          <${H2}>${t('Writing, in four beats', 'الكتابة في 4 خطوات')}</${H2}>
          <${UL} items=${A ? ['التيار بيعدي في الـ coil فيطلع <b>مجال مغناطيسي</b>.', 'الـ <b>pulses</b> بتتبعت للـ head.', 'بيتسجل <b>نمط مغناطيسي</b> على السطح اللي تحته.', 'المناطق بتتمغنط في اتجاهات عكس بعض، وده اللي بيفرّق البيانات.'] : ['Current through the coil produces a <b>magnetic field</b>.', '<b>Pulses</b> are sent to the head.', 'A <b>magnetic pattern</b> is recorded on the surface below.', 'Areas end up magnetized in opposite directions (N S, S N).']} />`, t('Read and write mechanisms', 'القراية والكتابة')),

        page(html`
          <${H2}>${t('Reading: then and now', 'القراية: زمان ودلوقتي')}</${H2}>
          <${Two} a=${[t('Traditional', 'التقليدية'), t('The magnetic field moving relative to the coil <b>produces a current</b>. The coil is the <b>same</b> for read and write.', 'المجال بيتحرك بالنسبة للـ coil <b>فيولّد تيار</b>. والـ coil <b>هو نفسه</b> للقراية والكتابة.')]} b=${[t('Present-day', 'الحديثة'), t('A <b>separate</b> read head, close to the write head. Its <b>electrical resistance</b> depends on the direction of the field.', 'فيه read head <b>منفصل</b> جنب الـ write head، و<b>مقاومته الكهربية</b> بتتغير حسب اتجاه المجال.')]} />
          ${S('The new way allows <b>high frequency operation</b>, so higher storage density and speed.', 'الطريقة الحديثة بتسمح <b>بتردد عالي</b>، يعني كثافة تخزين وسرعة أعلى.')}
          ${S('<b>Older slides:</b> this read head is a <b>partially shielded magneto resistive (MR) sensor</b>. That is the MR in the figure title "Inductive Write MR Read".', 'من <b>السلايدز القديمة</b>: الـ read head ده <b>magneto resistive (MR) sensor</b> متغطي جزئيًا. وده معنى الـ MR في عنوان الرسمة:<span class="ltr">"Inductive Write MR Read"</span>')}
          <${Grow} />
          <${Hand}>${t('write = make a field, read = feel a resistance', 'الكتابة تعمل مجال، والقراية تحس بمقاومة')}</${Hand}>`),

        page(html`
          <${H2}>${t('The two figures, in words', 'الرسمتين بالكلام')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['Disks', 'كذا قرص فوق بعض'], ['Spindle', 'العمود اللي بيلفّهم كلهم'], ['Read/write head', 'في آخر الدراع'], ['Actuator arm', 'الدراع اللي بيحرك الـ head'], ['Case', 'العلبة اللي حوالين كل ده']] : [['Disks', 'several, stacked'], ['Spindle', 'the axis that turns them all'], ['Read/write head', 'at the end of the arm'], ['Actuator arm', 'moves the head'], ['Case', 'holds everything']]} />
          ${S('And the close-up: a strip of <b>recording medium</b> one <b>track width</b> wide. Above it stand:', 'والرسمة المقرّبة: شريط من الـ <b>recording medium</b> عرضه <b>track width</b> واحد. وفوقه:')}
          <${UL} items=${A ? ['الـ <b>shield</b>.', 'الـ <b>MR sensor</b> وفيه الـ read current.', 'الـ <b>inductive write element</b>: ملف فيه الـ write current.'] : ['the <b>shield</b>', 'the <b>MR sensor</b> with the read current', 'the <b>inductive write element</b>: a coil with the write current']} />
          <${Grow} />
          <${Talk} who="lens">${X('Sensor reads. Coil writes. Two parts, two currents.', 'الـ sensor بيقرا والـ coil بيكتب. جزئين وتيارين.')}</${Talk}>`),


        page(html`
          <${H1}>${t('Rings and slices', 'حلقات وحتت')}</${H1}>
          <${TB} cols="auto 1fr" rows=${A ? [['Track', 'حلقة من الحلقات اللي جوه بعض'], ['Sector', 'حتة من الـ track. و<b>أصغر block هو sector واحد</b>، وممكن الـ block يبقى أكتر'], ['Inter-track gap', 'الفراغ بين track والتاني. كل ما يقل، <b>السعة تزيد</b>'], ['Inter-sector gap', 'الفراغ الصغير بين اتنين sectors في نفس الـ track']] : [['Track', 'one of the concentric rings'], ['Sector', 'a part of a track. <b>The minimum block size is one sector</b>; a block may have more'], ['Inter-track gap', 'the ring between two tracks. Reducing it <b>increases capacity</b>'], ['Inter-sector gap', 'the small space between two sectors of the same track']]} />
          ${S('With constant angular velocity every track has the <b>same number of bits</b>, so the <b>packing density is variable</b>: bits are packed closest on the inner tracks.', 'مع الـ constant angular velocity كل track فيه <b>نفس عدد الـ bits</b>، فالـ <b>packing density بتتغير</b>: الـ bits مزنوقة أكتر في الـ tracks اللي جوه.')}
          <${Grow} />
          <${Hand} arrow="up">${t('figure: every ring is cut into S1, S2 ... SN', 'في الرسمة كل حلقة متقطعة من S1 لحد SN')}</${Hand}>`, t('Tracks, sectors, gaps', 'الـ tracks والـ sectors والـ gaps')),

        page(html`
          <${H2}>${t('Lost on a spinning ring', 'تايه على حلقة بتلف')}</${H2}>
          ${S('All parts of a ring look the same. The disk must identify the <b>start of the track</b> and the <b>start of a sector</b>. So the disk is <b>formatted</b>: additional information, <b>not available to the user</b>, marks tracks and sectors.', 'أي حتة في الحلقة شبه التانية. والقرص لازم يعرف <b>بداية الـ track</b> و<b>بداية الـ sector</b>. فبنعمل للقرص <b>format</b>: معلومات زيادة <b>المستخدم مش بيشوفها</b> بتعلّم الأماكن.')}
          <${Def}>${X('<b>Seagate ST506 (Winchester format)</b>: a track has <b>30 physical sectors</b>, 0 to 29. An <b>index</b> pulse marks the start of the track, a <b>sector</b> pulse the start of each sector.', 'الفورمات بتاعة <b>Seagate ST506</b> (الـ Winchester): الـ track فيه <b>30 sector</b> من 0 لحد 29. نبضة <b>index</b> بتعلّم بداية الـ track، ونبضة <b>sector</b> بداية كل sector.')}</${Def}>
          ${U(`600 - 512 = ${600 - 512} bytes overhead`, `30 × 600 = ${30 * 600} a track`, `30 × 512 = ${30 * 512} for you`, `512 / 600 = ${(512 / 6).toFixed(1)}% useful ‡`)}
          <${Grow} />
          <${Hand}>${t('next page: open one sector', 'الصفحة الجاية: افتح sector واحد')}</${Hand}>`, t('Formatting and ST506', 'الـ format والـ ST506')),
        page(fig('ac-7-sector', 'Inside one ST506 sector: tap the parts', 'جوه sector واحد: دوس على الأجزاء')),
        page(html`
          <${H1}>${t('One speed, or many?', 'سرعة واحدة ولا كذا سرعة؟')}</${H1}>
          <${Box} kind="brain">${S('Two runners go round a stadium, one on the inside lane, one on the outside. Both finish the lap at the same moment. Who ran faster?', 'اتنين بيجروا في الاستاد، واحد في الحارة اللي جوه وواحد في اللي بره. خلصوا اللفة في نفس اللحظة. مين كان أسرع؟')}</${Box}>
          ${S('The outer one. It is the same on a disk: an outer point passes the head faster. (Our analogy, not the slides\'.)', 'اللي بره. ونفس الكلام في القرص: النقطة اللي بره بتعدي قدام الـ head أسرع. (تشبيه من عندنا.)')}
          <${UL} items=${A ? ['الـ <b>CAV</b> (constant angular velocity): القرص بيلف <b>بسرعة واحدة دايمًا</b>.', 'الـ <b>CLV</b> (constant linear velocity): القرص <b>بيبطأ</b> لما الـ head يقرب من الحافة اللي بره.', 'الـ <b>zones</b>: القرص متقسم مناطق، وكل منطقة فيها <b>عدد bits ثابت لكل track</b>.'] : ['<b>CAV</b>, constant angular velocity: the disk <b>always rotates at one speed</b>.', '<b>CLV</b>, constant linear velocity: the disk <b>rotates more slowly</b> for accesses near the outer edge.', '<b>Zones</b>: each zone has a <b>fixed number of bits per track</b>.']} />
          <${Grow} />
          <${Hand}>${t('turn the page and spin all three', 'اقلب الصفحة ولفّ التلاتة')}</${Hand}>`, t('CAV against CLV', 'الـ CAV والـ CLV')),
        page(fig('ac-7-layout', 'Pick a layout, then a track', 'اختار النظام وبعدها الـ track')),
        page(html`
          <${H2}>${t('The answer the exam wants', 'الإجابة اللي الامتحان عايزها')}</${H2}>
          <${TB} cols="66px 1fr 1fr" head=${true} rows=${A ? [['', 'CAV', 'CLV'], ['الدوران', 'نفس السرعة دايمًا', 'أبطأ بره وأسرع جوه'], ['الشكل', 'حتت بيتزا و tracks جوه بعض', 'الأماكن اللي بره أطول وبتشيل أكتر'], ['سعة الـ track', 'نفس عدد الـ bits', 'بتزيد ناحية بره'], ['الـ rotational delay', 'واحد لكل track ‡', 'بيزيد ناحية بره'], ['المساحة', 'بتضيع بره، والكثافة أقل', 'اللي بره مستغل، والكثافة أعلى ‡'], ['الوصول', 'سهل: روح للـ track واستنى', 'دوائر أعقد']] : [['', 'CAV', 'CLV'], ['Rotation', 'always the same speed', 'slower near the outer edge, faster near the center'], ['Layout', 'pie shaped sectors, concentric tracks', 'longer outer positions hold more data'], ['Track capacity', 'same bits on every track', 'increases toward the outer edge'], ['Rotational delay', 'same for every track ‡', 'increases toward the outer edge'], ['Space', 'waste on outer tracks, lower density', 'outer tracks used well, higher density ‡'], ['Finding data', 'simple: go to the track, wait', 'more complex circuitry']]} />`),
        page(html`
          <${H2}>${t('Zones: the middle road', 'الـ zones: حل وسط')}</${H2}>
          ${S('Use zones to <b>increase capacity</b>: each zone has a fixed number of bits per track, so outer zones get more sectors. The price is <b>more complex circuitry</b>.', 'الـ zones <b>بتزود السعة</b>: كل منطقة فيها عدد bits ثابت لكل track، فالمناطق اللي بره بتاخد sectors أكتر. والتمن <b>دوائر أعقد</b>.')}
          <${Two} a=${['(a) CAV', t('The sector lines run <b>straight</b> from the center to the edge. Every track has the same number of sectors.', 'خطوط الـ sectors <b>مستقيمة</b> من النص للحافة. وكل track فيه نفس عدد الـ sectors.')]} b=${['(b) Zoned', t('Multiple zoned recording: outer tracks have <b>more sectors</b>, so the lines do <b>not align</b>.', 'الـ multiple zoned recording: الـ tracks اللي بره فيها <b>sectors أكتر</b>، فالخطوط <b>مش على استقامة واحدة</b>.')]} />
          <${Box} kind="watch">${S('The slide lists zones under CLV. A zoned disk still turns at <b>one speed</b>; only the number of sectors per track changes from zone to zone ‡.', 'السلايد حاطط الـ zones تحت الـ CLV. بس القرص ده بيفضل يلف <b>بسرعة واحدة</b>، واللي بيتغير عدد الـ sectors من منطقة للتانية ‡.')}</${Box}>`),
        page(html`<${Wr} id="w-cav" from=${t('Final 2023/2024 first term (10 marks), Summer 2024/2025 (5)', 'فاينل 2023/2024 ترم أول (10 درجات) وصيف 2024/2025 (5)')} q="With respect to Disk Velocity explain the differences between a Constant Angular Velocity (CAV) and Constant Linear Velocity (CLV)." lines=${['<b>CAV</b>: the disk always turns at one speed.', '• Pie-shaped sectors and concentric tracks.', '• Easy to address: move the head to the given track and wait for the given sector.', '• Waste of space on the outer tracks, lower data density.', '<b>CLV</b>: the disk rotates more slowly for accesses near the outer edge than near the center.', '• The capacity of a track and the rotational delay both increase toward the outer edge.', '• More complex circuitry.', '<b>Zones</b> increase capacity: a fixed number of bits per track in each zone.']} />
          <${Grow} /><${Hand}>${t('also review question 2', 'وهو كمان سؤال مراجعة 2')}</${Hand}>`),

        page(html`
          <${H1}>${t('Describe your disk in five words', 'وصّف القرص بتاعك في 5 كلمات')}</${H1}>
          <${TB} cols="auto 1fr" head=${true} rows=${A ? [['الخاصية', 'الاختيارات'], ['Head motion', 'ثابت (fixed، نادر) أو بيتحرك (movable)'], ['Portability', 'بيتشال (removable) أو ثابت (fixed)'], ['Sides', 'وش واحد أو وشين (الأغلب)'], ['Platters', 'واحد (single) أو أكتر (multiple)'], ['Head mechanism', 'لامس (contact)، مسافة ثابتة (fixed gap)، طاير (flying)']] : [['Characteristic', 'Choices'], ['Head motion', 'fixed (rare) or movable head'], ['Disk portability', 'removable or fixed'], ['Sides', 'single or double (usually) sided'], ['Platters', 'single or multiple platter'], ['Head mechanism', 'contact (floppy), fixed gap, flying (Winchester)']]} />
          <${Grow} />
          <${Talk} who="lens">${X('Motion, portability, sides, platters, mechanism. Say the five before you explain any of them.', 'الحركة، وهل بيتشال، والـ sides، والـ platters، والـ mechanism. قول الخمسة قبل ما تشرح أي واحدة.')}</${Talk}>`, t('Characteristics of disk systems', 'خصائص الـ disk systems')),
        page(html`
          <${H2}>${t('Fixed or movable? Removable or not?', 'ثابت ولا بيتحرك؟ بيتشال ولا لأ؟')}</${H2}>
          <${Two} a=${['Fixed head', t('Rare. One read/write head <b>per track</b>, on a fixed rigid arm. No seek time ‡.', 'نادر. فيه head <b>لكل track</b> على دراع ثابت. ومفيش seek time ‡.')]} b=${['Movable head', t('One read/write head <b>per side</b>, on a movable arm.', 'فيه head <b>لكل وش</b>، على دراع بيتحرك.')]} />
          <${Two} a=${['Removable', t('Taken out and replaced with another disk: <b>unlimited capacity</b>, easy data transfer between systems.', 'بتشيله وتحط غيره: <b>سعة مالهاش حد</b>، ونقل البيانات بين الأجهزة سهل.')]} b=${['Nonremovable', t('Permanently mounted in the drive.', 'متثبت جوه الـ drive على طول.')]} />
          <${UL} items=${A ? ['الـ <b>contact</b>: الـ head لامس السطح (floppy).', 'الـ <b>fixed gap</b>: فيه مسافة ثابتة.', 'الـ <b>flying</b>: الـ head طاير على طبقة هوا (Winchester).'] : ['<b>Contact</b>: the head touches the surface (floppy).', '<b>Fixed gap</b>.', '<b>Flying</b>: the head flies on a layer of air (Winchester).']} />`),

        page(html`
          <${H1}>${t('A tower of plates', 'برج أطباق')}</${H1}>
          <${Def}>${X('<b>Multiple platter</b>: one head per side; the heads are <b>joined and aligned</b>. The aligned tracks on each platter form a <b>cylinder</b>.', 'الـ <b>multiple platter</b>: فيه head لكل وش، والـ heads <b>متوصلين ومتحاذيين</b>. والـ tracks المتحاذية على كل الـ platters اسمها <b>cylinder</b>.')}</${Def}>
          ${S('Data is <b>striped by cylinder</b>. All its tracks are read without moving, which <b>reduces head movement and increases speed</b> (transfer rate).', 'البيانات بتتوزع <b>على الـ cylinder</b>. فكل الـ tracks بتاعته بتتقري من غير حركة، <b>فحركة الـ heads تقل والسرعة تزيد</b> (transfer rate).')}
          ${S('In the figure: 5 platters on one <b>spindle</b>, surfaces 0 to 9, 1 head per surface. The arms are fixed to a <b>boom</b>, so they move in and out together.', 'في الرسمة: 5 platters على <b>spindle</b> واحد، والـ surfaces من 0 لحد 9، و head لكل surface. والأذرع ماسكة في <b>boom</b>، فبتدخل وتطلع مع بعض.')}
          ${U(`5 platters × 2 sides = ${5 * 2} surfaces`, `1 cylinder = ${5 * 2} tracks ‡`)}`, t('Platters and cylinders', 'الـ platters والـ cylinders')),
        page(fig('ac-7-cylinder', 'Move the arm: the whole cylinder comes along', 'حرّك الدراع: الـ cylinder كله بيتغير')),
        page(html`
          <${H2}>${t('Two museum pieces?', 'اتنين من المتحف؟')}</${H2}>
          <${TB} cols="64px 1fr 1fr" head=${true} rows=${A ? [['', 'Floppy', 'Winchester'], ['المقاس', L2('8", 5.25", 3.5"'), 'وحدة مقفولة (sealed) فيها platter أو أكتر'], ['السعة', 'صغيرة، لحد ' + L2('1.44 MB') + ' (والـ 2.88 مانتشرش)', 'بتكبر على طول: 250 GB وأكتر من 1 TB'], ['السرعة', 'بطيء', '<b>أسرع external storage</b>'], ['الـ head', 'لامس السطح', 'طاير على طبقة هوا، والمسافة صغيرة جدًا'], ['كمان', 'منتشر ورخيص، وأغلبه انتهى', 'منتشر ورخيص وبيتحمل أكتر']] : [['', 'Floppy', 'Winchester'], ['Size', '8", 5.25", 3.5"', 'sealed unit, one or more platters'], ['Capacity', 'small, up to 1.44 Mbyte (2.88M never popular)', 'getting larger all the time: 250 GB and 1+ TB'], ['Speed', 'slow', '<b>fastest external storage</b>'], ['Head', 'touches the surface', 'flies on a boundary layer of air, very small gap'], ['Also', 'universal, cheap, mostly obsolete', 'universal, cheap, getting more robust']]} />
          ${S('The slide: developed by IBM in Winchester (USA). Really it was an IBM <b>code name</b> for the 3340 disk, not the place ‡.', 'السلايد بيقول إن IBM طورته في Winchester. والحقيقة إن ده <b>code name</b> للموديل 3340 مش مكان ‡.')}`, t('Floppy and Winchester', 'الـ floppy والـ Winchester')),
        page(html`
          <${H1}>${t('Move. Wait. Read.', 'اتحرك. استنى. اقرا.')}</${H1}>
          ${S('Review question 3 asks for these three definitions.', 'سؤال مراجعة 3 طالب التلات تعريفات دول.')}
          <${TB} cols="auto 1fr" rows=${A ? [['1. Seek', 'تحريك الـ head للـ track الصح'], ['2. Rotational', 'انتظار بداية الـ sector اللي فيه البيانات لحد ما تيجي تحت الـ head'], ['3. Transfer', 'انتظار البيانات وهي بتعدي تحت الـ head']] : [['1. Seek time', 'moving the head to the correct track'], ['2. Rotational time', 'waiting for the start of the sector containing the data to be under the head'], ['3. Transfer time', 'waiting for the data to rotate under the head']]} />
          ${U('Latency = Seek + Rotational', 'Access = Latency + Transfer', '<b>Access = Seek + Rotational</b>', '<b>         + Transfer</b>'.replace(/ {2,}/, '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'))}
          <${Box} kind="watch">${S('In this course <b>latency = seek + rotational</b>. Some books call the rotational delay alone "latency" ‡. Use the slide meaning.', 'في المادة دي الـ <b>latency هي seek و rotational مع بعض</b>. فيه كتب بتسمي الـ rotational لوحده latency ‡. امشي على معنى السلايد.')}</${Box}>`, t('Speed: access time', 'السرعة: الـ access time')),
        page(fig('ac-7-access', 'One access: change the speed, the seek, the wait', 'طلب واحد: غيّر السرعة والـ seek والانتظار')),
        page(html`
          <${H2}>${t('With numbers', 'بالأرقام')}</${H2}>
          ${S('Our numbers: seek 9 ms, rotational 4 ms, transfer 0.5 ms.', 'أرقام من عندنا: الـ seek بـ 9 والـ rotational بـ 4 والـ transfer بـ 0.5 ميلي ثانية.')}
          ${U(`Latency = 9 + 4 = ${9 + 4} ms`, `Access = 13 + 0.5 = <b>${13 + 0.5} ms</b>`)}
          <${H2}>${t('Where does the wait come from? ‡', 'الانتظار ده جاي منين؟ ‡')}</${H2}>
          ${S('From the rotation. At 6000 revolutions per minute:', 'من الدوران. لو القرص بيلف 6000 لفة في الدقيقة:')}
          ${U(`one turn = 60000 / 6000 = ${60000 / 6000} ms`, `average wait = half a turn = ${60000 / 6000 / 2} ms`)}
          <${Grow} />
          <${Talk} who="clock">${X('Unlucky? The sector has just passed: you wait almost a full turn. Lucky? Almost nothing. On average, half.', 'حظك وحش؟ الـ sector لسه معدي وهتستنى لفة كاملة تقريبًا. حظك حلو؟ ولا حاجة. في المتوسط نص لفة.')}</${Talk}>`),
        page(html`<${Box} kind="exam">${mq('b-acc', /access time consists of/)}</${Box}>
          <${Grow} /><${Hand}>${t('all three, in this order: seek, rotational, transfer', 'التلاتة وبالترتيب ده: seek وبعده rotational وبعده transfer')}</${Hand}>`),
        page(html`<${Pr}>${pq('p-rot', /^A disk access takes 14\.5 ms/)}</${Pr}>
          <${Grow} /><${Hand}>${t('go backwards: the total minus the two you know', 'امشي بالعكس: الكل ناقص الاتنين اللي معاك')}</${Hand}>`),

        page(html`
          <${H1}>${t('One disk is not enough', 'قرص واحد مش كفاية')}</${H1}>
          ${S('Secondary storage performance has improved considerably <b>less</b> than processors and main memory. This <b>mismatch</b> made the disk system perhaps the <b>main focus of concern</b> in improving overall computer performance.', 'أداء التخزين اتحسن <b>أقل بكتير</b> من المعالجات والذاكرة. <b>الفرق</b> ده خلى الأقراص يمكن <b>أكتر حاجة شاغلة الناس</b> لما يحبوا يحسّنوا أداء الكمبيوتر.')}
          <${Def}>${X('<b>RAID = Redundant Arrays of Independent Disks</b>: a <b>set of physical disks viewed as a single logical drive by the O/S</b>, with the <b>data distributed across the physical drives</b>.', 'الاختصار <b>RAID</b> يعني:<span class="ltr"><b>Redundant Arrays of Independent Disks</b></span>مجموعة أقراص حقيقية <b>الـ O/S شايفها drive منطقي واحد</b>، و<b>البيانات متوزعة عليها</b>.')}</${Def}>
          ${S('<b>Redundant disk capacity</b> stores <b>parity information</b>, which guarantees data recoverability in case of a disk failure, <b>except for RAID level 0</b>.', 'المساحة <b>الزيادة (redundant)</b> بتخزن <b>parity information</b>، ودي بتضمن نرجّع البيانات لو قرص عطل، <b>ما عدا RAID 0</b>.')}
          <${Grow} />
          <${Hand}>${t('many disks, one letter on your screen', 'أقراص كتير، والشاشة شايفاهم واحد')}</${Hand}>`, t('RAID: the idea', 'فكرة الـ RAID')),
        page(html`
          <${H2}>${t('Two basic moves', 'حركتين أساسيتين')}</${H2}>
          <${Two} a=${['Striping', t('High data-<b>transfer rates</b>, but does <b>not</b> improve reliability.', 'بيدي <b>سرعة نقل</b> عالية، بس <b>مش</b> بيزود الـ reliability.')]} b=${['Mirroring', t('High <b>reliability</b>, but <b>expensive</b>.', 'بيدي <b>reliability</b> عالية، بس <b>غالي</b>.')]} />
          <${Def}>${X('<b>Striped data</b> (review question 5): the data is divided into <b>strips</b> (blocks, words or bits ‡), and consecutive strips are placed on <b>consecutive disks in round robin order</b>.', 'الـ <b>striped data</b> (سؤال مراجعة 5): البيانات بتتقسم <b>strips</b> (بلوكات أو words أو bits ‡)، والـ strips المتتالية بتروح <b>لأقراص متتالية بالدور (round robin)</b>.')}</${Def}>
          ${S('So one set of data lies on many disks, and they work in parallel.', 'فالبيانات بتبقى على أقراص كتير، وكلهم يشتغلوا في نفس الوقت.')}
          <${Box} kind="watch">${S('The slide says "6 levels in common use", but the lecture explains <b>seven</b>, RAID 0 to RAID 6, and review question 4 asks for seven. Study all seven ‡.', 'السلايد بيقول 6 مستويات، بس المحاضرة بتشرح <b>سبعة</b> من RAID 0 لحد RAID 6، وسؤال مراجعة 4 طالب سبعة. ذاكر السبعة ‡.')}</${Box}>`),
        page(html`<${Box} kind="exam">${mq('b-str', /^Explain the term striped data/)}</${Box}>`),

        page(html`
          <${H1}>${t('RAID 0: speed, no seat belt', 'الـ RAID 0: سرعة من غير حزام')}</${H1}>
          <${UL} items=${A ? ['<b>مفيش redundancy</b> (non-redundant).', 'البيانات متوزعة على <b>كل الأقراص</b> بالـ round robin.', '<b>بيزود السرعة</b>: الطلبات غالبًا مش على نفس القرص، والبيانات على كذا قرص، والأقراص بتعمل <b>seek في نفس الوقت</b>، فوقت الـ I/O بيقل جدًا.'] : ['<b>No redundancy</b> (non-redundant).', 'Data striped across <b>all disks</b>, round robin.', '<b>Increases speed</b>: multiple data requests are probably not on the same disk, a set of data is likely striped across several disks, and disks <b>seek in parallel</b>, greatly reducing I/O transfer time.']} />
          <${Grid} heads=${['Disk 0', 'Disk 1', 'Disk 2', 'Disk 3']} rows=${raid0} />
          ${S('The <b>array management software</b> maps the logical disk to these places.', 'الـ <b>array management software</b> هو اللي بيربط الـ logical disk بالأماكن دي.')}`, t('RAID 0', 'الـ RAID 0')),
        page(fig('ac-7-stripe', 'Deal the strips like cards', 'وزّع الـ strips زي الكوتشينة')),
        page(html`
          <${H2}>${t('Where is strip k? ‡', 'الـ strip رقم k فين؟ ‡')}</${H2}>
          ${S('With N disks, counting from 0:', 'مع N أقراص، والعد من صفر:')}
          ${U('disk = k mod N', 'row  = k div N', `k = 13, N = 4: disk ${13 % 4}, row ${Math.floor(13 / 4)}`)}
          <${Pr}>${pq('p-22', /^RAID 0 with 5 disks/)}</${Pr}>`),

        page(html`
          <${H1}>${t('RAID 1: the twin', 'الـ RAID 1: التوأم')}</${H1}>
          <${UL} items=${A ? ['الـ data متوزعة strips، ومن كل stripe <b>نسختين</b> على قرصين مختلفين.', '<b>اقرا من أي واحدة، واكتب في الاتنين</b>. والكتابة بتتم في نفس الوقت، فمفيش penalty.', '<b>الاسترجاع سهل</b>: بدّل القرص العطلان واعمل re-mirror، ومن غير ما النظام يقف.', '<b>غالي</b>: للبيانات الحرجة جدًا بس. وأحسن أداء لما أغلب الطلبات قراية.'] : ['Data striped across disks, with <b>2 copies</b> of each stripe on separate disks.', '<b>Read from either, write to both</b>. Both can be updated in parallel, so no penalty.', '<b>Recovery is simple</b>: swap the faulty disk and re-mirror. No down time.', '<b>Expensive</b>: usually only for highly critical data. Best performance when requests are mostly reads.']} />
          ${S('The figure: 8 disks. Four hold the strips as in RAID 0, the other four (gray) hold them again.', 'في الرسمة 8 أقراص: أربعة زي الـ RAID 0، والأربعة التانيين (الرمادي) نفس الـ strips تاني.')}
          ${U('N data disks need <b>2N</b> disks')}
          <${Grow} />
          <${Hand}>${t('mirrored disks = everything twice', 'الـ mirrored disks يعني كل حاجة مرتين')}</${Hand}>`, t('RAID 1', 'الـ RAID 1')),
        page(html`
          <${H1}>${t('RAID 2: the clever one nobody hired', 'الـ RAID 2: الشاطر اللي محدش شغّله')}</${H1}>
          ${S('Redundancy through <b>Hamming code</b>.', 'الاحتياطي هنا بالـ <b>Hamming code</b>.')}
          <${UL} items=${A ? ['الأقراص <b>synchronized</b>، ماشية مع بعض.', 'الـ stripes <b>صغيرة جدًا</b>، غالبًا byte أو word واحدة.', 'الـ error correction بيتحسب على <b>الـ bits المتقابلة</b> في الأقراص.', 'فيه <b>كذا قرص parity</b>: بيصلّحوا غلطة bit واحد، ويكتشفوا غلطة 2 bits.', 'الـ redundancy كتير: غالي و<b>مش مستخدم</b>.'] : ['Disks are <b>synchronized</b>.', '<b>Very small stripes</b>, often a single byte/word.', 'Error correction is calculated across <b>corresponding bits</b> on disks.', '<b>Multiple parity disks</b> correct single-bit and detect double-bit errors.', 'Lots of redundancy: expensive, <b>not used</b>.']} />
          <${Grid} heads=${['data', 'data', 'data', 'data', 'check', 'check', 'check']} rows=${[['b0', 'b1', 'b2', 'b3', 'f0(b)', 'f1(b)', 'f2(b)']]} />
          <${Grow} />
          <${Hand}>${t('4 data disks need 3 check disks', 'كل 4 أقراص بيانات محتاجين 3 check')}</${Hand}>`, t('RAID 2 and RAID 3', 'الـ RAID 2 والـ RAID 3')),
        page(html`
          <${H1}>${t('RAID 3: one spare is enough', 'الـ RAID 3: احتياطي واحد كفاية')}</${H1}>
          <${UL} items=${A ? ['زي الـ RAID 2، بس <b>قرص زيادة واحد بس</b>.', 'عندنا <b>parity bit</b> بسيط لكل مجموعة bits في نفس المكان على كل أقراص البيانات (<b>bit-interleaved parity</b>).', 'بيانات القرص العطلان بترجع من <b>الباقيين ومعاهم قرص الـ parity</b>.', 'سرعة النقل <b>عالية جدًا</b>.'] : ['Similar to RAID 2, but <b>only one redundant disk</b>.', '<b>Bit-interleaved parity</b>: a simple parity bit for each set of corresponding bits in the same position on all data disks.', 'Data on a failed drive can be <b>reconstructed</b> from the others and the parity drive.', '<b>Very high transfer rates</b>.']} />
          ${S('X0 to X3 hold data, X4 is the parity disk, i is the bit position:', 'الأقراص من X0 لحد X3 بيانات، و X4 هو الـ parity، والحرف i مكان الـ bit:')}
          ${U('X4(i) = X3(i) ⊕ X2(i)', '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;⊕ X1(i) ⊕ X0(i)', 'If X1 has failed:', 'X1(i) = X4(i) ⊕ X3(i)', '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;⊕ X2(i) ⊕ X0(i)')}`),
        page(html`
          <${H2}>${t('Make the parity', 'اعمل الـ parity')}</${H2}>
          <${Xor} id="x-par" name="X4" terms=${[['X0', 10], ['X1', 6], ['X2', 12], ['X3', 3]]} />
          <${H2}>${t('Drive X1 dies. Bring it back.', 'القرص X1 مات. رجّعه.')}</${H2}>
          <${Xor} id="x-reb" name="X1" terms=${[['X4', 10 ^ 6 ^ 12 ^ 3], ['X3', 3], ['X2', 12], ['X0', 10]]} />`),
        page(fig('ac-7-parity', 'Your turn: flip bits, fail a disk, rebuild it', 'دورك: اقلب bits وعطّل قرص ورجّعه')),
        page(html`
          <${Dumb} qa=${A ? [['ليه الـ XOR بيرجّع البيانات؟', 'عشان كل عمود في الأقراص الخمسة عدد الـ ones فيه زوجي. لو عمود ناقص bit، قيمته هي اللي ترجّع العدد زوجي.'], ['ولو قرص الـ parity هو اللي مات؟', 'مفيش بيانات ضاعت. احسبه تاني من أقراص البيانات.'], ['ولو قرصين ماتوا؟', 'قرص parity واحد مش هيكفي. عشان كده فيه RAID 6.']] : [['Why does XOR give the data back?', 'Because every column of the five disks has an even number of ones. If one bit of a column is missing, it must be the one that makes the count even.'], ['What if the parity disk is the one that dies?', 'No data is lost. Compute the parity again from the data disks.'], ['And if two disks die?', 'One parity disk is not enough. That is why RAID 6 exists.']]} />`),

        page(html`
          <${H1}>${t('RAID 4: everyone works alone', 'الـ RAID 4: كل واحد شغال لوحده')}</${H1}>
          <${UL} items=${A ? ['كل قرص شغال <b>مستقل</b>، فمناسب <b>لعدد طلبات I/O كبير</b>.', 'الـ stripes <b>كبيرة</b> (block-level parity).', 'الـ parity محسوب bit بـ bit على الـ stripes، ومتخزن على <b>قرص الـ parity</b>.', 'الاسترجاع سهل: نفس معادلات الـ RAID 3.'] : ['Each disk operates <b>independently</b>: good for a <b>high I/O request rate</b>.', '<b>Large stripes</b> (block-level parity).', 'Bit by bit parity calculated across stripes on each disk, stored on the <b>parity disk</b>.', 'Data reconstruction is simple: the same equations as RAID 3.']} />
          <${Grid} heads=${D5} rows=${raid4} />
          <${Grow} />
          <${Hand} red=${true}>${t('look at Disk 4. Who writes there? Everyone.', 'بص على Disk 4. مين بيكتب عليه؟ الكل.')}</${Hand}>`, t('RAID 4', 'الـ RAID 4')),
        page(html`
          <${H2}>${t('X1 changes. Must I read all the disks?', 'قيمة X1 اتغيرت. لازم أقرا كل الأقراص؟')}</${H2}>
          ${S('No. The slide proves it in four lines:', 'لأ. السلايد بيثبتها في 4 سطور:')}
          ${U("1. X4' = X3 ⊕ X2 ⊕ X1' ⊕ X0", '2. add X1 ⊕ X1, which is 0:', "&nbsp;&nbsp;&nbsp;X3⊕X2⊕X1'⊕X0⊕X1⊕X1", '3. reorder:', "&nbsp;&nbsp;&nbsp;(X3⊕X2⊕X1⊕X0) ⊕X1⊕X1'", '4. the bracket is the old X4:', "&nbsp;&nbsp;&nbsp;<b>X4' = X4 ⊕ X1 ⊕ X1'</b>")}
          ${S("Example: old X4 = 0011, old X1 = 0110, new X1' = 1111.", 'مثال: القديم <bdi dir="ltr">X4 = 0011</bdi> و <bdi dir="ltr">X1 = 0110</bdi>، والجديد <bdi dir="ltr">X1\' = 1111</bdi>.')}
          ${U(`0011 ⊕ 0110 = ${bin(3 ^ 6)}`, `${bin(3 ^ 6)} ⊕ 1111 = <b>${bin(3 ^ 6 ^ 15)}</b> = X4'`)}
          <${Box} kind="watch">${S('Only two disks are touched, but <b>every</b> write needs the parity disk: it becomes a <b>bottleneck</b>.', 'بنلمس قرصين بس، لكن <b>كل</b> كتابة محتاجة قرص الـ parity، فبيبقى <b>bottleneck</b>.')}</${Box}>`),
        page(fig('ac-7-write', 'The small write, step by step', 'الكتابة الصغيرة خطوة بخطوة')),

        page(html`
          <${H1}>${t('RAID 5: share the pain', 'الـ RAID 5: وزّع الحمل')}</${H1}>
          <${UL} items=${A ? ['زي الـ RAID 4، بس الـ parity <b>متوزع على كل الأقراص</b>.', 'توزيع الـ parity stripe بالـ <b>round robin</b>.', '<b>بيتجنب الـ bottleneck</b> بتاع قرص الـ parity في الـ RAID 4.', 'مستخدم كتير في الـ <b>network servers</b>.'] : ['Like RAID 4, but <b>parity striped across all disks</b>.', '<b>Round robin</b> allocation for the parity stripe.', '<b>Avoids the RAID 4 bottleneck</b> at the parity disk.', 'Commonly used in <b>network servers</b>.']} />
          <${Grid} heads=${D5} rows=${raid5} />
          <${Grow} />
          <${Hand}>${t('the parity walks one disk to the left each row', 'الـ parity بيمشي قرص شمال في كل صف')}</${Hand}>`, t('RAID 5', 'الـ RAID 5')),
        page(fig('ac-7-load', 'Count the writes: RAID 4 against RAID 5', 'عدّ الكتابات: RAID 4 قصاد RAID 5')),
        page(html`
          <${H1}>${t('RAID 6: belt and braces', 'الـ RAID 6: أمان فوق الأمان')}</${H1}>
          <${UL} items=${A ? ['عندنا <b>حسابين parity</b>، في بلوكات منفصلة على أقراص مختلفة.', 'لو محتاج N أقراص، هتشتري <bdi dir="ltr"><b>N + 2</b></bdi>.', 'الـ availability عالية: <b>لازم 3 أقراص يعطلوا</b> عشان البيانات تضيع.', 'فيه <b>write penalty</b> كبير.'] : ['<b>Two parity calculations</b>, stored in separate blocks on different disks.', 'A user requirement of N disks needs <b>N + 2</b>.', 'High data availability: <b>three disks need to fail for data loss</b>.', 'Significant <b>write penalty</b>.']} />
          <${Grid} heads=${D5} rows=${raid6} />
          ${S('The slide repeats the RAID 5 title; the comparison table calls it block-interleaved <b>dual</b> distributed parity ‡.', 'السلايد مكرر عنوان الـ RAID 5، بس جدول المقارنة مسميه <b>dual</b> distributed parity ‡.')}`, t('RAID 6', 'الـ RAID 6')),
        page(fig('ac-7-raid', 'Break the disks, level by level', 'عطّل الأقراص، مستوى مستوى')),

        page(html`
          <${H2}>${t('All seven on one page', 'السبعة في صفحة واحدة')}</${H2}>
          <${TB} ltr=${true} cols="26px 1fr 50px 1.05fr" head=${true} rows=${[['', 'Description', 'Disks', 'Data availability'], ['0', 'Striping, non-redundant', 'N', 'Lower than a single disk'], ['1', 'Mirrored', '2N', 'Above 2 to 5, below 6'], ['2', 'Hamming code', 'N + m', 'Much higher than single'], ['3', 'Bit-interleaved parity', 'N + 1', 'Much higher than single'], ['4', 'Block-interleaved parity', 'N + 1', 'Much higher than single'], ['5', 'Block-interleaved distributed parity', 'N + 1', 'Much higher than single'], ['6', 'Block-interleaved dual distributed parity', 'N + 2', '<b>Highest of all</b>']]} />
          ${S('2 to 5 are comparable. <b>N</b> = data disks, <b>m</b> = check disks ‡. The slide title says "RAID 0" by mistake ‡.', 'من 2 لحد 5 قريبين من بعض. الـ <b>N</b> أقراص البيانات، و <b>m</b> أقراص الـ check ‡. وعنوان السلايد غلط ‡.')}`, t('Comparing the levels', 'مقارنة المستويات')),
        page(html`
          <${H2}>${t('Parallel or independent?', 'الـ parallel ولا الـ independent؟')}</${H2}>
          <${Two} a=${['Parallel access', t('<b>RAID 2, 3.</b> Disks synchronized, strips very small: all disks take part in every request ‡. <b>Highest transfer rate</b> for large requests, few requests at a time.', 'في <b>RAID 2 و 3</b>. الأقراص synchronized والـ strips صغيرة جدًا، فكلهم في كل طلب ‡. <b>أعلى سرعة نقل</b> للطلبات الكبيرة، بس طلبات قليلة في المرة.')]} b=${['Independent access', t('<b>RAID 4, 5, 6.</b> Each disk operates alone, large strips: different requests are served at the same time. Good for a <b>high I/O request rate</b>.', 'في <b>RAID 4 و 5 و 6</b>. كل قرص لوحده والـ strips كبيرة، فطلبات مختلفة تتنفذ في نفس الوقت. مناسب <b>لعدد طلبات كبير</b>.')]} />
          ${S('That is review question 6. RAID 0 is the category <b>striping</b> and RAID 1 is <b>mirroring</b>.', 'ده سؤال مراجعة 6. والـ RAID 0 فئته <b>striping</b> والـ RAID 1 فئته <b>mirroring</b>.')}
          <${Grow} />
          <${Talk} who="mgr">${X('One huge video? Parallel. A thousand small bank requests? Independent.', 'فيديو ضخم واحد؟ يبقى parallel. ألف طلب صغير من البنك؟ يبقى independent.')}</${Talk}>`),
        page(html`
          <${H2}>${t('Who is fast at what?', 'مين سريع في إيه؟')}</${H2}>
          <${TB} ltr=${true} cols="36px 1fr 1fr" head=${true} rows=${[['', 'Large I/O transfer', 'Small I/O request rate'], ['0', 'very high', 'very high, read and write'], ['1', 'read: above a single disk<br>write: like a single disk', 'read: up to 2 × single<br>write: like a single disk'], ['2, 3', '<b>highest of all</b>', 'about 2 × single disk'], ['4', 'read: like RAID 0<br>write: significantly below single', 'read: like RAID 0<br>write: significantly below single'], ['5', 'read: like RAID 0<br>write: below single', 'read: like RAID 0<br>write: generally below single'], ['6', 'read: like RAID 0<br>write: below RAID 5', 'read: like RAID 0<br>write: significantly below RAID 5']]} />`),
        page(html`
          <${H2}>${t('How many disks do I buy?', 'أشتري كام قرص؟')}</${H2}>
          <${Need} />
          ${S('With 4 data disks: 4 for RAID 0, 8 for RAID 1, 5 for RAID 3, 4 or 5, and 6 for RAID 6.', 'مع 4 أقراص بيانات: 4 للـ RAID 0، و 8 للـ RAID 1، و 5 للـ RAID 3 أو 4 أو 5، و 6 للـ RAID 6.')}
          <${Grow} />
          <${Talk} who="cust" flip=${true}>${X('So the bigger my array, the cheaper the parity disk feels.', 'يعني كل ما الـ array يكبر، قرص الـ parity يبان أرخص.')}</${Talk}>`),
        page(html`<${Wr} id="w-raid" from=${t('Final 2023/2024 first term (10 marks) and second term', 'فاينل 2023/2024 ترم أول (10 درجات) وترم تاني')} q="Briefly describe three types of RAID levels." lines=${['<b>RAID 0 (non-redundant)</b>: data striped round robin across all disks. Disks seek in parallel, so it is fast. If one disk fails, its data is lost.', '<b>RAID 1 (mirrored)</b>: 2 copies of each stripe on separate disks (2N). Read from either, write to both. Simple recovery, expensive.', '<b>RAID 5 (block-level distributed parity)</b>: like RAID 4, N + 1 disks, parity striped across all disks round robin. Avoids the bottleneck of one parity disk. Common in network servers.']} />
          <${Grow} />
          ${S('Any three will do. 0, 1 and 5 are the easiest to tell apart. Start with one line: what RAID means.', 'أي 3 ينفعوا. أسهلهم 0 و 1 و 5 عشان مختلفين عن بعض. وابدأ بسطر: يعني إيه RAID.')}`),
        page(html`
          <${Fireside} sub=${t('Tonight: Mirror and Parity on what safety costs', 'الليلة: الـ Mirror والـ Parity عن تمن الأمان')} />
          <${Chat} names=${A ? ['الـ Mirror', 'الـ Parity'] : ['Mirror', 'Parity']} lines=${A ? [[0, 'أنا بسيط: كل حاجة مرتين.'], [1, 'وبتدفع مرتين. أنا بكفّي 4 أقراص بقرص واحد.'], [0, 'لما قرص يموت أنا بنسخ وخلاص.'], [1, 'وأنا لازم أقرا الباقيين وأعمل XOR.'], [0, 'وبكتب في الاتنين في نفس الوقت.'], [1, 'وأنا كل كتابة صغيرة لازم أتحدّث معاها. عشان كده وزّعوني في الـ RAID 5.']] : [[0, 'I am simple: everything twice.'], [1, 'And you pay twice. I protect four disks with one.'], [0, 'When a disk dies, I just copy.'], [1, 'I must read all the others and XOR them.'], [0, 'I write both copies in parallel.'], [1, 'Every small write must update me too. That is why RAID 5 spreads me around.']]} />`),
        page(html`
          <${H1}>${t('Pits and a laser', 'حفر وليزر')}</${H1}>
          ${S('<b>CD-ROM</b>, originally for audio:', 'الـ <b>CD-ROM</b>، وكان في الأصل للصوت:')}
          <${UL} items=${A ? ['قرص <b>non-erasable</b>.', 'سعته <bdi dir="ltr">650 Mbytes</bdi>، يعني أكتر من 70 دقيقة صوت على وش واحد.', 'من الـ <b>polycarbonate</b> وعليه طبقة عاكسة جدًا، غالبًا ألومنيوم.', 'البيانات متخزنة <b>pits</b> (حفر)، وبتتقري بـ <b>ليزر منعكس</b>.', 'الـ packing density <b>ثابتة</b>، والسرعة <b>constant linear velocity</b>.'] : ['The CD is a <b>non-erasable</b> disk.', '650 Mbytes giving over 70 minutes audio on one side.', '<b>Polycarbonate</b> coated with a highly reflective coat, usually aluminium.', 'Data stored as <b>pits</b>, read by a <b>reflecting laser</b>.', '<b>Constant packing density</b>, <b>constant linear velocity</b>.']} />
          <${Box} kind="watch">${S('A CD-ROM runs at <b>CLV</b>, not CAV.', 'الـ CD-ROM بيشتغل <b>CLV</b> مش CAV.')}</${Box}>
          <${Grow} />
          <${Hand}>${t('no magnet here, only light', 'مفيش مغناطيس هنا، نور بس')}</${Hand}>`, t('Optical storage', 'الـ optical storage')),
        page(html`
          <${H2}>${t('Speeds, and why jumping is hard', 'السرعات، وليه القفز صعب')}</${H2}>
          ${S('Audio is <b>single speed</b>: 1.2 m/s, and the spiral track is 5.27 km long.', 'الصوت <b>single speed</b>: سرعته <bdi dir="ltr">1.2 m/s</bdi> والـ track حلزوني طوله <bdi dir="ltr">5.27 km</bdi>.')}
          ${U('5270 / 1.2 = ' + Math.floor(5270 / 1.2) + ' s', '= <b>' + (5270 / 1.2 / 60).toFixed(1) + ' minutes</b>', 'steady 24x ‡: ' + Math.round(5270 / 1.2 / 24) + ' s, about 3 min')}
          ${S('Other speeds are multiples, such as <b>24x</b>. The quoted figure is the <b>maximum</b> the drive can achieve.', 'السرعات التانية مضاعفات زي <b><bdi dir="ltr">24x</bdi></b>. والرقم المكتوب هو <b>أقصى</b> سرعة للـ drive.')}
          ${S('<b>Random access is difficult:</b>', '<b>الوصول العشوائي صعب:</b>')}
          <${UL} items=${A ? ['حرّك الـ head لمكان تقريبي.', 'اظبط السرعة الصح.', 'اقرا العنوان.', 'اتظبط على المكان المطلوب.'] : ['Move the head to a rough position.', 'Set the correct speed.', 'Read the address.', 'Adjust to the required location.']} />
          <${Hand}>${t('four steps, so slow vs. a hard drive', 'أربع خطوات، فبطيء جنب الهارد')}</${Hand}>`),
        page(html`
          <${H2}>${t('The optical family', 'عيلة الـ optical')}</${H2}>
          <${TB} cols="70px 1fr" rows=${A ? [['CD', 'صوت رقمي، 12 cm، أكتر من 60 دقيقة متواصلة، مش بيتمسح'], ['CD-ROM', 'بيانات كمبيوتر، 12 cm، أكتر من 650 ميجا، مش بيتمسح'], ['CD-R', 'زي الـ CD-ROM، وبتكتب <b>مرة واحدة</b>'], ['CD-RW', 'زي الـ CD-ROM، وبتمسح وتكتب <b>كذا مرة</b>'], ['DVD', 'فيديو مضغوط وبيانات كتير، 8 و 12 cm، لحد 17 جيجا على الوشين. الأساسي قراية بس (DVD-ROM)'], ['DVD-R', 'تكتب <b>مرة واحدة</b>، ووش واحد بس'], ['DVD-RW', 'تمسح وتكتب <b>كذا مرة</b>، ووش واحد بس'], ['Blu-ray', 'فيديو عالي الجودة، ليزر 405 nm، و 25 جيجا للطبقة على وش واحد']] : [['CD', 'digitized audio, 12 cm, more than 60 minutes uninterrupted, nonerasable'], ['CD-ROM', 'computer data, 12 cm, more than 650 Mbytes, nonerasable'], ['CD-R', 'like a CD-ROM, written <b>only once</b>'], ['CD-RW', 'like a CD-ROM, erased and rewritten <b>multiple times</b>'], ['DVD', 'compressed video and large data, 8 and 12 cm, up to 17 Gbytes double-sided. Basic DVD is read-only (DVD-ROM)'], ['DVD-R', 'written <b>only once</b>, one-sided only'], ['DVD-RW', 'rewritten <b>multiple times</b>, one-sided only'], ['Blu-ray', 'high definition video, 405 nm laser, 25 Gbytes a layer on one side']]} />
          <${Hand}>${t('ROM = read, R = once, RW = again and again', 'الـ ROM قراية، والـ R مرة، والـ RW كتير')}</${Hand}>`),
        page(html`
          <${H2}>${t('CD against DVD (review question 7)', 'الـ CD قصاد الـ DVD (سؤال مراجعة 7)')}</${H2}>
          <${TB} cols="58px 1fr 1fr" head=${true} rows=${A ? [['', 'CD', 'DVD'], ['بيشيل', 'صوت رقمي (أو بيانات كـ CD-ROM)', 'فيديو رقمي مضغوط وبيانات كتير'], ['المقاس', '12 cm', '8 و 12 cm'], ['السعة', 'حوالي 650 ميجا', 'لحد 17 جيجا على الوشين']] : [['', 'CD', 'DVD'], ['Stores', 'digitized audio (or data as CD-ROM)', 'digitized, compressed video and large volumes of data'], ['Size', '12 cm', '8 and 12 cm'], ['Capacity', 'about 650 Mbytes', 'up to 17 Gbytes double-sided']]} />
          <${H2}>${t('High definition', 'الـ high definition')}</${H2}>
          ${S('Much higher capacity than DVD: a <b>shorter wavelength</b> laser (blue-violet) and <b>smaller pits</b>. In <b>Blu-ray</b> the data layer is closer to the laser: tighter focus, less distortion, smaller pits. 25 GB on a single layer.', 'سعة أعلى بكتير من الـ DVD: ليزر <b>طوله الموجي أقصر</b> (blue-violet) و <b>pits أصغر</b>. وفي الـ <b>Blu-ray</b> طبقة البيانات أقرب لليزر: تركيز أدق وتشويه أقل و pits أصغر. والطبقة 25 جيجا.')}
          ${S('BD-ROM read only, BD-R once, BD-RE re-recordable. The slide types the last two as BR-R and BR-RE ‡.', 'الـ BD-ROM قراية بس، والـ BD-R مرة، والـ BD-RE كذا مرة. السلايد كاتب آخر اتنين BR-R و BR-RE ‡.')}`),
        page(html`
          <${H1}>${t('Old, slow and still employed', 'قديم وبطيء ولسه شغال')}</${H1}>
          <${Def}>${X('<b>Magnetic tape</b>: <b>serial access</b>, <b>slow</b>, <b>very cheap</b>, used for <b>backup and archive</b>.', 'الـ <b>magnetic tape</b>: وصول <b>بالترتيب (serial access)</b>، و<b>بطيء</b>، و<b>رخيص جدًا</b>، وبيستخدم للـ <b>backup والـ archive</b>.')}</${Def}>
          <${Box} kind="exam">${mq('b-tape', /^What are the magnetic Tape/)}</${Box}>`, t('Magnetic tape', 'الـ magnetic tape')),
        page(html`
          <${Box} kind="pencil">${S('Which device or level is it?', 'الكلام ده عن مين؟')}</${Box}>
          <${Sort} id="s-all" bins=${[['0', 'RAID 0'], ['1', 'RAID 1'], ['5', 'RAID 5'], ['6', 'RAID 6']]} items=${A ? [['محتاج 2N أقراص', 1], ['مفيش redundancy', 0], ['الـ parity بيلف على الأقراص', 2], ['لازم 3 يعطلوا', 3], ['اقرا من أي نسخة', 1], ['الأوحش في الـ availability', 0], ['مستخدم في الـ network servers', 2], ['حسابين parity', 3]] : [['Needs 2N disks', 1], ['No redundancy', 0], ['Parity moves round the disks', 2], ['Three must fail', 3], ['Read from either copy', 1], ['Lowest data availability', 0], ['Common in network servers', 2], ['Two parity calculations', 3]]} />`),

        page(html`
          <${Bullets} items=${A ? [
            'الـ substrate مش مغناطيسي وعليه طبقة مغناطيسية. الـ head ثابت والـ platter بيلف.', 'الـ sector أصغر block. وفي الـ ST506 منه 512 من 600 byte بيانات.', 'الـ CAV سهل وبيضيّع مساحة. الـ CLV بيبطأ بره والسعة والـ delay بيزيدوا.', 'الـ cylinder هو الـ tracks المتحاذية.', 'الـ latency فيها seek و rotational، والـ access بيزود transfer.', 'الـ RAID كذا قرص والـ O/S شايفهم واحد. و 0 مالوش استرجاع.', 'الـ 1 بـ 2N. والـ 3 و 4 و 5 بـ <bdi dir="ltr">N + 1</bdi>. والـ 6 بـ <bdi dir="ltr">N + 2</bdi>.', 'القرص الضايع هو الـ XOR بتاع الباقيين.', 'الـ RAID 5 وزّع الـ parity عشان الـ bottleneck.'
          ] : [
            'A nonmagnetic substrate with a magnetized coat. The head is stationary, the platter rotates.', 'A sector is the minimum block. ST506: 512 of 600 bytes are data.', 'CAV: simple, wastes outer space. CLV: slower at the edge, capacity and delay increase.', 'A cylinder is the set of aligned tracks.', 'Latency = seek + rotational. Access = latency + transfer.', 'RAID: many disks, one logical drive. Level 0 cannot recover.', '1 needs 2N. 3, 4, 5 need N + 1. 6 needs N + 2.', 'A lost disk = XOR of all the others.', 'RAID 5 spreads the parity to avoid the bottleneck.'
          ]} />`, t('Bullet points', 'الخلاصة')),
        page(html`
          <div className="hf-end">
            <${H1}>${t('Rebuild complete', 'الـ rebuild خلص')}</${H1}>
            <${P}>${t('Now check that the data survived, in your head this time.', 'اتأكد بقى إن البيانات لسه موجودة، بس في دماغك انت.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [7], t: Date.now() } }}>${t('Take the Lecture 7 quiz', 'حل كويز المحاضرة 7')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 7, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 7, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
