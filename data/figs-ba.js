// Visuals for the Business Administration notes (names 'ba-…'), built on figs.js (window.FIGKIT).
// Every label and caption comes from the course material and the site's notes. build.mjs copies this file to data/; app.js loads it on demand.
(function(){ if (!document.getElementById('fba-accent')) { const s = document.createElement('style'); s.id = 'fba-accent'; s.textContent = '[data-fig^="ba-"]{ --fig-k: var(--k-fp); --fig-s: var(--s-fp); }'; document.head.appendChild(s); } })();
/* ── part L1 ── */
/* ── part L1 ── */
// Business Administration visuals, Lecture 1 (Fundamentals of Management): the definition as a picture, the pyramid of levels, the circle of the five functions, old and new manager,
// effectiveness and efficiency, the three skills by level, who pays the debts, the input-output model, the two environments. Everything comes from the lecture's notes; our own examples say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop } = window.FIGKIT;
  const CSS = `
.bav1-svg{ display:block; width:100%; height:auto; max-width:440px !important; margin:0 auto; }
.bav1-svg text{ fill:var(--ink); font-family:var(--body); }
.bav1-svg text.bav1-mu{ fill:var(--graphite); } .bav1-svg text.bav1-k{ fill:var(--fig-k); font-weight:700; } .bav1-svg text.bav1-r{ fill:var(--pen); font-weight:700; } .bav1-svg text.bav1-ok{ fill:var(--ok); font-weight:700; }
.bav1-bx{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.5; transition:fill .4s, stroke .4s; }
.bav1-bx.bav1-on{ fill:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); stroke:var(--fig-k); stroke-width:2.6; }
.bav1-ln{ fill:none; stroke:var(--graphite); stroke-width:2; } .bav1-ln.bav1-on{ stroke:var(--fig-k); stroke-width:3; } .bav1-ln.bav1-x{ stroke:var(--pen); stroke-width:3; }
.bav1-w{ max-width:440px; margin:0 auto; color:var(--ink); }
.bav1-card{ border:1.5px solid var(--fig-k); border-radius:9px; background:var(--paper); padding:8px 10px; margin-top:8px; font-size:.86rem; line-height:1.4; }
.bav1-card b.bav1-t{ display:block; font-size:.98rem; color:var(--fig-k); }
.bav1-tabs{ display:grid; gap:6px; margin-bottom:8px; }
.bav1-tabs button, .bav1-chips button{ font:700 .82rem/1.2 var(--body); min-height:38px; padding:5px 4px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.bav1-tabs button[aria-pressed="true"], .bav1-chips button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.bav1-chips{ display:flex; flex-wrap:wrap; gap:6px; justify-content:center; margin-top:8px; } .bav1-chips button{ padding:5px 9px; min-height:34px; font-weight:600; }
.bav1-rows{ display:grid; gap:4px; margin-top:8px; }
.bav1-rows > div{ display:grid; grid-template-columns:22px minmax(0,1fr); gap:8px; border:1px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 8px; font-size:.86rem; line-height:1.32; }
.bav1-rows > div > b{ color:var(--fig-k); } .bav1-rows > div.bav1-book{ border-style:dashed; }
.bav1-q{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:6px; }
.bav1-q > p{ margin:0; text-align:center; font:700 .82rem/1.25 var(--body); color:var(--graphite); }
.bav1-q > p.bav1-full{ grid-column:1 / -1; text-align:left; color:var(--ink); margin-top:2px; }
.bav1-q button{ font:600 .84rem/1.3 var(--body); min-height:58px; padding:6px; border-radius:9px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.bav1-q button[aria-pressed="true"]{ border-color:var(--fig-k); box-shadow:0 0 0 1.5px var(--fig-k); background:color-mix(in srgb, var(--fig-k) 16%, var(--paper)); }
.bav1-sk{ display:grid; gap:9px; margin-top:4px; } .bav1-sk > div{ font-size:.86rem; line-height:1.35; }
.bav1-sk b{ display:block; } .bav1-sk span.bav1-tr{ display:block; height:18px; border-radius:5px; background:var(--paper-2); border:1px solid var(--line); margin:3px 0; overflow:hidden; }
.bav1-sk span.bav1-tr i{ display:block; height:100%; background:var(--fig-k); transition:width .5s; }
@media (prefers-reduced-motion: reduce){ .bav1-bx, .bav1-sk span.bav1-tr i{ transition:none; } }
`;
  if (!document.getElementById('bav1-css')) { const s = document.createElement('style'); s.id = 'bav1-css'; s.textContent = CSS; document.head.appendChild(s); }
  const Head = (x, y, r, c) => html`<path d="M-5 -8 L0 0 L5 -8" transform=${`translate(${x} ${y}) rotate(${r})`} className=${'bav1-ln' + (c ? ' ' + c : '')} strokeLinejoin="round" />`;
  const Man = (x, y, on, k) => html`<g key=${k} transform=${`translate(${x} ${y})`}><circle cx="0" cy="-13" r="7" className=${'bav1-bx' + (on ? ' bav1-on' : '')} /><path d="M-12 14V6a10 10 0 0 1 24 0V14Z" className=${'bav1-bx' + (on ? ' bav1-on' : '')} /></g>`;

  /* ── section 0: the definition in three parts ── */
  function Define({ ar }) {
    const steps = [
      { en: '<b>1. Organizational resources.</b> Management uses different resources: human, physical, financial, technical, etc.', ar: 'أول جزء هو <b>الموارد</b>: بشرية ومادية ومالية وفنية وغيرها، واسمها الـ organizational resources.' },
      { en: '<b>2. Managerial functions.</b> It works through planning, organizing, staffing, leading, and controlling.', ar: 'تاني جزء هو <b>الوظايف الإدارية</b> الخمسة: التخطيط والتنظيم والـ staffing والقيادة والرقابة.' },
      { en: '<b>3. Organizational goals.</b> All of this is to achieve specific objectives.', ar: 'تالت جزء هو <b>الأهداف</b>: كل ده عشان نحقق أهداف محددة، واسمها الـ organizational goals.' },
      { en: '<b>Management</b> is the whole <b>process</b>. The <b>manager</b> is a <b>person</b>, responsible for the work performance of other people.', ar: 'الـ <b>management</b> هي <b>العملية</b> كلها. أما الـ <b>manager</b> فهو <b>شخص</b> مسؤول عن أداء شغل ناس تانية.' }
    ];
    const [i, ctl] = useSteps(steps.length, 3400), all = i === 3;
    const R = ['human', 'physical', 'financial', 'technical'], F = ['planning', 'organizing', 'staffing', 'leading', 'controlling'];
    return html`<figure className="fig"><div className="fig-stage"><svg className="bav1-svg" viewBox="0 0 330 244" role="img" aria-label="Resources go through the five managerial functions to reach the goals">
      <text x="42" y="18" textAnchor="middle" fontSize="15" className="bav1-k">Resources</text>
      ${R.map((t, j) => html`<g key=${t}><rect x="3" y=${32 + j * 38} width="80" height="30" rx="6" className=${'bav1-bx' + (i === 0 || all ? ' bav1-on' : '')} /><text x="43" y=${52 + j * 38} textAnchor="middle" fontSize="15">${t}</text></g>`)}
      <g className=${pop(i >= 1)}><path d="M88 108H107" className="bav1-ln bav1-on" />${Head(108, 108, -90, 'bav1-on')}<text x="166" y="18" textAnchor="middle" fontSize="15" className="bav1-k">Functions</text>
        <rect x="112" y="28" width="108" height="160" rx="10" className=${'bav1-bx' + (i === 1 || all ? ' bav1-on' : '')} />${F.map((t, j) => html`<text key=${t} x="166" y=${53 + j * 29} textAnchor="middle" fontSize="15">${t}</text>`)}</g>
      <g className=${pop(i >= 2)}><path d="M225 108H243" className="bav1-ln bav1-on" />${Head(244, 108, -90, 'bav1-on')}<text x="287" y="18" textAnchor="middle" fontSize="15" className="bav1-k">Goals</text>
        <circle cx="287" cy="108" r="38" className=${'bav1-bx' + (i >= 2 ? ' bav1-on' : '')} /><circle cx="287" cy="108" r="24" className="bav1-bx" /><circle cx="287" cy="108" r="9" fill="var(--fig-k)" /></g>
      <g className=${pop(all)}>${Man(118, 222, true)}<text x="140" y="228" fontSize="15" fontWeight="700">manager = the person</text></g></svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 3: the pyramid of the three levels ── */
  function Levels({ ar }) {
    const L = [
      ['Top management', 'upper, senior', 'chairman', 'president, vice president, CEO', 'M165 8L217 76H113Z'],
      ['Middle management', '(no other name given)', 'heads of departments', 'plant manager, operations manager, division head', 'M110 80H220L272 148H58Z'],
      ['First-line management', 'lower, first level, supervisory', 'office manager', 'supervisor, coordinator, office manager', 'M55 152H275L327 220H3Z']];
    const steps = [
      { en: 'The <b>top</b> is the narrow end: a relatively small group that manages the overall organization.', ar: 'فوق عند الطرف الضيق الإدارة <b>العليا</b>: مجموعة صغيرة بتدير المنظمة كلها.' },
      { en: 'The <b>middle</b> implements the policies and plans developed by top managers.', ar: 'في النص الإدارة <b>الوسطى</b>: بتنفّذ السياسات والخطط اللي حطتها الإدارة العليا.' },
      { en: 'The <b>first line</b> supervises and coordinates the activities of operating employees.', ar: 'تحت الإدارة <b>المباشرة</b>: بتشرف على الموظفين اللي بينفّذوا الشغل وبتنسّق بينهم.' }
    ];
    const [i, ctl] = useSteps(3, 3600), T = [['Top', 62], ['Middle', 120], ['First-line', 192]];
    return html`<figure className="fig"><div className="fig-stage"><svg className="bav1-svg" viewBox="0 0 330 226" role="img" aria-label="A pyramid: top, middle and first-line management">
      ${L.map((l, j) => html`<g key=${j}><path d=${l[4]} className=${'bav1-bx' + (i === j ? ' bav1-on' : '')} strokeLinejoin="round" /><text x="165" y=${T[j][1]} textAnchor="middle" fontSize="16" fontWeight="700">${T[j][0]}</text></g>`)}</svg>
      <div className="bav1-w bav1-card" dir="ltr"><b className="bav1-t">${L[i][0]}</b><b>Other names:</b> ${L[i][1]}<br/><b>Example (slide):</b> ${L[i][2]}<br/><b>Examples (book):</b> ${L[i][3]}</div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 4: the circle of the five functions, with our own example (a class trip) ── */
  function Cycle({ ar }) {
    const N = ['Planning', 'Organizing', 'Staffing', 'Influencing', 'Controlling'], KEY = [['determining', 'tasks'], ['assigning', 'tasks'], ['pool of', 'applicants'], ['guiding', 'activities'], ['measurement', 'and correction']];
    const steps = [
      { en: '<b>Planning:</b> determining the tasks that must be performed to attain the goals. <i>Our example, a class trip:</i> list what must be done.', ar: 'الـ <b>planning</b>: نحدد المهام المطلوبة عشان نوصل للأهداف. مثال من عندنا، رحلة للدفعة: نكتب إيه اللي لازم يتعمل.' },
      { en: '<b>Organizing:</b> assigning these tasks to members, and orderly uses for all resources. <i>Trip:</i> Mona books the bus, Ali collects the money.', ar: 'الـ <b>organizing</b>: نوزّع المهام على الناس وننظم الموارد. في الرحلة: منى تحجز الأتوبيس وعلي يلم الفلوس.' },
      { en: '<b>Staffing:</b> create a pool of applicants and choose the right person, right place, right time. <i>Trip:</i> five people offer to guide, we choose one.', ar: 'الـ <b>staffing</b>: نجمع متقدمين ونختار الشخص المناسب في المكان والوقت المناسب. في الرحلة: خمسة عايزين يبقوا مرشدين، فنختار واحد.' },
      { en: '<b>Influencing (leading):</b> guiding the activities and members in appropriate directions. <i>Trip:</i> explain, encourage, motivate.', ar: 'الـ <b>influencing</b> أو الـ leading: نوجّه الناس والأنشطة في الاتجاه الصح. في الرحلة: نشرح ونشجّع ونحفّز.' },
      { en: '<b>Controlling (monitoring):</b> ongoing measurement and correction of performance. <i>Trip:</i> we are 20 minutes late, so we shorten one stop.', ar: 'الـ <b>controlling</b> أو الـ monitoring: قياس الأداء وتصحيحه باستمرار. في الرحلة: اتأخرنا 20 دقيقة، فنقصّر محطة.' },
      { en: 'Then back to <b>planning</b>. The five functions form a circle, and they are interrelated.', ar: 'وبعدها نرجع تاني للـ <b>planning</b>. الوظايف الخمسة دايرة، ومرتبطين ببعض.' }
    ];
    const [i, ctl] = useSteps(steps.length, 4200), P = a => [165 + 106 * Math.cos(a * Math.PI / 180), 136 + 106 * Math.sin(a * Math.PI / 180)];
    return html`<figure className="fig"><div className="fig-stage"><svg className="bav1-svg" viewBox="0 0 330 250" role="img" aria-label="A circle: planning, organizing, staffing, influencing, controlling, then planning again">
      <circle cx="165" cy="136" r="106" className="bav1-ln" />
      ${N.map((_, j) => { const a = -54 + j * 72, [x, y] = P(a); return html`<g key=${'a' + j}>${Head(x, y, a, i === j + 1 || (i === 5 && j === 4) ? 'bav1-on' : '')}</g>`; })}
      ${N.map((t, j) => { const [x, y] = P(-90 + j * 72); return html`<g key=${t}><rect x=${x - 54} y=${y - 19} width="108" height="38" rx="9" className=${'bav1-bx' + (i === j || (i === 5 && j === 0) ? ' bav1-on' : '')} /><text x=${x} y=${y + 5} textAnchor="middle" fontSize="15" fontWeight="700">${j + 1}. ${t}</text></g>`; })}
      ${(KEY[i] || ['and again:', 'a circle']).map((t, j) => html`<text key=${j} x="165" y=${148 + j * 19} textAnchor="middle" fontSize="15.5" className="bav1-k">${t}</text>`)}</svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 6: old and new manager ── */
  const ROLES = [
    ['Thinks of himself as a boss, manager, director, or controller.', 'Thinks of himself as a team leader, sponsor, facilitator, supporter, or internal consultant.'],
    ['Manages group members.', 'Works with and for group members.'],
    ['Concerned about commands and instructions.', 'Concerned about results.'],
    ['Makes most of his decisions alone.', 'Invites others to join in decision making.'],
    ['Hides information.', 'Shares information.'],
    ['Works within a set organizational structure.', 'Changes organizational structure in response to changes and developments.'],
    ['Tries to master one major discipline.', 'Tries to master a broad array of technical and managerial disciplines.']];
  function OldNew({ ar }) {
    const [m, setM] = useState(0);
    return html`<figure className="fig"><div className="fig-stage"><div className="bav1-w" dir="ltr">
      <div className="bav1-tabs" style=${{ gridTemplateColumns: '1fr 1fr' }}>${['Old manager', 'New manager'].map((t, j) => html`<button key=${j} aria-pressed=${String(m === j)} onClick=${() => setM(j)}>${t}</button>`)}</div>
      <svg className="bav1-svg" viewBox="0 0 330 124" role="img" aria-label=${m ? 'The new manager stands inside the team, with two-way arrows' : 'The old manager stands above the team, with one-way arrows'}>
        ${m === 0 ? html`<g>${Man(165, 26, true)}<path d="M125 42H205" className="bav1-ln" /><text x="190" y="22" fontSize="15" className="bav1-mu">boss</text>
          ${[45, 125, 205, 285].map(x => html`<g key=${x}><path d=${`M165 46L${x} 78`} className="bav1-ln" />${Head(x, 79, x < 165 ? 60 * (165 - x) / 120 : -60 * (x - 165) / 120)}${Man(x, 106, false)}</g>`)}</g>`
        : html`<g>${[45, 105, 225, 285].map(x => Man(x, 80, false, x))}${Man(165, 80, true)}<text x="165" y="118" textAnchor="middle" fontSize="15" className="bav1-k">team leader</text>
          ${[45, 105, 225, 285].map(x => { const h = Math.abs(x - 165) > 80 ? 4 : 30; return html`<g key=${'c' + x}><path d=${`M165 52Q${(x + 165) / 2} ${h} ${x} 56`} className="bav1-ln bav1-on" />${Head(x, 57, x < 165 ? 38 : -38, 'bav1-on')}</g>`; })}${Head(165, 54, 0, 'bav1-on')}</g>`}</svg>
      <div className="bav1-rows">${ROLES.map((r, j) => html`<div key=${j} className=${j > 4 ? 'bav1-book' : ''}><b>${j + 1}</b><span>${r[m]}${j > 4 ? ' (book)' : ''}</span></div>`)}</div></div></div>
      <${Cap} en=${m ? 'The <b>new</b> manager is inside the team, and information moves both ways.' : 'The <b>old</b> manager is above the group: commands go down, information stays with him. Press <b>New manager</b>.'} ar=${m ? 'المدير <b>الحديث</b> واقف وسط الفريق، والمعلومات رايحة جاية.' : 'المدير <b>القديم</b> واقف فوق المجموعة: الأوامر نازلة، والمعلومات عنده لوحده. اضغط على الزرار التاني وقارن.'} showAr=${ar} /></figure>`;
  }

  /* ── section 7: the four cases ── */
  const CASES = [
    [0, 0, 'Wanted, but too expensive', 'High effectiveness, low efficiency', 'Chooses the right goals, but does a poor job of using resources.', 'A product that customers want, but that is too expensive for them to buy.', 'الهدف صح، بس الموارد اتبددت: العميل عايز المنتج بس غالي عليه.'],
    [0, 1, 'Wanted, and affordable', 'High effectiveness, high efficiency', 'Chooses the right goals and makes good use of resources.', 'A product that customers want at a quality and price that they can afford.', 'الهدف صح والموارد مستخدمة كويس. دي الحالة اللي كل مدير عايزها.'],
    [1, 0, 'Not wanted, low quality', 'Low effectiveness, low efficiency', 'Chooses wrong goals and makes poor use of resources.', 'A low-quality product that customers do not want.', 'الهدف غلط والموارد كمان اتبددت: منتج جودته قليلة ومحدش عايزه.'],
    [1, 1, 'Not wanted, high quality', 'Low effectiveness, high efficiency', 'Chooses inappropriate goals, but makes good use of resources.', 'A high-quality product that customers do not want.', 'الشغل نفسه معمول كويس، بس الهدف مش مناسب: منتج جودته عالية ومحدش عايزه.']];
  function EffEff({ ar }) {
    const [c, setC] = useState(0), k = CASES[c];
    const cell = j => html`<button aria-pressed=${String(c === j)} onClick=${() => setC(j)}>${CASES[j][2]}</button>`;
    return html`<figure className="fig"><div className="fig-stage"><div className="bav1-w" dir="ltr"><div className="bav1-q">
      <p>Low efficiency<br/>(resources wasted)</p><p>High efficiency<br/>(resources used well)</p>
      <p className="bav1-full">High effectiveness (right goals)</p>${cell(0)}${cell(1)}
      <p className="bav1-full">Low effectiveness (wrong goals)</p>${cell(2)}${cell(3)}</div>
      <div className="bav1-card"><b className="bav1-t">${k[3]}</b><b>The manager:</b> ${k[4]}<br/><b>Result:</b> ${k[5]}</div></div></div>
      <${Cap} en="Press each case. Ask two questions: do customers <b>want</b> it (effectiveness)? Were the resources <b>used well</b> (efficiency)?" ar=${k[6]} showAr=${ar} /></figure>`;
  }

  /* ── section 10: the three skills at each level (lengths are ours: they show only more or less) ── */
  const SK = [['Conceptual', 'analyze and diagnose, cause and effect, the big picture', [92, 60, 28]], ['Human', 'understand, alter, lead, and control behavior', [92, 92, 92]], ['Technical', 'job-specific knowledge and techniques', [28, 60, 92]]];
  function Skills({ ar }) {
    const [l, setL] = useState(2);
    const C = [
      ['At the <b>top</b>: conceptual skills matter most, technical skills least.', 'عند الإدارة <b>العليا</b>: الـ conceptual أهم حاجة، والـ technical أقل.'],
      ['In the <b>middle</b>: conceptual skills are more important than on the first line, technical skills less.', 'عند الإدارة <b>الوسطى</b>: الـ conceptual أهميتها زادت عن المباشرة، والـ technical قلّت.'],
      ['On the <b>first line</b>: technical skills matter much more than they do at the top. Now move up.', 'عند الإدارة <b>المباشرة</b>: الـ technical أهم بكتير من أهميتها فوق. اطلع لفوق وشوف الفرق.']][l];
    return html`<figure className="fig"><div className="fig-stage"><div className="bav1-w" dir="ltr">
      <div className="bav1-tabs" style=${{ gridTemplateColumns: 'repeat(3, minmax(0,1fr))' }}>${['First-line', 'Middle', 'Top'].map((t, j) => html`<button key=${j} aria-pressed=${String(l === 2 - j)} onClick=${() => setL(2 - j)}>${t}</button>`)}</div>
      <div className="bav1-sk">${SK.map(s => html`<div key=${s[0]}><b>${s[0]}</b><span className="bav1-tr"><i style=${{ width: s[2][l] + '%' }}></i></span>${s[1]}</div>`)}</div></div></div>
      <${Cap} en=${C[0] + ' Human skills are extremely important at <b>all</b> levels. (Bar lengths are ours: more or less only.)'} ar=${C[1] + ' والـ human مهمة جدًا في <b>كل</b> المستويات. (طول الشريط من عندنا.)'} showAr=${ar} /></figure>`;
  }

  /* ── section 12: who pays the debts? ── */
  const FORMS = [
    ['Sole proprietorship', 1, 'Owned and managed by one individual. Not a legal entity.', 'The owner, personally.', "Terminates on the owner's death or withdrawal.", 'صاحب الشغل بيدفع الديون من <b>فلوسه الشخصية</b>، لأن المشروع مش كيان قانوني منفصل عنه.'],
    ['General partnership', 1, 'Two or more individuals or entities form a business for profit.', 'Each partner is liable for all business debts and for the actions of the other partners.', "Dissolves on a partner's death or withdrawal, unless the agreement provides otherwise.", 'كل شريك مسؤول عن <b>كل</b> الديون، وكمان عن تصرفات باقي الشركا.'],
    ['Limited liability company', 0, 'One or more owners. Liability protection with the simplicity of a partnership.', 'Partners are not liable for business debts.', "May dissolve on an owner's death or withdrawal (state law).", 'فيه حماية: الشركا <b>مش مسؤولين</b> عن ديون الشركة.'],
    ['Corporation', 0, 'A legal entity with most of the rights and duties of a natural person.', 'Shareholders are generally liable only for the amount of their investment.', 'Perpetual life: it survives the death of owners.', 'المساهم آخره <b>المبلغ اللي استثمره</b>، والشركة بتكمل حتى لو الملاك ماتوا.']];
  function Legal({ ar }) {
    const [f, setF] = useState(0), k = FORMS[f], open = k[1];
    return html`<figure className="fig"><div className="fig-stage"><div className="bav1-w" dir="ltr">
      <div className="bav1-tabs" style=${{ gridTemplateColumns: '1fr 1fr' }}>${FORMS.map((x, j) => html`<button key=${j} aria-pressed=${String(f === j)} onClick=${() => setF(j)}>${x[0]}</button>`)}</div>
      <svg className="bav1-svg" viewBox="0 0 330 112" role="img" aria-label=${open ? 'The debts reach the personal money of the owners' : 'A wall stops the debts before the personal money of the owners'}>
        <rect x="4" y="24" width="104" height="62" rx="8" className="bav1-bx" /><text x="56" y="50" textAnchor="middle" fontSize="15" fontWeight="700">Business</text><text x="56" y="71" textAnchor="middle" fontSize="15" className="bav1-r">debts</text>
        <path d="M206 50L264 16L322 50V96H206Z" className=${'bav1-bx' + (open ? '' : ' bav1-on')} strokeLinejoin="round" /><text x="264" y="60" textAnchor="middle" fontSize="15" fontWeight="700">Owners' own</text><text x="264" y="80" textAnchor="middle" fontSize="15" fontWeight="700">money</text>
        <path d=${open ? 'M112 60H200' : 'M112 60H146'} className="bav1-ln bav1-x" />${Head(open ? 201 : 147, 60, -90, 'bav1-x')}
        ${!open && html`<g><rect x="152" y="14" width="14" height="88" rx="2" fill="var(--ok)" /><path d="M152 36H166M152 58H166M152 80H166" stroke="var(--paper)" strokeWidth="2" /></g>`}</svg>
      <div className="bav1-card" style=${{ marginTop: 0 }}><b className="bav1-t">${k[0]}</b>${k[2]}<br/><b>Who pays the debts:</b> ${k[3]}<br/><b>Its end:</b> ${k[4]}</div></div></div>
      <${Cap} en="Press each legal form: do the debts of the business reach the owners' own money?" ar=${k[5]} showAr=${ar} /></figure>`;
  }

  /* ── section 13: David Easton's input-output model ── */
  function Systems({ ar }) {
    const steps = [
      { en: '<b>Inputs:</b> (1) resources: human and managerial, financial, physical and technical, informational; (2) demands of claimants: customers, stockholders, employees, suppliers, government, community.', ar: 'المدخلات نوعين: <b>موارد</b> (بشرية ومالية ومادية ومعلومات)، و <b>طلبات الأطراف</b>: عملاء ومساهمين وموظفين وموردين وحكومة ومجتمع.' },
      { en: '<b>Transformation process:</b> the managerial functions turn inputs into outputs.', ar: 'التحويل بيتم بالوظايف الإدارية الخمسة: هي اللي بتحوّل المدخلات لمخرجات.' },
      { en: '<b>Outputs</b> are the goals. They are exported to the environment.', ar: 'المخرجات هي الأهداف: منتجات وأرباح ومرتبات، وبتطلع للبيئة الخارجية.' },
      { en: '<b>Feedback:</b> satisfaction in the internal and external environment goes from the outputs back to the inputs.', ar: 'الـ <b>feedback</b> هو رضا البيئة الداخلية والخارجية، وبيرجع من المخرجات للمدخلات.' }
    ];
    const [i, ctl] = useSteps(4, 3800);
    const B = [[34, 58, 'Inputs', ['resources + demands of', 'claimants']], [122, 58, 'Transformation process', ['planning, organizing,', 'staffing, leading, controlling']], [210, 42, 'Outputs (goals)', ['products, profits, salaries']]];
    return html`<figure className="fig"><div className="fig-stage"><svg className="bav1-svg" viewBox="0 0 330 270" role="img" aria-label="Inputs, transformation process, outputs, and feedback back to the inputs">
      <rect x="2" y="2" width="326" height="266" rx="12" fill="none" stroke="var(--graphite)" strokeWidth="1.5" strokeDasharray="6 5" /><text x="14" y="22" fontSize="15" className="bav1-mu">external environment</text>
      ${B.map(([y, h, t, l], j) => html`<g key=${j} className=${pop(i >= j)}>${j > 0 && html`<g><path d=${`M125 ${y - 26}V${y - 4}`} className="bav1-ln bav1-on" />${Head(125, y - 3, 0, 'bav1-on')}</g>`}
        <rect x="12" y=${y} width="232" height=${h + 4} rx="8" className=${'bav1-bx' + (i === j ? ' bav1-on' : '')} /><text x="128" y=${y + 18} textAnchor="middle" fontSize="15" className="bav1-k">${t}</text>${l.map((s, m) => html`<text key=${m} x="128" y=${y + 36 + m * 18} textAnchor="middle" fontSize="15">${s}</text>`)}</g>`)}
      <g className=${pop(i >= 3)}><path d="M246 233H284V65H250" className="bav1-ln bav1-on" />${Head(249, 65, 90, 'bav1-on')}<text transform="translate(306 149) rotate(-90)" textAnchor="middle" fontSize="16" className="bav1-k">feedback</text></g></svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 13: task environment and general environment ── */
  const FORCES = [['suppliers', 0], ['economic', 1], ['customers', 0], ['legal', 1], ['competitors', 0], ['technological', 1], ['distributors', 0], ['demographic', 1], ['political', 1], ['socio-cultural', 1]];
  function Rings({ ar }) {
    const [p, setP] = useState(null), z = p == null ? -1 : FORCES[p][1];
    return html`<figure className="fig"><div className="fig-stage"><div className="bav1-w" dir="ltr">
      <svg className="bav1-svg" viewBox="0 0 330 206" role="img" aria-label="The organization inside the task environment inside the general environment">
        <ellipse cx="165" cy="103" rx="162" ry="100" className=${'bav1-bx' + (z === 1 ? ' bav1-on' : '')} /><ellipse cx="165" cy="112" rx="118" ry="70" className=${'bav1-bx' + (z === 0 ? ' bav1-on' : '')} /><ellipse cx="165" cy="124" rx="66" ry="32" fill="var(--fig-s)" />
        <text x="165" y="30" textAnchor="middle" fontSize="15" fontWeight="700">General environment</text><text x="165" y="72" textAnchor="middle" fontSize="15" fontWeight="700">Task environment</text><text x="165" y="129" textAnchor="middle" fontSize="15" style=${{ fill: '#fff', fontWeight: 700 }}>Organization</text></svg>
      <div className="bav1-chips">${FORCES.map((f, j) => html`<button key=${j} aria-pressed=${String(p === j)} onClick=${() => setP(j)}>${f[0]}</button>`)}</div></div></div>
      <${Cap} en=${z < 0 ? 'Press a force and see which ring it belongs to.' : z === 0 ? '<b>Task environment:</b> suppliers, distributors, customers, and competitors. The most immediate and direct effect on managers, on a daily basis.' : '<b>General environment:</b> wide-ranging forces that affect the organization <b>and</b> its task environment. Often more difficult to identify and respond to.'}
        ar=${z < 0 ? 'اضغط على أي قوة وشوف هي في أنهي دايرة.' : z === 0 ? 'دي من الـ <b>task environment</b>: الموردين والموزعين والعملاء والمنافسين. تأثيرها مباشر وكل يوم.' : 'دي من الـ <b>general environment</b>: قوى واسعة بتأثر في المنظمة وفي الـ task environment نفسها، وأصعب إنك تلاحظها وترد عليها.'} showAr=${ar} /></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'ba-define': Define, 'ba-levels': Levels, 'ba-cycle': Cycle, 'ba-old-new': OldNew, 'ba-eff-eff': EffEff, 'ba-skills': Skills, 'ba-legal': Legal, 'ba-systems': Systems, 'ba-rings': Rings });
})();

/* ── part L2 ── */
/* ── part L2 ── */
// Business Administration visuals, Lecture 2 (The Evolution of Management Thought): the tree of the three schools, what each school looked at and forgot, Taylor's time and motion study,
// Weber's office, the Hawthorne group norm, Theory X and Y, the contingency choice, the open system, the timeline. Everything comes from the lecture's notes; our own examples say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop, calm } = window.FIGKIT;
  const CSS = `
.bav2-svg{ display:block; width:100%; height:auto; max-width:460px !important; margin:0 auto; }
.bav2-svg text{ fill:var(--ink); font-family:var(--body); }
.bav2-svg text.bav2-mu{ fill:var(--graphite); } .bav2-svg text.bav2-k{ fill:var(--fig-k); font-weight:700; } .bav2-svg text.bav2-r{ fill:var(--pen); font-weight:700; } .bav2-svg text.bav2-ok{ fill:var(--ok); font-weight:700; }
.bav2-bx{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.5; transition:fill .4s, stroke .4s; }
.bav2-bx.bav2-on{ fill:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); stroke:var(--fig-k); stroke-width:2.6; }
.bav2-bx.bav2-x{ fill:color-mix(in srgb, var(--pen) 12%, var(--paper)); stroke:var(--pen); stroke-width:2.4; stroke-dasharray:6 4; }
.bav2-ln{ fill:none; stroke:var(--graphite); stroke-width:2; } .bav2-ln.bav2-on{ stroke:var(--fig-k); stroke-width:3; } .bav2-ln.bav2-x{ stroke:var(--pen); }
.bav2-zone{ transition:opacity .45s; }
.bav2-w{ max-width:460px; margin:0 auto; color:var(--ink); }
.bav2-tabs{ display:grid; grid-template-columns:1fr 1fr 1.3fr; gap:6px; margin:0 0 8px; } .bav2-tabs.bav2-t2{ grid-template-columns:repeat(2, minmax(0,1fr)); }
.bav2-tabs button{ font:700 .8rem/1.2 var(--body); min-height:40px; padding:5px 2px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.bav2-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.bav2-card{ border:1.5px solid var(--fig-k); border-radius:9px; background:var(--paper); padding:8px 10px; margin-top:8px; font-size:.87rem; line-height:1.4; }
.bav2-card b.bav2-t{ display:block; font-size:.98rem; color:var(--fig-k); }
.bav2-rows{ display:grid; gap:5px; margin-top:8px; }
.bav2-rows > div{ border:1px solid var(--line); border-left:4px solid var(--fig-k); border-radius:7px; background:var(--paper); padding:6px 9px; font-size:.86rem; line-height:1.35; }
.bav2-rows > div.bav2-x{ border-left-color:var(--pen); } .bav2-rows b{ display:block; font-size:.8rem; color:var(--graphite); }
.bav2-mv{ display:grid; gap:5px; }
.bav2-mv button{ display:grid; grid-template-columns:minmax(0,1fr) 72px 40px; gap:8px; align-items:center; text-align:left; font:600 .86rem/1.25 var(--body); min-height:36px; padding:4px 9px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.bav2-mv button i{ display:block; height:12px; border-radius:3px; background:var(--fig-k); } .bav2-mv button u{ text-decoration:none; text-align:right; }
.bav2-mv button.bav2-off{ border-style:dashed; color:var(--graphite); } .bav2-mv button.bav2-off span{ text-decoration:line-through; } .bav2-mv button.bav2-off i{ background:var(--line); }
.bav2-mv button.bav2-bad{ border-color:var(--pen); }
.bav2-num{ display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-top:8px; }
.bav2-num div{ border:1.5px solid var(--fig-k); border-radius:9px; background:var(--paper); text-align:center; padding:6px 4px; font-size:.82rem; line-height:1.3; } .bav2-num b{ display:block; font-size:1.25rem; line-height:1.25; color:var(--fig-k); }
.bav2-lab{ margin:0 0 4px; font-weight:700; font-size:.86rem; line-height:1.3; }
.bav2-dot{ offset-rotate:0deg; }
@media (prefers-reduced-motion: reduce){ .bav2-bx, .bav2-zone{ transition:none; } }
`;
  if (!document.getElementById('bav2-css')) { const s = document.createElement('style'); s.id = 'bav2-css'; s.textContent = CSS; document.head.appendChild(s); }
  const Head = (x, y, r, on) => html`<path d="M-5 -8 L0 0 L5 -8" transform=${`translate(${x} ${y}) rotate(${r})`} className=${'bav2-ln' + (on ? ' bav2-on' : '')} strokeLinejoin="round" />`;
  const Man = (x, y, c, s = 1) => html`<g transform=${`translate(${x} ${y}) scale(${s})`} fill=${c || 'var(--graphite)'}><circle cx="0" cy="-22" r="7" /><path d="M-10 4V-5a10 10 0 0 1 20 0V4Z" /></g>`;

  /* ── section 0: the diagram of slide 4, school by school ── */
  const TREE = [['Classical', 'School', ['Scientific Management', 'Principles of Management', 'Theory of Bureaucracy']], ['Behavioral', 'School', ['Human Relations Movement', 'Human Resources Trend', 'Decision Making Theory']], ['Contemporary', 'Developments', ['Open System Approach', 'Contingency Theory']]];
  function Tree({ ar }) {
    const steps = [
      { en: 'The formal study of management began as a part or reflection of the <b>"Industrial Revolution"</b>.', ar: 'الدراسة الرسمية للإدارة بدأت كجزء أو انعكاس <b>للثورة الصناعية</b>.' },
      { en: '<b>Classical School:</b> three theories.', ar: 'مدرسة الـ <b>Classical</b> تحتها تلات نظريات.' },
      { en: '<b>Behavioral School:</b> three theories. This is how the slide draws it.', ar: 'مدرسة الـ <b>Behavioral</b> تحتها تلات نظريات. دي رسمة الـ slide.' },
      { en: '<b>Contemporary Developments School:</b> two theories.', ar: 'مدرسة الـ <b>Contemporary Developments</b> تحتها نظريتين.' },
      { en: 'One box differs. Decision Making Theory: <b>Behavioral</b> on the slide, <b>Contemporary Developments</b> in the book.', ar: 'مربع واحد مختلف: اتخاذ القرار في الـ slide تحت الـ <b>Behavioral</b>، وفي الكتاب تحت الـ <b>Contemporary</b>.' }
    ];
    const [i, ctl] = useSteps(steps.length, 3000), Y = [66, 158, 250];
    return html`<figure className="fig"><div className="fig-stage"><svg className="bav2-svg" viewBox="0 0 330 328" role="img" aria-label="Management Schools: Classical, Behavioral and Contemporary Developments, with the theories of each school">
      <rect x="4" y="4" width="200" height="34" rx="7" className=${'bav2-bx' + (i === 0 ? ' bav2-on' : '')} /><text x="104" y="26" textAnchor="middle" fontSize="15.5" fontWeight="700">Management Schools</text>
      ${i === 0 && html`<g><path d="M104 40V70" className="bav2-ln" strokeDasharray="4 4" /><text x="104" y="90" textAnchor="middle" fontSize="15" className="bav2-mu">began as a reflection of the</text><text x="104" y="112" textAnchor="middle" fontSize="16" className="bav2-k">Industrial Revolution</text></g>`}
      ${TREE.map((s, j) => { const y = Y[j], on = i === j + 1; return html`<g key=${j} className=${pop(i > j)}>
        <path d=${`M12 38V${y + 32}H17`} className="bav2-ln" /><rect x="17" y=${y + 8} width="109" height="48" rx="7" className=${'bav2-bx' + (on ? ' bav2-on' : '')} />
        <text x="71.5" y=${y + 28} textAnchor="middle" fontSize="15" fontWeight="700">${s[0]}</text><text x="71.5" y=${y + 46} textAnchor="middle" fontSize="15" fontWeight="700">${s[1]}</text>
        ${s[2].map((t, m) => { const ty = y + (s[2].length === 3 ? 10 : 22) + m * 23, d = i === 4 && j === 1 && m === 2; return html`<g key=${m}><path d=${`M126 ${y + 32}H132V${ty}H137`} className=${'bav2-ln' + (on ? ' bav2-on' : '')} style=${{ strokeWidth: 1.6 }} /><text x="141" y=${ty + 5} fontSize="15" className=${d ? 'bav2-r' : ''}>${t}</text></g>`; })}</g>`; })}
      <g className=${pop(i === 4)}><path d="M322 224V317H312" className="bav2-ln bav2-x" strokeDasharray="5 4" />${html`<path d="M8 -5L0 0L8 5" transform="translate(311 317)" className="bav2-ln bav2-x" />`}<text x="302" y="322" textAnchor="end" fontSize="15" className="bav2-r">in the book: here</text></g></svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 1: what each school looked at, and what it forgot ── */
  const LOOK = [
    { n: 'Classical', f: 'Work (production)', a: 'Man is rational and has his own financial and physical needs.', p: 'Financial and physical conditions, division of labor, time and motion study.', c: 'Dealt with people as machines, and considered the financial incentives as the most important factor.', en: 'It looked at the <b>work</b>, so it forgot the <b>human</b>.', ar: 'بصّت <b>للشغل</b>، فنسيت <b>الإنسان</b>.' },
    { n: 'Behavioral', f: 'Workers (people)', a: 'Man is social and has his own psychological and social needs.', p: 'Psychological and social conditions, job enlargement, motivation.', c: 'Focused on the internal variables, and ignored (neglected) the external environment.', en: 'It looked at the people <b>inside</b>, so it forgot the <b>outside</b>.', ar: 'بصّت للناس <b>جوه</b>، فنسيت <b>بره</b>.' },
    { n: 'Contemporary', f: 'External environment', a: 'Any organization is an open system, and its success depends on the situation.', c: 'Ignored the efficiency and power considerations inside the organization.', en: 'It looked <b>outside</b>, so it forgot the <b>inside</b>.', ar: 'بصّت <b>بره</b>، فنسيت <b>جوه</b>.' }];
  function Lens({ ar }) {
    const [k, setK] = useState(0), s = LOOK[k], z = on => ({ opacity: on ? 1 : 0.28 });
    const cls = on => 'bav2-bx' + (on === 1 ? ' bav2-on' : on === 2 ? ' bav2-x' : '');
    const work = k === 0 ? 1 : k === 2 ? 2 : 0, ppl = k === 0 ? 2 : k === 1 ? 1 : 2, env = k === 0 ? 0 : k === 1 ? 2 : 1;
    return html`<figure className="fig"><div className="fig-stage"><div className="bav2-w" dir="ltr"><div className="bav2-tabs" role="group" aria-label="Schools">${LOOK.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x.n}</button>`)}</div></div>
      <svg className="bav2-svg" viewBox="0 0 330 176" role="img" aria-label=${s.n + ' School. Focus: ' + s.f}>
        <rect x="3" y="3" width="324" height="170" rx="12" className=${cls(env)} style=${{ fillOpacity: .5 }} /><text x="165" y="22" textAnchor="middle" fontSize="15" className=${env === 1 ? 'bav2-k' : env === 2 ? 'bav2-r' : 'bav2-mu'}>external environment</text>
        <rect x="54" y="32" width="222" height="134" rx="8" className="bav2-bx" />
        <g className="bav2-zone" style=${z(work)}><rect x="62" y="40" width="100" height="118" rx="7" className=${cls(work)} /><path d="M84 116h54v-20l-16 9v-9l-16 9v-28h-10l-3 28h-9z" fill="var(--graphite)" /><text x="112" y="142" textAnchor="middle" fontSize="15" fontWeight="700">work</text></g>
        <g className="bav2-zone" style=${z(ppl)}><rect x="168" y="40" width="100" height="118" rx="7" className=${cls(ppl)} />${Man(194, 112)}${Man(242, 112)}${Man(218, 104, 'var(--fig-k)', 1.2)}<text x="218" y="142" textAnchor="middle" fontSize="15" fontWeight="700">workers</text></g>
        <g className="bav2-zone" style=${z(env)}>${Man(28, 76)}${Man(28, 132)}<path d="M292 62h24v26h-24zM288 62l16-13 16 13" fill="none" stroke="var(--graphite)" strokeWidth="2.4" /><path d="M290 140v-24h15v24M305 140v-34h13v34M286 140h36" fill="none" stroke="var(--graphite)" strokeWidth="2.4" /></g></svg>
      <div className="bav2-w bav2-rows" dir="ltr"><div><b>1- Focus</b>${s.f}</div><div><b>2- Assumptions</b>${s.a}</div>${k < 2 && html`<div><b>Productivity increases through</b>${s.p}</div>`}<div className="bav2-x"><b>3- Criticism</b>${s.c}</div></div></div>
      <${Cap} en=${s.en + ' Red dashes = what it forgot.'} ar=${'المدرسة دي ' + s.ar + ' الأحمر المتقطع هو اللي نسيته.'} showAr=${ar} /></figure>`;
  }

  /* ── section 3: a small time and motion study (our own numbers) ── */
  const MOVES = [['Walk to the pile', 5, 0], ['Search for a box', 6, 1], ['Lift the box', 4, 0], ['Turn around twice', 4, 1], ['Carry it to the truck', 7, 0], ['Put it down', 4, 0]];
  function Motion({ ar }) {
    const [off, setOff] = useState([]), [bad, setBad] = useState(-1);
    const t = MOVES.reduce((a, m, j) => a + (off.includes(j) ? 0 : m[1]), 0), n = Math.floor(3600 / t), done = off.length === 2;
    const hit = j => { if (!MOVES[j][2]) { setBad(j); return; } setBad(-1); setOff(off.includes(j) ? off.filter(x => x !== j) : off.concat(j)); };
    return html`<figure className="fig"><div className="fig-stage"><div className="bav2-w" dir="ltr"><p className="bav2-lab">One worker, one box. Tap the useless movements.</p><div className="bav2-mv">
      ${MOVES.map((m, j) => html`<button key=${j} className=${(off.includes(j) ? 'bav2-off' : '') + (bad === j ? ' bav2-bad' : '')} aria-pressed=${String(off.includes(j))} onClick=${() => hit(j)}><span>${m[0]}</span><i style=${{ width: m[1] / 7 * 100 + '%' }}></i><u>${m[1]} s</u></button>`)}</div>
      <div className="bav2-num"><div><b>${t} s</b>for one box</div><div><b>${n}</b>boxes in one hour</div></div></div></div>
      <${Cap} en=${bad >= 0 ? 'This movement is <b>needed</b>. Without it the box does not reach the truck.' : done ? 'Only the needed movements are left. Teach this method to everybody: it is the <b>"One Best Way"</b> for this job, and it leads to <b>maximum productivity</b>.' : 'Our own example and numbers. Taylor used <b>scientific method</b>: time every movement, study it, and remove what is useless.'}
        ar=${bad >= 0 ? 'الحركة دي <b>لازمة</b>. من غيرها الصندوق مش هيوصل العربية.' : done ? 'فضلت الحركات اللازمة بس. علّم الطريقة دي للكل: هي دي الـ <b>One Best Way</b> للشغلانة دي، وبتوصّل <b>لأقصى إنتاجية</b>.' : 'المثال والأرقام من عندنا. العالم Taylor استخدم <b>الأسلوب العلمي</b>: احسب وقت كل حركة، وادرسها، وشيل اللي مالهاش لازمة.'} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => { setOff([]); setBad(-1); }}>↻ Reset</button></div></figure>`;
  }

  /* ── section 6: the office Weber describes, one principle at a time ── */
  function Office({ ar }) {
    const steps = [
      { en: '<b>Three types of authority.</b> Rational/ legal is the <b>most efficient</b> of the three and the basis of bureaucracy.', ar: 'السلطة <b>تلات أنواع</b>. النوع الـ rational/ legal هو <b>الأكفأ</b> فيهم، وهو أساس البيروقراطية.' },
      { en: '<b>1.</b> Fixed and official <b>jurisdictional areas</b>, ordered by rules (laws or administrative regulations).', ar: 'المبدأ الأول: <b>اختصاصات رسمية ثابتة</b> محددة بقوانين ولوايح.' },
      { en: '<b>2.</b> <b>Office hierarchy</b> and levels of graded authority: higher offices supervise the lower ones.', ar: 'المبدأ التاني: <b>تدرج وظيفي</b>، المكاتب الأعلى بتشرف على الأقل.' },
      { en: '<b>3.</b> Management is based upon <b>written documents (the files)</b> which are preserved. Official activity is separate from private life.', ar: 'المبدأ التالت: الشغل قايم على <b>مستندات مكتوبة</b> محفوظة، ومنفصل عن الحياة الخاصة.' },
      { en: '<b>4.</b> Office management usually presupposes <b>thorough and expert training</b>.', ar: 'المبدأ الرابع: محتاجة <b>تدريب كامل ومتخصص</b>.' },
      { en: '<b>5.</b> Official activity demands the <b>full working capacity</b> of the official.', ar: 'المبدأ الخامس: الشغل الرسمي محتاج <b>طاقة الموظف كلها</b>.' },
      { en: '<b>6.</b> The office follows <b>general rules</b>: more or less stable, more or less exhaustive, and they can be learned.', ar: 'المبدأ السادس: المكتب ماشي <b>بقواعد عامة</b>، شبه ثابتة وشبه شاملة وممكن تتعلمها.' }
    ];
    const [i, ctl] = useSteps(steps.length, 3400), c = j => 'bav2-bx' + (i === j ? ' bav2-on' : ''), g = j => pop(i >= j);
    const lab = (x, y, j, a, b) => html`<g><text x=${x} y=${y} textAnchor="middle" fontSize="14.5" className=${i === j ? 'bav2-k' : ''}>${a}</text>${b && html`<text x=${x} y=${y + 17} textAnchor="middle" fontSize="14.5" className=${i === j ? 'bav2-k' : ''}>${b}</text>`}</g>`;
    return html`<figure className="fig"><div className="fig-stage">${i === 0 ? html`<svg className="bav2-svg" viewBox="0 0 320 262" role="img" aria-label="Charismatic, traditional and rational/ legal authority">
      ${[['Charismatic', 'the appeal of an', 'extraordinary leader'], ['Traditional', 'such as the authority', 'of a tribal chief'], ['Rational/ legal', 'most efficient, the', 'basis of bureaucracy']].map((a, j) => html`<g key=${j}><rect x="4" y=${4 + j * 86} width="312" height="78" rx="9" className=${'bav2-bx' + (j === 2 ? ' bav2-on' : '')} />
        ${j === 0 && html`<g>${Man(48, 60, 'var(--fig-k)', 1.4)}<path d="M20 28l8 6M48 10v7M76 28l-8 6" className="bav2-ln bav2-on" strokeLinecap="round" /></g>`}
        ${j === 1 && html`<g>${Man(44, 146, 'var(--graphite)', 1.4)}<path d="M72 106V154" className="bav2-ln" style=${{ strokeWidth: 4 }} strokeLinecap="round" /></g>`}
        ${j === 2 && html`<path d="M50 190V242M34 243H66M26 198H74M26 198l-9 22h18zM74 198l-9 22h18z" className="bav2-ln bav2-on" strokeLinejoin="round" />`}
        <text x="102" y=${27 + j * 86} fontSize="16" className="bav2-k">${a[0]}</text><text x="102" y=${48 + j * 86} fontSize="15">${a[1]}</text><text x="102" y=${67 + j * 86} fontSize="15">${a[2]}</text></g>`)}</svg>`
    : html`<svg className="bav2-svg" viewBox="0 0 320 262" role="img" aria-label="An office: fixed areas, hierarchy, files, expert training, full working capacity, general rules">
      <g className=${g(1)}><rect x="4" y="4" width="312" height="254" rx="9" className="bav2-bx" strokeDasharray="7 5" style=${{ stroke: i === 1 ? 'var(--fig-k)' : undefined, strokeWidth: i === 1 ? 2.6 : 1.5 }} /><text x="160" y="24" textAnchor="middle" fontSize="15" className=${i === 1 ? 'bav2-k' : 'bav2-mu'}>1. fixed official area</text></g>
      <g className=${g(2)}><path d="M160 58V72M82 86V72H238V86" className=${'bav2-ln' + (i === 2 ? ' bav2-on' : '')} /><rect x="112" y="34" width="96" height="25" rx="5" className=${c(2)} /><text x="160" y="52" textAnchor="middle" fontSize="14.5">higher office</text><rect x="34" y="86" width="96" height="25" rx="5" className=${c(2)} /><text x="82" y="104" textAnchor="middle" fontSize="14.5">lower office</text><rect x="190" y="86" width="96" height="25" rx="5" className=${c(2)} /><text x="238" y="104" textAnchor="middle" fontSize="14.5">lower office</text>
        <text x="160" y="104" textAnchor="middle" fontSize="14.5" className=${i === 2 ? 'bav2-k' : 'bav2-mu'}>2</text></g>
      <g className=${g(3)}><rect x="22" y="126" width="46" height="74" rx="4" className=${c(3)} /><path d="M22 151H68M22 175H68M39 138h12M39 163h12M39 187h12" className="bav2-ln" />${lab(45, 220, 3, '3. written', 'files')}</g>
      <g className=${g(4)}><rect x="96" y="136" width="54" height="40" rx="3" className=${c(4)} /><path d="M105 147H141M105 156H130" className="bav2-ln" /><circle cx="139" cy="170" r="8" fill="var(--fig-k)" /><path d="M135 176v14l4-4 4 4v-14z" fill="var(--fig-k)" />${lab(122, 220, 4, '4. expert', 'training')}</g>
      <g className=${g(5)}><circle cx="198" cy="162" r="28" className=${c(5)} /><path d="M198 143V162L212 169" className="bav2-ln" strokeLinecap="round" />${lab(198, 220, 5, '5. full', 'capacity')}</g>
      <g className=${g(6)}><path d="M246 132h46a5 5 0 0 1 5 5v58h-46a5 5 0 0 1-5-5z" className=${c(6)} /><path d="M256 146H286M256 157H286M256 168H277" className="bav2-ln" />${lab(272, 220, 6, '6. general', 'rules')}</g></svg>`}</div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 8: why the strongest worker does not produce more (our own numbers) ── */
  const CAP = [70, 95, 60, 85, 100], OUT = [58, 61, 57, 60, 62];
  function Norm({ ar }) {
    const steps = [
      { en: 'Five workers (our own numbers). The dashed boxes show what each one <b>can</b> do: his physical capacity.', ar: 'خمس عمال (أرقام من عندنا). المربعات المتقطعة هي اللي كل واحد <b>يقدر</b> يعمله: قدرته الجسدية.' },
      { en: 'What they really do is almost the same. <b>1.</b> The amount of work is not determined by physical capacity, but by the <b>social norms</b>.', ar: 'اللي بيعملوه فعلًا قريب من بعضه. النتيجة الأولى: كمية الشغل بتحددها <b>أعراف المجموعة</b>، مش القدرة الجسدية.' },
      { en: '<b>2.</b> <b>Non-economic rewards</b> play a significant role in influencing the behavior of the workers.', ar: 'النتيجة التانية: <b>المكافآت غير المادية</b> ليها دور كبير في سلوك العمال.' },
      { en: '<b>3.</b> Generally the workers do not react as individuals, but as <b>members of groups</b>.', ar: 'النتيجة التالتة: العمال غالبًا بيتصرفوا <b>كأعضاء في مجموعة</b>، مش كأفراد.' },
      { en: '<b>4.</b> <b>Informal leaders</b> play an important part in setting and enforcing the group norms.', ar: 'النتيجة الرابعة: <b>القادة غير الرسميين</b> ليهم دور مهم في وضع أعراف المجموعة وتطبيقها.' }
    ];
    const [i, ctl] = useSteps(steps.length, 3600), X = j => 40 + j * 62, B = 196;
    return html`<figure className="fig"><div className="fig-stage"><svg className="bav2-svg" viewBox="0 0 330 262" role="img" aria-label="Capacity of five workers is different, their output stays near the group norm">
      <text x="6" y="22" fontSize="15" className="bav2-mu">${i ? 'dashed: can do, solid: really does' : 'boxes a day each worker can do'}</text>
      ${CAP.map((v, j) => html`<g key=${j}><rect x=${X(j) - 20} y=${B - v * 1.5} width="40" height=${v * 1.5} rx="4" fill="none" stroke="var(--graphite)" strokeWidth="1.8" strokeDasharray="5 4" />${i === 0 && html`<text x=${X(j)} y=${B - v * 1.5 + 20} textAnchor="middle" fontSize="15">${v}</text>`}
        <g className=${pop(i >= 1)}><rect x=${X(j) - 15} y=${B - OUT[j] * 1.5} width="30" height=${OUT[j] * 1.5} rx="3" fill="var(--fig-k)" opacity=".55" /><text x=${X(j)} y=${B - 34} textAnchor="middle" fontSize="15" fontWeight="700">${OUT[j]}</text></g>
        ${Man(X(j), 232, i === 4 && j === 1 ? 'var(--pen)' : i === 3 ? 'var(--fig-k)' : 'var(--graphite)')}</g>`)}
      <path d=${`M8 ${B}H322`} className="bav2-ln" />
      <g className=${pop(i >= 1)}><path d=${`M8 ${B - 90}H322`} stroke="var(--pen)" strokeWidth="2.4" fill="none" /></g>
      ${i === 2 && html`<g><rect x="78" y="38" width="174" height="30" rx="8" fill="var(--paper)" stroke="var(--fig-k)" strokeWidth="2" /><text x="165" y="58" textAnchor="middle" fontSize="15" className="bav2-k">not only the money</text></g>`}
      ${i === 3 && html`<rect x="12" y="198" width="306" height="42" rx="20" fill="none" stroke="var(--fig-k)" strokeWidth="2.6" />`}
      ${i === 4 && html`<circle cx=${X(1)} cy="219" r="21" fill="none" stroke="var(--pen)" strokeWidth="2.6" />`}
      <text x="165" y="257" textAnchor="middle" fontSize="15" className=${i === 4 ? 'bav2-r' : i === 3 ? 'bav2-k' : 'bav2-r'}>${i === 0 ? '' : i === 3 ? 'one group' : i === 4 ? 'the informal leader keeps the norm' : 'red line = the norm of the group (60)'}</text></svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 9: the same worker seen by two managers ── */
  const XY = [
    [['View of work', 'People dislike work and avoid it if they can.', 'People enjoy their work; it is as natural as play.'], 'نظرته للشغل: في X الناس بتكرهه وبتهرب منه، وفي Y بتستمتع بيه وطبيعي زي اللعب.'],
    [['View of the employee', 'Inherently lazy, little ambition, avoids responsibility.', 'May be ambitious and self-motivated; exercises self-control; seeks out responsibility.'], 'نظرته للموظف: في X كسول وبيهرب من المسؤولية، وفي Y ممكن يكون طموح وبيدوّر على المسؤولية.'],
    [['What motivates', 'Money is the sole purpose; threat and coercion.', 'The satisfaction of doing a good job.'], 'اللي بيحفّز: في X الفلوس والتهديد، وفي Y الرضا عن شغل اتعمل كويس.'],
    [['How to manage', 'Close supervision, comprehensive controls, narrow span of control.', 'Open communication, trust, sharing of decision making.'], 'طريقة الإدارة: في X إشراف لصيق ورقابة شاملة، وفي Y كلام مفتوح وثقة ومشاركة في القرار.'],
    [['Result', 'Mistrust and a punitive atmosphere.', 'Climate of trust and human resources development.'], 'النتيجة: في X عدم ثقة وجو عقاب، وفي Y جو ثقة وتطوير للناس.']];
  function TheoryXY({ ar }) {
    const [y, setY] = useState(0), [r, setR] = useState(0), d = XY[r], on = 'var(--fig-k)';
    return html`<figure className="fig"><div className="fig-stage"><div className="bav2-w" dir="ltr"><div className="bav2-tabs bav2-t2" role="group" aria-label="Theory"><button aria-pressed=${String(!y)} onClick=${() => setY(0)}>Theory (X)</button><button aria-pressed=${String(!!y)} onClick=${() => setY(1)}>Theory (Y)</button></div></div>
      <svg className="bav2-svg" viewBox="0 0 330 142" role="img" aria-label=${y ? 'Theory Y: manager and workers around one table' : 'Theory X: the manager stands above and watches closely'}>
        ${y ? html`<g><ellipse cx="165" cy="88" rx="104" ry="24" className="bav2-bx bav2-on" />${Man(165, 60, on, 1.25)}${Man(70, 84)}${Man(260, 84)}${Man(120, 130)}${Man(210, 130)}<path d="M128 66L92 74M202 66L238 74M148 84L130 98M182 84L200 98" stroke="var(--ok)" strokeWidth="2.4" strokeLinecap="round" /><text x="165" y="18" textAnchor="middle" fontSize="15" className="bav2-ok">"I trust them."</text></g>`
        : html`<g><path d="M165 58L58 116H272Z" fill="var(--pen)" opacity=".12" /><rect x="135" y="58" width="60" height="22" rx="4" className="bav2-bx" />${Man(165, 54, 'var(--pen)', 1.25)}${Man(70, 134)}${Man(165, 134)}${Man(260, 134)}<path d="M26 98V140M304 98V140" className="bav2-ln" /><text x="204" y="28" fontSize="15" className="bav2-r">"They are lazy."</text></g>`}</svg>
      <div className="bav2-w bav2-card" dir="ltr"><b className="bav2-t">${d[0][0]}</b>${d[0][1 + y]}</div></div>
      <${Cap} en="These are <b>perceptions managers hold</b> about their employees, not the way employees generally behave. Switch X and Y, then press Next point." ar=${d[1]} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn solid" onClick=${() => setR((r + 1) % 5)}>Next point ${r + 1}/5</button></div></figure>`;
  }

  /* ── section 10: the method depends on the situation (our own example) ── */
  const WAY = [
    [['Give exact orders, one by one, and stay near.', 'أوامر واضحة واحد واحد، وتفضل قريب منهم.'], ['Teach them step by step, then let them try.', 'تعلّمهم خطوة خطوة، وبعدها تسيبهم يجربوا.']],
    [['Say the goal only. They know what to do.', 'تقول الهدف بس. هم عارفين هيعملوا إيه.'], ['Discuss it, and share the decision with them.', 'تتناقشوا، وتاخدوا القرار مع بعض.']]];
  function Situation({ ar }) {
    const [p, setP] = useState(0), [t, setT] = useState(0), w = WAY[p][t];
    const tab = (l, v, set) => html`<div className="bav2-tabs bav2-t2" role="group">${l.map((x, j) => html`<button key=${j} aria-pressed=${String(v === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
    return html`<figure className="fig"><div className="fig-stage"><div className="bav2-w" dir="ltr"><p className="bav2-lab">Who is in the team?</p>${tab(['New employees', 'Experts'], p, setP)}<p className="bav2-lab">How much time is there?</p>${tab(['An emergency', 'Enough time'], t, setT)}
      <div className="bav2-rows"><div className="bav2-x"><b>"One Best Way" for every situation</b>The same standard method. It does not look at your two answers.</div><div><b>Contingency: best method for THIS situation</b>${w[0]}</div></div></div></div>
      <${Cap} en="Our own example. Change the situation and the best method changes: <b>there is no single best way of managing applicable to all situations</b>." ar=${'المثال من عندنا. في الموقف ده الأحسن: ' + w[1] + ' غيّر الموقف والطريقة هتتغير: <b>مفيش طريقة واحدة أحسن لكل المواقف</b>.'} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => { setP(0); setT(0); }}>↻ Reset</button></div></figure>`;
  }

  /* ── section 11: input, process, output, inside an environment, with feedback ── */
  function Open({ ar }) {
    const steps = [
      { en: 'Each <b>system</b> has an <b>input, a process, and an output</b>. Its parts are interrelated and interdependent, and produce a unified whole.', ar: 'كل <b>system</b> فيه مدخلات ومعالجة ومخرجات. وأجزاؤه مترابطة ومعتمدة على بعض وبتطلّع كيان واحد.' },
      { en: 'An <b>open</b> system constantly <b>interacts with its environment</b>: customers, the general public, suppliers, government.', ar: 'النظام <b>المفتوح</b> في تفاعل مستمر مع <b>البيئة</b>: العملاء والجمهور والموردين والحكومة.' },
      { en: 'It receives <b>external inputs</b> and transforms them into <b>outputs</b>.', ar: 'بياخد <b>مدخلات من بره</b> ويحوّلها <b>لمخرجات</b>.' },
      { en: 'It <b>adjusts itself by feedback</b>.', ar: 'وبيعدّل نفسه <b>بالـ feedback</b>.' },
      { en: 'Without adapting and responding to the environment, the organization <b>will not survive or grow</b>.', ar: 'لو المنظمة مش بتتكيف مع بيئتها، <b>مش هتعيش ولا هتكبر</b>.' }
    ];
    const [i, ctl] = useSteps(steps.length, 3200), x = i === 4;
    const bx = (a, w, l, on) => html`<g><rect x=${a} y="96" width=${w} height="46" rx="7" className=${'bav2-bx' + (on ? ' bav2-on' : '')} /><text x=${a + w / 2} y="124" textAnchor="middle" fontSize="15.5" fontWeight="700">${l}</text></g>`;
    return html`<figure className="fig"><div className="fig-stage"><svg className="bav2-svg" viewBox="0 0 330 244" role="img" aria-label="Input, process, output inside an environment, with a feedback line from output to input">
      <g className=${pop(i >= 1)}><rect x="3" y="3" width="324" height="238" rx="16" fill="color-mix(in srgb, var(--ok) 9%, transparent)" stroke="var(--ok)" strokeWidth="2" strokeDasharray=${x ? '3 7' : 'none'} /><text x="165" y="24" textAnchor="middle" fontSize="15" className="bav2-ok">environment</text>
        <text x="16" y="48" fontSize="15">suppliers</text><text x="314" y="48" textAnchor="end" fontSize="15">customers</text><text x="16" y="230" fontSize="15">government</text><text x="314" y="230" textAnchor="end" fontSize="15">general public</text></g>
      <rect x="22" y="72" width="286" height="94" rx="10" className=${'bav2-bx' + (x ? ' bav2-x' : '')} style=${{ fillOpacity: .6 }} /><text x="165" y="89" textAnchor="middle" fontSize="15" className=${x ? 'bav2-r' : 'bav2-mu'}>${x ? 'closed to the outside' : 'the organization'}</text>
      <path d="M100 119H120M204 119H224" className="bav2-ln" />${Head(121, 119, -90)}${Head(225, 119, -90)}
      ${bx(32, 68, 'Input', i === 0 || i === 2)}${bx(124, 80, 'Process', i === 0 || i === 2)}${bx(228, 70, 'Output', i === 0 || i === 2)}
      ${i >= 2 && !x && html`<g><path d="M52 54V90" className=${'bav2-ln' + (i === 2 ? ' bav2-on' : '')} />${Head(52, 92, 0, i === 2)}<path d="M277 94V58" className=${'bav2-ln' + (i === 2 ? ' bav2-on' : '')} />${Head(277, 56, 180, i === 2)}</g>`}
      ${i === 3 && html`<g><path d="M263 144V196H66V146" className="bav2-ln bav2-on flow" />${Head(66, 145, 180, 1)}<rect x="126" y="184" width="78" height="24" rx="5" fill="var(--paper)" stroke="var(--fig-k)" strokeWidth="1.6" /><text x="165" y="201" textAnchor="middle" fontSize="15" className="bav2-k">feedback</text></g>`}
      ${x && html`<text x="165" y="196" textAnchor="middle" fontSize="15" className="bav2-r">it will not survive or grow</text>`}</svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 12: six civilizations, then the three periods ── */
  const CIV = [
    ['Sumerians', 'control', 'Written documents contain evidence of management <b>control</b> practices (some 5000 years ago).', 'السومريين: مستندات مكتوبة فيها دليل على ممارسات <b>الرقابة</b> (من حوالي 5000 سنة).'],
    ['Egyptians', 'pyramids', 'Aware of planning, organizing, and controlling. One <b>pyramid</b>: 1,000,000 men for 20 years, 13 acres, 2.3 million blocks of 2.5 tons on average.', 'المصريين: عارفين أهمية التخطيط والتنظيم والرقابة. <b>الهرم</b> الواحد: مليون راجل في 20 سنة، على 13 acre، و 2.3 مليون حجر، متوسط الواحد 2.5 طن.'],
    ['Greeks', 'scientific method', 'Origin of the <b>scientific method</b> in the Socratic discourses.', 'اليونانيين: أصل <b>المنهج العلمي</b> في محاورات سقراط.'],
    ['Romans', 'empire', 'Ruled a vast <b>empire</b> from Britain to Syria because of their superior managerial abilities.', 'الرومان: حكموا <b>إمبراطورية</b> من بريطانيا لسوريا بسبب قدراتهم الإدارية العالية.'],
    ['Ancient India', 'Arthashastra', 'Kautilya wrote his <b>Arthashastra</b> (about 321 B.C.) on political, social, and economic management of the state.', 'الهند القديمة: Kautilya كتب <b>Arthashastra</b> (حوالي 321 قبل الميلاد) عن إدارة الدولة.'],
    ['Italy', 'double entry', 'Luca Pacioli (1494) described the <b>double-entry</b> system of book-keeping for the first time.', 'إيطاليا: Luca Pacioli سنة 1494 وصف <b>القيد المزدوج</b> لأول مرة.']];
  const PIC = [html`<path d="M12 6h40v44H12zM19 16h9M34 16h11M19 26h17M41 26h4M19 36h6M30 36h15" />`, html`<path d="M4 50L32 8 60 50zM32 8L42 50M17 32h22M10 41h30" />`, html`<path d="M12 8h40v7H12zM10 50h44M18 15v35M28 15v35M37 15v35M46 15v35" />`, html`<path d="M4 50V24h56v26M12 50V40a8 8 0 0 1 16 0v10M36 50V40a8 8 0 0 1 16 0v10M4 16h56v8H4z" />`, html`<path d="M8 12q12-6 24 2 12-8 24-2v36q-12-6-24 2-12-8-24-2zM32 14v36" />`, html`<path d="M6 8h52v42H6zM32 8v42M6 18h52M12 27h14M12 36h14M38 27h14M38 36h14" />`];
  const PER = [['Classical School', '1900 to 1930', 'المدرسة الـ Classical من 1900 لـ 1930.'], ['Neo-Classical School', '1930 to 1960', 'المدرسة الـ Neo-Classical من 1930 لـ 1960.'], ['Modern School', '1960 onwards', 'المدرسة الـ Modern من 1960 وطالع.']];
  function Timeline({ ar }) {
    const steps = [...CIV.map(c => ({ en: c[2], ar: c[3] })), { en: 'Then the <b>Industrial Revolution</b>: the formal study of management begins. The periods are <b>approximate</b>; it is difficult to state the exact period of each stage.', ar: 'وبعدها <b>الثورة الصناعية</b>: بدأت الدراسة الرسمية للإدارة. والفترات دي <b>تقريبية</b>، وصعب نحدد فترة كل مرحلة بالظبط.' }];
    const [i, ctl] = useSteps(7, 3600);
    return html`<figure className="fig"><div className="fig-stage"><svg className="bav2-svg" viewBox="0 0 330 252" role="img" aria-label="Six civilizations with one keyword each, then the three periods of the schools">
      ${i < 6 ? CIV.map((c, j) => { const x = 4 + (j % 2) * 164, y = 4 + (j >> 1) * 83, on = i === j; return html`<g key=${j} className=${pop(i >= j)}><rect x=${x} y=${y} width="158" height="76" rx="8" className=${'bav2-bx' + (on ? ' bav2-on' : '')} />
        <g transform=${`translate(${x + 7} ${y + 4}) scale(.68)`} className=${'bav2-ln' + (on ? ' bav2-on' : '')} strokeLinejoin="round">${PIC[j]}</g><text x=${x + 55} y=${y + 30} fontSize="15" fontWeight="700">${c[0]}</text><text x=${x + 10} y=${y + 64} fontSize="15" className="bav2-k">${c[1]}</text></g>`; })
      : html`<g><path d="M24 14V232" className="bav2-ln" />${Head(24, 236, 0)}<circle cx="24" cy="26" r="7" fill="var(--pen)" /><text x="42" y="31" fontSize="15.5" className="bav2-r">Industrial Revolution</text>
        ${PER.map((p, j) => html`<g key=${j}><rect x="42" y=${48 + j * 64} width="282" height="56" rx="8" className="bav2-bx bav2-on" style=${{ fillOpacity: 1 - j * .15 }} /><circle cx="24" cy=${76 + j * 64} r="6" fill="var(--fig-k)" /><text x="54" y=${71 + j * 64} fontSize="16" fontWeight="700">${p[0]}</text><text x="54" y=${92 + j * 64} fontSize="15.5" className="bav2-k">${p[1]}</text></g>`)}</g>`}</svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'ba-schools': Tree, 'ba-look-forgot': Lens, 'ba-motion': Motion, 'ba-office': Office, 'ba-norm': Norm, 'ba-theory-xy': TheoryXY, 'ba-situation': Situation, 'ba-open-system': Open, 'ba-periods': Timeline });
})();

/* ── part L3 ── */
/* ── part L3 ── */
// Business Administration visuals, Lecture 3 (Planning): a SWOT sorter, the two purposes on a road, the four principles, the six steps of the cafe with a movable assumption,
// the hierarchy of plans, Gantt and Milestone charts, the critical path, the six elements of MBO, and how often a plan is reviewed (Case 9). From the lecture's notes; our own examples say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop } = window.FIGKIT;
  const CSS = `
.bav3-svg{ display:block; width:100%; height:auto; max-width:460px !important; margin:0 auto; }
.bav3-svg text{ fill:var(--ink); font-family:var(--body); }
.bav3-svg text.bav3-mu{ fill:var(--graphite); } .bav3-svg text.bav3-k{ fill:var(--fig-k); font-weight:700; } .bav3-svg text.bav3-r{ fill:var(--pen); font-weight:700; } .bav3-svg text.bav3-ok{ fill:var(--ok); font-weight:700; }
.bav3-bx{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.5; transition:fill .4s, stroke .4s; }
.bav3-bx.bav3-on{ fill:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); stroke:var(--fig-k); stroke-width:2.6; }
.bav3-ln{ fill:none; stroke:var(--graphite); stroke-width:2; } .bav3-ln.bav3-on{ stroke:var(--fig-k); stroke-width:3; }
.bav3-mv{ transition:transform 1.1s ease-in-out, width .5s; }
.bav3-w{ max-width:460px; margin:0 auto; color:var(--ink); font-size:.88rem; line-height:1.35; }
.bav3-sw{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:6px; }
.bav3-sw > p{ margin:0; text-align:center; font-weight:700; color:var(--graphite); }
.bav3-sw > div{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:6px 8px; min-height:86px; font-size:.84rem; line-height:1.3; }
.bav3-sw > div.bav3-on{ border-color:var(--fig-k); box-shadow:0 0 0 1.5px var(--fig-k); }
.bav3-sw b{ display:block; color:var(--fig-k); font-size:.92rem; } .bav3-sw small{ display:block; font-size:.78rem; color:var(--graphite); }
.bav3-fact{ margin:10px 0 8px; padding:9px 10px; border:1.5px dashed var(--fig-k); border-radius:9px; background:var(--paper); text-align:center; font-weight:700; font-size:.95rem; }
.bav3-qs{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:6px; }
.bav3-qs button{ font:700 .84rem/1.2 var(--body); min-height:40px; padding:5px 4px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.bav3-qs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.bav3-st{ display:grid; gap:6px; }
.bav3-st > div{ display:grid; grid-template-columns:26px minmax(0,1fr); gap:8px; align-items:start; border:1px solid var(--line); border-radius:9px; background:var(--paper); padding:6px 9px; font-size:.86rem; line-height:1.35; }
.bav3-st i{ font:800 .82rem/24px var(--body); width:24px; height:24px; border-radius:50%; text-align:center; background:var(--fig-s); color:#fff; }
.bav3-st b{ display:block; }
.bav3-alt{ display:grid; grid-template-columns:minmax(0,1.1fr) minmax(0,1fr) minmax(0,1fr); gap:2px 6px; margin-top:3px; }
.bav3-alt em{ font-style:normal; font-size:.8rem; color:var(--graphite); } .bav3-alt .bav3-g{ color:var(--ok); font-weight:700; } .bav3-alt .bav3-x{ color:var(--pen); font-weight:700; }
.bav3-rg{ display:grid; grid-template-columns:1fr auto; gap:2px 10px; align-items:center; margin:9px 0 0; font-size:.86rem; line-height:1.3; }
.bav3-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:28px; accent-color:var(--fig-s); }
.bav3-rg b{ white-space:nowrap; }
.bav3-sum{ margin:8px 0 0; text-align:center; font-weight:700; font-size:.94rem; line-height:1.35; }
.bav3-two{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:0 14px; }
.bav3-lv{ cursor:pointer; }
@media (prefers-reduced-motion: reduce){ .bav3-mv, .bav3-bx{ transition:none; } }
`;
  if (!document.getElementById('bav3-css')) { const s = document.createElement('style'); s.id = 'bav3-css'; s.textContent = CSS; document.head.appendChild(s); }
  const Head = (x, y, r, on) => html`<path d="M-5 -8 L0 0 L5 -8" transform=${`translate(${x} ${y}) rotate(${r})`} className=${'bav3-ln' + (on ? ' bav3-on' : '')} strokeLinejoin="round" />`;
  const Flag = (x, y) => html`<path d=${`M${x} ${y}v-44l24 10-24 10`} fill="color-mix(in srgb, var(--fig-k) 40%, var(--paper))" stroke="var(--fig-k)" strokeWidth="2" strokeLinejoin="round" />`;

  /* ── section 1: SWOT = two questions about each fact (the software company of the notes, with more facts of ours) ── */
  const FACTS = [
    ['Skilled programmers', 0, 0], ['A big competitor enters the market', 1, 1], ['Little money', 0, 1], ['More schools want apps', 1, 0],
    ['A new tax on software', 1, 1], ['A fast support team', 0, 0], ['A new e-learning project in the city', 1, 0], ['Nobody in the team knows marketing', 0, 1]];
  const QUAD = [['Strengths', 'Weaknesses'], ['Opportunities', 'Threats']], QAR = [['نقطة قوة', 'نقطة ضعف'], ['فرصة', 'تهديد']];
  function Swot({ ar }) {
    const [k, setK] = useState(0), [a, setA] = useState([null, null]), f = FACTS[k], full = a[0] != null && a[1] != null, good = full && a[0] === f[1] && a[1] === f[2], last = k === FACTS.length - 1;
    const placed = FACTS.slice(0, k + (good ? 1 : 0)), set = (j, v) => { if (!good) setA(j ? [a[0], v] : [v, a[1]]); };
    const cell = (o, h) => html`<div key=${o + '' + h} className=${good && f[1] === o && f[2] === h ? 'bav3-on' : ''}><b>${QUAD[o][h]}</b>${placed.filter(x => x[1] === o && x[2] === h).map((x, j) => html`<span key=${j} style=${{ display: 'block' }}>• ${x[0]}</span>`)}</div>`;
    const b = (j, v, t) => html`<button key=${t} aria-pressed=${String(a[j] === v)} onClick=${() => set(j, v)}>${t}</button>`;
    const bad = full && !good ? (a[0] !== f[1] ? 0 : 1) : -1;
    const en = good ? `<b>${QUAD[f[1]][f[2]]}.</b> It is ${f[1] ? 'outside' : 'inside'} the company and it ${f[2] ? 'harms' : 'helps'}.` + (last ? ' Look at the finished table: SWOT scans <b>both</b> the internal and the external environments.' : '')
      : bad === 0 ? 'Check the first question: does the company itself own or control this, or does it come from outside?' : bad === 1 ? 'The place is right. Check the second question: does it help the company or harm it?' : 'Answer the two questions about the fact in the dashed box. (Our own example company.)';
    const arT = good ? `تمام، دي <b>${QAR[f[1]][f[2]]}</b>: حاجة ${f[1] ? 'من بره' : 'من جوه'} الشركة و${f[2] ? 'بتضرها' : 'بتفيدها'}.` + (last ? ' بص على الجدول كله: الـ SWOT بيبص على البيئة الداخلية والخارجية <b>مع بعض</b>.' : '')
      : bad === 0 ? 'راجع السؤال الأول: الحاجة دي ملك الشركة وفي إيدها، ولا جاية من بره؟' : bad === 1 ? 'المكان صح. راجع السؤال التاني: بتفيد الشركة ولا بتضرها؟' : 'جاوب على السؤالين عن الجملة اللي في المربع المتقطع. (شركة من عندنا كمثال.)';
    return html`<figure className="fig"><div className="fig-stage"><div className="bav3-w" dir="ltr">
      <div className="bav3-sw"><p>Helps</p><p>Harms</p>${cell(0, 0)}${cell(0, 1)}${cell(1, 0)}${cell(1, 1)}</div>
      <p className="bav3-fact">${f[0]}</p>
      <div className="bav3-qs">${b(0, 0, 'Inside')}${b(0, 1, 'Outside')}${b(1, 0, 'Helps')}${b(1, 1, 'Harms')}</div></div></div>
      <${Cap} en=${en} ar=${arT} showAr=${ar} />
      <div className="fig-bar"><span>${k + 1} / ${FACTS.length}</span><span className="grow"></span><button className="fig-btn solid" style=${{ opacity: !good || last ? .45 : 1 }} disabled=${!good || last} onClick=${() => { setK(k + 1); setA([null, null]); }}>Next fact</button><button className="fig-btn" onClick=${() => { setK(0); setA([null, null]); }}>↻ Reset</button></div></figure>`;
  }

  /* ── section 2: protective and affirmative on one road ── */
  function Purposes({ ar }) {
    const steps = [
      { en: 'The organization is on its way to its goals. The planner looks ahead and sees a <b>problem that has not happened yet</b>.', ar: 'المنظمة ماشية ناحية أهدافها. واللي بيخطط بص لقدام وشاف <b>مشكلة لسه محصلتش</b>.' },
      { en: '<b>1- Protective:</b> the problem is identified and eliminated <b>before it arises</b>. Risk goes <b>down</b>.', ar: 'الهدف الأول <b>protective</b>: اكتشفنا المشكلة وشلناها <b>قبل ما تحصل</b>، فالمخاطر <b>قلّت</b>.' },
      { en: '<b>2- Affirmative:</b> the plan helps the organization to <b>reach its goals</b>. The degree of success goes <b>up</b>.', ar: 'الهدف التاني <b>affirmative</b>: الخطة ساعدت المنظمة <b>توصل لأهدافها</b>، فدرجة النجاح <b>زادت</b>.' },
      { en: 'Exam trap: the names get swapped. <b>Protective = risk down. Affirmative = success up.</b> Some risk stays: planning does not eliminate it.', ar: 'خلّي بالك من تبديل الأسماء: الـ <b>protective</b> بيقلل المخاطر، والـ <b>affirmative</b> بيزوّد النجاح. وفيه مخاطر بتفضل، التخطيط مش بيلغيها.' }
    ];
    const [i, ctl] = useSteps(4, 3800), X = [44, 92, 262, 262][i], risk = i >= 1 ? 40 : 130, suc = i >= 2 ? 130 : 45;
    const bar = (y, w, c, l, name, on) => html`<g><text x="6" y=${y + 14} fontSize="15" fontWeight="600">${l}</text><rect x="72" y=${y} width="138" height="18" rx="5" fill="var(--paper)" stroke="var(--graphite)" /><rect className="bav3-mv" x="76" y=${y + 4} width=${w} height="10" rx="3" fill=${c} style=${{ width: w + 'px' }} /><text x="220" y=${y + 14} fontSize="15" className=${'bav3-k ' + pop(on)}>${name}</text></g>`;
    return html`<figure className="fig"><div className="fig-stage"><svg className="bav3-svg" viewBox="0 0 330 186" role="img" aria-label="A truck drives to the goals; a hole in the road is filled before it arrives">
      <rect x="0" y="82" width="330" height="22" rx="4" fill="var(--graphite)" opacity=".32" /><path d="M8 93H322" stroke="var(--paper)" strokeWidth="2.4" strokeDasharray="12 9" />
      ${Flag(300, 82)}<text x="300" y="30" textAnchor="middle" fontSize="15" className="bav3-k">Goals</text>
      ${i === 0 ? html`<g><path d="M154 82c4 20 44 20 48 0z" fill="var(--ink)" /><text x="178" y="50" textAnchor="middle" fontSize="15" className="bav3-r">problem ahead</text><path d="M178 56V72" stroke="var(--pen)" strokeWidth="2.4" /></g>`
        : html`<g><path d="M154 82c4 20 44 20 48 0z" fill="var(--ok)" />${i === 1 && html`<text x="190" y="62" textAnchor="middle" fontSize="15" className="bav3-ok">fixed in time</text>`}</g>`}
      <g className="bav3-mv" style=${{ transform: `translateX(${X}px)` }}><path d="M-34 48h38v30h-38z" fill="var(--fig-k)" /><path d="M6 56h14l8 11v11H6z" fill="var(--paper)" stroke="var(--fig-k)" strokeWidth="2.4" strokeLinejoin="round" /><circle cx="-22" cy="80" r="7" fill="var(--ink)" /><circle cx="14" cy="80" r="7" fill="var(--ink)" /></g>
      ${bar(124, risk, 'var(--pen)', 'Risk', 'Protective', i === 1 || i === 3)}${bar(156, suc, 'var(--ok)', 'Success', 'Affirmative', i >= 2)}</svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 3: one picture for each principle ── */
  function Principles({ ar }) {
    const steps = [
      { t: 'Contribution', en: '<b>1- Contribution to purpose and objectives:</b> planning <b>facilitates the accomplishment</b> of the enterprise purpose and objectives. It is the stairs to the flag.', ar: 'المبدأ الأول <b>contribution</b>: التخطيط <b>بيسهّل تحقيق</b> غرض المنظمة وأهدافها. زي السلم اللي بيوصّلك للعَلَم.' },
      { t: 'Primacy', en: '<b>2- Primacy of planning:</b> it <b>precedes all managerial functions</b>. Planning is first in the line.', ar: 'المبدأ التاني <b>primacy</b>: التخطيط <b>بييجي قبل كل الوظايف الإدارية</b>. هو أول واحد في الطابور.' },
      { t: 'Spread', en: '<b>3- Spread of planning:</b> <b>all managers plan, but on different levels</b>. Every level holds its own plan.', ar: 'المبدأ التالت <b>spread</b>: <b>كل المديرين بيخططوا، بس على مستويات مختلفة</b>. كل مستوى معاه خطته.' },
      { t: 'Effectiveness / efficiency', en: '<b>4- Effectiveness / efficiency of planning:</b> measured by the amount it <b>contributes to objectives in lower costs</b>. Same result here, so plan B is better. (Our own numbers.)', ar: 'المبدأ الرابع <b>effectiveness / efficiency</b>: بنقيسه بمقدار اللي بيضيفه للأهداف <b>بتكلفة أقل</b>. النتيجة هنا واحدة، فالخطة B أحسن. (أرقام من عندنا.)' }
    ];
    const [i, ctl] = useSteps(4, 4200);
    const sheet = (x, y) => html`<path d=${`M${x} ${y}h18v24h-18zM${x + 4} ${y + 7}h10M${x + 4} ${y + 12}h10M${x + 4} ${y + 17}h6`} fill="var(--paper)" stroke="var(--fig-k)" strokeWidth="1.8" />`;
    const S = [
      html`<g><path d="M30 178V152H88V124H146V96H204V68H262V178Z" fill="color-mix(in srgb, var(--fig-k) 18%, var(--paper))" stroke="var(--fig-k)" strokeWidth="2" /><text x="152" y="160" textAnchor="middle" fontSize="17" className="bav3-k">Planning</text>${Flag(236, 68)}<text x="170" y="38" textAnchor="middle" fontSize="15">purpose and</text><text x="170" y="56" textAnchor="middle" fontSize="15">objectives</text><circle cx="58" cy="118" r="9" fill="var(--ink)" /><path d="M58 128v14M58 142l-7 10M58 142l7 10M46 132h24" stroke="var(--ink)" strokeWidth="3" fill="none" strokeLinecap="round" /></g>`,
      html`<g>${['Planning', 'Organizing', 'Staffing', 'Influencing', 'Controlling'].map((f, j) => html`<g key=${f}><rect x=${j ? 96 : 76} y=${4 + j * 37} width=${j ? 138 : 178} height="28" rx="6" className=${'bav3-bx' + (j ? '' : ' bav3-on')} /><text x="165" y=${23 + j * 37} textAnchor="middle" fontSize="15" fontWeight=${j ? 500 : 800}>${f}</text>${j < 4 && html`<path d=${`M165 ${32 + j * 37}v8`} className="bav3-ln" />`}</g>`)}<text x="30" y="24" fontSize="17" className="bav3-k">first</text></g>`,
      html`<g><path d="M112 6L74 62H150Z" className="bav3-bx" /><path d="M74 62H150L188 118H36Z" className="bav3-bx" /><path d="M36 118H188L224 176H0Z" className="bav3-bx" />${sheet(103, 30)}${sheet(103, 78)}${sheet(103, 134)}
        <text x="160" y="38" fontSize="15" fontWeight="700">Top management</text><text x="198" y="96" fontSize="15" fontWeight="700">Middle</text><text x="234" y="152" fontSize="15" fontWeight="700">First-line</text></g>`,
      html`<g>${[['Plan A', 80], ['Plan B', 50]].map(([n, c], j) => html`<g key=${n} transform=${`translate(0 ${j * 92})`}><rect x="4" y="4" width="322" height="82" rx="8" className=${'bav3-bx' + (j ? ' bav3-on' : '')} /><text x="16" y="52" fontSize="17" fontWeight="800">${n}</text>
        <text x="84" y="34" fontSize="15">Result</text><rect x="140" y="21" width="100" height="16" rx="4" fill="var(--ok)" /><text x="248" y="34" fontSize="15">100 units</text><text x="84" y="68" fontSize="15">Cost</text><rect x="140" y="55" width=${c} height="16" rx="4" fill="var(--pen)" /><text x="248" y="68" fontSize="15">${c}</text></g>`)}</g>`];
    return html`<figure className="fig"><div className="fig-stage"><svg className="bav3-svg" viewBox="0 0 330 190" role="img" aria-label=${'Principle: ' + steps[i].t}>${S[i]}</svg></div>
      <${Cap} en=${steps[i].en} ar=${steps[i].ar} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 4: the cafe of the notes, six steps; the assumption moves and the choice follows (our own numbers) ── */
  const fmt = v => (v < 0 ? '−' : '') + String(Math.abs(v)).replace(/\B(?=(\d{3})+$)/g, ',');
  function Cafe({ ar }) {
    const [x, setX] = useState(80), inc = x * 50, pd = inc - 1000, pv = 1500, win = pd >= pv;
    return html`<figure className="fig"><div className="fig-stage"><div className="bav3-w" dir="ltr"><div className="bav3-st">
      <div><i>1</i><span><b>Goals</b>Raise sales. Students nearby are an opportunity.</span></div>
      <div><i>2</i><span><b>Alternatives</b>Delivery, or student discounts.</span></div>
      <div><i>3</i><span><b>Premises (assumptions)</b>The discount brings ${x} more students a month, 50 pounds each.</span></div>
      <div><i>4</i><span><b>Choose the best alternative</b><span className="bav3-alt"><em></em><em>cost</em><em>profit</em><span>Delivery</span><span>3,000</span><span className=${win ? '' : 'bav3-g'}>${fmt(pv)}</span><span>Discount</span><span className="bav3-g">1,000</span><span className=${pd < 0 ? 'bav3-x' : win ? 'bav3-g' : ''}>${fmt(pd)}</span></span>
        <b style=${{ marginTop: '4px', color: win ? 'var(--ok)' : 'var(--pen)' }}>${win ? 'Discount: lowest cost, and no other profit is higher.' : 'No clear best: the discount is cheaper, delivery earns more.'}</b></span></div>
      <div><i>5</i><span><b>Supporting plans and budgets</b>${win ? 'A promotion plan and its budget: 1,000.' : 'Wait: nothing is chosen yet.'}</span></div>
      <div><i>6</i><span><b>Action (organizing)</b>${win ? 'Start the discount.' : 'Wait.'}</span></div></div>
      <label className="bav3-rg"><span>Assumption: more students a month</span><b>${x}</b><input type="range" min="0" max="100" step="10" value=${x} onInput=${e => setX(+e.target.value)} onChange=${() => {}} aria-label="Assumed number of extra students a month" /></label></div></div>
      <${Cap} en=${'The cafe example, with our own numbers. The choice in step 4 stands on the <b>assumption</b> in step 3. ' + (x === 80 ? 'Move it and watch.' : win ? 'The discount still wins.' : 'With a weaker assumption the best alternative is not clear any more.')} ar=${'مثال الكافيه بأرقام من عندنا. الاختيار في الخطوة 4 مبني على <b>الافتراض</b> اللي في الخطوة 3. ' + (x === 80 ? 'حرّك المؤشر وشوف.' : win ? 'لسه الخصم هو الأحسن.' : 'لما الافتراض ضعف، مبقاش فيه بديل أحسن واضح.')} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => setX(80)}>↻ Reset</button></div></figure>`;
  }

  /* ── section 5: the hierarchy of plans, level by level ── */
  function Pyramid({ ar }) {
    const N = ['Purpose (Mission)', 'Goals (Objectives)', 'Strategies', 'Policies', 'Procedures & Rules', 'Programs', 'Budgets'];
    const steps = [
      { en: '<b>1. Purpose (Mission):</b> what the organization is <b>existing to do</b>. A school exists to educate students.', ar: 'المستوى الأول <b>Purpose (Mission)</b>: المنظمة <b>موجودة عشان تعمل إيه</b>. المدرسة موجودة عشان تعلّم الطلبة.' },
      { en: '<b>2. Goals (Objectives):</b> <b>targets or end results</b> desired. Reach a 95% pass rate.', ar: 'المستوى التاني <b>Goals (Objectives)</b>: <b>النتايج النهائية</b> اللي عايزينها. نوصل لنسبة نجاح <bdi dir="ltr">95%</bdi>.' },
      { en: '<b>3. Strategies:</b> <b>action plans</b> implying <b>allocation of resources</b> needed to carry out goals. Spend more on teacher training.', ar: 'المستوى التالت <b>Strategies</b>: <b>خطط عمل</b> فيها <b>توزيع للموارد</b> اللازمة للأهداف. نصرف أكتر على تدريب المدرسين.' },
      { en: '<b>4. Policies:</b> <b>guidelines for thinking</b> in certain directions of decision making. Prefer promoting from inside.', ar: 'المستوى الرابع <b>Policies</b>: <b>إرشادات بتوجّه التفكير</b> وإحنا بناخد القرار. نفضّل نرقّي من جوه.' },
      { en: '<b>5. Procedures:</b> <b>steps to be followed</b> in a certain situation. <b>Rules:</b> specific action to be <b>allowed or prohibited</b>, like "No smoking".', ar: 'المستوى الخامس فيه الـ <b>procedures</b>، ودي <b>خطوات</b> لموقف معين، والـ <b>rules</b>، ودي بتسمح أو <b>تمنع</b> تصرف محدد زي منع التدخين.' },
      { en: '<b>6. Programs:</b> goals, policies, procedures, and rules to carry out a <b>special project</b>. A one-year project to digitize the library.', ar: 'المستوى السادس <b>Programs</b>: أهداف وسياسات وإجراءات وقواعد عشان ننفذ <b>مشروع خاص</b>. مشروع سنة نحوّل فيه المكتبة لرقمية.' },
      { en: '<b>7. Budgets:</b> expected results expressed in <b>numbers</b>. Income and spending of next year.', ar: 'المستوى السابع <b>Budgets</b>: النتايج المتوقعة <b>بالأرقام</b>. دخل ومصاريف السنة الجاية.' },
      { en: '<b>Seven or eight?</b> The slide keeps procedures and rules in <b>one</b> level: 7. The book splits them: 8. It is the same list. Now draw it yourself.', ar: 'سبعة ولا تمانية؟ السلايد حاطة الإجراءات والقواعد في <b>مستوى واحد</b> فبقوا 7، والكتاب فصلهم فبقوا 8. القايمة هي هي. ودلوقتي ارسمها إنت.' }
    ];
    const [i, ctl] = useSteps(8, 3800), h = 38, c = 68, w = y => y * 64 / (7 * h);
    return html`<figure className="fig"><div className="fig-stage"><svg className="bav3-svg" viewBox="0 0 330 282" role="img" aria-label="Pyramid from top to base: Purpose (Mission), Goals (Objectives), Strategies, Policies, Procedures and Rules, Programs, Budgets">
      ${N.map((n, j) => { const a = 6 + j * h, b = a + h, on = i === j || (i === 7 && j === 4); return html`<g key=${n} className=${'bav3-lv ' + pop(i >= j)} onClick=${() => ctl.go(j)}>
        <path d=${`M${c - w(j * h)} ${a}H${c + w(j * h)}L${c + w((j + 1) * h)} ${b}H${c - w((j + 1) * h)}Z`} className=${'bav3-bx' + (on ? ' bav3-on' : '')} strokeLinejoin="round" />
        ${i === 7 && j === 4 && html`<path d=${`M${c} ${a}V${b}`} stroke="var(--fig-k)" strokeWidth="2.2" strokeDasharray="4 3" />`}
        <path d=${`M${c + w((j + .5) * h) + 3} ${a + h / 2}H138`} stroke="var(--line)" strokeWidth="1.5" /><text x="144" y=${a + h / 2 + 5} fontSize="15" fontWeight=${on ? 800 : 600} className=${on ? 'bav3-k' : ''}>${j + 1}. ${n}</text></g>`; })}</svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 9: the same small project on a Gantt chart and on a Milestone chart (our own project) ── */
  const JOBS = [['Rent the shop', 0, 2, 0, 2], ['Decorate it', 2, 4, 2, 5], ['Buy the goods', 3, 5, 4, 6], ['Opening', 5, 6, 6, 7]];
  const SUBS = [['Choose the colours', 2, 2], ['Paint the walls', 3, 3], ['Fix the lights', 3, 4], ['Put up the shelves', 4, 5]];
  function Charts({ ar }) {
    const [m, setM] = useState(0), [t, setT] = useState(4), X = v => 112 + v * 29.5, done = JOBS.filter(j => j[4] <= t).length, ds = SUBS.filter(s => s[2] <= t).length;
    const late = m ? SUBS.filter(s => s[1] <= t && s[2] > t).map(s => s[0]) : JOBS.filter(j => j[2] <= t && j[4] > t).map(j => j[0]);
    return html`<figure className="fig"><div className="fig-stage"><div className="bav3-w" dir="ltr"><div className="bav3-qs" role="group" aria-label="Chart" style=${{ marginBottom: '10px' }}>${['Gantt chart', 'Milestone chart'].map((x, j) => html`<button key=${j} aria-pressed=${String(j === m)} onClick=${() => setM(j)}>${x}</button>`)}</div></div>
      ${m === 0 ? html`<svg className="bav3-svg" viewBox="0 0 326 216" role="img" aria-label="Gantt chart: a planned bar and an actual bar for each activity over seven weeks">
        ${[1, 2, 3, 4, 5, 6, 7].map(w => html`<g key=${w}><path d=${`M${X(w - 1)} 22V184`} stroke="var(--line)" /><text x=${X(w - .5)} y="16" textAnchor="middle" fontSize="15" className="bav3-mu">${w}</text></g>`)}<path d=${`M${X(7)} 22V184`} stroke="var(--line)" /><text x="4" y="16" fontSize="15" className="bav3-mu">Week</text>
        ${JOBS.map((j, k) => html`<g key=${k}><text x="4" y=${48 + k * 40} fontSize="15" fontWeight="600">${j[0]}</text><rect x=${X(j[1])} y=${28 + k * 40} width=${X(j[2]) - X(j[1])} height="13" rx="3" fill="var(--paper)" stroke="var(--fig-k)" strokeWidth="2" />${t > j[3] && html`<rect x=${X(j[3])} y=${44 + k * 40} width=${X(Math.min(t, j[4])) - X(j[3])} height="13" rx="3" fill=${j[4] > j[2] && t >= j[2] ? 'var(--pen)' : 'var(--ok)'} />`}</g>`)}
        <path d=${`M${X(t)} 20V190`} stroke="var(--ink)" strokeWidth="2.4" strokeDasharray="5 4" />
        <rect x="6" y="199" width="22" height="12" rx="3" fill="var(--paper)" stroke="var(--fig-k)" strokeWidth="2" /><text x="34" y="211" fontSize="15">planned</text><rect x="104" y="199" width="11" height="12" fill="var(--ok)" /><rect x="115" y="199" width="11" height="12" fill="var(--pen)" /><text x="132" y="211" fontSize="15">actual (red: late)</text></svg>`
      : html`<div className="bav3-w bav3-st"><p className="bav3-sum" style=${{ margin: '0 0 2px' }}>Major activity: decorate the shop</p>${SUBS.map((s, k) => html`<div key=${k}><i style=${s[2] <= t ? null : { background: 'var(--paper)', color: 'var(--ink)', boxShadow: 'inset 0 0 0 2px var(--graphite)' }}>${s[2] <= t ? '✓' : ''}</i><span><b>${s[0]}</b>due: end of week ${s[1]}${s[2] <= t ? ', done' : s[1] <= t ? html`, <span style=${{ color: 'var(--pen)', fontWeight: 700 }}>late</span>` : ''}</span></div>`)}</div>`}
      <div className="bav3-w" dir="ltr"><label className="bav3-rg"><span>Today: end of week</span><b>${t}</b><input type="range" min="0" max="7" step="1" value=${t} onInput=${e => setT(+e.target.value)} onChange=${() => {}} aria-label="Today, end of week" /></label>
      <p className="bav3-sum">${m ? ds + ' of 4 sub-activities done' : done + ' of 4 activities done'}${late.length ? '. Late: ' + late.join(', ') : ''}</p></div></div>
      <${Cap} en=${m ? '<b>Milestone chart:</b> lists the <b>sub-activities</b> that must be completed to accomplish the <b>major activities</b>. (Our own project.)' : '<b>Gantt chart:</b> graphically depicts the <b>planned and actual progress</b> of work over the period of a project. (Our own project.)'} ar=${m ? 'الـ <b>Milestone chart</b>: قايمة <b>بالأنشطة الفرعية</b> اللي لازم تخلص عشان <b>النشاط الكبير</b> يتم. (المشروع من عندنا.)' : 'الـ <b>Gantt chart</b>: رسمة بتبيّن <b>المخطط والفعلي</b> لتقدم الشغل على مدة المشروع. (المشروع من عندنا.)'} showAr=${ar} /></figure>`;
  }

  /* ── section 9: the critical path of the notes' example (4 + 3 and 2 + 8), with movable days ── */
  function Critical({ ar }) {
    const D0 = [4, 3, 2, 8], [d, setD] = useState(D0), A = d[0] + d[1], B = d[2] + d[3], T = Math.max(A, B), ca = A >= B, cb = B >= A;
    const ev = (x, y, l, on) => html`<g><circle cx=${x} cy=${y} r=${l.length > 1 ? 23 : 19} className=${'bav3-bx' + (on ? ' bav3-on' : '')} />${l && html`<text x=${x} y=${y + 5} textAnchor="middle" fontSize=${l.length > 3 ? 14.5 : 15.5} fontWeight="700">${l}</text>`}</g>`;
    const ln = (x1, y1, x2, y2, on, v, tx, ty) => { const a = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(a), s = Math.sin(a), ex = x2 - 25 * c, ey = y2 - 25 * s; return html`<g><path d=${`M${x1 + 23 * c} ${y1 + 23 * s}L${ex} ${ey}`} className=${'bav3-ln' + (on ? ' bav3-on' : '')} />${Head(ex, ey, a * 180 / Math.PI - 90, on)}<text x=${tx} y=${ty} textAnchor="middle" fontSize="16" className=${on ? 'bav3-k' : ''}>${v}</text></g>`; };
    const N = ['A, first activity', 'A, second activity', 'B, first activity', 'B, second activity'], sums = [`${d[0]} + ${d[1]} = ${A}`, `${d[2]} + ${d[3]} = ${B}`];
    const both = A === B, k = ca ? 'A' : 'B';
    return html`<figure className="fig"><div className="fig-stage"><svg className="bav3-svg" viewBox="0 0 326 158" role="img" aria-label=${`Path A takes ${A} days, path B takes ${B} days`}>
      ${ln(26, 79, 163, 26, ca, d[0], 88, 42)}${ln(163, 26, 300, 79, ca, d[1], 240, 42)}${ln(26, 79, 163, 132, cb, d[2], 88, 126)}${ln(163, 132, 300, 79, cb, d[3], 240, 126)}
      ${ev(26, 79, 'Start', true)}${ev(163, 26, 'A', ca)}${ev(163, 132, 'B', cb)}${ev(300, 79, 'End', true)}
      <text x="163" y="74" textAnchor="middle" fontSize="15" className=${ca ? 'bav3-k' : ''}>A: ${sums[0]} days</text><text x="163" y="94" textAnchor="middle" fontSize="15" className=${cb ? 'bav3-k' : ''}>B: ${sums[1]} days</text></svg>
      <div className="bav3-w" dir="ltr"><p className="bav3-sum">The project needs ${T} days</p><div className="bav3-two">${N.map((n, j) => html`<label key=${j} className="bav3-rg"><span>${n}</span><b>${d[j]}</b><input type="range" min="1" max="9" step="1" value=${d[j]} onInput=${e => { const v = +e.target.value; setD(o => o.map((x, q) => q === j ? v : x)); }} onChange=${() => {}} aria-label=${'Path ' + n + ', days'} /></label>`)}</div></div></div>
      <${Cap} en=${(both ? 'The two paths are equal, so both are critical. ' : `The critical path is <b>${k}</b>: the <b>most time-consuming</b> sequence. It determines the duration of the project. `) + 'Circles are events, arrows are activities. (Our own example.)'} ar=${(both ? 'المسارين متساويين، فالاتنين critical. ' : `المسار الـ critical هو <b>${k}</b>، لأنه <b>الأطول في الوقت</b>، وهو اللي بيحدد مدة المشروع. `) + 'الدواير events والأسهم activities. (مثال من عندنا.)'} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => setD(D0)}>↻ Reset</button></div></figure>`;
  }

  /* ── section 11: the six elements of MBO moving between three places ── */
  function Mbo({ ar }) {
    const steps = [
      { en: '<b>1.</b> Establishing <b>organizational goals</b>. (Example of ours: raise sales by 10%.)', ar: 'العنصر الأول: نحط <b>أهداف المنظمة</b>. (مثال من عندنا: نزوّد المبيعات <bdi dir="ltr">10%</bdi>.)' },
      { en: '<b>2.</b> Establishing <b>unit objectives</b>. (The website unit: more online orders.)', ar: 'العنصر التاني: نحط <b>أهداف الوحدة</b>. (وحدة الموقع: طلبات أكتر أونلاين.)' },
      { en: '<b>3.</b> Obtaining <b>proposals from group members</b> about their objectives. (Mona proposes: I will make the page faster.)', ar: 'العنصر التالت: ناخد <b>اقتراحات أعضاء المجموعة</b> عن أهدافهم. (منى اقترحت تسرّع الصفحة.)' },
      { en: '<b>4.</b> <b>Negotiating or agreeing</b> to proposals. (Agreed: in two months, not three.)', ar: 'العنصر الرابع: <b>نتفاوض أو نوافق</b> على الاقتراحات. (اتفقوا على شهرين بدل تلاتة.)' },
      { en: '<b>5.</b> Developing <b>action plans</b>. (What to do each week.)', ar: 'العنصر الخامس: نعمل <b>خطط التنفيذ</b>. (هنعمل إيه كل أسبوع.)' },
      { en: '<b>6.</b> <b>Reviewing performance (feedback)</b>. (After two months: is the page faster? Did orders rise?)', ar: 'العنصر السادس: <b>نراجع الأداء (feedback)</b>. (بعد شهرين: الصفحة بقت أسرع؟ والطلبات زادت؟)' }
    ];
    const [i, ctl] = useSteps(6, 3600);
    const box = (y, a, on) => html`<g><rect x="6" y=${y} width="142" height="44" rx="8" className=${'bav3-bx' + (on ? ' bav3-on' : '')} /><text x="77" y=${y + 27} textAnchor="middle" fontSize="15" fontWeight="700">${a}</text></g>`;
    const E = [['1. Organizational goals', 31], ['2. Unit objectives', 98], ['3. Proposals', 129], ['4. Negotiate or agree', 160], ['5. Action plans', 191], ['6. Review (feedback)', 222]];
    return html`<figure className="fig"><div className="fig-stage"><svg className="bav3-svg" viewBox="0 0 330 246" role="img" aria-label="The six elements of MBO between the organization, the unit and the group members">
      ${box(6, 'Organization', i === 0)}${box(86, 'Unit manager', i >= 1 && i <= 3)}${box(196, 'Group members', i >= 2)}
      <g className=${pop(i >= 1)}><path d="M77 50V84" className=${'bav3-ln' + (i === 1 ? ' bav3-on' : '')} />${Head(77, 84, 0, i === 1)}</g>
      <g className=${pop(i >= 2)}><path d="M50 196V134" className=${'bav3-ln' + (i === 2 || i === 3 ? ' bav3-on' : '')} />${Head(50, 133, 180, i === 2 || i === 3)}</g>
      <g className=${pop(i >= 3)}><path d="M77 130V194" className=${'bav3-ln' + (i === 3 ? ' bav3-on' : '')} />${Head(77, 194, 0, i === 3)}</g>
      <g className=${pop(i >= 5)}><path d="M104 196V134" className=${'bav3-ln' + (i === 5 ? ' bav3-on' : '')} strokeDasharray="6 4" />${Head(104, 133, 180, i === 5)}</g>
      ${E.map((e, j) => html`<text key=${j} x="162" y=${e[1] + 4} fontSize="15" fontWeight=${i === j ? 800 : 500} className=${(i === j ? 'bav3-k ' : '') + pop(i >= j)}>${e[0]}</text>`)}</svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 12: how far does the plan fall behind, for each review period (our own numbers) ── */
  function Review({ ar }) {
    const [m, setM] = useState(12), X = v => 40 + v * 22.5, Y = v => 172 - v * 1.85, r = v => 20 + 5 * v, n = 12 / m;
    let p = `M${X(0)} ${Y(20)}`, area = p; for (let q = 0; q < n; q++) { const a = `H${X((q + 1) * m)}V${Y(r((q + 1) * m))}`; p += a; area += a; }
    return html`<figure className="fig"><div className="fig-stage"><svg className="bav3-svg" viewBox="0 0 326 212" role="img" aria-label=${`Sales rise all year; the plan is corrected every ${m} months`}>
      <path d=${area + `L${X(0)} ${Y(20)}Z`} fill="var(--pen)" opacity=".18" />
      <path d="M40 24V172H314" className="bav3-ln" /><path d=${`M${X(0)} ${Y(20)}L${X(12)} ${Y(80)}`} stroke="var(--ok)" strokeWidth="3" fill="none" /><path d=${p} stroke="var(--fig-k)" strokeWidth="3" fill="none" />
      <text x="46" y="14" fontSize="15" className="bav3-mu">Units a month</text><text x="314" y="208" textAnchor="end" fontSize="15" className="bav3-mu">month</text>${[0, 3, 6, 9, 12].map(v => html`<text key=${v} x=${X(v)} y="190" textAnchor="middle" fontSize="15" className="bav3-mu">${v}</text>`)}${[20, 50, 80].map(v => html`<text key=${v} x="34" y=${Y(v) + 5} textAnchor="end" fontSize="15" className="bav3-mu">${v}</text>`)}
      <text x="150" y="56" textAnchor="middle" fontSize="15" className="bav3-ok">what customers buy</text><text x="306" y="164" textAnchor="end" fontSize="15" className="bav3-k">what the plan says</text></svg>
      <div className="bav3-w" dir="ltr"><div className="bav3-qs" role="group" aria-label="Review period">${[[12, 'Once a year'], [6, 'Every 6 months'], [3, 'Every 3 months'], [1, 'Every month']].map(([v, l]) => html`<button key=${v} aria-pressed=${String(v === m)} onClick=${() => setM(v)}>${l}</button>`)}</div>
      <p className="bav3-sum">The plan is wrong by up to ${5 * m} units</p></div></div>
      <${Cap} en=${(m === 1 ? 'Every month, like Craig Knouf in Case 9: the plan stays next to reality.' : m === 12 ? 'Most firms review the plan once a year. All year long it says 20, while sales climb.' : 'Better: every review brings the plan back to reality.') + ' (Our own numbers.)'} ar=${(m === 1 ? 'المراجعة كل شهر، زي Craig Knouf في الحالة 9: الخطة بتفضل جنب الواقع.' : m === 12 ? 'أغلب الشركات بتراجع الخطة مرة في السنة. طول السنة الخطة بتقول 20 والمبيعات بتزيد.' : 'أحسن: كل مراجعة بترجّع الخطة للواقع.') + ' (أرقام من عندنا.)'} showAr=${ar} /></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'ba-swot': Swot, 'ba-purposes': Purposes, 'ba-principles': Principles, 'ba-plan-cafe': Cafe, 'ba-plan-pyramid': Pyramid, 'ba-plan-charts': Charts, 'ba-critical-path': Critical, 'ba-mbo': Mbo, 'ba-plan-review': Review });
})();

/* ── part L4 ── */
/* ── part L4 ── */
// Business Administration visuals, Lecture 4 (Organizing): the four steps on a college event, formal and informal relations, what the chart shows, the six elements built one by one,
// rotation / enlargement / enrichment, the four bases in the furniture company, the Graicunas formula, span against levels, the centralization continuum, the three forms of interdependence.
// Everything comes from the lecture's notes; our own examples say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop } = window.FIGKIT;
  const CSS = `
[data-fig^="ba-"]{ --fig-k:var(--k-ba); --fig-s:var(--s-ba); }
.bav4-svg{ display:block; width:100%; height:auto; max-width:460px !important; margin:0 auto; }
.bav4-svg text{ fill:var(--ink); font-family:var(--body); }
.bav4-svg text.bav4-mu{ fill:var(--graphite); } .bav4-svg text.bav4-k{ fill:var(--fig-k); font-weight:700; } .bav4-svg text.bav4-ok{ fill:var(--ok); font-weight:700; }
.bav4-bx{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.5; transition:fill .4s, stroke .4s; }
.bav4-bx.bav4-on{ fill:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); stroke:var(--fig-k); stroke-width:2.6; }
.bav4-bx.bav4-stf{ stroke-dasharray:5 4; }
.bav4-ln{ fill:none; stroke:var(--graphite); stroke-width:1.8; transition:stroke .4s, opacity .4s; } .bav4-ln.bav4-on{ stroke:var(--fig-k); stroke-width:3; } .bav4-ln.bav4-inf{ stroke:var(--pen); stroke-width:2.4; stroke-dasharray:6 5; } .bav4-ln.bav4-dim{ opacity:.25; }
.bav4-w{ max-width:460px; margin:0 auto; color:var(--ink); }
.bav4-tabs{ display:grid; gap:6px; margin-bottom:8px; }
.bav4-tabs button{ font:700 .82rem/1.2 var(--body); min-height:38px; padding:5px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.bav4-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.bav4-card{ border:1.5px solid var(--fig-k); border-radius:9px; background:var(--paper); padding:8px 10px; margin-top:8px; font-size:.88rem; line-height:1.4; }
.bav4-card b.bav4-t{ display:block; font-size:.98rem; color:var(--fig-k); }
.bav4-rg{ display:grid; grid-template-columns:1fr auto; gap:2px 10px; align-items:center; margin:10px 0 0; font-size:.86rem; line-height:1.3; }
.bav4-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:28px; accent-color:var(--fig-s); }
.bav4-eq{ margin:8px 0 0; text-align:center; font-weight:600; font-size:.95rem; line-height:1.6; } .bav4-eq b{ color:var(--fig-k); font-size:1.15rem; }
.bav4-ct{ display:grid; gap:6px; }
.bav4-ct > div{ border:1px solid var(--line); border-radius:9px; background:var(--paper); padding:6px 9px; font-size:.86rem; line-height:1.3; }
.bav4-ct > div > span{ display:grid; grid-template-columns:1fr 1fr; gap:6px; margin-top:4px; }
.bav4-ct button{ font:600 .8rem/1.2 var(--body); min-height:34px; padding:4px 5px; border-radius:7px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.bav4-ct button[aria-pressed="true"]{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); }
.bav4-mv{ transition:transform .7s ease-in-out; }
@media (prefers-reduced-motion: reduce){ .bav4-mv, .bav4-bx, .bav4-ln{ transition:none; } }
`;
  if (!document.getElementById('bav4-css')) { const s = document.createElement('style'); s.id = 'bav4-css'; s.textContent = CSS; document.head.appendChild(s); }
  const on = (b, c) => b ? ' bav4-' + (c || 'on') : '';
  const Head = (x, y, r, o) => html`<path d="M-5 -8 L0 0 L5 -8" transform=${`translate(${x} ${y}) rotate(${r})`} className=${'bav4-ln' + on(o)} strokeLinejoin="round" />`;
  // a box with one or more centred lines of text
  const Bx = (x, y, w, h, l, o, extra) => html`<g><rect x=${x} y=${y} width=${w} height=${h} rx="6" className=${'bav4-bx' + on(o) + (extra || '')} />${[].concat(l).map((s, j, a) => html`<text key=${j} x=${x + w / 2} y=${y + h / 2 + (j - (a.length - 1) / 2) * 16 + 5} textAnchor="middle" fontSize="14" fontWeight="600">${s}</text>`)}</g>`;
  const Tabs = ({ L, v, set }) => html`<div className="bav4-tabs" dir="ltr" style=${{ gridTemplateColumns: `repeat(${L.length > 3 ? 2 : L.length}, minmax(0,1fr))` }}>${L.map((x, j) => html`<button key=${j} aria-pressed=${String(v === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;

  /* ── section 2: the four steps on a college event (our own example in the notes) ── */
  function Steps({ ar }) {
    const steps = [
      { en: 'The tasks come from <b>planning</b>. Our example: a college event.', ar: 'المهام جاية من <b>التخطيط</b>. مثال من عندنا: حفلة في الكلية.' },
      { en: '<b>1. Assigning major tasks</b> that reflect the plans and objectives to different members.', ar: 'الخطوة الأولى: <b>نوزّع المهام الكبيرة</b> على الأعضاء، واحد للأكل وواحد للمسرح.' },
      { en: '<b>2. Dividing major tasks into subtasks.</b>', ar: 'الخطوة التانية: <b>نقسم</b> المهمة الكبيرة لـ subtasks.' },
      { en: '<b>3. Allocating resources for subtasks.</b> Each part gets a budget and two helpers.', ar: 'الخطوة التالتة: <b>نخصص موارد</b> لكل جزء، ميزانية واتنين يساعدوا.' },
      { en: '<b>4. Evaluating the results</b> of implementing the organizing strategy.', ar: 'الخطوة الرابعة: <b>نقيّم النتايج</b> بعد التنفيذ.' },
      { en: 'Managers <b>continually repeat</b> the four steps, and the repetition gives them <b>feedback</b>.', ar: 'المدير <b>بيكرر</b> الأربع خطوات باستمرار، ومن التكرار بيوصله <b>feedback</b>.' }
    ];
    const [i, ctl] = useSteps(steps.length, 3200), X = [74, 158, 242], N = ['Sound', 'Lights', 'Decor'];
    return html`<figure className="fig"><div className="fig-stage"><svg className="bav4-svg" viewBox="0 0 320 290" role="img" aria-label="A college event is assigned as food and stage, the stage is divided into sound, lights and decoration, each gets resources, the results are evaluated and the steps are repeated">
      ${Bx(90, 6, 150, 32, 'College event', i === 0)}
      <g className=${pop(i >= 1)}><path d="M165 38V52H68V64M165 52H194V64" className=${'bav4-ln' + on(i === 1)} />${Bx(28, 64, 80, 44, ['Food', 'Student 1'], i === 1)}${Bx(154, 64, 80, 44, ['Stage', 'Student 2'], i === 1)}</g>
      <g className=${pop(i >= 2)}><path d="M194 108V122H112V134M194 122V134M194 122H280V134" className=${'bav4-ln' + on(i === 2)} />${N.map((s, j) => html`<g key=${j}>${Bx(X[j], 134, 74, 30, s, i === 2)}</g>`)}</g>
      <g className=${pop(i >= 3)}>${X.map((x, j) => html`<g key=${j}><path d=${`M${x + 37} 164V174`} className=${'bav4-ln' + on(i === 3)} />${Bx(x, 174, 74, 42, ['budget', '2 helpers'], i === 3)}</g>`)}</g>
      <g className=${pop(i >= 4)}><path d="M194 216V240" className=${'bav4-ln' + on(i === 4)} />${Head(194, 240, 0, i === 4)}${Bx(74, 242, 242, 34, 'What worked? What did not?', i === 4)}</g>
      <g className=${pop(i >= 5)}><path d="M74 259H12V22H86" className="bav4-ln bav4-on" />${Head(88, 22, -90, 1)}<text x="22" y="200" fontSize="14" className="bav4-k">repeat</text></g></svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 3: the same people, two kinds of relationships ── */
  function Formal({ ar }) {
    const [v, setV] = useState(0), f = v !== 1, n = v !== 0;
    const C = [
      ['<b>Formal structure:</b> formal organizational relationships among members <b>through lines of authority</b>. A report goes up to the manager.', 'الـ <b>formal</b>: علاقات رسمية <b>من خلال خطوط السلطة</b>، زي تقرير طالع للمدير.'],
      ['<b>Informal structure:</b> informal organizational relationships among members. No lines of authority: advice from a friend in another department.', 'الـ <b>informal</b>: علاقات غير رسمية بين الأعضاء، من غير خطوط سلطة، زي نصيحة من صاحبك في قسم تاني.'],
      ['Both live in the <b>same</b> organization. Only the formal definition says "lines of authority".', 'الاتنين موجودين في <b>نفس</b> المنظمة. بس جملة خطوط السلطة موجودة في تعريف الرسمي لوحده.']];
    return html`<figure className="fig"><div className="fig-stage"><div className="bav4-w"><${Tabs} L=${['Formal', 'Informal', 'Both']} v=${v} set=${setV} />
      <svg className="bav4-svg" viewBox="0 0 320 206" role="img" aria-label="A manager, two department heads and four employees with formal lines of authority or informal links">
      <path d="M160 36V52H80V66M160 52H240V66M80 96V110H40V124M80 110H120V124M240 96V110H200V124M240 110H280V124" className=${'bav4-ln' + on(f) + on(!f, 'dim')} />
      ${n && html`<path d="M40 154C60 196 180 196 200 154M120 154C140 186 260 186 280 154M122 81H198" className="bav4-ln bav4-inf" />`}
      ${Bx(110, 6, 100, 30, 'Manager', f)}${Bx(38, 66, 84, 30, 'Sales head', f)}${Bx(198, 66, 84, 30, 'Stores head', f)}
      ${[40, 120, 200, 280].map((x, j) => html`<g key=${j}>${Bx(x - 35, 124, 70, 30, 'Emp. ' + (j + 1), n)}</g>`)}
      <text x="160" y="202" textAnchor="middle" fontSize="14" className="bav4-mu">${v === 0 ? 'solid = line of authority' : v === 1 ? 'dashed = friends, advice, help' : 'solid = formal, dashed = informal'}</text></svg></div></div>
      <${Cap} en=${C[v][0] + (v < 2 ? ' (Our example.)' : '')} ar=${C[v][1]} showAr=${ar} /></figure>`;
  }

  /* ── section 4: the three things a chart shows, and "all of the above" ── */
  function Chart({ ar }) {
    const [v, setV] = useState(0), r = v === 0 || v === 3, l = v === 1 || v === 3, h = v === 2 || v === 3;
    const C = [['It shows the <b>responsibilities of each department</b>.', 'بيبيّن <b>مسؤوليات كل قسم</b>.'], ['It shows the <b>relationships of the departments to each other</b>.', 'بيبيّن <b>علاقة الأقسام ببعض</b>.'], ['It shows the <b>hierarchy of management</b>: who is above whom.', 'بيبيّن <b>تسلسل الإدارة</b>: مين فوق مين.'], ['One <b>diagram</b> shows all three. That is why the exam answer was "all of the above".', 'نفس <b>الرسم</b> بيبيّن التلاتة، وعشان كده إجابة الامتحان كانت all of the above.']];
    const D = [['Production', 'makes it'], ['Marketing', 'sells it'], ['Finance', 'pays for it']];
    return html`<figure className="fig"><div className="fig-stage"><div className="bav4-w"><${Tabs} L=${['Responsibilities', 'Relationships', 'Hierarchy', 'All of the above']} v=${v} set=${setV} />
      <svg className="bav4-svg" viewBox="0 0 320 196" role="img" aria-label="An organizational chart with a general manager, three departments and their employees">
      ${h && html`<g><rect x="0" y="2" width="320" height="40" rx="6" fill="var(--fig-k)" opacity=".12" /><rect x="0" y="66" width="320" height="58" rx="6" fill="var(--fig-k)" opacity=".12" /><rect x="0" y="146" width="320" height="42" rx="6" fill="var(--fig-k)" opacity=".12" /><text x="6" y="27" fontSize="14" className="bav4-k">top</text></g>`}
      <path d="M160 37V54M54 72V54H266V72M160 54V72" className=${'bav4-ln' + on(l)} /><path d="M54 118V152M160 118V152M266 118V152" className="bav4-ln" />
      ${Bx(90, 7, 140, 30, 'General Manager', h)}
      ${D.map((d, j) => html`<g key=${j}>${Bx(4 + j * 106, 72, 100, 46, r ? d : d[0], r || h)}${Bx(9 + j * 106, 152, 90, 30, 'Employees', h)}</g>`)}</svg></div></div>
      <${Cap} en=${C[v][0] + ' (Our own small company.)'} ar=${C[v][1]} showAr=${ar} /></figure>`;
  }

  /* ── section 5: the six elements, one after the other, on the same small company (our own example) ── */
  function Six({ ar }) {
    const steps = [
      { en: '<b>a) Designing jobs:</b> the determination of an individual\'s work-related responsibilities.', ar: 'العنصر الأول <b>Designing jobs</b>: نحدد مسؤوليات كل واحد في الشغل.' },
      { en: '<b>b) Grouping jobs</b> (departmentalization): by function, product, customer, or location. Here: by function.', ar: 'العنصر التاني <b>Grouping jobs</b>: نجمّع الوظايف في أقسام. هنا حسب الـ function.' },
      { en: '<b>c) Establishing reporting relationships:</b> the chain of commands and the span of management. Each head has a span of 2.', ar: 'العنصر التالت <b>Reporting relationships</b>: سلسلة الأوامر ونطاق الإشراف. هنا كل رئيس قسم تحته 2.' },
      { en: '<b>d) Distributing authority:</b> delegation and decentralization. The heads may now decide too.', ar: 'العنصر الرابع <b>Distributing authority</b>: التفويض واللامركزية. رؤساء الأقسام بقوا يقرروا كمان.' },
      { en: '<b>e) Coordinating activities:</b> linking activities of the various departments of the organization.', ar: 'العنصر الخامس <b>Coordinating activities</b>: نربط أنشطة الأقسام ببعض.' },
      { en: '<b>f) Differentiating between positions:</b> line is in the direct chain of commands; staff gives expertise, advice, and support.', ar: 'العنصر السادس: نفرّق بين الـ <b>line</b> اللي جوه سلسلة الأوامر، والـ <b>staff</b> اللي بينصح ويدعم.' }
    ];
    const [i, ctl] = useSteps(steps.length, 3800), J = [['Baker', 8], ['Packer', 74], ['Seller', 176], ['Driver', 242]];
    return html`<figure className="fig"><div className="fig-stage"><svg className="bav4-svg" viewBox="0 0 312 226" role="img" aria-label="A small bakery company is built: jobs, departments, reporting lines, authority, coordination, then a staff position">
      <g className=${pop(i >= 1)}><rect x="2" y="128" width="136" height="74" rx="9" fill="var(--fig-k)" opacity=".13" /><rect x="170" y="128" width="136" height="74" rx="9" fill="var(--fig-k)" opacity=".13" /><text x="70" y="194" textAnchor="middle" fontSize="14" className="bav4-k">Production</text><text x="238" y="194" textAnchor="middle" fontSize="14" className="bav4-k">Marketing</text></g>
      <g className=${pop(i >= 2)}><path d="M154 38V54H70V72M154 54H238V72M70 102V118H38V140M70 118H104V140M238 102V118H206V140M238 118H272V140" className=${'bav4-ln' + on(i === 2)} />${Bx(104, 8, 100, 30, 'Manager', i === 2 || i === 5)}${Bx(20, 72, 100, 30, 'Prod. head', i === 2 || i === 3 || i === 5)}${Bx(188, 72, 100, 30, 'Mark. head', i === 2 || i === 3 || i === 5)}</g>
      ${J.map(([s, x], j) => html`<g key=${j}>${Bx(x, 140, 62, 32, s, i === 0 || i === 5)}</g>`)}
      ${i === 3 && html`<g><path d="M96 40L78 66M212 40L230 66" className="bav4-ln bav4-on" />${Head(77, 68, 34, 1)}${Head(231, 68, -34, 1)}<text x="4" y="30" fontSize="14" className="bav4-k">authority</text></g>`}
      <g className=${pop(i >= 4)}><path d="M128 87H180" className=${'bav4-ln' + on(i === 4)} />${Head(181, 87, -90, i === 4)}${Head(127, 87, 90, i === 4)}</g>
      <g className=${pop(i >= 5)}><path d="M204 23H226" className="bav4-ln" strokeDasharray="5 4" />${Bx(226, 6, 82, 36, ['Lawyer'], 0, ' bav4-stf')}</g>
      <text x="156" y="220" textAnchor="middle" fontSize="14" className="bav4-mu">${i === 5 ? 'dashed box = staff, coloured = line' : 'our own bakery'}</text></svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 7: rotation, enlargement, enrichment ── */
  function JobMix({ ar }) {
    const [v, setV] = useState(0), [wk, setWk] = useState(1);
    const C = [
      ['<b>Specialization:</b> the jobholder performs only a limited number of tasks. The risk: bored and dissatisfied.', 'التخصص: الموظف بيعمل <b>عدد محدود من المهام</b>. والخطر إنه يزهق ومايبقاش راضي.'],
      ['<b>Job rotation:</b> systematically moving employees from one job to another. Press "Next week".', 'الـ <b>rotation</b>: بننقل الموظف بنظام من وظيفة للتانية. اضغط الزرار وشوف.'],
      ['<b>Job enlargement:</b> giving the employee <b>more tasks</b> to perform. The decisions are still not his.', 'الـ <b>enlargement</b>: <b>مهام أكتر</b> بس. القرارات لسه مش في إيده.'],
      ['<b>Job enrichment:</b> increasing <b>both</b> the number of tasks and the <b>control</b> the worker has over the job.', 'الـ <b>enrichment</b>: مهام أكتر <b>ومعاها تحكم أكتر</b> في الشغل.']];
    const at = v === 1 ? wk - 1 : 0, T = ['Answer calls', 'Pack orders', 'Check stock'], has = j => v < 2 ? j === at : true, own = v === 3;
    return html`<figure className="fig"><div className="fig-stage"><div className="bav4-w"><${Tabs} L=${['Specialized', 'Rotation', 'Enlargement', 'Enrichment']} v=${v} set=${x => { setV(x); setWk(1); }} />
      <svg className="bav4-svg" viewBox="0 0 320 172" role="img" aria-label="One worker, three tasks and the control over the job">
      ${T.map((s, j) => html`<g key=${j}>${has(j) && html`<path d=${`M66 ${v < 2 ? 25 + at * 42 : 67}L128 ${25 + j * 42}`} className="bav4-ln bav4-on" />`}${Bx(130, 10 + j * 42, 120, 30, s, has(j))}</g>`)}
      ${Bx(130, 136, 186, 30, own ? 'Decides how to do it' : 'Boss decides how', own)}${own && html`<path d="M66 84L128 150" className="bav4-ln bav4-on" />`}
      <g className="bav4-mv" style=${{ transform: `translateY(${v < 2 ? at * 42 - 42 : 0}px)` }}><circle cx="40" cy="54" r="10" fill="var(--fig-k)" /><path d="M20 88C20 64 60 64 60 88Z" fill="var(--fig-k)" /></g>
      <text x="4" y="156" fontSize="14" className="bav4-mu">${v === 1 ? 'Week ' + wk : 'Control:'}</text></svg></div></div>
      <${Cap} en=${C[v][0]} ar=${C[v][1]} showAr=${ar} />
      <div className="fig-bar"><span>Our own example.</span><span className="grow"></span>${v === 1 && html`<button className="fig-btn" onClick=${() => setWk(wk % 3 + 1)}>Next week ›</button>`}</div></figure>`;
  }

  /* ── section 8: figure 11 of the book, the furniture company ── */
  function Bases({ ar }) {
    const [v, setV] = useState(0);
    const C = [
      [['V. Pr. Northern', 'Region'], [['Ass. V. Pr.', 'Production'], ['Ass. V. Pr.', 'Marketing'], ['Ass. V. Pr.', 'Finance']], '<b>Function:</b> grouping jobs involving the same or similar activities. The most common base of all.', 'الـ <b>function</b>: نجمّع الوظايف اللي أنشطتها واحدة أو شبه بعض. وده أكتر أساس منتشر.'],
      [['Production', 'Manager'], ['Chairs', 'Beds', ['Kitchen', 'tables']], '<b>Product:</b> grouping activities around products or product groups.', 'الـ <b>product</b>: نجمّع الأنشطة حوالين المنتجات أو مجموعات المنتجات.'],
      [['Sales', 'Manager'], [['Educational', 'sales'], ['Residential', 'sales'], ['Office', 'sales']], '<b>Customer:</b> grouping activities to respond to and interact with specific customers or customer groups.', 'الـ <b>customer</b>: نجمّع الأنشطة عشان نتعامل مع عملاء معينين أو مجموعات عملاء.'],
      ['President', [['V. Pr.', 'Western'], ['V. Pr.', 'Eastern'], ['V. Pr.', 'Northern']], '<b>Location:</b> grouping jobs on the basis of defined geographic sites or areas.', 'الـ <b>location</b>: نجمّع الوظايف حسب أماكن أو مناطق جغرافية محددة.']];
    const c = C[v];
    return html`<figure className="fig"><div className="fig-stage"><div className="bav4-w"><${Tabs} L=${['Function', 'Product', 'Customer', 'Location']} v=${v} set=${setV} />
      <svg className="bav4-svg" viewBox="0 0 320 142" role="img" aria-label="A box on top and three boxes under it for the chosen base">
      <path d="M160 52V68M54 84V68H266V84M160 68V84" className="bav4-ln bav4-on" />${Bx(90, 8, 140, 44, c[0], 0)}${c[1].map((d, j) => html`<g key=${v + '-' + j}>${Bx(4 + j * 106, 84, 100, 48, d, 1)}</g>`)}</svg></div></div>
      <${Cap} en=${c[2]} ar=${c[3]} showAr=${ar} /></figure>`;
  }

  /* ── section 9: the Graicunas formula with a slider ── */
  function Graicunas({ ar }) {
    const [n, setN] = useState(3), p = Math.pow(2, n), I = n * (p / 2 + n - 1), src = n === 2 || n === 3 ? "the book's own number" : 'our own number';
    const X = j => n === 1 ? 160 : 30 + j * 260 / (n - 1), pairs = [];
    for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) pairs.push([a, b]);
    return html`<figure className="fig"><div className="fig-stage"><div className="bav4-w" dir="ltr"><svg className="bav4-svg" viewBox="0 0 320 178" role="img" aria-label=${'A manager with ' + n + ' subordinates'}>
      ${Array.from({ length: n }, (_, j) => html`<path key=${j} d=${`M160 36L${X(j)} 92`} className="bav4-ln bav4-on" />`)}
      ${pairs.map(([a, b]) => html`<path key=${a + '-' + b} d=${`M${X(a)} 120Q${(X(a) + X(b)) / 2} ${120 + (b - a) * 60 / Math.max(1, n - 1) + 14} ${X(b)} 120`} className="bav4-ln" strokeDasharray="5 4" />`)}
      ${Bx(110, 6, 100, 30, 'Manager', 0)}${Array.from({ length: n }, (_, j) => html`<g key=${j}><circle cx=${X(j)} cy="106" r="15" className="bav4-bx bav4-on" /><text x=${X(j)} y="111" textAnchor="middle" fontSize="14" fontWeight="700">${j + 1}</text></g>`)}
      </svg>
      <p className="bav4-eq">I = N (2<sup>N</sup> / 2 + N − 1)<br/>${n} (${p} / 2 + ${n} − 1) = ${n} × ${p / 2 + n - 1} = <b>${I}</b></p>
      <label className="bav4-rg"><span>Subordinates (N)</span><b>${n}</b><input type="range" min="1" max="6" step="1" value=${n} onInput=${e => setN(+e.target.value)} onChange=${() => {}} aria-label="Number of subordinates" /></label></div></div>
      <${Cap} en=${`<b>${n}</b> subordinate${n > 1 ? 's' : ''}: <b>${I}</b> interaction${I > 1 ? 's' : ''} (${src}). Solid lines are <b>direct</b>, dashed are <b>cross</b>. <b>Group</b> interactions are counted too, but not drawn.`}
        ar=${`التفاعلات هنا <b>${I}</b>. الخط المتصل <b>direct</b>، والمتقطع <b>cross</b>. والـ <b>group</b> محسوبة بس مش مرسومة. زوّد N وشوف الرقم بيجري إزاي.`} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => setN(3)}>↻ Reset</button></div></figure>`;
  }

  /* ── section 9: the same 16 workers with a narrow, a wider and a very wide span (our own numbers) ── */
  function Span({ ar }) {
    const [v, setV] = useState(0), S = [2, 4, 16][v], L = [16]; while (L[0] > 1) L.unshift(L[0] / S);
    const m = L.slice(0, -1).reduce((a, b) => a + b, 0), gap = 150 / (L.length - 1), y = j => 14 + j * gap, x = (k, c) => (k + 0.5) * 312 / c + 4;
    const C = [['Span 2 is <b>narrow</b>: many levels and many managers. The chart is <b>tall</b> (vertical).', 'النطاق هنا <b>ضيق</b>: مستويات كتير ومديرين كتير، يبقى الـ chart <b>tall</b>.'], ['Span 4 is wider: fewer levels, so the chart gets flatter.', 'النطاق وسع شوية: المستويات قلّت، والـ chart بقى أقرب للـ flat.'], ['Span 16 is very <b>wide</b>: one manager supervises everyone. The chart is <b>flat</b> (horizontal).', 'النطاق <b>واسع</b> جدًا: مدير واحد مشرف على الكل، يبقى الـ chart <b>flat</b>.']][v];
    return html`<figure className="fig"><div className="fig-stage"><div className="bav4-w"><${Tabs} L=${['Span 2', 'Span 4', 'Span 16']} v=${v} set=${setV} />
      <svg className="bav4-svg" viewBox="0 0 320 202" role="img" aria-label=${L.length + ' levels and ' + m + ' managers for 16 workers'}>
      ${L.slice(1).map((c, j) => Array.from({ length: c }, (_, k) => html`<path key=${j + '-' + k} d=${`M${x(Math.floor(k / S), L[j])} ${y(j)}L${x(k, c)} ${y(j + 1)}`} className="bav4-ln" style=${{ strokeWidth: 1.2 }} />`))}
      ${L.map((c, j) => Array.from({ length: c }, (_, k) => html`<circle key=${j + '-' + k} cx=${x(k, c)} cy=${y(j)} r=${j === L.length - 1 ? 7 : 9} className=${'bav4-bx' + on(j < L.length - 1)} />`))}
      <text x="160" y="195" textAnchor="middle" fontSize="15" className="bav4-k">${L.length} levels, ${m} manager${m > 1 ? 's' : ''}, 16 workers</text></svg></div></div>
      <${Cap} en=${C[0] + ' (Our own numbers.)'} ar=${C[1] + ' الأرقام من عندنا.'} showAr=${ar} /></figure>`;
  }

  /* ── section 10: four factors push the organization along one line ── */
  const FAC = [
    ['External environment', 'Complex, uncertain', 'Simple, stable'],
    ['History of the firm', 'Was decentralized', 'Was centralized'],
    ['Nature of the decisions', 'Cheap, low risk', 'Costly, risky'],
    ['Abilities of lower-level managers', 'Good decisions', 'Poor decisions']];
  function Central({ ar }) {
    const [p, setP] = useState([0, 0, 1, 1]), s = p.reduce((a, b) => a + b, 0), X = 40 + s * 60;
    return html`<figure className="fig"><div className="fig-stage"><div className="bav4-w" dir="ltr"><svg className="bav4-svg" viewBox="0 0 320 88" role="img" aria-label="A line from decentralization to centralization with a marker">
      <text x="4" y="18" fontSize="15" className="bav4-k">Decentralization</text><text x="316" y="18" textAnchor="end" fontSize="15" className="bav4-k">Centralization</text>
      <path d="M12 52H308" className="bav4-ln bav4-on" />${Head(9, 52, 90, 1)}${Head(311, 52, -90, 1)}
      <g className="bav4-mv" style=${{ transform: `translateX(${X}px)` }}><circle cx="0" cy="52" r="11" fill="var(--fig-k)" stroke="var(--paper)" strokeWidth="3" /></g>
      <text x="4" y="84" fontSize="14" className="bav4-mu">authority goes down</text><text x="316" y="84" textAnchor="end" fontSize="14" className="bav4-mu">stays at the top</text></svg>
      <div className="bav4-ct" style=${{ marginTop: "8px" }}>${FAC.map((f, j) => html`<div key=${j}><b>${f[0]}</b><span>${[0, 1].map(k => html`<button key=${k} aria-pressed=${String(p[j] === k)} onClick=${() => setP(p.map((x, q) => q === j ? k : x))}>${f[k + 1]}</button>`)}</span></div>`)}</div></div></div>
      <${Cap} en="Choose a state for each of the <b>four factors</b> and watch the position move. Equal weights are our simplification: the book gives only the directions."
        ar="اختار حالة لكل عامل من <b>الأربعة</b> وشوف المنظمة بتتحرك على الخط. إحنا مدّينهم نفس الوزن للتبسيط، والكتاب قال الاتجاه بس." showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => setP([0, 0, 1, 1])}>↻ Reset</button></div></figure>`;
  }

  /* ── section 11: pooled, sequential, reciprocal ── */
  function Depend({ ar }) {
    const steps = [
      { en: '<b>1. Pooled:</b> units operate with little interaction; their output is simply pooled. Our example: two branches of one shop.', ar: 'الأول <b>pooled</b>: كل وحدة شغالة لوحدها تقريبًا، والناتج بيتجمع. مثال من عندنا: فرعين لمحل واحد.' },
      { en: '<b>2. Sequential:</b> the output of one unit becomes the input of another. Our example: cutting, then sewing.', ar: 'التاني <b>sequential</b>: ناتج قسم بيدخل للي بعده. مثال من عندنا: القص وبعده الخياطة.' },
      { en: '<b>3. Reciprocal:</b> activities flow both ways between units. Our example: designers and testers.', ar: 'التالت <b>reciprocal</b>: الشغل رايح جاي بين الوحدتين. مثال من عندنا: المصممين والـ testers.' },
      { en: '<b>The greater the interdependence, the more coordination is required.</b>', ar: 'القاعدة: <b>كل ما الاعتماد بين الأقسام يزيد، كل ما نحتاج تنسيق أكتر.</b>' }
    ];
    const [i, ctl] = useSteps(steps.length, 3800);
    return html`<figure className="fig"><div className="fig-stage"><svg className="bav4-svg" viewBox="0 0 320 264" role="img" aria-label="Pooled: two branches feed one total. Sequential: cutting feeds sewing. Reciprocal: designers and testers exchange work.">
      <text x="4" y="16" fontSize="15" className=${i === 0 ? 'bav4-k' : ''}>1. Pooled</text>${Bx(4, 24, 84, 30, 'Branch 1', i === 0)}${Bx(108, 24, 84, 30, 'Branch 2', i === 0)}${Bx(228, 24, 88, 30, 'Total sales', 0)}
      <path d="M46 54V68H272V58M150 54V68" className=${'bav4-ln' + on(i === 0)} />${Head(272, 56, 180, i === 0)}
      <g className=${pop(i >= 1)}><text x="4" y="104" fontSize="15" className=${i === 1 ? 'bav4-k' : ''}>2. Sequential</text>${Bx(30, 112, 90, 32, 'Cutting', i === 1)}${Bx(200, 112, 90, 32, 'Sewing', i === 1)}<path d="M120 128H196" className=${'bav4-ln' + on(i === 1)} />${Head(198, 128, -90, i === 1)}</g>
      <g className=${pop(i >= 2)}><text x="4" y="180" fontSize="15" className=${i === 2 ? 'bav4-k' : ''}>3. Reciprocal</text>${Bx(30, 188, 90, 38, 'Designers', i === 2)}${Bx(200, 188, 90, 38, 'Testers', i === 2)}<path d="M120 199H196M124 215H200" className=${'bav4-ln' + on(i === 2)} />${Head(198, 199, -90, i === 2)}${Head(122, 215, 90, i === 2)}</g>
      <g className=${pop(i >= 3)}><text x="160" y="254" textAnchor="middle" fontSize="15" className="bav4-ok">more dependence, more coordination</text></g></svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'ba-org-steps': Steps, 'ba-formal': Formal, 'ba-chart-map': Chart, 'ba-six-elements': Six, 'ba-job-mix': JobMix, 'ba-dept-bases': Bases, 'ba-graicunas': Graicunas, 'ba-span': Span, 'ba-centralize': Central, 'ba-interdepend': Depend });
})();

