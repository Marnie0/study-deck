// Head First final revision for Logic Design (built on hf.js), English + Egyptian Arabic, same pages in both.
// The whole course in one book, built around the eight finals: a self-rating, a course map, the anatomy of the papers, the marks of every written problem, a hot list counted
// from the papers, formula sheets, every lecture in two or three dense pages, then the written problems type by type (the exam's own problems, opened or filled in step by step,
// and variants with new numbers marked as ours), the traps, an exam corner, and a full mock with worked answers (ours). Tables, K-maps, circuits and waveforms are computed from the
// logic, not typed. ‡ marks a fact that is not in the class files or a printed mistake put right. The papers have no official key; printed solutions are quoted where they differ.
(function () {
  const H = window.HF; H.chapters.logic = H.chapters.logic || {};
  const { html } = H.K; const { useState, useEffect } = React; const calm = H.K.calm;
  const useAr = () => H.K.useKit().lang === 'ar';
  // {{A'B}} = a short piece that keeps its own left-to-right order inside an Arabic line
  const fm = s => typeof s === 'string' ? s.replace(/\{\{(.+?)\}\}/g, '<bdi dir="ltr" style="white-space:nowrap">$1</bdi>') : s;
  const T = s => H.K.T(fm(s));
  const tt = (ar, en, a) => fm(ar ? a : en);

  if (!document.getElementById('hf-css-logicF')) {
    const s = document.createElement('style'); s.id = 'hf-css-logicF';
    s.textContent = `
.hfb{ --logicF-1:#2563EB; --logicF-2:#7C3AED; --logicF-3:#0E8F62; --logicF-4:#C26A06; }
@media (prefers-color-scheme: dark){ :root:not([data-theme="light"]) .hfb{ --logicF-1:#82A8FF; --logicF-2:#BC9BF7; --logicF-3:#55D3A6; --logicF-4:#F5B358; } }
:root[data-theme="dark"] .hfb{ --logicF-1:#82A8FF; --logicF-2:#BC9BF7; --logicF-3:#55D3A6; --logicF-4:#F5B358; }
.hfb .hf-logicF-src{ font:700 13px/1.2 var(--body); color:var(--graphite); margin:0; }
.hfb .hf-logicF-rd{ display:grid; gap:2px; }
.hfb .hf-logicF-rd .rw{ display:grid; grid-template-columns:24px 1fr auto; gap:7px; align-items:center; padding:1px 0; border-bottom:1px dotted var(--faint); }
.hfb .hf-logicF-n{ width:23px; height:23px; border-radius:50%; display:inline-grid; place-items:center; font:800 13px/1 var(--body); color:var(--paper); flex:none; }
.hfb .hf-logicF-g1{ background:var(--logicF-1); } .hfb .hf-logicF-g2{ background:var(--logicF-2); } .hfb .hf-logicF-g3{ background:var(--logicF-3); } .hfb .hf-logicF-g4{ background:var(--logicF-4); }
.hfb .hf-logicF-rd .nm{ font:600 13.5px/1.2 var(--body); color:var(--ink); }
.hfb .hf-logicF-rd .bt{ display:flex; gap:3px; }
.hfb .hf-logicF-rd .bt button{ font:700 13px/1 var(--body); height:24px; padding:0 7px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-logicF-rd .bt button.k0[aria-pressed="true"]{ background:var(--hf-red); border-color:var(--hf-red); color:var(--paper); }
.hfb .hf-logicF-rd .bt button.k1[aria-pressed="true"]{ background:var(--logicF-4); border-color:var(--logicF-4); color:var(--paper); }
.hfb .hf-logicF-rd .bt button.k2[aria-pressed="true"]{ background:var(--ok); border-color:var(--ok); color:var(--paper); }
.hfb .hf-logicF-steps{ display:grid; gap:4px; }
.hfb .hf-logicF-steps p{ margin:0; display:grid; grid-template-columns:22px 1fr; gap:7px; font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-logicF-steps p > b:first-child{ font:800 15px/1.2 var(--body); color:var(--hf-k); }
.hfb .hf-logicF-map{ position:relative; height:226px; }
.hfb .hf-logicF-map svg{ position:absolute; left:0; top:0; width:100%; height:100%; overflow:visible; }
.hfb .hf-logicF-stop{ position:absolute; transform:translateX(-50%); width:80px; display:flex; flex-direction:column; align-items:center; gap:3px; background:none; border:0; padding:0; cursor:pointer; color:var(--ink); }
.hfb .hf-logicF-stop .hf-logicF-n{ width:31px; height:31px; font-size:14.5px; border:3px solid var(--paper); box-shadow:0 0 0 2px var(--hf-line); transition:transform .25s; }
.hfb .hf-logicF-stop.on .hf-logicF-n{ transform:scale(1.2); box-shadow:0 0 0 3px var(--hf-line); }
@keyframes hf-logicF-pulse{ 50%{ box-shadow:0 0 0 7px color-mix(in srgb, var(--hf-k) 25%, transparent); } }
.hfb .hf-logicF-stop > span:last-child{ font:600 13px/1.12 var(--body); text-align:center; }
.hfb .hf-logicF-stop.on > span:last-child{ font-weight:800; }
.hfb .hf-logicF-card{ border:2px solid var(--hf-line); border-radius:9px; padding:8px 10px; height:158px; overflow:hidden; background:var(--paper); box-shadow:4px 4px 0 var(--hf-grey2); }
.hfb .hf-logicF-card .hd{ display:flex; align-items:center; gap:7px; margin:0 0 4px; font:800 15px/1.15 var(--body); color:var(--ink); }
.hfb .hf-logicF-card .lb{ font:700 13px/1.2 var(--body); text-transform:uppercase; letter-spacing:.05em; color:var(--graphite); margin:0; }
.hfb .hf-logicF-card .tx{ font-size:14px; line-height:1.33; margin:2px 0 0; color:var(--ink); }
.hfb .hf-logicF-card .pp{ font:700 13px/1.2 var(--body); color:var(--hf-k); margin:4px 0 0; }
.hfb .hf-logicF-legend{ display:flex; flex-wrap:wrap; gap:4px 10px; }
.hfb .hf-logicF-legend span{ display:inline-flex; align-items:center; gap:5px; font:600 13px/1.1 var(--body); color:var(--ink); }
.hfb .hf-logicF-legend i{ width:11px; height:11px; border-radius:50%; display:inline-block; }
.hfb .hf-logicF-tabs{ display:flex; gap:4px; flex-wrap:wrap; }
.hfb .hf-logicF-tabs button{ flex:1 1 0; min-width:0; min-height:32px; padding:3px 6px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); font:700 13px/1.1 var(--body); cursor:pointer; }
.hfb .hf-logicF-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-logicF-tabs button.dn{ border-color:var(--ok); }
.hfb .hf-logicF-dots{ display:flex; justify-content:space-between; gap:3px; padding:4px 2px; }
.hfb .hf-logicF-dots .hf-logicF-n{ opacity:.22; transition:opacity .3s, transform .3s; }
.hfb .hf-logicF-dots .hf-logicF-n.on{ opacity:1; transform:scale(1.12); }
.hfb .hf-logicF-chain{ display:grid; gap:5px; }
.hfb .hf-logicF-chain p{ margin:0; font-size:14px; line-height:1.32; color:var(--ink); padding:5px 9px; border-left:4px solid var(--hf-k); background:var(--hf-grey); border-radius:0 6px 6px 0; }
.hfb .hf-logicF-bar{ display:flex; height:30px; border:2px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-logicF-bar span{ display:grid; place-items:center; font:800 13px/1 var(--body); color:var(--paper); border-left:2px solid var(--paper); white-space:nowrap; overflow:hidden; }
.hfb .hf-logicF-bar span:first-child{ border-left:0; }
.hfb .hf-logicF-qs{ display:grid; gap:5px; }
.hfb .hf-logicF-qs > div{ display:grid; grid-template-columns:50px 1fr; gap:8px; align-items:start; border-bottom:1px dotted var(--faint); padding-bottom:4px; }
.hfb .hf-logicF-qs b.q{ font:800 14px/1.2 var(--body); color:var(--hf-k); }
.hfb .hf-logicF-qs p{ margin:0; font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-logicF-qs p small{ display:block; font-size:13px; color:var(--graphite); line-height:1.3; }
.hfb .hf-logicF-hot{ display:grid; gap:3px; }
.hfb .hf-logicF-hot > div{ display:grid; grid-template-columns:18px 1fr 118px; gap:6px; align-items:center; }
.hfb .hf-logicF-hot .r{ font:800 13px/1 var(--body); color:var(--graphite); text-align:center; }
.hfb .hf-logicF-hot .nm{ font:600 13.5px/1.15 var(--body); color:var(--ink); }
.hfb .hf-logicF-hot .nm small{ font:600 13px/1 var(--body); color:var(--graphite); margin-left:4px; }
.hfb .hf-logicF-hot .bx{ display:flex; align-items:center; gap:4px; }
.hfb .hf-logicF-hot .tr{ flex:none; width:58px; height:13px; background:var(--hf-grey2); border-radius:3px; display:flex; overflow:hidden; }
@keyframes hf-logicF-grow{ from{ transform:scaleX(0); } }
.hfb .hf-logicF-hot .v{ font:800 13px/1 var(--body); color:var(--ink); min-width:18px; }
.hfb .hf-logicF-hot .m{ font:600 13px/1 var(--body); color:var(--graphite); white-space:nowrap; }
.hfb .hf-logicF-hot .sep{ grid-column:1 / -1; border-top:1.5px dashed var(--faint); margin:2px 0; height:0; }
.hfb .hf-logicF-kn{ display:grid; gap:4px; }
.hfb .hf-logicF-kn p{ margin:0; font-size:14px; line-height:1.31; color:var(--ink); padding:3px 0 3px 9px; border-left:3px solid var(--hf-k); }
.hfb .hf-logicF-kn p b{ font-weight:700; }
.hfb .hf-logicF-kn p.ly{ border-left-style:dashed; }
.hfb .hf-logicF-chips{ display:flex; flex-wrap:wrap; gap:4px; }
.hfb .hf-logicF-chips button{ font:600 13px/1.1 var(--body); min-height:30px; padding:4px 8px; border-radius:99px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-logicF-chips button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-logicF-chips button.ok{ background:var(--ok); border-color:var(--ok); color:var(--paper); }
.hfb .hf-logicF-chips button.no{ background:var(--hf-red); border-color:var(--hf-red); color:var(--paper); }
.hfb .hf-logicF-chips button.miss{ border-color:var(--ok); border-style:dashed; }
.hfb .hf-logicF-meth{ border:2px solid var(--hf-k); border-radius:9px; padding:8px 10px; background:color-mix(in srgb, var(--hf-k) 6%, var(--paper)); }
.hfb .hf-logicF-meth h5{ margin:0 0 4px; font:800 14px/1.1 var(--body); text-transform:uppercase; letter-spacing:.06em; color:var(--hf-k); }
.hfb .hf-logicF-meth ol{ margin:0; padding-left:1.2em; }
.hfb .hf-logicF-meth li{ font-size:14px; line-height:1.32; margin:0 0 2px; color:var(--ink); }
.hfb .hf-logicF-plan{ display:grid; gap:4px; }
.hfb .hf-logicF-plan > div{ display:grid; grid-template-columns:58px 1fr; gap:8px; align-items:center; }
.hfb .hf-logicF-plan b.m{ font:800 18px/1 var(--body); color:var(--hf-k); text-align:center; border:2px solid var(--hf-k); border-radius:7px; padding:5px 0; }
.hfb .hf-logicF-plan p{ margin:0; font-size:14px; line-height:1.3; color:var(--ink); }
.hf-ar .hf-logicF-kn p{ border-left:0; border-right:3px solid var(--hf-k); padding:2px 9px 2px 0; }
.hf-ar .hf-logicF-chain p{ border-left:0; border-right:4px solid var(--hf-k); border-radius:6px 0 0 6px; }
.hf-ar .hf-logicF-hot .nm small{ margin-left:0; margin-right:4px; }
.hf-ar .hf-logicF-meth ol{ padding-left:0; padding-right:1.3em; }
@media (prefers-reduced-motion: reduce){ .hfb .hf-logicF-stop.on.pulse .hf-logicF-n, .hfb .hf-logicF-hot .tr i{ animation:none; } }
.hfb .hf-logicF-hot > div{ grid-template-columns:18px 1fr 112px; }
.hf-ar .hf-logicF-kn p, .hf-ar .hf-logicF-chain p, .hf-ar .hf-logicF-card .tx, .hf-ar .hf-logicF-qs p, .hf-ar .hf-logicF-meth li, .hf-ar .hf-logicF-plan p, .hf-ar .hf-logicF-steps p{ font-size:13.5px; line-height:1.5; }
.hfb .hf-logicF-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 6px; background:var(--paper); }
.hfb .hf-logicF-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-logicF-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; }
.hfb .hf-logicF-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-logicF-ex > p, .hf-ar .hf-logicF-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-logicF-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-logicF-tb > span{ padding:4px 7px; font-size:13.8px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; display:flex; align-items:center; }
.hfb .hf-logicF-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-logicF-tb > span.k{ background:var(--hf-grey); font-weight:600; }
.hf-ar .hf-logicF-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-logicF-rp{ display:grid; gap:6px; direction:ltr; }
.hfb .hf-logicF-rp .q{ margin:0; font:600 13.8px/1.35 var(--body); color:var(--ink); } .hfb .hf-logicF-rp .q small{ font:600 12.5px/1 var(--body); color:var(--graphite); }
.hfb .hf-logicF-rp .os{ display:grid; gap:4px; margin-top:3px; }
.hfb .hf-logicF-rp .tf{ display:grid; grid-template-columns:minmax(0,1fr) 112px; gap:8px; align-items:center; } .hfb .hf-logicF-rp .tf .os{ margin:0; }
.hfb .hf-logicF-rp .os button{ font:600 13.5px/1.2 var(--body); min-height:32px; padding:3px 4px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; min-width:0; }
.hfb .hf-logicF-rp .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-logicF-rp .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-logicF-rp .w{ margin:0; min-height:50px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-logicF-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-logicF-pb{ display:grid; gap:7px; }
.hfb .hf-logicF-ask{ border:2px solid var(--hf-line); border-radius:8px; padding:6px 10px; background:var(--hf-grey); }
.hfb .hf-logicF-ask b.pp{ display:block; font:800 13px/1.2 var(--body); color:var(--hf-k); margin-bottom:3px; }
.hfb .hf-logicF-ask p{ margin:0; font-size:14.5px; line-height:1.35; color:var(--ink); }
.hfb .hf-logicF-st{ display:grid; gap:4px; }
.hfb .hf-logicF-st > div{ display:grid; grid-template-columns:20px minmax(0,1fr); gap:7px; border-bottom:1px dotted var(--faint); padding-bottom:3px; }
.hfb .hf-logicF-st .n{ width:19px; height:19px; margin-top:1px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hfb .hf-logicF-st p{ margin:0; font-size:13.8px; line-height:1.34; color:var(--ink); }
.hf-ar .hf-logicF-ask b.pp, .hf-ar .hf-logicF-ask p, .hf-ar .hf-logicF-st p{ font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-logicF-st p{ font-size:13.5px; line-height:1.5; }
.hfb .hf-logicF-map .hf-logicF-stop{ width:78px; }

.hfb .hf-logicF-map .hf-logicF-stop{ width:98px; }
.hfb .hf-logicF-ty{ display:grid; grid-template-columns:minmax(0,1fr) repeat(8, 25px); gap:0 1px; align-items:center; }
.hfb .hf-logicF-ty b.y{ font:800 13px/1.15 var(--body); text-align:center; color:var(--graphite); padding-bottom:3px; }
.hfb .hf-logicF-ty .nm{ font:600 13.2px/1.2 var(--body); color:var(--ink); padding:4px 0; border-top:1px dotted var(--faint); }
.hfb .hf-logicF-ty i{ font:800 13px/23px var(--body); font-style:normal; text-align:center; border-radius:5px; min-height:23px; color:var(--graphite); } .hfb .hf-logicF-ty i.y{ background:var(--hf-k); color:var(--paper); }
.hf-ar .hf-logicF-ty .nm{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-logicF-f{ direction:ltr; text-align:left; font:600 13.6px/1.5 var(--mono); color:var(--ink); white-space:pre-wrap; font-variant-ligatures:none; }
.hfb .hf-logicF-big{ margin:0; text-align:center; direction:ltr; font:700 16px/1.5 var(--mono); color:var(--ink); background:var(--hf-grey); border-radius:7px; padding:7px 6px; }
.hfb .hf-logicF-gr{ display:flex; gap:14px; justify-content:center; direction:ltr; }
.hfb .hf-logicF-ft{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; direction:ltr; }
.hfb .hf-logicF-ft > *{ min-width:0; min-height:23px; padding:1px 4px; border:0; border-top:1px solid var(--hf-grey2); font:600 13.5px/1.25 var(--mono); color:var(--ink); background:var(--paper); display:grid; place-items:center; text-align:center; }
.hfb .hf-logicF-ft > .h{ background:var(--hf-line); color:var(--paper); font:800 13px/1.2 var(--body); border-top:0; }
.hfb .hf-logicF-ft > .k{ background:var(--hf-grey); }
.hfb .hf-logicF-ft > button{ cursor:pointer; color:var(--hf-hand); font-weight:800; background:color-mix(in srgb, var(--hf-hand) 9%, var(--paper)); }
.hfb .hf-logicF-ft > button.ok{ background:color-mix(in srgb, var(--ok) 17%, var(--paper)); color:var(--ok); } .hfb .hf-logicF-ft > button.no{ background:color-mix(in srgb, var(--hf-red) 14%, var(--paper)); color:var(--hf-red); }
.hfb .hf-logicF-gl{ display:grid; grid-template-columns:1fr 1fr; gap:3px 10px; direction:ltr; } .hfb .hf-logicF-gl span{ display:flex; align-items:center; gap:6px; font:600 13.3px/1.3 var(--mono); color:var(--ink); } .hfb .hf-logicF-gl i{ flex:none; width:11px; height:11px; border-radius:3px; border:2.6px solid; }
.hfb .hf-logicF-dk{ display:grid; gap:8px; } .hfb .hf-logicF-dk .big{ border:2px solid var(--hf-line); border-radius:9px; min-height:84px; padding:9px 12px; display:grid; align-content:center; background:var(--paper); box-shadow:4px 4px 0 var(--hf-grey2); color:var(--ink); font:600 15.5px/1.4 var(--body); direction:ltr; text-align:left; } .hfb .hf-logicF-dk .big small{ display:block; font:700 12.5px/1.2 var(--body); color:var(--graphite); margin-top:5px; }
.hfb .hf-logicF-dk .os{ display:grid; gap:5px; direction:ltr; } .hfb .hf-logicF-dk .os button{ font:600 13.5px/1.25 var(--body); min-height:34px; padding:4px 8px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-logicF-dk .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-logicF-dk .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-logicF-dk .w, .hfb .hf-logicF-cap{ margin:0; min-height:58px; font-size:13.8px; line-height:1.4; color:var(--ink); border-inline-start:3px solid var(--hf-k); padding-inline-start:9px; }
.hf-ar .hf-logicF-dk .w, .hf-ar .hf-logicF-cap{ font-family:"IBM Plex Sans Arabic", var(--body); font-size:13.5px; line-height:1.55; }
.hfb .hf-logicF-dt{ display:flex; gap:3px; direction:ltr; } .hfb .hf-logicF-dt i{ flex:1; height:7px; border-radius:3px; background:var(--hf-grey2); } .hfb .hf-logicF-dt i.ok{ background:var(--ok); } .hfb .hf-logicF-dt i.no{ background:var(--hf-red); } .hfb .hf-logicF-dt i.cur{ outline:2px solid var(--hf-line); }
`;
    document.head.appendChild(s);
  }

  // the drawing kit (window.LOKIT) comes with the course's visuals: a hidden visual asks the site to load it
  function Lok({ draw, h = 180 }) {
    const kit = H.K.useKit(), [, tick] = useState(0);
    useEffect(() => { if (window.LOKIT) return; const id = setInterval(() => { if (window.LOKIT) { clearInterval(id); tick(1); } }, 120); return () => clearInterval(id); }, []);
    return window.LOKIT ? html`<div dir="ltr">${draw(window.LOKIT)}</div>` : html`<div style=${{ minHeight: h + 'px' }}><div style=${{ display: 'none' }}><${kit.FigBlock} name="lo-gates" nosave=${true} /></div></div>`;
  }

  /* ── small logic, so that no table, map or circuit is typed by hand ── */
  const bin = (k, n) => k.toString(2).padStart(n, '0');
  const lits = term => term.match(/[A-Za-z]\d?'?/g) || [];
  // the product term of a group of cells: keep the letters that do not change
  const termOf = (cells, vars) => vars.map((v, i) => { const s = new Set(cells.map(k => bin(k, vars.length)[i])); return s.size > 1 ? '' : v + (s.has('1') ? '' : "'"); }).join('');

  /* ── the course: nine lectures in four groups ── */
  const GRP = [null, ['Signals, numbers', 'الإشارات والأرقام'], ['Gates, algebra', 'الـ gates والجبر'], ['Blocks', 'الـ blocks'], ['Memory', 'الـ memory']];
  const LEC = [
    { n: 1, g: 1, en: 'Signals, waves, data transfer', ar: 'الإشارات والموجات ونقل البيانات', se: 'Signals, waves', sa: 'الإشارات والموجات', pp: ['all eight', 'التمانية كلهم'],
      d: ['Read T and the pulse width off a drawing, and turn them into frequency, duty cycle and transfer time.', 'تقرا الـ T والـ pulse width من الرسمة، وتطلع منهم التردد والـ duty cycle ووقت النقل.'] },
    { n: 2, g: 1, en: 'Number systems and codes', ar: 'أنظمة الأرقام والأكواد', se: 'Numbers, codes', sa: 'الأرقام والأكواد', pp: ['four, and half of the midterm', 'أربعة، ومعاهم نص الميدتيرم'],
      d: ['Write the 2’s complement of any number, add in it, and add two BCD numbers with the +6.', 'تكتب الـ {{2’s complement}} لأي رقم وتجمع بيه، وتجمع رقمين BCD بتصحيح الـ 6.'] },
    { n: 3, g: 2, en: 'Logic gates', ar: 'الـ logic gates', se: 'Gates', sa: 'الـ gates', pp: ['all eight', 'التمانية كلهم'],
      d: ['Say the output of all seven gates, and prove what a NAND circuit does with a truth table.', 'تقول خرج السبع gates، وتثبت دايرة NAND بتعمل إيه بـ truth table.'] },
    { n: 4, g: 2, en: 'Boolean algebra', ar: 'الـ Boolean algebra', se: 'Boolean algebra', sa: 'الجبر والتبسيط', pp: ['all eight; six as a written problem', 'التمانية كلهم، وستة منهم مقالي'],
      d: ['Simplify an expression and write the rule beside every step.', 'تبسّط expression وتكتب القاعدة جنب كل خطوة.'] },
    { n: 5, g: 2, en: 'SOP, POS and K-maps', ar: 'الـ SOP والـ POS والـ K-map', se: 'K-map design', sa: 'الـ K-map والتصميم', pp: ['all eight: the biggest question', 'التمانية كلهم، وهو أكبر سؤال'],
      d: ['Go from an English sentence to a truth table, a K-map, an equation and a circuit.', 'تاخد جملة إنجليزي وتطلع منها truth table و K-map ومعادلة ودايرة.'] },
    { n: 6, g: 3, en: 'Adders and comparators', ar: 'الـ adders والـ comparators', se: 'Adders', sa: 'الـ adders', pp: ['all eight', 'التمانية كلهم'],
      d: ['Draw a 4-bit parallel adder and follow every carry; draw an equality comparator.', 'ترسم {{4-bit parallel adder}} وتمشي مع كل carry، وترسم equality comparator.'] },
    { n: 7, g: 3, en: 'Decoders, MUX, parity', ar: 'الـ decoder والـ MUX والـ parity', se: 'Decoder, MUX', sa: 'الـ decoder والـ MUX', pp: ['all eight', 'التمانية كلهم'],
      d: ['Build a function from a MUX, a full adder from a decoder, and a big decoder from small ones.', 'تعمل function بـ MUX، و full adder بـ decoder، و decoder كبير من صغيرين.'] },
    { n: 8, g: 4, en: 'Latches and flip-flops', ar: 'الـ latches والـ flip-flops', se: 'Flip-flops', sa: 'الـ flip-flops', pp: ['all eight; drawn in every second term', 'التمانية كلهم، والرسم في كل ترم تاني'],
      d: ['Draw Q under a clock for D, SR, JK and T, and build one flip-flop from another.', 'ترسم Q تحت الـ clock لـ D و SR و JK و T، وتعمل flip-flop من التاني.'] },
    { n: 9, g: 4, en: 'Registers, CMOS and TTL', ar: 'الـ registers والـ CMOS والـ TTL', se: 'CMOS, TTL', sa: 'الـ CMOS والـ TTL', pp: ['the five of 60 marks', 'الخمسة اللي من 60 درجة'],
      d: ['Fill the CMOS and TTL table from memory: name, transistor, power, speed.', 'تملا جدول الـ CMOS والـ TTL من دماغك: الاسم والـ transistor والـ power والسرعة.'] }
  ];
  const Num = ({ n }) => { const l = LEC[n - 1]; return html`<span className=${'hf-logicF-n hf-logicF-g' + l.g}>${n}</span>`; };

  // How ready am I? One row per lecture, kept with the book's state
  const LV = [['shaky', 'مهزوز'], ['OK', 'نص نص'], ['solid', 'تمام']];
  function Ready() {
    const ar = useAr(), [r, setR] = H.K.useSlot('ready', {});
    return html`<div className="hf-logicF-rd hf-in" role="group" aria-label=${ar ? 'إنت جاهز قد إيه' : 'How ready am I'}>
      ${LEC.map(l => html`<div key=${l.n} className="rw"><${Num} n=${l.n} /><span className="nm">${T(ar ? l.sa : l.se)}</span>
        <span className="bt">${[0, 1, 2].map(k => html`<button key=${k} className=${'k' + k} aria-pressed=${String(r[l.n] === k)} onClick=${() => setR(Object.assign({}, r, { [l.n]: k }))}>${LV[k][ar ? 1 : 0]}</button>`)}</span></div>`)}
    </div>`;
  }
  function ReadySum() {
    const ar = useAr(), [r] = H.K.useSlot('ready', {});
    const sh = LEC.filter(l => r[l.n] === 0).map(l => l.n), done = Object.keys(r).length;
    const msg = !done ? tt(ar, 'Rate every lecture. Nobody is watching.', 'قيّم كل محاضرة. محدش شايفك.')
      : sh.length ? tt(ar, 'Start with: ' + sh.map(n => 'L' + n).join(', '), 'ابدأ بالمهزوز: {{' + sh.map(n => 'L' + n).join(', ') + '}}')
        : tt(ar, 'Nothing shaky. Go to the problems.', 'مفيش مهزوز. روح على المسائل.');
    return html`<p className="hf-hand" key=${msg}>${T(msg)}</p>`;
  }

  // The course map: nine stops on one line, in four colours; tap a stop to see what you must be able to do after it
  const POS = [[17, 0], [50, 0], [83, 0], [83, 1], [50, 1], [17, 1], [17, 2], [50, 2], [83, 2]];
  const ROWY = [16, 88, 160];
  function CourseMap() {
    const ar = useAr(), [pick, setPick] = H.K.useSlot('map', null), [cur, setCur] = useState(pick == null ? 0 : pick);
    const auto = pick == null && !calm();
    useEffect(() => { if (!auto) return; const id = setInterval(() => setCur(c => (c + 1) % 9), 2600); return () => clearInterval(id); }, [auto]);
    const Xp = x => ar ? 100 - x : x, l = LEC[cur];
    const pts = [[17, 0], [83, 0], [83, 1], [17, 1], [17, 2], [83, 2]].map(([x, r]) => Xp(x) + ',' + ROWY[r]).join(' ');
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '8px' }}>
      <div className="hf-logicF-map">
        <svg viewBox="0 0 100 226" preserveAspectRatio="none" aria-hidden="true"><polyline points=${pts} fill="none" stroke="var(--hf-line)" strokeWidth="3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" /></svg>
        ${LEC.map((s, i) => html`<button key=${s.n} className=${'hf-logicF-stop' + (i === cur ? ' on' + (auto ? ' pulse' : '') : '')} style=${{ left: Xp(POS[i][0]) + '%', top: (ROWY[POS[i][1]] - 15) + 'px' }} aria-pressed=${String(i === cur)} onClick=${() => { setCur(i); setPick(i); }}><${Num} n=${s.n} /><span>${ar ? s.sa : s.se}</span></button>`)}
      </div>
      <div className="hf-logicF-card" key=${cur}>
        <p className="hd"><${Num} n=${l.n} />${T(ar ? l.ar : l.en)}</p>
        <p className="lb">${tt(ar, 'After it you must be able to', 'بعدها لازم تعرف')}</p>
        <p className="tx">${T(l.d[ar ? 1 : 0])}</p>
        <p className="pp">${T(tt(ar, 'Finals that asked it: ' + l.pp[0], 'جت في فاينل: ' + l.pp[1]))}</p>
      </div>
    </div>`;
  }

  // The threads that tie the lectures together (the links are ours)
  const THR = [
    { k: [3, 5, 7], n: ['One table', 'جدول واحد'],
      t: [['<b>L3</b>: every circuit has one truth table.', '<b>L5</b>: from the rows with 1 you get an SOP and its gates.', '<b>L7</b>: the same rows become the OR inputs of a <b>decoder</b>, or the data inputs of a <b>MUX</b>.'],
        ['في {{L3}} كل دايرة ليها truth table واحد.', 'في {{L5}} الصفوف اللي فيها 1 بتدّيك SOP والـ gates بتاعته.', 'في {{L7}} نفس الصفوف بتدخل على OR بعد <b>decoder</b>، أو تبقى data inputs لـ <b>MUX</b>.']] },
    { k: [3, 6, 7, 8], n: ['XOR', 'الـ XOR'],
      t: [['<b>L3</b>: 1 when the inputs differ: it finds a failure.', '<b>L6</b>: the <b>sum</b> of an adder; its opposite, XNOR, compares.', '<b>L7</b>: the <b>parity</b> of many bits.', '<b>L8</b>: next Q of a T flip-flop is T ⊕ Q ‡.'],
        ['في {{L3}} بـ 1 لما المدخلين يختلفوا، فبتكشف العطل.', 'في {{L6}} هي الـ <b>sum</b> بتاع الـ adder، وعكسها XNOR بتقارن.', 'في {{L7}} بتطلع الـ <b>parity</b> لكذا bit.', 'في {{L8}} الـ Q الجديدة في الـ T flip-flop هي {{T ⊕ Q}} ‡.']] },
    { k: [2, 6], n: ['Subtract', 'الطرح'],
      t: [['<b>L2</b>: A − B = A + (2’s complement of B): invert, then add 1.', '<b>L6</b>: XOR gates invert B, and the initial carry is that 1.', 'So the control M = 1 does both jobs at once.'],
        ['في {{L2}} الطرح هو جمع الـ {{2’s complement}}: اقلب وزود 1.', 'في {{L6}} الـ XOR بتقلب B، والـ initial carry هو الـ 1 ده.', 'يعني الـ M لما تبقى 1 بتعمل الحاجتين مع بعض.']] },
    { k: [1, 8, 9], n: ['The clock', 'الـ clock'],
      t: [['<b>L1</b>: a clock carries no information, only time. Leading edge = rising edge.', '<b>L8</b>: a flip-flop looks at its inputs only at that edge.', '<b>L9</b>: flip-flops in a row are a register.'],
        ['في {{L1}} الـ clock مفيهاش معلومات، توقيت بس. والـ leading edge هي الـ rising edge.', 'في {{L8}} الـ flip-flop بيبص على مدخلاته عند الـ edge دي بس.', 'في {{L9}} شوية flip-flops ورا بعض يبقوا register.']] }
  ];
  function Threads() {
    const ar = useAr(), [k, setK] = H.K.useSlot('thr', 0), th = THR[k];
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '8px' }}>
      <div className="hf-logicF-tabs" role="group" aria-label=${ar ? 'الخيوط' : 'Threads'}>${THR.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x.n[ar ? 1 : 0]}</button>`)}</div>
      <div className="hf-logicF-dots" aria-hidden="true">${LEC.map(l => html`<span key=${l.n} className=${'hf-logicF-n hf-logicF-g' + l.g + (th.k.includes(l.n) ? ' on' : '')}>${l.n}</span>`)}</div>
      <div className="hf-logicF-chain" key=${k}>${th.t[ar ? 1 : 0].map((x, j) => html`<p key=${j} className="hf-in">${T(x)}</p>`)}</div>
    </div>`;
  }

  // Anatomy of the final: the real papers' sections and marks
  const B1 = 'var(--logicF-1)', B2 = 'var(--logicF-3)', B3 = 'var(--logicF-4)', B4 = 'var(--logicF-2)';
  const Q1a = ['10 True or False, 10 choices', '10 صح وغلط، و 10 اختياري'];
  const PAPERS = [
    { n: '24/25 T2', tot: 60, s: [['Q1', 20, B1, Q1a], ['Q2', 20, B2, ['Majority of three (10); 4-to-16 decoder from 2-to-4 decoders (10)', 'أغلبية تلاتة (10)، و decoder {{4-to-16}} من {{2-to-4}} (10)']], ['Q3', 20, B3, ['D, T and JK waveforms (15); D from JK (5)', 'رسم D و T و JK (15)، وعمل D من JK (5)']]] },
    { n: '23/24 T2', tot: 60, s: [['Q1', 20, B1, Q1a], ['Q2', 20, B2, ['Design X ≥ Y (15); S-R waveform (5)', 'تصميم {{X ≥ Y}} (15)، ورسم الـ S-R (5)']], ['Q3', 20, B3, ['Function with a MUX 4:1 (10); full adder with a decoder (10)', 'الـ function بـ {{MUX 4:1}} (10)، و full adder بـ decoder (10)']]] },
    { n: '23/24 T1', tot: 60, s: [['Q1', 20, B1, Q1a], ['Q2', 20, B2, ['Prime number design (15); simplify (5)', 'تصميم العدد الأولي (15)، وتبسيط (5)']], ['Q3', 20, B3, ['4-bit adder with 1010 + 1011 (15); audio file (5)', 'الـ {{4-bit adder}} مع {{⁦1010 + 1011⁩}} (15)، وحجم ملف صوت (5)']]] },
    { n: '23/24 T1 b', tot: 50, s: [['Q1', 15, B1, ['10 True or False, 5 choices', '10 صح وغلط، و 5 اختياري']], ['Q2', 20, B2, ['Half or more of four (15); simplify (5)', 'نص أو أكتر من أربعة (15)، وتبسيط (5)']], ['Q3', 15, B3, ['MUX 2:1 (10); frequency and duty cycle (5)', 'تصميم {{MUX 2:1}} (10)، والتردد والـ duty cycle (5)']]] },
    { n: '22/23 S', tot: 60, s: [['Q1', 20, B1, Q1a], ['Q2', 20, B2, ['Majority of four (10); simplify (10)', 'أغلبية أربعة (10)، وتبسيط (10)']], ['Q3', 20, B3, ['2-to-4 decoder (10); NAND as NOT and OR (10)', 'الـ decoder {{2-to-4}} (10)، و NAND بتعمل NOT و OR (10)']]] },
    { n: '22/23 T2', tot: 60, s: [['Q1', 20, B1, Q1a], ['Q2', 20, B2, ['Design: less than 3 (15); simplify (5)', 'تصميم: أقل من 3 (15)، وتبسيط (5)']], ['Q3', 20, B3, ['Two 4-bit numbers equal (10); D latch and D flip-flop waveforms (10)', 'رقمين 4 bits متساويين (10)، ورسم الـ D latch والـ D flip-flop (10)']]] },
    { n: '22/23 T1', tot: 50, s: [['Q1', 25, B1, ['15 True or False, 10 marks of choices', '15 صح وغلط، واختياري بـ 10 درجات']], ['Q2', 10, B2, ['BCD addition 65 + 58; simplify', 'جمع BCD لـ {{⁦65 + 58⁩}}، وتبسيط']], ['Q3', 15, B3, ['Segment G of a 7-segment display', 'الـ segment G في شاشة الـ 7 segments']]] },
    { n: '22/23 Eng', tot: 50, s: [['Q1', 25, B1, ['15 True or False, 10 choices', '15 صح وغلط، و 10 اختياري']], ['Q2', 10, B2, ['BCD addition 113 + 101; simplify', 'جمع BCD لـ {{⁦113 + 101⁩}}، وتبسيط']], ['Q3', 15, B3, ['Half or more of four', 'نص أو أكتر من أربعة']]] },
    { n: t0('Midterm', 'ميدتيرم'), mid: true, tot: 20, s: [['Q1', 10, B1, ['From one drawing: frequency, periodic or not, duty cycle; serial and parallel time', 'من رسمة: التردد، و periodic ولا لأ، والـ duty cycle، ووقت الـ serial والـ parallel']], ['Q2', 10, B2, ['Add in 2’s complement; size of an audio file', 'جمع بالـ {{2’s complement}}، وحجم ملف صوت']]] }
  ];
  function t0(en, ar) { return [en, ar]; }
  function Paper() {
    const ar = useAr(), [k, setK] = H.K.useSlot('paper', 0), P = PAPERS[k], nm = x => Array.isArray(x.n) ? x.n[ar ? 1 : 0] : x.n;
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-logicF-tabs" role="group" aria-label=${ar ? 'الامتحانات' : 'Papers'} style=${{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)' }}>${PAPERS.map((x, j) => html`<button key=${j} dir="ltr" aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${nm(x)}</button>`)}</div>
      <p className="hf-logicF-src">${T(P.mid ? tt(ar, '1 hour · 20 marks · 2022/23, forms A and B', 'ساعة، و 20 درجة، سنة {{2022/23}}، نموذجين A و B') : tt(ar, '2 hours · ' + P.tot + ' marks', 'ساعتين، و ' + P.tot + ' درجة'))}</p>
      <div className="hf-logicF-bar" dir="ltr" key=${'b' + k}>${P.s.map(x => html`<span key=${x[0]} className="hf-in" style=${{ width: (x[1] / P.tot * 100) + '%', background: x[2] }}>${x[0]} · ${x[1]}</span>`)}</div>
      <div className="hf-logicF-qs" key=${'q' + k}>${P.s.map(x => html`<div key=${x[0]} className="hf-in"><b className="q" style=${{ color: x[2] }}>${x[0]}</b><p>${T(x[3][ar ? 1 : 0])}</p></div>`)}</div>
    </div>`;
  }

  // marks of every written problem type in the eight finals, newest first (read off the papers; '•' = shares a 10-mark question, the split is not printed)
  const YR = [['24', 'T2'], ['23', 'T2'], ['23', 'T1'], ['23', 'T1b'], ['22', 'S'], ['22', 'T2'], ['22', 'T1'], ['22', 'Eng']];
  const TYP = [
    ['Design, K-map', 'تصميم بـ K-map', [10, 15, 15, 15, 10, 15, 15, 15]],
    ['Simplify', 'تبسيط', [0, 0, 5, 5, 10, 5, '•', '•']],
    ['Flip-flop waves', 'رسم الـ flip-flop', [15, 5, 0, 0, 0, 10, 0, 0]],
    ['Decoder', 'الـ decoder', [10, 10, 0, 0, 10, 0, 0, 0]],
    ['Adder, equality', 'الـ adder والمقارنة', [0, 0, 15, 0, 0, 10, 0, 0]],
    ['MUX', 'الـ MUX', [0, 10, 0, 10, 0, 0, 0, 0]],
    ['NAND circuits', 'دواير NAND', [0, 0, 0, 0, 10, 0, 0, 0]],
    ['Duty, audio file', 'الـ duty وملف الصوت', [0, 0, 5, 5, 0, 0, 0, 0]],
    ['BCD addition', 'جمع BCD', [0, 0, 0, 0, 0, 0, '•', '•']],
    ['Build a flip-flop', 'الـ flip-flop من تاني', [5, 0, 0, 0, 0, 0, 0, 0]]
  ];
  function Types() {
    const ar = useAr();
    return html`<div className="hf-logicF-ty hf-in" dir=${ar ? 'rtl' : 'ltr'}><b></b>${YR.map((y, i) => html`<b key=${i} className="y" dir="ltr">${y[0]}<br/>${y[1]}</b>`)}
      ${TYP.map((r, i) => html`<${React.Fragment} key=${i}><span className="nm">${T(r[ar ? 1 : 0])}</span>${r[2].map((c, j) => html`<i key=${j} className=${c ? 'y' : ''}>${c || ''}</i>`)}</${React.Fragment}>`)}</div>`;
  }

  // the hot list: the 165 True/False and choice questions of the eight finals, counted by a script: [topic, Arabic, lecture, four newest finals, four older, in how many finals]
  const HOT = [
    ['When does Q change?', 'الـ Q بتتغير إمتى؟', 'L8', 7, 8, 8],
    ['Adders', 'الـ adders', 'L6', 6, 7, 8],
    ['CMOS and TTL', 'الـ CMOS والـ TTL', 'L9', 7, 6, 5],
    ['Combinational or sequential', 'الـ combinational والـ sequential', 'L6, L8', 7, 5, 7],
    ['MUX, decoder, encoder', 'الـ MUX والـ decoder', 'L7', 7, 4, 8],
    ['Sampling, analog, periodic', 'الـ sampling والـ periodic', 'L1', 5, 6, 7],
    ['Boolean rules, terms', 'قواعد الجبر', 'L4, L5', 3, 7, 5],
    ['Output of a gate', 'خرج الـ gate', 'L3', 3, 7, 4],
    ['FPGA, PLD, instruments', 'الـ FPGA والأجهزة', 'L1', 3, 6, 6],
    ['Alarm systems', 'أنظمة الإنذار', 'L3', 4, 4, 8],
    ['SR and JK states', 'حالات SR و JK', 'L8', 3, 5, 6],
    ['Parity', 'الـ parity', 'L2, L7', 3, 4, 4],
    ['BCD, octal, hex, codes', 'الـ BCD والـ octal والأكواد', 'L2', 3, 4, 4],
    ['Duty cycle, 50 Hz', 'الـ duty cycle', 'L1', 2, 5, 5],
    ['Serial or parallel', 'الـ serial والـ parallel', 'L1', 5, 1, 4]
  ];
  function Hot() {
    const ar = useAr();
    return html`<div className="hf-logicF-hot hf-in">${HOT.map((h, i) => html`<div key=${i}><span className="r">${i + 1}</span><span className="nm">${T(h[ar ? 1 : 0])} <small dir="ltr">${h[2]}</small></span>
      <span className="bx" dir="ltr"><span className="tr">${[3, 4].map(j => html`<i key=${j} style=${{ width: h[j] * 3.7 + 'px', background: j === 3 ? B1 : B3, animationDelay: calm() ? '0s' : i * 0.05 + 's' }}></i>`)}</span><span className="v">${h[3] + h[4]}</span><span className="m">${h[5]}/8</span></span></div>`)}</div>`;
  }

  /* ── helpers ── */
  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const noref = s => String(s).replace(/\s*\([^()]*\bL\d[^()]*\)\s*\.?\s*$/, '');
  // "Exam 2023/24 First term, first level, Exam 2022/23 Second term" -> "23/24 T1, 22/23 T2"
  const exams = s => (strip(s).match(/Exam \d{4}\/\d\d(?:(?!, Exam ).)*/g) || []);
  const shortSrc = s => { const e = exams(s); return e.length ? e.map(x => x.slice(7, 12) + (/English/.test(x) ? ' Eng' : /Summer/.test(x) ? ' S' : /second level/.test(x) && /23\/24/.test(x) ? ' T1b' : /First/.test(x) ? ' T1' : ' T2')).join(', ') : strip(s || ''); };
  const Ex = ({ t, k, children }) => html`<div className=${'hf-logicF-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${[].concat(children).filter(Boolean).map((x, i) => html`<p key=${i}>${typeof x === 'string' ? T(x) : x}</p>`)}</div>`;
  const TB = ({ cols, rows, head }) => html`<div className="hf-logicF-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
  const Kn = ({ items }) => html`<div className="hf-logicF-kn hf-in">${items.map((x, i) => html`<p key=${i}>${T(x)}</p>`)}</div>`;
  const F = ({ children }) => html`<div className="hf-logicF-f" dangerouslySetInnerHTML=${{ __html: children }}></div>`;
  const Big = ({ children }) => html`<p className="hf-logicF-big hf-in" dangerouslySetInnerHTML=${{ __html: [].concat(children).join('') }}></p>`;

  // several short questions on one page: every one is answered on its own, and the reason of the last tap is shown below
  function Rapid({ id, qs, cols, from = 0 }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null);
    const why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    return html`<div className="hf-logicF-rp hf-in">${qs.map(([q], i) => html`<div key=${i} className=${q.o.length === 2 ? 'tf' : ''}><p className="q">${T((from + i + 1) + '. ' + q.q)} <small>${shortSrc(q.src)}</small></p>
        <div className="os" style=${{ gridTemplateColumns: `repeat(${q.o.length === 2 ? 2 : cols[i]}, minmax(0,1fr))` }}>${q.o.map((o, j) => html`<button key=${j} className=${p[i] == null ? '' : j === q.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((ar ? 'سؤال ' : 'Question ') + (from + last + 1) + ': ' + noref(why)) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }

  // one question at a time, with a trail of right and wrong
  function Deck({ id, qs }) {
    const ar = useAr(), [i, setI] = H.K.useSlot(id + ':i', 0), [p, setP] = H.K.useSlot(id, {});
    const [q, aw] = qs[i], x = p[i], m = Math.max(...q.o.map(o => strip(o[0]).length)), right = qs.filter((c, j) => p[j] === c[0].a).length;
    return html`<div className="hf-logicF-dk hf-in">
      <div className="hf-logicF-dt" aria-hidden="true">${qs.map((c, j) => html`<i key=${j} className=${(p[j] == null ? '' : p[j] === c[0].a ? 'ok' : 'no') + (j === i ? ' cur' : '')}></i>`)}</div>
      <div className="big" key=${i}><span>${T((i + 1) + '. ' + q.q)}<small>${shortSrc(q.src)}</small></span></div>
      <div className="os" style=${{ gridTemplateColumns: m < 22 ? '1fr 1fr' : '1fr' }}>${q.o.map((o, j) => html`<button key=${j} className=${x == null ? '' : j === q.a ? 'ok' : j === x ? 'no' : ''} aria-pressed=${String(x === j)} onClick=${() => { if (x == null) setP(Object.assign({}, p, { [i]: j })); }}>${T(o[0])}</button>`)}</div>
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${T(x == null ? (ar ? 'جاوب الأول، والسبب هيظهر هنا.' : 'Answer first. The reason appears here.') : noref(ar && aw ? aw[x] : q.o[x][1]))}</p>
      <div className="hf-row"><button className="hf-btn" disabled=${!i} onClick=${() => setI(i - 1)}>${ar ? 'اللي قبله' : 'Back'}</button><button className="hf-btn solid" disabled=${i === qs.length - 1} onClick=${() => setI(i + 1)}>${ar ? 'اللي بعده' : 'Next'}</button><span className="hf-score"><bdi>${right} / ${qs.length}</bdi></span></div>
    </div>`;
  }

  /* ── the problems: tabs on top (recipe, exam problems, a variant of ours), the solution opens one step at a time ── */
  // a tab: { n: label, from: where it came from, q: the question, s: [[words, line or drawing(kit), ...], ...] } or a recipe { n, r: [...] }
  function Prob({ id, tabs }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id, 0), [o, setO] = H.K.useSlot(id + ':o', {});
    const t = tabs[k], n = o[k] || 0, open = v => setO(Object.assign({}, o, { [k]: v }));
    return html`<div className="hf-logicF-pb hf-in">
      ${tabs.length > 1 ? html`<div className="hf-logicF-tabs" role="group" aria-label=${ar ? 'المسائل' : 'Problems'}>${tabs.map((x, j) => html`<button key=${j} className=${x.s && (o[j] || 0) >= x.s.length ? 'dn' : ''} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${T(x.n)}</button>`)}</div>` : null}
      ${t.r ? html`<div className="hf-logicF-meth" key=${'r' + k}><ol>${t.r.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol></div>`
        : html`<div className="hf-logicF-ask" key=${'a' + k}><b className="pp">${T(t.from)}</b><p dir="ltr">${T(t.q)}</p></div>
      ${n ? html`<div className="hf-logicF-st" key=${'s' + k}>${t.s.slice(0, n).map((x, i) => html`<div key=${i} className="hf-in"><span className="n">${i + 1}</span><div>${x[0] ? html`<p>${T(x[0])}</p>` : null}${x.slice(1).map((f, j) => typeof f === 'function' ? html`<${Lok} key=${j} draw=${f} />` : html`<${F} key=${j}>${f}</${F}>`)}</div></div>`)}</div>` : null}
      ${n < t.s.length ? html`<div className="hf-row"><button className="hf-btn solid" onClick=${() => open(n + 1)}>${n ? (ar ? 'اعرض الخطوة اللي بعدها' : 'Show the next step') : (ar ? 'اعرض أول خطوة' : 'Show the first step')}</button><button className="hf-btn" onClick=${() => open(t.s.length)}>${ar ? 'اعرض الحل كله' : 'Show all of it'}</button></div>` : null}`}
    </div>`;
  }

  // a table to fill in: a cell is a text, or { a: right value, c: [values it turns through] }. Blocks stand side by side
  function Fill({ id, blocks, max, after }) {
    const ar = useAr(), [v, setV] = H.K.useSlot(id, {}), [ck, setCk] = H.K.useSlot(id + ':c', false);
    const all = []; blocks.forEach((b, x) => b.rows.forEach((r, i) => r.forEach((c, j) => { if (c && typeof c === 'object') all.push([x + '.' + i + '.' + j, String(c.a), (c.c || ['0', '1']).map(String)]); })));
    const right = all.filter(([k, a]) => v[k] === a).length, M = Object.fromEntries(all.map(a => [a[0], a]));
    const tap = k => { const c = M[k][2]; setCk(false); setV(Object.assign({}, v, { [k]: c[(c.indexOf(v[k]) + 1) % c.length] })); };
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '8px' }}>
      <div className="hf-logicF-gr">${blocks.map((b, x) => html`<div key=${x} className="hf-logicF-ft" style=${{ gridTemplateColumns: b.cols, flex: max ? '1 1 0' : '0 0 auto' }}>
        ${b.head.map((h, j) => html`<span key=${'h' + j} className="h" dangerouslySetInnerHTML=${{ __html: h }}></span>`)}
        ${b.rows.map((r, i) => r.map((c, j) => { const k = x + '.' + i + '.' + j; return M[k] ? html`<button key=${k} aria-label=${'Row ' + (i + 1) + ', ' + b.head[j].replace(/<[^>]+>/g, '')} className=${ck && v[k] != null ? (v[k] === M[k][1] ? 'ok' : 'no') : ''} onClick=${() => tap(k)}>${v[k] == null ? '?' : v[k]}</button>` : html`<span key=${k} className=${j === 0 ? 'k' : ''} dangerouslySetInnerHTML=${{ __html: c }}></span>`; }))}
      </div>`)}</div>
      <div className="hf-row">
        <button className="hf-btn solid" disabled=${!Object.keys(v).length} onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button>
        <button className="hf-btn" onClick=${() => { setV(Object.fromEntries(all.map(([k, a]) => [k, a]))); setCk(true); }}>${ar ? 'اعرض الإجابة' : 'Show the answer'}</button>
        ${ck && html`<span className="hf-score"><bdi>${right} / ${all.length}</bdi></span>`}
      </div>
      ${ck && after ? after : null}</div>`;
  }

  /* ── design from words: truth table to fill, K-map group by group, equation, two-level circuit; all of it computed from the list of 1s ── */
  function sopCircuit(L, terms, y) {
    const R = terms.map(q => { const a = lits(q); return { a, h: a.length > 1 ? a.length * 16 : 20 }; }); let top = 4; R.forEach(r => { r.y = top; top += r.h + 7; });
    const n = R.length, Hh = Math.max(top, 50), oh = Math.max(36, Math.min(n * 17, 92)), oy = (top - 7 + 4) / 2 - oh / 2, OP = n > 1 ? L.gatePins({ type: 'OR', x: 214, y: oy, n, w: 48, h: oh }) : null, c = (n - 1) / 2;
    return html`<${L.Svg} w=${300} h=${Hh} max=${318} label=${y + ' = ' + terms.join(' + ')}>
      ${R.map((r, i) => { const G = r.a.length > 1 ? { type: 'AND', x: 98, y: r.y, n: r.a.length, w: 42, h: r.h } : null, P = G ? L.gatePins(G) : { ins: [[98, r.y + 10]], out: [98, r.y + 10] }, lane = 150 + (c ? Math.abs(i - c) / c : 0) * 52, q = OP ? OP.ins[i] : [230, P.out[1]];
        return html`<g key=${i}>${r.a.map((s, j) => { const [px, py] = P.ins[j], neg = /'$/.test(s); return html`<g key=${j}><text x="4" y=${py + 5} style=${{ fontSize: '14px' }}>${s.replace("'", '')}</text>
            ${neg ? html`<g><${L.Wire} pts=${[[27, py], [44, py]]} /><${L.Wire} pts=${[[66, py], [px, py]]} /><${L.Body} type="NOT" x=${44} y=${py - 6.5} w=${13} h=${13} /></g>` : html`<${L.Wire} pts=${[[27, py], [px, py]]} />`}</g>`; })}
          <${L.Wire} pts=${Math.abs(P.out[1] - q[1]) < 1 ? [P.out, [q[0], P.out[1]]] : [P.out, [lane, P.out[1]], [lane, q[1]], q]} />${G && html`<${L.Body} ...${G} />`}</g>`; })}
      ${OP && html`<g><${L.Wire} pts=${[OP.out, [278, OP.out[1]]]} /><${L.Body} type="OR" x=${214} y=${oy} n=${n} w=${48} h=${oh} /></g>`}
      <text x="282" y=${(OP ? OP.out[1] : R[0].y + 10) + 5}>${y}</text></${L.Svg}>`;
  }
  const axis = a => { const r = a.slice(); r.split = () => a; return r; };
  function Design({ id, d }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [g, setG] = H.K.useSlot(id + ':g', 0);
    const V = d.vars, n = V.length, N = 1 << n, dc = d.dc || [], out = r => dc.includes(r) ? 'X' : d.ones.includes(r) ? '1' : '0', terms = d.groups.map(c => termOf(c, V)), y = d.y || 'Y';
    const half = n > 3 ? 8 : N, cut = n > 3 ? 2 : 1, w = V[0].length > 1 ? 25 : n > 3 ? 21 : 38;
    const blocks = [0, half].slice(0, N / half).map(a => ({ cols: `repeat(${n}, ${w}px) 36px`, head: V.concat(y), rows: Array.from({ length: half }, (_, i) => [...bin(a + i, n)].concat({ a: out(a + i), c: dc.length ? ['0', '1', 'X'] : ['0', '1'] })) }));
    const TABS = ar ? ['الجدول', 'الـ K-map', 'المعادلة', 'الدايرة'] : ['Table', 'K-map', 'Equation', 'Circuit'];
    const GC = ['var(--pen)', 'var(--lok-k, var(--k-logic))', 'var(--warn)', 'var(--ok)', 'var(--hf-hand, #3B6FE0)', 'var(--graphite)'];
    return html`<div className="hf-logicF-pb hf-in">
      <div className="hf-logicF-ask"><b className="pp">${T(d.from[ar ? 1 : 0])}</b><p dir="ltr">${T(d.q)}</p></div>
      <div className="hf-logicF-tabs" role="group" aria-label=${ar ? 'خطوات الحل' : 'Steps'}>${TABS.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${T(ar ? x : (j + 1) + '. ' + x)}</button>`)}</div>
      ${k === 0 ? html`<${Fill} id=${id + ':t'} blocks=${blocks} />`
        : k === 1 ? html`<div style=${{ display: 'grid', gap: '7px' }}><${Lok} h=${220} draw=${L => html`<${L.KMap} side=${axis(V.slice(0, cut))} top=${axis(V.slice(cut))} vars=${V} f=${d.ones} dc=${dc} groups=${d.groups} upto=${g} num=${true} max=${n > 3 ? (terms.length > 4 ? 228 : 262) : 300} />`} />
          <div className="hf-logicF-gl">${d.groups.slice(0, g).map((c, i) => html`<span key=${i}><i style=${{ borderColor: GC[i % 6] }}></i>${c.length > 4 ? c.length + ' cells' : c.join(', ')}: <b>${terms[i]}</b></span>`)}</div>
          <div className="hf-row"><button className="hf-btn solid" disabled=${g >= terms.length} onClick=${() => setG(g + 1)}>${ar ? 'ارسم المجموعة اللي بعدها' : 'Draw the next group'}</button>${g ? html`<button className="hf-btn" onClick=${() => setG(0)}>${ar ? 'امسح' : 'Clear'}</button>` : html`<span className="hf-hand">${ar ? 'جرّب بالقلم الأول' : 'try it in pencil first'}</span>`}</div></div>`
        : k === 2 ? html`<div style=${{ display: 'grid', gap: '9px' }}><${Big}>${y + ' = ' + terms.join(' + ')}</${Big}><${Kn} items=${d.notes[ar ? 1 : 0]} /></div>`
        : html`<div style=${{ display: 'grid', gap: '8px' }}><${Lok} h=${220} draw=${L => sopCircuit(L, terms, y)} /><p className="hf-p small">${T(d.gates[ar ? 1 : 0])}</p></div>`}
    </div>`;
  }

  /* ── waveforms: levels are sampled at the clock edges and Q is computed ── */
  // tr = [[time, level], ...]; at the very instant of a change the new level counts (as the exam drawings are read)
  const at = (tr, x) => tr.reduce((a, [q, v]) => q <= x ? v : a, 0);
  const NEXT = { D: q => (a) => a, T: q => (a) => a ? 1 - q : q, JK: q => (j, k) => j && k ? 1 - q : j ? 1 : k ? 0 : q, SR: q => (s, r) => s && r ? '?' : s ? 1 : r ? 0 : q };
  const run = (type, ins, edges) => { let q = 0; return edges.map(e => (q = NEXT[type](q === '?' ? 0 : q)(...ins.map(i => at(i, e))))); };
  const pulses = (n, up, down) => { const o = [[0, 0]]; for (let i = 0; i < n; i++) o.push([1 + 2 * i, 1], [2 + 2 * i, 0]); return o; };
  // w: { n: length, clk, fall, ins: [[name, tr]], outs: [[label, type, [input names]]] }
  function Wave({ id, w, note }) {
    const ar = useAr(), [v, setV] = H.K.useSlot(id, {}), [ck, setCk] = H.K.useSlot(id + ':c', false);
    const E = w.clk.filter((c, i) => i && c[1] === (w.fall ? 0 : 1)).map(c => c[0]), I = Object.fromEntries(w.ins), A = w.outs.map(o => run(o[1], o[2].map(x => I[x]), E));
    const all = A.flatMap((a, i) => a.map((x, j) => [i + '.' + j, String(x)])), right = all.filter(([k, a]) => v[k] === a).length;
    const cyc = w.outs.some(o => o[1] === 'SR') ? ['0', '1', '?'] : ['0', '1'], tap = k => { setCk(false); setV(Object.assign({}, v, { [k]: cyc[(cyc.indexOf(v[k]) + 1) % cyc.length] })); };
    const draw = ck && !A.some(a => a.includes('?')), N = E.length;
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '8px' }}>
      <${Lok} h=${190} draw=${L => html`<${L.Timing} n=${w.n} w=${304} lab=${38} rh=${w.rh || 32} max=${324} marks=${E} rows=${[{ t: 'CLK', tr: w.clk, edge: w.fall ? 'fall' : 'rise' }].concat(w.ins.map(x => ({ t: x[0], tr: x[1] })), draw ? w.outs.map((o, i) => ({ t: w.outs.length > 1 ? 'Q ' + o[0] : 'Q', tr: [[0, 0]].concat(A[i].map((x, j) => [E[j], x])), c: 'var(--lok-hi)' })) : [])} tl=${E.map((e, i) => [e, String(i + 1)])} />`} />
      <div className="hf-logicF-ft" style=${{ gridTemplateColumns: `52px repeat(${N}, minmax(0,1fr))` }}>
        <span className="h">${ar ? 'edge' : 'edge'}</span>${E.map((e, i) => html`<span key=${i} className="h">${i + 1}</span>`)}
        ${ck ? w.ins.map(x => html`<${React.Fragment} key=${x[0]}><span className="k">${x[0]}</span>${E.map((e, i) => html`<span key=${i}>${at(x[1], e)}</span>`)}</${React.Fragment}>`) : null}
        ${w.outs.map((o, i) => html`<${React.Fragment} key=${i}><span className="k">${o[0]}</span>${E.map((e, j) => { const k = i + '.' + j; return html`<button key=${j} style=${{ minHeight: '30px' }} aria-label=${o[0] + ' after edge ' + (j + 1)} className=${ck && v[k] != null ? (v[k] === String(A[i][j]) ? 'ok' : 'no') : ''} onClick=${() => tap(k)}>${v[k] == null ? '·' : v[k]}</button>`; })}</${React.Fragment}>`)}
      </div>
      <div className="hf-row"><button className="hf-btn solid" disabled=${!Object.keys(v).length} onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { setV(Object.fromEntries(all)); setCk(true); }}>${ar ? 'اعرض الإجابة' : 'Show the answer'}</button>${ck && html`<span className="hf-score"><bdi>${right} / ${all.length}</bdi></span>`}</div>
      ${ck && note ? html`<p className="hf-p small">${T(note)}</p>` : null}</div>`;
  }
  // Final 2024/25 Q3.1 (Sheet 2 Q3): five pulses; A up just after edge 1 and down before edge 3; B round edge 2, and from just before edge 4 to just before edge 5
  const W24 = { n: 11, clk: pulses(5), ins: [['A', [[0, 0], [1.4, 1], [4.4, 0]]], ['B', [[0, 0], [2.6, 1], [3.5, 0], [6.6, 1], [8.6, 0]]]], outs: [['D', 'D', ['A']], ['T', 'T', ['A']], ['JK', 'JK', ['A', 'B']]], rh: 25 };
  // Final 2023/24 second term Q2.2: eight pulses, S and R as measured on the paper
  const SR = [['S', [[0, 0], [1.5, 1], [4.3, 0], [7, 1], [10.3, 0], [13, 1]]], ['R', [[0, 0], [2.7, 1], [3.5, 0], [5, 1], [7.5, 0], [10.4, 1], [12.7, 0]]]];
  const W23r = { n: 17, clk: pulses(8), ins: SR, outs: [['Q', 'SR', ['S', 'R']]] }, W23f = Object.assign({ fall: true }, W23r);
  // our mock: five pulses with new inputs
  const WM = { n: 11, clk: pulses(5), ins: [['A', [[0, 0], [0.5, 1], [4.4, 0], [6.5, 1], [7.6, 0]]], ['B', [[0, 0], [2.4, 1], [7.5, 0]]]], outs: [['D', 'D', ['A']], ['T', 'T', ['A']], ['JK', 'JK', ['A', 'B']]], rh: 25 };

  // Final 2022/23 second term Q3.2: D latch and D flip-flop under the same D, one half period at a time (line 1 of the paper = time 0 here)
  const LF = { clk: Array.from({ length: 11 }, (_, i) => [i, i % 2 ? 0 : 1]), D: [[1, 0], [2.25, 1], [2.5, 0], [2.75, 1], [3.25, 0], [3.5, 1], [6.5, 0], [6.75, 1], [7.25, 0], [7.5, 1], [7.75, 0], [8, 1], [8.25, 0], [10, 1]].map(([x, v]) => [Math.max(0, x - 1), v]) };
  LF.latch = (() => { let q = 0; const o = [[0, 0]]; [...new Set(LF.clk.concat(LF.D).map(x => x[0]))].sort((a, b) => a - b).forEach(x => { if (at(LF.clk, x)) { const d = at(LF.D, x); if (d !== q) o.push([x, q = d]); } }); return o; })();
  LF.flop = (() => { const o = [[0, 0]]; LF.clk.filter(c => c[1]).forEach(([x]) => { const d = at(LF.D, x); if (d !== o[o.length - 1][1]) o.push([x, d]); }); return o; })();
  function LatchFlop({ id }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id, 0), i = k - 1, hi = i >= 0 && at(LF.clk, i), moves = LF.latch.filter(x => x[0] >= i && x[0] < i + 1 && x[0] > 0).length, fq = at(LF.flop, i), fp = i > 0 ? at(LF.flop, i - 0.5) : 0;
    const cap = !k ? tt(ar, 'Both outputs start at 0. Draw them on paper, then check one half period at a time.', 'الخرجين بيبدأوا بصفر. ارسمهم على ورقة، وبعدين راجع نص دورة نص دورة.')
      : hi ? tt(ar, `Lines ${i + 1} to ${i + 2}, clock HIGH: the latch copies D (${moves ? moves + (moves > 1 ? ' changes' : ' change') : 'no change'}). The flip-flop looked only at the rising edge: D = ${at(LF.D, i)}, so Q = ${fq}${fq === fp ? ', as before' : ''}.`, `من خط ${i + 1} لـ ${i + 2} الـ clock عالية: الـ latch بينسخ D (${moves ? 'اتغير ' + moves + ' مرة' : 'مفيش تغيير'}). والـ flip-flop بص عند الطلوع بس: {{D = ${at(LF.D, i)}}} يبقى {{Q = ${fq}}}.`)
        : tt(ar, `Lines ${i + 1} to ${i + 2}, clock LOW: the latch is closed and the flip-flop waits. Both lines stay flat, whatever D does.`, `من خط ${i + 1} لـ ${i + 2} الـ clock واطية: الـ latch مقفول والـ flip-flop مستني. الخطين ثابتين مهما D عملت.`);
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '8px' }}>
      <${Lok} h=${170} draw=${L => html`<${L.Timing} n=${11} w=${304} lab=${42} rh=${38} max=${324} cur=${i} upto=${k} marks=${[0, 2, 4, 6, 8, 10]} rows=${[{ t: 'CLK', tr: LF.clk }, { t: 'D', tr: LF.D }, { t: 'latch', tr: LF.latch, out: true }, { t: 'flop', tr: LF.flop, out: true }]} tl=${[0, 2, 4, 6, 8, 10].map(x => [x, String(x + 1)])} />`} />
      <p className="hf-logicF-cap" key=${k} style=${{ minHeight: '84px' }}>${T(cap)}</p>
      <div className="hf-row"><button className="hf-btn" disabled=${!k} onClick=${() => setK(k - 1)}>${ar ? 'رجوع' : 'Back'}</button><button className="hf-btn solid" disabled=${k === 11} onClick=${() => setK(k + 1)}>${ar ? 'اللي بعده' : 'Next'}</button><button className="hf-btn" onClick=${() => setK(k === 11 ? 0 : 11)}>${k === 11 ? (ar ? 'من الأول' : 'Start again') : (ar ? 'اعرض الكل' : 'Show all')}</button></div></div>`;
  }

  /* ── drawings of the blocks ── */
  const lab = (L, x, y, s, a) => html`<${L.Txt} x=${x} y=${y} a=${a || 'middle'} s=${14}>${s}</${L.Txt}>`;
  const col = (pts, c) => html`<path className="lok-w" style=${{ stroke: c }} d=${'M' + pts.map(p => p.join(' ')).join('L')} />`;
  // a full adder from a 3-to-8 decoder: the outputs that S and Cout need are read off the full-adder table
  const FA = Array.from({ length: 8 }, (_, k) => { const s = [...bin(k, 3)].reduce((a, b) => a + +b, 0); return [s % 2, s > 1 ? 1 : 0]; });
  function decAdder(L) {
    const D = { x: 48, y: 8, w: 66, h: 192, left: ['A', 'B', 'Cin'].map(t => ({ o: t })), right: FA.map((_, i) => ({ t: String(i) })), stub: 14 }, P = L.blockPins(D).right;
    const S = { type: 'OR', x: 220, y: 36, n: 4, w: 46, h: 70 }, C = { type: 'OR', x: 220, y: 118, n: 4, w: 46, h: 70 }, sp = L.gatePins(S), cp = L.gatePins(C);
    const lane = { s: { 1: 150, 2: 150, 4: 172, 7: 190 }, c: { 3: 160, 5: 150, 6: 150, 7: 204 } }, go = (i, q, x, c) => col([P[i], [x, P[i][1]], [x, q[1]], q], c), list = j => FA.map((r, i) => r[j] ? i : -1).filter(i => i >= 0);
    return html`<${L.Svg} w=${304} h=${208} max=${324} label="Full adder with a 3-to-8 decoder and two OR gates">
      ${list(0).map((i, j) => html`<g key=${'s' + i}>${go(i, sp.ins[j], lane.s[i], 'var(--lok-k)')}</g>`)}${list(1).map((i, j) => html`<g key=${'c' + i}>${go(i, cp.ins[j], lane.c[i], 'var(--pen)')}</g>`)}
      <circle cx=${190} cy=${P[7][1]} r="3.6" className="lok-du" /><${L.Block} ...${D} />${lab(L, 73, 27, '3-to-8')}
      <${L.Wire} pts=${[sp.out, [278, sp.out[1]]]} /><${L.Wire} pts=${[cp.out, [278, cp.out[1]]]} /><${L.Body} ...${S} /><${L.Body} ...${C} />${lab(L, 283, sp.out[1] + 5, 'S', 'start')}${lab(L, 279, cp.out[1] - 8, 'Cout')}</${L.Svg}>`;
  }
  // a 4-to-16 decoder from five 2-to-4 decoders; hot = the code on ABCD
  function dec16(L, code) {
    const on = code == null ? -1 : code >> 2, S = { x: 40, y: 58, w: 62, h: 104, title: '2-to-4', left: [{ o: 'A' }, { o: 'B' }], right: [0, 1, 2, 3].map(i => ({ v: code == null ? undefined : +(i === on), o: '' })), stub: 10 }, P = L.blockPins(S).right, X = [116, 128, 140, 122];
    return html`<${L.Svg} w=${304} h=${222} max=${324} label="4-to-16 decoder from five 2-to-4 decoders">
      ${[0, 1, 2, 3].map(i => { const y = 4 + i * 55, v = code == null ? undefined : +(i === on), low = code == null ? -1 : code & 3; return html`<g key=${i}><${L.Wire} pts=${[P[i], [X[i], P[i][1]], [X[i], y + 12], [172, y + 12]]} v=${v} /><${L.Wire} pts=${[[158, y + 34], [172, y + 34]]} />${lab(L, 155, y + 39, 'CD', 'end')}
          <rect x="172" y=${y} width="62" height="46" rx="5" className=${'lok-bx' + (i === on ? ' lok-hot' : '')} />${lab(L, 183, y + 17, 'E')}${lab(L, 210, y + 28, 'dec ' + i)}<${L.Wire} pts=${[[234, y + 23], [246, y + 23]]} />${lab(L, 249, y + 28, i === on ? 'D' + (i * 4 + low) + ' = 1' : 'D' + i * 4 + '–' + (i * 4 + 3), 'start')}</g>`; })}
      <${L.Block} ...${S} />${lab(L, 71, 180, 'E = 1')}</${L.Svg}>`;
  }
  // AND gates side by side, one output each (2-to-4 decoder)
  function rowsOf(L, list) {
    return html`<${L.Svg} w=${270} h=${list.length * 42} max=${290} label="AND gates of the decoder">${list.map(([q, o], i) => { const G = { type: 'AND', x: 98, y: 4 + i * 42, n: 2, w: 42, h: 32 }, P = L.gatePins(G); return html`<g key=${i}>${lits(q).map((s, j) => { const py = P.ins[j][1], neg = /'$/.test(s); return html`<g key=${j}><text x="4" y=${py + 5} style=${{ fontSize: '14px' }}>${s.replace("'", '')}</text>${neg ? html`<g><${L.Wire} pts=${[[27, py], [44, py]]} /><${L.Wire} pts=${[[66, py], [98, py]]} /><${L.Body} type="NOT" x=${44} y=${py - 6.5} w=${13} h=${13} /></g>` : html`<${L.Wire} pts=${[[27, py], [98, py]]} />`}</g>`; })}
      <${L.Body} ...${G} /><${L.Wire} pts=${[P.out, [160, P.out[1]]]} />${lab(L, 166, P.out[1] + 5, o + ' = ' + q, 'start')}</g>`; })}</${L.Svg}>`;
  }
  // a 4:1 MUX with a function of C and D on every data input
  const mux4 = (ins, o) => L => html`<${L.Svg} w=${280} h=${176} max=${264} label="4:1 multiplexer"><${L.Block} x=${112} y=${6} w=${86} h=${132} title="MUX" left=${ins.map((x, i) => ({ t: 'D' + i, o: x }))} right=${[{ o: o || 'F' }]} bottom=${[{ o: 'S1=A' }, { o: 'S0=B' }]} /></${L.Svg}>`;
  // one flip-flop built from another: a D input on the first pin, and the second pin joined through an inverter or directly
  const ffrom = (p, q, inv, name) => L => { const B = { x: 142, y: 8, w: 84, h: 108, left: [{ t: p }, { t: 'clk', clk: true, o: '' }, { t: q }], right: [{ t: 'Q', o: 'Q' }, null, { t: 'Q\'', o: 'Q\'' }] }, P = L.blockPins(B).left, x = 52;
    return html`<${L.Svg} w=${270} h=${124} max=${290} label=${name + ' flip-flop from a ' + p + q + ' flip-flop'}><${L.Block} ...${B} />${lab(L, 12, P[0][1] + 5, name)}<${L.Wire} pts=${[[24, P[0][1]], P[0]]} />
      <${L.Wire} pts=${[[x, P[0][1]], [x, P[2][1]], [inv ? 78 : P[2][0], P[2][1]]]} dots=${[[x, P[0][1]]]} />${inv && html`<g><${L.Wire} pts=${[[104, P[2][1]], P[2]]} /><${L.Body} type="NOT" x=${78} y=${P[2][1] - 9} w=${18} h=${18} /></g>`}${lab(L, 118, P[1][1] + 5, 'CLK', 'end')}</${L.Svg}>`; };

  // set the bits yourself: { q: [en, ar], a: right pattern, why: [en, ar] }
  function Bits({ id, items }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [st, setSt] = H.K.useSlot(id, {}), it = items[k], n = it.a.length, cur = st[k] || { b: '0'.repeat(n), c: 0 }, ok = cur.b === it.a;
    const put = o => setSt(Object.assign({}, st, { [k]: Object.assign({}, cur, o) }));
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '9px' }}><div className="hf-logicF-tabs" role="group" aria-label="Questions">${items.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${st[j] && st[j].c && st[j].b === x.a ? 'dn' : ''} onClick=${() => setK(j)}>${j + 1}</button>`)}</div>
      <p className="hf-p small" style=${{ minHeight: '42px' }}>${T(it.q[ar ? 1 : 0])}</p>
      <div className="hf-logicF-ft" style=${{ gridTemplateColumns: `repeat(${n > 9 ? n / 2 : n}, minmax(0,1fr))` }}>${[...cur.b].map((x, j) => html`<button key=${j} style=${{ minHeight: '40px', fontSize: '18px' }} aria-label=${'Bit ' + (j + 1) + ': ' + x} onClick=${() => put({ b: cur.b.slice(0, j) + (1 - x) + cur.b.slice(j + 1), c: 0 })}>${x}</button>`)}</div>
      <div className="hf-row"><button className="hf-btn solid" onClick=${() => put({ c: 1 })}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => put({ b: it.a, c: 1 })}>${ar ? 'ورّيني' : 'Show me'}</button><button className="hf-btn" onClick=${() => setK((k + 1) % items.length)}>${ar ? 'اللي بعده' : 'Next'}</button></div>
      <p className="hf-logicF-cap">${T(cur.c ? ok ? (ar ? 'صح! ' : 'Right! ') + it.why[ar ? 1 : 0] : ar ? 'لسه. جرّب تاني، أو دوس ورّيني.' : 'Not yet. Try again, or tap Show me.' : ar ? 'دوس على كل bit عشان تغيّره.' : 'Tap a bit to change it.')}</p></div>`;
  }

  /* ── the designs of the finals (the lists of 1s come from the sentence itself) ── */
  const cnt = k => [...bin(k, 4)].filter(x => x === '1').length, R16 = Array.from({ length: 16 }, (_, k) => k), ABCD = ['A', 'B', 'C', 'D'];
  const DES = {
    maj3: { vars: ['A', 'B', 'C'], ones: R16.slice(0, 8).filter(k => cnt(k) > 1), groups: [[3, 7], [5, 7], [6, 7]] },
    maj4: { vars: ABCD, ones: R16.filter(k => cnt(k) > 2), groups: [[7, 15], [11, 15], [13, 15], [14, 15]] },
    half: { vars: ABCD, ones: R16.filter(k => cnt(k) > 1), groups: [[12, 13, 14, 15], [3, 7, 11, 15], [9, 11, 13, 15], [10, 11, 14, 15], [5, 7, 13, 15], [6, 7, 14, 15]] },
    prime: { vars: ABCD, ones: R16.filter(k => k > 1 && R16.every(d => d < 2 || d >= k || k % d)), groups: [[2, 3], [3, 11], [5, 13], [5, 7]] },
    less3: { vars: ['A', 'B', 'C'], ones: R16.slice(0, 8).filter(k => k < 3), groups: [[0, 1], [0, 2]], y: 'F' },
    ge: { vars: ['X1', 'X0', 'Y1', 'Y0'], ones: R16.filter(k => (k >> 2) >= (k & 3)), groups: [[0, 4, 8, 12], [12, 13, 14, 15], [8, 9, 12, 13], [4, 5, 12, 13], [8, 10, 12, 14]], y: 'F' },
    segG: { vars: ['a', 'b', 'c', 'd'], ones: [2, 3, 4, 5, 6, 8, 9], dc: [10, 11, 12, 13, 14, 15], groups: [[8, 9, 10, 11, 12, 13, 14, 15], [4, 5, 12, 13], [2, 3, 10, 11], [2, 6, 10, 14]], y: 'G' },
    mock: { vars: ABCD, ones: R16.filter(k => k < 3 || k > 12), groups: [[0, 1], [0, 2], [13, 15], [14, 15]] }
  };

  // the ten choice questions of our own mock: [question, [reasons in Arabic]] in the same shape as the course's questions
  const mk = (q, a, o) => [{ q, a, o: o.map(x => [x[0], x[1]]) }, o.map(x => fm(x[2]))];
  const MOCK = [
    mk('The period of a waveform is eight times the pulse width. The duty cycle is', 1, [['8%', 'Divide 1 by 8; the 8 itself is not the answer.', 'لازم تقسم 1 على 8، مش تاخد الـ 8 نفسها.'], ['12.5%', 'Correct. tw / T = 1/8 = 12.5%.', 'صح. الـ {{tw / T = 1/8 = 12.5%}}.'], ['25%', 'That is T = 4 tw.', 'دي لما {{T = 4 tw}}.'], ['80%', '80% means HIGH most of the time.', 'دي معناها إنها HIGH معظم الوقت.']]),
    mk('Eight bits are sent serially with a 200 kHz clock. The total time is', 2, [['5 µs', 'That is one bit time, so the parallel time.', 'ده وقت bit واحدة، يعني الـ parallel.'], ['4 µs', 'The bit time is 5 µs, not 0.5 µs.', 'الـ bit time هي {{5 µs}} مش {{0.5 µs}}.'], ['40 µs', 'Correct. 8 × 5 µs.', 'صح. {{⁦8 × 5⁩ µs}}.'], ['40 ms', 'The number is right, the unit is not.', 'الرقم صح بس الوحدة غلط.']]),
    mk('The BCD code of 604 is', 0, [['0110 0000 0100', 'Correct. 6, 0 and 4, each in four bits.', 'صح. الـ 6 والـ 0 والـ 4 كل واحدة في 4 bits.'], ['0110 0100', 'The zero digit needs its own four bits.', 'خانة الصفر لازم تاخد 4 bits لوحدها.'], ['1001011100', 'That is 604 in plain binary.', 'ده الـ binary العادي لـ 604.'], ['0110 0000 1000', 'The last group is 8, not 4.', 'آخر مجموعة دي 8 مش 4.']]),
    mk('The 2’s complement of 10110100 is', 3, [['01001011', 'That is the 1’s complement; add 1.', 'ده الـ {{1’s complement}}، ناقص تزود 1.'], ['11001100', 'The first bit must be inverted too.', 'أول bit لازم تتقلب هي كمان.'], ['01001010', '1 was subtracted, not added.', 'هنا طرحنا 1 بدل ما نزوده.'], ['01001100', 'Correct. 01001011 + 1.', 'صح. {{⁦01001011 + 1⁩}}.']]),
    mk('A + A\'B simplifies to', 1, [['A', 'That is A + AB, without the bar.', 'دي {{A + AB}} من غير شرطة.'], ['A + B', 'Correct. Rule 11.', 'صح. قاعدة 11.'], ['A\'B', 'Then A = 1 would give 0.', 'كده لو A بـ 1 الناتج يبقى صفر.'], ['1', 'A = 0 and B = 0 give 0.', 'لما A و B بصفر الناتج صفر.']]),
    mk('The sum term A\' + B + C\' + D equals 0 when A, B, C, D are', 2, [['0, 1, 0, 1', 'Every literal is 1 here.', 'هنا كل literal بـ 1.'], ['1, 1, 1, 1', 'B = 1 makes the sum 1.', 'الـ {{B = 1}} بتخلي المجموع 1.'], ['1, 0, 1, 0', 'Correct. With a bar 1, without a bar 0.', 'صح. اللي بشرطة 1 واللي من غير شرطة 0.'], ['0, 0, 0, 0', 'A\' = 1 makes the sum 1.', 'الـ {{A\' = 1}} بتخلي المجموع 1.']]),
    mk('A 5-bit parallel adder can add', 0, [['Two 5-bit numbers', 'Correct. One full-adder for each bit position.', 'صح. full-adder لكل خانة.'], ['Five 2-bit numbers', 'It always adds two numbers.', 'هو دايمًا بيجمع رقمين.'], ['5 bits in sequence', 'All bits enter together: parallel.', 'كل الـ bits داخلة مع بعض.'], ['One 5-bit number', 'An adder needs two numbers.', 'الجمع محتاج رقمين.']]),
    mk('Which one is NOT a combinational circuit?', 3, [['Decoder', 'Gates only, no memory.', 'بوابات بس من غير memory.'], ['Comparator', 'XNOR and AND gates only.', 'XNOR و AND بس.'], ['Multiplexer', 'Its output comes from the present inputs.', 'خرجه من المدخلات الحالية.'], ['Register', 'Correct. It is made of flip-flops.', 'صح. متكون من flip-flops.']]),
    mk('At the active edge an S-R flip-flop has S = 1 and R = 0. Then Q', 1, [['becomes 0', 'That is reset: S = 0, R = 1.', 'ده الـ reset: {{S = 0, R = 1}}.'], ['becomes 1', 'Correct. S sets it.', 'صح. الـ S بتعمل set.'], ['does not change', 'That needs S = R = 0.', 'دي محتاجة {{S = R = 0}}.'], ['is invalid', 'That is S = R = 1.', 'دي {{S = R = 1}}.']]),
    mk('One input line is sent to one of many outputs by a', 2, [['Multiplexer', 'It does the reverse: many inputs, one output.', 'ده العكس: من كتير لواحد.'], ['Encoder', 'It turns an active line into a code.', 'ده بيحول خط active لـ code.'], ['Demultiplexer', 'Correct. It is the data distributor.', 'صح. هو الـ data distributor.'], ['Comparator', 'It compares two numbers.', 'ده بيقارن رقمين.']])
  ];

  H.chapters.logic.final = {
    title: 'One Table, Every Circuit', kicker: 'Final revision', run: 'final revision',
    ar: { title: 'جدول واحد يعمل كل الدواير', kicker: 'المراجعة النهائية', run: 'المراجعة النهائية' },
    pages(K, kit) {
      const { P, Def, Box, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, Reveal, Grow, Gap, Go } = K;
      // headings and hand notes may hold a {{piece}} that keeps its own order
      const rich = C => ({ children, ...o }) => html`<${C} ...${o}>${typeof children === 'string' ? T(children) : children}</${C}>`, H1 = rich(K.H1), H2 = rich(K.H2), Hand = rich(K.Hand);
      const A = kit.lang === 'ar', t = (en, ar) => fm(A ? ar : en), X = (en, ar) => T(A ? ar : en);
      // the doctors' questions of any lecture, found by a unique piece of their text
      const AQ = n => ((window.AR && window.AR.logic && window.AR.logic.lectures && window.AR.logic.lectures[n]) || {}).quiz || [];
      const get = (n, re) => { const l = kit.course.lectures.find(l => l.n === n), i = l.quiz.findIndex(x => /Exam/.test(x.src || '') && re.test(strip(x.q))), q = l.quiz[i], a = AQ(n)[i]; return q ? [Object.assign({}, q, { o: q.o.map(o => [o[0], noref(o[1])]) }), a && a.map(noref)] : null; };
      const wide = q => { const m = Math.max(...q.o.map(o => strip(o[0]).length)); return m <= 6 ? 4 : m <= 19 ? 2 : 1; };
      const list = res => res.map(([n, re]) => get(n, re)).filter(Boolean);
      const rq = (id, ...res) => { const qs = list(res); return html`<${Rapid} id=${id} qs=${qs} cols=${qs.map(g => wide(g[0]))} />`; };
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const p = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const watch = (en, ar) => html`<${Box} kind="watch">${S(en, ar)}</${Box}>`;
      const exam = (el, title) => html`<${Box} kind="exam" title=${title}>${el}</${Box}>`;
      const ex = (h, lines, k) => html`<${Ex} t=${h} k=${k}>${lines}</${Ex}>`;
      const kn = (en, ar) => html`<${Kn} items=${A ? ar : en} />`;
      const sec = n => t('L' + n + ' · ' + LEC[n - 1].en, 'محاضرة ' + n + ' · ' + LEC[n - 1].ar);
      const know = n => html`<${H2}>${t('L' + n + ': you must know', 'محاضرة ' + n + ': لازم تعرف')}</${H2}>`;
      // a tab of the problems: st = one step (words, then lines or drawings), Fq = an exam problem, V = a variant of ours, R = the recipe
      const st = (en, ar, ...f) => [A ? ar : en].concat(f);
      const Fq = (n, y, w, q, s) => ({ n, from: t((/^(Mid|Sheet)/.test(y) ? '' : 'Final ') + y + ' · ' + w, (/^Mid/.test(y) ? 'ميدتيرم ' : /^Sheet/.test(y) ? 'سؤال الشيت ' : 'فاينل ') + '{{' + y.replace('Midterm ', '') + ' · ' + w + '}}'), q, s });
      const V = (q, s, n) => ({ n: n || t('ours', 'من عندنا'), from: t('Our variant, new numbers', 'تدريب من عندنا بأرقام جديدة'), q, s });
      const R = (en, ar) => ({ n: t('Recipe', 'الوصفة'), r: A ? ar : en });
      const des = (id, k, y, w, q, n1, n2, g1, g2) => html`<${Design} id=${id} d=${Object.assign({}, DES[k], { q, from: y ? ['Final ' + y + ' · ' + w, 'فاينل {{' + y + ' · ' + w + '}}'] : ['Our mock · ' + w, 'الفاينل التجريبي بتاعنا، {{' + w + '}}'], notes: [n1, n2], gates: [g1, g2] })} />`;
      // the sentences that came most often; the count is read from the questions' own sources
      const TOP = [[8, /^An edge-triggered D-flip-flop changes/, 'An edge-triggered D flip-flop changes state whenever D changes'], [3, /^An intrusion detection.*OR gate/, 'An intrusion detection and alarm system uses an OR gate'], [1, /period is four times/, 'Period = four times the pulse width. Duty cycle?'],
        [1, /^A periodic wave/, 'A periodic wave repeats itself at a fixed interval'], [1, /^In positive logic/, 'In positive logic, a LOW level represents 1'], [4, /^“The complement of a product/, 'The complement of a product is the sum of the complements'],
        [7, /^Data distributors/, 'Data distributors are the same as']];
      const short = { 'Rising edge of the clock pulse': 'Rising edge', Demultiplexers: 'Demulti-plexers' };
      return [
        /* ── how to use, opener, map ── */
        page(html`
          <${H2}>${t('How to use this book', 'إزاي تستخدم الكتاب ده')}</${H2}>
          <div className="hf-logicF-steps hf-in">
            <p><b>1</b><span>${X('<b>Rate yourself</b> below, one tap per lecture.', '<b>قيّم نفسك</b> تحت، دوسة لكل محاضرة.')}</span></p>
            <p><b>2</b><span>${X('<b>The papers</b>: marks, hot list, sentences that repeat.', '<b>الامتحانات</b>: الدرجات والـ hot list والجمل اللي بتتكرر.')}</span></p>
            <p><b>3</b><span>${X('<b>Lectures</b>, the shaky ones first.', '<b>المحاضرات</b>، والمهزوز الأول.')}</span></p>
            <p><b>4</b><span>${X('<b>The problems</b>, with a pencil. Then our mock final.', '<b>المسائل</b> بالقلم، وبعدها الفاينل التجريبي بتاعنا.')}</span></p>
          </div>
          <${Ready} />
          <${ReadySum} />`, t('How to use this book', 'إزاي تستخدم الكتاب')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">★</span><span className="t">${A ? html`المراجعة النهائية<br/>Logic Design` : html`Final revision<br/>Logic Design`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('One Table, Every Circuit', 'جدول واحد يعمل كل الدواير')}</${H1}></div>
          <${Talk} who="dev">${X('Gates, maps, adders, decoders, flip-flops... every question looks different.', 'الـ gates والخرايط و adders و decoders و flip-flops... كل سؤال شكله مختلف.')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('I read all eight finals. The big question is <b>always</b> the same: words, truth table, K-map, circuit. And the True/False sentences come back <b>word for word</b>.', 'أنا قريت التمن فاينالات. السؤال الكبير <b>دايمًا</b> نفسه: كلام، وجدول، و K-map، ودايرة. وجمل الصح والغلط بترجع <b>بالنص</b>.')}</${Talk}>
          <${Talk} who="table">${X('Fill me correctly and the rest is only drawing.', 'املاني صح، والباقي كله رسم.')}</${Talk}>`, t('Opener', 'البداية')),

        page(html`
          <${H2}>${t('The big picture: nine stops', 'الصورة الكبيرة: تسع محطات')}</${H2}>
          <div className="hf-logicF-legend hf-in">${[1, 2, 3, 4].map(g => html`<span key=${g}><i className=${'hf-logicF-g' + g}></i>${T(GRP[g][A ? 1 : 0])}</span>`)}</div>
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
          ${p('Eight finals: five of <b>60 marks</b>, three of 50. Always 2 hours and three questions. T1, T2 = term, T1b = the second-level paper of 23/24 T1, S = summer, Eng = English program.', 'معانا تمن فاينالات: خمسة من <b>60 درجة</b> وتلاتة من 50. دايمًا ساعتين وتلات أسئلة. {{T1}} و {{T2}} هو الترم، و {{T1b}} ورقة second level في {{23/24 T1}}، و S الصيفي، و Eng البرنامج الإنجليزي.')}
          <${Paper} />`, t('Anatomy of the final', 'تشريح الفاينل')),

        page(html`
          <${H2}>${t('Marks of the written part', 'درجات المقالي')}</${H2}>
          <${Types} />
          ${p('<b>24 T2</b> = second term 2024/25. A dot shares one 10-mark question; the paper does not print the split.', 'العمود {{24 T2}} يعني ترم تاني 2024/25. والنقطة يعني جزء من سؤال بـ 10 درجات، والورقة مش كاتبة التقسيم.')}
          <${Hand} red=${true}>${t('the design came in all eight: 10 to 15 marks', 'التصميم جه في التمانية: من 10 لـ 15 درجة')}</${Hand}>`),

        page(html`
          <${H2}>${t('The hot list', 'الـ hot list')}</${H2}>
          ${p('165 True/False and choice questions, counted. <b>Blue</b>: the four newest finals. <b>Orange</b>: the four older.', 'عدّينا 165 سؤال صح وغلط واختياري. <b>الأزرق</b> أحدث أربع فاينالات، <b>والبرتقالي</b> الأربعة الأقدم.')}
          <${Hot} />`),

        page(html`
          <${H2}>${t('Sentences that come back', 'جمل بترجع بالنص')}</${H2}>
          <${TB} head=${true} cols="1fr 72px 30px" rows=${[['Sentence', 'Answer', '×']].concat(TOP.map(([n, re, s]) => { const g = get(n, re); return g ? [s, short[strip(g[0].o[g[0].a][0])] || strip(g[0].o[g[0].a][0]), String(exams(g[0].src).length)] : ['', '', '']; }))} />
          <${Hand}>${t('× = in how many finals', '× يعني جت في كام فاينل')}</${Hand}>`),

        page(html`
          <${H2}>${t('Where the solved copies are wrong', 'الحلول المطبوعة غلطت فين')}</${H2}>
          ${kn([
            '<b>"An edge-triggered D flip-flop changes state whenever D changes."</b> Two printed solutions say True. The lecture and the book say only at the clock edge: <b>False</b>.',
            '<b>23/24 T1b, Q2.1</b> asks four inputs, half or more. The printed solution draws the <b>three</b>-input voting machine. The right one has six terms.',
            '<b>23/24 T1b, Q3.2</b>: the printed f = 1/(25 µs) uses the pulse width. The period is 150 µs, so f = <b>6.67 kHz</b>.',
            '<b>24/25, choices 7 and 8</b> print the same right answer more than once. Any of the identical choices is right.'
          ], [
            '<b>جملة إن الـ edge-triggered D flip-flop بيتغير كل ما D تتغير:</b> في حلين مطبوعين مكتوب صح. المحاضرة والكتاب بيقولوا عند الـ edge بس، يبقى <b>غلط</b>.',
            '<b>فاينل {{23/24 T1b}} سؤال 2.1</b> طالب أربع مدخلات، نص أو أكتر. والحل المطبوع راسم voting machine <b>بتلاتة</b>. الصح ست حدود.',
            '<b>فاينل {{23/24 T1b}} سؤال 3.2</b>: الحل المطبوع قسم على الـ pulse width. الـ period هي {{150 µs}}، يبقى التردد <b>{{6.67 kHz}}</b>.',
            '<b>فاينل {{24/25}} اختياري 7 و 8</b>: نفس الإجابة الصح مطبوعة أكتر من مرة، وأي واحدة منهم صح.'
          ])}
          <${Hand}>${t('there is no official key for any final', 'مفيش مفتاح رسمي لأي فاينل')}</${Hand}>`),

        /* ── formula sheets ── */
        page(html`
          <${H1}>${t('Sheet 1: waves and numbers', 'ورقة 1: الموجات والأرقام')}</${H1}>
          <${TB} cols="1fr 1.25fr" rows=${[[t('Frequency', 'التردد'), 'f = 1/T, T = 1/f'], ['Duty cycle', '(tw / T) × 100%'], [t('Serial time', 'وقت الـ serial'), t('bits × bit time', 'عدد الـ bits في الـ bit time')], [t('Parallel time', 'وقت الـ parallel'), t('one bit time', 'وقت bit واحدة')], [t('Audio file, bits', 'ملف الصوت بالـ bits'), 'rate × seconds × resolution'], [t('Largest number', 'أكبر رقم'), '2<sup>n</sup> − 1'], ['2’s complement', t('invert, then add 1', 'اقلب وزود 1')], ['BCD', t('4 bits a digit; add 0110 if a sum is over 9 ‡', '4 bits للخانة، وزود {{0110}} لو المجموع فوق 9 ‡')], ['Octal, hex', t('groups of 3 bits, 4 bits', 'مجموعات من 3، ومن 4')]]} />
          ${watch('Kilobytes: the lecture divides by <b>1024</b>. One printed midterm solution divides by 1000. Write the division you use.', 'الـ Kilobyte: المحاضرة بتقسم على <b>1024</b>، وفي حل ميدتيرم مطبوع قسموا على 1000. اكتب إنت قسمت على إيه.')}`, t('Formula sheets', 'أوراق القوانين')),

        page(html`
          <${H2}>${t('Sheet 2: the rules of the algebra', 'ورقة 2: قواعد الجبر')}</${H2}>
          <${TB} cols="1fr 1fr" rows=${[['1. A + 0 = A', '7. A . A = A'], ['2. A + 1 = 1', '8. A . A\' = 0'], ['3. A . 0 = 0', '9. (A\')\' = A'], ['4. A . 1 = A', '10. A + AB = A'], ['5. A + A = A', '11. A + A\'B = A + B'], ['6. A + A\' = 1', '12. (A+B)(A+C) = A + BC']]} />
          ${ex(t('DeMorgan', 'نظريات DeMorgan'), ['(XY)\' = X\' + Y\'', '(X + Y)\' = X\'Y\''], true)}
          ${p('<b>Commutative</b>: A + B = B + A. <b>Associative</b>: (A + B) + C = A + (B + C). <b>Distributive</b>: A(B + C) = AB + AC.', 'الـ <b>commutative</b> ترتيب، والـ <b>associative</b> نقل أقواس، والـ <b>distributive</b> توزيع: {{A(B + C) = AB + AC}}.')}
          ${watch('"A . 1 = 1" is the choice that is <b>not</b> a valid rule. It came twice.', 'الاختيار {{A . 1 = 1}} هو القاعدة <b>الغلط</b>، وجه مرتين.')}`),

        page(html`
          <${H2}>${t('Sheet 3: the blocks', 'ورقة 3: الـ blocks')}</${H2}>
          <${TB} cols=".85fr 1.6fr" rows=${[['Half-adder', 'S = A ⊕ B, C = AB'], ['Full-adder', 'S = A ⊕ B ⊕ Cin<br/>Cout = AB + ACin + BCin'], [t('Subtract', 'الطرح'), t('invert B, initial carry 1', 'اقلب B، والـ initial carry بـ 1')], [t('Equal?', 'متساويين؟'), t('XNOR for each pair, then AND', 'اعمل XNOR لكل زوج وبعدها AND')], ['MUX 2:1', 'Y = D0S\' + D1S'], ['MUX 4:1', 'Y = D0S1\'S0\' + D1S1\'S0<br/>+ D2S1S0\' + D3S1S0'], ['Decoder 2-to-4', 'A\'B\', A\'B, AB\', AB']]} />
          <${TB} head=${true} cols="1fr 1fr 1fr 1fr 1fr" rows=${[['inputs', '00', '01', '10', '11'], ['SR', t('hold', 'ثابت'), 'reset', 'set', 'invalid'], ['JK', t('hold', 'ثابت'), 'reset', 'set', 'toggle']]} />
          <${Hand}>${t('D: Q = D at the edge. T ‡: 1 toggles.', 'الـ D: الـ Q تاخد D عند الـ edge. والـ T ‡: الواحد يقلب.')}</${Hand}>`),

        /* ── the course, lecture by lecture ── */
        page(html`
          ${know(1)}
          ${kn(['<b>Analog</b>: continuous values. <b>Digital</b>: a sequence of discrete values.', '<b>Sampling</b>: finding the amplitude at set time intervals. <b>Sampling rate</b>: samples per second. Quality depends on rate <b>and</b> resolution.', '<b>Positive logic</b>: HIGH = 1. Negative logic: LOW = 1.', '<b>Positive-going pulse</b>: LOW, HIGH, LOW.', '<b>Periodic</b>: repeats at a fixed interval T. 50 Hz repeats every <b>20 ms</b>.', 'T = 4 tw is <b>25%</b>; T = 5 tw is <b>20%</b>.', '<b>Serial</b>: one line, long distances. <b>Parallel</b>: one line per bit, fast, short distances.'],
            ['الـ <b>analog</b> قيمه متصلة، والـ <b>digital</b> قيم منفصلة ورا بعض.', 'الـ <b>sampling</b> قياس الـ amplitude كل فترة ثابتة، والـ <b>sampling rate</b> عدد العينات في الثانية. والجودة على الـ rate <b>والـ</b> resolution.', 'الـ <b>positive logic</b>: العالي 1. والـ negative: الواطي 1.', 'الـ <b>positive-going pulse</b> بتطلع من LOW وترجع له.', 'الـ <b>periodic</b> بتتكرر كل T ثابتة، و {{50 Hz}} يعني كل <b>{{20 ms}}</b>.', 'لو T أربع أضعاف العرض يبقى <b>{{25%}}</b>، وخمس أضعاف <b>{{20%}}</b>.', 'الـ <b>serial</b> خط واحد وللبعيد، والـ <b>parallel</b> خط لكل bit وأسرع وللقريب.'])}
          ${watch('100 kHz, 8 bits: <b>80 µs</b> serial, <b>10 µs</b> parallel. Both numbers are always in the choices.', 'مع {{100 kHz}} و 8 bits: الـ serial <b>{{80 µs}}</b> والـ parallel <b>{{10 µs}}</b>، والاتنين دايمًا في الاختيارات.')}`, sec(1)),
        page(html`
          <${H2}>${t('L1: chips and instruments', 'محاضرة 1: الـ chips والأجهزة')}</${H2}>
          ${p('Who does what? Six names from the book, five of them in the papers.', 'مين بيعمل إيه؟ ست أسماء من الكتاب، خمسة منهم جم في الامتحانات.')}
          <${Match} id="m-l1" left=${['FPGA', 'PLD', 'Logic analyzer', 'Signal generator', 'Power supply', 'Oscilloscope']}
            right=${A ? ['بيولد إشارات digital', 'بيحول ac لـ dc', 'اسمه field-programmable gate array', 'بيقيس كذا إشارة digital مع بعض', 'بتتبرمج لوظائف logic محددة', 'بيرسم الجهد مع الزمن'] : ['generates digital signals', 'converts ac into dc', 'field-programmable gate array', 'measures multiple digital signals', 'is programmed for specified logic functions', 'draws voltage against time']}
            answer=${[2, 4, 3, 0, 1, 5]} />
          <${Hand} red=${true}>${t('"dc into ac" was the trap of 2022/23', 'جملة إنه بيحول dc لـ ac كانت فخ {{2022/23}}')}</${Hand}>`),
        page(html`${exam(rq('r-l1', [1, /in the serial transmission/], [1, /in the parallel transmission/], [1, /^A pulse in a certain waveform/], [1, /^Parallel transmission is used over/]))}`),

        page(html`
          ${know(2)}
          ${kn(['<b>To decimal</b>: digit × weight. <b>From decimal</b>: divide for the whole part, multiply for the fraction.', 'Hexadecimal has <b>six</b> letters, A to F.', 'The <b>sign bit is the leftmost</b>: 1 = negative.', '<b>1’s complement</b>: invert. <b>2’s complement</b>: invert, + 1.', 'Shortcut ‡: from the right, copy up to the first 1, invert the rest.', '<b>BCD</b>: each decimal digit alone, 4 bits. 1010 to 1111 are not used.', '<b>Parity</b>: detects a <b>1 bit error</b>; two errors pass.', '<b>CRC</b> only detects. <b>Hamming</b> detects and corrects one bit ‡.'],
            ['<b>لعشري</b>: كل رقم في وزنه. <b>ومن عشري</b>: قسمة للصحيح وضرب للكسر.', 'الـ hexadecimal فيه <b>6</b> حروف من A لـ F.', 'الـ <b>sign bit على الشمال</b>، والـ 1 يعني سالب.', 'الـ <b>{{1’s complement}}</b> اقلب، والـ <b>{{2’s complement}}</b> اقلب وزود 1.', 'طريقة سريعة ‡: من اليمين انسخ لحد أول 1، واقلب الباقي.', 'الـ <b>BCD</b>: كل خانة لوحدها في 4 bits، والأكواد من {{1010}} لـ {{1111}} مش مستخدمة.', 'الـ <b>parity</b> بيكتشف <b>خطأ في bit واحد</b>، ولو اتنين بيعدّوا.', 'الـ <b>CRC</b> بيكتشف بس، والـ <b>Hamming</b> بيكتشف ويصلح bit واحد ‡.'])}
          ${watch('Read a negative result: take its 2’s complement again. 11101011 is −21, not 235.', 'الناتج السالب تقراه بإنك تعمل {{2’s complement}} تاني: {{11101011}} هي {{−21}} مش 235.')}`, sec(2)),
        page(html`${exam(rq('r-l2', [2, /^The code that has an even-parity/], [2, /^The BCD equivalent of decimal number 795/], [2, /^The hexadecimal number system has/], [2, /^The right most bit/]))}`),

        page(html`<${Fig} name="lo-gates" head=${t('L3: say the output before you flip', 'محاضرة 3: قول الخرج قبل ما تقلب')} />`, sec(3)),
        page(html`
          ${know(3)}
          <${TB} head=${true} cols=".8fr 1.9fr" rows=${[['Gate', t('In one line', 'في سطر')], ['AND', t('1 only when <b>all</b> are 1', 'بـ 1 بس لو <b>كله</b> 1')], ['NAND', t('0 only when all are 1', 'بـ 0 بس لو كله 1')], ['OR', t('0 only when <b>all</b> are 0', 'بـ 0 بس لو <b>كله</b> 0')], ['NOR', t('1 only when all are 0', 'بـ 1 بس لو كله 0')], ['XOR', t('1 when the inputs <b>differ</b>', 'بـ 1 لما المدخلين <b>يختلفوا</b>')], ['XNOR', t('1 when they are the same', 'بـ 1 لما يبقوا زي بعض')]]} />
          ${kn(['<b>Seat belt alarm: AND</b>. All three conditions together.', '<b>Intrusion alarm: OR</b>. Any window or door.', '<b>Two identical circuits: XOR</b> goes HIGH on a failure.'], ['<b>إنذار الحزام: AND</b>، التلات شروط مع بعض.', '<b>إنذار السرقة: OR</b>، أي شباك أو باب.', '<b>دايرتين متطابقتين: XOR</b> وبيطلع HIGH لو فيه عطل.'])}
          ${watch('The papers swap the gate name: seat belt with OR, seat belt with XOR, intrusion with AND, failure with XNOR. All <b>False</b>.', 'الامتحانات بتبدّل اسم الـ gate: الحزام مع OR أو XOR، والسرقة مع AND، والعطل مع XNOR. وكلهم <b>غلط</b>.')}`),
        page(html`${exam(rq('r-l3', [3, /^Which gate gives a HIGH/], [3, /^The output of an OR gate is LOW/], [3, /^The output of an exclusive-OR/]))}`),

        page(html`
          ${know(4)}
          ${kn(['<b>Literal</b>: a variable or its complement.', '<b>Sum term = 0</b> only when every literal is 0: a plain letter is 0, a letter with a bar is 1.', '<b>Product term = 1</b> only when every literal is 1: a plain letter is 1, a letter with a bar is 0.', 'A . A\' = <b>0</b>, never A.', 'Complement of a <b>product</b> = <b>sum</b> of the complements.', 'Complement of a <b>sum</b> = <b>product</b> of the complements.', '(A + B)(C + D) is two <b>ORs ANDed</b> together.'],
            ['الـ <b>literal</b> متغير أو المقلوب بتاعه.', 'الـ <b>sum term</b> بصفر لما كله أصفار: من غير شرطة 0، وبشرطة 1.', 'الـ <b>product term</b> بـ 1 لما كله 1: من غير شرطة 1، وبشرطة 0.', 'المتغير في مقلوبه <b>صفر</b>، عمره ما يبقى A.', 'مقلوب <b>الضرب</b> هو <b>جمع</b> المقلوبات.', 'مقلوب <b>الجمع</b> هو <b>ضرب</b> المقلوبات.', 'الشكل {{(A + B)(C + D)}} اتنين <b>OR</b> داخلين على <b>AND</b>.'])}
          <${Box} kind="brain">${S('A + B\' + C + D\' = 0 and A\'BC\'D = 1 have the <b>same</b> answer. Why?', 'المعادلتين {{A + B\' + C + D\' = 0}} و {{A\'BC\'D = 1}} ليهم <b>نفس</b> الإجابة. ليه؟')}
            <${Reveal} id="b-l4">${S('DeMorgan: the complement of the sum is that product. A = 0, B = 1, C = 0, D = 1.', 'من DeMorgan: مقلوب الجمع ده هو الضرب ده. {{A = 0, B = 1, C = 0, D = 1}}.')}</${Reveal}></${Box}>`, sec(4)),
        page(html`${exam(rq('r-l4', [4, /make the sum term A \+ B' \+ C \+ D'/], [4, /^What is the complement of the Boolean/], [4, /^When a Boolean variable is multiplied/]))}`),

        page(html`
          ${know(5)}
          ${kn(['<b>SOP</b>: ANDs into an OR. <b>POS</b>: ORs into an AND.', '<b>Minterm</b>: a row with 1. Row 101 is AB\'C. <b>Σ</b> lists the 1s, <b>Π</b> the 0s.', 'Cells: 2<sup>n</sup>, so <b>8</b> for three variables and 16 for four.', 'Labels in the order <b>00, 01, 11, 10</b>.', 'Groups of 1, 2, 4, 8, 16; as large as possible; edges and corners touch; never the diagonal.', 'Keep the letters that <b>do not change</b>.', '<b>Don’t care X</b>: use it as 1 only if it makes a group larger.'],
            ['الـ <b>SOP</b> كذا AND داخلين على OR، والـ <b>POS</b> العكس.', 'الـ <b>minterm</b> صف فيه 1: الصف 101 هو {{AB\'C}}. والـ <b>Σ</b> صفوف الوحايد والـ <b>Π</b> صفوف الأصفار.', 'عدد الخلايا <b>8</b> لتلات متغيرات و 16 لأربعة.', 'الترتيب <b>{{00, 01, 11, 10}}</b>.', 'المجموعات 1 و 2 و 4 و 8 و 16، أكبر ما يمكن. الحواف والأركان جيران، والورب لأ.', 'اكتب الحروف اللي <b>مابتتغيرش</b>.', 'الـ <b>X</b> خدها 1 بس لو هتكبّر المجموعة.'])}
          ${watch('Four variables: 2 cells leave 3 letters, 4 cells leave 2, 8 cells leave 1. A term with too many letters means a group too small.', 'في 4 متغيرات: خليتين يدّوا 3 حروف، و 4 يدّوا حرفين، و 8 يدّوا حرف. لو الحد طويل زيادة يبقى المجموعة صغيرة.')}`, sec(5)),
        page(html`
          <${H2}>${t('Read these groups (ours)', 'اقرا المجموعات دي (من عندنا)')}</${H2}>
          <${Lok} h=${235} draw=${L => html`<${L.KMap} side="AB" top="CD" f=${[0, 2, 8, 10, 5, 13, 14, 12]} groups=${[[0, 2, 8, 10], [5, 13], [8, 10, 12, 14]]} num=${true} max=${290} />`} />
          <${Match} id="m-km" left=${['0, 2, 8, 10', '5, 13', '8, 10, 12, 14']} right=${['BC\'D', 'AD\'', 'B\'D\'']} answer=${[2, 0, 1]} />
          <${Hand}>${t('the four corners are one group', 'الأركان الأربعة مجموعة واحدة')}</${Hand}>`),
        page(html`${exam(rq('r-l5', [5, /^A 3-variable Karnaugh map/], [4, /^The Boolean expression X=/]))}`),

        page(html`
          ${know(6)}
          ${kn(['<b>Combinational</b>: gates only, no memory, output from the current inputs. Adder, MUX, decoder, encoder, comparator.', '<b>Sequential</b>: has memory. Flip-flop, register, counter.', '<b>Half-adder</b>: 2 inputs, <b>2 outputs</b> (sum and carry).', '<b>Full-adder</b>: 3 inputs, 2 outputs. 1, 1, 1 gives sum 1, carry 1.', 'An <b>n-bit parallel adder</b> adds <b>two n-bit numbers</b> with n full-adders.', '<b>Subtract</b>: initial carry = <b>1</b> and B inverted.'],
            ['الـ <b>combinational</b> بوابات من غير memory، والخرج من المدخلات الحالية: adder و MUX و decoder و encoder و comparator.', 'الـ <b>sequential</b> فيها memory، زي الـ flip-flop والـ register والـ counter.', 'الـ <b>half-adder</b> مدخلين <b>وخرجين</b>: sum و carry.', 'الـ <b>full-adder</b> 3 مدخلات وخرجين. لو كله 1 يبقى الـ sum بـ 1 والـ carry بـ 1.', 'الـ <b>{{n-bit parallel adder}}</b> بيجمع <b>رقمين كل واحد n bits</b>.', '<b>الطرح</b>: الـ initial carry بـ <b>1</b> والـ B مقلوبة.'])}
          ${watch('"Examples of combinational circuits": cross out every choice with a <b>flip-flop, register or counter</b>. One choice is left.', 'سؤال أمثلة الـ combinational: اشطب أي اختيار فيه <b>flip-flop أو register أو counter</b>، هيفضل واحد.')}`, sec(6)),
        page(html`${exam(rq('r-l6', [6, /^A 6-bit parallel adder/], [6, /^In Adder-Subtractor/]))}`),

        page(html`
          ${know(7)}
          ${kn(['<b>Decoder</b>: detects a specified code; n inputs, up to 2<sup>n</sup> outputs, <b>one active</b>.', '<b>Encoder</b>: the reverse; n outputs, up to 2<sup>n</sup> inputs.', '<b>MUX</b>: many inputs, one output; 8 inputs need <b>3</b> select lines.', '<b>DEMUX = data distributor</b>: one input, many outputs.', '<b>Parity</b> generator and checker: <b>EX-OR</b> gates.', 'Any function = a decoder + an OR gate, or a MUX.'],
            ['الـ <b>decoder</b> بيكتشف code معين: n مدخل لـ 2<sup>n</sup> خرج، و<b>واحد بس active</b>.', 'الـ <b>encoder</b> عكسه: n خرج لـ 2<sup>n</sup> مدخل.', 'الـ <b>MUX</b> من كتير لواحد، و 8 مدخلات محتاجين <b>3</b> select lines.', 'الـ <b>DEMUX</b> هو نفسه الـ <b>data distributor</b>، من واحد لكتير.', 'الـ <b>parity</b> بـ <b>EX-OR</b> gates.', 'أي function تتعمل بـ decoder ومعاه OR، أو بـ MUX.'])}
          <${Box} kind="brain">${S('Three inputs enter a decoder. How many outputs, and how many are active?', 'لو 3 مدخلات داخلين على decoder، كام خرج؟ وكام واحد فيهم active؟')}
            <${Reveal} id="b-l7">${S('Up to 2<sup>3</sup> = 8 outputs, and only one active at a time.', 'لحد 8 مخارج، وواحد بس active في كل مرة.')}</${Reveal}></${Box}>`, sec(7)),
        page(html`${exam(rq('r-l7', [7, /^Data distributors/], [7, /^A 1-to-8 MUX/], [7, /^If an encoder has n/], [7, /^In a decoder, only one/]))}`),

        page(html`
          ${know(8)}
          ${kn(['<b>Latch = level. Flip-flop = edge.</b>', '<b>D latch</b>: CLK = 1, Q copies D (transparent); CLK = 0, Q holds (opaque).', '<b>D flip-flop</b>: Q takes D at the rising edge only.', '<b>SR</b>: 10 set, 01 reset, 00 memory, 11 invalid: <b>3 valid</b> states.', '<b>JK</b>: J sets, K resets, both <b>toggle</b>. No invalid state.', 'Next output = f(<b>inputs, previous output</b>).'],
            ['الـ <b>latch بالـ level، والـ flip-flop بالـ edge</b>.', 'الـ <b>D latch</b>: والـ clock بـ 1 الـ Q بتنسخ D، وبصفر بتثبت.', 'الـ <b>D flip-flop</b>: الـ Q بتاخد D عند الـ rising edge بس.', 'الـ <b>SR</b> فيه {{10}} set و {{01}} reset و {{00}} memory و {{11}} invalid، يعني <b>3 حالات صالحة</b>.', 'الـ <b>JK</b>: الـ J للـ set والـ K للـ reset والاتنين <b>toggle</b>، ومفيش invalid.', 'الخرج من <b>المدخلات والخرج السابق</b>.'])}
          <${Box} kind="brain">${S('J and K are both 1 at three edges one after the other. Q was 0. What is it now?', 'الـ J والـ K بـ 1 في تلات edges ورا بعض، و Q كانت 0. بقت كام؟')}
            <${Reveal} id="b-l8">${S('It toggles three times: 1, 0, <b>1</b>.', 'بتتقلب تلات مرات: {{1, 0, <b>1</b>}}.')}</${Reveal}></${Box}>`, sec(8)),
        page(html`${exam(rq('r-l8', [8, /^A D flip-flop changes its state/], [8, /^A level-triggered D-Latch/], [8, /^J-K flip-flop is RESET/]))}`),

        page(html`
          <${H2}>${t('L9: learn one table by heart', 'محاضرة 9: احفظ جدول واحد')}</${H2}>
          <${Fill} id="f-l9" max=${true} blocks=${[{ cols: '82px 1fr 1fr', head: ['', 'TTL', 'CMOS'], rows: [[t('transistor', 'transistor'), { a: 'BJT', c: ['BJT', 'FET'] }, { a: 'FET', c: ['BJT', 'FET'] }], ['power', { a: 'more', c: ['more', 'less'] }, { a: 'less', c: ['more', 'less'] }], ['speed', { a: 'low', c: ['low', 'faster'] }, { a: 'faster', c: ['low', 'faster'] }]] }]} />
          ${kn(['<b>TTL</b>: Transistor Transistor Logic. <b>BJT</b> = bipolar junction transistor.', '<b>CMOS</b>: Complementary metal-oxide-semiconductor. <b>FET</b> = field effect transistor.', 'Shift registers consist of <b>arrangements of flip-flops</b>.', 'Counters, state machines and noise margins are in the book. No paper we found asked them: read them last.'],
            ['الـ <b>TTL</b> اسمه {{Transistor Transistor Logic}}، والـ <b>BJT</b> هو bipolar junction transistor.', 'الـ <b>CMOS</b> اسمه {{Complementary metal-oxide-semiconductor}}، والـ <b>FET</b> هو field effect transistor.', 'الـ shift registers عبارة عن <b>مجموعة flip-flops</b>.', 'الـ counters والـ state machines والـ noise margin في الكتاب، ومجوش في أي امتحان لقيناه: ذاكرهم في الآخر.'])}
          <${Hand}>${t('C for Complementary, C for Cool: less power (our trick)', 'الـ C يعني cool: مابيسخنش، power أقل (من عندنا)')}</${Hand}>`, sec(9)),
        page(html`${exam(rq('r-l9', [9, /^The CMOS is a/], [9, /^TTL operates at faster/], [9, /^TTL consumes more power/], [9, /^CMOS uses bipolar/], [9, /^Shift registers consist/]))}`),

        /* ── the problems that always come up ── */
        page(html`
          <${H1}>${t('The problems. 1: read a wave', 'المسائل. الأولى: اقرا الموجة')}</${H1}>
          ${p('Solve on paper first, then open the solution <b>one step at a time</b>.', 'حل على ورقة الأول، وبعدين افتح الحل <b>خطوة خطوة</b>.')}
          <${Prob} id="p-wave" tabs=${[
            R(['T: from one rising edge to the <b>next rising edge</b>.', 'tw: the time it stays HIGH.', 'f = 1/T, with T in seconds.', 'Duty cycle = (tw / T) × 100%.', 'Serial = bits × bit time. Parallel = one bit time.'], ['الـ T من rising edge <b>للـ rising edge اللي بعدها</b>.', 'الـ tw هو الوقت اللي فيه HIGH.', 'التردد {{f = 1/T}} والـ T بالثانية.', 'الـ duty cycle هو {{(tw / T) × 100%}}.', 'الـ serial عدد الـ bits في الـ bit time، والـ parallel مرة واحدة.']),
            Fq('23/24', '2023/24 T1b', 'Q3.2 (5 marks)', 'A periodic digital waveform has a pulse width of 25 µs and a period of 150 µs. Determine (a) frequency (b) duty cycle.', [
              st('Frequency from the <b>period</b>.', 'التردد من الـ <b>period</b>.', 'f = 1 / (150 × 10<sup>−6</sup> s)\n  = 6666.7 Hz = <b>6.67 kHz</b>'),
              st('Duty cycle.', 'الـ duty cycle.', '(25 / 150) × 100% = <b>16.67%</b>')]),
            Fq(t('Midterm', 'ميدتيرم'), 'Midterm 2022/23', 'Q1 (10 marks)', 'A wave is HIGH 0 to 2 ms, LOW 2 to 4 ms, and so on. Frequency? Periodic? Duty cycle? Then 8 bits of 1 µs each: serial and parallel time?', [
              st('One full cycle is 4 ms.', 'الدورة الكاملة {{4 ms}}.', 'f = 1 / (4 × 10<sup>−3</sup>) = <b>250 Hz</b>'),
              st('It repeats every 4 ms: <b>periodic</b>.', 'بتتكرر كل {{4 ms}} يبقى <b>periodic</b>.', '(2 / 4) × 100% = <b>50%</b>'),
              st('Serial one after the other, parallel all together.', 'الـ serial ورا بعض، والـ parallel مرة واحدة.', 'serial   8 × 1 µs = <b>8 µs</b>\nparallel <b>1 µs</b>')]),
            V('Pulse width 2 ms, period 8 ms. Frequency and duty cycle? And 8 bits with a 250 kHz clock: serial and parallel time?', [
              st('The wave.', 'الموجة.', 'f = 1 / (8 × 10<sup>−3</sup>) = <b>125 Hz</b>\nduty = 2 / 8 = <b>25%</b>'),
              st('The transfer.', 'النقل.', 'bit time = 1 / 250 kHz = 4 µs\nserial <b>32 µs</b>, parallel <b>4 µs</b>')])]} />`, t('The problems', 'المسائل')),

        page(html`
          <${H2}>${t('2. Size of an audio file', 'المسألة 2: حجم ملف الصوت')}</${H2}>
          <${Prob} id="p-aud" tabs=${[
            Fq('23/24', '2023/24 T1', 'Q3.2 (5 marks)', 'An audio file has a length of 2 minutes and sampling rate of 100 samples/sec. Each sample is represented in 10 bits. Calculate the size in Kilobytes. (Also midterm form A.)', [
              st('Seconds, then samples.', 'الثواني وبعدها العينات.', '2 × 60 = 120 s\n120 × 100 = 12,000 samples'),
              st('Bits, then bytes.', 'الـ bits وبعدها الـ bytes.', '12,000 × 10 = 120,000 bits\n120,000 / 8 = 15,000 bytes'),
              st('Kilobytes. The lecture rounds it.', 'الـ Kilobytes، والمحاضرة بتقرّبها.', '15,000 / 1024 = 14.65\n≈ <b>15 KB</b>')]),
            Fq(t('Midterm B', 'ميدتيرم B'), 'Midterm 2022/23', 'form B', 'Length 3 minutes, 120 samples/sec, 10 bits a sample. Size in Kilobytes?', [
              st('Samples.', 'العينات.', '180 × 120 = 21,600'),
              st('Bytes.', 'الـ bytes.', '21,600 × 10 / 8 = 27,000'),
              st('The printed solution divides by 1000; with 1024 it is 26.37 KB.', 'الحل المطبوع قسم على 1000، ولو على 1024 تبقى {{26.37 KB}}.', '27,000 / 1000 = <b>27 KB</b>')]),
            V('Length 4 minutes, 8000 samples/sec, 8 bits a sample. Size in Kilobytes?', [
              st('Samples.', 'العينات.', '240 × 8000 = 1,920,000'),
              st('8 bits is one byte.', 'الـ 8 bits هي byte.', '1,920,000 bytes'),
              st('Divide by 1024.', 'اقسم على 1024.', '1,920,000 / 1024 = <b>1875 KB</b>')])]} />
          <${Grow} />
          <${Hand}>${t('rate × seconds × bits, then / 8, then / 1024', 'اضرب التلاتة، وبعدين على 8، وبعدين على 1024')}</${Hand}>`),

        page(html`
          <${H2}>${t('3. Add in 2’s complement', 'المسألة 3: الجمع بالـ {{2’s complement}}')}</${H2}>
          <${Prob} id="p-two" tabs=${[
            R(['Write both sizes in 8 bits.', '2’s complement of the <b>negative</b> one only.', 'Add. A ninth bit is thrown away.', 'First bit 0: read it. First bit 1: negative; take the 2’s complement to read its size.', 'Check in decimal.'], ['اكتب الرقمين في 8 bits.', 'اعمل {{2’s complement}} <b>للسالب</b> بس.', 'اجمع، ولو طلع bit تاسع ارميه.', 'أول bit بصفر؟ اقراه. بـ 1؟ يبقى سالب: اعمل {{2’s complement}} عشان تعرف قيمته.', 'راجع بالعشري.']),
            Fq(t('Form A', 'نموذج A'), 'Midterm 2022/23', 'form A', 'Convert to binary and add using the 2’s complement form: −46 and 25.', [
              st('Sizes, then −46.', 'الرقمين، وبعدين السالب.', '+46 = 00101110\n+25 = 00011001\n−46 = 11010001 + 1 = 11010010'),
              st('Add.', 'اجمع.', '  11010010\n+ 00011001\n  --------\n  <b>11101011</b>'),
              st('Starts with 1: negative. Its size:', 'أوله 1 يعني سالب، وقيمته:', '00010100 + 1 = 00010101 = 21\nso <b>−21</b>')]),
            Fq(t('Form B', 'نموذج B'), 'Midterm 2022/23', 'form B', 'Convert to binary and add using the 2’s complement form: −92 and 35.', [
              st('Sizes, then −92.', 'الرقمين، وبعدين السالب.', '+92 = 01011100\n+35 = 00100011\n−92 = 10100011 + 1 = 10100100'),
              st('Add.', 'اجمع.', '  10100100\n+ 00100011\n  --------\n  <b>11000111</b>'),
              st('Negative. Its size:', 'سالب، وقيمته:', '00111000 + 1 = 00111001 = 57\nso <b>−57</b>')]),
            V('Add in 8 bits: 75 and −48.', [
              st('Sizes, then −48.', 'الرقمين، وبعدين السالب.', '+75 = 01001011\n+48 = 00110000\n−48 = 11001111 + 1 = 11010000'),
              st('Add; the ninth bit goes.', 'اجمع، والـ bit التاسع يترمي.', '  01001011\n+ 11010000\n  --------\n1 <b>00011011</b>'),
              st('Starts with 0: positive.', 'أوله 0 يعني موجب.', '00011011 = <b>+27</b>')])]} />`),
        page(html`
          <${H2}>${t('2’s complement: do four', 'الـ {{2’s complement}}: حل أربعة')}</${H2}>
          <${Bits} id="b-two" items=${[
            { q: ['Final 22/23 T1: the 2’s complement of 11001101.', 'فاينل {{22/23 T1}}: هات الـ {{2’s complement}} لـ {{11001101}}.'], a: '00110011', why: ['00110010 + 1.', 'لأن {{⁦00110010 + 1⁩}}.'] },
            { q: ['Final 22/23 Eng: the 2’s complement of 110001100 (nine bits).', 'فاينل {{22/23 Eng}}: هات الـ {{2’s complement}} لـ {{110001100}}، تسع bits.'], a: '001110100', why: ['001110011 + 1. Or copy 100 from the right and invert the rest ‡.', 'لأن {{⁦001110011 + 1⁩}}. أو انسخ {{100}} من اليمين واقلب الباقي ‡.'] },
            { q: ['Final 24/25: −6 in 4 bits.', 'فاينل {{24/25}}: اكتب {{−6}} في 4 bits.'], a: '1010', why: ['+6 = 0110, inverted 1001, plus 1.', 'الـ {{+⁦6 = 0110⁩}}، والمقلوب {{1001}}، وزود 1.'] },
            { q: ['Ours: −100 in 8 bits.', 'من عندنا: اكتب {{−100}} في 8 bits.'], a: '10011100', why: ['100 = 01100100, inverted 10011011, plus 1.', 'الـ {{⁦100 = 01100100⁩}}، والمقلوب {{10011011}}، وزود 1.'] }]} />
          ${watch('Final 24/25 printed 1010 as three of the four choices for −6. All three are right.', 'فاينل {{24/25}} طبع {{1010}} في تلات اختيارات من أربعة. والتلاتة صح.')}`),

        page(html`
          <${H2}>${t('4. BCD addition ‡', 'المسألة 4: جمع الـ BCD ‡')}</${H2}>
          <${Prob} id="p-bcd" tabs=${[
            Fq('65 + 58', '2022/23 T1', 'Q2.1', 'Convert the pair of decimal numbers to BCD, and add as indicated: 65 + 58.', [
              st('Each digit alone in 4 bits.', 'كل خانة لوحدها في 4 bits.', '  0110 0101   65\n+ 0101 1000   58\n  ---------\n  1011 1101'),
              st('1011 and 1101 are over 9: add 0110 to each, with the carry.', 'الاتنين فوق 9: زود {{0110}} لكل واحدة، ومعاها الـ carry.', '  1101 + 0110     = 1 0011\n  1011 + 0110 + 1 = 1 0010'),
              st('Read the digits.', 'اقرا الخانات.', '<b>0001 0010 0011</b> = 123')]),
            Fq('113 + 101', '2022/23 Eng', 'Q2A', 'Convert the pair of decimal numbers to BCD, and add as indicated: 113 + 101.', [
              st('Digit by digit.', 'خانة خانة.', '  0001 0001 0011   113\n+ 0001 0000 0001   101\n  --------------\n  <b>0010 0001 0100</b>'),
              st('Every group is 9 or less and no carry came out: <b>no correction</b>. 214.', 'كل المجموعات 9 أو أقل ومفيش carry: <b>من غير تصحيح</b>. الناتج 214.')]),
            V('Add in BCD: 87 + 46.', [
              st('Digit by digit.', 'خانة خانة.', '  1000 0111   87\n+ 0100 0110   46\n  ---------\n  1100 1101'),
              st('Both over 9.', 'الاتنين فوق 9.', '  1101 + 0110     = 1 0011\n  1100 + 0110 + 1 = 1 0011'),
              st('Read.', 'اقرا.', '<b>0001 0011 0011</b> = 133')], t('ours 1', 'عندنا 1')),
            V('Add in BCD: 59 + 38.', [
              st('The right group gives 1 0001: it looks valid, but it <b>gave a carry</b>.', 'المجموعة اليمين طلعت {{1 0001}}: شكلها سليم بس <b>طلع منها carry</b>.', '  1001 + 1000 = 1 0001'),
              st('So add 0110 to it too.', 'يبقى زودلها {{0110}} برضه.', '  0001 + 0110     = 0111\n  0101 + 0011 + 1 = 1001'),
              st('Read.', 'اقرا.', '<b>1001 0111</b> = 97')], t('ours 2', 'عندنا 2'))]} />
          <${Grow} />
          <${Hand} red=${true}>${t('add 6 if the group is over 9, or if it gave a carry', 'زود 6 لو فوق 9، أو لو طلع منها carry')}</${Hand}>`),

        page(html`
          <${H2}>${t('5. Simplify, with the rules', 'المسألة 5: بسّط بالقواعد')}</${H2}>
          <${Prob} id="p-sim" tabs=${[
            R(['Break the big bars (DeMorgan), outer one first.', 'Open the brackets.', 'Remove XX\' = 0 and repeated letters.', 'Absorb: A + AB = A.', 'Take a common factor and use X + X\' = 1.', 'Try A + A\'B = A + B.', 'Write the <b>rule beside every step</b>, then test one or two rows.'], ['اكسر الشرط الكبيرة بـ DeMorgan، واللي بره الأول.', 'فك الأقواس.', 'شيل {{XX\' = 0}} والمكرر.', 'البلع: {{A + AB = A}}.', 'خد عامل مشترك واستخدم {{X + X\' = 1}}.', 'جرّب {{A + A\'B = A + B}}.', 'اكتب <b>القاعدة جنب كل خطوة</b>، وجرّب صف أو اتنين.']),
            Fq('22/23 T1', '2022/23 T1', 'Q2.2', "Simplify: [ A . B' (C + BD) + A' . B' ] C", [
              st('Open the bracket.', 'فك القوس.', "(AB'C + AB'BD + A'B')C"),
              st("B'B = 0.", "الـ {{B'B = 0}}.", "(AB'C + A'B')C"),
              st('Multiply by C; CC = C.', 'اضرب في C، و {{CC = C}}.', "AB'C + A'B'C"),
              st("Factor; A + A' = 1.", "عامل مشترك، و {{A + A' = 1}}.", "B'C(A + A') = <b>B'C</b>")]),
            Fq('23/24 T1', '2023/24 T1', 'Q2.2 (5 marks)', "Simplify: F = (X + Y)' . (X' + Y)", [
              st('DeMorgan.', 'نطبّق DeMorgan.', "X'Y'(X' + Y)"),
              st('Open.', 'فك القوس.', "X'X'Y' + X'Y'Y"),
              st("X'X' = X' and Y'Y = 0.", "الـ {{X'X' = X'}} والـ {{Y'Y = 0}}.", "<b>X'Y'</b>")]),
            Fq('T1b', '2023/24 T1b', 'Q2.2 (5 marks)', "Simplify: A + A.B + A.B'.C", [
              st('Take A out.', 'خد A عامل مشترك.', "A(1 + B + B'C)"),
              st('1 + anything = 1.', 'الـ 1 زائد أي حاجة بـ 1.', 'A . 1 = <b>A</b>')])]} />`),
        page(html`
          <${H2}>${t('Three more from the finals', 'تلاتة كمان من الفاينالات')}</${H2}>
          <${Prob} id="p-sim2" tabs=${[
            Fq(t('Summer', 'صيفي'), '2022/23 S', 'Q2.2 (10 marks)', "Simplify to a minimum number of literals: F = A.B + B.C + B'.C", [
              st('Take C out of the last two.', 'خد C من آخر اتنين.', "AB + C(B + B')"),
              st("B + B' = 1.", "الـ {{B + B' = 1}}.", '<b>AB + C</b>   (3 literals)')]),
            Fq('22/23 T2', '2022/23 T2', 'Q2.2 (5 marks)', "Simplify: F = A'B'C + A'BC + AB'", [
              st("Take A'C out.", "خد {{A'C}} عامل مشترك.", "A'C(B' + B) + AB'"),
              st("B' + B = 1.", "الـ {{B' + B = 1}}.", "<b>A'C + AB'</b>")]),
            Fq('Eng', '2022/23 Eng', 'Q2B', "Simplify: F(X,Y,Z) = X'Y'Z + YZ + XZ", [
              st('Take Z out of the first two.', 'خد Z من أول اتنين.', "Z(X'Y' + Y) + XZ"),
              st("Rule 11: Y + Y'X' = Y + X'.", "قاعدة 11: {{Y + Y'X' = Y + X'}}.", "Z(X' + Y) + XZ"),
              st('Take Z out of all.', 'خد Z من كله.', "Z(X' + X + Y)"),
              st("X' + X = 1, and 1 + Y = 1.", "الـ {{X' + X = 1}} والـ {{1 + Y = 1}}.", 'Z . 1 = <b>Z</b>')]),
            V("Simplify: F = ABC + AB'C + ABC'", [
              st("Use ABC twice (X + X = X).", "استخدم {{ABC}} مرتين، لأن {{X + X = X}}.", "(ABC + AB'C) + (ABC + ABC')"),
              st('Factor each pair.', 'عامل مشترك لكل زوج.', "AC(B + B') + AB(C + C')"),
              st('Done.', 'خلاص.', '<b>AC + AB</b>')])]} />
          <${Grow} />
          <${Hand}>${t('stuck? draw its K-map and see the answer', 'وقفت؟ ارسم الـ K-map بتاعتها وهتشوف الإجابة')}</${Hand}>`),

        page(html`
          <${H1}>${t('6. The big one: design from words', 'المسألة 6: التصميم من الكلام')}</${H1}>
          <div className="hf-logicF-meth hf-in"><ol>${(A ? ['عدّ المدخلات، وسمّي الـ MSB.', 'املا <b>الجدول</b> من الجملة، صف صف.', 'انقل للـ <b>K-map</b> بترتيب {{00, 01, 11, 10}}.', 'ارسم أكبر مجموعات، وكل 1 يتغطى.', 'اكتب <b>المعادلة</b> SOP.', 'ارسم <b>الدايرة</b>: inverters ثم AND ثم OR.'] : ['Count the inputs and name the MSB.', 'Fill the <b>table</b> from the sentence, row by row.', 'Copy it to the <b>K-map</b>, order 00, 01, 11, 10.', 'Draw the largest groups; cover every 1.', 'Write the <b>equation</b> as SOP.', 'Draw the <b>circuit</b>: inverters, ANDs, one OR.']).map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol></div>
          ${p('Which rows get a 1? Match the exam’s words.', 'أنهي صفوف تاخد 1؟ وصّل كلام الامتحان.')}
          <${Match} id="m-words" left=${[t('majority of 3', 'أغلبية من 3'), t('majority of 4', 'أغلبية من 4'), t('half or more of 4', 'نص أو أكتر من 4'), t('less than 3', 'أقل من 3')]}
            right=${A ? ['اتنين أو أكتر من 4', 'الصفوف 0 و 1 و 2', 'اتنين أو تلاتة وحايد من 3', 'تلاتة أو أربعة وحايد من 4'] : ['two or more 1s out of 4', 'rows 0, 1, 2', 'two or three 1s out of 3', 'three or four 1s out of 4']} answer=${[2, 3, 0, 1]} />`),

        page(html`<${H2}>${t('Majority of three', 'أغلبية تلاتة')}</${H2}>
          ${des('d-maj3', 'maj3', '2024/25', 'Q2.1 (10 marks)', 'The output of a 3-input majority circuit is 1 if the inputs have more 1’s than 0’s. Find the truth table, Boolean equation, K-map, and logic diagram.',
            ['Every group is a <b>pair</b> of inputs, and all three share cell 7.', 'The lecture calls it the voting machine.'], ['كل مجموعة <b>زوج</b> من المدخلات، والتلاتة مشتركين في خلية 7.', 'المحاضرة مسمياه voting machine.'], 'Three 2-input AND gates and one 3-input OR gate. No inverter.', 'تلاتة AND بمدخلين، و OR واحدة بتلات مدخلات. من غير inverter.')}`),
        page(html`<${H2}>${t('Majority of four', 'أغلبية أربعة')}</${H2}>
          ${des('d-maj4', 'maj4', '2022/23 S', 'Q2.1 (10 marks)', 'Four inputs A, B, C, D. The output is 1 when a majority of the inputs are 1’s, otherwise 0.',
            ['Three or four 1s. A tie (two and two) is <b>not</b> a majority.', 'One term for each group of <b>three</b> inputs; all share cell 15.'], ['تلاتة أو أربعة وحايد. التعادل اتنين واتنين <b>مش</b> أغلبية.', 'حد لكل <b>تلات</b> مدخلات، والكل مشترك في خلية 15.'], 'Four 3-input AND gates and one 4-input OR gate.', 'أربعة AND بتلات مدخلات، و OR بأربعة.')}`),
        page(html`<${H2}>${t('Half or more of four', 'نص أو أكتر من أربعة')}</${H2}>
          ${des('d-half', 'half', '2023/24 T1b, 2022/23 Eng', '(15 marks)', 'Four inputs A, B, C, D. The output is 1 when half or more of the inputs are 1’s, otherwise 0.',
            ['Eleven 1s. One term for each <b>pair</b>: six pairs, six groups of four.', 'One printed solution answers with three inputs. That is the wrong question.'], ['حداشر 1. حد لكل <b>زوج</b>: ست أزواج يعني ست مجموعات من أربعة.', 'فيه حل مطبوع جاوب بتلات مدخلات، وده مش السؤال.'], 'Six 2-input AND gates and one 6-input OR gate.', 'ستة AND بمدخلين، و OR بست مدخلات.')}`),
        page(html`<${H2}>${t('Prime number detector', 'كاشف العدد الأولي')}</${H2}>
          ${des('d-prime', 'prime', '2023/24 T1', 'Q2.1 (15 marks)', 'Four input variables (A, B, C, D). The output is 1 whenever ABCD is a prime number. (Using K-map.)',
            ['Primes: 2, 3, 5, 7, 11, 13. <b>0 and 1 are not prime</b>, and 9 and 15 are not either.', 'Cell 7 may join 3 instead of 5: A\'CD in place of A\'BD. Equally right.'], ['الأعداد الأولية 2 و 3 و 5 و 7 و 11 و 13. <b>الصفر والواحد مش أوليين</b>، ولا 9 ولا 15.', 'خلية 7 ممكن تروح مع 3 بدل 5، فيبقى {{A\'CD}} بدل {{A\'BD}}، والاتنين صح.'], 'Inverters for A, B and C (one each is enough), four 3-input ANDs and one 4-input OR.', 'ثلاث inverters لـ A و B و C (واحد لكل حرف يكفي)، وأربعة AND بتلاتة، و OR بأربعة.')}`),
        page(html`<${H2}>${t('Less than 3', 'أقل من 3')}</${H2}>
          ${des('d-less', 'less3', '2022/23 T2', 'Q2.1 (15 marks)', 'Three inputs A, B, C and one output. The output is 1 when the binary value of the inputs is less than 3, otherwise 0. (Using K-map.)',
            ['<b>Less than</b> 3: rows 0, 1, 2. Row 3 is out.', 'Cells 0 and 2 touch through the <b>edge</b> of the map.', 'The printed drawing labels the second gate A\', B\' again. It must be A\', C\'.'], ['<b>أقل من</b> 3 يعني الصفوف 0 و 1 و 2، والـ 3 بره.', 'الخليتين 0 و 2 جيران من <b>حرف</b> الخريطة.', 'الرسم المطبوع كاتب {{A\', B\'}} على البوابة التانية كمان، والصح {{A\', C\'}}.'], 'Three inverters, two 2-input ANDs and one 2-input OR.', 'ثلاث inverters، واتنين AND، و OR واحدة.')}`),
        page(html`<${H2}>${t('X greater than or equal to Y', 'الـ X أكبر من أو تساوي Y')}</${H2}>
          ${des('d-ge', 'ge', '2023/24 T2', 'Q2.1 (15 marks)', 'X = X1X0 and Y = Y1Y0 are 2-bit numbers. The circuit produces 1 when X is greater than or equal to Y.',
            ['Row by row: read two numbers, not one. 10 11 is 2 against 3: 0.', 'Ten 1s, five groups of four, one of them through the edge.', 'Equal counts too: rows 0, 5, 10, 15 are 1.'], ['في كل صف اقرا رقمين مش رقم: {{10 11}} يعني 2 قصاد 3، يبقى 0.', 'عشر وحايد، وخمس مجموعات من أربعة، واحدة منهم من الحرف.', 'التساوي محسوب: الصفوف 0 و 5 و 10 و 15 بـ 1.'], 'Inverters for Y1 and Y0, five 2-input ANDs and one 5-input OR.', 'اتنين inverter لـ Y1 و Y0، وخمسة AND بمدخلين، و OR بخمسة.')}`),
        page(html`<${H2}>${t('Segment G, with don’t cares', 'الـ segment G ومعاه don’t care')}</${H2}>
          ${des('d-seg', 'segG', '2022/23 T1', 'Q3 (15 marks)', '7-segment display, BCD input abcd. For segment G (the middle bar): truth table, SOP using a K-map, gates.',
            ['G is dark only for <b>0, 1 and 7</b>. Codes 10 to 15 never come: X.', 'The X cells turn eight cells into one letter: a.', 'Cell 6 may join bd\' instead of cd\'. Equally right.'], ['الـ G مطفية مع <b>0 و 1 و 7</b> بس. والأكواد من 10 لـ 15 مش بتيجي: يعني X.', 'الـ X خلّت 8 خلايا يبقوا حرف واحد: a.', 'خلية 6 ممكن تتغطى بـ {{bd\'}} بدل {{cd\'}}، والاتنين صح.'], 'Three inverters, three 2-input ANDs, one 4-input OR that also takes a.', 'ثلاث inverters، وثلاثة AND، و OR بأربعة وواحد منهم a على طول.')}`),

        page(html`
          <${H1}>${t('7. The 4-bit adder', 'المسألة 7: الـ {{4-bit adder}}')}</${H1}>
          ${ex(t('Final 2023/24 T1 · Q3.1 (15 marks)', 'فاينل {{2023/24 T1 · Q3.1}} بـ 15 درجة'), ['<bdi dir="ltr">Design the 4-bit parallel adder, then find the sum and the intermediate carries for 1010 + 1011.</bdi>'], true)}
          ${S('Draw four full-adders in a row. C0 = 0 enters FA0; every Cout enters the next Cin. Then fill this table from FA0 up:', 'أربع full-adders جنب بعض، والـ {{C0 = 0}}، وكل Cout داخل على الـ Cin اللي بعده. املا من FA0:')}
          <${Fill} id="f-add" max=${true} blocks=${[{ cols: '1.2fr 1fr 1fr 1fr 1fr 1fr', head: ['FA', 'A', 'B', 'Cin', 'S', 'Cout'], rows: (() => { let c = 0; return [0, 1, 2, 3].map(i => { const a = 10 >> i & 1, b = 11 >> i & 1, s = a + b + c, r = ['FA' + i, String(a), String(b), { a: c }, { a: s & 1 }, { a: s >> 1 }]; c = s >> 1; return r; }); })() }]}
            after=${html`<div><${Big}>C4 S3 S2 S1 S0 = ${bin(10 + 11, 5)}</${Big}>${S('C1 = 0, C2 = 1, C3 = 0, C4 = 1. Check: 10 + 11 = 21.', 'الـ carries: {{C1 = 0, C2 = 1, C3 = 0, C4 = 1}}. والمراجعة: {{⁦10 + 11 = 21⁩}}.')}</div>`} />
          <${Hand} red=${true}>${t('the last carry is part of the answer', 'آخر carry جزء من الإجابة')}</${Hand}>`),
        page(html`
          <${H2}>${t('Again, with our numbers', 'تاني، بأرقام من عندنا')}</${H2}>
          ${S('0111 + 0110. Watch a carry travel.', 'اجمع {{⁦0111 + 0110⁩}}، واتفرج على الـ carry وهو ماشي.')}
          <${Fill} id="f-add2" max=${true} blocks=${[{ cols: '1.2fr 1fr 1fr 1fr 1fr 1fr', head: ['FA', 'A', 'B', 'Cin', 'S', 'Cout'], rows: (() => { let c = 0; return [0, 1, 2, 3].map(i => { const a = 7 >> i & 1, b = 6 >> i & 1, s = a + b + c, r = ['FA' + i, String(a), String(b), { a: c }, { a: s & 1 }, { a: s >> 1 }]; c = s >> 1; return r; }); })() }]}
            after=${html`<${Big}>${bin(13, 5)} = 7 + 6 = 13</${Big}>`} />
          ${ex(t('One full-adder, to write beside the drawing', 'الـ full-adder الواحد، اكتبه جنب الرسم'), ['S = A ⊕ B ⊕ Cin', 'Cout = AB + ACin + BCin'], true)}
          <${Box} kind="brain">${S('To subtract with the same four adders, what do you change?', 'عشان تطرح بنفس الأربع adders، تغيّر إيه؟')}
            <${Reveal} id="b-sub">${S('Put an XOR on each B bit with a control M, and join C0 to M. M = 1 inverts B and adds the 1.', 'حط XOR على كل bit من B مع M، ووصل C0 بـ M. لما {{M = 1}} الـ B بتتقلب والـ 1 بيتزود.')}</${Reveal}></${Box}>`),

        page(html`
          <${H2}>${t('8. Are two 4-bit numbers equal?', 'المسألة 8: الرقمين متساويين؟')}</${H2}>
          <${Prob} id="p-eq" tabs=${[
            Fq('22/23 T2', '2022/23 T2', 'Q3.1 (10 marks)', 'Design a combinational circuit that compares two 4-bit numbers to check if they are equal. The output is 1 if they are equal and 0 otherwise.', [
              st('Eight inputs mean 256 rows. Do not draw them: compare <b>one pair of bits</b>.', 'تمن مدخلات يعني 256 صف. ماترسمهمش: قارن <b>زوج bits واحد</b>.', L => html`<${L.TruthTable} vars=${['x', 'y']} cols=${[{ h: 'z', f: e => 1 - (e.x ^ e.y) }]} small=${true} />`),
              st('That is XNOR. Four pairs, four XNOR gates.', 'دي XNOR. أربع أزواج يعني أربع XNOR.', 'z<sub>i</sub> = x<sub>i</sub> XNOR y<sub>i</sub>,  i = 0 to 3'),
              st('<b>All</b> pairs must be equal: one 4-input AND.', 'لازم <b>كل</b> الأزواج متساوية: AND بأربع مدخلات.', '<b>E = z3 . z2 . z1 . z0</b>'),
              st('Test: 1011 and 1001 differ in bit 1, so z1 = 0 and E = 0.', 'جرّب: {{1011}} و {{1001}} مختلفين في bit 1، يبقى {{z1 = 0}} و {{E = 0}}.')])]} />`),
        page(html`<${Fig} name="lo-equal" head=${t('Draw exactly this in the exam', 'ارسم دي بالظبط في الامتحان')} />`),

        page(html`
          <${H1}>${t('9. MUX 2:1', 'المسألة 9: الـ MUX 2:1')}</${H1}>
          <${Prob} id="p-mux2" tabs=${[
            Fq('23/24 T1b', '2023/24 T1b', 'Q3.1 (10 marks)', 'Design a MUX 2:1.', [
              st('S = 0 passes D0, S = 1 passes D1.', 'الـ {{S = 0}} بيعدّي D0، والـ {{S = 1}} بيعدّي D1.', L => html`<${L.KMap} side=${axis(['S'])} top=${axis(['D0', 'D1'])} vars=${['S', 'D0', 'D1']} f=${[2, 3, 5, 7]} groups=${[[2, 3], [5, 7]]} max=${270} />`),
              st('Two groups.', 'مجموعتين.', "<b>Y = S'D0 + SD1</b>"),
              st('One inverter, two ANDs, one OR.', 'محتاجين inverter واحد، واتنين AND، و OR.', L => sopCircuit(L, ["S'D0", 'SD1'], 'Y'))])]} />`),
        page(html`
          <${H2}>${t('10. A function on a MUX 4:1', 'المسألة 10: function على {{MUX 4:1}}')}</${H2}>
          ${ex(t('Final 2023/24 T2 · Q3.1 (10 marks)', 'فاينل {{2023/24 T2 · Q3.1}}'), ['<bdi dir="ltr">Implement with a multiplexer 4:1: F(A,B,C,D) = Σ(0, 2, 5, 8, 10, 14)</bdi>'], true)}
          ${S('A, B select. In each group of rows, what is F?', 'الـ select هو {{AB}}. الـ F إيه في كل مجموعة؟')}
          <${Fill} id="f-mux" max=${true} blocks=${[{ cols: '46px 1fr 1fr 1fr', head: ['AB', 'rows', 'in F', 'input'], rows: [['00', '0–3', '0, 2', { a: "D'", c: ['D', "D'", "C'D", "CD'"] }], ['01', '4–7', '5', { a: "C'D", c: ['D', "D'", "C'D", "CD'"] }], ['10', '8–11', '8, 10', { a: "D'", c: ['D', "D'", "C'D", "CD'"] }], ['11', '12–15', '14', { a: "CD'", c: ['D', "D'", "C'D", "CD'"] }]] }]} after=${html`<${Lok} h=${176} draw=${mux4(["D'", "C'D", "D'", "CD'"])} />`} />`),
        page(html`
          <${H2}>${t('MUX: our variant', 'الـ MUX: تدريب من عندنا')}</${H2}>
          ${ex(null, ['<bdi dir="ltr">F(A,B,C,D) = Σ(1, 3, 4, 5, 6, 7, 8) with a MUX 4:1.</bdi>'], true)}
          ${S('Now some inputs are a constant.', 'المرة دي فيه مدخلات ثابتة.')}
          <${Fill} id="f-mux2" max=${true} blocks=${[{ cols: '46px 1fr 1.3fr 1fr', head: ['AB', 'rows', 'in F', 'input'], rows: [['00', '0–3', '1, 3', { a: 'D', c: ['0', '1', 'D', "D'", "C'D'"] }], ['01', '4–7', '4, 5, 6, 7', { a: '1', c: ['0', '1', 'D', "D'", "C'D'"] }], ['10', '8–11', '8', { a: "C'D'", c: ['0', '1', 'D', "D'", "C'D'"] }], ['11', '12–15', 'none', { a: '0', c: ['0', '1', 'D', "D'", "C'D'"] }]] }]} after=${html`<${Lok} h=${176} draw=${mux4(['D', '1', "C'D'", '0'])} />`} />`),

        page(html`
          <${H1}>${t('11. Decoders', 'المسألة 11: الـ decoders')}</${H1}>
          <${Prob} id="p-dec" tabs=${[
            Fq(t('2-to-4', '{{2-to-4}}'), '2022/23 S', 'Q3.1 (10 marks)', 'Construct a 2-to-4 line decoder using logic gates.', [
              st('One output for each code.', 'خرج لكل code.', L => html`<${L.TruthTable} vars=${['A', 'B']} cols=${[0, 1, 2, 3].map(i => ({ h: 'Q' + i, f: e => +(e.A * 2 + e.B === i) }))} small=${true} />`),
              st('Each output is one minterm: two inverters, four ANDs.', 'كل خرج minterm واحد: اتنين inverter وأربعة AND.', L => rowsOf(L, [["A'B'", 'Q0'], ["A'B", 'Q1'], ["AB'", 'Q2'], ['AB', 'Q3']]))])]} />`),
        page(html`
          <${H2}>${t('4-to-16 from five 2-to-4', 'الـ {{4-to-16}} من خمسة {{2-to-4}}')}</${H2}>
          <${Prob} id="p-d16" tabs=${[
            Fq('24/25', '2024/25', 'Q2.2 (10 marks), Sheet 2 Q2', 'Construct a 4-to-16-line decoder using 2-to-4-line decoders with enable and other gates.', [
              st('A and B choose <b>which</b> decoder is enabled. C and D enter all four and choose the output.', 'الـ A و B بيختاروا <b>أنهي</b> decoder يشتغل. والـ C و D داخلين على الأربعة وبيختاروا الخرج.', L => dec16(L)),
              st('Test it with 1001: AB = 10 enables decoder 2, CD = 01 is its second output, D9.', 'جرّب {{1001}}: الـ {{AB = 10}} يشغّل decoder 2، والـ {{CD = 01}} تاني خرج فيه، يعني D9.')])]} />
          <${Hand}>${t('4 + 1 = five small decoders', 'أربعة وواحد يعني خمس decoders')}</${Hand}>`),
        page(html`
          <${H2}>${t('Full adder from a decoder', 'الـ full adder من decoder')}</${H2}>
          ${ex(t('Final 2023/24 T2 · Q3.2 (10 marks), Sheet 2 Q1', 'فاينل {{2023/24 T2 · Q3.2}} بـ 10 درجات، و {{Sheet 2 Q1}}'), ['<bdi dir="ltr">Implement a full adder using decoder and other gates.</bdi>'], true)}
          <${Fill} id="f-fa" blocks=${[0, 4].map(a => ({ cols: 'repeat(3, 26px) repeat(2, 34px)', head: ['A', 'B', 'C', 'S', 'Co'], rows: [0, 1, 2, 3].map(i => [...bin(a + i, 3)].concat([{ a: FA[a + i][0] }, { a: FA[a + i][1] }])) }))} />
          <${Box} kind="brain">${S('Read the S column. Which rows go to its OR gate?', 'بص على عمود S. أنهي صفوف تدخل على الـ OR بتاعته؟')}
            <${Reveal} id="b-fa">${S('Rows 1, 2, 4 and 7. For Cout: 3, 5, 6 and 7. The drawing is on the next page.', 'الصفوف 1 و 2 و 4 و 7. ولـ Cout الصفوف 3 و 5 و 6 و 7. والرسم في الصفحة اللي بعدها.')}</${Reveal}></${Box}>`),
        page(html`
          <${H2}>${t('The drawing: decoder and two ORs', 'الرسم: decoder واتنين OR')}</${H2}>
          <${Lok} h=${208} draw=${decAdder} />
          ${ex(null, ['S = Σ(1, 2, 4, 7)', 'Cout = Σ(3, 5, 6, 7)'], true)}
          ${p('Output 0 is not used. A dot means two wires are joined; lines that only cross are not.', 'الخرج 0 مش مستخدم. والنقطة يعني سلكين متوصلين، واللي بيعدّوا فوق بعض من غير نقطة مش متوصلين.')}
          <${Hand}>${t('any function of 3 inputs: same decoder, another OR', 'أي function من 3 مدخلات: نفس الـ decoder و OR تانية')}</${Hand}>`),

        page(html`
          <${H2}>${t('12. Prove what a NAND circuit does', 'المسألة 12: أثبت دايرة الـ NAND بتعمل إيه')}</${H2}>
          <${Prob} id="p-nand" tabs=${[
            Fq(t('Summer', 'صيفي'), '2022/23 S', 'Q3.2 (10 marks)', '(a) One NAND with both inputs joined to A. (b) A into both inputs of a NAND, B into both inputs of another, both outputs into a third NAND. Show that (a) acts as NOT and (b) as OR.', [
              st('(a) Both inputs are A.', 'الدايرة الأولى: المدخلين A.', "(A . A)' = <b>A'</b>"),
              st('(b) The first two NANDs are circuit (a). A column for every gate:', 'الدايرة التانية: أول اتنين NAND زي الأولى. اعمل عمود لكل gate:', L => html`<${L.TruthTable} vars=${['A', 'B']} cols=${[{ h: "A'", f: "A'" }, { h: "B'", f: "B'" }, { h: 'X', f: "(A'B')'" }]} small=${true} />`),
              st('0 1 1 1 is the OR table. By algebra:', 'العمود {{0 1 1 1}} هو جدول الـ OR. وبالجبر:', "(A'B')' = A'' + B'' = <b>A + B</b>")])]} />`),

        page(html`
          <${H1}>${t('13. Draw Q under the clock', 'المسألة 13: ارسم Q تحت الـ clock')}</${H1}>
          <div className="hf-logicF-meth hf-in"><ol>${(A ? ['اكتب افتراضك: أنهي edge، و Q بدأت بكام.', 'انزل بخط من <b>كل edge</b>.', 'اقرا المدخلات <b>عند الخط بس</b>، واكتبهم في جدول.', 'طبّق جدول الـ flip-flop، يعني الـ Q الجديدة من المدخلات و Q القديمة.', 'ارسم Q: بتتغير <b>على الخطوط بس</b>.', 'لو latch: انسخ D طول ما الـ clock عالية.'] : ['Write what you assume: which edge, and the first Q.', 'Drop a line at <b>every active edge</b>.', 'Read the inputs <b>on the line only</b>; put them in a table.', 'Use the flip-flop’s table: new Q from the inputs and the old Q.', 'Draw Q: it moves <b>only on the lines</b>.', 'A latch: copy D all the time the clock is HIGH.']).map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol></div>
          <${TB} head=${true} cols="1fr 1fr 1fr" rows=${[['D', 'T ‡', 'JK'], [t('Q = D', 'Q = D'), t('1 toggles<br/>0 holds', 'الواحد يقلب<br/>والصفر ثابت'), t('10 set, 01 reset<br/>11 toggle, 00 hold', 'الـ {{10}} set والـ {{01}} reset<br/>الـ {{11}} toggle والـ {{00}} ثابت')]]} />
          <${Talk} who="clock">${X('What A and B do between my edges is none of your business.', 'اللي A و B بيعملوه بين الـ edges بتاعتي مالكش دعوة بيه.')}</${Talk}>`),
        page(html`
          <${H2}>${t('Three flip-flops, one clock', 'تلات flip-flops و clock واحدة')}</${H2}>
          ${S('<b>Final 2024/25 Q3.1 (15 marks), Sheet 2 Q3.</b> A goes to D, T and J; B to K. Q = 0 at first. Tap Q after each edge.', '<b>فاينل {{2024/25 Q3.1}} بـ 15 درجة، و {{Sheet 2 Q3}}.</b> الـ A داخل على D و T و J، والـ B على K. و Q بدأت بصفر.')}
          <${Wave} id="w-24" w=${W24} />`),
        page(html`
          <${H2}>${t('S-R flip-flop, rising edge', 'الـ S-R على الـ rising edge')}</${H2}>
          ${S('<b>Final 2023/24 T2 Q2.2 (5 marks).</b> Use ? for the invalid state.', '<b>فاينل {{2023/24 T2 Q2.2}} بـ 5 درجات.</b> حط ? للحالة الـ invalid.')}
          <${Wave} id="w-sr" w=${W23r} note=${t('S = R = 1 at edges 2 and 4: write "invalid" and hatch Q there until edge 3 resets it and edge 5 sets it. Here S and R rise exactly at edges 3, 4 and 7; we read the new value.', 'عند 2 و 4 الـ {{S = R = 1}}: اكتب invalid وظلل Q لحد ما 3 يعمل reset و 5 يعمل set. وهنا المدخلات بتطلع بالظبط عند 3 و 4 و 7، وقرينا القيمة الجديدة.')} />`),
        page(html`
          <${H2}>${t('The same drawing, falling edge', 'نفس الرسمة على الـ falling edge')}</${H2}>
          ${S('The paper does <b>not</b> say which edge. On the falling edge S = R = 1 never comes.', 'الورقة <b>مش كاتبة</b> أنهي edge. وعلى الـ falling edge الـ {{S = R = 1}} مابتحصلش.')}
          <${Wave} id="w-sf" w=${W23f} />
          <${Hand} red=${true}>${t('write "rising edge" or "falling edge" first', 'اكتب الأول إنت شغال على أنهي edge')}</${Hand}>`),
        page(html`
          <${H2}>${t('D latch against D flip-flop', 'الـ D latch قصاد الـ D flip-flop')}</${H2}>
          ${S('<b>Final 2022/23 T2 Q3.2 (10 marks).</b> The printed solution leaves it empty.', '<b>فاينل {{2022/23 T2 Q3.2}} بـ 10 درجات.</b> والحل المطبوع سايبها فاضية.')}
          <${LatchFlop} id="w-lf" />`),

        page(html`
          <${H2}>${t('14. One flip-flop from another', 'المسألة 14: flip-flop من التاني')}</${H2}>
          <${Prob} id="p-conv" tabs=${[
            Fq('D, JK', '2024/25', 'Q3.2 (5 marks), Sheet 2 Q5', 'Construct D flip flop using JK flip flop.', [
              st('What must J and K be, to give Q the value of D?', 'الـ J والـ K يبقوا إيه عشان Q تاخد قيمة D؟', 'D Q | next | J K\n0 0 |  0   | 0 X\n0 1 |  0   | X 1\n1 0 |  1   | 1 X\n1 1 |  1   | X 0'),
              st('So J = D and K = D\'.', 'يبقى {{J = D}} و {{K = D\'}}.', ffrom('J', 'K', true, 'D'))]),
            Fq('D, RS', 'Sheet 2', 'Q4', 'D flip-flop using an RS flip-flop.', [
              st('Set when D = 1, reset when D = 0: S = D, R = D\'. S = R = 1 never happens.', 'الـ set لما {{D = 1}} والـ reset لما {{D = 0}}: يعني {{S = D}} و {{R = D\'}}. والـ invalid عمرها ما تحصل.', ffrom('S', 'R', true, 'D'))]),
            Fq('T, JK', 'Sheet 2', 'Q6', 'T flip-flop using a JK flip-flop.', [
              st('T = 0: J = K = 0 holds. T = 1: J = K = 1 toggles. So J = K = T, no inverter. ‡', 'لما {{T = 0}} الاتنين بصفر فثابت، ولما {{T = 1}} الاتنين بواحد فبيقلب. يبقى {{J = K = T}} من غير inverter. ‡', ffrom('J', 'K', false, 'T'))])]} />`),

        /* ── traps and showdowns ── */
        page(html`
          <${H1}>${t('One word turns it false', 'كلمة واحدة تقلبها غلط')}</${H1}>
          <${TB} head=${true} cols="1fr 1fr" rows=${[[t('True', 'صح'), t('The false twin in the papers', 'التوأم الغلط في الامتحانات')],
            ['TTL consumes <b>more</b> power than CMOS', 'TTL consumes <b>less</b> power'], ['Intrusion alarm: <b>OR</b> gate', 'Intrusion alarm: <b>AND</b> gate'], ['XOR is <b>1</b> if the inputs are opposite', 'XOR is <b>0</b> if the inputs are opposite'], ['8 inputs: <b>3</b> selection lines', '1-to-8 MUX: <b>2</b> selection lines'], ['D <b>latch</b>: clock level', 'D latch: <b>edge</b> triggered'], ['<b>Serial</b> over long distances', '<b>Parallel</b> over long distances'], ['3 variables: <b>eight</b> cells', '3 variables: <b>six</b> cells'], ['Sign bit: <b>left</b>most', 'Sign bit: <b>right</b> most']]} />
          <${Talk} who="lens">${X('Read the sentence to its <b>last word</b> before you tick.', 'اقرا الجملة <b>لآخر كلمة</b> قبل ما تعلّم.')}</${Talk}>`, t('Traps and showdowns', 'فخاخ ومواجهات')),
        page(html`
          <${Fireside} sub=${t('Tonight: the Adder (L6) and the Flip-flop (L8).', 'الليلة: الـ Adder والـ Flip-flop.')} />
          <${Chat} names=${['Adder', 'Flip-flop']} lines=${A ? [
            [0, 'اديني المدخلات، أدّيك الخرج. من غير أسرار.'], [1, 'وأنا لازم أعرف كنت إيه <b>قبل كده</b>.'],
            [0, 'يعني عندك memory؟ أنا لأ.'], [1, 'عشان كده اسمك combinational وأنا sequential.'],
            [0, 'أنا بتغير أول ما مدخل يتغير.'], [1, 'وأنا بستنى <b>الـ edge</b>.'],
            [0, 'وعيلتي: MUX و decoder و encoder.'], [1, 'وعيلتي: register و counter.'],
            [0, 'بترسمني بـ truth table.'], [1, 'وأنا بجدول فيه عمود زيادة: <b>Q القديمة</b>.']
          ] : [
            [0, 'Give me the inputs and I give you the output. No secrets.'], [1, 'I need to know what I was <b>before</b>.'],
            [0, 'So you have memory? I have none.'], [1, 'That is why you are combinational and I am sequential.'],
            [0, 'I change as soon as an input changes.'], [1, 'I wait for the <b>edge</b>.'],
            [0, 'My family: MUX, decoder, encoder.'], [1, 'My family: register, counter.'],
            [0, 'A truth table describes me.'], [1, 'Mine needs one more column: the <b>old Q</b>.']
          ]} />`),
        page(html`
          <${Interview} title=${t('Algebra (L4) and K-map (L5)', 'الجبر والـ K-map')} sub=${t('Who gives the simplest answer?', 'مين بيطلع أبسط إجابة؟')} lines=${(A ? [
            ['المذيع', 'الاتنين بتبسّطوا. إيه الفرق؟'],
            ['الجبر', 'أنا بشتغل بالقواعد خطوة خطوة، ولأي عدد متغيرات. بس ممكن توقف ومتعرفش إنك لسه ماخلصتش.'],
            ['الـ K-map', 'أنا <b>بشوف</b> الإجابة. لو كل المجموعات أكبر ما يمكن يبقى خلصت. بس بعد 4 متغيرات بتعب.'],
            ['المذيع', 'وفي الحقيقة بتعملوا إيه؟'],
            ['الـ K-map', 'نفس الحاجة! كل خليتين جيران هما {{BC + BC\' = B}} من عنده.'],
            ['المذيع', 'والطالب في الامتحان؟'],
            ['الجبر', 'لو السؤال "simplify" يكتبني أنا ومعايا <b>اسم القاعدة</b>، ويراجع بيها. ولو "design" يبقى هي.']
          ] : [
            ['Head First', 'You both simplify. What is the difference?'],
            ['Algebra', 'I use rules, step by step, for any number of variables. But you can stop too early and not know it.'],
            ['K-map', 'I let you <b>see</b> the answer. All groups as large as possible? Finished. After four variables I get tired.'],
            ['Head First', 'And what do you really do?'],
            ['K-map', 'The same thing! Two neighbouring cells are his BC + BC\' = B.'],
            ['Head First', 'And in the exam?'],
            ['Algebra', '"Simplify": write me, with the <b>name of the rule</b>, and check with her. "Design": use her.']
          ]).map(x => x.map(fm))} />`),
        page(html`
          <${H2}>${t('Who am I? The whole course', 'أنا مين؟ المادة كلها')}</${H2}>
          <${Match} id="who" left=${['XNOR', 'DEMUX', 'Parity bit', 'Minterm', 'Clock', 'Half-adder', 'CMOS']}
            right=${A ? ['بوزّع خط واحد على كذا خرج', 'ضرب بيبقى 1 في صف واحد', 'توقيت من غير معلومات', 'بـ 1 لما المدخلين زي بعض', 'مابقبلش carry داخل', 'power أقل ومعايا FET', 'بخلي عدد الوحايد زوجي أو فردي']
              : ['I send one line to many outputs', 'I am a product, 1 in one row only', 'I keep time and carry no information', 'I am 1 when both inputs agree', 'I accept no carry in', 'Less power, with field effect transistors', 'I make the number of 1s even or odd']}
            answer=${[3, 0, 6, 1, 2, 4, 5]} />`),

        /* ── exam corner ── */
        page(html`
          <${H2}>${t('Exam corner: True or False', 'ركن الامتحان: صح ولا غلط')}</${H2}>
          <${Deck} id="c-tf" qs=${list([[1, /^In positive logic/], [1, /^Sampling Rate/], [3, /^A Seat Belt Alarm System is/], [6, /^A combinational logic circuit has/], [4, /^DeMorgan’s first/], [9, /^TTL consumes less/], [6, /^A half-adder has a carry/], [2, /^CRC code/], [7, /^A multiplexer selects/], [8, /^D flip-flop called/], [1, /^The power supply/], [3, /^A NAND gate can be/], [2, /^The 1’s complement of/], [1, /^The quality of an analog/], [2, /^An error in a given code/], [1, /^Signal Generators/]])} />
          <${Grow} />
          <${Hand}>${t('sixteen of the doctors’ sentences', 'ستاشر جملة من جمل الدكاترة')}</${Hand}>`, t('Exam corner', 'ركن الامتحان')),
        page(html`
          <${H2}>${t('Exam corner: choices', 'ركن الامتحان: الاختياري')}</${H2}>
          <${Deck} id="c-mc" qs=${list([[1, /period is five times/], [6, /^Examples of combinational/], [4, /not a valid rule/], [7, /best suited for parity/], [9, /lowest power/], [3, /^The output of an AND gate with inputs/], [8, /^J-K flip-flop is SET/], [2, /^A parity check usually/], [1, /^The FPGA is a/], [4, /make the product term/], [2, /written in octal/], [6, /^A 4-bit parallel adder/], [7, /^In general, a multiplexer/], [4, /^The Boolean expression A\+AB/]])} />`),

        /* ── a full mock, ours ── */
        page(html`
          <${H1}>${t('A full mock (ours)', 'فاينل تجريبي (عندنا)')}</${H1}>
          ${p('We wrote it on the shape of final 2024/25: <b>2 hours, 60 marks, three questions</b>. New numbers, the same types. It is not a prediction.', 'كتبناه على شكل فاينل {{2024/25}}: <b>ساعتين و 60 درجة وتلات أسئلة</b>. أرقام جديدة ونفس الأنواع. ومش توقع للامتحان.')}
          <${TB} head=${true} cols="50px 1fr 58px" rows=${[['', t('What', 'المطلوب'), t('Marks', 'درجات')], ['Q1 A', t('10 True or False', '10 صح وغلط'), '10'], ['Q1 B', t('10 choices', '10 اختياري'), '10'], ['Q2.1', t('Design from words', 'تصميم من كلام'), '15'], ['Q2.2', t('Simplify', 'تبسيط'), '5'], ['Q3.1', 'MUX 4:1', '10'], ['Q3.2', t('Three flip-flops', 'تلات flip-flops'), '10']]} />
          <${Box} kind="pencil">${S('Take real paper and a clock. Do all of it, and only then open the answers on these pages.', 'هات ورق بجد وساعة. حل كله، وبعدين بس افتح الإجابات في الصفحات دي.')}</${Box}>
          <${Hand}>${t('our split of the marks', 'تقسيم الدرجات من عندنا')}</${Hand}>`, t('Mock final (ours)', 'فاينل تجريبي (من عندنا)')),
        page(html`
          <${H2}>${t('Mock Q1 A, 1 to 5', 'التجريبي: صح وغلط من 1 لـ 5')}</${H2}>
          <${Sort} id="k-a1" bins=${[['T', 'True'], ['F', 'False']]} items=${[['1. A clock of 200 kHz has a period of 5 µs.', 0], ['2. The leftmost bit of a signed binary number is the sign bit.', 0], ['3. A seat belt alarm system is an application of the OR gate.', 1], ['4. The complement of a sum of variables equals the product of their complements.', 0], ['5. A full adder adds two bits and produces three outputs.', 1]]} />
          <${Reveal} id="k-a1r" label=${t('Show the reasons', 'ورّيني الأسباب')}>${kn(['<b>1</b>: 1 / 200,000 s = 5 µs.', '<b>2</b>: 0 positive, 1 negative.', '<b>3</b>: all three conditions are needed: AND.', '<b>4</b>: DeMorgan’s second theorem.', '<b>5</b>: three bits, two outputs.'], ['رقم <b>1</b>: {{1 / 200,000 s = 5 µs}}.', 'رقم <b>2</b>: الصفر موجب والواحد سالب.', 'رقم <b>3</b>: لازم التلات شروط، يعني AND.', 'رقم <b>4</b>: دي نظرية DeMorgan التانية.', 'رقم <b>5</b>: تلات bits وخرجين.'])}</${Reveal}>`),
        page(html`
          <${H2}>${t('Mock Q1 A, 6 to 10', 'التجريبي: صح وغلط من 6 لـ 10')}</${H2}>
          <${Sort} id="k-a2" bins=${[['T', 'True'], ['F', 'False']]} items=${[['6. A multiplexer with 16 data inputs needs 4 select lines.', 0], ['7. A D latch changes its output only at the rising edge.', 1], ['8. A J-K flip-flop toggles when J = 1 and K = 1.', 0], ['9. CMOS consumes more power than TTL.', 1], ['10. The columns of a Karnaugh map are labelled 00, 01, 10, 11.', 1]]} />
          <${Reveal} id="k-a2r" label=${t('Show the reasons', 'ورّيني الأسباب')}>${kn(['<b>6</b>: 2<sup>4</sup> = 16.', '<b>7</b>: all the time the clock level is 1.', '<b>8</b>: both inputs 1, Q becomes its opposite.', '<b>9</b>: less power.', '<b>10</b>: Gray code: 00, 01, 11, 10.'], ['رقم <b>6</b>: {{2<sup>4</sup> = 16}}.', 'رقم <b>7</b>: طول ما الـ clock بـ 1.', 'رقم <b>8</b>: الاتنين بـ 1 يبقى Q بتتقلب.', 'رقم <b>9</b>: الـ power أقل.', 'رقم <b>10</b>: الترتيب Gray: {{00, 01, 11, 10}}.'])}</${Reveal}>`),
        ...[[0, 3], [3, 6], [6, 10]].map(([a, b], x) => page(html`
          <${H2}>${t(`Mock Q1 B, ${a + 1} to ${b}`, `التجريبي: اختياري من ${a + 1} لـ ${b}`)}</${H2}>
          <${Rapid} from=${a} id=${'k-b' + x} qs=${MOCK.slice(a, b)} cols=${MOCK.slice(a, b).map(g => wide(g[0]))} />
          <${Grow} />
          ${x === 0 ? html`<${Hand}>${t('our questions, not the doctors’', 'أسئلة من عندنا مش من الدكاترة')}</${Hand}>` : null}`)),
        page(html`<${H2}>${t('Mock Q2.1: design (15)', 'التجريبي: التصميم (15)')}</${H2}>
          ${des('k-des', 'mock', null, 'Q2.1 (15 marks)', 'ABCD is a 4-bit number, A is the MSB. The output Y is 1 when the number is less than 3 or greater than 12. Truth table, K-map, equation, circuit.',
            ['Rows 0, 1, 2 and 13, 14, 15. 3 and 12 are <b>out</b>.', 'Check each pair in the map: only one letter may change inside it.', 'Our marks: table 5, K-map 4, equation 3, circuit 3.'], ['الصفوف 0 و 1 و 2، و 13 و 14 و 15. الـ 3 والـ 12 <b>بره</b>.', 'راجع كل خليتين في مجموعة: حرف واحد بس اللي بيتغير.', 'الدرجات من عندنا: الجدول 5، والـ K-map 4، والمعادلة 3، والدايرة 3.'], 'Four inverters (one for each letter), four 3-input ANDs and one 4-input OR.', 'أربع inverters، واحد لكل حرف، وأربعة AND بتلاتة، و OR بأربعة.')}`),
        page(html`
          <${H2}>${t('Mock Q2.2 (5) and Q3.1 (10)', 'التجريبي: Q2.2 (5) و Q3.1 (10)')}</${H2}>
          <${Prob} id="k-mid" tabs=${[
            Object.assign(V("Simplify, and name the rules: F = (A + B')' + AB + A'BC", [
              st('DeMorgan, then (B\')\' = B.', 'نطبّق DeMorgan، وبعدين {{(B\')\' = B}}.', "A'B + AB + A'BC"),
              st("Absorb: A'B + A'BC = A'B.", "البلع: {{A'B + A'BC = A'B}}.", "A'B + AB"),
              st("Factor; A' + A = 1.", "عامل مشترك، و {{A' + A = 1}}.", "B(A' + A) = <b>B</b>")], 'Q2.2'), { from: t('Our mock · Q2.2 (5 marks)', 'الفاينل التجريبي، {{Q2.2}} بـ 5 درجات') }),
            Object.assign(V('Implement with a multiplexer 4:1, A and B on the select lines: F(A,B,C,D) = Σ(1, 3, 4, 6, 11, 12, 13)', [
              st('Four groups of four rows.', 'أربع مجموعات، كل واحدة أربع صفوف.', "AB = 00: 1, 3    D0 = D\nAB = 01: 4, 6    D1 = D'\nAB = 10: 11      D2 = CD\nAB = 11: 12, 13  D3 = C'"),
              st('Draw it. CD needs one AND gate; C\' and D\' one inverter each.', 'ارسمها. الـ CD محتاجة AND، والـ {{C\'}} والـ {{D\'}} كل واحد inverter.', mux4(['D', "D'", 'CD', "C'"]))], 'Q3.1'), { from: t('Our mock · Q3.1 (10 marks)', 'الفاينل التجريبي، {{Q3.1}} بـ 10 درجات') })]} />`),
        page(html`
          <${H2}>${t('Mock Q3.2: draw the outputs (10)', 'التجريبي: ارسم الخرج (10)')}</${H2}>
          ${S('Rising edge, Q = 0 at the start. A goes to D, T and J; B goes to K.', 'الشغل على الـ rising edge و Q بدأت بصفر. الـ A على D و T و J، والـ B على K.')}
          <${Wave} id="k-w" w=${WM} />`),

        /* ── exam day, bullets, end ── */
        page(html`
          <${H2}>${t('Exam day: 120 minutes, 60 marks', 'يوم الامتحان: 120 دقيقة و 60 درجة')}</${H2}>
          ${p('Our plan, on the shape 20 + 20 + 20: about two minutes a mark.', 'خطة من عندنا على شكل {{⁦20 + 20 + 20⁩}}: حوالي دقيقتين للدرجة.')}
          <div className="hf-logicF-plan hf-in">${(A ? [
            ['{{0–25}}', '<b>السؤال الأول (20)</b>: دقيقة للسؤال. اقرا لآخر كلمة.'],
            ['{{25–65}}', '<b>التصميم والتبسيط (20)</b>: الجدول الأول، وراجعه قبل الـ K-map.'],
            ['{{65–105}}', '<b>الـ blocks والموجات (20)</b>: اكتب الجدول قبل الرسم.'],
            ['{{105–120}}', '<b>مراجعة</b>: جرّب صفين من الجدول في المعادلة.']
          ] : [
            ['0–25', '<b>Question 1 (20)</b>: about a minute each. Read to the last word.'],
            ['25–65', '<b>Design and simplify (20)</b>: the table first; check it before the K-map.'],
            ['65–105', '<b>Blocks and waveforms (20)</b>: write the table before you draw.'],
            ['105–120', '<b>Review</b>: put two rows of the table into your equation.']
          ]).map((r, i) => html`<div key=${i}><b className="m" style=${{ fontSize: '13.5px' }}>${T(r[0])}</b><p>${T(r[1])}</p></div>`)}</div>
          ${kn(['Column order <b>00, 01, 11, 10</b>?', 'All four parts of the design on the page?', 'The last carry written in the sum?', 'Units: µs, kHz, KB?', 'Which edge, and the first Q, written down?'], ['ترتيب الأعمدة <b>{{00, 01, 11, 10}}</b>؟', 'الأربع أجزاء بتوع التصميم موجودين؟', 'آخر carry مكتوب في الناتج؟', 'الوحدات: {{µs}} و {{kHz}} و {{KB}}؟', 'كتبت أنهي edge و Q بدأت بكام؟'])}`, t('Exam day', 'يوم الامتحان')),
        page(html`
          <${Bullets} items=${(A ? [
            'التردد {{f = 1/T}}، والـ duty cycle هو {{tw / T}}. والـ serial عدد الـ bits في الـ bit time.',
            'ملف الصوت: rate في الثواني في الـ resolution، على 8، على 1024.',
            'الـ {{2’s complement}}: اقلب وزود 1. والناتج السالب اقراه بنفس الطريقة.',
            'الـ BCD: زود {{0110}} لو فوق 9 أو طلع carry ‡.',
            'الحزام AND، والسرقة OR، والعطل XOR.',
            'مقلوب الضرب جمع، ومقلوب الجمع ضرب. و {{A + A\'B = A + B}}.',
            'التصميم: جدول، K-map، معادلة، دايرة.',
            'المجموعات أكبر ما يمكن، والحواف جيران.'
          ] : [
            'f = 1/T; duty cycle = tw / T; serial time = bits × bit time.',
            'Audio file: rate × seconds × resolution, / 8, / 1024.',
            '2’s complement: invert, + 1. Read a negative result the same way.',
            'BCD: add 0110 if a group is over 9 or gives a carry ‡.',
            'Seat belt AND, intrusion OR, failure XOR.',
            'Complement of a product is a sum, of a sum a product. A + A\'B = A + B.',
            'Design: table, K-map, equation, circuit.',
            'Groups as large as possible; the edges touch.'
          ]).map(fm)} />`, t('Bullet points', 'الخلاصة')),
        page(html`
          <${Bullets} items=${(A ? [
            'الـ combinational من غير memory، والـ sequential فيها flip-flop أو register أو counter.',
            'الـ {{n-bit adder}} بيجمع رقمين n bits. والطرح: الـ carry الأول بـ 1.',
            'التساوي: XNOR لكل زوج وبعدها AND.',
            'الـ MUX من كتير لواحد، والـ DEMUX هو data distributor.',
            'الـ full adder: الـ {{S = Σ(1,2,4,7)}} والـ {{Cout = Σ(3,5,6,7)}}.',
            'الـ latch بالـ level والـ flip-flop بالـ edge. والـ SR ليه 3 حالات صالحة.',
            'الـ D من JK: {{J = D}} و {{K = D\'}}.',
            'الـ TTL فيه BJT، و power أكتر وأبطأ. والـ CMOS فيه FET، و power أقل وأسرع.'
          ] : [
            'Combinational: no memory. Sequential: flip-flop, register, counter.',
            'An n-bit adder adds two n-bit numbers. Subtract: first carry = 1.',
            'Equal: XNOR for each pair, then AND.',
            'MUX: many to one. DEMUX = data distributor.',
            'Full adder: S = Σ(1,2,4,7), Cout = Σ(3,5,6,7).',
            'Latch: level. Flip-flop: edge. SR has 3 valid states.',
            'D from JK: J = D, K = D\'.',
            'TTL: BJT, more power, low speed. CMOS: FET, less power, faster.'
          ]).map(fm)} />`),
        { el: html`
          <div className="hf-end">
            <${H1}>${t('You made it through the whole course!', 'خلّصت المادة كلها!')}</${H1}>
            <${Talk} who="table">${t('Fill me, map me, draw me. You can do it now.', 'املاني، وحطني في K-map، وارسمني. إنت بقيت تعرف.')}</${Talk}>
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
