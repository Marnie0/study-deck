// Visuals for the حقوق الإنسان notes (names 'hr-…'), built on figs.js (window.FIGKIT).
// Every label and caption comes from the course material and the site's notes. build.mjs copies this file to data/; app.js loads it on demand.
(function(){ if (!document.getElementById('fhr-accent')) { const s = document.createElement('style'); s.id = 'fhr-accent'; s.textContent = '[data-fig^="hr-"]{ --fig-k: var(--k-ms); --fig-s: var(--s-ms); }'; document.head.appendChild(s); } })();
/* ── part L1 ── */
/* ── part L1 ── */
// Human Rights visuals, Lecture 1 (definition, philosophical and historical foundations). The course has one language: every label is Arabic and every visual runs right to left.
// Captions: the first line is the book's formal wording, the second (shown with the Arabic layer) is the short Egyptian explanation. Everything comes from the lecture's notes; our own examples say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, pop, calm } = window.FIGKIT;
  const CSS = `
[data-fig^="hr-"]{ --fig-k:var(--k-hr); --fig-s:var(--s-hr); }
.hrv1-f{ direction:rtl; text-align:right; font-family:"IBM Plex Sans Arabic", "Noto Sans Arabic", "Segoe UI", Tahoma, sans-serif; }
.hrv1-f .fig-cap{ line-height:1.75; } .hrv1-f .fig-btn{ font-family:inherit; }
.hrv1-f .fig-stage{ padding:14px 10px 12px; }
.hrv1-w{ max-width:480px; margin:0 auto; color:var(--ink); font-size:.9rem; line-height:1.65; }
.hrv1-svg{ display:block; width:100%; height:auto; max-width:430px !important; margin:0 auto; direction:ltr; }
.hrv1-f .hrv1-svg text{ font-family:inherit; text-anchor:middle; direction:rtl; }
.hrv1-f .hrv1-svg text.hrv1-kt{ fill:var(--fig-k); font-weight:700; } .hrv1-f .hrv1-svg text.hrv1-wt{ fill:#fff; font-weight:700; } .hrv1-f .hrv1-svg text.hrv1-rt{ fill:var(--pen); font-weight:700; }
.hrv1-nd{ fill:var(--paper); stroke:var(--fig-k); stroke-width:1.8; }
.hrv1-ln{ fill:none; stroke:var(--fig-k); stroke-width:2.2; stroke-linecap:round; stroke-linejoin:round; }
.hrv1-ring{ fill:none; stroke:var(--graphite); stroke-width:1.6; stroke-dasharray:5 7; transform-box:fill-box; transform-origin:center; animation:hrv1-turn 26s linear infinite; }
@keyframes hrv1-turn{ to{ transform:rotate(-360deg); } }
.hrv1-bx{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:7px 10px; transition:border-color .4s, background .4s, opacity .4s; }
.hrv1-bx b.hrv1-t{ display:block; color:var(--fig-k); font-size:.95rem; }
.hrv1-bx.hrv1-on{ border-color:var(--fig-k); box-shadow:0 0 0 1px var(--fig-k); }
.hrv1-bx.hrv1-bad{ border-color:var(--pen); background:color-mix(in srgb, var(--pen) 9%, var(--paper)); } .hrv1-bx.hrv1-bad b.hrv1-t{ color:var(--pen); }
.hrv1-bx.hrv1-good{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 10%, var(--paper)); } .hrv1-bx.hrv1-good b.hrv1-t{ color:var(--ok); }
.hrv1-g{ display:grid; gap:7px; } .hrv1-two{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:8px; }
.hrv1-chips{ display:flex; flex-wrap:wrap; gap:5px; } .hrv1-chips span{ border:1.4px solid var(--fig-k); border-radius:99px; padding:1px 10px; background:var(--paper); font-weight:600; font-size:.86rem; }
.hrv1-dn{ text-align:center; color:var(--fig-k); font-size:1.05rem; line-height:1; margin:0; }
.hrv1-pick{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:8px; }
.hrv1-pick button, .hrv1-names button{ font:700 .92rem/1.4 inherit; font-family:inherit; min-height:42px; padding:5px 6px; border-radius:9px; border:1.5px solid var(--fig-k); background:var(--paper); color:var(--ink); cursor:pointer; }
.hrv1-pick button:disabled{ opacity:.4; cursor:default; }
.hrv1-ph{ text-align:center; font-weight:700; font-size:1rem; border:2px dashed var(--fig-k); border-radius:10px; background:var(--paper); padding:9px 8px; min-height:48px; }
.hrv1-gap{ color:var(--graphite); letter-spacing:1px; } .hrv1-got{ background:color-mix(in srgb, var(--fig-k) 20%, transparent); border-radius:4px; padding:0 3px; font-weight:600; }
.hrv1-msg{ margin:0; min-height:3.3em; font-size:.88rem; } .hrv1-msg b{ color:var(--ink); }
.hrv1-names{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:6px; }
.hrv1-names button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.hrv1-ages{ display:grid; grid-template-columns:repeat(4, minmax(0,1fr)); gap:3px; }
.hrv1-ages span{ text-align:center; font-weight:700; font-size:.8rem; line-height:1.45; padding:5px 1px; background:var(--paper); border:1.4px solid var(--line); color:var(--graphite); transition:background .3s; }
.hrv1-ages span.hrv1-on{ background:var(--fig-s); color:#fff; border-color:transparent; }
.hrv1-tl{ position:relative; display:grid; gap:6px; padding-right:22px; } .hrv1-tl::before{ content:""; position:absolute; right:7px; top:10px; bottom:10px; width:2.5px; background:var(--line); }
.hrv1-tl > div{ position:relative; } .hrv1-tl .hrv1-bx{ padding:4px 9px; } .hrv1-tl > div::before{ content:""; position:absolute; right:-20px; top:12px; width:11px; height:11px; border-radius:50%; background:var(--paper); border:2.5px solid var(--graphite); }
.hrv1-tl > div.hrv1-on::before{ background:var(--fig-k); border-color:var(--fig-k); }
.hrv1-sw{ display:grid; grid-template-columns:46px minmax(0,1fr); gap:9px; align-items:center; width:100%; text-align:right; font:inherit; font-family:inherit; color:var(--ink); border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:7px 9px; cursor:pointer; min-height:44px; }
.hrv1-sw i{ position:relative; width:44px; height:24px; border-radius:99px; background:var(--faint); transition:background .25s; } .hrv1-sw i::after{ content:""; position:absolute; top:3px; right:3px; width:18px; height:18px; border-radius:50%; background:#fff; transition:right .25s; }
.hrv1-sw[aria-pressed="true"]{ border-color:var(--ok); } .hrv1-sw[aria-pressed="true"] i{ background:var(--ok); } .hrv1-sw[aria-pressed="true"] i::after{ right:23px; }
.hrv1-fac{ display:grid; grid-template-columns:24px minmax(0,1fr); gap:8px; align-items:center; border:1.4px solid var(--line); border-radius:8px; background:var(--paper); padding:4px 8px; opacity:.45; transition:opacity .4s, border-color .4s; } .hrv1-fac.hrv1-on{ opacity:1; border-color:var(--fig-k); }
.hrv1-fac i{ font:700 .82rem/22px var(--body); width:22px; height:22px; border-radius:50%; text-align:center; background:var(--fig-s); color:#fff; }
.hrv1-nest{ border:2px solid var(--fig-k); border-radius:12px; padding:5px 9px 9px; background:color-mix(in srgb, var(--fig-k) 9%, var(--paper)); text-align:center; font-weight:700; }
.hrv1-dim{ transition:opacity .5s; } .hrv1-dim.hrv1-off{ opacity:.28; }
.hrv1-mu{ color:var(--graphite); font-size:.84rem; margin:0; }
@media (prefers-reduced-motion: reduce){ .hrv1-ring{ animation:none; } .hrv1-bx, .hrv1-fac, .hrv1-sw i, .hrv1-sw i::after, .hrv1-ages span{ transition:none; } }
`;
  if (!document.getElementById('hrv1-css')) { const s = document.createElement('style'); s.id = 'hrv1-css'; s.textContent = CSS; document.head.appendChild(s); }
  const T = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;
  // the kit's Bar is English and left to right; this one reads right to left (the aria-labels stay the ones the site and the tests know)
  const Bar = ({ n, i, ctl }) => html`<div className="fig-bar"><div className="fig-dots" aria-hidden="true">${Array.from({ length: n }, (_, j) => html`<i key=${j} className=${j <= i ? 'on' : ''}></i>`)}</div><span className="grow"></span>
    <button className="fig-btn" onClick=${() => ctl.go(Math.max(0, i - 1))} disabled=${i === 0} aria-label="Previous step">السابق</button>
    <button className="fig-btn solid" onClick=${() => ctl.go(Math.min(n - 1, i + 1))} disabled=${i === n - 1} aria-label="Next step">التالي</button>
    <button className="fig-btn" onClick=${ctl.replay} aria-label="من الأول" title="من الأول">↻</button></div>`;
  const Fg = ({ children, cap, ar, bar }) => html`<figure className="fig hrv1-f" dir="rtl" lang="ar"><div className="fig-stage">${children}</div>${cap && html`<${Cap} en=${cap[0]} ar=${cap[1]} showAr=${ar} />`}${bar}</figure>`;
  const Bx = ({ t, cls, children }) => html`<div className=${'hrv1-bx' + (cls ? ' hrv1-' + cls : '')}>${t && html`<b className="hrv1-t">${t}</b>`}${children}</div>`;

  const dim = on => 'hrv1-dim' + (on ? '' : ' hrv1-off');

  /* ── section 1: build the two named definitions from their own phrases ── */
  const PH = [[1, 'المكتوبة أو العرفية'], [0, 'ذلك الجزء الخاص من القانون الدولي'], [0, 'يستهدف حماية الفرد الإنساني'], [1, 'مجموعة القواعد الدولية'], [0, 'شكله الإحساس بالإنسانية'], [1, 'تؤكد احترام الإنسان الفرد وازدهاره']], WHOM = ['جان بكتيه', 'سن لارج'];
  function Defs({ ar }) {
    const [k, setK] = useState(0), [miss, setMiss] = useState(false), done = k >= PH.length;
    const pick = w => { if (done) return; if (PH[k][0] === w) { setMiss(false); setK(k + 1); } else setMiss(true); };
    const g = j => k > j ? html`<span className="hrv1-got">${PH[j][1]}</span>` : html`<span className="hrv1-gap">........</span>`;
    return html`<${Fg} ar=${ar} cap=${done ? ['اكتمل التعريفان بنصهما في الكتاب.', 'كده التعريفين كاملين. احفظ لكل واحد جملته الأولى، هي اللي بتفرّق.'] : ['لمن هذه العبارة؟ اختر صاحبها فتنتقل إلى مكانها في التعريف.', 'اضغط على صاحب الجملة، والتعريف هيتركّب قدامك.']}>
      <div className="hrv1-w hrv1-g">
        <div className="hrv1-ph" aria-live="polite">${done ? 'تم تركيب التعريفين' : '«' + PH[k][1] + '»'}</div>
        <div className="hrv1-pick">${WHOM.map((w, j) => html`<button key=${j} disabled=${done} onClick=${() => pick(j)}>${w}</button>`)}</div>
        <p className="hrv1-msg" style=${{ minHeight: '1.7em' }}>${miss ? html`<b>ليست له.</b> هذه من عبارات ${WHOM[PH[k][0]]}.` : k > 0 ? html`<b>صحيح:</b> «${PH[k - 1][1]}» من تعريف ${WHOM[PH[k - 1][0]]}.` : ''}</p>
        <${Bx} t="جان بكتيه" cls=${k > 4 ? 'on' : ''}>${g(1)} الذي ${g(4)} والذي ${g(2)}</${Bx}>
        <${Bx} t="سن لارج" cls=${done ? 'on' : ''}>ذلك القانون الذي يتكون من ${g(3)} ${g(0)} التي ${g(5)}</${Bx}>
        ${done && html`<div><button className="fig-btn" onClick=${() => { setK(0); setMiss(false); }}>من الأول</button></div>`}
      </div></${Fg}>`;
  }

  /* ── section 2: the human is the pole every system turns around ── */
  const SYS = ['السياسية', 'الاقتصادية', 'الاجتماعية', 'الثقافية', 'العقائدية', 'التشريعية'], VAL = ['الحياة', 'الحرية', 'الكرامة', 'العدالة', 'الصحة', 'التعليم', 'العمل', 'الديمقراطية'];
  function Center({ ar }) {
    const steps = [
      ['تنبع أهمية حقوق الإنسان من <b>قيمة الإنسان ذاته</b>: فهو خليفة الله في الكون، وأساس وجود المدنية والحضارة والتنمية.', 'نبدأ من النص: الإنسان نفسه هو القيمة.'],
      ['هو <b>محور الارتكاز وقطب الرحى</b> الذي من أجله تتشكل كل الأنظمة: السياسية، والاقتصادية، والاجتماعية، والثقافية، والعقائدية، والتشريعية.', 'ستة أنظمة بتلف حواليه. ابدأ العد من فوق وامشي ناحية الشمال.'],
      ['أنشئت هذه الأنظمة في الأساس <b>لتنظيم حياته والإسهام في رقيه وتقدمه</b>.', 'بص على الأسهم: كلها رايحة للإنسان، يعني النظام في خدمته.'],
      ['لا قوام لإنسانية الإنسان بدون: <b>الحياة والحرية والكرامة والعدالة والصحة والتعليم والعمل والديمقراطية</b>.', 'دي التمن قيم اللي بتكوّن مكانته. نفس اللفة: من فوق وناحية الشمال.']
    ];
    const [i, ctl] = useSteps(steps.length, 4200), L = i === 3 ? VAL : SYS, n = L.length;
    return html`<${Fg} ar=${ar} cap=${steps[i]} bar=${html`<${Bar} n=${steps.length} i=${i} ctl=${ctl} />`}>
      <svg className="hrv1-svg" viewBox="0 0 330 296" role="img" aria-label="الإنسان في المركز وحوله الأنظمة ثم القيم">
        ${i > 0 && html`<ellipse cx="165" cy="148" rx="112" ry="112" className="hrv1-ring" />`}
        ${i > 0 && L.map((x, j) => { const a = -Math.PI / 2 - j * 2 * Math.PI / n, c = Math.cos(a), s = Math.sin(a), X = 165 + 114 * c, Y = 148 + 122 * s, w = i === 3 ? 92 : 96;
          const ux = 165 + 76 * c, uy = 148 + 82 * s, vx = 165 + 57 * c, vy = 148 + 57 * s, d = Math.atan2(vy - uy, vx - ux) * 180 / Math.PI;
          return html`<g key=${i === 3 ? 'v' + j : 's' + j} className=${pop(true)}>${i === 2 && html`<g><path d=${`M${ux} ${uy}L${vx} ${vy}`} className="hrv1-ln" /><path d="M-7 -5L0 0L-7 5" transform=${`translate(${vx} ${vy}) rotate(${d})`} className="hrv1-ln" /></g>`}
            <rect x=${X - w / 2} y=${Y - 17} width=${w} height="34" rx="17" className="hrv1-nd" /><text x=${X} y=${Y + 6} fontSize="16" fontWeight="600">${x}</text></g>`; })}
        <circle cx="165" cy="148" r="50" fill="var(--fig-s)" /><circle cx="165" cy="124" r="10" fill="none" stroke="#fff" strokeWidth="2.6" /><path d="M147 153c0-11 8-16 18-16s18 5 18 16" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" /><text x="165" y="177" fontSize="19" className="hrv1-wt">الإنسان</text>
      </svg></${Fg}>`;
  }

  /* ── section 5: from a minimum of rights to written law ── */
  const FAC = ['ترابط العلاقات الاجتماعية', 'ظهور المجتمعات المنظمة', 'بروز ظاهرة التنظيم بوجه عام', 'سيادة مفهوم القانون', 'الاعتراف بحق الجميع في العدالة في كافة صورها'];
  function Codify({ ar }) {
    const steps = [
      ['<b>سبب الاهتمام:</b> ضمان حد أدنى لحقوق المواطن بصفته إنساناً، في مواجهة عنف السلطة واستبداد الحاكم.', 'الفكرة طلعت عشان تحمي المواطن، أيًا كان دينه أو جنسه أو لونه أو لغته.'],
      ['ساعد على التقنين أولاً: <b>ترابط العلاقات الاجتماعية</b>.', 'أول عامل: الناس بقت مرتبطة ببعضها.'],
      ['ثانياً: <b>ظهور المجتمعات المنظمة</b>.', 'تاني عامل: مجتمع ليه نظام.'],
      ['ثالثاً: <b>بروز ظاهرة التنظيم بوجه عام</b>.', 'تالت عامل: التنظيم نفسه بقى ظاهرة.'],
      ['رابعاً: <b>سيادة مفهوم القانون</b>.', 'رابع عامل: القانون فوق الكل.'],
      ['خامساً: <b>الاعتراف بحق الجميع في العدالة</b> في كافة صورها.', 'خامس عامل: العدالة للكل. كده الخمسة كملوا.'],
      ['فتبلورت الحقوق في عصر التنظيم الدولي في <b>المواثيق العالمية، والاتفاقيات الإقليمية، والتشريعات الداخلية</b>.', 'اتكتبت على تلات مستويات: العالم، والمنطقة، والدولة من جوه.']
    ];
    const [i, ctl] = useSteps(steps.length, 2600);
    return html`<${Fg} ar=${ar} cap=${steps[i]} bar=${html`<${Bar} n=${steps.length} i=${i} ctl=${ctl} />`}><div className="hrv1-w hrv1-g">
      ${i < 6 ? html`<${Bx} t="حد أدنى من الحقوق للمواطن بصفته إنساناً" cls=${i === 0 ? 'on' : ''}><p className="hrv1-mu">بغض النظر عن أي تمايزات بسبب:</p><div className="hrv1-chips">${['الدين', 'الجنس', 'اللون', 'اللغة'].map(x => html`<span key=${x}>${x}</span>`)}</div></${Bx}>
        <p className="hrv1-dn" aria-hidden="true">▼</p>
        <div className="hrv1-g" style=${{ gap: '5px' }}>${FAC.map((x, j) => html`<div key=${j} className=${'hrv1-fac' + (i > j ? ' hrv1-on' : '')}><i>${j + 1}</i><span>${x}</span></div>`)}</div>`
      : html`<${Bx} t="الأديان والفكر الإنساني الرشيد">مع العوامل الخمسة التي ساعدت على التقنين</${Bx}><p className="hrv1-dn" aria-hidden="true">▼</p>
        <div className="hrv1-nest">المواثيق العالمية<div className="hrv1-nest" style=${{ marginTop: '6px' }}>الاتفاقيات الإقليمية<div className="hrv1-nest" style=${{ marginTop: '6px', paddingBottom: '5px' }}>التشريعات الداخلية</div></div></div>`}
    </div></${Fg}>`;
  }

  /* ── section 7: Justinian's code, then his idea of a direct relation ── */
  function Code533({ ar }) {
    const steps = [
      ['تستمد فلسفة القانون جذورها من <b>الفلسفة اليونانية والفقه الروماني</b>.', 'اليونان فكروا، والرومان طوّروا القانون على احتياج مجتمعهم.'],
      ['جمعت كتابات وآراء أبرز فقهاء القانون الروماني، خاصة شيشرون، في <b>مدونة نشرت بمعرفة الإمبراطور جستنيان سنة 533م</b>.', 'شيشرون واحد من أصحاب الكلام، وجستنيان هو اللي نشر.'],
      ['سلم رجال الفقه الروماني فيها بوجود <b>ثلاثة نماذج من القانون</b>: المدني، والشعوب، والطبيعي.', 'تلاتة بس. لو لقيت «الجنائي» في الاختيارات يبقى هو الدخيل.'],
      ['<b>من المراجعات:</b> كان رجال الكنيسة يستغلون الرعية باسم الدين.', 'هنا سيبنا الكتاب ودخلنا على كلام المراجعات: فيه وسيط واقف في النص.'],
      ['<b>فلسفة جستنيان في المراجعات:</b> علاقة <b>مباشرة</b> بين الحاكم والمحكوم، وبين الإنسان وربه، ورجال الكنيسة للشئون الدينية فقط.', 'شيلنا الوسيط. ومن هنا بدأت سيطرة الكنيسة تضعف.']
    ];
    const [i, ctl] = useSteps(steps.length, 4000);
    const LAW = [['القانون المدني', 'للمواطنين الرومان ‡'], ['قانون الشعوب', 'لعلاقات يدخل فيها الأجانب ‡'], ['القانون الطبيعي', 'ما يمليه العقل والطبيعة على البشر جميعاً ‡']];
    const N = (y, s, on) => html`<g><rect x="105" y=${y} width="120" height="38" rx="9" className="hrv1-nd" /><text x="165" y=${y + 25} fontSize="17" fontWeight="700">${s}</text></g>`;
    return html`<${Fg} ar=${ar} cap=${steps[i]} bar=${html`<${Bar} n=${steps.length} i=${i} ctl=${ctl} />`}><div className="hrv1-w hrv1-g">
      ${i < 3 ? html`<div className="hrv1-two"><${Bx} t="اليونان" cls=${i === 0 ? 'on' : ''}>الفلسفة اليونانية</${Bx}><${Bx} t="الرومان" cls=${i === 0 ? 'on' : ''}>الفقه الروماني</${Bx}></div>
        <p className="hrv1-dn" aria-hidden="true">▼</p>
        <div className=${dim(i >= 1)}><${Bx} t="مدونة سنة 533م" cls=${i === 1 ? 'on' : ''}>كتابات وآراء فقهاء القانون الروماني، خاصة <b>شيشرون</b>. نشرت بمعرفة <b>الإمبراطور جستنيان</b>.</${Bx}></div>
        <div className=${'hrv1-g ' + dim(i >= 2)} style=${{ gap: '5px' }}>${LAW.map((l, j) => html`<div key=${j} className="hrv1-fac hrv1-on"><i>${j + 1}</i><span><b>${l[0]}</b>: ${l[1]}</span></div>`)}</div>`
      : html`<svg className="hrv1-svg" viewBox="0 0 330 216" role="img" aria-label=${i === 3 ? 'رجال الكنيسة بين الحاكم والمحكوم' : 'علاقة مباشرة بين الحاكم والمحكوم'}>
          ${N(8, 'الحاكم')}${N(170, 'المحكوم')}
          ${i === 3 ? html`<g><path d="M165 48V78M165 138V168" className="hrv1-ln" strokeDasharray="5 6" /><rect x="70" y="82" width="190" height="52" rx="9" fill="var(--paper)" stroke="var(--pen)" strokeWidth="2.4" /><text x="165" y="104" fontSize="17" className="hrv1-rt">رجال الكنيسة</text><text x="165" y="125" fontSize="15">استغلال باسم الدين</text></g>`
          : html`<g><path d="M165 52V164M157 61L165 51L173 61M157 155L165 165L173 155" className="hrv1-ln" strokeWidth="3" /><text x="206" y="113" fontSize="17" className="hrv1-kt">مباشرة</text><rect x="6" y="80" width="112" height="56" rx="9" fill="var(--paper)" stroke="var(--graphite)" strokeWidth="1.5" strokeDasharray="5 4" /><text x="62" y="103" fontSize="15" fontWeight="600">رجال الكنيسة</text><text x="62" y="125" fontSize="15">للدين فقط</text></g>`}
        </svg>`}
    </div></${Fg}>`;
  }

  /* ── section 8: Grotius, what he called for and what he used ── */
  function Grotius({ ar }) {
    const steps = [
      ['جعل جروسيوس <b>القانون الطبيعي</b> نقطة بداية العلاقات، لأنه يقوم على فكرة <b>الحق والعدل</b>.', 'البداية كانت ممتازة: عدل وحق.'],
      ['والقانون الطبيعي يتقبله <b>العقل السليم</b> لأنه موائم لطبيعة الإنسان الاجتماعية، وهو <b>ثابت لا يتغير</b>.', 'يعني نفس القانون هنا وهناك، ومبيتغيرش.'],
      ['خانه التوفيق عندما أغفل القانون الطبيعي الذي ينادي به، واستند في مناقشته لقانون الحرب والسلام إلى <b>قانون الشعوب</b>.', 'هنا غيّر الطريق: ساب اللي بينادي بيه ومشي ورا قانون تاني.'],
      ['فأجاز للدولة المنتصرة في الحرب <b>استعباد الدولة المغلوبة</b>، وأجاز <b>استرقاق الإنسان للإنسان</b>.', 'النتيجة ضد الحق والعدل خالص. ده النقد اللي بيتكتب في الامتحان.'],
      ['ومع ذلك أسهم إسهاماً بارزاً في تطور حقوق الإنسان، خاصة في <b>علاقة الأفراد بالحكومة أو السلطة</b>.', 'اكتب الاتنين في إجابتك: النقد والإسهام.']
    ];
    const [i, ctl] = useSteps(steps.length, 4000);
    return html`<${Fg} ar=${ar} cap=${steps[i]} bar=${html`<${Bar} n=${steps.length} i=${i} ctl=${ctl} />`}><div className="hrv1-w hrv1-g">
      <${Bx}><b>جروسيوس</b> (من 1583 إلى 1645)<br/>صاحب «قانون الحرب والسلام»</${Bx}>
      <div className="hrv1-two">
        <${Bx} t="ما نادى به" cls=${i < 2 ? 'good' : ''}><b>القانون الطبيعي</b><br/>يقوم على الحق والعدل<div className=${pop(i >= 1)}>يتقبله العقل السليم<br/>ثابت لا يتغير</div></${Bx}>
        <div className=${dim(i >= 2)} style=${{ display: 'grid' }}><${Bx} t="ما استند إليه" cls=${i === 2 || i === 3 ? 'bad' : ''}><b>قانون الشعوب</b><div className=${pop(i >= 3)}>أجاز استعباد الدولة المغلوبة<br/>وأجاز الاسترقاق</div></${Bx}></div>
      </div>
      <div className=${dim(i >= 4)}><${Bx} t="إسهامه الباقي" cls="good">علاقة الأفراد بالحكومة أو السلطة</${Bx}></div>
    </div></${Fg}>`;
  }

  /* ── section 9: Locke's natural law works only with three guards ── */
  const CON = [['من يراقب تطبيقه', 'من يراقب'], ['من يحافظ على الحقوق المستمدة منه', 'من يحافظ على الحقوق'], ['من يوقع الجزاء على من يخالف قواعده', 'من يوقع الجزاء']];
  function Locke({ ar }) {
    const [on, setOn] = useState([false, false, false]), n = on.filter(Boolean).length, ok = n === 3;
    return html`<${Fg} ar=${ar} cap=${ok ? ['اجتمعت الشروط الثلاثة، فصار القانون الطبيعي <b>فعالاً</b>.', 'شيل أي واحد فيهم وشوف القانون بيحصل له إيه.'] : ['شرط فاعلية القانون الطبيعي عند جون لوك: أن يكون هناك من يقوم بهذه الأمور الثلاثة. شغلها كلها.', 'القانون لوحده كلام على ورق. دوس على التلات مفاتيح.']}><div className="hrv1-w hrv1-g">
      <${Bx} t="حقوق طبيعية">تستمد قوتها من القانون الطبيعي</${Bx}>
      ${CON.map((c, j) => html`<button key=${j} className="hrv1-sw" aria-pressed=${String(on[j])} onClick=${() => setOn(on.map((x, q) => q === j ? !x : x))}><i></i><span>${c[0]}</span></button>`)}
      <${Bx} t=${ok ? 'القانون الطبيعي فعال' : 'القانون الطبيعي بلا فاعلية'} cls=${ok ? 'good' : 'bad'}><div style=${{ minHeight: '3.3em' }}>${ok ? 'له من يراقب، ومن يحافظ، ومن يوقع الجزاء.' : n === 0 ? 'لا يوجد من يراقب، ولا من يحافظ، ولا من يوقع الجزاء.' : 'ما زال ينقصه: ' + on.map((x, j) => x ? null : CON[j][1]).filter(Boolean).join('، و') + '.'}</div></${Bx}>
    </div></${Fg}>`;
  }

  /* ── section 10: the three rules of democratic government ── */
  function Democracy({ ar }) {
    const steps = [
      ['<b>القاعدة الأولى والأهم:</b> الشعب هو مصدر السلطة السياسية الحاكمة، ومن ثم تقوم السلطة على <b>الرضا</b> الذي يعبر عن حرية المحكومين في اختيار من يحكمهم.', 'السهم طالع من تحت لفوق: السلطة جاية من الناس.'],
      ['<b>القاعدة الثانية:</b> الشعب أو أغلبيته له <b>حق تغيير النظام</b> السياسي أو الاجتماعي الذي يعيش في ظله.', 'واللي إدّى السلطة يقدر يغيّر النظام، والأغلبية كفاية.'],
      ['<b>القاعدة الثالثة:</b> السلطة الحاكمة <b>مقيدة حتماً وبصفة دائمة</b>، وبوجه خاص من حيث <b>الوسائل</b> التي تستخدمها.', 'السور اللي حوالين السلطة معناه إن مش كل وسيلة مسموحة، حتى لو الهدف حلو.'],
      ['فلا يجوز أن تناهض وسائل السلطة <b>الغايات العليا للديمقراطية</b>، ومن أسماها حقوق الفرد وحرياته الأساسية.', 'النجمة فوق هي الهدف: الفرد وحريته.']
    ];
    const [i, ctl] = useSteps(steps.length, 4200);
    return html`<${Fg} ar=${ar} cap=${steps[i]} bar=${html`<${Bar} n=${steps.length} i=${i} ctl=${ctl} />`}>
      <svg className="hrv1-svg" viewBox="0 0 330 288" role="img" aria-label="الشعب مصدر السلطة، وله حق التغيير، والسلطة مقيدة">
        <g className=${pop(i >= 3)}><rect x="45" y="6" width="240" height="36" rx="18" fill="color-mix(in srgb, var(--ok) 14%, var(--paper))" stroke="var(--ok)" strokeWidth="2" /><text x="165" y="30" fontSize="16" fontWeight="700">★ حقوق الفرد وحرياته الأساسية</text><path d="M165 72V46M158 54L165 45L172 54" className="hrv1-ln" /></g>
        ${i >= 2 && html`<g><rect x="62" y="76" width="206" height="72" rx="12" fill="none" stroke="var(--pen)" strokeWidth="3" strokeDasharray="9 6" /><text x="165" y="168" fontSize="15" className="hrv1-rt">قيود دائمة على الوسائل</text></g>`}
        <rect x="80" y="88" width="170" height="48" rx="10" fill="var(--fig-s)" /><text x="165" y="118" fontSize="18" className="hrv1-wt">السلطة الحاكمة</text>
        <path d=${i >= 2 ? 'M165 224V180M157 190L165 179L173 190' : 'M165 224V142M157 152L165 141L173 152'} className="hrv1-ln" strokeWidth="3" />
        <text x="200" y=${i >= 2 ? 208 : 190} fontSize="17" className="hrv1-kt">الرضا</text>
        <g className=${pop(i >= 1)}><path d=${'M88 248H34V112H' + (i >= 2 ? 56 : 74) + 'M' + (i >= 2 ? 47 : 65) + ' 105l9 7l-9 7'} className="hrv1-ln" strokeWidth="2.6" /><text x="88" y="202" fontSize="15" className="hrv1-kt">حق التغيير</text></g>
        <rect x="92" y="228" width="146" height="50" rx="25" className="hrv1-nd" strokeWidth="2.4" /><text x="165" y="259" fontSize="18" fontWeight="700">الشعب</text>
      </svg></${Fg}>`;
  }

  /* ── section 11: the individual reaches an international body ── */
  function Protect({ ar }) {
    const steps = [
      ['وجدت الحماية الدولية أصولها في التطورات التي بدأت في <b>القرن التاسع عشر</b>، وكانت نتيجة حتمية لمواقف الفلاسفة والفقهاء.', 'الجذور قديمة، مفيش حاجة طلعت فجأة.'],
      ['في مطلع القرن العشرين تطورت نظرة القانون الدولي، فأصبح <b>من حق الفرد اللجوء إلى الأجهزة الدولية في حالات معينة</b>.', 'هنا النقلة: الفرد نفسه بقى يقدر يشتكي، بس في حالات معينة.'],
      ['<b>المثال الأول:</b> اتفاقية إنشاء <b>محكمة دولية للغنائم</b>، المؤتمر الثاني للسلام في لاهاي عام 1907.', 'لاهاي + غنائم + 1907. ومعلومة للعلم: المحكمة دي متعملتش فعلًا ‡'],
      ['<b>المثال الثاني:</b> <b>محكمة عدل دول أمريكا الوسطى</b>، بمقتضى اتفاقية 30 ديسمبر 1907، بين خمس دول.', 'الاتفاقية في 1907، والدول خمسة كلهم من أمريكا الوسطى.'],
      ['لجأ إليها الأفراد من <b>1908 حتى 1928</b> كما في الكتاب. والمعروف أنها انتهت عام 1918، وأن الاتفاقية وقعت في 20 ديسمبر ‡', 'في الامتحان اكتب تواريخ الكتاب، والتصحيح للعلم بس ‡']
    ];
    const [i, ctl] = useSteps(steps.length, 4200), row = (j, t, c) => i >= j && html`<div className=${i === j ? 'hrv1-on' : 'hrv1-on'}><${Bx} t=${t} cls=${i === j ? 'on' : ''}>${i === j || j >= 2 ? c : ''}</${Bx}></div>`;
    return html`<${Fg} ar=${ar} cap=${steps[i]} bar=${html`<${Bar} n=${steps.length} i=${i} ctl=${ctl} />`}><div className="hrv1-w hrv1-tl">
      ${row(0, 'القرن التاسع عشر', 'بداية التطورات')}
      ${row(1, 'مطلع القرن العشرين', html`الفرد <b>←</b> الأجهزة الدولية، في حالات معينة`)}
      ${row(2, 'لاهاي 1907', 'اتفاقية المحكمة الدولية للغنائم')}
      ${row(3, 'اتفاقية 30 ديسمبر 1907', html`محكمة عدل دول أمريكا الوسطى<div className="hrv1-chips">${['كوستاريكا', 'جواتيمالا', 'هندوراس', 'نيكاراجوا', 'السلفادور'].map(x => html`<span key=${x}>${x}</span>`)}</div>`)}
      ${row(4, 'من 1908 حتى 1928', 'تواريخ الكتاب')}
    </div></${Fg}>`;
  }

  /* ── section 12: every name, its age in the exam, its book and its idea ── */
  const AGES = ['الروماني', 'الوسطى', 'النهضة', 'الحديث'];
  const MEN = [
    ['أفلاطون', 0, 'العصر الروماني في الامتحان (وهو فيلسوف يوناني)', '«جمهورية أفلاطون» و«القوانين»', 'الدولة ضرورة، ومسئولة عن رفاهية الشعب عن طريق القوانين', 'الفخ: هو يوناني، بس الاختيار المطلوب «الروماني».'],
    ['شيشرون', 0, 'فقيه روماني', 'كتاباته ضمن مدونة سنة 533م', 'صاحب فكرة القانون الوضعي بنص الكتاب', 'صاحب كلام جوه المدونة، مش هو اللي نشرها.'],
    ['جستنيان', 1, 'العصور الوسطى في الامتحان', 'مدونة سنة 533م', 'ثلاثة نماذج للقانون، وعلاقة مباشرة بين الحاكم والمحكوم (المراجعات)', 'الفخ: إمبراطور روماني، بس الاختيار المطلوب «العصور الوسطى» أو «الوسيط».'],
    ['جروسيوس', 2, 'مرحلة عصر النهضة (من 1583 إلى 1645)', '«قانون الحرب والسلام»', 'أبو القانون الدولي العام، والقانون الطبيعي ثابت لا يتغير', 'لقبه لوحده سؤال: أبو القانون الدولي العام.'],
    ['جون لوك', 3, 'العصر الحديث (من 1632 إلى 1704)', '«الحكومة المدنية»', 'حقوق الإنسان حقوق طبيعية تحتاج من يراقب ويوقع الجزاء', 'متخلطش بين كتابه وكتاب روسو.'],
    ['روسو', 3, 'العصر الحديث', '«العقد الاجتماعي»', 'المساواة بين البشر عن طريق إبرام العقد الاجتماعي', 'اسمه جه في امتحانين، والإجابة «الحديث» في الاتنين.']
  ];
  function Thinkers({ ar }) {
    const [k, setK] = useState(0), m = MEN[k];
    return html`<${Fg} ar=${ar} cap=${['اختر اسماً، فيظهر عصره وكتابه وفكرته.', m[5]]}><div className="hrv1-w hrv1-g">
      <div className="hrv1-names" role="group" aria-label="الفلاسفة والفقهاء">${MEN.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x[0]}</button>`)}</div>
      <div className="hrv1-ages" aria-hidden="true">${AGES.map((a, j) => html`<span key=${j} className=${m[1] === j ? 'hrv1-on' : ''}>${a}</span>`)}</div>
      <${Bx} t=${m[0]} cls="on"><div style=${{ minHeight: '10.2em' }}><b>العصر:</b> ${m[2]}<br/><b>العمل:</b> ${m[3]}<br/><b>الفكرة:</b> ${m[4]}</div></${Bx}>
    </div></${Fg}>`;
  }
  Object.assign(window.FIGS, { 'hr-defs': Defs, 'hr-center': Center, 'hr-codify': Codify, 'hr-code533': Code533, 'hr-grotius': Grotius, 'hr-locke': Locke, 'hr-democracy': Democracy, 'hr-protect': Protect, 'hr-thinkers': Thinkers });
})();

/* ── part L2 ── */
/* ── part L2 ── */
// Human Rights visuals, Lecture 2 (civil, political, economic and social rights). One language: every label is Arabic and every visual runs right to left.
// Captions: the first line is the book's formal wording, the second the short Egyptian explanation. Everything comes from the lecture's notes; our own examples say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, pop } = window.FIGKIT;
  const CSS = `
