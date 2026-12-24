// Head First final revision for Numerical Analysis (built on hf.js), English + Egyptian Arabic, same pages in both.
(function () {
  const H = window.HF; H.chapters.num = H.chapters.num || {};
  const { html, T } = H.K; const { useState, useEffect } = React; const calm = H.K.calm;
  const useAr = () => H.K.useKit().lang === 'ar';
  const tt = (ar, en, a) => ar ? a : en;

  if (!document.getElementById('hf-css-numF')) {
    const s = document.createElement('style'); s.id = 'hf-css-numF';
    s.textContent = `
.hfb{ --numF-1:#2563EB; --numF-2:#7C3AED; --numF-3:#0E8F62; --numF-4:#C26A06; }
@media (prefers-color-scheme: dark){ :root:not([data-theme="light"]) .hfb{ --numF-1:#82A8FF; --numF-2:#BC9BF7; --numF-3:#55D3A6; --numF-4:#F5B358; } }
:root[data-theme="dark"] .hfb{ --numF-1:#82A8FF; --numF-2:#BC9BF7; --numF-3:#55D3A6; --numF-4:#F5B358; }
.hfb .hf-numF-src{ font:700 13px/1.2 var(--body); color:var(--graphite); margin:0; }
.hfb .hf-numF-rd{ display:grid; gap:2px; }
.hfb .hf-numF-rd .rw{ display:grid; grid-template-columns:24px 1fr auto; gap:7px; align-items:center; padding:1px 0; border-bottom:1px dotted var(--faint); }
.hfb .hf-numF-n{ width:23px; height:23px; border-radius:50%; display:inline-grid; place-items:center; font:800 13px/1 var(--body); color:var(--paper); flex:none; }
.hfb .hf-numF-g1{ background:var(--numF-1); } .hfb .hf-numF-g2{ background:var(--numF-2); } .hfb .hf-numF-g3{ background:var(--numF-3); } .hfb .hf-numF-g4{ background:var(--numF-4); }
.hfb .hf-numF-rd .nm{ font:600 13.5px/1.2 var(--body); color:var(--ink); }
.hfb .hf-numF-rd .bt{ display:flex; gap:3px; }
.hfb .hf-numF-rd .bt button{ font:700 13px/1 var(--body); height:24px; padding:0 7px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-numF-rd .bt button.k0[aria-pressed="true"]{ background:var(--hf-red); border-color:var(--hf-red); color:var(--paper); }
.hfb .hf-numF-rd .bt button.k1[aria-pressed="true"]{ background:var(--numF-4); border-color:var(--numF-4); color:var(--paper); }
.hfb .hf-numF-rd .bt button.k2[aria-pressed="true"]{ background:var(--ok); border-color:var(--ok); color:var(--paper); }
.hfb .hf-numF-steps{ display:grid; gap:4px; }
.hfb .hf-numF-steps p{ margin:0; display:grid; grid-template-columns:22px 1fr; gap:7px; font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-numF-steps p > b:first-child{ font:800 15px/1.2 var(--body); color:var(--hf-k); }
.hfb .hf-numF-map{ position:relative; height:226px; }
.hfb .hf-numF-map svg{ position:absolute; left:0; top:0; width:100%; height:100%; overflow:visible; }
.hfb .hf-numF-stop{ position:absolute; transform:translateX(-50%); width:80px; display:flex; flex-direction:column; align-items:center; gap:3px; background:none; border:0; padding:0; cursor:pointer; color:var(--ink); }
.hfb .hf-numF-stop .hf-numF-n{ width:31px; height:31px; font-size:14.5px; border:3px solid var(--paper); box-shadow:0 0 0 2px var(--hf-line); transition:transform .25s; }
.hfb .hf-numF-stop.on .hf-numF-n{ transform:scale(1.2); box-shadow:0 0 0 3px var(--hf-line); }
@keyframes hf-numF-pulse{ 50%{ box-shadow:0 0 0 7px color-mix(in srgb, var(--hf-k) 25%, transparent); } }
.hfb .hf-numF-stop > span:last-child{ font:600 13px/1.12 var(--body); text-align:center; }
.hfb .hf-numF-stop.on > span:last-child{ font-weight:800; }
.hfb .hf-numF-card{ border:2px solid var(--hf-line); border-radius:9px; padding:8px 10px; height:158px; overflow:hidden; background:var(--paper); box-shadow:4px 4px 0 var(--hf-grey2); }
.hfb .hf-numF-card .hd{ display:flex; align-items:center; gap:7px; margin:0 0 4px; font:800 15px/1.15 var(--body); color:var(--ink); }
.hfb .hf-numF-card .lb{ font:700 13px/1.2 var(--body); text-transform:uppercase; letter-spacing:.05em; color:var(--graphite); margin:0; }
.hfb .hf-numF-card .tx{ font-size:14px; line-height:1.33; margin:2px 0 0; color:var(--ink); }
.hfb .hf-numF-card .pp{ font:700 13px/1.2 var(--body); color:var(--hf-k); margin:4px 0 0; }
.hfb .hf-numF-legend{ display:flex; flex-wrap:wrap; gap:4px 10px; }
.hfb .hf-numF-legend span{ display:inline-flex; align-items:center; gap:5px; font:600 13px/1.1 var(--body); color:var(--ink); }
.hfb .hf-numF-legend i{ width:11px; height:11px; border-radius:50%; display:inline-block; }
.hfb .hf-numF-tabs{ display:flex; gap:4px; flex-wrap:wrap; }
.hfb .hf-numF-tabs button{ flex:1 1 0; min-width:0; min-height:32px; padding:3px 6px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); font:700 13px/1.1 var(--body); cursor:pointer; }
.hfb .hf-numF-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-numF-tabs button.nfdn{ border-color:var(--ok); }
.hfb .hf-numF-dots{ display:flex; justify-content:space-between; gap:3px; padding:4px 2px; }
.hfb .hf-numF-dots .hf-numF-n{ opacity:.22; transition:opacity .3s, transform .3s; }
.hfb .hf-numF-dots .hf-numF-n.on{ opacity:1; transform:scale(1.12); }
.hfb .hf-numF-chain{ display:grid; gap:5px; }
.hfb .hf-numF-chain p{ margin:0; font-size:14px; line-height:1.32; color:var(--ink); padding:5px 9px; border-left:4px solid var(--hf-k); background:var(--hf-grey); border-radius:0 6px 6px 0; }
.hfb .hf-numF-bar{ display:flex; height:30px; border:2px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-numF-bar span{ display:grid; place-items:center; font:800 13px/1 var(--body); color:var(--paper); border-left:2px solid var(--paper); white-space:nowrap; overflow:hidden; }
.hfb .hf-numF-bar span:first-child{ border-left:0; }
.hfb .hf-numF-qs{ display:grid; gap:5px; }
.hfb .hf-numF-qs > div{ display:grid; grid-template-columns:50px 1fr; gap:8px; align-items:start; border-bottom:1px dotted var(--faint); padding-bottom:4px; }
.hfb .hf-numF-qs b.q{ font:800 14px/1.2 var(--body); color:var(--hf-k); }
.hfb .hf-numF-qs p{ margin:0; font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-numF-qs p small{ display:block; font-size:13px; color:var(--graphite); line-height:1.3; }
.hfb .hf-numF-hot{ display:grid; gap:3px; }
.hfb .hf-numF-hot > div{ display:grid; grid-template-columns:18px 1fr 118px; gap:6px; align-items:center; }
.hfb .hf-numF-hot .r{ font:800 13px/1 var(--body); color:var(--graphite); text-align:center; }
.hfb .hf-numF-hot .nm{ font:600 13.5px/1.15 var(--body); color:var(--ink); }
.hfb .hf-numF-hot .nm small{ font:600 13px/1 var(--body); color:var(--graphite); margin-left:4px; }
.hfb .hf-numF-hot .bx{ display:flex; align-items:center; gap:4px; }
.hfb .hf-numF-hot .tr{ flex:none; width:58px; height:13px; background:var(--hf-grey2); border-radius:3px; display:flex; overflow:hidden; }
@keyframes hf-numF-grow{ from{ transform:scaleX(0); } }
.hfb .hf-numF-hot .v{ font:800 13px/1 var(--body); color:var(--ink); min-width:18px; }
.hfb .hf-numF-hot .m{ font:600 13px/1 var(--body); color:var(--graphite); white-space:nowrap; }
.hfb .hf-numF-hot .sep{ grid-column:1 / -1; border-top:1.5px dashed var(--faint); margin:2px 0; height:0; }
.hfb .hf-numF-kn{ display:grid; gap:4px; }
.hfb .hf-numF-kn p{ margin:0; font-size:14px; line-height:1.31; color:var(--ink); padding:3px 0 3px 9px; border-left:3px solid var(--hf-k); }
.hfb .hf-numF-kn p b{ font-weight:700; }
.hfb .hf-numF-kn p.ly{ border-left-style:dashed; }
.hfb .hf-numF-chips{ display:flex; flex-wrap:wrap; gap:4px; }
.hfb .hf-numF-chips button{ font:600 13px/1.1 var(--body); min-height:30px; padding:4px 8px; border-radius:99px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-numF-chips button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-numF-chips button.ok{ background:var(--ok); border-color:var(--ok); color:var(--paper); }
.hfb .hf-numF-chips button.no{ background:var(--hf-red); border-color:var(--hf-red); color:var(--paper); }
.hfb .hf-numF-chips button.miss{ border-color:var(--ok); border-style:dashed; }
.hfb .hf-numF-or{ display:grid; gap:6px; }
.hfb .hf-numF-or .slots{ display:grid; gap:4px; counter-reset:o; }
.hfb .hf-numF-or .slots > span{ min-height:32px; display:flex; align-items:center; gap:7px; border:1.5px dashed var(--faint); border-radius:7px; padding:4px 8px; font:600 13.5px/1.25 var(--body); color:var(--ink); }
.hfb .hf-numF-or .slots > span::before{ counter-increment:o; content:counter(o); flex:none; width:20px; height:20px; border-radius:50%; background:var(--hf-grey2); display:grid; place-items:center; font:800 12px/1 var(--body); }
.hfb .hf-numF-or .slots > span.f{ border-style:solid; border-color:var(--hf-line); }
.hfb .hf-numF-or .slots > span.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 11%, var(--paper)); }
.hfb .hf-numF-or .slots > span.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 9%, var(--paper)); }
.hfb .hf-numF-meth{ border:2px solid var(--hf-k); border-radius:9px; padding:8px 10px; background:color-mix(in srgb, var(--hf-k) 6%, var(--paper)); }
.hfb .hf-numF-meth h5{ margin:0 0 4px; font:800 14px/1.1 var(--body); text-transform:uppercase; letter-spacing:.06em; color:var(--hf-k); }
.hfb .hf-numF-meth ol{ margin:0; padding-left:1.2em; }
.hfb .hf-numF-meth li{ font-size:14px; line-height:1.32; margin:0 0 2px; color:var(--ink); }
.hfb .hf-numF-plan{ display:grid; gap:4px; }
.hfb .hf-numF-plan > div{ display:grid; grid-template-columns:58px 1fr; gap:8px; align-items:center; }
.hfb .hf-numF-plan b.m{ font:800 18px/1 var(--body); color:var(--hf-k); text-align:center; border:2px solid var(--hf-k); border-radius:7px; padding:5px 0; }
.hfb .hf-numF-plan p{ margin:0; font-size:14px; line-height:1.3; color:var(--ink); }
.hf-ar .hf-numF-kn p{ border-left:0; border-right:3px solid var(--hf-k); padding:2px 9px 2px 0; }
.hf-ar .hf-numF-chain p{ border-left:0; border-right:4px solid var(--hf-k); border-radius:6px 0 0 6px; }
.hf-ar .hf-numF-hot .nm small{ margin-left:0; margin-right:4px; }
.hf-ar .hf-numF-meth ol{ padding-left:0; padding-right:1.3em; }
@media (prefers-reduced-motion: reduce){ .hfb .hf-numF-stop.on.pulse .hf-numF-n, .hfb .hf-numF-hot .tr i{ animation:none; } }
.hfb .hf-numF-hot > div{ grid-template-columns:18px 1fr 112px; }
.hf-ar .hf-numF-src, .hf-ar .hf-numF-rd .nm, .hf-ar .hf-numF-rd .bt button, .hf-ar .hf-numF-steps p, .hf-ar .hf-numF-stop > span:last-child, .hf-ar .hf-numF-card .hd, .hf-ar .hf-numF-card .lb, .hf-ar .hf-numF-card .tx, .hf-ar .hf-numF-card .pp, .hf-ar .hf-numF-legend span, .hf-ar .hf-numF-tabs button, .hf-ar .hf-numF-chain p, .hf-ar .hf-numF-qs p, .hf-ar .hf-numF-hot .nm, .hf-ar .hf-numF-kn p, .hf-ar .hf-numF-chips button, .hf-ar .hf-numF-or .slots > span, .hf-ar .hf-numF-meth li, .hf-ar .hf-numF-plan p{ font-family:"IBM Plex Sans Arabic", var(--body); letter-spacing:0; text-transform:none; }
.hf-ar .hf-numF-kn p, .hf-ar .hf-numF-chain p, .hf-ar .hf-numF-card .tx, .hf-ar .hf-numF-qs p, .hf-ar .hf-numF-meth li, .hf-ar .hf-numF-plan p, .hf-ar .hf-numF-steps p{ font-size:13.5px; line-height:1.5; }
/* maths on the page (the same rules as in the lecture books) */
.hfb .hfp math.tml-display{ margin:.28em 0; overflow:hidden; } .hfb .hfp .mw-d{ margin:.2em 0; line-height:1.9; }
.hfb .hfp math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.32em; } .hfb .hfp .hf-mcq math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; } .hfb .hfp .hf-numF-rp math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; } .hfb .hfp .hf-numF-rp .w math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.1em; } .hfb .hfp .hf-numF-tb math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.2em; }
.hfb .hf-numF-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 6px; background:var(--paper); }
.hfb .hf-numF-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-numF-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; }
.hfb .hf-numF-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-numF-ex > p, .hf-ar .hf-numF-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-numF-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-numF-tb > span{ padding:4px 7px; font-size:13.8px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); display:flex; align-items:center; }
.hfb .hf-numF-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-numF-tb > span.k{ background:var(--hf-grey); font-weight:600; }
.hf-ar .hf-numF-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-numF-rp{ display:grid; gap:6px; direction:ltr; }
.hfb .hf-numF-rp .q{ margin:0; font:600 13.8px/1.35 var(--body); color:var(--ink); } .hfb .hf-numF-rp .q small{ font:600 12.5px/1 var(--body); color:var(--graphite); }
.hfb .hf-numF-rp .os{ display:grid; gap:4px; margin-top:3px; }
.hfb .hf-numF-rp .tf{ display:grid; grid-template-columns:minmax(0,1fr) 112px; gap:8px; align-items:center; } .hfb .hf-numF-rp .tf .os{ margin:0; }
.hfb .hf-numF-rp .os button{ font:600 13.5px/1.2 var(--body); min-height:32px; padding:3px 4px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; min-width:0; }
.hfb .hf-numF-rp .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-numF-rp .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-numF-rp .w{ margin:0; min-height:50px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-numF-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
/* the problems */
.hfb .hf-numF-pb{ display:grid; gap:7px; }
.hfb .hf-numF-ask{ border:2px solid var(--hf-line); border-radius:8px; padding:6px 10px; background:var(--hf-grey); }
.hfb .hf-numF-ask b.pp{ display:block; font:800 13px/1.2 var(--body); color:var(--hf-k); margin-bottom:3px; }
.hfb .hf-numF-ask p{ margin:0; font-size:14.5px; line-height:1.35; color:var(--ink); }
.hfb .hf-numF-st{ display:grid; gap:4px; }
.hfb .hf-numF-st > div{ display:grid; grid-template-columns:20px minmax(0,1fr); gap:7px; border-bottom:1px dotted var(--faint); padding-bottom:3px; }
.hfb .hf-numF-st .n{ width:19px; height:19px; margin-top:1px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hfb .hf-numF-st p{ margin:0; font-size:13.8px; line-height:1.34; color:var(--ink); }
.hfb .hf-numF-st .f{ font-size:13.8px; color:var(--ink); } .hfb .hfp .hf-numF-st math.tml-display{ margin:.12em 0; } .hfb .hfp .hf-numF-st .mw-d{ margin:.06em 0; line-height:1.75; }
.hf-ar .hf-numF-ask b.pp, .hf-ar .hf-numF-ask p, .hf-ar .hf-numF-st p{ font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-numF-st p{ font-size:13.5px; line-height:1.5; }
/* which written problem came when */
.hfb .hf-numF-ty{ display:grid; grid-template-columns:minmax(0,1fr) repeat(6, 26px); gap:1px 2px; align-items:center; }
.hfb .hf-numF-ty b.y{ font:800 13px/1.3 var(--body); text-align:center; color:var(--graphite); }
.hfb .hf-numF-ty .nm{ font:600 13.2px/1.2 var(--body); color:var(--ink); padding:3px 0; }
.hfb .hf-numF-ty i{ justify-self:center; width:13px; height:13px; border-radius:50%; border:1.5px solid var(--hf-grey2); } .hfb .hf-numF-ty i.y{ background:var(--hf-k); border-color:var(--hf-k); }
.hf-ar .hf-numF-ty .nm{ font-family:"IBM Plex Sans Arabic", var(--body); }
/* which method */
.hfb .hf-numF-dk{ display:grid; gap:9px; }
.hfb .hf-numF-dk .nfbig{ border:2px solid var(--hf-line); border-radius:9px; min-height:92px; display:grid; place-items:center; font-size:19px; background:var(--paper); box-shadow:4px 4px 0 var(--hf-grey2); color:var(--ink); }
.hfb .hf-numF-dk .ms{ display:grid; grid-template-columns:1fr 1fr; gap:5px; }
.hfb .hf-numF-dk .ms button{ font:600 13.5px/1.2 var(--body); min-height:36px; padding:4px 6px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-numF-dk .ms button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-numF-dk .ms button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-numF-dk .w{ margin:0; min-height:62px; font-size:14px; line-height:1.4; color:var(--ink); border-left:3px solid var(--hf-k); padding-left:9px; }
.hf-ar .hf-numF-dk .w{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; } .hf-ar .hf-numF-dk .w, .hf-ar .hf-numF-dk .ms button{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-numF-map .hf-numF-stop{ width:78px; }
/* fill in the steps */
.hfb .hf-numF-sv{ display:grid; gap:6px; }
.hfb .hf-numF-sv .nfgr{ display:grid; gap:2px; direction:ltr; }
.hfb .hf-numF-sv .nfrw{ display:grid; gap:3px; align-items:center; }
.hfb .hf-numF-sv .nfrw > span{ min-height:25px; display:flex; align-items:center; justify-content:center; text-align:center; font:600 13.2px/1.15 var(--body); color:var(--ink); background:var(--hf-grey); border-radius:4px; padding:0; min-width:0; }
.hfb .hf-numF-sv .nfrw > span.nfl{ font-weight:800; background:none; color:var(--hf-k); } .hfb .hf-numF-sv .nfrw.nfhd > span{ background:var(--hf-line); color:var(--paper); }
.hfb .hf-numF-sv .nfrw > span.nfok{ background:color-mix(in srgb, var(--ok) 13%, var(--paper)); }
.hfb .hf-numF-sv input{ width:100%; min-width:0; height:28px; box-sizing:border-box; text-align:center; font:700 13.5px/1 var(--body); border:1.6px solid var(--hf-line); border-radius:5px; background:var(--paper); color:var(--ink); padding:0 1px; direction:ltr; }
.hfb .hf-numF-sv input.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-numF-sv input.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-numF-sv .nfwk{ margin:0; min-height:42px; font:600 13.6px/1.42 var(--body); color:var(--ink); border-left:3px solid var(--hf-k); padding-left:9px; }
.hf-ar .hf-numF-sv .nfwk[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hf-ar .hf-numF-sv .nfrw > span.nfl.nfw{ font-family:"IBM Plex Sans Arabic", var(--body); direction:rtl; }
.hfb .hf-numF-sv .hf-numF-ask p{ font-size:14px; }
.hfb .hf-numF-wk{ margin:0; min-height:42px; font:600 13.5px/1.45 var(--body); color:var(--ink); border-left:3px solid var(--hf-k); padding-left:9px; direction:ltr; }
.hfb .hf-numF-mb{ display:grid; gap:7px; }
.hfb .hf-numF-mb > div{ display:grid; grid-template-columns:52px 1fr; gap:7px; align-items:center; }
.hfb .hf-numF-mb b.y{ font:800 13.5px/1.1 var(--body); color:var(--ink); }
`;
    document.head.appendChild(s);
  }

  /* ── the course: nine lectures in four groups ── */
  const GRP = [null, ['Errors', 'الأخطاء'], ['Systems', 'أنظمة المعادلات'], ['Roots', 'الجذور'], ['Tables, integrals, ODEs', 'جداول وتكامل و ODE']];
  const LEC = [
    { n: 1, g: 1, en: 'Rounding and errors', ar: 'التقريب والأخطاء', se: 'Rounding, errors', sa: 'التقريب والأخطاء', pp: ['all five papers with choices', 'الخمسة اللي فيهم اختياري'],
      d: ['Round to any number of decimals once, at the end, and write the error with and without its sign.', 'تقرّب لأي عدد أرقام مرة واحدة في الآخر، وتكتب الخطأ بإشارته ومن غيرها.'] },
    { n: 2, g: 2, en: 'Jacobi', ar: 'طريقة Jacobi', se: 'Jacobi', sa: 'طريقة Jacobi', pp: ['all six', 'الستة كلهم'],
      d: ['Do two or three Jacobi iterations from zero, with the old values only.', 'تعمل لفتين أو تلاتة Jacobi من الصفر، وبالقيم القديمة بس.'] },
    { n: 3, g: 2, en: 'Gauss-Seidel', ar: 'طريقة <bdi>Gauss-Seidel</bdi>', se: 'Gauss-Seidel', sa: 'طريقة <bdi>Gauss-Seidel</bdi>', pp: ['the five with choices', 'الخمسة اللي فيهم اختياري'],
      d: ['Do the same, but use every new value the moment you have it.', 'نفس الكلام، بس تستخدم كل قيمة جديدة أول ما تطلع.'] },
    { n: 4, g: 3, en: 'Newton-Raphson', ar: 'طريقة <bdi>Newton-Raphson</bdi>', se: 'Newton-Raphson', sa: 'طريقة <bdi>Newton-Raphson</bdi>', pp: ['all six', 'الستة كلهم'],
      d: ['Write f and its derivative, take the middle as the start, and fill the table.', 'تكتب الـ f ومشتقتها، وتبدأ من النص، وتملا الجدول.'] },
    { n: 5, g: 3, en: 'Bisection', ar: 'طريقة الـ bisection', se: 'Bisection', sa: 'التنصيف bisection', pp: ['2025/26 and 2022/23', '<bdi>2025/26</bdi> و <bdi>2022/23</bdi>'],
      d: ['Find the interval with a sign table, halve it, and keep the half where the sign changes.', 'تلاقي الفترة بجدول إشارات، وتنصّفها، وتسيب النص اللي الإشارة بتتغير فيه.'] },
    { n: 6, g: 3, en: 'Fixed point iteration', ar: 'الـ fixed point', se: 'Fixed point', sa: 'الـ fixed point', pp: ['none of the six', 'ولا واحد من الستة'],
      d: ['Write x = g(x), test the slope of g, and iterate.', 'تكتب <bdi dir="ltr">x = g(x)</bdi>، وتختبر ميل g، وتكرر.'] },
    { n: 7, g: 4, en: 'Newton interpolation', ar: 'استيفاء Newton', se: 'Newton differences', sa: 'فروق Newton', pp: ['all six', 'الستة كلهم'],
      d: ['Build the difference table and use the forward or the backward formula.', 'تعمل جدول الفروق، وتستخدم قانون الـ forward أو الـ backward.'] },
    { n: 8, g: 4, en: 'Lagrange interpolation', ar: 'استيفاء Lagrange', se: 'Lagrange', sa: 'استيفاء Lagrange', pp: ['all six', 'الستة كلهم'],
      d: ['Pass a polynomial through two, three or four points with any spacing.', 'تعدّي polynomial على نقطتين أو تلاتة أو أربعة، مهما كانت المسافات.'] },
    { n: 9, g: 4, en: 'Trapezoidal, Simpson, Runge-Kutta', ar: 'الـ trapezoidal و Simpson و <bdi>Runge-Kutta</bdi>', se: 'Integrals, RK', sa: 'التكامل والـ RK', pp: ['all six', 'الستة كلهم'],
      d: ['Integrate with both rules, find the error, and know the RK2 and RK4 formulas.', 'تكامل بالطريقتين، وتجيب الخطأ، وتحفظ قوانين RK2 و RK4.'] }
  ];
  const Num = ({ n }) => { const l = LEC[n - 1]; return html`<span className=${'hf-numF-n hf-numF-g' + l.g}>${n}</span>`; };
  // How ready am I? One row per lecture, kept with the book's state
  const LV = [['shaky', 'مهزوز'], ['OK', 'نص نص'], ['solid', 'تمام']];
  function Ready() {
    const ar = useAr(), [r, setR] = H.K.useSlot('ready', {});
    return html`<div className="hf-numF-rd hf-in" role="group" aria-label=${ar ? 'إنت جاهز قد إيه' : 'How ready am I'}>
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
  const POS = [[15, 0], [50, 0], [85, 0], [85, 1], [50, 1], [15, 1], [15, 2], [50, 2], [85, 2]];
  const ROWY = [16, 92, 168];
  function CourseMap() {
    const ar = useAr(), [pick, setPick] = H.K.useSlot('map', null), [cur, setCur] = useState(pick == null ? 0 : pick);
    const auto = pick == null && !calm();
    useEffect(() => { if (!auto) return; const id = setInterval(() => setCur(c => (c + 1) % 9), 2600); return () => clearInterval(id); }, [auto]);
    const X = x => ar ? 100 - x : x;
    const pts = [[15, 0], [85, 0], [85, 1], [15, 1], [15, 2], [85, 2]].map(([x, r]) => X(x) + ',' + ROWY[r]).join(' ');
    const l = LEC[cur];
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '8px' }}>
      <div className="hf-numF-map">
        <svg viewBox="0 0 100 226" preserveAspectRatio="none" aria-hidden="true"><polyline points=${pts} fill="none" stroke="var(--hf-line)" strokeWidth="3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" /></svg>
        ${LEC.map((s, i) => html`<button key=${s.n} className=${'hf-numF-stop' + (i === cur ? ' on' + (auto ? ' pulse' : '') : '')} style=${{ left: X(POS[i][0]) + '%', top: (ROWY[POS[i][1]] - 15) + 'px', width: '104px' }} aria-pressed=${String(i === cur)} onClick=${() => { setCur(i); setPick(i); }}><${Num} n=${s.n} /><span>${T(ar ? s.sa : s.se)}</span></button>`)}
      </div>
      <div className="hf-numF-card" key=${cur}>
        <p className="hd"><${Num} n=${l.n} /><span>${T(ar ? l.ar : l.en)}</span></p>
        <p className="lb">${tt(ar, 'After it you must be able to', 'بعدها لازم تعرف')}</p>
        <p className="tx">${T(l.d[ar ? 1 : 0])}</p>
        <p className="pp">${T(tt(ar, 'Finals that asked it: ' + l.pp[0], 'جت في فاينل: ' + l.pp[1]))}</p>
      </div>
    </div>`;
  }

  // The threads that tie the lectures together (the links are ours)
  const THR = [
    { k: [2, 3, 4, 5, 6], n: ['Guess, repeat, stop', 'خمّن، كرر، وقف'],
      t: [['<b>L2, L3</b>: start from zeros and repeat until the numbers stop moving.', '<b>L4, L6</b>: start from one ' + tex`x_0` + ' and repeat.', '<b>L5</b>: start from an interval and halve it. It is the only one that <b>can not</b> run away.'],
        ['في <bdi>L2</bdi> و <bdi>L3</bdi> بنبدأ بأصفار ونكرر لحد ما الأرقام تثبت.', 'في <bdi>L4</bdi> و <bdi>L6</bdi> بنبدأ بـ ' + tex`x_0` + ' واحدة ونكرر.', 'في <bdi>L5</bdi> بنبدأ بفترة وننصّفها، وهي الوحيدة اللي <b>مستحيل</b> تهرب.']] },
    { k: [2, 3, 6], n: ['Leave x alone', 'سيب x لوحدها'],
      t: [['<b>L2, L3</b>: solve equation 1 for ' + tex`x_1` + ', equation 2 for ' + tex`x_2` + '.', '<b>L6</b>: write ' + tex`f(x)=0` + ' as ' + tex`x=g(x)` + '.', 'Same idea: the right side takes the old value and gives the new one.'],
        ['في <bdi>L2</bdi> و <bdi>L3</bdi> بتطلّع ' + tex`x_1` + ' من المعادلة الأولى و ' + tex`x_2` + ' من التانية.', 'في <bdi>L6</bdi> بتكتب ' + tex`f(x)=0` + ' على شكل ' + tex`x=g(x)` + '.', 'نفس الفكرة: اليمين بياخد القديم ويطلّع الجديد.']] },
    { k: [7, 8, 9], n: ['Use a polynomial instead', 'حط polynomial مكانها'],
      t: [['<b>L7, L8</b>: a table has no formula, so pass a polynomial through its points.', '<b>L9</b>: trapezoidal is a <b>line</b> on each strip.', '<b>L9</b>: Simpson is a <b>parabola</b> on each two strips.'],
        ['في <bdi>L7</bdi> و <bdi>L8</bdi> الجدول مالوش قانون، فبنعدّي polynomial على نقطه.', 'في <bdi>L9</bdi> الـ trapezoidal <b>خط مستقيم</b> على كل شريحة.', 'في <bdi>L9</bdi> برضه Simpson <b>قطع مكافئ</b> على كل شريحتين.']] },
    { k: [1, 4, 5, 9], n: ['How wrong am I?', 'أنا غلطان قد إيه؟'],
      t: [['<b>L1</b>: ' + tex`\delta=|x-x_a|` + '.', '<b>L4</b>: true root unknown, so stop when two answers agree.', '<b>L5</b>: after n halvings the error is at most ' + tex`(b-a)/2^n` + '.', '<b>L9</b>: exact integral minus the rule.'],
        ['في <bdi>L1</bdi> القانون ' + tex`\delta=|x-x_a|` + '.', 'في <bdi>L4</bdi> الجذر مش معروف، فبنقف لما إجابتين يبقوا زي بعض.', 'في <bdi>L5</bdi> بعد n تنصيفة الخطأ بالكتير ' + tex`(b-a)/2^n` + '.', 'في <bdi>L9</bdi> التكامل الصح ناقص ناتج القاعدة.']] }
  ];
  function Threads() {
    const ar = useAr(), [k, setK] = H.K.useSlot('thr', 0), th = THR[k];
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '8px' }}>
      <div className="hf-numF-tabs" role="group" aria-label=${ar ? 'الخيوط' : 'Threads'} style=${{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>${THR.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x.n[ar ? 1 : 0]}</button>`)}</div>
      <div className="hf-numF-dots" aria-hidden="true">${LEC.map(l => html`<span key=${l.n} className=${'hf-numF-n hf-numF-g' + l.g + (th.k.includes(l.n) ? ' on' : '')}>${l.n}</span>`)}</div>
      <div className="hf-numF-chain" key=${k}>${th.t[ar ? 1 : 0].map((x, j) => html`<p key=${j} className="hf-in">${T(x)}</p>`)}</div>
    </div>`;
  }

  // Anatomy: the real papers' sections and marks
  const B1 = 'var(--numF-1)', B2 = 'var(--numF-3)', B3 = 'var(--numF-4)', B4 = 'var(--numF-2)';
  const PAPERS = [
    { n: '25/26', h: 2, tot: 60, s: [['Q1', 30, B1, ['15 choice questions, 2 marks each', 'اختياري: 15 سؤال، كل سؤال بدرجتين']], ['Q2', 15, B2, ['a) Newton forward, a value from a table; b) bisection, 3 steps', 'الجزء a: استيفاء Newton لقيمة من جدول. والجزء b: عن bisection، تلات خطوات']], ['Q3', 15, B3, ['One integral: trapezoidal and Simpson, n = 4', 'تكامل واحد: trapezoidal و Simpson بـ <bdi dir="ltr">n = 4</bdi>']]] },
    { n: '23/24', h: 2, tot: 60, s: [['Q1', 20, B1, ['20 choice questions', 'اختياري: 20 سؤال']], ['Q2', 20, B2, ['a) Newton: value and polynomial; b) Newton-Raphson, 3 decimals', 'الجزء a: استيفاء Newton، القيمة والـ polynomial. والجزء b: طريقة <bdi>Newton-Raphson</bdi> لتلات أرقام']], ['Q3', 20, B3, ['One integral with both rules, and the error', 'تكامل بالقاعدتين، والخطأ']]] },
    { n: '22/23a', h: 2, tot: 60, s: [['Q1', 15, B1, ['15 choice questions', 'اختياري: 15 سؤال']], ['Q2', 30, B2, ['a) Lagrange through 4 points; b) bisection, 2 decimals', 'الجزء a: استيفاء Lagrange بأربع نقط. والجزء b: عن bisection لرقمين']], ['Q3', 15, B3, ['One integral with both rules, and the errors', 'تكامل بالقاعدتين، والأخطاء']]] },
    { n: '22/23b', h: 2, tot: 60, s: [['Q1', 20, B2, ['Newton: two values and the polynomial', 'استيفاء Newton: قيمتين والـ polynomial']], ['Q2', 20, B3, ['a) Jacobi, 2 iterations; b) Lagrange, 2 points', 'الجزء a: عن Jacobi، لفتين. والجزء b: استيفاء Lagrange بنقطتين']], ['Q3', 20, B4, ['a) Newton-Raphson, 3 steps; b) the h of an integral. No choices in this paper', 'الجزء a: طريقة <bdi>Newton-Raphson</bdi>، تلات خطوات. والجزء b: قيمة h لتكامل. مفيش اختياري في الورقة دي']]] },
    { n: '21/22', h: 2, tot: 60, s: [['Q1', 20, B1, ['20 choice questions', 'اختياري: 20 سؤال']], ['Q2', 20, B2, ['a) Newton: the polynomial of a table; b) Newton-Raphson, 4 decimals', 'الجزء a: استيفاء Newton، الـ polynomial من جدول. والجزء b: طريقة <bdi>Newton-Raphson</bdi> لأربع أرقام']], ['Q3', 20, B3, ['One integral with both rules', 'تكامل بالقاعدتين']]] },
    { n: '20/21', h: 2, tot: 60, s: [['Q1', 20, B1, ['20 choice questions', 'اختياري: 20 سؤال']], ['Q2', 15, B2, ['Gauss-Seidel, 3 iterations; Newton: a polynomial', 'طريقة <bdi>Gauss-Seidel</bdi> تلات لفات، واستيفاء Newton']], ['Q3', 15, B3, ['Newton-Raphson, 4 decimals; one integral with both rules', 'طريقة <bdi>Newton-Raphson</bdi> لأربع أرقام، وتكامل بالقاعدتين']], ['Q4', 10, B4, ['Lagrange through 3 points', 'استيفاء Lagrange بتلات نقط']]] }
  ];
  function Paper() {
    const ar = useAr(), [k, setK] = H.K.useSlot('paper', 0), P = PAPERS[k];
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-numF-tabs" role="group" aria-label=${ar ? 'الامتحانات' : 'Papers'} style=${{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)' }}>${PAPERS.map((x, j) => html`<button key=${j} dir="ltr" aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x.n}</button>`)}</div>
      <p className="hf-numF-src">${T(tt(ar, P.h + (P.h > 1 ? ' hours · ' : ' hour · ') + P.tot + ' marks', (P.h > 1 ? 'ساعتين، و ' : 'ساعة، و ') + P.tot + ' درجة'))}</p>
      ${P.s[0][1] ? html`<div className="hf-numF-bar" dir="ltr" key=${'b' + k}>${P.s.map(x => html`<span key=${x[0]} className="hf-in" style=${{ width: (x[1] / P.tot * 100) + '%', background: x[2] }}>${x[0]} · ${x[1]}</span>`)}</div>` : null}
      <div className="hf-numF-qs" key=${'q' + k}>${P.s.map(x => html`<div key=${x[0]} className="hf-in"><b className="q" style=${{ color: x[2] }}>${x[0]}</b><p>${T(x[3][ar ? 1 : 0])}</p></div>`)}</div>
    </div>`;
  }

  // marks of the choices and of the essays in every final, read off the papers
  const MARKS = [['25/26', 30, 30], ['23/24', 20, 40], ['22/23a', 15, 45], ['22/23b', 0, 60], ['21/22', 20, 40], ['20/21', 20, 40]];
  function Marks() {
    return html`<div className="hf-numF-mb hf-in">${MARKS.map(m => html`<div key=${m[0]} dir="ltr"><b className="y">${m[0]}</b><div className="hf-numF-bar">${[B1, B2].map((c, j) => m[j + 1] ? html`<span key=${j} style=${{ width: m[j + 1] / 60 * 100 + '%', background: c }}>${m[j + 1]}</span>` : null)}</div></div>`)}</div>`;
  }

  // the hot list, counted by a script from the six finals: [topic, Arabic, lecture, two newest, four older, in how many finals]
  const HOT = [
    ['Absolute error', 'الخطأ المطلق', 'L1', 4, 6, 5],
    ['Gauss-Seidel steps', 'لفات <bdi>Gauss-Seidel</bdi>', 'L3', 4, 4, 5],
    ['Jacobi steps', 'لفات Jacobi', 'L2', 3, 4, 5],
    ['The formula of p', 'قانون p', 'L7', 2, 4, 4],
    ['Newton table (essay)', 'جدول Newton مقالي', 'L7', 2, 3, 5],
    ['Both rules (essay)', 'تكامل بالقاعدتين (مقالي)', 'L9', 2, 3, 5],
    ['Newton-Raphson formula', 'قانون <bdi>Newton-Raphson</bdi>', 'L4', 2, 3, 5],
    ['Linear Lagrange formula', 'قانون Lagrange الخطي', 'L8', 2, 3, 5],
    ['Line on (2,4), (5,1)', 'خط <bdi dir="ltr">(2,4), (5,1)</bdi>', 'L8', 2, 3, 5],
    ['Symbols Δ and ∇', 'رموز Δ و ∇', 'L7', 2, 3, 3],
    ['Runge-Kutta formulas', 'قوانين <bdi>Runge-Kutta</bdi>', 'L9', 1, 4, 3],
    ['Value from a table', 'قيمة من جدول', 'L7', 1, 4, 4],
    ['Jacobi, GS: the ideas', 'فكرة Jacobi و GS', 'L2', 4, 0, 1],
    ['Newton-Raphson (essay)', 'مقالي <bdi>Newton-Raphson</bdi>', 'L4', 1, 3, 4],
    ['Newton-Raphson steps', 'خطوات <bdi>Newton-Raphson</bdi>', 'L4', 1, 3, 4],
    ['h of an integral', 'قيمة h في التكامل', 'L9', 1, 3, 4],
    ['Round to 4 decimals', 'تقريب لأربع أرقام', 'L1', 1, 3, 4],
    ['Forward formula', 'قانون الـ forward', 'L7', 1, 3, 4],
    ['h of a table', 'قيمة h في الجدول', 'L7', 2, 1, 3],
    ['Lagrange, 3 or 4 points', 'استيفاء Lagrange، تلات أو أربع نقط', 'L8', 1, 2, 3],
    ['Backward formula', 'قانون الـ backward', 'L7', 1, 2, 3],
    ['Bisection (essay)', 'مقالي bisection', 'L5', 1, 1, 2],
    ['Trapezoidal, a choice', 'اختياري trapezoidal', 'L9', 0, 2, 2],
    ['Jacobi (essay)', 'مقالي Jacobi', 'L2', 0, 1, 1],
    ['Gauss-Seidel (essay)', 'مقالي <bdi>Gauss-Seidel</bdi>', 'L3', 0, 1, 1],
    ['Simpson’s formula', 'قانون Simpson', 'L9', 0, 1, 1],
    ['Choosing the start value', 'اختيار قيمة البداية', 'L4', 0, 1, 1]
  ];
  function Hot({ from, to }) {
    const ar = useAr();
    return html`<div className="hf-numF-hot hf-in">${HOT.slice(from, to).map((h, i) => html`<div key=${i}><span className="r">${from + i + 1}</span><span className="nm">${T(h[ar ? 1 : 0])}</span>
      <span className="bx" dir="ltr"><span className="tr">${[3, 4].map(j => h[j] ? html`<i key=${j} style=${{ width: h[j] * 5.8 + 'px', background: j === 3 ? B1 : B3, animationDelay: calm() ? '0s' : i * 0.05 + 's' }}></i>` : null)}</span><span className="v">${h[3] + h[4]}</span><span className="m">${h[5]}/6</span></span></div>`)}</div>`;
  }

  // which essay came in which paper, read off the papers
  const YR = ['20', '21', '22a', '22b', '23', '25'];
  const TYP = [
    ['Newton from a table', 'استيفاء Newton من جدول', '110111'], ['Trapezoidal and Simpson', 'الـ trapezoidal و Simpson', '111011'], ['Newton-Raphson', 'طريقة <bdi>Newton-Raphson</bdi>', '110110'],
    ['Lagrange', 'استيفاء Lagrange', '101100'], ['Bisection', 'التنصيف bisection', '001001'], ['Gauss-Seidel', 'طريقة <bdi>Gauss-Seidel</bdi>', '100000'], ['Jacobi', 'طريقة Jacobi', '000100'], ['h of an integral', 'قيمة h في تكامل', '000100'],
    ['Runge-Kutta', 'قوانين <bdi>Runge-Kutta</bdi>', '000000'], ['Fixed point', 'الـ fixed point', '000000']
  ];
  function Types() {
    const ar = useAr();
    return html`<div className="hf-numF-ty hf-in" dir=${ar ? 'rtl' : 'ltr'}><b></b>${YR.map(y => html`<b key=${y} className="y">${y}</b>`)}
      ${TYP.map((r, i) => html`<${React.Fragment} key=${i}><span className="nm">${T(r[ar ? 1 : 0])}</span>${[...r[2]].map((c, j) => html`<i key=${j} className=${c === '1' ? 'y' : ''}></i>`)}</${React.Fragment}>`)}</div>`;
  }

  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const noref = s => String(s).replace(/\s*\(L\d[^()]*\)\s*$/, '');
  const shortSrc = s => strip(s).replace(/^Exam /, '').replace(/, Exam /g, ', ').replace(/ Version (\d)/g, " v$1");
  const Ex = ({ t, k, children }) => html`<div className=${'hf-numF-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${[].concat(children).filter(Boolean).map((x, i) => html`<p key=${i}>${typeof x === 'string' ? T(x) : x}</p>`)}</div>`;
  const TB = ({ cols, rows, head }) => html`<div className="hf-numF-tb hf-in" style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
  const Kn = ({ items }) => html`<div className="hf-numF-kn hf-in">${items.map((x, i) => html`<p key=${i}>${T(x)}</p>`)}</div>`;
  // several short questions of the doctors on one page: every one is answered on its own, and the reason of the last tap is shown below
  function Rapid({ id, qs, cols }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null);
    const why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    return html`<div className="hf-numF-rp hf-in">${qs.map(([q], i) => html`<div key=${i} className=${q.o.length === 2 ? 'tf' : ''}><p className="q">${T((i + 1) + '. ' + q.q)} <small>${shortSrc(q.src)}</small></p>
        <div className="os" style=${{ gridTemplateColumns: `repeat(${q.o.length === 2 ? 2 : cols[i]}, minmax(0,1fr))` }}>${q.o.map((o, j) => html`<button key=${j} className=${p[i] == null ? '' : j === q.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((ar ? 'سؤال ' : 'Question ') + (last + 1) + ': ' + noref(why)) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }

  /* ── the problems: tabs on top (recipe, exam problems, a variant of ours), the solution opens one step at a time ── */
  // a tab: { n: label, from: where it came from, q: the question, s: [[label, formula, ...], ...] } or a recipe { n, r: [...] }
  function Prob({ id, tabs }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id, 0), [o, setO] = H.K.useSlot(id + ':o', {});
    const t = tabs[k], n = o[k] || 0, open = v => setO(Object.assign({}, o, { [k]: v }));
    return html`<div className="hf-numF-pb hf-in">
      <div className="hf-numF-tabs" role="group" aria-label=${ar ? 'المسائل' : 'Problems'}>${tabs.map((x, j) => html`<button key=${j} className=${x.s && (o[j] || 0) >= x.s.length ? 'dn' : ''} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${T(x.n)}</button>`)}</div>
      ${t.r ? html`<div className="hf-numF-meth" key=${'r' + k}><ol>${t.r.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol></div>`
        : html`<div className="hf-numF-ask" key=${'a' + k}><b className="pp">${T(t.from)}</b><p dir=${t.ours && ar ? 'rtl' : 'ltr'}>${T(t.q)}</p></div>
      ${n ? html`<div className="hf-numF-st" key=${'s' + k}>${t.s.slice(0, n).map((x, i) => html`<div key=${i} className="hf-in"><span className="n">${i + 1}</span><div>${x[0] ? html`<p>${T(x[0])}</p>` : null}${x.slice(1).map((f, j) => html`<div key=${j} className="f" dir="ltr" dangerouslySetInnerHTML=${{ __html: f }}></div>`)}</div></div>`)}</div>` : null}
      ${n < t.s.length ? html`<div className="hf-row"><button className="hf-btn solid" onClick=${() => open(n + 1)}>${n ? (ar ? 'اعرض الخطوة اللي بعدها' : 'Show the next step') : (ar ? 'اعرض أول خطوة' : 'Show the first step')}</button><button className="hf-btn" onClick=${() => open(t.s.length)}>${ar ? 'اعرض الحل كله' : 'Show all of it'}</button></div>` : null}`}
    </div>`;
  }

  // Which method? One question at a time
  const MET = [['Jacobi, Gauss-Seidel', 'الـ Jacobi أو <bdi>Gauss-Seidel</bdi>'], ['Newton-Raphson', 'طريقة <bdi>Newton-Raphson</bdi>'], ['Bisection', 'التنصيف bisection'], ['Newton forward', 'الـ Newton forward'], ['Newton backward', 'الـ Newton backward'], ['Lagrange', 'استيفاء Lagrange'], ['Trapezoidal, Simpson', 'الـ trapezoidal و Simpson'], ['Runge-Kutta', 'طريقة <bdi>Runge-Kutta</bdi>']];
  function Deck({ id, cards }) {
    const ar = useAr(), [i, setI] = H.K.useSlot(id + ':i', 0), [p, setP] = H.K.useSlot(id, {});
    const c = cards[i], x = p[i], right = cards.filter((q, j) => p[j] === q[1]).length;
    return html`<div className="hf-numF-dk hf-in">
      <p className="hf-numF-src">${T(tt(ar, 'Question ' + (i + 1) + ' of ' + cards.length + (c[4] ? ' · ' + c[4] : ''), 'سؤال ' + (i + 1) + ' من ' + cards.length + (c[4] ? '، <bdi dir="ltr">' + c[4] + '</bdi>' : '')))}</p>
      <div className="nfbig" dir="ltr" key=${i} dangerouslySetInnerHTML=${{ __html: c[0] }}></div>
      <div className="ms">${MET.map((m, j) => html`<button key=${j} className=${x == null ? '' : j === c[1] ? 'ok' : j === x ? 'no' : ''} aria-pressed=${String(x === j)} onClick=${() => { if (x == null) setP(Object.assign({}, p, { [i]: j })); }}>${T(m[ar ? 1 : 0])}</button>`)}</div>
      <p className="w">${T(x == null ? tt(ar, 'Say the method before you tap.', 'قول الطريقة قبل ما تدوس.') : c[ar ? 3 : 2])}</p>
      <div className="hf-row"><button className="hf-btn" disabled=${!i} onClick=${() => setI(i - 1)}>${ar ? 'اللي قبلها' : 'Back'}</button><button className="hf-btn solid" disabled=${i === cards.length - 1} onClick=${() => setI(i + 1)}>${ar ? 'اللي بعدها' : 'Next'}</button><span className="hf-score"><bdi>${right} / ${cards.length}</bdi></span></div>
    </div>`;
  }


  /* ── fill in the steps: every answer is computed from the question's own numbers ── */
  const minus = s => String(s).replace(/-/g, '−');
  const nm = (v, d) => { const f = (v + Math.sign(v) * 1e-10).toFixed(d); return minus(+f === 0 ? '0' : Math.abs(v - f) < 1e-9 ? String(+f) : f); };
  const value = s => { const m = String(s).replace(/−/g, '-').replace(/[\s,]/g, '').match(/^([-+]?(?:\d+\.?\d*|\.\d+))(?:\/(\d+(?:\.\d+)?))?$/); return m ? +m[1] / (m[2] ? +m[2] : 1) : NaN; };
  // N(value, digits shown, how far an answer may be)
  const N = (v, d, tol) => ({ v, d, tol: tol == null ? 1.01 * Math.pow(10, -d) : tol });
  const good = (s, c) => Math.abs(value(s) - c.v) <= c.tol + 1e-12;
  // a tab is a recipe { n, r } or a task { n, from, q, lw: width of the labels, rows: [{ l, c: [text or N(...)], ask: [en, ar], h: how, in plain numbers }], end: [en, ar] }
  // a row of plain text is given; a row with boxes opens when the one before it is right (or shown)
  const boxed = r => r.c.some(c => typeof c === 'object');
  function Solve({ id, tabs }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id, 0), [o, setO] = H.K.useSlot(id + ':o', {}), [v, setV] = H.K.useSlot(id + ':v', {}), [st, setSt] = H.K.useSlot(id + ':s', {});
    const t = tabs[k], done = o[k] || 0, w = v[k] || {}, s = st[k] || '';
    const put = (obj, setter, x) => setter(Object.assign({}, obj, { [k]: x }));
    const go = n => { put(o, setO, n); put(v, setV, {}); put(st, setSt, ''); };
    let seen = 0, cur = null; const rows = [];
    for (const r of t.rows || []) { if (!boxed(r)) rows.push([r, 0]); else if (seen < done) { rows.push([r, 1]); seen++; } else { cur = r; rows.push([r, 2]); break; } }
    const check = () => cur.c.every((c, i) => typeof c !== 'object' || good(w[i] || '', c)) ? go(done + 1) : put(st, setSt, 'no');
    return html`<div className="hf-numF-sv hf-in">
      ${tabs.length > 1 ? html`<div className="hf-numF-tabs" role="group" aria-label=${ar ? 'المسائل' : 'Problems'}>${tabs.map((x, j) => html`<button key=${j} className=${x.rows && (o[j] || 0) >= x.rows.filter(boxed).length ? 'nfdn' : ''} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${T(x.n)}</button>`)}</div>` : null}
      ${t.r ? html`<div className="hf-numF-meth" key=${'r' + k}><ol>${t.r.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol></div>` : html`<div className="hf-numF-ask" key=${'a' + k}><b className="pp">${T(t.from)}</b>${t.q ? html`<p dir=${/[\u0600-\u06ff]/.test(t.q) ? 'rtl' : 'ltr'}>${T(t.q)}</p>` : null}</div>
      <div className="nfgr" key=${'g' + k}>${rows.map(([r, m], i) => html`<div key=${i} className=${'nfrw' + (r.hd ? ' nfhd' : '')} style=${{ gridTemplateColumns: (t.lw || 22) + 'px repeat(' + r.c.length + ', minmax(0,1fr))' }}><span className=${'nfl' + (t.lw > 60 ? ' nfw' : '')}>${T(Array.isArray(r.l) ? r.l[ar ? 1 : 0] : r.l)}</span>
        ${r.c.map((c, j) => typeof c !== 'object' ? html`<span key=${j}>${T(c)}</span>` : m === 1 ? html`<span key=${j} className="nfok">${nm(c.v, c.d)}</span>`
          : html`<input key=${j} value=${w[j] || ''} aria-label=${strip(Array.isArray(r.l) ? r.l[0] : r.l) + ' ' + (j + 1)} className=${s === 'no' ? (good(w[j] || '', c) ? 'ok' : 'no') : ''} spellCheck="false" autoComplete="off" onInput=${e => { put(v, setV, Object.assign({}, w, { [j]: e.target.value })); if (s === 'no') put(st, setSt, 'hint'); }} onChange=${() => {}} onKeyDown=${e => { if (e.key === 'Enter') check(); }} />`)}</div>`)}</div>
      ${cur ? html`<p className="nfwk" key=${'w' + done + (s ? 'h' : '')} dir=${s ? 'ltr' : ar ? 'rtl' : 'ltr'}>${T(s ? cur.h : cur.ask[ar ? 1 : 0])}</p>
      <div className="hf-row"><button className="hf-btn solid" onClick=${check}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" disabled=${!!s} onClick=${() => put(st, setSt, 'hint')}>${ar ? 'لمّحلي' : 'Hint'}</button><button className="hf-btn" onClick=${() => go(done + 1)}>${ar ? 'اعرض السطر' : 'Show the row'}</button></div>`
        : html`<p className="nfwk hf-in" key="end" dir=${ar ? 'rtl' : 'ltr'}>${T(t.end[ar ? 1 : 0])}</p><div className="hf-row"><button className="hf-btn" onClick=${() => go(0)}>${ar ? 'من الأول' : 'Again from the start'}</button></div>`}`}
    </div>`;
  }

  /* the methods: each one returns the rows of its table */
  const SB = '₀₁₂₃₄₅₆₇₈₉', sb = n => String(n).split('').map(c => SB[+c]).join('');
  const ltr = s => '<bdi dir="ltr">' + s + '</bdi>';
  const pr = s => /^−/.test(s) ? '(' + s + ')' : s;
  const row = (l, c, ask, h, hd) => ({ l, c, ask, h, hd });
  // a linear system by Jacobi or Gauss-Seidel, from zeros. dg: decimals shown
  function sysRows(A, b, gs, iters, dg) {
    let x = b.map(() => 0); const n = b.length, rows = [row('k', b.map((_, i) => 'x' + sb(i + 1)), null, '', true), row('0', b.map(() => '0'))];
    for (let k = 1; k <= iters; k++) {
      const old = x.slice(), y = x.slice(), hs = [];
      for (let i = 0; i < n; i++) {
        const src = gs ? y : old; let s = b[i], h = minus(b[i]);
        for (let j = 0; j < n; j++) if (j !== i && A[i][j]) { const a = -A[i][j]; s += a * src[j]; h += (a < 0 ? ' − ' : ' + ') + (Math.abs(a) === 1 ? '' : Math.abs(a) + ' × ') + pr(nm(src[j], dg)); }
        y[i] = s / A[i][i]; hs.push('x' + sb(i + 1) + ' = (' + h + ') / ' + pr(minus(A[i][i])));
      }
      x = y;
      rows.push(row(String(k), y.map(v => N(v, dg, 1.2 * Math.pow(10, -Math.min(dg, 4)))), k === 1
        ? (gs ? ['First row. Put 0 for what you do not have yet, but use each new value at once.', 'أول سطر: حط 0 للي لسه ماجاش، بس كل قيمة جديدة استخدمها في وقتها.'] : ['First row: every unknown on the right side is 0.', 'أول سطر: كل المجاهيل اللي على اليمين بصفر.'])
        : (gs ? ['Row ' + k + '. The newest value of every unknown.', 'سطر ' + k + ': خد أحدث قيمة لكل مجهول.'] : ['Row ' + k + '. Only values of the row above.', 'سطر ' + k + ': خد قيم السطر اللي فوق بس.']), hs.join('<br>')));
    }
    return rows;
  }
  function nrRows(f, g, x0, iters, sh) {
    let x = x0; const rows = [row('n', ['xₙ', 'f(xₙ)', 'f ′(xₙ)', 'xₙ₊₁'], null, '', true)];
    for (let i = 0; i < iters; i++) {
      const a = f(x), d = g(x), y = x - a / d;
      rows.push(row(String(i), [nm(x, 6), N(a, 6, 6e-3), N(d, 6, 6e-3), N(y, 6, 1.2e-4)], i ? ['Same line again, from the new x.', 'نفس السطر تاني، من الـ x الجديدة.'] : ['Put ' + ltr('x₀') + ' in f, then in f ′, then subtract the fraction.', 'عوّض بـ ' + ltr('x₀') + ' في f، وبعدها في المشتقة، وبعدها اطرح الكسر.'],
        'f = ' + sh[0](pr(nm(x, 6))) + '<br>f ′ = ' + sh[1](pr(nm(x, 6))) + '<br>x' + sb(i + 1) + ' = x' + sb(i) + ' − f / f ′')); x = y;
    }
    return rows;
  }
  function biRows(f, a, b, iters, sh) {
    const rows = [row('n', ['a', 'b', 'p', 'f(p)'], null, '', true)], sa = Math.sign(f(a));
    for (let i = 1; i <= iters; i++) {
      const p = (a + b) / 2, y = f(p);
      rows.push(row(String(i), [N(a, 8, 6e-4), N(b, 8, 6e-4), N(p, 8, 6e-4), N(y, 4, 1.1e-3)], i === 1 ? ['The interval, its middle p, and f there.', 'الفترة، ونصها p، وقيمة f عنده.'] : ['Keep the half where the sign changes, then its middle.', 'سيب النص اللي الإشارة بتتغير فيه، وبعدها هات نصه.'],
        'f(a) is ' + (sa < 0 ? 'negative' : 'positive') + ', f(b) is ' + (sa < 0 ? 'positive' : 'negative') + '<br>p = (' + nm(a, 8) + ' + ' + nm(b, 8) + ') / 2<br>f(p) = ' + sh(pr(nm(p, 8)))));
      if (Math.sign(y) === sa) a = p; else b = p;
    }
    return rows;
  }
  // the difference table lying on its side: every row holds the differences of the row above
  const diffs = y => { const D = [y]; while (D[D.length - 1].length > 1) { const p = D[D.length - 1]; D.push(p.slice(1).map((v, i) => +(v - p[i]).toFixed(9))); } return D; };
  const PW2 = '⁰¹²³⁴⁵⁶';
  function dfRows(x, y, d) {
    const D = diffs(y), rows = [row('x', x.map(v => nm(v, 3)), null, '', true), row('y', y.map(v => nm(v, d)))];
    for (let k = 1; k < D.length; k++) rows.push(row('Δ' + (k > 1 ? PW2[k] : ''), D[k].map(v => N(v, d, 1e-6)), k > 1 ? ['Subtract inside the row above: right minus left.', 'اطرح جوه السطر اللي فوق: اليمين ناقص الشمال.'] : ['Each y minus the y before it.', 'كل y ناقص اللي قبلها.'],
      D[k].map((v, i) => nm(D[k - 1][i + 1], d) + ' − ' + pr(nm(D[k - 1][i], d))).join(', &nbsp;')));
    return rows;
  }
  // the terms of Newton's formula at x: back = from the last row
  function tmRows(x, y, at, back, d) {
    const D = diffs(y), h = x[1] - x[0], x0 = back ? x[x.length - 1] : x[0], p = +((at - x0) / h).toFixed(9), S = back ? '∇' : 'Δ', s = back ? 1 : -1;
    const rows = [row('p', [N(p, 4)], ['Start from ' + (back ? 'the last x' : 'the first x') + ' and divide by the step.', (back ? 'ابدأ من آخر x' : 'ابدأ من أول x') + ' واقسم على الخطوة.'], 'p = (' + nm(at, 3) + ' − ' + nm(x0, 3) + ') / ' + nm(h, 3)), row('', ['factor', 'difference', 'term'], null, '', true)];
    const y0 = back ? y[y.length - 1] : y[0]; rows.push(row('0', ['1', nm(y0, d), nm(y0, d)])); let c = 1, sum = y0, list = nm(y0, d), hc = '';
    for (let k = 1; k < D.length; k++) {
      c = c * (p + s * (k - 1)) / k; const v = back ? D[k][D[k].length - 1] : D[k][0], t = c * v, sy = S + (k > 1 ? PW2[k] : ''); sum += t; hc += (k > 1 ? ' × ' : '') + (k === 1 ? pr(nm(p, 4)) : '(' + nm(p, 4) + (s < 0 ? ' − ' : ' + ') + (k - 1) + ')');
      if (Math.abs(v) < 1e-9) { rows.push(row(String(k), [nm(c, 5), '0', '0'])); continue; }
      rows.push(row(String(k), [N(c, 5, 6e-4), N(v, d), N(t, 5, 6e-3)], ['Factor ' + k + ', then ' + sy + ', then multiply.', 'المعامل رقم ' + k + '، وبعده ' + ltr(sy) + '، وبعده اضربهم.'], 'factor = ' + hc + (k > 1 ? ' / ' + k + '!' : '') + '<br>' + (back ? 'the last ' : 'the first ') + sy + ' of the table'));
      list += (t < 0 ? ' − ' : ' + ') + nm(Math.abs(t), 5);
    }
    rows.push(row('Σ', [N(sum, 5, 6e-3)], ['Add the last column.', 'اجمع آخر عمود.'], list));
    return rows;
  }
  function lgRows(X, Y, at, d) {
    const rows = [row('i', ['top', 'bottom', 'Lᵢ', 'yᵢ', 'Lᵢ yᵢ'], null, '', true)], parts = []; let sum = 0;
    X.forEach((xi, i) => { let a = 1, b = 1; const ha = [], hb = []; X.forEach((xj, j) => { if (j === i) return; a *= at - xj; b *= xi - xj; ha.push('(' + nm(at, 3) + ' − ' + nm(xj, 3) + ')'); hb.push('(' + nm(xi, 3) + ' − ' + nm(xj, 3) + ')'); });
      const L = a / b, t = L * Y[i][0]; sum += t; parts.push(nm(t, d));
      rows.push(row(String(i), [N(a, 4), N(b, 4), N(L, 5, 6e-4), Y[i][1], N(t, d, 6e-4)], ['Leave out ' + ltr('x' + sb(i)) + '. Top: x minus the others. Bottom: ' + ltr('x' + sb(i)) + ' minus the others.', 'سيب ' + ltr('x' + sb(i)) + ' بره. البسط: x ناقص الباقيين. والمقام: ' + ltr('x' + sb(i)) + ' ناقص الباقيين.'], 'top = ' + ha.join('') + '<br>bottom = ' + hb.join(''))); });
    rows.push(row('Σ', [N(sum, d, 6e-4)], ['Add the last column. The L column must add to 1.', 'اجمع آخر عمود. وعمود الـ L لازم مجموعه 1.'], parts.join(' + ').replace(/\+ −/g, '− ')));
    return rows;
  }
  function itRows(f, a, b, n, exact, dy, sh) {
    const h = (b - a) / n, xs = Array.from({ length: n + 1 }, (_, i) => +(a + i * h).toFixed(9)), y = xs.map(f), z = v => nm(v, dy), add = l => l.reduce((s, v) => s + v, 0);
    const mid = y.slice(1, -1), odd = y.filter((_, i) => i % 2), ev = y.filter((_, i) => i % 2 === 0 && i && i < n);
    const T1 = h / 2 * (y[0] + y[n] + 2 * add(mid)), S1 = h / 3 * (y[0] + y[n] + 4 * add(odd) + 2 * add(ev));
    const br = l => l.length > 1 ? '(' + l.map(z).join(' + ') + ')' : ' × ' + z(l[0]);
    return [
      row('h', [N(h, 4, 1e-6)], ['The width divided by the number of strips.', 'طول الفترة على عدد الشرايح.'], 'h = (' + nm(b, 3) + ' − ' + nm(a, 3) + ') / ' + n),
      row('x', xs.map(v => N(v, 4)), ['From a, add h each time: ' + (n + 1) + ' points.', 'من a زوّد h كل مرة: عندك ' + (n + 1) + ' نقط.'], xs.map(v => nm(v, 4)).join(', &nbsp;')),
      row('y', y.map(v => N(v, dy, 1.1e-4)), ['Put every x in f.', 'عوّض بكل x في f.'], sh),
      row('T', [N(T1, 6, 1.5e-4)], ['Trapezoidal: ends once, middles twice, times h/2.', 'الـ trapezoidal: الأطراف مرة والنص مرتين، والكل في ' + ltr('h/2') + '.'], 'T = ' + nm(h, 4) + '/2 × [' + z(y[0]) + ' + ' + z(y[n]) + ' + 2' + br(mid) + ']'),
      row('S', [N(S1, 6, 1.5e-4)], ['Simpson: 1, 4, 2, 4, 1, times h/3.', 'الـ Simpson: المعاملات ' + ltr('1, 4, 2, 4, 1') + ' في ' + ltr('h/3') + '.'], 'S = ' + nm(h, 4) + '/3 × [' + z(y[0]) + ' + ' + z(y[n]) + ' + 4' + br(odd) + ' + 2' + br(ev) + ']'),
      row('I', [N(exact.v, 6, 1.5e-4)], ['The exact integral, on paper.', 'التكامل الصح بإيدك.'], exact.h),
      row('δ', [N(Math.abs(exact.v - T1), 6, 1.5e-4), N(Math.abs(exact.v - S1), 6, 1.5e-4)], ['Error of T, then error of S: exact minus rule, no sign.', 'خطأ T وبعده خطأ S: الصح ناقص القاعدة من غير إشارة.'], '|' + nm(exact.v, 6) + ' − ' + nm(T1, 6) + '|, &nbsp;|' + nm(exact.v, 6) + ' − ' + nm(S1, 6) + '|')
    ];
  }
  function rkRows(f, x, y, h, order, steps, d, sh) {
    const rows = [];
    for (let s = 0; s < steps; s++) {
      const at = (l, X, Y) => { const v = h * f(X, Y); rows.push(row(l, [N(v, d, 6e-5)], [l + ': h times f at the point the formula names.', 'قيمة ' + ltr(l) + ': الـ h في f عند النقطة اللي في القانون.'], l + ' = ' + h + ' × f(' + nm(X, 3) + ', ' + nm(Y, d) + ')<br>= ' + h + ' × (' + sh(nm(X, 3), nm(Y, d)) + ')')); return v; };
      let y1, hy;
      if (order === 2) { const a = at('k₁', x, y), b = at('k₂', x + h, y + a); y1 = y + (a + b) / 2; hy = nm(y, d) + ' + (' + nm(a, d) + ' + ' + nm(b, d) + ') / 2'; }
      else { const a = at('k₁', x, y), b = at('k₂', x + h / 2, y + a / 2), c = at('k₃', x + h / 2, y + b / 2), e = at('k₄', x + h, y + c); y1 = y + (a + 2 * b + 2 * c + e) / 6; hy = nm(y, d) + ' + (' + nm(a, d) + ' + 2 × ' + nm(b, d) + ' + 2 × ' + nm(c, d) + ' + ' + nm(e, d) + ') / 6'; }
      x = +(x + h).toFixed(9); y = y1;
      rows.push(row('y' + sb(s + 1), [N(y1, d, 6e-5)], ['Now ' + ltr('y' + sb(s + 1)) + ', the value at x = ' + nm(x, 3) + '.', 'دلوقتي ' + ltr('y' + sb(s + 1)) + ' عند ' + ltr('x = ' + nm(x, 3)) + '.'], 'y' + sb(s + 1) + ' = ' + hy));
    }
    return rows;
  }

  const NRn = '<bdi>Newton-Raphson</bdi>', GSn = '<bdi>Gauss-Seidel</bdi>', RKn = '<bdi>Runge-Kutta</bdi>';
  H.chapters.num.final = {
    title: 'Six Methods, Sixty Marks', kicker: 'Final revision', run: 'final revision',
    ar: { title: 'ست طرق بستين درجة', kicker: 'المراجعة النهائية', run: 'المراجعة النهائية' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Box, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, Grow, Gap, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      // the doctors' questions of any lecture; the pattern sees the text without spaces and tags, then | and the source
      const norm = s => strip(s).replace(/[\s\u2061]+/g, '');
      const AQ = n => ((window.AR && window.AR.num && window.AR.num.lectures && window.AR.num.lectures[n]) || {}).quiz || [];
      const get = (n, re) => { const l = kit.course.lectures.find(l => l.n === n), i = l.quiz.findIndex(x => x.src && re.test(norm(x.q) + '|' + norm(x.src))), q = l.quiz[i], a = AQ(n)[i]; return q ? [Object.assign({}, q, { o: q.o.map(o => [o[0], noref(o[1])]) }), a && a.map(noref)] : null; };
      const wide = q => { const m = Math.max(...q.o.map(o => norm(o[0]).length)); return m <= 6 ? 4 : m <= 14 ? 2 : 1; };
      const rq = (id, ...res) => { const qs = res.map(([n, re]) => get(n, re)).filter(Boolean); return html`<${Box} kind="exam"><${Rapid} id=${id} qs=${qs} cols=${qs.map(g => wide(g[0]))} /></${Box}>`; };
      const page = (el, sec) => ({ el, sec });
      const b = s => '<bdi dir="ltr">' + s + '</bdi>';
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const p = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const h1 = (en, ar) => html`<${H1}>${X(en, ar)}</${H1}>`, h2 = (en, ar) => html`<${H2}>${X(en, ar)}</${H2}>`;
      const hand = (en, ar, red) => html`<${Hand} red=${red}>${X(en, ar)}</${Hand}>`;
      const talk = (who, en, ar, flip) => html`<${Talk} who=${who} flip=${flip}>${X(en, ar)}</${Talk}>`;
      const watch = (en, ar) => html`<${Box} kind="watch">${S(en, ar)}</${Box}>`;
      const box = (kind, el) => html`<${Box} kind=${kind}>${el}</${Box}>`;
      const ex = (h, lines, k) => html`<${Ex} t=${h} k=${k}>${lines}</${Ex}>`;
      const kn = (en, ar) => html`<${Kn} items=${A ? ar : en} />`;
      const sec = n => t('L' + n + ' · ' + LEC[n - 1].en, 'محاضرة ' + n + ' · ' + strip(LEC[n - 1].ar));
      const know = n => html`<${H2}>${t('L' + n + ': you must know', 'محاضرة ' + n + ': لازم تعرف')}</${H2}>`;
      const meth = (en, ar) => html`<div className="hf-numF-meth hf-in"><h5>${t('Recipe', 'الوصفة')}</h5><ol>${(A ? ar : en).map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol></div>`;
      const steps = (en, ar) => html`<div className="hf-numF-steps hf-in">${(A ? ar : en).map((x, i) => html`<p key=${i} style=${{ paddingBottom: '5px', borderBottom: '1px dotted var(--faint)' }}><b>${i + 1}</b><span>${T(x)}</span></p>`)}</div>`;
      // tabs. F: a real paper. G: a lecture or book example. V: a variant of ours
      const TAIL = { ', choice': '، اختياري', ', and Lecture 1': '، ومحاضرة 1', ', and 4 papers as a choice': '، واختياري في 4 ورقات' };
      const arTail = s => !s ? '' : TAIL[s] || '، وكمان ' + b(s.replace(/^[,;] ?(also )?/, ''));
      const from = (y, w) => t('Final ' + y + ' · ' + w, 'فاينل ' + b(y + ' · ' + w.split(/[,;]/)[0]) + arTail(w.replace(/^[^,;]*/, '')));
      const F = (n, y, w, q, rows, end, lw) => ({ n, from: from(y, w), q, rows, end, lw });
      const G = (n, en, ar, q, rows, end, lw) => ({ n, from: t(en, ar), q, rows, end, lw });
      const V = (q, rows, end, lw) => ({ n: t('ours', 'من عندنا'), from: t('Our variant, new numbers', 'تدريب من عندنا بأرقام جديدة'), q, rows, end, lw });
      const solve = (id, ...tabs) => html`<${Solve} id=${'v-' + id} tabs=${tabs} />`;
      // written step by step: st = words, then formulas
      const st = (en, ar, ...f) => [A ? ar : en].concat(f);
      const prob = (id, ...tabs) => html`<${Prob} id=${'p-' + id} tabs=${tabs} />`;
      const eqs = (...l) => l.join('<br>');
      /* the exam's own numbers */
      const X25 = [20, 25, 30, 35, 40, 45], Y25 = [354, 332, 291, 260, 231, 204], X22 = [0, 0.2, 0.4, 0.6, 0.8], Y22 = [1, 0.808, 0.664, 0.616, 0.712], XO = [10, 20, 30, 40, 50], YO = [5, 9, 16, 28, 47];
      const G20 = [[10, -1, 0], [-1, 10, -2], [0, -2, 10]], g20 = [9, 7, 6], J22 = [[5, -2, 3], [-3, 9, 1], [2, -1, -7]], j22 = [-1, 2, 3], SO = [[8, 1, -1], [1, 5, 1], [2, -1, 4]], so = [8, 7, 5];
      const tG20 = eqs(tex`10x_1-x_2=9`, tex`-x_1+10x_2-2x_3=7`, tex`-2x_2+10x_3=6`), tJ22 = eqs(tex`5x_1-2x_2+3x_3=-1`, tex`-3x_1+9x_2+x_3=2`, tex`2x_1-x_2-7x_3=3`), tSO = eqs(tex`8x_1+x_2-x_3=8`, tex`x_1+5x_2+x_3=7`, tex`2x_1-x_2+4x_3=5`);
      const sgRows = (f, xs, sh) => xs.map(x => row('f(' + x + ')', [N(f(x), 4, 1e-3)], ['Put ' + x + ' in f. We only need the sign.', 'عوّض بـ ' + x + ' في f. إحنا عايزين الإشارة بس.'], 'f(' + x + ') = ' + sh(x)));
      const stRows = (f, xs, a, bb, sh) => sgRows(f, xs, sh).concat([row('[a, b]', [N(a, 0, 1e-6), N(bb, 0, 1e-6)], ['Between which two numbers does the sign change?', 'الإشارة بتتغير بين أنهي رقمين؟'], 'one negative, one positive, side by side'), row(b('x₀'), [N((a + bb) / 2, 2, 1e-6)], ['The middle of the interval: also the first p of bisection.', 'نص الفترة، وده كمان أول p في الـ bisection.'], 'x₀ = (a + b) / 2')]);
      const rd = l => l.map(([q, v, d]) => row(q, [N(v, d, 1e-9)], ['Look at the first digit you drop.', 'بص على أول رقم هترميه.'], '0 to 4: cut. &nbsp;5 to 9: add 1 to the last kept digit.'));
      return [
        /* ── how to use, opener, map ── */
        page(html`
          ${h2('How to use this book', 'إزاي تستخدم الكتاب ده')}
          <div className="hf-numF-steps hf-in">
            <p><b>1</b><span>${X('<b>Rate yourself</b> below, one tap per lecture.', '<b>قيّم نفسك</b> تحت، دوسة لكل محاضرة.')}</span></p>
            <p><b>2</b><span>${X('<b>Hot list</b>, formula sheet, "which method?".', '<b>الـ hot list</b>، وورقة القوانين، وصفحة "أنهي طريقة؟".')}</span></p>
            <p><b>3</b><span>${X('<b>The problems</b>, with a pen and a calculator. The most asked come first.', '<b>المسائل</b> بالقلم والآلة. واللي بيتسأل أكتر جاي الأول.')}</span></p>
            <p><b>4</b><span>${X('<b>The nine lectures</b> quickly, then the exam corner.', '<b>التسع محاضرات</b> بسرعة، وبعدها ركن الامتحان.')}</span></p>
          </div>
          <${Ready} />
          <${ReadySum} />`, t('How to use this book', 'إزاي تستخدم الكتاب')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">★</span><span className="t">${A ? html`المراجعة النهائية<br/>التحليل العددي` : html`Final revision<br/>Numerical Analysis`}</span></div>
            <${Gap} h=${8} />${h1('Six Methods, Sixty Marks', 'ست طرق بستين درجة')}</div>
          ${talk('dev', 'Nine lectures of formulas with little numbers above and below. Where do I even start?', 'تسع محاضرات كلها قوانين وأرقام صغيرة فوق وتحت. أبدأ منين أصلًا؟')}
          ${talk('lens', 'With the papers. We have six finals, and the essays come from only six methods: <b>Newton’s table, integration, Newton-Raphson, Lagrange, bisection</b>, and <b>Jacobi or Gauss-Seidel</b>.', 'ابدأ بالامتحانات. معانا ست فاينالات، والمقالي كله من ست طرق بس: <b>جدول Newton والتكامل و ' + NRn + ' و Lagrange والـ bisection</b>، و <b>Jacobi أو ' + GSn + '</b>.', true)}
          ${talk('table', 'And all of us are the same animal: a table you fill row by row. Lose one minus in row 1 and I repeat it in every row after.', 'وكلنا في الآخر نفس الحكاية: جدول بتملاه سطر سطر. ضيّع سالب واحد في أول سطر، وأنا هكرره في كل اللي بعده.')}`, t('Opener', 'البداية')),

        page(html`
          ${h2('The big picture: nine stops', 'الصورة الكبيرة: تسع محطات')}
          <div className="hf-numF-legend hf-in">${[1, 2, 3, 4].map(g => html`<span key=${g}><i className=${'hf-numF-g' + g}></i>${T(GRP[g][A ? 1 : 0])}</span>`)}</div>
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
          ${p('Six finals, all <b>2 hours and 60 marks</b>. Two different papers are called 2022/23: here a is Version 1 (v1) and b is Version 2 (v2). We have no paper of 2024/25 and no midterm.', 'معانا ست فاينالات، كلهم <b>ساعتين و 60 درجة</b>. وفيه ورقتين مختلفتين باسم ' + b('2022/23') + '، هنا a هي Version 1 (v1)، و b هي Version 2 (v2). ومفيش معانا ورقة ' + b('2024/25') + ' ولا أي ميدتيرم.')}
          <${Paper} />`, t('Anatomy of the final', 'تشريح الفاينل')),

        page(html`
          ${h2('Choices or essays?', 'الاختياري ولا المقالي؟')}
          <div className="hf-numF-legend hf-in">${[[B1, 'choices', 'اختياري'], [B2, 'essays', 'مقالي']].map(g => html`<span key=${g[1]}><i style=${{ background: g[0] }}></i>${g[A ? 2 : 1]}</span>`)}</div>
          <${Marks} />
          ${p('In every paper, <b>half the marks or more are essays</b>: tables you fill with a calculator. That is why the problems come early in this book.', 'في كل ورقة <b>نص الدرجات أو أكتر مقالي</b>: جداول بتملاها بالآلة. عشان كده المسائل بدري في الكتاب ده.')}
          ${watch('<b>Fixed point</b> (L6) is in none of the six, and Runge-Kutta was asked only as a formula. That is what happened, not a promise: <b>check with your doctors</b> what is included for you.', 'الـ <b>fixed point</b> (محاضرة 6) ماجاش في ولا ورقة، و ' + RKn + ' جه قانون بس. ده اللي حصل مش وعد: <b>اتأكد من الدكاترة</b> إيه اللي داخل عندك.')}`),

        page(html`
          ${h2('The hot list, 1 to 14', 'الـ hot list من 1 لـ 14')}
          ${p('How many times each topic was asked. <b>Blue</b>: the two newest finals. <b>Orange</b>: the four older. Last number: in how many of the six.', 'كل موضوع اتسأل كام مرة. <b>الأزرق</b> أحدث فاينالين، <b>والبرتقالي</b> الأربعة الأقدم. وآخر رقم: جه في كام ورقة من الستة.')}
          <${Hot} from=${0} to=${14} />`, t('The hot list', 'الـ hot list')),
        page(html`
          ${h2('The hot list, 15 to 27', 'الـ hot list من 15 لـ 27')}
          <${Hot} from=${14} to=${27} />
          ${hand('one essay is worth many choices, so read the next page too', 'المقالي الواحد بكذا اختياري، فبص على الصفحة الجاية كمان')}`),

        page(html`
          ${h2('Which essay, which paper?', 'أنهي مقالي في أنهي امتحان؟')}
          <${Types} />
          ${p('Read it like this: <b>a Newton table and an integral, almost every time</b>, then one method for a root.', 'اقراها كده: <b>جدول Newton وتكامل تقريبًا كل مرة</b>، ومعاهم طريقة لجذر.')}
          ${hand('25 = final 2025/26, 22a and 22b = 2022/23 v1 and v2', 'الرقم هو أول سنة، والـ <bdi>22a</bdi> والـ <bdi>22b</bdi> هما <bdi>v1</bdi> و <bdi>v2</bdi>')}`),

        page(html`
          ${h2('The choices that come back', 'الاختياري اللي بيرجع')}
          ${p('Five papers have choices. The same items return, sometimes with the same numbers.', 'فيه خمس ورقات فيهم اختياري. ونفس الأسئلة بترجع، وساعات بنفس الأرقام.')}
          <${TB} cols="minmax(0,1.15fr) minmax(0,1.35fr) 40px" head=${true} rows=${[[t('asked', 'السؤال'), t('answer', 'الإجابة'), t('in', 'كام')],
            [t('absolute error', 'الخطأ المطلق'), tex`\delta=|x-x_a|`, '5/5'], [t('Newton-Raphson', 'قانون ' + NRn), tex`x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}`, '5/5'],
            [t('linear Lagrange', 'قانون Lagrange'), tex`\frac{x-x_1}{x_0-x_1}y_0+\frac{x-x_0}{x_1-x_0}y_1`, '5/5'], [t('through ', 'الخط على ') + b('(2,4), (5,1)'), tex`-x+6`, '4/5'],
            [t('forward p', 'الـ p في forward'), tex`p=\frac{x-x_0}{h}`, '3/5'], [t('backward p', 'الـ p في backward'), tex`p=\frac{x-x_n}{h}`, '2/5'],
            [b('4.567 − 3.476'), '1.091', '3/5'], [t('forward symbol', 'رمز الـ forward'), tex`\Delta`, '3/5'], [t('backward symbol', 'رمز الـ backward'), tex`\nabla`, '2/5'],
            [tex`\int_{0.2}^{1.0}` + ', ' + tex`n=8`, tex`h=0.1`, '2/5']]} />`),
        /* ── formula sheet ── */
        page(html`
          ${h1('Formula sheet: errors and systems', 'ورقة القوانين: الأخطاء والأنظمة')}
          <${TB} cols="112px minmax(0,1fr)" rows=${[[t('error', 'الخطأ'), tex`e=x-x_a`], [t('absolute', 'المطلق'), tex`\delta=|x-x_a|`], [t('relative, true', 'النسبي للحقيقي'), tex`\varepsilon_t=\left|\frac{x-x_a}{x}\right|`], [t('relative, approx.', 'النسبي للتقريبي'), tex`\varepsilon_a=\left|\frac{x-x_a}{x_a}\right|`]]} />
          ${ex(t('Jacobi: only old values (k − 1)', 'الـ Jacobi: القديم بس'), [texd`x_i^{(k)}=\frac{1}{a_{ii}}\left[b_i-\sum_{j\ne i}a_{ij}x_j^{(k-1)}\right]`], true)}
          ${ex(t('Gauss-Seidel: new values as soon as they exist', 'الـ ' + GSn + ': الجديد أول ما يطلع'), [texd`x_i^{(k)}=\frac{1}{a_{ii}}\left[b_i-\sum_{j\lt i}a_{ij}x_j^{(k)}-\sum_{j\gt i}a_{ij}x_j^{(k-1)}\right]`], true)}
          ${hand('x is the true value, ' + tex`x_a` + ' the approximate one', 'الـ x هي الحقيقية، والـ ' + tex`x_a` + ' هي التقريبية')}`, t('Formula sheet', 'ورقة القوانين')),
        page(html`
          ${h2('Formula sheet: roots', 'ورقة القوانين: الجذور')}
          ${ex(t('Newton-Raphson', 'طريقة ' + NRn), [texd`x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)},\qquad x_0=\frac{a+b}{2}`], true)}
          ${ex(t('Bisection', 'طريقة الـ bisection'), [texd`p=\frac{a+b}{2},\qquad |\text{error}|\le\frac{b-a}{2^n}`, t('Keep the half whose ends have different signs.', 'سيب النص اللي طرفيه إشارتهم مختلفة.')], true)}
          ${ex(t('Fixed point', 'الـ fixed point'), [texd`x_{n+1}=g(x_n),\qquad |g'(x)|\le k\lt1`], true)}
          ${hand('a root exists in [a, b] when f(a) and f(b) have different signs', 'فيه جذر في الفترة لو <bdi dir="ltr">f(a)</bdi> و <bdi dir="ltr">f(b)</bdi> إشارتهم مختلفة')}`),
        page(html`
          ${h2('Formula sheet: interpolation', 'ورقة القوانين: الاستيفاء')}
          ${ex(t('Newton forward, from the first row', 'الـ forward، من أول صف'), [texd`p=\frac{x-x_0}{h}`, texd`y=y_0+p\,\Delta y_0+\frac{p(p-1)}{2!}\Delta^2y_0+\frac{p(p-1)(p-2)}{3!}\Delta^3y_0+\cdots`], true)}
          ${ex(t('Newton backward, from the last row', 'الـ backward، من آخر صف'), [texd`p=\frac{x-x_n}{h}`, texd`y=y_n+p\,\nabla y_n+\frac{p(p+1)}{2!}\nabla^2y_n+\frac{p(p+1)(p+2)}{3!}\nabla^3y_n+\cdots`], true)}
          ${ex(t('Lagrange, any spacing', 'الـ Lagrange، أي مسافات'), [texd`P(x)=\sum L_i(x)\,y_i,\qquad L_i(x)=\prod_{j\ne i}\frac{x-x_j}{x_i-x_j}`], true)}`),
        page(html`
          ${h2('Formula sheet: integrals and ODEs', 'ورقة القوانين: التكامل والـ ODE')}
          ${ex(t('Trapezoidal, any n', 'الـ trapezoidal، أي n'), [texd`h=\frac{b-a}{n}`, texd`\frac h2\left[y_0+2(y_1+\cdots+y_{n-1})+y_n\right]`], true)}
          ${ex(t('Simpson, n even', 'الـ Simpson، لازم n زوجي'), [texd`\frac h3\left[y_0+4(y_1+y_3+\cdots)+2(y_2+y_4+\cdots)+y_n\right]`], true)}
          ${ex(t('Runge-Kutta 2 and 4', 'الـ ' + RKn + ' اتنين وأربعة'), [texd`y_{n+1}=y_n+\tfrac12(k_1+k_2)`, texd`y_{n+1}=y_n+\tfrac16(k_1+2k_2+2k_3+k_4)`], true)}
          ${hand('the k values are on the Runge-Kutta page', 'قيم الـ k موجودة في صفحة ' + RKn)}`),

        /* ── which method, which start ── */
        page(html`
          ${h1('Which method? Look at what they gave you', 'أنهي طريقة؟ بص هما مديّينك إيه')}
          ${steps(['<b>Several equations</b> with ' + tex`x_1,x_2,x_3` + ': Jacobi or Gauss-Seidel. The paper names which.',
            '<b>One equation</b> ' + tex`f(x)=0` + ' and an ' + tex`x_0` + ': Newton-Raphson. An interval and "halve": bisection.',
            '<b>A table with equal steps</b>: Newton. x near the first row: forward. Near the last row: backward.',
            '<b>A table with unequal steps</b>, or only two or three points: Lagrange.',
            '<b>An integral with n</b>: trapezoidal always works, Simpson needs n even.',
            '<b>' + tex`y'=f(x,y)` + ' with ' + tex`y(x_0)=y_0` + '</b>: Runge-Kutta.'],
          ['مديّينك <b>كذا معادلة</b> فيهم ' + tex`x_1,x_2,x_3` + ': تبقى Jacobi أو ' + GSn + '، والسؤال بيقول مين.',
            'مديّينك <b>معادلة واحدة</b> ' + tex`f(x)=0` + ' ومعاها ' + tex`x_0` + ': تبقى ' + NRn + '. ولو فترة وتنصيف: bisection.',
            'مديّينك <b>جدول مسافاته متساوية</b>: Newton. لو x جنب أول صف: forward، ولو جنب آخر صف: backward.',
            'مديّينك <b>جدول مسافاته مش متساوية</b>، أو نقطتين تلاتة بس: Lagrange.',
            'مديّينك <b>تكامل ومعاه n</b>: الـ trapezoidal تنفع دايمًا، و Simpson عايزة n زوجي.',
            'مديّينك <b>' + tex`y'=f(x,y)` + ' ومعاها ' + tex`y(x_0)=y_0` + '</b>: يبقى ' + RKn + '.'])}
          ${p('If the question names the method, use that one, even when another is shorter.', 'لو السؤال سمّى الطريقة، امشي بيها هي حتى لو فيه أقصر.')}`, t('Which method?', 'أنهي طريقة؟')),
        page(html`
          ${h2('Name it in five seconds', 'سمّيها في خمس ثواني')}
          <${Deck} id="d-met" cards=${[
            [texd`x^3-x-1=0,\ \text{three halvings}`, 2, 'Halving an interval is bisection. The interval is not given: a sign table gives [1, 2].', 'تنصيف فترة يعني bisection. والفترة مش موجودة، فجدول الإشارات بيطلّعها: <bdi dir="ltr">[1, 2]</bdi>.', 'Final 2025/26'],
            [texd`x=20,25,\ldots,45:\quad f(22)=?`, 3, 'Equal steps of 5, and 22 is near the first row.', 'المسافات متساوية بـ 5، والـ 22 جنب أول صف.', 'Final 2025/26'],
            [texd`x=0,0.2,\ldots,0.8:\quad f(0.7)=?`, 4, 'Equal steps, and 0.7 is near the last row.', 'المسافات متساوية، والـ 0.7 جنب آخر صف.', 'Final 2022/23 v2'],
            [texd`x=0,1,2,5:\quad f(3)=?`, 5, 'The steps are 1, 1, 3. Not equal, so no p: Lagrange.', 'المسافات 1 و 1 و 3. مش متساوية، يبقى مفيش p: يبقى Lagrange.', 'Final 2022/23 v1'],
            [texd`\int_0^1\frac{dx}{1+x^2},\ n=4`, 6, 'An integral with n strips: h = 0.25, five values.', 'تكامل ومعاه n: الـ h بـ 0.25 وخمس قيم.', 'Final 2021/22'],
            [texd`3x^2+3x-5=0,\ x_0=0.5`, 1, 'One equation, one start value and four decimals wanted.', 'معادلة واحدة وقيمة بداية وأربع أرقام مطلوبين.', 'Final 2021/22'],
            [texd`10x_1-x_2=9,\ \ldots`, 0, 'Three linear equations, start from zeros.', 'تلات معادلات خطية، ونبدأ بأصفار.', 'Final 2020/21'],
            [texd`x=2,\,2.75,\,4:\quad f(3)=?`, 5, 'Steps 0.75 and 1.25: Lagrange.', 'المسافات 0.75 و 1.25: يبقى Lagrange.', 'Final 2020/21'],
            [texd`y'=x+y,\quad y(0)=1`, 7, 'A derivative with a starting value.', 'مشتقة ومعاها قيمة بداية.', 'our example'],
            [texd`x^3-3x^2-4=0,\ x_0=2.5`, 1, 'The start value is the middle of [1, 4].', 'قيمة البداية هي نص الفترة <bdi dir="ltr">[1, 4]</bdi>.', 'Final 2022/23 v2']
          ]} />`),
        page(html`
          ${h1('Where do I start?', 'أبدأ منين؟')}
          <${TB} head=${true} cols="104px minmax(0,1fr)" rows=${[[t('method', 'الطريقة'), t('start', 'البداية')],
            [t('Jacobi, GS', 'الـ Jacobi و GS'), t('zeros, unless another start is given', 'أصفار، إلا لو مديّينك بداية تانية')], [t('Newton-Raphson', NRn), t('the given ' + tex`x_0` + ', or ' + tex`x_0=\frac{a+b}2`, 'الـ ' + tex`x_0` + ' اللي في السؤال، أو ' + tex`x_0=\frac{a+b}2`)],
            [t('no interval', 'مفيش فترة'), t('try x = 0, 1, 2, … until the sign of f changes', 'جرّب <bdi dir="ltr">x = 0, 1, 2</bdi> لحد ما إشارة f تتغير')], [t('bisection', 'الـ bisection'), t('the interval itself; first p = its middle', 'الفترة نفسها، وأول p هي نصها')],
            [t('forward', 'الـ forward'), t('first row: ' + tex`x_0` + ' and the top differences', 'أول صف: ' + tex`x_0` + ' والفروق اللي فوق')], [t('backward', 'الـ backward'), t('last row: ' + tex`x_n` + ' and the bottom differences', 'آخر صف: ' + tex`x_n` + ' والفروق اللي تحت')], [t('integral', 'التكامل'), t(tex`h=\frac{b-a}n` + ', then n + 1 points', 'الـ ' + tex`h=\frac{b-a}n` + ' وبعدها عدد النقط <bdi dir="ltr">n + 1</bdi>')]]} />
          ${watch('Finals 2025/26 (bisection) and 2023/24 (Newton-Raphson) print <b>no interval</b>. Write the sign table in your answer: it is the first step.', 'فاينل ' + b('2025/26') + ' (bisection) وفاينل ' + b('2023/24') + ' (' + NRn + ') <b>مش كاتبين فترة</b>. اكتب جدول الإشارات في إجابتك، ده أول خطوة.')}`, t('Where do I start?', 'أبدأ منين؟')),
        page(html`
          ${h2('Find the interval yourself', 'طلّع الفترة بنفسك')}
          ${solve('start',
            F('25/26', '2025/26', 'Q2 b', tex`x^3-x-1=0`, stRows(x => x ** 3 - x - 1, [0, 1, 2], 1, 2, x => x + '³ − ' + x + ' − 1'), ['The sign changes between 1 and 2, so the interval is [1, 2] and the first middle is 1.5.', 'الإشارة اتغيرت بين 1 و 2، يبقى الفترة <bdi dir="ltr">[1, 2]</bdi> وأول نص 1.5.'], 52),
            F('23/24', '2023/24', 'Q2 b', tex`2x^3+x^2-1=0`, stRows(x => 2 * x ** 3 + x * x - 1, [0, 1], 0, 1, x => '2 × ' + x + '³ + ' + x + '² − 1'), ['The interval is [0, 1], so ' + tex`x_0=0.5` + '.', 'الفترة <bdi dir="ltr">[0, 1]</bdi>، يبقى ' + tex`x_0=0.5` + '.'], 52),
            F('21/22', '2021/22', 'Q2 b', tex`3x^2+3x-5=0`, stRows(x => 3 * x * x + 3 * x - 5, [0, 1], 0, 1, x => '3 × ' + x + '² + 3 × ' + x + ' − 5'), ['From −5 to 1: the root is in [0, 1].', 'من <bdi dir="ltr">−5</bdi> لـ 1: الجذر في <bdi dir="ltr">[0, 1]</bdi>.'], 52),
            V(tex`x^3+x-3=0`, stRows(x => x ** 3 + x - 3, [0, 1, 2], 1, 2, x => x + '³ + ' + x + ' − 3'), ['The interval is [1, 2]. We use this equation again with Newton-Raphson.', 'الفترة <bdi dir="ltr">[1, 2]</bdi>. وهنستخدم المعادلة دي تاني مع ' + NRn + '.'], 52))}`),

        /* ── rounding ── */
        page(html`
          ${h1('Rounding: the rules that keep the mark', 'التقريب: القواعد اللي بتحفظ الدرجة')}
          ${kn(['Look at the <b>first digit you drop</b>: 0 to 4 cut, 5 to 9 add 1.', '<b>Never round while iterating.</b> Keep the number in the calculator (Ans), write a short copy on paper.',
            '<b>Systems</b>: write 3 or 4 decimals.', '<b>Roots</b>: the question says how many decimals (3 or 4). Work with <b>two more</b>, and stop when two answers agree.', '<b>Integrals</b>: the y values with at least 4 decimals, the result with 5 or 6.', '<b>Decimal places</b> count from the point; <b>significant figures</b> from the first digit that is not 0: ' + tex`\pi` + ' is 3.1416 (4 d.p.) and 3.142 (4 s.f.).', 'Radians, whenever sin or cos appears.'],
          ['بص على <b>أول رقم هترميه</b>: من 0 لـ 4 اقطع، ومن 5 لـ 9 زوّد 1.', '<b>ماتقربش وإنت بتكرر.</b> سيب الرقم في الآلة (Ans)، واكتب نسخة قصيرة على الورق.',
            'في <b>الأنظمة</b>: اكتب 3 أو 4 أرقام عشرية.', 'في <b>الجذور</b>: السؤال بيقول كام رقم (3 أو 4). اشتغل <b>برقمين زيادة</b>، ووقف لما إجابتين يبقوا زي بعض.', 'في <b>التكامل</b>: قيم y بأربع أرقام على الأقل، والناتج بـ 5 أو 6.', 'الـ <b>decimal places</b> من بعد العلامة، والـ <b>significant figures</b> من أول رقم مش صفر: الـ ' + tex`\pi` + ' تبقى 3.1416 (4 d.p.) و 3.142 (4 s.f.).', 'الآلة على radians أول ما تشوف sin أو cos.'])}
          ${hand('one rounding, at the very end', 'تقريبة واحدة، في الآخر خالص')}`, t('Rounding rules', 'قواعد التقريب')),
        page(html`
          ${h2('Rounding drill', 'تمرين التقريب')}
          ${solve('round',
            G(t('Finals', 'الفاينالات'), 'Finals 2020/21 to 2023/24, choice questions', 'اختياري الفاينالات من <bdi dir="ltr">2020/21</bdi> لـ <bdi dir="ltr">2023/24</bdi>', t('Round to 4 decimal places.', 'قرّب لأربع أرقام عشرية.'), rd([[b('1/3'), 0.3333, 4], [b('0.12345'), 0.1235, 4], [b('0.5555555'), 0.5556, 4], [b('0.555555'), 0.5556, 4]]), ['0.1234 and 0.5555 were options too: they are cut, not rounded.', 'الـ 0.1234 والـ 0.5555 كانوا موجودين في الاختيارات: دول مقطوعين مش متقربين.'], 120),
            G(t('Roots', 'الجذور'), 'Finals 2021/22, 2022/23 v1 and 2023/24, last step', 'آخر خطوة في فاينل <bdi dir="ltr">2021/22, 2022/23, 2023/24</bdi>', t('Write the final answer of the root.', 'اكتب الإجابة النهائية للجذر.'), rd([[b('0.657298 → 3 d.p.'), 0.657, 3], [b('0.884437 → 4 d.p.'), 0.8844, 4], [b('1.521380 → 2 d.p.'), 1.52, 2]]), ['The rounded number goes on the last line only.', 'الرقم المتقرب بيتكتب في آخر سطر بس.'], 150),
            G(t('Lecture', 'المحاضرة'), 'Lecture 1 examples', 'أمثلة محاضرة 1', '', rd([[b('−0.44444 → 4 d.p.'), -0.4444, 4], [b('0.000127351 → 4 d.p.'), 0.0001, 4], [b('π → 4 s.f.'), 3.142, 3], [b('π → 4 d.p.'), 3.1416, 4]]), ['The slide prints 0.0001274 for the second one: that is 4 significant figures, not 4 decimals ‡.', 'السلايد كاتب التاني 0.0001274، وده أربع أرقام معنوية مش أربع أرقام عشرية ‡.'], 160))}`),
        /* ── the problems, most asked first ── */
        page(html`
          ${h1('The problems that always come up', 'المسائل اللي بتيجي دايمًا')}
          ${p('Every essay of the six papers is here with its real numbers, the most asked first. Type each row, or ask for a hint.', 'كل مقالي في الست ورقات هنا بأرقامه، واللي اتسأل أكتر الأول. اكتب كل سطر، أو اطلب تلميح.')}
          <${TB} cols="26px minmax(0,1fr) 92px" rows=${[['A', t('Newton’s difference table', 'جدول الفروق بتاع Newton'), t('5 essays', 'مقالي: 5')], ['B', t('Trapezoidal and Simpson', 'الـ trapezoidal و Simpson'), t('5 essays', 'مقالي: 5')], ['C', NRn, t('4 essays', 'مقالي: 4')], ['D', 'Lagrange', t('3 essays', 'مقالي: 3')], ['E', 'Bisection', t('2 essays', 'مقالي: 2')],
            ['F', GSn, t('1 + 8 choices', 'مقالي 1 واختياري 8')], ['G', 'Jacobi', t('1 + 7 choices', 'مقالي 1 واختياري 7')], ['H', RKn, t('5 choices', 'اختياري: 5')], ['I', t('Errors and rounding', 'الأخطاء والتقريب'), t('14 choices', 'اختياري: 14')]]} />
          <${Box} kind="relax">${S('Boxes accept a small rounding difference, and also fractions such as 4/11.', 'الخانات بتقبل فرق تقريب صغير، وكمان الكسور زي ' + b('4/11') + '.')}</${Box}>`, t('The problems', 'المسائل')),

        page(html`
          ${h2('A. Newton’s table: the recipe', 'مسألة A. جدول Newton: الوصفة')}
          ${meth(['Check that the x steps are <b>equal</b>. That step is h.', 'Build the differences: right minus left, column after column.', 'x near the start: ' + tex`p=\frac{x-x_0}{h}` + ', top differences, factors ' + tex`p,\ p-1,\ p-2` + '.', 'x near the end: ' + tex`p=\frac{x-x_n}{h}` + ' (negative), bottom differences, factors ' + tex`p,\ p+1,\ p+2` + '.', 'Multiply every term, then add. Never add first.'],
          ['اتأكد إن مسافات x <b>متساوية</b>. المسافة دي هي h.', 'اعمل جدول الفروق: اليمين ناقص الشمال، عمود ورا عمود.', 'لو x قريبة من الأول: ' + tex`p=\frac{x-x_0}{h}` + ' والفروق اللي فوق، والمعاملات ' + tex`p,\ p-1,\ p-2` + '.', 'لو x قريبة من الآخر: ' + tex`p=\frac{x-x_n}{h}` + ' (سالبة) والفروق اللي تحت، والمعاملات ' + tex`p,\ p+1,\ p+2` + '.', 'اضرب كل حد لوحده، وبعدها اجمع. ماتجمعش الأول.'])}
          ${ex(t('If they ask for the polynomial', 'لو طالبين الـ polynomial'), [t('Leave x as a letter: put ' + tex`p=\frac{x-x_0}h` + ' in the formula and open the brackets.', 'سيب x حرف: حط ' + tex`p=\frac{x-x_0}h` + ' في القانون وفك الأقواس.')])}
          ${watch('Two minuses: −22 − (−41) is +19. Almost every wrong table is this one sign.', 'سالبين ورا بعض: ' + b('−22 − (−41)') + ' يعني ' + b('+19') + '. وأغلب الجداول الغلط سببها الإشارة دي.')}`, t('A. Newton’s table', 'مسألة A: جدول Newton')),
        page(html`
          ${h2('A1. Fill the difference table', 'مسألة A1. املا جدول الفروق')}
          ${solve('a1',
            F('25/26', '2025/26', 'Q2 a', t('The same table came in Final 2023/24. Each row is one column of your table.', 'نفس الجدول جه في فاينل <bdi>2023/24</bdi>. كل سطر هنا عمود في جدولك.'), dfRows(X25, Y25, 0), ['The first number of every row is the one you use: ' + b('−22, −19, 29, −37, 45') + '.', 'أول رقم في كل سطر هو اللي هتستخدمه: ' + b('−22, −19, 29, −37, 45') + '.']),
            F('22/23b', '2022/23 v2', 'Q1', t('Finals 2021/22 and 2020/21 use this table too.', 'فاينل <bdi>2021/22</bdi> وفاينل <bdi>2020/21</bdi> برضه بالجدول ده.'), dfRows(X22, Y22, 3), [tex`\Delta^3` + ' is constant and ' + tex`\Delta^4=0` + ': the data is a cubic.', 'الـ ' + tex`\Delta^3` + ' ثابتة والـ ' + tex`\Delta^4=0` + '، يبقى الجدول من الدرجة التالتة.']),
            V('', dfRows(XO, YO, 0), ['Constant ' + tex`\Delta^3` + ' again. Keep this table for the next page.', 'الـ ' + tex`\Delta^3` + ' ثابتة برضه. خلّي الجدول ده للصفحة الجاية.']))}`),
        page(html`
          ${h2('A2. Forward: a value near the start', 'مسألة A2. الـ forward: قيمة قريبة من الأول')}
          ${solve('a2',
            F('25/26', '2025/26', 'Q2 a', 'Find f(22).', tmRows(X25, Y25, 22, false, 0), ['f(22) = 352.22304, between 354 and 332 as it must be. Final 2023/24 asks the same value.', 'الناتج <bdi dir="ltr">f(22) = 352.22304</bdi>، وهو بين 332 و 354 زي ما لازم يكون. وفاينل <bdi>2023/24</bdi> طلب نفس القيمة.']),
            F('22/23b', '2022/23 v2', 'Q1', 'Find f(0.1).', tmRows(X22, Y22, 0.1, false, 3), ['f(0.1) = 0.901. The formula ' + tex`x^3-x+1` + ' gives the same.', 'الناتج <bdi dir="ltr">f(0.1) = 0.901</bdi>، والمعادلة ' + tex`x^3-x+1` + ' بتدّي نفس الرقم.']),
            V('Find f(14).', tmRows(XO, YO, 14, false, 0), ['f(14) = 6.368, between 5 and 9.', 'الناتج <bdi dir="ltr">f(14) = 6.368</bdi>، بين 5 و 9.']))}`),
        page(html`
          ${h2('A3. Backward: a value near the end', 'مسألة A3. الـ backward: قيمة قريبة من الآخر')}
          ${solve('a3',
            F('22/23b', '2022/23 v2', 'Q1', 'Find f(0.7).', tmRows(X22, Y22, 0.7, true, 3), ['f(0.7) = 0.643. The p is negative and the factors go <b>up</b>: ' + tex`p,\ p+1,\ p+2` + '.', 'الناتج <bdi dir="ltr">f(0.7) = 0.643</bdi>. الـ p سالبة، والمعاملات <b>بتزيد</b>: ' + tex`p,\ p+1,\ p+2` + '.']),
            F('21/22', '2021/22', 'Q1, choice', 'x: 1, 2, 3, 4 and y: 5, 2, 6, 3. Find f(3.5).', tmRows([1, 2, 3, 4], [5, 2, 6, 3], 3.5, true, 0), ['f(3.5) = 6.25. Final 2020/21 has the same question.', 'الناتج <bdi dir="ltr">f(3.5) = 6.25</bdi>. ونفس السؤال جه في فاينل <bdi>2020/21</bdi>.']),
            V('Our table of A1: find f(46).', tmRows(XO, YO, 46, true, 0), ['f(46) = 38.432, between 28 and 47.', 'الناتج <bdi dir="ltr">f(46) = 38.432</bdi>، بين 28 و 47.']))}`),
        page(html`
          ${h2('A4. The polynomial of a table', 'مسألة A4. الـ polynomial من الجدول')}
          ${prob('a4',
            { n: '20/21', from: from('2020/21', 'Q2; 2021/22 Q2 a; 2022/23 v2 Q1'), q: 'x: 0, 0.2, 0.4, 0.6, 0.8 and y: 1, 0.808, 0.664, 0.616, 0.712.', s: [st('p with x as a letter.', 'الـ p والـ x حرف.', texd`p=\frac{x-0}{0.2}=5x`), st('Top differences −0.192, 0.048, 0.048, 0.', 'الفروق اللي فوق: ' + b('−0.192, 0.048, 0.048, 0') + '.', texd`y=1-0.192(5x)+0.048\frac{5x(5x-1)}{2}+0.048\frac{5x(5x-1)(5x-2)}{6}`), st('Open each term.', 'فك كل حد.', texd`1-0.96x+(0.6x^2-0.12x)+(x^3-0.6x^2+0.08x)`), st('Collect.', 'اجمع الحدود المتشابهة.', texd`y=x^3-x+1`)] },
            { n: '23/24', from: from('2023/24', 'Q1, choice'), q: 'x: 0, 1, 2, 3 and y: 1, 2, 1, 10. Find f(4).', s: [st('Here h = 1 and ' + tex`x_0=0` + ', so p = x.', 'هنا ' + b('h = 1') + ' و ' + tex`x_0=0` + '، يبقى ' + b('p = x') + '.', texd`\Delta y_0=1,\ \Delta^2y_0=-2,\ \Delta^3y_0=12`), st('Put them in.', 'عوّض.', texd`y=1+x-x(x-1)+2x(x-1)(x-2)`), st('Open and collect.', 'فك واجمع.', texd`y=2x^3-7x^2+6x+1`), st('Then x = 4.', 'بعدها ' + b('x = 4') + '.', texd`128-112+24+1=41`)] },
            { n: '23/24', from: from('2023/24', 'Q2 a'), q: 'The table of A1: the polynomial.', s: [st('p from the first row.', 'الـ p من أول صف.', texd`p=\frac{x-20}{5}`), st('One line is enough; the paper does not ask you to open it.', 'سطر واحد كفاية، والورقة ماطلبتش تفكه.', texd`y=354-22p-19\frac{p(p-1)}{2!}+29\frac{p(p-1)(p-2)}{3!}`, texd`-37\frac{p(p-1)(p-2)(p-3)}{4!}+45\frac{p\cdots(p-4)}{5!}`)] })}`),

        page(html`
          ${h2('B. Integration: the recipe', 'مسألة B. التكامل: الوصفة')}
          ${meth([tex`h=\frac{b-a}{n}` + '. No n for Simpson? Use the n of the trapezoidal part (n = 4).', 'Write n + 1 points and their y values in one table.', 'Trapezoidal: 1, 2, 2, 2, 1 times ' + tex`\frac h2` + '.', 'Simpson: 1, 4, 2, 4, 1 times ' + tex`\frac h3` + '. n must be even.', 'The exact value by hand, then ' + tex`\delta=|\text{exact}-\text{rule}|` + ' for each.'],
          ['احسب ' + tex`h=\frac{b-a}{n}` + '. ومفيش n لـ Simpson؟ خد n بتاعة الـ trapezoidal ' + b('(n = 4)') + '.', 'اكتب ' + b('n + 1') + ' نقطة وقيم y بتاعتهم في جدول واحد.', 'الـ trapezoidal: المعاملات ' + b('1, 2, 2, 2, 1') + ' في ' + tex`\frac h2` + '.', 'الـ Simpson: المعاملات ' + b('1, 4, 2, 4, 1') + ' في ' + tex`\frac h3` + '، ولازم n زوجي.', 'التكامل الصح بإيدك، وبعدها الخطأ لكل طريقة: ' + tex`\delta=|\text{exact}-\text{rule}|` + '.'])}
          ${ex(t('A free check', 'مراجعة ببلاش'), [t('Simpson is <b>exact</b> for every polynomial up to degree 3. So for ' + tex`x^2` + ' or ' + tex`x^3` + ' its error must be 0.', 'الـ Simpson <b>مظبوطة تمامًا</b> لأي polynomial لحد الدرجة التالتة. يعني مع ' + tex`x^2` + ' أو ' + tex`x^3` + ' الخطأ لازم صفر.')], true)}
          ${watch('With 4 strips there are <b>5</b> values. A table of 4 values lost one end.', 'أربع شرايح يعني <b>خمس</b> قيم. لو جدولك أربع قيم يبقى طرف ضاع.')}`, t('B. Integration', 'مسألة B: التكامل')),
        page(html`
          ${h2('B1. Both rules and the error', 'مسألة B1. القاعدتين والخطأ')}
          ${solve('b1',
            F('25/26', '2025/26', 'Q3', tex`\int_0^1x^3dx,\ n=4`, itRows(x => x ** 3, 0, 1, 4, { v: 0.25, h: '1⁴ / 4 − 0 = 1/4' }, 6, 'y = x × x × x'), ['T = 0.265625, S = 0.25. Simpson has no error: a cubic.', 'الـ T بـ 0.265625 والـ S بـ 0.25. الـ Simpson من غير خطأ عشان الدالة من الدرجة التالتة.']),
            F('23/24', '2023/24', 'Q3', tex`\int_0^4x^2dx,\ n=4`, itRows(x => x * x, 0, 4, 4, { v: 64 / 3, h: '4³ / 3 − 0 = 64/3' }, 6, 'y = x × x'), ['T = 22, S = 21.33333, error of T = 0.66667.', 'الـ T بـ 22 والـ S بـ 21.33333، وخطأ T هو 0.66667.']),
            F('22/23', '2022/23 v1', 'Q3', tex`\int_1^2x^2dx,\ n=4`, itRows(x => x * x, 1, 2, 4, { v: 7 / 3, h: '(2³ − 1³) / 3 = 7/3' }, 6, 'y = x × x'), ['T = 2.34375, S = 2.33333, error of T = 0.01042.', 'الـ T بـ 2.34375 والـ S بـ 2.33333، وخطأ T هو 0.01042.']),
            F('21/22', '2021/22', 'Q3', tex`\int_0^1\frac{dx}{1+x^2},\ n=4`, itRows(x => 1 / (1 + x * x), 0, 1, 4, { v: Math.PI / 4, h: 'tan⁻¹ 1 − tan⁻¹ 0 = π/4 (radians)' }, 6, 'y = 1 / (1 + x²)'), ['T = 0.782794, S = 0.785392. Final 2020/21 Q3 is the same integral.', 'الـ T بـ 0.782794 والـ S بـ 0.785392. ونفس التكامل في فاينل <bdi dir="ltr">2020/21 Q3</bdi>.']),
            V(tex`\int_1^3\frac{dx}{x},\ n=4`, itRows(x => 1 / x, 1, 3, 4, { v: Math.log(3), h: 'ln 3 − ln 1' }, 6, 'y = 1 / x'), ['T = 1.116667, S = 1.1, exact 1.098612.', 'الـ T بـ 1.116667 والـ S بـ 1.1، والصح 1.098612.']))}`),
        page(html`<${Fig} name="nu-9-exam" head=${t('The same four, drawn step by step', 'نفس الأربعة، مرسومين خطوة خطوة')} />`),
        page(html`
          ${h2('B2. Only the step h', 'مسألة B2. قيمة h بس')}
          ${solve('b2',
            F('22/23b', '2022/23 v2', 'Q3 b', t(tex`\int_{0.2}^{1.0}\sqrt{1+x^3}\,dx` + ', 8 intervals', 'التكامل ' + tex`\int_{0.2}^{1.0}\sqrt{1+x^3}\,dx` + '، 8 فترات'), [row('h', [N(0.1, 3, 1e-6)], ['Do not integrate. They ask for h only.', 'ماتكاملش. هما عايزين h بس.'], 'h = (1.0 − 0.2) / 8'), row(t('points', 'النقط'), [N(9, 0, 1e-6)], ['How many y values would the rule need?', 'القاعدة هتحتاج كام قيمة y؟'], 'n + 1')], ['h = 0.1. It was also a choice in Finals 2021/22 and 2023/24.', 'الـ h بـ 0.1. وجه كمان اختياري في فاينل <bdi>2021/22</bdi> و <bdi>2023/24</bdi>.'], 70),
            V(t(tex`\int_{-1}^{2}e^x\,dx` + ', n = 6', 'التكامل ' + tex`\int_{-1}^{2}e^x\,dx` + '، ' + b('n = 6')), [row('h', [N(0.5, 3, 1e-6)], ['The start is negative: be careful with the sign.', 'البداية سالبة: خلّي بالك من الإشارة.'], 'h = (2 − (−1)) / 6'), row(t('points', 'النقط'), [N(7, 0, 1e-6)], ['Points, not strips.', 'عدد النقط مش الشرايح.'], 'n + 1')], ['h = 0.5 and 7 points. n = 6 is even, so Simpson is allowed.', 'الـ h بـ 0.5 وعندك 7 نقط. والـ 6 زوجي، يبقى Simpson تنفع.'], 70))}
          ${rq('b2q', [9, /^ThevalueofhinSimpson/])}`),
        page(html`
          ${h2('C. Newton-Raphson: the recipe', 'مسألة C. ' + NRn + ': الوصفة')}
          ${meth(['Move everything to one side: ' + tex`f(x)=0` + '.', 'Write ' + tex`f'(x)` + ' before you touch the calculator.', 'No start value? Sign table, then ' + tex`x_0=\frac{a+b}2` + '.', 'Fill one row per step: ' + tex`x_n,\ f(x_n),\ f'(x_n),\ x_{n+1}` + '.', 'Stop when two answers agree in the decimals asked. Round only then.'],
          ['ودّي كله ناحية واحدة: ' + tex`f(x)=0` + '.', 'اكتب ' + tex`f'(x)` + ' قبل ما تمسك الآلة.', 'مفيش قيمة بداية؟ جدول إشارات، وبعدها ' + tex`x_0=\frac{a+b}2` + '.', 'املا سطر لكل خطوة: ' + tex`x_n,\ f(x_n),\ f'(x_n),\ x_{n+1}` + '.', 'وقف لما إجابتين يبقوا زي بعض في الأرقام المطلوبة. ساعتها بس قرّب.'])}
          ${ex(t('On the calculator', 'على الآلة'), [t('Type ' + tex`x_0` + ' and press =. Then type the whole formula with <b>Ans</b> for x and press = again and again. (Our advice.)', 'اكتب ' + tex`x_0` + ' ودوس =. وبعدها اكتب القانون كله وحط <b>Ans</b> مكان x، ودوس = كل مرة. (نصيحة من عندنا.)')])}
          ${watch('Subtract the fraction. When f is negative the answer goes <b>up</b>: ' + tex`0.5-\frac{-0.5}{2.5}=0.7` + '.', 'بنطرح الكسر. ولو f سالبة الناتج <b>بيزيد</b>: ' + tex`0.5-\frac{-0.5}{2.5}=0.7` + '.')}`, t('C. Newton-Raphson', 'مسألة C: <bdi>Newton-Raphson</bdi>').replace(/<[^>]+>/g, '')),
        page(html`
          ${h2('C1. Fill the steps', 'مسألة C1. املا الخطوات')}
          ${solve('c1',
            F('23/24', '2023/24', 'Q2 b', t(tex`2x^3+x^2-1=0` + ', 3 decimals', 'المعادلة ' + tex`2x^3+x^2-1=0` + '، تلات أرقام عشرية'), nrRows(x => 2 * x ** 3 + x * x - 1, x => 6 * x * x + 2 * x, 0.5, 4, [x => '2x³ + x² − 1, x = ' + x, x => '6x² + 2x']), ['The root is <b>0.657</b>. The last two answers agree.', 'الجذر <b>0.657</b>. آخر إجابتين زي بعض.'], 20),
            F('21/22', '2021/22', 'Q2 b', t(tex`3x^2+3x-5=0` + ', 4 decimals', 'المعادلة ' + tex`3x^2+3x-5=0` + '، أربع أرقام عشرية'), nrRows(x => 3 * x * x + 3 * x - 5, x => 6 * x + 3, 0.5, 4, [x => '3x² + 3x − 5, x = ' + x, x => '6x + 3']), ['The root is <b>0.8844</b>. Final 2020/21 Q3 is the same equation.', 'الجذر <b>0.8844</b>. ونفس المعادلة في فاينل <bdi dir="ltr">2020/21 Q3</bdi>.'], 20),
            F('22/23b', '2022/23 v2', 'Q3 a', t(tex`x^3-3x^2-4=0` + ' on [1, 4], three iterations', 'المعادلة ' + tex`x^3-3x^2-4=0` + '، الفترة <bdi dir="ltr">[1, 4]</bdi>، تلات خطوات'), nrRows(x => x ** 3 - 3 * x * x - 4, x => 3 * x * x - 6 * x, 2.5, 3, [x => 'x³ − 3x² − 4, x = ' + x, x => '3x² − 6x']), ['4.4, 3.6707, 3.3969. Three were asked, so stop: the root itself is 3.3553.', 'النواتج 4.4 و 3.6707 و 3.3969. طالبين تلاتة، فوقف. والجذر نفسه 3.3553.'], 20),
            V(t(tex`x^3+x-3=0` + ', 3 decimals', 'المعادلة ' + tex`x^3+x-3=0` + '، تلات أرقام عشرية'), nrRows(x => x ** 3 + x - 3, x => 3 * x * x + 1, 1.5, 4, [x => 'x³ + x − 3, x = ' + x, x => '3x² + 1']), ['The root is <b>1.213</b>.', 'الجذر <b>1.213</b>.'], 20))}`),
        page(html`
          ${h2('C2. The short ones', 'مسألة C2. الأسئلة القصيرة')}
          ${p('The choice questions ask for one to three steps. The square root of 3 comes from ' + tex`x^2-3=0` + '.', 'الاختياري بيطلب من خطوة لتلاتة. وجذر 3 بييجي من ' + tex`x^2-3=0` + '.')}
          ${solve('c2',
            F('25/26', '2025/26', 'Q1, choice', tex`x^2-8x+11=0,\ x_0=6`, nrRows(x => x * x - 8 * x + 11, x => 2 * x - 8, 6, 3, [x => 'x² − 8x + 11, x = ' + x, x => '2x − 8']), ['The options were the three steps 6.25, 6.236111, 6.236068.', 'الاختيارات كانت التلات خطوات: 6.25 و 6.236111 و 6.236068.'], 20),
            F('22/23', '2022/23 v1', 'Q1, choice', tex`x^2-2=0,\ x_0=1`, nrRows(x => x * x - 2, x => 2 * x, 1, 1, [x => 'x² − 2, x = ' + x, x => '2x']), [tex`x_1=1.5` + '. Only one step was asked.', 'الـ ' + tex`x_1=1.5` + '. طالبين خطوة واحدة بس.'], 20),
            F('20/21', '2020/21', 'Q1, choice', tex`x^2-3=0,\ x_0=1`, nrRows(x => x * x - 3, x => 2 * x, 1, 3, [x => 'x² − 3, x = ' + x, x => '2x']), ['The "subsequent estimate" is ' + tex`x_1=2` + '. The other option 1.732143 is ' + tex`x_3` + '.', 'المقصود بـ "subsequent estimate" هو ' + tex`x_1=2` + '. والاختيار التاني 1.732143 هو ' + tex`x_3` + '.'], 20))}`),

        page(html`
          ${h2('D. Lagrange: the recipe', 'مسألة D. استيفاء Lagrange: الوصفة')}
          ${meth(['One ' + tex`L_i` + ' for every point. Three points, three L.', 'Top of ' + tex`L_i` + ': x minus <b>every other</b> node.', 'Bottom: ' + tex`x_i` + ' minus the same nodes, in the same order.', 'Multiply by its ' + tex`y_i` + ' and add all.', 'Check: at any x, ' + tex`L_0+L_1+\cdots=1` + '.'],
          ['لكل نقطة ' + tex`L_i` + ' واحدة. تلات نقط يعني تلات L.', 'بسط ' + tex`L_i` + ': الـ x ناقص <b>كل النقط التانية</b>.', 'المقام: ' + tex`x_i` + ' ناقص نفس النقط وبنفس الترتيب.', 'اضرب كل واحدة في ' + tex`y_i` + ' بتاعتها واجمع.', 'راجع: عند أي x لازم ' + tex`L_0+L_1+\cdots=1` + '.'])}
          ${ex(t('Two points: a straight line', 'نقطتين: خط مستقيم'), [texd`P_1(x)=\frac{x-x_1}{x_0-x_1}y_0+\frac{x-x_0}{x_1-x_0}y_1`], true)}
          ${watch('At ' + tex`x_i` + ' itself ' + tex`L_i=1` + ' and the others are 0. So the polynomial <b>must</b> give back every y of the table: test one.', 'عند ' + tex`x_i` + ' نفسها ' + tex`L_i=1` + ' والباقيين صفر. يعني الـ polynomial <b>لازم</b> يرجّع كل y في الجدول: جرّب واحدة.')}`, t('D. Lagrange', 'مسألة D: استيفاء Lagrange')),
        page(html`
          ${h2('D1. A value, weight by weight', 'مسألة D1. قيمة، وزن ورا وزن')}
          ${solve('d1',
            F('22/23', '2022/23 v1', 'Q2 a', 'x: 0, 1, 2, 5 and f: 2, 3, 12, 14. Find f(3).', lgRows([0, 1, 2, 5], [[2, '2'], [3, '3'], [12, '12'], [14, '14']], 3, 5), ['f(3) = 21.7. The lecture’s table ends with 147 and gives 35: another question ‡.', 'الناتج <bdi dir="ltr">f(3) = 21.7</bdi>. مثال المحاضرة آخره 147 وبيطلّع 35، وده سؤال تاني ‡.'], 20),
            F('20/21', '2020/21', 'Q4', t(tex`f(x)=\frac1x` + ' at x = 2, 2.75, 4. Find f(3).', 'الدالة ' + tex`f(x)=\frac1x` + ' عند <bdi dir="ltr">x = 2, 2.75, 4</bdi>. هات <bdi dir="ltr">f(3)</bdi>.'), lgRows([2, 2.75, 4], [[1 / 2, '1/2'], [4 / 11, '4/11'], [1 / 4, '1/4']], 3, 5), ['f(3) = 29/88 = 0.32955. The true value is 1/3 = 0.33333.', 'الناتج <bdi dir="ltr">f(3) = 29/88 = 0.32955</bdi>. والقيمة الحقيقية <bdi dir="ltr">1/3 = 0.33333</bdi>.'], 20),
            V('Points (1, 2), (2, 3), (4, 11). Find f(3).', lgRows([1, 2, 4], [[2, '2'], [3, '3'], [11, '11']], 3, 5), ['f(3) = 6. The polynomial is ' + tex`x^2-2x+3` + '.', 'الناتج <bdi dir="ltr">f(3) = 6</bdi>. والـ polynomial هو ' + tex`x^2-2x+3` + '.'], 20))}`),
        page(html`
          ${h2('D2. The polynomial itself', 'مسألة D2. الـ polynomial نفسه')}
          ${prob('d2',
            { n: '22/23b', from: from('2022/23 v2', 'Q2 b, and 4 papers as a choice'), q: 'Through (2, 4) and (5, 1). The papers print (2.4), (5.1).', s: [st('Two weights.', 'وزنين.', texd`L_0=\frac{x-5}{2-5},\qquad L_1=\frac{x-2}{5-2}`), st('Times y, and add.', 'اضرب في y واجمع.', texd`P=4\cdot\frac{5-x}{3}+1\cdot\frac{x-2}{3}=\frac{18-3x}{3}`), st('Test it: P(2) = 4 and P(5) = 1.', 'جرّبه: <bdi dir="ltr">P(2) = 4</bdi> و <bdi dir="ltr">P(5) = 1</bdi>.', texd`P(x)=-x+6`)] },
            { n: '23/24', from: from('2023/24', 'Q1, choice'), q: 'Through (0, 0), (1, 1), (3, 0).', s: [st('Two y values are 0, so only ' + tex`L_1` + ' is needed.', 'فيه اتنين y بصفر، يبقى محتاج ' + tex`L_1` + ' بس.', texd`L_1=\frac{(x-0)(x-3)}{(1-0)(1-3)}=\frac{x^2-3x}{-2}`), st('Times 1.', 'اضرب في 1.', texd`P(x)=\tfrac12(3x-x^2)`)] },
            { n: '20/21', from: from('2020/21', 'Q4'), q: tex`f(x)=\frac1x` + ' at x = 2, 2.75, 4.', s: [st('The three weights.', 'التلات أوزان.', texd`L_0=\frac{(x-2.75)(x-4)}{1.5},\ \ L_1=\frac{(x-2)(x-4)}{-0.9375}`, texd`L_2=\frac{(x-2)(x-2.75)}{2.5}`), st('Times 1/2, 4/11, 1/4, and collect.', 'اضرب في <bdi dir="ltr">1/2, 4/11, 1/4</bdi> واجمع.', texd`P(x)=\frac{x^2}{22}-\frac{35x}{88}+\frac{49}{44}`)] },
            { n: '22/23', from: from('2022/23 v1', 'Q2 a'), q: 'x: 0, 1, 2, 5 and f: 2, 3, 12, 14.', s: [st('The four bottoms.', 'المقامات الأربعة.', texd`-10,\quad4,\quad-6,\quad60`), st('Times y, open and collect.', 'اضرب في y وفك واجمع.', texd`P=-\tfrac{73}{60}x^3+\tfrac{153}{20}x^2-\tfrac{163}{30}x+2`), st('It gives f(3) = 21.7 too.', 'وبيدّي نفس الناتج: <bdi dir="ltr">f(3) = 21.7</bdi>.')] })}`),

        page(html`
          ${h2('E. Bisection: the recipe', 'مسألة E. الـ bisection: الوصفة')}
          ${meth(['No interval? Try 0, 1, 2 until f changes sign.', 'First row: a, b, ' + tex`p=\frac{a+b}2` + ', f(p).', 'f(p) has the sign of f(a)? Then <b>a becomes p</b>. Otherwise <b>b becomes p</b>.', 'Repeat as many times as the question says.', 'Answer: the last p.'],
          ['مفيش فترة؟ جرّب 0 و 1 و 2 لحد ما إشارة f تتغير.', 'أول سطر: a و b و ' + tex`p=\frac{a+b}2` + ' و ' + b('f(p)') + '.', 'لو إشارة ' + b('f(p)') + ' زي ' + b('f(a)') + ' يبقى <b>a بتبقى p</b>، غير كده <b>b بتبقى p</b>.', 'كرر على قد العدد اللي في السؤال.', 'الإجابة هي آخر p.'])}
          ${ex(t('How many steps?', 'كام خطوة؟'), [t('For an error of ' + tex`\varepsilon` + ':', 'عشان خطأ ' + tex`\varepsilon` + ':'), texd`n\ge\frac{\ln\frac{b-a}{\varepsilon}}{\ln2}`, t('On [1, 2] with ' + tex`\varepsilon=10^{-3}` + ': 9.97, so n = 10.', 'على ' + b('[1, 2]') + ' والخطأ ' + tex`10^{-3}` + ': الناتج 9.97، يبقى ' + b('n = 10') + '.')], true)}
          ${watch('You need only the <b>sign</b> of f(p), but write its value: it is part of the table.', 'إنت محتاج <b>إشارة</b> ' + b('f(p)') + ' بس، لكن اكتب قيمتها برضه عشان جزء من الجدول.')}`, t('E. Bisection', 'مسألة E: الـ bisection')),
        page(html`
          ${h2('E1. Halve it', 'مسألة E1. نصّفها')}
          ${solve('e1',
            F('25/26', '2025/26', 'Q2 b', t(tex`x^3-x-1=0` + ', 3 iterations', 'المعادلة ' + tex`x^3-x-1=0` + '، تلات خطوات'), biRows(x => x ** 3 - x - 1, 1, 2, 3, x => 'p³ − p − 1'), ['1.5, 1.25, <b>1.375</b>. The true root is 1.324718.', 'النواتج 1.5 و 1.25 و <b>1.375</b>. والجذر الحقيقي 1.324718.'], 18),
            F('22/23', '2022/23 v1', 'Q2 b', t(tex`x^3-x-2=0` + ' on [1, 2], 2 decimals', 'المعادلة ' + tex`x^3-x-2=0` + ' على ' + b('[1, 2]') + '، رقمين عشريين'), biRows(x => x ** 3 - x - 2, 1, 2, 6, x => 'p³ − p − 2'), ['Two more steps, 1.5234375 and 1.51953125, both round to <b>1.52</b>. The root is 1.521380.', 'كمان خطوتين: 1.5234375 و 1.51953125، والاتنين بيتقربوا لـ <b>1.52</b>. والجذر 1.521380.'], 18),
            V(t(tex`x^2+x-3=0` + ' on [1, 2], 4 iterations', 'المعادلة ' + tex`x^2+x-3=0` + ' على ' + b('[1, 2]') + '، أربع خطوات'), biRows(x => x * x + x - 3, 1, 2, 4, x => 'p² + p − 3'), ['The last p is 1.3125. The root is 1.302776.', 'آخر p هي 1.3125. والجذر 1.302776.'], 18))}`),
        page(html`
          ${h2('F. Gauss-Seidel: the recipe', 'مسألة F. ' + GSn + ': الوصفة')}
          ${meth(['Solve equation 1 for ' + tex`x_1` + ', equation 2 for ' + tex`x_2` + ', equation 3 for ' + tex`x_3` + '.', 'Start from zeros unless the question gives another start.', 'Find ' + tex`x_1` + ' and <b>use it at once</b> in ' + tex`x_2` + '; use both in ' + tex`x_3` + '.', 'Next iteration: the same three lines with the newest numbers.', 'Stop at the number of iterations asked.'],
          ['طلّع ' + tex`x_1` + ' من المعادلة الأولى و ' + tex`x_2` + ' من التانية و ' + tex`x_3` + ' من التالتة.', 'ابدأ بأصفار، إلا لو السؤال مديك بداية.', 'هات ' + tex`x_1` + ' و<b>استخدمها على طول</b> في ' + tex`x_2` + '، والاتنين في ' + tex`x_3` + '.', 'اللفة اللي بعدها: نفس التلات سطور بأحدث أرقام.', 'وقف عند عدد اللفات المطلوب.'])}
          ${ex(t('Will it converge?', 'هتوصل للحل؟'), [t('Yes if every diagonal number is bigger than the <b>sum</b> of the others in its row (sizes, no signs). Enough, but not necessary.', 'أيوه لو كل رقم على القطر أكبر من <b>مجموع</b> الباقيين في صفه (من غير إشارات). شرط كافي، بس مش لازم.')], true)}
          ${watch('Moving a term changes its sign: ' + tex`-x_1+10x_2-2x_3=7` + ' becomes ' + tex`x_2=\frac{7+x_1+2x_3}{10}` + '.', 'لما تنقل حد إشارته بتتغير: ' + tex`-x_1+10x_2-2x_3=7` + ' بتبقى ' + tex`x_2=\frac{7+x_1+2x_3}{10}` + '.')}`, t('F. Gauss-Seidel', 'مسألة F: طريقة Gauss-Seidel')),
        page(html`
          ${h2('F1. The essay', 'مسألة F1. المقالي')}
          ${solve('f1',
            F('20/21', '2020/21', 'Q2', tG20, sysRows(G20, g20, true, 3, 6), ['Row 1 is also the question of Final 2025/26. The exact solution: 0.99579, 0.95789, 0.79158.', 'أول سطر هو كمان سؤال فاينل <bdi>2025/26</bdi>. والحل الصح: <bdi dir="ltr">0.99579, 0.95789, 0.79158</bdi>.'], 20),
            V(tSO, sysRows(SO, so, true, 3, 6), ['It is walking to (1, 1, 1). Check: 8 + 1 − 1 = 8.', 'رايحة على <bdi dir="ltr">(1, 1, 1)</bdi>. راجع: <bdi dir="ltr">8 + 1 − 1 = 8</bdi>.'], 20))}`),
        page(html`
          ${h2('F2. The systems of the choices', 'مسألة F2. أنظمة الاختياري')}
          ${solve('f2',
            F('25/26', '2025/26', 'Q1 · 8 + 9', eqs(tex`10x_1+x_2+2x_3=44`, tex`2x_1+10x_2+x_3=51`, tex`x_1+2x_2+10x_3=61`), sysRows([[10, 1, 2], [2, 10, 1], [1, 2, 10]], [44, 51, 61], true, 2, 5), ['Row 1: 4.4, 4.22, <b>4.816</b>. The paper prints 4.861.', 'أول سطر: <bdi dir="ltr">4.4, 4.22, 4.816</bdi>. والورقة طابعة آخر رقم 4.861.'], 20),
            F('23/24', '2023/24', 'Q1', eqs(tex`45x_1+2x_2+3x_3=58`, tex`-3x_1+22x_2+2x_3=47`, tex`5x_1+x_2+20x_3=67`), sysRows([[45, 2, 3], [-3, 22, 2], [5, 1, 20]], [58, 47, 67], true, 2, 5), ['Both rows were asked. The solution is close to (1, 2, 3).', 'السطرين اتسألوا. والحل قريب من <bdi dir="ltr">(1, 2, 3)</bdi>.'], 20),
            F('20/21', '2020/21', 'Q1; row 1 in 2022/23 v1', eqs(tex`3x_1-x_2+x_3=1`, tex`3x_1+6x_2+2x_3=0`, tex`3x_1+3x_2+7x_3=4`), sysRows([[3, -1, 1], [3, 6, 2], [3, 3, 7]], [1, 0, 4], true, 3, 6), ['Rows 1 and 3 were asked. Row 3 starts with 0.052910; the paper prints 0.5291.', 'السطر الأول والتالت اتسألوا. والتالت أوله 0.052910، والورقة طابعاه 0.5291.'], 20))}`),
        page(html`
          ${h2('G. Jacobi: the recipe', 'مسألة G. الـ Jacobi: الوصفة')}
          ${meth(['Same three lines as Gauss-Seidel: each unknown alone.', '<b>Freeze</b> the old row. All three new values come from it.', 'So row 1 from zeros is simply ' + tex`\frac{b_1}{a_{11}},\ \frac{b_2}{a_{22}},\ \frac{b_3}{a_{33}}` + '.', 'Write the new row, then freeze it and repeat.'],
          ['نفس التلات سطور بتوع ' + GSn + ': كل مجهول لوحده.', '<b>جمّد</b> السطر القديم. التلات قيم الجداد كلهم منه.', 'يعني أول سطر من الأصفار هو ' + tex`\frac{b_1}{a_{11}},\ \frac{b_2}{a_{22}},\ \frac{b_3}{a_{33}}` + ' وبس.', 'اكتب السطر الجديد، وجمّده، وكرر.'])}
          ${ex(t('Two assumptions of the method', 'شرطين للطريقة'), [t('The system has one solution, and no zero on the main diagonal. If there is a zero, reorder the equations.', 'النظام ليه حل واحد، ومفيش صفر على القطر الرئيسي. ولو فيه صفر رتّب المعادلات تاني.')], true)}
          ${hand('Jacobi reads yesterday’s newspaper; Gauss-Seidel reads the live feed. (Our picture.)', 'الـ Jacobi بيقرا جرنال امبارح، و ' + GSn + ' متابع اللايف. (التشبيه من عندنا.)')}`, t('G. Jacobi', 'مسألة G: طريقة Jacobi')),
        page(html`
          ${h2('G1. Two iterations', 'مسألة G1. لفتين')}
          ${solve('g1',
            F('22/23b', '2022/23 v2', 'Q2 a', tJ22, sysRows(J22, j22, false, 2, 4), ['−0.2000, 0.2222, −0.4286 then 0.1460, 0.2032, −0.5175. The same system is a choice in 2021/22 and 2020/21.', 'اللفتين: ' + b('−0.2000, 0.2222, −0.4286') + ' وبعدها ' + b('0.1460, 0.2032, −0.5175') + '. ونفس النظام اختياري في <bdi>2021/22</bdi> و <bdi>2020/21</bdi>.'], 20),
            F('25/26', '2025/26', 'Q1; also 2023/24, 2022/23 v1', eqs(tex`4x_1-x_2=3`, tex`-x_1+4x_2-x_3=2`, tex`-x_2+4x_3=3`), sysRows([[4, -1, 0], [-1, 4, -1], [0, -1, 4]], [3, 2, 3], false, 2, 4), ['0.75, 0.5, 0.75 then 0.875 three times. This system came in three finals.', 'الأول ' + b('0.75, 0.5, 0.75') + ' وبعدها 0.875 تلات مرات. والنظام ده جه في تلات فاينالات.'], 20),
            V(tSO, sysRows(SO, so, false, 2, 4), ['Compare row 2 with Gauss-Seidel on page F1: that one is closer to (1, 1, 1).', 'قارن السطر التاني بـ ' + GSn + ' في F1: هناك أقرب لـ ' + b('(1, 1, 1)') + '.'], 20))}`),

        page(html`
          ${h2('H. Runge-Kutta: formulas first', 'مسألة H. ' + RKn + ': القوانين الأول')}
          ${ex(t('Order two', 'الدرجة التانية'), [texd`k_1=h\,f(x_n,\,y_n),\qquad k_2=h\,f(x_n+h,\,y_n+k_1)`, texd`y_{n+1}=y_n+\tfrac12(k_1+k_2)`], true)}
          ${ex(t('Order four', 'الدرجة الرابعة'), [texd`k_1=h\,f(x_n,\,y_n)`, texd`k_2=h\,f\!\left(x_n+\tfrac h2,\ y_n+\tfrac{k_1}2\right)`, texd`k_3=h\,f\!\left(x_n+\tfrac h2,\ y_n+\tfrac{k_2}2\right)`, texd`k_4=h\,f(x_n+h,\,y_n+k_3)`, texd`y_{n+1}=y_n+\tfrac16(k_1+2k_2+2k_3+k_4)`], true)}
          ${p('The h is <b>inside</b> every k here, so the last line has no h.', 'الـ h هنا <b>جوه</b> كل k، عشان كده آخر سطر مفيهوش h.')}`, t('H. Runge-Kutta', 'مسألة H: طريقة Runge-Kutta')),
        page(html`
          ${h2('H1. One step at a time', 'مسألة H1. خطوة خطوة')}
          ${p('No paper asked for numbers, only for the formulas. This example is ours: ' + tex`y'=x+y,\ y(0)=1,\ h=0.1` + '.', 'مفيش ورقة طلبت أرقام، القوانين بس. والمثال ده من عندنا: ' + tex`y'=x+y,\ y(0)=1,\ h=0.1` + '.')}
          ${solve('h1',
            { n: 'RK2', from: t('Our example, order two', 'مثال من عندنا، الدرجة التانية'), q: '', rows: rkRows((x, y) => x + y, 0, 1, 0.1, 2, 2, 6, (x, y) => x + ' + ' + y), end: ['y(0.2) = 1.24205. The exact value is 1.242806.', 'الناتج <bdi dir="ltr">y(0.2) = 1.24205</bdi>. والقيمة الصح 1.242806.'] },
            { n: 'RK4', from: t('Our example, order four', 'مثال من عندنا، الدرجة الرابعة'), q: '', rows: rkRows((x, y) => x + y, 0, 1, 0.1, 4, 1, 6, (x, y) => x + ' + ' + y), end: ['y(0.1) = 1.110342, all six decimals right. Euler gives 1.1.', 'الناتج <bdi dir="ltr">y(0.1) = 1.110342</bdi>، والست أرقام صح. وطريقة Euler بتدّي 1.1.'] },
            { n: t('ours', 'تاني'), from: t('Our variant, order two', 'تدريب من عندنا، الدرجة التانية'), q: tex`y'=x-y,\ y(0)=2,\ h=0.2`, rows: rkRows((x, y) => x - y, 0, 2, 0.2, 2, 1, 6, (x, y) => x + ' − ' + y), end: ['y(0.2) = 1.66. The slope is negative, so y goes down.', 'الناتج <bdi dir="ltr">y(0.2) = 1.66</bdi>. الميل سالب، فالـ y بتنزل.'] })}`),
        page(html`
          ${h2('I. Errors: four answers from two numbers', 'مسألة I. الأخطاء: أربع إجابات من رقمين')}
          ${solve('i1',
            F('22/23', '2022/23 v1', 'Q1, and Lecture 1', 'x = 59.5 (true), ' + tex`x_a=59.7`, [row('e', [N(-0.2, 3, 1e-6)], ['True minus approximate, with its sign.', 'الحقيقي ناقص التقريبي، بإشارته.'], 'e = 59.5 − 59.7'), row('δ', [N(0.2, 3, 1e-6)], ['The same without the sign.', 'نفس الرقم من غير إشارة.'], 'δ = |−0.2|'), row('εₜ %', [N(0.2 / 59.5 * 100, 4, 6e-4)], ['Divide by the true value, times 100.', 'اقسم على الحقيقي، واضرب في 100.'], '0.2 / 59.5 × 100'), row('εₐ %', [N(0.2 / 59.7 * 100, 4, 6e-4)], ['Divide by the approximate value.', 'اقسم على التقريبي.'], '0.2 / 59.7 × 100')], ['The paper asked for δ = 0.2.', 'الورقة طلبت δ بس، وهو 0.2.'], 50),
            F('25/26', '2025/26', 'Q1; also 2021/22, 2020/21', 'exact 4.567, numerical 3.476', [row('δ', [N(1.091, 4, 1e-6)], ['Subtract.', 'اطرح.'], '4.567 − 3.476'), row('εₜ %', [N(1.091 / 4.567 * 100, 3, 6e-3)], ['Not asked, but worth one line.', 'مش مطلوب، بس تمرين سطر.'], '1.091 / 4.567 × 100')], ['1.091 came in three finals.', 'الـ 1.091 جه في تلات فاينالات.'], 50),
            F('23/24', '2023/24', 'Q1', 'exact 4.324, numerical 2.547', [row('δ', [N(1.777, 4, 1e-6)], ['Subtract.', 'اطرح.'], '4.324 − 2.547')], ['1.777.', 'الناتج 1.777.'], 50),
            V('true value 8, approximation 8.05', [row('e', [N(-0.05, 3, 1e-6)], ['With its sign.', 'بإشارته.'], '8 − 8.05'), row('δ', [N(0.05, 3, 1e-6)], ['Without it.', 'من غيرها.'], '|−0.05|'), row('εₜ %', [N(0.625, 4, 6e-4)], ['Over the true value.', 'على الحقيقي.'], '0.05 / 8 × 100'), row('εₐ %', [N(0.05 / 8.05 * 100, 4, 6e-4)], ['Over the approximate value.', 'على التقريبي.'], '0.05 / 8.05 × 100')], ['The two relative errors are close, never the same.', 'النسبيين قريبين من بعض، بس مش زي بعض.'], 50))}
          ${watch('Which number is the true one? "Exact" and "true" are x. "Numerical", "measured" and "approximate" are ' + tex`x_a` + '.', 'مين الحقيقي؟ كلمة exact أو true يعني x. وكلمة numerical أو measured أو approximate يعني ' + tex`x_a` + '.')}`, t('I. Errors', 'مسألة I: الأخطاء')),

        /* ── traps and misprints ── */
        page(html`
          ${h1('Eight mistakes that repeat to the last row', 'تمن غلطات بتكمل معاك لآخر سطر')}
          ${kn(['Jacobi with a <b>new</b> value inside: you are doing Gauss-Seidel.', 'Gauss-Seidel with an <b>old</b> value: you are doing Jacobi.', 'Dividing before you add: divide the <b>whole</b> bracket by ' + tex`a_{ii}` + '.', 'Newton-Raphson with ' + tex`\frac{f'}{f}` + ': f is on <b>top</b>.', 'Bisection: keeping the half where both ends have the same sign.', 'Backward formula with the top differences, or with ' + tex`p-1` + '.', 'Simpson with 2 and 4 exchanged: the <b>odd</b> positions take 4.', 'Trapezoidal with ' + tex`h` + ' instead of ' + tex`\frac h2` + '.'],
          ['قيمة <b>جديدة</b> جوه Jacobi: كده بقت ' + GSn + '.', 'قيمة <b>قديمة</b> جوه ' + GSn + ': كده بقت Jacobi.', 'القسمة قبل الجمع: اقسم القوس <b>كله</b> على ' + tex`a_{ii}` + '.', 'الكسر مقلوب في ' + NRn + ': الـ f هي اللي <b>فوق</b>.', 'في الـ bisection: تسيب النص اللي طرفيه نفس الإشارة.', 'قانون backward بالفروق اللي فوق، أو بـ ' + tex`p-1` + '.', 'الـ 2 والـ 4 متبدلين في Simpson: الأماكن <b>الفردي</b> بتاخد 4.', 'الـ trapezoidal بـ ' + tex`h` + ' بدل ' + tex`\frac h2` + '.'])}
          ${hand('one bad row 1 poisons every row below it: check it twice', 'أول سطر غلط بيبوّظ كل اللي تحته: راجعه مرتين', true)}`, t('Traps and misprints', 'الفخاخ وغلطات الطباعة')),
        page(html`
          ${h2('Misprinted numbers, true values', 'أرقام مطبوعة غلط والقيمة الصح')}
          ${p('No official key exists. We solved every item again; these are the ones where the paper itself is wrong.', 'مفيش مفتاح إجابة رسمي. حلينا كل سؤال تاني، ودي الأسئلة اللي الورقة نفسها غلطانة فيها.')}
          <${TB} head=${true} cols="minmax(0,1.5fr) minmax(0,1fr) minmax(0,1fr)" rows=${[[t('final · item', 'الفاينل والسؤال'), t('printed', 'المطبوع'), t('true', 'الصح')],
            [b('2025/26 · 8'), tex`x_3=4.861`, tex`4.816`], [b('2022/23 v1 · 4'), tex`x_2=0.166667`, tex`-0.166667`], [b('2021/22 · 15'), tex`x_3=3.35`, tex`3.3969`], [b('2020/21 · 2'), tex`x_2=-1.6667`, tex`-0.16667`], [b('2020/21 · 19'), tex`x_1=0.5291`, tex`0.05291`], [t('most papers', 'أغلب الورق'), t('points (2.4), (5.1)', 'النقط ' + b('(2.4), (5.1)')), b('(2, 4), (5, 1)')]]} />
          ${hand('in all of them one option still fits better than the others: pick it and write the true value beside it', 'في كلهم فيه اختيار أقرب من الباقي: اختاره، واكتب القيمة الصح جنبه')}`),
        page(html`
          ${h2('Questions with no perfect option', 'أسئلة مفيهاش اختيار مظبوط')}
          ${kn(['<b>2023/24 · 2, Runge-Kutta 4</b>: option b prints ' + tex`k_1+2k_2+k_3` + '. The right sum is ' + tex`k_1+2k_2+2k_3+k_4` + '. b is the only one with ' + tex`\frac16` + ' and ' + tex`y_n` + '.',
            '<b>2021/22 · 10, Gauss-Seidel</b>: the true row is 0.9, 0.79, 0.758. Option b, 0.9, 0.7, 0.6, is Jacobi’s first row; only its ' + tex`x_1` + ' is right.',
            '<b>2020/21 · 11</b>, ' + tex`x^2-3` + ', ' + tex`x_0=1` + ': "subsequent estimate" is ' + tex`x_1=2` + '. But 1.732143 (' + tex`x_3` + ') is an option too.',
            '<b>2022/23 v1 · 15</b>: "first three iterations" means the three unknowns of <b>iteration 1</b>: 0.75, 0.5, 0.75.'],
          ['سؤال <b>' + b('2023/24 · 2') + ' عن RK4</b>: اختيار b مطبوع ' + tex`k_1+2k_2+k_3` + ' والمجموع الصح ' + tex`k_1+2k_2+2k_3+k_4` + '. بس b هو الوحيد اللي فيه ' + tex`\frac16` + ' و ' + tex`y_n` + '.',
            'سؤال <b>' + b('2021/22 · 10') + ' عن ' + GSn + '</b>: السطر الصح ' + b('0.9, 0.79, 0.758') + '. واختيار b ' + b('(0.9, 0.7, 0.6)') + ' هو أول سطر Jacobi، والـ ' + tex`x_1` + ' بس هي اللي صح.',
            'سؤال <b>' + b('2020/21 · 11') + '</b>، ' + tex`x^2-3` + ' و ' + tex`x_0=1` + ': الـ "subsequent estimate" هي ' + tex`x_1=2` + '. بس 1.732143 (وهي ' + tex`x_3` + ') موجودة كمان.',
            'سؤال <b>' + b('2022/23 v1 · 15') + '</b>: كلمة "first three iterations" قصدها التلات مجاهيل في <b>أول لفة</b>: ' + b('0.75, 0.5, 0.75') + '.'])}
          <${Box} kind="relax">${S('If it happens to you: solve first, then choose the nearest option and leave one line that shows your value. (Our advice.)', 'لو حصلت معاك: حل الأول، واختار الأقرب، وسيب سطر يبيّن القيمة اللي طلعت معاك. (نصيحة من عندنا.)')}</${Box}>`),
        page(html`
          ${h2('Data the paper forgot', 'معلومات الورقة نسيتها')}
          <${TB} head=${true} cols="112px minmax(0,1fr)" rows=${[[t('final', 'الفاينل'), t('missing, and what to use', 'الناقص، وتستخدم إيه')],
            [b('2025/26 Q2 b'), t('no interval for the bisection: [1, 2] from a sign table', 'مفيش فترة للـ bisection: من جدول الإشارات ' + b('[1, 2]'))], [b('2023/24 Q2 b'), t('no interval for Newton-Raphson: [0, 1], ' + tex`x_0=0.5`, 'مفيش فترة لـ ' + NRn + ': ' + b('[0, 1]') + ' و ' + tex`x_0=0.5`)],
            [b('2022/23 v1 Q2 b'), t('no number of iterations: stop when two answers give the same 2 decimals', 'مفيش عدد لفات: وقف لما إجابتين يدّوا نفس الرقمين العشريين')], [t('Simpson', 'سؤال Simpson'), t('often no n of its own: take n = 4 from the trapezoidal part', 'غالبًا من غير n: خد ' + b('n = 4') + ' من جزء الـ trapezoidal')], [t('sin, cos', 'الـ sin والـ cos'), t('radians, even if the paper does not say it', 'استخدم radians حتى لو الورقة ماقالتش')]]} />
          ${watch('Write what you assumed in one line: "f(1) is negative and f(2) positive, so the interval is [1, 2]". Then nobody can ask where it came from.', 'اكتب اللي فرضته في سطر: "' + b('f(1)') + ' سالبة و ' + b('f(2)') + ' موجبة، يبقى الفترة ' + b('[1, 2]') + '". كده محدش يسألك جبتها منين.')}`),
        /* ── the course, lecture by lecture ── */
        page(html`
          ${know(1)}
          ${kn(['Error ' + tex`e=x-x_a` + ' keeps the sign; ' + tex`\delta=|x-x_a|` + ' does not.', 'True value unknown? Compare with the previous answer: ' + tex`\epsilon_a=\frac{\text{present}-\text{previous}}{\text{present}}` + '.',
            '<b>Round-off</b>: the machine stores few digits, ' + tex`\frac13\approx0.3333` + '.', '<b>Truncation</b>: a mathematical process cut short: few terms, few strips.', tex`|\epsilon_a|\le0.5\times10^{2-m}\,\%` + ' gives at least m correct significant digits. 0.0695% gives 2.'],
          ['الخطأ ' + tex`e=x-x_a` + ' بإشارته، والـ ' + tex`\delta=|x-x_a|` + ' من غيرها.', 'القيمة الصح مش معروفة؟ قارن باللي قبلها: ' + tex`\epsilon_a=\frac{\text{present}-\text{previous}}{\text{present}}` + '.',
            'الـ <b>round-off</b>: الآلة بتخزن أرقام قليلة، زي ' + tex`\frac13\approx0.3333` + '.', 'الـ <b>truncation</b>: عملية رياضية اتقطعت بدري: حدود قليلة أو شرايح قليلة.', 'لو ' + tex`|\epsilon_a|\le0.5\times10^{2-m}\,\%` + ' يبقى عندك m رقم معنوي صح على الأقل. والـ 0.0695% بتدّي 2.'])}
          ${box('pencil', html`${S('Round-off (R) or truncation (T)?', 'الخطأ round-off (R) ولا truncation (T)؟')}<${Sort} id="s-err" bins=${[['R', 'round-off'], ['T', 'truncation']]} items=${[[t('0.333333 stored for ' + tex`\frac13`, 'تخزين 0.333333 مكان ' + tex`\frac13`), 0], [t('three terms of the series of ' + tex`e^x`, 'تلات حدود بس من متسلسلة ' + tex`e^x`), 1]]} />`)}`, sec(1)),
        page(html`${rq('r-l1', [1, /^Theabsoluteerror,δ/], [1, /^Ifwehavetheexactsolution=4\.567/], [1, /^Theroundingofthenumber0\.12345/])}`),

        page(html`
          ${know(2)}
          ${kn(['Jacobi solves a system of <b>linear</b> equations by repeating, not by elimination.', 'It assumes one solution and <b>no zero</b> on the main diagonal.', 'Matrix form: ' + tex`x^{(k)}=Tx^{(k-1)}+c` + ' with ' + tex`T=D^{-1}(L+U)` + ' and ' + tex`c=D^{-1}b` + '.', 'First iteration from zeros: every ' + tex`x_i=\frac{b_i}{a_{ii}}` + '.', 'Stop when ' + tex`\frac{\|x^{(k)}-x^{(k-1)}\|_\infty}{\|x^{(k)}\|_\infty}` + ' is below the tolerance. The norm is the <b>largest</b> size in the vector.'],
          ['الـ Jacobi بتحل نظام معادلات <b>خطية</b> بالتكرار، مش بالحذف.', 'بتفترض حل واحد و<b>مفيش صفر</b> على القطر الرئيسي.', 'شكل المصفوفات: ' + tex`x^{(k)}=Tx^{(k-1)}+c` + ' وفيها ' + tex`T=D^{-1}(L+U)` + ' و ' + tex`c=D^{-1}b` + '.', 'أول لفة من الأصفار: كل ' + tex`x_i=\frac{b_i}{a_{ii}}` + '.', 'وقف لما ' + tex`\frac{\|x^{(k)}-x^{(k-1)}\|_\infty}{\|x^{(k)}\|_\infty}` + ' يبقى أقل من الـ tolerance. والـ norm هنا <b>أكبر</b> رقم في الـ vector من غير إشارة.'])}
          ${ex(t('One line of the matrix form', 'سطر من شكل المصفوفات'), [t(tex`10x_1-x_2=9` + ' gives the row ' + tex`0,\ 0.1,\ 0` + ' in T and 0.9 in c.', 'المعادلة ' + tex`10x_1-x_2=9` + ' بتدّي صف ' + tex`0,\ 0.1,\ 0` + ' في T و 0.9 في c.')])}
          ${watch('The number in brackets above x is the iteration, not a power.', 'الرقم اللي بين قوسين فوق x هو رقم اللفة، مش أس.')}`, sec(2)),
        page(html`${rq('r-l2', [2, /^WhatisthemainpurposeoftheJacobi/], [2, /^ThefirstiterationoftheJacobiformulaforx3/])}`),

        page(html`
          ${know(3)}
          ${kn(['An improvement of Jacobi: the newest values enter <b>in the same iteration</b>.', 'In iteration 2, ' + tex`x_2^{(2)}` + ' uses ' + tex`x_1^{(2)}` + ' (new) and ' + tex`x_3^{(1)}` + ' (old).', 'Usually faster: the lecture’s system of four unknowns takes 5 iterations, Jacobi 10.', '<b>Strict diagonal dominance</b> in every row means both methods converge from any start.', 'It is a <b>sufficient</b> condition: without it the method may still converge.'],
          ['تحسين لـ Jacobi: أحدث القيم بتدخل <b>في نفس اللفة</b>.', 'في اللفة التانية ' + tex`x_2^{(2)}` + ' بتستخدم ' + tex`x_1^{(2)}` + ' الجديدة و ' + tex`x_3^{(1)}` + ' القديمة.', 'غالبًا أسرع: نظام المحاضرة بأربع مجاهيل خد 5 لفات، و Jacobi خدت 10.', 'لو كل صف فيه <b>diagonal dominance</b> تام، الطريقتين بيوصلوا من أي بداية.', 'الشرط ده <b>كافي</b>: من غيره ممكن برضه توصل.'])}
          ${box('pencil', html`${S('Is the row strictly diagonally dominant? (Our numbers.)', 'الصف فيه diagonal dominance تام؟ (أرقام من عندنا.)')}<${Sort} id="s-dom" bins=${[['✓', 'dominant'], ['✗', 'not dominant']]} items=${[[t('row 1: ' + tex`10,\ -1,\ 2`, 'صف 1: ' + tex`10,\ -1,\ 2`), 0], [t('row 2: ' + tex`3,\ 5,\ 2`, 'صف 2: ' + tex`3,\ 5,\ 2`), 1], [t('row 3: ' + tex`1,\ -4,\ -7`, 'صف 3: ' + tex`1,\ -4,\ -7`), 0]]} />`)}`, sec(3)),
        page(html`${rq('r-l3', [3, /^Whichiterativemethodisconsideredanimprovement/], [3, /^ThefirstiterationoftheGauss-Seidelmethodforx1/])}`),

        page(html`
          ${know(4)}
          ${kn(['It comes from the first two terms of Taylor: ' + tex`0\approx f(x_0)+(x-x_0)f'(x_0)` + '.', 'The picture: go down the <b>tangent</b> to the x axis; that is the next x.', 'An <b>open</b> method: one start value, no interval kept.', 'Very fast near the root: the correct digits about double each step.', 'It fails when ' + tex`f'(x_n)=0` + ', and it may run away from a bad start.', 'No derivative? The course book has the secant method: two points instead of ' + tex`f'` + '.'],
          ['جاية من أول حدّين في Taylor: ' + tex`0\approx f(x_0)+(x-x_0)f'(x_0)` + '.', 'الصورة: انزل على <b>المماس</b> لحد محور x، والنقطة دي هي الـ x الجديدة.', 'طريقة <b>open</b>: قيمة بداية واحدة، ومفيش فترة محجوزة.', 'سريعة جدًا جنب الجذر: الأرقام الصح بتتضاعف تقريبًا كل خطوة.', 'بتقف لو ' + tex`f'(x_n)=0` + '، وممكن تهرب لو البداية وحشة.', 'مفيش مشتقة؟ كتاب المادة فيه secant: نقطتين بدل ' + tex`f'` + '.'])}
          ${watch('Simplify only if you are sure. For ' + tex`x^2-4` + ' the formula becomes ' + tex`x_{n+1}=\frac{x_n^2+4}{2x_n}` + ', and both forms give the same numbers.', 'بسّط بس لو متأكد. مع ' + tex`x^2-4` + ' القانون بيبقى ' + tex`x_{n+1}=\frac{x_n^2+4}{2x_n}` + '، والشكلين بيدّوا نفس الأرقام.')}`, sec(4)),
        page(html`${rq('r-l4', [4, /^Ifxnisthenthiterate/], [4, /^Thevalueofx0intheNewton-Raphson/])}`),

        page(html`
          ${know(5)}
          ${kn(['It rests on the <b>Intermediate Value Theorem</b>: f continuous and ' + tex`f(a)f(b)\lt0` + ' means a root between them.', 'Every step halves the interval, so it <b>always</b> converges.', 'It is slow: about 3 or 4 steps for one more decimal.', 'Error after n steps: at most ' + tex`\frac{b-a}{2^n}` + '.', 'The error of a step can go up: an early p may be nearer by luck.'],
          ['قايمة على <b>Intermediate Value Theorem</b>: لو f متصلة و ' + tex`f(a)f(b)\lt0` + ' يبقى فيه جذر بينهم.', 'كل خطوة بتنصّف الفترة، عشان كده <b>دايمًا</b> بتوصل.', 'بس بطيئة: حوالي 3 أو 4 خطوات لكل رقم عشري زيادة.', 'الخطأ بعد n خطوة: بالكتير ' + tex`\frac{b-a}{2^n}` + '.', 'الخطأ ممكن يزيد في خطوة: فيه p بدري بتبقى أقرب بالحظ.'])}
          ${rq('r-l5', [5, /^Forx3\+4x2−10=0on\[1,2\],f\(1\.5\)/])}`, sec(5)),
        page(html`
          ${know(6)}
          ${kn(['A fixed point: ' + tex`g(p)=p` + '. Write ' + tex`f(x)=0` + ' as ' + tex`x=g(x)` + ' and repeat ' + tex`x_{n+1}=g(x_n)` + '.', 'Converges when g stays in [a, b] and ' + tex`|g'(x)|\le k\lt1` + ' there. The smaller k, the faster.', 'The lecture’s ' + tex`x^3+4x^2-10=0` + ' from 1.5: one g runs away, one takes the root of a negative number, one is slow, one is fast, and Newton’s form is the fastest.'],
          ['الـ fixed point يعني ' + tex`g(p)=p` + '. اكتب ' + tex`f(x)=0` + ' على شكل ' + tex`x=g(x)` + ' وكرر ' + tex`x_{n+1}=g(x_n)` + '.', 'بتوصل لو g بتفضل جوه الفترة و ' + tex`|g'(x)|\le k\lt1` + ' فيها. وكل ما k أصغر تبقى أسرع.', 'مثال المحاضرة ' + tex`x^3+4x^2-10=0` + ' من 1.5: فيه g بتهرب، و g بتطلع جذر رقم سالب، و g بطيئة، و g سريعة، وشكل Newton أسرعهم.'])}
          ${solve('l6', G(t('Sheet 4', 'شيت 4'), 'Sheet 4 · fixed point', 'شيت 4', tex`x=\left(\frac{2x+5}{2}\right)^{1/3},\ x_0=1.5`, (() => { let x = 1.5; return [1, 2, 3].map(i => { const o = x; x = Math.cbrt((2 * x + 5) / 2); return row('x' + sb(i), [N(x, 4, 1.2e-4)], ['Put the last x in g.', 'حط آخر x في g.'], '((2 × ' + nm(o, 5) + ' + 5) / 2)^(1/3)'); }); })(), ['It settles at 1.6006, a root of ' + tex`2x^3-2x-5=0` + '.', 'بتستقر عند 1.6006، وده جذر ' + tex`2x^3-2x-5=0` + '.'], 40))}
          ${hand('no final we have asks it: read it once', 'مفيش فاينل معانا سأل فيه: اقراه مرة')}`, sec(6)),
        page(html`
          ${know(7)}
          ${kn(['Only for <b>equally spaced</b> x. That is where h comes from.', tex`\Delta y_0=y_1-y_0` + ' (forward) and ' + tex`\nabla y_n=y_n-y_{n-1}` + ' (backward) are the same numbers with two names.', 'n + 1 points give a polynomial of degree at most n.', 'Constant nth differences: the data is a polynomial of degree n.', tex`x_1=x_0+h` + ' and ' + tex`x_n=x_0+nh` + '.', 'Both formulas give the same polynomial when you use every difference.'],
          ['بس لما قيم x <b>مسافاتها متساوية</b>، ومن هنا جت h.', 'الـ ' + tex`\Delta y_0=y_1-y_0` + ' (forward) والـ ' + tex`\nabla y_n=y_n-y_{n-1}` + ' (backward) نفس الأرقام باسمين.', 'عدد ' + b('n + 1') + ' نقطة بيدّوا polynomial درجته n بالكتير.', 'لو الفروق رقم n ثابتة يبقى الجدول polynomial من الدرجة n.', 'الـ ' + tex`x_1=x_0+h` + ' والـ ' + tex`x_n=x_0+nh` + '.', 'القانونين بيدّوا نفس الـ polynomial لو استخدمت كل الفروق.'])}
          ${watch('p between 0 and 1 for a value in the first gap, between −1 and 0 for a value in the last gap. Anything else: wrong end of the table.', 'الـ p بين 0 و 1 لو القيمة في أول مسافة، وبين ' + b('−1') + ' و 0 لو في آخر مسافة. غير كده إنت ماسك الطرف الغلط.')}`, sec(7)),
        page(html`${rq('r-l7a', [7, /^InNewton'sforwardformulap=.*thevalueofx1/], [7, /^InNewton'sbackwarddifferenceformula,pisdefined/])}`),
        page(html`
          ${know(8)}
          ${kn(['Works for <b>any</b> spacing. No difference table, no p.', 'Each ' + tex`L_i` + ' is 1 at its own node and 0 at the others.', 'With n + 1 points the degree is at most n: two points give a line.', 'A new point changes <b>every</b> ' + tex`L_i` + '. With Newton you only add one term.', 'Same points, same polynomial: Lagrange and Newton must agree.', 'Lecture example, cos x with nodes 0, 0.6, 0.9: ' + tex`P_2(0.45)=0.898100` + ', error 0.002347.'],
          ['بتنفع مع <b>أي</b> مسافات. مفيش جدول فروق ومفيش p.', 'كل ' + tex`L_i` + ' بـ 1 عند نقطتها وبـ 0 عند الباقيين.', 'مع ' + b('n + 1') + ' نقطة الدرجة n بالكتير: نقطتين يعني خط.', 'نقطة جديدة بتغيّر <b>كل</b> الـ ' + tex`L_i` + '، إنما في Newton بتزوّد حد واحد.', 'نفس النقط يعني نفس الـ polynomial: الـ Lagrange و Newton لازم يتفقوا.', 'مثال المحاضرة، cos x عند ' + b('0, 0.6, 0.9') + ': الناتج ' + tex`P_2(0.45)=0.898100` + ' والخطأ 0.002347.'])}
          ${watch('Extrapolation (x outside the table) works on paper, but the error grows quickly.', 'الـ extrapolation (الـ x بره الجدول) بتمشي على الورق، بس الخطأ بيكبر بسرعة.')}`, sec(8)),
        page(html`${rq('r-l8', [8, /^ThelinearLagrange.*\|Exam2025\/26,Exam2023\/24$/], [8, /^ThelinearLagrangeinterpolatingpolynomialthatpassesthrough/])}`),

        page(html`
          ${know(9)}
          ${kn(['Trapezoidal: a straight line on each strip, any n. Error falls about 4 times when h is halved.', 'Simpson: a parabola on each <b>two</b> strips, so n is <b>even</b>. Error falls about 16 times.', 'A curve that bends upwards: the trapezoidal result is too <b>big</b>.', 'Simpson is in no deck of ours, but five finals ask it: we take it from the course book.', 'ODE: ' + tex`y'=f(x,y)` + ' with a start. Euler is Runge-Kutta of order one: ' + tex`y_{n+1}=y_n+hf(x_n,y_n)` + '.', 'RK2 uses two slopes, RK4 four, weights 1, 2, 2, 1 over 6.'],
          ['الـ trapezoidal: خط مستقيم على كل شريحة، وأي n. ولو نصّفت h الخطأ بيقل حوالي 4 مرات.', 'الـ Simpson: قطع مكافئ على كل <b>شريحتين</b>، فلازم n <b>زوجي</b>. والخطأ بيقل حوالي 16 مرة.', 'منحنى مقوّس لفوق: ناتج الـ trapezoidal بيطلع <b>أكبر</b>.', 'الـ Simpson مش موجودة في السلايدات اللي معانا، بس خمس فاينالات سألوها، فأخدناها من كتاب المادة.', 'الـ ODE: عندك ' + tex`y'=f(x,y)` + ' وبداية. و Euler هي ' + RKn + ' من الدرجة الأولى: ' + tex`y_{n+1}=y_n+hf(x_n,y_n)` + '.', 'الـ RK2 بميلين والـ RK4 بأربعة، وأوزانهم ' + b('1, 2, 2, 1') + ' على 6.'])}`, sec(9)),
        page(html`${rq('r-l9', [9, /^TheRunge-Kuttamethodoforderfouris\|Exam2022/], [9, /^Euler'smethodcanbeconsidered/])}`),
        /* ── showdowns ── */
        page(html`
          <${Fireside} sub=${t('Tonight: Bisection and Newton-Raphson, both sure they own the root', 'الليلة: الـ Bisection و ' + b('Newton-Raphson') + '، وكل واحد فاكر الجذر بتاعه').replace(/<[^>]+>/g, '')} />
          <${Chat} names=${['Bisection', 'Newton-Raphson']} lines=${A ? [
            [0, 'أنا عمري ما ضيّعت جذر. اديني فترة الإشارة بتتغير فيها وسيبني.'], [1, 'وبعد كام خطوة؟ عشر خطوات عشان تلات أرقام. أنا بخلصها في أربعة.'], [0, 'لما بتوصل. حد قالك على اليوم اللي المشتقة فيه كانت صفر؟'], [1, 'ماشي، ساعتها بقف. بس إنت محتاج فترة، وفاينل ' + b('2025/26') + ' ماداش الطالب فترة.'],
            [0, 'جرّب 0 و 1 و 2، وخلاص. ومن نص نفس الفترة إنت كمان بتبدأ.'], [1, 'صح، دي بنتشارك فيها: ' + tex`x_0=\frac{a+b}2` + '.']
          ] : [
            [0, 'I have never lost a root. Give me an interval with a sign change and leave me alone.'], [1, 'And after how many steps? Ten for three decimals. I need four.'], [0, 'When you arrive. Did you tell them about the day the derivative was zero?'], [1, 'Fine, then I stop. But you need an interval, and Final 2025/26 did not give one.'],
            [0, 'Try 0, 1, 2 and there it is. You start from the middle of the same interval.'], [1, 'True, that part we share: ' + tex`x_0=\frac{a+b}2` + '.']]} />`, t('Showdowns', 'المواجهات')),
        page(html`
          <${Interview} title=${t('Head First interviews: Simpson', 'لقاء مع Simpson')} sub=${t('This week: the rule with the 4s', 'ضيف الأسبوع: القاعدة أم الأربعات')} lines=${A ? [
            ['المذيع', 'خمس فاينالات طلبوك مع الـ trapezoidal. مش بتزهق من المقارنة؟'], ['الضيف', 'بالعكس، بكسب كل مرة. هو بيرسم خط، وأنا برسم قطع مكافئ.'], ['المذيع', 'وليه مابتقبلش n فردي؟'], ['الضيف', 'القطع بتاعي بيغطي شريحتين. تلات شرايح يعني واحدة فاضلة لوحدها.'], ['المذيع', 'وإيه أكتر غلطة بتضايقك؟'], ['الضيف', 'اللي يبدّل الـ 4 والـ 2. الأماكن الفردي ليها 4: ' + tex`y_1,\ y_3` + '.'], ['المذيع', 'والورقة لو ماكتبتش n؟'], ['الضيف', 'خد نفس n بتاعة الـ trapezoidal. الجدول جاهز أصلًا.']
          ] : [
            ['Host', 'Five finals asked for you beside the trapezoidal rule. Do you mind the comparison?'], ['Simpson', 'I win it every time. It draws a line, I draw a parabola.'], ['Host', 'Why do you refuse an odd n?'], ['Simpson', 'My parabola covers two strips. With three strips, one is left alone.'], ['Host', 'Which mistake hurts most?'], ['Simpson', 'Exchanging the 4 and the 2. Odd places take 4: ' + tex`y_1,\ y_3` + '.'], ['Host', 'And if the paper gives no n?'], ['Simpson', 'Use the n of the trapezoidal part. The table is ready anyway.']]} />`),
        page(html`
          ${h2('Newton or Lagrange?', 'الـ Newton ولا Lagrange؟')}
          <${TB} head=${true} cols="96px minmax(0,1fr) minmax(0,1fr)" rows=${[['', 'Newton', 'Lagrange'], [t('spacing', 'المسافات'), t('equal only', 'متساوية بس'), t('any', 'أي حاجة')], [t('you build', 'بتعمل إيه'), t('a difference table', 'جدول فروق'), t('one weight per point', 'وزن لكل نقطة')], [t('new point', 'نقطة جديدة'), t('one more term', 'حد زيادة'), t('start again', 'من الأول')], [t('check', 'المراجعة'), t('last differences 0 or constant', 'آخر فروق صفر أو ثابتة'), t('weights add to 1', 'الأوزان مجموعها 1')]]} />
          ${box('pencil', html`${S('Who can take this table: both (B) or only Lagrange (L)?', 'الجدول ده ينفع للاتنين (B) ولا Lagrange بس (L)؟')}<${Sort} id="s-nl" bins=${[['B', 'both'], ['L', 'Lagrange only']]} items=${[[t(tex`x:\ 0,1,2,5`, 'قيم ' + tex`x:\ 0,1,2,5`), 1], [t(tex`x:\ 20,25,30,35`, 'قيم ' + tex`x:\ 20,25,30,35`), 0], [t(tex`x:\ 0.2,0.4,0.6`, 'قيم ' + tex`x:\ 0.2,0.4,0.6`), 0]]} />`)}`),
        page(html`
          ${h2('Who am I? The whole course', 'أنا مين؟ المادة كلها')}
          <${Match} id="who" left=${[tex`\nabla`, tex`\delta`, tex`L_i`, 'p', 'h', tex`k_1`]}
            right=${A ? ['أنا ميل أول نقطة مضروب في h', 'أنا 1 عند نقطتي و 0 عند الباقيين', 'أنا رمز الـ backward', 'أنا الخطأ من غير إشارة', 'أنا طول الشريحة أو المسافة', 'أنا بُعد x عن أول الجدول مقسوم على الخطوة']
              : ['The slope at the first point, times h', 'I am 1 at my node and 0 at the others', 'I am the backward operator', 'The error without a sign', 'The width of a strip, or the step', 'How far x is from the table’s start, in steps']}
            answer=${[2, 3, 1, 5, 4, 0]} />`),

        /* ── exam corner ── */
        page(html`
          ${h2('Exam corner: errors', 'ركن الامتحان: الأخطاء')}
          ${rq('c-err', [1, /^Ifwehavetheexactsolution=4\.324/], [1, /^Theroundingofthenumber0\.555555to/], [1, /^Rounding:13rounded/])}`, t('Exam corner', 'ركن الامتحان')),
        page(html`
          ${h2('Exam corner: systems', 'ركن الامتحان: الأنظمة')}
          ${rq('c-sys', [3, /^TheseconditerationoftheGauss-Seidelmethodforx2/])}
          ${hand('look at the brackets: which values are new?', 'بص على الأقواس: أنهي قيم جديدة؟')}`),
        page(html`
          ${h2('Exam corner: Newton-Raphson', 'ركن الامتحان: ' + NRn)}
          ${rq('c-nr', [4, /^Tosolvex2−2=0/], [4, /^Tosolvex2−3=0/])}`),
        page(html`
          ${h2('Exam corner: tables', 'ركن الامتحان: الجداول')}
          ${rq('c-tab', [7, /^Findf\(1\.1\)/], [7, /^Forthecubicpolynomialwhichtakes/])}`),
        page(html`
          ${h2('Exam corner: formulas', 'ركن الامتحان: القوانين')}
          ${rq('c-for', [7, /^TheNewtonforwardinterpolationformulais/], [7, /^InNewton'sdifferenceformula,hisdefined/])}`),
        page(html`
          ${h2('Exam corner: integrals and RK', 'ركن الامتحان: التكامل و RK')}
          ${rq('c-int', [9, /^Thevalueoftheintegrationbythetrapezoidal/], [9, /^TheRunge-Kuttamethodofordertwois/])}`),
        /* ── the day ── */
        page(html`
          ${h1('Exam day', 'يوم الامتحان')}
          ${p('Our plan for 2 hours and 60 marks, on the shape of Final 2025/26 (30 + 15 + 15). Check that <b>your calculator is allowed</b>.', 'خطة من عندنا لساعتين و 60 درجة، على شكل فاينل <bdi>2025/26</bdi>: 30 و 15 و 15. واتأكد إن <b>الآلة بتاعتك مسموح بيها</b>.')}
          <div className="hf-numF-plan hf-in">${(A ? [
            ['<bdi>0–5</bdi>', '<b>اقرا الورقة كلها</b>، والآلة على radians، وعلّم على عدد الأرقام المطلوب.'], ['<bdi>5–50</bdi>', '<b>الاختياري</b>: القوانين الأول، وبعدها اللي فيه حساب. تلات دقايق للسؤال.'],
            ['<bdi>50–75</bdi>', '<b>جدول Newton</b> أو Lagrange: ارسم الجدول كله قبل ما تعوّض.'], ['<bdi>75–90</bdi>', '<b>الجذر أو النظام</b>: اكتب القانون، وبعدها سطر لكل خطوة.'], ['<bdi>90–110</bdi>', '<b>التكامل</b>: جدول واحد للقاعدتين، وبعدها الخطأ.'], ['<bdi>110–120</bdi>', '<b>مراجعة</b>: أول سطر في كل جدول، والتقريب في الآخر.']
          ] : [
            ['0–5', '<b>Read the whole paper</b>. Calculator in radians. Mark how many decimals each question wants.'], ['5–50', '<b>Choices</b>: formulas first, calculations after. Three minutes each.'],
            ['50–75', '<b>Newton’s table</b> or Lagrange: draw the whole table before you substitute.'], ['75–90', '<b>The root or the system</b>: write the formula, then one row per step.'], ['90–110', '<b>The integral</b>: one table for both rules, then the error.'], ['110–120', '<b>Review</b>: the first row of every table, and the rounding at the end.']
          ]).map((r, i) => html`<div key=${i}><b className="m" style=${{ fontSize: '13px' }}>${T(r[0])}</b><p>${T(r[1])}</p></div>`)}</div>
          ${watch('Last look: f(22) must lie between its neighbours, a root must lie inside its interval, and Simpson must beat the trapezoidal rule.', 'آخر بصة: ' + b('f(22)') + ' لازم تبقى بين جيرانها، والجذر جوه فترته، و Simpson أقرب للصح من الـ trapezoidal.')}`, t('Exam day', 'يوم الامتحان')),
        page(html`
          <${Bullets} items=${A ? ['الخطأ المطلق: ' + tex`\delta=|x-x_a|` + '، والنسبي اقسمه على المكتوب في السؤال.', 'التقريب مرة واحدة وفي الآخر.', 'الـ Jacobi: السطر القديم بس. و ' + GSn + ': أحدث قيمة دايمًا.', 'أول لفة Jacobi من الأصفار: ' + tex`\frac{b_i}{a_{ii}}` + '.', 'طريقة ' + NRn + ': اطرح ' + tex`\frac{f}{f'}` + '، والبداية نص الفترة.', 'الـ bisection: سيب النص اللي الإشارة بتتغير فيه.', 'مفيش فترة؟ جرّب 0 و 1 و 2.']
            : ['Absolute error ' + tex`\delta=|x-x_a|` + '; relative: divide by the value they name.', 'Round once, at the end.', 'Jacobi: the old row only. Gauss-Seidel: always the newest value.', 'Jacobi’s first row from zeros: ' + tex`\frac{b_i}{a_{ii}}` + '.', 'Newton-Raphson: subtract ' + tex`\frac{f}{f'}` + ', start in the middle.', 'Bisection: keep the half where the sign changes.', 'No interval? Try 0, 1, 2.']} />`, t('Bullet points', 'الخلاصة')),
        page(html`
          <${Bullets} items=${A ? ['مسافات متساوية: Newton. مش متساوية: Lagrange.', 'الـ forward: من أول صف، و ' + tex`p-1,\ p-2` + '.', 'الـ backward: من آخر صف، و ' + tex`p+1,\ p+2` + '.', 'أوزان Lagrange مجموعها 1.', 'التكامل: عدد القيم ' + b('n + 1') + '.', 'الـ trapezoidal: ' + tex`\frac h2` + ' والمعاملات ' + b('1, 2, 2, 2, 1') + '.', 'الـ Simpson: ' + tex`\frac h3` + ' والمعاملات ' + b('1, 4, 2, 4, 1') + '، و n زوجي.', 'الـ RK4: المجموع ' + tex`k_1+2k_2+2k_3+k_4` + ' على 6.']
            : ['Equal steps: Newton. Unequal: Lagrange.', 'Forward: from the first row, with ' + tex`p-1,\ p-2` + '.', 'Backward: from the last row, with ' + tex`p+1,\ p+2` + '.', 'Lagrange weights add to 1.', 'An integral with n strips has n + 1 values.', 'Trapezoidal: ' + tex`\frac h2` + ' and 1, 2, 2, 2, 1.', 'Simpson: ' + tex`\frac h3` + ' and 1, 4, 2, 4, 1, n even.', 'RK4: ' + tex`k_1+2k_2+2k_3+k_4` + ' over 6.']} />`),
        { el: html`
          <div className="hf-end">
            <${H1}>${t('You made it through the whole course!', 'خلّصت المادة كلها!')}</${H1}>
            <${Talk} who="table">${t('Draw the table first. The numbers will follow.', 'ارسم الجدول الأول، والأرقام هتيجي وراه.')}</${Talk}>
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