/* ── part L5 ── */
/* ── part L5 ── */
// Business Administration visuals, Lecture 5 (The Staffing Process): the five joined circles (figure 12), what comes before recruiting (figure 13), description vs specification,
// external vs internal recruiting, the six selection tools, training and development, three appraisals of one employee, pay level and pay structure, mediator and arbitrator.
// Everything comes from the lecture's notes; our own examples and numbers say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop } = window.FIGKIT;
  const CSS = `
.bav5-svg{ display:block; width:100%; height:auto; max-width:460px !important; margin:0 auto; }
.bav5-svg text{ fill:var(--ink); font-family:var(--body); }
.bav5-svg text.bav5-mu{ fill:var(--graphite); } .bav5-svg text.bav5-k{ fill:var(--fig-k); font-weight:700; } .bav5-svg text.bav5-r{ fill:var(--pen); font-weight:700; } .bav5-svg text.bav5-ok{ fill:var(--ok); font-weight:700; }
.bav5-bx{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.5; transition:fill .4s, stroke .4s; }
.bav5-bx.bav5-on{ fill:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); stroke:var(--fig-k); stroke-width:2.6; }
.bav5-ln{ fill:none; stroke:var(--graphite); stroke-width:2; transition:stroke .4s; } .bav5-ln.bav5-on{ stroke:var(--fig-k); stroke-width:3.4; }
.bav5-ps{ fill:var(--graphite); transition:fill .4s, opacity .4s; } .bav5-ps.bav5-on{ fill:var(--fig-k); } .bav5-ps.bav5-r{ fill:var(--pen); }
.bav5-w{ max-width:460px; margin:0 auto; color:var(--ink); }
.bav5-dim{ margin:6px 0 0; text-align:center; font-weight:700; font-size:.95rem; line-height:1.3; color:var(--fig-k); }
.bav5-two{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:8px; margin-top:6px; }
.bav5-two > div{ border:1.5px solid var(--fig-k); border-radius:8px; background:var(--paper); padding:7px 8px; font-size:.86rem; line-height:1.35; text-align:center; min-height:76px; }
.bav5-two b{ display:block; color:var(--fig-k); }
.bav5-tabs{ display:grid; grid-template-columns:repeat(var(--n,3), minmax(0,1fr)); gap:6px; margin-bottom:8px; }
.bav5-tabs button{ font:700 .84rem/1.2 var(--body); min-height:40px; padding:5px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.bav5-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.bav5-ad{ border:1.5px solid var(--graphite); border-radius:9px; background:var(--paper); padding:8px 9px; display:grid; gap:5px; }
.bav5-ad > p{ margin:0 0 2px; font-weight:700; text-align:center; font-size:.95rem; }
.bav5-ad > div{ display:grid; grid-template-columns:minmax(0,1fr) 92px; gap:8px; align-items:center; border:1.5px solid var(--line); border-radius:7px; padding:3px 8px; font-size:.86rem; line-height:1.3; transition:opacity .3s, border-color .3s, background .3s; }
.bav5-ad > div.bav5-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 15%, var(--paper)); }
.bav5-ad > div.bav5-off{ opacity:.45; }
.bav5-ad > div b{ text-align:right; font-size:.8rem; color:var(--fig-k); }
.bav5-ppl{ display:grid; grid-template-columns:repeat(10, minmax(0,1fr)); gap:3px; }
.bav5-ppl svg{ width:100% !important; height:auto !important; margin:0 !important; display:block; transition:opacity .5s; }
.bav5-sum{ margin:6px 0 8px; text-align:center; font-weight:700; font-size:.92rem; line-height:1.35; }
.bav5-ls{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:4px; }
.bav5-ls > div{ display:grid; grid-template-columns:24px minmax(0,1fr); gap:6px; align-items:center; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:4px 6px; font-size:.87rem; line-height:1.3; transition:border-color .4s, background .4s; }
.bav5-ls > div.bav5-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 17%, var(--paper)); font-weight:700; }
.bav5-ls i{ font:800 .8rem/22px var(--body); width:22px; height:22px; border-radius:50%; text-align:center; background:var(--fig-s); color:#fff; }
.bav5-out{ border:2px solid var(--graphite); border-radius:12px; padding:8px; background:var(--paper); display:grid; gap:7px; transition:border-color .4s; }
.bav5-out.bav5-on, .bav5-in.bav5-on{ border-color:var(--fig-k); }
.bav5-in{ border:2px dashed var(--graphite); border-radius:10px; padding:7px; display:grid; gap:6px; transition:border-color .4s; }
.bav5-out p{ margin:0; font-size:.86rem; line-height:1.3; text-align:center; } .bav5-out p b{ font-size:.97rem; }
.bav5-ch{ border:1.5px solid var(--line); border-radius:7px; padding:6px 8px; text-align:center; font-weight:600; font-size:.87rem; line-height:1.25; background:var(--paper-2); }
.bav5-ch.bav5-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); }
.bav5-card{ border:1.5px solid var(--fig-k); border-radius:9px; background:var(--paper); padding:7px 10px; margin-top:6px; font-size:.88rem; line-height:1.4; }
.bav5-card b.bav5-t{ display:block; font-size:.98rem; color:var(--fig-k); }
@media (prefers-reduced-motion: reduce){ .bav5-svg *, .bav5-ppl svg, .bav5-ls > div, .bav5-ad > div{ transition:none; } }
`;
  if (!document.getElementById('bav5-css')) { const s = document.createElement('style'); s.id = 'bav5-css'; s.textContent = CSS; document.head.appendChild(s); }
  const on = (c, x) => c + (x ? ' bav5-on' : '');
  const Head = (x, y, r, o) => html`<path d="M-5 -8 L0 0 L5 -8" transform=${`translate(${x} ${y}) rotate(${r})`} className=${on('bav5-ln', o)} strokeLinejoin="round" />`;
  const Txt = (x, y, l, z = 14.5) => l.map((s, j) => html`<text key=${j} x=${x} y=${y + (j - (l.length - 1) / 2) * 17 + 5} textAnchor="middle" fontSize=${z} fontWeight="600">${s}</text>`);
  // a small person: head and shoulders, feet at y
  const Man = (x, y, c, key) => html`<g key=${key} className=${'bav5-ps ' + (c || '')} transform=${`translate(${x} ${y})`}><circle cx="0" cy="-19" r="5.5" /><path d="M-9 0c0-15 18-15 18 0z" /></g>`;

  /* ── section 1: figure (12), five circles, every one joined to all the others ── */
  const CIR = [[165, 52, ['Recruitment', '& selection']], [279, 137, ['Training &', 'development']], [238, 252, ['Performance', 'appraisal &', 'feedback']], [92, 252, ['Pay &', 'benefits']], [51, 137, ['Labor', 'relations']]];
  function Web({ ar }) {
    const steps = [
      { en: 'The <b>five components</b> of the HRM system, clockwise in the book\'s order.', ar: 'المكونات <b>الخمسة</b> لنظام الـ HRM. اقراهم مع عقارب الساعة من فوق، بترتيب الكتاب.' },
      { en: 'Lines join <b>every</b> circle to all the others: <b>each component influences the others, and all five must fit together</b>.', ar: 'كل دايرة متوصلة <b>بكل</b> الباقي: كل مكوّن بيأثر في غيره، ولازم الخمسة يركبوا على بعض.', all: 1 },
      { en: 'Appraisal and training: appraisal shows <b>who is a candidate for training</b>, and in what areas.', ar: 'تقييم الأداء والتدريب: التقييم بيبيّن <b>مين محتاج تدريب</b> وفي إيه.', p: [1, 2] },
      { en: 'Appraisal and pay: appraisal gives the information for <b>pay raises and bonuses</b>.', ar: 'تقييم الأداء والمرتبات: التقييم بنبني عليه <b>الزيادات والمكافآت</b>.', p: [2, 3] },
      { en: 'Pay and recruitment: <b>low wages</b> may undermine the ability to recruit and select high performers.', ar: 'المرتبات والتعيين: المرتبات <b>القليلة</b> ممكن تصعّب إنك تجيب الشاطرين.', p: [0, 3] },
      { en: 'Recruitment and training: people recruited <b>externally</b> may need <b>more training</b>.', ar: 'التعيين والتدريب: اللي جاي <b>من برّه</b> ممكن يحتاج <b>تدريب أكتر</b>.', p: [0, 1] },
      { en: 'Labor relations and pay: <b>wages</b> are one of the issues in collective bargaining.', ar: 'علاقات العمل والمرتبات: <b>الأجور</b> من المواضيع اللي النقابة بتتفاوض عليها.', p: [3, 4] }
    ];
    const [i, ctl] = useSteps(steps.length, 3600), s = steps[i], L = [];
    for (let a = 0; a < 5; a++) for (let b = a + 1; b < 5; b++) L.push([a, b]);
    const hit = (a, b) => s.p && s.p[0] === a && s.p[1] === b;
    return html`<figure className="fig"><div className="fig-stage"><svg className="bav5-svg" viewBox="0 0 330 304" role="img" aria-label="Five circles, each one joined by a line to all the others: recruitment and selection, training and development, performance appraisal and feedback, pay and benefits, labor relations">
      <g className=${pop(i >= 1)}>${L.map(([a, b]) => html`<path key=${a + '-' + b} d=${`M${CIR[a][0]} ${CIR[a][1]}L${CIR[b][0]} ${CIR[b][1]}`} className=${on('bav5-ln', s.all || hit(a, b))} opacity=${s.p && !hit(a, b) ? .35 : 1} />`)}</g>
      ${CIR.map(([x, y, l], j) => html`<g key=${j}><circle cx=${x} cy=${y} r="50" className=${on('bav5-bx', s.p && s.p.includes(j))} />${Txt(x, y, l, 14.2)}</g>`)}</svg></div>
      <${Cap} en=${s.en} ar=${s.ar} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 2: figure (13), what must be done before recruiting and selecting ── */
  function Before({ ar }) {
    const steps = [
      { en: '<b>Human resources planning:</b> forecast the current and future human resources needs.', ar: 'أول حاجة <b>human resources planning</b>: نتوقع احتياجنا من الموظفين دلوقتي وبعدين.' },
      { en: '<b>Demand forecasts:</b> the qualifications and numbers of employees the organization will need, given its goals and strategies.', ar: 'الـ <b>demand forecasts</b>: محتاجين مين وكام واحد، حسب الأهداف والاستراتيجيات.' },
      { en: '<b>Supply forecasts:</b> the availability and qualifications of current employees, and the supply of qualified workers in the external labor market.', ar: 'الـ <b>supply forecasts</b>: المتاح عندنا من الموظفين الحاليين، والمتاح من المؤهلين في سوق العمل برّه.' },
      { en: '<b>Job analysis</b> is the second activity, done <b>for each job</b>.', ar: 'تاني حاجة <b>job analysis</b>، وبيتعمل <b>لكل وظيفة</b>.' },
      { en: '<b>Job description:</b> tasks, duties, and responsibilities.', ar: 'الـ <b>job description</b>: المهام والواجبات والمسؤوليات، يعني عن الشغلانة.' },
      { en: '<b>Job specification:</b> knowledge, skills, and abilities.', ar: 'الـ <b>job specification</b>: المعرفة والمهارات والقدرات، يعني عن الشخص.' },
      { en: 'Arrows from <b>both</b> activities point to one box: <b>Determine Recruitment and Selection Needs</b>.', ar: 'من <b>الاتنين</b> طالع سهم على مربع واحد: تحديد احتياجات التعيين والاختيار.' },
      { en: '<b>At this point</b>, recruitment and selection can begin. (The book\'s figure has only the three main boxes; the rest is from its text.)', ar: 'دلوقتي بس يبدأ الـ recruitment وبعده الـ selection. (الرسمة في الكتاب فيها التلات مربعات الأساسية بس، والباقي من الكلام المكتوب.)' }
    ];
    const [i, ctl] = useSteps(steps.length, 3400);
    const bx = (k, x, y, w, h, l, o) => html`<g key=${k} className=${pop(i >= k)}><rect x=${x} y=${y} width=${w} height=${h} rx="7" className=${on('bav5-bx', o)} />${Txt(x + w / 2, y + h / 2, l, 14.2)}</g>`;
    return html`<figure className="fig"><div className="fig-stage"><svg className="bav5-svg" viewBox="0 0 330 304" role="img" aria-label="Human resources planning and job analysis both point to: determine recruitment and selection needs; then recruitment and selection begin">
      ${bx(0, 4, 4, 156, 46, ['Human Resources', 'Planning'], i === 0 || i === 6)}${bx(1, 14, 56, 136, 28, ['Demand forecasts'], i === 1)}${bx(2, 14, 89, 136, 28, ['Supply forecasts'], i === 2)}
      ${bx(3, 170, 4, 156, 46, ['Job Analysis'], i === 3 || i === 6)}${bx(4, 180, 56, 136, 28, ['Job description'], i === 4)}${bx(5, 180, 89, 136, 28, ['Job specification'], i === 5)}
      <g className=${pop(i >= 6)}><path d="M82 121L118 157M248 121L212 157" className=${on('bav5-ln', i === 6)} />${Head(119, 158, -45, i === 6)}${Head(211, 158, 45, i === 6)}</g>
      ${bx(6, 45, 162, 240, 50, ['Determine Recruitment', 'and Selection Needs'], i === 6)}
      <g className=${pop(i >= 7)}><path d="M88 214V244M140 270H186" className="bav5-ln bav5-on" />${Head(88, 246, 0, 1)}${Head(188, 270, -90, 1)}</g>
      ${bx(7, 26, 250, 112, 44, ['Recruitment', '(the pool)'], 1)}${bx(7, 192, 250, 112, 44, ['Selection', '(the choice)'], 1)}</svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 3: one job, two lists (our own example) ── */
  const AD = [['Deliver the packages to the customers', 0, 'Task'], ['Know the streets of the city', 1, 'Knowledge'], ['Drive a car well', 1, 'Skill'], ['Load the car every morning', 0, 'Duty'], ['Be able to lift heavy packages', 1, 'Ability'], ['Keep the car and the packages safe', 0, 'Responsibility']];
  function JobAd({ ar }) {
    const [v, setV] = useState(0);
    const C = [
      ['Our own example: one job, a package driver. Read the six lines, decide what each one is, then press a button.', 'مثال من عندنا: وظيفة واحدة، سواق توصيل طرود. اقرا الست سطور وفكّر كل سطر تبع إيه، وبعدين اضغط على زرار.'],
      ['<b>Job description:</b> the tasks, duties, and responsibilities that make up the job. It is about <b>the job</b>.', 'الـ <b>job description</b>: المهام والواجبات والمسؤوليات. يعني بيوصف <b>الشغلانة</b> نفسها.'],
      ['<b>Job specification:</b> the knowledge, skills, and abilities needed to perform the job. It is about <b>the person</b>.', 'الـ <b>job specification</b>: المعرفة والمهارات والقدرات المطلوبة. يعني بيوصف <b>الشخص</b> اللي ينفع.']][v];
    return html`<figure className="fig"><div className="fig-stage"><div className="bav5-w" dir="ltr"><div className="bav5-tabs" style=${{ '--n': 2 }} role="group" aria-label="The two parts of a job analysis">${['Job description', 'Job specification'].map((x, j) => html`<button key=${j} aria-pressed=${String(v === j + 1)} onClick=${() => setV(v === j + 1 ? 0 : j + 1)}>${x}</button>`)}</div>
      <div className="bav5-ad"><p>Job: package driver</p>${AD.map((r, j) => { const o = v === r[1] + 1; return html`<div key=${j} className=${v ? (o ? 'bav5-on' : 'bav5-off') : ''}><span>${r[0]}</span><b>${o ? r[2] : ''}</b></div>`; })}</div></div></div>
      <${Cap} en=${C[0]} ar=${C[1]} showAr=${ar} /></figure>`;
  }

  /* ── section 5: external and internal recruiting, the six points ── */
  function ExtInt({ ar }) {
    const D = [
      ['Source', 'People who have not worked for the organization previously', 'Existing employees: lateral moves or promotions', 'المصدر: ناس مشتغلتش في المؤسسة قبل كده، قصاد الموظفين الحاليين بنقلة جانبية أو ترقية.'],
      ['Applicant pool', 'Potentially large', 'Limited', 'عدد المتقدمين: ممكن يبقى كبير، قصاد عدد محدود.'],
      ['Cost and time', 'Relatively high costs', 'Normally less time-consuming and less expensive', 'التكلفة والوقت: تكلفة عالية نسبيًا، قصاد وقت وفلوس أقل في العادي.'],
      ['Knowledge of the organization', 'Lacking; may need more training', 'Already familiar with goals, structure, culture, rules, and norms', 'معرفة المؤسسة: مش عارفها وممكن يحتاج تدريب أكتر، قصاد واحد عارف الأهداف والهيكل والثقافة والقواعد.'],
      ['What managers know about the candidate', 'Uncertainty about future performance', 'Considerable information: skills, abilities, actual behavior', 'المدير عارف إيه عن المرشح: مش متأكد من أداؤه، قصاد معلومات كتير عن مهاراته وسلوكه الفعلي.'],
      ['Ideas', 'Fresh approach, latest technology', "Tend to be set in the organization's ways", 'الأفكار: تفكير جديد وآخر تكنولوجيا، قصاد ناس متعودة على طريقة المؤسسة.']];
    const steps = [{ en: 'One open position (dashed). From <b>outside</b>, or from <b>inside</b>: a <b>lateral move</b> (same level) or a <b>promotion</b> (up).', ar: 'فيه وظيفة فاضية (المتقطعة). نملاها من <b>برّه</b>، أو من <b>جوه</b>: يا نقلة جانبية في نفس المستوى، يا ترقية لفوق.' }, ...D.map((d, j) => ({ en: `Point ${j + 1} of 6: <b>${d[0]}</b>.`, ar: d[3] }))];
    const [i, ctl] = useSteps(7, 3600), d = i ? D[i - 1] : ['Who fills the open position?', 'Managers look outside the organization', 'Managers turn to existing employees'];
    const crowd = [[16, 60], [40, 60], [64, 60], [16, 96], [40, 96], [64, 96], [16, 132], [40, 132], [64, 132]];
    return html`<figure className="fig"><div className="fig-stage"><svg className="bav5-svg" viewBox="0 0 330 166" role="img" aria-label="A crowd outside a building with one arrow in, and inside it one arrow from the side and one arrow from the floor below, all to the open position">
      ${crowd.map((p, j) => Man(p[0], p[1], 'bav5-r', j))}
      <rect x="132" y="22" width="192" height="116" rx="5" className="bav5-bx" /><path d="M132 80H324" className="bav5-ln" />
      <circle cx="196" cy="46" r="6" fill="none" stroke="var(--ink)" strokeWidth="2" strokeDasharray="3 3" /><path d="M186 68c0-17 20-17 20 0z" fill="none" stroke="var(--ink)" strokeWidth="2" strokeDasharray="3 3" />
      ${Man(292, 70, 'bav5-on', 'a')}${Man(196, 130, 'bav5-on', 'b')}${Man(244, 130, '', 'c')}${Man(292, 130, '', 'd')}
      <path d="M84 62H174" stroke="var(--pen)" strokeWidth="3.4" fill="none" /><path d="M168 56l8 6-8 6" stroke="var(--pen)" strokeWidth="3.4" fill="none" strokeLinejoin="round" />
      <path d="M276 60H218M196 104V76" className="bav5-ln bav5-on" />${Head(216, 60, 90, 1)}${Head(196, 74, 180, 1)}
      <text x="248" y="50" textAnchor="middle" fontSize="14.5" className="bav5-k">lateral</text><text x="206" y="99" fontSize="14.5" className="bav5-k">promotion</text>
      <text x="42" y="158" textAnchor="middle" fontSize="15" className="bav5-r">Outside</text><text x="228" y="158" textAnchor="middle" fontSize="15" className="bav5-k">The organization</text></svg>
      <div className="bav5-w" dir="ltr"><p className="bav5-dim">${d[0]}</p><div className="bav5-two"><div style=${{ borderColor: 'var(--pen)' }}><b style=${{ color: 'var(--pen)' }}>External</b>${d[1]}</div><div><b>Internal</b>${d[2]}</div></div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 6: twenty applicants, six tools (the job and the numbers are ours) ── */
  const OUT = [0, 4, 9, 15, 2, 11, 17, 7, 19, 13, 5, 10, 1, 16, 8, 14, 3, 18, 12], LEFT = [20, 13, 9, 7, 4, 1, 1];
  function Tools({ ar }) {
    const TL = ['Background information', 'Interviews', 'Paper-and-pencil tests', 'Physical ability tests', 'Performance tests', 'References'];
    const steps = [
      { en: 'Twenty people want one job: firefighter (job and numbers are ours). Is each one <b>qualified</b>, and <b>likely to be a good performer</b>?', ar: 'عشرين واحد عايزين وظيفة واحدة: رجل إطفاء (الوظيفة والأرقام من عندنا). بنسأل عن كل واحد: هل هو <b>مؤهل</b>؟ وهل متوقع <b>يشتغل كويس</b>؟' },
      { en: '<b>Background information</b>, from job applications and resumes, screens out applicants lacking key qualifications.', ar: 'الـ <b>background information</b> من طلب التوظيف والـ resume: بنستبعد بيها اللي ناقصه مؤهل أساسي.' },
      { en: '<b>Interviews</b>, structured or unstructured. Virtually all organizations use them.', ar: 'المقابلات، structured أو unstructured. وتقريبًا كل المؤسسات بتعملها.' },
      { en: '<b>Paper-and-pencil tests:</b> ability tests and personality tests. Managers need sound evidence that they predict performance.', ar: 'الاختبارات الورقية: ability و personality. ولازم دليل قوي إنها بتتنبأ بالأداء.' },
      { en: '<b>Physical ability tests</b> measure physical strength and stamina.', ar: 'اختبارات القدرة البدنية بتقيس القوة والتحمل، والإطفاء من أمثلة الكتاب.' },
      { en: '<b>Performance tests</b> measure performance on <b>actual job tasks</b>.', ar: 'اختبارات الأداء: المتقدم بيعمل <b>مهمة حقيقية من الشغل</b>.' },
      { en: '<b>References</b> are often used <b>at the end</b>, to confirm a decision to hire. Every tool must be <b>reliable and valid</b>.', ar: 'الـ <b>references</b> غالبًا <b>في الآخر</b>، عشان نأكد قرار التعيين. وأي أداة لازم تبقى reliable و valid.' }
    ];
    const [i, ctl] = useSteps(7, 3600), gone = new Set(OUT.slice(0, 20 - LEFT[i]));
    return html`<figure className="fig"><div className="fig-stage"><div className="bav5-w" dir="ltr"><div className="bav5-ppl">${Array.from({ length: 20 }, (_, j) => html`<svg key=${j} viewBox="-11 -27 22 28" aria-hidden="true" style=${{ opacity: gone.has(j) ? .16 : 1 }}>${Man(0, 0, i > 0 && !gone.has(j) ? 'bav5-on' : '')}</svg>`)}</div>
      <p className="bav5-sum">${i === 6 ? 'Decision confirmed: 1 hired' : LEFT[i] + (LEFT[i] === 1 ? ' applicant chosen' : ' applicants left')}</p>
      <div className="bav5-ls">${TL.map((x, j) => html`<div key=${j} className=${i === j + 1 ? 'bav5-on' : ''}><i>${j + 1}</i><span>${x}</span></div>`)}</div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 8: the types of training sit inside the types of development ── */
  function TrainDev({ ar }) {
    const steps = [
      { en: 'First a <b>needs assessment</b>: which employees need training or development, and what type of skills or knowledge.', ar: 'الأول <b>needs assessment</b>: مين محتاج تدريب أو تطوير، ومحتاج أنهي مهارات أو معرفة.' },
      { en: '<b>Training</b> teaches members how to perform their <b>current jobs</b>. Used more at <b>lower levels</b>.', ar: 'الـ <b>training</b> بيعلّم الناس <b>شغلهم الحالي</b>، وبيتستخدم أكتر في المستويات الأقل.' },
      { en: '<b>Classroom instruction:</b> in a classroom setting, within the organization or outside it.', ar: 'النوع الأول <b>classroom instruction</b>: في فصل، جوه المؤسسة أو برّه.' },
      { en: '<b>On-the-job training:</b> learning occurs in the work setting, as employees perform their job tasks.', ar: 'النوع التاني <b>on-the-job</b>: بتتعلم وإنت بتشتغل، في مكان الشغل نفسه.' },
      { en: '<b>Development</b> prepares for <b>new responsibilities and challenges</b>. More for <b>professionals and managers</b>. It can use both kinds of training.', ar: 'الـ <b>development</b> بيجهّزك <b>لمسؤوليات جديدة</b>، وأكتر مع المتخصصين والمديرين. وممكن يستخدم نوعين التدريب دول.' },
      { en: 'It often adds <b>varied work experiences</b>: some in line positions and some in staff positions, to see the big picture.', ar: 'وبيزوّد <b>varied work experiences</b>: شوية في الـ line وشوية في الـ staff، عشان تشوف الصورة الكبيرة.' },
      { en: 'And <b>formal education</b>: many large corporations reimburse tuition expenses for college courses and advanced degrees.', ar: 'وكمان <b>formal education</b>: شركات كبيرة كتير بترجّع مصاريف الكورسات والدراسات العليا.' }
    ];
    const [i, ctl] = useSteps(7, 3600), ch = (k, x) => html`<div className=${on('bav5-ch', i === k) + ' ' + pop(i >= k)}>${x}</div>`;
    return html`<figure className="fig"><div className="fig-stage"><div className="bav5-w" dir="ltr" style=${{ display: 'grid', gap: '6px' }}>
      <div className=${on('bav5-ch', i === 0)}>Needs assessment</div><div aria-hidden="true" style=${{ textAlign: 'center', lineHeight: 1 }}>↓</div>
      <div className=${on('bav5-out', i >= 4)}><p><b>Development</b><br/>for new responsibilities</p>
        <div className=${on('bav5-in', i >= 1 && i <= 3)}><p><b>Training</b><br/>for the current job</p>${ch(2, 'Classroom instruction')}${ch(3, 'On-the-job training')}</div>
        ${ch(5, '+ Varied work experiences')}${ch(6, '+ Formal education')}</div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 9: the same car seller, three appraisals (the seller is ours) ── */
  function Appraise({ ar }) {
    const [k, setK] = useState(0);
    const R = [
      ['Trait', 'What workers are like', 'Personal characteristics relevant to job performance: skills, abilities, or personality.', '"He is patient and friendly."', 'Based on perceptions: subjective', 'النوع الـ <b>trait</b>: الموظف <b>شخصيته ومهاراته</b> إيه. والمثال "صبور وودود" ده رأي المدير، يعني subjective.'],
      ['Behavior', 'What workers do', 'How workers perform their jobs: the actual actions and behaviors they exhibit.', '"He explains the car well to each customer."', 'Based on perceptions: subjective', 'النوع الـ <b>behavior</b>: الموظف <b>بيعمل إيه وإزاي</b>. وبيناسب الشغل اللي الطريقة فيه مهمة. والمثال ده برضه رأي المدير.'],
      ['Result', 'What workers accomplish', 'The results or the actual outcomes of work behaviors.', '"He sold 12 cars this month."', 'Based on facts and numbers: objective', 'النوع الـ <b>result</b>: الموظف <b>حقق إيه</b>. والمثال ده رقم، يعني objective، لأن النتايج عدّها أسهل.']], r = R[k];
    const c = j => k === j ? 'var(--fig-k)' : 'var(--graphite)', w = j => k === j ? 3.4 : 2;
    return html`<figure className="fig"><div className="fig-stage"><div className="bav5-w" dir="ltr"><div className="bav5-tabs" role="group" aria-label="Types of performance appraisal">${R.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x[0]}</button>`)}</div></div>
      <svg className="bav5-svg" viewBox="0 0 330 126" role="img" aria-label="An employee: his head for traits, his hands for behavior, and the sold cars for results">
        <circle cx="70" cy="32" r="19" fill=${k === 0 ? 'color-mix(in srgb, var(--fig-k) 30%, var(--paper))' : 'var(--paper)'} stroke=${c(0)} strokeWidth=${w(0)} /><path d="M61 36q9 8 18 0" fill="none" stroke=${c(0)} strokeWidth="2.4" strokeLinecap="round" /><circle cx="63" cy="28" r="2.2" fill=${c(0)} /><circle cx="77" cy="28" r="2.2" fill=${c(0)} />
        <path d="M44 118V80q0-22 26-22t26 22v38z" fill="var(--paper)" stroke="var(--graphite)" strokeWidth="2" />
        <path d="M92 74L128 62L150 74" fill="none" stroke=${c(1)} strokeWidth=${k === 1 ? 6 : 4} strokeLinecap="round" strokeLinejoin="round" /><path d="M150 50h24v34h-24z" fill=${k === 1 ? 'color-mix(in srgb, var(--fig-k) 30%, var(--paper))' : 'var(--paper)'} stroke=${c(1)} strokeWidth=${w(1)} /><path d="M155 60h14M155 67h14M155 74h9" stroke=${c(1)} strokeWidth="2" />
        ${[[206, 58], [266, 58], [206, 104], [266, 104]].map((p, j) => html`<g key=${j} transform=${`translate(${p[0]} ${p[1]})`}><path d="M0 0v-12l9-3 7-11h18l8 11 8 3v12z" fill=${k === 2 ? 'color-mix(in srgb, var(--fig-k) 30%, var(--paper))' : 'var(--paper)'} stroke=${c(2)} strokeWidth=${w(2)} strokeLinejoin="round" /><circle cx="12" cy="1" r="5.5" fill=${c(2)} /><circle cx="38" cy="1" r="5.5" fill=${c(2)} /></g>`)}</svg>
      <div className="bav5-w bav5-card" dir="ltr"><b className="bav5-t">${r[0]} appraisal: ${r[1].toLowerCase()}</b>${r[2]}<br/><i>${r[3]}</i><br/><b>${r[4]}</b></div></div>
      <${Cap} en="Our own example: one car seller, three ways to evaluate him. Tap each type." ar=${r[5] + ' (البياع مثال من عندنا.)'} showAr=${ar} /></figure>`;
  }

  /* ── section 11: pay level is a comparison with others, pay structure is inside ── */
  function Pay({ ar }) {
    const steps = [
      { en: '<b>Pay level:</b> how an organization\'s pay incentives compare, in general, to those of <b>other organizations in the same industry</b> employing similar kinds of workers.', ar: 'الـ <b>pay level</b>: مرتباتنا بشكل عام عاملة إزاي جنب <b>المؤسسات التانية في نفس المجال</b>.' },
      { en: '<b>Relatively high wages</b> help to recruit, select, and retain high performers, but they <b>raise costs</b>.', ar: 'المرتبات <b>العالية</b> بتساعد نجيب الشاطرين ونحافظ عليهم، بس <b>بتزوّد التكلفة</b>.' },
      { en: '<b>Relatively low wages</b> give a <b>cost advantage</b>, but may undermine the ability to select and recruit high performers and to motivate current employees.', ar: 'المرتبات <b>القليلة</b> بتوفّر، بس ممكن تصعّب إننا نجيب الشاطرين أو نحمّس اللي عندنا.' },
      { en: '<b>Pay structure</b> comes after the pay level: jobs <b>inside</b> the organization are clustered into categories.', ar: 'الـ <b>pay structure</b> بييجي بعده: بنقسم الوظايف <b>جوه</b> المؤسسة لفئات، حسب أهميتها والمهارات المطلوبة.' },
      { en: '<b>Pay ranges</b> are established for each category.', ar: 'كل فئة ليها <b>pay range</b>، يعني مدى من كام لكام.' },
      { en: '<b>Individual pay</b> within a category depends on factors such as performance, seniority, and skill levels.', ar: 'مرتب <b>الشخص</b> جوه الفئة بيتحدد حسب حاجات زي الأداء والأقدمية ومستوى المهارة.' }
    ];
    const [i, ctl] = useSteps(6, 3800), H = [62, 74, 0, 66, 70], our = [70, 112, 34][Math.min(i, 2)];
    return html`<figure className="fig"><div className="fig-stage"><svg className="bav5-svg" viewBox="0 0 330 200" role="img" aria-label=${i < 3 ? 'Bars that compare our pay with four other organizations in the same industry' : 'Three job categories inside the organization, each one with its pay range'}>
      ${i < 3 ? html`<g><text x="165" y="18" textAnchor="middle" fontSize="15" className="bav5-k">Pay level: us and the others</text><path d="M10 160H320" className="bav5-ln" />
        ${H.map((h, j) => { const v = j === 2 ? our : h, x = 20 + j * 60; return html`<g key=${j}><rect x=${x} y=${160 - v} width="46" height=${v} rx="3" fill=${j === 2 ? 'var(--fig-k)' : 'var(--graphite)'} opacity=${j === 2 ? 1 : .45} /><text x=${x + 23} y="180" textAnchor="middle" fontSize="15" className=${j === 2 ? 'bav5-k' : 'bav5-mu'}>${j === 2 ? 'Us' : 'Org ' + 'ABxCD'[j]}</text></g>`; })}
        ${i > 0 && html`<text x="163" y=${152 - our} textAnchor="middle" fontSize="15" className="bav5-k">${i === 1 ? 'high' : 'low'}</text>`}</g>`
      : html`<g><text x="165" y="18" textAnchor="middle" fontSize="15" className="bav5-k">Pay structure: inside us</text>
        ${['Category 1', 'Category 2', 'Category 3'].map((c, j) => { const y = 40 + j * 44, x = 186 - j * 44; return html`<g key=${j}><rect x="4" y=${y} width="86" height="32" rx="6" className=${on('bav5-bx', i === 3)} /><text x="47" y=${y + 21} textAnchor="middle" fontSize="14.5" fontWeight="600">${c}</text><path d=${`M96 ${y + 16}H322`} stroke="var(--line)" strokeWidth="1.5" /><g className=${pop(i >= 4)}><rect x=${x} y=${y + 5} width="100" height="22" rx="11" className=${on('bav5-bx', i >= 4)} /></g>${i === 5 && [22, 48, 80].slice(0, j === 1 ? 3 : 2).map((q, m) => html`<circle key=${m} cx=${x + q} cy=${y + 16} r="6" fill="var(--fig-k)" />`)}</g>`; })}
        <text x="98" y="190" fontSize="15" className="bav5-mu">lower pay</text><text x="322" y="190" textAnchor="end" fontSize="15" className="bav5-mu">higher pay</text></g>`}</svg></div>
      <${Cap} en=${steps[i].en + (i === 0 || i === 3 ? ' (The drawing is ours.)' : '')} ar=${steps[i].ar + (i === 0 || i === 3 ? ' (الرسمة من عندنا.)' : '')} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 12: before the contract a mediator, after it an arbitrator ── */
  function Bargain({ ar }) {
    const steps = [
      { en: 'Conflicts and disputes about working hours, wages, working conditions, and job security. Union members <b>sometimes go on strike</b> before negotiating.', ar: 'خلافات على ساعات الشغل والأجور والظروف والأمان الوظيفي. وأحيانًا العمال <b>بيعملوا إضراب</b> قبل التفاوض.' },
      { en: '<b>Collective bargaining:</b> negotiation between labor unions and managers to resolve them.', ar: 'الـ <b>collective bargaining</b>: النقابة والمديرين بيتفاوضوا عشان يحلّوا الخلافات دي.' },
      { en: 'A <b>mediator</b>, a neutral third party, <b>sometimes helps</b> the two sides reach an agreement.', ar: 'أحيانًا فيه طرف تالت محايد اسمه <b>mediator</b> بيساعدهم <b>يوصلوا لاتفاق</b>.' },
      { en: 'Once an agreement is reached, union leaders and managers <b>sign a contract</b>.', ar: 'لما يتفقوا، قيادات النقابة والمديرين <b>بيمضوا عقد</b>.' },
      { en: 'A conflict over the <b>interpretation of the contract</b>: a neutral third party, the <b>arbitrator</b>, is usually called in to resolve it.', ar: 'بعد العقد حصل خلاف على <b>تفسيره</b>: غالبًا بييجي طرف محايد اسمه <b>arbitrator</b> عشان يحلّه.' },
      { en: '<b>Grievance procedure:</b> a worker who thinks he was unjustly fired files a grievance, the union represents him, and he may get his job back if the arbitrator agrees.', ar: 'الـ <b>grievance procedure</b>: عامل شايف إنه اترفد ظلم بيقدّم شكوى والنقابة بتمثله، ولو الـ arbitrator وافقه ممكن يرجع شغله.' }
    ];
    const [i, ctl] = useSteps(6, 3800), third = i === 2 || i >= 4, X = [34, 82, 122, 165, 236, 290][i];
    return html`<figure className="fig"><div className="fig-stage"><svg className="bav5-svg" viewBox="0 0 330 206" role="img" aria-label="The union and the managers; a mediator helps before the contract is signed, an arbitrator resolves conflicts after it">
      ${[[26, 74], [50, 74], [38, 88]].map((p, j) => Man(p[0], p[1], 'bav5-on', 'u' + j))}<text x="38" y="110" textAnchor="middle" fontSize="15" className="bav5-k">Union</text>
      ${[[280, 88], [304, 88]].map((p, j) => Man(p[0], p[1], '', 'm' + j))}<text x="290" y="110" textAnchor="middle" fontSize="15" fontWeight="700">Managers</text>
      ${i === 0 && html`<g><path d="M70 74H250" stroke="var(--pen)" strokeWidth="3" strokeDasharray="8 6" /><text x="160" y="62" textAnchor="middle" fontSize="15" className="bav5-r">conflict</text></g>`}
      ${(i === 1 || i === 2) && html`<g><path d=${i === 2 ? "M74 78H140M182 78H248" : "M74 78H248"} className="bav5-ln bav5-on" />${Head(72, 78, 90, 1)}${Head(250, 78, -90, 1)}</g>`}${i === 1 && html`<text x="161" y="66" textAnchor="middle" fontSize="15" className="bav5-k">negotiation</text>`}
      ${i === 3 && html`<g><rect x="136" y="38" width="50" height="60" rx="4" className="bav5-bx bav5-on" /><path d="M145 52h32M145 61h32M145 70h22" className="bav5-ln" /><path d="M145 88c6-9 9 5 14-2s8 2 14-2" className="bav5-ln bav5-on" /></g>`}
      ${i >= 4 && html`<path d="M74 78H142M180 78H248" stroke="var(--pen)" strokeWidth="3" strokeDasharray="8 6" />`}
      ${third && html`<g>${Man(161, 82, '', 't')}<circle cx="161" cy="63" r="5.5" fill="var(--ok)" /><path d="M152 82c0-15 18-15 18 0z" fill="var(--ok)" /><text x="161" y="48" textAnchor="middle" fontSize="16" className="bav5-ok">${i === 2 ? 'Mediator' : 'Arbitrator'}</text></g>`}
      ${i === 5 && html`<text x="38" y="38" textAnchor="middle" fontSize="15" className="bav5-r">grievance</text>`}
      <path d="M10 154H318" className="bav5-ln" />${Head(320, 154, -90)}<path d="M165 138V170" className="bav5-ln bav5-on" />
      <circle cx=${X} cy="154" r="8" fill="var(--fig-k)" /><text x="165" y="132" textAnchor="middle" fontSize="15" className="bav5-k">contract signed</text>
      <text x="80" y="190" textAnchor="middle" fontSize="15" className="bav5-mu">before: mediator</text><text x="246" y="190" textAnchor="middle" fontSize="15" className="bav5-mu">after: arbitrator</text></svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'ba-hrm-web': Web, 'ba-before-recruiting': Before, 'ba-job-ad': JobAd, 'ba-ext-int': ExtInt, 'ba-six-tools': Tools, 'ba-train-dev': TrainDev, 'ba-appraisals': Appraise, 'ba-pay': Pay, 'ba-bargaining': Bargain });
})();