.hrv2-f{ direction:rtl; text-align:right; font-family:"IBM Plex Sans Arabic", "Noto Sans Arabic", "Segoe UI", Tahoma, sans-serif; }
.hrv2-f .fig-cap{ line-height:1.75; } .hrv2-f .fig-btn{ font-family:inherit; }
.hrv2-f .fig-bar{ gap:6px; } .hrv2-f .fig-dots{ gap:5px; }
.hrv2-f .fig-stage{ padding:14px 10px 12px; }
.hrv2-w{ max-width:480px; margin:0 auto; color:var(--ink); font-size:.9rem; line-height:1.6; }
.hrv2-g{ display:grid; gap:7px; } .hrv2-two{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:8px; }
.hrv2-svg{ display:block; width:100%; height:auto; max-width:430px !important; margin:0 auto; direction:ltr; }
.hrv2-f .hrv2-svg text{ font-family:inherit; text-anchor:middle; direction:rtl; fill:var(--ink); }
.hrv2-f .hrv2-svg text.hrv2-kt{ fill:var(--fig-k); font-weight:700; } .hrv2-f .hrv2-svg text.hrv2-rt{ fill:var(--pen); font-weight:700; } .hrv2-f .hrv2-svg text.hrv2-gt{ fill:var(--ok); font-weight:700; }
.hrv2-ln{ fill:none; stroke:var(--fig-k); stroke-width:2.4; stroke-linecap:round; stroke-linejoin:round; }
.hrv2-bx{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:6px 10px; transition:border-color .4s, background .4s; min-width:0; }
.hrv2-bx b.hrv2-t{ display:block; color:var(--fig-k); font-size:.95rem; }
.hrv2-bx.hrv2-on{ border-color:var(--fig-k); box-shadow:0 0 0 1px var(--fig-k); }
.hrv2-bx.hrv2-bad{ border-color:var(--pen); background:color-mix(in srgb, var(--pen) 9%, var(--paper)); } .hrv2-bx.hrv2-bad b.hrv2-t{ color:var(--pen); }
.hrv2-bx.hrv2-good{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 10%, var(--paper)); } .hrv2-bx.hrv2-good b.hrv2-t{ color:var(--ok); }
.hrv2-chips{ display:flex; flex-wrap:wrap; gap:5px; } .hrv2-chips span{ border:1.4px solid var(--fig-k); border-radius:99px; padding:1px 10px; background:var(--paper); font-weight:600; font-size:.86rem; }
.hrv2-chips span.hrv2-x{ border-color:var(--pen); color:var(--pen); text-decoration:line-through; }
.hrv2-pb{ font-family:inherit; font-weight:700; font-size:.88rem; line-height:1.4; min-height:42px; padding:5px 6px; border-radius:9px; border:1.5px solid var(--fig-k); background:var(--paper); color:var(--ink); cursor:pointer; min-width:0; }
.hrv2-pb[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; } .hrv2-pb:disabled{ cursor:default; }
.hrv2-pb.hrv2-ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hrv2-pb.hrv2-no{ border-color:var(--pen); box-shadow:0 0 0 1.5px var(--pen); }
.hrv2-mu{ color:var(--graphite); font-size:.84rem; margin:0; }
.hrv2-dim{ transition:opacity .5s; } .hrv2-dim.hrv2-off{ opacity:.3; }
.hrv2-body{ display:grid; grid-template-columns:78px minmax(0,1fr); gap:10px; align-items:center; min-height:178px; }
.hrv2-body svg{ width:78px; height:auto; display:block; } .hrv2-body svg *{ transition:fill .4s, stroke .4s; }
.hrv2-li{ margin:0; padding:0; list-style:none; display:grid; gap:4px; } .hrv2-li.hrv2-eq li{ font-weight:700; } .hrv2-li li{ border-right:4px solid var(--fig-k); background:color-mix(in srgb, var(--fig-k) 8%, var(--paper)); padding:2px 9px; border-radius:4px; }
.hrv2-row{ display:grid; grid-template-columns:minmax(0,1fr) auto; gap:8px; align-items:center; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:4px 10px; }
.hrv2-row b:last-child{ font-size:.85rem; } .hrv2-row.hrv2-y{ border-color:var(--ok); } .hrv2-row.hrv2-y b:last-child{ color:var(--ok); } .hrv2-row.hrv2-n b:last-child{ color:var(--pen); }
.hrv2-age{ display:grid; grid-template-columns:auto minmax(0,1fr); gap:10px; align-items:center; font-weight:700; } .hrv2-age input{ width:100%; min-width:0; accent-color:var(--fig-s); height:30px; margin:0; direction:rtl; }
.hrv2-ask{ text-align:center; font-weight:700; font-size:1rem; border:2px dashed var(--fig-k); border-radius:10px; background:var(--paper); padding:8px; }
.hrv2-nums{ display:grid; grid-template-columns:62px minmax(0,1fr); gap:6px 8px; align-items:center; } .hrv2-nums > div{ display:grid; grid-template-columns:repeat(5, minmax(0,1fr)); gap:5px; }
.hrv2-nums .hrv2-pb{ min-height:38px; padding:2px; } .hrv2-nums .hrv2-pb.hrv2-done{ background:var(--fig-s); color:#fff; border-color:transparent; }
.hrv2-cells{ display:grid; grid-template-columns:repeat(8, minmax(0,1fr)); gap:4px; } .hrv2-cells span{ text-align:center; font-weight:700; font-size:.85rem; line-height:28px; border-radius:6px; background:var(--paper); border:1.4px solid var(--line); color:var(--graphite); transition:background .4s, color .4s; }
.hrv2-cells span.hrv2-was{ border-color:var(--fig-k); color:var(--ink); } .hrv2-cells span.hrv2-now{ background:var(--fig-s); border-color:transparent; color:#fff; }
.hrv2-bar{ display:flex; gap:2px; height:16px; } .hrv2-bar i{ background:color-mix(in srgb, var(--fig-k) 26%, var(--paper)); border-radius:3px; min-width:3px; transition:background .4s; } .hrv2-bar i.hrv2-now{ background:var(--fig-s); }
.hrv2-cov{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:5px 7px; align-content:start; } .hrv2-cov .hrv2-bx{ padding:3px 8px; font-size:.84rem; line-height:1.5; }
.hrv2-cov .hrv2-bx b{ color:var(--fig-k); } .hrv2-same{ grid-column:1 / -1; text-align:center; font-weight:700; color:var(--ok); font-size:.86rem; line-height:1.4; }
.hrv2-tabs{ display:grid; grid-template-columns:repeat(5, minmax(0,1fr)); gap:4px; } .hrv2-tabs span{ text-align:center; font-weight:700; font-size:.8rem; line-height:1.35; padding:5px 1px; border-radius:7px; background:var(--paper); border:1.4px solid var(--line); color:var(--graphite); display:grid; place-items:center; }
.hrv2-tabs span.hrv2-now{ background:var(--fig-s); color:#fff; border-color:transparent; }
.hrv2-path{ display:grid; gap:4px; } .hrv2-path > div{ display:grid; grid-template-columns:minmax(0,1fr) auto; gap:8px; border:1.4px solid var(--line); border-radius:8px; background:var(--paper); padding:3px 9px; font-size:.87rem; } .hrv2-path > div.hrv2-now{ border-color:var(--ok); box-shadow:0 0 0 1px var(--ok); background:color-mix(in srgb, var(--ok) 9%, var(--paper)); }
.hrv2-three{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:6px; }
@media (prefers-reduced-motion: reduce){ .hrv2-bx, .hrv2-dim, .hrv2-body svg *, .hrv2-cells span, .hrv2-bar i{ transition:none; } }
`;
  if (!document.getElementById('hrv2-css')) { const s = document.createElement('style'); s.id = 'hrv2-css'; s.textContent = CSS; document.head.appendChild(s); }
  // right-to-left step bar (the aria-labels stay the ones the site and the tests know)
  const Bar = ({ n, i, ctl }) => html`<div className="fig-bar"><div className="fig-dots" aria-hidden="true">${Array.from({ length: n }, (_, j) => html`<i key=${j} className=${j <= i ? 'on' : ''}></i>`)}</div><span className="grow"></span>
    <button className="fig-btn" onClick=${() => ctl.go(Math.max(0, i - 1))} disabled=${i === 0} aria-label="Previous step">السابق</button>
    <button className="fig-btn solid" onClick=${() => ctl.go(Math.min(n - 1, i + 1))} disabled=${i === n - 1} aria-label="Next step">التالي</button>
    <button className="fig-btn" onClick=${ctl.replay} aria-label="من الأول" title="من الأول">↻</button></div>`;
  const Fg = ({ children, cap, ar, bar }) => html`<figure className="fig hrv2-f" dir="rtl" lang="ar"><div className="fig-stage"><div className="hrv2-w hrv2-g">${children}</div></div>${cap && html`<${Cap} en=${cap[0]} ar=${cap[1]} showAr=${ar} />`}${bar}</figure>`;
  const Bx = ({ t, cls, children }) => html`<div className=${'hrv2-bx' + (cls ? ' hrv2-' + cls : '')}>${t && html`<b className="hrv2-t">${t}</b>`}${children}</div>`;
  const Chips = ({ of, x }) => html`<div className="hrv2-chips">${of.map(c => html`<span key=${c} className=${x ? 'hrv2-x' : ''}>${c}</span>`)}</div>`;
  const dim = on => 'hrv2-dim' + (on ? '' : ' hrv2-off');

  /* ── section 1: the two sides of civil rights on one person ── */
  function Body({ ar }) {
    const steps = [
      ['الحقوق المدنية قررها القانون <b>حماية للفرد وتمكيناً له</b> للقيام بأعمال معينة يستفيد منها، وتلتصق بالإنسان <b>بصفته فرداً</b>.', 'الدرع معناه حماية، والسهم معناه تمكين.'],
      ['<b>الجانب الأول، المتصل بالبدن:</b> الأمن، والسلامة البدنية، وحرية الانتقال.', 'جسمك: آمن، سليم، وبيتحرك.'],
      ['<b>الجانب النفسي:</b> حرية الفكر والتعبير، وحرية الحياة الخاصة، وحرية الاعتقاد، وحماية الشرف والسمعة والاعتبار، والحق في الاسم.', 'دماغك وكرامتك: خمس حاجات، كلهم جم في الامتحانات.'],
      ['<b>أسماؤها الأخرى:</b> الحقوق الشخصية، والحقوق الملازمة للشخصية واللصيقة بها. والامتحان يسميها أيضاً <b>الحقوق الفردية</b>.', 'كلهم اسم لمجموعة واحدة، فمتتلخبطش من الاختيارات.'],
      ['تثبت للأفراد <b>دون تفرقة</b> فيما بينهم لاعتبارات الجنس أو الدين أو المكانة الاجتماعية.', 'التلات أسباب مشطوبين: ولا واحد فيهم يشيل منك حق.']
    ];
    const [i, ctl] = useSteps(steps.length, 4200), h = i === 2, b = i === 1, K = 'var(--fig-s)', N = 'var(--paper)';
    const side = [
      html`<${Bx} t="حماية وتمكين" cls="on">القانون يحمي الفرد، ويمكّنه من أعمال يستفيد منها.</${Bx}>`,
      html`<ul className="hrv2-li">${['الأمن', 'السلامة البدنية', 'حرية الانتقال'].map(x => html`<li key=${x}>${x}</li>`)}</ul>`,
      html`<ul className="hrv2-li">${['الفكر والتعبير', 'الحياة الخاصة', 'الاعتقاد', 'الشرف والسمعة والاعتبار', 'الاسم'].map(x => html`<li key=${x}>${x}</li>`)}</ul>`,
      html`<ul className="hrv2-li hrv2-eq">${['الحقوق المدنية', '= الحقوق الشخصية', '= الملازمة للشخصية', '= الحقوق الفردية'].map(x => html`<li key=${x}>${x}</li>`)}</ul>`,
      html`<div className="hrv2-g"><b>لا تفرقة بسبب:</b><${Chips} of=${['الجنس', 'الدين', 'المكانة الاجتماعية']} x=${true} /></div>`
    ][i];
    return html`<${Fg} ar=${ar} cap=${steps[i]} bar=${html`<${Bar} n=${steps.length} i=${i} ctl=${ctl} />`}>
      <div className="hrv2-body"><svg viewBox="0 0 90 190" role="img" aria-label=${b ? 'البدن مضيء' : h ? 'الرأس مضيء' : 'شخص'}>
        ${i === 0 && html`<g><path d="M45 4L84 18V92C84 132 64 158 45 170C26 158 6 132 6 92V18Z" fill="color-mix(in srgb, var(--fig-k) 12%, transparent)" stroke="var(--fig-k)" strokeWidth="2.4" /><path d="M45 188V176M39 181L45 175L51 181" className="hrv2-ln" /></g>`}
        <circle cx="45" cy="38" r="17" fill=${h ? K : N} stroke="var(--ink)" strokeWidth="2.4" />
        <path d="M27 62H63Q68 62 68 68V104H59V150H48V112H42V150H31V104H22V68Q22 62 27 62Z" fill=${b ? K : N} stroke="var(--ink)" strokeWidth="2.4" strokeLinejoin="round" />
      </svg><div>${side}</div></div></${Fg}>`;
  }

  /* ── section 2: try to take a civil right away ── */
  const TRY = [
    ['أبيعه بعقد', 'لا يجوز التصرف فيه', 'لا يجوز كمبدأ التصرف فيها على أي نحو كان وبأي حال من الأحوال', 'الكتاب واقعة منه كلمة «لا»، فمتتخضّش لو قريت «يجوز»'],
    ['يحجز عليه الدائن', 'لا يجوز الحجز عليه', 'لأنها حقوق غير جائز التعامل فيها.', 'ممكن يحجزوا على العربية، بس مش على اسمك.'],
    ['يرثه أولادي', 'لا ينتقل بالميراث', 'لا يحق للورثة أن يرثوا بدن الشخص أو حقه على شرفه واعتباره.', 'الورثة بياخدوا الفلوس والأرض، مش شرفك.'],
    ['أسكت عنه 20 سنة', 'لا يسقط بالتقادم', 'ولا بالترك وعدم الاستعمال.', 'التقادم يعني مرور الزمن. والعشرين سنة مثال من عندنا.'],
    ['يعتدي عليه غيري', 'ينشأ لي حق مالي', 'أن أطلب وقف الاعتداء مع التعويض المناسب جبراً للضرر: المادة 50 من القانون المدني، والمادة 51 للاسم.', 'دي الوحيدة اللي فيها فلوس: مش تمن الحق، ده تعويض عن الضرر.']
  ];
  function Noes({ ar }) {
    const [k, setK] = useState(-1), [seen, setSeen] = useState([]), t = TRY[k], n = seen.length;
    return html`<${Fg} ar=${ar} cap=${t ? ['<b>' + t[1] + '.</b> ' + t[2], t[3]] : ['للحقوق المدنية خمس خصائص. اختر محاولة وانظر ما يحدث للحق.', 'جرّب تضيّع الحق بأي طريقة من الخمسة.']}>
      <div className="hrv2-two">${TRY.map((x, j) => html`<button key=${j} className=${'hrv2-pb' + (seen.includes(j) ? ' hrv2-ok' : '')} style=${j === 4 ? { gridColumn: '1 / -1' } : null} aria-pressed=${String(j === k)} onClick=${() => { setK(j); if (!seen.includes(j)) setSeen(seen.concat(j)); }}>${x[0]}</button>`)}</div>
      <${Bx} t=${k < 0 ? 'حق مدني: الشرف والاعتبار' : k === 4 ? 'الحق باقٍ، ومعه تعويض' : 'الحق باقٍ لصاحبه'} cls=${k < 0 ? 'on' : 'good'}><div style=${{ minHeight: '3.2em' }}>${k < 0 ? 'هل يمكن أن يضيع من صاحبه؟' : t[1] + (k === 4 ? ' ← وقف الاعتداء + التعويض' : '')}</div></${Bx}>
      <p className="hrv2-mu">${n === 5 ? 'اكتملت الخصائص الخمس: أربع بكلمة «لا»، والخامسة تعويض.' : 'جربت ' + n + ' من 5'}</p></${Fg}>`;
  }

  /* ── section 4: who may exercise a political right (only the conditions the book gives) ── */
  const POST = [['الانتخاب', 18], ['التعيين وزيراً', 35], ['الترشح لرئاسة الجمهورية', 40]];
  function Gate({ ar }) {
    const [eg, setEg] = useState(true), [cl, setCl] = useState(true), [age, setAge] = useState(20), why = !eg ? 'ليس مواطناً' : !cl ? 'جريمة مخلة بالشرف' : null;
    const cap = !eg ? ['الحقوق السياسية <b>لا تثبت للأجانب</b>، أما الحقوق المدنية فتثبت للأفراد دون تفرقة.', 'الأجنبي متأمّن هنا، بس مالوش صوت. ده الفرق كله.']
      : !cl ? ['من القيود: <b>عدم ارتكاب جرائم مخلة بالشرف</b>.', 'الجنسية لوحدها مش كفاية، لازم سجل نظيف.']
      : ['لا تمنح الحقوق السياسية لكل المواطنين، بل يلزم <b>شرط السن</b> وشرط عدم ارتكاب جرائم مخلة بالشرف. وهنا الشروط التي ذكرها الكتاب فقط.', 'حرّك السن وشوف الأبواب بتفتح عند 18 و35 و40. دي أرقام الكتاب، والوزير في الدستور الحالي 30 ‡'];
    return html`<${Fg} ar=${ar} cap=${cap}>
      <div className="hrv2-two"><button className="hrv2-pb" aria-pressed=${String(eg)} onClick=${() => setEg(true)}>مواطن مصري</button><button className="hrv2-pb" aria-pressed=${String(!eg)} onClick=${() => setEg(false)}>أجنبي</button>
        <button className="hrv2-pb" aria-pressed=${String(cl)} onClick=${() => setCl(true)}>سجل نظيف</button><button className="hrv2-pb" aria-pressed=${String(!cl)} onClick=${() => setCl(false)}>جريمة مخلة بالشرف</button></div>
      <label className="hrv2-age"><span>السن: ${age} سنة</span><input type="range" min="15" max="45" value=${age} aria-label="السن" onChange=${e => setAge(+e.target.value)} /></label>
      <div className="hrv2-row hrv2-y"><b>الحقوق المدنية</b><b>ثابتة ✓</b></div>
      ${POST.map(([p, a]) => { const ok = !why && age >= a; return html`<div key=${p} className=${'hrv2-row ' + (ok ? 'hrv2-y' : 'hrv2-n')}><b>${p}</b><b>${ok ? 'مسموح ✓' : why || 'من ' + a + ' سنة'}</b></div>`; })}
    </${Fg}>`;
  }

  /* ── section 6: which article of the 1971 constitution? ── */
  const ART = [['حرية الرأي والتعبير', [47]], ['حرمة المسكن والحياة الخاصة', [44, 45]], ['الانتخاب والترشيح ومخاطبة السلطات العامة', [62, 63]], ['المساواة أمام القانون', [40]], ['حرية التنقل وحظر إبعاد المواطن', [50, 52]], ['حرمة الحرية الشخصية', [41]]];
  const TENS = [['الأربعينات', [40, 41, 44, 45, 47]], ['الخمسينات', [50, 52]], ['الستينات', [62, 63]]];
  function Articles({ ar }) {
    const [k, setK] = useState(0), [miss, setMiss] = useState(null), done = k >= 6, solved = ART.slice(0, k).flatMap(a => a[1]);
    const of = m => ART.find(a => a[1].includes(m))[0];
    const tap = m => { if (done || solved.includes(m)) return; if (ART[k][1].includes(m)) { setMiss(null); setK(k + 1); } else setMiss(m); };
    const last = k > 0 && ART[k - 1];
    return html`<${Fg} ar=${ar} cap=${done ? ['اكتملت مواد الباب الثالث من دستور 1971 كما في الكتاب (ص 25).', 'الأربعينات ليك إنت، والخمسينات للتنقل، والستينات للمشاركة السياسية.'] : ['ما رقم المادة في دستور 1971؟ اضغط على الرقم.', 'لو الحق ليه مادتين، اضغط على أي واحدة فيهم.']}>
      <div className="hrv2-ask" aria-live="polite" style=${{ minHeight: '3.4em', display: 'grid', placeItems: 'center' }}>${done ? 'تمت المواد كلها' : ART[k][0]}</div>
      <div className="hrv2-nums">${TENS.map(([t, ms]) => [html`<b key=${t}>${t}</b>`, html`<div key=${t + 'd'}>${ms.map(m => html`<button key=${m} className=${'hrv2-pb' + (solved.includes(m) ? ' hrv2-done' : miss === m ? ' hrv2-no' : '')} onClick=${() => tap(m)}>${m}</button>`)}</div>`])}</div>
      <p style=${{ margin: 0, minHeight: '3.2em' }}>${miss ? html`<b>لا.</b> هذه المادة عن: ${of(miss)}.` : last ? html`<b>صحيح:</b> ${last[0]}، ${last[1].length > 1 ? 'المادتان ' + last[1].join(' و') : 'المادة ' + last[1][0]}.` : ''}</p>
      ${done && html`<div><button className="fig-btn" onClick=${() => { setK(0); setMiss(null); }}>من الأول</button></div>`}
    </${Fg}>`;
  }

  /* ── section 7: the Declaration's four categories, article by article (3 to 26) ── */
  const CAT = [
    [3, 14, 'الأولى: الحريات البدنية', ['السلامة البدنية', 'حظر الرق والتعذيب', 'حرية التنقل', 'اللجوء السياسي']],
    [15, 17, 'الثانية: علاقة الإنسان مع الدولة ‡', ['الجنسية', 'حق الملكية', 'حقوق العائلة']],
    [18, 21, 'الثالثة: بعض الحريات غير الاقتصادية', ['الصحافة والمصنفات', 'حق التجمع', 'إنشاء الجمعيات']],
    [22, 26, 'الرابعة: الحقوق الاجتماعية', ['الحصول على عمل', 'المساواة في الأجر', 'الحرية النقابية ‡']]
  ];
  function Udhr({ ar }) {
    const steps = [
      ['قسم الإعلان العالمي هذه الحقوق إلى <b>4 فئات</b>، وهو <b>وثيقة دولية تجميعية</b>.', 'كل مربع مادة. هنلوّنهم فئة فئة، من 3 لحد 26.'],
      ['<b>الفئة الأولى، المواد من 3 إلى 14:</b> الحريات البدنية، وكلها تدخل ضمن <b>الحقوق المدنية</b>.', 'أكبر فئة. واللجوء «السياسي» هنا مع المدنية، خد بالك.'],
      ['<b>الفئة الثانية، المواد من 15 إلى 17 ‡:</b> الحقوق العائدة للإنسان في علاقته مع الدولة.', 'الكتاب كاتب «25 – 17»، بس الأولى خلصت عند 14 والتالتة بتبدأ من 18 ‡'],
      ['<b>الفئة الثالثة، المواد من 18 إلى 21:</b> بعض الحريات غير الاقتصادية.', 'كلام وصحافة وتجمع، مالهاش دعوة بالفلوس.'],
      ['<b>الفئة الرابعة، المواد من 22 إلى 26:</b> الحقوق الاجتماعية.', 'كلها حوالين الشغل: شغل، وأجر عادل، ونقابة.']
    ];
    const [i, ctl] = useSteps(steps.length, 4200), c = CAT[i - 1];
    return html`<${Fg} ar=${ar} cap=${steps[i]} bar=${html`<${Bar} n=${steps.length} i=${i} ctl=${ctl} />`}>
      <div className="hrv2-cells" aria-hidden="true">${Array.from({ length: 24 }, (_, j) => j + 3).map(m => html`<span key=${m} className=${c && m >= c[0] && m <= c[1] ? 'hrv2-now' : c && m < c[0] ? 'hrv2-was' : ''}>${m}</span>`)}</div>
      <div style=${{ minHeight: '7.6em', display: 'grid' }}>${c ? html`<${Bx} t=${c[2]} cls="on"><p style=${{ margin: '0 0 5px' }}>المواد من ${c[0]} إلى ${c[1]}</p><${Chips} of=${c[3]} /></${Bx}>` : html`<${Bx} t="الإعلان العالمي لحقوق الإنسان">المواد من 3 إلى 26 موزعة على أربع فئات.</${Bx}>`}</div></${Fg}>`;
  }

  /* ── section 9: refrain or act ── */
  function Gens({ ar }) {
    const steps = [
      ['<b>الجيل الأول:</b> الحقوق المدنية والسياسية. مباشرتها تتأثر بأي <b>عقبة أو قيد</b> يحول دونها.', 'الطريق موجود، بس فيه حاجز واقف قدامك.'],
      ['تحتاج إلى <b>الامتناع</b> عن وضع العقبات أو القيود، سواء من جانب الدولة أو من جهة أخرى.', 'شيل الحاجز وسيبني أعدي. ده كل المطلوب.'],
      ['<b>الجيل الثاني:</b> الحقوق الاقتصادية والاجتماعية والثقافية. <b>لا يكفي</b> لممارستها إصدار القواعد القانونية.', 'القانون اتكتب، بس الطريق نفسه مقطوع.'],
      ['لا بد من <b>العمل الإيجابي</b> لإشباع الحاجات الأساسية، ولذلك تلقب <b>بالإيجابية</b>.', 'لازم حد يبني الكوبري. والأمثلة على الكوبري من عندنا.'],
      ['<b>الجيل الثالث ‡:</b> حقوق التضامن الجماعية. ليست في الكتاب، وسأل عنها ميدتيرم 2026/2027.', 'الأول «متمنعنيش»، والتاني «ساعدني»، والتالت «كلنا سوا».']
    ];
    const [i, ctl] = useSteps(steps.length, 4400), one = i < 2;
    const man = x => html`<g><circle cx=${x} cy="76" r="11" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2.4" /><path d=${`M${x} 87V116M${x - 13} 98H${x + 13}M${x} 116L${x - 10} 138M${x} 116L${x + 10} 138`} fill="none" stroke="var(--ink)" strokeWidth="2.4" strokeLinecap="round" /></g>`;
    const goal = html`<g><circle cx="42" cy="108" r="29" fill="color-mix(in srgb, var(--ok) 14%, var(--paper))" stroke="var(--ok)" strokeWidth="2.4" /><text x="42" y="114" fontSize="17" fontWeight="700">الحق</text></g>`;
    const G = [['الجيل الأول', 'المدنية والسياسية', 'الامتناع عن العقبات'], ['الجيل الثاني', 'الاقتصادية والاجتماعية والثقافية', 'العمل الإيجابي'], ['الجيل الثالث ‡', 'التضامن الجماعية: التنمية، وبيئة صحية ونظيفة، والسلام', '']];
    return html`<${Fg} ar=${ar} cap=${steps[i]} bar=${html`<${Bar} n=${steps.length} i=${i} ctl=${ctl} />`}>
      ${i === 4 ? html`<div className="hrv2-g" style=${{ minHeight: '178px', alignContent: 'center' }}>${G.map((g, j) => html`<${Bx} key=${j} t=${g[0]} cls=${j === 2 ? 'on' : ''}>${g[1]}${g[2] && html`<br/><b>يحتاج إلى: ${g[2]}</b>`}</${Bx}>`)}</div>`
      : html`<svg className="hrv2-svg" viewBox="0 0 330 186" role="img" aria-label=${steps[i][0].replace(/<[^>]+>/g, '')}>
        <text x="165" y="26" fontSize="18" className="hrv2-kt">${one ? 'الجيل الأول' : 'الجيل الثاني'}</text>
        ${man(i === 1 || i === 3 ? 110 : 290)}${goal}
        ${one || i === 3 ? html`<path d="M8 142H322" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" />` : html`<path d="M8 142H92M238 142H322" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" /><path d="M92 142V178M238 142V178" stroke="var(--ink)" strokeWidth="2" />`}
        ${i === 0 && html`<g><rect x="150" y="84" width="96" height="42" rx="6" fill="color-mix(in srgb, var(--pen) 14%, var(--paper))" stroke="var(--pen)" strokeWidth="2.6" /><path d="M162 126V142M234 126V142" stroke="var(--pen)" strokeWidth="3" /><text x="198" y="111" fontSize="17" className="hrv2-rt">عقبة</text></g>`}
        ${i === 1 && html`<g><path d="M276 108H140M150 100L140 108L150 116" className="hrv2-ln" /><text x="215" y="92" fontSize="17" className="hrv2-gt">لا عقبات ولا قيود</text></g>`}
        ${i === 2 && html`<g><rect x="116" y="50" width="98" height="52" rx="5" fill="var(--paper)" stroke="var(--fig-k)" strokeWidth="2.4" /><text x="165" y="82" fontSize="17" fontWeight="700">قانون صدر</text><text x="165" y="168" fontSize="17" className="hrv2-rt">لا يكفي وحده</text></g>`}
        ${i === 3 && html`<g><path d="M92 142Q165 184 238 142" className="hrv2-ln" strokeWidth="3" /><path d="M128 142V157M165 142V163M202 142V157" className="hrv2-ln" /><text x="225" y="74" fontSize="17" className="hrv2-gt">عمل إيجابي</text><text x="225" y="100" fontSize="16">مدارس ومستشفيات</text><text x="225" y="122" fontSize="16">ومساكن</text></g>`}
      </svg>`}</${Fg}>`;
  }

  /* ── section 10: rights that sit in the "wrong" covenant ── */
  function Overlap({ ar }) {
    const steps = [
      ['وثيقتان دوليتان، وطائفتان من الحقوق. فهل الفصل بينهما قاطع؟', 'المتوقع إن كل حق يقعد في وثيقته.'],
      ['<b>المثال الأول:</b> الحقوق النقابية، وحماية الأسرة، وتقلد الوظائف العامة وردت في عهد الحقوق <b>المدنية والسياسية</b> على الرغم من طابعها الاقتصادي والاجتماعي.', 'تلات ضيوف قاعدين في وثيقة غير وثيقتهم.'],
      ['<b>المثال الثاني:</b> الحق في <b>الملكية</b> لم يرد ذكره في العهد الدولي للحقوق الاقتصادية والاجتماعية والثقافية على الرغم من طابعه الاقتصادي الغالب.', 'واحد كان المفروض يبقى هنا، بس غايب.'],
      ['<b>النتيجة:</b> الفصل بين الطائفتين <b>ليس قاطعاً</b>، فثمة تداخل لا ينكر بينهما.', 'لو السؤال مقالي: اكتب الجملة دي وبعدها المثالين.']
    ];
    const [i, ctl] = useSteps(steps.length, 4600);
    return html`<${Fg} ar=${ar} cap=${steps[i]} bar=${html`<${Bar} n=${steps.length} i=${i} ctl=${ctl} />`}>
      <${Bx} t="عهد الحقوق المدنية والسياسية" cls=${i === 1 ? 'on' : ''}><${Chips} of=${['الحق في الحياة', 'الرأي والتعبير']} />
        <div className=${pop(i >= 1)} style=${{ marginTop: '6px', display: i >= 1 ? 'block' : 'none' }}><b>+ طابعها اقتصادي واجتماعي:</b><${Chips} of=${['الحقوق النقابية', 'حماية الأسرة', 'الوظائف العامة']} /></div></${Bx}>
      <${Bx} t="عهد الحقوق الاقتصادية والاجتماعية والثقافية" cls=${i === 2 ? 'on' : ''}><${Chips} of=${['العمل', 'الضمان الاجتماعي', 'التعليم']} />
        ${i >= 2 && html`<div className=${pop(true)} style=${{ marginTop: '6px' }}><b>غائب عنه:</b><${Chips} of=${['الملكية']} x=${true} /></div>`}</${Bx}>
      ${i === 3 && html`<${Bx} t="الفصل ليس قاطعاً" cls="good">ثلاثة وردت هناك، وواحد غاب عن هنا.</${Bx}>`}</${Fg}>`;
  }

  /* ── section 11: the two covenants, part by part ── */
  const CV = [[1, 4, 22, 18, 2, 6], [1, 4, 10, 10, 6]], NM = ['الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس'];
  const TX = [['تقرير المصير والثروات', 'التزام الدول بالأحكام', 'الحق في الحياة والحقوق المدنية', 'إنشاء لجنة حقوق الإنسان', 'حظر التفسير المخل بميثاق الأمم المتحدة', 'التنفيذ والسريان'], ['تقرير المصير والثروات', 'التزام الدول بالأحكام', 'العمل والضمان والأسرة والتعليم والبحث', 'الإشراف الدولي على التطبيق', 'مسألة التصديق']];
  const rng = (d, p) => { const a = CV[d].slice(0, p).reduce((x, y) => x + y, 0) + 1, b = a + CV[d][p] - 1; return a === b ? 'المادة ' + a : b === a + 1 ? a + ' و' + b : 'من ' + a + ' إلى ' + b; };
  function Covenants({ ar }) {
    const steps = [
      ['ميثاق الحقوق المدنية والسياسية: ديباجة و<b>53 مادة في 6 أجزاء</b>. وميثاق الحقوق الاقتصادية والاجتماعية والثقافية: ديباجة و<b>31 مادة في 5 أجزاء</b>.', 'الرقمين الكبار مع بعض، والصغيرين مع بعض. وطول القطعة هو عدد موادها.'],
      ['<b>الجزء الأول</b> متشابه: حق الشعوب في تقرير مصيرها والتصرف الحر في ثرواتها ومواردها الطبيعية.', 'مادة واحدة بنفس الموضوع في الاتنين.'],
      ['<b>الجزء الثاني</b> على النهج نفسه: مدى التزام الدول بأحكام الميثاق.', 'نفس الموضوع ونفس الأرقام، احفظهم مرة واحدة.'],
      ['<b>الجزء الثالث</b> هو الذي يتضمن الحقوق نفسها في الميثاقين.', 'هنا بيبدأ الفرق: الحقوق ساكنة في التالت.'],
      ['<b>الجزء الرابع:</b> لجنة تختص بالحقوق المدنية والسياسية، ويقابله الإشراف الدولي على التطبيق.', 'الاتنين متابعة: هنا لجنة، وهنا إشراف.'],
      ['<b>الجزء الخامس:</b> حظر التفسير في الأول، والتصديق في الثاني.', 'نفس رقم الجزء وموضوعين مختلفين. فخ جاهز.'],
      ['<b>الجزء السادس</b> في ميثاق الحقوق المدنية والسياسية وحده: التنفيذ والسريان.', 'التاني خلص عند الخامس.']
    ];
    const [i, ctl] = useSteps(steps.length, 4400), p = i - 1, same = p === 0 || p === 1;
    const Col = d => p < 0 ? html`<${Bx} key=${d}><b>${d ? '31 مادة' : '53 مادة'}</b><br/>${d ? '5 أجزاء' : '6 أجزاء'}</${Bx}>` : p < CV[d].length ? html`<${Bx} key=${d} cls="on"><b>الجزء ${NM[p]}</b><br/>${rng(d, p)}<br/>${TX[d][p]}</${Bx}>` : html`<${Bx} key=${d}><span className="hrv2-mu">لا يوجد جزء سادس</span></${Bx}>`;
    return html`<${Fg} ar=${ar} cap=${steps[i]} bar=${html`<${Bar} n=${steps.length} i=${i} ctl=${ctl} />`}>
      ${[0, 1].map(d => html`<div key=${d} className="hrv2-g" style=${{ gap: '3px' }}><b>${d ? 'الاقتصادية والاجتماعية والثقافية' : 'المدنية والسياسية'}</b><div className="hrv2-bar" style=${{ width: d ? 31 / 53 * 100 + '%' : '100%' }} aria-hidden="true">${CV[d].map((n, j) => html`<i key=${j} className=${j === p ? 'hrv2-now' : ''} style=${{ flex: n + ' 1 0' }}></i>`)}</div></div>`)}
      <div className="hrv2-cov" style=${{ minHeight: '8.6em' }}><b>المدنية والسياسية</b><b>الاقتصادية وأخواتها</b>${Col(0)}${Col(1)}${same && html`<div className="hrv2-same">الموضوع نفسه في الميثاقين ✓</div>`}</div></${Fg}>`;
  }

  /* ── section 12: the five basic rights, each with the sentence that defines it ── */
  const FIVE = [
    ['الحياة الكريمة', 'مستوى معيشي لائق', ['حماية صحية', 'دخل مناسب', 'سكن يشعر فيه بالآدمية'], 'حياة الإنسان مقدسة، ولكل إنسان الحق في الحياة <b>بمستوى معيشي لائق</b>.', 'صحة ودخل وسكن. دي جت في 2024/2025 و2023/2024.'],
    ['المساواة', 'وحدة الأصل الإنساني المشترك', ['لا فرق بالجنس', 'ولا باللون', 'ولا بالعقيدة'], 'المساواة إحدى أهم المبادئ التي تقوم عليها فلسفة حقوق الإنسان، وتنبع من <b>وحدة الأصل الإنساني المشترك</b>.', 'أصلنا واحد، يبقى محدش أحسن من حد.'],
    ['الحرية', 'حالة فطرية يولد عليها البشر', ['الحرية الدينية أولاً', 'ثم الفكر والاعتقاد والتعبير'], 'الحرية حق طبيعي وميادينها فسيحة، وتأتي في مقدمتها <b>الحرية الدينية</b>.', 'الفخ: لو السؤال عن حرية التعبير بالاسم، الإجابة مدنية.'],
    ['العدل', 'سيادة القانون فوق الجميع', ['القضاء بين الناس بالحق', 'حق الضعيف كحق القوي'], 'سعادة كل مجتمع مرهونة بإقامة القسط والعدل فيه، وبسط العدل منوط <b>بأمر القضاء</b>.', 'شكله سياسي، بس الامتحان بيعتبره اقتصادي.'],
    ['المشاركة السياسية', 'واجب المواطن', ['المشاركة في تسيير شئون جماعته'], 'صيانة حقوق المواطن هي صيانة لقدرة واستمرارية الوطن على <b>النماء والحياة</b>.', 'حق، ومع ذلك الكتاب عرّفه بكلمة «واجب».']
  ];
  function Five({ ar }) {
    const [i, ctl] = useSteps(5, 4600), f = FIVE[i];
    return html`<${Fg} ar=${ar} cap=${[f[3], f[4]]} bar=${html`<${Bar} n=${5} i=${i} ctl=${ctl} />`}>
      <div className="hrv2-tabs" aria-hidden="true">${['الحياة الكريمة', 'المساواة', 'الحرية', 'العدل', 'المشاركة'].map((x, j) => html`<span key=${j} className=${j === i ? 'hrv2-now' : ''}>${x}</span>`)}</div>
      <div style=${{ minHeight: '9.6em', display: 'grid' }}><${Bx} t=${(i + 1) + '. الحق في ' + f[0]} cls="on"><p style=${{ margin: '2px 0 7px', fontWeight: 700, fontSize: '1rem' }}>«${f[1]}»</p><${Chips} of=${f[2]} /></${Bx}></div></${Fg}>`;
  }

  /* ── section 13: three questions, one group ── */
  const GR = ['مدنية', 'سياسية', 'اقتصادية واجتماعية'], QS = ['هل هو لصيق بشخص الإنسان؟', 'هل هو مشاركة في الحكم؟', 'هل هو مستوى معيشة أو من الخمسة؟'];
  const IT = [
    ['اختيار الاسم', 0, 'الاسم من الجانب النفسي للحقوق المدنية.'], ['الانتخاب', 1, 'مشاركة في العمل السياسي وواجب وطني.'], ['العدل', 2, 'رابع الحقوق الخمسة الأساسية.'],
    ['حرية الانتقال', 0, 'من الجانب المتصل بالبدن.'], ['الحياة الكريمة', 2, 'أول الحقوق الخمسة الأساسية.'], ['الترشح', 1, 'الترشيح للمناصب العامة مشاركة في الحكم.'],
    ['حرية الاعتقاد', 0, 'من الجانب النفسي. وتختلف عن «حرية العقيدة وإقامة الشعائر» في الدستور.'], ['الرعاية الصحية', 2, 'من أمثلة الكتاب للحقوق الاقتصادية والاجتماعية.'], ['حرية الفكر والتعبير', 0, 'تصنيفها الصريح في الكتاب (ص 21) مدنية.'],
    ['مخاطبة السلطات', 1, 'من قائمة الحقوق السياسية.'], ['حرمة المسكن', 0, 'خصوصية، لا مستوى معيشة.'], ['السكن', 2, 'مستوى معيشة، لا خصوصية.'], ['الأمن والأمان', 0, 'من الجانب المتصل بالبدن.'], ['المساواة', 2, 'ثاني الحقوق الخمسة الأساسية.']
  ];
  function Classify({ ar }) {
    const [k, setK] = useState(0), [p, setP] = useState(null), [sc, setSc] = useState(0), done = k >= IT.length, it = IT[k], ok = !done && p === it[1];
    return html`<${Fg} ar=${ar} cap=${done ? ['الطريقة ثلاثة أسئلة بالترتيب: لصيق بالشخص، ثم مشاركة في الحكم، ثم مستوى معيشة أو من الحقوق الخمسة.', 'لو وقفت عند حق، اسأل التلات أسئلة بالترتيب وهتوصل.'] : ['من أي مجموعة هذا الحق؟ هذا هو السؤال المتكرر في النهائيات الأربعة.', 'جاوب الأول، وبعدين شوف أنهي سؤال من التلاتة وصّلك.']}>
      <div className="hrv2-ask" aria-live="polite">${done ? 'النتيجة: ' + sc + ' من ' + IT.length : it[0]}</div>
      <div className="hrv2-three">${GR.map((g, j) => html`<button key=${j} className=${'hrv2-pb' + (p != null && !done ? (j === it[1] ? ' hrv2-ok' : j === p ? ' hrv2-no' : '') : '')} disabled=${p != null || done} onClick=${() => { setP(j); if (j === it[1]) setSc(sc + 1); }}>${g}</button>`)}</div>
      <div className="hrv2-path">${QS.map((q, j) => html`<div key=${j} className=${p != null && !done && j === it[1] ? 'hrv2-now' : ''}><span>${j + 1}. ${q}</span><b>${j === 2 ? 'اقتصادية' : GR[j]}</b></div>`)}</div>
      <p style=${{ margin: 0, minHeight: '3.2em' }}>${p != null && !done ? html`<b>${ok ? 'صحيح.' : 'لا، هو من ال' + (it[1] === 2 ? 'اقتصادية والاجتماعية' : GR[it[1]]) + '.'}</b> ${it[2]}` : ''}</p>
      <div className="fig-bar" style=${{ padding: 0, border: 0 }}><span className="hrv2-mu">${done ? '' : 'الحق ' + (k + 1) + ' من ' + IT.length}</span><span className="grow"></span>${done ? html`<button className="fig-btn" onClick=${() => { setK(0); setP(null); setSc(0); }}>من الأول</button>` : html`<button className="fig-btn solid" disabled=${p == null} onClick=${() => { setP(null); setK(k + 1); }}>اللي بعده</button>`}</div></${Fg}>`;
  }
  Object.assign(window.FIGS, { 'hr-body': Body, 'hr-noes': Noes, 'hr-gate': Gate, 'hr-articles': Articles, 'hr-udhr': Udhr, 'hr-gens': Gens, 'hr-overlap': Overlap, 'hr-covenants': Covenants, 'hr-five': Five, 'hr-classify': Classify });
})();

