// Head First chapter for Computer Graphics Lecture 9, the labs (built on hf.js), English + Egyptian Arabic, same pages in both.
// Godot and GDScript: editor, nodes and scenes, script life cycle, signals, player movement, health, tilemaps, parallax and camera, enemy states, layers, UI and inventory,
// game manager, saving, audio, export, and the older Unity / OpenTK labs. Every fact comes from the lecture's notes (‡ = not on the slides, or a slide mistake); numbers are computed here.
(function () {
  const H = window.HF; H.chapters.cg = H.chapters.cg || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-cg9')) {
    const s = document.createElement('style'); s.id = 'hf-css-cg9';
    s.textContent = `
.hfb .hf-cg9-c .hf-code, .hfb .hf-cg9-c.hf-code{ font-size:13px; line-height:1.36; padding:6px 9px; } .hfb .hf-cg9-c .hf-code > div{ min-height:1.36em; }
.hfb .hf-cg9-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-cg9-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-cg9-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); } .hfb .hf-cg9-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-cg9-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; } .hfb .hf-cg9-tb code{ font-family:var(--mono); font-size:13px; }
.hfb .hf-cg9-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; } .hfb .hf-cg9-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; }
.hfb .hf-cg9-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); } .hfb .hf-cg9-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-cg9-two p{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.52; }
.hfb .hf-cg9-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; } .hfb .hf-cg9-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-cg9-ol li > i{ position:absolute; left:0; top:0; width:20px; height:20px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/20px var(--body); text-align:center; font-style:normal; }
.hf-ar .hf-cg9-ol li{ font-family:"IBM Plex Sans Arabic", var(--body); padding-left:0; padding-right:27px; line-height:1.52; } .hf-ar .hf-cg9-ol li > i{ left:auto; right:0; top:1px; } .hfb .hf-cg9-ol code{ font-family:var(--mono); font-size:.88em; background:var(--hf-grey); padding:0 3px; border-radius:3px; }
.hfb .hf-cg9-why{ margin:9px 0 0; min-height:76px; font-size:13.5px; line-height:1.38; color:var(--ink); background:var(--hf-grey); border-radius:6px; padding:7px 9px; } .hf-ar .hf-cg9-why{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-cg9-q{ margin:0; direction:ltr; text-align:left; font:600 14px/1.36 var(--body); color:var(--ink); }
.hfb .hf-cg9-er button{ display:block; width:100%; text-align:left; font:500 13px/1.3 var(--mono); font-variant-ligatures:none; white-space:pre; overflow:hidden; border:1.3px solid transparent; border-left:4px solid var(--hf-grey2); border-radius:5px; padding:2px 7px; min-height:23px; background:var(--paper); color:var(--ink); cursor:pointer; } .hfb .hf-cg9-er{ display:grid; gap:1px; direction:ltr; } .hfb .hf-cg9-er button.ok{ border-color:var(--ok); font-weight:700; } .hfb .hf-cg9-er button.no{ opacity:.6; border-color:var(--graphite); }
.hfb .hf-code, .hfb .hf-mcq code, .hfb .hf-mcq pre{ font-variant-ligatures:none; } .hfb .hf-cg9-why code{ font-family:var(--mono); font-size:.88em; }
.hfb .hf-cg9-snug .hf-mcq pre{ font-size:12px; line-height:1.3; padding:5px 9px; margin:4px 0; } .hfb .hf-cg9-snug .hf-mcq .hf-opts button{ padding:4px 9px; }
.hfb .hf-cg9-ch{ display:flex; flex-wrap:wrap; gap:5px; direction:ltr; } .hfb .hf-cg9-ch button{ flex:1 1 auto; font:700 13.5px/1 var(--mono); min-height:34px; padding:4px 8px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; } .hfb .hf-cg9-ch button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); } .hfb .hf-cg9-ch button:disabled{ opacity:.4; cursor:default; }
.hfb .hf-cg9-hp{ height:22px; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; direction:ltr; background:var(--hf-grey); } .hfb .hf-cg9-hp i{ display:block; height:100%; background:var(--hf-k); }
.hfb .hf-cg9-out{ margin:0; font:600 13px/1.5 var(--mono); white-space:pre; direction:ltr; text-align:left; border:1.5px solid var(--hf-line); border-radius:6px; padding:5px 9px; background:var(--paper); color:var(--ink); overflow:hidden; } .hfb .hf-cg9-sl{ width:100%; margin:0; accent-color:var(--hf-k); height:28px; direction:ltr; }
`;
    document.head.appendChild(s);
  }

  const Code = ({ lines }) => html`<div className="hf-cg9-c"><${H.K.Code} lines=${lines} /></div>`;
  const Out = ({ lines }) => html`<pre className="hf-cg9-out hf-in">${lines.join('\n')}</pre>`;
  const Chips = ({ list, i, set, label }) => html`<div className="hf-cg9-ch" role="group" aria-label=${label}>${list.map((x, j) => html`<button key=${j} aria-pressed=${String(i === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Why = ({ en, ar, h = 44 }) => { const A = useAr(); return html`<p className="hf-cg9-why" style=${{ minHeight: h + 'px' }} dir=${A ? 'rtl' : 'ltr'}>${T(A ? ar : en)}</p>`; };
  const f = (x, d = 1) => String(Math.round(x * 10 ** d) / 10 ** d);

  // match x: pick a value and see what is printed
  function MatchTry({ id }) {
    const [i, setI] = H.K.useSlot(id, 1), [un, setUn] = H.K.useSlot(id + ':u', 0), x = [1, 2, 3, 5][i], hit = x <= 3, code = ['match x:', '    1: print(100)', '    2: print(200)', '    3: print(300)'].concat(un ? ['    _: print("other")'] : []);
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}><${Chips} label="x" list=${['x = 1', 'x = 2', 'x = 3', 'x = 5']} i=${i} set=${setI} /><${Code} lines=${code} />
      <${Chips} label="default" list=${['no _ line', 'with the _ line']} i=${un} set=${setUn} /><${Out} lines=${[hit ? String(x * 100) : un ? 'other' : '(nothing is printed)']} /></div>`;
  }

  // health: tap a hit, wait or not between the hits
  function Hits({ id }) {
    const [st, setSt] = H.K.useSlot(id, { h: 100, n: 0, inv: 0, log: ['start 100'] }), dead = st.h <= 0;
    const hit = a => { if (dead) return; if (st.inv) return setSt(Object.assign({}, st, { log: st.log.concat(`hit ${a}: invincible, still ${st.h}`) })); const h = st.h - a; setSt({ h, n: st.n + 1, inv: h > 0 ? 1 : 0, log: st.log.concat(`hit ${a}: ${st.h} - ${a} = ${h}${h <= 0 ? '  player_died' : ''}`) }); };
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}><div className="hf-cg9-hp"><i style=${{ width: Math.max(0, st.h) + '%' }}></i></div>
      <div className="hf-cg9-ch">${[20, 30].map(a => html`<button key=${a} disabled=${dead} onClick=${() => hit(a)}>hit ${a}</button>`)}<button disabled=${!st.inv} onClick=${() => setSt(Object.assign({}, st, { inv: 0, log: st.log.concat('1 second passes') }))}>wait 1 s</button><button onClick=${() => setSt({ h: 100, n: 0, inv: 0, log: ['start 100'] })}>↻</button></div>
      <${Out} lines=${['', '', '', ''].concat(st.log).slice(-4).map(x => x || ' ')} /></div>`;
  }

  // chase: distance, direction of length 1, speed; from the positions
  const VP = [[130, 140], [130, 100], [180, 160], [40, 180]];
  function ChaseCalc({ id }) {
    const [i, setI] = H.K.useSlot(id, 0), [x, y] = VP[i], dx = x - 100, dy = y - 100, d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d;
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}><${Chips} label="Player position" list=${VP.map(q => `(${q[0]}, ${q[1]})`)} i=${i} set=${setI} />
      <${Out} lines=${['enemy  = (100, 100)', `diff   = (${dx}, ${dy})`, `dist   = sqrt(${dx * dx} + ${dy * dy}) = ${f(d)}`, `dir    = (${f(ux)}, ${f(uy)})`, `velocity.x = ${f(ux)} * 150 = ${f(ux * 150)}`, `${f(d)} < 40 ?  ${d < 40 ? 'yes -> ATTACK' : 'no  -> still CHASE'}`]} /></div>`;
  }

  // layers and masks: an area notices a body if its mask contains the body's layer
  const LA = [[1, 'Player body'], [2, 'Enemy body'], [4, 'Player hitbox'], [5, 'Enemy hitbox']];
  function Mask({ id }) {
    const [m, setM] = H.K.useSlot(id, [2]), A = useAr(), right = m.length === 1 && m[0] === 1;
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}><div className="hf-cg9-ch" role="group" aria-label="Mask of the DetectionArea">${LA.map(([n]) => html`<button key=${n} aria-pressed=${String(m.includes(n))} onClick=${() => setM(m.includes(n) ? m.filter(q => q !== n) : m.concat(n))}>mask ${n}</button>`)}</div>
      <${Out} lines=${LA.map(([n, w]) => `layer ${n} ${w.padEnd(14)} ${m.includes(n) ? 'noticed' : '-'}`)} />
      <${Why} h=${40} en=${right ? '<b>Right.</b> It notices the player and nobody else.' : m.includes(1) ? 'It sees the player, but also others. Leave only the player.' : 'The player walks in and <b>nothing happens</b>: his layer is not in the mask.'} ar=${right ? '<b>صح.</b> بيشوف الـ player بس ومحدش غيره.' : m.includes(1) ? 'شايف الـ player بس شايف غيره كمان. سيب الـ player لوحده.' : 'الـ player دخل و<b>محصلش حاجة</b>: الـ layer بتاعه مش في الـ mask.'} /></div>`;
  }

  // the volume slider: linear value to decibels
  function Db({ id }) {
    const [v, setV] = H.K.useSlot(id, 50), x = v / 100;
    return html`<div className="hf-in"><input className="hf-cg9-sl" type="range" aria-label="Volume" min="0" max="100" step="5" value=${v} onChange=${e => setV(+e.target.value)} /><${Out} lines=${[`linear_to_db(${x.toFixed(2)})`, v ? `= 20 * log10(${x.toFixed(2)}) = ${f(20 * Math.log10(x)).replace(/^-0$/, '0')} dB` : '= -inf dB (silent)']} /></div>`;
  }
  // find the errors: tap a line. lines: [text, corrected text or nothing, reason, Arabic reason]
  function Errors({ id, lines }) {
    const ar = useAr(), [got, setGot] = H.K.useSlot(id, []), [last, setLast] = H.K.useSlot(id + ':l', null), all = lines.map((x, j) => x[1] ? j : -1).filter(j => j >= 0), n = got.filter(j => all.includes(j)).length, z = last == null ? null : lines[last];
    return html`<div className="hf-in"><div className="hf-cg9-er">${lines.map((x, j) => html`<button key=${j} className=${got.includes(j) ? (x[1] ? 'ok' : 'no') : ''} onClick=${() => { if (!got.includes(j)) setGot(got.concat(j)); setLast(j); }}>${got.includes(j) && x[1] ? x[1] : x[0]}</button>`)}</div>
      <p className="hf-cg9-why" style=${{ minHeight: '62px' }} dir=${ar ? 'rtl' : 'ltr'}>${z ? (z[1] ? T(ar ? z[3] : z[2]) : ar ? 'السطر ده سليم.' : 'This line is fine.') : ar ? 'اضغط على السطر الغلط، وهيتصلح لوحده.' : 'Tap a wrong line. It corrects itself.'}</p>
      <div className="hf-row" style=${{ marginTop: '6px' }}><button className="hf-btn" onClick=${() => { setGot(all); setLast(all[all.length - 1]); }}>${ar ? 'ورّيني كلهم' : 'Show all'}</button><button className="hf-btn" onClick=${() => { setGot([]); setLast(null); }}>${ar ? 'من الأول' : 'Start again'}</button><span className="hf-score"><bdi dir="ltr">${n} / ${all.length}</bdi></span></div></div>`;
  }

  H.chapters.cg[9] = {
    title: 'Labs: 2D Game Development with Godot', kicker: 'Chapter 9', run: 'labs: Godot and GDScript',
    ar: { title: 'اللابات: لعبة 2D بـ Godot', kicker: 'الفصل 9', run: 'اللابات: Godot و GDScript' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, UL, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 9), arL = (window.AR && window.AR.cg && window.AR.cg.lectures && window.AR.cg.lectures[9]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // questions from the lab slides (with src) and our practice questions (without)
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<div className="hf-cg9-snug"><${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} /></div>`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => html`<${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${ask(id, re, false)}</${Box}>`;
      const secs = lec.notes.map((s, i) => (A && arL.notes && arL.notes[i] && arL.notes[i].h) || s.h);
      let secWas = -1;
      const page = (el, sec) => { const go = typeof sec === 'number' && sec !== secWas; if (go) secWas = sec; return { el, sec: typeof sec === 'number' ? (go ? secs[sec] : undefined) : sec }; };
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const OL = ({ items, from = 1 }) => html`<ol className="hf-cg9-ol hf-in">${items.map((x, i) => html`<li key=${i}><i>${i + from}</i>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows, ltr }) => html`<div className="hf-cg9-tb hf-in" dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-cg9-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="relax">${S('<b>This chapter is for the practical part.</b> No past midterm or final in our files asks any lab content. The lab work has its own <b>10 marks</b>.', '<b>الفصل ده للعملي.</b> مفيش ولا midterm ولا final من اللي معانا سأل في محتوى اللاب. وشغل اللاب ليه <b>10 درجات</b> لوحده.')}</${Box}>
          ${S('So read it before the lab and while you build your game. Give the written exam time to Lectures 1 to 8.', 'يعني اقراه قبل اللاب وإنت بتعمل اللعبة، ووقت الامتحان التحريري خليه لأول 8 محاضرات.')}
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Guess first</b>, then move the slider or press the button.', '<b>خمّن الأول</b>، وبعدها حرك الـ slider أو دوس الزرار.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('True, but not on the slides, or the slide has a mistake.', 'معلومة صح بس مش في السلايدز، أو السلايد فيه غلطة.')}</span></div>
          </div>
          <${Box} kind="brain">${S('A game shows 60 pictures a second. Who decides where the player stands in the next picture?', 'اللعبة بتعرض 60 صورة في الثانية. مين بيقرر الـ player هيبقى فين في الصورة الجاية؟')}</${Box}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open"><div className="hf-chap"><span className="n">9</span><span className="t">${t('nodes, signals, physics, tiles, enemies', 'الـ nodes والـ signals والـ physics والأعداء')}</span></div></div>
          <${H1}>${t('Build one game', 'هنبني لعبة واحدة')}</${H1}>
          <${Talk} who="dev">${X('Six labs. Is that six small programs?', 'ست أجزاء لاب. يعني ست برامج صغيرة؟')}</${Talk}>
          <${Talk} who="cpu" flip=${true}>${X('No. <b>One 2D platformer</b>, in six parts. Each part adds a piece to the same game.', 'لأ. <b>لعبة platformer واحدة 2D</b> على ست أجزاء، وكل جزء بيزود حتة على نفس اللعبة.')}</${Talk}>
          <${UL} items=${A ? ['الجزء 1: الشاشة والـ nodes والـ scripts', 'الجزء 2: الـ player والحركة', 'الجزء 3: الـ tilemap والكاميرا', 'الجزء 4: الأعداء', 'الجزء 5: الواجهة والـ inventory', 'الجزء 6: الحفظ والصوت والـ export'] : ['Part 1: the editor, nodes and scripts', 'Part 2: the player and movement', 'Part 3: the tilemap and the camera', 'Part 4: enemies', 'Part 5: UI and inventory', 'Part 6: saving, audio, export']} />`, 0),

        page(html`
          <${H2}>${t('What is Godot?', 'يعني إيه Godot؟')}</${H2}>
          <${Def}>${X('<b>Godot Engine</b> is a game engine that is <b>free, open source and MIT licensed</b>. The labs use version 4.4.', 'برنامج <b>Godot</b> هو game engine <b>مجاني و open source ورخصته MIT</b>. واللابات على إصدار 4.4.')}</${Def}>
          <${OL} items=${A ? ['<b>مجاني 100%:</b> من غير اشتراك ولا royalties ولا splash screen إجباري.', '<b>كوده مفتوح:</b> عدل فيه وانشر من غير قيود.', '<b>لغة GDScript:</b> شبه الـ Python ومعمولة للألعاب.'] : ['<b>100% free:</b> no subscription, no royalties, no forced splash screen. You own everything.', '<b>Open source:</b> modify anything and ship without restrictions.', '<b>GDScript:</b> Python-like, built for games, no boilerplate.']} />
          <${TB} cols="84px 1fr 1fr" rows=${[[t('Feature', 'المقارنة'), 'Godot 4.4', 'Unity'], [t('Price', 'السعر'), t('Free forever', 'مجاني على طول'), t('Free tier + paid plans', 'نسخة مجانية وخطط بفلوس')], [t('2D engine', 'محرك 2D'), t('Dedicated, pixel-perfect', 'مخصوص للـ 2D و pixel-perfect'), t('General purpose', 'عام لكل حاجة')], [t('File size', 'الحجم'), '~40 MB', '~1 GB+'], ['Scripting', 'GDScript / C#', t('C# only', 'لغة \u2066C#\u2069 بس')]]} />`, 0),

        page(html`
          <${H2}>${t('Set up a project: 5 steps', 'جهّز المشروع في 5 خطوات')}</${H2}>
          <${OL} items=${A ? ['نزّل Godot 4.4 من godotengine.org نسخة Standard. من غير تسطيب: فك الضغط وشغّل.', 'اعمل New Project واختار فولدر والـ Renderer: يا <bdi dir="ltr"><b>Forward+</b></bdi> للأجهزة الحديثة، يا <b>Compatibility</b> للقديمة.', 'من Project Settings: الشاشة <bdi dir="ltr"><b>1280×720</b></bdi> والـ Stretch Mode <code>canvas_items</code>.', 'رتب الفولدرات: <code>/scenes</code> و <code>/scripts</code> و <code>/assets/sprites</code> و <code>/assets/audio</code>.', 'اعمل 2D Scene واحفظها <code>main.tscn</code> ودوس <b>F5</b>.'] : ['Download Godot 4.4 from godotengine.org, Standard build. No install: unzip and run.', 'New Project, pick a folder and a Renderer: <b>Forward+</b> (modern) or <b>Compatibility</b> (older hardware).', 'Project, Project Settings: window <b>1280×720</b>, Stretch Mode <code>canvas_items</code>.', 'Folders: <code>/scenes</code>, <code>/scripts</code>, <code>/assets/sprites</code>, <code>/assets/audio</code>.', 'New 2D Scene, save as <code>main.tscn</code>, press <b>F5</b>.']} />
          <${Box} kind="watch">${S('Two small notes ‡. For a pixel-perfect look the Godot manual recommends <code>viewport</code>, not <code>canvas_items</code>. And the lab writes "File, New Scene": in Godot 4 that menu is called <b>Scene</b>.', 'ملاحظتين صغيرين ‡. للـ pixel art الـ manual بينصح بـ <code>viewport</code> مش <code>canvas_items</code>. واللاب كاتب إن New Scene جوه File، وهي في Godot 4 جوه قايمة اسمها <b>Scene</b>.')}</${Box}>`, 0),

        page(html`
          <${H2}>${t('Four panels', 'أربع panels')}</${H2}>
          <${TB} cols="98px 1fr" rows=${A ? [['الـ panel', 'فيها إيه'], ['Scene Tree', '<b>شمال.</b> كل الـ nodes على شكل شجرة: مين parent ومين child.'], ['Viewport', '<b>في النص.</b> بتصمم فيه الـ scene بعينك.'], ['Inspector', '<b>يمين.</b> خصائص الـ node المختارة: position و rotation و scale والـ script.'], ['FileSystem', '<b>تحت.</b> ملفات المشروع: صور وصوت و scripts. اسحب منها للـ scene.']] : [['Panel', 'What it holds'], ['Scene Tree', '<b>Left.</b> All nodes of the scene as a hierarchy: who is parent, who is child.'], ['Viewport', '<b>Center.</b> The heart: you design the scene visually.'], ['Inspector', '<b>Right.</b> Properties of the selected node: position, rotation, scale, scripts, materials.'], ['FileSystem', '<b>Bottom.</b> All assets: sprites, audio, scripts. Drag them into the scene.']]} />
          <${Box} kind="brain">${S('You want to change the speed of one enemy only. Which panel?', 'عايز تغير سرعة عدو واحد بس. أنهي panel؟')}<${Reveal} id="pn">${S('Click the enemy in the Scene Tree, then change it in the <b>Inspector</b>.', 'اضغط على العدو في الـ Scene Tree، وبعدها غيّر من الـ <b>Inspector</b>.')}</${Reveal}></${Box}>`, 1),

        page(html`
          <${H2}>${t('Everything is a Node', 'كل حاجة Node')}</${H2}>
          <${Def}>${X('A <b>node</b> is the fundamental building block. It has a <b>name</b>, a <b>type</b> and <b>properties</b>. Nodes in a tree make a <b>scene</b>: a <code>.tscn</code> file.', 'الـ <b>node</b> هي وحدة البناء الأساسية، وليها <b>اسم ونوع وخصائص</b>. ولما تجمعهم في شجرة يبقى <b>scene</b>، يعني ملف <code>.tscn</code>.')}</${Def}>
          <${H3}>${t('The five you meet in every lab', 'الخمسة اللي هتقابلهم في كل لاب')}</${H3}>
          <${TB} cols="142px 1fr" rows=${[['Node', t('Job', 'شغلتها')], ['Node2D', t('Base of all 2D objects: position, rotation, scale', 'أساس أي حاجة 2D: مكان ودوران وحجم')], ['Sprite2D', t('Renders an image', 'بترسم صورة')], ['CharacterBody2D', t('Physics body for player and enemies', 'جسم الـ player والأعداء')], ['CollisionShape2D', t('The collision boundary', 'حدود التصادم')], ['Area2D', t('Detects overlaps: triggers, pickups', 'بتحس لما حاجة تدخلها')]]} />
          <${Hand}>${t('A picture alone hits nothing. It needs a shape.', 'الصورة لوحدها مش بتخبط في حاجة. لازم shape.')}</${Hand}>`, 1),

        page(html`
          <${H2}>${t('Draw one enemy, place twenty', 'ارسم عدو واحد وحط عشرين')}</${H2}>
          ${S('Any scene can be <b>instantiated</b> (reused) inside another scene.', 'أي scene ينفع تستخدمها جوه scene تانية، وده اسمه <b>instancing</b>.')}
          <${OL} items=${A ? ['اعمل <code>Enemy.tscn</code>: صورة و collision shape و script.', 'حطها جوه <code>Level.tscn</code> كـ child: اسحبها أو دوس <bdi dir="ltr">Ctrl+Shift+A</bdi>.', 'كرر براحتك: 20 عدو أو 100 عملة. كل واحدة مجرد reference خفيف.', '<b>عدل مرة، الكل يتحدث:</b> غيّر <code>Enemy.tscn</code> وكل النسخ تتغير.'] : ['Create <code>Enemy.tscn</code>: sprite, collision shape, script.', 'Instance it in <code>Level.tscn</code> as a child: drag it, or press Ctrl+Shift+A.', 'Duplicate freely: 20 enemies, 100 coins. Each is a lightweight reference.', '<b>Edit once, update all:</b> change <code>Enemy.tscn</code> and every instance in every level updates.']} />
          <${Dumb} qa=${A ? [['ده شبه الـ class والـ object؟', 'تشبيه قريب ومن عندنا: الملف زي الـ class، وكل instance زي object منه.']] : [['Is that like a class and its objects?', 'A close analogy (ours, not the slides\'): the file is like the class, each instance like an object.']]} />`, 1),

        page(html`<${H2}>${t('Parents and copies', 'الـ parent والنسخ')}</${H2}><${Fig} name="cg-9-tree" />`, 1),

        page(html`
          <${H2}>${t('GDScript: variables and blocks', 'لغة GDScript: المتغيرات والبلوكات')}</${H2}>
          <${Code} lines=${['var name : type = value', '', 'var lives : int = 3', 'var hero : String = "sara"', 'var alive : bool = true', 'var jump = 1.7   # float, no type']} />
          <${UL} items=${A ? ['أنواع اللاب أربعة: <b>int و String و bool و float</b>.', 'النوع ينفع تسيبه: <code>var jump = 1.7</code>.', 'التعليق بيبدأ بعلامة <code>#</code>.', 'البلوك بيتعمل بـ <b>النقطتين والمسافة</b> زي Python، ومفيش أقواس.'] : ['The lab uses four types: <b>int, String, bool, float</b>.', 'You may leave the type out: <code>var jump = 1.7</code>.', 'A comment starts with <code>#</code>.', 'A block is a <b>colon plus indentation</b>, as in Python. No braces.']} />
          <${Box} kind="watch">${S('Strings are <b>case sensitive</b>: "godot" is not equal to "Godot".', 'الـ strings <b>بتفرق بين الكبير والصغير</b>: كلمة "godot" مش بتساوي "Godot".')}</${Box}>`, 2),

        page(html`
          <${H2}>${t('if, elif, else: one branch', 'الـ if والـ elif: فرع واحد بس')}</${H2}>
          ${S('The <b>first true</b> branch runs. The rest is skipped, even if it is also true.', 'أول شرط <b>صح</b> هو اللي بيتنفذ، والباقي بيتساب حتى لو صح.')}
          ${mq('m-knife', /gun/)}`, 2),

        page(html`
          <${H2}>${t('Two ifs: both are tested', 'اتنين if: الاتنين بيتسألوا')}</${H2}>
          ${mq('m-good', /game over/)}`, 2),

        page(html`
          <${H2}>${t('Capital letters count', 'الحرف الكبير بيفرق')}</${H2}>
          ${mq('m-case', /num one win/)}`, 2),

        page(html`
          <${H2}>${t('match: the switch of GDScript', 'الـ match: الـ switch بتاعة GDScript')}</${H2}>
          ${S('It compares <b>one value with several patterns</b>. Before you press: what does x = 5 print?', 'بتقارن <b>قيمة واحدة بكذا اختيار</b>. قبل ما تدوس: لو x بـ 5 هيطبع إيه؟')}
          <${MatchTry} id="mt" />
          <${Box} kind="watch">${S('No pattern fits: <b>nothing is printed</b>, and there is no error. The pattern <code>_</code> is the default case ‡.', 'مفيش اختيار ينفع يبقى <b>مش هيطبع حاجة</b>، ومن غير error. والـ default بيتكتب <code>_</code> ‡.')}</${Box}>`, 2),

        page(html`
          <${H2}>${t('Functions, and pass', 'الـ functions وكلمة pass')}</${H2}>
          <${Code} lines=${['func car(name, speed):', '    print(name + " " + speed)']} />
          ${mq('m-car', /func car/)}
          ${S('The parts are joined with +, so both must be strings; a number needs <code>str(240)</code> ‡. <b>pass</b> = do nothing: needed only in an empty block ‡.', 'علامة + بتلزق strings بس، فالرقم لازمه <code>str(240)</code> ‡. وكلمة <b>pass</b> يعني متعملش حاجة، ولازمة في البلوك الفاضي بس ‡.')}`, 2),

        page(html`
          <${H2}>${t('The slides do not run as typed', 'كود السلايدات مش هيشتغل كده')}</${H2}>
          ${S('Six wrong lines ‡. Find them.', 'فيه ست سطور غلط ‡. طلّعهم.')}
          <${Errors} id="er" lines=${[['Var z = true', 'var z = true', 'Keywords are lowercase: var, func, if, elif, match, print.', 'الكلمات دي كلها small: زي <code>var</code> و <code>func</code> و <code>if</code> و <code>print</code>.'], ['func _read():', 'func _ready():', 'The name is <b>_ready</b>. Godot never calls _read by itself.', 'الاسم الصح <b><code>_ready</code></b>. ومع <code>_read</code> برنامج Godot مش هيناديها لوحده.'], ['    if z == true', '    if z == true:', 'The colon is missing.', 'ناقص النقطتين في الآخر.'], ['        print(win)', '        print("win")', 'Text needs quotes. Without them win is a variable name.', 'الكلام لازم بين quotes، وإلا هيبقى اسم متغير.'], ['    Car("Audi", "240")', '    car("Audi", "240")', 'The function is called car. Car is another name.', 'الـ function اسمها <code>car</code>، والحرف الكبير اسم تاني.'], ['func car(name, speed):'], ['    print(name + " " = speed)', '    print(name + " " + speed)', 'Join with + , not with = .', 'اللزق بعلامة + مش بعلامة = .']]} />`, 2),

        page(html`
          <${H2}>${t('Who calls my code?', 'مين بينادي الكود بتاعي؟')}</${H2}>
          ${S('<code>extends Node2D</code> says which node type the script attaches to. Then Godot itself calls three functions:', 'سطر <code>extends Node2D</code> بيقول الـ script راكب على أنهي نوع node. وبعدها Godot بنفسه بينادي تلاتة:')}
          <${TB} cols="172px 1fr" rows=${[['Function', t('When', 'إمتى')], ['<code>_ready()</code>', t('<b>Once</b>, when the node enters the scene tree', '<b>مرة واحدة</b>، أول ما الـ node تدخل الشجرة')], ['<code>_process(delta)</code>', t('<b>Every frame</b>', '<b>كل frame</b>')], ['<code>_physics_process(delta)</code>'.replace('_process(', '_<wbr>process('), t('<b>Fixed 60 Hz</b>: physics code goes here', 'معدل <b>ثابت 60 مرة</b> في الثانية، ومكان كود الـ physics')]]} />
          ${S('So a print in <code>_ready</code> appears once; in <code>_physics_process</code> about 60 times a second. Your own <code>car()</code> runs only when something calls it.', 'يعني الطباعة في <code>_ready</code> بتظهر مرة، وفي <code>_physics_process</code> حوالي 60 مرة في الثانية. أما <code>car()</code> بتاعتك فمش بتشتغل غير لما حد يناديها.')}`, 3),

        page(html`<${Code} lines=${['@onready var sprite = $Sprite2D']} />
          ${S('<b>@onready</b> gets the reference when the scene is ready. Cache it this way; never write <code>$Node</code> inside <code>_process()</code>.', 'كلمة <b>@onready</b> بتجيب الـ reference لما الـ scene تجهز. خدها مرة كده، ومتكتبش <code>$Node</code> جوه <code>_process()</code>.')}
          ${pq('p-ready', /runs once/)}`, 3),

        page(html`
          <${H2}>${t('delta: the fair clock', 'الـ delta: الساعة العادلة')}</${H2}>
          <${Def}>${X('<b>delta</b> = the seconds since the last frame.', 'الـ <b>delta</b> هي عدد الثواني من آخر frame.')}</${Def}>
          <${Code} lines=${['position.x += speed * delta']} />
          <${TB} ltr=${true} cols="1fr 1fr 1.1fr 1.1fr" rows=${[['fps', 'delta', 'px / frame', 'px / second'], ...[50, 100].map(q => [String(q), String(1 / q), String(200 / q), String(200 / q * q)])]} />
          ${S('Speed 200. The fast screen makes smaller steps, but more of them. Both give <b>200 px per second</b>.', 'السرعة 200. الجهاز السريع خطوته أصغر بس عدد خطواته أكتر، والاتنين <b>200 بكسل في الثانية</b>.')}
          <${Box} kind="brain">${S('What if you write <code>position.x += 4</code>, without delta?', 'ولو كتبت <code>position.x += 4</code> من غير delta؟')}<${Reveal} id="dl">${S('At 50 fps it is 200 px a second, at 100 fps it is 400. On a faster machine the player runs twice as fast. See the next page.', 'على 50 frame هتبقى 200 بكسل في الثانية، وعلى 100 هتبقى 400. يعني على الجهاز الأسرع الـ player بيجري الضعف. شوف الصفحة الجاية.')}</${Reveal}></${Box}>`, 3),

        page(html`<${H2}>${t('Race two screens', 'سباق بين جهازين')}</${H2}><${Fig} name="cg-9-delta" />`, 3),

        page(html`
          <${H2}>${t('Signals: say it, do not know who hears', 'الـ signals: قول ومتسألش مين سامع')}</${H2}>
          ${S('<b>Signals</b> are the event system: nodes communicate <b>without directly knowing each other</b>.', 'الـ <b>signals</b> هي نظام الأحداث: الـ nodes بتكلم بعض <b>من غير ما تعرف بعض</b>، فالكود مفصول.')}
          <${OL} items=${A ? ['تعريف: <code>signal collected(value)</code>', 'توصيل: <code>coin.collected.connect(...)</code>', 'إرسال: <code>collected.emit(10)</code>، أو الشكل القديم <code>emit_signal(\'collected\', 10)</code>'] : ['Declare: <code>signal collected(value)</code>', 'Connect: <code>coin.collected.connect(...)</code>', 'Emit: <code>collected.emit(10)</code> (Godot 4), or <code>emit_signal(\'collected\', 10)</code>']} />
          <${Chat} names=${[t('Coin', 'العملة'), t('Player', 'الـ player')]} lines=${A ? [[0, 'أنا بصوّت "10" وبمسح نفسي.'], [1, 'وأنا بسمع وبزود الـ score.'], [0, 'إنت مين أصلًا؟'], [1, 'مش مهم تعرف. وده المطلوب.']] : [[0, 'I shout "10" and remove myself.'], [1, 'I hear it and add it to score.'], [0, 'Who are you, anyway?'], [1, 'No need to know: the code stays <b>decoupled</b>.']]} />`, 3),

        page(html`<${H2}>${t('Follow the 10', 'امشي ورا الـ 10')}</${H2}><${Fig} name="cg-9-signal" />`, 3),

        page(html`
          <${H2}>${t('Three physics bodies', 'تلات أنواع أجسام')}</${H2}>
          <${TB} cols="132px 1fr" rows=${[['Node', t('Who moves it?', 'مين بيحركه؟')], ['StaticBody2D', t('<b>Nobody.</b> Floors, walls, fixed platforms. Others collide against it.', '<b>محدش.</b> أرض وحيطان ومنصات ثابتة، والباقي بيخبط فيه.')], ['CharacterBody2D', t('<b>You</b>, by code. Player and enemies: precise game feel.', '<b>إنت</b> بالكود. الـ player والأعداء، عشان تحكم دقيق.')], ['RigidBody2D', t('<b>The physics engine</b>, using forces. Crates, balls, ragdolls.', '<b>الـ physics engine</b> بالقوى. صناديق وكور و ragdolls.')]]} />
          <${H3}>${t('Static, Character or Rigid?', 'أنهي واحد: Static ولا Character ولا Rigid؟')}</${H3}>
          <${Sort} id="s-body" bins=${[['S', 'StaticBody2D'], ['C', 'CharacterBody2D'], ['R', 'RigidBody2D']]} items=${A ? [['حيطة', 0], ['عدو بيمشي ويلف', 1], ['كورة بتتدحرج', 2], ['منصة ثابتة', 0], ['صندوق بيتزق', 2]] : [['a wall', 0], ['an enemy that patrols', 1], ['a rolling ball', 2], ['a fixed platform', 0], ['a crate that is pushed', 2]]} />`, 4),

        page(html`
          <${H2}>${t('The player scene', 'مشهد الـ player')}</${H2}>
          <${Code} lines=${['Player (CharacterBody2D)', '├── Sprite2D', '├── AnimationPlayer', '├── CollisionShape2D', '└── Camera2D']} />
          <${UL} items=${A ? ['الجذر CharacterBody2D، وكل حاجة تانية child.', 'شكل التصادم <b>CapsuleShape2D</b>: أحسن من المربع لأنه بيطلع السلالم والميول بنعومة.', 'الـ <b>Camera2D</b> لما تبقى child بتمشي وراه. شغّل <b>Position Smoothing</b> بسرعة 5.', 'فيه <b>AnimationPlayer</b> واحد لكل الحركات: idle و run و jump و hurt و die.'] : ['The root is a CharacterBody2D; every other element is a child.', 'The shape is a <b>CapsuleShape2D</b>: better than a box, it slides up steps and onto slopes smoothly.', '<b>Camera2D</b> as a child follows the player. Enable <b>Position Smoothing</b> (speed 5) for fluid motion.', 'One <b>AnimationPlayer</b> controls all animations: idle, run, jump, hurt, die.']} />
          <${Hand}>${t('Move the root, and all four go along.', 'حرك الجذر والأربعة يمشوا معاه.')}</${Hand}>`, 4),

        page(html`
          <${H2}>${t('Ask for "jump", not for Space', 'اسأل على jump مش على Space')}</${H2}>
          ${S('<b>Input Map:</b> define named <b>actions</b> once in Project Settings, Input Map. The code tests the action name, not the key.', 'الـ <b>Input Map</b>: عرّف <b>actions</b> بأسماء مرة واحدة من Project Settings، والكود يسأل على الاسم مش الزرار.')}
          <${TB} ltr=${true} cols="1.1fr 1.1fr .6fr" rows=${[['Action', 'Primary', 'Alt'], ['move_left', 'Arrow Left', 'A'], ['move_right', 'Arrow Right', 'D'], ['jump', 'Space', 'W'], ['attack', 'Z', 'J']]} />
          ${S('It works for keyboard, gamepad and touch, and players can remap the controls without a code change.', 'بيشتغل مع الكيبورد والـ gamepad واللمس، واللاعب يغير الزراير من غير ما تلمس الكود.')}
          <${UL} items=${A ? ['الـ <code>get_axis</code> بترجع <bdi dir="ltr">-1</bdi> شمال و 1 يمين و 0 لو ولا واحد أو الاتنين ‡.', 'الـ <code>is_action_just_pressed</code> صح في أول frame من الضغطة بس ‡.'] : ['<code>Input.get_axis(...)</code> returns <b>-1</b> left, <b>1</b> right, <b>0</b> for none or both ‡.', '<code>is_action_just_pressed</code> is true only in the frame where the key goes down ‡.']} />`, 5),

        page(html`
          <${H2}>${t('The movement code', 'كود الحركة')}</${H2}>
          <${Code} lines=${['extends CharacterBody2D', 'const SPEED = 200.0', 'const JUMP_VELOCITY = -450.0', 'var gravity = ProjectSettings \\', '  .get_setting(', "  'physics/2d/default_gravity')", '', 'func _physics_process(delta):', '  if not is_on_floor():', '    velocity.y += gravity * delta', '  if Input.is_action_just_pressed(', "      'jump') and is_on_floor():", '    velocity.y = JUMP_VELOCITY', '  var dir = Input.get_axis(', "      'move_left', 'move_right')", '  velocity.x = dir * SPEED', '  move_and_slide()']} />
          <${Hand}>${t('Long lines are only broken to fit this page.', 'السطور الطويلة مقسومة عشان مساحة الصفحة بس.')}</${Hand}>`, 5),

        page(html`
          <${H2}>${t('Four jobs, 60 times a second', 'أربع شغلانات، 60 مرة في الثانية')}</${H2}>
          <${OL} items=${A ? ['في الهوا؟ زود الجاذبية: <code>velocity.y += gravity * delta</code>', 'داس jump <b>وهو على الأرض</b>؟ إديله <code>velocity.y = JUMP_VELOCITY</code>', 'السرعة الأفقية: <code>velocity.x = dir * SPEED</code>', 'نادي <code>move_and_slide()</code>: بتحرك الجسم وبتتعامل مع التصادم وبتزحلقه على الميول لوحدها.'] : ['In the air? Add gravity: <code>velocity.y += gravity * delta</code>', 'Jump pressed <b>and on the floor</b>? <code>velocity.y = JUMP_VELOCITY</code>', 'Horizontal: <code>velocity.x = dir * SPEED</code>', '<code>move_and_slide()</code>: moves the body, handles collisions, slides along slopes, all automatically.']} />
          <${Box} kind="watch">${S('<b>Where delta goes ‡.</b> Gravity is multiplied by delta, but <code>velocity.x</code> is not: <code>move_and_slide()</code> uses delta itself. Multiply again and the player almost stands still.', '<b>مكان الـ delta ‡.</b> الجاذبية بتتضرب فيها، لكن <code>velocity.x</code> لأ، لأن <code>move_and_slide()</code> بتستخدمها من جواها. لو ضربت تاني الـ player هيبقى شبه واقف.')}</${Box}>
          <${Box} kind="brain">${S('Take <code>is_on_floor()</code> out of line 2. What can the player do now?', 'شيل <code>is_on_floor()</code> من الخطوة 2. الـ player يقدر يعمل إيه دلوقتي؟')}</${Box}>`, 5),

        page(html`<${H2}>${t('Press jump twice', 'دوس jump مرتين')}</${H2}><${Fig} name="cg-9-jump" />`, 5),

        page(html`
          <${H2}>${t('Why 0.46 s and 103 px?', 'ليه \u20660.46 s\u2069 و \u2066103 px\u2069؟')}</${H2}>
          ${S('On the screen y grows <b>downward</b>, so up is negative ‡. The default gravity 980 px/s² pulls velocity.y from -450 back to 0 (the top), then down.', 'على الشاشة الـ y <b>بيزيد لتحت</b>، يبقى فوق سالب ‡. والجاذبية 980 بترجّع السرعة من <bdi dir="ltr">-450</bdi> لصفر (أعلى نقطة) وبعدها لتحت.')}
          <${Out} lines=${['time   = 450 / 980 = ' + f(450 / 980, 2) + ' s', 'height = 450 * 450 / (2 * 980)', '       = ' + f(450 * 450 / 1960, 0) + ' px', 'tiles  = 103 / 32 = ' + f(103 / 32, 1)]} />
          ${S('A little over three 32 px tiles ‡. So a wall of three tiles can be jumped, a wall of four cannot.', 'أكتر من تلات tiles بحاجة بسيطة ‡. يعني حيطة تلاتة تتنط، وحيطة أربعة لأ.')}`, 5),


        page(html`
          <${H2}>${t('Make it move: AnimationPlayer', 'خليه يتحرك: الـ AnimationPlayer')}</${H2}>
          <${OL} items=${A ? ['اعمل New Animation وسميها run أو idle أو jump أو hurt.', 'اختار الـ Sprite2D وحط key للصورة عند الزمن 0.', 'روح عند <bdi dir="ltr">0.1 s</bdi> وغيّر <code>frame_coords</code>، وكرر لكل صورة.', 'الـ Loop: <b>شغال مع idle و run، ومقفول مع jump و hurt و die</b> لأنهم مرة واحدة.'] : ['New Animation: name it run, idle, jump or hurt.', 'Select Sprite2D and add a key for the texture at time 0.', 'Move the timeline to 0.1 s, change <code>frame_coords</code>, repeat for each sprite frame.', 'Loop: <b>on for idle and run, off for jump, hurt and die</b>, which play once.']} />
          <${H3}>${t('Then choose it in code', 'وبعدها اختارها من الكود')}</${H3}>
          <${Code} lines=${['if not is_on_floor():', "    anim.play('jump')", 'elif velocity.x != 0:', "    anim.play('run')", 'else:', "    anim.play('idle')"]} />
          ${S('In the air the first branch wins, even if he also moves sideways. The last line is cut off the slide ‡.', 'في الهوا أول فرع هو اللي بيكسب حتى لو بيتحرك بالجنب. وآخر سطر مقصوص من السلايد ‡.')}`, 6),

        page(html`
          <${H2}>${t('Ouch: take_damage', 'آه: الـ take_damage')}</${H2}>
          <${Code} lines=${['signal health_changed(new_health)', 'signal player_died', '', 'func take_damage(amount: int):', '    if is_invincible: return', '    current_health -= amount', '    health_changed.emit(', '        current_health)', '    if current_health <= 0:', '        player_died.emit()', '    else:', '        start_invincibility()']} />
          ${S('<b>Invincibility frames:</b> after a hit the player is safe for about 1 second. That prevents instant-kill chain hits.', 'الـ <b>invincibility frames</b>: بعد الضربة اللاعب محمي حوالي ثانية، عشان ميموتش من ضربات ورا بعض.')}
          <${H3}>${t('Who listens?', 'مين بيسمع؟')}</${H3}>
          <${UL} items=${A ? ['الـ health bar بتسمع <code>health_changed</code> وتحدث نفسها.', 'الـ Game Manager بيسمع <code>player_died</code> ويبدأ الـ Game Over.'] : ['The health bar listens to <code>health_changed</code> and updates itself.', 'The Game Manager listens to <code>player_died</code> and starts the Game Over sequence.']} />`, 6),

        page(html`
          <${H2}>${t('How many hits of 30?', 'كام ضربة بـ 30؟')}</${H2}>
          ${S('Health is 100. Guess, then hit, also <b>without waiting</b>.', 'الـ health بـ 100. خمّن واضرب، وجرب <b>من غير ما تستنى</b>.')}
          <${Hits} id="hp" />
          <${Reveal} id="hpa">${S('Separate hits give 70, 40, 10, <b>-20</b>: he dies on the <b>4th</b>. A hit inside the invincible second changes nothing.', 'الضربات المنفصلة بتدي <bdi dir="ltr">70, 40, 10, -20</bdi> فبيموت في <b>الرابعة</b>. والضربة جوه ثانية الحماية مش بتتحسب.')}</${Reveal}>
          ${S('The slide does not write <code>start_invincibility()</code>. A simple version ‡:', 'السلايد مش كاتبة <code>start_invincibility()</code>. نسخة بسيطة ‡:')}
          <${Code} lines=${['func start_invincibility():', '    is_invincible = true', '    await get_tree().create_timer(', '        1.0).timeout', '    is_invincible = false']} />`, 6),

        page(html`
          <${H2}>${t('Game feel: three kind tricks', 'إحساس اللعبة: تلات حركات جدعنة')}</${H2}>
          <${TB} cols="100px 1fr" rows=${A ? [['الحركة', 'بتعمل إيه'], ['Sprite flip', 'الـ <code>flip_h = true</code> بتعكس الصورة لما <code>velocity.x</code> أقل من صفر، و false لما أكبر. فمش محتاج رسم لجهة الشمال. وعند الصفر بيفضل آخر اتجاه.'], ['Coyote time', 'ينفع ينط لحد <b><bdi dir="ltr">0.15 s</bdi></b> بعد ما يسيب الحافة.'], ['Jump buffer', 'العكس: ضغطة <b>قبل النزول</b> بـ <bdi dir="ltr">100 to 150 ms</bdi> بتتسجل وتتنفذ لما ينزل.']] : [['Trick', 'What it does'], ['Sprite flip', '<code>flip_h = true</code> mirrors the sprite when velocity.x is below 0, false when above 0. No left-facing sheet needed. At 0 the last side stays.'], ['Coyote time', 'He may still jump for <b>0.15 s (150 ms)</b> after walking off a ledge.'], ['Jump buffer', 'The opposite: a jump pressed <b>100 to 150 ms before landing</b> is remembered and done on landing.']]} />
          <${Code} lines=${['if is_on_floor():', '    coyote_timer = 0.15', 'else:', '    coyote_timer -= delta', 'can_jump = is_on_floor() \\', '    or coyote_timer > 0']} />
          ${S('<b>Set the timer to 0</b> when a jump starts, or a second jump is possible inside the window ‡.', '<b>صفّر الـ timer</b> أول ما ينط، وإلا هينط تاني جوه المدة ‡.')}`, 6),

        page(html`<${H2}>${t('Too late? Too early?', 'اتأخرت ولا استعجلت؟')}</${H2}><${Fig} name="cg-9-coyote" />`, 6),

        page(html`
          <${H2}>${t('A world made of tiles', 'عالم من البلاط')}</${H2}>
          <${Def}>${X('<b>Tilemap:</b> the world is not one giant image but a <b>grid of small reusable tiles</b>, for example 32×32 px. One spritesheet can build an entire world.', 'الـ <b>tilemap</b>: العالم مش صورة واحدة كبيرة، ده <b>grid من tiles صغيرة</b> بتتكرر، مثلًا <bdi dir="ltr">32×32 px</bdi>. وصورة spritesheet واحدة تبني عالم كامل.')}</${Def}>
          <${OL} items=${A ? ['<b>تصميم سريع:</b> بترسم في البرنامج، وتغيير نوع tile بيغير كل نسخها.', '<b>تصادم جاهز:</b> الشكل متركب على الـ tile نفسها.', '<b>أداء عالي:</b> الـ batching بيرسم آلاف الـ tiles بكفاءة.'] : ['<b>Fast level design:</b> paint in the editor; change a tile type and every instance updates.', '<b>Built-in collision:</b> shapes are attached to the tiles.', '<b>High performance:</b> tile batching renders thousands of tiles efficiently.']} />
          <${Two} a=${['TileMapLayer', t('The <b>node</b>. One independent node per layer. It replaces the old TileMap node in Godot 4.4.', 'دي الـ <b>node</b>. كل layer بقت node لوحدها، وجت بدل TileMap القديمة في Godot 4.4.')]} b=${['TileSet', t('The <b>resource</b>: tile types, textures and collision shapes.', 'ده الـ <b>resource</b>: أنواع الـ tiles وصورها وشكل التصادم.')]} />`, 7),

        page(html`
          <${H2}>${t('Paint your level: 6 steps', 'ارسم الـ level: ست خطوات')}</${H2}>
          <${OL} items=${A ? ['ضيف TileMapLayer.', 'من الـ Inspector: افتح TileSet واختار New TileSet.', 'من لوحة الـ TileSet: اعمل New Texture Atlas واختار الـ spritesheet.', 'حدد مقاس الـ tile <bdi dir="ltr">(32×32)</bdi> والبرنامج يقطع الصورة.', 'ارسم الـ level في الـ Viewport.', 'التصادم: اختار tile وافتح Physics Layers وارسم الشكل.'] : ['Add a TileMapLayer node.', 'Inspector: TileSet, New TileSet.', 'TileSet panel: New Texture Atlas, choose the spritesheet.', 'Set the tile size (32×32); the engine slices the sheet.', 'Paint the level in the Viewport.', 'Collision: select a tile, Physics Layers, draw the shape.']} />
          <${H3}>${t('Terrains (autotile)', 'الـ terrains (autotile)')}</${H3}>
          ${S('You paint freely and Godot picks corners, edges and centers. Create a <b>terrain set</b> (for example Ground), assign the <b>terrain bits</b> of each tile, switch from Tiles Mode to <b>Terrains Mode</b>, paint.', 'بترسم براحتك و Godot يختار الركن والحافة والنص. اعمل <b>terrain set</b> (مثلًا Ground)، وحدد الـ <b>terrain bits</b> لكل tile، وحوّل من Tiles Mode لـ <b>Terrains Mode</b>، وارسم.')}`, 7),

        page(html`
          <${H2}>${t('Layers: who is in front?', 'الـ layers: مين قدام؟')}</${H2}>
          <${TB} cols="98px 34px 1fr" rows=${A ? [['الـ layer', 'Z', 'فيها إيه'], ['الخلفية', '-2', 'شجر بعيد وجبال وسحاب، أبطأ حاجة. من غير تصادم.'], ['الأرض', '0', 'أرض وحيطان: منطقة اللعب. <b>فيها تصادم.</b>'], ['التفاعل', '0', 'أبواب وشوك وأزرار أرضية. مع Area2D للـ triggers.'], ['الواجهة الأمامية', '1', 'عشب وصخور صغيرة قدام الـ player. من غير تصادم.']] : [['Layer', 'Z', 'Content'], ['Background', '-2', 'Distant trees, mountains, clouds; scrolls slowest. No collision.'], ['Ground / solid', '0', 'Floors and walls, the main playfield. <b>Collision.</b>'], ['Interactive', '0', 'Doors, spikes, pressure plates. With Area2D for triggers.'], ['Foreground', '1', 'Grass, small rocks in front of the player. No collision.']]} />
          ${S('Several TileMapLayer nodes, different <b>Z index</b>. A higher Z is drawn in front.', 'كذا TileMapLayer وكل واحدة بـ <b>Z index</b>. الأكبر بيترسم قدام.')}`, 7),

        page(html`
          <${H2}>${t('Tiles from code', 'الـ tiles من الكود')}</${H2}>
          <${TB} cols="162px 1fr" rows=${[[t('Function', 'الـ function'), t('Job', 'شغلتها')], ['<code>set_cell(...)</code>', t('place a tile: cell, source_id, atlas_coord', 'تحط tile: الخلية و source_id و atlas_coord')], ['<code>erase_cell()</code>', t('remove it', 'تمسحها')], ['<code>get_cell_tile_data()</code>', t('read it', 'تقراها')], ['<code>local_to_map()</code>', t('pixels to cell', 'من بكسل لخلية')], ['<code>map_to_local()</code>', t('cell to pixels', 'من خلية لبكسل')]]} />
          <${Box} kind="pencil">${S('Tiles are 32 px. The click is at pixel <b>(170, 100)</b>. Which cell? And what does <code>map_to_local</code> give back for that cell?', 'الـ tile مقاسها 32 والضغطة عند <bdi dir="ltr"><b>(170, 100)</b></bdi>. أنهي خلية؟ والـ <code>map_to_local</code> ترجع إيه؟')}
          <${Reveal} id="px"><${Out} lines=${[`cell   = (170/32, 100/32) = (${Math.floor(170 / 32)}, ${Math.floor(100 / 32)})`, 'center = (5*32+16, 3*32+16)', `       = (${5 * 32 + 16}, ${3 * 32 + 16})`]} />${S('Drop the fraction. The way back gives the <b>center</b> of the cell, not its corner and not your click ‡.', 'ارمي الكسر. والرجوع بيدي <b>نص</b> الخلية، مش الركن ومش مكان الضغطة ‡.')}</${Reveal}></${Box}>`, 7),

        page(html`<${H2}>${t('Pixels, cells, terrains', 'بكسل وخلايا و terrains')}</${H2}><${Fig} name="cg-9-tiles" />`, 7),

        page(html`
          <${H2}>${t('Parallax: cheap depth', 'الـ parallax: عمق ببلاش')}</${H2}>
          ${S('Layers at different speeds give an illusion of depth, like the view from a car window (our example).', 'طبقات بسرعات مختلفة بتدي إحساس بالعمق، زي المنظر من شباك العربية (مثال من عندنا).')}
          <${Def}>${X('<b>Closer layers move faster, distant layers barely move.</b>', '<b>القريب بيتحرك أسرع والبعيد بالكاد بيتحرك.</b>')}</${Def}>
          <${TB} cols="62px 1fr 92px" rows=${[['Scale', t('Layer', 'الطبقة'), t('Camera 100', 'الكاميرا 100')], ...[[0, 'static, never moves', 'ثابتة خالص'], [.1, 'sky, far mountains', 'السما والجبال البعيدة'], [.4, 'mid-distance hills', 'تلال في النص'], [.7, 'near trees and bushes', 'شجر قريب'], [1, 'foreground, as the camera', 'نفس سرعة الكاميرا (قدام)']].map(q => [q[0].toFixed(1), t(q[1], q[2]), `${f(q[0] * 100)} px`])]} />
          ${S('Tree: <b>ParallaxBackground</b>, inside it ParallaxLayer children, each with a Sprite2D and a <b>Motion Scale</b>. <b>Mirroring</b> repeats the background seamlessly (infinite scrollers). Newer versions offer the simpler Parallax2D ‡.', 'الشجرة: <b>ParallaxBackground</b> وجواها ParallaxLayer لكل طبقة، ومعاها Sprite2D و <b>Motion Scale</b>. والـ <b>Mirroring</b> بيكرر الخلفية من غير فاصل. والنسخ الجديدة فيها Parallax2D أبسط ‡.')}`, 8),

        page(html`<${H2}>${t('Walk to the end of the level', 'امشي لآخر الـ level')}</${H2}><${Fig} name="cg-9-parallax" />`, 8),

        page(html`
          <${H2}>${t('Camera2D settings', 'إعدادات الـ Camera2D')}</${H2}>
          <${UL} items=${A ? ['شغّل <b>Enabled</b> و <b>Drag Horizontal</b>.', 'شغّل <b>Position Smoothing</b> بسرعة 5: الكاميرا بتلحق اللاعب بتأخير صغير، زي السينما.', 'الـ <b>limits</b> بتمنع الكاميرا تعرض الفراغ بره الـ level. بالبكسل وعلى قد الـ level.', 'الـ <b>zoom</b> للـ pixel art خليه 2 أو 3، لأن tile مقاسها 32 صغيرة جدًا على شاشة 1080p.'] : ['<b>Enabled</b> = true, <b>Drag Horizontal</b> = true.', '<b>Position Smoothing</b> on, speed 5.0: a small lag that feels cinematic.', '<b>Limits</b> stop the camera from showing empty space outside the level. In pixels, equal to the level size.', '<b>Zoom</b> for pixel art: 2× or 3×, because 32 px tiles look tiny on a 1080p screen.']} />
          <${Code} lines=${['camera.limit_left   = 0', 'camera.limit_top    = 0', 'camera.limit_right  = 3200', 'camera.limit_bottom = 1200', 'camera.zoom = Vector2(2, 2)']} />
          <${Box} kind="brain">${S('A 1280×720 window at zoom 2: how much of the world is visible?', 'شاشة <bdi dir="ltr">1280×720</bdi> مع zoom 2: بتشوف قد إيه من العالم؟')}<${Reveal} id="zm">${S(`<b>${1280 / 2}×${720 / 2} px</b> ‡. A larger zoom shows <b>less</b>.`, `هتشوف <bdi dir="ltr"><b>${1280 / 2}×${720 / 2} px</b></bdi> ‡. الـ zoom الأكبر بيعرض <b>أقل</b>.`)}</${Reveal}></${Box}>`, 8),

        page(html`
          <${H2}>${t('Build an enemy', 'اعمل عدو')}</${H2}>
          ${S('The root is a CharacterBody2D again. Its children:', 'الجذر CharacterBody2D برضه، وتحته:')}
          <${TB} cols="136px 1fr" rows=${[['Child', t('Why', 'ليه')], ['Sprite2D', t('the picture', 'الصورة')], ['AnimationPlayer', t('idle, walk, attack, die', 'حركات: idle و walk و attack و die')], ['CollisionShape2D', t('the body', 'الجسم')], ['DetectionArea', t('Area2D, circle of <b>radius 200</b>: sees the player', 'نوعها Area2D، دايرة <b>نصف قطرها 200</b> بتشوف الـ player')], ['HitboxArea', t('small Area2D, active <b>only during the attack</b>', 'نوعها Area2D صغيرة، شغالة <b>وقت الهجوم بس</b>')], ['NavigationAgent2D', t('pathfinding', 'بتلاقي الطريق')]]} />
          <${Def}>${X('<b>State machine:</b> keeps the enemy in <b>exactly one state at any moment</b>. Each state has Enter, Update and Exit logic: no spaghetti code.', 'الـ <b>state machine</b> بتخلي العدو في <b>حالة واحدة بس في أي لحظة</b>. وكل حالة ليها Enter و Update و Exit، فالكود مش بيتلخبط.')}</${Def}>`, 9),

        page(html`
          <${H2}>${t('Six states', 'ست حالات')}</${H2}>
          <${TB} cols="74px 1fr 112px" rows=${A ? [['الحالة', 'بيعمل إيه', 'بعدها'], ['IDLE', 'واقف مستني', 'يا PATROL يا CHASE'], ['PATROL', 'رايح جاي بين نقط أو حيطان', 'حالة CHASE لما يشوف الـ player'], ['CHASE', 'بيجري ورا الـ player', 'حالة ATTACK لما يقرب'], ['ATTACK', 'حركة الهجوم', 'CHASE'], ['HURT', 'حركة إنه اتضرب', 'CHASE'], ['DEAD', 'حركة الموت', '<code>queue_free()</code>']] : [['State', 'What the enemy does', 'Next'], ['IDLE', 'Stands still, waiting', 'PATROL or CHASE'], ['PATROL', 'Walks back and forth between waypoints or wall edges', 'CHASE when the player is detected'], ['CHASE', 'Follows the player', 'ATTACK when close enough'], ['ATTACK', 'The attack animation', 'CHASE'], ['HURT', 'Hit reaction animation', 'CHASE'], ['DEAD', 'Death animation', '<code>queue_free()</code>']]} />
          <${Box} kind="brain">${S('Which state never comes back?', 'أنهي حالة مفيش رجوع منها؟')}<${Reveal} id="dd">${S('<b>DEAD</b>: queue_free() removes the enemy.', 'حالة <b>DEAD</b>، لأن <code>queue_free()</code> بتمسح العدو.')}</${Reveal}></${Box}>`, 9),

        page(html`<${H2}>${t('Walk up to it', 'قرّب منه')}</${H2}><${Fig} name="cg-9-enemy" />`, 9),

        page(html`
          <${H2}>${t('The machine in code', 'الـ state machine في الكود')}</${H2}>
          <${Code} lines=${['enum State { IDLE, PATROL,', '    CHASE, ATTACK, DEAD }', 'var current_state = State.PATROL', '', 'func _physics_process(delta):', '  match current_state:', '    State.PATROL: patrol_state(delta)', '    State.CHASE:  chase_state(delta)', '    State.ATTACK: attack_state(delta)', '    State.DEAD:   pass', '', 'func change_state(new_state):', '  if current_state == new_state:', '    return', '  current_state = new_state', '  match new_state:', "    State.CHASE:  anim.play('run')", "    State.ATTACK: anim.play('attack')", '    State.DEAD:   _die()']} />
          ${S('The slide\'s enum forgets <b>HURT</b>, although the states slide has it. Add it ‡.', 'الـ enum في السلايد ناقصه <b>HURT</b> مع إنها في سلايد الحالات. ضيفها ‡.')}`, 9),

        page(html`
          <${H2}>${t('Patrol at 80, chase at 150', 'دورية بـ 80 ومطاردة بـ 150')}</${H2}>
          <${Code} lines=${['velocity.x = \\', '    patrol_dir * patrol_speed', 'if is_on_wall() or \\', '   not _floor_ahead():', '    patrol_dir *= -1']} />
          ${S('A wall <b>or</b> no floor ahead turns it around. You write <code>_floor_ahead()</code> yourself, usually a RayCast2D pointing down in front of the feet ‡.', 'حيطة <b>أو</b> مفيش أرض قدامه: يلف. والـ <code>_floor_ahead()</code> إنت اللي بتكتبها، غالبًا RayCast2D نازل قدام رجله ‡.')}
          <${H3}>${t('Chase: tap a player position', 'المطاردة: اختار مكان الـ player')}</${H3}>
          <${ChaseCalc} id="cc" />
          ${S('<code>normalized()</code> makes a vector of length 1: only the direction is left. <b>Less than 40</b>: ATTACK.', 'الـ <code>normalized()</code> بتخلي طول الـ vector واحد، يعني الاتجاه بس. ولو المسافة <b>أقل من 40</b> يبقى ATTACK.')}`, 9),

        page(html`
          <${H2}>${t('I see you: detection', 'شايفك: الاكتشاف')}</${H2}>
          ${S('The DetectionArea signal <code>body_entered</code> is connected in <code>_ready()</code>. If the body is in the group <b>player</b>, the enemy stores it and changes to <b>CHASE</b>.', 'الـ signal اللي اسمه <code>body_entered</code> بيتوصل في <code>_ready()</code>. ولو اللي دخل من group الـ <b>player</b>، العدو بيحفظه ويحول لـ <b>CHASE</b>.')}
          <${Fireside} sub=${t('Tonight: Hitbox and Hurtbox', 'الليلة: الـ hitbox والـ hurtbox')} />
          <${Chat} names=${['Hitbox', 'Hurtbox']} lines=${A ? [[0, 'أنا <b>بضرب</b>.'], [1, 'وأنا <b>بتضرب</b>.'], [0, 'ليه مش مربع واحد؟'], [1, 'عشان نتحكم الضربة تلمس إمتى وفين.'], [0, 'أنا <b>مقفول في العادي</b>، والـ keyframes بتفتحني وقت الهجوم بس.'], [1, 'وإلا كل لمسة هتوجعني!']] : [[0, 'I <b>deal</b> damage.'], [1, 'I <b>receive</b> it.'], [0, 'Why two boxes?'], [1, 'To control when and where hits land.'], [0, 'I am <b>disabled by default</b>, and keyframes enable me only in the attack.'], [1, 'Or just touching you would hurt!']]} />`, 10),

        page(html`
          <${H2}>${t('Layer and mask', 'الـ layer والـ mask')}</${H2}>
          <${Two} a=${['Layer', t('"I <b>exist</b> here."', '"أنا <b>موجود</b> هنا."')]} b=${['Mask', t('"I <b>detect</b> these layers."', '"أنا <b>بشوف</b> الـ layers دي."')]} />
          ${S('Always set both. Set the mask of the enemy\'s DetectionArea so that it sees <b>only the player</b>:', 'ظبط الاتنين دايمًا. ظبط الـ mask بتاع الـ DetectionArea بحيث تشوف <b>الـ player بس</b>:')}
          <${Mask} id="mk" />
          ${S('The lab gives no use for layer 3.', 'اللاب مش كاتب استخدام لـ layer رقم 3.')}
          <${H3}>${t('And groups?', 'والـ groups؟')}</${H3}>
          ${S('Groups are <b>logical</b> tags for finding nodes in code: <code>add_to_group(\'player\')</code>, <code>is_in_group(\'player\')</code>, <code>get_first_node_in_group(\'player\')</code>. Layers are <b>physical</b>: who interacts with whom.', 'الـ groups علامات <b>منطقية</b> بتلاقي بيها الـ nodes: زي <code>add_to_group( )</code> و <code>get_first_node_in_group( )</code>. أما الـ layers <b>فيزيائية</b>: مين بيتعامل مع مين.')}`, 10),

        page(html`
          <${H2}>${t('Find a way around the wall', 'لف حوالين الحيطة')}</${H2}>
          <${OL} items=${A ? ['ضيف <b>NavigationRegion2D</b> للـ level: المنطقة اللي ينفع يمشي فيها.', 'ارسم الـ <b>NavigationPolygon</b> فوقها.', 'ضيف <b>NavigationAgent2D</b> كـ child للعدو.', 'في الكود: حدد الهدف وامشي ورا النقطة الجاية.'] : ['Add a <b>NavigationRegion2D</b> (walkable area) to the level.', 'Draw its <b>NavigationPolygon</b> over the surfaces.', 'Add a <b>NavigationAgent2D</b> as a child of the enemy.', 'In code: set the target, follow the next path position.']} />
          <${Code} lines=${['@onready var nav = $NavigationAgent2D', 'func chase_with_pathfinding():', '  nav.target_position = \\', '    player.global_position', '  if nav.is_navigation_finished():', '    return', '  var next = \\', '    nav.get_next_path_position()', '  var dir = (next - global_position) \\', '    .normalized()', '  velocity = dir * chase_speed', '  move_and_slide()']} />
          ${S('The agent only <b>calculates</b>; your code moves the body. The slide\'s last lines are cut off, completed here ‡.', 'الـ agent <b>بيحسب</b> الطريق بس، والكود بتاعك هو اللي بيحرك. آخر سطور السلايد مقصوصة ودي تكملتها ‡.')}`, 10),

        page(html`
          <${H2}>${t('UI is made of Control nodes', 'الواجهة من Control nodes')}</${H2}>
          <${TB} cols="118px 1fr" rows=${[['Control', t('Use', 'بتستخدمها في')], ['Label', t('Displays text', 'كلام')], ['Button', t('Pressable, signal pressed(); TextureButton for custom art', 'زرار ليه signal اسمه pressed، و TextureButton لو عندك رسمة')], ['TextureRect', t('Image: icons, hearts, items', 'صورة: icons وقلوب و items')], ['ProgressBar', t('Health, stamina, loading: set min, max, value', 'الـ health والتحميل: حدد min و max و value')], ['Panel', t('Styled background: inventory, dialog', 'خلفية: للـ inventory أو الحوار')], ['GridContainer', t('Children in a grid; Columns = inventory width (e.g. 5)', 'بترص في grid، والـ Columns عرض الـ inventory (مثلًا 5)')]]} />
          <${Box} kind="watch">${S('The slide says Label supports BBCode. In Godot 4 that is <b>RichTextLabel</b>; a Label shows plain text ‡.', 'السلايد بتقول الـ Label بيدعم BBCode. في Godot 4 دي شغلة <b>RichTextLabel</b>، والـ Label كلام عادي بس ‡.')}</${Box}>`, 11),

        page(html`
          <${H2}>${t('A HUD that stays put', 'الـ HUD ثابت مكانه')}</${H2}>
          ${S('<b>CanvasLayer</b>: an independent rendering layer. With <code>layer</code> 1 or more the HUD is always drawn above the world.', 'الـ <b>CanvasLayer</b> طبقة رسم مستقلة. لما الـ <code>layer</code> يبقى 1 أو أكتر، الـ HUD بيترسم دايمًا فوق العالم.')}
          <${Code} lines=${['CanvasLayer', '└── HUD (Control, Full Rect)', '    ├── HealthBar (HBoxContainer:', '    │     TextureRect, ProgressBar)', '    ├── ScoreLabel (Label)', '    └── MiniMap (TextureRect)']} />
          ${S('<b>Anchors</b> position a Control relative to its parent, so the UI fits every screen (0.0 = left or top edge).', 'الـ <b>anchors</b> بتحدد مكان الـ Control بالنسبة للـ parent، فتناسب أي شاشة (0.0 يعني الشمال أو فوق).')}
          <${TB} cols="112px 1fr" rows=${[['Anchor', t('What goes there', 'بيتحط هناك')], ['Top-left', t('health bar, lives', 'الـ health والـ lives')], ['Top-right', t('minimap, clock', 'خريطة وساعة')], ['Bottom-center', t('action bar, hotkeys', 'شريط الأدوات')], ['Center', t('pause menu, dialogs, popups', 'قايمة الـ pause والحوارات')], ['Full Rect', t('overlays, fade, loading', 'الـ fade والتحميل')]]} />`, 11),

        page(html`
          <${H2}>${t('Inventory: data is not a picture', 'الـ inventory: البيانات مش الصورة')}</${H2}>
          <${TB} cols="104px 1fr" rows=${[['Script', t('Job', 'شغلته')], ['ItemData', t('extends <b>Resource</b>: item_name, icon, description, max_stack = 99', 'نوعه <b>Resource</b>: item_name و icon و description و <bdi dir="ltr">max_stack = 99</bdi>')], ['Inventory', t('extends <b>Node</b>: keeps the slots, emits inventory_changed', 'نوعه <b>Node</b>: شايل الـ slots وبيبعت inventory_changed')], ['InventoryUI', t('listens, rebuilds the grid: one InventorySlot.tscn per slot.', 'بيسمع ويرسم الـ grid: لكل slot نسخة InventorySlot.tscn.')]]} />
          <${Code} lines=${['func add_item(item, count = 1):', '  slots.append({', "    'item': item, 'count': count })", '  inventory_changed.emit()', '# InventoryUI.gd', 'func refresh():', '  for child in grid.get_children():', '    child.queue_free()', '  for slot in inventory.slots:', '    var ui = slot_scene.instantiate()', "    ui.setup(slot['item'],", "      slot['count'])", '    grid.add_child(ui)']} />`, 11),

        page(html`<${H2}>${t('Two potions, one slot?', 'اتنين potions في slot واحدة؟')}</${H2}><${Fig} name="cg-9-inventory" />`, 11),

        page(html`
          <${H2}>${t('Pause and Tween', 'الـ pause والـ Tween')}</${H2}>
          <${Code} lines=${['get_tree().paused = \\', '    !get_tree().paused']} />
          <${Box} kind="watch">${S('The PauseMenu node needs <b>Process Mode = Always</b>, or its own buttons freeze too.', 'الـ PauseMenu لازم <bdi dir="ltr"><b>Process Mode = Always</b></bdi>، وإلا زرايرها هي كمان هتتجمد.')}</${Box}>
          ${S('<b>Tween</b> animates a property from code, without AnimationPlayer: <code>tween_property(object, property, final value, seconds)</code>. Fade in: <code>\'modulate:a\'</code> from 0.0 to 1.0 in 0.3 s. A damage number floats up 60 px in 0.8 s.', 'الـ <b>Tween</b> بيحرك خاصية من الكود من غير AnimationPlayer. بتديله الـ object والخاصية والقيمة الأخيرة والثواني في <code>tween_property()</code>. الـ fade in: قيمة <code>modulate:a</code> من 0 لـ 1 في <bdi dir="ltr">0.3 s</bdi>. ورقم الضربة بيطلع <bdi dir="ltr">60 px</bdi> في <bdi dir="ltr">0.8 s</bdi>.')}`, 11),

        page(html`
          <${H2}>${t('Next level, with a fade', 'الـ level الجاي مع fade')}</${H2}>
          <${Code} lines=${["tween.tween_property(overlay,", "    'modulate:a', 1.0, 0.5)", 'await tween.finished', 'get_tree() \\', '    .change_scene_to_file(path)']} />
          ${S('<b>Autoload (singleton):</b> a script added in Project Settings, Autoload, for example GameData.gd. It stays loaded across scenes: any scene can write <code>GameData.player_score = 500</code>.', 'الـ <b>Autoload (singleton)</b>: سكريبت بتضيفه من Project Settings زي GameData.gd، وبيفضل موجود مع كل الـ scenes. أي scene تكتب <code>GameData.player_score = 500</code>.')}
          <${Dumb} qa=${A ? [['ليه الـ score مش جوه الـ Level1؟', 'عشان الـ Level1 بيتشال لما تغير الـ scene، والـ score بيروح معاه ‡. أما الـ Autoload فبيفضل.'], ['وليه <code>await tween.finished</code>؟', 'من غيرها الـ scene هتتغير فورًا قبل ما الشاشة تعتم.']] : [['Why not keep the score inside Level1?', 'Changing the scene removes Level1, and the score goes with it ‡. An Autoload stays.'], ['Why await tween.finished?', 'Without it the scene changes at once, before the screen is dark.']]} />`, 11),


        page(html`
          <${H2}>${t('The GameManager', 'الـ GameManager')}</${H2}>
          ${S('An Autoload that lives for the <b>entire session</b>. It holds <code>score = 0</code>, <code>lives = 3</code>, <code>current_level = 1</code> and the signals <code>score_changed</code>, <code>level_completed</code>, <code>game_over</code>.', 'ده Autoload عايش <b>طول اللعبة</b>. فيه <code>score = 0</code> و <code>lives = 3</code> و <code>current_level = 1</code>، والـ signals: <code>score_changed</code> و <code>level_completed</code> و <code>game_over</code>.')}
          <${UL} items=${A ? ['الـ <code>add_score()</code> بتزود وتبعت.', 'الـ <code>lose_life()</code> بتنقص 1 وتبعت <code>game_over</code> عند الصفر، يعني في <b>تالت</b> مرة.'] : ['<code>add_score()</code> adds and emits.', '<code>lose_life()</code> subtracts 1 and emits <code>game_over</code> at 0, so on the <b>3rd</b> lost life.']} />
          <${TB} cols="136px 1fr" rows=${[['State', t('What happens', 'بيحصل إيه')], ['MAIN_MENU', t('Title, Start, Load, Settings, Quit', 'شاشة البداية: Start و Load و Settings و Quit')], ['PLAYING', t('Game loop active, HUD updates', 'اللعبة شغالة والـ HUD بيتحدث')], ['PAUSED', t('Tree frozen, UI runs: Resume or Quit', 'اللعبة واقفة والـ UI شغال: Resume أو Quit')], ['LEVEL_COMPLETE', t('Show the score, load the next level', 'يعرض الـ score ويحمل اللي بعده')], ['GAME_OVER', t('Final score: Try Again or Main Menu', 'الـ score الأخير: Try Again أو Main Menu')], ['LOADING', t('Loading screen for large scenes', 'شاشة تحميل للـ scenes الكبيرة')]]} />`, 12),

        page(html`
          <${H2}>${t('Save the game', 'احفظ اللعبة')}</${H2}>
          <${Code} lines=${['func save_game():', '  var data = {', "    'score': GameManager.score,", "    'level':", '      GameManager.current_level,', "    'player_hp':", '      player.current_health', '  }', '  var f = FileAccess.open(', "    'user://save.json',", '    FileAccess.WRITE)', '  f.store_string(', '    JSON.stringify(data))', '  f.close()']} />
          ${S('Four moves: a <b>dictionary</b>, <b>open</b> for WRITE, <b>stringify</b>, <b>close</b>.', 'أربع حركات: <b>dictionary</b>، وافتح بـ WRITE، وحوّل بـ <b>stringify</b>، واقفل.')}
          <${Box} kind="watch">${S('Always <code>user://</code>, not <code>res://</code>. res:// is the project folder and is <b>read-only</b> in an exported game ‡.', 'دايمًا <code>user://</code> مش <code>res://</code>. التانية فولدر المشروع، و<b>للقراءة بس</b> بعد الـ export ‡.')}</${Box}>`, 12),

        page(html`
          <${H2}>${t('Load it again', 'حمّلها تاني')}</${H2}>
          <${Code} lines=${['func load_game():', '  if not FileAccess.file_exists(', "      'user://save.json'): return", '  var f = FileAccess.open(', "    'user://save.json',", '    FileAccess.READ)', '  var data = JSON.parse_string(', '    f.get_as_text())', "  GameManager.score = data['score']", '  GameManager.current_level = \\', "    data['level']"]} />
          <${Box} kind="brain">${S('Three values were saved. Compare: which one never comes back?', 'اتحفظ تلات قيم. قارن: أنهي واحدة مش بترجع؟')}<${Reveal} id="hpq"><${Code} lines=${['  player.current_health = \\', "    data['player_hp']"]} />${S('<b>player_hp</b>. The lab\'s load forgets it: add this line ‡.', 'قيمة <b>player_hp</b>. كود اللاب ناسيها، ضيف السطر ده ‡.')}</${Reveal}></${Box}>`, 12),

        page(html`
          <${H2}>${t('Sound', 'الصوت')}</${H2}>
          <${Two} a=${['<span style="font-size:13px">AudioStreamPlayer</span>', t('<b>Global.</b> Music, UI sounds. Position does not matter.', '<b>عام.</b> موسيقى وأصوات الزراير. المكان مش فارق.')]} b=${['<span style="font-size:13px">AudioStreamPlayer2D</span>', t('<b>Positional.</b> Footsteps, explosions. Quieter with distance.', '<b>بالمكان.</b> خطوات وانفجارات. بيوطى مع البعد.')]} />
          ${S('<code>play_music()</code> returns if the same track is already set, so the music does not restart.', 'الـ <code>play_music()</code> بترجع لو نفس الـ track شغال، فالموسيقى متبدأش من الأول.')}
          ${S('<b>Audio buses</b> set the volume per category: Master, Music, SFX. The slide draws a chain; in practice Music and SFX both feed Master ‡. Bus 0 is Master, so <code>set_bus_volume_db(1, ...)</code> changes the next one, Music ‡.', 'الـ <b>audio buses</b> بتتحكم في صوت كل نوع: Master و Music و SFX. السلايد راسماها سلسلة، والحقيقة الاتنين بيصبوا في Master ‡. رقم 0 هو Master، يبقى <code>set_bus_volume_db(1, ...)</code> بتغير Music ‡.')}
          <${H3}>${t('The slider speaks 0 to 1, the bus speaks decibels', 'الـ slider من 0 لـ 1 والـ bus بالـ decibel')}</${H3}>
          <${Db} id="db" />
          ${S('1.0 is 0 dB; 0.5 is about -6 dB ‡.', 'عند 1.0 بتبقى <bdi dir="ltr">0 dB</bdi>، وعند 0.5 حوالي <bdi dir="ltr">-6 dB</bdi> ‡.')}`, 12),

        page(html`
          <${H2}>${t('Export: 6 steps', 'الـ export: ست خطوات')}</${H2}>
          <${OL} items=${A ? ['نزّل الـ <b>export templates</b>: لازم، لكل platform.', 'ظبط المشروع: الاسم ومقاس الشاشة والـ icon والـ splash screen.', 'افتح Project وبعدها Export ودوس Add: يا Windows يا Web يا Android.', 'ظبط الـ preset: الـ icon والصلاحيات. و <b>Embed PCK</b> بيطلع ملف واحد.', 'دوس Export Project واختار الفولدر.', '<b>جرب النسخة بره البرنامج</b> على الجهاز المطلوب.'] : ['Download the <b>export templates</b>: required, for each target platform.', 'Configure the project: name, window size, icon, splash screen.', 'Project, Export, Add: Windows, Web, Android.', 'Configure the preset: icon, permissions. <b>Embed PCK</b> gives a single file.', 'Export Project, choose the output folder.', '<b>Test the build outside the editor</b>, on the target device.']} />
          <${H3}>${t('Publish on itch.io', 'انشر على itch.io')}</${H3}>
          ${S('Export for Web, ZIP all files (index.html, .pck, .wasm), New Project with Kind: HTML, upload, tick "This file will be played in the browser". itch.io supports SharedArrayBuffer, so no special server is needed.', 'اعمل export للـ Web، واضغط كل الملفات ZIP (يعني index.html والـ pck والـ wasm)، واعمل New Project نوعه HTML، وارفع، وعلّم على إنه بيتلعب في المتصفح. الموقع بيدعم SharedArrayBuffer فمش محتاج server مخصوص.')}`, 12),

        page(html`
          <${H2}>${t('Make it fast', 'خليها سريعة')}</${H2}>
          <${OL} items=${A ? ['<b>الـ object pooling:</b> استخدم الرصاص اللي خلص تاني بدل ما تعمل وتمسح كل مرة. الـ <code>get_bullet()</code> بترجع أول واحدة فاضية، وتعمل جديدة لو مفيش.', '<b>احفظ الـ references</b> بـ @onready.', '<b>اقفل اللي بره الشاشة:</b> بـ VisibleOnScreenNotifier2D و <code>set_physics_process(false)</code>.'] : ['<b>Object pooling:</b> reuse inactive bullets in place of instantiate and free each time. <code>get_bullet()</code> returns the first inactive one, and creates a new one only if none is free.', '<b>Cache node references</b> with @onready.', '<b>Switch off off-screen nodes:</b> VisibleOnScreenNotifier2D and <code>set_physics_process(false)</code>.']} />
          <${Interview} title=${t('An interview with a bullet', 'لقاء مع رصاصة')} lines=${A ? [['إحنا', 'بتموتي لما تخبطي؟'], ['الرصاصة', 'لأ. بستخبى وأستنى دوري. دي الطلقة رقم 40 ليا.'], ['إحنا', 'وليه مش واحدة جديدة؟'], ['الرصاصة', 'الإنشاء والمسح كل مرة شغل على الجهاز، والاستخدام تاني شبه ببلاش.']] : [['We', 'Do you die when you hit?'], ['Bullet', 'No. I hide and wait for my turn. This is my 40th shot.'], ['We', 'Why not a new bullet?'], ['Bullet', 'Creating and freeing each time is work. Reusing me is nearly free.']]} />`, 12),

        page(html`
          <${H2}>${t('Older labs: Unity', 'لابات قديمة: Unity')}</${H2}>
          ${S('Older slides: earlier years did the same lab with other tools. This year\'s labs are Godot.', 'من سلايدز قديمة: السنين اللي فاتت عملت نفس اللاب بأدوات تانية. السنة دي Godot.')}
          <${TB} ltr=${true} cols="1fr 1fr" rows=${[['Unity', 'Godot ‡'], ['Prefab', 'scene instance'], ['Start(), runs once', '_ready()'], ['Update(), every frame', '_process()'], ['Rigidbody2D', 'RigidBody2D'], ['Tag', 'group']]} />
          <${UL} items=${A ? ['صناعة لعبة: Design و Development و Testing و Deployment. والأدوات: برامج تصميم و game engine و code editor.', 'الـ <b>GameObject</b> حاجة في اللعبة، والـ <b>Component</b> جزء بيزودها وظيفة. والـ <b>Rigidbody</b> جاذبية وحركة، والـ <b>Collider</b> تصادم.', 'الـ <b>Prefab</b> قالب بيتكرر: اسحبه من Hierarchy لـ Assets. والـ <b>MonoBehaviour</b> أصل كل script.'] : ['Making a game: design, development, testing, deployment. Tools: designing apps, game engine, code editor.', '<b>GameObject</b>: an object of the game. <b>Component</b>: adds functionality. <b>Rigidbody</b>: gravity, movement. <b>Collider</b>: collisions.', '<b>Prefab</b>: a reusable template; drag it from Hierarchy to Assets. <b>MonoBehaviour</b>: base class of scripts.']} />`, 13),

        page(html`
          <${H2}>${t('Older labs: OpenTK', 'لابات قديمة: OpenTK')}</${H2}>
          ${S('<b>Open Toolkit:</b> C# bindings to OpenGL (Open Graphics Library), which has no official C# support. (older slides)', 'الـ <b>Open Toolkit</b>: بيوصّل <bdi dir="ltr">C#</bdi> بـ OpenGL (Open Graphics Library)، لأنها ملهاش دعم رسمي للغة. (سلايدز قديمة)')}
          <${Code} lines=${['GL.Clear(ColorBufferBit)', 'GL.Begin(Triangles)', 'GL.Color3(...)  GL.Vertex2(x, y)', 'GL.End()', 'SwapBuffers()']} />
          <${UL} items=${A ? ['الشاشة: <code>new GameWindow(500, 500)</code> و Location و Title و <code>Run()</code>.', 'الأحداث بتشترك فيها بـ <code>+=</code>: الـ Load مرة، والـ Resize لما المقاس يتغير، والـ RenderFrame بترسم كل frame، والـ UpdateFrame.', 'في الـ Resize: <code>GL.Viewport</code> مساحة الرسم، و <code>GL.Ortho(0, 500, 0, 500, -1, 1)</code> الإحداثيات.', 'الـ Begin بياخد Triangles أو Quads أو Points. و <code>GL.PointSize(8)</code> قبله بيبين النقطة.', 'كل Vertex2 بياخد <b>آخر Color3 قبله</b>: تلات ألوان يعني مثلث متدرج.'] : ['Window: <code>new GameWindow(500, 500)</code>, Location, Title, <code>Run()</code>.', 'Events, subscribed with <code>+=</code>: Load (once), Resize, RenderFrame (draws every frame), UpdateFrame.', 'Resize: <code>GL.Viewport</code> sets the drawing area, <code>GL.Ortho(0, 500, 0, 500, -1, 1)</code> the coordinates.', 'Begin takes Triangles, Quads or Points; <code>GL.PointSize(8)</code> before it makes a point visible.', 'Each Vertex2 takes the <b>last Color3 before it</b>: three colors give a blended triangle.']} />`, 13),

        page(html`
          <${H3}>${t('More from the older labs', 'كمان من اللابات القديمة')}</${H3}>
          ${S('C# types. Primitive: int, long, short, double, float, decimal, char, bool. Reference: string, arrays. The scan conversion labs (DDA and the others) draw their pixels with the same <b>Points</b> primitive.', 'أنواع البيانات في <bdi dir="ltr">C#</bdi>. الـ primitive: <span class="ltr">int, long, short, double, float, decimal, char, bool</span> والـ reference: الـ string والـ arrays. ولابات الـ scan conversion (زي DDA) بترسم البكسل بنفس الـ <b>Points</b>.')}
          <${Box} kind="watch">${S('Slips on those slides ‡: <code>NWSettings.Title</code> should be <code>Window.Title</code>, and <code>ResizeHandler()</code> needs the two event parameters (object, EventArgs). Draw to the back buffer; <code>SwapBuffers()</code> shows it.', 'غلطات في السلايدز دي ‡: بدل <code>NWSettings.Title</code> اكتب <code>Window.Title</code>، والـ <code>ResizeHandler()</code> ناقصها <bdi dir="ltr">(object, EventArgs)</bdi>. والرسم بيبقى على الـ back buffer، و <code>SwapBuffers()</code> بتعرضه.')}</${Box}>
          <${H3}>${t('The Unity ball game', 'لعبة الكورة في Unity')}</${H3}>
          ${S('Input.GetKey + transform.position moves, transform.Rotate rolls, AddForce jumps only when is_standing_on_floor. Past x = 10 it returns at -9, past -10 at 9.', 'الحركة بـ Input.GetKey و transform.position، واللف بـ transform.Rotate، والنط بـ AddForce لو is_standing_on_floor. بعد <bdi dir="ltr">x = 10</bdi> ترجع عند <bdi dir="ltr">-9</bdi>، وبعد <bdi dir="ltr">-10</bdi> عند 9.')}`, 13),

        page(html`
          <${Bullets} items=${A ? ['كل حاجة node، والـ scene شجرة محفوظة: عدل مرة والكل يتحدث.', 'الـ delta بتخلي السرعة واحدة على أي جهاز.', 'الـ signal: عرّف ووصّل وابعت، ومحدش يعرف حد.', 'الحركة: جاذبية، وبعدها نط لو على الأرض، وبعدها يمين وشمال، وبعدها <code>move_and_slide()</code>.', 'فوق سالب لأن الـ y بيزيد لتحت.', 'من بكسل لخلية: اقسم على 32 وارمي الكسر.', 'الـ parallax: القريب أسرع.', 'العدو في حالة واحدة بس في اللحظة.', 'الـ layer مكاني، والـ mask اللي بشوفه.', 'الحفظ في <code>user://</code> بس.'] : ['Everything is a node; a scene is a saved tree. Edit once, update all.', 'delta makes the speed the same on every machine.', 'Signal: declare, connect, emit. Nobody knows anybody.', 'Movement: gravity, jump if on the floor, left and right, then move_and_slide().', 'Up is negative, because y grows downward.', 'Pixel to cell: divide by 32, drop the fraction.', 'Parallax: closer is faster.', 'An enemy is in exactly one state at a time.', 'Layer: I exist here. Mask: I detect these.', 'Save to user:// only.']} />
          <${Hand}>${t('Now open Godot and press F5.', 'دلوقتي افتح البرنامج ودوس F5.')}</${Hand}>`, 13),

        page(html`
          <div className="hf-end">
            <${H1}>${t('Game on', 'اللعبة اشتغلت')}</${H1}>
            <${P}>${t('That was the practical part. The written exam lives in Lectures 1 to 8.', 'ده كان العملي. أما الامتحان التحريري فمن أول 8 محاضرات.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [9], t: Date.now() } }}>${t('Take the Lecture 9 quiz', 'حل كويز المحاضرة 9')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 9, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 9, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`, 13)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
