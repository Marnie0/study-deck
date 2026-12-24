// Head First final revision for Analysis of Algorithms (built on hf.js), English + Egyptian Arabic, same pages in both.
// The whole course in one book, built around the four finals: a self-rating, a course map, the anatomy of the papers, the marks of every written problem, a hot list counted
// from the papers, the lectures in the order the finals weigh them, then the written problems type by type (the exam's own problems, solved by the reader or opened step by step,
// and variants with new numbers marked as ours), the traps, an exam corner, and a full mock with worked answers (ours). Traces, tables, codes and totals are computed, not typed.
// ‡ marks a fact that is not in the class files or a printed mistake put right. The papers have no official key.
(function () {
  const H = window.HF; H.chapters.algo = H.chapters.algo || {};
  const { html } = H.K; const { useState, useEffect } = React; const calm = H.K.calm;
  const useAr = () => H.K.useKit().lang === 'ar';
  // {{n + 1}} = a short piece that keeps its own left-to-right order inside an Arabic line
  const fm = s => typeof s === 'string' ? s.replace(/\{\{(.+?)\}\}/g, '<bdi dir="ltr" style="white-space:nowrap">$1</bdi>') : s;
  const T = s => H.K.T(fm(s));
  const tt = (ar, en, a) => fm(ar ? a : en);

  if (!document.getElementById('hf-css-algoF')) {
    const s = document.createElement('style'); s.id = 'hf-css-algoF';
    s.textContent = `
.hfb{ --algoF-1:#2563EB; --algoF-2:#7C3AED; --algoF-3:#0E8F62; --algoF-4:#C26A06; }
@media (prefers-color-scheme: dark){ :root:not([data-theme="light"]) .hfb{ --algoF-1:#82A8FF; --algoF-2:#BC9BF7; --algoF-3:#55D3A6; --algoF-4:#F5B358; } }
:root[data-theme="dark"] .hfb{ --algoF-1:#82A8FF; --algoF-2:#BC9BF7; --algoF-3:#55D3A6; --algoF-4:#F5B358; }
.hfb .hf-algoF-src{ font:700 13px/1.2 var(--body); color:var(--graphite); margin:0; }
.hfb .hf-algoF-rd{ display:grid; gap:2px; }
.hfb .hf-algoF-rd .rw{ display:grid; grid-template-columns:24px 1fr auto; gap:7px; align-items:center; padding:1px 0; border-bottom:1px dotted var(--faint); }
.hfb .hf-algoF-n{ width:23px; height:23px; border-radius:50%; display:inline-grid; place-items:center; font:800 13px/1 var(--body); color:var(--paper); flex:none; }
.hfb .hf-algoF-g1{ background:var(--algoF-1); } .hfb .hf-algoF-g2{ background:var(--algoF-2); } .hfb .hf-algoF-g3{ background:var(--algoF-3); } .hfb .hf-algoF-g4{ background:var(--algoF-4); }
.hfb .hf-algoF-rd .nm{ font:600 13.5px/1.2 var(--body); color:var(--ink); }
.hfb .hf-algoF-rd .bt{ display:flex; gap:3px; }
.hfb .hf-algoF-rd .bt button{ font:700 13px/1 var(--body); height:24px; padding:0 7px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-algoF-rd .bt button.k0[aria-pressed="true"]{ background:var(--hf-red); border-color:var(--hf-red); color:var(--paper); }
.hfb .hf-algoF-rd .bt button.k1[aria-pressed="true"]{ background:var(--algoF-4); border-color:var(--algoF-4); color:var(--paper); }
.hfb .hf-algoF-rd .bt button.k2[aria-pressed="true"]{ background:var(--ok); border-color:var(--ok); color:var(--paper); }
.hfb .hf-algoF-steps{ display:grid; gap:4px; }
.hfb .hf-algoF-steps p{ margin:0; display:grid; grid-template-columns:22px 1fr; gap:7px; font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-algoF-steps p > b:first-child{ font:800 15px/1.2 var(--body); color:var(--hf-k); }
.hfb .hf-algoF-map{ position:relative; height:226px; }
.hfb .hf-algoF-map svg{ position:absolute; left:0; top:0; width:100%; height:100%; overflow:visible; }
.hfb .hf-algoF-stop{ position:absolute; transform:translateX(-50%); width:80px; display:flex; flex-direction:column; align-items:center; gap:3px; background:none; border:0; padding:0; cursor:pointer; color:var(--ink); }
.hfb .hf-algoF-stop .hf-algoF-n{ width:31px; height:31px; font-size:14.5px; border:3px solid var(--paper); box-shadow:0 0 0 2px var(--hf-line); transition:transform .25s; }
.hfb .hf-algoF-stop.on .hf-algoF-n{ transform:scale(1.2); box-shadow:0 0 0 3px var(--hf-line); }
@keyframes hf-algoF-pulse{ 50%{ box-shadow:0 0 0 7px color-mix(in srgb, var(--hf-k) 25%, transparent); } }
.hfb .hf-algoF-stop > span:last-child{ font:600 13px/1.12 var(--body); text-align:center; }
.hfb .hf-algoF-stop.on > span:last-child{ font-weight:800; }
.hfb .hf-algoF-card{ border:2px solid var(--hf-line); border-radius:9px; padding:8px 10px; height:158px; overflow:hidden; background:var(--paper); box-shadow:4px 4px 0 var(--hf-grey2); }
.hfb .hf-algoF-card .hd{ display:flex; align-items:center; gap:7px; margin:0 0 4px; font:800 15px/1.15 var(--body); color:var(--ink); }
.hfb .hf-algoF-card .lb{ font:700 13px/1.2 var(--body); text-transform:uppercase; letter-spacing:.05em; color:var(--graphite); margin:0; }
.hfb .hf-algoF-card .tx{ font-size:14px; line-height:1.33; margin:2px 0 0; color:var(--ink); }
.hfb .hf-algoF-card .pp{ font:700 13px/1.2 var(--body); color:var(--hf-k); margin:4px 0 0; }
.hfb .hf-algoF-legend{ display:flex; flex-wrap:wrap; gap:4px 10px; }
.hfb .hf-algoF-legend span{ display:inline-flex; align-items:center; gap:5px; font:600 13px/1.1 var(--body); color:var(--ink); }
.hfb .hf-algoF-legend i{ width:11px; height:11px; border-radius:50%; display:inline-block; }
.hfb .hf-algoF-tabs{ display:flex; gap:4px; flex-wrap:wrap; }
.hfb .hf-algoF-tabs button{ flex:1 1 0; min-width:0; min-height:32px; padding:3px 6px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); font:700 13px/1.1 var(--body); cursor:pointer; }
.hfb .hf-algoF-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-algoF-tabs button.dn{ border-color:var(--ok); }
.hfb .hf-algoF-dots{ display:flex; justify-content:space-between; gap:3px; padding:4px 2px; }
.hfb .hf-algoF-dots .hf-algoF-n{ opacity:.22; transition:opacity .3s, transform .3s; }
.hfb .hf-algoF-dots .hf-algoF-n.on{ opacity:1; transform:scale(1.12); }
.hfb .hf-algoF-chain{ display:grid; gap:5px; }
.hfb .hf-algoF-chain p{ margin:0; font-size:14px; line-height:1.32; color:var(--ink); padding:5px 9px; border-left:4px solid var(--hf-k); background:var(--hf-grey); border-radius:0 6px 6px 0; }
.hfb .hf-algoF-bar{ display:flex; height:30px; border:2px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-algoF-bar span{ display:grid; place-items:center; font:800 13px/1 var(--body); color:var(--paper); border-left:2px solid var(--paper); white-space:nowrap; overflow:hidden; }
.hfb .hf-algoF-bar span:first-child{ border-left:0; }
.hfb .hf-algoF-qs{ display:grid; gap:5px; }
.hfb .hf-algoF-qs > div{ display:grid; grid-template-columns:50px 1fr; gap:8px; align-items:start; border-bottom:1px dotted var(--faint); padding-bottom:4px; }
.hfb .hf-algoF-qs b.q{ font:800 14px/1.2 var(--body); color:var(--hf-k); }
.hfb .hf-algoF-qs p{ margin:0; font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-algoF-qs p small{ display:block; font-size:13px; color:var(--graphite); line-height:1.3; }
.hfb .hf-algoF-hot{ display:grid; gap:3px; }
.hfb .hf-algoF-hot > div{ display:grid; grid-template-columns:18px 1fr 118px; gap:6px; align-items:center; }
.hfb .hf-algoF-hot .r{ font:800 13px/1 var(--body); color:var(--graphite); text-align:center; }
.hfb .hf-algoF-hot .nm{ font:600 13.5px/1.15 var(--body); color:var(--ink); }
.hfb .hf-algoF-hot .nm small{ font:600 13px/1 var(--body); color:var(--graphite); margin-left:4px; }
.hfb .hf-algoF-hot .bx{ display:flex; align-items:center; gap:4px; }
.hfb .hf-algoF-hot .tr{ flex:none; width:58px; height:13px; background:var(--hf-grey2); border-radius:3px; display:flex; overflow:hidden; }
@keyframes hf-algoF-grow{ from{ transform:scaleX(0); } }
.hfb .hf-algoF-hot .v{ font:800 13px/1 var(--body); color:var(--ink); min-width:18px; }
.hfb .hf-algoF-hot .m{ font:600 13px/1 var(--body); color:var(--graphite); white-space:nowrap; }
.hfb .hf-algoF-hot .sep{ grid-column:1 / -1; border-top:1.5px dashed var(--faint); margin:2px 0; height:0; }
.hfb .hf-algoF-kn{ display:grid; gap:4px; }
.hfb .hf-algoF-kn p{ margin:0; font-size:14px; line-height:1.31; color:var(--ink); padding:3px 0 3px 9px; border-left:3px solid var(--hf-k); }
.hfb .hf-algoF-kn p b{ font-weight:700; }
.hfb .hf-algoF-kn p.ly{ border-left-style:dashed; }
.hfb .hf-algoF-chips{ display:flex; flex-wrap:wrap; gap:4px; }
.hfb .hf-algoF-chips button{ font:600 13px/1.1 var(--body); min-height:30px; padding:4px 8px; border-radius:99px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-algoF-chips button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-algoF-chips button.ok{ background:var(--ok); border-color:var(--ok); color:var(--paper); }
.hfb .hf-algoF-chips button.no{ background:var(--hf-red); border-color:var(--hf-red); color:var(--paper); }
.hfb .hf-algoF-chips button.miss{ border-color:var(--ok); border-style:dashed; }
.hfb .hf-algoF-meth{ border:2px solid var(--hf-k); border-radius:9px; padding:8px 10px; background:color-mix(in srgb, var(--hf-k) 6%, var(--paper)); }
.hfb .hf-algoF-meth h5{ margin:0 0 4px; font:800 14px/1.1 var(--body); text-transform:uppercase; letter-spacing:.06em; color:var(--hf-k); }
.hfb .hf-algoF-meth ol{ margin:0; padding-left:1.2em; }
.hfb .hf-algoF-meth li{ font-size:14px; line-height:1.32; margin:0 0 2px; color:var(--ink); }
.hfb .hf-algoF-plan{ display:grid; gap:4px; }
.hfb .hf-algoF-plan > div{ display:grid; grid-template-columns:58px 1fr; gap:8px; align-items:center; }
.hfb .hf-algoF-plan b.m{ font:800 18px/1 var(--body); color:var(--hf-k); text-align:center; border:2px solid var(--hf-k); border-radius:7px; padding:5px 0; }
.hfb .hf-algoF-plan p{ margin:0; font-size:14px; line-height:1.3; color:var(--ink); }
.hf-ar .hf-algoF-kn p{ border-left:0; border-right:3px solid var(--hf-k); padding:2px 9px 2px 0; }
.hf-ar .hf-algoF-chain p{ border-left:0; border-right:4px solid var(--hf-k); border-radius:6px 0 0 6px; }
.hf-ar .hf-algoF-hot .nm small{ margin-left:0; margin-right:4px; }
.hf-ar .hf-algoF-meth ol{ padding-left:0; padding-right:1.3em; }
@media (prefers-reduced-motion: reduce){ .hfb .hf-algoF-stop.on.pulse .hf-algoF-n, .hfb .hf-algoF-hot .tr i{ animation:none; } }
.hfb .hf-algoF-hot > div{ grid-template-columns:18px 1fr 112px; }
.hf-ar .hf-algoF-kn p, .hf-ar .hf-algoF-chain p, .hf-ar .hf-algoF-card .tx, .hf-ar .hf-algoF-qs p, .hf-ar .hf-algoF-meth li, .hf-ar .hf-algoF-plan p, .hf-ar .hf-algoF-steps p{ font-size:13.5px; line-height:1.5; }
.hfb .hf-algoF-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 6px; background:var(--paper); }
.hfb .hf-algoF-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-algoF-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; }
.hfb .hf-algoF-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-algoF-ex > p, .hf-ar .hf-algoF-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-algoF-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-algoF-tb > span{ padding:4px 7px; font-size:13.8px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); display:flex; align-items:center; }
.hfb .hf-algoF-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-algoF-tb > span.k{ background:var(--hf-grey); font-weight:600; }
.hf-ar .hf-algoF-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-algoF-rp{ display:grid; gap:6px; direction:ltr; }
.hfb .hf-algoF-rp .q{ margin:0; font:600 13.8px/1.35 var(--body); color:var(--ink); } .hfb .hf-algoF-rp .q small{ font:600 12.5px/1 var(--body); color:var(--graphite); }
.hfb .hf-algoF-rp .os{ display:grid; gap:4px; margin-top:3px; }
.hfb .hf-algoF-rp .tf{ display:grid; grid-template-columns:minmax(0,1fr) 112px; gap:8px; align-items:center; } .hfb .hf-algoF-rp .tf .os{ margin:0; }
.hfb .hf-algoF-rp .os button{ font:600 13.5px/1.2 var(--body); min-height:32px; padding:3px 4px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; min-width:0; }
.hfb .hf-algoF-rp .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-algoF-rp .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-algoF-rp .w{ margin:0; min-height:50px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-algoF-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-algoF-pb{ display:grid; gap:7px; }
.hfb .hf-algoF-ask{ border:2px solid var(--hf-line); border-radius:8px; padding:6px 10px; background:var(--hf-grey); }
.hfb .hf-algoF-ask b.pp{ display:block; font:800 13px/1.2 var(--body); color:var(--hf-k); margin-bottom:3px; }
.hfb .hf-algoF-ask p{ margin:0; font-size:14.5px; line-height:1.35; color:var(--ink); }
.hfb .hf-algoF-st{ display:grid; gap:4px; }
.hfb .hf-algoF-st > div{ display:grid; grid-template-columns:20px minmax(0,1fr); gap:7px; border-bottom:1px dotted var(--faint); padding-bottom:3px; }
.hfb .hf-algoF-st .n{ width:19px; height:19px; margin-top:1px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hfb .hf-algoF-st p{ margin:0; font-size:13.8px; line-height:1.34; color:var(--ink); }
.hf-ar .hf-algoF-ask b.pp, .hf-ar .hf-algoF-ask p, .hf-ar .hf-algoF-st p{ font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-algoF-st p{ font-size:13.5px; line-height:1.5; }
.hfb .hf-algoF-map .hf-algoF-stop{ width:78px; }
.hfb .hf-algoF-map .hf-algoF-stop{ width:98px; }
.hfb .hf-algoF-ty{ display:grid; grid-template-columns:minmax(0,1fr) repeat(8, 25px); gap:0 1px; align-items:center; }
.hfb .hf-algoF-ty b.y{ font:800 13px/1.15 var(--body); text-align:center; color:var(--graphite); padding-bottom:3px; }
.hfb .hf-algoF-ty .nm{ font:600 13.2px/1.2 var(--body); color:var(--ink); padding:4px 0; border-top:1px dotted var(--faint); }
.hfb .hf-algoF-ty i{ font:800 13px/23px var(--body); font-style:normal; text-align:center; border-radius:5px; min-height:23px; color:var(--graphite); } .hfb .hf-algoF-ty i.y{ background:var(--hf-k); color:var(--paper); }
.hf-ar .hf-algoF-ty .nm{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-algoF-f{ direction:ltr; text-align:left; font:600 13.6px/1.5 var(--mono); color:var(--ink); white-space:pre-wrap; font-variant-ligatures:none; }
.hfb .hf-algoF-big{ margin:0; text-align:center; direction:ltr; font:700 16px/1.5 var(--mono); color:var(--ink); background:var(--hf-grey); border-radius:7px; padding:7px 6px; }
.hfb .hf-algoF-gr{ display:flex; gap:14px; justify-content:center; direction:ltr; }
.hfb .hf-algoF-ft{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; direction:ltr; }
.hfb .hf-algoF-ft > *{ min-width:0; min-height:23px; padding:1px 4px; border:0; border-top:1px solid var(--hf-grey2); font:600 13.5px/1.25 var(--mono); color:var(--ink); background:var(--paper); display:grid; place-items:center; text-align:center; }
.hfb .hf-algoF-ft > .h{ background:var(--hf-line); color:var(--paper); font:800 13px/1.2 var(--body); border-top:0; }
.hfb .hf-algoF-ft > .k{ background:var(--hf-grey); }
.hfb .hf-algoF-ft > button{ cursor:pointer; color:var(--hf-hand); font-weight:800; background:color-mix(in srgb, var(--hf-hand) 9%, var(--paper)); }
.hfb .hf-algoF-ft > button.ok{ background:color-mix(in srgb, var(--ok) 17%, var(--paper)); color:var(--ok); } .hfb .hf-algoF-ft > button.no{ background:color-mix(in srgb, var(--hf-red) 14%, var(--paper)); color:var(--hf-red); }
.hfb .hf-algoF-dk{ display:grid; gap:8px; } .hfb .hf-algoF-dk .qcard{ border:2px solid var(--hf-line); border-radius:9px; min-height:84px; padding:9px 12px; display:grid; align-content:center; background:var(--paper); box-shadow:4px 4px 0 var(--hf-grey2); color:var(--ink); font:600 15.5px/1.4 var(--body); direction:ltr; text-align:left; } .hfb .hf-algoF-dk .qcard small{ display:block; font:700 12.5px/1.2 var(--body); color:var(--graphite); margin-top:5px; }
.hfb .hf-algoF-dk .os{ display:grid; gap:5px; direction:ltr; } .hfb .hf-algoF-dk .os button{ font:600 13.5px/1.25 var(--body); min-height:34px; padding:4px 8px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-algoF-dk .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-algoF-dk .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-algoF-dk .w, .hfb .hf-algoF-cap{ margin:0; min-height:58px; font-size:13.8px; line-height:1.4; color:var(--ink); border-inline-start:3px solid var(--hf-k); padding-inline-start:9px; }
.hf-ar .hf-algoF-dk .w, .hf-ar .hf-algoF-cap{ font-family:"IBM Plex Sans Arabic", var(--body); font-size:13.5px; line-height:1.55; }
.hfb .hf-algoF-dt{ display:flex; gap:3px; direction:ltr; } .hfb .hf-algoF-dt i{ flex:1; height:7px; border-radius:3px; background:var(--hf-grey2); } .hfb .hf-algoF-dt i.ok{ background:var(--ok); } .hfb .hf-algoF-dt i.no{ background:var(--hf-red); } .hfb .hf-algoF-dt i.cur{ outline:2px solid var(--hf-line); }
.hfb .hf-algoF-ty{ grid-template-columns:minmax(0,1fr) repeat(4, 40px) 34px; gap:0 2px; } .hfb .hf-algoF-ty .nm{ padding:3px 0; }
.hfb .hf-algoF-gm{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:7px; background:var(--paper); }
.hfb .hf-algoF-cl{ display:grid; gap:3px; direction:ltr; } .hfb .hf-algoF-cl button{ min-width:0; min-height:36px; padding:0; font:700 15px/1 var(--mono); border:1.5px solid var(--hf-line); border-radius:6px; background:var(--paper); color:var(--ink); cursor:pointer; opacity:1; }
.hfb .hf-algoF-cl button:disabled{ cursor:default; } .hfb .hf-algoF-cl button.dn{ background:color-mix(in srgb, var(--ok) 15%, var(--paper)); border-color:var(--ok); } .hfb .hf-algoF-cl button.cur{ background:var(--hf-line); color:var(--paper); } .hfb .hf-algoF-cl button.dim{ border-color:var(--faint); color:var(--graphite); }
.hfb .hf-algoF-ms{ margin:0; min-height:38px; font-size:13.8px; line-height:1.36; color:var(--ink); } .hf-ar .hf-algoF-ms{ font-family:"IBM Plex Sans Arabic", var(--body); font-size:13.5px; line-height:1.5; min-height:41px; }
.hfb .hf-algoF-ps{ display:grid; } .hfb .hf-algoF-ps p{ margin:0; display:grid; grid-template-columns:22px 1fr; gap:6px; font:600 13.5px/19px var(--mono); color:var(--ink); border-bottom:1px dotted var(--faint); } .hfb .hf-algoF-ps b{ color:var(--hf-k); }
.hfb .hf-algoF-gr2{ display:flex; gap:4px; } .hfb .hf-algoF-gr2 span{ flex:1 1 0; min-width:0; text-align:center; font:700 13px/22px var(--mono); letter-spacing:-.03em; border:1.5px solid var(--hf-line); border-radius:5px; color:var(--ink); background:var(--paper); white-space:nowrap; overflow:hidden; } .hfb .hf-algoF-gr2 span.w{ border-style:dashed; border-color:var(--faint); color:var(--graphite); }
.hfb .hf-algoF-ln{ margin:0; text-align:center; font:700 13px/15px var(--body); color:var(--hf-k); }
.hfb .hf-algoF-mg{ display:grid; grid-template-columns:1fr 1fr; gap:5px 10px; } .hfb .hf-algoF-mg > p{ grid-column:1 / -1; margin:0; text-align:center; font:700 14px/22px var(--mono); color:var(--hf-k); background:var(--hf-grey); border-radius:5px; }
.hfb .hf-algoF-sd{ display:flex; gap:3px; justify-content:center; } .hfb .hf-algoF-sd button{ min-width:0; flex:0 1 34px; height:34px; padding:0; font:700 14px/1 var(--mono); border:1.5px solid var(--faint); border-radius:6px; background:var(--paper); color:var(--ink); } .hfb .hf-algoF-sd button.cur{ border-color:var(--hf-k); box-shadow:0 0 0 1.5px var(--hf-k); cursor:pointer; } .hfb .hf-algoF-sd button.out{ opacity:.25; }
.hfb .hf-algoF-cd{ display:grid; gap:3px; } .hfb .hf-algoF-cd > *{ box-sizing:border-box; width:100%; min-height:29px; padding:3px 8px; font:600 13px/1.5 var(--mono); font-variant-ligatures:none; text-align:left; white-space:pre-wrap; border-radius:5px; color:var(--ink); } .hfb .hf-algoF-cd > div{ background:var(--hf-grey); border-left:3px solid var(--hf-k); } .hfb .hf-algoF-cd > button{ border:1.5px solid var(--faint); background:var(--paper); cursor:pointer; } .hfb .hf-algoF-cd > button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 10%, var(--paper)); }
.hfb .hf-algoF-ft > input{ box-sizing:border-box; width:100%; min-width:0; min-height:28px; margin:0; border:1.5px solid var(--hf-hand); border-radius:0; color:var(--ink); font-weight:700; } .hfb .hf-algoF-ft > input.ok{ border-color:var(--ok); } .hfb .hf-algoF-ft > input.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 12%, var(--paper)); }
.hfb .hf-algoF-f sup, .hfb .hf-algoF-big sup, .hfb .hf-algoF-f sub, .hfb .hf-algoF-ask sup, .hfb .hf-algoF-tb sup, .hfb .hf-algoF-kn sup, .hfb .hf-algoF-st sup{ line-height:0; }
.hfb .hf-algoF-f{ font-size:13.2px; white-space:pre-wrap; } .hfb .hf-algoF-ask pre{ margin:5px 0 0; font:600 13px/1.4 var(--mono); white-space:pre; direction:ltr; text-align:left; overflow:hidden; }
.hfb .hf-algoF-ps2 .hf-code{ font-size:13px; line-height:1.42; }
.hfb .hf-algoF-2u{ margin:0; direction:ltr; text-align:left; font:700 14px/1.5 var(--mono); color:var(--ink); padding:6px 10px; background:var(--hf-grey); border-left:3px solid var(--hf-k); font-variant-ligatures:none; } .hfb .hf-algoF-2u b{ color:var(--hf-k); } .hfb .hf-algoF-2u sup{ line-height:0; }
.hfb .hf-algoF-2pr{ border:1.5px solid var(--hf-line); border-radius:8px; overflow:hidden; background:var(--paper); direction:ltr; text-align:left; }
.hfb .hf-algoF-2pr > *{ display:grid; grid-template-columns:minmax(0,1fr) 92px; gap:4px; align-items:center; width:100%; box-sizing:border-box; border:0; border-top:1px solid var(--hf-grey2); background:none; color:var(--ink); padding:3px 5px 3px 8px; min-height:27px; font:500 13px/1.3 var(--mono); font-variant-ligatures:none; text-align:left; } .hfb .hf-algoF-2pr > *:first-child{ border-top:0; }
.hfb .hf-algoF-2pr > button{ cursor:pointer; } .hfb .hf-algoF-2pr > .sel{ background:color-mix(in srgb, var(--hf-hand) 14%, var(--paper)); } .hfb .hf-algoF-2pr .cd{ white-space:pre-wrap; min-width:0; }
.hfb .hf-algoF-2pr .ct{ font:700 13px/1.25 var(--body); text-align:center; border-radius:5px; padding:3px 2px; background:var(--hf-grey); min-height:16px; } .hfb .hf-algoF-2pr .ct sup{ line-height:0; } .hfb .hf-algoF-2pr .ct.ok{ box-shadow:inset 0 0 0 1.5px var(--ok); } .hfb .hf-algoF-2pr .ct.no{ box-shadow:inset 0 0 0 1.5px var(--hf-red); }
.hfb .hf-algoF-2pal{ display:flex; flex-wrap:wrap; gap:5px; direction:ltr; } .hfb .hf-algoF-2pal button{ font:700 13.5px/1.1 var(--body); min-height:32px; min-width:38px; padding:3px 8px; border-radius:6px; border:1.5px solid var(--hf-line); background:var(--paper); color:var(--ink); cursor:pointer; } .hfb .hf-algoF-2pal button:disabled{ opacity:.4; cursor:default; } .hfb .hf-algoF-2pal sup{ line-height:0; } .hfb .hf-algoF-2pal button.no{ border-color:var(--hf-red); }
.hfb .hf-algoF-2cap{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:36px; } .hf-ar .hf-algoF-2cap{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; direction:rtl; text-align:right; }
.hfb .hf-algoF-2g{ display:grid; gap:7px; }
.hfb .hf-algoF-3cap{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:36px; } .hf-ar .hf-algoF-3cap{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; direction:rtl; text-align:right; }
.hfb .hf-algoF-3game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:7px; background:var(--paper); }
.hfb .hf-algoF-3ch{ display:grid; gap:5px; direction:ltr; } .hfb .hf-algoF-3ch button{ min-width:0; font:700 13.5px/1.1 var(--body); min-height:32px; padding:3px 2px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-algoF-3ch button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-algoF-3ch button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); } .hfb .hf-algoF-3ch button.on{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-algoF-3big{ margin:0; text-align:center; direction:ltr; font:800 18px/1.4 var(--body); color:var(--ink); }
.hfb .hf-algoF-4game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:6px; background:var(--paper); }
.hfb .hf-algoF-4ch{ display:grid; gap:4px; direction:ltr; } .hfb .hf-algoF-4ch button{ min-width:0; font:700 13.5px/1.1 var(--body); min-height:33px; padding:2px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-algoF-4ch button.on{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); } .hf-ar .hf-algoF-4ch button{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-algoF-4ch.pad button{ font-family:var(--mono); border-color:var(--hf-hand); }
.hfb .hf-algoF-4arr{ display:grid; gap:2px; direction:ltr; text-align:center; } .hfb .hf-algoF-4arr b{ min-width:0; font:700 13.5px/26px var(--mono); border:1.5px solid var(--hf-line); border-radius:4px; color:var(--ink); background:var(--paper); letter-spacing:-.03em; } .hfb .hf-algoF-4arr b.out{ opacity:.35; border-style:dashed; } .hfb .hf-algoF-4arr b.mid{ background:var(--hf-line); color:var(--paper); } .hfb .hf-algoF-4arr i{ min-width:0; font:600 13px/16px var(--mono); color:var(--graphite); }
.hfb .hf-algoF-4tr{ width:100%; border-collapse:collapse; table-layout:fixed; direction:ltr; font:600 13.5px/1.2 var(--mono); color:var(--ink); } .hfb .hf-algoF-4tr th{ font:800 13px/1.2 var(--body); padding:3px 2px; border-bottom:2px solid var(--hf-line); text-align:center; } .hfb .hf-algoF-4tr td{ padding:0 2px; height:25px; text-align:center; border-bottom:1px solid var(--hf-grey2); }
.hfb .hf-algoF-4tr th:last-child, .hfb .hf-algoF-4tr td:last-child{ text-align:left; padding-left:6px; } .hfb .hf-algoF-4tr td.qm{ box-shadow:inset 0 0 0 2px var(--hf-hand); color:var(--hf-hand); }
.hfb .hf-algoF-4cap{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:37px; } .hfb .hf-algoF-4cap.bad{ color:var(--hf-red); } .hf-ar .hf-algoF-4cap{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; direction:rtl; text-align:right; }
.hfb .hf-algoF-7svg{ display:block; width:100%; height:auto; margin:0 auto; font-family:var(--body); direction:ltr; }
.hfb .hf-algoF-7mx{ display:grid; gap:3px; direction:ltr; font:600 15px/1.1 var(--mono); }
.hfb .hf-algoF-7mx > *{ min-width:0; min-height:27px; margin:0; padding:0; display:flex; align-items:center; justify-content:center; gap:1px; border:1.5px solid transparent; border-radius:6px; background:var(--paper); color:var(--ink); font:inherit; }
.hfb .hf-algoF-7mx > .hf-algoF-7hd{ background:none; font-family:var(--body); font-weight:800; }
.hfb .hf-algoF-7mx > .hf-algoF-7z{ border-color:var(--hf-k); font-weight:800; }
.hfb .hf-algoF-7mx > .hf-algoF-7best{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); font-weight:800; }
.hfb .hf-algoF-7mx > .hf-algoF-7dim{ opacity:.45; } .hfb .hf-algoF-7mx > .hf-algoF-7shut{ border:1.5px dashed var(--graphite); }
.hfb .hf-algoF-7mx > .hf-algoF-7hot{ box-shadow:inset 0 0 0 2px var(--hf-k); } .hfb .hf-algoF-7mx > .hf-algoF-7sub{ background:none; color:var(--hf-red); font-size:14px; font-weight:700; }
.hfb .hf-algoF-7mx small{ font:700 12px/1 var(--mono); } .hfb .hf-algoF-7mx > button{ cursor:pointer; }
.hfb .hf-algoF-7ex{ display:grid; gap:8px; }
.hfb .hf-algoF-7ask{ margin:0; font:600 14.5px/1.35 var(--body); color:var(--ink); } .hf-ar .hf-algoF-7ask{ font-family:"IBM Plex Sans Arabic", var(--body); font-size:14px; line-height:1.5; }
.hfb .hf-algoF-7ex input{ box-sizing:border-box; width:100%; min-width:0; height:30px; margin:0; padding:0 2px; border:1.5px solid var(--hf-line); border-radius:6px; background:var(--paper); color:var(--ink); font:700 16px/1 var(--mono); text-align:center; direction:ltr; }
.hfb .hf-algoF-7ex input.ok{ border-color:var(--ok); } .hfb .hf-algoF-7ex input.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 10%, var(--paper)); }
.hfb .hf-algoF-7q{ display:flex; flex-wrap:wrap; gap:6px; direction:ltr; } .hfb .hf-algoF-7q button{ min-height:34px; padding:4px 8px; border:1.6px solid var(--hf-line); border-radius:8px; background:var(--paper); color:var(--ink); font:700 14.5px/1 var(--mono); cursor:pointer; } .hfb .hf-algoF-7q button.sel{ background:var(--hf-line); color:var(--paper); } .hfb .hf-algoF-7q button.mg{ border-color:var(--hf-k); border-radius:99px; }
.hfb .hf-algoF-7in{ display:grid; grid-template-columns:repeat(4, minmax(0,1fr)); gap:5px 8px; direction:ltr; } .hfb .hf-algoF-7in label{ display:grid; grid-template-columns:auto minmax(0,1fr); gap:4px; align-items:center; font:800 15px/1 var(--mono); color:var(--ink); } .hfb .hf-algoF-7in label.w{ grid-column:span 2; font:600 13.5px/1.2 var(--body); }
.hfb .hf-algoF-7pt{ display:flex; flex-wrap:wrap; gap:5px; min-height:26px; direction:ltr; font:700 13.5px/1.2 var(--mono); color:var(--ink); } .hfb .hf-algoF-7pt span{ border:1.5px solid var(--hf-k); border-radius:6px; padding:3px 6px; }
.hfb .hf-algoF-7mx > span input{ width:30px; } .hfb .hf-algoF-7mx > .hf-algoF-7sub input{ width:40px; }
.hfb .hf-algoF-8tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:7px; overflow:hidden; }
.hfb .hf-algoF-8tb > span{ padding:4px 7px; font:500 13.5px/1.3 var(--body); border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-algoF-8tb.hf-algoF-8sm > span{ padding:2px 6px; font-size:13px; }
.hfb .hf-algoF-8tb > span.hf-algoF-8h{ font-weight:800; background:var(--hf-line); color:var(--paper); border-top:0; } .hfb .hf-algoF-8tb > span.hf-algoF-8k{ font-weight:700; background:var(--hf-grey); }
.hf-ar .hf-algoF-8tb:not([dir="ltr"]) > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-algoF-8u{ margin:0; direction:ltr; text-align:left; font:700 14px/1.5 var(--mono); color:var(--ink); padding:6px 10px; background:var(--hf-grey); border-left:3px solid var(--hf-k); } .hfb .hf-algoF-8u b{ color:var(--hf-k); }
.hfb .hf-algoF-8dr{ direction:ltr; --alv8-bg:var(--paper); --fig-k:var(--hf-k); --fig-s:var(--s-algo); } .hfb .hf-algoF-8dr .alv8-svg{ width:300px; max-width:100%; }
.hfb .hf-algoF-8dr .alv8-t{ margin:0; font-size:13px; } .hfb .hf-algoF-8dr .alv8-t th, .hfb .hf-algoF-8dr .alv8-t td{ height:21px; }
.hfb .hf-algoF-8game{ border:2px solid var(--hf-line); border-radius:8px; padding:6px; display:grid; gap:6px; background:var(--paper); }
.hfb .hf-algoF-8say{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); min-height:37px; } .hf-ar .hf-algoF-8say{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; min-height:41px; direction:rtl; text-align:right; }
.hfb .hf-algoF-8ch{ display:grid; gap:5px; direction:ltr; } .hfb .hf-algoF-8ch button{ min-width:0; font:700 13.5px/1.1 var(--body); min-height:34px; padding:3px 4px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-algoF-8ch button.hf-algoF-8ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-algoF-8ch button.hf-algoF-8no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); } .hfb .hf-algoF-8ch button.hf-algoF-8on{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-algoF-8dr td input{ box-sizing:border-box; width:100%; height:20px; margin:0; padding:0; border:1.5px solid var(--hf-hand); border-radius:3px; background:var(--paper); color:var(--ink); font:700 14px/1 var(--mono); text-align:center; }
.hfb .hf-algoF-8dr td input.hf-algoF-8no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 14%, var(--paper)); } .hfb .hf-algoF-8dr td input.hf-algoF-8ok{ border-color:var(--ok); }
.hfb .hf-algoF-8qr{ display:flex; gap:4px; align-items:center; direction:ltr; min-height:28px; font:700 13px/1 var(--body); color:var(--ink); } .hfb .hf-algoF-8qr > b{ width:58px; }
.hfb .hf-algoF-8qr i{ font:800 14px/25px var(--mono); width:26px; text-align:center; border:1.5px solid var(--hf-line); border-radius:5px; } .hfb .hf-algoF-8qr i.hf-algoF-8v{ border-color:transparent; width:18px; }
`;
    document.head.appendChild(s);
  }

  /* ── the course: nine lectures in four groups ── */
  const GRP = [null, ['Measuring', 'القياس'], ['Search, sort', 'البحث والترتيب'], ['Greedy, graphs', 'الـ greedy والـ graphs'], ['Without slides ‡', 'من غير سلايدات ‡']];
  const LEC = [
    { n: 1, g: 1, en: 'Algorithms and asymptotic notation', ar: 'الـ algorithms والـ asymptotic notation', se: 'Notation', sa: 'الـ notation', pp: ['three, and an essay in two', 'تلاتة، ومقالي في اتنين منهم'],
      d: ['Explain O, Ω and Θ with one example, and say what time and space complexity measure.', 'تشرح {{O, Ω, Θ}} بمثال واحد، وتقول الـ time والـ space complexity بيقيسوا إيه.'] },
    { n: 2, g: 1, en: 'Counting steps and Big O', ar: 'عد الخطوات والـ Big O', se: 'Counting', sa: 'عد الخطوات', pp: ['all four; written in two', 'الأربعة كلهم، ومقالي في اتنين'],
      d: ['Write the cost beside every line of a program, add the lines, and give the Big O.', 'تكتب التكلفة جنب كل سطر، وتجمعهم، وتطلع الـ Big O.'] },
    { n: 3, g: 1, en: 'Recurrences and the Master theorem', ar: 'الـ recurrences والـ Master theorem', se: 'Recurrences', sa: 'الـ recurrences', pp: ['one: 25/26, for 6 marks', 'واحد: {{25/26}} بـ 6 درجات'],
      d: ['Turn a sentence into T(n) = aT(n/b) + f(n) and pick the right case.', 'تحول جملة لـ recurrence بالشكل {{T(n) = aT(n/b) + f(n)}} وتختار الحالة الصح.'] },
    { n: 4, g: 2, en: 'Linear and binary search', ar: 'الـ linear search والـ binary search', se: 'Searching', sa: 'البحث', pp: ['all four; written in three', 'الأربعة كلهم، ومقالي في تلاتة'],
      d: ['Write both searches from memory and fill the Low, High, Mid table.', 'تكتب الاتنين من دماغك، وتملا جدول Low و High و Mid.'] },
    { n: 5, g: 2, en: 'Merge sort and quick sort', ar: 'الـ merge sort والـ quick sort', se: 'Merge, quick', sa: 'الـ merge والـ quick', pp: ['all four; 10 marks in 25/26', 'الأربعة كلهم، وبـ 10 درجات في {{25/26}}'],
      d: ['Draw the split and the merge of a list, and move a pivot to its place.', 'ترسم التقسيم والـ merge لقايمة، وتحط الـ pivot في مكانه.'] },
    { n: 6, g: 2, en: 'Insertion, selection, bubble', ar: 'الـ insertion والـ selection والـ bubble', se: 'Simple sorts', sa: 'الـ sorts البسيطة', pp: ['all four; one to write in three', 'الأربعة كلهم، ومقالي في تلاتة'],
      d: ['Write each pseudocode and show the list after every pass.', 'تكتب كل pseudocode، وتبيّن القايمة بعد كل pass.'] },
    { n: 7, g: 3, en: 'Greedy: salesman and Huffman', ar: 'الـ greedy: الـ salesman و Huffman', se: 'TSP, Huffman', sa: 'الـ salesman و Huffman', pp: ['all four; written in three', 'الأربعة كلهم، ومقالي في تلاتة'],
      d: ['Solve the salesman matrix with penalties, and build a Huffman tree with its sizes.', 'تحل مصفوفة الـ salesman بالـ penalties، وتبني شجرة Huffman وتحسب الأحجام.'] },
    { n: 8, g: 3, en: 'Graphs: Dijkstra, MST, BFS', ar: 'الـ graphs: طرق Dijkstra و MST و BFS', se: 'Graphs', sa: 'الـ graphs', pp: ['all four: the most marks', 'الأربعة كلهم، وأكتر درجات'],
      d: ['Fill the Dijkstra table, pick the MST edges, and run the BFS queue.', 'تملا جدول Dijkstra، وتختار خطوط الـ MST، وتمشي الـ queue بتاعة BFS.'] },
    { n: 9, g: 4, en: 'DP, Rabin-Karp and NP ‡', ar: 'الـ DP و Rabin-Karp والـ NP ‡', se: 'DP, NP ‡', sa: 'الـ DP والـ NP ‡', pp: ['two; written only in 25/26', 'اتنين، ومقالي في {{25/26}} بس'],
      d: ['Hash every window of a text, and turn a formula into a clique.', 'تحسب الـ hash لكل window، وتحول معادلة لـ clique.'] }
  ];
  const Num = ({ n }) => { const l = LEC[n - 1]; return html`<span className=${'hf-algoF-n hf-algoF-g' + l.g}>${n}</span>`; };

  // How ready am I? One row per lecture, kept with the book's state
  const LV = [['shaky', 'مهزوز'], ['OK', 'نص نص'], ['solid', 'تمام']];
  function Ready() {
    const ar = useAr(), [r, setR] = H.K.useSlot('ready', {});
    return html`<div className="hf-algoF-rd hf-in" role="group" aria-label=${ar ? 'إنت جاهز قد إيه' : 'How ready am I'}>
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
      <div className="hf-algoF-map">
        <svg viewBox="0 0 100 226" preserveAspectRatio="none" aria-hidden="true"><polyline points=${pts} fill="none" stroke="var(--hf-line)" strokeWidth="3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" /></svg>
        ${LEC.map((s, i) => html`<button key=${s.n} className=${'hf-algoF-stop' + (i === cur ? ' on' + (auto ? ' pulse' : '') : '')} style=${{ left: Xp(POS[i][0]) + '%', top: (ROWY[POS[i][1]] - 15) + 'px' }} aria-pressed=${String(i === cur)} onClick=${() => { setCur(i); setPick(i); }}><${Num} n=${s.n} /><span>${ar ? s.sa : s.se}</span></button>`)}
      </div>
      <div className="hf-algoF-card" key=${cur}>
        <p className="hd"><${Num} n=${l.n} />${T(ar ? l.ar : l.en)}</p>
        <p className="lb">${tt(ar, 'After it you must be able to', 'بعدها لازم تعرف')}</p>
        <p className="tx">${T(l.d[ar ? 1 : 0])}</p>
        <p className="pp">${T(tt(ar, 'Finals that asked it: ' + l.pp[0], 'جت في فاينل: ' + l.pp[1]))}</p>
      </div>
    </div>`;
  }

  // The threads that tie the lectures together (the links are ours)
  const THR = [
    { k: [2, 3, 4, 5], n: ['log n', 'الـ log n'],
      t: [['<b>L2</b>: a loop with i = i*2 runs log n times.', '<b>L3</b>: T(n) = T(n/2) + 1 is O(log n).', '<b>L4</b>: binary search halves the list, so it is exactly that.', '<b>L5</b>: merge sort halves too, but does n work on every level: n log n.'],
        ['في {{L2}} الـ loop اللي فيها {{i = i*2}} بتلف {{log n}} مرة.', 'في {{L3}} الـ recurrence دي {{T(n/2) + 1}} بتطلع {{O(log n)}}.', 'في {{L4}} الـ binary search بيقسم على 2، يعني هي بالظبط.', 'في {{L5}} الـ merge sort بيقسم برضه، بس بيشتغل n في كل مستوى: {{n log n}}.']] },
    { k: [3, 4, 5], n: ['Divide', 'الـ divide'],
      t: [['<b>L3</b>: divide, conquer, combine.', '<b>L5</b>: merge sort: easy split, all the work in the <b>merge</b>.', '<b>L5</b>: quick sort: all the work in the <b>partition</b>, nothing to combine.', '<b>L3</b>: Strassen multiplies matrices the same way.'],
        ['في {{L3}} التلات خطوات: divide و conquer و combine.', 'في {{L5}} الـ merge sort تقسيمه سهل والشغل كله في الـ <b>merge</b>.', 'في {{L5}} الـ quick sort شغله كله في الـ <b>partition</b> ومفيش combine.', 'في {{L3}} برضه Strassen بيضرب matrices بنفس الفكرة.']] },
    { k: [6, 7, 8], n: ['Smallest', 'الأصغر الأول'],
      t: [['<b>L6</b>: selection sort takes the smallest value left.', '<b>L7</b>: Huffman joins the two smallest frequencies.', '<b>L8</b>: Dijkstra takes the smallest <b>weight from the start</b>.', '<b>L8</b>: MST takes the smallest <b>edge</b>. That is the only difference.'],
        ['في {{L6}} الـ selection sort بياخد أصغر قيمة فاضلة.', 'في {{L7}} طريقة Huffman بتجمع أقل تكرارين.', 'في {{L8}} طريقة Dijkstra بتاخد أقل <b>وزن من البداية</b>.', 'في {{L8}} الـ MST بياخد أصغر <b>خط</b>. ده الفرق كله.']] },
    { k: [7, 9], n: ['Greedy or DP', 'greedy ولا DP'],
      t: [['<b>L7</b>: greedy makes one local choice and never goes back.', '<b>L9</b>: DP solves every subproblem once and saves it ‡.', 'So "greedy can solve all DP problems" is <b>False</b>. It came in three finals.'],
        ['في {{L7}} الـ greedy بياخد اختيار واحد ومبيرجعش فيه.', 'في {{L9}} الـ DP بيحل كل subproblem مرة ويحفظها ‡.', 'يبقى جملة إن الـ greedy يحل كل مسائل الـ DP <b>غلط</b>، وجت في تلات فاينالات.']] }
  ];
  function Threads() {
    const ar = useAr(), [k, setK] = H.K.useSlot('thr', 0), th = THR[k];
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '8px' }}>
      <div className="hf-algoF-tabs" role="group" aria-label=${ar ? 'الخيوط' : 'Threads'}>${THR.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x.n[ar ? 1 : 0]}</button>`)}</div>
      <div className="hf-algoF-dots" aria-hidden="true">${LEC.map(l => html`<span key=${l.n} className=${'hf-algoF-n hf-algoF-g' + l.g + (th.k.includes(l.n) ? ' on' : '')}>${l.n}</span>`)}</div>
      <div className="hf-algoF-chain" key=${k}>${th.t[ar ? 1 : 0].map((x, j) => html`<p key=${j} className="hf-in">${T(x)}</p>`)}</div>
    </div>`;
  }

  // Anatomy of the final: the real papers' sections and marks
  const B1 = 'var(--algoF-1)', B2 = 'var(--algoF-3)', B3 = 'var(--algoF-4)', B4 = 'var(--algoF-2)';
  const PAPERS = [
    { n: '25/26', tot: 60, w: ['May 2026', 'مايو 2026'], s: [['Q1a', 10, B1, ['10 choices', 'أسئلة اختياري، عددها 10']], ['Q1b', 10, B4, ['Time and space of matrix multiply (4); two recurrences (6)', 'الـ time والـ space لضرب matrices (4)، و recurrences اتنين (6)']], ['Q2', 20, B2, ['Merge sort: write it (4), run it (6). Adjacency matrix (4), Prim from A (6)', 'الـ merge sort: تكتبه (4) وتشغّله (6). والـ adjacency matrix (4)، و Prim من A (6)']], ['Q3', 20, B3, ['Huffman (10); Rabin-Karp (5); 3-CNF SAT and clique (5)', 'طريقة Huffman (10)، و Rabin-Karp (5)، و {{3-CNF SAT}} مع clique (5)']]] },
    { n: '24/25', tot: 60, w: ['second term', 'ترم تاني'], s: [['Q1', 10, B1, ['10 True or False', 'أسئلة صح وغلط، عددها 10']], ['Q2', 10, B4, ['Insertion sort pseudocode (5); count the steps (5)', 'الـ pseudocode بتاع insertion sort (5)، وعد الخطوات (5)']], ['Q3', 20, B2, ['Explain binary search (10); MST (10)', 'شرح الـ binary search (10)، والـ MST (10)']], ['Q4', 20, B3, ['Asymptotic notation (5); Dijkstra (5); BFS (10)', 'الـ asymptotic notation (5)، و Dijkstra (5)، و BFS (10)']]] },
    { n: '23/24', tot: 60, w: ['spring', 'ترم الربيع'], s: [['Q1', 20, B1, ['10 choices, 10 True or False', 'أسئلة اختياري 10، وصح وغلط 10']], ['Q2', 15, B4, ['Selection sort (5); salesman (10)', 'الـ selection sort (5)، والـ salesman (10)']], ['Q3', 10, B2, ['Linear search pseudocode (5); MST (5)', 'الـ pseudocode بتاع linear search (5)، والـ MST (5)']], ['Q4', 15, B3, ['BFS (10); Dijkstra (5)', 'الـ BFS (10)، و Dijkstra (5)']]] },
    { n: 'CS205', tot: 50, w: ['2023/24, spring', 'سنة {{2023/24}}، ترم الربيع'], s: [['Q1', 20, B1, ['10 choices, 10 True or False', 'أسئلة اختياري 10، وصح وغلط 10']], ['Q2', 10, B4, ['Bubble sort pseudocode (5); salesman (5)', 'الـ pseudocode بتاع bubble sort (5)، والـ salesman (5)']], ['Q3', 10, B2, ['Linear search (5); MST (5)', 'الـ linear search (5)، والـ MST (5)']], ['Q4', 10, B3, ['Asymptotic analysis (5); Dijkstra (5)', 'الـ asymptotic analysis (5)، و Dijkstra (5)']]] }
  ];
  function Paper() {
    const ar = useAr(), [k, setK] = H.K.useSlot('paper', 0), P = PAPERS[k];
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '9px' }}>
      <div className="hf-algoF-tabs" role="group" aria-label=${ar ? 'الامتحانات' : 'Papers'}>${PAPERS.map((x, j) => html`<button key=${j} dir="ltr" aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x.n}</button>`)}</div>
      <p className="hf-algoF-src">${T(ar ? `ساعتين، و ${P.tot} درجة، ${P.w[1]}` : `2 hours · ${P.tot} marks · ${P.w[0]}`)}</p>
      <div className="hf-algoF-bar" dir="ltr" key=${'b' + k}>${P.s.map(x => html`<span key=${x[0]} className="hf-in" style=${{ width: (x[1] / P.tot * 100) + '%', background: x[2] }}>${x[0]} · ${x[1]}</span>`)}</div>
      <div className="hf-algoF-qs" key=${'q' + k}>${P.s.map(x => html`<div key=${x[0]} className="hf-in"><b className="q" style=${{ color: x[2] }}>${x[0]}</b><p>${T(x[3][ar ? 1 : 0])}</p></div>`)}</div>
    </div>`;
  }
  // marks of every written problem type, newest paper first (read off the papers)
  const TYP = [
    ['MST, Prim', 'الـ MST و Prim', [6, 10, 5, 5]], ['BFS', 'الـ BFS', [0, 10, 10, 0]], ['Explain a search', 'شرح search', [0, 10, 5, 5]], ['Dijkstra', 'طريقة Dijkstra', [0, 5, 5, 5]], ['Salesman (TSP)', 'الـ salesman', [0, 0, 10, 5]],
    ['Write a simple sort', 'كتابة sort بسيط', [0, 5, 5, 5]], ['Merge sort', 'الـ merge sort', [10, 0, 0, 0]], ['Huffman', 'طريقة Huffman', [10, 0, 0, 0]], ['O, Ω, Θ essay', 'مقال {{O, Ω, Θ}}', [0, 5, 0, 5]], ['Count the steps', 'عد الخطوات', [4, 5, 0, 0]],
    ['Recurrences', 'الـ recurrences', [6, 0, 0, 0]], ['Rabin-Karp ‡', 'طريقة Rabin-Karp ‡', [5, 0, 0, 0]], ['SAT, clique ‡', 'الـ SAT والـ clique ‡', [5, 0, 0, 0]], ['Adjacency matrix', 'الـ adjacency matrix', [4, 0, 0, 0]]
  ];
  function Types() {
    const ar = useAr();
    return html`<div className="hf-algoF-ty hf-in" dir=${ar ? 'rtl' : 'ltr'}><b></b>${PAPERS.map((y, i) => html`<b key=${i} className="y" dir="ltr">${y.n}</b>`)}<b className="y">${ar ? 'الكل' : 'all'}</b>
      ${TYP.map((r, i) => html`<${React.Fragment} key=${i}><span className="nm">${T(r[ar ? 1 : 0])}</span>${r[2].map((c, j) => html`<i key=${j} className=${c ? 'y' : ''}>${c || ''}</i>`)}<i><b>${r[2].reduce((a, b) => a + b, 0)}</b></i></${React.Fragment}>`)}</div>`;
  }
  // the hot list: the 60 True/False and choice questions of the four finals, counted by a script: [topic, Arabic, lecture, two newest finals, two older, in how many finals]
  const HOT = [
    ['Binary search: speed, uses','الـ binary search: السرعة والاستخدام','L4',3,8,4],
    ['Insertion, selection, bubble','الـ sorts البسيطة','L6',3,6,4],
    ['Merge and quick: the idea','فكرة الـ merge والـ quick','L5',3,3,3],
    ['Linear search','الـ linear search','L4, L1',1,5,3],
    ['What greedy can do','الـ greedy يقدر على إيه','L7, L8',2,3,4],
    ['Complexity in words','تعريف الـ complexity','L1',2,2,2],
    ['Dijkstra','طريقة Dijkstra','L8',1,3,3],
    ['The fastest sort','أسرع sort','L5, L6',0,4,2],
    ['DP and NP ‡','الـ DP والـ NP ‡','L9',3,0,2],
    ['log N against N','الـ log N قصاد N','L2',1,2,3],
    ['Strassen','طريقة Strassen','L3',1,0,1],
    ['TSP and spanning tree','الـ TSP والـ spanning tree','L7',0,1,1],
    ['What BFS gives','ناتج الـ BFS','L8',0,1,1],
    ['Binary search tree','الـ binary search tree','L4',0,1,1],
    ['Insertion with binary search','الـ insertion مع binary search','L6',0,1,1]
  ];
  function Hot() {
    const ar = useAr();
    return html`<div className="hf-algoF-hot hf-in">${HOT.map((h, i) => html`<div key=${i}><span className="r">${i + 1}</span><span className="nm">${T(h[ar ? 1 : 0])} <small dir="ltr">${h[2]}</small></span>
      <span className="bx" dir="ltr"><span className="tr">${[3, 4].map(j => html`<i key=${j} style=${{ width: h[j] * 4.6 + 'px', background: j === 3 ? B1 : B3, animationDelay: calm() ? '0s' : i * 0.05 + 's' }}></i>`)}</span><span className="v">${h[3] + h[4]}</span><span className="m">${h[5]}/4</span></span></div>`)}</div>`;
  }

  // the exercise of Lecture 2's book, on the exam's data
  const G2 = (() => {
  // the price of a line: how it is written and how it is computed (m = the second size when a program has two)
  const lg = Math.log2, tri = n => n * (n + 1) / 2;
  const COST = { x: ['×', () => 0], one: ['1', () => 1], n: ['n', n => n], np1: ['n + 1', n => n + 1], np2: ['n + 2', n => n + 2], np3: ['n + 3', n => n + 3], nm1: ['n - 1', n => n - 1], nm2: ['n - 2', n => n - 2], nm3: ['n - 3', n => n - 3],
    n2: ['n<sup>2</sup>', n => n * n], nnp: ['n(n + 1)', n => n * (n + 1)], nnm: ['n(n - 1)', n => n * (n - 1)], n2p: ['n<sup>2</sup>(n + 1)', n => n * n * (n + 1)], n3: ['n<sup>3</sup>', n => n ** 3],
    lg: ['log n', n => lg(n)], nlg: ['n log n', n => n * lg(n)], nlg1: ['n(log n + 1)', n => n * (lg(n) + 1)], tr: ['n(n + 1)/2', tri], tr1: ['n(n + 1)/2 + 1', n => tri(n) + 1],
    N: ['N', n => n], N1: ['N + 1', n => n + 1], M: ['M', (n, m) => m], M1: ['M + 1', (n, m) => m + 1], NM: ['N × M', (n, m) => n * m], q: ['(n - 1)/4', n => (n - 1) / 4], q1: ['(n - 1)/4 + 1', n => (n - 1) / 4 + 1],
    b: ['b', n => n], bm: ['b - 1', n => n - 1], bp: ['b + 1', n => n + 1] };
  // write the cost beside every line: tap a line, then a cost. After the check the lines are added, and the sum is computed for one n
  function Count({ id, code, costs, pal, tot, at = [4], name = 'n' }) {
    const ar = useAr(), [pick, setPick] = H.K.useSlot(id, {}), [done, setDone] = H.K.useSlot(id + ':c', false), [sel, setSel] = useState(0);
    const right = costs.filter((x, i) => pick[i] === x).length, full = costs.every((x, i) => pick[i]), v = costs.filter(x => x !== 'x').map(x => COST[x][1](...at));
    const put = k => { setPick(Object.assign({}, pick, { [sel]: k })); let j = sel; for (let q = 1; q <= costs.length; q++) { const z = (sel + q) % costs.length; if (!pick[z] && z !== sel) { j = z; break; } } setSel(j); };
    return html`<div className="hf-algoF-2g hf-in"><div className="hf-algoF-2pr">${code.map((x, i) => html`<button key=${i} className=${!done && sel === i ? 'sel' : ''} aria-pressed=${String(!done && sel === i)} onClick=${() => !done && setSel(i)}><span className="cd">${x}</span><span className=${'ct' + (done ? pick[i] === costs[i] ? ' ok' : ' no' : '')}>${T(done ? COST[costs[i]][0] : pick[i] ? COST[pick[i]][0] : '?')}</span></button>`)}</div>
      ${done ? html`<p className="hf-algoF-2u">${T(tot)}<br />${name} = ${at.join(', ')}: ${v.join('+')} = ${v.reduce((a, b) => a + b, 0)}</p>` : html`<div className="hf-algoF-2pal">${pal.map(k => html`<button key=${k} onClick=${() => put(k)}>${T(COST[k][0])}</button>`)}</div>`}
      <div className="hf-row">${done ? html`<span className="hf-score"><bdi dir="ltr">${right} / ${costs.length}</bdi></span><button className="hf-btn" onClick=${() => { setPick({}); setDone(false); setSel(0); }}>${ar ? 'امسح' : 'Clear'}</button>` : html`<button className="hf-btn solid" disabled=${!full} onClick=${() => setDone(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => setDone(true)}>${ar ? 'ورّيني الحل' : 'Show me'}</button>`}</div></div>`;
  }
  // tap the orders from the slowest growth to the fastest
  const ORD = ['1', 'log n', '√n', 'n', 'n log n', 'n<sup>2</sup>', 'n<sup>3</sup>', '2<sup>n</sup>', 'n!', 'n<sup>n</sup>'], MIX = [5, 1, 8, 3, 0, 7, 4, 9, 2, 6];
  function Line10() {
    const ar = useAr(), [k, setK] = H.K.useSlot('ord', 0), [bad, setBad] = useState(-1), hit = j => { if (j === k) { setK(k + 1); setBad(-1); } else setBad(j); };
    return html`<div className="hf-algoF-2g hf-in"><p className="hf-algoF-2u">${k ? T(ORD.slice(0, k).join(' &lt; ')) : '...'}</p><div className="hf-algoF-2pal">${MIX.map(j => html`<button key=${j} disabled=${j < k} className=${bad === j ? 'no' : ''} onClick=${() => hit(j)}>${T(ORD[j])}</button>`)}</div>
      <p className="hf-algoF-2cap">${k === ORD.length ? (ar ? 'برافو! هو ده ترتيب المحاضرة بالظبط.' : 'Done. This is exactly the list of the lecture.') : bad >= 0 ? (ar ? 'لسه فيه واحد أبطأ منه في الزيادة.' : 'Something else still grows slower than that one.') : (ar ? 'دوس على أبطأ واحد في الزيادة من اللي فاضلين.' : 'Tap the slowest growth among those that are left.')}</p>
      ${k > 0 && html`<div className="hf-row"><button className="hf-btn" onClick=${() => { setK(0); setBad(-1); }}>${ar ? 'من الأول' : 'Start again'}</button></div>`}</div>`;
  }
    return { Count, Line10, COST };
  })();
  // the exercise of Lecture 3's book, on the exam's data
  const G3 = (() => {
  const L2 = s => `<bdi dir="ltr">${s}</bdi>`;
  const Chips = ({ items, on, pick, cols }) => html`<div className="hf-algoF-3ch" style=${{ gridTemplateColumns: `repeat(${cols || items.length}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} className=${on === j ? 'on' : ''} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${x}</button>`)}</div>`;

  // the slides' master theorem for T(n) = aT(n/b) + n^k log^p n
  const pw = e => e === 0 ? '' : e === 1 ? 'n' : `n<sup>${e}</sup>`, lgp = p => p === 1 ? 'log n' : `log<sup>${p}</sup> n`;
  const fn = (k, p) => { const N = pw(k); return !p ? N || '1' : p > 0 ? (N ? N + ' ' : '') + lgp(p) : (N || '1') + '/' + lgp(-p); };
  function master(a, b, k, p) { const x = Math.log(a) / Math.log(b), L = Math.abs(x - Math.round(x)) < 1e-9 ? Math.round(x) : x, c = L > k ? 1 : L === k ? 2 : 3;
    return { L, c, O: `O(${c === 1 ? pw(L) : c === 2 ? (p > -1 ? fn(k, p + 1) : p === -1 ? (pw(k) + ' log log n').trim() : pw(k) || '1') : p >= 0 ? fn(k, p) : pw(k)})` }; }
  // the 17 examples of the slides: [a, b, k, p, own way of writing f(n)]
  const EX = [[2, 2, 0, 0], [4, 2, 0, 0], [4, 2, 1, 0], [8, 2, 2, 0], [16, 2, 2, 0], [1, 2, 0, 0], [2, 2, 1, 0], [2, 2, 1, 1], [4, 2, 2, 0], [4, 2, 2, 2, '(n log n)<sup>2</sup>'], [2, 2, 1, -1], [2, 2, 1, -2], [1, 2, 1, 0], [2, 2, 2, 0], [2, 2, 2, 1], [4, 2, 3, 2], [2, 2, 2, -1]];
  const rec = ([a, b, k, p, own]) => `${a > 1 ? a : ''}T(n/${b}) + ${own || fn(k, p)}`;

  // name the case of all 17 examples, in mixed order
  const ORD = [6, 0, 12, 9, 3, 16, 10, 1, 14, 5, 2, 11, 13, 7, 4, 15, 8];
  function Cases() {
    const ar = useAr(), [k, setK] = H.K.useSlot('cases:k', 0), [pick, setPick] = H.K.useSlot('cases', {}), x = EX[ORD[k]], m = master(...x), p = pick[k], right = ORD.filter((e, j) => pick[j] === master(...EX[e]).c - 1).length;
    const sg = m.c === 1 ? '&gt;' : m.c === 2 ? '=' : '&lt;', line = L2(`log<sub>${x[1]}</sub> ${x[0]} = ${m.L} ${sg} k = ${x[2]}, p = ${x[3]}`);
    return html`<div className="hf-algoF-3game hf-in"><${Chips} cols=${9} items=${ORD.map((e, j) => pick[j] == null ? j + 1 : pick[j] === master(...EX[e]).c - 1 ? '✓' : '✗')} on=${k} pick=${setK} />
      <p className="hf-algoF-3big">${T('T(n) = ' + rec(x))}</p>
      <div className="hf-algoF-3ch" style=${{ gridTemplateColumns: 'repeat(3, minmax(0,1fr))' }}>${[0, 1, 2].map(j => html`<button key=${j} className=${p == null ? '' : j === m.c - 1 ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>Case ${j + 1}</button>`)}</div>
      <p className="hf-algoF-3cap" style=${{ minHeight: '62px' }}>${T(p == null ? (ar ? 'اختار الحالة، وقول الـ Big O قبل ما تدوس.' : 'Pick the case, and say the Big O before you tap.') : ar ? `${p === m.c - 1 ? 'صح!' : 'مش دي.'} الحسبة: ${line}، يبقى ${L2(`<b>${m.O}</b>`)}.` : `${p === m.c - 1 ? 'Right.' : 'Not that one.'} ${line}, so <b>${m.O}</b>.`)}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % ORD.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / ${ORD.length}</bdi></span><button className="hf-btn" onClick=${() => { setPick({}); setK(0); }}>${ar ? 'امسح' : 'Clear'}</button>`}</div></div>`;
  }
    return { Cases, master };
  })();
  // the exercise of Lecture 4's book, on the exam's data
  const G4 = (() => {
  // binary search as the slides write it: Mid = (Low + High) / 2, integer division; base = number of the first position
  function trace(a, key, base = 0) {
    const rows = []; let L = base, Hi = a.length - 1 + base;
    while (L <= Hi) { const M = Math.floor((L + Hi) / 2), v = a[M - base], d = key === v ? 0 : key < v ? 1 : 2; rows.push({ L, H: Hi, M, v, d }); if (!d) return { rows, at: M, L, H: Hi }; if (d === 1) Hi = M - 1; else L = M + 1; }
    return { rows, at: null, L, H: Hi };
  }
  const bd = s => '<bdi dir="ltr">' + s + '</bdi>';
  const Arr = ({ a, base = 0, cls }) => html`<div className="hf-algoF-4arr" style=${{ gridTemplateColumns: `repeat(${a.length}, minmax(0,1fr))` }}>${a.map((v, i) => html`<b key=${'v' + i} className=${(cls && cls(i + base)) || ''}>${v}</b>`)}${a.map((_, i) => html`<i key=${'i' + i}>${i + base}</i>`)}</div>`;
  const Chips = ({ items, on, pick, cols, pad }) => html`<div className=${'hf-algoF-4ch' + (pad ? ' pad' : '')} style=${{ gridTemplateColumns: `repeat(${cols || items.length}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} className=${on === j ? 'on' : ''} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${x}</button>`)}</div>`;
  // a finished trace table, computed
  function Trace({ a, k, base = 0, names = ['Low', 'High', 'Mid', 'A[Mid]'] }) {
    const r = trace(a, k, base);
    return html`<div className="hf-in"><${Arr} a=${a} base=${base} /><table className="hf-algoF-4tr" style=${{ marginTop: '6px' }}><colgroup><col style=${{ width: '12%' }} /><col style=${{ width: '12%' }} /><col style=${{ width: '12%' }} /><col style=${{ width: '17%' }} /><col /></colgroup><thead><tr>${[...names, 'Decision'].map(h => html`<th key=${h}>${h}</th>`)}</tr></thead><tbody>
      ${r.rows.map((x, j) => html`<tr key=${j}>${[x.L, x.H, x.M, x.v, x.d === 0 ? `found at ${x.M}` : x.d === 1 ? `${k} < ${x.v}, ${names[1]} = ${x.M - 1}` : `${k} > ${x.v}, ${names[0]} = ${x.M + 1}`].map((c, q) => html`<td key=${q} style=${q === 4 ? { fontSize: '13px', letterSpacing: '-.03em' } : null}>${c}</td>`)}</tr>`)}
      ${r.at == null && html`<tr><td>${r.L}</td><td>${r.H}</td><td></td><td></td><td>not found</td></tr>`}</tbody></table></div>`;
  }

  // the reader fills the table: every Low, High and Mid from the number pad, then the decision. The next cell opens only when this one is right
  function Fill({ id, sets, names = ['Low', 'High', 'Mid', 'A[Mid]'] }) {
    const ar = useAr(), [s, setS] = H.K.useSlot(id + ':s', 0), [all, setAll] = H.K.useSlot(id, {}), { a, k, base = 0 } = sets[s], r = trace(a, k, base), st = all[s] || { r: 0, c: 0, n: 0 }, put = o => setAll(Object.assign({}, all, { [s]: Object.assign({}, st, o) }));
    const row = st.r < r.rows.length ? r.rows[st.r] : null, last = r.rows.length - 1, done = r.at != null ? st.r > last : st.r > last && st.c > 1, [nl, nh, nm] = names;
    const want = st.c === 0 ? (row || r).L : st.c === 1 ? (row || r).H : row && row.M, prev = st.r ? r.rows[st.r - 1] : null, pad = Array.from({ length: a.length + 2 }, (_, i) => i - 1 + base);
    const lt = '&lt;', gt = '&gt;';
    const hint = () => {
      if (st.c === 3) return ar ? `قارن ${bd(k)} بالقيمة ${bd(row.v)}: أكبر ولا أصغر؟` : `Compare ${k} with ${row.v}: bigger or smaller?`;
      if (st.c === 2) return ar ? `احسب ${bd(`(${row.L} + ${row.H})/2`)} وشيل الكسر.` : `Work out (${row.L} + ${row.H})/2 and drop the fraction.`;
      const n = st.c ? nh : nl;
      if (!prev) return st.c ? (ar ? `في أول صف الـ ${n} هو آخر مكان في الـ array.` : `In the first row ${n} is the last place of the array.`) : (ar ? `في أول صف الـ ${n} هو أول مكان في الـ array.` : `In the first row ${n} is the first place of the array.`);
      const moved = st.c ? prev.d === 1 : prev.d === 2;
      return moved ? (ar ? `الـ ${n} هو اللي بيتحرك: ${bd(st.c ? `${nm} - 1` : `${nm} + 1`)}، والنص كان ${prev.M}.` : `${n} moves here: ${nm} ${st.c ? '- 1' : '+ 1'}, and ${nm} was ${prev.M}.`) : (ar ? `الـ ${n} مش بيتغير المرة دي.` : `${n} does not change this time.`);
    };
    const say = done ? (r.at != null ? (ar ? `خلصت: ${k} موجود عند ${base ? 'المكان' : 'index'} ${r.at}، وعدد المقارنات ${r.rows.length}.` : `Done: ${k} is at ${base ? 'position' : 'index'} ${r.at}, after ${r.rows.length} comparison${r.rows.length > 1 ? 's' : ''}.`) : (ar ? `خلصت: ${bd(`${nl} = ${r.L} ${gt} ${nh} = ${r.H}`)} يبقى ${k} مش موجود. عدد المقارنات ${r.rows.length}.` : `Done: ${nl} = ${r.L} ${gt} ${nh} = ${r.H}, so ${k} is not found. ${r.rows.length} comparisons.`))
      : st.e ? (ar ? 'مش دي. ' : 'Not that one. ') + hint() : st.c === 3 ? (ar ? `القيمة ${bd(row.v)}. نعمل إيه مع ${k}؟` : `The value there is ${row.v}. What now for ${k}?`) : (ar ? `اختار قيمة الـ ${names[st.c]}.` : `Choose the value of ${names[st.c]}.`);
    const num = j => { if (pad[j] === want) put({ c: st.c + 1, e: 0 }); else put({ e: 1, n: st.n + 1 }); }, dec = j => { if (j === row.d) put({ r: st.r + 1, c: 0, e: 0 }); else put({ e: 1, n: st.n + 1 }); };
    const shown = r.rows.slice(0, st.r).map(x => [x.L, x.H, x.M, x.v, x.d === 0 ? 'found' : x.d === 1 ? `${nh} = ${nm}-1` : `${nl} = ${nm}+1`]);
    if (!done) shown.push([0, 1, 2, 3, 4].map(q => q < st.c ? (q === 0 ? (row || r).L : q === 1 ? (row || r).H : row.M) : q === 3 && st.c === 3 ? row.v : (q === st.c && q < 3) || (q === 4 && st.c === 3) ? '?' : '')); else if (r.at == null) shown.push([r.L, r.H, '', '', 'not found']);
    return html`<div className="hf-algoF-4game hf-in"><${Chips} items=${sets.map(x => x.t || String(x.k))} on=${s} pick=${setS} />
      <${Arr} a=${a} base=${base} cls=${q => row && st.c >= 2 ? (q < row.L || q > row.H ? 'out' : st.c === 3 && q === row.M ? 'mid' : '') : done && q === r.at ? 'mid' : ''} />
      <table className="hf-algoF-4tr"><colgroup><col style=${{ width: '13%' }} /><col style=${{ width: '13%' }} /><col style=${{ width: '13%' }} /><col style=${{ width: '20%' }} /><col /></colgroup><thead><tr>${[...names, 'Decision'].map(h => html`<th key=${h}>${h}</th>`)}</tr></thead>
        <tbody>${shown.map((c, j) => html`<tr key=${j}>${c.map((x, q) => html`<td key=${q} className=${x === '?' ? 'qm' : ''}>${x}</td>`)}</tr>`)}</tbody></table>
      <p className=${'hf-algoF-4cap' + (st.e && !done ? ' bad' : '')} aria-live="polite">${T(say)}</p>
      ${done ? html`<div className="hf-row"><button className="hf-btn" onClick=${() => put({ r: 0, c: 0, e: 0, n: 0 })}>${ar ? 'من الأول' : 'Again'}</button><span className="hf-score">${st.n ? (ar ? html`غلطاتك: <bdi>${st.n}</bdi>` : `${st.n} slip${st.n > 1 ? 's' : ''}`) : (ar ? 'من غير ولا غلطة!' : 'No slips!')}</span></div>`
        : st.c === 3 ? html`<${Chips} items=${ar ? ['لقيناه', 'النص الشمال', 'النص اليمين'] : ['Found', 'Left half', 'Right half']} pick=${dec} />` : html`<${Chips} pad=${true} items=${pad.map(String)} cols=${pad.length > 10 ? 6 : pad.length} pick=${num} />`}</div>`;
  }
    return { trace, Fill };
  })();
  // the exercise of Lecture 7's book, on the exam's data
  const G7 = (() => {
  const INF = Infinity, txt = v => v === INF ? '∞' : String(v);
  // Huffman as on the slides: smaller on the left; on a tie the merged tree comes first
  function huff(freq) {
    const ord = (a, b) => a.f - b.f || (a.l ? 0 : 1) - (b.l ? 0 : 1) || a.t - b.t;
    let q = Object.keys(freq).map((k, i) => ({ id: k, f: freq[k], t: i })).sort(ord), t = 100;
    const letters = Object.keys(freq), queues = [q], merges = [];
    while (q.length > 1) { const [l, r, ...rest] = q, p = { id: 'm' + merges.length, f: l.f + r.f, l, r, t: t++ }; merges.push({ l, r, p }); q = [...rest, p].sort(ord); queues.push(q); }
    const codes = {}, walk = (n, c) => { if (n.l) { walk(n.l, c + '0'); walk(n.r, c + '1'); } else codes[n.id] = c || '0'; }; walk(q[0], '');
    const n = letters.reduce((s, k) => s + freq[k], 0); let bits = 1; while (2 ** bits < letters.length) bits++;
    return { letters, queues, merges, root: q[0], codes, n, bits, fixed: n * bits, size: letters.reduce((s, k) => s + freq[k] * codes[k].length, 0) };
  }
  const leaves = n => n.l ? leaves(n.l) + leaves(n.r) : n.id;
  // the reduced matrix: one entry per thing you write on paper
  function reduce(D) {
    const names = D.map((_, i) => i);
    let R = names.map((_, i) => i), C = R.slice(), M = D.map(r => r.slice()), cut = 0, round = 1; const parts = [], out = [];
    const min = a => a.length ? Math.min(...a) : INF, snap = (k, o) => out.push(Object.assign({ k, round, R: R.slice(), C: C.slice(), M: M.map(r => r.slice()), parts: parts.slice(), cut }, o));
    const next = i => { const p = parts.find(x => x[0] === i); return p ? p[1] : null; };
    snap('table', {});
    while (R.length > 2) {
      const rm = R.map(i => min(C.map(j => M[i][j]))); if (rm.some(v => v > 0)) { R.forEach((i, a) => C.forEach(j => { M[i][j] -= rm[a]; })); cut += rm.reduce((a, b) => a + b, 0); snap('row', { min: rm }); }
      const cm = C.map(j => min(R.map(i => M[i][j]))); if (cm.some(v => v > 0)) { C.forEach((j, b) => R.forEach(i => { M[i][j] -= cm[b]; })); cut += cm.reduce((a, b) => a + b, 0); snap('col', { min: cm }); }
      const pen = []; R.forEach(i => C.forEach(j => { if (M[i][j] === 0) { const r = min(C.filter(x => x !== j).map(x => M[i][x])), c = min(R.filter(x => x !== i).map(x => M[x][j])); pen.push({ i, j, r, c, p: r + c }); } }));
      const big = Math.max(...pen.map(z => z.p)), best = pen.find(z => z.p === big); snap('pen', { pen, big, best, ties: pen.filter(z => z.p === big) });
      parts.push([best.i, best.j]); R = R.filter(i => i !== best.i); C = C.filter(j => j !== best.j);
      let shut = null; if (R.length > 2 || parts.length === 1) { let e = best.j, s = best.i; while (next(e) != null) e = next(e); for (let p; (p = parts.find(x => x[1] === s));) s = p[0]; if (R.includes(e) && C.includes(s)) { M[e][s] = INF; shut = [e, s]; } }
      snap('pick', { best, shut }); round++;
    }
    // two rows left: only one way to join everything in a single circle
    const tour1 = p => { let c = 0, n = 0; do { const x = p.find(q => q[0] === c); if (!x) return false; c = x[1]; n++; } while (c && n < 99); return n === names.length; };
    const opt = [[[R[0], C[0]], [R[1], C[1]]], [[R[0], C[1]], [R[1], C[0]]]].filter(o => o.every(([i, j]) => D[i][j] < INF) && tour1(parts.concat(o)))[0];
    opt.sort((a, b) => C.filter(j => M[a[0]][j] < INF).length - C.filter(j => M[b[0]][j] < INF).length);
    opt.forEach(([i, j]) => { cut += M[i][j]; }); parts.push(...opt); snap('last', { opt });
    const tour = [0]; while (tour.length <= names.length) tour.push(next(tour[tour.length - 1]));
    snap('tour', { tour, legs: tour.slice(1).map((c, k) => D[tour[k]][c]), len: tour.slice(1).reduce((s, c, k) => s + D[tour[k]][c], 0) });
    return out;
  }
  const lenOf = (D, t) => t.slice(1).reduce((s, c, k) => s + D[t[k]][c], 0);
  const perms = a => a.length < 2 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p]));
  const routes = D => perms(D.map((_, i) => i).slice(1)).map(p => { const t = [0, ...p, 0]; return { t, len: lenOf(D, t) }; });
  const nearest = (D, s) => { const t = [s]; while (t.length < D.length) { const c = t[t.length - 1]; let b = -1; D.forEach((_, j) => { if (!t.includes(j) && (b < 0 || D[c][j] < D[c][b])) b = j; }); t.push(b); } t.push(s); return t; };
  const KM = [[INF, 7, 6, 8, 4], [7, INF, 8, 5, 6], [6, 8, INF, 9, 7], [8, 5, 9, INF, 8], [4, 6, 7, 8, INF]];
  const NM = ['A', 'B', 'C', 'D', 'E'];
  /* ── drawings used again and again: the code tree, the city map, the matrix ── */
  const LR = s => `<bdi dir="ltr">${s}</bdi>`, go = (i, j) => NM[i] + ' → ' + NM[j], goB = p => LR('<b>' + go(p[0], p[1]) + '</b>');
  // the code tree. Leaves keep the place they have in the finished tree, so the tree grows without jumping. upto = merges done
  function Tree({ h, upto = 99, cur = -1, bits = true, step, path }) {
    const pos = {}, order = [], deep = {}; let md = 0;
    const lay = (n, d) => { deep[n.id] = d; md = Math.max(md, d); if (n.l) { lay(n.l, d + 1); lay(n.r, d + 1); pos[n.id] = (pos[n.l.id] + pos[n.r.id]) / 2; } else { pos[n.id] = order.length; order.push(n); } }; lay(h.root, 0);
    const W = 308, slot = W / order.length, st = step || (md > 4 ? 37 : 42), X = id => slot * (pos[id] + .5), Y = id => 14 + st * deep[id], Ht = 14 + st * md + 32, done = h.merges.slice(0, upto);
    const on = (n, side) => path && path.startsWith(n.code + side);
    const tag = (n, c) => { n.code = c; if (n.l) { tag(n.l, c + '0'); tag(n.r, c + '1'); } }; tag(h.root, '');
    return html`<svg className="hf-algoF-7svg" viewBox=${`0 0 ${W} ${Ht}`} role="img" aria-label=${'Code tree of ' + h.letters.join(', ')}>
      ${done.map((m, k) => [[m.l, '0'], [m.r, '1']].map(([n, b]) => { const x1 = X(m.p.id), y1 = Y(m.p.id) + 11, x2 = X(n.id), y2 = Y(n.id) - 12, hot = on(m.p, b) || k === cur; return html`<g key=${m.p.id + b}><path d=${`M${x1} ${y1}L${x2} ${y2}`} fill="none" stroke=${hot ? 'var(--hf-k)' : 'var(--graphite)'} strokeWidth=${hot ? 3 : 1.6} />${bits && html`<text x=${(x1 + x2) / 2 + (b === '0' ? -7 : 7)} y=${(y1 + y2) / 2 + 5} textAnchor="middle" fontSize="14" fontWeight="800" style=${{ fill: 'var(--hf-k)' }}>${b}</text>`}</g>`; }))}
      ${done.map((m, k) => html`<g key=${m.p.id}><rect x=${X(m.p.id) - 18} y=${Y(m.p.id) - 12} width="36" height="23" rx="11.5" fill=${k === cur ? 'var(--hf-line)' : 'var(--paper)'} stroke="var(--hf-k)" strokeWidth="1.8" /><text x=${X(m.p.id)} y=${Y(m.p.id) + 5} textAnchor="middle" fontSize="14" fontWeight="700" style=${{ fill: k === cur ? 'var(--paper)' : 'var(--ink)' }}>${m.p.f || ''}</text></g>`)}
      ${order.map(n => html`<g key=${n.id}><rect x=${X(n.id) - 15} y=${Y(n.id) - 12} width="30" height="23" rx="5" fill="var(--paper)" stroke=${path && path === n.code ? 'var(--hf-k)' : 'var(--ink)'} strokeWidth=${path && path === n.code ? 3 : 1.6} /><text x=${X(n.id)} y=${Y(n.id) + 5} textAnchor="middle" fontSize="15" fontWeight="800" style=${{ fill: 'var(--ink)' }}>${n.id}</text>${n.f ? html`<text x=${X(n.id)} y=${Y(n.id) + 26} textAnchor="middle" fontSize="14" fontWeight="600" style=${{ fill: 'var(--graphite)' }}>${n.f}</text>` : null}</g>`)}
    </svg>`;
  }
  // cities on a circle; parts = [[from, to], ...] drawn as arrows with their distance
  function CityMap({ D, parts = [], hot = -1, H = 176, start = -1 }) {
    const n = D.length, W = 300, cx = 150, cy = H / 2 + 2, P = D.map((_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + 116 * Math.cos(a), cy + (H / 2 - 18) * Math.sin(a)]; });
    return html`<svg className="hf-algoF-7svg" viewBox=${`0 0 ${W} ${H}`} role="img" aria-label=${'Map: ' + (parts.map(p => go(p[0], p[1])).join(', ') || 'no part chosen yet')}>
      ${D.map((_, i) => D.map((_, j) => i < j ? html`<path key=${i + '-' + j} d=${`M${P[i]}L${P[j]}`} stroke="var(--line)" strokeWidth="1.3" />` : null))}
      ${parts.map(([i, j], k) => { const [a, b] = [P[i], P[j]], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), u = [dx / L, dy / L], e = [b[0] - u[0] * 17, b[1] - u[1] * 17], c = k === hot ? 'var(--hf-red)' : 'var(--hf-k)', q = [a[0] + dx * .42, a[1] + dy * .42];
        return html`<g key=${k}><path d=${`M${a}L${e}`} stroke=${c} strokeWidth="3.2" /><path d=${`M${e}L${[e[0] - u[0] * 11 - u[1] * 6, e[1] - u[1] * 11 + u[0] * 6]}L${[e[0] - u[0] * 11 + u[1] * 6, e[1] - u[1] * 11 - u[0] * 6]}Z`} fill=${c} />
          <rect x=${q[0] - 12} y=${q[1] - 11} width="24" height="21" rx="5" fill="var(--paper)" stroke=${c} strokeWidth="1.4" /><text x=${q[0]} y=${q[1] + 5} textAnchor="middle" fontSize="15" fontWeight="700" style=${{ fill: 'var(--ink)' }}>${D[i][j]}</text></g>`; })}
      ${P.map((p, i) => html`<g key=${i}><circle cx=${p[0]} cy=${p[1]} r="14" fill=${i === start ? 'var(--hf-line)' : 'var(--paper)'} stroke="var(--ink)" strokeWidth="2" /><text x=${p[0]} y=${p[1] + 5.5} textAnchor="middle" fontSize="16" fontWeight="800" style=${{ fill: i === start ? 'var(--paper)' : 'var(--ink)' }}>${NM[i]}</text></g>`)}
    </svg>`;
  }
  // the matrix: cell(i, j) gives { t, c, on }; side(i) and foot(j) are the red numbers you subtract
  function Mx({ R, C, cell, side, foot, label = 'Distance matrix' }) {
    return html`<div className="hf-algoF-7mx" role="group" aria-label=${label} style=${{ gridTemplateColumns: `24px repeat(${C.length}, minmax(0,1fr))${side ? ' 44px' : ''}` }}>
      <span className="hf-algoF-7hd"></span>${C.map(j => html`<span key=${'c' + j} className="hf-algoF-7hd">${NM[j]}</span>`)}${side && html`<span className="hf-algoF-7hd"></span>`}
      ${R.map(i => [html`<span key=${'r' + i} className="hf-algoF-7hd">${NM[i]}</span>`, ...C.map(j => { const c = cell(i, j), cls = (c.c || '').split(' ').filter(Boolean).map(x => 'hf-algoF-7' + x).join(' ');
        return c.on ? html`<button key=${i + '-' + j} type="button" className=${cls} aria-label=${NM[i] + ' to ' + NM[j]} aria-pressed=${String(!!c.p)} onClick=${c.on}>${c.t}</button>` : html`<span key=${i + '-' + j} className=${cls}>${c.t}</span>`; }), side ? html`<span key=${'s' + i} className="hf-algoF-7sub">${side(i)}</span>` : null])}
      ${foot && [html`<span key="f" className="hf-algoF-7hd"></span>`, ...C.map(j => html`<span key=${'f' + j} className="hf-algoF-7sub">${foot(j)}</span>`), side ? html`<span key="fs" className="hf-algoF-7hd"></span>` : null]}</div>`;
  }
  // one moment of the reduced matrix as a picture (used by the stepper and by the book's pages)
  function Snap({ s }) {
    const b = s.best;
    return html`<${Mx} R=${s.R} C=${s.C} side=${s.k === 'row' ? i => '-' + s.min[s.R.indexOf(i)] : null} foot=${s.k === 'col' ? j => '-' + s.min[s.C.indexOf(j)] : null}
      cell=${(i, j) => { const v = s.M[i][j], z = s.pen && s.pen.find(q => q.i === i && q.j === j), last = s.opt && s.opt.some(p => p[0] === i && p[1] === j);
        return { t: z ? html`<span>0<small>(${txt(z.p)})</small></span>` : txt(v), c: (s.k === 'pen' && b.i === i && b.j === j) || last ? 'best' : v === INF ? 'dim' + (s.shut && s.shut[0] === i && s.shut[1] === j ? ' shut' : '') : v === 0 && s.k !== 'table' ? 'z' : '' }; }} />`;
  }
  // what to say at each moment
  function tell(s, D) {
    const nz = (ids) => ids.map((i, a) => [NM[i], s.min[a]]).filter(x => x[1] > 0), all = s.min && s.min.every(v => v > 0);
    if (s.k === 'table') return ['The distances. Row = from, column = to. ∞ means not allowed.', 'المسافات. الصف هو <b>من</b> والعمود هو <b>إلى</b>. وعلامة ∞ معناها ممنوع.'];
    if (s.k === 'row') return all ? [`<b>Row minimization.</b> The smallest number of each row is subtracted: ${s.min.join(', ')}.`, `خطوة <b>الصفوف</b>: طرحنا من كل صف أصغر رقم فيه: ${LR(s.min.join(', '))}.`] : [`<b>Round ${s.round}, rows.</b> ${nz(s.R).map(x => `Row ${x[0]} had no zero: subtract ${x[1]}`).join('. ')}.`, `الدورة ${s.round}، الصفوف: ${nz(s.R).map(x => `صف ${x[0]} مكنش فيه صفر، طرحنا ${x[1]}`).join('، و')}.`];
    if (s.k === 'col') return [`<b>${s.round > 1 ? `Round ${s.round}, columns` : 'Column minimization'}.</b> ${nz(s.C).map(x => `Column ${x[0]} had no zero: subtract ${x[1]}`).join('. ')}. The others stay.`, `${s.round > 1 ? `الدورة ${s.round}، الأعمدة` : 'خطوة <b>الأعمدة</b>'}: ${nz(s.C).map(x => `عمود ${x[0]} مكنش فيه صفر، طرحنا ${x[1]}`).join('، و')}. والباقي زي ما هو.`];
    if (s.k === 'pen') { const b = s.best, tie = s.ties.length > 1; return [`<b>Penalties.</b> The greatest is ${txt(s.big)}${tie ? ` (${s.ties.map(z => NM[z.i] + '-' + NM[z.j]).join(' and ')}: take the first)` : ''}. ${NM[b.i]}-${NM[b.j]}: row ${txt(b.r)} + column ${txt(b.c)}. <b>Go ${NM[b.i]} to ${NM[b.j]}.</b>`, `حسبنا <b>الـ penalties</b>. الأكبر ${txt(s.big)}${tie ? ` ومتكررة في ${s.ties.map(z => LR(NM[z.i] + '-' + NM[z.j])).join(' و ')}، ناخد الأولى` : ''}. الصف ${txt(b.r)} والعمود ${txt(b.c)}. نختار ${goB([b.i, b.j])}.`]; }
    if (s.k === 'pick') { const b = s.best; return [`<b>Remove row ${NM[b.i]} and column ${NM[b.j]}.</b> ${s.shut ? `Put ∞ in ${NM[s.shut[0]]} to ${NM[s.shut[1]]}: no going back yet.` : 'The way back is already gone.'}`, `شلنا <b>صف ${NM[b.i]} وعمود ${NM[b.j]}</b>. ${s.shut ? `وحطينا ∞ في ${LR(go(s.shut[0], s.shut[1]))} عشان ميرجعش دلوقتي.` : 'والطريق العكسي اتشال أصلا.'}`]; }
    if (s.k === 'last') return [`<b>Two rows left, one way to finish:</b> ${s.opt.map(p => `${NM[p[0]]} to ${NM[p[1]]}`).join(' and ')}.`, `فاضل صفين، وفيه طريقة واحدة تكمل اللفة: ${s.opt.map(goB).join(' و ')}.`];
    return [`<b>${s.tour.map(c => NM[c]).join(' → ')}</b><br>${s.legs.join(' + ')} = <b>${s.len}</b>, from the original table. Everything subtracted: ${s.cut} too ‡`, `المسافات من <b>الجدول الأصلي</b>:<br>${LR(s.tour.map(c => NM[c]).join(' → '))}<br>${LR(s.legs.join(' + ') + ' = <b>' + s.len + '</b>')}<br>ومجموع كل اللي طرحناه برضه ${s.cut} ‡`];
  }

  // the reader merges the two lowest frequencies until one tree is left. The letters stay unsorted on purpose
  function HuffFill({ id, h, step }) {
    const ar = useAr(), [v, setV] = H.K.useSlot(id, { k: 0, sel: [], miss: 0 }), n = h.merges.length, k = Math.min(v.k, n), q = h.queues[k].slice().sort((a, b) => a.t - b.t), done = k === n, nm = x => (x.l ? '' : x.id + ' ') + x.f;
    const tap = x => { if (done) return; if (v.sel.includes(x.id)) return setV({ ...v, sel: [] }); const sel = [...v.sel, x.id]; if (sel.length < 2) return setV({ ...v, sel, bad: null });
      const m = h.merges[k], ok = sel.includes(m.l.id) && sel.includes(m.r.id); setV(ok ? { k: k + 1, sel: [], miss: v.miss, bad: null } : { ...v, sel: [], miss: v.miss + 1, bad: sel.map(s => nm(q.find(y => y.id === s))).join(' + ') }); };
    const m = k ? h.merges[k - 1] : null, sum = m && `${nm(m.l)} + ${nm(m.r)} = <b>${m.p.f}</b>`;
    const say = v.bad ? (ar ? `لأ، ${LR(v.bad)} مش أقل اتنين. فيه رقم أصغر.` : `No: ${v.bad} are not the two lowest. Something smaller is there.`) : done ? (ar ? `شجرة واحدة وفيها ${h.n} حرف. ${v.miss ? `الغلطات: ${v.miss}.` : 'من غير ولا غلطة!'}` : `One tree with all ${h.n} characters. ${v.miss ? `Wrong tries: ${v.miss}.` : 'Not one mistake!'}`) : m ? (ar ? `تمام: ${LR(sum)} وفاضل ${n - k}.` : `Yes: ${sum}. ${n - k} to go.`) : (ar ? 'دوس على <b>أقل رقمين</b>.' : 'Tap the <b>two lowest</b> numbers.');
    return html`<div className="hf-algoF-7ex hf-in"><div className="hf-algoF-7q">${q.map(x => html`<button key=${x.id} type="button" className=${(v.sel.includes(x.id) ? 'sel' : '') + (x.l ? ' mg' : '')} aria-pressed=${String(v.sel.includes(x.id))} onClick=${() => tap(x)}>${nm(x)}</button>`)}</div>
      <p className="hf-algoF-7ask" aria-live="polite">${T(say)}</p><${Tree} h=${h} upto=${k} cur=${k - 1} bits=${false} step=${step} />
      <div className="hf-row"><button className="hf-btn" disabled=${done} onClick=${() => setV({ ...v, k: k + 1, sel: [], bad: null })}>${ar ? 'اعمل الخطوة دي' : 'Do this step'}</button><button className="hf-btn" onClick=${() => setV({ k: 0, sel: [], miss: 0 })}>${ar ? 'من الأول' : 'Start again'}</button></div></div>`;
  }
  // the reader reads the codes from the finished tree and works out both sizes
  function CodeFill({ id, h, step }) {
    const ar = useAr(), [v, setV] = H.K.useSlot(id, {}), [ck, setCk] = H.K.useSlot(id + ':c', false), key = { ...h.codes, huff: String(h.size), fix: String(h.fixed) }, ks = Object.keys(key), good = x => String(v[x] || '').replace(/[\s,]/g, '') === key[x], right = ks.filter(good).length, all = right === ks.length;
    const inp = (x, label) => html`<input type="text" inputMode="numeric" autoComplete="off" aria-label=${label} value=${v[x] || ''} className=${ck ? good(x) ? 'ok' : 'no' : ''} onInput=${e => { setV({ ...v, [x]: e.target.value }); if (ck) setCk(false); }} onChange=${() => {}} />`;
    return html`<div className="hf-algoF-7ex hf-in"><${Tree} h=${h} step=${step} />
      <div className="hf-algoF-7in">${h.letters.map(c => html`<label key=${c}><span>${c}</span>${inp(c, 'Code of ' + c)}</label>`)}</div>
      <div className="hf-algoF-7in"><label className="w"><span>Huffman</span>${inp('huff', 'Huffman size in bits')}</label><label className="w"><span>${h.n} x ${h.bits}</span>${inp('fix', 'Fixed code size in bits')}</label></div>
      <div className="hf-row"><button className="hf-btn solid" onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { setV(key); setCk(true); }}>${ar ? 'ورّيني' : 'Show me'}</button>${ck && html`<span className="hf-score"><bdi dir="ltr">${right} / ${ks.length}</bdi></span>`}</div>
      <p className="hf-algoF-7ask">${T(ck && all ? LR(h.letters.map(c => h.freq(c) + 'x' + h.codes[c].length).join(' + ') + ` = <b>${h.size}</b>`) : ar ? 'الشمال 0 واليمين 1. الحجم = مجموع التكرار × طول الكود.' : '0 = left, 1 = right. Size = sum of frequency x code length.')}</p></div>`;
  }
  // the reader fills the reduced matrix: minimums, penalties, the choice, the total
  function TspFill({ id, D }) {
    const ar = useAr(), S = reduce(D), idx = S.map((s, i) => i).filter(i => /row|col|pen|last|tour/.test(S[i].k)), Z = { n: 0, v: {}, miss: 0 }, [st, setSt] = H.K.useSlot(id, Z), fin = st.n >= idx.length, s = S[fin ? S.length - 1 : idx[st.n]], before = s.k === 'row' || s.k === 'col' ? S[idx[st.n] - 1] : s;
    const key = s.k === 'row' ? Object.fromEntries(s.R.map((i, a) => ['r' + i, s.min[a]])) : s.k === 'col' ? Object.fromEntries(s.C.map((j, b) => ['c' + j, s.min[b]])) : s.k === 'pen' ? Object.fromEntries(s.pen.map(z => ['p' + z.i + z.j, z.p])) : s.k === 'tour' ? { len: s.len } : {};
    const good = x => txt(key[x]) === String(st.v[x] || '').trim(), next = () => setSt({ n: st.n + 1, v: {}, miss: st.miss }), tapping = s.k === 'last' || (s.k === 'pen' && st.pick);
    const pass = () => { if (s.k === 'pen') setSt({ ...st, v: Object.fromEntries(Object.keys(key).map(x => [x, txt(key[x])])), pick: true, ck: false, off: false }); else next(); };
    const check = () => { if (Object.keys(key).every(good)) pass(); else setSt({ ...st, ck: true, miss: st.miss + 1 }); };
    const tap = (i, j) => { const ok = s.k === 'last' ? s.opt.some(p => p[0] === i && p[1] === j) : s.ties.some(z => z.i === i && z.j === j); if (ok) next(); else setSt({ ...st, off: true, miss: st.miss + 1 }); };
    const inp = (x, label) => html`<input type="text" inputMode="numeric" autoComplete="off" aria-label=${label} value=${st.v[x] || ''} className=${st.ck ? good(x) ? 'ok' : 'no' : ''} onInput=${e => setSt({ ...st, ck: false, v: { ...st.v, [x]: e.target.value } })} onChange=${() => {}} />`;
    const ask = fin ? tell(s, D)[ar ? 1 : 0] : st.off ? (ar ? 'مش دي. ' : 'Not that one. ') + (s.k === 'last' ? (ar ? 'دي مبتكملش لفة واحدة على كل المدن.' : 'It does not finish one circle through all cities.') : (ar ? 'فيه penalty أكبر.' : 'There is a greater penalty.')) : {
      row: ar ? `الدورة ${s.round}: اكتب <b>أصغر رقم في كل صف</b>. لو فيه صفر اكتب 0.` : `Round ${s.round}: type the <b>smallest number of each row</b>. If it has a zero, type 0.`, col: ar ? `الدورة ${s.round}: اكتب <b>أصغر رقم في كل عمود</b>. لو فيه صفر اكتب 0.` : `Round ${s.round}: type the <b>smallest number of each column</b>. If it has a zero, type 0.`,
      pen: st.pick ? (ar ? 'صح! دلوقتي دوس على <b>أكبر penalty</b>.' : 'Right! Now tap the <b>greatest penalty</b>.') : ar ? `الدورة ${s.round}: اكتب <b>الـ penalty</b> جنب كل صفر.` : `Round ${s.round}: type the <b>penalty</b> beside each zero.`, last: ar ? 'فاضل صفين. دوس على جزء <b>يكمّل اللفة</b>.' : 'Two rows left. Tap a part that <b>finishes the circle</b>.', tour: ar ? 'رتب الأجزاء من A واجمع من <b>الجدول الأصلي</b>. المسافة كام؟' : 'Order the parts from A and add the <b>original</b> distances. The total?' }[s.k];
    return html`<div className="hf-algoF-7ex hf-in"><p className="hf-algoF-7ask" aria-live="polite" style=${{ minHeight: '40px' }}>${T(ask)}</p>
      ${fin ? html`<${CityMap} D=${D} parts=${s.tour.slice(1).map((c, j) => [s.tour[j], c])} start=${0} />` : s.k === 'tour' ? html`<div><${Snap} s=${S[0]} /><div style=${{ width: '90px', margin: '8px auto 0' }}>${inp('len', 'Total distance')}</div></div>` : html`<${Mx} R=${s.R} C=${s.C} side=${s.k === 'row' ? i => inp('r' + i, 'Minimum of row ' + NM[i]) : null} foot=${s.k === 'col' ? j => inp('c' + j, 'Minimum of column ' + NM[j]) : null}
        cell=${(i, j) => { const x = before.M[i][j], z = s.k === 'pen' && s.pen.find(q => q.i === i && q.j === j); return { t: z ? tapping ? html`<span>0<small>(${txt(z.p)})</small></span>` : html`<span>0 ${inp('p' + i + j, 'Penalty of ' + NM[i] + ' to ' + NM[j])}</span>` : txt(x), c: x === INF ? 'dim' : x === 0 ? 'z' : '', on: tapping && x !== INF && (z || s.k === 'last') ? () => tap(i, j) : null }; }} />`}
      <div className="hf-algoF-7pt">${(s.k === 'last' ? s.parts.slice(0, -2) : s.parts).map(p => html`<span key=${p}>${go(p[0], p[1])}</span>`)}</div>
      <div className="hf-row">${!fin && !tapping && html`<button className="hf-btn solid" onClick=${check}>${ar ? 'صحّح' : 'Check'}</button>`}${!fin && html`<button className="hf-btn" onClick=${() => tapping ? next() : pass()}>${ar ? 'حلها وكمّل' : 'Do it for me'}</button>`}${st.n > 0 && html`<button className="hf-btn" onClick=${() => setSt(Z)}>${ar ? 'من الأول' : 'Start again'}</button>`}<span className="hf-score"><bdi dir="ltr">${Math.min(st.n, idx.length)} / ${idx.length}</bdi></span></div></div>`;
  }
  const mk = F => Object.assign(huff(F), { freq: c => F[c] });
    return { KM, reduce, huff, mk, HuffFill, CodeFill, TspFill, CityMap };
  })();
  // the exercise of Lecture 8's book, on the exam's data
  const G8 = (() => {
  // the graph kit comes with the lecture's visuals (figs-8.js): wait for it, and ask for it when no visual has been opened yet
  function Kit({ draw }) { const kit = H.K.useKit(), [, tick] = useState(0);
    useEffect(() => { if (window.ALG8) return; const id = setInterval(() => { if (window.ALG8) { clearInterval(id); tick(1); } }, 120); return () => clearInterval(id); }, []);
    return html`<div className="hf-algoF-8dr hf-in">${window.ALG8 ? draw(window.ALG8) : html`<div style=${{ display: 'none' }}><${kit.FigBlock} name="al-8-matrix" nosave=${true} /></div>`}</div>`; }
  const bd = s => `<bdi dir="ltr">${s}</bdi>`;
  const Say = ({ children }) => html`<p className="hf-algoF-8say">${T(children)}</p>`;
  const Chips = ({ items, on, pick }) => html`<div className="hf-algoF-8ch" style=${{ gridTemplateColumns: `repeat(${items.length}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} className=${on === j ? 'hf-algoF-8on' : ''} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${x}</button>`)}</div>`;
  // rows of cells; the first row is the head when head is set, the first column is the key; ltr = symbols in both languages
  const TB = ({ cols, rows, head, ltr, small }) => html`<div className=${'hf-algoF-8tb hf-in' + (small ? ' hf-algoF-8sm' : '')} dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'hf-algoF-8h' : j === 0 ? 'hf-algoF-8k' : ''}>${T(c)}</span>`))}</div>`;

  // fill the Dijkstra table: tap the next point on the graph, then type the new weights of its neighbours
  function Fill({ id, gk }) {
    const ar = useAr(), [st, setSt] = H.K.useSlot(id, { i: 0, on: false, v: {}, bad: [], m: null }), t = (en, a) => ar ? a : en;
    return html`<div className="hf-algoF-8game"><${Kit} draw=${L => {
      const g = L.GR[gk], V = g.cols || g.names, d = L.dijkstra(g), n = d.rows.length, r = d.rows[st.i], fin = st.i >= n, W = st.i ? d.rows[st.i - 1].W : Object.fromEntries(V.map(v => [v, v === g.start ? 0 : Infinity])), done = st.i ? d.rows[st.i - 1].done : [];
      const next = i => setSt({ i, on: false, v: {}, bad: [], m: null });
      const tap = v => { if (fin || st.on) return; if (done.includes(v)) return setSt({ ...st, m: [`${v} is already chosen. Its weight is final.`, `النقطة ${v} اتختارت خلاص، ووزنها نهائي.`] });
        if (W[v] !== r.wu) return setSt({ ...st, m: [`${v} has weight ${L.inf(W[v])}. Another point outside has less.`, `النقطة ${v} وزنها ${L.inf(W[v])}. فيه نقطة تانية أقل منها.`] });
        if (!r.look.length) next(st.i + 1); else setSt({ i: st.i, on: true, v: {}, bad: [], m: null }); };
      const num = x => { const q = String(x == null ? '' : x).trim().replace(/[٠-٩]/g, c => '٠١٢٣٤٥٦٧٨٩'.indexOf(c)); return q === '' ? NaN : /^(∞|inf)$/i.test(q) ? Infinity : +q; };
      const check = () => { const bad = r.look.filter(l => num(st.v[l.v]) !== r.W[l.v]); if (!bad.length) return next(st.i + 1); const l = bad[0]; setSt({ ...st, bad: bad.map(x => x.v), m: [`${l.v}: compute ${r.wu} + ${l.w}, compare it with ${L.inf(l.old)}, and write the smaller one.`, `النقطة ${l.v}: احسب ${bd(`${r.wu} + ${l.w}`)} وقارنه بـ ${L.inf(l.old)} واكتب الأصغر.`] }); };
      const ends = g.end ? [g.end] : V.filter(v => v !== g.start), line = ends.map(v => `${d.path(v).join('→')} = <b>${d.W[v]}</b>`).join(g.end ? '' : ', ');
      const msg = fin ? t(`<b>Table complete.</b> ${line}`, `<b>الجدول كمل.</b> <span class="ltr">${line}</span>`) : st.m ? t(...st.m) : st.on ? t(`<b>${r.u} (${r.wu}).</b> Type the weight of each neighbour after trying ${r.wu} + edge.`, `<b>النقطة ${bd(`${r.u} (${r.wu})`)}.</b> جرّب ${bd(r.wu + ' + edge')} واكتب وزن كل جار بعد المقارنة.`) : t(st.i ? 'Tap the next point to choose.' : `Your table starts here. Tap the first point to choose.`, st.i ? 'دوس على النقطة اللي عليها الدور.' : 'ابدأ جدولك هنا. دوس على أول نقطة هنختارها.');
      return html`<div style=${{ display: 'grid', gap: '6px' }}><${L.Graph} g=${g} tapN=${fin ? null : tap} lab=${Object.fromEntries(g.names.map(v => [v, L.inf(W[v])]))} ns=${{ ...L.mark(done, 'in'), ...(st.on ? { [r.u]: 'cur' } : {}) }} es=${fin ? L.mark(ends.flatMap(q => { const p = d.path(q); return p.slice(1).map((v, j) => L.link(g, p[j], v).k); }), 'on') : st.on ? L.mark(r.look.map(l => l.k), 'hot') : {}} label="Tap the next point" />
        <table className="alv8-t"><thead><tr><th>choose</th>${V.map(v => html`<th key=${v}>${v}</th>`)}</tr></thead><tbody>${d.rows.map((q, i) => { const cur = st.on && i === st.i; return html`<tr key=${i} className=${cur ? 'alv8-now' : ''}><td>${i < st.i || cur ? `${q.u} (${q.wu})` : ' '}</td>${V.map(v => { const l = q.look.find(x => x.v === v);
          return html`<td key=${v} className=${i < st.i && l && l.take ? 'alv8-chg' : ''}>${i < st.i ? L.inf(q.W[v]) : !cur ? '' : l ? html`<input inputMode="numeric" autoComplete="off" aria-label=${'New weight of ' + v} value=${st.v[v] == null ? '' : st.v[v]} className=${st.bad.includes(v) ? 'hf-algoF-8no' : ''} onChange=${e => setSt({ ...st, v: { ...st.v, [v]: e.target.value }, bad: st.bad.filter(x => x !== v) })} />` : L.inf(W[v])}</td>`; })}</tr>`; })}</tbody></table>
        <${Say}>${msg}</${Say}>
        <div className="hf-row" dir=${ar ? 'rtl' : 'ltr'}>${fin ? html`<button className="hf-btn" onClick=${() => next(0)}>${t('Again', 'من الأول')}</button>` : html`<button className="hf-btn solid" disabled=${!st.on || r.look.some(l => !String(st.v[l.v] == null ? '' : st.v[l.v]).trim())} onClick=${check}>${t('Check the row', 'صحّح الصف')}</button><button className="hf-btn" onClick=${() => next(st.i + 1)}>${t('Show this row', 'ورّيني الصف ده')}</button>`}</div></div>`; }} /></div>`;
  }

  // tap the edges of the tree: rule 0 = shortest edge first, rule 1 = Prim
  function Edges({ id, set, rule }) {
    const ar = useAr(), [st, setSt] = H.K.useSlot(id, { k: 0, T: [], m: null }), t = (en, a) => ar ? a : en;
    return html`<div className="hf-algoF-8game">${set.length > 1 && html`<${Chips} items=${set.map(x => x[1])} on=${st.k} pick=${k => setSt({ k, T: [], m: null })} />`}<${Kit} draw=${L => {
      const g = L.GR[set[st.k][0]], T0 = st.T.map(k => g.e.find(e => e.k === k)), n = g.names.length, fin = T0.length === n - 1;
      const tap = e => { const q = L.judge(g, rule, T0, e); setSt({ ...st, T: q.ok ? q.T.map(x => x.k) : st.T, m: q.ok ? null : [q.en, q.ar] }); };
      const sum = T0.map(e => e.w).join(' + ');
      const msg = st.m ? t('<b>No.</b> ' + st.m[0], '<b>لأ.</b> ' + st.m[1]) : fin ? t(`<b>Length = ${sum} = ${L.total(T0)}.</b> ${n - 1} edges for ${n} points: stop.`, `الطول: ${bd(`${sum} = <b>${L.total(T0)}</b>`)}. عندنا ${n - 1} خطوط لـ ${n} نقط: نقف.`) : T0.length ? t(`Good. ${T0.length} of ${n - 1} edges. Sum so far: ${L.total(T0)}.`, `تمام. معاك ${T0.length} من ${n - 1}، والمجموع لحد دلوقتي ${L.total(T0)}.`) : rule ? t(`Prim from ${g.start}: tap the cheapest edge that leaves the tree.`, `ابدأ Prim من ${g.start}: دوس على أرخص خط خارج من الـ tree.`) : t('Tap the shortest edge first.', 'دوس على أقصر خط الأول.');
      return html`<div style=${{ display: 'grid', gap: '6px' }}><${L.Graph} g=${g} tapE=${tap} es=${L.mark(st.T, 'on')} ns=${{ ...(rule ? { [g.start]: 'in' } : {}), ...L.mark(T0.flatMap(e => [e.a, e.b]), 'in') }} /><${Say}>${msg}</${Say}></div>`; }} />
      <div className="hf-row"><button className="hf-btn" disabled=${!st.T.length} onClick=${() => setSt({ ...st, T: [], m: null })}>${t('Clear', 'امسح')}</button></div></div>`;
  }

  // be the queue: tap the points in the order BFS visits them
  function Queue({ id, set }) {
    const ar = useAr(), [st, setSt] = H.K.useSlot(id, { k: 0, i: 0, m: null }), t = (en, a) => ar ? a : en;
    return html`<div className="hf-algoF-8game">${set.length > 1 && html`<${Chips} items=${set.map(x => x[1])} on=${st.k} pick=${k => setSt({ k, i: 0, m: null })} />`}<${Kit} draw=${L => {
      const g = L.GR[set[st.k][0]], b = L.bfs(g), r = b.rows[st.i - 1], fin = st.i === b.rows.length, seen = b.order.slice(0, st.i), q = r ? r.next : [g.start], par = r ? r.par : {};
      const tap = v => { if (fin) return; if (v === b.order[st.i]) return setSt({ ...st, i: st.i + 1, m: null });
        setSt({ ...st, m: seen.includes(v) ? [`${v} is already visited.`, `النقطة ${v} اتزارت خلاص.`] : q.includes(v) ? [`${v} is waiting, but it is not at the front of the queue.`, `النقطة ${v} مستنية، بس مش أول واحدة في الـ queue.`] : [`${v} is not in the queue yet: no visited point has an arrow to it.`, `النقطة ${v} لسه مدخلتش الـ queue: مفيش نقطة اتزارت وليها سهم عليها.`] }); };
      const msg = st.m ? t('<b>No.</b> ' + st.m[0], '<b>لأ.</b> ' + st.m[1]) : fin ? t(`<b>Visiting order: ${b.order.join(' ')}</b>. The thick arrows are the BFS tree.`, `ترتيب الزيارة: ${bd('<b>' + b.order.join(' ') + '</b>')}. والأسهم التخينة هي شجرة الـ BFS.`) : r ? t(r.add.length ? `${r.u} adds ${r.add.join(', ')} at the back. Who is next?` : `${r.u} adds nothing. Who is next?`, r.add.length ? `النقطة ${r.u} ضافت ${bd(r.add.join(', '))} في الآخر. مين بعدها؟` : `النقطة ${r.u} مضافتش حد. مين بعدها؟`) : t('The queue holds A. Tap the point you visit first.', 'الـ queue فيها A. دوس على أول نقطة هتزورها.');
      return html`<div style=${{ display: 'grid', gap: '6px' }}><${L.Graph} g=${g} tapN=${fin ? null : tap} ns=${{ ...L.mark(q, 'wait'), ...L.mark(seen, 'in') }} es=${L.mark(Object.keys(par).filter(v => par[v]).map(v => L.link(g, par[v], v).k), 'on')} label="Tap the points in BFS order" />
        <div className="hf-algoF-8qr"><b>Queue</b>${q.map(v => html`<i key=${v}>${v}</i>`)}</div><div className="hf-algoF-8qr"><b>Visited</b>${seen.map(v => html`<i key=${v} className="hf-algoF-8v">${v}</i>`)}</div><${Say}>${msg}</${Say}></div>`; }} />
      <div className="hf-row"><button className="hf-btn" disabled=${!st.i} onClick=${() => setSt({ ...st, i: 0, m: null })}>${t('Clear', 'امسح')}</button></div></div>`;
  }

  // fill some rows of the adjacency matrix (the rest is given)
  function Mat({ id, gk, ask }) {
    const ar = useAr(), [v, setV] = H.K.useSlot(id, {}), [ck, setCk] = H.K.useSlot(id + ':c', false), t = (en, a) => ar ? a : en;
    return html`<div className="hf-algoF-8game"><${Kit} draw=${L => { const g = L.GR[gk], V = g.names, all = ask.flatMap(u => V.map(w => [u + w, L.cell(g, u, w)])), good = k => { const q = all.find(x => x[0] === k); return v[k] != null && String(v[k]).trim() !== '' && +v[k] === q[1]; }, right = all.filter(x => good(x[0])).length;
      return html`<div style=${{ display: 'grid', gap: '7px' }}><${L.Graph} g=${g} />
        <table className="alv8-t alv8-m"><thead><tr><th></th>${V.map(w => html`<th key=${w}>${w}</th>`)}</tr></thead><tbody>${V.map(u => html`<tr key=${u}><td>${u}</td>${V.map(w => html`<td key=${w}>${!ask.includes(u) ? L.cell(g, u, w) : html`<input inputMode="numeric" autoComplete="off" aria-label=${`Row ${u}, column ${w}`} value=${v[u + w] == null ? '' : v[u + w]} className=${ck && String(v[u + w] || '').trim() ? (good(u + w) ? 'hf-algoF-8ok' : 'hf-algoF-8no') : ''} onChange=${e => { setV({ ...v, [u + w]: e.target.value }); setCk(false); }} />`}</td>`)}</tr>`)}</tbody></table>
        <div className="hf-row" dir=${ar ? 'rtl' : 'ltr'}><button className="hf-btn solid" onClick=${() => setCk(true)}>${t('Check', 'صحّح')}</button><button className="hf-btn" onClick=${() => { setV(Object.fromEntries(all.map(x => [x[0], String(x[1])]))); setCk(true); }}>${t('Show me', 'ورّيني')}</button>${ck && html`<span className="hf-score"><bdi dir="ltr">${right} / ${all.length}</bdi></span>`}</div></div>`; }} /></div>`;
  }
    return { Kit, TB, Fill, Edges, Queue, Mat };
  })();
  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const noref = s => String(s).replace(/\s*\([^()]*\bL\d[^()]*\)\s*\.?\s*$/, '');
  // "Exam 2025/26, Exam 2023/24 CS205" -> "25/26, CS205"
  const exams = s => (strip(s).match(/Exam \d{4}\/\d\d(?: CS205)?/g) || []);
  const shortSrc = s => { const e = exams(s); return e.length ? e.map(x => /CS205/.test(x) ? 'CS205' : x.slice(7, 12)).join(', ') : strip(s || ''); };
  const Ex = ({ t, k, children }) => html`<div className=${'hf-algoF-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${[].concat(children).filter(Boolean).map((x, i) => html`<p key=${i}>${typeof x === 'string' ? T(x) : x}</p>`)}</div>`;
  const TB = ({ cols, rows, head }) => html`<div className="hf-algoF-tb hf-in" style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
  const Kn = ({ items }) => html`<div className="hf-algoF-kn hf-in">${items.map((x, i) => html`<p key=${i}>${T(x)}</p>`)}</div>`;
  const F = ({ children }) => html`<div className="hf-algoF-f" dangerouslySetInnerHTML=${{ __html: children }}></div>`;
  const Big = ({ children }) => html`<p className="hf-algoF-big hf-in" dangerouslySetInnerHTML=${{ __html: [].concat(children).join('') }}></p>`;

  // several short questions on one page: every one is answered on its own, and the reason of the last tap is shown below
  function Rapid({ id, qs, cols, from = 0 }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null);
    const why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    return html`<div className="hf-algoF-rp hf-in">${qs.map(([q], i) => html`<div key=${i} className=${q.o.length === 2 ? 'tf' : ''}><p className="q">${T((from + i + 1) + '. ' + q.q)} <small>${shortSrc(q.src)}</small></p>
        <div className="os" style=${{ gridTemplateColumns: `repeat(${q.o.length === 2 ? 2 : cols[i]}, minmax(0,1fr))` }}>${q.o.map((o, j) => html`<button key=${j} className=${p[i] == null ? '' : j === q.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((ar ? 'سؤال ' : 'Question ') + (from + last + 1) + ': ' + noref(why)) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }

  // one question at a time, with a trail of right and wrong
  function Deck({ id, qs }) {
    const ar = useAr(), [i, setI] = H.K.useSlot(id + ':i', 0), [p, setP] = H.K.useSlot(id, {});
    const [q, aw] = qs[i], x = p[i], m = Math.max(...q.o.map(o => strip(o[0]).length)), right = qs.filter((c, j) => p[j] === c[0].a).length;
    return html`<div className="hf-algoF-dk hf-in">
      <div className="hf-algoF-dt" aria-hidden="true">${qs.map((c, j) => html`<i key=${j} className=${(p[j] == null ? '' : p[j] === c[0].a ? 'ok' : 'no') + (j === i ? ' cur' : '')}></i>`)}</div>
      <div className="qcard" key=${i}><span>${T((i + 1) + '. ' + q.q)}<small>${shortSrc(q.src)}</small></span></div>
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
    return html`<div className="hf-algoF-pb hf-in">
      ${tabs.length > 1 ? html`<div className="hf-algoF-tabs" role="group" aria-label=${ar ? 'المسائل' : 'Problems'}>${tabs.map((x, j) => html`<button key=${j} className=${x.s && (o[j] || 0) >= x.s.length ? 'dn' : ''} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${T(x.n)}</button>`)}</div>` : null}
      ${t.r ? html`<div className="hf-algoF-meth" key=${'r' + k}><ol>${t.r.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol></div>`
        : html`<div className="hf-algoF-ask" key=${'a' + k}><b className="pp">${T(t.from)}</b><p dir="ltr">${T(t.q)}</p></div>
      ${n ? html`<div className="hf-algoF-st" key=${'s' + k}>${t.s.slice(0, n).map((x, i) => html`<div key=${i} className="hf-in"><span className="n">${i + 1}</span><div>${x[0] ? html`<p>${T(x[0])}</p>` : null}${x.slice(1).map((f, j) => typeof f === 'function' ? html`<${G8.Kit} key=${j} draw=${f} />` : html`<${F} key=${j}>${f}</${F}>`)}</div></div>`)}</div>` : null}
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
      <div className="hf-algoF-gr">${blocks.map((b, x) => html`<div key=${x} className="hf-algoF-ft" style=${{ gridTemplateColumns: b.cols, flex: max ? '1 1 0' : '0 0 auto' }}>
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

  /* ── sorting: every pass is computed, and the reader makes it ── */
  // kind sel = tap the smallest of the rest; ins = tap the cell where the key lands; bub = swap or keep, pair by pair
  function sortRun(kind, a0) {
    const a = a0.slice(), n = a.length, st = []; let p = 1;
    if (kind === 'sel') for (let i = 0; i < n - 1; i++) { let m = i; for (let j = i + 1; j < n; j++) if (a[j] < a[m]) m = j; const b = a.slice(); [a[i], a[m]] = [a[m], a[i]]; st.push({ p: p++, b, i, ans: m, a: a.slice(), end: true }); }
    if (kind === 'ins') for (let i = 1; i < n; i++) { const b = a.slice(), key = a[i]; let j = i - 1; while (j >= 0 && a[j] > key) { a[j + 1] = a[j]; j--; } a[j + 1] = key; st.push({ p: p++, b, i, ans: j + 1, a: a.slice(), end: true }); }
    if (kind === 'bub') for (let i = 0; i < n; i++) { let sw = false; for (let j = 0; j < n - 1; j++) { const b = a.slice(), s = a[j] > a[j + 1]; if (s) { [a[j], a[j + 1]] = [a[j + 1], a[j]]; sw = true; } st.push({ p, b, j, ans: s ? 1 : 0, a: a.slice(), end: j === n - 2, sw }); } p++; if (!sw) break; }
    return st;
  }
  function SortPlay({ id, sets }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [all, setAll] = H.K.useSlot(id, {}), { kind, a } = sets[k], R = sortRun(kind, a), st = all[k] || { i: 0, bad: 0, miss: 0 }, i = Math.min(st.i, R.length), s = R[i], fin = i === R.length;
    const put = o => setAll(Object.assign({}, all, { [k]: Object.assign({}, st, o) })), hit = x => fin ? null : x === s.ans ? put({ i: i + 1, bad: 0 }) : put({ bad: 1, miss: st.miss + 1 });
    const now = fin ? R[R.length - 1].a : s.b, rows = R.slice(0, i).filter(x => x.end), cls = j => fin ? 'dn' : kind === 'bub' ? (j === s.j || j === s.j + 1 ? 'cur' : '') : kind === 'sel' ? (j < s.i ? 'dn' : j === s.i ? 'cur' : '') : j < s.i ? 'dn' : j === s.i ? 'cur' : 'dim';
    const no = st.bad ? (ar ? '<b>لأ.</b> ' : '<b>No.</b> ') : '';
    const msg = fin ? (ar ? `مترتبة بعد ${rows.length} passes. غلطاتك: ${st.miss}.` : `Sorted after ${rows.length} passes. Slips: ${st.miss}.`) : no + (kind === 'sel' ? (ar ? `الـ pass رقم ${s.p}: دوس على <b>أصغر رقم</b> في الجزء اللي لسه مترتبش. هيبدّل مع المكان المعلّم.` : `Pass ${s.p}: tap the <b>smallest</b> number of the unsorted part. It swaps with the marked place.`)
      : kind === 'ins' ? (ar ? `الـ pass رقم ${s.p}: الـ key هو <b>${now[s.i]}</b>. دوس على الخانة اللي هينزل فيها. لو مش هيتحرك دوس عليه هو.` : `Pass ${s.p}: the key is <b>${now[s.i]}</b>. Tap the cell where it lands. If it stays, tap the key itself.`)
        : (ar ? `الـ pass رقم ${s.p}: قارن {{${now[s.j]}}} مع {{${now[s.j + 1]}}}. تبدّل ولا تسيب؟` : `Pass ${s.p}: compare ${now[s.j]} with ${now[s.j + 1]}. Swap or keep?`));
    const jump = () => { let q = i; while (!R[q].end) q++; put({ i: q + 1, bad: 0 }); };
    return html`<div className="hf-algoF-gm hf-in">${sets.length > 1 ? html`<div className="hf-algoF-tabs" role="group">${sets.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${T(x.t)}</button>`)}</div>` : null}
      <div className="hf-algoF-cl" style=${{ gridTemplateColumns: `repeat(${a.length}, minmax(0,1fr))` }}>${now.map((v, j) => html`<button key=${j} className=${cls(j)} disabled=${fin || kind === 'bub'} aria-label=${'Cell ' + j + ', value ' + v} onClick=${() => hit(j)}>${v}</button>`)}</div>
      <p className="hf-algoF-ms">${T(msg)}</p>
      ${rows.length ? html`<div className="hf-algoF-ps" dir="ltr">${rows.map(r => html`<p key=${r.p}><b>${r.p}</b><span>${r.a.join(' ')}</span></p>`)}</div>` : null}
      <div className="hf-row">${!fin && kind === 'bub' ? [1, 0].map(x => html`<button key=${x} className="hf-btn solid" onClick=${() => hit(x)}>${x ? (ar ? 'بدّل' : 'Swap') : (ar ? 'سيب' : 'Keep')}</button>`) : null}${fin ? null : html`<button className="hf-btn" onClick=${jump}>${ar ? 'كمّل الـ pass' : 'Finish this pass'}</button>`}${i ? html`<button className="hf-btn" onClick=${() => put({ i: 0, bad: 0, miss: 0 })}>${ar ? 'من الأول' : 'Again'}</button>` : null}</div></div>`;
  }
  // merge sort: the split is drawn (the bigger half on the left, as in the solution of Sheet 3), the reader merges by tapping the next number
  function msRun(a) {
    const split = [[a]]; while (split[split.length - 1].some(g => g.length > 1)) split.push(split[split.length - 1].flatMap(g => g.length < 2 ? [g] : [g.slice(0, Math.ceil(g.length / 2)), g.slice(Math.ceil(g.length / 2))]));
    // join back level by level: the parts of one group on the level above
    const srt = g => g.slice().sort((x, y) => x - y), lev = split.map(l => l.map(srt)).reverse(), steps = [];
    for (let l = 1; l < lev.length; l++) { let c = 0; lev[l].forEach((g, q) => { const need = split[split.length - 1 - l][q].length; const parts = []; let s = 0; while (s < need) { parts.push(lev[l - 1][c]); s += lev[l - 1][c].length; c++; } if (parts.length > 1) steps.push({ l, q, L: parts[0], R: parts[1], out: g }); }); }
    return { split, lev, steps };
  }
  const takes = ({ L, R, out }) => { let i = 0, j = 0; return out.map(() => (j >= R.length || (i < L.length && L[i] <= R[j]) ? (i++, 0) : (j++, 1))); };
  function MergePlay({ id, sets }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [all, setAll] = H.K.useSlot(id, {}), a = sets[k].a, { split, lev, steps } = msRun(a), st = all[k] || { m: 0, t: 0, bad: 0, miss: 0 }, fin = st.m >= steps.length, s = steps[st.m];
    const put = o => setAll(Object.assign({}, all, { [k]: Object.assign({}, st, o) })), tk = fin ? [] : takes(s), done = tk.slice(0, st.t), i = done.filter(x => !x).length, j = done.length - i;
    const go = o => put(o.t >= s.out.length ? { m: st.m + 1, t: 0, bad: 0, ...o.miss ? { miss: o.miss } : {} } : Object.assign({ bad: 0 }, o)), hit = side => (side ? s.R[j] : s.L[i]) === s.out[st.t] ? go({ t: st.t + 1 }) : put({ bad: 1, miss: st.miss + 1 });
    const known = (l, q) => l === 0 || steps.slice(0, st.m).some(x => x.l === l && x.q === q) || (!steps.some(x => x.l === l && x.q === q) && steps.slice(0, st.m).filter(x => x.l < l).length === steps.filter(x => x.l < l).length);
    const Row = ({ l, f }) => html`<div className="hf-algoF-gr2">${l.map((g, q) => html`<span key=${q} style=${{ flexGrow: g.length }} className=${f && !f(q) ? 'w' : ''}>${f && !f(q) ? '?' : g.join(' ')}</span>`)}</div>`;
    const Side = ({ g, p, side }) => html`<div className="hf-algoF-sd">${g.map((v, q) => html`<button key=${q} className=${q < p ? 'out' : q === p ? 'cur' : ''} disabled=${q !== p} aria-label=${(side ? 'Right part, ' : 'Left part, ') + v} onClick=${() => hit(side)}>${v}</button>`)}</div>`;
    return html`<div className="hf-algoF-gm hf-in">${sets.length > 1 ? html`<div className="hf-algoF-tabs" role="group">${sets.map((x, q) => html`<button key=${q} aria-pressed=${String(q === k)} onClick=${() => setK(q)}>${T(x.t)}</button>`)}</div>` : null}
      <div dir="ltr" style=${{ display: 'grid', gap: '4px' }}>${split.map((l, q) => html`<${Row} key=${'s' + q} l=${l} />`)}<p className="hf-algoF-ln">merge</p>${lev.slice(1).map((l, q) => html`<${Row} key=${'m' + q} l=${l} f=${x => known(q + 1, x)} />`)}</div>
      ${fin ? null : html`<div className="hf-algoF-mg" dir="ltr"><${Side} g=${s.L} p=${i} side=${0} /><${Side} g=${s.R} p=${j} side=${1} /><p>${s.out.slice(0, st.t).join(' ') || '...'}</p></div>`}
      <p className="hf-algoF-ms">${T(fin ? (ar ? `خلصت. مترتبة، وغلطاتك ${st.miss}.` : `Done: sorted. Slips: ${st.miss}.`) : (st.bad ? (ar ? '<b>لأ.</b> التاني أصغر. ' : '<b>No.</b> The other one is smaller. ') : '') + (ar ? 'دوس على الرقم اللي عليه الدور: <b>الأصغر</b> من أول الجزئين.' : 'Tap the number that comes next: the <b>smaller</b> of the two fronts.'))}</p>
      <div className="hf-row">${fin ? null : html`<button className="hf-btn" onClick=${() => put({ m: st.m + 1, t: 0, bad: 0 })}>${ar ? 'كمّل الـ merge ده' : 'Finish this merge'}</button>`}${st.m || st.t ? html`<button className="hf-btn" onClick=${() => put({ m: 0, t: 0, bad: 0, miss: 0 })}>${ar ? 'من الأول' : 'Again'}</button>` : null}</div></div>`;
  }
  // put the lines of an algorithm in order: tap the next line. Equal lines may come in any order
  function Lines({ id, sets }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [all, setAll] = H.K.useSlot(id, {}), code = sets[k].code, n = code.length, st = all[k] || { t: [], bad: -1, miss: 0 }, fin = st.t.length === n;
    const put = o => setAll(Object.assign({}, all, { [k]: Object.assign({}, st, o) })), mix = code.map((_, i) => i).sort((x, y) => (x * 7 + 3) % 11 - (y * 7 + 3) % 11 || x - y).filter(i => !st.t.includes(i));
    const hit = i => code[i].trim() === code[st.t.length].trim() ? put({ t: st.t.concat(i), bad: -1 }) : put({ bad: i, miss: st.miss + 1 });
    return html`<div className="hf-algoF-gm hf-in">${sets.length > 1 ? html`<div className="hf-algoF-tabs" role="group">${sets.map((x, q) => html`<button key=${q} className=${all[q] && all[q].t.length === x.code.length ? 'dn' : ''} aria-pressed=${String(q === k)} onClick=${() => setK(q)}>${T(x.t)}</button>`)}</div>` : null}
      <div className="hf-algoF-cd" dir="ltr">${st.t.map((x, i) => html`<div key=${'d' + i}>${code[i]}</div>`)}${mix.map(i => html`<button key=${'b' + i} className=${st.bad === i ? 'no' : ''} onClick=${() => hit(i)}>${code[i].trim()}</button>`)}</div>
      <p className="hf-algoF-ms">${T(fin ? (ar ? `كاملة. غلطاتك: ${st.miss}. دلوقتي اكتبها على ورقة من غير ما تبص.` : `Complete. Slips: ${st.miss}. Now write it on paper without looking.`) : st.bad >= 0 ? (ar ? '<b>لأ.</b> السطر ده مش دوره دلوقتي.' : '<b>No.</b> That line does not come now.') : (ar ? `دوس على السطر رقم ${st.t.length + 1}.` : `Tap line ${st.t.length + 1}.`))}</p>
      <div className="hf-row">${fin ? null : html`<button className="hf-btn" onClick=${() => put({ t: code.map((_, i) => i), bad: -1 })}>${ar ? 'ورّيني كلها' : 'Show it all'}</button>`}${st.t.length ? html`<button className="hf-btn" onClick=${() => put({ t: [], bad: -1, miss: 0 })}>${ar ? 'من الأول' : 'Again'}</button>` : null}</div></div>`;
  }
  // a table to type numbers in: a cell is a text, or { a: right value }
  function Typed({ id, head, cols, rows, after }) {
    const ar = useAr(), [v, setV] = H.K.useSlot(id, {}), [ck, setCk] = H.K.useSlot(id + ':c', false), all = []; rows.forEach((r, i) => r.forEach((c, j) => { if (c && typeof c === 'object') all.push([i + '.' + j, String(c.a)]); }));
    const num = x => String(x == null ? '' : x).trim().replace(/[٠-٩]/g, c => '٠١٢٣٤٥٦٧٨٩'.indexOf(c)), ok = k => num(v[k]) === all.find(x => x[0] === k)[1], right = all.filter(x => ok(x[0])).length;
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '8px' }}><div className="hf-algoF-ft" style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${head.map((h, j) => html`<span key=${'h' + j} className="h">${T(h)}</span>`)}
      ${rows.map((r, i) => r.map((c, j) => { const k = i + '.' + j; return c && typeof c === 'object' ? html`<input key=${k} type="text" inputMode="numeric" autoComplete="off" aria-label=${`Row ${i + 1}, ${head[j]}`} value=${v[k] == null ? '' : v[k]} className=${ck && num(v[k]) ? (ok(k) ? 'ok' : 'no') : ''} onChange=${e => { setV(Object.assign({}, v, { [k]: e.target.value })); setCk(false); }} />` : html`<span key=${k} className=${j === 0 ? 'k' : ''}>${T(c)}</span>`; }))}</div>
      <div className="hf-row"><button className="hf-btn solid" disabled=${!Object.keys(v).length} onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { setV(Object.fromEntries(all)); setCk(true); }}>${ar ? 'اعرض الإجابة' : 'Show the answer'}</button>${ck && html`<span className="hf-score"><bdi dir="ltr">${right} / ${all.length}</bdi></span>`}</div>
      ${ck && after ? html`<p className="hf-p small">${T(after)}</p>` : null}</div>`;
  }

  /* ── the numbers of the problems ── */
  // Rabin-Karp: the hash of the 25/26 final
  const val = (s, base) => [...s].reduce((h, c) => h * 26 + c.charCodeAt(0) - 97 + base, 0), hash = (s, base) => val(s, base) % 100, wins = (x, m) => Array.from({ length: x.length - m + 1 }, (_, s) => x.slice(s, s + m));
  // the exam's five cities, and five cities of our own
  const INF = Infinity, KM = G7.KM, OURS = [[INF, 9, 4, 8, 7], [9, INF, 6, 3, 10], [4, 6, INF, 9, 5], [8, 3, 9, INF, 6], [7, 10, 5, 6, INF]];
  const H5 = G7.mk({ A: 180, B: 191, C: 5, D: 15, E: 226 }), HP = G7.mk({ A: 60, B: 9, C: 12, D: 25, E: 70 }), HM = G7.mk({ K: 45, L: 13, M: 12, N: 16, O: 9, P: 5 });
  const S10 = [10, 14, 19, 26, 27, 31, 33, 35, 42, 44], SB = [10, 17, 23, 26, 29, 31, 40, 41], OU = [4, 9, 12, 20, 25, 33, 41, 48, 56, 63];
  const CODE = {
    ins: ['for j = 2 to A.length', '  key = A[j]', '  i = j - 1', '  while i > 0 and A[i] > key', '    A[i + 1] = A[i]', '    i = i - 1', '  A[i + 1] = key'],
    sel: ['for i = 1 to n - 1', '  min = i', '  for j = i + 1 to n', '    if list[j] < list[min] then', '      min = j', '  if min != i then', '    swap list[min] and list[i]'],
    bub: ['for i = 0 to loop-1 do:', '  swapped = false', '  for j = 0 to loop-2 do:', '    if list[j] > list[j+1] then', '      swap(list[j], list[j+1])', '      swapped = true', '  if (not swapped) then break', 'return list'],
    lin: ['procedure linear_search (list, value)', '  for each item in the list', '    if match item == value', '      return the item\'s location', '    end if', '  end for', 'end procedure'],
    bin: ['Low = 0;  High = n - 1;', 'while Low <= High do {', '  Mid = (Low + High) / 2;', '  if key = A[Mid] then return Mid;', '  if key < A[Mid] then High = Mid-1;', '  else Low = Mid + 1;  }', 'return -1;'],
    ms: ['if n > 1', '  copy the first half to B', '  copy the second half to C', '  Mergesort(B)', '  Mergesort(C)', '  Merge(B, C, A)'],
    mg: ['i = 0;  j = 0;  k = 0', 'while i < p and j < q do', '  if B[i] <= C[j]', '    A[k] = B[i];  i = i + 1', '  else', '    A[k] = C[j];  j = j + 1', '  k = k + 1', 'copy what is left to A']
  };
  // one pass of quick sort as in Sheet 3: the pivot is the first element, i stops at a value >= p, j at a value <= p
  function qsPass(a0) {
    const a = a0.slice(), p = a[0], out = []; let i = 0, j = a.length;
    for (;;) { do i++; while (i < a.length && a[i] < p); do j--; while (a[j] > p); if (i >= j) { out.push({ end: true, i: a[i], j: a[j] }); [a[0], a[j]] = [a[j], a[0]]; out[out.length - 1].a = a.slice(); out[out.length - 1].at = j; return out; } const r = { i: a[i], j: a[j] }; [a[i], a[j]] = [a[j], a[i]]; r.a = a.slice(); out.push(r); }
  }
  // the ten choice questions of our own mock: [question, [reasons in Arabic]] in the same shape as the course's questions
  const mk = (q, a, o) => [{ q, a, o: o.map(x => [x[0], x[1]]) }, o.map(x => fm(x[2]))];
  const MOCK = [
    mk('Which list is in order from slow to fast growth?', 2, [['n, log n, n<sup>2</sup>', 'log n grows slower than n.', 'الـ {{log n}} أبطأ من n.'], ['log n, n<sup>2</sup>, n log n', 'n log n grows slower than n<sup>2</sup>.', 'الـ {{n log n}} أبطأ من {{n<sup>2</sup>}}.'], ['√n, n, n log n', 'Correct.', 'صح.'], ['2<sup>n</sup>, n<sup>3</sup>, n!', '2<sup>n</sup> grows faster than n<sup>3</sup>.', 'الـ {{2<sup>n</sup>}} أسرع من {{n<sup>3</sup>}}.']]),
    mk('5n<sup>2</sup> + 40n + 9 is', 1, [['O(n)', 'n<sup>2</sup> is the largest term, not n.', 'أكبر حد هو {{n<sup>2</sup>}} مش n.'], ['O(n<sup>2</sup>)', 'Correct. Drop the lower terms and the factor 5.', 'صح. ارمي الحدود الصغيرة والـ 5.'], ['O(5n<sup>2</sup>)', 'Use the simplest form: no constant.', 'اكتب أبسط شكل من غير ثابت.'], ['O(n<sup>3</sup>)', 'We take the smallest class that is right.', 'بناخد أصغر class صح.']]),
    mk('How many times is the test of for(i=0; i&lt;8; i++) made?', 3, [['1', 'Only the start i = 0 happens once.', 'البداية بس هي اللي مرة.'], ['7', 'The body alone already runs 8 times.', 'الـ body لوحده بيلف 8 مرات.'], ['8', 'That is the body.', 'ده عدد مرات الـ body.'], ['9', 'Correct. 8 times yes, once no.', 'صح. 8 مرات أيوه ومرة لأ.']]),
    mk('At most how many comparisons does binary search make on 100 sorted items?', 1, [['6', '2<sup>6</sup> = 64 is smaller than 100.', 'الـ {{2<sup>6</sup> = 64}} أقل من 100.'], ['7', 'Correct. floor(log<sub>2</sub> 100) + 1 = 6 + 1.', 'صح. {{floor(log<sub>2</sub> 100) + 1 = 6 + 1}}.'], ['50', 'That is half the list, not halving again and again.', 'ده نص القايمة مرة واحدة، مش تقسيم متكرر.'], ['100', 'That is linear search.', 'ده الـ linear search.']]),
    mk('The list 3 5 9 | 7 2 is in the middle of insertion sort. After the next pass it is', 0, [['3 5 7 9 2', 'Correct. The key 7 passes only 9.', 'صح. الـ key هو 7 وبيعدي 9 بس.'], ['2 5 9 7 3', 'That is a selection step: smallest with first.', 'دي خطوة selection: الأصغر مع الأول.'], ['3 5 9 2 7', 'The key is 7, the first of the unsorted part.', 'الـ key هو 7 مش 2.'], ['2 3 5 7 9', 'That needs two passes.', 'دي محتاجة اتنين passes.']]),
    mk('Quick sort on an array that is already sorted, pivot = first element, takes', 2, [['O(n)', 'Even the first pass alone needs n steps.', 'أول pass لوحدها محتاجة n.'], ['O(n log n)', 'That needs parts of similar size.', 'دي محتاجة جزئين قريبين من بعض.'], ['O(n<sup>2</sup>)', 'Correct. One part is empty every time.', 'صح. جزء منهم فاضي كل مرة.'], ['O(log n)', 'Reading the list once already needs n steps.', 'قراية القايمة مرة واحدة محتاجة n.']]),
    mk('Six letters with a fixed length code need', 1, [['2 bits each', '2 bits give only 4 codes.', 'الـ 2 bits بيدوا 4 أكواد بس.'], ['3 bits each', 'Correct. 2<sup>3</sup> = 8 is enough for 6.', 'صح. {{2<sup>3</sup> = 8}} كفاية لـ 6.'], ['4 bits each', 'It works but wastes a bit.', 'تنفع بس بتضيّع bit.'], ['6 bits each', 'We count codes, not letters.', 'العدد بتاع الأكواد مش الحروف.']]),
    mk('An undirected connected graph has 9 nodes and 14 edges. Its spanning tree has', 0, [['8 edges', 'Correct. n - 1.', 'صح. {{n - 1}}.'], ['9 edges', 'That would close a cycle.', 'كده هيبقى فيه cycle.'], ['13 edges', 'n - 1 uses the nodes, not the edges.', 'الـ {{n - 1}} على النقط مش على الخطوط.'], ['14 edges', 'That is the whole graph.', 'دي الرسمة كلها.']]),
    mk('A chosen point has weight 7. The edge to v is 5 and v has 12 now. Then v', 2, [['becomes 5', 'The weight is counted from the start.', 'الوزن بيتحسب من البداية.'], ['becomes 7', 'The edge must be added.', 'لازم تزود الخط.'], ['stays 12', 'Correct. 7 + 5 = 12 is not smaller.', 'صح. {{⁦7 + 5 = 12⁩}} مش أصغر.'], ['becomes 24', 'Never add the old weight.', 'مبنزودش الوزن القديم.']]),
    mk('Which one is solved exactly by a greedy algorithm?', 3, [['Travelling salesman', 'Greedy gives only an approximation.', 'الـ greedy بيدي حل تقريبي.'], ['Knapsack', 'It is in the approximation list of the slides.', 'دي في قايمة التقريبي في السلايد.'], ['Every DP problem', 'This is the False sentence of three finals.', 'دي الجملة الغلط بتاعة تلات فاينالات.'], ['Huffman codes', 'Correct. Also MST and shortest paths.', 'صح. وكمان MST و shortest paths.']])
  ];

  H.chapters.algo.final = {
    title: 'Trace It, Count It, Pass It', kicker: 'Final revision', run: 'final revision',
    ar: { title: 'شغّلها بإيدك، وعد خطواتها', kicker: 'المراجعة النهائية', run: 'المراجعة النهائية' },
    pages(K, kit) {
      const { P, Def, Box, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, Grow, Gap, Go } = K;
      // headings and hand notes may hold a {{piece}} that keeps its own order
      const rich = C => ({ children, ...o }) => html`<${C} ...${o}>${typeof children === 'string' ? T(children) : children}</${C}>`, H1 = rich(K.H1), H2 = rich(K.H2), H3 = rich(K.H3), Hand = rich(K.Hand);
      const A = kit.lang === 'ar', t = (en, ar) => fm(A ? ar : en), X = (en, ar) => T(A ? ar : en);
      // the doctors' questions of any lecture, found by a unique piece of their text
      const AQ = n => ((window.AR && window.AR.algo && window.AR.algo.lectures && window.AR.algo.lectures[n]) || {}).quiz || [];
      const get = (n, re) => { const l = kit.course.lectures.find(l => l.n === n), i = l.quiz.findIndex(x => /Exam/.test(x.src || '') && re.test(strip(x.q))), q = l.quiz[i], a = AQ(n)[i]; return q ? [Object.assign({}, q, { o: q.o.map(o => [o[0], noref(o[1])]) }), a && a.map(noref)] : null; };
      const wide = q => { const m = Math.max(...q.o.map(o => strip(o[0]).length)); return m <= 7 ? 4 : m <= 21 ? 2 : 1; };
      const list = res => res.map(([n, re]) => get(n, re)).filter(Boolean);
      const rq = (id, ...res) => { const qs = list(res); return html`<${Rapid} id=${id} qs=${qs} cols=${qs.map(g => wide(g[0]))} />`; };
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const p = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const watch = (en, ar) => html`<${Box} kind="watch">${S(en, ar)}</${Box}>`;
      const exam = el => html`<${Box} kind="exam">${el}</${Box}>`;
      const ex = (h, lines, k) => html`<${Ex} t=${h} k=${k}>${lines}</${Ex}>`;
      const kn = (en, ar) => html`<${Kn} items=${A ? ar : en} />`;
      const fig = (name, en, ar) => html`<${Fig} name=${name} head=${t(en, ar)} />`;
      const code = (...l) => html`<div className="hf-algoF-ps2"><${K.Code} lines=${l} /></div>`;
      const sec = n => t('L' + n + ' · ' + LEC[n - 1].en, 'محاضرة ' + n + ' · ' + LEC[n - 1].ar);
      const know = n => html`<${H2}>${t('L' + n + ': you must know', 'محاضرة ' + n + ': لازم تعرف')}</${H2}>`;
      // the head of a problem page: what it is, and where it came from
      const pb = (en, ar, y, m) => html`<div><${H2}>${t(en, ar)}</${H2}><p className="hf-algoF-src">${T(y ? t('Final ' + y + ' · ' + m + ' marks', 'فاينل {{' + y + '}}، بـ ' + m + ' درجات') : t('Our own numbers', 'أرقام من عندنا'))}</p></div>`;
      // a tab of the problems: st = one step (words, then lines or drawings), Fq = an exam problem, V = a variant of ours, R = the recipe
      const st = (en, ar, ...f) => [A ? ar : en].concat(f);
      const Fq = (n, y, w, q, s) => ({ n, from: t((/^Sheet/.test(y) ? '' : 'Final ') + y + ' · ' + w, (/^Sheet/.test(y) ? 'سؤال {{' : 'فاينل {{') + y + ' · ' + w + '}}'), q, s });
      const V = (q, s, n) => ({ n: n || t('ours', 'من عندنا'), from: t('Our variant, new numbers', 'تدريب من عندنا بأرقام جديدة'), q, s });
      const R = (en, ar) => ({ n: t('Recipe', 'الوصفة'), r: A ? ar : en });
      const Gr = (gk, f) => L => html`<${L.Graph} g=${L.GR[gk]} ...${f ? f(L, L.GR[gk]) : {}} />`;
      // the sentences that came most often; the count is read from the questions' own sources
      const TOP = [[7, /^A greedy algorithm can be used/, 'Greedy can solve all DP problems'], [2, /^An O \(log N\)/, 'O(log N) is slower than O(N)'], [6, /^The worst-case complexity of selection/, 'Selection sort, worst: O(n<sup>2</sup>)'],
        [4, /^Binary search is a fast/, 'Binary search is O(log n)'], [4, /^Binary search is always/, 'Binary is always faster than linear'], [6, /^Average case running time/, 'Bubble sort, average: O(n log n)'], [5, /^Which of the following sorting/, 'The fastest sort of the four'],
        [8, /^Which algorithm finds/, 'Single-source shortest path'], [4, /^The basic operation/, 'It compares the element with the array']];
      return [
        /* ── how to use, opener, map ── */
        page(html`
          <${H2}>${t('How to use this book', 'إزاي تستخدم الكتاب ده')}</${H2}>
          <div className="hf-algoF-steps hf-in">
            <p><b>1</b><span>${X('<b>Rate yourself</b> below, one tap per lecture.', '<b>قيّم نفسك</b> تحت، دوسة لكل محاضرة.')}</span></p>
            <p><b>2</b><span>${X('<b>The papers</b>: marks, hot list, sentences that repeat.', '<b>الامتحانات</b>: الدرجات والـ hot list والجمل اللي بتتكرر.')}</span></p>
            <p><b>3</b><span>${X('<b>Lectures</b>, in the order the finals weigh them.', '<b>المحاضرات</b>، بترتيب درجاتها في الفاينل.')}</span></p>
            <p><b>4</b><span>${X('<b>The problems</b>, with a pencil. Then our mock final.', '<b>المسائل</b> بالقلم، وبعدها الفاينل التجريبي بتاعنا.')}</span></p>
          </div>
          <${Ready} />
          <${ReadySum} />`, t('How to use this book', 'إزاي تستخدم الكتاب')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">★</span><span className="t">${A ? html`المراجعة النهائية<br/>Algorithms` : html`Final revision<br/>Algorithms`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Trace It, Count It, Pass It', 'شغّلها بإيدك، وعد خطواتها')}</${H1}></div>
          <${Talk} who="dev">${X('Nine lectures full of algorithms. Do I have to memorise all of it?', 'تسع محاضرات كلهم algorithms. لازم أحفظ كل ده؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('No. I read all four finals. They ask you to <b>run</b> the same few by hand: a tree, a table, a queue, a matrix.', 'لأ. أنا قريت الأربع فاينالات. بيطلبوا منك <b>تشغّل</b> نفس الكام واحد بإيدك: شجرة وجدول و queue ومصفوفة.')}</${Talk}>
          <${Talk} who="cpu">${X('Be me for two hours. One line at a time, no guessing.', 'خليك مكاني ساعتين. سطر سطر، ومن غير تخمين.')}</${Talk}>`, t('Opener', 'البداية')),

        page(html`
          <${H2}>${t('The big picture: nine stops', 'الصورة الكبيرة: تسع محطات')}</${H2}>
          <div className="hf-algoF-legend hf-in">${[1, 2, 3, 4].map(g => html`<span key=${g}><i className=${'hf-algoF-g' + g}></i>${T(GRP[g][A ? 1 : 0])}</span>`)}</div>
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
          ${p('Four finals: three of <b>60 marks</b> and the CS205 paper of 50. Always 2 hours.', 'معانا أربع فاينالات: تلاتة من <b>60 درجة</b>، وورقة CS205 من 50. دايمًا ساعتين.')}
          <${Paper} />
          ${p('Short questions are 10 to 20 marks. The rest is written, and most of it is <b>running an algorithm by hand</b>.', 'الأسئلة القصيرة من 10 لـ 20 درجة. والباقي مقالي، ومعظمه <b>تشغيل algorithm بإيدك</b>.')}`, t('Anatomy of the final', 'تشريح الفاينل')),

        page(html`
          <${H2}>${t('Marks of the written part', 'درجات المقالي')}</${H2}>
          <${Types} />
          <${Hand} red=${true}>${t('one tree from a graph in every final', 'فيه MST في كل فاينل')}</${Hand}>`),

        page(html`
          <${H2}>${t('The hot list', 'الـ hot list')}</${H2}>
          ${p('60 True/False and choice questions, counted. <b>Blue</b>: 25/26 and 24/25. <b>Orange</b>: the two papers of 23/24.', 'عدّينا 60 سؤال صح وغلط واختياري. <b>الأزرق</b> {{25/26}} و {{24/25}}، <b>والبرتقالي</b> ورقتين {{23/24}}.')}
          <${Hot} />`),

        page(html`
          <${H2}>${t('Sentences that come back', 'جمل بترجع بالنص')}</${H2}>
          <${TB} head=${true} cols="1fr 84px 26px" rows=${[['Sentence', 'Answer', '×']].concat(TOP.map(([n, re, s]) => { const g = get(n, re); return g ? [s, strip(g[0].o[g[0].a][0]), String(exams(g[0].src).length)] : ['', '', '']; }))} />
          <${Hand}>${t('× = in how many finals', '× يعني جت في كام فاينل')}</${Hand}>`),

        page(html`
          <${H2}>${t('Where the papers are not clear', 'الورق مش واضح في إيه')}</${H2}>
          ${kn([
            '<b>25/26, recurrences.</b> "Quadratic amount (i.e, cN)". Quadratic means cN<sup>2</sup>. Write which one you took: cN<sup>2</sup> gives O(N<sup>2</sup>), cN gives O(N log N).',
            '<b>25/26, Rabin-Karp.</b> int(s) is not defined. State it: a = 97 or a = 1. The match is at index 3 both ways.',
            '<b>Dijkstra</b> in 24/25 and 23/24 names no start and no end. We take the left point and the right point, as in the slides.',
            '<b>MST in 24/25</b> has points without names. Name them yourself on the drawing.',
            '<b>23/24, TSP choice</b>: the expected answer is "a minimum spanning trees". It gives only an <b>approximate</b> tour ‡.'
          ], [
            '<b>فاينل {{25/26}}، الـ recurrences:</b> مكتوب quadratic وجنبها {{cN}}. كلمة quadratic معناها {{cN<sup>2</sup>}}. اكتب إنت أخدت أنهي: {{cN<sup>2</sup>}} بتدي {{O(N<sup>2</sup>)}}، و {{cN}} بتدي {{O(N log N)}}.',
            '<b>فاينل {{25/26}}، سؤال Rabin-Karp:</b> الـ {{int(s)}} مش متعرفة. اكتب اختيارك: {{a = 97}} أو {{a = 1}}. المكان index 3 في الحالتين.',
            '<b>أسئلة Dijkstra</b> في {{24/25}} و {{23/24}} مش كاتبة البداية والنهاية. بناخد النقطة الشمال والنقطة اليمين زي السلايدات.',
            '<b>الـ MST في {{24/25}}</b> نقطه من غير أسامي. سمّيها بنفسك على الرسمة.',
            '<b>اختياري الـ TSP في {{23/24}}:</b> الإجابة المطلوبة "a minimum spanning trees"، وهي بتدي جولة <b>تقريبية</b> بس ‡.'
          ])}
          <${Hand}>${t('there is no official key for any final', 'مفيش مفتاح رسمي لأي فاينل')}</${Hand}>`),

        /* ── formula sheets ── */
        page(html`
          <${H1}>${t('Sheet 1: the growth line', 'ورقة 1: خط النمو')}</${H1}>
          ${p('Ten orders, from slow growth to fast. Tap them in order.', 'عشر رتب من الأبطأ في الزيادة للأسرع. دوس عليهم بالترتيب.')}
          <${G2.Line10} />
          <${TB} cols="1fr 1fr" rows=${[['i = i + 1', 'n rounds'], ['i = i * 2, i = i / 2', 'log n rounds'], ['n loop, log loop inside', 'n log n'], [t('stop when the sum passes n', 'تقف لما المجموع يعدي n'), '√n']]} />`, t('Formula sheets', 'أوراق القوانين')),

        page(html`
          <${H2}>${t('Sheet 2: every complexity', 'ورقة 2: كل الـ complexities')}</${H2}>
          <${TB} head=${true} cols="1.15fr 1fr 1fr .8fr" rows=${[['', 'Best', 'Average', 'Worst'], ['Linear search', '1', 'n', 'n'], ['Binary search', '1', 'log n', 'log n'], ['Insertion', 'n', 'n<sup>2</sup>', 'n<sup>2</sup>'], ['Selection', 'n<sup>2</sup>', 'n<sup>2</sup>', 'n<sup>2</sup>'], ['Bubble', t('n, with the flag ‡', 'بالـ flag: n ‡'), 'n<sup>2</sup>', 'n<sup>2</sup>'], ['Merge', 'n log n', 'n log n', 'n log n'], ['Quick', 'n log n', 'n log n', 'n<sup>2</sup>']]} />
          ${kn(['Merge sort needs <b>Θ(n)</b> extra space.', 'Stable: insertion, bubble ‡, merge ‡. Not stable: selection ‡, quick ‡.', 'Huffman O(n log n). Dijkstra with a matrix and an array O(V<sup>2</sup>) ‡.'], ['الـ merge sort محتاج <b>Θ(n)</b> زيادة.', 'الـ stable هما insertion و bubble ‡ و merge ‡. ومش stable: selection ‡ و quick ‡.', 'طريقة Huffman بـ {{O(n log n)}}. و Dijkstra بمصفوفة و array بـ {{O(V<sup>2</sup>)}} ‡.'])}`),

        page(html`
          <${H2}>${t('Sheet 3: the Master theorem', 'ورقة 3: الـ Master theorem')}</${H2}>
          <${Big}>${'T(n) = aT(n/b) + n<sup>k</sup> log<sup>p</sup> n'}</${Big}>
          <${TB} head=${true} cols="1.05fr .8fr 1.35fr" rows=${[['Compare', 'p', 'Answer'], ['1. log<sub>b</sub> a &gt; k', t('any', 'أي قيمة'), 'O(n<sup>log<sub>b</sub> a</sup>)'], ['2. log<sub>b</sub> a = k', 'p &gt; -1', 'O(n<sup>k</sup> log<sup>p+1</sup> n)'], ['', 'p = -1', 'O(n<sup>k</sup> log log n)'], ['', 'p &lt; -1', 'O(n<sup>k</sup>)'], ['3. log<sub>b</sub> a &lt; k', 'p &ge; 0', 'O(n<sup>k</sup> log<sup>p</sup> n)'], ['', 'p &lt; 0', 'O(n<sup>k</sup>)']]} />
          ${ex(t('When n gets smaller by subtraction', 'لما الـ n تقل بالطرح'), ['T(n) = aT(n-b) + n<sup>k</sup>', t('a &lt; 1: O(n<sup>k</sup>). a = 1: O(n<sup>k+1</sup>). a &gt; 1: O(n<sup>k</sup> a<sup>n/b</sup>).', 'لو {{a &lt; 1}} يبقى {{O(n<sup>k</sup>)}}. ولو {{a = 1}} يبقى {{O(n<sup>k+1</sup>)}}. ولو {{a &gt; 1}} يبقى {{O(n<sup>k</sup> a<sup>n/b</sup>)}}.')], true)}`),

        /* ── the lectures, in the order the finals weigh them ── */
        page(html`
          ${know(8)}
          <${TB} head=${true} cols=".8fr 1.1fr 1.2fr 1fr" rows=${A ? [['', 'Dijkstra', 'MST', 'BFS'], ['بيطلع', 'أقصر طريق من البداية', 'أرخص شجرة توصل الكل', 'ترتيب الزيارة'], ['كل خطوة', 'أقل <b>وزن</b> من اللي فاضلين', 'أقصر <b>خط</b> من غير cycle', 'أول الـ queue'], ['بيقارن', 'وزن النقطة زائد الخط', 'الخط لوحده', 'مش بيبص للأوزان']]
            : [['', 'Dijkstra', 'MST', 'BFS'], ['Finds', 'shortest path from a start', 'cheapest tree joining all', 'visiting order by levels'], ['Each step', 'least <b>weight</b> of all left', 'shortest <b>edge</b>, no cycle', 'front of the queue'], ['Compares', 'weight + length', 'edge only', 'nothing']]} />
          ${kn(['A tree of n points has <b>n - 1 edges</b>. Stop there.', '<b>Prim</b> grows one tree from a start. The general greedy method takes the shortest edge anywhere. Same total.'], ['شجرة فيها n نقطة فيها <b>{{n - 1}} خط</b>. اقف عندها.', 'طريقة <b>Prim</b> بتكبّر شجرة واحدة من البداية. والطريقة العامة بتاخد أقصر خط في أي حتة. والمجموع واحد.'])}
          ${watch('The MST is <b>not</b> a set of shortest paths. Do not answer one with the other.', 'الـ MST <b>مش</b> مجموعة أقصر طرق. متجاوبش واحدة مكان التانية.')}`, sec(8)),
        page(fig('al-8-trap', 'Dijkstra and the MST on one graph', 'طريقة Dijkstra والـ MST على نفس الرسمة')),
        page(html`<${H2}>${t('L8: three from the finals', 'محاضرة 8: تلاتة من الفاينالات')}</${H2}><${Deck} id="r-l8" qs=${list([[8, /^Which algorithm finds the solution/], [8, /^Dijkstra's Algorithm is the prime/], [8, /^The Breadth First Search/]])} />`),

        page(html`
          ${know(4)}
          ${kn(['<b>Linear</b>: one item after the other. Works on <b>any</b> list. Best Ω(1), worst O(n), also when the key is not there.', '<b>Binary</b>: the list <b>must be sorted</b>. Compare with the middle, drop half. Best O(1), worst O(log n).', 'Mid = (Low + High) / 2, <b>integer</b> division.', 'Key bigger: Low = Mid + 1. Key smaller: High = Mid - 1.', 'Low &gt; High: <b>not found</b>.', 'Most comparisons = floor(log<sub>2</sub> n) + 1. For n = 10 that is 4.', 'Space: O(1) with a loop, O(log n) with recursion.'],
            ['الـ <b>linear</b> بيمشي واحد واحد، وبيشتغل على <b>أي</b> قايمة. أحسن حالة Ω(1)، وأسوأ حالة {{O(n)}}، ومنها إن الـ key مش موجود.', 'الـ <b>binary</b> لازم القايمة تكون <b>مترتبة</b>. قارن بالنص وارمي نص. أحسن حالة {{O(1)}}، وأسوأ حالة {{O(log n)}}.', 'النص هو {{(Low + High) / 2}} مع قسمة <b>صحيحة</b>.', 'لو الـ key أكبر: {{Low = Mid + 1}}. ولو أصغر: {{High = Mid - 1}}.', 'لما {{Low &gt; High}} يبقى <b>مش موجود</b>.', 'أقصى مقارنات {{floor(log<sub>2</sub> n) + 1}}. يعني لو {{n = 10}} تبقى 4.', 'المساحة {{O(1)}} بالـ loop، و {{O(log n)}} بالـ recursion.'])}
          ${watch('"Binary search is <b>always</b> faster": False. The list may be unsorted, or the key may be first.', 'جملة إن الـ binary search <b>دايمًا</b> أسرع: غلط. ممكن القايمة مش مترتبة، أو الـ key أول واحد.')}`, sec(4)),
        page(fig('al-4-race', 'Who wins for each key?', 'مين يكسب مع كل رقم؟')),
        page(exam(rq('r-l4', [4, /^The best case for linear search O \( n log n/], [4, /^The worst case complexity of binary/], [4, /^Binary search is a fast/], [4, /^The best case for linear search algorithm/], [4, /^Binary search is always/]))),

        page(html`
          ${know(6)}
          <${TB} head=${true} cols=".85fr 1.6fr 1fr" rows=${A ? [['', 'الفكرة', 'بعد pass'], ['Insertion', 'خد الـ key وزحزح اللي أكبر منه يمين، وحطه مكانه', 'الشمال مترتب، بس مش نهائي'], ['Selection', 'هات أصغر واحد وبدّله مع أول مكان فاضل', 'الشمال نهائي'], ['Bubble', 'بدّل كل جارين مقلوبين', 'الأكبر وصل للآخر']] : [['', 'Idea', 'After a pass'], ['Insertion', 'take the key, shift the bigger ones right, drop it in', 'left part sorted, not final'], ['Selection', 'find the smallest, swap it with the first free place', 'left part is final'], ['Bubble', 'swap neighbours that are in the wrong order', 'biggest is at the end']]} />
          ${kn(['All three are <b>O(n<sup>2</sup>)</b> on average and in the worst case.', 'Insertion is the best for <b>small or nearly sorted</b> lists: best case O(n).', 'Selection always makes n(n-1)/2 comparisons, even on a sorted list.', 'Insertion sort is <b>decrease and conquer</b>: one smaller instance each time.'], ['التلاتة <b>{{O(n<sup>2</sup>)}}</b> في المتوسط وفي الأسوأ.', 'الـ insertion أحسن واحد مع القوايم <b>الصغيرة أو شبه المترتبة</b>، وأحسن حالة {{O(n)}}.', 'الـ selection دايمًا بيعمل {{n(n-1)/2}} مقارنة، حتى لو مترتبة.', 'الـ insertion من نوع <b>decrease and conquer</b>: مسألة واحدة أصغر كل مرة.'])}`, sec(6)),
        page(exam(rq('r-l6', [6, /^The worst-case complexity of selection/], [6, /^The worst-case complexity of bubble/], [6, /^Average case running time/], [6, /^What is the worst-case complexity of selection/]))),

        page(html`
          ${know(7)}
          ${kn(['<b>Greedy</b>: make the choice that looks best right now, and never go back.', 'Exact for: <b>MST, shortest paths, simple scheduling, Huffman</b>. Only a good guess for: <b>TSP, knapsack</b>.', '<b>TSP</b>: visit every city once, return home, least distance.', 'Penalty of a zero = smallest other number in its <b>row</b> + smallest other in its <b>column</b>. Take the <b>greatest</b> penalty.', '<b>Fixed code</b>: same bits for every letter. 5 to 8 letters need 3.', '<b>Huffman</b>: frequent letters get short codes. No code is the start of another (prefix code).'],
            ['الـ <b>greedy</b>: خد الاختيار الأحسن دلوقتي، ومترجعش فيه.', 'مظبوط مع <b>MST و shortest path و scheduling البسيط و Huffman</b>. وتقريبي بس مع <b>TSP و knapsack</b>.', 'الـ <b>TSP</b>: زور كل مدينة مرة وارجع لبيتك بأقل مسافة.', 'الـ penalty بتاعة الصفر = أصغر رقم تاني في <b>الصف</b> زائد أصغر رقم تاني في <b>العمود</b>. وخد <b>الأكبر</b>.', 'الـ <b>fixed code</b>: نفس عدد الـ bits لكل حرف. من 5 لـ 8 حروف محتاجين 3.', 'طريقة <b>Huffman</b>: الحرف المتكرر كوده قصير، ومفيش كود بداية لكود تاني (prefix code).'])}
          ${watch('Greedy solves only <b>some</b> problems exactly. "All DP problems" is False.', 'الـ greedy بيحل <b>بعض</b> المسائل بس بالظبط. وجملة كل مسائل الـ DP غلط.')}`, sec(7)),

        page(html`
          ${know(5)}
          <${TB} head=${true} cols=".8fr 1.2fr 1.2fr" rows=${A ? [['', 'Merge sort', 'Quick sort'], ['التقسيم', 'من النص بالظبط', 'حوالين الـ pivot'], ['الشغل', 'في الـ <b>merge</b>', 'في الـ <b>partition</b>'], ['الأسوأ', 'O(n log n)', 'O(n<sup>2</sup>)'], ['المتوسط', 'O(n log n)', 'O(n log n)'], ['مساحة', 'محتاج Θ(n) زيادة', 'مكانه، من غير array تاني'], ['الأجزاء', 'نصين', '<b>جزئين</b> والـ pivot بينهم']] : [['', 'Merge sort', 'Quick sort'], ['Divide', 'exactly in the middle', 'around a pivot'], ['The work', 'in the <b>merge</b>', 'in the <b>partition</b>'], ['Worst', 'O(n log n)', 'O(n<sup>2</sup>)'], ['Average', 'O(n log n)', 'O(n log n)'], ['Space', 'Θ(n) extra', 'in place, no second array'], ['Parts', 'two halves', '<b>two</b> parts, the pivot between them']]} />
          ${kn(['Both are <b>divide and conquer</b>. Neither is greedy.', 'Quick sort is worst when the array is <b>already sorted</b> and the pivot is its first or last element.', 'The expected answer to "the fastest sort" is <b>Quick sort</b>.'], ['الاتنين <b>divide and conquer</b>. ومفيش فيهم greedy.', 'أسوأ حالة للـ quick sort لما الـ array <b>مترتب أصلا</b> والـ pivot أول أو آخر عنصر.', 'الإجابة المطلوبة على سؤال أسرع sort هي <b>Quick sort</b>.'])}`, sec(5)),
        page(exam(rq('r-l5', [5, /^The quick sort algorithm divides/], [5, /^Merge sort uses/], [5, /^Quick sort is the fastest/], [5, /^Quick sort follows/]))),

        page(html`
          ${know(2)}
          <${TB} head=${true} cols="1.5fr 1.1fr .8fr" rows=${[['Loop', 'tests', 'body'], ['for(i=0; i&lt;n; i++)', 'n + 1', 'n'], ['for(i=1; i&lt;=n; i++)', 'n + 1', 'n'], ['for(i=1; i&lt;n; i++)', 'n', 'n - 1'], ['for(i=1; i&lt;n; i=i*2)', 'log n + 1', 'log n']]} />
          ${kn(['The test is made <b>one more time</b> than the body: the last test says no.', 'A line inside a loop is <b>multiplied</b> by the rounds of the loop.', 'Loop after loop: add. Loop inside loop: multiply.', 'Then drop the small terms and the constant: 2n<sup>3</sup> + 3n<sup>2</sup> + 2n + 1 is O(n<sup>3</sup>).', 'j up to <b>i</b>: 1 + 2 + ... + n = <b>n(n + 1)/2</b>.', 'Space: size of every array + 1 for every simple variable.'], ['الاختبار بيحصل <b>مرة زيادة</b> عن الـ body: آخر اختبار بيقول لأ.', 'السطر اللي جوه loop <b>بيتضرب</b> في عدد لفاتها.', 'لو loop بعد loop نجمع. ولو loop جوه loop نضرب.', 'بعدها ارمي الحدود الصغيرة والثابت: {{2n<sup>3</sup> + 3n<sup>2</sup> + 2n + 1}} تبقى {{O(n<sup>3</sup>)}}.', 'لو j لحد <b>i</b>: المجموع {{⁦1 + 2⁩ + ... + n = <b>n(n + 1)/2</b>}}.', 'المساحة: حجم كل array، و 1 لكل متغير بسيط.'])}`, sec(2)),

        page(html`
          ${know(1)}
          <${TB} head=${true} cols=".6fr 1fr 1fr 1.3fr" rows=${A ? [['', 'الحد', 'الحالة', 'الـ linear search'], ['O', 'الأعلى', 'الأسوأ', 'آخر واحد أو مش موجود: {{O(n)}}'], ['Ω', 'الأدنى', 'الأحسن', 'أول واحد: {{Ω(1)}}'], ['Θ', 'الاتنين', 'الاتنين', 'المتوسط {{(n + 1)/2}}، يعني {{Θ(n)}}']] : [['', 'Bound', 'Case', 'Linear search'], ['O', 'upper', 'worst', 'O(n): last, or not there'], ['Ω', 'lower', 'best', 'Ω(1): the first one'], ['Θ', 'both', 'both', 'average (n + 1)/2 is Θ(n)']]} />
          ${kn(['<b>Algorithm</b>: well-defined steps, executed in order, that give the desired output.', 'Six characteristics: <b>unambiguous, input (0 or more), output (1 or more), finiteness, feasibility, independent</b> of any language.', '<b>Time</b> complexity: number of operations. <b>Space</b>: memory. Both as a function of the <b>input size</b>.', 'We do not use seconds: they depend on the processor, the disk and the instruction set.'], ['الـ <b>algorithm</b>: خطوات محددة بتتنفذ بالترتيب وتطلع الناتج المطلوب.', 'الست صفات: <b>{{unambiguous}} و input (0 أو أكتر) و output (1 أو أكتر) و finiteness و feasibility و independent</b> عن أي لغة.', 'الـ <b>time</b> هي عدد العمليات، والـ <b>space</b> هي الـ memory. والاتنين بدلالة <b>حجم الـ input</b>.', 'مش بنقيس بالثواني، لأنها بتفرق مع الـ processor والـ disk والـ instruction set.'])}`, sec(1)),

        page(html`
          ${know(3)}
          ${kn(['<b>Divide</b> into disjoint parts, <b>conquer</b> by recursion, <b>combine</b> the answers. Stop at a <b>base case</b>.', 'Examples: merge sort, quick sort, <b>Strassen</b>.', 'T(n) = <b>a</b> calls, each of size n/<b>b</b>, plus the work outside the calls.', 'Three ways to solve: <b>recursion tree, backward substitution, Master theorem</b>.', '"Two sub-problems of size N/2" is 2T(N/2). "Constant work" is c, "linear" is cN, "quadratic" is cN<sup>2</sup>.'], ['الـ <b>divide</b> لأجزاء منفصلة، والـ <b>conquer</b> بالـ recursion، والـ <b>combine</b> للإجابات. وبنقف عند الـ <b>base case</b>.', 'أمثلة: merge sort و quick sort و <b>Strassen</b>.', 'الـ {{T(n)}} = <b>a</b> نداء، كل واحد حجمه {{n/<b>b</b>}}، زائد الشغل اللي بره.', 'تلات طرق للحل: <b>recursion tree و backward substitution و Master theorem</b>.', 'كلمة constant يعني c، و linear يعني {{cN}}، و quadratic يعني {{cN<sup>2</sup>}}.'])}
          <${TB} head=${true} cols="1.4fr 1fr" rows=${[['Know these by heart', ''], ['T(n-1) + 1', 'O(n)'], ['T(n-1) + n', 'O(n<sup>2</sup>)'], ['2T(n-1) + 1', 'O(2<sup>n</sup>)'], ['T(n/2) + 1', 'O(log n)'], ['2T(n/2) + n', 'O(n log n)']]} />`, sec(3)),
        page(html`
          <${H2}>${t('17 recurrences in five minutes', '17 recurrence في خمس دقايق')}</${H2}>
          ${p('All the examples of the slides, mixed. Say the Big O before you tap.', 'كل أمثلة السلايدات متلخبطة. قول الـ Big O قبل ما تدوس.')}
          <${G3.Cases} />`),

        page(html`
          ${know(9)}
          ${p('These topics are not in the slides we have. They came in 25/26 only.', 'الكلام ده مش في السلايدات اللي معانا. جه في {{25/26}} بس.')}
          ${kn(['<b>DP</b>: solve every subproblem <b>once</b> and save it. Needs <b>overlapping subproblems</b> and <b>optimal substructure</b>.', '<b>Rabin-Karp</b> ‡: compare hashes. Different hash: different text. Same hash: check the letters. Same hash with other letters = <b>spurious hit</b>.', '<b>P</b> ‡: solved in polynomial time. <b>NP</b> ‡: <b>checked</b> in polynomial time, or solved by a non-deterministic polynomial algorithm.', '<b>NP-complete</b> ‡: in NP and NP-hard. Example: clique, a set of nodes all joined to each other.', '<b>3-CNF</b> ‡: ANDs of clauses, each an OR of 3 literals.'], ['الـ <b>DP</b>: حل كل subproblem <b>مرة واحدة</b> واحفظها. وشرطها <b>overlapping subproblems</b> مع <b>optimal substructure</b>.', 'طريقة <b>Rabin-Karp</b> ‡ بتقارن الـ hash. لو مختلف يبقى الكلام مختلف. ولو نفسه راجع الحروف. ولو الحروف طلعت مختلفة يبقى <b>spurious hit</b>.', 'الـ <b>P</b> ‡ بيتحل في polynomial time. والـ <b>NP</b> ‡ <b>بيتراجع</b> في polynomial time، أو يتحل بـ non-deterministic polynomial.', 'الـ <b>NP-complete</b> ‡ في NP وكمان NP-hard، زي clique: نقط كلها متوصلة ببعض.', 'الـ <b>{{3-CNF}}</b> ‡: مجموعة clauses بينهم AND، وكل واحدة OR بين 3 literals.'])}
          ${watch('NP does <b>not</b> mean "not polynomial".', 'الـ NP <b>مش</b> معناها "not polynomial".')}`, sec(9)),
        page(html`<${H2}>${t('L9: three from the final', 'محاضرة 9: تلاتة من الفاينالات')}</${H2}><${Deck} id="r-l9" qs=${list([[9, /class of decision problems/], [9, /^Which of the following is\/are/], [9, /^When dynamic programming/]])} />`),

        /* ── the problems that always come up ── */
        page(html`
          <${H1}>${t('The problems that always come up', 'المسائل اللي بتيجي دايمًا')}</${H1}>
          ${p('Every problem here is from a real final, a sheet, or a variant of ours. Do it on paper first, then on the page.', 'كل مسألة هنا من فاينل حقيقي أو من شيت، أو تدريب من عندنا. حلها على ورقة الأول، وبعدها هنا.')}
          <${TB} head=${true} cols="1fr 1.3fr" rows=${A ? [['لو السؤال فيه', 'ابدأ بـ'], ['shortest path', 'جدول Dijkstra'], ['minimum spanning tree', 'أقصر خط، ومن غير cycle'], ['start from A, Prim', 'أرخص خط خارج من الشجرة'], ['BFS', 'الـ queue بتاعة A'], ['Minimum Distance of a salesman', 'أصغر رقم في كل صف'], ['assign a code for each letter', 'أقل تكرارين'], ['S.E. and big O', 'التكلفة جنب كل سطر'], ['Describe, Explain', 'فكرة وكود ومثال و complexity']] : [['The question says', 'Start with'], ['shortest path', 'the Dijkstra table'], ['minimum spanning tree', 'the shortest edge, no cycle'], ['Prim, start from A', 'the cheapest edge leaving the tree'], ['BFS', 'the queue with A in it'], ['Minimum Distance of a salesman', 'the smallest number of each row'], ['assign a code for each letter', 'the two lowest frequencies'], ['S.E. and big O', 'a cost beside every line'], ['Describe, Explain', 'idea, code, example, complexity']]} />`, t('Problems: how to start', 'المسائل: تبدأ منين')),

        page(html`
          <${H2}>${t('Dijkstra: the table', 'طريقة Dijkstra: الجدول')}</${H2}>
          <${Prob} id="p-dj" tabs=${[
            R(['Start = 0, all the others ∞.', 'Choose the point with the least weight among <b>all</b> points not chosen.', 'For each neighbour not chosen: weight + edge. Smaller? Write it. Equal or bigger? Keep the old one.', 'Write one row for each chosen point.', 'Go back from the end through the previous points, then write the path and its length.'], ['البداية = 0، والباقي كله ∞.', 'اختار أقل وزن من <b>كل</b> النقط اللي لسه متاخدتش.', 'لكل جار لسه متاخدش: الوزن زائد الخط. لو أصغر اكتبه، ولو زيه أو أكبر سيب القديم.', 'اكتب صف لكل نقطة اخترتها.', 'ارجع من النهاية بالنقط السابقة، واكتب الطريق وطوله.']),
            Fq('24/25', '2024/25', 'Q4 B (5 marks)', 'Construct the shortest path from A to k (the graph is on the next page).', [
              st('Choose A, then d.', 'اختار A وبعدها d.', 'A(0):  d = 5,  b = 6', 'd(5):  f = 15, c = 13, b stays 6'),
              st('Now <b>b</b>: it has 6. c gets smaller.', 'دلوقتي <b>b</b> لأن وزنها 6، والـ c بتقل.', 'b(6):  c = 6 + 4 = 10'),
              st('Then c, f, k.', 'بعدها c و f و k.', 'c(10): k = 17, f stays 15', 'f(15): 15 + 3 = 18, k stays 17', 'k(17): end'),
              st('Read it back: k came from c, c from b, b from A.', 'ارجع: الـ k جت من c، والـ c من b، والـ b من A.', '<b>A → b → c → k,  6 + 4 + 7 = 17</b>')])]} />
          <${Hand} red=${true}>${t('after d take b: it is the least of all, not a neighbour of d only', 'بعد d خد b: هي الأقل من الكل')}</${Hand}>`, t('Problems: Dijkstra', 'المسائل: Dijkstra')),
        page(html`<${H3}>${t('Dijkstra, 24/25: A to k', 'طريقة Dijkstra، {{24/25}}: من A لـ k')}</${H3}><${G8.Fill} id="f-25" gk="f25" />`),
        page(html`<${H3}>${t('Dijkstra, 23/24: X to F', 'طريقة Dijkstra، {{23/24}}: من X لـ F')}</${H3}><${G8.Fill} id="f-24" gk="f24" />`),
        page(html`<${H3}>${t('Dijkstra, CS205: a to f', 'طريقة Dijkstra، {{CS205}}: من a لـ f')}</${H3}><${G8.Fill} id="f-23" gk="slide" />`),

        page(html`
          <${H2}>${t('MST: three finals, one method', 'الـ MST: تلات فاينالات وطريقة واحدة')}</${H2}>
          ${p('Shortest edge first. Skip an edge if its two ends are already connected. Stop at n - 1 edges.', 'أقصر خط الأول. ولو طرفيه متوصلين أصلا سيبه. واقف عند {{n - 1}} خط.')}
          <${G8.Edges} id="e-ex" rule=${0} set=${[['m25', '24/25'], ['m24', '23/24'], ['m23', 'CS205']]} />
          ${p('Marks: 10, 5, 5. Write the skipped edges too, with their cycle.', 'الدرجات 10 و 5 و 5. واكتب كمان الخطوط اللي سيبتها والـ cycle بتاعها.')}`, t('Problems: MST and Prim', 'المسائل: الـ MST و Prim')),
        page(html`${pb('Prim from A', 'طريقة Prim من A', '25/26', 6)}
          <${G8.Edges} id="e-prim" rule=${1} set=${[['f26', '25/26']]} />
          ${p('On paper: three columns, <b>Tree, Candidates, Take</b>. After each step add the new edges of the point you took.', 'على الورق: تلات أعمدة <b>Tree و Candidates و Take</b>. وبعد كل خطوة ضيف خطوط النقطة الجديدة.')}`),
        page(html`${pb('The same graph as a matrix', 'نفس الرسمة كمصفوفة', '25/26', 4)}<${G8.Mat} id="mat" gk="f26" ask=${['D', 'E']} />`),

        page(html`
          <${H2}>${t('BFS: be the queue', 'الـ BFS: خليك إنت الـ queue')}</${H2}>
          <${G8.Queue} id="q-ex" set=${[['bfs', '24/25'], ['bfs24', '23/24'], ['prB', t('ours', 'من عندنا')]]} />`, t('Problems: BFS', 'المسائل: BFS')),
        page(html`${pb('BFS: what you write for 10 marks', 'الـ BFS: تكتب إيه عشان الـ 10', '24/25, 23/24', 10)}
          <${G8.Kit} draw=${L => { const b = L.bfs(L.GR.bfs); return html`<${G8.TB} ltr=${true} small=${true} head=${true} cols="76px 50px 1fr" rows=${[['Queue', 'Visit', 'Add'], ...b.rows.map(r => [r.queue.join(' '), `<b>${r.u}</b>`, r.add.length ? r.add.join(', ') : 'nothing'])]} />`; }} />
          <${G8.Kit} draw=${L => { const b = L.bfs(L.GR.bfs), kids = b.order.map(u => [u, b.order.filter(v => b.par[v] === u)]).filter(x => x[1].length); return html`<p className="hf-algoF-big">${T('Order: <b>' + b.order.join(' ') + '</b><br>Tree: ' + kids.map(([u, k]) => u + ' → ' + k.join(', ')).join('; '))}</p>`; }} />
          ${kn(['Neighbours in alphabetical order, along the arrows only.', 'A node enters the queue <b>once</b>.', 'The answer: queue table, order, and the BFS tree.'], ['الجيران بالترتيب الأبجدي، ومع اتجاه السهم بس.', 'كل نقطة بتدخل الـ queue <b>مرة واحدة</b>.', 'الإجابة: جدول الـ queue، والترتيب، وشجرة الـ BFS.'])}`),

        page(html`
          <${H2}>${t('Salesman: the recipe', 'الـ salesman: الوصفة')}</${H2}>
          <${Prob} id="p-tsp" tabs=${[R(['<b>Rows</b>: subtract the smallest number of each row.', '<b>Columns</b>: the same for a column with no zero.', '<b>Penalty</b> of each zero: smallest other in its row + smallest other in its column.', 'Take the <b>greatest</b> penalty. Remove its row and its column.', 'Put ∞ in the <b>way back</b>, then repeat.', 'Two rows left: take the parts that close one circle.', 'Order the parts and add from the <b>original</b> table.'], ['<b>الصفوف</b>: اطرح من كل صف أصغر رقم فيه.', '<b>الأعمدة</b>: نفس الكلام لأي عمود مفيهوش صفر.', 'احسب <b>الـ penalty</b> لكل صفر: أصغر رقم تاني في الصف زائد أصغر رقم تاني في العمود.', 'خد <b>الأكبر</b>، وشيل صفه وعموده.', 'حط ∞ في <b>الطريق العكسي</b>، وكرر.', 'لما يفضل صفين خد اللي يقفل لفة واحدة.', 'رتب الأجزاء واجمع من الجدول <b>الأصلي</b>.'])]} />
          ${watch('Two zeros can have the same greatest penalty. Take the first and say so. Never add numbers of the reduced table.', 'ممكن صفرين ليهم نفس أكبر penalty. خد الأول واكتب كده. ومتجمعش أبدًا من الجدول المطروح.')}`, t('Problems: salesman', 'المسائل: الـ salesman')),
        page(html`${pb('Salesman: five cities', 'الـ salesman: خمس مدن', '23/24, CS205', '10, 5')}<${G7.TspFill} id="tsp-ex" D=${KM} />`),
        page(html`${pb('Salesman: five new cities', 'الـ salesman: خمس مدن جديدة')}<${G7.TspFill} id="tsp-our" D=${OURS} />`),

        page(html`${pb('Huffman: build the tree', 'طريقة Huffman: ابني الشجرة', '25/26', 10)}
          <${G7.HuffFill} id="huf5" h=${H5} step=${36} />`, t('Problems: Huffman', 'المسائل: Huffman')),
        page(html`<${H2}>${t('Huffman 25/26: the codes', 'طريقة Huffman {{25/26}}: الأكواد')}</${H2}>
          <${G7.CodeFill} id="cod5" h=${H5} step=${34} />`),
        page(html`
          <${H2}>${t('Huffman: the words that finish it', 'طريقة Huffman: الكلام اللي يقفّل السؤال')}</${H2}>
          <${Prob} id="p-huf" tabs=${[
            R(['Join the two lowest, <b>smaller on the left</b>. Put the sum back in the list.', 'Left = 0, right = 1. Read from the root to the letter.', 'Huffman size = sum of <b>frequency × code length</b>.', 'Fixed size = all characters × bits of one letter.'], ['اجمع أقل اتنين، <b>والأصغر على الشمال</b>. ورجّع المجموع للقايمة.', 'الشمال 0 واليمين 1. واقرا من الجذر للحرف.', 'حجم Huffman = مجموع <b>التكرار × طول الكود</b>.', 'حجم الـ fixed = كل الحروف × عدد bits الحرف.']),
            Fq('25/26', '2025/26', 'Q3 a', 'Compare the storage with a fixed code.', [st('Huffman.', 'حجم Huffman.', H5.letters.map(c => H5.freq(c) + '×' + H5.codes[c].length).join(' + '), '= <b>' + H5.size + ' bits</b>'), st('Fixed: 5 letters need 3 bits (2 bits give only 4 codes).', 'الـ fixed: خمس حروف محتاجين 3 bits، لأن 2 بيدوا 4 أكواد بس.', H5.n + ' × ' + H5.bits + ' = <b>' + H5.fixed + ' bits</b>'), st('The comparison.', 'المقارنة.', H5.fixed + ' - ' + H5.size + ' = ' + (H5.fixed - H5.size) + ' bits saved, about ' + (100 * (H5.fixed - H5.size) / H5.fixed).toFixed(1) + '%')]),
            V('A 60, B 9, C 12, D 25, E 70. Build the codes and compare with a fixed code.', [st('Four merges.', 'أربع مرات جمع.', ...HP.merges.map(m => m.l.f + ' + ' + m.r.f + ' = ' + m.p.f)), st('Codes.', 'الأكواد.', HP.letters.map(c => c + ' = ' + HP.codes[c]).join(', ')), st('Sizes.', 'الأحجام.', 'Huffman ' + HP.size + ' bits, fixed ' + HP.n + ' × ' + HP.bits + ' = ' + HP.fixed + ' bits')])]} />`),

        page(html`
          <${H2}>${t('Explain binary search: 10 marks', 'اشرح الـ binary search: عشر درجات')}</${H2}>
          <${Prob} id="p-bs" tabs=${[Fq('24/25', '2024/25', 'Q3 A (10 marks)', 'Explain Binary search algorithm.', [
            st('<b>Definition.</b> A fast search with run time O(log n). It uses divide and conquer. The data must be <b>sorted</b>. It halves the search interval again and again.', '<b>التعريف:</b> بحث سريع بـ {{O(log n)}}، من نوع divide and conquer. لازم الداتا تكون <b>مترتبة</b>، وبيقسم الجزء نصين كل مرة.'),
            st('<b>Steps.</b> L = 0, H = n - 1. Mid = (L + H)/2. Equal: return Mid. Key bigger: L = Mid + 1. Key smaller: H = Mid - 1. L &gt; H: not found.', '<b>الخطوات:</b> {{L = 0}} و {{H = n - 1}}. النص {{(L + H)/2}}. لو زيه رجّع Mid. لو الـ key أكبر {{L = Mid + 1}}. لو أصغر {{H = Mid - 1}}. ولو {{L &gt; H}} يبقى مش موجود.'),
            st('<b>Pseudocode</b>, seven lines (next page).', '<b>الـ pseudocode</b>، سبع سطور (الصفحة الجاية).'),
            st('<b>Example</b> with a table: 31 in ten sorted numbers.', '<b>مثال</b> بجدول: الرقم 31 في عشر أرقام مترتبة.', 'L H M A[M]', ...G4.trace(S10, 31).rows.map(r => [r.L, r.H, r.M, r.v].join(' ') + (r.d ? '' : '  found at ' + r.M))),
            st('<b>Complexity.</b> Best O(1), worst O(log n) from T(n) = T(n/2) + 1.', '<b>الـ complexity:</b> أحسن حالة {{O(1)}}، وأسوأ حالة {{O(log n)}} من {{T(n) = T(n/2) + 1}}.')])]} />`, t('Problems: searching', 'المسائل: البحث')),
        page(html`
          <${H2}>${t('Both searches, line by line', 'الاتنين سطر سطر')}</${H2}>
          <${Lines} id="ln-s" sets=${[{ t: 'Binary', code: CODE.bin }, { t: 'Linear', code: CODE.lin }]} />
          ${p('Linear: 5 marks in both papers of 23/24. Add best O(1), worst O(n), any order.', 'الـ linear جه في ورقتين {{23/24}} بـ 5. زوّد: الأحسن {{O(1)}} والأسوأ {{O(n)}}.')}`),
        page(html`
          <${H2}>${t('Binary search: fill the table', 'الـ binary search: املا الجدول')}</${H2}>
          <${G4.Fill} id="bs" sets=${[{ a: S10, k: 31, t: t('31, slides', 'سلايد 31') }, { a: SB, k: 41, t: t('41, sheet', 'شيت 41') }, { a: OU, k: 56, t: t('56, ours', 'تدريب 56') }, { a: OU, k: 10, t: t('10, ours', 'تدريب 10') }]} />`),

        page(html`
          <${H2}>${t('Describe a sort: 5 marks', 'اوصف sort: خمس درجات')}</${H2}>
          ${p('Insertion in 24/25, selection in 23/24, bubble in CS205. Four parts, always the same.', 'جه insertion في {{24/25}}، و selection في {{23/24}}، و bubble في {{CS205}}. أربع أجزاء، ونفسهم كل مرة.')}
          <${Prob} id="p-ds" tabs=${[
            { n: 'Insertion', from: t('Final 2024/25 · Q2 A', 'فاينل {{2024/25 · Q2 A}}'), q: 'Describe Insertion Sort Pseudocode.', s: [st('Idea: like playing cards. A sorted part and an unsorted part. Pick a value, put it at its correct place in the sorted part.', 'الفكرة زي ورق الكوتشينة: جزء مترتب وجزء لأ. خد قيمة وحطها في مكانها الصح في المترتب.'), st('Pseudocode (next page), then an example.', 'الـ pseudocode (الصفحة الجاية)، وبعده مثال.', '4 3 2 10', ...sortRun('ins', [4, 3, 2, 10]).map(x => x.a.join(' '))), st('Best O(n) when sorted, worst O(n<sup>2</sup>).', 'أحسن حالة {{O(n)}} لو مترتبة، والأسوأ {{O(n<sup>2</sup>)}}.')] },
            { n: 'Selection', from: t('Final 2023/24 · Q2 A', 'فاينل {{2023/24 · Q2 A}}'), q: 'Describe Selection algorithm.', s: [st('Idea: find the smallest of the unsorted part, swap it with its first element, move the boundary one place.', 'الفكرة: هات أصغر واحد في اللي مش مترتب، وبدّله مع أول عنصر فيه، وحرّك الحد خانة.'), st('MIN = 0, search the minimum, swap, increment MIN, repeat.', 'حط {{MIN = 0}}، دور على الأصغر، بدّل، زوّد MIN، كرر.'), st('O(n<sup>2</sup>) in best, average and worst.', 'الثلاث حالات {{O(n<sup>2</sup>)}}: الأحسن والمتوسط والأسوأ.')] },
            { n: 'Bubble', from: t('Final 2023/24 CS205 · Q2 A', 'فاينل {{2023/24 CS205 · Q2 A}}'), q: 'Describe Bubble Sort Pseudocode.', s: [st('Idea: compare each pair of neighbours, swap if not in order. After each pass the largest is at the end.', 'الفكرة: قارن كل جارين، وبدّل لو مش مترتبين. وبعد كل pass الأكبر بيوصل للآخر.'), st('<b>swapped</b> = did any swap happen? No swap in a pass: stop.', 'المتغير <b>swapped</b> بيقول حصل تبديل ولا لأ. لو pass من غير تبديل نقف.'), st('Average and worst O(n<sup>2</sup>).', 'المتوسط والأسوأ {{O(n<sup>2</sup>)}}.')] }]} />`, t('Problems: sorting', 'المسائل: الترتيب')),
        page(html`
          <${H2}>${t('Write the three sorts', 'اكتب التلات sorts')}</${H2}>
          <${Lines} id="ln-o" sets=${[{ t: 'Insertion', code: CODE.ins }, { t: 'Selection', code: CODE.sel }, { t: 'Bubble', code: CODE.bub }]} />
          ${p('Selection: <b>min</b> is an index; swap <b>after</b> the inner loop.', 'الـ <b>min</b> مكان مش قيمة، والتبديل بعد الـ loop الجوانية.')}`),
        page(html`
          <${H2}>${t('Passes: insertion and selection', 'تشغيل الـ insertion والـ selection')}</${H2}>
          <${SortPlay} id="pl-is" sets=${[{ t: t('Insert, slides', 'insert سلايد'), kind: 'ins', a: [23, 78, 45, 8, 32, 56] }, { t: t('Select, lab', 'select لاب'), kind: 'sel', a: [7, 4, 5, 9, 8, 2, 1] }, { t: t('Insert, ours', 'insert تدريب'), kind: 'ins', a: [40, 12, 33, 7, 25, 18] }, { t: t('Select, ours', 'select تدريب'), kind: 'sel', a: [29, 10, 14, 37, 13, 21] }]} />`),
        page(html`
          <${H2}>${t('Passes: bubble', 'تشغيل الـ bubble')}</${H2}>
          <${SortPlay} id="pl-b" sets=${[{ t: t('Slides', 'السلايد'), kind: 'bub', a: [14, 33, 27, 35, 10] }, { t: t('Ours', 'من عندنا'), kind: 'bub', a: [6, 2, 9, 4, 7] }]} />
          ${watch('The last pass makes no swap. It is still a pass: the program needs it to know that the list is sorted.', 'آخر pass مفيهاش تبديل، بس برضه بتتحسب: البرنامج محتاجها عشان يعرف إن القايمة مترتبة.')}`),

        page(html`<${H3}>${t('Merge sort 25/26: write it, 4 marks', 'الـ merge sort {{25/26}}: اكتبه، 4 درجات')}</${H3}>
          <${Lines} id="ln-m" sets=${[{ t: 'Mergesort', code: CODE.ms }, { t: 'Merge', code: CODE.mg }]} />
          ${p('B has p items, C has q. The last line is our short form.', 'الـ B فيها p عنصر والـ C فيها q. وآخر سطر مختصر من عندنا.')}`),
        page(html`<${H3}>${t('Merge sort: run it, 6 marks', 'الـ merge sort: شغّله، 6 درجات')}</${H3}>
          <${MergePlay} id="mp" sets=${[{ t: '25/26', a: [38, 27, 43, 3, 9, 82, 10] }, { t: t('ours', 'من عندنا'), a: [52, 17, 8, 64, 31, 5, 40, 23] }]} />`),
        page(html`
          <${H2}>${t('Quick sort: one pass', 'لفة واحدة من الـ quick sort')}</${H2}>
          <${Prob} id="p-qs" tabs=${[
            R(['The pivot p is the <b>first</b> element (Sheet 3).', 'i walks right and stops at a value ≥ p. j walks left and stops at a value ≤ p.', 'i before j: swap them and go on.', 'They crossed: swap the pivot with A[j]. Now p is at its <b>final</b> place.', 'Do the same for the left part and the right part.'], ['الـ pivot هو <b>أول</b> عنصر (زي الـ Sheet 3).', 'الـ i بيمشي يمين ويقف عند قيمة {{≥ p}}، والـ j بيمشي شمال ويقف عند قيمة {{≤ p}}.', 'لو الـ i قبل الـ j بدّلهم وكمّل.', 'لو عدّوا بعض: بدّل الـ pivot مع {{A[j]}}. كده بقى في مكانه <b>النهائي</b>.', 'كرر على الجزء الشمال والجزء اليمين.']),
            ...[['Sheet 3', [21, 50, 14, 19, 30, 17, 40, 27, 12, 13], 0], [t('ours', 'من عندنا'), [30, 12, 45, 8, 51, 27, 19, 60], 1]].map(([n, a, v]) => { const s = qsPass(a).map(x => x.end ? st(`i stops at ${x.i}, j at ${x.j}: they crossed. Swap the pivot ${a[0]} with ${x.j}.`, `الـ i وقف عند ${x.i} والـ j عند ${x.j}، وعدّوا بعض. بدّل الـ pivot (${a[0]}) مع ${x.j}.`, x.a.slice(0, x.at).join(' ') + ' <b>[' + a[0] + ']</b> ' + x.a.slice(x.at + 1).join(' ')) : st(`i stops at ${x.i}, j at ${x.j}. Swap.`, `الـ i وقف عند ${x.i} والـ j عند ${x.j}. بدّل.`, x.a.join(' '))), q = a.join(' ') + '. Pivot = first element. Show the first pass.'; return v ? V(q, s) : Fq(n, 'Sheet 3', 'first pass', q, s); })]} />
          ${watch('"Three sub arrays" is False. The two parts are the smaller and the bigger values; the pivot between them is one element, not a part.', 'جملة تلات sub arrays غلط. الجزئين هما الأصغر والأكبر، والـ pivot اللي بينهم عنصر واحد مش جزء.')}`),

        page(html`${pb('Count: multiply two matrices', 'عد الخطوات: ضرب matrices', '25/26', 4)}
          <${G2.Count} id="c-mul" code=${['for(i=0; i<n; i=i+1)', ' for(j=0; j<n; j=j+1)', '  C[i,j]=0;', '  for(k=0; k<n; k=k+1)', '   C[i,j]=C[i,j]+ A[i,k]*B[k,j];']} costs=${['np1', 'nnp', 'n2', 'n2p', 'n3']} pal=${['n', 'np1', 'n2', 'nnp', 'n3', 'n2p']} tot="<b>2n<sup>3</sup> + 3n<sup>2</sup> + 2n + 1 = O(n<sup>3</sup>)</b>" />
          ${ex(t('The question asks for the space too', 'السؤال طالب الـ space كمان'), [t('A, B, C: n<sup>2</sup> each. n, i, j, k: 1 each.', 'الـ A و B و C كل واحدة {{n<sup>2</sup>}}. والـ n و i و j و k كل واحد 1.'), 'S(n) = 3n<sup>2</sup> + 4 = <b>O(n<sup>2</sup>)</b>'], true)}`, t('Problems: counting', 'المسائل: عد الخطوات')),
        page(html`${pb('Count: the S.E. question', 'عد الخطوات: سؤال الـ S.E.', '24/25', 5)}
          <${G2.Count} id="c-tri" code=${['int x = 1;', 'for(i=1; i<=n; i++)', '{ sum = 1;', '  for(j=1; j<=i; j++)', '  {  x = i + j;', '     y = x + 3;  } }']} costs=${['one', 'np1', 'n', 'tr1', 'tr', 'tr']} pal=${['one', 'n', 'np1', 'n2', 'tr', 'tr1']} tot="<b>(3n<sup>2</sup> + 7n + 6)/2 = O(n<sup>2</sup>)</b>" />
          ${p('This is the lab form: the failed test of the inner loop is added <b>once</b>. An exact count adds it n times and gives (3n<sup>2</sup> + 9n + 4)/2. Write the lab form.', 'دي طريقة اللاب: آخر اختبار في الـ loop الجوانية بيتضاف <b>مرة واحدة</b>. والعد الدقيق بيضيفه n مرة ويطلع {{(3n<sup>2</sup> + 9n + 4)/2}}. اكتب طريقة اللاب.')}`),
        page(html`${pb('Count: a new one', 'عد الخطوات: واحدة جديدة')}
          <${G2.Count} id="c-our" at=${[8]} code=${['for(i=0; i<n; i++)', '{ s = 0;', '  for(j=1; j<n; j=j*2)', '    s = s + A[j];  }']} costs=${['np1', 'n', 'nlg1', 'nlg']} pal=${['n', 'np1', 'lg', 'nlg', 'nlg1', 'n2']} tot="<b>2n log n + 3n + 1 = O(n log n)</b>" />
          ${ex(t('Why?', 'ليه؟'), [t('j = 1, 2, 4, ... doubles, so the body runs log n times and the test one more. All of it is repeated n times.', 'الـ j بتتضاعف: 1 و 2 و 4، يبقى الـ body بيلف {{log n}} مرة والاختبار مرة زيادة. وكل ده بيتكرر n مرة.')])}`),
        page(html`
          <${H2}>${t('Recurrences from a sentence', 'الـ recurrence من جملة')}</${H2}>
          <${Prob} id="p-rec" tabs=${[
            R(['How many sub-problems? That is <b>a</b>.', 'Size N/<b>b</b>? That is b.', 'The extra work is f(N) = N<sup>k</sup> log<sup>p</sup> N. Read k and p.', 'Compare log<sub>b</sub> a with k: bigger, equal or smaller?', 'Write the case, then the Big O.'], ['كام sub-problem؟ ده الـ <b>a</b>.', 'الحجم {{N/<b>b</b>}}؟ ده الـ b.', 'الشغل الزيادة هو {{N<sup>k</sup> log<sup>p</sup> N}}. طلّع k و p.', 'قارن {{log<sub>b</sub> a}} بالـ k: أكبر ولا يساوي ولا أصغر؟', 'اكتب الحالة وبعدها الـ Big O.']),
            Fq(t('Alg. 1', 'الأول'), '2025/26', 'Q1 b (3 marks) ‡', 'Two sub-problems of size N/2 and a quadratic amount (i.e, cN) of extra work.', [st('Quadratic means N<sup>2</sup>.', 'كلمة quadratic معناها {{N<sup>2</sup>}}.', 'T(N) = 2T(N/2) + cN<sup>2</sup>'), st('Read the numbers.', 'طلّع الأرقام.', 'a = 2, b = 2, k = 2, p = 0', 'log<sub>2</sub> 2 = 1 &lt; 2: case 3'), st('Answer.', 'الإجابة.', '<b>T(N) = ' + G3.master(2, 2, 2, 0).O.replaceAll('n', 'N') + '</b>'), st('The paper prints cN. If you take that:', 'الورقة طابعة {{cN}}. لو أخدتها:', '2T(N/2) + cN: case 2, ' + G3.master(2, 2, 1, 0).O.replaceAll('n', 'N'))]),
            Fq(t('Alg. 2', 'التاني'), '2025/26', 'Q1 b (3 marks) ‡', 'Four sub-problems of size N/2 and N<sup>2</sup>/log N of extra work.', [st('Write it.', 'اكتبها.', 'T(N) = 4T(N/2) + N<sup>2</sup>/log N'), st('1/log N is log<sup>-1</sup> N, so p = -1.', 'الـ {{1/log N}} هي {{log<sup>-1</sup> N}}، يبقى {{p = -1}}.', 'a = 4, b = 2, k = 2, p = -1', 'log<sub>2</sub> 4 = 2 = k: case 2'), st('p = -1 is the special line of case 2.', 'لما {{p = -1}} ده السطر الخاص في الحالة التانية.', '<b>T(N) = ' + G3.master(4, 2, 2, -1).O.replaceAll('n', 'N') + '</b>')]),
            V('(a) Three sub-problems of size N/3 and linear extra work. (b) Eight sub-problems of size N/2 and quadratic extra work.', [st('(a) k = 1, p = 0, log<sub>3</sub> 3 = 1: case 2.', 'المسألة a: الـ {{k = 1}} و {{p = 0}} و {{log<sub>3</sub> 3 = 1}}، الحالة التانية.', '3T(N/3) + cN = ' + G3.master(3, 3, 1, 0).O.replaceAll('n', 'N')), st('(b) k = 2, log<sub>2</sub> 8 = 3 &gt; 2: case 1.', 'المسألة b: الـ {{k = 2}} و {{log<sub>2</sub> 8 = 3}} أكبر، الحالة الأولى.', '8T(N/2) + cN<sup>2</sup> = ' + G3.master(8, 2, 2, 0).O.replaceAll('n', 'N'))])]} />
          <${Hand}>${t('‡ the paper gives 6 marks for both; 3 + 3 is our split', '‡ الورقة كاتبة 6 درجات للاتنين، و {{⁦3 + 3⁩}} تقسيمة من عندنا')}</${Hand}>`),
        page(html`
          <${H2}>${t('Asymptotic notation: 5 marks', 'الـ asymptotic notation: خمس درجات')}</${H2}>
          <${Prob} id="p-as" tabs=${[Fq('24/25', '2024/25', 'Q4 A; CS205, Q4 A', 'Describe Asymptotic Notation.', [
            st('<b>Why.</b> Time in seconds depends on the processor, the disk and the instruction set. So we estimate how the time <b>grows with n</b>.', '<b>ليه؟</b> الوقت بالثواني بيفرق مع الـ processor والـ disk والـ instruction set. فبنقدّر الوقت <b>بيزيد إزاي مع n</b>.'),
            st('<b>O</b>: upper bound, worst case. The longest time it can take.', 'الـ <b>O</b> هي الـ upper bound، والـ worst case: أطول وقت ممكن.'),
            st('<b>Ω</b>: lower bound, best case.', 'الـ <b>Ω</b> هي الـ lower bound، والـ best case.'),
            st('<b>Θ</b>: lower and upper bound together.', 'الـ <b>Θ</b> هي الـ lower والـ upper مع بعض.'),
            st('<b>Example</b>, linear search: best Ω(1), worst O(n). Rules: drop lower terms and constants.', '<b>مثال</b> الـ linear search: الأحسن Ω(1) والأسوأ {{O(n)}}. والقواعد: ارمي الحدود الصغيرة والثوابت.', '2n<sup>2</sup> + 2n + 1  is  O(n<sup>2</sup>)'),
            st('<b>Common orders.</b>', '<b>الرتب المشهورة:</b>', '1, log n, n, n log n, n<sup>2</sup>, n<sup>3</sup>, 2<sup>n</sup>')])]} />`),

        page(html`${pb('Rabin-Karp ‡: hash every window', 'طريقة Rabin-Karp ‡: الـ hash لكل window', '25/26', 5)}
          <${Big}>${'p = bba, T = ababbac<br>x × 676 + y × 26 + z, mod 100'}</${Big}>
          <${Typed} id="rk" head=${['shift', 'window', 'value', 'mod 100']} cols="44px 66px 1fr 1fr" rows=${[['p', 'bba', { a: val('bba', 97) }, { a: hash('bba', 97) }]].concat(wins('ababbac', 3).map((w, i) => [String(i), w, { a: val(w, 97) }, { a: hash(w, 97) }]))} after=${t('Only shift 3 has 93, and its letters are equal: <b>found at index 3</b>, the 4th letter.', 'الـ shift 3 بس هو اللي فيه 93، وحروفه زي بعض: <b>موجود عند index 3</b>، يعني الحرف الرابع.')} />
          ${p('a = 97. First row: 98 × 676 + 98 × 26 + 97.', 'أول صف: {{⁦98 × 676 + 98 × 26 + 97⁩}}.')}`, t('Problems: Rabin-Karp and clique ‡', 'المسائل: Rabin-Karp والـ clique ‡')),
        page(html`
          <${H2}>${t('Rabin-Karp ‡: the written answer', 'طريقة Rabin-Karp ‡: الإجابة المكتوبة')}</${H2}>
          <${Prob} id="p-rk" tabs=${[
            R(['State int( ): a = 97, or a = 1.', 'Hash the pattern.', 'Hash every window: n - m + 1 of them.', 'Equal hash? Compare the letters.', 'Write the index, counted from 0, and also "the 4th letter".'], ['اكتب قيمة الـ {{int( )}}: يا {{a = 97}} يا {{a = 1}}.', 'احسب hash الـ pattern.', 'احسب hash كل window، وعددهم {{n - m + 1}}.', 'لو الـ hash زي بعض قارن الحروف.', 'اكتب الـ index من صفر، واكتب كمان الحرف رقم كام.']),
            Fq(t('rolling', 'الـ rolling'), '2025/26', 'Q3 b', 'Get the hash of "bab" from the hash of "aba" (68217).', [st('Remove the first letter, multiply by 26, add the new letter.', 'شيل أول حرف، اضرب في 26، زوّد الحرف الجديد.', '(68217 - 97×676)×26 + 98', '= ' + (68217 - 97 * 676) + '×26 + 98 = <b>' + val('bab', 97) + '</b>'), st('The same number as in the table.', 'نفس الرقم اللي في الجدول.', val('bab', 97) + ' mod 100 = ' + hash('bab', 97))]),
            V('Look for "cab" in "abcabca" with a = 1, b = 2, c = 3.', [st('The pattern.', 'الـ pattern.', '3×676 + 1×26 + 2 = ' + val('cab', 1) + ', mod 100 = <b>' + hash('cab', 1) + '</b>'), st('The windows, until the hash is equal.', 'الـ windows لحد ما الـ hash يتساوى.', ...wins('abcabca', 3).slice(0, 3).map((w, i) => i + ': ' + w + '  ' + val(w, 1) + '  ' + hash(w, 1))), st('Letters equal: found at <b>index 2</b>, the 3rd letter.', 'الحروف زي بعض: موجود عند <b>index 2</b>، يعني الحرف التالت.')])]} />
          <${Hand} red=${true}>${t('equal hash is not proof: compare the letters', 'الـ hash المتساوي مش دليل: قارن الحروف')}</${Hand}>`),
        page(html`
          <${H2}>${t('3-CNF SAT and clique ‡', 'الـ {{3-CNF SAT}} والـ clique ‡')}</${H2}>
          <${Prob} id="p-cl" tabs=${[
            R(['One node for each literal.', 'Join two nodes if they are in <b>different clauses</b> and are <b>not opposites</b>.', 'Take one node from each clause, all joined: the clique.', 'Read the values: ¬y in the clique means y = 0.', 'Put them in the formula. Every clause must be 1.'], ['نقطة لكل literal.', 'وصّل نقطتين لو في <b>clauses مختلفة</b> و <b>مش عكس بعض</b>.', 'خد نقطة من كل clause وكلهم متوصلين: ده الـ clique.', 'اقرا القيم: وجود ¬y معناه إن {{y = 0}}.', 'عوّض في المعادلة. كل clause لازم تطلع 1.']),
            Fq('25/26', '2025/26', 'Q3 b (3 + 2 marks)', '(¬x ∨ ¬y ∨ z) ∧ (x ∨ ¬y ∨ ¬z) ∧ (¬x ∨ y ∨ z)', [st('9 nodes. 27 pairs from different clauses, 6 are opposites.', 'عندنا 9 نقط، و 27 زوج من clauses مختلفة، منهم 6 عكس بعض.', '27 - 6 = 21 edges'), st('One from each clause, no opposites.', 'واحد من كل clause، ومن غير عكس.', '<b>{ ¬y, ¬y, ¬x }</b>, size 3'), st('Values: y = 0, x = 0. z is free, take 0.', 'القيم: {{y = 0}} و {{x = 0}}، والـ z براحتك، خدها 0.'), st('Verify (2 marks).', 'التحقق (درجتين).', 'C1 = 1 ∨ 1 ∨ 0 = 1', 'C2 = 0 ∨ 1 ∨ 1 = 1', 'C3 = 1 ∨ 0 ∨ 0 = 1')]),
            V('(x ∨ y ∨ ¬z) ∧ (¬x ∨ y ∨ z) ∧ (¬x ∨ ¬y ∨ ¬z)', [st('Take y, y and ¬x: no opposites.', 'خد y و y و ¬x: مفيش عكس.', '{ y, y, ¬x }, size 3'), st('y = 1, x = 0, z free, take 0.', 'القيم: {{y = 1}} و {{x = 0}}، والـ z خدها 0.', 'C1 = 0 ∨ 1 ∨ 1 = 1', 'C2 = 1 ∨ 1 ∨ 0 = 1', 'C3 = 1 ∨ 0 ∨ 1 = 1')])]} />`),
        page(fig('al-9-clique', 'Find the clique yourself', 'طلّع الـ clique بإيدك')),

        /* ── showdowns across the lectures ── */
        page(html`
          <${Fireside} sub=${t('Tonight: Greedy (L7, L8) and Dynamic Programming (L9 ‡).', 'الليلة: الـ Greedy والـ Dynamic Programming.')} />
          <${Chat} names=${['Greedy', 'DP']} lines=${A ? [
            [0, 'أنا باخد الأحسن دلوقتي وبمشي.'], [1, 'وأنا بجرب كله، وبكتبه في <b>جدول</b>.'],
            [0, 'أنا عندي MST و Dijkstra و Huffman.'], [1, 'دول بيطلعوا مظبوط. طب والـ knapsack؟'],
            [0, 'تقريبي... وكمان الـ TSP.'], [1, 'يبقى إنت <b>مش</b> بتحل كل مسائلي.'],
            [0, 'عارف. جت في <b>تلات فاينالات</b>.'], [1, 'والإجابة: <b>False</b>.']
          ] : [
            [0, 'I take what looks best now and move on.'], [1, 'I try everything, and save it in a <b>table</b>.'],
            [0, 'I own MST, Dijkstra and Huffman.'], [1, 'Those come out exact. And knapsack?'],
            [0, 'Approximate. TSP too.'], [1, 'So you do <b>not</b> solve all my problems.'],
            [0, 'I know. It came in <b>three finals</b>.'], [1, 'And the answer is <b>False</b>.']
          ]} />`, t('Showdowns', 'المواجهات')),
        page(html`
          <${Interview} title=${t('Insertion sort (L6) meets Merge sort (L5)', 'الـ Insertion sort قصاد الـ Merge sort')} sub=${t('Who should sort your list?', 'مين يرتب القايمة بتاعتك؟')} lines=${(A ? [
            ['المذيع', 'مين فيكم أسرع؟'],
            ['الـ Merge', 'أنا {{n log n}} دايمًا. مترتبة، مقلوبة، مش فارقة.'],
            ['الـ Insertion', 'لو القايمة <b>مترتبة أصلا</b> أنا بعمل n بس. إنت برضه هتقسم وتجمع.'],
            ['المذيع', 'والمساحة؟'],
            ['الـ Merge', 'محتاج Θ(n) زيادة. ده عيبي.'],
            ['الـ Insertion', 'وأنا بشتغل في مكاني.'],
            ['المذيع', 'ومليون عنصر؟'],
            ['الـ Insertion', 'ساعتها {{n<sup>2</sup>}}... خد الـ Merge.']
          ] : [
            ['Host', 'Which of you is faster?'],
            ['Merge', 'I am n log n, always. Sorted or reversed, I do not care.'],
            ['Insertion', 'If the list is <b>already sorted</b> I need only n steps. You would still split and merge it.'],
            ['Host', 'And the space?'],
            ['Merge', 'Θ(n) extra. That is my weak point.'],
            ['Insertion', 'I work in place.'],
            ['Host', 'A million items?'],
            ['Insertion', 'Then I am n<sup>2</sup>. Take Merge.']
          ]).map(x => x.map(fm))} />`),
        page(html`
          <${H2}>${t('Put every algorithm in its class', 'حط كل algorithm في مكانه')}</${H2}>
          <${Sort} id="so-cls" bins=${[['log', 'O(log n)'], ['n log', 'O(n log n)'], ['n²', 'O(n²)'], ['n³', 'O(n³)']]} items=${[[t('Binary search, worst', 'الـ binary search، الأسوأ'), 0], [t('Selection sort, best', 'الـ selection sort، الأحسن'), 2], [t('Merge sort, worst', 'الـ merge sort، الأسوأ'), 1], [t('Quick sort, worst', 'الـ quick sort، الأسوأ'), 2], [t('Quick sort, average', 'الـ quick sort، المتوسط'), 1], [t('Three loops, matrix multiply', 'ضرب matrices بتلات loops'), 3], [t('Huffman', 'طريقة Huffman'), 1], [t('T(n) = T(n/2) + 1', 'الـ recurrence دي: {{T(n/2) + 1}}'), 0]]} />`),
        page(html`
          <${H2}>${t('Who am I?', 'أنا مين؟')}</${H2}>
          <${Match} id="who" left=${['Prim', 'Dijkstra', 'BFS', 'Huffman', 'Rabin-Karp ‡', 'Strassen', 'TSP']}
            right=${A ? ['بستخدم queue', 'بضرب matrices بالـ divide and conquer', 'بكبّر شجرة واحدة بأرخص خط', 'بزور كل مدينة وأرجع', 'بجمع أقل تكرارين', 'بحسب أقصر طريق من بداية', 'بقارن أرقام بدل الحروف'] : ['I use a queue', 'I multiply matrices by divide and conquer', 'I grow one tree with the cheapest edge', 'I visit every city and come home', 'I join the two lowest frequencies', 'I give shortest paths from one start', 'I compare numbers, not letters']}
            answer=${[2, 5, 0, 4, 6, 1, 3]} />`),

        /* ── exam corner ── */
        page(html`
          <${H2}>${t('Exam corner: searching', 'ركن الامتحان: البحث')}</${H2}>
          <${Deck} id="c-1" qs=${list([[4, /^What is the main advantage/], [4, /^Which method is practical/], [4, /^The basic operation/], [4, /^Which of the following searching algorithm is fastest$/], [4, /not sorted but has uniformly/], [4, /^Which of the following is not an application/], [4, /^The largest value in a binary/], [4, /^the average case time complexity/]])} />`, t('Exam corner', 'ركن الامتحان')),
        page(html`
          <${H2}>${t('Exam corner: sorting', 'ركن الامتحان: الترتيب')}</${H2}>
          <${Deck} id="c-2" qs=${list([[6, /^What is the worst-case time complexity of insertion/], [6, /fastest for sorting small/], [5, /^Which of the following sorting algorithms is the fastest/], [5, /^Quick sort is an example/], [5, /^Quick sort is a greedy/], [6, /^In algorithm visualization/], [6, /^Binary search can be used in an insertion/]])} />`),
        page(html`
          <${H2}>${t('Exam corner: the rest', 'ركن الامتحان: الباقي')}</${H2}>
          <${Deck} id="c-3" qs=${list([[7, /^What defines a greedy/], [7, /^A greedy algorithm can be used/], [2, /^An O \(log N\)/], [1, /^What is the best case for linear/], [1, /^____ is the maximum/], [1, /^What does time complexity/], [1, /^What is the purpose/], [1, /^What describes a set/], [3, /^Strassen/], [7, /^The travelling salesman/], [8, /worst-case time complexity of Dijkstra/], [8, /^Dijkstra's Algorithm is used to solve/]])} />`),

        /* ── our mock ── */
        page(html`
          <${H2}>${t('Our mock final: question 1', 'الفاينل التجريبي بتاعنا: السؤال الأول')}</${H2}>
          ${p('Ten questions of ours, 10 marks, 10 minutes. No notes.', 'عشر أسئلة من عندنا بـ 10 درجات في 10 دقايق. من غير ورق.')}
          <${Deck} id="mock" qs=${MOCK} />`, t('Our mock final', 'الفاينل التجريبي بتاعنا')),
        page(html`
          <${H2}>${t('Mock, question 2: 15 marks', 'التجريبي، السؤال الثاني: 15 درجة')}</${H2}>
          <${Prob} id="k-2" tabs=${[
            V('Find S.E. and the Big O (5 marks):<pre>int c = 0;\nfor(i=1; i&lt;=n; i++)\n  for(j=0; j&lt;n; j++)\n    c = c + 1;</pre>', [st('Cost beside every line.', 'التكلفة جنب كل سطر.', 'c = 0      1', 'for i      n + 1', 'for j      n(n + 1)', 'c = c + 1  n<sup>2</sup>'), st('Add them.', 'اجمع.', '2n<sup>2</sup> + 2n + 2 = <b>O(n<sup>2</sup>)</b>')], '2a'),
            V('Solve T(N) = 2T(N/2) + N log N with the Master theorem (3 marks).', [st('Read the numbers.', 'طلّع الأرقام.', 'a = 2, b = 2, k = 1, p = 1'), st('log<sub>2</sub> 2 = 1 = k and p &gt; -1: case 2, so p goes up by one.', 'الـ {{log<sub>2</sub> 2 = 1 = k}} والـ {{p &gt; -1}}: الحالة التانية، والـ p بتزيد واحد.', '<b>' + G3.master(2, 2, 1, 1).O.replaceAll('n', 'N') + '</b>')], '2b'),
            V('Search for 48 with binary search in 4 9 12 20 25 33 41 48 56 63 (7 marks).', [st('Low High Mid A[Mid]', 'الجدول: Low و High و Mid و {{A[Mid]}}.', ...G4.trace(OU, 48).rows.map(r => [r.L, r.H, r.M, r.v].join('   ') + (r.d === 0 ? '   found' : r.d === 1 ? '   48 &lt; ' + r.v + ', High = ' + (r.M - 1) : '   48 &gt; ' + r.v + ', Low = ' + (r.M + 1)))), st('Found at index ' + G4.trace(OU, 48).at + '. Comparisons: ' + G4.trace(OU, 48).rows.length + '.', 'موجود عند index ' + G4.trace(OU, 48).at + '، وعدد المقارنات ' + G4.trace(OU, 48).rows.length + '.')], '2c')]} />`),
        page(html`
          <${H2}>${t('Mock, question 3: 15 marks', 'التجريبي، السؤال الثالث: 15 درجة')}</${H2}>
          <${Prob} id="k-3" tabs=${[
            V('Sort 34 8 50 21 13 with selection sort. Show every pass (5 marks).', [st('Four passes for five numbers.', 'أربع passes لخمس أرقام.', ...sortRun('sel', [34, 8, 50, 21, 13]).map(x => x.p + ')  ' + x.a.join(' ')))], '3a'),
            V('K 45, L 13, M 12, N 16, O 9, P 5. Give the Huffman codes and compare with a fixed code (10 marks).', [st('Join the two lowest, five times.', 'اجمع أقل اتنين، خمس مرات.', ...HM.merges.map(m => m.l.f + ' + ' + m.r.f + ' = ' + m.p.f)), st('Codes (0 left, 1 right).', 'الأكواد (الشمال 0 واليمين 1).', HM.letters.map(c => c + ' = ' + HM.codes[c]).join(', ')), st('Sizes.', 'الأحجام.', 'Huffman = <b>' + HM.size + '</b> bits', 'Fixed = ' + HM.n + ' × ' + HM.bits + ' = <b>' + HM.fixed + '</b> bits', 'saving ' + (HM.fixed - HM.size) + ' bits, ' + (100 * (HM.fixed - HM.size) / HM.fixed).toFixed(1) + '%')], '3b')]} />`),
        page(html`<${H2}>${t('Mock, question 4a: Dijkstra, 10 marks', 'التجريبي، سؤال 4a: طريقة Dijkstra بـ 10')}</${H2}><${G8.Fill} id="f-our" gk="prD" />`),
        page(html`<${H2}>${t('Mock, question 4b: MST, 10 marks', 'التجريبي، سؤال 4b: الـ MST بـ 10')}</${H2}>
          <${G8.Edges} id="e-our" rule=${0} set=${[['prM', '']]} />
          ${p('60 marks in all: 10, 15, 15, 20. Under 40? Go back to the problem you lost most on, not to page one.', 'المجموع 60 درجة: 10 و 15 و 15 و 20. جبت أقل من 40؟ ارجع لأكتر مسألة ضيعت فيها، مش لأول صفحة.')}`),

        /* ── exam day, bullets, end ── */
        page(html`
          <${H2}>${t('Exam day: 120 minutes, 60 marks', 'يوم الامتحان: 120 دقيقة و 60 درجة')}</${H2}>
          ${p('Our plan: about two minutes a mark. Papers differ, so read all of it first.', 'خطة من عندنا: حوالي دقيقتين للدرجة. والورق بيختلف، فاقراه كله الأول.')}
          <div className="hf-algoF-plan hf-in">${(A ? [
            ['{{0–20}}', '<b>الأسئلة القصيرة</b>: دقيقة للسؤال. اقرا لآخر كلمة.'],
            ['{{20–60}}', '<b>الـ graphs</b>: اكتب الجدول أو الـ queue، مش الناتج بس.'],
            ['{{60–85}}', '<b>الـ salesman أو Huffman أو merge sort</b>: كل خطوة في سطر.'],
            ['{{85–110}}', '<b>اشرح واكتب</b>: فكرة، كود، مثال، complexity.'],
            ['{{110–120}}', '<b>مراجعة</b>: اجمع الأطوال تاني من الرسمة الأصلية.']
          ] : [
            ['0–20', '<b>Short questions</b>: a minute each. Read to the last word.'],
            ['20–60', '<b>Graphs</b>: write the table or the queue, not only the result.'],
            ['60–85', '<b>Salesman, Huffman or merge sort</b>: one line for each step.'],
            ['85–110', '<b>Describe and explain</b>: idea, code, example, complexity.'],
            ['110–120', '<b>Review</b>: add the lengths again from the original drawing.']
          ]).map((r, i) => html`<div key=${i}><b className="m" style=${{ fontSize: '13px' }}>${T(r[0])}</b><p>${T(r[1])}</p></div>`)}</div>
          ${kn(['The +1 of every loop test?', 'n - 1 edges, and the total written?', 'Salesman total from the <b>original</b> table?', 'What you assumed, written?'], ['زودت 1 لاختبار كل loop؟', 'معاك {{n - 1}} خط، والمجموع مكتوب؟', 'مجموع الـ salesman من الجدول <b>الأصلي</b>؟', 'كتبت اللي افترضته؟'])}`, t('Exam day', 'يوم الامتحان')),
        page(html`
          <${Bullets} items=${(A ? [
            'الـ O هي upper bound والـ worst case، والـ Ω هي lower bound والـ best case، والـ Θ الاتنين.',
            'الترتيب: {{1, log n, √n, n, n log n,}} {{n<sup>2</sup>, n<sup>3</sup>, 2<sup>n</sup>, n!, n<sup>n</sup>}}.',
            'اختبار الـ loop بيزيد مرة عن الـ body.',
            'الـ Master: قارن {{log<sub>b</sub> a}} بالـ k. أكبر، يساوي، أصغر.',
            'الـ binary search: لازم ترتيب، وأسوأ حالة {{floor(log<sub>2</sub> n) + 1}} مقارنة.',
            'التلات sorts البسيطة {{O(n<sup>2</sup>)}}. والـ insertion أحسن حالة {{O(n)}}.',
            'الـ merge sort دايمًا {{n log n}} ومحتاج Θ(n). والـ quick sort أسوأ حالة {{n<sup>2</sup>}}.',
            'الـ quick sort بيقسم جزئين، مش تلاتة.'
          ] : [
            'O: upper bound, worst case. Ω: lower bound, best case. Θ: both.',
            'Order: 1, log n, √n, n, n log n, n<sup>2</sup>, n<sup>3</sup>, 2<sup>n</sup>, n!, n<sup>n</sup>.',
            'The loop test runs once more than the body.',
            'Master: compare log<sub>b</sub> a with k. Bigger, equal, smaller.',
            'Binary search: sorted data; at most floor(log<sub>2</sub> n) + 1 comparisons.',
            'The three simple sorts are O(n<sup>2</sup>). Insertion is O(n) at best.',
            'Merge sort is always n log n and needs Θ(n) space. Quick sort is n<sup>2</sup> at worst.',
            'Quick sort makes two parts, not three.'
          ]).map(fm)} />`, t('Bullet points', 'الخلاصة')),
        page(html`
          <${Bullets} items=${(A ? [
            'الـ greedy مش بيحل كل مسائل الـ DP.',
            'الـ TSP: صفوف، أعمدة، penalties، الأكبر، والمجموع من الجدول الأصلي.',
            'طريقة Huffman: أقل اتنين، والأصغر شمال. والحجم = مجموع التكرار × طول الكود.',
            'طريقة Dijkstra: أقل وزن من كل اللي فاضلين. الوزن زائد الخط.',
            'الـ MST: أقصر خط من غير cycle، و {{n - 1}} خط.',
            'الـ BFS: عندنا queue، والناتج tree.',
            'الـ DP ‡: overlapping subproblems مع optimal substructure.',
            'طريقة Rabin-Karp ‡: hash متساوي يبقى راجع الحروف.',
            'الـ clique ‡: واحد من كل clause، ومن غير x مع ¬x.'
          ] : [
            'Greedy does not solve all DP problems.',
            'TSP: rows, columns, penalties, the greatest; total from the original table.',
            'Huffman: two lowest, smaller on the left. Size = sum of frequency × length.',
            'Dijkstra: least weight of all points left. Weight + edge.',
            'MST: shortest edge without a cycle, n - 1 edges.',
            'BFS: a queue; the result is a tree.',
            'DP ‡: overlapping subproblems and optimal substructure.',
            'Rabin-Karp ‡: equal hash, then check the letters.',
            'Clique ‡: one literal from each clause, never x with ¬x.'
          ]).map(fm)} />`),
        { el: html`
          <div className="hf-end">
            <${H1}>${t('You ran the whole course by hand!', 'شغّلت المادة كلها بإيدك!')}</${H1}>
            <${Talk} who="cpu">${t('One line at a time, no guessing. You are ready.', 'سطر سطر ومن غير تخمين. إنت جاهز.')}</${Talk}>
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