/* ── part L3 ── */
/* ── part L3 ── */
// Human Rights visuals, Lecture 3 (the International Bill, the Declaration, the two Covenants, the conventions and the general mechanisms). Arabic only, right to left.
// Captions: the first line is the book's formal wording, the second (shown with the Arabic layer) is the short Egyptian explanation. Everything comes from the lecture's notes; our own examples say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, pop } = window.FIGKIT;
  const CSS = `
.hrv3-f{ direction:rtl; text-align:right; font-family:"IBM Plex Sans Arabic", "Noto Sans Arabic", "Segoe UI", Tahoma, sans-serif; }
.hrv3-f .fig-cap{ line-height:1.75; } .hrv3-f .fig-btn{ font-family:inherit; }
.hrv3-f .fig-stage{ padding:14px 10px 12px; }
.hrv3-w{ max-width:480px; margin:0 auto; color:var(--ink); font-size:.9rem; line-height:1.6; }
.hrv3-g{ display:grid; gap:7px; } .hrv3-two{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:8px; }
.hrv3-bx{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:6px 9px; transition:border-color .4s, background .4s, opacity .4s; }
.hrv3-bx b.hrv3-t{ display:block; color:var(--fig-k); font-size:.95rem; }
.hrv3-bx.hrv3-on{ border-color:var(--fig-k); box-shadow:0 0 0 1px var(--fig-k); }
.hrv3-bx.hrv3-bad{ border-color:var(--pen); background:color-mix(in srgb, var(--pen) 9%, var(--paper)); } .hrv3-bx.hrv3-bad b.hrv3-t{ color:var(--pen); }
.hrv3-bx.hrv3-good{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 10%, var(--paper)); } .hrv3-bx.hrv3-good b.hrv3-t{ color:var(--ok); }
.hrv3-dim{ transition:opacity .5s; } .hrv3-dim.hrv3-off{ opacity:.25; }
.hrv3-tag{ display:inline-block; border-radius:99px; padding:0 9px; font-size:.8rem; font-weight:700; border:1.4px solid var(--graphite); color:var(--ink); } .hrv3-tag.hrv3-y{ border-color:var(--ok); color:var(--ok); } .hrv3-tag.hrv3-n{ border-color:var(--pen); color:var(--pen); }
.hrv3-roof{ text-align:center; font-weight:700; color:#fff; background:var(--fig-s); border-radius:10px 10px 4px 4px; padding:7px 8px; font-size:1rem; }
.hrv3-legs{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:8px; align-items:start; }
.hrv3-legs p{ margin:0; font-size:.86rem; }
.hrv3-hang{ border-right:3px solid var(--fig-k); margin:6px 6px 0 0; padding:0 8px 0 0; display:grid; gap:5px; }
.hrv3-tl{ position:relative; display:grid; gap:5px; } .hrv3-tl > div{ display:grid; grid-template-columns:52px minmax(0,1fr); gap:9px; align-items:center; opacity:.28; transition:opacity .4s; } .hrv3-tl > div.hrv3-in{ opacity:1; }
.hrv3-tl b.hrv3-yr{ text-align:center; font-size:.95rem; border-radius:7px; padding:3px 0; background:var(--paper); border:1.5px solid var(--line); direction:ltr; } .hrv3-tl > div.hrv3-in b.hrv3-yr{ border-color:var(--fig-k); color:var(--fig-k); } .hrv3-tl > div.hrv3-cur b.hrv3-yr{ background:var(--fig-s); border-color:transparent; color:#fff; }
.hrv3-tl span{ min-width:0; } .hrv3-tl > div.hrv3-cur span{ font-weight:700; }
.hrv3-det{ min-height:5.1em; }
.hrv3-arts{ display:grid; grid-template-columns:repeat(6, minmax(0,1fr)); gap:5px; } .hrv3-arts button{ font:700 .95rem/1 inherit; font-family:inherit; min-height:37px; padding:0; border-radius:7px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; transition:background .3s; }
.hrv3-arts button.hrv3-a{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 14%, var(--paper)); } .hrv3-arts button.hrv3-b{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 14%, var(--paper)); } .hrv3-arts button.hrv3-c{ border:2.5px solid var(--pen); }
.hrv3-arts button.hrv3-lit{ background:var(--fig-s); color:#fff; border-color:transparent; }
.hrv3-key{ display:flex; flex-wrap:wrap; gap:4px 12px; font-size:.82rem; } .hrv3-key i{ display:inline-block; width:12px; height:12px; border-radius:3px; border:1.6px solid var(--line); margin-left:5px; vertical-align:-1px; } .hrv3-key i.hrv3-a{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 25%, var(--paper)); } .hrv3-key i.hrv3-b{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 25%, var(--paper)); } .hrv3-key i.hrv3-c{ border:2.5px solid var(--pen); }
.hrv3-num{ display:grid; grid-template-columns:46px minmax(0,1fr) 46px; gap:8px; align-items:center; text-align:center; } .hrv3-num button{ font:700 1.3rem/1 inherit; min-height:42px; border-radius:9px; border:1.5px solid var(--fig-k); background:var(--paper); color:var(--ink); cursor:pointer; } .hrv3-num button:disabled{ opacity:.35; cursor:default; } .hrv3-num b{ font-size:1.15rem; }
.hrv3-rep{ display:grid; grid-template-columns:62px minmax(0,1fr); gap:9px; align-items:center; } .hrv3-rep > b{ text-align:center; border:1.6px solid var(--fig-k); border-radius:99px; background:var(--paper); direction:ltr; } .hrv3-rep.hrv3-first > b{ background:var(--fig-s); color:#fff; border-color:transparent; }
.hrv3-gapy{ color:var(--graphite); font-size:.84rem; padding-right:71px; line-height:1.2; }
.hrv3-case{ font-weight:600; border:2px dashed var(--fig-k); border-radius:10px; background:var(--paper); padding:8px 10px; min-height:5.2em; display:grid; align-items:center; }
.hrv3-opts{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:6px; } .hrv3-opts.hrv3-o2{ grid-template-columns:repeat(2, minmax(0,1fr)); } .hrv3-opts.hrv3-o4{ grid-template-columns:repeat(4, minmax(0,1fr)); }
.hrv3-opts button{ font:700 .9rem/1.35 inherit; font-family:inherit; min-height:42px; padding:4px 3px; border-radius:9px; border:1.5px solid var(--fig-k); background:var(--paper); color:var(--ink); cursor:pointer; }
.hrv3-opts button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; } .hrv3-opts button.hrv3-ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hrv3-opts button.hrv3-no{ border-color:var(--pen); box-shadow:0 0 0 1.5px var(--pen); }
.hrv3-msg{ margin:0; min-height:3.3em; font-size:.88rem; }
.hrv3-foot{ display:flex; justify-content:space-between; align-items:center; gap:8px; font-size:.86rem; color:var(--graphite); }
.hrv3-seats{ display:grid; grid-template-columns:repeat(9, minmax(0,1fr)); gap:5px; } .hrv3-seats i{ aspect-ratio:1; border-radius:50% 50% 5px 5px; border:1.8px solid var(--graphite); background:var(--paper); transition:background .25s; } .hrv3-seats i.hrv3-full{ background:var(--fig-s); border-color:var(--fig-k); } .hrv3-seats i.hrv3-q{ border-color:var(--pen); border-width:2.6px; }
.hrv3-gate{ display:grid; grid-template-columns:30px minmax(0,1fr); gap:9px; align-items:center; border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:5px 9px; transition:border-color .4s, opacity .4s; } .hrv3-gate > i{ width:26px; height:26px; border-radius:50%; font:700 .95rem/26px var(--body); text-align:center; background:var(--line); color:var(--ink); } .hrv3-gate.hrv3-pass{ border-color:var(--ok); } .hrv3-gate.hrv3-pass > i{ background:var(--ok); color:var(--paper); } .hrv3-gate.hrv3-stop{ border-color:var(--pen); } .hrv3-gate.hrv3-stop > i{ background:var(--pen); color:var(--paper); } .hrv3-gate.hrv3-idle{ opacity:.4; }
.hrv3-ab{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:6px; } .hrv3-ab span{ text-align:center; border:1.4px solid var(--line); border-radius:8px; padding:3px 4px; font-size:.8rem; } .hrv3-ab b{ display:block; font-size:1rem; color:var(--fig-k); direction:ltr; }
.hrv3-mu{ color:var(--graphite); font-size:.84rem; margin:0; }
@media (prefers-reduced-motion: reduce){ .hrv3-bx, .hrv3-dim, .hrv3-gate, .hrv3-tl > div, .hrv3-seats i, .hrv3-arts button{ transition:none; } }
`;
  if (!document.getElementById('hrv3-css')) { const s = document.createElement('style'); s.id = 'hrv3-css'; s.textContent = CSS; document.head.appendChild(s); }
  const T = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;
  const Bar = ({ n, i, ctl }) => html`<div className="fig-bar"><div className="fig-dots" aria-hidden="true">${Array.from({ length: n }, (_, j) => html`<i key=${j} className=${j <= i ? 'on' : ''}></i>`)}</div><span className="grow"></span>
    <button className="fig-btn" onClick=${() => ctl.go(Math.max(0, i - 1))} disabled=${i === 0} aria-label="Previous step">السابق</button>
    <button className="fig-btn solid" onClick=${() => ctl.go(Math.min(n - 1, i + 1))} disabled=${i === n - 1} aria-label="Next step">التالي</button>
    <button className="fig-btn" onClick=${ctl.replay} aria-label="من الأول" title="من الأول">↻</button></div>`;
  const Fg = ({ children, cap, ar, bar }) => html`<figure className="fig hrv3-f" dir="rtl" lang="ar"><div className="fig-stage">${children}</div>${cap && html`<${Cap} en=${cap[0]} ar=${cap[1]} showAr=${ar} />`}${bar}</figure>`;
  const Bx = ({ t, cls, children }) => html`<div className=${'hrv3-bx' + (cls ? ' hrv3-' + cls : '')}>${t && html`<b className="hrv3-t">${t}</b>`}${children}</div>`;
  const dim = on => 'hrv3-dim' + (on ? '' : ' hrv3-off');

  /* ── section 0: the International Bill is put together, piece by piece ── */
  function Bill({ ar }) {
    const steps = [
      ['أولاً: <b>الإعلان العالمي لحقوق الإنسان (1948)</b>. وهو إعلان، ليس معاهدة ولا اتفاقية.', 'أول قطعة: كلام مهم جدًا، بس مش عقد بيلزم الدول.'],
      ['ثانياً: <b>العهد الدولي للحقوق الاقتصادية والاجتماعية والثقافية (1966)</b>.', 'هنا الكلام بقى ملزم: شغل وصحة وتعليم.'],
      ['ثالثاً: <b>العهد الدولي للحقوق المدنية والسياسية (1966)</b>.', 'نفس السنة ونفس القرار، بس حقوق تانية: حياة ومحاكمة ورأي.'],
      ['رابعاً: <b>البروتوكولان الاختياريان الإضافيان</b>، وهما ملحقان بالعهد المدني والسياسي.', 'التعليقتين دول تحت المدني بس: واحد للشكاوى، وواحد لإلغاء الإعدام.'],
      ['بهذه المكونات تكتمل <b>الشرعة الدولية لحقوق الإنسان</b>.', 'عدّهم: إعلان، وعهدين، وبروتوكولين. أي وثيقة تانية بره الشرعة.']
    ];
    const [i, ctl] = useSteps(steps.length, 3600);
    return html`<${Fg} ar=${ar} cap=${steps[i]} bar=${html`<${Bar} n=${steps.length} i=${i} ctl=${ctl} />`}><div className="hrv3-w hrv3-g">
      <div className=${'hrv3-roof ' + dim(i >= 4)}>الشرعة الدولية لحقوق الإنسان</div>
      <${Bx} t="الإعلان العالمي 1948" cls=${i === 0 ? 'on' : ''}>ديباجة و30 مادة <span className="hrv3-tag hrv3-n">غير ملزم</span></${Bx}>
      <div className="hrv3-legs">
        <div className=${dim(i >= 1)}><${Bx} t="العهد الاقتصادي" cls=${i === 1 ? 'on' : ''}><p>والاجتماعي والثقافي، 1966</p><span className="hrv3-tag hrv3-y">ملزم لأطرافه</span></${Bx}></div>
        <div className=${dim(i >= 2)}><${Bx} t="العهد المدني" cls=${i === 2 ? 'on' : ''}><p>والسياسي، 1966</p><span className="hrv3-tag hrv3-y">ملزم لأطرافه</span></${Bx}>
          <div className=${'hrv3-hang ' + dim(i >= 3)}><${Bx} cls=${i === 3 ? 'on' : ''}><p><b>البروتوكول الأول:</b> رسائل الأفراد</p></${Bx}><${Bx} cls=${i === 3 ? 'on' : ''}><p><b>البروتوكول الثاني:</b> إلغاء الإعدام</p></${Bx}></div></div>
      </div>
    </div></${Fg}>`;
  }

  /* ── section 2: the dates in order ── */
  const DATES = [
    ['1919', 'منظمة العمل الدولية', 'أدى عهد <b>عصبة الأمم</b> إلى أمور منها إنشاء منظمة العمل الدولية.', 'قبل الأمم المتحدة أصلًا. دي أيام عصبة الأمم.'],
    ['1945', 'ميثاق الأمم المتحدة', 'وُقّع في <b>26 يونيو 1945</b> في <b>سان فرانسيسكو</b> من طرف <b>خمسين دولة</b>.', 'الحرب خلصت والدول اتجمعت تمضي.'],
    ['1946', 'لجنة حقوق الإنسان', 'أنشأها <b>المجلس الاقتصادي والاجتماعي</b> عملاً بتوصية اللجنة التحضيرية، على النحو المنصوص عليه في <b>المادة 68</b> من الميثاق.', 'اللي أنشأ هو المجلس، مش الجمعية العامة.'],
    ['1948', 'الإعلان العالمي', 'اعتمدته الجمعية العامة في <b>10 ديسمبر 1948</b> في <b>باريس</b>: 48 صوتاً إيجابياً وامتناع 8.', 'مفيش ولا صوت «لأ»: تمانية امتنعوا بس.'],
    ['1966', 'العهدان الدوليان', 'اعتمدتهما الجمعية العامة بالقرار رقم <b>2200 (د-21)</b>.', 'العهدين طلعوا مع بعض بنفس القرار.'],
    ['1976', 'نفاذ العهدين', 'الاقتصادي في <b>3 يناير</b>، والمدني والسياسي في <b>23 مارس</b>، بعد 35 تصديقاً أو انضماماً لكل منهما.', 'عشر سنين بين الموافقة والتطبيق.']
  ];
  function Road({ ar }) {
    const [i, ctl] = useSteps(DATES.length, 3600);
    return html`<${Fg} ar=${ar} cap=${[DATES[i][2], DATES[i][3]]} bar=${html`<${Bar} n=${DATES.length} i=${i} ctl=${ctl} />`}><div className="hrv3-w hrv3-tl">
      ${DATES.map((d, j) => html`<div key=${j} className=${(j <= i ? 'hrv3-in' : '') + (j === i ? ' hrv3-cur' : '')}><b className="hrv3-yr">${d[0]}</b><span>${d[1]}</span></div>`)}
    </div></${Fg}>`;
  }

  /* ── section 3: the 30 articles as a map ── */
  const ZONES = [
    [1, 1, 'المادة 1: الكرامة والمساواة', 'يولد جميع الناس أحراراً ومتساوين في الكرامة والحقوق. والكتاب يطبعها «المادة 11» ‡', 'أول جملة في الإعلان، فطبيعي تبقى المادة 1.'],
    [2, 2, 'المادة 2: عدم التمييز', 'المساواة في التمتع بالحقوق، وحظر التمييز من أي نوع: العنصر واللون والجنس واللغة والدين والرأي وغيرها.', 'المادة دي شرط على كل اللي بعدها.'],
    [3, 3, 'المادة 3: حجر الزاوية الأول', 'لكل فرد الحق في الحياة والحرية وفي الأمان على شخصه.', 'من غير حياة وأمان مفيش أي حق تاني.'],
    [4, 21, 'المواد من 4 إلى 21', 'الحقوق المدنية والسياسية: التحرر من الاسترقاق والتعذيب، والمحاكمة العادلة، والتنقل، والجنسية، والتملك، والرأي، والمشاركة في الشئون العامة.', 'أكبر كتلة في الإعلان: 18 مادة حريات.'],
    [22, 22, 'المادة 22: حجر الزاوية الثاني', 'لكل شخص بصفته عضواً في المجتمع الحق في الضمان الاجتماعي.', 'باب بين الحريات اللي قبله والمعيشة اللي بعده.'],
    [23, 27, 'المواد من 23 إلى 27', 'الحقوق الاقتصادية والاجتماعية والثقافية: العمل، والأجر المتساوي، والراحة، ومستوى المعيشة، والتعليم، والحياة الثقافية.', 'خمس مواد بس، وكلها عن العيشة نفسها.'],
    [28, 28, 'المادة 28: النظام', 'التمتع بنظام اجتماعي ودولي يمكن من تحقيق هذه الحقوق.', 'محتاجين عالم منظم عشان الحقوق تتحقق.'],
    [29, 29, 'المادة 29', 'لا يعرضها الكتاب هنا. وموضوعها واجبات الفرد نحو الجماعة وحدود ممارسة الحقوق ‡', 'مش في كلام الكتاب، فاعرفها بس عشان الخريطة تكمل.'],
    [30, 30, 'المادة 30: لا هدم للحقوق', 'ليس في الإعلان نص يخول أية دولة أو جماعة أو فرد القيام بفعل يهدف إلى هدم الحقوق والحريات الواردة فيه.', 'محدش يستخدم الإعلان عشان يضيّع الإعلان.']
  ];
  function Decl({ ar }) {
    const [k, setK] = useState(0), z = ZONES[k], of = n => ZONES.findIndex(x => n >= x[0] && n <= x[1]);
    return html`<${Fg} ar=${ar} cap=${['اضغط على رقم أي مادة، فتضيء مجموعتها ويظهر نصها.', z[4]]}><div className="hrv3-w hrv3-g">
      <div className="hrv3-arts" role="group" aria-label="مواد الإعلان الثلاثون">${Array.from({ length: 30 }, (_, j) => { const n = j + 1, q = of(n); return html`<button key=${n} aria-pressed=${String(q === k)} aria-label=${'المادة ' + n} className=${q === k ? 'hrv3-lit' : n >= 4 && n <= 21 ? 'hrv3-a' : n >= 23 && n <= 27 ? 'hrv3-b' : n === 3 || n === 22 ? 'hrv3-c' : ''} onClick=${() => setK(q)}>${n}</button>`; })}</div>
      <div className="hrv3-key"><span><i className="hrv3-a"></i>مدنية وسياسية</span><span><i className="hrv3-b"></i>اقتصادية واجتماعية وثقافية</span><span><i className="hrv3-c"></i>حجر زاوية</span></div>
      <${Bx} t=${z[2]} cls="on"><div style=${{ minHeight: '6.6em' }}>${z[3]}</div></${Bx}>
    </div></${Fg}>`;
  }

  /* ── section 6: when is each report due? ── */
  function Reports({ ar }) {
    const [y, setY] = useState(2000), rows = [y + 2, y + 7, y + 12, y + 17];
    const NM = ['التقرير الأولي', 'التقرير التالي', 'التقرير الذي يليه', 'وهكذا'];
    return html`<${Fg} ar=${ar} cap=${['المادة 16: تقرير أولي في غضون <b>سنتين</b> من التصديق أو الانضمام، ثم تقارير على مراحل من <b>5 سنوات</b>. (سنة التصديق هنا مثال من عندنا)', 'غيّر سنة التصديق وشوف المواعيد بتتحرك معاها. احفظ: سنتين، وبعدها خمسة خمسة.']}><div className="hrv3-w hrv3-g">
      <div className="hrv3-num"><button onClick=${() => setY(y - 1)} disabled=${y <= 1976} aria-label="سنة أقل">−</button><span>صدّقت الدولة سنة<br/><b>${y}</b></span><button onClick=${() => setY(y + 1)} disabled=${y >= 2026} aria-label="سنة أكثر">+</button></div>
      <div className="hrv3-gapy">▼ خلال سنتين</div>
      ${rows.map((r, j) => html`<div key=${j} style=${{ display: 'grid', gap: '6px' }}><div className=${'hrv3-rep' + (j === 0 ? ' hrv3-first' : '')}><b>${r}</b><span>${NM[j]}${j === 0 ? ' (كحد أقصى)' : ''}</span></div>${j < 3 && html`<div className="hrv3-gapy">▼ 5 سنوات</div>`}</div>`)}
      <${Bx} t="ماذا يكتب في التقرير؟">التدابير التي اتخذتها الدولة، والتقدم المحرز في ضمان احترام الحقوق.</${Bx}>
    </div></${Fg}>`;
  }

  /* ── section 8: a case, and the article of the civil covenant it breaks ── */
  const CASES = [
    ['صدر قانون جديد، وعوقب به شخص على فعل ارتكبه قبل صدور القانون.', 15, [12, 15, 19], 'حظر تطبيق التشريع الجنائي بأثر رجعي.', 'القانون بيبص لقدام، مش لورا.'],
    ['تعرض محتجز لمعاملة قاسية مهينة بالكرامة.', 7, [6, 7, 14], 'لا يجوز إخضاع أحد للتعذيب أو لعقوبة أو معاملة قاسية أو لا إنسانية أو مهينة بالكرامة.', 'سبعة: محدش يتعذب. ستة قبلها: الحياة.'],
    ['منع مواطن تعسفاً من الدخول إلى بلاده.', 12, [12, 21, 25], 'حرية الانتقال والإقامة، ومغادرة أي قطر، وعدم الحرمان تعسفاً من الدخول إلى بلاده.', 'تتنقل، وتسافر، وترجع بلدك.'],
    ['حوكم شخص أمام محكمة غير مستقلة وغير محايدة.', 14, [14, 15, 23], 'المساواة أمام القضاء، ومحاكمة عادلة وعلنية بواسطة محكمة مختصة ومستقلة وحيادية.', 'أي حاجة جوه المحكمة يبقى فكّر في 14.'],
    ['منع شخص من نقل فكرة مطبوعة إلى غيره.', 19, [7, 19, 27], 'حرية التعبير: البحث عن المعلومات أو الأفكار واستلامها ونقلها بأية وسيلة.', 'مش الكلام بس: كتابة وطباعة وفن كمان.'],
    ['منعت أقلية لغوية من حقوقها.', 27, [1, 24, 27], 'حقوق الأقليات الإثنية أو الدينية أو اللغوية.', 'الأقليات في آخر القايمة: 27.'],
    ['حرم مواطن من أن ينتخب في انتخابات دورية.', 25, [21, 23, 25], 'المشاركة في إدارة الشئون العامة، وأن يَنتخب ويُنتخب في انتخابات حرة ونزيهة ودورية.', 'صندوق الانتخاب رقمه 25.'],
    ['منع شعب من التصرف بحرية في ثرواته وموارده الطبيعية.', 1, [1, 6, 12], 'حق تقرير المصير، ومنه التصرف بحرية في الثروات والموارد الطبيعية.', 'لو صاحب الحق «شعب» مش فرد، غالبًا المادة 1.']
  ];
  function CaseGame({ ar }) {
    const [k, setK] = useState(0), [got, setGot] = useState(null), c = CASES[k], ok = got === c[1];
    return html`<${Fg} ar=${ar} cap=${got == null ? ['اقرأ الواقعة، واختر المادة التي خالفتها من <b>العهد المدني والسياسي</b>. (الوقائع أمثلة من عندنا)', 'دوّر على الكلمة المفتاح في الواقعة قبل ما تختار.'] : ['<b>المادة ' + c[1] + ':</b> ' + c[3], c[4]]}><div className="hrv3-w hrv3-g">
      <div className="hrv3-case" aria-live="polite">${c[0]}</div>
      <div className="hrv3-opts">${c[2].map(n => html`<button key=${k + '-' + n} className=${got == null ? '' : n === c[1] ? 'hrv3-ok' : n === got ? 'hrv3-no' : ''} onClick=${() => setGot(n)}>المادة ${n}</button>`)}</div>
      <p className="hrv3-msg" style=${{ minHeight: '1.7em' }}>${got == null ? '' : ok ? html`<b>صحيح.</b> النص تحت.` : html`<b>ليست هي.</b> الصحيح المادة ${c[1]}.`}</p>
      <div className="hrv3-foot"><span>الواقعة ${k + 1} من ${CASES.length}</span><button className="fig-btn solid" onClick=${() => { setK((k + 1) % CASES.length); setGot(null); }}>${k === CASES.length - 1 ? 'من الأول' : 'واقعة أخرى'}</button></div>
    </div></${Fg}>`;
  }

  /* ── section 9: 18 seats, a quorum of 12 ── */
  function Quorum({ ar }) {
    const [n, setN] = useState(11), ok = n >= 12, maj = Math.floor(n / 2) + 1;
    return html`<${Fg} ar=${ar} cap=${ok ? ['النصاب القانوني <b>12 عضواً أي ثلثا الأعضاء</b>، وتكون القرارات بأغلبية أصوات <b>الحاضرين</b>.', 'النصاب تلتين الـ 18، لكن القرار بيتحسب على اللي حضر بس.'] : ['لا يصح الاجتماع قبل اكتمال النصاب: <b>12 عضواً</b> من 18.', 'المقعد اللي بإطار أحمر هو رقم 12. لازم يتملي.']}><div className="hrv3-w hrv3-g">
      <div className="hrv3-seats" aria-hidden="true">${Array.from({ length: 18 }, (_, j) => html`<i key=${j} className=${(j < n ? 'hrv3-full' : '') + (j === 11 ? ' hrv3-q' : '')}></i>`)}</div>
      <div className="hrv3-num"><button onClick=${() => setN(n - 1)} disabled=${n <= 1} aria-label="عضو أقل">−</button><span>الحاضرون<br/><b>${n} من 18</b></span><button onClick=${() => setN(n + 1)} disabled=${n >= 18} aria-label="عضو أكثر">+</button></div>
      <${Bx} t=${ok ? 'اكتمل النصاب' : 'لم يكتمل النصاب'} cls=${ok ? 'good' : 'bad'}>${ok ? 'يصدر القرار بأغلبية الحاضرين: ' + maj + ' أصوات على الأقل من ' + n + '.' : 'ينقص ' + (12 - n === 1 ? 'عضو واحد' : 12 - n === 2 ? 'عضوان' : (12 - n) + (12 - n > 10 ? ' عضواً' : ' أعضاء')) + '.'}</${Bx}>
      <${Bx}><b>شروط العضو:</b> من مواطني الدول الأطراف، واحد فقط من كل دولة، ويعمل بصفته الشخصية. المدة أربع سنوات.</${Bx}>
    </div></${Fg}>`;
  }

  /* ── section 9: does the individual's letter reach the committee? ── */
  const GATES = ['الدولة طرف في البروتوكول الاختياري الأول', 'استنفد جميع وسائل الإنصاف المحلية المتاحة', 'قدم رسالة كتابية'];
  const LET = [
    ['الأول', -1, 'تصل الرسالة، وتنظر فيها <b>اللجنة المعنية بحقوق الإنسان</b>.', 'عدّى التلات بوابات بالترتيب.'],
    ['الثاني', 0, 'الدولة لم تنضم إلى <b>البروتوكول</b>، فلم تعترف باختصاص اللجنة بنظر رسائل الأفراد (المادة 1).', 'العهد لوحده مش كفاية: لازم البروتوكول كمان.'],
    ['الثالث', 1, 'لم يلجأ إلى الوسائل <b>المحلية</b> المتاحة أولاً (المادة 2).', 'خلّص طريق بلدك الأول، وبعدين اطلع لبره.'],
    ['الرابع', 2, 'اشتكى شفاهة، والمطلوب <b>رسالة كتابية</b> (المادة 2).', 'الكلام مبيتقدمش. اكتبه.']
  ];
  function Letter({ ar }) {
    const [k, setK] = useState(0), l = LET[k], stop = l[1];
    return html`<${Fg} ar=${ar} cap=${[l[2], l[3]]}><div className="hrv3-w hrv3-g">
      <p className="hrv3-mu">أربعة أفراد يدعون أنهم ضحايا انتهاك (أمثلة من عندنا). اختر واحداً:</p>
      <div className="hrv3-opts hrv3-o4">${LET.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x[0]}</button>`)}</div>
      ${GATES.map((g, j) => { const st = stop === -1 || j < stop ? 'pass' : j === stop ? 'stop' : 'idle'; return html`<div key=${j} className=${'hrv3-gate hrv3-' + st}><i>${st === 'pass' ? '✓' : st === 'stop' ? '×' : j + 1}</i><span>${g}</span></div>`; })}
      <${Bx} t=${stop === -1 ? 'وصلت إلى اللجنة' : 'توقفت الرسالة'} cls=${stop === -1 ? 'good' : 'bad'}>${stop === -1 ? 'تستلمها اللجنة وتنظر فيها.' : 'عند الشرط رقم ' + (stop + 1) + '.'}</${Bx}>
    </div></${Fg}>`;
  }

  /* ── section 10: the seven conventions, their committees and protocols ── */
  const CONV = [
    ['1965', 'التمييز العنصري', 'الاتفاقية الدولية للقضاء على جميع أشكال التمييز العنصري', '21 ديسمبر 1965', 'ICERD', 'CERD', [], 'الأقدم في السبعة: قبل العهدين بسنة.'],
    ['1966', 'المدني والسياسي', 'العهد الدولي الخاص بالحقوق المدنية والسياسية', '16 ديسمبر 1966', 'ICCPR', 'HRC', ['الأول: رسائل الأفراد، 16 ديسمبر 1966', 'الثاني: إلغاء عقوبة الإعدام، 15 ديسمبر 1989'], 'الوحيد هنا اللي هيئته اسمها HRC، وبتتابع البروتوكولين كمان.'],
    ['1966', 'الاقتصادي', 'العهد الدولي الخاص بالحقوق الاقتصادية والاجتماعية والثقافية', '16 ديسمبر 1966', 'ICESCR', 'CESCR', [], 'نفس يوم المدني. شيل حرف <bdi dir="ltr">I</bdi> من أول اسم الاتفاقية تاخد اسم الهيئة.'],
    ['1979', 'المرأة', 'اتفاقية القضاء على جميع أشكال التمييز ضد المرأة', '18 ديسمبر 1979', 'CEDAW', 'CEDAW', ['البروتوكول الاختياري، 10 ديسمبر 1999 (تاريخ فتحه للتوقيع ‡)'], 'نفس الاختصار للاتفاقية وللهيئة.'],
    ['1984', 'التعذيب', 'اتفاقية مناهضة التعذيب وغيره من ضروب المعاملة أو العقوبة القاسية أو اللاإنسانية أو المهينة', '10 ديسمبر 1984', 'CAT', 'CAT', ['البروتوكول الاختياري، 18 ديسمبر 2002'], 'نفس الاختصار برضه للاتفاقية وللهيئة.'],
    ['1989', 'الطفل', 'اتفاقية حقوق الطفل', '20 نوفمبر 1989', 'CRC', 'CRC', ['اشتراك الأطفال في النزاع المسلح، 25 مايو 2000', 'بيع الأطفال وبغاء الأطفال واستغلالهم في المواد الإباحية، 25 مايو 2000'], 'البروتوكولين طلعوا في نفس اليوم.'],
    ['1990', 'العمال المهاجرون', 'الاتفاقية الدولية لحماية حقوق جميع العمال المهاجرين وأفراد أسرهم', '18 ديسمبر 1990', 'ICRMW', 'CMW', [], 'آخر واحدة في السبعة. الهيئة CMW من غير حرف <bdi dir="ltr">R</bdi>.']
  ];
  function Treaties({ ar }) {
    const [k, setK] = useState(0), c = CONV[k];
    return html`<${Fg} ar=${ar} cap=${['سبع اتفاقيات دولية رئيسية، أسست كل منها لجنة خبراء لمتابعة تنفيذ بنودها. اختر واحدة.', c[7].replace(/(HRC|CMW)/g, '<bdi dir="ltr">$1</bdi>')]}><div className="hrv3-w hrv3-g">
      <div className="hrv3-opts hrv3-o2" role="group" aria-label="الاتفاقيات السبع">${CONV.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} style=${{ minHeight: '34px', padding: '2px 3px', gridColumn: j === 6 ? '1 / -1' : 'auto' }} onClick=${() => setK(j)}>${x[1]} ${x[0]}</button>`)}</div>
      <${Bx} t=${c[2]} cls="on"><div style=${{ minHeight: '10.6em' }}><p className="hrv3-mu" style=${{ marginBottom: '4px' }}>${c[3]}</p>
        <div className="hrv3-ab"><span>الاتفاقية<b>${c[4]}</b></span><span>هيئة المتابعة<b>${c[5]}</b></span></div>
        <div style=${{ marginTop: '5px', fontSize: '.86rem' }}>${c[6].length ? html`<b>${c[6].length === 2 ? 'بروتوكولان:' : 'بروتوكول:'}</b>${c[6].map((p, j) => html`<div key=${j}>${c[6].length === 2 ? (j + 1) + '. ' : ''}${p}</div>`)}` : 'لا يذكر جدول الكتاب بروتوكولاً لها.'}</div></div></${Bx}>
    </div></${Fg}>`;
  }

  /* ── section 11: the first word tells you whether the document binds ── */
  const DOCS = [
    ['إعلان', 'بشأن حقوق المعوقين', 0], ['اتفاقية', 'السخرة 1930 (رقم 29)', 1], ['مبادئ', 'الأمم المتحدة المتعلقة بكبار السن', 0], ['بروتوكول', 'منع الاتجار بالأشخاص وقمعه والمعاقبة عليه', 1],
    ['العهد', 'الدولي للحقوق المدنية والسياسية', 1], ['القواعد', 'النموذجية الدنيا لمعاملة السجناء', 0], ['توصية', 'بشأن الرضا بالزواج والحد الأدنى لسن الزواج', 0], ['اتفاقية', 'المساواة في الأجور 1951 (رقم 100)', 1]
  ];
  function Binding({ ar }) {
    const [k, setK] = useState(0), [got, setGot] = useState(null), d = DOCS[k], ok = got === d[2];
    return html`<${Fg} ar=${ar} cap=${got == null ? ['هل هذه الوثيقة <b>ملزمة قانوناً</b>؟ انظر إلى الكلمة الأولى من اسمها.', 'الكلمة الملونة هي اللي بتحكم. متقراش الباقي.'] : d[2] ? ['<b>ملزمة</b> للدول التي تصدق عليها أو تنضم إليها.', 'فيها تصديق أو انضمام، يبقى فيها التزام.'] : ['<b>غير ملزمة</b> قانوناً، لكن لها قوة معنوية لا يمكن إنكارها، وتوفر توجيهات عملية للدول.', 'مش بتلزم، بس ده مش معناه إنها ملهاش قيمة.']}><div className="hrv3-w hrv3-g">
      <div className="hrv3-case" aria-live="polite" style=${{ minHeight: '4em', textAlign: 'center' }}><span><b style=${{ color: 'var(--fig-k)', fontSize: '1.2rem' }}>${d[0]}</b> ${d[1]}</span></div>
      <div className="hrv3-opts hrv3-o2">${[[1, 'ملزمة'], [0, 'غير ملزمة']].map(([v, s]) => html`<button key=${k + '-' + v} className=${got == null ? '' : v === d[2] ? 'hrv3-ok' : v === got ? 'hrv3-no' : ''} onClick=${() => setGot(v)}>${s}</button>`)}</div>
      <p className="hrv3-msg" style=${{ minHeight: '1.7em' }}>${got == null ? '' : ok ? html`<b>صحيح.</b>` : html`<b>راجع الكلمة الأولى:</b> ${d[0]}.`}</p>
      <div className="hrv3-two"><${Bx} t="ملزم" cls=${got != null && d[2] ? 'good' : ''}>العهود، والتشريعات، والبروتوكولات، والاتفاقيات</${Bx}><${Bx} t="غير ملزم" cls=${got != null && !d[2] ? 'on' : ''}>الإعلانات، والمبادئ، والتوجيهات، والقواعد، والتوصيات</${Bx}></div>
      <div className="hrv3-foot"><span>الوثيقة ${k + 1} من ${DOCS.length}</span><button className="fig-btn solid" onClick=${() => { setK((k + 1) % DOCS.length); setGot(null); }}>${k === DOCS.length - 1 ? 'من الأول' : 'وثيقة أخرى'}</button></div>
    </div></${Fg}>`;
  }
  Object.assign(window.FIGS, { 'hr-bill': Bill, 'hr-road': Road, 'hr-decl': Decl, 'hr-reports': Reports, 'hr-cases': CaseGame, 'hr-quorum': Quorum, 'hr-letter': Letter, 'hr-treaties': Treaties, 'hr-binding': Binding });
})();

