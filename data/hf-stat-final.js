// Head First final revision for Statistics and Probability (built on hf.js), English + Egyptian Arabic, same pages in both.
// The whole course in one book, built around the five finals on file: a self-rating, a course map, the anatomy of the papers, marks per written
// problem and a hot list counted by script from exams.json, a guide from the words of a question to its method, a formula sheet, every lecture in a
// few dense pages, then the written problems of the papers step by step with a variant of ours for each, the true or false traps, showdowns,
// an exam corner, a full mock paper of ours with worked answers, an exam-day plan and the bullet points. No final has an official key: the worked
// answers follow the site's, and every number was checked by computer; ‡ marks a misprint or a slip in the material.
(function () {
  const H = window.HF; H.chapters.stat = H.chapters.stat || {};
  const { html, T } = H.K; const { useState, useEffect } = React; const calm = H.K.calm;
  const useAr = () => H.K.useKit().lang === 'ar';
  const tt = (ar, en, a) => ar ? a : en;

  if (!document.getElementById('hf-css-statF')) {
    const s = document.createElement('style'); s.id = 'hf-css-statF';
    s.textContent = `
.hfb{ --statF-1:#2563EB; --statF-2:#7C3AED; --statF-3:#0E8F62; --statF-4:#C26A06; }
@media (prefers-color-scheme: dark){ :root:not([data-theme="light"]) .hfb{ --statF-1:#82A8FF; --statF-2:#BC9BF7; --statF-3:#55D3A6; --statF-4:#F5B358; } }
:root[data-theme="dark"] .hfb{ --statF-1:#82A8FF; --statF-2:#BC9BF7; --statF-3:#55D3A6; --statF-4:#F5B358; }
.hfb .hf-statF-src{ font:700 13px/1.2 var(--body); color:var(--graphite); margin:0; }
.hfb .hf-statF-rd{ display:grid; gap:2px; }
.hfb .hf-statF-rd .rw{ display:grid; grid-template-columns:24px 1fr auto; gap:7px; align-items:center; padding:1px 0; border-bottom:1px dotted var(--faint); }
.hfb .hf-statF-n{ width:23px; height:23px; border-radius:50%; display:inline-grid; place-items:center; font:800 13px/1 var(--body); color:var(--paper); flex:none; }
.hfb .hf-statF-g1{ background:var(--statF-1); } .hfb .hf-statF-g2{ background:var(--statF-2); } .hfb .hf-statF-g3{ background:var(--statF-3); } .hfb .hf-statF-g4{ background:var(--statF-4); }
.hfb .hf-statF-rd .nm{ font:600 13.5px/1.2 var(--body); color:var(--ink); }
.hfb .hf-statF-rd .bt{ display:flex; gap:3px; }
.hfb .hf-statF-rd .bt button{ font:700 13px/1 var(--body); height:24px; padding:0 7px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-statF-rd .bt button.k0[aria-pressed="true"]{ background:var(--hf-red); border-color:var(--hf-red); color:var(--paper); }
.hfb .hf-statF-rd .bt button.k1[aria-pressed="true"]{ background:var(--statF-4); border-color:var(--statF-4); color:var(--paper); }
.hfb .hf-statF-rd .bt button.k2[aria-pressed="true"]{ background:var(--ok); border-color:var(--ok); color:var(--paper); }
.hfb .hf-statF-steps{ display:grid; gap:4px; }
.hfb .hf-statF-steps p{ margin:0; display:grid; grid-template-columns:22px 1fr; gap:7px; font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-statF-steps p > b:first-child{ font:800 15px/1.2 var(--body); color:var(--hf-k); }
.hfb .hf-statF-map{ position:relative; height:226px; }
.hfb .hf-statF-map svg{ position:absolute; left:0; top:0; width:100%; height:100%; overflow:visible; }
.hfb .hf-statF-stop{ position:absolute; transform:translateX(-50%); width:80px; display:flex; flex-direction:column; align-items:center; gap:3px; background:none; border:0; padding:0; cursor:pointer; color:var(--ink); }
.hfb .hf-statF-stop .hf-statF-n{ width:31px; height:31px; font-size:14.5px; border:3px solid var(--paper); box-shadow:0 0 0 2px var(--hf-line); transition:transform .25s; }
.hfb .hf-statF-stop.on .hf-statF-n{ transform:scale(1.2); box-shadow:0 0 0 3px var(--hf-line); }
@keyframes hf-statF-pulse{ 50%{ box-shadow:0 0 0 7px color-mix(in srgb, var(--hf-k) 25%, transparent); } }
.hfb .hf-statF-stop > span:last-child{ font:600 13px/1.12 var(--body); text-align:center; }
.hfb .hf-statF-stop.on > span:last-child{ font-weight:800; }
.hfb .hf-statF-card{ border:2px solid var(--hf-line); border-radius:9px; padding:8px 10px; height:158px; overflow:hidden; background:var(--paper); box-shadow:4px 4px 0 var(--hf-grey2); }
.hfb .hf-statF-card .hd{ display:flex; align-items:center; gap:7px; margin:0 0 4px; font:800 15px/1.15 var(--body); color:var(--ink); }
.hfb .hf-statF-card .lb{ font:700 13px/1.2 var(--body); text-transform:uppercase; letter-spacing:.05em; color:var(--graphite); margin:0; }
.hfb .hf-statF-card .tx{ font-size:14px; line-height:1.33; margin:2px 0 0; color:var(--ink); }
.hfb .hf-statF-card .pp{ font:700 13px/1.2 var(--body); color:var(--hf-k); margin:4px 0 0; }
.hfb .hf-statF-legend{ display:flex; flex-wrap:wrap; gap:4px 10px; }
.hfb .hf-statF-legend span{ display:inline-flex; align-items:center; gap:5px; font:600 13px/1.1 var(--body); color:var(--ink); }
.hfb .hf-statF-legend i{ width:11px; height:11px; border-radius:50%; display:inline-block; }
.hfb .hf-statF-tabs{ display:flex; gap:4px; flex-wrap:wrap; }
.hfb .hf-statF-tabs button{ flex:1 1 0; min-width:0; min-height:32px; padding:3px 6px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); font:700 13px/1.1 var(--body); cursor:pointer; }
.hfb .hf-statF-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-statF-tabs button.dn{ border-color:var(--ok); }
.hfb .hf-statF-dots{ display:flex; justify-content:space-between; gap:3px; padding:4px 2px; }
.hfb .hf-statF-dots .hf-statF-n{ opacity:.22; transition:opacity .3s, transform .3s; }
.hfb .hf-statF-dots .hf-statF-n.on{ opacity:1; transform:scale(1.12); }
.hfb .hf-statF-chain{ display:grid; gap:5px; }
.hfb .hf-statF-chain p{ margin:0; font-size:14px; line-height:1.32; color:var(--ink); padding:5px 9px; border-left:4px solid var(--hf-k); background:var(--hf-grey); border-radius:0 6px 6px 0; }
.hfb .hf-statF-bar{ display:flex; height:30px; border:2px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-statF-bar span{ display:grid; place-items:center; font:800 13px/1 var(--body); color:var(--paper); border-left:2px solid var(--paper); white-space:nowrap; overflow:hidden; }
.hfb .hf-statF-bar span:first-child{ border-left:0; }
.hfb .hf-statF-qs{ display:grid; gap:5px; }
.hfb .hf-statF-qs > div{ display:grid; grid-template-columns:50px 1fr; gap:8px; align-items:start; border-bottom:1px dotted var(--faint); padding-bottom:4px; }
.hfb .hf-statF-qs b.q{ font:800 14px/1.2 var(--body); color:var(--hf-k); }
.hfb .hf-statF-qs p{ margin:0; font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-statF-qs p small{ display:block; font-size:13px; color:var(--graphite); line-height:1.3; }
.hfb .hf-statF-hot{ display:grid; gap:3px; }
.hfb .hf-statF-hot > div{ display:grid; grid-template-columns:18px 1fr 118px; gap:6px; align-items:center; }
.hfb .hf-statF-hot .r{ font:800 13px/1 var(--body); color:var(--graphite); text-align:center; }
.hfb .hf-statF-hot .nm{ font:600 13.5px/1.15 var(--body); color:var(--ink); }
.hfb .hf-statF-hot .nm small{ font:600 13px/1 var(--body); color:var(--graphite); margin-left:4px; }
.hfb .hf-statF-hot .bx{ display:flex; align-items:center; gap:4px; }
.hfb .hf-statF-hot .tr{ flex:none; width:58px; height:13px; background:var(--hf-grey2); border-radius:3px; display:flex; overflow:hidden; }
@keyframes hf-statF-grow{ from{ transform:scaleX(0); } }
.hfb .hf-statF-hot .v{ font:800 13px/1 var(--body); color:var(--ink); min-width:18px; }
.hfb .hf-statF-hot .m{ font:600 13px/1 var(--body); color:var(--graphite); white-space:nowrap; }
.hfb .hf-statF-hot .sep{ grid-column:1 / -1; border-top:1.5px dashed var(--faint); margin:2px 0; height:0; }
.hfb .hf-statF-kn{ display:grid; gap:4px; }
.hfb .hf-statF-kn p{ margin:0; font-size:14px; line-height:1.31; color:var(--ink); padding:3px 0 3px 9px; border-left:3px solid var(--hf-k); }
.hfb .hf-statF-kn p b{ font-weight:700; }
.hfb .hf-statF-kn p.ly{ border-left-style:dashed; }
.hfb .hf-statF-chips{ display:flex; flex-wrap:wrap; gap:4px; }
.hfb .hf-statF-chips button{ font:600 13px/1.1 var(--body); min-height:30px; padding:4px 8px; border-radius:99px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-statF-chips button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-statF-chips button.ok{ background:var(--ok); border-color:var(--ok); color:var(--paper); }
.hfb .hf-statF-chips button.no{ background:var(--hf-red); border-color:var(--hf-red); color:var(--paper); }
.hfb .hf-statF-chips button.miss{ border-color:var(--ok); border-style:dashed; }
.hfb .hf-statF-or{ display:grid; gap:6px; }
.hfb .hf-statF-or .slots{ display:grid; gap:4px; counter-reset:o; }
.hfb .hf-statF-or .slots > span{ min-height:32px; display:flex; align-items:center; gap:7px; border:1.5px dashed var(--faint); border-radius:7px; padding:4px 8px; font:600 13.5px/1.25 var(--body); color:var(--ink); }
.hfb .hf-statF-or .slots > span::before{ counter-increment:o; content:counter(o); flex:none; width:20px; height:20px; border-radius:50%; background:var(--hf-grey2); display:grid; place-items:center; font:800 12px/1 var(--body); }
.hfb .hf-statF-or .slots > span.f{ border-style:solid; border-color:var(--hf-line); }
.hfb .hf-statF-or .slots > span.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 11%, var(--paper)); }
.hfb .hf-statF-or .slots > span.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 9%, var(--paper)); }
.hfb .hf-statF-meth{ border:2px solid var(--hf-k); border-radius:9px; padding:8px 10px; background:color-mix(in srgb, var(--hf-k) 6%, var(--paper)); }
.hfb .hf-statF-meth h5{ margin:0 0 4px; font:800 14px/1.1 var(--body); text-transform:uppercase; letter-spacing:.06em; color:var(--hf-k); }
.hfb .hf-statF-meth ol{ margin:0; padding-left:1.2em; }
.hfb .hf-statF-meth li{ font-size:14px; line-height:1.32; margin:0 0 2px; color:var(--ink); }
.hfb .hf-statF-plan{ display:grid; gap:4px; }
.hfb .hf-statF-plan > div{ display:grid; grid-template-columns:58px 1fr; gap:8px; align-items:center; }
.hfb .hf-statF-plan b.m{ font:800 18px/1 var(--body); color:var(--hf-k); text-align:center; border:2px solid var(--hf-k); border-radius:7px; padding:5px 0; }
.hfb .hf-statF-plan p{ margin:0; font-size:14px; line-height:1.3; color:var(--ink); }
.hf-ar .hf-statF-kn p{ border-left:0; border-right:3px solid var(--hf-k); padding:2px 9px 2px 0; }
.hf-ar .hf-statF-chain p{ border-left:0; border-right:4px solid var(--hf-k); border-radius:6px 0 0 6px; }
.hf-ar .hf-statF-hot .nm small{ margin-left:0; margin-right:4px; }
.hf-ar .hf-statF-meth ol{ padding-left:0; padding-right:1.3em; }
@media (prefers-reduced-motion: reduce){ .hfb .hf-statF-stop.on.pulse .hf-statF-n, .hfb .hf-statF-hot .tr i{ animation:none; } }
.hfb .hf-statF-hot > div{ grid-template-columns:18px 1fr 112px; }
.hf-ar .hf-statF-src, .hf-ar .hf-statF-rd .nm, .hf-ar .hf-statF-rd .bt button, .hf-ar .hf-statF-steps p, .hf-ar .hf-statF-stop > span:last-child, .hf-ar .hf-statF-card .hd, .hf-ar .hf-statF-card .lb, .hf-ar .hf-statF-card .tx, .hf-ar .hf-statF-card .pp, .hf-ar .hf-statF-legend span, .hf-ar .hf-statF-tabs button, .hf-ar .hf-statF-chain p, .hf-ar .hf-statF-qs p, .hf-ar .hf-statF-hot .nm, .hf-ar .hf-statF-kn p, .hf-ar .hf-statF-chips button, .hf-ar .hf-statF-or .slots > span, .hf-ar .hf-statF-meth li, .hf-ar .hf-statF-plan p{ font-family:"IBM Plex Sans Arabic", var(--body); letter-spacing:0; text-transform:none; }
.hf-ar .hf-statF-kn p, .hf-ar .hf-statF-chain p, .hf-ar .hf-statF-card .tx, .hf-ar .hf-statF-qs p, .hf-ar .hf-statF-meth li, .hf-ar .hf-statF-plan p, .hf-ar .hf-statF-steps p{ font-size:13.5px; line-height:1.5; }
/* maths on the page (the same rules as in the lecture books) */
.hfb .hfp math.tml-display{ margin:.28em 0; overflow:hidden; } .hfb .hfp .mw-d{ margin:.2em 0; line-height:1.9; }
.hfb .hfp math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.32em; } .hfb .hfp .hf-mcq math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; } .hfb .hfp .hf-statF-rp math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; } .hfb .hfp .hf-statF-rp .w math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.1em; } .hfb .hfp .hf-statF-tb math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.2em; }
.hfb .hf-statF-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 6px; background:var(--paper); }
.hfb .hf-statF-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-statF-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; }
.hfb .hf-statF-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-statF-ex > p, .hf-ar .hf-statF-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-statF-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-statF-tb > span{ padding:4px 7px; font-size:13.8px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; display:flex; align-items:center; }
.hfb .hf-statF-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-statF-tb > span.k{ background:var(--hf-grey); font-weight:600; }
.hf-ar .hf-statF-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-statF-rp{ display:grid; gap:6px; direction:ltr; }
.hfb .hf-statF-rp .q{ margin:0; font:600 13.8px/1.35 var(--body); color:var(--ink); } .hfb .hf-statF-rp .q small{ font:600 12.5px/1 var(--body); color:var(--graphite); }
.hfb .hf-statF-rp .os{ display:grid; gap:4px; margin-top:3px; }
.hfb .hf-statF-rp .tf{ display:grid; grid-template-columns:minmax(0,1fr) 112px; gap:8px; align-items:center; } .hfb .hf-statF-rp .tf .os{ margin:0; }
.hfb .hf-statF-rp .os button{ font:600 13.5px/1.2 var(--body); min-height:32px; padding:3px 4px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; min-width:0; }
.hfb .hf-statF-rp .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-statF-rp .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-statF-rp .w{ margin:0; min-height:50px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-statF-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
/* the problems */
.hfb .hf-statF-pb{ display:grid; gap:7px; }
.hfb .hf-statF-ask{ border:2px solid var(--hf-line); border-radius:8px; padding:6px 10px; background:var(--hf-grey); }
.hfb .hf-statF-ask b.pp{ display:block; font:800 13px/1.2 var(--body); color:var(--hf-k); margin-bottom:3px; }
.hfb .hf-statF-ask p{ margin:0; font-size:14.5px; line-height:1.35; color:var(--ink); }
.hfb .hf-statF-st{ display:grid; gap:4px; }
.hfb .hf-statF-st > div{ display:grid; grid-template-columns:20px minmax(0,1fr); gap:7px; border-bottom:1px dotted var(--faint); padding-bottom:3px; }
.hfb .hf-statF-st .n{ width:19px; height:19px; margin-top:1px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hfb .hf-statF-st p{ margin:0; font-size:13.8px; line-height:1.34; color:var(--ink); }
.hfb .hf-statF-st .f{ font-size:13.8px; color:var(--ink); } .hfb .hfp .hf-statF-st math.tml-display{ margin:.12em 0; } .hfb .hfp .hf-statF-st .mw-d{ margin:.06em 0; line-height:1.75; }
.hf-ar .hf-statF-ask b.pp, .hf-ar .hf-statF-ask p, .hf-ar .hf-statF-st p{ font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-statF-st p{ font-size:13.5px; line-height:1.5; }
/* which method */
.hfb .hf-statF-dk{ display:grid; gap:9px; }
.hfb .hf-statF-dk .ms{ display:grid; grid-template-columns:1fr 1fr; gap:5px; }
.hfb .hf-statF-dk .ms button{ font:600 13.5px/1.2 var(--body); min-height:36px; padding:4px 6px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-statF-dk .ms button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-statF-dk .ms button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-statF-dk .w{ margin:0; min-height:62px; font-size:14px; line-height:1.4; color:var(--ink); border-left:3px solid var(--hf-k); padding-left:9px; }
.hf-ar .hf-statF-dk .w{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; } .hf-ar .hf-statF-dk .w, .hf-ar .hf-statF-dk .ms button{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-statF-map .hf-statF-stop{ width:78px; }
/* which method */
.hfb .hf-statF-dk .big{ border:2px solid var(--hf-line); border-radius:9px; min-height:118px; padding:9px 11px; font:500 14.5px/1.4 var(--body); background:var(--paper); box-shadow:4px 4px 0 var(--hf-grey2); color:var(--ink); }
.hfb .hf-statF-dk .ms{ grid-template-columns:repeat(3, minmax(0,1fr)); } .hfb .hf-statF-dk .ms button{ font-size:13px; min-height:34px; padding:3px 4px; }
/* tables with cells to open */
.hfb .hf-statF-ce{ display:grid; border:1.5px solid var(--hf-line); border-radius:7px; overflow:hidden; }
.hfb .hf-statF-ce > *{ padding:5px 4px; font:600 13.5px/1.25 var(--body); color:var(--ink); text-align:center; border:0; border-top:1px solid var(--hf-grey2); border-left:1px solid var(--hf-grey2); background:var(--paper); min-width:0; }
.hfb .hf-statF-ce > b{ background:var(--hf-grey); font-weight:800; }
.hfb .hf-statF-ce > button{ min-height:32px; cursor:pointer; color:var(--hf-red); font-weight:800; }
.hfb .hf-statF-ce > button.o{ color:var(--ink); background:color-mix(in srgb, var(--ok) 14%, var(--paper)); } .hfb .hf-statF-ce > button.l{ box-shadow:inset 0 0 0 2px var(--hf-k); }
.hfb .hf-statF-w{ margin:0; min-height:58px; font-size:14px; line-height:1.4; color:var(--ink); border-left:3px solid var(--hf-k); padding-left:9px; }
.hf-ar .hf-statF-w{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; font-size:13.5px; }
.hfb .hf-statF-ask pre, .hfb .hf-statF-st pre, .hfb .hf-statF-pre{ margin:4px 0 0; font:500 12.5px/1.32 var(--mono); white-space:pre; overflow:hidden; color:var(--ink); direction:ltr; text-align:left; background:none; border:0; padding:0; }
/* bells and bars */
.hfb .hf-statF-svg{ display:block; width:100%; height:auto; } .hfb .hf-statF-svg text{ font:700 15px var(--body); fill:var(--ink); text-anchor:middle; }
.hfb .hf-statF-svg text.k{ fill:var(--hf-k); } .hfb .hf-statF-svg .c{ fill:none; stroke:var(--hf-line); stroke-width:2.4; } .hfb .hf-statF-svg .a{ fill:color-mix(in srgb, var(--statF-1) 45%, transparent); } .hfb .hf-statF-svg .x{ stroke:var(--hf-line); stroke-width:1.6; fill:none; }
.hfb .hf-statF-svg .g{ fill:none; stroke:var(--statF-4); stroke-width:2.2; stroke-dasharray:5 4; }
.hfb .hf-statF-bars{ display:flex; align-items:flex-end; gap:4px; height:128px; direction:ltr; }
.hfb .hf-statF-bars button{ flex:1 1 0; min-width:0; height:100%; border:0; background:none; padding:0; display:flex; flex-direction:column; justify-content:flex-end; align-items:stretch; gap:3px; font:700 13px/1 var(--body); color:var(--ink); cursor:pointer; text-align:center; }
.hfb .hf-statF-bars button i{ display:block; background:var(--statF-1); border-radius:3px 3px 0 0; min-height:1px; } .hfb .hf-statF-bars button[aria-pressed="true"] i{ background:var(--statF-4); }
.hfb .hf-statF-mk{ display:grid; grid-template-columns:minmax(0,1fr) repeat(5, 40px); gap:3px 3px; align-items:center; }
.hfb .hf-statF-mk b{ font:800 12.5px/1.15 var(--body); text-align:center; color:var(--graphite); } .hfb .hf-statF-mk .nm{ font:600 13.5px/1.2 var(--body); color:var(--ink); padding:3px 0; }
.hfb .hf-statF-mk i{ font:800 13.5px/1 var(--body); text-align:center; height:24px; display:grid; place-items:center; border-radius:6px; background:var(--hf-grey); color:var(--graphite); } .hfb .hf-statF-mk i.y{ background:var(--hf-k); color:var(--paper); }
.hf-ar .hf-statF-mk .nm, .hf-ar .hf-statF-dk .big{ font-family:"IBM Plex Sans Arabic", var(--body); }
`;
    document.head.appendChild(s);
  }

  /* ── the course: ten lectures in four groups ── */
  const GRP = [null, ['Data', 'البيانات'], ['Probability', 'الاحتمالات'], ['Distributions', 'التوزيعات'], ['Inference', 'الاستنتاج']];
  const ALL5 = ['all five', 'الخمسة كلهم'];
  const LEC = [
    { n: 1, g: 1, en: 'Statistics and graphing data', ar: 'الإحصاء ورسم البيانات', se: 'Data, graphs', sa: 'بيانات ورسم', pp: ['2024/25 and BS110 2022/23', '2024/25 و BS110'],
      d: ['Say the definitions, build a frequency table, and draw a stem and leaf plot.', 'تقول التعريفات، وتعمل جدول تكراري، وترسم stem and leaf.'] },
    { n: 2, g: 2, en: 'Probability: events and rules', ar: 'الاحتمالات: الأحداث والقواعد', se: 'Rules', sa: 'القواعد', pp: ALL5,
      d: ['Read one, "and" and "or" from a table, count cards and dice, and find a missing number.', 'تقرا من الجدول حدث واحد و and و or، وتعد الكروت والزهر، وتجيب رقم ناقص.'] },
    { n: 3, g: 2, en: "Conditional probability and Bayes", ar: 'الاحتمال الشرطي و Bayes', se: 'Given, Bayes', sa: 'الشرطي و Bayes', pp: ALL5,
      d: ['Divide by the given group, multiply independent events, and turn a condition round with Bayes.', 'تقسم على المجموعة المعطاة، وتضرب الأحداث المستقلة، وتقلب الشرط بـ Bayes.'] },
    { n: 4, g: 3, en: 'Discrete random variables', ar: 'المتغيرات العشوائية الـ discrete', se: 'P(x) tables', sa: 'جداول P(x)‎', pp: ['2023/24, Summer and BS110 2022/23', '2023/24 والصيفي و BS110'],
      d: ['Find the missing constant, read "at least" and "at most", and compute the mean and the variance.', 'تجيب الثابت الناقص، وتفهم at least و at most، وتحسب المتوسط والتباين.'] },
    { n: 5, g: 3, en: 'Binomial and Poisson', ar: 'الـ binomial والـ Poisson', se: 'Binomial, Poisson', sa: 'الـ binomial والـ Poisson', pp: ALL5,
      d: ['Choose between the two, and compute exactly, at least one, at most one, the mean and σ.', 'تختار بين الاتنين، وتحسب exactly و at least one و at most one والمتوسط والـ σ.'] },
    { n: 6, g: 1, en: 'Center, spread and skewness', ar: 'المركز والتشتت والـ skewness', se: 'Mean, median, s', sa: 'المتوسط والـ s', pp: ALL5,
      d: ['Find mean, median, mode, variance and s of a short list, and name the skewness.', 'تجيب mean و median و mode والتباين والـ s لأرقام قليلة، وتحدد الـ skewness.'] },
    { n: 7, g: 3, en: 'The normal distribution', ar: 'التوزيع الـ normal', se: 'Normal, z', sa: 'الـ normal والـ z', pp: ['2024/25, 2023/24 and BS110 2022/23', '2024/25 و 2023/24 و BS110'],
      d: ['Change x to z, read the table, then add or subtract.', 'تحوّل x لـ z، وتقرا الجدول، وبعدين تجمع أو تطرح.'] },
    { n: 8, g: 4, en: 'Sampling and confidence intervals', ar: 'العينات وفترات الثقة', se: 'Sampling, intervals', sa: 'العينات والفترات', pp: ALL5,
      d: ['List samples of size 2, find the probability of a sample mean, and write a confidence interval.', 'تكتب العينات اللي حجمها 2، وتجيب احتمال متوسط عينة، وتكتب فترة ثقة.'] },
    { n: 9, g: 4, en: 'Tests of hypothesis', ar: 'اختبارات الفروض', se: 'Tests: z, t', sa: 'الاختبارات z و t', pp: ALL5,
      d: ['Write both hypotheses, choose z or t, compute it, and decide.', 'تكتب الفرضين، وتختار z ولا t، وتحسبها، وتاخد القرار.'] },
    { n: 10, g: 4, en: 'One-way ANOVA', ar: 'تحليل التباين ANOVA', se: 'ANOVA, F', sa: 'الـ ANOVA والـ F', pp: ['all except the Summer paper', 'الكل ما عدا الصيفي'],
      d: ['Complete a partial ANOVA table and decide with F.', 'تكمّل جدول ANOVA ناقص، وتقرر بالـ F.'] }
  ];
  const Num = ({ n }) => { const l = LEC[n - 1]; return html`<span className=${'hf-statF-n hf-statF-g' + l.g}>${n}</span>`; };

  // How ready am I? One row per lecture, kept with the book's state
  const LV = [['shaky', 'مهزوز'], ['OK', 'نص نص'], ['solid', 'تمام']];
  function Ready() {
    const ar = useAr(), [r, setR] = H.K.useSlot('ready', {});
    return html`<div className="hf-statF-rd hf-in" role="group" aria-label=${ar ? 'إنت جاهز قد إيه' : 'How ready am I'}>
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
      <div className="hf-statF-map">
        <svg viewBox="0 0 100 226" preserveAspectRatio="none" aria-hidden="true"><polyline points=${pts} fill="none" stroke="var(--hf-line)" strokeWidth="3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" /></svg>
        ${LEC.map((s, i) => html`<button key=${s.n} className=${'hf-statF-stop' + (i === cur ? ' on' + (auto ? ' pulse' : '') : '')} style=${{ left: X(POS[i][0]) + '%', top: (ROWY[POS[i][1]] - 15) + 'px' }} aria-pressed=${String(i === cur)} onClick=${() => { setCur(i); setPick(i); }}><${Num} n=${s.n} /><span>${ar ? s.sa : s.se}</span></button>`)}
      </div>
      <div className="hf-statF-card" key=${cur}>
        <p className="hd"><${Num} n=${l.n} />${T(ar ? l.ar : l.en)}</p>
        <p className="lb">${tt(ar, 'After it you must be able to', 'بعدها لازم تعرف')}</p>
        <p className="tx">${T(l.d[ar ? 1 : 0])}</p>
        <p className="pp">${T(tt(ar, 'Finals that asked it: ' + l.pp[0], 'جت في فاينل: ' + l.pp[1]))}</p>
      </div>
    </div>`;
  }

  // The threads that tie the lectures together (the links are ours)
  const THR = [
    { k: [2, 4, 5, 7], n: ['The sum is 1', 'المجموع 1'],
      t: [['<b>L2</b>: all the outcomes add to 1. So "at least one" is 1 minus "none".', '<b>L4</b>: the row P(x) adds to 1. That finds the missing constant.', '<b>L5</b>: ' + "<math><mrow><mn>1</mn><mo>−</mo><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>" + ' saves you a long sum.', '<b>L7</b>: the whole area is 1, and each half is 0.5.'],
        ['في <bdi>L2</bdi> كل النواتج مجموعها 1. عشان كده "واحد على الأقل" هي 1 ناقص "ولا واحد".', 'في <bdi>L4</bdi> صف الاحتمالات مجموعه 1، ومنه الثابت الناقص.', 'في <bdi>L5</bdi> الـ ' + "<math><mrow><mn>1</mn><mo>−</mo><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>" + ' بتوفر عليك جمع طويل.', 'في <bdi>L7</bdi> المساحة كلها 1، وكل نص 0.5.']] },
    { k: [6, 7, 8, 9], n: ['Distance ÷ σ', 'المسافة على σ'],
      t: [['<b>L6</b>: s is the usual distance from the mean.', '<b>L7</b>: z counts how many σ from the mean.', '<b>L8</b>: for a sample mean the unit is ' + "<math><mrow><mi>σ</mi><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></math>" + '.', '<b>L9</b>: the same fraction is the test statistic, z or t.'],
        ['في <bdi>L6</bdi> الـ s هي المسافة المعتادة عن المتوسط.', 'في <bdi>L7</bdi> الـ z بتعد كام σ بعيد عن المتوسط.', 'في <bdi>L8</bdi> لمتوسط العينة الوحدة ' + "<math><mrow><mi>σ</mi><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></math>" + '.', 'في <bdi>L9</bdi> نفس الكسر هو الـ test statistic، سواء z أو t.']] },
    { k: [2, 3], n: ['Who is below?', 'مين في المقام؟'],
      t: [['<b>L2</b>: no condition, divide by <b>everybody</b>.', '<b>L3</b>: "given", divide by the <b>given group</b> only.', 'Same top number, two different answers: 18/205 and 18/60.'],
        ['في <bdi>L2</bdi> من غير شرط: اقسم على <b>الكل</b>.', 'في <bdi>L3</bdi> فيه given: اقسم على <b>المجموعة المعطاة</b> بس.', 'نفس البسط وإجابتين مختلفتين: 18/205 و 18/60.']] },
    { k: [6, 9, 10], n: ['Comparing means', 'مقارنة المتوسطات'],
      t: [['<b>L6</b>: a variance is squares divided by a count.', '<b>L9</b>: one mean against one number: z or t.', '<b>L10</b>: three or more means: divide two variances, ' + "<math><mrow><mi>F</mi><mo>=</mo><mfrac><mrow><mi>M</mi><mi>S</mi><mi>B</mi></mrow><mrow><mi>M</mi><mi>S</mi><mi>W</mi></mrow></mfrac></mrow></math>" + '.'],
        ['في <bdi>L6</bdi> التباين مربعات مقسومة على عدد.', 'في <bdi>L9</bdi> متوسط واحد قدام رقم: z أو t.', 'في <bdi>L10</bdi> تلات متوسطات أو أكتر: اقسم تباينين، ' + "<math><mrow><mi>F</mi><mo>=</mo><mfrac><mrow><mi>M</mi><mi>S</mi><mi>B</mi></mrow><mrow><mi>M</mi><mi>S</mi><mi>W</mi></mrow></mfrac></mrow></math>" + '.']] }
  ];
  function Threads() {
    const ar = useAr(), [k, setK] = H.K.useSlot('thr', 0), th = THR[k];
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '8px' }}>
      <div className="hf-statF-tabs" role="group" aria-label=${ar ? 'الخيوط' : 'Threads'} style=${{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>${THR.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x.n[ar ? 1 : 0]}</button>`)}</div>
      <div className="hf-statF-dots" aria-hidden="true">${LEC.map(l => html`<span key=${l.n} className=${'hf-statF-n hf-statF-g' + l.g + (th.k.includes(l.n) ? ' on' : '')}>${l.n}</span>`)}</div>
      <div className="hf-statF-chain" key=${k}>${th.t[ar ? 1 : 0].map((x, j) => html`<p key=${j} className="hf-in">${T(x)}</p>`)}</div>
    </div>`;
  }


  // Anatomy of the final: the real papers' sections and marks
  const B1 = 'var(--statF-1)', B2 = 'var(--statF-3)', B3 = 'var(--statF-4)', B4 = 'var(--statF-2)';
  const PAPERS = [
    { n: '24/25', tot: 60, s: [['Q1', 20, B1, ['20 True or False. Seven are on one ANOVA table', '20 صح وغلط. سبعة منهم على جدول ANOVA واحد']], ['Q2', 20, B2, ['A) a normal probability (5). B) a stem and leaf plot (5). C) all samples of size 2 (10)', 'سؤال A احتمال normal (5)، و B رسمة stem and leaf (5)، و C كل العينات اللي حجمها 2 (10)']], ['Q3', 20, B3, ['A) the missing number of white balls (10). B) test of a mean with z (10)', 'سؤال A عدد الكور البيضا الناقص (10)، و B اختبار متوسط بالـ z (10)']]] },
    { n: '23/24', tot: 60, s: [['Q1', 24, B1, ['24 choice questions, one mark each', '24 سؤال اختياري، درجة لكل سؤال']], ['Q2', 12, B2, ['A table of two stocks: four probabilities, 3 marks each', 'جدول سهمين: أربع احتمالات، 3 درجات لكل واحد']], ['Q3', 12, B4, ['Bayes: the most likely cause of a printer failure', 'مسألة Bayes: أقرب سبب لعطل الطابعة']], ['Q4', 12, B3, ['Complete an ANOVA table (10), hypotheses and conclusion (2)', 'تكملة جدول ANOVA (10)، والفرضين والقرار (2)']]] },
    { n: 'Summer', tot: 60, s: [['Q1', 25, B1, ['25 True or False: a table of companies (8), a P(x) table (6), Poisson (3), intervals (2)', '25 صح وغلط: جدول شركات (8)، وجدول P(x)‎ (6)، و Poisson (3)، وفترات ثقة (2)']], ['Q2', 35, B3, ['A) Bayes with two urns (13). B) probability of a sample mean (10). C) test of a mean (12)', 'سؤال A مسألة Bayes بصندوقين (13)، و B احتمال متوسط عينة (10)، و C اختبار متوسط (12)']]] },
    { n: 'BS212', tot: 60, s: [['Q1', 30, B1, ['30 True or False: tables, ANOVA, intervals, a sample mean, a proportion, Bayes', '30 صح وغلط: جداول و ANOVA وفترات ومتوسط عينة ونسبة و Bayes']], ['Q2', 30, B3, ['A) all samples of size 2 (10). B) binomial, exactly 9 (10). C) the missing red balls (10)', 'سؤال A كل العينات اللي حجمها 2 (10)، و B مسألة binomial بالظبط 9 (10)، و C الكور الحمرا الناقصة (10)']]] },
    { n: 'BS110', tot: 60, s: [['Q1', 30, B1, ['30 True or False: definitions, binomial, a t test, a P(x) table', '30 صح وغلط: تعريفات و binomial واختبار t وجدول P(x)‎']], ['Q2', 30, B3, ['A) a confidence interval (10). B) a normal probability (10). C) the probability of E1 (10)', 'سؤال A فترة ثقة (10)، و B احتمال normal (10)، و C احتمال E1 (10)']]] }
  ];
  function Paper() {
    const ar = useAr(), [k, setK] = H.K.useSlot('paper', 0), P = PAPERS[k];
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-statF-tabs" role="group" aria-label=${ar ? 'الامتحانات' : 'Papers'} style=${{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)' }}>${PAPERS.map((x, j) => html`<button key=${j} dir="ltr" aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x.n}</button>`)}</div>
      <p className="hf-statF-src">${T(tt(ar, '2 hours · ' + P.tot + ' marks', 'ساعتين و ' + P.tot + ' درجة'))}</p>
      <div className="hf-statF-bar" dir="ltr" key=${'b' + k}>${P.s.map(x => html`<span key=${x[0]} className="hf-in" style=${{ width: (x[1] / P.tot * 100) + '%', background: x[2] }}>${x[0]} · ${x[1]}</span>`)}</div>
      <div className="hf-statF-qs" key=${'q' + k}>${P.s.map(x => html`<div key=${x[0]} className="hf-in"><b className="q" style=${{ color: x[2] }}>${x[0]}</b><p>${T(x[3][ar ? 1 : 0])}</p></div>`)}</div>
    </div>`;
  }


  // marks of every written problem type in the five finals, read off the papers (newest first)
  const MK = [
    ['The missing number', 'الرقم الناقص', [10, 0, 0, 10, 10]],
    ['Bayes', 'مسألة Bayes', [0, 12, 13, 0, 0]],
    ['Test of a mean', 'اختبار متوسط', [10, 0, 12, 0, 0]],
    ['Samples of size 2', 'عينات حجمها 2', [10, 0, 0, 10, 0]],
    ['Normal probability', 'احتمال normal', [5, 0, 0, 0, 10]],
    ['Contingency table', 'الـ contingency table', [0, 12, 0, 0, 0]],
    ['ANOVA table', 'جدول ANOVA', [0, 12, 0, 0, 0]],
    ['Probability of x̄', 'احتمال متوسط عينة', [0, 0, 10, 0, 0]],
    ['Binomial', 'الـ binomial', [0, 0, 0, 10, 0]],
    ['Confidence interval', 'فترة ثقة', [0, 0, 0, 0, 10]],
    ['Stem and leaf', 'الـ stem and leaf', [5, 0, 0, 0, 0]]
  ];
  function Marks() {
    const ar = useAr();
    return html`<div className="hf-statF-mk hf-in"><b></b>${['24/25', '23/24', 'Sum.', '212', '110'].map(y => html`<b key=${y} dir="ltr">${y}</b>`)}
      ${MK.map((r, i) => html`<${React.Fragment} key=${i}><span className="nm">${T(r[ar ? 1 : 0])}</span>${r[2].map((c, j) => html`<i key=${j} className=${c ? 'y' : ''}>${c || '·'}</i>`)}</${React.Fragment}>`)}
      <span className="nm"><b>${ar ? 'المجموع' : 'Written marks'}</b></span>${[0, 1, 2, 3, 4].map(j => html`<i key=${j}>${MK.reduce((a, r) => a + r[2][j], 0)}</i>`)}</div>`;
  }

  // the hot list: questions per topic in the five finals, counted by a script from the papers: [topic, Arabic, lecture, two newest finals, three finals of 2022/23, in how many finals]
  const HOT = [
    ["Tests of hypothesis","اختبارات الفروض","L9",5,12,5],
    ["ANOVA and F","الـ ANOVA والـ F","L10",8,9,4],
    ["Mean, median, mode","المتوسط و median و mode","L6",5,9,5],
    ["P(x) tables, constants","جداول P(x)‎ والثابت","L4",2,11,3],
    ["Contingency table","الـ contingency table","L2",3,9,4],
    ["Confidence interval","فترة الثقة","L8",4,5,5],
    ["Binomial","الـ binomial","L5",5,4,4],
    ["Samples and x̄","العينات ومتوسطها","L8",1,8,4],
    ["Rules, definitions","قواعد وتعريفات","L2",3,3,4],
    ["Poisson","الـ Poisson","L5",1,5,3],
    ["Dice and cards","الزهر والكروت","L2",3,2,3],
    ["\"Given\" items","أسئلة given","L3",1,4,3],
    ["Normal and z","الـ normal والـ z","L7",3,2,3],
    ["Bayes","نظرية Bayes","L3",1,3,3],
    ["Independent events","أحداث مستقلة","L3",1,3,2],
    ["The missing number","الرقم الناقص","L2",1,2,3],
    ["Variance and s","التباين والـ s","L6",2,1,3]
  ];
  function Hot() {
    const ar = useAr();
    return html`<div className="hf-statF-hot hf-in">${HOT.map((h, i) => html`<div key=${i}><span className="r">${i + 1}</span><span className="nm">${T(h[ar ? 1 : 0])}</span>
      <span className="bx" dir="ltr"><span className="tr">${[3, 4].map(j => h[j] ? html`<i key=${j} style=${{ width: h[j] * 3.3 + 'px', background: j === 3 ? B1 : B3, animationDelay: calm() ? '0s' : i * 0.05 + 's' }}></i>` : null)}</span><span className="v">${h[3] + h[4]}</span><span className="m">${h[5]}/5</span></span></div>`)}</div>`;
  }

  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const noref = s => String(s).replace(/\s*\(L\d[^()]*\)\s*$/, '');
  const shortSrc = s => strip(s).replace(/Exam /g, 'Final ').replace(/ Model /g, ' ').replace(/2022\/23 /g, '22/23 ').replace(/20(\d\d\/\d\d)/g, '$1');
  const Ex = ({ t, k, children }) => html`<div className=${'hf-statF-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${[].concat(children).filter(Boolean).map((x, i) => html`<p key=${i}>${typeof x === 'string' ? T(x) : x}</p>`)}</div>`;
  const TB = ({ cols, rows, head }) => html`<div className="hf-statF-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
  const Kn = ({ items }) => html`<div className="hf-statF-kn hf-in">${items.map((x, i) => html`<p key=${i}>${T(x)}</p>`)}</div>`;
  // several short questions of the doctors on one page: every one is answered on its own, and the reason of the last tap is shown below
  function Rapid({ id, qs, cols }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null);
    const why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    return html`<div className="hf-statF-rp hf-in">${qs.map(([q], i) => html`<div key=${i} className=${q.o.length === 2 ? 'tf' : ''}><p className="q">${T((i + 1) + '. ' + q.q)} <small>${shortSrc(q.src)}</small></p>
        <div className="os" style=${{ gridTemplateColumns: `repeat(${q.o.length === 2 ? 2 : cols[i]}, minmax(0,1fr))` }}>${q.o.map((o, j) => html`<button key=${j} className=${p[i] == null ? '' : j === q.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((ar ? 'سؤال ' : 'Question ') + (last + 1) + ': ' + noref(why)) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }

  /* ── the problems: tabs on top (recipe, exam problems, a variant of ours), the solution opens one step at a time ── */
  // a tab: { n: label, from: where it came from, q: the question, s: [[label, formula, ...], ...] } or a recipe { n, r: [...] }
  function Prob({ id, tabs }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id, 0), [o, setO] = H.K.useSlot(id + ':o', {});
    const t = tabs[k], n = o[k] || 0, open = v => setO(Object.assign({}, o, { [k]: v }));
    return html`<div className="hf-statF-pb hf-in">
      <div className="hf-statF-tabs" role="group" aria-label=${ar ? 'المسائل' : 'Problems'}>${tabs.map((x, j) => html`<button key=${j} className=${x.s && (o[j] || 0) >= x.s.length ? 'dn' : ''} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${T(x.n)}</button>`)}</div>
      ${t.r ? html`<div className="hf-statF-meth" key=${'r' + k}><ol>${t.r.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol></div>`
        : html`<div className="hf-statF-ask" key=${'a' + k}><b className="pp">${T(t.from)}</b><p dir=${t.ours && ar ? 'rtl' : 'ltr'}>${T(t.q)}</p></div>
      ${n ? html`<div className="hf-statF-st" key=${'s' + k}>${t.s.slice(0, n).map((x, i) => html`<div key=${i} className="hf-in"><span className="n">${i + 1}</span><div>${x[0] ? html`<p>${T(x[0])}</p>` : null}${x.slice(1).map((f, j) => html`<div key=${j} className="f" dir="ltr" dangerouslySetInnerHTML=${{ __html: f }}></div>`)}</div></div>`)}</div>` : null}
      ${n < t.s.length ? html`<div className="hf-row"><button className="hf-btn solid" onClick=${() => open(n + 1)}>${n ? (ar ? 'اعرض الخطوة اللي بعدها' : 'Show the next step') : (ar ? 'اعرض أول خطوة' : 'Show the first step')}</button><button className="hf-btn" onClick=${() => open(t.s.length)}>${ar ? 'اعرض الحل كله' : 'Show all of it'}</button></div>` : null}`}
    </div>`;
  }

  // put the steps in order
  function Order({ id, steps, mix }) {
    const ar = useAr(), [seq, setSeq] = H.K.useSlot(id, []), [ck, setCk] = H.K.useSlot(id + ':c', false);
    const left = mix.filter(i => !seq.includes(i)), right = seq.filter((x, i) => x === i).length;
    return html`<div className="hf-statF-or hf-in">
      <div className="slots">${steps.map((s, i) => { const x = seq[i]; return html`<span key=${i} className=${(x != null ? 'f' : '') + (ck && x != null ? (x === i ? ' ok' : ' no') : '')}>${x != null ? T(steps[x]) : ''}</span>`; })}</div>
      <div className="hf-statF-chips">${left.map(i => html`<button key=${i} onClick=${() => { setCk(false); setSeq(seq.concat(i)); }}>${T(steps[i])}</button>`)}</div>
      <div className="hf-row">
        <button className="hf-btn solid" disabled=${seq.length < steps.length} onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button>
        <button className="hf-btn" onClick=${() => { setSeq(steps.map((_, i) => i)); setCk(true); }}>${ar ? 'اعرض الترتيب' : 'Show the order'}</button>
        <button className="hf-btn" disabled=${!seq.length} onClick=${() => { setSeq([]); setCk(false); }}>${ar ? 'امسح' : 'Clear'}</button>
        ${ck && html`<span className="hf-score"><bdi>${right} / ${steps.length}</bdi></span>`}
      </div></div>`;
  }

  // Which method? One story at a time: [the question, method, why, why in Arabic, source]
  const MET = [['Table or rule', 'جدول أو قاعدة'], ['Conditional', 'شرطي'], ['Bayes', 'الـ Bayes'], ['Binomial', 'الـ Binomial'], ['Poisson', 'الـ Poisson'], ['Normal, one x', 'الـ Normal لواحد'], ['z of a mean', 'الـ z لمتوسط'], ['Interval', 'فترة ثقة'], ['Test with z', 'اختبار z'], ['Test with t', 'اختبار t'], ['ANOVA, F', 'الـ ANOVA'], ['Sum is 1', 'المجموع 1']];
  function Deck({ id, cards }) {
    const ar = useAr(), [i, setI] = H.K.useSlot(id + ':i', 0), [p, setP] = H.K.useSlot(id, {});
    const c = cards[i], x = p[i], right = cards.filter((q, j) => p[j] === q[1]).length;
    return html`<div className="hf-statF-dk hf-in">
      <p className="hf-statF-src">${T(tt(ar, 'Question ' + (i + 1) + ' of ' + cards.length + ' · ' + c[4], 'السؤال ' + (i + 1) + ' من ' + cards.length + '، <bdi dir="ltr">' + c[4] + '</bdi>'))}</p>
      <div className="big" dir="ltr" key=${i}>${T(c[0])}</div>
      <div className="ms">${MET.map((m, j) => html`<button key=${j} className=${x == null ? '' : j === c[1] ? 'ok' : j === x ? 'no' : ''} aria-pressed=${String(x === j)} onClick=${() => { if (x == null) setP(Object.assign({}, p, { [i]: j })); }}>${T(m[ar ? 1 : 0])}</button>`)}</div>
      <p className="w">${T(x == null ? tt(ar, 'Find the words that decide, then tap.', 'دوّر على الكلمة اللي بتحسم، وبعدين دوس.') : c[ar ? 3 : 2])}</p>
      <div className="hf-row"><button className="hf-btn" disabled=${!i} onClick=${() => setI(i - 1)}>${ar ? 'اللي قبله' : 'Back'}</button><button className="hf-btn solid" disabled=${i === cards.length - 1} onClick=${() => setI(i + 1)}>${ar ? 'اللي بعده' : 'Next'}</button><span className="hf-score"><bdi>${right} / ${cards.length}</bdi></span></div>
    </div>`;
  }

  // a table with hidden cells: a string is printed; [value, why, why in Arabic] is a "?" that opens when it is tapped
  function Cells({ id, cols, rows, order }) {
    const ar = useAr(), [o, setO] = H.K.useSlot(id, []);
    const all = []; rows.forEach((r, i) => r.forEach((c, j) => { if (Array.isArray(c)) all.push(i + '-' + j); }));
    const seq = order || all, last = o[o.length - 1], at = last ? last.split('-').map(Number) : null;
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-statF-ce" dir="ltr" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => { const k = i + '-' + j;
        return Array.isArray(c) ? html`<button key=${k} aria-label=${'Cell ' + (i + 1) + '.' + (j + 1)} className=${(o.includes(k) ? 'o' : '') + (last === k ? ' l' : '')} onClick=${() => setO(o.filter(x => x !== k).concat(k))}>${o.includes(k) ? T(c[0]) : '?'}</button>`
          : i === 0 || j === 0 ? html`<b key=${k}>${T(c)}</b>` : html`<span key=${k}>${T(c)}</span>`; }))}</div>
      <p className="hf-statF-w">${T(at ? rows[at[0]][at[1]][ar ? 2 : 1] : tt(ar, 'Write the value on paper, then tap the ? to compare.', 'اكتب القيمة على الورق، وبعدين دوس على علامة الاستفهام وقارن.'))}</p>
      <div className="hf-row"><button className="hf-btn solid" disabled=${o.length >= all.length} onClick=${() => { const k = seq.find(x => !o.includes(x)); if (k) setO(o.concat(k)); }}>${ar ? 'الخانة اللي بعدها' : 'Next cell'}</button><button className="hf-btn" disabled=${o.length >= all.length} onClick=${() => setO(seq.slice())}>${ar ? 'اعرض الكل' : 'Show all'}</button><button className="hf-btn" disabled=${!o.length} onClick=${() => setO([])}>${ar ? 'امسح' : 'Clear'}</button></div>
    </div>`;
  }

  // the normal curve with a shaded part from lo to hi (null = the tail), and labels under the axis
  const ZX = z => 160 + z * 43;
  const curve = (a, c, h, sd = 1) => Array.from({ length: 61 }, (_, i) => { const z = a + (c - a) * i / 60; return ZX(z).toFixed(1) + ' ' + (h - (h - 10) * Math.exp(-z * z / 2 / sd / sd)).toFixed(1); }).join('L');
  function Bell({ lo, hi, marks = [], h = 92 }) {
    const a = lo == null ? -3.6 : lo, c = hi == null ? 3.6 : hi;
    return html`<svg className="hf-statF-svg hf-in" dir="ltr" viewBox=${'0 0 320 ' + (h + 22)} role="img" aria-label="The normal curve with the wanted area shaded"><path className="a" d=${`M${ZX(a)} ${h}L${curve(a, c, h)}L${ZX(c)} ${h}Z`} /><path className="c" d=${'M' + curve(-3.6, 3.6, h)} /><path className="x" d=${`M5 ${h}H315M160 ${h}V${h - 6}`} />
      ${marks.map(([z, s, k]) => html`<text key=${s} className=${k ? '' : 'k'} x=${ZX(z)} y=${h + 18}>${s}</text>`)}</svg>`;
  }

  // the table area from 0 to z, four decimals, computed (series of the error function)
  const area = z => { let s = z, u = z; for (let n = 1; n < 120; n++) { u *= -z * z / (2 * n); s += u / (2 * n + 1); } return Math.round(s / Math.sqrt(2 * Math.PI) * 1e4) / 1e4; };
  // one worker or the mean of n workers: μ = 80, σ = 6, how much of the curve is within 4 hours of 80? (Final 2022/23 BS212, n = 16)
  function OneOrMean() {
    const ar = useAr(), [k, setK] = H.K.useSlot('ombar', 0), n = [1, 4, 16][k], se = 6 / Math.sqrt(n), z = Math.round(4 / se * 100) / 100, sd = 1 / Math.sqrt(n), w = 4 / 6;
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-statF-tabs" role="group" aria-label=${ar ? 'حجم العينة' : 'Sample size'}>${[1, 4, 16].map((m, j) => html`<button key=${j} dir="ltr" aria-pressed=${String(j === k)} onClick=${() => setK(j)}>n = ${m}</button>`)}</div>
      <svg className="hf-statF-svg" dir="ltr" viewBox="0 0 320 134" role="img" aria-label="Two curves: one worker, and the mean of n workers">
        <path className="a" d=${`M${ZX(-w)} 112L${curve(-w, w, 112, sd)}L${ZX(w)} 112Z`} />${k ? html`<path className="g" d=${'M' + curve(-3.6, 3.6, 112).replace(/ ([\d.]+)/g, (m, y) => ' ' + (112 - (112 - y) * sd).toFixed(1))} />` : null}<path className="c" d=${'M' + curve(-3.6, 3.6, 112, sd)} /><path className="x" d="M5 112H315" />
        <text x="160" y="130">80</text><text className="k" x=${ZX(-w) - 8} y="130">76</text><text className="k" x=${ZX(w) + 8} y="130">84</text></svg>
      <${TB} cols="1fr 1fr" rows=${[['σ/√n', '6/√' + n + ' = ' + se], ['z = 4 ÷ ' + se, z.toFixed(2)], [ar ? 'المساحة بين 76 و 84' : 'area from 76 to 84', '2 × ' + area(z).toFixed(4) + ' = ' + (2 * area(z)).toFixed(4)]]} />
    </div>`;
  }

  // the bars of a binomial or a Poisson distribution: tap a bar to see its probability
  const fact = n => n < 2 ? 1 : n * fact(n - 1);
  const DIST = [{ n: 'n = 5, p = 0.3', x: [0, 1, 2, 3, 4, 5], f: x => fact(5) / fact(x) / fact(5 - x) * 0.3 ** x * 0.7 ** (5 - x), w: x => '5!/(' + x + '!·' + (5 - x) + '!) × 0.3<sup>' + x + '</sup> × 0.7<sup>' + (5 - x) + '</sup>' }]
    .concat([6, 1, 0.5].map(m => ({ n: 'μ = ' + m, x: m === 6 ? [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] : [0, 1, 2, 3, 4, 5], f: x => m ** x * Math.exp(-m) / fact(x), w: x => m + '<sup>' + x + '</sup> × e<sup>−' + m + '</sup> ÷ ' + x + '!' })));
  function Pmf() {
    const ar = useAr(), [k, setK] = H.K.useSlot('pmf', 0), [b, setB] = H.K.useSlot('pmf:b', 0), d = DIST[k], P = d.x.map(d.f), mx = Math.max(...P), i = Math.min(b, d.x.length - 1);
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-statF-tabs" role="group" aria-label=${ar ? 'التوزيعات' : 'Distributions'}>${DIST.map((x, j) => html`<button key=${j} dir="ltr" style=${{ flex: j ? '1 1 0' : '1.9 1 0' }} aria-pressed=${String(j === k)} onClick=${() => { setK(j); setB(0); }}>${x.n}</button>`)}</div>
      <div className="hf-statF-bars">${d.x.map((x, j) => html`<button key=${x} aria-pressed=${String(j === i)} aria-label=${'P(' + x + ')'} onClick=${() => setB(j)}><i style=${{ height: P[j] / mx * 104 + 'px' }}></i><span>${x}</span></button>`)}</div>
      <p className="hf-statF-w" dir="ltr" style=${{ minHeight: '44px' }}>${T('P(' + d.x[i] + ') = ' + d.w(d.x[i]) + ' = <b>' + P[i].toFixed(4) + '</b>')}</p>
    </div>`;
  }

  H.chapters.stat.final = {
    title: 'Which Method Is This?', kicker: 'Final revision', run: 'final revision',
    ar: { title: 'دي أنهي طريقة؟', kicker: 'المراجعة النهائية', run: 'المراجعة النهائية' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      // the doctors' questions of any lecture; the pattern sees the text without spaces and tags, then | and the source
      const norm = s => strip(s).replace(/[\s\u2061]+/g, '');
      const AQ = n => ((window.AR && window.AR.stat && window.AR.stat.lectures && window.AR.stat.lectures[n]) || {}).quiz || [];
      const get = (n, re) => { const l = kit.course.lectures.find(l => l.n === n), i = l.quiz.findIndex(x => x.src && re.test(norm(x.q) + '|' + norm(x.src))), q = l.quiz[i], a = AQ(n)[i]; return q ? [Object.assign({}, q, { o: q.o.map(o => [o[0], noref(o[1])]) }), a && a.map(noref)] : null; };
      const wide = q => { const m = Math.max(...q.o.map(o => norm(o[0]).length)); return m <= 6 ? 4 : m <= 15 ? 2 : 1; };
      const rq = (id, ...res) => { const qs = res.map(([n, re]) => get(n, re)).filter(Boolean); return html`<${Rapid} id=${id} qs=${qs} cols=${qs.map(g => wide(g[0]))} />`; };
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const p = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const watch = (en, ar) => html`<${Box} kind="watch">${S(en, ar)}</${Box}>`;
      const exam = (el, title) => html`<${Box} kind="exam" title=${title}>${el}</${Box}>`;
      const ex = (h, lines, k) => html`<${Ex} t=${h} k=${k}>${lines}</${Ex}>`;
      const kn = (en, ar) => html`<${Kn} items=${A ? ar : en} />`;
      const sec = n => t('L' + n + ' · ' + LEC[n - 1].en, 'محاضرة ' + n + ' · ' + LEC[n - 1].ar);
      const know = n => html`<${H2}>${t('L' + n + ': you must know', 'محاضرة ' + n + ': لازم تعرف')}</${H2}>`;
      const pre = s => html`<div className="hf-statF-ex hf-in"><pre className="hf-statF-pre" dir="ltr">${s}</pre></div>`;
      // a tab of the problems: st = one step (words, then its formulas), F = an exam problem, V = a variant of ours, R = the recipe
      const st = (en, ar, ...f) => [A ? ar : en].concat(f);
      const YR = { '24/25': '2024/25', '23/24': '2023/24', Summer: 'Summer 2022/23', BS212: '2022/23 BS212', BS110: '2022/23 BS110' };
      const F = (n, w, m, q, s) => ({ n: n, from: t('Final ' + YR[n.replace(/ .*/, '')] + ' · ' + w + ' · ' + m, 'فاينل <bdi dir="ltr">' + YR[n.replace(/ .*/, '')] + ' · ' + w + '</bdi>، <bdi dir="ltr">' + m + '</bdi>'), q, s });
      const V = (q, s, n) => ({ n: n || t('ours', 'من عندنا'), from: t('Our variant, new numbers', 'تدريب من عندنا بأرقام جديدة'), q, s });
      const R = (en, ar) => ({ n: t('Recipe', 'الوصفة'), r: A ? ar : en });
      // a true or false item of the mock (ours): the statement in the exam's language, true?, why, why in Arabic
      const mk = (q, ok, en, ar) => [{ q, o: [['True', en], ['False', en]], a: ok ? 0 : 1, src: 'ours' }, [ar, ar]];
      const mock = (id, items) => html`<${Rapid} id=${id} qs=${items} cols=${items.map(() => 2)} />`;
      const L = '<bdi dir="ltr">', E = '</bdi>';
      return [
        /* ── how to use, opener, map ── */
        page(html`
          <${H2}>${t('How to use this book', 'إزاي تستخدم الكتاب ده')}</${H2}>
          <div className="hf-statF-steps hf-in">
            <p><b>1</b><span>${X('<b>Rate yourself</b> below, one tap per lecture.', '<b>قيّم نفسك</b> تحت، دوسة لكل محاضرة.')}</span></p>
            <p><b>2</b><span>${X('<b>What the finals ask</b>, then "words to method".', '<b>الفاينال بيسأل إيه</b>، وبعدها الكلام والطريقة.')}</span></p>
            <p><b>3</b><span>${X('<b>Lectures</b>, the shaky ones first.', '<b>المحاضرات</b>، والمهزوز الأول.')}</span></p>
            <p><b>4</b><span>${X('<b>The problems</b>, with a pen. Then the mock.', '<b>المسائل</b> بالقلم، وبعدها الامتحان التجريبي.')}</span></p>
          </div>
          <${Ready} />
          <${ReadySum} />`, t('How to use this book', 'إزاي تستخدم الكتاب')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">★</span><span className="t">${A ? html`المراجعة النهائية<br/>الإحصاء والاحتمالات` : html`Final revision<br/>Statistics & Probability`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Which Method Is This?', 'دي أنهي طريقة؟')}</${H1}></div>
          <${Talk} who="dev">${X('I know every formula. In the exam I just stare at the story and do not know <b>which one</b>.', 'أنا حافظ كل القوانين. بس في الامتحان بفضل باصص للمسألة ومش عارف <b>أنهي واحد</b>.')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Then read the words, not the numbers. "Given", "at least", "the <b>mean</b> of 36", "is there evidence": each one names its method.', 'يبقى اقرا الكلام مش الأرقام. كلمة given، أو at least، أو <b>mean</b> of 36، أو is there evidence: كل واحدة بتقول طريقتها.')}</${Talk}>
          <${Talk} who="dice">${X('Five finals, 146 questions. You will meet all the types here.', 'خمس فاينالات فيهم 146 سؤال. هتقابل كل الأنواع هنا.')}</${Talk}>`, t('Opener', 'البداية')),

        page(html`
          <${H2}>${t('The big picture: ten stops', 'الصورة الكبيرة: عشر محطات')}</${H2}>
          <div className="hf-statF-legend hf-in">${[1, 2, 3, 4].map(g => html`<span key=${g}><i className=${'hf-statF-g' + g}></i>${GRP[g][A ? 1 : 0]}</span>`)}</div>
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
          ${p('Five finals on file, all <b>2 hours and 60 marks</b>: short items first, then written problems. Tap a paper.', 'معانا خمس فاينالات، كلهم <b>ساعتين و 60 درجة</b>: الأسئلة القصيرة الأول وبعدها المقالي. دوس على امتحان.')}
          <${Paper} />
          ${p('BS212 and BS110 are both 2022/23: two codes, the same doctors and topics. No final has an official key.', 'الـ BS212 والـ BS110 الاتنين 2022/23: كودين مختلفين، ونفس الدكاترة والمواضيع. ومفيش مفتاح إجابة رسمي لأي فاينل.')}`, t('Anatomy of the final', 'تشريح الفاينل')),

        page(html`
          <${H2}>${t('Written problems: type and marks', 'المقالي: النوع والدرجات')}</${H2}>
          <${Marks} />
          ${p('The missing number came in <b>three</b> finals, 10 marks each. Learn it first: it is the cheapest.', 'مسألة الرقم الناقص جت في <b>تلات</b> فاينالات، وكل مرة بـ 10 درجات. ابدأ بيها: دي أرخص 10 درجات.')}`),

        page(html`
          <${H2}>${t('The hot list', 'الـ hot list')}</${H2}>
          ${p('All questions of the five finals. <b>Blue</b>: 2024/25 and 2023/24. <b>Orange</b>: the three of 2022/23. Last number: in how many finals.', 'كل أسئلة الخمس فاينالات. <b>الأزرق</b>: 2024/25 و 2023/24. <b>البرتقالي</b>: تلاتة 2022/23. وآخر رقم: جه في كام فاينل.')}
          <${Hot} />`),

        page(html`
          <${H2}>${t('What never changes', 'اللي مابيتغيرش')}</${H2}>
          ${kn([
            '<b>All five</b> finals: mean or median of a short list, a confidence interval with z <b>given</b>, and a test of hypothesis with a decision.',
            '<b>Four of five</b>: a contingency table, a binomial question, and an ANOVA question.',
            '<b>One stem, many items.</b> One ANOVA table gave 7 marks in 2024/25. One table of companies gave 8 in Summer 2022/23.',
            '<b>The table is printed.</b> The rows of the normal or t table that you need are in the paper.',
            '<b>Never asked on paper so far</b>: histogram, pie chart, ogive, quartiles, grouped mean. They are in the lectures, so read them last.'
          ], [
            '<b>في الخمسة كلهم</b>: متوسط أو median لأرقام قليلة، وفترة ثقة الـ z فيها <b>مكتوبة</b>، واختبار فروض بقرار.',
            '<b>في أربعة من خمسة</b>: contingency table، وسؤال binomial، وسؤال ANOVA.',
            '<b>معطيات واحدة وأسئلة كتير.</b> جدول ANOVA واحد كان بـ 7 درجات في 2024/25، وجدول الشركات بـ 8 في الصيفي 2022/23.',
            '<b>الجدول مطبوع.</b> الصفوف اللي محتاجها من جدول الـ normal أو الـ t موجودة في الورقة.',
            '<b>لسه ماجاش في أي ورقة</b>: histogram و pie chart و ogive والـ quartiles ومتوسط الجدول التكراري. موجودين في المحاضرات، فخليهم في الآخر.'
          ])}
          <${Hand}>${t('counted from the papers, not guessed', 'معدودة من الورق مش تخمين')}</${Hand}>`),

        /* ── from the words to the method ── */
        page(html`
          <${H1}>${t('Words to method: probability', 'من الكلام للطريقة: الاحتمالات')}</${H1}>
          <${TB} head=${true} cols="1.15fr 1fr" rows=${[[t('the question says', 'السؤال بيقول'), t('you do', 'إنت تعمل')],
            [t('a table, "is Tall"', 'جدول، و is Tall'), t('row or column total ÷ all', 'مجموع الصف أو العمود على الكل')],
            [t('"Obese <b>and</b> Tall"', 'كلمة <b>and</b>'), t('inside cell ÷ all', 'الخانة اللي جوه على الكل')],
            [t('"male <b>or</b> over 30"', 'كلمة <b>or</b>'), t('add, minus the common part', 'اجمع واطرح المشترك')],
            [t('"<b>given</b> that", "if he is"', 'كلمة <b>given</b> أو if he is'), t('÷ the given group only', 'اقسم على المجموعة المعطاة بس')],
            [t('"it was defective. From which machine?"', 'النتيجة حصلت، جت من أنهي مكنة؟'), t('<b>Bayes</b>', 'نظرية <b>Bayes</b>')],
            [t('"half of", "four times as likely", some balls', 'كلمة half of أو four times، أو عدد كور ناقص'), t('call it x, the sum is 1', 'سمّيه x، والمجموع 1')],
            [t('"both", "two items", independent', 'كلمة both لحاجتين مستقلتين'), t('multiply', 'اضرب')]]} />
          <${Hand}>${t('no "given"? divide by everybody', 'مفيش given؟ اقسم على الكل')}</${Hand}>`, t('Words to method', 'من الكلام للطريقة')),

        page(html`
          <${H2}>${t('Words to method: distributions', 'من الكلام للطريقة: التوزيعات')}</${H2}>
          <${TB} head=${true} cols="1.2fr 1fr" rows=${[[t('the question says', 'السؤال بيقول'), t('you use', 'إنت تستخدم')],
            [t('a row x and a row P(x)', 'صف x وصف P(x)‎'), t('read it; the sum is 1', 'اقراه، والمجموع 1')],
            [t('a <b>number n</b> of tries and a <b>percentage</b>', 'عدد محاولات <b>n</b> و<b>نسبة</b>'), 'Binomial'],
            [t('an <b>average per</b> hour, week, page; no n', 'متوسط <b>per</b> hour أو week، ومفيش n'), 'Poisson'],
            [t('"normally distributed", <b>one</b> item', 'كلمة normally distributed و<b>واحد</b> بس'), "<math><mrow><mi>z</mi><mo>=</mo><mfrac><mrow><mi>x</mi><mo>−</mo><mi>μ</mi></mrow><mi>σ</mi></mfrac></mrow></math>"],
            [t('the <b>mean</b> of a sample of n', '<b>متوسط</b> عينة حجمها n'), "<math><mrow><mi>z</mi><mo>=</mo><mfrac><mrow><mover><mi>x</mi><mo stretchy=\"false\" class=\"chr-sml wbk-sml-acc\" style=\"math-depth:0;\">‾</mo></mover><mo>−</mo><mi>μ</mi></mrow><mrow><mi>σ</mi><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></mfrac></mrow></math>"]]} />
          ${watch('The survey may give a big number that is <b>not</b> n. "1250 adults were asked... in a random sample of <b>12</b>": n is 12.', 'ممكن المسألة تديك رقم كبير و<b>مش</b> هو الـ n. في مسألة 1250 شخص و "a random sample of <b>12</b>" الـ n بـ 12.')}`),

        page(html`
          <${H2}>${t('Words to method: inference', 'من الكلام للطريقة: الاستنتاج')}</${H2}>
          <${TB} head=${true} cols="1.2fr 1fr" rows=${[[t('the question says', 'السؤال بيقول'), t('you use', 'إنت تستخدم')],
            [t('"point estimate"', 'كلمة point estimate'), t('the sample mean, no work', 'متوسط العينة من غير حساب')],
            [t('"estimate the mean", "95% confidence", "limits"', 'كلمة estimate أو confidence limits'), t('interval', 'فترة ثقة')],
            [t('"claims", "is there evidence", "at the 1% level"', 'كلمة claims أو evidence أو level'), t('test of hypothesis', 'اختبار فروض')],
            [t('test, σ known <b>or</b> n > 30', 'اختبار، و σ معروفة <b>أو</b> العينة أكبر من 30'), 'z'],
            [t('test, only s, n < 30, normal', 'اختبار، ومعاك s بس، والعينة أقل من 30'), 't, df = n − 1'],
            [t('test of a percentage', 'اختبار نسبة مئوية'), "<math><mrow><mi>z</mi><mo>=</mo><mfrac><mrow><mover><mi>p</mi><mo stretchy=\"false\" class=\"chr-med wbk-med-acc\" style=\"math-depth:0;\">ˆ</mo></mover><mo>−</mo><mi>p</mi></mrow><msqrt><mrow><mi>p</mi><mi>q</mi><mi>/</mi><mi>n</mi></mrow></msqrt></mfrac></mrow></math>"],
            [t('SS, df, MS, "treatments"', 'حروف SS و df و MS'), 'ANOVA, F']]} />
          <${Hand} red=${true}>${t('estimate = interval, decide = test', 'لو تقدير يبقى فترة، ولو قرار يبقى اختبار')}</${Hand}>`),

        page(html`
          <${H2}>${t('Which method is this?', 'دي أنهي طريقة؟')}</${H2}>
          <${Deck} id="deck" cards=${[
            ['A sample of 40 bottles has mean 78 ml and standard deviation 2.5. Is there enough evidence that the average is not 80 ml?', 8, '"Enough evidence" asks for a decision: a test. n = 40 is more than 30, so z.', 'كلمة evidence يعني قرار: اختبار. والعينة 40 أكبر من 30 يبقى z.', '24/25 Q3 B'],
            ['A bullet is found defective. What is the probability that it came from machine x?', 2, 'The result is known and the cause is asked: Bayes.', 'النتيجة معروفة وبيسأل عن السبب: يبقى Bayes.', 'Lecture 3'],
            ['On average, six people per hour use a teller machine. The probability that no one uses it in 10 minutes?', 4, 'An average per time and no n: Poisson. Change 6 per hour to 1 per 10 minutes.', 'متوسط لكل وقت ومفيش n: يبقى Poisson. وحوّل 6 في الساعة لـ 1 في 10 دقايق.', 'Summer 22/23'],
            ['Accounts: mean 260, σ = 45. A sample of 36 is taken. The probability that the sample mean is less than 250?', 6, 'The question is about the mean of 36, so divide by σ/√36 = 7.5.', 'السؤال عن متوسط 36 حساب، يبقى اقسم على σ/√36 يعني 7.5.', 'Summer 22/23'],
            ['30 percent of accounts are overdue. In a random sample of five, the probability that exactly two are overdue?', 3, 'A fixed n = 5 and a fixed p = 0.3: binomial.', 'عدد ثابت <bdi dir="ltr">n = 5</bdi> ونسبة ثابتة 0.3: يبقى binomial.', '22/23 BS110'],
            ['100 customers spent an average of $24.7 with s = $6.6. Estimate the mean for all customers with 95% confidence.', 7, '"Estimate" and a confidence level: an interval, no hypotheses.', 'كلمة estimate ومعاها confidence: فترة ثقة، ومفيش فروض.', '22/23 BS110'],
            ['12 students have a mean of 2.70 and s = 0.40. Test the hypothesis that the overall mean is at least 3.', 9, 'Small sample, σ unknown, normal population: t with df = 11.', 'عينة صغيرة و σ مش معروفة: يبقى t والـ df بـ 11.', '22/23 BS110'],
            ['Cereal packages are normal with mean 13 oz and σ = 0.1. The probability that a package exceeds 13.24 oz?', 5, 'One package, not a mean: divide by σ itself.', 'علبة واحدة مش متوسط: اقسم على σ نفسها.', '22/23 BS110'],
            ['E1 is four times as likely as each of the three other outcomes. Find P(E1).', 11, 'Nothing to count. Call the small one x: 4x + x + x + x = 1.', 'مفيش حاجة تتعد. سمّي الصغير x: يبقى <bdi dir="ltr">4x + x + x + x = 1</bdi>.', '22/23 BS110'],
            ['A table of 205 people. The probability of Tall given that the person is Obese?', 1, '"Given": divide by the 60 obese people only.', 'كلمة given: اقسم على الـ 60 اللي Obese بس.', '24/25 Q1.9'],
            ['SSB = 45, SST = 205, MSB = 15, total df = 19. Do the treatments have equal means?', 10, 'SS, MS and df: complete the table, then F.', 'حروف SS و MS و df: كمّل الجدول وبعدين F.', '23/24 Q4'],
            ['A single die is thrown twice. The probability of the sum 9?', 0, 'Equally likely outcomes: count 4 pairs of 36.', 'نواتج متساوية: عد 4 أزواج من 36.', '23/24 Q1.9']]} />`),

        page(html`
          <${H2}>${t('Words to signs', 'من الكلام للعلامات')}</${H2}>
          <${TB} head=${true} cols="1.25fr .75fr 1fr" rows=${[[t('words', 'الكلمة'), t('sign', 'العلامة'), t('example: 2', 'مثال مع 2')],
            ['at least, or more', '≥', '2, 3, 4, ...'], ['at most, no more than', '≤', '0, 1, 2'], ['more than, exceeds', '>', '3, 4, ...'], ['fewer than, less than', '<', '0, 1']]} />
          ${ex(t('In a test the sign with "=" goes to H₀', 'في الاختبار العلامة اللي فيها يساوي بتروح لـ H₀'), A ? [
            'لو الكلام at least 9000: يبقى ' + "<math><mrow><msub><mi>H</mi><mn>0</mn></msub><mo lspace=\"0.2222em\" rspace=\"0.2222em\">:</mo><mi>μ</mi><mo>≥</mo><mn>9000</mn></mrow></math>" + ' والاختبار <b>left</b>.', 'لو الكلام not more than 10: يبقى ' + "<math><mrow><msub><mi>H</mi><mn>0</mn></msub><mo lspace=\"0.2222em\" rspace=\"0.2222em\">:</mo><mi>μ</mi><mo>≤</mo><mn>10</mn></mrow></math>" + ' والاختبار <b>right</b>.', 'لو الكلام is not 80: يبقى ' + "<math><mrow><msub><mi>H</mi><mn>0</mn></msub><mo lspace=\"0.2222em\" rspace=\"0.2222em\">:</mo><mi>μ</mi><mo>=</mo><mn>80</mn></mrow></math>" + ' والاختبار <b>two-tailed</b>.', 'لو الكلام increased أو over: دي <bdi dir="ltr">&gt;</bdi> وبتروح لـ ' + "<math><msub><mi>H</mi><mn>1</mn></msub></math>" + '.'
          ] : ['"at least 9000": ' + "<math><mrow><msub><mi>H</mi><mn>0</mn></msub><mo lspace=\"0.2222em\" rspace=\"0.2222em\">:</mo><mi>μ</mi><mo>≥</mo><mn>9000</mn></mrow></math>" + ', <b>left</b>-tailed.', '"not more than 10": ' + "<math><mrow><msub><mi>H</mi><mn>0</mn></msub><mo lspace=\"0.2222em\" rspace=\"0.2222em\">:</mo><mi>μ</mi><mo>≤</mo><mn>10</mn></mrow></math>" + ', <b>right</b>-tailed.', '"is not 80": ' + "<math><mrow><msub><mi>H</mi><mn>0</mn></msub><mo lspace=\"0.2222em\" rspace=\"0.2222em\">:</mo><mi>μ</mi><mo>=</mo><mn>80</mn></mrow></math>" + ', <b>two</b>-tailed.', '"increased", "over": the sign is > and it goes to ' + "<math><msub><mi>H</mi><mn>1</mn></msub></math>" + '.'], true)}
`),

        page(html`
          <${Box} kind="pencil">${S('Which sign? Our own drill.', 'أنهي علامة؟ التدريب ده من عندنا.')}
          <${Sort} id="s-sign" bins=${[['≥', '≥'], ['≤', '≤'], ['>', '>'], ['<', '<']]} items=${[['at least one voucher', 0], ['no more than one', 1], ['fewer than two calls', 3], ['exceed 13.24 OZ', 2], ['40% or more', 0], ['more than 17', 2]]} /></${Box}>
          ${p('For a continuous variable ≥ and > give the <b>same</b> probability. For the others they do not.', 'مع الـ continuous العلامتين ≥ و > ليهم <b>نفس</b> الاحتمال. مع الباقي لأ.')}`),
        /* ── formula sheet ── */
        page(html`
          <${H1}>${t('Formula sheet: probability', 'ورقة القوانين: الاحتمالات')}</${H1}>
          <${TB} head=${true} cols="1fr 1.35fr" rows=${[[t('use it when', 'امتى'), t('formula', 'القانون')],
            [t('equally likely', 'نواتج متساوية'), "<math><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>E</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mfrac><mrow><mi>n</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>E</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow><mrow><mi>n</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>S</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></mfrac></mrow></math>"],
            [t('"or"', 'كلمة or'), "<math><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>A</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>+</mo><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>B</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>−</mo><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>A</mi><mo>∩</mo><mi>B</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>"],
            [t('"or", mutually exclusive', 'كلمة or ومفيش مشترك'), "<math><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>A</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>+</mo><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>B</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>"],
            [t('"not", "at least one"', 'كلمة not أو at least one'), "<math><mrow><mn>1</mn><mo>−</mo><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>A</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>"],
            [t('"given"', 'كلمة given'), "<math><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>B</mi><mi>|</mi><mi>A</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mfrac><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>A</mi><mo>∩</mo><mi>B</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>A</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></mfrac></mrow></math>"],
            [t('"and", independent', 'كلمة and مستقلين'), "<math><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>A</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mspace width=\"0.1667em\"></mspace><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>B</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>"],
            [t('"and", any', 'كلمة and لأي اتنين'), "<math><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>A</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mspace width=\"0.1667em\"></mspace><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>B</mi><mi>|</mi><mi>A</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>"]]} />
          ${ex(t('Bayes: result known, cause asked', 'نظرية Bayes: النتيجة معروفة والسؤال عن السبب'), ["<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msub><mi>A</mi><mn>1</mn></msub><mi>|</mi><mi>B</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mfrac><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>B</mi><mi>|</mi><msub><mi>A</mi><mn>1</mn></msub><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msub><mi>A</mi><mn>1</mn></msub><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow><mrow><mo movablelimits=\"false\" lspace=\"0em\" rspace=\"0em\">∑</mo><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>B</mi><mi>|</mi><msub><mi>A</mi><mi>i</mi></msub><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msub><mi>A</mi><mi>i</mi></msub><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></mfrac></mstyle></math></span>"], true)}`, t('Formula sheet', 'ورقة القوانين')),

        page(html`
          <${H2}>${t('Formula sheet: distributions', 'ورقة القوانين: التوزيعات')}</${H2}>
          ${ex(t('A table of x and P(x)', 'جدول فيه x و P(x)‎'), ["<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>μ</mi><mo>=</mo><mo movablelimits=\"false\">∑</mo><mi>x</mi><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msup><mi>σ</mi><mn>2</mn></msup><mo>=</mo><mo movablelimits=\"false\">∑</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>−</mo><msup><mi>μ</mi><mn>2</mn></msup></mrow></math>"])}
          ${ex(t('Binomial: n tries, probability p', 'الـ binomial: عدد n واحتمال p'), ["<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mfrac><mrow><mi>n</mi><mo form=\"postfix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">!</mo></mrow><mrow><mi>x</mi><mo form=\"postfix\" stretchy=\"false\">!</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>n</mi><mo>−</mo><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo form=\"postfix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">!</mo></mrow></mfrac><mspace width=\"0.1667em\"></mspace><msup><mi>p</mi><mi class=\"tml-med-pad\">x</mi></msup><msup><mi>q</mi><mrow class=\"tml-med-pad\"><mi>n</mi><mo>−</mo><mi>x</mi></mrow></msup></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>μ</mi><mo>=</mo><mi>n</mi><mi>p</mi><mo separator=\"true\">,</mo><mspace width=\"1em\"></mspace><msup><mi>σ</mi><mn>2</mn></msup><mo>=</mo><mi>n</mi><mi>p</mi><mi>q</mi></mrow></math>", t('Remember ', 'افتكر ') + "<math><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><msup><mi>q</mi><mi class=\"tml-med-pad\">n</mi></msup></mrow></math>" + t(' and ', ' و ') + "<math><mrow><mi>q</mi><mo>=</mo><mn>1</mn><mo>−</mo><mi>p</mi></mrow></math>" + '.'], true)}
          ${ex(t('Poisson: average μ in the interval', 'الـ Poisson: المتوسط μ في الفترة'), ["<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mfrac><mrow><msup><mi>μ</mi><mi>x</mi></msup><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mi>μ</mi></mrow></msup></mrow><mrow><mi>x</mi><mo form=\"postfix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">!</mo></mrow></mfrac></mrow></math>", t('Mean = variance = ', 'المتوسط = التباين = ') + "<math><mi>μ</mi></math>" + t(', and ', '، و ') + "<math><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mi>μ</mi></mrow></msup></mrow></math>" + '.'], true)}
          <${Hand} red=${true}>${t('new interval? change μ first', 'الفترة اتغيرت؟ غيّر μ الأول')}</${Hand}>`),

        page(html`
          <${H2}>${t('Formula sheet: a list of numbers', 'ورقة القوانين: شوية أرقام')}</${H2}>
          <${TB} head=${true} cols="1fr 1.35fr" rows=${[[t('wanted', 'المطلوب'), t('how', 'إزاي')],
            ['mean', "<math><mrow><mover><mi>x</mi><mo stretchy=\"false\" class=\"chr-sml wbk-sml-acc\" style=\"math-depth:0;\">‾</mo></mover><mo>=</mo><mfrac><mrow><mo movablelimits=\"false\" lspace=\"0em\" rspace=\"0em\">∑</mo><mi>x</mi></mrow><mi>n</mi></mfrac></mrow></math>"], ['median', t('order, position ', 'رتّب، والمكان ') + "<math><mfrac><mrow><mi>n</mi><mo>+</mo><mn>1</mn></mrow><mn>2</mn></mfrac></math>"], ['mode', t('the most frequent', 'الأكتر تكرارًا')], ['range', t('largest − smallest', 'الأكبر ناقص الأصغر')],
            [t('variance (sample)', 'تباين العينة'), "<math><mrow><msup><mi>s</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>=</mo><mfrac><mrow><mo movablelimits=\"false\" lspace=\"0em\" rspace=\"0em\">∑</mo><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo>−</mo><mover><mi>x</mi><mo stretchy=\"false\" class=\"chr-sml wbk-sml-acc\" style=\"math-depth:0;\">‾</mo></mover><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>2</mn></msup></mrow><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></mfrac></mrow></math>"], [t('standard deviation', 'الانحراف المعياري'), "<math><mrow><mi>s</mi><mo>=</mo><msqrt><msup><mi>s</mi><mn class=\"tml-sml-pad\">2</mn></msup></msqrt></mrow></math>"],
            [t('second skewness coefficient', 'معامل الـ skewness التاني'), "<math><mfrac><mrow><mn>3</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mtext>mean</mtext><mrow><mspace width=\"0.222em\"></mspace><mo>−</mo><mspace width=\"0.222em\"></mspace></mrow><mtext>median</mtext><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow><mi>s</mi></mfrac></math>"]]} />
          ${watch('Whole population? Divide by <b>N</b>, not n − 1. The papers say "sample", so they mean n − 1.', 'لو مجتمع كامل اقسم على <b>N</b> مش <bdi dir="ltr">n − 1</bdi>. الامتحانات بتقول sample، يبقى المقصود <bdi dir="ltr">n − 1</bdi>.')}`),

        page(html`
          <${H2}>${t('Formula sheet: the normal table', 'ورقة القوانين: جدول الـ normal')}</${H2}>
          ${p('A is the table area <b>from 0 to z</b>. Read it for the positive z.', 'الـ A هي مساحة الجدول <b>من 0 لـ z</b>. واقراها للـ z الموجبة.')}
          <${Bell} lo=${0} hi=${1.2} marks=${[[0, '0', 1], [1.2, 'z']]} h=${70} />
          <${TB} head=${true} cols="1.5fr 1fr" rows=${[[t('wanted area', 'المساحة المطلوبة'), t('answer', 'الإجابة')],
            [t('a tail: ', 'طرف: ') + "<math><mrow><mi>Z</mi><mo>&gt;</mo><mi>a</mi></mrow></math>" + t(' or ', ' أو ') + "<math><mrow><mi>Z</mi><mo>&lt;</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mi>a</mi></mrow></math>", "<math><mrow><mn>0.5</mn><mo>−</mo><mi>A</mi></mrow></math>"],
            [t('more than half: ', 'أكتر من النص: ') + "<math><mrow><mi>Z</mi><mo>&lt;</mo><mi>a</mi></mrow></math>" + t(' or ', ' أو ') + "<math><mrow><mi>Z</mi><mo>&gt;</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mi>a</mi></mrow></math>", "<math><mrow><mn>0.5</mn><mo>+</mo><mi>A</mi></mrow></math>"],
            [t('between, two sides of 0', 'بين رقمين على ناحيتين'), "<math><mrow><msub><mi>A</mi><mn>1</mn></msub><mo>+</mo><msub><mi>A</mi><mn>2</mn></msub></mrow></math>"],
            [t('between, same side', 'بين رقمين على ناحية واحدة'), t('big − small', 'الكبيرة ناقص الصغيرة')]]} />
          ${ex(t('Back from z to x', 'الرجوع من z لـ x'), ["<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>x</mi><mo>=</mo><mi>μ</mi><mo>+</mo><mi>z</mi><mi>σ</mi></mrow></math>"])}`),

        page(html`
          <${H2}>${t('Formula sheet: samples and tests', 'ورقة القوانين: العينات والاختبارات')}</${H2}>
          ${ex(t('Confidence interval, large sample or σ known', 'فترة الثقة: عينة كبيرة أو σ معروفة'), ["<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mover><mi>x</mi><mo stretchy=\"false\" class=\"chr-sml wbk-sml-acc\" style=\"math-depth:0;\">‾</mo></mover><mo>±</mo><mi>z</mi><mfrac><mi>σ</mi><msqrt><mi>n</mi></msqrt></mfrac></mrow></math>", t('No σ? Use s.', 'مفيش σ؟ حط s.')], true)}
          ${ex(t('Test statistics', 'قوانين الاختبار'), ["<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>z</mi><mo>=</mo><mfrac><mrow><mover><mi>x</mi><mo stretchy=\"false\" class=\"chr-sml wbk-sml-acc\" style=\"math-depth:0;\">‾</mo></mover><mo>−</mo><mi>μ</mi></mrow><mrow><mi>σ</mi><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></mfrac><mspace width=\"2em\"></mspace><mi>t</mi><mo>=</mo><mfrac><mrow><mover><mi>x</mi><mo stretchy=\"false\" class=\"chr-sml wbk-sml-acc\" style=\"math-depth:0;\">‾</mo></mover><mo>−</mo><mi>μ</mi></mrow><mrow><mi>s</mi><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></mfrac></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>z</mi><mo>=</mo><mfrac><mrow><mover><mi>p</mi><mo stretchy=\"false\" class=\"chr-med wbk-med-acc\" style=\"math-depth:0;\">ˆ</mo></mover><mo>−</mo><mi>p</mi></mrow><msqrt><mrow><mi>p</mi><mi>q</mi><mi>/</mi><mi>n</mi></mrow></msqrt></mfrac></mrow></math>", t('For t: df = n − 1. For the percentage, p is the one in ', 'مع t: الـ df هي ' + L + 'n − 1' + E + '. ومع النسبة، الـ p هي اللي في ') + "<math><msub><mi>H</mi><mn>0</mn></msub></math>" + '.'], true)}
          <${TB} head=${true} cols="1.2fr 1fr 1fr" rows=${[[t('critical z', 'الـ z الحرجة'), t('one tail', 'طرف واحد'), t('two tails', 'طرفين')], ['α = 0.05', '1.645', '1.96'], ['α = 0.02', '2.05', '2.33'], ['α = 0.01', '2.33', '2.58']]} />`),

        page(html`
          <${H2}>${t('Formula sheet: ANOVA', 'ورقة القوانين: ANOVA')}</${H2}>
          <${TB} head=${true} cols=".95fr .85fr .75fr 1.15fr .9fr" rows=${[['', 'SS', 'df', 'MS', 'F'], [t('Between', 'Between'), 'SSB', 'k − 1', 'SSB ÷ df', 'MSB ÷ MSW'], [t('Within', 'Within'), 'SSW', 'n − k', 'SSW ÷ df', ''], [t('Total', 'Total'), 'SST', 'n − 1', '', '']]} />
          ${p('Two columns <b>add up</b>: SS and df. MS and F never do.', 'فيه عمودين <b>بيتجمعوا</b>: الـ SS والـ df. لكن الـ MS والـ F لأ.')}
          ${ex(t('From raw data only', 'لو معاك البيانات نفسها بس'), ["<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>S</mi><mi>S</mi><mi>B</mi><mo>=</mo><mo movablelimits=\"false\">∑</mo><mfrac><msubsup><mi>T</mi><mi>i</mi><mn class=\"tml-med-pad\">2</mn></msubsup><msub><mi>n</mi><mi>i</mi></msub></mfrac><mo>−</mo><mfrac><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mo movablelimits=\"false\">∑</mo><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>2</mn></msup><mi>n</mi></mfrac></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>S</mi><mi>S</mi><mi>W</mi><mo>=</mo><mo movablelimits=\"false\">∑</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>−</mo><mo movablelimits=\"false\">∑</mo><mfrac><msubsup><mi>T</mi><mi>i</mi><mn class=\"tml-med-pad\">2</mn></msubsup><msub><mi>n</mi><mi>i</mi></msub></mfrac></mrow></math>"])}
          ${watch('k is the number of <b>treatments</b> (groups), n is <b>all</b> the values. Table df 2 means k = 3; total df 35 means n = 36.', 'الـ k عدد <b>المجموعات</b>، والـ n عدد <b>كل</b> القيم. لو الـ df فوق 2 يبقى المجموعات 3، ولو الـ df الكلية 35 يبقى القيم 36.')}`),
        /* ── the course, lecture by lecture ── */
        page(html`
          ${know(1)}
          ${kn([
            '<b>Descriptive</b>: organize, summarize, present. <b>Inferential</b>: say something about a population from a sample.',
            '<b>Population</b>: all items of interest; it has a <b>parameter</b>. <b>Sample</b>: a portion of it; it has a <b>statistic</b>.',
            '<b>Element or member</b>: one specific subject or object.',
            '<b>Discrete</b>: countable, with gaps. <b>Continuous</b>: any value in a range.',
            '<b>Levels</b>: nominal, ordinal, interval (no true zero), ratio (true zero).',
            '<b>Frequency distribution</b>: classes and the number of observations in each.',
            'Class width = (largest − smallest) ÷ classes. iPods: (29 − 5) ÷ 5 = 4.8, so 5.'
          ], [
            '<b>الوصفي (descriptive)</b>: ترتيب وتلخيص وعرض. <b>الاستنتاجي (inferential)</b>: حكم على المجتمع من عينة.',
            '<b>المجتمع (population)</b>: كل العناصر، ومقياسه <b>parameter</b>. <b>العينة (sample)</b>: جزء منه، ومقياسها <b>statistic</b>.',
            '<b>الـ element أو member</b>: فرد أو شيء واحد محدد.',
            '<b>الـ discrete</b>: بيتعد وفيه فجوات. <b>الـ continuous</b>: أي قيمة في مدى.',
            '<b>المستويات</b>: nominal ثم ordinal ثم interval (مفيش صفر حقيقي) ثم ratio (فيه صفر حقيقي).',
            '<b>الـ frequency distribution</b>: فئات وعدد القيم في كل فئة.',
            'عرض الفئة = (الأكبر ناقص الأصغر) على عدد الفئات. مثال iPods: <bdi dir="ltr">(29 − 5) ÷ 5 = 4.8</bdi> يعني 5.'
          ])}
          <${Hand}>${t('the finals asked a stem and leaf plot and "element"', 'الفاينالات سألت في stem and leaf وتعريف element')}</${Hand}>`, sec(1)),
        page(html`<${Fig} name="st-stem-leaf" head=${t('Cut every number into a stem and a leaf', 'قسّم كل رقم: stem و leaf')} />`),

        page(html`
          ${know(2)}
          ${kn([
            '<b>Sample space</b> S: the collection of all outcomes. <b>Simple</b> event: one outcome. <b>Compound</b>: more than one.',
            "<math><mrow><mn>0</mn><mo>≤</mo><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>E</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>≤</mo><mn>1</mn></mrow></math>" + '; impossible 0, sure 1; all outcomes add to 1.',
            '<b>Mutually exclusive</b>: no common outcome, ' + "<math><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>A</mi><mo>∩</mo><mi>B</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>0</mn></mrow></math>" + '.',
            'Cards: 52 = 4 suits of 13; 12 face cards (3 are hearts); 4 aces; 26 red.',
            'Heart or face card: ' + "<math><mrow><mfrac><mrow><mn>13</mn><mo>+</mo><mn>12</mn><mo>−</mo><mn>3</mn></mrow><mn>52</mn></mfrac><mo>=</mo><mfrac><mn>22</mn><mn>52</mn></mfrac></mrow></math>" + '. King or queen: ' + "<math><mfrac><mn>8</mn><mn>52</mn></mfrac></math>" + '.',
            'At least one head in three tosses: ' + "<math><mrow><mn>1</mn><mo>−</mo><mfrac><mn>1</mn><mn>8</mn></mfrac><mo>=</mo><mfrac><mn>7</mn><mn>8</mn></mfrac></mrow></math>" + '.'
          ], [
            '<b>الـ sample space</b> هي كل النواتج. <b>الحدث الـ simple</b>: ناتج واحد. <b>الـ compound</b>: أكتر من واحد.',
            'الاحتمال ' + "<math><mrow><mn>0</mn><mo>≤</mo><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>E</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>≤</mo><mn>1</mn></mrow></math>" + '، والمستحيل 0، والمؤكد 1، ومجموع النواتج 1.',
            '<b>الـ mutually exclusive</b>: مفيش ناتج مشترك، ' + "<math><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>A</mi><mo>∩</mo><mi>B</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>0</mn></mrow></math>" + '.',
            'الكوتشينة 52: أربع أشكال، كل شكل 13. فيها 12 صورة (3 منهم hearts)، و 4 aces، و 26 أحمر.',
            'سؤال heart or face card: ' + "<math><mrow><mfrac><mrow><mn>13</mn><mo>+</mo><mn>12</mn><mo>−</mo><mn>3</mn></mrow><mn>52</mn></mfrac><mo>=</mo><mfrac><mn>22</mn><mn>52</mn></mfrac></mrow></math>" + '. و king or queen: ' + "<math><mfrac><mn>8</mn><mn>52</mn></mfrac></math>" + '.',
            'واحدة head على الأقل في 3 رميات: ' + "<math><mrow><mn>1</mn><mo>−</mo><mfrac><mn>1</mn><mn>8</mn></mfrac><mo>=</mo><mfrac><mn>7</mn><mn>8</mn></mfrac></mrow></math>" + '.'
          ])}
          ${watch('Heart or face card printed as <b>0.4807</b> is 25/52: the 3 common cards were counted twice.', 'لو لقيت heart or face card بـ <b>0.4807</b> دي 25/52: التلات كروت المشتركين اتعدوا مرتين.')}`, sec(2)),
        page(html`<${Fig} name="st-dice-grid" head=${t('Two dice: count in the 36 pairs', 'زهرين: عد في الـ 36 زوج')} />`),
        page(html`${exam(rq('r-l2', [2, /getheart|gettingheartorafacecard.*0\.4807/], [2, /^Ifthreeunbiased/], [2, /^Theprobabilityofanevent/]))}`),

        page(html`
          ${know(3)}
          ${kn([
            "<math><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>B</mi><mi>|</mi><mi>A</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mfrac><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>A</mi><mo>∩</mo><mi>B</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>A</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></mfrac></mrow></math>" + ': what comes after the bar goes to the bottom.',
            'In a table: cell ÷ total of the <b>given</b> row or column.',
            "<math><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>A</mi><mi>|</mi><mi>B</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>" + ' and ' + "<math><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>B</mi><mi>|</mi><mi>A</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>" + ' are different questions.',
            '<b>Independent</b>: one does not affect the other; ' + "<math><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>A</mi><mo>∩</mo><mi>B</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>A</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>B</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>" + '.',
            'Two items, 0.1 defective: both good 0.81, both bad 0.01, at least one good 0.99.',
            '<b>Bayes</b>: P(cause) × P(result | cause) for each cause, add, divide.',
            'The most likely cause = the <b>largest product</b>, not the largest P(cause).'
          ], [
            'الـ ' + "<math><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>B</mi><mi>|</mi><mi>A</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mfrac><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>A</mi><mo>∩</mo><mi>B</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>A</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></mfrac></mrow></math>" + ': اللي بعد الشرطة ينزل تحت.',
            'في الجدول: الخانة على مجموع الصف أو العمود <b>المعطى</b>.',
            'الـ ' + "<math><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>A</mi><mi>|</mi><mi>B</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>" + ' والـ ' + "<math><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>B</mi><mi>|</mi><mi>A</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>" + ' سؤالين مختلفين.',
            '<b>مستقلين (independent)</b>: واحد مابيأثرش في التاني، و ' + "<math><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>A</mi><mo>∩</mo><mi>B</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>A</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>B</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>" + '.',
            'قطعتين والتالف 0.1: الاتنين سلام 0.81، والاتنين تالفين 0.01، وواحدة سليمة على الأقل 0.99.',
            '<b>نظرية Bayes</b>: احتمال السبب في احتمال النتيجة منه، لكل سبب، واجمع واقسم.',
            'أقرب سبب هو <b>أكبر حاصل ضرب</b>، مش أكبر نسبة للسبب.'
          ])}`, sec(3)),
        page(html`<${Fig} name="st-tree" head=${t('Bayes is one branch over all the branches', 'الـ Bayes هي فرع على كل الفروع')} />`),
        page(html`${exam(rq('r-l3', [3, /^BoxA.*Ifadime/]))}
          <${Hand}>${t('one box gives the coin for sure, the other half the time', 'فيه صندوق بيديك الـ dime أكيد، والتاني نص المرات')}</${Hand}>`),

        page(html`
          ${know(4)}
          ${kn([
            '<b>Random variable</b>: a function that gives a real number to each element of the sample space.',
            '<b>Discrete</b>: countable values. The <b>probability distribution</b> lists all values with their probabilities.',
            'Two conditions: ' + "<math><mrow><mn>0</mn><mo>≤</mo><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>≤</mo><mn>1</mn></mrow></math>" + ' and ' + "<math><mrow><mo movablelimits=\"false\">∑</mo><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>1</mn></mrow></math>" + '. The second finds k or C.',
            "<math><mrow><mi>k</mi><mo>+</mo><mn>2</mn><mi>k</mi><mo>+</mo><mn>3</mn><mi>k</mi><mo>=</mo><mn>1</mn></mrow></math>" + ' gives ' + "<math><mrow><mi>k</mi><mo>=</mo><mfrac><mn>1</mn><mn>6</mn></mfrac></mrow></math>" + '. ' + "<math><mrow><mi>c</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mn>4</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>" + ' for 0 to 3 gives ' + "<math><mrow><mi>c</mi><mo>=</mo><mfrac><mn>1</mn><mn>30</mn></mfrac></mrow></math>" + '.',
            'Mean ' + "<math><mrow><mi>μ</mi><mo>=</mo><mo movablelimits=\"false\">∑</mo><mi>x</mi><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>" + ': the center. Do <b>not</b> divide by the number of values.',
            'Variance ' + "<math><mrow><mo movablelimits=\"false\">∑</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>−</mo><msup><mi>μ</mi><mn>2</mn></msup></mrow></math>" + '; σ is its root, and σ measures the <b>spread</b>.'
          ], [
            '<b>المتغير العشوائي</b>: دالة بتدي رقم حقيقي لكل عنصر في الـ sample space.',
            '<b>الـ discrete</b>: قيم بتتعد. و<b>الـ probability distribution</b> بيكتب كل القيم واحتمالاتها.',
            'شرطين: ' + "<math><mrow><mn>0</mn><mo>≤</mo><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>≤</mo><mn>1</mn></mrow></math>" + ' و ' + "<math><mrow><mo movablelimits=\"false\">∑</mo><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>1</mn></mrow></math>" + '. والتاني هو اللي بيجيب k أو C.',
            'مثال ' + "<math><mrow><mi>k</mi><mo>+</mo><mn>2</mn><mi>k</mi><mo>+</mo><mn>3</mn><mi>k</mi><mo>=</mo><mn>1</mn></mrow></math>" + ' يبقى ' + "<math><mrow><mi>k</mi><mo>=</mo><mfrac><mn>1</mn><mn>6</mn></mfrac></mrow></math>" + '. و ' + "<math><mrow><mi>c</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mn>4</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>" + ' من 0 لـ 3 يبقى ' + "<math><mrow><mi>c</mi><mo>=</mo><mfrac><mn>1</mn><mn>30</mn></mfrac></mrow></math>" + '.',
            'المتوسط ' + "<math><mrow><mi>μ</mi><mo>=</mo><mo movablelimits=\"false\">∑</mo><mi>x</mi><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>" + ' هو المركز. و<b>ماتقسمش</b> على عدد القيم.',
            'التباين ' + "<math><mrow><mo movablelimits=\"false\">∑</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>−</mo><msup><mi>μ</mi><mn>2</mn></msup></mrow></math>" + '، والـ σ جذره، وهي اللي بتقيس <b>التشتت</b>.'
          ])}
          ${watch('Summer 2022/23: "The variance is 1.29". 1.29 is ' + "<math><msqrt><mn>1.66</mn></msqrt></math>" + ', the standard deviation. <b>False</b>.', 'الصيفي 2022/23: "The variance is 1.29". الرقم ده ' + "<math><msqrt><mn>1.66</mn></msqrt></math>" + ' يعني الانحراف المعياري. <b>غلط</b>.')}`, sec(4)),
        page(html`
          <${H2}>${t('Magazine sales, Summer 2022/23', 'مبيعات المجلة، الصيفي 2022/23')}</${H2}>
          <${Cells} id="c-mag" cols="1.1fr repeat(6, 1fr) 1fr" rows=${[['x', '15', '16', '17', '18', '19', '20', 'Σ'], ['P', '.05', '.10', '.25', '.30', '.20', '.10', ['1', 'The probabilities add to 1: the table is valid.', 'الاحتمالات مجموعها 1: الجدول سليم.']],
            ['xP', ['.75', '15 × 0.05', 'اضرب <bdi dir="ltr">15 × 0.05</bdi>'], ['1.6', '16 × 0.10', 'اضرب <bdi dir="ltr">16 × 0.10</bdi>'], ['4.25', '17 × 0.25', 'اضرب <bdi dir="ltr">17 × 0.25</bdi>'], ['5.4', '18 × 0.30', 'اضرب <bdi dir="ltr">18 × 0.30</bdi>'], ['3.8', '19 × 0.20', 'اضرب <bdi dir="ltr">19 × 0.20</bdi>'], ['2', '20 × 0.10', 'اضرب <bdi dir="ltr">20 × 0.10</bdi>'], ['17.8', 'The mean is 17.8. The paper says 18.70: False.', 'المتوسط 17.8. والورقة كاتبة 18.70: يبقى غلط.']]]} />
          ${ex(t('Then the variance', 'وبعدها التباين'), ["<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mo movablelimits=\"false\">∑</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>318.5</mn></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msup><mi>σ</mi><mn>2</mn></msup><mo>=</mo><mn>318.5</mn><mo>−</mo><msup><mn>17.8</mn><mn>2</mn></msup><mo>=</mo><mn>1.66</mn></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>σ</mi><mo>=</mo><msqrt><mn>1.66</mn></msqrt><mo>=</mo><mn>1.29</mn></mrow></math>"], true)}
          ${p('Same table: ' + "<math><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>15</mn><mo>&lt;</mo><mi>x</mi><mo>&lt;</mo><mn>20</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>0.85</mn></mrow></math>" + ' because both ends are out, and ' + "<math><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo>&gt;</mo><mn>17</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>0.60</mn></mrow></math>" + '.', 'نفس الجدول: ' + "<math><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>15</mn><mo>&lt;</mo><mi>x</mi><mo>&lt;</mo><mn>20</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>0.85</mn></mrow></math>" + ' عشان الطرفين مش محسوبين، و ' + "<math><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo>&gt;</mo><mn>17</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>0.60</mn></mrow></math>" + '.')}`),

        page(html`
          ${know(5)}
          ${kn([
            '<b>Binomial</b>: n identical, independent trials, success or failure, the same p.',
            'Mean ' + "<math><mrow><mi>n</mi><mi>p</mi></mrow></math>" + ', variance ' + "<math><mrow><mi>n</mi><mi>p</mi><mi>q</mi></mrow></math>" + ', ' + "<math><mrow><mi>σ</mi><mo>=</mo><msqrt><mrow><mi>n</mi><mi>p</mi><mi>q</mi></mrow></msqrt></mrow></math>" + '.',
            'At least one: ' + "<math><mrow><mn>1</mn><mo>−</mo><msup><mi>q</mi><mi class=\"tml-med-pad\">n</mi></msup></mrow></math>" + '. At most one: ' + "<math><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>+</mo><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>" + '.',
            'A percentage of the sample is a count: 20% of 5 is x = 1.',
            '<b>Poisson</b>: occurrences in a time or space, random and independent. One parameter, μ.',
            'Variance of a Poisson = its mean, μ.',
            'New interval: 6 per hour is 1 per 10 minutes and 0.5 per 5 minutes.'
          ], [
            '<b>الـ binomial</b>: عدد n محاولات متشابهة ومستقلة، نجاح أو فشل، ونفس الـ p.',
            'المتوسط ' + "<math><mrow><mi>n</mi><mi>p</mi></mrow></math>" + '، والتباين ' + "<math><mrow><mi>n</mi><mi>p</mi><mi>q</mi></mrow></math>" + '، و ' + "<math><mrow><mi>σ</mi><mo>=</mo><msqrt><mrow><mi>n</mi><mi>p</mi><mi>q</mi></mrow></msqrt></mrow></math>" + '.',
            'واحد على الأقل: ' + "<math><mrow><mn>1</mn><mo>−</mo><msup><mi>q</mi><mi class=\"tml-med-pad\">n</mi></msup></mrow></math>" + '. واحد على الأكثر: ' + "<math><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>+</mo><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>" + '.',
            'النسبة من العينة عدد: يعني <bdi dir="ltr">20%</bdi> من 5 هي <bdi dir="ltr">x = 1</bdi>.',
            '<b>الـ Poisson</b>: عدد مرات في وقت أو مكان، عشوائية ومستقلة. وليه parameter واحد: μ.',
            'تباين الـ Poisson = متوسطه μ.',
            'فترة جديدة: 6 في الساعة يعني 1 في 10 دقايق و 0.5 في 5 دقايق.'
          ])}
          ${watch('15 questions, 5 choices each: ' + "<math><mrow><mi>n</mi><mi>p</mi><mi>q</mi><mo>=</mo><mn>2.4</mn></mrow></math>" + ' is the <b>variance</b>. "The standard deviation is 2.4" (2024/25) is False: 1.55.', 'مسألة 15 سؤال بـ 5 اختيارات: ' + "<math><mrow><mi>n</mi><mi>p</mi><mi>q</mi><mo>=</mo><mn>2.4</mn></mrow></math>" + ' ده <b>التباين</b>. فجملة "standard deviation is 2.4" في 2024/25 غلط: هو 1.55.')}`, sec(5)),
        page(html`
          <${H2}>${t('See the bars of two finals', 'شوف أعمدة فاينالين')}</${H2}>
          ${p('First tab: 5 accounts, 30% overdue (BS110). The others: 6 people per hour, then 10 and 5 minutes (Summer).', 'أول تاب: 5 حسابات و <bdi dir="ltr">30%</bdi> متأخرين (BS110). والباقي: 6 أشخاص في الساعة، وبعدها 10 و 5 دقايق (الصيفي).')}
          <${Pmf} />
          ${ex(t('Read the traps on the bars', 'شوف الفخاخ على الأعمدة'), A ? [
            'في 10 دقايق <bdi dir="ltr">P(0) = 0.3679</bdi> مش 0.0024: الورقة نسيت تغيّر المتوسط.', 'في 5 دقايق 0.6065 هي <bdi dir="ltr">P(0)</bdi>، والمطلوب كان <bdi dir="ltr">P(1) = 0.3033</bdi>.'
          ] : ['10 minutes: P(0) = 0.3679, not 0.0024. The paper forgot to change μ.', '5 minutes: 0.6065 is P(0); the question asked P(1) = 0.3033.'], true)}`),
        page(html`${exam(rq('r-l5', [5, /exactlythreecalls/], [5, /ofaPoissondistribution,thenthevariance|meanofaPoisson/]))}`),
        page(html`
          ${know(6)}
          ${kn([
            '<b>Mean</b>: sum ÷ number. No ordering needed. Outliers move it.',
            '<b>Median</b>: <b>order first</b>. Even n: average of the two middle values.',
            '<b>Mode</b>: the most frequent. Nothing repeated: no mode.',
            '<b>Range</b>: largest − smallest. (Not "quartile".)',
            'Sample variance divides by <b>n − 1</b>; s is its root.',
            '<b>Skewness</b>: mean > median is positive, tail on the <b>right</b>.',
            'Second coefficient: ' + "<math><mfrac><mrow><mn>3</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mtext>mean</mtext><mrow><mspace width=\"0.222em\"></mspace><mo>−</mo><mspace width=\"0.222em\"></mspace></mrow><mtext>median</mtext><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow><mi>s</mi></mfrac></math>" + '.'
          ], [
            '<b>المتوسط (mean)</b>: المجموع على العدد. مش محتاج ترتيب، والقيم المتطرفة بتحركه.',
            '<b>الـ median</b>: <b>رتّب الأول</b>. ولو العدد زوجي خد متوسط الاتنين اللي في النص.',
            '<b>الـ mode</b>: الأكتر تكرارًا. ولو مفيش تكرار يبقى مفيش mode.',
            '<b>المدى (range)</b>: الأكبر ناقص الأصغر، ومش اسمه quartile.',
            'تباين العينة بيتقسم على <b><bdi dir="ltr">n − 1</bdi></b>، والـ s جذره.',
            '<b>الـ skewness</b>: لو mean أكبر من median تبقى موجبة، والذيل على <b>اليمين</b>.',
            'المعامل التاني: ' + "<math><mfrac><mrow><mn>3</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mtext>mean</mtext><mrow><mspace width=\"0.222em\"></mspace><mo>−</mo><mspace width=\"0.222em\"></mspace></mrow><mtext>median</mtext><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow><mi>s</mi></mfrac></math>" + '.'
          ])}`, sec(6)),
        page(html`
          <${H2}>${t('One list, five questions', 'أرقام واحدة وخمس أسئلة')}</${H2}>
          ${p('Final 2023/24: 82, 95, 67, 92. Mean 336 ÷ 4 = 84.', 'فاينل 2023/24. المتوسط <bdi dir="ltr">336 ÷ 4 = 84</bdi>.')}
          <${Cells} id="c-four" cols="1fr 1fr 1fr 1fr 1fr 1.1fr" rows=${[['x', '82', '95', '67', '92', 'Σ'],
            ['x − 84', ['−2', '82 − 84', 'اطرح <bdi dir="ltr">82 − 84</bdi>'], ['11', '95 − 84', 'اطرح <bdi dir="ltr">95 − 84</bdi>'], ['−17', '67 − 84', 'اطرح <bdi dir="ltr">67 − 84</bdi>'], ['8', '92 − 84', 'اطرح <bdi dir="ltr">92 − 84</bdi>'], ['0', 'The deviations always add to 0. A good check.', 'الفروق مجموعها دايمًا صفر. مراجعة كويسة.']],
            ['square', ['4', 'The square of −2.', 'مربع <bdi dir="ltr">−2</bdi>'], ['121', 'The square of 11.', 'مربع 11'], ['289', 'The square of −17.', 'مربع <bdi dir="ltr">−17</bdi>'], ['64', 'The square of 8.', 'مربع 8'], ['478', 'The sum of the squares.', 'مجموع المربعات']]]} />
          ${ex(t('Then', 'وبعدين'), ["<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msup><mi>s</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>=</mo><mfrac><mn>478</mn><mn>3</mn></mfrac><mo>=</mo><mn>159.33</mn><mo separator=\"true\">,</mo><mspace width=\"1em\"></mspace><mi>s</mi><mo>=</mo><mn>12.62</mn></mrow></math>", t('Ordered: 67, 82, 92, 95. Median ', 'بالترتيب: <bdi dir="ltr">67, 82, 92, 95</bdi>. والـ median ') + "<math><mrow><mfrac><mrow><mn>82</mn><mo>+</mo><mn>92</mn></mrow><mn>2</mn></mfrac><mo>=</mo><mn>87</mn></mrow></math>" + '.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>S</mi><mi>K</mi><mo>=</mo><mfrac><mrow><mn>3</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>84</mn><mo>−</mo><mn>87</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow><mn>12.62</mn></mfrac><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>0.713</mn></mrow></math>"], true)}`),
        page(html`${exam(rq('r-l6', [6, /18,25,42.*themedian/], [6, /12,20,21,23,25/], [6, /standarddeviationisequalto170/]))}`),

        page(html`
          ${know(7)}
          ${kn([
            'Bell shaped, symmetrical around μ, from −∞ to ∞, total area <b>1</b>, half <b>0.5</b>.',
            'Mean = median = mode. Two parameters: μ and σ.',
            '<b>Standard normal</b>: mean <b>0</b>, σ = 1, variance 1.',
            'z tells how many σ the value is from the mean.',
            'The table gives the area from 0 to z. A negative z reads the same area.',
            '"How many students?" Multiply the probability by the total.'
          ], [
            'شكله جرس، ومتماثل حوالين μ، من <bdi dir="ltr">−∞</bdi> لـ ∞، ومساحته كلها <b>1</b> وكل نص <b>0.5</b>.',
            'المتوسط والـ median والـ mode متساويين. وليه اتنين parameters: μ و σ.',
            '<b>الـ standard normal</b>: متوسطه <b>0</b>، والـ σ بـ 1، والتباين 1.',
            'الـ z بتقول القيمة بعيدة كام σ عن المتوسط.',
            'الجدول بيدي المساحة من 0 لـ z. والـ z السالبة ليها نفس المساحة.',
            'سؤال "How many students?": اضرب الاحتمال في العدد الكلي.'
          ])}
          ${watch('Never leave the table number as the answer before you ask: is it a tail, or more than half?', 'ماتسيبش رقم الجدول هو الإجابة قبل ما تسأل: ده طرف ولا أكتر من النص؟')}`, sec(7)),
        page(html`<${Fig} name="st-six-cases" head=${t('Six cases, one table', 'ست حالات وجدول واحد')} />`),

        page(html`
          ${know(8)}
          ${kn([
            '<b>Sample survey</b>: collecting information from a portion. <b>Simple random sample</b>: every member has the same chance.',
            '<b>Sampling distribution</b>: the probability distribution of a sample statistic.',
            'Mean of all the sample means = the population mean.',
            '<b>Central limit theorem</b>: for a large n the sample mean is about normal, whatever the population.',
            '<b>Point estimate</b> of μ: ' + "<math><mover><mi>x</mi><mo stretchy=\"false\" class=\"chr-sml wbk-sml-acc\" style=\"math-depth:0;\">‾</mo></mover></math>" + '. <b>Interval</b>: ' + "<math><mrow><mover><mi>x</mi><mo stretchy=\"false\" class=\"chr-sml wbk-sml-acc\" style=\"math-depth:0;\">‾</mo></mover><mo>±</mo><mi>z</mi><mfrac><mi>σ</mi><msqrt><mi>n</mi></msqrt></mfrac></mrow></math>" + '.',
            'Larger n: narrower. Higher confidence: wider.',
            'The <b>middle</b> of the interval must be ' + "<math><mover><mi>x</mi><mo stretchy=\"false\" class=\"chr-sml wbk-sml-acc\" style=\"math-depth:0;\">‾</mo></mover></math>" + '.'
          ], [
            '<b>الـ sample survey</b>: جمع معلومات من جزء. <b>الـ simple random sample</b>: كل فرد ليه نفس الفرصة.',
            '<b>الـ sampling distribution</b>: توزيع احتمالات لمقياس عينة.',
            'متوسط كل متوسطات العينات = متوسط المجتمع.',
            '<b>الـ central limit theorem</b>: مع n كبيرة متوسط العينة تقريبًا normal مهما كان شكل المجتمع.',
            '<b>الـ point estimate</b> للـ μ هو ' + "<math><mover><mi>x</mi><mo stretchy=\"false\" class=\"chr-sml wbk-sml-acc\" style=\"math-depth:0;\">‾</mo></mover></math>" + '. و<b>الفترة</b>: ' + "<math><mrow><mover><mi>x</mi><mo stretchy=\"false\" class=\"chr-sml wbk-sml-acc\" style=\"math-depth:0;\">‾</mo></mover><mo>±</mo><mi>z</mi><mfrac><mi>σ</mi><msqrt><mi>n</mi></msqrt></mfrac></mrow></math>" + '.',
            'عينة أكبر: فترة أضيق. ثقة أعلى: فترة أوسع.',
            '<b>نص</b> الفترة لازم يطلع ' + "<math><mover><mi>x</mi><mo stretchy=\"false\" class=\"chr-sml wbk-sml-acc\" style=\"math-depth:0;\">‾</mo></mover></math>" + '.'
          ])}
          <${Hand}>${t('check the middle and you catch misprints in 5 seconds', 'راجع النص وهتمسك الغلط في 5 ثواني')}</${Hand}>`, sec(8)),
        page(html`
          <${H2}>${t('One worker or the mean of 16?', 'عامل واحد ولا متوسط 16؟')}</${H2}>
          ${p('BS212 final: learning time is normal, μ = 80 h, σ = 6 h. Within 4 hours of 80?', 'فاينل BS212: وقت التعلم normal والمتوسط 80 ساعة، والـ σ بـ 6. احتمال إنه في حدود 4 ساعات من 80؟')}
          <${OneOrMean} />
          ${watch('n = 16 gives <b>0.9924</b>. The paper wrote 0.4962, one side only: False. (Dashed: one worker.)', 'مع 16 عامل الإجابة <b>0.9924</b>. والورقة كتبت 0.4962 يعني ناحية واحدة: غلط. (المتقطع: عامل واحد.)')}`),
        page(html`${exam(rq('r-l8', [8, /simplerandomsample/], [8, /^Asamplingdistributionis/], [8, /^Thepopulationdistributionisthetechnique/]))}`),

        page(html`
          ${know(9)}
          ${kn([
            "<math><msub><mi>H</mi><mn>0</mn></msub></math>" + ': assumed true until declared false; it holds =, ≥ or ≤. ' + "<math><msub><mi>H</mi><mn>1</mn></msub></math>" + ' holds ≠, > or <.',
            '<b>' + "<math><msub><mi>H</mi><mn>1</mn></msub></math>" + ' defines the type</b>: ≠ two-tailed, < left, > right.',
            '<b>Type I</b>: reject a true ' + "<math><msub><mi>H</mi><mn>0</mn></msub></math>" + ' (probability α, the significance level). <b>Type II</b>: do not reject a false ' + "<math><msub><mi>H</mi><mn>0</mn></msub></math>" + '.',
            '<b>Critical value</b>: from the table. <b>Test statistic</b>: from the sample.',
            'σ known or n > 30: z. Only s and n < 30, normal population: t, df = n − 1.',
            'The t distribution has <b>one</b> parameter, df.'
          ], [
            'الـ ' + "<math><msub><mi>H</mi><mn>0</mn></msub></math>" + ' بنفترضها صح لحد ما تتنفي، وفيها = أو ≥ أو ≤. والـ ' + "<math><msub><mi>H</mi><mn>1</mn></msub></math>" + ' فيها ≠ أو > أو <.',
            '<b>الـ ' + "<math><msub><mi>H</mi><mn>1</mn></msub></math>" + ' بتحدد النوع</b>: لو ≠ يبقى طرفين، و < شمال، و > يمين.',
            '<b>الـ Type I</b>: ترفض ' + "<math><msub><mi>H</mi><mn>0</mn></msub></math>" + ' وهي صح (احتماله α). <b>الـ Type II</b>: ماترفضهاش وهي غلط.',
            '<b>الـ critical value</b> من الجدول، و<b>الـ test statistic</b> من العينة.',
            'لو σ معروفة أو العينة أكبر من 30: z. ولو معاك s بس والعينة أقل من 30 والمجتمع normal: t والـ df هي <bdi dir="ltr">n − 1</bdi>.',
            'توزيع الـ t ليه parameter <b>واحد</b>: الـ df.'
          ])}
          <${Hand}>${t('n = 30 exactly: the lecture says n > 30, the sheet n ≥ 30', 'لو العينة 30 بالظبط: المحاضرة كاتبة أكبر من 30، والشيت أكبر من أو يساوي')}</${Hand}>`, sec(9)),
        page(html`<${Fig} name="st-which-test" head=${t('Three questions choose the test', 'تلات أسئلة بيختاروا الاختبار')} />`),
        page(html`${exam(rq('r-l9', [9, /^Thepointwherethenullhypothesisgetsrejectediscalledcriticalvalue/], [9, /compositehypothesis/], [9, /^Thetdistributionparameters/]))}`),

        page(html`
          ${know(10)}
          ${kn([
            'Tests that the means of <b>three or more</b> populations are equal: ' + "<math><mrow><msub><mi>H</mi><mn>0</mn></msub><mo lspace=\"0.2222em\" rspace=\"0.2222em\">:</mo><msub><mi>μ</mi><mn>1</mn></msub><mo>=</mo><msub><mi>μ</mi><mn>2</mn></msub><mo>=</mo><msub><mi>μ</mi><mn>3</mn></msub></mrow></math>" + '.',
            "<math><msub><mi>H</mi><mn>1</mn></msub></math>" + ': not all the means are equal (the slides write "all means are not equal").',
            '<b>One-way</b>: one factor or variable only.',
            '<b>F</b>: continuous, skewed to the right, never negative, two degrees of freedom.',
            'Always <b>right-tailed</b>: reject if ' + "<math><mrow><msub><mi>F</mi><mrow><mi>c</mi><mi>a</mi><mi>l</mi></mrow></msub><mo>&gt;</mo><msub><mi>F</mi><mrow><mi>t</mi><mi>a</mi><mi>b</mi></mrow></msub></mrow></math>" + '.',
            'Numerator df ' + "<math><mrow><mi>k</mi><mo>−</mo><mn>1</mn></mrow></math>" + ', denominator df ' + "<math><mrow><mi>n</mi><mo>−</mo><mi>k</mi></mrow></math>" + '.'
          ], [
            'بيختبر إن متوسطات <b>تلات مجتمعات أو أكتر</b> متساوية: ' + "<math><mrow><msub><mi>H</mi><mn>0</mn></msub><mo lspace=\"0.2222em\" rspace=\"0.2222em\">:</mo><msub><mi>μ</mi><mn>1</mn></msub><mo>=</mo><msub><mi>μ</mi><mn>2</mn></msub><mo>=</mo><msub><mi>μ</mi><mn>3</mn></msub></mrow></math>" + '.',
            'الـ ' + "<math><msub><mi>H</mi><mn>1</mn></msub></math>" + ': مش كل المتوسطات متساوية (والسلايد كاتبها all means are not equal).',
            '<b>الـ one-way</b>: عامل واحد أو متغير واحد بس.',
            '<b>الـ F</b>: توزيع continuous، ومايل لليمين، وعمره ما يبقى سالب، وليه اتنين df.',
            'دايمًا <b>right-tailed</b>: ارفض لو ' + "<math><mrow><msub><mi>F</mi><mrow><mi>c</mi><mi>a</mi><mi>l</mi></mrow></msub><mo>&gt;</mo><msub><mi>F</mi><mrow><mi>t</mi><mi>a</mi><mi>b</mi></mrow></msub></mrow></math>" + '.',
            'الـ df اللي فوق ' + "<math><mrow><mi>k</mi><mo>−</mo><mn>1</mn></mrow></math>" + '، واللي تحت ' + "<math><mrow><mi>n</mi><mo>−</mo><mi>k</mi></mrow></math>" + '.'
          ])}
          ${watch('False in the papers: F is "discrete", "always symmetric", "always negative".', 'جمل غلط من الامتحانات: الـ F إنه discrete، أو always symmetric، أو always negative.')}`, sec(10)),
        page(html`${exam(rq('r-l10', [10, /^Theone-wayANOVAtestisalwaysrighttailed/], [10, /^TheFdistributionisalwayssymmetric/], [10, /numeratorarek/]))}`),
        /* ── the written problems ── */
        page(html`
          <${H1}>${t('The written problems', 'المسائل المقالي')}</${H1}>
          ${p('Thirteen types. Each one: the recipe, the exam\'s own problems, then new numbers of ours.', 'تلتاشر نوع. لكل نوع: الوصفة، وبعدها مسائل الامتحانات نفسها، وبعدها أرقام جديدة من عندنا.')}
          <${Talk} who="lens">${X('Read the question, close the steps, and write. Then open one step at a time and compare.', 'اقرا المسألة، واكتب الحل على ورقة، وبعدين افتح خطوة خطوة وقارن.')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${X('And if my final number is wrong?', 'ولو الرقم الأخير طلع غلط؟')}</${Talk}>
          <${Talk} who="lens">${X('Write the data, the formula, the substitution and a sentence at the end. Then a slip in the last number is only a slip.', 'اكتب المعطيات والقانون والتعويض وجملة في الآخر. ساعتها الغلطة في آخر رقم تبقى سهو بس.')}</${Talk}>
          <${Hand}>${t('our advice; long stories are shortened here', 'النصيحة من عندنا، والقصص الطويلة مختصرة هنا')}</${Hand}>`, t('The written problems', 'المسائل المقالي')),

        page(html`
          <${H2}>${t('1. The missing number (3 finals)', 'النوع 1: الرقم الناقص (3 فاينالات)')}</${H2}>
          <${Prob} id="p-miss" tabs=${[
            R(['Give the unknown a letter.', 'Write every probability with it. Balls: the <b>total</b> contains the unknown too.', 'Turn the sentence into an equation. No sentence? The sum is 1.', 'Solve, then <b>check</b> with the numbers.'],
              ['سمّي المجهول حرف.', 'اكتب كل احتمال بيه. ومع الكور <b>المجموع</b> كمان فيه المجهول.', 'حوّل الجملة لمعادلة. مفيش جملة؟ المجموع 1.', 'حل، وبعدين <b>راجع</b> بالأرقام.']),
            F('24/25', 'Q3 A', '10 marks', 'A bag contains 8 red balls and some white balls. The probability of drawing a white ball is half of the probability of drawing a red ball. Find the number of white balls.', [
              st('Let w be the white balls. Total ' + "<math><mrow><mn>8</mn><mo>+</mo><mi>w</mi></mrow></math>" + '.', 'خد w عدد الكور البيضا. المجموع ' + "<math><mrow><mn>8</mn><mo>+</mo><mi>w</mi></mrow></math>" + '.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mfrac><mi>w</mi><mrow><mn>8</mn><mo>+</mo><mi>w</mi></mrow></mfrac><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>⋅</mo><mfrac><mn>8</mn><mrow><mn>8</mn><mo>+</mo><mi>w</mi></mrow></mfrac></mrow></math>"),
              st('The totals cancel.', 'المجموع بيختصر.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>w</mi><mo>=</mo><mn>4</mn></mrow></math>"),
              st('Check: 4/12 is half of 8/12.', 'مراجعة: 4/12 نص 8/12.')]),
            F('BS212', 'Q2 C', '10 marks', 'A box has 18 red, 13 blue and 9 yellow balls. Some more red balls are put in. Now P(red) = 1/2. Find P(yellow).', [
              st('x red balls are added: the total grows too.', 'زوّدنا x كورة حمرا: المجموع كمان زاد.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mfrac><mrow><mn>18</mn><mo>+</mo><mi>x</mi></mrow><mrow><mn>40</mn><mo>+</mo><mi>x</mi></mrow></mfrac><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac></mrow></math>"),
              st('Cross-multiply.', 'اضرب طرفين في وسطين.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mn>36</mn><mo>+</mo><mn>2</mn><mi>x</mi><mo>=</mo><mn>40</mn><mo>+</mo><mi>x</mi><mtext> </mtext><mo stretchy=\"false\">⇒</mo><mtext> </mtext><mi>x</mi><mo>=</mo><mn>4</mn></mrow></math>"),
              st('Total now 44, yellow still 9.', 'المجموع بقى 44، والأصفر لسه 9.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mtext>yellow</mtext><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mfrac><mn>9</mn><mn>44</mn></mfrac><mo>=</mo><mn>0.2045</mn></mrow></math>")]),
            F('BS110', 'Q2 C', '10 marks', 'An experiment has four outcomes E1, E2, E3, E4. E1 is four times as likely as each of the three others. Find P(E1).', [
              st('Each of the three others is x, and E1 is 4x.', 'كل واحد من التلاتة x، و E1 بـ 4x.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mn>4</mn><mi>x</mi><mo>+</mo><mi>x</mi><mo>+</mo><mi>x</mi><mo>+</mo><mi>x</mi><mo>=</mo><mn>1</mn></mrow></math>"),
              st('Solve.', 'حل.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>x</mi><mo>=</mo><mfrac><mn>1</mn><mn>7</mn></mfrac><mo separator=\"true\">,</mo><mspace width=\"1em\"></mspace><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msub><mi>E</mi><mn>1</mn></msub><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mfrac><mn>4</mn><mn>7</mn></mfrac><mo>=</mo><mn>0.571</mn></mrow></math>")]),
            V('A box has 15 red balls and some white balls. The probability of a white ball is 1/4. How many white balls?', [
              st('White w, total ' + "<math><mrow><mn>15</mn><mo>+</mo><mi>w</mi></mrow></math>" + '.', 'الأبيض w والمجموع ' + "<math><mrow><mn>15</mn><mo>+</mo><mi>w</mi></mrow></math>" + '.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mfrac><mi>w</mi><mrow><mn>15</mn><mo>+</mo><mi>w</mi></mrow></mfrac><mo>=</mo><mfrac><mn>1</mn><mn>4</mn></mfrac></mrow></math>"),
              st('Solve.', 'حل.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mn>4</mn><mi>w</mi><mo>=</mo><mn>15</mn><mo>+</mo><mi>w</mi><mtext> </mtext><mo stretchy=\"false\">⇒</mo><mtext> </mtext><mi>w</mi><mo>=</mo><mn>5</mn></mrow></math>"),
              st('Check: 5/20 = 1/4.', 'مراجعة: ' + L + '5/20 = 1/4' + E + '.')])]} />`),

        page(html`
          <${H2}>${t('2. The contingency table', 'النوع 2: الـ contingency table')}</${H2}>
          <${Prob} id="p-tab" tabs=${[
            R(['Find the grand total (corner). It may be 100, 150, 205...', 'One event: edge ÷ total.', '"And": inside cell ÷ total.', '"Or": row + column − cell, ÷ total.', '"Given": cell ÷ the total of the given group.', 'Two rows of the same variable: "and" is 0.'],
              ['هات المجموع الكلي من الركن. ممكن يبقى 100 أو 150 أو 205.', 'حدث واحد: رقم الطرف على الكل.', 'كلمة and: الخانة اللي جوه على الكل.', 'كلمة or: الصف + العمود ناقص الخانة، على الكل.', 'كلمة given: الخانة على المجموعة المعطاة.', 'صفين من نفس المتغير: الـ and بصفر.']),
            F('23/24', 'Q2', '12 marks', 'Two stocks. Rows: A. Columns: B.<pre>          Incr. No ch. Decr. Total\nIncrease   20    10     5     35\nNo change  10    25    10     45\nDecrease    5     5    10     20\nTotal      35    40    25    100</pre>P(both unchanged)? P(A increases)? P(B unchanged)? P(A increases | B unchanged)?', [
              st('Both unchanged: the inside cell.', 'الاتنين ثابتين: الخانة اللي جوه.', "<math><mrow><mn>25</mn><mi>/</mi><mn>100</mn><mo>=</mo><mn>0.25</mn></mrow></math>"),
              st('A increases: first row total.', 'السهم A زاد: أول صف.', "<math><mrow><mn>35</mn><mi>/</mi><mn>100</mn><mo>=</mo><mn>0.35</mn></mrow></math>"),
              st('B unchanged: second column total.', 'السهم B ثابت: تاني عمود.', "<math><mrow><mn>40</mn><mi>/</mi><mn>100</mn><mo>=</mo><mn>0.40</mn></mrow></math>"),
              st('Given B unchanged: divide by 40.', 'بشرط B ثابت: على 40 مش 100.', "<math><mrow><mn>10</mn><mi>/</mi><mn>40</mn><mo>=</mo><mn>0.25</mn></mrow></math>")]),
            V('200 students.<pre>          Pass  Fail  Total\nSection A   60    20     80\nSection B   90    30    120\nTotal      150    50    200</pre>Find P(fail), P(A and pass), P(A or fail), P(pass | A).', [
              st('Fail: the column total.', 'الراسبين: مجموع العمود.', "<math><mrow><mn>50</mn><mi>/</mi><mn>200</mn><mo>=</mo><mn>0.25</mn></mrow></math>"),
              st('A and pass: the cell.', 'من A وناجح: الخانة.', "<math><mrow><mn>60</mn><mi>/</mi><mn>200</mn><mo>=</mo><mn>0.30</mn></mrow></math>"),
              st('A or fail: subtract the 20.', 'من A أو راسب: اطرح الـ 20.', "<math><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>80</mn><mo>+</mo><mn>50</mn><mo>−</mo><mn>20</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>/</mi><mn>200</mn><mo>=</mo><mn>0.55</mn></mrow></math>"),
              st('Pass given A. It equals P(pass) = 150/200, so here they are independent.', 'ناجح بشرط A. وطلع زي احتمال النجاح 150/200، يبقى هنا مستقلين.', "<math><mrow><mn>60</mn><mi>/</mi><mn>80</mn><mo>=</mo><mn>0.75</mn></mrow></math>")])]} />`),

        page(html`
          <${H2}>${t('3. Bayes (25 marks in two finals)', 'النوع 3: Bayes (25 درجة في فاينالين)')}</${H2}>
          <${Prob} id="p-bay" tabs=${[
            R(['Name the causes and the result.', 'Write P(cause). Chosen "at random" means equal.', 'Write P(result | cause).', 'Multiply for each cause, then <b>add</b>: this is P(result).', 'Answer = the asked product ÷ the sum.', '"Most likely cause": compare the products.'],
              ['سمّي الأسباب والنتيجة.', 'اكتب احتمال كل سبب. ولو الاختيار at random يبقوا متساويين.', 'اكتب احتمال النتيجة من كل سبب.', 'اضرب لكل سبب وبعدين <b>اجمع</b>: ده احتمال النتيجة.', 'الإجابة = حاصل ضرب المطلوب على المجموع.', 'سؤال most likely cause: قارن حواصل الضرب.']),
            F('23/24', 'Q3', '12 marks', 'Printer problems: hardware 0.01, software 0.06, other 0.03. P(failure) given each: 0.9, 0.2, 0.5. A printer failed. What is the most likely cause?', [
              st('Multiply for each cause.', 'اضرب لكل سبب.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mn>0.01</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.9</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>0.009</mn></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mn>0.06</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.2</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>0.012</mn></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mn>0.03</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.5</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>0.015</mn></mrow></math>"),
              st('Add.', 'اجمع.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>F</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>0.036</mn></mrow></math>"),
              st('Divide: 0.25, 0.333, <b>0.417</b>. The most likely cause is "other".', 'اقسم: 0.25 و 0.333 و <b>0.417</b>. أقرب سبب هو other.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>O</mi><mi>|</mi><mi>F</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mfrac><mn>0.015</mn><mn>0.036</mn></mfrac><mo>=</mo><mn>0.417</mn></mrow></math>")]),
            F('Summer', 'Q2 A', '13 marks', 'U1 has two red balls and one green. U2 has one red and two green. An urn is chosen at random, then two balls are taken: the first is red, the second is green. P(it was U1)?', [
              st('Without replacement, from U1.', 'من غير إرجاع، من U1.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mfrac><mn>2</mn><mn>3</mn></mfrac><mo>×</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>=</mo><mfrac><mn>1</mn><mn>3</mn></mfrac></mrow></math>"),
              st('From U2.', 'من U2.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mfrac><mn>1</mn><mn>3</mn></mfrac><mo>×</mo><mfrac><mn>2</mn><mn>2</mn></mfrac><mo>=</mo><mfrac><mn>1</mn><mn>3</mn></mfrac></mrow></math>"),
              st('Each urn has probability 1/2.', 'كل صندوق احتماله نص.', "<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>U</mi><mn>1</mn><mi>|</mi><mi>A</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mfrac><mrow><mfrac><mn>1</mn><mn>3</mn></mfrac><mo>⋅</mo><mfrac><mn>1</mn><mn>2</mn></mfrac></mrow><mrow><mfrac><mn>1</mn><mn>3</mn></mfrac><mo>⋅</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>+</mo><mfrac><mn>1</mn><mn>3</mn></mfrac><mo>⋅</mo><mfrac><mn>1</mn><mn>2</mn></mfrac></mrow></mfrac></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac></mstyle></math></span>")]),
            V('M1 makes 60% of the parts and 2% of them are defective. M2 makes 40% with 5% defective. A part is defective. P(it came from M2)?', [
              st('Multiply.', 'اضرب.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mn>0.6</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.02</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>0.012</mn></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mn>0.4</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.05</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>0.020</mn></mrow></math>"),
              st('Add and divide. M2 makes fewer parts but is the likely cause.', 'اجمع واقسم. المكنة M2 إنتاجها أقل بس هي السبب الأقرب.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mfrac><mn>0.020</mn><mn>0.032</mn></mfrac><mo>=</mo><mn>0.625</mn></mrow></math>")])]} />`),
        page(html`
          <${H2}>${t('Bayes in the midterm', 'مسألة Bayes في الميدتيرم')}</${H2}>
          ${p('Midterm 2022/23, 5 marks: ' + "<math><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msub><mi>A</mi><mn>1</mn></msub><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>0.2</mn></mrow></math>" + ', ' + "<math><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msub><mi>A</mi><mn>2</mn></msub><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>0.5</mn></mrow></math>" + ', ' + "<math><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>B</mi><mi>|</mi><msub><mi>A</mi><mn>1</mn></msub><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>0.45</mn></mrow></math>" + ', ' + "<math><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>B</mi><mi>|</mi><msub><mi>A</mi><mn>2</mn></msub><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>0.55</mn></mrow></math>" + '. Model A asks for ' + "<math><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msub><mi>A</mi><mn>1</mn></msub><mi>|</mi><mi>B</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>" + ', Model B for ' + "<math><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msub><mi>A</mi><mn>2</mn></msub><mi>|</mi><mi>B</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>" + '.', 'ميدتيرم 2022/23، 5 درجات: ' + "<math><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msub><mi>A</mi><mn>1</mn></msub><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>0.2</mn></mrow></math>" + ' و ' + "<math><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msub><mi>A</mi><mn>2</mn></msub><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>0.5</mn></mrow></math>" + ' و ' + "<math><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>B</mi><mi>|</mi><msub><mi>A</mi><mn>1</mn></msub><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>0.45</mn></mrow></math>" + ' و ' + "<math><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>B</mi><mi>|</mi><msub><mi>A</mi><mn>2</mn></msub><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>0.55</mn></mrow></math>" + '. نموذج A طالب ' + "<math><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msub><mi>A</mi><mn>1</mn></msub><mi>|</mi><mi>B</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>" + ' ونموذج B طالب ' + "<math><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msub><mi>A</mi><mn>2</mn></msub><mi>|</mi><mi>B</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>" + '.')}
          <${Cells} id="c-bay" cols=".8fr .9fr 1fr 1fr 1.1fr" rows=${[['', 'P(A)', 'P(B|A)', '×', '÷ sum'], ['A₁', '0.2', '0.45', ['0.09', '0.2 × 0.45', 'اضرب <bdi dir="ltr">0.2 × 0.45</bdi>'], ['0.2466', '0.09 ÷ 0.365. Model A.', 'اقسم <bdi dir="ltr">0.09 ÷ 0.365</bdi>، ودي إجابة نموذج A.']], ['A₂', '0.5', '0.55', ['0.275', '0.5 × 0.55', 'اضرب <bdi dir="ltr">0.5 × 0.55</bdi>'], ['0.7534', '0.275 ÷ 0.365. Model B.', 'اقسم <bdi dir="ltr">0.275 ÷ 0.365</bdi>، ودي إجابة نموذج B.']], ['Σ', '0.7', '', ['0.365', '0.09 + 0.275 = P(B)', 'اجمع <bdi dir="ltr">0.09 + 0.275</bdi>، وده احتمال B.'], ['1', 'The two answers add to 1: a good check.', 'الإجابتين مجموعهم 1: مراجعة كويسة.']]]} order=${['1-3', '2-3', '3-3', '1-4', '2-4', '3-4']} />
          ${watch('The two causes add to 0.7, not 1 ‡. We solve it as if B can come only from these two; nothing else is possible with this data.', 'السببين مجموعهم 0.7 مش 1 ‡. بنحلها كأن B مابتجيش غير من الاتنين دول، ومفيش حل تاني بالمعطيات دي.')}`),

        page(html`
          <${H2}>${t('4. Test of a mean (22 marks)', 'النوع 4: اختبار متوسط (22 درجة)')}</${H2}>
          <${Prob} id="p-tst" tabs=${[
            R(['<b>Hypotheses</b>. The sign with = goes to ' + "<math><msub><mi>H</mi><mn>0</mn></msub></math>" + '.', '<b>α</b> and the critical value: one tail or two?', '<b>Test statistic</b>: z (σ known or n > 30) or t.', '<b>Rule</b>: when do we reject?', '<b>Decision</b>, then one sentence about the story.'],
              ['<b>الفرضين</b>. العلامة اللي فيها = تروح لـ ' + "<math><msub><mi>H</mi><mn>0</mn></msub></math>" + '.', '<b>الـ α</b> والقيمة الحرجة: طرف ولا طرفين؟', '<b>الـ test statistic</b>: يا z (لو σ معروفة أو العينة أكبر من 30) يا t.', '<b>القاعدة</b>: امتى نرفض؟', '<b>القرار</b>، وبعده جملة عن القصة نفسها.']),
            F('24/25', 'Q3 B', '10 marks', 'A machine should give 80 ml. An employee believes the average is not 80. 40 samples: mean 78, standard deviation 2.5. At 95% (Z = 1.96), is the machine not working properly?', [
              st('Two-tailed.', 'طرفين.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>H</mi><mn>0</mn></msub><mo lspace=\"0.2222em\" rspace=\"0.2222em\">:</mo><mi>μ</mi><mo>=</mo><mn>80</mn><mspace width=\"1em\"></mspace><msub><mi>H</mi><mn>1</mn></msub><mo lspace=\"0.2222em\" rspace=\"0.2222em\">:</mo><mi>μ</mi><mo>≠</mo><mn>80</mn></mrow></math>"),
              st('α = 0.05. Reject if |z| > 1.96.', 'الـ α بـ 0.05. ارفض لو |z| أكبر من 1.96.'),
              st('n = 40: use z.', 'العينة 40: يبقى z.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>z</mi><mo>=</mo><mfrac><mrow><mn>78</mn><mo>−</mo><mn>80</mn></mrow><mrow><mn>2.5</mn><mi>/</mi><msqrt><mn>40</mn></msqrt></mrow></mfrac><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>5.06</mn></mrow></math>"),
              st('5.06 > 1.96: <b>reject</b> ' + "<math><msub><mi>H</mi><mn>0</mn></msub></math>" + '. Yes, there is enough evidence.', 'الـ 5.06 أكبر من 1.96: <b>ارفض</b> ' + "<math><msub><mi>H</mi><mn>0</mn></msub></math>" + '. أيوه فيه دليل كافي.')]),
            F('Summer', 'Q2 C', '12 marks', 'Set-up time should not be more than 10 min on average. 40 hours: mean 11.25, standard deviation 3. Can the assumption be rejected at the 1% level?', [
              st('Right-tailed.', 'طرف يمين.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>H</mi><mn>0</mn></msub><mo lspace=\"0.2222em\" rspace=\"0.2222em\">:</mo><mi>μ</mi><mo>≤</mo><mn>10</mn><mspace width=\"1em\"></mspace><msub><mi>H</mi><mn>1</mn></msub><mo lspace=\"0.2222em\" rspace=\"0.2222em\">:</mo><mi>μ</mi><mo>&gt;</mo><mn>10</mn></mrow></math>"),
              st('Area 0.5 − 0.01 = 0.49; the nearest is .4901.', 'المساحة <bdi dir="ltr">0.5 − 0.01 = 0.49</bdi>، وأقرب رقم .4901.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>z</mi><mrow><mi>t</mi><mi>a</mi><mi>b</mi></mrow></msub><mo>=</mo><mn>2.33</mn></mrow></math>"),
              st('Test statistic.', 'احسب الـ z.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>z</mi><mo>=</mo><mfrac><mrow><mn>11.25</mn><mo>−</mo><mn>10</mn></mrow><mrow><mn>3</mn><mi>/</mi><msqrt><mn>40</mn></msqrt></mrow></mfrac><mo>=</mo><mn>2.64</mn></mrow></math>"),
              st('2.64 > 2.33: <b>reject</b>. Yes, it can be rejected.', 'الـ 2.64 أكبر من 2.33: <b>ارفض</b>. أيوه يترفض.')]),
            V('A bag should weigh 500 g. 49 bags: mean 492, s = 21. Test at α = 0.05 that the mean is not 500.', [
              st('Two-tailed, critical 1.96.', 'طرفين، والقيمة الحرجة 1.96.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>H</mi><mn>0</mn></msub><mo lspace=\"0.2222em\" rspace=\"0.2222em\">:</mo><mi>μ</mi><mo>=</mo><mn>500</mn><mspace width=\"1em\"></mspace><msub><mi>H</mi><mn>1</mn></msub><mo lspace=\"0.2222em\" rspace=\"0.2222em\">:</mo><mi>μ</mi><mo>≠</mo><mn>500</mn></mrow></math>"),
              st('Test statistic.', 'احسب الـ z.', "<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mi>z</mi></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mfrac><mrow><mn>492</mn><mo>−</mo><mn>500</mn></mrow><mrow><mn>21</mn><mi>/</mi><msqrt><mn>49</mn></msqrt></mrow></mfrac></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mfrac><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>8</mn></mrow><mn>3</mn></mfrac></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>2.67</mn></mstyle></math></span>"),
              st('2.67 > 1.96: <b>reject</b> ' + "<math><msub><mi>H</mi><mn>0</mn></msub></math>" + '.', 'الـ 2.67 أكبر من 1.96: <b>ارفض</b> ' + "<math><msub><mi>H</mi><mn>0</mn></msub></math>" + '.')])]} />`),
        page(html`
          <${H2}>${t('The same test, cut into items', 'نفس الاختبار بس أسئلة قصيرة')}</${H2}>
          <${Prob} id="p-tst2" tabs=${[
            F('23/24', 'Q1.20 to 23', '4 marks', 'Tube life: σ is known to be 500 hr. The claim: at least 9000 hr. 30 tubes, mean 8800. Critical value 1.64 at 0.05.', [
              st('"At least": left-tailed.', 'كلمة at least: طرف شمال.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>H</mi><mn>0</mn></msub><mo lspace=\"0.2222em\" rspace=\"0.2222em\">:</mo><mi>μ</mi><mo>≥</mo><mn>9000</mn><mspace width=\"1em\"></mspace><msub><mi>H</mi><mn>1</mn></msub><mo lspace=\"0.2222em\" rspace=\"0.2222em\">:</mo><mi>μ</mi><mo>&lt;</mo><mn>9000</mn></mrow></math>"),
              st('σ is <b>known</b>, so z even with n = 30.', 'الـ σ <b>معروفة</b>، يبقى z حتى لو العينة 30.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>z</mi><mo>=</mo><mfrac><mrow><mn>8800</mn><mo>−</mo><mn>9000</mn></mrow><mrow><mn>500</mn><mi>/</mi><msqrt><mn>30</mn></msqrt></mrow></mfrac><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>2.19</mn></mrow></math>"),
              st('Not among the choices: "none of these". (−9.21 looks like −2.19 misprinted.)', 'مش في الاختيارات: يبقى none of these. (الـ <bdi dir="ltr">−9.21</bdi> شكلها <bdi dir="ltr">−2.19</bdi> متلخبطة.)'),
              st('−2.19 < −1.64: <b>reject</b> ' + "<math><msub><mi>H</mi><mn>0</mn></msub></math>" + ', accept ' + "<math><msub><mi>H</mi><mn>1</mn></msub></math>" + '.', 'الـ <bdi dir="ltr">−2.19</bdi> أقل من <bdi dir="ltr">−1.64</bdi>: <b>ارفض</b> ' + "<math><msub><mi>H</mi><mn>0</mn></msub></math>" + ' واقبل ' + "<math><msub><mi>H</mi><mn>1</mn></msub></math>" + '.')]),
            F('BS110', 'Q1.23 to 25', '3 marks', 'Grade-point average: 12 students, mean 2.70, s = 0.40, normal. Hypothesis: at least 3. α = 0.01, t for df 11 is 2.718.', [
              st('"At least 3". The paper wrote μ ≤ 3: False.', 'كلمة at least 3. والورقة كاتبة ≤: غلط.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>H</mi><mn>0</mn></msub><mo lspace=\"0.2222em\" rspace=\"0.2222em\">:</mo><mi>μ</mi><mo>≥</mo><mn>3</mn><mspace width=\"1em\"></mspace><msub><mi>H</mi><mn>1</mn></msub><mo lspace=\"0.2222em\" rspace=\"0.2222em\">:</mo><mi>μ</mi><mo>&lt;</mo><mn>3</mn></mrow></math>"),
              st('n = 12 and only s: <b>t</b>, not z.', 'العينة 12 ومعاك s بس: يبقى <b>t</b> مش z.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>t</mi><mo>=</mo><mfrac><mrow><mn>2.70</mn><mo>−</mo><mn>3</mn></mrow><mrow><mn>0.40</mn><mi>/</mi><msqrt><mn>12</mn></msqrt></mrow></mfrac><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>2.598</mn></mrow></math>"),
              st('−2.598 is not below −2.718: <b>do not reject</b>. The item is True.', 'الـ <bdi dir="ltr">−2.598</bdi> مش أقل من <bdi dir="ltr">−2.718</bdi>: <b>ماترفضش</b>. والجملة صح.')]),
            V('The claim: the mean is at most 20. 16 values from a normal population: mean 22, s = 4. α = 0.05, t for df 15 is 1.753.', [
              st('Right-tailed.', 'طرف يمين.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>H</mi><mn>0</mn></msub><mo lspace=\"0.2222em\" rspace=\"0.2222em\">:</mo><mi>μ</mi><mo>≤</mo><mn>20</mn><mspace width=\"1em\"></mspace><msub><mi>H</mi><mn>1</mn></msub><mo lspace=\"0.2222em\" rspace=\"0.2222em\">:</mo><mi>μ</mi><mo>&gt;</mo><mn>20</mn></mrow></math>"),
              st('Small sample, only s: t, df = 15.', 'عينة صغيرة ومعاك s بس: t والـ df بـ 15.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>t</mi><mo>=</mo><mfrac><mrow><mn>22</mn><mo>−</mo><mn>20</mn></mrow><mrow><mn>4</mn><mi>/</mi><msqrt><mn>16</mn></msqrt></mrow></mfrac><mo>=</mo><mn>2</mn></mrow></math>"),
              st('2 > 1.753: <b>reject</b> ' + "<math><msub><mi>H</mi><mn>0</mn></msub></math>" + '.', 'الـ 2 أكبر من 1.753: <b>ارفض</b> ' + "<math><msub><mi>H</mi><mn>0</mn></msub></math>" + '.')])]} />`),
        page(html`
          <${H2}>${t('5. Test of a percentage', 'النوع 5: اختبار نسبة')}</${H2}>
          <${Prob} id="p-pro" tabs=${[
            R(['The claim is a percentage: use p, not μ.', 'Check ' + "<math><mrow><mi>n</mi><mi>p</mi><mo>&gt;</mo><mn>5</mn></mrow></math>" + ' and ' + "<math><mrow><mi>n</mi><mi>q</mi><mo>&gt;</mo><mn>5</mn></mrow></math>" + ' with the p of ' + "<math><msub><mi>H</mi><mn>0</mn></msub></math>" + '. Then z.', "<math><mrow><mover><mi>p</mi><mo stretchy=\"false\" class=\"chr-med wbk-med-acc\" style=\"math-depth:0;\">ˆ</mo></mover><mo>=</mo><mfrac><mi>x</mi><mi>n</mi></mfrac></mrow></math>" + ' from the sample.', 'Under the root: p and q of ' + "<math><msub><mi>H</mi><mn>0</mn></msub></math>" + ', never ' + "<math><mover><mi>p</mi><mo stretchy=\"false\" class=\"chr-med wbk-med-acc\" style=\"math-depth:0;\">ˆ</mo></mover></math>" + '.'],
              ['الادعاء نسبة: استخدم p مش μ.', 'راجع إن ' + "<math><mrow><mi>n</mi><mi>p</mi><mo>&gt;</mo><mn>5</mn></mrow></math>" + ' و ' + "<math><mrow><mi>n</mi><mi>q</mi><mo>&gt;</mo><mn>5</mn></mrow></math>" + ' بالـ p بتاعة ' + "<math><msub><mi>H</mi><mn>0</mn></msub></math>" + '. وبعدها z.', 'الـ ' + "<math><mrow><mover><mi>p</mi><mo stretchy=\"false\" class=\"chr-med wbk-med-acc\" style=\"math-depth:0;\">ˆ</mo></mover><mo>=</mo><mfrac><mi>x</mi><mi>n</mi></mfrac></mrow></math>" + ' من العينة.', 'تحت الجذر: p و q بتوع ' + "<math><msub><mi>H</mi><mn>0</mn></msub></math>" + ' ومش ' + "<math><mover><mi>p</mi><mo stretchy=\"false\" class=\"chr-med wbk-med-acc\" style=\"math-depth:0;\">ˆ</mo></mover></math>" + '.']),
            F('BS212', 'Q1.24 to 27', '4 marks', '"40% or more of the retired persons would return to work." 74 of 200 sampled said they would. α = 0.01.', [
              st('"Or more": left-tailed.', 'كلمة or more: طرف شمال.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>H</mi><mn>0</mn></msub><mo lspace=\"0.2222em\" rspace=\"0.2222em\">:</mo><mi>p</mi><mo>≥</mo><mn>0.40</mn><mspace width=\"1em\"></mspace><msub><mi>H</mi><mn>1</mn></msub><mo lspace=\"0.2222em\" rspace=\"0.2222em\">:</mo><mi>p</mi><mo>&lt;</mo><mn>0.40</mn></mrow></math>"),
              st('np = 80 and nq = 120, both > 5: z.', 'الـ np بـ 80 والـ nq بـ 120، أكبر من 5: يبقى z.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mover><mi>p</mi><mo stretchy=\"false\" class=\"chr-med wbk-med-acc\" style=\"math-depth:0;\">ˆ</mo></mover><mo>=</mo><mfrac><mn>74</mn><mn>200</mn></mfrac><mo>=</mo><mn>0.37</mn></mrow></math>"),
              st('The paper wrote −0.688: False.', 'الورقة كاتبة <bdi dir="ltr">−0.688</bdi>: غلط.', "<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mi>z</mi></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mfrac><mrow><mn>0.37</mn><mo>−</mo><mn>0.40</mn></mrow><msqrt><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.4</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.6</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>/</mi><mn>200</mn></mrow></msqrt></mfrac></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>0.866</mn></mstyle></math></span>"),
              st('Critical −2.33. Not below it: <b>do not reject</b>.', 'الحرجة <bdi dir="ltr">−2.33</bdi>. ومش أقل منها: <b>ماترفضش</b>.')]),
            { n: t('Lecture', 'المحاضرة'), from: t('Lecture 9 · calculator chips', 'محاضرة 9، مثال شرايح الآلة الحاسبة'), q: 'A machine makes not more than 4% defective chips. 14 of 200 are defective. Does it need an adjustment? α = 0.05, critical z 1.65.', s: [
              st('Right-tailed.', 'طرف يمين.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>H</mi><mn>0</mn></msub><mo lspace=\"0.2222em\" rspace=\"0.2222em\">:</mo><mi>p</mi><mo>≤</mo><mn>0.04</mn><mspace width=\"1em\"></mspace><msub><mi>H</mi><mn>1</mn></msub><mo lspace=\"0.2222em\" rspace=\"0.2222em\">:</mo><mi>p</mi><mo>&gt;</mo><mn>0.04</mn></mrow></math>"),
              st('Sample percentage.', 'نسبة العينة.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mover><mi>p</mi><mo stretchy=\"false\" class=\"chr-med wbk-med-acc\" style=\"math-depth:0;\">ˆ</mo></mover><mo>=</mo><mfrac><mn>14</mn><mn>200</mn></mfrac><mo>=</mo><mn>0.07</mn></mrow></math>"),
              st('Test statistic.', 'احسب الـ z.', "<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mi>z</mi></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mfrac><mrow><mn>0.07</mn><mo>−</mo><mn>0.04</mn></mrow><msqrt><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.04</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.96</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>/</mi><mn>200</mn></mrow></msqrt></mfrac></mstyle></math></span>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mo>=</mo><mfrac><mn>0.03</mn><mn>0.0139</mn></mfrac><mo>=</mo><mn>2.16</mn></mrow></math>"),
              st('Greater than 1.65: <b>reject</b> ' + "<math><msub><mi>H</mi><mn>0</mn></msub></math>" + '. The machine needs an adjustment.', 'أكبر من 1.65: <b>ارفض</b> ' + "<math><msub><mi>H</mi><mn>0</mn></msub></math>" + '. المكنة محتاجة ضبط.')] }]} />`),
        page(html`
          <${H2}>${t('6. The ANOVA table (2023/24 Q4)', 'النوع 6: جدول ANOVA (2023/24 سؤال 4)')}</${H2}>
          ${p('10 marks to complete it, 2 for the hypotheses and the conclusion. Critical F is 3.24.', 'تكملته بـ 10 درجات، والفرضين والقرار بدرجتين. الـ F الحرجة 3.24.')}
          <${Cells} id="c-an1" cols="1.25fr .8fr .7fr .8fr .8fr" rows=${[['Source', 'SS', 'df', 'MS', 'F'], ['Between', '45', ['3', '45 ÷ 15 = 3. So k = 4 treatments.', 'اقسم <bdi dir="ltr">45 ÷ 15 = 3</bdi>. يبقى المجموعات 4.'], '15', ['1.5', '15 ÷ 10 = 1.5', 'اقسم <bdi dir="ltr">15 ÷ 10 = 1.5</bdi>']],
            ['Within', ['160', '205 − 45 = 160', 'اطرح <bdi dir="ltr">205 − 45 = 160</bdi>'], ['16', '19 − 3 = 16', 'اطرح <bdi dir="ltr">19 − 3 = 16</bdi>'], ['10', '160 ÷ 16 = 10', 'اقسم <bdi dir="ltr">160 ÷ 16 = 10</bdi>'], ''], ['Total', '205', '19', '', '']]} order=${['1-2', '2-2', '2-1', '2-3', '1-4']} />
          ${ex(t('Then write', 'وبعدين اكتب'), ["<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>H</mi><mn>0</mn></msub><mo lspace=\"0.2222em\" rspace=\"0.2222em\">:</mo><msub><mi>μ</mi><mn>1</mn></msub><mo>=</mo><msub><mi>μ</mi><mn>2</mn></msub><mo>=</mo><msub><mi>μ</mi><mn>3</mn></msub><mo>=</mo><msub><mi>μ</mi><mn>4</mn></msub></mrow></math>", "<math><msub><mi>H</mi><mn>1</mn></msub></math>" + t(': all four means are not equal.', ': المتوسطات الأربعة مش كلها متساوية.'), t('1.5 < 3.24: <b>do not reject</b> ', 'الـ 1.5 أقل من 3.24: <b>ماترفضش</b> ') + "<math><msub><mi>H</mi><mn>0</mn></msub></math>" + '.'].map((x, i) => i === 1 && A ? 'الفرض ' + x : x), true)}`),
        page(html`
          <${H2}>${t('ANOVA in true or false (2024/25)', 'الـ ANOVA في الصح والغلط (2024/25)')}</${H2}>
          <${Cells} id="c-an2" cols="1.25fr .8fr .7fr .8fr .8fr" rows=${[['Source', 'SS', 'df', 'MS', 'F'], ['Between', '266', ['2', '266 ÷ 133 = 2', 'اقسم <bdi dir="ltr">266 ÷ 133 = 2</bdi>'], '133', ['6.65', '133 ÷ 20 = 6.65', 'اقسم <bdi dir="ltr">133 ÷ 20 = 6.65</bdi>']],
            ['Within', ['660', '926 − 266 = 660', 'اطرح <bdi dir="ltr">926 − 266 = 660</bdi>'], ['33', '35 − 2 = 33', 'اطرح <bdi dir="ltr">35 − 2 = 33</bdi>'], ['20', '660 ÷ 33 = 20', 'اقسم <bdi dir="ltr">660 ÷ 33 = 20</bdi>'], ''], ['Total', '926', '35', '', '']]} order=${['1-2', '2-2', '2-1', '2-3', '1-4']} />
          ${ex(t('Read off the table', 'اقرا من الجدول'), [t('Treatments: k = 2 + 1 = 3. Values: n = 35 + 1 = 36.', 'المجموعات ' + L + '2 + 1 = 3' + E + '، والقيم ' + L + '35 + 1 = 36' + E + '.'), "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>H</mi><mn>0</mn></msub><mo lspace=\"0.2222em\" rspace=\"0.2222em\">:</mo><msub><mi>μ</mi><mn>1</mn></msub><mo>=</mo><msub><mi>μ</mi><mn>2</mn></msub><mo>=</mo><msub><mi>μ</mi><mn>3</mn></msub></mrow></math>", t('With critical F = 3.16: 6.65 is greater, <b>reject</b> ', 'مع F حرجة 3.16: الـ 6.65 أكبر، يبقى <b>ارفض</b> ') + "<math><msub><mi>H</mi><mn>0</mn></msub></math>" + '.'], true)}
          <${Hand}>${t('fill it once, then answer seven items', 'كمّله مرة، وبعدين جاوب سبع جمل')}</${Hand}>`),
        page(html`
          <${H2}>${t('Its seven items', 'السبع جمل بتوعه')}</${H2}>
          ${p('Items 14 to 20, one mark each. Use the table you completed.', 'من جملة 14 لـ 20، كل واحدة بدرجة. استخدم الجدول اللي كمّلته.')}
          <${Box} kind="pencil"><${Sort} id="s-an" bins=${[['T', t('True', 'صح')], ['F', t('False', 'غلط')]]} items=${[['SSW is equal to 600.', 1], ['MSW is equal to 20.', 0], ['F is equal to 6.65.', 0], ['The number of treatments is 2.', 1], ['The total sample size is 36.', 0], ["<math><mrow><msub><mi>H</mi><mn>0</mn></msub><mo lspace=\"0.2222em\" rspace=\"0.2222em\">:</mo><msub><mi>μ</mi><mn>1</mn></msub><mo>=</mo><msub><mi>μ</mi><mn>2</mn></msub></mrow></math>", 1], ['Critical F = 3.16: do not reject.', 1]]} /></${Box}>`),
        page(html`
          <${H2}>${t('ANOVA: backwards, and ours', 'الـ ANOVA: بالعكس، وواحدة من عندنا')}</${H2}>
          <${Prob} id="p-an" tabs=${[
            F('BS212', 'Q1.14 to 16', '3 marks', '<pre>Source   SS   df  MS   F\nBetween  250  ..  125  3.35\nWithin   ..   12  ..\nTotal    ..   14</pre>Is SSW = 448? Is MSW = 37.3? Critical F is 3.88: reject?', [
              st('F is given, so go backwards.', 'الـ F موجودة، يبقى امشي بالعكس.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>M</mi><mi>S</mi><mi>W</mi><mo>=</mo><mfrac><mrow><mi>M</mi><mi>S</mi><mi>B</mi></mrow><mi>F</mi></mfrac><mo>=</mo><mfrac><mn>125</mn><mn>3.35</mn></mfrac><mo>=</mo><mn>37.3</mn></mrow></math>"),
              st('Multiply by its df.', 'اضرب في الـ df بتاعتها.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>S</mi><mi>S</mi><mi>W</mi><mo>=</mo><mn>37.31</mn><mo>×</mo><mn>12</mn><mo>≈</mo><mn>448</mn></mrow></math>"),
              st('3.35 < 3.88: the null hypothesis <b>cannot be rejected</b>. All three items are True.', 'الـ 3.35 أقل من 3.88: <b>ماترفضش</b>. والتلات جمل صح.')]),
            V('<pre>Source   SS   df  MS   F\nBetween  90   2   ..   ..\nWithin   ..   ..  ..\nTotal    300  23</pre>Complete it. How many treatments and values? Critical F is 3.47.', [
              st('Subtract in SS and in df.', 'اطرح في الـ SS والـ df.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>S</mi><mi>S</mi><mi>W</mi><mo>=</mo><mn>210</mn><mo separator=\"true\">,</mo><mspace width=\"1em\"></mspace><mi>d</mi><mi>f</mi><mo>=</mo><mn>21</mn></mrow></math>"),
              st('Divide each SS by its df.', 'اقسم كل SS على الـ df بتاعتها.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>M</mi><mi>S</mi><mi>B</mi><mo>=</mo><mn>45</mn><mo separator=\"true\">,</mo><mspace width=\"1em\"></mspace><mi>M</mi><mi>S</mi><mi>W</mi><mo>=</mo><mn>10</mn></mrow></math>"),
              st('3 treatments, 24 values.', 'المجموعات 3 والقيم 24.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>F</mi><mo>=</mo><mfrac><mn>45</mn><mn>10</mn></mfrac><mo>=</mo><mn>4.5</mn></mrow></math>"),
              st('4.5 > 3.47: <b>reject</b> ' + "<math><msub><mi>H</mi><mn>0</mn></msub></math>" + '.', 'الـ 4.5 أكبر من 3.47: <b>ارفض</b> ' + "<math><msub><mi>H</mi><mn>0</mn></msub></math>" + '.')]),
            { n: t('raw data', 'بيانات'), from: t('Lecture 10 · machines filling jugs', 'محاضرة 10، المكن اللي بيملا الـ jugs'), q: 'Three machines, five values each. Totals 258, 276, 253; the sum of all squares is 41461. Critical F is 6.93 (α = 0.01).', s: [
              st('The sum of all is 787, n = 15.', 'المجموع كله 787، والقيم 15.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mfrac><mrow><msup><mn>258</mn><mn>2</mn></msup><mo>+</mo><msup><mn>276</mn><mn>2</mn></msup><mo>+</mo><msup><mn>253</mn><mn>2</mn></msup></mrow><mn>5</mn></mfrac><mo>=</mo><mn>41349.8</mn></mrow></math>"),
              st('Subtract.', 'اطرح.', "<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mi>S</mi><mi>S</mi><mi>B</mi></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mn>41349.8</mn><mo>−</mo><mfrac><msup><mn>787</mn><mn>2</mn></msup><mn>15</mn></mfrac></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mn>58.53</mn></mstyle></math></span>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>S</mi><mi>S</mi><mi>W</mi><mo>=</mo><mn>41461</mn><mo>−</mo><mn>41349.8</mn><mo>=</mo><mn>111.2</mn></mrow></math>"),
              st('df 2 and 12.', 'الـ df هي 2 و 12.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>F</mi><mo>=</mo><mfrac><mn>29.27</mn><mn>9.27</mn></mfrac><mo>=</mo><mn>3.16</mn></mrow></math>"),
              st('3.16 < 6.93: do not reject.', 'الـ 3.16 أقل من 6.93: ماترفضش.')] }]} />`),

        page(html`
          <${H2}>${t('7. All samples of size 2 (20 marks)', 'النوع 7: كل العينات اللي حجمها 2 (20 درجة)')}</${H2}>
          ${p('Final 2024/25 Q2 C: the population 4, 6, 10, 12. List all samples of size 2 with their means, and compare with the population mean.', 'فاينل 2024/25 سؤال Q2 C: المجتمع <bdi dir="ltr">4, 6, 10, 12</bdi>. اكتب كل العينات اللي حجمها 2 ومتوسطاتها، وقارن بمتوسط المجتمع.')}
          <${Cells} id="c-sam" cols="1fr 1fr 1fr 1fr 1fr 1fr" rows=${[['4, 6', '4, 10', '4, 12', '6, 10', '6, 12', '10, 12'], [['5', '(4 + 6) ÷ 2', 'اجمع 4 و 6 واقسم على 2.'], ['7', '(4 + 10) ÷ 2', 'اجمع 4 و 10 واقسم على 2.'], ['8', '(4 + 12) ÷ 2', 'اجمع 4 و 12 واقسم على 2.'], ['8', '(6 + 10) ÷ 2', 'اجمع 6 و 10 واقسم على 2.'], ['9', '(6 + 12) ÷ 2', 'اجمع 6 و 12 واقسم على 2.'], ['11', '(10 + 12) ÷ 2', 'اجمع 10 و 12 واقسم على 2.']]]} />
          ${ex(t('Compare', 'قارن'), ["<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mfrac><mrow><mn>5</mn><mo>+</mo><mn>7</mn><mo>+</mo><mn>8</mn><mo>+</mo><mn>8</mn><mo>+</mo><mn>9</mn><mo>+</mo><mn>11</mn></mrow><mn>6</mn></mfrac><mo>=</mo><mfrac><mn>48</mn><mn>6</mn></mfrac><mo>=</mo><mn>8</mn></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>μ</mi><mo>=</mo><mfrac><mrow><mn>4</mn><mo>+</mo><mn>6</mn><mo>+</mo><mn>10</mn><mo>+</mo><mn>12</mn></mrow><mn>4</mn></mfrac><mo>=</mo><mn>8</mn></mrow></math>", t('<b>Write it</b>: the mean of the sample means equals the population mean.', '<b>اكتبها</b>: متوسط متوسطات العينات = متوسط المجتمع.')], true)}
`),
        page(html`
          <${H2}>${t('Samples of size 2: more', 'عينات حجمها 2: كمان')}</${H2}>
          <${Prob} id="p-sam" tabs=${[
            R(['4 values, size 2: ' + "<math><mrow><mfrac><mrow><mn>4</mn><mo form=\"postfix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">!</mo></mrow><mrow><mn>2</mn><mo form=\"postfix\" stretchy=\"false\">!</mo><mspace width=\"0.1667em\"></mspace><mn>2</mn><mo form=\"postfix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">!</mo></mrow></mfrac><mo>=</mo><mn>6</mn></mrow></math>" + ' samples.', 'List them in order so that none is missed.', 'Mean of each: add and divide by 2.', 'Mean of the means: divide by <b>6</b>. Population mean: divide by <b>4</b>.', 'Write the comparison in words.'],
              ['من 4 قيم وحجم 2: عدد العينات ' + "<math><mrow><mfrac><mrow><mn>4</mn><mo form=\"postfix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">!</mo></mrow><mrow><mn>2</mn><mo form=\"postfix\" stretchy=\"false\">!</mo><mspace width=\"0.1667em\"></mspace><mn>2</mn><mo form=\"postfix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">!</mo></mrow></mfrac><mo>=</mo><mn>6</mn></mrow></math>" + '.', 'اكتبهم بالترتيب عشان مايفوتكش واحدة.', 'متوسط كل عينة: اجمع واقسم على 2.', 'متوسط المتوسطات: اقسم على <b>6</b>. ومتوسط المجتمع: اقسم على <b>4</b>.', 'اكتب المقارنة بالكلام.']),
            F('BS212', 'Q2 A', '10 marks', 'A population: 2, 6, 8, 10. List all samples of size 2 and their means. Compare with the population mean.', [
              st('The samples (2,6) (2,8) (2,10) (6,8) (6,10) (8,10) have the means 4, 5, 6, 7, 8, 9.', 'العينات ' + L + '(2,6) (2,8) (2,10) (6,8) (6,10) (8,10)' + E + ' متوسطاتها ' + L + '4, 5, 6, 7, 8, 9' + E + '.'),
              st('Mean of the means.', 'متوسط المتوسطات.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mfrac><mn>39</mn><mn>6</mn></mfrac><mo>=</mo><mn>6.5</mn></mrow></math>"),
              st('Population mean. They are <b>equal</b>.', 'متوسط المجتمع. الاتنين <b>متساويين</b>.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mfrac><mn>26</mn><mn>4</mn></mfrac><mo>=</mo><mn>6.5</mn></mrow></math>")]),
            V('A population: 1, 3, 5, 11. The same question.', [
              st('The samples (1,3) (1,5) (1,11) (3,5) (3,11) (5,11) have the means 2, 3, 6, 4, 7, 8.', 'العينات ' + L + '(1,3) (1,5) (1,11) (3,5) (3,11) (5,11)' + E + ' متوسطاتها ' + L + '2, 3, 6, 4, 7, 8' + E + '.'),
              st('Mean of the means.', 'متوسط المتوسطات.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mfrac><mn>30</mn><mn>6</mn></mfrac><mo>=</mo><mn>5</mn></mrow></math>"),
              st('Population mean: the same.', 'متوسط المجتمع: نفس الرقم.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mfrac><mn>20</mn><mn>4</mn></mfrac><mo>=</mo><mn>5</mn></mrow></math>")])]} />`),

        page(html`
          <${H2}>${t('8. A normal probability (15 marks)', 'النوع 8: احتمال normal (15 درجة)')}</${H2}>
          <${Prob} id="p-nor" tabs=${[
            R(['Write μ, σ and the wanted probability.', 'Draw the bell and shade.', 'Change every x: ' + "<math><mrow><mi>z</mi><mo>=</mo><mfrac><mrow><mi>x</mi><mo>−</mo><mi>μ</mi></mrow><mi>σ</mi></mfrac></mrow></math>" + '.', 'Read the table for each z.', 'Tail: 0.5 − A. More than half: 0.5 + A. Two sides: add. Same side: subtract.'],
              ['اكتب μ و σ والاحتمال المطلوب.', 'ارسم الجرس وظلّل.', 'حوّل كل x: ' + "<math><mrow><mi>z</mi><mo>=</mo><mfrac><mrow><mi>x</mi><mo>−</mo><mi>μ</mi></mrow><mi>σ</mi></mfrac></mrow></math>" + '.', 'اقرا الجدول لكل z.', 'طرف: <bdi dir="ltr">0.5 − A</bdi>. أكتر من النص: <bdi dir="ltr">0.5 + A</bdi>. ناحيتين: اجمع. نفس الناحية: اطرح.']),
            F('24/25', 'Q2 A', '5 marks', 'Test scores are normal with mean 75 and standard deviation 5. P(a score between 65 and 85)? Table: z = 2.0 gives .4772.', [
              st('Change both.', 'حوّل الاتنين.', "<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><msub><mi>z</mi><mn>1</mn></msub></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mfrac><mrow><mn>65</mn><mo>−</mo><mn>75</mn></mrow><mn>5</mn></mfrac></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>2</mn><mo separator=\"true\">,</mo></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mspace width=\"1em\"></mspace><msub><mi>z</mi><mn>2</mn></msub></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mfrac><mrow><mn>85</mn><mo>−</mo><mn>75</mn></mrow><mn>5</mn></mfrac></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mn>2</mn></mstyle></math></span>"),
              st('Two sides of the mean: add.', 'ناحيتين: اجمع.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mn>0.4772</mn><mo>+</mo><mn>0.4772</mn><mo>=</mo><mn>0.9544</mn></mrow></math>")]),
            F('23/24', 'Q1.18, 19', '2 marks', 'Tube life is normal with mean 155 hours and σ = 19. P(between 136 and 174)? P(less than 117)? Table: 1.00 .3413, 2.00 .4772.', [
              st('z = −1 and 1: add.', 'الـ z هي <bdi dir="ltr">−1</bdi> و 1: اجمع.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mn>0.3413</mn><mo>+</mo><mn>0.3413</mn><mo>=</mo><mn>0.6826</mn></mrow></math>"),
              st('Less than 117: a left tail.', 'أقل من 117: طرف شمال.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>z</mi><mo>=</mo><mfrac><mrow><mn>117</mn><mo>−</mo><mn>155</mn></mrow><mn>19</mn></mfrac><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>2</mn></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mn>0.5</mn><mo>−</mo><mn>0.4772</mn><mo>=</mo><mn>0.0228</mn></mrow></math>")]),
            F('BS110', 'Q2 B', '10 marks', 'Cereal packages: mean 13 oz, σ = 0.1, normal. P(the weight exceeds 13.24)? Table: z = 2.40 gives .4918.', [
              st('Change.', 'حوّل.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>z</mi><mo>=</mo><mfrac><mrow><mn>13.24</mn><mo>−</mo><mn>13</mn></mrow><mn>0.1</mn></mfrac><mo>=</mo><mn>2.4</mn></mrow></math>"),
              st('"Exceeds" is the right tail.', 'كلمة exceeds: الطرف اليمين.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mn>0.5</mn><mo>−</mo><mn>0.4918</mn><mo>=</mo><mn>0.0082</mn></mrow></math>")]),
            V('Mean 50, σ = 8, normal. Find P(X > 62) and P(54 < X < 62). Table: 0.5 gives .1915, 1.5 gives .4332.', [
              st('Change both.', 'حوّل الاتنين.', "<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mi>z</mi></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mfrac><mrow><mn>62</mn><mo>−</mo><mn>50</mn></mrow><mn>8</mn></mfrac></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mn>1.5</mn><mo separator=\"true\">,</mo></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mspace width=\"1em\"></mspace><mi>z</mi></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mfrac><mrow><mn>54</mn><mo>−</mo><mn>50</mn></mrow><mn>8</mn></mfrac></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mn>0.5</mn></mstyle></math></span>"),
              st('A tail.', 'طرف.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mn>0.5</mn><mo>−</mo><mn>0.4332</mn><mo>=</mo><mn>0.0668</mn></mrow></math>"),
              st('Same side: subtract.', 'نفس الناحية: اطرح.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mn>0.4332</mn><mo>−</mo><mn>0.1915</mn><mo>=</mo><mn>0.2417</mn></mrow></math>")])]} />
`),
        page(html`
          <${H2}>${t('"Less than": subtract or add?', 'كلمة less than: طرح ولا جمع؟')}</${H2}>
          ${p('Midterm 2022/23, 5 marks: battery life is normal, mean 3 years, σ = 0.5.', 'ميدتيرم 2022/23، 5 درجات: عمر البطارية normal، والمتوسط 3 سنين، والـ σ بـ 0.5.')}
          ${ex(t('Model A: less than 2.3 years', 'نموذج A: أقل من 2.3 سنة'), ["<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>z</mi><mo>=</mo><mfrac><mrow><mn>2.3</mn><mo>−</mo><mn>3</mn></mrow><mn>0.5</mn></mfrac><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>1.4</mn></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mn>0.5</mn><mo>−</mo><mn>0.4192</mn><mo>=</mo><mn>0.0808</mn></mrow></math>"])}
          <${Bell} hi=${-1.4} marks=${[[-1.4, '2.3'], [0, '3', 1]]} h=${40} />
          ${ex(t('Model B: less than 3.6 years', 'نموذج B: أقل من 3.6 سنة'), ["<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>z</mi><mo>=</mo><mfrac><mrow><mn>3.6</mn><mo>−</mo><mn>3</mn></mrow><mn>0.5</mn></mfrac><mo>=</mo><mn>1.2</mn></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mn>0.5</mn><mo>+</mo><mn>0.3849</mn><mo>=</mo><mn>0.8849</mn></mrow></math>"])}
          <${Bell} hi=${1.2} marks=${[[1.2, '3.6'], [0, '3', 1]]} h=${40} />
`),

        page(html`
          <${H2}>${t('9. Probability of a sample mean', 'النوع 9: احتمال متوسط العينة')}</${H2}>
          <${Prob} id="p-xb" tabs=${[
            R(['The words: "the <b>sample mean</b> will be", "the mean time of 16 workers".', 'First the unit: ' + "<math><mfrac><mi>σ</mi><msqrt><mi>n</mi></msqrt></mfrac></math>" + '.', 'Then ' + "<math><mrow><mi>z</mi><mo>=</mo><mfrac><mrow><mover><mi>x</mi><mo stretchy=\"false\" class=\"chr-sml wbk-sml-acc\" style=\"math-depth:0;\">‾</mo></mover><mo>−</mo><mi>μ</mi></mrow><mrow><mi>σ</mi><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></mfrac></mrow></math>" + '.', 'The table as in type 8.', '"Within 4 of the mean" means both sides.'],
              ['الكلام: "the <b>sample mean</b>" أو متوسط 16 عامل.', 'الأول الوحدة: ' + "<math><mfrac><mi>σ</mi><msqrt><mi>n</mi></msqrt></mfrac></math>" + '.', 'وبعدها ' + "<math><mrow><mi>z</mi><mo>=</mo><mfrac><mrow><mover><mi>x</mi><mo stretchy=\"false\" class=\"chr-sml wbk-sml-acc\" style=\"math-depth:0;\">‾</mo></mover><mo>−</mo><mi>μ</mi></mrow><mrow><mi>σ</mi><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></mfrac></mrow></math>" + '.', 'الجدول زي النوع 8.', 'كلمة within 4 يعني الناحيتين.']),
            F('Summer', 'Q2 B', '10 marks', 'Accounts receivable: population mean 260, σ = 45. A random sample of 36. P(the sample mean is less than 250)? Table: 1.33 gives .4082.', [
              st('The unit.', 'الوحدة.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mfrac><mn>45</mn><msqrt><mn>36</mn></msqrt></mfrac><mo>=</mo><mn>7.5</mn></mrow></math>"),
              st('Change to z.', 'حوّل لـ z.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>z</mi><mo>=</mo><mfrac><mrow><mn>250</mn><mo>−</mo><mn>260</mn></mrow><mn>7.5</mn></mfrac><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>1.33</mn></mrow></math>"),
              st('Left tail.', 'الطرف الشمال.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mn>0.5</mn><mo>−</mo><mn>0.4082</mn><mo>=</mo><mn>0.0918</mn></mrow></math>")]),
            F('BS212', 'Q1.19 to 21', '3 marks', 'Learning time: μ = 80, σ = 6, normal, n = 16. P(76 to 78)? Within 4 hours? At least 3.5 more than the mean? Table: 1.33 .4082, 2.33 .4901, 2.67 .4962.', [
              st('The unit is 6/4 = 1.5.', 'الوحدة ' + L + '6/4 = 1.5' + E + '.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>z</mi><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>2.67</mn><mo separator=\"true\">,</mo><mtext> </mtext><mo>−</mo><mn>1.33</mn></mrow></math>"),
              st('Same side: 0.09, True.', 'نفس الناحية: 0.09، صح.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mn>0.4962</mn><mo>−</mo><mn>0.4082</mn><mo>=</mo><mn>0.088</mn></mrow></math>"),
              st('Within 4: both sides. 0.4962 is False.', 'في حدود 4: ناحيتين. والـ 0.4962 غلط.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mn>2</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.4962</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>0.9924</mn></mrow></math>"),
              st('z = 2.33, right tail: 0.01, True.', 'الـ z بـ 2.33، طرف يمين: 0.01، صح.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mn>0.5</mn><mo>−</mo><mn>0.4901</mn><mo>=</mo><mn>0.0099</mn></mrow></math>")]),
            V('μ = 100, σ = 15, n = 36. P(the sample mean is more than 105)? Table: 2.0 gives .4772.', [
              st('The unit.', 'الوحدة.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mfrac><mn>15</mn><mn>6</mn></mfrac><mo>=</mo><mn>2.5</mn></mrow></math>"),
              st('z, then the right tail.', 'الـ z وبعدها الطرف اليمين.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>z</mi><mo>=</mo><mfrac><mrow><mn>105</mn><mo>−</mo><mn>100</mn></mrow><mn>2.5</mn></mfrac><mo>=</mo><mn>2</mn></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mn>0.5</mn><mo>−</mo><mn>0.4772</mn><mo>=</mo><mn>0.0228</mn></mrow></math>")])]} />`),

        page(html`
          <${H2}>${t('10. A confidence interval', 'النوع 10: فترة الثقة')}</${H2}>
          <${Prob} id="p-ci" tabs=${[
            R(['Write n, ' + "<math><mover><mi>x</mi><mo stretchy=\"false\" class=\"chr-sml wbk-sml-acc\" style=\"math-depth:0;\">‾</mo></mover></math>" + ', s or σ, and the z <b>given</b>.', 'Error: ' + "<math><mrow><mi>E</mi><mo>=</mo><mi>z</mi><mfrac><mi>s</mi><msqrt><mi>n</mi></msqrt></mfrac></mrow></math>" + '.', 'Lower ' + "<math><mrow><mover><mi>x</mi><mo stretchy=\"false\" class=\"chr-sml wbk-sml-acc\" style=\"math-depth:0;\">‾</mo></mover><mo>−</mo><mi>E</mi></mrow></math>" + ', upper ' + "<math><mrow><mover><mi>x</mi><mo stretchy=\"false\" class=\"chr-sml wbk-sml-acc\" style=\"math-depth:0;\">‾</mo></mover><mo>+</mo><mi>E</mi></mrow></math>" + '.', 'A sentence: "with 95% confidence the mean is between ...".', 'Checking a printed interval? Its middle must be ' + "<math><mover><mi>x</mi><mo stretchy=\"false\" class=\"chr-sml wbk-sml-acc\" style=\"math-depth:0;\">‾</mo></mover></math>" + '.'],
              ['اكتب n و ' + "<math><mover><mi>x</mi><mo stretchy=\"false\" class=\"chr-sml wbk-sml-acc\" style=\"math-depth:0;\">‾</mo></mover></math>" + ' و s أو σ، والـ z <b>المكتوبة</b>.', 'الخطأ: ' + "<math><mrow><mi>E</mi><mo>=</mo><mi>z</mi><mfrac><mi>s</mi><msqrt><mi>n</mi></msqrt></mfrac></mrow></math>" + '.', 'الحد الأدنى ' + "<math><mrow><mover><mi>x</mi><mo stretchy=\"false\" class=\"chr-sml wbk-sml-acc\" style=\"math-depth:0;\">‾</mo></mover><mo>−</mo><mi>E</mi></mrow></math>" + ' والأعلى ' + "<math><mrow><mover><mi>x</mi><mo stretchy=\"false\" class=\"chr-sml wbk-sml-acc\" style=\"math-depth:0;\">‾</mo></mover><mo>+</mo><mi>E</mi></mrow></math>" + '.', 'اكتب جملة: <bdi dir="ltr">with 95% confidence the mean is between ...</bdi>', 'بتراجع فترة مطبوعة؟ نصها لازم يبقى ' + "<math><mover><mi>x</mi><mo stretchy=\"false\" class=\"chr-sml wbk-sml-acc\" style=\"math-depth:0;\">‾</mo></mover></math>" + '.']),
            F('BS110', 'Q2 A', '10 marks', '100 customers spent an average of $24.7 with a standard deviation of $6.6. Use a 95% confidence interval (z = 1.96) to estimate the mean for all customers.', [
              st('Error.', 'الخطأ.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>E</mi><mo>=</mo><mn>1.96</mn><mo>×</mo><mfrac><mn>6.6</mn><msqrt><mn>100</mn></msqrt></mfrac><mo>=</mo><mn>1.29</mn></mrow></math>"),
              st('Limits.', 'الحدود.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mn>24.7</mn><mo>−</mo><mn>1.29</mn><mo>=</mo><mn>23.41</mn></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mn>24.7</mn><mo>+</mo><mn>1.29</mn><mo>=</mo><mn>25.99</mn></mrow></math>"),
              st('With 95% confidence the mean is between $23.41 and $25.99.', 'اكتب الجملة: المتوسط بين 23.41 و 25.99 دولار بثقة <bdi dir="ltr">95%</bdi>.')]),
            F('BS212', 'Q1.18', '1 mark', '70 lawyers: mean $203, s = $55. True or False: the 90% (z = 1.65) interval is 129.15 to 312.85.', [
              st('The middle of the printed interval.', 'نص الفترة المطبوعة.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mfrac><mrow><mn>129.15</mn><mo>+</mo><mn>312.85</mn></mrow><mn>2</mn></mfrac><mo>=</mo><mn>221</mn><mo>≠</mo><mn>203</mn></mrow></math>"),
              st('So <b>False</b>. The right one:', 'يبقى <b>غلط</b>. والصح:', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mn>203</mn><mo>±</mo><mn>1.65</mn><mfrac><mn>55</mn><msqrt><mn>70</mn></msqrt></mfrac></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mn>192.15</mn><mtext> </mtext><mtext>to</mtext><mtext> </mtext><mn>213.85</mn></mrow></math>")]),
            V('64 values: mean 50, s = 8. The 95% interval (z = 1.96)?', [
              st('Error.', 'الخطأ.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>E</mi><mo>=</mo><mn>1.96</mn><mo>×</mo><mfrac><mn>8</mn><msqrt><mn>64</mn></msqrt></mfrac><mo>=</mo><mn>1.96</mn></mrow></math>"),
              st('Limits.', 'الحدود.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mn>48.04</mn><mtext> </mtext><mtext>to</mtext><mtext> </mtext><mn>51.96</mn></mrow></math>")])]} />`),
        page(html`
          <${H2}>${t('Every interval of the finals', 'كل فترات الفاينالات')}</${H2}>
          <${TB} head=${true} cols=".72fr 1.55fr .62fr" rows=${[[t('final', 'فاينل'), t('data, then the interval', 'المعطيات وبعدها الفترة'), 'E'],
            ['24/25', 'n 46, x̄ 86, s 6.2, 95%<br><b>84.21 to 87.79</b>', '1.79'], ['23/24', 'n 60, x̄ 1000, σ 200, 95%<br><b>949.39 to 1050.61</b>', '50.61'],
            ['Summer', 'n 15, x̄ 8900, σ 500, 95%<br><b>8647 to 9153</b>', '253.03'], ['Summer', t('the same, 90%', 'نفسها، 90%').replace('90%', '<bdi>90%</bdi>') + '<br><b><bdi dir="ltr">8687.6 to 9112.4</bdi></b>', '212.37'],
            ['BS212', 'n 70, x̄ 203, s 55, 90%<br><b>192.15 to 213.85</b>', '10.85'], ['BS110', 'n 100, x̄ 24.7, s 6.6, 95%<br><b>23.41 to 25.99</b>', '1.29']]} />
          ${p('n = 15 with z? Yes: σ is <b>known</b>.', 'العينة 15 ومع كده z؟ أيوه: الـ σ <b>معروفة</b>.')}`),

        page(html`
          <${H2}>${t('11. Binomial', 'النوع 11: الـ binomial')}</${H2}>
          <${Prob} id="p-bin" tabs=${[
            R(['Find n (the sample you ask about), p, and q = 1 − p.', 'Turn the words into x: exactly, at least, at most.', "<math><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mfrac><mrow><mi>n</mi><mo form=\"postfix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">!</mo></mrow><mrow><mi>x</mi><mo form=\"postfix\" stretchy=\"false\">!</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>n</mi><mo>−</mo><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo form=\"postfix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">!</mo></mrow></mfrac><msup><mi>p</mi><mi class=\"tml-med-pad\">x</mi></msup><msup><mi>q</mi><mrow class=\"tml-med-pad\"><mi>n</mi><mo>−</mo><mi>x</mi></mrow></msup></mrow></math>" + '.', '"At least one" = ' + "<math><mrow><mn>1</mn><mo>−</mo><msup><mi>q</mi><mi class=\"tml-med-pad\">n</mi></msup></mrow></math>" + '.', 'Check: the two powers add to n.'],
              ['هات n (العينة اللي بيسأل عنها) و p و <bdi dir="ltr">q = 1 − p</bdi>.', 'حوّل الكلام لـ x: كلمة exactly أو at least أو at most.', 'القانون: ' + "<math><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mfrac><mrow><mi>n</mi><mo form=\"postfix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">!</mo></mrow><mrow><mi>x</mi><mo form=\"postfix\" stretchy=\"false\">!</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>n</mi><mo>−</mo><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo form=\"postfix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">!</mo></mrow></mfrac><msup><mi>p</mi><mi class=\"tml-med-pad\">x</mi></msup><msup><mi>q</mi><mrow class=\"tml-med-pad\"><mi>n</mi><mo>−</mo><mi>x</mi></mrow></msup></mrow></math>" + '.', 'واحد على الأقل = ' + "<math><mrow><mn>1</mn><mo>−</mo><msup><mi>q</mi><mi class=\"tml-med-pad\">n</mi></msup></mrow></math>" + '.', 'مراجعة: الأسين مجموعهم n.']),
            F('BS212', 'Q2 B', '10 marks', 'In a survey of 1250 adults 55% said "too little". In a random sample of 12 adults, find the probability that exactly 9 say "too little".', [
              st('n = 12 (not 1250), p = 0.55, q = 0.45.', 'الـ n بـ 12 مش 1250، والـ p بـ 0.55، والـ q بـ 0.45.', "<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>9</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mfrac><mrow><mn>12</mn><mo form=\"postfix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">!</mo></mrow><mrow><mn>9</mn><mo form=\"postfix\" stretchy=\"false\">!</mo><mspace width=\"0.1667em\"></mspace><mn>3</mn><mo form=\"postfix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">!</mo></mrow></mfrac><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.55</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>9</mn></msup><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.45</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>3</mn></msup></mstyle></math></span>"),
              st('Compute.', 'احسب.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mo>=</mo><mn>220</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.0046054</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.091125</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mo>=</mo><mn>0.0923</mn></mrow></math>")]),
            F('23/24', 'Q1.16, 17', '2 marks', '20 aeroplanes; the chance that one fails to return is 5%. P(one plane does not return)? P(at most one returns)?', [
              st('n = 20, p = 0.05.', 'الـ n بـ 20 والـ p بـ 0.05.', "<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mn>20</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.05</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.95</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>19</mn></msup></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mn>0.3774</mn></mstyle></math></span>"),
              st('It is not listed: "none of these".', 'مش في الاختيارات: none of these.'),
              st('"At most one <b>returns</b>" is almost 0. If they meant "fails to return": 0.7358. Neither is listed.', 'الجملة at most one <b>return</b> احتمالها تقريبًا صفر. ولو قصدهم مايرجعش تبقى 0.7358. ولا واحدة موجودة.')]),
            V('n = 6, p = 0.4. Find P(exactly 2), P(at least one), the mean and σ.', [
              st('Exactly 2.', 'بالظبط 2.', "<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mn>15</mn><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.4</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>2</mn></msup><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.6</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>4</mn></msup></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mn>0.3110</mn></mstyle></math></span>"),
              st('At least one.', 'واحد على الأقل.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mn>1</mn><mo>−</mo><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.6</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>6</mn></msup><mo>=</mo><mn>0.9533</mn></mrow></math>"),
              st('Mean and σ.', 'المتوسط والـ σ.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>μ</mi><mo>=</mo><mn>2.4</mn><mo separator=\"true\">,</mo><mspace width=\"1em\"></mspace><mi>σ</mi><mo>=</mo><msqrt><mn>1.44</mn></msqrt><mo>=</mo><mn>1.2</mn></mrow></math>")])]} />`),
        page(html`
          <${H2}>${t('12. Poisson', 'النوع 12: الـ Poisson')}</${H2}>
          <${Prob} id="p-poi" tabs=${[
            R(['Find the average and its interval.', '<b>Change it</b> to the interval of the question.', "<math><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mfrac><mrow><msup><mi>μ</mi><mi>x</mi></msup><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mi>μ</mi></mrow></msup></mrow><mrow><mi>x</mi><mo form=\"postfix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">!</mo></mrow></mfrac></mrow></math>" + ', and ' + "<math><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mi>μ</mi></mrow></msup></mrow></math>" + '.', '"Fewer than two" is 0 and 1.'],
              ['هات المتوسط والفترة بتاعته.', '<b>حوّله</b> لفترة السؤال.', 'القانون: ' + "<math><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mfrac><mrow><msup><mi>μ</mi><mi>x</mi></msup><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mi>μ</mi></mrow></msup></mrow><mrow><mi>x</mi><mo form=\"postfix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">!</mo></mrow></mfrac></mrow></math>" + ' و ' + "<math><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mi>μ</mi></mrow></msup></mrow></math>" + '.', 'كلمة fewer than two يعني 0 و 1.']),
            F('Summer', 'Q1.21 to 23', '3 marks', 'Six people per hour use a teller machine. P(exactly six in an hour)? P(no one in 10 minutes)? P(one in 5 minutes)?', [
              st('One hour: μ = 6. True.', 'ساعة: المتوسط 6. صح.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mfrac><mrow><msup><mn>6</mn><mn>6</mn></msup><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup></mrow><mrow><mn>6</mn><mo form=\"postfix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">!</mo></mrow></mfrac><mo>=</mo><mn>0.1606</mn></mrow></math>"),
              st('10 minutes: μ = 1. The paper wrote 0.0024: False.', 'في 10 دقايق: المتوسط 1. والورقة كاتبة 0.0024: غلط.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>1</mn></mrow></msup><mo>=</mo><mn>0.3679</mn></mrow></math>"),
              st('5 minutes: μ = 0.5. The paper wrote 0.6065: False.', 'في 5 دقايق: المتوسط 0.5. والورقة كاتبة 0.6065: غلط.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mn>0.5</mn><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>0.5</mn></mrow></msup><mo>=</mo><mn>0.3033</mn></mrow></math>")]),
            F('BS212', 'Q1.22, 23', '2 marks', 'Five calls per hour on average. P(exactly three)? P(fewer than two)?', [
              st('The paper wrote 0.4014: False, digits swapped.', 'الورقة كاتبة 0.4014: غلط، الأرقام متبدلة.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mfrac><mrow><msup><mn>5</mn><mn>3</mn></msup><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>5</mn></mrow></msup></mrow><mrow><mn>3</mn><mo form=\"postfix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">!</mo></mrow></mfrac><mo>=</mo><mn>0.1404</mn></mrow></math>"),
              st('0 and 1. The paper wrote 0.2649: False.', 'يعني 0 و 1. والورقة كاتبة 0.2649: غلط.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>5</mn></mrow></msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1</mn><mo>+</mo><mn>5</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>0.0404</mn></mrow></math>")]),
            V('Four calls per hour. P(no call in 30 minutes)? P(at least two in 30 minutes)?', [
              st('30 minutes: μ = 2.', 'في 30 دقيقة: المتوسط 2.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>2</mn></mrow></msup><mo>=</mo><mn>0.1353</mn></mrow></math>"),
              st('At least two = 1 − P(0) − P(1).', 'اتنين على الأقل: اطرح أول احتمالين من 1.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mn>1</mn><mo>−</mo><mn>0.1353</mn><mo>−</mo><mn>0.2707</mn><mo>=</mo><mn>0.5940</mn></mrow></math>")])]} />`),
        page(html`
          <${H2}>${t('13. Stem and leaf (5 marks)', 'النوع 13: stem and leaf (5 درجات)')}</${H2}>
          <${Prob} id="p-stem" tabs=${[
            F('24/25', 'Q2 B', '5 marks', 'Construct a stem and leaf plot:<pre>12  23  27  25  15  30\n31  21  33  17  32  10</pre>', [
              st('Stem = tens, leaf = units. Write the leaves as they come.', 'الـ stem هو العشرات والـ leaf الآحاد. اكتب الـ leaves زي ما هي جاية.', '<pre>1 | 2 5 7 0\n2 | 3 7 5 1\n3 | 0 1 3 2</pre>'),
              st('Order each row.', 'رتّب كل صف.', '<pre>1 | 0 2 5 7\n2 | 1 3 5 7\n3 | 0 1 2 3</pre>'),
              st('Count: 4 + 4 + 4 = 12, like the data. Add a key: 1 | 0 means 10.', 'عد: 4 و 4 و 4 يبقى 12 زي البيانات. واكتب المفتاح: ' + L + '1 | 0' + E + ' يعني 10.')]),
            V('The same for:<pre>45  52  38  41  52  60\n39  47  55  41</pre>', [
              st('Order each row. A repeated value is written twice, and stem 6 has one leaf.', 'رتّب كل صف. القيمة المكررة تتكتب مرتين، والـ stem 6 فيه leaf واحدة.', '<pre>3 | 8 9\n4 | 1 1 5 7\n5 | 2 2 5\n6 | 0</pre>'),
              st('Count: 2 + 4 + 3 + 1 = 10.', 'عد: ' + L + '2 + 4 + 3 + 1 = 10' + E + '.')])]} />
          <${Grow} />
          <${Hand}>${t('forgot one leaf? the count tells you', 'نسيت leaf؟ العدد هيقولك')}</${Hand}>`),
        /* ── traps ── */
        page(html`
          <${H1}>${t('How a true or false item lies', 'جملة الصح والغلط بتكدب إزاي')}</${H1}>
          <${TB} head=${true} cols="1.15fr 1fr" rows=${[[t('the trick', 'الحيلة'), t('seen in the finals', 'ظهرت في الفاينالات')],
            [t('the variance called "standard deviation", or the opposite', 'التباين مكتوب standard deviation أو العكس'), '170.3; 2.4; 1.29'],
            [t('the condition turned round', 'الشرط مقلوب'), '0.36 = 18/50'],
            [t('"or" without subtracting', 'كلمة or من غير طرح'), '0.4807 = 25/52'],
            [t('the interval of time not changed', 'فترة الوقت ماتغيرتش'), '0.0024'],
            [t('one side instead of two', 'ناحية واحدة بدل اتنين'), '0.4962'],
            [t('digits in another order', 'أرقام متبدلة'), '0.4014 for 0.1404'],
            [t('k − 1 called k', 'الـ <bdi dir="ltr">k − 1</bdi> بدل k'), '"2 treatments"'],
            [t('data not ordered', 'بيانات من غير ترتيب'), 'median 20 for 12']]} />
          <${Hand} red=${true}>${t('so compute first, then read the number', 'يبقى احسب الأول، وبعدين بص على الرقم')}</${Hand}>`, t('Traps', 'الفخاخ')),
        page(html`
          <${Box} kind="pencil">${S('All these are False in the papers. <b>Why</b>? V = variance and s mixed, C = wrong condition or group, D = wrong definition.', 'كل دول غلط في الامتحانات. <b>ليه</b>؟ الـ V: تباين و s متلخبطين، والـ C: شرط أو مجموعة غلط، والـ D: تعريف غلط.')}
          <${Sort} id="s-why" bins=${[['V', t('variance / s', 'تباين / s')], ['C', t('condition', 'الشرط')], ['D', t('definition', 'التعريف')]]} items=${[['Countable values: a continuous random variable.', 2], ['np(1 − p) = 2.4, so σ = 2.4.', 0], ['P(Tall | Obese) = 18/50.', 1], ['F is a discrete distribution.', 2], ['The mean measures the spread.', 2], ['The variance is 1.29.', 0]]} /></${Box}>`),
        page(html`
          <${H2}>${t('"None of these" can be right', 'ساعات none of these هي الصح')}</${H2}>
          ${p('Final 2023/24: in <b>four</b> of the 24 choice questions the true value is not listed.', 'فاينل 2023/24: في <b>أربعة</b> من الـ 24 سؤال اختياري القيمة الصح مش موجودة.')}
          <${TB} head=${true} cols=".5fr 1.3fr 1fr" rows=${[['Q', t('asked', 'المطلوب'), t('true value', 'القيمة الصح')], ['4', t('second skewness coefficient', 'معامل الـ skewness التاني'), '−0.713'], ['16', t('one plane does not return', 'طيارة واحدة مارجعتش'), '0.3774'], ['17', t('at most one returns', 'واحدة بالكتير رجعت'), t('about 0 (or 0.7358)', 'تقريبًا 0 (أو 0.7358)')], ['22', t('test statistic', 'الـ test statistic'), 'z = −2.19']]} />
          ${p('−9.21 and −2.19 have the same digits: a probable misprint.', 'الـ <bdi dir="ltr">−9.21</bdi> والـ <bdi dir="ltr">−2.19</bdi> نفس الأرقام: غالبًا غلطة طباعة.')}
          ${watch('Compute, look at the list, and if your checked value is not there, choose "none of these" without fear.', 'احسب، وبص على الاختيارات، ولو قيمتك اللي راجعتها مش موجودة اختار none of these من غير خوف.')}`),
        page(html`
          <${H2}>${t('Items that can be argued', 'جمل عليها كلام')}</${H2}>
          ${p('No final has an official key. These follow the course definitions; know both sides.', 'مفيش مفتاح رسمي لأي فاينل. دي محلولة بتعريفات المادة، بس اعرف الناحيتين.')}
          ${kn([
            '<b>2024/25 item 2</b>: "a confidence interval gives the <b>probability</b> within which the parameter will lie". We say False: it gives values, the confidence <b>level</b> is the probability. Question banks often count it True.',
            '<b>BS110 item 9</b>: "the t parameters are the level of significance and df". False by the book: only df.',
            '<b>Midterm 2021/22</b>: "male or female is called mutually exclusive events". The official key says <b>False</b>, though the two events do exclude each other.',
            '<b>Midterm 2021/22 B</b>: a compound event has "one or more" outcomes. The official key says <b>True</b>; the lecture says more than one.',
            '<b>BS110 item 2</b>: read as 1/5 and 3/5 from a small photo, so False. If the two add to 1 it is True.'
          ], [
            '<b>فاينل 2024/25 جملة 2</b>: إن فترة الثقة بتدي <b>probability</b>. إحنا بنقول غلط: هي بتدي قيم، والاحتمال هو الـ confidence <b>level</b>. وفي بنوك أسئلة كتير بتتحسب صح.',
            '<b>فاينل BS110 جملة 9</b>: إن parameters الـ t هي level of significance والـ df. غلط حسب الكتاب: الـ df بس.',
            '<b>ميدتيرم 2021/22</b>: إن male or female اسمها mutually exclusive. المفتاح الرسمي <b>غلط</b>، مع إن الحدثين فعلًا مابيحصلوش مع بعض.',
            '<b>ميدتيرم 2021/22 نموذج B</b>: إن الـ compound فيه one or more. المفتاح الرسمي <b>صح</b>، والمحاضرة بتقول أكتر من واحد.',
            '<b>فاينل BS110 جملة 2</b>: مقروءة 1/5 و 3/5 من صورة صغيرة، يبقى غلط. ولو مجموعهم 1 تبقى صح.'
          ])}`),

        /* ── showdowns ── */
        page(html`
          <${Fireside} sub=${t('Tonight: Mutually Exclusive (L2) and Independent (L3).', 'الليلة: الـ Mutually Exclusive والـ Independent.')} />
          <${Chat} names=${['Exclusive', 'Independent']} lines=${A ? [
            [0, 'أنا وصاحبي عمرنا ما بنحصل مع بعض.'], [1, 'وأنا وصاحبي محدش فينا بيفرق مع التاني.'],
            [0, 'المشترك عندي <b>صفر</b>.'], [1, 'والمشترك عندي <b>حاصل ضرب</b> الاحتمالين.'],
            [0, 'معايا في or اجمع بس.'], [1, 'ومعايا في and اضرب بس.'],
            [0, 'يعني إحنا نفس الحاجة؟'], [1, 'لأ! لو إنت حصلت، صاحبك بقى <b>مستحيل</b>.']
          ] : [
            [0, 'My friend and I never happen together.'], [1, 'Mine does not care about me.'],
            [0, 'Our common part is <b>zero</b>.'], [1, 'Ours is the <b>product</b> of the two probabilities.'],
            [0, 'For "or", just add.'], [1, 'For "and", just multiply.'],
            [0, 'So we are the same?'], [1, 'No! If you happen, your friend becomes <b>impossible</b>.']
          ]} />`, t('Showdowns', 'مواجهات')),
        page(html`
          <${Interview} title=${t('z, t and F in one room', 'الـ z والـ t والـ F في أوضة واحدة')} sub=${t('Which of you do I call?', 'أنادي على مين فيكم؟')} lines=${A ? [
            ['المذيع', 'مين بيشتغل لما العينة كبيرة؟'],
            ['الـ z', 'أنا. أو لو σ معروفة حتى والعينة صغيرة. والنسب كمان عندي.'],
            ['المذيع', 'وإنت يا t؟'],
            ['الـ t', 'لما معاك s بس، والعينة أقل من 30، والمجتمع normal. وماتنساش الـ df: <bdi dir="ltr">n − 1</bdi>.'],
            ['المذيع', 'والـ F؟'],
            ['الـ F', 'لما يبقى فيه <b>تلات متوسطات أو أكتر</b>. ليا اتنين df، وعمري ما كنت سالب، وبرفض من اليمين بس.'],
            ['الـ z', 'أنا والـ t متماثلين. الـ F هو اللي مايل.']
          ] : [
            ['Head First', 'Who works when the sample is large?'],
            ['z', 'Me. Also when σ is known, even with a small sample. And I do the percentages.'],
            ['Head First', 'And you, t?'],
            ['t', 'When you have only s, n is under 30 and the population is normal. And do not forget df = n − 1.'],
            ['Head First', 'F?'],
            ['F', 'When there are <b>three or more means</b>. I have two degrees of freedom, I am never negative, and I reject on the right only.'],
            ['z', 't and I are symmetric. F is the skewed one.']
          ]} />`),
        page(html`
          <${H2}>${t('Who am I? The whole course', 'أنا مين؟ المادة كلها')}</${H2}>
          <${Match} id="who" left=${['Critical value', 'Sampling distribution', 'Mode', 'Null hypothesis', 'Sample space', 'Random variable']}
            right=${A ? ['بنفترضني صح لحد ما أتنفي', 'أكتر قيمة بتتكرر', 'النقطة اللي بيبدأ عندها الرفض', 'كل النواتج مع بعض', 'توزيع احتمالات لمقياس عينة', 'دالة بتدي رقم لكل ناتج']
              : ['Assumed true until declared false', 'The most frequent value', 'The point where rejection starts', 'All the outcomes together', 'The distribution of a sample statistic', 'A function: a number for each outcome']}
            answer=${[2, 4, 1, 0, 3, 5]} />`),

        /* ── exam corner ── */
        page(html`
          <${H2}>${t('Exam corner: definitions', 'ركن الامتحان: تعريفات')}</${H2}>
          ${exam(rq('c-def', [4, /^Arandomvariableisafunction/], [4, /^Themeanofadiscreterandomvariablemeasures/], [2, /^Aneventthatincludesoneofthefinal/]))}`, t('Exam corner', 'ركن الامتحان')),
        page(html`
          <${H2}>${t('Exam corner: cards, dice, coins', 'ركن الامتحان: كروت وزهر وعملات')}</${H2}>
          ${exam(rq('c-cd', [2, /ace,king,oraten/], [2, /kingofablacksuit/], [2, /number3bothtimes/]))}`),
        page(html`
          <${H2}>${t('Exam corner: random variables', 'ركن الامتحان: متغيرات عشوائية')}</${H2}>
          ${exam(rq('c-rv', [4, /Thevaluecsothat/], [4, /^Theexpectedvalueofadiscrete/]))}
          ${p('Another one: heads minus tails in three tosses. Its values are the numbers 3, 1, −1, −3, not a list of outcomes.', 'وواحدة كمان: عدد الـ heads ناقص الـ tails في 3 رميات. قيمها الأرقام <bdi dir="ltr">3, 1, −1, −3</bdi> مش قايمة نواتج.')}`),
        page(html`
          <${H2}>${t('Exam corner: vouchers', 'ركن الامتحان: الـ vouchers')}</${H2}>
          ${p('Midterm 2022/23: one of 10 vouchers has an error. Model A takes 20, Model B 15.', 'ميدتيرم 2022/23: واحد من كل 10 vouchers فيه غلطة. نموذج A خد 20، ونموذج B خد 15.')}
          <${TB} head=${true} cols="1.1fr 1fr 1fr" rows=${[['', 'n = 20', 'n = 15'], [t('none', 'ولا واحد'), '0.9²⁰ = 0.1216', '0.9¹⁵ = 0.2059'], [t('at least one', 'واحد على الأقل'), '0.8784', '0.7941'], [t('at most one', 'واحد بالكتير'), '0.3917', '0.5490'], [t('more than one', 'أكتر من واحد'), '0.6083', '0.4510'], ['np', '2', '1.5'], ['σ', '1.342', '1.162']]} />
          ${watch('Both papers put the value of "none" (0.1216, 0.2059) beside "at least one" or "at most one". False.', 'النموذجين حطوا قيمة "ولا واحد" (0.1216 و 0.2059) قدام at least one أو at most one. غلط.')}`),
        page(html`
          <${H2}>${t('Exam corner: means and spread', 'ركن الامتحان: المتوسط والتشتت')}</${H2}>
          ${exam(rq('c-ms', [6, /^Themeanandmedianofthemessages.*12,11,3,1/], [6, /^Thestandarddeviationforthefollowingsample6,8,1/], [6, /^Themedianforthefollowingdata7,10,12/]))}`),
        page(html`
          <${H2}>${t('Exam corner: errors in tests', 'ركن الامتحان: أخطاء الاختبارات')}</${H2}>
          ${exam(rq('c-ts', [9, /^Therejectionprobabilityofthenull/], [9, /^AtypeIIerrorismade/]))}`),
        page(html`
          <${H2}>${t('Read last: not in any paper yet', 'اقراهم في الآخر: لسه ماجوش')}</${H2}>
          ${p('In the lectures, but in none of the papers we have.', 'موجودين في المحاضرات، بس مش في أي ورقة معانا.')}
          <${TB} head=${true} cols=".85fr 1.5fr" rows=${[[t('idea', 'الفكرة'), t('what to remember', 'اللي تفتكره')],
            ['C.V.', "<math><mrow><mi>C</mi><mi>.</mi><mi>V</mi><mo>=</mo><mfrac><mi>s</mi><mover><mi>x</mi><mo stretchy=\"false\" class=\"chr-sml wbk-sml-acc\" style=\"math-depth:0;\">‾</mo></mover></mfrac><mo>×</mo><mn>100</mn></mrow></math>" + '<br>' + t('s = 4, mean 20: 20%', '<bdi dir="ltr">s = 4, mean 20: 20%</bdi>')],
            [t('quartiles', 'الـ quartiles'), t('positions ', 'المكان ') + "<math><mfrac><mrow><mi>n</mi><mo>+</mo><mn>1</mn></mrow><mn>4</mn></mfrac></math>" + t(' and ', ' و ') + "<math><mfrac><mrow><mn>3</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>n</mi><mo>+</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow><mn>4</mn></mfrac></math>"],
            [t('grouped mean', 'متوسط الجدول'), t('midpoint × frequency, add, divide by n', 'مركز الفئة × التكرار، اجمع واقسم على n')],
            [t('three kinds of probability', 'أنواع الاحتمال'), t('classical: count; empirical: past data; subjective: judgment', 'الـ classical بالعد، والـ empirical من الماضي، والـ subjective رأي')],
            [t('pie angle', 'زاوية الـ pie'), t('360° × relative freq.', 'التكرار النسبي × 360°')]]} />
          ${watch('One trap, Midterm 2021/22: "largest − smallest is called quartile". False: it is the range.', 'كلمة quartile جت مرة كفخ في ميدتيرم 2021/22: إن الأكبر ناقص الأصغر اسمه quartile. غلط: ده الـ range.')}`),
        /* ── the mock ── */
        page(html`
          <${H1}>${t('A full mock paper', 'امتحان تجريبي كامل')}</${H1}>
          ${p('<b>2 hours, 60 marks</b>, written by us on the shape of the real papers. It is not a real exam.', '<b>ساعتين و 60 درجة</b>، من تأليفنا على شكل الورق الحقيقي. ده مش امتحان حقيقي.')}
          <${TB} head=${true} cols=".5fr 1.7fr .6fr" rows=${[['Q', t('parts', 'الأجزاء'), t('marks', 'درجات')], ['1', t('20 True or False', '20 صح وغلط'), '20'], ['2 A', t('a normal probability', 'احتمال normal'), '5'], ['2 B', t('a stem and leaf plot', 'رسمة stem and leaf'), '5'], ['2 C', 'Bayes', '10'], ['3 A', t('the missing probability', 'الاحتمال الناقص'), '10'], ['3 B', t('a test of a mean', 'اختبار متوسط'), '10']]} />
          <${Talk} who="clock">${X('Pen, paper, calculator. 40 minutes for Q1, 70 for the rest, 10 to review. Do not open an answer before you write yours.', 'ورقة وقلم وآلة حاسبة. 40 دقيقة لأول سؤال، و 70 للباقي، و 10 للمراجعة. وماتفتحش إجابة قبل ما تكتب إجابتك.')}</${Talk}>
          <${Hand}>${t('table: areas from 0 to z are given', 'مساحات الجدول من 0 لـ z مكتوبة')}</${Hand}>`, t('The mock paper', 'الامتحان التجريبي')),
        page(html`
          <${H2}>${t('Mock Q1: items 1 to 5', 'التجريبي سؤال 1: من 1 لـ 5')}</${H2}>
          ${p('Items 3 to 5: a sample 12, 15, 9, 15, 19.', 'الجمل من 3 لـ 5 على العينة <bdi dir="ltr">12, 15, 9, 15, 19</bdi>.')}
          ${mock('m1', [
            mk('The probability of a sure event is 1.', true, 'A sure event always happens, and an impossible event has probability 0.', 'الحدث المؤكد دايمًا بيحصل، والمستحيل احتماله 0.'),
            mk('The mode is the middle value of the ordered data.', false, 'That is the median. The mode is the most frequent value.', 'ده الـ median. والـ mode هو الأكتر تكرارًا.'),
            mk('The mean of the sample is 14.', true, 'The sum is 70 and 70 ÷ 5 = 14.', 'المجموع 70، واقسم على 5 يبقى 14.'),
            mk('The median of the sample is 9.', false, '9 is in the middle before ordering. Ordered: 9, 12, 15, 15, 19, so it is 15.', 'الرقم 9 في النص قبل الترتيب. بعد الترتيب <bdi dir="ltr">9, 12, 15, 15, 19</bdi> يبقى 15.'),
            mk('The standard deviation of the sample is 14.', false, 'The squares add to 56 and 56 ÷ 4 = 14 is the variance. s = 3.74.', 'مجموع المربعات 56، و <bdi dir="ltr">56 ÷ 4 = 14</bdi> ده التباين. والـ s بـ 3.74.')])}`),
        page(html`
          <${H2}>${t('Mock Q1: items 6 to 9', 'التجريبي سؤال 1: من 6 لـ 9')}</${H2}>
          ${pre('120 employees\n        Drives  No car  Total\nMen       40      20      60\nWomen     24      36      60\nTotal     64      56     120')}
          ${mock('m2', [
            mk('P(drives) = 0.533', true, 'The column total over all: 64 ÷ 120 = 0.533.', 'مجموع العمود على الكل: <bdi dir="ltr">64 ÷ 120 = 0.533</bdi>.'),
            mk('P(woman and drives) = 0.40', false, '"And" divides by all: 24 ÷ 120 = 0.20. 0.40 is P(drives | woman) = 24/60.', 'كلمة and بتتقسم على الكل: <bdi dir="ltr">24 ÷ 120 = 0.20</bdi>. والـ 0.40 دي بشرط إنها ست.'),
            mk('P(drives | man) = 0.667', true, 'Divide by the 60 men: 40 ÷ 60 = 0.667.', 'اقسم على الـ 60 راجل: <bdi dir="ltr">40 ÷ 60 = 0.667</bdi>.'),
            mk('P(man or drives) = 0.70', true, '(60 + 64 − 40) ÷ 120 = 84 ÷ 120 = 0.70.', 'اجمع واطرح المشترك: <bdi dir="ltr">(60 + 64 − 40) ÷ 120 = 0.70</bdi>.')])}`),
        page(html`
          <${H2}>${t('Mock Q1: items 10 to 14', 'التجريبي سؤال 1: من 10 لـ 14')}</${H2}>
          ${p('10, 11: a test of 20 questions, 4 choices each, all guessed. 13, 14: 64 boxes, mean 500 g, s = 16 g.', 'جملة 10 و 11: امتحان 20 سؤال بـ 4 اختيارات وكله تخمين. و 13 و 14: عينة 64 علبة، متوسطها 500 جرام والـ s بـ 16.')}
          ${mock('m3', [
            mk('The mean number of right answers is 5.', true, 'p = 1/4, so np = 20 × 0.25 = 5.', 'الـ p ربع، يبقى <bdi dir="ltr">np = 20 × 0.25 = 5</bdi>.'),
            mk('Its standard deviation is 3.75.', false, 'npq = 3.75 is the variance. The root is 1.94.', 'الـ npq بـ 3.75 وده التباين. والجذر 1.94.'),
            mk('3 calls arrive per hour. P(no call in 20 minutes) = 0.0498', false, '20 minutes: μ = 1, so 0.3679. 0.0498 is for a whole hour.', 'في 20 دقيقة المتوسط 1، يبقى 0.3679. والـ 0.0498 لساعة كاملة.'),
            mk('The 95% (z = 1.96) interval is 496.08 to 503.92.', true, 'E = 1.96 × 16 ÷ 8 = 3.92, and the middle is 500.', 'الخطأ <bdi dir="ltr">1.96 × 16 ÷ 8 = 3.92</bdi>، ونص الفترة 500.'),
            mk('The point estimate of μ is 16.', false, 'The point estimate of μ is the sample mean, 500.', 'التقدير هو متوسط العينة، يعني 500.')])}`),
        page(html`
          <${H2}>${t('Mock Q1: items 15 to 20', 'التجريبي سؤال 1: من 15 لـ 20')}</${H2}>
          ${pre('Source    SS   df   MS   F\nBetween   120  ..   40   ..\nWithin    ..   ..   ..\nTotal     440  43')}
          ${mock('m4', [
            mk('SSW = 320', true, '440 − 120 = 320.', 'اطرح <bdi dir="ltr">440 − 120 = 320</bdi>.'),
            mk('MSW = 10', false, 'df between = 120 ÷ 40 = 3, within = 40, so 320 ÷ 40 = 8.', 'الـ df فوق 3، وتحت 40، يبقى <bdi dir="ltr">320 ÷ 40 = 8</bdi>.'),
            mk('F = 5', true, '40 ÷ 8 = 5.', 'اقسم <bdi dir="ltr">40 ÷ 8 = 5</bdi>.'),
            mk('There are 3 treatments.', false, 'k − 1 = 3, so k = 4.', 'الـ <bdi dir="ltr">k − 1 = 3</bdi> يبقى المجموعات 4.'),
            mk('There are 43 values.', false, 'n − 1 = 43, so n = 44.', 'الـ <bdi dir="ltr">n − 1 = 43</bdi> يبقى القيم 44.'),
            mk('Critical F = 2.84: reject the null hypothesis.', true, '5 is greater than 2.84: right tail, reject.', 'الـ 5 أكبر من 2.84: طرف يمين، ارفض.')])}`),
        page(html`
          <${H2}>${t('Mock Q2 A and B', 'التجريبي سؤال 2: A و B')}</${H2}>
          <${Prob} id="mk2" tabs=${[
            V('Weights are normal with mean 60 and standard deviation 4. Find P(56 < X < 66). (5 marks)<br>Table: 1.0 gives .3413, 1.5 gives .4332.', [
              st('Change both.', 'حوّل الاتنين.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>z</mi><mn>1</mn></msub><mo>=</mo><mfrac><mrow><mn>56</mn><mo>−</mo><mn>60</mn></mrow><mn>4</mn></mfrac><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>1</mn></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>z</mi><mn>2</mn></msub><mo>=</mo><mfrac><mrow><mn>66</mn><mo>−</mo><mn>60</mn></mrow><mn>4</mn></mfrac><mo>=</mo><mn>1.5</mn></mrow></math>"),
              st('Two sides of the mean: add.', 'ناحيتين: اجمع.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mn>0.3413</mn><mo>+</mo><mn>0.4332</mn><mo>=</mo><mn>0.7745</mn></mrow></math>")], '2 A'),
            V('Draw a stem and leaf plot (5 marks):<pre>34  21  45  28  40  33\n26  47  39  21  42  30</pre>', [
              st('Leaves as they come.', 'الـ leaves زي ما هي جاية.', '<pre>2 | 1 8 6 1\n3 | 4 3 9 0\n4 | 5 0 7 2</pre>'),
              st('Ordered. 4 + 4 + 4 = 12.', 'بالترتيب. والعدد ' + L + '4 + 4 + 4 = 12' + E + '.', '<pre>2 | 1 1 6 8\n3 | 0 3 4 9\n4 | 0 2 5 7</pre>')], '2 B')]} />`),
        page(html`
          <${H2}>${t('Mock Q2 C (10 marks)', 'التجريبي سؤال 2: C (10 درجات)')}</${H2}>
          <${Prob} id="mk2c" tabs=${[
            V('Supplier A gives 50% of the parts, B 30%, C 20%. The defective percentages are 2%, 3% and 8%. A part is defective. Which supplier is the most likely source, and with what probability?', [
              st('Multiply for each one.', 'اضرب لكل واحد.', "<math><mrow><mn>0.5</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.02</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>0.010</mn></mrow></math>", "<math><mrow><mn>0.3</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.03</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>0.009</mn></mrow></math>", "<math><mrow><mn>0.2</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.08</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>0.016</mn></mrow></math>"),
              st('Add.', 'اجمع.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>D</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>0.035</mn></mrow></math>"),
              st('The largest product is C.', 'أكبر حاصل ضرب هو C.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>C</mi><mi>|</mi><mi>D</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mfrac><mn>0.016</mn><mn>0.035</mn></mfrac><mo>=</mo><mn>0.457</mn></mrow></math>"),
              st('Check: 0.286 + 0.257 + 0.457 = 1.', 'مراجعة: ' + L + '0.286 + 0.257 + 0.457 = 1' + E + '.')], '2 C')]} />
`),
        page(html`
          <${H2}>${t('Mock Q3 (20 marks)', 'التجريبي سؤال 3 (20 درجة)')}</${H2}>
          <${Prob} id="mk3" tabs=${[
            V('A die is not fair: 6 is three times as likely as each of the other five faces. Find P(6) and P(an even number). (10 marks)', [
              st('Each of the five is x, and 6 is 3x.', 'كل واحد من الخمسة x، والـ 6 بـ 3x.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mn>5</mn><mi>x</mi><mo>+</mo><mn>3</mn><mi>x</mi><mo>=</mo><mn>1</mn><mtext> </mtext><mo stretchy=\"false\">⇒</mo><mtext> </mtext><mi>x</mi><mo>=</mo><mfrac><mn>1</mn><mn>8</mn></mfrac></mrow></math>"),
              st('Six.', 'احتمال الـ 6.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>6</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mfrac><mn>3</mn><mn>8</mn></mfrac><mo>=</mo><mn>0.375</mn></mrow></math>"),
              st('Even: 2, 4 and 6. Not 1/2 here.', 'الزوجي: 2 و 4 و 6. ومش نص هنا.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>x</mi><mo>+</mo><mi>x</mi><mo>+</mo><mn>3</mn><mi>x</mi><mo>=</mo><mfrac><mn>5</mn><mn>8</mn></mfrac><mo>=</mo><mn>0.625</mn></mrow></math>")], '3 A'),
            V('A company claims that the mean delivery time is at most 30 minutes. 64 deliveries: mean 31.5, s = 4.8. Test the claim at α = 0.01 (z = 2.33). (10 marks)', [
              st('Right-tailed.', 'طرف يمين.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>H</mi><mn>0</mn></msub><mo lspace=\"0.2222em\" rspace=\"0.2222em\">:</mo><mi>μ</mi><mo>≤</mo><mn>30</mn><mspace width=\"1em\"></mspace><msub><mi>H</mi><mn>1</mn></msub><mo lspace=\"0.2222em\" rspace=\"0.2222em\">:</mo><mi>μ</mi><mo>&gt;</mo><mn>30</mn></mrow></math>"),
              st('n = 64 > 30: z. Reject if z > 2.33.', 'العينة 64: يبقى z. وارفض لو أكبر من 2.33.'),
              st('Test statistic.', 'احسب الـ z.', "<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mi>z</mi></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mfrac><mrow><mn>31.5</mn><mo>−</mo><mn>30</mn></mrow><mrow><mn>4.8</mn><mi>/</mi><msqrt><mn>64</mn></msqrt></mrow></mfrac></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mfrac><mn>1.5</mn><mn>0.6</mn></mfrac></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mn>2.5</mn></mstyle></math></span>"),
              st('2.5 > 2.33: <b>reject</b> ' + "<math><msub><mi>H</mi><mn>0</mn></msub></math>" + '. There is evidence that the mean is more than 30 minutes.', 'الـ 2.5 أكبر من 2.33: <b>ارفض</b> ' + "<math><msub><mi>H</mi><mn>0</mn></msub></math>" + '. فيه دليل إن المتوسط أكبر من 30 دقيقة.')], '3 B')]} />`),
        page(html`
          <${H2}>${t('Mark yourself', 'صحّح لنفسك')}</${H2}>
          <${TB} head=${true} cols="1fr 1.6fr" rows=${[[t('you lost marks in', 'خسرت درجات في'), t('go back to', 'ارجع لـ')], [t('items 1 to 5', 'الجمل 1 لـ 5'), t('L6 and its worked list', 'محاضرة 6 والأرقام المحلولة')], [t('items 6 to 9', 'الجمل 6 لـ 9'), t('problem 2, contingency table', 'النوع 2، الـ contingency table')], [t('items 10 to 12', 'الجمل 10 لـ 12'), t('problems 11 and 12', 'النوع 11 و 12')], [t('items 13, 14', 'الجملتين 13 و 14'), t('problem 10, intervals', 'النوع 10، فترات الثقة')], [t('items 15 to 20', 'الجمل 15 لـ 20'), t('problem 6, ANOVA', 'النوع 6، ANOVA')], ['Q2', t('problems 8, 13 and 3', 'النوع 8 و 13 و 3')], ['Q3', t('problems 1 and 4', 'النوع 1 و 4')]]} />
          <${Talk} who="lens">${X('True items: 1, 3, 6, 8, 9, 10, 13, 15, 17 and 20. Ten of twenty, one mark each.', 'الجمل الصح: 1 و 3 و 6 و 8 و 9 و 10 و 13 و 15 و 17 و 20. يعني عشرة من عشرين، وكل واحدة بدرجة.')}</${Talk}>`),

        /* ── exam day, bullets, end ── */
        page(html`
          <${H2}>${t('Exam day: 120 minutes, 60 marks', 'يوم الامتحان: 120 دقيقة و 60 درجة')}</${H2}>
          ${p('Our plan, on the shape of final 2024/25 (20 + 20 + 20).', 'خطة من عندنا على شكل فاينل 2024/25: 20 و 20 و 20.')}
          <div className="hf-statF-plan hf-in">${(A ? [
            ['<bdi>0–5</bdi>', '<b>اقرا الورقة كلها</b> وعلّم على الكلمات: given و at least و mean of.'],
            ['<bdi>5–45</bdi>', '<b>الصح والغلط (20)</b>: دقيقتين للجملة. كمّل جدول ANOVA كله مرة واحدة قبل أسئلته.'],
            ['<bdi>45–110</bdi>', '<b>المقالي (40)</b>: دقيقة ونص للدرجة. ابدأ بالرقم الناقص والعينات.'],
            ['<bdi>110–120</bdi>', '<b>مراجعة</b>: نص الفترة، ومجموع الاحتمالات، والجذر.']
          ] : [
            ['0–5', '<b>Read the whole paper</b> and mark the words: given, at least, mean of.'],
            ['5–45', '<b>True or False (20)</b>: two minutes each. Complete the ANOVA table once, before its items.'],
            ['45–110', '<b>Written (40)</b>: a minute and a half a mark. Start with the missing number and the samples.'],
            ['110–120', '<b>Review</b>: the middle of the interval, sums of probabilities, square roots.']
          ]).map((r, i) => html`<div key=${i}><b className="m" style=${{ fontSize: '13.5px' }}>${T(r[0])}</b><p>${T(r[1])}</p></div>`)}</div>
          ${watch('Last look: a probability above 1? A negative variance or F? Both are impossible, so something slipped.', 'آخر بصة: احتمال أكبر من 1؟ أو تباين أو F سالب؟ مستحيل، يبقى فيه غلطة.')}`, t('Exam day', 'يوم الامتحان')),
        page(html`
          <${Bullets} items=${A ? [
            'احتمال من جدول: على الكل. ولو فيه given: على المجموعة بس.',
            'كلمة or: اجمع واطرح المشترك.',
            'واحد على الأقل = 1 ناقص ولا واحد.',
            'الـ Bayes: اضرب لكل سبب، اجمع، اقسم.',
            'الرقم الناقص: سمّيه x والمجموع 1.',
            'الـ mean: ' + "<math><mrow><mo movablelimits=\"false\">∑</mo><mi>x</mi><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>" + '، والتباين: ' + "<math><mrow><mo movablelimits=\"false\">∑</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>−</mo><msup><mi>μ</mi><mn>2</mn></msup></mrow></math>" + '.',
            'الـ binomial: ' + "<math><mrow><mi>n</mi><mi>p</mi></mrow></math>" + ' و ' + "<math><mrow><mi>n</mi><mi>p</mi><mi>q</mi></mrow></math>" + '. والـ Poisson: المتوسط = التباين = μ.',
            'الـ median: رتّب الأول. والعينة: اقسم على <bdi dir="ltr">n − 1</bdi>.'
          ] : [
            'From a table: divide by all. "Given": divide by that group only.',
            '"Or": add, subtract the common part.',
            'At least one = 1 − none.',
            'Bayes: multiply for each cause, add, divide.',
            'Missing number: call it x; the sum is 1.',
            'Mean ' + "<math><mrow><mo movablelimits=\"false\">∑</mo><mi>x</mi><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>" + ', variance ' + "<math><mrow><mo movablelimits=\"false\">∑</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mi>P</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>−</mo><msup><mi>μ</mi><mn>2</mn></msup></mrow></math>" + '.',
            'Binomial ' + "<math><mrow><mi>n</mi><mi>p</mi></mrow></math>" + ', ' + "<math><mrow><mi>n</mi><mi>p</mi><mi>q</mi></mrow></math>" + '. Poisson: mean = variance = μ.',
            'Median: order first. Sample variance: divide by n − 1.'
          ]} />`, t('Bullet points', 'الخلاصة')),
        page(html`
          <${Bullets} items=${A ? [
            'واحد بس: اقسم على ' + "<math><mi>σ</mi></math>" + '. متوسط عينة: على ' + "<math><mrow><mi>σ</mi><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></math>" + '.',
            'الجدول من 0 لـ z: الطرف <bdi dir="ltr">0.5 − A</bdi>، وأكتر من النص <bdi dir="ltr">0.5 + A</bdi>.',
            'متوسط متوسطات العينات = متوسط المجتمع.',
            'فترة الثقة: ' + "<math><mrow><mover><mi>x</mi><mo stretchy=\"false\" class=\"chr-sml wbk-sml-acc\" style=\"math-depth:0;\">‾</mo></mover><mo>±</mo><mi>z</mi><mfrac><mi>σ</mi><msqrt><mi>n</mi></msqrt></mfrac></mrow></math>" + ' ونصها ' + "<math><mover><mi>x</mi><mo stretchy=\"false\" class=\"chr-sml wbk-sml-acc\" style=\"math-depth:0;\">‾</mo></mover></math>" + '.',
            'العلامة اللي فيها = بتروح لـ ' + "<math><msub><mi>H</mi><mn>0</mn></msub></math>" + '، والـ ' + "<math><msub><mi>H</mi><mn>1</mn></msub></math>" + ' بتحدد الطرف.',
            'لو σ معروفة أو العينة أكبر من 30: z. غير كده t.',
            'الـ ANOVA: الـ SS والـ df بيتجمعوا، والـ ' + "<math><mrow><mi>F</mi><mo>=</mo><mfrac><mrow><mi>M</mi><mi>S</mi><mi>B</mi></mrow><mrow><mi>M</mi><mi>S</mi><mi>W</mi></mrow></mfrac></mrow></math>" + '.',
            'ارفض لو المحسوبة عدّت الحرجة ناحية الطرف.'
          ] : [
            'One item: divide by ' + "<math><mi>σ</mi></math>" + '. A sample mean: by ' + "<math><mrow><mi>σ</mi><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></math>" + '.',
            'Table from 0 to z: tail 0.5 − A, more than half 0.5 + A.',
            'Mean of the sample means = population mean.',
            'Interval ' + "<math><mrow><mover><mi>x</mi><mo stretchy=\"false\" class=\"chr-sml wbk-sml-acc\" style=\"math-depth:0;\">‾</mo></mover><mo>±</mo><mi>z</mi><mfrac><mi>σ</mi><msqrt><mi>n</mi></msqrt></mfrac></mrow></math>" + ', middle ' + "<math><mover><mi>x</mi><mo stretchy=\"false\" class=\"chr-sml wbk-sml-acc\" style=\"math-depth:0;\">‾</mo></mover></math>" + '.',
            'The sign with = goes to ' + "<math><msub><mi>H</mi><mn>0</mn></msub></math>" + '; ' + "<math><msub><mi>H</mi><mn>1</mn></msub></math>" + ' names the tail.',
            'σ known or n > 30: z. Otherwise t with df = n − 1.',
            'ANOVA: SS and df add up; ' + "<math><mrow><mi>F</mi><mo>=</mo><mfrac><mrow><mi>M</mi><mi>S</mi><mi>B</mi></mrow><mrow><mi>M</mi><mi>S</mi><mi>W</mi></mrow></mfrac></mrow></math>" + '; k = df + 1.',
            'Reject when the statistic passes the critical value on the side of the tail.'
          ]} />`),
        { el: html`
          <div className="hf-end">
            <${H1}>${t('You made it through the whole course!', 'خلّصت المادة كلها!')}</${H1}>
            <${Talk} who="dice">${t('Read the words, name the method, then touch the numbers.', 'اقرا الكلام، وسمّي الطريقة، وبعدين المس الأرقام.')}</${Talk}>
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