/* ── part L6 ── */
/* ── part L6 ── */
// Business Administration visuals, Lecture 6 (Leadership and Influencing Processes): which name owns the definition, the three leadership styles,
// the people/production grid, Maslow's pyramid, the expectancy chain, the communication process, barrier or skill, Herzberg's two scales, directions of formal communication.
// Every label and caption comes from the lecture's checked notes (slides + course book); examples that are ours say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop, calm } = window.FIGKIT;
  if (!document.getElementById('fba-accent')) { const s = document.createElement('style'); s.id = 'fba-accent'; s.textContent = '[data-fig^="ba-"]{ --fig-k: var(--k-ba); --fig-s: var(--s-ba); }'; document.head.appendChild(s); }
  const CSS = `
.bav6 .fig-btn[aria-pressed="true"]{ background:var(--fig-s); color:#fff; border-color:transparent; }
.bav6 .fig-btn:disabled{ opacity:.45; cursor:default; }
.bav6-svg{ display:block; width:100%; height:auto; margin:0 auto; max-width:440px !important; }
.bav6-svg text{ fill:var(--ink); font-family:var(--body); font-size:14.5px; }
.bav6-svg text.bav6-b{ font-weight:700; } .bav6-svg text.bav6-k{ fill:var(--fig-k); font-weight:700; } .bav6-svg text.bav6-r{ fill:var(--pen); font-weight:700; }
.bav6-svg .bav6-box{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.5; transition:stroke .3s, stroke-width .3s, fill .3s; }
.bav6-svg .bav6-box.bav6-on{ stroke:var(--fig-k); stroke-width:3; fill:color-mix(in srgb, var(--fig-k) 16%, var(--paper)); }
.bav6-svg .bav6-line{ fill:none; stroke:var(--graphite); stroke-width:1.8; } .bav6-svg .bav6-line.bav6-on{ stroke:var(--fig-k); stroke-width:3; }
.bav6-mv{ transition:transform .9s ease, opacity .4s; }
.bav6-tabs{ display:flex; flex-wrap:wrap; gap:6px; justify-content:center; margin:0 auto 10px; max-width:460px; }
.bav6-facts{ max-width:460px; margin:8px auto 0; display:grid; grid-template-columns:auto 1fr; border:1px solid var(--line); border-radius:8px; overflow:hidden; background:var(--paper); font-size:.86rem; line-height:1.35; color:var(--ink); }
.bav6-facts > *{ padding:5px 9px; border-top:1px solid var(--line); } .bav6-facts > :nth-child(-n+2){ border-top:0; }
.bav6-facts > b{ background:var(--paper-2); }
.bav6-say{ max-width:460px; margin:0 auto 12px; padding:10px 12px; border-left:4px solid var(--fig-k); background:var(--paper); border-radius:0 8px 8px 0; font-size:.98rem; line-height:1.45; color:var(--ink); min-height:5.6em; }
.bav6-say mark{ background:color-mix(in srgb, var(--ok) 28%, var(--paper)); color:var(--ink); font-weight:700; border-radius:3px; padding:0 2px; }
.bav6-map{ max-width:460px; margin:0 auto; display:grid; grid-template-columns:minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1.28fr); gap:0 6px; }
.bav6-map .bav6-top{ grid-column:1 / -1; justify-self:center; min-width:150px; }
.bav6-map .bav6-stem{ grid-column:1 / -1; justify-self:center; height:9px; border-left:1.5px solid var(--graphite); }
.bav6-map .bav6-tick{ position:relative; height:11px; } .bav6-map .bav6-tick::before{ content:""; position:absolute; left:50%; top:0; bottom:0; border-left:1.5px solid var(--graphite); }
.bav6-map .bav6-tick::after{ content:""; position:absolute; top:0; left:-6px; right:0; border-top:1.5px solid var(--graphite); } .bav6-map .bav6-tick.bav6-t1::after{ left:50%; } .bav6-map .bav6-tick.bav6-t3::after{ right:50%; }
.bav6-map .bav6-pick{ padding:6px 2px; }
.bav6-pick{ font:600 .84rem/1.2 var(--body); min-height:48px; padding:6px 4px; border-radius:9px; border:1.6px solid var(--graphite); background:var(--paper); color:var(--ink); cursor:pointer; min-width:0; }
.bav6-pick small{ display:block; font-weight:500; font-size:.76rem; color:var(--graphite); }
.bav6-pick.bav6-ok{ border-color:var(--ok); box-shadow:0 0 0 2px var(--ok); background:color-mix(in srgb, var(--ok) 16%, var(--paper)); }
.bav6-pick.bav6-no{ border-color:var(--pen); box-shadow:0 0 0 2px var(--pen); }
.bav6-score{ font-size:.88rem; font-weight:600; color:var(--graphite); }
.bav6-three{ display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:6px; max-width:460px; margin:0 auto; }
.bav6-range{ display:grid; grid-template-columns:auto 1fr; gap:4px 10px; align-items:center; max-width:440px; margin:8px auto 0; font-size:.86rem; color:var(--ink); }
.bav6-range input{ width:100%; min-width:0; accent-color:var(--fig-s); min-height:28px; }
.bav6-chain{ max-width:430px; margin:0 auto; display:grid; }
.bav6-node{ display:grid; grid-template-columns:minmax(0, 1fr) minmax(0, 1.1fr); gap:8px; align-items:center; border:1.6px solid var(--graphite); border-radius:9px; background:var(--paper); padding:6px 10px; font-size:.88rem; line-height:1.3; color:var(--ink); transition:opacity .4s, border-color .4s; }
.bav6-node span{ font-size:.8rem; color:var(--graphite); }
.bav6-node.bav6-lit{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .bav6-node.bav6-off{ opacity:.6; }
.bav6-link{ justify-self:start; margin:3px 0 3px 14px; font:600 .8rem/1.2 var(--body); padding:4px 10px; min-height:30px; border-radius:99px; border:1.5px solid var(--ok); background:var(--paper); color:var(--ink); cursor:pointer; }
.bav6-link.bav6-cut{ border-color:var(--pen); border-style:dashed; color:var(--pen); }
.bav6-end{ margin-top:6px; text-align:center; font-weight:700; font-size:.95rem; padding:8px; border-radius:9px; color:var(--ink); border:2px solid var(--ok); background:color-mix(in srgb, var(--ok) 18%, var(--paper)); }
.bav6-end.bav6-bad{ border-color:var(--pen); background:var(--paper); color:var(--pen); }
.bav6-card{ max-width:460px; margin:0 auto 10px; border:1px solid var(--line); border-radius:10px; background:var(--paper); padding:9px 11px; font-size:.86rem; line-height:1.4; color:var(--ink); }
.bav6-card b{ color:var(--fig-k); }
.bav6-track{ position:relative; height:16px; margin:8px 0 4px; border-radius:99px; background:linear-gradient(90deg, var(--paper-2), color-mix(in srgb, var(--fig-k) 55%, var(--paper))); border:1px solid var(--line); }
.bav6-track i{ position:absolute; top:-4px; width:22px; height:22px; border-radius:50%; background:var(--fig-s); border:3px solid var(--paper); box-shadow:0 0 0 1.5px var(--fig-k); transition:left .7s ease; }
.bav6-ends{ display:flex; justify-content:space-between; gap:10px; font-size:.8rem; color:var(--graphite); } .bav6-ends .bav6-here{ color:var(--ink); font-weight:700; }
.bav6 .fig-cap .ltr{ display:block; direction:ltr; text-align:left; }
@media (prefers-reduced-motion: reduce){ .bav6-mv, .bav6-track i, .bav6-node{ transition:none; } }
`;
  if (!document.getElementById('bav6-css')) { const s = document.createElement('style'); s.id = 'bav6-css'; s.textContent = CSS; document.head.appendChild(s); }
  const H = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;
  const Fig = ({ children }) => html`<figure className="fig bav6">${children}</figure>`;
  const Defs = ({ id }) => html`<defs><marker id=${id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke" /></marker></defs>`;

  /* 1 · whose definition is it? (the four definitions the exams swap) */
  const DEFS = [
    { a: 3, en: 'The process of sharing information between two or more individuals or groups to reach a common understanding.', k: 'The process of <mark>sharing information</mark> between two or more individuals or groups to reach a <mark>common understanding</mark>.', ar: 'الكلمتين المفتاح: <b>sharing information</b> و<b>common understanding</b>، يبقى ده التواصل.' },
    { a: 1, en: 'The process of directing the behavior of others toward the accomplishment of objectives.', k: 'The process of directing the <mark>behavior</mark> of others toward the accomplishment of objectives.', ar: 'الكلمة المفتاح: <b>behavior</b>، يعني توجيه سلوك الآخرين، يبقى دي القيادة.' },
    { a: 2, en: 'The internal state that causes an individual to behave in a way that ensures the accomplishment of goals and objectives.', k: 'The <mark>internal state</mark> that causes an individual to behave in a way that ensures the accomplishment of goals and objectives.', ar: 'الكلمة المفتاح: <b>internal state</b>، يعني حالة جوه الشخص، يبقى ده التحفيز.' },
    { a: 0, en: 'The process of guiding the activities of organization members in appropriate directions.', k: 'The process of guiding the <mark>activities</mark> of organization members in appropriate directions.', ar: 'الكلمة المفتاح: <b>activities</b>، يعني توجيه أنشطة الأعضاء، يبقى ده الـ influencing.' }
  ];
  const NAMES = [['Influencing', ''], ['Leadership', 'leading'], ['Motivation', 'motivating'], ['Interpersonal communication', 'communicating']];
  function FourDefs({ ar }) {
    const [i, setI] = useState(0), [p, setP] = useState({});
    const d = DEFS[i], me = p[i], done = Object.keys(p).length, right = DEFS.filter((x, j) => p[j] === x.a).length;
    const btn = j => html`<button key=${j} className=${'bav6-pick' + (j === 0 ? ' bav6-top' : '') + (me == null ? '' : j === d.a ? ' bav6-ok' : j === me ? ' bav6-no' : '')} onClick=${() => me == null && setP(Object.assign({}, p, { [i]: j }))}>${NAMES[j][0]}${NAMES[j][1] && html`<small>${NAMES[j][1]}</small>`}</button>`;
    const en = me == null ? 'Influencing has three activities: leading, motivating and communicating. <b>Tap the name</b> that owns the definition above.' : (me === d.a ? '<b>Right.</b> ' : '<b>No.</b> ') + 'It defines <b>' + NAMES[d.a][0] + '</b>. The marked words are the key.';
    const a = me == null ? 'الـ influencing تحته تلات أنشطة: القيادة والتحفيز والتواصل. <b>دوس على الاسم</b> صاحب التعريف اللي فوق.' : (me === d.a ? '<b>صح.</b> ' : '<b>لأ.</b> ') + d.ar;
    return html`<${Fig}><div className="fig-stage" dir="ltr">
      <div className="bav6-say">${H(me == null ? d.en : d.k)}</div>
      <div className="bav6-map">${btn(0)}<div className="bav6-stem"></div>${[1, 2, 3].map(j => html`<div key=${'t' + j} className=${'bav6-tick bav6-t' + j}></div>`)}${[1, 2, 3].map(btn)}</div></div>
      <${Cap} en=${en} ar=${a} showAr=${ar} />
      <div className="fig-bar"><span className="bav6-score">Definition ${i + 1} of 4 · right: ${right}</span><span className="grow"></span>
        ${done === 4 ? html`<button className="fig-btn" onClick=${() => { setP({}); setI(0); }}>↻ Again</button>` : html`<button className="fig-btn solid" disabled=${me == null} onClick=${() => setI((i + 1) % 4)}>Next ›</button>`}</div></${Fig}>`;
  }

  /* 2 · the three leadership styles: who talks to whom, who decides */
  const STY = [
    { n: 'Authoritarian', o: 'Autocratic', f: [['Who decides?', 'the leader, independently'], ['Guidance', 'clear expectations: what, when, how'], ['Input', 'little or none'], ['Best when', 'little time, or the leader knows the most'], ['Lewin, 1939', 'less creative decision making']],
      en: '<b>Authoritarian (Autocratic):</b> decisions are made independently with little or no input from group members. The arrows go one way: down.', ar: 'الـ <b>authoritarian</b>: القائد بيقرر لوحده، ورأي المجموعة قليل أو مش موجود. الأسهم نازلة بس.' },
    { n: 'Participative', o: 'Democratic', f: [['Who decides?', 'the leader has the final say, after hearing the group'], ['Guidance', 'offered'], ['Input', 'allowed and encouraged'], ['Best when', 'generally the most effective style'], ['Lewin, 1939', 'less productive than the authoritarian group, much higher quality']],
      en: '<b>Participative (Democratic):</b> the leader offers guidance and also allows input. The arrows go both ways, and the leader keeps the final say.', ar: 'الـ <b>participative</b>: القائد بيوجّه وبيسمع رأي المجموعة. الأسهم رايحة جاية، والكلمة الأخيرة للقائد.' },
    { n: 'Delegative', o: 'Laissez-Faire', f: [['Who decides?', 'the group members'], ['Guidance', 'little or none'], ['Input', 'everything is left to them'], ['Best when', 'members are highly qualified'], ['Lewin, 1939', 'the least productive of the three groups']],
      en: '<b>Delegative (Laissez-Faire):</b> little or no guidance, and decision making is left to the group members. The arrows run between the members.', ar: 'الـ <b>delegative</b>: مفيش توجيه تقريبًا، والقرار سايبه للمجموعة. الأسهم بين الأعضاء وبعضهم.' }
  ];
  function Styles({ ar }) {
    const [i, ctl] = useSteps(3, 4200), s = STY[i], M = [44, 124, 204, 284], mk = 'url(#bav6-m1)', fl = calm() ? '' : ' flow';
    const face = (x, y, r, on) => html`<g><circle cx=${x} cy=${y} r=${r} className=${'bav6-box' + (on ? ' bav6-on' : '')} /><circle cx=${x - r * .32} cy=${y - r * .12} r="2.2" fill="var(--ink)" /><circle cx=${x + r * .32} cy=${y - r * .12} r="2.2" fill="var(--ink)" /><path d=${`M${x - r * .35} ${y + r * .32}q${r * .35} ${r * .26} ${r * .7} 0`} fill="none" stroke="var(--ink)" strokeWidth="1.8" strokeLinecap="round" /></g>`;
    return html`<${Fig}><div className="fig-stage" dir="ltr">
      <div className="bav6-tabs">${STY.map((x, j) => html`<button key=${j} className="fig-btn" aria-pressed=${String(i === j)} onClick=${() => ctl.go(j)}>${x.n}</button>`)}</div>
      <svg className="bav6-svg" viewBox="0 8 328 184" role="img" aria-label=${s.n + ' leadership: who decides'}><${Defs} id="bav6-m1" />
        ${face(164, 34, 24, i < 2)}<text x="196" y="30" className="bav6-b">Leader</text>
        <text x="196" y="48" className="bav6-k">${i === 0 ? 'decides alone' : i === 1 ? 'has the final say' : ''}</text>
        ${i < 2 && M.map((x, j) => html`<path key=${i + '-' + j} className=${'bav6-line bav6-on' + fl} d=${`M${164 + (x - 164) * .18} 66L${x} 122`} markerEnd=${mk} markerStart=${i === 1 ? mk : null} />`)}
        ${i === 2 && html`<path className="bav6-line" strokeDasharray="3 6" d="M164 62V116" opacity=".6" />${[0, 1, 2].map(j => html`<path key=${j} className="bav6-line bav6-on" d=${`M${M[j] + 23} 146H${M[j + 1] - 23}`} markerEnd=${mk} markerStart=${mk} />`)}`}
        ${M.map((x, j) => html`<g key=${j}>${face(x, 146, 18, i === 2)}</g>`)}
        <text x="164" y="188" textAnchor="middle" className=${i === 2 ? 'bav6-k' : 'bav6-b'}>${i === 2 ? 'Group members decide' : 'Group members'}</text>
      </svg>
      <div className="bav6-facts">${s.f.map(([k, v]) => html`<${React.Fragment} key=${k}><b>${k}</b><span>${v}</span></${React.Fragment}>`)}</div></div>
      <${Cap} en=${s.en} ar=${s.ar} showAr=${ar} /><${Bar} steps=${STY} i=${i} ctl=${ctl} /></${Fig}>`;
  }

  /* 3 · book figure 15: concern for production and concern for people */
  function TeamGrid({ ar }) {
    const [x, setX] = useState(8), [y, setY] = useState(7);
    const mid = Math.abs(x - 5) <= 1 && Math.abs(y - 5) <= 1, hx = x > 5, hy = y > 5, team = !mid && hx && hy;
    const px = 44 + x * 27.6, py = 256 - y * 24.6, w = v => v ? 'High' : 'Low';
    const cell = (cx, cy, a, b) => { const on = !mid && hy === a && hx === b, X = cx ? 182 : 44, Y = cy ? 133 : 10; return html`<g key=${cx + '-' + cy} style=${{ cursor: 'pointer' }} onClick=${() => { setX(b ? 8 : 2); setY(a ? 7 : 3); }}><rect x=${X} y=${Y} width="138" height="123" className=${'bav6-box' + (on ? ' bav6-on' : '')} />
      ${a && b && html`<text x=${X + 69} y=${Y + 18} textAnchor="middle" className="bav6-k">Team Management</text>`}
      <text x=${X + 69} y=${Y + (cy ? 92 : 36)} textAnchor="middle">${w(a)} for people</text><text x=${X + 69} y=${Y + (cy ? 110 : 54)} textAnchor="middle">${w(b)} for production</text></g>`; };
    const en = mid ? '<b>Middle:</b> the centre of the book\'s grid.' : team ? '<b>Team Management:</b> high concern for people <b>and</b> high concern for production. The book calls it the ideal form of leadership.' : `<b>${w(hy)}</b> concern for people, <b>${w(hx).toLowerCase()}</b> concern for production. The book gives this box no special name.`;
    const a = mid ? 'المنطقة دي هي الـ <b>Middle</b>، يعني نص المربع في رسم الكتاب.' : team ? 'دي خانة الـ <b>Team Management</b>: اهتمام عالي بالناس <b>و</b>بالإنتاج. الكتاب بيعتبرها الشكل المثالي للقيادة.' : `اهتمام <b>${hy ? 'عالي' : 'قليل'}</b> بالناس، واهتمام <b>${hx ? 'عالي' : 'قليل'}</b> بالإنتاج. الخانة دي ملهاش اسم خاص في الكتاب.`;
    return html`<${Fig}><div className="fig-stage" dir="ltr">
      <svg className="bav6-svg" viewBox="0 0 328 300" role="img" aria-label="Grid: concern for production across, concern for people up">
        ${cell(0, 0, true, false)}${cell(1, 0, true, true)}${cell(0, 1, false, false)}${cell(1, 1, false, true)}
        <circle cx="182" cy="133" r="30" className=${'bav6-box' + (mid ? ' bav6-on' : '')} onClick=${() => { setX(5); setY(5); }} style=${{ cursor: 'pointer' }} /><text x="182" y="138" textAnchor="middle" className="bav6-b" style=${{ pointerEvents: 'none' }}>Middle</text>
        <g className="bav6-mv" style=${{ transform: `translate(${px}px, ${py}px)`, pointerEvents: 'none' }}><circle r="8" fill="var(--fig-s)" stroke="var(--paper)" strokeWidth="2.5" /></g>
        <text x="44" y="274">Low</text><text x="320" y="274" textAnchor="end">High</text><text x="182" y="292" textAnchor="middle" className="bav6-b">Concern for production</text>
        <text transform="translate(16 133) rotate(-90)" textAnchor="middle" className="bav6-b">Concern for people</text><text transform="translate(35 256) rotate(-90)">Low</text><text transform="translate(35 10) rotate(-90)" textAnchor="end">High</text>
      </svg>
      <div className="bav6-range"><label htmlFor="bav6-ry">People</label><input id="bav6-ry" type="range" min="0" max="10" value=${y} onInput=${e => setY(+e.target.value)} onChange=${() => {}} /><label htmlFor="bav6-rx">Production</label><input id="bav6-rx" type="range" min="0" max="10" value=${x} onInput=${e => setX(+e.target.value)} onChange=${() => {}} /></div></div>
      <${Cap} en=${en} ar=${a} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => { setX(5); setY(5); }}>Middle</button><button className="fig-btn" onClick=${() => { setX(8); setY(7); }}>Team Management</button></div></${Fig}>`;
  }

  /* 4 · Maslow's pyramid, from the base to the top */
  const MAS = [
    { n: 'Physiological', en: '<b>Level 1, the base: physiological needs.</b> Examples: food, water, and rest.', ar: 'المستوى الأول في القاعدة: <b>احتياجات الجسم</b>. الأمثلة: أكل ومية وراحة.' },
    { n: 'Security', en: '<b>Level 2: security needs.</b> Examples: safety and job security.', ar: 'المستوى التاني: <b>الأمان</b>. الأمثلة: السلامة والأمان الوظيفي.' },
    { n: 'Social', en: '<b>Level 3: social needs.</b> Examples: friendship and affiliation.', ar: 'المستوى التالت: <b>الاحتياجات الاجتماعية</b>. الأمثلة: الصداقة والانتماء.' },
    { n: 'Esteem', en: '<b>Level 4: esteem needs.</b> Examples: self respect and respect from others.', ar: 'المستوى الرابع: <b>التقدير</b>. الأمثلة: احترام النفس واحترام الناس ليك.' },
    { n: 'Self-actualization', en: '<b>Level 5, the top: self-actualization needs.</b> Examples: achievement and success. When one level is satisfied, the person looks toward a <b>higher level</b>.', ar: 'المستوى الخامس في القمة: <b>تحقيق الذات</b>. الأمثلة: الإنجاز والنجاح. لما مستوى يتشبع، الشخص بيبص على <b>المستوى الأعلى</b>.' }
  ];
  function Maslow({ ar }) {
    const [i, ctl] = useSteps(5, 3000), cx = 170, top = 14, h = 54, half = d => d * .6;
    const lvl = j => { const y0 = top + (4 - j) * h, y1 = y0 + h, a = half(y0 - top), b = half(y1 - top); return { y0, y1, d: `M${cx - a} ${y0}L${cx + a} ${y0}L${cx + b} ${y1}L${cx - b} ${y1}Z` }; };
    const ex = ['food, water, rest', 'safety, job security', 'friendship, affiliation'];
    return html`<${Fig}><div className="fig-stage" dir="ltr">
      <svg className="bav6-svg" viewBox="0 0 340 292" role="img" aria-label="Maslow's hierarchy of needs: a pyramid of five levels">
        ${MAS.map((m, j) => { const L = lvl(j), on = i === j, dim = j > i; return html`<g key=${j} style=${{ cursor: 'pointer', opacity: dim ? .6 : 1, transition: 'opacity .4s' }} onClick=${() => ctl.go(j)}>
          <path d=${L.d} className=${'bav6-box' + (on ? ' bav6-on' : '')} strokeLinejoin="round" />
          ${j < 4 ? html`<text x=${cx} y=${L.y0 + (j < 3 ? 23 : 34)} textAnchor="middle" className="bav6-b">${j + 1}${'. ' + m.n}</text>` : html`<text x=${cx} y=${L.y0 + 43} textAnchor="middle" className="bav6-b">5</text><text x=${cx + 32} y=${L.y0 + 30} className="bav6-b">Self-actualization</text>`}
          ${j < 3 && html`<text x=${cx} y=${L.y0 + 42} textAnchor="middle" fontSize="13.5">${ex[j]}</text>`}</g>`; })}
        <g style=${{ opacity: i >= 4 ? 1 : .6 }}><text x=${cx - 32} y="30" textAnchor="end">achievement,</text><text x=${cx - 32} y="48" textAnchor="end">success</text></g>
        <g style=${{ opacity: i >= 3 ? 1 : .6 }}><text x=${cx - 66} y="100" textAnchor="end">self respect</text><text x=${cx + 66} y="94">respect from</text><text x=${cx + 74} y="111">others</text></g>
      </svg></div>
      <${Cap} ...${MAS[i]} showAr=${ar} /><${Bar} steps=${MAS} i=${i} ctl=${ctl} /></${Fig}>`;
  }

  /* 5 · the expectancy chain: break any link and motivation is lost */
  const NODE = [['Effort', 'he studies hard'], ['Performance', 'a high grade'], ['Reward', 'a scholarship'], ['Important need satisfied', 'a need that matters to him'], ['Worth the effort', 'so he keeps studying']];
  const CUT = [
    ['effort → performance', '"I will fail whatever I do": effort does not lead to performance.', 'الحلقة الأولى مكسورة: "هفشل مهما ذاكرت"، يعني المجهود مش بيوصل لأداء.'],
    ['performance → reward', '"Good work is never rewarded": performance does not lead to a reward.', 'الحلقة التانية مكسورة: "محدش بيقدّر الشغل الكويس"، يعني الأداء مش بيوصل لمكافأة.'],
    ['reward → need', '"This reward means nothing to me": the reward does not satisfy an important need.', 'الحلقة التالتة مكسورة: "المكافأة دي مش فارقة معايا"، يعني مش بتشبع احتياج مهم.'],
    ['need → worth it', 'The need satisfaction is not important enough to make the effort seem worthwhile.', 'الحلقة الأخيرة مكسورة: الإشباع مش مهم كفاية إنه يستاهل التعب.']
  ];
  function Expectancy({ ar }) {
    const [c, setC] = useState(null);
    const en = c == null ? '<b>Every link holds</b>, so the student is motivated. Tap a link to break it.' : '<b>Broken link.</b> ' + CUT[c][1] + ' No motivation.';
    const a = c == null ? 'كل الحلقات سليمة، فالطالب متحمس. <b>دوس على أي حلقة</b> عشان تكسرها.' : CUT[c][2] + ' والحماس بيروح.';
    return html`<${Fig}><div className="fig-stage" dir="ltr"><div className="bav6-chain">
      ${NODE.map(([n, e], j) => html`<${React.Fragment} key=${j}><div className=${'bav6-node ' + (c == null || j <= c ? 'bav6-lit' : 'bav6-off')}><b>${n}</b><span>${e}</span></div>
        ${j < 4 && html`<button className=${'bav6-link' + (c === j ? ' bav6-cut' : '')} aria-pressed=${String(c === j)} onClick=${() => setC(c === j ? null : j)}>${c === j ? '✗ broken: ' : '↓ '}${CUT[j][0]}</button>`}</${React.Fragment}>`)}
      <div className=${'bav6-end' + (c == null ? '' : ' bav6-bad')}>${c == null ? '✓ Motivated' : '✗ Not motivated'}</div></div></div>
      <${Cap} en=${en} ar=${a} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" disabled=${c == null} onClick=${() => setC(null)}>↻ Repair the chain</button></div></${Fig}>`;
  }

  /* 6 · the communication process: the slide's diagram, then the book's channel, phases and noise */
  const COM = [
    { at: 52, en: '<b>1. Encoder (Source/ Sender):</b> the person who encodes information that he wants to share: words, facial expressions, gestures.', ar: 'العنصر الأول: الـ <b>encoder</b> أو الـ sender، الشخص اللي بيحوّل المعلومة لكلام أو تعبير وش أو إشارة.' },
    { at: 170, en: '<b>2. Message:</b> the encoded information. It travels through a channel, such as a meeting, a memo or an e-mail.', ar: 'العنصر التاني: الـ <b>message</b>، المعلومة بعد ما اتحولت. وبتمشي في قناة زي اجتماع أو مذكرة أو إيميل.' },
    { at: 288, en: '<b>3. Decoder (Destination/ Receiver):</b> the person with whom the encoder is attempting to share information. He receives, decodes and understands.', ar: 'العنصر التالت: الـ <b>decoder</b> أو الـ receiver، بيستلم الرسالة ويفكها ويفهمها.' },
    { at: 170, back: 1, en: '<b>4. Feedback:</b> the decoder\'s reaction to the message. The encoder can use it to ensure successful communication.', ar: 'العنصر الرابع: الـ <b>feedback</b>، رد فعل المستقبل. المرسل بيستخدمه عشان يتأكد إن التواصل نجح.' },
    { at: 170, noise: 1, en: '<b>Noise (book)</b> may disrupt communication anywhere along the way: a truck driving by, a lost letter, a dead telephone line.', ar: 'من الكتاب: الـ <b>noise</b> ممكن يعطّل التواصل في أي مرحلة، زي عربية نقل معدية أو جواب ضاع أو خط قطع.' },
    { at: 52, back: 1, phase: 1, en: '<b>Two phases (book):</b> the transmission phase shares the information; the feedback phase ensures a common understanding.', ar: 'من الكتاب مرحلتين: الـ <b>transmission</b> بتوصّل المعلومة، والـ <b>feedback</b> بتأكد إن الفهم مشترك.' }
  ];
  function Process({ ar }) {
    const [i, ctl] = useSteps(COM.length, 4000), s = COM[i], fl = on => on && !calm() ? ' flow' : '', mk = 'url(#bav6-m2)', back = i === 3 || i === 5, fwd = i === 1 || i === 2 || i === 5;
    const box = (x, a, b, on) => html`<g><rect x=${x} y="62" width="92" height="62" rx="8" className=${'bav6-box' + (on ? ' bav6-on' : '')} /><text x=${x + 46} y="89" textAnchor="middle" className="bav6-b">${a}</text><text x=${x + 46} y="109" textAnchor="middle" fontSize="13.5">${b}</text></g>`;
    const bolt = x => html`<path key=${x} d=${`M${x + 5} 30l-10 15h8l-5 15 14-19h-8l6-11z`} fill="var(--pen)" />`;
    return html`<${Fig}><div className="fig-stage" dir="ltr">
      <svg className="bav6-svg" viewBox="0 0 340 214" role="img" aria-label="Sender, Message, Receiver, and a Feedback line back to the sender"><${Defs} id="bav6-m2" />
        ${box(6, 'Sender', '(encoder)', i === 0)}${box(124, 'Message', '(encoded)', i === 1)}${box(242, 'Receiver', '(decoder)', i === 2)}
        <path className=${'bav6-line' + (fwd ? ' bav6-on' : '') + fl(fwd)} d="M99 93H121" markerEnd=${mk} /><path className=${'bav6-line' + (fwd ? ' bav6-on' : '') + fl(fwd)} d="M217 93H239" markerEnd=${mk} />
        <path className=${'bav6-line' + (back ? ' bav6-on' : '') + fl(back)} d="M288 126V166H52V129" markerEnd=${mk} />
        <text x="170" y="158" textAnchor="middle" className=${back ? 'bav6-k' : 'bav6-b'}>Feedback</text>
        ${s.noise && html`<g>${[52, 170, 288].map(bolt)}<text x="170" y="20" textAnchor="middle" className="bav6-r">Noise: anywhere along the way</text></g>`}
        ${s.phase && html`<g><path className="bav6-line bav6-on" d="M8 48V38H332V48" /><text x="170" y="28" textAnchor="middle" className="bav6-k">Transmission phase</text><path className="bav6-line bav6-on" d="M52 178V188H288V178" /><text x="170" y="207" textAnchor="middle" className="bav6-k">Feedback phase</text></g>`}
        ${!s.noise && !s.phase && html`<g className="bav6-mv" style=${{ transform: `translate(${s.at}px, ${s.back ? 166 : 44}px)` }}><rect x="-14" y="-9" width="28" height="19" rx="3" fill="var(--fig-s)" stroke="var(--paper)" strokeWidth="1.5" /><path d="M-13 -8L0 3L13 -8" fill="none" stroke="#fff" strokeWidth="1.8" /></g>`}
      </svg></div>
      <${Cap} en=${s.en} ar=${s.ar} showAr=${ar} /><${Bar} steps=${COM} i=${i} ctl=${ctl} /></${Fig}>`;
  }

  /* 7 · barrier or skill? the trap of three exams */
  const BS = [
    ['Information overload', 0, 5], ['Send messages that are clear and complete', 1, 1], ['Low motivation and interest', 0, 1], ['Be a good listener', 2, 2], ['Inappropriate language', 0, 2],
    ['Select a medium that the receiver monitors', 1, 4], ['Dishonest dialog and filtering', 0, 3], ['Be empathetic', 2, 3], ['Poor communication skills', 0, 6], ['Encode messages in symbols that the receiver understands', 1, 2],
    ['Insufficient non verbal communication', 0, 4], ['Pay attention', 2, 1], ['Electronic communication problems', 0, 7], ['Avoid filtering and information distortion', 1, 5], ['Select a medium that is appropriate for the message', 1, 3],
    ['Ensure that a feedback mechanism is built into messages', 1, 6], ['Provide accurate information to ensure that misleading rumors are not spread', 1, 7]
  ];
  const BN = ['Barrier', 'Sender skill', 'Receiver skill'], BNA = ['عائق (barrier)', 'مهارة للمرسل', 'مهارة للمستقبل'], BT = [7, 7, 3];
  function BarrierSkill({ ar }) {
    const [i, setI] = useState(0), [p, setP] = useState([]);
    const it = BS[i], me = p[i], right = p.filter((x, j) => x === BS[j][1]).length, last = i === BS.length - 1;
    const en = me == null ? 'Is it a <b>barrier</b> to successful communication, or a <b>skill</b> of the manager as a sender or as a receiver?' : (me === it[1] ? '<b>Right.</b> ' : '<b>No.</b> ') + `It is a <b>${BN[it[1]].toLowerCase()}</b>: number ${it[2]} in the list of ${BT[it[1]]}.`;
    const a = me == null ? 'دي <b>عائق</b> بيعطّل التواصل، ولا <b>مهارة</b> للمدير وهو مرسل أو وهو مستقبل؟' : (me === it[1] ? '<b>صح.</b> ' : '<b>لأ.</b> ') + `دي <b>${BNA[it[1]]}</b>، رقم ${it[2]} في القايمة بتاعتها من ${BT[it[1]]}.`;
    return html`<${Fig}><div className="fig-stage" dir="ltr"><div className="bav6-say" style=${{ minHeight: '4.4em', fontWeight: 600 }}>${it[0]}</div>
      <div className="bav6-three">${BN.map((b, j) => html`<button key=${j} className=${'bav6-pick' + (me == null ? '' : j === it[1] ? ' bav6-ok' : j === me ? ' bav6-no' : '')} onClick=${() => me == null && setP(p.concat(j))}>${b}</button>`)}</div></div>
      <${Cap} en=${en} ar=${a} showAr=${ar} />
      <div className="fig-bar"><span className="bav6-score">${i + 1} of ${BS.length} · right: ${right}</span><span className="grow"></span>${last && me != null ? html`<button className="fig-btn" onClick=${() => { setI(0); setP([]); }}>↻ Again</button>` : html`<button className="fig-btn solid" disabled=${me == null} onClick=${() => setI(i + 1)}>Next ›</button>`}</div></${Fig}>`;
  }

  /* 8 · Herzberg: two separate scales */
  function Herzberg({ ar }) {
    const [m, setM] = useState(false), [g, setG] = useState(false);
    const en = !g && !m ? 'Both absent: the employee is <b>dissatisfied</b>, and there is <b>no satisfaction</b>.' : g && !m ? 'Hygiene factors present: dissatisfaction is <b>prevented</b>, but no satisfaction or motivation is created.' : !g && m ? 'Motivators present: satisfaction and motivation increase, but the missing hygiene factors still cause <b>dissatisfaction</b>.' : 'Both present: <b>no dissatisfaction</b>, and <b>satisfaction</b> with motivation.';
    const a = !g && !m ? 'الاتنين غايبين: الموظف <b>زعلان</b>، ومفيش رضا.' : g && !m ? 'الـ hygiene موجودة: <b>منعت الزعل بس</b>، ومعملتش رضا ولا حماس.' : !g && m ? 'الـ motivators موجودة: الرضا والحماس زادوا، بس غياب الـ hygiene لسه عامل <b>زعل</b>.' : 'الاتنين موجودين: <b>مفيش زعل</b>، وفيه <b>رضا</b> وحماس.';
    const row = (on, set, name, items, lo, hi) => html`<div className="bav6-card"><b>${name}</b><div>${items}</div>
      <button className="fig-btn" style=${{ marginTop: '6px' }} aria-pressed=${String(on)} onClick=${() => set(!on)}>${on ? '✓ present' : 'absent'} (tap to change)</button>
      <div className="bav6-track"><i style=${{ left: on ? 'calc(100% - 23px)' : '1px' }}></i></div><div className="bav6-ends"><span className=${on ? '' : 'bav6-here'}>${lo}</span><span className=${on ? 'bav6-here' : ''}>${hi}</span></div></div>`;
    return html`<${Fig}><div className="fig-stage" dir="ltr">
      ${row(g, setG, 'Hygiene factors (job context)', 'company policy and administration, job security, salaries', 'dissatisfaction', 'no dissatisfaction')}
      ${row(m, setM, 'Motivators (job content)', 'achievement, recognition, opportunity for advancement', 'no satisfaction', 'satisfaction')}</div>
      <${Cap} en=${en} ar=${a} showAr=${ar} /></${Fig}>`;
  }

  /* 9 · directions of communication on a small organizational chart (the chart is ours; the directions and contents are the book's) */
  const DIR = [
    { t: 'Downward', d: ['M92 58L68 98', 'M236 58L260 98', 'M62 136V172', 'M266 136V172'], en: '<b>Downward (Up-Down):</b> superiors to subordinates. Instructions and commands, new responsibilities, performance feedback, general information.', ar: 'النوع الأول <b>لتحت</b>: من الرؤساء للمرءوسين. تعليمات وأوامر ومسئوليات جديدة وتقييم أداء ومعلومات عامة.' },
    { t: 'Upward', d: ['M68 98L92 58', 'M260 98L236 58', 'M62 172V136', 'M266 172V136'], en: '<b>Upward (Bottom-Up):</b> subordinates to superiors. Suggestions, complaints, requests, responses to requests, important information, financial information.', ar: 'النوع التاني <b>لفوق</b>: من المرءوسين للرؤساء. اقتراحات وشكاوى وطلبات وردود ومعلومات مهمة ومالية.' },
    { t: 'Horizontal', d: ['M126 117H200'], en: '<b>Horizontal (Lateral/ Side-way):</b> peers at the same level. The operations manager tells the marketing manager that inventory is low.', ar: 'النوع التالت <b>أفقي</b>: بين زملا في نفس المستوى. مدير العمليات بيقول لمدير التسويق إن المخزون قليل.' },
    { t: 'Informal', d: ['M118 180L212 134'], en: '<b>Informal:</b> it does <b>not follow</b> the lines of the organizational chart. The other three do, so they are formal.', ar: 'التواصل <b>غير الرسمي</b>: مش ماشي على خطوط الهيكل التنظيمي. التلاتة التانيين ماشيين عليها، فهم رسميين.' }
  ];
  function Directions({ ar }) {
    const [i, ctl] = useSteps(4, 4000), s = DIR[i];
    const box = (x, y, w, a, b) => html`<g><rect x=${x} y=${y} width=${w} height="38" rx="7" className="bav6-box" /><text x=${x + w / 2} y=${y + (b ? 16 : 24)} textAnchor="middle" className="bav6-b">${a}</text>${b && html`<text x=${x + w / 2} y=${y + 32} textAnchor="middle">${b}</text>`}</g>`;
    return html`<${Fig}><div className="fig-stage" dir="ltr">
      <div className="bav6-tabs">${DIR.map((x, j) => html`<button key=${j} className="fig-btn" aria-pressed=${String(i === j)} onClick=${() => ctl.go(j)}>${x.t}</button>`)}</div>
      <svg className="bav6-svg" viewBox="0 0 328 222" role="img" aria-label=${s.t + ' communication on an organizational chart'}><${Defs} id="bav6-m3" />
        <path className="bav6-line" d="M164 48V72M62 98V72H266V98M62 136V174M266 136V174" opacity=".45" />
        ${box(94, 10, 140, 'General manager')}${box(4, 98, 118, 'Operations', 'manager')}${box(206, 98, 118, 'Marketing', 'manager')}${box(4, 174, 118, 'Employees')}${box(206, 174, 118, 'Employees')}
        <g key=${i}>${s.d.map((d, j) => html`<path key=${j} className=${'bav6-line bav6-on' + (calm() ? '' : ' flow')} d=${d} strokeDasharray=${i === 3 ? '4 6' : null} markerEnd="url(#bav6-m3)" markerStart=${i > 1 ? 'url(#bav6-m3)' : null} />`)}</g>
      </svg></div>
      <${Cap} en=${s.en} ar=${s.ar} showAr=${ar} /><${Bar} steps=${DIR} i=${i} ctl=${ctl} /></${Fig}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'ba-four-defs': FourDefs, 'ba-lead-styles': Styles, 'ba-team-grid': TeamGrid, 'ba-maslow': Maslow, 'ba-expectancy': Expectancy, 'ba-comm-process': Process, 'ba-barrier-skill': BarrierSkill, 'ba-herzberg': Herzberg, 'ba-comm-directions': Directions });
})();

/* ── part L7 ── */
/* ── part L7 ── */
// Business Administration visuals, Lecture 7 (Controlling): the ship's rudder, the 20 branches (exception principle), the phone-wait example, the seven-box diagram of the process,
// the three time-based types, the areas and levels, operations control in a bakery, the nine budgets, bureaucratic vs clan control. Everything comes from the lecture's notes; our own examples say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop, calm } = window.FIGKIT;
  const CSS = `
[data-fig^="ba-"]{ --fig-k:var(--k-ba); --fig-s:var(--s-ba); }
.bav7-svg{ display:block; width:100%; height:auto; max-width:460px !important; margin:0 auto; }
.bav7-svg text{ fill:var(--ink); font-family:var(--body); }
.bav7-svg text.bav7-mu{ fill:var(--graphite); } .bav7-svg text.bav7-k{ fill:var(--fig-k); font-weight:700; } .bav7-svg text.bav7-r{ fill:var(--pen); font-weight:700; } .bav7-svg text.bav7-ok{ fill:var(--ok); font-weight:700; }
.bav7-bx{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.5; transition:fill .4s, stroke .4s; }
.bav7-bx.bav7-on{ fill:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); stroke:var(--fig-k); stroke-width:2.6; }
.bav7-ln{ fill:none; stroke:var(--graphite); stroke-width:2; } .bav7-ln.bav7-on{ stroke:var(--fig-k); stroke-width:3; }
.bav7-ship{ transition:transform 1.1s ease-in-out; }
.bav7-w{ max-width:460px; margin:0 auto; color:var(--ink); }
.bav7-g20{ display:grid; grid-template-columns:repeat(5, minmax(0,1fr)); gap:5px; }
.bav7-g20 div{ border:1.5px solid var(--line); border-radius:7px; background:var(--paper); text-align:center; padding:4px 0; font:600 .82rem/1.3 var(--body); color:var(--graphite); transition:background .3s, border-color .3s; }
.bav7-g20 div small{ display:block; font-size:.74rem; font-weight:500; }
.bav7-g20 div.bav7-x{ border-color:var(--pen); background:color-mix(in srgb, var(--pen) 13%, var(--paper)); color:var(--ink); box-shadow:0 0 0 1px var(--pen); }
.bav7-rg{ display:grid; grid-template-columns:1fr auto; gap:2px 10px; align-items:center; margin:10px 0 0; font-size:.86rem; line-height:1.3; }
.bav7-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:28px; accent-color:var(--fig-s); }
.bav7-rg b{ white-space:nowrap; }
.bav7-sum{ margin:8px 0 0; text-align:center; font-weight:700; font-size:.92rem; line-height:1.35; }
.bav7-st{ display:grid; gap:6px; }
.bav7-st > div{ display:grid; grid-template-columns:26px minmax(0,1fr); gap:8px; align-items:start; border:1px solid var(--line); border-radius:9px; background:var(--paper); padding:7px 9px; font-size:.86rem; line-height:1.35; }
.bav7-st i.bav7-n{ font:800 .82rem/24px var(--body); width:24px; height:24px; border-radius:50%; text-align:center; background:var(--fig-s); color:#fff; }
.bav7-st b{ display:block; }
.bav7-tr{ position:relative; height:16px; border-radius:5px; background:var(--paper-2); border:1px solid var(--line); margin:26px 0 3px; }
.bav7-tr span{ display:block; height:100%; border-radius:4px; background:var(--ok); transition:width .3s; } .bav7-tr span.bav7-x{ background:var(--pen); }
.bav7-tr em{ position:absolute; top:-5px; bottom:-5px; width:3px; margin-left:-1px; background:var(--ink); transition:left .3s; }
.bav7-tr u{ position:absolute; top:-20px; font:600 .75rem/1 var(--body); text-decoration:none; white-space:nowrap; transform:translateX(-50%); transition:left .3s; }
.bav7-act{ font-weight:700; } .bav7-act.bav7-x{ color:var(--pen); } .bav7-act.bav7-y{ color:var(--ok); }
.bav7-card{ border:1.5px solid var(--fig-k); border-radius:9px; background:var(--paper); padding:8px 10px; margin-top:8px; font-size:.88rem; line-height:1.4; }
.bav7-card b.bav7-t{ display:block; font-size:.98rem; color:var(--fig-k); }
.bav7-tabs{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:6px; }
.bav7-tabs button, .bav7-lists button{ font:700 .82rem/1.2 var(--body); min-height:38px; padding:5px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.bav7-tabs button[aria-pressed="true"], .bav7-lists button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.bav7-lists{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:6px 12px; }
.bav7-lists p{ margin:0; font-weight:700; font-size:.86rem; line-height:1.25; text-align:center; }
.bav7-lists button.bav7-both{ border:2px dashed var(--fig-k); }
.bav7-op{ display:grid; gap:4px; }
.bav7-op > div{ display:grid; grid-template-columns:58px minmax(0,1fr); gap:10px; align-items:center; border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:6px 9px; font-size:.86rem; line-height:1.35; transition:border-color .4s, box-shadow .4s; }
.bav7-op > div.bav7-on{ border-color:var(--fig-k); box-shadow:0 0 0 1.5px var(--fig-k); }
.bav7-op svg{ width:56px !important; height:46px !important; margin:0 !important; }
.bav7-op .bav7-c{ color:var(--fig-k); font-weight:700; } .bav7-op .bav7-c em{ font-style:normal; color:var(--ink); font-weight:500; }
.bav7-op > p{ margin:0; text-align:center; line-height:1; color:var(--graphite); font-size:.9rem; }
.bav7-bd{ display:grid; gap:6px; margin-top:8px; }
.bav7-bd > div{ border:1px solid var(--line); border-left:4px solid var(--fig-k); border-radius:7px; background:var(--paper); padding:6px 9px; font-size:.86rem; line-height:1.35; }
.bav7-bd b{ display:block; }
.bav7-two{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:8px; margin-top:6px; }
.bav7-two div{ border:1.5px solid var(--fig-k); border-radius:8px; background:var(--paper); padding:7px 8px; font-size:.86rem; line-height:1.35; text-align:center; min-height:60px; display:grid; place-items:center; }
.bav7-dim{ margin:6px 0 0; text-align:center; font-weight:700; font-size:.95rem; color:var(--fig-k); }
@media (prefers-reduced-motion: reduce){ .bav7-ship, .bav7-bx, .bav7-tr span, .bav7-tr em, .bav7-tr u{ transition:none; } }
`;
  if (!document.getElementById('bav7-css')) { const s = document.createElement('style'); s.id = 'bav7-css'; s.textContent = CSS; document.head.appendChild(s); }
  const T = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;
  const Head = (x, y, r, on) => html`<path d="M-5 -8 L0 0 L5 -8" transform=${`translate(${x} ${y}) rotate(${r})`} className=${'bav7-ln' + (on ? ' bav7-on' : '')} strokeLinejoin="round" />`;

  /* ── section 0: control is like a ship's rudder ── */
  function Rudder({ ar }) {
    const steps = [
      { en: 'The dashed line is the plan: <b>where the organization is supposed to be</b> at any point in time.', ar: 'الخط المتقطع هو الخطة: <b>المكان اللي المفروض المنظمة تكون فيه</b> في أي وقت.' },
      { en: 'Around the plan there are <b>acceptable limits</b>. Performance may move a little inside them.', ar: 'حوالين الخطة فيه <b>حدود مقبولة</b>. الأداء ممكن يتحرك شوية جواها.' },
      { en: 'Control <b>compares</b> where the organization <b>is</b> with where it is <b>supposed to be</b>. Here it is outside the limits.', ar: 'الرقابة <b>بتقارن</b> المنظمة فين دلوقتي بالمكان اللي المفروض تكون فيه. وهنا هي خرجت بره الحدود.' },
      { en: 'The rudder turns: control gives a mechanism for <b>adjusting the course</b>, so the organization reaches its goals.', ar: 'الدفة بتلف: الرقابة بتدّي وسيلة <b>لتعديل الاتجاه</b>، فالمنظمة توصل لأهدافها.' },
      { en: '<b>Without effective control</b> the errors accumulate. The organization is not likely to reach its goals or, if it does, to know that it has.', ar: 'من غير <b>رقابة فعالة</b> الأخطاء بتتراكم. والمنظمة غالبًا مش هتوصل لأهدافها، ولو وصلت مش هتعرف إنها وصلت.' }
    ];
    const [i, ctl] = useSteps(steps.length, 3600);
    const P = [[44, 118, 0], [84, 112, -8], [150, 56, -22], [262, 118, 4], [262, 38, -12]][i];
    return html`<figure className="fig"><div className="fig-stage"><svg className="bav7-svg" viewBox="0 0 330 196" role="img" aria-label="A ship follows a planned course; outside the acceptable limits the rudder brings it back">
      <g className=${pop(i >= 1)}><rect x="20" y="90" width="262" height="56" rx="8" fill="var(--ok)" opacity=".14" /><path d="M20 90H282M20 146H282" stroke="var(--ok)" strokeWidth="1.6" fill="none" /><text x="24" y="164" fontSize="15" className="bav7-ok">acceptable limits</text></g>
      <path d="M20 118H288" className="bav7-ln" strokeDasharray="7 6" />
      <path d="M296 142V98l22 9-22 9" fill="color-mix(in srgb, var(--fig-k) 40%, var(--paper))" stroke="var(--fig-k)" strokeWidth="2" strokeLinejoin="round" /><text x="326" y="164" textAnchor="end" fontSize="15" className="bav7-k">Goals</text>
      ${i >= 2 && html`<path d="M44 118C90 118 110 80 150 56" className="bav7-ln bav7-on" />`}
      ${i === 2 && html`<g><path d="M150 74V114" stroke="var(--pen)" strokeWidth="2.4" strokeDasharray="4 3" /><circle cx="150" cy="118" r="5" fill="var(--pen)" /><text x="150" y="139" textAnchor="middle" fontSize="15" className="bav7-mu">supposed to be here</text><text x="180" y="50" fontSize="15" className="bav7-r">it is here</text></g>`}
      ${i === 3 && html`<path d="M150 56C186 36 214 112 262 118" className="bav7-ln bav7-on" />`}
      ${i === 4 && html`<g><path d="M150 56C186 42 220 44 262 38" fill="none" stroke="var(--pen)" strokeWidth="3" /><text x="196" y="76" fontSize="15" className="bav7-r">no control</text></g>`}
      <g className="bav7-ship" style=${{ transform: `translate(${P[0]}px, ${P[1]}px) rotate(${P[2]}deg)` }}><path d="M-20 -2H20L12 11H-14Z" fill="var(--fig-k)" /><path d="M-2 -4V-24L13 -7H-2Z" fill="var(--paper)" stroke="var(--fig-k)" strokeWidth="2" strokeLinejoin="round" /><rect x="-20" y="6" width="5" height="12" rx="1.5" fill="var(--ink)" transform=${i === 3 ? 'rotate(32 -17 6)' : ''} /></g>
      <text x="20" y="188" fontSize="15" className="bav7-mu">time →</text></svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 2: concentrate on the exceptions (our own numbers for our own example of 20 branches) ── */
  const DEV = [2, -3, 1, 4, -8, 0, 3, -34, -4, 1, -1, 9, 2, -2, 6, -28, 3, -5, 12, -1];
  const sg = d => d > 0 ? '+' + d + '%' : d < 0 ? '−' + -d + '%' : '0%';
  function Exception({ ar }) {
    const [lim, setLim] = useState(15), n = DEV.filter(d => Math.abs(d) > lim).length;
    return html`<figure className="fig"><div className="fig-stage"><div className="bav7-w" dir="ltr">
      <div className="bav7-g20">${DEV.map((d, j) => html`<div key=${j} className=${Math.abs(d) > lim ? 'bav7-x' : ''}><small>Shop ${j + 1}</small>${sg(d)}</div>`)}</div>
      <label className="bav7-rg"><span>Acceptable difference from the plan</span><b>up to ±${lim}%</b><input type="range" min="3" max="30" step="1" value=${lim} onInput=${e => setLim(+e.target.value)} onChange=${() => {}} aria-label="Acceptable difference from the plan" /></label>
      <p className="bav7-sum">${n === 0 ? 'No exceptions' : n + (n === 1 ? ' exception' : ' exceptions') + ' out of 20 shops'}</p></div></div>
      <${Cap} en=${'Sales against the plan in 20 shops (our own numbers). <b>Principle of exception:</b> the manager concentrates on the red shops only. ' + (lim === 15 ? 'Move the slider.' : lim < 10 ? 'A very narrow limit makes almost everything an exception, so his effort is spread again.' : n < 2 ? 'A limit that is too wide hides a real problem.' : 'The others are close to the plan.')}
        ar=${'مبيعات 20 محل مقارنة بالخطة (أرقام من عندنا). مبدأ الـ <b>exception</b>: المدير يركّز على المحلات الحمرا بس. ' + (lim === 15 ? 'حرّك المؤشر وشوف.' : lim < 10 ? 'لو الحد ضيق جدًا، حاجات كتير هتبقى استثناء ومجهوده هيتوزع تاني.' : n < 2 ? 'لو الحد واسع زيادة، هيخبّي مشكلة حقيقية.' : 'الباقي قريب من الخطة.')} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => setLim(15)}>↻ Reset</button></div></figure>`;
  }

  /* ── section 3: the four steps on the call example (our own example in the notes) ── */
  function Calls({ ar }) {
    const [s, setS] = useState(2), [m, setM] = useState(5), d = m - s, x = d > 0, pc = v => v / 8 * 100 + '%';
    const mn = v => v + (v === 1 ? ' minute' : ' minutes');
    return html`<figure className="fig"><div className="fig-stage"><div className="bav7-w" dir="ltr"><div className="bav7-st">
      <div><i className="bav7-n">1</i><span><b>Set the standard</b>Answer every call within ${mn(s)}.</span></div>
      <div><i className="bav7-n">2</i><span><b>Measure performance</b>Average wait this week: ${mn(m)}.</span></div>
      <div><i className="bav7-n">3</i><span><b>Compare to the standard</b><span className="bav7-tr" style=${{ display: 'block' }}><span className=${x ? 'bav7-x' : ''} style=${{ width: pc(m) }}></span><em style=${{ left: pc(s) }}></em><u style=${{ left: pc(s) }}>standard</u></span>${x ? mn(d) + ' over the standard' : 'Within the standard'}</span></div>
      <div><i className="bav7-n">4</i><span><b>Corrective action, if necessary</b><span className=${'bav7-act ' + (x ? 'bav7-x' : 'bav7-y')}>${x ? 'Solve the problem: add one more employee at the busy hours. Or revise the standard.' : 'Do nothing.'}</span></span></div></div>
      <label className="bav7-rg"><span>Measured average wait</span><b>${m} min</b><input type="range" min="0" max="8" step="1" value=${m} onInput=${e => setM(+e.target.value)} onChange=${() => {}} aria-label="Measured average wait in minutes" /></label>
      <label className="bav7-rg"><span>Standard</span><b>${s} min</b><input type="range" min="1" max="6" step="1" value=${s} onInput=${e => setS(+e.target.value)} onChange=${() => {}} aria-label="Standard in minutes" /></label></div></div>
      <${Cap} en="Our own example. Change the measured wait, or <b>revise the standard</b>, and watch steps 3 and 4." ar="مثال من عندنا. غيّر الانتظار اللي اتقاس، أو <b>راجع المعيار نفسه</b>، وشوف الخطوة 3 و 4 هيحصل فيهم إيه." showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => { setS(2); setM(5); }}>↻ Reset</button></div></figure>`;
  }

  /* ── section 4: the seven boxes and the return line ── */
  function Process({ ar }) {
    const steps = [
      { en: '<b>1. Set Standards.</b> Meaningful standards, accepted by the people doing the measuring and those being measured.', ar: 'الخطوة الأولى <b>Set Standards</b>: معايير ليها معنى، وموافق عليها اللي بيقيس واللي بيتقاس.' },
      { en: '<b>2. Measure Actual Performance.</b> Agree on the aspects to be measured, the degree of accuracy, and who will do it.', ar: 'الخطوة التانية <b>Measure Actual Performance</b>: نتفق هنقيس إيه، وبأي دقة، ومين اللي هيقيس.' },
      { en: '<b>3. Compare Actual Performance to Standards.</b>', ar: 'الخطوة التالتة: نقارن الأداء الفعلي بالمعايير.' },
      { en: '<b>4. Take Corrective Action If Necessary.</b> It brings performance up to the level of the standards.', ar: 'الخطوة الرابعة: ناخد إجراء تصحيحي <b>لو فيه داعي</b>، عشان نرفع الأداء لمستوى المعايير.' },
      { en: 'Three courses of action. First: <b>Do Nothing</b>.', ar: 'قدام المدير تلات اختيارات. الأول: <b>ميعملش حاجة</b>.' },
      { en: 'Second: <b>Solve the Problem</b>.', ar: 'الاختيار التاني: <b>يحل المشكلة</b>.' },
      { en: 'Third: <b>Revise the Standards</b>.', ar: 'الاختيار التالت: <b>يراجع المعايير</b> نفسها.' },
      { en: 'A line joins <b>Revise the Standards</b> back to <b>Set Standards</b>. Draw all <b>seven boxes</b> and this line.', ar: 'فيه خط راجع من <b>Revise the Standards</b> لأول مربع. في الامتحان ارسم <b>السبع مربعات</b> والخط ده.' }
    ];
    const [i, ctl] = useSteps(steps.length, 2800);
    const M = [['1. Set Standards'], ['2. Measure Actual', 'Performance'], ['3. Compare Actual', 'Performance to Standards'], ['4. Take Corrective', 'Action If Necessary']];
    const C = [[4, 82, ['Do', 'Nothing']], [100, 100, ['Solve the', 'Problem']], [210, 100, ['Revise the', 'Standards']]];
    const txt = (x, y, l) => l.map((s, j) => html`<text key=${j} x=${x} y=${y + (j - (l.length - 1) / 2) * 17 + 5} textAnchor="middle" fontSize="14.5" fontWeight="600">${s}</text>`);
    return html`<figure className="fig"><div className="fig-stage"><svg className="bav7-svg" viewBox="0 0 336 344" role="img" aria-label="Set Standards, Measure Actual Performance, Compare Actual Performance to Standards, Take Corrective Action If Necessary; then Do Nothing, Solve the Problem or Revise the Standards, which returns to Set Standards">
      ${M.map((l, j) => html`<g key=${j} className=${pop(i >= j)}>${j > 0 && html`<g><path d=${`M150 ${j * 64 - 14}V${j * 64 + 5}`} className=${'bav7-ln' + (i === j ? ' bav7-on' : '')} />${Head(150, j * 64 + 5, 0, i === j)}</g>`}
        <rect x="50" y=${6 + j * 64} width="200" height="44" rx="6" className=${'bav7-bx' + (i === j || (i === 7 && j === 0) ? ' bav7-on' : '')} />${txt(150, 28 + j * 64, l)}</g>`)}
      ${C.map(([x, w, l], j) => { const c = x + w / 2, on = i === 4 + j; return html`<g key=${j} className=${pop(i >= 4 + j)}><path d=${`M150 242V264H${c}V287`} className=${'bav7-ln' + (on ? ' bav7-on' : '')} />${Head(c, 287, 0, on)}
        <rect x=${x} y="289" width=${w} height="46" rx="6" className=${'bav7-bx' + (on || (i === 7 && j === 2) ? ' bav7-on' : '')} />${txt(c, 312, l)}</g>`; })}
      <g className=${pop(i >= 7)}><path d="M310 312H326V28H254" className="bav7-ln bav7-on" />${Head(253, 28, 90, 1)}</g></svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 5: preventive, concurrent, feedback on a bus trip ── */
  function Time({ ar }) {
    const R = [['Preventive Control', 'Before work is performed', 'Establishes standards to prevent problems', 'checking the bus brakes before the trip'], ['Concurrent Control', 'As work is being performed', 'Measures activity when performed', 'watching the speed during the trip'], ['Feedback Control', 'After work has been performed', 'Measures final activity', "reading the passengers' complaints after the trip"]];
    const steps = [
      { en: '<b>Preventive:</b> it focuses on <b>eliminating predicted problems</b>.', ar: 'النوع الـ <b>preventive</b> بيحصل <b>قبل</b> الشغل، وبيركز على منع المشاكل المتوقعة.' },
      { en: '<b>Concurrent</b> means at the same time as the work.', ar: 'النوع الـ <b>concurrent</b> بيحصل <b>أثناء</b> الشغل، يعني في نفس الوقت.' },
      { en: '<b>Feedback:</b> here managers attempt to take corrective action.', ar: 'النوع الـ <b>feedback</b> بيحصل <b>بعد</b> الشغل، وهنا المديرين بيحاولوا ياخدوا إجراء تصحيحي.' }
    ];
    const [i, ctl] = useSteps(3, 3600), X = [46, 160, 274][i];
    return html`<figure className="fig"><div className="fig-stage"><svg className="bav7-svg" viewBox="0 0 320 118" role="img" aria-label="A bus before, during and after its trip">
      ${['Before', 'During', 'After'].map((w, j) => html`<g key=${j}><rect x=${4 + j * 106} y="4" width="100" height="26" rx="6" className=${'bav7-bx' + (i === j ? ' bav7-on' : '')} /><text x=${54 + j * 106} y="22" textAnchor="middle" fontSize="14.5" fontWeight="700">${w}</text></g>`)}
      <rect x="0" y="92" width="320" height="18" rx="4" fill="var(--graphite)" opacity=".3" /><path d="M8 101H312" stroke="var(--paper)" strokeWidth="2.4" strokeDasharray="12 9" />
      <path d="M107 38V110M213 38V110" stroke="var(--fig-k)" strokeWidth="2" strokeDasharray="4 4" />
      <g className="bav7-ship" style=${{ transform: `translateX(${X}px)` }}><rect x="-36" y="50" width="72" height="38" rx="7" fill="var(--fig-k)" /><path d="M-30 57h14v12h-14zM-11 57h14v12h-14zM8 57h22v12h-22z" fill="var(--paper)" /><circle cx="-20" cy="90" r="8" fill="var(--ink)" /><circle cx="20" cy="90" r="8" fill="var(--ink)" /><circle cx="-20" cy="90" r="3" fill="var(--paper)" /><circle cx="20" cy="90" r="3" fill="var(--paper)" /></g></svg>
      <div className="bav7-w bav7-card" dir="ltr"><b className="bav7-t">${R[i][0]}</b><b>${R[i][1]}</b><br/>${R[i][2]}.<br/>Our example: ${R[i][3]}.</div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 7: four areas and four levels, do not mix them ── */
  const AREAS = [
    ['Physical', 'Inventory management, quality control, equipment control.', 'الموارد المادية: إدارة المخزون، ورقابة الجودة، ورقابة المعدات.'],
    ['Human', 'Selection and placement, training and development, performance appraisal, compensation.', 'الموارد البشرية: الاختيار والتعيين، والتدريب والتطوير، وتقييم الأداء، والأجور.'],
    ['Information', 'Sales and marketing forecasting, environmental analysis, public relations, production scheduling, economic forecasting.', 'المعلومات: توقعات المبيعات والتسويق، وتحليل البيئة، والعلاقات العامة، وجدولة الإنتاج، والتوقعات الاقتصادية.'],
    ['Financial', 'Managing debt, enough cash on hand but not excess cash, collecting receivables and paying bills on time.', 'الموارد المالية: إدارة الديون، وكاش كفاية من غير زيادة، وتحصيل اللي لينا ودفع الفواتير في ميعادها.']];
  const LEVELS = [
    ['Operations', 'The processes used to transform resources into products or services. Example: quality control.', 'مستوى العمليات: العمليات اللي بتحوّل الموارد لمنتجات أو خدمات. مثاله رقابة الجودة.'],
    ['Financial', "The organization's financial resources. Example: monitoring receivables so that customers pay on time.", 'المستوى المالي: موارد المنظمة المالية. مثاله متابعة إن العملاء بيدفعوا في الميعاد.'],
    ['Structural', 'How the elements of the structure are serving their intended purposes. Example: monitoring the administrative ratio.', 'المستوى الهيكلي: هل أجزاء الهيكل بتأدي الغرض منها. مثاله متابعة الـ administrative ratio.'],
    ['Strategic', 'How effectively the corporate, business, and functional strategies help the organization meet its goals.', 'المستوى الاستراتيجي: الاستراتيجيات بتساعد المنظمة توصل لأهدافها لأي درجة.']];
  function Levels({ ar }) {
    const [p, setP] = useState(null), r = p && (p[0] ? LEVELS : AREAS)[p[1]];
    const b = (L, k, j) => html`<button key=${k + '-' + j} aria-pressed=${String(!!p && p[0] === k && p[1] === j)} className=${L[j][0] === 'Financial' ? 'bav7-both' : ''} onClick=${() => setP([k, j])}>${L[j][0]}</button>`;
    return html`<figure className="fig"><div className="fig-stage"><div className="bav7-w" dir="ltr"><div className="bav7-lists"><p>4 areas<br/>of control</p><p>4 levels<br/>of control</p>${[0, 1, 2, 3].map(j => [b(AREAS, 0, j), b(LEVELS, 1, j)])}</div></div></div>
      <${Cap} en=${r ? '<b>' + r[0] + (p[0] ? ' control (level)' : ' (area)') + ':</b> ' + r[1] : 'Tap any box. Only <b>financial</b> (dashed) is in both lists.'} ar=${r ? r[2] : 'اضغط على أي مربع. المالية بس (اللي حواليها خط متقطع) هي اللي في القايمتين.'} showAr=${ar} /></figure>`;
  }

  /* ── section 8: operations control in a bakery ── */
  function Ops({ ar }) {
    const steps = [
      { en: '<b>Preliminary Control</b> monitors the quality or quantity of resources <b>before they actually become part of the system</b>.', ar: 'الشكل الأول <b>Preliminary</b>: بيراقب جودة أو كمية الموارد <b>قبل ما تدخل السيستم</b>.' },
      { en: '<b>Screening Control</b> works <b>during the actual transformation process</b>, and relies heavily on <b>feedback processes</b>.', ar: 'الشكل التاني <b>Screening</b>: بيحصل <b>أثناء التحويل</b> نفسه، وبيعتمد جدًا على feedback وإحنا لسه شغالين.' },
      { en: '<b>Post-Action Control</b> monitors the <b>outputs or results</b> after the transformation process is completed.', ar: 'الشكل التالت <b>Post-Action</b>: بيراقب المخرجات أو النتايج <b>بعد ما التحويل يخلص</b>.' },
      { en: 'The timing matches the time-based types: before, during, after. The word "feedback" in screening does not mean after.', ar: 'التوقيت زي الأنواع التلاتة: قبل وأثناء وبعد. وكلمة feedback في الـ screening مش معناها بعد الشغل.' }
    ];
    const [i, ctl] = useSteps(4, 3800);
    const sv = d => html`<svg viewBox="0 0 56 46" aria-hidden="true">${d}</svg>`, st = { fill: 'none', stroke: 'var(--fig-k)', strokeWidth: 2.4, strokeLinejoin: 'round', strokeLinecap: 'round' };
    const R = [
      [sv(html`<path d="M16 8h24l-4 7c7 8 9 27 2 27H18c-7 0-5-19 2-27z" ...${st} /><path d="M20 15h16M22 28h12" ...${st} />`), 'Resources: the flour arrives', 'Preliminary', 'like preventive'],
      [sv(html`<rect x="6" y="5" width="44" height="36" rx="5" ...${st} /><rect x="13" y="17" width="30" height="18" rx="3" ...${st} /><path d="M19 30c0-8 18-8 18 0z" ...${st} fill="var(--fig-k)" /><path d="M14 11h6M26 11h6M38 11h4" ...${st} />`), 'Transformation: the bread is baking', 'Screening', 'like concurrent'],
      [sv(html`<path d="M6 34c-4-18 48-18 44 0 0 4-44 4-44 0z" ...${st} /><path d="M18 22l5 7M28 20l5 7M38 22l4 6" ...${st} />`), 'Outputs: the finished loaves', 'Post-Action', 'like feedback control']];
    return html`<figure className="fig"><div className="fig-stage"><div className="bav7-w bav7-op" dir="ltr">${R.map((r, j) => [j > 0 && html`<p key=${'a' + j} aria-hidden="true">↓</p>`, html`<div key=${j} className=${i === j ? 'bav7-on' : ''}>${r[0]}<span>${r[1]}<br/><span className=${'bav7-c ' + pop(i >= j)}>${r[2]} Control${i === 3 && html`<em><br/>${r[3]}</em>`}</span></span></div>`])}</div></div>
      <${Cap} en=${steps[i].en + (i === 0 ? ' (Bakery: our own example.)' : '')} ar=${steps[i].ar + (i === 0 ? ' (المخبز مثال من عندنا.)' : '')} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 10: three categories, nine budgets ── */
  const BUD = [
    ['Financial', 'Sources and uses of cash', 'Is it about cash and assets?', 'النوع الـ <b>financial</b>: مصادر الكاش واستخداماته. الكلام عن كاش وأصول.', [['Cash-flow or cash budget', 'All sources of cash income and cash expenditures in monthly, weekly or daily periods'], ['Capital expenditures budget', 'Costs of major assets such as a new plant, machinery, or land'], ['Balance sheet budget', "Forecasts of the organization's assets and liabilities in the event all other budgets are met"]]],
    ['Operating', 'Planned operations in financial terms', 'Is it sales, expenses or profit?', 'النوع الـ <b>operating</b>: العمليات المخططة <b>بالفلوس</b>. الكلام عن مبيعات أو مصاريف أو ربح.', [['Sales or revenue budget', 'Income the organization expects to receive from normal operations'], ['Expenses budget', 'Anticipated expenses for the organization during the coming time period'], ['Profit budget', 'Anticipated differences between sales or revenues and expenses']]],
    ['Non-Monetary', 'Planned operations in non-financial terms', 'Is it hours, space or units?', 'النوع الـ <b>non-monetary</b>: العمليات المخططة <b>من غير فلوس</b>. الكلام عن ساعات أو مساحة أو عدد وحدات.', [['Labor budget', 'Hours of direct labor available for use'], ['Space budget', 'Square feet or meters of space available for various functions'], ['Production budget', 'Number of units to be produced during the coming time period']]]];
  function Budgets({ ar }) {
    const [k, setK] = useState(0), b = BUD[k];
    return html`<figure className="fig"><div className="fig-stage"><div className="bav7-w" dir="ltr"><div className="bav7-tabs" role="group" aria-label="Budget categories">${BUD.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x[0]}</button>`)}</div>
      <div className="bav7-bd">${b[4].map((x, j) => html`<div key=${j}><b>${x[0]}</b>${x[1]}</div>`)}</div></div></div>
      <${Cap} en=${'<b>' + b[0] + ' budget:</b> ' + b[1].toLowerCase() + '. Quick test: ' + b[2]} ar=${b[3]} showAr=${ar} /></figure>`;
  }

  /* ── section 11: the continuum from bureaucratic to clan control ── */
  function Continuum({ ar }) {
    const D = [['Goal of control approach', 'Employee compliance', 'Employee commitment', 'الهدف: التزام بالأوامر، قصاد انتماء والتزام من جوه الموظف.'], ['Degree of formality', 'Strict rules, formal controls, rigid hierarchy', 'Group norms, culture, self-control', 'درجة الرسمية: قواعد صارمة وتسلسل جامد، قصاد أعراف المجموعة والثقافة والرقابة الذاتية.'], ['Performance expectations', 'Directed toward minimum levels of acceptable performance', 'Directed toward enhanced performance above and beyond the minimum', 'توقعات الأداء: الحد الأدنى المقبول، قصاد أداء أعلى من الحد الأدنى.'], ['Organization design', 'Tall structure, top-down influence', 'Flat structure, shared influence', 'تصميم المنظمة: هيكل طويل والتأثير من فوق لتحت، قصاد هيكل مسطح والتأثير مشترك.'], ['Reward system', 'Directed at individual performance', 'Directed at group performance', 'نظام المكافآت: على أداء الفرد، قصاد أداء المجموعة.'], ['Participation', 'Limited and formal', 'Extended and informal', 'المشاركة: محدودة ورسمية، قصاد واسعة وغير رسمية.']];
    const steps = [{ en: 'Two opposite ends of a <b>continuum</b>. Few organizations fall precisely at one extreme; most tend toward one end.', ar: 'طرفين عكس بعض على خط واحد. قليل لما تلاقي منظمة على طرف بالظبط، والأغلب بيميل لطرف منهم.' }, ...D.map((d, j) => ({ en: `Dimension ${j + 1} of 6: <b>${d[0]}</b>.`, ar: d[3] }))];
    const [i, ctl] = useSteps(7, 3400), d = i ? D[i - 1] : ['Two forms of structural control', 'Formal and mechanistic', 'Informal and organic'];
    const nd = (x, y, k) => html`<rect key=${k} x=${x - 8} y=${y - 6} width="16" height="12" rx="2.5" className=${'bav7-bx' + (i === 4 ? ' bav7-on' : '')} />`;
    const tall = [[78, 12], [60, 40], [96, 40], [48, 68], [72, 68], [96, 68], [36, 96], [60, 96], [84, 96], [108, 96]], flat = [[242, 40], [188, 84], [215, 84], [242, 84], [269, 84], [296, 84]];
    return html`<figure className="fig"><div className="fig-stage"><svg className="bav7-svg" viewBox="0 0 320 158" role="img" aria-label="Bureaucratic control has a tall structure, clan control a flat one, at the two ends of a line">
      <path d="M78 12L60 40M78 12L96 40M60 40L48 68M60 40L72 68M96 40V68M48 68L36 96M48 68L60 96M72 68L84 96M96 68L108 96M242 40L188 84M242 40L215 84M242 40V84M242 40L269 84M242 40L296 84" className="bav7-ln" style=${{ strokeWidth: 1.4 }} />
      ${tall.map((p, j) => nd(p[0], p[1], 't' + j))}${flat.map((p, j) => nd(p[0], p[1], 'f' + j))}
      <path d="M12 122H308" className="bav7-ln bav7-on" />${Head(9, 122, 90, 1)}${Head(311, 122, -90, 1)}
      <text x="78" y="148" textAnchor="middle" fontSize="15" className="bav7-k">Bureaucratic</text><text x="242" y="148" textAnchor="middle" fontSize="15" className="bav7-k">Clan</text></svg>
      <div className="bav7-w" dir="ltr"><p className="bav7-dim">${d[0]}</p><div className="bav7-two"><div>${d[1]}</div><div>${d[2]}</div></div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'ba-rudder': Rudder, 'ba-exception': Exception, 'ba-calls': Calls, 'ba-process': Process, 'ba-time-types': Time, 'ba-areas-levels': Levels, 'ba-operations': Ops, 'ba-budgets': Budgets, 'ba-continuum': Continuum });
})();

/* ── part L8 ── */
/* ── part L8 ── */
// Business Administration visuals, Lecture 8 (The Process of Decision Making): scope and manager level, rule or no rule, figure 24 (classical model), satisfying against optimum,
// figure 25 (six steps) in a cafe, the decision tree, the break-even graph, the EOQ curve, big stock against JIT. Everything comes from the lecture's notes; our own examples and numbers say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop } = window.FIGKIT;
  const CSS = `
[data-fig^="ba-"]{ --fig-k:var(--k-ba); --fig-s:var(--s-ba); }
.bav8-svg{ display:block; width:100%; height:auto; max-width:460px !important; margin:0 auto; }
.bav8-svg text{ fill:var(--ink); font-family:var(--body); }
.bav8-svg text.bav8-mu{ fill:var(--graphite); } .bav8-svg text.bav8-k{ fill:var(--fig-k); font-weight:700; } .bav8-svg text.bav8-r{ fill:var(--pen); font-weight:700; } .bav8-svg text.bav8-ok{ fill:var(--ok); font-weight:700; }
.bav8-ln{ fill:none; stroke:var(--graphite); stroke-width:2; } .bav8-ln.bav8-on{ stroke:var(--fig-k); stroke-width:3; }
.bav8-bx{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.5; transition:fill .4s, stroke .4s; } .bav8-bx.bav8-on{ fill:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); stroke:var(--fig-k); stroke-width:2.6; }
.bav8-w{ max-width:460px; margin:0 auto; color:var(--ink); }
.bav8-rg{ display:grid; grid-template-columns:1fr auto; gap:2px 10px; align-items:center; margin:8px 0 0; font-size:.86rem; line-height:1.3; }
.bav8-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:28px; accent-color:var(--fig-s); } .bav8-rg b{ white-space:nowrap; }
.bav8-r2{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:0 14px; align-items:end; } .bav8-r2 .bav8-rg{ line-height:1.2; }
.bav8-sum{ margin:8px 0 0; text-align:center; font-weight:700; font-size:.9rem; line-height:1.4; } .bav8-sum small{ display:block; font-size:.82rem; font-weight:500; }
.bav8-sum .bav8-g{ color:var(--ok); } .bav8-sum .bav8-x{ color:var(--pen); }
.bav8-sit{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:6px; }
.bav8-sit button, .bav8-tabs button{ font:600 .82rem/1.25 var(--body); min-height:40px; padding:5px 6px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.bav8-sit button[aria-pressed="true"], .bav8-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.bav8-tabs{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:6px; margin-bottom:8px; }
.bav8-ask{ margin:10px auto 0; width:fit-content; padding:7px 12px; border:2px solid var(--fig-k); border-radius:9px; background:var(--paper); font-weight:700; font-size:.88rem; line-height:1.3; text-align:center; }
.bav8-yn{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:8px; margin-top:2px; }
.bav8-yn p{ margin:0; text-align:center; font-weight:700; font-size:.86rem; line-height:1.5; color:var(--graphite); }
.bav8-yn div{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:7px 8px; font-size:.82rem; line-height:1.35; text-align:center; transition:border-color .3s, box-shadow .3s, opacity .3s; }
.bav8-yn div b{ display:block; font-size:.88rem; } .bav8-yn div.bav8-on{ border-color:var(--fig-k); box-shadow:0 0 0 1.5px var(--fig-k); } .bav8-yn div.bav8-on b{ color:var(--fig-k); } .bav8-yn div.bav8-dim{ opacity:.6; }
.bav8-cl{ display:grid; gap:2px; }
.bav8-cl > div{ display:grid; grid-template-columns:1.1fr 1fr; gap:8px; align-items:stretch; }
.bav8-cl > div > span{ display:block; border:1.5px solid var(--graphite); border-radius:8px; background:var(--paper); padding:5px 8px; font-size:.82rem; line-height:1.32; }
.bav8-cl > div > span.bav8-as{ border:0; border-left:3px dashed var(--fig-k); border-radius:0; background:none; }
.bav8-cl > div.bav8-on > span{ border-color:var(--fig-k); } .bav8-cl > div.bav8-on > span:first-child{ box-shadow:0 0 0 1.5px var(--fig-k); }
.bav8-cl > p{ margin:0; width:52%; text-align:center; line-height:1; color:var(--graphite); }
.bav8-g20{ display:grid; grid-template-columns:repeat(5, minmax(0,1fr)); gap:5px; }
.bav8-g20 div{ border:1.5px solid var(--line); border-radius:7px; background:var(--paper); text-align:center; padding:4px 0; font:700 .86rem/1.3 var(--body); color:var(--graphite); }
.bav8-g20 div small{ display:block; font-size:.74rem; font-weight:500; }
.bav8-g20 div.bav8-seen{ border-color:var(--fig-k); color:var(--ink); background:color-mix(in srgb, var(--fig-k) 12%, var(--paper)); }
.bav8-g20 div.bav8-win{ border-color:var(--ok); color:var(--ink); background:color-mix(in srgb, var(--ok) 20%, var(--paper)); box-shadow:0 0 0 1.5px var(--ok); }
.bav8-six{ display:grid; gap:4px; margin-top:6px; }
.bav8-six div{ display:grid; grid-template-columns:24px minmax(0,1fr); gap:8px; align-items:center; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:4px 8px; font-size:.86rem; line-height:1.3; color:var(--graphite); }
.bav8-six div i{ width:22px; height:22px; border-radius:50%; text-align:center; font:800 .78rem/22px var(--body); background:var(--paper-2); color:var(--graphite); }
.bav8-six div.bav8-done{ color:var(--ink); } .bav8-six div.bav8-done i{ background:var(--fig-s); color:#fff; } .bav8-six div.bav8-on{ border-color:var(--fig-k); box-shadow:0 0 0 1.5px var(--fig-k); font-weight:700; color:var(--ink); }
.bav8-calc{ margin-top:6px; display:grid; gap:5px; } .bav8-calc div{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:6px 8px; font-size:.82rem; line-height:1.4; text-align:center; } .bav8-calc div b{ font-size:.9rem; }
.bav8-calc div.bav8-win{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); }
.bav8-mv{ transition:transform 1s ease-in-out; }
@media (prefers-reduced-motion: reduce){ .bav8-bx, .bav8-mv, .bav8-yn div{ transition:none; } }
`;
  if (!document.getElementById('bav8-css')) { const s = document.createElement('style'); s.id = 'bav8-css'; s.textContent = CSS; document.head.appendChild(s); }
  const fmt = v => (v < 0 ? '−' : '') + String(Math.abs(Math.round(v))).replace(/\B(?=(\d{3})+$)/g, ',');
  const Range = ({ label, val, ...p }) => html`<label className="bav8-rg"><span>${label}</span><b>${val}</b><input type="range" min=${p.min} max=${p.max} step=${p.step} value=${p.value} onInput=${e => p.set(+e.target.value)} onChange=${() => {}} aria-label=${label} /></label>`;
  const Reset = ({ f }) => html`<div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${f}>↻ Reset</button></div>`;

  /* ── section 1: the broader the scope, the higher the manager (the three decisions are our own examples) ── */
  function Scope({ ar }) {
    const steps = [
      { en: 'Our examples. Ordering paper for <b>one office</b> touches a tiny part of the system: the <b>office manager</b> decides.', ar: 'أمثلة من عندنا. طلب ورق <b>لمكتب واحد</b> بيأثر على جزء صغير جدًا، فالقرار بتاع <b>مدير المكتب</b>.' },
      { en: 'A new machine for <b>one plant</b> touches a bigger part: the <b>plant manager</b> decides.', ar: 'مكنة جديدة <b>لمصنع واحد</b> بتأثر على جزء أكبر، فالقرار بتاع <b>مدير المصنع</b>.' },
      { en: 'Opening a <b>branch abroad</b> affects the whole system: <b>top management</b> decides.', ar: 'فتح <b>فرع بره البلد</b> بيأثر على النظام كله، فالقرار بتاع <b>الإدارة العليا</b>.' },
      { en: '<b>Rule:</b> the <b>broader</b> the scope of a decision, the <b>higher</b> the level of the manager responsible for making it.', ar: 'القاعدة: كل ما الـ scope <b>يوسع</b>، مستوى المدير المسؤول <b>يعلى</b>.' }
    ];
    const [i, ctl] = useSteps(4, 3800), k = Math.min(i, 2), n = [1, 8, 25][k], lit = [2, 1, 0][k];
    const L = [['M76 6L104 50H48Z', 38, 'Top'], ['M44 56H108L132 94H20Z', 81, 'Middle'], ['M16 100H136L156 132H-4Z', 122, 'First-line']];
    const order = [12, 11, 13, 7, 17, 6, 8, 16];
    return html`<figure className="fig"><div className="fig-stage"><svg className="bav8-svg" viewBox="0 0 326 190" role="img" aria-label="A pyramid of management levels beside the part of the management system that the decision affects">
      <g transform="translate(8 0)">${L.map(([d, y, t], j) => html`<g key=${j}><path d=${d} className=${'bav8-bx' + (j === lit ? ' bav8-on' : '')} strokeLinejoin="round" /><text x="76" y=${y} textAnchor="middle" fontSize="15" fontWeight=${j === lit ? 700 : 500}>${t}</text></g>`)}</g>
      <g>${Array.from({ length: 25 }, (_, j) => { const on = n === 25 || order.indexOf(j) >= 0 && order.indexOf(j) < n; return html`<rect key=${j} x=${184 + (j % 5) * 27} y=${8 + Math.floor(j / 5) * 25} width="22" height="20" rx="4" className=${'bav8-bx' + (on ? ' bav8-on' : '')} />`; })}</g>
      <text x="84" y="156" textAnchor="middle" fontSize="15" className="bav8-mu">Who decides?</text><text x="249" y="156" textAnchor="middle" fontSize="15" className="bav8-mu">Scope of decision</text>
      <text x="163" y="182" textAnchor="middle" fontSize="15.5" className="bav8-k">${['Order paper for one office', 'Buy a machine for one plant', 'Open a branch abroad', 'Broader scope → higher level'][i]}</text></svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── sections 3 and 4: is there a ready rule? (all six situations are the book's examples) ── */
  const SIT = [
    ['When to pay bills', 1, 'It happens again and again, so a long-established rule answers it.', 'الموقف بيتكرر دايمًا، فالقاعدة القديمة بترد عليه.'],
    ['Enter a new market', 0, 'It is a novel situation, and the information needed to develop a rule is missing.', 'الموقف جديد، والمعلومات اللي نعمل بيها قاعدة ناقصة.'],
    ['How much inventory to hold', 1, 'Managers have the information they need to create a rule for it.', 'المعلومات موجودة، فالمديرين يقدروا يعملوا ليه قاعدة.'],
    ['Invest in a new technology', 0, 'Managers may not be certain that the action leads to the desired outcome.', 'المدير ممكن ميكونش متأكد إن التصرف ده هيجيب النتيجة المطلوبة.'],
    ['When to order supplies', 1, 'It is part of the day-to-day running of the organization.', 'ده من الشغل اليومي بتاع المنظمة.'],
    ['Start a new business', 0, 'It is non-routine: there are no ready-made decision rules to apply.', 'ده قرار مش روتيني، ومفيش قواعد جاهزة نطبقها.']];
  function RuleOrNot({ ar }) {
    const [k, setK] = useState(null), s = k == null ? null : SIT[k];
    const c = y => s ? (s[1] === y ? 'bav8-on' : 'bav8-dim') : '';
    return html`<figure className="fig"><div className="fig-stage"><div className="bav8-w" dir="ltr">
      <div className="bav8-sit">${SIT.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x[0]}</button>`)}</div>
      <p className="bav8-ask">Is there a ready-made rule?</p>
      <div className="bav8-yn"><p>Yes ↓</p><p>No ↓</p>
        <div className=${c(1)}><b>Programmed</b>Routine, virtually automatic.<br/>Apply the rule.<br/>Error: less likely</div>
        <div className=${c(0)}><b>Non-programmed</b>Unusual or novel.<br/>Intuition or reasoned judgment.<br/>Error: much more likely</div></div></div></div>
      <${Cap} en=${s ? '<b>' + s[0] + ':</b> ' + s[2] : 'Tap one of the book\'s examples and follow it down.'} ar=${s ? s[3] : 'اضغط على مثال من أمثلة الكتاب وشوف هينزل فين.'} showAr=${ar} /></figure>`;
  }

  /* ── section 5: figure (24), three steps and the assumption beside each one ── */
  function Classical({ ar }) {
    const R = [['List the alternative courses of action possible and the consequences of the different alternatives', 'Assumes all information about alternatives is available to managers'],
      ['Rank each alternative from least preferred to most preferred according to personal preferences', 'Assumes managers possess the mental facility to process this information'],
      ['Select the alternative that leads to desired future consequences', 'Assumes that managers know what future course of action is best for the organization']];
    const steps = [
      { en: 'Box 1: <b>list</b>. The assumption beside it: <b>all the information</b> is available.', ar: 'المربع الأول: <b>اكتب</b> كل البدائل ونتايجها. والافتراض جنبه: <b>كل المعلومات</b> متاحة.' },
      { en: 'Box 2: <b>rank</b>. The assumption: managers have the <b>mental facility</b> to process it.', ar: 'المربع التاني: <b>رتّب</b> من الأقل للأكتر تفضيلًا. والافتراض: المدير عنده <b>القدرة العقلية</b> يعالج المعلومات.' },
      { en: 'Box 3: <b>select</b>. The assumption: managers <b>know what is best</b> for the organization.', ar: 'المربع التالت: <b>اختار</b>. والافتراض: المدير <b>عارف إيه الأحسن</b> للمنظمة.' },
      { en: 'If all three were true: <b>optimum decision</b>. March and Simon <b>disagreed</b>.', ar: 'لو التلاتة صح: <b>optimum decision</b>. بس March و Simon <b>اعترضوا</b>.' }
    ];
    const [i, ctl] = useSteps(4, 4200);
    return html`<figure className="fig"><div className="fig-stage"><div className="bav8-w bav8-cl" dir="ltr">${R.map((r, j) => [j > 0 && html`<p key=${'a' + j} className=${pop(i >= j)} aria-hidden="true">↓</p>`,
      html`<div key=${j} className=${pop(i >= j) + (i === j ? ' bav8-on' : '')}><span><b>${j + 1}. </b>${r[0]}</span><span className="bav8-as">${r[1]}</span></div>`])}</div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 6: satisfying against the optimum decision (20 suppliers, our own scores) ── */
  const SCORE = [48, 61, 55, 72, 66, 80, 58, 43, 77, 69, 84, 52, 95, 63, 74, 57, 88, 46, 70, 79];
  function Satisfying({ ar }) {
    const [m, setM] = useState(0), [lim, setLim] = useState(70), best = SCORE.indexOf(Math.max(...SCORE));
    const hit = SCORE.findIndex(s => s >= lim), pick = m ? best : hit, seen = m || hit < 0 ? 20 : hit + 1;
    return html`<figure className="fig"><div className="fig-stage"><div className="bav8-w" dir="ltr">
      <div className="bav8-tabs" role="group" aria-label="Model">${['Administrative', 'Classical'].map((x, j) => html`<button key=${j} aria-pressed=${String(m === j)} onClick=${() => setM(j)}>${x}</button>`)}</div>
      <div className="bav8-g20">${SCORE.map((s, j) => html`<div key=${j} className=${j === pick ? 'bav8-win' : j < seen ? 'bav8-seen' : ''}><small>No. ${j + 1}</small>${j < seen ? s : '?'}</div>`)}</div>
      ${!m && html`<${Range} label="Acceptable score" val=${lim + ' or more'} min=${50} max=${100} step=${5} value=${lim} set=${setLim} />`}
      <p className="bav8-sum">${pick < 0 ? 'Studied 20 of 20: none is acceptable' : `Studied ${seen} of 20. Chosen: No. ${pick + 1}, score ${SCORE[pick]}`}</p></div></div>
      <${Cap} en=${m ? '<b>Optimum:</b> study <b>all 20</b> suppliers and take the best one. It needs all the information, and the ability to process it.' : pick < 0 ? 'The acceptable level is too high for this list. Lower it.' : '<b>Satisfying:</b> stop at the <b>first acceptable</b> supplier. The rest stay unknown (?). Scores are ours.'}
        ar=${m ? 'القرار الـ <b>optimum</b>: ادرس <b>الـ 20 كلهم</b> وخد الأحسن. محتاج كل المعلومات، وقدرة تعالجها.' : pick < 0 ? 'المستوى المقبول عالي على القايمة دي، نزّله شوية.' : 'الـ <b>satisfying</b>: اقف عند <b>أول مورد مقبول</b>، والباقي هيفضل مش معروف (؟). الأرقام من عندنا.'} showAr=${ar} />
      <${Reset} f=${() => { setM(0); setLim(70); }} /></figure>`;
  }

  /* ── section 7: figure (25) on the notes' cafe example ── */
  function SixSteps({ ar }) {
    const N = ['Recognize the need for a decision', 'Generate alternatives', 'Assess alternatives', 'Choose among alternatives', 'Implement the chosen alternative', 'Learn from feedback'];
    const steps = [
      { en: 'Our cafe example: customers <b>leave because of the queue</b>. A decision is needed.', ar: 'مثال الكافيه من عندنا: العملاء <b>بيمشوا بسبب الطابور</b>. يبقى فيه قرار مطلوب.' },
      { en: 'Hire a cashier, add an ordering app, or change nothing.', ar: 'البدائل: نشغّل كاشير، أو نعمل app للطلب، أو منغيّرش حاجة.' },
      { en: 'Compare the <b>cost, time, and effect</b> of each one.', ar: 'نقارن <b>التكلفة والوقت والتأثير</b> لكل بديل.' },
      { en: 'Pick the ordering app. This is step 4, <b>not the end</b>.', ar: 'نختار الـ app. ودي الخطوة الرابعة، <b>لسه مخلصناش</b>.' },
      { en: 'Launch the app and train the staff.', ar: 'نشغّل الـ app وندرّب الموظفين.' },
      { en: '<b>Measure the queue</b> after a month and correct.', ar: 'بعد شهر <b>نقيس الطابور</b> ونصلّح.' }
    ];
    const [i, ctl] = useSteps(6, 3400);
    const man = (x, k) => html`<g key=${k}><circle cx=${x} cy="66" r="7" fill="var(--fig-k)" /><path d=${`M${x - 8} 98V84a8 8 0 0 1 16 0V98Z`} fill="var(--fig-k)" /></g>`;
    const O = ['Cashier', 'App', 'Nothing'], Q = i === 0 ? 6 : 2;
    return html`<figure className="fig"><div className="fig-stage"><svg className="bav8-svg" viewBox="0 0 320 112" role="img" aria-label=${N[i]}>
      ${(i === 0 || i >= 4) && html`<g><path d="M8 100H312" className="bav8-ln" /><rect x="14" y="58" width="64" height="42" rx="5" className="bav8-bx" /><path d="M8 58l8-20h60l8 20z" fill="var(--fig-k)" opacity=".75" /><text x="46" y="84" textAnchor="middle" fontSize="15" fontWeight="700">Cafe</text>
        ${Array.from({ length: Q }, (_, j) => man(104 + j * 26, j))}</g>`}
      ${i === 0 && html`<g><path d="M262 80H296M287 72l10 8-10 8" className="bav8-ln" style=${{ stroke: 'var(--pen)' }} /><text x="279" y="58" textAnchor="middle" fontSize="15" className="bav8-r">leaving</text></g>`}
      ${i >= 1 && i <= 3 && O.map((o, j) => html`<g key=${o} opacity=${i === 3 && j !== 1 ? .4 : 1}><rect x=${4 + j * 106} y="8" width="100" height="96" rx="8" className=${'bav8-bx' + (i === 3 && j === 1 ? ' bav8-on' : '')} /><text x=${54 + j * 106} y=${i === 1 ? 62 : 30} textAnchor="middle" fontSize="15.5" fontWeight="700">${o}</text>
        ${i >= 2 && ['cost', 'time', 'effect'].map((w, r) => html`<g key=${w}><text x=${12 + j * 106} y=${52 + r * 20} fontSize="15" className="bav8-mu">${w}</text>${[0, 1, 2].map(d => html`<circle key=${d} cx=${66 + j * 106 + d * 14} cy=${47 + r * 20} r="5" fill=${d < [[3, 1, 2], [2, 2, 3], [0, 0, 0]][j][r] ? 'var(--fig-k)' : 'none'} stroke="var(--fig-k)" strokeWidth="1.4" />`)}</g>`)}</g>`)}
      ${i >= 4 && html`<g><rect x="184" y="22" width="40" height="70" rx="7" className="bav8-bx bav8-on" /><path d="M192 38h24M192 50h24M192 62h14" className="bav8-ln" /><circle cx="204" cy="82" r="3" fill="var(--fig-k)" />
        ${i === 4 ? html`<text x="236" y="62" fontSize="15" className="bav8-k">live today</text>` : html`<g><path d="M240 88V34M240 88H304" className="bav8-ln" /><path d="M244 40L262 56L280 70L300 78" className="bav8-ln" style=${{ stroke: 'var(--ok)', strokeWidth: 3 }} /><text x="274" y="26" textAnchor="middle" fontSize="15" className="bav8-ok">queue</text></g>`}</g>`}</svg>
      <div className="bav8-w bav8-six" dir="ltr">${N.map((x, j) => html`<div key=${j} className=${i === j ? 'bav8-done bav8-on' : j < i ? 'bav8-done' : ''}><i>${j + 1}</i><span>${x}</span></div>`)}</div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 9: the small decision tree of the notes (our own numbers) ── */
  function Tree({ ar }) {
    const steps = [
      { en: 'The square is the <b>decision</b>: open a branch, or renovate.', ar: 'المربع هو <b>القرار</b>: نفتح فرع، ولا نجدّد المكان؟' },
      { en: 'From each circle come the possible <b>outcomes</b>, with their probabilities and money.', ar: 'من كل دايرة بتطلع <b>النتايج الممكنة</b>، ومع كل نتيجة احتمالها وفلوسها.' },
      { en: 'Multiply each result by its probability, then <b>add</b>. A loss is subtracted.', ar: 'اضرب كل نتيجة في احتمالها، وبعدين <b>اجمع</b>. والخسارة بتتطرح.' },
      { en: 'Choose the bigger estimate. <b>Move the slider</b>: at which chance does the answer change?', ar: 'اختار التقدير الأكبر. <b>حرّك المؤشر</b>: عند أنهي احتمال الإجابة بتتغير؟' }
    ];
    const [i, ctl] = useSteps(4, 3800), [c, setC] = useState(60), p = c / 100, q = (100 - c) / 100, A = c * 1000 - (100 - c) * 300, B = c * 500 + (100 - c) * 200;
    const w = i < 3 ? 0 : A > B ? 1 : A < B ? 2 : 3;
    const leaf = (y, pr, v, bad) => html`<g><path d=${`M158 ${y < 90 ? 48 : 146}L194 ${y}H212`} className="bav8-ln" /><text x="216" y=${y + 5} fontSize="15"><tspan className="bav8-mu">${pr}: </tspan></text><text x="258" y=${y + 5} fontSize="15" className=${bad ? 'bav8-r' : ''} fontWeight="600">${v}</text></g>`;
    return html`<figure className="fig"><div className="fig-stage"><svg className="bav8-svg" viewBox="0 0 330 192" role="img" aria-label="Decision tree: open a branch or renovate, each with two outcomes">
      <path d="M36 97L64 48H146" className=${'bav8-ln' + (w === 1 ? ' bav8-on' : '')} /><path d="M36 97L64 146H146" className=${'bav8-ln' + (w === 2 ? ' bav8-on' : '')} />
      <rect x="12" y="84" width="26" height="26" rx="3" className="bav8-bx bav8-on" /><text x="70" y="40" fontSize="15" fontWeight="700">Open</text><text x="66" y="138" fontSize="15" fontWeight="700">Renovate</text>
      <g className=${pop(i >= 1)}>${leaf(22, p.toFixed(1), '100,000')}${leaf(74, q.toFixed(1), '−30,000', 1)}${leaf(120, p.toFixed(1), '50,000')}${leaf(172, q.toFixed(1), '20,000')}</g>
      <circle cx="152" cy="48" r="11" className="bav8-bx" /><circle cx="152" cy="146" r="11" className="bav8-bx" /></svg>
      <div className="bav8-w" dir="ltr"><div className=${'bav8-calc ' + pop(i >= 2)}><div className=${w === 1 ? 'bav8-win' : ''}>${p.toFixed(1)} × 100,000 − ${q.toFixed(1)} × 30,000<br/><b>Open = ${fmt(A)}</b></div><div className=${w === 2 ? 'bav8-win' : ''}>${p.toFixed(1)} × 50,000 + ${q.toFixed(1)} × 20,000<br/><b>Renovate = ${fmt(B)}</b></div></div>
        ${i === 3 && html`<${Range} label="Chance of the good result" val=${c + '%'} min=${0} max=${100} step=${10} value=${c} set=${setC} />`}
        ${i === 3 && html`<p className="bav8-sum">${w === 1 ? 'The tree prefers opening the branch' : w === 2 ? 'The tree prefers renovating' : 'Equal: the tree does not prefer either'}</p>`}</div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${{ go: ctl.go, replay: () => { setC(60); ctl.replay(); } }} /></figure>`;
  }

  /* ── section 9: the break-even graph (our own numbers) ── */
  function BreakEven({ ar }) {
    const [F, setF] = useState(60000), [P, setP] = useState(50), [V, setV] = useState(30), [Q, setQ] = useState(2000);
    const be = F / (P - V), whole = Number.isInteger(be), rev = P * Q, cost = F + V * Q, pr = rev - cost, X = u => 46 + u / 8000 * 268, Y = m => 146 - m / 400000 * 130;
    const line = (a, b) => { const u = Math.min(8000, (400000 - a) / b); return `M${X(0)} ${Y(a)}L${X(u)} ${Y(a + b * u)}`; }, on = be <= 8000 && P * be <= 400000;
    return html`<figure className="fig"><div className="fig-stage"><svg className="bav8-svg" viewBox="0 -22 330 212" role="img" aria-label="Total revenues and total costs against units sold; they cross at the break-even point">
      <path d=${`M46 10V146H320`} className="bav8-ln" />${[0, 2, 4, 6, 8].map(u => html`<text key=${u} x=${X(u * 1000)} y="164" textAnchor="middle" fontSize="15" className="bav8-mu">${u ? u + 'k' : 0}</text>`)}${[100, 200, 300].map(m => html`<g key=${m}><path d=${`M46 ${Y(m * 1000)}H316`} stroke="var(--line)" /><text x="41" y=${Y(m * 1000) + 5} textAnchor="end" fontSize="15" className="bav8-mu">${m}k</text></g>`)}
      <text x="183" y="184" textAnchor="middle" fontSize="15" className="bav8-mu">units sold</text>
      <path d=${line(F, 0.0001)} stroke="var(--graphite)" strokeWidth="1.8" strokeDasharray="5 5" /><path d=${line(F, V)} fill="none" stroke="var(--pen)" strokeWidth="3" /><path d=${line(0, P)} fill="none" stroke="var(--ok)" strokeWidth="3" />
      <path d=${`M${X(Q)} 146V12`} stroke="var(--fig-k)" strokeWidth="2" strokeDasharray="3 4" />
      ${on && html`<g><path d=${`M${X(be)} ${Y(P * be)}V146`} stroke="var(--ink)" strokeWidth="1.6" /><circle cx=${X(be)} cy=${Y(P * be)} r="6" fill="var(--ink)" stroke="var(--paper)" strokeWidth="2" /></g>`}
      <text x="46" y="-8" fontSize="15" className="bav8-ok">revenues</text><text x="126" y="-8" fontSize="15" className="bav8-r">total costs</text><text x="318" y="-8" textAnchor="end" fontSize="15" className="bav8-mu">- - fixed costs</text></svg>
      <div className="bav8-w" dir="ltr"><p className="bav8-sum">${fmt(F)} ÷ (${P} − ${V}) = ${whole ? '' : 'about '}${fmt(be)} units<small>At ${fmt(Q)} units: ${fmt(rev)} − ${fmt(cost)} = <b className=${pr > 0 ? 'bav8-g' : pr < 0 ? 'bav8-x' : ''}>${pr > 0 ? 'profit ' + fmt(pr) : pr < 0 ? 'loss ' + fmt(-pr) : 'zero, break-even'}</b></small></p>
        <div className="bav8-r2"><${Range} label="Units sold" val=${fmt(Q)} min=${0} max=${8000} step=${250} value=${Q} set=${setQ} /><${Range} label="Selling price" val=${P} min=${40} max=${70} step=${5} value=${P} set=${setP} />
        <${Range} label="Average variable cost" val=${V} min=${10} max=${30} step=${5} value=${V} set=${setV} /><${Range} label="Total fixed costs" val=${fmt(F)} min=${20000} max=${80000} step=${10000} value=${F} set=${setF} /></div></div></div>
      <${Cap} en="Dot = <b>break-even point</b>: revenues = total costs. Right: profit. Left: loss. (Our numbers)" ar="الدايرة هي <b>نقطة التعادل</b>: الإيرادات = التكاليف الكلية. يمينها مكسب وشمالها خسارة. (أرقامنا)" showAr=${ar} />
      <${Reset} f=${() => { setF(60000); setP(50); setV(30); setQ(2000); }} /></figure>`;
  }

  /* ── section 12: the EOQ curve (our own numbers: 1,200 units a year, 50 an order, 3 to carry one unit for a year) ── */
  function Eoq({ ar }) {
    const [Q, setQ] = useState(100), o = 1200 / Q * 50, h = Q / 2 * 3, t = o + h, X = q => 40 + (q - 40) / 460 * 276, Y = c => 172 - c / 1400 * 160;
    const curve = f => { let d = ''; for (let q = 50; q <= 500; q += 10) d += (d ? 'L' : 'M') + X(q).toFixed(1) + ' ' + Y(f(q)).toFixed(1); return d; };
    return html`<figure className="fig"><div className="fig-stage"><svg className="bav8-svg" viewBox="0 0 330 214" role="img" aria-label="Ordering cost falls and carrying cost rises as the order gets bigger; their total is lowest at 200 units">
      <path d="M40 8V172H320" className="bav8-ln" /><text x="46" y="20" fontSize="15" className="bav8-mu">cost a year</text>${[100, 200, 300, 400, 500].map(q => html`<text key=${q} x=${X(q)} y="190" textAnchor="middle" fontSize="15" className="bav8-mu">${q}</text>`)}<text x="180" y="209" textAnchor="middle" fontSize="15" className="bav8-mu">units in each order</text>
      <path d=${curve(q => 60000 / q)} fill="none" stroke="var(--warn)" strokeWidth="2.6" /><path d=${curve(q => 1.5 * q)} fill="none" stroke="var(--pen)" strokeWidth="2.6" /><path d=${curve(q => 60000 / q + 1.5 * q)} className="bav8-ln bav8-on" />
      <path d=${`M${X(Q)} 172V${Y(t)}`} stroke="var(--ink)" strokeWidth="1.8" strokeDasharray="4 4" /><circle cx=${X(Q)} cy=${Y(o)} r="4.5" fill="var(--warn)" /><circle cx=${X(Q)} cy=${Y(h)} r="4.5" fill="var(--pen)" /><circle cx=${X(Q)} cy=${Y(t)} r="6.5" fill=${Q === 200 ? 'var(--ok)' : 'var(--fig-k)'} stroke="var(--paper)" strokeWidth="2" />
      <text x="314" y=${Y(980)} textAnchor="end" fontSize="15" className="bav8-k">total</text><text x="314" y=${Y(400)} textAnchor="end" fontSize="15" className="bav8-r">carrying</text><text x="314" y=${Y(210)} textAnchor="end" fontSize="15" style=${{ fill: 'var(--warn)', fontWeight: 700 }}>ordering</text></svg>
      <div className="bav8-w" dir="ltr"><${Range} label="Units in each order" val=${Q} min=${50} max=${500} step=${25} value=${Q} set=${setQ} />
        <p className="bav8-sum">${'Ordering ' + fmt(o) + ' + carrying ' + fmt(h)} = <span className=${Q === 200 ? 'bav8-g' : ''}>${fmt(o + h)}</span>${Q === 200 && html`<small className="bav8-g">The lowest total: this is the EOQ</small>`}</p></div></div>
      <${Cap} en=${Q === 200 ? 'At 200 units the <b>total</b> of the two costs is the lowest. (Our numbers ‡)' : Q < 200 ? '<b>Small orders:</b> little stock to carry, but you order many times. Move the slider to the lowest total. (Our numbers ‡)' : '<b>Big orders:</b> you order few times, but you carry a lot of stock. Move back to the lowest total. (Our numbers ‡)'}
        ar=${Q === 200 ? 'عند 200 وحدة <b>مجموع</b> التكلفتين أقل حاجة. (أرقام من عندنا ‡)' : Q < 200 ? 'طلبات <b>صغيرة</b>: التخزين قليل بس بتطلب مرات كتير. حرّك لحد أقل مجموع. (أرقام من عندنا ‡)' : 'طلبات <b>كبيرة</b>: بتطلب مرات قليلة بس بتخزّن كتير. ارجع لأقل مجموع. (أرقام من عندنا ‡)'} showAr=${ar} />
      <${Reset} f=${() => setQ(100)} /></figure>`;
  }

  /* ── section 12: big stock on hand against Just-in-Time ── */
  function Jit({ ar }) {
    const steps = [
      { en: '<b>Without JIT:</b> a big stock waits in the plant. This is the <b>excess inventory</b>.', ar: 'من <b>غير JIT</b>: مخزون كبير مستني في المصنع. ده <b>المخزون الزيادة</b>.' },
      { en: '<b>With JIT:</b> stock on hand is minimal. A <b>card</b> tells the previous operation what is needed.', ar: 'مع <b>الـ JIT</b>: المخزون أقل حاجة، و<b>كارت</b> بيبلّغ المرحلة اللي قبلها بالمطلوب.' },
      { en: 'The items move in <b>exactly when needed</b>, in the <b>exact amounts</b>.', ar: 'المواد بتدخل <b>وقت الحاجة بالظبط</b>، و<b>بالكمية المظبوطة</b>.' },
      { en: 'They are used at once: <b>high inventory turnover</b>, short lead times.', ar: 'بتتستخدم على طول: <b>دوران مخزون عالي</b>، ووقت إنتاج قصير.' },
      { en: '<b>Drawback:</b> heavy pressure on the <b>suppliers</b>. They build up their inventories to satisfy sudden demands.', ar: 'العيب: ضغط جامد على <b>الموردين</b>، بيخزّنوا هم عشان يلحقوا الطلبات المفاجئة.' }
    ];
    const [i, ctl] = useSteps(5, 3800);
    const box = (x, y, k, on) => html`<rect key=${k} x=${x} y=${y} width="15" height="15" rx="2.5" className=${'bav8-bx' + (on ? ' bav8-on' : '')} />`;
    const pile = (x, n, on) => Array.from({ length: n }, (_, j) => box(x + (j % 4) * 18, 102 - Math.floor(j / 4) * 18, x + '-' + j, on));
    return html`<figure className="fig"><div className="fig-stage"><svg className="bav8-svg" viewBox="0 0 326 178" role="img" aria-label="Supplier, stock in the plant and production line, with and without just-in-time">
      ${[['Supplier', 6], ['Plant stock', 122], ['Production', 238]].map(([t, x], j) => html`<g key=${t}><rect x=${x - 2} y="28" width="86" height="94" rx="7" className=${'bav8-bx'} style=${(i === 0 && j === 1) || (i === 4 && j === 0) ? { stroke: 'var(--pen)', strokeWidth: 2.6 } : {}} /><text x=${x + 41} y="18" textAnchor="middle" fontSize="15" fontWeight="700">${t}</text></g>`)}
      ${pile(12, i === 4 ? 16 : 4, i === 4)}${pile(128, i === 0 ? 16 : i === 3 ? 0 : i === 2 ? 2 : i === 4 ? 1 : 0, 1)}
      <g transform="translate(279 78)"><circle r="19" fill="none" stroke="var(--fig-k)" strokeWidth="7" strokeDasharray="8 7" /><circle r="13" className="bav8-bx" style=${{ stroke: 'var(--fig-k)' }} /></g>
      ${i === 3 && html`<g>${box(256, 104, 'u1', 1)}${box(278, 104, 'u2', 1)}</g>`}
      <path d="M8 164H318" className="bav8-ln" style=${{ strokeWidth: 1.4 }} />
      ${i === 1 && html`<g><path d="M236 146H92M101 139l-10 7 10 7" className="bav8-ln bav8-on" /><rect x="142" y="130" width="46" height="30" rx="4" fill="var(--hl)" stroke="var(--fig-k)" strokeWidth="1.6" /><text x="165" y="150" textAnchor="middle" fontSize="15" fontWeight="700">2 now</text></g>`}
      ${i !== 1 && html`<g className="bav8-mv" style=${{ transform: `translateX(${[20, 0, 128, 128, 20][i]}px)` }}><rect x="0" y="134" width="40" height="22" rx="3" fill="var(--fig-k)" /><path d="M42 140h12l8 8v8H42z" fill="var(--graphite)" /><circle cx="12" cy="159" r="5.5" fill="var(--ink)" /><circle cx="50" cy="159" r="5.5" fill="var(--ink)" /></g>`}</svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'ba-dec-scope': Scope, 'ba-rule-or-not': RuleOrNot, 'ba-classical': Classical, 'ba-satisfying': Satisfying, 'ba-six-steps': SixSteps, 'ba-dec-tree': Tree, 'ba-breakeven': BreakEven, 'ba-eoq': Eoq, 'ba-jit': Jit });
})();