/* ── part L4 ── */
/* ── part L4 ── */
// Human Rights visuals, Lecture 4 (human rights in the Egyptian constitution). One language: every label is Arabic and every visual runs right to left.
// Captions: the first line is the book's formal wording, the second (shown with the Arabic layer) is the short Egyptian explanation. Article numbers are the book's (constitution of 1971); what is not in the book carries ‡.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, pop } = window.FIGKIT;
  const CSS = `
.hrv4-f{ direction:rtl; text-align:right; font-family:"IBM Plex Sans Arabic", "Noto Sans Arabic", "Segoe UI", Tahoma, sans-serif; }
.hrv4-f .fig-cap{ line-height:1.75; } .hrv4-f .fig-btn{ font-family:inherit; }
.hrv4-f .fig-stage{ padding:14px 10px 12px; }
.hrv4-w{ max-width:480px; margin:0 auto; color:var(--ink); font-size:.9rem; line-height:1.6; display:grid; gap:8px; }
.hrv4-svg{ display:block; width:100%; height:auto; max-width:430px !important; margin:0 auto; direction:ltr; }
.hrv4-f .hrv4-svg text{ font-family:inherit; text-anchor:middle; direction:rtl; }
.hrv4-f .hrv4-svg text.hrv4-kt{ fill:var(--fig-k); font-weight:700; } .hrv4-f .hrv4-svg text.hrv4-wt{ fill:#fff; font-weight:700; } .hrv4-f .hrv4-svg text.hrv4-rt{ fill:var(--pen); font-weight:700; }
.hrv4-nd{ fill:var(--paper); stroke:var(--fig-k); stroke-width:2; stroke-linejoin:round; stroke-linecap:round; } .hrv4-ln{ fill:none; stroke:var(--fig-k); stroke-width:2.2; stroke-linecap:round; stroke-linejoin:round; }
.hrv4-bx{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:6px 10px; transition:border-color .4s, background .4s; }
.hrv4-bx b.hrv4-t{ display:block; color:var(--fig-k); font-size:.95rem; }
.hrv4-bx.hrv4-on{ border-color:var(--fig-k); box-shadow:0 0 0 1px var(--fig-k); }
.hrv4-bx.hrv4-bad{ border-color:var(--pen); background:color-mix(in srgb, var(--pen) 9%, var(--paper)); } .hrv4-bx.hrv4-bad b.hrv4-t{ color:var(--pen); }
.hrv4-bx.hrv4-good{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 10%, var(--paper)); } .hrv4-bx.hrv4-good b.hrv4-t{ color:var(--ok); }
.hrv4-pick{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:6px; }
.hrv4-pick button, .hrv4-nums button{ font:700 .9rem/1.35 inherit; font-family:inherit; min-height:42px; padding:4px 5px; border-radius:9px; border:1.5px solid var(--fig-k); background:var(--paper); color:var(--ink); cursor:pointer; }
.hrv4-pick button[aria-pressed="true"], .hrv4-nums button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.hrv4-pick button:disabled{ opacity:.45; cursor:default; }
.hrv4-row{ display:grid; grid-template-columns:58px minmax(0,1fr); gap:8px; align-items:center; border:1.4px solid var(--line); border-radius:8px; background:var(--paper); padding:3px 5px; min-height:32px; line-height:1.4; }
.hrv4-row i{ font:700 .82rem/1.35 var(--body); font-family:inherit; border-radius:6px; text-align:center; background:var(--fig-s); color:#fff; padding:3px 2px; } .hrv4-row i.hrv4-no{ background:none; color:var(--graphite); border:1.3px dashed var(--graphite); }
.hrv4-hd{ display:flex; justify-content:space-between; gap:8px; align-items:baseline; font-weight:700; border-bottom:2px solid var(--fig-k); padding-bottom:3px; } .hrv4-hd b{ color:var(--fig-k); font-size:1rem; white-space:nowrap; }
.hrv4-rows{ display:grid; gap:4px; }
.hrv4-sch{ display:grid; grid-template-columns:repeat(4, minmax(0,1fr)); gap:4px; } .hrv4-sch span{ text-align:center; border:1.4px solid var(--line); border-radius:7px; background:var(--paper); padding:5px 1px; font-weight:700; font-size:.84rem; line-height:1.4; min-height:34px; transition:background .4s, border-color .4s; }
.hrv4-sch span.hrv4-hi{ background:var(--fig-s); color:#fff; border-color:transparent; } .hrv4-sch span.hrv4-fr{ background:color-mix(in srgb, var(--ok) 18%, var(--paper)); border-color:var(--ok); } .hrv4-sch span.hrv4-nx{ border:1.6px dashed var(--fig-k); color:var(--fig-k); }
.hrv4-dim{ transition:opacity .5s; } .hrv4-dim.hrv4-off{ opacity:.28; }
.hrv4-mu{ color:var(--graphite); font-size:.84rem; margin:0; }
.hrv4-ck{ display:grid; gap:4px; } .hrv4-ck > div{ display:grid; grid-template-columns:22px minmax(0,1fr); gap:7px; align-items:start; } .hrv4-ck svg{ width:20px; height:20px; margin-top:2px; }
.hrv4-f .hrv4-sch svg.hrv4-lk{ display:block; width:20px !important; height:22px !important; margin:0 auto 2px; }
.hrv4-dn{ text-align:center; color:var(--fig-k); font-size:1rem; line-height:1; margin:0; }
.hrv4-two{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:7px; }
.hrv4-ph{ text-align:center; font-weight:700; font-size:1.02rem; border:2px dashed var(--fig-k); border-radius:10px; background:var(--paper); padding:10px 8px; min-height:66px; display:grid; place-items:center; line-height:1.5; }
.hrv4-prog{ display:flex; gap:3px; } .hrv4-prog i{ flex:1; height:6px; border-radius:3px; background:var(--faint); } .hrv4-prog i.hrv4-y{ background:var(--ok); } .hrv4-prog i.hrv4-n{ background:var(--pen); }
.hrv4-nums{ display:grid; grid-template-columns:repeat(6, minmax(0,1fr)); gap:5px; } .hrv4-nums button{ min-height:38px; padding:2px; font-size:.95rem; }
.hrv4-big{ display:grid; grid-template-columns:minmax(0,1fr) 34px minmax(0,1fr); align-items:center; text-align:center; } .hrv4-big b{ display:block; font-size:1.9rem; line-height:1.35; color:var(--fig-k); white-space:nowrap; } .hrv4-big span{ font-size:.84rem; color:var(--graphite); }
@media (prefers-reduced-motion: reduce){ .hrv4-bx, .hrv4-dim, .hrv4-sch span{ transition:none; } }
`;
  if (!document.getElementById('hrv4-css')) { const s = document.createElement('style'); s.id = 'hrv4-css'; s.textContent = CSS; document.head.appendChild(s); }
  const T = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;
  // right-to-left step bar (the aria-labels stay the ones the site and the tests know)
  const Bar = ({ n, i, ctl }) => html`<div className="fig-bar"><div className="fig-dots" aria-hidden="true">${Array.from({ length: n }, (_, j) => html`<i key=${j} className=${j <= i ? 'on' : ''}></i>`)}</div><span className="grow"></span>
    <button className="fig-btn" onClick=${() => ctl.go(Math.max(0, i - 1))} disabled=${i === 0} aria-label="Previous step">السابق</button>
    <button className="fig-btn solid" onClick=${() => ctl.go(Math.min(n - 1, i + 1))} disabled=${i === n - 1} aria-label="Next step">التالي</button>
    <button className="fig-btn" onClick=${ctl.replay} aria-label="من الأول" title="من الأول">↻</button></div>`;
  const Fg = ({ children, cap, ar, bar }) => html`<figure className="fig hrv4-f" dir="rtl" lang="ar"><div className="fig-stage">${children}</div>${cap && html`<${Cap} en=${cap[0]} ar=${cap[1]} showAr=${ar} />`}${bar}</figure>`;
  const Bx = ({ t, cls, children }) => html`<div className=${'hrv4-bx' + (cls ? ' hrv4-' + cls : '')}>${t && html`<b className="hrv4-t">${t}</b>`}${children}</div>`;
  const dim = on => 'hrv4-dim' + (on ? '' : ' hrv4-off');
  const Mark = ({ ok }) => html`<svg viewBox="0 0 20 20" role="img" aria-label=${ok ? 'متحقق' : 'غير متحقق'}><circle cx="10" cy="10" r="9" fill=${ok ? 'var(--ok)' : 'var(--pen)'} /><path d=${ok ? 'M5.5 10.5l3 3 6-7' : 'M6.5 6.5l7 7M13.5 6.5l-7 7'} fill="none" stroke="var(--paper)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>`;
  const Checks = ({ items }) => html`<div className="hrv4-ck">${items.map((x, i) => html`<div key=${i}><${Mark} ok=${x[1]} />${T(x[0])}</div>`)}</div>`;

  /* ── section 0: twenty principles in three parts of the constitution ── */
  const BAB = [
    ['الباب الأول: الدولة', [['م 3', 'الشعب مصدر السلطات'], ['م 5', 'الحرية السياسية'], ['م 6', 'الحق في الجنسية']]],
    ['الباب الثاني: المقومات الأساسية للمجتمع', [['م 8', 'تكافؤ الفرص'], ['م 9، 10', 'حماية الأسرة والأمومة والطفولة'], ['م 11', 'المساواة بين الرجل والمرأة'], ['م 13', 'العمل ومنع السخرة'], ['م 14', 'تولي الوظائف العامة'], ['م 16، 17', 'الخدمات والتأمين الاجتماعي'], ['م 18، 20', 'التعليم المجاني'], ['م 23، 25', 'عدالة توزيع الدخل القومي'], ['م 34، 36', 'صون الملكية الخاصة']]],
    ['الباب الثالث: الحريات والحقوق والواجبات العامة', [['م 40', 'المساواة وعدم التمييز'], ['م 41', 'الحرية الشخصية'], ['بلا رقم', 'معاملة من تقيد حريته'], ['م 43', 'منع التجارب بغير رضا'], ['م 44، 45', 'حرمة المساكن والحياة الخاصة'], ['م 46', 'حرية العقيدة والشعائر'], ['م 47، 48', 'حرية الرأي والإعلام والنشر'], ['بلا رقم', 'حرية البحث العلمي والإبداع']]]
  ];
  function Twenty({ ar }) {
    const steps = [
      ['<b>الباب الأول</b> يتناول ما يتصل <b>بالدولة</b>، وفيه <b>ثلاثة</b> مبادئ.', 'سلطة، وأحزاب، وجنسية. أسهل باب.'],
      ['<b>الباب الثاني</b> «المقومات الأساسية للمجتمع»، وفيه <b>تسعة</b> مبادئ، وإن وصل ترقيم الكتاب إلى 10 لأنه بدأ من 2.', 'ده أطول باب: كله عن المجتمع. فرصة وأسرة وشغل وتعليم وفلوس.'],
      ['<b>الباب الثالث</b> «الحريات والحقوق والواجبات العامة»، وفيه <b>ثمانية</b> مبادئ. ومبدآن لم يذكر لهما الكتاب رقم مادة: هما 42 و49 ‡', 'أي مبدأ فيه «حرية» أو «حرمة» غالبًا هنا.'],
      ['المجموع: <b>⁦3 + 9 + 8 = 20⁩</b> مبدأ. والأرقام من دستور 1971 ‡', 'لو المقالي جه، اكتب التلات عناوين الأول وبعدين املا تحتهم.']
    ];
    const [i, ctl] = useSteps(steps.length, 5200), b = BAB[Math.min(i, 2)];
    return html`<${Fg} ar=${ar} cap=${steps[i]} bar=${html`<${Bar} n=${steps.length} i=${i} ctl=${ctl} />`}><div className="hrv4-w">
      ${i < 3 ? html`<div className="hrv4-hd"><span>${b[0]}</span><b>${b[1].length} مبادئ</b></div>
        <div className="hrv4-rows">${b[1].map((r, j) => html`<div key=${i + '-' + j} className=${'hrv4-row ' + pop(true)}><i className=${r[0] === 'بلا رقم' ? 'hrv4-no' : ''}>${r[0]}</i><span>${r[1]}</span></div>`)}</div>`
      : html`<div className="hrv4-rows">${BAB.map((x, j) => html`<${Bx} key=${j} t=${x[0]} cls="on"><div style=${{ display: 'flex', gap: '4px', margin: '4px 0 2px' }}>${x[1].map((_, q) => html`<span key=${q} style=${{ width: '18px', height: '18px', borderRadius: '4px', background: 'var(--fig-s)' }}></span>`)}</div>${x[1].length} مبادئ</${Bx}>`)}</div>
        <${Bx} cls="good"><b className="hrv4-t" style=${{ textAlign: 'center' }}>المجموع: عشرون مبدأ</b></${Bx}>`}
    </div></${Fg}>`;
  }

  /* ── section 4: compulsory (18) is not the same as free (20) ── */
  const STG = ['ابتدائي', 'إعدادي', 'ثانوي', 'جامعي'];
  function School({ ar }) {
    const steps = [
      ['<b>المادة 18:</b> «التعليم حق تكفله الدولة وهو <b>إلزامي بالمرحلة الابتدائية</b>».', 'إلزامي يعني لازم تتعلم. وده للابتدائي بس.'],
      ['وتكمل المادة 18: «وتعمل الدولة على <b>مد الإلزام لمراحل أخرى</b>».', 'يعني الابتدائي بداية، والنية نكمّل بعده.'],
      ['<b>المادة 20:</b> «التعليم في مؤسسات الدولة التعليمية <b>مجاني في مراحله المختلفة</b>».', 'مجاني يعني من غير فلوس، وده لكل المراحل، مش الابتدائي لوحده.'],
      ['<b>الدستور الحالي (م 19) ‡:</b> صار الإلزام حتى <b>نهاية المرحلة الثانوية أو ما يعادلها</b>، مع بقاء المجانية ‡', 'الإلزام طال لحد الثانوي. ده للميدتيرم، والنهائي ماشي على 18 و20 ‡']
    ];
    const [i, ctl] = useSteps(steps.length, 4400), must = i === 3 ? 3 : 1;
    return html`<${Fg} ar=${ar} cap=${steps[i]} bar=${html`<${Bar} n=${steps.length} i=${i} ctl=${ctl} />`}><div className="hrv4-w">
      <${Bx} t=${i === 3 ? 'إلزامي: المادة 19 الحالية ‡' : 'إلزامي: المادة 18'} cls=${i !== 2 ? 'on' : ''}><p className="hrv4-mu">لازم تتعلم</p>
        <div className="hrv4-sch">${STG.map((s, j) => html`<span key=${j} className=${j < must ? 'hrv4-hi' : i === 1 ? 'hrv4-nx' : ''}>${s}</span>`)}</div></${Bx}>
      <div className=${dim(i >= 2)}><${Bx} t=${i === 3 ? 'مجاني: المادة 19 الحالية ‡' : 'مجاني: المادة 20'} cls=${i === 2 ? 'on' : ''}><p className="hrv4-mu">من غير مقابل، في مؤسسات الدولة</p>
        <div className="hrv4-sch">${STG.map((s, j) => html`<span key=${j} className=${i >= 2 ? 'hrv4-fr' : ''}>${s}</span>`)}</div></${Bx}></div>
      <p className="hrv4-mu">تقسيم المراحل الأربع للتوضيح ‡</p>
    </div></${Fg}>`;
  }

  /* ── section 5: what may the state do to private property? ── */
  const ACT = [
    ['نزع الملكية', 34, 'يجوز بشرطين', 1, [['للمنفعة العامة', 1], ['بمقابل تعويض عادل وفقاً للقانون', 1]], 'زي أرض تتاخد عشان طريق: منفعة عامة، وتعويض عادل.'],
    ['فرض الحراسة', 34, 'يجوز بشرطين', 1, [['في الأحوال المبينة في القانون', 1], ['وبحكم قضائي', 1]], 'حالة مكتوبة في القانون، وقاضي يحكم. الاتنين مع بعض.'],
    ['المصادرة الخاصة', 36, 'لا تجوز إلا بشرط', 1, [['حكم قضائي', 1]], 'مصادرة حاجة معينة، والمحكمة بس هي اللي تقول.'],
    ['المصادرة العامة', 36, 'محظورة', 0, [['لا يذكر النص لها استثناء، ولا حتى بحكم قضائي', 0]], 'دي الوحيدة الممنوعة خالص. وده سؤال اختياري حلو.']
  ];
  function Owner({ ar }) {
    const [k, setK] = useState(0), a = ACT[k];
    return html`<${Fg} ar=${ar} cap=${['«الملكية الخاصة مصونة» و«حق الإرث مكفول» (م 34). اختر إجراءً لترى حكمه في نص الكتاب.', a[5]]}><div className="hrv4-w">
      <div className="hrv4-pick" role="group" aria-label="الإجراء">${ACT.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x[0]}</button>`)}</div>
      <svg className="hrv4-svg" viewBox="0 0 330 112" role="img" aria-label=${a[0] + ': ' + a[2]}>
        <path d="M212 50L254 18L296 50M222 46V98H286V46" className="hrv4-nd" /><rect x="245" y="70" width="18" height="28" className="hrv4-nd" /><text x="254" y="61" fontSize="15" fontWeight="700">ملكك</text>
        <rect x="16" y="34" width="86" height="50" rx="9" fill="var(--fig-s)" /><text x="59" y="65" fontSize="18" className="hrv4-wt">الدولة</text>
        ${a[3] ? html`<g key=${k} className=${pop(true)}><path d="M108 59H200M190 50L201 59L190 68" className="hrv4-ln" strokeDasharray="7 6" /><text x="154" y="46" fontSize="16" className="hrv4-kt">بشروط</text></g>`
          : html`<g key="no" className=${pop(true)}><path d="M108 59H146" className="hrv4-ln" /><path d="M156 32V86" stroke="var(--pen)" strokeWidth="7" strokeLinecap="round" /><text x="184" y="65" fontSize="17" className="hrv4-rt">ممنوع</text></g>`}
      </svg>
      <${Bx} t=${a[0] + ' (م ' + a[1] + '): ' + a[2]} cls=${a[3] ? 'good' : 'bad'}><div style=${{ minHeight: '3.4em' }}><${Checks} items=${a[4]} /></div></${Bx}>
    </div></${Fg}>`;
  }

  /* ── section 7: may this person be arrested? then the four guarantees ── */
  function Arrest({ ar }) {
    const steps = [
      ['«الحرية الشخصية <b>حق طبيعي</b> وهي <b>مصونة لا تمس</b>» (م 41). والمنع يشمل القبض والتفتيش والحبس وتقييد الحرية والمنع من التنقل.', 'الأصل إن محدش يلمسك. نشوف امتى يحصل غير كده.'],
      ['الحالة الأولى: <b>التلبس</b>، وهي التي استثناها النص: «وفيما عدا حالة التلبس».', 'اتمسك وهو بيعمل الجريمة: مش محتاجين أمر.'],
      ['الحالة الثانية: <b>أمر</b> تستلزمه ضرورة التحقيق وحماية أمن المجتمع، يصدر من <b>القاضي المختص أو النيابة العامة</b> ووفقاً لأحكام القانون.', 'مش أي حد يطلّع الأمر: قاضي مختص أو نيابة.'],
      ['وفيما عدا ذلك <b>لا يجوز القبض</b> على أحد. «ويحدد القانون مدة الحبس الاحتياطي».', 'لا تلبس ولا أمر؟ يبقى مفيش قبض. شكوى الجيران لوحدها مش كفاية.'],
      ['ومن تقيد حريته تبقى له أربعة ضمانات: <b>كرامة، ولا إيذاء، ومكان قانوني، وإهدار دليل الإكراه</b>.', 'حتى المحبوس ليه حقوق. الأربعة دول هما المبدأ التالت في الباب.']
    ];
    const [i, ctl] = useSteps(steps.length, 4600);
    return html`<${Fg} ar=${ar} cap=${steps[i]} bar=${html`<${Bar} n=${steps.length} i=${i} ctl=${ctl} />`}><div className="hrv4-w">
      ${i < 4 ? html`<${Bx} t="هل يجوز القبض على شخص؟" cls=${i === 0 ? 'on' : ''}>الأصل: الحرية مصونة لا تمس</${Bx}>
        <p className="hrv4-dn" aria-hidden="true">▼</p>
        <div className=${dim(i >= 1)}><${Bx} t="1. هل هو متلبس بالجريمة؟" cls=${i === 1 ? 'good' : ''}>نعم: يجوز دون أمر</${Bx}></div>
        <p className="hrv4-dn" aria-hidden="true">▼ <span style=${{ fontSize: '.84rem' }}>لا</span></p>
        <div className=${dim(i >= 2)}><${Bx} t="2. هل صدر أمر وفقاً للقانون؟" cls=${i === 2 ? 'good' : ''}>من القاضي المختص أو النيابة العامة، لضرورة التحقيق وحماية أمن المجتمع: يجوز</${Bx}></div>
        <p className="hrv4-dn" aria-hidden="true">▼ <span style=${{ fontSize: '.84rem' }}>لا</span></p>
        <div className=${dim(i >= 3)}><${Bx} t="لا يجوز القبض" cls=${i === 3 ? 'bad' : ''}></${Bx}></div>`
      : html`<div className="hrv4-hd"><span>معاملة من تقيد حريته</span><b>4 عناصر</b></div>
        <svg className="hrv4-svg" viewBox="0 0 330 92" role="img" aria-label="شخص خلف القضبان"><rect x="105" y="6" width="120" height="80" rx="6" className="hrv4-nd" /><circle cx="165" cy="34" r="12" className="hrv4-nd" /><path d="M141 86c0-22 10-32 24-32s24 10 24 32" className="hrv4-nd" /><path d="M125 6V86M145 6V86M185 6V86M205 6V86" stroke="var(--graphite)" strokeWidth="3" /></svg>
        <div className="hrv4-rows">${['معاملته بما يحفظ كرامته', 'عدم إيذائه بدنياً أو معنوياً أو تعذيبه', 'عدم حبسه في غير الأماكن الخاضعة لقوانين السجون', 'إهدار الدليل المستمد من الإكراه والتهديد'].map((x, j) => html`<div key=${j} className=${'hrv4-row ' + pop(true)} style=${{ gridTemplateColumns: '28px minmax(0,1fr)' }}><i>${j + 1}</i><span>${x}</span></div>`)}</div>`}
    </div></${Fg}>`;
  }

  /* ── section 8: article 44 guards the home, article 45 the private life and the calls ── */
  function Privacy({ ar }) {
    const steps = [
      ['مبدأ <b>حرمة المساكن والحياة الخاصة</b> ورد في المادتين <b>44 و45</b>.', 'حاجتين محميين: بيتك، وكلامك مع الناس.'],
      ['<b>المادة 44 ‡:</b> «للمساكن حرمة فلا يجوز دخولها ولا تفتيشها إلا بأمر قضائي مسبب وفقاً لأحكام القانون» ‡', '44 للبيت. الكتاب ذكر رقمها من غير ما يكتب نصها ‡'],
      ['<b>النص المذكور في الكتاب:</b> «لحياة المواطنين الخاصة حرمة يحميها القانون ولوسائل الاتصال حرمة وسريتها مكفولة». وهو نص المادة <b>45</b>، وإن نسبه الكتاب إلى 44 ‡', '45 للمكالمات والخصوصية. افتكر: البيت الأول، وبعده التليفون.'],
      ['ولا تجوز مصادرة وسائل الاتصال أو الاطلاع عليها أو رقابتها إلا <b>بأمر قضائي مسبب ولمدة محدودة</b> وفقاً لأحكام القانون.', 'تلات أقفال: قاضي، وسبب مكتوب، ومدة ليها آخر.']
    ];
    const [i, ctl] = useSteps(steps.length, 4800), h = i === 0 || i === 1, p = i !== 1;
    return html`<${Fg} ar=${ar} cap=${steps[i]} bar=${html`<${Bar} n=${steps.length} i=${i} ctl=${ctl} />`}><div className="hrv4-w">
      <svg className="hrv4-svg" viewBox="0 0 330 150" role="img" aria-label="المادة 44 للمسكن والمادة 45 للاتصالات">
        <g className=${dim(h)}><path d="M180 60L245 14L310 60M194 52V112H296V52" className="hrv4-nd" /><rect x="232" y="76" width="26" height="36" className="hrv4-nd" /><circle cx="238" cy="95" r="2.4" fill="var(--fig-k)" /><rect x="206" y="66" width="18" height="18" className="hrv4-nd" /><rect x="266" y="66" width="18" height="18" className="hrv4-nd" /><text x="245" y="138" fontSize="17" className="hrv4-kt">44: المسكن</text></g>
        <g className=${dim(p)}><rect x="54" y="14" width="56" height="98" rx="9" className="hrv4-nd" /><path d="M74 22H90" className="hrv4-ln" /><path d="M64 38H94V54H74L68 60V54H64Z" fill="var(--fig-s)" /><path d="M100 68H72V84H92L97 90V84H100Z" className="hrv4-nd" /><circle cx="82" cy="102" r="3.4" className="hrv4-nd" /><text x="82" y="138" fontSize="17" className="hrv4-kt">45: الاتصالات</text></g>
      </svg>
      <div className=${dim(i === 3)}><div className="hrv4-sch" style=${{ gridTemplateColumns: 'repeat(3, minmax(0,1fr))' }}>${['أمر قضائي', 'مسبب', 'لمدة محدودة'].map((x, j) => html`<span key=${j} className=${i === 3 ? 'hrv4-hi' : ''}><svg viewBox="0 0 24 26" className="hrv4-lk" aria-hidden="true"><path d="M7 12V8a5 5 0 0 1 10 0v4" fill="none" stroke="currentColor" strokeWidth="2.4" /><rect x="4" y="12" width="16" height="12" rx="2.5" fill="currentColor" /></svg>${x}</span>`)}</div></div>
    </div></${Fg}>`;
  }

  /* ── section 9: when may the press be censored? the book's article 48 beside today's article 71 ── */
  const SIT = [
    ['الظروف العادية', 0, 0, 'الرقابة على الصحف محظورة', 'تحظر بأي وجه ‡', 'في الأيام العادية: الاتنين بيقولوا لأ.'],
    ['زمن الحرب', 1, 1, 'يجوز استثناءً رقابة محددة', 'يجوز استثناءً رقابة محددة ‡', 'الحرب هي الاستثناء المشترك بين الاتنين.'],
    ['حالة الطوارئ', 1, 0, 'يجوز استثناءً رقابة محددة', 'ليست من الاستثناء ‡', 'هنا الفرق: الطوارئ موجودة في الكتاب ومش موجودة في الجديد.'],
    ['التعبئة العامة', 0, 1, 'لم يذكرها النص', 'يجوز استثناءً رقابة محددة ‡', 'التعبئة العامة كلمة الدستور الجديد بس.']
  ];
  function Press({ ar }) {
    const [k, setK] = useState(0), s = SIT[k];
    return html`<${Fg} ar=${ar} cap=${['المادة 48 تحظر الرقابة على الصحف، وتجيزها استثناءً محددةً في الأمور التي تتصل <b>بالسلم العام أو أغراض الأمن القومي</b> وفقاً للقانون. اختر الظرف.', s[5]]}><div className="hrv4-w">
      <div className="hrv4-pick" role="group" aria-label="الظرف">${SIT.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x[0]}</button>`)}</div>
      <svg className="hrv4-svg" viewBox="0 0 330 100" role="img" aria-label="صحيفة"><path d="M95 10H235V90H95Z" className="hrv4-nd" /><text x="165" y="34" fontSize="18" className="hrv4-kt">الصحيفة</text><path d="M107 44H223" className="hrv4-ln" /><path d="M170 56H223M170 67H223M170 78H205" stroke="var(--graphite)" strokeWidth="2.4" strokeLinecap="round" /><rect x="107" y="54" width="50" height="27" fill=${s[1] || s[2] ? 'var(--ink)' : 'none'} stroke="var(--graphite)" strokeWidth="1.8" /></svg>
      <div className="hrv4-two">
        <${Bx} t="الكتاب: م 48" cls=${s[1] ? 'bad' : 'good'}><div style=${{ minHeight: '3.3em' }}>${s[3]}</div></${Bx}>
        <${Bx} t="الحالي: م 71 ‡" cls=${s[2] ? 'bad' : 'good'}><div style=${{ minHeight: '3.3em' }}>${s[4]}</div></${Bx}>
      </div>
      <p className="hrv4-mu">الأخضر: لا رقابة. الأحمر: رقابة محددة جائزة.</p>
    </div></${Fg}>`;
  }

  /* ── section 11: a principle of the constitution or a mechanism of human rights? ── */
  const ITEM = [
    ['مجانية التعليم', 0, 'لها مادتان: 18 و20.'], ['حقوق كبار السن', 1, 'عنوان من عناوين الآليات، ولا مبدأ لهم في الأبواب الثلاثة.'], ['الحق في الجنسية المصرية', 0, 'المادة 6 في الباب الأول.'],
    ['حق تقرير المصير', 1, 'عنوان من عناوين الآليات الدولية.'], ['حرية العقيدة وإقامة الشعائر', 0, 'المادة 46، والعلامة كلمة «الشعائر».'], ['حقوق المرأة', 1, 'وثائق دولية خاصة بالمرأة ضمن الآليات.'],
    ['المساواة بين الرجل والمرأة', 0, 'عنوان المبدأ في المادة 11.'], ['الشعوب الأصلية والأقليات', 1, 'عنوان من عناوين الآليات الدولية.'], ['تولي الوظائف العامة', 0, 'المادة 14.'], ['العمل ومنع السخرة', 0, 'المادة 13، وهكذا تعامله أسئلة النهائي.']
  ], KIND = ['مبادئ الدستور المصري', 'آليات حقوق الإنسان'];
  function Classify({ ar }) {
    const [log, setLog] = useState([]), [last, setLast] = useState(null), k = log.length, done = k >= ITEM.length, n = log.filter(Boolean).length;
    const pick = j => { if (done) return; const ok = ITEM[k][1] === j; setLast([ok, k]); setLog(log.concat(ok)); };
    return html`<${Fg} ar=${ar} cap=${['ما له مادة في الأبواب الثلاثة فهو من <b>مبادئ الدستور المصري</b>، والصكوك الدولية المرتبة بعناوين هي <b>آليات حقوق الإنسان</b>.', 'اسأل نفسك: ده عنوان من العشرين مبدأ؟']}><div className="hrv4-w">
      <div className="hrv4-prog" aria-hidden="true">${ITEM.map((_, j) => html`<i key=${j} className=${j < k ? (log[j] ? 'hrv4-y' : 'hrv4-n') : ''}></i>`)}</div>
      <div className="hrv4-ph" aria-live="polite">${done ? 'النتيجة: ' + n + ' من ' + ITEM.length : ITEM[k][0]}</div>
      <div className="hrv4-pick">${KIND.map((w, j) => html`<button key=${j} disabled=${done} onClick=${() => pick(j)}>${w}</button>`)}</div>
      <div style=${{ minHeight: '7.2em' }}>${last && html`<${Bx} t=${(last[0] ? 'صحيح: ' : 'انتبه: ') + ITEM[last[1]][0]} cls=${last[0] ? 'good' : 'bad'}>من <b>${KIND[ITEM[last[1]][1]]}</b>. ${ITEM[last[1]][2]}</${Bx}>`}
        ${done && html`<button className="fig-btn" style=${{ marginTop: '8px' }} onClick=${() => { setLog([]); setLast(null); }}>من الأول</button>`}</div>
    </div></${Fg}>`;
  }

  /* ── section 12: article 102 today, out of every 100 seats ── */
  const SEAT = (() => { const o = [], R = [62, 80, 98, 116, 134], C = [13, 16, 20, 24, 27]; R.forEach((r, a) => { for (let j = 0; j < C[a]; j++) { const t = Math.PI * j / (C[a] - 1); o.push([165 + r * Math.cos(t), 148 - r * Math.sin(t), t, r]); } }); return o.sort((p, q) => p[2] - q[2] || p[3] - q[3]); })();
  function Seats({ ar }) {
    const steps = [
      ['<b>المادة 102 ‡:</b> لا يقل عدد أعضاء مجلس النواب عن <b>450 عضواً</b>، ينتخبون بالاقتراع العام السري المباشر ‡', 'الرسم مش كل الكراسي: ده كل 100 كرسي عشان النسب تبان.'],
      ['«على أن يخصص <b>للمرأة ما لا يقل عن ربع</b> إجمالي عدد المقاعد» ‡', '25 من كل 100، وده <b>أقل</b> حاجة. ممكن يزيد.'],
      ['ويجوز لرئيس الجمهورية تعيين عدد من الأعضاء <b>لا يزيد على 5%</b> ‡', '5%، وده <b>أكتر</b> حاجة. وملهاش علاقة بنسبة الستات.'],
      ['والمادة <b>180 ‡</b> تخصص للمرأة <b>ربع</b> مقاعد المجالس المحلية أيضاً ‡', 'الربع اتكرر مرتين: النواب والمحليات. والـ5% للتعيين بس.']
    ];
    const [i, ctl] = useSteps(steps.length, 4600);
    return html`<${Fg} ar=${ar} cap=${steps[i]} bar=${html`<${Bar} n=${steps.length} i=${i} ctl=${ctl} />`}><div className="hrv4-w">
      <svg className="hrv4-svg" viewBox="0 0 330 160" role="img" aria-label="مئة مقعد: ربعها على الأقل للمرأة">
        ${SEAT.map((s, j) => { const c = (i === 1 || i === 3) && j < 25 ? 'var(--fig-s)' : i === 2 && j >= 95 ? 'var(--ok)' : null; return html`<circle key=${j} cx=${s[0]} cy=${s[1]} r="6" fill=${c || 'var(--paper)'} stroke=${c || 'var(--graphite)'} strokeWidth="1.6" style=${{ transition: 'fill .4s' }} />`; })}
        <text x="165" y="124" fontSize=${i === 0 ? 24 : 28} className="hrv4-kt">${i === 0 ? '450' : i === 2 ? '5%' : '25%'}</text><text x="165" y="146" fontSize="15">${i === 0 ? 'عضواً على الأقل' : i === 2 ? 'على الأكثر' : 'على الأقل'}</text>
      </svg>
      <div className="hrv4-two">
        <div className=${dim(i === 1 || i === 3)}><${Bx} t="حصة المرأة ‡" cls=${i === 1 || i === 3 ? 'on' : ''}>${i === 3 ? 'ربع مقاعد المحليات (م 180)' : 'ربع المقاعد على الأقل (م 102)'}</${Bx}></div>
        <div className=${dim(i === 2)}><${Bx} t="تعيين الرئيس ‡" cls=${i === 2 ? 'on' : ''}>لا يزيد على 5% (م 102)</${Bx}></div>
      </div>
    </div></${Fg}>`;
  }

  /* ── section 13: the book's article number and today's number ── */
  const NUM = [['3', '4', 'الشعب مصدر السلطات'], ['5', '5', 'تعدد الأحزاب'], ['6', '6', 'الجنسية'], ['8', '9', 'تكافؤ الفرص'], ['9', '10', 'الأسرة'], ['11', '11', 'المساواة بين الرجل والمرأة'], ['13', '12', 'العمل ومنع السخرة'], ['14', '14', 'الوظائف العامة'], ['17', '17', 'التأمين الاجتماعي'], ['18', '19', 'التعليم إلزامي'], ['20', '19', 'التعليم مجاني'], ['23', '27', 'الحد الأدنى للأجور'], ['34', '35', 'الملكية الخاصة'], ['36', '40', 'حظر المصادرة العامة'], ['40', '53', 'المساواة أمام القانون'], ['41', '54', 'الحرية الشخصية'], ['42', '55', 'معاملة من تقيد حريته', 1], ['43', '60', 'التجارب الطبية'], ['44', '58', 'حرمة المساكن'], ['45', '57', 'الحياة الخاصة والمراسلات'], ['46', '64', 'العقيدة والشعائر'], ['47', '65', 'حرية الرأي'], ['48', '70 و71', 'حرية الصحافة'], ['49', '66 و67', 'البحث العلمي والإبداع', 1]];
  function Renumber({ ar }) {
    const [k, setK] = useState(9), x = NUM[k], same = x[0] === x[1];
    return html`<${Fg} ar=${ar} cap=${['اختر رقم المادة في الكتاب (دستور 1971) ليظهر رقمها في الدستور الحالي ‡', same ? 'ده من الخمسة اللي رقمهم متغيرش: 5 و6 و11 و14 و17.' : 'سؤال عن الكتاب؟ اكتب رقم الكتاب. سؤال عن الدستور الحالي؟ اكتب الجديد.']}><div className="hrv4-w">
      <div className="hrv4-nums" role="group" aria-label="رقم المادة في الكتاب">${NUM.map((q, j) => html`<button key=${j} aria-pressed=${String(j === k)} aria-label=${'المادة ' + q[0]} onClick=${() => setK(j)}>${q[0]}</button>`)}</div>
      <${Bx} cls=${same ? 'good' : 'on'}><b className="hrv4-t" style=${{ textAlign: 'center' }}>${x[2]}</b><div className="hrv4-big"><div><b>${x[0]}</b><span>${x[3] ? 'دستور 1971 ‡' : 'الكتاب (1971)'}</span></div><svg viewBox="0 0 34 24" width="34" aria-hidden="true"><path d="M31 12H4M12 4L4 12L12 20" className="hrv4-ln" /></svg><div><b>${x[1]}</b><span>الدستور الحالي ‡</span></div></div></${Bx}>
      <p className="hrv4-mu" style=${{ minHeight: '3.2em' }}>${x[3] ? 'الكتاب ذكر المبدأ دون رقم مادته ‡' : same ? 'الرقم نفسه في الدستورين.' : 'تغير الرقم بين الدستورين.'}</p>
    </div></${Fg}>`;
  }
  Object.assign(window.FIGS, { 'hr-twenty': Twenty, 'hr-school': School, 'hr-owner': Owner, 'hr-arrest': Arrest, 'hr-privacy': Privacy, 'hr-press': Press, 'hr-mechanism': Classify, 'hr-seats': Seats, 'hr-renumber': Renumber });
})();

