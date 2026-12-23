// Head First final revision for Calculus (built on hf.js), English + Egyptian Arabic, same pages in both.
// The whole course in one book, built around the past papers: a self-rating, an animated course map, the anatomy of the finals, a hot list and a
// table of the written problems counted from them, a formula sheet, every lecture in a few dense pages, then the written problems of the papers:
// each type has its recipe, the exam's own problems opened step by step, and a variant with new numbers marked as ours. After that the traps,
// showdowns, an exam corner, an exam-day plan and the bullet points. Every fact comes from the lecture notes; the worked answers follow the site's
// (there is no official key) and were checked by computer; ‡ marks a misprint or a fact that is not in the class files.
(function () {
  const H = window.HF; H.chapters.calc = H.chapters.calc || {};
  const { html, T } = H.K; const { useState, useEffect } = React; const calm = H.K.calm;
  const useAr = () => H.K.useKit().lang === 'ar';
  const tt = (ar, en, a) => ar ? a : en;

  if (!document.getElementById('hf-css-calcF')) {
    const s = document.createElement('style'); s.id = 'hf-css-calcF';
    s.textContent = `
.hfb{ --calcF-1:#2563EB; --calcF-2:#7C3AED; --calcF-3:#0E8F62; --calcF-4:#C26A06; }
@media (prefers-color-scheme: dark){ :root:not([data-theme="light"]) .hfb{ --calcF-1:#82A8FF; --calcF-2:#BC9BF7; --calcF-3:#55D3A6; --calcF-4:#F5B358; } }
:root[data-theme="dark"] .hfb{ --calcF-1:#82A8FF; --calcF-2:#BC9BF7; --calcF-3:#55D3A6; --calcF-4:#F5B358; }
.hfb .hf-calcF-src{ font:700 13px/1.2 var(--body); color:var(--graphite); margin:0; }
.hfb .hf-calcF-rd{ display:grid; gap:2px; }
.hfb .hf-calcF-rd .rw{ display:grid; grid-template-columns:24px 1fr auto; gap:7px; align-items:center; padding:1px 0; border-bottom:1px dotted var(--faint); }
.hfb .hf-calcF-n{ width:23px; height:23px; border-radius:50%; display:inline-grid; place-items:center; font:800 13px/1 var(--body); color:var(--paper); flex:none; }
.hfb .hf-calcF-g1{ background:var(--calcF-1); } .hfb .hf-calcF-g2{ background:var(--calcF-2); } .hfb .hf-calcF-g3{ background:var(--calcF-3); } .hfb .hf-calcF-g4{ background:var(--calcF-4); }
.hfb .hf-calcF-rd .nm{ font:600 13.5px/1.2 var(--body); color:var(--ink); }
.hfb .hf-calcF-rd .bt{ display:flex; gap:3px; }
.hfb .hf-calcF-rd .bt button{ font:700 13px/1 var(--body); height:24px; padding:0 7px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-calcF-rd .bt button.k0[aria-pressed="true"]{ background:var(--hf-red); border-color:var(--hf-red); color:var(--paper); }
.hfb .hf-calcF-rd .bt button.k1[aria-pressed="true"]{ background:var(--calcF-4); border-color:var(--calcF-4); color:var(--paper); }
.hfb .hf-calcF-rd .bt button.k2[aria-pressed="true"]{ background:var(--ok); border-color:var(--ok); color:var(--paper); }
.hfb .hf-calcF-steps{ display:grid; gap:4px; }
.hfb .hf-calcF-steps p{ margin:0; display:grid; grid-template-columns:22px 1fr; gap:7px; font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-calcF-steps p > b:first-child{ font:800 15px/1.2 var(--body); color:var(--hf-k); }
.hfb .hf-calcF-map{ position:relative; height:226px; }
.hfb .hf-calcF-map svg{ position:absolute; left:0; top:0; width:100%; height:100%; overflow:visible; }
.hfb .hf-calcF-stop{ position:absolute; transform:translateX(-50%); width:80px; display:flex; flex-direction:column; align-items:center; gap:3px; background:none; border:0; padding:0; cursor:pointer; color:var(--ink); }
.hfb .hf-calcF-stop .hf-calcF-n{ width:31px; height:31px; font-size:14.5px; border:3px solid var(--paper); box-shadow:0 0 0 2px var(--hf-line); transition:transform .25s; }
.hfb .hf-calcF-stop.on .hf-calcF-n{ transform:scale(1.2); box-shadow:0 0 0 3px var(--hf-line); }
@keyframes hf-calcF-pulse{ 50%{ box-shadow:0 0 0 7px color-mix(in srgb, var(--hf-k) 25%, transparent); } }
.hfb .hf-calcF-stop > span:last-child{ font:600 13px/1.12 var(--body); text-align:center; }
.hfb .hf-calcF-stop.on > span:last-child{ font-weight:800; }
.hfb .hf-calcF-card{ border:2px solid var(--hf-line); border-radius:9px; padding:8px 10px; height:158px; overflow:hidden; background:var(--paper); box-shadow:4px 4px 0 var(--hf-grey2); }
.hfb .hf-calcF-card .hd{ display:flex; align-items:center; gap:7px; margin:0 0 4px; font:800 15px/1.15 var(--body); color:var(--ink); }
.hfb .hf-calcF-card .lb{ font:700 13px/1.2 var(--body); text-transform:uppercase; letter-spacing:.05em; color:var(--graphite); margin:0; }
.hfb .hf-calcF-card .tx{ font-size:14px; line-height:1.33; margin:2px 0 0; color:var(--ink); }
.hfb .hf-calcF-card .pp{ font:700 13px/1.2 var(--body); color:var(--hf-k); margin:4px 0 0; }
.hfb .hf-calcF-legend{ display:flex; flex-wrap:wrap; gap:4px 10px; }
.hfb .hf-calcF-legend span{ display:inline-flex; align-items:center; gap:5px; font:600 13px/1.1 var(--body); color:var(--ink); }
.hfb .hf-calcF-legend i{ width:11px; height:11px; border-radius:50%; display:inline-block; }
.hfb .hf-calcF-tabs{ display:flex; gap:4px; flex-wrap:wrap; }
.hfb .hf-calcF-tabs button{ flex:1 1 0; min-width:0; min-height:32px; padding:3px 6px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); font:700 13px/1.1 var(--body); cursor:pointer; }
.hfb .hf-calcF-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-calcF-tabs button.dn{ border-color:var(--ok); }
.hfb .hf-calcF-dots{ display:flex; justify-content:space-between; gap:3px; padding:4px 2px; }
.hfb .hf-calcF-dots .hf-calcF-n{ opacity:.22; transition:opacity .3s, transform .3s; }
.hfb .hf-calcF-dots .hf-calcF-n.on{ opacity:1; transform:scale(1.12); }
.hfb .hf-calcF-chain{ display:grid; gap:5px; }
.hfb .hf-calcF-chain p{ margin:0; font-size:14px; line-height:1.32; color:var(--ink); padding:5px 9px; border-left:4px solid var(--hf-k); background:var(--hf-grey); border-radius:0 6px 6px 0; }
.hfb .hf-calcF-bar{ display:flex; height:30px; border:2px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-calcF-bar span{ display:grid; place-items:center; font:800 13px/1 var(--body); color:var(--paper); border-left:2px solid var(--paper); white-space:nowrap; overflow:hidden; }
.hfb .hf-calcF-bar span:first-child{ border-left:0; }
.hfb .hf-calcF-qs{ display:grid; gap:5px; }
.hfb .hf-calcF-qs > div{ display:grid; grid-template-columns:50px 1fr; gap:8px; align-items:start; border-bottom:1px dotted var(--faint); padding-bottom:4px; }
.hfb .hf-calcF-qs b.q{ font:800 14px/1.2 var(--body); color:var(--hf-k); }
.hfb .hf-calcF-qs p{ margin:0; font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-calcF-qs p small{ display:block; font-size:13px; color:var(--graphite); line-height:1.3; }
.hfb .hf-calcF-hot{ display:grid; gap:3px; }
.hfb .hf-calcF-hot > div{ display:grid; grid-template-columns:18px 1fr 118px; gap:6px; align-items:center; }
.hfb .hf-calcF-hot .r{ font:800 13px/1 var(--body); color:var(--graphite); text-align:center; }
.hfb .hf-calcF-hot .nm{ font:600 13.5px/1.15 var(--body); color:var(--ink); }
.hfb .hf-calcF-hot .nm small{ font:600 13px/1 var(--body); color:var(--graphite); margin-left:4px; }
.hfb .hf-calcF-hot .bx{ display:flex; align-items:center; gap:4px; }
.hfb .hf-calcF-hot .tr{ flex:none; width:58px; height:13px; background:var(--hf-grey2); border-radius:3px; display:flex; overflow:hidden; }
@keyframes hf-calcF-grow{ from{ transform:scaleX(0); } }
.hfb .hf-calcF-hot .v{ font:800 13px/1 var(--body); color:var(--ink); min-width:18px; }
.hfb .hf-calcF-hot .m{ font:600 13px/1 var(--body); color:var(--graphite); white-space:nowrap; }
.hfb .hf-calcF-hot .sep{ grid-column:1 / -1; border-top:1.5px dashed var(--faint); margin:2px 0; height:0; }
.hfb .hf-calcF-kn{ display:grid; gap:4px; }
.hfb .hf-calcF-kn p{ margin:0; font-size:14px; line-height:1.31; color:var(--ink); padding:3px 0 3px 9px; border-left:3px solid var(--hf-k); }
.hfb .hf-calcF-kn p b{ font-weight:700; }
.hfb .hf-calcF-kn p.ly{ border-left-style:dashed; }
.hfb .hf-calcF-chips{ display:flex; flex-wrap:wrap; gap:4px; }
.hfb .hf-calcF-chips button{ font:600 13px/1.1 var(--body); min-height:30px; padding:4px 8px; border-radius:99px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-calcF-chips button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-calcF-chips button.ok{ background:var(--ok); border-color:var(--ok); color:var(--paper); }
.hfb .hf-calcF-chips button.no{ background:var(--hf-red); border-color:var(--hf-red); color:var(--paper); }
.hfb .hf-calcF-chips button.miss{ border-color:var(--ok); border-style:dashed; }
.hfb .hf-calcF-or{ display:grid; gap:6px; }
.hfb .hf-calcF-or .slots{ display:grid; gap:4px; counter-reset:o; }
.hfb .hf-calcF-or .slots > span{ min-height:32px; display:flex; align-items:center; gap:7px; border:1.5px dashed var(--faint); border-radius:7px; padding:4px 8px; font:600 13.5px/1.25 var(--body); color:var(--ink); }
.hfb .hf-calcF-or .slots > span::before{ counter-increment:o; content:counter(o); flex:none; width:20px; height:20px; border-radius:50%; background:var(--hf-grey2); display:grid; place-items:center; font:800 12px/1 var(--body); }
.hfb .hf-calcF-or .slots > span.f{ border-style:solid; border-color:var(--hf-line); }
.hfb .hf-calcF-or .slots > span.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 11%, var(--paper)); }
.hfb .hf-calcF-or .slots > span.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 9%, var(--paper)); }
.hfb .hf-calcF-meth{ border:2px solid var(--hf-k); border-radius:9px; padding:8px 10px; background:color-mix(in srgb, var(--hf-k) 6%, var(--paper)); }
.hfb .hf-calcF-meth h5{ margin:0 0 4px; font:800 14px/1.1 var(--body); text-transform:uppercase; letter-spacing:.06em; color:var(--hf-k); }
.hfb .hf-calcF-meth ol{ margin:0; padding-left:1.2em; }
.hfb .hf-calcF-meth li{ font-size:14px; line-height:1.32; margin:0 0 2px; color:var(--ink); }
.hfb .hf-calcF-plan{ display:grid; gap:4px; }
.hfb .hf-calcF-plan > div{ display:grid; grid-template-columns:58px 1fr; gap:8px; align-items:center; }
.hfb .hf-calcF-plan b.m{ font:800 18px/1 var(--body); color:var(--hf-k); text-align:center; border:2px solid var(--hf-k); border-radius:7px; padding:5px 0; }
.hfb .hf-calcF-plan p{ margin:0; font-size:14px; line-height:1.3; color:var(--ink); }
.hf-ar .hf-calcF-kn p{ border-left:0; border-right:3px solid var(--hf-k); padding:2px 9px 2px 0; }
.hf-ar .hf-calcF-chain p{ border-left:0; border-right:4px solid var(--hf-k); border-radius:6px 0 0 6px; }
.hf-ar .hf-calcF-hot .nm small{ margin-left:0; margin-right:4px; }
.hf-ar .hf-calcF-meth ol{ padding-left:0; padding-right:1.3em; }
@media (prefers-reduced-motion: reduce){ .hfb .hf-calcF-stop.on.pulse .hf-calcF-n, .hfb .hf-calcF-hot .tr i{ animation:none; } }
.hfb .hf-calcF-hot > div{ grid-template-columns:18px 1fr 112px; }
.hf-ar .hf-calcF-src, .hf-ar .hf-calcF-rd .nm, .hf-ar .hf-calcF-rd .bt button, .hf-ar .hf-calcF-steps p, .hf-ar .hf-calcF-stop > span:last-child, .hf-ar .hf-calcF-card .hd, .hf-ar .hf-calcF-card .lb, .hf-ar .hf-calcF-card .tx, .hf-ar .hf-calcF-card .pp, .hf-ar .hf-calcF-legend span, .hf-ar .hf-calcF-tabs button, .hf-ar .hf-calcF-chain p, .hf-ar .hf-calcF-qs p, .hf-ar .hf-calcF-hot .nm, .hf-ar .hf-calcF-kn p, .hf-ar .hf-calcF-chips button, .hf-ar .hf-calcF-or .slots > span, .hf-ar .hf-calcF-meth li, .hf-ar .hf-calcF-plan p{ font-family:"IBM Plex Sans Arabic", var(--body); letter-spacing:0; text-transform:none; }
.hf-ar .hf-calcF-kn p, .hf-ar .hf-calcF-chain p, .hf-ar .hf-calcF-card .tx, .hf-ar .hf-calcF-qs p, .hf-ar .hf-calcF-meth li, .hf-ar .hf-calcF-plan p, .hf-ar .hf-calcF-steps p{ font-size:13.5px; line-height:1.5; }
/* maths on the page (the same rules as in the lecture books) */
.hfb .hfp math.tml-display{ margin:.28em 0; overflow:hidden; } .hfb .hfp .mw-d{ margin:.2em 0; line-height:1.9; }
.hfb .hfp math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.32em; } .hfb .hfp .hf-mcq math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; } .hfb .hfp .hf-calcF-rp math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; } .hfb .hfp .hf-calcF-rp .w math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.1em; } .hfb .hfp .hf-calcF-tb math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.2em; }
.hfb .hf-calcF-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 6px; background:var(--paper); }
.hfb .hf-calcF-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-calcF-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; }
.hfb .hf-calcF-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-calcF-ex > p, .hf-ar .hf-calcF-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-calcF-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-calcF-tb > span{ padding:4px 7px; font-size:13.8px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; display:flex; align-items:center; }
.hfb .hf-calcF-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-calcF-tb > span.k{ background:var(--hf-grey); font-weight:600; }
.hf-ar .hf-calcF-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-calcF-rp{ display:grid; gap:6px; direction:ltr; }
.hfb .hf-calcF-rp .q{ margin:0; font:600 13.8px/1.35 var(--body); color:var(--ink); } .hfb .hf-calcF-rp .q small{ font:600 12.5px/1 var(--body); color:var(--graphite); }
.hfb .hf-calcF-rp .os{ display:grid; gap:4px; margin-top:3px; }
.hfb .hf-calcF-rp .tf{ display:grid; grid-template-columns:minmax(0,1fr) 112px; gap:8px; align-items:center; } .hfb .hf-calcF-rp .tf .os{ margin:0; }
.hfb .hf-calcF-rp .os button{ font:600 13.5px/1.2 var(--body); min-height:32px; padding:3px 4px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; min-width:0; }
.hfb .hf-calcF-rp .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-calcF-rp .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-calcF-rp .w{ margin:0; min-height:50px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-calcF-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
/* the problems */
.hfb .hf-calcF-pb{ display:grid; gap:7px; }
.hfb .hf-calcF-ask{ border:2px solid var(--hf-line); border-radius:8px; padding:6px 10px; background:var(--hf-grey); }
.hfb .hf-calcF-ask b.pp{ display:block; font:800 13px/1.2 var(--body); color:var(--hf-k); margin-bottom:3px; }
.hfb .hf-calcF-ask p{ margin:0; font-size:14.5px; line-height:1.35; color:var(--ink); }
.hfb .hf-calcF-st{ display:grid; gap:4px; }
.hfb .hf-calcF-st > div{ display:grid; grid-template-columns:20px minmax(0,1fr); gap:7px; border-bottom:1px dotted var(--faint); padding-bottom:3px; }
.hfb .hf-calcF-st .n{ width:19px; height:19px; margin-top:1px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hfb .hf-calcF-st p{ margin:0; font-size:13.8px; line-height:1.34; color:var(--ink); }
.hfb .hf-calcF-st .f{ font-size:13.8px; color:var(--ink); } .hfb .hfp .hf-calcF-st math.tml-display{ margin:.12em 0; } .hfb .hfp .hf-calcF-st .mw-d{ margin:.06em 0; line-height:1.75; }
.hf-ar .hf-calcF-ask b.pp, .hf-ar .hf-calcF-ask p, .hf-ar .hf-calcF-st p{ font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-calcF-st p{ font-size:13.5px; line-height:1.5; }
/* which written problem came when */
.hfb .hf-calcF-ty{ display:grid; grid-template-columns:minmax(0,1fr) repeat(7, 23px); gap:1px 2px; align-items:center; }
.hfb .hf-calcF-ty b.y{ font:800 13px/1.3 var(--body); text-align:center; color:var(--graphite); }
.hfb .hf-calcF-ty .nm{ font:600 13.2px/1.2 var(--body); color:var(--ink); padding:3px 0; }
.hfb .hf-calcF-ty i{ justify-self:center; width:13px; height:13px; border-radius:50%; border:1.5px solid var(--hf-grey2); } .hfb .hf-calcF-ty i.y{ background:var(--hf-k); border-color:var(--hf-k); }
.hf-ar .hf-calcF-ty .nm{ font-family:"IBM Plex Sans Arabic", var(--body); }
/* the sign chart */
.hfb .hf-calcF-sg{ display:grid; border:1.5px solid var(--hf-line); border-radius:7px; overflow:hidden; }
.hfb .hf-calcF-sg > *{ padding:4px 3px; font:600 13px/1.25 var(--body); color:var(--ink); text-align:center; border:0; border-top:1px solid var(--hf-grey2); border-left:1px solid var(--hf-grey2); background:var(--paper); min-width:0; }
.hfb .hf-calcF-sg > b{ background:var(--hf-grey); font-weight:800; }
.hfb .hf-calcF-sg > button{ font:800 18px/1 var(--body); min-height:32px; cursor:pointer; color:var(--hf-hand); }
.hfb .hf-calcF-sg > button.ok{ background:color-mix(in srgb, var(--ok) 14%, var(--paper)); } .hfb .hf-calcF-sg > button.no{ background:color-mix(in srgb, var(--hf-red) 12%, var(--paper)); }
.hf-ar .hf-calcF-sg > *{ font-family:"IBM Plex Sans Arabic", var(--body); }
/* which method */
.hfb .hf-calcF-dk{ display:grid; gap:9px; }
.hfb .hf-calcF-dk .big{ border:2px solid var(--hf-line); border-radius:9px; min-height:92px; display:grid; place-items:center; font-size:19px; background:var(--paper); box-shadow:4px 4px 0 var(--hf-grey2); color:var(--ink); }
.hfb .hf-calcF-dk .ms{ display:grid; grid-template-columns:1fr 1fr; gap:5px; }
.hfb .hf-calcF-dk .ms button{ font:600 13.5px/1.2 var(--body); min-height:36px; padding:4px 6px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-calcF-dk .ms button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-calcF-dk .ms button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-calcF-dk .w{ margin:0; min-height:62px; font-size:14px; line-height:1.4; color:var(--ink); border-left:3px solid var(--hf-k); padding-left:9px; }
.hf-ar .hf-calcF-dk .w{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; } .hf-ar .hf-calcF-dk .w, .hf-ar .hf-calcF-dk .ms button{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-calcF-map .hf-calcF-stop{ width:78px; }
`;
    document.head.appendChild(s);
  }

  /* ── the course: ten lectures in four groups ── */
  const GRP = [null, ['Functions', 'الدوال'], ['Derivatives', 'المشتقات'], ['Integrals', 'التكامل'], ['Equations', 'المعادلات']];
  const LEC = [
    { n: 1, g: 1, en: 'Functions and domains', ar: 'الدوال والـ domain', se: 'Domains', sa: 'الـ domain', pp: ['all seven', 'السبعة كلهم'],
      d: ['Write the domain of any fraction or root, and find f(g(x)) and g(f(x)).', 'تكتب الـ domain لأي كسر أو جذر، وتجيب الدالة المركبة بالاتجاهين.'] },
    { n: 2, g: 1, en: 'Inverse, even and odd, limits', ar: 'العكسية والزوجية والفردية والنهايات', se: 'Inverse, limits', sa: 'العكسية والنهايات', pp: ['none (Midterm 2018/19 did)', 'ولا واحد، بس ميدتيرم 2018/19 سأل'],
      d: ['Switch x and y to get an inverse, and find a limit by factoring and cancelling.', 'تبدّل x و y وتجيب العكسية، وتحسب نهاية بالتحليل والاختصار.'] },
    { n: 3, g: 2, en: 'Lines and the derivative', ar: 'الخطوط والمشتقة', se: 'Lines, power', sa: 'الخطوط والقوة', pp: ['all except 2017/18', 'الكل ما عدا 2017/18'],
      d: ['Write a line from a point and a slope, use the definition of the derivative, and use the power rule.', 'تكتب معادلة خط من نقطة وميل، وتستخدم تعريف المشتقة، وقاعدة القوة.'] },
    { n: 4, g: 2, en: 'Rules of differentiation', ar: 'قواعد التفاضل', se: 'Rules', sa: 'القواعد', pp: ['all except 2023/24 (it hid them inside e and ln)', 'الكل ما عدا 2023/24، وهناك جت جوه الـ e والـ ln'],
      d: ['Pick product, quotient or chain by the last operation, and differentiate an implicit curve.', 'تختار الضرب أو القسمة أو السلسلة من آخر عملية، وتشتق معادلة ضمنية.'] },
    { n: 5, g: 2, en: 'Applications of the derivative', ar: 'تطبيقات المشتقة', se: 'Max and min', sa: 'القمة والقاع', pp: ['all except 2025/26 and 2023/24', 'الكل ما عدا 2025/26 و 2023/24'],
      d: ['Study a curve completely: up, down, maximum, minimum, concavity, inflection.', 'تدرس المنحنى بالكامل: طالع ونازل، وقمة وقاع، والتقعر والانقلاب.'] },
    { n: 6, g: 2, en: 'Exponential and logarithm', ar: 'الأسية واللوغاريتم', se: 'e and ln', sa: 'الـ e والـ ln', pp: ['all except 2022/23', 'الكل ما عدا 2022/23'],
      d: ['Differentiate e and ln of anything, take ln of both sides, and solve a growth problem.', 'تشتق الـ e والـ ln لأي حاجة، وتاخد ln للطرفين، وتحل مسألة نمو.'] },
    { n: 7, g: 3, en: 'Integration', ar: 'التكامل', se: 'Integrals', sa: 'التكامل', pp: ['all seven', 'السبعة كلهم'],
      d: ['Say the table by heart, rewrite before you integrate, and put the limits in.', 'تسمّع الجدول، وتغيّر الشكل قبل ما تكامل، وتعوض بالحدود.'] },
    { n: 8, g: 3, en: 'Area, volume, length, motion', ar: 'المساحة والحجم والطول والحركة', se: 'Area, volume', sa: 'المساحة والحجم', pp: ['all seven', 'السبعة كلهم'],
      d: ['Find where curves meet, then integrate upper minus lower, in pieces if they cross.', 'تجيب نقط التقاطع، وتكامل اللي فوق ناقص اللي تحت، وتقسّم لو بيتقاطعوا.'] },
    { n: 9, g: 3, en: 'Methods of integration', ar: 'طرق التكامل', se: 'Methods', sa: 'الطرق', pp: ['all from 2021/22 on', 'كل اللي من 2021/22 وبعدها'],
      d: ['Look at an integral and name its method: substitution, parts, square, partial fractions.', 'تبص على التكامل وتقول طريقته: تعويض، تجزئة، إكمال مربع، كسور جزئية.'] },
    { n: 10, g: 4, en: 'Differential equations', ar: 'المعادلات التفاضلية', se: 'Diff. equations', sa: 'معادلات تفاضلية', pp: ['none (the Mathematics II final did)', 'ولا واحد، بس فاينل Mathematics II سأل'],
      d: ['Name order, degree and linearity, and solve by separating x from y.', 'تحدد الـ order والـ degree والـ linearity، وتحل بفصل x عن y.'] }
  ];
  const Num = ({ n }) => { const l = LEC[n - 1]; return html`<span className=${'hf-calcF-n hf-calcF-g' + l.g}>${n}</span>`; };

  // How ready am I? One row per lecture, kept with the book's state
  const LV = [['shaky', 'مهزوز'], ['OK', 'نص نص'], ['solid', 'تمام']];
  function Ready() {
    const ar = useAr(), [r, setR] = H.K.useSlot('ready', {});
    return html`<div className="hf-calcF-rd hf-in" role="group" aria-label=${ar ? 'إنت جاهز قد إيه' : 'How ready am I'}>
      ${LEC.map(l => html`<div key=${l.n} className="rw"><${Num} n=${l.n} /><span className="nm">${T(ar ? l.sa : l.se)}</span>
        <span className="bt">${[0, 1, 2].map(k => html`<button key=${k} className=${'k' + k} aria-pressed=${String(r[l.n] === k)} onClick=${() => setR(Object.assign({}, r, { [l.n]: k }))}>${LV[k][ar ? 1 : 0]}</button>`)}</span></div>`)}
    </div>`;
  }
  function ReadySum() {
    const ar = useAr(), [r] = H.K.useSlot('ready', {});
    const sh = LEC.filter(l => r[l.n] === 0).map(l => l.n), done = Object.keys(r).length;
    const msg = !done ? tt(ar, 'Rate every lecture. Nobody is watching.', 'قيّم كل محاضرة. محدش شايفك.')
      : sh.length ? tt(ar, 'Start with: ' + sh.map(n => 'L' + n).join(', '), 'ابدأ بالمهزوز: <bdi dir="ltr">' + sh.map(n => 'L' + n).join(', ') + '</bdi>')
        : tt(ar, 'Nothing shaky. Go to the problems.', 'مفيش مهزوز. روح على المسائل.');
    return html`<p className="hf-hand" key=${msg}>${T(msg)}</p>`;
  }

  // The course map: ten stops on one line, in four colours; tap a stop to see what you must be able to do after it
  const POS = [[13, 0], [38, 0], [62, 0], [87, 0], [87, 1], [62, 1], [38, 1], [13, 1], [13, 2], [38, 2]];
  const ROWY = [16, 92, 168];
  function CourseMap() {
    const ar = useAr(), [pick, setPick] = H.K.useSlot('map', null), [cur, setCur] = useState(pick == null ? 0 : pick);
    const auto = pick == null && !calm();
    useEffect(() => { if (!auto) return; const id = setInterval(() => setCur(c => (c + 1) % 10), 2600); return () => clearInterval(id); }, [auto]);
    const X = x => ar ? 100 - x : x;
    const pts = [[13, 0], [87, 0], [87, 1], [13, 1], [13, 2], [38, 2]].map(([x, r]) => X(x) + ',' + ROWY[r]).join(' ');
    const l = LEC[cur];
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '8px' }}>
      <div className="hf-calcF-map">
        <svg viewBox="0 0 100 226" preserveAspectRatio="none" aria-hidden="true"><polyline points=${pts} fill="none" stroke="var(--hf-line)" strokeWidth="3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" /></svg>
        ${LEC.map((s, i) => html`<button key=${s.n} className=${'hf-calcF-stop' + (i === cur ? ' on' + (auto ? ' pulse' : '') : '')} style=${{ left: X(POS[i][0]) + '%', top: (ROWY[POS[i][1]] - 15) + 'px' }} aria-pressed=${String(i === cur)} onClick=${() => { setCur(i); setPick(i); }}><${Num} n=${s.n} /><span>${ar ? s.sa : s.se}</span></button>`)}
      </div>
      <div className="hf-calcF-card" key=${cur}>
        <p className="hd"><${Num} n=${l.n} />${T(ar ? l.ar : l.en)}</p>
        <p className="lb">${tt(ar, 'After it you must be able to', 'بعدها لازم تعرف')}</p>
        <p className="tx">${T(l.d[ar ? 1 : 0])}</p>
        <p className="pp">${T(tt(ar, 'Finals that asked it: ' + l.pp[0], 'جت في فاينل: ' + l.pp[1]))}</p>
      </div>
    </div>`;
  }

  // The threads that tie the lectures together (the links are ours)
  const THR = [
    { k: [3, 7], n: ['Undo it', 'العكس'],
      t: [['<b>L3</b>: the power goes down by 1 and multiplies.', '<b>L7</b>: the power goes up by 1 and divides.', 'So every integral can be checked: <b>differentiate your answer back</b>.'],
        ['في <bdi>L3</bdi> الأس بيقل واحد ويتضرب قدام.', 'في <bdi>L7</bdi> الأس بيزيد واحد وبنقسم عليه.', 'يعني أي تكامل تقدر تراجعه: <b>اشتق إجابتك</b>.']] },
    { k: [3, 4, 6, 9], n: ['The inside', 'اللي جوه'],
      t: [['<b>L3, L4</b>: the chain rule multiplies by the derivative of the inside.', '<b>L6</b>: the same for ' + tex`e^{g}` + ' and ' + tex`\ln g` + '.', '<b>L9</b>: substitution looks for that factor and takes it away.'],
        ['في <bdi>L3</bdi> و <bdi>L4</bdi> الـ chain rule بتضرب في مشتقة اللي جوه.', 'في <bdi>L6</bdi> نفس الكلام مع ' + tex`e^{g}` + ' و ' + tex`\ln g` + '.', 'في <bdi>L9</bdi> التعويض بيدوّر على العامل ده ويشيله.']] },
    { k: [4, 9], n: ['Two factors', 'ضرب دالتين'],
      t: [['<b>L4</b>: the product rule, ' + tex`(uv)'=u'v+uv'` + '.', '<b>L9</b>: by parts is the same rule, integrated.', 'Integrals have no product rule: open the brackets or go by parts.'],
        ['في <bdi>L4</bdi> قاعدة الضرب: ' + tex`(uv)'=u'v+uv'` + '.', 'في <bdi>L9</bdi> الـ by parts هي نفس القاعدة بعد ما كاملناها.', 'مفيش قاعدة ضرب للتكامل: افتح الأقواس أو امشي by parts.']] },
    { k: [1, 5, 8], n: ['Where they meet', 'نقط التقاطع'],
      t: [['<b>L1</b>: set the two formulas equal to find the meeting points.', '<b>L5</b>: set ' + tex`f'=0` + ' and test one number in each interval.', '<b>L8</b>: the meeting points are the limits, and one test number says who is on top.'],
        ['في <bdi>L1</bdi> بنساوي المعادلتين عشان نجيب نقط التقاطع.', 'في <bdi>L5</bdi> بنساوي المشتقة بصفر ونجرّب رقم من كل فترة.', 'في <bdi>L8</bdi> نقط التقاطع هي الحدود، ورقم واحد يقول مين فوق.']] }
  ];
  function Threads() {
    const ar = useAr(), [k, setK] = H.K.useSlot('thr', 0), th = THR[k];
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '8px' }}>
      <div className="hf-calcF-tabs" role="group" aria-label=${ar ? 'الخيوط' : 'Threads'} style=${{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>${THR.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x.n[ar ? 1 : 0]}</button>`)}</div>
      <div className="hf-calcF-dots" aria-hidden="true">${LEC.map(l => html`<span key=${l.n} className=${'hf-calcF-n hf-calcF-g' + l.g + (th.k.includes(l.n) ? ' on' : '')}>${l.n}</span>`)}</div>
      <div className="hf-calcF-chain" key=${k}>${th.t[ar ? 1 : 0].map((x, j) => html`<p key=${j} className="hf-in">${T(x)}</p>`)}</div>
    </div>`;
  }

  // Anatomy of the final: the real papers' sections and marks
  const B1 = 'var(--calcF-1)', B2 = 'var(--calcF-3)', B3 = 'var(--calcF-4)', B4 = 'var(--calcF-2)';
  const PAPERS = [
    { n: '25/26', tot: 60, s: [['Q1', 30, B1, ['30 choice questions', '30 سؤال اختياري']], ['Q2', 15, B2, ['2 integrals; f(g(x)), g(f(x)) and the domains', 'تكاملين، والدالة المركبة ومعاها الـ domain']], ['Q3', 15, B3, ['3 derivatives', '3 مشتقات']]] },
    { n: '24/25', tot: 60, s: [['Q1', 10, B1, ['10 choice questions', '10 أسئلة اختياري']], ['Q2', 10, B4, ['10 True or False', '10 صح وغلط']], ['Q3', 20, B2, ['Composition and domains (10); 4 integrals (10)', 'الدالة المركبة والـ domain (10)، و 4 تكاملات (10)']], ['Q4', 20, B3, ['4 derivatives (10); full curve study (10)', '4 مشتقات (10)، ودراسة منحنى كاملة (10)']]] },
    { n: '23/24', tot: 60, s: [['Q1', 20, B1, ['20 choice questions', '20 سؤال اختياري']], ['Q2', 10, B2, ['Composition and domains (5); an area (5)', 'الدالة المركبة والـ domain (5)، ومساحة (5)']], ['Q3', 30, B3, ['4 integrals (20); 2 derivatives (10)', '4 تكاملات (20)، ومشتقتين (10)']]] },
    { n: '22/23', tot: 60, s: [['Q1', 15, B1, ['15 choice questions', '15 سؤال اختياري']], ['Q2', 25, B2, ['5 integrals (15); an area (10)', '5 تكاملات (15)، ومساحة (10)']], ['Q3', 20, B3, ['Domains and fog (10); the definition of the derivative (10)', 'الـ domain والـ fog (10)، وتعريف المشتقة (10)']]] },
    { n: '21/22', tot: 60, s: [['Q1', 20, B1, ['20 choice questions', '20 سؤال اختياري']], ['Q2', 15, B4, ['15 True or False', '15 صح وغلط']], ['Q3', 15, B2, ['Composition and domains (10); an implicit tangent (5)', 'الدالة المركبة والـ domain (10)، ومماس ضمني (5)']], ['Q4', 10, B3, ['Full curve study', 'دراسة منحنى كاملة']]] },
    { n: '18/19', tot: 60, s: [['P1', 15, B1, ['Best 10 of 11 choice questions', 'أحسن 10 من 11 سؤال اختياري']], ['P2', 45, B3, ['Three of four essays, 15 marks each: curve study; ln and derivatives; integrals and area; population growth', 'تلاتة من أربع أسئلة مقالي، كل واحد 15: دراسة منحنى، ومشتقات بالـ ln، وتكاملات ومساحة، ونمو السكان']]] },
    { n: '17/18', tot: 95, s: [['P1', 15, B1, ['Best 5 of 6 choice questions', 'أحسن 5 من 6 أسئلة اختياري']], ['P2', 80, B3, ['Four of five essays, 20 marks each. The oldest and hardest paper', 'أربعة من خمس أسئلة مقالي، كل واحد 20. أقدم وأصعب امتحان']]] }
  ];
  function Paper() {
    const ar = useAr(), [k, setK] = H.K.useSlot('paper', 0), P = PAPERS[k];
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-calcF-tabs" role="group" aria-label=${ar ? 'الامتحانات' : 'Papers'} style=${{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }}>${PAPERS.map((x, j) => html`<button key=${j} dir="ltr" aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x.n}</button>`)}</div>
      <p className="hf-calcF-src">${T(tt(ar, '2 hours · ' + P.tot + ' marks', 'ساعتين، و ' + P.tot + ' درجة'))}</p>
      <div className="hf-calcF-bar" dir="ltr" key=${'b' + k}>${P.s.map(x => html`<span key=${x[0]} className="hf-in" style=${{ width: (x[1] / P.tot * 100) + '%', background: x[2] }}>${x[0]} · ${x[1]}</span>`)}</div>
      <div className="hf-calcF-qs" key=${'q' + k}>${P.s.map(x => html`<div key=${x[0]} className="hf-in"><b className="q" style=${{ color: x[2] }}>${x[0]}</b><p>${T(x[3][ar ? 1 : 0])}</p></div>`)}</div>
    </div>`;
  }

  // the hot list: questions per topic in the seven Calculus finals, counted by a script from the papers: [topic, topic in Arabic, lecture, three newest finals, four older finals, how many finals]
  const HOT = [
    ['Integrals: table, algebra', 'تكامل بالجدول أو التبسيط', 'L7', 20, 19, 7],
    ['Domain of a function', 'الـ domain', 'L1', 12, 10, 7],
    ['Lines and slopes', 'الخطوط والميل', 'L3', 16, 2, 4],
    ['Power rule', 'قاعدة القوة', 'L3', 10, 8, 5],
    ['Derivative of e and ln', 'مشتقة الـ e والـ ln', 'L6', 12, 5, 5],
    ['Methods of integration', 'طرق التكامل', 'L9', 9, 7, 5],
    ['Max, min, concavity', 'القمة والقاع والتقعر', 'L5', 2, 12, 5],
    ['Area', 'المساحة', 'L8', 5, 7, 7],
    ['Tangent lines', 'المماس', 'L3, L4', 0, 12, 3],
    ['f(g(x)) and g(f(x))', 'الدالة المركبة', 'L1', 3, 6, 7],
    ['Product, quotient', 'الضرب والقسمة', 'L4', 5, 1, 3],
    ['Volume, length, motion', 'الحجم والطول والحركة', 'L8', 0, 6, 2],
    ['Definition of f ′', 'تعريف المشتقة', 'L3', 1, 2, 3],
    ['Population growth', 'نمو السكان', 'L6', 0, 3, 2]
  ];
  function Hot() {
    const ar = useAr();
    return html`<div className="hf-calcF-hot hf-in">${HOT.map((h, i) => html`<div key=${i}><span className="r">${i + 1}</span><span className="nm">${T(h[ar ? 1 : 0])}</span>
      <span className="bx" dir="ltr"><span className="tr">${[3, 4].map(j => h[j] ? html`<i key=${j} style=${{ width: h[j] * 1.9 + 'px', background: j === 3 ? B1 : B3, animationDelay: calm() ? '0s' : i * 0.05 + 's' }}></i>` : null)}</span><span className="v">${h[3] + h[4]}</span><span className="m">${h[5]}/7</span></span></div>`)}</div>`;
  }

  // which written problem came in which final (17/18 ... 25/26), read off the papers
  const YR = ['17', '18', '21', '22', '23', '24', '25'];
  const TYP = [
    ['Domains, fog, gof', 'الـ domain والمركبة', '1011111'],
    ['Derivative of e or ln', 'مشتقة e أو ln', '1100111'],
    ['Integral: algebra, table', 'تكامل: تبسيط أو جدول', '1101110'],
    ['Product or quotient', 'ضرب أو قسمة', '0100111'],
    ['Integral by parts', 'تكامل by parts', '0001111'],
    ['Full curve study', 'دراسة منحنى', '1110010'],
    ['Area', 'المساحة', '1101100'],
    ['Substitution', 'التعويض', '0000011'],
    ['Completing the square', 'إكمال المربع', '0001100'],
    ['Implicit tangent', 'مماس ضمني', '1010000'],
    ['Logarithmic diff.', 'اشتقاق بالـ ln', '1100000'],
    ['Population growth', 'نمو السكان', '1100000'],
    ['Definition of f ′', 'تعريف المشتقة', '0001000'],
    ['Partial fractions', 'كسور جزئية', '0001000'],
    ['Definite integral', 'تكامل محدد', '0100000'],
    ['Volume, sphere, L’Hospital', 'حجم، كرة، L’Hospital', '1000000']
  ];
  function Types() {
    const ar = useAr();
    return html`<div className="hf-calcF-ty hf-in" dir=${ar ? 'rtl' : 'ltr'}><b></b>${YR.map(y => html`<b key=${y} className="y">${y}</b>`)}
      ${TYP.map((r, i) => html`<${React.Fragment} key=${i}><span className="nm">${T(r[ar ? 1 : 0])}</span>${[...r[2]].map((c, j) => html`<i key=${j} className=${c === '1' ? 'y' : ''}></i>`)}</${React.Fragment}>`)}</div>`;
  }

  /* ── helpers copied from this course's lecture books ── */
  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const noref = s => String(s).replace(/\s*\(L\d[^()]*\)\s*$/, '');
  const shortSrc = s => strip(s).replace(/^Exam /, '').replace(/, Exam /g, ', ').replace(/ Model B/g, ' B');
  const Ex = ({ t, k, children }) => html`<div className=${'hf-calcF-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${[].concat(children).filter(Boolean).map((x, i) => html`<p key=${i}>${typeof x === 'string' ? T(x) : x}</p>`)}</div>`;
  const TB = ({ cols, rows, head }) => html`<div className="hf-calcF-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
  const Kn = ({ items }) => html`<div className="hf-calcF-kn hf-in">${items.map((x, i) => html`<p key=${i}>${T(x)}</p>`)}</div>`;
  // several short questions of the doctors on one page: every one is answered on its own, and the reason of the last tap is shown below
  function Rapid({ id, qs, cols }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null);
    const why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    return html`<div className="hf-calcF-rp hf-in">${qs.map(([q], i) => html`<div key=${i} className=${q.o.length === 2 ? 'tf' : ''}><p className="q">${T((i + 1) + '. ' + q.q)} <small>${shortSrc(q.src)}</small></p>
        <div className="os" style=${{ gridTemplateColumns: `repeat(${q.o.length === 2 ? 2 : cols[i]}, minmax(0,1fr))` }}>${q.o.map((o, j) => html`<button key=${j} className=${p[i] == null ? '' : j === q.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((ar ? 'سؤال ' : 'Question ') + (last + 1) + ': ' + noref(why)) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }

  /* ── the problems: tabs on top (recipe, exam problems, a variant of ours), the solution opens one step at a time ── */
  // a tab: { n: label, from: where it came from, q: the question, s: [[label, formula, ...], ...] } or a recipe { n, r: [...] }
  function Prob({ id, tabs }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id, 0), [o, setO] = H.K.useSlot(id + ':o', {});
    const t = tabs[k], n = o[k] || 0, open = v => setO(Object.assign({}, o, { [k]: v }));
    return html`<div className="hf-calcF-pb hf-in">
      <div className="hf-calcF-tabs" role="group" aria-label=${ar ? 'المسائل' : 'Problems'}>${tabs.map((x, j) => html`<button key=${j} className=${x.s && (o[j] || 0) >= x.s.length ? 'dn' : ''} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${T(x.n)}</button>`)}</div>
      ${t.r ? html`<div className="hf-calcF-meth" key=${'r' + k}><ol>${t.r.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol></div>`
        : html`<div className="hf-calcF-ask" key=${'a' + k}><b className="pp">${T(t.from)}</b><p dir=${t.ours && ar ? 'rtl' : 'ltr'}>${T(t.q)}</p></div>
      ${n ? html`<div className="hf-calcF-st" key=${'s' + k}>${t.s.slice(0, n).map((x, i) => html`<div key=${i} className="hf-in"><span className="n">${i + 1}</span><div>${x[0] ? html`<p>${T(x[0])}</p>` : null}${x.slice(1).map((f, j) => html`<div key=${j} className="f" dir="ltr" dangerouslySetInnerHTML=${{ __html: f }}></div>`)}</div></div>`)}</div>` : null}
      ${n < t.s.length ? html`<div className="hf-row"><button className="hf-btn solid" onClick=${() => open(n + 1)}>${n ? (ar ? 'اعرض الخطوة اللي بعدها' : 'Show the next step') : (ar ? 'اعرض أول خطوة' : 'Show the first step')}</button><button className="hf-btn" onClick=${() => open(t.s.length)}>${ar ? 'اعرض الحل كله' : 'Show all of it'}</button></div>` : null}`}
    </div>`;
  }

  // put the steps in order
  function Order({ id, steps, mix }) {
    const ar = useAr(), [seq, setSeq] = H.K.useSlot(id, []), [ck, setCk] = H.K.useSlot(id + ':c', false);
    const left = mix.filter(i => !seq.includes(i)), right = seq.filter((x, i) => x === i).length;
    return html`<div className="hf-calcF-or hf-in">
      <div className="slots">${steps.map((s, i) => { const x = seq[i]; return html`<span key=${i} className=${(x != null ? 'f' : '') + (ck && x != null ? (x === i ? ' ok' : ' no') : '')}>${x != null ? T(steps[x]) : ''}</span>`; })}</div>
      <div className="hf-calcF-chips">${left.map(i => html`<button key=${i} onClick=${() => { setCk(false); setSeq(seq.concat(i)); }}>${T(steps[i])}</button>`)}</div>
      <div className="hf-row">
        <button className="hf-btn solid" disabled=${seq.length < steps.length} onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button>
        <button className="hf-btn" onClick=${() => { setSeq(steps.map((_, i) => i)); setCk(true); }}>${ar ? 'اعرض الترتيب' : 'Show the order'}</button>
        <button className="hf-btn" disabled=${!seq.length} onClick=${() => { setSeq([]); setCk(false); }}>${ar ? 'امسح' : 'Clear'}</button>
        ${ck && html`<span className="hf-score"><bdi>${right} / ${steps.length}</bdi></span>`}
      </div></div>`;
  }

  // the sign chart to fill: tap a cell to turn it to + or −; Check shows the values and what they mean
  function Signs({ id, parts }) {
    const ar = useAr(), [v, setV] = H.K.useSlot(id, {}), [ck, setCk] = H.K.useSlot(id + ':c', false);
    const all = parts.flatMap((p, a) => p.cols.map((c, i) => [a + '-' + i, c[3]])), right = all.filter(([k, s]) => v[k] === s).length;
    const tap = k => { setCk(false); setV(Object.assign({}, v, { [k]: v[k] === '+' ? '−' : '+' })); };
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '8px' }}>${parts.map((p, a) => html`<div key=${a} className="hf-calcF-sg" dir="ltr" style=${{ gridTemplateColumns: '58px repeat(' + p.cols.length + ', minmax(0,1fr))' }}>
        <b>${T(p.h)}</b>${p.cols.map((c, i) => html`<b key=${i}>${T(c[0])}</b>`)}
        <span>${ar ? 'جرّب' : 'test'}</span>${p.cols.map((c, i) => html`<span key=${i}>${T(tex`x=` + '<bdi>' + c[1] + '</bdi>')}</span>`)}
        <span>${ar ? 'الإشارة' : 'sign'}</span>${p.cols.map((c, i) => { const k = a + '-' + i, x = v[k]; return html`<button key=${i} aria-label=${'Sign ' + (a + 1) + '.' + (i + 1)} className=${ck && x ? (x === c[3] ? 'ok' : 'no') : ''} onClick=${() => tap(k)}>${x || '?'}</button>`; })}
        ${ck ? html`<span>${ar ? 'القيمة' : 'value'}</span>${p.cols.map((c, i) => html`<span key=${i}><bdi>${c[2]}</bdi></span>`)}<span>${ar ? 'يعني' : 'so'}</span>${p.cols.map((c, i) => html`<span key=${i} dir=${ar ? 'rtl' : 'ltr'}>${T(c[4][ar ? 1 : 0])}</span>`)}` : null}
      </div>`)}
      <div className="hf-row">
        <button className="hf-btn solid" disabled=${!Object.keys(v).length} onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button>
        <button className="hf-btn" onClick=${() => { const o = {}; all.forEach(([k, s]) => { o[k] = s; }); setV(o); setCk(true); }}>${ar ? 'اعرض الإجابة' : 'Show the answer'}</button>
        ${ck && html`<span className="hf-score"><bdi>${right} / ${all.length}</bdi></span>`}
      </div></div>`;
  }

  // Which method? One integral at a time
  const MET = [['Algebra or table', 'تبسيط أو جدول'], ['Substitution', 'التعويض'], ['By parts', 'الـ by parts'], ['Complete the square', 'إكمال المربع'], ['Partial fractions', 'كسور جزئية'], ['Trig identity', 'متطابقة trig']];
  function Deck({ id, cards }) {
    const ar = useAr(), [i, setI] = H.K.useSlot(id + ':i', 0), [p, setP] = H.K.useSlot(id, {});
    const c = cards[i], x = p[i], right = cards.filter((q, j) => p[j] === q[1]).length;
    return html`<div className="hf-calcF-dk hf-in">
      <p className="hf-calcF-src">${T(tt(ar, 'Integral ' + (i + 1) + ' of ' + cards.length + (c[4] ? ' · ' + c[4] : ''), 'التكامل ' + (i + 1) + ' من ' + cards.length + (c[4] ? '، <bdi dir="ltr">' + c[4] + '</bdi>' : '')))}</p>
      <div className="big" dir="ltr" key=${i} dangerouslySetInnerHTML=${{ __html: c[0] }}></div>
      <div className="ms">${MET.map((m, j) => html`<button key=${j} className=${x == null ? '' : j === c[1] ? 'ok' : j === x ? 'no' : ''} aria-pressed=${String(x === j)} onClick=${() => { if (x == null) setP(Object.assign({}, p, { [i]: j })); }}>${T(m[ar ? 1 : 0])}</button>`)}</div>
      <p className="w">${T(x == null ? tt(ar, 'Say the method before you tap.', 'قول الطريقة قبل ما تدوس.') : c[ar ? 3 : 2])}</p>
      <div className="hf-row"><button className="hf-btn" disabled=${!i} onClick=${() => setI(i - 1)}>${ar ? 'اللي قبله' : 'Back'}</button><button className="hf-btn solid" disabled=${i === cards.length - 1} onClick=${() => setI(i + 1)}>${ar ? 'اللي بعده' : 'Next'}</button><span className="hf-score"><bdi>${right} / ${cards.length}</bdi></span></div>
    </div>`;
  }

  H.chapters.calc.final = {
    title: 'Same Problems, New Numbers', kicker: 'Final revision', run: 'final revision',
    ar: { title: 'نفس المسائل بأرقام جديدة', kicker: 'المراجعة النهائية', run: 'المراجعة النهائية' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      // the doctors' questions of any lecture; the pattern sees the text without spaces and tags, then | and the source
      const norm = s => strip(s).replace(/[\s\u2061]+/g, '');
      const AQ = n => ((window.AR && window.AR.calc && window.AR.calc.lectures && window.AR.calc.lectures[n]) || {}).quiz || [];
      const get = (n, re) => { const l = kit.course.lectures.find(l => l.n === n), i = l.quiz.findIndex(x => x.src && re.test(norm(x.q) + '|' + norm(x.src))), q = l.quiz[i], a = AQ(n)[i]; return q ? [Object.assign({}, q, { o: q.o.map(o => [o[0], noref(o[1])]) }), a && a.map(noref)] : null; };
      const mq = (id, n, re) => { const g = get(n, re); return g && html`<${MCQ} id=${id} q=${g[0]} why=${g[1]} />`; };
      const wide = q => { const m = Math.max(...q.o.map(o => norm(o[0]).length)); return m <= 6 ? 4 : m <= 15 ? 2 : 1; };
      const rq = (id, ...res) => { const qs = res.map(([n, re]) => get(n, re)).filter(Boolean); return html`<${Rapid} id=${id} qs=${qs} cols=${qs.map(g => wide(g[0]))} />`; };
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const p = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const watch = (en, ar) => html`<${Box} kind="watch">${S(en, ar)}</${Box}>`;
      const exam = (el, title) => html`<${Box} kind="exam" title=${title}>${el}</${Box}>`;
      const ex = (h, lines, k) => html`<${Ex} t=${h} k=${k}>${lines}</${Ex}>`;
      const sec = n => t('L' + n + ' · ' + LEC[n - 1].en, 'محاضرة ' + n + ' · ' + LEC[n - 1].ar);
      const know = n => html`<${H2}>${t('L' + n + ': you must know', 'محاضرة ' + n + ': لازم تعرف')}</${H2}>`;
      // a tab of the problems: st = one step (words, then its formulas), F = an exam problem, V = a variant of ours, R = the recipe
      const st = (en, ar, ...f) => [A ? ar : en].concat(f);
      const F = (n, y, w, q, s) => ({ n, from: t((/^Mid/.test(y) ? '' : 'Final ') + y + ' · ' + w, (/^Mid/.test(y) ? 'ميدتيرم ' : 'فاينل ') + '<bdi dir="ltr">' + y.replace('Midterm ', '') + ' · ' + w + '</bdi>'), q, s });
      const V = (q, s, qa) => ({ n: t('ours', 'من عندنا'), from: t('Our variant, new numbers', 'تدريب من عندنا بأرقام جديدة'), ours: !!qa, q: A && qa ? qa : q, s });
      const R = (en, ar) => ({ n: t('Recipe', 'الوصفة'), r: A ? ar : en });
      const M2 = (n, w, q, s) => ({ n, from: t('Mathematics II final 2022/23 · ' + w, 'فاينل Mathematics II، <bdi dir="ltr">2022/23 · ' + w + '</bdi>'), q, s });
      return [
        /* ── how to use, opener, map ── */
        page(html`
          <${H2}>${t('How to use this book', 'إزاي تستخدم الكتاب ده')}</${H2}>
          <div className="hf-calcF-steps hf-in">
            <p><b>1</b><span>${X('<b>Rate yourself</b> below, one tap per lecture.', '<b>قيّم نفسك</b> تحت، دوسة لكل محاضرة.')}</span></p>
            <p><b>2</b><span>${X('<b>Hot list</b>, then the formula sheet.', '<b>الـ hot list</b>، وبعدها ورقة القوانين.')}</span></p>
            <p><b>3</b><span>${X('<b>Lectures</b>, the shaky ones first.', '<b>المحاضرات</b>، والمهزوز الأول.')}</span></p>
            <p><b>4</b><span>${X('<b>The problems</b>, with a pen. Then the exam corner.', '<b>المسائل</b> بالقلم، وبعدها ركن الامتحان.')}</span></p>
          </div>
          <${Ready} />
          <${ReadySum} />`, t('How to use this book', 'إزاي تستخدم الكتاب')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">★</span><span className="t">${A ? html`المراجعة النهائية<br/>التفاضل والتكامل` : html`Final revision<br/>Calculus`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Same Problems, New Numbers', 'نفس المسائل بأرقام جديدة')}</${H1}></div>
          <${Talk} who="dev">${X('Ten lectures, and hundreds of formulas. Where do I even start?', 'عشر محاضرات ومئات القوانين. أبدأ منين بس؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('With the papers. Seven Calculus finals, and the written part keeps asking the <b>same problems</b>. One composition question came word for word in two finals and two midterms.', 'من الامتحانات. معانا سبع فاينالات، والمقالي بيكرر <b>نفس المسائل</b>. فيه سؤال دالة مركبة جه بالنص في فاينالين وميدتيرمين.')}</${Talk}>
          <${Talk} who="curve">${X('So learn each <b>recipe</b> once, then only the numbers change.', 'يبقى احفظ كل <b>وصفة</b> مرة، وبعد كده الأرقام بس اللي بتتغير.')}</${Talk}>`, t('Opener', 'البداية')),

        page(html`
          <${H2}>${t('The big picture: ten stops', 'الصورة الكبيرة: عشر محطات')}</${H2}>
          <div className="hf-calcF-legend hf-in">${[1, 2, 3, 4].map(g => html`<span key=${g}><i className=${'hf-calcF-g' + g}></i>${GRP[g][A ? 1 : 0]}</span>`)}</div>
          <${CourseMap} />
          <${Hand} arrow="up">${t('tap a stop', 'دوس على محطة')}</${Hand}>`, t('The big picture', 'الصورة الكبيرة')),

        page(html`
          <${H2}>${t('How the ideas connect', 'الأفكار مربوطة ببعض إزاي')}</${H2}>
          ${p('Four threads run through the course. Pick one and see which lectures light up.', 'فيه أربع خيوط ماشيين في المادة. اختار واحد وشوف أنهي محاضرات بتنوّر.')}
          <${Threads} />
          <${Grow} />
          <${Hand}>${t('the threads are ours, the facts are from the lectures', 'الربط من عندنا، والمعلومات من المحاضرات')}</${Hand}>`),

        /* ── anatomy ── */
        page(html`
          <${H2}>${t('Anatomy of the final', 'تشريح الفاينل')}</${H2}>
          ${p('Seven Calculus finals. The last five all have <b>2 hours and 60 marks</b>: choices first, then written problems. Tap a paper.', 'معانا سبع فاينالات. آخر خمسة كلهم <b>ساعتين و 60 درجة</b>: الاختياري الأول وبعده المقالي. دوس على امتحان.')}
          <${Paper} />`, t('Anatomy of the final', 'تشريح الفاينل')),

        page(html`
          <${H2}>${t('The hot list', 'الـ hot list')}</${H2}>
          ${p('Questions in the seven finals, counted from the papers. <b>Blue</b>: the three newest. <b>Orange</b>: the four older. Last number: in how many finals.', 'عدد الأسئلة في السبع فاينالات، معدودة من الورق. <b>الأزرق</b> أحدث تلاتة، <b>والبرتقالي</b> الأربعة الأقدم. وآخر رقم: جه في كام فاينل.')}
          <${Hot} />`),

        page(html`
          <${H2}>${t('Which written problem, which year?', 'أنهي مسألة مقالي في أنهي سنة؟')}</${H2}>
          <${Types} />
          <${Hand}>${t('17 = final 2017/18, 25 = final 2025/26', 'الرقم هو أول سنة: يعني 25 هو فاينل 2025/26')}</${Hand}>`),

        page(html`
          <${H2}>${t('Printed wrong: do not trust the choices', 'مطبوع غلط: ماتصدقش الاختيارات')}</${H2}>
          ${p('Two questions of final 2021/22 have <b>no right choice</b>. Solve first, then look. In the exam write your working and the true value.', 'فيه سؤالين في فاينل 2021/22 <b>مفيش فيهم اختيار صح</b>. حل الأول وبعدين بص. وفي الامتحان اكتب خطواتك والقيمة الصح.')}
          <${Prob} id="bad1" tabs=${[
            F('Q1.10', '2021/22', 'Q1.10', 'The slope of the tangent line to the curve ' + tex`f(x)=3\sin^{-1}x-4x` + ' at ' + tex`x=0` + '. Choices: −4, −3, 7, 5.', [
              st('Differentiate, then put 0.', 'اشتق وبعدين عوّض بصفر.', texd`f'(x)=\frac{3}{\sqrt{1-x^2}}-4`, texd`f'(0)=3-4=-1`),
              st('The value is −1 and it is <b>not listed</b>. The site marks 7 only because ' + tex`3+4=7` + ' would be right for ' + tex`+4x` + ', as in the next question.', 'القيمة <bdi dir="ltr">−1</bdi> و<b>مش موجودة</b>. الموقع معلّم على 7 بس لأن ' + tex`3+4=7` + ' تبقى صح لو كانت ' + tex`+4x` + ' زي السؤال اللي بعده.')]),
            F('Q1.19', '2021/22', 'Q1.19', 'Evaluate ' + tex`\int_0^1\frac{e^x}{\sqrt{e^{2x}+1}}\,dx` + '. Choices: ½, ¼, ⅓, 4.', [
              st('Substitute ' + tex`u=e^x` + ': the limits become 1 and e.', 'عوّض بـ ' + tex`u=e^x` + ': الحدود بقت 1 و e.', texd`\int_1^e\frac{du}{\sqrt{u^2+1}}`, texd`=\sinh^{-1}e-\sinh^{-1}1`, texd`\approx0.844`),
              st('It is <b>not listed</b>. The site marks ½ only because it is the nearest number, not because it is the value.', 'الرقم ده <b>مش موجود</b>. الموقع معلّم على ½ بس لأنه الأقرب، مش لأنه القيمة.')])]} />
`),

        page(html`
          <${H2}>${t('Four more that need care', 'أربعة كمان محتاجين تركيز')}</${H2}>
          <${Kn} items=${A ? [
            'ميدتيرم 2018/19 سؤال 6: مشتقة ' + tex`\frac{2}{x^2+1}+\frac1\pi` + ' الصح هي ' + tex`\frac{-4x}{(x^2+1)^2}` + '، بس الورقة طابعة ' + tex`(x+1)^2` + ' في كل الاختيارات. المقصود الاختيار الأول، واكتب الصح جنبه.',
            'فاينل 2022/23 سؤال 1.6: الـ domain لـ ' + tex`\sqrt{4-x}+\frac{2}{x+1}` + '. القوس بعد الـ 4 <b>مش واضح في الصورة</b>. الحل هو ' + tex`(-\infty,4]\setminus\{-1\}` + ' لأن الـ 4 مسموحة، وده الاختيار الوحيد القريب منه.',
            'فاينل 2024/25 سؤال 1.1: تكامل ' + tex`\frac1x` + '. الاختيار ' + tex`\ln3x+c` + ' مش غلط رياضيًا لأنه فرق ثابت بس. الإجابة القياسية ' + tex`\ln x+c` + '.',
            'فاينل 2025/26 سؤال 1.9: تعريف المشتقة "عند a" مطبوع بـ x في كل الاختيارات. اختار اللي فيه ' + tex`\lim_{h\to0}` + ' والمقام h.'
          ] : [
            '<b>Midterm 2018/19 Q6</b>: the derivative of ' + tex`\frac{2}{x^2+1}+\frac1\pi` + ' is ' + tex`\frac{-4x}{(x^2+1)^2}` + ', but every choice prints ' + tex`(x+1)^2` + '. Choice a is meant, but "None of all" could be defended. Write the right formula too.',
            '<b>Final 2022/23 Q1.6</b>: the domain of ' + tex`\sqrt{4-x}+\frac{2}{x+1}` + '. The bracket after 4 is <b>blurred in the photo</b>. Solved, it is ' + tex`(-\infty,4]\setminus\{-1\}` + ': only one choice can mean that.',
            '<b>Final 2024/25 Q1.1</b>: for ' + tex`\int\frac1x\,dx` + ' the choice ' + tex`\ln3x+c` + ' is not false: it differs by a constant. The standard one is ' + tex`\ln x+c` + '.',
            '<b>Final 2025/26 Q1.9</b>: the definition "at x = a" is printed with x in every choice. Take the one with ' + tex`\lim_{h\to0}` + ' and h below.'
          ]} />
          <${Hand}>${t('there is no official key', 'مفيش مفتاح إجابة رسمي')}</${Hand}>`),

        /* ── formula sheet ── */
        page(html`
          <${H1}>${t('Formula sheet: powers, e, ln', 'ورقة القوانين: القوة والـ e والـ ln')}</${H1}>
          <${TB} head=${true} cols="0.8fr 1.1fr 1.2fr" rows=${[[t('function', 'الدالة'), t('derivative', 'المشتقة'), t('integral (+ c)', 'التكامل (ومعاه c)')],
            [tex`x^n`, tex`nx^{n-1}`, tex`\frac{x^{n+1}}{n+1}`], [tex`\frac1x`, tex`-\frac{1}{x^2}`, tex`\ln|x|`], [tex`\sqrt x`, tex`\frac{1}{2\sqrt x}`, tex`\frac23x^{3/2}`],
            [tex`e^x`, tex`e^x`, tex`e^x`], [tex`e^{kx}`, tex`ke^{kx}`, tex`\frac1ke^{kx}`], [tex`a^x`, tex`a^x\ln a`, tex`\frac{a^x}{\ln a}`], [tex`\ln x`, tex`\frac1x`, tex`x\ln x-x`]]} />
          ${p('The power rule for integrals needs ' + tex`n\ne-1` + '; for ' + tex`n=-1` + ' the answer is ' + tex`\ln|x|` + '.', 'قاعدة القوة في التكامل شرطها ' + tex`n\ne-1` + '، ولو ' + tex`n=-1` + ' الناتج ' + tex`\ln|x|` + '.')}`, t('Formula sheet', 'ورقة القوانين')),

        page(html`
          <${H2}>${t('Trig and hyperbolic', 'الـ trig والـ hyperbolic')}</${H2}>
          <${TB} head=${true} cols="0.8fr 1.1fr 1.2fr" rows=${[[t('function', 'الدالة'), t('derivative', 'المشتقة'), t('integral (+ c)', 'التكامل (ومعاه c)')],
            [tex`\sin x`, tex`\cos x`, tex`-\cos x`], [tex`\cos x`, tex`-\sin x`, tex`\sin x`], [tex`\tan x`, tex`\sec^2x`, tex`-\ln|\cos x|`], [tex`\cot x`, tex`-\csc^2x`, tex`\ln|\sin x|`],
            [tex`\sinh x`, tex`\cosh x`, tex`\cosh x`], [tex`\cosh x`, tex`\sinh x`, tex`\sinh x`]]} />
          <${TB} cols="1.1fr 1fr" rows=${[[tex`\int\sec^2x\,dx`, tex`\tan x+c`], [tex`\int\csc^2x\,dx`, tex`-\cot x+c`], [tex`\int\sec x\tan x\,dx`, tex`\sec x+c`], [tex`\int\csc x\cot x\,dx`, tex`-\csc x+c`]]} />
          <${Hand} red=${true}>${t('sin and cos swap the minus: down for cos, up for sin', 'السالب مع مشتقة cos، ومع تكامل sin')}</${Hand}>`),

        page(html`
          <${H2}>${t('Inverse trig, both ways', 'الـ inverse trig في الاتجاهين')}</${H2}>
          <${TB} head=${true} cols="1fr 1.25fr" rows=${[[t('derivative', 'المشتقة'), t('integral (+ c)', 'التكامل (ومعاه c)')],
            [tex`(\sin^{-1}x)'=\frac{1}{\sqrt{1-x^2}}`, tex`\int\frac{dx}{\sqrt{a^2-x^2}}=\sin^{-1}\frac xa`],
            [tex`(\cos^{-1}x)'=\frac{-1}{\sqrt{1-x^2}}`, tex`\int\frac{-dx}{\sqrt{a^2-x^2}}=\cos^{-1}\frac xa`],
            [tex`(\tan^{-1}x)'=\frac{1}{1+x^2}`, tex`\int\frac{dx}{x^2+a^2}=\frac1a\tan^{-1}\frac xa`]]} />
          ${p('A root and a <b>minus</b>: ' + tex`\sin^{-1}` + '. No root and a <b>plus</b>: ' + tex`\tan^{-1}` + ', and only this one has ' + tex`\frac1a` + ' in front.', 'فيه جذر <b>وناقص</b>: ' + tex`\sin^{-1}` + '. من غير جذر <b>وزائد</b>: ' + tex`\tan^{-1}` + '، وهي بس اللي قدامها ' + tex`\frac1a` + '.')}
          ${watch(tex`\int\frac{1}{1+x^2}\,dx` + ' came in all five finals from 2021/22 on. Wrong choices used beside it: ' + tex`\cos^{-1}x` + ' and ' + tex`\ln(x^2+1)` + '.', 'التكامل ' + tex`\int\frac{1}{1+x^2}\,dx` + ' جه في الخمس فاينالات من 2021/22. واختيارات غلط جت معاه: ' + tex`\cos^{-1}x` + ' و ' + tex`\ln(x^2+1)` + '.')}`),

        page(html`
          <${H2}>${t('The rules on one page', 'القواعد في صفحة واحدة')}</${H2}>
          ${ex(t('Derivatives', 'المشتقات'), [texd`(uv)'=u'v+uv'`, texd`\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}`, texd`[f(g(x))]'=f'(g(x))\cdot g'(x)`], true)}
          ${ex(t('Integrals', 'التكامل'), [texd`\int u\,dv=uv-\int v\,du`, texd`\int\frac{f'}{f}\,dx=\ln|f|+c`, texd`\int f'e^f\,dx=e^f+c`, texd`\int_a^bf\,dx=F(b)-F(a)`], true)}`),

        /* ── the course, lecture by lecture ── */
        page(html`
          ${know(1)}
          <${Kn} items=${A ? [
            'كثيرة الحدود زي ' + tex`x^7+2x+5` + ': كل الأعداد ' + tex`\mathbb{R}` + '.',
            'الكسر: شيل أصفار المقام. مع ' + tex`\frac{2x}{x^2-4}` + ' تبقى ' + tex`\mathbb{R}\setminus\{-2,2\}` + '.',
            'الجذر فوق: اللي جواه ' + tex`\ge0` + ' والقوس <b>مقفول</b>. مع ' + tex`\sqrt{x-5}` + ' تبقى ' + tex`[5,\infty)` + '.',
            'الجذر في المقام: اللي جواه ' + tex`>0` + ' والقوس <b>مفتوح</b>. مع ' + tex`\frac{x^2}{\sqrt{3-x}}` + ' تبقى ' + tex`(-\infty,3)` + '.',
            'فيه كذا جزء؟ شرط لكل جزء، وبعدين <b>التقاطع</b>.',
            'لو ' + tex`x^2>9` + ' يبقى ' + tex`x<-3` + ' أو ' + tex`x>3` + '.'
          ] : [
            'Polynomial such as ' + tex`x^7+2x+5` + ': all of ' + tex`\mathbb{R}` + '.',
            'Fraction: remove the zeros of the bottom. ' + tex`\frac{2x}{x^2-4}` + ' gives ' + tex`\mathbb{R}\setminus\{-2,2\}` + '.',
            'Root on top: inside ' + tex`\ge0` + ', <b>closed</b> bracket. ' + tex`\sqrt{x-5}` + ' gives ' + tex`[5,\infty)` + '.',
            'Root in the bottom: inside ' + tex`>0` + ', <b>open</b> bracket. ' + tex`\frac{x^2}{\sqrt{3-x}}` + ' gives ' + tex`(-\infty,3)` + '.',
            'Several parts: one condition each, then the <b>intersection</b>.',
            tex`x^2>9` + ' means ' + tex`x<-3` + ' or ' + tex`x>3` + '.'
          ]} />
          ${watch('The papers write ' + tex`]3,\infty[` + ' for ' + tex`(3,\infty)` + '. A choice with the right number and the wrong <b>bracket</b> is the usual trap.', 'الورق بيكتب ' + tex`]3,\infty[` + ' بدل ' + tex`(3,\infty)` + '. والفخ المشهور: الرقم صح <b>والقوس</b> غلط.')}`, sec(1)),
        page(html`<${Fig} name="ca-condition" head=${t('Look, write the condition, solve it, draw it', 'بص، اكتب الشرط، حله، وارسمه')} />`),
        page(html`${exam(rq('r-l1', [1, /^Thedomainofxx2−9is/], [1, /^Thedomainofthefunctionf\(x\)=x23−xis/]))}`),

        page(html`
          ${know(2)}
          <${Kn} items=${A ? [
            'العكسية: بدّل x و y وحل في y. ومعنى ' + tex`f^{-1}(8)=1` + ' إن ' + tex`f(1)=8` + '.',
            'الـ ' + tex`f^{-1}` + ' <b>مش</b> ' + tex`\frac1f` + '. ولازم الدالة تبقى one-to-one.',
            'الـ domain والـ range بيبدّلوا مع بعض، والرسمتين مراية حوالين ' + tex`y=x` + '.',
            'زوجية: ' + tex`f(-x)=f(x)` + '. فردية: ' + tex`f(-x)=-f(x)` + '.',
            'النهاية: عوّض. لو طلعت ' + tex`\frac00` + ' حلل واختصر وعوّض تاني.'
          ] : [
            'Inverse: switch x and y, solve for y. ' + tex`f^{-1}(8)=1` + ' means ' + tex`f(1)=8` + '.',
            tex`f^{-1}` + ' is <b>not</b> ' + tex`\frac1f` + ', and f must be one-to-one.',
            'Domain and range swap; the graphs mirror each other in ' + tex`y=x` + '.',
            'Even: ' + tex`f(-x)=f(x)` + '. Odd: ' + tex`f(-x)=-f(x)` + '.',
            'Limit: substitute. If you get ' + tex`\frac00` + ', factor, cancel, substitute again.'
          ]} />
          ${ex(t('One limit to keep', 'نهاية واحدة احفظها'), [texd`\lim_{x\to2}\frac{x^2-4}{x-2}=\lim_{x\to2}(x+2)=4`], true)}
          <${Hand}>${t('no final asked it; Midterm 2018/19 asked two inverses', 'ولا فاينل سأل فيها، بس ميدتيرم 2018/19 سأل عكسيتين')}</${Hand}>`, sec(2)),
        page(html`
          <${Box} kind="pencil">${S('Even (E), odd (O) or neither (N)? Our own drill.', 'زوجية (E) ولا فردية (O) ولا أي حاجة (N)؟ التدريب ده من عندنا.')}
          <${Sort} id="s-eo" bins=${[['E', t('even', 'زوجية')], ['O', t('odd', 'فردية')], ['N', t('neither', 'ولا واحدة')]]} items=${[[tex`x^2-1`, 0], [tex`-3x^5`, 1], [tex`(x+1)^2`, 2], [tex`\cos x`, 0], [tex`x\cos x`, 1], [tex`x^5-x^3`, 1]]} /></${Box}>
          ${p('An odd function on a symmetric interval integrates to <b>0</b>: that is final 2018/19, ' + tex`\int_{-1}^{1}(x^5-x^3)\,dx=0` + '.', 'الدالة الفردية على فترة متماثلة تكاملها <b>صفر</b>: وده جه في فاينل 2018/19، ' + tex`\int_{-1}^{1}(x^5-x^3)\,dx=0` + '.')}`),

        page(html`
          ${know(3)}
          <${Kn} items=${A ? [
            'الخط ' + tex`y=mx+b` + ': الميل هو m. اعزل y الأول: ' + tex`\frac{x+1}{3}` + ' ميله ' + tex`\frac13` + '.',
            'من نقطتين: ' + tex`m=\frac{y_2-y_1}{x_2-x_1}` + '. والمعادلة: ' + tex`y-y_1=m(x-x_1)` + '.',
            'المتوازي نفس الميل، والمتعامد ' + tex`m_1m_2=-1` + '.',
            'التعريف: ' + tex`f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}` + '.',
            'قاعدة القوة: ' + tex`(x^n)'=nx^{n-1}` + '. ومع قوس: ' + tex`(g^n)'=ng^{n-1}g'` + '.',
            'الجذر: ' + tex`(\sqrt g)'=\frac{g'}{2\sqrt g}` + '.',
            'المماس عند a: ' + tex`y-f(a)=f'(a)(x-a)` + '.'
          ] : [
            'Line ' + tex`y=mx+b` + ': the slope is m. Get y alone first: ' + tex`\frac{x+1}{3}` + ' has slope ' + tex`\frac13` + '.',
            'Two points: ' + tex`m=\frac{y_2-y_1}{x_2-x_1}` + '. Equation: ' + tex`y-y_1=m(x-x_1)` + '.',
            'Parallel: same slope. Perpendicular: ' + tex`m_1m_2=-1` + '.',
            'Definition: ' + tex`f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}` + '.',
            'Power rule: ' + tex`(x^n)'=nx^{n-1}` + '. With a bracket: ' + tex`(g^n)'=ng^{n-1}g'` + '.',
            'Root: ' + tex`(\sqrt g)'=\frac{g'}{2\sqrt g}` + '.',
            'Tangent at a: ' + tex`y-f(a)=f'(a)(x-a)` + '.'
          ]} />`, sec(3)),
        page(html`<${Fig} name="ca-tangent" head=${t('Tangent and normal at any point', 'المماس والعمودي عند أي نقطة')} />`),
        page(html`${exam(rq('r-l3', [3, /^Theequationofthelinethroughthepoints\(3,1\)and\(4,−1\)is\|/], [3, /^Ifh\(x\)=4x2\+5/], [3, /^Theslopeofyandy-intercept/]))}
          <${Hand}>${t('the line through (3, 1) and (4, −1) came in three finals', 'سؤال الخط ده جه في تلات فاينالات')}</${Hand}>`),

        page(html`
          ${know(4)}
          <${Kn} items=${A ? [
            'الضرب: ' + tex`(uv)'=u'v+uv'` + '. وعمرها ما تبقى ' + tex`u'v'` + '.',
            'القسمة: ' + tex`\frac{u'v-uv'}{v^2}` + '. ابدأ بالبسط.',
            'السلسلة: مشتقة اللي بره في مشتقة اللي جوه.',
            'اللي بيبدأ بـ c مشتقته بالسالب: cos و cot و csc.',
            'عند الصفر: ميل ' + tex`\sin^{-1}x` + ' بـ 1، وميل ' + tex`\cos^{-1}x` + ' بـ <bdi dir="ltr">−1</bdi>.',
            'الضمني: كل y لما تشتقها اضرب في ' + tex`y'` + '، و ' + tex`(xy)'=y+xy'` + '.'
          ] : [
            'Product: ' + tex`(uv)'=u'v+uv'` + '. Never ' + tex`u'v'` + '.',
            'Quotient: ' + tex`\frac{u'v-uv'}{v^2}` + '. Start with the top.',
            'Chain: derivative of the outside times derivative of the inside.',
            'The ones that start with c get a minus: cos, cot, csc.',
            'At 0: ' + tex`\sin^{-1}x` + ' has slope 1, ' + tex`\cos^{-1}x` + ' has slope −1.',
            'Implicit: every y gives a ' + tex`y'` + ', and ' + tex`(xy)'=y+xy'` + '.'
          ]} />
          ${watch('Final 2024/25: is the derivative of ' + tex`(6x^3-x)(10-20x)` + ' equal to ' + tex`18x+1` + '? Degree 4 gives degree 3: <b>False</b>.', 'فاينل 2024/25: مشتقة ' + tex`(6x^3-x)(10-20x)` + ' هي ' + tex`18x+1` + '؟ درجة 4 مشتقتها درجة 3: <b>غلط</b>.')}`, sec(4)),
        page(html`<${Fig} name="ca-which-rule" head=${t('What is the last operation? It names the rule', 'إيه آخر عملية؟ هي اللي بتسمّي القاعدة')} />`),
        page(html`${exam(rq('r-l4', [4, /^Thederivativeoff\(x\)=xx\+1is/], [4, /=3cosx\+4xatx=π2\|Exam2021/], [4, /x\+y=xy/]))}`),

        page(html`
          ${know(5)}
          <${Kn} items=${A ? [
            'المشتقة ' + tex`f'` + ': موجبة يبقى طالع، وسالبة يبقى نازل.',
            'التانية ' + tex`f''` + ': موجبة ∪، وسالبة ∩.',
            'قمة: ' + tex`f'` + ' من + لـ <bdi dir="ltr">−</bdi>. وقاع: من <bdi dir="ltr">−</bdi> لـ +. مفيش تغيير يبقى ولا حاجة.',
            'نقطة انقلاب: ' + tex`f''=0` + ' <b>والإشارة تتغير</b>.',
            'فترة مقفولة: احسب f عند الأطراف كمان.'
          ] : [
            tex`f'` + ': positive = going up, negative = going down.',
            tex`f''` + ': positive = concave up ∪, negative = concave down ∩.',
            'Maximum: ' + tex`f'` + ' goes + to −. Minimum: − to +. No change: neither.',
            'Inflection: ' + tex`f''=0` + ' <b>and the sign changes</b>.',
            'Closed interval: also compute f at both ends.'
          ]} />
          ${watch('"At x =" wants <b>x</b>, "the maximum value" wants <b>y</b>, "the point" wants <b>(x, y)</b>. For ' + tex`4x-x^2` + ': x = 2, value 4, point (2, 4). Finals asked the first and the second.', 'لما يقول "at x =" عايز <b>x</b>، ولما يقول "maximum value" عايز <b>y</b>، ولما يقول "point" عايز النقطة. مع ' + tex`4x-x^2` + ': الـ x بـ 2، والقيمة 4، والنقطة <bdi dir="ltr">(2, 4)</bdi>. الفاينالات سألت الأولى والتانية.')}`, sec(5)),
        page(html`<${Fig} name="ca-cubic" head=${t('The full exam question on one picture', 'سؤال الامتحان كله في رسمة')} />`),
        page(html`${exam(rq('r-l5', [5, /^Themaximumvalueofthefunction/], [5, /x3−6x2hasapointofinflection/], [5, /^Thefunctionf\(x\)=3x4−8x3\+1hasalocalmaximum/]))}`),

        page(html`
          ${know(6)}
          <${Kn} items=${A ? [
            'الـ e: انقلها زي ما هي واضرب في مشتقة الأس: ' + tex`(e^{g})'=g'e^{g}` + '.',
            'الـ ln: مشتقة اللي جوه على اللي جوه: ' + tex`(\ln g)'=\frac{g'}{g}` + '.',
            'أس جوه الـ ln؟ نزّله الأول: ' + tex`\ln g^n=n\ln g` + '.',
            'القوانين: ' + tex`\ln(xy)=\ln x+\ln y` + ' و ' + tex`\ln\frac xy=\ln x-\ln y` + '. ومفيش قانون لـ ' + tex`\ln(x+y)` + '.',
            'النمو: ' + tex`P'=kP` + ' يعني ' + tex`P=P_0e^{kt}` + '، ووقت التضاعف ' + tex`\frac{\ln2}{k}` + '.'
          ] : [
            'e: copy it, times the derivative of the power: ' + tex`(e^{g})'=g'e^{g}` + '.',
            'ln: derivative of the inside over the inside: ' + tex`(\ln g)'=\frac{g'}{g}` + '.',
            'A power inside ln? Bring it down first: ' + tex`\ln g^n=n\ln g` + '.',
            'Laws: ' + tex`\ln(xy)=\ln x+\ln y` + ' and ' + tex`\ln\frac xy=\ln x-\ln y` + '. None for ' + tex`\ln(x+y)` + '.',
            'Growth: ' + tex`P'=kP` + ' means ' + tex`P=P_0e^{kt}` + '; it doubles after ' + tex`\frac{\ln2}{k}` + '.'
          ]} />
          ${watch('The 4 comes down in ' + tex`\ln(4x+3)^4` + ', not in ' + tex`[\ln(4x+3)]^4` + ': that is the power rule.', 'الـ 4 تنزل في ' + tex`\ln(4x+3)^4` + '، إنما ' + tex`[\ln(4x+3)]^4` + ' لأ: دي قاعدة القوة.')}`, sec(6)),
        page(html`<${Fig} name="ca-ln-power" head=${t('Where is the power? Look before you start', 'الأس فين؟ بص قبل ما تبدأ')} />`),
        page(html`${exam(rq('r-l6', [6, /^Thederivativeoff\(x\)=x2exis/], [6, /=ln\(6x\+1\)is/], [6, /=e2x\+1is/]))}`),

        page(html`<${Fig} name="ca-formcards" head=${t('L7: test yourself on the table', 'محاضرة 7: سمّع الجدول لنفسك')} />`, sec(7)),
        page(html`
          <${H2}>${t('L7: rewrite, then integrate', 'محاضرة 7: غيّر الشكل وبعدين كامل')}</${H2}>
          <${Kn} items=${A ? [
            'مفيش قاعدة ضرب ولا قسمة في التكامل: <b>افتح الأقواس</b> أو <b>اقسم كل حد</b>.',
            'الأس: زوّد واحد واقسم على <b>الجديد</b>. يعني ' + tex`-6+1=-5` + '.',
            'لو جواها ' + tex`ax+b` + ' اقسم على a: ' + tex`\int\cos2x\,dx=\frac12\sin2x+c` + '.',
            'المحدد رقم من غير c، وغير المحدد دالة ومعاها c.'
          ] : [
            'No product rule and no quotient rule for integrals: <b>open the brackets</b> or <b>divide every term</b>.',
            'Powers: add 1, divide by the <b>new</b> power. So ' + tex`-6+1=-5` + '.',
            'If ' + tex`ax+b` + ' is inside, divide by a: ' + tex`\int\cos2x\,dx=\frac12\sin2x+c` + '.',
            'Definite: a number, no c. Indefinite: a function with + c.'
          ]} />`),
        page(html`
          ${exam(rq('r-l7', [7, /^Thevalueof∫11−x2dxis/], [7, /^Thevalueof∫11\+x2dxiscos/]))}
          ${watch('A choice with the right function but without + c is often a trap. If <b>no</b> choice has c, take the right function.', 'اختيار فيه الدالة الصح من غير c غالبًا فخ. ولو <b>كل</b> الاختيارات من غير c خد الدالة الصح.')}`),

        page(html`
          ${know(8)}
          <${Kn} items=${A ? [
            'المساحة: ' + tex`\int_a^b(\text{upper}-\text{lower})\,dx` + '. الحدود من التقاطع.',
            'لو المنحنيات بتتقاطع جوه الفترة: <b>قسّم واجمع</b>.',
            'لو المعادلة ' + tex`x=\dots` + ': يمين ناقص شمال مع ' + tex`dy` + '.',
            'الـ disk: ' + tex`V=\pi\int r^2\,dx` + '، والـ washer: ' + tex`V=\pi\int(R^2-r^2)\,dx` + '.',
            'الحركة: ' + tex`v=v_0+\int a\,dt` + '، وأعلى نقطة لما ' + tex`v=0` + '.',
            'طول القوس: ' + tex`s=\int_a^b\sqrt{1+(y')^2}\,dx` + '.'
          ] : [
            'Area: ' + tex`\int_a^b(\text{upper}-\text{lower})\,dx` + '. The limits are the meeting points.',
            'The curves cross inside the interval: <b>split and add</b>.',
            'Curves given as ' + tex`x=\dots` + ': right minus left, with ' + tex`dy` + '.',
            'Disk: ' + tex`V=\pi\int r^2\,dx` + '. Washer: ' + tex`V=\pi\int(R^2-r^2)\,dx` + '.',
            'Motion: ' + tex`v=v_0+\int a\,dt` + '; the highest point is where ' + tex`v=0` + '.',
            'Arc length: ' + tex`s=\int_a^b\sqrt{1+(y')^2}\,dx` + '.'
          ]} />
          ${watch('An area is never negative. A minus means you forgot to split.', 'المساحة عمرها ما تبقى سالبة. لو طلع سالب يبقى نسيت تقسّم.')}`, sec(8)),
        page(html`<${Fig} name="ca-below" head=${t('One integral or two? Move the end point', 'تكامل واحد ولا اتنين؟ حرّك النهاية')} />`),
        page(html`${exam(rq('r-l8', [8, /^Theareaunderthecurvey=x\+1/], [8, /^Theareabetweeny=x2andy=xis/], [8, /^Theareaenclosedthecurves/]))}`),

        page(html`<${Fig} name="ca-method" head=${t('L9: ask in order, stop at the first yes', 'محاضرة 9: اسأل بالترتيب ووقف عند أول آه')} />`, sec(9)),
        page(html`${exam(rq('r-l9', [9, /^Thevalueof∫cosx2xdxis/], [9, /^Thevalueof∫dxxlnxis/], [9, /^Theintegral∫16\(lnx\)6xdx/]))}`),

        page(html`
          ${know(10)}
          <${Kn} items=${A ? [
            'الـ <b>order</b> رقم أعلى مشتقة، والـ <b>degree</b> الأس اللي عليها.',
            'الـ <b>linear</b>: الـ y ومشتقاتها أس 1، ومعاملاتها في x بس.',
            'الـ <b>separable</b>: ' + tex`\frac{dy}{dx}=g(x)\cdot h(y)` + '. حط كل y مع dy وكل x مع dx وكامل.',
            'لو ' + tex`y'=ky` + ' يبقى ' + tex`y=Ce^{kx}` + ': الثابت <b>مضروب</b>.'
          ] : [
            '<b>Order</b>: the highest derivative. <b>Degree</b>: the power on it.',
            '<b>Linear</b>: y and its derivatives to the power 1, coefficients in x only.',
            '<b>Separable</b>: ' + tex`\frac{dy}{dx}=g(x)\cdot h(y)` + '. All y with dy, all x with dx, integrate.',
            tex`y'=ky` + ' gives ' + tex`y=Ce^{kx}` + ': the constant is <b>multiplied</b>.'
          ]} />
          <${Hand} red=${true}>${t('no Calculus final asked it; Mathematics II did (20 marks)', 'ولا فاينل Calculus سأل فيها، بس Mathematics II سأل (20 درجة)')}</${Hand}>`, sec(10)),
        page(html`
          <${Box} kind="exam" title=${t('Practice questions', 'أسئلة تدريب')}>${rq('r-l10', [10, /^ThedegreeoftheDE/], [10, /^Whichfunctionsatisfies/])}</${Box}>
          ${p('These two are lecture examples, not from a past paper.', 'السؤالين دول من أمثلة المحاضرة، مش من امتحان.')}`),

        /* ── the problems that always come up ── */
        page(html`
          <${H1}>${t('The problems. 1: domains and f(g(x))', 'المسائل. الأولى: الـ domain والمركبة')}</${H1}>
          ${p('Solve on paper first. Then open the solution <b>one step at a time</b>.', 'حل على ورقة الأول، وبعدين افتح الحل <b>خطوة خطوة</b>.')}
          <${Prob} id="p-dom" tabs=${[
            R(['Domain of f: bottom ' + tex`\ne0` + ', root ' + tex`\ge0` + '.', 'Domain of g the same way, on its own line.', tex`f(g(x))` + ': write f, put g in every x.', tex`g(f(x))` + ': write g, put f in every x.', 'If they ask its domain ‡: x allowed in the inner one, and the result allowed in the outer one.'],
              ['هات الـ domain لـ f: المقام ' + tex`\ne0` + ' والجذر ' + tex`\ge0` + '.', 'وبعدها الـ domain لـ g بنفس الطريقة في سطر لوحده.', 'في ' + tex`f(g(x))` + ' اكتب f وحط g مكان كل x.', 'في ' + tex`g(f(x))` + ' اكتب g وحط f مكان كل x.', 'لو طلب الـ domain بتاعها ‡: الـ x تنفع في اللي جوه، والناتج ينفع في اللي بره.']),
            F('25/26', '2025/26', 'Q2 b', tex`f(x)=\frac{1}{x+5}` + ', ' + tex`g(x)=\sqrt{x-4}` + '. Find fog(x), gof(x) and the domains of f(x) and g(x).', [
              st('Domains: ' + tex`x+5\ne0` + ' and ' + tex`x-4\ge0` + '.', 'الـ domain: ' + tex`x+5\ne0` + ' و ' + tex`x-4\ge0` + '.', texd`D_f=\mathbb{R}\setminus\{-5\}`, texd`D_g=[4,\infty)`),
              st('Put g inside f.', 'حط g جوه f.', texd`f(g(x))=\frac{1}{\sqrt{x-4}+5}`),
              st('Put f inside g.', 'حط f جوه g.', texd`g(f(x))=\sqrt{\frac{1}{x+5}-4}`)])]} />`, t('The problems', 'المسائل')),
        page(html`
          <${H2}>${t('Composition: the same question again', 'الدالة المركبة: نفس السؤال تاني')}</${H2}>
          <${Prob} id="p-comp" tabs=${[
            F('24/25', '2024/25', 'Q3 a', tex`f(x)=\sqrt{x+3}` + ', ' + tex`g(x)=\frac{1}{x-2}` + '. Find ' + tex`f(g(x))` + ', ' + tex`g(f(x))` + ' and the domains.', [
              st('The two domains.', 'الـ domain للاتنين.', texd`D_f=[-3,\infty),\quad D_g=\mathbb{R}\setminus\{2\}`),
              st('g inside f, then one fraction.', 'حط g جوه f ووحّد المقامات.', texd`f(g(x))=\sqrt{\frac{1}{x-2}+3}`, texd`=\sqrt{\frac{3x-5}{x-2}}`),
              st('f inside g.', 'حط f جوه g.', texd`g(f(x))=\frac{1}{\sqrt{x+3}-2}`),
              st('Extra, their domains: ' + tex`(-\infty,\frac53]\cup(2,\infty)` + ' and ' + tex`[-3,\infty)\setminus\{1\}` + '.', 'زيادة، الـ domain بتاعهم: ' + tex`(-\infty,\frac53]\cup(2,\infty)` + ' و ' + tex`[-3,\infty)\setminus\{1\}` + '.')]),
            F('23/24', '2023/24', 'Q2 a', tex`f(x)=x+7` + ', ' + tex`g(x)=\sqrt{x+4}` + '. Find ' + tex`f(g(x))` + ', ' + tex`g(f(x))` + ' and the domains.', [
              st('Polynomial, then a root.', 'واحدة كثيرة حدود والتانية جذر.', texd`D_f=\mathbb{R},\quad D_g=[-4,\infty)`),
              st('g inside f.', 'حط g جوه f.', texd`f(g(x))=\sqrt{x+4}+7`),
              st('f inside g.', 'حط f جوه g.', texd`g(f(x))=\sqrt{(x+7)+4}=\sqrt{x+11}`)]),
            F('22/23', '2022/23', 'Q3 a', tex`f(x)=2x+1` + ', ' + tex`g(x)=\frac{3}{4x-5}` + '. Find the two domains and fog(x).', [
              st('A line takes every x. The bottom must not be 0.', 'الخط بياخد أي x. والمقام مش صفر.', texd`D_f=\mathbb{R},\quad D_g=\mathbb{R}\setminus\left\{\tfrac54\right\}`),
              st('g inside f.', 'حط g جوه f.', texd`f(g(x))=2\cdot\frac{3}{4x-5}+1`, texd`=\frac{4x+1}{4x-5}`)]),
            V(tex`f(x)=\sqrt{x+2}` + ', ' + tex`g(x)=\frac{1}{x-3}` + '. Find ' + tex`f(g(x))` + ', ' + tex`g(f(x))` + ' and the domains.', [
              st('Domains.', 'الـ domain.', texd`D_f=[-2,\infty),\quad D_g=\mathbb{R}\setminus\{3\}`),
              st('g inside f.', 'حط g جوه f.', texd`f(g(x))=\sqrt{\frac{1}{x-3}+2}`, texd`=\sqrt{\frac{2x-5}{x-3}}`),
              st('f inside g.', 'حط f جوه g.', texd`g(f(x))=\frac{1}{\sqrt{x+2}-3}`)])]} />`),
        page(html`
          <${H2}>${t('2. Inverse functions', 'المسألة 2: الدالة العكسية')}</${H2}>
          <${Prob} id="p-inv" tabs=${[
            R(['Formula: write y, switch x and y, solve for the new y.', 'Undo from the outside in: the last operation goes first.', 'One value ' + tex`f^{-1}(b)` + ': solve ' + tex`f(x)=b` + '. Try 0, 1, −1, 2.', 'Even power? Keep one half and choose + or −.', 'Check: ' + tex`f(f^{-1}(x))=x` + '.'],
              ['عايز القانون: اكتب y، وبدّل x و y، وحل في y الجديدة.', 'فك من بره لجوه: آخر عملية تتشال الأول.', 'عايز قيمة واحدة ' + tex`f^{-1}(b)` + ': حل ' + tex`f(x)=b` + ' وجرّب 0 و 1 و <bdi dir="ltr">−1</bdi> و 2.', 'لو الأس زوجي سيب نص واحد واختار الإشارة.', 'اتأكد إن ' + tex`f(f^{-1}(x))=x` + '.']),
            F('Mid 1', 'Midterm 2018/19', 'Q1', tex`f(x)=\sqrt{x^5+30x^3+32x+1}` + '. Find ' + tex`f^{-1}(8)` + '.', [
              st('Solve ' + tex`f(x)=8` + ' and square.', 'حل ' + tex`f(x)=8` + ' وربّع.', texd`x^5+30x^3+32x+1=64`, texd`x^5+30x^3+32x=63`),
              st('Try ' + tex`x=1` + ': ' + tex`1+30+32=63` + '. It works.', 'جرّب ' + tex`x=1` + ': ' + tex`1+30+32=63` + ' وتنفع.', texd`f^{-1}(8)=1`)]),
            F('Mid 2', 'Midterm 2018/19', 'Q14', 'The function ' + tex`g(x)` + ' such that ' + tex`f(g(x))=g(f(x))=x` + ', with ' + tex`f(x)=11x^7+12` + '.', [
              st('It means g is the inverse. Switch.', 'معناها إن g هي العكسية. بدّل.', texd`x=11y^7+12`),
              st('Take away 12, divide by 11, seventh root.', 'اطرح 12 واقسم على 11 وخد الجذر السابع.', texd`y^7=\frac{x-12}{11}`, texd`g(x)=\sqrt[7]{\frac{x-12}{11}}`)]),
            V('a) ' + tex`f(x)=2x^5-7` + ', find ' + tex`f^{-1}(x)` + '. b) ' + tex`f(x)=\sqrt{x^3+5x+3}` + ', find ' + tex`f^{-1}(3)` + '.', [
              st('a) Switch and solve.', 'الجزء الأول: بدّل وحل.', texd`x=2y^5-7`, texd`f^{-1}(x)=\sqrt[5]{\frac{x+7}{2}}`),
              st('b) Square, then try 1.', 'الجزء التاني: ربّع وجرّب 1.', texd`x^3+5x+3=9`, texd`1+5=6\ \Rightarrow\ f^{-1}(3)=1`)])]} />`),

        page(html`
          <${H2}>${t('3. The definition: put the steps in order', 'المسألة 3: التعريف، رتّب الخطوات')}</${H2}>
          <${Order} id="o-def" mix=${[3, 0, 4, 2, 1]} steps=${A ? ['اكتب التعريف بالـ lim', 'حط ' + tex`x+h` + ' مكان كل x واطرح ' + tex`f(x)`, 'وحّد المقامات وبسّط', 'اختصر الـ h', 'دلوقتي بس حط ' + tex`h=0`]
            : ['Write the definition with lim', 'Put ' + tex`x+h` + ' for every x, subtract ' + tex`f(x)`, 'Make one fraction and simplify', 'Cancel the h', 'Only now put ' + tex`h=0`]} />
          ${watch('"Use the definition" means this. Use the power rule only to check.', 'لو قال "use the definition" يبقى الخطوات دي. وقاعدة القوة للمراجعة بس.')}`),
        page(html`
          <${H2}>${t('The definition, solved', 'التعريف محلول')}</${H2}>
          <${Prob} id="p-def" tabs=${[
            F('22/23', '2022/23', 'Q3 b', 'Use the definition of the derivative to compute ' + tex`f'(x)` + ' for ' + tex`f(x)=\frac{1}{2x+5}` + '.', [
              st('The definition.', 'اكتب التعريف.', texd`\lim_{h\to0}\frac1h\left[\frac{1}{2x+2h+5}-\frac{1}{2x+5}\right]`),
              st('One fraction. On top: ' + tex`(2x+5)-(2x+2h+5)=-2h` + '.', 'وحّد المقامات. وفوق هتبقى: ' + tex`(2x+5)-(2x+2h+5)=-2h` + '.', texd`\lim_{h\to0}\frac{-2h}{h(2x+2h+5)(2x+5)}`),
              st('Cancel h.', 'اختصر h.', texd`\lim_{h\to0}\frac{-2}{(2x+2h+5)(2x+5)}`),
              st('Put ' + tex`h=0` + '.', 'حط ' + tex`h=0` + '.', texd`f'(x)=\frac{-2}{(2x+5)^2}`)]),
            V('Use the definition for ' + tex`f(x)=\frac{1}{3x+1}` + '.', [
              st('The definition.', 'اكتب التعريف.', texd`\lim_{h\to0}\frac1h\left[\frac{1}{3x+3h+1}-\frac{1}{3x+1}\right]`),
              st('On top: ' + tex`(3x+1)-(3x+3h+1)=-3h` + '.', 'فوق هتبقى: ' + tex`(3x+1)-(3x+3h+1)=-3h` + '.', texd`\lim_{h\to0}\frac{-3h}{h(3x+3h+1)(3x+1)}`),
              st('Cancel h, then put ' + tex`h=0` + '.', 'اختصر h وبعدين حط ' + tex`h=0` + '.', texd`f'(x)=\frac{-3}{(3x+1)^2}`)])]} />`),

        page(html`
          <${H2}>${t('4. Product, quotient or chain?', 'المسألة 4: ضرب ولا قسمة ولا سلسلة؟')}</${H2}>
          <${Box} kind="pencil">${S('Which rule comes <b>first</b>? Look at the last operation. All of these are from the papers.', 'أنهي قاعدة <b>الأول</b>؟ بص على آخر عملية. كلهم من الامتحانات.')}
          <${Sort} id="s-rule" bins=${[['P', t('product', 'ضرب')], ['Q', t('quotient', 'قسمة')], ['C', t('chain', 'سلسلة')]]} items=${[[tex`(2x+2)^3(5x+1)`, 0], [tex`(x^4-7x+1)^{30}`, 2], [tex`\frac{x}{x-1}`, 1], [tex`e^{(3x+1)^2}`, 2], [tex`x^2\sin x`, 0], [tex`\sqrt{4x^2+5}`, 2]]} /></${Box}>
          <${Hand}>${t('the chain rule also hides inside the product', 'والسلسلة كمان مستخبية جوه الضرب')}</${Hand}>`),
        page(html`
          <${H2}>${t('Products of brackets', 'ضرب أقواس')}</${H2}>
          <${Prob} id="p-prod" tabs=${[
            R(['Name u and v.', 'Differentiate each one alone; a bracket with a power needs the chain rule.', 'Write ' + tex`u'v+uv'` + ' in full before you simplify.', 'Take out the smaller powers and tidy the rest.'],
              ['حدد u و v.', 'اشتق كل واحدة لوحدها، والقوس اللي عليه أس محتاج سلسلة.', 'اكتب ' + tex`u'v+uv'` + ' كاملة قبل ما تبسّط.', 'خد أصغر الأسس عامل مشترك وبسّط الباقي.']),
            F('25/26', '2025/26', 'Q3 iii', 'Find the derivative: ' + tex`y=(2x+2)^3(5x+1)`, [
              st('Each factor alone.', 'كل عامل لوحده.', texd`u'=3(2x+2)^2\cdot2=6(2x+2)^2`, texd`v'=5`),
              st('Product rule.', 'قاعدة الضرب.', texd`y'=6(2x+2)^2(5x+1)`, texd`+\,5(2x+2)^3`),
              st('Take out ' + tex`(2x+2)^2` + '.', 'خد ' + tex`(2x+2)^2` + ' عامل مشترك.', texd`=(2x+2)^2(30x+6+10x+10)`, texd`=(2x+2)^2(40x+16)`, texd`=32(x+1)^2(5x+2)`)]),
            F('24/25', '2024/25', 'Q4 a iv', 'Differentiate: ' + tex`y=(2x+1)(4x+3)^2`, [
              st('Each factor alone.', 'كل عامل لوحده.', texd`u'=2,\quad v'=2(4x+3)\cdot4=8(4x+3)`),
              st('Product rule.', 'قاعدة الضرب.', texd`y'=2(4x+3)^2+8(2x+1)(4x+3)`),
              st('Take out ' + tex`2(4x+3)` + '.', 'خد ' + tex`2(4x+3)` + ' عامل مشترك.', texd`=2(4x+3)(4x+3+8x+4)`, texd`=2(4x+3)(12x+7)`)]),
            V('Differentiate: ' + tex`y=(3x+1)^2(2x-5)^3`, [
              st('Each factor alone.', 'كل عامل لوحده.', texd`u'=6(3x+1),\quad v'=6(2x-5)^2`),
              st('Product rule.', 'قاعدة الضرب.', texd`y'=6(3x+1)(2x-5)^3`, texd`+\,6(3x+1)^2(2x-5)^2`),
              st('Take out ' + tex`6(3x+1)(2x-5)^2` + '.', 'خد ' + tex`6(3x+1)(2x-5)^2` + ' عامل مشترك.', texd`=6(3x+1)(2x-5)^2(5x-4)`)])]} />`),
        page(html`
          <${H2}>${t('Quotients, and a midterm set', 'القسمة، ومجموعة ميدتيرم')}</${H2}>
          <${Prob} id="p-quo" tabs=${[
            F('24/25', '2024/25', 'Q4 a i', 'Differentiate: ' + tex`y=\frac{x}{x-1}`, [
              st('Bottom times ' + tex`u'` + ', minus top times ' + tex`v'` + ', over the bottom squared.', 'المقام في مشتقة البسط، ناقص البسط في مشتقة المقام، على المقام تربيع.', texd`y'=\frac{(x-1)(1)-x(1)}{(x-1)^2}`),
              st('Simplify the top only.', 'بسّط البسط بس.', texd`y'=\frac{-1}{(x-1)^2}`),
              st('Final 2025/26 asked ' + tex`\frac{x}{x+1}` + ': there the top is +1.', 'فاينل 2025/26 جاب ' + tex`\frac{x}{x+1}` + ': وهناك البسط <bdi dir="ltr">+1</bdi>.')]),
            F('Mid', 'Midterm 2022/23', 'Q2', 'Find the derivative: 1) ' + tex`y=x^2\sin x` + ' 2) ' + tex`y=\sqrt x(1+x)` + ' 3) ' + tex`y=\ln x^2`, [
              st('1) Product rule.', 'الأولى: قاعدة الضرب.', texd`y'=2x\sin x+x^2\cos x`),
              st('2) Open the bracket: ' + tex`x^{1/2}+x^{3/2}` + '.', 'التانية: افتح القوس ' + tex`x^{1/2}+x^{3/2}` + '.', texd`y'=\tfrac12x^{-1/2}+\tfrac32x^{1/2}=\frac{1+3x}{2\sqrt x}`),
              st('3) Bring the 2 down: ' + tex`2\ln x` + '.', 'التالتة: نزّل الـ 2 فتبقى ' + tex`2\ln x` + '.', texd`y'=\frac2x`)]),
            V('Differentiate: ' + tex`y=\frac{x^2}{x+3}`, [
              st('Quotient rule.', 'قاعدة القسمة.', texd`y'=\frac{2x(x+3)-x^2(1)}{(x+3)^2}`),
              st('Simplify the top.', 'بسّط البسط.', texd`y'=\frac{x^2+6x}{(x+3)^2}`)])]} />
          <${Grow} />
          <${Hand} red=${true}>${t('the order on top matters: u′v first', 'الترتيب فوق مهم: مشتقة البسط الأول')}</${Hand}>`),

        page(html`
          <${H2}>${t('5. One e and one ln, together', 'المسألة 5: واحدة e وواحدة ln مع بعض')}</${H2}>
          <${Prob} id="p-eln" tabs=${[
            R(['e: ' + tex`(e^{g})'=g'\cdot e^{g}` + '. The power never changes.', 'If g is a bracket with a power, find ' + tex`g'` + ' on its own line.', 'ln with a power inside: bring it down, ' + tex`\ln g^n=n\ln g` + '.', 'Then ' + tex`(\ln g)'=\frac{g'}{g}` + '.', 'Do not write ' + tex`\frac1g` + ' and stop: the top is ' + tex`g'` + '.'],
              ['الـ e: ' + tex`(e^{g})'=g'\cdot e^{g}` + '. والأس مابيتغيرش.', 'لو g قوس عليه أس، هات ' + tex`g'` + ' في سطر لوحدها.', 'الـ ln وجواها أس: نزّله الأول، ' + tex`\ln g^n=n\ln g` + '.', 'وبعدين ' + tex`(\ln g)'=\frac{g'}{g}` + '.', 'ماتكتبش ' + tex`\frac1g` + ' وتسكت: فوق فيه ' + tex`g'` + '.']),
            F('25/26 i', '2025/26', 'Q3 i', 'Find the derivative: ' + tex`y=e^{(3x+1)^2}`, [
              st('Derivative of the power.', 'مشتقة الأس.', texd`g'=2(3x+1)\cdot3=6(3x+1)`),
              st('Copy e and multiply.', 'انقل الـ e واضرب.', texd`y'=6(3x+1)\,e^{(3x+1)^2}`)]),
            F('ii', '2025/26', 'Q3 ii', 'Find the derivative: ' + tex`y=\ln(4x+3)^4`, [
              st('The 4 comes down.', 'الـ 4 تنزل قدام.', texd`y=4\ln(4x+3)`),
              st(tex`\frac{g'}{g}` + ' with ' + tex`g'=4` + '.', 'استخدم ' + tex`\frac{g'}{g}` + ' والمشتقة 4.', texd`y'=4\cdot\frac{4}{4x+3}=\frac{16}{4x+3}`)]),
            F('24/25', '2024/25', 'Q4 a ii, iii', 'Differentiate: ii) ' + tex`y=\ln(3x+1)^4` + ' iii) ' + tex`y=e^{5x+1}`, [
              st('ii) Bring the 4 down first.', 'الأولى ii: نزّل الـ 4 الأول.', texd`y'=4\cdot\frac{3}{3x+1}=\frac{12}{3x+1}`),
              st('iii) The derivative of the power is 5.', 'التانية iii: مشتقة الأس 5.', texd`y'=5e^{5x+1}`)]),
            V('Differentiate: a) ' + tex`y=e^{(2x-1)^3}` + ' b) ' + tex`y=\ln(5x+2)^6`, [
              st('a) ' + tex`g'=3(2x-1)^2\cdot2` + '.', 'الأولى: ' + tex`g'=3(2x-1)^2\cdot2` + '.', texd`y'=6(2x-1)^2e^{(2x-1)^3}`),
              st('b) ' + tex`y=6\ln(5x+2)` + '.', 'التانية: ' + tex`y=6\ln(5x+2)` + '.', texd`y'=6\cdot\frac{5}{5x+2}=\frac{30}{5x+2}`)])]} />`),
        page(html`
          <${H2}>${t('Two rules in one question', 'قاعدتين في سؤال واحد')}</${H2}>
          <${Prob} id="p-mix" tabs=${[
            F('23/24 i', '2023/24', 'Q3 b i', 'Calculate the derivative: ' + tex`y=e^{(x^2+3)^4}+\frac{x}{x+1}`, [
              st('First term: derivative of the power.', 'الحد الأول: مشتقة الأس.', texd`4(x^2+3)^3\cdot2x=8x(x^2+3)^3`),
              st('Second term: quotient rule.', 'الحد التاني: قاعدة القسمة.', texd`\frac{(x+1)-x}{(x+1)^2}=\frac{1}{(x+1)^2}`),
              st('Add them.', 'اجمعهم.', texd`y'=8x(x^2+3)^3e^{(x^2+3)^4}`, texd`+\,\frac{1}{(x+1)^2}`)]),
            F('ii', '2023/24', 'Q3 b ii', 'Calculate the derivative: ' + tex`y=(3x+1)^2(5x+3)+\ln(2x^3+1)^5`, [
              st('First term: product rule.', 'الحد الأول: قاعدة الضرب.', texd`6(3x+1)(5x+3)+5(3x+1)^2`, texd`=(3x+1)(45x+23)`),
              st('Second term: the 5 comes down.', 'الحد التاني: الـ 5 تنزل.', texd`5\cdot\frac{6x^2}{2x^3+1}=\frac{30x^2}{2x^3+1}`),
              st('Add them.', 'اجمعهم.', texd`y'=(3x+1)(45x+23)`, texd`+\,\frac{30x^2}{2x^3+1}`)]),
            F('18/19', '2018/19', 'P2 Q2 b i', 'Find ' + tex`y'` + ': ' + tex`y=e^{x^2}(x^2+2x)+\frac{1-x}{1+x}`, [
              st('First term: product, and ' + tex`(e^{x^2})'=2xe^{x^2}` + '.', 'الحد الأول: ضرب، و ' + tex`(e^{x^2})'=2xe^{x^2}` + '.', texd`2xe^{x^2}(x^2+2x)+e^{x^2}(2x+2)`, texd`=e^{x^2}(2x^3+4x^2+2x+2)`),
              st('Second term: quotient.', 'الحد التاني: قسمة.', texd`\frac{-(1+x)-(1-x)}{(1+x)^2}=\frac{-2}{(1+x)^2}`),
              st(tex`y'` + ' is the sum of the two results.', 'الـ ' + tex`y'` + ' هي مجموع الناتجين.')])]} />`),

        page(html`
          <${H2}>${t('6. Logarithmic differentiation: order it', 'المسألة 6: الاشتقاق بالـ ln، رتّب')}</${H2}>
          ${p('Use it when x is in the <b>base and the power</b>, or for a big product over a quotient.', 'استخدمه لما x تبقى في <b>الأساس والأس</b> مع بعض، أو لما يبقى فيه ضرب وقسمة كتير.')}
          <${Order} id="o-log" mix=${[2, 4, 0, 3, 1]} steps=${A ? ['خد ln للطرفين', 'فك بقوانين الـ ln: جمع وطرح', 'اشتق: الشمال بقى ' + tex`\frac{y'}{y}`, 'اضرب الطرفين في y', 'اكتب الدالة الأصلية مكان y']
            : ['Take ln of both sides', 'Expand with the ln laws: sums and differences', 'Differentiate: the left side is ' + tex`\frac{y'}{y}`, 'Multiply both sides by y', 'Write the original function instead of y']} />
          <${Hand}>${X(tex`x^x` + ' below gives ' + tex`-\ln x-1` + '', 'لو ' + tex`x^x` + ' تحت بتدّي ' + tex`-\ln x-1` + ': السالب على الاتنين')}</${Hand}>`),
        page(html`
          <${H2}>${t('Power over power', 'الأس فوق الأس')}</${H2}>
          <${Prob} id="p-log" tabs=${[
            F('18/19', '2018/19', 'P2 Q2 a', 'Use the logarithmic differentiation: ' + tex`f(x)=\frac{x^7(x^2+4)^5}{x^x}`, [
              st('ln, and expand.', 'خد ln وفك.', texd`\ln f=7\ln x+5\ln(x^2+4)-x\ln x`),
              st('Differentiate.', 'اشتق.', texd`\frac{f'}{f}=\frac7x+\frac{10x}{x^2+4}-\ln x-1`),
              st('Multiply by the original f.', 'اضرب في الدالة الأصلية.', texd`f'=\frac{x^7(x^2+4)^5}{x^x}\;\cdot`, texd`\left[\frac7x+\frac{10x}{x^2+4}-\ln x-1\right]`)]),
            F('17/18', '2017/18', 'P2 Q3 a i', 'Differentiate: ' + tex`y=\frac{x^3(x^2+4)^2}{x^x}`, [
              st('ln, and expand.', 'خد ln وفك.', texd`\ln y=3\ln x+2\ln(x^2+4)-x\ln x`),
              st('Differentiate.', 'اشتق.', texd`\frac{y'}{y}=\frac3x+\frac{4x}{x^2+4}-\ln x-1`),
              st('Multiply by the original y.', 'اضرب في الدالة الأصلية.', texd`y'=\frac{x^3(x^2+4)^2}{x^x}\;\cdot`, texd`\left[\frac3x+\frac{4x}{x^2+4}-\ln x-1\right]`)]),
            V('Differentiate: ' + tex`y=\frac{x^4(x+2)^3}{x^x}`, [
              st('ln, and expand.', 'خد ln وفك.', texd`\ln y=4\ln x+3\ln(x+2)-x\ln x`),
              st('Differentiate.', 'اشتق.', texd`\frac{y'}{y}=\frac4x+\frac{3}{x+2}-\ln x-1`),
              st('Multiply by the original y.', 'اضرب في الدالة الأصلية.', texd`y'=\frac{x^4(x+2)^3}{x^x}\;\cdot`, texd`\left[\frac4x+\frac{3}{x+2}-\ln x-1\right]`)])]} />`),
        page(html`
          <${H2}>${t('Two older ones, still fair', 'اتنين أقدم ولسه ممكن ييجوا')}</${H2}>
          <${Prob} id="p-log2" tabs=${[
            F('18/19', '2018/19', 'P2 Q2 b ii', 'Find ' + tex`y'` + ': ' + tex`y=\frac{x^{10}(x+1)^5}{\sin x}`, [
              st('ln, and expand.', 'خد ln وفك.', texd`\ln y=10\ln x+5\ln(x+1)-\ln(\sin x)`),
              st('Differentiate. The last one is ' + tex`\frac{\cos x}{\sin x}=\cot x` + '.', 'اشتق. وآخر واحدة ' + tex`\frac{\cos x}{\sin x}=\cot x` + '.', texd`\frac{y'}{y}=\frac{10}{x}+\frac{5}{x+1}-\cot x`),
              st('Multiply by y.', 'اضرب في y.', texd`y'=\frac{x^{10}(x+1)^5}{\sin x}\;\cdot`, texd`\left[\frac{10}{x}+\frac{5}{x+1}-\cot x\right]`)]),
            F('17/18', '2017/18', 'P2 Q3 a ii', 'Differentiate: ' + tex`f(x)=x^x+e^{x-x^3}-\ln(\ln(3x))`, [
              st(tex`x^x` + ' alone, with ln.', 'الـ ' + tex`x^x` + ' لوحدها بالـ ln.', texd`(x^x)'=x^x(\ln x+1)`),
              st('e: the derivative of the power is ' + tex`1-3x^2` + '.', 'الـ e: مشتقة الأس ' + tex`1-3x^2` + '.', texd`(1-3x^2)e^{x-x^3}`),
              st('ln of ln: inside ' + tex`g=\ln3x` + ', and ' + tex`g'=\frac1x` + '.', 'الـ ln جواها ln: اللي جوه ' + tex`g=\ln3x` + ' ومشتقتها ' + tex`g'=\frac1x` + '.', texd`\frac{g'}{g}=\frac{1}{x\ln(3x)}`),
              st('Together, with the minus.', 'مع بعض، وماتنساش السالب.', texd`f'=x^x(\ln x+1)`, texd`+\,(1-3x^2)e^{x-x^3}-\frac{1}{x\ln(3x)}`)])]} />`),

        page(html`
          <${H2}>${t('7. The implicit tangent', 'المسألة 7: المماس الضمني')}</${H2}>
          <${Prob} id="p-tan" tabs=${[
            R(['Differentiate both sides. Every y gives a ' + tex`y'` + '.', 'A product such as ' + tex`xy` + ' or ' + tex`ye^x` + ' needs the product rule.', 'Put the point in <b>now</b>, before you solve for ' + tex`y'` + '.', 'The number you get is the slope m.', 'Line: ' + tex`y-y_1=m(x-x_1)` + '.'],
              ['اشتق الطرفين. وكل y معاها ' + tex`y'` + '.', 'الضرب زي ' + tex`xy` + ' أو ' + tex`ye^x` + ' محتاج قاعدة الضرب.', 'عوّض بالنقطة <b>دلوقتي</b>، قبل ما تحل في ' + tex`y'` + '.', 'الرقم اللي يطلع هو الميل m.', 'معادلة الخط: ' + tex`y-y_1=m(x-x_1)` + '.']),
            F('21/22', '2021/22', 'Q3 b (and 2017/18)', 'The tangent line to ' + tex`y^2+ye^x=e^{2x}+1` + ' at P(0, 1).', [
              st('Both sides; ' + tex`ye^x` + ' is a product.', 'الطرفين، و ' + tex`ye^x` + ' دي ضرب.', texd`2y\,y'+y'e^x+ye^x=2e^{2x}`),
              st('Put ' + tex`x=0,\ y=1` + '.', 'عوّض ' + tex`x=0,\ y=1` + '.', texd`2y'+y'+1=2`, texd`3y'=1\ \Rightarrow\ m=\frac13`),
              st('The line.', 'معادلة الخط.', texd`y-1=\frac13(x-0)`, texd`y=\frac13x+1`)]),
            V('The tangent line to ' + tex`x^2+xy+y^2=7` + ' at (1, 2).', [
              st('Both sides; ' + tex`xy` + ' is a product.', 'الطرفين، و ' + tex`xy` + ' دي ضرب.', texd`2x+y+xy'+2y\,y'=0`),
              st('Put ' + tex`x=1,\ y=2` + '.', 'عوّض ' + tex`x=1,\ y=2` + '.', texd`4+y'+4y'=0\ \Rightarrow\ m=-\frac45`),
              st('The line.', 'معادلة الخط.', texd`y-2=-\frac45(x-1)`, texd`y=-\frac45x+\frac{14}{5}`)])]} />`),

        page(html`
          <${H1}>${t('8. The full curve study', 'المسألة 8: دراسة المنحنى')}</${H1}>
          <${Prob} id="p-cur" tabs=${[
            R([tex`f'` + ', factor it, ' + tex`f'=0` + ': the critical values.', 'Sign of ' + tex`f'` + ': one test number in each interval.', '+ is increasing, − is decreasing.', '+ to − is a local maximum, − to + a local minimum. y from the <b>original</b> f.', tex`f''=0` + ', sign of ' + tex`f''` + ': + is ∪, − is ∩.', 'Sign changes? Inflection point, y from f again.'],
              ['هات ' + tex`f'` + ' وحللها وساويها بصفر: القيم الحرجة.', 'إشارة ' + tex`f'` + ': رقم تجريب من كل فترة.', 'موجب يبقى تزايد، وسالب يبقى تناقص.', 'من موجب لسالب قمة، ومن سالب لموجب قاع. والـ y من الدالة <b>الأصلية</b>.', 'ساوي ' + tex`f''=0` + ' وشوف إشارتها: موجب ∪ وسالب ∩.', 'الإشارة اتغيرت؟ نقطة انقلاب، والـ y من f برضه.']),
            F('21/22 a', '2021/22', 'Q4 a (and Midterm 2023/24)', tex`f(x)=x^3-3x^2-9x+1` + '. Intervals of increase and decrease, local maximum and minimum.', [
              st('Derivative and critical values.', 'المشتقة والقيم الحرجة.', texd`f'=3x^2-6x-9=3(x+1)(x-3)`, texd`x=-1,\quad x=3`),
              st('Signs: ' + tex`f'(-2)=15` + ', ' + tex`f'(0)=-9` + ', ' + tex`f'(4)=15` + '.<br/>Increasing on ' + tex`(-\infty,-1)` + ' and ' + tex`(3,\infty)` + ', decreasing on ' + tex`(-1,3)` + '.', 'الإشارات: ' + tex`f'(-2)=15` + ' و ' + tex`f'(0)=-9` + ' و ' + tex`f'(4)=15` + '.<br/>تزايد في ' + tex`(-\infty,-1)` + ' و ' + tex`(3,\infty)` + '، وتناقص في ' + tex`(-1,3)` + '.'),
              st('Points, y from f: maximum ' + tex`(-1,6)` + ', minimum ' + tex`(3,-26)` + '.', 'النقط، والـ y من f: القمة ' + tex`(-1,6)` + ' والقاع ' + tex`(3,-26)` + '.')]),
            F('b', '2021/22', 'Q4 b', tex`f(x)=x^3-3x^2-9x+1` + '. Concave up, concave down, inflection.', [
              st('Second derivative.', 'المشتقة التانية.', texd`f''=6x-6=0\ \Rightarrow\ x=1`),
              st(tex`f''(0)=-6` + ': concave down on ' + tex`(-\infty,1)` + '.<br/>' + tex`f''(2)=6` + ': concave up on ' + tex`(1,\infty)` + '.', 'عند الصفر ' + tex`f''(0)=-6` + ': مقعر لتحت في ' + tex`(-\infty,1)` + '.<br/>وعند 2 ' + tex`f''(2)=6` + ': مقعر لفوق في ' + tex`(1,\infty)` + '.'),
              st('The sign changes, ' + tex`f(1)=-10` + ': inflection ' + tex`(1,-10)` + '.', 'الإشارة اتغيرت، و ' + tex`f(1)=-10` + ': نقطة الانقلاب ' + tex`(1,-10)` + '.')])]} />`),
        page(html`
          <${H2}>${t('Fill the sign chart (24/25)', 'املا جدول الإشارات (24/25)')}</${H2}>
          ${p('Final 2024/25 Q4 b: ' + tex`f(x)=3x^4-4x^3+2` + '.', 'فاينل 2024/25 سؤال 4 b: الدالة ' + tex`f(x)=3x^4-4x^3+2` + '.')}
          ${ex(null, [texd`f'=12x^2(x-1)`, texd`f''=12x(3x-2)`])}
          <${Signs} id="sg-24" parts=${[
            { h: tex`f'`, cols: [[tex`(-\infty,0)`, '−1', '−24', '−', ['down', 'نازل']], [tex`(0,1)`, '0.5', '−1.5', '−', ['down', 'نازل']], [tex`(1,\infty)`, '2', '48', '+', ['up', 'طالع']]] },
            { h: tex`f''`, cols: [[tex`(-\infty,0)`, '−1', '60', '+', ['∪', '∪']], [tex`(0,\frac23)`, '0.5', '−3', '−', ['∩', '∩']], [tex`(\frac23,\infty)`, '1', '12', '+', ['∪', '∪']]] }]} />
          <${Hand}>${t('tap a cell for +, tap again for −', 'دوسة للموجب ودوسة تانية للسالب')}</${Hand}>`),
        page(html`
          <${H2}>${t('The fourth-degree trap', 'فخ الدرجة الرابعة')}</${H2}>
          <${Prob} id="p-quart" tabs=${[
            F('24/25 i', '2024/25', 'Q4 b i (and 2017/18)', tex`f(x)=3x^4-4x^3+2` + '. Increasing, decreasing, local maximum and minimum.', [
              st('Critical values.', 'القيم الحرجة.', texd`12x^3-12x^2=12x^2(x-1)=0`, texd`x=0,\quad x=1`),
              st(tex`12x^2` + ' is never negative, so only ' + tex`x-1` + ' gives the sign.<br/>Decreasing on ' + tex`(-\infty,1)` + ', increasing on ' + tex`(1,\infty)` + '.', 'الـ ' + tex`12x^2` + ' عمرها ما تبقى سالبة، فالإشارة من ' + tex`x-1` + ' بس.<br/>تناقص في ' + tex`(-\infty,1)` + ' وتزايد في ' + tex`(1,\infty)` + '.'),
              st('Minimum ' + tex`(1,1)` + '. At 0 no change of sign: <b>no local maximum</b>.', 'القاع ' + tex`(1,1)` + '. وعند الصفر الإشارة ماتغيرتش: <b>مفيش قمة</b>.')]),
            F('ii', '2024/25', 'Q4 b ii', tex`f(x)=3x^4-4x^3+2` + '. Concavity and points of inflection.', [
              st('Second derivative.', 'المشتقة التانية.', texd`36x^2-24x=12x(3x-2)=0`, texd`x=0,\quad x=\tfrac23`),
              st('Concave up on ' + tex`(-\infty,0)` + ' and ' + tex`(\frac23,\infty)` + ', concave down on ' + tex`(0,\frac23)` + '.', 'مقعر لفوق في ' + tex`(-\infty,0)` + ' و ' + tex`(\frac23,\infty)` + '، ولتحت في ' + tex`(0,\frac23)` + '.'),
              st('Both change sign, so both are inflection points: ' + tex`(0,2)` + ' and ' + tex`(\frac23,\frac{38}{27})` + '.', 'الاتنين الإشارة اتغيرت عندهم، فالاتنين انقلاب: ' + tex`(0,2)` + ' و ' + tex`(\frac23,\frac{38}{27})` + '.')]),
            F('18/19', '2018/19', 'P2 Q1', tex`f(x)=(x-2)^4+1` + '. ' + tex`f'` + ' and ' + tex`f''` + ', increase, decrease, maximum, minimum, concavity, inflection.', [
              st('Derivatives.', 'المشتقات.', texd`f'=4(x-2)^3,\quad f''=12(x-2)^2`),
              st(tex`f'(1)=-4` + ' and ' + tex`f'(3)=4` + ': decreasing on ' + tex`(-\infty,2)` + ', increasing on ' + tex`(2,\infty)` + '. Minimum ' + tex`(2,1)` + ', no maximum.', 'عند 1 تطلع <bdi dir="ltr">−4</bdi> وعند 3 تطلع 4: تناقص في ' + tex`(-\infty,2)` + ' وتزايد في ' + tex`(2,\infty)` + '. القاع ' + tex`(2,1)` + ' ومفيش قمة.'),
              st(tex`f''\ge0` + ': concave up on both sides of 2. ' + tex`f''(2)=0` + ' but no change of sign: <b>no inflection point</b>.', 'المشتقة التانية ' + tex`\ge0` + ': مقعر لفوق على الناحيتين. وعند 2 بصفر بس الإشارة ماتغيرتش: <b>مفيش انقلاب</b>.')]),
            V(tex`f(x)=x^3-6x^2+9x+2` + '. The full study.', [
              st('First derivative.', 'المشتقة الأولى.', texd`f'=3x^2-12x+9=3(x-1)(x-3)`),
              st('Signs +, −, +. Maximum ' + tex`(1,6)` + ', minimum ' + tex`(3,2)` + '.', 'الإشارات موجب وسالب وموجب. القمة ' + tex`(1,6)` + ' والقاع ' + tex`(3,2)` + '.'),
              st('Second derivative.', 'المشتقة التانية.', texd`f''=6x-12=0\ \Rightarrow\ x=2`),
              st('Concave down before 2, up after it. Inflection ' + tex`(2,4)` + '.', 'قبل 2 مقعر لتحت وبعدها لفوق. الانقلاب ' + tex`(2,4)` + '.')])]} />`),
        page(html`
          <${H2}>${t('A closed interval changes the answer', 'الفترة المقفولة بتغيّر الإجابة')}</${H2}>
          ${exam(mq('q-closed', 5, /^Thelocalmaximumvalueofthefunction/))}
          ${p('The lecture counts the end point (6, 55) as a local maximum too. On the whole line the only one is (−1, 6).', 'المحاضرة بتعد نقطة الطرف <bdi dir="ltr">(6, 55)</bdi> قمة كمان. ومن غير فترة فيه واحدة بس: <bdi dir="ltr">(−1, 6)</bdi>.')}`),

        page(html`
          <${H1}>${t('9. Integrals: which method?', 'المسألة 9: التكامل، أنهي طريقة؟')}</${H1}>
          <${Deck} id="dk1" cards=${[
            [texd`\int\frac{4x^{10}-2x^4+15x^2}{x^3}\,dx`, 0, 'One term below: divide every term by ' + tex`x^3` + '.', 'المقام حد واحد: اقسم كل حد على ' + tex`x^3` + '.', 'Final 2023/24'],
            [texd`\int x\ln x\,dx`, 2, 'Two kinds multiplied, and ' + tex`\ln x` + ' has no simple integral: by parts, ' + tex`u=\ln x` + '.', 'نوعين مضروبين، والـ ' + tex`\ln x` + ' مش في الجدول: by parts والـ ' + tex`u=\ln x` + '.', 'Finals 2025/26, 2024/25'],
            [texd`\int\frac{x}{(x^2+4)^5}\,dx`, 1, 'The derivative of ' + tex`x^2+4` + ' is ' + tex`2x` + ', and x is there.', 'مشتقة ' + tex`x^2+4` + ' هي ' + tex`2x` + '، والـ x موجودة فوق.', 'Final 2025/26'],
            [texd`\int\frac{7}{x^2+4x+5}\,dx`, 3, tex`4^2-4\cdot5<0` + ': it does not factor, and only a number is on top.', 'المميز ' + tex`4^2-4\cdot5<0` + ': مابتتحللش، وفوق رقم بس.', 'Final 2023/24'],
            [texd`\int\frac{5x-3}{x^2-2x-3}\,dx`, 4, 'The bottom factors: ' + tex`(x+1)(x-3)` + '.', 'المقام بيتحلل: ' + tex`(x+1)(x-3)` + '.', 'Final 2022/23'],
            [texd`\int\sin^2x\,dx`, 5, tex`\sin^2x=\frac12(1-\cos2x)` + ' removes the square.', 'المتطابقة ' + tex`\sin^2x=\frac12(1-\cos2x)` + ' بتشيل التربيع.', 'Final 2022/23'],
            [texd`\int(w+\sqrt[3]w)(4-w^2)\,dw`, 0, 'Open the brackets, then powers.', 'افتح الأقواس وبعدين أسس.', 'Final 2024/25'],
            [texd`\int(2x+1)e^x\,dx`, 2, 'A polynomial times e: by parts, u is the polynomial.', 'كثيرة حدود في e: يعني by parts والـ u هي كثيرة الحدود.', 'Final 2022/23']]} />`, t('Integrals', 'مسائل التكامل')),
        page(html`
          <${H2}>${t('Look-alikes (ours)', 'شبه بعض (من عندنا)')}</${H2}>
          <${Deck} id="dk2" cards=${[
            [texd`\int xe^{x^2}\,dx`, 1, 'The derivative of ' + tex`x^2` + ' is there (x). Substitution.', 'مشتقة ' + tex`x^2` + ' موجودة اللي هي x. يبقى تعويض.'],
            [texd`\int xe^x\,dx`, 2, 'The derivative of the power is 1, so x is a second factor: by parts.', 'مشتقة الأس 1، فالـ x دي عامل تاني: by parts.'],
            [texd`\int\frac{\ln x}{x}\,dx`, 1, tex`\frac1x` + ' is the derivative of ' + tex`\ln x` + ': ' + tex`\frac{(\ln x)^2}{2}+c` + '.', 'الـ ' + tex`\frac1x` + ' هي مشتقة ' + tex`\ln x` + ': الناتج ' + tex`\frac{(\ln x)^2}{2}+c` + '.'],
            [texd`\int\frac{\ln x}{x^2}\,dx`, 2, tex`\frac{1}{x^2}` + ' is not the derivative of ' + tex`\ln x` + ': by parts.', 'الـ ' + tex`\frac{1}{x^2}` + ' مش مشتقة ' + tex`\ln x` + ': يعني by parts.'],
            [texd`\int\frac{dx}{x^2-4}`, 4, 'Minus: it factors into ' + tex`(x-2)(x+2)` + '.', 'فيه ناقص: بتتحلل ' + tex`(x-2)(x+2)` + '.'],
            [texd`\int\frac{dx}{x^2+4}`, 0, 'Plus: straight from the table, ' + tex`\frac12\tan^{-1}\frac x2+c` + '.', 'فيه زائد: من الجدول على طول، ' + tex`\frac12\tan^{-1}\frac x2+c` + '.'],
            [texd`\int\frac{x}{x^2+4}\,dx`, 1, 'Now x is on top: ' + tex`\frac12\ln(x^2+4)+c` + '.', 'هنا x فوق: ' + tex`\frac12\ln(x^2+4)+c` + '.'],
            [texd`\int\tan^2x\,dx`, 5, tex`\tan^2x=\sec^2x-1` + ', so ' + tex`\tan x-x+c` + '.', 'المتطابقة ' + tex`\tan^2x=\sec^2x-1` + '، فالناتج ' + tex`\tan x-x+c` + '.']]} />`),

        page(html`
          <${H2}>${t('Rewrite first, then powers', 'غيّر الشكل الأول، وبعدين أسس')}</${H2}>
          <${Prob} id="p-alg" tabs=${[
            F('24/25 ii', '2024/25', 'Q3 b ii', 'Evaluate: ' + tex`\int(w+\sqrt[3]w)(4-w^2)\,dw`, [
              st('Open the brackets. ' + tex`w^{1/3}\cdot w^2=w^{7/3}` + '.', 'افتح الأقواس. و ' + tex`w^{1/3}\cdot w^2=w^{7/3}` + '.', texd`\int(4w-w^3+4w^{1/3}-w^{7/3})\,dw`),
              st('Add 1, divide by the new power.', 'زوّد 1 واقسم على الأس الجديد.', texd`=2w^2-\tfrac14w^4`, texd`+\,3w^{4/3}-\tfrac{3}{10}w^{10/3}+c`)]),
            F('iii', '2024/25', 'Q3 b iii', 'Evaluate: ' + tex`\int(3x^2+5x+1)\,dx`, [
              st('Term by term.', 'كل حد لوحده.', texd`=3\cdot\frac{x^3}{3}+5\cdot\frac{x^2}{2}+x+c`),
              st('Tidy.', 'بسّط.', texd`=x^3+\tfrac52x^2+x+c`)]),
            F('23/24 i', '2023/24', 'Q3 a i', 'Calculate: ' + tex`\int\frac{4x^{10}-2x^4+15x^2}{x^3}\,dx`, [
              st('Divide every term.', 'اقسم كل حد.', texd`\int\left(4x^7-2x+\frac{15}{x}\right)dx`),
              st('The last one is a logarithm.', 'آخر حد لوغاريتم.', texd`=\tfrac12x^8-x^2+15\ln|x|+c`)]),
            F('iii', '2023/24', 'Q3 a iii', 'Calculate: ' + tex`\int\left(3\sqrt x+\frac{7}{x^5}+\frac{1}{6\sqrt x}\right)dx`, [
              st('Everything as a power.', 'حوّل كله لأسس.', texd`\int(3x^{1/2}+7x^{-5}+\tfrac16x^{-1/2})\,dx`),
              st('Add 1, divide: ' + tex`\frac32` + ', −4, ' + tex`\frac12` + '.', 'زوّد 1 واقسم: ' + tex`\frac32` + ' و <bdi dir="ltr">−4</bdi> و ' + tex`\frac12` + '.', texd`=2x^{3/2}-\frac{7}{4x^4}+\tfrac13\sqrt x+c`)])]} />`),
        page(html`
          <${H2}>${t('Straight from the table', 'من الجدول على طول')}</${H2}>
          <${Prob} id="p-tab" tabs=${[
            F('22/23', '2022/23', 'Q2 a 2', 'Evaluate: ' + tex`\int(3e^x+5\cos x-10\sec^2x)\,dx`, [
              st('Three table lines.', 'تلات سطور من الجدول.', texd`=3e^x+5\sin x-10\tan x+c`)]),
            F('18/19', '2018/19', 'P2 Q3 a i', 'Evaluate: ' + tex`\int(\sqrt[3]t+2\sin t)\,dt`, [
              st('Root as a power.', 'الجذر على شكل أس.', texd`\int(t^{1/3}+2\sin t)\,dt`),
              st('sin brings a minus.', 'الـ sin بتجيب سالب.', texd`=\tfrac34t^{4/3}-2\cos t+c`)]),
            F('17/18', '2017/18', 'P2 Q5 a i', 'Evaluate: ' + tex`\int(3e^{3x}+5\cosh5x-10\sec^2x)\,dx`, [
              st('Divide by the number beside x.', 'اقسم على الرقم اللي جنب x.', texd`=3\cdot\frac{e^{3x}}{3}+5\cdot\frac{\sinh5x}{5}`, texd`-\,10\tan x+c`),
              st('Tidy.', 'بسّط.', texd`=e^{3x}+\sinh5x-10\tan x+c`)]),
            V('Evaluate: ' + tex`\int(4e^{2x}-6\sin3x+\frac5x)\,dx`, [
              st('Divide by 2 and by 3; the minus of sin turns − into +.', 'اقسم على 2 وعلى 3. وسالب الـ sin بيقلب الناقص لزائد.', texd`=2e^{2x}+2\cos3x+5\ln|x|+c`)])]} />`),
        page(html`
          <${H2}>${t('An identity, or split the fraction', 'متطابقة، أو قسّم الكسر')}</${H2}>
          <${Prob} id="p-id" tabs=${[
            F('22/23', '2022/23', 'Q2 a 1', 'Evaluate: ' + tex`\int\sin^2x\,dx`, [
              st('It is <b>not</b> ' + tex`\frac{\sin^3x}{3}` + ': no ' + tex`\cos x` + ' is there. Use the identity.', 'الناتج <b>مش</b> ' + tex`\frac{\sin^3x}{3}` + ' لأن مفيش ' + tex`\cos x` + '. استخدم المتطابقة.', texd`\sin^2x=\tfrac12(1-\cos2x)`),
              st('Integrate; ' + tex`\cos2x` + ' gives ' + tex`\frac{\sin2x}{2}` + '.', 'كامل، و ' + tex`\cos2x` + ' بتدّي ' + tex`\frac{\sin2x}{2}` + '.', texd`=\tfrac12x-\tfrac14\sin2x+c`)]),
            F('17/18', '2017/18', 'P2 Q5 a ii', 'Evaluate: ' + tex`\int\left(\frac{1-x}{\sqrt{1-x^2}}+6\sec x\tan x+\frac{1}{3x}\right)dx`, [
              st('Split the first fraction: 1 over the root is in the table.', 'قسّم أول كسر: الواحد على الجذر في الجدول.', texd`\int\frac{dx}{\sqrt{1-x^2}}=\sin^{-1}x`),
              st('−x over the root is the derivative of the root.', 'الـ <bdi dir="ltr">−x</bdi> على الجذر هي مشتقة الجذر.', texd`\int\frac{-x}{\sqrt{1-x^2}}\,dx=\sqrt{1-x^2}`),
              st('Together with the other two.', 'مع الاتنين الباقيين.', texd`=\sin^{-1}x+\sqrt{1-x^2}`, texd`+\,6\sec x+\tfrac13\ln|x|+c`)]),
            V('Evaluate: ' + tex`\int\cos^23x\,dx`, [
              st('Same identity with a plus; the angle doubles to 6x.', 'نفس المتطابقة بالزائد، والزاوية اتضاعفت وبقت ‎6x.', texd`\cos^23x=\tfrac12(1+\cos6x)`),
              st('Integrate.', 'كامل.', texd`=\tfrac12x+\tfrac{1}{12}\sin6x+c`)])]} />`),

        page(html`
          <${H2}>${t('10. Substitution', 'المسألة 10: التعويض')}</${H2}>
          <${Prob} id="p-sub" tabs=${[
            R(['u = the inner function (bracket, power, root, or bottom).', 'Write ' + tex`du` + ', and solve it for the piece you have, such as ' + tex`x\,dx` + '.', 'Change <b>everything</b> to u. No x may stay.', 'Integrate, then put the x back.', 'Only a number may be missing. A missing x means another method.'],
              ['خد u هي اللي جوه (القوس أو الأس أو الجذر أو المقام).', 'اكتب ' + tex`du` + ' وهات منها الحتة اللي معاك زي ' + tex`x\,dx` + '.', 'حوّل <b>كل حاجة</b> لـ u. مفيش x تفضل.', 'كامل، وبعدين رجّع x.', 'الناقص ينفع يبقى رقم بس. لو ناقص x يبقى طريقة تانية.']),
            F('25/26', '2025/26', 'Q2 a ii', 'Evaluate: ' + tex`\int\frac{x}{(x^2+4)^5}\,dx`, [
              st('Choose u.', 'اختار u.', texd`u=x^2+4,\quad x\,dx=\tfrac12\,du`),
              st('In u.', 'بدلالة u.', texd`\tfrac12\int u^{-5}\,du=\tfrac12\cdot\frac{u^{-4}}{-4}+c`),
              st('Back to x.', 'ارجع لـ x.', texd`=-\frac{1}{8(x^2+4)^4}+c`)]),
            F('24/25', '2024/25', 'Q3 b iv', 'Evaluate: ' + tex`\int\frac{x}{3x^2+1}\,dx`, [
              st('Choose u.', 'اختار u.', texd`u=3x^2+1,\quad x\,dx=\tfrac16\,du`),
              st('In u it is a logarithm.', 'بدلالة u بقت لوغاريتم.', texd`\tfrac16\int\frac{du}{u}=\tfrac16\ln(3x^2+1)+c`)]),
            M2('Math II', 'Q1', '3) ' + tex`\int xe^{x^2+3}\,dx` + ' 4) ' + tex`\int\frac{x}{x^2+1}\,dx` + ' 5) ' + tex`\int x^4(4-2x^5)^4\,dx`, [
              st('3) ' + tex`u=x^2+3` + ', half missing.', 'التالتة: ' + tex`u=x^2+3` + ' وناقص نص.', texd`=\tfrac12e^{x^2+3}+c`),
              st('4) ' + tex`u=x^2+1` + '.', 'الرابعة: ' + tex`u=x^2+1` + '.', texd`=\tfrac12\ln(x^2+1)+c`),
              st('5) ' + tex`u=4-2x^5` + ', ' + tex`x^4dx=-\frac{1}{10}du` + '.', 'الخامسة: ' + tex`u=4-2x^5` + ' و ' + tex`x^4dx=-\frac{1}{10}du` + '.', texd`=-\frac{(4-2x^5)^5}{50}+c`)]),
            V('Evaluate: ' + tex`\int\frac{x^2}{(x^3+1)^4}\,dx`, [
              st('Choose u.', 'اختار u.', texd`u=x^3+1,\quad x^2\,dx=\tfrac13\,du`),
              st('In u.', 'بدلالة u.', texd`\tfrac13\int u^{-4}\,du=\tfrac13\cdot\frac{u^{-3}}{-3}+c`),
              st('Back to x.', 'ارجع لـ x.', texd`=-\frac{1}{9(x^3+1)^3}+c`)])]} />`),

        page(html`
          <${H2}>${t('11. By parts, with ln x', 'المسألة 11: by parts مع ln x')}</${H2}>
          <${Prob} id="p-ln" tabs=${[
            R(['Formula: ' + tex`\int u\,dv=uv-\int v\,du` + '.', 'u by <b>ILATE</b>: Inverse, Logarithm, Algebraic, Trig, Exponential. The first you meet is u.', 'Write four things: u, du, dv, v.', 'Put them in. The new integral must be <b>easier</b>.', 'With ' + tex`x^n\ln x` + ' always ' + tex`u=\ln x` + '.'],
              ['القانون: ' + tex`\int u\,dv=uv-\int v\,du` + '.', 'اختار u بترتيب <b>ILATE</b>: عكسية، لوغاريتم، جبرية، مثلثية، أسية. أول واحدة تقابلك هي u.', 'اكتب أربع حاجات: u و du و dv و v.', 'عوّض. والتكامل الجديد لازم يبقى <b>أسهل</b>.', 'مع ' + tex`x^n\ln x` + ' دايمًا ' + tex`u=\ln x` + '.']),
            F('25/26', '2025/26', 'Q2 a i (and 2024/25)', 'Evaluate: ' + tex`\int x\ln x\,dx`, [
              st('The four pieces.', 'الأربع حاجات.', texd`u=\ln x,\quad du=\tfrac1x\,dx`, texd`dv=x\,dx,\quad v=\tfrac{x^2}{2}`),
              st('Put them in; one x cancels.', 'عوّض، وهتتشطب x واحدة.', texd`=\frac{x^2}{2}\ln x-\frac12\int x\,dx`),
              st('Finish.', 'خلّص.', texd`=\frac{x^2}{2}\ln x-\frac{x^2}{4}+c`)]),
            F('23/24', '2023/24', 'Q3 a ii', 'Calculate: ' + tex`\int x^2\ln x\,dx`, [
              st('The four pieces.', 'الأربع حاجات.', texd`u=\ln x,\quad du=\tfrac1x\,dx`, texd`dv=x^2\,dx,\quad v=\tfrac{x^3}{3}`),
              st('Put them in.', 'عوّض.', texd`=\frac{x^3}{3}\ln x-\frac13\int x^2\,dx`),
              st('Finish.', 'خلّص.', texd`=\frac{x^3}{3}\ln x-\frac{x^3}{9}+c`)]),
            V('Evaluate: ' + tex`\int x^4\ln x\,dx`, [
              st(tex`u=\ln x` + ', ' + tex`v=\frac{x^5}{5}` + '.', 'خد ' + tex`u=\ln x` + ' و ' + tex`v=\frac{x^5}{5}` + '.', texd`=\frac{x^5}{5}\ln x-\frac15\int x^4\,dx`),
              st('Finish.', 'خلّص.', texd`=\frac{x^5}{5}\ln x-\frac{x^5}{25}+c`),
              st('The pattern: ' + tex`\frac{x^{m}}{m}\ln x-\frac{x^{m}}{m^2}+c` + ' with ' + tex`m=n+1` + '. (Our note.)', 'الشكل العام: ' + tex`\frac{x^{m}}{m}\ln x-\frac{x^{m}}{m^2}+c` + ' والـ ' + tex`m=n+1` + '. (ملحوظة من عندنا.)')])]} />`),
        page(html`
          <${H2}>${t('By parts, with a polynomial', 'الـ by parts مع كثيرة حدود')}</${H2}>
          <${Prob} id="p-poly" tabs=${[
            F('22/23', '2022/23', 'Q2 a 4', 'Evaluate: ' + tex`\int(2x+1)e^x\,dx`, [
              st('u is the polynomial.', 'الـ u هي كثيرة الحدود.', texd`u=2x+1,\quad du=2\,dx`, texd`dv=e^x\,dx,\quad v=e^x`),
              st('Put them in.', 'عوّض.', texd`=(2x+1)e^x-\int2e^x\,dx`),
              st('Finish.', 'خلّص.', texd`=(2x+1)e^x-2e^x+c`, texd`=(2x-1)e^x+c`)]),
            M2('Math II', 'Q2', 'By parts: ' + tex`\int x\cos x\,dx` + ' and ' + tex`\int x^3\ln x\,dx`, [
              st('First: ' + tex`u=x` + ', ' + tex`v=\sin x` + '.', 'الأولى: ' + tex`u=x` + ' و ' + tex`v=\sin x` + '.', texd`=x\sin x-\int\sin x\,dx`, texd`=x\sin x+\cos x+c`),
              st('Second: ' + tex`u=\ln x` + ', ' + tex`v=\frac{x^4}{4}` + '.', 'التانية: ' + tex`u=\ln x` + ' و ' + tex`v=\frac{x^4}{4}` + '.', texd`=\frac{x^4}{4}\ln x-\frac{x^4}{16}+c`)]),
            V('Evaluate: ' + tex`\int(3x-2)e^x\,dx`, [
              st(tex`u=3x-2` + ', ' + tex`du=3\,dx` + ', ' + tex`v=e^x` + '.', 'خد ' + tex`u=3x-2` + ' و ' + tex`du=3\,dx` + ' و ' + tex`v=e^x` + '.', texd`=(3x-2)e^x-3e^x+c`),
              st('Tidy.', 'بسّط.', texd`=(3x-5)e^x+c`)])]} />
          <${Grow} />
          <${Hand}>${t('check in one line: differentiate your answer', 'راجع في سطر: اشتق إجابتك')}</${Hand}>`),

        page(html`
          <${H2}>${t('12. Complete the square', 'المسألة 12: إكمال المربع')}</${H2}>
          <${Prob} id="p-sq" tabs=${[
            R(['Only for a quadratic below that does <b>not</b> factor, with a number on top.', 'Half of the x-number goes in the bracket: ' + tex`x^2+4x` + ' gives ' + tex`(x+2)^2` + '.', 'Subtract the square of that half: −4.', 'Form: ' + tex`\int\frac{du}{u^2+a^2}=\frac1a\tan^{-1}\frac ua+c` + '.', 'The number on top stays outside.'],
              ['بس لما المقام تربيعي <b>مابيتحللش</b> وفوق رقم.', 'نص معامل x يدخل القوس: ' + tex`x^2+4x` + ' تدّي ' + tex`(x+2)^2` + '.', 'اطرح مربع النص ده: <bdi dir="ltr">−4</bdi>.', 'الشكل: ' + tex`\int\frac{du}{u^2+a^2}=\frac1a\tan^{-1}\frac ua+c` + '.', 'الرقم اللي فوق يستنى بره.']),
            F('22/23', '2022/23', 'Q2 a 3', 'Evaluate: ' + tex`\int\frac{1}{x^2+4x+5}\,dx`, [
              st('The square.', 'اعمل المربع.', texd`x^2+4x+5=(x+2)^2-4+5`, texd`=(x+2)^2+1`),
              st('Now ' + tex`u=x+2` + ' and ' + tex`a=1` + '.', 'دلوقتي ' + tex`u=x+2` + ' و ' + tex`a=1` + '.', texd`=\tan^{-1}(x+2)+c`)]),
            F('23/24', '2023/24', 'Q3 a iv', 'Calculate: ' + tex`\int\frac{7}{x^2+4x+5}\,dx`, [
              st('The same bottom.', 'نفس المقام.', texd`=7\int\frac{dx}{(x+2)^2+1}`),
              st('The 7 stays outside.', 'الـ 7 بره.', texd`=7\tan^{-1}(x+2)+c`)]),
            V('Evaluate: ' + tex`\int\frac{dx}{x^2+6x+13}`, [
              st('Half of 6 is 3.', 'نص الـ 6 هو 3.', texd`x^2+6x+13=(x+3)^2+4`),
              st(tex`a=2` + ', so ' + tex`\frac1a=\frac12` + '.', 'هنا ' + tex`a=2` + ' فالـ ' + tex`\frac1a=\frac12` + '.', texd`=\tfrac12\tan^{-1}\frac{x+3}{2}+c`)])]} />`),
        page(html`
          <${H2}>${t('13. Partial fractions', 'المسألة 13: الكسور الجزئية')}</${H2}>
          <${Prob} id="p-pf" tabs=${[
            R(['Top degree smaller than the bottom? If not, divide first.', 'Factor the bottom. One letter over each factor.', 'Multiply out: top = A(…) + B(…).', 'Put in the x that makes one bracket zero: one letter falls out.', 'Integrate: every piece is a logarithm.'],
              ['درجة البسط أصغر من المقام؟ لو لأ اقسم الأول.', 'حلل المقام، وحرف فوق كل عامل.', 'اضرب في المقام كله: البسط بقى مجموع A في قوس و B في قوس.', 'عوّض بالـ x اللي بتصفّر قوس: حرف واحد يفضل.', 'كامل: كل حتة لوغاريتم.']),
            F('22/23', '2022/23', 'Q2 a 5', 'Evaluate: ' + tex`\int\frac{5x-3}{x^2-2x-3}\,dx`, [
              st('Factor and split.', 'حلل وقسّم.', texd`\frac{5x-3}{(x+1)(x-3)}=\frac{A}{x+1}+\frac{B}{x-3}`),
              st('Multiply out.', 'اضرب في المقام.', texd`5x-3=A(x-3)+B(x+1)`),
              st(tex`x=3` + ': ' + tex`12=4B` + ', ' + tex`B=3` + '.<br/>' + tex`x=-1` + ': ' + tex`-8=-4A` + ', ' + tex`A=2` + '.', 'عند ' + tex`x=3` + ': ' + tex`12=4B` + ' يبقى ' + tex`B=3` + '.<br/>عند ' + tex`x=-1` + ': ' + tex`-8=-4A` + ' يبقى ' + tex`A=2` + '.'),
              st('Integrate.', 'كامل.', texd`=2\ln|x+1|+3\ln|x-3|+c`)]),
            V('Evaluate: ' + tex`\int\frac{7x+5}{x^2+x-2}\,dx`, [
              st('Factor and split.', 'حلل وقسّم.', texd`\frac{7x+5}{(x+2)(x-1)}=\frac{A}{x+2}+\frac{B}{x-1}`),
              st('Multiply out: ' + tex`7x+5=A(x-1)+B(x+2)` + '.', 'اضرب في المقام: ' + tex`7x+5=A(x-1)+B(x+2)` + '.'),
              st(tex`x=1` + ': ' + tex`12=3B` + ', ' + tex`B=4` + '.<br/>' + tex`x=-2` + ': ' + tex`-9=-3A` + ', ' + tex`A=3` + '.', 'عند ' + tex`x=1` + ': ' + tex`12=3B` + ' يبقى ' + tex`B=4` + '.<br/>عند ' + tex`x=-2` + ': ' + tex`-9=-3A` + ' يبقى ' + tex`A=3` + '.'),
              st('Integrate.', 'كامل.', texd`=3\ln|x+2|+4\ln|x-1|+c`)])]} />`),

        page(html`
          <${H2}>${t('14. Definite: change the limits too', 'المسألة 14: المحدد، غيّر الحدود كمان')}</${H2}>
          <${Prob} id="p-def2" tabs=${[
            R(['Find F, then ' + tex`F(b)-F(a)` + '. No c.', 'With substitution you have two safe ways:', '<b>Way 1:</b> change the limits to u and stay in u.', '<b>Way 2:</b> go back to x and use the old limits.', 'Never the old limits with u.'],
              ['هات F، وبعدين ' + tex`F(b)-F(a)` + '. من غير c.', 'مع التعويض عندك طريقتين أمان:', '<b>الأولى:</b> غيّر الحدود لـ u وكمّل بـ u.', '<b>التانية:</b> ارجع لـ x واستخدم الحدود القديمة.', 'عمرك ما تحط الحدود القديمة مع u.']),
            F('18/19', '2018/19', 'P2 Q3 a ii', 'Evaluate: ' + tex`\int_{-1}^{1}[x^3(x^2-1)]\,dx`, [
              st('Open the bracket.', 'افتح القوس.', texd`\int_{-1}^{1}(x^5-x^3)\,dx=\left[\frac{x^6}{6}-\frac{x^4}{4}\right]_{-1}^{1}`),
              st('Both limits give the same number.', 'الحدين بيدّوا نفس الرقم.', texd`=\left(\tfrac16-\tfrac14\right)-\left(\tfrac16-\tfrac14\right)=0`)]),
            F('21/22', '2021/22', 'Q2.5', 'True or false: ' + tex`\int_1^6\frac{(\ln x)^6}{x}\,dx=\frac{(\ln6)^7}{7}`, [
              st(tex`u=\ln x` + '. New limits: ' + tex`\ln1=0` + ' and ' + tex`\ln6` + '.', 'خد ' + tex`u=\ln x` + '. الحدود الجديدة: ' + tex`\ln1=0` + ' و ' + tex`\ln6` + '.', texd`\int_0^{\ln6}u^6\,du=\left[\frac{u^7}{7}\right]_0^{\ln6}`),
              st('So it is <b>True</b>.', 'يبقى <b>صح</b>.', texd`=\frac{(\ln6)^7}{7}`)]),
            V('Evaluate: ' + tex`\int_0^2\frac{x}{x^2+1}\,dx`, [
              st(tex`u=x^2+1` + '. New limits: 1 and 5.', 'خد ' + tex`u=x^2+1` + '. الحدود الجديدة: 1 و 5.', texd`\tfrac12\int_1^5\frac{du}{u}=\tfrac12\ln5\approx0.805`),
              st('Old limits with u would give ' + tex`\frac12[\ln u]_0^2` + ', and ' + tex`\ln0` + ' does not exist.', 'لو سبت الحدود القديمة هتطلع ' + tex`\frac12[\ln u]_0^2` + '، و ' + tex`\ln0` + ' مش موجودة أصلًا.')])]} />`),

        page(html`
          <${H1}>${t('15. Area', 'المسألة 15: المساحة')}</${H1}>
          <${Prob} id="p-area" tabs=${[
            R(['Set the two functions equal: the meeting points.', 'A meeting point <b>inside</b> the interval? Two integrals.', 'Test one number: who is on top?', tex`\int(\text{upper}-\text{lower})\,dx` + ' on each piece.', 'Add the pieces. The area is positive.'],
              ['ساوي الدالتين: نقط التقاطع.', 'فيه نقطة تقاطع <b>جوه</b> الفترة؟ يبقى تكاملين.', 'جرّب رقم: مين فوق؟', 'كامل ' + tex`(\text{upper}-\text{lower})` + ' في كل حتة.', 'اجمع الحتت. والمساحة موجبة.']),
            F('22/23', '2022/23', 'Q2 b', 'The area bounded by ' + tex`y=x^2` + ' and ' + tex`y=2-x^2` + ' for ' + tex`0\le x\le2` + '.', [
              st('Meet: ' + tex`x^2=2-x^2` + ', so ' + tex`x=1` + ', inside.', 'التقاطع: ' + tex`x^2=2-x^2` + ' يعني ' + tex`x=1` + ' وهي جوه.'),
              st('From 0 to 1, ' + tex`2-x^2` + ' is on top.', 'من 0 لـ 1 اللي فوق ' + tex`2-x^2` + '.', texd`\int_0^1(2-2x^2)\,dx=\tfrac43`),
              st('From 1 to 2, ' + tex`x^2` + ' is on top.', 'من 1 لـ 2 اللي فوق ' + tex`x^2` + '.', texd`\int_1^2(2x^2-2)\,dx=\tfrac83`),
              st('Add.', 'اجمع.', texd`A=\tfrac43+\tfrac83=4`)]),
            F('23/24', '2023/24', 'Q2 b', 'The area between ' + tex`y=x^2-3x` + ' and the x-axis from ' + tex`x=0` + ' to ' + tex`x=4` + '.', [
              st('Crosses the axis at 0 and 3. Below it up to 3, above it after.', 'بيقطع المحور عند 0 و 3. تحت المحور لحد 3 وفوقه بعدها.'),
              st('First piece, axis on top.', 'أول حتة، والمحور فوق.', texd`\int_0^3(3x-x^2)\,dx=\tfrac{27}{2}-9=\tfrac92`),
              st('Second piece.', 'تاني حتة.', texd`\int_3^4(x^2-3x)\,dx=-\tfrac83+\tfrac92=\tfrac{11}{6}`),
              st('Add. In one go you would get ' + tex`-\frac83` + '.', 'اجمع. ولو كاملت مرة واحدة هتطلع ' + tex`-\frac83` + '.', texd`A=\tfrac92+\tfrac{11}{6}=\tfrac{19}{3}`)])]} />`),
        page(html`
          <${H2}>${t('Area: no limits given', 'المساحة من غير حدود')}</${H2}>
          <${Prob} id="p-area2" tabs=${[
            F('18/19', '2018/19', 'P2 Q3 b', 'R is enclosed by ' + tex`f(x)=2x-x^2` + ' and ' + tex`g(x)=x^2-2x` + '. Find its area.', [
              st('Meet: ' + tex`2x^2-4x=0` + ', so ' + tex`x=0` + ' and ' + tex`x=2` + '.', 'التقاطع: ' + tex`2x^2-4x=0` + ' يعني ' + tex`x=0` + ' و ' + tex`x=2` + '.'),
              st('Test 1: ' + tex`f=1` + ', ' + tex`g=-1` + '. f is on top.', 'جرّب 1: ' + tex`f=1` + ' و ' + tex`g=-1` + '. يبقى f فوق.', texd`A=\int_0^2(4x-2x^2)\,dx`),
              st('Compute.', 'احسب.', texd`=\left[2x^2-\tfrac23x^3\right]_0^2=8-\tfrac{16}{3}=\tfrac83`)]),
            F('17/18', '2017/18', 'P2 Q5 b', 'The area bounded by ' + tex`x=y^2` + ' and ' + tex`x=2-y^2` + '.', [
              st(tex`x=\dots` + ' means dy: right minus left. Meet: ' + tex`y=\pm1` + '.', 'لو ' + tex`x=\dots` + ' يبقى مع dy: يمين ناقص شمال. التقاطع ' + tex`y=\pm1` + '.'),
              st('At ' + tex`y=0` + ': 0 and 2, so ' + tex`2-y^2` + ' is on the right.', 'عند ' + tex`y=0` + ': القيم 0 و 2، يبقى ' + tex`2-y^2` + ' على اليمين.', texd`A=\int_{-1}^{1}(2-2y^2)\,dy`),
              st('Compute.', 'احسب.', texd`=\left[2y-\tfrac23y^3\right]_{-1}^{1}=\tfrac83`)]),
            V('The area between ' + tex`y=4x-x^2` + ' and ' + tex`y=x` + '.', [
              st('Meet: ' + tex`3x-x^2=0` + ', so 0 and 3.', 'التقاطع: ' + tex`3x-x^2=0` + ' يعني 0 و 3.'),
              st('Test 1: 3 against 1. The parabola is on top.', 'جرّب 1: القيم 3 و 1. القطع المكافئ فوق.', texd`A=\int_0^3(3x-x^2)\,dx`),
              st('Compute.', 'احسب.', texd`=\tfrac{27}{2}-9=\tfrac92`)])]} />`),
        page(html`
          <${H2}>${t('16. Volume of revolution', 'المسألة 16: حجم الدوران')}</${H2}>
          <${Prob} id="p-vol" tabs=${[
            R(['Touching the axis: disks, ' + tex`V=\pi\int r^2` + '.', 'A gap at the axis: washers, ' + tex`V=\pi\int(R^2-r^2)` + ', never ' + tex`(R-r)^2` + '.', 'Strip parallel to the axis: shells, ' + tex`V=2\pi\int(\text{radius})(\text{height})` + '.', 'About the x-axis the radius is y.', 'Square <b>first</b>, then integrate.'],
              ['لازقة في المحور: disks، والحجم ' + tex`V=\pi\int r^2` + '.', 'فيه فراغ عند المحور: washers، والحجم ' + tex`V=\pi\int(R^2-r^2)` + ' وعمرها ما تبقى ' + tex`(R-r)^2` + '.', 'الشريحة موازية للمحور: shells، والحجم ' + tex`V=2\pi\int(\text{radius})(\text{height})` + '.', 'حوالين محور x نصف القطر هو y.', 'ربّع <b>الأول</b> وبعدين كامل.']),
            F('17/18', '2017/18', 'P2 Q6 b', 'The region bounded by ' + tex`y=x^2+1` + ', ' + tex`x=1` + ', ' + tex`x=5` + ' revolves about the x axis. Find the volume.', [
              st('Radius ' + tex`x^2+1` + ': disks.', 'نصف القطر ' + tex`x^2+1` + ': يعني disks.', texd`V=\pi\int_1^5(x^4+2x^2+1)\,dx`),
              st('Integrate.', 'كامل.', texd`=\pi\left[\frac{x^5}{5}+\frac{2x^3}{3}+x\right]_1^5`),
              st('Put the limits.', 'عوّض بالحدود.', texd`=\pi\left(\tfrac{3124}{5}+\tfrac{248}{3}+4\right)`, texd`=\tfrac{10672}{15}\pi\approx2235.1`)]),
            V('The region under ' + tex`y=x+1` + ' from ' + tex`x=0` + ' to ' + tex`x=2` + ' revolves about the x axis.', [
              st('Radius ' + tex`x+1` + '.', 'نصف القطر ' + tex`x+1` + '.', texd`V=\pi\int_0^2(x^2+2x+1)\,dx`),
              st('Integrate and put the limits.', 'كامل وعوّض.', texd`=\pi\left(\tfrac83+4+2\right)=\tfrac{26}{3}\pi\approx27.2`)])]} />`),

        page(html`
          <${H2}>${t('17. Growth of a population', 'المسألة 17: نمو السكان')}</${H2}>
          <${Prob} id="p-gro" tabs=${[
            R([tex`P'=kP` + ' gives ' + tex`P=P_0e^{kt}` + '.', '"When?": divide by ' + tex`P_0` + ', take ln, divide by k.', '"Double": ' + tex`t=\frac{\ln2}{k}` + '.', '"How fast?": put P in ' + tex`P'=kP` + '. No e needed.', 'No k given? Find it from the second fact.'],
              ['من ' + tex`P'=kP` + ' يبقى ' + tex`P=P_0e^{kt}` + '.', 'سؤال "امتى؟": اقسم على ' + tex`P_0` + ' وخد ln واقسم على k.', 'سؤال "التضاعف": ' + tex`t=\frac{\ln2}{k}` + '.', 'سؤال "بسرعة قد إيه؟": عوّض بـ P في ' + tex`P'=kP` + ' من غير e.', 'لو مدّكش k هاتها من المعلومة التانية.']),
            F('18/19 a', '2018/19', 'P2 Q4 a, b, c', tex`P'(t)=0.01P(t)` + ', ' + tex`P(0)=300` + ', t in days. Find P. When is it 1200? When does it double?', [
              st('a) k is 0.01.', 'المطلوب الأول: الـ k بـ 0.01.', texd`P(t)=300e^{0.01t}`),
              st('b) ' + tex`e^{0.01t}=4` + '.', 'المطلوب التاني: ' + tex`e^{0.01t}=4` + '.', texd`t=100\ln4\approx138.6\ \text{days}`),
              st('c) ' + tex`e^{0.01t}=2` + '.', 'المطلوب التالت: ' + tex`e^{0.01t}=2` + '.', texd`t=100\ln2\approx69.3\ \text{days}`)]),
            F('d, e', '2018/19', 'P2 Q4 d, e', 'The same insects: how fast at 600? The average on [0, 4]?', [
              st('d) Use ' + tex`P'=0.01P` + '.', 'المطلوب d: من ' + tex`P'=0.01P` + '.', texd`0.01\cdot600=6\ \text{per day}`),
              st('e) The average is ' + tex`\frac{1}{b-a}\int_a^bf` + '. ‡', 'المطلوب e: المتوسط ' + tex`\frac{1}{b-a}\int_a^bf` + '. ‡', texd`\tfrac14\int_0^4300e^{0.01t}\,dt`, texd`=7500(e^{0.04}-1)\approx306.1`)]),
            F('17/18', '2017/18', 'P2 Q6 a', 'World population: 5.51 billion in 1993, 5.88 billion in 1998. When does it reach 7 billion?', [
              st(tex`t=0` + ' in 1993.', 'خد ' + tex`t=0` + ' في 1993.', texd`P=5.51e^{kt}`),
              st('Find k from ' + tex`t=5` + '.', 'هات k من ' + tex`t=5` + '.', texd`k=\tfrac15\ln\frac{5.88}{5.51}\approx0.013`),
              st('Put 7: during the year <b>2011</b>.', 'عوّض بـ 7: خلال سنة <b>2011</b>.', texd`t=\frac{1}{0.013}\ln\frac{7}{5.51}\approx18.4`)]),
            V(tex`P'(t)=0.05P(t)` + ', ' + tex`P(0)=200` + '. When is it 600? How fast then?', [
              st('The formula.', 'اكتب المعادلة.', texd`P=200e^{0.05t}`),
              st(tex`e^{0.05t}=3` + '.', 'المطلوب الأول: ' + tex`e^{0.05t}=3` + '.', texd`t=20\ln3\approx21.97`),
              st('Speed at 600.', 'السرعة عند 600.', texd`0.05\cdot600=30`)])]} />`),

        page(html`
          <${H2}>${t('18. Differential equations', 'المسألة 18: المعادلات التفاضلية')}</${H2}>
          <${Prob} id="p-de" tabs=${[
            R(['Factor the right side into ' + tex`g(x)\cdot h(y)` + '.', 'All y with dy, all x with dx.', 'Integrate both sides, <b>one</b> constant, written now.', 'A condition such as ' + tex`y(0)=2` + '? Find c.', 'Solve for y if it is easy.'],
              ['حلل لحد ما تبقى ' + tex`g(x)\cdot h(y)` + '.', 'كل y مع dy، وكل x مع dx.', 'كامل الطرفين، وثابت <b>واحد</b> تكتبه دلوقتي.', 'فيه شرط زي ' + tex`y(0)=2` + '؟ هات c.', 'هات y لو سهلة.']),
            M2('Q3.2', 'Q3.2', 'Solve: ' + tex`\frac{dy}{dx}=2xy^2`, [
              st('Separate.', 'افصل.', texd`y^{-2}\,dy=2x\,dx`),
              st('Integrate.', 'كامل.', texd`-\frac1y=x^2+c`),
              st('Solve for y (' + tex`y=0` + ' is a solution too).', 'هات y، و ' + tex`y=0` + ' حل كمان.', texd`y=-\frac{1}{x^2+c}`)]),
            M2('Q3.1', 'Q3.1', 'Solve: ' + tex`(x^2y+2x^2)\frac{dy}{dx}=xy+2y+x+2`, [
              st('Factor both sides.', 'حلل الطرفين.', texd`x^2(y+2)\frac{dy}{dx}=(x+2)(y+1)`),
              st('Separate, then split.', 'افصل وبعدين قسّم.', texd`\left(1+\frac{1}{y+1}\right)dy=\left(\frac1x+\frac{2}{x^2}\right)dx`),
              st('Integrate. ' + tex`y=-1` + ' is also a solution ‡.', 'كامل. و ' + tex`y=-1` + ' حل كمان ‡.', texd`y+\ln|y+1|=\ln|x|-\frac2x+c`)]),
            V('Solve: ' + tex`\frac{dy}{dx}=3x^2y` + ', ' + tex`y(0)=2`, [
              st('Separate.', 'افصل.', texd`\frac{dy}{y}=3x^2\,dx`),
              st('Integrate.', 'كامل.', texd`\ln|y|=x^3+c\ \Rightarrow\ y=Ce^{x^3}`),
              st(tex`y(0)=2` + ' gives ' + tex`C=2` + '.', 'من ' + tex`y(0)=2` + ' يبقى ' + tex`C=2` + '.', texd`y=2e^{x^3}`)])]} />`),
        page(html`
          <${H2}>${t('19. Once only, and not in the lectures ‡', 'المسألة 19: مرة واحدة ومش في المحاضرات ‡')}</${H2}>
          <${Prob} id="p-once" tabs=${[
            F('L’Hospital', '2017/18', 'P2 Q2 b', 'By using L\'Hospital\'s Rule find ' + tex`\lim_{x\to0}\left(\frac1x-\frac{1}{e^x-1}\right)`, [
              st(tex`\infty-\infty` + ': make one fraction.', 'شكلها ' + tex`\infty-\infty` + ': وحّد المقامات.', texd`\frac{e^x-1-x}{x(e^x-1)}\ \to\ \frac00`),
              st('Differentiate top and bottom <b>separately</b>. ‡', 'اشتق فوق لوحده وتحت <b>لوحده</b>. ‡', texd`\frac{e^x-1}{(e^x-1)+xe^x}\ \to\ \frac00`),
              st('Again.', 'تاني.', texd`\frac{e^x}{2e^x+xe^x}\ \to\ \frac12`)]),
            F(t('Sphere', 'الكرة'), '2017/18', 'P2 Q6 c', 'Use integration to find the surface of the sphere.', [
              st('Turn ' + tex`y=\sqrt{r^2-x^2}` + ' about the x-axis. ‡', 'لف ' + tex`y=\sqrt{r^2-x^2}` + ' حوالين محور x. ‡', texd`S=2\pi\int y\sqrt{1+(y')^2}\,dx`),
              st(tex`y'=\frac{-x}{\sqrt{r^2-x^2}}` + ', so the product is just r.', 'المشتقة ' + tex`y'=\frac{-x}{\sqrt{r^2-x^2}}` + ' فالضرب كله بـ r.', texd`y\sqrt{1+(y')^2}=r`),
              st('Integrate.', 'كامل.', texd`S=2\pi\int_{-r}^{r}r\,dx=4\pi r^2`)]),
            F(t('Average', 'المتوسط'), '2017/18', 'P1.5', 'The average value of ' + tex`f(x)=2+\sqrt x` + ' over [0, 4].', [
              st('Average ' + tex`=\frac{1}{b-a}\int_a^bf\,dx` + '. ‡', 'المتوسط ' + tex`=\frac{1}{b-a}\int_a^bf\,dx` + '. ‡', texd`\tfrac14\int_0^4(2+\sqrt x)\,dx`),
              st('Compute.', 'احسب.', texd`=\tfrac14\left(8+\tfrac{16}{3}\right)=\tfrac{10}{3}`)])]} />
          <${Grow} />
          <${Hand}>${t('study these last', 'دول ذاكرهم في الآخر')}</${Hand}>`),

        /* ── traps and showdowns ── */
        page(html`
          <${H1}>${t('The four traps', 'الفخاخ الأربعة')}</${H1}>
          <${Kn} items=${A ? [
            '<b>عامل السلسلة:</b> ' + tex`(e^{5x+1})'=5e^{5x+1}` + ' مش ' + tex`e^{5x+1}` + '. وفي التكامل العكس: اقسم على 5.',
            '<b>الـ c:</b> كل تكامل من غير حدود لازم c. واختيار من غير c غالبًا فخ، بس فيه ورق سايبها من كل الاختيارات.',
            '<b>الحدود:</b> عوّضت بـ u؟ الحدود تتغير لـ u، أو ترجع لـ x الأول.',
            '<b>إشارة cos:</b> ' + tex`(\cos x)'=-\sin x` + '، و ' + tex`\int\sin x\,dx=-\cos x+c` + '. أما ' + tex`\int\cos x\,dx=\sin x+c` + ' من غير سالب.'
          ] : [
            '<b>Chain factor:</b> ' + tex`(e^{5x+1})'=5e^{5x+1}` + ', not ' + tex`e^{5x+1}` + '. In the integral it is the opposite: divide by 5.',
            '<b>+ c:</b> every integral without limits needs it. A choice without c is often a trap, but some papers leave c out of every choice.',
            '<b>Limits:</b> you used u? Change the limits to u, or go back to x first.',
            '<b>Sign of cos:</b> ' + tex`(\cos x)'=-\sin x` + ' and ' + tex`\int\sin x\,dx=-\cos x+c` + '. But ' + tex`\int\cos x\,dx=\sin x+c` + ', no minus.'
          ]} />
          <${Talk} who="lens">${X('One cure for all four: <b>differentiate your answer</b> and compare.', 'علاج واحد للأربعة: <b>اشتق إجابتك</b> وقارن.')}</${Talk}>`, t('Traps and showdowns', 'فخاخ ومواجهات')),
        page(html`
          <${Box} kind="pencil">${S('Be the marker (ours): right ✓ or wrong ✗?', 'خليك المصحّح (من عندنا): صح ✓ ولا غلط ✗؟')}
          <${Sort} id="s-mark" bins=${[['✓', t('right', 'صح')], ['✗', t('wrong', 'غلط')]]} items=${[[tex`(\sin4x)'=\cos4x`, 1], [tex`\int e^{3x}dx=\frac13e^{3x}+c`, 0], [tex`\int\sin x\,dx=\cos x+c`, 1], [tex`(\ln(6x+1))'=\frac{6}{6x+1}`, 0], [tex`\int x^{-2}dx=-\frac1x+c`, 0], [tex`(x^2e^x)'=2xe^x`, 1]]} /></${Box}>
          <${Hand} red=${true}>${t('the 4, the minus, and half of a product rule are missing', 'ناقص: الـ 4، والسالب، ونص قاعدة الضرب')}</${Hand}>`),
        page(html`
          <${Fireside} sub=${t('Tonight: the Chain Rule (L4) and Substitution (L9).', 'الليلة: الـ Chain Rule والـ Substitution.')} />
          <${Chat} names=${['Chain Rule', 'Substitution']} lines=${A ? [
            [0, 'أنا باضرب في مشتقة اللي جوه.'], [1, 'وأنا بدوّر عليها عشان <b>أشيلها</b>.'],
            [0, 'يعني من غيري مالكش لازمة!'], [1, 'أنا إنت بس ماشي بالعكس.'],
            [0, 'أنا بشتغل مع أي دالة جوه.'], [1, 'أنا لأ. لو مشتقتها مش واقفة هناك بقف.'],
            [0, 'ولو ناقص رقم؟'], [1, 'أقسم عليه. إنما لو ناقص <b>x</b>، نادي by parts.']
          ] : [
            [0, 'I multiply by the derivative of the inside.'], [1, 'And I look for it, to <b>take it away</b>.'],
            [0, 'So without me you are nothing!'], [1, 'I am you, walking backwards.'],
            [0, 'I work with any function inside.'], [1, 'I do not. If its derivative is not standing there, I stop.'],
            [0, 'And if a number is missing?'], [1, 'I divide by it. But if an <b>x</b> is missing, call By Parts.']
          ]} />`),
        page(html`
          <${Interview} title=${t('f ′ and f ″ in one chair', 'المشتقة الأولى والتانية')} sub=${t('Who decides the maximum, and who the inflection point?', 'مين بيقرر القمة، ومين بيقرر الانقلاب؟')} lines=${A ? [
            ['المذيع', 'لما تبقى بصفر، يعني فيه قمة؟'],
            ['الأولى', 'مش لازم. أنا بصفر عند 0 في ' + tex`3x^4-4x^3+2` + ' ومفيش قمة ولا قاع. لازم <b>إشارتي تتغير</b>.'],
            ['المذيع', 'وإنتي يا تانية؟'],
            ['التانية', 'نفس الحكاية. أنا بصفر عند 2 في ' + tex`(x-2)^4+1` + ' ومفيش انقلاب.'],
            ['المذيع', 'مين فيكم ليه علاقة بالقمة؟'],
            ['التانية', 'الاتنين. لو هي بصفر وأنا <b>سالبة</b> تبقى قمة، ولو موجبة يبقى قاع. ولو أنا بصفر ارجعوا لإشارتها هي.']
          ] : [
            ['Head First', 'When you are zero, is there a maximum?'],
            ['f ′', 'Not always. I am zero at 0 in ' + tex`3x^4-4x^3+2` + ', and nothing is there. My <b>sign must change</b>.'],
            ['Head First', 'And you, f ″?'],
            ['f ″', 'The same story. I am zero at 2 in ' + tex`(x-2)^4+1` + ', and there is no inflection point.'],
            ['Head First', 'So who knows about the maximum?'],
            ['f ″', 'Both of us. She is zero and I am <b>negative</b>: maximum. I am positive: minimum. I am zero too: go back to her sign.']
          ]} />`),
        page(html`
          <${H2}>${t('Who am I? The whole course', 'أنا مين؟ المادة كلها')}</${H2}>
          <${Match} id="who" left=${[tex`f^{-1}`, tex`f'(a)`, tex`f''`, tex`x^x`, 'ILATE', 'Washer']}
            right=${A ? ['بقول المنحنى ∪ ولا ∩', 'بختار مين يبقى u', 'مابتشتقش غير بالـ ln', 'أنا ميل المماس', 'أنا مرايتك حوالين ' + tex`y=x`, 'أنا disk في نصه فتحة']
              : ['I say if the curve is ∪ or ∩', 'I choose who becomes u', 'Take ln before you differentiate me', 'I am the slope of the tangent', 'I am your mirror in ' + tex`y=x`, 'I am a disk with a hole']}
            answer=${[4, 3, 0, 2, 1, 5]} />`),

        /* ── exam corner ── */
        page(html`
          <${H2}>${t('Exam corner: domains', 'ركن الامتحان: الـ domain')}</${H2}>
          ${exam(rq('c-dom', [1, /^Thedomainofthefunctionf\(x\)=x4\+2x/], [1, /^Thesetofallxforwhich/]))}`, t('Exam corner', 'ركن الامتحان')),
        page(html`
          <${H2}>${t('Exam corner: tangents', 'ركن الامتحان: المماس')}</${H2}>
          ${exam(rq('c-tan', [3, /^Iff\(4\)=10/], [3, /tangentlineisparalleltotheline/]))}
          ${p('Parallel: set ' + tex`f'(x)` + ' equal to the slope of the line. Get y alone first.', 'موازي: ساوي ' + tex`f'(x)` + ' بميل الخط. واعزل y الأول.')}`),
        page(html`
          <${H2}>${t('Exam corner: curves', 'ركن الامتحان: المنحنيات')}</${H2}>
          ${exam(rq('c-cur', [5, /^Thelargestopenintervaloverwhichf\(x\)=x3−12x2/], [5, /^Thefunctionf\(x\)=4x−x2/]))}`),
        page(html`
          <${H2}>${t('Exam corner: definite integrals', 'ركن الامتحان: التكامل المحدد')}</${H2}>
          ${exam(rq('c-int', [7, /^Thevalueof∫14/], [7, /^Thevalueof∫01x3−3x2/], [7, /^Thevalueofintegration∫01/]))}`),
        page(html`
          <${H2}>${t('Exam corner: methods and motion', 'ركن الامتحان: الطرق والحركة')}</${H2}>
          ${exam(rq('c-mix', [9, /^Thevalueofintegration∫x−2/], [9, /^Theantiderivativeof/], [8, /^Thevelocityafter2/]))}`),

        /* ── exam day, bullets, end ── */
        page(html`
          <${H2}>${t('Exam day: 120 minutes, 60 marks', 'يوم الامتحان: 120 دقيقة و 60 درجة')}</${H2}>
          ${p('Our plan, on the shape of final 2025/26 (30 + 15 + 15): about 2 minutes a mark.', 'خطة من عندنا على شكل فاينل 2025/26 (30 ثم 15 ثم 15): حوالي دقيقتين للدرجة.')}
          <div className="hf-calcF-plan hf-in">${(A ? [
            ['<bdi>0–45</bdi>', '<b>الاختياري (30)</b>: دقيقة ونص للسؤال. اللي يعطلك علّم عليه وعدّي.'],
            ['<bdi>45–70</bdi>', '<b>المشتقات (15)</b>: تلاتة، وكل واحدة بخطواتها.'],
            ['<bdi>70–100</bdi>', '<b>التكامل والـ domain (15)</b>: قول الطريقة الأول.'],
            ['<bdi>100–120</bdi>', '<b>مراجعة</b>: اشتق كل تكامل، وارجع للمتعلّم عليهم.']
          ] : [
            ['0–45', '<b>Choices (30)</b>: a minute and a half each. Stuck? Mark it and move on.'],
            ['45–70', '<b>Derivatives (15)</b>: three, with every step written.'],
            ['70–100', '<b>Integrals and domains (15)</b>: name the method first.'],
            ['100–120', '<b>Review</b>: differentiate every integral, then the marked ones.']
          ]).map((r, i) => html`<div key=${i}><b className="m" style=${{ fontSize: '14px' }}>${T(r[0])}</b><p>${T(r[1])}</p></div>`)}</div>
          ${watch('Last look: + c, the chain factor, brackets of the domain, y from the <b>original</b> f, and both domains on separate lines.', 'آخر بصة: الـ c، وعامل السلسلة، وأقواس الـ domain، والـ y من الدالة <b>الأصلية</b>، والـ domain لكل دالة في سطر.')}`, t('Exam day', 'يوم الامتحان')),
        page(html`
          <${Bullets} items=${A ? [
            'الـ domain: المقام ' + tex`\ne0` + '، والجذر ' + tex`\ge0` + '، والجذر في المقام ' + tex`>0` + '.',
            'الـ ' + tex`f(g(x))` + ' يعني حط g جوه f.',
            'التعريف: ' + tex`\lim_{h\to0}\frac{f(x+h)-f(x)}{h}` + '، واختصر h قبل الصفر.',
            'الضرب ' + tex`u'v+uv'` + '، والقسمة ' + tex`\frac{u'v-uv'}{v^2}` + '، والسلسلة: في مشتقة اللي جوه.',
            'الـ ' + tex`(e^g)'=g'e^g` + ' والـ ' + tex`(\ln g)'=\frac{g'}{g}` + '، والأس جوه الـ ln ينزل.',
            'لو x في الأساس والأس: خد ln.',
            'المماس الضمني: اشتق، عوّض، هات الميل، اكتب الخط.'
          ] : [
            'Domain: bottom ' + tex`\ne0` + ', root ' + tex`\ge0` + ', root in the bottom ' + tex`>0` + '.',
            tex`f(g(x))` + ' means: put g inside f.',
            'Definition: ' + tex`\lim_{h\to0}\frac{f(x+h)-f(x)}{h}` + '; cancel h before you put 0.',
            'Product ' + tex`u'v+uv'` + ', quotient ' + tex`\frac{u'v-uv'}{v^2}` + ', chain: times the derivative of the inside.',
            tex`(e^g)'=g'e^g` + ' and ' + tex`(\ln g)'=\frac{g'}{g}` + '; a power inside ln comes down.',
            'x in the base and in the power: take ln.',
            'Implicit tangent: differentiate, put the point, slope, line.'
          ]} />`, t('Bullet points', 'الخلاصة')),
        page(html`
          <${Bullets} items=${A ? [
            'المنحنى: ' + tex`f'` + ' للطلوع والنزول، و ' + tex`f''` + ' للتقعر، ولازم الإشارة تتغير.',
            'التكامل: غيّر الشكل، كامل، زوّد c، واشتق عشان تتأكد.',
            'جوه ومشتقتها جنبها: تعويض. نوعين مضروبين: by parts.',
            'مقام مابيتحللش: إكمال المربع و ' + tex`\tan^{-1}` + '. بيتحلل: كسور جزئية.',
            'المساحة: اللي فوق ناقص اللي تحت، وقسّم لو فيه تقاطع جوه.',
            'الـ disk: ' + tex`\pi\int r^2` + '، والـ washer: ' + tex`\pi\int(R^2-r^2)` + '.',
            'النمو: ' + tex`P=P_0e^{kt}` + '. والـ separable: كل y مع dy وكل x مع dx.'
          ] : [
            'Curve: ' + tex`f'` + ' for up and down, ' + tex`f''` + ' for concavity; the sign must change.',
            'Integral: rewrite, integrate, + c, differentiate back.',
            'Inside with its derivative beside it: substitution. Two kinds multiplied: by parts.',
            'Bottom does not factor: complete the square, ' + tex`\tan^{-1}` + '. It factors: partial fractions.',
            'Area: upper minus lower; split if they cross inside.',
            'Disk ' + tex`\pi\int r^2` + ', washer ' + tex`\pi\int(R^2-r^2)` + '.',
            'Growth ' + tex`P=P_0e^{kt}` + '. Separable: all y with dy, all x with dx.'
          ]} />`),
        { el: html`
          <div className="hf-end">
            <${H1}>${t('You made it through the whole course!', 'خلّصت المادة كلها!')}</${H1}>
            <${Talk} who="curve">${t('Same problems, new numbers. Now try some you have not seen.', 'نفس المسائل بأرقام جديدة. جرّب بقى حاجة ماشفتهاش.')}</${Talk}>
            <div className="hf-row" style=${{ justifyContent: 'center' }}>
              <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: LEC.map(l => l.n), mock: 40, t: Date.now() } }}>${t('Timed mock final', 'فاينل تجريبي بالوقت')}</${Go}>
              <${Go} to=${{ mode: 'quiz', quizPreset: { lecs: LEC.map(l => l.n), only: 'prof', t: Date.now() } }}>${t("The doctors' questions", 'أسئلة الدكاترة')}</${Go}>
            </div>
            <div className="hf-row" style=${{ justifyContent: 'center' }}>
              <${Go} to=${{ mode: 'read', lec: 'fin', anchor: null }}>${t('The final summary', 'ملخص الفاينل')}</${Go}>
              <${Go} to=${{ mode: 'papers' }}>${t('Past papers', 'الامتحانات اللي فاتت')}</${Go}>
            </div>
          </div>`, center: true }
      ];
    }
  };
})();
