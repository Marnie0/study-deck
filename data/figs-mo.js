// Visuals for the Mobile Application Development notes (names 'mo-…'), built on figs.js (window.FIGKIT).
// Every label and caption comes from the course material and the site's notes. build.mjs copies this file to data/; app.js loads it on demand.
(function(){ if (!document.getElementById('fmo-accent')) { const s = document.createElement('style'); s.id = 'fmo-accent'; s.textContent = '[data-fig^="mo-"]{ --fig-k: var(--k-qa); --fig-s: var(--s-qa); }'; document.head.appendChild(s); } })();
/* ── part L1 ── */
// Mobile Application Development visuals, Lecture 1: a request going down the architecture, where each box lives, the build from .java to .apk, Dalvik against ART,
// the weather app's three activities, the broadcast receiver's filter, the content provider as a wrapper, the project folders, and the manifest's launcher lines.
(function () {
  const { useState, useEffect } = React;
  const { html, Cap, calm } = window.FIGKIT;
  const CSS = `
.mov1-w{ max-width:440px; margin:0 auto; color:var(--ink); display:grid; gap:8px; } .mov1-w > *{ min-width:0; }
.mov1-tabs{ display:flex; gap:4px; } .mov1-tabs button, .mov1-keys button{ flex:1 1 auto; min-width:0; font:700 .78rem/1.15 var(--body); min-height:33px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.mov1-tabs button[aria-pressed="true"], .mov1-keys button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; } .mov1-tabs button:disabled, .mov1-keys button:disabled{ opacity:.4; cursor:default; }
.mov1-keys{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:4px; } .mov1-keys.mov1-four{ grid-template-columns:repeat(4, minmax(0,1fr)); }
.mov1-seg{ display:grid; grid-template-columns:84px minmax(0,1fr); gap:6px; align-items:center; font:600 .78rem/1.2 var(--body); }
.mov1-n{ font:600 .78rem/1.2 var(--body); color:var(--graphite); font-variant-numeric:tabular-nums; }
.mov1-st{ display:grid; gap:4px; } .mov1-ly{ border:1.6px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 7px; font:600 .78rem/1.25 var(--body); color:var(--ink); text-align:left; min-width:0; } button.mov1-ly{ cursor:pointer; min-height:36px; } button.mov1-ly:disabled{ cursor:default; }
.mov1-ly > b{ display:block; font-weight:800; } .mov1-ly > span{ display:block; color:var(--graphite); } .mov1-ly.mov1-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); } .mov1-ly.mov1-on > span{ color:var(--ink); font-weight:700; } .mov1-ly.mov1-ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .mov1-ly.mov1-no{ border-color:var(--pen); box-shadow:0 0 0 1.5px var(--pen); }
.mov1-two{ display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr); gap:4px; } .mov1-two > *{ min-width:0; } .mov1-hw{ border:1.6px dashed var(--graphite); border-radius:8px; padding:4px 7px; font:700 .78rem/1.25 var(--body); text-align:center; } .mov1-hw.mov1-on{ border-style:solid; border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); }
.mov1-chip{ border:2px solid var(--fig-k); border-radius:9px; background:var(--paper); padding:7px 9px; font:800 .95rem/1.15 var(--body); display:flex; justify-content:space-between; align-items:center; gap:8px; } .mov1-chip small{ font:600 .78rem/1.2 var(--body); color:var(--graphite); }
.mov1-row{ display:flex; gap:4px; justify-content:center; min-height:29px; align-items:center; } .mov1-f{ border:1.6px solid var(--graphite); border-radius:6px; background:var(--paper); padding:5px 3px; font:700 .75rem/1.15 var(--mono); white-space:nowrap; } .mov1-f.mov1-big{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); } .mov1-row.mov1-off{ opacity:.22; }
.mov1-ar{ display:flex; justify-content:center; gap:6px; font:700 .78rem/1.2 var(--body); color:var(--graphite); } .mov1-ar.mov1-on{ color:var(--fig-k); } .mov1-ar.mov1-off{ opacity:.35; }
.mov1-card{ border:1.6px solid var(--line); border-radius:9px; background:var(--paper); padding:8px; font:600 .8rem/1.35 var(--body); min-width:0; } .mov1-card > b{ display:block; font-weight:800; } .mov1-card strong{ display:block; font:800 2rem/1.15 var(--body); color:var(--fig-k); font-variant-numeric:tabular-nums; } .mov1-card.mov1-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 16%, var(--paper)); }
.mov1-pair{ display:grid; grid-template-columns:minmax(0,1fr) 116px; gap:8px; align-items:stretch; }
.mov1-ph{ box-sizing:border-box; width:116px; height:206px; border:3px solid var(--graphite); border-radius:16px; background:var(--paper); display:grid; grid-template-rows:12px minmax(0,1fr) 14px; overflow:hidden; font:600 .75rem/1.25 var(--body); }
.mov1-ph > i{ display:block; width:32px; height:4px; border-radius:9px; background:var(--graphite); place-self:center; opacity:.8; } .mov1-app{ display:grid; grid-template-rows:auto minmax(0,1fr); min-height:0; } .mov1-app > b{ background:var(--fig-s); color:#fff; padding:5px 6px; font:700 .75rem/1.2 var(--body); white-space:nowrap; overflow:hidden; } .mov1-app > div{ padding:6px; display:grid; gap:5px; align-content:start; min-height:0; }
.mov1-app button{ font:700 .75rem/1.15 var(--body); min-height:30px; border-radius:7px; border:1.5px solid var(--fig-k); background:var(--paper); color:var(--ink); cursor:pointer; padding:3px; } .mov1-app strong{ font:800 1.35rem/1.1 var(--body); }
.mov1-side{ display:grid; gap:6px; align-content:start; font:600 .8rem/1.3 var(--body); } .mov1-side > div{ border:1.6px solid var(--line); border-radius:8px; background:var(--paper); padding:6px 8px; } .mov1-side > div.mov1-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 18%, var(--paper)); font-weight:800; } .mov1-side small{ display:block; font:600 .75rem/1.25 var(--body); color:var(--graphite); }
.mov1-dot{ display:inline-block; width:11px; height:11px; border-radius:50%; margin-right:5px; vertical-align:-1px; border:1.5px solid var(--graphite); }
.mov1-tree{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 5px; font:600 .75rem/1.28 var(--body); min-width:0; } .mov1-tree > div{ white-space:nowrap; border-radius:4px; padding:0 3px; color:var(--graphite); } .mov1-tree > div.mov1-file{ color:var(--ink); } .mov1-tree > div.mov1-on{ background:var(--fig-s); color:#fff; font-weight:700; }
.mov1-code{ font:500 .75rem/1.42 var(--mono); font-variant-ligatures:none; background:var(--paper); border:1.5px solid var(--line); border-radius:8px; padding:5px 0; white-space:pre; overflow:hidden; } .mov1-code > div{ padding:0 5px; border-left:4px solid transparent; } .mov1-code > div.mov1-on{ background:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); border-color:var(--fig-k); font-weight:700; } .mov1-code > div.mov1-off{ opacity:.4; text-decoration:line-through; }
.mov1-home{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:4px; border:2px solid var(--graphite); border-radius:10px; background:var(--paper-2); padding:6px 4px; font:600 .75rem/1.2 var(--body); text-align:center; } .mov1-home span{ display:grid; justify-items:center; gap:3px; } .mov1-home i{ width:25px; height:25px; border-radius:8px; background:var(--line); } .mov1-home span.mov1-on i{ background:var(--fig-s); } .mov1-home span.mov1-off i{ background:none; border:1.6px dashed var(--pen); box-sizing:border-box; }
.mov1-ver{ border-radius:8px; border:2px solid var(--line); background:var(--paper); padding:5px 8px; font:700 .8rem/1.3 var(--body); } .mov1-ver.mov1-ok{ border-color:var(--ok); } .mov1-ver.mov1-no{ border-color:var(--pen); }
`;
  if (!document.getElementById('mov1-css')) { const s = document.createElement('style'); s.id = 'mov1-css'; s.textContent = CSS; document.head.appendChild(s); }
  const cx = (...a) => a.filter(Boolean).join(' ');
  const Tabs = ({ list, i, set, label }) => html`<div className="mov1-tabs" role="group" aria-label=${label}>${list.map((x, j) => html`<button key=${j} aria-pressed=${String(i === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Seg = p => html`<div className="mov1-seg"><span>${p.label}</span><${Tabs} ...${p} /></div>`;
  const Ver = ({ ok, t }) => html`<div className=${cx('mov1-ver', ok ? 'mov1-ok' : 'mov1-no')}>${ok ? '✓ ' : '✗ '}${t}</div>`;
  const Frame = ({ en, ar, showAr, bar, children }) => html`<figure className="fig"><div className="fig-stage"><div className="mov1-w" dir="ltr">${children}</div></div><${Cap} en=${en} ar=${ar} showAr=${showAr} />${bar}</figure>`;
  function useRun(n, ms = 2600) {
    const [i, setI] = useState(calm() ? n - 1 : 0), [play, setPlay] = useState(!calm());
    useEffect(() => { if (!play) return; if (i >= n - 1) { setPlay(false); return; } const t = setTimeout(() => setI(i + 1), ms); return () => clearTimeout(t); }, [i, play, n]);
    return [i, { go: k => { setPlay(false); setI(k); }, replay: () => { setI(0); setPlay(!calm()); } }];
  }
  const RunBar = ({ n, i, ctl }) => html`<div className="fig-bar"><span className="mov1-n">Step ${i + 1} / ${n}</span><span className="grow"></span>
    <button className="fig-btn" onClick=${() => ctl.go(Math.max(0, i - 1))} disabled=${i === 0} aria-label="Previous step">‹ Back</button>
    <button className="fig-btn" onClick=${() => ctl.go(Math.min(n - 1, i + 1))} disabled=${i === n - 1} aria-label="Next step">Next ›</button>
    <button className="fig-btn" onClick=${ctl.replay}>↻ Replay</button></div>`;

  /* ── section 4: the figure of the slide as data. Everything below looks boxes up here ── */
  const SECS = [
    { t: 'Applications', layer: 1, b: ['Home', 'Dialer', 'SMS/MMS', 'Browser', 'Camera', 'Contacts', 'Calendar', 'Media Player'] },
    { t: 'Application Framework', layer: 2, b: ['Activity Manager', 'Window Manager', 'Content Providers', 'View System', 'Notification Manager', 'Package Manager', 'Telephony Manager', 'Resource Manager', 'Location Manager'] },
    { t: 'Libraries', layer: 3, b: ['Surface Manager', 'Media Framework', 'SQLite', 'OpenGL ES', 'FreeType', 'WebKit', 'SGL', 'SSL', 'Libc'] },
    { t: 'Android Runtime', layer: 3, b: ['Core Libraries', 'Dalvik Virtual Machine'] },
    { t: 'Linux Kernel', layer: 4, b: ['Display Driver', 'Camera Driver', 'Bluetooth Driver', 'WiFi Driver', 'Audio Drivers', 'Power Management'] }];
  const secOf = b => SECS.findIndex(s => s.b.includes(b));

  /* a request going down: [application, framework, library, kernel], then the hardware ── a simplified route, ours */
  const TRIPS = [
    { t: 'Web page', r: ['Browser', 'View System', 'WebKit', 'WiFi Driver'], hw: 'WiFi chip', lib: ['<b>WebKit</b> is the browser engine: it understands the page.', 'هنا <b>WebKit</b> هو محرك الـ browser: بيفهم الصفحة.'] },
    { t: 'Video', r: ['Media Player', 'View System', 'Media Framework', 'Audio Drivers'], hw: 'Speaker', lib: ['<b>Media Framework</b> plays audio and video.', 'هنا <b>Media Framework</b> بيشغل الصوت والفيديو.'] },
    { t: 'Photo', r: ['Camera', 'View System', 'Surface Manager', 'Camera Driver'], hw: 'Camera', lib: ['<b>Surface Manager</b> puts the preview on the display ‡.', 'هنا <b>Surface Manager</b> بيحط المعاينة على الشاشة ‡.'] }];
  function Trip({ ar }) {
    const [k, setK] = useState(0), [i, ctl] = useRun(5), T = TRIPS[k], on = j => i === j;
    const C = [
      [`The user touches <b>${T.r[0]}</b>. It is an app, so it is in the top layer. Its code runs in its own <b>Dalvik VM</b>.`, `المستخدم فتح <b>${T.r[0]}</b>. ده برنامج، فمكانه أعلى طبقة. والكود بتاعه شغال في <b>Dalvik VM</b> خاصة بيه.`],
      [`The app does not start from zero: it uses ready Java classes such as <b>${T.r[1]}</b>.`, `البرنامج مش بيبدأ من الصفر: بيستخدم Java classes جاهزة زي <b>${T.r[1]}</b>.`],
      T.lib,
      [`Only the kernel holds the drivers. Here: <b>${T.r[3]}</b>.`, `الـ kernel بس هو اللي عنده الـ drivers. وهنا: <b>${T.r[3]}</b>.`],
      ['The <b>Linux kernel is the layer that directly interacts with the hardware</b>. (Simplified route, ours ‡)', 'الـ <b>Linux kernel هو اللي بيكلم الـ hardware مباشرة</b>. (طريق مبسط من عندنا ‡)']][i];
    const Ly = ({ s, n, b, lit }) => html`<div className=${cx('mov1-ly', lit && 'mov1-on')}><b>${n}. ${SECS[s].t}</b><span>${b}</span></div>`;
    return html`<${Frame} showAr=${ar} en=${C[0]} ar=${C[1]} bar=${html`<${RunBar} n=${5} i=${i} ctl=${ctl} />`}>
      <${Tabs} label="What the user does" list=${TRIPS.map(x => x.t)} i=${k} set=${x => { setK(x); ctl.replay(); }} />
      <div className="mov1-st"><${Ly} s=${0} n=${1} b=${T.r[0]} lit=${on(0)} /><${Ly} s=${1} n=${2} b=${T.r[1]} lit=${on(1)} />
        <div className="mov1-two"><${Ly} s=${2} n=${3} b=${T.r[2]} lit=${on(2)} /><${Ly} s=${3} n=${3} b="Dalvik VM" lit=${on(0)} /></div>
        <${Ly} s=${4} n=${4} b=${T.r[3]} lit=${on(3)} /><div className=${cx('mov1-hw', on(4) && 'mov1-on')}>Hardware: ${T.hw}</div></div></${Frame}>`;
  }

  /* where does this box live? the answer is looked up in SECS */
  const ASK = ['SQLite', 'Resource Manager', 'Camera Driver', 'Dalvik Virtual Machine', 'Dialer', 'WebKit', 'Power Management', 'Activity Manager', 'Core Libraries', 'SSL', 'Calendar', 'View System'];
  const WHYP = [['an app that the user opens', 'برنامج بيفتحه المستخدم'], ['a ready service for the developer, in Java classes', 'خدمة جاهزة للمبرمج على شكل Java classes'], ['one of the C/C++ libraries of the system', 'مكتبة من مكتبات النظام المكتوبة بـ <bdi dir="ltr">C/C++</bdi>'], ['one of the two parts of the runtime', 'واحدة من الحاجتين اللي جوه الـ runtime'], ['it deals with the device itself', 'بتتعامل مع الجهاز نفسه']];
  function Place({ ar }) {
    const [q, setQ] = useState(0), [p, setP] = useState(null), [ok, setOk] = useState(0), end = q >= ASK.length, b = ASK[Math.min(q, ASK.length - 1)], a = secOf(b);
    const pick = j => { if (p != null || end) return; setP(j); if (j === a) setOk(ok + 1); };
    const T = end ? [`<b>${ok} of ${ASK.length}.</b> Count again: five sections, but Libraries and Runtime share layer 3, so <b>four layers</b>.`, `النتيجة: <bdi dir="ltr"><b>${ok} / ${ASK.length}</b></bdi>. عد تاني: خمس أقسام، بس الـ Libraries والـ Runtime في طبقة 3 مع بعض، فهم <b>أربع طبقات</b>.`]
      : p == null ? ['Tap the section where this box lives.', 'اضغط على القسم اللي الـ box ده ساكن فيه.']
      : [`${p === a ? '<b>Right.</b>' : `<b>No.</b> It is in ${SECS[a].t}.`} ${b}: ${WHYP[a][0]}.`, `${p === a ? '<b>صح.</b>' : `<b>لأ.</b> مكانه ${SECS[a].t}.`} السبب: ${WHYP[a][1]}.`];
    const B = ({ j }) => html`<button className=${cx('mov1-ly', p != null && j === a && 'mov1-ok', p === j && j !== a && 'mov1-no')} disabled=${p != null || end} onClick=${() => pick(j)}><b>${SECS[j].t}</b><span>layer ${SECS[j].layer}</span></button>`;
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]}>
      <div className="mov1-chip"><span>${end ? 'Finished' : b}</span><small>${Math.min(q + 1, ASK.length)} / ${ASK.length}, right: ${ok}</small></div>
      <div className="mov1-st"><${B} j=${0} /><${B} j=${1} /><div className="mov1-two"><${B} j=${2} /><${B} j=${3} /></div><${B} j=${4} /></div>
      <div className="mov1-tabs"><button disabled=${p == null || end} onClick=${() => { setQ(q + 1); setP(null); }}>Next box ›</button><button onClick=${() => { setQ(0); setP(null); setOk(0); }}>↻ Reset</button></div></${Frame}>`;
  }

  /* ── section 2: from .java to a running app. n source files, one class each ── */
  const JV = ['Main', 'Shop', 'Cart'];
  const build = n => { const java = JV.slice(0, n).map(x => x + '.java'), cls = java.map(x => x.replace('.java', '.class')); return { java, cls, dex: cls.length ? ['classes.dex'] : [], apk: ['app.apk'] }; };
  function Build({ ar }) {
    const [n, setN] = useState(3), [i, ctl] = useRun(5), b = build(n);
    const C = [
      [`You write <b>${n} Java source ${n === 1 ? 'file' : 'files'}</b> (one class in each).`, `كتبت <b>ملفات Java</b> عددها <bdi dir="ltr">${n}</bdi>، وفي كل ملف class واحدة.`],
      [`<b>javac</b>, the Java compiler, gives Java byte code: <b>${b.cls.length}</b> .class.`, `الـ Java compiler اسمه <b>javac</b>، وطلع Java byte code: عدد ملفات الـ class هو <bdi dir="ltr"><b>${b.cls.length}</b></bdi>.`],
      [`The <b>Dex compiler</b> converts ${n === 1 ? 'it' : 'them all'} into <b>${b.dex.length} .dex file</b>: Dalvik byte code. Change the number above: it is always one.`, `الـ <b>Dex compiler</b> حولهم لـ <b>ملف dex واحد</b>: Dalvik byte code. غير العدد فوق وهتلاقيه دايما واحد.`],
      ['<b>aapt</b> packages the .dex and the resources into one <b>.apk</b>.', 'أداة <b>aapt</b> بتغلف الـ dex ومعاه الـ resources في ملف <b>apk</b> واحد.'],
      ['The APK is installed on the phone, and the <b>Dalvik VM</b> runs the .dex. The IDE does all of these steps for you.', 'الـ APK بينزل على الموبايل، والـ <b>Dalvik VM</b> بتشغل الـ dex. والـ IDE بيعمل كل الخطوات دي بدالك.']][i];
    const Row = ({ at, list, big }) => html`<div className=${cx('mov1-row', i < at && 'mov1-off')}>${list.map(x => html`<span key=${x} className=${cx('mov1-f', big && 'mov1-big')}>${x}</span>`)}</div>`;
    const Ar = ({ at, t }) => html`<div className=${cx('mov1-ar', i === at ? 'mov1-on' : i < at && 'mov1-off')}><span>↓</span><span>${t}</span></div>`;
    return html`<${Frame} showAr=${ar} en=${C[0]} ar=${C[1]} bar=${html`<${RunBar} n=${5} i=${i} ctl=${ctl} />`}>
      <${Seg} label="Source files" list=${['1', '2', '3']} i=${n - 1} set=${j => setN(j + 1)} />
      <div><${Row} at=${0} list=${b.java} /><${Ar} at=${1} t="javac" /><${Row} at=${1} list=${b.cls} /><${Ar} at=${2} t="Dex compiler (dx)" /><${Row} at=${2} list=${b.dex} big=${true} />
        <${Ar} at=${3} t="aapt, with the resources" /><${Row} at=${3} list=${b.apk} big=${true} /><${Ar} at=${4} t="install, then run" /><${Row} at=${4} list=${['Dalvik VM']} /></div></${Frame}>`;
  }

  /* Dalvik converts at every launch, ART once at installation (older slides) */
  const conv = ops => ops.reduce((s, o) => o === 'i' ? { in: true, d: 0, a: 1, l: 0 } : { in: true, d: s.d + 1, a: s.a, l: s.l + 1 }, { in: false, d: 0, a: 0, l: 0 });
  function DvmArt({ ar }) {
    const [ops, setOps] = useState([]), s = conv(ops), last = ops[ops.length - 1];
    const T = !last ? ['Install the app, then launch it a few times. Watch who converts the bytecode.', 'سطب البرنامج، وبعدها افتحه كذا مرة. وبص مين بيحول الـ bytecode.']
      : last === 'i' ? ['Installed. <b>ART</b> converted the bytecode now, once. Dalvik has done nothing yet.', 'اتسطب. الـ <b>ART</b> حول الـ bytecode دلوقتي مرة واحدة. و Dalvik لسه معملش حاجة.']
      : [`Launch ${s.l}: Dalvik converted <b>again</b>. ART used what it had ready, so the CPU works less.`, `الفتحة رقم <bdi dir="ltr">${s.l}</bdi>: الـ Dalvik حول <b>تاني</b>. والـ ART استخدم الجاهز، فشغل الـ CPU أقل.`];
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]}>
      <div className="mov1-n">Launches: ${s.l}. Conversions so far:</div>
      <div className="mov1-two"><div className=${cx('mov1-card', last === 'l' && 'mov1-on')}><b>Dalvik (DVM)</b><strong>${s.d}</strong>every launch</div><div className=${cx('mov1-card', last === 'i' && 'mov1-on')}><b>ART</b><strong>${s.a}</strong>once, when installed</div></div>
      <div className="mov1-keys"><button disabled=${s.in} onClick=${() => setOps(['i'])}>Install</button><button disabled=${!s.in || s.l > 8} onClick=${() => setOps(ops.concat('l'))}>Launch</button><button onClick=${() => setOps([])}>↻ Reset</button></div>
      <div className="mov1-ver">From Lollipop on: ART. Exam answer: Dalvik.</div></${Frame}>`;
  }

  /* ── section 6: the weather app, three GUIs = three activities ── */
  const DAYS = ['Tomorrow', 'Day 3', 'Day 4'];
  const Phone = ({ title, children }) => html`<div className="mov1-ph"><i></i><div className="mov1-app"><b>${title}</b><div>${children}</div></div><i></i></div>`;
  function Weather({ ar }) {
    const [a, setA] = useState(1), [d, setD] = useState(null), [it, setIt] = useState('');
    const go = (n, day, data) => { setA(n); if (day !== undefined) setD(day); setIt(data); };
    const T = a === 1 ? ['<b>Activity1</b> is <b>main</b>: it runs first when the app is launched. Press Forecast.', 'الـ <b>Activity1</b> هي الـ <b>main</b>: بتشتغل الأول لما البرنامج يفتح. اضغط Forecast.']
      : a === 2 ? ['A new screen means a new activity. <b>Activity2</b> shows the days. Press one.', 'شاشة جديدة يعني activity جديدة. الـ <b>Activity2</b> فيها الأيام. اضغط على يوم.']
      : [`The intent carried the day, so <b>Activity3</b> knows it must show ${DAYS[d]}.`, `الـ intent شال معاه اليوم، فالـ <b>Activity3</b> عرفت إنها هتعرض ${DAYS[d]}.`];
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]}>
      <div className="mov1-pair"><div className="mov1-side">${[1, 2, 3].map(n => html`<div key=${n} className=${a === n ? 'mov1-on' : ''}>Activity${n}<small>${['the weather now', 'the list of days', 'details of a day'][n - 1]}</small></div>`)}<div>${it ? 'Intent' : 'No intent yet'}<small>${it || 'started by the launcher'}</small></div></div>
        <${Phone} title=${'Activity' + a}>${a === 1 ? html`<strong>69°</strong><span>Sunny</span><button onClick=${() => go(2, null, 'opens Activity2')}>Forecast</button>` : a === 2 ? DAYS.map((x, j) => html`<button key=${x} onClick=${() => go(3, j, 'data: ' + x)}>${x}</button>`) : html`<span>Details of</span><strong style=${{ fontSize: '1rem' }}>${DAYS[d]}</strong>`}</${Phone}></div>
      <div className="mov1-tabs"><button disabled=${a === 1} onClick=${() => go(1, null, '')}>↻ Start again</button></div></${Frame}>`;
  }

  /* ── section 7: the receiver's filter ── */
  const SIG = [['YELLOW', '#facc15'], ['ORANGE', '#f97316'], ['BLUE', '#3b82f6']];
  const Dot = ({ c }) => html`<i className="mov1-dot" style=${{ background: SIG[c][1] }}></i>`;
  function Receiver({ ar }) {
    const [f, setF] = useState(1), [log, setLog] = useState([]), last = log[log.length - 1], hits = log.filter(x => x.ok).length;
    const send = c => setLog(log.concat({ c, ok: c === f }).slice(-20));
    const T = !last ? [`The receiver registered with the filter <b>${SIG[f][0]}</b>. Send signals to it.`, `الـ receiver سجل نفسه بـ filter اسمه <b>${SIG[f][0]}</b>. ابعتله إشارات.`]
      : last.ok ? [`${SIG[last.c][0]} <b>matches the key</b>: the receiver is activated and a method of the activity runs.`, `الإشارة ${SIG[last.c][0]} <b>ماشية مع المفتاح</b>: الـ receiver صحي، و method في الـ activity اشتغلت.`]
      : [`${SIG[last.c][0]} does not match, so it is <b>ignored</b>. No error, nothing happens.`, `الإشارة ${SIG[last.c][0]} مش ماشية مع المفتاح، <b>فاتجاهلها</b>. مفيش error ومفيش حاجة حصلت.`];
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]}>
      <div className="mov1-n">1. Background services send a signal:</div>
      <div className="mov1-keys">${SIG.map((x, c) => html`<button key=${c} onClick=${() => send(c)}><${Dot} c=${c} />${x[0]}</button>`)}</div>
      <div className="mov1-n">2. The receiver listens for one key (no UI):</div>
      <${Tabs} label="Filter" list=${SIG.map(x => x[0])} i=${f} set=${c => { setF(c); setLog([]); }} />
      ${last ? html`<${Ver} ok=${last.ok} t=${last.ok ? 'Match: activated' : 'No match: ignored'} />` : html`<div className="mov1-ver">Waiting for ${SIG[f][0]}</div>`}
      <div className="mov1-n">3. The foreground activity:</div>
      <div className=${cx('mov1-card', last && last.ok && 'mov1-on')}><b>Work after ${/^[AEIOU]/.test(SIG[f][0]) ? 'an' : 'a'} ${SIG[f][0]} message</b>ran ${hits} of ${log.length} signals</div></${Frame}>`;
  }

  /* ── section 7: the content provider hides the physical data ── */
  const ROWS = ['Ali', 'Mona', 'Omar'];
  const OPS = {
    query: { t: 'query()', does: 'retrieve', run: r => r, out: r => r.length + ' names returned' },
    insert: { t: 'insert()', does: 'insert', run: r => r.concat('Sara'), can: r => !r.includes('Sara'), out: () => 'Sara added' },
    update: { t: 'update()', does: 'update', run: r => r.map(x => x === 'Mona' ? 'Mona K.' : x), can: r => r.includes('Mona'), out: () => 'Mona is now Mona K.' },
    del: { t: 'delete()', does: 'delete', run: r => r.filter(x => x !== 'Ali'), can: r => r.includes('Ali'), out: () => 'Ali deleted' } };
  function Provider({ ar }) {
    const [r, setR] = useState(ROWS), [op, setOp] = useState(''), [sto, setSto] = useState(0), [out, setOut] = useState('');
    const T = !op ? ['Another app needs the contacts. It cannot touch them directly: it calls one of four methods.', 'برنامج تاني محتاج الأسماء. مش بيوصلها بنفسه: بينادي واحدة من أربع methods.']
      : op === 'sto' ? ['The storage changed, and <b>the four calls did not</b>. The wrapper hides the actual physical data ‡.', 'مكان التخزين اتغير، <b>والأربع نداءات زي ما هم</b>. الغلاف بيخبي البيانات الحقيقية ‡.']
      : [`<b>${OPS[op].does}</b> is done by the provider, not by the app that asked.`, `عملية <b>${OPS[op].does}</b> عملها الـ provider، مش البرنامج اللي طلب.`];
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]}>
      <div className="mov1-n">Another app calls:</div>
      <div className="mov1-keys mov1-four">${Object.keys(OPS).map(k => html`<button key=${k} aria-pressed=${String(op === k)} disabled=${!!OPS[k].can && !OPS[k].can(r)} onClick=${() => { const nr = OPS[k].run(r); setR(nr); setOut(OPS[k].out(nr)); setOp(k); }}>${OPS[k].t}</button>`)}</div>
      <div className="mov1-ver">Answer: ${out || 'nothing asked yet'}</div>
      <div className="mov1-card mov1-on"><b>Content provider (the wrapper)</b>
        <div className="mov1-ver" style=${{ marginTop: '6px', fontWeight: 600 }}>Hidden inside, ${sto ? 'in a file' : 'in a SQLite table'}:<br/>${r.join(', ')}</div></div>
      <${Seg} label="Stored in" list=${['SQLite', 'A file']} i=${sto} set=${j => { setSto(j); setOp('sto'); }} />
      <div className="mov1-tabs"><button onClick=${() => { setR(ROWS); setOp(''); setOut(''); setSto(0); }}>↻ Reset</button></div></${Frame}>`;
  }

  /* ── section 9: change something, see which file it is in ── */
  const TREE = [['manifests', 0], ['AndroidManifest.xml', 1, 'f'], ['java', 0], ['MainActivity.java', 1, 'f'], ['res', 0], ['drawable', 1], ['photo.png', 2, 'f'], ['layout', 1], ['activity_main.xml', 2, 'f'], ['mipmap', 1], ['ic_launcher', 2, 'f'], ['values', 1], ['strings.xml', 2, 'f'], ['colors.xml', 2, 'f']];
  const CH = [
    { t: 'Text', f: 'strings.xml', en: 'All the text values are in <b>res/values/strings.xml</b>. Translate the app by replacing this file.', ar: 'كل النصوص في <b><bdi dir="ltr">res/values/strings.xml</bdi></b>. ولو هتترجم البرنامج غير الملف ده بس.' },
    { t: 'Color', f: 'colors.xml', en: 'Colors are simple values too: <b>res/values/colors.xml</b>.', ar: 'الألوان كمان قيم بسيطة: <b><bdi dir="ltr">res/values/colors.xml</bdi></b>.' },
    { t: 'Image', f: 'photo.png', en: 'Images go to <b>res/drawable</b>, except the launcher icon.', ar: 'الصور في <b><bdi dir="ltr">res/drawable</bdi></b>، ما عدا أيقونة البرنامج.' },
    { t: 'App icon', f: 'ic_launcher', en: 'The launcher icon is in <b>res/mipmap</b>, in several densities.', ar: 'أيقونة البرنامج في <b><bdi dir="ltr">res/mipmap</bdi></b> وبكذا كثافة.' },
    { t: 'Layout', f: 'activity_main.xml', en: 'How the screen looks is XML: <b>res/layout/activity_main.xml</b>. Here the button moved up.', ar: 'شكل الشاشة ملف XML: <b><bdi dir="ltr">res/layout/activity_main.xml</bdi></b>. وهنا الزرار طلع فوق.' },
    { t: 'Action', f: 'MainActivity.java', en: 'What the app <b>does</b> is Java code, in the <b>java</b> folder (old name: src). Now the button answers.', ar: 'البرنامج <b>بيعمل إيه</b> ده كود Java، في فولدر <b>java</b> (اسمه القديم src). دلوقتي الزرار بيرد.' }];
  const place = f => { const j = TREE.findIndex(x => x[0] === f), p = [f]; let d = TREE[j][1]; for (let k = j; k >= 0 && d > 0; k--) if (TREE[k][1] < d) { p.unshift(TREE[k][0]); d = TREE[k][1]; } return p.join('/'); };
  function Project({ ar }) {
    const [on, setOn] = useState([]), [l, setL] = useState(null), h = j => on.includes(j), C = l == null ? { en: 'Change one thing in the app and see which file you must open.', ar: 'غير حاجة في البرنامج، وشوف هتفتح أنهي ملف.' } : CH[l];
    const btn = html`<span key="b" style=${{ border: '1.5px solid var(--graphite)', borderRadius: '7px', padding: '4px 3px', textAlign: 'center' }}>${h(5) ? 'Thank you!' : 'Press'}</span>`;
    const img = html`<span key="i" style=${{ display: 'grid', placeItems: 'center', height: '42px', borderRadius: '7px', background: 'var(--line)' }}>${h(2) ? 'new photo' : 'photo'}</span>`;
    return html`<${Frame} showAr=${ar} en=${C.en} ar=${C.ar}>
      <div className="mov1-keys">${CH.map((x, j) => html`<button key=${j} aria-pressed=${String(h(j))} onClick=${() => { setOn(h(j) ? on.filter(y => y !== j) : on.concat(j)); setL(j); }}>${x.t}</button>`)}</div>
      <div className="mov1-pair"><div className="mov1-tree">${TREE.map(([t, d, f], j) => html`<div key=${j} className=${cx(f && 'mov1-file', l != null && CH[l].f === t && 'mov1-on')} style=${{ marginLeft: d * 9 + 'px' }}>${f ? '' : '▾ '}${t}</div>`)}</div>
        <div className="mov1-ph"><i></i><div className="mov1-app" style=${{ gridTemplateRows: 'auto minmax(0,1fr) auto' }}><b style=${h(1) ? { background: 'var(--graphite)', color: 'var(--paper)' } : {}}>${h(0) ? 'My Shop' : 'HelloWorld'}</b><div>${h(4) ? [btn, img] : [img, btn]}</div>
          <span style=${{ display: 'flex', gap: '6px', alignItems: 'center', padding: '5px 6px', borderTop: '1px solid var(--line)' }}><i style=${{ width: '22px', height: '22px', borderRadius: h(3) ? '50%' : '6px', background: 'var(--fig-s)' }}></i>app icon</span></div><i></i></div></div></${Frame}>`;
  }

  /* ── section 11: three lines of the manifest and what they give ── */
  const MF = [['<manifest package="…helloworld">'], [' <uses-permission …INTERNET />', 2], [' <application …>'], ['  <activity name=".MainActivity">'], ['   <intent-filter>'], ['    <action …MAIN />', 0], ['    <category …LAUNCHER />', 1], ['   </intent-filter>'], ['  </activity>'], [' </application> </manifest>']];
  const effect = on => ({ icon: on[0] && on[1], net: on[2] });
  function Manifest({ ar }) {
    const [on, setOn] = useState([true, true, true]), [l, setL] = useState(null), e = effect(on);
    const T = l == null ? ['Remove a line and see what the system does with the app.', 'شيل سطر وشوف النظام هيعمل إيه مع البرنامج.']
      : l === 2 ? (on[2] ? ['The permission is declared, so the app may use the Internet.', 'الـ permission مكتوبة، فالبرنامج يقدر يستخدم الإنترنت.'] : ['Not declared: the app cannot reach this protected part. The icon is not affected.', 'مش مكتوبة: البرنامج مش هيقدر يوصل للجزء المحمي ده. والأيقونة ملهاش دعوة.'])
      : e.icon ? ['<b>MAIN</b>: this activity is the entry point. <b>LAUNCHER</b>: it opens from the launcher icon. Both are there.', 'معنى <b>MAIN</b>: دي نقطة البداية. ومعنى <b>LAUNCHER</b>: بتفتح من الأيقونة. والاتنين موجودين.']
      : ['If <b>either</b> MAIN or LAUNCHER is missing, the icon does not appear in the list of apps.', 'لو <b>أي واحدة</b> من MAIN و LAUNCHER ناقصة، الأيقونة مش هتظهر في قايمة البرامج.'];
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]}>
      <div className="mov1-keys">${['MAIN', 'LAUNCHER', 'INTERNET'].map((x, j) => html`<button key=${x} aria-pressed=${String(on[j])} onClick=${() => { setOn(on.map((y, k) => k === j ? !y : y)); setL(j); }}>${x}</button>`)}</div>
      <div className="mov1-code">${MF.map(([t, k], j) => html`<div key=${j} className=${k == null ? '' : on[k] ? 'mov1-on' : 'mov1-off'}>${t}</div>`)}</div>
      <div className="mov1-home"><span><i></i>Phone</span><span className=${e.icon ? 'mov1-on' : 'mov1-off'}><i></i>${e.icon ? 'HelloWorld' : 'no icon'}</span><span><i></i>Music</span></div>
      <${Ver} ok=${e.net} t=${e.net ? 'Internet: allowed' : 'Internet: not allowed'} /></${Frame}>`;
  }

  window.MOFIG1 = { SECS, secOf, ASK, TRIPS, build, conv, OPS, ROWS, CH, place, effect };   // read only by the check script
  window.FIGS = Object.assign(window.FIGS || {}, { 'mo-1-trip': Trip, 'mo-1-place': Place, 'mo-1-build': Build, 'mo-1-dvmart': DvmArt, 'mo-1-weather': Weather, 'mo-1-receiver': Receiver, 'mo-1-provider': Provider, 'mo-1-project': Project, 'mo-1-manifest': Manifest });
})();

/* ── part L2 ── */
// Mobile Application Development visuals, Lecture 2: the lifecycle simulator (every callback order is the shortest path in a state machine), the relation figure,
// saving before a kill, the Bundle and a rotation, running / paused / stopped, the three lifetimes, the manifest, the activity stack, and R.java.
(function () {
  const { useState, useEffect } = React;
  const { html, Cap, calm } = window.FIGKIT;
  const CSS = `
.mov2-w{ max-width:440px; margin:0 auto; color:var(--ink); display:grid; gap:8px; } .mov2-w > *{ min-width:0; }
.mov2-tabs{ display:flex; gap:4px; } .mov2-tabs button, .mov2-keys button{ flex:1 1 auto; min-width:0; font:700 .78rem/1.15 var(--body); min-height:33px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.mov2-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; } .mov2-tabs button:disabled, .mov2-keys button:disabled{ opacity:.4; cursor:default; }
.mov2-keys{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:4px; } .mov2-keys button:not(:disabled):hover{ border-color:var(--fig-k); } .mov2-keys button.mov2-kill{ border-color:var(--pen); color:var(--pen); } .mov2-keys.mov2-four{ grid-template-columns:repeat(4, minmax(0,1fr)); }
.mov2-seg{ display:grid; grid-template-columns:84px minmax(0,1fr); gap:6px; align-items:center; font:600 .78rem/1.2 var(--body); }
.mov2-n{ font:600 .78rem/1 var(--body); color:var(--graphite); font-variant-numeric:tabular-nums; }
.mov2-pair{ display:grid; grid-template-columns:112px minmax(0,1fr); gap:9px; align-items:stretch; }
.mov2-ph{ box-sizing:border-box; width:112px; height:188px; border:3px solid var(--graphite); border-radius:16px; background:var(--paper); display:grid; grid-template-rows:13px minmax(0,1fr) 15px; overflow:hidden; font:600 .75rem/1.25 var(--body); }
.mov2-ph > .mov2-top{ display:grid; place-items:center; } .mov2-top i{ width:26px; height:4px; border-radius:9px; background:var(--graphite); } .mov2-ph > .mov2-nav{ display:grid; place-items:center; border-top:1px solid var(--line); } .mov2-nav i{ width:34px; height:4px; border-radius:9px; background:var(--graphite); opacity:.6; }
.mov2-scr{ position:relative; overflow:hidden; display:grid; } .mov2-app{ display:grid; grid-template-rows:24px minmax(0,1fr); } .mov2-app > b{ background:var(--fig-s); color:#fff; padding:5px 6px; font:700 .75rem/1.15 var(--body); white-space:nowrap; overflow:hidden; } .mov2-app > div{ padding:7px 6px; display:grid; gap:6px; align-content:start; } .mov2-app.mov2-other > b{ background:var(--graphite); color:var(--paper); }
.mov2-app em{ font-style:normal; border:1.4px solid var(--graphite); border-radius:5px; padding:4px 5px; min-height:15px; overflow-wrap:anywhere; } .mov2-app u{ text-decoration:none; display:block; height:6px; border-radius:4px; background:var(--line); } .mov2-app u:last-child{ width:60%; }
.mov2-pop{ position:absolute; left:8px; right:8px; top:46px; border:2px solid var(--fig-k); border-radius:8px; background:var(--paper); padding:9px 5px; text-align:center; font-weight:700; } .mov2-shade{ position:absolute; inset:0; background:var(--ink); opacity:.38; }
.mov2-home{ display:grid; grid-template-columns:1fr 1fr; gap:9px 8px; align-content:center; justify-items:center; background:var(--paper-2); font-size:.75rem; } .mov2-home span{ display:grid; justify-items:center; gap:3px; } .mov2-home i{ width:27px; height:27px; border-radius:8px; background:var(--line); } .mov2-home span:first-child i{ background:var(--fig-s); }
.mov2-log{ box-sizing:border-box; height:188px; border:1.5px solid var(--graphite); border-radius:8px; background:var(--paper); padding:5px 7px; font:600 .78rem/1.32 var(--mono); overflow:hidden; display:flex; flex-direction:column; } .mov2-log > small{ flex:none; font:700 .75rem/1.25 var(--body); color:var(--graphite); } .mov2-log > small b{ display:block; color:var(--fig-k); font-size:.86rem; }
.mov2-log > div{ flex:1; min-height:0; display:flex; flex-direction:column; justify-content:flex-end; overflow:hidden; margin-top:3px; } .mov2-log p{ flex:none; margin:0; white-space:nowrap; } .mov2-log p.mov2-act{ font:700 .75rem/1.4 var(--body); color:var(--graphite); } .mov2-log p.mov2-new{ background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); border-radius:4px; } .mov2-log p.mov2-red{ color:var(--pen); }
.fig-stage .mov2-svg{ display:block; width:100%; max-width:330px; height:auto; margin:0 auto; } .mov2-svg text{ font:600 15px/1 var(--body); fill:var(--ink); } .mov2-svg .mov2-bx{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.7; } .mov2-svg .mov2-bx.mov2-on{ fill:color-mix(in srgb, var(--fig-k) 26%, var(--paper)); stroke:var(--fig-k); stroke-width:2.6; } .mov2-svg .mov2-bx.mov2-kb{ stroke:var(--pen); stroke-dasharray:5 4; }
.mov2-svg .mov2-ln{ fill:none; stroke:var(--graphite); stroke-width:1.7; opacity:.55; } .mov2-svg .mov2-hd{ fill:var(--graphite); opacity:.7; } .mov2-svg .mov2-ln.mov2-on{ stroke:var(--fig-k); stroke-width:3; opacity:1; } .mov2-svg .mov2-hd.mov2-on{ fill:var(--fig-k); opacity:1; } .mov2-svg text.mov2-on{ font-weight:800; fill:var(--fig-k); }
.mov2-chips{ display:flex; gap:5px; flex-wrap:wrap; } .mov2-chips span{ flex:1 1 auto; text-align:center; border:1.5px solid var(--line); border-radius:7px; background:var(--paper); padding:5px 5px; font:700 .78rem/1.2 var(--body); } .mov2-chips span.mov2-ok{ border-color:var(--ok); } .mov2-chips span.mov2-no{ border-color:var(--pen); }
.mov2-ver{ border-radius:8px; border:2px solid var(--line); background:var(--paper); padding:6px 9px; font:700 .84rem/1.3 var(--body); } .mov2-ver.mov2-ok{ border-color:var(--ok); } .mov2-ver.mov2-no{ border-color:var(--pen); }
.mov2-code{ font:500 .78rem/1.45 var(--mono); font-variant-ligatures:none; background:var(--paper); border:1.5px solid var(--line); border-radius:8px; padding:5px 0; white-space:pre; overflow:hidden; } .mov2-code > div{ padding:0 6px; border-left:4px solid transparent; min-height:1.45em; } .mov2-code > div.mov2-on{ background:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); border-color:var(--fig-k); font-weight:700; } .mov2-code > div.mov2-off{ opacity:.35; text-decoration:line-through; }
.mov2-col{ display:grid; gap:5px; align-content:start; } .mov2-row{ border:1.6px solid var(--line); border-radius:7px; background:var(--paper); padding:5px 7px; font:600 .78rem/1.25 var(--mono); display:flex; justify-content:space-between; gap:5px; } .mov2-row b{ font-family:var(--body); } .mov2-row.mov2-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 18%, var(--paper)); } .mov2-row.mov2-off{ opacity:.38; border-style:dashed; } .mov2-row.mov2-dead{ border-color:var(--pen); border-style:dashed; }
.mov2-bag{ border:2px solid var(--fig-k); border-radius:4px 4px 14px 14px; background:var(--paper); padding:6px 8px 9px; font:600 .78rem/1.35 var(--mono); min-height:36px; } .mov2-bag b{ display:block; font:800 .78rem/1.3 var(--body); color:var(--fig-k); } .mov2-bag.mov2-off{ border-style:dashed; opacity:.5; }
.mov2-stack{ display:flex; flex-direction:column; justify-content:flex-end; gap:4px; height:190px; border:2px solid var(--graphite); border-top:0; border-radius:0 0 9px 9px; padding:6px; box-sizing:border-box; } .mov2-stack > div{ border:1.6px solid var(--graphite); border-radius:7px; background:var(--paper); padding:7px 9px; font:700 .8rem/1.1 var(--body); display:flex; justify-content:space-between; } .mov2-stack > div:first-child{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); } .mov2-stack small{ font:600 .75rem/1.1 var(--body); }
.mov2-tl{ display:grid; grid-template-columns:repeat(var(--n), minmax(0,1fr)); gap:3px; } .mov2-tl i{ height:15px; border-radius:3px; background:var(--line); } .mov2-tl i.mov2-on{ background:var(--fig-s); } .mov2-tl i.mov2-cur{ box-shadow:0 0 0 2px var(--ink); } .mov2-tlr{ display:grid; gap:4px; font:700 .78rem/1.2 var(--body); } .mov2-tlr > span{ display:flex; justify-content:space-between; gap:6px; } .mov2-tlr small{ font:600 .75rem/1.2 var(--mono); }
`;
  if (!document.getElementById('mov2-css')) { const s = document.createElement('style'); s.id = 'mov2-css'; s.textContent = CSS; document.head.appendChild(s); }
  const cx = (...a) => a.filter(Boolean).join(' ');
  const c = s => `<bdi dir="ltr"><code>${s}</code></bdi>`, m = s => s + '( )';
  const Tabs = ({ list, i, set, label }) => html`<div className="mov2-tabs" role="group" aria-label=${label}>${list.map((x, j) => html`<button key=${j} aria-pressed=${String(i === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Seg = p => html`<div className="mov2-seg"><span>${p.label}</span><${Tabs} ...${p} /></div>`;
  const Code = ({ lines, on = [], off = [] }) => html`<div className="mov2-code">${lines.map((l, j) => html`<div key=${j} className=${cx(on.includes(j) && 'mov2-on', off.includes(j) && 'mov2-off')}>${l}</div>`)}</div>`;
  const Ver = ({ ok, t }) => html`<div className=${cx('mov2-ver', ok ? 'mov2-ok' : 'mov2-no')}>${ok ? '✓ ' : '✗ '}${t}</div>`;
  const Frame = ({ en, ar, showAr, bar, children }) => html`<figure className="fig"><div className="fig-stage"><div className="mov2-w" dir="ltr">${children}</div></div><${Cap} en=${en} ar=${ar} showAr=${showAr} />${bar}</figure>`;
  function useRun(n, ms = 2400) {
    const [i, setI] = useState(calm() ? 1e6 : 0), [play, setPlay] = useState(!calm()), j = Math.min(i, n - 1);
    useEffect(() => { if (!play) return; if (j >= n - 1) { setPlay(false); return; } const t = setTimeout(() => setI(j + 1), ms); return () => clearTimeout(t); }, [j, play, n]);
    return [j, { go: k => { setPlay(false); setI(k); }, replay: () => { setI(0); setPlay(!calm()); }, reset: () => { setI(calm() ? 1e6 : 0); setPlay(!calm()); } }];
  }
  const RunBar = ({ n, i, ctl }) => html`<div className="fig-bar"><span className="mov2-n">Step ${i + 1} / ${n}</span><span className="grow"></span>
    <button className="fig-btn" onClick=${() => ctl.go(Math.max(0, i - 1))} disabled=${i === 0} aria-label="Previous step">‹ Back</button>
    <button className="fig-btn" onClick=${() => ctl.go(Math.min(n - 1, i + 1))} disabled=${i === n - 1} aria-label="Next step">Next ›</button>
    <button className="fig-btn" onClick=${ctl.replay}>↻ Replay</button></div>`;

  /* ── the phone: what = 'home' | 'app' | 'other' | 'blank'; pop = a small window on top ── */
  const App = ({ title = 'MainActivity', text, other }) => html`<div className=${cx('mov2-app', other && 'mov2-other')}><b>${title}</b><div>${text != null && html`<em>${text || ' '}</em>`}<u></u><u></u></div></div>`;
  const Phone = ({ what = 'app', pop, text, title, other = 'Phone call' }) => html`<div className="mov2-ph"><div className="mov2-top"><i></i></div><div className="mov2-scr">
    ${what === 'home' ? html`<div className="mov2-home">${['My app', 'Call', 'Music', 'Maps'].map(x => html`<span key=${x}><i></i>${x}</span>`)}</div>` : what === 'other' ? html`<${App} title=${other} other=${true} />` : what === 'blank' ? html`<div></div>` : html`<${App} text=${text} title=${title} />`}
    ${pop && html`<div className="mov2-shade"></div>`}${pop && html`<div className="mov2-pop">${pop}</div>`}</div><div className="mov2-nav"><i></i></div></div>`;

  /* ── the lifecycle as a state machine: state -> [callback, next state]. Every order below is the shortest path in it ── */
  const EDGES = { None: [['onCreate', 'Created']], Created: [['onStart', 'Started']], Started: [['onResume', 'Resumed']], Resumed: [['onPause', 'Paused']], Paused: [['onResume', 'Resumed'], ['onStop', 'Stopped']], Stopped: [['onRestart', 'Restarting'], ['onDestroy', 'Destroyed']], Restarting: [['onStart', 'Started']], Destroyed: [['onCreate', 'Created']] };
  function plan(from, to) {   // breadth first: [[callback, state after it], ...]
    if (from === to) return [];
    const seen = { [from]: 1 }, q = [[from, []]];
    while (q.length) { const [s, p] = q.shift(); for (const [cb, nx] of EDGES[s]) { if (seen[nx]) continue; seen[nx] = 1; const np = p.concat([[cb, nx]]); if (nx === to) return np; q.push([nx, np]); } }
    return [];
  }
  const route = (from, ...to) => { let s = from, out = []; to.forEach(t => { out = out.concat(plan(s, t)); s = t; }); return out; };
  window.MOLIFE2 = { EDGES, plan, route };   // tested by script

  /* ── section 8: the simulator ── */
  // each key: can it be pressed, what the phone shows after it, which states the activity must reach
  const KEYS = {
    open: { t: 'Open app', can: s => s.at === 'home', next: () => ({ at: 'app', over: '' }), to: () => ['Resumed'] },
    home: { t: 'Home', can: s => s.at === 'app', next: () => ({ at: 'home', over: '' }), to: s => s.life === 'None' ? [] : ['Stopped'] },
    back: { t: 'Back', can: s => s.at === 'app', next: s => s.over ? { at: 'app', over: '' } : { at: 'home', over: '' }, to: s => s.over ? ['Resumed'] : ['Destroyed'] },
    pop: { t: 'Pop-up', can: s => s.at === 'app' && !s.over, next: () => ({ at: 'app', over: 'pop' }), to: () => ['Paused'] },
    full: { t: 'New activity', can: s => s.at === 'app' && !s.over, next: () => ({ at: 'app', over: 'full' }), to: () => ['Stopped'] },
    rotate: { t: 'Rotate', can: s => s.at === 'app' && !s.over, next: () => ({ at: 'app', over: '' }), to: () => ['Destroyed', 'Resumed'] },
    kill: { t: 'System kills it', can: s => s.life === 'Paused' || s.life === 'Stopped', next: () => ({}), to: () => [] }
  };
  const press = (s, k) => {
    const K = KEYS[k], why = k + (k === 'open' || (k === 'back' && s.over) ? ':' + s.life : k === 'home' ? ':' + (s.life === 'None' ? 'full' : s.over || s.life) : k === 'back' ? ':main' : '');
    return Object.assign({}, s, K.next(s), { life: k === 'kill' ? 'None' : s.life, queue: route(s.life, ...K.to(s)), why, killed: k === 'kill' ? true : s.killed, log: s.log.concat({ act: K.t }, k === 'kill' ? { red: 'no callback' } : []), fresh: s.log.length + 1 });
  };
  const tick = s => { const [cb, st] = s.queue[0]; return Object.assign({}, s, { queue: s.queue.slice(1), life: st, killed: st === 'Created' ? false : s.killed, log: s.log.concat({ cb }) }); };
  const flush = s => { while (s.queue.length) s = tick(s); return s; };
  const START = { at: 'home', over: '', life: 'None', queue: [], log: [], fresh: 0, why: 'start' };
  window.MOLIFE2.sim = keys => keys.reduce((s, k) => { if (!KEYS[k].can(s)) throw new Error(k + ' not allowed'); return flush(press(s, k)); }, START);
  const WHY = {
    start: ['Press <b>Open app</b>, then try Home, Back, a pop-up, a new activity. The log shows what the system calls on <b>MainActivity</b>.', 'اضغط <b>Open app</b>، وبعدها جرب باقي الزراير. الـ log بيوريك النظام نادى إيه على <b>MainActivity</b>.'],
    'open:None': ['A <b>new</b> activity: created, then visible, then ready to use.', 'دي activity <b>جديدة</b>: اتعملت، وبعدها ظهرت، وبعدها بقت جاهزة للاستخدام.'],
    'open:killed': [`The process was killed, so there is nothing to restart: it begins from <b>onCreate</b>, not from onRestart.`, 'الـ process كانت اتقفلت، فمفيش حاجة ترجع لها: بيبدأ من <b>onCreate</b> مش من onRestart.'],
    'open:Destroyed': ['Back had destroyed it, so this is a <b>new</b> activity from onCreate.', 'زرار Back كان قفلها خالص، فدي activity <b>جديدة</b> من أول onCreate.'],
    'open:Stopped': ['It was only <b>stopped</b>, so it comes back by <b>onRestart</b>, then onStart, then onResume.', 'كانت <b>stopped</b> بس، فرجعت بـ <b>onRestart</b> وبعدها onStart وبعدها onResume.'],
    'home:Resumed': ['Focus is lost, then the screen is hidden: onPause, onStop. <b>Home does not destroy</b>.', 'الـ focus راح، وبعدها الشاشة اختفت: onPause ثم onStop. <b>زرار Home مش بيقفلها</b>.'],
    'home:pop': ['It was already paused, so only <b>onStop</b> is left.', 'كانت paused أصلا، ففاضل <b>onStop</b> بس.'],
    'home:full': ['It was already stopped (or gone), so nothing new is called on MainActivity.', 'كانت stopped أصلا أو اتقفلت، فمفيش نداء جديد على MainActivity.'],
    pop: ['A small window on top: focus is lost but it is <b>still visible</b>. Only <b>onPause</b>.', 'شباك صغير فوقها: الـ focus راح بس هي <b>لسه باينة</b>. فاتنادى <b>onPause</b> بس.'],
    full: ['The new activity covers <b>everything</b>: onPause, then onStop.', 'الـ activity الجديدة غطت <b>كل الشاشة</b>: onPause وبعدها onStop.'],
    'back:Paused': ['The pop-up closed. From Paused it goes back <b>straight</b> by onResume.', 'الـ pop-up اتقفل. ومن Paused بترجع <b>على طول</b> بـ onResume.'],
    'back:Stopped': ['Back ended the activity on top. Ours was stopped: onRestart, onStart, onResume.', 'زرار Back قفل اللي فوق. وبتاعتنا كانت stopped: onRestart ثم onStart ثم onResume.'],
    'back:None': ['Ours was killed while it waited, so the user comes back to a <b>new</b> one: onCreate.', 'بتاعتنا اتقفلت وهي مستنية، فالمستخدم رجع لواحدة <b>جديدة</b> من onCreate.'],
    'back:main': ['Back on the last screen <b>ends</b> the activity: onPause, onStop, onDestroy.', 'زرار Back وهي قدامك <b>بيقفلها</b>: onPause ثم onStop ثم onDestroy.'],
    rotate: ['Rotation: the activity is <b>destroyed and recreated</b>. The Bundle carries its state to the new one.', 'لف الموبايل: الـ activity <b>بتتقفل وتتعمل من جديد</b>. والـ Bundle بينقل حالتها للجديدة.'],
    kill: ['Memory is critically low: the process ends <b>without another call</b>. This is why data was saved in <b>onPause</b>.', 'الذاكرة قلت جدا: الـ process اتقفلت <b>من غير أي نداء تاني</b>. عشان كده بنحفظ في <b>onPause</b>.']
  };
  function Sim({ ar }) {
    const [s, setS] = useState(START);
    useEffect(() => { if (!s.queue.length) return; if (calm()) { setS(flush(s)); return; } const t = setTimeout(() => setS(tick), 620); return () => clearTimeout(t); }, [s]);
    const go = k => setS(p => { const wasKilled = p.killed, q = press(p, k); if (k === 'open' && wasKilled) q.why = 'open:killed'; return q; });
    const w = WHY[s.why], rows = s.log.map((x, j) => [x, j]).slice(-9);
    const life = s.life === 'None' ? (s.killed ? 'Killed' : 'Not created') : s.life === 'Restarting' ? 'Stopped' : s.life;
    const what = s.at === 'home' ? 'home' : s.over === 'full' ? 'other' : s.life === 'None' && s.killed ? 'blank' : 'app';
    return html`<${Frame} showAr=${ar} en=${w[0]} ar=${w[1]}>
      <div className="mov2-pair"><${Phone} what=${what} pop=${s.over === 'pop' ? 'Pop-up' : ''} text="hello" other="New activity" />
        <div className="mov2-log" aria-live="polite"><small>MainActivity is<b>${life}</b></small><div>${rows.map(([x, j]) => html`<p key=${j} className=${cx(x.act && 'mov2-act', x.red && 'mov2-red', x.cb && j >= s.fresh && 'mov2-new')}>${x.act ? '› ' + x.act : x.red || m(x.cb)}</p>`)}</div></div></div>
      <div className="mov2-keys" role="group" aria-label="What happens to the phone">${['open', 'home', 'back', 'pop', 'full', 'rotate'].map(k => html`<button key=${k} disabled=${!!s.queue.length || !KEYS[k].can(s)} onClick=${() => go(k)}>${KEYS[k].t}</button>`)}
        <button className="mov2-kill" style=${{ gridColumn: '1 / 3' }} disabled=${!!s.queue.length || !KEYS.kill.can(s)} onClick=${() => go('kill')}>System kills it</button><button onClick=${() => setS(START)}>↻ Reset</button></div></${Frame}>`;
  }

  /* ── section 3: the relation figure, one arrow at a time ── */
  const ST6 = ['Created', 'Started', 'Resumed', 'Paused', 'Stopped', 'Destroyed'], SEE = ['not visible yet', 'visible', 'visible', 'partially visible', 'hidden', 'gone'];
  const RS = [
    { e: ['c'], s: 0, en: '<b>onCreate</b> is the first method. The state after it is Created.', ar: 'أول method هي <b>onCreate</b>، والحالة بعدها Created.' },
    { e: [0], s: 1, en: '<b>onStart</b>: the activity becomes visible.', ar: 'مع <b>onStart</b> الـ activity بقت باينة.' },
    { e: [1], s: 2, en: '<b>onResume</b>: it has the focus, the user can work.', ar: 'مع <b>onResume</b> معاها الـ focus، والمستخدم يقدر يشتغل.' },
    { e: [2], s: 3, en: '<b>onPause</b>: focus lost, still partially visible.', ar: 'مع <b>onPause</b> الـ focus راح، ولسه باين جزء منها.' },
    { e: ['r'], s: 2, en: '<b>Back arrow 1:</b> from Paused to Resumed by onResume.', ar: '<b>السهم الراجع الأول:</b> من Paused لـ Resumed بـ onResume.' },
    { e: [2, 3], s: 4, en: 'onPause again, then <b>onStop</b>: now it is hidden.', ar: 'نداء onPause تاني، وبعده <b>onStop</b>: دلوقتي مستخبية.' },
    { e: ['l'], s: 1, en: '<b>Back arrow 2:</b> from Stopped by <b>onRestart, then onStart</b>, to Started.', ar: '<b>السهم الراجع التاني:</b> من Stopped بـ <b>onRestart وبعدها onStart</b>، ونوصل لـ Started.' },
    { e: [1, 2, 3, 4], s: 5, en: 'Down to the end: after onStop comes <b>onDestroy</b>.', ar: 'نازلين للآخر: بعد onStop بييجي <b>onDestroy</b>.' },
    { e: [], s: -1, k: 1, en: 'Red dashes: after <b>onPause, onStop, onDestroy</b> the system may kill it. Six states, seven methods: onRestart has no state.', ar: 'الأحمر المتقطع: بعد <b>onPause و onStop و onDestroy</b> النظام ممكن يقتلها. ست حالات وسبع methods، لأن onRestart ملهاش حالة.' }];
  function Relation({ ar }) {
    const [i, ctl] = useRun(RS.length, 2600), r = RS[i], Y = k => 32 + k * 50, on = e => r.e.includes(e);
    const Hd = ({ x, y, d, o }) => html`<path className=${cx('mov2-hd', o && 'mov2-on')} d=${d === 'l' ? `M${x} ${y}l9 -5v10z` : d === 'r' ? `M${x} ${y}l-9 -5v10z` : `M${x} ${y}l-5 -9h10z`} />`;
    const down = (k, y0, y1, t, o) => html`<g key=${'d' + k}><path className=${cx('mov2-ln', o && 'mov2-on')} d=${`M118 ${y0}V${y1 - 5}`} /><${Hd} x=${118} y=${y1} o=${o} /><text x="127" y=${(y0 + y1) / 2 + 5} className=${o ? 'mov2-on' : ''}>${t}</text></g>`;
    return html`<${Frame} showAr=${ar} en=${r.en} ar=${r.ar} bar=${html`<${RunBar} n=${RS.length} i=${i} ctl=${ctl} />`}>
      <svg className="mov2-svg" viewBox="0 0 320 312" role="img" aria-label="Relation among the activity lifecycle methods">
        ${down('c', 6, 32, 'onCreate( )', on('c'))}${['onStart( )', 'onResume( )', 'onPause( )', 'onStop( )', 'onDestroy( )'].map((t, k) => down(k, Y(k) + 25, Y(k + 1), t, on(k)))}
        <path className=${cx('mov2-ln', on('r') && 'mov2-on')} d=${`M214 ${Y(3) + 12}H228V${Y(2) + 12}H220`} /><${Hd} x=${214} y=${Y(2) + 12} d="l" o=${on('r')} /><text x="234" y=${Y(2) + 42} className=${on('r') ? 'mov2-on' : ''}>onResume( )</text>
        <path className=${cx('mov2-ln', on('l') && 'mov2-on')} d=${`M106 ${Y(4) + 12}H94V${Y(1) + 12}H100`} /><${Hd} x=${106} y=${Y(1) + 12} d="r" o=${on('l')} />
        <text x="88" y=${Y(2) + 22} textAnchor="end" className=${on('l') ? 'mov2-on' : ''}>onRestart( )</text><text x="88" y=${Y(2) + 42} textAnchor="end" className=${on('l') ? 'mov2-on' : ''}>onStart( )</text>
        ${ST6.map((t, k) => html`<g key=${t}><rect className=${cx('mov2-bx', r.s === k && 'mov2-on', r.k && k > 2 && 'mov2-kb')} x="106" y=${Y(k)} width="108" height="25" rx="7" /><text x="160" y=${Y(k) + 18} textAnchor="middle">${t}</text></g>`)}
      </svg>
      <div className="mov2-chips"><span>${r.s < 0 ? '6 states' : ST6[r.s]}</span><span>${r.s < 0 ? '7 methods' : SEE[r.s]}</span></div></${Frame}>`;
  }

  /* ── section 4: where is the save, when is the kill? ── */
  const CB3 = ['onPause', 'onStop', 'onDestroy'];
  function KillSave({ ar }) {
    const [w, setW] = useState(2), [k, setK] = useState(0), ran = j => j <= k, ok = ran(w), end = k === 2;
    const T = ok && w === 0 ? ['onPause always completes before a kill, so the data is <b>safe in all three cases</b>. This is the exam answer.', 'الـ onPause مضمون إنها تكمل قبل القفل، فالبيانات <b>في أمان في التلات حالات</b>. ودي إجابة الامتحان.']
      : ok ? [`Saved this time, because ${m(CB3[w])} did run. Try an <b>earlier kill</b>.`, `اتحفظت المرة دي، لأن ${c(m(CB3[w]))} اشتغلت فعلا. جرب <b>قفل بدري</b>.`]
      : [`The process died after ${m(CB3[k])}. ${m(CB3[w])} <b>never ran</b>, so the data is lost.`, `الـ process ماتت بعد ${c(m(CB3[k]))}. ونداء ${c(m(CB3[w]))} <b>مجاش أصلا</b>، فالبيانات ضاعت.`];
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]}>
      <${Seg} label="Save code in" list=${CB3} i=${w} set=${setW} /><${Seg} label="Killed after" list=${['onPause', 'onStop', 'no kill']} i=${k} set=${setK} />
      <div className="mov2-col">${CB3.map((x, j) => html`<div key=${x} className=${cx('mov2-row', ran(j) ? j === w && 'mov2-on' : 'mov2-off')}><span>${m(x)}</span><b>${ran(j) ? (j === w ? 'runs, saves' : 'runs') : 'never runs'}</b></div>`)}</div>
      <${Ver} ok=${ok} t=${ok ? 'Data is saved' : 'Data is lost'} />${!end && html`<div className="mov2-n" style=${{ lineHeight: 1.3 }}>Rule of the slides: only onPause( ) is guaranteed.</div>`}</${Frame}>`;
  }

  /* ── section 5: rotation and the Bundle ── */
  function BundleRot({ ar }) {
    const [u, setU] = useState(0), use = !u, n = 5, [i, ctl] = useRun(n, 2600), word = 'cats', wide = i >= 3;
    const S = [
      ['The user typed <b>cats</b> in the search box. This is the current state of the activity.', 'المستخدم كتب <b>cats</b> في خانة البحث. دي الحالة الحالية للـ activity.'],
      use ? ['Before it goes, <b>onSaveInstanceState( )</b> puts the state in the Bundle as a key and a value.', `قبل ما تمشي، ${c('onSaveInstanceState( )')} بتحط الحالة في الـ Bundle: مفتاح وقيمة.`] : ['Imagine that <b>nothing</b> is put in the Bundle.', 'تخيل إن <b>مفيش حاجة</b> اتحطت في الـ Bundle.'],
      ['The phone is rotated: the old activity is <b>destroyed</b>.', 'الموبايل اتلف: الـ activity القديمة <b>اتقفلت</b>.'],
      use ? ['A new one is created. <b>onCreate</b> receives the Bundle.', 'اتعملت واحدة جديدة، و <b>onCreate</b> استلمت الـ Bundle.'] : ['A new one is created. <b>onCreate</b> finds nothing to restore.', 'اتعملت واحدة جديدة، و <b>onCreate</b> ملقتش حاجة ترجعها.'],
      use ? ['Same state again. The user will <b>not notice</b> that it was ever lost.', 'نفس الحالة رجعت. والمستخدم <b>مش هيحس</b> إن حاجة ضاعت.'] : ['The box is <b>empty</b>: the user lost the text.', 'الخانة <b>فاضية</b>: المستخدم خسر اللي كتبه.']][i];
    const txt = i < 2 ? word : i === 4 && use ? word : '', full = use && i >= 1;
    return html`<${Frame} showAr=${ar} en=${S[0]} ar=${S[1]} bar=${html`<${RunBar} n=${n} i=${i} ctl=${ctl} />`}>
      <${Seg} label="Save state?" list=${['yes', 'no']} i=${u} set=${x => { setU(x); ctl.reset(); }} />
      <div className="mov2-pair"><${Phone} what=${i === 2 ? 'blank' : 'app'} text=${txt} title=${wide ? 'New Main' : 'Main'} />
        <div className="mov2-col"><div className=${cx('mov2-bag', !full && 'mov2-off')}><b>Bundle</b>${full ? 'query = "cats"' : 'empty'}</div>
          ${['onDestroy( )', 'onCreate(Bundle)'].map((x, j) => html`<div key=${x} className=${cx('mov2-row', i === j + 2 ? 'mov2-on' : i < j + 2 && 'mov2-off')}>${x}</div>`)}
          <div className="mov2-n" style=${{ lineHeight: 1.35 }}>Phone is now ${i < 2 ? 'upright' : 'on its side'}<br/>Activity: ${i < 2 ? 'the old one' : i === 2 ? 'destroyed' : 'a new one'}</div></div></div></${Frame}>`;
  }

  /* ── section 7: running, paused, stopped ── */
  const TH = [
    { n: 'Running', v: [1, 1], kill: 'no arrow', d: ['It is in the foreground, at the top of the stack, and has the <b>focus</b>. Only one activity can be running at a time.', 'قدامك، وفوق الـ stack، ومعاها الـ <b>focus</b>. وواحدة بس تبقى running في الوقت الواحد.'] },
    { n: 'Paused', v: [0, 1], kill: 'extremely low memory', d: ['It lost the focus but is <b>still visible</b>: the activity on top is transparent or does not cover the full screen.', 'فقدت الـ focus بس <b>لسه باينة</b>: اللي فوقها شفافة أو مش مغطية الشاشة كلها.'] },
    { n: 'Stopped', v: [0, 0], kill: 'at any point', d: ['It is <b>completely obscured</b> by another activity. It still keeps all its state information.', 'مستخبية <b>بالكامل</b> ورا activity تانية. ومعلوماتها لسه محفوظة.'] }];
  function Three({ ar }) {
    const [i, setI] = useState(1), s = TH[i];
    return html`<${Frame} showAr=${ar} en=${s.d[0]} ar=${s.d[1]}><${Tabs} label="State of MainActivity" list=${TH.map(x => x.n)} i=${i} set=${setI} />
      <div className="mov2-pair"><${Phone} what=${i === 2 ? 'other' : 'app'} pop=${i === 1 ? 'Pop-up' : ''} text="hello" other="Other activity" />
        <div className="mov2-col"><div className="mov2-n" style=${{ lineHeight: 1.3 }}>MainActivity is</div><${Ver} ok=${i === 0} t=${s.n} />
          ${[['Focus', s.v[0] ? 'yes' : 'no'], ['Visible', s.v[1] ? (i ? 'partially' : 'yes') : 'no'], ['Alive', 'yes']].map(([a, b]) => html`<div key=${a} className=${cx('mov2-row', b !== 'no' && 'mov2-on')}><b>${a}</b><span>${b}</span></div>`)}
          <div className=${cx('mov2-row', i > 0 && 'mov2-dead')} style=${{ display: 'block' }}><b>Kill:</b> <span>${s.kill}</span></div></div></div></${Frame}>`;
  }

  /* ── section 9: three lifetimes, measured on a real run of callbacks ── */
  const RUN = [].concat(plan('None', 'Resumed').map(x => [x[0], 'Launch']), plan('Resumed', 'Paused').map(x => [x[0], 'A pop-up opens']), plan('Paused', 'Resumed').map(x => [x[0], 'The pop-up closes']), plan('Resumed', 'Stopped').map(x => [x[0], 'Home']), plan('Stopped', 'Resumed').map(x => [x[0], 'Open again']), plan('Resumed', 'Destroyed').map(x => [x[0], 'Back']));
  const LF = [['Complete', 'onCreate', 'onDestroy'], ['Visible', 'onStart', 'onStop'], ['Foreground', 'onResume', 'onPause']];
  const inLife = ([, a, b]) => { let on = false; return RUN.map(([cb]) => { if (cb === a) on = true; const r = on; if (cb === b) on = false; return r; }); };   // the closing callback still belongs to it
  const LON = LF.map(inLife); window.MOLIFE2.RUN = RUN; window.MOLIFE2.LON = LON;
  function Lifetimes({ ar }) {
    const [i, ctl] = useRun(RUN.length, 1500), [cb, act] = RUN[i], open = LF.map((x, k) => LON[k][i] && x[2] !== cb), names = LF.filter((x, k) => open[k]).map(x => x[0].toLowerCase());
    const st = LF.find(x => x[1] === cb), en = LF.find(x => x[2] === cb);
    const T = st ? [`${m(cb)} <b>opens</b> the ${st[0].toLowerCase()} lifetime.`, `نداء ${c(m(cb))} <b>بيفتح</b> الـ ${st[0].toLowerCase()} lifetime.`] : en ? [`${m(cb)} <b>closes</b> the ${en[0].toLowerCase()} lifetime.`, `نداء ${c(m(cb))} <b>بيقفل</b> الـ ${en[0].toLowerCase()} lifetime.`] : [`${m(cb)} opens nothing by itself. onStart comes right after it.`, `نداء ${c(m(cb))} مش بيفتح حاجة لوحده، وبعده onStart على طول.`];
    const add = i === RUN.length - 1 ? [' One complete lifetime, with <b>two</b> visible and <b>three</b> foreground ones inside it.', ' الـ complete مرة واحدة، وجواه <b>مرتين</b> visible و <b>تلات مرات</b> foreground.'] : ['', ''];
    return html`<${Frame} showAr=${ar} en=${T[0] + add[0]} ar=${T[1] + add[1]} bar=${html`<${RunBar} n=${RUN.length} i=${i} ctl=${ctl} />`}>
      <div className="mov2-row mov2-on"><b>${act}</b><span>${m(cb)}</span></div>
      ${LF.map((x, k) => html`<div key=${x[0]} className="mov2-tlr"><span>${x[0]}<small>${x[1]} → ${x[2]}</small></span><div className="mov2-tl" style=${{ '--n': RUN.length }}>${RUN.map((r, j) => html`<i key=${j} className=${cx(LON[k][j] && j <= i && 'mov2-on', j === i && 'mov2-cur')}></i>`)}</div></div>`)}
      <div className="mov2-chips"><span>Open now: ${names.length ? names.join(', ') : 'none'}</span></div></${Frame}>`;
  }

  /* ── section 10: is the activity in the manifest? ── */
  const MF = ['<application ...>', '  <activity', '    android:name=".MainActivity">', '    ... MAIN, LAUNCHER ...', '  </activity>', '  <activity', '   android:name=".SecondActivity">', '  </activity>', '</application>'];
  function Manifest({ ar }) {
    const [r, setR] = useState(1), [t, setT] = useState(0), reg = !r;
    const T = !t ? ['The OS reads the manifest like a <b>table of contents</b>. Choose, then try to start SecondActivity.', 'النظام بيقرا الـ manifest زي <b>فهرس الكتاب</b>. اختار، وبعدها جرب تفتح SecondActivity.'] : reg ? ['The entry is there, so the OS can open SecondActivity.', 'السطر موجود، فالنظام قدر يفتح SecondActivity.'] : ['The class exists, but it is <b>not declared in AndroidManifest.xml</b>, so it does not appear.', 'الـ class موجودة، بس <b>مش متسجلة في الـ manifest</b>، فمش هتظهر.'];
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]}>
      <${Seg} label="Declared?" list=${['yes', 'no']} i=${r} set=${x => { setR(x); setT(0); }} /><${Code} lines=${MF} on=${reg ? [5, 6, 7] : []} off=${reg ? [] : [5, 6, 7]} />
      <div className="mov2-tabs"><button disabled=${!!t} onClick=${() => setT(1)}>Start SecondActivity</button></div>
      ${t ? html`<${Ver} ok=${reg} t=${reg ? 'SecondActivity is on the screen' : 'It does not appear'} />` : html`<div className="mov2-ver">MainActivity is on the screen</div>`}</${Frame}>`;
  }

  /* ── section 11: the activity stack ── */
  const push = (s, x) => [x].concat(s), pop = s => s.slice(1);
  window.MOLIFE2.stack = ops => ops.reduce((s, o) => o === 'Back' ? pop(s) : push(s, o), []);
  function Stack({ ar }) {
    const [s, setS] = useState({ st: ['A'], last: '', gone: '' }), top = s.st[0], full = s.st.length > 4;
    const act = x => setS(p => x === 'Back' ? { st: pop(p.st), last: 'Back', gone: p.st[0] } : { st: push(p.st, x), last: x, gone: p.st[0] });
    const T = !s.last ? ['A is running. Open B, then C, press Back, then open D: the example of the notes.', 'الـ A شغالة. افتح B وبعدها C، واضغط Back، وبعدها افتح D: ده مثال الشرح.']
      : s.last === 'Back' ? (top ? [`<b>${s.gone} is terminated</b>. The next one on the stack, ${top}, moves up and becomes active.`, `الـ <b>${s.gone} اتقفلت</b>. واللي تحتها، ${c(top)}، طلعت وبقت هي النشطة.`] : ['The stack is empty: nothing of this app is left on the screen.', 'الـ stack فضي: مفيش حاجة من البرنامج على الشاشة.'])
      : [`${top} is placed <b>on top</b> and becomes running. ${s.gone ? s.gone + ' is pushed down one level.' : ''}`, `الـ ${top} اتحطت <b>فوق</b> وبقت هي الـ running. ${s.gone ? 'والـ ' + s.gone + ' نزلت درجة.' : ''}`];
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]}>
      <div className="mov2-stack">${s.st.map((x, j) => html`<div key=${s.st.length - j}>Activity ${x}<small>${j ? 'waiting' : 'running'}</small></div>`)}</div>
      <div className="mov2-keys mov2-four">${['A', 'B', 'C', 'D'].map(x => html`<button key=${x} disabled=${full} onClick=${() => act(x)}>Open ${x}</button>`)}</div>
      <div className="mov2-keys" style=${{ gridTemplateColumns: '2fr 1fr' }}><button disabled=${!top} onClick=${() => act('Back')}>‹ Back button</button><button onClick=${() => setS({ st: ['A'], last: '', gone: '' })}>↻ Reset</button></div></${Frame}>`;
  }

  /* ── section 12: from a resource to its name in Java ── */
  const RES = [['string', 'strings.xml', '<string name="hello_world">', 'hello_world'], ['layout', 'res/layout/', 'activity_main.xml', 'activity_main'], ['drawable', 'res/drawable/', 'myimage.png', 'myimage'], ['id', 'in a layout', 'android:id="@+id/myimageview"', 'myimageview']];
  const rname = r => 'R.' + r[0] + '.' + r[3]; window.MOLIFE2.rnames = RES.map(rname);
  function RJava({ ar }) {
    const [k, setK] = useState(0), [h, setH] = useState(0), r = RES[k];   // h: 0 built, 1 edited by hand, 2 built again
    const T = h === 1 ? ['You typed a line in R.java by hand. Now press <b>Build</b>.', 'كتبت سطر بإيدك في R.java. اضغط <b>Build</b> وشوف.'] : h === 2 ? ['The file was <b>generated again</b> and your line is gone. Never edit R.java.', 'الملف <b>اتعمل من جديد</b> والسطر بتاعك راح. متعدلش في R.java أبدا.']
      : k === 1 || k === 2 ? ['(1) The type, (2) the name. For a file the name is the <b>file name without its extension</b>.', 'الخطوات: النوع، وبعده الاسم. ولو المورد ملف، فالاسم هو <b>اسم الملف من غير الامتداد</b>.'] : ['(1) The type of the resource, (2) its name, (3) type <b>R.type.name</b>.', 'الخطوات: نوع المورد، وبعده اسمه، وبعدها تكتب <b>R.type.name</b>.'];
    const lines = ['class R {'].concat(RES.map(x => `  ${x[0]}: ${x[3]}`), h === 1 ? ['  my own line'] : ['}'], h === 1 ? ['}'] : [' ']);
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]}>
      <${Tabs} label="Type of resource" list=${RES.map(x => x[0])} i=${k} set=${x => { setK(x); setH(0); }} />
      <div className="mov2-row" style=${{ display: 'block' }}><b>${r[1]}</b><br/>${r[2]}</div><div className="mov2-row mov2-on"><b>In Java</b><span>${rname(r)}</span></div>
      <div className="mov2-n">R.java, simplified (each name is a constant int):</div><${Code} lines=${lines} on=${h === 1 ? [5] : [k + 1]} />
      <div className="mov2-tabs"><button disabled=${h === 1} onClick=${() => setH(1)}>Edit by hand</button><button disabled=${h !== 1} onClick=${() => setH(2)}>Build</button></div></${Frame}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'mo-2-sim': Sim, 'mo-2-relation': Relation, 'mo-2-killsave': KillSave, 'mo-2-bundle': BundleRot, 'mo-2-three': Three, 'mo-2-lifetimes': Lifetimes, 'mo-2-manifest': Manifest, 'mo-2-stack': Stack, 'mo-2-rjava': RJava });
})();

/* ── part L3 ── */
// Mobile Application Development visuals, Lecture 3 (views and layouts): the MVC triangle on a login tap, the view tree of a screen, one design on three screens,
// linear / relative / table, the live LinearLayout playground (tap an XML value, the phone redraws), the fill model with numbers, weight with numbers, gravity against layout_gravity, margin and padding.
// Every position and every number on the drawings is computed here by the rules of the lecture (1dp = 1px of the drawing in the playground).
(function () {
  const { useState, useEffect } = React;
  const { html, Cap, calm } = window.FIGKIT;
  const CSS = `
.mov3-w{ max-width:440px; margin:0 auto; color:var(--ink); display:grid; gap:7px; } .mov3-w > *{ min-width:0; }
.mov3-tabs{ display:flex; gap:4px; } .mov3-tabs button{ flex:1 1 auto; min-width:0; font:700 .76rem/1.15 var(--body); min-height:32px; padding:3px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.mov3-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; } .mov3-tabs button:disabled{ opacity:.4; cursor:default; }
.mov3-seg{ display:grid; grid-template-columns:86px minmax(0,1fr); gap:6px; align-items:center; font:600 .77rem/1.2 var(--body); } .mov3-seg .mov3-tabs button{ min-height:30px; }
.mov3-n{ font:600 .78rem/1 var(--body); color:var(--graphite); font-variant-numeric:tabular-nums; }
.mov3-ph{ box-sizing:content-box; position:relative; margin:0 auto; border:6px solid var(--graphite); border-radius:13px; background:color-mix(in srgb, var(--fig-k) 9%, var(--paper)); overflow:hidden; }
.mov3-v{ position:absolute; box-sizing:border-box; margin:0; padding:0; border:1.6px solid var(--graphite); border-radius:4px; background:var(--paper); color:var(--ink); font:600 13px/18px var(--body); overflow:hidden; white-space:nowrap; cursor:pointer; transition:left .3s, top .3s, width .3s, height .3s; }
.mov3-v.mov3-label{ border-style:dotted; background:color-mix(in srgb, var(--pen) 14%, var(--paper)); border-radius:0; } .mov3-v.mov3-go{ background:color-mix(in srgb, var(--fig-k) 26%, var(--paper)); border-radius:8px; } .mov3-v.mov3-sel{ border-color:var(--fig-k); border-style:solid; box-shadow:0 0 0 1.5px var(--fig-k); }
.mov3-v > span{ position:absolute; transition:left .3s, top .3s; } .mov3-in{ position:absolute; box-sizing:border-box; border:1px dashed var(--graphite); opacity:.55; pointer-events:none; transition:all .3s; }
.mov3-xml{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:4px 0; font:500 11.5px/17px var(--mono); font-variant-ligatures:none; white-space:pre; overflow:hidden; } .mov3-xml > div{ padding:0 5px; }
.mov3-xml > button{ display:block; width:100%; box-sizing:border-box; margin:0; border:0; border-left:3px solid transparent; padding:0 2px; min-height:24px; text-align:left; font:500 11.5px/17px var(--mono); font-variant-ligatures:none; background:none; color:var(--ink); white-space:pre; cursor:pointer; } .mov3-xml > button b{ font-weight:700; border-bottom:2px solid var(--fig-k); }
.mov3-xml > button i{ font-style:normal; color:var(--graphite); } .mov3-xml > button.mov3-last{ border-left-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 18%, var(--paper)); }
.fig-stage .mov3-svg{ display:block; width:100%; max-width:350px; height:auto; margin:0 auto; } .mov3-svg text{ font:600 15px/1 var(--body); fill:var(--ink); } .mov3-svg .mov3-bx{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.8; } .mov3-svg .mov3-bx.mov3-hot{ fill:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); stroke:var(--fig-k); stroke-width:2.4; }
.mov3-svg .mov3-ln{ stroke:var(--graphite); stroke-width:2; opacity:.4; } .mov3-svg .mov3-hd{ fill:var(--graphite); opacity:.4; } .mov3-svg .mov3-dim{ opacity:.45; } .mov3-svg .mov3-ln.mov3-hot{ stroke:var(--fig-k); stroke-width:3; opacity:1; } .mov3-svg .mov3-hd.mov3-hot{ fill:var(--fig-k); opacity:1; } .mov3-svg text.mov3-hot{ font-weight:800; opacity:1; }
.mov3-tree{ display:grid; gap:3px; } .mov3-tree button{ text-align:left; font:600 .77rem/1.2 var(--mono); min-height:27px; padding:2px 7px; border:1.5px solid var(--line); border-radius:7px; background:var(--paper); color:var(--ink); cursor:pointer; } .mov3-tree button.mov3-grp{ border-style:dashed; border-color:var(--graphite); } .mov3-tree button[aria-pressed="true"]{ border-color:var(--fig-k); box-shadow:0 0 0 1.5px var(--fig-k); }
.mov3-row{ display:flex; justify-content:center; align-items:flex-end; gap:8px; } .mov3-row > div{ text-align:center; font:600 11.7px/1.3 var(--body); } .mov3-row .mov3-ph{ border-width:3px; border-radius:7px; } .mov3-row b{ display:block; } .mov3-ok{ color:var(--ok); } .mov3-no{ color:var(--pen); }
.mov3-sh{ position:absolute; box-sizing:border-box; border-radius:2px; background:var(--graphite); transition:all .3s; } .mov3-sh.mov3-k{ background:var(--fig-k); }
.mov3-cal{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 8px; font:600 .78rem/1.45 var(--mono); font-variant-ligatures:none; overflow-wrap:anywhere; }
.mov3-two{ display:grid; grid-template-columns:100px minmax(0,1fr); gap:8px; align-items:center; } .mov3-tb{ display:grid; grid-template-columns:1.5fr 1fr 1.2fr 1.2fr; font:600 .75rem/1.25 var(--mono); border:1.5px solid var(--line); border-radius:8px; overflow:hidden; background:var(--paper); } .mov3-tb > span{ padding:4px 3px; border-top:1px solid var(--line); text-align:right; } .mov3-tb > span.mov3-h{ font:700 .75rem/1.2 var(--body); border-top:0; } .mov3-tb > span:nth-child(4n+1){ text-align:left; font-family:var(--body); }
.mov3-w3{ position:absolute; left:0; right:0; box-sizing:border-box; border:1.5px solid var(--graphite); background:var(--paper); transition:top .3s, height .3s; font:700 12px/1 var(--mono); display:flex; align-items:center; justify-content:center; } .mov3-w3 i{ position:absolute; left:0; right:0; top:0; background:color-mix(in srgb, var(--fig-k) 40%, var(--paper)); transition:height .3s; } .mov3-w3 b{ position:relative; }
.mov3-st{ display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:5px; } .mov3-st > div{ display:flex; align-items:center; justify-content:space-between; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); font:700 .8rem/1 var(--mono); } .mov3-st button{ width:29px; height:31px; border:0; background:none; font:800 1.05rem/1 var(--body); color:var(--fig-k); cursor:pointer; } .mov3-st button:disabled{ opacity:.3; }
.mov3-nb{ position:absolute; left:20px; right:20px; height:22px; box-sizing:border-box; background:color-mix(in srgb, var(--graphite) 22%, var(--paper)); border:1px solid var(--graphite); font:600 12px/20px var(--body); text-align:center; transition:top .3s; } .mov3-mg{ position:absolute; box-sizing:border-box; border:1.5px dashed var(--pen); background:color-mix(in srgb, var(--pen) 10%, var(--paper)); transition:all .3s; } .mov3-pd{ position:absolute; box-sizing:border-box; border:1.8px solid var(--ink); background:color-mix(in srgb, var(--fig-k) 30%, var(--paper)); transition:all .3s; } .mov3-ct{ position:absolute; box-sizing:border-box; background:var(--paper); border:1px solid var(--graphite); font:700 12px/18px var(--body); text-align:center; transition:all .3s; }
.mov3-key{ display:flex; justify-content:center; gap:12px; font:600 .76rem/1.2 var(--body); } .mov3-key i{ display:inline-block; width:11px; height:11px; margin-right:4px; vertical-align:-1px; border:1.5px solid var(--ink); }
`;
  if (!document.getElementById('mov3-css')) { const s = document.createElement('style'); s.id = 'mov3-css'; s.textContent = CSS; document.head.appendChild(s); }
  const cx = (...a) => a.filter(Boolean).join(' '), px = n => n + 'px', r1 = n => String(Math.round(n * 10) / 10);
  const c = s => `<bdi dir="ltr"><code>${s}</code></bdi>`, L = s => `<span class="ltr">${s}</span>`;   // code and long formulas inside Arabic
  const Tabs = ({ list, i, set, label }) => html`<div className="mov3-tabs" role="group" aria-label=${label}>${list.map((x, j) => html`<button key=${j} aria-pressed=${String(i === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Seg = p => html`<div className="mov3-seg"><span>${p.label}</span><${Tabs} ...${p} /></div>`;
  const dpL = s => String(s).replace(/\d+(?:\.\d+)?di?p\b/g, '<bdi dir="ltr">$&</bdi>');   // 100dp inside Arabic keeps its order
  const Frame = ({ en, ar, showAr, bar, children }) => html`<figure className="fig"><div className="fig-stage"><div className="mov3-w" dir="ltr">${children}</div></div><${Cap} en=${en} ar=${dpL(ar)} showAr=${showAr} />${bar}</figure>`;
  const Phone = ({ w, h, children }) => html`<div className="mov3-ph" style=${{ width: px(w), height: px(h) }}>${children}</div>`;
  const at = (x, y, w, h) => ({ left: px(x), top: px(y), width: px(w), height: px(h) });
  function useRun(n, ms = 2400) {
    const [i, setI] = useState(calm() ? 1e6 : 0), [play, setPlay] = useState(!calm()), j = Math.min(i, n - 1);
    useEffect(() => { if (!play) return; if (j >= n - 1) { setPlay(false); return; } const t = setTimeout(() => setI(j + 1), ms); return () => clearTimeout(t); }, [j, play, n]);
    return [j, { go: k => { setPlay(false); setI(k); }, replay: () => { setI(0); setPlay(!calm()); } }];
  }
  const RunBar = ({ n, i, ctl }) => html`<div className="fig-bar"><span className="mov3-n">Step ${i + 1} / ${n}</span><span className="grow"></span>
    <button className="fig-btn" onClick=${() => ctl.go(Math.max(0, i - 1))} disabled=${i === 0} aria-label="Previous step">‹ Back</button>
    <button className="fig-btn" onClick=${() => ctl.go(Math.min(n - 1, i + 1))} disabled=${i === n - 1} aria-label="Next step">Next ›</button>
    <button className="fig-btn" onClick=${ctl.replay}>↻ Replay</button></div>`;

  /* ── section 1: the MVC triangle, one tap on Login ── */
  const MV = [
    { en: 'The figure of the slide: <b>Model</b> on top, <b>View</b> at the left, <b>Controller</b> at the right.', ar: 'رسمة السلايد: الـ <b>Model</b> فوق، والـ <b>View</b> شمال، والـ <b>Controller</b> يمين.' },
    { b: ['v', 'c'], en: 'The user taps <b>Login</b>. The tap happens on the View, and the <b>Controller is informed</b> (a listener).', ar: 'المستخدم ضغط <b>Login</b>. الضغطة على الـ View، والـ <b>Controller هو اللي بيعرف</b> (عن طريق listener).' },
    { b: ['c', 'm'], a: 1, en: 'Controller to Model: <b>Update Data</b>. The Model checks and stores the data ‡.', ar: 'من الـ Controller للـ Model: <b>Update Data</b>. الـ Model يراجع البيانات ويخزنها ‡.' },
    { b: ['c', 'v'], a: 2, en: 'Controller to View: <b>Update Presentation</b>. Show the new state.', ar: 'من الـ Controller للـ View: <b>Update Presentation</b>، يعني اعرض الجديد.' },
    { b: ['v', 'm'], a: 0, en: 'View to Model: <b>Get Data</b>. The View reads what it has to show.', ar: 'من الـ View للـ Model: <b>Get Data</b>. الـ View بتقرا اللي هتعرضه.' },
    { b: ['m'], en: 'Count the arrows that <b>leave the Model: none</b>. It has no knowledge about the interface.', ar: 'عد الأسهم اللي <b>طالعة من الـ Model: ولا واحد</b>. هو مايعرفش حاجة عن الشاشة.' }];
  function Arr({ p, hot }) {
    const [x1, y1, x2, y2] = p, d = Math.hypot(x2 - x1, y2 - y1), u = (x2 - x1) / d, v = (y2 - y1) / d, bx = x2 - u * 11, by = y2 - v * 11, h = hot ? ' mov3-hot' : '';
    return html`<g><line x1=${x1} y1=${y1} x2=${bx} y2=${by} className=${'mov3-ln' + h} /><polygon points=${`${x2},${y2} ${bx - v * 6},${by + u * 6} ${bx + v * 6},${by - u * 6}`} className=${'mov3-hd' + h} /></g>`;
  }
  function Mvc({ ar }) {
    const [i, ctl] = useRun(MV.length, 2900), s = MV[i], b = s.b || [], t = k => s.a == null ? '' : s.a === k ? 'mov3-hot' : 'mov3-dim';
    const Bx = (k, x, y, w, n) => html`<g><rect x=${x} y=${y} width=${w} height="42" rx="8" className=${cx('mov3-bx', b.includes(k) && 'mov3-hot')} /><text x=${x + w / 2} y=${y + 26} textAnchor="middle">${n}</text></g>`;
    return html`<${Frame} showAr=${ar} en=${s.en} ar=${s.ar} bar=${html`<${RunBar} n=${MV.length} i=${i} ctl=${ctl} />`}>
      <svg className="mov3-svg" viewBox="0 0 300 206" role="img" aria-label="MVC: View to Model Get Data, Controller to Model Update Data, Controller to View Update Presentation">
        <${Arr} p=${[52, 134, 118, 50]} hot=${s.a === 0} /><${Arr} p=${[244, 134, 182, 50]} hot=${s.a === 1} /><${Arr} p=${[188, 156, 104, 156]} hot=${s.a === 2} />
        ${Bx('m', 98, 6, 104, 'Model')}${Bx('v', 6, 135, 96, 'View')}${Bx('c', 190, 135, 104, 'Controller')}
        <text x="70" y="88" textAnchor="end" className=${t(0)}>Get Data</text><text x="228" y="80" className=${t(1)}>Update</text><text x="228" y="98" className=${t(1)}>Data</text><text x="146" y="198" textAnchor="middle" className=${t(2)}>Update Presentation</text></svg></${Frame}>`;
  }

  /* ── section 3: a screen is a tree ── */
  const TR = [ // depth, tag, extra, rectangle on the phone, text
    [0, 'LinearLayout', 'vertical', [3, 3, 234, 112]], [1, 'TextView', '"Sign in"', [9, 9, 80, 24], 'Sign in'], [1, 'LinearLayout', 'horizontal', [9, 38, 222, 36]], [2, 'EditText', '', [14, 43, 140, 26], 'Ali'], [2, 'Button', '"Go"', [160, 43, 50, 26], 'Go'], [1, 'TextView', '"Help"', [9, 80, 60, 24], 'Help']];
  const isG = n => /Layout$/.test(n[1]), kidsOf = k => { const o = []; for (let j = k + 1; j < TR.length && TR[j][0] > TR[k][0]; j++) if (TR[j][0] === TR[k][0] + 1) o.push(j); return o; };
  const parOf = k => { for (let j = k - 1; j >= 0; j--) if (TR[j][0] < TR[k][0]) return j; return -1; };
  function Tree({ ar }) {
    const [k, setK] = useState(2), n = TR[k], kd = kidsOf(k), p = parOf(k), root = p < 0;
    const cap = isG(n) ? [`<b>A branch.</b> A layout: its parent class is <b>ViewGroup</b>. It is an <b>invisible</b> container with ${kd.length} children.${root ? ' This one is the root.' : ' It stands inside another ViewGroup, because a ViewGroup is also a View.'}`,
        `<b>ده فرع.</b> ده layout، يعني الـ class الأب بتاعه <b>ViewGroup</b>. صندوق <b>مش ظاهر</b> جواه ${kd.length} عناصر.${root ? ' وده أصل الشجرة.' : ' وهو نفسه جوه ViewGroup تاني، عشان الـ ViewGroup هو كمان View.'}`]
      : [`<b>A leaf.</b> A widget: its parent class is <b>View</b>. It draws itself in its rectangle and handles events. The container around it is the ${TR[p][2]} LinearLayout.`,
        `<b>دي ورقة.</b> دي widget، والـ class الأب بتاعها <b>View</b>. بترسم نفسها في مستطيل وبتستقبل الأحداث. واللي شايلها هو الـ LinearLayout الـ ${TR[p][2]}.`];
    return html`<${Frame} showAr=${ar} en=${cap[0]} ar=${cap[1]}><${Phone} w=${240} h=${118}>
        ${TR.map((x, j) => isG(x) ? html`<div key=${j} className="mov3-in" style=${Object.assign(at(...x[3]), j === k ? { opacity: 1, borderWidth: '2.5px', borderColor: 'var(--fig-k)' } : {})}></div>` : html`<button key=${j} aria-label=${'Select ' + x[1] + ' on the screen'} onClick=${() => setK(j)} className=${cx('mov3-v', x[1] === 'TextView' && 'mov3-label', x[1] === 'Button' && 'mov3-go', j === k && 'mov3-sel')} style=${at(...x[3])}>${x[4]}</button>`)}</${Phone}>
      <div className="mov3-tree" role="group" aria-label="View hierarchy">${TR.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${isG(x) ? 'mov3-grp' : ''} style=${{ marginLeft: px(x[0] * 22) }} onClick=${() => setK(j)}>${x[1]}${x[2] ? ' ' + x[2] : ''}</button>`)}</div></${Frame}>`;
  }

  /* ── section 4: one design, three screens ── */
  const SC = [[240, 320], [320, 480], [400, 640]], Z = 0.23, BW = 90, BH = 44, GAP = 16;   // example sizes; the design was made on the middle one
  const place = (W, H, lm) => { const [DW, DH] = SC[1], w = lm ? W : DW, h = lm ? H : DH; return [[GAP, GAP, w - 2 * GAP, 40], [w - GAP - BW, h - GAP - BH, BW, BH]]; };
  const verdict = (W, H, lm) => { const rs = place(W, H, lm), cut = rs.some(([x, y, w, h]) => x + w > W || y + h > H), [bx, by, bw, bh] = rs[1]; return cut ? 'cut' : W - bx - bw === GAP && H - by - bh === GAP ? 'ok' : 'off'; };
  function Screens({ ar }) {
    const [m, setM] = useState(0), lm = m === 1, W = { ok: ['in place', 'mov3-ok', '✓'], cut: ['cut off', 'mov3-no', '✗'], off: ['misplaced', 'mov3-no', '✗'] };
    const cap = lm ? ['The layout manager controls the locations: the box fills the width and the button stays in the corner <b>on every screen</b>.', 'الـ layout manager هو اللي بيتحكم في الأماكن: الخانة بتملى العرض والزرار في الركن <b>على أي شاشة</b>.']
      : ['<b>The problem.</b> Positions fixed for the middle phone: on the small one parts are cut off, on the large one the button floats in the middle of nowhere.', '<b>المشكلة:</b> أماكن ثابتة معمولة على الموبايل اللي في النص. على الصغير فيه حاجات اتقطعت، وعلى الكبير الزرار تايه.'];
    return html`<${Frame} showAr=${ar} en=${cap[0]} ar=${cap[1]}><${Tabs} label="Method" list=${['Fixed positions', 'Layout manager']} i=${m} set=${setM} />
      <div className="mov3-row">${SC.map(([w, h], j) => { const v = W[verdict(w, h, lm)]; return html`<div key=${j}><${Phone} w=${Math.round(w * Z)} h=${Math.round(h * Z)}>${place(w, h, lm).map((q, k) => html`<div key=${k} className=${cx('mov3-sh', k && 'mov3-k')} style=${at(...q.map(x => x * Z))}></div>`)}</${Phone}><span>${w} x ${h}</span><b className=${v[1]}>${v[2]} ${v[0]}</b></div>`; })}</div></${Frame}>`;
  }

  /* ── section 5: linear, relative, table ── */
  const RR = [['below A', 'under A, same left side', 'تحت A وعلى نفس الشمال'], ['right of A', 'beside A', 'جنب A على اليمين'], ['parent: right', 'at the right side of the parent', 'على يمين الـ parent'], ['parent: center', 'in the center of the parent', 'في نص الـ parent']], RA = [[10, 8], [120, 8], [10, 56]];
  const CELLS = [['Name', 'box'], ['Password', 'box'], ['Age', 'box']], cellW = t => t === 'box' ? 90 : t.length * 8 + 10;
  function Three({ ar }) {
    const [k, setK] = useState(0), [o, setO] = useState(0), [a, setA] = useState(0), [r, setR] = useState(0), [n, setN] = useState(1);
    const W = 240, H = 124, box = (x, y, w, h, t, cl) => html`<div key=${t + x + '-' + y} className=${cx('mov3-v', cl)} style=${Object.assign(at(x, y, w, h), { lineHeight: px(h - 4), textAlign: 'center', cursor: 'default' })}>${t === 'box' ? '' : t}</div>`;
    let draw, ctl, cap;
    if (k === 0) { draw = ['A', 'B', 'C'].map((t, j) => o ? box(8, 8 + j * 34, 62, 30, t, 'mov3-go') : box(8 + j * 68, 8, 62, 30, t, 'mov3-go')); ctl = html`<${Seg} label="Direction" list=${['horizontal', 'vertical']} i=${o} set=${setO} />`;
      cap = ['<b>Linear:</b> all children in <b>one direction</b>, a single horizontal or vertical row. Nobody says "relative to B" here.', 'الـ <b>Linear</b>: كل العناصر في <b>اتجاه واحد</b>، صف أفقي أو رأسي. ومفيش هنا "بالنسبة لـ B".']; }
    if (k === 1) { const [x, y] = RA[a], w = 56, h = 28, b = [[x, y + h + 4], [x + w + 6, y], [W - w - 6, y], [(W - w) / 2, (H - h) / 2]][r]; if (r === 2) b[1] = 90; draw = [box(x, y, w, h, 'A', 'mov3-label'), box(b[0], b[1], w, h, 'B', 'mov3-go mov3-sel')];
      ctl = html`<${Seg} label="Move A" list=${['1', '2', '3']} i=${a} set=${setA} /><div className="mov3-tabs" role="group" aria-label="Place B">${RR.map((q, j) => html`<button key=${j} aria-pressed=${String(r === j)} onClick=${() => setR(j)}>${q[0]}</button>`)}</div>`;
      cap = [`<b>Relative:</b> B is ${RR[r][1]}. ${r < 2 ? 'Move A and <b>B follows</b>.' : 'Move A: B does not care, its reference is the <b>parent</b>.'}`, `الـ <b>Relative</b>: العنصر B ${RR[r][2]}. ${r < 2 ? 'حرّك A هتلاقي <b>B ماشي وراه</b>.' : 'حرّك A مش هيفرق معاه، لأن مرجعه هو <b>الـ parent</b>.'}`]; }
    if (k === 2) { const rows = CELLS.slice(0, n + 1), cw = [0, 1].map(j => Math.max(...rows.map(q => cellW(q[j])))); draw = rows.flatMap((q, i) => q.map((t, j) => box(8 + (j ? cw[0] + 8 : 0), 8 + i * 36, cw[j], 30, t, t === 'box' ? '' : 'mov3-label')));
      ctl = html`<${Seg} label="Rows" list=${['1', '2', '3']} i=${n} set=${setN} />`; cap = ['<b>Table:</b> rows and columns. Each column is as wide as its <b>widest cell</b> ‡, so the boxes line up. Great for labels and entries.', 'الـ <b>Table</b>: صفوف وأعمدة. كل عمود على قد <b>أعرض خانة</b> فيه ‡، فالخانات بتيجي تحت بعض بالمسطرة. حلو للـ labels وخانات الكتابة.']; }
    return html`<${Frame} showAr=${ar} en=${cap[0]} ar=${cap[1]}><${Tabs} label="Layout" list=${['Linear', 'Relative', 'Table']} i=${k} set=${setK} /><${Phone} w=${W} h=${H}>${draw}</${Phone}>${ctl}</${Frame}>`;
  }

  /* ── section 9: the playground. A small LinearLayout engine: measure along the direction, share the extra by weight, then place by gravity ── */
  const PW = 240, PH = 136, NAME = ['LinearLayout', 'TextView', 'EditText', 'Button'], TXT = ['User Name', 'Ali', 'Go'], CW = [72, 40, 20], CH = 18;
  const PAR = [['orientation', ['horizontal', 'vertical']], ['gravity', [null, 'center', 'right', 'bottom']], ['padding', [0, 8, 20]]];
  const KID = [['layout_width', ['wrap_content', 'match_parent', 100]], ['layout_weight', [0, 1, 2]], ['layout_gravity', [null, 'center', 'right', 'bottom']], ['layout_margin', [0, 6, 14]], ['gravity', [null, 'center', 'right']], ['padding', [6, 14, 0]]];
  const START = () => [{ orientation: 'horizontal', gravity: null, padding: 8 }, ...[0, 1, 2].map(() => ({ layout_width: 'wrap_content', layout_weight: 0, layout_gravity: null, layout_margin: 0, gravity: null, padding: 6 }))];
  function solve(st) {
    const P = st[0], hz = P.orientation === 'horizontal', M = (hz ? PW : PH) - 2 * P.padding, C = (hz ? PH : PW) - 2 * P.padding, ks = st.slice(1);
    const fit = (spec, nat, room) => spec === 'match_parent' ? room : typeof spec === 'number' ? spec : Math.min(nat, room);
    let used = 0, tw = 0;
    const o = ks.map((k, i) => { const m = 2 * k.layout_margin, w = CW[i] + 2 * k.padding, h = CH + 2 * k.padding; tw += k.layout_weight;
      const main = fit(hz ? k.layout_width : 'wrap_content', hz ? w : h, Math.max(0, M - (tw ? 0 : used) - m)), cross = fit(hz ? 'wrap_content' : k.layout_width, hz ? h : w, Math.max(0, C - m)); used += main + m; return { main, cross, nat: main }; });
    const extra = M - used; if (tw) o.forEach((x, i) => { x.main = Math.max(0, x.main + extra * ks[i].layout_weight / tw); });
    const total = o.reduce((s, x, i) => s + x.main + 2 * ks[i].layout_margin, 0), rest = Math.max(0, M - total), g = P.gravity;
    let pos = P.padding + (g === 'center' ? rest / 2 : g === (hz ? 'right' : 'bottom') ? rest : 0);
    o.forEach((x, i) => { const m = ks[i].layout_margin, lg = ks[i].layout_gravity || g, free = C - x.cross - 2 * m, cr = P.padding + m + (lg === 'center' ? free / 2 : lg === (hz ? 'bottom' : 'right') ? free : 0), ma = pos + m; pos = ma + x.main + m; x.free = free;
      Object.assign(x, hz ? { x: ma, y: cr, w: x.main, h: x.cross } : { x: cr, y: ma, w: x.cross, h: x.main }); });
    return { hz, M, C, extra, tw, rest, o };
  }
  const textAt = (k, i, b) => { const g = k.gravity || (i === 2 ? 'center' : null), fx = b.w - CW[i] - 2 * k.padding, fy = b.h - CH - 2 * k.padding; return { left: px(k.padding - 1.6 + (g === 'center' ? fx / 2 : g === 'right' ? fx : 0)), top: px(k.padding - 1.6 + (g === 'center' || (i === 1 && !k.gravity) ? fy / 2 : 0)) }; };
  function say(st, sel, key, S) {
    const P = st[0], hz = S.hz, row = hz ? ['the row', 'الصف'] : ['the column', 'العمود'];
    if (!key) return ['<b>Tap an underlined value</b> in the XML. It changes, and the phone draws the new layout. Tap a widget to open its XML.', '<b>اضغط على أي قيمة تحتها خط</b> في الـ XML. القيمة هتتغير والموبايل هيرسم من جديد. واضغط على أي عنصر تفتح الـ XML بتاعه.'];
    if (!sel) {
      if (key === 'orientation') return hz ? ['<b>horizontal</b>: the children stand beside each other, in one row.', 'القيمة <b>horizontal</b>: العناصر جنب بعض في صف واحد.'] : ['<b>vertical</b>: the children stand under each other, in one column.', 'القيمة <b>vertical</b>: العناصر تحت بعض في عمود واحد.'];
      if (key === 'padding') return [`The children start <b>${P.padding}dp</b> inside the border. A match_parent width is now ${PW} - ${P.padding} - ${P.padding} = <b>${PW - 2 * P.padding}dp</b> at most.`, `العناصر بتبدأ بعد <b>${P.padding}dp</b> من الحد. وأكبر عرض لـ match_parent بقى:${L(`${PW} - ${P.padding} - ${P.padding} = ${PW - 2 * P.padding}dp`)}`];
      return P.gravity ? [`<b>gravity on the layout</b> moves its <b>content</b>, and its content is the children. They go to: <b>${P.gravity}</b>.`, `الـ <b>gravity على الـ layout</b> بتحرك <b>اللي جواه</b>، واللي جواه هو العناصر. راحوا على <b>${P.gravity}</b>.`] : ['No gravity written: the children are <b>left- and top-aligned</b>, the default.', 'مفيش gravity مكتوبة: العناصر <b>شمال وفوق</b>، وده الـ default.'];
    }
    const i = sel - 1, k = st[sel], b = S.o[i], n = NAME[sel];
    if (key === 'layout_width') {
      if (k.layout_width === 100) return [`<b>100dp</b>: exactly this width, whatever the text is.${hz && k.layout_weight ? ' (The weight then adds its share.)' : ''}`, `القيمة <b>100dp</b>: العرض ده بالظبط، مهما كان الكلام.${hz && k.layout_weight ? ' (وبعدها الـ weight يزود نصيبه.)' : ''}`];
      if (k.layout_width === 'wrap_content') return [`<b>wrap_content</b>: natural width = text ${CW[i]} + padding ${k.padding} + ${k.padding} = <b>${CW[i] + 2 * k.padding}dp</b>.`, `القيمة <b>wrap_content</b>: على قد المحتوى:${L(`${CW[i]} + ${k.padding} + ${k.padding} = ${CW[i] + 2 * k.padding}dp`)}`];
      if (hz && S.tw) return ['<b>match_parent together with weight</b> in one row fights over the same space. Set the weights back to 0 to see it clearly.', 'لما <b>match_parent والـ weight</b> يبقوا في نفس الصف بيتخانقوا على نفس المساحة. رجّع الـ weight صفر عشان تشوفها واضحة.'];
      const lost = hz && S.o.slice(sel).some(x => x.w < 1);
      return [`<b>match_parent</b>: as big as the parent allows, here <b>${r1(b.w)}dp</b>.${lost ? ' In a row it eats the rest, so what comes after it has <b>no room</b>.' : ''}`, `القيمة <b>match_parent</b>: على قد ما الـ parent يسمح، وهنا <b>${r1(b.w)}dp</b>.${lost ? ' وفي الصف بياخد كل الباقي، فاللي بعده <b>ملوش مكان</b>.' : ''}`];
    }
    if (key === 'layout_weight') {
      if (!k.layout_weight) return ['<b>0 is the default</b>: this widget is not stretched.', 'القيمة <b>0 هي الـ default</b>: العنصر ده مش هيتمدد.'];
      if (S.extra <= 0) return ['There is <b>no extra space</b> to share: the row is already full.', '<b>مفيش مساحة زيادة</b> تتقسم: المكان مليان أصلًا.'];
      return [`Extra ${hz ? 'width' : 'height'} = ${r1(S.extra)}dp. This one gets ${r1(S.extra)} x ${k.layout_weight}/${S.tw} = <b>${r1(S.extra * k.layout_weight / S.tw)}dp</b> more.`, `ده نصيبه من ${hz ? 'العرض' : 'الطول'} الزيادة:${L(`${r1(S.extra)} x ${k.layout_weight}/${S.tw} = ${r1(S.extra * k.layout_weight / S.tw)}dp`)}`];
    }
    if (key === 'layout_gravity') {
      const g = k.layout_gravity; if (!g) return ['Not written: the widget stays where its parent puts it, <b>left and top</b> by default.', 'مش مكتوبة: العنصر مكان ما الـ parent حاطه، والـ default <b>شمال وفوق</b>.'];
      if (g === (hz ? 'right' : 'bottom')) return [`<b>No effect here ‡.</b> In a ${P.orientation} LinearLayout the place along ${row[0]} is already taken care of. Try another value, or change the orientation.`, `<b>ملهاش تأثير هنا ‡.</b> في الـ LinearLayout الـ ${P.orientation}، المكان على طول ${row[1]} محسوم بالترتيب. جرب قيمة تانية أو غيّر الـ orientation.`];
      if (b.free < 1) return ['The widget already fills the whole width, so it has <b>no room to move</b>. Set layout_width to wrap_content.', 'العنصر مالي العرض كله، ف<b>مفيش مكان يتحرك فيه</b>. خلي العرض wrap_content.'];
      return [`The <b>${n} itself</b> moves inside its parent: <b>${g}</b>. Its text does not move inside it.`, `الـ <b>${n} نفسه</b> اتحرك جوه الـ parent: <b>${g}</b>. والكلام جواه متحركش.`];
    }
    if (key === 'layout_margin') return k.layout_margin ? [`<b>${k.layout_margin}dp of empty space outside</b> the border, on all four sides. It moves away from its neighbours.`, `<b>مسافة ${k.layout_margin}dp بره</b> حدود العنصر، من الأربع نواحي. فبعد عن اللي جنبه.`] : ['No margin: widgets are <b>tightly packed</b> by default.', 'من غير margin: العناصر <b>لازقة في بعض</b>، وده الطبيعي.'];
    if (key === 'padding') return [`Space <b>inside</b>, between the border and the text. Natural height = ${k.padding} + ${CH} + ${k.padding} = <b>${CH + 2 * k.padding}dp</b>.`, `مسافة <b>جوه</b>، بين الحد والكلام. والطول الطبيعي:${L(`${k.padding} + ${CH} + ${k.padding} = ${CH + 2 * k.padding}dp`)}`];
    if (!k.gravity) return i === 2 ? ['Not written: a Button centers its text by itself ‡.', 'مش مكتوبة: الـ Button بيوسّط الكلام لوحده ‡.'] : ['Not written: the <b>text</b> starts at the left of its box.', 'مش مكتوبة: <b>الكلام</b> بيبدأ من شمال الصندوق بتاعه.'];
    if (b.w - CW[i] - 2 * k.padding < 1) return ['The box is only as wide as its text, so the text has <b>nowhere to go</b>. Make layout_width match_parent, then look again.', 'الصندوق على قد الكلام بالظبط، فالكلام <b>ملوش مكان يتحرك</b>. خلي العرض match_parent وبص تاني.'];
    return [`The <b>text moves inside</b> the ${n}: <b>${k.gravity}</b>. The box itself does not move.`, `<b>الكلام اتحرك جوه</b> الـ ${n}: <b>${k.gravity}</b>. والصندوق نفسه مكانه.`];
  }
  const show = (k, v) => v === null ? null : typeof v === 'number' && k !== 'layout_weight' ? v + 'dp' : String(v);
  function Play({ ar }) {
    const [st, setSt] = useState(START), [sel, setSel] = useState(0), [key, setKey] = useState(''), S = solve(st), T = say(st, sel, key, S), P = st[0], attrs = sel ? KID : PAR;
    const next = (k, vals) => { setSt(st.map((x, j) => j === sel ? Object.assign({}, x, { [k]: vals[(vals.indexOf(x[k]) + 1) % vals.length] }) : x)); setKey(k); }, open = j => { setSel(j); setKey(''); };
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]} bar=${html`<div className="fig-bar"><span className="mov3-n">screen ${PW} x ${PH} dp</span><span className="grow"></span><button className="fig-btn" onClick=${() => { setSt(START()); open(0); }}>↻ Reset</button></div>`}>
      <${Phone} w=${PW} h=${PH}>${P.padding ? html`<div className="mov3-in" style=${at(P.padding, P.padding, PW - 2 * P.padding, PH - 2 * P.padding)}></div>` : null}
        ${S.o.map((b, i) => b.w < 1 || b.h < 1 ? null : html`<button key=${i} aria-label=${'Open the XML of ' + NAME[i + 1]} onClick=${() => open(i + 1)} className=${cx('mov3-v', i === 0 && 'mov3-label', i === 2 && 'mov3-go', sel === i + 1 && 'mov3-sel')} style=${at(b.x, b.y, b.w, b.h)}><span style=${textAt(st[i + 1], i, b)}>${TXT[i]}</span></button>`)}</${Phone}>
      <${Tabs} label="Element" list=${['Layout', 'TextView', 'EditText', 'Button']} i=${sel} set=${open} />
      <div className="mov3-xml"><div>${'<' + NAME[sel]}</div>
        ${attrs.map(([k, vals]) => { const v = show(k, st[sel][k]); return html`<button key=${sel + k} className=${key === k ? 'mov3-last' : ''} onClick=${() => next(k, vals)} aria-label=${`android:${k}, now ${v || 'not written'}. Change it`}>${v === null ? html`<i>android:${k}</i> <b>not written</b>` : html`<span>android:${k}="<b>${v}</b>"</span>`}</button>`; })}
        ${sel ? html`<div>android:layout_height="wrap_content"</div><div>/></div>` : html`<div>... ></div>`}</div></${Frame}>`;
  }

  /* ── section 10: the fill model on the 320 wide slide screen ── */
  function Fill({ ar }) {
    const [m, setM] = useState(2), [p, setP] = useState(1), [t, setT] = useState(0), pad = [0, 4, 20][p], tx = ['Go', 'User Name'][t], nat = [28, 90][t] + 12, room = 320 - 2 * pad, w = [125, nat, room][m], z = 0.76;
    const cap = [[`<b>125dip</b>: a specific dimension. The text and the parent do not change it.`, 'القيمة <b>125dip</b>: مقاس محدد. لا الكلام ولا الـ parent بيغيره.'],
      [`<b>wrap_content</b>: just the natural space: text ${nat - 12} + 6 + 6 of the widget's own padding. Change the text and look.`, `القيمة <b>wrap_content</b>: المساحة الطبيعية بس، يعني الكلام ${nat - 12} و 6 من كل ناحية padding بتاعه. غيّر الكلام وبص.`],
      ['<b>match_parent</b> (old name fill_parent): the parent minus the padding of the parent, on <b>both</b> sides.', 'القيمة <b>match_parent</b> (اسمها القديم fill_parent): الـ parent ناقص الـ padding بتاعه من <b>الناحيتين</b>.']][m];
    return html`<${Frame} showAr=${ar} en=${cap[0]} ar=${cap[1]}><${Seg} label="Its width" list=${['125dip', 'wrap', 'match']} i=${m} set=${setM} /><${Seg} label="Parent padding" list=${['0', '4dip', '20dip']} i=${p} set=${setP} /><${Seg} label="Its text" list=${['Go', 'User Name']} i=${t} set=${setT} />
      <${Phone} w=${Math.round(320 * z)} h=${84}><div className="mov3-in" style=${at(pad * z, pad * z, room * z, 84 - 2 * pad * z)}></div><div className="mov3-v mov3-go mov3-sel" style=${Object.assign(at(pad * z, pad * z + 4, w * z, 30), { textAlign: 'center', lineHeight: '27px', cursor: 'default' })}>${tx}</div></${Phone}>
      <div className="mov3-cal">${['width = 125', `width = ${nat - 12} + 6 + 6 = ${nat}`, `width = 320 - ${pad} - ${pad} = ${room}`][m]}</div></${Frame}>`;
  }

  /* ── section 12: weight with numbers ── */
  function Weight({ ar }) {
    const [ws, setW] = useState([1, 2, 1]), [z, setZ] = useState(0), H = 480, nat = z ? 0 : 40, sum = ws.reduce((a, b) => a + b, 0), extra = H - 3 * nat, sh = ws.map(w => sum ? extra * w / sum : 0), fin = sh.map(x => nat + x), k = 1 / 3;
    let y = 0; const tops = fin.map(f => { const t = y; y += f; return t; }), top = ws.indexOf(Math.max(...ws));
    const cap = !sum ? [`All weights are 0, the default. Nobody is stretched, and ${extra} px stay empty.`, `كل الأوزان صفر، وده الـ default. محدش اتمدد، وفيه ${extra} pixel فاضيين.`]
      : z ? [`Natural height 0dp ‡: now the <b>whole</b> 480 is shared. ${'ABC'[top]} gets ${ws[top]}/${sum} of the column.`, `الطول الطبيعي 0dp ‡: كده الـ 480 <b>كلها</b> بتتقسم. العنصر ${'ABC'[top]} خد ${ws[top]} من ${sum}.`]
      : [`Extra = 480 - 3 x 40 = <b>360</b>. ${'ABC'[top]}: 40 + 360 x ${ws[top]}/${sum} = <b>${r1(fin[top])}</b>. The colored part is the share.`, `الزيادة 360 بعد ما كل واحد خد 40. والجزء الملون هو النصيب:${L(`${'ABC'[top]} = 40 + 360 x ${ws[top]}/${sum} = ${r1(fin[top])}`)}`];
    return html`<${Frame} showAr=${ar} en=${cap[0]} ar=${cap[1]}><${Seg} label="Natural height" list=${['40 each', '0dp']} i=${z} set=${setZ} />
      <div className="mov3-st">${ws.map((w, j) => html`<div key=${j}><button aria-label=${'Less weight for ' + 'ABC'[j]} disabled=${!w} onClick=${() => setW(ws.map((x, i) => i === j ? x - 1 : x))}>−</button><span>${'ABC'[j]}: ${w}</span><button aria-label=${'More weight for ' + 'ABC'[j]} disabled=${w > 2} onClick=${() => setW(ws.map((x, i) => i === j ? x + 1 : x))}>+</button></div>`)}</div>
      <div className="mov3-two"><${Phone} w=${84} h=${160}>${fin.map((f, j) => f ? html`<div key=${j} className="mov3-w3" style=${{ top: px(tops[j] * k), height: px(f * k) }}><i style=${{ height: px(sh[j] * k) }}></i><b>${'ABC'[j]}</b></div>` : null)}</${Phone}>
        <div className="mov3-tb">${['', 'own', '+ share', '= px'].map((x, j) => html`<span key=${'h' + j} className="mov3-h">${x}</span>`)}${ws.flatMap((w, j) => [`${'ABC'[j]} (${w})`, nat, r1(sh[j]), r1(fin[j])].map((x, q) => html`<span key=${j + '-' + q}>${x}</span>`))}</div></div></${Frame}>`;
  }

  /* ── section 13: gravity against layout_gravity ── */
  const GR = ['left', 'center', 'right'];
  function Gravity({ ar }) {
    const [g, setG] = useState(1), [l, setL] = useState(0), [w, setW] = useState(0), W = 240, bw = 130, tw = 24, X = (W - 12 - bw) * l / 2 + 6, tx = 6 + (bw - 12 - tw) * g / 2;
    const cap = w === 0 ? [`<b>gravity="${GR[g]}"</b>: the <b>text</b> goes ${GR[g]} inside the button. The button stands still.`, `هنا <b>gravity</b> بقيمة ${GR[g]}: <b>الكلام</b> اتحرك جوه الزرار، والزرار نفسه ثابت.`]
      : [`<b>layout_gravity="${GR[l]}"</b>: the <b>button</b> goes ${GR[l]} inside its parent. The text keeps its place in the button.`, `هنا <b>layout_gravity</b> بقيمة ${GR[l]}: <b>الزرار</b> اتحرك جوه الـ parent، والكلام مكانه جوه الزرار.`];
    return html`<${Frame} showAr=${ar} en=${cap[0]} ar=${cap[1]}><${Seg} label="gravity" list=${GR} i=${g} set=${j => { setG(j); setW(0); }} /><${Seg} label="layout_gravity" list=${GR} i=${l} set=${j => { setL(j); setW(1); }} />
      <${Phone} w=${W} h=${84}><div className=${cx('mov3-v mov3-go', w === 1 && 'mov3-sel')} style=${Object.assign(at(X, 22, bw, 40), { cursor: 'default' })}><span style=${{ left: px(tx - 1.6), top: '9px', width: px(tw), textAlign: 'center', color: w ? '' : 'var(--fig-k)', fontWeight: 800 }}>Go</span></div></${Phone}>
      <div className="mov3-xml"><div>${'<Button'}</div><div>${` android:gravity="${GR[g]}"`}</div><div>${` android:layout_gravity="${GR[l]}"`}</div><div>${' ... />'}</div></div></${Frame}>`;
  }

  /* ── section 14: margin outside, padding inside ── */
  function BoxModel({ ar }) {
    const [m, setM] = useState(1), [p, setP] = useState(2), [k, setK] = useState('p'), M = [0, 6, 20][m], P = [0, 10, 30][p], cw = 56, ch = 20, W = 240, h = ch + 2 * P, w = cw + 2 * P, H = 22 + 2 * M + h + 22, y0 = 22 + M, x0 = (W - w) / 2;
    const cap = k === 'p' ? [`<b>Padding ${P}dp</b> is inside the border: the widget itself is now ${h}dp high.`, `الـ <b>padding ${P}dp</b> جوه الحد: العنصر نفسه بقى طوله <bdi dir="ltr">${h}dp</bdi>.`] : [`<b>Margin ${M}dp</b> is outside the border: the neighbours stand ${M}dp away, and the height stays ${h}dp.`, `الـ <b>margin ${M}dp</b> بره الحد: الجيران بعدوا <bdi dir="ltr">${M}dp</bdi>، والطول زي ما هو <bdi dir="ltr">${h}dp</bdi>.`];
    return html`<${Frame} showAr=${ar} en=${cap[0]} ar=${cap[1]}><${Seg} label="margin" list=${['0', '6dip', '20dip']} i=${m} set=${j => { setM(j); setK('m'); }} /><${Seg} label="padding" list=${['0', '10dip', '30dip']} i=${p} set=${j => { setP(j); setK('p'); }} />
      <div style=${{ position: 'relative', width: px(W), height: '166px', margin: '0 auto' }}><div style=${{ position: 'absolute', left: 0, right: 0, top: px((166 - H) / 2) }}>
        <div className="mov3-nb" style=${{ top: 0 }}>other widget</div>${M ? html`<div className="mov3-mg" style=${at(x0 - M, 22, w + 2 * M, h + 2 * M)}></div>` : null}<div className="mov3-pd" style=${at(x0, y0, w, h)}></div><div className="mov3-ct" style=${at(x0 + P, y0 + P, cw, ch)}>text</div><div className="mov3-nb" style=${{ top: px(H - 22) }}>other widget</div></div></div>
      <div className="mov3-key"><span><i style=${{ background: 'color-mix(in srgb, var(--fig-k) 30%, var(--paper))' }}></i>padding</span><span><i style=${{ borderStyle: 'dashed', borderColor: 'var(--pen)' }}></i>margin</span></div>
      <div className="mov3-cal">height = ${P} + ${ch} + ${P} = ${h}dp</div></${Frame}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'mo-3-mvc': Mvc, 'mo-3-tree': Tree, 'mo-3-screens': Screens, 'mo-3-three': Three, 'mo-3-play': Play, 'mo-3-fill': Fill, 'mo-3-weight': Weight, 'mo-3-gravity': Gravity, 'mo-3-box': BoxModel });
})();

/* ── part L4 ── */
// Mobile Application Development visuals, Lecture 4: CheckBox / RadioGroup / Spinner / Switch live, setContentView before findViewById, one listener for two buttons,
// makeText against show, the login trace, read-convert-calculate-show, two fragments on a tablet and a handset, the fragment transaction with and without commit, listener against receiver.
(function () {
  const { useState, useEffect } = React;
  const { html, Cap, calm } = window.FIGKIT;
  const CSS = `
.mov4-w{ max-width:440px; margin:0 auto; color:var(--ink); display:grid; gap:8px; } .mov4-w > *{ min-width:0; }
.mov4-tabs{ display:flex; gap:4px; } .mov4-tabs button, .mov4-b{ flex:1 1 auto; min-width:0; font:700 .78rem/1.15 var(--body); min-height:32px; padding:4px 4px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.mov4-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; } .mov4-tabs button:disabled, .mov4-b:disabled{ opacity:.4; cursor:default; }
.mov4-b{ border-color:var(--graphite); background:var(--paper-2); } .mov4-b:not(:disabled):hover{ border-color:var(--fig-k); } .mov4-b.mov4-hit{ border-color:var(--fig-k); box-shadow:0 0 0 2px var(--fig-k); }
.mov4-seg{ display:grid; grid-template-columns:92px minmax(0,1fr); gap:6px; align-items:center; font:600 .78rem/1.2 var(--body); }
.mov4-n{ font:600 .78rem/1 var(--body); color:var(--graphite); font-variant-numeric:tabular-nums; }
.mov4-code{ font:500 .78rem/1.42 var(--mono); font-variant-ligatures:none; background:var(--paper); border:1.5px solid var(--line); border-radius:8px; padding:4px 0; white-space:pre; overflow:hidden; } .mov4-code > div{ padding:0 4px; border-left:4px solid transparent; min-height:1.42em; }
.mov4-code > div.mov4-on{ background:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); border-color:var(--fig-k); font-weight:700; } .mov4-code > div.mov4-off{ opacity:.4; text-decoration:line-through; } .mov4-code > div.mov4-bad{ background:color-mix(in srgb, var(--pen) 16%, var(--paper)); border-color:var(--pen); }
.mov4-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; align-items:start; } .mov4-two > *{ min-width:0; }
.mov4-cell{ border:1.6px solid var(--graphite); border-radius:10px; background:var(--paper); padding:6px 7px; min-height:116px; box-sizing:border-box; display:grid; align-content:start; gap:2px; font:600 .78rem/1.2 var(--body); } .mov4-cell > b{ font:800 .8rem/1.3 var(--body); color:var(--fig-k); }
.mov4-opt{ display:flex; align-items:center; gap:7px; width:100%; min-height:28px; padding:0 2px; border:0; background:none; color:var(--ink); font:600 .8rem/1.1 var(--body); text-align:left; cursor:pointer; } .mov4-opt i{ flex:none; width:15px; height:15px; border:2px solid var(--graphite); border-radius:4px; box-sizing:border-box; display:grid; place-items:center; font:800 11.5px/1 var(--body); color:#fff; } .mov4-opt.mov4-r i{ border-radius:50%; }
.mov4-opt[aria-checked="true"] i{ background:var(--fig-s); border-color:var(--fig-s); } .mov4-opt.mov4-r[aria-checked="true"] i{ background:radial-gradient(circle, var(--fig-k) 42%, var(--paper) 48%); border-color:var(--fig-k); }
.mov4-drop{ border:1.5px solid var(--graphite); border-radius:7px; } .mov4-drop .mov4-opt{ justify-content:space-between; padding:0 7px; } .mov4-drop .mov4-opt + .mov4-opt{ border-top:1px solid var(--line); min-height:25px; }
.mov4-sw{ width:44px; height:24px; border-radius:99px; border:0; padding:3px; background:var(--graphite); cursor:pointer; text-align:left; } .mov4-sw i{ display:block; width:18px; height:18px; border-radius:50%; background:var(--paper); } .mov4-sw[aria-checked="true"]{ background:var(--fig-s); } .mov4-sw[aria-checked="true"] i{ margin-left:20px; }
.mov4-ph{ box-sizing:border-box; border:3px solid var(--graphite); border-radius:14px; background:var(--paper); overflow:hidden; position:relative; font:600 .78rem/1.25 var(--body); min-width:0; } .mov4-ph > b{ display:block; background:var(--fig-s); color:#fff; padding:4px 8px; font:700 .76rem/1.2 var(--body); white-space:nowrap; overflow:hidden; } .mov4-ph.mov4-dead{ opacity:.42; border-style:dashed; } .mov4-in{ padding:7px 8px; display:grid; gap:6px; align-content:start; }
.mov4-toast{ justify-self:center; border-radius:99px; background:var(--ink); color:var(--paper); padding:5px 11px; font:600 .76rem/1.2 var(--body); text-align:center; } .mov4-toast.mov4-none{ visibility:hidden; }
.mov4-edit{ border-bottom:2px solid var(--graphite); padding:2px 3px; font:600 .8rem/1.3 var(--mono); }
.mov4-var{ border:1.6px solid var(--line); border-radius:7px; background:var(--paper); padding:5px 7px; font:600 .78rem/1.3 var(--mono); overflow-wrap:anywhere; } .mov4-var small{ display:block; font:700 .75rem/1.25 var(--body); color:var(--graphite); } .mov4-var.mov4-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 16%, var(--paper)); } .mov4-var.mov4-bad{ border-color:var(--pen); } .mov4-var.mov4-dim{ opacity:.4; border-style:dashed; }
.mov4-tl{ position:relative; height:16px; border-radius:5px; background:var(--line); overflow:hidden; } .mov4-tl i{ position:absolute; top:0; bottom:0; left:0; background:var(--fig-s); } .mov4-col{ display:grid; gap:6px; align-content:start; }
.mov4-frag{ border:2px dashed var(--fig-k); border-radius:8px; padding:5px; display:grid; gap:4px; align-content:start; } .mov4-frag > small, .mov4-lab{ font:700 .75rem/1.2 var(--body); color:var(--graphite); } .mov4-frag .mov4-b{ min-height:28px; padding:2px; } .mov4-g2{ display:grid; grid-template-columns:1fr 1fr; gap:4px; } .mov4-nav{ display:grid; place-items:center; background:var(--paper-2); font:700 .75rem/1.15 var(--body); text-align:center; }
.mov4-sec{ border-radius:7px; min-height:42px; display:grid; place-items:center; font:800 .84rem/1.2 var(--body); border:1.5px solid var(--graphite); }
.mov4-ear{ border:2px solid var(--line); border-radius:9px; background:var(--paper); padding:7px 8px; font:600 .78rem/1.3 var(--body); min-height:78px; box-sizing:border-box; } .mov4-ear b{ display:block; font-weight:800; } .mov4-ear code{ font:700 .76rem/1.3 var(--mono); overflow-wrap:anywhere; } .mov4-ear.mov4-ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .mov4-ear.mov4-dim{ border-style:dashed; }
`;
  if (!document.getElementById('mov4-css')) { const s = document.createElement('style'); s.id = 'mov4-css'; s.textContent = CSS; document.head.appendChild(s); }
  const cx = (...a) => a.filter(Boolean).join(' ');
  const c = s => `<bdi dir="ltr"><code>${s}</code></bdi>`;
  const Tabs = ({ list, i, set, label }) => html`<div className="mov4-tabs" role="group" aria-label=${label}>${list.map((x, j) => html`<button key=${j} aria-pressed=${String(i === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Seg = p => html`<div className="mov4-seg"><span>${p.label}</span><${Tabs} ...${p} /></div>`;
  const Code = ({ lines, on = [], off = [], bad = [] }) => html`<div className="mov4-code">${lines.map((l, j) => html`<div key=${j} className=${cx(on.includes(j) && 'mov4-on', off.includes(j) && 'mov4-off', bad.includes(j) && 'mov4-bad')}>${l}</div>`)}</div>`;
  const Frame = ({ en, ar, showAr, bar, children }) => html`<figure className="fig"><div className="fig-stage"><div className="mov4-w" dir="ltr">${children}</div></div><${Cap} en=${en} ar=${ar} showAr=${showAr} />${bar}</figure>`;
  const Var = ({ name, v, cls }) => html`<div className=${cx('mov4-var', cls && 'mov4-' + cls)}><small>${name}</small>${v}</div>`;
  const Toast = ({ text }) => html`<span className=${cx('mov4-toast', !text && 'mov4-none')}>${text || '.'}</span>`;
  function useRun(n, ms = 2400) {
    const [i, setI] = useState(calm() ? 1e6 : 0), [play, setPlay] = useState(!calm()), j = Math.min(i, n - 1);
    useEffect(() => { if (!play) return; if (j >= n - 1) { setPlay(false); return; } const t = setTimeout(() => setI(j + 1), ms); return () => clearTimeout(t); }, [j, play, n]);
    return [j, { go: k => { setPlay(false); setI(k); }, replay: () => { setI(0); setPlay(!calm()); } }];
  }
  const RunBar = ({ n, i, ctl }) => html`<div className="fig-bar"><span className="mov4-n">Step ${i + 1} / ${n}</span><span className="grow"></span>
    <button className="fig-btn" onClick=${() => ctl.go(Math.max(0, i - 1))} disabled=${i === 0} aria-label="Previous step">‹ Back</button>
    <button className="fig-btn" onClick=${() => ctl.go(Math.min(n - 1, i + 1))} disabled=${i === n - 1} aria-label="Next step">Next ›</button>
    <button className="fig-btn" onClick=${ctl.replay}>↻ Replay</button></div>`;

  /* ── section 0: four ways to choose ── */
  function Choose({ ar }) {
    const [ch, setCh] = useState([true, false, false]), [r, setR] = useState(-1), [sp, setSp] = useState(0), [open, setOpen] = useState(false), [sw, setSw] = useState(false);
    const [cap, setCap] = useState(['Tap everything. Then try to <b>uncheck</b> a radio button.', 'اضغط على كل حاجة. وبعدها جرب <b>تشيل</b> اختيار الـ radio button.']);
    const H = ['Music', 'Sport', 'Reading'], G = ['Small', 'Medium', 'Large'], Z = ['Cairo', 'Giza', 'Aswan'];
    const tick = j => { const n = ch.map((x, k) => k === j ? !x : x), t = n.filter(Boolean).length; setCh(n); setCap([`CheckBoxes are independent: <b>${t}</b> of 3 selected now, and every one can be unchecked.`, `كل CheckBox لوحده: دلوقتي <b>${t}</b> من 3 متعلمين، وتقدر تشيل أي واحد.`]); };
    const radio = j => { setCap(j === r ? ['<b>Nothing happens.</b> A radio button cannot be unchecked once the user checked it.', '<b>مفيش حاجة حصلت.</b> الـ radio button بعد ما تختاره ماتقدرش تشيله بالضغط عليه.'] : r < 0 ? ['One is selected. Now tap <b>the same one</b> again.', 'اخترت واحد. اضغط تاني على <b>نفس الواحد</b>.'] : [`${G[r]} was cleared only because you chose <b>${G[j]}</b>: one option per RadioGroup.`, `الاختيار القديم اتشال بس عشان اخترت <b>${G[j]}</b>. الـ RadioGroup فيه اختيار واحد.`]); setR(j); };
    const Opt = ({ on, t, go, rad }) => html`<button className=${cx('mov4-opt', rad && 'mov4-r')} role=${rad ? 'radio' : 'checkbox'} aria-checked=${String(on)} onClick=${go}><i>${on && !rad ? '✓' : ''}</i>${t}</button>`;
    return html`<${Frame} showAr=${ar} en=${cap[0]} ar=${cap[1]}><div className="mov4-two">
      <div className="mov4-cell"><b>CheckBox</b>${H.map((x, j) => html`<${Opt} key=${j} t=${x} on=${ch[j]} go=${() => tick(j)} />`)}</div>
      <div className="mov4-cell"><b>RadioGroup</b>${G.map((x, j) => html`<${Opt} key=${j} t=${x} on=${r === j} rad=${true} go=${() => radio(j)} />`)}</div>
      <div className="mov4-cell"><b>Spinner</b><div className="mov4-drop"><button className="mov4-opt" aria-expanded=${String(open)} onClick=${() => { setOpen(!open); setCap(['A Spinner is a <b>drop-down menu</b>: one option, and it saves space while it is closed.', 'الـ Spinner <b>قايمة منسدلة</b>: اختيار واحد، وبتوفر مساحة وهي مقفولة.']); }}><span>${Z[sp]}</span><span>${open ? '▴' : '▾'}</span></button>${open && Z.map((x, j) => j === sp ? null : html`<button key=${j} className="mov4-opt" onClick=${() => { setSp(j); setOpen(false); }}>${x}</button>`)}</div></div>
      <div className="mov4-cell"><b>Switch</b><button className="mov4-sw" role="switch" aria-checked=${String(sw)} aria-label="Switch" onClick=${() => { setSw(!sw); setCap(['A Switch turns <b>one</b> option on or off. Two states only.', 'الـ Switch بيفتح أو يقفل حاجة <b>واحدة</b>. حالتين بس.']); }}><i></i></button><span>${sw ? 'on' : 'off'}</span></div></div></${Frame}>`;
  }

  /* ── section 4: setContentView, then findViewById ── */
  const PL = { set: 'setContentView(R.layout.main);', f1: 'Button btn = (Button)', f2: '  findViewById(R.id.myButton);', use: 'btn.setText("Go");' };
  // run the statements in the chosen order: the state of the screen and of the variable is computed
  function plumb(order) {
    const s = { screen: false, btn: undefined, text: 'Click', dead: false }, out = [Object.assign({}, s)];
    order.forEach(k => { if (k === 'set') s.screen = true; if (k === 'find') s.btn = s.screen ? 'button' : null; if (k === 'use') { if (s.btn) s.text = 'Go'; else s.dead = true; } out.push(Object.assign({ did: k }, s)); });
    return out;
  }
  window.MOPLUMB4 = plumb;   // tested by script
  function Plumb({ ar }) {
    const [w, setW] = useState(0), order = w ? ['find', 'set', 'use'] : ['set', 'find', 'use'], st = plumb(order), [i, ctl] = useRun(st.length, 2600), s = st[i];
    const lines = w ? [PL.f1, PL.f2, PL.set, PL.use] : [PL.set, PL.f1, PL.f2, PL.use], at = { set: [w ? 2 : 0], find: w ? [0, 1] : [1, 2], use: [3] }[s.did] || [];
    const cap = !s.did ? ['onCreate( ) starts. The screen is still empty.', 'الـ onCreate بدأت، والشاشة لسه فاضية.']
      : s.did === 'set' ? (w ? ['The layout appears now, but <b>btn stays null</b>: the search is over.', 'الشاشة ظهرت دلوقتي، بس <b>btn لسه null</b>، لأن البحث خلص خلاص.'] : ['<b>Step 1:</b> main.xml is loaded, so its widgets now exist.', '<b>الخطوة 1:</b> ملف main.xml اتحمل، فالعناصر بقت موجودة.'])
      : s.did === 'find' ? (s.btn ? ['<b>Step 2:</b> the widget with this id is found. btn now refers to the real button.', '<b>الخطوة 2:</b> لقى العنصر اللي ليه الـ id ده، و btn بقى بيشاور على الزرار الحقيقي.'] : ['It searches an <b>empty</b> screen, finds no such id, and returns <b>null</b> ‡.', 'بيدور في شاشة <b>فاضية</b>، مش لاقي الـ id، فبيرجع <b>null</b> ‡.'])
      : s.dead ? ['Calling a method on null: <b>NullPointerException</b>, the app stops ‡.', 'بتنادي method على null: <b>NullPointerException</b> والتطبيق يقف ‡.'] : ['Java code changes the button on the screen. The two sides are connected.', 'كود الـ Java غير الزرار اللي على الشاشة. الطرفين اتوصلوا ببعض.'];
    return html`<${Frame} showAr=${ar} en=${cap[0]} ar=${cap[1]} bar=${html`<${RunBar} n=${st.length} i=${i} ctl=${ctl} />`}>
      <${Tabs} label="Order of the statements" list=${['right order', 'wrong order']} i=${w} set=${k => { setW(k); ctl.replay(); }} /><${Code} lines=${lines} on=${s.dead ? [] : at} bad=${s.dead ? at : []} />
      <div className="mov4-two"><div className=${cx('mov4-ph', s.dead && 'mov4-dead')} style=${{ height: '112px' }}><b>My app</b><div className="mov4-in">${s.dead ? html`<span>App has stopped</span>` : s.screen ? html`<span>Welcome</span><span className=${cx('mov4-b', s.btn && 'mov4-hit')} style=${{ display: 'grid', placeItems: 'center' }}>${s.text}</span>` : null}</div></div>
      <div className="mov4-col"><${Var} name="Java variable btn" v=${s.btn === undefined ? 'not set yet' : s.btn ? '→ myButton' : 'null'} cls=${s.btn ? 'on' : s.btn === null ? 'bad' : 'dim'} /><${Var} name="layout on the screen" v=${s.screen ? 'main.xml' : 'none'} cls=${s.screen ? 'on' : 'dim'} /></div></div></${Frame}>`;
  }

  /* ── section 5: one listener for two buttons ── */
  const LC = ['btnBegin.setOnClickListener(this);', 'btnExit.setOnClickListener(this);', 'public void onClick(View v) {', ' if(v.getId()==btnBegin.getId())', '   // Toast "1-Begin"', ' if(v.getId()==btnExit.getId())', '   // Toast "2-Exit"', '}'];
  const LB = [['btnBegin', 'Begin', '1-Begin'], ['btnExit', 'Exit', '2-Exit']];
  function clickSteps(k, reg) {
    const [v, t] = LB[k];
    if (k === 1 && !reg) return [{ on: [], en: `${t} is tapped, but nobody registered a listener on it. <b>Nothing happens.</b>`, ar: `اتضغط على ${t}، بس محدش ركبله listener. <b>مفيش حاجة هتحصل.</b>` }];
    const out = [{ on: [k], en: `The user taps ${t}. This button has a listener: <b>this</b>, the activity.`, ar: `المستخدم ضغط ${t}. الزرار ده ليه listener، وهو <b>this</b> يعني الـ activity.` }, { on: [2], v, en: `<b>Android</b> calls onClick and passes the clicked view: v is ${v}.`, ar: `نظام <b>Android</b> هو اللي بينادي onClick، وبيبعت العنصر اللي اتضغط: v هو ${c(v)}.` }];
    let toast = '';
    LB.forEach((b, j) => { const yes = b[0] === v; if (yes) toast = b[2]; out.push({ on: yes ? [3 + 2 * j, 4 + 2 * j] : [3 + 2 * j], v, toast, en: yes ? `Same id: the condition is <b>true</b>, so the toast ${b[2]} appears.` : `Is v ${b[0]}? <b>No</b>, so this line is skipped.`, ar: yes ? `نفس الـ id: الشرط <b>true</b>، فالـ toast بتاع ${c(b[2])} ظهر.` : `هل v هو ${c(b[0])}؟ <b>لأ</b>، فالسطر ده بيتساب.` }); });
    return out;
  }
  function Listener({ ar }) {
    const [reg, setReg] = useState(0), [k, setK] = useState(-1), [i, setI] = useState(0), S = k < 0 ? [] : clickSteps(k, !reg), s = S[i];
    const cap = s || { en: 'Both buttons share one listener. <b>Tap a button on the phone</b>, then press Next.', ar: 'الزرارين ليهم listener واحد. <b>اضغط زرار على الموبايل</b> وبعدها Next.' };
    return html`<${Frame} showAr=${ar} en=${cap.en} ar=${cap.ar} bar=${html`<div className="fig-bar"><span className="mov4-n">${s ? `Step ${i + 1} / ${S.length}` : 'Tap a button'}</span><span className="grow"></span><button className="fig-btn" aria-label="Previous step" disabled=${!s || i === 0} onClick=${() => setI(i - 1)}>‹ Back</button><button className="fig-btn" aria-label="Next step" disabled=${!s || i === S.length - 1} onClick=${() => setI(i + 1)}>Next ›</button></div>`}>
      <${Seg} label="Line 2 written" list=${['yes', 'no']} i=${reg} set=${j => { setReg(j); setK(-1); setI(0); }} /><${Code} lines=${LC} on=${s ? s.on : []} off=${reg ? [1] : []} />
      <div className="mov4-ph"><div className="mov4-in"><div className="mov4-two">${LB.map((b, j) => html`<button key=${j} className=${cx('mov4-b', k === j && 'mov4-hit')} onClick=${() => { setK(j); setI(0); }}>${b[1]}</button>`)}</div><${Toast} text=${s && s.toast} /></div></div></${Frame}>`;
  }

  /* ── section 6: makeText builds, show displays ── */
  const TCH = [['Context', ['<b>Context</b>: where the toast belongs, here the application context.', 'الـ <b>Context</b>: الـ toast تابع لمين، وهنا الـ application context.']], ['Text', ['<b>Text</b>: the message itself. Not "Activity", as the sheet key says.', 'الـ <b>Text</b>: الرسالة نفسها. مش Activity زي ما مفتاح الشيت معلم.']], ['Duration', ['<b>Duration</b>: LENGTH_SHORT or LENGTH_LONG. About 2 and 3.5 seconds ‡.', 'الـ <b>Duration</b>: يا LENGTH_SHORT يا LENGTH_LONG. حوالي ثانيتين أو 3.5 ثانية ‡.']]];
  function ToastRun({ ar }) {
    const [sh, setSh] = useState(0), [d, setD] = useState(0), [t, setT] = useState(-1), [p, setP] = useState(-1), len = d ? 3.5 : 2, END = 4.5, show = !sh;
    useEffect(() => { if (t < 0 || t >= END) return; const h = setTimeout(() => setT(t + 0.25), 250); return () => clearTimeout(h); }, [t]);
    const vis = show && t >= 0 && t < len, over = t >= END, set = f => j => { f(j); setT(-1); setP(-1); };
    const cap = p >= 0 ? TCH[p][1] : t < 0 ? ['Choose, then press <b>Run</b>. Or tap one of the three parameters.', 'اختار وبعدها اضغط <b>Run</b>. أو اضغط على واحد من التلات parameters.']
      : !show ? ['The toast object was built, but nobody displayed it. <b>Nothing appears</b>, and there is no error.', 'الـ toast اتجهز بس محدش عرضه. <b>مفيش حاجة ظهرت</b>، ومن غير أي error.']
      : vis ? ['show( ) displays it at the bottom of the screen. The user can keep working: no OK button.', 'الـ show عرضته تحت في الشاشة. والمستخدم يقدر يكمل شغله، ومفيش زرار OK.'] : ['It <b>disappeared by itself</b>.', 'الرسالة <b>اختفت لوحدها</b>.'];
    return html`<${Frame} showAr=${ar} en=${cap[0]} ar=${cap[1]} bar=${html`<div className="fig-bar"><span className="mov4-n">${t < 0 ? '0.00' : Math.min(t, END).toFixed(2)} s</span><span className="grow"></span><button className="fig-btn solid" onClick=${() => { setP(-1); setT(0); }}>${t < 0 ? 'Run' : 'Run again'}</button></div>`}>
      <${Seg} label="Write .show( )" list=${['yes', 'no']} i=${sh} set=${set(setSh)} /><${Seg} label="Duration" list=${['SHORT', 'LONG']} i=${d} set=${set(setD)} />
      <${Code} lines=${['Toast.makeText(', '  getApplicationContext(),', '  "Hello toast!",', `  Toast.LENGTH_${d ? 'LONG' : 'SHORT'})${show ? '.show();' : ';'}`]} on=${p >= 0 ? [p + 1] : vis ? [3] : []} bad=${!show && t >= 0 && p < 0 ? [3] : []} />
      <div className="mov4-tabs" role="group" aria-label="Parameters">${TCH.map((x, j) => html`<button key=${j} aria-pressed=${String(p === j)} onClick=${() => setP(j)}>${x[0]}</button>`)}</div>
      <div className="mov4-ph" style=${{ height: '62px' }}><div className="mov4-in" style=${{ height: '100%', alignContent: 'end', boxSizing: 'border-box' }}><${Toast} text=${vis && 'Hello toast!'} /></div></div>
      <div className="mov4-tl" role="img" aria-label="Time on the screen"><i style=${{ width: (show && t >= 0 ? Math.min(t, len) / END * 100 : 0) + '%' }}></i></div></${Frame}>`;
  }

  /* ── section 7: the login example, traced ── */
  const jcmp = (a, b) => { for (let i = 0; i < Math.min(a.length, b.length); i++) if (a[i] !== b[i]) return a.charCodeAt(i) - b.charCodeAt(i); return a.length - b.length; };   // String.compareTo
  const LG = ['String userName = txtUserName', '    .getText().toString();', 'if (userName.compareTo(', '    "Maria Macarena") == 0) {', '  labelUserName.setText(', '    "OK, please wait...");', '  toast("Bienvenido "+userName);', '}', 'toast("Bienvenido "+userName);'];
  const NAMES = ['Omar', 'Maria Macarena', 'maria macarena'];
  function loginSteps(name) {
    const r = jcmp(name, 'Maria Macarena'), L0 = 'ACME Corporation-Login', W = 'Bienvenido ' + name, out = []; let label = L0, n = 0;
    out.push({ on: [0, 1], label, n, en: `The click reads the box: userName is "${name}".`, ar: `الضغطة قرت الخانة: userName بقى ${c('"' + name + '"')}.` });
    out.push({ on: [2, 3], label, n, r, en: r ? `compareTo gives <b>${r}</b>, not 0: the strings are different. The if is skipped.` : 'compareTo gives <b>0</b>: the strings are equal, so we enter the if.', ar: r ? `الـ compareTo رجعت ${c(r)} مش صفر: النصين مختلفين، فالـ if بيتساب.` : 'الـ compareTo رجعت <b>0</b>: النصين متساويين، فبندخل الـ if.' });
    if (!r) { label = 'OK, please wait...'; out.push({ on: [4, 5], label, n, r, en: 'The label (a TextView) changes.', ar: 'الـ label اتغير، وهو TextView.' }); n++; out.push({ on: [6], label, n, r, W, en: 'First toast, inside the if.', ar: 'أول toast، وده جوه الـ if.' }); }
    n++; out.push({ on: [8], label, n, r, W, en: n > 1 ? 'This line stands <b>after</b> the if, with no else. So the toast is shown <b>twice</b> ‡.' : 'This line is outside the if, so it always runs: <b>one</b> toast.', ar: n > 1 ? 'السطر ده <b>بعد</b> الـ if ومن غير else، فالـ toast ظهر <b>مرتين</b> ‡.' : 'السطر ده بره الـ if، فبيشتغل دايمًا: toast <b>واحد</b>.' });
    return out;
  }
  window.MOLOGIN4 = loginSteps;
  function Login({ ar }) {
    const [k, setK] = useState(1), S = loginSteps(NAMES[k]), [i, ctl] = useRun(S.length, 2600), s = S[i];
    return html`<${Frame} showAr=${ar} en=${s.en} ar=${s.ar} bar=${html`<${RunBar} n=${S.length} i=${i} ctl=${ctl} />`}><${Tabs} label="The user types" list=${NAMES} i=${k} set=${j => { setK(j); ctl.replay(); }} />
      <${Code} lines=${LG} on=${s.on} /><div className="mov4-two"><div className="mov4-ph"><div className="mov4-in"><span>${s.label}</span><span className="mov4-edit" style=${{ fontSize: '.75rem', whiteSpace: 'nowrap' }}>${NAMES[k]}</span></div></div>
      <div className="mov4-col"><${Var} name="compareTo" v=${s.r == null ? '?' : String(s.r)} cls=${s.r == null ? 'dim' : s.r ? '' : 'on'} /><${Var} name="toasts shown" v=${String(s.n)} cls=${s.n ? 'on' : 'dim'} /></div></div></${Frame}>`;
  }

  /* ── section 8: read, convert, calculate, show ── */
  const PAIRS = [['12', '5'], ['7.5', '2.5'], ['', '5']], OPS = ['+', '-', '*', '/'];
  const num = s => /^\d+(\.\d+)?$/.test(s) ? Number(s) : null;   // our own small parser
  const jd = x => { const r = String(x); return /[.e]/.test(r) ? r : r + '.0'; };   // how Java prints a double
  function calcSteps([a, b], op, conv) {
    const out = [{ a: `"${a}"`, b: `"${b}"`, at: 0, en: '<b>Read.</b> getText( ).toString( ) always gives text, even for digits.', ar: '<b>اقرا.</b> اللي بيرجع من الخانة نص دايمًا، حتى لو أرقام.' }];
    if (!conv) { out.push(op === 0 ? { r: `"${a + b}"`, at: 2, bad: 1, en: `No conversion: + <b>joins</b> two strings. The screen shows ${a + b}.`, ar: `من غير تحويل: علامة + <b>بتلزق</b> النصين في بعض، فالشاشة تكتب ${c(a + b)}.` } : { r: 'compile error', at: 2, bad: 1, en: `Two strings cannot use ${OPS[op]}: the program does not compile ‡.`, ar: `مينفعش ${c(OPS[op])} بين اتنين نصوص: البرنامج مش هيعمل compile ‡.` }); return out; }
    const x = num(a), y = num(b);
    if (x == null || y == null) { out.push({ x: 'exception', at: 1, bad: 1, en: 'An empty box is not a number: <b>NumberFormatException</b>, the app stops ‡.', ar: 'الخانة الفاضية مش رقم: <b>NumberFormatException</b> والتطبيق يقف ‡.' }); return out; }
    const r = [x + y, x - y, x * y, x / y][op], X = `${jd(x)}, ${jd(y)}`;
    out.push({ x: X, at: 1, en: '<b>Convert</b> with Double.parseDouble( ).', ar: '<b>حوّل</b> بـ Double.parseDouble.' }, { x: X, r: jd(r), at: 2, en: `<b>Calculate:</b> ${jd(x)} ${OPS[op]} ${jd(y)} = ${jd(r)}.`, ar: `<b>احسب:</b> ${c(`${jd(x)} ${OPS[op]} ${jd(y)} = ${jd(r)}`)}` }, { x: X, r: jd(r), s: 'Result = ' + jd(r), at: 3, en: '<b>Show</b> it with setText( ), or in a Toast.', ar: '<b>اعرض</b> الناتج بـ setText، أو في Toast.' });
    return out;
  }
  window.MOCALC4 = calcSteps;
  function Calc({ ar }) {
    const [p, setP] = useState(0), [op, setOp] = useState(0), [cv, setCv] = useState(0), S = calcSteps(PAIRS[p], op, !cv), [i, ctl] = useRun(S.length, 2200), s = S[i], f = S[0], set = g => j => { g(j); ctl.replay(); };
    const cls = (j, v) => v == null ? 'dim' : s.at === j ? (s.bad ? 'bad' : 'on') : '';
    return html`<${Frame} showAr=${ar} en=${s.en} ar=${s.ar} bar=${html`<${RunBar} n=${S.length} i=${i} ctl=${ctl} />`}>
      <${Seg} label="The two boxes" list=${['12 , 5', '7.5 , 2.5', 'empty , 5']} i=${p} set=${set(setP)} /><${Seg} label="Button" list=${OPS} i=${op} set=${set(setOp)} /><${Seg} label="Convert" list=${['yes', 'forgot']} i=${cv} set=${set(setCv)} />
      <div className="mov4-two"><${Var} name="1. read (String)" v=${`${f.a}, ${f.b}`} cls=${cls(0, 1)} /><${Var} name="2. convert (double)" v=${cv ? 'skipped' : s.x || '?'} cls=${cls(1, s.x)} /><${Var} name="3. calculate" v=${s.r || '?'} cls=${cls(2, s.r)} /><${Var} name="4. show" v=${s.s || '?'} cls=${cls(3, s.s)} /></div></${Frame}>`;
  }

  /* ── section 11: the same two fragments on a tablet and on a handset ── */
  function Screens({ ar }) {
    const [h, setH] = useState(0), [it, setIt] = useState(-1), N = [1, 2, 3, 4];
    const cap = h ? (it < 0 ? ['<b>Handset:</b> no room for two, so Activity A holds only Fragment A. Tap an item.', '<b>الموبايل:</b> مفيش مكان لاتنين، فـ Activity A فيها Fragment A بس. اضغط على عنصر.'] : ['Selecting an item <b>started Activity B</b>, which contains the same Fragment B.', 'اختيار العنصر <b>شغّل Activity B</b>، وجواها نفس الـ Fragment B.'])
      : it < 0 ? ['<b>Tablet:</b> one activity hosts both fragments. Tap an item.', '<b>الـ tablet:</b> فيه activity واحدة شايلة الاتنين fragments. اضغط على عنصر.'] : ['Fragment B was <b>updated</b> in the same Activity A. No new activity.', 'الـ Fragment B <b>اتحدث</b> في نفس Activity A، ومن غير activity جديدة.'];
    const List = html`<div className="mov4-frag"><small>Fragment A</small><div className=${h ? 'mov4-col' : 'mov4-g2'} style=${{ gap: '4px' }}>${N.map(n => html`<button key=${n} className=${cx('mov4-b', it === n && 'mov4-hit')} aria-label=${'Item ' + n} onClick=${() => setIt(n)}>${h ? 'Item ' + n : n}</button>`)}</div></div>`;
    const Det = html`<div className="mov4-frag" style=${{ minHeight: '76px' }}><small>Fragment B</small><b>${it < 0 ? '(empty)' : 'Details of item ' + it}</b></div>`;
    return html`<${Frame} showAr=${ar} en=${cap[0]} ar=${cap[1]} bar=${html`<div className="fig-bar"><span className="mov4-n">${h && it >= 0 ? 2 : 1} ${h && it >= 0 ? 'activities' : 'activity'}, 2 fragment classes</span><span className="grow"></span><button className="fig-btn" disabled=${it < 0} onClick=${() => setIt(-1)}>${h ? '‹ Back key' : '↻ Reset'}</button></div>`}>
      <${Tabs} label="Device" list=${['Tablet', 'Handset']} i=${h} set=${j => { setH(j); setIt(-1); }} />
      ${h ? html`<div className="mov4-two"><div className=${cx('mov4-ph', it >= 0 && 'mov4-dead')}><b>Activity A</b><div className="mov4-in" style=${{ padding: '6px' }}>${List}</div><div className="mov4-nav" style=${{ padding: '6px' }}>bottom nav bar</div></div>${it >= 0 ? html`<div className="mov4-ph"><b>Activity B</b><div className="mov4-in" style=${{ padding: '6px' }}>${Det}</div></div>` : html`<span className="mov4-lab">Activity B is not started yet.</span>`}</div>`
        : html`<div className="mov4-ph"><b>Activity A</b><div style=${{ display: 'grid', gridTemplateColumns: '50px minmax(0,1fr) minmax(0,1fr)' }}><div className="mov4-nav">nav drawer</div><div style=${{ padding: '6px 3px 6px 6px' }}>${List}</div><div style=${{ padding: '6px 6px 6px 3px' }}>${Det}</div></div></div>`}</${Frame}>`;
  }

  /* ── section 14: the fragment transaction ── */
  const FT = ['if (view ==', '    findViewById(R.id.button1))', '  fr = new FragmentOne();', 'else fr = new FragmentTwo();', 'fm = getFragmentManager();', 'ft = fm.beginTransaction();', 'ft.replace(', '    R.id.fragment_section, fr);', 'ft.commit();'];
  const FC = { One: 'rgba(82,204,87,.36)', Two: 'rgba(52,115,166,.36)' };
  function swapSteps(from, k, commit) {
    const to = k ? 'Two' : 'One', b = 'button' + (k + 1), S = [
      { on: k ? [0, 1, 3] : [0, 1, 2], now: from, en: `${b} is clicked: fr is a new <b>Fragment${to}</b>. Nothing has changed on the screen.`, ar: `اتضغط ${c(b)}: الـ fr بقى ${c('Fragment' + to)} جديد. والشاشة لسه زي ما هي.` },
      { on: [4], now: from, en: 'Get the <b>FragmentManager</b> of the activity.', ar: 'هات الـ <b>FragmentManager</b> بتاع الـ activity.' },
      { on: [5], now: from, en: '<b>beginTransaction( )</b> opens a list of changes.', ar: 'الـ <b>beginTransaction</b> فتحت قايمة تغييرات.' },
      { on: [6, 7], now: from, en: '<b>replace( )</b> writes the change in the list: which area, which fragment. Still not on the screen.', ar: 'الـ <b>replace</b> كتبت التغيير في القايمة: أنهي مساحة وأنهي fragment. ولسه مظهرش.' }];
    S.push(commit ? { on: [8], now: to, en: `<b>commit( )</b> carries it out: Fragment${to} is in the area.`, ar: `الـ <b>commit</b> نفذت التغيير: ${c('Fragment' + to)} بقى في المساحة.` } : { on: [], bad: [8], now: from, en: 'No commit( ), so the change is <b>not effective</b>. The old fragment stays.', ar: 'مفيش commit، فالتغيير <b>ملوش أي تأثير</b>. والـ fragment القديم فضل مكانه.' });
    return S;
  }
  window.MOSWAP4 = swapSteps;
  function Swap({ ar }) {
    const [cm, setCm] = useState(0), [st, setSt] = useState({ from: 'One', k: 1 }), S = swapSteps(st.from, st.k, !cm), [i, ctl] = useRun(S.length, 2300), s = S[i];
    const click = k => { setSt({ from: S[i].now, k }); ctl.replay(); };
    return html`<${Frame} showAr=${ar} en=${s.en} ar=${s.ar} bar=${html`<${RunBar} n=${S.length} i=${i} ctl=${ctl} />`}><${Seg} label="Write commit( )" list=${['yes', 'no']} i=${cm} set=${j => { setCm(j); setSt({ from: 'One', k: 1 }); ctl.replay(); }} />
      <${Code} lines=${FT} on=${s.on} bad=${s.bad || []} off=${cm ? [8] : []} /><div className="mov4-ph"><div className="mov4-in"><div className="mov4-two">${[0, 1].map(k => html`<button key=${k} className=${cx('mov4-b', st.k === k && 'mov4-hit')} onClick=${() => click(k)}>button${k + 1}</button>`)}</div><div className="mov4-sec" style=${{ background: FC[s.now] }}>Fragment${s.now}</div></div></div></${Frame}>`;
  }

  /* ── section 15: who hears it? ── */
  const EV = ['Tap the Login button', 'Battery low', 'Boot completed', 'Broadcast of another app'];
  // as the lectures teach it: a listener needs its view on the screen; a static receiver hears broadcasts even when the app is closed, a dynamic one does not
  const hears = (e, open, dyn) => ({ L: e === 0 && open, R: e > 0 && (open || !dyn) });
  window.MOHEAR4 = hears;
  function Hear({ ar }) {
    const [cl, setCl] = useState(0), [dy, setDy] = useState(0), [e, setE] = useState(-1), open = !cl, H = e < 0 ? {} : hears(e, open, !!dy);
    const cap = e < 0 ? ['Choose an event: <b>who reacts</b>, the listener or the receiver?', 'اختار حدث: <b>مين هيرد</b>، الـ listener ولا الـ receiver؟']
      : e === 0 ? (open ? ['An action of the user on <b>one view</b>: the listener. No broadcast was sent, so the receiver is silent.', 'المستخدم عمل حاجة على <b>عنصر واحد</b>: ده شغل الـ listener. محدش بعت broadcast، فالـ receiver ساكت.'] : ['The app is closed, so there is no button to tap and no listener ‡.', 'التطبيق مقفول، فمفيش زرار يتضغط أصلًا ولا listener ‡.'])
      : H.R ? (open ? ['A <b>broadcast</b> (an intent) from the system or another app: the receiver. No view was touched.', 'ده <b>broadcast</b> يعني intent من السيستم أو تطبيق تاني: شغل الـ receiver. محدش لمس أي view.'] : ['The app is closed, but the receiver is in the <b>manifest</b> (static), so it still works.' + (e === 1 ? ' New phones limit this event ‡.' : ''), 'التطبيق مقفول، بس الـ receiver مكتوب في الـ <b>manifest</b> يعني static، فلسه شغال.' + (e === 1 ? ' والموبايلات الجديدة بتقيد الحدث ده ‡.' : '')])
      : ['A receiver registered <b>in code</b> (dynamic) does not work when the app is closed.', 'الـ receiver المتسجل <b>من الكود</b>، يعني dynamic، مش بيشتغل والتطبيق مقفول.'];
    return html`<${Frame} showAr=${ar} en=${cap[0]} ar=${cap[1]}><${Seg} label="The app is" list=${['open', 'closed']} i=${cl} set=${j => { setCl(j); if (!j && e === 2) setE(-1); }} /><${Seg} label="Receiver in" list=${['manifest', 'code']} i=${dy} set=${setDy} />
      <div className="mov4-g2">${EV.map((x, j) => html`<button key=${j} className=${cx('mov4-b', e === j && 'mov4-hit')} style=${{ minHeight: '40px' }} onClick=${() => { setE(j); if (j === 2) setCl(1); }}>${x}</button>`)}</div>
      <div className="mov4-two">${[['Event listener', 'onClick(View v)', H.L], ['Broadcast receiver', 'onReceive(Context, Intent)', H.R]].map(([n, m, on]) => html`<div key=${n} className=${cx('mov4-ear', on ? 'mov4-ok' : 'mov4-dim')}><b>${n}</b>${on ? html`<code>${m}</code>` : e < 0 ? 'waiting' : 'hears nothing'}</div>`)}</div></${Frame}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'mo-4-choose': Choose, 'mo-4-plumb': Plumb, 'mo-4-listener': Listener, 'mo-4-toast': ToastRun, 'mo-4-login': Login, 'mo-4-calc': Calc, 'mo-4-screens': Screens, 'mo-4-swap': Swap, 'mo-4-hear': Hear });
})();

/* ── part L5 ── */
// Mobile Application Development visuals, Lecture 5 (intents and intent filters): the main activity with its sub-activities, the three uses, does this explicit intent open the screen,
// the two-activity example on a phone, how the system delivers an implicit intent, explicit or implicit, the six parts of the Intent object, matching one intent filter, extras by key.
// Matches, verdicts and counts are computed from the data in this file. The apps on the drawn phones are our own examples.
(function () {
  const { useState, useEffect } = React;
  const { html, Cap, calm } = window.FIGKIT;
  const CSS = `
.mov5-w{ max-width:440px; margin:0 auto; color:var(--ink); display:grid; gap:7px; } .mov5-w > *{ min-width:0; }
.mov5-tabs{ display:flex; gap:4px; } .mov5-tabs button{ flex:1 1 auto; min-width:0; font:700 .76rem/1.15 var(--body); min-height:32px; padding:3px 4px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.mov5-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; } .mov5-tabs button:disabled{ opacity:.4; cursor:default; }
.mov5-seg{ display:grid; grid-template-columns:88px minmax(0,1fr); gap:6px; align-items:center; font:600 .76rem/1.2 var(--body); } .mov5-seg .mov5-tabs button{ min-height:30px; }
.mov5-n{ font:600 .78rem/1 var(--body); color:var(--graphite); font-variant-numeric:tabular-nums; }
.mov5-code{ margin:0; font:500 11.6px/1.45 var(--mono); font-variant-ligatures:none; background:var(--paper); border:1.5px solid var(--line); border-radius:8px; padding:4px 0; white-space:pre; overflow:hidden; }
.mov5-code > div{ padding:0 5px; border-left:4px solid transparent; min-height:1.45em; } .mov5-code > div.mov5-on{ background:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); border-color:var(--fig-k); } .mov5-code > div.mov5-bad{ background:color-mix(in srgb, var(--pen) 16%, var(--paper)); border-color:var(--pen); } .mov5-code > div.mov5-dim{ opacity:.45; }
.mov5-ph{ box-sizing:border-box; border:5px solid var(--graphite); border-radius:14px; background:color-mix(in srgb, var(--fig-k) 9%, var(--paper)); min-height:112px; padding:8px 6px; display:grid; align-content:center; justify-items:center; gap:8px; text-align:center; font:600 .78rem/1.25 var(--body); min-width:0; }
.mov5-ph i{ font-style:normal; border:1.5px solid var(--graphite); border-radius:7px; background:var(--paper); padding:5px 6px; font:700 .74rem/1.2 var(--body); } .mov5-ph i.mov5-tapd{ background:var(--fig-s); color:#fff; border-color:transparent; }
.mov5-side{ display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr); gap:8px; align-items:stretch; } .mov5-side > *{ min-width:0; }
.mov5-env{ border:1.8px solid var(--fig-k); border-radius:9px; background:var(--paper); padding:6px 8px; font:600 .75rem/1.4 var(--mono); overflow-wrap:anywhere; align-self:center; } .mov5-env b{ display:block; font:800 .77rem/1.3 var(--body); color:var(--fig-k); } .mov5-env.mov5-ghost{ border-style:dashed; border-color:var(--graphite); opacity:.5; }
.mov5-ver{ border-radius:8px; border:2px solid var(--line); background:var(--paper); padding:6px 9px; font:700 .82rem/1.3 var(--body); } .mov5-ver.mov5-ok{ border-color:var(--ok); } .mov5-ver.mov5-no{ border-color:var(--pen); }
.fig-stage .mov5-svg{ display:block; width:100%; max-width:360px; height:auto; margin:0 auto; } .mov5-svg text{ font:600 15px/1 var(--body); fill:var(--ink); } .mov5-svg .mov5-bx{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.8; } .mov5-svg .mov5-hot{ fill:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); stroke:var(--fig-k); stroke-width:2.6; }
.mov5-svg .mov5-ln{ fill:none; stroke:var(--graphite); stroke-width:1.8; opacity:.5; } .mov5-svg .mov5-ln.mov5-act{ stroke:var(--fig-k); stroke-width:3.4; opacity:1; } .mov5-svg .mov5-hd{ fill:context-stroke; } .mov5-svg text.mov5-tx{ opacity:.6; } .mov5-svg text.mov5-act{ opacity:1; font-weight:800; }
.mov5-list{ display:grid; gap:4px; } .mov5-list button{ text-align:left; font:600 .78rem/1.25 var(--body); padding:4px 9px; min-height:30px; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); color:var(--ink); cursor:pointer; } .mov5-list button[aria-pressed="true"]{ border-color:var(--fig-k); box-shadow:0 0 0 1.5px var(--fig-k); }
.mov5-three{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:5px; } .mov5-cell{ border:1.6px solid var(--line); border-radius:8px; background:var(--paper); padding:6px 3px; text-align:center; font:600 .74rem/1.3 var(--body); opacity:.45; min-width:0; } .mov5-cell.mov5-on{ opacity:1; border-color:var(--fig-k); box-shadow:0 0 0 1.5px var(--fig-k); } .mov5-cell b{ display:block; font-weight:800; }
.mov5-mt{ text-align:center; font:700 .86rem/1.2 var(--mono); border-radius:8px; background:var(--fig-s); color:#fff; padding:7px 4px; }
.mov5-apps{ display:grid; grid-template-columns:1fr 1fr; gap:5px; } .mov5-app{ position:relative; border:1.6px solid var(--line); border-radius:8px; background:var(--paper); padding:4px 7px; font:600 .74rem/1.35 var(--mono); min-width:0; } .mov5-app b{ display:block; font:800 .77rem/1.25 var(--body); } .mov5-app u{ position:absolute; right:7px; top:3px; font:800 1rem/1 var(--body); text-decoration:none; } .mov5-app.mov5-yes{ border-color:var(--ok); } .mov5-app.mov5-yes u{ color:var(--ok); } .mov5-app.mov5-not{ opacity:.5; } .mov5-app.mov5-not u{ color:var(--pen); } .mov5-app.mov5-win{ box-shadow:0 0 0 2px var(--ok); }
.mov5-node{ border:1.8px solid var(--graphite); border-radius:9px; background:var(--paper); padding:5px 9px; font:600 .75rem/1.35 var(--mono); } .mov5-node b{ font:800 .79rem/1.3 var(--body); } .mov5-node.mov5-on{ border-color:var(--fig-k); box-shadow:0 0 0 1.5px var(--fig-k); } .mov5-node.mov5-off{ border-style:dashed; opacity:.45; }
.mov5-six{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:5px; } .mov5-six button{ min-height:42px; font:700 .76rem/1.2 var(--body); border:1.5px solid var(--line); border-radius:8px; background:var(--paper); color:var(--ink); cursor:pointer; padding:3px; } .mov5-six button[aria-pressed="true"]{ background:var(--fig-s); color:#fff; border-color:transparent; }
.mov5-tb{ display:grid; grid-template-columns:62px minmax(0,1fr) minmax(0,1fr) 20px; border:1.5px solid var(--line); border-radius:8px; overflow:hidden; background:var(--paper); } .mov5-tb > span{ padding:5px 5px; font:600 .74rem/1.25 var(--mono); border-top:1px solid var(--line); min-width:0; overflow-wrap:anywhere; } .mov5-tb > span.mov5-h{ font:800 .74rem/1.25 var(--body); border-top:0; } .mov5-tb > span.mov5-k{ font:700 .74rem/1.25 var(--body); } .mov5-tb > span.mov5-y{ color:var(--ok); font:800 .95rem/1 var(--body); padding-left:0; } .mov5-tb > span.mov5-x{ color:var(--pen); font:800 .95rem/1 var(--body); padding-left:0; }
`;
  if (!document.getElementById('mov5-css')) { const s = document.createElement('style'); s.id = 'mov5-css'; s.textContent = CSS; document.head.appendChild(s); }
  const cx = (...a) => a.filter(Boolean).join(' ');
  const c = s => `<bdi dir="ltr"><code>${s}</code></bdi>`;
  const Tabs = ({ list, i, set, label }) => html`<div className="mov5-tabs" role="group" aria-label=${label}>${list.map((x, j) => html`<button key=${j} aria-pressed=${String(i === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Seg = p => html`<div className="mov5-seg"><span>${p.label}</span><${Tabs} ...${p} /></div>`;
  const Code = ({ lines, on = [], bad = [], dim = [] }) => html`<div className="mov5-code">${lines.map((l, j) => html`<div key=${j} className=${cx(on.includes(j) && 'mov5-on', bad.includes(j) && 'mov5-bad', dim.includes(j) && 'mov5-dim')}>${l}</div>`)}</div>`;
  const Ver = ({ ok, t }) => html`<div className=${cx('mov5-ver', ok ? 'mov5-ok' : 'mov5-no')}>${ok ? '✓ ' : '✗ '}${t}</div>`;
  const Phone = ({ text, btn, tap }) => html`<div className="mov5-ph"><span>${text}</span>${btn && html`<i className=${tap ? 'mov5-tapd' : ''}>${btn}</i>`}</div>`;
  const Frame = ({ en, ar, showAr, bar, children }) => html`<figure className="fig"><div className="fig-stage"><div className="mov5-w" dir="ltr">${children}</div></div><${Cap} en=${en} ar=${ar} showAr=${showAr} />${bar}</figure>`;
  function useRun(n, ms = 2600) {
    const [i, setI] = useState(calm() ? 1e6 : 0), [play, setPlay] = useState(!calm()), j = Math.min(i, n - 1);
    useEffect(() => { if (!play) return; if (j >= n - 1) { setPlay(false); return; } const t = setTimeout(() => setI(j + 1), ms); return () => clearTimeout(t); }, [j, play, n]);
    return [j, { go: k => { setPlay(false); setI(k); }, replay: () => { setI(0); setPlay(!calm()); } }];
  }
  const RunBar = ({ n, i, ctl }) => html`<div className="fig-bar"><span className="mov5-n">Step ${i + 1} / ${n}</span><span className="grow"></span>
    <button className="fig-btn" onClick=${() => ctl.go(Math.max(0, i - 1))} disabled=${i === 0} aria-label="Previous step">‹ Back</button>
    <button className="fig-btn" onClick=${() => ctl.go(Math.min(n - 1, i + 1))} disabled=${i === n - 1} aria-label="Next step">Next ›</button>
    <button className="fig-btn" onClick=${ctl.replay}>↻ Replay</button></div>`;

  /* ── section 3: the figure of the slide: intents, results, extras ── */
  const FS = [
    { b: ['m'], a: [], en: 'One application. The <b>Main Activity</b> is the first screen the user sees.', ar: 'تطبيق واحد. الـ <b>Main Activity</b> هي أول شاشة المستخدم يشوفها.' },
    { b: ['m', 's'], a: ['i1'], en: '<b>intents</b>: the main activity asks Sub-Activity-1 to start.', ar: 'أسهم الـ <b>intents</b>: الـ main بتطلب من Sub-Activity-1 إنها تفتح.' },
    { b: ['m', 's'], a: ['r'], en: '<b>results</b>: a sub-activity can send a result back up to the main activity.', ar: 'سهم الـ <b>results</b>: الشاشة الفرعية ممكن ترجّع نتيجة للـ main.' },
    { b: ['m', 'n'], a: ['i2', 'x'], en: '<b>extras</b>: data that travels with the intent.', ar: 'صندوق الـ <b>extras</b>: دي data مسافرة مع الـ intent.' },
    { b: ['s', 'n'], a: ['t'], en: 'The two-way arrow: the sub-activities can also call each other.', ar: 'السهم الرايح جاي: الـ sub-activities كمان تقدر تنادي بعض.' }];
  function Figure({ ar }) {
    const [i, ctl] = useRun(FS.length), s = FS[i], A = k => s.a.includes(k) ? ' mov5-act' : '', B = k => 'mov5-bx' + (s.b.includes(k) ? ' mov5-hot' : '');
    return html`<${Frame} showAr=${ar} en=${s.en} ar=${s.ar} bar=${html`<${RunBar} n=${FS.length} i=${i} ctl=${ctl} />`}>
      <svg className="mov5-svg" viewBox="0 0 320 224" role="img" aria-label="Main Activity above two sub-activities, joined by intents, results and extras">
        <defs><marker id="mov5-hd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" className="mov5-hd" /></marker></defs>
        <path d="M112 50L52 146" className=${'mov5-ln' + A('i1')} markerEnd="url(#mov5-hd)" /><path d="M92 148L150 52" className=${'mov5-ln' + A('r')} markerEnd="url(#mov5-hd)" />
        <path d="M200 50L250 146" className=${'mov5-ln' + A('i2')} markerEnd="url(#mov5-hd)" /><path d="M73 192C73 224 247 224 247 192" className=${'mov5-ln' + A('t')} markerStart="url(#mov5-hd)" markerEnd="url(#mov5-hd)" />
        <rect x="80" y="8" width="160" height="42" rx="8" className=${B('m')} /><text x="160" y="34" textAnchor="middle">Main Activity</text>
        <rect x="6" y="148" width="134" height="42" rx="8" className=${B('s')} /><text x="73" y="174" textAnchor="middle">Sub-Activity-1</text>
        <rect x="180" y="148" width="134" height="42" rx="8" className=${B('n')} /><text x="247" y="174" textAnchor="middle">Sub-Activity-n</text>
        <text x="66" y="96" textAnchor="end" className=${'mov5-tx' + A('i1')}>intents</text><text x="134" y="104" className=${'mov5-tx' + A('r')}>results</text><text x="230" y="82" className=${'mov5-tx' + A('i2')}>intents</text>
        <rect x="246" y="96" width="66" height="28" rx="5" className=${'mov5-bx' + (s.a.includes('x') ? ' mov5-hot' : '')} /><text x="279" y="115" textAnchor="middle" className=${'mov5-tx' + A('x')}>extras</text>
      </svg></${Frame}>`;
  }

  /* ── section 2: three uses, three methods ── */
  const US = [['Activity', 'startActivity( )', 'a screen opens', 'شاشة بتتفتح'], ['Service', 'startService( )', 'work in the background', 'شغل في الخلفية'], ['Broadcast', 'sendBroadcast( )', 'a message to all applications', 'رسالة لكل التطبيقات']];
  const UT = [['Move from the first screen to the second', 0], ['Download a file in the background', 1], ['Battery is low: tell all applications', 2], ['Open a web page in the browser', 0, 'The slide lists this under the service, but the browser is a screen, so it is startActivity( ) ‡.', `السلايد حاطط المثال ده تحت الـ service، بس الـ browser شاشة، فبيتفتح بـ ${c('startActivity( )')} ‡.`]];
  function Uses({ ar }) {
    const [k, setK] = useState(0), t = UT[k], u = US[t[1]];
    return html`<${Frame} showAr=${ar} en=${t[2] || `Use ${t[1] + 1}: ${u[2]}. The intent is passed to <b>${u[1]}</b>.`} ar=${t[3] || `الاستخدام رقم ${t[1] + 1}: ${u[3]}. وبنبعت الـ intent لـ ${c(u[1])}.`}>
      <div className="mov5-list" role="group" aria-label="Task">${UT.map((x, j) => html`<button key=${j} aria-pressed=${String(k === j)} onClick=${() => setK(j)}>${x[0]}${x[2] ? ' ‡' : ''}</button>`)}</div>
      <div className="mov5-mt">${u[1].replace(' ', 'intent')}</div>
      <div className="mov5-three">${US.map((x, j) => html`<div key=${j} className=${cx('mov5-cell', j === t[1] && 'mov5-on')}><b>${x[0]}</b>${x[2]}</div>`)}</div></${Frame}>`;
  }

  /* ── section 4: does this explicit intent open the screen? ── */
  function Open({ ar }) {
    const [w, setW] = useState(0), [a, setA] = useState(0), [s, setS] = useState(1), [m, setM] = useState(0);
    const err = w === 1 && a === 0, r = err ? 0 : s ? 1 : m ? 2 : 3;
    const code = [w ? 'public void onClick(View v) {' : 'public void openActivity2() {', '  Intent i = new Intent(', a ? '      MainActivity.this,' : '      this,', '      Activity2.class);', s ? '  // startActivity(i) is missing' : '  startActivity(i);', '}'];
    const T = [
      ['Inside the listener, <b>this</b> means the listener, not the activity. Write MainActivity.this, or call a method of the activity ‡.', 'جوه الـ listener كلمة <b>this</b> معناها الـ listener نفسه مش الـ activity. اكتب ' + c('MainActivity.this') + ' أو نادي method من الـ activity ‡.'],
      ['The message is written but <b>never sent</b>. Building the intent alone opens nothing.', 'الرسالة اتكتبت بس <b>متبعتتش</b>. الـ intent لوحده مبيفتحش حاجة.'],
      ['The message is sent, but Activity2 is <b>not declared in AndroidManifest.xml</b>, so it does not appear.', 'الرسالة اتبعتت، بس Activity2 <b>مش متسجلة في الـ manifest</b>، فمش هتظهر.'],
      ['Context, class name, sent, and declared: the screen opens.', 'كله تمام: الـ context واسم الـ class، واتبعتت، ومتسجلة. الشاشة بتفتح.']][r];
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]}><${Seg} label="Written in" list=${['a method', 'onClick( )']} i=${w} set=${setW} /><${Seg} label="Context" list=${['this', 'MainActivity.this']} i=${a} set=${setA} /><${Seg} label="startActivity" list=${['written', 'forgotten']} i=${s} set=${setS} /><${Seg} label="In manifest" list=${['yes', 'no']} i=${m} set=${setM} />
      <${Code} lines=${code} bad=${r === 0 ? [2] : r === 1 ? [4] : []} on=${r === 3 ? [1, 2, 3, 4] : []} /><${Ver} ok=${r === 3} t=${['Does not compile', 'Nothing opens', 'Activity2 does not appear', 'Activity2 opens'][r]} /></${Frame}>`;
  }

  /* ── section 6: the lecture's app with two activities ── */
  const SCR = [['This is First Activity', 'Go To Second Activity'], ['This is Second Activity', 'Go To Home Activity']], CLS = ['MainActivity', 'Activity2'];
  const codeOf = k => { const g = k ? 1 : 2; return ['public void onClick(View v) {', `  openActivity${g}(); }`, `public void openActivity${g}() {`, '  Intent intent = new Intent(this,', `      ${CLS[1 - k]}.class);`, '  startActivity(intent); }']; };
  const TS = [
    { k: 0, on: [], e: 0, en: 'The app starts. <b>MainActivity</b> shows activity_main.xml.', ar: 'التطبيق اشتغل. الـ <b>MainActivity</b> بتعرض الـ layout بتاعها.' },
    { k: 0, on: [0, 1], tap: 1, e: 0, en: 'A tap. The listener runs onClick, which calls <b>openActivity2()</b>.', ar: 'ضغطة على الزرار. الـ listener شغّل onClick، ودي نادت على ' + c('openActivity2()') + '.' },
    { k: 0, on: [3, 4], e: 1, en: 'The intent is built: context <b>this</b> and the class <b>Activity2.class</b>. Still the first screen.', ar: 'الـ intent اتعمل: فيه الـ context والـ class. ولسه إحنا على الشاشة الأولى.' },
    { k: 0, on: [5], e: 2, en: '<b>startActivity</b> gives the message to the system.', ar: 'سطر <b>startActivity</b> سلّم الرسالة للسيستم.' },
    { k: 1, on: [], e: 0, en: 'The system starts <b>Activity2</b>. Now its own code is in charge.', ar: 'السيستم فتح <b>Activity2</b>. ودلوقتي الكود بتاعها هو اللي شغال.' },
    { k: 1, on: [0, 1], tap: 1, e: 0, en: 'A tap on the second screen calls <b>openActivity1()</b>.', ar: 'ضغطة في الشاشة التانية بتنادي على ' + c('openActivity1()') + '.' },
    { k: 1, on: [3, 4, 5], e: 2, en: 'The mirror image: an intent for <b>MainActivity.class</b>, then sent.', ar: 'نفس الكلام بالعكس: intent رايح لـ ' + c('MainActivity.class') + ' واتبعت.' },
    { k: 0, on: [], e: 0, en: 'The first screen appears again.', ar: 'الشاشة الأولى ظهرت تاني.' }];
  function TwoScreens({ ar }) {
    const [i, ctl] = useRun(TS.length, 2900), s = TS[i];
    return html`<${Frame} showAr=${ar} en=${s.en} ar=${s.ar} bar=${html`<${RunBar} n=${TS.length} i=${i} ctl=${ctl} />`}><div className="mov5-n">${CLS[s.k]}.java</div><${Code} lines=${codeOf(s.k)} on=${s.on} />
      <div className="mov5-side"><${Phone} text=${SCR[s.k][0]} btn=${SCR[s.k][1]} tap=${s.tap} />
      <div className=${cx('mov5-env', !s.e && 'mov5-ghost')}><b>${s.e === 2 ? 'intent, sent' : s.e ? 'intent, not sent' : 'no intent now'}</b>${s.e ? html`<div>from: this</div><div>to: ${CLS[1 - s.k]}</div>` : ''}</div></div></${Frame}>`;
  }

  /* ── section 8: the system looks for a matching intent filter ── */
  const RQ = [['Web page', 'VIEW', 'http'], ['Place on a map', 'VIEW', 'geo'], ['Share a text', 'SEND', 'text/plain']];
  const APS = [['Browser 1', 'VIEW', 'http'], ['Browser 2', 'VIEW', 'http'], ['Maps', 'VIEW', 'geo'], ['Chat', 'SEND', 'text/plain']];
  function Deliver({ ar }) {
    const [q, setQ] = useState(0), r = RQ[q], hit = APS.map(x => x[1] === r[1] && x[2] === r[2]), n = hit.filter(Boolean).length, win = hit.lastIndexOf(true);
    const ph = n > 1 ? ['make', 'search', 'ask', 'start'] : ['make', 'search', 'start'], [i, ctl] = useRun(ph.length, 3000), p = ph[i], W = APS[win][0];
    const T = { make: ['<b>[1]</b> Activity A creates an intent with an action and passes it to startActivity(). No class name in it.', '<b>الخطوة 1:</b> الـ Activity A بتعمل intent فيه action وتبعته لـ ' + c('startActivity()') + '. ومفيهوش اسم class.'],
      search: [`<b>[2]</b> The system searches all apps and compares the intent with their <b>intent filters</b>. Matches: ${n}.`, `<b>الخطوة 2:</b> السيستم بيدور في كل التطبيقات ويقارن بالـ <b>intent filters</b>. عدد المطابقين: ${n}.`],
      ask: ['Several filters are compatible, so the system <b>displays a dialog</b>. The user picks one.', 'فيه أكتر من واحد مطابق، فالسيستم <b>بيعرض dialog</b> والمستخدم يختار.'],
      start: [`<b>[3]</b> The system starts the matching activity (Activity B) in ${W}: it invokes <b>onCreate()</b> and passes it the intent.`, `<b>الخطوة 3:</b> السيستم بيشغل Activity B في تطبيق ${W}: بينادي ${c('onCreate()')} ويديها الـ intent.`] }[p];
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]} bar=${html`<${RunBar} n=${ph.length} i=${i} ctl=${ctl} />`}><${Tabs} list=${RQ.map(x => x[0])} i=${q} set=${j => { setQ(j); ctl.replay(); }} label="What Activity A wants" />
      <div className=${cx('mov5-node', p === 'make' && 'mov5-on')}><b>Activity A</b><div>action ${r[1]}, data ${r[2]}</div></div>
      <div className=${cx('mov5-node', (p === 'search' || p === 'ask') && 'mov5-on')}><b>Android System</b>${p === 'ask' ? ': Open with?' : ': intent filters'}</div>
      <div className="mov5-apps">${APS.map((x, j) => html`<div key=${j} className=${cx('mov5-app', p !== 'make' && (hit[j] ? 'mov5-yes' : 'mov5-not'), p === 'start' && j === win && 'mov5-win')}><b>${x[0]}</b>${p !== 'make' && html`<u>${hit[j] ? '✓' : '✗'}</u>`}<div>${x[1]}</div><div>${x[2]}</div></div>`)}</div>
      <div className=${cx('mov5-node', p === 'start' ? 'mov5-on' : 'mov5-off')}><b>Activity B</b>${p === 'start' ? ` (${W}): onCreate()` : ': not started yet'}</div></${Frame}>`;
  }

  /* ── section 9: explicit or implicit? look for .class ── */
  const EI = [
    ['new Intent(this,\n    SecondActivity.class);'], ['new Intent(Intent.ACTION_VIEW);'], ['new Intent(\n    getApplicationContext(),\n    ActivityTwo.class);'], ['new Intent(Intent.ACTION_VIEW,\n    Uri.parse(url));'], ['new Intent(MainActivity.this,\n    Activity2.class);'], ['new Intent(Intent.ACTION_DIAL);']];
  const isEx = s => /\.class\b/.test(s);
  function Which({ ar }) {
    const [k, setK] = useState(0), [a, setA] = useState({}), s = EI[k][0], ex = isEx(s), p = a[k], done = p != null, good = Object.keys(a).filter(j => a[j] === isEx(EI[j][0])).length;
    const cap = !done ? ['Look for a <b>class name</b> in the line.', 'دوّر على <b>اسم class</b> في السطر.'] : ex ? [(p ? 'Right. ' : 'No. ') + 'There is a <b>.class</b>: the component is specified, so it is explicit.', (p ? 'صح. ' : 'لأ. ') + 'فيه ' + c('.class') + ' يعني الـ component متحدد بالاسم، يبقى explicit.'] : [(!p ? 'Right. ' : 'No. ') + 'Only an <b>action</b> (and maybe data). The system finds the component by the intent filters: implicit.', (!p ? 'صح. ' : 'لأ. ') + 'فيه <b>action</b> بس (وممكن data). السيستم هو اللي بيلاقي الـ component بالـ intent filters، يبقى implicit.'];
    return html`<${Frame} showAr=${ar} en=${cap[0]} ar=${cap[1]} bar=${html`<div className="fig-bar"><span className="mov5-n">Line ${k + 1} / ${EI.length}, right ${good}</span><span className="grow"></span><button className="fig-btn" aria-label="Previous step" disabled=${k === 0} onClick=${() => setK(k - 1)}>‹ Back</button><button className="fig-btn" aria-label="Next step" disabled=${k === EI.length - 1} onClick=${() => setK(k + 1)}>Next ›</button><button className="fig-btn" onClick=${() => { setA({}); setK(0); }}>↻ Reset</button></div>`}>
      <${Code} lines=${['Intent i =', ...s.split('\n').map(x => '  ' + x), ...Array(3 - s.split('\n').length).fill(' ')]} on=${done && ex ? [s.split('\n').length] : []} />
      <div className="mov5-tabs" role="group" aria-label="Your answer">${[['Explicit', true], ['Implicit', false]].map(([x, v]) => html`<button key=${x} aria-pressed=${String(p === v)} disabled=${done && p !== v} onClick=${() => { if (!done) setA(Object.assign({}, a, { [k]: v })); }}>${x}</button>`)}</div>
      ${done && html`<${Ver} ok=${p === ex} t=${ex ? 'Explicit' : 'Implicit'} />`}</${Frame}>`;
  }

  /* ── section 10: the six parts of the Intent object ── */
  const SIX = [
    ['Component name', 'setComponent()\nsetClass()\nsetClassName()', 'getComponent()', 'The name of the component that should get the intent. It is what makes an intent explicit.', 'اسم الـ component اللي هيستلم. وهو اللي بيخلي الـ intent يبقى explicit.'],
    ['Action', 'setAction()', 'getAction()', 'The general task to be performed, such as ACTION_VIEW or ACTION_DIAL.', 'المهمة العامة المطلوبة، زي ' + c('ACTION_VIEW') + ' أو ' + c('ACTION_DIAL') + '.'],
    ['Data', 'setData()', '', 'The URI of the data. Its MIME type helps the system find the best component.', 'عنوان الـ data اللي هو الـ URI. ونوعها (MIME type) بيساعد السيستم يلاقي أنسب component.'],
    ['Category', 'addCategory()\nremoveCategory() ‡', 'getCategories() ‡', 'Extra information about the kind of component: BROWSABLE, GADGET, HOME. Optional, any number.', 'معلومة زيادة عن نوع الـ component: زي BROWSABLE و GADGET و HOME. اختيارية وبأي عدد.'],
    ['Extras', 'putExtra(key, value)', 'getExtras()', 'Key-value pairs that the receiving component uses.', 'أزواج key و value بيستخدمها الـ component اللي استلم.'],
    ['Flag', 'addFlags()', '', 'Tells the system how to treat the intent.', 'بيقول للسيستم يتعامل مع الـ intent إزاي.']];
  function Six({ ar }) {
    const [k, setK] = useState(0), s = SIX[k];
    return html`<${Frame} showAr=${ar} en=${`<b>${k + 1}. ${s[0]}.</b> ${s[3]}`} ar=${`<b>رقم ${k + 1}:</b> ${s[4]}`}><div className="mov5-mt" style=${{ fontFamily: 'var(--body)' }}>Intent object</div>
      <div className="mov5-six" role="group" aria-label="Part of the intent">${SIX.map((x, j) => html`<button key=${j} aria-pressed=${String(k === j)} onClick=${() => setK(j)}>${j + 1}. ${x[0]}</button>`)}</div>
      <div className="mov5-env" style=${{ minHeight: '84px' }}><b>write it with</b>${s[1].split('\n').map((x, j) => html`<div key=${j}>${x}</div>`)}${s[2] && html`<b>read it with</b><div>${s[2]}</div>`}</div></${Frame}>`;
  }

  /* ── section 12: one intent against one filter ── */
  function Filter({ ar }) {
    const [a, setA] = useState(0), [t, setT] = useState(0), [e, setE] = useState(0), [d, setD] = useState(0);
    const act = ['SEND', 'VIEW'][a], ty = ['text/plain', 'image/png'][t], rows = [['action', act, 'SEND', act === 'SEND'], ['data type', ty, 'text/plain', ty === 'text/plain'], ['category', 'DEFAULT ‡', d ? 'not written' : 'DEFAULT', !d], ['exported', 'other app', e ? 'true' : 'false', !!e]], bad = rows.findIndex(r => !r[3]);
    const T = bad < 0 ? ['Every check passes, so the system can start SendActivity and deliver the intent.', 'كل المقارنات نجحت، فالسيستم يقدر يشغل SendActivity ويسلمها الـ intent.'] : [
      ['The filter accepts the action <b>SEND</b> only.', 'الـ filter بيقبل action اسمه <b>SEND</b> بس.'], ['The filter accepts <b>text/plain</b>. A picture does not match.', 'الـ filter بيقبل ' + c('text/plain') + ' بس. الصورة مش هتطابق.'],
      ['Without the <b>DEFAULT</b> category an activity receives no implicit intent from startActivity( ) ‡.', 'من غير <b>DEFAULT</b> الـ activity مش هتستقبل implicit intent من ' + c('startActivity( )') + ' ‡.'], ['The slide has <b>exported="false"</b>: other apps cannot start this activity. Set it to true ‡.', 'السلايد كاتب ' + c('exported="false"') + ' يعني التطبيقات التانية متقدرش تفتحها. خليها true ‡.']][bad];
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]}><${Seg} label="Intent action" list=${['SEND', 'VIEW']} i=${a} set=${setA} /><${Seg} label="Intent type" list=${['text/plain', 'image/png']} i=${t} set=${setT} /><${Seg} label="Filter DEFAULT" list=${['written', 'missing']} i=${d} set=${setD} /><${Seg} label="exported" list=${['false', 'true']} i=${e} set=${setE} />
      <div className="mov5-tb">${['check', 'intent', 'SendActivity', ''].map((x, j) => html`<span key=${'h' + j} className="mov5-h">${x}</span>`)}${rows.map((r, i) => [html`<span key=${i + 'a'} className="mov5-k">${r[0]}</span>`, html`<span key=${i + 'b'}>${r[1]}</span>`, html`<span key=${i + 'c'}>${r[2]}</span>`, html`<span key=${i + 'd'} className=${r[3] ? 'mov5-y' : 'mov5-x'}>${r[3] ? '✓' : '✗'}</span>`])}</div>
      <${Ver} ok=${bad < 0} t=${bad < 0 ? 'Match: it can be started' : 'Not delivered'} /></${Frame}>`;
  }

  /* ── section 13: extras are found by their key ── */
  const VAL = ['Android By Javatpoint', 'Simple Tutorial'];
  function Extras({ ar }) {
    const [z, setZ] = useState(0), [i, ctl] = useRun(5, 2800), key = z ? 'value2' : 'Value2', bag = [{}, { Value1: VAL[0] }, { Value1: VAL[0], Value2: VAL[1] }][Math.min(i, 2)], g = k => k in bag ? bag[k] : 'null', open = i >= 3;
    const code = open ? ['Bundle extras =', '  getIntent().getExtras();', 'extras.getString("Value1");', `extras.getString("${key}");`] : ['i.putExtra("Value1",', `  "${VAL[0]}");`, 'i.putExtra("Value2",', `  "${VAL[1]}");`, 'startActivity(i);'];
    const T = [['The intent has an address and no extras yet.', 'الـ intent عليه عنوان، ولسه مفيهوش extras.'], ['<b>putExtra(key, value)</b> puts the first pair in.', 'النداء ' + c('putExtra') + ' حط أول زوج key و value.'], ['The second pair goes in. Both are added <b>before</b> startActivity(i).', 'الزوج التاني اتحط. والاتنين <b>قبل</b> سطر ' + c('startActivity(i)') + '.'],
      ['ActivityTwo is open. <b>getIntent().getExtras()</b> gives it the pairs in a Bundle.', 'الشاشة التانية فتحت. النداء ' + c('getIntent().getExtras()') + ' رجّع الأزواج في Bundle.'],
      z ? ['The key is <b>value2</b> with a small v. No such key, so the result is null ‡.', 'الـ key مكتوب بحرف v صغير. مفيش key بالاسم ده، فالناتج null ‡.'] : ['getString asks with the <b>same keys</b>, and the values come out.', 'الـ getString بتسأل <b>بنفس الـ keys</b>، فالقيم بتطلع.']][i];
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]} bar=${html`<${RunBar} n=${5} i=${i} ctl=${ctl} />`}><${Seg} label="Read key 2 as" list=${['Value2', 'value2']} i=${z} set=${j => { setZ(j); ctl.go(4); }} /><div className="mov5-n">${open ? 'ActivityTwo' : 'ActivityOne'}</div>
      <${Code} lines=${open ? code.concat(' ') : code} on=${[[], [0, 1], [2, 3], [0, 1], [2, 3]][i]} bad=${i === 4 && z ? [3] : []} />
      <div className="mov5-env"><b>${open ? 'Bundle extras' : 'intent i, extras'}</b>${[0, 1].map(j => html`<div key=${j}>${Object.keys(bag)[j] ? `${Object.keys(bag)[j]} = ${bag[Object.keys(bag)[j]]}` : '(empty)'}</div>`)}</div>
      <div className=${cx('mov5-node', i === 4 ? 'mov5-on' : 'mov5-off')}><b>What getString returns</b><div>1: ${i === 4 ? g('Value1') : ''}</div><div>2: ${i === 4 ? g(key) : ''}</div></div></${Frame}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'mo-5-uses': Uses, 'mo-5-figure': Figure, 'mo-5-open': Open, 'mo-5-twoscreens': TwoScreens, 'mo-5-deliver': Deliver, 'mo-5-which': Which, 'mo-5-six': Six, 'mo-5-filter': Filter, 'mo-5-extras': Extras });
})();

/* ── part L6 ── */
// Mobile Application Development visuals, Lecture 6 (services and threads): the three types when the app is closed, the "started into bound" sentence tested against both slide sets,
// the lifecycle figure row by row, a service simulator (start, bind, stop: the callbacks are computed), the FirstService code traced, the thread time figure, one core against two,
// service against thread event by event, and where a download runs (screen frozen, wrong thread, correct).
(function () {
  const { useState, useEffect } = React;
  const { html, Cap, calm } = window.FIGKIT;
  const CSS = `
.mov6-w{ max-width:440px; margin:0 auto; color:var(--ink); display:grid; gap:7px; } .mov6-w > *{ min-width:0; }
.mov6-tabs{ display:flex; gap:4px; } .mov6-tabs button, .mov6-btns button{ flex:1 1 auto; min-width:0; font:700 .76rem/1.15 var(--body); min-height:32px; padding:3px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.mov6-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; } .mov6-btns{ display:grid; grid-template-columns:1fr 1fr; gap:5px; } .mov6-btns button{ font-family:var(--mono); } .mov6-btns button[aria-pressed="true"]{ border-color:var(--fig-k); box-shadow:0 0 0 1.5px var(--fig-k); }
.mov6-seg{ display:grid; grid-template-columns:64px minmax(0,1fr); gap:6px; align-items:center; font:600 .77rem/1.2 var(--body); } .mov6-seg .mov6-tabs button{ min-height:30px; }
.mov6-n{ font:600 .78rem/1 var(--body); color:var(--graphite); font-variant-numeric:tabular-nums; }
.mov6-ph{ box-sizing:border-box; position:relative; width:210px; height:124px; margin:0 auto; border:6px solid var(--graphite); border-radius:13px; background:color-mix(in srgb, var(--fig-k) 9%, var(--paper)); overflow:hidden; padding:6px; display:grid; gap:5px; align-content:start; text-align:center; font:700 .84rem/1.3 var(--body); }
.mov6-not{ width:100%; box-sizing:border-box; text-align:left; font:700 .76rem/1.25 var(--body); padding:4px 7px; min-height:34px; border:1.5px solid var(--fig-k); border-radius:8px; background:var(--paper); color:var(--ink); cursor:pointer; } .mov6-emp{ font:600 .76rem/1.25 var(--body); color:var(--graphite); min-height:34px; display:grid; align-items:center; border:1.5px dashed var(--line); border-radius:8px; }
.mov6-app{ border-radius:8px; padding:12px 4px; background:var(--paper); border:1.5px solid var(--graphite); } .mov6-app.mov6-off{ border-style:dashed; color:var(--graphite); background:none; }
.mov6-ver{ border-radius:8px; border:2px solid var(--line); background:var(--paper); padding:6px 9px; font:700 .84rem/1.3 var(--body); } .mov6-ver.mov6-ok{ border-color:var(--ok); } .mov6-ver.mov6-no{ border-color:var(--pen); } .mov6-ver span{ display:block; font:600 .77rem/1.35 var(--body); }
.mov6-tb{ display:grid; border:1.5px solid var(--line); border-radius:8px; overflow:hidden; background:var(--paper); font:600 .77rem/1.3 var(--body); } .mov6-tb > span{ padding:4px 6px; border-top:1px solid var(--line); min-width:0; overflow-wrap:anywhere; } .mov6-tb > span.mov6-h{ border-top:0; font-weight:800; color:var(--fig-k); } .mov6-tb .mov6-y{ color:var(--ok); font-weight:800; } .mov6-tb .mov6-x{ color:var(--pen); font-weight:800; }
.mov6-say{ border-left:4px solid var(--fig-k); background:var(--paper); padding:5px 8px; font:600 .8rem/1.35 var(--body); min-height:2.7em; }
.fig-stage .mov6-svg{ display:block; width:100%; max-width:350px; height:auto; margin:0 auto; } .mov6-svg text{ font:600 15px/1 var(--body); fill:var(--ink); } .mov6-svg text.mov6-m{ font:600 14.5px/1 var(--mono); } .mov6-svg text.mov6-g{ fill:var(--graphite); } .mov6-svg text.mov6-kt{ fill:var(--fig-k); font-weight:800; }
.mov6-svg .mov6-bx{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.8; } .mov6-svg .mov6-bx.mov6-hot{ fill:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); stroke:var(--fig-k); stroke-width:2.4; } .mov6-svg .mov6-bx.mov6-end{ stroke:var(--pen); } .mov6-svg .mov6-bx.mov6-dead{ stroke-dasharray:5 4; }
.mov6-svg .mov6-act{ fill:color-mix(in srgb, var(--fig-k) 9%, var(--paper)); stroke:var(--fig-k); stroke-width:1.4; stroke-dasharray:4 3; } .mov6-svg .mov6-ln{ stroke:var(--graphite); stroke-width:2; } .mov6-svg .mov6-hd{ fill:var(--graphite); } .mov6-svg .mov6-lk{ stroke:var(--fig-k); stroke-width:3; } .mov6-svg .mov6-wait{ opacity:.28; }
.mov6-svg .mov6-dash{ stroke:var(--graphite); stroke-width:2; stroke-dasharray:3 4; } .mov6-svg .mov6-now{ stroke:var(--pen); stroke-width:2; } .mov6-svg .mov6-dot{ fill:var(--ink); } .mov6-svg .mov6-ring{ fill:none; stroke:var(--ink); stroke-width:1.8; } .mov6-svg .mov6-run{ stroke:var(--fig-k); stroke-width:6; }
.mov6-log{ border:1.5px solid var(--graphite); border-radius:8px; background:var(--paper); padding:5px 8px; font:600 .77rem/1.45 var(--mono); font-variant-ligatures:none; min-height:62px; overflow-wrap:anywhere; } .mov6-log small{ display:block; font:700 .75rem/1.25 var(--body); color:var(--graphite); } .mov6-log b{ color:var(--fig-k); font-weight:800; }
.mov6-code{ margin:0; font:500 .75rem/1.5 var(--mono); font-variant-ligatures:none; background:var(--paper); border:1.5px solid var(--line); border-radius:8px; padding:5px 0; white-space:pre; overflow:hidden; } .mov6-code > div{ padding:0 5px; border-left:4px solid transparent; min-height:1.5em; } .mov6-code > div.mov6-on{ background:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); border-color:var(--fig-k); font-weight:700; }
.mov6-lane{ display:grid; grid-template-columns:58px repeat(var(--n),minmax(0,1fr)); gap:3px; align-items:center; font:700 .75rem/1.15 var(--body); } .mov6-lane > i{ font-style:normal; display:grid; place-items:center; height:29px; border:1.4px solid var(--line); border-radius:5px; background:var(--paper); font:700 .75rem/1 var(--mono); } .mov6-lane > i.mov6-a{ background:color-mix(in srgb, var(--fig-k) 34%, var(--paper)); border-color:var(--fig-k); } .mov6-lane > i.mov6-b{ background:color-mix(in srgb, var(--ok) 26%, var(--paper)); border-color:var(--ok); } .mov6-lane > i.mov6-r{ background:color-mix(in srgb, var(--pen) 24%, var(--paper)); border-color:var(--pen); } .mov6-lane > i.mov6-f{ opacity:.35; border-style:dashed; }
.mov6-two{ display:grid; grid-template-columns:1fr 1fr; gap:7px; } .mov6-two > div{ min-width:0; border:1.8px solid var(--graphite); border-radius:9px; background:var(--paper); padding:6px 8px; font:600 .78rem/1.35 var(--body); min-height:112px; box-sizing:border-box; } .mov6-two b{ display:block; font-weight:800; color:var(--fig-k); margin-bottom:3px; } .mov6-two .mov6-lv{ border-color:var(--ok); } .mov6-two .mov6-dd{ border-color:var(--pen); border-style:dashed; }
`;
  if (!document.getElementById('mov6-css')) { const s = document.createElement('style'); s.id = 'mov6-css'; s.textContent = CSS; document.head.appendChild(s); }
  const cx = (...a) => a.filter(Boolean).join(' ');
  const Tabs = ({ list, i, set, label }) => html`<div className="mov6-tabs" role="group" aria-label=${label}>${list.map((x, j) => html`<button key=${j} aria-pressed=${String(i === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Seg = p => html`<div className="mov6-seg"><span>${p.label}</span><${Tabs} ...${p} /></div>`;
  const Frame = ({ en, ar, showAr, bar, children }) => html`<figure className="fig"><div className="fig-stage"><div className="mov6-w" dir="ltr">${children}</div></div><${Cap} en=${en} ar=${ar} showAr=${showAr} />${bar}</figure>`;
  const Ver = ({ ok, t, msg }) => html`<div className=${cx('mov6-ver', ok ? 'mov6-ok' : 'mov6-no')}>${ok ? '✓ ' : '✗ '}${t}${msg && html`<span>${msg}</span>`}</div>`;
  const TB = ({ cols, rows }) => html`<div className="mov6-tb" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((x, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'mov6-h' : /^yes/.test(x) ? 'mov6-y' : /^no\b/.test(x) ? 'mov6-x' : ''}>${x}</span>`))}</div>`;
  function useRun(n, ms = 2400) {
    const [i, setI] = useState(calm() ? 1e6 : 0), [play, setPlay] = useState(!calm()), j = Math.min(i, n - 1);
    useEffect(() => { if (!play) return; if (j >= n - 1) { setPlay(false); return; } const t = setTimeout(() => setI(j + 1), ms); return () => clearTimeout(t); }, [j, play, n]);
    return [j, { go: k => { setPlay(false); setI(k); }, replay: () => { setI(0); setPlay(!calm()); } }];
  }
  const RunBar = ({ n, i, ctl }) => html`<div className="fig-bar"><span className="mov6-n">Step ${i + 1} / ${n}</span><span className="grow"></span>
    <button className="fig-btn" onClick=${() => ctl.go(Math.max(0, i - 1))} disabled=${i === 0} aria-label="Previous step">‹ Back</button>
    <button className="fig-btn" onClick=${() => ctl.go(Math.min(n - 1, i + 1))} disabled=${i === n - 1} aria-label="Next step">Next ›</button>
    <button className="fig-btn" onClick=${ctl.replay}>↻ Replay</button></div>`;
  const Down = ({ x, y1, y2 }) => html`<g><line x1=${x} y1=${y1} x2=${x} y2=${y2 - 5} className="mov6-ln" /><polygon points=${`${x},${y2} ${x - 5},${y2 - 7} ${x + 5},${y2 - 7}`} className="mov6-hd" /></g>`;

  /* ── section 2: the three types, and what closing the app does ── */
  const TY = [['Foreground', 'Music service', 'startService( )'], ['Background', 'Compact storage', 'startService( )'], ['Bound', 'Data for the activity', 'bindService( )']];
  function Types({ ar }) {
    const [k, setK] = useState(0), [off, setOff] = useState(0), [tap, setTap] = useState(0);
    const alive = !off || k === 0, note = k === 0;
    const T = tap && note ? ['You try to swipe it away: it <b>cannot be dismissed</b>. The service must stop first, or leave the foreground.', 'حاولت تشيلها: <b>مش بتتشال</b>. لازم الـ service تقف الأول أو تخرج من الـ foreground.']
      : k === 0 ? (off ? ['The app is terminated, and the music <b>still plays</b>. The notification is still there.', 'التطبيق اتقفل، والموسيقى <b>لسه شغالة</b>، والـ notification مكانها.'] : ['It <b>must display a notification</b>. The user can pause and resume from it. Now close the app.', 'لازم تعرض <b>notification</b>، والمستخدم يوقف ويكمل منها. دلوقتي اقفل التطبيق.'])
      : k === 1 ? (off ? ['The app is terminated, so the service is <b>terminated with it</b>. This is the exam question of 2024/25.', 'التطبيق اتقفل، فالـ service <b>اتقفلت معاه</b>. وده سؤال امتحان 2024/25.'] : ['It works, but the user is <b>not notified</b>. No notification at all. Now close the app.', 'شغالة، بس المستخدم <b>مش بيتبلغ</b> بحاجة. مفيش notification. دلوقتي اقفل التطبيق.'])
      : off ? ['The bound activity is gone. <b>No client is left</b>, so the service is destroyed.', 'الـ activity اللي كانت مربوطة راحت. <b>مفيش ولا client</b>، فالـ service اتدمرت.'] : ['The activity is the <b>client</b>, the service is the <b>server</b>. It lives as long as somebody is bound.', 'الـ activity هي الـ <b>client</b> والـ service هي الـ <b>server</b>. عايشة طول ما فيه حد مربوط.'];
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]}>
      <${Tabs} label="Type of service" list=${TY.map(x => x[0])} i=${k} set=${j => { setK(j); setTap(0); }} /><${Seg} label="The app" list=${['open', 'terminated']} i=${off} set=${j => { setOff(j); setTap(0); }} />
      <div className="mov6-ph">${note ? html`<button className="mov6-not" aria-label="Try to dismiss the notification" onClick=${() => setTap(1)}>♪ Track 3 is playing<br />tap to swipe me away</button>` : html`<div className="mov6-emp">no notification</div>`}
        <div className=${cx('mov6-app', off && 'mov6-off')}>${off ? 'home screen' : k === 2 ? 'My app (bound)' : 'My app'}</div></div>
      <${Ver} ok=${alive} t=${TY[k][1] + (alive ? ': running' : ': destroyed')} msg=${'began with ' + TY[k][2]} /></${Frame}>`;
  }

  /* ── section 4: "started into bound but not vice versa": one sentence, two slide sets ── */
  // sb = a started service can be bound; bs = a bound service can also be a started one
  const SET = [{ sb: false, bs: true }, { sb: true, bs: true }], SAY = [{ sb: true, bs: false, q: '"Started services can be converted into bound services but not vice versa."' }, { sb: false, bs: true, q: '"A bound service can be a started service, but started service cannot be a bound service."' }];
  function Swap({ ar }) {
    const [q, setQ] = useState(0), [s, setS] = useState(0), S = SET[s], Q = SAY[q], h1 = S.sb === Q.sb, h2 = S.bs === Q.bs, ok = h1 && h2, yn = b => b ? 'yes' : 'no';
    const T = q === 0 ? (s === 0 ? ['The exam took the 2025 sentence and <b>swapped the two types</b>. Both halves are wrong: <b>False</b>.', 'الامتحان خد جملة 2025 و<b>بدل النوعين</b>. النصين غلط، يبقى <b>False</b>.'] : ['With the older slides the first half passes, but <b>"not vice versa"</b> has no support: still <b>False</b>.', 'مع السلايدات القديمة النص الأول ماشي، بس النص التاني <b>not vice versa</b> غلط: برضه <b>False</b>.'])
      : s === 0 ? ['This is the 2025 slide <b>word for word</b>. If the exam gives it, answer <b>True</b>.', 'دي جملة سلايد 2025 <b>بالنص</b>. لو جت في الامتحان جاوب <b>True</b>.'] : ['The older slides (and real Android ‡) disagree. The 2025 slides lead, so in the exam answer <b>True</b>.', 'السلايدات القديمة (والـ Android الحقيقي ‡) مختلفين معاها. بس سلايدات 2025 هي الأساس، فجاوب <b>True</b>.'];
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]}><${Seg} label="Sentence" list=${['Exam 2025/26', '2025 slide']} i=${q} set=${setQ} /><div className="mov6-say">${Q.q}</div><${Seg} label="Check by" list=${['2025 slides', 'older slides']} i=${s} set=${setS} />
      <${TB} cols="1.5fr 1fr 1fr" rows=${[['Direction', 'sentence', 'slides'], ['started → bound', yn(Q.sb), yn(S.sb)], ['bound → started', yn(Q.bs), yn(S.bs) + (s ? ' (not denied)' : '')]]} />
      <${Ver} ok=${ok} t=${ok ? 'Both halves agree' : !h1 && !h2 ? 'Both halves disagree' : 'One half disagrees'} /></${Frame}>`;
  }

  /* ── section 6: the lifecycle figure, drawn row by row in the exam order ── */
  const LF = [
    ['Start with the call: <b>startService( )</b> on the left, <b>bindService( )</b> on the right.', 'ابدأ بالنداء: الشمال <b>startService</b>، واليمين <b>bindService</b>.'],
    ['Both columns: <b>onCreate( )</b>, one time setup. It is outside the shaded box.', 'العمودين زي بعض: <b>onCreate</b>، تجهيز مرة واحدة، وبره المربع المظلل.'],
    ['Here they differ: <b>onStartCommand( )</b> against <b>onBind( )</b>. The active lifetime begins.', 'هنا الفرق: <b>onStartCommand</b> قصاد <b>onBind</b>. وهنا بيبدأ الـ active lifetime.'],
    ['The life itself: the service is <b>running</b>, or <b>clients are bound</b> to it. No paused state!', 'الشغل نفسه: الـ service <b>running</b>، أو فيه <b>clients مربوطين</b>. ومفيش حالة paused!'],
    ['The end. Left: stopped by itself or by a client. Right: <b>all</b> clients unbind, then <b>onUnbind( )</b>.', 'النهاية. الشمال: وقفت نفسها أو client وقفها. اليمين: <b>كل</b> الـ clients فكوا، وبعدها <b>onUnbind</b>.'],
    ['Both columns again: <b>onDestroy( )</b>, clean up. Outside the box.', 'العمودين زي بعض تاني: <b>onDestroy</b> للتنضيف، وبره المربع.'],
    ['Service shut down. Write the names: <b>Unbounded service</b> and <b>Bounded service</b>.', 'الـ service اتقفلت. اكتب الاسمين تحت: <b>Unbounded service</b> و <b>Bounded service</b>.']];
  function Life({ ar }) {
    const [i, ctl] = useRun(LF.length, 2700), L = 84, R = 246;
    const w = k => k > i ? 'mov6-wait' : '';
    const B = (k, x, y, lines, o = {}) => { const h = lines.length > 1 ? 40 : 27; return html`<g className=${w(k)}>${o.from != null && html`<${Down} x=${x} y1=${o.from} y2=${y} />`}<rect x=${x - 77} y=${y} width="154" height=${h} rx=${o.pill ? 13 : 4} className=${cx('mov6-bx', k === i && 'mov6-hot', o.end && 'mov6-end')} />${lines.map((t, j) => html`<text key=${j} x=${x} y=${y + 18.5 + j * 15} textAnchor="middle" className=${o.pill ? '' : 'mov6-m'}>${t}</text>`)}</g>`; };
    const Tx = (k, x, y, t, cl) => html`<text x=${x} y=${y} textAnchor="middle" className=${cx(cl, w(k))}>${t}</text>`;
    return html`<${Frame} showAr=${ar} en=${LF[i][0]} ar=${LF[i][1]} bar=${html`<${RunBar} n=${LF.length} i=${i} ctl=${ctl} />`}>
      <svg className="mov6-svg" viewBox="0 0 330 318" role="img" aria-label="Service lifecycle: unbounded service on the left, bounded service on the right, active lifetime shaded">
        <rect x="2" y="74" width="326" height="152" rx="6" className=${cx('mov6-act', w(2))} />
        ${B(0, L, 2, ['startService()'], { pill: 1 })}${B(0, R, 2, ['bindService()'], { pill: 1 })}
        ${B(1, L, 40, ['onCreate()'], { from: 29 })}${B(1, R, 40, ['onCreate()'], { from: 29 })}
        ${B(2, L, 79, ['onStartCommand()'], { from: 67 })}${B(2, R, 79, ['onBind()'], { from: 67 })}
        ${B(3, L, 117, ['Service', 'running'], { pill: 1, from: 106 })}${B(3, R, 117, ['Clients are', 'bound to service'], { pill: 1, from: 106 })}
        ${Tx(4, L, 173, 'stopped by itself')}${Tx(4, L, 190, 'or by a client')}${Tx(4, R, 172, 'all clients call')}${Tx(4, R, 187, 'unbindService()')}
        <text x="74" y="214" textAnchor="end" className=${cx('mov6-kt', w(2))}>active</text><text x="94" y="214" className=${cx('mov6-kt', w(2))}>lifetime</text>
        ${B(4, R, 194, ['onUnbind()'])}
        ${B(5, L, 233, ['onDestroy()'], { from: 195 })}${B(5, R, 233, ['onDestroy()'], { from: 221 })}
        ${B(6, L, 271, ['Service shut down'], { pill: 1, end: 1, from: 260 })}${B(6, R, 271, ['Service shut down'], { pill: 1, end: 1, from: 260 })}
        ${Tx(6, L, 314, 'UNBOUNDED', 'mov6-kt')}${Tx(6, R, 314, 'BOUNDED', 'mov6-kt')}</svg></${Frame}>`;
  }

  /* ── section 8: the simulator. The callbacks are computed by the rules of the lecture ── */
  const S0 = { alive: false, started: false, b: [false, false], everBound: false, log: [], last: '', add: [] };
  const step = (s, act) => {   // act: start | stop | 0 | 1 (client A or B toggles its binding)
    const n = { alive: s.alive, started: s.started, b: s.b.slice(), everBound: s.everBound, log: s.log, last: act, add: [] }, fresh = () => { if (!n.alive) { n.alive = true; n.everBound = false; n.log = []; n.add.push('onCreate'); } };
    if (act === 'start') { fresh(); n.started = true; n.add.push('onStartCommand'); }
    else if (act === 'stop') n.started = false;
    else if (!s.b[act]) { fresh(); n.b[act] = true; if (!n.everBound) { n.everBound = true; n.add.push('onBind'); } n.last = 'bind'; }
    else { n.b[act] = false; n.last = 'unbind'; if (!n.b[0] && !n.b[1] && !s.reb) n.add.push('onUnbind'); }
    const free = !n.b[0] && !n.b[1];
    n.reb = n.alive && n.everBound && (n.last === 'unbind' && free || !!s.reb);   // onUnbind already came once: a new client gets the same IBinder, with no new callback
    if (n.alive && !n.started && free) { n.alive = false; n.reb = false; n.add.push('onDestroy'); }
    n.log = n.log.concat(n.add); n.was = { alive: s.alive, started: s.started }; return n;
  };
  function Sim({ ar }) {
    const [s, setS] = useState(S0), go = a => setS(p => step(p, a)), cl = s.b.filter(Boolean).length, w = s.was || S0, twice = s.last === 'start' && w.alive;
    const T = !s.last ? ['Nothing exists yet. Tap <b>startService</b> or let an activity <b>bind</b>, and read the callbacks.', 'لسه مفيش service. اضغط <b>startService</b> أو خلي activity <b>تربط</b>، وشوف الـ callbacks.']
      : s.last === 'stop' ? (!w.alive ? ['There is no service to stop.', 'مفيش service أصلا عشان توقفها.'] : !w.started ? ['Right now it is only bound, not started. <b>stopService does nothing</b>: the clients keep it alive.', 'هي دلوقتي مربوطة بس، مش started. <b>النداء ده مالوش تأثير</b>، والـ clients هما اللي مخلينها عايشة.'] : s.alive ? ['Stopped, but <b>still alive</b>: a client is bound. It dies when all of them unbind.', 'طلبت توقف، بس <b>لسه عايشة</b>: فيه client مربوط. هتموت لما كلهم يفكوا.'] : ['Nobody is bound, so <b>onDestroy</b> comes at once. There is no onStop.', 'محدش مربوط، فـ <b>onDestroy</b> جت على طول. ومفيش حاجة اسمها onStop.'])
      : s.last === 'start' ? (twice ? ['It already exists: <b>no second onCreate</b>, only onStartCommand.', 'هي موجودة أصلا: <b>onCreate مش بتتنادى تاني</b>، onStartCommand بس.'] : ['startService first, <b>then</b> the system invokes onStartCommand. It runs until somebody stops it.', 'الأول startService، <b>وبعدها</b> السيستم ينادي onStartCommand. وتفضل شغالة لحد ما حد يوقفها.'])
      : s.last === 'bind' ? (s.add.includes('onBind') ? ['The client is bound and receives an <b>IBinder</b> to talk to the service.', 'الـ client اتربط، واستلم <b>IBinder</b> يكلم بيه الـ service.'] : ['Bound, with <b>no new callback</b>: the system gives this client the same IBinder ‡.', 'اتربط <b>من غير callback جديد</b>: السيستم بيديله نفس الـ IBinder ‡.'])
      : cl ? ['One client left, but the other is <b>still bound</b>: the service stays.', 'واحد فك، بس التاني <b>لسه مربوط</b>: الـ service مكملة.'] : s.alive ? ['All clients unbound, but it was <b>started</b> too, so it still runs until it is stopped.', 'كلهم فكوا، بس هي كمان <b>started</b>، فهتكمل لحد ما حد يوقفها.'] : ['The last client unbound: the system <b>destroys</b> it. A bound service does not stop itself.', 'آخر client فك الربط: السيستم <b>دمرها</b>. الـ bound مش محتاجة توقف نفسها.'];
    const Cl = j => html`<g><rect x="4" y=${6 + j * 50} width="92" height="34" rx="6" className=${cx('mov6-bx', s.b[j] && 'mov6-hot')} /><text x="50" y=${28 + j * 50} textAnchor="middle">Activity ${'AB'[j]}</text>${s.b[j] && html`<line x1="97" y1=${23 + j * 50} x2="168" y2=${j ? 56 : 40} className="mov6-lk" />`}</g>`;
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]} bar=${html`<div className="fig-bar"><span className="mov6-n">clients bound: ${cl}</span><span className="grow"></span><button className="fig-btn" onClick=${() => setS(S0)}>↻ Reset</button></div>`}>
      <svg className="mov6-svg" viewBox="0 0 320 96" role="img" aria-label=${'Service ' + (s.alive ? 'alive' : 'not alive') + ', clients bound ' + cl}>${Cl(0)}${Cl(1)}<rect x="168" y="14" width="148" height="68" rx="14" className=${cx('mov6-bx', s.alive ? 'mov6-hot' : 'mov6-dead')} /><text x="242" y="42" textAnchor="middle">${s.alive ? 'Service' : 'no service'}</text>${s.alive && html`<text x="242" y="64" textAnchor="middle" className="mov6-g">${s.started ? 'started: yes' : 'started: no'}</text>`}</svg>
      <div className="mov6-btns"><button onClick=${() => go('start')}>startService( )</button><button onClick=${() => go('stop')}>stopService( )</button>${[0, 1].map(j => html`<button key=${j} aria-pressed=${String(s.b[j])} onClick=${() => go(j)}>${'AB'[j]}: ${s.b[j] ? 'unbind' : 'bind'}</button>`)}</div>
      <div className="mov6-log"><small>Callbacks of this service, in order</small>${s.log.length > 7 ? '... ' : ''}${s.log.slice(-7).map((x, j, a) => html`<span key=${j}>${j >= a.length - s.add.length ? html`<b>${x}</b>` : x}${j < a.length - 1 ? ', ' : ''}</span>`)}</div></${Frame}>`;
  }

  /* ── section 9: FirstService, line by line ── */
  const FS = ['startService(i);  // activity', 'IBinder onBind(Intent arg0)', '{ return null; }', 'int onStartCommand(...) {', '  Log.d(TAG, "... started");', '  stopSelf();', '  return START_NOT_STICKY; }', 'void onDestroy() {', '  super.onDestroy();', '  Log.d(TAG, "... destroyed"); }'];
  const FT = [
    { on: [0], o: 0, en: 'The activity asks for the service with an <b>explicit intent</b>.', ar: 'الـ activity بتطلب الـ service بـ <b>explicit intent</b>.' },
    { on: [3], o: 0, en: 'The system creates the object (onCreate, not written here), then invokes <b>onStartCommand</b>.', ar: 'السيستم بيعمل الـ object (onCreate مش مكتوبة هنا)، وبعدها ينادي <b>onStartCommand</b>.' },
    { on: [4], o: 1, en: 'The first log line.', ar: 'أول سطر في الـ log.' },
    { on: [5], o: 1, en: '<b>stopSelf</b>: the service asks to be stopped. The method still finishes its own lines ‡.', ar: 'النداء <b>stopSelf</b>: الـ service بتطلب توقف نفسها. والـ method بتكمل باقي سطورها ‡.' },
    { on: [6], o: 1, en: 'START_NOT_STICKY: if Android kills it, <b>do not</b> create it again ‡.', ar: 'القيمة دي معناها: لو السيستم قتلها <b>ماترجعهاش</b> تاني ‡.' },
    { on: [7, 8, 9], o: 2, en: 'The last call it receives: <b>onDestroy</b>. The second log line appears.', ar: 'آخر نداء بييجي لها: <b>onDestroy</b>. وظهر السطر التاني.' },
    { on: [1, 2], o: 2, en: 'And <b>onBind never ran</b>: nobody called bindService. It is written because it must be there, and null means no binding.', ar: 'أما <b>onBind فما اشتغلتش</b>: محدش نادى bindService. مكتوبة عشان إجبارية، و null يعني مفيش ربط.' }];
  function Trace({ ar }) {
    const [i, ctl] = useRun(FT.length, 2700), s = FT[i];
    return html`<${Frame} showAr=${ar} en=${s.en} ar=${s.ar} bar=${html`<${RunBar} n=${FT.length} i=${i} ctl=${ctl} />`}><div className="mov6-code">${FS.map((l, j) => html`<div key=${j} className=${s.on.includes(j) ? 'mov6-on' : ''}>${l}</div>`)}</div>
      <div className="mov6-log"><small>Log</small>${['FirstService started', 'FirstService destroyed'].slice(0, s.o).map((x, j) => html`<div key=${j}>${x}</div>`)}</div></${Frame}>`;
  }

  /* ── section 10: the figure "The Idea of Threads". Times are read from the slide's drawing, 0 to 100 ── */
  const TH = [['Main', [[0, 15], [47, 65]]], ['Thread 2', [[15, 31]]], ['Thread 3', [[31, 47], [65, 80], [91, 100]]]], AT = [7, 23, 39, 56, 72, 85, 96, 100];
  const runs = t => TH.filter(x => x[1].some(([a, b]) => t >= a && t < b)).map(x => x[0]);
  const TC = [
    ['The <b>main thread begins first</b> (black dot).', 'الـ <b>main thread بيبدأ الأول</b> (النقطة السودا).'],
    ['Main is <b>suspended</b> (the // mark and the dashed line) while thread 2 runs from begin to end without a break.', 'الـ main <b>اتوقف مؤقتا</b> (الشرطتين والخط المتقطع)، و thread 2 اشتغل من أوله لآخره من غير وقوف.'],
    ['Thread 2 has <b>ended</b> (dot in a circle). Thread 3 begins last.', 'خلص thread 2 (نقطة جوه <b>دايرة</b>)، و thread 3 بدأ آخر واحد.'],
    ['Main is <b>resumed</b> and goes to its end. Thread 3 waits: its first suspension.', 'الـ main <b>رجع يكمل</b> لحد نهايته. و thread 3 مستني: أول وقوف ليه.'],
    ['The main thread has ended, and thread 3 <b>still runs</b>.', 'الـ main thread خلص، و thread 3 <b>لسه شغال</b>.'],
    ['Thread 3 is suspended <b>for the second time</b>. Here nobody runs.', 'وقف thread 3 <b>للمرة التانية</b>. هنا محدش شغال.'],
    ['Thread 3 is resumed for the last part.', 'رجع thread 3 يكمل آخر حتة.'],
    ['Thread 3 ends last. In this drawing <b>one thread runs at a time</b> and they take turns: concurrent, not parallel ‡.', 'آخر واحد خلص هو thread 3. في الرسمة <b>واحد بس شغال كل مرة</b> وبيبدلوا: ده concurrent مش parallel ‡.']];
  function Time({ ar }) {
    const [i, ctl] = useRun(AT.length, 2600), t = AT[i], X = v => 82 + v * 2.32, now = runs(t);
    return html`<${Frame} showAr=${ar} en=${TC[i][0]} ar=${TC[i][1]} bar=${html`<${RunBar} n=${AT.length} i=${i} ctl=${ctl} />`}>
      <svg className="mov6-svg" viewBox="0 0 330 178" role="img" aria-label="Three threads on one time axis with begin, end and suspended marks">
        ${TH.map(([n, sg], j) => { const y = 24 + j * 44, on = now.includes(n), last = sg[sg.length - 1][1]; return html`<g key=${n}><text x="2" y=${y + 5} className=${on ? 'mov6-kt' : ''}>${n}</text>
          ${sg.map(([a, b], m) => html`<g key=${m}><line x1=${X(a)} y1=${y} x2=${X(b)} y2=${y} className=${on && t >= a && t < b ? 'mov6-run' : 'mov6-ln'} />${m > 0 && html`<g><line x1=${X(sg[m - 1][1]) + 4} y1=${y} x2=${X(a) - 4} y2=${y} className="mov6-dash" />${[X(sg[m - 1][1]), X(a)].map((q, z) => html`<g key=${z}><line x1=${q - 5} y1=${y + 8} x2=${q} y2=${y - 8} className="mov6-ln" /><line x1=${q} y1=${y + 8} x2=${q + 5} y2=${y - 8} className="mov6-ln" /></g>`)}</g>`}</g>`)}
          <circle cx=${X(sg[0][0])} cy=${y} r="5" className="mov6-dot" /><circle cx=${X(last)} cy=${y} r="4" className="mov6-dot" /><circle cx=${X(last)} cy=${y} r="8" className="mov6-ring" /></g>`; })}
        <line x1=${X(t)} y1="4" x2=${X(t)} y2="134" className="mov6-now" /><text x="82" y="150" className="mov6-g">Time →</text>
        <circle cx="12" cy="168" r="5" className="mov6-dot" /><text x="22" y="173">Begin</text><circle cx="84" cy="168" r="4" className="mov6-dot" /><circle cx="84" cy="168" r="8" className="mov6-ring" /><text x="97" y="173">End</text><text x="142" y="173">// Suspended/Resumed</text></svg>
      <div className="mov6-say" style=${{ minHeight: 0 }}>Running now: ${now.join(', ') || 'nobody'}</div></${Frame}>`;
  }

  /* ── section 10: concurrency against parallelism ── */
  const PN = 4;   // each task has 4 pieces
  function Par({ ar }) {
    const [two, setTwo] = useState(0), n = two ? PN : 2 * PN, [i, ctl] = useRun(n + 1, 800), done = k => two ? i : Math.floor((i + (k ? 0 : 1)) / 2);
    const cell = (core, t) => two ? 'AB'[core] : core ? '' : 'AB'[t % 2], end = i === n;
    const T = two ? (end ? [`<b>Parallelism</b>: both tasks run at the <b>very same moment</b>, on two cores ‡. Finished after ${n} units.`, `الـ <b>parallelism</b>: المهمتين شغالين في <b>نفس اللحظة بالظبط</b> على 2 cores ‡. خلصوا بعد ${n} وحدات.`] : ['Core 1 runs A and core 2 runs B, <b>together</b>.', 'الـ core الأول بيشغل A والتاني بيشغل B <b>مع بعض</b>.'])
      : end ? [`<b>Concurrency</b>: both made progress in the same period, by <b>switching</b> on one core ‡. Finished after ${n} units.`, `الـ <b>concurrency</b>: الاتنين اتقدموا في نفس الفترة <b>بالتبديل</b> على core واحد ‡. خلصوا بعد ${n} وحدات.`] : ['One core: a piece of A, a piece of B, a piece of A... <b>One at a time.</b>', 'الـ core واحد: حتة من A وبعدها حتة من B وهكذا. <b>واحدة واحدة.</b>'];
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]} bar=${html`<${RunBar} n=${n + 1} i=${i} ctl=${ctl} />`}><${Seg} label="Machine" list=${['one core', 'two cores']} i=${two} set=${j => { setTwo(j); ctl.replay(); }} />
      ${(two ? [0, 1] : [0]).map(k => html`<div key=${k} className="mov6-lane" style=${{ '--n': 2 * PN }}><span>Core ${k + 1}</span>${Array.from({ length: 2 * PN }, (_, t) => { const x = t < n ? cell(k, t) : ''; return html`<i key=${t} className=${t < i && x ? (x === 'A' ? 'mov6-a' : 'mov6-b') : 'mov6-f'}>${t < i ? x : ''}</i>`; })}</div>`)}
      <${TB} cols="1fr 1fr 1fr" rows=${[['Time', 'Task A', 'Task B'], [String(i), done(0) + ' / ' + PN, done(1) + ' / ' + PN]]} /></${Frame}>`;
  }

  /* ── section 11: service against thread, one event at a time ── */
  const EV = [
    ['What is it?', 'A running <b>Android component</b> in the background of an application.', 0, 'An <b>OS level feature</b>: it divides a process into lightweight tasks.', 0, 'Row 1 of the 2025 table: component against OS feature.', 'أول صف في جدول 2025: component في Android قصاد ميزة في نظام التشغيل.'],
    ['Destroyed by an error', 'Android makes sure to <b>restart or resume</b> it.', 1, 'The OS will <b>not guarantee</b> to restart it.', -1, 'Row 2. The word to remember is <b>restart</b>.', 'الصف التاني. الكلمة المهمة هي <b>restart</b>.'],
    ['Activity destroyed', '<b>Still runs</b>, unless it is stopped explicitly. Own lifecycle.', 1, 'Tied to the <b>process</b>, not to the activity (2025 wording).', 1, 'Row 3. The service does not depend on the activity.', 'الصف التالت. الـ service مش معتمدة على الـ activity.'],
    ['Process destroyed', 'Restarted if it returned <b>START_STICKY</b> (older slides).', 1, '<b>Stopped or killed</b> with its process.', -1, 'A thread cannot live outside its process.', 'الـ thread مايقدرش يعيش بره الـ process بتاعته.'],
    ['Low memory', 'Has a <b>priority level</b> that Android considers.', 1, 'Android does <b>not consider</b> threads.', -1, 'An extra row from the older slides and the revision sheet.', 'صف زيادة من السلايدات القديمة والـ revision sheet.'],
    ['Where does it run?', 'On the <b>same thread that created it</b>. Not a background thread!', 0, 'It <b>is</b> its own path of execution inside the program.', 0, 'The sentence for full marks, and a True/False of 2025/26.', 'الجملة اللي بتكمل الدرجة، وجت صح وغلط في 2025/26.']];
  function Cmp({ ar }) {
    const [k, setK] = useState(5), e = EV[k], cl = v => v > 0 ? 'mov6-lv' : v < 0 ? 'mov6-dd' : '';
    return html`<${Frame} showAr=${ar} en=${e[5]} ar=${e[6]}><div className="mov6-btns" role="group" aria-label="Question or event">${EV.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} style=${{ fontFamily: 'var(--body)' }} onClick=${() => setK(j)}>${x[0]}</button>`)}</div>
      <div className="mov6-two"><div className=${cl(e[2])}><b>Service</b><span dangerouslySetInnerHTML=${{ __html: e[1].replace(/<(\/?)b>/g, '<$1strong>') }}></span></div><div className=${cl(e[4])}><b>Thread</b><span dangerouslySetInnerHTML=${{ __html: e[3].replace(/<(\/?)b>/g, '<$1strong>') }}></span></div></div></${Frame}>`;
  }

  /* ── section 12: where does the download run? (5 seconds, our example) ── */
  const DL = 5, WAY = ['no thread', 'thread only', 'thread + post'];
  function Freeze({ ar }) {
    const [k, setK] = useState(0), [i, ctl] = useRun(DL + 2, 1100), load = i > 0 && i <= DL, end = i > DL, ui = t => t === 0 ? 'tap' : t <= DL ? (k ? '' : 'D') : k === 2 ? 'set' : '', wk = t => t > 0 && t <= DL && k ? 'D' : t > DL && k === 1 ? 'set' : '';
    const T = i === 0 ? ['A tap on Start calls the service. By default its code runs on the <b>UI thread</b>.', 'ضغطة على Start بتشغل الـ service. والكود بتاعها بيشتغل عادي على الـ <b>UI thread</b>.']
      : k === 0 ? (end ? ['Rule 1 is broken: the UI thread was busy, so the user sees <b>ANR</b>. A service is not a background thread.', 'القاعدة الأولى اتكسرت: الـ UI thread كان مشغول، فظهر <b>ANR</b>. الـ service مش background thread.'] : ['The UI thread is <b>busy with D</b> (the download). It cannot draw or answer taps: the screen is frozen.', 'الـ UI thread <b>مشغول بالتحميل</b> (حرف D). مش قادر يرسم ولا يرد على اللمس: الشاشة متجمدة.'])
      : !end ? ['A <b>worker thread</b> downloads. The UI thread is free, so the screen answers every tap.', 'فيه <b>worker thread</b> بيحمل. والـ UI thread فاضي، فالشاشة بترد على كل لمسة.']
      : k === 1 ? ['Rule 2 is broken: the worker changed the TextView itself. The UI toolkit is <b>not thread-safe</b>.', 'القاعدة التانية اتكسرت: الـ worker غيّر الـ TextView بنفسه. وأدوات الـ UI <b>مش thread-safe</b>.'] : ['Both rules are kept: the work on the worker, and only the <b>last step</b> is posted to the UI thread.', 'القاعدتين اتحققوا: الشغل على الـ worker، و<b>آخر خطوة</b> بس اتبعتت للـ UI thread.'];
    const Lane = (name, f, bad) => html`<div className="mov6-lane" style=${{ '--n': DL + 2 }}><span>${name}</span>${Array.from({ length: DL + 2 }, (_, t) => { const x = t <= i ? f(t) : ''; return html`<i key=${t} className=${t > i ? 'mov6-f' : !x ? '' : bad(x) ? 'mov6-r' : x === 'D' ? 'mov6-a' : 'mov6-b'}>${x}</i>`; })}</div>`;
    const scr = i === 0 ? ['Start', 'ready'] : !end ? (k ? ['Loading...', 'taps work'] : ['frozen', 'taps are ignored']) : k === 0 ? ['App not responding', 'ANR dialog'] : k === 1 ? ['error', 'wrong thread touched the UI'] : ['Done!', 'text changed'];
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]} bar=${html`<${RunBar} n=${DL + 2} i=${i} ctl=${ctl} />`}><${Tabs} label="Where the download runs" list=${WAY} i=${k} set=${j => { setK(j); ctl.replay(); }} />
      <div className="mov6-ph" style=${{ height: '86px' }}><div className=${cx('mov6-app', load && !k && 'mov6-off')} style=${{ padding: '9px 4px' }}>${scr[0]}<div style=${{ font: '600 .76rem/1.3 var(--body)' }}>${scr[1]}</div></div></div>
      ${Lane('UI thread', ui, x => x === 'D')}${Lane('Worker', wk, x => x === 'set')}</${Frame}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'mo-6-types': Types, 'mo-6-swap': Swap, 'mo-6-life': Life, 'mo-6-sim': Sim, 'mo-6-code': Trace, 'mo-6-time': Time, 'mo-6-par': Par, 'mo-6-cmp': Cmp, 'mo-6-freeze': Freeze });
})();

/* ── part L7 ── */
// Mobile Application Development visuals, Lecture 7: the action string against the intent filter, static and dynamic receivers in every app state, the five system events on a phone,
// the manifest declaration piece by piece, a dynamic registration from birth to unregister, our own broadcast traced, the 10 second limit, and receiver against listener.
(function () {
  const { useState, useEffect } = React;
  const { html, Cap, calm } = window.FIGKIT;
  const CSS = `
.mov7-w{ max-width:430px; margin:0 auto; color:var(--ink); display:grid; gap:8px; } .mov7-w > *{ min-width:0; }
.mov7-tabs{ display:flex; gap:4px; } .mov7-tabs button{ flex:1 1 auto; min-width:0; font:700 .77rem/1.15 var(--body); min-height:32px; padding:4px 4px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.mov7-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; } .mov7-tabs button:disabled{ opacity:.4; cursor:default; }
.mov7-seg{ display:grid; grid-template-columns:74px minmax(0,1fr); gap:6px; align-items:center; font:600 .77rem/1.2 var(--body); }
.mov7-code{ margin:0; font:500 .77rem/1.45 var(--mono); font-variant-ligatures:none; background:var(--paper); border:1.5px solid var(--line); border-radius:8px; padding:5px 0; white-space:pre; overflow:hidden; }
.mov7-code > div{ padding:0 6px; border-left:4px solid transparent; min-height:1.45em; } .mov7-code > div.mov7-on{ background:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); border-color:var(--fig-k); font-weight:700; }
.mov7-code > div.mov7-bad{ background:color-mix(in srgb, var(--pen) 16%, var(--paper)); border-color:var(--pen); } .mov7-code > div.mov7-dim{ opacity:.45; }
.mov7-ver{ border-radius:8px; border:2px solid var(--line); background:var(--paper); padding:6px 9px; font:700 .82rem/1.3 var(--body); } .mov7-ver.mov7-ok{ border-color:var(--ok); } .mov7-ver.mov7-no{ border-color:var(--pen); } .mov7-ver span{ display:block; font:600 .77rem/1.35 var(--body); }
.mov7-n{ font:600 .78rem/1 var(--body); color:var(--graphite); font-variant-numeric:tabular-nums; }
.mov7-rows{ display:grid; gap:4px; } .mov7-row{ display:grid; grid-template-columns:minmax(0,1fr) auto; gap:6px; align-items:center; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:4px 8px; min-height:26px; box-sizing:border-box; font:600 .77rem/1.25 var(--mono); }
.mov7-row small{ display:block; font:700 .75rem/1.2 var(--body); color:var(--graphite); } .mov7-row b{ font:800 .77rem/1.15 var(--body); text-align:right; } .mov7-row.mov7-ok{ border-color:var(--ok); box-shadow:0 0 0 1px var(--ok); } .mov7-row.mov7-ok b{ color:var(--ok); } .mov7-row.mov7-no b{ color:var(--pen); } .mov7-row.mov7-off{ border-style:dashed; }
.mov7-env{ border:2px solid var(--fig-k); border-radius:9px; background:var(--paper); padding:5px 9px 6px; font:600 .77rem/1.45 var(--mono); } .mov7-env > b{ display:block; font:800 .77rem/1.3 var(--body); color:var(--fig-k); } .mov7-env > div{ min-height:1.45em; } .mov7-env.mov7-ghost{ border-style:dashed; opacity:.5; } .mov7-env i{ font-style:normal; background:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); border-radius:4px; }
.mov7-pair{ display:grid; grid-template-columns:92px minmax(0,1fr); gap:9px; align-items:center; }
.mov7-ph{ position:relative; box-sizing:border-box; width:92px; height:140px; border:3px solid var(--graphite); border-radius:14px; background:var(--paper); padding:13px 5px 9px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:5px; text-align:center; font:700 .75rem/1.2 var(--body); overflow:hidden; }
.mov7-ph::before{ content:""; position:absolute; top:4px; left:50%; width:22px; height:3px; margin-left:-11px; border-radius:2px; background:var(--graphite); } .mov7-ph::after{ content:""; position:absolute; bottom:3px; left:50%; width:30px; height:2.5px; margin-left:-15px; border-radius:2px; background:var(--line); }
.mov7-ph.mov7-app{ background:color-mix(in srgb, var(--fig-k) 18%, var(--paper)); } .mov7-ph big{ font:800 1.25rem/1 var(--body); } .mov7-ph span{ color:var(--graphite); }
.mov7-ic{ display:grid; grid-template-columns:repeat(3,16px); gap:6px; } .mov7-ic i{ height:16px; border-radius:5px; background:var(--line); } .mov7-ic i.mov7-me{ background:var(--fig-k); }
.mov7-bat{ position:relative; width:40px; height:18px; border:2px solid var(--graphite); border-radius:4px; overflow:hidden; } .mov7-bat i{ position:absolute; left:0; top:0; bottom:0; background:var(--ok); } .mov7-bat i.mov7-low{ background:var(--pen); }
.mov7-lane{ display:grid; gap:3px; font:700 .77rem/1.2 var(--body); } .mov7-track{ position:relative; height:26px; border:1.5px solid var(--line); border-radius:6px; background:var(--paper); overflow:hidden; } .mov7-track i{ position:absolute; left:0; top:0; bottom:0; background:var(--fig-k); opacity:.75; } .mov7-track i.mov7-bad{ background:var(--pen); } .mov7-track u{ position:absolute; left:50%; top:0; bottom:0; width:0; border-left:2px dashed var(--ink); }
.mov7-axis{ display:flex; justify-content:space-between; font:600 .75rem/1 var(--body); color:var(--graphite); }
.mov7-chain{ display:grid; grid-template-columns:minmax(0,1fr) 14px minmax(0,1fr) 14px minmax(0,1.25fr); align-items:center; } .mov7-chain span{ text-align:center; } .mov7-nd{ border:1.6px solid var(--line); border-radius:8px; background:var(--paper); font:700 .75rem/1.2 var(--body); padding:5px 3px; min-height:40px; display:grid; place-items:center; box-sizing:border-box; opacity:.5; } .mov7-nd.mov7-hot{ opacity:1; border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 18%, var(--paper)); }
.mov7-t{ font:800 .8rem/1.2 var(--body); margin:0; } .mov7-t small{ font:600 .77rem/1.2 var(--body); color:var(--graphite); }
`;
  if (!document.getElementById('mov7-css')) { const s = document.createElement('style'); s.id = 'mov7-css'; s.textContent = CSS; document.head.appendChild(s); }
  const cx = (...a) => a.filter(Boolean).join(' '), c = s => `<bdi dir="ltr"><code>${s}</code></bdi>`;
  const Tabs = ({ list, i, set, label, off = [] }) => html`<div className="mov7-tabs" role="group" aria-label=${label}>${list.map((x, j) => html`<button key=${j} aria-pressed=${String(i === j)} disabled=${off.includes(j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Seg = p => html`<div className="mov7-seg"><span>${p.label}</span><${Tabs} ...${p} /></div>`;
  const Code = ({ lines, on = [], bad = [], dim = [] }) => html`<div className="mov7-code">${lines.map((l, j) => html`<div key=${j} className=${cx(on.includes(j) && 'mov7-on', bad.includes(j) && 'mov7-bad', dim.includes(j) && 'mov7-dim')}>${l}</div>`)}</div>`;
  const Ver = ({ ok, t, msg }) => html`<div className=${cx('mov7-ver', ok ? 'mov7-ok' : 'mov7-no')}>${ok ? '✓ ' : '✗ '}${t}${msg && html`<span>${msg}</span>`}</div>`;
  const Row = ({ ok, no, off, sub, r, children }) => html`<div className=${cx('mov7-row', ok && 'mov7-ok', no && 'mov7-no', off && 'mov7-off')}><span>${sub && html`<small>${sub}</small>`}${children}</span><b>${r || ''}</b></div>`;
  const Phone = ({ app, children }) => html`<div className=${cx('mov7-ph', app && 'mov7-app')}>${children}</div>`;
  const Frame = ({ en, ar, showAr, bar, children }) => html`<figure className="fig"><div className="fig-stage"><div className="mov7-w" dir="ltr">${children}</div></div><${Cap} en=${en} ar=${ar} showAr=${showAr} />${bar}</figure>`;
  function useRun(n, ms = 2800) {
    const [i, setI] = useState(calm() ? 1e6 : 0), [play, setPlay] = useState(!calm()), j = Math.min(i, n - 1);
    useEffect(() => { if (!play) return; if (j >= n - 1) { setPlay(false); return; } const t = setTimeout(() => setI(j + 1), ms); return () => clearTimeout(t); }, [j, play, n]);
    return [j, { go: k => { setPlay(false); setI(k); }, replay: () => { setI(0); setPlay(!calm()); } }];
  }
  const RunBar = ({ n, i, ctl }) => html`<div className="fig-bar"><span className="mov7-n">Step ${i + 1} / ${n}</span><span className="grow"></span>
    <button className="fig-btn" onClick=${() => ctl.go(Math.max(0, i - 1))} disabled=${i === 0} aria-label="Previous step">‹ Back</button>
    <button className="fig-btn" onClick=${() => ctl.go(Math.min(n - 1, i + 1))} disabled=${i === n - 1} aria-label="Next step">Next ›</button>
    <button className="fig-btn" onClick=${ctl.replay}>↻ Replay</button></div>`;

  /* ── section 2: the action string is the key ── */
  const SENT = [['com.example.Done', 'your app', 1], ['com.example.Broadcast', 'another app', 1], ['ACTION_BATTERY_LOW', 'the system', 0]];
  const FILT = ['com.example.Done', 'com.example.Broadcast', 'ACTION_BATTERY_LOW', 'MyData'];
  function Radio({ ar }) {
    const [k, setK] = useState(0), s = SENT[k], hit = 'ABCD'[FILT.indexOf(s[0])];
    const T = s[2] ? [`Only <b>receiver ${hit}</b> has exactly this action in its filter. Receiver D waits for MyData, but that is the key of the <b>extra data</b>, not an action.`, `الـ <b>receiver ${hit}</b> بس هو اللي الـ filter بتاعه فيه نفس الـ action. أما D فمستني ${c('MyData')}، وده مفتاح <b>البيانات</b> مش action.`]
      : [`The <b>system</b> sends broadcasts too. The rule is the same: only receiver ${hit} matches.`, `حتى <b>السيستم</b> بيذيع. والقاعدة هي هي: الـ receiver ${hit} بس هو المطابق.`];
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]}><${Seg} label="Sender" list=${SENT.map(x => x[1])} i=${k} set=${setK} />
      <div className="mov7-env"><b>Intent, sent to everybody</b><div>action = ${s[0]}</div><div>${s[2] ? 'extra: MyData = 1000' : 'no extra here'}</div></div>
      <div className="mov7-rows">${FILT.map((f, j) => html`<${Row} key=${j} ok=${f === s[0]} no=${f !== s[0]} sub=${`Receiver ${'ABCD'[j]}, filter:`} r=${f === s[0] ? 'onReceive( )' : 'silent'}>${f}</${Row}>`)}</div></${Frame}>`;
  }

  /* ── section 3: static and dynamic in every state of the app ── */
  const S0 = { app: 0, un: 0, st: 0, dy: 0, sent: 0, last: null };
  function States({ ar }) {
    const [s, setS] = useState(S0), hears = s.app !== 2 && !s.un, put = o => setS(p => Object.assign({}, p, { last: null }, o));
    const send = () => setS(p => { const h = p.app !== 2 && !p.un; return Object.assign({}, p, { sent: p.sent + 1, st: p.st + 1, dy: p.dy + (h ? 1 : 0), last: h }); });
    const T = s.app === 2 ? ['The app is <b>closed</b>. The static receiver is written in the manifest, so the system can still call it. The dynamic one is gone.', 'التطبيق <b>مقفول</b>. الـ static مكتوب في الـ manifest فالسيستم لسه بينادي عليه. والـ dynamic راح.']
      : s.un ? ['<code>unregisterReceiver( )</code> was called: the dynamic one stops although the app still runs. The static one does not care.', `الكود نادى ${c('unregisterReceiver( )')}: الـ dynamic سكت مع إن التطبيق لسه شغال. والـ static ولا هو هنا.`]
      : s.app === 1 ? ['<b>Minimized is not closed.</b> The app is still present in the background, so the dynamic receiver still works.', '<b>الـ minimized مش مقفول.</b> التطبيق لسه في الخلفية، فالـ dynamic لسه شغال.']
      : ['The app is <b>active</b>: both types hear the broadcast. Now change the state and send again.', 'التطبيق <b>active</b>: النوعين سامعين. غيّر الحالة وابعت تاني.'];
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]} bar=${html`<div className="fig-bar"><button className="fig-btn solid" onClick=${send}>Send a broadcast</button><span className="grow"></span><span className="mov7-n">sent: ${s.sent}</span><button className="fig-btn" onClick=${() => setS(S0)}>↻ Reset</button></div>`}>
      <${Seg} label="The app is" list=${['active', 'minimized', 'closed']} i=${s.app} set=${j => put(j === 2 ? { app: 2, un: 0 } : { app: j })} />
      <${Seg} label="Dynamic is" list=${['registered', 'unregistered']} i=${s.app === 2 ? -1 : s.un} off=${s.app === 2 ? [0, 1] : []} set=${j => put({ un: j })} />
      <div className="mov7-pair"><${Phone} app=${s.app === 0}>${s.app === 0 ? html`<big>My app</big><span>on the screen</span>` : html`<div className="mov7-ic">${[0, 1, 2, 3, 4, 5].map(j => html`<i key=${j} className=${j === 4 && s.app === 1 ? 'mov7-me' : ''}></i>`)}</div><span>${s.app === 1 ? 'My app is in the background' : 'My app is not running'}</span>`}</${Phone}>
        <div className="mov7-rows"><${Row} ok=${s.last !== null} sub="Static (manifest)" r=${`ran ${s.st}×`}>${s.last !== null ? 'onReceive( )' : 'listening'}</${Row}><${Row} ok=${s.last === true} no=${s.last === false} off=${!hears} sub="Dynamic (code)" r=${`ran ${s.dy}×`}>${s.last === true ? 'onReceive( )' : s.last === false ? 'missed it' : hears ? 'listening' : 'not listening'}</${Row}></div></div></${Frame}>`;
  }

  /* ── section 4: the five system events on one phone ── */
  const EV = [['ACTION_BOOT_COMPLETED', 'The device finished booting. The only one of the five that needs a <b>permission</b>.', 'الموبايل خلص فتح. وده الوحيد في الخمسة اللي محتاج <b>permission</b>.'],
    ['ACTION_POWER_CONNECTED', 'Power got connected to the device.', 'الشاحن اتوصل بالموبايل.'], ['ACTION_POWER_DISCONNECTED', 'Power got disconnected from the device.', 'الشاحن اتفصل من الموبايل.'],
    ['ACTION_BATTERY_LOW', 'Low battery: the moment to <b>reduce</b> the activities of your app which consume power.', 'البطارية ضعفت: ده وقت ما <b>تقلل</b> الشغل اللي بيسحب كهربا.'], ['ACTION_BATTERY_OKAY', 'The battery status is good again.', 'البطارية رجعت كويسة تاني.']];
  const E0 = { b: 60, plug: false, last: -1, low: false }, LOW = 15;
  const tick = p => { const b = Math.max(10, Math.min(100, p.b + (p.plug ? 25 : -25))), low = b <= LOW; return Object.assign({}, p, { b, low, last: low && !p.low ? 3 : !low && p.low ? 4 : -2 }); };
  function Events({ ar }) {
    const [s, setS] = useState(E0), e = EV[s.last];
    const T = e ? [e[1], e[2]] : s.last === -2 ? ['The level changed, but none of the five events happened. A receiver runs on an <b>event</b>, not all the time.', 'النسبة اتغيرت، بس ولا حدث من الخمسة حصل. الـ receiver بيشتغل مع <b>حدث</b>، مش على طول.']
      : ['Do something to the phone and see which broadcast the system sends. In this drawing "low" means 15% or less ‡.', 'اعمل أي حاجة في الموبايل وشوف السيستم هيذيع إيه. في الرسمة دي الضعيف يعني 15% أو أقل ‡.'];
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]}><div className="mov7-pair"><${Phone}><big>${s.b}%</big><div className="mov7-bat"><i className=${s.low ? 'mov7-low' : ''} style=${{ width: s.b + '%' }}></i></div><span>${s.plug ? 'charging' : 'on battery'}</span></${Phone}>
        <div className="mov7-rows"><button className="fig-btn" onClick=${() => setS(p => Object.assign({}, p, { last: 0 }))}>Restart the phone</button><button className="fig-btn" onClick=${() => setS(p => Object.assign({}, p, { plug: !p.plug, last: p.plug ? 2 : 1 }))}>${s.plug ? 'Unplug the charger' : 'Plug the charger in'}</button><button className="fig-btn" onClick=${() => setS(tick)}>Let an hour pass</button></div></div>
      <div className="mov7-rows">${EV.map((x, j) => html`<${Row} key=${j} ok=${s.last === j} r=${s.last === j ? 'sent' : ''}>${x[0]}</${Row}>`)}</div></${Frame}>`;
  }

  /* ── section 7: the manifest, one mistake at a time ── */
  function Manifest({ ar }) {
    const [p, setP] = useState(0), [n, setN] = useState(0), [a, setA] = useState(0), ok = !p && !n && !a;
    const code = [p ? '<!-- no uses-permission -->' : '<uses-permission android:name=', p ? '' : '  "...RECEIVE_BOOT_COMPLETED"/>', '<receiver android:name=', n ? '  ".NetReceiver">' : '  ".MyReceiver">', '  <intent-filter>', '    <action android:name=', a ? '      "...BATTERY_LOW"/>' : '      "...BOOT_COMPLETED"/>', '  </intent-filter></receiver>'];
    const why = p ? ['The boot event needs the <b>RECEIVE_BOOT_COMPLETED</b> permission. Without the line the receiver is not told.', 'حدث الـ boot محتاج الـ <b>permission</b> بتاعه. من غير السطر ده الـ receiver مش هيعرف.']
      : a ? ['The filter waits for another event. The boot broadcast <b>does not match the key</b>.', 'الـ filter مستني حدث تاني. الـ broadcast بتاع الـ boot <b>مش مطابق للمفتاح</b>.']
      : n ? ['The event matches, but the manifest names a class that <b>does not exist</b>. The name must be the name of your class ‡.', 'الحدث مطابق، بس الـ manifest كاتب اسم class <b>مش موجود</b>. لازم يبقى نفس اسم الـ class بتاعك ‡.']
      : ['Permission, class name, action: all three are right, so the system runs <code>onReceive( )</code> although nobody opened the app.', `الـ permission والاسم والـ action التلاتة صح، فالسيستم شغّل ${c('onReceive( )')} مع إن محدش فتح التطبيق.`];
    return html`<${Frame} showAr=${ar} en=${why[0]} ar=${why[1]}><${Seg} label="Permission" list=${['written', 'forgotten']} i=${p} set=${setP} /><${Seg} label="Class name" list=${['MyReceiver', 'NetReceiver']} i=${n} set=${setN} /><${Seg} label="Action" list=${['boot', 'battery low']} i=${a} set=${setA} />
      <${Code} lines=${code} on=${ok ? [1, 3, 6] : []} bad=${[...(p ? [0] : []), ...(n ? [3] : []), ...(a ? [6] : [])]} />
      <${Ver} ok=${ok} t=${ok ? 'Phone boots: MyReceiver runs' : 'Phone boots: MyReceiver does not run'} msg="Your class is MyReceiver. Names are shortened here." /></${Frame}>`;
  }

  /* ── section 8: the life of a dynamic registration ── */
  const DC = ['IntentFilter filter = new', '  IntentFilter(Intent.', '  ACTION_AIRPLANE_MODE_CHANGED);', 'MyReceiver receiver =', '  new MyReceiver();', 'registerReceiver(', '  receiver, filter);', 'unregisterReceiver(receiver);'];
  const DS = [
    { on: [0, 1, 2], f: 1, en: 'First, an <b>IntentFilter</b> with the action we want.', ar: 'أول حاجة: <b>IntentFilter</b> فيه الـ action اللي عايزينه.' },
    { on: [3, 4], f: 1, o: 1, en: 'An <b>object</b> of the receiver class. It exists, but nobody told the system about it.', ar: 'تاني حاجة: <b>object</b> من الـ receiver. موجود، بس محدش قال للسيستم عليه.' },
    { ev: 1, f: 1, o: 1, en: 'Airplane mode changes now: <b>nothing runs</b>. An object alone does not listen.', ar: 'لو وضع الطيران اتغير دلوقتي: <b>مفيش حاجة هتشتغل</b>. الـ object لوحده مش بيسمع.' },
    { on: [5, 6], f: 1, o: 1, reg: 1, en: '<b>registerReceiver(receiver, filter)</b>: receiver first, then the filter. Now the system knows the pair.', ar: 'التسجيل: الـ <b>receiver الأول</b> وبعده الـ filter. دلوقتي السيستم عارف الاتنين.' },
    { ev: 1, f: 1, o: 1, reg: 1, en: 'Airplane mode changes: the filter matches and the <b>system</b> calls <code>onReceive( )</code>.', ar: `وضع الطيران اتغير: الـ filter طابق، و<b>السيستم</b> نادى ${c('onReceive( )')}.` },
    { on: [7], f: 1, o: 1, en: '<b>unregisterReceiver(receiver)</b> with the <b>same object</b>. That is why we kept it in a variable.', ar: 'إلغاء التسجيل <b>بنفس الـ object</b>. وعشان كده احتفظنا بيه في متغير.' },
    { ev: 1, f: 1, o: 1, en: 'Airplane mode changes again: silence. The registration is gone.', ar: 'وضع الطيران اتغير تاني: ولا حاجة. التسجيل خلاص اتلغى.' }];
  function Dynamic({ ar }) {
    const [i, ctl] = useRun(DS.length), s = DS[i], runs = DS.slice(0, i + 1).filter(x => x.ev && x.reg).length;
    return html`<${Frame} showAr=${ar} en=${s.en} ar=${s.ar} bar=${html`<${RunBar} n=${DS.length} i=${i} ctl=${ctl} />`}><${Code} lines=${DC} on=${s.on || []} />
      <div className="mov7-rows"><${Row} off=${!s.o} sub="Objects in your activity">${s.o ? 'filter, receiver' : 'filter'}</${Row}><${Row} ok=${!!s.reg} off=${!s.reg} sub="The system's list">${s.reg ? 'receiver + filter' : '(empty)'}</${Row}>
        <${Row} ok=${!!(s.ev && s.reg)} no=${!!(s.ev && !s.reg)} sub=${s.ev ? 'Airplane mode changed!' : 'No event right now'} r=${`ran ${runs}×`}>onReceive( )</${Row}></div></${Frame}>`;
  }

  /* ── section 9: our own broadcast, from new Intent to 1000 ── */
  const XC = ['Intent intent = new Intent();', 'intent.setAction(', '  "com.example.Broadcast");', 'intent.putExtra("MyData", 1000);', 'sendBroadcast(intent);', '// inside onReceive( ):', 'int v = intent.getIntExtra(', '  "MyData", 0);'];
  const XF = ['com.example.Broadcast', 'com.example.Done'], XA = 'com.example.Broadcast', XV = 1000;
  const XS = [
    { on: [0], en: 'An <b>empty</b> intent object.', ar: 'عملنا intent <b>فاضي</b>.' },
    { on: [1, 2], a: 1, en: 'The <b>action string</b>: required. Normally written like the Java package name.', ar: 'الـ <b>action string</b>: لازم يتكتب، وعادةً بشكل اسم الـ package.' },
    { on: [3], a: 1, x: 1, en: '<b>Optional</b> data: a key and a value.', ar: 'بيانات <b>اختيارية</b>: مفتاح وقيمة.' },
    { on: [4], a: 1, x: 1, sent: 1, en: '<b>Broadcast it.</b> The system now holds the intent and looks at the filters.', ar: '<b>بعتناه للكل.</b> السيستم ماسك الـ intent وبيبص على الـ filters.' },
    { on: [5], a: 1, x: 1, sent: 1, cmp: 1, en: 'Same string: receiver A runs. Another string: receiver B is <b>not called</b>.', ar: 'نفس الاسم بالظبط: الـ receiver A اشتغل. اسم مختلف: الـ B <b>محدش ناداه</b>.' },
    { on: [6, 7], a: 1, x: 1, sent: 1, cmp: 1, v: 1, en: `Inside A the data is read by its key: <b>v = ${XV}</b> ‡.`, ar: `جوه A بنقرا القيمة بالمفتاح بتاعها، والـ v بقت <b>${XV}</b> ‡.` }];
  function Send({ ar }) {
    const [i, ctl] = useRun(XS.length), s = XS[i];
    return html`<${Frame} showAr=${ar} en=${s.en} ar=${s.ar} bar=${html`<${RunBar} n=${XS.length} i=${i} ctl=${ctl} />`}><${Code} lines=${XC} on=${s.on} />
      <div className="mov7-env"><b>${s.sent ? 'intent (broadcast)' : 'intent (not sent yet)'}</b><div>action = ${s.a ? XA : 'nothing yet'}</div><div>extra: ${s.x ? `MyData = ${XV}` : 'none'}</div></div>
      <div className="mov7-rows">${XF.map((f, j) => { const m = f === XA; return html`<${Row} key=${j} ok=${!!s.cmp && m} no=${!!s.cmp && !m} sub=${`Receiver ${'AB'[j]}, filter:`} r=${!s.cmp ? '' : !m ? 'silent' : s.v ? `v = ${XV}` : 'onReceive( )'}>${f}</${Row}>`; })}</div></${Frame}>`;
  }

  /* ── section 11: the 10 second limit ── */
  const JOB = [['notification', 1], ['update the UI', 1], ['big download', 60]], MAX = 20, LIM = 10;
  function Limit({ ar }) {
    const [j, setJ] = useState(2), [w, setW] = useState(0), t = JOB[j][1], long = t >= LIM, rt = w ? 1 : t, st = w ? t : 0, ok = rt < LIM;
    const T = !ok ? ['A long task inside <code>onReceive( )</code> crosses the limit. A receiver is <b>short lived</b>: it must return control to the system.', `شغل طويل جوه ${c('onReceive( )')} عدّى الحد. الـ receiver <b>عمره قصير</b> ولازم يرجّع التحكم للسيستم.`]
      : w && long ? ['The right design: the receiver only <b>starts a service</b> and returns. The service runs as long as it needs.', 'كده صح: الـ receiver <b>شغّل service</b> بس ورجع. والـ service تاخد وقتها براحتها.']
      : w ? ['It works, but a service for a quick job is not needed. The receiver can do it alone.', 'هيشتغل، بس الشغلانة سريعة ومش محتاجة service. الـ receiver يعملها لوحده.']
      : ['A quick, <b>event driven</b> reaction: exactly the job of a receiver.', 'رد سريع على <b>حدث</b>: دي شغلانة الـ receiver بالظبط.'];
    const Lane = (name, v, bad) => html`<div className="mov7-lane"><span>${name}: ${v ? `${v} s` : 'not used'}</span><div className="mov7-track"><i className=${bad ? 'mov7-bad' : ''} style=${{ width: Math.min(100, v / MAX * 100) + '%' }}></i>${name === 'onReceive( )' && html`<u></u>`}</div></div>`;
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]}><${Seg} label="The job" list=${JOB.map(x => x[0])} i=${j} set=${setJ} /><${Seg} label="Done by" list=${['onReceive( )', 'a service it starts']} i=${w} set=${setW} />
      ${Lane('onReceive( )', rt, !ok)}${Lane('Service', st, false)}<div className="mov7-axis"><span>0 s</span><span>limit: 10 s</span><span>20 s and more</span></div>
      <${Ver} ok=${ok} t=${ok ? 'The receiver returned in time' : 'Too long for a receiver'} msg="The times of the jobs are our own example." /></${Frame}>`;
  }

  /* ── section 12: who hears it, the listener or the receiver? ── */
  const HE = ['tap', 'tap + broadcast', 'SMS arrives'];
  function Hear({ ar }) {
    const [e, setE] = useState(0), [cl, setCl] = useState(0), tap = e < 2, L = tap && !cl, R = e === 2 || (e === 1 && !cl);
    const T = cl && tap ? ['The app is closed, so <b>the button does not exist</b> ‡. Nobody can tap it and no listener waits.', 'التطبيق مقفول، يعني <b>الزرار مش موجود أصلًا</b> ‡. محدش هيضغط ومفيش listener مستني.']
      : e === 2 ? [`A system event. The listener waits only for its own button; the <b>static receiver</b> runs${cl ? ', although the app is closed' : ''}.`, `ده حدث من السيستم. الـ listener مستني الزرار بتاعه بس، والـ <b>static receiver</b> اشتغل${cl ? ' مع إن التطبيق مقفول' : ''}.`]
      : e === 1 ? ['The click reaches the listener first. A receiver hears about it only because <b>onClick( ) sent a broadcast</b> ‡.', `الضغطة وصلت للـ listener الأول. والـ receiver عرف بيها بس عشان ${c('onClick( )')} <b>بعتت broadcast</b> ‡.`]
      : ['A tap on one widget: only the <b>listener</b> of this button runs. No broadcast was sent, so the receiver is silent.', 'ضغطة على زرار: الـ <b>listener</b> بتاعه بس اللي اشتغل. ومحدش بعت broadcast، فالـ receiver ساكت.'];
    const Chain = (hot, a) => html`<div className="mov7-chain">${a.map((x, k) => [k ? html`<span key=${'a' + k}>→</span>` : null, html`<div key=${k} className=${cx('mov7-nd', hot && 'mov7-hot')}>${x}</div>`])}</div>`;
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]}><${Seg} label="Event" list=${HE} i=${e} set=${setE} /><${Seg} label="The app is" list=${['open', 'closed']} i=${cl} set=${setCl} />
      <p className="mov7-t">Listener ${L ? '✓' : '✗'} <small>set by setOnClickListener( )</small></p>${Chain(L, ['the user', 'one button', 'onClick( View v)'])}
      <p className="mov7-t">Receiver ${R ? '✓' : '✗'} <small>static, in the manifest</small></p>${Chain(R, [e === 1 ? 'onClick( )' : 'the system', 'intent + filter', 'onReceive( Context, Intent)'])}</${Frame}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'mo-7-radio': Radio, 'mo-7-states': States, 'mo-7-events': Events, 'mo-7-manifest': Manifest, 'mo-7-dynamic': Dynamic, 'mo-7-send': Send, 'mo-7-limit': Limit, 'mo-7-hear': Hear });
})();

/* ── part L8 ── */
// Mobile Application Development visuals, Lecture 8: the interaction figure (request down, Cursor up), a content URI taken apart, the resolver's mapping from authorities to providers,
// a query on the main thread against a CursorLoader, query( ) as SQL on a live table, permissions between resolver and provider, the Cursor loop, SQLiteOpenHelper versions, isOnline( ).
// Every result (URI parts, SQL, Cursor rows, loop output, callbacks, isOnline) is computed by the code below. ‡ = true, but not in the lecture's material.
(function () {
  const { useState } = React;
  const { html, Cap, Bar, useSteps } = window.FIGKIT;
  const CSS = `
.mov8-w{ max-width:440px; margin:0 auto; color:var(--ink); display:grid; gap:8px; } .mov8-w > *{ min-width:0; }
.mov8-tabs{ display:flex; gap:4px; } .mov8-tabs button{ flex:1 1 auto; min-width:0; font:700 .78rem/1.15 var(--body); min-height:32px; padding:4px 4px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.mov8-tabs.mov8-m button{ font-family:var(--mono); font-weight:600; } .mov8-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; } .mov8-tabs button:disabled{ opacity:.4; cursor:default; }
.mov8-seg{ display:grid; grid-template-columns:76px minmax(0,1fr); gap:6px; align-items:center; font:600 .78rem/1.2 var(--body); } .mov8-seg .mov8-tabs button{ min-height:30px; }
.mov8-code{ font:500 .78rem/1.42 var(--mono); font-variant-ligatures:none; background:var(--paper); border:1.5px solid var(--line); border-radius:8px; padding:4px 0; white-space:pre; overflow:hidden; } .mov8-code > div{ padding:0 5px; border-left:4px solid transparent; min-height:1.42em; }
.mov8-code > div.mov8-on{ background:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); border-color:var(--fig-k); font-weight:700; } .mov8-code > div.mov8-bad{ background:color-mix(in srgb, var(--pen) 16%, var(--paper)); border-color:var(--pen); } .mov8-code > div.mov8-off{ opacity:.4; text-decoration:line-through; }
.fig-stage .mov8-svg{ display:block; width:100%; max-width:340px; height:auto; margin:0 auto; } .mov8-svg text{ font:700 15px/1 var(--body); fill:var(--ink); } .mov8-svg text.mov8-s{ font:600 15px/1 var(--body); fill:var(--fig-k); }
.mov8-svg .mov8-bx{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.8; } .mov8-svg .mov8-hot{ fill:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); stroke:var(--fig-k); stroke-width:2.4; } .mov8-svg .mov8-ln{ stroke:var(--graphite); stroke-width:2; fill:none; } .mov8-svg .mov8-hd{ fill:var(--graphite); } .mov8-svg .mov8-lnh{ stroke:var(--fig-k); stroke-width:3; } .mov8-svg .mov8-hdh{ fill:var(--fig-k); }
.mov8-parts{ display:grid; grid-template-columns:72px minmax(0,1fr); border:1.6px solid var(--graphite); border-radius:8px; overflow:hidden; background:var(--paper); } .mov8-parts > *{ padding:4px 7px; border-top:1px solid var(--line); min-width:0; } .mov8-parts > :nth-child(-n+2){ border-top:0; }
.mov8-parts b{ font:800 .78rem/1.3 var(--body); color:var(--fig-k); } .mov8-parts span{ font:600 .78rem/1.3 var(--mono); overflow-wrap:anywhere; } .mov8-parts .mov8-nil{ opacity:.55; font-family:var(--body); }
.mov8-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; align-items:start; } .mov8-two > *{ min-width:0; }
.mov8-tb{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); overflow:hidden; font:600 .78rem/1.3 var(--mono); } .mov8-tb > b{ display:block; font:800 .78rem/1.3 var(--body); padding:3px 7px; background:var(--paper-2); color:var(--ink); } .mov8-tb > div{ display:grid; grid-auto-flow:column; grid-auto-columns:minmax(0,1fr); gap:4px; padding:2px 7px; border-top:1px solid var(--line); border-left:4px solid transparent; } .mov8-tb > div.mov8-hdr{ font:700 .75rem/1.35 var(--body); color:var(--graphite); }
.mov8-tb > div.mov8-on{ background:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); border-left-color:var(--fig-k); font-weight:700; } .mov8-tb > div.mov8-dim{ opacity:.45; } .mov8-tb.mov8-pick{ border-color:var(--fig-k); }
.mov8-line{ border:1.6px solid var(--graphite); border-radius:8px; background:var(--paper); padding:5px 8px; font:600 .78rem/1.35 var(--mono); overflow-wrap:anywhere; } .mov8-line small{ display:block; font:700 .75rem/1.3 var(--body); color:var(--graphite); } .mov8-line mark{ background:color-mix(in srgb, var(--fig-k) 30%, var(--paper)); color:var(--ink); border-radius:4px; padding:0 1px; } .mov8-line.mov8-ok{ border-color:var(--ok); } .mov8-line.mov8-no{ border-color:var(--pen); } .mov8-line.mov8-wait{ border-style:dashed; opacity:.55; } .mov8-line.mov8-hi{ border-color:var(--fig-k); box-shadow:0 0 0 1.5px var(--fig-k); }
.mov8-ph{ position:relative; justify-self:center; width:190px; border:3px solid var(--graphite); border-radius:14px; background:var(--paper); overflow:hidden; box-sizing:border-box; font:600 .8rem/1.4 var(--body); } .mov8-ph > b{ display:block; background:var(--fig-s); color:#fff; padding:4px 9px; font:700 .78rem/1.25 var(--body); } .mov8-ph > div{ padding:5px 9px 8px; } .mov8-ph p{ margin:0; min-height:1.4em; } .mov8-ph em{ position:absolute; right:8px; top:32px; font:700 .75rem/1.3 var(--body); color:var(--pen); } .mov8-ph.mov8-dead{ border-style:dashed; } .mov8-ph.mov8-dead > div{ opacity:.45; }
.mov8-btn{ display:block; text-align:center; border:1.5px solid var(--graphite); border-radius:7px; padding:3px 4px; margin-top:4px; }
.mov8-lane{ display:grid; grid-template-columns:78px repeat(5, minmax(0,1fr)); gap:3px; margin-bottom:4px; align-items:center; } .mov8-lane b{ font:700 .75rem/1.2 var(--body); } .mov8-lane i{ font:700 .72rem/22px var(--body); font-style:normal; text-align:center; height:22px; border-radius:5px; border:1px dashed var(--line); box-sizing:border-box; } .mov8-lane i.mov8-u{ border:1px solid var(--ok); line-height:20px; } .mov8-lane i.mov8-q{ background:var(--fig-s); color:#fff; border-color:transparent; }
.mov8-side{ border:1.6px solid var(--graphite); border-radius:9px; background:var(--paper); padding:6px 8px; } .mov8-side > b{ display:block; font:800 .8rem/1.3 var(--body); } .mov8-side > small{ display:block; font:700 .75rem/1.35 var(--mono); color:var(--fig-k); overflow-wrap:anywhere; } .mov8-side > span{ display:block; font:600 .78rem/1.45 var(--body); } .mov8-side.mov8-hots{ border-color:var(--fig-k); box-shadow:0 0 0 1.5px var(--fig-k); }
.mov8-flow{ display:flex; justify-content:space-between; gap:6px; font:700 .78rem/1.3 var(--mono); } .mov8-flow span{ padding:3px 5px; border-radius:6px; } .mov8-flow .mov8-go{ background:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); }
`;
  if (!document.getElementById('mov8-css')) { const s = document.createElement('style'); s.id = 'mov8-css'; s.textContent = CSS; document.head.appendChild(s); }
  const cx = (...a) => a.filter(Boolean).join(' ');
  const c = s => `<bdi dir="ltr"><code>${s}</code></bdi>`;   // code inside Arabic
  const Tabs = ({ list, i, set, label, mono, off }) => html`<div className=${cx('mov8-tabs', mono && 'mov8-m')} role="group" aria-label=${label}>${list.map((x, j) => html`<button key=${j} disabled=${!!off} aria-pressed=${String(i === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Seg = p => html`<div className="mov8-seg"><span>${p.label}</span><${Tabs} ...${p} /></div>`;
  const Code = ({ lines, on = [], bad = [], off = [] }) => html`<div className="mov8-code">${lines.map((l, j) => html`<div key=${j} className=${cx(on.includes(j) && 'mov8-on', bad.includes(j) && 'mov8-bad', off.includes(j) && 'mov8-off')}>${l}</div>`)}</div>`;
  const Line = ({ t, cls, children }) => html`<div className=${cx('mov8-line', cls)}><small>${t}</small>${children}</div>`;
  const Table = ({ name, head, rows, on = [], dim = [], pick }) => html`<div className=${cx('mov8-tb', pick && 'mov8-pick')}><b>${name}</b>${head && html`<div className="mov8-hdr">${head.map(h => html`<span key=${h}>${h}</span>`)}</div>`}${rows.map((r, j) => html`<div key=${j} className=${cx(on.includes(j) && 'mov8-on', dim.includes(j) && 'mov8-dim')}>${r.map((x, m) => html`<span key=${m}>${x}</span>`)}</div>`)}</div>`;
  const Frame = ({ en, ar, showAr, bar, children }) => html`<figure className="fig"><div className="fig-stage"><div className="mov8-w" dir="ltr">${children}</div></div><${Cap} en=${en} ar=${ar} showAr=${showAr} />${bar}</figure>`;

  /* ── section 3: the exam figure. Boxes 0..4: Activity, CursorLoader, ContentResolver, ContentProvider, Data storage; edge j joins box j and box j + 1 ── */
  const NAMES = ['Activity or Fragment', 'CursorLoader', 'ContentResolver', 'ContentProvider'];
  const FG = [   // [hot boxes, hot edges, direction (1 request, -1 result), tag, en, ar]
    [[0], [], 1, '', 'The <b>screen</b> needs data. It never touches the storage itself.', '<b>الشاشة</b> محتاجة بيانات، وعمرها ما بتلمس التخزين بنفسها.'],
    [[1], [0], 1, 'request', 'It calls a <b>CursorLoader</b>, which runs the query in the background.', 'بتنادي <b>CursorLoader</b>، وده بيشغل الـ query في الخلفية.'],
    [[2], [1], 1, 'request', 'The loader uses the <b>ContentResolver</b>, which reads the authority of the URI.', 'الـ loader بيستخدم الـ <b>ContentResolver</b>، وده بيقرا الـ authority.'],
    [[3], [2], 1, 'request', 'The resolver directs the request to the right <b>ContentProvider</b>.', 'الـ resolver بيوجه الطلب للـ <b>ContentProvider</b> الصح.'],
    [[4], [3], 1, 'query', 'The provider performs the query on the <b>data storage</b>.', 'الـ provider بينفذ الـ query على <b>التخزين</b>.'],
    [[3], [3], -1, 'rows', 'The storage gives the <b>rows</b> back.', 'التخزين بيرجع <b>الصفوف</b>.'],
    [[0], [2, 1, 0], -1, 'Cursor', 'The result goes up the same path as a <b>Cursor</b>. That is why every arrow is <b>two-way</b>.', 'النتيجة بترجع من نفس الطريق على شكل <b>Cursor</b>. عشان كده كل سهم <b>رايح جاي</b>.']];
  function Figure({ ar }) {
    const [i, ctl] = useSteps(FG.length, 2600), [hot, ed, dir, tag, en, a] = FG[i], Y = j => 3 + j * 62;
    const V = j => { const h = ed.includes(j), y1 = Y(j) + 37, y2 = Y(j + 1) - 1, dn = h && dir > 0, up = h && dir < 0; return html`<g key=${j}><path className=${cx('mov8-ln', h && 'mov8-lnh')} d=${`M90 ${y1 + 7}V${y2 - 7}`} /><path className=${cx('mov8-hd', dn && 'mov8-hdh')} d=${`M90 ${y2}l-6 -9h12z`} /><path className=${cx('mov8-hd', up && 'mov8-hdh')} d=${`M90 ${y1}l-6 9h12z`} />${h && html`<text className="mov8-s" x="106" y=${(y1 + y2) / 2 + 5}>${tag}</text>`}</g>`; };
    const h3 = ed.includes(3), y = Y(3) + 18;
    return html`<${Frame} showAr=${ar} en=${en} ar=${a} bar=${html`<${Bar} steps=${FG} i=${i} ctl=${ctl} />`}>
      <svg className="mov8-svg" viewBox="0 0 320 240" role="img" aria-label="Activity or Fragment, CursorLoader, ContentResolver and ContentProvider one above the other, and Data storage to the right of ContentProvider, joined by two-way arrows">
        ${NAMES.map((n, j) => html`<g key=${j}><rect className=${cx('mov8-bx', hot.includes(j) && 'mov8-hot')} x="3" y=${Y(j)} width="176" height="36" rx="6" /><text x="91" y=${Y(j) + 23} textAnchor="middle">${n}</text></g>`)}${[0, 1, 2].map(V)}
        <path className=${cx('mov8-ln', h3 && 'mov8-lnh')} d=${`M188 ${y}H222`} /><path className=${cx('mov8-hd', h3 && dir > 0 && 'mov8-hdh')} d=${`M230 ${y}l-9 -6v12z`} /><path className=${cx('mov8-hd', h3 && dir < 0 && 'mov8-hdh')} d=${`M180 ${y}l9 -6v12z`} />
        <path className=${cx('mov8-bx', hot.includes(4) && 'mov8-hot')} d="M232 174v50c0 6 18 11 42 11s42 -5 42 -11v-50" /><ellipse className=${cx('mov8-bx', hot.includes(4) && 'mov8-hot')} cx="274" cy="174" rx="42" ry="11" /><text x="274" y="204" textAnchor="middle">Data</text><text x="274" y="222" textAnchor="middle">storage</text>${h3 && html`<text className="mov8-s" x="205" y="166" textAnchor="middle">${tag}</text>`}
      </svg></${Frame}>`;
  }

  /* ── section 2: a content URI taken apart (parsed by the code) ── */
  const parse = u => { const m = /^content:\/\/([^/]+)\/([^/]+)(?:\/(\d+))?$/.exec(u); return { authority: m[1], path: m[2], id: m[3] ? +m[3] : null }; };
  const AU = 'com.example.app.provider', URIS = [`content://${AU}/users/1`, `content://${AU}/users`, `content://${AU}/users/3`, `content://${AU}/orders/2`];
  const DB = { users: [[1, 'Mona'], [2, 'Ali'], [3, 'Sara']], orders: [[1, 'Pen'], [2, 'Bag'], [3, 'Cup']] };
  function UriParts({ ar }) {
    const [k, setK] = useState(0), p = parse(URIS[k]), all = p.id == null;
    return html`<${Frame} showAr=${ar} en=${all ? `No id, so the URI means the <b>whole table</b> ${p.path}. The id is the optional part.` : `One provider, the table <b>${p.path}</b>, and only the row whose id is <b>${p.id}</b>.`} ar=${all ? `من غير id يبقى العنوان معناه <b>الجدول كله</b>. الـ id هو الجزء الاختياري.` : `نفس الـ provider، وجدول <b>${p.path}</b>، والصف رقم <b>${p.id}</b> بس.`}>
      <${Tabs} label="The end of the URI" mono=${true} list=${URIS.map(u => u.slice(('content://' + AU).length))} i=${k} set=${setK} />
      <${Line} t="Content URI">content://<wbr />${AU}<wbr />/<mark>${p.path}${all ? '' : '/' + p.id}</mark></${Line}>
      <div className="mov8-parts"><b>authority</b><span>${p.authority}</span><b>path</b><span>${p.path}</span><b>id</b><span className=${all ? 'mov8-nil' : ''}>${all ? 'left out: every row' : p.id}</span></div>
      <div className="mov8-two">${Object.keys(DB).map(t => html`<${Table} key=${t} name=${t} pick=${t === p.path} rows=${DB[t]} on=${t === p.path ? DB[t].map((r, j) => all || r[0] === p.id ? j : -1) : []} dim=${t === p.path ? [] : [0, 1, 2]} />`)}</div></${Frame}>`;
  }

  /* ── section 6: the resolver finds the provider through its mapping, in the four steps of the slide ── */
  const MAP = [['com.example.myprovider', { items: ['Pen', 'Lamp', 'Bag', 'Cup'] }], [AU, { users: ['Mona', 'Ali', 'Sara'] }]];
  const ROUTE = ['content://com.example.myprovider/items', `content://${AU}/users`, 'content://com.wrong.name/items'];
  function Route({ ar }) {
    const [k, setK] = useState(0), p = parse(ROUTE[k]), hit = MAP.findIndex(m => m[0] === p.authority), rows = hit < 0 ? null : MAP[hit][1][p.path];
    const S = [['We call query( ) of the <b>Content Resolver</b>, not of the provider.', 'بننادي query بتاعة الـ <b>Content Resolver</b>، مش بتاعة الـ provider.'],
      ['The resolver parses the URI and <b>extracts its authority</b>.', 'الـ resolver بيقرا الـ URI و <b>يطلع منه الـ authority</b>.'],
      hit < 0 ? ['Nobody is registered with this authority, so there is <b>no provider</b> to call.', 'مفيش حد متسجل بالـ authority دي، يعني <b>مفيش provider</b> نكلمه.'] : ['It looks in its <b>mapping</b> and directs the request to that provider.', 'بيدور في الـ <b>mapping</b> ويوجه الطلب للـ provider ده.'],
      hit < 0 ? ['query( ) returns <b>null</b>, not a Cursor ‡. One wrong letter in the authority is enough.', 'النتيجة <b>null</b> مش Cursor ‡. حرف واحد غلط في الـ authority كفاية.'] : ['The provider performs the query and a <b>Cursor</b> is returned.', 'الـ provider ينفذ الـ query ويرجع <b>Cursor</b>.']];
    const [i, ctl] = useSteps(4, 2600), rest = '/' + p.path;
    return html`<${Frame} showAr=${ar} en=${`<b>Step ${i + 1}.</b> ${S[i][0]}`} ar=${`<b>الخطوة ${i + 1}.</b> ${S[i][1]}`} bar=${html`<${Bar} steps=${S} i=${i} ctl=${ctl} />`}>
      <${Tabs} label="URI" mono=${true} list=${['…/items', '…/users', 'wrong name']} i=${k} set=${j => { setK(j); ctl.replay(); }} />
      <${Line} t="getContentResolver( ).query( uri, ... )" cls=${i < 2 ? 'mov8-hi' : ''}>content://<wbr />${i >= 1 ? html`<mark>${p.authority}</mark>` : p.authority}<wbr />${rest}</${Line}>
      <${Table} name="Mapping kept by the resolver" pick=${i === 2} rows=${MAP.map(m => [m[0]])} on=${i >= 2 && hit >= 0 ? [hit] : []} dim=${i >= 2 ? [0, 1].filter(j => j !== hit) : []} />
      <${Line} t=${i < 3 ? 'Result' : hit < 0 ? 'Result: no Cursor' : `Result: Cursor, ${rows.length} rows of ${p.path}`} cls=${i < 3 ? 'mov8-wait' : hit < 0 ? 'mov8-no' : 'mov8-ok'}>${i < 3 ? 'waiting' : hit < 0 ? 'null' : rows.join(', ')}</${Line}></${Frame}>`;
  }

  /* ── section 5: the same slow query on the main thread and through a CursorLoader. Four seconds, one tap a second ── */
  const LT = [0, 1, 2, 3, 4];   // the query runs from second 1 to second 3 (our example)
  function Loader({ ar }) {
    const [k, setK] = useState(0), [i, ctl] = useSteps(5, 1900), main = !k, busy = i >= 1 && i < 4, dead = main && busy, taps = dead ? 0 : i;   // a frozen screen answers the waiting taps only when the query is over
    const T = i === 0 ? ['The screen opens and needs the contacts. The user taps once a second.', 'الشاشة فتحت ومحتاجة الـ contacts، والمستخدم بيضغط مرة كل ثانية.']
      : dead ? ['The query holds the <b>main thread</b>, so the screen is <b>frozen</b> and the taps wait.', 'الـ query ماسكة الـ <b>main thread</b>، فالشاشة <b>واقفة</b> والضغطات مستنية.']
      : busy ? ['The loader runs the query <b>in the background</b>. The screen still answers every tap.', 'الـ loader بيشغل الـ query <b>في الخلفية</b>، والشاشة لسه بترد على كل ضغطة.']
      : main ? ['The rows are here, but the user waited in front of a dead screen.', 'الصفوف وصلت، بس المستخدم استنى قدام شاشة ميتة.'] : ['The Cursor arrives and the list is filled. The UI was <b>available all the time</b>.', 'الـ Cursor وصل والقايمة اتملت، والشاشة كانت <b>متاحة طول الوقت</b>.'];
    const Lane = (n, f) => html`<div className="mov8-lane"><b>${n}</b>${LT.map(s => { const x = s <= i ? f(s) : ''; return html`<i key=${s} className=${x === 'query' ? 'mov8-q' : x ? 'mov8-u' : ''}>${x}</i>`; })}</div>`, q = s => s >= 1 && s < 4;
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]} bar=${html`<${Bar} steps=${LT} i=${i} ctl=${ctl} />`}>
      <${Tabs} label="Where the query runs" list=${['on the main thread', 'with a CursorLoader']} i=${k} set=${j => { setK(j); ctl.replay(); }} />
      <div className=${cx('mov8-ph', dead && 'mov8-dead')}><b>Contacts</b><div>${i < 4 ? html`<p>${i ? 'Loading...' : ' '}</p><p> </p>` : html`<p>Mona</p><p>Ali</p>`}<span className="mov8-btn">Taps answered: ${taps}</span></div>${dead && html`<em>frozen</em>`}</div>
      <div>${Lane('main', s => main && q(s) ? 'query' : 'UI')}${Lane('background', s => !main && q(s) ? 'query' : '')}</div></${Frame}>`;
  }

  /* ── section 7: query( ) against SQL. The rows are the lecture's example ── */
  const ITEMS = [[1, 'Pen', 10], [2, 'Lamp', 120], [3, 'Bag', 300], [4, 'Cup', 50]], COL = { _id: 0, name: 1, price: 2 };
  const SEL = [['price > ?', (p, a) => p > a], ['price >= ?', (p, a) => p >= a], ['null', () => true]], PRO = [['name', 'price'], ['name'], null], ARG = [50, 120];
  const ORD = [['name ASC', (a, b) => a[1] < b[1] ? -1 : 1], ['price DESC', (a, b) => b[2] - a[2]]];
  const run = (k, p, a, o) => ({ cols: PRO[p] || Object.keys(COL), rows: ITEMS.filter(r => SEL[k][1](r[2], ARG[a])).sort(ORD[o][1]).map(r => (PRO[p] || Object.keys(COL)).map(x => r[COL[x]])) });
  function Query({ ar }) {
    const [k, setK] = useState(0), [p, setP] = useState(0), [a, setA] = useState(0), [o, setO] = useState(0), R = run(k, p, a, o), nul = k === 2;
    const edge = !nul && ITEMS.find(r => r[2] === ARG[a]);
    const en = nul ? 'null as selection: <b>no WHERE</b>, so every row comes back ‡.' : `The value ${ARG[a]} takes the place of <b>?</b>. ${edge[1]} costs exactly ${ARG[a]}, so it is <b>${k ? 'in' : 'out'}</b>.`;
    const arT = nul ? 'لو الـ selection بـ null يبقى <b>مفيش WHERE</b>، وكل الصفوف ترجع ‡.' : `القيمة ${ARG[a]} بتيجي مكان <b>علامة الاستفهام</b>. والـ ${edge[1]} بـ ${ARG[a]} بالظبط، فهو <b>${k ? 'داخل' : 'برة'}</b>.`;
    return html`<${Frame} showAr=${ar} en=${en} ar=${arT}>
      <${Seg} label="projection" mono=${true} list=${['name,price', 'name', 'null']} i=${p} set=${setP} /><${Seg} label="selection" mono=${true} list=${SEL.map(x => x[0])} i=${k} set=${setK} />
      <${Seg} label="selection Args" mono=${true} list=${ARG.map(x => `{"${x}"}`)} i=${a} set=${setA} off=${nul} /><${Seg} label="sortOrder" mono=${true} list=${ORD.map(x => x[0])} i=${o} set=${setO} />
      <${Code} lines=${['SELECT ' + (PRO[p] ? PRO[p].join(', ') : '*'), 'FROM items', ...(nul ? [] : ['WHERE ' + SEL[k][0].replace('?', ARG[a])]), 'ORDER BY ' + ORD[o][0]]} />
      <${Table} name=${`Cursor: ${R.rows.length} ${R.rows.length === 1 ? 'row' : 'rows'}`} head=${R.cols} rows=${R.rows} pick=${true} /></${Frame}>`;
  }

  /* ── section 8: resolver (client, requires) and provider (server, enforces) ── */
  function Gate({ ar }) {
    const [k, setK] = useState(0), [i, ctl] = useSteps(3, 2600), ok = !k;
    const T = i === 0 ? ['Your app asks through its <b>ContentResolver</b>: it <b>uses</b> query( ), it did not write it.', 'التطبيق بيطلب عن طريق الـ <b>ContentResolver</b>: هو <b>بيستخدم</b> query( )‎ ومش هو اللي كتبها.']
      : i === 1 ? ['The provider <b>enforces</b>: does this app have READ_CONTACTS ‡?', 'الـ provider هو اللي <b>بيفرض</b> الإذن: معاك READ_CONTACTS ولا لأ ‡؟']
      : ok ? ['Allowed. The provider runs <b>its own</b> query( ) and returns a Cursor.', 'مسموح. الـ provider شغل query( )‎ <b>بتاعته</b> ورجع Cursor.'] : ['Refused. No Cursor: an <b>exception is thrown</b> (SecurityException ‡).', 'مرفوض. مفيش Cursor، وبيحصل <b>exception</b> (نوعه SecurityException ‡).'];
    const Side = (t, cls, hot, rows) => html`<div className=${cx('mov8-side', hot && 'mov8-hots')}><b>${t}</b><small>${cls}</small>${rows.map(r => html`<span key=${r}>${r}</span>`)}</div>`;
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]} bar=${html`<${Bar} steps=${[0, 1, 2]} i=${i} ctl=${ctl} />`}>
      <${Tabs} label="Permission of your app" list=${['has the permission', 'no permission']} i=${k} set=${j => { setK(j); ctl.replay(); }} />
      <div className="mov8-two">${Side('Your app', 'ContentResolver', i === 0, ['client', 'uses query( )', 'requires permission'])}${Side('Contacts app', 'ContentProvider', i >= 1, ['server', 'defines query( )', 'enforces permission'])}</div>
      <div className="mov8-flow"><span className=${i === 0 ? 'mov8-go' : ''}>query( ) →</span><span className=${i === 1 ? 'mov8-go' : ''}>READ_CONTACTS ${i < 1 ? '?' : ok ? '✓' : '✗'}</span></div>
      <${Line} t="What comes back to your app" cls=${i < 2 ? 'mov8-wait' : ok ? 'mov8-ok' : 'mov8-no'}>${i < 2 ? 'waiting' : ok ? '← Cursor' : '← SecurityException'}</${Line}></${Frame}>`;
  }

  /* ── section 10: the Cursor loop, run by a small interpreter ── */
  const TEMP = [[7, 'Mona'], [9, 'Ali']], LOOPS = [
    [['c.moveToFirst();', 'F'], ['while (!c.isAfterLast()) {', 'W'], ['  list.add(c.getString(1));', 'A'], ['  c.moveToNext();', 'N'], ['}', 'E'], ['c.close();', 'X']],
    [['c.moveToFirst();', 'F'], ['while (!c.isAfterLast()) {', 'W'], ['  list.add(c.getString(1));', 'A'], ['  // no moveToNext()', '-'], ['}', 'E'], ['c.close();', 'X']],
    [['c.moveToFirst();', 'F'], ['c.moveToNext();', 'N'], ['while (!c.isAfterLast()) {', 'W'], ['  list.add(c.getString(1));', 'A'], ['  c.moveToNext();', 'N'], ['}', 'E'], ['c.close();', 'X']]];
  const trace = (L, max = 10) => { const s = [], out = []; let pc = 0, pos = -1; const w = L.findIndex(x => x[1] === 'W'), e = L.findIndex(x => x[1] === 'E'); while (pc < L.length && s.length < max) { const op = L[pc][1], at = pc; let v = null; if (op === 'F') pos = 0; if (op === 'N') pos++; if (op === 'A') out.push(TEMP[pos][1]); pc++; if (op === 'W') { v = pos < TEMP.length; if (!v) pc = e + 1; } if (op === 'E') { pc = w; continue; } if (op === '-') continue; s.push({ at, op, pos, v, out: out.slice() }); } return s; };
  const TR = [trace(LOOPS[0]), trace(LOOPS[1], 7), trace(LOOPS[2])];
  function CursorLoop({ ar }) {
    const [k, setK] = useState(0), S = TR[k], [i0, ctl] = useSteps(S.length, 1900), i = Math.min(i0, S.length - 1), s = S[i], end = i === S.length - 1;
    const nm = s.pos < TEMP.length ? TEMP[s.pos][1] : '';
    const T = k === 1 && end ? ['The pointer never moves, so the condition is always true: the loop <b>never ends</b>.', 'المؤشر مابيتحركش، فالشرط صح على طول: اللوب <b>مش هيخلص</b>.']
      : s.op === 'F' ? ['The pointer goes to the <b>first row</b>.', 'المؤشر راح <b>لأول صف</b>.']
      : s.op === 'W' ? (s.v ? [`The pointer is on ${nm}: isAfterLast( ) is <b>false</b>, so we enter.`, `المؤشر على ${nm}، يعني isAfterLast( ) بـ <b>false</b>، فندخل.`] : ['The last row has been <b>passed</b>: isAfterLast( ) is true, so the loop stops.', 'المؤشر <b>عدى</b> آخر صف، فـ isAfterLast( )‎ بقت true واللوب وقف.'])
      : s.op === 'A' ? [`Column <b>1</b> is the second column, the name: ${nm}.`, `العمود <b>1</b> هو التاني، يعني الاسم: ${nm}.`]
      : s.op === 'N' ? (k === 2 && s.at === 1 ? ['One extra move <b>before</b> the loop: Mona is skipped.', 'حركة زيادة <b>قبل</b> اللوب: صف Mona اتنط.'] : nm ? [`The pointer moves to ${nm}, the last row. It is <b>not</b> "after last" yet.`, `المؤشر راح على ${nm} وهو آخر صف، ولسه <b>ماعداهوش</b>.`] : ['The pointer leaves the last row.', 'المؤشر عدى آخر صف.'])
      : ['Close the cursor right after using it.', 'نقفل الـ cursor بعد استخدامه على طول.'];
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]} bar=${html`<${Bar} steps=${S} i=${i} ctl=${ctl} />`}>
      <${Tabs} label="Version of the loop" list=${['correct', 'no moveToNext', 'one extra']} i=${k} set=${j => { setK(j); ctl.replay(); }} />
      <${Code} lines=${LOOPS[k].map(x => x[0])} on=${[s.at]} bad=${k === 1 ? [3] : k === 2 ? [1].filter(j => j !== s.at) : []} />
      <div className="mov8-two"><${Table} name="Cursor" rows=${[...TEMP, ['after last']]} on=${s.op === 'X' ? [] : [s.pos]} /><${Line} t="list">${s.out.length ? s.out.join(', ') + (k === 1 && end ? ', ...' : '') : ' '}</${Line}></div></${Frame}>`;
  }

  /* ── section 11: which callback does SQLiteOpenHelper run? [event, version written in the code] ── */
  const EV = [['First run', 1], ['Second run', 1], ['App update', 2], ['Run again', 2]];
  const HL = (() => { let file = 0, rows = 0; return EV.map(([n, v]) => { const was = file, call = !was ? 'onCreate' : v > was ? 'onUpgrade' : '', lost = call === 'onUpgrade' ? rows : 0; if (call) rows = 0; file = v; const start = rows; if (n === 'First run') rows = 2; if (n === 'Second run') rows = 3; return { n, v, was, call, lost, start, rows }; }); })();
  function Helper({ ar }) {
    const [i, ctl] = useSteps(EV.length, 3200), s = HL[i];
    const T = s.call === 'onCreate' ? ['No file yet, so <b>onCreate</b> runs and makes the table. The user then adds 2 contacts.', 'لسه مفيش ملف، فـ <b>onCreate</b> اشتغلت وعملت الجدول. وبعدها المستخدم ضاف 2.']
      : s.call ? [`The number grew from ${s.was} to ${s.v}, so <b>onUpgrade</b> runs. The book's version drops the table: ${s.lost} contacts are gone ‡.`, `الرقم كبر من ${s.was} لـ ${s.v}، فـ <b>onUpgrade</b> اشتغلت. كود الكتاب بيمسح الجدول، يعني ${s.lost} contacts ضاعوا ‡.`]
      : i === 1 ? ['Same version: <b>neither</b> method runs, the database is only opened. One more contact is added.', 'نفس الـ version: <b>ولا واحدة</b> بتشتغل، بنفتح الـ database بس. واتضاف واحد كمان.'] : ['The file already has version 2. Nothing to create, nothing to upgrade.', 'الملف بقى version 2 خلاص، فمفيش حاجة تتعمل.'];
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]} bar=${html`<${Bar} steps=${EV} i=${i} ctl=${ctl} />`}>
      <${Tabs} label="Event" list=${EV.map(e => e[0])} i=${i} set=${ctl.go} />
      <div className="mov8-parts"><b>in the code</b><span>super(ctx, name, null, ${s.v})</span><b>in the file</b><span className=${s.was ? '' : 'mov8-nil'}>${s.was ? 'version ' + s.was : 'no file yet'}</span></div>
      <${Code} lines=${['onCreate(db)', '  → CREATE TABLE contacts', 'onUpgrade(db, old, new)', '  → DROP TABLE, onCreate(db)']} on=${s.call === 'onCreate' ? [0, 1] : s.call ? [0, 1, 2, 3] : []} />
      <div className="mov8-two"><${Line} t="Runs now" cls=${s.call ? 'mov8-hi' : ''}>${s.call ? s.call + '( )' : 'none'}</${Line}><${Line} t="Contacts after it">${s.call === 'onUpgrade' ? html`<s>${s.lost}</s> → ${s.rows}` : s.rows}</${Line}></div></${Frame}>`;
  }

  /* ── section 13: isOnline( ) under four networks, with and without the null test ── */
  const NET = [['none', null], ['weak', { type: 'mobile', on: false }], ['mobile', { type: 'mobile', on: true }], ['Wi-Fi', { type: 'Wi-Fi', on: true }]];
  function Online({ ar }) {
    const [k, setK] = useState(0), [t, setT] = useState(0), info = NET[k][1], safe = !t, crash = !safe && !info, res = crash ? null : info ? info.on : false, big = res && info.type === 'Wi-Fi';
    const T = crash ? ['There is no object, and we call a method on null: <b>NullPointerException</b> ‡.', 'مفيش object، وإحنا بننادي method على null: <b>NullPointerException</b> ‡.']
      : !info ? ['getActiveNetworkInfo( ) returned <b>null</b>. The first test is false, so isConnected( ) is never called.', 'الـ getActiveNetworkInfo( )‎ رجعت <b>null</b>. أول شرط غلط، فـ isConnected( )‎ ماتنادتش أصلا.']
      : !info.on ? ['An object exists, but it is <b>not connected</b>. "Available" is not enough.', 'فيه object، بس <b>مش متصل</b>. كلمة available لوحدها مش كفاية.']
      : big ? ['Connected through Wi-Fi: a good time for <b>large data</b>.', 'متصل بالـ Wi-Fi: ده وقت تحميل <b>البيانات الكبيرة</b>.'] : ['Connected, but mobile data is often <b>metered</b>. Leave the large files for Wi-Fi.', 'متصل، بس الداتا غالبا <b>بفلوس</b>. سيب الملفات الكبيرة للـ Wi-Fi.'];
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]}>
      <${Seg} label="Network" list=${NET.map(n => n[0])} i=${k} set=${setK} /><${Seg} label="Null test" list=${['written', 'forgotten']} i=${t} set=${setT} />
      <${Code} lines=${['NetworkInfo networkInfo =', '    connMgr', '    .getActiveNetworkInfo();', safe ? 'return (networkInfo != null' : 'return (', (safe ? '    && ' : '    ') + 'networkInfo', '    .isConnected());']} on=${crash || !safe ? [] : info ? [3, 4, 5] : [3]} bad=${crash ? [4, 5] : []} />
      <div className="mov8-parts"><b>networkInfo</b><span>${info ? info.type : 'null'}</span><b>!= null</b><span className=${safe ? '' : 'mov8-nil'}>${safe ? String(!!info) : 'not tested'}</span><b>connected</b><span className=${info ? '' : 'mov8-nil'}>${info ? String(info.on) : crash ? 'crash' : 'not called'}</span></div>
      <${Line} t="isOnline( )" cls=${res ? 'mov8-ok' : 'mov8-no'}>${crash ? 'the app stops' : 'returns ' + res}</${Line}></${Frame}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'mo-8-uri': UriParts, 'mo-8-figure': Figure, 'mo-8-loader': Loader, 'mo-8-route': Route, 'mo-8-query': Query, 'mo-8-gate': Gate, 'mo-8-cursor': CursorLoop, 'mo-8-helper': Helper, 'mo-8-online': Online });
})();

/* ── part L9 ── */
// Mobile Application Development visuals, Lecture 9 (types of apps, design, process): the road to the camera in the three types, which type gives what you need, one fix in native and in web,
// five stages, five design parts on one screen, four releases, Android and iOS methods side by side, seven terms on one phone, Dalvik against ART.
// Verdicts and counts are computed from the tables of the notes; the coffee app and its functions are our own example.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.mov9-w{ max-width:420px; margin:0 auto; color:var(--ink); display:grid; gap:7px; font:600 .8rem/1.28 var(--body); } .mov9-w > *{ min-width:0; }
.mov9-tabs{ display:grid; gap:5px; } .mov9-tabs button{ min-width:0; font:700 .78rem/1.15 var(--body); min-height:32px; padding:4px 4px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.mov9-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.mov9-bx{ box-sizing:border-box; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:4px 7px; text-align:center; min-width:0; overflow-wrap:anywhere; transition:background .35s, border-color .35s; }
.mov9-bx small{ display:block; font:600 .75rem/1.25 var(--body); color:var(--graphite); }
.mov9-dn{ text-align:center; font-size:.8rem; line-height:1.1; color:var(--graphite); } .mov9-dn.mov9-go{ color:var(--fig-k); font-weight:800; }
.mov9-g{ display:grid; gap:6px; } .mov9-g > *{ min-width:0; }
.mov9-ph{ box-sizing:border-box; border:2.5px solid var(--graphite); border-radius:15px; background:var(--paper); overflow:hidden; display:flex; flex-direction:column; min-width:0; }
.mov9-ph.mov9-pad{ padding:7px; gap:3px; display:grid; }
.mov9-st{ flex:none; height:17px; display:flex; justify-content:space-between; align-items:center; padding:0 9px; background:var(--paper-2); font:700 .75rem/1 var(--mono); color:var(--graphite); }
.mov9-ab{ flex:none; height:27px; display:flex; align-items:center; padding:0 9px; border-bottom:1.5px solid var(--line); font-weight:700; white-space:nowrap; }
.mov9-bd{ flex:1; padding:8px; display:grid; gap:7px; align-content:start; }
.mov9-row{ display:flex; justify-content:space-between; align-items:center; gap:6px; box-sizing:border-box; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:4px 8px; min-height:29px; } .mov9-row > *{ min-width:0; }
.mov9-row small{ font:600 .75rem/1.2 var(--body); color:var(--graphite); text-align:right; }
.mov9-gr{ background:var(--paper-2); border:1.5px dashed var(--graphite); border-radius:5px; display:grid; place-items:center; text-align:center; font:600 .75rem/1.15 var(--body); color:var(--graphite); }
.mov9-m{ font:700 .76rem/1.3 var(--mono); overflow-wrap:anywhere; }
.mov9-chip{ font:700 .77rem/1.15 var(--body); min-height:31px; padding:3px 6px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.mov9-chip[aria-pressed="true"]{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); box-shadow:0 0 0 1px var(--fig-k); }
.mov9-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 18%, var(--paper)); box-shadow:0 0 0 1px var(--fig-k); }
.mov9-ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 14%, var(--paper)); box-shadow:0 0 0 1px var(--ok); }
.mov9-no{ border-color:var(--pen); background:color-mix(in srgb, var(--pen) 11%, var(--paper)); box-shadow:0 0 0 1px var(--pen); }
.mov9-dim{ border-style:dashed; color:var(--graphite); }
@media (prefers-reduced-motion: reduce){ .mov9-bx{ transition:none; } }
`;
  if (!document.getElementById('mov9-css')) { const s = document.createElement('style'); s.id = 'mov9-css'; s.textContent = CSS; document.head.appendChild(s); }
  const cx = (...a) => a.filter(Boolean).join(' ');
  const Bx = ({ s, children, style }) => html`<div className=${cx('mov9-bx', s && 'mov9-' + s)} style=${style}>${children}</div>`;
  const G = ({ c, children, style }) => html`<div className="mov9-g" style=${Object.assign({ gridTemplateColumns: c }, style)}>${children}</div>`;
  const Dn = ({ on, children }) => html`<div className=${cx('mov9-dn', on && 'mov9-go')}>${children || '↓'}</div>`;
  const Tabs = ({ items, v, set, label }) => html`<div className="mov9-tabs" role="group" aria-label=${label} style=${{ gridTemplateColumns: `repeat(${items.length}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} aria-pressed=${String(v === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Fg = ({ ar, steps, i, ctl, children }) => html`<figure className="fig"><div className="fig-stage"><div className="mov9-w" dir="ltr">${children}</div></div><${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;

  /* ── section 5: the same two requests in a native, a web and a hybrid app ── */
  // from the comparison table of the book
  const CAN = { camera: [1, 0, 1], location: [1, 1, 1] };
  const TYPES = [
    { n: 'Native', from: 'App store', mid: ['Native app (Java, Swift ...)', 'Native APIs of the system'],
      s: [['It is <b>installed</b> from the store, for <b>one platform</b>.', 'بيتسطب من الـ store، ومعمول <b>لمنصة واحدة</b>.'], ['Your code calls the <b>native APIs</b> directly. Nothing stands in between, so it is the fastest.', 'الكود بتاعك بينادي <b>الـ native APIs</b> على طول. مفيش حاجة في النص، فهو الأسرع.']] },
    { n: 'Web', from: 'Web server: the page is hosted here', mid: ['Web page (HTML5, CSS, JS)', 'Mobile browser'],
      s: [['Nothing is installed. The page is <b>hosted on the web</b>.', 'مفيش حاجة بتتسطب. الصفحة <b>موجودة على سيرفر</b>.'], ['The page lives <b>inside the browser</b>. It gets only what the browser gives.', 'الصفحة عايشة <b>جوه المتصفح</b>، وبتاخد بس اللي المتصفح بيديه لها.']] },
    { n: 'Hybrid', from: 'App store', mid: ['Web app (HTML5, JS)', 'Thin native container (PhoneGap)'],
      s: [['It is <b>installed from the store</b>, like a native app.', 'بيتسطب <b>من الـ store</b> زي الـ native.'], ['Inside is a <b>web app</b>. The native <b>container</b> around it opens the door to the device.', 'اللي جواه <b>web app</b>، والـ <b>container</b> اللي حواليه هو اللي بيفتح له باب الجهاز.']] }];
  function RoadRun({ ar, t, tabs }) {
    const T = TYPES[t], cam = CAN.camera[t], loc = CAN.location[t];
    const steps = T.s.concat([
      cam ? ['Take a photo: the request <b>reaches the camera</b>.', 'عايزين صورة: الطلب <b>وصل للكاميرا</b>.'] : ['Take a photo: <b>No</b> in the table of the book. The request stops at the browser.', 'عايزين صورة: جدول الكتاب بيقول <b>No</b>، والطلب بيقف عند المتصفح.'],
      ['Ask for the location: ' + (loc ? '<b>Yes</b>' : '<b>No</b>') + (cam ? '. This type reaches both.' : '. Geolocation is one of the few device features an HTML5 app has.'), 'عايزين المكان: <b>' + (loc ? 'ينفع' : 'مينفعش') + '</b>' + (cam ? '. النوع ده بيوصل للاتنين.' : '. الـ geolocation من الحاجات القليلة اللي الـ HTML5 بيوصلها.')]]).map(x => ({ en: x[0], ar: x[1] }));
    const [i, ctl] = useSteps(4, 4000), hw = (k, at, can) => html`<${Bx} s=${i < at ? 'dim' : can ? 'ok' : 'no'}><b>${k}</b> ${i < at ? '' : can ? '✓' : '✗'}</${Bx}>`;
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}
      <${Bx} s=${i === 0 ? 'on' : ''}>${T.from}</${Bx}><${Dn} on=${i === 0} />
      <div className="mov9-ph mov9-pad"><${Bx} s=${i > 0 ? 'on' : ''}><b>${T.mid[0]}</b></${Bx}><${Dn} on=${i > 0} /><${Bx} s=${i > 0 ? 'on' : ''}><b>${T.mid[1]}</b></${Bx}>
        <${Dn} on=${i > 1}>${i === 2 && !cam ? '✗' : '↓'}</${Dn}><${G} c="1fr 1fr">${hw('Camera', 2, cam)}${hw('Location', 3, loc)}</${G}></div></${Fg}>`;
  }
  function Road({ ar }) {
    const [k, setK] = useState(0);
    return html`<${RoadRun} key=${k} ar=${ar} t=${k} tabs=${html`<${Tabs} label="Type of app" items=${TYPES.map(t => t.n)} v=${k} set=${setK} />`} />`;
  }

  /* ── section 6: tick what the app needs, the table of the book answers ── */
  const NEED = [['Fast', [1, 0, 0]], ['Camera', CAN.camera], ['Notifications', [1, 0, 1]], ['Contacts, calendar', [1, 0, 1]],
    ['Geolocation', CAN.location], ['Works offline', [1, 0, 1]], ['Many platforms', [0, 1, 1]], ['No store', [0, 1, 0]]];
  function Choose({ ar }) {
    const [on, setOn] = useState([0, 1, 2]), names = ['Native', 'HTML5', 'Hybrid'];
    const miss = names.map((_, t) => on.filter(n => !NEED[n][1][t])), fit = names.filter((_, t) => !miss[t].length);
    const en = !on.length ? 'Tick what your app needs.' : fit.length === 3 ? 'All three types can do this. Add another need.' : fit.length ? 'Fits: <b>' + fit.join(' and ') + '</b>.' + (on.join() === '0,1,2' ? ' This is a delivery app on Android only (our example).' : '') : '<b>No type gives all of these.</b> Remove one need: every type has a price.';
    const arT = !on.length ? 'علّم على اللي الـ app محتاجه.' : fit.length === 3 ? 'التلاتة ينفعوا. زوّد طلب كمان.' : fit.length ? 'ينفع هنا: <bdi dir="ltr"><b>' + fit.join(' + ') + '</b></bdi>.' + (on.join() === '0,1,2' ? ' ده app توصيل على Android بس (مثال من عندنا).' : '') : '<b>مفيش نوع بيدي كل ده.</b> شيل طلب، كل نوع وله تمنه.';
    return html`<figure className="fig"><div className="fig-stage"><div className="mov9-w" dir="ltr">
      <div className="mov9-g" role="group" aria-label="What the app needs" style=${{ gridTemplateColumns: '1fr 1fr' }}>${NEED.map((n, j) => html`<button key=${j} className="mov9-chip" aria-pressed=${String(on.includes(j))} onClick=${() => setOn(on.includes(j) ? on.filter(x => x !== j) : on.concat(j).sort((a, b) => a - b))}>${n[0]}</button>`)}</div>
      <${G} c="1fr 1fr 1fr">${names.map((n, t) => html`<${Bx} key=${t} s=${!on.length ? '' : miss[t].length ? 'no' : 'ok'} style=${{ minHeight: '56px' }}><b>${n} ${!on.length ? '' : miss[t].length ? '✗' : '✓'}</b><small>${miss[t].length ? 'no: ' + NEED[miss[t][0]][0].toLowerCase() + (miss[t].length > 1 ? ' +' + (miss[t].length - 1) : '') : on.length ? 'has all' : ''}</small></${Bx}>`)}</${G}></div></div>
      <${Cap} en=${en} ar=${arT} showAr=${ar} /></figure>`;
  }

  /* ── section 7: one bug fix travels to the users ── */
  const PLAT = ['iOS', 'Android'];
  const FIX = [
    { n: 'Native', rows: [['Fix the code', PLAT.map(p => p + ' code')], ['Store', PLAT.map(p => 'Approval')], ['Users', PLAT.map(p => 'Download update')]],
      s: [['The fix is written <b>once for each platform</b>: higher cost of maintenance.', 'التصليح بيتكتب <b>مرة لكل منصة</b>، فالصيانة أغلى.'], ['Each version goes through the <b>approval process</b> of its store. Slower, but users trust it.', 'كل نسخة بتعدي على <b>الـ approval</b> بتاع الـ store. أبطأ، بس المستخدم مطمن.'], ['Every user has to <b>download the update</b>. So developers cannot iterate quickly.', 'كل مستخدم لازم <b>ينزل التحديث</b>، فصعب تعدل كتير وبسرعة.']] },
    { n: 'Web', rows: [['Fix the code', ['One common code base']], ['Server', ['Upload, no approval']], ['Users', ['Open the page: already new']]],
      s: [['One <b>common code base</b>, so the fix is written once.', 'كود <b>واحد مشترك</b>، فالتصليح بيتكتب مرة واحدة.'], ['It goes on the server. <b>No store, no approval</b>: fast, but nobody checked its security.', 'بيترفع على السيرفر. <b>من غير store ولا approval</b>: سريع، بس محدش راجع الأمان.'], ['The next time the user opens the page it is <b>already the new version</b>.', 'أول ما المستخدم يفتح الصفحة يلاقي <b>النسخة الجديدة</b> على طول.']] }];
  function FixRun({ ar, f, tabs }) {
    const steps = f.s.map(x => ({ en: x[0], ar: x[1] })), [i, ctl] = useSteps(3, 4400), n = f.rows[0][1].length, web = f.n === 'Web';
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}
      ${f.rows.map((r, j) => html`<div key=${j}>${j > 0 && html`<${Dn} on=${i >= j} />`}<${G} c="62px 1fr" style=${{ alignItems: 'center' }}><b>${r[0]}</b><${G} c=${`repeat(${n}, minmax(0,1fr))`}>${r[1].map((c, q) => html`<${Bx} key=${q} s=${i === j ? 'on' : i > j ? 'ok' : 'dim'} style=${{ minHeight: '40px', display: 'grid', placeItems: 'center' }}>${c}</${Bx}>`)}</${G}></${G}></div>`)}
      <${Bx}><b>${n} code ${n > 1 ? 'bases' : 'base'}, ${web ? 0 : n} approvals, ${web ? 'no download' : 'a download'}</b></${Bx}></${Fg}>`;
  }
  function Fix({ ar }) {
    const [k, setK] = useState(0);
    return html`<${FixRun} key=${k} ar=${ar} f=${FIX[k]} tabs=${html`<${Tabs} label="Type of app" items=${FIX.map(f => f.n)} v=${k} set=${setK} />`} />`;
  }

  /* ── section 9: the five stages, what each one hands to the next ── */
  const STG = [
    ['Initiation', 'the requirement', 'Kick off with the client and the sales team. The project moves <b>from the sales team to the technical team</b>.', 'اجتماع kick off مع العميل، والمشروع بيتنقل <b>من فريق المبيعات للفريق التقني</b>.'],
    ['Design', 'the blueprint', 'Process flow, wire frame, storyboard, architecture design, test planning: a <b>blueprint</b> of the UI and UX.', 'هنا خمس حاجات بيطلعوا <b>مخطط</b> للـ UI والـ UX: الخطوات والـ wire frame والـ storyboard والـ architecture وخطة الاختبار.'],
    ['Development', 'a release candidate', 'The app is built: <b>prototype, alpha, beta, release candidate</b>.', 'بنبني الـ app على أربع نسخ:<span class="ltr">prototype, alpha, beta, release candidate</span>'],
    ['Testing (acceptance)', 'the final release', 'The final build is tested <b>early and often on actual devices</b>. Then the final release goes to the end users.', 'بنجرب الـ final build <b>بدري وكتير على أجهزة حقيقية</b>، وبعدها الـ final release بينزل للناس.'],
    ['Support', 'help for customers', 'Installation, training, troubleshooting, maintenance, upgrading, until disposal.', 'تسطيب وتدريب وحل مشاكل وصيانة وتحديث، لحد ما المنتج يتشال.']];
  function Stages({ ar }) {
    const steps = STG.map(s => ({ en: s[2], ar: s[3] })), [i, ctl] = useSteps(5, 4200);
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}><${G} c="1fr" style=${{ gap: '5px' }}>
      ${STG.map((s, j) => html`<div key=${j} className=${cx('mov9-row', j === i ? 'mov9-on' : j < i ? 'mov9-ok' : '')}><b>${j + 1}. ${s[0]}</b><small>${j <= i ? '→ ' + s[1] : ''}</small></div>`)}</${G}></${Fg}>`;
  }

  /* ── section 9: the same screen through the five parts of the design ── */
  const PARTS = [
    ['Process flow', '<b>Process flow:</b> a chart of the steps, also called process mapping or flow diagram.', 'الـ <b>process flow</b>: رسمة خطوات الشغل، واسمها كمان process mapping أو flow diagram.'],
    ['Wire frame', '<b>Wire frame:</b> which <b>elements</b> are visible on each screen. Boxes only, no colors yet.', 'الـ <b>wire frame</b>: إيه <b>العناصر</b> اللي ظاهرة على كل شاشة. مربعات بس ومن غير ألوان.'],
    ['Storyboard', '<b>Storyboard:</b> now the images, icons, theme, color and background.', 'الـ <b>storyboard</b>: دلوقتي الصور والأيقونات والـ theme والألوان والخلفية.'],
    ['Architecture', '<b>Architecture design:</b> the structure of the application (this structure is our example).', 'الـ <b>architecture design</b>: بنية البرنامج نفسه (والبنية دي مثال من عندنا).'],
    ['Test planning', '<b>Test planning:</b> checks at different conditions, so the app is robust and flawless.', 'الـ <b>test planning</b>: تجارب في ظروف مختلفة عشان الـ app يبقى متين.']];
  function Pic({ i }) {
    const chain = a => html`<${G} c="1fr" style=${{ gap: '3px', alignContent: 'center', height: '100%' }}>${a.map((x, j) => html`<${React.Fragment} key=${j}>${j > 0 && html`<${Dn} on=${true} />`}<${Bx} s="on">${x}</${Bx}></${React.Fragment}>`)}</${G}>`;
    if (i === 0) return chain(['Open menu', 'Pick a coffee', 'Pay', 'Done']);
    if (i === 3) return chain(['Mobile app', 'Web server', 'Database']);
    if (i === 4) return html`<${G} c="1fr" style=${{ alignContent: 'center', height: '100%' }}>${['Network is lost', 'Small screen', 'Screen rotated', 'Low battery'].map((x, j) => html`<${Bx} key=${j}>☐ ${x}</${Bx}>`)}</${G}>`;
    const st = i === 2, k = 'color-mix(in srgb, var(--fig-k) 24%, var(--paper))';
    return html`<div className="mov9-ph" style=${{ height: '182px', background: st ? 'color-mix(in srgb, var(--fig-k) 8%, var(--paper))' : null }}><div className="mov9-bd" style=${{ gridTemplateRows: '26px 70px 32px', alignContent: 'center', flex: 1 }}>
      ${st ? html`<b style=${{ textAlign: 'center', alignSelf: 'center' }}>Coffee House</b>` : html`<div className="mov9-gr">title</div>`}
      ${st ? html`<div style=${{ borderRadius: '8px', background: k, display: 'grid', placeItems: 'center' }}><svg width="58" height="50" viewBox="0 0 58 50" fill="none" stroke="var(--fig-k)" strokeWidth="3" strokeLinecap="round" aria-hidden="true"><path d="M10 18h30v14a11 11 0 0 1-11 11h-8a11 11 0 0 1-11-11z" fill="var(--paper)" /><path d="M40 22h5a6 6 0 0 1 0 12h-5M19 11q-4-4 0-8M30 11q-4-4 0-8" /></svg></div>` : html`<div className="mov9-gr">image</div>`}
      ${st ? html`<div style=${{ borderRadius: '16px', background: 'var(--fig-s)', color: '#fff', display: 'grid', placeItems: 'center', fontWeight: 700 }}>Order</div>` : html`<div className="mov9-gr">button</div>`}</div></div>`;
  }
  function Design({ ar }) {
    const steps = PARTS.map(p => ({ en: p[1], ar: p[2] })), [i, ctl] = useSteps(5, 4200);
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}><${G} c="112px 1fr" style=${{ gap: '10px' }}>
      <${G} c="1fr" style=${{ gap: '5px', alignContent: 'center' }}>${PARTS.map((p, j) => html`<div key=${j} className=${cx('mov9-row', j === i ? 'mov9-on' : j < i ? 'mov9-ok' : '')} style=${{ padding: '4px 6px', minHeight: '31px' }}>${p[0]}</div>`)}</${G}>
      <div style=${{ height: '184px' }}><${Pic} i=${i} /></div></${G}></${Fg}>`;
  }

  /* ── section 9: eight functions of the coffee app in the four releases. 0 missing, 1 coded, 2 light testing, 3 tested ── */
  const FN = ['Menu', 'Order', 'Pay', 'Search', 'Offers', 'Rating', 'History', 'Share'], CORE = 3;
  const REL = [
    { n: 'Prototype', f: [1, 0, 0, 0, 0, 0, 0, 0], bug: 'major bugs', en: '<b>Prototype:</b> proof of concept. Only core functions or specific parts work.', ar: 'الـ <b>prototype</b> إثبات للفكرة: الأساسي بس أو أجزاء معينة هي اللي شغالة.' },
    { n: 'Alpha', f: [1, 1, 1, 1, 0, 0, 0, 0], bug: 'major bugs', en: '<b>Alpha:</b> the core functions are code-complete, but not fully tested. The rest may be missing.', ar: 'الـ <b>alpha</b>: الأساسي كله اتكتب بس لسه متجربش بالكامل، والباقي ممكن يبقى ناقص.' },
    { n: 'Beta', f: [2, 2, 2, 2, 2, 2, 0, 0], bug: 'major known issues possible', en: '<b>Beta:</b> most functions are complete, with at least light testing and bug fixing.', ar: 'الـ <b>beta</b>: أغلب الحاجات خلصت، واتعمل عليها على الأقل اختبار خفيف وتصليح.' },
    { n: 'Release candidate', f: [3, 3, 3, 3, 3, 3, 3, 3], bug: 'ready, unless new bugs appear', en: '<b>Release candidate:</b> all functions complete and tested.', ar: 'الـ <b>release candidate</b>: كله خلص وكله اتجرب، وجاهز لو مظهرش bug جديد.' }];
  const LV = ['missing', 'coded', 'light test', 'tested ✓'];
  function Releases({ ar }) {
    const [i, ctl] = useSteps(4, 4200), r = REL[i], done = r.f.filter(x => x > 0).length, core = r.f.slice(0, CORE).filter(x => x > 0).length;
    return html`<${Fg} ar=${ar} steps=${REL} i=${i} ctl=${ctl}>
      <div className="mov9-row mov9-on"><b>${r.n}</b><small>core ${core}/${CORE}, all ${done}/${FN.length}</small></div>
      <${G} c="1fr 1fr" style=${{ gap: '5px' }}>${FN.map((f, j) => html`<div key=${j} className=${cx('mov9-row', r.f[j] === 3 ? 'mov9-ok' : r.f[j] ? 'mov9-on' : 'mov9-dim')} style=${{ padding: '3px 7px' }}><span style=${{ fontWeight: j < CORE ? 800 : 600 }}>${f}${j < CORE ? '*' : ''}</span><small>${LV[r.f[j]]}</small></div>`)}</${G}>
      <${Bx} s=${i === 3 ? 'ok' : 'no'}><b>Bugs:</b> ${r.bug}</${Bx}><div className="mov9-dn">* core function (our example)</div></${Fg}>`;
  }

  /* ── section 4: the same moments, two systems. The counters are computed from the methods that ran ── */
  const MOM = [
    ['App starts', 'onCreate( )', 'application:didFinishLaunchingWithOptions:', 'app', 'iOS starts with the cycle of the <b>app</b>. Android has no app cycle here: it creates one <b>activity</b>.', 'الـ iOS بيبدأ بدورة <b>الـ app</b> كله. أما الـ Android فبيعمل <b>activity</b> واحدة على طول.'],
    ['Screen loaded', 'onCreate( )', 'viewDidLoad', 'view', 'Now the second iOS cycle, the <b>view</b>. In Android it is still the same onCreate( ).', 'دلوقتي الدورة التانية في iOS، دورة <b>الـ view</b>. وفي Android لسه نفس الـ onCreate.', 1],
    ['Screen appears', 'onStart( )', 'viewWillAppear:', 'view', 'The screen is about to be visible.', 'الشاشة خلاص هتظهر قدام المستخدم.'],
    ['Go to screen 2', 'onPause( )', 'viewWillDisappear:', 'view', 'The user opens another screen, so this one is about to leave.', 'المستخدم فتح شاشة تانية، فدي على وشك تمشي.'],
    ['Back again', 'onStart( )', 'viewWillAppear:', 'view', 'It was hidden and appears again: the "appear" methods run <b>again</b>, viewDidLoad does <b>not</b>.', 'كانت مستخبية وظهرت تاني: methods الظهور بتشتغل <b>تاني</b>، أما viewDidLoad <b>فلأ</b>.'],
    ['A call comes', 'onPause( )', 'applicationWillResignActive:', 'app', 'The app is interrupted. Stop services and <b>save the data now</b>.', 'الـ app اتقاطع. اقفل الـ services و<b>احفظ الداتا دلوقتي</b>.'],
    ['App hidden', 'onStop( )', 'applicationDidEnterBackground:', 'app', 'The app is no longer visible. The system may kill it later.', 'الـ app مبقاش باين، والنظام ممكن يقفله بعد كده.']];
  function Cycles({ ar }) {
    const steps = MOM.map(m => ({ en: m[4], ar: m[5] })), [i, ctl] = useSteps(7, 4200), m = MOM[i], ran = MOM.slice(0, i + 1), cnt = k => ran.filter(x => x[2] === k).length;
    const scr = [['Opening', 1], ['Screen 1', 1], ['Screen 1', 1], ['Screen 2', 0], ['Screen 1', 1], ['Incoming call', 0], ['Home', 0]][i];
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}><${G} c="84px 1fr" style=${{ gap: '9px' }}>
      <div className="mov9-ph" style=${{ height: '150px' }}><div className="mov9-st"><span>9:41</span></div><div style=${{ flex: 1, display: 'grid', placeItems: 'center', textAlign: 'center', padding: '4px', background: scr[1] ? 'color-mix(in srgb, var(--fig-k) 18%, var(--paper))' : null }}><b>${scr[0]}</b></div></div>
      <${G} c="1fr" style=${{ alignContent: 'space-between' }}><b>${i + 1}. ${m[0]}</b>
        <${Bx}><small>Android, one cycle per activity</small><span className="mov9-m">${m[1].split(/(?=[A-Z])/).map((w, j) => j ? [html`<wbr key=${j} />`, w] : w)}</span></${Bx}>
        <${Bx} s="on"><small>iOS, cycle of the <b>${m[3]}</b></small><span className="mov9-m" style=${{ display: 'block', minHeight: '2.6em' }}>${m[2].split(/(?=[A-Z])/).map((w, j) => j ? [html`<wbr key=${j} />`, w] : w)}</span></${Bx}></${G}></${G}>
      <${G} c="1fr 1fr"><${Bx}><span className="mov9-m">viewDidLoad</span><small>ran ${cnt('viewDidLoad')} ${cnt('viewDidLoad') === 1 ? 'time' : 'times'}</small></${Bx}><${Bx}><span className="mov9-m">viewWillAppear:</span><small>ran ${cnt('viewWillAppear:')} ${cnt('viewWillAppear:') === 1 ? 'time' : 'times'}</small></${Bx}></${G}></${Fg}>`;
  }

  /* ── section 12: seven terms on one screen ── */
  const TERM = [
    ['Activity', '<b>Activity:</b> a single screen of UI that appears in your app.', 'الـ <b>activity</b>: شاشة واحدة كاملة من الـ app.'],
    ['View', '<b>View:</b> any item that appears on the screen in an activity. It is a widget or a layout.', 'الـ <b>view</b>: أي عنصر على الشاشة، يا إما widget يا إما layout.'],
    ['Widget', '<b>Widget:</b> a GUI control, such as a button or a text field.', 'الـ <b>widget</b>: control بتشوفه وتستخدمه، زي الزرار أو خانة الكتابة.'],
    ['Layout', '<b>Layout:</b> the <b>invisible container</b> that manages positions and sizes of widgets. We draw its border; the user never sees it.', 'الـ <b>layout</b>: <b>وعاء مش باين</b> بيرتب أماكن الـ widgets وأحجامها. إحنا اللي رسمنا حدوده.'],
    ['Event', '<b>Event:</b> the action that occurs when the user <b>interacts</b> with a widget: a click, typing, scrolling.', 'الـ <b>event</b>: اللي بيحصل لما المستخدم <b>يتعامل</b> مع widget: ضغطة أو كتابة أو scroll.'],
    ['Action bar', '<b>Action bar:</b> a menu of common actions at the top of the app.', 'الـ <b>action bar</b>: قايمة الأوامر المشهورة فوق في الـ app.'],
    ['Notification area', '<b>Notification area:</b> the topmost system menu and icons. It belongs to the system.', 'الـ <b>notification area</b>: أعلى شريط، فيه أيقونات النظام.']];
  function Terms({ ar }) {
    const steps = TERM.map(t => ({ en: t[1], ar: t[2] })), [i, ctl] = useSteps(7, 3800), is = (...a) => a.includes(i) ? 'mov9-on' : '';
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}><${G} c="1fr 138px" style=${{ gap: '10px' }}>
      <${G} c="1fr" style=${{ gap: '4px' }}>${TERM.map((t, j) => html`<div key=${j} className=${cx('mov9-row', j === i && 'mov9-on')} style=${{ padding: '2px 7px', minHeight: '26px' }}>${t[0]}</div>`)}</${G}>
      <div className=${cx('mov9-ph', is(0))}><div className=${cx('mov9-st', is(6))}><span>9:41</span><span>▮▮</span></div><div className=${cx('mov9-ab', is(5))}>Login</div>
        <div className="mov9-bd"><div className=${is(1, 3)} style=${{ display: 'grid', gap: '8px', padding: '7px', borderRadius: '6px', border: '1.5px dashed ' + (i === 3 || i === 1 ? 'var(--fig-k)' : 'transparent') }}>
          <div className=${cx('mov9-bx', is(1, 2))} style=${{ textAlign: 'left' }}>name</div><div className=${cx('mov9-bx', is(1, 2), i === 4 && 'mov9-ok')}><b>Sign in</b></div></div>
          <div style=${{ textAlign: 'center', minHeight: '2.5em', color: 'var(--ok)' }}>${i === 4 ? '↑ tap! onClick runs' : ''}</div></div></div></${G}></${Fg}>`;
  }

  /* ── section 12: when is the bytecode converted? ── */
  function Art({ ar }) {
    const [n, setN] = useState(0), MAX = 6, dvm = n, art = 1;
    const Row = ({ name, c, when }) => html`<${Bx} style=${{ textAlign: 'left' }}><div style=${{ display: 'flex', justifyContent: 'space-between' }}><b>${name}</b><span>${c} ${c === 1 ? 'conversion' : 'conversions'}</span></div>
      <div style=${{ display: 'grid', gridTemplateColumns: `repeat(${MAX + 1}, 1fr)`, gap: '4px', margin: '5px 0 3px' }}>${Array.from({ length: MAX + 1 }, (_, j) => html`<i key=${j} style=${{ height: '20px', borderRadius: '4px', border: '1.5px ' + (j <= n ? 'solid' : 'dashed') + ' var(--line)', background: when(j) && j <= n ? 'var(--fig-k)' : 'var(--paper-2)' }}></i>`)}</div></${Bx}>`;
    return html`<figure className="fig"><div className="fig-stage"><div className="mov9-w" dir="ltr">
      <${Row} name="Dalvik (DVM)" c=${dvm} when=${j => j > 0} /><${Row} name="ART" c=${art} when=${j => j === 0} />
      <div className="mov9-dn">first box = installation, then one box per launch</div>
      <${G} c="1fr 1fr"><button className="mov9-chip" disabled=${n >= MAX} onClick=${() => setN(Math.min(MAX, n + 1))}>Launch the app</button><button className="mov9-chip" onClick=${() => setN(0)}>Install again</button></${G}></div></div>
      <${Cap} en=${n ? 'Launched ' + n + (n > 1 ? ' times' : ' time') + ': Dalvik converted the bytecode at <b>every launch</b> (' + dvm + '), ART only <b>once, during installation</b>.' : 'Installed, not launched yet. ART has already converted the bytecode; Dalvik has not.'}
        ar=${n ? 'عدد مرات الفتح ' + n + ': الـ Dalvik حوّل الـ bytecode <b>مع كل فتحة</b>، والـ ART <b>مرة واحدة وقت التسطيب</b>.' : 'اتسطب ولسه متفتحش. الـ ART حوّل الـ bytecode خلاص، والـ Dalvik لسه.'} showAr=${ar} /></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'mo-9-road': Road, 'mo-9-choose': Choose, 'mo-9-fix': Fix, 'mo-9-stages': Stages, 'mo-9-design': Design, 'mo-9-releases': Releases, 'mo-9-cycles': Cycles, 'mo-9-terms': Terms, 'mo-9-art': Art });
})();

/* ── part L10 ── */
// Mobile Application Development visuals, Lecture 10 (Dart and Flutter): will this line compile, List and Map step by step, the widget tree next to the phone, a counter with and without setState,
// the properties of Scaffold, a Row / Column / Expanded playground, the Row of the final 2023/24 as a picture, padding against margin, and the BMI screen.
// Sizes, positions, list contents and the BMI are computed here; the Dart verdicts were checked with Dart 3.11.
(function () {
  const { useState, useEffect } = React;
  const { html, Cap, calm } = window.FIGKIT;
  const CSS = `
.mov10-w{ max-width:420px; margin:0 auto; color:var(--ink); display:grid; gap:8px; } .mov10-w > *{ min-width:0; }
.mov10-tabs{ display:flex; gap:4px; } .mov10-tabs.mov10-g3{ display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); } .mov10-tabs button{ flex:1 1 auto; min-width:0; font:700 .76rem/1.15 var(--body); min-height:31px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.mov10-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; } .mov10-tabs button:disabled{ opacity:.4; cursor:default; }
.mov10-code{ margin:0; font:500 .76rem/1.42 var(--mono); font-variant-ligatures:none; background:var(--paper); border:1.5px solid var(--line); border-radius:8px; padding:5px 0; white-space:pre; overflow:hidden; }
.mov10-code > div{ padding:0 7px; border-left:4px solid transparent; min-height:1.42em; } .mov10-code > div.mov10-on{ background:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); border-color:var(--fig-k); font-weight:700; }
.mov10-n{ font:600 .78rem/1.2 var(--body); color:var(--graphite); font-variant-numeric:tabular-nums; }
.mov10-side{ display:grid; grid-template-columns:minmax(0,1.32fr) minmax(0,1fr); gap:10px; align-items:start; } .mov10-two{ display:grid; grid-template-columns:1fr 1fr; gap:10px; } .mov10-two > *, .mov10-side > *{ min-width:0; }
.mov10-ph{ position:relative; box-sizing:border-box; border:2.5px solid var(--graphite); border-radius:15px; background:var(--paper); overflow:hidden; display:flex; flex-direction:column; font:600 .75rem/1.25 var(--body); color:var(--ink); }
.mov10-st{ flex:none; height:13px; background:var(--paper-2); position:relative; } .mov10-st::after{ content:""; position:absolute; left:50%; top:4px; width:26px; height:5px; margin-left:-13px; border-radius:4px; background:var(--graphite); }
.mov10-ab{ flex:none; min-height:30px; box-sizing:border-box; display:flex; align-items:center; gap:4px; padding:4px 7px; background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); white-space:nowrap; overflow:hidden; font-weight:700; }
.mov10-bd{ flex:1; position:relative; display:flex; padding:4px; min-height:0; } .mov10-bd.mov10-c{ align-items:center; justify-content:center; text-align:center; }
.mov10-nb{ flex:none; height:27px; display:flex; justify-content:space-around; align-items:center; border-top:1.5px solid var(--line); background:var(--paper-2); }
.mov10-fab{ position:absolute; right:9px; bottom:9px; width:34px; height:34px; box-sizing:border-box; padding:0; border:0; border-radius:50%; background:var(--fig-s); color:#fff; font:700 1.25rem/34px var(--body); text-align:center; } button.mov10-fab{ cursor:pointer; }
.mov10-hl{ outline:3px solid var(--fig-k); outline-offset:-2px; border-radius:6px; background-color:color-mix(in srgb, var(--fig-k) 14%, var(--paper)); } .mov10-ph.mov10-hl{ border-color:var(--fig-k); border-radius:15px; }
.mov10-tree{ display:grid; gap:3px; } .mov10-tree button{ text-align:left; font:600 .76rem/1.2 var(--mono); min-height:27px; padding:2px 7px; border-radius:7px; border:1.5px solid var(--line); border-left:4px solid var(--graphite); background:var(--paper); color:var(--ink); cursor:pointer; } .mov10-tree button[aria-pressed="true"]{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); } .mov10-tree button.mov10-off{ opacity:.45; border-style:dashed; }
.mov10-big{ font:800 1.05rem/1.2 var(--body); } .mov10-kv{ display:flex; justify-content:space-between; gap:4px; font:600 .78rem/1.3 var(--mono); border:1.5px solid var(--line); border-radius:7px; padding:4px 7px; background:var(--paper); } .mov10-kv b{ color:var(--fig-k); } .mov10-kv.mov10-bad{ border-color:var(--pen); } .mov10-kv.mov10-bad b{ color:var(--pen); }
.mov10-strip{ position:relative; border:2.5px solid var(--graphite); border-radius:10px; background:var(--paper); box-sizing:content-box; } .mov10-strip.mov10-r{ height:62px; } .mov10-strip.mov10-cc{ height:180px; }
.mov10-strip > button{ position:absolute; box-sizing:border-box; border:2px solid var(--fig-k); border-radius:7px; background:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); color:var(--ink); font:700 .76rem/1.15 var(--body); padding:0; cursor:pointer; overflow:hidden; } .mov10-strip > button.mov10-ex{ border-style:dashed; background:color-mix(in srgb, var(--ok) 16%, var(--paper)); border-color:var(--ok); }
.mov10-list{ display:grid; gap:4px; }
.fig-stage .mov10-svg{ display:block; width:100%; max-width:400px; height:auto; margin:0 auto; } .mov10-svg text{ font:600 12px/1 var(--body); fill:var(--ink); } .mov10-svg .mov10-sm{ font:700 12px/1 var(--mono); fill:var(--graphite); }
.mov10-svg .mov10-p{ fill:none; stroke:var(--line); stroke-width:1.4; stroke-dasharray:4 3; } .mov10-svg .mov10-p.mov10-on{ stroke:var(--fig-k); stroke-width:2.4; fill:color-mix(in srgb, var(--fig-k) 14%, var(--paper)); } .mov10-svg .mov10-f{ fill:none; stroke:var(--graphite); stroke-width:2; } .mov10-svg .mov10-f.mov10-on{ stroke:var(--fig-k); stroke-width:3; }
.mov10-step{ display:grid; grid-template-columns:64px 32px minmax(0,1fr) 32px; gap:5px; align-items:center; font:600 .8rem/1.2 var(--body); } .mov10-step button{ height:32px; padding:0; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); font:800 1rem/1 var(--body); cursor:pointer; } .mov10-step button:disabled{ opacity:.35; cursor:default; } .mov10-step b{ text-align:center; font:700 .84rem/1 var(--mono); }
.mov10-boxes{ position:relative; height:148px; display:grid; place-items:center; } .mov10-boxes div{ display:grid; place-items:center; box-sizing:border-box; }
.mov10-mg{ border:1.5px dashed var(--graphite); } .mov10-cn{ background:color-mix(in srgb, var(--fig-k) 34%, var(--paper)); border:2px solid var(--fig-k); } .mov10-ch{ background:var(--paper); border:1.5px solid var(--ink); font:800 .8rem/1 var(--mono); }
.mov10-cells{ display:flex; flex-wrap:wrap; gap:4px; min-height:47px; align-items:flex-start; } .mov10-cells span{ display:grid; min-width:33px; text-align:center; font:700 .84rem/1 var(--mono); } .mov10-cells span b{ border:1.8px solid var(--graphite); border-radius:6px; padding:7px 4px; background:var(--paper); } .mov10-cells span b.mov10-new{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); } .mov10-cells span i{ font:600 .75rem/1.3 var(--mono); font-style:normal; color:var(--graphite); }
.mov10-scr{ border:1.5px solid var(--graphite); border-radius:8px; background:var(--paper); padding:5px 9px; font:600 .78rem/1.4 var(--mono); min-height:42px; overflow-wrap:anywhere; } .mov10-scr small{ display:block; font:700 .75rem/1.25 var(--body); color:var(--graphite); }
.mov10-sl{ display:grid; gap:1px; font:600 .78rem/1.25 var(--body); } .mov10-sl input{ width:100%; margin:0; height:26px; accent-color:var(--fig-s); touch-action:pan-y; }
.mov10-ver{ border-radius:8px; border:2px solid var(--ok); background:var(--paper); padding:6px 9px; font:700 .82rem/1.3 var(--body); } .mov10-ver.mov10-no{ border-color:var(--pen); } .mov10-ver span{ display:block; font:600 .75rem/1.35 var(--mono); overflow-wrap:anywhere; }
`;
  if (!document.getElementById('mov10-css')) { const s = document.createElement('style'); s.id = 'mov10-css'; s.textContent = CSS; document.head.appendChild(s); }
  const cx = (...a) => a.filter(Boolean).join(' ');
  const c = s => `<bdi dir="ltr"><code>${s}</code></bdi>`;   // code inside an Arabic line
  const Tabs = ({ list, i, set, label, grid }) => html`<div className=${cx('mov10-tabs', grid && 'mov10-g3')} role="group" aria-label=${label}>${list.map((x, j) => html`<button key=${j} aria-pressed=${String(i === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Code = ({ lines, on = [] }) => html`<div className="mov10-code">${lines.map((l, j) => html`<div key=${j} className=${on.includes(j) ? 'mov10-on' : ''}>${l}</div>`)}</div>`;
  const Frame = ({ en, ar, showAr, bar, children }) => html`<figure className="fig"><div className="fig-stage"><div className="mov10-w" dir="ltr">${children}</div></div><${Cap} en=${en} ar=${ar} showAr=${showAr} />${bar}</figure>`;
  function useRun(n, ms = 2400) {
    const [i, setI] = useState(calm() ? 1e6 : 0), [play, setPlay] = useState(!calm()), j = Math.min(i, n - 1);
    useEffect(() => { if (!play) return; if (j >= n - 1) { setPlay(false); return; } const t = setTimeout(() => setI(j + 1), ms); return () => clearTimeout(t); }, [j, play, n]);
    return [j, { go: k => { setPlay(false); setI(k); }, replay: () => { setI(0); setPlay(!calm()); } }];
  }
  const RunBar = ({ n, i, ctl }) => html`<div className="fig-bar"><span className="mov10-n">Step ${i + 1} / ${n}</span><span className="grow"></span>
    <button className="fig-btn" onClick=${() => ctl.go(Math.max(0, i - 1))} disabled=${i === 0} aria-label="Previous step">‹ Back</button>
    <button className="fig-btn" onClick=${() => ctl.go(Math.min(n - 1, i + 1))} disabled=${i === n - 1} aria-label="Next step">Next ›</button>
    <button className="fig-btn" onClick=${ctl.replay}>↻ Replay</button></div>`;

  /* ── section 13: the widget tree next to the phone ── */
  const TR = [
    ['MaterialApp', 0, 'The <b>root wrapper</b>: title, theme and home. It covers the whole screen.', 'الـ <b>MaterialApp</b> هو الغلاف الكبير: فيه title و theme و home، ومغطي الشاشة كلها.'],
    ['Scaffold', 1, 'The value of <b>home</b>. The basic structure of one page: appBar at the top, body under it.', 'الـ <b>Scaffold</b> هو قيمة home. هيكل الصفحة: الـ appBar فوق والـ body تحته.'],
    ['AppBar', 2, 'The value of <b>appBar</b>: the horizontal bar at the top.', 'الـ <b>AppBar</b> هو الشريط اللي فوق، وبيتحط في appBar.'],
    ['Text', 3, 'The <b>title</b> of the AppBar: <code>Text(\'Hello World App\')</code>.', 'هنا <b>title</b> الـ AppBar، وده widget نوعه Text.'],
    ['SafeArea', 2, 'The value of <b>body</b>. It keeps the content away from the notch and the system bars.', 'الـ <b>SafeArea</b> جوه الـ body، وبتبعد المحتوى عن الـ notch وشريط النظام.'],
    ['Center', 3, 'It has one <b>child</b> and puts it in the middle.', 'الـ <b>Center</b> ليه <b>child</b> واحد وبيحطه في النص.'],
    ['Text', 4, 'The end of this branch: <code>Text(\'Hello, World!\')</code>. It has no child.', 'آخر الفرع: الـ <b>Text</b> اللي بيظهر في النص، ومالوش child.']];
  function Tree({ ar }) {
    const [k, setK] = useState(5), [off, setOff] = useState(false), hl = j => k === j && !(off && j === 5) ? 'mov10-hl' : '';
    const cap = off && (k === 5 || k === 6) ? ['Without Center the text goes to the <b>top left corner</b> of the body: that is where a body starts.', 'من غير Center النص راح <b>فوق على الشمال</b>، لأن الـ body بيبدأ من هناك.'] : TR[k].slice(2);
    return html`<${Frame} showAr=${ar} en=${cap[0]} ar=${cap[1]} bar=${html`<div className="fig-bar"><button className="fig-btn" onClick=${() => { setOff(!off); setK(5); }}>${off ? 'Put Center back' : 'Remove Center'}</button><span className="grow"></span><button className="fig-btn" aria-label="Previous step" disabled=${k === 0} onClick=${() => setK(k - 1)}>‹ Up</button><button className="fig-btn" aria-label="Next step" disabled=${k === 6} onClick=${() => setK(k + 1)}>Down ›</button></div>`}>
      <div className="mov10-side"><div className="mov10-tree" role="group" aria-label="Widget tree">${TR.map((x, j) => html`<button key=${j} aria-pressed=${String(k === j)} className=${off && j === 5 ? 'mov10-off' : ''} style=${{ marginLeft: (x[1] - (off && j === 6 ? 1 : 0)) * 11 + 'px' }} onClick=${() => setK(j)}>${x[0]}</button>`)}</div>
        <div className=${cx('mov10-ph', hl(0))} style=${{ height: '207px' }}><div className="mov10-st"></div><div className=${cx('mov10-bd', hl(1))} style=${{ padding: 0, flexDirection: 'column' }}>
          <div className=${cx('mov10-ab', hl(2))}><span className=${hl(3)} style=${{ letterSpacing: '-.02em' }}>Hello World App</span></div>
          <div className=${cx('mov10-bd', !off && 'mov10-c', hl(4))} style=${{ padding: '3px' }}><div className=${cx(hl(5))} style=${off ? null : { alignSelf: 'stretch', flex: 1, display: 'grid', placeItems: 'center' }}><span className=${hl(6)}>Hello, World!</span></div></div></div></div></div></${Frame}>`;
  }

  /* ── section 14: one counter with setState, one without ── */
  const C0 = { v: [0, 0], s: [0, 0], b: [1, 1], last: -1 };
  function Counter({ ar }) {
    const [z, setZ] = useState(C0), code = [['setState(() {', '  count++;', '});'], ['', 'count++;', '']];
    const tap = j => setZ(p => { const q = { v: p.v.slice(), s: p.s.slice(), b: p.b.slice(), last: j }; q.v[j]++; if (!j) { q.b[0]++; q.s[0] = q.v[0]; } return q; });
    const cap = z.last < 0 ? ['The two phones start at 0. <b>Tap + twice on each.</b>', 'الموبايلين بيبدأوا من صفر. <b>دوس + مرتين على كل واحد.</b>']
      : z.last === 0 ? [`setState changed the variable and asked for a new <b>build</b>. Build number ${z.b[0]} drew Count: ${z.s[0]}.`, `الـ setState غيّرت المتغير وطلبت <b>build</b> جديد. الـ build رقم ${z.b[0]} رسم العدد ${z.s[0]}.`]
      : [`The variable really is <b>${z.v[1]}</b>, but nobody told Flutter. build did not run again, so the screen still shows 0.`, `المتغير فعلًا بقى <b>${z.v[1]}</b>، بس محدش قال لـ Flutter. الـ build ماشتغلتش تاني، فالشاشة لسه صفر.`];
    return html`<${Frame} showAr=${ar} en=${cap[0]} ar=${cap[1]} bar=${html`<div className="fig-bar"><span className="mov10-n">taps: ${z.v[0]} and ${z.v[1]}</span><span className="grow"></span><button className="fig-btn" onClick=${() => setZ(C0)}>↻ Reset</button></div>`}>
      <div className="mov10-two">${[0, 1].map(j => html`<div key=${j} className="mov10-list"><b className="mov10-n">${j ? 'without setState' : 'with setState'}</b>
        <div className="mov10-ph" style=${{ height: '122px' }}><div className="mov10-st"></div><div className="mov10-bd mov10-c" style=${{ paddingBottom: '34px' }}><span className="mov10-big">Count: ${z.s[j]}</span></div><button className="mov10-fab" aria-label=${j ? 'Add one without setState' : 'Add one with setState'} onClick=${() => tap(j)}>+</button></div>
        <${Code} lines=${code[j]} /><div className=${cx('mov10-kv', z.v[j] !== z.s[j] && 'mov10-bad')}><span>variable</span><b>${z.v[j]}</b></div><div className="mov10-kv"><span>builds</span><b>${z.b[j]}</b></div></div>`)}</div></${Frame}>`;
  }

  /* ── section 15: the properties of Scaffold, on and off ── */
  const SC = [
    ['appBar', ["appBar: AppBar(", "  title: Text('My App')),"], 'Horizontal bar at the <b>top</b> of the screen.', 'الـ <b>appBar</b> هو الشريط اللي <b>فوق</b>.'],
    ['body', ['body: Center(', "  child: Text('Hello World')),"], 'The <b>main content</b> of the page. Center puts the text in the middle.', 'الـ <b>body</b> هو <b>محتوى الصفحة</b>، والـ Center بيحط النص في النص.'],
    ['floatingActionButton', ['floatingActionButton:', '  FloatingActionButton(', '    onPressed: () { },', '    child: Icon(Icons.add)),'], 'Circular icon button, floating over the content at the <b>bottom right</b>, for the main action.', 'الـ <b>FloatingActionButton</b> زرار مدور فوق المحتوى، <b>تحت على اليمين</b>، لأهم حاجة في الصفحة.'],
    ['drawer', ['drawer: Drawer( ),'], 'Side panel, usually <b>hidden</b>. The user swipes to open it. Here it is open.', 'الـ <b>drawer</b> لوحة جانبية <b>مستخبية</b>، والمستخدم بيسحب عشان تفتح. هنا مفتوحة.'],
    ['bottomNavigationBar', ['bottomNavigationBar:', '  BottomNavigationBar(...),'], 'Bar of icons or texts at the <b>bottom</b>.', 'الـ <b>bottomNavigationBar</b> شريط أيقونات أو كلام <b>تحت</b>.']];
  function ScaffoldFig({ ar }) {
    const [on, setOn] = useState([1, 1, 1, 0, 0]), [k, setK] = useState(2), exam = on.join('') === '01100';
    const flip = j => { setOn(on.map((x, i) => i === j ? 1 - x : x)); setK(j); }, gone = !on[k];
    const T = exam ? ['This is the picture of the <b>final 2023/24</b>: a Center with a Text, and a round + button. Two properties are enough.', 'دي صورة سؤال <b>final 2023/24</b>: الـ Center وجواه Text، وزرار مدور عليه +. يعني اتنين properties بس.'] : gone ? [`${SC[k][0]} is removed. Tap it again to put it back.`, 'الجزء ده اتشال. دوس عليه تاني يرجع.'] : SC[k].slice(2);
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]} bar=${html`<div className="fig-bar"><button className="fig-btn" onClick=${() => { setOn([0, 1, 1, 0, 0]); setK(2); }}>Exam picture</button><span className="grow"></span><button className="fig-btn" onClick=${() => { setOn([1, 1, 1, 1, 1]); setK(3); }}>All five</button></div>`}>
      <div className="mov10-side" style=${{ gridTemplateColumns: 'minmax(0,1.3fr) minmax(0,1fr)' }}><div className="mov10-tree" role="group" aria-label="Properties of Scaffold">${SC.map((x, j) => html`<button key=${j} aria-pressed=${String(!!on[j])} style=${{ minHeight: '31px', font: '700 .75rem/1.2 var(--body)', padding: '2px 6px' }} onClick=${() => flip(j)}>${x[0]}</button>`)}</div>
        <div className="mov10-ph" style=${{ height: '168px' }}><div className="mov10-st"></div>${on[0] ? html`<div className="mov10-ab">${on[3] ? '☰ ' : ''}My App</div>` : null}<div className="mov10-bd mov10-c">${on[1] ? 'Hello World' : ''}
          ${on[2] ? html`<div className="mov10-fab">+</div>` : null}${on[3] ? html`<div style=${{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '56%', background: 'var(--paper-2)', borderRight: '2px solid var(--graphite)', padding: '7px', textAlign: 'left', boxSizing: 'border-box' }}>Menu</div>` : null}</div>${on[4] ? html`<div className="mov10-nb"><span>●</span><span>■</span><span>▲</span></div>` : null}</div></div>
      <${Code} lines=${gone && !exam ? [`// no ${SC[k][0]}`] : exam ? ['body: Center(', "  child: Text('Hello World')),", ...SC[2][1]] : SC[k][1]} /></${Frame}>`;
  }

  /* ── section 16: Row / Column / Expanded, laid out live ── */
  const MAIN = 360, AL = ['start', 'center', 'end', 'spaceBetween', 'spaceAround', 'spaceEvenly'], NMS = ['A', 'B', 'C'];
  // the rule of the main axis: fixed children first, then Expanded shares what is left by flex, then the alignment divides the space that is still free
  function layOut(kids, al, main) {
    const fixed = kids.reduce((s, k) => s + (k.flex ? 0 : k.size), 0), F = kids.reduce((s, k) => s + (k.flex || 0), 0), size = kids.map(k => k.flex ? (main - fixed) * k.flex / F : k.size), n = kids.length;
    const free = main - size.reduce((a, b) => a + b, 0), lead = [0, free / 2, free, 0, free / n / 2, free / (n + 1)][al], gap = [0, 0, 0, free / (n - 1), free / n, free / (n + 1)][al];
    let x = lead; return { free, pos: size.map(s => { const r = [x, s]; x += s + gap; return r; }) };
  }
  const num = x => String(Math.round(x * 10) / 10);
  const KD = [{ size: 60, t: '60' }, { flex: 1, t: 'Expanded' }, { flex: 2, t: 'flex: 2' }];
  function Layout({ ar }) {
    const [col, setCol] = useState(0), [k, setK] = useState(3), [kd, setKd] = useState([0, 0, 0]);
    const kids = kd.map(j => KD[j]), L = layOut(kids, k, MAIN), ex = kids.some(x => x.flex), P = x => x / MAIN * 100 + '%', dir = col ? ['vertical', 'بالطول'] : ['horizontal', 'بالعرض'];
    const pos = L.pos.map(p => num(p[0])).join(', '), F = kids.reduce((s, x) => s + (x.flex || 0), 0), fixed = kids.reduce((s, x) => s + (x.flex ? 0 : x.size), 0);
    const cap = ex ? [`The fixed boxes take ${fixed}. The other ${MAIN - fixed} are shared by flex (${F} ${F > 1 ? 'shares' : 'share'} of ${num((MAIN - fixed) / F)}). No free space is left, so <b>${AL[k]} changes nothing</b>.`, `الصناديق الثابتة خدت ${fixed}، والباقي ${MAIN - fixed} اتقسم بالـ flex على ${F}. مفيش مكان فاضي، فالـ alignment <b>مش بيغير حاجة</b>.`]
      : [`The main axis is <b>${dir[0]}</b>. Free space: ${MAIN} − ${fixed} = ${num(L.free)}. The boxes start at <b>${pos}</b>.`, `الـ main axis هنا <b>${dir[1]}</b>. الفاضي ${num(L.free)}، والصناديق بتبدأ عند <bdi dir="ltr"><b>${pos}</b></bdi>.`];
    return html`<${Frame} showAr=${ar} en=${cap[0]} ar=${cap[1]} bar=${html`<div className="fig-bar"><span className="mov10-n">tap a box to change it</span><span className="grow"></span><button className="fig-btn" onClick=${() => { setKd([2, 1, 0]); setK(0); }}>2 : 1 : 60</button><button className="fig-btn" onClick=${() => { setKd([0, 0, 0]); setK(3); }}>↻ Reset</button></div>`}>
      <${Tabs} label="Widget" list=${['Row', 'Column']} i=${col} set=${setCol} /><${Tabs} grid=${true} label="mainAxisAlignment" list=${AL} i=${k} set=${setK} />
      ${(() => {
        const strip = html`<div className=${cx('mov10-strip', col ? 'mov10-cc' : 'mov10-r')}>${L.pos.map((p, j) => html`<button key=${j} className=${kids[j].flex ? 'mov10-ex' : ''} aria-label=${`Box ${NMS[j]}: ${kids[j].t}. Tap to change`} style=${col ? { top: P(p[0]), height: P(p[1]), left: '8px', right: '8px' } : { left: P(p[0]), width: P(p[1]), top: '8px', bottom: '8px' }} onClick=${() => setKd(kd.map((x, i) => i === j ? (x + 1) % 3 : x))}>${NMS[j]}${col ? ' ' : html`<br />`}${num(p[1])}</button>`)}</div>`;
        const rows = html`<div className="mov10-list" style=${{ gap: '3px' }}>${L.pos.map((p, j) => html`<div key=${j} className="mov10-kv" style=${{ fontSize: '.75rem', padding: '3px 6px' }}><span>${NMS[j]} ${kids[j].t}</span><b>${num(p[0])}–${num(p[0] + p[1])}</b></div>`)}</div>`;
        return col ? html`<div className="mov10-two" style=${{ gridTemplateColumns: '96px minmax(0,1fr)' }}>${strip}${rows}</div>` : html`${strip}${rows}`;
      })()}</${Frame}>`;
  }

  /* ── section 16: the Row of the final 2023/24, as a picture ── */
  const RX = ['Row(children: [', '  Expanded(child: Text(...)),', '  Expanded(child: Text(...)),', '  Expanded(child: FittedBox(', '    child: FlutterLogo( ))),', '])'];
  const RS = [
    [[0, 5], 0, 'A <b>Row</b> puts its children side by side, from left to right.', 'الـ <b>Row</b> بيرص الـ children جنب بعض من الشمال لليمين.'],
    [[1, 2, 3], 1, 'Three <b>Expanded</b> with the same flex: three <b>equal</b> parts. On a screen 360 wide each one is 360 / 3 = <b>120</b>.', 'تلاتة <b>Expanded</b> بنفس الـ flex، يبقى تلات أجزاء <b>متساوية</b>. على شاشة 360 كل جزء <b>120</b>.'],
    [[1], 2, 'The first text is centered. It is wider than its part, so it takes <b>two lines</b> in the picture of the slide.', 'النص الأول في نص مكانه. أعرض من الجزء بتاعه، فنزل على <b>سطرين</b> في صورة السلايد.'],
    [[2], 3, 'The second text is centered too, on <b>one line</b>. Line breaks depend on the width of the screen ‡.', 'النص التاني برضه في نص مكانه، على <b>سطر واحد</b>. تقسيم السطور بيتغير مع عرض الشاشة ‡.'],
    [[3, 4], 4, '<b>FittedBox</b> scales the logo to fill its part. It is the tallest, and the texts stand at the middle of its height.', 'الـ <b>FittedBox</b> بيكبر اللوجو لحد ما يملى مكانه. هو الأطول، والنصين في نص ارتفاعه.']];
  function ExamRow({ ar }) {
    const [i, ctl] = useRun(RS.length, 3000), s = RS[i], W = 268, w = (W - 8) / 3, x = j => 4 + j * w, on = j => s[1] === 1 || s[1] === j + 2;
    const Tx = (j, y, t, l) => html`<text x=${x(j) + w / 2} y=${y} textAnchor="middle" textLength=${l} lengthAdjust="spacingAndGlyphs">${t}</text>`;
    return html`<${Frame} showAr=${ar} en=${s[2]} ar=${s[3]} bar=${html`<${RunBar} n=${RS.length} i=${i} ctl=${ctl} />`}><${Code} lines=${RX} on=${s[0]} />
      <svg className="mov10-svg" viewBox=${`0 0 ${W} 124`} role="img" aria-label="The result of the Row: Deliver features faster on two lines, Craft beautiful UIs on one line, and the Flutter logo, in three equal parts side by side">
        <rect x="1.5" y="1.5" width=${W - 3} height="98" rx="7" className=${cx('mov10-f', s[1] === 0 && 'mov10-on')} />
        ${[0, 1, 2].map(j => html`<rect key=${j} x=${x(j) + 1.5} y="6" width=${w - 3} height="89" rx="4" className=${cx('mov10-p', on(j) && 'mov10-on')} />`)}
        ${Tx(0, 47, 'Deliver features', 80)}${Tx(0, 63, 'faster', 32)}${Tx(1, 55, 'Craft beautiful UIs', 82)}
        <g transform=${`translate(${x(2) + 12} 12) scale(.77)`}><path d="M52 2L6 48l14 14L80 2z" fill="#54C5F8" /><path d="M52 44L27 69l25 25h28L55 69l25-25z" fill="#54C5F8" /><path d="M41 83l11 11h28L55 69z" fill="#01579B" /></g>
        ${[0, 1, 2].map(j => html`<text key=${'t' + j} x=${x(j) + w / 2} y="117" textAnchor="middle" className="mov10-sm">${s[1] === 1 ? '120' : '1/3'}</text>`)}</svg></${Frame}>`;
  }

  /* ── section 16: padding inside, margin outside ── */
  function BoxFig({ ar }) {
    const [p, setP] = useState(10), [m, setM] = useState(10), W = 48, inn = W - 2 * p, out = W + 2 * m, z = 1.8;
    const Step = (label, v, set) => html`<div className="mov10-step"><span>${label}</span><button aria-label=${label + ' less'} disabled=${v <= 0} onClick=${() => set(v - 5)}>−</button><b>${v}</b><button aria-label=${label + ' more'} disabled=${v >= 15} onClick=${() => set(v + 5)}>+</button></div>`;
    return html`<${Frame} showAr=${ar} en=${`<b>Padding, inside:</b> ${W} − 2 × ${p} = <b>${inn}</b> for the child. <b>Margin, outside:</b> ${W} + 2 × ${m} = <b>${out}</b> taken.`} ar=${`الـ <b>padding من جوه</b>، فاضل للـ child <b>${inn}</b>. والـ <b>margin من بره</b>، المحجوز كله <b>${out}</b>.`}>
      <${Code} lines=${[`Container(width: ${W}, height: ${W},`, `  padding: EdgeInsets.all(${p}),`, `  margin: EdgeInsets.all(${m}),`]} on=${[]} />
      <div className="mov10-boxes"><div className="mov10-mg" style=${{ width: out * z + 4 + 'px', height: out * z + 4 + 'px' }}><div className="mov10-cn" style=${{ width: W * z + 'px', height: W * z + 'px' }}><div className="mov10-ch" style=${{ width: inn * z + 'px', height: inn * z + 'px' }}>${inn}</div></div></div></div>
      ${Step('padding', p, setP)}${Step('margin', m, setM)}</${Frame}>`;
  }

  /* ── section 8: a List and a Map, one statement at a time ── */
  const show = v => Array.isArray(v) ? '[' + v.join(', ') + ']' : '{' + Object.entries(v).map(([k, x]) => k + ': ' + x).join(', ') + '}';
  const LS = [
    ['var n = [1, 2, 3, 4, 5];', () => [1, 2, 3, 4, 5], 'Five elements. The first index is <b>0</b>.', 'خمس عناصر، وأول index <b>صفر</b>.', []],
    ['n.add(6);', v => v.concat(6), '<b>add</b> puts the new element at the end.', 'الـ <b>add</b> بتحط العنصر الجديد في الآخر.', [5]],
    ['n.remove(3);', v => { const a = v.slice(), i = a.indexOf(3); if (i >= 0) a.splice(i, 1); return a; }, '<b>remove</b> takes the <b>value</b> 3, not index 3. The next elements move one place.', 'الـ <b>remove</b> بتمسح <b>القيمة</b> 3 مش الـ index، واللي بعدها بيتحرك مكان.', []],
    ['n[0] = 10;', v => [10].concat(v.slice(1)), 'Index 0 gets a new value.', 'أول مكان خد قيمة جديدة.', [0]]];
  const MS = [
    ["var a = {'Ahmed': 20, 'Salah': 22};", () => ({ Ahmed: 20, Salah: 22 }), 'Two <b>key-value pairs</b>. Each key has exactly one value.', 'اتنين <b>key و value</b>. كل key ليه قيمة واحدة بس.', []],
    ["a.addAll({'Sama': 24});", v => Object.assign({}, v, { Sama: 24 }), '<b>addAll</b> adds the pairs of another map.', 'الـ <b>addAll</b> بتضيف أزواج map تانية.', [2]],
    ["a.remove('Ahmed');", v => { const q = Object.assign({}, v); delete q.Ahmed; return q; }, 'In a Map, <b>remove</b> takes the <b>key</b>.', 'في الـ Map الـ <b>remove</b> بتاخد الـ <b>key</b>.', []]];
  function ListMap({ ar }) {
    const [tab, setTab] = useState(0), S = tab ? MS : LS, [i, ctl] = useRun(S.length, 2600); let v; for (let j = 0; j <= i; j++) v = S[j][1](v);
    const cells = tab ? Object.entries(v) : v.map((x, j) => [j, x]), arr = Object.values(v);
    return html`<${Frame} showAr=${ar} en=${S[i][2]} ar=${S[i][3]} bar=${html`<${RunBar} n=${S.length} i=${i} ctl=${ctl} />`}><${Tabs} label="Collection" list=${['List', 'Map']} i=${tab} set=${j => { setTab(j); ctl.replay(); }} />
      <${Code} lines=${S.map(x => x[0])} on=${[i]} />
      <div className="mov10-cells">${cells.map(([a, b], j) => html`<span key=${a}><b className=${S[i][4].includes(j) ? 'mov10-new' : ''}>${b}</b><i>${a}</i></span>`)}</div>
      <div className="mov10-scr"><small>${tab ? 'print(a); and a.length' : 'print(n); then first, last, length'}</small><div>${show(v)}</div><div>${tab ? arr.length : `${arr[0]} ${arr[arr.length - 1]} ${arr.length}`}</div></div></${Frame}>`;
  }

  /* ── section 18: the BMI screen ── */
  const bmiOf = (h, w) => { const m = h / 100; return (w / (m * m)).toFixed(1); };
  function Bmi({ ar }) {
    const [off, setOff] = useState(0), [h, setH] = useState(170), [w, setW] = useState(50), [r, setR] = useState(null), [t, setT] = useState(0);
    const move = set => e => { setT(off ? 2 : 1); if (!off) set(+e.target.value); };
    const cap = t === 2 && off ? ['The slider <b>does not move</b>: the new value was not saved inside setState ‡.', 'الـ slider <b>مش بيتحرك</b>: القيمة الجديدة ماتحفظتش جوه setState ‡.']
      : t === 3 ? [`Height in <b>meters</b>: ${h} / 100 = ${h / 100}. Then ${w} / (${h / 100} × ${h / 100}) = <b>${r}</b>.`, `الطول <b>بالمتر</b> ${h / 100}، والوزن على مربعه بيطلع <bdi dir="ltr"><b>${r}</b></bdi>.`]
      : ['Move the sliders. The result changes <b>only when you tap Calculate</b>.', 'حرك الاتنين sliders. الناتج بيتغير <b>بس لما تدوس Calculate</b>.'];
    const Sl = (label, v, set, a, b, u) => html`<label className="mov10-sl"><span>${label}: <b>${v} ${u}</b></span><input type="range" min=${a} max=${b} value=${v} onChange=${move(set)} aria-label=${label} /></label>`;
    return html`<${Frame} showAr=${ar} en=${cap[0]} ar=${cap[1]}>
      <${Tabs} label="onChanged" list=${['onChanged: setState', 'no setState']} i=${off} set=${j => { setOff(j); setT(0); }} />
      <div className="mov10-ph" style=${{ width: '100%', maxWidth: '290px', margin: '0 auto' }}><div className="mov10-st"></div><div className="mov10-ab">BMI Calculator</div><div style=${{ padding: '9px 12px 11px', display: 'grid', gap: '7px' }}>
        ${Sl('Height', h, setH, 100, 220, 'cm')}${Sl('Weight', w, setW, 30, 150, 'kg')}<button className="fig-btn solid" onClick=${() => { setR(bmiOf(h, w)); setT(3); }}>Calculate</button><span className="mov10-big" style=${{ textAlign: 'center' }}>BMI: ${r == null ? '0.0' : r}</span></div></div>
      <${Code} lines=${['final m = height / 100;', 'bmi = weight / (m * m);']} on=${t === 3 ? [0, 1] : []} /></${Frame}>`;
  }

  /* ── section 5: does it compile? (every verdict and message from Dart 3.11) ── */
  const VR = ['Runs', 'Compile error', 'Run-time error'];
  const VQ = [
    [['var a = 10;', 'a = "John";'], 1, "A value of type 'String' can't be assigned to a variable of type 'int'.", 'The first value <b>fixed the type</b> of a: int.', 'أول قيمة <b>ثبتت النوع</b> على int.'],
    [['var b;', 'b = 10;  b = "John";', 'print(b);'], 0, 'John', 'var <b>without a value</b> stays dynamic.', 'الـ var <b>من غير قيمة</b> بيفضل dynamic.'],
    [['String name2;', 'print(name2);'], 1, "Non-nullable variable 'name2' must be assigned before it can be used.", 'Null safety: a normal String <b>cannot be null</b>.', 'الـ null safety: الـ String العادي <b>ماينفعش يبقى null</b>.'],
    [['String? name1;', 'print(name1);'], 0, 'null', 'The <b>?</b> allows null.', 'علامة الاستفهام بتسمح بالـ null.'],
    [['final int b = 20;', 'b = 30;'], 1, "Can't assign to the final variable 'b'.", 'final is assigned <b>once</b>.', 'الـ final بياخد قيمة <b>مرة واحدة</b>.'],
    [['final list = [1, 2];', 'list.add(3);', 'print(list);'], 0, '[1, 2, 3]', 'Only the <b>variable</b> is fixed. The inside of the list can change ‡.', 'الثابت هو <b>المتغير</b> بس، وجوه الـ list ينفع يتغير ‡.'],
    [['const list = [1, 2];', 'list.add(3);'], 2, 'Unsupported operation: Cannot add to an unmodifiable list', 'A <b>const list</b> cannot be changed inside. The error comes while running.', 'الـ <b>const list</b> ماينفعش تتغير من جوه، والـ error بييجي وقت التشغيل.'],
    [['late int c;   // outside main', '// in main:', 'print(c);'], 2, "LateInitializationError: Field 'c' has not been initialized.", '<b>late</b> was a promise, and nobody kept it.', 'الـ <b>late</b> كانت وعد، ومحدش نفذه.']];
  function Vars({ ar }) {
    const [k, setK] = useState(0), [a, setA] = useState({}), q = VQ[k], p = a[k], done = p != null, N = VQ.length, good = Object.keys(a).filter(j => a[j] === VQ[j][1]).length;
    const cap = done ? [(p === q[1] ? 'Right. ' : 'No. ') + q[3], (p === q[1] ? 'صح. ' : 'لأ. ') + q[4]] : ['What happens to these lines? Choose first.', 'إيه اللي هيحصل للسطور دي؟ اختار الأول.'];
    return html`<${Frame} showAr=${ar} en=${cap[0]} ar=${cap[1]} bar=${html`<div className="fig-bar"><span className="mov10-n">${k + 1} / ${N}, right ${good}</span><span className="grow"></span><button className="fig-btn" aria-label="Previous step" disabled=${k === 0} onClick=${() => setK(k - 1)}>‹ Back</button><button className="fig-btn" aria-label="Next step" disabled=${k === N - 1} onClick=${() => setK(k + 1)}>Next ›</button><button className="fig-btn" onClick=${() => { setA({}); setK(0); }}>↻ Reset</button></div>`}>
      <${Code} lines=${[...q[0], ...Array(3 - q[0].length).fill(' ')]} /><div className="mov10-tabs" role="group" aria-label="Your answer">${VR.map((x, v) => html`<button key=${v} aria-pressed=${String(p === v)} disabled=${done && p !== v} onClick=${() => { if (!done) setA(Object.assign({}, a, { [k]: v })); }}>${x}</button>`)}</div>
      <div style=${{ minHeight: '66px' }}>${done && html`<div className=${cx('mov10-ver', q[1] && 'mov10-no')}>${q[1] ? '✗ ' : '✓ '}${VR[q[1]]}<span>${q[2]}</span></div>`}</div></${Frame}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'mo-10-vars': Vars, 'mo-10-listmap': ListMap, 'mo-10-tree': Tree, 'mo-10-setstate': Counter, 'mo-10-scaffold': ScaffoldFig, 'mo-10-layout': Layout, 'mo-10-examrow': ExamRow, 'mo-10-box': BoxFig, 'mo-10-bmi': Bmi });
})();