/* ── part L5 ── */
/* ── part L5 ── */
// Human Rights visuals, Lecture 5 (what a right is, the concept of human rights, seven properties, six features, why we study them). Arabic only, right to left.
// Captions: the first line is the book's formal wording, the second (shown with the Arabic layer) is the short Egyptian explanation. Our own examples and numbers say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, pop } = window.FIGKIT;
  const CSS = `
.hrv5-f{ direction:rtl; text-align:right; font-family:"IBM Plex Sans Arabic", "Noto Sans Arabic", "Segoe UI", Tahoma, sans-serif; }
.hrv5-f .fig-cap{ line-height:1.75; } .hrv5-f .fig-btn{ font-family:inherit; } .hrv5-f .fig-stage{ padding:14px 10px 12px; }
.hrv5-w{ max-width:480px; margin:0 auto; color:var(--ink); font-size:.9rem; line-height:1.65; } .hrv5-g{ display:grid; gap:7px; }
.hrv5-svg{ display:block; width:100%; height:auto; max-width:430px !important; margin:0 auto; direction:ltr; }
.hrv5-f .hrv5-svg text{ font-family:inherit; text-anchor:middle; direction:rtl; fill:var(--ink); }
.hrv5-f .hrv5-svg text.hrv5-kt{ fill:var(--fig-k); font-weight:700; } .hrv5-f .hrv5-svg text.hrv5-wt{ fill:#fff; font-weight:700; } .hrv5-f .hrv5-svg text.hrv5-rt{ fill:var(--pen); font-weight:700; }
.hrv5-ln{ fill:none; stroke:var(--fig-k); stroke-width:2.6; stroke-linecap:round; stroke-linejoin:round; } .hrv5-ln.hrv5-red{ stroke:var(--pen); } .hrv5-ln.hrv5-gry{ stroke:var(--graphite); }
.hrv5-bx{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:7px 10px; transition:border-color .4s, background .4s, opacity .4s; }
.hrv5-bx b.hrv5-t{ display:block; color:var(--fig-k); font-size:.95rem; } .hrv5-bx.hrv5-on{ border-color:var(--fig-k); box-shadow:0 0 0 1px var(--fig-k); }
.hrv5-bx.hrv5-bad{ border-color:var(--pen); background:color-mix(in srgb, var(--pen) 9%, var(--paper)); } .hrv5-bx.hrv5-bad b.hrv5-t{ color:var(--pen); }
.hrv5-bx.hrv5-good{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 10%, var(--paper)); } .hrv5-bx.hrv5-good b.hrv5-t{ color:var(--ok); }
.hrv5-three{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:6px; } .hrv5-two{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:7px; }
.hrv5-tg{ text-align:center; font-weight:700; font-size:.88rem; line-height:1.4; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:6px 3px; transition:background .3s, opacity .4s; }
.hrv5-tg.hrv5-on{ background:var(--fig-s); border-color:transparent; color:#fff; }
.hrv5-bt{ font:700 .9rem/1.4 inherit; font-family:inherit; min-height:42px; padding:5px 6px; border-radius:9px; border:1.5px solid var(--fig-k); background:var(--paper); color:var(--ink); cursor:pointer; }
.hrv5-bt[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; } .hrv5-bt:disabled{ opacity:.4; cursor:default; }
.hrv5-dn{ text-align:center; color:var(--fig-k); font-size:1.05rem; line-height:1; margin:0; }
.hrv5-dim{ transition:opacity .5s; } .hrv5-dim.hrv5-off{ opacity:.25; }
.hrv5-mu{ color:var(--graphite); font-size:.84rem; margin:0; }
.hrv5-ph{ text-align:center; font-weight:700; font-size:.98rem; border:2px dashed var(--fig-k); border-radius:10px; background:var(--paper); padding:8px; min-height:3.9em; display:grid; align-items:center; }
.hrv5-nums{ display:grid; grid-template-columns:repeat(7, minmax(0,1fr)); gap:4px; } .hrv5-nums .hrv5-bt{ padding:0; min-height:40px; }
.hrv5-rg{ width:100%; accent-color:var(--fig-k); min-height:28px; margin:0; direction:rtl; }
.hrv5-mt{ display:grid; grid-template-columns:86px minmax(0,1fr); gap:8px; align-items:center; font-weight:600; font-size:.86rem; line-height:1.4; } .hrv5-mt > i{ display:block; height:16px; border-radius:99px; background:var(--faint); overflow:hidden; } .hrv5-mt > i > u{ display:block; height:100%; border-radius:99px; background:var(--fig-k); transition:width .3s; }
.hrv5-mt.hrv5-r > i > u{ background:var(--pen); }
.hrv5-ends{ display:flex; justify-content:space-between; font-size:.82rem; color:var(--graphite); }
.hrv5-fac{ display:grid; grid-template-columns:24px minmax(0,1fr); gap:8px; align-items:center; border:1.4px solid var(--line); border-radius:8px; background:var(--paper); padding:4px 8px; opacity:.4; transition:opacity .4s, border-color .4s; } .hrv5-fac.hrv5-on{ opacity:1; border-color:var(--fig-k); }
.hrv5-fac i{ font:700 .82rem/22px var(--body); width:22px; height:22px; border-radius:50%; text-align:center; background:var(--fig-s); color:#fff; }
.hrv5-mv{ transition:transform .9s ease; }
@media (prefers-reduced-motion: reduce){ .hrv5-bx, .hrv5-tg, .hrv5-fac, .hrv5-mv, .hrv5-dim, .hrv5-mt > i > u{ transition:none; } }
`;
  if (!document.getElementById('hrv5-css')) { const s = document.createElement('style'); s.id = 'hrv5-css'; s.textContent = CSS; document.head.appendChild(s); }
  const T = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;
  // right to left step bar; the aria-labels stay the ones the site and the tests know
  const Bar = ({ n, i, ctl }) => html`<div className="fig-bar"><div className="fig-dots" aria-hidden="true">${Array.from({ length: n }, (_, j) => html`<i key=${j} className=${j <= i ? 'on' : ''}></i>`)}</div><span className="grow"></span>
    <button className="fig-btn" onClick=${() => ctl.go(Math.max(0, i - 1))} disabled=${i === 0} aria-label="Previous step">السابق</button>
    <button className="fig-btn solid" onClick=${() => ctl.go(Math.min(n - 1, i + 1))} disabled=${i === n - 1} aria-label="Next step">التالي</button>
    <button className="fig-btn" onClick=${ctl.replay} aria-label="من الأول" title="من الأول">↻</button></div>`;
  const Fg = ({ children, cap, ar, bar }) => html`<figure className="fig hrv5-f" dir="rtl" lang="ar"><div className="fig-stage">${children}</div>${cap && html`<${Cap} en=${cap[0]} ar=${cap[1]} showAr=${ar} />`}${bar}</figure>`;
  const Bx = ({ t, cls, children }) => html`<div className=${'hrv5-bx' + (cls ? ' hrv5-' + cls : '')}>${t && html`<b className="hrv5-t">${t}</b>`}${children}</div>`;
  const dim = on => 'hrv5-dim' + (on ? '' : ' hrv5-off');
  // a small person: head and shoulders around (x, y)
  const Man = ({ x, y, s = 1, c = 'var(--fig-s)' }) => html`<g transform=${`translate(${x} ${y}) scale(${s})`}><circle cx="0" cy="-15" r="10" fill=${c} /><path d="M-18 18c0-14 8-20 18-20s18 6 18 20z" fill=${c} /></g>`;

  /* ── section 2: the three dimensions of a right ── */
  function Dims({ ar }) {
    const steps = [
      ['<b>العنصر المشترك بين كل التعريفات:</b> الحق قدرة أو مكنة أو مساحة من الحرية متروك لصاحبه أن يستخدمه وأن يتحرك فيه كيفما يشاء.', 'ابدأ بصاحب الحق. دلوقتي هنحط حواليه تلات حاجات.'],
      ['<b>البعد الأول:</b> نوع من <b>الحصانة</b> للفرد في علاقته مع الآخرين، سواء كانوا أشخاصاً فرادى أو المجتمع في صورة كلية.', 'السهمين بيخبطوا في الدرع: لا شخص ولا مجتمع يعدّي.'],
      ['<b>البعد الثاني:</b> <b>هامش من الحرية</b> متروك لصاحبه على أسس مقبولة أخلاقياً، فهو قدرة أو مكنة، أو رخصة أو حرية.', 'مساحة فاضية حواليه يتحرك فيها زي ما يحب.'],
      ['<b>البعد الثالث:</b> <b>امتياز</b> يتمتع به صاحب الحق بسبب انتمائه إلى <b>جماعة إنسانية</b> تقبل مثل هذا الحق على أسس أخلاقية.', 'الميزة جاية من الناس اللي حواليه: هم اللي قابلين الحق ده.'],
      ['<b>فلسفة الحق</b> = حصانة + هامش من الحرية + امتياز.', 'التلاتة مع بعض هم جواب «فلسفة الحق». اكتب كل واحد بسطر.']
    ];
    const [i, ctl] = useSteps(steps.length, 4400), all = i === 4;
    return html`<${Fg} ar=${ar} cap=${steps[i]} bar=${html`<${Bar} n=${steps.length} i=${i} ctl=${ctl} />`}><div className="hrv5-w hrv5-g">
      <svg className="hrv5-svg" viewBox="0 0 330 212" role="img" aria-label="صاحب الحق وحوله الحصانة وهامش الحرية والجماعة">
        ${(i === 3 || all) && html`<g className=${pop(true)}>${[[38, 172], [82, 190], [248, 190], [292, 172]].map((p, j) => html`<${Man} key=${j} x=${p[0]} y=${p[1]} s=${0.72} c="var(--graphite)" />`)}<path d="M58 160Q100 146 126 128M272 160Q230 146 204 128" className="hrv5-ln hrv5-gry" strokeDasharray="4 6" /></g>`}
        ${(i === 2 || all) && html`<circle className=${pop(true)} cx="165" cy="96" r="64" fill="color-mix(in srgb, var(--fig-k) 14%, var(--paper))" stroke="var(--fig-k)" strokeWidth="1.8" strokeDasharray="6 6" />`}
        ${(i === 1 || all) && html`<g className=${pop(true)}><path d="M165 8C190 22 218 26 238 26C240 92 222 150 165 178C108 150 90 92 92 26C112 26 140 22 165 8Z" className="hrv5-ln" strokeWidth="4" /></g>`}
        ${i === 1 && html`<g><path d="M318 96H250M260 88L249 96L260 104" className="hrv5-ln hrv5-red" /><path d="M12 96H80M70 88L81 96L70 104" className="hrv5-ln hrv5-red" /><text x="286" y="80" fontSize="15" className="hrv5-rt">أشخاص</text><text x="44" y="80" fontSize="15" className="hrv5-rt">المجتمع</text></g>`}
        <${Man} x=${165} y=${i === 2 || all ? 90 : 96} s=${1.25} />
        ${(i === 0 || i === 3) && html`<text x="165" y="144" fontSize="17" className="hrv5-kt">صاحب الحق</text>`}
        ${i === 2 && html`<text x="165" y="140" fontSize="16" className="hrv5-kt">هامش الحرية</text>`}
      </svg>
      <div className="hrv5-three">${['حصانة', 'هامش من الحرية', 'امتياز'].map((x, j) => html`<div key=${j} className=${'hrv5-tg' + (all || i === j + 1 ? ' hrv5-on' : '')} style=${{ display: 'grid', alignItems: 'center' }}>${x}</div>`)}</div>
    </div></${Fg}>`;
  }

  /* ── section 3: the fence, and why a right needs a group ── */
  const FEN = [
    ['تتحرك داخل سورك', 'good', 'حقك محفوظ', 'الحق يقيم سوراً حول صاحبه، يتحرك داخله كيفما يشاء.', 'طول ما إنت جوه سورك محدش ليه كلمة.'],
    ['غيرك يقتحم سورك', 'bad', 'لا يجوز للآخرين', 'لا يجوز للأفراد الآخرين أن يسعوا إلى اقتحام السور أو العمل على إزالته.', 'محدش يدخل عليك، ولا حتى يهد السور من بره.'],
    ['تقتحم سور غيرك', 'bad', 'ولا يجوز لك أيضاً', 'نطاق كل حق مقيد دوماً بعدم المساس بحق أو حقوق أخرى للغير، فالحق ليس مطلقاً من كل قيد.', 'القاعدة ماشية عليك إنت كمان. حريتك بتقف عند سوره.'],
    ['تعيش منعزلاً', '', 'لا محل للحديث عن حق', 'الحق ذو طابع اجتماعي: يثبت للفرد باعتباره يعيش في جماعة سياسية واجتماعية فيها درجة مناسبة من التنظيم.', 'مفيش ناس، يبقى هتطالب مين بحقك؟']
  ];
  function Fence({ ar }) {
    const [k, setK] = useState(0), f = FEN[k];
    const ring = (x, bad) => html`<circle cx=${x} cy="82" r="58" fill="color-mix(in srgb, var(--fig-k) 9%, var(--paper))" stroke=${bad ? 'var(--pen)' : 'var(--fig-k)'} strokeWidth="5" strokeDasharray="11 5" />`;
    return html`<${Fg} ar=${ar} cap=${[f[3], f[4]]}><div className="hrv5-w hrv5-g">
      <svg className="hrv5-svg" viewBox="0 0 330 168" role="img" aria-label=${f[0]}>
        ${k !== 3 && html`<g>${ring(250, k === 1)}${ring(80, k === 2)}<${Man} x=${80} y=${76} c="var(--graphite)" /><text x="80" y="118" fontSize="16" fontWeight="700">غيرك</text></g>`}
        <${Man} x=${k === 3 ? 165 : 250} y=${76} /><text x=${k === 3 ? 165 : 250} y="118" fontSize="16" className="hrv5-kt">أنت</text>
        ${k === 0 && html`<path d="M218 56Q250 28 282 56M273 55L283 57L284 46M227 46L217 57L228 59" className="hrv5-ln" />`}
        ${k === 1 && html`<path d="M104 60H206M195 51L207 60L195 69" className="hrv5-ln hrv5-red" strokeWidth="3.4" />`}
        ${k === 2 && html`<path d="M226 60H124M135 51L123 60L135 69" className="hrv5-ln hrv5-red" strokeWidth="3.4" />`}
        ${(k === 1 || k === 2) && html`<text x="165" y="38" fontSize="26" className="hrv5-rt">✗</text>`}
        ${k === 3 && html`<g><path d="M70 146Q165 122 260 146" className="hrv5-ln hrv5-gry" /><path d="M20 158q10-8 20 0t20 0M270 158q10-8 20 0t20 0" className="hrv5-ln hrv5-gry" strokeWidth="1.8" /></g>`}
      </svg>
      <${Bx} t=${f[2]} cls=${f[1]}></${Bx}>
      <div className="hrv5-two" role="group" aria-label="المواقف">${FEN.map((x, j) => html`<button key=${j} className="hrv5-bt" aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x[0]}</button>`)}</div>
    </div></${Fg}>`;
  }

  /* ── section 5: survival alone, then with dignity and freedom ── */
  function Survive({ ar }) {
    const [on, setOn] = useState([false, false]), [d, f] = on, n = +d + +f;
    const cap = n === 0 ? ['في معنى البقاء وحده <b>يتساوى الإنسان والحيوان</b>، وهذا هو التحديد الضيق الذي يربط الوجود الإنساني ببقاء النوع.', 'دوس على الكرامة والحرية وضيفهم للبقاء.']
      : n === 2 ? ['التصور الذي <b>يقرن البقاء بالكرامة والحرية</b> هو الأساس الأخلاقي لمفهوم حقوق الإنسان.', 'هي دي المعادلة: بقاء، وكرامة، وحرية. شيل واحدة وشوف.']
      : d ? ['بعض المفاهيم يوسع معنى الوجود فيربط <b>البقاء بالكرامة</b>. والوجود المميز للإنسان ينعم فيه بالكرامة والحرية معاً.', 'خطوة كويسة، بس لسه الحرية.'] : ['الوجود المميز للإنسان ينعم فيه بالكرامة والحرية <b>معاً</b>، والناقص هنا الكرامة.', 'حر بس من غير كرامة؟ لسه ناقص.'];
    const tile = (t, st, j) => j < 0 ? html`<div className="hrv5-tg hrv5-on">${t}<br/><small style=${{ fontSize: '.8rem' }}>موجود دائماً</small></div>`
      : html`<button className="hrv5-bt" aria-pressed=${String(st)} onClick=${() => setOn(on.map((x, q) => q === j ? !x : x))}>${st ? '✓ ' : '+ '}${t}</button>`;
    return html`<${Fg} ar=${ar} cap=${cap}><div className="hrv5-w hrv5-g">
      <div className="hrv5-three">${tile('البقاء', true, -1)}${tile('الكرامة', d, 0)}${tile('الحرية', f, 1)}</div>
      <p className="hrv5-dn" aria-hidden="true">▼</p>
      <svg className="hrv5-svg" viewBox="0 0 330 128" role="img" aria-label=${n === 0 ? 'الإنسان والحيوان متساويان' : 'الإنسان متميز عن غيره'}>
        <path d="M20 112H310" className="hrv5-ln hrv5-gry" />
        <g className="hrv5-mv" style=${{ transform: `translateY(${-18 * n}px)` }}><rect x="196" y="112" width="84" height=${18 * n} fill="color-mix(in srgb, var(--fig-k) 30%, var(--paper))" /><${Man} x=${238} y=${92} s=${1.1} /></g>
        <g fill="var(--graphite)"><ellipse cx="92" cy="86" rx="30" ry="14" /><path d="M112 78L126 58L136 60L142 70L130 78L120 90ZM66 92h7v20h-7zM80 94h7v18h-7zM100 94h7v18h-7zM112 90h7v22h-7z" /><path d="M64 82Q48 76 50 60" fill="none" stroke="var(--graphite)" strokeWidth="5" strokeLinecap="round" /></g>
        <text x="165" y="92" fontSize="28" fontWeight="700" className=${n ? 'hrv5-kt' : 'hrv5-rt'}>${n ? '≠' : '='}</text>
      </svg>
      <${Bx} t=${n === 2 ? 'الوجود المميز للإنسان' : n === 0 ? 'مجرد البقاء' : 'لم يكتمل الأساس الأخلاقي'} cls=${n === 2 ? 'good' : n === 0 ? 'bad' : 'on'}><div style=${{ minHeight: '3.3em' }}>${n === 2 ? 'يفسح له السبيل لإطلاق ملكاته واستخدام قدراته.' : n === 0 ? 'لا يميز الإنسان عن غيره من الكائنات الحية الأخرى.' : 'ما زالت تنقصه ' + (d ? 'الحرية' : 'الكرامة') + '.'}</div></${Bx}>
    </div></${Fg}>`;
  }

  /* ── section 6: seven properties against the six features, and the inverse relation ── */
  const SEV = [
    ['عالمية حقوق الإنسان', 'الطابع العالمي لحقوق الإنسان', 'ص 74 إلى 76', 'من الداخلي لحد المنطقة الوسط.'],
    ['لزوميتها وعدم إمكان التنازل عنها', 'حقوق أصلية ولا يمكن التنازل عنها', 'ص 76', 'ممنوع التنازل، ومسموح التنظيم.'],
    ['الحدود العملية لحقوق الإنسان', 'ذات طابع عملي ونسبي فيما يتعلق بإمكان تطبيقها', 'ص 77', 'التنفيذ على قد الإمكانيات. افتكر المدارس.'],
    ['عدم ارتباط حقوق الإنسان بالتزام السلطات العامة بغرض احترامها', 'تطبيق حقوق الإنسان لا يتوقف على قبول السلطات العامة في المجتمع', 'ص 77 إلى 78', 'الحق مش مستني موافقة السلطة.'],
    ['استناد هذا المفهوم إلى تصور إيجابي للفرد', 'تقوم على الاقتناع بأن ثمة دوراً إيجابياً للفرد يجب أن يؤديه في إطار الجماعة', 'ص 78 إلى 79', 'كلمة «إيجابي» موجودة في الاتنين.'],
    ['الطبيعة الحركية لمفهوم حقوق الإنسان', 'ذات مفهوم متطور ولها طبيعة متجددة', 'ص 79', 'حركية يعني بتتحرك وتتطور.'],
    ['التناسب العكسي بين أهمية قضية حقوق الإنسان ودرجة توفيرها في أي مجتمع', null, '', 'دي الوحيدة اللي من غير شرح. حرّك المؤشر وشوف المعنى.']
  ];
  function Seven({ ar }) {
    const [k, setK] = useState(0), [v, setV] = useState(3), s = SEV[k];
    return html`<${Fg} ar=${ar} cap=${[k < 6 ? 'الخاصية رقم ' + (k + 1) + ' يقابلها الملمح رقم ' + (k + 1) + ' في شرح الكتاب.' : 'الخاصية السابعة لا شرح لها في الكتاب. والمعنى: كلما زاد توفير الحقوق قلت حدة القضية، والعكس ‡', s[3]]}><div className="hrv5-w hrv5-g">
      <div className="hrv5-nums" role="group" aria-label="رقم الخاصية">${SEV.map((x, j) => html`<button key=${j} className="hrv5-bt" aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${j + 1}</button>`)}</div>
      <div style=${{ minHeight: '16em', display: 'grid', gap: '7px', alignContent: 'start' }}>
      <${Bx} t=${'الخاصية ' + (k + 1)} cls="on"><b>${s[0]}</b></${Bx}>
      ${s[1] ? html`<p className="hrv5-dn" aria-hidden="true">▼</p><${Bx} t=${'الملمح ' + (k + 1) + ' (' + s[2] + ')'} cls="good">${s[1]}</${Bx}>`
      : html`<div className="hrv5-g"><div className="hrv5-mt"><span>درجة التوفير</span><i><u style=${{ width: v * 10 + '%' }}></u></i></div><div className="hrv5-mt hrv5-r"><span>أهمية القضية</span><i><u style=${{ width: (10 - v) * 10 + '%' }}></u></i></div>
        <input type="range" className="hrv5-rg" min="1" max="9" value=${v} aria-label="درجة توفير الحقوق" onChange=${e => setV(+e.target.value)} onInput=${e => setV(+e.target.value)} /><div className="hrv5-ends"><span>توفير قليل</span><span>توفير كبير</span></div><p className="hrv5-mu">الرسم للتوضيح وليس قياساً من الكتاب ‡</p></div>`}
      </div></div></${Fg}>`;
  }

  /* ── section 7: from an internal matter to the middle zone ── */
  const FC = ['التقدم التكنولوجي وازدياد التداخل بين المجتمعات والثقافات', 'التقدم الهائل في وسائل الاتصال وانتقال المعلومات', 'التقدم المطرد في الأخذ بالقيم والمفاهيم الديمقراطية'];
  function Middle({ ar }) {
    const steps = [
      ['<b>الأصل:</b> حقوق الإنسان مسألة داخلية تندرج ضمن نطاق الاختصاص الداخلي للدولة، لأنها تتعلق بحقوق الأفراد، وهم أحد أركان الدولة.', 'النقطة بدأت جوه دايرة الدولة. والأفراد هم ركن «الشعب».'],
      ['كان مستقراً في الماضي أن <b>للدولة وحدها كل السلطة</b> في تنظيم وضبط المسائل التي تجري داخل إقليمها.', 'زمان: محدش من بره يتكلم.'],
      ['<b>العامل الأول:</b> التقدم التكنولوجي وازدياد التداخل بين المجتمعات والثقافات.', 'العالم دخل في بعضه، والدايرتين بدأوا يقربوا.'],
      ['<b>العامل الثاني:</b> التقدم الهائل في وسائل وأساليب الاتصال وانتقال المعلومات.', 'الخبر بقى بيوصل في ثانية.'],
      ['<b>العامل الثالث:</b> التقدم المطرد في الأخذ بالقيم والمفاهيم الديمقراطية على مستوى العالم.', 'والديمقراطية بتنتشر.'],
      ['<b>النتيجة:</b> تقلصت تدريجياً قبضة الدولة، وأصبحت المسألة <b>منطقة وسطاً بين الاختصاصين الداخلي والدولي</b>.', 'النقطة دلوقتي في الحتة المشتركة: لا داخلي خالص، ولا دولي خالص.']
    ];
    const [i, ctl] = useSteps(steps.length, 4200), m = [0, 0, 12, 24, 36, 48][i], L = 84 + m, R = 246 - m;
    return html`<${Fg} ar=${ar} cap=${steps[i]} bar=${html`<${Bar} n=${steps.length} i=${i} ctl=${ctl} />`}><div className="hrv5-w hrv5-g">
      <svg className="hrv5-svg" viewBox="0 0 330 186" role="img" aria-label=${i === 5 ? 'حقوق الإنسان في المنطقة المشتركة بين الداخلي والدولي' : 'حقوق الإنسان داخل اختصاص الدولة'}>
        <g className="hrv5-mv" style=${{ transform: `translateX(${m}px)` }}><circle cx="84" cy="108" r="76" fill="color-mix(in srgb, var(--graphite) 16%, transparent)" stroke="var(--graphite)" strokeWidth="2" /></g>
        <g className="hrv5-mv" style=${{ transform: `translateX(${-m}px)` }}><circle cx="246" cy="108" r="76" fill="color-mix(in srgb, var(--fig-k) 18%, transparent)" stroke="var(--fig-k)" strokeWidth=${i === 1 ? 5 : 2.4} /></g>
        <text x=${R + 18} y="20" fontSize="16" className="hrv5-kt">الداخلي</text><text x=${L - 18} y="20" fontSize="16" fontWeight="700">الدولي</text>
        <g className="hrv5-mv" style=${{ transform: `translateX(${i === 5 ? 165 : R + 14}px)` }}><circle cx="0" cy="98" r="15" fill="var(--fig-s)" /><path d="M-6 98l4 5l8-9" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /><text x="0" y="134" fontSize="15" fontWeight="700">حقوق</text><text x="0" y="152" fontSize="15" fontWeight="700">الإنسان</text></g>
      </svg>
      <div style=${{ minHeight: '11.4em', display: 'grid', gap: '5px', alignContent: 'start' }}>${i < 2 ? html`<p className="hrv5-mu">أركان الدولة الثلاثة:</p><div className="hrv5-three">${['الشعب', 'الإقليم', 'السلطة السياسية أو الحكومة'].map((x, j) => html`<div key=${j} className=${'hrv5-tg' + (i === 0 && j === 0 ? ' hrv5-on' : '')} style=${{ display: 'grid', alignItems: 'center' }}>${x}</div>`)}</div>`
        : FC.map((x, j) => html`<div key=${j} className=${'hrv5-fac' + (i >= j + 2 ? ' hrv5-on' : '')}><i>${j + 1}</i><span>${x}</span></div>`)}</div>
    </div></${Fg}>`;
  }

  /* ── section 8: which form of the global character is each example? ── */
  const FRM = ['تقنين القواعد', 'آلية حكومية', 'جهد غير حكومي', 'تدخل إنساني'], EXA = [
    ['العهد الدولي للحقوق المدنية والسياسية', 0, 'اتفاقية عامة.', 'العهد الدولي'], ['اللجنة الدولية للصليب الأحمر', 2, 'على مستوى الجهود غير الحكومية.', 'الصليب الأحمر'], ['مناطق آمنة للأكراد في شمال العراق', 3, 'تدخل مباشر على الأرض.', 'شمال العراق'],
    ['اليونيسيف', 1, 'صندوق الأمم المتحدة لرعاية الأمومة والطفولة.', 'اليونيسيف'], ['الاتفاقية الدولية الخاصة بحقوق الطفل', 0, 'اتفاقية تنظم طائفة بذاتها من الحقوق.', 'حقوق الطفل'], ['منظمة العفو الدولية', 2, 'منظمة دولية غير حكومية.', 'العفو الدولية'],
    ['منظمة العمل الدولية', 1, 'تضع معايير دولية تكفل المعاملة المنصفة للعمال.', 'العمل الدولية'], ['مراقبة الوضع في إقليم دارفور', 3, 'تدخل دولي لمراقبة تطورات الوضع.', 'دارفور'], ['لجنة المرأة', 1, 'من الآليات الدولية الخاصة.', 'لجنة المرأة'], ['التدخل الدولي في الصومال', 3, 'من تطبيقات التدخل الدولي الإنساني.', 'الصومال']];
  function Forms({ ar }) {
    const [k, setK] = useState(0), [miss, setMiss] = useState(-1), done = k >= EXA.length;
    const pick = j => { if (done) return; if (EXA[k][1] === j) { setMiss(-1); setK(k + 1); } else setMiss(j); };
    return html`<${Fg} ar=${ar} cap=${done ? ['تبلور الطابع العالمي في ثلاث صور: <b>التقنين</b>، و<b>الآليات</b> (ومعها الجهود غير الحكومية)، و<b>التدخل الدولي الإنساني</b> بواسطة الأمم المتحدة أو بموافقتها.', 'خلصت العشرة. الأربع أزرار دول تلات صور بس، لأن الحكومي وغير الحكومي تحت الصورة التانية.'] : ['من أي نوع هذا المثال؟ اختر فينتقل إلى مكانه.', 'اسأل نفسك: ورقة مكتوبة، ولا جهة شغالة، ولا تدخل على الأرض؟']}><div className="hrv5-w hrv5-g">
      <div className="hrv5-ph" aria-live="polite">${done ? 'اكتمل التصنيف' : EXA[k][0]}</div>
      <div className="hrv5-two">${FRM.map((w, j) => html`<button key=${j} className="hrv5-bt" disabled=${done} onClick=${() => pick(j)}>${w}</button>`)}</div>
      <p style=${{ margin: 0, minHeight: '3.3em', fontSize: '.88rem' }}>${miss >= 0 ? html`<b style=${{ color: 'var(--pen)' }}>ليس من «${FRM[miss]}».</b> حاول مرة أخرى.` : k > 0 ? html`<b>صحيح.</b> ${EXA[k - 1][3]}: ${EXA[k - 1][2]}` : ''}</p>
      <div className="hrv5-two">${FRM.map((w, j) => html`<div key=${j} className="hrv5-bx" style=${{ padding: '4px 8px', minHeight: '6em' }}><b className="hrv5-t" style=${{ fontSize: '.86rem' }}>${w}</b>${EXA.slice(0, k).filter(x => x[1] === j).map((x, q) => html`<div key=${q} className=${pop(true)} style=${{ fontSize: '.84rem', lineHeight: 1.5 }}>${x[3]}</div>`)}</div>`)}</div>
      ${done && html`<div><button className="fig-btn" onClick=${() => { setK(0); setMiss(-1); }}>من الأول</button></div>`}
    </div></${Fg}>`;
  }

  /* ── section 9: the right is fixed for every child, the places depend on the state ── */
  function Schools({ ar }) {
    const [v, setV] = useState(10), N = 24;
    return html`<${Fg} ar=${ar} cap=${[v === N ? 'اكتملت الإمكانات، فتمتع الجميع بحقهم. والحق نفسه لم يتغير، الذي تغير هو <b>التطبيق</b>.' : 'الإقرار بثبوت الحق لا يعني أن الأفراد يتمتعون به دوماً: قد لا تسمح إمكانيات بعض الدول بتوفير مدارس تستوعب <b>كل</b> الأطفال.', v === N ? 'الحلقات من الأول كانت 24، والمقاعد هي اللي زادت.' : 'الحلقة = ليه حق. الحلقة المليانة = لقى مكان. حرّك المؤشر: الحلقات مبتنقصش.']}><div className="hrv5-w hrv5-g">
      <svg className="hrv5-svg" viewBox="0 0 330 166" role="img" aria-label=${`لهم الحق ${N}، ووجد مكاناً ${v}`}>${Array.from({ length: N }, (_, j) => { const x = 300 - (j % 8) * 38.5, y = 34 + Math.floor(j / 8) * 56, on = j < v; return html`<g key=${j}><circle cx=${x} cy=${y} r="17" fill="none" stroke="var(--fig-k)" strokeWidth="2.4" /><g opacity=${on ? 1 : 0.3}><circle cx=${x} cy=${y - 5} r="5" fill=${on ? 'var(--fig-s)' : 'var(--graphite)'} /><path d=${`M${x - 9} ${y + 10}c0-7 4-9 9-9s9 2 9 9z`} fill=${on ? 'var(--fig-s)' : 'var(--graphite)'} /></g></g>`; })}</svg>
      <div className="hrv5-three"><div className="hrv5-tg hrv5-on">لهم الحق<br/>${N}</div><div className="hrv5-tg">وجد مكاناً<br/>${v}</div><div className="hrv5-tg">بلا مكان<br/>${N - v}</div></div>
      <input type="range" className="hrv5-rg" min="4" max=${N} value=${v} aria-label="إمكانات الدولة" onChange=${e => setV(+e.target.value)} onInput=${e => setV(+e.target.value)} />
      <div className="hrv5-ends"><span>إمكانات محدودة</span><span>إمكانات كافية</span></div>
      <p className="hrv5-mu">المثال من الكتاب (ص 77)، والأعداد من عندنا.</p>
    </div></${Fg}>`;
  }

  /* ── section 11: the two wishes the state has to reconcile ── */
  function Desires({ ar }) {
    const [v, setV] = useState(2), t = v - 5, mid = Math.abs(t) <= 1, lo = v < 4, a = -t * 3.4;
    const cap = mid ? ['على الدولة أن تسعى إلى <b>التوفيق</b> بين الرغبتين: تحترم الحرية، وتوفر للفرد حاجاته.', 'هو ده المطلوب: الاتنين مع بعض من غير ما واحدة تاكل التانية.'] : lo ? ['<b>الرغبة في الحرية:</b> غياب أي نوع من الضغوط (Contrainte) من جانب الدولة، وتتطلب <b>التقليل</b> إلى أكبر حد ممكن من سلطتها.', 'الدولة بعيدة، فالحرية مرتاحة، بس مين هيوفر الخدمات؟'] : ['<b>الرغبة في الأمن</b> بالمعنى الواسع: تتطلب من الدولة التدخل لتوفير الخدمات، أي <b>الاستعانة بشكل أكبر</b> بسلطتها.', 'الخدمات موجودة، بس الدولة دخلت أكتر في دايرة نشاطك.'];
    const pan = (x, s) => { const r = a * Math.PI / 180, X = 165 + (x - 165) * Math.cos(r), Y = 62 + (x - 165) * Math.sin(r); return html`<g><path d=${`M${X} ${Y}L${X - 38} ${Y + 50}M${X} ${Y}L${X + 38} ${Y + 50}`} className="hrv5-ln hrv5-gry" strokeWidth="1.6" /><path d=${`M${X - 46} ${Y + 50}H${X + 46}Q${X + 36} ${Y + 78} ${X} ${Y + 78}Q${X - 36} ${Y + 78} ${X - 46} ${Y + 50}Z`} fill="var(--fig-s)" /><text x=${X} y=${Y + 69} fontSize="16" className="hrv5-wt">${s}</text></g>`; };
    return html`<${Fg} ar=${ar} cap=${cap}><div className="hrv5-w hrv5-g">
      <svg className="hrv5-svg" viewBox="0 0 330 184" role="img" aria-label="ميزان بين الرغبة في الحرية والرغبة في الأمن">
        <path d="M165 58V172M120 174H210" className="hrv5-ln" strokeWidth="5" /><path d=${`M${165 - 100 * Math.cos(a * Math.PI / 180)} ${62 - 100 * Math.sin(a * Math.PI / 180)}L${165 + 100 * Math.cos(a * Math.PI / 180)} ${62 + 100 * Math.sin(a * Math.PI / 180)}`} className="hrv5-ln" strokeWidth="5" /><circle cx="165" cy="60" r="8" fill="var(--fig-k)" />
        ${pan(265, 'الحرية')}${pan(65, 'الأمن')}
        <text x="165" y="24" fontSize="17" className=${mid ? 'hrv5-kt' : ''} fontWeight="700">${mid ? 'التوفيق بين الرغبتين' : lo ? 'سلطة أقل: الكفة للحرية' : 'سلطة أكبر: الكفة للأمن'}</text>
      </svg>
      <label style=${{ fontWeight: 700 }}>سلطة الدولة وتدخلها<input type="range" className="hrv5-rg" min="0" max="10" value=${v} aria-label="سلطة الدولة وتدخلها" onChange=${e => setV(+e.target.value)} onInput=${e => setV(+e.target.value)} /></label>
      <div className="hrv5-ends"><span>أقل ما يمكن</span><span>أكبر</span></div>
      <p className="hrv5-mu">الميزان رسم توضيحي من عندنا، والرغبتان من الكتاب (ص 80 إلى 81).</p>
    </div></${Fg}>`;
  }

  /* ── section 13: necessary is not sufficient, and what completes it ── */
  const CH = ['الحق في الاستعلام', 'الحوار', 'مشاركة المواطنين في القرارات التي تعنيهم', 'قرارات مقبولة وغير مفروضة'];
  function Chain({ ar }) {
    const steps = [
      ['<b>الديمقراطية التعددية</b> (تعدد الأحزاب والقوى السياسية) شرط لازم لإقرار حقوق الإنسان، <b>ولكنها ليست شرطاً كافياً</b>.', 'لازم موجودة، بس لوحدها متكفيش.'],
      ['فبالإضافة إليها لابد من <b>سيادة دولة القانون</b> بمكوناتها المعروفة.', 'أول تكملة: القانون فوق الكل.'],
      ['ومن المفيد لإنعاش الديمقراطية النص على مبدأين جديدين يكمل أحدهما الآخر: <b>الشفافية والمشاركة</b>.', 'اتنين جداد، ودول اللي بيتسأل عنهم.'],
      ['ويعني ذلك إقرار <b>الحق في الاستعلام</b> الذي يؤدي منطقياً إلى <b>الحوار</b>.', 'أول حلقتين: من حقك تعرف، ولما تعرف هتتناقش.'],
      ['وإلى <b>مشاركة المواطنين</b> في القرارات التي تعنيهم.', 'واللي يتناقش يشارك.'],
      ['وإلى اتخاذ <b>قرارات مقبولة وغير مفروضة</b>.', 'والقرار اللي شاركت فيه هتقبله.']
    ];
    const [i, ctl] = useSteps(steps.length, 3400);
    return html`<${Fg} ar=${ar} cap=${steps[i]} bar=${html`<${Bar} n=${steps.length} i=${i} ctl=${ctl} />`}><div className="hrv5-w hrv5-g">
      <${Bx} t="الديمقراطية التعددية" cls=${i === 0 ? 'on' : ''}>شرط لازم، وليست شرطاً كافياً</${Bx}>
      <div className=${dim(i >= 1)}><${Bx} t="+ سيادة دولة القانون" cls=${i === 1 ? 'on' : ''}></${Bx}></div>
      <div className=${'hrv5-two ' + dim(i >= 2)}>${['مبدأ الشفافية', 'مبدأ المشاركة'].map((x, j) => html`<div key=${j} className=${'hrv5-tg' + (i >= 2 ? ' hrv5-on' : '')}>+ ${x}</div>`)}</div>
      <p className="hrv5-dn" aria-hidden="true">▼</p>
      <div className="hrv5-g" style=${{ gap: '5px' }}>${CH.map((x, j) => html`<div key=${j} className=${'hrv5-fac' + (i >= Math.max(3, j + 2) ? ' hrv5-on' : '')}><i>${j + 1}</i><span>${x}</span></div>`)}</div>
    </div></${Fg}>`;
  }
  Object.assign(window.FIGS, { 'hr-haqdims': Dims, 'hr-fence': Fence, 'hr-survive': Survive, 'hr-seven': Seven, 'hr-middle': Middle, 'hr-forms': Forms, 'hr-schools': Schools, 'hr-desires': Desires, 'hr-chain': Chain });
})();

