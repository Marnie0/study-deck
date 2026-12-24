// Head First final revision for Computer Graphics (built on hf.js), English + Egyptian Arabic, same pages in both.
// Every trace, pixel, matrix and clipped point is computed here with the rules of the slides: Round(y) = Floor(0.5 + y), d = 0 goes to NE, P = 0 goes to y + 1, column vectors, codes T B R L.
(function () {
  const H = window.HF; H.chapters.cg = H.chapters.cg || {};
  const { html, T } = H.K; const { useState, useEffect } = React; const calm = H.K.calm;
  const useAr = () => H.K.useKit().lang === 'ar';
  const tt = (ar, en, a) => ar ? a : en;

  if (!document.getElementById('hf-css-cgF')) {
    const s = document.createElement('style'); s.id = 'hf-css-cgF';
    s.textContent = `
.hfb{ --cgF-1:#2563EB; --cgF-2:#7C3AED; --cgF-3:#0E8F62; --cgF-4:#C26A06; }
@media (prefers-color-scheme: dark){ :root:not([data-theme="light"]) .hfb{ --cgF-1:#82A8FF; --cgF-2:#BC9BF7; --cgF-3:#55D3A6; --cgF-4:#F5B358; } }
:root[data-theme="dark"] .hfb{ --cgF-1:#82A8FF; --cgF-2:#BC9BF7; --cgF-3:#55D3A6; --cgF-4:#F5B358; }
.hfb .hf-cgF-src{ font:700 13px/1.2 var(--body); color:var(--graphite); margin:0; }
.hfb .hf-cgF-rd{ display:grid; gap:2px; }
.hfb .hf-cgF-rd .rw{ display:grid; grid-template-columns:24px 1fr auto; gap:7px; align-items:center; padding:1px 0; border-bottom:1px dotted var(--faint); }
.hfb .hf-cgF-n{ width:23px; height:23px; border-radius:50%; display:inline-grid; place-items:center; font:800 13px/1 var(--body); color:var(--paper); flex:none; }
.hfb .hf-cgF-g1{ background:var(--cgF-1); } .hfb .hf-cgF-g2{ background:var(--cgF-2); } .hfb .hf-cgF-g3{ background:var(--cgF-3); } .hfb .hf-cgF-g4{ background:var(--cgF-4); }
.hfb .hf-cgF-rd .nm{ font:600 13.5px/1.2 var(--body); color:var(--ink); }
.hfb .hf-cgF-rd .bt{ display:flex; gap:3px; }
.hfb .hf-cgF-rd .bt button{ font:700 13px/1 var(--body); height:24px; padding:0 7px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-cgF-rd .bt button.k0[aria-pressed="true"]{ background:var(--hf-red); border-color:var(--hf-red); color:var(--paper); }
.hfb .hf-cgF-rd .bt button.k1[aria-pressed="true"]{ background:var(--cgF-4); border-color:var(--cgF-4); color:var(--paper); }
.hfb .hf-cgF-rd .bt button.k2[aria-pressed="true"]{ background:var(--ok); border-color:var(--ok); color:var(--paper); }
.hfb .hf-cgF-steps{ display:grid; gap:4px; }
.hfb .hf-cgF-steps p{ margin:0; display:grid; grid-template-columns:22px 1fr; gap:7px; font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-cgF-steps p > b:first-child{ font:800 15px/1.2 var(--body); color:var(--hf-k); }
.hfb .hf-cgF-map{ position:relative; height:226px; }
.hfb .hf-cgF-map svg{ position:absolute; left:0; top:0; width:100%; height:100%; overflow:visible; }
.hfb .hf-cgF-stop{ position:absolute; transform:translateX(-50%); width:80px; display:flex; flex-direction:column; align-items:center; gap:3px; background:none; border:0; padding:0; cursor:pointer; color:var(--ink); }
.hfb .hf-cgF-stop .hf-cgF-n{ width:31px; height:31px; font-size:14.5px; border:3px solid var(--paper); box-shadow:0 0 0 2px var(--hf-line); transition:transform .25s; }
.hfb .hf-cgF-stop.on .hf-cgF-n{ transform:scale(1.2); box-shadow:0 0 0 3px var(--hf-line); }
@keyframes hf-cgF-pulse{ 50%{ box-shadow:0 0 0 7px color-mix(in srgb, var(--hf-k) 25%, transparent); } }
.hfb .hf-cgF-stop > span:last-child{ font:600 13px/1.12 var(--body); text-align:center; }
.hfb .hf-cgF-stop.on > span:last-child{ font-weight:800; }
.hfb .hf-cgF-card{ border:2px solid var(--hf-line); border-radius:9px; padding:8px 10px; height:158px; overflow:hidden; background:var(--paper); box-shadow:4px 4px 0 var(--hf-grey2); }
.hfb .hf-cgF-card .hd{ display:flex; align-items:center; gap:7px; margin:0 0 4px; font:800 15px/1.15 var(--body); color:var(--ink); }
.hfb .hf-cgF-card .lb{ font:700 13px/1.2 var(--body); text-transform:uppercase; letter-spacing:.05em; color:var(--graphite); margin:0; }
.hfb .hf-cgF-card .tx{ font-size:14px; line-height:1.33; margin:2px 0 0; color:var(--ink); }
.hfb .hf-cgF-card .pp{ font:700 13px/1.2 var(--body); color:var(--hf-k); margin:4px 0 0; }
.hfb .hf-cgF-legend{ display:flex; flex-wrap:wrap; gap:4px 10px; }
.hfb .hf-cgF-legend span{ display:inline-flex; align-items:center; gap:5px; font:600 13px/1.1 var(--body); color:var(--ink); }
.hfb .hf-cgF-legend i{ width:11px; height:11px; border-radius:50%; display:inline-block; }
.hfb .hf-cgF-tabs{ display:flex; gap:4px; flex-wrap:wrap; }
.hfb .hf-cgF-tabs button{ flex:1 1 0; min-width:0; min-height:32px; padding:3px 6px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); font:700 13px/1.1 var(--body); cursor:pointer; }
.hfb .hf-cgF-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-cgF-tabs button.dn{ border-color:var(--ok); }
.hfb .hf-cgF-dots{ display:flex; justify-content:space-between; gap:3px; padding:4px 2px; }
.hfb .hf-cgF-dots .hf-cgF-n{ opacity:.22; transition:opacity .3s, transform .3s; }
.hfb .hf-cgF-dots .hf-cgF-n.on{ opacity:1; transform:scale(1.12); }
.hfb .hf-cgF-chain{ display:grid; gap:5px; }
.hfb .hf-cgF-chain p{ margin:0; font-size:14px; line-height:1.32; color:var(--ink); padding:5px 9px; border-left:4px solid var(--hf-k); background:var(--hf-grey); border-radius:0 6px 6px 0; }
.hfb .hf-cgF-bar{ display:flex; height:30px; border:2px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-cgF-bar span{ display:grid; place-items:center; font:800 13px/1 var(--body); color:var(--paper); border-left:2px solid var(--paper); white-space:nowrap; overflow:hidden; }
.hfb .hf-cgF-bar span:first-child{ border-left:0; }
.hfb .hf-cgF-qs{ display:grid; gap:5px; }
.hfb .hf-cgF-qs > div{ display:grid; grid-template-columns:50px 1fr; gap:8px; align-items:start; border-bottom:1px dotted var(--faint); padding-bottom:4px; }
.hfb .hf-cgF-qs b.q{ font:800 14px/1.2 var(--body); color:var(--hf-k); }
.hfb .hf-cgF-qs p{ margin:0; font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-cgF-qs p small{ display:block; font-size:13px; color:var(--graphite); line-height:1.3; }
.hfb .hf-cgF-hot{ display:grid; gap:3px; }
.hfb .hf-cgF-hot > div{ display:grid; grid-template-columns:18px 1fr 118px; gap:6px; align-items:center; }
.hfb .hf-cgF-hot .r{ font:800 13px/1 var(--body); color:var(--graphite); text-align:center; }
.hfb .hf-cgF-hot .nm{ font:600 13.5px/1.15 var(--body); color:var(--ink); }
.hfb .hf-cgF-hot .nm small{ font:600 13px/1 var(--body); color:var(--graphite); margin-left:4px; }
.hfb .hf-cgF-hot .bx{ display:flex; align-items:center; gap:4px; }
.hfb .hf-cgF-hot .tr{ flex:none; width:58px; height:13px; background:var(--hf-grey2); border-radius:3px; display:flex; overflow:hidden; }
@keyframes hf-cgF-grow{ from{ transform:scaleX(0); } }
.hfb .hf-cgF-hot .v{ font:800 13px/1 var(--body); color:var(--ink); min-width:18px; }
.hfb .hf-cgF-hot .m{ font:600 13px/1 var(--body); color:var(--graphite); white-space:nowrap; }
.hfb .hf-cgF-hot .sep{ grid-column:1 / -1; border-top:1.5px dashed var(--faint); margin:2px 0; height:0; }
.hfb .hf-cgF-kn{ display:grid; gap:4px; }
.hfb .hf-cgF-kn p{ margin:0; font-size:14px; line-height:1.31; color:var(--ink); padding:3px 0 3px 9px; border-left:3px solid var(--hf-k); }
.hfb .hf-cgF-kn p b{ font-weight:700; }
.hfb .hf-cgF-kn p.ly{ border-left-style:dashed; }
.hfb .hf-cgF-chips{ display:flex; flex-wrap:wrap; gap:4px; }
.hfb .hf-cgF-chips button{ font:600 13px/1.1 var(--body); min-height:30px; padding:4px 8px; border-radius:99px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-cgF-chips button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-cgF-chips button.ok{ background:var(--ok); border-color:var(--ok); color:var(--paper); }
.hfb .hf-cgF-chips button.no{ background:var(--hf-red); border-color:var(--hf-red); color:var(--paper); }
.hfb .hf-cgF-chips button.miss{ border-color:var(--ok); border-style:dashed; }
.hfb .hf-cgF-or{ display:grid; gap:6px; }
.hfb .hf-cgF-or .slots{ display:grid; gap:4px; counter-reset:o; }
.hfb .hf-cgF-or .slots > span{ min-height:32px; display:flex; align-items:center; gap:7px; border:1.5px dashed var(--faint); border-radius:7px; padding:4px 8px; font:600 13.5px/1.25 var(--body); color:var(--ink); }
.hfb .hf-cgF-or .slots > span::before{ counter-increment:o; content:counter(o); flex:none; width:20px; height:20px; border-radius:50%; background:var(--hf-grey2); display:grid; place-items:center; font:800 12px/1 var(--body); }
.hfb .hf-cgF-or .slots > span.f{ border-style:solid; border-color:var(--hf-line); }
.hfb .hf-cgF-or .slots > span.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 11%, var(--paper)); }
.hfb .hf-cgF-or .slots > span.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 9%, var(--paper)); }
.hfb .hf-cgF-meth{ border:2px solid var(--hf-k); border-radius:9px; padding:8px 10px; background:color-mix(in srgb, var(--hf-k) 6%, var(--paper)); }
.hfb .hf-cgF-meth h5{ margin:0 0 4px; font:800 14px/1.1 var(--body); text-transform:uppercase; letter-spacing:.06em; color:var(--hf-k); }
.hfb .hf-cgF-meth ol{ margin:0; padding-left:1.2em; }
.hfb .hf-cgF-meth li{ font-size:14px; line-height:1.32; margin:0 0 2px; color:var(--ink); }
.hfb .hf-cgF-plan{ display:grid; gap:4px; }
.hfb .hf-cgF-plan > div{ display:grid; grid-template-columns:58px 1fr; gap:8px; align-items:center; }
.hfb .hf-cgF-plan b.m{ font:800 18px/1 var(--body); color:var(--hf-k); text-align:center; border:2px solid var(--hf-k); border-radius:7px; padding:5px 0; }
.hfb .hf-cgF-plan p{ margin:0; font-size:14px; line-height:1.3; color:var(--ink); }
.hf-ar .hf-cgF-kn p{ border-left:0; border-right:3px solid var(--hf-k); padding:2px 9px 2px 0; }
.hf-ar .hf-cgF-chain p{ border-left:0; border-right:4px solid var(--hf-k); border-radius:6px 0 0 6px; }
.hf-ar .hf-cgF-hot .nm small{ margin-left:0; margin-right:4px; }
.hf-ar .hf-cgF-meth ol{ padding-left:0; padding-right:1.3em; }
@media (prefers-reduced-motion: reduce){ .hfb .hf-cgF-stop.on.pulse .hf-cgF-n, .hfb .hf-cgF-hot .tr i{ animation:none; } }
.hfb .hf-cgF-hot > div{ grid-template-columns:18px 1fr 112px; }
.hf-ar .hf-cgF-src, .hf-ar .hf-cgF-rd .nm, .hf-ar .hf-cgF-rd .bt button, .hf-ar .hf-cgF-steps p, .hf-ar .hf-cgF-stop > span:last-child, .hf-ar .hf-cgF-card .hd, .hf-ar .hf-cgF-card .lb, .hf-ar .hf-cgF-card .tx, .hf-ar .hf-cgF-card .pp, .hf-ar .hf-cgF-legend span, .hf-ar .hf-cgF-tabs button, .hf-ar .hf-cgF-chain p, .hf-ar .hf-cgF-qs p, .hf-ar .hf-cgF-hot .nm, .hf-ar .hf-cgF-kn p, .hf-ar .hf-cgF-chips button, .hf-ar .hf-cgF-or .slots > span, .hf-ar .hf-cgF-meth li, .hf-ar .hf-cgF-plan p{ font-family:"IBM Plex Sans Arabic", var(--body); letter-spacing:0; text-transform:none; }
.hf-ar .hf-cgF-kn p, .hf-ar .hf-cgF-chain p, .hf-ar .hf-cgF-card .tx, .hf-ar .hf-cgF-qs p, .hf-ar .hf-cgF-meth li, .hf-ar .hf-cgF-plan p, .hf-ar .hf-cgF-steps p{ font-size:13.5px; line-height:1.5; }
/* maths on the page (the same rules as in the lecture books) */
.hfb .hfp math.tml-display{ margin:.28em 0; overflow:hidden; } .hfb .hfp .mw-d{ margin:.2em 0; line-height:1.9; }
.hfb .hfp math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.32em; } .hfb .hfp .hf-mcq math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; } .hfb .hfp .hf-cgF-rp math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; } .hfb .hfp .hf-cgF-rp .w math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.1em; } .hfb .hfp .hf-cgF-tb math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.2em; }
.hfb .hf-cgF-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 6px; background:var(--paper); }
.hfb .hf-cgF-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-cgF-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; }
.hfb .hf-cgF-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-cgF-ex > p, .hf-ar .hf-cgF-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-cgF-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-cgF-tb > span{ padding:4px 7px; font-size:13.8px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); display:flex; align-items:center; }
.hfb .hf-cgF-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-cgF-tb > span.k{ background:var(--hf-grey); font-weight:600; }
.hf-ar .hf-cgF-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-cgF-rp{ display:grid; gap:6px; direction:ltr; }
.hfb .hf-cgF-rp .q{ margin:0; font:600 13.8px/1.35 var(--body); color:var(--ink); } .hfb .hf-cgF-rp .q small{ font:600 12.5px/1 var(--body); color:var(--graphite); }
.hfb .hf-cgF-rp .os{ display:grid; gap:4px; margin-top:3px; }
.hfb .hf-cgF-rp .tf{ display:grid; grid-template-columns:minmax(0,1fr) 112px; gap:8px; align-items:center; } .hfb .hf-cgF-rp .tf .os{ margin:0; }
.hfb .hf-cgF-rp .os button{ font:600 13.5px/1.2 var(--body); min-height:32px; padding:3px 4px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; min-width:0; }
.hfb .hf-cgF-rp .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-cgF-rp .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-cgF-rp .w{ margin:0; min-height:50px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-cgF-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
/* the problems */
.hfb .hf-cgF-pb{ display:grid; gap:7px; }
.hfb .hf-cgF-ask{ border:2px solid var(--hf-line); border-radius:8px; padding:6px 10px; background:var(--hf-grey); }
.hfb .hf-cgF-ask b.pp{ display:block; font:800 13px/1.2 var(--body); color:var(--hf-k); margin-bottom:3px; }
.hfb .hf-cgF-ask p{ margin:0; font-size:14.5px; line-height:1.35; color:var(--ink); }
.hfb .hf-cgF-st{ display:grid; gap:4px; }
.hfb .hf-cgF-st > div{ display:grid; grid-template-columns:20px minmax(0,1fr); gap:7px; border-bottom:1px dotted var(--faint); padding-bottom:3px; }
.hfb .hf-cgF-st .n{ width:19px; height:19px; margin-top:1px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hfb .hf-cgF-st p{ margin:0; font-size:13.8px; line-height:1.34; color:var(--ink); }
.hfb .hf-cgF-st .f{ font-size:13.8px; color:var(--ink); } .hfb .hfp .hf-cgF-st math.tml-display{ margin:.12em 0; } .hfb .hfp .hf-cgF-st .mw-d{ margin:.06em 0; line-height:1.75; }
.hf-ar .hf-cgF-ask b.pp, .hf-ar .hf-cgF-ask p, .hf-ar .hf-cgF-st p{ font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-cgF-st p{ font-size:13.5px; line-height:1.5; }
/* which written problem came when */
.hfb .hf-cgF-ty{ display:grid; grid-template-columns:minmax(0,1fr) repeat(5, 30px); gap:1px 2px; align-items:center; }
.hfb .hf-cgF-ty b.y{ font:800 13px/1.3 var(--body); text-align:center; color:var(--graphite); }
.hfb .hf-cgF-ty .nm{ font:600 13.2px/1.2 var(--body); color:var(--ink); padding:3px 0; }
.hfb .hf-cgF-ty i{ justify-self:center; width:13px; height:13px; border-radius:50%; border:1.5px solid var(--hf-grey2); } .hfb .hf-cgF-ty i.y{ background:var(--hf-k); border-color:var(--hf-k); }
.hf-ar .hf-cgF-ty .nm{ font-family:"IBM Plex Sans Arabic", var(--body); }
/* which method */
.hfb .hf-cgF-dk{ display:grid; gap:9px; }
.hfb .hf-cgF-dk .hf-cgF-card0{ border:2px solid var(--hf-line); border-radius:9px; min-height:92px; display:grid; place-items:center; font-size:19px; background:var(--paper); box-shadow:4px 4px 0 var(--hf-grey2); color:var(--ink); }
.hfb .hf-cgF-dk .ms{ display:grid; grid-template-columns:1fr 1fr; gap:5px; }
.hfb .hf-cgF-dk .ms button{ font:600 13.5px/1.2 var(--body); min-height:36px; padding:4px 6px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-cgF-dk .ms button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-cgF-dk .ms button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-cgF-dk .w{ margin:0; min-height:62px; font-size:14px; line-height:1.4; color:var(--ink); border-left:3px solid var(--hf-k); padding-left:9px; }
.hf-ar .hf-cgF-dk .w{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; } .hf-ar .hf-cgF-dk .w, .hf-ar .hf-cgF-dk .ms button{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-cgF-map .hf-cgF-stop{ width:78px; }
/* fill in the matrix */
.hfb .hf-cgF-mx{ display:inline-grid; gap:5px 5px; padding:4px 9px; border-left:2px solid var(--hf-line); border-right:2px solid var(--hf-line); direction:ltr; position:relative; }
.hfb .hf-cgF-mx.b{ border-left:0; border-right:0; }
.hfb .hf-cgF-mx.b::before, .hfb .hf-cgF-mx.b::after{ content:''; position:absolute; top:0; bottom:0; width:6px; border:2px solid var(--hf-line); }
.hfb .hf-cgF-mx.b::before{ left:0; border-right:0; } .hfb .hf-cgF-mx.b::after{ right:0; border-left:0; }
.hfb .hf-cgF-mx > span{ min-width:26px; height:26px; display:grid; place-items:center; font:600 15px/1 var(--body); color:var(--ink); border-radius:4px; padding:0 2px; }
.hfb .hf-cgF-mx > span.k{ background:color-mix(in srgb, var(--hf-red) 15%, var(--paper)); color:var(--hf-red); font-weight:800; }
.hfb .hf-cgF-mx input, .hfb .hf-cgF-in input{ width:54px; height:32px; box-sizing:border-box; text-align:center; font:700 15px/1 var(--body); border:1.6px solid var(--faint); border-radius:6px; background:var(--paper); color:var(--ink); padding:0 2px; direction:ltr; }
.hfb .hf-cgF-mx input.ok, .hfb .hf-cgF-in input.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-cgF-mx input.no, .hfb .hf-cgF-in input.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-cgF-ln{ display:flex; flex-wrap:wrap; justify-content:center; align-items:center; gap:7px; direction:ltr; font:700 16px/1 var(--body); color:var(--ink); }
.hfb .hf-cgF-in{ display:grid; grid-template-columns:repeat(4, 1fr); gap:6px; direction:ltr; } .hfb .hf-cgF-in label{ display:grid; justify-items:center; gap:3px; font:700 13.5px/1 var(--body); color:var(--hf-k); }
.hfb .hf-cgF-wk{ margin:0; min-height:42px; font:600 13.5px/1.45 var(--body); color:var(--ink); border-left:3px solid var(--hf-k); padding-left:9px; direction:ltr; }
.hfb .hf-cgF-mb{ display:grid; gap:7px; }
.hfb .hf-cgF-mb > div{ display:grid; grid-template-columns:52px 1fr; gap:7px; align-items:center; }
.hfb .hf-cgF-mb b.y{ font:800 13.5px/1.1 var(--body); color:var(--ink); }
.hfb .hf-cgF-sc{ border:2px solid var(--hf-line); border-radius:9px; padding:8px 12px; display:flex; justify-content:space-between; align-items:center; gap:10px; font:700 15px/1.25 var(--body); color:var(--ink); } .hfb .hf-cgF-sc b{ font:800 24px/1 var(--body); color:var(--hf-k); white-space:nowrap; }
.hf-ar .hf-cgF-sc, .hf-ar .hf-cgF-mb b.y{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-cgF-Ltr{ display:grid; border:1.5px solid var(--hf-line); border-radius:7px; overflow:hidden; direction:ltr; }
.hfb .hf-cgF-Ltr > span{ padding:2px 4px; font:600 13.5px/1.35 var(--mono); text-align:center; color:var(--ink); border-top:1px solid var(--hf-grey2); white-space:nowrap; } .hfb .hf-cgF-Ltr > span.h{ font:800 13px/1.35 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; } .hfb .hf-cgF-Ltr > span.z{ background:color-mix(in srgb, var(--hf-k) 18%, var(--paper)); }
.hfb .hf-cgF-Lsvg{ display:block; margin:0 auto; direction:ltr; } .hfb .hf-cgF-Lsvg text{ font:600 13px var(--mono); fill:var(--ink); }
.hfb .hf-cgF-Lgl{ stroke:var(--hf-grey2); stroke-width:1; fill:none; } .hfb .hf-cgF-Lpx{ fill:color-mix(in srgb, var(--hf-k) 50%, var(--paper)); } .hfb .hf-cgF-Lcur{ fill:var(--hf-k); } .hfb .hf-cgF-Lln{ stroke:var(--ink); stroke-width:2; stroke-linecap:round; fill:none; }
.hfb .hf-cgF-Lgame{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:7px; background:var(--paper); }
.hfb .hf-cgF-Lch{ display:grid; gap:6px; direction:ltr; } .hfb .hf-cgF-Lch button{ min-width:0; font:700 14px/1.1 var(--body); min-height:36px; padding:3px 4px; border-radius:6px; border:1.5px solid var(--hf-line); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-cgF-Lcap{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:37px; } .hf-ar .hf-cgF-Lcap{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; min-height:41px; }
.hfb .hf-cgF-Lvals{ margin:0; direction:ltr; text-align:left; font:600 13px/1.4 var(--mono); color:var(--ink); min-height:55px; overflow-wrap:break-word; } .hfb .hf-cgF-Lvals b{ color:var(--hf-k); }
.hfb .hf-cgF-Lbl{ direction:ltr; text-align:left; background:var(--hf-grey); border-left:3px solid var(--hf-k); padding:7px 8px; font:500 13.5px/1.3 var(--mono); color:var(--ink); } .hfb .hf-cgF-Lbl > div{ min-height:27px; display:flex; align-items:center; white-space:pre; }
.hfb .hf-cgF-Lbl button{ font:700 13.5px/1.1 var(--mono); min-height:25px; padding:1px 7px; border-radius:5px; border:1.5px dashed var(--hf-line); background:var(--paper); color:var(--ink); cursor:pointer; white-space:pre; } .hfb .hf-cgF-Lbl button.ok{ border:2px solid var(--ok); } .hfb .hf-cgF-Lbl button.no{ border:2px solid var(--hf-red); }
.hfb .hf-cgF-ty{ gap:0 2px; } .hfb .hf-cgF-ty .nm{ padding:1.5px 0; }
.hfb .hf-cgF-ax{ stroke:var(--ink); stroke-width:1.6; fill:none; } .hfb .hf-cgF-win{ fill:color-mix(in srgb, var(--hf-k) 10%, transparent); stroke:var(--ink); stroke-width:2; }
.hfb .hf-cgF-pol{ fill:color-mix(in srgb, var(--hf-k) 14%, transparent); stroke:var(--graphite); stroke-width:1.4; stroke-dasharray:4 3; } .hfb .hf-cgF-pon{ fill:color-mix(in srgb, var(--hf-k) 45%, var(--paper)); stroke:var(--ink); stroke-width:2; }
.hfb .hf-cgF-sol{ stroke:var(--graphite); stroke-width:1.8; stroke-dasharray:5 4; fill:none; } .hfb .hf-cgF-son{ stroke:var(--hf-k); stroke-width:4; stroke-linecap:round; fill:none; } .hfb .hf-cgF-dot{ fill:var(--hf-red); stroke:var(--paper); stroke-width:1.5; }
.hfb .hf-cgF-reg{ display:grid; grid-template-columns:repeat(3, 1fr); gap:4px; } .hfb .hf-cgF-reg button{ min-height:54px; border:1.5px dashed var(--faint); border-radius:6px; background:var(--paper); color:var(--ink); font:700 15px/1 var(--mono); cursor:pointer; }
.hfb .hf-cgF-reg button.w0{ border:2.5px solid var(--hf-line); background:var(--hf-grey); } .hfb .hf-cgF-reg button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 14%, var(--paper)); } .hfb .hf-cgF-reg button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 12%, var(--paper)); }
.hfb .hf-cgF-pre{ margin:0; direction:ltr; text-align:left; white-space:pre; overflow:hidden; font:500 13px/1.36 var(--mono); color:var(--ink); background:var(--hf-grey); border-left:3px solid var(--hf-k); padding:7px 9px; } .hfb .hf-cgF-pre span.k{ color:var(--hf-k); font-weight:700; }
.hfb .hf-cgF-sws{ display:grid; gap:5px; } .hfb .hf-cgF-sws > div{ border:1.5px solid var(--hf-line); border-radius:7px; min-height:44px; display:grid; place-items:center; text-align:center; font:700 13px/1.25 var(--body); padding:2px 3px; }
`;
    document.head.appendChild(s);
  }

  /* ── the course: nine lectures in four groups ── */
  const GRP = [null, ['Pixels', 'الـ pixels'], ['Geometry', 'الهندسة'], ['Screens, colour', 'الشاشات والألوان'], ['Practical', 'العملي']];
  const LEC = [
    { n: 1, g: 3, en: 'Introduction to computer graphics', ar: 'مقدمة في الـ graphics', se: 'Introduction', sa: 'المقدمة', pp: ['2025/26, one choice', '<bdi>2025/26</bdi>، سؤال اختياري واحد'],
      d: ['Name the three stages of the pipeline and say what a frame buffer stores.', 'تقول مراحل الـ pipeline التلاتة، والـ frame buffer بيخزّن إيه.'] },
    { n: 2, g: 3, en: 'Input and output devices', ar: 'أجهزة الإدخال والإخراج', se: 'Devices', sa: 'الأجهزة', pp: ['all four', 'الأربعة كلهم'],
      d: ['Explain how an LED and an LCD monitor display pictures, and define six display words.', 'تشرح شاشة الـ LED والـ LCD بتعرض الصورة إزاي، وتعرّف ست كلمات.'] },
    { n: 3, g: 1, en: 'Line algorithms', ar: 'رسم الخطوط', se: 'Lines', sa: 'الخطوط', pp: ['all four, two written questions or more', 'الأربعة كلهم، بسؤالين مقالي أو أكتر'],
      d: ['Write the pseudo code of DDA, midpoint and Bresenham, and trace any line with slope 0 to 1.', 'تكتب كود الـ DDA والـ midpoint والـ Bresenham، وتعمل trace لأي خط ميله من 0 لـ 1.'] },
    { n: 4, g: 1, en: 'Circles and region filling', ar: 'الدايرة وملء المناطق', se: 'Circles, fill', sa: 'الدايرة والملء', pp: ['none we have', 'ولا واحد معانا'],
      d: ['Trace the midpoint circle for one eighth, and fill a scan line between pairs.', 'تعمل trace لتُمن دايرة، وتملا الـ scan line بين كل زوج.'] },
    { n: 5, g: 2, en: '2D transformations', ar: 'تحويلات الـ 2D', se: '2D transforms', sa: 'تحويلات 2D', pp: ['all four', 'الأربعة كلهم'],
      d: ['Write any 3×3 matrix, and put a sequence of steps in the right order.', 'تكتب أي مصفوفة ⁦3×3⁩، وتحط الخطوات بالترتيب الصح.'] },
    { n: 6, g: 2, en: '3D transformations', ar: 'تحويلات الـ 3D', se: '3D transforms', sa: 'تحويلات 3D', pp: ['all four', 'الأربعة كلهم'],
      d: ['Turn "in the x-y plane" into the right 4×4 matrix, and multiply two steps.', 'تحوّل جملة <bdi dir="ltr">"in the x-y plane"</bdi> لمصفوفة ⁦4×4⁩ الصح، وتضرب خطوتين.'] },
    { n: 7, g: 2, en: '2D viewing and clipping', ar: 'الـ viewing والـ clipping', se: 'Clipping', sa: 'الـ clipping', pp: ['all four', 'الأربعة كلهم'],
      d: ['Clip a line with Cohen-Sutherland and write every code, test and new point.', 'تقص خط بـ Cohen-Sutherland وتكتب كل كود واختبار ونقطة جديدة.'] },
    { n: 8, g: 3, en: 'Colour models', ar: 'نماذج الألوان', se: 'Colour', sa: 'الألوان', pp: ['all four', 'الأربعة كلهم'],
      d: ['Define a colour model, describe RGB and CMYK, and compare them.', 'تعرّف الـ colour model، وتشرح RGB و CMYK، وتقارن بينهم.'] },
    { n: 9, g: 4, en: 'Labs: Godot', ar: 'اللاب: Godot', se: 'Godot labs', sa: 'لاب Godot', pp: ['none we have', 'ولا واحد معانا'],
      d: ['Explain your own game: nodes, delta, signals, collisions.', 'تشرح لعبتك إنت: nodes و delta و signals والـ collisions.'] }
  ];
  const Num = ({ n }) => { const l = LEC[n - 1]; return html`<span className=${'hf-cgF-n hf-cgF-g' + l.g}>${n}</span>`; };
  // How ready am I? One row per lecture, kept with the book's state
  const LV = [['shaky', 'مهزوز'], ['OK', 'نص نص'], ['solid', 'تمام']];
  function Ready() {
    const ar = useAr(), [r, setR] = H.K.useSlot('ready', {});
    return html`<div className="hf-cgF-rd hf-in" role="group" aria-label=${ar ? 'إنت جاهز قد إيه' : 'How ready am I'}>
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

  // The course map: nine stops on one line, in four colours; tap a stop to see what you must be able to do after it
  const POS = [[13, 0], [38, 0], [62, 0], [87, 0], [87, 1], [62, 1], [38, 1], [13, 1], [13, 2]];
  const ROWY = [16, 92, 168];
  function CourseMap() {
    const ar = useAr(), [pick, setPick] = H.K.useSlot('map', null), [cur, setCur] = useState(pick == null ? 0 : pick);
    const auto = pick == null && !calm();
    useEffect(() => { if (!auto) return; const id = setInterval(() => setCur(c => (c + 1) % 9), 2600); return () => clearInterval(id); }, [auto]);
    const X = x => ar ? 100 - x : x;
    const pts = [[13, 0], [87, 0], [87, 1], [13, 1], [13, 2]].map(([x, r]) => X(x) + ',' + ROWY[r]).join(' ');
    const l = LEC[cur];
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '8px' }}>
      <div className="hf-cgF-map">
        <svg viewBox="0 0 100 226" preserveAspectRatio="none" aria-hidden="true"><polyline points=${pts} fill="none" stroke="var(--hf-line)" strokeWidth="3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" /></svg>
        ${LEC.map((s, i) => html`<button key=${s.n} className=${'hf-cgF-stop' + (i === cur ? ' on' + (auto ? ' pulse' : '') : '')} style=${{ left: X(POS[i][0]) + '%', top: (ROWY[POS[i][1]] - 15) + 'px' }} aria-pressed=${String(i === cur)} onClick=${() => { setCur(i); setPick(i); }}><${Num} n=${s.n} /><span>${ar ? s.sa : s.se}</span></button>`)}
      </div>
      <div className="hf-cgF-card" key=${cur}>
        <p className="hd"><${Num} n=${l.n} />${T(ar ? l.ar : l.en)}</p>
        <p className="lb">${tt(ar, 'After it you must be able to', 'بعدها لازم تعرف')}</p>
        <p className="tx">${T(l.d[ar ? 1 : 0])}</p>
        <p className="pp">${T(tt(ar, 'Finals that asked it: ' + l.pp[0], 'جت في فاينل: ' + l.pp[1]))}</p>
      </div>
    </div>`;
  }

  // The threads that tie the lectures together (the links are ours)
  const THR = [
    { k: [1, 5, 6, 7, 3], n: ['The road to the screen', 'الطريق للشاشة'],
      t: [['<b>L1</b>: Model, World, View, NDC, Display.', '<b>L5, L6</b>: matrices place and turn the model.', '<b>L7</b>: clipping cuts what is outside the window.', '<b>L3</b>: scan conversion turns what is left into pixels.'],
        ['في <bdi>L1</bdi> الترتيب: <bdi dir="ltr">Model, World, View, NDC, Display</bdi>.', 'في <bdi>L5</bdi> و <bdi>L6</bdi> المصفوفات بتحط الـ model مكانه وتلفّه.', 'في <bdi>L7</bdi> الـ clipping بيقص اللي بره الـ window.', 'في <bdi>L3</bdi> الـ scan conversion بيحوّل الباقي لـ pixels.']] },
    { k: [3, 4], n: ['One sign decides', 'الإشارة بتقرر'],
      t: [['<b>L3</b>: midpoint looks at the sign of d, Bresenham at the sign of P.', '<b>L4</b>: the circle does the same, but its increments change every step.', 'No rounding in any of them.'],
        ['في <bdi>L3</bdi> الـ midpoint بيبص على إشارة d، والـ Bresenham على إشارة P.', 'في <bdi>L4</bdi> الدايرة نفس الفكرة، بس الزيادة بتتغير كل خطوة.', 'مفيش round في ولا واحدة منهم.']] },
    { k: [5, 6], n: ['Right to left', 'من اليمين للشمال'],
      t: [['<b>L5</b>: the first step stands at the far right, next to the point.', '<b>L6</b>: the same with 4×4 matrices.', 'Keep a point fixed: to the origin, do it, go back.'],
        ['في <bdi>L5</bdi> أول خطوة بتتكتب أقصى اليمين جنب النقطة.', 'في <bdi>L6</bdi> نفس الكلام بمصفوفات ⁦4×4⁩.', 'عايز نقطة ثابتة؟ روح للأصل، نفّذ، وارجع.']] },
    { k: [1, 2, 3, 8], n: ['The frame buffer', 'الـ frame buffer'],
      t: [['<b>L2</b>: it stores the colour of every pixel.', '<b>L3</b>: WritePixel writes into it.', '<b>L8</b>: 24 bits per pixel give 16,777,216 colours.'],
        ['في <bdi>L2</bdi> بيخزّن لون كل pixel.', 'في <bdi>L3</bdi> الأمر WritePixel بيكتب جواه.', 'في <bdi>L8</bdi> كل pixel بـ 24 bits يعني 16,777,216 لون.']] }
  ];
  function Threads() {
    const ar = useAr(), [k, setK] = H.K.useSlot('thr', 0), th = THR[k];
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '8px' }}>
      <div className="hf-cgF-tabs" role="group" aria-label=${ar ? 'الخيوط' : 'Threads'} style=${{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>${THR.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x.n[ar ? 1 : 0]}</button>`)}</div>
      <div className="hf-cgF-dots" aria-hidden="true">${LEC.map(l => html`<span key=${l.n} className=${'hf-cgF-n hf-cgF-g' + l.g + (th.k.includes(l.n) ? ' on' : '')}>${l.n}</span>`)}</div>
      <div className="hf-cgF-chain" key=${k}>${th.t[ar ? 1 : 0].map((x, j) => html`<p key=${j} className="hf-in">${T(x)}</p>`)}</div>
    </div>`;
  }

  // Anatomy: the real papers' sections and marks
  const B1 = 'var(--cgF-1)', B2 = 'var(--cgF-2)', B3 = 'var(--cgF-3)', B4 = 'var(--cgF-4)';
  const PAPERS = [
    { n: '25/26', h: 2, tot: 60, s: [['Q1', 15, B1, ['DDA pseudo code (5), Bresenham (5,3) to (15,10) (5), LED monitor (5)', 'كود الـ DDA (5)، و Bresenham من <bdi dir="ltr">(5,3)</bdi> لـ <bdi dir="ltr">(15,10)</bdi> (5)، وشاشة الـ LED (5)']], ['Q2', 15, B2, ['Rotate a triangle about P(xr, yr) (10); 3D rotate, then reflect (5)', 'لف مثلث حوالين <bdi dir="ltr">P(xr, yr)</bdi> (10)، و 3D لف وبعده انعكاس (5)']], ['Q3', 20, B4, ['20 choice questions', 'عشرين سؤال اختياري']], ['Q4', 10, B3, ['Clip a line (5); colour model and RGB properties (5)', 'قص خط (5)، والـ colour model وخواص RGB (5)']]] },
    { n: 'Sum 24', h: 2, tot: 60, s: [['Q1', 15, B1, ['Midpoint pseudo code (5); midpoint (4,8) to (10,12) (10)', 'كود الـ midpoint (5)، و trace من <bdi dir="ltr">(4,8)</bdi> لـ <bdi dir="ltr">(10,12)</bdi> (10)']], ['Q2', 15, B2, ['Rotate a line about (2,2) by 90° (10); 3D rotate, then reflect (5)', 'لف خط حوالين <bdi dir="ltr">(2,2)</bdi> بزاوية <bdi dir="ltr">90°</bdi> (10)، و 3D لف وبعده انعكاس (5)']], ['Q3', 15, B3, ['Clip a line (5), CMY model (5), LED monitor (5)', 'قص خط (5)، ونموذج CMY (5)، وشاشة الـ LED (5)']], ['Q4', 15, B4, ['15 choice questions', 'خمستاشر سؤال اختياري']]] },
    { n: '23/24', h: 2, tot: 60, s: [['Q1', 15, B1, ['Bresenham pseudo code (5); trace and draw (20,41) to (30,44) (10)', 'كود الـ Bresenham (5)، و trace ورسم من <bdi dir="ltr">(20,41)</bdi> لـ <bdi dir="ltr">(30,44)</bdi> (10)']], ['Q2', 15, B2, ['The unit square: T(2,0) R(90) T(0,1) (9); two 3D rotations (6)', 'المربع: <bdi dir="ltr">T(2,0) R(90) T(0,1)</bdi> (9)، ولفتين 3D (6)']], ['Q3', 15, B3, ['Any 3 of 4: describe Cohen-Sutherland, clip a line, colour models, LCD (5 each)', 'اختار 3 من 4: اشرح Cohen-Sutherland، قص خط، أنواع الألوان، شاشة LCD (كل واحد 5)']], ['Q4', 15, B4, ['15 choice questions', 'خمستاشر سؤال اختياري']]] },
    { n: '22/23', h: 2, tot: 50, s: [['Q1', 13, B1, ['Midpoint pseudo code (5), DDA (4,3) to (14,10) (5), compare the two (3)', 'كود الـ midpoint (5)، و DDA من <bdi dir="ltr">(4,3)</bdi> لـ <bdi dir="ltr">(14,10)</bdi> (5)، وقارن (3)']], ['Q2', 10, B2, ['Four matrices from drawings (6); two 3D rotations (4)', 'أربع مصفوفات من رسومات (6)، ولفتين 3D (4)']], ['Q3', 12, B3, ['LED monitor (4), clip a line (4), RGB against CMYK (4)', 'شاشة الـ LED (4)، وقص خط (4)، و RGB قصاد CMYK (4)']], ['Q4', 15, B4, ['15 choice questions', 'خمستاشر سؤال اختياري']]] },
    { n: 'Mid', h: 1, tot: 20, s: [['1', 0, B1, ['A pseudo code (5), in every midterm: DDA or midpoint', 'كود (5) في كل ميدتيرم: DDA أو midpoint']], ['2', 0, B2, ['A trace (5 or 10): DDA (0,0) to (12,3), or midpoint (36,42) to (47,51)', 'مسألة trace (5 أو 10): الـ DDA من <bdi dir="ltr">(0,0)</bdi> لـ <bdi dir="ltr">(12,3)</bdi>، أو midpoint من <bdi dir="ltr">(36,42)</bdi> لـ <bdi dir="ltr">(47,51)</bdi>']], ['3', 0, B3, ['Then definitions, a small matrix, or five choices. (One of the four midterms has 15 marks.)', 'وبعدهم تعريفات، أو مصفوفة صغيرة، أو خمسة اختياري. (واحد من الأربعة من 15 درجة.)']]] }
  ];
  function Paper() {
    const ar = useAr(), [k, setK] = H.K.useSlot('paper', 0), P = PAPERS[k];
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-cgF-tabs" role="group" aria-label=${ar ? 'الامتحانات' : 'Papers'} style=${{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)' }}>${PAPERS.map((x, j) => html`<button key=${j} dir="ltr" aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x.n}</button>`)}</div>
      <p className="hf-cgF-src">${T(tt(ar, P.h + (P.h > 1 ? ' hours · ' : ' hour · ') + P.tot + ' marks', (P.h > 1 ? 'ساعتين، و ' : 'ساعة، و ') + P.tot + ' درجة'))}</p>
      ${P.s[0][1] ? html`<div className="hf-cgF-bar" dir="ltr" key=${'b' + k}>${P.s.map(x => html`<span key=${x[0]} className="hf-in" style=${{ width: (x[1] / P.tot * 100) + '%', background: x[2] }}>${x[0]} · ${x[1]}</span>`)}</div>` : null}
      <div className="hf-cgF-qs" key=${'q' + k}>${P.s.map(x => html`<div key=${x[0]} className="hf-in"><b className="q" style=${{ color: x[2] }}>${x[0]}</b><p>${T(x[3][ar ? 1 : 0])}</p></div>`)}</div>
    </div>`;
  }

  // marks per part of the course in every final, added up by a script from the papers: lines (L3), transformations (L5, L6), clipping (L7), screens and colour (L1, L2, L8). The final of 2023/24 offers 65 because one of four parts is left out
  const MARKS = [['25/26', 13, 24, 7, 16], ['Sum 24', 18, 24, 8, 10], ['23/24', 18, 24, 13, 10], ['22/23', 16, 16, 4, 14]];
  function Marks() {
    return html`<div className="hf-cgF-mb hf-in">${MARKS.map(m => { const tot = m[1] + m[2] + m[3] + m[4]; return html`<div key=${m[0]} dir="ltr"><b className="y">${m[0]}</b><div className="hf-cgF-bar">${[B1, B2, B4, B3].map((c, j) => html`<span key=${j} style=${{ width: m[j + 1] / tot * 100 + '%', background: c }}>${m[j + 1]}</span>`)}</div></div>`; })}</div>`;
  }

  // the hot list, counted by a script from the papers: [topic, Arabic, lecture, questions in the four finals, questions in the midterms, in how many finals]
  const HOT = [
    ['Trace a line', 'تتبّع خط (trace)', 'L3', 4, 6, 4],
    ['Pseudo code of a line', 'كود رسم خط', 'L3', 4, 6, 4],
    ['2D matrices, sequences', 'مصفوفات 2D وترتيبها', 'L5', 4, 2, 4],
    ['Scan conversion (choice)', 'تعريف scan conversion', 'L3', 4, 2, 4],
    ['3D: two steps, one matrix', 'خطوتين 3D في مصفوفة', 'L6', 4, 0, 4],
    ['Clip the line P1P2', 'قص الخط P1P2', 'L7', 4, 0, 4],
    ['Colour models', 'نماذج الألوان', 'L8', 4, 0, 4],
    ['LED or LCD monitor', 'شاشة LED أو LCD', 'L2', 4, 0, 4],
    ['DDA stands for (choice)', 'اختصار DDA', 'L3', 4, 0, 4],
    ['What scaling alters', 'الـ scaling بيغير إيه', 'L5', 4, 0, 4],
    ['How many 1s in a shear', 'كام 1 في الـ shear', 'L5', 4, 0, 4],
    ['Sign of P when d1 &lt; d2', 'إشارة P لو d1 أصغر', 'L3', 3, 0, 3],
    ['Reflection: 180 degrees', 'الانعكاس 180 درجة', 'L5', 3, 0, 3],
    ['P(5,7,3) plus T', 'النقطة <bdi dir="ltr">P(5,7,3)</bdi>', 'L6', 3, 0, 3],
    ['Clipping, the definition', 'تعريف الـ clipping', 'L7', 3, 0, 3],
    ['Refresh rate (choice)', 'الـ refresh rate', 'L2', 2, 2, 2],
    ['Define display words', 'تعريفات الشاشة', 'L2', 0, 3, 0]
  ];
  function Hot() {
    const ar = useAr();
    return html`<div className="hf-cgF-hot hf-in">${HOT.map((h, i) => html`<div key=${i}><span className="r">${i + 1}</span><span className="nm">${T(h[ar ? 1 : 0])}</span>
      <span className="bx" dir="ltr"><span className="tr">${[3, 4].map(j => h[j] ? html`<i key=${j} style=${{ width: h[j] * 5.6 + 'px', background: j === 3 ? B1 : B3, animationDelay: calm() ? '0s' : i * 0.05 + 's' }}></i>` : null)}</span><span className="v">${h[3] + h[4]}</span><span className="m">${h[5]}/4</span></span></div>`)}</div>`;
  }

  // which written problem came in which paper, read off the papers
  const YR = ['22', 'S', '23', '25', 'M'];
  const TYP = [
    ['Pseudo code: DDA', 'كود الـ DDA', '00011'], ['Pseudo code: midpoint', 'كود الـ midpoint', '11001'], ['Pseudo code: Bresenham', 'كود الـ Bresenham', '00100'],
    ['Trace: DDA', 'تتبّع بـ DDA', '10001'], ['Trace: midpoint', 'تتبّع بـ midpoint', '01001'], ['Trace: Bresenham', 'تتبّع بـ Bresenham', '00110'], ['Compare DDA and midpoint', 'قارن DDA بـ midpoint', '10000'],
    ['Rotate about a point', 'لف حوالين نقطة', '01010'], ['Unit square, 3 steps', 'المربع وتلات خطوات', '00100'], ['Matrix from a drawing', 'مصفوفة من رسمة', '10000'], ['Matrix from two points', 'مصفوفة من نقطتين', '00001'],
    ['3D: rotate, then reflect', 'لف 3D وبعده انعكاس', '01010'], ['3D: rotate twice', 'لفتين 3D', '10100'],
    ['Clip a line', 'قص خط', '11110'], ['Describe Cohen-Sutherland', 'اشرح Cohen-Sutherland', '00100'],
    ['LED monitor', 'شاشة LED', '11010'], ['LCD monitor', 'شاشة LCD', '00100'], ['RGB model', 'نموذج RGB', '00110'], ['CMY, or RGB against CMYK', 'نموذج CMY أو المقارنة', '11000'], ['Definitions', 'تعريفات', '00001']
  ];
  function Types() {
    const ar = useAr();
    return html`<div className="hf-cgF-ty hf-in" dir=${ar ? 'rtl' : 'ltr'}><b></b>${YR.map(y => html`<b key=${y} className="y">${y}</b>`)}
      ${TYP.map((r, i) => html`<${React.Fragment} key=${i}><span className="nm">${T(r[ar ? 1 : 0])}</span>${[...r[2]].map((c, j) => html`<i key=${j} className=${c === '1' ? 'y' : ''}></i>`)}</${React.Fragment}>`)}</div>`;
  }

  /* ── helpers copied from this course's lecture books ── */
  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const noref = s => String(s).replace(/\s*\(L\d[^()]*\)\s*$/, '');
  const shortSrc = s => strip(s).replace(/^Exam /, '').replace(/, Exam /g, ', ').replace(/ Model B/g, ' B');
  const Ex = ({ t, k, children }) => html`<div className=${'hf-cgF-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${[].concat(children).filter(Boolean).map((x, i) => html`<p key=${i}>${typeof x === 'string' ? T(x) : x}</p>`)}</div>`;
  const TB = ({ cols, rows, head }) => html`<div className="hf-cgF-tb hf-in" style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
  const Kn = ({ items }) => html`<div className="hf-cgF-kn hf-in">${items.map((x, i) => html`<p key=${i}>${T(x)}</p>`)}</div>`;
  // several short questions of the doctors on one page: every one is answered on its own, and the reason of the last tap is shown below
  function Rapid({ id, qs, cols }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null);
    const why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    return html`<div className="hf-cgF-rp hf-in">${qs.map(([q], i) => html`<div key=${i} className=${q.o.length === 2 ? 'tf' : ''}><p className="q">${T((i + 1) + '. ' + q.q)} <small>${shortSrc(q.src)}</small></p>
        <div className="os" style=${{ gridTemplateColumns: `repeat(${q.o.length === 2 ? 2 : cols[i]}, minmax(0,1fr))` }}>${q.o.map((o, j) => html`<button key=${j} style=${cols[i] === 2 && strip(o[0]).replace(/\s/g, '').length > 18 ? { gridColumn: '1 / -1' } : null} className=${p[i] == null ? '' : j === q.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((ar ? 'سؤال ' : 'Question ') + (last + 1) + ': ' + noref(why)) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }

  /* ── the problems: tabs on top (recipe, exam problems, a variant of ours), the solution opens one step at a time ── */
  // a tab: { n: label, from: where it came from, q: the question, s: [[label, formula, ...], ...] } or a recipe { n, r: [...] }
  function Prob({ id, tabs }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id, 0), [o, setO] = H.K.useSlot(id + ':o', {});
    const t = tabs[k], n = o[k] || 0, open = v => setO(Object.assign({}, o, { [k]: v }));
    return html`<div className="hf-cgF-pb hf-in">
      <div className="hf-cgF-tabs" role="group" aria-label=${ar ? 'المسائل' : 'Problems'}>${tabs.map((x, j) => html`<button key=${j} className=${x.s && (o[j] || 0) >= x.s.length ? 'dn' : ''} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${T(x.n)}</button>`)}</div>
      ${t.r ? html`<div className="hf-cgF-meth" key=${'r' + k}><ol>${t.r.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol></div>`
        : html`<div className="hf-cgF-ask" key=${'a' + k}><b className="pp">${T(t.from)}</b><p dir=${t.ours && ar ? 'rtl' : 'ltr'}>${T(t.q)}</p></div>
      ${n ? html`<div className="hf-cgF-st" key=${'s' + k}>${t.s.slice(0, n).map((x, i) => html`<div key=${i} className="hf-in"><span className="n">${i + 1}</span><div>${x[0] ? html`<p>${T(x[0])}</p>` : null}${x.slice(1).map((f, j) => html`<div key=${j} className="f" dir="ltr" dangerouslySetInnerHTML=${{ __html: f }}></div>`)}</div></div>`)}</div>` : null}
      ${n < t.s.length ? html`<div className="hf-row"><button className="hf-btn solid" onClick=${() => open(n + 1)}>${n ? (ar ? 'اعرض الخطوة اللي بعدها' : 'Show the next step') : (ar ? 'اعرض أول خطوة' : 'Show the first step')}</button><button className="hf-btn" onClick=${() => open(t.s.length)}>${ar ? 'اعرض الحل كله' : 'Show all of it'}</button></div>` : null}`}
    </div>`;
  }

  // put the steps in order
  function Order({ id, steps, mix }) {
    const ar = useAr(), [seq, setSeq] = H.K.useSlot(id, []), [ck, setCk] = H.K.useSlot(id + ':c', false);
    const left = mix.filter(i => !seq.includes(i)), right = seq.filter((x, i) => x === i).length;
    return html`<div className="hf-cgF-or hf-in">
      <div className="slots">${steps.map((s, i) => { const x = seq[i]; return html`<span key=${i} className=${(x != null ? 'f' : '') + (ck && x != null ? (x === i ? ' ok' : ' no') : '')}>${x != null ? T(steps[x]) : ''}</span>`; })}</div>
      <div className="hf-cgF-chips">${left.map(i => html`<button key=${i} onClick=${() => { setCk(false); setSeq(seq.concat(i)); }}>${T(steps[i])}</button>`)}</div>
      <div className="hf-row">
        <button className="hf-btn solid" disabled=${seq.length < steps.length} onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button>
        <button className="hf-btn" onClick=${() => { setSeq(steps.map((_, i) => i)); setCk(true); }}>${ar ? 'اعرض الترتيب' : 'Show the order'}</button>
        <button className="hf-btn" disabled=${!seq.length} onClick=${() => { setSeq([]); setCk(false); }}>${ar ? 'امسح' : 'Clear'}</button>
        ${ck && html`<span className="hf-score"><bdi>${right} / ${steps.length}</bdi></span>`}
      </div></div>`;
  }

  // name it: one card at a time; ms = the answers to choose from
  function Deck({ id, cards, ms }) {
    const ar = useAr(), [i, setI] = H.K.useSlot(id + ':i', 0), [p, setP] = H.K.useSlot(id, {});
    const c = cards[i], x = p[i], right = cards.filter((q, j) => p[j] === q[1]).length;
    return html`<div className="hf-cgF-dk hf-in">
      <p className="hf-cgF-src">${T(tt(ar, 'Card ' + (i + 1) + ' of ' + cards.length + (c[4] ? ' · ' + c[4] : ''), 'كارت ' + (i + 1) + ' من ' + cards.length + (c[4] ? '، <bdi dir="ltr">' + c[4] + '</bdi>' : '')))}</p>
      <div className="hf-cgF-card0" dir=${ar ? 'rtl' : 'ltr'} key=${i} dangerouslySetInnerHTML=${{ __html: c[0][ar ? 1 : 0] }}></div>
      <div className="ms">${ms.map((m, j) => html`<button key=${j} className=${x == null ? '' : j === c[1] ? 'ok' : j === x ? 'no' : ''} aria-pressed=${String(x === j)} onClick=${() => { if (x == null) setP(Object.assign({}, p, { [i]: j })); }}>${T(m[ar ? 1 : 0])}</button>`)}</div>
      <p className="w">${T(x == null ? tt(ar, 'Say it before you tap.', 'قولها قبل ما تدوس.') : c[ar ? 3 : 2])}</p>
      <div className="hf-row"><button className="hf-btn" disabled=${!i} onClick=${() => setI(i - 1)}>${ar ? 'اللي قبلها' : 'Back'}</button><button className="hf-btn solid" disabled=${i === cards.length - 1} onClick=${() => setI(i + 1)}>${ar ? 'اللي بعدها' : 'Next'}</button><span className="hf-score"><bdi>${right} / ${cards.length}</bdi></span></div>
    </div>`;
  }

  /* ── fill in the numbers: the answers are computed from the question's own matrices ── */
  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
  const fr = (a, b) => { if (b < 0) { a = -a; b = -b; } const g = gcd(a, b) || 1; return { n: a / g, d: b / g }; };
  const show = x => typeof x === 'object' ? (x.d === 1 ? String(x.n) : x.n + '/' + x.d) : String(x);
  const minus = s => String(s).replace(/-/g, '−');
  const value = s => { const m = String(s).replace(/−/g, '-').replace(/\s/g, '').match(/^([-+]?\d*\.?\d+)(?:\/(\d+))?$/); return m ? +m[1] / (m[2] ? +m[2] : 1) : NaN; };
  const same = (s, x) => Math.abs(value(s) - value(show(x))) < 0.006;
  const comb = (p, A, q, B) => A.map((r, i) => r.map((x, j) => p * x + q * B[i][j]));
  const prod = (A, B) => A.map(r => B[0].map((_, j) => r.reduce((s, x, k) => s + x * B[k][j], 0)));
  const Grid = ({ m, bars, col }) => html`<span className=${'hf-cgF-mx' + (bars ? '' : ' b')} style=${{ gridTemplateColumns: 'repeat(' + m[0].length + ', auto)' }}>${m.map((r, i) => r.map((x, j) => html`<span key=${i + '-' + j} className=${col === j ? 'k' : ''}>${minus(show(x))}</span>`))}</span>`;
  // tasks: { n: tab, l: what stands before the boxes, m: the answer matrix, how: [en, ar] }
  function Fill({ id, tasks, given }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id, 0), [v, setV] = H.K.useSlot(id + ':v', {}), [ck, setCk] = H.K.useSlot(id + ':c', {});
    const t = tasks[k], cells = t.m.flat(), at = i => (v[k] || {})[i] || '', right = cells.filter((x, i) => same(at(i), x)).length, c = !!ck[k];
    const put = (i, s) => { setV(Object.assign({}, v, { [k]: Object.assign({}, v[k], { [i]: s }) })); setCk(Object.assign({}, ck, { [k]: false })); };
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '9px' }}>
      ${given ? html`<div className="hf-cgF-ln">${given.map(([l, m], i) => html`<${React.Fragment} key=${i}><span>${l} =</span><${Grid} m=${m} /></${React.Fragment}>`)}</div>` : null}
      <div className="hf-cgF-tabs" role="group" aria-label=${ar ? 'المطلوب' : 'Tasks'}>${tasks.map((x, j) => html`<button key=${j} dir="ltr" aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${T(x.n)}</button>`)}</div>
      ${t.g ? html`<div className="hf-cgF-ln">${t.g.map(([l, m], i) => html`<${React.Fragment} key=${i}><span>${l} =</span><${Grid} m=${m} /></${React.Fragment}>`)}</div>` : null}
      <p className="hf-cgF-wk" dir=${ar ? 'rtl' : 'ltr'} style=${ar ? { direction: 'rtl', borderLeft: 0, paddingLeft: 0, borderRight: '3px solid var(--hf-k)', paddingRight: '9px' } : null}>${T(t.how[ar ? 1 : 0])}</p>
      <div className="hf-cgF-ln" key=${'m' + k}><span>${T(t.l)} =</span><span className="hf-cgF-mx b" style=${{ gridTemplateColumns: 'repeat(' + t.m[0].length + ', auto)' }}>${cells.map((x, i) => html`<input key=${i} value=${at(i)} aria-label=${'Row ' + (Math.floor(i / t.m[0].length) + 1) + ', column ' + (i % t.m[0].length + 1)} className=${c ? (same(at(i), x) ? 'ok' : 'no') : ''} spellCheck="false" autoComplete="off" onInput=${e => put(i, e.target.value)} onChange=${() => {}} />`)}</span></div>
      <div className="hf-row"><button className="hf-btn solid" onClick=${() => setCk(Object.assign({}, ck, { [k]: true }))}>${ar ? 'صحّح' : 'Check'}</button>
        <button className="hf-btn" onClick=${() => { setV(Object.assign({}, v, { [k]: Object.assign({}, cells.map(x => minus(show(x)))) })); setCk(Object.assign({}, ck, { [k]: true })); }}>${ar ? 'اعرض الإجابة' : 'Show the answer'}</button>
        ${c ? html`<span className="hf-score"><bdi>${right} / ${cells.length}</bdi></span>` : null}</div>
    </div>`;
  }
  /* ── the three line algorithms, exactly as on the slides (the same code as in the book of Lecture 3) ── */
  const num = v => String(+v.toFixed(3)), pt = p => `(${p[0]},${p[1]})`, sum = (v, a) => `${num(v)} ${a < 0 ? '-' : '+'} ${num(Math.abs(a))} = ${num(v + a)}`;
  const rnd = (y0, k, dy, dx) => Math.floor((2 * (y0 * dx + k * dy) + dx) / (2 * dx));
  function trace(alg, [x0, y0, x1, y1]) {
    const dx = x1 - x0, dy = y1 - y0, lo = alg === 'mid' ? dy : 2 * dy, hi = alg === 'mid' ? dy - dx : 2 * (dy - dx), start = alg === 'mid' ? dy - dx / 2 : 2 * dy - dx, rows = [{ p: [x0, y0], v: alg === 'dda' ? y0 : null }]; let y = y0, v = start;
    for (let k = 1; k <= dx; k++) { const yp = y; if (alg === 'dda') { y = rnd(y0, k, dy, dx); rows.push({ p: [x0 + k, y], v: y0 + k * dy / dx, up: y > yp, yp, half: (2 * k * dy) % (2 * dx) === dx }); } else { const up = v >= 0, inc = up ? hi : lo; if (up) y++; rows.push({ p: [x0 + k, y], v, up, yp, inc }); v += inc; } }
    return { alg, dx, dy, m: dy / dx, lo, hi, start, rows };
  }
  // one square a pixel; the true line goes through the centres
  function Px({ box, px, line, cur = -1, H: hh = 170, W = 326, axes = true, label }) {
    const [x0, y0, x1, y1] = box, a = axes ? 28 : 2, nx = x1 - x0 + 1, ny = y1 - y0 + 1, c = Math.min((W - a - 2) / nx, hh / ny, 30), L = a + (W - a - 2 - c * nx) / 2, X = x => L + (x - x0 + .5) * c, Y = y => 2 + (y1 - y + .5) * c, h = c * ny, sx = Math.ceil((x1 > 9 ? 21 : 12) / c), sy = Math.ceil(13 / c), tall = Math.ceil(h + (axes ? 20 : 4));
    let g = ''; for (let i = 0; i <= nx; i++) g += `M${L + i * c} 2V${2 + h}`; for (let i = 0; i <= ny; i++) g += `M${L} ${2 + i * c}H${L + nx * c}`;
    return html`<svg className="hf-cgF-Lsvg hf-in" viewBox=${`0 0 ${W} ${tall}`} width=${W} height=${tall} style=${{ maxWidth: '100%' }} role="img" aria-label=${label || 'Pixel grid'}><path d=${g} className="hf-cgF-Lgl" />${px.map((p, i) => html`<rect key=${i} x=${X(p[0]) - c / 2 + .7} y=${Y(p[1]) - c / 2 + .7} width=${c - 1.4} height=${c - 1.4} className=${i === cur ? 'hf-cgF-Lcur' : 'hf-cgF-Lpx'} />`)}
      ${line && html`<path d=${`M${X(line[0])} ${Y(line[1])}L${X(line[2])} ${Y(line[3])}`} className="hf-cgF-Lln" />`}${axes && Array.from({ length: nx }, (_, i) => i % sx === 0 && html`<text key=${'x' + i} x=${X(x0 + i)} y=${h + 17} textAnchor="middle">${x0 + i}</text>`)}${axes && Array.from({ length: ny }, (_, i) => i % sy === 0 && html`<text key=${'y' + i} x=${L - 5} y=${Y(y0 + i) + 5} textAnchor="end">${y0 + i}</text>`)}</svg>`;
  }
  const Draw = ({ l, H: hh }) => html`<${Px} box=${l} px=${trace('dda', l).rows.map(r => r.p)} line=${l} H=${hh} label=${`The pixels of the line ${pt(l)} to ${pt(l.slice(2))}`} />`;
  // the exam table of one algorithm; rows with a tie (half, d = 0, P = 0) are tinted
  const HEAD = { dda: ['x', 'y', 'Round(y)', 'Pixel'], mid: ['k', 'd', 'Choice', 'Next pixel'], bre: ['k', 'Pk', 'Pixel', 'Next P'] }, COLS = { dda: '.6fr 1fr 1.1fr 1.2fr', mid: '.5fr 1fr 1fr 1.3fr', bre: '.4fr .7fr 1.1fr 1.7fr' };
  const cells = (t, r, k) => t.alg === 'dda' ? [r.p[0], num(r.v), r.p[1], pt(r.p)] : !k ? (t.alg === 'mid' ? ['-', '-', 'start', pt(r.p)] : ['-', '-', pt(r.p), 'start']) : t.alg === 'mid' ? [k - 1, num(r.v), r.up ? 'NE' : 'E', pt(r.p)] : [k - 1, r.v, pt(r.p), k === t.dx ? 'stop' : sum(r.v, r.inc)];
  function Tr({ alg, l, from = 0, to = 99 }) { const t = trace(alg, l);
    return html`<div className="hf-cgF-Ltr hf-in" style=${{ gridTemplateColumns: COLS[alg] }}>${HEAD[alg].map((h, j) => html`<span key=${'h' + j} className="h">${h}</span>`)}${t.rows.map((r, k) => k < from || k > to ? null : cells(t, r, k).map((c, j) => html`<span key=${k + '-' + j} className=${r.half || (k && r.v === 0 && alg !== 'dda') ? 'z' : ''}>${c}</span>`))}</div>`; }

  // your turn: decide every pixel yourself; the numbers are updated for you
  function Walk({ id, alg, l }) {
    const ar = useAr(), [s, setS] = H.K.useSlot(id, { i: 0, w: 0, m: null }), t = trace(alg, l), { i, w, m } = s, n = t.rows[i + 1], done = !n, V = alg === 'mid' ? 'd' : 'P', yes = ar ? 'صح. ' : 'Right. ', L2 = x => `<bdi dir="ltr">${x}</bdi>`;
    const opts = done ? [] : alg === 'dda' ? [`y = ${n.yp}`, `y = ${n.yp + 1}`] : alg === 'mid' ? [`E  ${pt([n.p[0], n.yp])}`, `NE  ${pt([n.p[0], n.yp + 1])}`] : ['y stays', 'y + 1'];
    const pick = j => { const good = !!j === n.up; if (!good) return setS({ i, w: w + 1, m: ar ? (n.v === 0 && alg !== 'dda' ? `لأ: ${L2(V + ' = 0')} يبقى نطلع لفوق.` : alg === 'dda' ? `لأ: زوّد 0.5 وخد الـ floor.${n.half ? ' النص بيطلع لفوق.' : ''}` : `لأ: ${L2(`${V} = ${num(n.v)}`)} ${n.v < 0 ? 'سالبة، يبقى y ثابتة.' : 'موجبة، يبقى y بتزيد.'}`) : (n.v === 0 && alg !== 'dda' ? `No: ${V} = 0 goes up.` : alg === 'dda' ? `No: add 0.5 and take the floor.${n.half ? ' A half goes up.' : ''}` : `No: ${V} = ${num(n.v)} is ${n.v < 0 ? 'negative, so y stays.' : 'positive, so y goes up.'}`) });
      setS({ i: i + 1, w, m: yes + (alg === 'dda' ? L2(pt(n.p)) : L2(`${pt(n.p)}`) + (i + 1 < t.dx ? (ar ? ` والجديدة ${L2(`${V} = ${sum(n.v, n.inc)}`)}` : `, new ${V} = ${sum(n.v, n.inc)}`) : '')) }); };
    const ask = done ? (ar ? `خلصت: ${t.dx + 1} pixels. عدد الغلطات: ${w}.` : `Done: ${t.dx + 1} pixels, ${w} wrong ${w === 1 ? 'tap' : 'taps'}.`) : alg === 'dda' ? (ar ? `عند ${L2('x = ' + n.p[0])}: ${L2('y = ' + sum(t.rows[i].v, t.m))}. أنهي صف؟` : `x = ${n.p[0]}: y = ${sum(t.rows[i].v, t.m)}. Which row?`) : (ar ? `عندك ${L2(`<b>${V} = ${num(n.v)}</b>`)}. نروح فين؟` : `<b>${V} = ${num(n.v)}</b>. Where next?`), seen = t.rows.slice(alg === 'dda' ? 0 : 1, i + 1);
    return html`<div className="hf-cgF-Lgame hf-in"><${Px} box=${l} px=${t.rows.slice(0, i + 1).map(r => r.p)} cur=${i} line=${l} H=${130} W=${306} label="The pixels you have lit so far" />
      <p className="hf-cgF-Lcap">${m ? html`${T(m)}<br />` : ''}${T(ask)}</p>
      ${!done && html`<div className="hf-cgF-Lch" style=${{ gridTemplateColumns: '1fr 1fr' }}>${opts.map((o, j) => html`<button key=${j} onClick=${() => pick(j)}>${o}</button>`)}</div>`}
      <p className="hf-cgF-Lvals"><b>${alg === 'dda' ? 'y' : V}:</b> ${seen.map(r => num(r.v)).join(', ')}<br /><b>Pixels:</b> ${t.rows.slice(0, i + 1).map(r => pt(r.p)).join(' ')}</p>
      <div className="hf-row">${!done && html`<button className="hf-btn" onClick=${() => setS({ i: t.dx, w, m: null })}>${ar ? 'ورّيني الحل كله' : 'Show it all'}</button>`}${i > 0 && html`<button className="hf-btn" onClick=${() => setS({ i: 0, w: 0, m: null })}>${ar ? 'من الأول' : 'Start again'}</button>`}</div></div>`;
  }
  // pseudo code with holes: tap a hole to change it, then check
  function Holes({ id, lines, holes }) {
    const ar = useAr(), [v, setV] = H.K.useSlot(id, {}), [c, setC] = H.K.useSlot(id + ':c', false), right = holes.filter((h, j) => v[j] === h[1]).length;
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '8px' }}><div className="hf-cgF-Lbl">${lines.map((s, i) => html`<div key=${i}>${s.split(/(#\d)/).map((x, q) => /^#\d$/.test(x) ? (j => html`<button key=${q} className=${c && v[j] != null ? (v[j] === holes[j][1] ? 'ok' : 'no') : ''} aria-label=${'Blank ' + (j + 1) + ': ' + (v[j] == null ? 'empty' : holes[j][0][v[j]])} onClick=${() => { setV(Object.assign({}, v, { [j]: v[j] == null ? 0 : (v[j] + 1) % holes[j][0].length })); setC(false); }}>${v[j] == null ? '  ?  ' : holes[j][0][v[j]]}</button>`)(+x[1]) : x)}</div>`)}</div>
      <div className="hf-row"><button className="hf-btn solid" onClick=${() => setC(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { setV(Object.assign({}, holes.map(h => h[1]))); setC(true); }}>${ar ? 'ورّيني' : 'Show me'}</button>${c && html`<span className="hf-score"><bdi dir="ltr">${right} / ${holes.length}</bdi></span>`}</div></div>`;
  }

  // the pseudo code of the slides (step 1 shortened to fit the page)
  const HEADC = ['// Assume 0 <= m <= 1 , x0 < x1', 'Step1: input (x0,y0) and (x1,y1)', 'Step2: dx = x1 - x0', '       dy = y1 - y0'];
  const CODE = {
    dda: [...HEADC, '       m  = dy / dx', '       y  = y0', '       x  = x0', '       WritePixel(x, Round(y))', 'Step3: while (x < x1)', '  {', '    x = x + 1', '    y = y + m', '    WritePixel(x, Round(y))', '  }', 'Step4: Repeat step3 dx steps.'],
    mid: [...HEADC, '       d  = dy - dx/2', '       dE = dy', '       dNE = dy - dx', '       y = y0', '       x = x0', '       WritePixel(x, y)', 'Step3: while (x < x1)', '  {', '    x = x + 1', '    if (d < 0)', '      { d = d + dE }', '    else', '      { d = d + dNE', '        y = y + 1 }', '    WritePixel(x, y)', '  }', 'Step4: Repeat step3 dx steps.'],
    bre: [...HEADC, '       P  = 2*dy - dx', '       y = y0', '       x = x0', '       WritePixel(x, y)', 'Step3: while (x < x1)', '  {', '    x = x + 1', '    if (P < 0)', '      { P = P + 2*dy }', '    else', '      { P = P + 2*(dy - dx)', '        y = y + 1 }', '    WritePixel(x, y)', '  }', 'Step4: Repeat step3 dx steps.'] };

  /* ── pictures of our own: a plane with axes, a sequence of transformations, a clipped line ── */
  const f2 = v => String(+(+v).toFixed(2)), P2 = p => '(' + f2(p[0]) + ', ' + f2(p[1]) + ')', LR = s => '<bdi dir="ltr">' + s + '</bdi>';
  const RT = { direction: 'rtl', borderLeft: 0, paddingLeft: 0, borderRight: '3px solid var(--hf-k)', paddingRight: '9px' };
  function Plane({ box, polys = [], segs = [], dots = [], rect, H: hh = 190, W = 326, label }) {
    const [x0, y0, x1, y1] = box, c = Math.min((W - 26) / (x1 - x0), (hh - 20) / (y1 - y0)), L = 20 + (W - 26 - c * (x1 - x0)) / 2, h = c * (y1 - y0), X = x => L + (x - x0) * c, Y = y => 4 + (y1 - y) * c, tall = Math.ceil(h + 24), st = c < 17 ? 2 : 1;
    let g = ''; for (let x = x0; x <= x1; x++) g += `M${X(x)} 4V${4 + h}`; for (let y = y0; y <= y1; y++) g += `M${X(x0)} ${Y(y)}H${X(x1)}`;
    const tick = (a, z) => { const o = []; for (let v = a; v <= z; v++) if (v % st === 0) o.push(v); return o; };
    return html`<svg className="hf-cgF-Lsvg hf-in" viewBox=${`0 0 ${W} ${tall}`} width=${W} height=${tall} style=${{ maxWidth: '100%' }} role="img" aria-label=${label || 'Drawing on a grid'}>
      <path d=${g} className="hf-cgF-Lgl" />${x0 <= 0 && x1 >= 0 ? html`<path d=${`M${X(0)} 4V${4 + h}`} className="hf-cgF-ax" />` : null}${y0 <= 0 && y1 >= 0 ? html`<path d=${`M${X(x0)} ${Y(0)}H${X(x1)}`} className="hf-cgF-ax" />` : null}
      ${tick(x0, x1).map(v => html`<text key=${'x' + v} x=${X(v)} y=${h + 19} textAnchor="middle">${v}</text>`)}${tick(y0, y1).map(v => html`<text key=${'y' + v} x=${X(x0) - 5} y=${Y(v) + 5} textAnchor="end">${v}</text>`)}
      ${rect ? html`<rect x=${X(rect[0])} y=${Y(rect[3])} width=${(rect[2] - rect[0]) * c} height=${(rect[3] - rect[1]) * c} className="hf-cgF-win" />` : null}
      ${polys.map((o, i) => { const m = o.p.reduce((s, q) => [s[0] + q[0] / o.p.length, s[1] + q[1] / o.p.length], [0, 0]); return html`<g key=${i}><path d=${'M' + o.p.map(q => X(q[0]) + ' ' + Y(q[1])).join('L') + 'Z'} className=${o.on ? 'hf-cgF-pon' : 'hf-cgF-pol'} />${o.n != null ? html`<text x=${X(m[0])} y=${Y(m[1]) + 5} textAnchor="middle">${o.n}</text>` : null}</g>`; })}
      ${segs.map((o, i) => html`<path key=${i} d=${`M${X(o.p[0][0])} ${Y(o.p[0][1])}L${X(o.p[1][0])} ${Y(o.p[1][1])}`} className=${o.on ? 'hf-cgF-son' : 'hf-cgF-sol'} />`)}
      ${dots.map((q, i) => html`<circle key=${i} cx=${X(q[0])} cy=${Y(q[1])} r="4.5" className="hf-cgF-dot" />`)}</svg>`;
  }
  // 3×3 matrices of the steps: ['T', tx, ty], ['R', degrees], ['S', sx, sy]
  const snap = v => Math.abs(v - Math.round(v)) < 1e-9 ? Math.round(v) + 0 : v;
  const mat = s => { if (s[0] === 'T') return [[1, 0, s[1]], [0, 1, s[2]], [0, 0, 1]]; if (s[0] === 'S') return [[s[1], 0, 0], [0, s[2], 0], [0, 0, 1]]; const a = s[1] * Math.PI / 180, c = snap(Math.cos(a)), n = snap(Math.sin(a)); return [[c, 0 - n, 0], [n, c, 0], [0, 0, 1]]; };
  const nameOf = s => s[0] === 'R' ? 'R(' + s[1] + '°)' : s[0] + '(' + s[1] + ', ' + s[2] + ')';
  const at2 = (M, q) => [0, 1].map(i => snap(M[i][0] * q[0] + M[i][1] * q[1] + M[i][2]));
  // walk through a sequence in the order of work: the shape, the matrix up to now, the corners
  function Seq({ id, runs, shape, dot, box, H: hh }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id, 0), [o, setO] = H.K.useSlot(id + ':i', {});
    const R = runs[k], i = o[k] || 0, go = v => setO(Object.assign({}, o, { [k]: v }));
    const Ms = R.s.reduce((a, s) => a.concat([prod(mat(s), a[a.length - 1])]), [[[1, 0, 0], [0, 1, 0], [0, 0, 1]]]), pos = Ms.map(M => shape.map(q => at2(M, q)));
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      ${runs.length > 1 ? html`<div className="hf-cgF-tabs" role="group" aria-label=${ar ? 'القراءات' : 'Readings'}>${runs.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${T(x.n[ar ? 1 : 0])}</button>`)}</div>` : null}
      <${Plane} box=${box} H=${hh || 180} polys=${pos.slice(0, i + 1).map((p, j) => ({ p, on: j === i, n: j ? j : 'S' }))} dots=${dot ? [dot] : []} label="The shape after every step" />
      <p className="hf-cgF-wk" dir=${ar ? 'rtl' : 'ltr'} style=${ar ? RT : null}>${T(i ? tt(ar, 'Step ' + i + ': <b>' + nameOf(R.s[i - 1]) + '</b>. Corners: ' + pos[i].map(P2).join(' '), 'خطوة ' + i + ': ' + LR('<b>' + nameOf(R.s[i - 1]) + '</b>') + '. الأركان: ' + LR(pos[i].map(P2).join(' '))) : tt(ar, 'S is the start. ' + R.t[0], 'الحرف S هو البداية. ' + R.t[1]))}</p>
      ${i ? html`<div className="hf-cgF-ln"><span>${R.s.slice(0, i).map(nameOf).reverse().join(' ')} =</span><${Grid} m=${Ms[i].map(r => r.map(v => f2(v)))} /></div>` : null}
      <div className="hf-row"><button className="hf-btn" disabled=${!i} onClick=${() => go(i - 1)}>${ar ? 'اللي قبلها' : 'Back'}</button><button className="hf-btn solid" disabled=${i === R.s.length} onClick=${() => go(i + 1)}>${ar ? 'الخطوة اللي بعدها' : 'Next step'}</button></div></div>`;
  }

  // Cohen-Sutherland, exactly as in the lecture: code T B R L, clip the outside end at its first 1 from the left, recode, test again
  const codeOf = (p, w) => [p[1] > w[3] + 1e-9, p[1] < w[1] - 1e-9, p[0] > w[2] + 1e-9, p[0] < w[0] - 1e-9].map(v => v ? 1 : 0).join('');
  const bits = (a, b, f) => [0, 1, 2, 3].map(i => f(+a[i], +b[i]) ? 1 : 0).join('');
  function clipRun({ a, b, w }) {
    const m = (b[1] - a[1]) / (b[0] - a[0]), out = []; let p = [a, b], what = null;
    for (;;) {
      const c = p.map(q => codeOf(q, w)), or = bits(c[0], c[1], (x, y) => x || y), and = bits(c[0], c[1], (x, y) => x && y), end = or === '0000' ? 'accept' : and !== '0000' ? 'reject' : null;
      out.push({ p: p.slice(), c, or, and, end, what, m }); if (end) return out;
      const i = c[0] !== '0000' ? 0 : 1, e = c[i].indexOf('1'), q = e < 2 ? [a[0] + ((e ? w[1] : w[3]) - a[1]) / m, e ? w[1] : w[3]] : [e === 2 ? w[2] : w[0], a[1] + m * ((e === 2 ? w[2] : w[0]) - a[0])];
      what = { i, e, q, code: c[i], now: codeOf(q, w) }; p = p.map((o, j) => j === i ? q : o);
    }
  }
  const EDGE = ['T', 'B', 'R', 'L'];
  function Clip({ id, probs }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id, 0), [o, setO] = H.K.useSlot(id + ':i', {});
    const Q = probs[k], R = clipRun(Q), i = o[k] || 0, r = R[i], n = Q.nm, go = v => setO(Object.assign({}, o, { [k]: v })), w = r.what, nq = w && (w.e < 2 ? 'y = ' + f2(w.q[1]) + ', x = ' + f2(w.q[0]) : 'x = ' + f2(w.q[0]) + ', y = ' + f2(w.q[1]));
    const say = [];
    if (w) say.push(tt(ar, n[w.i] + ' = ' + w.code + ', its first 1 is <b>' + EDGE[w.e] + '</b>: ' + nq + '. New code ' + w.now + '.', 'النقطة ' + LR(n[w.i] + ' = ' + w.code) + '، أول 1 هو <b>' + EDGE[w.e] + '</b>: ' + LR(nq) + '. الكود الجديد ' + LR(w.now) + '.'));
    say.push(r.end === 'accept' ? tt(ar, 'OR = 0000: accept. Visible: <b>' + r.p.map(P2).join(' to ') + '</b>.', 'الـ OR بـ 0000، يبقى accept. الجزء الظاهر: ' + LR('<b>' + r.p.map(P2).join(' to ') + '</b>') + '.')
      : r.end === 'reject' ? tt(ar, 'AND = ' + r.and + ', not 0000: <b>reject</b>. Nothing is visible.', 'الـ AND بـ ' + LR(r.and) + ' مش 0000، يبقى <b>reject</b>. مفيش حاجة ظاهرة.')
        : tt(ar, 'OR = ' + r.or + ': no accept. AND = 0000: no reject. So clip.', 'الـ OR بـ ' + LR(r.or) + ' يبقى مفيش accept. والـ AND بـ 0000 يبقى مفيش reject. يبقى نقص.'));
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-cgF-tabs" role="group" aria-label=${ar ? 'المسائل' : 'Problems'}>${probs.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${T(x.n[ar ? 1 : 0])}</button>`)}</div>
      <p className="hf-cgF-src">${T(tt(ar, Q.from[0], Q.from[1]))}</p>
      <${Plane} box=${Q.box} H=${158} rect=${Q.w} segs=${[{ p: [Q.a, Q.b] }].concat(r.end === 'reject' ? [] : [{ p: r.p, on: true }])} dots=${r.end === 'reject' ? [] : r.p} label="The window and the line" />
      <${TB} head=${true} cols="1fr 1.5fr 1fr" rows=${[[tt(ar, 'point', 'النقطة'), tt(ar, 'now at', 'مكانها'), 'T B R L'], [n[0], P2(r.p[0]), r.c[0]], [n[1], P2(r.p[1]), r.c[1]]]} />
      <div className="hf-cgF-chain" key=${k + '-' + i} style=${{ minHeight: '84px', alignContent: 'start' }}>${say.map((s, j) => html`<p key=${j} className="hf-in">${T(s)}</p>`)}</div>
      <div className="hf-row"><button className="hf-btn" disabled=${!i} onClick=${() => go(i - 1)}>${ar ? 'ارجع' : 'Back'}</button><button className="hf-btn solid" disabled=${i === R.length - 1} onClick=${() => go(i + 1)}>${ar ? 'الخطوة اللي بعدها' : 'Next step'}</button></div></div>`;
  }
  // the nine regions: tap the right one
  const REG = ['1001', '1000', '1010', '0001', '0000', '0010', '0101', '0100', '0110'], ASKR = ['0110', '1001', '0010', '0000', '0101', '1000'];
  function Regions({ id }) {
    const ar = useAr(), [s, setS] = H.K.useSlot(id, { i: 0, w: 0, x: null }), done = s.i >= ASKR.length, c = ASKR[s.i], seen = ASKR.slice(0, s.i);
    const place = r => { const j = REG.indexOf(r), a = Math.floor(j / 3), z = j % 3; return ar ? [['فوق', '', 'تحت'][a], ['شمال', '', 'يمين'][z]].filter(Boolean).join(' و') || 'جوه الـ window' : [['above', '', 'below'][a], ['left', '', 'right'][z]].filter(Boolean).join(' and ') || 'inside the window'; };
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '8px' }}>
      <div className="hf-cgF-reg" dir="ltr">${REG.map((r, j) => html`<button key=${r} className=${(j === 4 ? 'w0 ' : '') + (seen.includes(r) || done ? 'ok' : s.x === r ? 'no' : '')} aria-label=${'Region ' + (j + 1)} onClick=${() => { if (!done) setS(r === c ? { i: s.i + 1, w: s.w, x: null } : { i: s.i, w: s.w + 1, x: r }); }}>${seen.includes(r) || done || s.x === r ? r : j === 4 ? 'window' : '?'}</button>`)}</div>
      <p className="hf-cgF-wk" dir=${ar ? 'rtl' : 'ltr'} style=${ar ? RT : null}>${T(done ? tt(ar, 'All six found. Wrong taps: ' + s.w + '.', 'لقيت الستة. عدد الغلطات: ' + s.w + '.') : (s.x ? tt(ar, 'That one is ' + place(s.x) + ': ' + s.x + '. ', 'دي ' + place(s.x) + ': ' + LR(s.x) + '. ') : '') + tt(ar, 'Tap the region <b>' + c + '</b>.', 'دوس على المنطقة ' + LR('<b>' + c + '</b>') + '.'))}</p>
      ${s.i || s.w ? html`<div className="hf-row"><button className="hf-btn" onClick=${() => setS({ i: 0, w: 0, x: null })}>${ar ? 'من الأول' : 'Start again'}</button></div>` : null}</div>`;
  }

  // the three pseudo codes behind tabs; coloured = the lines that differ from the next one
  const ALG = [['dda', 'DDA'], ['mid', 'Midpoint'], ['bre', 'Bresenham']];
  const AlgTabs = ({ k, set }) => html`<div className="hf-cgF-tabs" role="group" aria-label="Algorithms">${ALG.map((x, j) => html`<button key=${j} dir="ltr" aria-pressed=${String(j === k)} onClick=${() => set(j)}>${x[1]}</button>`)}</div>`;
  function Codes({ id }) {
    const [k, setK] = H.K.useSlot(id, 0), others = [0, 1, 2].filter(j => j !== k).map(j => CODE[ALG[j][0]]);
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}><${AlgTabs} k=${k} set=${setK} />
      <pre className="hf-cgF-pre" key=${k}>${CODE[ALG[k][0]].map((s, i) => html`<span key=${i} className=${others.some(o => o.includes(s)) ? '' : 'k'}>${s + '\n'}</span>`)}</pre></div>`;
  }
  // one line, three algorithms
  function Walks({ id, l }) {
    const [k, setK] = H.K.useSlot(id, 0);
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}><${AlgTabs} k=${k} set=${setK} /><${Walk} key=${k} id=${id + ALG[k][0]} alg=${ALG[k][0]} l=${l} /></div>`;
  }
  const css = c => 'rgb(' + c.map(v => Math.round(v * 255)).join(',') + ')', on = c => 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2] > 0.5 ? '#111' : '#fff';
  const Swatches = ({ items }) => html`<div className="hf-cgF-sws hf-in" dir="ltr" style=${{ gridTemplateColumns: `repeat(${items.length}, minmax(0,1fr))` }}>${items.map(([n, c], i) => html`<div key=${i} style=${{ background: css(c), color: on(c) }}>${n}</div>`)}</div>`;
  const pix = (alg, l) => trace(alg, l).rows.map(r => pt(r.p)).join(' '), dec = (alg, l) => trace(alg, l).rows.slice(1).map(r => num(r.v)).join(', ');
  // the mock's choice questions: one reason per question; the answers of all pages are kept together so the last page can count them
  function MockQ({ from, to }) {
    const ar = useAr(), [p, setP] = H.K.useSlot('mock', {}), [last, setLast] = H.K.useSlot('mock:l' + from, null);
    return html`<div className="hf-cgF-rp hf-in">${MOCK.slice(from, to).map((q, j) => { const i = from + j, wd = Math.max(...q.o.map(o => strip(o).length));
        return html`<div key=${i}><p className="q">${T((i + 1) + '. ' + q.q)}</p><div className="os" style=${{ gridTemplateColumns: 'repeat(' + (q.c || (wd <= 7 ? 4 : wd <= 22 ? 2 : 1)) + ', minmax(0,1fr))' }}>${q.o.map((o, x) => html`<button key=${x} className=${p[i] == null ? '' : x === q.a ? 'ok' : x === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === x)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: x })); setLast(i); }}>${T(o)}</button>`)}</div></div>`; })}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${last != null ? T((ar ? 'سؤال ' : 'Question ') + (last + 1) + ': ' + MOCK[last].w[ar ? 1 : 0]) : ar ? 'اختار، والسبب هيظهر هنا.' : 'Pick, and the reason appears here.'}</p></div>`;
  }
  function MockScore() {
    const ar = useAr(), [p, setP] = H.K.useSlot('mock', {}), n = Object.keys(p).length, r = MOCK.filter((q, i) => p[i] === q.a).length;
    return html`<div className="hf-cgF-sc hf-in"><span>${ar ? 'الاختياري، جاوبت ' : 'Choices, answered '}<bdi>${n} / 10</bdi></span>${n ? html`<button className="hf-btn" onClick=${() => setP({})}>${ar ? 'من الأول' : 'Again'}</button>` : null}<b dir="ltr">${r} / 10</b></div>`;
  }

  // the mock final: our own questions and numbers, in the shape of the newest final. One reason per question.
  const MOCK = [
    { q: 'DDA from (0,0) to (8,2). Which pixel is lit at x = 6?', o: ['(6,1)', '(6,2)', '(6,3)', '(6,0)'], a: 1, w: ['m = 2/8 = 0.25, so y = 6 × 0.25 = 1.5. Round(1.5) = Floor(2.0) = 2.', 'الميل ' + '<bdi dir="ltr">2/8 = 0.25</bdi>' + '، يبقى ' + '<bdi dir="ltr">y = 1.5</bdi>' + ' والتقريب بيطلّعها 2.'] },
    { q: 'Midpoint: dx = 9 and dy = 4. The first d is', o: ['-0.5', '0.5', '-1', '4'], a: 0, w: ['d = dy - dx/2 = 4 - 4.5 = -0.5. The -1 is the first P of Bresenham.', 'القيمة ' + '<bdi dir="ltr">d = 4 - 4.5 = -0.5</bdi>' + '. والـ ' + '<bdi dir="ltr">-1</bdi>' + ' دي أول P في Bresenham.'] },
    { q: 'Bresenham: P = 0. The next pixel is', o: ['same y', 'y + 1', 'y - 1', 'stop'], a: 1, w: ['The test is P &lt; 0. Zero is not smaller than zero, so y goes up.', 'الاختبار هو ' + '<bdi dir="ltr">P &lt; 0</bdi>' + '، والصفر مش أصغر من صفر، يبقى y بتزيد.'] },
    { q: 'M = R(90°) · T(3,0). Which step is done first?', o: ['the rotation', 'the translation', 'both together', 'no order'], a: 1, w: ['The matrix nearest to the point works first, and it is the one at the right.', 'أول خطوة هي المصفوفة اللي أقصى اليمين، جنب النقطة.'] },
    { q: 'P(2,8) is scaled to Q(6,4). Then (sx, sy) =', o: ['(4, -4)', '(3, 0.5)', '(0.33, 2)', '(3, 2)'], a: 1, w: ['New over old: 6/2 = 3 and 4/8 = 0.5. Subtracting is for a translation.', 'الجديد على القديم: ' + '<bdi dir="ltr">6/2 = 3</bdi>' + ' و ' + '<bdi dir="ltr">4/8 = 0.5</bdi>' + '. الطرح بتاع الـ translation.'] },
    { q: 'A rotation in the z-x plane is about the', o: ['x axis', 'y axis', 'z axis', 'no axis'], a: 1, w: ['The letter that is missing from "z-x" is y.', 'الحرف الناقص من اسم الـ plane هو y.'] },
    { q: 'Window (0,0) to (5,3). The code T B R L of (7,-1) is', o: ['1010', '0110', '0101', '0010'], a: 1, w: ['Below: B = 1. Right: R = 1. So 0110.', 'النقطة تحت يبقى ' + '<bdi dir="ltr">B = 1</bdi>' + '، ويمين يبقى ' + '<bdi dir="ltr">R = 1</bdi>' + '. الكود 0110.'] },
    { q: 'Two ends have the codes 1001 and 1000. The line is', c: 4, o: ['accepted', 'rejected', 'clipped', 'visible'], a: 1, w: ['AND = 1000, not 0000: both ends are above the window.', 'الـ AND بـ 1000 مش أصفار: الطرفين فوق الـ window.'] },
    { q: 'Magenta ink on white paper absorbs', o: ['red', 'green', 'blue', 'nothing'], a: 1, w: ['M = W - G: it takes green away and reflects red and blue.', 'المعادلة ' + '<bdi dir="ltr">M = W - G</bdi>' + ': بيمتص الأخضر ويرجّع الأحمر والأزرق.'] },
    { q: 'RGB with 4 bits for each colour: how many colours?', o: ['48', '4096', '64', '12'], a: 1, w: ['3 × 4 = 12 bits, and 2^12 = 4096.', 'عندك ' + '<bdi dir="ltr">3 × 4 = 12</bdi>' + ' bits، و ' + '<bdi dir="ltr">2^12 = 4096</bdi>' + '.'] }
  ];
  // move the right answers around, so the place gives nothing away
  [2, 0, 1, 3, 0, 1, 2, 3, 0, 2].forEach((to, i) => { const q = MOCK[i], r = q.o[q.a]; q.o.splice(q.a, 1); q.o.splice(to, 0, r); q.a = to; });

  // the clipping problems: a and b are the ends, w = [xmin, ymin, xmax, ymax]
  const CLIPS = [
    { n: ['Final', 'الفاينل'], from: ['The same numbers in all four finals', 'نفس الأرقام في الأربع فاينالات'], nm: ['P1', 'P2'], a: [-1, 0], b: [4, 5], w: [0, 0, 5, 3], box: [-2, -1, 6, 6] },
    { n: ['Sheet AB', 'شيت AB'], from: ['Sheet 5, Q2: an end with two 1 bits', 'شيت 5 سؤال 2: طرف فيه اتنين 1'], nm: ['A', 'B'], a: [1, 1], b: [3, 5], w: [2, 2, 5, 4], box: [0, 0, 7, 6] },
    { n: ['Sheet EI', 'شيت EI'], from: ['Sheet 5, Q3 c', 'شيت 5 سؤال 3 جزء c'], nm: ['E', 'I'], a: [4, 1], b: [8, 6], w: [3, 3, 6, 5], box: [1, 0, 10, 7] },
    { n: ['ours', 'من عندنا'], from: ['Our numbers', 'أرقام من عندنا'], nm: ['A', 'B'], a: [0, 2], b: [8, 6], w: [1, 1, 6, 4], box: [-1, 0, 9, 7] },
    { n: ['late no', 'رفض متأخر'], from: ['Lecture 7: rejected only after a clip ‡', 'محاضرة 7: اترفض بعد أول قصة ‡'], nm: ['A', 'B'], a: [-2, 2], b: [2, 6], w: [0, 0, 5, 3], box: [-3, -1, 6, 7] }
  ];
  const SQ = [[0, 0], [1, 0], [1, 1], [0, 1]], TRI = [[2, 2], [4, 2], [3, 4]];
  const RZ90 = [[0, -1, 0, 0], [1, 0, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]], RX90 = [[1, 0, 0, 0], [0, 0, -1, 0], [0, 1, 0, 0], [0, 0, 0, 1]], FYZ = [[-1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]];

  H.chapters.cg.final = {
    title: 'Every Pixel Is a Mark', kicker: 'Final revision', run: 'final revision',
    ar: { title: 'كل pixel بدرجة', kicker: 'المراجعة النهائية', run: 'المراجعة النهائية' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, Grow, Gap, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      // the doctors' questions of any lecture; the pattern sees the text without spaces and tags, then | and the source
      const norm = s => strip(s).replace(/[\s\u2061]+/g, '');
      const AQ = n => ((window.AR && window.AR.cg && window.AR.cg.lectures && window.AR.cg.lectures[n]) || {}).quiz || [];
      const get = (n, re) => { const l = kit.course.lectures.find(l => l.n === n), i = l.quiz.findIndex(x => x.src && re.test(norm(x.q) + '|' + norm(x.src))), q = l.quiz[i], a = AQ(n)[i]; return q ? [Object.assign({}, q, { src: String(q.src).split(' · Sheet')[0], o: q.o.map(o => [o[0], noref(o[1])]) }), a && a.map(noref)] : null; };
      const wide = q => { const w = q.o.map(o => norm(o[0]).length); return Math.max(...w) <= 6 ? 4 : w.filter((x, i) => x <= 18 && (w[i % 2 ? i - 1 : i + 1] || 0) <= 18).length > 1 ? 2 : 1; };
      const rq = (id, ...res) => { const qs = res.map(([n, re]) => get(n, re)).filter(Boolean); return html`<${Box} kind="exam"><${Rapid} id=${id} qs=${qs} cols=${qs.map(g => wide(g[0]))} /></${Box}>`; };
      const page = (el, sec) => ({ el, sec });
      const b = s => '<bdi dir="ltr">' + s + '</bdi>';
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const p = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const h1 = (en, ar) => html`<${H1}>${T(t(en, ar))}</${H1}>`, h2 = (en, ar) => html`<${H2}>${X(en, ar)}</${H2}>`;
      const hand = (en, ar, red) => html`<${Hand} red=${red}>${X(en, ar)}</${Hand}>`;
      const talk = (who, en, ar, flip) => html`<${Talk} who=${who} flip=${flip}>${X(en, ar)}</${Talk}>`;
      const watch = (en, ar) => html`<${Box} kind="watch">${S(en, ar)}</${Box}>`;
      const box = (kind, el) => html`<${Box} kind=${kind}>${el}</${Box}>`;
      const ex = (h, lines, k) => html`<${Ex} t=${h} k=${k}>${lines}</${Ex}>`;
      const kn = (en, ar) => html`<${Kn} items=${A ? ar : en} />`;
      const tb = (cols, rows, head = true) => html`<${TB} head=${head} cols=${cols} rows=${rows} />`;
      const sec = n => t('L' + n + ' · ' + LEC[n - 1].en, 'محاضرة ' + n + ' · ' + LEC[n - 1].ar);
      const know = n => html`<${H2}>${T(t('L' + n + ': you must know', 'محاضرة ' + n + ': لازم تعرف'))}</${H2}>`;
      // tabs of a problem. st: one step (words, then formulas). F: a real paper. G: a lecture or sheet example. V: a variant of ours. R: the recipe
      const st = (en, ar, ...f) => [A ? ar : en].concat(f);
      const F = (n, y, q, s) => ({ n, from: t(y, y.replace(/Midterm/g, 'ميدتيرم').replace(/Finals?/g, 'فاينل').replace(/Summer/g, 'صيفي').replace(/all four/, 'الأربعة كلهم').replace(/ and /g, ' و ').replace(/,/g, '،').replace(/\d+\/\d+/g, b)), q, s });
      const G = (n, en, ar, q, s) => ({ n, from: t(en, ar), q, s });
      const V = (q, s) => ({ n: t('ours', 'من عندنا'), from: t('Our variant, new numbers', 'تدريب من عندنا بأرقام جديدة'), q, s });
      const R = (en, ar) => ({ n: t('Recipe', 'الوصفة'), r: A ? ar : en });
      const MK = (n, q, s) => ({ n, from: t('Mock final, our numbers', 'امتحان تجريبي بأرقامنا'), q, s });
      const prob = (id, ...tabs) => html`<${Prob} id=${'p-' + id} tabs=${tabs} />`;
      const mono = s => '<span class="ltr" style="font:600 13px/1.5 var(--mono);overflow-wrap:anywhere">' + s + '</span>';
      return [
        /* ── how to use, opener, map ── */
        page(html`
          ${h2('How to use this book', 'إزاي تستخدم الكتاب ده')}
          <div className="hf-cgF-steps hf-in">
            <p><b>1</b><span>${X('<b>Rate yourself</b> below, one tap per lecture.', '<b>قيّم نفسك</b> تحت، دوسة لكل محاضرة.')}</span></p>
            <p><b>2</b><span>${X('<b>Hot list</b>, then the pages to memorise.', '<b>الـ hot list</b>، وبعدها صفحات الحفظ.')}</span></p>
            <p><b>3</b><span>${X('<b>Lectures</b>, in the order the finals ask them.', '<b>المحاضرات</b>، بترتيب اهتمام الفاينل بيها.')}</span></p>
            <p><b>4</b><span>${X('<b>The problems</b> with a pen, then the short mock.', '<b>المسائل</b> بالقلم، وبعدها الامتحان التجريبي.')}</span></p>
          </div>
          <${Ready} />
          <${ReadySum} />
          ${S('‡ = not on the slides, or it corrects them.', 'علامة ‡ معناها مش في السلايدز، أو تصحيح ليها.')}`, t('How to use this book', 'إزاي تستخدم الكتاب')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">★</span><span className="t">${A ? html`المراجعة النهائية<br/>الـ Computer Graphics` : html`Final revision<br/>Computer Graphics`}</span></div>
            <${Gap} h=${8} />${h1('Every Pixel Is a Mark', 'كل pixel بدرجة')}</div>
          <${Draw} l=${[5, 3, 15, 10]} H=${92} />
          ${talk('dev', 'Lines, matrices, clipping, colours, screens... where do I start?', 'خطوط ومصفوفات و clipping وألوان وشاشات... أبدأ منين؟')}
          ${talk('lens', 'With the papers. <b>One clipping line</b> came with the same numbers in all four finals. A pseudo code and a trace came in all four too.', 'من الامتحانات. فيه <b>خط clipping واحد</b> جه بنفس الأرقام في الأربع فاينالات. والكود والـ trace برضه في الأربعة.', true)}
          ${talk('cpu', 'I like exams like that. No surprises, only signs.', 'بحب الامتحانات دي. مفيش مفاجآت، فيه إشارات بس.')}`, t('Opener', 'البداية')),

        page(html`
          ${h2('The big picture: nine stops', 'الصورة الكبيرة: تسع محطات')}
          <div className="hf-cgF-legend hf-in">${[1, 2, 3, 4].map(g => html`<span key=${g}><i className=${'hf-cgF-g' + g}></i>${T(GRP[g][A ? 1 : 0])}</span>`)}</div>
          <${CourseMap} />
          <${Hand} arrow="up">${t('tap a stop', 'دوس على محطة')}</${Hand}>`, t('The big picture', 'الصورة الكبيرة')),

        page(html`
          ${h2('How the ideas connect', 'الأفكار مربوطة ببعض إزاي')}
          ${p('Four threads run through the course. Pick one and see which lectures light up.', 'فيه أربع خيوط ماشيين في المادة. اختار واحد وشوف أنهي محاضرات بتنوّر.')}
          <${Threads} />
          <${Grow} />
          ${hand('the threads are ours, the facts are from the lectures', 'الربط من عندنا، والمعلومات من المحاضرات')}`),

        /* ── anatomy ── */
        page(html`
          ${h2('Anatomy of the final', 'تشريح الفاينل')}
          ${p('We have four finals and four midterms. Every final is <b>2 hours</b>: three of 60 marks and one of 50. Tap a paper.', 'معانا أربع فاينالات وأربع ميدتيرمات. كل فاينل <b>ساعتين</b>: تلاتة من 60 درجة وواحد من 50. دوس على امتحان.')}
          <${Paper} />
          ${S('Sum 24 = the summer final of 2023/24.', 'اسم ' + b('Sum 24') + ' هو فاينل الصيفي ' + b('2023/24') + '.')}`, t('Anatomy of the final', 'تشريح الفاينل')),

        page(html`
          ${h2('Where the marks go', 'الدرجات رايحة فين')}
          <div className="hf-cgF-legend hf-in">${[[B1, 'Lines (L3)', 'الخطوط (L3)'], [B2, 'Transformations (L5, L6)', 'التحويلات (L5 و L6)'], [B4, 'Viewing, clipping (L7)', 'الـ clipping (L7)'], [B3, 'Screens and colour (L1, L2, L8)', 'الشاشات والألوان']].map(g => html`<span key=${g[1]}><i style=${{ background: g[0] }}></i>${T(g[A ? 2 : 1])}</span>`)}</div>
          <${Marks} />
          ${p('We added these up from the papers, choices included. Transformations take the most, lines come next. (The 2023/24 bar adds to 65: you leave out one 5-mark part.)', 'جمعناها من الورق نفسه ومعاها الاختياري. التحويلات أكتر حاجة وبعدها الخطوط. (شريط ' + b('2023/24') + ' مجموعه 65 عشان بتسيب جزء بـ 5 درجات.)')}
          ${watch('<b>Circles and filling (L4)</b> and the <b>Godot labs (L9)</b> are in no paper we have. That is what happened, not a promise: check with your doctors.', '<b>الدايرة والملء (L4)</b> و <b>لاب Godot (L9)</b> مش في أي امتحان معانا. ده اللي حصل مش وعد: اتأكد من الدكاترة.')}`),

        page(html`
          ${h2('The hot list', 'الـ hot list')}
          ${p('How many times each topic was asked. <b>Blue</b>: finals. <b>Orange</b>: midterms (forms A and B count as two). Last number: in how many finals.', 'كل موضوع جه كام مرة. <b>الأزرق</b> فاينالات، <b>والبرتقالي</b> ميدتيرمات (نموذج A و B بيتعدوا اتنين). وآخر رقم: جه في كام فاينل.')}
          <${Hot} />`),

        page(html`
          ${h2('Which written problem, which paper?', 'أنهي سؤال مقالي في أنهي امتحان؟')}
          <${Types} />
          ${hand('S = summer final 23/24, M = midterms', 'الحرف S فاينل الصيفي، و M الميدتيرمات')}`),

        page(html`
          ${h2('The choices that come back', 'الاختياري اللي بيرجع')}
          ${p('The same words, paper after paper. Learn these ten first.', 'نفس الكلام من امتحان لامتحان. احفظ العشرة دول الأول.')}
          ${tb('minmax(0,1.35fr) minmax(0,1.2fr) 42px', [[t('asked', 'السؤال'), t('answer', 'الإجابة'), t('finals', 'كام')],
            [t('digitizing a picture into pixel-intensity', 'تحويل الصورة لـ pixels'), 'Scan conversion', '4/4'], ['DDA', 'Digital differential analyzer', '4/4'],
            ['Translation', t('straight line path', 'مسار مستقيم'), '4/4'], [t('alters the size', 'بيغير المقاس'), 'Scaling', '4/4'], [t('1s in a 3×3 shear', 'كام 1 في الـ shear'), '3', '4/4'], [t('basic transformations', 'التحويلات الأساسية'), 'All of the mentioned', '4/4'],
            [b('d1 &lt; d2'), t('Pk is negative', 'الـ Pk سالبة'), '3/4'], [t('2D reflection turns by', 'الانعكاس بيلف'), '180 degree', '3/4'], [b('(5,7,3) + (-2,-1,3)'), b('(3, 6, 6)'), '3/4'], [t('removing parts outside a window', 'شيل اللي بره الـ window'), 'Clipping', '3/4']])}`),

        page(html`
          ${h2('Printed strangely: read this first', 'مطبوع بشكل غريب: اقرا ده الأول')}
          ${kn(['<b>T(2,0) R(90) T(0,1)</b>, Final 2023/24: a list in <b>time order</b>. Sheet 4 prints a similar list as a <b>product</b>. The arrows of the figure decide.',
            '<b>"For a point to be clipped..."</b>: two options are two halves of the same test, y and x. Both are equally true, so no single answer is sure ‡.',
            '<b>"Coordinates of the point in polar form"</b>: they want the <b>rotated</b> point, r cos(Φ+θ), r sin(Φ+θ).',
            '<b>"Reflection rotates by 180"</b>: the slide wording. The turn is about the mirror line, not inside the page.',
            '<b>Refresh rate</b>: the slide says raster lines per second. The choices say how often the picture is <b>redrawn</b>. Choose that.'],
          ['القايمة ' + b('T(2,0) R(90) T(0,1)') + ' في فاينل ' + b('2023/24') + ' مكتوبة <b>بترتيب التنفيذ</b>. شيت 4 كاتب قايمة شبهها <b>كضرب</b>. اللي يحسم هو أسهم الرسمة.',
            'سؤال ' + b('"For a point to be clipped"') + ': فيه اختيارين كل واحد نص الشرط (y و x). الاتنين صح بنفس الدرجة، فمفيش إجابة مضمونة ‡.',
            'سؤال ' + b('"polar coordinates"') + ': عايزين النقطة <b>بعد اللف</b>: ' + b('r cos(Φ+θ), r sin(Φ+θ)') + '.',
            'جملة "الانعكاس بيلف 180" دي صيغة السلايد. واللفة حوالين خط المراية، مش جوه الصفحة.',
            'الـ <b>refresh rate</b>: السلايد بيقول عدد الخطوط في الثانية. الاختياري بيقول كام مرة الصورة <b>بتترسم تاني</b>. اختار دي.'])}
          ${hand('only Midterm 2023/24 has an official key', 'ميدتيرم ' + b('2023/24') + ' بس اللي معاه مفتاح رسمي')}`),

        /* ── memorise ── */
        page(html`
          ${h1('Three codes, one skeleton', 'تلات أكواد وهيكل واحد')}
          <${Codes} id="codes" />
          ${hand('coloured = the lines the other two do not have', 'الملون هو السطور اللي مش في الاتنين التانيين')}`, t('Pages to memorise', 'صفحات الحفظ')),

        page(html`
          ${h2('The numbers of the three codes', 'أرقام التلات أكواد')}
          ${tb('66px 1fr 1fr 1fr', [['', 'DDA', 'Midpoint', 'Bresenham'], [t('start', 'البداية'), b('m = dy/dx'), b('d = dy - dx/2'), b('P = 2dy - dx')], [t('test', 'الاختبار'), t('none', 'مفيش'), b('d &lt; 0 ?'), b('P &lt; 0 ?')], [t('yes: y stays', 'آه: y ثابتة'), '-', b('d + dy'), b('P + 2dy')], [t('no: y + 1', 'لأ: y بتزيد'), '-', b('d + dy - dx'), b('P + 2(dy - dx)')], [t('draw', 'ارسم'), b('Round(y)'), 'y', 'y']])}
          ${ex(t('Three facts for all of them', 'تلات حقايق للتلاتة'), [t('Assume 0 ≤ m ≤ 1 and x0 &lt; x1. x goes up by 1 every time.', 'الشرط ' + b('0 ≤ m ≤ 1') + ' و ' + b('x0 &lt; x1') + '، والـ x بتزيد 1 كل مرة.'), t('Round(y) = Floor(0.5 + y): a half goes <b>up</b>.', 'التقريب ' + b('Round(y) = Floor(0.5 + y)') + ': النص بيطلع <b>لفوق</b>.'), t('P = 2d in every row, so midpoint and Bresenham light the same pixels.', 'في كل صف ' + b('P = 2d') + '، عشان كده الـ midpoint والـ Bresenham نفس الـ pixels.')], true)}
          ${hand('zero is not negative: d = 0 and P = 0 go up', 'الصفر مش سالب: لو d أو P بصفر اطلع لفوق', true)}`),

        page(html`
          ${h2('2D matrices on one page', 'مصفوفات الـ 2D في صفحة')}
          ${ex(t('Translate, scale', 'الـ translation والـ scaling'), ["<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">[</mo><mtable><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>1</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><msub><mi>t</mi><mi>x</mi></msub></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>1</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><msub><mi>t</mi><mi>y</mi></msub></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>1</mn></mtd></mtr></mtable><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">]</mo></mrow><mspace width=\"2em\"></mspace><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">[</mo><mtable><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><msub><mi>s</mi><mi>x</mi></msub></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><msub><mi>s</mi><mi>y</mi></msub></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>1</mn></mtd></mtr></mtable><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">]</mo></mrow></mrow></math>"], true)}
          ${ex(t('Rotate by θ counterclockwise', 'لف بزاوية θ عكس عقارب الساعة'), ["<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">[</mo><mtable><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mrow><mrow><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mrow><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mrow><mrow><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mrow><mrow><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>1</mn></mtd></mtr></mtable><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">]</mo></mrow></math>"], true)}
          ${ex(t('Shear in x, shear in y', 'الـ shear في x وفي y'), ["<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">[</mo><mtable><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>1</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mrow><mi>s</mi><msub><mi>h</mi><mi>x</mi></msub></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>1</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>1</mn></mtd></mtr></mtable><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">]</mo></mrow><mspace width=\"2em\"></mspace><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">[</mo><mtable><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>1</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mrow><mi>s</mi><msub><mi>h</mi><mi>y</mi></msub></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>1</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>1</mn></mtd></mtr></mtable><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">]</mo></mrow></mrow></math>"], true)}
          ${S('Reflection: x axis (x, -y), y axis (-x, y), origin (-x, -y), line y = x (y, x).', 'الانعكاس: محور x يدّي ' + b('(x, -y)') + '، محور y يدّي ' + b('(-x, y)') + '، الأصل ' + b('(-x, -y)') + '، والخط ' + b('y = x') + ' يدّي ' + b('(y, x)') + '.')}`),

        page(html`
          ${h2('3D: find the missing letter', 'الـ 3D: دوّر على الحرف الناقص')}
          ${tb('74px 1fr 1fr', [[t('plane', 'الـ plane'), t('rotation about', 'اللف حوالين'), t('reflection', 'الانعكاس')], ['x-y', 'z', b('z → -z')], ['y-z', 'x', b('x → -x')], ['z-x', 'y', b('y → -y')]])}
          ${ex(t('Rz and Rx', 'مصفوفة Rz و Rx'), ["<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mstyle mathsize=\"0.8000em\"><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">[</mo><mtable><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mi>c</mi></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mi>s</mi></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mi>s</mi></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mi>c</mi></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>1</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>1</mn></mtd></mtr></mtable><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">]</mo></mrow><mspace width=\"1em\"></mspace><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">[</mo><mtable><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>1</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mi>c</mi></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mi>s</mi></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mi>s</mi></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mi>c</mi></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>1</mn></mtd></mtr></mtable><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">]</mo></mrow></mstyle></math>"], true)}
          ${ex(t('Ry: the minus is in row 3', 'مصفوفة Ry: السالب في الصف التالت'), ["<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mstyle mathsize=\"0.8000em\"><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">[</mo><mtable><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mi>c</mi></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mi>s</mi></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>1</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mi>s</mi></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mi>c</mi></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>1</mn></mtd></mtr></mtable><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">]</mo></mstyle></math>"], true)}
          ${hand('c = cos θ, s = sin θ. The axis keeps its row and column', 'هنا ' + b('c = cos θ') + ' و ' + b('s = sin θ') + '. والمحور صفه وعموده زي الـ identity')}`),

        page(html`
          ${h2('Clipping and colour on one page', 'الـ clipping والألوان في صفحة')}
          ${ex(t('Code T B R L, then', 'الكود T B R L، وبعدين'), [t('OR = 0000: <b>accept</b>. AND not 0000: <b>reject</b>. Else <b>clip</b> at the first 1.', 'الـ OR بـ 0000: <b>accept</b>. الـ AND مش 0000: <b>reject</b>. غير كده <b>قص</b> عند أول 1.'), "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>x</mi><mo>=</mo><msub><mi>x</mi><mn>0</mn></msub><mo>+</mo><mfrac><mrow><mi>y</mi><mo>−</mo><msub><mi>y</mi><mn>0</mn></msub></mrow><mi>m</mi></mfrac><mspace width=\"1em\"></mspace><mtext>(T, B)</mtext></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>y</mi><mo>=</mo><msub><mi>y</mi><mn>0</mn></msub><mo>+</mo><mi>m</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo>−</mo><msub><mi>x</mi><mn>0</mn></msub><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mspace width=\"1em\"></mspace><mtext>(R, L)</mtext></mrow></math>"], true)}
          ${ex(t('Light adds, ink takes away', 'النور بيجمع والحبر بيشيل'), [mono('C = G + B = W - R<br>M = R + B = W - G<br>Y = R + G = W - B')], true)}
          <${Swatches} items=${[['Cyan', [0, 1, 1]], ['Magenta', [1, 0, 1]], ['Yellow', [1, 1, 0]]]} />
          ${S('Inks: C + Y = green, C + M = blue, M + Y = red. 24 bits = 16,777,216 colours.', 'الأحبار: ' + b('C + Y') + ' أخضر، ' + b('C + M') + ' أزرق، ' + b('M + Y') + ' أحمر. و 24 bits يعني 16,777,216 لون.')}`),

        /* ── the course, in the order the finals ask it ── */
        page(html`
          ${know(3)}
          ${kn(['<b>Scan conversion</b>: digitizing a picture definition into a set of pixel-intensity for storage in the frame buffer.', '<b>DDA</b>: add the slope to y, round only the drawn value. Floating point, one rounding a step: time consuming.',
            '<b>Midpoint</b>: is the line below the midpoint (d &lt; 0, take E) or not (take NE)?', '<b>Bresenham</b>: which pixel is nearer? d1 &lt; d2 makes Pk negative: the lower one. Integers only.',
            'The loop runs dx times and the start pixel comes before it: <b>dx + 1 pixels</b>.'],
          ['الـ <b>scan conversion</b>: تحويل وصف الصورة لمجموعة pixel-intensity تتخزن في الـ frame buffer.', 'الـ <b>DDA</b>: ضيف الميل على y، وقرّب اللي بيترسم بس. فيه كسور وتقريب كل خطوة، يعني بياخد وقت.',
            'الـ <b>midpoint</b>: الخط تحت نقطة النص (' + b('d &lt; 0') + ' يبقى E) ولا لأ (يبقى NE)؟', 'الـ <b>Bresenham</b>: أنهي pixel أقرب؟ لو ' + b('d1 &lt; d2') + ' تبقى Pk سالبة: ناخد اللي تحت. أرقام صحيحة بس.',
            'الـ loop بتلف dx مرة ونقطة البداية قبلها: يعني <b>' + b('dx + 1') + '</b> pixels.'])}
          ${watch('dx odd? Then d has a <b>.5</b> and you keep it: 9 - 11/2 = 3.5. Rounding it spoils the whole table.', 'لو dx فردي يبقى d فيها <b>.5</b> وسيبها: ' + b('9 - 11/2 = 3.5') + '. لو قرّبتها الجدول كله هيبوظ.')}`, sec(3)),
        page(html`<${Fig} name="cg-3-decide" head=${t('E or NE? Watch the sign', 'رايحين E ولا NE؟ بص على الإشارة')} />`),
        page(html`${rq('r-l3', [3, /^Theprocessofdigitizing/], [3, /^InBresenham'slinealgorithm,if/])}`),

        page(html`
          ${know(5)}
          ${kn(['<b>Translation</b>: straight line path, add tx, ty. <b>Scaling</b>: alters the size, multiply. <b>Rotation</b>: circular path, positive is counterclockwise.',
            '<b>Homogeneous coordinates</b>: (x, y, 1) with 3×3 matrices, so that a translation is a multiplication too.',
            '<b>Two points given?</b> Translation = new minus old. Scaling = new over old.',
            '<b>Shear</b> in x: x moves by shx times y. Three 1s on the diagonal. Also called skewing ‡.',
            '<b>Order</b>: associative, not commutative. The first step stands at the far right.'],
          ['الـ <b>translation</b>: خط مستقيم، اجمع tx و ty. الـ <b>scaling</b>: بيغير المقاس، اضرب. الـ <b>rotation</b>: مسار دايري، والموجب عكس عقارب الساعة.',
            'الـ <b>homogeneous coordinates</b>: النقطة ' + b('(x, y, 1)') + ' ومصفوفات ⁦3×3⁩، عشان الـ translation تبقى ضرب زي الباقي.',
            'معاك <b>نقطتين</b>؟ الـ translation الجديد ناقص القديم، والـ scaling الجديد على القديم.',
            'الـ <b>shear</b> في x: الـ x بتتحرك shx في y. فيه تلاتة 1 على القطر. واسمه كمان skewing ‡.',
            'الـ <b>ترتيب</b>: الضرب associative بس مش commutative. وأول خطوة أقصى اليمين.'])}
          ${watch('R(θ) alone turns around the <b>origin</b>. The question says "around P"? You need three matrices.', 'المصفوفة ' + b('R(θ)') + ' لوحدها بتلف حوالين <b>الأصل</b>. السؤال قال حوالين P؟ يبقى محتاج تلات مصفوفات.')}`, sec(5)),
        page(html`
          ${h2('Which matrix made this picture?', 'أنهي مصفوفة عملت الصورة دي؟')}
          <${Deck} id="d-pic" ms=${[['Rotation', 'لف (rotation)'], ['Translation', 'نقل (translation)'], ['Scaling', 'تكبير (scaling)'], ['Shear', 'ميل (shear)'], ['Reflection', 'انعكاس (reflection)'], ['None of them', 'ولا واحدة']]} cards=${[
            [['Same length, another direction', 'نفس الطول واتجاه تاني'], 0, 'The angle changed and nothing else.', 'الزاوية بس اللي اتغيرت.', 'Final 2022/23'],
            [['A parallel copy in another place', 'نسخة موازية في مكان تاني'], 1, 'Every point moved by the same (tx, ty).', 'كل نقطة اتحركت بنفس الـ ' + b('(tx, ty)') + '.', 'Final 2022/23'],
            [['The bottom side stays, the top slides', 'الضلع اللي تحت ثابت واللي فوق اتزحلق'], 3, 'x grew by a multiple of y, and y = 0 did not move.', 'الـ x زادت بمضاعف y، واللي عند ' + b('y = 0') + ' ماتحركش.', 'Final 2022/23'],
            [['Same direction, twice as long', 'نفس الاتجاه وطوله الضعف'], 2, 'Both coordinates were multiplied by 2.', 'الإحداثيتين اتضربوا في 2.', 'Final 2022/23'],
            [['x stays, y changes its sign', 'الـ x ثابتة والـ y إشارتها اتقلبت'], 4, 'Reflection about the x axis (the line y = 0): six zeros.', 'انعكاس حوالين محور x (الخط ' + b('y = 0') + '): فيها ست أصفار.', 'Sheet 4'],
            [['A line became a curve', 'خط بقى منحنى'], 5, 'Matrices keep lines straight. Bends are non-linear.', 'المصفوفات بتسيب الخط مستقيم. الانحناء non-linear.', 'Lecture 5']]} />`),
        page(html`${rq('r-l5', [5, /^Atranslationisapplied/], [5, /^Thetransformationthatisusedtoalter/])}`),

        page(html`
          ${know(6)}
          ${kn(['A 3D point is (x, y, z, 1). Matrices are 4×4 and the last row is 0 0 0 1.', '<b>In the x-y plane</b> = about z. <b>In the y-z plane</b> = about x. <b>In the z-x plane</b> = about y.',
            'Reflection <b>with respect to a plane</b> changes the sign of the letter that is missing from its name.', 'Reflection about an <b>axis</b> = a turn of 180°: two signs change.',
            'Shear with respect to an axis: <b>that</b> coordinate stays, the other two change.'],
          ['النقطة في الـ 3D شكلها ' + b('(x, y, z, 1)') + '. المصفوفة ⁦4×4⁩ وآخر صف ' + b('0 0 0 1') + '.', 'لف <b>في الـ x-y plane</b> يعني حوالين z. <b>في الـ y-z plane</b> حوالين x. <b>في الـ z-x plane</b> حوالين y.',
            'الانعكاس <b>بالنسبة لـ plane</b> بيقلب إشارة الحرف اللي ناقص من اسمه.', 'الانعكاس حوالين <b>محور</b> هو لفة ' + b('180°') + ': إشارتين بيتقلبوا.',
            'الـ shear بالنسبة لمحور: الإحداثي <b>بتاعه</b> ثابت والاتنين التانيين بيتغيروا.'])}
          ${watch('Rotate, then reflect is <b>F·R</b>. Written the other way, R·F, it is another matrix.', 'لف وبعدين انعكاس يعني <b>' + b('F·R') + '</b>. لو كتبتها ' + b('R·F') + ' هتطلع مصفوفة تانية.')}`, sec(6)),
        page(html`
          ${h2('Translate the words in one second', 'ترجم الجملة في ثانية')}
          <${Deck} id="d-ax" ms=${[['rotate about x', 'لف حوالين x'], ['rotate about y', 'لف حوالين y'], ['rotate about z', 'لف حوالين z'], ['x → -x', b('x → -x')], ['y → -y', b('y → -y')], ['z → -z', b('z → -z')]]} cards=${[
            [['rotated in the x-y plane', b('rotated in the x-y plane')], 2, 'z is missing from the name, so z stays: about z.', 'الحرف الناقص هو z، يبقى z ثابتة: لف حوالين z.', 'all four finals'],
            [['reflected with respect to y-z plane', b('reflected with respect to y-z plane')], 3, 'x is missing, so x changes its sign.', 'الحرف الناقص x، يبقى إشارته هي اللي بتتقلب.', 'Final 2025/26, summer 2023/24'],
            [['rotated in the y-z plane', b('rotated in the y-z plane')], 0, 'x is missing: about x.', 'الحرف الناقص x: لف حوالين x.', 'Final 2023/24, 2022/23'],
            [['rotated in the z-x plane', b('rotated in the z-x plane')], 1, 'y is missing: about y, and its minus is in row 3.', 'الحرف الناقص y: لف حوالين y، والسالب في الصف التالت.', 'Lecture 6'],
            [['reflected on the XY plane', b('reflected on the XY plane')], 5, 'A(3,4,1) goes to (3,4,-1).', 'النقطة ' + b('A(3,4,1)') + ' بتروح ' + b('(3,4,-1)') + '.', 'Solved problems'],
            [['reflected with respect to z-x plane', b('reflected with respect to z-x plane')], 4, 'y is missing, so y changes its sign.', 'الحرف الناقص y، يبقى إشارته بتتقلب.', 'Lecture 6']]} />`),
        page(html`${rq('r-l6', [6, /^IftheoriginalpointP=\(5,7,3\)/])}
          ${ex(t('One point, three turns of 90°', 'نقطة واحدة وتلات لفات بـ 90°'), [t('Start: (1, 2, 3)', 'البداية: ' + b('(1, 2, 3)')), t('about x: ', 'حوالين x: ') + b('(1, -3, 2)'), t('about y: ', 'حوالين y: ') + b('(3, 2, -1)'), t('about z: ', 'حوالين z: ') + b('(-2, 1, 3)')], true)}
          ${hand('the coordinate of the axis never moves', 'إحداثي المحور عمره ما بيتحرك')}`),

        page(html`
          ${know(7)}
          ${kn(['<b>Window</b>: the part of the world we choose. <b>Viewport</b>: the region of the <b>screen</b> where it is displayed.', 'World coordinates (any units), then NDC (-1 to 1), then device coordinates.',
            '<b>Clipping</b>: removal of the parts of a scene outside the window. Border = inside.', '<b>Cohen-Sutherland</b> code: T B R L. OR = 0000 accept, AND not 0000 reject, else clip, recode, repeat.',
            '<b>Sutherland-Hodgeman</b> (polygons), edge by edge: in→in vertex; in→out intersection; out→out nothing; out→in intersection, then vertex.'],
          ['الـ <b>window</b>: الجزء اللي بنختاره من العالم. الـ <b>viewport</b>: المنطقة من <b>الشاشة</b> اللي بيتعرض فيها.', 'الترتيب: world coordinates (أي وحدة)، وبعدها NDC (من ' + b('-1') + ' لـ 1)، وبعدها الـ device.',
            'الـ <b>clipping</b>: شيل اللي بره الـ window. والحدود معدودة جوه.', 'كود <b>Cohen-Sutherland</b>: الترتيب T B R L. الـ OR أصفار accept، الـ AND مش أصفار reject، غير كده قص وهات الكود تاني.',
            'خوارزمية <b>Sutherland-Hodgeman</b> (polygons)، حد حد: ' + b('in→in') + ' النقطة، ' + b('in→out') + ' التقاطع، ' + b('out→out') + ' ولا حاجة، ' + b('out→in') + ' التقاطع وبعده النقطة.'])}
          ${watch('Sheet 5 prints "L = 1 for any region on the right". It must be <b>left</b> ‡.', 'شيت 5 كاتب إن ' + b('L = 1') + ' لأي منطقة على اليمين. الصح <b>الشمال</b> ‡.')}`, sec(7)),
        page(html`
          ${h2('Nine regions, no peeking', 'تسع مناطق من غير غش')}
          ${p('The order is <b>T B R L</b>: top, bottom, right, left. 1 = outside on that side.', 'الترتيب <b>T B R L</b>: فوق، تحت، يمين، شمال. والـ 1 معناه بره من الناحية دي.')}
          <${Regions} id="reg" />
          ${S('T and B can never both be 1, nor R and L. So 9 codes, not 16 ‡.', 'مستحيل T و B يبقوا 1 مع بعض، ولا R و L. عشان كده 9 أكواد مش 16 ‡.')}`),
        page(html`${rq('r-l7', [7, /^Whatisaviewport/], [7, /^Whichofthefollowingisdefinedastheprocessofelimination/])}`),

        page(html`
          ${know(2)}
          ${kn(['<b>Raster scan</b>: the beam covers the whole screen, row by row. Lines are plotted with pixels. The shadow mask is used here.', '<b>Random scan</b>: the beam goes only where the picture is. Only end points are stored: line drawing only.',
            '<b>Input</b>, analog (needs A/D): track ball, joystick, mouse, scanner. Digital: keyboard, data glove, touch panel, light pen.', '<b>Output</b>: hardcopy (printer, plotter), softcopy (monitor). The primary one is the video monitor.',
            '<b>Colours</b> = 2 to the power of bits per pixel. <b>Memory</b> in bytes = width × height × bits / 8.'],
          ['الـ <b>raster scan</b>: الشعاع بيمر على الشاشة كلها صف صف. والخط بيترسم بـ pixels. والـ shadow mask بيتستخدم هنا.', 'الـ <b>random scan</b>: الشعاع بيروح لمكان الرسمة بس. بيخزّن أطراف الخطوط: للخطوط بس.',
            'الـ <b>input</b> الـ analog (محتاج A/D): track ball و joystick و mouse و scanner. والـ digital: keyboard و data glove و touch panel و light pen.', 'الـ <b>output</b>: hardcopy (printer و plotter) و softcopy (monitor). والأساسي هو الـ video monitor.',
            'عدد <b>الألوان</b> 2 أس عدد الـ bits. و <b>الذاكرة</b> بالـ bytes: العرض × الطول × الـ bits على 8.'])}
          ${watch('An <b>impact printer</b> is output. A space ball, a track ball and a data glove are input.', 'الـ <b>impact printer</b> جهاز output. إنما الـ space ball والـ track ball والـ data glove كلهم input.')}`, sec(2)),
        page(html`
          ${box('pencil', html`${S('Raster scan or random scan?', 'الجملة دي raster scan ولا random scan؟')}
          <${Sort} id="s-scan" bins=${[['Ra', t('raster', 'الـ raster')], ['Ve', t('random', 'الـ random')]]} items=${[[t('The beam sweeps every row', 'الشعاع بيمر على كل صف'), 0], [t('Stores only end points', 'بيخزّن الأطراف بس'), 1], [t('Shadow mask', 'فيه shadow mask'), 0], [t('Line-drawing applications', 'لتطبيقات رسم الخطوط'), 1], [t('Good for shaded pictures', 'ينفع للصور المظللة'), 0], [t('Needs less memory', 'ذاكرة أقل'), 1]]} />`)}`),
        page(html`${rq('r-l2', [2, /^Inwhichsystem,theShadowmask/], [2, /^Theprimaryoutputdevice/])}`),

        page(html`
          ${know(8)}
          ${ex(t('The definition, word for word', 'التعريف زي ما هو'), [b('An orderly system for creating a whole range of colours from a small set of primary colours.')], true)}
          ${kn(['<b>Additive</b>: light, transmitted, RGB, displays. All together = white, nothing = black.', '<b>Subtractive</b>: inks, reflected light, CMYK, printing. All together = black (in theory).',
            '<b>Cube</b>: black (0,0,0), white (1,1,1), greys on the diagonal between them.', '<b>Why K?</b> Three inks give a not very good black, are not good for the paper, and dry slowly.',
            '<b>Gamut</b>: CMYK is smaller than RGB, but not a strict subset.', '<b>HSV</b>: hue 0 to 360°, saturation = purity, value = brightness.'],
          ['الـ <b>additive</b>: نور نافذ (transmitted)، RGB، للشاشات. كله مع بعض أبيض، ومن غير نور أسود.', 'الـ <b>subtractive</b>: حبر ونور منعكس، CMYK، للطباعة. كله مع بعض أسود (نظريًا).',
            'الـ <b>cube</b>: الأسود ' + b('(0,0,0)') + ' والأبيض ' + b('(1,1,1)') + '، والرمادي على القطر بينهم.', 'ليه <b>K</b>؟ التلات أحبار بيدّوا أسود مش حلو، ومش كويسين للورق، وبينشفوا ببطء.',
            'الـ <b>gamut</b>: الـ CMYK أصغر من RGB، بس مش جواه بالكامل.', 'الـ <b>HSV</b>: الـ hue من 0 لـ 360 درجة، والـ saturation النقاء، والـ value السطوع.'])}`, sec(8)),
        page(html`<${Fig} name="cg-8-mix" head=${t('Mix the light, then the ink', 'اخلط النور وبعده الحبر')} />`),
        page(html`
          ${h2('Which ink eats which light?', 'أنهي حبر بياكل أنهي نور؟')}
          <${Match} id="mt-ink" left=${['Cyan', 'Magenta', 'Yellow', 'C + Y', 'C + M', 'M + Y']}
            right=${A ? ['بيمتص الأزرق', 'الناتج أحمر', 'بيمتص الأحمر', 'الناتج أخضر', 'بيمتص الأخضر', 'الناتج أزرق'] : ['absorbs blue', 'gives red', 'absorbs red', 'gives green', 'absorbs green', 'gives blue']} answer=${[2, 4, 0, 3, 5, 1]} />
          ${watch('Green + blue <b>light</b> = cyan. Cyan + yellow <b>ink</b> = green. Ask first: light or ink?', '<b>نور</b> أخضر وأزرق يدّي cyan. و <b>حبر</b> cyan مع أصفر يدّي أخضر. اسأل الأول: نور ولا حبر؟')}`),

        page(html`
          ${know(1)}
          ${kn(['<b>Imaging</b>: 2D image. <b>Modeling</b>: 3D object. <b>Rendering</b>: 2D images from 3D models. <b>Animation</b>: changes over time.', '<b>Pipeline</b>: a sequence of stages that process 3D models to produce a 2D image.',
            '<b>Application</b> (CPU, software), <b>Geometry</b> (transform, view, hidden surfaces, shading), <b>Rasterization</b> (pixels, texture).', '<b>Aliasing</b>: artifacts when a high-resolution signal is shown at a lower resolution.',
            '<b>Raster</b> graphics = pixels. <b>Vector</b> graphics = lines and curves.'],
          ['الـ <b>imaging</b> صورة 2D، والـ <b>modeling</b> جسم 3D، والـ <b>rendering</b> صور 2D من 3D، والـ <b>animation</b> تغيّر مع الوقت.', 'الـ <b>pipeline</b>: مراحل ورا بعض بتحوّل 3D models لصورة 2D.',
            'مرحلة الـ <b>application</b> (على الـ CPU)، والـ <b>geometry</b> (تحويلات و view و shading)، والـ <b>rasterization</b> (pixels و texture).', 'الـ <b>aliasing</b>: تشوه لما إشارة عالية الدقة تتعرض بدقة أقل.',
            'رسومات الـ <b>raster</b> بالـ pixels، والـ <b>vector</b> خطوط ومنحنيات.'])}
          ${watch('A <b>frame buffer</b> in an exam is always <b>memory</b> that stores the image. One slide calls it an output device. Do not write that.', 'الـ <b>frame buffer</b> في الامتحان دايمًا <b>ذاكرة</b> بتخزّن الصورة. فيه سلايد مسمياه جهاز output. ماتكتبش كده.')}`, sec(1)),
        page(html`
          ${h2('From model to image, in order', 'من الـ model للصورة بالترتيب')}
          <${Order} id="o-space" mix=${[2, 4, 0, 3, 1]} steps=${A ? ['مساحة الـ Model', 'مساحة الـ World', 'مساحة الـ View', 'مساحة الـ NDC', 'شاشة الـ Display'] : ['Model', 'World', 'View', 'NDC', 'Display']} />`),
        page(html`${rq('r-l1', [1, /^Whatisthegraphicspipeline/])}`),

        page(html`
          ${know(4)}
          ${kn(['F(x, y) = x² + y² - r²: 0 on the circle, negative inside, positive outside.', '<b>Midpoint circle</b>: start (0, r), d = 5/4 - r, while x &lt; y; mirror each pixel to get eight ‡.', 'd ≤ 0: E, add 2x + 3. d &gt; 0: SE, add 2x - 2y + 5. Use the <b>old</b> x and y.',
            '<b>Scan line filling</b>: intersections, sort by x, fill between pairs. <b>Flood</b>: from a seed, look at the 8 pixels around.'],
          ['المعادلة ' + b('F = x² + y² - r²') + ': صفر على الدايرة، سالب جواها، موجب بره.', 'الـ <b>midpoint circle</b>: نبدأ من ' + b('(0, r)') + ' و ' + b('d = 5/4 - r') + ' طول ما ' + b('x &lt; y') + '، وكل pixel يدّي تمانية ‡.', 'لو ' + b('d ≤ 0') + ' يبقى E وضيف ' + b('2x + 3') + '. لو ' + b('d &gt; 0') + ' يبقى SE وضيف ' + b('2x - 2y + 5') + '. بالـ x والـ y <b>القديمة</b>.',
            'الـ <b>scan line filling</b>: هات التقاطعات، رتّبها بـ x، املا بين كل زوج. والـ <b>flood</b>: من الـ seed وبص على الـ 8 حواليه.'])}
          ${prob('circ', G('r = 6', 'Sheet 3: do it before you open it', 'شيت 3: حلها قبل ما تفتح', 'Midpoint circle, r = 6: one eighth.', [
              st('d and the pixels.', 'قيم d والـ pixels.', mono('d: -4.75, -1.75, 3.25, 0.25<br>(0,6) (1,6) (2,6) (3,5) (4,4)')),
              st('The slide prints 2.25 and (2,5) in row 2. The right ones are -1.75 and (2,6) ‡.', 'السلايد غلطان في الصف التاني (2.25). الصح ' + b('-1.75') + ' و ' + b('(2,6)') + ' ‡.')]))}`, sec(4)),

        page(html`
          ${know(9)}
          ${p('For your practical (lab work: 10 marks). No paper we have asks it.', 'ده للعملي (أعمال اللاب 10 درجات). مفيش امتحان معانا سأله.')}
          ${kn(['Everything is a <b>node</b>. A saved tree of nodes is a <b>scene</b>.', '<b>_ready()</b> runs once. <b>_process(delta)</b> runs every frame.', '<b>speed × delta</b>: 200 px/s at 50 fps = 4 px per frame.', 'Bodies: <b>Static</b> never moves, <b>Character</b> follows your code, <b>Rigid</b> follows the physics engine.',
            'Up is <b>negative</b> y, so a jump speed is negative.', '<b>Hitbox</b> deals damage, <b>hurtbox</b> receives it.', '<b>Signal</b>: declare, connect, emit.'],
          ['كل حاجة <b>node</b>. وشجرة nodes محفوظة اسمها <b>scene</b>.', 'الدالة ' + b('<b>_ready()</b>') + ' بتشتغل مرة. و ' + b('<b>_process(delta)</b>') + ' كل frame.', 'الضرب ' + b('<b>speed × delta</b>') + ': سرعة 200 على 50 fps يعني 4 px كل frame.', 'الأجسام: <b>Static</b> مابيتحركش، و <b>Character</b> بيمشي بكودك، و <b>Rigid</b> بيمشي بالفيزيا.',
            'فوق يعني y <b>سالبة</b>، عشان كده سرعة النط سالبة.', 'الـ <b>hitbox</b> بيضرب، والـ <b>hurtbox</b> بيتضرب.', 'الـ <b>signal</b>: عرّفه، وصّله، وبعدين emit.'])}`, sec(9)),

        /* ── the problems that always come up ── */
        page(html`
          ${h1('The problems that always come up', 'المسائل اللي بتيجي كل سنة')}
          ${p('First the 5-mark <b>pseudo code</b>. DDA: Final 2025/26, Midterm 2023/24 and summer 2023/24. Tap a hole to change it.', 'الأول <b>الكود</b> اللي بـ 5 درجات. الـ DDA جه في فاينل ' + b('2025/26') + ' وميدتيرم ' + b('2023/24') + ' والصيفي. دوس على الفراغ يتغير.')}
          <${Holes} id="h-dda" lines=${['m = #0', 'x = x0 ,  y = y0', 'WritePixel(x, #1)', 'while (#2)', '{', '  x = x + 1', '  y = #3', '  WritePixel(x, #4)', '}']} holes=${[[['dx / dy', 'dy / dx'], 1], [['x', 'Round(y)'], 1], [['x <= x1', 'x < x1', 'y < y1'], 1], [['Round(y + m)', 'y + 1', 'y + m'], 2], [['y + m', 'y', 'Round(y)'], 2]]} />
          ${hand('first line: Assume 0 ≤ m ≤ 1 and x0 &lt; x1', 'أول سطر: ' + b('Assume 0 ≤ m ≤ 1 , x0 &lt; x1'))}`, t('The problems', 'المسائل')),
        page(html`
          ${h2('Pseudo code: midpoint', 'كود الـ midpoint')}
          ${p('Two finals and all four midterms asked it.', 'جه في فاينالين، وفي الأربع ميدتيرمات.')}
          <${Holes} id="h-mid" lines=${['d   = #0', 'dE  = #1', 'dNE = #2', 'WritePixel(x, y)', 'while (x < x1)', '{ x = x + 1', '  if (#3)', '    d = d + dE', '  else', '    { d = d + dNE', '      #4 }', '  WritePixel(x, y) }']} holes=${[[['dx - dy/2', '2*dy - dx', 'dy - dx/2'], 2], [['dy - dx', 'dx', 'dy'], 2], [['dx - dy', 'dy - dx', 'dy'], 1], [['d <= 0', 'd > 0', 'd < 0'], 2], [['x = x + 1', 'y = y + m', 'y = y + 1'], 2]]} />`),
        page(html`
          ${h2('Pseudo code: Bresenham', 'كود الـ Bresenham')}
          ${p('Final 2023/24, 5 marks. Same skeleton, everything doubled.', 'فاينل ' + b('2023/24') + ' بـ 5 درجات. نفس الهيكل وكل حاجة مضروبة في 2.')}
          <${Holes} id="h-bre" lines=${['P = #0', 'WritePixel(x, y)', 'while (x < x1)', '{ x = x + 1', '  if (#1)', '    P = P + #2', '  else', '    { P = P + #3', '      y = #4 }', '  WritePixel(x, y) }']} holes=${[[['dy - dx/2', '2*dx - dy', '2*dy - dx'], 2], [['P > 0', 'P < 0', 'P <= 0'], 1], [['2*dx', 'dy', '2*dy'], 2], [['2*(dx - dy)', '2*(dy - dx)', 'dy - dx'], 1], [['y', 'y + 1', 'y + m'], 1]]} />
          ${talk('cpu', 'No division, no fractions, no rounding. This is my favourite page.', 'مفيش قسمة ولا كسور ولا تقريب. دي صفحتي المفضلة.')}`),

        page(html`
          ${h2('Trace: DDA, Final 2022/23', 'مسألة trace: الـ DDA، فاينل ' + b('2022/23'))}
          ${p('From (4,3) to (14,10): dx = 10, dy = 7, m = 0.7. Choose every row yourself.', 'من ' + b('(4,3)') + ' لـ ' + b('(14,10)') + ': ' + b('dx = 10, dy = 7, m = 0.7') + '. اختار كل صف بنفسك.')}
          <${Walk} id="w-dda" alg="dda" l=${[4, 3, 14, 10]} />`),
        page(html`
          ${h2('Trace: midpoint, summer final', 'مسألة trace: الـ midpoint، الصيفي')}
          ${p('Final Summer 2023/24, <b>10 marks</b>: (4,8) to (10,12). dx = 6, dy = 4, so d = 4 - 3 = 1. E: +4, NE: -2.', 'فاينل الصيفي ' + b('2023/24') + ' بـ <b>10 درجات</b>: من ' + b('(4,8)') + ' لـ ' + b('(10,12)') + '. ' + b('dx = 6, dy = 4, d = 1') + '. الـ E بتزوّد 4 والـ NE بتنقّص 2.')}
          <${Walk} id="w-mid" alg="mid" l=${[4, 8, 10, 12]} />`),
        page(html`
          ${h2('Trace: Bresenham, Final 2025/26', 'مسألة trace: الـ Bresenham، فاينل ' + b('2025/26'))}
          ${p('From (5,3) to (15,10). P0 = 14 - 10 = 4. Negative: +14. Else: -6.', 'من ' + b('(5,3)') + ' لـ ' + b('(15,10)') + '. البداية ' + b('P0 = 14 - 10 = 4') + '. لو سالبة ضيف 14، غير كده نقّص 6.')}
          <${Walk} id="w-bre" alg="bre" l=${[5, 3, 15, 10]} />`),
        page(html`
          ${h2('The full table: Final 2023/24', 'الجدول كامل: فاينل ' + b('2023/24'))}
          ${p('Trace and draw (20,41) to (30,44), 10 marks. Cover it, do it, compare.', 'اعمل trace وارسم من ' + b('(20,41)') + ' لـ ' + b('(30,44)') + ' بـ 10 درجات. غطّيه وحل وقارن.')}
          <${Tr} alg="bre" l=${[20, 41, 30, 44]} />
          <${Draw} l=${[20, 41, 30, 44]} H=${80} />
          ${hand('tinted row: P = 0, so y goes up', 'الصف الملون: ' + b('P = 0') + ' يبقى y بتزيد')}`),
        page(html`
          ${h2('The midterm line: (36,42) to (47,51)', 'خط الميدتيرم: ' + b('(36,42)') + ' لـ ' + b('(47,51)'))}
          ${p('Midpoint, midterms of 2023/24 and summer 2023/24. dx = 11 is odd: d = 9 - 5.5 = <b>3.5</b>. E: +9, NE: -2.', 'بالـ midpoint، في ميدتيرم ' + b('2023/24') + ' والصيفي. ' + b('dx = 11') + ' فردي: ' + b('d = 9 - 5.5 = <b>3.5</b>') + '. الـ E بتزوّد 9 والـ NE بتنقّص 2.')}
          <${Tr} alg="mid" l=${[36, 42, 47, 51]} />
          ${S('Checks: the last pixel is the end point, there are dx + 1 = 12 pixels, and exactly dy = 9 moves go up.', 'راجع: آخر pixel هو نقطة النهاية، وعددهم ' + b('dx + 1 = 12') + '، وفيه ' + b('dy = 9') + ' طلعات بالظبط.')}`),
        page(html`
          ${h2('DDA (0,0) to (12,3): every midterm set', 'الـ DDA من ' + b('(0,0)') + ' لـ ' + b('(12,3)'))}
          ${p('In all four midterms. m = 3/12 = 0.25.', 'في الأربع ميدتيرمات. الميل ' + b('m = 3/12 = 0.25') + '.')}
          <${Tr} alg="dda" l=${[0, 0, 12, 3]} />
          ${S('<b>C309 gave it backwards</b>, from (12,3) to the origin. Swap the ends, or go x - 1 and y - 0.25: the same pixels.', '<b>ورقة C309 قلبته</b>: من ' + b('(12,3)') + ' للأصل. بدّل الطرفين، أو امشي ' + b('x - 1') + ' و ' + b('y - 0.25') + ': نفس الـ pixels.')}`),
        page(html`
          ${h2('One new line, three algorithms (ours)', 'خط جديد بالتلات طرق (من عندنا)')}
          ${p('From (3,2) to (12,7). dx = 9 is odd. All three must end with the same pixels.', 'من ' + b('(3,2)') + ' لـ ' + b('(12,7)') + '. ' + b('dx = 9') + ' فردي. التلاتة لازم يطلعوا نفس الـ pixels.')}
          <${Walks} id="w3" l=${[3, 2, 12, 7]} />`),
        page(html`
          ${h2('Compare DDA and midpoint', 'قارن الـ DDA بالـ midpoint')}
          ${p('Final 2022/23, 3 marks: ideas, equations, accuracy. Write a table.', 'فاينل ' + b('2022/23') + ' بـ 3 درجات: الفكرة والمعادلات والدقة. اكتب جدول.')}
          ${tb('68px 1fr 1fr', A ? [['', 'DDA', 'Midpoint'], ['الفكرة', 'ضيف الميل على y وقرّب لأقرب pixel', 'شوف نقطة النص بين E و NE في أنهي ناحية من الخط'], ['المعادلات', b('m = dy/dx, y = y + m, Round(y)'), b('d = dy - dx/2') + '، ضيف ' + b('dy') + ' أو ' + b('dy - dx')], ['الحساب', 'كسور وتقريب كل خطوة: بطيء', 'جمع واختبار إشارة: أسرع'], ['الدقة', 'الكسر المقرّب ممكن يتجمّع في الخطوط الطويلة ‡', 'مفيش تقريب، فمفيش خطأ بيتجمع']]
            : [['', 'DDA', 'Midpoint'], ['idea', 'add the slope to y, round to the nearest pixel', 'on which side of the line is the midpoint between E and NE?'], ['equations', 'm = dy/dx, y = y + m, Round(y)', 'd = dy - dx/2, add dy or dy - dx'], ['work', 'floating point and rounding each step: slow', 'additions and a sign test: faster'], ['accuracy', 'a rounded fraction can add up on long lines ‡', 'no rounding, so no error adds up']])}
          ${talk('curve', 'And on a short line both light the same pixels. Say that too.', 'وفي الخط القصير الاتنين بينوّروا نفس الـ pixels. قول دي كمان.')}`),

        /* transformations */
        page(html`
          ${h2('Rotate about a point: 10 marks', 'لف حوالين نقطة: 10 درجات')}
          ${prob('piv', R(['Write the three steps in <b>words</b>: to the origin, rotate, back.', 'Write each matrix.', 'Put the <b>first step at the right</b>: M = T(xr, yr) R(θ) T(-xr, -yr).', 'Multiply the two on the right first.', 'Check: M must send the pivot to itself.'],
              ['اكتب التلات خطوات <b>بالكلام</b>: للأصل، لف، ارجع.', 'اكتب كل مصفوفة.', 'حط <b>أول خطوة على اليمين</b>: ' + b('M = T(xr, yr) R(θ) T(-xr, -yr)') + '.', 'اضرب الاتنين اللي على اليمين الأول.', 'راجع: الـ M لازم تسيب الـ pivot مكانه.']),
            F('25/26', 'Final 2025/26', 'A triangle is rotated around P = (xr, yr) by an angle θ. Write the steps and the matrix of the entire sequence. (10)', [
              st('Move P to the origin, rotate by θ, move P back.', 'انقل P للأصل، لف بـ θ، رجّع P مكانها.', "<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mi>M</mi></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mi>T</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msub><mi>x</mi><mi>r</mi></msub><mo separator=\"true\">,</mo><msub><mi>y</mi><mi>r</mi></msub><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mspace width=\"0.1667em\"></mspace><mi>R</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>θ</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mspace width=\"0.1667em\"></mspace><mi>T</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><msub><mi>x</mi><mi>r</mi></msub><mo separator=\"true\">,</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><msub><mi>y</mi><mi>r</mi></msub><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mstyle></math></span>"),
              st('The three matrices.', 'التلات مصفوفات.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mstyle mathsize=\"0.7000em\"><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">[</mo><mtable><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>1</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><msub><mi>x</mi><mi>r</mi></msub></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>1</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><msub><mi>y</mi><mi>r</mi></msub></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>1</mn></mtd></mtr></mtable><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">]</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">[</mo><mtable><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mrow><mrow><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mrow><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mrow><mrow><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mrow><mrow><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>1</mn></mtd></mtr></mtable><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">]</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">[</mo><mtable><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>1</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><msub><mi>x</mi><mi>r</mi></msub></mrow></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>1</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><msub><mi>y</mi><mi>r</mi></msub></mrow></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>1</mn></mtd></mtr></mtable><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">]</mo></mrow></mstyle></math>"),
              st('The result.', 'الناتج.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mstyle mathsize=\"0.7000em\"><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">[</mo><mtable><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mrow><mrow><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mrow><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mrow><msub><mi>x</mi><mi>r</mi></msub><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1</mn><mo>−</mo><mrow><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>+</mo><msub><mi>y</mi><mi>r</mi></msub><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mrow><mrow><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mrow><mrow><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mrow><msub><mi>y</mi><mi>r</mi></msub><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1</mn><mo>−</mo><mrow><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>−</mo><msub><mi>x</mi><mi>r</mi></msub><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>1</mn></mtd></mtr></mtable><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">]</mo></mstyle></math>")]),
            F('Sum 24', 'Final Summer 2023/24', 'A line is rotated around P = (2,2) by 90°. Write the steps and the matrix. (10)', [
              st('M = T(2,2) R(90°) T(-2,-2), with cos 90° = 0 and sin 90° = 1.', 'المطلوب ' + b('M = T(2,2) R(90°) T(-2,-2)') + '، و ' + b('cos 90° = 0') + ' و ' + b('sin 90° = 1') + '.'),
              st('The two on the right first.', 'الاتنين اللي على اليمين الأول.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mstyle mathsize=\"0.8000em\"><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">[</mo><mtable><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>1</mn></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>1</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>1</mn></mtd></mtr></mtable><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">]</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">[</mo><mtable><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>1</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>2</mn></mrow></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>1</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>2</mn></mrow></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>1</mn></mtd></mtr></mtable><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">]</mo></mrow><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">[</mo><mtable><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>1</mn></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>2</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>1</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>2</mn></mrow></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>1</mn></mtd></mtr></mtable><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">]</mo></mrow></mstyle></math>"),
              st('Then translate back.', 'وبعدها ارجع.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mstyle mathsize=\"0.8000em\"><mi>M</mi><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">[</mo><mtable><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>1</mn></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>4</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>1</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>1</mn></mtd></mtr></mtable><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">]</mo></mrow></mstyle></math>"),
              st('x’ = 4 - y, y’ = x. Check: (2,2) stays (2,2).', 'يعني ' + b('x’ = 4 - y') + ' و ' + b('y’ = x') + '. راجع: ' + b('(2,2)') + ' فضلت مكانها.')]))}`),
        page(html`
          ${h2('See why three steps', 'شوف ليه تلات خطوات')}
          <${Seq} id="sq-piv" shape=${TRI} dot=${[2, 2]} box=${[-5, -1, 6, 6]} H=${190} runs=${[
            { n: ['T, R, T', b('T, R, T')], s: [['T', -2, -2], ['R', 90], ['T', 2, 2]], t: ['Sheet 4, Q4: the triangle (2,2), (4,2), (3,4) about (2,2) by 90°.', 'شيت 4 سؤال 4: المثلث ' + b('(2,2) (4,2) (3,4)') + ' حوالين ' + b('(2,2)') + ' بـ ' + b('90°') + '.'] },
            { n: ['R alone', 'لف لوحده'], s: [['R', 90]], t: ['Now rotate without moving the pivot first.', 'لف من غير ما تنقل الـ pivot الأول.'] },
            { n: ['Scale', 'الـ scaling'], s: [['T', -3, -3], ['S', -1, 2], ['T', 3, 3]], t: ['Sheet 4, Q4: scale by (-1, 2) about the fixed point (3,3).', 'شيت 4 سؤال 4: الـ scaling بـ ' + b('(-1, 2)') + ' حوالين ' + b('(3,3)') + '.'] }]} />
          ${hand('red dot = (2,2)', 'النقطة الحمرا هي ' + b('(2,2)'))}`),
        page(html`
          ${h2('Fill it in: about (1,3) by 90° (ours)', 'املاها: حوالين ' + b('(1,3)') + ' بـ ' + b('90°') + ' (من عندنا)')}
          <${Fill} id="f-piv" given=${null} tasks=${[
            { n: 'R T', l: 'R·T(-1,-3)', g: [['R', mat(['R', 90])], ['T', mat(['T', -1, -3])]], m: prod(mat(['R', 90]), mat(['T', -1, -3])), how: ['Row of R times column of T.', 'صف من R في عمود من T.'] },
            { n: 'M', l: 'M', g: [['T(1,3)', mat(['T', 1, 3])]], m: prod(mat(['T', 1, 3]), prod(mat(['R', 90]), mat(['T', -1, -3]))), how: ['T(1,3) times the last answer: only the last column changes.', 'اضرب ' + b('T(1,3)') + ' في اللي طلع: آخر عمود بس هو اللي بيتغير.'] },
            { n: 'S', l: 'M', g: [['S', mat(['S', 2, 3])]], m: prod(mat(['T', 1, 3]), prod(mat(['S', 2, 3]), mat(['T', -1, -3]))), how: ['Now scale by (2, 3) about (1,3). Last column: xf(1 - sx), yf(1 - sy).', 'دلوقتي scaling بـ ' + b('(2, 3)') + ' حوالين ' + b('(1,3)') + '. آخر عمود: ' + b('xf(1 - sx), yf(1 - sy)') + '.'] }]} />
          ${hand('test it: (1,3) must stay (1,3)', 'اختبرها: ' + b('(1,3)') + ' لازم تفضل مكانها')}`),

        page(html`
          ${h2('The unit square: time or product?', 'المربع: وقت ولا ضرب؟')}
          <${Seq} id="sq-unit" shape=${SQ} box=${[-5, -2, 5, 5]} H=${180} runs=${[
            { n: ['Final 23/24', 'فاينل ' + b('23/24')], s: [['T', 2, 0], ['R', 90], ['T', 0, 1]], t: ['The arrows go START, T(2,0), R(90), T(0,1). (9 marks)', 'الأسهم: ' + b('START, T(2,0), R(90), T(0,1)') + '. (9 درجات)'] },
            { n: ['Wrong way', 'الغلط'], s: [['T', 0, 1], ['R', 90], ['T', 2, 0]], t: ['The printed list read as a product: T(0,1) would come first.', 'لو قريت القايمة كضرب: ' + b('T(0,1)') + ' هتبقى الأولى.'] },
            { n: ['Sheet 4', 'شيت 4'], s: [['T', 2, 0], ['R', 90], ['T', 0, 1], ['R', 90]], t: ['It prints R(90) T(0,1) R(90) T(2,0), a product: T(2,0) first.', 'مكتوب ' + b('R(90) T(0,1) R(90) T(2,0)') + ' كضرب: ' + b('T(2,0)') + ' الأولى.'] }]} />`),
        page(html`
          ${h2('Write it like this: Final 2023/24', 'اكتبها كده: فاينل ' + b('2023/24'))}
          ${prob('unit', F('Matrices', 'Final 2023/24', 'T(2,0) R(90) T(0,1) on a unit square at the origin. The matrix for each position, then the entire sequence. (9)', [
              st('Position 1, after T(2,0).', 'المكان 1 بعد ' + b('T(2,0)') + '.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mstyle mathsize=\"0.8000em\"><msub><mi>T</mi><mn>1</mn></msub><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">[</mo><mtable><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>1</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>2</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>1</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>1</mn></mtd></mtr></mtable><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">]</mo></mrow></mstyle></math>"),
              st('Position 2, after R(90).', 'المكان 2 بعد ' + b('R(90)') + '.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mstyle mathsize=\"0.8000em\"><mi>R</mi><mspace width=\"0.1667em\"></mspace><msub><mi>T</mi><mn>1</mn></msub><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">[</mo><mtable><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>1</mn></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>1</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>2</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>1</mn></mtd></mtr></mtable><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">]</mo></mrow></mstyle></math>"),
              st('Position 3, after T(0,1): the entire sequence.', 'المكان 3 بعد ' + b('T(0,1)') + ': وده الكل.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mstyle mathsize=\"0.8000em\"><mi>M</mi><mo>=</mo><msub><mi>T</mi><mn>2</mn></msub><mspace width=\"0.1667em\"></mspace><mi>R</mi><mspace width=\"0.1667em\"></mspace><msub><mi>T</mi><mn>1</mn></msub><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">[</mo><mtable><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>1</mn></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>1</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>3</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>1</mn></mtd></mtr></mtable><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">]</mo></mrow></mstyle></math>")]),
            G(t('The trap', 'الفخ'), 'Why not the printed order?', 'ليه مش بالترتيب المكتوب؟', 'What does T(2,0) R(90) T(0,1) give as a product?', [
              st('Another matrix.', 'مصفوفة تانية.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mstyle mathsize=\"0.8000em\"><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">[</mo><mtable><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>1</mn></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>1</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>1</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>1</mn></mtd></mtr></mtable><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">]</mo></mstyle></math>"),
              st('It puts the square back on its start place. The figure shows x from -1 to 0 and y from 3 to 4.', 'بترجّع المربع مكان البداية. والرسمة فيها x من ' + b('-1') + ' لـ 0 و y من 3 لـ 4.'),
              st('No figure and no "then"? Write your assumption first ‡.', 'مفيش رسمة ولا كلمة "then"؟ اكتب افتراضك الأول ‡.')]),
            G(t('Sheet 4', 'شيت 4'), 'Sheet 4, Q2', 'شيت 4 سؤال 2', 'R(90) T(0,1) R(90) T(2,0), with T(2,0) first.', [
              st('Take the M of the final and rotate once more.', 'خد الـ M بتاعة الفاينل ولف مرة كمان.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mstyle mathsize=\"0.8000em\"><mi>M</mi><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">[</mo><mtable><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>1</mn></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>3</mn></mrow></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>1</mn></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>1</mn></mtd></mtr></mtable><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">]</mo></mrow></mstyle></math>"),
              st('Two turns of 90° make 180°: that is the -1, -1.', 'لفتين ' + b('90°') + ' يعني ' + b('180°') + '، ومنها جت الـ ' + b('-1, -1') + '.')]))}`),
        page(html`
          ${h2('One matrix from a drawing or two points', 'مصفوفة من رسمة أو نقطتين')}
          ${prob('one', F('4 in 1', 'Final 2022/23', 'Write the matrix: rotate(60°), translate(2,2), shear-x(2), scale(2,2). (6)', [
              st('rotate(60°), then translate(2,2).', 'الأولى ' + b('rotate(60°)') + ' والتانية ' + b('translate(2,2)') + '.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mstyle mathsize=\"0.8000em\"><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">[</mo><mtable><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0.5</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>0.866</mn></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0.866</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0.5</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>1</mn></mtd></mtr></mtable><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">]</mo></mrow><mspace width=\"1em\"></mspace><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">[</mo><mtable><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>1</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>2</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>1</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>2</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>1</mn></mtd></mtr></mtable><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">]</mo></mrow></mstyle></math>"),
              st('shear-x(2), then scale(2,2).', 'التالتة ' + b('shear-x(2)') + ' والرابعة ' + b('scale(2,2)') + '.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mstyle mathsize=\"0.8000em\"><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">[</mo><mtable><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>1</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>2</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>1</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>1</mn></mtd></mtr></mtable><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">]</mo></mrow><mspace width=\"1em\"></mspace><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">[</mo><mtable><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>2</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>2</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>1</mn></mtd></mtr></mtable><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">]</mo></mrow></mstyle></math>"),
              st('The solved sheet prints 1 at the end of row 1 of the shear. It must be 0 ‡.', 'الشيت المحلول كاتب 1 في آخر أول صف في الـ shear. الصح 0 ‡.')]),
            F('Mid A', 'Midterm Summer 2023/24', 'The matrix for P(6,2) scaled to Q(3,4). (5)', [
              st('New over old: sx = 3/6 = 0.5, sy = 4/2 = 2.', 'الجديد على القديم: ' + b('sx = 3/6 = 0.5') + ' و ' + b('sy = 4/2 = 2') + '.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mstyle mathsize=\"0.8000em\"><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">[</mo><mtable><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0.5</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>2</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>1</mn></mtd></mtr></mtable><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">]</mo></mstyle></math>")]),
            F('Mid B', 'Midterm Summer 2023/24', 'The matrix for P(3,2) translated to Q(5,5). (5)', [
              st('New minus old: tx = 2, ty = 3.', 'الجديد ناقص القديم: ' + b('tx = 2') + ' و ' + b('ty = 3') + '.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mstyle mathsize=\"0.8000em\"><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">[</mo><mtable><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>1</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>2</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>1</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>3</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>1</mn></mtd></mtr></mtable><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">]</mo></mstyle></math>")]))}`),

        page(html`
          ${h2('3D: two steps, one matrix', 'الـ 3D: خطوتين في مصفوفة')}
          ${prob('d3', F('+ reflect', 'Finals 2025/26 and Summer 2023/24', 'A point is rotated by θ around the origin in x-y plane, then reflected with respect to y-z plane. Each matrix, then the entire sequence. (5)', [
              st('About z, then x changes its sign.', 'لف حوالين z، وبعده x إشارته تتقلب.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mstyle mathsize=\"0.7000em\"><mi>R</mi><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">[</mo><mtable><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mrow><mrow><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mrow><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mrow><mrow><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mrow><mrow><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>1</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>1</mn></mtd></mtr></mtable><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">]</mo></mrow><mtext> </mtext><mi>F</mi><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">[</mo><mtable><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>1</mn></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>1</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>1</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>1</mn></mtd></mtr></mtable><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">]</mo></mrow></mstyle></math>"),
              st('First step at the right: M = F R.', 'أول خطوة على اليمين: ' + b('M = F R') + '.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mstyle mathsize=\"0.8000em\"><mi>M</mi><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">[</mo><mtable><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mrow><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mrow><mrow><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mrow><mrow><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mrow><mrow><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>1</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>1</mn></mtd></mtr></mtable><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">]</mo></mrow></mstyle></math>"),
              st('F only changes the signs of row 1.', 'الـ F بتقلب إشارات الصف الأول بس.')]),
            F('+ rotate', 'Finals 2023/24 and 2022/23', 'A point is rotated by θ in x-y plane, then by β in y-z plane. Derive the matrix. (6 and 4)', [
              st('About z by θ, then about x by β.', 'حوالين z بـ θ، وبعدها حوالين x بـ β.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>M</mi><mo>=</mo><msub><mi>R</mi><mi>x</mi></msub><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>β</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mspace width=\"0.1667em\"></mspace><msub><mi>R</mi><mi>z</mi></msub><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>θ</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>"),
              st('Row 1 stays. Row 2 = cos β times row 2 of Rz, minus sin β times row 3.', 'الصف الأول زي ما هو. الصف التاني: ' + b('cos β') + ' في صف 2 من Rz ناقص ' + b('sin β') + ' في صف 3.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mstyle mathsize=\"0.7000em\"><mi>M</mi><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">[</mo><mtable><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mrow><mrow><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mrow><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mrow><mrow><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>β</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mrow><mrow><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>β</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mrow><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>β</mi></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mrow><mrow><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>β</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mrow><mrow><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>β</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mrow><mrow><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>β</mi></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>1</mn></mtd></mtr></mtable><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">]</mo></mrow></mstyle></math>"),
              st('Check with 90° twice: (1,2,3) goes to (-2,1,3), then to (-2,-3,1).', 'راجع بـ ' + b('90°') + ' مرتين: ' + b('(1,2,3)') + ' تبقى ' + b('(-2,1,3)') + ' وبعدها ' + b('(-2,-3,1)') + '.')]),
            V('A point is rotated by θ in z-x plane, then reflected with respect to x-y plane.', [
              st('About y, then z changes its sign: M = F Ry.', 'حوالين y، وبعده z إشارته تتقلب: ' + b('M = F Ry') + '.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mstyle mathsize=\"0.8000em\"><mi>M</mi><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">[</mo><mtable><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mrow><mrow><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mrow><mrow><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>1</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mrow><mrow><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mrow><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>1</mn></mtd></mtr></mtable><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">]</mo></mrow></mstyle></math>"),
              st('Row 3 of Ry was (-sin θ, 0, cos θ, 0). Both signs changed.', 'الصف التالت في Ry كان ' + b('(-sin θ, 0, cos θ, 0)') + '. الإشارتين اتقلبوا.')]))}`),
        page(html`
          ${h2('Check it with numbers: θ = 90°', 'جرّبها بأرقام: ' + b('θ = 90°'))}
          <${Fill} id="f-3d" tasks=${[
            { n: 'F Rz', l: 'M', m: prod(FYZ, RZ90), how: ['Rotate in x-y by 90°, then reflect in y-z. cos 90° = 0, sin 90° = 1.', 'لف في x-y بـ ' + b('90°') + '، وبعده انعكاس في y-z. ' + b('cos 90° = 0, sin 90° = 1') + '.'] },
            { n: 'Rz F', l: 'M', m: prod(RZ90, FYZ), how: ['The wrong order: reflect first. See how it differs.', 'الترتيب الغلط: الانعكاس الأول. شوف الفرق.'] },
            { n: 'Rx Rz', l: 'M', m: prod(RX90, RZ90), how: ['Both angles are 90°: rotate in x-y, then in y-z.', 'الزاويتين ' + b('90°') + ': لف في x-y وبعده في y-z.'] }]} />
          ${hand('compare tab 1 and tab 2: order matters', 'قارن أول تابين: الترتيب بيفرق')}`),

        /* clipping */
        page(html`
          ${h2('Clip the line: asked in all four finals', 'قص الخط: جه في الأربع فاينالات')}
          <${Clip} id="clip" probs=${CLIPS} />`),
        page(html`
          ${h2('Write it for full marks', 'اكتبها بالدرجة الكاملة')}
          ${prob('cs', F(t('The line', 'الخط'), 'Finals: all four', 'Window x = 0, y = 0, x = 5, y = 3. The visible part of P1(-1,0) to P2(4,5)? (5)', [
              st('Codes T B R L: P1 is left, 0001. P2 is above, 1000.', 'الأكواد T B R L: ' + b('P1') + ' شمال 0001، و ' + b('P2') + ' فوق 1000.'),
              st('OR = 1001: no accept. AND = 0000: no reject. Clip.', 'الـ OR بـ 1001 والـ AND بـ 0000: نقص.'),
              st('Slope: m = (5 - 0)/(4 - (-1)) = 1.', 'الميل ' + b('m = (5 - 0)/(4 - (-1)) = 1') + '.'),
              st('P1, bit L: x = 0, y = 0 + 1(0 + 1) = 1. New (0,1), code 0000.', 'النقطة ' + b('P1') + ' بت L: ' + b('x = 0, y = 0 + 1(0 + 1) = 1') + '. الجديدة ' + b('(0,1)') + ' كودها 0000.'),
              st('P2, bit T: y = 3, x = 4 + (3 - 5)/1 = 2. New (2,3), code 0000.', 'النقطة ' + b('P2') + ' بت T: ' + b('y = 3, x = 4 + (3 - 5)/1 = 2') + '. الجديدة ' + b('(2,3)') + ' كودها 0000.'),
              st('OR = 0000: accept. Visible from <b>(0,1) to (2,3)</b>. Draw it.', 'الـ OR بـ 0000: accept. الظاهر من <b>' + b('(0,1)') + ' لـ ' + b('(2,3)') + '</b>. ارسمه.')]),
            F(t('Describe it', 'اشرحها'), 'Final 2023/24', 'Describe the Cohen Sutherland algorithm for clipping a line in 2D. (5)', [
              st('The window edges make 9 regions. Each end gets a 4-bit code T B R L; inside is 0000.', 'حدود الـ window بتعمل 9 مناطق. كل طرف ياخد كود 4 bits بترتيب T B R L، وجوه 0000.'),
              st('code1 OR code2 = 0000: both inside, draw it all.', 'لو ' + b('code1 OR code2 = 0000') + ': الاتنين جوه، ارسمه كله.'),
              st('code1 AND code2 not 0000: same outer side, draw nothing.', 'لو ' + b('code1 AND code2') + ' مش 0000: نفس الناحية بره، ماترسمش.'),
              st('Else take an outside end; at the first 1 from the left, find the intersection with that edge.', 'غير كده خد طرف بره، وعند أول 1 من الشمال هات التقاطع مع الحد ده.', "<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mi>x</mi></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><msub><mi>x</mi><mn>0</mn></msub><mo>+</mo><mfrac><mrow><mi>y</mi><mo>−</mo><msub><mi>y</mi><mn>0</mn></msub></mrow><mi>m</mi></mfrac></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mspace width=\"1em\"></mspace><mtext>or</mtext></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mspace width=\"1em\"></mspace><mi>y</mi></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><msub><mi>y</mi><mn>0</mn></msub><mo>+</mo><mi>m</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo>−</mo><msub><mi>x</mi><mn>0</mn></msub><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mstyle></math></span>"),
              st('Replace the end, find its new code, and repeat until accept or reject.', 'حط التقاطع مكان الطرف، وهات كوده الجديد، وكرر لحد accept أو reject.')]))}`),

        /* colour and screens */
        page(html`
          ${h2('Colour: one written question a year', 'الألوان: سؤال مقالي كل فاينل')}
          ${prob('col', F('RGB', 'Finals 2025/26 and 2023/24', 'What is the color model? (2023/24: state its types.) The main properties of RGB. (5)', [
              st('An orderly system for creating a whole range of colours from a small set of primary colours.', 'التعريف: ' + b('an orderly system for creating a whole range of colours from a small set of primary colours') + '.'),
              st('Types: additive (light, transmitted) and subtractive (inks, reflected).', 'الأنواع: additive (نور نافذ) و subtractive (حبر ونور منعكس).'),
              st('RGB: additive, for displays; primaries red, green, blue.', 'الـ RGB: نوعه additive، للشاشات، وألوانه أحمر وأخضر وأزرق.'),
              st('R + G + B = white; no light = black. G + B = cyan, R + B = magenta, R + G = yellow.', 'المجموع ' + b('R + G + B') + ' أبيض، ومن غير نور أسود. ' + b('G + B = cyan, R + B = magenta, R + G = yellow') + '.'),
              st('A cube: black (0,0,0), white (1,1,1), greys between them. 256³ = 16,777,216 colours.', 'مكعب من ' + b('(0,0,0)') + ' لـ ' + b('(1,1,1)') + ' والرمادي على القطر. وعدد الألوان ' + b('256³ = 16,777,216') + '.')]),
            F('CMY', 'Final Summer 2023/24', 'Explain what is meant by CMY color model. (5)', [
              st('Primaries cyan, magenta, yellow. Subtractive: inks, and the light the paper reflects.', 'ألوانه cyan و magenta و yellow. ونوعه subtractive: حبر، ونور بيرجع من الورق.'),
              st('The equations.', 'المعادلات.', mono('C = W - R , M = W - G , Y = W - B')),
              st('Cyan absorbs red, magenta green, yellow blue.', 'الـ cyan بيمتص الأحمر، والـ magenta الأخضر، والـ yellow الأزرق.'),
              st('C + Y = green, C + M = blue, M + Y = red, all three = black in theory.', 'الخلط: ' + b('C + Y') + ' أخضر، ' + b('C + M') + ' أزرق، ' + b('M + Y') + ' أحمر، والتلاتة أسود نظريًا.'),
              st('In practice: a poor black, bad for the paper, slow to dry. So K is added: CMYK.', 'عمليًا: أسود ضعيف، ومش كويس للورق، وبينشف ببطء. فزوّدنا K وبقى CMYK.')]))}`),
        page(html`
          ${h2('RGB against CMYK: Final 2022/23', 'الـ RGB قصاد الـ CMYK: فاينل ' + b('2022/23'))}
          ${tb('86px 1fr 1fr', A ? [['', 'RGB', 'CMYK'], ['النوع', 'الـ additive', 'الـ subtractive'], ['بيستخدم', 'نور', 'حبر'], ['اللون من', 'نور نافذ', 'نور منعكس'], ['الأساسية', 'أحمر، أخضر، أزرق', b('C, M, Y + K')], ['كله مع بعض', 'أبيض', 'أسود'], ['من غير حاجة', 'أسود', 'أبيض (الورق)'], ['بيتستخدم في', 'الشاشات', 'الطباعة'], ['الـ gamut', 'أكبر', 'أصغر، ومش جواه كله']]
            : [['', 'RGB', 'CMYK'], ['type', 'additive', 'subtractive'], ['uses', 'light', 'printing inks'], ['colour from', 'transmitted light', 'reflected light'], ['primaries', 'red, green, blue', 'C, M, Y + K (black)'], ['all together', 'white', 'black'], ['nothing', 'black', 'white (paper)'], ['used for', 'displays', 'printing'], ['gamut', 'larger', 'smaller, not a strict subset']])}
          <${Fill} id="f-cmy" tasks=${[[0.2, 0.5, 0.9], [1, 0.4, 0]].map((c, i) => ({ n: '(' + c.join(', ') + ')', l: '(C, M, Y)', m: [c.map(v => +(1 - v).toFixed(2))], how: i ? ['Ours. 1 minus each value.', 'من عندنا. واحد ناقص كل قيمة.'] : ['The lecture example, RGB on the tab. 1 minus each value.', 'مثال المحاضرة، والـ RGB على التاب. واحد ناقص كل قيمة.'] }))} />`),
        page(html`
          ${h2('How does the monitor display pictures?', 'الشاشة بتعرض الصورة إزاي؟')}
          ${p('LED in three finals, LCD in one. The first sentence is worth the most.', 'الـ LED في تلات فاينالات والـ LCD في واحد. أول جملة هي أهم جملة.')}
          ${prob('scr', F('LED', 'Finals 2025/26, Summer 2023/24 and 2022/23', 'Explain how does LED monitor display pictures? (5, 5, 4)', [
              st('It depends on an <b>array of light emitting diodes</b> with red, green and blue lights.', 'بتعتمد على <b>' + b('array of light emitting diodes') + '</b> بتدّي أحمر وأخضر وأزرق.'),
              st('Each pixel has three subpixels: a red, a green and a blue LED.', 'كل pixel فيه تلات subpixels: أحمر وأخضر وأزرق.'),
              st('An LED is a semiconductor: more current, stronger light.', 'الـ LED نوعه semiconductor: تيار أكتر يعني نور أقوى.'),
              st('The frame buffer gives the R, G and B values of every pixel.', 'الـ frame buffer بيدّي قيم R و G و B لكل pixel.'),
              st('From a distance the eye sees one mixed colour.', 'من بعيد العين بتشوف لون واحد مخلوط.')]),
            F('LCD', 'Final 2023/24', 'Explain how does LCD monitor display pictures? (5)', [
              st('It passes <b>polarized light</b> through a <b>liquid crystal</b> that can be aligned to block or transmit the light.', 'بتعدّي <b>polarized light</b> في <b>liquid crystal</b> يا إما يعدّي النور يا إما يمنعه.'),
              st('Two glass plates, each with a polarizer, at right angles to each other. The crystal is between them.', 'لوحين زجاج، كل واحد عليه polarizer، والاتنين متعامدين. والـ crystal بينهم.'),
              st('Rows and columns of conductors: each crossing is a pixel.', 'صفوف وأعمدة موصّلات: كل تقاطع pixel.'),
              st('No voltage: the light twists 90° and passes, ON. Voltage: no twist, blocked, OFF.', 'من غير جهد: النور بيلف ' + b('90°') + ' ويعدّي (ON). بجهد: مابيلفش ويتمنع (OFF).'),
              st('It does not make its own light: there is a back light.', 'مابتعملش نور بنفسها: فيه back light وراها.')]))}`),
        page(html`
          ${h2('Six definitions, word for word', 'ست تعريفات زي ما هم')}
          ${p('Asked in midterms: summer 2023/24 (A and B) and C309 2022/23. Write each one, then open it.', 'جم في الميدتيرم: صيفي ' + b('2023/24') + ' (A و B) و C309 ' + b('2022/23') + '. اكتب كل واحد وبعدين افتحه.')}
          ${prob('def', F('A', 'Midterm Summer 2023/24', 'Define: Refresh Rate, Pixel, Resolution. (5)', [
              st('<b>Refresh rate</b>: the number of times per second the picture is redrawn (30-60).', 'الـ <b>refresh rate</b>: ' + b('the number of times per second the picture is redrawn (30-60)') + '.'),
              st('<b>Pixel</b>: the smallest addressable unit on the display surface.', 'الـ <b>pixel</b>: ' + b('the smallest addressable unit on the display surface') + '.'),
              st('<b>Resolution</b>: the number of points on the screen, such as 800 × 600. Higher = sharper, but more memory.', 'الـ <b>resolution</b>: ' + b('the number of points on the screen') + ' زي ' + b('800 × 600') + '. أعلى يعني أوضح وذاكرة أكتر.')]),
            F('B', 'Midterm Summer 2023/24', 'Define: Image, Phosphor persistence, frame buffer. (5)', [
              st('<b>Image</b>: a 2D array of pixels with color coding.', 'الـ <b>image</b>: ' + b('a 2D array of pixels with color coding') + '.'),
              st('<b>Phosphor persistence</b>: the time it takes the emitted light to decay to <b>one-tenth</b> of its original intensity. Low persistence needs a higher refresh rate.', 'الـ <b>phosphor persistence</b>: ' + b('the time it takes the emitted light to decay to <b>one-tenth</b> of its original intensity') + '. لو قليلة محتاجين refresh rate أعلى.'),
              st('<b>Frame buffer</b>: the memory area that stores the image being displayed.', 'الـ <b>frame buffer</b>: ' + b('the memory area that stores the image being displayed') + '.')]))}`),

        /* ── traps and showdowns ── */
        page(html`
          ${h1('Traps that cost marks', 'فخاخ بتضيّع درجات')}
          ${kn(['Continuing DDA from the <b>rounded</b> y. Round only what you draw.', 'Forgetting the start pixel: it is lit <b>before</b> the loop.', 'Writing P values in a midpoint table, or d values in a Bresenham table.', 'Rotating about P with <b>one</b> matrix.', 'Writing the steps from left to right in M.',
            'Rotating about y for "in the y-z plane": the axis is the <b>missing</b> letter.', 'Stopping after one clip. A new point needs a <b>new code</b>.', 'Mixing light and ink: C + Y is ink, G + B is light.'],
          ['تكمّل الـ DDA من الـ y <b>المتقربة</b>. قرّب اللي بترسمه بس.', 'تنسى أول pixel: بينوّر <b>قبل</b> الـ loop.', 'تكتب قيم P في جدول midpoint، أو قيم d في جدول Bresenham.', 'تلف حوالين P بمصفوفة <b>واحدة</b>.', 'تكتب الخطوات من الشمال لليمين في الـ M.',
            'تلف حوالين y لما يقول ' + b('"in the y-z plane"') + ': المحور هو الحرف <b>الناقص</b>.', 'تقف بعد أول قصة. النقطة الجديدة محتاجة <b>كود جديد</b>.', 'تلخبط النور بالحبر: ' + b('C + Y') + ' حبر، و ' + b('G + B') + ' نور.'])}`, t('Traps and showdowns', 'فخاخ ومواجهات')),
        page(html`
          <${Fireside} sub=${t('Tonight: the 2D shear (L5) and the 3D shear (L6).', 'الليلة: الـ shear بتاع 2D والـ shear بتاع 3D.')} />
          <${Chat} names=${['2D', '3D']} lines=${A ? [
            [0, 'أنا "shear في اتجاه x". يعني <b>x بتتغير</b>. سهلة.'], [1, 'وأنا "shear بالنسبة لمحور x". يعني <b>x ثابتة</b>.'],
            [0, 'إيه؟ نفس الحرف وعكس المعنى؟'], [1, 'أيوه ‡. عندي y و z هما اللي بيتحركوا، بمضاعف x.'],
            [0, 'مثال؟'], [1, 'النقطة ' + b('B(1,1,2)') + ' بـ 2 و 3 بتبقى ' + b('(1,3,5)') + '.'],
            [0, 'وأنا ' + b('(1,1)') + ' بـ 2 بتبقى ' + b('(3,1)') + '.'], [1, 'يبقى اللي يقرا السؤال صح ياخد درجتنا إحنا الاتنين.']
          ] : [
            [0, 'I am "shear in x direction". So <b>x changes</b>. Easy.'], [1, 'I am "shear with respect to the x axis". So <b>x stays</b>.'],
            [0, 'What? The same letter and the opposite meaning?'], [1, 'Yes ‡. My y and z move, by a multiple of x.'],
            [0, 'Show me.'], [1, 'B(1,1,2) with 2 and 3 becomes (1,3,5).'],
            [0, 'And my (1,1) with 2 becomes (3,1).'], [1, 'So whoever reads the question well gets both our marks.']
          ]} />`),
        page(html`
          <${Interview} title=${t('Tonight’s guest: the frame buffer', 'ضيف الليلة: الـ frame buffer')} sub=${t('One guest, four lectures (our scene)', 'ضيف واحد وأربع محاضرات (مشهد من عندنا)')} lines=${A ? [
            ['المذيع', 'إنت شاشة ولا ذاكرة؟'], ['الضيف', '<b>ذاكرة</b>. بخزّن الصورة اللي بتتعرض. فيه سلايد في L1 ظلمني.'],
            ['المذيع', 'مين بيكتب فيك؟'], ['الضيف', 'خوارزميات L3. كل ' + b('WritePixel') + ' هي قلم عليّا أنا.'],
            ['المذيع', 'وحجمك؟'], ['الضيف', 'شاشة ' + b('800 × 600') + ' بـ 24 bits يعني 1,440,000 bytes.'],
            ['المذيع', 'والألوان؟'], ['الضيف', 'من L8: ' + b('256 × 256 × 256') + ' يعني 16,777,216.'],
            ['المذيع', 'وعدد الـ pixels اللي جواك اسمه إيه؟'], ['الضيف', 'اسمه <b>resolution</b>. والـ bits لكل pixel اسمها depth.']
          ] : [
            ['Head First', 'Are you a screen or a memory?'], ['Guest', '<b>Memory.</b> I store the image being displayed. One slide in L1 was unfair to me.'],
            ['Head First', 'Who writes into you?'], ['Guest', 'The algorithms of L3. Every WritePixel is a pen on me.'],
            ['Head First', 'How big are you?'], ['Guest', '800 × 600 at 24 bits: 1,440,000 bytes.'],
            ['Head First', 'And colours?'], ['Guest', 'From L8: 256 × 256 × 256 = 16,777,216.'],
            ['Head First', 'The number of pixels in you is called?'], ['Guest', '<b>Resolution</b>. The bits for each pixel are the depth.']
          ]} />`),
        page(html`
          ${h2('Who am I?', 'أنا مين؟')}
          <${Match} id="mt-who" left=${['Pk', 'NE', '0000', 'K', 'NDC', 'Viewport']}
            right=${A ? ['منطقة من الشاشة', 'سالبة لما اللي تحت أقرب', 'كود النقطة اللي جوه', 'من ' + b('-1') + ' لـ 1 ومن غير أجهزة', 'بنروحلي لو ' + b('d ≥ 0'), 'اتزوّدت عشان الأسود يطلع أسود']
              : ['a region of the screen', 'negative when the lower one is nearer', 'the code of a point inside', 'from -1 to 1, no hardware', 'chosen when d ≥ 0', 'added so that black is really black']}
            answer=${[1, 4, 2, 5, 3, 0]} />`),

        /* ── exam corner ── */
        page(html`
          ${h2('Exam corner: pixels in memory', 'ركن الامتحان: الـ pixels في الذاكرة')}
          ${rq('c-mem', [2, /^Ingraphicalsystem,thearray/], [2, /^Onrastersystem,lines/])}`, t('Exam corner', 'ركن الامتحان')),
        page(html`
          ${h2('Exam corner: two short ones', 'ركن الامتحان: سؤالين قصيرين')}
          ${rq('c-dev', [2, /^Thenumberofpixelsstored/], [2, /^Whichofthefollowingdeviceisnottheinput/])}`),
        page(html`
          ${rq('c-ref', [2, /^Refreshrateis\|/], [2, /^Random-scansystemmainly/])}`),
        page(html`
          ${h2('Exam corner: count the matrix', 'ركن الامتحان: عدّ المصفوفة')}
          ${rq('c-cnt', [5, /^Ifa'3x3'matrixshears/], [5, /^Reflectionabouttheliney=0/], [5, /^Ina2Dreflection/])}`),
        page(html`
          ${h2('Exam corner: words of L5', 'ركن الامتحان: كلمات L5')}
          ${rq('c-l5', [5, /^Thetransformationsthatproducesaparallel/], [5, /^Togeneratearotation/])}`),
        page(html`
          ${h2('Exam corner: the polar one', 'ركن الامتحان: سؤال الـ polar')}
          ${rq('c-long', [5, /^Theoriginalcoordinatesofthepoint/], [5, /^Shearingisalsotermed/])}`),

        /* ── the short mock: ours ── */
        ...[[0, 5], [5, 10]].map(([a, z]) => page(html`
          ${h2('Our short mock: ' + (a + 1) + ' to ' + z, 'امتحان قصير من عندنا: ' + b((a + 1) + '–' + z))}
          <${MockQ} from=${a} to=${z} />
          ${z === 10 ? html`<${MockScore} />` : null}`, a ? undefined : t('Short mock', 'امتحان تجريبي قصير'))),
        page(html`
          ${h2('Short mock, part 2: on paper', 'امتحان قصير، جزء 2: على الورق')}
          ${prob('mock', MK('1', 'Trace Bresenham from (2,1) to (10,6). (5)', [
              st('dx = 8, dy = 5, P0 = 2. Negative: +10. Else: -6.', 'عندك ' + b('dx = 8, dy = 5, P0 = 2') + '. لو سالبة ضيف 10، غير كده نقّص 6.'),
              st('P: ', 'قيم P: ', mono(dec('bre', [2, 1, 10, 6]))), st('Pixels: ', 'الـ pixels: ', mono(pix('bre', [2, 1, 10, 6])))]),
            MK('2', 'Rotate about (3,1) by 90°: steps and matrix. (10)', [
              st('T(-3,-1), then R(90°), then T(3,1).', 'الخطوات: ' + b('T(-3,-1)') + ' وبعدها ' + b('R(90°)') + ' وبعدها ' + b('T(3,1)') + '.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mstyle mathsize=\"0.8000em\"><mi>M</mi><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">[</mo><mtable><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>1</mn></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>4</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>1</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>2</mn></mrow></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>1</mn></mtd></mtr></mtable><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">]</mo></mrow></mstyle></math>"),
              st('Check: (3,1) goes to (4 - 1, 3 - 2) = (3,1).', 'راجع: ' + b('(3,1)') + ' تروح ' + b('(4 - 1, 3 - 2) = (3,1)') + '.')]),
            MK('3', 'A point is rotated by θ in the y-z plane, then reflected with respect to the x-y plane. (5)', [
              st('About x, then z changes its sign: M = F Rx.', 'حوالين x، وبعده z إشارته تتقلب: ' + b('M = F Rx') + '.', "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mstyle mathsize=\"0.8000em\"><mi>M</mi><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">[</mo><mtable><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>1</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mrow><mrow><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mrow><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mrow><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mrow><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>0</mn></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>1</mn></mtd></mtr></mtable><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">]</mo></mrow></mstyle></math>")]),
            MK('4', 'Window (0,0) to (6,4). Clip A(-2,1), B(4,7). (5)', [
              st('Codes 0001 and 1000. OR = 1001, AND = 0000: clip. m = 1.', 'الأكواد 0001 و 1000. ' + b('OR = 1001, AND = 0000') + ' يبقى نقص. ' + b('m = 1') + '.'),
              st('A: x = 0, y = 3. B: y = 4, x = 1.', 'الأولى ' + b('A: x = 0, y = 3') + '، والتانية ' + b('B: y = 4, x = 1') + '.'),
              st('Visible: (0,3) to (1,4).', 'الظاهر من ' + b('(0,3)') + ' لـ ' + b('(1,4)') + '.')]))}`),

        /* ── exam day, bullets, end ── */
        page(html`
          ${h2('120 minutes, 60 marks: our plan', 'خطتنا: 120 دقيقة و 60 درجة')}
          <div className="hf-cgF-plan hf-in">${(A ? [
            [b('0–25'), '<b>الاختياري (20)</b>: دقيقة وشوية للسؤال، وأغلبه بيتكرر.'], [b('25–50'), '<b>الخطوط (15)</b>: الكود، وبعده جدول الـ trace، وبعده الشاشة.'],
            [b('50–80'), '<b>المصفوفات (15)</b>: الخطوات بالكلام الأول، وبعدها كل مصفوفة، وبعدها الضرب.'], [b('80–100'), '<b>الـ clipping والألوان (10)</b>: الأكواد والاختبارات والرسمة.'], [b('100–120'), '<b>مراجعة</b>: آخر pixel، والـ pivot ثابت، والكود الجديد 0000.']
          ] : [
            ['0–25', '<b>Choices (20)</b>: a little over a minute each. Most of them repeat.'], ['25–50', '<b>Lines (15)</b>: the code, then the trace table, then the monitor.'],
            ['50–80', '<b>Matrices (15)</b>: the steps in words first, each matrix, then the product.'], ['80–100', '<b>Clipping and colour (10)</b>: codes, tests, a drawing.'], ['100–120', '<b>Review</b>: last pixel, pivot stays, new codes are 0000.']
          ]).map((r, i) => html`<div key=${i}><b className="m" style=${{ fontSize: '14px' }}>${T(r[0])}</b><p>${T(r[1])}</p></div>`)}</div>
          ${watch('Bring a ruler and a pencil: lines, the square and the window all need a <b>drawing</b>.', 'خد مسطرة وقلم رصاص: الخط والمربع والـ window محتاجين <b>رسم</b>.')}`, t('Exam day', 'يوم الامتحان')),
        page(html`
          <${Bullets} items=${A ? [
            'الـ DDA: ' + b('y = y + m') + ' وارسم ' + b('Round(y)') + '.', 'الـ midpoint: ' + b('d = dy - dx/2') + '، وضيف ' + b('dy') + ' أو ' + b('dy - dx') + '.', 'الـ Bresenham: ' + b('P = 2dy - dx') + '، وضيف ' + b('2dy') + ' أو ' + b('2(dy - dx)') + '.',
            'الصفر بيطلع لفوق، والـ pixels عددهم ' + b('dx + 1') + '.', 'أول خطوة أقصى اليمين في الـ M.', 'لف حوالين نقطة: ' + b('T(P) R(θ) T(-P)') + '.', 'اسم الـ plane: الحرف الناقص هو المحور، وهو اللي إشارته بتتقلب في الانعكاس.'
          ] : [
            'DDA: y = y + m, draw Round(y).', 'Midpoint: d = dy - dx/2, add dy or dy - dx.', 'Bresenham: P = 2dy - dx, add 2dy or 2(dy - dx).',
            'Zero goes up, and there are dx + 1 pixels.', 'The first step stands at the far right of M.', 'Rotate about a point: T(P) R(θ) T(-P).', 'Name of the plane: the missing letter is the axis, and the sign that changes in a reflection.'
          ]} />`, t('Bullet points', 'الخلاصة')),
        page(html`
          <${Bullets} items=${A ? [
            'الكود T B R L. الـ OR أصفار accept، والـ AND مش أصفار reject، غير كده قص.', 'خط الفاينل: الظاهر من ' + b('(0,1)') + ' لـ ' + b('(2,3)') + '.', 'الـ RGB نور و additive والمجموع أبيض. الـ CMYK حبر و subtractive.', 'الأحبار: ' + b('C = W - R, M = W - G, Y = W - B') + '.',
            'الـ LED: array of light emitting diodes أحمر وأخضر وأزرق.', 'الـ LCD: نور polarized بيعدّي في liquid crystal.', 'الـ frame buffer ذاكرة، والـ refresh rate كام مرة الصورة بتترسم تاني.'
          ] : [
            'T B R L. OR = 0000 accept, AND not 0000 reject, else clip.', 'The line of the finals: visible from (0,1) to (2,3).', 'RGB: light, additive, all = white. CMYK: ink, subtractive.', 'C = W - R, M = W - G, Y = W - B.',
            'LED: an array of light emitting diodes, red, green and blue.', 'LCD: polarized light through a liquid crystal.', 'Frame buffer = memory. Refresh rate = how often the picture is redrawn.'
          ]} />`),
        { el: html`
          <div className="hf-end">
            <${H1}>${t('You made it through the whole course!', 'خلّصت المادة كلها!')}</${H1}>
            <${Talk} who="cpu">${t('Same signs, same matrices, new numbers. Come and try some you have not seen.', 'نفس الإشارات ونفس المصفوفات بأرقام جديدة. تعالى جرّب حاجة ماشفتهاش.')}</${Talk}>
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
