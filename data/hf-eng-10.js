// Head First chapter for English Language Lecture 10 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Glossary and translation: how the finals ask it, every asked word in both directions, all 246 words group by group with tricks and a cover-and-check table,
// match, cut and spelling games, the flash drill, traps, and the three finals solved. The word tables are read from the lecture's own notes, so they can never differ from them.
// Scenes, jokes and memory tricks marked "ours" are ours; ‡ = not printed in the book.
(function () {
  const H = window.HF; H.chapters.eng = H.chapters.eng || {};
  const { html } = H.K; const { useState } = React;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-eng10')) {
    const s = document.createElement('style'); s.id = 'hf-css-eng10';
    s.textContent = `
.hfb .hf-eng10-a{ font-family:"IBM Plex Sans Arabic", var(--body); unicode-bidi:isolate; }
.hfb .hf-eng10-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:7px; overflow:hidden; }
.hfb .hf-eng10-tb > *{ padding:3px 7px; min-width:0; border-top:1px solid var(--hf-grey2); color:var(--ink); background:var(--paper); }
.hfb .hf-eng10-tb > .e{ font:600 13.5px/1.35 var(--body); text-align:left; }
.hfb .hf-eng10-tb > .r{ font:500 14px/1.45 "IBM Plex Sans Arabic", var(--body); text-align:right; }
.hfb .hf-eng10-tb.tight > *{ padding-top:2px; padding-bottom:2px; } .hfb .hf-eng10-tb.tight > .r{ font-size:13.5px; line-height:1.4; }
.hfb .hf-eng10-tb > .k{ color:var(--hf-k); font-weight:800; background:var(--hf-grey); }
.hfb .hf-eng10-tb > button{ border-width:1px 0 0; border-style:dashed; border-color:var(--hf-grey2); cursor:pointer; background:var(--hf-grey2); min-height:26px; font:700 13px/1 var(--body); color:var(--graphite); }
.hfb .hf-eng10-hide{ display:flex; gap:7px; align-items:center; }
.hfb .hf-eng10-hide button{ flex:1; font:700 13px/1.1 var(--body); min-height:32px; border-radius:7px; border:1.5px solid var(--hf-line); background:var(--paper); color:var(--ink); cursor:pointer; padding:3px 5px; }
.hf-ar .hf-eng10-hide button{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-eng10-hide button[aria-pressed="true"]{ background:var(--hf-line); color:var(--paper); }
.hfb .hf-eng10-g{ display:grid; border:1.5px solid var(--hf-line); border-radius:7px; overflow:hidden; }
.hfb .hf-eng10-g > span{ padding:5px 7px; font-size:14px; line-height:1.35; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-eng10-g > span.h{ font:800 13.5px/1.3 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-eng10-g > span.k{ font-weight:800; color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-eng10-g > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-eng10-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-eng10-two > div{ border:1.6px solid var(--hf-line); border-radius:9px; padding:7px 8px; background:var(--paper); text-align:center; }
.hfb .hf-eng10-two b{ display:block; font:800 16px/1.25 var(--body); color:var(--hf-k); }
.hfb .hf-eng10-two p{ margin:3px 0 0; font-size:14px; line-height:1.4; } .hf-ar .hf-eng10-two p{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-eng10-sp{ display:grid; gap:6px; }
.hfb .hf-eng10-sp .w{ font:600 14px/1.3 "IBM Plex Sans Arabic", var(--body); margin:0 0 3px; text-align:start; }
.hfb .hf-eng10-sp .o{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:5px; }
.hfb .hf-eng10-sp button{ font:600 13.5px/1.1 var(--body); min-height:32px; padding:3px 2px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; min-width:0; }
.hfb .hf-eng10-sp button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 14%, var(--paper)); } .hfb .hf-eng10-sp button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 12%, var(--paper)); }
.hfb .hf-eng10-dots{ display:flex; gap:6px; justify-content:center; } .hfb .hf-eng10-dots button{ width:36px; height:32px; border-radius:8px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); font:700 13.5px/1 var(--body); cursor:pointer; }
.hfb .hf-eng10-dots button[aria-pressed="true"]{ background:var(--hf-line); color:var(--paper); border-color:var(--hf-line); }
.hfb .hf-eng10-ex{ margin:0; font:600 14.5px/1.5 var(--body); } .hfb .hf-eng10-ex.r{ font-family:"IBM Plex Sans Arabic", var(--body); direction:rtl; text-align:right; }
`;
    document.head.appendChild(s);
  }

  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const Arab = s => '<span class="hf-eng10-a" dir="rtl" lang="ar">' + s + '</span>';
  const Eng = s => '<bdi dir="ltr">' + s + '</bdi>';
  const Raw = ({ cls, s, dir }) => html`<span className=${cls} dir=${dir} dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  // a group's words, straight from the notes table; one side can be covered and opened word by word
  function Words({ sec, a = 0, b = 99, wide }) {
    const kit = H.K.useKit(), ar = useAr(), [hide, setHide] = H.K.useSlot('w' + sec + '-' + a, ''), [open, setOpen] = useState({});
    const rows = kit.course.lectures.find(l => l.n === 10).notes[sec].table.slice(1).slice(a, b);
    const flip = v => { setOpen({}); setHide(hide === v ? '' : v); };
    const cell = (i, side, cls, dir, s) => hide === side && !open[i] ? html`<button key=${side + i} onClick=${() => setOpen(Object.assign({}, open, { [i]: 1 }))} aria-label=${ar ? 'اكشف الكلمة' : 'Show this word'}>?</button>` : html`<${Raw} key=${side + i} cls=${cls} dir=${dir} s=${s} />`;
    return html`<div className="hf-eng10-hide hf-in"><button aria-pressed=${String(hide === 'r')} onClick=${() => flip('r')}>${ar ? 'غطّي العربي' : 'Cover the Arabic'}</button><button aria-pressed=${String(hide === 'e')} onClick=${() => flip('e')}>${ar ? 'غطّي الإنجليزي' : 'Cover the English'}</button></div>
      <div className="hf-eng10-tb hf-in" dir="ltr" style=${{ gridTemplateColumns: wide || 'minmax(0,1fr) minmax(0,1.12fr)' }}>${rows.map((r, i) => [cell(i, 'e', 'e' + (/<b>/.test(r[0]) ? ' k' : ''), 'ltr', strip(r[0])), cell(i, 'r', 'r', 'rtl', strip(r[1]))])}</div>`;
  }
  // the asked words (sections 1 and 2 of the notes); the finals pages at the end show who asked what
  function Asked({ sec }) {
    const kit = H.K.useKit(), rows = kit.course.lectures.find(l => l.n === 10).notes[sec].table.slice(1), back = sec === 2;
    return html`<div className="hf-eng10-tb tight hf-in" dir="ltr" style=${{ gridTemplateColumns: 'minmax(0,1fr) minmax(0,1.12fr)' }}>${rows.map((r, i) => { const e = strip(r[back ? 1 : 0]), w = strip(r[back ? 0 : 1]);
      return [html`<${Raw} key=${'a' + i} cls="e k" dir="ltr" s=${e} />`, html`<${Raw} key=${'b' + i} cls="r" dir="rtl" s=${w} />`]; })}</div>`;
  }

  // tap a letter to cut the long word after it (the parts and their meanings are ours, ‡)
  const CUT = [['microbiology', [4, 7], ['very small', 'life', 'study of'], ['دقيق', 'حياة', 'علم']], ['anthropology', [7], ['human being', 'study of'], ['إنسان', 'علم']], ['archaeology', [6], ['very old', 'study of'], ['قديم', 'علم']], ['psychology', [5], ['mind', 'study of'], ['نفس', 'علم']], ['biochemistry', [2], ['life', 'chemistry'], ['حياة', 'كيمياء']]];
  function Cut() {
    const ar = useAr(), [k, setK] = H.K.useSlot('cut:k', 0), [all, setAll] = H.K.useSlot('cut', {});
    const [w, cuts, en, arN] = CUT[k], mine = all[k] || [], ok = mine.length === cuts.length && cuts.every(c => mine.includes(c));
    const put = v => setAll(Object.assign({}, all, { [k]: v })), parts = []; let s = 0; cuts.concat(w.length - 1).forEach(c => { parts.push(w.slice(s, c + 1)); s = c + 1; });
    return html`<div className="hf-in"><div className="hf-eng10-dots" dir="ltr">${CUT.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} aria-label=${'Word ' + (j + 1)} onClick=${() => setK(j)}>${j + 1}</button>`)}</div>
      <div className=${'hf-tok' + (ok ? ' done' : '')} dir="ltr" role="group" aria-label="Letters: tap one to cut after it" style=${{ marginTop: '8px' }}>${[...w].map((ch, i) => html`<button key=${i} className=${mine.includes(i) ? 'cut' : ''} aria-pressed=${String(mine.includes(i))} aria-label=${'Cut after ' + ch} onClick=${() => i < w.length - 1 && put(mine.includes(i) ? mine.filter(x => x !== i) : mine.concat(i))}><span>${ch}</span></button>`)}</div>
      ${ok ? html`<div className="hf-toks" style=${{ marginTop: '6px', justifyContent: 'center' }}>${parts.map((p, i) => html`<span key=${i}><code>${p}</code><span className="hf-eng10-a" style=${{ border: 0, padding: 0 }}>${ar ? arN[i] : en[i]}</span></span>`)}</div>`
      : html`<div className="hf-row" style=${{ justifyContent: 'center', marginTop: '6px' }}><span className="hf-p small">${ar ? 'المطلوب ' + (cuts.length === 1 ? 'قطعة واحدة' : 'قطعتين') : cuts.length + (cuts.length === 1 ? ' cut' : ' cuts') + ' needed'}</span><button className="hf-btn" onClick=${() => put(cuts.slice())}>${ar ? 'ورّيني' : 'Show me'}</button></div>`}</div>`;
  }

  // one right spelling out of three
  const SPELL = [['رسوم التعليم', ['tution', 'tuition', 'tuision'], 1], ['منحة دراسية', ['scholarship', 'sholarship', 'scolarship'], 0], ['الذكاء (الاصطناعي)', ['inteligence', 'intelligance', 'intelligence'], 2], ['(لغة) البرمجة', ['programing', 'programming', 'progaming'], 1], ['(سياسة) الخصوصية', ['privacey', 'privecy', 'privacy'], 2], ['متصفح', ['browser', 'browzer', 'brawser'], 0]];
  function Spell() {
    const ar = useAr(), [p, setP] = H.K.useSlot('spell', {}), n = SPELL.filter((x, i) => p[i] === x[2]).length;
    return html`<div className="hf-eng10-sp hf-in">${SPELL.map(([w, o, a], i) => html`<div key=${i}><p className="w"><${Raw} cls="hf-eng10-a" dir="rtl" s=${w} /></p><div className="o" dir="ltr">${o.map((x, j) => html`<button key=${j} className=${p[i] == null ? '' : j === a ? 'ok' : j === p[i] ? 'no' : ''} onClick=${() => p[i] == null && setP(Object.assign({}, p, { [i]: j }))}>${x}</button>`)}</div></div>`)}
      ${Object.keys(p).length > 0 && html`<div className="hf-row"><span className="hf-score"><bdi dir="ltr">${n} / ${SPELL.length}</bdi></span><button className="hf-btn" onClick=${() => setP({})}>${ar ? 'امسح' : 'Clear'}</button></div>`}</div>`;
  }

  H.chapters.eng[10] = {
    title: 'Glossary and Translation', kicker: 'Chapter 10', run: 'glossary',
    ar: { title: 'الـ Glossary والترجمة', kicker: 'الفصل 10', run: 'كلمات الترجمة' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Fig, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 10), arQ = ((window.AR && window.AR.eng && window.AR.eng.lectures && window.AR.eng.lectures[10]) || {}).quiz || [];
      // practice questions written for this site (this lecture has no printed MCQ)
      const pq = (id, re) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q))); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const G = ({ cols, rows, head }) => html`<div className="hf-eng10-g hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-eng10-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b dir="ltr">${x[0]}</b><p>${T(x[1])}</p></div>`)}</div>`;
      // a match game built from the glossary: English words by name; ltr = English on the left
      const all = lec.notes.slice(3, 20).flatMap(s => s.table.slice(1)).map(r => [strip(r[0]), strip(r[1]).replace(/\s*\(الكتاب:.*$/, '').replace(/\s*‡/g, '')]);
      const Game = ({ id, words, back }) => { const rows = words.map(w => all.find(r => r[0] === w) || [w, '']), n = rows.length, ord = rows.map((_, i) => (i * (n % 3 ? 3 : 5) + 2) % n), ars = r => Arab(r[1].split('|')[0].trim()), en = r => Eng(r[0]);
        return html`<${Match} id=${id} left=${rows.map(back ? ars : en)} right=${ord.map(i => (back ? en : ars)(rows[i]))} answer=${rows.map((_, i) => ord.indexOf(i))} />`; };
      const ex = (id, s, e, toAr) => { const it = kit.course.exams[e].sections[s].items[0]; const [q, w] = it.q.split(/:\s*/); return html`<${Box} kind="exam" title=${q}><p className=${'hf-eng10-ex' + (toAr ? '' : ' r')}>${w}</p></${Box}><${Reveal} id=${id}><div className="hf-p small" dir="ltr">${T(it.ans.replace(/<br>\s*<br>[\s\S]*$/, '').replace(/ \(p\. \d+(; [^)]*)?\)/g, '').replace(/<bdi>/g, '<span class="hf-eng10-a" dir="rtl">').replace(/<\/bdi>/g, '</span>'))}</div></${Reveal}>`; };
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Look at the word on your phone screen right now: <b>Password</b>. You read it every day. Can you write its Arabic, and then write it back in English without looking?', 'كلمة <b>Password</b> بتشوفها على موبايلك كل يوم. تعرف تكتب ترجمتها بالعربي؟ وبعدها تكتبها بالإنجليزي من غير ما تبص؟')}</${Box}>
          ${S('That is this whole chapter: words you already know, in <b>two directions</b>.', 'هو ده الفصل كله: كلمات إنت عارفها أصلًا، بس في <b>الاتجاهين</b>.')}
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Cover one side</b> of a table, say the word, then tap the ? to check.', '<b>غطّي ناحية</b> من الجدول، قول الكلمة، وبعدين دوس على علامة الاستفهام.')}</span></div>
            <div className="row"><span className="mk" style=${{ color: 'var(--hf-k)' }}>Aa</span><span>${X('A <b>coloured</b> word was asked in a final.', 'الكلمة <b>الملوّنة</b> جت في فاينال قبل كده.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A correction, or a fact that is not printed in the book.', 'تصحيح، أو معلومة مش مكتوبة في الكتاب.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('"Ours" = our own trick or joke.', 'لو كتبنا "من عندنا" يبقى الحيلة أو الهزار بتاعنا.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">10</span><span className="t">${A ? html`الفصل العاشر<br/>الترجمة` : html`Chapter ten<br/>Translation`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('One Word, One Mark', 'كلمة واحدة بدرجة')}</${H1}></div>
          <${Talk} who="lens">${X('I never ask for a sentence here. I give you a word. You give me a word.', 'أنا هنا مش بطلب جمل. بديك كلمة، وتديني كلمة.')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${X('And each one is a full mark? Give me ten!', 'وكل واحدة بدرجة كاملة؟ هات عشرة!')}</${Talk}>
          <${P}>${X('In this chapter: the <b>27 words</b> the finals already asked, then all <b>246 words</b> of the glossary pages 124 to 133, in 17 small groups.', 'في الفصل ده: <b>27 كلمة</b> جم في الامتحانات قبل كده، وبعدهم كل الـ <b>246 كلمة</b> من صفحة 124 لـ 133، متقسمين على 17 مجموعة صغيرة.')}</${P}>
          <${Grow} />
          <${Hand}>${t('Start with the 27: memory card came in all three finals.', 'ابدأ بالـ 27: بطاقة ذاكرة جت في التلات امتحانات.')}</${Hand}>`, t('How it is asked', 'السؤال بييجي إزاي')),

        page(html`
          <${H2}>${t('Every final has this question', 'السؤال ده في كل فاينال معانا')}</${H2}>
          <${P}>${X('It is worth <b>10 to 15 marks out of 60</b>. The words come from the glossary, <b>Part Four</b> of the course book, and each word is <b>one mark</b>.', 'عليه من <b>10 لـ 15 درجة من 60</b>. الكلمات من الـ glossary اللي في آخر كتاب المادة <bdi dir="ltr">(Part Four)</bdi>، وكل كلمة <b>بدرجة</b>.')}</${P}>
          <${G} cols="1.1fr 1fr 1fr .8fr" head=${true} rows=${[A ? ['الفاينال', 'للعربي', 'للإنجليزي', 'الدرجة'] : ['Final', 'Into Arabic', 'Into English', 'Marks'], ...lec.notes[0].table.slice(1).map(r => A ? [Eng(r[0]), r[1].replace(' words', '') + ' كلمات', r[2].replace(' words', '') + ' كلمات', r[3]] : r)]} />
          <${UL} items=${A ? ['الاتجاهين مطلوبين: من إنجليزي لعربي ومن عربي لإنجليزي.', 'لما تكتب بالإنجليزي الـ spelling مسؤوليتك.'] : ['Two directions: English to Arabic, and Arabic to English.', 'When you write the English, the spelling is on you.']} />
          <${Grow} />
          <${Box} kind="brain">${S('Where would you start: page 124 or page 133? Turn the page, the finals already told us.', 'تبدأ منين: صفحة 124 ولا صفحة 133؟ اقلب الصفحة، الامتحانات نفسها ردّت.')}</${Box}>`),

        page(html`<${Fig} name="en-gl-map" head=${t('Where the asked words came from', 'الكلمات اللي جت كانت منين')} />`),

        page(html`
          <${H2}>${t('How to read the tables', 'تقرا الجداول إزاي')}</${H2}>
          <${Def}>${X('<b>(ج) means the plural.</b> ' + Arab('ملف (ج) ملفات') + ' is file, files. If the exam word is singular, the singular is enough.', 'حرف <b>(ج) معناه جمع</b>: ملف (ج) ملفات. ولو كلمة الامتحان مفرد، المفرد كفاية.')}</${Def}>
          <${Def}>${X('<b>Verbs have three forms:</b> past, present, then the noun in brackets: ' + Arab('سجّل – يسجّل (تسجيل)') + '. Register came twice, without "to": write the verb and the noun.', '<b>الفعل ليه تلات أشكال</b>: ماضي، ومضارع، والمصدر بين قوسين: سجّل – يسجّل (تسجيل). كلمة register جت مرتين: اكتب الفعل ومعاه المصدر.')}</${Def}>
          <${Def}>${X('<b>‡ after a word:</b> the book has a slip there. The table gives the right word first, then what the book wrote. We also added the missing hamzas ‡.', 'علامة <b>‡ جنب كلمة</b> معناها إن الكتاب غلط فيها. هتلاقي الصح الأول، وبعده المكتوب في الكتاب. وكمان ضفنا الهمزات الناقصة ‡.')}</${Def}>
          <${Grow} />
          <${P} small=${true}>${X('Order of study: <b>124-125</b>, then <b>126-129</b>, then <b>130-133</b> (school subjects, not asked yet). After 133 come basic verbs, the city, transport and travel (134 to 141). No paper we have asked them, so they are not here.', 'ذاكر بالترتيب: <bdi dir="ltr">124-125</bdi>، وبعدها <bdi dir="ltr">126-129</bdi>، وبعدها <bdi dir="ltr">130-133</bdi> (لسه ماجتش). بعد 133 فيه أفعال أساسية والمدينة والمواصلات والسفر (لحد 141). مفيش امتحان معانا سأل فيهم، فمش هنا.')}</${P}>`),

        page(html`
          <${H2}>${t('Asked: English to Arabic', 'جت: من إنجليزي لعربي')}</${H2}>
          <${Asked} sec=${1} />
          `, t('Words already asked', 'كلمات جت قبل كده')),

        page(html`
          <${H2}>${t('Asked: Arabic to English', 'جت: من عربي لإنجليزي')}</${H2}>
          <${Asked} sec=${2} />
          <${Grow} />
          ${S('Tuition, scholarship, CPU and memory card came in <b>both directions</b>.', 'جم في <b>الاتجاهين</b>: رسوم التعليم، ومنحة، ووحدة المعالجة المركزية، وبطاقة ذاكرة.')}`),

        page(html`
          <${H2}>${t('Which spelling is right?', 'أنهي spelling صح؟')}</${H2}>
          <${Spell} />
          <${Grow} />
          <${Hand}>${t('tuItion, SCHolarship, inteLLigence, prograMMing', 'التكرار مهم: حرفين l، وحرفين m')}</${Hand}>`),

        page(html`<${Fig} name="en-gl-drill" head=${t('Flash drill: the asked words first', 'درّب نفسك: الكلمات اللي جت الأول')} />`),

        page(html`
          <${H2}>${t('Group 1: the computer', 'مجموعة 1: الكمبيوتر')}</${H2}>
          ${S('<b>CPU</b> = central processing unit. <b>RAM</b> = random access memory ‡. The Arabic translates the full name, word by word.', 'اختصار <b>CPU</b> هو <bdi dir="ltr">central processing unit</bdi>، و <b>RAM</b> هي <bdi dir="ltr">random access memory</bdi> ‡. والعربي ترجمة الاسم الكامل.')}
          <${Words} sec=${3} a=${0} b=${9} />
          <${Grow} />
          ${S('Processor is one word, ' + Arab('معالج') + '. Hard <b>disk</b> is ' + Arab('قرص') + ', hard <b>drive</b> is ' + Arab('محرك') + '.', 'كلمة <bdi dir="ltr">processor</bdi> معالج بس. وكلمة <bdi dir="ltr">disk</bdi> قرص، أما <bdi dir="ltr">drive</bdi> فمحرك.')}`, t('Technology words', 'كلمات التكنولوجيا')),

        page(html`
          <${H2}>${t('Group 1: around the computer', 'مجموعة 1: حوالين الكمبيوتر')}</${H2}>
          <${Words} sec=${3} a=${9} b=${18} />
          <${Grow} />
          <${Box} kind="watch">${S('The book writes ' + Arab('طباعة') + ' for printer. That is <b>printing</b>. The machine is ' + Arab('طابعة') + ' ‡.', 'الكتاب كاتب طباعة قدام <bdi dir="ltr">printer</bdi>. دي عملية الطبع، أما الجهاز فاسمه <b>طابعة</b> ‡.')}</${Box}>`),

        page(html`
          <${H2}>${t('Group 2: software and data', 'مجموعة 2: البرمجيات والبيانات')}</${H2}>
          ${S('Data is ' + Arab('بيانات') + '. The base that holds it is the <b>database</b>: ' + Arab('قاعدة البيانات') + '.', 'الـ data بيانات، والقاعدة اللي شايلاها هي الـ <b>database</b>: قاعدة البيانات.')}
          <${Words} sec=${4} a=${0} b=${8} />
          <${Grow} />
          ${S('Hardware has three translations: any one is right. Software is ' + Arab('برمجيات') + '; one program is ' + Arab('برنامج') + '.', 'كلمة <bdi dir="ltr">hardware</bdi> ليها تلات ترجمات وأي واحدة تنفع. والـ <bdi dir="ltr">software</bdi> برمجيات، أما البرنامج الواحد فهو <bdi dir="ltr">program</bdi>.')}`),

        page(html`
          <${H2}>${t('Group 2: media', 'مجموعة 2: الوسائط')}</${H2}>
          <${Words} sec=${4} a=${8} b=${17} />
          ${S('<b>Virtual:</b> the book gives ' + Arab('وهمي') + '. In computing you also meet ' + Arab('افتراضي') + ' ‡.', 'كلمة <b>virtual</b> في الكتاب وهمي، وفي الكمبيوتر هتلاقي كمان افتراضي ‡. في الامتحان امشي مع الكتاب.')}
          <${Grow} />
          <${Hand}>${t('Wire-less: without a wire. (our trick)', 'يعني wireless من غير wire: لا سلكي (من عندنا)')}</${Hand}>`),

        page(html`
          <${H2}>${t('Group 3: networks and the web', 'مجموعة 3: الشبكات والويب')}</${H2}>
          <${Words} sec=${5} />
          <${Grow} />
          ${S('<b>Host</b> ' + Arab('مضيف') + ', <b>server</b> ' + Arab('خادم') + '. For the provider write all three words. The <b>browser</b> opens pages; the <b>search engine</b> finds them ‡.', 'الـ <b>host</b> مضيف والـ <b>server</b> خادم، وفي الـ provider اكتب التلات كلمات. الـ <b>browser</b> بيفتح الصفحات، ومحرك البحث بيدوّر عليها ‡.')}`),

        page(html`
          <${H2}>${t('Match: the first three groups', 'وصّل: من أول تلات مجموعات')}</${H2}>
          ${S('Tap the English, then its Arabic.', 'دوس على الإنجليزي، وبعدها على العربي بتاعه.')}
          <${Game} id="m1" words=${['Motherboard', 'Scanner', 'Bandwidth', 'Multimedia', 'Screensaver', 'Firewall', 'Host', 'Home page']} />
          <${Grow} />`),

        page(html`
          <${H2}>${t('Group 4: your account', 'مجموعة 4: حسابك')}</${H2}>
          ${S('<b>Username</b> is the name of the user, ' + Arab('اسم المستخدم') + '. <b>Password</b>: ' + Arab('كلمة السر') + ' or ' + Arab('كلمة المرور') + '.', 'الـ <b>username</b> اسم المستخدم، والـ <b>password</b> كلمة السر أو كلمة المرور.')}
          <${Words} sec=${6} a=${0} b=${8} />
          <${Grow} />
          ${S('<b>Profile</b> is a personal file: ' + Arab('ملف شخصي') + '. Forget the second word and it is only a file.', 'الـ <b>profile</b> ملف شخصي. لو نسيت كلمة شخصي، يبقى <bdi dir="ltr">file</bdi> وبس.')}`),

        page(html`
          <${H2}>${t('Group 4: the small print', 'مجموعة 4: الكلام الصغير اللي تحت')}</${H2}>
          <${Words} sec=${6} a=${8} b=${15} />
          <${Talk} who="cust">${X('I clicked "I agree". What did I agree to?', 'دوست على "موافق". وافقت على إيه؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Two things: ' + Arab('شروط الخدمة') + ' and ' + Arab('سياسة الخصوصية') + '. The second came in <b>two finals</b>.', 'حاجتين: شروط الخدمة، وسياسة الخصوصية. والتانية جت في <b>امتحانين</b>.')}</${Talk}>
          <${Grow} />`),

        page(html`
          <${H2}>${t('Group 5: files', 'مجموعة 5: الملفات')}</${H2}>
          ${S('The <b>folder</b> ' + Arab('مجلد') + ' holds the <b>files</b> ' + Arab('ملفات') + '. <b>Code</b> here is the text of a program, like HTML.', 'الـ <b>folder</b> مجلد وجواه الـ <b>files</b> ملفات. والـ <b>code</b> هنا يعني كود البرنامج زي الـ HTML.')}
          <${Words} sec=${7} a=${0} b=${8} />
          <${Grow} />
          ${S('<b>Font</b> is ' + Arab('خط') + ': the same Arabic word is a line and a handwriting.', 'الـ <b>font</b> خط، ونفس الكلمة للسطر المرسوم ولخط الإيد.')}`),

        page(html`
          <${H2}>${t('Group 5: messages and the phone', 'مجموعة 5: رسايل المواقع والموبايل')}</${H2}>
          <${Words} sec=${7} a=${8} b=${17} />
          <${Grow} />
          ${S('Three rows are ready sentences that sites show. Learn them whole.', 'تلات سطور منهم جمل جاهزة بتظهر في المواقع. احفظها زي ما هي.')}
          <${Hand}>${t('"An error has occurred." You know it well.', 'جملة "حصل خطأ" إنت حافظها من غير مذاكرة.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Group 6: computer verbs', 'مجموعة 6: أفعال الكمبيوتر')}</${H2}>
          <${Words} sec=${8} wide="minmax(0,.62fr) minmax(0,1fr)" />
          <${Grow} />
          ${S('For <b>surf</b> the book writes ' + Arab('صفح') + '. The web verb is ' + Arab('تصفّح') + ' ‡, like ' + Arab('متصفح') + ', browser.', 'قدام <b>surf</b> الكتاب كاتب صفح، والصح تصفّح ‡، من نفس أصل متصفح.')}`),

        page(html`
          <${H2}>${t('Match back: Arabic to English', 'وصّل بالعكس: من عربي لإنجليزي')}</${H2}>
          <${Talk} who="disk">${X('<b>Download:</b> it comes <b>to</b> your device. <b>Upload:</b> it goes <b>from</b> your device. They are opposites.', 'الـ <b>download</b> بييجي <b>لجهازك</b>، والـ <b>upload</b> بيطلع <b>من جهازك</b>. الاتنين عكس بعض.')}</${Talk}>
          <${Game} id="m2" back=${true} words=${['to download', 'to upload', 'to activate', 'to delete', 'Folder', 'Balance']} />
          <${Grow} />`),

        page(html`
          <${H2}>${t('Group 7: from nursery to university', 'مجموعة 7: من الحضانة للجامعة')}</${H2}>
          ${S('The school steps come <b>in order</b>. Climb them once a day.', 'مراحل التعليم مكتوبة <b>بالترتيب</b>. اطلعها سلمة سلمة.')}
          <${Words} sec=${9} a=${0} b=${8} />
          <${Grow} />
          ${S('For <b>higher education</b> the book gives ' + Arab('الدراسات العليا') + '. That normally means postgraduate studies; higher education is ' + Arab('التعليم العالي') + ' ‡.', 'قدام <b>higher education</b> الكتاب كاتب الدراسات العليا، والمعروف إنها التعليم العالي ‡.')}`, t('Education words', 'كلمات التعليم')),

        page(html`
          <${H2}>${t('Group 7: inside the university', 'مجموعة 7: جوه الجامعة')}</${H2}>
          <${Words} sec=${9} a=${8} b=${16} />
          <${Grow} />
          ${S('The <b>curriculum</b> ' + Arab('منهج') + ' is the whole plan. A <b>school subject</b> ' + Arab('مادة') + ' is one part of it. For academy you also meet ' + Arab('أكاديمية') + ' ‡.', 'الـ <b>curriculum</b> هو المنهج كله، والـ <b>school subject</b> مادة واحدة منه. وكلمة academy ليها كمان ترجمة أكاديمية ‡.')}`),

        page(html`
          <${H2}>${t('Group 8: degrees and people', 'مجموعة 8: الشهادات والناس')}</${H2}>
          <${Words} sec=${10} />
          <${Grow} />
          ${S("The book prints Masters'. The usual spelling is <b>Master's</b> ‡.", "الكتاب كاتب الـ apostrophe بعد حرف s، والمعروف <bdi dir=\"ltr\"><b>Master's</b></bdi> ‡.")}`),

        page(html`
          <${H2}>${t('BA, BS, and a third word', 'الفرق بين BA و BS وكلمة تالتة')}</${H2}>
          <${Two} a=${['BA', t('bachelor of <b>arts</b><br/>' + Arab('ليسانس'), 'للآداب <bdi dir="ltr">(arts)</bdi><br/>ليسانس')]} b=${['BS', t('bachelor of <b>science</b><br/>' + Arab('بكالوريوس'), 'للعلوم <bdi dir="ltr">(science)</bdi><br/>بكالوريوس')]} />
          ${S('<b>Baccalaureate</b> is ' + Arab('بكالوريا') + ': a different word, not a university degree.', 'كلمة <b>baccalaureate</b> بكالوريا: كلمة تالتة خالص.')}
          ${S('A <b>pupil</b> is ' + Arab('تلميذ') + ', a <b>student</b> ' + Arab('طالب') + '. A <b>teacher</b> is ' + Arab('مدرس') + ', a <b>professor</b> ' + Arab('أستاذ') + '.', 'الـ <b>pupil</b> تلميذ والـ <b>student</b> طالب. والـ <b>teacher</b> مدرس والـ <b>professor</b> أستاذ.')}
          <${Grow} />
          <${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${pq('q-bs', /BS \(bachelor of science\)/)}</${Box}>`),

        page(html`
          <${H2}>${t('Group 9: lessons and exams', 'مجموعة 9: الدروس والامتحانات')}</${H2}>
          ${S('<b>Exam</b> is ' + Arab('امتحان') + ', <b>test</b> is ' + Arab('اختبار') + '. Do not swap them.', 'كلمة <b>exam</b> امتحان، و <b>test</b> اختبار. ماتبدّلهمش.')}
          <${Words} sec=${11} a=${0} b=${9} />
          <${Grow} />
          ${S('<b>Research:</b> the book gives the plural ' + Arab('أبحاث') + '. The singular is ' + Arab('بحث') + ' ‡, the same word as search.', 'كلمة <b>research</b> في الكتاب أبحاث بالجمع. والمفرد بحث ‡، زي كلمة <bdi dir="ltr">search</bdi>.')}`),

        page(html`
          <${H2}>${t('Group 9: the class', 'مجموعة 9: الفصل')}</${H2}>
          <${Words} sec=${11} a=${9} b=${17} />
          <${G} cols="1fr 1fr 1.25fr" rows=${[['class', 'class period', 'grade, form'], [Arab('فصل'), Arab('حصة'), Arab('صف')], A ? ['المكان والطلبة', 'وقت الدرس', 'السنة الدراسية'] : ['the group', 'one lesson time', 'your school year']]} />
          <${Grow} />`),

        page(html`
          <${H2}>${t('Group 10: money for study', 'مجموعة 10: فلوس الدراسة')}</${H2}>
          <${Words} sec=${12} a=${0} b=${6} />
          <${Box} kind="watch">${S(Arab('رسوم التعليم') + ' is <b>tuition</b>. The row cost, fee is ' + Arab('كلفة') + '. A scholarship is given to you; a student loan must be <b>paid back</b> ‡.', 'رسوم التعليم هي <b>tuition</b>. أما <bdi dir="ltr">cost, fee</bdi> فقدامهم كلفة. والمنحة بتاخدها، لكن القرض الدراسي <b>بترجّعه</b> ‡.')}</${Box}>
          <${Grow} />
          <${Hand}>${t('Three of these six were asked in the finals.', 'تلاتة من الستة دول جم في الفاينال.')}</${Hand}>`),

        page(html`
          <${Fireside} sub=${t('Tonight: Tuition and Scholarship. (our invention)', 'الليلة: الـ tuition والـ scholarship (من خيالنا)')} />
          <${Chat} names=${['Tuition', 'Scholarship']} lines=${A ? [
            [0, 'أنا رسوم التعليم. الطالب <b>بيدفعني</b>.'], [1, 'وأنا المنحة. الطالب <b>بياخدني</b>.'],
            [0, 'جيت في امتحانين: مرة للعربي ومرة للإنجليزي.'], [1, 'وأنا كمان، وفي الاتجاهين.'],
            [0, 'محدش بيعرف يكتبني. بينسوا حرف <bdi dir="ltr">i</bdi>.'], [1, 'وأنا بينسوا حرف <bdi dir="ltr">c</bdi> أو <bdi dir="ltr">h</bdi>.'],
            [0, 'والاسم العام لكل ده؟'], [1, 'الـ <b>funding</b>، يعني تمويل.']
          ] : [
            [0, 'I am ' + Arab('رسوم التعليم') + '. The student <b>pays</b> me.'], [1, 'I am ' + Arab('منحة') + '. The student <b>gets</b> me.'],
            [0, 'I was in two finals, once in each direction.'], [1, 'So was I.'],
            [0, 'Nobody can spell me. They forget my second i.'], [1, 'They forget my c or my h.'],
            [0, 'Is there a general word for all this?'], [1, '<b>Funding</b>, ' + Arab('تمويل') + '.']
          ]} />`),

        page(html`
          <${H2}>${t('Group 10: in your school bag', 'مجموعة 10: في شنطة المدرسة')}</${H2}>
          <${Words} sec=${12} a=${6} b=${17} />
          <${Grow} />
          ${S('A <b>pen</b> is ' + Arab('قلم') + '. A <b>pencil</b> is ' + Arab('قلم رصاص') + '.', 'الـ <b>pen</b> قلم، والـ <b>pencil</b> قلم رصاص.')}`),

        page(html`
          <${H2}>${t('Group 11: study verbs', 'مجموعة 11: أفعال الدراسة')}</${H2}>
          <${Words} sec=${13} a=${0} b=${7} />
          <${Grow} />
          ${S('You <b>teach</b>: you give. You <b>learn</b>: you receive. To study a <b>subject</b> is ' + Arab('درس') + '; to study <b>for a test</b> is ' + Arab('ذاكر') + '.', 'الـ <b>teach</b> إنت اللي بتدي، والـ <b>learn</b> إنت اللي بتاخد. وفعل study: درس لو مادة، وذاكر لو للامتحان.')}`),

        page(html`
          <${H2}>${t('Group 11: pass and fail', 'مجموعة 11: النجاح والسقوط')}</${H2}>
          <${Words} sec=${13} a=${7} b=${16} />
          <${Grow} />
          ${S('<b>Grade</b> is ' + Arab('درجة') + ' here. On page 128 it is ' + Arab('صف') + '. People also say ' + Arab('تخرج من') + ' ‡.', 'كلمة <b>grade</b> هنا درجة، وفي صفحة 128 صف. والناس بتقول كمان تخرج من ‡.')}`),

        page(html`
          <${H2}>${t('Match: school life', 'وصّل: حياة الطالب')}</${H2}>
          <${Game} id="m3" words=${['kindergarten', 'department', 'homework (or duty)', 'eraser', 'to memorize', 'to be absent (from)', 'recess, holiday', 'encyclopedia']} />
          <${Grow} />
          <${Hand}>${t('Eight right? Take a real recess.', 'التمانية صح؟ خد إجازة بجد.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Group 12: sums', 'مجموعة 12: الحساب')}</${H2}>
          <${Words} sec=${14} a=${0} b=${8} />
          <${Grow} />
          ${S('<b>The small word matters:</b> subtract <b>from</b> ' + Arab('من') + ', multiply <b>by</b> ' + Arab('في') + ', divide <b>by</b> ' + Arab('على') + '.', '<b>حرف الجر مهم:</b> طرح <b>من</b>، وضرب <b>في</b>، وقسم <b>على</b>. يعني <bdi dir="ltr">by</bdi> مرة في ومرة على.')}`, t('Maths and shapes', 'الحساب والأشكال')),

        page(html`<${Fig} name="en-gl-sums" head=${t('Read the sum aloud', 'اقرا المسألة بالإنجليزي')} />`),

        page(html`
          <${H2}>${t('Group 12: shapes', 'مجموعة 12: الأشكال')}</${H2}>
          ${S('<b>Tri</b>angle: three. Rect<b>angle</b>: it has the word angle inside. (our trick)', 'كلمة <b>triangle</b> أولها tri يعني تلاتة. وكلمة rectangle جواها angle، يعني زاوية (من عندنا).')}
          <${Words} sec=${14} a=${8} b=${18} />
          <${Grow} />
          <${Hand}>${t('2 plus 3 is 5. 9 minus 4 is 5.', 'كلمة is في المسألة معناها يساوي.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Group 13: people and arts', 'مجموعة 13: الإنسان والفنون')}</${H2}>
          <${Words} sec=${15} />
          <${Grow} />
          ${S('<b>Sociology</b>: society. <b>Psychology</b>: the mind.', 'الـ <b>sociology</b> علم الاجتماع، والـ <b>psychology</b> علم النفس.')}`, t('University subjects', 'مواد الجامعة')),

        page(html`
          <${H2}>${t('Three long words that look alike', 'تلات كلمات طوال شبه بعض')}</${H2}>
          <${G} cols="1.25fr 1fr" rows=${[['anthropology', Arab('علم الإنسان')], ['archaeology', Arab('علم الآثار')], ['architecture', Arab('العمارة')]]} />
          ${S('Do not read them. <b>Cut</b> them. Tap the last letter of each part (the parts are ours ‡).', 'ماتقراهمش، <b>قطّعهم</b>. دوس على آخر حرف في كل جزء (الأجزاء من عندنا ‡).')}
          <${Cut} />
          <${Grow} />
          <${Hand}>${t('-logy again and again: study of.', 'الـ logy بتتكرر، ومعناها علم.')}</${Hand}>`),

        page(html`<${Fig} name="en-gl-parts" head=${t('Long words from small parts', 'كلمة طويلة من أجزاء صغيرة')} />`),

        page(html`
          <${H2}>${t('Group 14: business, computing', 'مجموعة 14: التجارة والهندسة')}</${H2}>
          <${Words} sec=${16} />
          <${Grow} />
          ${S('Account is ' + Arab('حساب') + '; the subject is <b>accounting</b>. Science is ' + Arab('علم') + ', engineering is ' + Arab('هندسة') + '.', 'الـ account حساب، والمادة <b>accounting</b>. والـ science علم، والـ engineering هندسة.')}`),

        page(html`
          <${H2}>${t('Group 15: the sciences (1)', 'مجموعة 15: العلوم (1)')}</${H2}>
          ${S('<b>Bio</b> is about life: ' + Arab('الأحياء، الحيوية') + '. <b>Micro</b> is very small: ' + Arab('الدقيقة') + '.', 'جزء <b>bio</b> يعني حياة، وجزء <b>micro</b> يعني دقيق.')}
          <${Words} sec=${17} a=${0} b=${8} />
          <${Grow} />
          ${S('Physics, mathematics and statistics end in s, but each is <b>one</b> subject: Mathematics <b>is</b> useful.', 'كلمات physics و mathematics و statistics آخرهم s، بس كل واحدة مادة واحدة: <bdi dir="ltr">Mathematics <b>is</b> useful</bdi>.')}`),

        page(html`
          <${H2}>${t('Group 15: the sciences (2)', 'مجموعة 15: العلوم (2)')}</${H2}>
          <${Words} sec=${17} a=${8} b=${15} />
          ${S('<b>Geology</b> is ' + Arab('الجيولوجيا') + ', <b>geography</b> is ' + Arab('الجغرافيا') + '.', 'الـ <b>geology</b> الجيولوجيا، والـ <b>geography</b> الجغرافيا.')}
          <${Game} id="m4" back=${true} words=${['Law', 'Journalism', 'botany']} />
          <${Grow} />`),

        page(html`
          <${H2}>${t('Group 16: medicine and health', 'مجموعة 16: الطب والصحة')}</${H2}>
          ${S('Learn ' + Arab('الطب') + ', then add one word: animals, crimes and courts, the mind ‡.', 'احفظ الطب، وبعدها زوّد كلمة واحدة: للحيوانات، أو للجرايم والمحاكم، أو للنفس ‡.')}
          <${Words} sec=${18} />
          <${Grow} />
          <${Box} kind="watch">${S('<b>Psychology</b> ' + Arab('علم النفس') + ' is a human science. <b>Psychiatry</b> ' + Arab('الطب النفساني') + ' is medicine.', 'الـ <b>psychology</b> علم النفس، والـ <b>psychiatry</b> الطب النفساني، يعني فرع من الطب.')}</${Box}>`),

        page(html`
          <${H2}>${t('Group 17: words about language', 'مجموعة 17: كلمات عن اللغة')}</${H2}>
          <${Words} sec=${19} />
          <${Grow} />
          ${S('<b>Ability</b> with proficiency is ' + Arab('كفاءة') + '; alone it is ' + Arab('قدرة') + '. People also say ' + Arab('نطق') + ' for pronunciation ‡. Write pro<b>nun</b>ciation, not noun ‡.', 'كلمة <b>ability</b> مع proficiency كفاءة، ولوحدها قدرة. والمشهور في pronunciation كلمة نطق ‡، وفي نصها nun من غير حرف o ‡.')}`),

        page(html`<${Fig} name="en-gl-twins" head=${t('Close words: which one is it?', 'كلمتين قريبين: أنهي فيهم؟')} />`, t('Traps', 'فخاخ')),

        page(html`
          <${H2}>${t('One Arabic word, two meanings', 'كلمة عربي واحدة بمعنيين')}</${H2}>
          <div className="hf-eng10-tb hf-in" dir="ltr" style=${{ gridTemplateColumns: 'minmax(0,1.5fr) minmax(0,.62fr)' }}>${lec.notes[20].table.slice(1).map((r, i) => [html`<${Raw} key=${'e' + i} cls="e" dir="ltr" s=${strip(r[1]).replace('علّم', Arab('علّم'))} />`, html`<${Raw} key=${'a' + i} cls="r" dir="rtl" s=${strip(r[0])} />`])}</div>
          <${Grow} />
          ${S('If the bare word comes, look at its neighbours: computer words want the <b>computer</b> meaning.', 'لو الكلمة جت لوحدها بص على اللي حواليها: لو كلمات كمبيوتر، يبقى عايز <b>معنى الكمبيوتر</b>.')}`),

        page(html`
          <${H2}>${t('Write a clean answer', 'اكتب إجابة منظمة')}</${H2}>
          <${UL} items=${A ? ['رقّم الإجابات. اكتب الكلمة وبعدها ترجمتها.', 'اكتب ترجمة واحدة، أو الاتنين اللي في الكتاب.', 'ماتسيبش كلمة فاضية أبدًا.', '<b>الاسم باسم والفعل بفعل:</b> استنتاج هي <bdi dir="ltr">inference</bdi>، وتمويل هي <bdi dir="ltr">funding</bdi>.'] : ['Number the answers. Copy the word, then its translation.', 'Give one translation, or two from the book.', 'Never leave a word empty.', '<b>A noun for a noun, a verb for a verb:</b> ' + Arab('استنتاج') + ' is inference, not deduce; ' + Arab('تمويل') + ' is funding, not fund.']} />
          <${Dumb} qa=${A ? [['لازم أكتب المفرد والجمع؟', 'لأ. لو الكلمة مفرد، المفرد كفاية.'], ['لو نسيت كلمة من اتنين، زي تخصص؟', 'واحدة كفاية: <bdi dir="ltr">major</bdi> أو <bdi dir="ltr">specialization</bdi>. وكذلك <bdi dir="ltr">design</bdi> أو <bdi dir="ltr">layout</bdi>.'], ['أكتب كلمة الكتاب ولا الأصح؟', 'مع <bdi dir="ltr">printer</bdi> اكتب طابعة، دي الجهاز ‡. ومع <bdi dir="ltr">virtual</bdi> امشي مع الكتاب: وهمي.']]
            : [['Do I write the singular and the plural?', 'No. If the word is singular, the singular is enough.'], ['I remember only one of two words, for ' + Arab('تخصص') + '?', 'One is enough: major or specialization. The same for design or layout, scholarship or grant.'], ['The word of the book, or the better word?', 'For printer write ' + Arab('طابعة') + ', the machine ‡. For virtual follow the book: ' + Arab('وهمي') + '.']]} />
          <${Grow} />`),

        page(html`
          <${H2}>${t('Final 2024/25 (10 marks)', 'فاينال 2024/25 (عشر درجات)')}</${H2}>
          ${ex('x1', 2, 0, true)}
          ${(() => { const it = kit.course.exams[0].sections[2].items[1]; return html`<${Box} kind="exam" title="Translate into English"><p className="hf-eng10-ex r">${it.q.split(/:\s*/)[1]}</p></${Box}><${Reveal} id="x2"><p className="hf-p small" dir="ltr">1. tuition<br/>2. artificial intelligence<br/>3. programming language<br/>4. link<br/>5. privacy policy</p></${Reveal}>`; })()}`, t('The three finals', 'التلات امتحانات')),

        page(html`
          <${H2}>${t('Final 2023/24 (10 marks)', 'فاينال 2023/24 (عشر درجات)')}</${H2}>
          ${ex('x3', 3, 1, true)}
          ${ex('x4', 4, 1, false)}`),

        page(html`
          <${H2}>${t('Final 2022/23, into Arabic (10)', 'فاينال 2022/23: للعربي (عشرة)')}</${H2}>
          ${ex('x5', 3, 2, true)}
          <${Grow} />`),

        page(html`
          <${H2}>${t('Final 2022/23, into English (5)', 'فاينال 2022/23: للإنجليزي (خمسة)')}</${H2}>
          ${ex('x6', 4, 2, false)}
          <${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${pq('q-code', /In a list of computer words/)}</${Box}>
          <${Grow} />`),

        page(html`
          <${Bullets} items=${A ? [
            'السؤال كلمات منفصلة من الـ glossary، وكل كلمة بدرجة، في <b>الاتجاهين</b>.', 'اللي جه لحد دلوقتي <b>27 كلمة</b>، منهم 19 من صفحة 124 و125.', 'حرف (ج) جمع، والفعل: ماضي ومضارع ومصدر.', 'كلمة <bdi dir="ltr">processor</bdi> معالج، و <bdi dir="ltr">CPU</bdi> وحدة المعالجة المركزية.', 'مضيف <bdi dir="ltr">host</bdi>، وخادم <bdi dir="ltr">server</bdi>، ومزود خدمة الإنترنت للشركة.', 'التحميل لجهازك، والرفع من جهازك.', 'ليسانس <bdi dir="ltr">BA</bdi>، وبكالوريوس <bdi dir="ltr">BS</bdi>.', 'رسوم التعليم <bdi dir="ltr">tuition</bdi>، ومنحة <bdi dir="ltr">scholarship</bdi>، وتمويل <bdi dir="ltr">funding</bdi>.', 'الاسم باسم والفعل بفعل: استنتاج هي <bdi dir="ltr">inference</bdi>.', 'ماتسيبش كلمة فاضية.'
          ] : [
            'Single words from the glossary, one mark each, in <b>both directions</b>.', '<b>27 words</b> were asked so far; 19 are on pages 124 and 125.', '(ج) = plural. Verbs: past, present, (noun).', 'Processor ' + Arab('معالج') + '; CPU ' + Arab('وحدة المعالجة المركزية') + '.', 'Host ' + Arab('مضيف') + ', server ' + Arab('خادم') + ', ISP ' + Arab('مزود خدمة الإنترنت') + '.', 'Download: to your device. Upload: from it.', 'BA ' + Arab('ليسانس') + ', BS ' + Arab('بكالوريوس') + '.', 'Tuition is paid, a scholarship is given, funding is the general word.', 'A noun for a noun: ' + Arab('استنتاج') + ' is inference.', 'Never leave a word empty.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('Glossary closed.', 'قفلنا الـ glossary.')}</${H1}>
            <${P}>${t('Cover the page. How many of the 27 can you write?', 'غطّي الصفحة. تقدر تكتب كام كلمة من الـ 27؟')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [10], t: Date.now() } }}>${t('Take the Lecture 10 quiz', 'حل كويز المحاضرة 10')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 10, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 10, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