/* ── part L6 ── */
/* ── part L6 ── */
// Human Rights visuals, Lecture 6 (the seven treaty bodies). The course has one language: every label is Arabic and every visual runs right to left.
// Captions: the first line is the book's formal wording, the second (shown with the Arabic layer) is the short Egyptian explanation. Everything comes from the lecture's notes; our own examples say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, pop } = window.FIGKIT;
  const CSS = `
.hrv6-f{ direction:rtl; text-align:right; font-family:"IBM Plex Sans Arabic", "Noto Sans Arabic", "Segoe UI", Tahoma, sans-serif; }
.hrv6-f .fig-cap{ line-height:1.75; } .hrv6-f .fig-btn{ font-family:inherit; }
.hrv6-f .fig-stage{ padding:14px 10px 12px; }
.hrv6-w{ max-width:480px; margin:0 auto; color:var(--ink); font-size:.9rem; line-height:1.6; }
.hrv6-g{ display:grid; gap:7px; } .hrv6-two{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:7px; }
.hrv6-bx{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:6px 10px; transition:border-color .4s, background .4s, opacity .4s; }
.hrv6-bx b.hrv6-t{ display:block; color:var(--fig-k); font-size:.95rem; }
.hrv6-bx.hrv6-on{ border-color:var(--fig-k); box-shadow:0 0 0 1px var(--fig-k); }
.hrv6-bx.hrv6-bad{ border-color:var(--pen); background:color-mix(in srgb, var(--pen) 9%, var(--paper)); } .hrv6-bx.hrv6-bad b.hrv6-t{ color:var(--pen); }
.hrv6-bx.hrv6-good{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 10%, var(--paper)); } .hrv6-bx.hrv6-good b.hrv6-t{ color:var(--ok); }
.hrv6-dn{ text-align:center; color:var(--fig-k); font-size:1.05rem; line-height:1; margin:0; }
.hrv6-mu{ color:var(--graphite); font-size:.84rem; margin:0; } .hrv6-dim{ transition:opacity .5s; } .hrv6-dim.hrv6-off{ opacity:.28; }
.hrv6-pick{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:6px; } .hrv6-pick.hrv6-p3{ grid-template-columns:repeat(3, minmax(0,1fr)); }
.hrv6-pick button{ font:700 .88rem/1.4 inherit; font-family:inherit; min-height:42px; padding:4px 5px; border-radius:9px; border:1.5px solid var(--fig-k); background:var(--paper); color:var(--ink); cursor:pointer; }
.hrv6-pick button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; } .hrv6-pick button:disabled{ opacity:.45; cursor:default; }
.hrv6-sw{ display:grid; grid-template-columns:46px minmax(0,1fr); gap:9px; align-items:center; width:100%; text-align:right; font:inherit; font-family:inherit; color:var(--ink); border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:6px 9px; cursor:pointer; min-height:44px; }
.hrv6-sw i{ position:relative; width:44px; height:24px; border-radius:99px; background:var(--faint); transition:background .25s; } .hrv6-sw i::after{ content:""; position:absolute; top:3px; right:3px; width:18px; height:18px; border-radius:50%; background:#fff; transition:right .25s; }
.hrv6-sw[aria-pressed="true"]{ border-color:var(--fig-k); } .hrv6-sw[aria-pressed="true"] i{ background:var(--fig-s); } .hrv6-sw[aria-pressed="true"] i::after{ right:23px; }
.hrv6-row{ display:grid; grid-template-columns:52px minmax(0,1fr); gap:8px; align-items:center; border:1.4px solid var(--line); border-radius:8px; background:var(--paper); padding:3px 8px; transition:opacity .4s, border-color .4s; } .hrv6-row > b{ color:var(--fig-k); font-size:.95rem; text-align:center; }
.hrv6-row.hrv6-on{ border-color:var(--fig-k); box-shadow:0 0 0 1px var(--fig-k); } .hrv6-row.hrv6-off{ opacity:.25; }
.hrv6-ln{ display:grid; grid-template-columns:minmax(0,1fr) auto; gap:8px; align-items:center; border-right:5px solid var(--fig-k); border-radius:4px; background:var(--paper); padding:5px 9px; font-size:.86rem; transition:border-color .4s; } .hrv6-ln em{ font-style:normal; font-weight:700; font-size:.8rem; color:var(--fig-k); }
.hrv6-ln.hrv6-r{ border-color:var(--pen); } .hrv6-ln.hrv6-r em{ color:var(--pen); }
.hrv6-chip{ display:inline-block; border-radius:99px; padding:1px 10px; font-weight:700; font-size:.82rem; border:1.4px solid currentColor; } .hrv6-chip.hrv6-y{ color:var(--ok); } .hrv6-chip.hrv6-n{ color:var(--pen); }
.hrv6-cp{ display:grid; grid-template-columns:minmax(0,1fr) auto; gap:8px; align-items:center; border:1.4px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 9px; }
.hrv6-wk{ display:grid; grid-template-columns:repeat(13, minmax(0,1fr)); gap:3px; } .hrv6-wk i{ height:15px; border-radius:3px; background:var(--paper); border:1.2px solid var(--faint); transition:background .4s; } .hrv6-wk i.hrv6-x{ background:var(--fig-s); border-color:transparent; }
.hrv6-ax{ position:relative; height:74px; margin:0 14px; } .hrv6-ax::before{ content:""; position:absolute; right:0; left:0; top:40px; height:3px; border-radius:2px; background:var(--line); }
.hrv6-ax span{ position:absolute; top:52px; transform:translateX(50%); font-size:.78rem; color:var(--graphite); } .hrv6-ax i{ position:absolute; top:24px; transform:translateX(50%); width:19px; height:25px; border-radius:3px; background:var(--fig-s); box-shadow:inset 0 0 0 2px var(--paper), 0 0 0 1.6px var(--fig-s); } .hrv6-ax i.hrv6-sm{ top:32px; width:13px; height:17px; background:var(--paper); }
.hrv6-ax b{ position:absolute; top:-2px; transform:translateX(50%); font-size:.8rem; color:var(--fig-k); white-space:nowrap; }
.hrv6-st{ display:grid; grid-template-columns:repeat(8, minmax(0,1fr)); gap:5px; } .hrv6-st i{ height:22px; border-radius:5px; border:1.6px solid var(--graphite); background:var(--paper); transition:background .4s; } .hrv6-st i.hrv6-m{ border-color:var(--fig-k); border-width:2.6px; } .hrv6-st i.hrv6-x{ background:var(--fig-s); }
@media (prefers-reduced-motion: reduce){ .hrv6-bx, .hrv6-row, .hrv6-dim, .hrv6-ln, .hrv6-wk i, .hrv6-st i, .hrv6-sw i, .hrv6-sw i::after{ transition:none; } }
`;
  if (!document.getElementById('hrv6-css')) { const s = document.createElement('style'); s.id = 'hrv6-css'; s.textContent = CSS; document.head.appendChild(s); }
  // the kit's Bar is English and left to right; this one reads right to left (the aria-labels stay the ones the site and the tests know)
  const Bar = ({ n, i, ctl }) => html`<div className="fig-bar"><div className="fig-dots" aria-hidden="true">${Array.from({ length: n }, (_, j) => html`<i key=${j} className=${j <= i ? 'on' : ''}></i>`)}</div><span className="grow"></span>
    <button className="fig-btn" onClick=${() => ctl.go(Math.max(0, i - 1))} disabled=${i === 0} aria-label="Previous step">السابق</button>
    <button className="fig-btn solid" onClick=${() => ctl.go(Math.min(n - 1, i + 1))} disabled=${i === n - 1} aria-label="Next step">التالي</button>
    <button className="fig-btn" onClick=${ctl.replay} aria-label="من الأول" title="من الأول">↻</button></div>`;
  const Fg = ({ children, cap, ar, bar }) => html`<figure className="fig hrv6-f" dir="rtl" lang="ar"><div className="fig-stage">${children}</div>${cap && html`<${Cap} en=${cap[0]} ar=${cap[1]} showAr=${ar} />`}${bar}</figure>`;
  const Bx = ({ t, cls, children }) => html`<div className=${'hrv6-bx' + (cls ? ' hrv6-' + cls : '')}>${t && html`<b className="hrv6-t">${t}</b>`}${children}</div>`;
  const Sw = ({ on, flip, children }) => html`<button className="hrv6-sw" aria-pressed=${String(on)} onClick=${flip}><i></i><span>${children}</span></button>`;
  const dim = on => 'hrv6-dim' + (on ? '' : ' hrv6-off');

  /* ── section 0: the seven bodies in the order of their treaties ── */
  const BYDATE = [['1965', 'لجنة القضاء على التمييز العنصري', 'CERD'], ['1966', 'اللجنة المعنية بحقوق الإنسان', 'HRC'], ['1966', 'لجنة الحقوق الاقتصادية والاجتماعية والثقافية', 'CESCR'], ['1979', 'لجنة القضاء على التمييز ضد المرأة', 'CEDAW'], ['1984', 'لجنة مناهضة التعذيب', 'CAT'], ['1989', 'لجنة حقوق الطفل', 'CRC'], ['1990', 'لجنة العمال المهاجرين', 'CMW']];
  function Bodies({ ar }) {
    const steps = [
      ['<b>21 ديسمبر 1965:</b> الاتفاقية الدولية للقضاء على جميع أشكال <b>التمييز العنصري</b>.', 'هنا الترتيب بالتاريخ مش بترتيب الكتاب. العنصرية هي البداية.'],
      ['<b>16 ديسمبر 1966:</b> العهدان الدوليان معاً، ولكل عهد لجنة: <b>المعنية بحقوق الإنسان</b> للحقوق المدنية والسياسية، ولجنة <b>الحقوق الاقتصادية والاجتماعية والثقافية</b>.', 'عهدين في يوم واحد، بس لجنتين مختلفتين.'],
      ['<b>18 ديسمبر 1979:</b> اتفاقية القضاء على جميع أشكال <b>التمييز ضد المرأة</b>.', 'بعد العهدين بـ 13 سنة جت اتفاقية المرأة.'],
      ['<b>10 ديسمبر 1984:</b> اتفاقية <b>مناهضة التعذيب</b>.', 'لاحظ اليوم: 10 ديسمبر هو نفسه يوم الإعلان العالمي.'],
      ['<b>20 نوفمبر 1989:</b> اتفاقية <b>حقوق الطفل</b>.', 'الوحيدة اللي في نوفمبر، والباقي كله ديسمبر.'],
      ['<b>18 ديسمبر 1990:</b> اتفاقية حماية حقوق جميع <b>العمال المهاجرين</b> وأفراد أسرهم. فاكتملت الهيئات السبع.', 'دي الأخيرة، ونفاذها اتأخر لحد 2003.']
    ];
    const [i, ctl] = useSteps(steps.length, 3200), upto = [0, 2, 3, 4, 5, 6][i];
    return html`<${Fg} ar=${ar} cap=${steps[i]} bar=${html`<${Bar} n=${steps.length} i=${i} ctl=${ctl} />`}><div className="hrv6-w hrv6-g" style=${{ gap: '5px' }}>
      ${BYDATE.map((b, j) => html`<div key=${j} className=${'hrv6-row' + (j > upto ? ' hrv6-off' : j === upto || (i === 1 && j === 1) ? ' hrv6-on' : '')}><b>${b[0]}</b><span>${b[1]} <bdi dir="ltr" style=${{ color: 'var(--graphite)', fontSize: '.8rem' }}>${b[2]}</bdi></span></div>`)}
    </div></${Fg}>`;
  }

  /* ── section 1: whose text is printed under the wrong title ── */
  const LINES = [['اتفاقية 1984 والدورة الأولى 1988', 'ص 87', 0], ['عشرة خبراء ومكتب اللجنة', 'ص ⁦87-88⁩', 0], ['دورتان عاديتان في جنيف', 'ص 88', 0], ['بلاغات الدول بموجب «العهد»', 'ص 88', 1], ['البروتوكولان الأول والثاني', 'ص ⁦88-89⁩', 1], ['ثلاث دورات في السنة', 'ص 90', 1], ['التعليقات العامة وأهدافها', 'ص ⁦90-91⁩', 1]];
  function Misprint({ ar }) {
    const [k, setK] = useState(0), row = l => html`<div key=${l[0]} className=${'hrv6-ln' + (k && l[2] ? ' hrv6-r' : '')}><span>${l[0]}</span><em>${l[1].replace('ص ', 'ص\u00a0').replace('-', ' و')}</em></div>`;
    return html`<${Fg} ar=${ar} cap=${k ? ['الموضوع الصحيح: ثلاثة أسطر للجنة مناهضة التعذيب، والباقي <b>للجنة المعنية بحقوق الإنسان</b>\u00a0‡', 'أول ما تقابل كلمة «العهد» اعرف إن الكلام اتنقل للجنة تانية.'] : ['كما طبع في الكتاب: كل هذه الفقرات تحت عنوان واحد هو <b>«أولاً: لجنة مناهضة التعذيب»</b>.', 'شكلها كلها عن التعذيب. دوس على «الصحيح» وشوف.']}><div className="hrv6-w hrv6-g">
      <div className="hrv6-pick" role="group" aria-label="المطبوع أو الصحيح"><button aria-pressed=${String(k === 0)} onClick=${() => setK(0)}>كما طبع</button><button aria-pressed=${String(k === 1)} onClick=${() => setK(1)}>الصحيح</button></div>
      <${Bx} t=${k ? 'لجنة مناهضة التعذيب' : 'أولاً: لجنة مناهضة التعذيب'} />
      ${LINES.slice(0, 3).map(row)}
      ${k === 1 && html`<${Bx} t="اللجنة المعنية بحقوق الإنسان" cls="bad" />`}
      ${LINES.slice(3).map(row)}
    </div></${Fg}>`;
  }

  /* ── section 3: a state complains about a state, two declarations are needed ── */
  function TwoKeys({ ar }) {
    const [a, setA] = useState(true), [b, setB] = useState(false), ok = a && b;
    return html`<${Fg} ar=${ar} cap=${ok ? ['<b>المادة 41 من العهد:</b> أصدرت الدولتان كلتاهما إعلان الاعتراف باختصاص اللجنة، فتستلم البلاغ وتدرسه.', 'المفتاحين مع بعض فتحوا الباب.'] : ['الشرط أن تكون <b>الدولتان كلتاهما</b> قد أصدرتا إعلاناً تعترفان فيه باختصاص اللجنة. جرّب المفتاحين.', 'باب بمفتاحين: مفتاح واحد مش كفاية، أيًا كان مع مين.']}><div className="hrv6-w hrv6-g">
      <${Bx} t="البلاغ">دولة طرف تقول إن دولة طرفاً أخرى لا تفي بالتزاماتها في العهد</${Bx}>
      <${Sw} on=${a} flip=${() => setA(!a)}><b>الدولة الشاكية</b> أصدرت الإعلان</${Sw}>
      <${Sw} on=${b} flip=${() => setB(!b)}><b>الدولة المشكو منها</b> أصدرت الإعلان</${Sw}>
      <p className="hrv6-dn" aria-hidden="true">▼</p>
      <${Bx} t=${ok ? 'اللجنة مختصة' : 'اللجنة غير مختصة'} cls=${ok ? 'good' : 'bad'}><div style=${{ minHeight: '3.2em' }}>${ok ? 'تستلم البلاغ وتدرسه.' : !a && !b ? 'لم تصدر أي من الدولتين الإعلان.' : a ? 'المشكو منها لم تعترف بالاختصاص، فلا يكفي إعلان الشاكية.' : 'الشاكية نفسها لم تعترف بالاختصاص، فلا يحق لها أن تشكو غيرها هنا.'}</div></${Bx}>
    </div></${Fg}>`;
  }

  /* ── section 5: the only committee born from a council resolution ── */
  function Ecosoc({ ar }) {
    const steps = [
      ['<b>لم ينص العهد</b> على تشكيل لجنة للإشراف، بل أوكل المهمة إلى <b>المجلس الاقتصادي والاجتماعي</b>.', 'باقي اللجان مكتوبة في اتفاقياتها، ودي لأ.'],
      ['استعان المجلس أولاً <b>بفريق عامل أثناء الدورات</b>، يتكون من <b>مندوبين</b> لدى المجلس.', 'أول محاولة: مندوبين.'],
      ['ثم صار الفريق من <b>خبراء حكوميين</b>.', 'تاني محاولة: خبراء، بس تبع الحكومات.'],
      ['خلص المجلس إلى أن هذه الترتيبات <b>غير مرضية</b>.', 'المحاولتين ما نفعوش.'],
      ['فأصدر <b>القرار رقم 17 لسنة 1985 المؤرخ 28 مايو 1985</b> بإنشاء اللجنة.', 'اللجنة جت بقرار من المجلس، والقرار ده هو إجابة سؤال «كيف نشأت؟».'],
      ['وتتشكل من <b>18</b> خبيراً يعملون بصفتهم الشخصية، ترشحهم الدول الأطراف <b>وينتخبهم المجلس</b> بالاقتراع السري.', 'الدول بترشح، والمجلس هو اللي بينتخب.']
    ];
    const [i, ctl] = useSteps(steps.length, 3400);
    return html`<${Fg} ar=${ar} cap=${steps[i]} bar=${html`<${Bar} n=${steps.length} i=${i} ctl=${ctl} />`}><div className="hrv6-w hrv6-g" style=${{ gap: '6px' }}>
      <${Bx} t="العهد الدولي" cls=${i === 0 ? 'on' : ''}>لا ينص على لجنة، ويوكل المهمة إلى المجلس</${Bx}>
      <p className="hrv6-dn" aria-hidden="true">▼</p>
      <${Bx} t="المجلس الاقتصادي والاجتماعي" cls=${i === 0 ? 'on' : ''}><div className="hrv6-two" style=${{ marginTop: '4px' }}>
        <div className=${dim(i >= 1)}><${Bx} cls=${i >= 3 ? 'bad' : i === 1 ? 'on' : ''}>فريق من <b>مندوبين</b></${Bx}></div><div className=${dim(i >= 2)}><${Bx} cls=${i >= 3 ? 'bad' : i === 2 ? 'on' : ''}>ثم <b>خبراء حكوميين</b></${Bx}></div></div>
        <p style=${{ margin: '4px 0 0', textAlign: 'center', fontWeight: 700, color: 'var(--pen)', visibility: i >= 3 ? 'visible' : 'hidden' }}>ترتيبات غير مرضية</p></${Bx}>
      <p className=${'hrv6-dn ' + dim(i >= 4)} aria-hidden="true">▼</p>
      <div className=${dim(i >= 4)}><${Bx} t="القرار 17 لسنة 1985" cls=${i >= 4 ? 'good' : ''}><span style=${{ visibility: i >= 5 ? 'visible' : 'hidden' }}>لجنة من 18 خبيراً، ينتخبهم المجلس</span></${Bx}></div>
    </div></${Fg}>`;
  }

  /* ── section 8: two weeks in Article 20 against two sessions of three weeks ── */
  function Weeks({ ar }) {
    const steps = [
      ['تنص <b>المادة 20</b> على أن تجتمع اللجنة عادة مدة <b>لا تزيد على أسبوعين سنوياً</b>.', 'كل مربع أسبوع، والسنة 52 أسبوع. الملون هو وقت اللجنة.'],
      ['ترتب على ذلك <b>تراكم التقارير</b> التي يجب أن تنظر فيها اللجنة.', 'الوقت قليل والدول كتير، فالورق اتكوّم.'],
      ['اعتمد اجتماع الدول الأطراف <b>تعديلاً للمادة 20</b> لم يدخل حيز التنفيذ بعد (وقت تأليف الكتاب).', 'حاولوا يغيروا النص نفسه، بس التعديل لسه ما اشتغلش.'],
      ['فحصلت اللجنة على <b>إذن من الجمعية العامة</b> بعقد <b>دورتين، كل منهما ثلاثة أسابيع</b>، غالباً في فبراير ويوليو <b>بنيويورك</b>.', 'من أسبوعين لستة. ومكان المربعات تقريبي من عندنا.']
    ];
    const [i, ctl] = useSteps(steps.length, 4000), on = j => i < 3 ? j === 5 || j === 6 : (j >= 5 && j <= 7) || (j >= 27 && j <= 29);
    return html`<${Fg} ar=${ar} cap=${steps[i]} bar=${html`<${Bar} n=${steps.length} i=${i} ctl=${ctl} />`}><div className="hrv6-w hrv6-g">
      <div className="hrv6-wk" role="img" aria-label=${i < 3 ? 'أسبوعان من 52' : 'دورتان، ستة أسابيع من 52'}>${Array.from({ length: 52 }, (_, j) => html`<i key=${j} className=${on(j) ? 'hrv6-x' : ''}></i>`)}</div>
      <p className="hrv6-mu" style=${{ textAlign: 'center' }}>${i < 3 ? 'المدة: أسبوعان من 52' : 'المدة: دورتان × 3 أسابيع = 6 أسابيع'}</p>
      <${Bx} t="نص المادة 20" cls=${i === 0 ? 'on' : ''}>لا تزيد على أسبوعين سنوياً</${Bx}>
      <div className="hrv6-two"><div className=${dim(i >= 1)} style=${{ display: 'grid' }}><${Bx} t="المشكلة" cls=${i >= 1 ? 'bad' : ''}>تراكم التقارير</${Bx}></div><div className=${dim(i >= 2)} style=${{ display: 'grid' }}><${Bx} t="التعديل" cls=${i === 2 ? 'on' : ''}>لم ينفذ بعد</${Bx}></div></div>
      <div className=${dim(i >= 3)}><${Bx} t="إذن الجمعية العامة" cls=${i >= 3 ? 'good' : ''}>دورتان: فبراير ويوليو، بنيويورك</${Bx}></div>
    </div></${Fg}>`;
  }

  /* ── section 9: what the committee against torture may do for this state ── */
  function Inquiry({ ar }) {
    const [a, setA] = useState(false), [o, setO] = useState(false), [q, setQ] = useState(false);
    const C = [['فحص التقارير', true, ''], ['حل ودي بين دولتين', a && o, a ? 'ينقص اعتراف الدولة الأخرى' : o ? 'ينقص اعتراف هذه الدولة' : 'ينقص اعتراف الدولتين'], ['بلاغات الأفراد', a, 'لم تعترف الدولة بالاختصاص'], ['التحقيق السري', !q, 'أعلنت الدولة أنها لا تعترف به']];
    return html`<${Fg} ar=${ar} cap=${q ? ['لأي دولة <b>وقت التوقيع أو التصديق أو الانضمام</b> أن تعلن أنها لا تعترف بالتحقيق السري، فلا تمارسه اللجنة بشأنها.', 'الإعلان ده قفل التحقيق بس. التقارير لسه مطلوبة.'] : ['الشكاوى تحتاج إلى <b>اعتراف</b> الدولة، والتحقيق السري قائم <b>ما لم تعلن</b> أنها لا تعترف به.', 'الشكاوى مقفولة لحد ما الدولة توافق، والتحقيق مفتوح لحد ما الدولة ترفض.']}><div className="hrv6-w hrv6-g" style=${{ gap: '6px' }}>
      <${Sw} on=${a} flip=${() => setA(!a)}>الدولة <b>تعترف</b> باختصاص الشكاوى</${Sw}>
      <${Sw} on=${o} flip=${() => setO(!o)}>الدولة <b>الأخرى</b> تعترف به أيضاً</${Sw}>
      <${Sw} on=${q} flip=${() => setQ(!q)}>أعلنت أنها <b>لا تعترف</b> بالتحقيق السري</${Sw}>
      ${C.map((c, j) => html`<div key=${j} className="hrv6-cp"><span><b>${j + 1}. ${c[0]}</b><br/><span className="hrv6-mu">${c[1] ? 'تمارسه اللجنة' : c[2]}</span></span><span className=${'hrv6-chip ' + (c[1] ? 'hrv6-y' : 'hrv6-n')}>${c[1] ? 'نعم' : 'لا'}</span></div>`)}
      <p className="hrv6-mu">جمعنا الاعتراف بنوعي الشكاوى في مفتاح واحد للتبسيط.</p>
    </div></${Fg}>`;
  }

  /* ── section 11: an individual's letter to the committee on migrant workers ── */
  function Migrant({ ar }) {
    const steps = [
      ['<b>الشرط الأول:</b> أن تكون الدولة طرفاً في الاتفاقية، وأصدرت إعلاناً تعترف فيه باختصاص اللجنة في رسائل الأفراد.', 'من غير إعلان الدولة الرسالة تقف هنا.'],
      ['<b>الشرط الثاني:</b> أن تتأكد اللجنة أن المسألة لم تبحث ولا يجري بحثها في <b>إطار دولي آخر</b>، وأن سبل الانتصاف المحلية <b>قد استنفدت</b>.', 'مش في مكانين دوليين، وبعد ما محاكم البلد تخلص.'],
      ['توجه اللجنة <b>نظر الدولة</b> إلى الشكوى.', 'أول خطوة بعد القبول: اللجنة تبلّغ الدولة.'],
      ['تقدم الدولة <b>تفسيرات أو بيانات كتابية في غضون ستة أشهر</b>، مع ما اتخذته من إجراءات لعلاج الأمر.', 'الرد مكتوب، والمهلة ست شهور.'],
      ['تنظر اللجنة في الرسالة في ضوء جميع المعلومات، في <b>جلسات مغلقة</b>.', 'بتقرا كلام الطرفين والباب مقفول.'],
      ['تحيل اللجنة <b>آراءها إلى الدولة وإلى الأفراد</b>.', 'الرأي بيوصل للاتنين، مش للدولة بس.']
    ];
    const S = ['الدولة أصدرت الإعلان', 'لا بحث دولي آخر، والمحلي استنفد', 'توجيه نظر الدولة', 'رد كتابي خلال ستة أشهر', 'جلسات مغلقة', 'الآراء إلى الدولة والأفراد'];
    const [i, ctl] = useSteps(steps.length, 3800), row = j => html`<div key=${j} className=${'hrv6-row' + (j > i ? ' hrv6-off' : j === i ? ' hrv6-on' : '')} style=${{ gridTemplateColumns: '26px minmax(0,1fr)', padding: '5px 9px' }}><b>${j < i ? '✓' : j < 2 ? j + 1 : j - 1}</b><span>${S[j]}</span></div>`;
    return html`<${Fg} ar=${ar} cap=${steps[i]} bar=${html`<${Bar} n=${steps.length} i=${i} ctl=${ctl} />`}><div className="hrv6-w hrv6-g" style=${{ gap: '5px' }}>
      <b>شرطا القبول</b>${[0, 1].map(row)}<b>خطوات النظر</b>${[2, 3, 4, 5].map(row)}
    </div></${Fg}>`;
  }

  /* ── section 12: when is the next report due, on one time axis ── */
  const DUE = [['الاقتصادية', [2, 7, 12], 'أولي خلال <b>سنتين</b>، ثم كل <b>خمس</b> سنوات. وللجنة أن تقلص فترة الخمس سنوات.', 'اتنين وبعدين خمسة، زي الطفل بالظبط.'], ['الطفل', [2, 7, 12], 'خلال <b>عامين</b>، ثم كل <b>خمس</b> سنوات.', 'نفس مواعيد الاقتصادية.'], ['المرأة', [1, 5, 9], 'خلال <b>سنة</b>، ثم كل <b>أربع</b> سنوات وكلما طلبت اللجنة ذلك.', 'واحد وبعدين أربعة، زي التعذيب.'], ['التعذيب', [1, 5, 9], 'أولي خلال <b>سنة واحدة</b>، ثم كل <b>أربع</b> سنوات.', 'نفس مواعيد المرأة.'], ['العمال', [1, 6, 11], 'خلال <b>سنة</b>، ثم كل <b>خمس</b> سنوات وكلما طلبت اللجنة ذلك.', 'الخليط الوحيد: سنة وبعدين خمسة.'], ['العنصري', [0, 4, 8, 12], 'تقارير <b>شاملة كل أربع سنوات</b>، وتقارير استكمالية <b>موجزة</b> على فترات متخللة مدتها <b>سنتان</b>.', 'الكبير شامل والصغير موجز. وبدأنا الرسم من تقرير شامل، عشان الكتاب ما حددش موعد أول تقرير.']];
  function Due({ ar }) {
    const [k, setK] = useState(0), d = DUE[k], race = k === 5, at = y => (y / 12 * 100) + '%', small = [2, 6, 10];
    return html`<${Fg} ar=${ar} cap=${[d[2], d[3]]}><div className="hrv6-w hrv6-g">
      <div className="hrv6-pick hrv6-p3" role="group" aria-label="اختر اللجنة">${DUE.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x[0]}</button>`)}</div>
      <div className="hrv6-bx" style=${{ padding: '10px 4px 4px' }}><div className="hrv6-ax" role="img" aria-label=${'التقارير في السنوات ' + d[1].join('، ')}>
        ${d[1].map(y => html`<b key=${'b' + y} style=${{ right: at(y) }}>${y}</b>`)}${d[1].map(y => html`<i key=${'i' + y} style=${{ right: at(y) }}></i>`)}
        ${race && small.map(y => html`<i key=${'s' + y} className="hrv6-sm" style=${{ right: at(y) }}></i>`)}
        ${[0, 2, 4, 6, 8, 10, 12].map(y => html`<span key=${y} style=${{ right: at(y) }}>${y}</span>`)}</div>
        <p className="hrv6-mu" style=${{ textAlign: 'center' }}>${race ? 'السنوات بعد تقرير شامل' : 'السنوات بعد بدء نفاذ الاتفاقية بالنسبة للدولة'}</p></div>
      <p className="hrv6-mu" style=${{ minHeight: '3.2em' }}>${race ? 'المستطيل الكبير تقرير شامل، والصغير الفارغ تقرير موجز.' : 'كل مستطيل هو آخر موعد لتقرير، والرقم فوقه هو السنة.'}</p>
      <${Bx}><b>المعنية بحقوق الإنسان:</b> لا يحدد الكتاب المدة.</${Bx}>
    </div></${Fg}>`;
  }

  /* ── section 12: one clue, which committee? ── */
  const WHO6 = ['حقوق الإنسان', 'الاقتصادية', 'الطفل', 'المرأة', 'التعذيب', 'العنصري', 'العمال'];
  const CLUE = [['عددنا 23 خبيراً', 3, 'العدد 23 لا يتكرر في أي لجنة أخرى.'], ['أنشأنا قرار من المجلس سنة 1985', 1, 'القرار رقم 17، لأن العهد لم ينص على لجنة.'], ['أول هيئة إشرافية تنشأ بمعاهدة دولية لحقوق الإنسان', 5, 'اتفاقية 1965 التي دخلت النفاذ 1969.'], ['نجري تحقيقاً سرياً', 4, 'عن تعذيب يمارس على نحو منظم.'], ['نجتمع ثلاث دورات في السنة', 0, 'مارس ويوليو ونوفمبر، كل دورة ثلاثة أسابيع.'], ['أنشأتنا المادة 43', 2, 'من اتفاقية حقوق الطفل.'], ['أنشأتنا المادة 72', 6, 'وبدأ نفاذ الاتفاقية في الأول من يوليو 2003.'], ['نخصص يوماً للمناقشة العامة', 1, 'في كل دورة، منذ الدورة الثالثة 1989.'], ['المادة 20 تحدد مدة اجتماعنا', 3, 'لا تزيد على أسبوعين سنوياً.'], ['نبدي الرأي في التماسات أقاليم الوصاية', 5, 'وهو البند الرابع من الاختصاصات.']];
  function WhoAmI({ ar }) {
    const [k, setK] = useState(0), [miss, setMiss] = useState(-1), [first, setFirst] = useState(0), done = k >= CLUE.length, c = CLUE[Math.min(k, 9)];
    const pick = j => { if (done) return; if (j === c[1]) { if (miss < 0) setFirst(first + 1); setMiss(-1); setK(k + 1); } else setMiss(j); };
    return html`<${Fg} ar=${ar} cap=${done ? ['انتهت الدلائل العشرة.', 'اللي غلطت فيه ارجع لقسمه وراجع رقمه.'] : ['اقرأ الدليل ثم اختر اللجنة التي ينطبق عليها.', 'عشر جمل، وكل جملة ليها لجنة واحدة بس.']}><div className="hrv6-w hrv6-g">
      <div className="hrv6-bx hrv6-on" aria-live="polite" style=${{ textAlign: 'center', minHeight: '5.2em', display: 'grid', alignContent: 'center' }}><span className="hrv6-mu">${done ? 'من أول مرة' : 'الدليل ' + (k + 1) + ' من 10'}</span><b style=${{ fontSize: '1rem' }}>${done ? first + ' من 10' : '«' + c[0] + '»'}</b></div>
      <div className="hrv6-pick hrv6-p3">${WHO6.map((w, j) => html`<button key=${j} disabled=${done} onClick=${() => pick(j)}>${w}</button>`)}</div>
      <p style=${{ margin: 0, minHeight: '3.3em' }}>${miss >= 0 ? html`<b style=${{ color: 'var(--pen)' }}>ليست ${WHO6[miss]}.</b> جرّب لجنة أخرى.` : k > 0 ? html`<b style=${{ color: 'var(--ok)' }}>صحيح: ${WHO6[CLUE[k - 1][1]]}.</b> ${CLUE[k - 1][2]}` : ''}</p>
      ${done && html`<div><button className="fig-btn" onClick=${() => { setK(0); setMiss(-1); setFirst(0); }}>من الأول</button></div>`}
    </div></${Fg}>`;
  }

  /* ── section 13: a treaty body sees its parties, the Council sees every member ── */
  const PARTY = [0, 1, 3, 4, 6, 7, 9, 10, 12, 14, 15, 17, 18, 20, 21, 23];
  function Scope({ ar }) {
    const [k, setK] = useState(0), CAP = [
      ['كل مربع دولة عضو في الأمم المتحدة، والإطار الملون للدول الأطراف في اتفاقية معينة (الأعداد مثال من عندنا).', 'نفس الـ 24 دولة. دوس على كل جهة وشوف بتراقب مين.'],
      ['<b>اللجنة التعاهدية</b> تراقب <b>الدول الأطراف في اتفاقيتها فقط</b> (ص 43 و87).', 'اللي ما وقعش على الاتفاقية بره شغل اللجنة.'],
      ['<b>مجلس حقوق الإنسان</b> جهاز عام، والاستعراض الدوري الشامل يفحص <b>جميع</b> الدول الأعضاء دون استثناء ‡', 'المجلس بيلف على الكل بالدور، وقّع أو ما وقعش ‡'],
      ['شكاوى الأفراد لا تنظر <b>تلقائياً</b>: يلزم أن تقبل الدولة الاختصاص. والملون هنا أطراف قبلت (مثال من عندنا).', 'حتى الدول الأطراف، مش كلهم قبلوا الشكاوى الفردية.']];
    const lit = j => k === 2 || (k === 1 && PARTY.includes(j)) || (k === 3 && PARTY.includes(j) && j % 3 === 0);
    return html`<${Fg} ar=${ar} cap=${CAP[k]}><div className="hrv6-w hrv6-g">
      <div className="hrv6-pick" role="group" aria-label="من يراقب؟">${[['الدول', 0], ['لجنة تعاهدية', 1], ['مجلس حقوق الإنسان', 2], ['شكاوى الأفراد', 3]].map(b => html`<button key=${b[1]} aria-pressed=${String(k === b[1])} onClick=${() => setK(b[1])}>${b[0]}</button>`)}</div>
      <div className="hrv6-st" role="img" aria-label=${['24 دولة، منها 16 أطراف', '16 دولة طرف', 'كل الدول 24', 'الأطراف التي قبلت الشكاوى'][k]}>${Array.from({ length: 24 }, (_, j) => html`<i key=${j} className=${(PARTY.includes(j) ? 'hrv6-m' : '') + (lit(j) ? ' hrv6-x' : '')}></i>`)}</div>
      <${Bx} t=${['24 دولة عضواً، منها 16 دولة طرفاً', 'تراقب 16 من 24', 'يفحص 24 من 24', 'تنظر شكاوى ' + PARTY.filter(j => j % 3 === 0).length + ' من 24'][k]} cls=${k ? 'on' : ''}><div style=${{ minHeight: '3.2em' }}>${['اختر جهة لترى الدول التي تشملها.', 'تنشأ لمتابعة اتفاقية معينة.', 'أنشأته الجمعية العامة عام 2006 ومقره جنيف ‡', 'بعد استنفاد سبل الانتصاف المحلية أيضاً.'][k]}</div></${Bx}>
    </div></${Fg}>`;
  }
  Object.assign(window.FIGS, { 'hr-bodies': Bodies, 'hr-misprint': Misprint, 'hr-twokeys': TwoKeys, 'hr-ecosoc': Ecosoc, 'hr-weeks': Weeks, 'hr-inquiry': Inquiry, 'hr-migrant': Migrant, 'hr-due': Due, 'hr-whoami': WhoAmI, 'hr-scope': Scope });
})();

/* ── part L7 ── */
/* ── part L7 ── */
// Human Rights visuals, Lecture 7 (limits on human rights, the United States after September 2001, the International Criminal Court). Arabic only, right to left.
// Captions: the first line is the book's formal wording, the second (shown with the Arabic layer) is the short Egyptian explanation. Everything comes from the lecture's notes; our own examples say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, pop, calm } = window.FIGKIT;
  const CSS = `
