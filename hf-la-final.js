(function () {
  const H = window.HF; H.chapters.la = H.chapters.la || {};
  const { html, T } = H.K; const { useState, useEffect } = React; const calm = H.K.calm;
  const useAr = () => H.K.useKit().lang === 'ar';
  const tt = (ar, en, a) => ar ? a : en;

  if (!document.getElementById('hf-css-laF')) {
    const s = document.createElement('style'); s.id = 'hf-css-laF';
    s.textContent = `
.hfb{ --laF-1:#2563EB; --laF-2:#7C3AED; --laF-3:#0E8F62; --laF-4:#C26A06; }
@media (prefers-color-scheme: dark){ :root:not([data-theme="light"]) .hfb{ --laF-1:#82A8FF; --laF-2:#BC9BF7; --laF-3:#55D3A6; --laF-4:#F5B358; } }
:root[data-theme="dark"] .hfb{ --laF-1:#82A8FF; --laF-2:#BC9BF7; --laF-3:#55D3A6; --laF-4:#F5B358; }
.hfb .hf-laF-src{ font:700 13px/1.2 var(--body); color:var(--graphite); margin:0; }
.hfb .hf-laF-rd{ display:grid; gap:2px; }
.hfb .hf-laF-rd .rw{ display:grid; grid-template-columns:24px 1fr auto; gap:7px; align-items:center; padding:1px 0; border-bottom:1px dotted var(--faint); }
.hfb .hf-laF-n{ width:23px; height:23px; border-radius:50%; display:inline-grid; place-items:center; font:800 13px/1 var(--body); color:var(--paper); flex:none; }
.hfb .hf-laF-g1{ background:var(--laF-1); } .hfb .hf-laF-g2{ background:var(--laF-2); } .hfb .hf-laF-g3{ background:var(--laF-3); } .hfb .hf-laF-g4{ background:var(--laF-4); }
.hfb .hf-laF-rd .nm{ font:600 13.5px/1.2 var(--body); color:var(--ink); }
.hfb .hf-laF-rd .bt{ display:flex; gap:3px; }
.hfb .hf-laF-rd .bt button{ font:700 13px/1 var(--body); height:24px; padding:0 7px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-laF-rd .bt button.k0[aria-pressed="true"]{ background:var(--hf-red); border-color:var(--hf-red); color:var(--paper); }
.hfb .hf-laF-rd .bt button.k1[aria-pressed="true"]{ background:var(--laF-4); border-color:var(--laF-4); color:var(--paper); }
.hfb .hf-laF-rd .bt button.k2[aria-pressed="true"]{ background:var(--ok); border-color:var(--ok); color:var(--paper); }
.hfb .hf-laF-steps{ display:grid; gap:4px; }
.hfb .hf-laF-steps p{ margin:0; display:grid; grid-template-columns:22px 1fr; gap:7px; font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-laF-steps p > b:first-child{ font:800 15px/1.2 var(--body); color:var(--hf-k); }
.hfb .hf-laF-map{ position:relative; height:226px; }
.hfb .hf-laF-map svg{ position:absolute; left:0; top:0; width:100%; height:100%; overflow:visible; }
.hfb .hf-laF-stop{ position:absolute; transform:translateX(-50%); width:80px; display:flex; flex-direction:column; align-items:center; gap:3px; background:none; border:0; padding:0; cursor:pointer; color:var(--ink); }
.hfb .hf-laF-stop .hf-laF-n{ width:31px; height:31px; font-size:14.5px; border:3px solid var(--paper); box-shadow:0 0 0 2px var(--hf-line); transition:transform .25s; }
.hfb .hf-laF-stop.on .hf-laF-n{ transform:scale(1.2); box-shadow:0 0 0 3px var(--hf-line); }
@keyframes hf-laF-pulse{ 50%{ box-shadow:0 0 0 7px color-mix(in srgb, var(--hf-k) 25%, transparent); } }
.hfb .hf-laF-stop > span:last-child{ font:600 13px/1.12 var(--body); text-align:center; }
.hfb .hf-laF-stop.on > span:last-child{ font-weight:800; }
.hfb .hf-laF-card{ border:2px solid var(--hf-line); border-radius:9px; padding:8px 10px; height:158px; overflow:hidden; background:var(--paper); box-shadow:4px 4px 0 var(--hf-grey2); }
.hfb .hf-laF-card .hd{ display:flex; align-items:center; gap:7px; margin:0 0 4px; font:800 15px/1.15 var(--body); color:var(--ink); }
.hfb .hf-laF-card .lb{ font:700 13px/1.2 var(--body); text-transform:uppercase; letter-spacing:.05em; color:var(--graphite); margin:0; }
.hfb .hf-laF-card .tx{ font-size:14px; line-height:1.33; margin:2px 0 0; color:var(--ink); }
.hfb .hf-laF-card .pp{ font:700 13px/1.2 var(--body); color:var(--hf-k); margin:4px 0 0; }
.hfb .hf-laF-legend{ display:flex; flex-wrap:wrap; gap:4px 10px; }
.hfb .hf-laF-legend span{ display:inline-flex; align-items:center; gap:5px; font:600 13px/1.1 var(--body); color:var(--ink); }
.hfb .hf-laF-legend i{ width:11px; height:11px; border-radius:50%; display:inline-block; }
.hfb .hf-laF-tabs{ display:flex; gap:4px; flex-wrap:wrap; }
.hfb .hf-laF-tabs button{ flex:1 1 0; min-width:0; min-height:32px; padding:3px 6px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); font:700 13px/1.1 var(--body); cursor:pointer; }
.hfb .hf-laF-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-laF-tabs button.dn{ border-color:var(--ok); }
.hfb .hf-laF-dots{ display:flex; justify-content:space-between; gap:3px; padding:4px 2px; }
.hfb .hf-laF-dots .hf-laF-n{ opacity:.22; transition:opacity .3s, transform .3s; }
.hfb .hf-laF-dots .hf-laF-n.on{ opacity:1; transform:scale(1.12); }
.hfb .hf-laF-chain{ display:grid; gap:5px; }
.hfb .hf-laF-chain p{ margin:0; font-size:14px; line-height:1.32; color:var(--ink); padding:5px 9px; border-left:4px solid var(--hf-k); background:var(--hf-grey); border-radius:0 6px 6px 0; }
.hfb .hf-laF-bar{ display:flex; height:30px; border:2px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-laF-bar span{ display:grid; place-items:center; font:800 13px/1 var(--body); color:var(--paper); border-left:2px solid var(--paper); white-space:nowrap; overflow:hidden; }
.hfb .hf-laF-bar span:first-child{ border-left:0; }
.hfb .hf-laF-qs{ display:grid; gap:5px; }
.hfb .hf-laF-qs > div{ display:grid; grid-template-columns:50px 1fr; gap:8px; align-items:start; border-bottom:1px dotted var(--faint); padding-bottom:4px; }
.hfb .hf-laF-qs b.q{ font:800 14px/1.2 var(--body); color:var(--hf-k); }
.hfb .hf-laF-qs p{ margin:0; font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-laF-qs p small{ display:block; font-size:13px; color:var(--graphite); line-height:1.3; }
.hfb .hf-laF-hot{ display:grid; gap:3px; }
.hfb .hf-laF-hot > div{ display:grid; grid-template-columns:18px 1fr 118px; gap:6px; align-items:center; }
.hfb .hf-laF-hot .r{ font:800 13px/1 var(--body); color:var(--graphite); text-align:center; }
.hfb .hf-laF-hot .nm{ font:600 13.5px/1.15 var(--body); color:var(--ink); }
.hfb .hf-laF-hot .nm small{ font:600 13px/1 var(--body); color:var(--graphite); margin-left:4px; }
.hfb .hf-laF-hot .bx{ display:flex; align-items:center; gap:4px; }
.hfb .hf-laF-hot .tr{ flex:none; width:58px; height:13px; background:var(--hf-grey2); border-radius:3px; display:flex; overflow:hidden; }
@keyframes hf-laF-grow{ from{ transform:scaleX(0); } }
.hfb .hf-laF-hot .v{ font:800 13px/1 var(--body); color:var(--ink); min-width:18px; }
.hfb .hf-laF-hot .m{ font:600 13px/1 var(--body); color:var(--graphite); white-space:nowrap; }
.hfb .hf-laF-hot .sep{ grid-column:1 / -1; border-top:1.5px dashed var(--faint); margin:2px 0; height:0; }
.hfb .hf-laF-kn{ display:grid; gap:4px; }
.hfb .hf-laF-kn p{ margin:0; font-size:14px; line-height:1.31; color:var(--ink); padding:3px 0 3px 9px; border-left:3px solid var(--hf-k); }
.hfb .hf-laF-kn p b{ font-weight:700; }
.hfb .hf-laF-kn p.ly{ border-left-style:dashed; }
.hfb .hf-laF-chips{ display:flex; flex-wrap:wrap; gap:4px; }
.hfb .hf-laF-chips button{ font:600 13px/1.1 var(--body); min-height:30px; padding:4px 8px; border-radius:99px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-laF-chips button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-laF-chips button.ok{ background:var(--ok); border-color:var(--ok); color:var(--paper); }
.hfb .hf-laF-chips button.no{ background:var(--hf-red); border-color:var(--hf-red); color:var(--paper); }
.hfb .hf-laF-chips button.miss{ border-color:var(--ok); border-style:dashed; }
.hfb .hf-laF-or{ display:grid; gap:6px; }
.hfb .hf-laF-or .slots{ display:grid; gap:4px; counter-reset:o; }
.hfb .hf-laF-or .slots > span{ min-height:32px; display:flex; align-items:center; gap:7px; border:1.5px dashed var(--faint); border-radius:7px; padding:4px 8px; font:600 13.5px/1.25 var(--body); color:var(--ink); }
.hfb .hf-laF-or .slots > span::before{ counter-increment:o; content:counter(o); flex:none; width:20px; height:20px; border-radius:50%; background:var(--hf-grey2); display:grid; place-items:center; font:800 12px/1 var(--body); }
.hfb .hf-laF-or .slots > span.f{ border-style:solid; border-color:var(--hf-line); }
.hfb .hf-laF-or .slots > span.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 11%, var(--paper)); }
.hfb .hf-laF-or .slots > span.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 9%, var(--paper)); }
.hfb .hf-laF-meth{ border:2px solid var(--hf-k); border-radius:9px; padding:8px 10px; background:color-mix(in srgb, var(--hf-k) 6%, var(--paper)); }
.hfb .hf-laF-meth h5{ margin:0 0 4px; font:800 14px/1.1 var(--body); text-transform:uppercase; letter-spacing:.06em; color:var(--hf-k); }
.hfb .hf-laF-meth ol{ margin:0; padding-left:1.2em; }
.hfb .hf-laF-meth li{ font-size:14px; line-height:1.32; margin:0 0 2px; color:var(--ink); }
.hfb .hf-laF-plan{ display:grid; gap:4px; }
.hfb .hf-laF-plan > div{ display:grid; grid-template-columns:58px 1fr; gap:8px; align-items:center; }
.hfb .hf-laF-plan b.m{ font:800 18px/1 var(--body); color:var(--hf-k); text-align:center; border:2px solid var(--hf-k); border-radius:7px; padding:5px 0; }
.hfb .hf-laF-plan p{ margin:0; font-size:14px; line-height:1.3; color:var(--ink); }
.hf-ar .hf-laF-kn p{ border-left:0; border-right:3px solid var(--hf-k); padding:2px 9px 2px 0; }
.hf-ar .hf-laF-chain p{ border-left:0; border-right:4px solid var(--hf-k); border-radius:6px 0 0 6px; }
.hf-ar .hf-laF-hot .nm small{ margin-left:0; margin-right:4px; }
.hf-ar .hf-laF-meth ol{ padding-left:0; padding-right:1.3em; }
@media (prefers-reduced-motion: reduce){ .hfb .hf-laF-stop.on.pulse .hf-laF-n, .hfb .hf-laF-hot .tr i{ animation:none; } }
.hfb .hf-laF-hot > div{ grid-template-columns:18px 1fr 112px; }
.hf-ar .hf-laF-src, .hf-ar .hf-laF-rd .nm, .hf-ar .hf-laF-rd .bt button, .hf-ar .hf-laF-steps p, .hf-ar .hf-laF-stop > span:last-child, .hf-ar .hf-laF-card .hd, .hf-ar .hf-laF-card .lb, .hf-ar .hf-laF-card .tx, .hf-ar .hf-laF-card .pp, .hf-ar .hf-laF-legend span, .hf-ar .hf-laF-tabs button, .hf-ar .hf-laF-chain p, .hf-ar .hf-laF-qs p, .hf-ar .hf-laF-hot .nm, .hf-ar .hf-laF-kn p, .hf-ar .hf-laF-chips button, .hf-ar .hf-laF-or .slots > span, .hf-ar .hf-laF-meth li, .hf-ar .hf-laF-plan p{ font-family:"IBM Plex Sans Arabic", var(--body); letter-spacing:0; text-transform:none; }
.hf-ar .hf-laF-kn p, .hf-ar .hf-laF-chain p, .hf-ar .hf-laF-card .tx, .hf-ar .hf-laF-qs p, .hf-ar .hf-laF-meth li, .hf-ar .hf-laF-plan p, .hf-ar .hf-laF-steps p{ font-size:13.5px; line-height:1.5; }
/* maths on the page (the same rules as in the lecture books) */
.hfb .hfp math.tml-display{ margin:.28em 0; overflow:hidden; } .hfb .hfp .mw-d{ margin:.2em 0; line-height:1.9; }
.hfb .hfp math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.32em; } .hfb .hfp .hf-mcq math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; } .hfb .hfp .hf-laF-rp math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; } .hfb .hfp .hf-laF-rp .w math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.1em; } .hfb .hfp .hf-laF-tb math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.2em; }
.hfb .hf-laF-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 6px; background:var(--paper); }
.hfb .hf-laF-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-laF-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; }
.hfb .hf-laF-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-laF-ex > p, .hf-ar .hf-laF-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-laF-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-laF-tb > span{ padding:4px 7px; font-size:13.8px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; display:flex; align-items:center; }
.hfb .hf-laF-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-laF-tb > span.k{ background:var(--hf-grey); font-weight:600; }
.hf-ar .hf-laF-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-laF-rp{ display:grid; gap:6px; direction:ltr; }
.hfb .hf-laF-rp .q{ margin:0; font:600 13.8px/1.35 var(--body); color:var(--ink); } .hfb .hf-laF-rp .q small{ font:600 12.5px/1 var(--body); color:var(--graphite); }
.hfb .hf-laF-rp .os{ display:grid; gap:4px; margin-top:3px; }
.hfb .hf-laF-rp .tf{ display:grid; grid-template-columns:minmax(0,1fr) 112px; gap:8px; align-items:center; } .hfb .hf-laF-rp .tf .os{ margin:0; }
.hfb .hf-laF-rp .os button{ font:600 13.5px/1.2 var(--body); min-height:32px; padding:3px 4px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; min-width:0; }
.hfb .hf-laF-rp .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-laF-rp .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-laF-rp .w{ margin:0; min-height:50px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-laF-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
/* the problems */
.hfb .hf-laF-pb{ display:grid; gap:7px; }
.hfb .hf-laF-ask{ border:2px solid var(--hf-line); border-radius:8px; padding:6px 10px; background:var(--hf-grey); }
.hfb .hf-laF-ask b.pp{ display:block; font:800 13px/1.2 var(--body); color:var(--hf-k); margin-bottom:3px; }
.hfb .hf-laF-ask p{ margin:0; font-size:14.5px; line-height:1.35; color:var(--ink); }
.hfb .hf-laF-st{ display:grid; gap:4px; }
.hfb .hf-laF-st > div{ display:grid; grid-template-columns:20px minmax(0,1fr); gap:7px; border-bottom:1px dotted var(--faint); padding-bottom:3px; }
.hfb .hf-laF-st .n{ width:19px; height:19px; margin-top:1px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hfb .hf-laF-st p{ margin:0; font-size:13.8px; line-height:1.34; color:var(--ink); }
.hfb .hf-laF-st .f{ font-size:13.8px; color:var(--ink); } .hfb .hfp .hf-laF-st math.tml-display{ margin:.12em 0; } .hfb .hfp .hf-laF-st .mw-d{ margin:.06em 0; line-height:1.75; }
.hf-ar .hf-laF-ask b.pp, .hf-ar .hf-laF-ask p, .hf-ar .hf-laF-st p{ font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-laF-st p{ font-size:13.5px; line-height:1.5; }
/* which written problem came when */
.hfb .hf-laF-ty{ display:grid; grid-template-columns:minmax(0,1fr) repeat(5, 30px); gap:1px 2px; align-items:center; }
.hfb .hf-laF-ty b.y{ font:800 13px/1.3 var(--body); text-align:center; color:var(--graphite); }
.hfb .hf-laF-ty .nm{ font:600 13.2px/1.2 var(--body); color:var(--ink); padding:3px 0; }
.hfb .hf-laF-ty i{ justify-self:center; width:13px; height:13px; border-radius:50%; border:1.5px solid var(--hf-grey2); } .hfb .hf-laF-ty i.y{ background:var(--hf-k); border-color:var(--hf-k); }
.hf-ar .hf-laF-ty .nm{ font-family:"IBM Plex Sans Arabic", var(--body); }
/* which method */
.hfb .hf-laF-dk{ display:grid; gap:9px; }
.hfb .hf-laF-dk .big{ border:2px solid var(--hf-line); border-radius:9px; min-height:92px; display:grid; place-items:center; font-size:19px; background:var(--paper); box-shadow:4px 4px 0 var(--hf-grey2); color:var(--ink); }
.hfb .hf-laF-dk .ms{ display:grid; grid-template-columns:1fr 1fr; gap:5px; }
.hfb .hf-laF-dk .ms button{ font:600 13.5px/1.2 var(--body); min-height:36px; padding:4px 6px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-laF-dk .ms button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-laF-dk .ms button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-laF-dk .w{ margin:0; min-height:62px; font-size:14px; line-height:1.4; color:var(--ink); border-left:3px solid var(--hf-k); padding-left:9px; }
.hf-ar .hf-laF-dk .w{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; } .hf-ar .hf-laF-dk .w, .hf-ar .hf-laF-dk .ms button{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-laF-map .hf-laF-stop{ width:78px; }
/* fill in the matrix */
.hfb .hf-laF-mx{ display:inline-grid; gap:5px 5px; padding:4px 9px; border-left:2px solid var(--hf-line); border-right:2px solid var(--hf-line); direction:ltr; position:relative; }
.hfb .hf-laF-mx.b{ border-left:0; border-right:0; }
.hfb .hf-laF-mx.b::before, .hfb .hf-laF-mx.b::after{ content:''; position:absolute; top:0; bottom:0; width:6px; border:2px solid var(--hf-line); }
.hfb .hf-laF-mx.b::before{ left:0; border-right:0; } .hfb .hf-laF-mx.b::after{ right:0; border-left:0; }
.hfb .hf-laF-mx > span{ min-width:26px; height:26px; display:grid; place-items:center; font:600 15px/1 var(--body); color:var(--ink); border-radius:4px; padding:0 2px; }
.hfb .hf-laF-mx > span.k{ background:color-mix(in srgb, var(--hf-red) 15%, var(--paper)); color:var(--hf-red); font-weight:800; }
.hfb .hf-laF-mx input, .hfb .hf-laF-in input{ width:54px; height:32px; box-sizing:border-box; text-align:center; font:700 15px/1 var(--body); border:1.6px solid var(--faint); border-radius:6px; background:var(--paper); color:var(--ink); padding:0 2px; direction:ltr; }
.hfb .hf-laF-mx input.ok, .hfb .hf-laF-in input.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-laF-mx input.no, .hfb .hf-laF-in input.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-laF-ln{ display:flex; flex-wrap:wrap; justify-content:center; align-items:center; gap:7px; direction:ltr; font:700 16px/1 var(--body); color:var(--ink); }
.hfb .hf-laF-in{ display:grid; grid-template-columns:repeat(4, 1fr); gap:6px; direction:ltr; } .hfb .hf-laF-in label{ display:grid; justify-items:center; gap:3px; font:700 13.5px/1 var(--body); color:var(--hf-k); }
.hfb .hf-laF-wk{ margin:0; min-height:42px; font:600 13.5px/1.45 var(--body); color:var(--ink); border-left:3px solid var(--hf-k); padding-left:9px; direction:ltr; }
.hfb .hf-laF-mb{ display:grid; gap:7px; }
.hfb .hf-laF-mb > div{ display:grid; grid-template-columns:52px 1fr; gap:7px; align-items:center; }
.hfb .hf-laF-mb b.y{ font:800 13.5px/1.1 var(--body); color:var(--ink); }
.hfb .hf-laF-sc{ border:2px solid var(--hf-line); border-radius:9px; padding:8px 12px; display:flex; justify-content:space-between; align-items:center; gap:10px; font:700 15px/1.25 var(--body); color:var(--ink); } .hfb .hf-laF-sc b{ font:800 24px/1 var(--body); color:var(--hf-k); white-space:nowrap; }
.hf-ar .hf-laF-sc, .hf-ar .hf-laF-mb b.y{ font-family:"IBM Plex Sans Arabic", var(--body); }
`;
    document.head.appendChild(s);
  }

  /* ── the course: ten lectures in three groups ── */
  const GRP = [null, ['Differential equations', 'المعادلات التفاضلية'], ['Matrices and systems', 'المصفوفات والأنظمة'], ['Older finals only', 'في الأقدم بس']];
  const LEC = [
    { n: 1, g: 1, en: 'Classifying differential equations', ar: 'تصنيف المعادلات التفاضلية', se: 'Order, degree', sa: 'الـ order والـ degree', pp: ['all four', 'الأربعة كلهم'],
      d: ['Read the type, the order, the degree and the linearity of any DE in ten seconds.', 'تقرا النوع والـ order والـ degree والـ linearity لأي معادلة في عشر ثواني.'] },
    { n: 2, g: 1, en: 'Separable and homogeneous DEs', ar: 'الـ separable والـ homogeneous', se: 'Separable', sa: 'فصل المتغيرات', pp: ['2025/26 and 2022/23', '<bdi>2025/26</bdi> و <bdi>2022/23</bdi>'],
      d: ['Put all y with dy and all x with dx, integrate, and use u when it does not separate.', 'تحط كل y مع dy وكل x مع dx وتكامل، وتستخدم u لو ماتفصلتش.'] },
    { n: 3, g: 1, en: 'Exact, integrating factor, linear, Bernoulli', ar: 'الـ exact والـ linear والـ Bernoulli', se: 'Exact, linear', sa: 'الـ exact والـ linear', pp: ['2023/24 and 2022/23', '<bdi>2023/24</bdi> و <bdi>2022/23</bdi>'],
      d: ['Test for exactness, find f, and use μ for the rest.', 'تعمل اختبار الـ exact وتجيب f، وتستخدم μ في الباقي.'] },
    { n: 4, g: 3, en: 'Mathematical induction', ar: 'الاستقراء الرياضي', se: 'Induction', sa: 'الاستقراء', pp: ['2022/23 and 2021/22', '<bdi>2022/23</bdi> و <bdi>2021/22</bdi>'],
      d: ['Write a full proof: base case, hypothesis, step, last sentence.', 'تكتب إثبات كامل: أول حالة، والفرض، والخطوة، والختام.'] },
    { n: 5, g: 2, en: 'Determinants', ar: 'المحددات', se: 'Determinants', sa: 'المحددات', pp: ['all four', 'الأربعة كلهم'],
      d: ['Find any 2×2 or 3×3 determinant without losing a sign, and solve for x inside one.', 'تحسب أي محدد 2×2 أو 3×3 من غير ما تضيّع إشارة، وتجيب x من جوه محدد.'] },
    { n: 6, g: 2, en: 'Cramer’s rule', ar: 'قاعدة Cramer', se: 'Cramer', sa: 'قاعدة Cramer', pp: ['all four', 'الأربعة كلهم'],
      d: ['Arrange a system, find four determinants, divide, check.', 'ترتب النظام، وتحسب أربع محددات، وتقسم، وتراجع.'] },
    { n: 7, g: 1, en: 'Second and higher order DEs', ar: 'معادلات الرتبة التانية والأعلى', se: 'Second order', sa: 'الرتبة التانية', pp: ['all four', 'الأربعة كلهم'],
      d: ['Turn y″ into λ², find the roots, and write the solution of the right case.', 'تحوّل ' + tex`y''` + ' لـ ' + tex`\lambda^2` + ' وتجيب الجذور وتكتب حل الحالة الصح.'] },
    { n: 8, g: 2, en: 'Matrices and the inverse', ar: 'المصفوفات والـ inverse', se: 'Matrices', sa: 'المصفوفات', pp: ['all four', 'الأربعة كلهم'],
      d: ['Compute 2A + 4B, AB and the inverse of a 2×2 and a 3×3 matrix.', 'تحسب ' + tex`2A+4B` + ' و ' + tex`AB` + '، والـ inverse لمصفوفة 2×2 و 3×3.'] },
    { n: 9, g: 3, en: 'Laplace transform', ar: 'تحويل Laplace', se: 'Laplace', sa: 'تحويل Laplace', pp: ['2022/23 and 2021/22', '<bdi>2022/23</bdi> و <bdi>2021/22</bdi>'],
      d: ['Use the table both ways, with the shift and the rule for times t.', 'تستخدم الجدول في الاتجاهين، مع الـ shifting وقاعدة الضرب في t.'] },
    { n: 10, g: 3, en: 'Fourier series', ar: 'متسلسلة Fourier', se: 'Fourier', sa: 'متسلسلة Fourier', pp: ['2022/23 and 2021/22', '<bdi>2022/23</bdi> و <bdi>2021/22</bdi>'],
      d: ['Find the three kinds of coefficients and write the series.', 'تجيب الأنواع التلاتة من المعاملات وتكتب المتسلسلة.'] }
  ];
  const Num = ({ n }) => { const l = LEC[n - 1]; return html`<span className=${'hf-laF-n hf-laF-g' + l.g}>${n}</span>`; };
  // How ready am I? One row per lecture, kept with the book's state
  const LV = [['shaky', 'مهزوز'], ['OK', 'نص نص'], ['solid', 'تمام']];
  function Ready() {
    const ar = useAr(), [r, setR] = H.K.useSlot('ready', {});
    return html`<div className="hf-laF-rd hf-in" role="group" aria-label=${ar ? 'إنت جاهز قد إيه' : 'How ready am I'}>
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
      <div className="hf-laF-map">
        <svg viewBox="0 0 100 226" preserveAspectRatio="none" aria-hidden="true"><polyline points=${pts} fill="none" stroke="var(--hf-line)" strokeWidth="3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" /></svg>
        ${LEC.map((s, i) => html`<button key=${s.n} className=${'hf-laF-stop' + (i === cur ? ' on' + (auto ? ' pulse' : '') : '')} style=${{ left: X(POS[i][0]) + '%', top: (ROWY[POS[i][1]] - 15) + 'px' }} aria-pressed=${String(i === cur)} onClick=${() => { setCur(i); setPick(i); }}><${Num} n=${s.n} /><span>${ar ? s.sa : s.se}</span></button>`)}
      </div>
      <div className="hf-laF-card" key=${cur}>
        <p className="hd"><${Num} n=${l.n} />${T(ar ? l.ar : l.en)}</p>
        <p className="lb">${tt(ar, 'After it you must be able to', 'بعدها لازم تعرف')}</p>
        <p className="tx">${T(l.d[ar ? 1 : 0])}</p>
        <p className="pp">${T(tt(ar, 'Finals that asked it: ' + l.pp[0], 'جت في فاينل: ' + l.pp[1]))}</p>
      </div>
    </div>`;
  }

  // The threads that tie the lectures together (the links are ours)
  const THR = [
    { k: [5, 6, 8], n: ['One number, |A|', 'رقم واحد: المحدد'],
      t: [['<b>L5</b>: the determinant is one number.', '<b>L6</b>: Cramer’s rule is four of them and three divisions.', '<b>L8</b>: the inverse exists only if that number is <b>not 0</b>.'],
        ['في <bdi>L5</bdi> المحدد رقم واحد.', 'في <bdi>L6</bdi> قاعدة Cramer هي أربع محددات وتلات قسمات.', 'في <bdi>L8</bdi> الـ inverse موجود بس لو الرقم ده <b>مش صفر</b>.']] },
    { k: [2, 3], n: ['Make it easier', 'حوّلها لأسهل'],
      t: [['<b>L2</b>: the two substitutions u turn a DE into a <b>separable</b> one.', '<b>L3</b>: μ turns a DE into an <b>exact</b> one.', '<b>L3</b>: Bernoulli turns into a <b>linear</b> one.'],
        ['في <bdi>L2</bdi> التعويض بـ u بيحوّل المعادلة لـ <b>separable</b>.', 'في <bdi>L3</bdi> الـ ' + tex`\mu` + ' بتحوّلها لـ <b>exact</b>.', 'وفي <bdi>L3</bdi> كمان الـ Bernoulli بتتحول لـ <b>linear</b>.']] },
    { k: [1, 2, 7], n: ['One word, two meanings', 'كلمة بمعنيين'],
      t: [['<b>L1, L7</b>: a linear DE is homogeneous when the right side is <b>0</b>.', '<b>L2</b>: a first order DE is homogeneous when it depends on ' + tex`\frac yx` + ' only.', 'Read the question: which meaning is it?'],
        ['في <bdi>L1</bdi> و <bdi>L7</bdi> المعادلة الـ linear اسمها homogeneous لما الطرف اليمين <b>صفر</b>.', 'في <bdi>L2</bdi> اسمها homogeneous لما تعتمد على ' + tex`\frac yx` + ' بس.', 'اقرا السؤال: المقصود أنهي معنى؟']] },
    { k: [7, 9], n: ['Everything is e', 'كله e'],
      t: [['<b>L7</b>: a root ' + tex`\lambda` + ' gives ' + tex`e^{\lambda x}` + '.', '<b>L9</b>: a bottom ' + tex`s-a` + ' gives ' + tex`e^{at}` + '.', 'In both, complex roots bring cos and sin.'],
        ['في <bdi>L7</bdi> الجذر ' + tex`\lambda` + ' بيدّي ' + tex`e^{\lambda x}` + '.', 'في <bdi>L9</bdi> المقام ' + tex`s-a` + ' بيدّي ' + tex`e^{at}` + '.', 'وفي الاتنين الجذور المركبة بتجيب cos و sin.']] }
  ];
  function Threads() {
    const ar = useAr(), [k, setK] = H.K.useSlot('thr', 0), th = THR[k];
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '8px' }}>
      <div className="hf-laF-tabs" role="group" aria-label=${ar ? 'الخيوط' : 'Threads'} style=${{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>${THR.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x.n[ar ? 1 : 0]}</button>`)}</div>
      <div className="hf-laF-dots" aria-hidden="true">${LEC.map(l => html`<span key=${l.n} className=${'hf-laF-n hf-laF-g' + l.g + (th.k.includes(l.n) ? ' on' : '')}>${l.n}</span>`)}</div>
      <div className="hf-laF-chain" key=${k}>${th.t[ar ? 1 : 0].map((x, j) => html`<p key=${j} className="hf-in">${T(x)}</p>`)}</div>
    </div>`;
  }

  // Anatomy: the real papers' sections and marks
  const B1 = 'var(--laF-1)', B2 = 'var(--laF-3)', B3 = 'var(--laF-4)', B4 = 'var(--laF-2)';
  const PAPERS = [
    { n: '25/26', h: 2, tot: 60, s: [['Q1', 20, B1, ['20 choice questions', '20 سؤال اختياري']], ['Q2', 20, B2, ['a) 2A + B, A − 5B, AB and the inverse, 3×3 (10); b) two inverses, 3×3 and 2×2 (10)', 'الجزء a: عمليات وضرب و inverse على 3×3 (10). والجزء b: اتنين inverse (10)']], ['Q3', 20, B3, ['a) a 3×3 system (10); b) a separable DE and y″ + 2y′ + y = 0 (10)', 'الجزء a: نظام 3×3 (10). والجزء b: معادلة separable ومعادلة رتبة تانية (10)']]] },
    { n: '23/24', h: 2, tot: 60, s: [['Q1', 20, B1, ['20 choice questions', '20 سؤال اختياري']], ['Q2', 10, B4, ['10 True or False', '10 صح وغلط']], ['Q3', 10, B3, ['a) a 3×3 system (5); b) two inverses, 3×3 and 2×2 (5)', 'الجزء a: نظام 3×3 (5). والجزء b: اتنين inverse (5)']], ['Q4', 20, B2, ['a) 2A + 4B, AB, 5A − B, 3×3 (15); b) y″ + 5y′ + 6y = 0 (5)', 'الجزء a: عمليات وضرب على 3×3 (15). والجزء b: معادلة رتبة تانية (5)']]] },
    { n: '22/23', h: 2, tot: 60, s: [['Q1', 20, B1, ['20 choice questions', '20 سؤال اختياري']], ['Q2', 30, B2, ['a) Laplace (8); b) 2×2 matrices and an inverse (12); c) two induction proofs (10)', 'الجزء a: عن Laplace (8). والجزء b: مصفوفات 2×2 (12). والجزء c: إثباتين بالاستقراء (10)']], ['Q3', 10, B3, ['a) a 3×3 system (5); b) a separable and an exact DE (5)', 'الجزء a: نظام 3×3 (5). والجزء b: معادلة separable ومعادلة exact (5)']]] },
    { n: '21/22', h: 2, tot: 60, s: [['Q1', 20, B1, ['20 choice questions', '20 سؤال اختياري']], ['Q2', 10, B4, ['Two induction proofs', 'إثباتين بالاستقراء']], ['Q3', 15, B2, ['Three Laplace problems', 'تلات مسائل Laplace']], ['Q4', 15, B3, ['One Fourier series. The course was called Mathematics III then', 'متسلسلة Fourier واحدة. والمادة كان اسمها Mathematics III']]] },
    { n: 'Mid', h: 1, tot: 20, s: [['Q1', 0, B1, ['A 2×2 system by Cramer’s rule', 'نظام 2×2 بقاعدة Cramer']], ['Q2', 0, B2, ['Two DEs: separable and exact', 'معادلتين: separable و exact']], ['Q3', 0, B3, ['Exact or not? Two equations. (Midterm 2023/24; the paper prints no marks per question)', 'المعادلة exact ولا لأ؟ مرتين. (ميدتيرم <bdi>2023/24</bdi>، والورقة مش كاتبة درجة كل سؤال)']]] }
  ];
  function Paper() {
    const ar = useAr(), [k, setK] = H.K.useSlot('paper', 0), P = PAPERS[k];
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-laF-tabs" role="group" aria-label=${ar ? 'الامتحانات' : 'Papers'} style=${{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)' }}>${PAPERS.map((x, j) => html`<button key=${j} dir="ltr" aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x.n}</button>`)}</div>
      <p className="hf-laF-src">${T(tt(ar, P.h + (P.h > 1 ? ' hours · ' : ' hour · ') + P.tot + ' marks', (P.h > 1 ? 'ساعتين، و ' : 'ساعة، و ') + P.tot + ' درجة'))}</p>
      ${P.s[0][1] ? html`<div className="hf-laF-bar" dir="ltr" key=${'b' + k}>${P.s.map(x => html`<span key=${x[0]} className="hf-in" style=${{ width: (x[1] / P.tot * 100) + '%', background: x[2] }}>${x[0]} · ${x[1]}</span>`)}</div>` : null}
      <div className="hf-laF-qs" key=${'q' + k}>${P.s.map(x => html`<div key=${x[0]} className="hf-in"><b className="q" style=${{ color: x[2] }}>${x[0]}</b><p>${T(x[3][ar ? 1 : 0])}</p></div>`)}</div>
    </div>`;
  }

  // marks per part of the course in every final, added up by a script from the papers: DEs (L1, 2, 3, 7), matrices (L5, 6, 8), older chapters (L4, 9, 10)
  const MARKS = [['25/26', 19, 41, 0], ['23/24', 19, 41, 0], ['22/23', 12, 21, 27], ['21/22', 9, 3, 48]];
  function Marks() {
    return html`<div className="hf-laF-mb hf-in">${MARKS.map(m => html`<div key=${m[0]} dir="ltr"><b className="y">${m[0]}</b><div className="hf-laF-bar">${[B1, B2, B3].map((c, j) => m[j + 1] ? html`<span key=${j} style=${{ width: m[j + 1] / 60 * 100 + '%', background: c }}>${m[j + 1]}</span>` : null)}</div></div>`)}</div>`;
  }

  // the hot list, counted by a script from the four finals (a question with parts counts once per part): [topic, Arabic, lecture, two newest, two older, in how many finals]
  const HOT = [
    ['Inverse of a matrix', 'الـ inverse', 'L8', 10, 1, 3],
    ['Second order DE, 3 cases', 'الرتبة التانية: 3 حالات', 'L7', 8, 10, 4],
    ['2A + 4B, 5A − B', 'جمع وطرح المصفوفات', 'L8', 7, 3, 3],
    ['Value of a determinant', 'قيمة المحدد', 'L5', 7, 1, 3],
    ['Find x in a determinant', 'هات x من المحدد', 'L5', 5, 2, 4],
    ['Exact: test and solve', 'الـ exact: اختبار وحل', 'L3', 4, 1, 2],
    ['ODE, first order', 'نوع المعادلة', 'L1', 4, 1, 3],
    ['Types, transpose', 'أنواع المصفوفات', 'L8', 4, 0, 1],
    ['Product AB', 'ضرب مصفوفتين', 'L8', 3, 2, 4],
    ['Order', 'الـ order', 'L1', 3, 2, 4],
    ['The symbols y_c and y_G', 'رمز ' + tex`y_c` + ' و ' + tex`y_G`, 'L7', 3, 2, 4],
    ['Cramer’s formula', 'قانون Cramer', 'L6', 2, 2, 4],
    ['A 3×3 system', 'نظام 3×3', 'L6', 2, 1, 3],
    ['Degree', 'الـ degree', 'L1', 2, 1, 3],
    ['Separable DE', 'الـ separable', 'L2', 2, 1, 2],
    ['Laplace', 'تحويل Laplace', 'L9', 0, 16, 2],
    ['Induction', 'الاستقراء', 'L4', 0, 7, 2],
    ['Fourier', 'متسلسلة Fourier', 'L10', 0, 5, 2]
  ];
  function Hot() {
    const ar = useAr();
    return html`<div className="hf-laF-hot hf-in">${HOT.map((h, i) => html`<div key=${i}><span className="r">${i + 1}</span><span className="nm">${T(h[ar ? 1 : 0])}</span>
      <span className="bx" dir="ltr"><span className="tr">${[3, 4].map(j => h[j] ? html`<i key=${j} style=${{ width: h[j] * 3 + 'px', background: j === 3 ? B1 : B3, animationDelay: calm() ? '0s' : i * 0.05 + 's' }}></i>` : null)}</span><span className="v">${h[3] + h[4]}</span><span className="m">${h[5]}/4</span></span></div>`)}</div>`;
  }

  // which written problem came in which paper, read off the papers
  const YR = ['21', '22', 'M', '23', '25'];
  const TYP = [
    ['2A + 4B, 5A − B', 'جمع وطرح مصفوفات', '01011'], ['Product AB', 'ضرب مصفوفتين', '01011'], ['Inverse 2×2', 'الـ inverse لـ 2×2', '01011'], ['Inverse 3×3', 'الـ inverse لـ 3×3', '00011'],
    ['System 3×3', 'نظام 3×3', '01011'], ['System 2×2', 'نظام 2×2', '00100'], ['Second order DE', 'معادلة رتبة تانية', '00011'], ['Separable DE', 'معادلة separable', '01101'],
    ['Exact DE, solve', 'حل معادلة exact', '01100'], ['Exact or not?', 'المعادلة exact ولا لأ؟', '00100'], ['Induction proof', 'إثبات بالاستقراء', '11000'],
    ['Laplace transform', 'تحويل Laplace', '11000'], ['Inverse Laplace', 'عكس Laplace', '11000'], ['Fourier series', 'متسلسلة Fourier', '10000']
  ];
  function Types() {
    const ar = useAr();
    return html`<div className="hf-laF-ty hf-in" dir=${ar ? 'rtl' : 'ltr'}><b></b>${YR.map(y => html`<b key=${y} className="y">${y}</b>`)}
      ${TYP.map((r, i) => html`<${React.Fragment} key=${i}><span className="nm">${T(r[ar ? 1 : 0])}</span>${[...r[2]].map((c, j) => html`<i key=${j} className=${c === '1' ? 'y' : ''}></i>`)}</${React.Fragment}>`)}</div>`;
  }

  /* ── helpers copied from this course's lecture books ── */
  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const noref = s => String(s).replace(/\s*\(L\d[^()]*\)\s*$/, '');
  const shortSrc = s => strip(s).replace(/^Exam /, '').replace(/, Exam /g, ', ').replace(/ Model B/g, ' B');
  const Ex = ({ t, k, children }) => html`<div className=${'hf-laF-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${[].concat(children).filter(Boolean).map((x, i) => html`<p key=${i}>${typeof x === 'string' ? T(x) : x}</p>`)}</div>`;
  const TB = ({ cols, rows, head }) => html`<div className="hf-laF-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
  const Kn = ({ items }) => html`<div className="hf-laF-kn hf-in">${items.map((x, i) => html`<p key=${i}>${T(x)}</p>`)}</div>`;
  // several short questions of the doctors on one page: every one is answered on its own, and the reason of the last tap is shown below
  function Rapid({ id, qs, cols }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null);
    const why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    return html`<div className="hf-laF-rp hf-in">${qs.map(([q], i) => html`<div key=${i} className=${q.o.length === 2 ? 'tf' : ''}><p className="q">${T((i + 1) + '. ' + q.q)} <small>${shortSrc(q.src)}</small></p>
        <div className="os" style=${{ gridTemplateColumns: `repeat(${q.o.length === 2 ? 2 : cols[i]}, minmax(0,1fr))` }}>${q.o.map((o, j) => html`<button key=${j} className=${p[i] == null ? '' : j === q.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((ar ? 'سؤال ' : 'Question ') + (last + 1) + ': ' + noref(why)) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }

  /* ── the problems: tabs on top (recipe, exam problems, a variant of ours), the solution opens one step at a time ── */
  // a tab: { n: label, from: where it came from, q: the question, s: [[label, formula, ...], ...] } or a recipe { n, r: [...] }
  function Prob({ id, tabs }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id, 0), [o, setO] = H.K.useSlot(id + ':o', {});
    const t = tabs[k], n = o[k] || 0, open = v => setO(Object.assign({}, o, { [k]: v }));
    return html`<div className="hf-laF-pb hf-in">
      <div className="hf-laF-tabs" role="group" aria-label=${ar ? 'المسائل' : 'Problems'}>${tabs.map((x, j) => html`<button key=${j} className=${x.s && (o[j] || 0) >= x.s.length ? 'dn' : ''} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${T(x.n)}</button>`)}</div>
      ${t.r ? html`<div className="hf-laF-meth" key=${'r' + k}><ol>${t.r.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol></div>`
        : html`<div className="hf-laF-ask" key=${'a' + k}><b className="pp">${T(t.from)}</b><p dir=${t.ours && ar ? 'rtl' : 'ltr'}>${T(t.q)}</p></div>
      ${n ? html`<div className="hf-laF-st" key=${'s' + k}>${t.s.slice(0, n).map((x, i) => html`<div key=${i} className="hf-in"><span className="n">${i + 1}</span><div>${x[0] ? html`<p>${T(x[0])}</p>` : null}${x.slice(1).map((f, j) => html`<div key=${j} className="f" dir="ltr" dangerouslySetInnerHTML=${{ __html: f }}></div>`)}</div></div>`)}</div>` : null}
      ${n < t.s.length ? html`<div className="hf-row"><button className="hf-btn solid" onClick=${() => open(n + 1)}>${n ? (ar ? 'اعرض الخطوة اللي بعدها' : 'Show the next step') : (ar ? 'اعرض أول خطوة' : 'Show the first step')}</button><button className="hf-btn" onClick=${() => open(t.s.length)}>${ar ? 'اعرض الحل كله' : 'Show all of it'}</button></div>` : null}`}
    </div>`;
  }

  // put the steps in order
  function Order({ id, steps, mix }) {
    const ar = useAr(), [seq, setSeq] = H.K.useSlot(id, []), [ck, setCk] = H.K.useSlot(id + ':c', false);
    const left = mix.filter(i => !seq.includes(i)), right = seq.filter((x, i) => x === i).length;
    return html`<div className="hf-laF-or hf-in">
      <div className="slots">${steps.map((s, i) => { const x = seq[i]; return html`<span key=${i} className=${(x != null ? 'f' : '') + (ck && x != null ? (x === i ? ' ok' : ' no') : '')}>${x != null ? T(steps[x]) : ''}</span>`; })}</div>
      <div className="hf-laF-chips">${left.map(i => html`<button key=${i} onClick=${() => { setCk(false); setSeq(seq.concat(i)); }}>${T(steps[i])}</button>`)}</div>
      <div className="hf-row">
        <button className="hf-btn solid" disabled=${seq.length < steps.length} onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button>
        <button className="hf-btn" onClick=${() => { setSeq(steps.map((_, i) => i)); setCk(true); }}>${ar ? 'اعرض الترتيب' : 'Show the order'}</button>
        <button className="hf-btn" disabled=${!seq.length} onClick=${() => { setSeq([]); setCk(false); }}>${ar ? 'امسح' : 'Clear'}</button>
        ${ck && html`<span className="hf-score"><bdi>${right} / ${steps.length}</bdi></span>`}
      </div></div>`;
  }

  // Which method? One equation at a time
  const MET = [['Separable', 'فصل المتغيرات'], [tex`u=ax+by+c`, tex`u=ax+by+c`], [tex`u=\frac yx`, tex`u=\frac yx`], ['Exact', 'الـ exact'], ['Factor ' + tex`\mu`, 'معامل ' + tex`\mu`], ['Linear', 'الـ linear'], ['Bernoulli', 'الـ Bernoulli'], ['Roots ' + tex`\lambda`, 'الجذور ' + tex`\lambda`]];
  function Deck({ id, cards }) {
    const ar = useAr(), [i, setI] = H.K.useSlot(id + ':i', 0), [p, setP] = H.K.useSlot(id, {});
    const c = cards[i], x = p[i], right = cards.filter((q, j) => p[j] === q[1]).length;
    return html`<div className="hf-laF-dk hf-in">
      <p className="hf-laF-src">${T(tt(ar, 'Equation ' + (i + 1) + ' of ' + cards.length + (c[4] ? ' · ' + c[4] : ''), 'المعادلة ' + (i + 1) + ' من ' + cards.length + (c[4] ? '، <bdi dir="ltr">' + c[4] + '</bdi>' : '')))}</p>
      <div className="big" dir="ltr" key=${i} dangerouslySetInnerHTML=${{ __html: c[0] }}></div>
      <div className="ms">${MET.map((m, j) => html`<button key=${j} className=${x == null ? '' : j === c[1] ? 'ok' : j === x ? 'no' : ''} aria-pressed=${String(x === j)} onClick=${() => { if (x == null) setP(Object.assign({}, p, { [i]: j })); }}>${T(m[ar ? 1 : 0])}</button>`)}</div>
      <p className="w">${T(x == null ? tt(ar, 'Say the method before you tap.', 'قول الطريقة قبل ما تدوس.') : c[ar ? 3 : 2])}</p>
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
  const minor = (A, i, j) => A.filter((_, a) => a !== i).map(r => r.filter((_, b) => b !== j));
  const det = A => A.length === 1 ? A[0][0] : A[0].reduce((s, x, j) => s + (j % 2 ? -1 : 1) * x * det(minor(A, 0, j)), 0);
  const cofs = A => A.map((r, i) => r.map((_, j) => ((i + j) % 2 ? -1 : 1) * det(minor(A, i, j))));
  const inverse = A => { const d = det(A), C = cofs(A); return A.map((r, i) => r.map((_, j) => fr(C[j][i], d))); };
  const Grid = ({ m, bars, col }) => html`<span className=${'hf-laF-mx' + (bars ? '' : ' b')} style=${{ gridTemplateColumns: 'repeat(' + m[0].length + ', auto)' }}>${m.map((r, i) => r.map((x, j) => html`<span key=${i + '-' + j} className=${col === j ? 'k' : ''}>${minus(show(x))}</span>`))}</span>`;
  // tasks: { n: tab, l: what stands before the boxes, m: the answer matrix, how: [en, ar] }
  function Fill({ id, tasks, given }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id, 0), [v, setV] = H.K.useSlot(id + ':v', {}), [ck, setCk] = H.K.useSlot(id + ':c', {});
    const t = tasks[k], cells = t.m.flat(), at = i => (v[k] || {})[i] || '', right = cells.filter((x, i) => same(at(i), x)).length, c = !!ck[k];
    const put = (i, s) => { setV(Object.assign({}, v, { [k]: Object.assign({}, v[k], { [i]: s }) })); setCk(Object.assign({}, ck, { [k]: false })); };
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '9px' }}>
      ${given ? html`<div className="hf-laF-ln">${given.map(([l, m], i) => html`<${React.Fragment} key=${i}><span>${l} =</span><${Grid} m=${m} /></${React.Fragment}>`)}</div>` : null}
      <div className="hf-laF-tabs" role="group" aria-label=${ar ? 'المطلوب' : 'Tasks'}>${tasks.map((x, j) => html`<button key=${j} dir="ltr" aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${T(x.n)}</button>`)}</div>
      ${t.g ? html`<div className="hf-laF-ln">${t.g.map(([l, m], i) => html`<${React.Fragment} key=${i}><span>${l} =</span><${Grid} m=${m} /></${React.Fragment}>`)}</div>` : null}
      <p className="hf-laF-wk" dir=${ar ? 'rtl' : 'ltr'} style=${ar ? { direction: 'rtl', borderLeft: 0, paddingLeft: 0, borderRight: '3px solid var(--hf-k)', paddingRight: '9px' } : null}>${T(t.how[ar ? 1 : 0])}</p>
      <div className="hf-laF-ln" key=${'m' + k}><span>${T(t.l)} =</span><span className="hf-laF-mx b" style=${{ gridTemplateColumns: 'repeat(' + t.m[0].length + ', auto)' }}>${cells.map((x, i) => html`<input key=${i} value=${at(i)} aria-label=${'Row ' + (Math.floor(i / t.m[0].length) + 1) + ', column ' + (i % t.m[0].length + 1)} className=${c ? (same(at(i), x) ? 'ok' : 'no') : ''} spellCheck="false" autoComplete="off" onInput=${e => put(i, e.target.value)} onChange=${() => {}} />`)}</span></div>
      <div className="hf-row"><button className="hf-btn solid" onClick=${() => setCk(Object.assign({}, ck, { [k]: true }))}>${ar ? 'صحّح' : 'Check'}</button>
        <button className="hf-btn" onClick=${() => { setV(Object.assign({}, v, { [k]: Object.assign({}, cells.map(x => minus(show(x)))) })); setCk(Object.assign({}, ck, { [k]: true })); }}>${ar ? 'اعرض الإجابة' : 'Show the answer'}</button>
        ${c ? html`<span className="hf-score"><bdi>${right} / ${cells.length}</bdi></span>` : null}</div>
    </div>`;
  }
  // Cramer's rule: pick a system, look at the four determinants, type their values; the expansion and the unknowns are computed
  function Cramer({ id, sys }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id, 0), [d, setD] = H.K.useSlot(id + ':d', 0), [v, setV] = H.K.useSlot(id + ':v', {}), [ck, setCk] = H.K.useSlot(id + ':c', {});
    const S = sys[k], n = S.A.length, M = j => S.A.map((r, i) => r.map((x, c) => c === j - 1 ? S.b[i] : x)), all = [0, 1, 2, 3].slice(0, n + 1), vals = all.map(j => det(M(j)));
    const nm = j => 'Δ' + (j ? S.u[j - 1] : ''), par = x => x < 0 ? '(' + minus(x) + ')' : String(x), m = M(d), mi = j => det(minor(m, 0, j));
    const at = j => (v[k] || {})[j] || '', c = !!ck[k], ok = all.every(j => same(at(j), vals[j]));
    const put = (j, s) => { setV(Object.assign({}, v, { [k]: Object.assign({}, v[k], { [j]: s }) })); setCk(Object.assign({}, ck, { [k]: false })); };
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '8px' }}>
      <div className="hf-laF-tabs" role="group" aria-label=${ar ? 'الأنظمة' : 'Systems'}>${sys.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => { setK(j); setD(0); }}>${T(x.n[ar ? 1 : 0])}</button>`)}</div>
      <div className="hf-laF-ask" key=${k}><p dir="ltr" style=${{ textAlign: 'center' }}>${S.eq.map((e, i) => html`<span key=${i} style=${{ display: 'block' }}>${T(e)}</span>`)}</p></div>
      <div className="hf-laF-tabs" role="group" aria-label=${ar ? 'المحددات' : 'Determinants'}>${all.map(j => html`<button key=${j} dir="ltr" aria-pressed=${String(j === d)} onClick=${() => setD(j)}>${nm(j)}</button>`)}</div>
      <div className="hf-laF-ln"><span>${nm(d)} =</span><${Grid} m=${m} bars=${true} col=${d - 1} /></div>
      <p className="hf-laF-wk">${c ? '= ' + m[0].map((x, j) => (j ? (j % 2 ? ' − ' : ' + ') : '') + par(x) + '(' + minus(mi(j)) + ')').join('') + ' = ' + minus(vals[d]) : ar ? html`<span dir="rtl" style=${{ display: 'block' }}>احسبه بالصف الأول، واكتب الناتج تحت.</span>` : 'Expand by the first row and write the value below.'}</p>
      <div className="hf-laF-in" style=${{ gridTemplateColumns: 'repeat(' + (n + 1) + ', 1fr)' }}>${all.map(j => html`<label key=${j}>${nm(j)}<input value=${at(j)} className=${c ? (same(at(j), vals[j]) ? 'ok' : 'no') : ''} spellCheck="false" autoComplete="off" onInput=${e => put(j, e.target.value)} onChange=${() => {}} /></label>`)}</div>
      <div className="hf-row"><button className="hf-btn solid" onClick=${() => setCk(Object.assign({}, ck, { [k]: true }))}>${ar ? 'صحّح' : 'Check'}</button>
        <button className="hf-btn" onClick=${() => { setV(Object.assign({}, v, { [k]: Object.assign({}, vals.map(minus)) })); setCk(Object.assign({}, ck, { [k]: true })); }}>${ar ? 'اعرض الأرقام' : 'Show the numbers'}</button></div>
      ${c && ok ? html`<div className="hf-laF-ln hf-in" style=${{ color: 'var(--hf-k)' }}>${S.u.map((u, j) => html`<span key=${u}>${u} = ${minus(show(fr(vals[j + 1], vals[0])))}</span>`)}</div>` : null}
    </div>`;
  }
  // the mock's choice questions: one reason per question; the answers of all pages are kept together so the last page can count them
  function MockQ({ from, to }) {
    const ar = useAr(), [p, setP] = H.K.useSlot('mock', {}), [last, setLast] = H.K.useSlot('mock:l' + from, null);
    return html`<div className="hf-laF-rp hf-in">${MOCK.slice(from, to).map((q, j) => { const i = from + j, wd = Math.max(...q.o.map(o => strip(o).length));
        return html`<div key=${i}><p className="q">${T((i + 1) + '. ' + q.q)}</p><div className="os" style=${{ gridTemplateColumns: 'repeat(' + (q.c || (wd <= 7 ? 4 : wd <= 22 ? 2 : 1)) + ', minmax(0,1fr))' }}>${q.o.map((o, x) => html`<button key=${x} className=${p[i] == null ? '' : x === q.a ? 'ok' : x === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === x)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: x })); setLast(i); }}>${T(o)}</button>`)}</div></div>`; })}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${last != null ? T((ar ? 'سؤال ' : 'Question ') + (last + 1) + ': ' + MOCK[last].w[ar ? 1 : 0]) : ar ? 'اختار، والسبب هيظهر هنا.' : 'Pick, and the reason appears here.'}</p></div>`;
  }
  function MockScore() {
    const ar = useAr(), [p, setP] = H.K.useSlot('mock', {}), n = Object.keys(p).length, r = MOCK.filter((q, i) => p[i] === q.a).length;
    return html`<div className="hf-laF-sc hf-in"><span>${ar ? 'الاختياري، جاوبت ' : 'Choices, answered '}<bdi>${n} / 20</bdi></span><b dir="ltr">${r} / 20</b></div>
      ${n ? html`<div className="hf-row"><button className="hf-btn" onClick=${() => setP({})}>${ar ? 'امسح وابدأ تاني' : 'Clear and start again'}</button></div>` : null}`;
  }

  // the mock final: our own questions and numbers, in the shape of the two newest finals. One reason per question.
  const MOCK = [
    { q: 'The particular solution is written', o: [tex`y_c`, tex`y_p`, tex`y_G`, tex`y_m`], a: 1, w: [tex`y_p` + ' is the particular solution. ' + tex`y_c` + ' is the complementary one and ' + tex`y_G=y_c+y_p` + '.', 'الـ particular رمزه ' + tex`y_p` + '. أما ' + tex`y_c` + ' فهو الـ complementary، والعام ' + tex`y_G=y_c+y_p` + '.'] },
    { q: 'The equation ' + tex`\frac{d^6y}{dx^6}+y^9=0` + ' is', o: ['order 9', 'order 6', 'order 1', 'order 15'], a: 1, w: ['The highest derivative is the 6th. The 9 is a power on y, it does not count.', 'أعلى مشتقة هي السادسة. والـ 9 أس على y ومالوش دعوة بالـ order.'] },
    { q: 'The degree of ' + tex`\left(\frac{d^2y}{dx^2}\right)^3+\left(\frac{dy}{dx}\right)^4+y^5=x`, o: ['5', '4', '2', '3'], a: 3, w: ['The highest derivative is ' + tex`y''` + ' and its own exponent is 3. The 4 and the 5 are on smaller things.', 'أعلى مشتقة ' + tex`y''` + ' وأسها هي 3. الـ 4 والـ 5 على حاجات أقل.'] },
    { q: tex`(y\cos x)dx+(1+\sin x)dy=0` + ' is', o: ['PDE', 'ODP', 'ODE', 'OFD'], a: 2, w: ['dx and dy, no ' + tex`\partial` + ': an ordinary differential equation.', 'فيها dx و dy ومفيش ' + tex`\partial` + '، يبقى ODE.'] },
    { q: 'If A is 3×3 and B is 3×1, then ' + tex`2A+B=`, o: ['a 3×3 matrix', 'a 3×1 matrix', '0', 'can not do'], a: 3, w: ['Different sizes: the sum does not exist. The product AB would exist.', 'المقاسين مختلفين، يبقى الجمع مش موجود. إنما الضرب ' + tex`AB` + ' ينفع.'] },
    { q: 'If ' + tex`\lambda_1=\lambda_2=4` + ' then ' + tex`y_c=`, o: [tex`c_1e^{4x}+c_2e^{4x}`, tex`c_1e^{4x}+c_2xe^{4x}`, tex`c_1\cos4x+c_2\sin4x`, tex`4x`], a: 1, w: ['Repeated root: the second solution is multiplied by x. The first choice is only one solution with one constant.', 'جذر مكرر: الحل التاني بيتضرب في x. وأول اختيار في الحقيقة حل واحد بثابت واحد.'] },
    { q: 'If ' + tex`\begin{vmatrix}4&x\\2&3\end{vmatrix}=0` + ', then ' + tex`x=`, o: ['6', '12', '0', '−6'], a: 0, w: [tex`12-2x=0` + ', so ' + tex`x=6` + '.', 'المعادلة ' + tex`12-2x=0` + ' يعني ' + tex`x=6` + '.'] },
    { q: 'The determinant of ' + tex`\begin{bmatrix}5&2\\-3&1\end{bmatrix}` + ' is', o: ['−1', '1', '11', '−11'], a: 2, w: [tex`5\cdot1-(2)(-3)=5+6=11` + '. Minus times minus is plus.', 'الناتج ' + tex`5\cdot1-(2)(-3)=5+6=11` + '. سالب في سالب بموجب.'] },
    { q: 'If ' + tex`\begin{vmatrix}3x&2\\6&x\end{vmatrix}=\begin{vmatrix}5&5\\1&4\end{vmatrix}` + ', then ' + tex`x=`, o: ['3', tex`\pm3`, '9', '0'], a: 1, w: [tex`3x^2-12=15` + ', so ' + tex`x^2=9` + ' and ' + tex`x=\pm3` + '. Two answers.', 'المعادلة ' + tex`3x^2-12=15` + ' يعني ' + tex`x^2=9` + '، يبقى ' + tex`x=\pm3` + '. إجابتين.'] },
    { q: 'If ' + tex`\begin{bmatrix}k&3\\4&2\end{bmatrix}` + ' has no inverse, then k =', o: ['0', '2', '12', '6'], a: 3, w: ['No inverse means ' + tex`2k-12=0` + ', so ' + tex`k=6` + '.', 'مالهاش inverse يعني ' + tex`2k-12=0` + '، يبقى ' + tex`k=6` + '.'] },
    { q: 'The inverse of ' + tex`\begin{bmatrix}3&1\\5&2\end{bmatrix}` + ' is', o: [tex`\begin{bmatrix}2&-1\\-5&3\end{bmatrix}`, tex`\begin{bmatrix}-3&1\\5&-2\end{bmatrix}`, tex`\begin{bmatrix}2&1\\5&3\end{bmatrix}`, tex`\begin{bmatrix}3&5\\1&2\end{bmatrix}`], c: 4, a: 0, w: [tex`ad-bc=1` + '. Exchange 3 and 2, change the signs of 1 and 5.', 'المحدد ' + tex`ad-bc=1` + '. بدّل الـ 3 والـ 2، وغيّر إشارة الـ 1 والـ 5.'] },
    { q: 'If ' + tex`AX=B` + ' and A is invertible, then', o: [tex`X=BA^{-1}`, tex`X=A^{-1}B`, tex`X=AB`, tex`X=B^{-1}A`], a: 1, w: ['Multiply by ' + tex`A^{-1}` + ' on the <b>left</b>, where A stands.', 'اضرب في ' + tex`A^{-1}` + ' من <b>الشمال</b>، نفس مكان A.'] },
    { q: 'The solution of ' + tex`\frac{dy}{dx}=3x^2y^2` + ' is', o: [tex`y=x^3+c`, tex`y=-\frac{1}{x^3+c}`, tex`y=\frac{1}{x^3}+c`, tex`y=ce^{x^3}`], a: 1, w: [tex`y^{-2}dy=3x^2dx` + ', so ' + tex`-\frac1y=x^3+c` + '. The c stays inside the bottom.', 'من ' + tex`y^{-2}dy=3x^2dx` + ' يبقى ' + tex`-\frac1y=x^3+c` + '. والـ c تفضل جوه المقام.'] },
    { q: tex`M\,dx+N\,dy=0` + ' is exact when', o: [tex`M_x=N_y`, tex`M=N`, tex`M_y=N_x`, tex`M_y=-N_x`], a: 2, w: ['The letters cross: M goes with dx, so differentiate it by <b>y</b>.', 'الحروف بتبدّل: الـ M مع dx، فاشتقها بالنسبة لـ <b>y</b>.'] },
    { q: 'The solution of ' + tex`y''+16y=0` + ' is', o: [tex`c_1e^{4x}+c_2e^{-4x}`, tex`c_1\cos4x+c_2\sin4x`, tex`c_1\cos16x+c_2\sin16x`, tex`c_1e^{4x}+c_2xe^{4x}`], a: 1, w: [tex`\lambda^2=-16` + ', so ' + tex`\lambda=\pm4i` + ': cos and sin of 4x.', 'من ' + tex`\lambda^2=-16` + ' يبقى ' + tex`\lambda=\pm4i` + '، يعني cos و sin لـ 4x.'] },
    { q: 'The roots of the characteristic equation of ' + tex`y''-7y'+10y=0`, o: ['−2 and −5', '2 and 5', '1 and 10', '7 and 10'], a: 1, w: [tex`(\lambda-2)(\lambda-5)=0` + '. The root makes the bracket zero, so the signs turn.', 'الأقواس ' + tex`(\lambda-2)(\lambda-5)=0` + '. الجذر بيصفّر القوس، فالإشارة بتتعكس.'] },
    { q: 'In Cramer’s rule for x, y, z the constants replace column 2 in', o: [tex`\Delta`, tex`\Delta x`, tex`\Delta y`, tex`\Delta z`], a: 2, w: ['y is the second unknown, so ' + tex`\Delta y` + ' has the constants in column 2.', 'الـ y هي المجهول التاني، يبقى ' + tex`\Delta y` + ' ثوابته في العمود التاني.'] },
    { q: tex`\begin{vmatrix}2&7&1\\0&3&9\\0&0&5\end{vmatrix}=`, o: ['30', '0', '10', '27'], a: 0, w: ['Triangular: multiply the main diagonal, ' + tex`2\cdot3\cdot5` + '.', 'مثلثية: اضرب القطر الرئيسي ' + tex`2\cdot3\cdot5` + '.'] },
    { q: 'If ' + tex`A=\begin{bmatrix}1&5\\2&0\end{bmatrix}` + ', then ' + tex`A^T=`, o: [tex`\begin{bmatrix}0&2\\5&1\end{bmatrix}`, tex`\begin{bmatrix}1&5\\2&0\end{bmatrix}`, tex`\begin{bmatrix}1&2\\5&0\end{bmatrix}`, tex`\begin{bmatrix}-1&-5\\-2&0\end{bmatrix}`], c: 4, a: 2, w: ['Row 1 becomes column 1.', 'الصف الأول بيبقى العمود الأول.'] },
    { q: 'If A is 3×3 and ' + tex`|A|=2` + ', then ' + tex`|3A|=`, o: ['6', '18', '54', '8'], a: 2, w: ['The 3 comes out of <b>every</b> row: ' + tex`3^3\cdot2=54` + '.', 'الـ 3 بتطلع من <b>كل</b> صف: ' + tex`3^3\cdot2=54` + '.'] }
  ];

  // the matrices of the written questions
  const A25 = [[2, 1, 3], [4, 2, 1], [3, 1, 2]], B25 = [[1, 3, 2], [2, 1, 4], [3, 0, 2]];
  const A23 = [[-1, 3, 2], [1, 4, 2], [0, -2, 3]], B23 = [[-2, 4, 1], [3, 2, -1], [3, 0, 2]];
  const A22 = [[2, 4], [3, 5]], B22 = [[4, 3], [1, 4]];

  H.chapters.la.final = {
    title: 'Matrices Pay the Rent', kicker: 'Final revision', run: 'final revision',
    ar: { title: 'المصفوفات هي اللي بتجيب الدرجات', kicker: 'المراجعة النهائية', run: 'المراجعة النهائية' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      // the doctors' questions of any lecture; the pattern sees the text without spaces and tags, then | and the source
      const norm = s => strip(s).replace(/[\s\u2061]+/g, '');
      const AQ = n => ((window.AR && window.AR.la && window.AR.la.lectures && window.AR.la.lectures[n]) || {}).quiz || [];
      const get = (n, re) => { const l = kit.course.lectures.find(l => l.n === n), i = l.quiz.findIndex(x => x.src && re.test(norm(x.q) + '|' + norm(x.src))), q = l.quiz[i], a = AQ(n)[i]; return q ? [Object.assign({}, q, { o: q.o.map(o => [o[0], noref(o[1])]) }), a && a.map(noref)] : null; };
      const wide = q => { const m = Math.max(...q.o.map(o => norm(o[0]).length)); return m <= 6 ? 4 : m <= 14 ? 2 : 1; };
      const rq = (id, ...res) => { const qs = res.map(([n, re]) => get(n, re)).filter(Boolean); return html`<${Box} kind="exam"><${Rapid} id=${id} qs=${qs} cols=${qs.map(g => wide(g[0]))} /></${Box}>`; };
      const page = (el, sec) => ({ el, sec });
      const b = s => '<bdi dir="ltr">' + s + '</bdi>';
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const p = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const h1 = (en, ar) => html`<${H1}>${t(en, ar)}</${H1}>`, h2 = (en, ar) => html`<${H2}>${X(en, ar)}</${H2}>`;
      const hand = (en, ar, red) => html`<${Hand} red=${red}>${X(en, ar)}</${Hand}>`;
      const talk = (who, en, ar, flip) => html`<${Talk} who=${who} flip=${flip}>${X(en, ar)}</${Talk}>`;
      const watch = (en, ar) => html`<${Box} kind="watch">${S(en, ar)}</${Box}>`;
      const box = (kind, el) => html`<${Box} kind=${kind}>${el}</${Box}>`;
      const ex = (h, lines, k) => html`<${Ex} t=${h} k=${k}>${lines}</${Ex}>`;
      const kn = (en, ar) => html`<${Kn} items=${A ? ar : en} />`;
      const sec = n => t('L' + n + ' · ' + LEC[n - 1].en, 'محاضرة ' + n + ' · ' + LEC[n - 1].ar);
      const know = n => html`<${H2}>${t('L' + n + ': you must know', 'محاضرة ' + n + ': لازم تعرف')}</${H2}>`;
      // tabs of a problem. st: one step (words, then formulas). F: a real paper. G: a lecture or sheet example. V: a variant of ours. R: the recipe
      const st = (en, ar, ...f) => [A ? ar : en].concat(f);
      const F = (n, y, w, q, s) => ({ n, from: t((/^Mid/.test(y) ? '' : 'Final ') + y + ' · ' + w, (/^Mid/.test(y) ? 'ميدتيرم ' : 'فاينل ') + b(y.replace('Midterm ', '') + ' · ' + w)), q, s });
      const G = (n, en, ar, q, s) => ({ n, from: t(en, ar), q, s });
      const V = (q, s) => ({ n: t('ours', 'من عندنا'), from: t('Our variant, new numbers', 'تدريب من عندنا بأرقام جديدة'), q, s });
      const R = (en, ar) => ({ n: t('Recipe', 'الوصفة'), r: A ? ar : en });
      const MK = (n, q, s) => ({ n, from: t('Mock final, our numbers', 'امتحان تجريبي بأرقامنا'), q, s });
      const prob = (id, ...tabs) => html`<${Prob} id=${'p-' + id} tabs=${tabs} />`;
      return [
        /* ── how to use, opener, map ── */
        page(html`
          ${h2('How to use this book', 'إزاي تستخدم الكتاب ده')}
          <div className="hf-laF-steps hf-in">
            <p><b>1</b><span>${X('<b>Rate yourself</b> below, one tap per lecture.', '<b>قيّم نفسك</b> تحت، دوسة لكل محاضرة.')}</span></p>
            <p><b>2</b><span>${X('<b>Hot list</b>, formula sheet, "which method?".', '<b>الـ hot list</b>، وورقة القوانين، وصفحة "أنهي طريقة؟".')}</span></p>
            <p><b>3</b><span>${X('<b>Lectures</b>, the shaky ones first.', '<b>المحاضرات</b>، والمهزوز الأول.')}</span></p>
            <p><b>4</b><span>${X('<b>The problems</b> with a pen, then the full mock.', '<b>المسائل</b> بالقلم، وبعدها الامتحان التجريبي الكامل.')}</span></p>
          </div>
          <${Ready} />
          <${ReadySum} />`, t('How to use this book', 'إزاي تستخدم الكتاب')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">★</span><span className="t">${A ? html`المراجعة النهائية<br/>الجبر الخطي` : html`Final revision<br/>Linear Algebra`}</span></div>
            <${Gap} h=${8} />${h1('Matrices Pay the Rent', 'المصفوفات هي اللي بتجيب الدرجات')}</div>
          ${talk('dev', 'Seven kinds of differential equations, matrices, Laplace... I have three days.', 'سبع أنواع معادلات، ومصفوفات، و Laplace... وفاضلي تلات أيام بس.')}
          ${talk('lens', 'Then look at the papers. In both of the two newest finals, <b>41 of the 60 marks</b> are determinants, systems and matrices.', 'يبقى بص على الامتحانات. في أحدث فاينالين، <b>41 درجة من 60</b> على المحددات والأنظمة والمصفوفات.', true)}
          ${talk('table', 'That is me: one row, one column, multiply, add. I never surprise anyone. I only punish a lost minus.', 'ده أنا: صف في عمود، واضرب واجمع. مابفاجئش حد. بس بعاقب اللي يضيّع سالب.')}`, t('Opener', 'البداية')),

        page(html`
          ${h2('The big picture: ten stops', 'الصورة الكبيرة: عشر محطات')}
          <div className="hf-laF-legend hf-in">${[1, 2, 3].map(g => html`<span key=${g}><i className=${'hf-laF-g' + g}></i>${GRP[g][A ? 1 : 0]}</span>`)}</div>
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
          ${p('Four finals and one midterm. Every final has <b>2 hours and 60 marks</b>, and Question 1 is always 20 choices of one mark. Tap a paper.', 'معانا أربع فاينالات وميدتيرم واحد. كل فاينل <b>ساعتين و 60 درجة</b>، وأول سؤال دايمًا 20 اختياري بدرجة. دوس على امتحان.')}
          <${Paper} />`, t('Anatomy of the final', 'تشريح الفاينل')),

        page(html`
          ${h2('Where the 60 marks go', 'الـ 60 درجة رايحة فين')}
          <div className="hf-laF-legend hf-in">${[[B1, 'Differential equations', 'معادلات تفاضلية'], [B2, 'Matrices and systems', 'مصفوفات وأنظمة'], [B3, 'Induction, Laplace, Fourier', 'استقراء و Laplace و Fourier']].map(g => html`<span key=${g[1]}><i style=${{ background: g[0] }}></i>${T(g[A ? 2 : 1])}</span>`)}</div>
          <${Marks} />
          ${p('We added the marks up from the papers. The two newest finals split the same way: 41 and 19.', 'جمعنا الدرجات من الورق نفسه. وأحدث فاينالين متقسمين زي بعض: 41 و 19.')}
          ${watch('The finals of 2023/24 and 2025/26 have <b>no question</b> on induction, Laplace or Fourier. The two older ones do. That is what happened, not a promise: <b>check with your doctors</b> what is included for you.', 'فاينل ' + b('2023/24') + ' و ' + b('2025/26') + ' <b>مفيهمش ولا سؤال</b> على الاستقراء أو Laplace أو Fourier، والأقدم منهم فيه. ده اللي حصل مش وعد: <b>اتأكد من الدكاترة</b> إيه اللي داخل عندك.')}`),

        page(html`
          ${h2('The hot list', 'الـ hot list')}
          ${p('Questions in the four finals. <b>Blue</b>: the two newest, and we rank by them. <b>Orange</b>: the two older. Last number: in how many finals.', 'عدد الأسئلة في الأربع فاينالات. <b>الأزرق</b> أحدث اتنين وبنرتب بيهم، <b>والبرتقالي</b> الأقدم. وآخر رقم: جه في كام فاينل.')}
          <${Hot} />`),

        page(html`
          ${h2('Which written problem, which paper?', 'أنهي مسألة مقالي في أنهي امتحان؟')}
          <${Types} />
          ${hand('25 = final 2025/26, M = midterm 2023/24', 'الرقم أول سنة في الفاينل، و M هو الميدتيرم')}`),

        page(html`
          ${h2('The choices that come back', 'الاختياري اللي بيرجع')}
          ${p('The same words, paper after paper. Learn these ten before anything new.', 'نفس الكلام من امتحان لامتحان. احفظ العشرة دول قبل أي حاجة جديدة.')}
          <${TB} cols="minmax(0,1.25fr) minmax(0,1.3fr) 42px" head=${true} rows=${[[t('asked', 'السؤال'), t('answer', 'الإجابة'), t('finals', 'كام')],
            [t('complementary solution', 'الـ complementary'), tex`y_c`, '4/4'], [t('repeated roots', 'جذور مكررة'), tex`c_1e^{\lambda x}+c_2xe^{\lambda x}`, '4/4'], [t('complex roots', 'جذور مركبة'), tex`\alpha\pm i\beta`, '4/4'],
            [t('Cramer’s formula', 'قانون Cramer'), tex`\Delta x/\Delta,\ \Delta y/\Delta`, '4/4'], [t('order of ', 'الـ order لـ ') + tex`y^{(n)}+y=0`, 'n', '4/4'], [tex`y''+9y=0`, t(tex`\cos3x` + ' and ' + tex`\sin3x`, 'فيها ' + tex`\cos3x` + ' و ' + tex`\sin3x`), '3/4'],
            [tex`\begin{vmatrix}6&2\\3&x\end{vmatrix}=0`, tex`x=1`, '3/4'], [t('2×2 plus 2×1', 'مصفوفة 2×2 زائد <bdi dir="ltr">2×1</bdi>'), 'can not do', '3/4'], [tex`(x\sin y)dx+\dots`, 'ODE', '3/4'], [t('degree of ', 'الـ degree لـ ') + tex`(y''')^2+\dots`, '2', '3/4']]} />`),

        page(html`
          ${h2('Printed strangely: solve first', 'مطبوع بشكل غريب: حل الأول')}
          ${kn(['<b>Final 2025/26, Q2 a i</b>: the sign between 2A and B looks like a division. Matrices have <b>no division</b>, so read ' + tex`2A+B` + '.',
            '<b>Final 2023/24, true or false 2</b>: it prints ' + tex`\frac{\partial M}{\partial x}=\frac{\partial N}{\partial y}` + '. The letters are exchanged: <b>False</b>.',
            '<b>Final 2023/24, 4 a ii</b>: this product is a lecture example. The slide ends with 4, but the last element is <b>8</b> ‡.',
            '<b>Final 2021/22, choice 10</b>: it says "general solution", but every option is a particular solution. The right one is ' + tex`y_p=2x^2e^{-5x}` + '.',
            '<b>Midterm 2023/24, Q3</b>: dy is written first. M is still the part with <b>dx</b>.'],
          ['في فاينل ' + b('2025/26 Q2 a i') + ': العلامة بين 2A و B شكلها قسمة. بس المصفوفات <b>مفيهاش قسمة</b>، فاقراها ' + tex`2A+B` + '.',
            'في فاينل ' + b('2023/24') + ' صح وغلط رقم 2: مكتوب ' + tex`\frac{\partial M}{\partial x}=\frac{\partial N}{\partial y}` + '. الحروف متبدلة، يبقى <b>False</b>.',
            'في فاينل ' + b('2023/24 Q4 a ii') + ': الضرب ده مثال في المحاضرة. السلايد كاتب آخر رقم 4، بس الصح <b>8</b> ‡.',
            'في فاينل ' + b('2021/22') + ' اختياري 10: بيقول "general solution" وكل الاختيارات particular. الصح ' + tex`y_p=2x^2e^{-5x}` + '.',
            'في ميدتيرم ' + b('2023/24 Q3') + ': كاتب dy الأول. برضه الـ M هي اللي مع <b>dx</b>.'])}
          ${hand('there is no official key: every answer was solved and checked', 'مفيش مفتاح إجابة رسمي، كل الحلول متراجعة')}`),

        /* ── formula sheet ── */
        page(html`
          ${h1('Formula sheet: first order', 'ورقة القوانين: الرتبة الأولى')}
          <${TB} head=${true} cols="106px minmax(0,1fr)" rows=${[[t('type', 'النوع'), t('form, and what you do', 'الشكل، وتعمل إيه')],
            ['Separable', tex`\frac{dy}{dx}=g(x)h(y)` + ': ' + tex`\int\frac{dy}{h(y)}=\int g(x)dx+c`],
            [tex`u=ax+by+c`, tex`\frac{du}{dx}=a+b\frac{dy}{dx}`],
            [tex`u=\frac yx`, tex`y=ux` + ', ' + tex`\frac{dy}{dx}=u+x\frac{du}{dx}`],
            ['Exact', tex`M_y=N_x` + ': ' + tex`f=\int M\,dx+h(y)`],
            [tex`\mu(x)`, tex`\mu=e^{\int A\,dx}` + ', ' + tex`A=\frac{M_y-N_x}{N}`],
            [tex`\mu(y)`, tex`\mu=e^{-\int B\,dy}` + ', ' + tex`B=\frac{M_y-N_x}{M}`],
            ['Linear', tex`y'+py=q` + ': ' + tex`\mu=e^{\int p\,dx}`],
            ['Bernoulli', tex`y'+py=qy^n` + ': ' + tex`u=y^{1-n}`]]} />
          ${hand('linear: ' + tex`\mu y=\int\mu q\,dx+c`, 'في الـ linear الحل ' + tex`\mu y=\int\mu q\,dx+c`)}`, t('Formula sheet', 'ورقة القوانين')),

        page(html`
          ${h2('The integrals these need', 'التكاملات اللي هتحتاجها')}
          <${TB} head=${true} cols="1fr 1fr" rows=${[[t('integral', 'التكامل'), t('answer (+ c)', 'الناتج (ومعاه c)')],
            [tex`\int y^{-2}\,dy`, tex`-\frac1y`], [tex`\int\frac{dy}y`, tex`\ln|y|`], [tex`\int\frac{f'}f\,dx`, tex`\ln|f|`], [tex`\int\frac{dx}{x^2+a^2}`, tex`\frac1a\tan^{-1}\frac xa`],
            [tex`\int e^{kx}\,dx`, tex`\frac1ke^{kx}`], [tex`\int\ln x\,dx`, tex`x\ln x-x`], [tex`\int\tan x\,dx`, tex`-\ln|\cos x|`], [tex`\int\sec^2x\,dx`, tex`\tan x`]]} />
          ${ex(t('Powers of e, for μ', 'أسس e، عشان ' + tex`\mu`), [tex`e^{\ln a}=a,\quad e^{k\ln x}=x^k,\quad e^{-\ln x}=\frac1x`], true)}
          ${hand(tex`e^{-2\ln x}=x^{-2}` + ', never ' + tex`-2x`, 'الـ ' + tex`e^{-2\ln x}=x^{-2}` + ' وعمرها ما تبقى ' + tex`-2x`, true)}`),

        page(html`
          ${h2('Second order, and determinants', 'الرتبة التانية والمحددات')}
          <${TB} head=${true} cols="100px minmax(0,1fr)" rows=${[[t('roots', 'الجذور'), t('solution', 'الحل')],
            [tex`\lambda_1\ne\lambda_2`, tex`y=c_1e^{\lambda_1x}+c_2e^{\lambda_2x}`], [tex`\lambda_1=\lambda_2`, tex`y=c_1e^{\lambda x}+c_2xe^{\lambda x}`], [tex`\alpha\pm i\beta`, tex`y=e^{\alpha x}(c_1\cos\beta x+c_2\sin\beta x)`]]} />
          ${p(tex`y''\to\lambda^2` + ', ' + tex`y'\to\lambda` + ', ' + tex`y\to1` + '. Not factoring? ' + tex`\lambda=\frac{-b\pm\sqrt{b^2-4ac}}{2a}` + '.', 'التحويل: ' + tex`y''\to\lambda^2` + ' و ' + tex`y'\to\lambda` + ' و ' + tex`y\to1` + '. مابتتحللش؟ ' + tex`\lambda=\frac{-b\pm\sqrt{b^2-4ac}}{2a}` + '.')}
          <${TB} cols="1fr 1fr" rows=${[[t('swap two rows', 'بدّل صفين'), tex`-|A|`], [t('one row times r', 'صف واحد في r'), tex`r|A|`], [t('all of A times r', 'المصفوفة كلها في r'), tex`r^n|A|`], [t('add a multiple of a row', 'زوّد مضاعف صف'), tex`|A|`], [t('product, inverse', 'الضرب والـ inverse'), tex`|A||B|,\ \ 1/|A|`], [t('zero row, equal rows', 'صف أصفار أو صفين زي بعض'), '0']]} />`),

        page(html`
          ${h2('Matrices on one page', 'المصفوفات في صفحة')}
          ${ex(t('2×2: exchange, change signs, divide', 'مصفوفة 2×2: بدّل، غيّر الإشارة، اقسم'), [texd`\begin{bmatrix}a&b\\c&d\end{bmatrix}^{-1}=\frac{1}{ad-bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}`], true)}
          ${ex(t('3×3 determinant: plus, minus, plus', 'محدد 3×3: زائد، ناقص، زائد'), [texd`a\begin{vmatrix}e&f\\h&i\end{vmatrix}-b\begin{vmatrix}d&f\\g&i\end{vmatrix}+c\begin{vmatrix}d&e\\g&h\end{vmatrix}`], true)}
          ${ex(t('Cramer', 'قاعدة Cramer'), [texd`x=\frac{\Delta x}{\Delta},\quad y=\frac{\Delta y}{\Delta},\quad z=\frac{\Delta z}{\Delta}`], true)}
          ${ex(t('3×3 inverse, two ways', 'الـ inverse لـ 3×3 بطريقتين'), [texd`[A\,|\,I]\to[I\,|\,A^{-1}]`, texd`A^{-1}=\frac{1}{|A|}\,(\text{cofactors})^T`], true)}`),

        page(html`
          ${h2('The older chapters', 'الفصول الأقدم')}
          <${TB} head=${true} cols="1fr 1fr" rows=${[['f(t)', 'F(s)'], ['1', tex`\frac1s`], [tex`t^n`, tex`\frac{n!}{s^{n+1}}`], [tex`e^{at}`, tex`\frac{1}{s-a}`], [tex`\cos\omega t`, tex`\frac{s}{s^2+\omega^2}`], [tex`\sin\omega t`, tex`\frac{\omega}{s^2+\omega^2}`], [tex`t\,f(t)`, tex`-F'(s)`], [tex`e^{at}f(t)`, tex`F(s-a)`]]} />
          ${ex(t('Fourier, period 2π', 'متسلسلة Fourier، الدورة ' + tex`2\pi`), [texd`f=\frac{a_0}2+\sum(a_n\cos nx+b_n\sin nx)`, tex`a_n=\frac1\pi\int_{-\pi}^{\pi}f\cos nx\,dx`, t(tex`a_0` + ' without cos, ' + tex`b_n` + ' with sin.', 'الـ ' + tex`a_0` + ' من غير cos، والـ ' + tex`b_n` + ' بـ sin.')], true)}`),

        /* ── which method ── */
        page(html`
          ${h1('Which method? Ask in this order', 'أنهي طريقة؟ اسأل بالترتيب ده')}
          <div className="hf-laF-steps hf-in">${(A ? [
            'فيه ' + tex`y''` + ' ومعاملات أرقام؟ <b>هات الجذور</b> ' + tex`\lambda` + '.',
            'تقدر تفصل كل y مع dy وكل x مع dx؟ <b>Separable</b>. جرّب تحلل الأول.',
            'مكتوبة ' + tex`M\,dx+N\,dy=0` + '؟ اختبر ' + tex`M_y=N_x` + '. متساويين: <b>exact</b>.',
            'شكلها ' + tex`y'+p(x)y=q(x)` + '؟ <b>Linear</b>. ولو فيه ' + tex`y^n` + ' على اليمين: <b>Bernoulli</b>.',
            'كل الحدود ليها نفس الدرجة، أو شايف ' + tex`\frac yx` + '؟ عوّض بـ ' + tex`u=\frac yx` + '.',
            'فيه مجموعة ' + tex`ax+by+c` + ' متكررة؟ سمّيها u.',
            'مش exact ومفيش حاجة نفعت؟ دوّر على ' + tex`\mu` + '.'
          ] : [
            'Is there a ' + tex`y''` + ' with number coefficients? <b>Find the roots</b> ' + tex`\lambda` + '.',
            'Can all y go with dy and all x with dx? <b>Separable</b>. Try to factor first.',
            'Written as ' + tex`M\,dx+N\,dy=0` + '? Test ' + tex`M_y=N_x` + '. Equal: <b>exact</b>.',
            'Does it fit ' + tex`y'+p(x)y=q(x)` + '? <b>Linear</b>. An extra ' + tex`y^n` + ' on the right: <b>Bernoulli</b>.',
            'All terms of the same degree, or you see ' + tex`\frac yx` + '? Put ' + tex`u=\frac yx` + '.',
            'One group ' + tex`ax+by+c` + ' repeats? Call it u.',
            'Not exact and nothing worked? Look for ' + tex`\mu` + '.'
          ]).map((x, i) => html`<p key=${i} style=${{ paddingBottom: '5px', borderBottom: '1px dotted var(--faint)' }}><b>${i + 1}</b><span>${T(x)}</span></p>`)}</div>
          ${p('One DE can fit two methods. Both give the same solution, so take the shorter. (The order is ours.)', 'ممكن معادلة تنفع بطريقتين، والحل واحد، فخد الأقصر. (الترتيب من عندنا.)')}`, t('Which method?', 'أنهي طريقة؟')),
        page(html`<${Fig} name="la-which" head=${t('Go down the ladder', 'انزل على السلم')} />`),
        page(html`
          ${h2('Name it in five seconds', 'سمّيها في خمس ثواني')}
          <${Deck} id="d-met" cards=${[
            [texd`\frac{dy}{dx}=\frac{y^2}{x}`, 0, 'y² goes under dy and x under dx.', 'الـ ' + tex`y^2` + ' تنزل تحت dy والـ x تحت dx.', 'Final 2025/26'],
            [texd`y''+5y'+6y=0`, 7, tex`\lambda^2+5\lambda+6=0` + ': the roots are −2 and −3.', 'المعادلة ' + tex`\lambda^2+5\lambda+6=0` + ' وجذورها ' + b('−2') + ' و ' + b('−3') + '.', 'Final 2023/24'],
            [texd`(2y^2x-3)dx+(2yx^2+7)dy=0`, 3, 'Both test derivatives are ' + tex`4xy` + '.', 'المشتقتين طالعين ' + tex`4xy` + '.', 'Final 2022/23'],
            [texd`\frac{dy}{dx}=(2x+y+7)^2`, 1, 'One group repeats. Put ' + tex`u=2x+y+7` + '.', 'فيه مجموعة واحدة. حط ' + tex`u=2x+y+7` + '.', 'Lecture 2'],
            [texd`x\frac{dy}{dx}=y+xe^{y/x}`, 2, 'Divide by x: everything becomes ' + tex`\frac yx` + '.', 'اقسم على x: كله يبقى ' + tex`\frac yx` + '.', 'Lecture 2'],
            [texd`\cos x\,\frac{dy}{dx}+y\sin x=1`, 5, 'Divide by cos x: ' + tex`p=\tan x` + ', ' + tex`q=\sec x` + '.', 'اقسم على cos x: ' + tex`p=\tan x` + ' و ' + tex`q=\sec x` + '.', 'Lecture 3'],
            [texd`x\frac{dy}{dx}=4y+x^2\sqrt y`, 6, 'The extra ' + tex`y^{1/2}` + ' on the right: ' + tex`n=\frac12` + '.', 'فيه ' + tex`y^{1/2}` + ' زيادة على اليمين: ' + tex`n=\frac12` + '.', 'Lecture 3'],
            [texd`(y^2+xy+y)dx+(x^2+3xy+2x)dy=0`, 4, 'Not exact. The difference over M gives ' + tex`-\frac1y` + ', so ' + tex`\mu=y` + '.', 'مش exact. الفرق على M بيدّي ' + tex`-\frac1y` + '، يبقى ' + tex`\mu=y` + '.', 'Lecture 3'],
            [texd`(x^2+4)y'=2xy`, 0, 'Divide by y and by ' + tex`x^2+4` + '. (Linear also works, but it is longer.)', 'اقسم على y وعلى ' + tex`x^2+4` + '. (والـ linear تنفع برضه بس أطول.)', 'Midterm 2023/24'],
            [texd`\frac{dy}{dx}=\frac{x+y}{x-y}`, 2, 'Top and bottom have degree 1. Divide by x.', 'البسط والمقام درجتهم 1. اقسم على x.', 'Lecture 2'],
            [texd`\frac{dy}{dx}-\frac{3y}{x}=x`, 5, tex`p=-\frac3x` + ', so ' + tex`\mu=x^{-3}` + '.', 'عندك ' + tex`p=-\frac3x` + ' يبقى ' + tex`\mu=x^{-3}` + '.', 'Sheet 2'],
            [texd`y''+9y=0`, 7, 'No ' + tex`y'` + ', so ' + tex`\lambda^2+9=0` + ' and ' + tex`\lambda=\pm3i` + '.', 'مفيش ' + tex`y'` + '، يبقى ' + tex`\lambda^2+9=0` + ' و ' + tex`\lambda=\pm3i` + '.', 'Final 2023/24']
          ]} />
          ${hand('pick the shortest way', 'اختار أقصر طريق')}`),
        /* ── the course, lecture by lecture ── */
        page(html`
          ${know(1)}
          ${kn(['<b>ODE</b>: d or primes, one independent variable. <b>PDE</b>: ' + tex`\partial` + ', two or more.', '<b>Order</b>: the highest derivative. <b>Degree</b>: the exponent on <b>that</b> derivative only.',
            '<b>Linear</b>: y and its derivatives have power 1, and the coefficients have x only or are numbers.', 'What breaks it: ' + tex`y^7` + ', ' + tex`yy'''` + ', ' + tex`e^y` + ', ' + tex`\sin y` + '. What does not: ' + tex`x^2y'` + '.',
            'Linear is <b>homogeneous</b> when the right side is 0, after every y moves left.', '<b>Explicit</b> solution: y alone, as ' + tex`y=2\sin x` + '. <b>Implicit</b>: y mixed with x.'],
          ['الـ <b>ODE</b>: فيها d أو شرطة، ومتغير مستقل واحد. الـ <b>PDE</b>: فيها ' + tex`\partial` + ' ومتغيرين أو أكتر.', 'الـ <b>order</b> أعلى مشتقة. والـ <b>degree</b> الأس اللي على المشتقة <b>دي</b> بس.',
            'الـ <b>linear</b>: كل y ومشتقاتها أسها 1، والمعاملات فيها x بس أو أرقام.', 'اللي يبوّظها: ' + tex`y^7` + ' و ' + tex`yy'''` + ' و ' + tex`e^y` + ' و ' + tex`\sin y` + '. واللي عادي: ' + tex`x^2y'` + '.',
            'الـ linear تبقى <b>homogeneous</b> لو اليمين صفر، بعد ما كل y تروح الشمال.', 'الحل الـ <b>explicit</b>: الـ y لوحدها زي ' + tex`y=2\sin x` + '. والـ <b>implicit</b>: الـ y جوه مع x.'])}
          ${watch('In ' + tex`(y''')^2+(y'')^5+y^7=y` + ' the degree is <b>2</b>. The 5 and the 7 are there to catch you.', 'في ' + tex`(y''')^2+(y'')^5+y^7=y` + ' الـ degree هو <b>2</b>. الـ 5 والـ 7 محطوطين عشان توقع.')}`, sec(1)),
        page(html`<${Fig} name="la-degree" head=${t('Tap the highest derivative', 'دوس على أعلى مشتقة')} />`),
        page(html`${rq('r-l1', [1, /^Theequationofd8y/], [1, /^Theequation\(d4ydx4\)2/], [1, /^Whichofthefollowingisafirst/])}`),
        page(html`
          ${box('pencil', html`${S('Linear (L) or nonlinear (N)? From Sheet 1 and Sheet 2.', 'المعادلة linear (L) ولا nonlinear (N)؟ من شيت 1 و 2.')}
          <${Sort} id="s-lin" bins=${[['L', 'linear'], ['N', 'nonlinear']]} items=${[[tex`y'''+xy''+x^2y'=y`, 0], [tex`yy'''+xy''+x^2y'=y`, 1], [tex`y'''+xy''+x^2y'=e^y`, 1], [tex`y''+xy=\sin x`, 0], [tex`y'+y^2=5x`, 1], [tex`dy+xy\,dx=0`, 0]]} />`)}
          ${p('No paper we have asks this directly, but it is all of Sheet 1.', 'مفيش امتحان معانا سأله بشكل مباشر، بس هو شيت 1 كله.')}`),

        page(html`
          ${know(2)}
          ${kn(['<b>Separable</b>: factor into (x part)(y part). A sum such as ' + tex`x+y` + ' does not separate, but ' + tex`xy+x=x(y+1)` + ' does.', 'One constant is enough, and you write it <b>when you integrate</b>, not at the end.',
            'From ln: ' + tex`\ln|y|=g+c` + ' gives ' + tex`y=Ce^{g}` + '. The C <b>multiplies</b>.', '<b>IVP</b>: a condition ' + tex`y(x_0)=y_0` + ' gives the value of c.',
            '<b>Substitutions</b>: ' + tex`u=ax+by+c` + ' for one repeated group; ' + tex`u=\frac yx` + ' when all terms have the same degree.', 'If the DE has ' + tex`\frac{dx}{dy}` + ', you may use ' + tex`u=\frac xy` + '.'],
          ['الـ <b>separable</b>: حلل لـ (حاجة في x)(حاجة في y). المجموع ' + tex`x+y` + ' ماينفصلش، بس ' + tex`xy+x=x(y+1)` + ' ينفصل.', 'ثابت واحد كفاية، وبيتكتب <b>ساعة التكامل</b> مش في الآخر.',
            'من الـ ln: لو ' + tex`\ln|y|=g+c` + ' يبقى ' + tex`y=Ce^{g}` + '. الـ C <b>بتتضرب</b>.', 'الـ <b>IVP</b>: شرط زي ' + tex`y(x_0)=y_0` + ' بيجيبلك c.',
            'التعويض: ' + tex`u=ax+by+c` + ' لمجموعة متكررة، و ' + tex`u=\frac yx` + ' لما كل الحدود نفس الدرجة.', 'لو المعادلة فيها ' + tex`\frac{dx}{dy}` + ' ممكن تاخد ' + tex`u=\frac xy` + '.'])}
          ${watch('Put c in <b>before</b> you turn the fraction over: ' + tex`y=-\frac{1}{x^2+c}` + ', not ' + tex`-\frac{1}{x^2}+c` + '.', 'حط الـ c <b>قبل</b> ما تقلب الكسر: ' + tex`y=-\frac{1}{x^2+c}` + ' مش ' + tex`-\frac{1}{x^2}+c` + '.')}`, sec(2)),
        page(html`
          ${rq('r-l2', [2, /^ThesolutionoffirstorderODE/])}
          ${talk('dev', 'I got ' + tex`y=-\frac{1}{x^2}+c` + '. Close enough?', 'أنا طلعت ' + tex`y=-\frac{1}{x^2}+c` + '. قريبة كفاية؟')}
          ${talk('lens', 'No. Differentiate it: you get ' + tex`\frac{2}{x^3}` + ', and that is not ' + tex`2xy^2` + '. One look back catches it.', 'لأ. اشتقها: هتطلع ' + tex`\frac{2}{x^3}` + '، ودي مش ' + tex`2xy^2` + '. بصة واحدة لورا بتكشفها.', true)}`),
        page(html`
          ${h2('Put the steps in order', 'رتّب الخطوات')}
          <${Order} id="o-sep" mix=${[3, 0, 4, 2, 1]} steps=${A ? ['حلل الطرف اليمين', 'كل y مع dy وكل x مع dx', 'كامل الطرفين وزوّد c', 'استخدم الشرط لو موجود', 'هات y لوحدها لو سهلة'] : ['Factor the right side', 'All y with dy, all x with dx', 'Integrate both sides, add c', 'Use the condition, if any', 'Get y alone if it is easy']} />`),

        page(html`
          ${know(3)}
          ${kn(['<b>Exact</b>: ' + tex`\frac{\partial M}{\partial y}=\frac{\partial N}{\partial x}` + '. M is with dx, N is with dy, whichever is written first.', 'Solution: an equation ' + tex`f(x,y)=c` + ' with ' + tex`f_x=M` + ', ' + tex`f_y=N` + '.',
            '<b>Integrating factor</b>: difference over N has x only: ' + tex`\mu(x)` + '. Over M has y only: ' + tex`\mu(y)` + ', with a <b>minus</b>.', 'Multiply the <b>whole</b> equation by ' + tex`\mu` + '.',
            '<b>Linear</b>: make the coefficient of ' + tex`y'` + ' equal to 1, then read p <b>with its sign</b>.', '<b>Bernoulli</b>: ' + tex`u=y^{1-n}` + ' gives ' + tex`u'+(1-n)pu=(1-n)q` + '.'],
          ['الـ <b>exact</b>: ' + tex`\frac{\partial M}{\partial y}=\frac{\partial N}{\partial x}` + '. الـ M مع dx والـ N مع dy مهما كان الترتيب.', 'الحل معادلة ' + tex`f(x,y)=c` + ' وفيها ' + tex`f_x=M` + ' و ' + tex`f_y=N` + '.',
            'الـ <b>integrating factor</b>: الفرق على N طلع x بس: ' + tex`\mu(x)` + '. على M طلع y بس: ' + tex`\mu(y)` + ' ومعاها <b>سالب</b>.', 'اضرب المعادلة <b>كلها</b> في ' + tex`\mu` + '.',
            'الـ <b>linear</b>: خلي معامل ' + tex`y'` + ' بواحد، وبعدين اقرا p <b>بإشارتها</b>.', 'الـ <b>Bernoulli</b>: ' + tex`u=y^{1-n}` + ' بتدّي ' + tex`u'+(1-n)pu=(1-n)q` + '.'])}
          ${hand('no paper asked linear or Bernoulli yet, but both are in the lecture', 'مفيش امتحان سأل في الـ linear أو الـ Bernoulli لحد دلوقتي، بس الاتنين في المحاضرة')}`, sec(3)),
        page(html`<${Fig} name="la-exact" head=${t('The test: the letters cross over', 'الاختبار: الحروف بتبدّل')} />`),
        page(html`${rq('r-l3', [3, /^TheexactDEM/], [3, /^TheDE\(2y2x/], [3, /^If∂M∂y≠/])}`),

        page(html`
          ${know(4)}
          ${kn(['<b>Principle</b>: ' + tex`P_1` + ' is true, and ' + tex`P_k` + ' true makes ' + tex`P_{k+1}` + ' true. Then ' + tex`P_n` + ' is true for every natural n.', '<b>Replace k by k + 1</b> everywhere, in brackets: ' + tex`2k+1` + ' becomes ' + tex`2k+3` + '.',
            'The new term is the last term with n = k + 1: ' + tex`2^{n-1}` + ' gives ' + tex`2^k` + '.', 'Start from the <b>left</b> side of ' + tex`P_{k+1}` + ' and use the hypothesis once.', 'Trying many cases is not a proof: ' + tex`2^{11}-1=23\times89` + '.'],
          ['المبدأ: ' + tex`P_1` + ' صح، ولو ' + tex`P_k` + ' صح يبقى ' + tex`P_{k+1}` + ' صح. ساعتها ' + tex`P_n` + ' صح لكل عدد طبيعي.', 'حط <b>k + 1 مكان k</b> في كل حتة بأقواس: ' + tex`2k+1` + ' تبقى ' + tex`2k+3` + '.',
            'الحد الجديد هو آخر حد لما n تبقى ' + tex`k+1` + ': الـ ' + tex`2^{n-1}` + ' تدّي ' + tex`2^k` + '.', 'ابدأ من الطرف <b>الشمال</b> بتاع ' + tex`P_{k+1}` + ' واستخدم الفرض مرة.', 'تجربة حالات كتير مش إثبات: ' + tex`2^{11}-1=23\times89` + '.'])}
          ${watch(tex`2^k+2^k=2^{k+1}` + '. Never ' + tex`4^k` + '.', 'المجموع ' + tex`2^k+2^k=2^{k+1}` + '. وعمره ما يبقى ' + tex`4^k` + '.')}
          ${hand('older finals only: check if it is included for you', 'في الفاينالات الأقدم بس: اتأكد هو داخل عندك ولا لأ')}`, sec(4)),
        page(html`${rq('r-l4', [4, /^Inthemathematicalinductionwereplace/], [4, /^Thesumofthefirstkeven/])}
          ${talk('scales', 'The base case is one line. Forget it, and the whole proof stands on nothing.', 'أول حالة سطر واحد. لو نسيتها، الإثبات كله واقف على الهوا.')}`),

        page(html`
          ${know(5)}
          ${kn(['2×2: ' + tex`ad-bc` + '. Main diagonal <b>minus</b> the other.', '3×3 by the first row: signs <b>plus, minus, plus</b>.', 'Diagonal rule (3×3 only): repeat columns 1 and 2; three products down right, minus three down left.',
            'A row or column with zeros? Expand along it: the sign of place (i, k) is ' + tex`(-1)^{i+k}` + '.', 'Triangular: multiply the main diagonal.', '4×4: make it triangular, and keep every sign and factor outside.', 'A has an inverse exactly when ' + tex`|A|\ne0` + ' (nonsingular).'],
          ['مصفوفة 2×2: ' + tex`ad-bc` + '. القطر الرئيسي <b>ناقص</b> التاني.', 'مصفوفة 3×3 بالصف الأول: الإشارات <b>زائد، ناقص، زائد</b>.', 'قاعدة الأقطار (3×3 بس): كرر أول عمودين، تلات أضراب لتحت يمين ناقص تلاتة لتحت شمال.',
            'فيه صف أو عمود أصفاره كتير؟ فك بيه، وإشارة المكان ' + tex`(-1)^{i+k}` + '.', 'المثلثية: اضرب القطر الرئيسي.', 'مصفوفة 4×4: خليها مثلثية، وسيب كل إشارة وكل عامل بره.', 'المصفوفة A ليها inverse لو ' + tex`|A|\ne0` + ' بس (nonsingular).'])}
          ${watch('A zero on the main diagonal does <b>not</b> make the determinant 0: ' + tex`\begin{vmatrix}0&1\\-1&0\end{vmatrix}=1` + '.', 'صفر على القطر <b>مش</b> معناه إن المحدد صفر: ' + tex`\begin{vmatrix}0&1\\-1&0\end{vmatrix}=1` + '.')}`, sec(5)),
        page(html`<${Fig} name="la-expand" head=${t('Cross out, multiply, add', 'اشطب واضرب واجمع')} />`),
        page(html`${rq('r-l5', [5, /^IfA=\[K234\]/], [5, /^ThedeterminantofA=\[01/], [5, /^If\|2x58x\|/])}`),

        page(html`
          ${know(6)}
          ${kn(['For as many equations as unknowns, with ' + tex`\Delta\ne0` + ': exactly one solution.', '<b>Arrange first</b>: same order of unknowns, constants alone on the right, <b>0</b> for a missing unknown.', tex`\Delta x` + ': the constants replace column 1. ' + tex`\Delta y` + ': column 2. ' + tex`\Delta z` + ': column 3.',
            'The slides write D, the exams write ' + tex`\Delta` + '. The same thing.', tex`\Delta=0` + ': the rule cannot be used. ' + tex`\Delta x=0` + ' alone is fine: ' + tex`x=0` + '.', 'Gauss-Jordan is the book’s other way, shorter for big systems.'],
          ['بتنفع لما عدد المعادلات قد عدد المجاهيل و ' + tex`\Delta\ne0` + ': حل واحد بالظبط.', '<b>رتّب الأول</b>: نفس ترتيب المجاهيل، والثوابت لوحدها يمين، و<b>صفر</b> للمجهول الناقص.', 'في ' + tex`\Delta x` + ' الثوابت مكان العمود الأول، و ' + tex`\Delta y` + ' التاني، و ' + tex`\Delta z` + ' التالت.',
            'السلايدات بتكتب D والامتحانات بتكتب ' + tex`\Delta` + '. نفس الحاجة.', 'لو ' + tex`\Delta=0` + ' القاعدة ماتنفعش. إنما ' + tex`\Delta x=0` + ' لوحدها عادي: ' + tex`x=0` + '.', 'طريقة Gauss-Jordan في الكتاب، وأقصر للأنظمة الكبيرة.'])}
          ${hand('one system in every written part since 2022/23', 'نظام في كل مقالي من ' + b('2022/23'))}`, sec(6)),
        page(html`
          ${rq('r-l6', [6, /^ThesolutionbyusingCramer/])}
          ${p('The wrong choices divide by z or y instead of ' + tex`\Delta` + ', or give ' + tex`y` + ' the determinant of z. Every bottom must be ' + tex`\Delta` + '.', 'الاختيارات الغلط بتقسم على z أو y بدل ' + tex`\Delta` + '، أو بتدّي ' + tex`y` + ' محدد z. لازم كل المقامات ' + tex`\Delta` + '.')}`),

        page(html`
          ${know(7)}
          ${kn(['<b>Complementary</b> ' + tex`y_c` + ': solves the homogeneous case. <b>Particular</b> ' + tex`y_p` + ': any solution of the full equation. ' + tex`y_G=y_c+y_p` + '.', 'Order n: n independent solutions and <b>n constants</b>. Count them.',
            'Root 0 gives a constant alone: ' + tex`c_1e^{0x}=c_1` + '.', 'Order 3 or 4: take ' + tex`\lambda` + ' out, group, or write a square in ' + tex`\lambda^2` + '.', '<b>IVP</b>: both conditions at one point. <b>BVP</b>: at two points, and it may have no solution.', tex`D=\frac{d}{dx}` + ', so ' + tex`(D^2+9)y=0` + ' is ' + tex`y''+9y=0` + '.'],
          ['الـ <b>complementary</b> ' + tex`y_c` + ' حل الـ homogeneous. والـ <b>particular</b> ' + tex`y_p` + ' أي حل للمعادلة كاملة. و ' + tex`y_G=y_c+y_p` + '.', 'رتبة n يعني n حلول مستقلة و <b>n ثوابت</b>. عِدّهم.',
            'الجذر صفر بيدّي ثابت لوحده: ' + tex`c_1e^{0x}=c_1` + '.', 'رتبة 3 أو 4: خد ' + tex`\lambda` + ' عامل، أو جمّع، أو اكتبها مربع في ' + tex`\lambda^2` + '.', 'الـ <b>IVP</b>: الشرطين عند نقطة واحدة. والـ <b>BVP</b>: عند نقطتين، وممكن مالوش حل.', 'الـ ' + tex`D=\frac{d}{dx}` + ' يعني ' + tex`(D^2+9)y=0` + ' هي ' + tex`y''+9y=0` + '.'])}
          ${watch(tex`y''+9y=0` + ' gives cos and sin. ' + tex`y''-9y=0` + ' gives ' + tex`e^{3x}` + ' and ' + tex`e^{-3x}` + '.', 'المعادلة ' + tex`y''+9y=0` + ' بتدّي cos و sin. و ' + tex`y''-9y=0` + ' بتدّي ' + tex`e^{3x}` + ' و ' + tex`e^{-3x}` + '.')}`, sec(7)),
        page(html`
          ${box('pencil', html`${S('Which case? <b>D</b> distinct, <b>R</b> repeated, <b>C</b> complex.', 'أنهي حالة؟ <b>D</b> مختلفين، <b>R</b> مكررين، <b>C</b> مركبين.')}
          <${Sort} id="s-case" bins=${[['D', t('real, distinct', 'حقيقي مختلف')], ['R', t('repeated', 'مكرر')], ['C', t('complex', 'مركب')]]} items=${[[tex`y''+5y'+6y=0`, 0], [tex`y''+2y'+y=0`, 1], [tex`y''+4y'+13y=0`, 2], [tex`y''-4y'+4y=0`, 1], [tex`y''+9y=0`, 2], [tex`2y''-8y=0`, 0], [tex`y''-10y'+25y=0`, 1]]} />`)}
          ${p('Quick test: ' + tex`b^2-4ac` + ' positive, zero, negative.', 'اختبار سريع: ' + tex`b^2-4ac` + ' موجب، صفر، سالب.')}`),
        page(html`${rq('r-l7', [7, /^Ifwehaveλ1,λ2repeated/], [7, /^Whenλ1,λ2arecomplex/], [7, /^ThegeneralsolutionyG/])}`),

        page(html`
          ${know(8)}
          ${kn(['<b>Add, subtract</b>: same size only, place by place.', '<b>AB</b> exists when columns of A = rows of B. Element (i, j) = row i of A times column j of B.', tex`AB\ne BA` + ' in general, and ' + tex`(AB)^T=B^TA^T` + ', ' + tex`(AB)^{-1}=B^{-1}A^{-1}` + ': the order turns.',
            '<b>Identity</b>: ones on the diagonal, zeros elsewhere. <b>Square</b>: rows = columns. <b>Transpose</b>: rows become columns.', 'Symmetric: ' + tex`A^T=A` + '. Skew symmetric: ' + tex`A^T=-A` + '.', tex`AX=B` + ' gives ' + tex`X=A^{-1}B` + '. ' + tex`(A^{-1})^{-1}=A` + '.', tex`AX=O` + ': only ' + tex`X=O` + ' if A is nonsingular; infinitely many if it is singular.'],
          ['الجمع والطرح: لازم <b>نفس المقاس</b>، وكل مكان مع مكانه.', 'الضرب <b>AB</b> ينفع لو أعمدة A قد صفوف B. وكل عنصر = صف من A في عمود من B.', 'غالبًا ' + tex`AB\ne BA` + '. و ' + tex`(AB)^T=B^TA^T` + ' و ' + tex`(AB)^{-1}=B^{-1}A^{-1}` + ': الترتيب بيتعكس.',
            'الـ <b>identity</b>: وحايد على القطر والباقي أصفار. الـ <b>square</b>: الصفوف قد الأعمدة. الـ <b>transpose</b>: الصفوف تبقى أعمدة.', 'الـ symmetric: ' + tex`A^T=A` + '. والـ skew symmetric: ' + tex`A^T=-A` + '.', 'لو ' + tex`AX=B` + ' يبقى ' + tex`X=A^{-1}B` + '. و ' + tex`(A^{-1})^{-1}=A` + '.', 'لو ' + tex`AX=O` + ': الـ nonsingular حلها ' + tex`X=O` + ' بس، والـ singular حلولها مالهاش آخر.'])}`, sec(8)),
        page(html`
          ${box('pencil', html`${S('A is 2×2, B is 2×1, C is 2×3. Can (✓) or can not do (✗)? Ours.', 'المصفوفة A مقاسها 2×2 و B مقاسها <bdi dir="ltr">2×1</bdi> و C مقاسها <bdi dir="ltr">2×3</bdi>. ينفع ✓ ولا ماينفعش ✗؟ من عندنا.')}
          <${Sort} id="s-size" bins=${[['✓', t('can', 'ينفع')], ['✗', t('can not', 'ماينفعش')]]} items=${[[tex`A+5B`, 1], [tex`AB`, 0], [tex`BA`, 1], [tex`AC`, 0], [tex`CA`, 1], [tex`A^2`, 0], [tex`C^TB`, 0]]} />`)}
          ${p(tex`C^T` + ' is 3×2, so ' + tex`C^TB` + ' is 3×1.', 'الـ ' + tex`C^T` + ' مقاسها <bdi dir="ltr">3×2</bdi>، يبقى ' + tex`C^TB` + ' مقاسها <bdi dir="ltr">3×1</bdi>.')}`),
        page(html`${rq('r-l8', [8, /^IfwehaveA=\[6933\]/], [8, /^IfA=\[2164\]/])}`),

        page(html`
          ${know(9)}
          ${kn([tex`F(s)=L[f]=\int_0^\infty e^{-st}f(t)\,dt` + '. The answer has <b>s</b> only.', 'cos has <b>s</b> on top, sin has <b>ω</b> on top.', 'Times ' + tex`e^{at}` + ': every s becomes ' + tex`s-a` + '. Times t: ' + tex`-F'(s)` + '. Times ' + tex`t^2` + ': ' + tex`+F''(s)` + '.', tex`\sin^2` + ' or a product of sin and cos: use an identity first.',
            '<b>Inverse</b>: read the table backwards. A quadratic below: complete the square. Factors below: partial fractions.', tex`L[y']=sY-y(0)` + ', ' + tex`L[y'']=s^2Y-sy(0)-y'(0)` + '.'],
          ['التعريف: ' + tex`F(s)=\int_0^\infty e^{-st}f(t)\,dt` + '. والناتج فيه <b>s</b> بس.', 'الـ cos فوقها <b>s</b>، والـ sin فوقها <b>ω</b>.', 'الضرب في ' + tex`e^{at}` + ': كل s تبقى ' + tex`s-a` + '. الضرب في t: ' + tex`-F'(s)` + '. وفي ' + tex`t^2` + ': ' + tex`+F''(s)` + '.', 'لو ' + tex`\sin^2` + ' أو ضرب sin في cos: متطابقة الأول.',
            'العكس: اقرا الجدول من ورا. تحت تربيعي: كمّل المربع. تحت عوامل: كسور جزئية.', 'المشتقات: ' + tex`L[y']=sY-y(0)` + ' و ' + tex`L[y'']=s^2Y-sy(0)-y'(0)` + '.'])}
          ${hand('older finals only: check if it is included for you', 'في الفاينالات الأقدم بس: اتأكد هو داخل عندك ولا لأ')}`, sec(9)),
        page(html`${rq('r-l9', [9, /^TheLaplacetransformofcoswt/], [9, /^TheinverseLaplacetransformof1s\+2/], [9, /^TheLaplacetransformL\[3t/])}`),

        page(html`
          ${know(10)}
          ${ex(t('Period 2L', 'الدورة ' + tex`2L`), [texd`f=\frac{a_0}2+\sum_{n=1}^\infty\left(a_n\cos\frac{n\pi x}L+b_n\sin\frac{n\pi x}L\right)`, texd`b_n=\frac1L\int_{-L}^{L}f(x)\sin\frac{n\pi x}L\,dx`], true)}
          ${kn(['Period 2π: put ' + tex`L=\pi` + '. L is <b>half</b> of the period.', 'Find ' + tex`a_0` + ' alone, never from ' + tex`a_n` + '.', tex`\sin n\pi=0` + ' and ' + tex`\cos n\pi=(-1)^n` + '.', 'At a jump the series gives the <b>average</b> of the two sides.', 'f even: only cosines (and ' + tex`a_0` + '). f odd: only sines.'],
          ['الدورة ' + tex`2\pi` + ': حط ' + tex`L=\pi` + '. الـ L <b>نص</b> الدورة.', 'هات ' + tex`a_0` + ' لوحدها، ماتجيبهاش من ' + tex`a_n` + '.', 'احفظ ' + tex`\sin n\pi=0` + ' و ' + tex`\cos n\pi=(-1)^n` + '.', 'عند القفزة المتسلسلة بتدّي <b>متوسط</b> الناحيتين.', 'الدالة الزوجية: cos بس ومعاها ' + tex`a_0` + '. والفردية: sin بس.'])}
          ${hand('older finals only: check if it is included for you', 'في الفاينالات الأقدم بس: اتأكد هو داخل عندك ولا لأ')}`, sec(10)),
        page(html`${rq('r-l10', [10, /^TheFourierseriesforcontinuous/])}`),
        /* ── the problems that always come up ── */
        page(html`
          ${h1('The problems that always come up', 'المسائل اللي دايمًا بتيجي')}
          ${p('Every written problem type of the papers and the lectures, one page each. Read the <b>recipe</b> tab, then solve the exam’s own problem on paper before you open a step.', 'كل نوع مسألة مقالي في الامتحانات والمحاضرات في صفحة. اقرا تاب <b>الوصفة</b>، وحل مسألة الامتحان على ورقة قبل ما تفتح الخطوات.')}
          <${TB} head=${true} cols="26px minmax(0,1fr) 92px" rows=${[['', t('problem', 'المسألة'), t('asked in', 'جت في')],
            ['A', t('Separable, exact, exact or not', 'الـ separable والـ exact'), 'M, 22, 25'], ['B', t('u, μ, linear, Bernoulli', 'تعويض u و μ و linear و Bernoulli'), t('sheets', 'الشيتات')], ['C', t('Second order DE', 'الرتبة التانية'), '23, 25'],
            ['D', t('Determinants, find x', 'المحددات، وهات x'), 'Q1'], ['E', t('A system, Cramer’s rule', 'نظام بقاعدة Cramer'), 'M, 22, 23, 25'], ['F', t('2A + B, AB', 'عمليات وضرب'), '22, 23, 25'], ['G', t('Inverse 2×2 and 3×3', 'الـ inverse لـ 2×2 و 3×3'), '22, 23, 25'], ['H', t('Induction, Laplace, Fourier', 'استقراء و Laplace و Fourier'), '21, 22']]} />
          ${hand('do E, F and G first: they carry the most marks', 'ابدأ بـ E و F و G: عليهم أكبر درجات')}`, t('The problems', 'المسائل')),

        page(html`
          ${h2('A1. Separable', 'المسألة A1: فصل المتغيرات')}
          ${prob('sep', R(['Factor the right side: ' + tex`g(x)\cdot h(y)` + '.', 'All y with dy, all x with dx. Only multiply and divide.', 'Integrate both sides and write <b>one</b> c now.', 'Get y alone if it is easy.', 'Differentiate your answer to check it.'],
            ['حلل الطرف اليمين: ' + tex`g(x)\cdot h(y)` + '.', 'كل y مع dy وكل x مع dx. ضرب وقسمة بس.', 'كامل الطرفين واكتب c <b>واحدة</b> دلوقتي.', 'هات y لوحدها لو سهلة.', 'اشتق إجابتك عشان تتأكد.']),
            F('25/26', '2025/26', 'Q3 b i', 'Solve: ' + tex`\frac{dy}{dx}=\frac{y^2}{x}` + ' (by using separable)', [
              st('Separate.', 'افصل.', texd`\frac{dy}{y^2}=\frac{dx}{x}`), st('Integrate both sides.', 'كامل الطرفين.', texd`-\frac1y=\ln|x|+c`), st('Get y alone. (' + tex`y=0` + ' is a solution too ‡.)', 'هات y. (و ' + tex`y=0` + ' حل كمان ‡.)', texd`y=-\frac{1}{\ln|x|+c}`)]),
            F('22/23', '2022/23', 'Q3 b i, and Midterm 2023/24 Q2', 'Solve: ' + tex`(x^2+4)y'=2xy`, [
              st('Divide by y and by ' + tex`x^2+4` + '.', 'اقسم على y وعلى ' + tex`x^2+4` + '.', texd`\frac{dy}y=\frac{2x}{x^2+4}\,dx`), st('The top is the derivative of the bottom.', 'البسط هو مشتقة المقام.', texd`\ln|y|=\ln(x^2+4)+c`), st('Remove ln: the constant <b>multiplies</b>.', 'شيل الـ ln: الثابت <b>بيتضرب</b>.', texd`y=C(x^2+4)`)]),
            V('Solve: ' + tex`\frac{dy}{dx}=\frac{3x^2}{y}` + ', ' + tex`y(0)=4`, [
              st('Separate.', 'افصل.', texd`y\,dy=3x^2\,dx`), st('Integrate.', 'كامل.', texd`\frac{y^2}2=x^3+c`), st('At ' + tex`x=0,\ y=4` + ': ' + tex`c=8` + '. y is positive there, so take +√.', 'عند ' + tex`x=0,\ y=4` + ': ' + tex`c=8` + '. والـ y موجبة هناك فخد الجذر الموجب.', texd`y=\sqrt{2x^3+16}`)]))}`, t('A. Separable and exact', 'A: الـ separable والـ exact')),

        page(html`
          ${h2('A2. Factor first, then separate', 'المسألة A2: حلل الأول وبعدين افصل')}
          ${prob('fac', G('L2', 'Lecture 2, marked as very important in the section', 'محاضرة 2، والسكشن معلّم عليها مهمة جدًا', 'Solve: ' + tex`(x^2y+2x^2)\frac{dy}{dx}=xy+2y+x+2`, [
              st('Factor both sides.', 'حلل الطرفين.', texd`x^2(y+2)\frac{dy}{dx}=(x+2)(y+1)`), st('Separate and split.', 'افصل وقسّم الكسور.', texd`\left(1+\frac1{y+1}\right)dy=\left(\frac1x+\frac2{x^2}\right)dx`), st('Integrate. Leave it implicit.', 'كامل. وسيبها implicit.', texd`y+\ln|y+1|=\ln|x|-\frac2x+c`)]),
            G('IVP', 'Lecture 2', 'محاضرة 2', 'Solve: ' + tex`\frac{dy}{dx}=e^{x+y-1}` + ', ' + tex`y(0)=1`, [
              st('Split the power.', 'قسّم الأس.', texd`\frac{dy}{dx}=e^x\,e^{y-1}`), st('Separate and integrate.', 'افصل وكامل.', texd`e^x=-e^{1-y}+c`), st('Put ' + tex`x=0,\ y=1` + ': ' + tex`1=-1+c` + '.', 'عوّض ' + tex`x=0,\ y=1` + ': ' + tex`1=-1+c` + '.', texd`e^x+e^{1-y}=2`)]),
            G('Sheet 3', 'Sheet 3, question 2(i)', 'شيت 3 سؤال 2(i)', 'Solve: ' + tex`(1+e^x)\frac{dy}{dx}+ye^x=0`, [
              st('Move and separate.', 'انقل وافصل.', texd`\frac{dy}y=-\frac{e^x}{1+e^x}\,dx`), st('Integrate.', 'كامل.', texd`\ln|y|=-\ln(1+e^x)+c`), st('Two logs added make a product.', 'مجموع اتنين ln يبقى ضرب.', texd`y(1+e^x)=C`)]))}
          ${hand('a common bracket is hiding: ' + tex`x+2`, 'فيه قوس مشترك مستخبي: ' + tex`x+2`)}`),

        page(html`
          ${h2('A3. Exact: solve it', 'المسألة A3: حل معادلة exact')}
          ${prob('exa', R(['Name M (with dx) and N (with dy).', 'Test and write it: ' + tex`M_y=N_x` + '.', 'Integrate M by x and add ' + tex`h(y)` + '.', 'Differentiate by y, compare with N, get ' + tex`h'(y)` + '. It must have no x.', 'Write ' + tex`f(x,y)=c` + '.'],
            ['سمّي M (مع dx) و N (مع dy).', 'اعمل الاختبار واكتبه: ' + tex`M_y=N_x` + '.', 'كامل M بالنسبة لـ x وزوّد ' + tex`h(y)` + '.', 'اشتق بالنسبة لـ y وقارن بـ N وهات ' + tex`h'(y)` + '. لازم مايبقاش فيها x.', 'اكتب ' + tex`f(x,y)=c` + '.']),
            F('22/23', '2022/23', 'Q3 b ii, and Midterm 2023/24 Q2', 'Solve: ' + tex`(2y^2x-3)dx+(2yx^2+7)dy=0`, [
              st('Test: equal, so it is exact.', 'الاختبار: متساويين، يبقى exact.', texd`M_y=4xy=N_x`), st('Integrate M by x.', 'كامل M بالنسبة لـ x.', texd`f=x^2y^2-3x+h(y)`), st('Compare ' + tex`f_y` + ' with N.', 'قارن ' + tex`f_y` + ' بـ N.', texd`2x^2y+h'=2yx^2+7\ \Rightarrow\ h=7y`), st('The solution.', 'الحل.', texd`x^2y^2-3x+7y=c`)]),
            G('L3', 'Lecture 3, example 2', 'محاضرة 3 مثال 2', 'Solve: ' + tex`(y^3-y^2\sin x-x)dx+(3xy^2+2y\cos x)dy=0`, [
              st('Test.', 'الاختبار.', texd`3y^2-2y\sin x\ \text{both}`), st('N is easier: integrate it by y, add ' + tex`g(x)` + '.', 'الـ N أسهل: كاملها بالنسبة لـ y وزوّد ' + tex`g(x)` + '.', texd`f=xy^3+y^2\cos x+g(x)`), st(tex`f_x=M` + ' leaves ' + tex`g'(x)=-x` + '.', 'من ' + tex`f_x=M` + ' يفضل ' + tex`g'(x)=-x` + '.', texd`xy^3+y^2\cos x-\tfrac12x^2=c`)]),
            V('Solve: ' + tex`(6xy-1)dx+(3x^2+4y)dy=0`, [
              st('Test.', 'الاختبار.', texd`M_y=6x=N_x`), st('Integrate M by x.', 'كامل M بالنسبة لـ x.', texd`f=3x^2y-x+h(y)`), st('Compare: ' + tex`h'(y)=4y` + '.', 'قارن: ' + tex`h'(y)=4y` + '.', texd`3x^2y-x+2y^2=c`)]))}`),

        page(html`
          ${h2('A4. Exact or not? Only check', 'المسألة A4: هل هي exact؟ اختبار بس')}
          ${prob('chk', F('Mid 1', 'Midterm 2023/24', 'Q3.1', 'Check: ' + tex`(\cos^2x\sin x)dy+(y\cos^3x-1)dx=0`, [
              st('dy is written first. M is the part with <b>dx</b>.', 'كاتب dy الأول. الـ M هي اللي مع <b>dx</b>.', texd`M=y\cos^3x-1,\quad N=\cos^2x\sin x`), st('Differentiate M by y.', 'اشتق M بالنسبة لـ y.', texd`M_y=\cos^3x`), st('Differentiate N by x (product rule).', 'اشتق N بالنسبة لـ x (قاعدة الضرب).', texd`N_x=\cos^3x-2\cos x\sin^2x`), st('Different: <b>not exact</b>.', 'مختلفين: <b>not exact</b>.')]),
            F('Mid 2', 'Midterm 2023/24', 'Q3.2', 'Check: ' + tex`(y^2+xy+y)dx+(x^2+3xy+2x)dy=0`, [
              st('Differentiate M by y.', 'اشتق M بالنسبة لـ y.', texd`M_y=2y+x+1`), st('Differentiate N by x.', 'اشتق N بالنسبة لـ x.', texd`N_x=2x+3y+2`), st('Different: <b>not exact</b>.', 'مختلفين: <b>not exact</b>.')]),
            V('Check: ' + tex`(e^y+2x)dx+(xe^y-3)dy=0`, [
              st('Differentiate each by the <b>other</b> letter.', 'اشتق كل واحدة بالنسبة للحرف <b>التاني</b>.', texd`M_y=e^y,\qquad N_x=e^y`), st('Equal: <b>exact</b>. (Its solution is ' + tex`xe^y+x^2-3y=c` + '.)', 'متساويين: <b>exact</b>. (والحل ' + tex`xe^y+x^2-3y=c` + '.)')]))}
          ${hand('write both derivatives and the word: that is the answer', 'اكتب المشتقتين والحكم: دي الإجابة كلها')}`),

        page(html`
          ${h2('B1. Not exact: find μ', 'المسألة B1: مش exact، هات ' + tex`\mu`)}
          ${prob('mu', R(['Difference: ' + tex`M_y-N_x` + '.', 'Divide by N. Only x left? ' + tex`\mu=e^{\int A\,dx}` + '.', 'If not, divide by M. Only y left? ' + tex`\mu=e^{-\int B\,dy}` + '. Mind the <b>minus</b>.', 'Multiply everything by ' + tex`\mu` + ' and test again.', 'Solve it as exact.'],
            ['الفرق: ' + tex`M_y-N_x` + '.', 'اقسم على N. فضل x بس؟ ' + tex`\mu=e^{\int A\,dx}` + '.', 'لو لأ، اقسم على M. فضل y بس؟ ' + tex`\mu=e^{-\int B\,dy}` + '. وخلي بالك من <b>السالب</b>.', 'اضرب كله في ' + tex`\mu` + ' واختبر تاني.', 'حلها exact عادي.']),
            G(tex`\mu(y)`, 'Lecture 3 (the midterm asked only the check)', 'محاضرة 3 (والميدتيرم طلب الاختبار بس)', tex`(y^2+xy+y)dx+(x^2+3xy+2x)dy=0`, [
              st('Difference over M.', 'الفرق على M.', texd`B=\frac{-(x+y+1)}{y(x+y+1)}=-\frac1y`), st('Minus the integral.', 'سالب التكامل.', texd`\mu=e^{\int\frac1y\,dy}=y`), st('Multiply by y, solve as exact.', 'اضرب في y وحلها exact.', texd`xy^3+\tfrac12x^2y^2+xy^2=c`)]),
            G(tex`\mu(x)`, 'Lecture 3', 'محاضرة 3', tex`(\cos^2x\sin x)dy+(y\cos^3x-1)dx=0`, [
              st('Difference over N.', 'الفرق على N.', texd`A=\frac{2\cos x\sin^2x}{\cos^2x\sin x}=\frac{2\sin x}{\cos x}`), st('Integrate.', 'كامل.', texd`\mu=e^{-2\ln|\cos x|}=\sec^2x`), st('Multiply, then solve.', 'اضرب وبعدين حل.', texd`y\sin x-\tan x=c`)]),
            G('Sheet 3', 'Sheet 3, question 2(x)', 'شيت 3 سؤال 2(x)', tex`(3x+2y^2)dx+2yx\,dy=0`, [
              st('Difference over N.', 'الفرق على N.', texd`\frac{4y-2y}{2xy}=\frac1x\ \Rightarrow\ \mu=x`), st('Multiply by x.', 'اضرب في x.', texd`(3x^2+2xy^2)dx+2x^2y\,dy=0`), st('Exact now.', 'بقت exact.', texd`x^3+x^2y^2=c`)]))}`, t('B. The other first order types', 'B: باقي أنواع الرتبة الأولى')),

        page(html`
          ${h2('B2. Linear', 'المسألة B2: الـ linear')}
          ${prob('lin', R(['Make the coefficient of ' + tex`y'` + ' equal to 1.', 'Read p and q with their signs.', tex`\mu=e^{\int p\,dx}` + ', no constant here.', tex`\mu y=\int\mu q\,dx+c` + '.', 'Divide by ' + tex`\mu` + ', the c too.'],
            ['خلي معامل ' + tex`y'` + ' بواحد.', 'اقرا p و q بإشاراتهم.', 'احسب ' + tex`\mu=e^{\int p\,dx}` + ' من غير ثابت.', 'اكتب ' + tex`\mu y=\int\mu q\,dx+c` + '.', 'اقسم على ' + tex`\mu` + '، والـ c كمان.']),
            G('L3', 'Lecture 3', 'محاضرة 3', 'Solve: ' + tex`\cos x\frac{dy}{dx}+y\sin x=1`, [
              st('Divide by cos x.', 'اقسم على cos x.', texd`y'+y\tan x=\sec x`), st('The factor.', 'المعامل.', texd`\mu=e^{-\ln\cos x}=\sec x`), st('Integrate ' + tex`\sec^2x` + '.', 'كامل ' + tex`\sec^2x` + '.', texd`y\sec x=\tan x+c`)]),
            G('Sheet 2', 'Sheet 2, question 2', 'شيت 2 سؤال 2', 'Solve: ' + tex`\frac{dy}{dx}-\frac{3y}x=x`, [
              st(tex`p=-\frac3x` + ', with the minus.', 'الـ ' + tex`p=-\frac3x` + ' بالسالب.', texd`\mu=e^{-3\ln x}=x^{-3}`), st('Integrate ' + tex`x^{-3}\cdot x` + '.', 'كامل ' + tex`x^{-3}\cdot x` + '.', texd`x^{-3}y=-\frac1x+c`), st('Multiply by ' + tex`x^3` + '.', 'اضرب في ' + tex`x^3` + '.', texd`y=-x^2+cx^3`)]),
            V('Solve: ' + tex`x\frac{dy}{dx}+2y=5x^3`, [
              st('Divide by x.', 'اقسم على x.', texd`y'+\frac2xy=5x^2`), st('The factor.', 'المعامل.', texd`\mu=e^{2\ln x}=x^2`), st('Integrate ' + tex`5x^4` + ', then divide.', 'كامل ' + tex`5x^4` + ' وبعدين اقسم.', texd`x^2y=x^5+c\ \Rightarrow\ y=x^3+\frac c{x^2}`)]))}`),

        page(html`
          ${h2('B3. Bernoulli', 'المسألة B3: الـ Bernoulli')}
          ${prob('ber', R(['Write it as ' + tex`y'+py=qy^n` + ' and read n.', 'Put ' + tex`u=y^{1-n}` + '.', 'New equation: ' + tex`u'+(1-n)p\,u=(1-n)q` + '. <b>Both</b> are multiplied.', 'Solve it as linear in u.', 'Go back to y.'],
            ['اكتبها ' + tex`y'+py=qy^n` + ' واقرا n.', 'حط ' + tex`u=y^{1-n}` + '.', 'المعادلة الجديدة: ' + tex`u'+(1-n)p\,u=(1-n)q` + '. <b>الاتنين</b> بيتضربوا.', 'حلها linear في u.', 'ارجع لـ y.']),
            G('L3', 'Lecture 3', 'محاضرة 3', 'Solve: ' + tex`x\frac{dy}{dx}=4y+x^2\sqrt y`, [
              st('Divide by x and arrange: ' + tex`n=\frac12` + '.', 'اقسم على x ورتّب: ' + tex`n=\frac12` + '.', texd`y'-\frac4xy=xy^{1/2}`), st(tex`u=\sqrt y` + ', ' + tex`1-n=\frac12` + '.', 'حط ' + tex`u=\sqrt y` + ' و ' + tex`1-n=\frac12` + '.', texd`u'-\frac2xu=\frac x2`), st(tex`\mu=x^{-2}` + '.', 'المعامل ' + tex`\mu=x^{-2}` + '.', texd`u=x^2\left(\tfrac12\ln x+c\right)`), st('Square it.', 'ربّع.', texd`y=x^4\left(\tfrac12\ln x+c\right)^2`)]),
            G(t('book', 'الكتاب'), 'The course book', 'كتاب المادة', 'Solve: ' + tex`y'+xy=xy^3`, [
              st(tex`n=3` + ', so ' + tex`u=y^{-2}` + '.', 'عندك ' + tex`n=3` + ' يبقى ' + tex`u=y^{-2}` + '.', texd`u'-2xu=-2x`), st(tex`\mu=e^{-x^2}` + '.', 'المعامل ' + tex`\mu=e^{-x^2}` + '.', texd`u=1+ce^{x^2}`), st('Back to y.', 'ارجع لـ y.', texd`y^{-2}=1+ce^{x^2}`)]),
            V('Solve: ' + tex`y'+\frac1xy=x\,y^2`, [
              st(tex`n=2` + ', so ' + tex`u=y^{-1}` + '.', 'عندك ' + tex`n=2` + ' يبقى ' + tex`u=y^{-1}` + '.', texd`u'-\frac1xu=-x`), st(tex`\mu=\frac1x` + '.', 'المعامل ' + tex`\mu=\frac1x` + '.', texd`\frac ux=-x+c`), st('Back to y.', 'ارجع لـ y.', texd`y=\frac1{cx-x^2}`)]))}`),

        page(html`
          ${h2('B4. Substitution: u = y/x', 'المسألة B4: التعويض ' + tex`u=\frac yx`)}
          ${prob('hom', R(['Write the right side with ' + tex`\frac yx` + ' only.', tex`y=ux` + ' and ' + tex`y'=u+xu'` + '.', tex`x\frac{du}{dx}=f(u)-u` + ': separable.', 'Integrate, then put ' + tex`u=\frac yx` + ' back.'],
            ['اكتب الطرف اليمين بـ ' + tex`\frac yx` + ' بس.', 'عوّض ' + tex`y=ux` + ' و ' + tex`y'=u+xu'` + '.', 'هتطلع ' + tex`x\frac{du}{dx}=f(u)-u` + '، ودي separable.', 'كامل، ورجّع ' + tex`u=\frac yx` + '.']),
            G('L2 a', 'Lecture 2, example 1', 'محاضرة 2 مثال 1', 'Solve: ' + tex`x\frac{dy}{dx}=y+xe^{y/x}`, [
              st('Divide by x.', 'اقسم على x.', texd`y'=u+e^u`), st('The u cancels.', 'الـ u بتروح.', texd`x\frac{du}{dx}=e^u`), st('Separate, integrate, go back.', 'افصل وكامل وارجع.', texd`-e^{-y/x}=\ln|x|+c`)]),
            G('L2 b', 'Lecture 2, example 2', 'محاضرة 2 مثال 2', 'Solve: ' + tex`\frac{dy}{dx}=\frac{x+y}{x-y}`, [
              st('Divide top and bottom by x.', 'اقسم البسط والمقام على x.', texd`x\frac{du}{dx}=\frac{1+u}{1-u}-u=\frac{1+u^2}{1-u}`), st('Separate.', 'افصل.', texd`\int\frac{1-u}{1+u^2}\,du=\int\frac{dx}x`), st('Two integrals. ' + tex`u=\frac yx` + '.', 'تكاملين، و ' + tex`u=\frac yx` + '.', texd`\tan^{-1}u-\tfrac12\ln(1+u^2)=\ln|x|+c`)]),
            V('Solve: ' + tex`\frac{dy}{dx}=\frac{x^2+y^2}{xy}`, [
              st('Every term has degree 2.', 'كل الحدود درجتها 2.', texd`y'=\frac1u+u`), st('The u cancels again.', 'الـ u راحت تاني.', texd`x\frac{du}{dx}=\frac1u\ \Rightarrow\ \frac{u^2}2=\ln|x|+c`), st('Go back.', 'ارجع.', texd`y^2=2x^2(\ln|x|+c)`)]))}`),

        page(html`
          ${h2('B5. Substitution: u = ax + by + c', 'المسألة B5: التعويض ' + tex`u=ax+by+c`)}
          ${prob('sub', R(['Name the repeated group u.', tex`\frac{du}{dx}=a+b\frac{dy}{dx}` + '.', 'Put the DE in: only u is left.', 'Separate u and x, integrate, go back.'],
            ['سمّي المجموعة المتكررة u.', 'اشتق: ' + tex`\frac{du}{dx}=a+b\frac{dy}{dx}` + '.', 'عوّض بالمعادلة: يفضل u بس.', 'افصل u عن x وكامل وارجع.']),
            G('L2 a', 'Lecture 2', 'محاضرة 2', 'Solve: ' + tex`\frac{dy}{dx}=(2x+y+7)^2`, [
              st(tex`u=2x+y+7` + '.', 'خد ' + tex`u=2x+y+7` + '.', texd`\frac{du}{dx}=2+u^2`), st('Separate.', 'افصل.', texd`\int\frac{du}{2+u^2}=x+c`), st(tex`a=\sqrt2` + '.', 'هنا ' + tex`a=\sqrt2` + '.', texd`\frac1{\sqrt2}\tan^{-1}\frac{2x+y+7}{\sqrt2}=x+c`)]),
            G('L2 b', 'Lecture 2', 'محاضرة 2', 'Solve: ' + tex`\frac{dy}{dx}=\sin(x+y+1)`, [
              st(tex`u=x+y+1` + '.', 'خد ' + tex`u=x+y+1` + '.', texd`\frac{du}{dx}=1+\sin u`), st('Multiply top and bottom by ' + tex`1-\sin u` + '.', 'اضرب فوق وتحت في ' + tex`1-\sin u` + '.', texd`\int\left(\sec^2u-\frac{\sin u}{\cos^2u}\right)du=x+c`), st('The slide prints a plus; the sign is <b>minus</b> ‡.', 'السلايد كاتب زائد، والصح <b>ناقص</b> ‡.', texd`\tan u-\sec u=x+c`)]),
            V('Solve: ' + tex`\frac{dy}{dx}=(x+y)^2`, [
              st(tex`u=x+y` + '.', 'خد ' + tex`u=x+y` + '.', texd`\frac{du}{dx}=1+u^2`), st('Integrate.', 'كامل.', texd`\tan^{-1}u=x+c`), st('Go back.', 'ارجع.', texd`y=\tan(x+c)-x`)]))}
          ${hand('no paper asked B1 to B5 directly: they come from the lectures and sheets', 'مفيش امتحان سأل B1 لـ B5 بشكل مباشر: دول من المحاضرات والشيتات')}`),

        page(html`
          ${h2('C1. Second order: the roots', 'المسألة C1: الرتبة التانية')}
          ${prob('two', R([tex`y''\to\lambda^2` + ', ' + tex`y'\to\lambda` + ', ' + tex`y\to1` + '.', 'Factor, or use the formula.', 'Name the case: distinct, repeated, complex.', 'Write y with two constants. Repeated: put the <b>x</b>.'],
            ['حوّل ' + tex`y''\to\lambda^2` + ' و ' + tex`y'\to\lambda` + ' و ' + tex`y\to1` + '.', 'حلل، أو استخدم القانون.', 'سمّي الحالة: مختلفين، مكررين، مركبين.', 'اكتب y بثابتين. ولو مكررين حط الـ <b>x</b>.']),
            F('25/26', '2025/26', 'Q3 b ii', 'Solve: ' + tex`y''+2y'+y=0`, [
              st('Characteristic equation.', 'المعادلة المميزة.', texd`\lambda^2+2\lambda+1=(\lambda+1)^2=0`), st('Repeated root.', 'جذر مكرر.', texd`\lambda_1=\lambda_2=-1`), st('The second solution takes an x.', 'الحل التاني بياخد x.', texd`y=c_1e^{-x}+c_2xe^{-x}`)]),
            F('23/24', '2023/24', 'Q4 b', 'Solve: ' + tex`y''+5y'+6y=0`, [
              st('Factor.', 'حلل.', texd`(\lambda+2)(\lambda+3)=0`), st('The roots turn the signs.', 'الجذور بتعكس الإشارة.', texd`\lambda_1=-2,\quad\lambda_2=-3`), st('Distinct.', 'مختلفين.', texd`y=c_1e^{-2x}+c_2e^{-3x}`)]),
            F('21/22', '2021/22', 'Q1.4', 'Solve: ' + tex`y''+4y'+13y=0`, [
              st('It does not factor: use the formula.', 'مابتتحللش: استخدم القانون.', texd`\lambda=\frac{-4\pm\sqrt{16-52}}2=-2\pm3i`), st(tex`\alpha=-2` + ' goes to e, ' + tex`\beta=3` + ' to cos and sin.', 'الـ ' + tex`\alpha=-2` + ' مع e، والـ ' + tex`\beta=3` + ' مع cos و sin.', texd`y=e^{-2x}(c_1\cos3x+c_2\sin3x)`)]),
            V('Solve: ' + tex`y''-2y'+10y=0`, [
              st('The formula.', 'القانون.', texd`\lambda=\frac{2\pm\sqrt{4-40}}2=1\pm3i`), st('Complex.', 'مركبين.', texd`y=e^{x}(c_1\cos3x+c_2\sin3x)`)]))}`, t('C. Second order', 'C: الرتبة التانية')),

        page(html`
          ${h2('C2. Conditions, order 3, y_p', 'المسألة C2: شروط، ورتبة 3، و ' + tex`y_p`)}
          ${prob('hi', G('IVP', 'Lecture 7', 'محاضرة 7', tex`y''-4y'-5y=0` + ', ' + tex`y(0)=1` + ', ' + tex`y'(0)=0`, [
              st('Roots 5 and −1.', 'الجذور 5 و ' + b('−1') + '.', texd`y=c_1e^{5x}+c_2e^{-x}`), st('Differentiate <b>before</b> you put 0.', 'اشتق <b>قبل</b> ما تحط صفر.', texd`c_1+c_2=1,\quad5c_1-c_2=0`), st('Add them: ' + tex`6c_1=1` + '.', 'اجمعهم: ' + tex`6c_1=1` + '.', texd`y=\tfrac16e^{5x}+\tfrac56e^{-x}`)]),
            G(t('order 3', 'رتبة 3'), 'Lecture 7', 'محاضرة 7', tex`y'''-y''+4y'-4y=0`, [
              st('Group.', 'جمّع.', texd`\lambda^2(\lambda-1)+4(\lambda-1)=0`), st('Three roots.', 'تلات جذور.', texd`(\lambda-1)(\lambda^2+4)=0`), st('Three constants.', 'تلات ثوابت.', texd`y=c_1e^x+c_2\cos2x+c_3\sin2x`)]),
            G(t('order 4', 'رتبة 4'), 'Lecture 7', 'محاضرة 7', tex`(D^4-8D^2+16)y=0`, [
              st('A square in ' + tex`\lambda^2` + '.', 'مربع في ' + tex`\lambda^2` + '.', texd`(\lambda^2-4)^2=0`), st('2 twice and −2 twice.', 'الجذر 2 مرتين و ' + b('−2') + ' مرتين.', texd`y=(c_1+c_2x)e^{2x}`, texd`\quad+(c_3+c_4x)e^{-2x}`)]),
            F('21/22', '2021/22', 'Q1.10', tex`y''+10y'+25y=4e^{-5x}` + '. Which ' + tex`y_p` + '?', [
              st('Do not solve: <b>substitute</b> the choice.', 'ماتحلش: <b>عوّض</b> بالاختيار.', texd`y_p=2x^2e^{-5x}`), st('Its derivatives.', 'مشتقاته.', texd`y_p'=(4x-10x^2)e^{-5x}`, texd`y_p''=(4-40x+50x^2)e^{-5x}`), st('Everything cancels except ' + tex`4e^{-5x}` + '. ✓', 'كله بيروح ويفضل ' + tex`4e^{-5x}` + '. ✓')]))}`),
        page(html`
          ${h2('D1. A determinant by hand', 'المسألة D1: احسب محدد')}
          ${prob('det', R(['2×2: main diagonal minus the other.', '3×3: look for a row or column with zeros first.', 'No zeros? First row, signs +, −, +.', 'Write each small determinant before you multiply.', 'Check with the diagonal rule.'],
            ['مصفوفة 2×2: القطر الرئيسي ناقص التاني.', 'مصفوفة 3×3: دوّر الأول على صف أو عمود فيه أصفار.', 'مفيش أصفار؟ الصف الأول بإشارات زائد، ناقص، زائد.', 'اكتب كل محدد صغير قبل ما تضرب.', 'راجع بقاعدة الأقطار.']),
            F('25/26', '2025/26', 'Q2 a iv', 'Find ' + tex`|A|` + ' (first step of ' + tex`A^{-1}` + '): ' + tex`A=\begin{bmatrix}2&1&3\\4&2&1\\3&1&2\end{bmatrix}`, [
              st('First row, signs +, −, +.', 'الصف الأول: زائد، ناقص، زائد.', texd`2(4-1)-1(8-3)+3(4-6)`), st('Add.', 'اجمع.', texd`6-5-6=-5`)]),
            F('23/24', '2023/24', 'Q3 b i', 'Find ' + tex`|A|` + ': ' + tex`A=\begin{bmatrix}7&2&1\\0&3&-1\\-3&4&-2\end{bmatrix}`, [
              st('Column 1 has a zero. Signs +, −, +.', 'العمود الأول فيه صفر. الإشارات زائد، ناقص، زائد.', texd`7(-6+4)-0+(-3)(-2-3)`), st('Add.', 'اجمع.', texd`-14+15=1`)]),
            V('Find ' + tex`\begin{vmatrix}2&-1&3\\0&4&1\\5&2&-2\end{vmatrix}`, [
              st('Column 1: the 0 costs nothing.', 'العمود الأول: الصفر ببلاش.', texd`2(-8-2)-0+5(-1-12)`), st('Add.', 'اجمع.', texd`-20-65=-85`)]))}
          ${hand('minus times minus is where marks go', 'سالب في سالب: هنا بتضيع الدرجات')}`, t('D. Determinants', 'D: المحددات')),

        page(html`
          ${h2('D2. Find x inside a determinant', 'المسألة D2: هات x من المحدد')}
          ${prob('dx', R(['Open the determinant: you get an ordinary equation.', 'Put it equal to 0, or to the value of the other determinant.', 'Solve. For ' + tex`x^2` + ' write <b>both</b> signs.', 'Put x back to check.'],
            ['فك المحدد: هتطلع معادلة عادية.', 'ساويها بصفر، أو بقيمة المحدد التاني.', 'حلها. ولو ' + tex`x^2` + ' اكتب <b>الإشارتين</b>.', 'عوّض بـ x عشان تتأكد.']),
            F('3 finals', '2021/22, 2022/23, 2023/24', 'Q1', 'If ' + tex`\begin{vmatrix}6&2\\3&x\end{vmatrix}=0` + ', find x.', [
              st('Open it.', 'فكه.', texd`6x-6=0`), st('Solve.', 'حل.', texd`x=1`)]),
            F('newest 2', '2023/24, 2025/26', 'Q1', 'If ' + tex`\begin{vmatrix}2x&5\\8&x\end{vmatrix}=\begin{vmatrix}6&5\\8&3\end{vmatrix}` + ', find x.', [
              st('Open both.', 'فك الاتنين.', texd`2x^2-40=18-40`), st('Two answers.', 'إجابتين.', texd`x^2=9\ \Rightarrow\ x=\pm3`)]),
            G('Sheet 6', 'Sheet 6', 'شيت 6', 'Solve: ' + tex`\begin{vmatrix}8&6&4\\x&5&5\\7&x&x-2\end{vmatrix}=0`, [
              st('First row.', 'الصف الأول.', texd`8(5(x-2)-5x)-6(x(x-2)-35)`, texd`\quad+4(x^2-35)=0`), st('Collect.', 'اجمع.', texd`-2x^2+12x-10=0`), st('Factor.', 'حلل.', texd`(x-1)(x-5)=0\ \Rightarrow\ x=1,\ 5`)]),
            V('Solve: ' + tex`\begin{vmatrix}x&2\\3&x-1\end{vmatrix}=0`, [
              st('Open it.', 'فكه.', texd`x^2-x-6=0`), st('Factor.', 'حلل.', texd`(x-3)(x+2)=0\ \Rightarrow\ x=3,\ -2`)]))}`),

        page(html`
          ${h2('E1. Cramer: write it like this', 'المسألة E1: اكتب Cramer كده')}
          ${prob('cr', R(['Arrange. A missing unknown gets 0.', tex`\Delta` + ' first. If it is 0, stop.', 'One determinant for each unknown: the constants replace <b>its</b> column.', 'Divide each by ' + tex`\Delta` + '.', 'Put the values in one equation.'],
            ['رتّب. والمجهول الناقص معامله 0.', 'احسب ' + tex`\Delta` + ' الأول. لو صفر، قف.', 'محدد لكل مجهول: الثوابت مكان عمود <b>المجهول ده</b>.', 'اقسم كل واحد على ' + tex`\Delta` + '.', 'عوّض في معادلة منهم.']),
            F('Mid', 'Midterm 2023/24', 'Q1', 'Solve: ' + tex`x_1+3x_2=5` + ', ' + tex`2x_1+2x_2=6`, [
              st('The main determinant.', 'المحدد الأساسي.', texd`\Delta=\begin{vmatrix}1&3\\2&2\end{vmatrix}=-4`), st('Replace column 1, then column 2.', 'بدّل العمود الأول، وبعده التاني.', texd`\begin{vmatrix}5&3\\6&2\end{vmatrix}=-8,\quad\begin{vmatrix}1&5\\2&6\end{vmatrix}=-4`), st('Divide.', 'اقسم.', texd`x_1=2,\quad x_2=1`)]),
            F('22/23', '2022/23', 'Q3 a', tex`3a-b-5c=22` + ', ' + tex`4c=-12-a-2b` + ', ' + tex`2a-19=6b+3c`, [
              st('Arrange: unknowns left, in the order a, b, c.', 'رتّب: المجاهيل شمال بالترتيب a, b, c.', texd`a+2b+4c=-12`, texd`2a-6b-3c=19`), st('The main determinant.', 'المحدد الأساسي.', texd`\Delta=\begin{vmatrix}3&-1&-5\\1&2&4\\2&-6&-3\end{vmatrix}=93`), st('The other three.', 'التلاتة التانيين.', texd`\Delta a=186,\ \Delta b=-93,\ \Delta c=-279`), st('Divide.', 'اقسم.', texd`a=2,\ b=-1,\ c=-3`)]),
            V('Solve: ' + tex`2x+3y=1` + ', ' + tex`y=3x+15`, [
              st('Arrange first.', 'رتّب الأول.', texd`2x+3y=1,\quad-3x+y=15`), st('Three determinants.', 'تلات محددات.', texd`\Delta=11,\ \Delta x=-44,\ \Delta y=33`), st('Divide.', 'اقسم.', texd`x=-4,\quad y=3`)]))}`, t('E. Cramer’s rule', 'E: قاعدة Cramer')),

        page(html`
          ${h2('E2. All the systems of the finals', 'المسألة E2: كل أنظمة الفاينالات')}
          <${Cramer} id="f-cr" sys=${[
            { n: ['25/26', b('25/26')], eq: [tex`x+2y+3z=9`, tex`2x+3y+z=8`, tex`3x+y+2z=10`], A: [[1, 2, 3], [2, 3, 1], [3, 1, 2]], b: [9, 8, 10], u: ['x', 'y', 'z'] },
            { n: ['23/24', b('23/24')], eq: [tex`5x+3y+4z=-3`, tex`4x-6y-6z=6`, tex`6x+z=-3`], A: [[5, 3, 4], [4, -6, -6], [6, 0, 1]], b: [-3, 6, -3], u: ['x', 'y', 'z'] },
            { n: ['22/23', b('22/23')], eq: [tex`3a-b-5c=22`, tex`a+2b+4c=-12`, tex`2a-6b-3c=19`], A: [[3, -1, -5], [1, 2, 4], [2, -6, -3]], b: [22, -12, 19], u: ['a', 'b', 'c'] },
            { n: ['ours', 'من عندنا'], eq: [tex`x+y+z=2`, tex`2x-y+3z=-3`, tex`x+2y-z=6`], A: [[1, 1, 1], [2, -1, 3], [1, 2, -1]], b: [2, -3, 6], u: ['x', 'y', 'z'] }]} />
          ${hand('25/26: 10 marks. The fractions are correct.', 'فاينل ' + b('25/26') + ' عليه 10 درجات. والكسور صح.')}`),

        page(html`
          ${h2('F1. 2A + B, A − 5B', 'المسألة F1: ' + tex`2A+B` + ' و ' + tex`A-5B`)}
          ${p('Multiply first, then add place by place. Type on paper first, then here.', 'اضرب الأول، وبعدين اجمع كل مكان مع مكانه. على الورق الأول وبعدين هنا.')}
          <${Fill} id="f-lin" tasks=${[
            { n: '25/26 i', l: tex`2A+B`, m: comb(2, A25, 1, B25), how: ['First place: ' + tex`2\cdot2+1=5` + '.', 'أول مكان: ' + tex`2\cdot2+1=5` + '.'], g: [['A', A25], ['B', B25]] },
            { n: '25/26 ii', l: tex`A-5B`, m: comb(1, A25, -5, B25), how: ['First place: ' + tex`2-5\cdot1=-3` + '.', 'أول مكان: ' + tex`2-5\cdot1=-3` + '.'], g: [['A', A25], ['B', B25]] },
            { n: '23/24 i', l: tex`2A+4B`, m: comb(2, A23, 4, B23), how: ['First place: ' + tex`2(-1)+4(-2)=-10` + '.', 'أول مكان: ' + tex`2(-1)+4(-2)=-10` + '.'], g: [['A', A23], ['B', B23]] },
            { n: '23/24 iii', l: tex`5A-B`, m: comb(5, A23, -1, B23), how: ['First place: ' + tex`5(-1)-(-2)=-3` + '.', 'أول مكان: ' + tex`5(-1)-(-2)=-3` + '.'], g: [['A', A23], ['B', B23]] },
            { n: '22/23', l: tex`2A+4B`, m: comb(2, A22, 4, B22), how: ['First place: ' + tex`2\cdot2+4\cdot4=20` + '.', 'أول مكان: ' + tex`2\cdot2+4\cdot4=20` + '.'], g: [['A', A22], ['B', B22]] }]} />`, t('F. Matrix operations', 'F: العمليات')),

        page(html`
          ${h2('F2. The product AB', 'المسألة F2: الضرب ' + tex`AB`)}
          ${p('Row of A, column of B. Nine numbers, each is a sum of three products.', 'صف من A في عمود من B. تسع أرقام، وكل رقم مجموع تلات أضراب.')}
          <${Fill} id="f-ab" tasks=${[
            { n: '25/26', l: 'AB', m: prod(A25, B25), how: ['First place: ' + tex`2\cdot1+1\cdot2+3\cdot3=13` + '.', 'أول مكان: ' + tex`2\cdot1+1\cdot2+3\cdot3=13` + '.'], g: [['A', A25], ['B', B25]] },
            { n: '23/24', l: 'AB', m: prod(A23, B23), how: ['Last place: ' + tex`0\cdot1+(-2)(-1)+3\cdot2=8` + '. The slide prints 4 ‡.', 'آخر مكان: ' + tex`0\cdot1+(-2)(-1)+3\cdot2=8` + '. السلايد كاتب 4 ‡.'], g: [['A', A23], ['B', B23]] },
            { n: '22/23', l: 'AB', m: prod(A22, B22), how: ['First place: ' + tex`2\cdot4+4\cdot1=12` + '.', 'أول مكان: ' + tex`2\cdot4+4\cdot1=12` + '.'], g: [['A', A22], ['B', B22]] },
            { n: 'BA', l: 'BA', m: prod(B22, A22), how: ['Ours: the same two matrices, turned round. Is it equal to AB?', 'من عندنا: نفس المصفوفتين بالعكس. طلعت زي ' + tex`AB` + '؟'], g: [['B', B22], ['A', A22]] }]} />`),

        page(html`
          ${h2('G1. Inverse of a 2×2', 'المسألة G1: الـ inverse لـ 2×2')}
          ${prob('i2', R([tex`ad-bc` + ' first. Zero: no inverse, say so.', '<b>Exchange</b> a and d.', '<b>Change the signs</b> of b and c. Their places stay.', 'Divide by ' + tex`ad-bc` + '.', 'Check: ' + tex`AA^{-1}=I` + '.'],
            ['احسب ' + tex`ad-bc` + ' الأول. لو صفر: مالهاش inverse، واكتب كده.', '<b>بدّل</b> a و d.', '<b>غيّر إشارة</b> b و c وسيبهم مكانهم.', 'اقسم على ' + tex`ad-bc` + '.', 'راجع: ' + tex`AA^{-1}=I` + '.']),
            F('25/26', '2025/26', 'Q2 b ii', tex`A=\begin{bmatrix}5&3\\6&4\end{bmatrix}`, [
              st('Determinant.', 'المحدد.', texd`20-18=2`), st('Exchange, change signs, divide.', 'بدّل وغيّر الإشارة واقسم.', texd`A^{-1}=\frac12\begin{bmatrix}4&-3\\-6&5\end{bmatrix}=\begin{bmatrix}2&-1.5\\-3&2.5\end{bmatrix}`)]),
            F('23/24', '2023/24', 'Q3 b ii', tex`A=\begin{bmatrix}3&4\\-2&5\end{bmatrix}`, [
              st('Minus times minus.', 'سالب في سالب.', texd`15-(4)(-2)=23`), st('The −2 becomes +2.', 'الـ ' + b('−2') + ' بتبقى ' + b('+2') + '.', texd`A^{-1}=\frac1{23}\begin{bmatrix}5&-4\\2&3\end{bmatrix}`)]),
            F('22/23', '2022/23', 'Q2 b iv', tex`A=\begin{bmatrix}2&4\\3&5\end{bmatrix}`, [
              st('Negative determinant.', 'محدد سالب.', texd`10-12=-2`), st('Dividing by −2 turns every sign.', 'القسمة على ' + b('−2') + ' بتقلب كل الإشارات.', texd`A^{-1}=\begin{bmatrix}-2.5&2\\1.5&-1\end{bmatrix}`)]),
            V(tex`A=\begin{bmatrix}2&-3\\4&1\end{bmatrix}`, [
              st('Determinant.', 'المحدد.', texd`2-(-3)(4)=14`), st('Exchange, change signs, divide.', 'بدّل وغيّر الإشارة واقسم.', texd`A^{-1}=\frac1{14}\begin{bmatrix}1&3\\-4&2\end{bmatrix}`)]))}`, t('G. The inverse', 'G: الـ inverse')),

        page(html`
          ${h2('G2. 3×3 inverse by row operations', 'المسألة G2: الـ inverse بعمليات الصفوف')}
          ${prob('i3r', R(['Write ' + tex`[A\,|\,I]` + '.', 'Column 1: make 1, then zeros below and above.', 'The same for column 2, then column 3.', 'Left side is I? The right side is ' + tex`A^{-1}` + '.', 'A row of zeros on the left: no inverse.'],
            ['اكتب ' + tex`[A\,|\,I]` + '.', 'العمود الأول: اعمل 1، وبعدين أصفار تحت وفوق.', 'كرر للعمود التاني وبعده التالت.', 'الشمال بقى I؟ اليمين هو ' + tex`A^{-1}` + '.', 'صف أصفار في الشمال: مالهاش inverse.']),
            F('25/26', '2025/26', 'Q2 b i', 'Find ' + tex`A^{-1}` + ' of ' + 'the matrix with rows (1, 2, 3), (0, 1, 4), (5, 6, 0)', [
              st(tex`R_3-5R_1`, 'العملية ' + tex`R_3-5R_1`, texd`\left[\begin{array}{ccc|ccc}1&2&3&1&0&0\\0&1&4&0&1&0\\0&-4&-15&-5&0&1\end{array}\right]`),
              st(tex`R_1-2R_2` + ', ' + tex`R_3+4R_2`, 'العمليتين ' + tex`R_1-2R_2` + ' و ' + tex`R_3+4R_2`, texd`\left[\begin{array}{ccc|ccc}1&0&-5&1&-2&0\\0&1&4&0&1&0\\0&0&1&-5&4&1\end{array}\right]`),
              st(tex`R_1+5R_3` + ', ' + tex`R_2-4R_3`, 'العمليتين ' + tex`R_1+5R_3` + ' و ' + tex`R_2-4R_3`, texd`A^{-1}=\begin{bmatrix}-24&18&5\\20&-15&-4\\-5&4&1\end{bmatrix}`)]),
            V('Find ' + tex`A^{-1}` + ' of ' + 'the matrix with rows (1, 2, 0), (0, 1, 3), (1, 2, 1)', [
              st(tex`R_3-R_1`, 'العملية ' + tex`R_3-R_1`, texd`\left[\begin{array}{ccc|ccc}1&2&0&1&0&0\\0&1&3&0&1&0\\0&0&1&-1&0&1\end{array}\right]`),
              st(tex`R_2-3R_3` + ', then ' + tex`R_1-2R_2`, 'العملية ' + tex`R_2-3R_3` + ' وبعدها ' + tex`R_1-2R_2`, texd`A^{-1}=\begin{bmatrix}-5&-2&6\\3&1&-3\\-1&0&1\end{bmatrix}`)]))}`),

        page(html`
          ${h2('G3. 3×3 inverse by cofactors', 'المسألة G3: الـ inverse بالـ cofactors')}
          ${prob('i3c', R(['Find ' + tex`|A|` + '.', 'Nine small determinants with signs + − +, − + −, + − +.', '<b>Transpose</b>: rows become columns.', 'Divide by ' + tex`|A|` + '.'],
            ['احسب ' + tex`|A|` + '.', 'تسع محددات صغيرة، وإشاراتهم ' + b('+ − +') + ' وبعدها ' + b('− + −') + ' وبعدها ' + b('+ − +') + '.', 'اعمل <b>transpose</b>: الصفوف تبقى أعمدة.', 'اقسم على ' + tex`|A|` + '.']),
            F('25/26', '2025/26', 'Q2 a iv', 'Find ' + tex`A^{-1}` + ' of ' + tex`\begin{bmatrix}2&1&3\\4&2&1\\3&1&2\end{bmatrix}`, [
              st(tex`|A|=-5` + '. The cofactors:', 'المحدد ' + tex`|A|=-5` + '. والـ cofactors:', texd`\begin{bmatrix}3&-5&-2\\1&-5&1\\-5&10&0\end{bmatrix}`),
              st('Transpose, then divide by −5.', 'اعمل transpose واقسم على ' + b('−5') + '.', texd`A^{-1}=-\frac15\begin{bmatrix}3&1&-5\\-5&-5&10\\-2&1&0\end{bmatrix}`)]),
            F('23/24', '2023/24', 'Q3 b i', 'Find ' + tex`A^{-1}` + ' of ' + tex`\begin{bmatrix}7&2&1\\0&3&-1\\-3&4&-2\end{bmatrix}`, [
              st(tex`|A|=1` + '. The cofactors:', 'المحدد ' + tex`|A|=1` + '. والـ cofactors:', texd`\begin{bmatrix}-2&3&9\\8&-11&-34\\-5&7&21\end{bmatrix}`),
              st('Transpose. Dividing by 1 changes nothing.', 'اعمل transpose. والقسمة على 1 مابتغيرش.', texd`A^{-1}=\begin{bmatrix}-2&8&-5\\3&-11&7\\9&-34&21\end{bmatrix}`)]))}
          ${hand('forgot the transpose? ' + tex`AA^{-1}` + ' will not be I', 'نسيت الـ transpose؟ ' + tex`AA^{-1}` + ' مش هتطلع I', true)}`),
        /* ── the older finals only ── */
        page(html`
          ${h2('H1. Induction', 'المسألة H1: الاستقراء')}
          ${prob('ind', R(['n = 1: compute both sides.', 'Write ' + tex`P_k` + ' as true, and ' + tex`P_{k+1}` + ' as what you want.', 'Left side of ' + tex`P_{k+1}` + ' = left side of ' + tex`P_k` + ' + new term.', 'Use ' + tex`P_k` + ', factor, reach the right side.', 'Close with one sentence.'],
            ['عند ' + tex`n=1` + ': احسب الطرفين.', 'اكتب ' + tex`P_k` + ' على إنها صح، و ' + tex`P_{k+1}` + ' على إنها المطلوب.', 'الشمال في ' + tex`P_{k+1}` + ' = الشمال في ' + tex`P_k` + ' زائد الحد الجديد.', 'استخدم ' + tex`P_k` + ' وحلل لحد ما توصل لليمين.', 'اقفل بجملة واحدة.']),
            F(tex`2^n-1`, '2021/22 Q2, 2022/23', 'Q2 c', 'Prove: ' + tex`1+2+2^2+\dots+2^{n-1}=2^n-1`, [
              st(tex`n=1` + ': ' + tex`1=2^1-1` + ' ✓', 'عند ' + tex`n=1` + ': ' + tex`1=2^1-1` + ' ✓'), st('The new term is ' + tex`2^k` + '.', 'الحد الجديد ' + tex`2^k` + '.', texd`(2^k-1)+2^k`), st('Two equal powers.', 'اتنين زي بعض.', texd`=2\cdot2^k-1=2^{k+1}-1`), st('True for k + 1, so true for every n.', 'صح لـ ' + tex`k+1` + '، يبقى صح لكل n.')]),
            F(t('cubes', 'المكعبات'), '2022/23', 'Q2 c', 'Prove: ' + tex`1^3+2^3+\dots+n^3=\frac{n^2(n+1)^2}4`, [
              st(tex`n=1` + ': ' + tex`1=\frac{1\cdot4}4` + ' ✓', 'عند ' + tex`n=1` + ': ' + tex`1=\frac{1\cdot4}4` + ' ✓'), st('Add ' + tex`(k+1)^3` + '.', 'زوّد ' + tex`(k+1)^3` + '.', texd`\frac{k^2(k+1)^2}4+(k+1)^3`), st('Take ' + tex`(k+1)^2` + ' out.', 'خد ' + tex`(k+1)^2` + ' عامل.', texd`\frac{(k+1)^2(k^2+4k+4)}4=\frac{(k+1)^2(k+2)^2}4`)]),
            F('21/22', '2021/22', 'Q2', tex`(n+1)^2+\dots+(2n)^2=\frac{n(2n+1)(7n+1)}6`, [
              st(tex`n=1` + ': ' + tex`2^2=\frac{1\cdot3\cdot8}6` + ' ✓', 'عند ' + tex`n=1` + ': ' + tex`2^2=\frac{1\cdot3\cdot8}6` + ' ✓'), st('The sum <b>loses</b> ' + tex`(k+1)^2` + ' and <b>gains</b> two terms.', 'المجموع <b>بيخسر</b> ' + tex`(k+1)^2` + ' و<b>بيكسب</b> حدين.', texd`-(k+1)^2+(2k+1)^2+(2k+2)^2`), st('Put it over 6 and factor.', 'وحّد المقام على 6 وحلل.', texd`\frac{14k^3+51k^2+61k+24}6`, texd`=\frac{(k+1)(2k+3)(7k+8)}6`)]))}
          ${hand('older finals only', 'في الفاينالات الأقدم بس')}`, t('H. The older types', 'H: الأنواع الأقدم')),

        page(html`
          ${h2('H2. Laplace, both directions', 'المسألة H2: الـ Laplace في الاتجاهين')}
          ${prob('lap', F('22/23', '2022/23', 'Q2 a i', tex`L[t+\sin5t]`, [st('The table, term by term.', 'الجدول، حد حد.', texd`\frac1{s^2}+\frac5{s^2+25}`)]),
            F(tex`t^2\cos3t`, '2022/23', 'Q2 a ii', tex`L[t^2\cos3t]`, [
              st(tex`t^2` + ' means ' + tex`+F''(s)` + '.', 'الـ ' + tex`t^2` + ' معناها ' + tex`+F''(s)` + '.', texd`F=\frac s{s^2+9},\quad F'=\frac{9-s^2}{(s^2+9)^2}`), st('Differentiate again.', 'اشتق تاني.', texd`F''=\frac{2s(s^2-27)}{(s^2+9)^3}`)]),
            F('21/22', '2021/22', 'Q3', tex`L[t\cos2t]` + ' and ' + tex`L[t^2e^{-3t}]`, [
              st('Times t: ' + tex`-F'` + '.', 'الضرب في t: ' + tex`-F'` + '.', texd`-\left(\frac s{s^2+4}\right)'=\frac{s^2-4}{(s^2+4)^2}`), st('Shift ' + tex`\frac{2}{s^3}` + ' by −3.', 'اعمل shift لـ ' + tex`\frac{2}{s^3}` + ' بـ ' + b('−3') + '.', texd`\frac2{(s+3)^3}`)]),
            F(tex`L^{-1}`, '2022/23, 2021/22', 'inverse', tex`L^{-1}\left[\frac1{(s+2)^2}\right]` + ' and ' + tex`L^{-1}\left[\frac s{s^2-4s+20}\right]`, [
              st(tex`\frac1{s^2}` + ' is t, shifted by −2.', 'الـ ' + tex`\frac1{s^2}` + ' هي t، والـ shift بـ ' + b('−2') + '.', texd`t\,e^{-2t}`), st('Second one: complete the square, and split the top.', 'التانية: كمّل المربع وقسّم البسط.', texd`\frac{(s-2)+2}{(s-2)^2+16}`), st('Read the table.', 'اقرا الجدول.', texd`e^{2t}\left(\cos4t+\tfrac12\sin4t\right)`)]),
            V(tex`L[e^{2t}\sin3t]` + ' and ' + tex`L^{-1}\left[\frac6{s^2+9}\right]`, [st('Shift: ' + tex`s\to s-2` + '.', 'الـ shift: ' + tex`s\to s-2` + '.', texd`\frac3{(s-2)^2+9}`), st('The top must be 3: take 2 out.', 'البسط لازم 3: خد 2 بره.', texd`2\sin3t`)]))}
          ${hand('older finals only', 'في الفاينالات الأقدم بس')}`),

        page(html`
          ${h2('H3. Fourier: the 15 mark wave', 'المسألة H3: الـ Fourier، موجة بـ 15 درجة')}
          ${prob('fou', R(['Sketch one period and read L.', tex`a_0` + ' alone.', tex`a_n` + ', then ' + tex`b_n` + '. Split the integral where f changes.', 'Put ' + tex`\sin n\pi=0` + ', ' + tex`\cos n\pi=(-1)^n` + '.', 'Write three terms.'],
            ['ارسم دورة واحدة واقرا L.', 'احسب ' + tex`a_0` + ' لوحدها.', 'احسب ' + tex`a_n` + ' وبعدها ' + tex`b_n` + '. وقسّم التكامل مكان ما f بتتغير.', 'حط ' + tex`\sin n\pi=0` + ' و ' + tex`\cos n\pi=(-1)^n` + '.', 'اكتب تلات حدود.']),
            F('21/22', '2021/22', 'Q4, 15 marks', tex`f(x)=0` + ' on ' + tex`-\pi<x<0` + ', ' + tex`f(x)=1` + ' on ' + tex`0<x<\pi`, [
              st('Only the half from 0 to π counts.', 'النص من 0 لـ π بس هو اللي بيعد.', texd`a_0=\frac1\pi\int_0^\pi1\,dx=1`), st('The cosines give 0.', 'الـ cos بتدّي صفر.', texd`a_n=\frac1\pi\cdot\frac{\sin n\pi}n=0`), st('The sines stay for odd n.', 'الـ sin بتفضل للفردي بس.', texd`b_n=\frac{1-(-1)^n}{n\pi}`), st('The series.', 'المتسلسلة.', texd`f=\frac12+\frac2\pi\left(\sin x+\frac{\sin3x}3+\dots\right)`)]),
            V(tex`f(x)=0` + ' on ' + tex`-\pi<x<0` + ', ' + tex`f(x)=4` + ' on ' + tex`0<x<\pi`, [
              st('Everything is 4 times the exam’s wave.', 'كل حاجة 4 أضعاف موجة الامتحان.', texd`a_0=4,\quad a_n=0,\quad b_n=\frac{4(1-(-1)^n)}{n\pi}`), st('The series.', 'المتسلسلة.', texd`f=2+\frac8\pi\left(\sin x+\frac{\sin3x}3+\dots\right)`)]))}`),
        /* ── traps and showdowns ── */
        page(html`
          ${h1('Traps: differential equations', 'فخاخ المعادلات التفاضلية')}
          ${kn(['<b>The late c.</b> ' + tex`-\frac1y=x^2+c` + ' gives ' + tex`y=-\frac1{x^2+c}` + '. Never c after the fraction.', '<b>The lost x.</b> Repeated root 3: ' + tex`c_1e^{3x}+c_2xe^{3x}` + '. Without the x it is one solution.',
            '<b>The root’s sign.</b> ' + tex`(\lambda+2)=0` + ' gives −2.', '<b>The crossed test.</b> M is differentiated by y, N by x. True or false 2 of 2023/24 was built on this.', '<b>The minus in</b> ' + tex`\mu(y)=e^{-\int B\,dy}` + '. There is none in ' + tex`\mu(x)` + '.',
            '<b>Half a Bernoulli.</b> ' + tex`(1-n)` + ' multiplies p <b>and</b> q.', '<b>Wrong exponent for the degree.</b> Read only the power on the highest derivative.'],
          ['الـ <b>c المتأخرة</b>: ' + tex`-\frac1y=x^2+c` + ' بتدّي ' + tex`y=-\frac1{x^2+c}` + '. وعمرها ما تتكتب بعد الكسر.', 'الـ <b>x الضايعة</b>: جذر 3 مكرر يدّي ' + tex`c_1e^{3x}+c_2xe^{3x}` + '. من غير x ده حل واحد.',
            'إشارة <b>الجذر</b>: ' + tex`(\lambda+2)=0` + ' يعني ' + b('−2') + '.', 'الاختبار <b>بالعكس</b>: M بتتشتق بـ y والـ N بـ x. صح وغلط رقم 2 في ' + b('2023/24') + ' مبني على كده.', 'السالب في ' + tex`\mu(y)=e^{-\int B\,dy}` + '. ومفيش سالب في ' + tex`\mu(x)` + '.',
            'نص <b>Bernoulli</b>: الـ ' + tex`(1-n)` + ' بتتضرب في p <b>و</b> q.', 'أس غلط للـ <b>degree</b>: بص على أس أعلى مشتقة بس.'])}`, t('Traps and showdowns', 'فخاخ ومواجهات')),
        page(html`
          ${h2('Traps: matrices', 'فخاخ المصفوفات')}
          ${kn([tex`a-(-b)` + ': in ' + tex`\begin{vmatrix}0&1\\-1&0\end{vmatrix}` + ' the answer is +1, not −1.', '<b>Minus on the middle term</b> of a 3×3 determinant.', '<b>AB is not place by place.</b> Row times column. Only + and − are place by place.', '<b>2×2 plus 2×1</b>: "can not do". Look at the sizes before the numbers.',
            '<b>Inverse</b>: a, d change places, b, c change signs. Not the opposite.', '<b>Cofactors without transpose</b> give ' + tex`(A^{-1})^T` + '.', '<b>Cramer without arranging</b>: the 22/23 system has unknowns on both sides.', tex`|2A|` + ' for 3×3 is ' + tex`8|A|` + ', not ' + tex`2|A|` + '.'],
          ['ناقص السالب: في ' + tex`\begin{vmatrix}0&1\\-1&0\end{vmatrix}` + ' الناتج ' + b('+1') + ' مش ' + b('−1') + '.', 'السالب اللي على <b>الحد الأوسط</b> في محدد 3×3.', 'الضرب <b>مش مكان في مكانه</b>. صف في عمود. الجمع والطرح بس هما اللي مكان مع مكانه.', 'لو مقاسين مختلفين زي <b>2×2 مع <bdi dir="ltr">2×1</bdi></b> الإجابة "can not do". بص على المقاس قبل الأرقام.',
            'عشان الـ <b>inverse</b> بدّل مكان a و d، وغيّر إشارة b و c. مش العكس.', 'الـ <b>cofactors من غير transpose</b> بتدّي ' + tex`(A^{-1})^T` + '.', 'قاعدة <b>Cramer من غير ترتيب</b>: نظام ' + b('22/23') + ' فيه مجاهيل على الناحيتين.', 'محدد ' + tex`|2A|` + ' لـ 3×3 هو ' + tex`8|A|` + ' مش ' + tex`2|A|` + '.'])}`),
        page(html`
          ${box('pencil', html`${S('Be the marker (ours): right ✓ or wrong ✗?', 'خليك المصحّح (من عندنا): صح ✓ ولا غلط ✗؟')}
          <${Sort} id="s-mark" bins=${[['✓', t('right', 'صح')], ['✗', t('wrong', 'غلط')]]} items=${[
            [tex`y''-y=0:\ \ y=c_1e^x+c_2e^{-x}`, 0], [tex`y''+4y=0:\ \ y=c_1e^{2x}+c_2e^{-2x}`, 1], [tex`\begin{bmatrix}1&2\\3&7\end{bmatrix}^{-1}=\begin{bmatrix}7&-2\\-3&1\end{bmatrix}`, 0],
            [tex`(AB)^{-1}=A^{-1}B^{-1}`, 1], [tex`e^{-3\ln x}=-3x`, 1], [tex`|A^T|=|A|`, 0]]} />`)}
          ${hand('the wrong ones: cos and sin, turned order, ' + tex`x^{-3}`, 'الغلط: المفروض cos و sin، والترتيب بيتعكس، و ' + tex`x^{-3}`, true)}`),
        page(html`
          <${Fireside} sub=${t('Tonight: Cramer’s Rule (L6) and the Inverse (L8).', 'الليلة: الـ Cramer والـ Inverse.')} />
          <${Chat} names=${['Cramer', 'Inverse']} lines=${A ? [
            [0, 'أنا بحل النظام بمحددات وبس. واسمي مكتوب في كل فاينل.'], [1, 'وأنا بحله بضربة واحدة: ' + tex`X=A^{-1}B` + '.'],
            [0, 'ضربة واحدة بعد تسع cofactors!'], [1, 'بعملهم مرة. لو غيّروا الثوابت بضرب تاني وخلاص، وإنت بتبدأ من الأول.'],
            [0, 'لو عايز z بس، أحسبها لوحدها.'], [1, 'عندك حق. بس لو ' + tex`\Delta=0` + '؟'],
            [0, 'ساعتها أقف.'], [1, 'وأنا مابكونش موجود أصلًا. نفس المشكلة.']
          ] : [
            [0, 'I solve a system with determinants only. Every final asks for me by name.'], [1, 'I do it in one move: ' + tex`X=A^{-1}B` + '.'],
            [0, 'One move, after nine cofactors!'], [1, 'I do them once. New constants? I multiply again. You start from zero.'],
            [0, 'If you want only z, I give you z alone.'], [1, 'True. And when ' + tex`\Delta=0` + '?'],
            [0, 'Then I stop.'], [1, 'And I do not exist. The same problem.']
          ]} />`),
        page(html`
          <${Interview} title=${t('The three kinds of roots', 'الجذور بأنواعها التلاتة')} sub=${t('Who gives e, who gives x, who gives cos?', 'مين بيدّي e، ومين بيدّي x، ومين بيدّي cos؟')} lines=${A ? [
            ['المذيع', 'مين فيكم الأسهل؟'], ['المختلفين', 'إحنا. كل جذر ياخد e بتاعته وثابت.'],
            ['المذيع', 'وإنتوا يا مكررين؟'], ['المكررين', 'لو كتبنا نفس الـ e مرتين يبقى حل واحد. عشان كده التاني بيلبس <b>x</b>.'],
            ['المذيع', 'والمركبين؟'], ['المركبين', 'الـ ' + tex`\alpha` + ' بتروح للـ e، والـ ' + tex`\beta` + ' من غير إشارة ومن غير i بتروح لـ cos و sin.'],
            ['المذيع', 'ولو ' + tex`\alpha=0` + '؟'], ['المركبين', 'الـ e تختفي ويفضل cos و sin لوحدهم. زي ' + tex`y''+9y=0` + '.']
          ] : [
            ['Head First', 'Which of you is the easiest?'], ['Distinct', 'We are. Each root takes its own e and its own constant.'],
            ['Head First', 'And you, Repeated?'], ['Repeated', 'The same e written twice is one solution. So the second one wears an <b>x</b>.'],
            ['Head First', 'Complex?'], ['Complex', tex`\alpha` + ' goes into e. ' + tex`\beta` + ', with no sign and no i, goes into cos and sin.'],
            ['Head First', 'And if ' + tex`\alpha=0` + '?'], ['Complex', 'The e disappears: only cos and sin, as in ' + tex`y''+9y=0` + '.']
          ]} />`),
        page(html`
          ${h2('Who am I? The whole course', 'أنا مين؟ المادة كلها')}
          <${Match} id="who" left=${[tex`\mu`, tex`y_p`, tex`\Delta`, tex`A^T`, tex`I`, 'Bernoulli']}
            right=${A ? ['أنا لو صفر، Cramer يقف', 'اضربني في المعادلة تبقى exact', 'ضربي في أي مصفوفة مابيغيرهاش', 'أنا linear ومعايا ' + tex`y^n` + ' على اليمين', 'صفوفي كانت أعمدة', 'مفيش فيّ أي ثابت c']
              : ['If I am 0, Cramer stops', 'Multiply by me and it becomes exact', 'Multiply by me and nothing changes', 'I am linear with an extra ' + tex`y^n` + ' on the right', 'My rows were columns', 'There is no c in me']}
            answer=${[1, 5, 0, 4, 2, 3]} />`),

        /* ── exam corner ── */
        page(html`
          ${h2('Exam corner: names and words', 'ركن الامتحان: الأسماء والكلام')}
          ${rq('c-name', [1, /^Theequation\(d3ydx3\)2/], [1, /^Theequation\(xsiny\)dx/], [7, /^Thecomplementarysolutionis/])}`, t('Exam corner', 'ركن الامتحان')),
        page(html`
          ${h2('Exam corner: determinants', 'ركن الامتحان: المحددات')}
          ${rq('c-det', [5, /^Theequationgiven\|623x\|/], [5, /^Thevalueof\|121034314\|/], [5, /^If\|x−1212\|=0/])}`),
        page(html`
          ${h2('Exam corner: second order', 'ركن الامتحان: الرتبة التانية')}
          ${rq('c-two', [7, /^Thesolutionofy″\+9y=0is.*2023/], [7, /^Thesolutionofy″−4y′\+4y/])}`),
        page(html`
          ${h2('Exam corner: matrices', 'ركن الامتحان: المصفوفات')}
          ${rq('c-mat', [8, /^TheinverseofA=\[2314\]/], [8, /^IfAX=B,thenX=/])}`),
        page(html`
          ${h2('Exam corner: true or false', 'ركن الامتحان: صح وغلط')}
          ${rq('c-tf', [5, /^Thevalueof\|34−12\|is10/], [1, /^TheDE\(d2ydx2\)5\+y=0isorder2/], [8, /^Theidentitymatrixis\[1001\]/], [5, /^Thevalueof\|11223134−5\|/])}`),
        /* ── the full mock: ours ── */
        page(html`
          ${h1('Full mock final', 'امتحان تجريبي كامل')}
          ${p('<b>2 hours, 60 marks.</b> The questions and numbers are ours. The shape is the one of final 2025/26.', '<b>ساعتين و 60 درجة.</b> الأسئلة والأرقام من عندنا، والشكل زي فاينل ' + b('2025/26') + '.')}
          <${TB} head=${true} cols="50px minmax(0,1fr) 56px" rows=${[['', t('what', 'إيه فيه'), t('marks', 'درجات')], ['Q1', t('20 choices, one mark each', 'عشرين اختياري، كل واحد بدرجة'), '20'], ['Q2', t('matrices: a) four parts, b) two inverses', 'مصفوفات: أربع مطاليب واتنين inverse'), '20'], ['Q3', t('a system with Cramer, two DEs', 'نظام بـ Cramer ومعادلتين'), '20']]} />
          ${kn(['Paper, pen, a timer. Close the formula sheet.', 'In Question 1 the answer shows at once, so choose on paper first.', 'In Q2 and Q3 open the steps only after you finish, and mark yourself step by step.'],
            ['ورقة وقلم ومؤقت. واقفل ورقة القوانين.', 'في السؤال الأول الإجابة بتظهر على طول، فاختار على الورقة الأول.', 'في السؤال التاني والتالت افتح الخطوات بعد ما تخلص، وصحّح لنفسك خطوة خطوة.'])}`, t('Full mock', 'الامتحان التجريبي')),
        ...[[0, 4], [4, 8], [8, 12], [12, 16], [16, 20]].map(([a, z]) => page(html`
          ${h2('Mock Q1: ' + (a + 1) + ' to ' + z, 'السؤال الأول: ' + b((a + 1) + '–' + z))}
          <${MockQ} from=${a} to=${z} />`)),
        page(html`
          ${h2('Mock Q2 a (12 marks)', 'السؤال التاني a: ' + b('12') + ' درجة')}
          <div className="hf-laF-ln"><span>A =</span><${Grid} m=${[[1, 2, 0], [0, 1, 1], [2, 0, 1]]} /><span>B =</span><${Grid} m=${[[1, 0, 2], [3, 1, 0], [0, 2, 1]]} /></div>
          ${prob('m2a', MK('i', 'Find ' + tex`3A+B` + '. (3)', [st('Place by place.', 'مكان مع مكانه.', texd`\begin{bmatrix}4&6&2\\3&4&3\\6&2&4\end{bmatrix}`)]),
            MK('ii', 'Find ' + tex`A-2B` + '. (3)', [st('Mind ' + tex`0-2\cdot2` + '.', 'خلي بالك من ' + tex`0-2\cdot2` + '.', texd`\begin{bmatrix}-1&2&-4\\-6&-1&1\\2&-4&-1\end{bmatrix}`)]),
            MK('iii', 'Find ' + tex`AB` + '. (3)', [st('First place: ' + tex`1\cdot1+2\cdot3+0\cdot0=7` + '.', 'أول مكان: ' + tex`1\cdot1+2\cdot3+0\cdot0=7` + '.', texd`\begin{bmatrix}7&2&2\\3&3&1\\2&2&5\end{bmatrix}`)]),
            MK('iv', 'Find ' + tex`A^{-1}` + '. (3)', [st('Determinant.', 'المحدد.', texd`1(1)-2(0-2)+0=5`), st('Cofactors, transpose, divide.', 'الـ cofactors وبعدها transpose واقسم.', texd`A^{-1}=\frac15\begin{bmatrix}1&-2&2\\2&1&-1\\-2&4&1\end{bmatrix}`)]))}`),
        page(html`
          ${h2('Mock Q2 b (8 marks)', 'السؤال التاني b: ' + b('8') + ' درجات')}
          ${prob('m2b', MK('i', 'Find the inverse of the matrix with rows (1, 0, 2), (0, 1, 1), (1, 1, 4). (5)', [
              st(tex`R_3-R_1` + ', then ' + tex`R_3-R_2` + '.', 'العملية ' + tex`R_3-R_1` + ' وبعدها ' + tex`R_3-R_2` + '.', texd`\left[\begin{array}{ccc|ccc}1&0&2&1&0&0\\0&1&1&0&1&0\\0&0&1&-1&-1&1\end{array}\right]`),
              st(tex`R_1-2R_3` + ', ' + tex`R_2-R_3` + '.', 'العمليتين ' + tex`R_1-2R_3` + ' و ' + tex`R_2-R_3` + '.', texd`\begin{bmatrix}3&2&-2\\1&2&-1\\-1&-1&1\end{bmatrix}`)]),
            MK('ii', 'Find the inverse of ' + tex`\begin{bmatrix}4&7\\1&2\end{bmatrix}` + '. (3)', [
              st('Determinant.', 'المحدد.', texd`8-7=1`), st('Exchange, change signs.', 'بدّل وغيّر الإشارة.', texd`\begin{bmatrix}2&-7\\-1&4\end{bmatrix}`)]))}`),
        page(html`
          ${h2('Mock Q3 (20 marks)', 'السؤال التالت: ' + b('20') + ' درجة')}
          ${prob('m3', MK('a', 'By Cramer’s rule: ' + tex`x+2y+z=3` + ', ' + tex`2x-y+z=8` + ', ' + tex`x+y-2z=-5` + '. (10)', [
              st('The main determinant.', 'المحدد الأساسي.', texd`\Delta=1(2-1)-2(-4-1)+1(2+1)=14`), st('Replace one column each time.', 'بدّل عمود كل مرة.', texd`\Delta x=28,\ \Delta y=-14,\ \Delta z=42`), st('Divide, then check in one equation.', 'اقسم وراجع في معادلة.', texd`x=2,\quad y=-1,\quad z=3`)]),
            MK('b i', 'Solve: ' + tex`\frac{dy}{dx}=\frac{1+y^2}x` + '. (5)', [
              st('Separate.', 'افصل.', texd`\frac{dy}{1+y^2}=\frac{dx}x`), st('Integrate.', 'كامل.', texd`\tan^{-1}y=\ln|x|+c`), st('Get y alone.', 'هات y لوحدها.', texd`y=\tan(\ln|x|+c)`)]),
            MK('b ii', 'Solve: ' + tex`y''-6y'+9y=0` + '. (5)', [
              st('Characteristic equation.', 'المعادلة المميزة.', texd`(\lambda-3)^2=0`), st('Repeated root 3.', 'جذر مكرر 3.', texd`y=c_1e^{3x}+c_2xe^{3x}`)]))}`),
        page(html`
          ${h2('Your mock result', 'نتيجتك')}
          <${MockScore} />
          ${p('Question 1 is counted for you. Add your own marks for Q2 and Q3. (The split is ours.)', 'السؤال الأول محسوب لك. زوّد درجاتك في التاني والتالت. (التقسيم من عندنا.)')}
          <${TB} head=${true} cols="minmax(0,1fr) minmax(0,1.2fr)" rows=${[[t('lost marks in', 'ضاعت درجات في'), t('go back to', 'ارجع لـ')], [t('names, order, degree', 'الأسماء والـ order والـ degree'), 'L1, L7'], [t('small determinants', 'المحددات الصغيرة'), 'D1, D2'], [t('2A + B, AB', 'العمليات والضرب'), 'F1, F2'], ['A⁻¹', 'G1, G2, G3'], ['Cramer', 'E1, E2'], [t('differential equations', 'المعادلات التفاضلية'), 'A1, C1, ' + t('the ladder', 'والسلم')]]} />
          ${hand('one slip in a determinant: keep going, write the method', 'غلطت في محدد؟ كمّل واكتب الطريقة')}`),
        /* ── exam day, bullets, end ── */
        page(html`
          ${h2('Exam day: 120 minutes, 60 marks', 'يوم الامتحان: 120 دقيقة و 60 درجة')}
          ${p('Our plan, on the shape of final 2025/26 (20 + 20 + 20): about 2 minutes a mark.', 'خطة من عندنا على شكل فاينل ' + b('2025/26') + ' (تلات أسئلة كل واحد بـ 20): حوالي دقيقتين للدرجة.')}
          <div className="hf-laF-plan hf-in">${(A ? [
            [b('0–25'), '<b>الاختياري (20)</b>: دقيقة وشوية للسؤال. اللي يعطلك علّم عليه وعدّي.'],
            [b('25–65'), '<b>المصفوفات (20)</b>: الجمع والضرب الأول، وبعدهم الـ inverse.'],
            [b('65–105'), '<b>النظام والمعادلات (20)</b>: رتّب النظام، و ' + tex`\Delta` + ' الأول. وسمّي نوع المعادلة.'],
            [b('105–120'), '<b>مراجعة</b>: عوّض في النظام، واضرب ' + tex`AA^{-1}` + '، وارجع للمتعلّم عليهم.']
          ] : [
            ['0–25', '<b>Choices (20)</b>: a little over a minute each. Stuck? Mark it and move on.'],
            ['25–65', '<b>Matrices (20)</b>: sums and AB first, then the inverses.'],
            ['65–105', '<b>System and DEs (20)</b>: arrange, ' + tex`\Delta` + ' first. Name the type of each DE.'],
            ['105–120', '<b>Review</b>: put x, y, z back, multiply ' + tex`AA^{-1}` + ', then the marked ones.']
          ]).map((r, i) => html`<div key=${i}><b className="m" style=${{ fontSize: '14px' }}>${T(r[0])}</b><p>${T(r[1])}</p></div>`)}</div>
          ${watch('Last look: every minus, the x of a repeated root, the c, the transpose, and fractions left as they are.', 'آخر بصة: كل سالب، والـ x بتاعة الجذر المكرر، والـ c، والـ transpose، والكسور سيبها زي ما هي.')}`, t('Exam day', 'يوم الامتحان')),
        page(html`
          <${Bullets} items=${A ? [
            'الـ order أعلى مشتقة، والـ degree الأس اللي عليها.',
            'الـ separable: كل y مع dy وكل x مع dx، والـ c ساعة التكامل.',
            'الـ exact: ' + tex`M_y=N_x` + '، كامل M وقارن بـ N.',
            'مش exact: ' + tex`\mu(x)` + ' من القسمة على N، و ' + tex`\mu(y)` + ' من القسمة على M ومعاها سالب.',
            'الـ linear: ' + tex`\mu=e^{\int p}` + '، و ' + tex`\mu y=\int\mu q+c` + '. والـ Bernoulli: ' + tex`u=y^{1-n}` + '.',
            'الجذور: مختلفين ' + tex`e,\ e` + '، مكررين ' + tex`e,\ xe` + '، مركبين cos و sin.',
            'الحل العام: ' + tex`y_G=y_c+y_p` + '.'
          ] : [
            'Order: the highest derivative. Degree: the exponent on it.',
            'Separable: all y with dy, all x with dx, c at the integration.',
            'Exact: ' + tex`M_y=N_x` + ', integrate M, compare with N.',
            'Not exact: divide by N for ' + tex`\mu(x)` + ', by M (with a minus) for ' + tex`\mu(y)` + '.',
            'Linear: ' + tex`\mu=e^{\int p}` + ', ' + tex`\mu y=\int\mu q+c` + '. Bernoulli: ' + tex`u=y^{1-n}` + '.',
            'Roots: distinct ' + tex`e,\ e` + '; repeated ' + tex`e,\ xe` + '; complex cos and sin.',
            tex`y_G=y_c+y_p` + '.'
          ]} />`, t('Bullet points', 'الخلاصة')),
        page(html`
          <${Bullets} items=${A ? [
            'المحدد: ' + tex`ad-bc` + '، ولـ 3×3 زائد ثم ناقص ثم زائد.',
            'الـ Cramer: رتّب، ' + tex`\Delta` + '، بدّل عمود، اقسم.',
            'الجمع لنفس المقاس، والضرب صف في عمود، و ' + tex`AB\ne BA` + '.',
            'الـ inverse لـ 2×2: بدّل، غيّر الإشارة، اقسم.',
            'الـ inverse لـ 3×3: ' + tex`[A|I]` + ' أو cofactors وبعدها transpose.',
            'مفيش inverse لو ' + tex`|A|=0` + '.',
            'الأقدم: الاستقراء، و Laplace، و Fourier. اتأكد من الدكاترة هما داخلين ولا لأ.'
          ] : [
            'Determinant: ' + tex`ad-bc` + '; 3×3 is plus, minus, plus.',
            'Cramer: arrange, ' + tex`\Delta` + ', replace a column, divide.',
            'Add equal sizes only; multiply row by column; ' + tex`AB\ne BA` + '.',
            'Inverse of 2×2: exchange, change signs, divide.',
            'Inverse of 3×3: ' + tex`[A|I]` + ', or cofactors and then transpose.',
            'No inverse when ' + tex`|A|=0` + '.',
            'Older topics: induction, Laplace, Fourier. Check with your doctors if they are included.'
          ]} />`),
        { el: html`
          <div className="hf-end">
            <${H1}>${t('You made it through the whole course!', 'خلّصت المادة كلها!')}</${H1}>
            <${Talk} who="table">${t('Same rows, same columns, new numbers. Come and try some you have not seen.', 'نفس الصفوف ونفس الأعمدة بأرقام جديدة. تعالى جرّب حاجة ماشفتهاش.')}</${Talk}>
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