.hrv7-f{ direction:rtl; text-align:right; font-family:"IBM Plex Sans Arabic", "Noto Sans Arabic", "Segoe UI", Tahoma, sans-serif; }
.hrv7-f .fig-cap{ line-height:1.75; } .hrv7-f .fig-btn{ font-family:inherit; }
.hrv7-f .fig-bar .fig-dots{ gap:4px; } .hrv7-f .fig-bar .fig-btn{ padding-left:11px; padding-right:11px; }
.hrv7-f .hrv7-ck b{ background:none !important; }
.hrv7-f .fig-stage{ padding:14px 10px 12px; }
.hrv7-w{ max-width:480px; margin:0 auto; color:var(--ink); font-size:.9rem; line-height:1.6; }
.hrv7-g{ display:grid; gap:7px; } .hrv7-two{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:7px; }
.hrv7-bx{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:6px 10px; transition:border-color .4s, background .4s, opacity .4s; }
.hrv7-bx b.hrv7-t{ display:block; color:var(--fig-k); font-size:.95rem; }
.hrv7-bx.hrv7-on{ border-color:var(--fig-k); box-shadow:0 0 0 1px var(--fig-k); }
.hrv7-bx.hrv7-bad{ border-color:var(--pen); background:color-mix(in srgb, var(--pen) 9%, var(--paper)); } .hrv7-bx.hrv7-bad b.hrv7-t{ color:var(--pen); }
.hrv7-bx.hrv7-good{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 10%, var(--paper)); } .hrv7-bx.hrv7-good b.hrv7-t{ color:var(--ok); }
.hrv7-dim{ transition:opacity .5s; } .hrv7-dim.hrv7-off{ opacity:.28; }
.hrv7-mu{ color:var(--graphite); font-size:.84rem; margin:0; }
.hrv7-chips{ display:flex; flex-wrap:wrap; gap:5px; } .hrv7-chips span{ border:1.4px solid var(--fig-k); border-radius:99px; padding:0 9px; background:var(--paper); font-weight:600; font-size:.85rem; }
.hrv7-chips.hrv7-out span{ border:1.4px dashed var(--graphite); color:var(--graphite); }
.hrv7-pick{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:7px; } .hrv7-pick.hrv7-p3{ grid-template-columns:repeat(3, minmax(0,1fr)); gap:5px; }
.hrv7-pick button{ font:700 .88rem/1.35 inherit; font-family:inherit; min-height:40px; padding:4px 5px; border-radius:9px; border:1.5px solid var(--fig-k); background:var(--paper); color:var(--ink); cursor:pointer; }
.hrv7-pick button:disabled{ cursor:default; opacity:.55; } .hrv7-pick button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; opacity:1; }
.hrv7-pick button.hrv7-ok{ background:var(--paper); color:var(--ink); border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); opacity:1; } .hrv7-pick button.hrv7-no{ background:var(--paper); color:var(--ink); border-color:var(--pen); box-shadow:0 0 0 1.5px var(--pen); opacity:1; }
.hrv7-ck{ display:grid; gap:2px; margin:0; padding:0; list-style:none; } .hrv7-ck li{ display:grid; grid-template-columns:20px minmax(0,1fr); gap:6px; font-size:.86rem; line-height:1.6; margin:0; } .hrv7-ck li::before{ content:none !important; }
.hrv7-ck i{ font-style:normal; font-weight:800; text-align:center; color:var(--ok); } .hrv7-ck li.hrv7-x{ font-weight:700; } .hrv7-ck li.hrv7-x i{ color:var(--pen); }
.hrv7-rw{ display:grid; grid-template-columns:24px minmax(0,1fr); gap:8px; align-items:center; border:1.4px solid var(--fig-k); border-radius:8px; background:var(--paper); padding:3px 8px; font-size:.88rem; line-height:1.55; }
.hrv7-rw i{ font:700 .82rem/22px var(--body); width:22px; height:22px; border-radius:50%; text-align:center; background:var(--fig-s); color:#fff; }
.hrv7-lamp{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); border:1.5px solid var(--line); border-radius:99px; overflow:hidden; text-align:center; font-weight:700; font-size:.88rem; background:var(--paper); }
.hrv7-lamp span{ padding:3px 4px; color:var(--graphite); } .hrv7-lamp span.hrv7-l0{ background:var(--ok); color:#fff; } .hrv7-lamp span.hrv7-l1{ background:var(--pen); color:#fff; }
.hrv7-land{ border:2.5px dashed var(--fig-k); border-radius:14px; padding:7px 9px 9px; background:color-mix(in srgb, var(--fig-k) 8%, var(--paper)); }
.hrv7-land > p{ margin:0 0 4px; text-align:center; font-weight:700; font-size:.88rem; }
.hrv7-man{ text-align:center; border:1.5px solid var(--line); border-radius:10px; background:var(--paper); padding:6px 4px; font-weight:700; transition:border-color .4s; } .hrv7-man svg{ display:block; margin:0 auto 1px; width:58px !important; height:58px !important; } .hrv7-man.hrv7-on{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); }
.hrv7-bar{ display:grid; gap:1px; } .hrv7-bar > span{ font-size:.86rem; line-height:1.5; } .hrv7-bar > div{ height:15px; border-radius:4px; background:color-mix(in srgb, var(--graphite) 14%, transparent); overflow:hidden; }
.hrv7-bar > div > i{ display:block; height:100%; border-radius:4px; background:var(--fig-s); transform-origin:right; animation:hrv7-gr .7s ease-out; } .hrv7-bar > div > i.hrv7-r{ background:var(--pen); } .hrv7-bar > div > i.hrv7-inf{ background:repeating-linear-gradient(-45deg, var(--pen) 0 9px, transparent 9px 14px); }
@keyframes hrv7-gr{ from{ transform:scaleX(0); } }
.hrv7-tl{ position:relative; display:grid; gap:5px; padding-right:22px; } .hrv7-tl::before{ content:""; position:absolute; right:7px; top:10px; bottom:10px; width:2.5px; background:var(--line); }
.hrv7-tl > div{ position:relative; } .hrv7-tl .hrv7-bx{ padding:3px 9px; } .hrv7-tl > div::before{ content:""; position:absolute; right:-20px; top:11px; width:11px; height:11px; border-radius:50%; background:var(--fig-k); border:2.5px solid var(--fig-k); }
.hrv7-org{ border:1.6px solid var(--fig-k); border-radius:10px; padding:5px 7px 7px; background:color-mix(in srgb, var(--fig-k) 8%, var(--paper)); } .hrv7-org > p{ margin:0 0 4px; text-align:center; font-weight:700; font-size:.88rem; }
.hrv7-ask{ text-align:center; font-weight:700; font-size:.94rem; line-height:1.6; border:2px dashed var(--fig-k); border-radius:10px; background:var(--paper); padding:7px 8px; min-height:4.6em; display:grid; align-content:center; }
.hrv7-msg{ margin:0; min-height:3.3em; font-size:.88rem; }
.hrv7-lb{ margin:0 0 3px; font-weight:700; font-size:.86rem; color:var(--fig-k); }
@media (prefers-reduced-motion: reduce){ .hrv7-bar > div > i{ animation:none; } .hrv7-bx, .hrv7-man, .hrv7-dim{ transition:none; } }
`;
  if (!document.getElementById('hrv7-css')) { const s = document.createElement('style'); s.id = 'hrv7-css'; s.textContent = CSS; document.head.appendChild(s); }
  const Bar = ({ n, i, ctl }) => html`<div className="fig-bar"><div className="fig-dots" aria-hidden="true">${Array.from({ length: n }, (_, j) => html`<i key=${j} className=${j <= i ? 'on' : ''}></i>`)}</div><span className="grow"></span>
    <button className="fig-btn" onClick=${() => ctl.go(Math.max(0, i - 1))} disabled=${i === 0} aria-label="Previous step">السابق</button>
    <button className="fig-btn solid" onClick=${() => ctl.go(Math.min(n - 1, i + 1))} disabled=${i === n - 1} aria-label="Next step">التالي</button>
    <button className="fig-btn" onClick=${ctl.replay} aria-label="من الأول" title="من الأول">↻</button></div>`;
  const Fg = ({ children, cap, ar, bar }) => html`<figure className="fig hrv7-f" dir="rtl" lang="ar"><div className="fig-stage">${children}</div>${cap && html`<${Cap} en=${cap[0]} ar=${cap[1]} showAr=${ar} />`}${bar}</figure>`;
  const Bx = ({ t, cls, children }) => html`<div className=${'hrv7-bx' + (cls ? ' hrv7-' + cls : '')}>${t && html`<b className="hrv7-t">${t}</b>`}${children}</div>`;
  const dim = on => 'hrv7-dim' + (on ? '' : ' hrv7-off');
  const Rw = ({ n, children }) => html`<div className="hrv7-rw"><i>${n}</i><span>${children}</span></div>`;

  /* ── section 1: seven invented cases against the conditions of Article 4 ── */
  const COND = ['طوارئ تهدد حياة الأمة', 'معلن قيامها رسمياً', 'في أضيق الحدود', 'لا تنافي التزامات الدولة الأخرى', 'دون تمييز', 'الحق نفسه قابل للتعليق'];
  const CASES = [ // text, index of the broken condition (-1 = allowed), why
    ['زلزال مدمر هدد حياة الأمة. أعلنت الدولة الطوارئ رسمياً، وقيدت التنقل في المنطقة المنكوبة وحدها حتى زوال الخطر.', -1, 'كل الشروط متوفرة، والقيد ينتهي بانتهاء الحالة الطارئة.'],
    ['حرب تهدد حياة الأمة. علقت الدولة بعض الحقوق، لكنها لم تعلن حالة الطوارئ.', 1, 'النص يشترط أن تكون الطوارئ «المعلن قيامها رسمياً».'],
    ['خلاف سياسي عادي بين حزبين. أعلنت الدولة الطوارئ رسمياً، ومنعت الاجتماعات.', 0, 'الإعلان وحده لا يكفي: لا بد من خطر يهدد حياة الأمة.'],
    ['فيضان يهدد حياة الأمة، والطوارئ معلنة. انتهى الخطر بعد شهر، وظلت القيود سنوات.', 2, 'يجب أن يرتبط التعليق بضرورة الموقف وأن ينتهي بانتهاء الحالة الطارئة.'],
    ['وباء يهدد حياة الأمة، والطوارئ معلنة. طبقت الدولة القيود على أتباع دين معين لمجرد دينهم.', 4, 'التمييز بسبب الدين وحده ممنوع حتى في الطوارئ.'],
    ['طوارئ حقيقية ومعلنة، لكن التدبير يخالف التزاماً آخر على الدولة بمقتضى القانون الدولي.', 3, 'النص يشترط عدم منافاة التدابير للالتزامات الأخرى بمقتضى القانون الدولي.'],
    ['طوارئ حقيقية ومعلنة، فأباحت الدولة تعذيب المشتبه فيهم.', 5, 'منع التعذيب من الحقوق التي لا يجوز تعليقها أبداً (الفقرة الثانية).']
  ];
  function Emergency({ ar }) {
    const [k, setK] = useState(0), [p, setP] = useState(null), c = CASES[k], a = c[1] < 0 ? 0 : 1, go = j => { setK((j + CASES.length) % CASES.length); setP(null); };
    return html`<${Fg} ar=${ar} cap=${p == null ? ['هل يجوز هذا التعليق وفق المادة الرابعة من العهد؟ (القضايا أمثلة من عندنا، والشروط من الكتاب.)', 'احكم إنت الأول، وبعدها هتشوف أنهي شرط وقع.'] : [c[2], p === a ? 'حكمك مظبوط. جرّب اللي بعدها.' : 'بص على العلامة ✗ أو على الشروط كلها، وهتعرف ليه.']}
      bar=${html`<div className="fig-bar"><span className="hrv7-mu">القضية ${k + 1} من ${CASES.length}</span><span className="grow"></span><button className="fig-btn" onClick=${() => go(k - 1)}>السابقة</button><button className="fig-btn solid" onClick=${() => go(k + 1)}>القضية التالية</button></div>`}>
      <div className="hrv7-w hrv7-g">
        <div className="hrv7-ask" style=${{ minHeight: '6.6em' }}>${c[0]}</div>
        <div className="hrv7-pick">${['جائز', 'غير جائز'].map((w, j) => html`<button key=${j} disabled=${p != null} className=${p == null ? '' : j === a ? 'hrv7-ok' : j === p ? 'hrv7-no' : ''} onClick=${() => setP(j)}>${w}</button>`)}</div>
        <${Bx} t=${p == null ? 'قائمة الفحص' : a ? 'غير جائز: سقط شرط' : 'جائز: لم يسقط أي شرط'} cls=${p == null ? '' : a ? 'bad' : 'good'}><ul className="hrv7-ck">${COND.map((x, j) => html`<li key=${j} className=${p != null && c[1] === j ? 'hrv7-x' : ''}><i>${p == null ? '؟' : c[1] === j ? '✗' : '✓'}</i><span>${x}</span></li>`)}</ul></${Bx}>
      </div></${Fg}>`;
  }

  /* ── section 2: what the emergency can never touch ── */
  const RED = ['الحق في الحياة', 'عدم التعرض للتعذيب والمعاملة القاسية أو اللاإنسانية أو المهينة', 'عدم الخضوع للرق، وحظر العقوبات الجنائية بأثر رجعي', 'الاعتراف القانوني', 'حرية الفكر والضمير والعقيدة'];
  function Redline({ ar }) {
    const steps = [
      ['في الظروف العادية تلتزم الدولة <b>بجميع</b> حقوق العهد.', 'الوضع الطبيعي: كل الحقوق شغالة.'],
      ['في الطوارئ يجوز تعليق <b>بعض</b> الحقوق في أضيق الحدود، وتبقى حقوق <b>غير قابلة للتعليق</b>.', 'اللي فوق ممكن يتوقف مؤقتاً، واللي تحت الخط الأحمر لأ.'],
      ['القائمة كما في الكتاب، من <b>الفقرة الثانية من المادة الرابعة</b>: خمسة بنود.', 'احفظ الخمسة بالترتيب: حياة، تعذيب، رق، اعتراف، فكر.'],
      ['وأضافت لجنة حقوق الإنسان في <b>يوليو 2001</b>: المعاملة الإنسانية للمعتقلين، والمحاكمة العادلة.', 'الإضافة دي عن المعتقل والمتهم، ومش من نص الفقرة نفسها.'],
      ['ولذلك فعبارة «يجوز تعطيل الحقوق المطلقة في الحروب أو الطوارئ» <b>خاطئة</b> (ميدتيرم 2026/2027).', 'التعذيب والرق والعقيدة تحت الخط الأحمر، يبقى الإجابة خطأ.']
    ];
    const [i, ctl] = useSteps(steps.length, 4200), em = i > 0;
    return html`<${Fg} ar=${ar} cap=${steps[i]} bar=${html`<${Bar} n=${steps.length} i=${i} ctl=${ctl} />`}><div className="hrv7-w hrv7-g">
      <div className="hrv7-lamp"><span className=${em ? '' : 'hrv7-l0'}>ظروف عادية</span><span className=${em ? 'hrv7-l1' : ''}>طوارئ</span></div>
      <${Bx} t=${em ? 'ليست في القائمة، فقد تعلق' : 'سارية'}><div className=${'hrv7-chips' + (em ? ' hrv7-out' : '')}><span>حرية الصحافة</span><span>تكوين الأحزاب</span></div></${Bx}>
      <${Bx} t=${em ? 'الخط الأحمر: لا تعلق أبداً' : 'سارية'} cls=${em ? 'bad' : ''}><div className="hrv7-g" style=${{ gap: '4px' }}>${RED.map((x, j) => html`<div key=${j} className=${dim(i !== 4 || j === 1 || j === 2 || j === 4)}><${Rw} n=${j + 1}>${x}</${Rw}></div>`)}</div></${Bx}>
      ${i >= 3 && html`<div className=${pop(true) + ' ' + dim(i !== 4)}><${Bx} t="إضافة يوليو 2001" cls=${i === 3 ? 'on' : ''}>المعاملة الإنسانية للمعتقلين، والحق في محاكمة عادلة</${Bx}></div>`}
    </div></${Fg}>`;
  }

  /* ── section 3: the citizen and the foreigner under the same law ── */
  const Man = ({ t, on, dash }) => html`<div className=${'hrv7-man' + (on ? ' hrv7-on' : '')}><svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="14" r="8" fill="none" stroke="var(--fig-k)" strokeWidth="2.6" strokeDasharray=${dash ? '4 3' : null}/><path d="M7 40c0-10 6-15 15-15s15 5 15 15" fill="none" stroke="var(--fig-k)" strokeWidth="2.6" strokeLinecap="round" strokeDasharray=${dash ? '4 4' : null}/></svg>${t}</div>`;
  const Chips = ({ items }) => html`<div className="hrv7-chips">${items.map(x => html`<span key=${x}>${x}</span>`)}</div>`;
  function Foreigner({ ar }) {
    const steps = [
      ['<b>المادة الثانية من العهد:</b> تكفل الدولة الحقوق <b>لجميع الأفراد الموجودين في إقليمها والداخلين في ولايتها</b>.', 'العبرة إنك على أرضها، مش إنك معاك جنسيتها.'],
      ['<b>دون أي تمييز</b> بسبب الأسباب المذكورة في المادة الثانية «وغير ذلك من الأسباب».', 'القايمة مفتوحة، والكلام للاتنين زي بعض.'],
      ['<b>المادة 16:</b> لكل إنسان في كل مكان الحق بأن <b>يعترف له بالشخصية القانونية</b>، وهو حق لا يعلق.', 'فمينفعش الدولة تاخد إجراء عشوائي يحرم الأجنبي من حقوقه الأساسية.'],
      ['<b>المادة الرابعة:</b> حتى في الطوارئ لا يجوز أن يكون <b>المبرر الوحيد</b> للتدابير هو أحد هذه الأسس الستة.', 'الطوارئ مش باب خلفي للتمييز.'],
      ['الحقوق المدنية والسياسية تلزم الحكومات <b>بالمعالجة الفورية</b>، أما الاقتصادية والاجتماعية والثقافية فتتطلب <b>«التحقيق التدريجي»</b>.', 'الأولى دلوقتي، والتانية واحدة واحدة.']
    ];
    const [i, ctl] = useSteps(steps.length, 4200);
    return html`<${Fg} ar=${ar} cap=${steps[i]} bar=${html`<${Bar} n=${steps.length} i=${i} ctl=${ctl} />`}><div className="hrv7-w hrv7-g">
      <div className="hrv7-land"><p>إقليم الدولة وولايتها</p><div className="hrv7-two"><${Man} t="مواطن" on=${true} /><${Man} t="أجنبي مقيم" on=${true} dash=${true} /></div></div>
      <div style=${{ minHeight: '10.4em' }}>
      ${i === 0 && html`<${Bx} t="من تشملهم الحماية؟" cls="on">جميع الأفراد، لا المواطنون وحدهم.</${Bx}>`}
      ${i === 1 && html`<${Bx} t="لا تمييز بسبب (المادة 2)" cls="on"><${Chips} items=${['العرق', 'اللون', 'الجنس', 'اللغة', 'الدين', 'الرأي', 'الأصل القومي أو الاجتماعي', 'الثروة', 'النسب']} /></${Bx}>`}
      ${i === 2 && html`<${Bx} t="المادة 16: الشخصية القانونية" cls="on">تحظر على الدول إجراءات تنتهك بشكل <b>عشوائي وغير مبرر</b> حقوق الأجانب.</${Bx}>`}
      ${i === 3 && html`<${Bx} t="لا تمييز حتى في الطوارئ (المادة 4)" cls="bad"><${Chips} items=${['العرق', 'اللون', 'الجنس', 'اللغة', 'الدين', 'الأصل الاجتماعي']} /></${Bx}>`}
      ${i === 4 && html`<div className="hrv7-two"><${Bx} t="مدنية وسياسية" cls="on">الأسرع تأثراً بالإجراءات<br/><b>معالجة فورية</b></${Bx}><${Bx} t="اقتصادية واجتماعية وثقافية">تتأثر بالسياسات طويلة المدى<br/><b>تحقيق تدريجي</b></${Bx}></div>`}
      </div>
    </div></${Fg}>`;
  }

  /* ── section 5: how long is "promptly"? Bars drawn to scale: the full bar is 7 days = 168 hours ── */
  const HR = [ // step it appears in, label, hours (0 = no limit), red
    [0, 'قبل الهجمات: قرار بشأن الأجنبي خلال <b>24 ساعة</b>', 24, 0],
    [1, 'القواعد المؤقتة: <b>48 ساعة</b>، ويجوز تعليق الشرط', 48, 0],
    [2, 'قانون <bdi dir="ltr">Patriot Act</bdi>: <b>7 أيام</b>، ثم تهمة أو إفراج', 168, 1],
    [3, 'من تعذر ترحيله: <b>مدة غير محددة</b>', 0, 1],
    [4, 'المحكمة الأوروبية: <b>4 أيام و6 ساعات</b> ليست سريعة', 102, 0]
  ];
  function Hours({ ar }) {
    const steps = [
      ['كانت فترة احتجاز الأجنبي قبل اتخاذ قرار بشأنه <b>24 ساعة</b>.', 'دي نقطة البداية. طول الشريط مرسوم بالنسبة لسبع أيام.'],
      ['مدتها القواعد المؤقتة لإدارة الهجرة والجنسية إلى <b>48 ساعة</b>، ويجوز تعليق الشرط في الطوارئ واتخاذ القرار في «فترة زمنية معقولة».', '«معقولة» يعني كام؟ محدش قال، وده نقد الكتاب.'],
      ['وللنائب العام <b>بعد سبعة أيام</b> أن يوجه تهمة جنائية أو مخالفة لقوانين الهجرة، أو يطلق السراح.', 'سبع أيام كاملة من غير تهمة.'],
      ['وله أن يأمر بإبقاء من تعذر ترحيلهم رهن الاعتقال <b>لمدة غير محددة</b>.', 'الشريط المخطط ملوش نهاية.'],
      ['وفي المقابل حكمت المحكمة الأوروبية لحقوق الإنسان بأن <b>أربعة أيام وست ساعات</b> قبل العرض على محكمة لم تعتبر سريعة بما فيه الكفاية.', 'لو الأربع أيام كتير، يبقى السبعة إيه؟'],
      ['أما <b>الاتصال بمحام</b>: خلال <b>24 ساعة</b> عند مقرر الأمم المتحدة لشئون التعذيب، ولا يتجاوز <b>48 ساعة</b> في المبدأ السابع من قواعد دور المحامين.', 'متخلطش: 24 للمقرر، و48 للمبدأ السابع.']
    ];
    const [i, ctl] = useSteps(steps.length, 4200);
    const B = ({ l, h, r }) => html`<div className="hrv7-bar"><span dangerouslySetInnerHTML=${{ __html: l }}></span><div><i className=${h ? (r ? 'hrv7-r' : '') : 'hrv7-inf'} style=${{ width: (h ? h / 168 * 100 : 100) + '%' }}></i></div></div>`;
    return html`<${Fg} ar=${ar} cap=${steps[i]} bar=${html`<${Bar} n=${steps.length} i=${i} ctl=${ctl} />`}><div className="hrv7-w hrv7-g" style=${{ minHeight: '17.5em', alignContent: 'start' }}>
      ${i < 5 ? HR.filter(x => i >= x[0]).map(x => html`<${B} key=${x[0]} l=${x[1]} h=${x[2]} r=${x[3]} />`)
      : html`<${Bx} t="الاتصال بمحام" cls="on"><${B} l="مقرر الأمم المتحدة لشئون التعذيب: <b>24 ساعة</b>" h=${24} /><${B} l="المبدأ السابع لدور المحامين: <b>48 ساعة</b>" h=${48} /></${Bx}><${Bx} t="لجنة حقوق الإنسان، التعليق رقم 20">اتصال <b>فوري</b> بمحامي الدفاع لكل المعتقلين</${Bx}>`}
      ${i < 5 && html`<p className="hrv7-mu">الشريط الكامل = 7 أيام (168 ساعة)</p>`}
    </div></${Fg}>`;
  }

  /* ── section 7: the three parts of a fair trial, the standard against what happened ── */
  const FAIR = [
    ['محامي الدفاع', 'وقت وتسهيلات لإعداد الدفاع، واتصال بمحام يختاره المتهم، ومحام بلا أجر إذا لم يملك الوسائل الكافية.', '31 أكتوبر 2001', 'قرار وزارة العدل: مراقبة المحادثات بين المحتجزين ومحاميهم عند توفر «شكوك مبررة».', 'وصفه اتحاد الحريات المدنية الأمريكي بأنه «سابقة مرعبة».', 'المحادثة مع المحامي اتراقبت، فضاعت سريتها.'],
    ['افتراض البراءة', 'كل متهم يعتبر بريئاً حتى تتم إدانته، وهو حق لا يجوز تعليقه في الطوارئ.', 'USA Patriot Act', 'تجريم الانتماء إلى جماعات معينة، وحبس طويل الأجل على أساس مجرد الاشتباه.', 'صار على المتهم أن يثبت براءته، وليس العكس.', 'الموضوع اتقلب: المتهم هو اللي بيثبت إنه بريء.'],
    ['القاضي الطبيعي', 'لكل متهم حق المثول أمام قاض طبيعي، والمحاكم الاستثنائية مخالفة لهذا الحق.', '13 نوفمبر 2001', 'قرار الرئيس بوش: هيئات عسكرية تحاكم غير المواطنين المشتبه في ضلوعهم في «الإرهاب الدولي».', 'أنشأ القرار نظاماً موازياً للقضاء، بلا حق في الاستئناف.', 'محكمة عسكرية للأجنبي بس، ومن غير استئناف.']
  ];
  function Fair({ ar }) {
    const [k, setK] = useState(0), f = FAIR[k];
    return html`<${Fg} ar=${ar} cap=${[f[4], f[5]]}><div className="hrv7-w hrv7-g">
      <div className="hrv7-pick hrv7-p3" role="group" aria-label="عناصر المحاكمة العادلة">${FAIR.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x[0]}</button>`)}</div>
      <${Bx} t="المعيار الدولي" cls="good"><div style=${{ minHeight: '4.8em' }}>${f[1]}</div></${Bx}>
      <${Bx} t="ما حدث في الولايات المتحدة" cls="bad"><div style=${{ minHeight: '6.4em' }}><b><bdi dir="rtl">${f[2]}</bdi></b><br/>${f[3]}</div></${Bx}>
    </div></${Fg}>`;
  }

  /* ── section 8: the decisions of six months on one line ── */
  function Months({ ar }) {
    const D = [
      ['11 سبتمبر 2001', 'الهجمات على نيويورك وواشنطن', 'بعد ساعات قليلة: اقتحام مكاتب AOL و Earthlink و Hotmail', 'الخصوصية', 'بعد <b>ساعات قليلة</b> وصل رجال المباحث الفيدرالية الشركات ببرنامج <b>Carnivore</b> لمراقبة المراسلات الإلكترونية.', 'أول حق اتلمس هو الخصوصية، بعد ساعات بس.'],
      ['5 أكتوبر 2001', 'منع المعلومات السرية عن الكونجرس', 'خوفاً من تسربها إلى الصحافة، ثم التراجع', 'المعلومات', 'أمر الرئيس بوش كبار مسئولي إدارته بالامتناع عن إرسال المعلومات السرية إلى أعضاء <b>الكونجرس</b>، ثم <b>تراجع</b> مع تزايد الانتقادات.', 'حتى النواب اتمنعت عنهم المعلومات، وبعدين رجع في كلامه.'],
      ['7 أكتوبر 2001', 'بدء العملية في أفغانستان', 'عقد يمنع بيع صور القمر الصناعي ايكونوس', 'الصحافة', 'حرمت وسائل الإعلام من تغطية <b>الخسائر المدنية</b> بعد عقد مع الشركة صاحبة القمر الصناعي المدني <b>ايكونوس</b>.', 'اشترى الصور عشان محدش يشوفها.'],
      ['31 أكتوبر 2001', 'مراقبة المحادثات مع المحامين', 'قرار وزارة العدل، والتصديق عليه في 9 نوفمبر', 'المحاكمة العادلة', 'يسمح القرار بمراقبة المحادثات بين المحتجزين ومحاميهم. ووصف بأنه <b>«سابقة مرعبة»</b>.', 'قرار في أكتوبر، وتصديق في نوفمبر.'],
      ['13 نوفمبر 2001', 'الهيئات العسكرية', 'قرار الرئيس بمحاكمة غير المواطنين', 'المحاكمة العادلة', 'يسمح القرار <b>لهيئات عسكرية</b> بمحاكمة غير مواطني الولايات المتحدة، وينشئ <b>نظاماً موازياً للقضاء</b>.', 'محكمة خاصة بالأجانب.'],
      ['19 فبراير 2002', 'مكتب التأثير الاستراتيجي', 'خطة لترويج المعلومات المضللة، ثم إغلاق المكتب', 'المعلومات', 'خطة البنتاجون لترويج <b>المعلومات المضللة</b> في الإعلام الأجنبي. ثم تبرأ الرئيس من المشروع وأمر بإغلاق المكتب.', 'خد بالك: ده الوحيد في سنة 2002.']
    ];
    const [i, ctl] = useSteps(D.length, 4200);
    return html`<${Fg} ar=${ar} cap=${[D[i][4], D[i][5]]} bar=${html`<${Bar} n=${D.length} i=${i} ctl=${ctl} />`}><div className="hrv7-w hrv7-tl">
      ${D.map((d, j) => j <= i && html`<div key=${j}><${Bx} cls=${i === j ? 'on' : ''}><b>${d[0]}</b>: ${d[1]}${i === j && html`<br/>${d[2]}<br/><span className="hrv7-chips"><span>${d[3]}</span></span>`}</${Bx}></div>`)}
    </div></${Fg}>`;
  }

  /* ── section 9: who created each court ── */
  function Tribunals({ ar }) {
    const D = [
      ['نورمبورغ', 'اتفاقية لندن، 8 أغسطس 1945', 'الحلفاء المنتصرون', 'أبرم الحلفاء المنتصرون <b>اتفاقية لندن في 8 أغسطس 1945</b>، ونصت مادتها الأولى على محكمة عسكرية دولية لمحاكمة مجرمي الحرب.', 'المدينة ألمانية، والاتفاقية اتعملت في لندن ‡'],
      ['طوكيو', 'اللائحة في 19 يناير 1946', 'القائد الأعلى للحلفاء في اليابان', 'أعلن إنشاءها <b>دوغلاس ماك آرثر</b>، وتم التصديق على لائحة التنظيم الإجرائي في <b>19 يناير 1946</b>.', 'لمجرمي الحرب اليابانيين.'],
      ['يوغسلافيا', 'القرار 808، في 22 فبراير 1993', 'مجلس الأمن', 'أصدر مجلس الأمن <b>القرار رقم 808 في 22 فبراير 1993</b>. ومن أهم المتهمين الرئيس السابق <b>ميلوسيفيتش</b>.', 'من هنا المؤسس اتغير: مجلس الأمن بدل الحلفاء.'],
      ['رواندا', 'القرار 955، سنة 1994', 'مجلس الأمن', 'بسبب الصراع بين <b>الهوتو والتوتسي</b>، أنشئت المحكمة <b>بالقرار 955 سنة 1994</b>.', '808 يوغسلافيا، و955 رواندا. الرقم الأكبر للأحدث.'],
      ['المحكمة الجنائية الدولية', 'نظام روما، 17 يوليو 1998', 'معاهدة بين الدول', 'وجه إلى المحاكم السابقة نقد بأنها <b>محاكمات المنتصرين للانتقام من المنهزمين</b>، فأنشئت محكمة <b>دائمة</b> بعد خمسين سنة من المحاولات.', 'محدش كسبان ومحدش خسران: دول اتفقت على معاهدة.'],
      ['بدء النفاذ', '1 يوليو 2002', 'بعد تصديق ستين دولة', '<b>دخلت اتفاقية روما حيز التنفيذ في 1 يوليو 2002</b> بعد أن قدمت ستون دولة تصديقها.', '98 وافقوا، و2002 اشتغلت.']
    ];
    const steps = [['يعد <b>غوستاف مونييه</b> أول من حاول إيجاد قضاء دولي دائم، لكن مجهوداته <b>باءت بالفشل</b>.', 'الفكرة قديمة، والتنفيذ اتأخر.']].concat(D.map(d => [d[3], d[4]]));
    const [i, ctl] = useSteps(steps.length, 4200);
    return html`<${Fg} ar=${ar} cap=${steps[i]} bar=${html`<${Bar} n=${steps.length} i=${i} ctl=${ctl} />`}><div className="hrv7-w hrv7-tl">
      <div><${Bx} cls=${i === 0 ? 'bad' : ''}><b>غوستاف مونييه</b>: محاولة فشلت</${Bx}></div>
      ${D.map((d, j) => i > j && html`<div key=${j}><${Bx} cls=${j >= 4 ? 'good' : i === j + 1 ? 'on' : ''}><b>${d[0]}</b>: ${d[1]}${i === j + 1 && html`<br/><span className="hrv7-chips"><span>${j === 5 ? '' : 'أنشأها: '}${d[2]}</span></span>`}</${Bx}></div>`)}
    </div></${Fg}>`;
  }

  /* ── section 11: whose job is it? ── */
  const ORG = ['هيئة الرئاسة', 'التمهيدية', 'الابتدائية', 'الاستئناف', 'مكتب المدعي العام', 'قلم المحكمة'];
  const JOB = [
    ['إعداد الملف وإصدار الأمر بالاعتقال', 1, 'ومعها مراقبة ظروف التحقيق.'],
    ['تلقي الإحالات والمعلومات الموثقة عن الجرائم', 4, 'وهو جهاز مستقل.'],
    ['إدارة المحكمة باستثناء مكتب المدعي العام', 0, 'رئيس ونائبان ينتخبون بالأغلبية المطلقة للقضاة.'],
    ['تحديد لغة المناقشة وقبول أو رفض الحجج', 2, 'وتحرر محضراً بموقف المتهم إذا اعترف بذنبه أم لا.'],
    ['المسؤولية عن الجوانب غير القضائية', 5, 'مسجل عام ونائب له، والمسجل يرأس القلم.'],
    ['النظر في الطعن المرفوع من النيابة العامة أو من الشخص المدان', 3, 'أي الاستئنافات.'],
    ['مراقبة ظروف التحقيق', 1, 'الشعبة التي تعد الملف هي التي تراقب التحقيق.']
  ];
  function Organs({ ar }) {
    const [k, setK] = useState(0), [p, setP] = useState(null), done = k >= JOB.length, j = JOB[Math.min(k, JOB.length - 1)], hit = p === j[1];
    const B = n => html`<button key=${n} disabled=${done || hit} className=${p == null || done ? '' : p === n ? (hit ? 'hrv7-ok' : 'hrv7-no') : ''} onClick=${() => setP(n)}>${ORG[n]}</button>`;
    return html`<${Fg} ar=${ar} cap=${done ? ['للمحكمة <b>أربعة أجهزة</b>: هيئة الرئاسة، والقضاة، ومكتب المدعي العام، وقلم المحكمة.', 'التلات شعب جوه جهاز واحد هو القضاة، فمتعدهمش ستة.'] : ['من المسؤول عن هذه المهمة؟ اختر الجهاز أو الشعبة.', 'اقرا المهمة ودوس على صاحبها.']}
      bar=${html`<div className="fig-bar"><span className="hrv7-mu">${done ? 'تمت المهام السبع' : 'المهمة ' + (k + 1) + ' من ' + JOB.length}</span><span className="grow"></span>${done ? html`<button className="fig-btn" onClick=${() => { setK(0); setP(null); }}>من الأول</button>` : html`<button className="fig-btn solid" disabled=${!hit} onClick=${() => { setK(k + 1); setP(null); }}>المهمة التالية</button>`}</div>`}>
      <div className="hrv7-w hrv7-g">
        <div className="hrv7-ask" aria-live="polite">${done ? 'أربعة أجهزة، و18 قاضياً في ثلاث شعب' : j[0]}</div>
        <div className="hrv7-pick">${B(0)}${B(4)}</div>
        <div className="hrv7-org"><p>القضاة: 18 قاضياً في ثلاث شعب</p><div className="hrv7-pick hrv7-p3">${B(1)}${B(2)}${B(3)}</div></div>
        <div className="hrv7-pick" style=${{ gridTemplateColumns: '1fr' }}>${B(5)}</div>
        <p className="hrv7-msg">${done || p == null ? '' : hit ? html`<b>صحيح: ${ORG[j[1]]}.</b> ${j[2]}` : html`<b>ليست مهمة ${ORG[p]}.</b> حاول مرة أخرى.`}</p>
      </div></${Fg}>`;
  }

  /* ── section 13: four questions decide the jurisdiction ── */
  const WHAT = [['إبادة جماعية', 1], ['جريمة حرب', 1], ['سرقة عادية', 0]];
  const WHOJ = [['وزير حرض', 1], ['فتى عمره 16', 0], ['دولة', 0]];
  const YR = [1999, 2005, 2012];
  const PL = [['طرف منذ 2002', 1], ['انضمت في 2010', 1], ['لم تنضم ولم تقبل', 0]];
  function Juris({ ar }) {
    const [a, setA] = useState(0), [b, setB] = useState(0), [c, setC] = useState(1), [d, setD] = useState(0);
    const y = YR[c], okA = !!WHAT[a][1], okB = !!WHOJ[b][1], okD = PL[d][1] > 0, okC = y > 2002 && (d !== 1 || y > 2010), ok = okA && okB && okC && okD;
    const R = [
      [okA, 'الموضوعي', okA ? 'من الجرائم الأربع' : 'ليست من الجرائم الأربع'],
      [okB, 'الشخصي', b === 0 ? 'المحرض يسأل رغم صفته' : b === 1 ? 'ليس فوق 18 سنة' : 'للأشخاص الطبيعيين فقط'],
      [okC, 'الزماني', y < 2002 ? 'قبل النفاذ في يوليو 2002' : okC ? 'بعد بدء النفاذ' + (d === 1 ? ' وبعد الانضمام' : '') : 'قبل انضمام الدولة'],
      [okD, 'المكاني', okD ? 'إقليم دولة طرف' : 'لا طرف، ولا تقبل الولاية']
    ];
    const G = ({ t, items, v, set, three }) => html`<div><p className="hrv7-lb">${t}</p><div className=${'hrv7-pick' + (three ? ' hrv7-p3' : '')}>${items.map((x, j) => html`<button key=${j} aria-pressed=${String(v === j)} onClick=${() => set(j)}>${x}</button>`)}</div></div>`;
    return html`<${Fg} ar=${ar} cap=${ok ? ['اجتمعت الأنواع الأربعة، <b>فتختص المحكمة</b>، إذا لم يباشر القضاء الداخلي دوره (القضايا من عندنا).', 'غيّر أي اختيار وشوف مين اللي هيوقّع الاختصاص.'] : ['يكفي أن يتخلف نوع واحد من الأنواع الأربعة حتى <b>لا تختص المحكمة</b>.', 'بص على العلامة ✗: هي دي السبب.']}><div className="hrv7-w hrv7-g">
      <${G} t="ما الجريمة؟" items=${WHAT.map(x => x[0])} v=${a} set=${setA} three=${true} />
      <${G} t="من المتهم؟" items=${WHOJ.map(x => x[0])} v=${b} set=${setB} three=${true} />
      <${G} t="متى وقعت؟" items=${YR} v=${c} set=${setC} three=${true} />
      <${G} t="على إقليم أي دولة؟" items=${PL.map(x => x[0])} v=${d} set=${setD} three=${true} />
      <${Bx} t=${ok ? 'تختص المحكمة' : 'لا تختص المحكمة'} cls=${ok ? 'good' : 'bad'}><ul className="hrv7-ck">${R.map((x, j) => html`<li key=${j} className=${x[0] ? '' : 'hrv7-x'}><i>${x[0] ? '✓' : '✗'}</i><span><b>${x[1]}:</b> ${x[2]}</span></li>`)}</ul></${Bx}>
    </div></${Fg}>`;
  }
  Object.assign(window.FIGS, { 'hr-emergency': Emergency, 'hr-redline': Redline, 'hr-foreigner': Foreigner, 'hr-hours': Hours, 'hr-fair': Fair, 'hr-months': Months, 'hr-tribunals': Tribunals, 'hr-organs': Organs, 'hr-juris': Juris });
})();

/* ── part L8 ── */
/* ── part L8 ── */
// Human Rights visuals, Lecture 8 (Egypt's foreign policy, then the obstacles to human rights). One language: every label is Arabic and every visual runs right to left.
// Captions: the first line is the book's formal wording, the second (shown with the Arabic layer) is the short Egyptian explanation. Everything comes from the lecture's notes; our own examples and memory aids say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap } = window.FIGKIT;
  const CSS = `
.hrv8-f{ direction:rtl; text-align:right; font-family:"IBM Plex Sans Arabic", "Noto Sans Arabic", "Segoe UI", Tahoma, sans-serif; }
.hrv8-f .fig-cap{ line-height:1.75; } .hrv8-f .fig-btn{ font-family:inherit; } .hrv8-f .fig-stage{ padding:14px 10px 12px; }
.hrv8-w{ max-width:480px; margin:0 auto; color:var(--ink); font-size:.9rem; line-height:1.6; display:grid; gap:7px; }
.hrv8-bx{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:6px 10px; transition:border-color .4s, background .4s, opacity .4s; }
.hrv8-bx b.hrv8-t{ display:block; color:var(--fig-k); font-size:.95rem; }
.hrv8-bx.hrv8-on{ border-color:var(--fig-k); box-shadow:0 0 0 1px var(--fig-k); }
.hrv8-bx.hrv8-bad{ border-color:var(--pen); background:color-mix(in srgb, var(--pen) 9%, var(--paper)); } .hrv8-bx.hrv8-bad b.hrv8-t{ color:var(--pen); }
.hrv8-bx.hrv8-good{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 10%, var(--paper)); } .hrv8-bx.hrv8-good b.hrv8-t{ color:var(--ok); }
.hrv8-dim{ transition:opacity .5s; } .hrv8-dim.hrv8-off{ opacity:.26; }
.hrv8-dn{ text-align:center; color:var(--fig-k); font-size:1.05rem; line-height:1; margin:0; } .hrv8-mu{ color:var(--graphite); font-size:.84rem; margin:0; }
.hrv8-chips{ display:flex; flex-wrap:wrap; gap:5px; } .hrv8-chips span{ border:1.4px solid var(--fig-k); border-radius:99px; padding:1px 9px; background:var(--paper); font-weight:600; font-size:.85rem; }
.hrv8-chips span.hrv8-x{ border-color:var(--line); color:var(--graphite); text-decoration:line-through; }
.hrv8-roof{ background:var(--fig-s); color:#fff; text-align:center; font-weight:700; font-size:.98rem; padding:16px 26px 5px; clip-path:polygon(50% 0, 100% 62%, 100% 100%, 0 100%, 0 62%); }
.hrv8-cols{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:9px; padding:0 6px; margin-top:-7px; }
.hrv8-cols > div{ min-height:98px; display:grid; place-items:center; text-align:center; font-weight:700; font-size:.9rem; line-height:1.5; padding:6px 3px; background:var(--paper); border:solid var(--fig-k); border-width:0 2px; box-shadow:inset 0 7px 0 color-mix(in srgb, var(--fig-k) 30%, var(--paper)), inset 0 -7px 0 color-mix(in srgb, var(--fig-k) 30%, var(--paper)); }
.hrv8-base{ margin-top:-7px; border-radius:4px; text-align:center; font-weight:600; background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); padding:5px 8px; }
.hrv8-under{ min-height:12.6em; }
.hrv8-ol{ display:grid; gap:4px; } .hrv8-ol > div{ display:grid; grid-template-columns:23px minmax(0,1fr); gap:8px; align-items:center; border:1.4px solid var(--line); border-radius:8px; background:var(--paper); padding:3px 8px; }
.hrv8-ol > div > i{ font:700 .82rem/22px var(--body); width:22px; height:22px; border-radius:50%; text-align:center; background:var(--fig-s); color:#fff; }
.hrv8-yr{ display:grid; grid-template-columns:46px minmax(0,1fr); gap:0 9px; align-items:stretch; } .hrv8-yr > b{ display:grid; place-items:center; font-size:.92rem; color:var(--graphite); border-left:3px solid var(--line); transition:color .3s, border-color .3s; }
.hrv8-yr.hrv8-on > b{ color:var(--fig-k); border-color:var(--fig-k); } .hrv8-yr > div{ min-height:33px; padding:3px 0; display:grid; gap:4px; }
.hrv8-yr > div > span{ border-radius:7px; padding:3px 9px; font-weight:600; font-size:.87rem; background:color-mix(in srgb, var(--fig-k) 15%, var(--paper)); border:1.4px solid var(--fig-k); }
.hrv8-yr > div > span.hrv8-hi{ background:var(--fig-s); color:#fff; border-color:transparent; }
.hrv8-pick{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:6px; } .hrv8-pick.hrv8-p2{ grid-template-columns:repeat(2, minmax(0,1fr)); }
.hrv8-pick button{ font:700 .88rem/1.4 inherit; font-family:inherit; min-height:42px; padding:4px 5px; border-radius:9px; border:1.5px solid var(--fig-k); background:var(--paper); color:var(--ink); cursor:pointer; }
.hrv8-pick button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; } .hrv8-pick button:disabled{ cursor:default; }
.hrv8-pick button.hrv8-ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hrv8-pick button.hrv8-no{ border-color:var(--pen); box-shadow:0 0 0 1.5px var(--pen); }
.hrv8-road{ display:flex; align-items:center; gap:3px; flex-wrap:wrap; font-weight:700; margin-top:5px; } .hrv8-road span{ border:1.5px solid var(--fig-k); border-radius:7px; padding:2px 7px; background:var(--paper); font-size:.86rem; } .hrv8-road i{ font-style:normal; color:var(--fig-k); }
.hrv8-kv{ display:grid; grid-template-columns:62px minmax(0,1fr); gap:3px 8px; } .hrv8-kv > b{ color:var(--fig-k); font-size:.86rem; }
.hrv8-ph{ text-align:center; font-weight:700; font-size:.98rem; border:2px dashed var(--fig-k); border-radius:10px; background:var(--paper); padding:8px; min-height:4.6em; display:grid; place-items:center; }
.hrv8-pair{ display:grid; grid-template-columns:minmax(0,1fr) 14px minmax(0,1.15fr); gap:4px; align-items:center; font-size:.86rem; line-height:1.5; } .hrv8-pair > span{ border:1.4px solid var(--line); border-radius:8px; background:var(--paper); padding:3px 7px; align-self:stretch; display:grid; align-items:center; } .hrv8-pair > span:first-child{ font-weight:700; border-color:var(--fig-k); } .hrv8-pair > i{ font-style:normal; text-align:center; color:var(--fig-k); }
.hrv8-gh{ font-weight:700; color:var(--fig-k); margin:3px 0 0; font-size:.88rem; }
.hrv8-flip{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:7px; } .hrv8-flip .hrv8-bx{ padding:5px 8px; font-size:.87rem; line-height:1.5; }
.hrv8-mono{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:6px; text-align:center; } .hrv8-mono .hrv8-bx{ padding:6px 3px; font-size:.86rem; font-weight:600; }
.hrv8-one{ background:var(--fig-s); color:#fff; border-radius:9px; text-align:center; font-weight:700; padding:7px; }
.hrv8-sw{ display:grid; grid-template-columns:46px minmax(0,1fr); gap:9px; align-items:center; width:100%; text-align:right; font:inherit; font-family:inherit; color:var(--ink); border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:6px 9px; cursor:pointer; min-height:44px; line-height:1.45; }
.hrv8-sw i{ position:relative; width:44px; height:24px; border-radius:99px; background:var(--faint); transition:background .25s; } .hrv8-sw i::after{ content:""; position:absolute; top:3px; right:3px; width:18px; height:18px; border-radius:50%; background:#fff; transition:right .25s; }
.hrv8-sw[aria-pressed="true"]{ border-color:var(--pen); } .hrv8-sw[aria-pressed="true"] i{ background:var(--pen); } .hrv8-sw[aria-pressed="true"] i::after{ right:23px; }
.hrv8-tv{ border:3px solid var(--ink); border-radius:12px; padding:8px; min-height:8.4em; display:grid; align-content:center; background:var(--paper); }
.hrv8-svg{ display:block; width:100%; height:auto; max-width:430px !important; margin:0 auto; direction:ltr; } .hrv8-f .hrv8-svg text{ font-family:inherit; text-anchor:middle; direction:rtl; }
.hrv8-gate{ display:grid; grid-template-columns:86px minmax(0,1fr); gap:9px; align-items:stretch; } .hrv8-gate > b{ display:grid; place-items:center; text-align:center; border-radius:9px; border:2px solid var(--fig-k); background:var(--paper); min-height:44px; font-size:.9rem; line-height:1.4; padding:3px; } .hrv8-gate.hrv8-hit > b{ border-color:var(--pen); color:var(--pen); }
.hrv8-gate > div{ display:grid; gap:4px; align-content:center; } .hrv8-gate > div > span{ border-right:5px solid var(--pen); border-radius:4px; background:color-mix(in srgb, var(--pen) 9%, var(--paper)); padding:3px 9px; font-weight:600; font-size:.87rem; }
@media (prefers-reduced-motion: reduce){ .hrv8-bx, .hrv8-dim, .hrv8-sw i, .hrv8-sw i::after, .hrv8-yr > b, .hrv8-walk{ transition:none !important; } }
`;
  if (!document.getElementById('hrv8-css')) { const s = document.createElement('style'); s.id = 'hrv8-css'; s.textContent = CSS; document.head.appendChild(s); }
  // the kit's Bar is English and left to right; this one reads right to left (the aria-labels stay the ones the site and the tests know)
  const Bar = ({ n, i, ctl }) => html`<div className="fig-bar"><div className="fig-dots" aria-hidden="true">${Array.from({ length: n }, (_, j) => html`<i key=${j} className=${j <= i ? 'on' : ''}></i>`)}</div><span className="grow"></span>
    <button className="fig-btn" onClick=${() => ctl.go(Math.max(0, i - 1))} disabled=${i === 0} aria-label="Previous step">السابق</button>
    <button className="fig-btn solid" onClick=${() => ctl.go(Math.min(n - 1, i + 1))} disabled=${i === n - 1} aria-label="Next step">التالي</button>
    <button className="fig-btn" onClick=${ctl.replay} aria-label="من الأول" title="من الأول">↻</button></div>`;
  const Fg = ({ children, cap, ar, bar }) => html`<figure className="fig hrv8-f" dir="rtl" lang="ar"><div className="fig-stage">${children}</div>${cap && html`<${Cap} en=${cap[0]} ar=${cap[1]} showAr=${ar} />`}${bar}</figure>`;
  const Bx = ({ t, cls, children }) => html`<div className=${'hrv8-bx' + (cls ? ' hrv8-' + cls : '')}>${t && html`<b className="hrv8-t">${t}</b>`}${children}</div>`;
  const dim = on => 'hrv8-dim' + (on ? '' : ' hrv8-off');
  const Ol = ({ items }) => html`<div className="hrv8-ol">${items.map((x, j) => html`<div key=${j}><i>${j + 1}</i><span>${x}</span></div>`)}</div>`;

  /* ── section 1: the three constants carry the policy, the five principles come out of them ── */
  function Pillars({ ar }) {
    const steps = [
      ['<b>نص الثوابت:</b> تدير مصر علاقاتها الخارجية بثوابت راسخة ومستقرة قائمة على <b>الاحترام المتبادل، والجنوح للسلام، وإعلاء قواعد القانون الدولي</b>.', 'تلات عواميد شايلين السقف. دي الجملة اللي تبدأ بيها المقالي.'],
      ['<b>ارتكزت على:</b> الحفاظ على المصالح الوطنية، وتحقيق التوازن والتنوع في العلاقات شرقاً وغرباً، وفتح آفاق جديدة للتعاون.', 'الأرضية اللي واقفين عليها: مصلحة البلد، ومن غير ما نميل لطرف واحد.'],
      ['<b>مبادئها خمسة</b>، ومنها عدم التدخل في الشئون الداخلية للدول.', 'خمس نقط جاهزين. لو قلبها لك في صح وخطأ وقال «التدخل» يبقى خطأ.'],
      ['وتسعى إلى توحيد القوى العالمية بشأن قضايا على رأسها: <b>الإرهاب، والهجرة غير الشرعية، واللاجئون</b>.', 'تلات ملفات مفيش دولة تحلهم لوحدها.']
    ];
    const [i, ctl] = useSteps(steps.length, 4200);
    return html`<${Fg} ar=${ar} cap=${steps[i]} bar=${html`<${Bar} n=${steps.length} i=${i} ctl=${ctl} />`}><div className="hrv8-w">
      <div className="hrv8-roof">السياسة الخارجية</div>
      <div className="hrv8-cols"><div>الاحترام المتبادل</div><div>الجنوح للسلام</div><div>إعلاء قواعد القانون الدولي</div></div>
      <div className="hrv8-base">ثوابت راسخة ومستقرة</div>
      <div className="hrv8-under">
        ${i === 1 && html`<${Bx} t="ما ارتكزت عليه" cls="on"><${Ol} items=${['المصالح الوطنية', 'التوازن والتنوع شرقاً وغرباً', 'آفاق جديدة للتعاون']} /></${Bx}>`}
        ${i === 2 && html`<${Ol} items=${['تعزيز السلام والاستقرار', 'عدم التدخل في الشئون الداخلية', 'دعم الاحترام المتبادل', 'تعزيز التضامن', 'التمسك بمبادئ القانون الدولي']} />`}
        ${i === 3 && html`<${Bx} t="قضايا على رأس الاهتمام" cls="on"><div className="hrv8-chips">${['الإرهاب', 'الهجرة غير الشرعية', 'اللاجئون'].map(x => html`<span key=${x}>${x}</span>`)}</div><p className="hrv8-mu" style=${{ marginTop: '6px' }}>مع دعم دور المنظمات الدولية، والبعد الاقتصادي للعلاقات الدولية.</p></${Bx}>`}
      </div>
    </div></${Fg}>`;
  }

  /* ── section 2: the seats and presidencies, year by year ── */
  const YRS = [['2016', [['مجلس الأمن (غير دائمة)', 1]]], ['2017', [['مجلس الأمن (غير دائمة)', 1], ['مجلس حقوق الإنسان، من يناير', 2], ['نائب رئيس مجلس حقوق الإنسان', 2]]], ['2018', [['رئاسة مجموعة الـ77 والصين', 3]]], ['2019', [['رئاسة الاتحاد الأفريقي', 4]]], ['2021', [['لجنة السلام بالأمم المتحدة', 5]]], ['2022', [['لجنة السلام بالأمم المتحدة', 5]]]];
  function Posts({ ar }) {
    const steps = [
      ['المشاركات الدولية مرتبة بالسنوات. اضغط «التالي» لتظهر واحدة بعد الأخرى.', 'امشي بالسنين، الترتيب هو اللي بيثبّت.'],
      ['العضوية <b>غير الدائمة</b> لمجلس الأمن لعامي <b>2016 و2017</b>.', 'سنتين ورا بعض، وغير دائمة.'],
      ['الانضمام إلى <b>مجلس حقوق الإنسان في يناير 2017</b>، والانتخاب <b>نائباً لرئيس المجلس</b> في العام ذاته.', 'أهم سطر لمادتنا: لو هتكتب مثال واحد خليه ده.'],
      ['رئاسة <b>مجموعة الـ77 والصين</b> لعام <b>2018</b>.', 'رئاسة، مش مجرد عضوية.'],
      ['رئاسة <b>الاتحاد الأفريقي</b> عام <b>2019</b>.', 'سنة 2019 هي سنة أفريقيا في الجزء ده كله.'],
      ['إعادة الانتخاب عضواً في <b>لجنة السلام</b> بالأمم المتحدة، 2021 و2022. ومصر <b>سابع أكبر مساهم</b> في عمليات حفظ السلام.', 'الاسم الكامل: لجنة بناء السلام ‡']
    ];
    const [i, ctl] = useSteps(steps.length, 3400);
    return html`<${Fg} ar=${ar} cap=${steps[i]} bar=${html`<${Bar} n=${steps.length} i=${i} ctl=${ctl} />`}><div className="hrv8-w" style=${{ gap: 0 }}>
      ${YRS.map(([y, L]) => { const on = L.some(x => x[1] <= i); return html`<div key=${y} className=${'hrv8-yr' + (on ? ' hrv8-on' : '')}><b>${y}</b><div>${L.map((x, j) => html`<span key=${j} className=${x[1] === i ? 'hrv8-hi' : ''} style=${{ visibility: x[1] <= i ? 'visible' : 'hidden' }}>${x[0]}</span>`)}</div></div>`; })}
    </div></${Fg}>`;
  }

  /* ── section 4: the Arab files, one country at a time ── */
  const LANDS = [
    ['ليبيا', 'تسوية شاملة ومستدامة تحافظ على وحدة وسلامة الأراضي الليبية، واستعادة دور مؤسسات الدولة الوطنية، ومحاربة الإرهاب.', 'اجتماع الأطراف الليبية بالغردقة، ولجنة ⁦5+5⁩، وملتقى القبائل 2015، وأعيان القبائل 2020.', 'مؤتمرا برلين 1 و2، واجتماعات دول الجوار.', 'الغردقة استضافة، وبرلين مشاركة.'],
    ['فلسطين', 'موقف ثابت ودعم الحقوق المشروعة للشعب الفلسطيني.', 'مؤتمر إعادة إعمار غزة 2014 بالقاهرة.', 'المبادرة المصرية لإعادة الإعمار، ومساعدات قيمتها 500 مليون دولار.', 'مؤتمر، ومبادرة، وفلوس بالدولار.'],
    ['السودان', 'تنسيق المواقف وتوحيد الرؤى، خاصة في أزمة سد النهضة.', '', 'المبادرة الدولية لتسوية الديون، وتوقيع اتفاق السلام في جوبا (أكتوبر 2020)، وخدمات طبية لأكثر من 16000 حالة من متضرري السيول.', 'العلاج كان بسبب السيول، مش كورونا.'],
    ['الخليج', 'ارتباط أمن الخليج بأمن مصر القومي.', '', 'القمة العربية الإسلامية الأمريكية بالرياض 2017، وقمة مجلس التعاون الخليجي الـ41.', 'الرئيس في الرياض، ووزير الخارجية في قمة مجلس التعاون.'],
    ['لبنان', 'دعم الشعب اللبناني لتجاوز أزمته.', '', 'مؤتمر دعم لبنان الذي نظمته الأمم المتحدة، وزيارة رئيس مجلس الوزراء لبيروت 2019، وخارطة طريق لنقل الغاز:', 'الغاز بيعدي على بلدين: الأردن وبعدها سوريا.'],
    ['الأردن والعراق', 'آلية التعاون الثلاثي مع مصر.', 'أول اجتماع للآلية عام 2019.', '', 'تلاتي يعني مصر واتنين بس.'],
    ['سوريا', 'تقديم أوجه الدعم اللازمة للأشقاء السوريين.', 'استضافة الأشقاء السوريين.', '', 'السوريين جم عندنا.'],
    ['اليمن', 'مساعدة الأشقاء في وقت الأزمات.', '', 'مساعدات طبية للحكومة اليمنية في يوليو 2020.', 'اليمن إحنا اللي بعتنالها.']
  ];
  function Arab({ ar }) {
    const [k, setK] = useState(0), m = LANDS[k];
    return html`<${Fg} ar=${ar} cap=${['اختر الدولة، فيظهر الموقف وما استضافته مصر وما قدمته أو شاركت فيه.', m[4]]}><div className="hrv8-w">
      <div className="hrv8-pick" role="group" aria-label="الملفات العربية">${LANDS.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x[0]}</button>`)}</div>
      <${Bx} t=${m[0]} cls="on"><div className="hrv8-kv" style=${{ minHeight: '15.5em', alignContent: 'start' }}>
        <b>الموقف</b><span>${m[1]}</span>
        ${m[2] && html`<b>استضافت</b>`}${m[2] && html`<span>${m[2]}</span>`}
        ${m[3] && html`<b>قدمت أو شاركت</b>`}${m[3] && html`<span>${m[3]}${m[0] === 'لبنان' && html`<div className="hrv8-road"><span>مصر</span><i>←</i><span>الأردن</span><i>←</i><span>سوريا</span><i>←</i><span>لبنان</span></div>`}</span>`}
      </div></${Bx}>
    </div></${Fg}>`;
  }

  /* ── section 7: which country is it? one clue at a time, from sections 5 to 7 ── */
  const CLUE = [
    ['أول زيارة لرئيس مصري منذ عام 1965', ['غينيا', 'النيجر', 'السنغال', 'بيلاروسيا'], 0, 'زيارة غينيا كانت عام 2019.'],
    ['القمة الاستثنائية التي أطلقت المرحلة التشغيلية للتجارة الحرة القارية', ['غينيا', 'ألمانيا', 'النيجر', 'روسيا'], 2, 'قمة الاتحاد الأفريقي في النيجر عام 2019.'],
    ['القاهرة تستضيف القمة الأولى لآلية التعاون معهما عام 2014', ['الأردن والعراق', 'اليونان وقبرص', 'فرنسا وإيطاليا', 'اليابان والهند'], 1, 'أما آلية الأردن والعراق فأول اجتماع لها عام 2019.'],
    ['أول زيارة في يونيو 2015 بدعوة المستشارة أنجيلا ميركل', ['بريطانيا', 'روسيا', 'فرنسا', 'ألمانيا'], 3, 'وفي ألمانيا أيضاً مؤتمر ميونخ للأمن 2019.'],
    ['زيارة عام 2019 كأول رئيس مصري منذ إقامة العلاقات عام 1992', ['فيتنام', 'بيلاروسيا', 'كازاخستان', 'غينيا'], 1, 'أما فيتنام فكانت زيارتها عام 2017.'],
    ['آلية الحوار الاستراتيجي ⁦2+2⁩', ['روسيا', 'الصين', 'الولايات المتحدة', 'الهند'], 0, 'ومعها اتفاق الشراكة الشاملة والتعاون الاستراتيجي.'],
    ['اتفاقيات ومذكرات تفاهم بقيمة 400 مليون يورو عام 2017', ['الصين', 'كندا', 'فرنسا', 'ألمانيا'], 2, 'أما 500 مليون دولار فكانت لقطاع غزة.'],
    ['شراكة استراتيجية متكاملة عام 2014، ومبادرة الحزام والطريق', ['اليابان', 'الهند', 'روسيا', 'الصين'], 3, 'أدرجت المنطقة الاقتصادية لقناة السويس في الممر البحري للمبادرة.'],
    ['خطاب أمام البرلمان كأول رئيس عربي وثاني رئيس أفريقي', ['اليابان', 'فيتنام', 'فرنسا', 'سنغافورة'], 0, 'في أول زيارة مصرية منذ أكثر من 15 عاماً.']
  ];
  function World({ ar }) {
    const [k, setK] = useState(0), [p, setP] = useState(null), [sc, setSc] = useState(0), end = k >= CLUE.length, c = CLUE[Math.min(k, CLUE.length - 1)];
    const pick = j => { if (p != null) return; setP(j); if (j === c[2]) setSc(sc + 1); };
    return html`<${Fg} ar=${ar} cap=${end ? ['انتهت الأدلة التسعة.', 'لو النتيجة أقل من 7 ارجع لأفريقيا وأوروبا وآسيا وبعدها جرّب تاني.'] : ['اقرأ الدليل، ثم اختر الدولة التي يتحدث عنها الكتاب.', 'كل دولة ليها كلمة تميّزها. دوّر عليها.']}><div className="hrv8-w">
      ${end ? html`<div className="hrv8-ph" aria-live="polite">النتيجة: ${sc} من ${CLUE.length}</div>`
      : html`<p className="hrv8-mu">الدليل ${k + 1} من ${CLUE.length}</p>`}
      ${!end && html`<div className="hrv8-ph" aria-live="polite">${c[0]}</div>`}
      ${!end && html`<div className="hrv8-pick hrv8-p2">${c[1].map((x, j) => html`<button key=${j} disabled=${p != null} className=${p == null ? '' : j === c[2] ? 'hrv8-ok' : j === p ? 'hrv8-no' : ''} onClick=${() => pick(j)}>${x}</button>`)}</div>`}
      ${!end && html`<p style=${{ margin: 0, minHeight: '3.3em' }}>${p == null ? '' : html`<b>${p === c[2] ? 'صحيح.' : 'الإجابة: ' + c[1][c[2]] + '.'}</b> ${c[3]}`}</p>`}
      <div>${end ? html`<button className="fig-btn" onClick=${() => { setK(0); setP(null); setSc(0); }}>من الأول</button>` : html`<button className="fig-btn solid" disabled=${p == null} onClick=${() => { setK(k + 1); setP(null); }}>الدليل التالي</button>`}</div>
    </div></${Fg}>`;
  }

  /* ── section 8: the seven treaty bodies, grouped so that none is forgotten (the grouping is ours) ── */
  const G7 = [
    ['لجنتان للعهدين', [['المعنية بحقوق الإنسان', 'عهد الحقوق المدنية والسياسية'], ['الحقوق الاقتصادية والاجتماعية والثقافية', 'عهد الحقوق الاقتصادية والاجتماعية والثقافية']]],
    ['ثلاث لجان لفئات من الناس', [['حقوق الطفل', 'اتفاقية حقوق الطفل'], ['القضاء على التمييز ضد المرأة', 'القضاء على جميع أشكال التمييز ضد المرأة'], ['العمال المهاجرين', 'حماية حقوق جميع العمال المهاجرين وأفراد أسرهم']]],
    ['لجنتان لأفعال ممنوعة', [['مناهضة التعذيب', 'اتفاقية مناهضة التعذيب'], ['القضاء على التمييز العنصري', 'القضاء على جميع أشكال التمييز العنصري']]]
  ];
  function Watch7({ ar }) {
    const steps = [
      ['<b>لجنتان للعهدين الدوليين:</b> المدنية والسياسية، ثم الاقتصادية والاجتماعية والثقافية.', 'أول اتنين: لكل عهد لجنة. والتقسيم ده من عندنا عشان تعدّهم صح.'],
      ['<b>ثلاث لجان لفئات من الناس:</b> الطفل، والمرأة، والعمال المهاجرون.', 'كده بقوا خمسة: اتنين وتلاتة.'],
      ['<b>لجنتان لأفعال تحظرها الاتفاقيات:</b> التعذيب، والتمييز العنصري. فالمجموع <b>سبع هيئات</b> (ص 87).', 'اتنين وتلاتة واتنين يبقوا سبعة. لو عدّيت ستة يبقى نسيت واحدة.']
    ];
    const [i, ctl] = useSteps(steps.length, 4600), n = [2, 5, 7][i];
    return html`<${Fg} ar=${ar} cap=${steps[i]} bar=${html`<${Bar} n=${steps.length} i=${i} ctl=${ctl} />`}><div className="hrv8-w" style=${{ gap: '5px' }}>
      <div className="hrv8-pair"><b>اللجنة</b><i></i><b>ما تراقبه</b></div>
      ${G7.map((g, a) => html`<div key=${a} className=${dim(a <= i)} style=${{ display: 'grid', gap: '4px' }}><p className="hrv8-gh">${g[0]}</p>${g[1].map((r, b) => html`<div key=${b} className="hrv8-pair"><span>${r[0]}</span><i>←</i><span>${r[1]}</span></div>`)}</div>`)}
      <div className="hrv8-one">العدد حتى الآن: ${n}</div>
    </div></${Fg}>`;
  }

  /* ── section 11: the three merits on paper, then what happened to each, then the single voice ── */
  const FLIP = [
    ['قبول الاختلاف في الآراء', 'الاختلاف صار خروجاً عن الجماعة ومروقاً عن الوحدة'],
    ['أفكار منزهة عن الأهواء: الحق حق بمضمونه', 'الأمر معقود على رأي «الزعيم التاريخي الملهم»'],
    ['مدرسة للديمقراطية: ترشيح الأصلح وصدق التصويت', 'تزوير ومساومات، واحتكار المسئوليات لذوي القربى وأهل الولاء']
  ];
  function PartyFlip({ ar }) {
    const steps = [
      ['للأحزاب <b>في الجانب النظري</b> ثلاث مزايا كبرى في بث الثقافة السياسية.', 'ده الكلام على الورق، وكله حلو.'],
      ['<b>انقلبت الأولى:</b> صار الاختلاف في الرأي مروقاً عن الوحدة وتوهيناً للصف.', 'رأيك مختلف؟ يبقى إنت ضدنا.'],
      ['<b>وانقلبت الثانية:</b> انعقد الأمر على رأي الزعيم، فغابت الأفكار المنزهة عن الأهواء.', 'بقى المهم مين قال، مش قال إيه.'],
      ['<b>وانقلبت الثالثة:</b> قامت الانتخابات الحزبية على التزوير والمساومات، واحتكرت فئة معدودة المسئوليات.', 'القريب والصاحب قبل الأصلح.'],
      ['قامت الحياة السياسية على <b>وحدانية الحزب الحاكم، والبنية الهيكلية، والزعامة الفذة</b>، فنتجت <b>وحدانية الفكر السياسي</b>.', 'حزب واحد، وهيكل واحد، وزعيم واحد: يطلع رأي واحد.'],
      ['<b>النتائج:</b> إقصاء المشاركة، ونبذ الشورى، وتعطيل الاجتهاد، وتربية الناس على الاتباعية بعنوان <b>«الانضباط»</b>.', 'عشان كده بقت عقبة: مبتوعّيش المواطن بحقوقه.']
    ];
    const [i, ctl] = useSteps(steps.length, 4400);
    return html`<${Fg} ar=${ar} cap=${steps[i]} bar=${html`<${Bar} n=${steps.length} i=${i} ctl=${ctl} />`}><div className="hrv8-w" style=${{ minHeight: '21em', alignContent: 'start' }}>
      ${i < 4 && html`<div className="hrv8-flip"><b>في الجانب النظري</b><b>في الواقع</b></div>`}
      ${i < 4 && FLIP.map((f, j) => html`<div key=${j} className="hrv8-flip"><${Bx} cls=${i > j ? '' : 'good'}>${f[0]}</${Bx}><div className=${dim(i > j)} style=${{ display: 'grid' }}><${Bx} cls=${i > j ? 'bad' : ''}>${i > j ? f[1] : '؟'}</${Bx}></div></div>`)}
      ${i >= 4 && html`<p className="hrv8-gh">أشكال الوحدانية الثلاثة</p>`}
      ${i >= 4 && html`<div className="hrv8-mono">${['الحزب الحاكم', 'البنية الهيكلية', 'الزعامة الفذة'].map(x => html`<${Bx} key=${x} cls="on">${x}</${Bx}>`)}</div>`}
      ${i >= 4 && html`<p className="hrv8-dn" aria-hidden="true">▼</p>`}
      ${i >= 4 && html`<div className="hrv8-one">وحدانية الفكر السياسي</div>`}
      ${i >= 4 && html`<div className=${dim(i >= 5)} style=${{ display: 'grid', gap: '7px' }}><p className="hrv8-dn" aria-hidden="true">▼</p><${Ol} items=${['إقصاء المشاركة', 'نبذ الشورى', 'تعطيل الاجتهاد', 'الاستقالة والاتباعية باسم «الانضباط»']} /></div>`}
    </div></${Fg}>`;
  }

  /* ── section 12: two switches of the media blackout; the six items are our own examples ── */
  const NEWS = [['برنامج مسابقات', 'fun'], ['حفلة غنائية', 'fun'], ['حلقة عن حقوقك في الدستور', 'edu'], ['برنامج ثقافي', 'edu'], ['خبر يرضي عن الأوضاع القائمة', 'calm'], ['نقد للأوضاع القائمة', 'crit']];
  function DimNews({ ar }) {
    const [a, setA] = useState(false), [b, setB] = useState(false), on = t => !(a && t === 'edu') && !(b && t === 'crit');
    const cap = a && b ? ['لا يبلغ علم المواطنين إلا ما يحمل <b>الرضا بالأوضاع القائمة</b>، ويصرف عن التطلع إلى تغييرها.', 'تسلية وأخبار حلوة بس. مش هيخطر على بالك تطالب بحاجة.'] : a ? ['غلبت <b>البرامج الترفيهية</b> على المواد التكوينية والتربية الثقافية.', 'اللي كان هيعرّفك حقك اتشال، والتسلية فضلت.'] : b ? ['<b>الانتقاء المقصود</b> بين مضامين المادة الإعلامية يحجب ما يبعث على النقد.', 'اللي بينتقد مبيوصلش. إنت شايف اللي حد اختاره لك.'] : ['شغل وسيلتي التعتيم الإعلامي، ولاحظ ما يبقى على الشاشة.', 'دلوقتي كل حاجة بتوصل. دوس على المفتاحين.'];
    return html`<${Fg} ar=${ar} cap=${cap}><div className="hrv8-w">
      <button className="hrv8-sw" aria-pressed=${String(a)} onClick=${() => setA(!a)}><i></i><span>تغليب البرامج الترفيهية</span></button>
      <button className="hrv8-sw" aria-pressed=${String(b)} onClick=${() => setB(!b)}><i></i><span>الانتقاء المقصود للمضامين</span></button>
      <div className="hrv8-tv"><div className="hrv8-chips">${NEWS.map(x => html`<span key=${x[0]} className=${on(x[1]) ? '' : 'hrv8-x'}>${x[0]}</span>`)}</div></div>
      <${Bx} t="ما يبلغ علم المواطن" cls=${a && b ? 'bad' : ''}><div style=${{ minHeight: '3.2em' }}>${a && b ? 'ترفيه، وما يحمل الرضا بالأوضاع القائمة.' : a ? 'ترفيه وأخبار، بلا تربية ثقافية.' : b ? 'لا يصل إليه نقد الأوضاع القائمة.' : 'الترفيه والثقافة والخبر والنقد معاً.'}</div></${Bx}>
      <p className="hrv8-mu">أمثلة البرامج من عندنا، والوسيلتان من الكتاب (ص 151).</p>
    </div></${Fg}>`;
  }

  /* ── section 12: why the aware voter stays home, and what brings him back ── */
  const WHY = ['مترشح وحيد يستأثر بوسائل الإعلام', 'حزب واحد أو حزب مهيمن', 'سلطة إدارية موالية لمرشحي الحزب'], CURE = ['الإيمان بالحقوق', 'الاطمئنان إلى صدق السلطة', 'التعويل على آليات قانونية'];
  function Ballot({ ar }) {
    const steps = [
      ['المواطن <b>الواعي</b> يعرف حقه في الاقتراع، لكنه لا ينشط لممارسته في حملة يعلم أن <b>نتائجها مقررة سلفاً</b>.', 'ده مش جاهل بحقه. ده شايف إن مفيش فايدة.'],
      ['<b>إما</b> لأن التصويت لا يخرج عن <b>مترشح وحيد</b> لا منافس له ويستأثر بوسائل الإعلام.', 'سبب أول: اسم واحد في الورقة.'],
      ['<b>أو</b> لأن الحزب <b>حزب واحد أو مهيمن</b> على الحياة السياسية.', 'سبب تاني: حزب واكل كل حاجة.'],
      ['<b>أو</b> لأن <b>السلطة الإدارية موالية</b> لمرشحي هذا الحزب، أو لا تملك أن تفسح المجال للمنافسين.', 'سبب تالت: اللي بينظم واقف مع طرف.'],
      ['<b>الشرط الأول لإقباله:</b> الإيمان بحقوقه القائم على <b>العلم بمضامينها والتسليم بشرعيتها</b>.', 'نبدأ العلاج: يصدّق إن ده حقه.'],
      ['<b>الشرط الثاني:</b> الاطمئنان إلى <b>صدق السلطة الحاكمة</b> في الإقرار بها ورعايتها وتنظيم ممارستها باحترام ونزاهة.', 'ويطمّن إن الحاكم بيتكلم جد.'],
      ['<b>الشرط الثالث:</b> التعويل على <b>آليات قانونية</b> لتقويم الاختلال وردع الانتهاك، مع الثقة في فاعليتها ونزاهتها أو حيادها.', 'ولو حد لعب، فيه قانون يوقفه. كده ينزل يصوّت.']
    ];
    const [i, ctl] = useSteps(steps.length, 4200), ok = i === 6, cx = [0, 0, 0, 0, 40, 80, 118][i];
    return html`<${Fg} ar=${ar} cap=${steps[i]} bar=${html`<${Bar} n=${steps.length} i=${i} ctl=${ctl} />`}><div className="hrv8-w">
      <svg className="hrv8-svg" viewBox="0 0 330 118" role="img" aria-label=${ok ? 'المواطن وصل إلى صندوق الاقتراع' : 'المواطن بعيد عن صندوق الاقتراع'}>
        <path d="M10 108H320" stroke="var(--line)" strokeWidth="2.4" />
        <rect x="14" y="56" width="82" height="52" rx="5" fill="var(--paper)" stroke=${ok ? 'var(--ok)' : 'var(--fig-k)'} strokeWidth="2.6" /><path d="M36 56h38" stroke="var(--ink)" strokeWidth="5" /><text x="55" y="88" fontSize="16" fontWeight="700" fill="var(--ink)">الاقتراع</text>
        ${ok && html`<g fill="none" stroke="var(--ok)" strokeWidth="2.5"><path d="M44 30h22v24h-22z" /><path d="M49 41l5 5l8-9" /></g>`}
        <g className="hrv8-walk" style=${{ transform: `translateX(${-cx}px)`, transition: 'transform .6s' }}><circle cx="272" cy="44" r="13" fill="var(--paper)" stroke="var(--fig-k)" strokeWidth="2.6" /><path d="M250 106c0-28 8-40 22-40s22 12 22 40" fill="var(--paper)" stroke="var(--fig-k)" strokeWidth="2.6" /><path d=${i > 3 ? 'M267 48q5 5 10 0' : 'M267 51q5 -5 10 0'} fill="none" stroke="var(--fig-k)" strokeWidth="2" strokeLinecap="round" /><text x="272" y="22" fontSize="15" fontWeight="700" fill="var(--fig-k)">مواطن واعٍ</text></g>
      </svg>
      <${Bx} t=${i < 4 ? 'نتائجها مقررة سلفاً' : 'شروط الإقبال على الممارسة'} cls=${i < 4 ? 'bad' : 'good'}><div className="hrv8-ol" style=${{ marginTop: '4px' }}>${(i < 4 ? WHY : CURE).map((x, j) => html`<div key=${j} className=${dim(i > (i < 4 ? j : j + 3))}><i>${j + 1}</i><span>${x}</span></div>`)}</div></${Bx}>
    </div></${Fg}>`;
  }

  /* ── section 13: where on the way from the right to its exercise does each obstacle stand? (the three stations are ours) ── */
  function RightPath({ ar }) {
    const steps = [
      ['بين المواطن وحقه ثلاث محطات: أن <b>يعرفه</b>، ثم أن <b>يطالب به</b>، ثم أن <b>يمارسه</b>.', 'المحطات دي من عندنا عشان ترتّب العقبات في دماغك.'],
      ['<b>الأمية</b> تبقي الأغلبية فاقدين للوعي السياسي بحقوقهم.', 'وقف من أول محطة: مش عارف.'],
      ['<b>الأحزاب والتحزب:</b> لا تشكل البنية المواتية لتوعية المواطن بحقوقه.', 'المفروض توعّيه، وبقت بتطلب منه يمشي وراها.'],
      ['<b>التعتيم الإعلامي:</b> لا يبلغه إلا ما يحمل الرضا بالأوضاع القائمة.', 'المعلومة نفسها محجوبة.'],
      ['<b>الإحباط وفتور الحوافز:</b> زهد في الحقوق وفتور العزائم في طلبها.', 'عارف، بس شايف إن مفيش فايدة.'],
      ['<b>معوقات الممارسة:</b> عوامل موضوعية مسلطة على المواطن في الحياة العامة.', 'عارف وعايز، بس الظروف من بره بتمنعه.'],
      ['الأربع الأولى <b>معوقات الإدراك والوعي</b> (ذاتية واجتماعية)، والباقي <b>معوقات الممارسة</b> (موضوعية).', 'اسأل نفسك: المشكلة في وعيه ولا في الظروف؟']
    ];
    const [i, ctl] = useSteps(steps.length, 4000);
    const gate = (t, L) => html`<div className=${'hrv8-gate' + (L.some(x => i >= x[1]) ? ' hrv8-hit' : '')}><b>${t}</b><div>${L.map(x => html`<span key=${x[0]} style=${{ visibility: i >= x[1] ? 'visible' : 'hidden' }}>${x[0]}</span>`)}</div></div>`;
    const lab = s => html`<p className="hrv8-gh" style=${{ visibility: i === 6 ? 'visible' : 'hidden' }}>${s}</p>`;
    return html`<${Fg} ar=${ar} cap=${steps[i]} bar=${html`<${Bar} n=${steps.length} i=${i} ctl=${ctl} />`}><div className="hrv8-w" style=${{ gap: '4px' }}>
      ${lab('1- معوقات الإدراك والوعي')}
      ${gate('يعرف حقه', [['أ- الأمية', 1], ['ب- الأحزاب والتحزب', 2], ['ج- التعتيم الإعلامي', 3]])}<p className="hrv8-dn" aria-hidden="true">▼</p>
      ${gate('يطالب به', [['د- الإحباط وفتور الحوافز', 4]])}<p className="hrv8-dn" aria-hidden="true">▼</p>
      ${lab('2- معوقات الممارسة')}
      ${gate('يمارسه', [['أنظمة الاستثناء في الحكم', 5], ['اختلال البنية الاجتماعية والتفاوت بين الطبقات', 5], ['اختلال الأمن وتسلط الإدارة وتبعية القضاء', 5]])}
    </div></${Fg}>`;
  }
  Object.assign(window.FIGS, { 'hr-fpillars': Pillars, 'hr-fposts': Posts, 'hr-farab': Arab, 'hr-fworld': World, 'hr-watch7': Watch7, 'hr-partyflip': PartyFlip, 'hr-dimnews': DimNews, 'hr-ballot': Ballot, 'hr-rightpath': RightPath });
})();
