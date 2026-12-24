// Head First final revision for Object Oriented Programming (built on hf.js), English + Egyptian Arabic, same pages in both.
// The whole course in one book, built around what the papers ask: a self-rating, an animated course map, the anatomy of the five finals with the marks of every
// written type, a hot list counted from the papers by script, every lecture in two or three dense pages, then the written types (find and correct the errors, trace the
// output, define with code, events and types of inheritance, write a class, use case diagram, sequence and communication) worked on the real papers with fresh
// variants, showdowns, an exam corner, a full mock with answers and an exam-day plan. Every program was compiled and run with javac and java;
// ‡ marks what is not in the course files or where real Java differs; what is ours says so.
(function () {
  const H = window.HF; H.chapters.oop = H.chapters.oop || {};
  const { html } = H.K; const { useState, useEffect } = React; const calm = H.K.calm;
  const useAr = () => H.K.useKit().lang === 'ar';
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  // `code` in a text becomes code that always runs left to right
  const M = s => typeof s === 'string' ? s.replace(/`([^`]+)`/g, (_, c) => '<bdi dir="ltr"><code>' + esc(c) + '</code></bdi>') : s;
  const T = s => H.K.T(M(s));
  const tt = (ar, en, a) => ar ? a : en;

  if (!document.getElementById('hf-css-oopF')) {
    const s = document.createElement('style'); s.id = 'hf-css-oopF';
    s.textContent = `
.hfb{ --oopF-1:#2563EB; --oopF-2:#7C3AED; --oopF-3:#0E8F62; --oopF-4:#C26A06; }
@media (prefers-color-scheme: dark){ :root:not([data-theme="light"]) .hfb{ --oopF-1:#82A8FF; --oopF-2:#BC9BF7; --oopF-3:#55D3A6; --oopF-4:#F5B358; } }
:root[data-theme="dark"] .hfb{ --oopF-1:#82A8FF; --oopF-2:#BC9BF7; --oopF-3:#55D3A6; --oopF-4:#F5B358; }
.hfb .hf-oopF-tag{ align-self:flex-start; display:inline-block; font:700 13px/1 var(--body); text-transform:uppercase; letter-spacing:.05em; color:var(--hf-k); border:1.5px solid var(--hf-k); border-radius:99px; padding:4px 9px; }
.hfb .hf-oopF-tag.red{ color:var(--hf-red); border-color:var(--hf-red); }
.hfb .hf-oopF-src{ font:700 13px/1.2 var(--body); color:var(--graphite); margin:0; }
.hfb .hf-oopF-rd{ display:grid; gap:2px; }
.hfb .hf-oopF-rd .rw{ display:grid; grid-template-columns:24px 1fr auto; gap:7px; align-items:center; padding:1px 0; border-bottom:1px dotted var(--faint); }
.hfb .hf-oopF-n{ width:23px; height:23px; border-radius:50%; display:inline-grid; place-items:center; font:800 13px/1 var(--body); color:var(--paper); flex:none; }
.hfb .hf-oopF-g1{ background:var(--oopF-1); } .hfb .hf-oopF-g2{ background:var(--oopF-2); } .hfb .hf-oopF-g3{ background:var(--oopF-3); } .hfb .hf-oopF-g4{ background:var(--oopF-4); }
.hfb .hf-oopF-rd .nm{ font:600 13.5px/1.2 var(--body); color:var(--ink); }
.hfb .hf-oopF-rd .bt{ display:flex; gap:3px; }
.hfb .hf-oopF-rd .bt button{ font:700 13px/1 var(--body); height:24px; padding:0 7px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-oopF-rd .bt button.k0[aria-pressed="true"]{ background:var(--hf-red); border-color:var(--hf-red); color:var(--paper); }
.hfb .hf-oopF-rd .bt button.k1[aria-pressed="true"]{ background:var(--oopF-4); border-color:var(--oopF-4); color:var(--paper); }
.hfb .hf-oopF-rd .bt button.k2[aria-pressed="true"]{ background:var(--ok); border-color:var(--ok); color:var(--paper); }
.hfb .hf-oopF-steps{ display:grid; gap:4px; }
.hfb .hf-oopF-steps p{ margin:0; display:grid; grid-template-columns:22px 1fr; gap:7px; font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-oopF-steps p > b:first-child{ font:800 15px/1.2 var(--body); color:var(--hf-k); }
.hfb .hf-oopF-map{ position:relative; height:226px; }
.hfb .hf-oopF-map svg{ position:absolute; left:0; top:0; width:100%; height:100%; overflow:visible; }
.hfb .hf-oopF-stop{ position:absolute; transform:translateX(-50%); width:80px; display:flex; flex-direction:column; align-items:center; gap:3px; background:none; border:0; padding:0; cursor:pointer; color:var(--ink); }
.hfb .hf-oopF-stop .hf-oopF-n{ width:31px; height:31px; font-size:14.5px; border:3px solid var(--paper); box-shadow:0 0 0 2px var(--hf-line); transition:transform .25s; }
.hfb .hf-oopF-stop.on .hf-oopF-n{ transform:scale(1.2); box-shadow:0 0 0 3px var(--hf-line); }
.hfb .hf-oopF-stop.on.pulse .hf-oopF-n{ animation:hf-oopF-pulse 1.3s ease-in-out infinite; }
@keyframes hf-oopF-pulse{ 50%{ box-shadow:0 0 0 7px color-mix(in srgb, var(--hf-k) 25%, transparent); } }
.hfb .hf-oopF-stop > span:last-child{ font:600 13px/1.12 var(--body); text-align:center; }
.hfb .hf-oopF-stop.on > span:last-child{ font-weight:800; }
.hfb .hf-oopF-card{ border:2px solid var(--hf-line); border-radius:9px; padding:8px 10px; height:158px; overflow:hidden; background:var(--paper); box-shadow:4px 4px 0 var(--hf-grey2); }
.hfb .hf-oopF-card .hd{ display:flex; align-items:center; gap:7px; margin:0 0 4px; font:800 15px/1.15 var(--body); color:var(--ink); }
.hfb .hf-oopF-card .lb{ font:700 13px/1.2 var(--body); text-transform:uppercase; letter-spacing:.05em; color:var(--graphite); margin:0; }
.hfb .hf-oopF-card .tx{ font-size:14px; line-height:1.33; margin:2px 0 0; color:var(--ink); }
.hfb .hf-oopF-card .pp{ font:700 13px/1.2 var(--body); color:var(--hf-k); margin:4px 0 0; }
.hfb .hf-oopF-legend{ display:flex; flex-wrap:wrap; gap:4px 10px; }
.hfb .hf-oopF-legend span{ display:inline-flex; align-items:center; gap:5px; font:600 13px/1.1 var(--body); color:var(--ink); }
.hfb .hf-oopF-legend i{ width:11px; height:11px; border-radius:50%; display:inline-block; }
.hfb .hf-oopF-tabs{ display:flex; gap:4px; flex-wrap:wrap; }
.hfb .hf-oopF-tabs button{ flex:1 1 0; min-width:0; min-height:32px; padding:3px 6px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); font:700 13px/1.1 var(--body); cursor:pointer; }
.hfb .hf-oopF-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-oopF-tabs button.dn{ border-color:var(--ok); }
.hfb .hf-oopF-bar{ display:flex; height:30px; border:2px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-oopF-bar span{ display:grid; place-items:center; font:800 13px/1 var(--body); color:var(--paper); border-left:2px solid var(--paper); white-space:nowrap; overflow:hidden; }
.hfb .hf-oopF-bar span:first-child{ border-left:0; }
.hfb .hf-oopF-qs{ display:grid; gap:5px; }
.hfb .hf-oopF-qs > div{ display:grid; grid-template-columns:50px 1fr; gap:8px; align-items:start; border-bottom:1px dotted var(--faint); padding-bottom:4px; }
.hfb .hf-oopF-qs b.q{ font:800 14px/1.2 var(--body); color:var(--hf-k); }
.hfb .hf-oopF-qs p{ margin:0; font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-oopF-qs p small{ display:block; font-size:13px; color:var(--graphite); line-height:1.3; }
.hfb .hf-oopF-hot{ display:grid; gap:3px; }
.hfb .hf-oopF-hot > div{ display:grid; grid-template-columns:18px 1fr 118px; gap:6px; align-items:center; }
.hfb .hf-oopF-hot .r{ font:800 13px/1 var(--body); color:var(--graphite); text-align:center; }
.hfb .hf-oopF-hot .nm{ font:600 13.5px/1.15 var(--body); color:var(--ink); }
.hfb .hf-oopF-hot .nm small{ font:600 13px/1 var(--body); color:var(--graphite); margin-left:4px; }
.hfb .hf-oopF-hot .bx{ display:flex; align-items:center; gap:4px; }
.hfb .hf-oopF-hot .tr{ flex:none; width:70px; height:13px; background:var(--hf-grey2); border-radius:3px; display:flex; overflow:hidden; }
.hfb .hf-oopF-hot .tr i{ display:block; height:100%; transform-origin:0 50%; animation:hf-oopF-grow .8s cubic-bezier(.2,.7,.2,1) both; }
@keyframes hf-oopF-grow{ from{ transform:scaleX(0); } }
.hfb .hf-oopF-hot .v{ font:800 13px/1 var(--body); color:var(--ink); min-width:18px; }
.hfb .hf-oopF-hot .m{ font:600 13px/1 var(--body); color:var(--graphite); white-space:nowrap; }
.hfb .hf-oopF-hot .sep{ grid-column:1 / -1; border-top:1.5px dashed var(--faint); margin:2px 0; height:0; }
.hfb .hf-oopF-c24{ background:var(--oopF-1); } .hfb .hf-oopF-c25{ background:var(--oopF-4); }
.hfb .hf-oopF-kn{ display:grid; gap:4px; }
.hfb .hf-oopF-kn p{ margin:0; font-size:14px; line-height:1.31; color:var(--ink); padding:3px 0 3px 9px; border-left:3px solid var(--hf-k); }
.hfb .hf-oopF-kn p b{ font-weight:700; }
.hfb .hf-oopF-kn p.ly{ border-left-style:dashed; }
.hfb .hf-oopF-two{ display:grid; grid-template-columns:1fr 1fr; gap:6px; }
.hfb .hf-oopF-two > div{ border:1.5px solid var(--hf-line); border-radius:7px; padding:6px 8px; background:var(--paper); }
.hfb .hf-oopF-two h5{ margin:0 0 3px; font:800 14.5px/1.15 var(--body); color:var(--hf-k); }
.hfb .hf-oopF-two p{ margin:0; font-size:13.5px; line-height:1.3; color:var(--ink); }
.hfb .hf-oopF-tf{ display:grid; grid-template-columns:70px 1fr 1fr; border:2px solid var(--hf-line); border-radius:7px; overflow:hidden; }
.hfb .hf-oopF-tf > span{ padding:4px 6px; font:800 13px/1.2 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-oopF-tf > b{ padding:5px 6px; font:700 13px/1.2 var(--body); color:var(--ink); background:var(--hf-grey); border-top:1px solid var(--hf-grey2); display:flex; align-items:center; }
.hfb .hf-oopF-tf > button{ text-align:left; padding:5px 6px; min-height:44px; font:500 13px/1.22 var(--body); color:var(--ink); background:var(--paper); border:0; border-top:1px solid var(--hf-grey2); border-left:1px solid var(--hf-grey2); cursor:pointer; }
.hfb .hf-oopF-tf > button.e{ color:var(--graphite); font-style:italic; }
.hfb .hf-oopF-tf > button.ok{ background:color-mix(in srgb, var(--ok) 13%, var(--paper)); }
.hfb .hf-oopF-tf > button.no{ background:color-mix(in srgb, var(--hf-red) 12%, var(--paper)); }
.hfb .hf-oopF-tf > button.ok::after{ content:" ✓"; color:var(--ok); font-weight:800; }
.hfb .hf-oopF-tf > button.no::after{ content:" ✗"; color:var(--hf-red); font-weight:800; }
.hfb .hf-oopF-meth{ border:2px solid var(--hf-k); border-radius:9px; padding:8px 10px; background:color-mix(in srgb, var(--hf-k) 6%, var(--paper)); }
.hfb .hf-oopF-meth h5{ margin:0 0 4px; font:800 14px/1.1 var(--body); text-transform:uppercase; letter-spacing:.06em; color:var(--hf-k); }
.hfb .hf-oopF-meth ol{ margin:0; padding-left:1.2em; }
.hfb .hf-oopF-meth li{ font-size:14px; line-height:1.32; margin:0 0 2px; color:var(--ink); }
.hfb .hf-oopF-plan{ display:grid; gap:4px; }
.hfb .hf-oopF-plan > div{ display:grid; grid-template-columns:58px 1fr; gap:8px; align-items:center; }
.hfb .hf-oopF-plan b.m{ font:800 18px/1 var(--body); color:var(--hf-k); text-align:center; border:2px solid var(--hf-k); border-radius:7px; padding:5px 0; }
.hfb .hf-oopF-plan p{ margin:0; font-size:14px; line-height:1.3; color:var(--ink); }
.hf-ar .hf-oopF-tag, .hf-ar .hf-oopF-src, .hf-ar .hf-oopF-rd .nm, .hf-ar .hf-oopF-rd .bt button, .hf-ar .hf-oopF-steps p, .hf-ar .hf-oopF-stop > span:last-child, .hf-ar .hf-oopF-card .hd, .hf-ar .hf-oopF-card .lb, .hf-ar .hf-oopF-card .tx, .hf-ar .hf-oopF-card .pp, .hf-ar .hf-oopF-legend span, .hf-ar .hf-oopF-tabs button, .hf-ar .hf-oopF-qs p, .hf-ar .hf-oopF-hot .nm, .hf-ar .hf-oopF-hot .m, .hf-ar .hf-oopF-kn p, .hf-ar .hf-oopF-two h5, .hf-ar .hf-oopF-two p, .hf-ar .hf-oopF-stat span, .hf-ar .hf-oopF-tf > span, .hf-ar .hf-oopF-tf > b, .hf-ar .hf-oopF-chips button, .hf-ar .hf-oopF-bl button, .hf-ar .hf-oopF-bk, .hf-ar .hf-oopF-tfq .s, .hf-ar .hf-oopF-tfq .ch button, .hf-ar .hf-oopF-or .slots span, .hf-ar .hf-oopF-meth h5, .hf-ar .hf-oopF-meth li, .hf-ar .hf-oopF-plan p{ font-family:"IBM Plex Sans Arabic", var(--body); letter-spacing:0; text-transform:none; }
.hf-ar .hf-oopF-kn p, .hf-ar .hf-oopF-card .tx, .hf-ar .hf-oopF-qs p, .hf-ar .hf-oopF-meth li, .hf-ar .hf-oopF-plan p, .hf-ar .hf-oopF-tfq .s, .hf-ar .hf-oopF-steps p{ font-size:13.5px; line-height:1.5; }
.hf-ar .hf-oopF-two p, .hf-ar .hf-oopF-bl button{ font-size:13.5px; line-height:1.45; }
.hf-ar .hf-oopF-kn p{ border-left:0; border-right:3px solid var(--hf-k); padding:2px 9px 2px 0; }
.hf-ar .hf-oopF-hot .nm small{ margin-left:0; margin-right:4px; }
.hf-ar .hf-oopF-bl button, .hf-ar .hf-oopF-tf > button{ text-align:right; }
.hf-ar .hf-oopF-tf > button{ border-left:0; border-right:1px solid var(--hf-grey2); }
.hf-ar .hf-oopF-meth ol{ padding-left:0; padding-right:1.3em; }
@media (prefers-reduced-motion: reduce){ .hfb .hf-oopF-stop.on.pulse .hf-oopF-n, .hfb .hf-oopF-hot .tr i{ animation:none; } }
.hfb .hf-oopF-g5{ background:var(--graphite); }
.hfb .hf-oopF-rd{ gap:0; }
.hfb .hf-oopF-rd .bt button{ height:22px; }
.hfb .hf-oopF-ask{ border:2px solid var(--hf-line); border-radius:8px; padding:7px 9px; background:var(--hf-grey); }
.hfb .hf-oopF-ask .s{ margin:0 0 4px; font:700 12.5px/1.25 var(--body); color:var(--hf-k); }
.hfb .hf-oopF-ask .q{ margin:0; font:600 14px/1.32 var(--body); color:var(--ink); }
.hfb .hf-oopF-pts{ display:grid; gap:4px; }
.hfb .hf-oopF-pts p{ margin:0; display:grid; grid-template-columns:20px 1fr; gap:6px; font-size:14px; line-height:1.31; color:var(--ink); }
.hfb .hf-oopF-pts p > i{ width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); font-style:normal; text-align:center; }
.hfb .hf-oopF-pts b, .hfb .hf-oopF-tf > button b{ font-weight:700; }
.hfb .hf-oopF-tf > button.q{ color:var(--hf-hand); font-weight:800; text-align:center; }
.hf-ar .hf-oopF-pts p, .hf-ar .hf-oopF-tf > button{ font-family:"IBM Plex Sans Arabic", var(--body); font-size:13.5px; line-height:1.48; }
.hf-ar .hf-oopF-tf > button{ font-size:13px; }
.hf-ar .hf-oopF-tf > button.q{ text-align:center; }
.hfb .hf-oopF-cd{ direction:ltr; text-align:left; font:500 13.5px/1.42 var(--mono); font-variant-ligatures:none; background:var(--hf-grey); border-left:3px solid var(--hf-k); padding:6px 8px; white-space:pre; overflow:hidden; color:var(--ink); tab-size:4; }
.hfb .hf-oopF-cd > div{ min-height:1.42em; margin:0 -8px; padding:0 8px; }
.hfb .hf-oopF-cd > div.on{ background:color-mix(in srgb, var(--hf-k) 22%, var(--paper)); font-weight:700; }
.hfb .hf-oopF-cd.gp{ line-height:1.5; }
.hfb .hf-oopF-cd.gp button{ font:700 13.5px/1.3 var(--mono); font-variant-ligatures:none; padding:0 5px; margin:0; border-radius:5px; border:1.5px dashed var(--hf-hand); background:var(--paper); color:var(--hf-hand); cursor:pointer; white-space:pre; }
.hfb .hf-oopF-cd.gp button.ok{ border:1.5px solid var(--ok); color:var(--ok); }
.hfb .hf-oopF-cd.gp button.no{ border:1.5px solid var(--hf-red); color:var(--hf-red); }
.hfb .hf-oopF-ln{ direction:ltr; display:grid; border:1.5px solid var(--hf-line); border-radius:7px; overflow:hidden; background:var(--paper); }
.hfb .hf-oopF-ln button{ text-align:left; font:500 13.5px/20px var(--mono); font-variant-ligatures:none; white-space:pre; padding:0 8px; border:0; border-left:4px solid transparent; background:none; color:var(--ink); cursor:pointer; overflow:hidden; min-height:20px; }
.hfb .hf-oopF-ln button.bad{ border-left-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 14%, var(--paper)); }
.hfb .hf-oopF-ln button.ext{ border-left-color:var(--oopF-4); background:color-mix(in srgb, var(--oopF-4) 14%, var(--paper)); }
.hfb .hf-oopF-ln button.fine{ color:var(--graphite); }
.hfb .hf-oopF-ln button.fix{ border-left-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); }
.hfb .hf-oopF-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:56px; }
.hfb .hf-oopF-scr{ direction:ltr; text-align:left; border:2px solid var(--hf-line); border-radius:7px; background:var(--paper); padding:4px 9px 5px; font:600 13px/1.36 var(--mono); font-variant-ligatures:none; color:var(--ink); white-space:pre-wrap; tab-size:6; }
.hfb .hf-oopF-scr small{ display:block; font:700 12.5px/1.25 var(--body); color:var(--hf-k); }
.hfb .hf-oopF-scr i{ font-style:normal; color:var(--hf-hand); }
.hfb .hf-oopF-say{ display:grid; gap:4px; }
.hfb .hf-oopF-say > div{ display:grid; grid-template-columns:1fr auto; gap:7px; align-items:center; border-bottom:1px dotted var(--faint); padding-bottom:4px; }
.hfb .hf-oopF-say .co{ direction:ltr; text-align:left; font:600 13.5px/1.35 var(--mono); font-variant-ligatures:none; white-space:pre-wrap; color:var(--ink); }
.hfb .hf-oopF-say .co small{ display:block; font:600 12.5px/1.25 var(--body); color:var(--graphite); }
.hfb .hf-oopF-say button{ min-width:62px; min-height:32px; padding:3px 8px; border-radius:7px; border:1.5px dashed var(--hf-hand); background:var(--paper); color:var(--hf-hand); font:800 13.5px/1.2 var(--mono); white-space:pre; tab-size:4; cursor:pointer; direction:ltr; }
.hfb .hf-oopF-say button.op{ border:1.5px solid var(--ok); color:var(--ok); }
.hfb .hf-oopF-say p{ grid-column:1 / -1; margin:0; font-size:13.5px; line-height:1.32; color:var(--ink); }
.hfb .hf-oopF-vars{ direction:ltr; display:flex; flex-wrap:wrap; gap:5px; }
.hfb .hf-oopF-vars span{ font:600 13px/1 var(--mono); border:1.5px solid var(--faint); border-radius:6px; padding:5px 7px; background:var(--paper); color:var(--ink); white-space:nowrap; }
.hfb .hf-oopF-vars span.ch{ border-color:var(--hf-k); background:color-mix(in srgb, var(--hf-k) 16%, var(--paper)); }
.hfb .hf-oopF-svg{ display:block; width:100%; height:auto; direction:ltr; }
.hfb .hf-oopF-svg text{ fill:var(--ink); font:500 14px/1 var(--body); }
.hfb .hf-oopF-svg text.yn{ fill:var(--graphite); font-weight:700; }
.hfb .hf-oopF-svg .sh{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.6; transition:fill .3s; }
.hfb .hf-oopF-svg .sh.on{ fill:color-mix(in srgb, var(--hf-k) 24%, var(--paper)); stroke:var(--hf-k); stroke-width:2.6; }
.hfb .hf-oopF-svg .ln{ fill:none; stroke:var(--graphite); stroke-width:1.6; }
.hfb .hf-oopF-svg .hd{ fill:var(--graphite); }
.hfb .hf-oopF-svg .ln.on{ stroke:var(--hf-k); stroke-width:3; } .hfb .hf-oopF-svg .hd.on{ fill:var(--hf-k); }
.hfb [class*="hf-oopF-"] code, .hfb .hf-sort code, .hfb .hf-match code{ font-family:var(--mono); font-size:.92em; font-variant-ligatures:none; background:var(--hf-grey); padding:0 3px; border-radius:3px; }
.hf-ar .hf-oopF-fb, .hf-ar .hf-oopF-say p, .hf-ar .hf-oopF-mx > *, .hf-ar .hf-oopF-spk > div{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hf-ar .hf-oopF-say .co small{ font-family:"IBM Plex Sans Arabic", var(--body); direction:rtl; text-align:left; }
.hfb .hf-oopF-g5{ background:var(--hf-red); }
.hfb .hf-oopF-cd, .hfb .hf-oopF-ln button, .hfb .hf-oopF-cd.gp button{ font-size:13px; }
.hfb .hf-oopF-cd{ padding:5px 6px; line-height:1.38; } .hfb .hf-oopF-cd.gp{ line-height:1.42; } .hfb .hf-oopF-cd > div{ min-height:1.38em; margin:0 -6px; padding:0 6px; } .hfb .hf-oopF-cd.gp button{ padding:0 3px; line-height:1.2; }
.hfb .hf-oopF-ln button{ line-height:18px; min-height:18px; padding:0 4px; }
.hfb .hf-oopF-ln button.tr{ border-left-color:var(--oopF-4); background:color-mix(in srgb, var(--oopF-4) 16%, var(--paper)); }
.hfb .hf-oopF-ln button[aria-pressed="true"]{ text-decoration:underline; text-underline-offset:3px; }
.hfb .hf-oopF-fb{ min-height:76px; }
.hfb .hf-oopF-svg{ direction:ltr; } .hfb .hf-oopF-svg text{ font:500 13px/1 var(--body); fill:var(--ink); }
.hfb .hf-oopF-svg text.b{ font-weight:700; } .hfb .hf-oopF-svg text.lb{ paint-order:stroke; stroke:var(--paper); stroke-width:4px; stroke-linejoin:round; font-weight:600; }
.hfb .hf-oopF-svg text.on{ fill:var(--hf-k); font-weight:800; }
.hfb .hf-oopF-svg .bx{ fill:var(--paper); stroke:var(--hf-line); stroke-width:1.8; } .hfb .hf-oopF-svg .life{ stroke:var(--graphite); stroke-width:1.3; stroke-dasharray:4 4; }
.hfb .hf-oopF-svg .act{ fill:color-mix(in srgb, var(--hf-k) 22%, var(--paper)); stroke:var(--graphite); stroke-width:1; }
.hfb .hf-oopF-svg .ar{ stroke:var(--ink); stroke-width:1.6; fill:none; } .hfb .hf-oopF-svg .ah{ fill:var(--ink); } .hfb .hf-oopF-svg .ar.on{ stroke:var(--hf-k); stroke-width:2.8; } .hfb .hf-oopF-svg .ah.on{ fill:var(--hf-k); }
.hfb .hf-oopF-svg .lk{ stroke:var(--graphite); stroke-width:1.8; } .hfb .hf-oopF-svg .ov{ fill:color-mix(in srgb, var(--hf-k) 9%, var(--paper)); stroke:var(--hf-line); stroke-width:1.5; } .hfb .hf-oopF-svg .ov.sh{ fill:color-mix(in srgb, var(--oopF-4) 26%, var(--paper)); }
.hfb .hf-oopF-svg .st{ fill:none; stroke:var(--ink); stroke-width:2; stroke-linecap:round; } .hfb .hf-oopF-svg .xx{ stroke:var(--hf-red); stroke-width:2.2; }
.hfb .hf-oopF-uml{ direction:ltr; display:grid; justify-items:center; } .hfb .hf-oopF-uml .cl{ width:294px; border:1.8px solid var(--hf-line); background:var(--paper); }
.hfb .hf-oopF-uml .nm{ text-align:center; font:800 14px/22px var(--body); color:var(--ink); background:color-mix(in srgb, var(--hf-k) 14%, var(--paper)); } .hfb .hf-oopF-uml .pt{ border-top:1.4px solid var(--hf-line); padding:1px 5px; min-height:12px; }
.hfb .hf-oopF-uml .mb{ display:flex; gap:7px; align-items:center; height:23px; font:500 13px/1 var(--mono); color:var(--ink); white-space:pre; }
.hfb .hf-oopF-uml .mb button{ width:42px; height:20px; padding:0; border-radius:5px; border:1.5px dashed var(--hf-hand); background:var(--paper); color:var(--hf-hand); font:800 13px/1 var(--mono); cursor:pointer; flex:none; } .hfb .hf-oopF-uml .mb button.ok{ border:1.5px solid var(--ok); color:var(--ok); } .hfb .hf-oopF-uml .mb button.no{ border:1.5px solid var(--hf-red); color:var(--hf-red); }
.hfb .hf-oopF-uml svg{ display:block; width:24px; height:26px; color:var(--hf-line); } .hfb .hf-oopF-uml .gp{ height:9px; }
.hfb .hf-oopF-num{ direction:ltr; display:grid; gap:2px; } .hfb .hf-oopF-num > div{ display:grid; grid-template-columns:1fr auto; gap:8px; align-items:center; border-bottom:1px dotted var(--faint); padding:1px 0; font:500 13.5px/1.2 var(--body); color:var(--ink); } .hfb .hf-oopF-num button{ width:40px; height:24px; border-radius:6px; border:1.5px dashed var(--hf-hand); background:var(--paper); color:var(--hf-hand); font:800 13.5px/1 var(--mono); cursor:pointer; } .hfb .hf-oopF-num button.ok{ border:1.5px solid var(--ok); color:var(--ok); } .hfb .hf-oopF-num button.no{ border:1.5px solid var(--hf-red); color:var(--hf-red); }
.hfb .hf-oopF-tt{ display:grid; gap:7px; direction:ltr; text-align:left; } .hfb .hf-oopF-tt .r{ display:grid; grid-template-columns:minmax(0,1fr) auto; gap:4px 8px; align-items:center; border-bottom:1px dotted var(--faint); padding-bottom:6px; } .hfb .hf-oopF-tt .r p{ margin:0; font:600 14px/1.3 var(--body); color:var(--ink); } .hfb .hf-oopF-tt small, .hfb .hf-oopF-qk small{ display:block; font:600 12.5px/1.25 var(--body); color:var(--graphite); }
.hfb .hf-oopF-tt .b{ display:flex; gap:5px; } .hfb .hf-oopF-tt button{ width:36px; height:32px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); font:800 14px/1 var(--body); cursor:pointer; } .hfb .hf-oopF-tt button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-oopF-tt button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-oopF-why{ margin:8px 0 0; min-height:74px; font-size:13.5px; line-height:1.36; color:var(--ink); background:var(--hf-grey); border-radius:6px; padding:6px 9px; } .hf-ar .hf-oopF-why{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-oopF-qk{ display:grid; gap:8px; direction:ltr; text-align:left; } .hfb .hf-oopF-qk p{ margin:0 0 4px; font:600 14px/1.3 var(--body); color:var(--ink); } .hfb .hf-oopF-qk > div > div{ display:grid; grid-template-columns:1fr 1fr; gap:4px; } .hfb .hf-oopF-qk button{ min-height:31px; min-width:0; padding:4px 7px; text-align:left; font:500 13px/1.22 var(--body); border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; overflow-wrap:anywhere; }
.hfb .hf-oopF-qk button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); } .hfb .hf-oopF-qk button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 10%, var(--paper)); }
.hfb .hf-oopF-mk{ display:grid; grid-template-columns:1fr repeat(5, 34px); } .hfb .hf-oopF-mk > *{ padding:5px 0; border-bottom:1px dotted var(--faint); font:600 13.5px/1.2 var(--body); color:var(--ink); } .hfb .hf-oopF-mk .c{ text-align:center; font-weight:800; } .hfb .hf-oopF-mk .c.y{ color:var(--hf-k); } .hfb .hf-oopF-mk .h{ color:var(--graphite); } .hfb .hf-oopF-mk .z{ border-bottom:0; border-top:2px solid var(--hf-line); font-weight:800; }
.hf-ar .hf-oopF-mk > *:not(.c){ font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-oopF-lv{ display:grid; gap:3px; } .hfb .hf-oopF-lv > div{ display:grid; grid-template-columns:24px 1fr 84px 22px; gap:7px; align-items:center; } .hfb .hf-oopF-lv .nm{ font:600 13.5px/1.2 var(--body); color:var(--ink); } .hf-ar .hf-oopF-lv .nm{ font-family:"IBM Plex Sans Arabic", var(--body); } .hfb .hf-oopF-lv .tr{ height:13px; background:var(--hf-grey2); border-radius:3px; overflow:hidden; } .hfb .hf-oopF-lv .tr i{ display:block; height:100%; } .hfb .hf-oopF-lv b{ font:800 13px/1 var(--body); color:var(--ink); }
.hfb .hf-oopF-yn{ direction:ltr; display:grid; grid-template-columns:84px repeat(4, 1fr); border:1.8px solid var(--hf-line); border-radius:7px; overflow:hidden; } .hfb .hf-oopF-yn > *{ padding:5px 4px; font:700 13px/1.18 var(--body); color:var(--ink); text-align:center; border-top:1px solid var(--hf-grey2); } .hfb .hf-oopF-yn .h{ background:var(--hf-line); color:var(--paper); border-top:0; } .hfb .hf-oopF-yn .y{ color:var(--ok); font-weight:800; } .hfb .hf-oopF-yn .x{ color:var(--hf-red); font-weight:800; }
`;
    document.head.appendChild(s);
  }

  const ALL = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  /* ── the course: nine lectures in four groups ── */
  const LEC = [
    { n: 1, g: 1, en: 'Classes and objects', ar: 'الـ classes والـ objects', se: 'Class, object', sa: 'الـ class والـ object', pp: ['2 finals (MCQ) · all 5 midterms', 'فاينلين MCQ، وكل الـ midterms'],
      d: ['Say what a class holds, and create an object: new, the class name, parentheses.', 'تقول الـ class فيه إيه، وتعمل object: كلمة new واسم الـ class والأقواس.'] },
    { n: 2, g: 1, en: 'Characteristics of OOP', ar: 'خصائص الـ OOP', se: 'Characteristics', sa: 'الخصائص', pp: ['all 5 finals (6 or 7 marks + short) · all 5 midterms', 'كل الفاينلات بـ 6 أو 7 درجات غير القصير، وكل الـ midterms'],
      d: ['Recognise the characteristic from one key word, and define it with a Java example.', 'تعرف الخاصية من كلمة واحدة في السؤال، وتعرّفها ومعاها كود Java.'] },
    { n: 3, g: 1, en: 'Constructors and overloading', ar: 'الـ constructors والـ overloading', se: 'Constructors', sa: 'الـ constructor', pp: ['all 5 finals · all 5 midterms (6 marks)', 'كل الفاينلات، وكل الـ midterms بـ 6 درجات'],
      d: ['Write a class with constructors, and see what void does to one of them.', 'تكتب class بـ constructors، وتشوف كلمة void بتعمل فيهم إيه.'] },
    { n: 4, g: 2, en: 'Inheritance and overriding', ar: 'الـ inheritance والـ overriding', se: 'Inheritance', sa: 'الـ inheritance', pp: ['4 finals · all 5 midterms', '4 فاينل، وكل الـ midterms'],
      d: ['Follow the constructors from parent to child, and tell overriding from overloading.', 'تمشي ورا الـ constructors من الأب للابن، وتفرّق بين الـ overriding والـ overloading.'] },
    { n: 5, g: 2, en: 'Access modifiers', ar: 'الـ access modifiers', se: 'Access', sa: 'الـ access', pp: ['all 5 finals: the error question', 'كل الفاينلات: سؤال الأخطاء'],
      d: ['Look at any line and say: is this member visible here?', 'تبص على أي سطر وتقول: الحاجة دي متشافة من هنا ولا لأ؟'] },
    { n: 6, g: 2, en: 'static, final, override rules', ar: 'الـ static والـ final وقواعد الـ override', se: 'static, final', sa: 'الـ static والـ final', pp: ['all 5 finals · 3 midterms', 'كل الفاينلات، و 3 midterms'],
      d: ['Say what static shares, what final forbids, and which access may override which.', 'تقول الـ static بيشارك إيه، والـ final بيمنع إيه، ومين يعمل override لمين.'] },
    { n: 7, g: 3, en: 'Interfaces, events and GUI', ar: 'الـ interfaces والـ events والـ GUI', se: 'Events', sa: 'الـ events', pp: ['all 5 finals · essay in 4 of them', 'كل الفاينلات، ومقالي في 4 منهم'],
      d: ['Write the three steps of an event, and the two types of inheritance.', 'تكتب التلات خطوات بتوع الـ event، ونوعين الـ inheritance.'] },
    { n: 8, g: 4, en: 'Use case, scenario, activity', ar: 'الـ use case والـ scenario والـ activity', se: 'Use case', sa: 'الـ use case', pp: ['all 5 finals: a drawing (5 to 7 marks)', 'كل الفاينلات: رسمة من 5 لـ 7 درجات'],
      d: ['Turn a story into actors, ovals and lines.', 'تحوّل قصة لـ actors ودواير وخطوط.'] },
    { n: 9, g: 4, en: 'Sequence, communication, class', ar: 'الـ sequence والـ communication والـ class', se: 'Sequence', sa: 'الـ sequence', pp: ['all 5 finals: a drawing (3 to 7 marks)', 'كل الفاينلات: رسمة من 3 لـ 7 درجات'],
      d: ['Change a sequence diagram into a communication diagram and back, and draw classes with their signs.', 'تحوّل الـ sequence لـ communication والعكس، وترسم الـ classes بعلاماتها.'] }
  ];
  const Num = ({ n }) => { const l = LEC[n - 1]; return html`<span className=${'hf-oopF-n hf-oopF-g' + l.g}>${n}</span>`; };
  const POS = [[16, 0], [50, 0], [84, 0], [84, 1], [50, 1], [16, 1], [16, 2], [50, 2], [84, 2]];
  const ROWY = [16, 92, 168];
  const LV = [['shaky', 'مهزوز'], ['OK', 'نص نص'], ['solid', 'تمام']];
  function Ready() {
    const ar = useAr();
    const [r, setR] = H.K.useSlot('ready', {});
    return html`<div className="hf-oopF-rd hf-in" role="group" aria-label=${ar ? 'إنت جاهز قد إيه' : 'How ready am I'}>
      ${LEC.map(l => html`<div key=${l.n} className="rw"><${Num} n=${l.n} /><span className="nm">${ar ? l.ar : l.en}</span>
        <span className="bt">${[0, 1, 2].map(k => html`<button key=${k} className=${'k' + k} aria-pressed=${String(r[l.n] === k)} onClick=${() => setR(Object.assign({}, r, { [l.n]: k }))}>${LV[k][ar ? 1 : 0]}</button>`)}</span></div>`)}
    </div>`;
  }
  function ReadySum() {
    const ar = useAr();
    const [r] = H.K.useSlot('ready', {});
    const sh = LEC.filter(l => r[l.n] === 0).map(l => l.n), done = Object.keys(r).length;
    const msg = !done ? tt(ar, 'Rate every lecture. Be honest: nobody is watching.', 'قيّم كل محاضرة. خليك صريح، محدش شايفك.')
      : sh.length ? tt(ar, 'Start with the shaky ones: ' + sh.map(n => 'L' + n).join(', ') + '.', 'ابدأ بالمهزوز: <bdi dir="ltr">' + sh.map(n => 'L' + n).join(', ') + '</bdi>.')
        : tt(ar, 'Nothing shaky. Go straight to the mock.', 'مفيش حاجة مهزوزة. روح على طول للفاينل التجريبي.');
    return html`<p className="hf-hand" key=${msg}>${T(msg)}</p>`;
  }
  function CourseMap() {
    const ar = useAr();
    const [pick, setPick] = H.K.useSlot('map', null);
    const [cur, setCur] = useState(pick == null ? 0 : pick);
    const auto = pick == null && !calm();
    useEffect(() => { if (!auto) return; const id = setInterval(() => setCur(c => (c + 1) % 9), 2600); return () => clearInterval(id); }, [auto]);
    const X = x => ar ? 100 - x : x;
    const pts = [[16, 0], [84, 0], [84, 1], [16, 1], [16, 2], [84, 2]].map(([x, r]) => X(x) + ',' + ROWY[r]).join(' ');
    const l = LEC[cur];
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '8px' }}>
      <div className="hf-oopF-map">
        <svg viewBox="0 0 100 226" preserveAspectRatio="none" aria-hidden="true"><polyline points=${pts} fill="none" stroke="var(--hf-line)" strokeWidth="3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" /></svg>
        ${LEC.map((s, i) => html`<button key=${s.n} className=${'hf-oopF-stop' + (i === cur ? ' on' + (auto ? ' pulse' : '') : '')} style=${{ left: X(POS[i][0]) + '%', top: (ROWY[POS[i][1]] - 15) + 'px' }} aria-pressed=${String(i === cur)} onClick=${() => { setCur(i); setPick(i); }}><${Num} n=${s.n} /><span>${ar ? s.sa : s.se}</span></button>`)}
      </div>
      <div className="hf-oopF-card" key=${cur}>
        <p className="hd"><${Num} n=${l.n} />${ar ? l.ar : l.en}</p>
        <p className="lb">${tt(ar, 'After it you must be able to', 'بعدها لازم تعرف')}</p>
        <p className="tx">${T(l.d[ar ? 1 : 0])}</p>
        <p className="pp">${tt(ar, 'Asked in: ', 'جت في: ')}${l.pp[ar ? 1 : 0]}</p>
      </div>
    </div>`;
  }
  function Hot() {
    const ar = useAr();
    const bar = (v, c, i) => v ? html`<i className=${c} style=${{ width: (v / 10 * 70) + 'px', animationDelay: calm() ? '0s' : i * 0.05 + 's' }}></i>` : null;
    return html`<div className="hf-oopF-hot hf-in">${HOT.map((h, i) => html`<div key=${i}><span className="r">${i + 1}</span><span className="nm">${ar ? h[1] : h[0]}</span>
      <span className="bx" dir="ltr"><span className="tr">${bar(h[2], 'hf-oopF-c24', i)}${bar(h[3], 'hf-oopF-c25', i)}</span><span className="v">${h[2]} + ${h[3]}</span></span></div>`)}</div>`;
  }
  /* ── small renderers ── */
  const Cd = ({ lines, on }) => html`<div className="hf-oopF-cd hf-in">${lines.map((l, i) => html`<div key=${i} className=${on === i || (Array.isArray(on) && on.includes(i)) ? 'on' : ''}>${l}</div>`)}</div>`;
  // the screen: what the user types is written ~between tildes~ and shown in the hand colour
  const Scr = ({ out }) => { const ar = useAr(); return html`<div className="hf-oopF-scr hf-in"><small>${ar ? 'الشاشة' : 'Screen'}</small>${out.map((l, i) => html`<div key=${i}>${l.split('~').map((x, j) => j % 2 ? html`<i key=${j}>${x}</i>` : x)}</div>`)}</div>`; };
  const Kn = ({ items }) => html`<div className="hf-oopF-kn hf-in">${items.map((x, i) => html`<p key=${i} className=${x[0] === '~' ? 'ly' : ''}>${T(x[0] === '~' ? x.slice(1) : x)}</p>`)}</div>`;
  const Two = ({ a, b }) => html`<div className="hf-oopF-two hf-in"><div><h5>${T(a[0])}</h5><p>${T(a[1])}</p></div><div><h5>${T(b[0])}</h5><p>${T(b[1])}</p></div></div>`;
  const Meth = ({ title, items }) => html`<div className="hf-oopF-meth hf-in"><h5>${title}</h5><ol>${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol></div>`;
  // the question as printed (in the exam's English)
  const Ask = ({ src, q }) => html`<div className="hf-oopF-ask hf-in" dir="ltr"><p className="s">${src}</p><p className="q">${T(q)}</p></div>`;
  const Score = ({ a, b }) => html`<span className="hf-score"><bdi dir="ltr">${a} / ${b}</bdi></span>`;

  /* ── what is printed: write your answer, then uncover ours. rows: [assume, code, output, en, ar] ── */
  function Say({ id, rows }) {
    const ar = useAr();
    const [o, setO] = H.K.useSlot(id, {});
    const last = o.last, all = rows.every((_, i) => o[i]);
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-oopF-say">${rows.map((r, i) => html`<div key=${i}><span className="co">${r[0] ? html`<small>${T(Array.isArray(r[0]) ? r[0][ar ? 1 : 0] : r[0])}</small>` : null}${r[1]}</span>
        <button className=${o[i] ? 'op' : ''} aria-label=${o[i] ? null : (ar ? 'اكشف الناتج' : 'Uncover the output')} onClick=${() => setO(Object.assign({}, o, { [i]: true, last: i }))}>${o[i] ? r[2] : '?'}</button>
        ${o[i] && last === i ? html`<p className="hf-in">${T(r[ar ? 4 : 3])}</p>` : null}</div>`)}</div>
      <div className="hf-row"><button className="hf-btn" onClick=${() => { const n = {}; if (!all) rows.forEach((_, i) => { n[i] = true; }); setO(n); }}>${all ? (ar ? 'خبّي الكل' : 'Cover all') : (ar ? 'اكشف الكل' : 'Uncover all')}</button></div></div>`;
  }

  /* ── fill the gaps of a program. In a line ⟦a¦*b¦c⟧ is a gap, the star marks the right choice. Check also shows the screen ── */
  const cut = l => l.split(/(⟦[^⟧]*⟧)/).filter(Boolean).map(x => x[0] === '⟦' ? x.slice(1, -1).split('¦') : x);
  const good = g => g.findIndex(x => x[0] === '*' && x.length > 1);
  const word = x => x[0] === '*' && x.length > 1 ? x.slice(1) : x;
  function Gaps({ id, lines, out, hint }) {
    const ar = useAr();
    const [v, setV] = H.K.useSlot(id, {});
    const [ck, setCk] = H.K.useSlot(id + ':c', false);
    const P = lines.map(cut), keys = []; P.forEach((l, i) => l.forEach((x, j) => { if (Array.isArray(x)) keys.push([i + '.' + j, good(x)]); }));
    const right = keys.filter(k => v[k[0]] === k[1]).length;
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-oopF-cd gp">${P.map((l, i) => html`<div key=${i}>${l.map((x, j) => { if (!Array.isArray(x)) return html`<span key=${j}>${x}</span>`; const k = i + '.' + j, p = v[k];
        return html`<button key=${j} aria-label=${p == null ? (ar ? 'فراغ' : 'gap') : null} className=${ck && p != null ? (p === good(x) ? 'ok' : 'no') : ''} onClick=${() => { setCk(false); setV(Object.assign({}, v, { [k]: p == null ? 0 : (p + 1) % x.length })); }}>${p == null ? '___' : word(x[p])}</button>`; })}</div>`)}</div>
      <div className="hf-row">
        <button className="hf-btn solid" disabled=${!Object.keys(v).length} onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button>
        <button className="hf-btn" onClick=${() => { const o = {}; keys.forEach(k => { o[k[0]] = k[1]; }); setV(o); setCk(true); }}>${ar ? 'اعرض الإجابة' : 'Show the answer'}</button>
        ${ck ? html`<${Score} a=${right} b=${keys.length} />` : null}
      </div>
      ${ck && right === keys.length ? html`<${Scr} out=${out} />` : html`<p className="hf-hand">${T(hint || tt(ar, 'tap a gap until the right piece shows', 'دوس على الفراغ لحد ما تيجي القطعة الصح'))}</p>`}
    </div>`;
  }

  /* ── step through a run: steps = [{ on, v: {name: value}, out, cap: [en, ar] }] ── */
  function Trace({ id, lines, steps, draw }) {
    const ar = useAr();
    const [i, setI] = H.K.useSlot(id, 0);
    const s = steps[i], p = i ? steps[i - 1].v : {};
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <${Cd} lines=${lines} on=${s.on} />
      ${draw ? draw(s) : null}
      <div className="hf-oopF-vars">${Object.keys(s.v).map(k => html`<span key=${k} className=${p[k] !== s.v[k] ? 'ch' : ''}>${k} = ${s.v[k]}</span>`)}</div>
      <${Scr} out=${(s.out || ' ').split('\n')} />
      <p className="hf-oopF-fb" style=${{ minHeight: '40px' }}>${T(s.cap[ar ? 1 : 0])}</p>
      <div className="hf-row"><button className="hf-btn" disabled=${i === 0} onClick=${() => setI(i - 1)}>${ar ? 'ارجع' : 'Back'}</button><button className="hf-btn solid" disabled=${i === steps.length - 1} onClick=${() => setI(i + 1)}>${ar ? 'الخطوة الجاية' : 'Next step'}</button><${Score} a=${i + 1} b=${steps.length} /></div></div>`;
  }

  // A written question from a past paper: say your answer first, then uncover the points one at a time
  function Ans({ id, src, q, pts }) {
    const ar = useAr();
    const [n, setN] = H.K.useSlot(id, 0);
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <${Ask} src=${src} q=${q} />
      ${n === 0 ? html`<p className="hf-hand">${tt(ar, 'Write yours first. Then uncover ours.', 'اكتب إجابتك إنت الأول، وبعدين اكشف بتاعتنا.')}</p>` : null}
      <div className="hf-oopF-pts">${pts.slice(0, n).map((x, i) => html`<p key=${i} className="hf-in"><i>${i + 1}</i>${T(x[ar ? 1 : 0])}</p>`)}</div>
      <div className="hf-row">
        <button className="hf-btn solid" disabled=${n >= pts.length} onClick=${() => setN(n + 1)}>${ar ? 'النقطة الجاية' : 'Next point'}</button>
        <button className="hf-btn" onClick=${() => setN(n >= pts.length ? 0 : pts.length)}>${n >= pts.length ? (ar ? 'خبّي' : 'Hide') : (ar ? 'اعرض الكل' : 'Show all')}</button>
        <${Score} a=${n} b=${pts.length} />
      </div></div>`;
  }
  // A comparison table: every cell is covered until you tap it
  function Cmp({ id, heads, rows, cols }) {
    const ar = useAr();
    const [o, setO] = H.K.useSlot(id, {});
    const all = rows.every((_, i) => o[i + 'a'] && o[i + 'b']);
    const cell = (i, k, txt) => html`<button key=${i + k} className=${o[i + k] ? '' : 'q'} aria-label=${o[i + k] ? null : (ar ? 'اكشف الخانة' : 'Uncover the cell')} onClick=${() => setO(Object.assign({}, o, { [i + k]: !o[i + k] }))}>${o[i + k] ? T(txt) : '?'}</button>`;
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-oopF-tf" style=${cols ? { gridTemplateColumns: cols } : null}>${heads.map((h, i) => html`<span key=${'h' + i}>${T(h)}</span>`)}${rows.map((r, i) => [html`<b key=${i + 'l'}>${T(r[0])}</b>`, cell(i, 'a', r[1]), cell(i, 'b', r[2])])}</div>
      <div className="hf-row"><button className="hf-btn solid" onClick=${() => { const n = {}; if (!all) rows.forEach((_, i) => { n[i + 'a'] = true; n[i + 'b'] = true; }); setO(n); }}>${all ? (ar ? 'خبّي الكل' : 'Cover all') : (ar ? 'اكشف الكل' : 'Uncover all')}</button></div></div>`;
  }

  const YRS = ['24/25', '23/24', '22/23 · 2nd', '22/23 · 1st', '21/22'];
  // Question two of every final: marks as printed, newest first (0 = did not come)
  const MX = [['Errors, output, diagram', 'أخطاء وناتج ورسمة', [12, 12, 12, 10, 6]], ['Define two terms, with code', 'عرّف اتنين ومعاهم كود', [7, 7, 7, 6, 6]], ['Use case diagram', 'ارسم الـ use case', [7, 7, 5, 6, 6]], ['Sequence and communication', 'الـ sequence والـ communication', [7, 7, 4, 3, 6]], ['Types of inheritance', 'أنواع الـ inheritance', [7, 0, 6, 0, 0]], ['Event and its 3 steps', 'الـ event وخطواته', [0, 7, 0, 5, 0]], ['Overriding, with code', 'الـ overriding ومعاه كود', [0, 0, 6, 0, 0]], ['Write a class + its diagram', 'اكتب class وارسمه', [0, 0, 0, 0, 6]]];
  // question one of the five finals: how many of its 100 marks each lecture gave (counted from the papers by script)
  const SHORT = [2, 16, 17, 8, 7, 17, 18, 13, 2];
  // the hot list, counted by script: in how many of the 5 finals and of the 5 midterms the topic came
  const HOT = [
    ['Define a term, with Java code', 'عرّف مصطلح ومعاه كود', 5, 5], ['Composition or aggregation', 'الـ composition ولا aggregation', 4, 5], ['Encapsulation = protection', 'الـ encapsulation حماية', 3, 4], ['Write a class program', 'اكتب برنامج class', 1, 5],
    ['new + name + ( )', 'سطر إنشاء الـ object', 2, 4], ['Must you write a constructor?', 'لازم تكتب constructor؟', 2, 4], ['main: public and static', 'الـ main لازم public static', 3, 3], ['What a class can be', 'الـ class ينفع يبقى إيه', 5, 1],
    ['Find and correct errors', 'طلّع الأخطاء وصلّحها', 5, 0], ['Use case diagram', 'رسمة الـ use case', 5, 0], ['Sequence / communication', 'الـ sequence والـ communication', 5, 0], ['Draw a class diagram', 'ارسم class diagram', 5, 0], ['void + the class name', 'كلمة void مع اسم الـ class', 5, 0],
    ['Shared attributes and methods', 'الـ class فيه الاتنين', 0, 5], ['final: class, method, int x', 'كلمة final', 4, 1], ['Who can override whom', 'مين يعمل override لمين', 4, 1], ['extends = inheritance', 'كلمة extends', 1, 4], ['Constructor: over...?', 'الـ constructor ينفع فيه إيه؟', 2, 3], ['ALL methods of an interface', 'كل methods الـ interface', 4, 0], ['Parent constructor first', 'الـ constructor بتاع الأب الأول', 3, 0]
  ];
  function Paper() {
    const ar = useAr();
    const [k, setK] = H.K.useSlot('paper', 0);
    const old = k === 4, all = MX.reduce((s, r) => s + r[2][k], 0), P = all + 20, rows = MX.filter(r => r[2][k]);
    const C = ['var(--oopF-1)', 'var(--oopF-3)', 'var(--oopF-4)'], parts = [[ar ? 'اختيارات' : 'Choose', old ? 15 : 10, C[0]], [ar ? 'صح وغلط' : 'T / F', old ? 5 : 10, C[1]], [ar ? 'مقالي' : 'Written', all, C[2]]];
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '8px' }}>
      <div className="hf-oopF-tabs" dir="ltr" role="group" aria-label=${ar ? 'الامتحانات' : 'Papers'}>${YRS.map((x, j) => html`<button key=${j} style=${{ flex: '1 1 28%' }} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x}</button>`)}</div>
      <p className="hf-oopF-src">${T(tt(ar, 'Final ' + YRS[k] + ' · 2 hours · ' + P + ' marks', 'فاينل <bdi dir="ltr">' + YRS[k] + '</bdi>، ساعتين، و ' + P + ' درجة'))}</p>
      <div className="hf-oopF-bar" dir="ltr" key=${'b' + k}>${parts.map(x => html`<span key=${x[0]} className="hf-in" style=${{ width: (x[1] / P * 100) + '%', background: x[2] }}>${x[1]}</span>`)}</div>
      <div className="hf-oopF-legend">${parts.map(x => html`<span key=${x[0]}><i style=${{ background: x[2] }}></i>${x[0]} (${x[1]})</span>`)}</div>
      <div className="hf-oopF-qs" key=${'q' + k}>${rows.map(r => html`<div key=${r[0]} className="hf-in"><b className="q" dir="ltr">${r[2][k]}</b><p>${ar ? r[1] : r[0]}</p></div>`)}</div>
    </div>`;
  }
  function Matrix() {
    const ar = useAr(), Y = ['24', '23', '22b', '22a', '21'];
    return html`<div className="hf-oopF-mk hf-in"><span></span>${Y.map(y => html`<span key=${y} className="c h" dir="ltr">${y}</span>`)}
      ${MX.map((r, i) => [html`<span key=${'r' + i}>${ar ? r[1] : r[0]}</span>`].concat(r[2].map((d, j) => html`<span key=${i + '-' + j} className=${'c' + (d ? ' y' : '')} dir="ltr">${d || '·'}</span>`)))}
      <span className="z">${ar ? 'المجموع' : 'Total'}</span>${Y.map((y, j) => html`<span key=${'z' + y} className="c z" dir="ltr">${MX.reduce((s, r) => s + r[2][j], 0)}</span>`)}</div>`;
  }
  const PerLec = () => { const ar = useAr(); return html`<div className="hf-oopF-lv hf-in">${LEC.map((l, i) => html`<div key=${l.n}><${Num} n=${l.n} /><span className="nm">${ar ? l.ar : l.en}</span><span className="tr" dir="ltr"><i className=${'hf-oopF-g' + l.g} style=${{ width: (SHORT[i] / 18 * 100) + '%' }}></i></span><b dir="ltr">${SHORT[i]}</b></div>`)}</div>`; };

  /* ── find, justify and correct: two files, tap a line. The trap lines are legal Java ── */
  function Find({ id, d }) {
    const ar = useAr();
    const [f, setF] = H.K.useSlot(id, {});
    const [fix, setFix] = H.K.useSlot(id + ':f', false);
    const [cur, setCur] = H.K.useSlot(id + ':k', null);
    const [file, setFile] = H.K.useSlot(id + ':n', 0);
    const errs = Object.keys(d.bugs).filter(k => d.bugs[k].k === 'e'), found = errs.filter(k => f[k]).length, b = cur != null ? d.bugs[cur] : null;
    const KD = { e: ['Error', 'غلط'], n: ['The correction goes here', 'التصحيح مكانه هنا'], t: ['Not an error', 'مش غلط'] };
    const line = s => '<span class="ltr"><code>' + esc(s.trim()) + '</code></span>';
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-oopF-tabs" role="group">${[['First file', 'الملف الأول'], ['Second file', 'الملف التاني']].map((x, j) => html`<button key=${j} aria-pressed=${String(j === file)} onClick=${() => { setFile(j); setCur(null); }}>${x[ar ? 1 : 0]}</button>`)}</div>
      <div className="hf-oopF-ln" key=${file}>${d.files[file].map((l, i) => { const k = file + '.' + i, g = d.bugs[k]; return html`<button key=${i} className=${fix && g && g.f ? 'fix' : f[k] ? (g ? (g.k === 't' ? 'tr' : 'bad') : 'fine') : ''} aria-pressed=${String(cur === k)} onClick=${() => { setF(Object.assign({}, f, { [k]: true })); setCur(k); }}>${fix && g && g.f ? g.f : l}</button>`; })}</div>
      ${fix && cur == null && d.out ? html`<${Scr} out=${d.out} />` : html`<p className="hf-oopF-fb">${T(cur == null ? tt(ar, 'Tap every line you think is wrong, in both files.', 'دوس على كل سطر شايفه غلط، في الملفين.') : b ? '<b>' + KD[b.k][ar ? 1 : 0] + ':</b> ' + M(b[ar ? 'ar' : 'en']) + (b.f && b.k !== 't' ? line(b.f) : '') : tt(ar, 'Nothing wrong here.', 'السطر ده سليم.'))}</p>`}
      <div className="hf-row">
        <button className="hf-btn solid" onClick=${() => { const n = {}; if (!fix) errs.forEach(k => { n[k] = true; }); setF(fix ? {} : Object.assign({}, f, n)); setFix(!fix); setCur(null); }}>${fix ? (ar ? 'رجّع الأصل' : 'Back to the paper') : (ar ? 'الكود المتصلح' : 'Corrected code')}</button>
        <${Score} a=${found} b=${errs.length} /></div></div>`;
  }

  /* ── class diagrams: the reader gives the signs. The triangle is at the child, as the lecture draws it ── */
  const SG = ['+', '-', '#', 'none'];
  // cls: [name, attributes [[sign, text]], methods [[sign, text]]]
  const D = {
    f24: { inh: 1, cls: [['+ Human', [['+', 'name : String'], ['+', 'age : double']], [['none', 'void Human( )']]], ['Student', [['+', 'Level : String']], [['none', 'Student( )'], ['+', 'static void main(String [ ])']]]] },
    f23: { inh: 1, cls: [['Human', [['none', 'name : String'], ['+', 'age : double']], [['+', 'Human( )']]], ['+ Student', [['+', 'Level : String']], [['none', 'void Student( )'], ['+', 'static void main(String [ ])']]]] },
    f22b: { inh: 1, cls: [['+ Person', [['+', 'name : String'], ['+', 'age : double']], [['+', 'Person( )']]], ['Customer', [['+', 'salary : double']], [['none', 'void Customer( )'], ['+', 'static void main(String [ ])']]]] },
    f22a: { inh: 0, cls: [['+ Person', [['+', 'name : String'], ['+', 'age : double']], [['none', 'Person( )'], ['#', 'void printData( )']]], ['Customer', [['+', 'salary : double']], [['+', 'static void main(String [ ])']]]] },
    shapes: { inh: 1, cls: [['Shapes', [['none', 'width : float'], ['none', 'height : float'], ['none', 'radius : float'], ['none', 'area : double'], ['none', 'name : String']], [['#', 'double getRectArea( )']]], ['Shape3D', [['-', 'volume : double']], []]] },
    mock: { inh: 1, cls: [['Animal', [['+', 'name : String'], ['#', 'legs : int']], [['none', 'Animal( )'], ['+', 'void print( )']]], ['Bird', [['none', 'count : int']], [['none', 'void Bird( )'], ['+', 'void print( )'], ['+', 'static void main(String [ ])']]]] }
  };
  function Signs({ id, d }) {
    const ar = useAr();
    const [v, setV] = H.K.useSlot(id, {});
    const [ck, setCk] = H.K.useSlot(id + ':c', false);
    const all = []; d.cls.forEach((c, i) => [1, 2].forEach(p => c[p].forEach((m, j) => all.push([i + '.' + p + '.' + j, m[0]]))));
    const mem = (m, k) => { const p = v[k]; return html`<div key=${k} className="mb"><button aria-label=${(ar ? 'علامة ' : 'Sign of ') + m[1]} className=${ck && p != null ? (SG[p] === m[0] ? 'ok' : 'no') : ''} onClick=${() => { setCk(false); setV(Object.assign({}, v, { [k]: p == null ? 0 : (p + 1) % 4 })); }}>${p == null ? '?' : SG[p]}</button><span>${m[1]}</span></div>`; };
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-oopF-uml">${d.cls.map((c, i) => html`<${React.Fragment} key=${i}>${i ? (d.inh ? html`<svg viewBox="0 0 24 26" aria-hidden="true"><path d="M12 0V10" stroke="currentColor" strokeWidth="1.8" /><path d="M12 10L4 25H20Z" fill="var(--paper)" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg>` : html`<span className="gp"></span>`) : null}
        <div className="cl"><div className="nm">${c[0]}</div>${[1, 2].map(p => html`<div key=${p} className="pt">${c[p].map((m, j) => mem(m, i + '.' + p + '.' + j))}</div>`)}</div></${React.Fragment}>`)}</div>
      <div className="hf-row"><button className="hf-btn solid" disabled=${!Object.keys(v).length} onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button>
        <button className="hf-btn" onClick=${() => { const o = {}; all.forEach(x => { o[x[0]] = SG.indexOf(x[1]); }); setV(o); setCk(true); }}>${ar ? 'اعرض الإجابة' : 'Show the answer'}</button>
        ${ck ? html`<${Score} a=${all.filter(x => SG[v[x[0]]] === x[1]).length} b=${all.length} />` : null}</div></div>`;
  }

  /* ── sequence and communication diagrams. o: objects (| = new line), m: [from, to, name], p: places of the boxes, at: places of the labels ── */
  const SQ = {
    f24: { o: ['::Library|Counter', '::Controller', '::Book|Register', '::Book DB'], m: [[0, 1, 'member( )'], [1, 2, 'register( )'], [2, 3, 'findBook( )'], [3, 2, 'reserve( )'], [3, 1, 'produce( )'], [1, 3, 'update( )'], [1, 0, 'display( )']], H: 186, p: [[46, 22], [282, 22], [46, 162], [282, 162]], at: [[164, 16, 'middle'], [176, 66, 'end'], [164, 156, 'middle'], [164, 178, 'middle'], [274, 106, 'end'], [274, 124, 'end'], [164, 38, 'middle']] },
    f23: { o: ['::Manager', '::Employee', '::Order'], m: [[0, 1, 'getStatus( )'], [1, 0, 'status( )'], [1, 2, 'create( )'], [2, 1, 'orderId( )'], [0, 1, 'closeShop( )'], [1, 2, 'close( )']], H: 158, p: [[46, 22], [282, 22], [282, 136]], at: [[164, 16, 'middle'], [164, 38, 'middle'], [274, 72, 'end'], [274, 89, 'end'], [164, 55, 'middle'], [274, 106, 'end']] },
    f22b: { o: ['::customer', '::login|screen', '::security|management', '::users'], m: [[0, 1, 'Login( )'], [1, 2, 'Verify( )'], [2, 3, 'validate( )'], [3, 2, 'validated( )'], [2, 1, 'validated( )'], [1, 0, 'Results( )']], H: 160, p: [[46, 22], [282, 22], [282, 136], [46, 136]], at: [[164, 16, 'middle'], [274, 72, 'end'], [164, 130, 'middle'], [164, 152, 'middle'], [274, 90, 'end'], [164, 38, 'middle']] },
    f22a: { o: ['::Event|Request|Window', '::Event|Request', '::Calendar', '::Email|Alert'], m: [[0, 1, 'renderForm( )'], [1, 2, 'checkDate( )'], [2, 1, 'available( )'], [1, 2, 'addEvent( )'], [2, 3, 'sendMail( )']], H: 168, p: [[46, 28], [282, 28], [282, 144], [46, 144]], at: [[164, 22, 'middle'], [274, 72, 'end'], [274, 90, 'end'], [274, 108, 'end'], [164, 138, 'middle']] },
    f21: { o: ['::Customer', '::Waiter', '::Chef'], m: [[0, 1, 'order( )'], [1, 2, 'order( )'], [1, 0, 'serveDrinks( )'], [2, 1, 'pickUp( )'], [1, 0, 'serveFood( )'], [0, 1, 'pay( )']], H: 158, p: [[46, 22], [282, 22], [282, 136]], at: [[164, 16, 'middle'], [274, 92, 'end'], [164, 38, 'middle'], [274, 109, 'end'], [164, 55, 'middle'], [164, 72, 'middle']] },
    mock: { o: ['::Patient', '::Clinic', '::Doctor', '::Pharmacy'], m: [[0, 1, 'book( )'], [1, 2, 'checkTime( )'], [2, 1, 'free( )'], [1, 0, 'confirm( )'], [2, 3, 'prescribe( )'], [3, 0, 'give( )']], H: 160, p: [[46, 22], [282, 22], [282, 136], [46, 136]], at: [[164, 16, 'middle'], [274, 72, 'end'], [274, 90, 'end'], [164, 38, 'middle'], [164, 130, 'middle'], [56, 81, 'start']] }
  };
  const Lines = ({ x, y, s, c }) => s.split('|').map((w, i, a) => html`<text key=${i} x=${x} y=${y + 4.5 + (i - (a.length - 1) / 2) * 14} textAnchor="middle" className=${c || 'b'}>${w}</text>`);
  const HeadA = ({ x, y, l, on }) => html`<polygon points=${l ? `${x},${y} ${x + 9},${y - 4.5} ${x + 9},${y + 4.5}` : `${x},${y} ${x - 9},${y - 4.5} ${x - 9},${y + 4.5}`} className=${'ah' + (on ? ' on' : '')} />`;
  // upto: how many messages are already numbered (-1 = all plain)
  function Seq({ d, upto = -1, cut }) {
    const n = d.o.length, w = 328 / n, X = i => w * (i + .5), hh = 14 * Math.max(...d.o.map(s => s.split('|').length)) + 8, R = 21, Y = i => hh + 20 + i * R, m = cut == null ? d.m : d.m.slice(0, cut), end = Y(d.m.length - 1) + 14;
    const use = d.o.map((_, i) => { const k = m.map((x, j) => x[0] === i || x[1] === i ? j : -1).filter(j => j >= 0); return k.length ? [Y(k[0]) - 5, Y(k[k.length - 1]) + 5] : null; });
    return html`<svg className="hf-oopF-svg" viewBox=${`0 0 328 ${end + 8}`} role="img" aria-label=${'Sequence diagram: ' + m.map(x => x[2]).join(', ')}>
      ${d.o.map((o, i) => html`<g key=${i}><line x1=${X(i)} x2=${X(i)} y1=${hh} y2=${end} className="life" />${use[i] ? html`<rect x=${X(i) - 3} y=${use[i][0]} width="6" height=${use[i][1] - use[i][0]} className="act" />` : null}<path d=${`M${X(i) - 5} ${end - 3}l10 10m0 -10l-10 10`} className="xx" /><rect x=${X(i) - w / 2 + 2} y="1" width=${w - 4} height=${hh - 1} className="bx" /><${Lines} x=${X(i)} y=${hh / 2} s=${o} /></g>`)}
      ${m.map((x, i) => { const l = x[1] < x[0], a = X(x[0]) + (l ? -3 : 3), b = X(x[1]) + (l ? 3 : -3), on = i === upto - 1; return html`<g key=${i}><line x1=${a} x2=${b} y1=${Y(i)} y2=${Y(i)} className=${'ar' + (on ? ' on' : '')} /><${HeadA} x=${b} y=${Y(i)} l=${l} on=${on} /><text x=${(a + b) / 2} y=${Y(i) - 4} textAnchor="middle" className=${'lb' + (on ? ' on' : '')}>${(i < upto ? (i + 1) + ': ' : '') + x[2]}</text></g>`; })}</svg>`;
  }
  const way = (a, b) => { const g = Math.atan2(a[1] - b[1], b[0] - a[0]) * 180 / Math.PI, k = Math.round(g / 45); return { 0: '→', 1: '↗', 2: '↑', 3: '↖', 4: '←', '-4': '←', '-3': '↙', '-2': '↓', '-1': '↘' }[k]; };
  function Comm({ d, upto }) {
    const pairs = []; d.m.forEach((x, i) => { const k = [x[0], x[1]].sort().join('-'); if (i < upto && !pairs.includes(k)) pairs.push(k); });
    return html`<svg className="hf-oopF-svg" viewBox=${'0 0 328 ' + d.H} role="img" aria-label="Communication diagram">
      ${pairs.map(k => { const [a, b] = k.split('-').map(i => d.p[i]); return html`<line key=${k} x1=${a[0]} y1=${a[1]} x2=${b[0]} y2=${b[1]} className="lk" />`; })}
      ${d.o.map((o, i) => { const h = 14 * o.split('|').length + 8; return html`<g key=${i}><rect x=${d.p[i][0] - 45} y=${d.p[i][1] - h / 2} width="90" height=${h} className="bx" /><${Lines} x=${d.p[i][0]} y=${d.p[i][1]} s=${o} /></g>`; })}
      ${d.m.slice(0, upto).map((x, i) => html`<text key=${i} x=${d.at[i][0]} y=${d.at[i][1]} textAnchor=${d.at[i][2]} className=${'lb' + (i === upto - 1 ? ' on' : '')}>${(i + 1) + ': ' + x[2] + ' ' + way(d.p[x[0]], d.p[x[1]])}</text>`)}</svg>`;
  }
  const Step = ({ i, setI, n }) => { const ar = useAr(); return html`<div className="hf-row"><button className="hf-btn" aria-label="Previous step" disabled=${i === 0} onClick=${() => setI(i - 1)}>${ar ? 'ارجع' : 'Back'}</button><button className="hf-btn solid" aria-label="Next step" disabled=${i === n} onClick=${() => setI(i + 1)}>${ar ? 'الخطوة الجاية' : 'Next step'}</button><button className="hf-btn" disabled=${i === n} onClick=${() => setI(n)}>${ar ? 'الكل' : 'All'}</button><${Score} a=${i} b=${n} /></div>`; };
  // one message at a time: number it above, then write it on its link below
  function S2C({ id, d }) {
    const [i, setI] = H.K.useSlot(id, 0);
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '6px' }}><${Seq} d=${d} upto=${i} /><${Comm} d=${d} upto=${i} /><${Step} i=${i} setI=${setI} n=${d.m.length} /></div>`;
  }
  function C2S({ id, d }) {
    const [i, setI] = H.K.useSlot(id, 0);
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '6px' }}><${Comm} d=${d} upto=${d.m.length} /><${Seq} d=${d} cut=${i} upto=${-1} /><${Step} i=${i} setI=${setI} n=${d.m.length} /></div>`;
  }
  const nm = s => s.replace(/\|/g, ' ').replace('::', '');
  // give every message its number
  function Number_({ id, d, order }) {
    const ar = useAr(), n = d.m.length;
    const [v, setV] = H.K.useSlot(id, {});
    const [ck, setCk] = H.K.useSlot(id + ':c', false);
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}><${Seq} d=${d} />
      <div className="hf-oopF-num">${order.map(i => html`<div key=${i}><span>${d.m[i][2]}, ${nm(d.o[d.m[i][0]])} → ${nm(d.o[d.m[i][1]])}</span><button aria-label=${(ar ? 'رقم الرسالة ' : 'Number of ') + d.m[i][2]} className=${ck && v[i] ? (v[i] === i + 1 ? 'ok' : 'no') : ''} onClick=${() => { setCk(false); setV(Object.assign({}, v, { [i]: (v[i] || 0) % n + 1 })); }}>${v[i] || '?'}</button></div>`)}</div>
      <div className="hf-row"><button className="hf-btn solid" disabled=${!Object.keys(v).length} onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { const o = {}; order.forEach(i => { o[i] = i + 1; }); setV(o); setCk(true); }}>${ar ? 'اعرض الإجابة' : 'Show the answer'}</button>${ck ? html`<${Score} a=${order.filter(i => v[i] === i + 1).length} b=${n} />` : null}</div></div>`;
  }
  function Shut({ id, label, children }) {
    const [o, setO] = H.K.useSlot(id, false);
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>${o ? children : null}<div className="hf-row"><button className=${'hf-btn' + (o ? '' : ' solid')} onClick=${() => setO(!o)}>${label[o ? 1 : 0]}</button></div></div>`;
  }

  /* ── use case diagrams: box, actors, cases, lines. who: L, R, T (third actor), more than one letter = shared ── */
  const UC = {
    shop: { sys: 'Online Shopping System', A: { L: 'Customer', R: 'Salesperson' }, c: [['Create account', 'L'], ['View items', 'L'], ['Add / remove items', 'L'], ['Choose payment method', 'L'], ['View cart', 'LR'], ['View order status', 'LR'], ['Receive orders', 'R'], ['Verify payment', 'R'], ['Send order to warehouse', 'R']] },
    lib: { sys: 'Library System', A: { L: 'Client', R: 'Librarian' }, c: [['Fill data form', 'L'], ['Borrow books', 'L'], ['Use internet service', 'L'], ['Photocopy books', 'LR'], ['Arrange books by field', 'R'], ['Follow borrowed books', 'R'], ['Report damaged books', 'R']] },
    att: { sys: 'Student Attendance System', A: { L: 'Student', R: 'Staff' }, c: [['Login', 'L'], ['Apply sick leave', 'L'], ['Apply a complaint', 'L'], ['View attendance', 'LR'], ['Add student', 'R'], ['Add attendance', 'R'], ['Modify attendance', 'R']] },
    mock: { sys: 'Clinic System', A: { L: 'Patient', R: 'Doctor', T: 'Bank' }, c: [['Book appointment', 'L'], ['Cancel appointment', 'L'], ['View prescription', 'LR'], ['Write prescription', 'R'], ['View appointments', 'R'], ['Pay the fee', 'LT']] }
  };
  function UCase({ d, step }) {
    const n = d.c.length, R = 30, top = 28, HH = top + n * R + 4, Y = i => top + i * R + 14, P = { L: [26, HH / 2 - 10], R: [302, d.A.T ? HH * .42 : HH / 2 - 10], T: [302, HH - 46] };
    const man = ([x, y], s, e) => html`<g key=${s}><circle cx=${x} cy=${y - 14} r="6.5" className="st" /><path d=${`M${x} ${y - 7}V${y + 8}M${x - 10} ${y - 1}H${x + 10}M${x} ${y + 8}l-8 11M${x} ${y + 8}l8 11`} className="st" /><text x=${e === 'L' ? 0 : 328} y=${y + 34} textAnchor=${e === 'L' ? 'start' : 'end'} className="b lb">${s}</text></g>`;
    return html`<svg className="hf-oopF-svg" viewBox=${'0 0 328 ' + (HH + 2)} role="img" aria-label=${'Use case diagram: ' + d.sys}>
      <rect x="62" y="1" width="190" height=${HH} className="bx" /><text x="157" y="18" textAnchor="middle" className="b">${d.sys}</text>
      ${step > 2 ? d.c.map((c, i) => [...c[1]].map(a => html`<line key=${i + a} x1=${P[a][0] + (a === 'L' ? 12 : -12)} y1=${P[a][1]} x2=${a === 'L' ? 71 : 243} y2=${Y(i)} className="lk" />`)) : null}
      ${step > 1 ? d.c.map((c, i) => html`<g key=${i}><ellipse cx="157" cy=${Y(i)} rx="87" ry="13" className=${'ov' + (c[1].length > 1 && step > 2 ? ' sh' : '')} /><text x="157" y=${Y(i) + 4.5} textAnchor="middle">${c[0]}</text></g>`) : null}
      ${step > 0 ? Object.keys(d.A).map(a => man(P[a], d.A[a], a === 'L' ? 'L' : 'R')) : null}</svg>`;
  }
  function UStep({ id, d }) {
    const ar = useAr(), [i, setI] = H.K.useSlot(id, 0);
    const L = d.c.reduce((s, c) => s + c[1].length, 0), sh = d.c.filter(c => c[1].length > 1).length, ac = Object.keys(d.A).length;
    const cap = [['The box with the name of the system.', 'المربع وعليه اسم الـ system.'], [ac + ' actors, outside the box.', 'عدد الـ actors هو ' + ac + '، وكلهم بره المربع.'], [d.c.length + ' cases, each one drawn once.', 'عدد الـ cases هو ' + d.c.length + '، وكل واحدة مرة واحدة.'], [L + ' lines. Shared cases: ' + sh + '.', 'عدد الخطوط ' + L + '، والحالات المشتركة ' + sh + '.']][i];
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '6px' }}><${UCase} d=${d} step=${i} /><p className="hf-hand">${cap[ar ? 1 : 0]}</p><${Step} i=${i} setI=${setI} n=${3} /></div>`;
  }

  /* ── the doctors' short questions, several on a page: one place for the reason ── */
  const TT = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;
  function TrueFalse({ id, qs }) {
    const ar = useAr(), [pick, setPick] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null), L = last == null ? null : qs[last], p = pick[last];
    return html`<div><div className="hf-oopF-tt hf-in">${qs.map(([q], j) => html`<div key=${j} className="r"><p><small>${srcOf(q.src)}</small>${TT(q.q)}</p><span className="b">${['T', 'F'].map((x, k) => html`<button key=${x} aria-label=${k ? 'False' : 'True'} aria-pressed=${String(pick[j] === k)} className=${pick[j] == null ? '' : k === q.a ? 'ok' : k === pick[j] ? 'no' : ''} onClick=${() => { if (pick[j] == null) setPick(Object.assign({}, pick, { [j]: k })); setLast(j); }}>${x}</button>`)}</span></div>`)}</div>
      <p className="hf-oopF-why" dir=${ar ? 'rtl' : 'ltr'}>${!L ? (ar ? 'اختار T أو F، والسبب هيظهر هنا.' : 'Tap T or F. The reason appears here.') : TT(ar && L[1] && L[1][p] ? L[1][p] : L[0].o[p][1])}</p></div>`;
  }
  function Quick({ id, qs }) {
    const ar = useAr(), [pick, setPick] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null), L = last == null ? null : qs[last], p = pick[last];
    return html`<div><div className="hf-oopF-qk hf-in">${qs.map(([q], j) => html`<div key=${j}><p>${q.src ? html`<small>${srcOf(q.src)}</small>` : null}${TT(q.q)}</p><div>${q.o.map((o, k) => html`<button key=${k} aria-pressed=${String(pick[j] === k)} className=${pick[j] == null ? '' : k === q.a ? 'ok' : k === pick[j] ? 'no' : ''} onClick=${() => { if (pick[j] == null) setPick(Object.assign({}, pick, { [j]: k })); setLast(j); }}>${TT('ABCD'[k] + '. ' + o[0])}</button>`)}</div></div>`)}</div>
      <p className="hf-oopF-why" dir=${ar ? 'rtl' : 'ltr'}>${!L ? (ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Tap an answer. The reason appears here.') : TT(ar && L[1] && L[1][p] ? L[1][p] : L[0].o[p][1])}</p></div>`;
  }
  // "Exam 2024/25, Midterm 2022/23 Form A · Revision sheet" takes one short line
  const srcOf = s => s.replace(/Exam /g, 'Final ').replace(/ Second Term/g, ' (2nd)').replace(/ First Term/g, ' (1st)').replace(/ Form ([ABC])/g, ' $1').replace(/20(\d\d)\/(\d\d)/g, '$1/$2');
  const YN = () => { const R = [['', 'same class', 'same package', 'child, other package', 'anyone'], ['public', 'Y', 'Y', 'Y', 'Y'], ['protected', 'Y', 'Y', 'Y', 'N'], ['default', 'Y', 'Y', 'N', 'N'], ['private', 'Y', 'N', 'N', 'N']]; return html`<div className="hf-oopF-yn hf-in">${R.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${!i ? 'h' : c === 'Y' ? 'y' : c === 'N' ? 'x' : ''}>${c}</span>`))}</div>`; };
  /* ── every program of this book. All were compiled with javac and run; the outputs are the printed ones ── */
  // programs with gaps: ⟦a¦*b¦c⟧ is a gap, the star marks the right piece
  const G = {
    student: { lines: ['class Student {', '  String name, department;', '  double GPA, age;', '  ⟦void Student¦*Student⟧( )', '  { department = "CS"; }', '  Student(⟦string s¦*String s⟧)', '  { ⟦s = name¦*name = s⟧; }', '  double get_GPA(⟦int h, int n¦*double h, double n⟧)', '  { ⟦print¦*return⟧ h / n; }', '  public static void main(String args[])', '  { Student s1 = new ⟦Student¦*Student( )⟧;', '    Student s2 = new Student("Ahmed");', '    System.out.println(s1.department);', '    System.out.println(s2.name);', '    System.out.println(', '      s1.get_GPA(18, 5)); } }'], out: ['CS', 'Ahmed', '3.6'] },
    emp: { lines: ['class Employee {', '  String name, department;', '  double salary, overtime;', '  double calc_over(double h, double r)', '  { return h * r; }', '}', 'class Manager ⟦implements¦*extends⟧ Employee {', '  ⟦Employee¦*Manager⟧(String d)', '  { ⟦d = department¦*department = d⟧; }', '  public static void main(String args[])', '  { Manager m = new Manager(⟦d¦*"Sales"⟧);', '    System.out.println(m.department);', '    System.out.println(', '      ⟦Employee¦*m⟧.calc_over(10, 50)); } }'], out: ['Sales', '500.0'] },
    shapes: { lines: ['class Shapes {', '  float width, height, radius;', '  double area;', '  ⟦string¦*String⟧ name;', '  ⟦private¦*protected⟧ double getRectArea(', '      float w, float h)', '  { return ⟦w + h¦*w * h⟧; }', '}', 'class ⟦3DShape¦*Shape3D⟧ extends Shapes {', '  ⟦public¦*private⟧ double volume;', '}'], out: ['20.0'], test: ['class T { public static void main(String[] a) { System.out.println(new Shapes().getRectArea(4, 5)); } }'] },
    iface: { lines: ['interface Payable {', '  double pay( );', '}', 'class Worker ⟦extends¦*implements⟧ Payable {', '  private double hours, rate;', '  Worker(double h, double r)', '  { hours = h; rate = r; }', '  ⟦double¦*public double⟧ pay( )', '  { return hours * rate; }', '}', 'class Test {', '  public static void main(String args[])', '  { Payable p = new ⟦Payable( )¦*Worker(8, 50)⟧;', '    System.out.println(p.pay( )); } }'], out: ['400.0'] },
    agg: { lines: ['import java.util.*;', 'class Player { String name; }', 'class Team {', '  private List<Player> players;', '  Team( )', '  { players=new ArrayList<Player>( ); }', '  void add(⟦String p¦*Player p⟧)', '  { players.⟦new¦*add⟧(p); }', '  public static void main(String args[])', '  { Player p1 = new Player( );', '    p1.name = "MSalah";', '    Team t1 = new Team( );', '    t1.add(⟦Player¦*p1⟧);', '    ⟦p1.name = null¦*t1 = null⟧;', '    System.out.println(p1.name); } }'], out: ['MSalah'] },
    poly: { lines: ['class Shapes {', '  double getArea(double r)', '  { return 3.14 * r * r; }', '  double ⟦getRect¦*getArea⟧(', '      ⟦double r¦*double w, double h⟧)', '  { return w * h; }', '  public static void main(String args[])', '  { Shapes circle = new Shapes( );', '    Shapes rect = new Shapes( );', '    System.out.println(', '      circle.getArea(10));', '    System.out.println(', '      rect.⟦getArea(4)¦*getArea(4, 5)⟧); } }'], out: ['314.0', '20.0'] },
    encap: { lines: ['class Vehicle {', '  ⟦public¦*private⟧ int serial;', '  ⟦private¦*public⟧ void setSerial(int s)', '  { ⟦s = serial¦*serial = s⟧; }', '  public int getSerial( )', '  { return serial; }', '}', 'class Test {', '  public static void main(String args[])', '  { Vehicle v = new Vehicle( );', '    ⟦v.serial = 3273¦*v.setSerial(3273)⟧;', '    System.out.println(', '      v.getSerial( )); } }'], out: ['3273'] },
    over: { lines: ['class Animal {', '  void move( )', '  { System.out.println("I can move"); }', '}', 'class Bird ⟦implements¦*extends⟧ Animal {', '  ⟦private void¦*void⟧ ⟦move(int n)¦*move( )⟧', '  { System.out.println(', '      "I can move and fly"); }', '  public static void main(String args[])', '  { Animal a1 = new Animal( );', '    a1.move( );', '    Bird b1 = new Bird( );', '    b1.move( ); } }'], out: ['I can move', 'I can move and fly'] },
    event: { pre: ['import java.awt.*;', 'import java.awt.event.*;'], gui: true, lines: ['class Test extends Frame', '    ⟦extends¦*implements⟧ ActionListener {', '  Button b1 = new Button("Print");', '  Test( )', '  { setLayout(null);', '    setBounds(0, 0, 500, 400);', '    b1.setBounds(100, 100, 50, 40);', '    add(b1);', '    b1.⟦addListener¦*addActionListener⟧(⟦b1¦*this⟧);', '    ⟦show(true)¦*setVisible(true)⟧; }', '  public void ⟦Action¦*actionPerformed⟧(', '      ActionEvent e)', '  { System.out.println("Welcome"); }', '  public static void main(String args[])', '  { new Test( ); } }'], out: ['Welcome'] },
    multi: { lines: ['interface Printable { void print( ); }', 'interface Showable { void show( ); }', 'class Parent {', '  void hello( )', '  { System.out.println("Parent"); }', '}', 'class Child extends ⟦Parent, Frame¦*Parent⟧', '    ⟦extends¦*implements⟧ Printable, Showable {', '  ⟦void¦*public void⟧ print( )', '  { System.out.println("print"); }', '  public void show( )', '  { System.out.println("show"); }', '  public static void main(String args[])', '  { Child c = new Child( );', '    c.hello( ); c.print( );', '    c.show( ); } }'], out: ['Parent', 'print', 'show'] }
  };

  // the error codes. bugs['file.line'] = { k: 'e' an error, 'n' where its correction goes, 't' a trap: not an error; f: corrected line; en, ar: the reason }
  const MAIN = '  public static void main(String args[])';
  const B = {
    f24: { files: [['package Pack1;', 'public class Human', '{', '  String name;', '  public double age;', '  void Human( )', '  {', '    name = "Tom";', '    age = 20;', '  }', '}'],
      ['package Pack2;', 'import pack1.*;', 'static class Student extends Human', '{ public String Level;', '  Student( )', '  { name = "Emily"; Level="one"; }', MAIN, '  { Student s1 = new Student( );', '    System.out.println("Level = "', '      + s1.Level);', '    System.out.println("Level = "', '      + s1.age);', '  }', '}']],
      bugs: { '1.2': { k: 'e', f: 'class Student extends Human', en: 'a class cannot be static. It can be public, default, final or abstract.', ar: 'الـ class ماينفعش يبقى static. ينفع public أو default أو final أو abstract.' },
        '1.5': { k: 'e', en: '`name` has default access, so it is seen only inside Pack1. Correct it in the first file: `public String name;`', ar: 'الـ `name` نوعه default، يعني جوه Pack1 بس. صلّحه في الملف الأول: `public String name;`' },
        '0.3': { k: 'n', f: '  public String name;', en: 'default is closed for Pack2, even for a child. `protected` works too.', ar: 'الـ default مقفول على Pack2 حتى لو الابن. وينفع كمان `protected`.' },
        '1.1': { k: 'e', f: 'import Pack1.*;', en: 'Java is case sensitive: the package is `Pack1`. It may be a printing slip, but write it.', ar: 'الـ Java case sensitive، والـ package اسمها `Pack1`. ممكن تكون غلطة طباعة، بس اكتبها.' },
        '0.5': { k: 't', en: 'legal Java. With void it is a regular method, nobody calls it, and `age` stays 0.0.', ar: 'سطر سليم. مع void بقت method عادية ومحدش بيناديها، فالـ `age` فاضلة 0.0.' } }, out: ['Level = one', 'Level = 0.0'] },
    f23: { files: [['package Pack;', 'class Human', '{', '  String name;', '  private double age;', '  private Human( )', '  {', '    name = "Tom";', '    age = 20;', '  }', '}'],
      ['package Pack;', 'public class Student extends Human', '{ public String Level;', '  void Student( )', '  { name = "Emily"; Level="one"; }', MAIN, '  { Student s1 = new Student( );', '    System.out.println("Name = "', '      + s1.name);', '    System.out.println("Level = "', '      + s1.Level);', '    System.out.println("age = "', '      + s1.age); } }']],
      bugs: { '0.5': { k: 'e', f: '  public Human( )', en: 'a constructor cannot be private: the child must call the constructor of its parent.', ar: 'الـ constructor ماينفعش يبقى private، لأن الابن لازم ينادي constructor الأب.' },
        '1.12': { k: 'e', en: '`age` is private in Human, so Student cannot use it. Correct it in the first file: `public double age;`', ar: 'الـ `age` نوعها private جوه Human، فالـ Student مش شايفها. صلّحها في الملف الأول: `public double age;`' },
        '0.4': { k: 'n', f: '  public double age;', en: 'private is seen only inside its own class.', ar: 'الـ private بيتشاف جوه الـ class بتاعه بس.' },
        '1.3': { k: 't', en: 'legal: a regular method because of void. Nobody calls it, so Emily and one are never stored.', ar: 'سليم: method عادية بسبب void. محدش بيناديها، فالـ Emily والـ one عمرهم ما اتخزنوا.' },
        '0.3': { k: 't', en: 'default is fine here: both classes are in the same package `Pack`.', ar: 'الـ default هنا تمام: الاتنين في نفس الـ package وهي `Pack`.' } }, out: ['Name = Tom', 'Level = null', 'age = 20.0'] },
    f22b: { files: [['package Pack;', 'public class Person', '{', '  String name;', '  public double age;', '  Person( )', '  {', '    name = "Rose";', '    age = 25;', '  }', '}'],
      ['package Pack1;', 'import Pack.*;', 'protected class Customer extends Person', '{ public double salary;', '  void Customer( )', '  { Salary = 1000; name = "Sam"; }', MAIN, '  { Customer c1=new Customer( );', '    System.out.println("salary = "', '      + c1.salary);', '    System.out.println("Name = "', '      + c1.name); } }']],
      bugs: { '1.2': { k: 'e', f: 'class Customer extends Person', en: 'a class cannot be protected. Write `class` or `public class`.', ar: 'الـ class ماينفعش يبقى protected. اكتب `class` أو `public class`.' },
        '0.3': { k: 'e', f: '  public String name;', en: '`name` is default and Customer is in another package, so it is not visible there.', ar: 'الـ `name` نوعه default والـ Customer في package تانية، فمش شايفه.' },
        '0.5': { k: 'e', f: '  public Person( )', en: 'creating a Customer calls `Person( )`, and default access is closed for Pack1.', ar: 'إنشاء Customer بينادي `Person( )‎`، والـ default مقفول على Pack1.' },
        '1.5': { k: 'e', f: '  { salary = 1000; name = "Sam"; }', en: 'Java is case sensitive: the attribute is `salary`, not `Salary`.', ar: 'الـ Java case sensitive: الـ attribute اسمه `salary` مش `Salary`.' },
        '1.4': { k: 't', en: 'legal: void makes it a regular method, and nobody calls it.', ar: 'سليم: كلمة void خلّته method عادية، ومحدش بيناديها.' } }, out: ['salary = 0.0', 'Name = Rose'] },
    f22a: { files: [['package Pack;', 'public class Person', '{', '  private String name;', '  public double age;', '  Person( )', '  { name = "Rose"; age = 25; }', '  protected void printData( )', '  { System.out.println("Name: " + name', '      + "Age: " + age);', '  }', '}'],
      ['package Pack;', 'protected class Customer', '{ public static double salary;', MAIN, '  { Person p1 = new Person( );', '    p1.name="Jane";', '    System.out.println("age = "', '      + p1.age);', '    Customer c1=new Customer( );', '    c1.salary = 1000;', '    Customer c2=new Customer( );', '    c2.salary = 2000;', '    System.out.println("salary = "', '      + c1.salary);', '    System.out.println("salary = "', '      + c2.salary); } }']],
      bugs: { '1.1': { k: 'e', f: 'class Customer', en: 'classes cannot be protected.', ar: 'الـ class ماينفعش يبقى protected.' },
        '1.5': { k: 'e', en: '`name` is private in Person, so another class cannot use it. Correct it in the first file: `public String name;`', ar: 'الـ `name` نوعه private جوه Person، ومفيش class تاني يقدر يستخدمه. صلّحه في الملف الأول: `public String name;`' },
        '0.3': { k: 'n', f: '  public String name;', en: 'private is seen only inside Person.', ar: 'الـ private بيتشاف جوه Person بس.' },
        '0.5': { k: 't', en: 'default is enough: both classes are in `Pack`.', ar: 'الـ default كفاية: الاتنين في `Pack`.' },
        '1.2': { k: 't', en: 'legal: an attribute can be static. It changes the output: one value for all objects.', ar: 'سليم: الـ attribute ينفع static. وده بيغيّر الناتج: قيمة واحدة لكل الـ objects.' } }, out: ['age = 25.0', 'salary = 2000.0', 'salary = 2000.0'] },
    f21: { files: [['package Pack;', 'final class Employee', '{', '  String name;', '  public double age;', '  protected void print_name( )', '  {', '    System.out.println(name);', '  }', '}'],
      ['package Pack;', 'class Manager extends Employee', '{', '  public double salary;', '  @override', '  private void print_name( )', '  {', '    System.out.println(name);', '  }', '}']],
      bugs: { '0.1': { k: 'e', f: 'class Employee', en: 'Manager extends Employee, and a final class can NOT be inherited.', ar: 'الـ Manager بيورث من Employee، والـ final class ماينفعش حد يورث منه.' },
        '1.5': { k: 'e', f: '  protected void print_name( )', en: 'protected is overridden only by protected or public, never by the narrower private.', ar: 'الـ protected يتعمله override بـ protected أو public بس، مش بـ private الأضيق.' },
        '1.4': { k: 'e', f: '  @Override', en: 'Java is case sensitive: capital O. It may be a printing slip, so write it last.', ar: 'الـ Java case sensitive: حرف O كابيتال. ممكن تكون غلطة طباعة، فاكتبها في الآخر.' },
        '0.3': { k: 't', en: 'default is fine: same package.', ar: 'الـ default تمام: نفس الـ package.' } }, out: null },
    ours: { files: [['package Shop;', 'public class Item', '{ protected String title;', '  double price;', '  public final int CODE;', '  public Item(String t)', '  { title = t; price = 40; }', '  public void show( )', '  { System.out.println(title); }', '}'],
      ['package Store;', 'import Shop.*;', 'public class Book extends Item', '{ Book( )', '  { price = 55; }', '  void show( )', '  { System.out.println("Book: "', '      + title); }', MAIN, '  { Book b = new Book( );', '    show( );', '    System.out.println(b.price); } }']],
      bugs: { '0.4': { k: 'e', f: '  public final int CODE = 7;', en: 'a final attribute must be initialized.', ar: 'الـ final attribute لازم ياخد قيمة.' },
        '0.3': { k: 'e', f: '  public double price;', en: '`price` is default, and Book is in another package.', ar: 'الـ `price` نوعه default، والـ Book في package تانية.' },
        '1.4': { k: 'e', f: '  { super("Java"); price = 55; }', en: 'the parent has only `Item(String t)`, so Java cannot call an empty one by itself.', ar: 'الأب عنده `Item(String t)‎` بس، فالـ Java مش لاقية constructor فاضي تناديه.' },
        '1.5': { k: 'e', f: '  public void show( )', en: 'public is overridden only by public. No word means default, which is narrower.', ar: 'الـ public بيتعمله override بـ public بس. ومن غير كلمة يبقى default، وده أضيق.' },
        '1.10': { k: 'e', f: '    b.show( );', en: '`main` is static, so a non static method needs an object.', ar: 'الـ `main` نوعه static، فأي method مش static محتاجة object.' },
        '0.2': { k: 't', en: 'protected is open for a child in another package.', ar: 'الـ protected مفتوح للابن حتى لو في package تانية.' } }, out: ['Book: Java', '55.0'] },
    mock: { files: [['package Zoo;', 'class Animal', '{ private String name;', '  protected int legs;', '  Animal( )', '  { name = "Rex"; legs = 4; }', '  public void print( )', '  { System.out.println(legs); }', '}'],
      ['package Zoo;', 'private class Bird extends Animal', '{ static int count;', '  void Bird( )', '  { name = "Tweety"; legs = 2; }', '  protected void print( )', '  { System.out.println("Bird " +legs); }', MAIN, '  { Bird b1 = new Bird( );', '    Bird b2 = new Bird( );', '    b1.count = 5;  b2.count = 9;', '    b1.print( );', '    System.out.println(b1.name);', '    System.out.println(b1.count); } }']],
      bugs: { '1.1': { k: 'e', f: 'class Bird extends Animal', en: 'a class cannot be private.', ar: 'الـ class ماينفعش يبقى private.' },
        '0.2': { k: 'e', f: '{ public String name;', en: '`name` is private in Animal, but Bird uses it.', ar: 'الـ `name` نوعه private في Animal، والـ Bird بيستخدمه.' },
        '1.5': { k: 'e', f: '  public void print( )', en: 'public can be overridden only by public.', ar: 'الـ public بيتعمله override بـ public بس.' },
        '1.3': { k: 't', en: 'legal: a regular method. Nobody calls it, so legs stays 4 and the name stays Rex.', ar: 'سليم: method عادية. محدش بيناديها، فالأرجل فاضلة 4 والاسم Rex.' },
        '1.2': { k: 't', en: 'legal: an attribute can be static, and both objects share it.', ar: 'سليم: الـ attribute ينفع static، والاتنين بيشاركوا فيه.' } }, out: ['Bird 4', 'Rex', '9'] }
  };

  // what is printed? the classes above, then short statements. rows: [assume, code, output, en, ar]
  const O = {
    chain: { pre: ['class A { A( )', '  { System.out.print("A "); } }', 'class B extends A { B( )', '  { System.out.print("B "); } }', 'class C extends B { C( )', '  { System.out.print("C "); } }'], rows: [
      ['', 'new A( );', 'A', 'A has no parent of ours.', 'الـ A مالوش أب من عندنا.'],
      ['', 'new C( );', 'A B C', 'From the top down: A, then B, then C.', 'من فوق لتحت: A وبعده B وبعده C.'],
      ['', 'new B( ); new C( );', 'A B A B C', 'Every `new` starts again from the top.', 'كل `new` بيبدأ من فوق من الأول.']] },
    move: { pre: ['class Animal {', '  void move( )', '  { System.out.print("move"); }', '  void move(int n)', '  { System.out.print(n); }', '}', 'class Bird extends Animal {', '  void move( )', '  { System.out.print("fly"); }', '}'], rows: [
      ['', 'new Animal( ).move( );', 'move', 'Overriding does not change the parent.', 'الـ overriding مابيغيرش الأب.'],
      ['', 'new Bird( ).move(2);', '2', '`move(int n)` is inherited: overloading.', 'الـ `move(int n)‎` متورثة: دي overloading.'],
      ['', 'Animal a = new Bird( );\na.move( );', 'fly', 'The object decides, not the reference.', 'الـ object هو اللي بيقرر، مش نوع المتغير.']] },
    stat: { pre: ['class Item {', '  static int count = 0;', '  int id = 0;', '  String name;', '  double price;', '  Item( ) { count++; id++; }', '}'], setup: 'Item a = new Item( ), b = new Item( ), c = new Item( );', rows: [
      ['', 'System.out.println(c.count);', '3', 'static: one box for all three objects.', 'الـ static: مكان واحد للتلاتة.'],
      ['', 'System.out.println(c.id);', '1', 'Not static: each object has its own id.', 'مش static: كل object ليه id لوحده.'],
      ['', 'System.out.println(a.name);', 'null', 'A String that nobody set.', 'الـ String اللي محدش اداها قيمة.'],
      ['', 'System.out.println(a.price);', '0.0', 'A double that nobody set.', 'الـ double اللي محدش اداها قيمة.']] },
    num: { pre: ['double f(int a, int b)', '{ return a / b; }', 'double g(double a, double b)', '{ return a / b; }'], stat: true, rows: [
      ['', 'f(18, 5)', '3.0', 'int / int drops the fraction, then it becomes a double.', 'قسمة int على int بتشيل الكسر، وبعدها بتبقى double.'],
      ['', 'g(18, 5)', '3.6', 'That is why the parameters are double.', 'عشان كده بنكتب الـ parameters نوعها double.'],
      ['double age = 20;', 'System.out.println(age);', '20.0', 'A double always shows its point.', 'الـ double دايمًا بيظهر بالعلامة العشرية.']] }
  };

  /* ── the traces ── */
  const TL = {
    f24: ['void Human( )', '{ name = "Tom"; age = 20; }', 'Student( )', '{ name = "Emily"; Level = "one"; }', '// main:', 'Student s1 = new Student( );', 'System.out.println("Level = "', '  + s1.Level);', 'System.out.println("Level = "', '  + s1.age);'],
    f22a: ['public static double salary;', '// main:', 'Customer c1 = new Customer( );', 'c1.salary = 1000;', 'Customer c2 = new Customer( );', 'c2.salary = 2000;', 'System.out.println("salary = "', '  + c1.salary);', 'System.out.println("salary = "', '  + c2.salary);']
  };
  const RUN = {
    f24: [
      { on: 5, v: { name: 'null', age: '0.0', Level: 'null' }, cap: ['`new` makes the object with default values.', 'الـ `new` بيعمل الـ object بالقيم الافتراضية.'] },
      { on: [0, 1], v: { name: 'null', age: '0.0', Level: 'null' }, cap: ['The parent first. But this is a regular method, so Java runs its own empty constructor.', 'الأب الأول. بس دي method عادية، فالـ Java بتشغّل constructor فاضي من عندها.'] },
      { on: [2, 3], v: { name: 'Emily', age: '0.0', Level: 'one' }, cap: ['The child\'s constructor. It never touches age.', 'الـ constructor بتاع الابن. ومالوش دعوة بالـ age.'] },
      { on: [6, 7], v: { name: 'Emily', age: '0.0', Level: 'one' }, out: 'Level = one', cap: ['The first line of the output.', 'أول سطر في الـ output.'] },
      { on: [8, 9], v: { name: 'Emily', age: '0.0', Level: 'one' }, out: 'Level = one\nLevel = 0.0', cap: ['The paper prints the word Level here too, so copy it.', 'الورقة كاتبة كلمة Level هنا كمان، فانقلها زي ما هي.'] }],
    f22a: [
      { on: 0, v: { salary: '0.0' }, cap: ['static: one box, before any object.', 'الـ static: صندوق واحد موجود قبل أي object.'] },
      { on: [2, 3], v: { salary: '1000.0' }, cap: ['c1 writes in the shared box.', 'الـ c1 بيكتب في الصندوق المشترك.'] },
      { on: 4, v: { salary: '1000.0' }, cap: ['A second object, but no second salary.', 'فيه object تاني، بس مفيش salary تانية.'] },
      { on: 5, v: { salary: '2000.0' }, cap: ['c2 writes in the same box.', 'الـ c2 بيكتب في نفس الصندوق.'] },
      { on: [6, 7], v: { salary: '2000.0' }, out: 'salary = 2000.0', cap: ['c1 sees the last value.', 'الـ c1 شايف آخر قيمة.'] },
      { on: [8, 9], v: { salary: '2000.0' }, out: 'salary = 2000.0\nsalary = 2000.0', cap: ['Without static it would be 1000.0, then 2000.0.', 'من غير static كان هيطلع 1000.0 وبعدها 2000.0.'] }]
  };

  H.chapters.oop.final = {
    title: 'Find, Justify, Correct', kicker: 'Final revision', run: 'final revision',
    ar: { title: 'طلّع الغلط، وقول ليه، وصلّحه', kicker: 'المراجعة النهائية', run: 'المراجعة النهائية' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Box, Bullets, Talk, Fireside, Chat, Dumb, Fig, Sort, Match, MCQ, Go, Gap } = K;
      const A = kit.lang === 'ar';
      const t = (en, ar) => M(A ? ar : en);
      const X = (en, ar) => T(A ? ar : en);
      const L = xs => xs.map(x => M(x[A ? 1 : 0]));
      // the doctors' questions (quiz items with src) from any lecture, with the site's Arabic whys
      const AQ = n => (window.AR && window.AR.oop && window.AR.oop.lectures && window.AR.oop.lectures[n] && window.AR.oop.lectures[n].quiz) || [];
      const txt = x => (String(x.src) + ' :: ' + x.q + ' || ' + x.o.map(o => o[0]).join(' | ')).replace(/<[^>]+>/g, '');
      const pick = re => { for (const l of kit.course.lectures) { const i = l.quiz.findIndex(x => x.src && re.test(txt(x))); if (i >= 0) return [l.quiz[i], AQ(l.n)[i]]; } return null; };
      const mq = (id, re) => { const q = pick(re); return q ? html`<${MCQ} id=${id} q=${q[0]} why=${q[1]} />` : null; };
      const some = res => res.map(pick).filter(Boolean);
      const tf = (id, res) => html`<${TrueFalse} id=${id} qs=${some(res)} />`;
      const qk = (id, res) => html`<${Quick} id=${id} qs=${some(res)} />`;
      // our own questions: [question, options, right, whys en, whys ar]
      const own = (id, rows) => html`<${Quick} id=${id} qs=${rows.map(r => [{ q: M(r[0]), a: r[2], o: r[1].map((o, i) => [M(o), M(r[3][i])]) }, r[4].map(M)])} />`;
      const ownTf = (id, rows) => html`<${TrueFalse} id=${id} qs=${rows.map(r => [{ q: M(r[0]), a: r[1] ? 0 : 1, src: '', o: r[1] ? [['True', M(r[2])], ['False', M('It is true. ' + r[2])]] : [['True', M('It is false. ' + r[2])], ['False', M(r[2])]] }, r[1] ? [M(r[3]), M('الجملة صح. ' + r[3])] : [M('الجملة غلط. ' + r[3]), M(r[3])]])} />`;
      const page = (el, sec) => ({ el, sec });
      const p = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const Tag = ({ children }) => html`<span className="hf-oopF-tag hf-in">${children}</span>`;
      const LT = ({ n }) => html`<${Tag}>${t('Lecture ' + n, 'محاضرة ' + n)}</${Tag}>`;
      const sec = n => t('L' + n + ' · ' + LEC[n - 1].en, 'محاضرة ' + n + ' · ' + LEC[n - 1].ar);
      const know = (n, h, items, more) => page(html`<${LT} n=${n} /><${H2}>${t(h[0], h[1])}</${H2}><${Kn} items=${L(items)} />${more || null}`, sec(n));
      const fig = (name, en, ar) => page(html`<${Fig} name=${name} head=${t(en, ar)} />`);
      const watch = (en, ar) => html`<${Box} kind="watch" title=${t('Watch it!', 'خلّي بالك!')}>${p(en, ar)}</${Box}>`;
      const fin = (y, m, term) => t('Final ' + y + (term ? term === 1 ? ', first term' : ', second term' : '') + ' · ' + m + ' marks', 'فاينل ' + y + (term ? term === 1 ? ' الترم الأول' : ' الترم التاني' : '') + ' · ' + m + ' درجات');
      const OURS = t('Fresh practice (ours)', 'تدريب جديد (من عندنا)');
      const gap = (g, hint) => html`<${Gaps} id=${'g-' + g} lines=${G[g].lines} out=${G[g].out} hint=${hint} />`;
      const find = b => html`<${Find} id=${'b-' + b} d=${B[b]} />`;
      const say = (id, b) => html`<${Say} id=${'o-' + id} rows=${O[id].rows} />`;
      const MOCK = t('Mock final (ours)', 'فاينل تجريبي (من عندنا)');
      return [
        // 0 how to use this book
        page(html`
          <${H2}>${t('How to use this book', 'إزاي تستخدم الكتاب ده')}</${H2}>
          <div className="hf-oopF-steps hf-in">
            <p><b>1</b><span>${X('<b>Rate yourself</b>, one tap per lecture.', '<b>قيّم نفسك</b> بدوسة لكل محاضرة.')}</span></p>
            <p><b>2</b><span>${X('<b>Map, marks, hot list</b>: what the finals ask.', '<b>الخريطة والدرجات والقايمة</b>: الفاينل بيسأل في إيه.')}</span></p>
            <p><b>3</b><span>${X('<b>The lectures</b>, shaky ones first.', '<b>المحاضرات</b>، والمهزوز الأول.')}</span></p>
            <p><b>4</b><span>${X('<b>The written types</b> with a pen, then <b>the mock</b>.', '<b>أنواع المقالي</b> بالقلم، وبعدهم <b>الفاينل التجريبي</b>.')}</span></p>
          </div>
          <${Ready} />
          <${ReadySum} />`, t('How to use this book', 'إزاي تستخدم الكتاب')),
        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">★</span><span className="t">${A ? html`المراجعة النهائية<br/>الـ OOP بلغة Java` : html`Final revision<br/>OOP with Java`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Find, Justify, Correct', 'طلّع الغلط، وقول ليه، وصلّحه')}</${H1}></div>
          <${Talk} who="lens">${X('Every final starts its written part with me: two small classes, both with something wrong.', 'كل فاينل بيبدأ المقالي بيّا أنا: اتنين classes صغيرين، وفيهم حاجات غلط.')}</${Talk}>
          <${Talk} who="compiler" flip=${true}>${X('And I refuse them for the same few reasons every year.', 'وأنا برفضهم لنفس الكام سبب كل سنة.')}</${Talk}>
          ${p('From the lectures and <b>ten real papers</b>. The finals have no official key: our answers follow the lectures and the doctors\' sheet. Every program was compiled and run.', 'من المحاضرات ومن <b>عشر امتحانات</b>: خمس فاينلات وخمس midterms. الفاينلات مالهاش إجابة رسمية، فإجاباتنا ماشية على المحاضرات وشيت الدكاترة. وكل برنامج اتعمله compile واتشغّل.')}
          ${p('<b>‡</b> means: not in the course files, or real Java differs.', 'علامة <b>‡</b> معناها: مش في ملفات المادة، أو الـ Java الحقيقية بتختلف.')}`),

        // the big picture
        page(html`<${H2}>${t('Nine lectures on one line', 'تسع محاضرات على خط واحد')}</${H2}><${CourseMap} />
          <${Hand}>${t('tap a stop to see what it asks of you', 'دوس على أي محطة وشوف مطلوب منك إيه')}</${Hand}>`, t('The big picture', 'الصورة الكبيرة')),
        page(html`<${H2}>${t('Open up a final', 'افتح ورقة الفاينل')}</${H2}><${Paper} />
          <${Hand}>${t('the number on the left is the marks', 'الرقم اللي قبل السؤال هو الدرجة')}</${Hand}>`, t('Anatomy of the final', 'تشريح الفاينل')),
        page(html`
          <${H2}>${t('The written part never changes shape', 'المقالي شكله ثابت')}</${H2}>
          ${p('Marks in each final. 2022/23 has two: b is the second term, a the first.', 'درجات كل فاينل. سنة 2022/23 ليها اتنين: b الترم التاني، و a الأول.')}
          <${Matrix} />
          <${Two} a=${[t('4 types, always', 'أربع أنواع دايمًا'), t('Errors, two definitions, a use case, a sequence question.', 'أخطاء، وتعريفين، ورسمة use case، وسؤال sequence.')]} b=${[t('1 essay', 'ومقال واحد'), t('Types of inheritance or event steps. Learn both.', 'أنواع الـ inheritance أو خطوات الـ event. احفظ الاتنين.')]} />`),
        page(html`<${H2}>${t('Where the short marks come from', 'الدرجات القصيرة جاية منين')}</${H2}>
          ${p('Question One gave 20 marks in each of the five finals: 100 marks. We counted the lecture of each one.', 'السؤال القصير عليه 20 درجة في كل فاينل من الخمسة، يعني 100 درجة. عدّينا كل سؤال تبع أنهي محاضرة.')}
          <${PerLec} />
          <${Hand}>${t('lectures 2, 3, 6 and 7 gave 68 of the 100', 'المحاضرات 2 و 3 و 6 و 7 جابوا 68 من الـ 100')}</${Hand}>
          ${p('Many of these questions come back <b>word for word</b>, and most are in the doctors\' revision sheet.', 'كتير من الأسئلة دي بترجع <b>بالنص</b>، ومعظمها موجود في شيت المراجعة بتاع الدكاترة.')}`),
        page(html`<${H2}>${t('The hot list', 'قايمة الأكتر تكرارًا')}</${H2}><${Hot} />
          <div className="hf-oopF-legend"><span><i className="hf-oopF-c24"></i>${t('finals (of 5)', 'فاينل (من 5)')}</span><span><i className="hf-oopF-c25"></i>${t('midterms (of 5)', 'ميدتيرم (من 5)')}</span></div>`, t('The hot list', 'قايمة الأكتر تكرارًا')),
        page(html`<${H2}>${t('The question tells you its plan', 'السؤال نفسه بيقولك الخطة')}</${H2}>
          <${Match} id="m-plan" left=${['"Find, justify and correct"', '"Define ... give code"', '"is able to ... Draw"', '"Transform the following"', '"State the output"']} right=${L([['Number the arrows first', 'رقّم الأسهم الأول'], ['Who acts, and what does he do?', 'مين بيعمل، وبيعمل إيه؟'], ['Same package or not?', 'نفس الـ package ولا لأ؟'], ['Parent constructor first', 'الـ constructor بتاع الأب الأول'], ['Our sentence, then a class with main', 'جملة المحاضرة وبعدها class فيه main']])} answer=${[2, 4, 1, 0, 3]} />
          <${Hand}>${t('each plan has its own section later', 'كل خطة ليها جزء لوحدها قدام')}</${Hand}>`),
        // Lecture 1
        know(1, ['A class, and things made from it', 'الـ class والحاجات اللي بتتعمل منه'], [
          ['<b>Class</b>: a family of objects with something in common. It holds <b>attributes and methods</b>, both.', 'الـ <b>class</b>: عيلة objects بينهم حاجة مشتركة. وجواه <b>attributes و methods</b>، الاتنين.'],
          ['<b>Object</b>: an instance of a class. It carries properties and methods.', 'الـ <b>object</b>: نسخة من الـ class، وشايل الـ properties والـ methods.'],
          ['Create: `Bird b = new Bird( );` Needs <b>new</b>, the constructor and <b>( )</b>.', 'الإنشاء: `Bird b = new Bird( );` ولازم <b>new</b> والـ constructor و <b>الأقواس</b>.'],
          ['Nobody set it? `null` for a String, `0` for int, `0.0` for double.', 'محدش اداله قيمة؟ يبقى `null` للـ String، و `0` للـ int، و `0.0` للـ double.'],
          ['Each object has its own copy. Reach it with the dot: `h1.name`.', 'كل object ليه نسخته. وبتوصله بالنقطة: `h1.name`.'],
          ['<b>Structured</b>: process first, top-down. <b>OOP</b>: data first, more secure, more reusable.', 'الـ <b>structured</b>: الخطوات الأول ومن فوق لتحت. والـ <b>OOP</b>: الداتا الأول، وأأمن، وبيتعاد استخدامه.'],
          ['`javac` makes byte code, the JVM runs it on any system. Java is case sensitive.', 'الـ `javac` بيطلّع byte code، والـ JVM بيشغّله على أي نظام. والـ Java case sensitive.']]),
        fig('oo-human', 'Two objects, two memories', 'اتنين objects وكل واحد بالـ memory بتاعته'),
        page(html`<${LT} n=${1} />${tf('c1', [/contains only shared properties/])}
          <${Box} kind="exam">${mq('q1', /create an object of type Bird/)}</${Box}>`),

        // Lecture 2
        know(2, ['Seven names to define', 'سبع أسماء لازم تعرّفهم'], [
          ['<b>Abstraction</b>: filtering out the extraneous properties of objects. `String name;`', 'الـ <b>abstraction</b>: تشيل الخصائص الزيادة وتسيب اللي البرنامج محتاجه. `String name;`'],
          ['<b>Encapsulation</b>: no direct access to the data; it is hidden. `private int x;`', 'الـ <b>encapsulation</b>: مفيش وصول مباشر للداتا، هي متخبية. `private int x;`'],
          ['<b>Polymorphism</b>: two different objects respond to the same request, each in its own way. Overloading.', 'الـ <b>polymorphism</b>: اتنين objects بيردوا على نفس الطلب، كل واحد بطريقته. زي الـ overloading.'],
          ['<b>Inheritance</b>: general characteristics pass to the children, and can be added to. `extends`', 'الـ <b>inheritance</b>: الصفات العامة بتتنقل للأبناء ويتزود عليها. `extends`'],
          ['<b>Association</b>: a relation between two classes through their objects.', 'الـ <b>association</b>: علاقة بين اتنين classes عن طريق الـ objects بتاعتهم.'],
          ['<b>Composition</b>: strong, part-of, dependent. Human and heart, Car and Engine.', 'الـ <b>composition</b>: قوية، part-of، وفيها اعتماد. الإنسان وقلبه، والعربية والموتور.'],
          ['<b>Aggregation</b>: weak, has-a, independent. Team and Player, Doctors and Student.', 'الـ <b>aggregation</b>: ضعيفة، has-a، وكل واحد يعيش لوحده. الفريق واللاعب.']]),
        fig('oo-which', 'One word gives it away', 'كلمة واحدة بتفضحها'),
        page(html`<${LT} n=${2} />${tf('c2', [/Strong association is/, /does not guarantee/, /overloading is an example of inheritance/])}
          ${watch('Delete the big object in your mind. Is the small one still alive? <b>Aggregation</b>. Gone? <b>Composition</b>.', 'امسح الـ object الكبير في خيالك. الصغير لسه عايش؟ يبقى <b>aggregation</b>. راح معاه؟ يبقى <b>composition</b>.')}`),

        // Lecture 3
        know(3, ['The method with the name of the class', 'الـ method اللي اسمها اسم الـ class'], [
          ['<b>Constructor</b>: the name of the class, no return type, any number of parameters.', 'الـ <b>constructor</b>: اسمه اسم الـ class، ومن غير return type، وأي عدد parameters.'],
          ['Two jobs: <b>create an object</b> and <b>initialize attributes</b>.', 'ليه شغلتين: <b>يعمل الـ object</b> و <b>يدي الـ attributes قيم</b>.'],
          ['Can be <b>overloaded</b>. Cannot be overridden, inherited or final.', 'ينفع <b>overloaded</b>. ومينفعش overridden ولا يتورث ولا يبقى final.'],
          ['You need not <b>write</b> it, but you must <b>call</b> it. No constructor at all? Java makes an empty one.', 'مش لازم <b>تكتبه</b>، بس لازم <b>تناديه</b>. ولو مفيش ولا واحد، Java بتعمل واحد فاضي.'],
          ['With <b>void</b> it is a regular method: legal, but `new` never runs it.', 'مع <b>void</b> بقت method عادية: سليمة، بس `new` عمره ما بيشغّلها.'],
          ['It returns no value, but it returns an object: <b>True</b>.', 'مابيرجّعش قيمة، بس بيرجّع object: <b>صح</b>.'],
          ['<b>Overloading</b>: same class, same name, different parameters. The return type alone is not enough.', 'الـ <b>overloading</b>: نفس الـ class ونفس الاسم و parameters مختلفة. الـ return type لوحده مش كفاية.']]),
        fig('oo-voidtrap', 'One word: void', 'كلمة واحدة: void'),
        page(html`<${LT} n=${3} />${tf('c3', [/you must create a constructor/, /your choice to create/, /Constructors can be private/])}
          ${watch('Read the verb. <b>Create</b> the constructor: not needed. <b>Call</b> it: always. And private: the course says False, although real Java compiles it ‡.', 'بص على الفعل. <b>create</b> للـ constructor: مش لازم. و <b>call</b>: دايمًا. والـ private: إجابة المادة False، مع إن الـ Java الحقيقية بتقبله ‡.')}`),

        // Lecture 4
        know(4, ['What the child gets, and changes', 'الابن بياخد إيه وبيغيّر إيه'], [
          ['`class Child extends Parent`: one parent only. No extends? The parent is `Object`.', 'السطر `class Child extends Parent`: أب واحد بس. ومن غير extends الأب هو `Object`.'],
          ['Not inherited: <b>private members</b> and <b>constructors</b>. So "inherits ALL" is False.', 'مابيتورثش: <b>الـ private</b> و <b>الـ constructors</b>. يعني جملة "ALL" غلط.'],
          ['`new Child( )` runs the <b>parent\'s constructor first</b>.', 'السطر `new Child( )‎` بيشغّل <b>constructor الأب الأول</b>.'],
          ['`super( )` calls it, on the first line. Needed when the parent has no empty constructor.', 'الـ `super( )‎` بتناديه، وفي أول سطر. ولازم تتكتب لو الأب معندوش constructor فاضي.'],
          ['<b>Overriding</b>: child and parent, same name, same parameters, same return type.', 'الـ <b>overriding</b>: أب وابن، ونفس الاسم والـ parameters والـ return type.'],
          ['`Animal a = new Bird( );` The <b>object</b> decides which version runs.', 'السطر `Animal a = new Bird( );`: الـ <b>object</b> هو اللي بيحدد أنهي نسخة تشتغل.'],
          ['Benefits: code reusability, one parent for many children, no duplicity or redundancy, less space and time complexity.', 'الفوايد: إعادة استخدام الكود، وأب واحد لأبناء كتير، ومن غير تكرار، وأقل في الـ space والـ time.']]),
        fig('oo-versus', 'Overloading, overriding, or neither?', 'دي overloading ولا overriding؟'),
        page(html`<${LT} n=${4} />${tf('c4', [/inherit ALL methods/])}
          <${Box} kind="exam">${mq('q4', /object is created of a child class/)}</${Box}>`),

        // Lecture 5
        know(5, ['Four words, one question: where are you?', 'أربع كلمات وسؤال واحد: إنت واقف فين؟'], [
          ['`private` → `default` → `protected` → `public`: from narrow to wide.', 'من الأضيق للأوسع: <span class="ltr">private → default → protected → public</span>'],
          ['<b>default</b> has no word. "friendly" is only its nickname, never typed.', 'الـ <b>default</b> مالوش كلمة. وكلمة friendly اسم دلع بس، ومابتتكتبش.']],
          html`<${YN} /><${Two} a=${[t('A class', 'الـ class'), t('public, default, final, abstract. <b>Never</b> private, protected, static.', 'ينفع public و default و final و abstract. و <b>ممنوع</b> private و protected و static.')]} b=${[t('A constructor', 'الـ constructor'), t('public, protected, default. Not private (course answer ‡), not final.', 'ينفع public و protected و default. مش private (إجابة المادة ‡) ولا final.')]} />`),
        fig('oo-doors', 'Which doors are open?', 'أنهي أبواب مفتوحة؟'),
        page(html`<${LT} n=${5} />${tf('c5', [/keyword friendly/, /Classes can never be private/, /used in declaration of classes, methods/, /within a protected class/, /public classes cannot/])}`),

        // Lecture 6
        know(6, ['static shares, final forbids', 'الـ static بيشارك والـ final بيمنع'], [
          ['<b>static</b>: one memory location for all objects. Methods and attributes only.', 'الـ <b>static</b>: مكان واحد في الـ memory لكل الـ objects. للـ methods والـ attributes بس.'],
          ['<b>main</b> is public and static: it runs without an object. void is its return type.', 'الـ <b>main</b> لازم public و static: بيشتغل من غير object. والـ void ده الـ return type.'],
          ['In static main, a non static member needs an object: `t.x`, `t.show( )`.', 'جوه static main، أي حاجة مش static محتاجة object زي `t.x` و `t.show( )`.'],
          ['<b>final</b> attribute: constant, must be initialized. `final int x;` is an error.', 'الـ <b>final</b> attribute: ثابت ولازم ياخد قيمة. السطر `final int x;` غلط.'],
          ['<b>final</b> method: no overriding, but overloading is fine.', 'الـ <b>final</b> method: من غير overriding، بس الـ overloading عادي.'],
          ['<b>final</b> class: compiles, but nobody can extend it.', 'الـ <b>final</b> class: بيعمل compile عادي، بس محدش يورث منه.'],
          ['Override with the <b>same access or wider</b>. static by static only.', 'الـ override يبقى <b>بنفس الـ access أو أوسع</b>. والـ static بـ static بس.'],
          ['<b>abstract</b> method: no body, ends with `;`, lives in an abstract class.', 'الـ <b>abstract</b> method: من غير body، وآخرها `;`، ومكانها abstract class.']]),
        fig('oo-override16', 'Parent and child: 16 cases', 'الأب والابن: 16 حالة'),
        page(html`<${LT} n=${6} />${tf('c6', [/24\/25.*static methods can be overridden/, /final methods must be overridden/, /final methods can be overloaded/, /public modifier can be/])}
          ${p('<b>All ways to override</b> `protected void printData( )`: `protected void printData( ) { }` and `public void printData( ) { }`. (Revision sheet)', '<b>كل طرق الـ override</b> للسطر `protected void printData( )‎`: يا `protected void printData( ) { }` يا `public void printData( ) { }`. (شيت المراجعة)')}`),

        // Lecture 7
        know(7, ['A window that listens', 'شباك بيسمع'], [
          ['<b>Interface</b>: a blueprint of a class, functions with no body. Used with `implements`.', 'الـ <b>interface</b> هو blueprint للـ class: أسماء functions من غير body. وبنستخدمه بـ `implements`.'],
          ['Override <b>ALL</b> its methods, and write `public` before each one.', 'لازم override لـ <b>كل</b> الـ methods، واكتب `public` قبل كل واحدة.'],
          ['<b>Single</b>: extends one class. <b>Multiple</b>: extends one class and implements interfaces.', 'النوع <b>single</b> بيعمل extends لـ class واحد. والنوع <b>multiple</b> بيزوّد عليه implements.'],
          ['<b>Event</b>: an action done by the user which needs a response from the running application.', 'الـ <b>event</b>: حاجة المستخدم بيعملها ومحتاجة رد من البرنامج اللي شغال.'],
          ['`actionPerformed` is called <b>automatically</b>. Never from main.', 'الـ `actionPerformed` بتتنادى <b>لوحدها</b>. عمرك ما تناديها من main.'],
          ['`setVisible` shows or hides. `setBounds` gives place and dimensions.', 'الـ `setVisible` بتظهر أو تخبّي. والـ `setBounds` للمكان والأبعاد.'],
          ['`getSource( )`: which button? `addMouseListener( )`: register for the mouse.', 'الـ `getSource( )‎`: أنهي زرار؟ والـ `addMouseListener( )‎`: تسجيل للماوس.']]),
        fig('oo-click', 'Follow one click', 'امشي ورا ضغطة واحدة'),
        page(html`<${LT} n=${7} />${tf('c7', [/you must call it in main/, /done automatically/, /extends is used in order to use/, /override only the methods you need/])}`),

        // Lecture 8
        know(8, ['Who, what, and in which steps', 'مين، وإيه، وبأنهي خطوات'], [
          ['<b>UML</b>: Unified Modelling Language. Order: use case diagram, scenario, activity, sequence, communication, class. The order <b>matters</b>.', 'الـ <b>UML</b>: ترتيب الرسومات هو use case وبعدها scenario و activity و sequence و communication و class. والترتيب <b>مهم</b>.'],
          ['<b>Use case diagram</b>: what the system does <b>without how</b>, and the <b>external actors</b>.', 'الـ <b>use case diagram</b>: الـ system بيعمل إيه <b>من غير إزاي</b>، ومين الـ <b>external actors</b>.'],
          ['<b>Scenario</b>: header, steps, footer. The <b>footer</b> has pre- and postconditions.', 'الـ <b>scenario</b>: تلات أجزاء هما header و steps و footer. والـ <b>footer</b> فيه الـ pre-conditions والـ post-conditions.'],
          ['In the header, <b>area</b> is a part of the system and <b>actor</b> is the one who starts.', 'في الـ header، الـ <b>area</b> جزء من الـ system، والـ <b>actor</b> اللي بيبدأ.'],
          ['<b>Activity diagram</b>: participants as vertical lanes, decisions as diamonds.', 'الـ <b>activity diagram</b>: المشاركين أعمدة (lanes)، والقرارات معينات.'],
          ['Its 3 benefits: (1) locations of possible errors and how to handle them, (2) participants and their responsibilities, (3) the functions of each one to be coded.', 'فوايده تلاتة: (1) أماكن الأخطاء المحتملة وإزاي تتعامل معاها، (2) المشاركين ومسؤولية كل واحد، (3) الـ functions بتاعة كل واحد عشان تتكتب كود.']]),
        page(html`<${LT} n=${8} /><${H2}>${t('Which area of the form?', 'أنهي جزء من الـ scenario؟')}</${H2}>
          <${Sort} id="s8" bins=${[['H', 'Header'], ['S', 'Steps'], ['F', 'Footer']]} items=${[['Use case name', 0], ['Preconditions', 2], ['Triggering event', 0], ['1. Student logs on', 1], ['Postconditions', 2], ['Actor(s) and area', 0]]} />
          ${tf('c8', [/actor and area must be the same/])}`),

        // Lecture 9
        know(9, ['The same talk, drawn twice', 'نفس الكلام مرسوم مرتين'], [
          ['<b>Sequence diagram</b>: interactions <b>over time</b>. Boxes on top, lifelines, bars, arrows, X. Top to bottom.', 'الـ <b>sequence diagram</b>: الكلام <b>بترتيب الوقت</b>. مربعات فوق، و lifelines، و bars، وأسهم، و X. ومن فوق لتحت.'],
          ['<b>Communication diagram</b>: a simplified version. Each object once, links, <b>numbered</b> messages.', 'الـ <b>communication diagram</b>: نسخة أبسط. كل object مرة، وخطوط بينهم، ورسايل <b>مترقمة</b>.'],
          ['<b>Class diagram</b>: static features. Three parts: name, attributes, methods.', 'الـ <b>class diagram</b>: الصفات الثابتة. تلات أجزاء: الاسم والـ attributes والـ methods.'],
          ['Signs: `+` public, `-` private, `#` protected, nothing for default.', 'العلامات: `+` للـ public، و `-` للـ private، و `#` للـ protected، ومفيش علامة للـ default.'],
          ['Inheritance: a line and a triangle. The lecture draws the triangle at the <b>child</b>; standard UML puts it at the parent ‡.', 'الـ inheritance: خط ومثلث. المحاضرة بترسم المثلث عند <b>الابن</b>، والـ UML القياسي عند الأب ‡.'],
          ['No `extends`, no triangle.', 'مفيش `extends` يبقى مفيش مثلث.']]),
        fig('oo-code2uml', 'Change the code, watch the diagram', 'غيّر الكود وشوف الرسمة'),
        page(html`<${LT} n=${9} />${tf('c9', [/signs such as \+ and #/])}<${Box} kind="exam">${mq('q9', /simplified version of sequence/)}</${Box}>`),
        // ── written 1: find, justify and correct ──
        page(html`<${H2}>${t('12 marks, five passes', '12 درجة في خمس لفات')}</${H2}>
          <${Meth} title=${t('Hunt in this order', 'دوّر بالترتيب ده')} items=${L([
            ['<b>First lines.</b> Same package or not? Does the `import` match, letter by letter?', '<b>أول السطور.</b> نفس الـ package ولا لأ؟ والـ `import` مكتوب بنفس الحروف؟'],
            ['<b>Class headers.</b> private, protected or static class? A final parent? Two parents?', '<b>سطر الـ class.</b> مكتوب private أو protected أو static؟ الأب final؟ أبين اتنين؟'],
            ['<b>Constructors.</b> Visible to the child? void in front? An empty one in the parent?', '<b>الـ constructors.</b> الابن شايفها؟ قدامها void؟ والأب عنده واحد فاضي؟'],
            ['<b>Every member used</b> in the second file: is it visible there?', '<b>كل حاجة مستخدمة</b> في الملف التاني: متشافة من هناك؟'],
            ['<b>Same method in both?</b> Access not narrower, static with static, not final.', '<b>نفس الـ method في الاتنين؟</b> الـ access مش أضيق، و static مع static، ومش final.']])} />
          <${Two} a=${[t('Write three things', 'اكتب تلات حاجات'), t('The <b>error</b>, the <b>reason</b>, the <b>correction</b>. That is the doctors\' table.', 'الـ <b>غلطة</b>، و <b>السبب</b>، و <b>التصحيح</b>. ده جدول الدكاترة.')]} b=${[t('Then two more', 'وبعدها حاجتين'), t('The <b>output</b> after correction, and the <b>class diagram</b>.', 'الـ <b>output</b> بعد التصحيح، والـ <b>class diagram</b>.')]} />`, t('Written 1: find the errors', 'مقالي 1: طلّع الأخطاء')),
        page(html`<${H2}>${t('The errors they plant', 'الأخطاء اللي بيزرعوها')}</${H2}>
          <${Cmp} id="plant" cols="112px 1fr 1fr" heads=${[t('Line', 'السطر'), t('Reason', 'السبب'), t('Correction', 'التصحيح')]} rows=${[
            ['`static class X`', t('a class cannot be static, private or protected', 'الـ class ماينفعش static ولا private ولا protected'), '`class X`'],
            ['`private X( )`', t('constructors cannot be private; the child calls it', 'الـ constructor مش private، والابن بيناديه'), '`public X( )`'],
            ['`s1.age`', t('private: seen only in its class', 'الـ private جوه الـ class بتاعه بس'), t('make it public there', 'خليه public هناك')],
            [t('`name`, other package', 'الـ `name` من package تانية'), t('default stops at the package', 'الـ default آخره الـ package'), '`public String name;`'],
            ['`Salary = 1;`', t('case sensitive', 'الحروف بتفرق'), '`salary = 1;`'],
            [t('narrower override', 'الـ override أضيق'), t('same access or wider only', 'نفس الـ access أو أوسع بس'), t('repeat the parent\'s word', 'كرّر كلمة الأب')]]} />`),
        page(html`<${Tag}>${fin('2024/25', 12)}</${Tag}>${find('f24')}`),
        page(html`<${Tag}>${fin('2024/25', 12)}</${Tag}><${H2}>${t('Why 0.0? Step through it', 'ليه 0.0؟ امشي خطوة خطوة')}</${H2}><${Trace} id="t-f24" lines=${TL.f24} steps=${RUN.f24} />`),
        page(html`<${Tag}>${fin('2024/25', 12)}</${Tag}><${H2}>${t('Now its class diagram', 'ودلوقتي الـ class diagram')}</${H2}><${Signs} id="u-f24" d=${D.f24} />
          ${p('Tap the box until the right sign shows. The triangle is at the child, as the lecture draws it.', 'دوس على المربع لحد ما تيجي العلامة الصح. المثلث عند الابن زي رسمة المحاضرة.')}`),
        page(html`<${Tag}>${fin('2023/24', 12)}</${Tag}>${find('f23')}`),
        page(html`<${Tag}>${fin('2023/24', 12)}</${Tag}><${Say} id="o-f23" rows=${[
            ['', 'println("Name = " + s1.name);', 'Name = Tom', '`Human( )` runs by itself, before the child.', 'الـ `Human( )‎` بيشتغل لوحده قبل الابن.'],
            ['', 'println("Level = " + s1.Level);', 'Level = null', '`void Student( )` was never called.', 'الـ `void Student( )‎` محدش ناداها.'],
            ['', 'println("age = " + s1.age);', 'age = 20.0', 'The sheet writes 20; Java prints a double as 20.0 ‡.', 'الشيت كاتب 20، والـ Java بتطبع الـ double كده: 20.0 ‡.']]} />
          <${Signs} id="u-f23" d=${D.f23} />`),
        page(html`<${Tag}>${fin('2022/23', 12, 2)}</${Tag}>${find('f22b')}`),
        page(html`<${Tag}>${fin('2022/23', 12, 2)}</${Tag}><${Signs} id="u-f22b" d=${D.f22b} />
          ${watch('Some students also delete void, and get `salary = 1000.0` and `Name = Sam`. The doctors\' sheet leaves such a void method as it is, so the first output is the better answer. Say which version you ran.', 'فيه طلبة بيشيلوا void كمان، فيطلع `salary = 1000.0` و `Name = Sam`. شيت الدكاترة بيسيب الـ void method زي ما هي، فالناتج الأول أحسن. اكتب إنت مشيت على أنهي نسخة.')}`),
        page(html`<${Tag}>${fin('2022/23', 10, 1)}</${Tag}>${find('f22a')}`),
        page(html`<${Tag}>${fin('2022/23', 10, 1)}</${Tag}><${H2}>${t('One salary, two objects', 'مرتب واحد واتنين objects')}</${H2}><${Trace} id="t-f22a" lines=${TL.f22a} steps=${RUN.f22a} />`),
        page(html`<${Tag}>${fin('2022/23', 10, 1)}</${Tag}><${Signs} id="u-f22a" d=${D.f22a} />
          ${p('No triangle: Customer only <b>uses</b> a Person, it does not extend it.', 'مفيش مثلث: الـ Customer <b>بيستخدم</b> Person بس، مش بيورث منه.')}`),
        page(html`<${Tag}>${fin('2021/22', 6)}</${Tag}>${find('f21')}
          <${Hand}>${t('no main here, so there is no output', 'مفيش main هنا، يبقى مفيش output')}</${Hand}>`),
        page(html`<${Tag}>${OURS}</${Tag}>${find('ours')}`),

        // ── written 2: trace the output ──
        page(html`<${H2}>${t('State the output: the order of things', 'اكتب الـ output: الترتيب')}</${H2}>
          <${Meth} title=${t('For every new', 'مع كل new')} items=${L([
            ['Attributes get their default values.', 'اكتب الـ attributes بقيمها الافتراضية.'],
            ['Run the <b>parent\'s</b> constructor.', 'شغّل constructor <b>الأب</b>.'],
            ['Run the body of the child\'s constructor.', 'شغّل constructor الابن.'],
            ['Go on in main. void methods run only if called.', 'وبعدها امشي سطر سطر في main. والـ void methods بتشتغل بس لو اتنادت.']])} />
          <${Cd} lines=${O.chain.pre} />
          ${say('chain')}`, t('Written 2: trace the output', 'مقالي 2: تتبع الـ output')),
        page(html`<${Tag}>${OURS}</${Tag}><${Cd} lines=${O.move.pre} />${say('move')}`),
        page(html`<${Tag}>${OURS}</${Tag}><${Cd} lines=${[...O.stat.pre, '// three objects: a, b and c']} />${say('stat')}`),
        page(html`<${Tag}>${OURS}</${Tag}><${H2}>${t('20 or 20.0?', 'هي 20 ولا 20.0؟')}</${H2}><${Cd} lines=${O.num.pre} />${say('num')}
          ${watch('Copy the text inside the quotes exactly, with its spaces, then the value.', 'انقل اللي جوه الـ quotes بالحرف وبالمسافات، وبعده القيمة.')}`),
        // ── written 3: define, with code ──
        page(html`<${H2}>${t('Two terms, 6 or 7 marks', 'مصطلحين بـ 6 أو 7 درجات')}</${H2}>
          ${p('Every final asked for <b>two</b> of these four. Every midterm asked for one term, for 4 marks.', 'كل فاينل طلب <b>اتنين</b> من الأربعة دول. وكل midterm طلب مصطلح واحد بـ 4 درجات.')}
          <${Cmp} id="def-p" cols="112px 1fr 1fr" heads=${[t('Term', 'المصطلح'), t('Finals', 'الفاينلات'), t('Its code', 'الكود بتاعه')]} rows=${[
            ['Object', '24/25 · 22/23 (2nd) · 21/22', '`Vehicle v = new Vehicle( );`'],
            ['Polymorphism', '24/25 · 22/23 (2nd) · 22/23 (1st)', t('overloading: two `getArea`', 'الـ overloading: اتنين `getArea`')],
            ['Abstraction', '23/24 · 22/23 (1st)', '`String name; int id;`'],
            ['Encapsulation', '23/24 · 21/22', t('private, with set and get', 'الـ private ومعاه set و get')]]} />
          <${Meth} title=${t('For each term', 'لكل مصطلح')} items=${L([['One sentence of the lecture.', 'جملة المحاضرة.'], ['One word more: an everyday example.', 'مثال من الحياة في كلمتين.'], ['A short class with main, and what it prints.', 'الكود: class صغير فيه main، والناتج بتاعه.']])} />`, t('Written 3: define, with code', 'مقالي 3: عرّف ومعاه كود')),
        page(html`<${Ans} id="a-obj" src="Final 2024/25 · 7 marks" q="Define an object and polymorphism in object oriented programming, give Java code examples." pts=${[
            ['<b>Object</b>: an instance of a class. It has its own copy of the attributes and can use the methods of the class.', 'الـ <b>object</b>: نسخة من الـ class. ليه نسخته من الـ attributes، ويقدر يستخدم الـ methods.'],
            ['Its code: `Vehicle v = new Vehicle( );` then `v.serial = 3273;`', 'الكود بتاعه: `Vehicle v = new Vehicle( );` وبعده `v.serial = 3273;`'],
            ['<b>Polymorphism</b>: the ability of two different objects to respond to the same request message in their own unique way.', 'الـ <b>polymorphism</b>: قدرة اتنين objects مختلفين يردوا على نفس الطلب، كل واحد بطريقته.'],
            ['Example: <b>method overloading</b>. The code is on the next page.', 'المثال: <b>method overloading</b>. والكود في الصفحة الجاية.']]} />
          ${watch('No code, half an answer. The question says "give code examples".', 'من غير كود تبقى نص إجابة. السؤال كاتب "give code examples".')}`),
        page(html`<${Tag}>${t('Polymorphism · 3 finals', 'الـ polymorphism · 3 فاينلات')}</${Tag}>${gap('poly')}`),
        page(html`<${Ans} id="a-enc" src="Final 2023/24 · 7 marks" q="Define abstraction and encapsulation in object oriented programming, give code examples." pts=${[
            ['<b>Abstraction</b>: filtering out the extraneous properties of objects, so only what the program needs is left.', 'الـ <b>abstraction</b>: نشيل الخصائص الزيادة من الـ objects، ونسيب اللي البرنامج محتاجه.'],
            ['Its code: `class Student { String name; int id; double GPA; }` No eye color, no favorite food.', 'الكود بتاعه: `class Student { String name; int id; double GPA; }` من غير لون العين ولا الأكلة المفضلة.'],
            ['<b>Encapsulation</b>: no direct access is given to the data. It is hidden, and the class protects it.', 'الـ <b>encapsulation</b>: مفيش وصول مباشر للداتا. هي متخبية والـ class بيحميها.'],
            ['Its code: a `private` attribute, with public set and get methods. Next page.', 'الكود بتاعه: attribute نوعه `private` ومعاه set و get نوعهم public. الصفحة الجاية.']]} />
          ${watch('`student1.GPA = 3;` is <b>not</b> abstraction. Declaring the needed attributes is.', 'السطر `student1.GPA = 3;` <b>مش</b> abstraction. تعريف الـ attributes المطلوبة هو اللي abstraction.')}`),
        page(html`<${Tag}>${t('Encapsulation · 2 finals', 'الـ encapsulation · فاينلين')}</${Tag}>${gap('encap')}`),
        page(html`<${Tag}>${t('Midterm 2022/23 C · 4 marks', 'ميدتيرم 2022/23 نموذج C · 4 درجات')}</${Tag}>
          ${p('<b>Aggregation</b>: a weak association; both objects can exist independently. Prove it: delete the team.', 'الـ <b>aggregation</b>: علاقة ضعيفة، وكل object يقدر يعيش لوحده. والإثبات: امسح الفريق.')}${gap('agg')}`),

        // ── written 4: events, types of inheritance, overriding ──
        page(html`<${Ans} id="a-ev" src="Final 2023/24 · 7 marks" q="What is an event? State the basic steps required to handle an event showing code statements in java." pts=${[
            ['<b>Event</b>: an action done by the user which needs a response from the running application, such as a mouse click.', 'الـ <b>event</b>: حاجة المستخدم بيعملها ومحتاجة رد من البرنامج، زي ضغطة الماوس.'],
            ['<b>Implement</b> the appropriate interface: `implements ActionListener`', 'الخطوة الأولى <b>implement</b> للـ interface المناسب: `implements ActionListener`'],
            ['<b>Override ALL</b> its methods: `public void actionPerformed(ActionEvent e) { }`', 'الخطوة التانية <b>override لكل</b> الـ methods، ودي منهم: `public void actionPerformed(ActionEvent e) { }`'],
            ['<b>Add the listener</b> to the component: `button1.addActionListener(this);`', 'الخطوة التالتة <b>ضيف الـ listener</b> للزرار: `button1.addActionListener(this);`']]} />
          ${p('It also came in 22/23, first term, for 5 marks: "Write java code example for each step".', 'وجه كمان في <bdi dir="ltr">22/23</bdi> الترم الأول بـ 5 درجات، وطلب كود لكل خطوة.')}`, t('Written 4: the essays', 'مقالي 4: المقالات')),
        page(html`<${Tag}>${t('The event steps in one class', 'خطوات الـ event في class واحد')}</${Tag}>${gap('event', t('two import lines go on top: java.awt.* and java.awt.event.*', 'فوقهم سطرين import وهما java.awt.* و java.awt.event.*'))}`),
        page(html`<${Ans} id="a-inh" src="Final 2024/25 · 7 marks" q="Describe types of inheritance. Write code examples in Java." pts=${[
            ['<b>Single</b>: a class extends only one class.', 'النوع <b>single</b>: الـ class بيعمل extends لـ class واحد بس.'],
            ['`class Test extends Parent { }`', 'الكود: `class Test extends Parent { }`'],
            ['<b>Multiple</b>: a class extends only one class and implements one or more interfaces.', 'النوع <b>multiple</b> بيعمل extends لـ class واحد، ومعاه implements لـ interface أو أكتر.'],
            ['`class Test extends Parent implements ActionListener`', 'الكود: `class Test extends Parent implements ActionListener`'],
            ['One extra line: the course book also lists multilevel and hierarchical.', 'سطر زيادة: كتاب المادة ذاكر كمان multilevel و hierarchical.']]} />
          ${watch('Java never allows `extends A, B`. Two parents come only through interfaces.', 'الـ Java عمرها ما بتقبل `extends A, B`. الأب التاني بييجي عن طريق interface بس.')}`),
        page(html`<${Tag}>${t('Multiple inheritance, complete', 'الـ multiple inheritance كاملة')}</${Tag}>${gap('multi')}`),
        page(html`<${Ask} src="Final 2022/23, second term · 6 marks" q="Define, with java code examples, method overriding." />
          ${p('Two methods in <b>parent and child</b>, with the same name, the same parameters and the same return type.', 'اتنين methods في <b>الأب والابن</b>، بنفس الاسم ونفس الـ parameters ونفس الـ return type.')}
          ${gap('over', t('then add: access not narrower, final never', 'وزوّد: الـ access مش أضيق، والـ final ممنوع'))}`),

        // ── written 5: write a class ──
        page(html`<${H2}>${t('The class program', 'برنامج الـ class')}</${H2}>
          <${Meth} title=${t('Turn each phrase into a line', 'كل جملة بتبقى سطر')} items=${L([
            ['"should have a name (string)": <b>an attribute</b>. String has a capital S.', 'جملة "should have a name": <b>attribute</b>. والـ String أولها S كابيتال.'],
            ['"calculated by a method called": <b>a method that returns</b>, with parameters.', 'جملة "calculated by a method called": <b>method بترجّع قيمة</b> وليها parameters.'],
            ['"default constructor": <b>no parameters</b>, no void.', 'جملة "default constructor": <b>من غير parameters</b> ومن غير void.'],
            ['"receives a parameter": `name = s;`, the attribute on the left.', 'جملة "receives a parameter": `name = s;` والـ attribute على الشمال.'],
            ['"create two objects": two lines with new in <b>main</b>.', 'جملة "create two objects": سطرين new جوه <b>main</b>.']])} />
          <${Talk} who="compiler">${X('Every midterm had this story in it. Only the name of the class changed.', 'كل midterm كان فيه القصة دي. اللي بيتغير اسم الـ class بس.')}</${Talk}>`, t('Written 5: write a class', 'مقالي 5: اكتب class')),
        page(html`<${H2}>${t('Five midterms, one program', 'خمس midterms وبرنامج واحد')}</${H2}>
          ${p('6 marks each time. Say the method body before you uncover it.', 'كل مرة 6 درجات. قول الـ method فيها إيه قبل ما تكشف.')}
          <${Cmp} id="mid5" cols="96px 1fr 1fr" heads=${['Midterm', t('Class', 'الـ class'), t('The method body', 'جوه الـ method')]} rows=${[
            ['23/24 A', 'Student', '`return h / n;`'], ['23/24 B', 'Books', '`return price + d;`'], ['22/23 A', 'Car', '`return s / t;`'], ['22/23 B', 'Student', '`return total / n;`'], ['22/23 C', t('Employee, Manager', 'الـ Employee والـ Manager'), '`return h * r;`']]} />
          ${watch('Make the parameters <b>double</b>. With int, 18 / 5 loses its fraction: 3.0 and not 3.6.', 'خلّي الـ parameters نوعها <b>double</b>. مع int، قسمة 18 على 5 بتضيّع الكسر: 3.0 مش 3.6.')}`),
        page(html`<${Tag}>${t('Midterm 2023/24 A · 6 marks', 'ميدتيرم 2023/24 نموذج A · 6 درجات')}</${Tag}>${gap('student')}`),
        page(html`<${Tag}>${t('Midterm 2022/23 C · 6 marks', 'ميدتيرم 2022/23 نموذج C · 6 درجات')}</${Tag}>
          ${p('A parent Employee, and a child Manager whose constructor receives the department.', 'أب اسمه Employee، وابن اسمه Manager والـ constructor بتاعه بياخد الـ department.')}${gap('emp')}`),
        page(html`<${Tag}>${fin('2021/22', 6)}</${Tag}>${p('getRectArea must be <b>protected</b>, volume <b>private</b>. The child is called <b>3DShape</b>, but a Java name cannot start with a digit: write another and say why. We call <code>getRectArea(4, 5)</code>.', 'الـ getRectArea لازم <b>protected</b>، والـ volume لازم <b>private</b>. والورقة مسمية الابن <b>3DShape</b>، واسم في Java ماينفعش يبدأ برقم: اكتب اسم تاني وقول ليه. والناتج بتاع <code>getRectArea(4, 5)</code>.')}${gap('shapes')}`),
        page(html`<${Tag}>${fin('2021/22', 6)}</${Tag}><${H2}>${t('And draw it', 'وارسمه')}</${H2}><${Signs} id="u-shapes" d=${D.shapes} />
          <${Hand}>${t('three parts in each box: name, attributes, methods', 'تلات أجزاء في كل مربع: الاسم والـ attributes والـ methods')}</${Hand}>`),
        page(html`<${Tag}>${OURS}</${Tag}><${H2}>${t('Now with an interface', 'ودلوقتي مع interface')}</${H2}>${gap('iface')}`),
        // ── written 6: use case ──
        page(html`<${H2}>${t('From a story to a drawing', 'من قصة لرسمة')}</${H2}>
          <${Meth} title=${t('Five moves', 'خمس خطوات')} items=${L([
            ['Underline <b>who</b> acts: these are the actors, outside the box.', 'حط خط تحت <b>مين</b> بيعمل: دول الـ actors، وبره المربع.'],
            ['Circle each <b>verb</b> after "is able to": one oval each.', 'علّم على كل <b>فعل</b> بعد "is able to": كل واحد بدايرة.'],
            ['Draw the box and write the name of the system.', 'ارسم المربع واكتب اسم الـ system.'],
            ['A verb in <b>both</b> lists is drawn <b>once</b>, in the middle, with two lines.', 'الفعل اللي عند <b>الاتنين</b> يترسم <b>مرة واحدة</b> في النص، وليه خطين.'],
            ['Count: every verb of the story has a line.', 'عدّ: كل فعل في القصة ليه خط.']])} />
          <${Box} kind="exam"><${Kn} items=${L([['<b>"What does it generally describe?"</b> What the system does without how, and the external actors.', 'سؤال <b>"What does it generally describe?"</b>: الـ system بيعمل إيه من غير إزاي، والـ external actors.']])} /></${Box}>`, t('Written 6: the use case diagram', 'مقالي 6: الـ use case diagram')),
        page(html`<${Tag}>${t('Finals 2024/25 and 2022/23', 'فاينل 2024/25 و 2022/23')}</${Tag}><${H2}>${t('Whose case is it?', 'الحالة دي بتاعة مين؟')}</${H2}>
          <${Sort} id="s-shop" bins=${[['C', 'Customer'], ['B', 'Both'], ['S', 'Salesperson']]} items=${[['Create account', 0], ['Verify payment', 2], ['View cart', 1], ['Choose payment method', 0], ['Receive orders', 2], ['View order status', 1], ['Send order to warehouse', 2]]} />`),
        page(html`<${Tag}>${t('Online shopping · 7 and 6 marks', 'التسوق أونلاين · 7 و 6 درجات')}</${Tag}><${UStep} id="uc-shop" d=${UC.shop} />`),
        page(html`<${Tag}>${t('Library · 2023/24 (7), 2021/22 (6)', 'المكتبة · 2023/24 (7)، 2021/22 (6)')}</${Tag}><${UStep} id="uc-lib" d=${UC.lib} />
          ${watch('"photocopy books" and "photocopy books <b>for clients</b>" are one oval.', 'الـ photocopy عند الـ client وعند الـ librarian دايرة واحدة، مش اتنين.')}`),
        page(html`<${Tag}>${t('Attendance · 2022/23, second term (5)', 'الحضور · 2022/23 الترم التاني (5)')}</${Tag}><${UStep} id="uc-att" d=${UC.att} />
          ${p('The paper gives login to the student only. Draw what is written.', 'الورقة كاتبة الـ login عند الـ student بس. ارسم اللي مكتوب.')}`),

        // ── written 7: sequence and communication ──
        page(html`<${H2}>${t('Sequence to communication', 'من sequence لـ communication')}</${H2}>
          <${Meth} title=${t('The recipe', 'الطريقة')} items=${L([
            ['<b>Number</b> the arrows on the question, from top to bottom.', '<b>رقّم</b> الأسهم على السؤال من فوق لتحت.'],
            ['Draw each object <b>once</b>, with its `::` name.', 'ارسم كل object <b>مرة واحدة</b> باسمه وعلامة `::`.'],
            ['One <b>line</b> between two objects that talk, even if they talk five times.', '<b>خط</b> واحد بين كل اتنين بيتكلموا، حتى لو خمس مرات.'],
            ['Write `number: message( )` on the line, with a small arrow to the receiver.', 'اكتب `number: message( )‎` على الخط، ومعاها سهم صغير ناحية اللي بيستقبل.'],
            ['Count: as many numbers as arrows.', 'عدّ: الأرقام قد الأسهم بالظبط.']])} />
          <${Two} a=${[t('The other way', 'الطريق العكسي'), t('The numbers give the order from top to bottom.', 'الأرقام هي الترتيب من فوق لتحت.')]} b=${[t('No talk, no line', 'مفيش كلام يبقى مفيش خط'), t('Two objects with no message are not joined.', 'اتنين مفيش بينهم رسالة مايتوصلوش.')]} />`, t('Written 7: sequence and communication', 'مقالي 7: الـ sequence والـ communication')),
        page(html`<${Tag}>${fin('2024/25', 7)}</${Tag}><${S2C} id="sq-f24" d=${SQ.f24} />`),
        page(html`<${Tag}>${fin('2023/24', 7)}</${Tag}><${Number_} id="n-f23" d=${SQ.f23} order=${[4, 0, 5, 2, 1, 3]} />
          <${Hand}>${t('tap until each message has its number', 'دوس لحد ما كل رسالة تاخد رقمها')}</${Hand}>`),
        page(html`<${Tag}>${fin('2023/24', 7)}</${Tag}><${S2C} id="sq-f23" d=${SQ.f23} />
          <${Hand}>${t('Manager and Order never talk: no line', 'الـ Manager والـ Order مابيتكلموش: مفيش خط')}</${Hand}>`),
        page(html`<${Tag}>${fin('2022/23', 4, 2)}</${Tag}><${S2C} id="sq-f22b" d=${SQ.f22b} />`),
        page(html`<${Tag}>${fin('2022/23', 3, 1)}</${Tag}>${p('The reverse: numbers given, draw the sequence.', 'العكس: الأرقام موجودة، وارسم الـ sequence.')}<${C2S} id="sq-f22a" d=${SQ.f22a} />`),
        page(html`<${Tag}>${fin('2021/22', 6)}</${Tag}><${S2C} id="sq-f21" d=${SQ.f21} />`),
        page(html`<${Ans} id="a-act" src="Final 2023/24 · part of 7 marks" q="State the benefits of the activity diagram in UML?" pts=${[
            ['Define locations of possible errors and how to handle them.', 'بيحدد أماكن الأخطاء المحتملة وإزاي نتعامل معاها.'],
            ['Define participants of the system and the responsibilities of each.', 'بيحدد المشاركين في الـ system ومسؤولية كل واحد.'],
            ['Define the functions of each participant, to be implemented in code.', 'بيحدد الـ functions بتاعة كل مشارك، عشان تتكتب كود.']]} />
          <${Hand}>${t('errors, participants, functions', 'أخطاء، ومشاركين، و functions')}</${Hand}>
          ${watch('Read the end of question e. This small part hides after the drawing, and people miss it.', 'اقرا آخر سؤال e. الجزء الصغير ده مستخبي بعد الرسمة، وناس كتير بتنساه.')}`),
        page(html`<${H2}>${t('Six diagrams, six jobs', 'ست رسومات وست شغلانات')}</${H2}>
          <${Match} id="m-uml" left=${['Use case diagram', 'Use case scenario', 'Activity diagram', 'Sequence diagram', 'Communication', 'Class diagram']} right=${L([['Numbered messages', 'رسايل مترقمة'], ['Signs + - #', 'العلامات + - #'], ['Header, steps, footer', 'تلات أجزاء: header و steps و footer'], ['Vertical lanes', 'أعمدة (lanes)'], ['What, without how', 'إيه، من غير إزاي'], ['Order over time', 'ترتيب بالوقت']])} answer=${[4, 2, 3, 5, 0, 1]} />`),
        // ── showdowns ──
        page(html`<${Fireside} sub=${t('Lecture 3 meets Lecture 4', 'محاضرة 3 قابلت محاضرة 4')} />
          <${Chat} names=${['Overloading', 'Overriding']} lines=${A ? [
            [0, 'أنا بعيش جوه <b>class واحد</b>.'], [1, 'وأنا محتاج <b>أب وابن</b>.'],
            [0, 'الـ parameters عندي لازم تختلف.'], [1, 'وعندي لازم تفضل زي ما هي بالظبط.'],
            [0, 'الـ final method؟ عادي عندي.'], [1, 'عندي أنا بتقفل الباب.'],
            [0, 'ولما يسألوا عن الـ polymorphism بيكتبوا اسمي.'], [1, 'والـ 6 درجات بتوع <bdi dir="ltr">22/23</bdi> كانوا عليّا.']]
            : [[0, 'I live inside <b>one class</b>.'], [1, 'I need <b>a parent and a child</b>.'],
              [0, 'My parameters must differ.'], [1, 'Mine must stay exactly the same.'],
              [0, 'A final method? Fine with me.'], [1, 'For me it locks the door.'],
              [0, 'Asked about polymorphism, they write my name.'], [1, 'The 6 marks of 22/23 were about me.']]} />`, t('Showdowns', 'مواجهات')),
        page(html`<${Fireside} sub=${t('Lecture 5 meets Lecture 6', 'محاضرة 5 قابلت محاضرة 6')} />
          <${Chat} names=${['private', 'static']} lines=${A ? [
            [0, 'أنا بسأل: <b>مين يشوف</b>؟'], [1, 'وأنا بسأل: <b>كام نسخة</b>؟'],
            [0, 'محدش بره الـ class بتاعي يلمسني.'], [1, 'أنا نسخة واحدة لكل الـ objects.'],
            [0, 'لو حطوني قدام class يبقى غلط.'], [1, 'وأنا كمان! جت في فاينل <bdi dir="ltr">24/25</bdi>.'],
            [0, 'يعني إحنا الاتنين للحاجات اللي <b>جوه</b> الـ class.'], [1, 'اتفقنا.']]
            : [[0, 'I ask: <b>who may look</b>?'], [1, 'I ask: <b>how many copies</b>?'],
              [0, 'Nobody outside my class touches me.'], [1, 'I am one copy for all the objects.'],
              [0, 'Put me before a class and it is an error.'], [1, 'Me too! It came in the final of 24/25.'],
              [0, 'So we are both for what is <b>inside</b> a class.'], [1, 'Agreed.']]} />`),
        page(html`<${Fireside} sub=${t('Lecture 4 meets Lecture 7', 'محاضرة 4 قابلت محاضرة 7')} />
          <${Chat} names=${['extends', 'implements']} lines=${A ? [
            [0, 'أنا بجيب <b>class</b> جاهز بالكود بتاعه.'], [1, 'وأنا بجيب <b>interface</b>: أسماء من غير body.'],
            [0, 'بتغيّر معايا اللي إنت عايزه بس.'], [1, 'ومعايا لازم تكتب <b>كل</b> الـ methods.'],
            [0, 'مسموحلي بواحد بس.'], [1, 'وأنا بأي عدد، وبينهم فاصلة.'],
            [0, 'لوحدي اسمي single.'], [1, 'ومعايا بنبقى multiple.']]
            : [[0, 'I bring a <b>class</b>, ready with its code.'], [1, 'I bring an <b>interface</b>: names with no body.'],
              [0, 'With me you change only what you want.'], [1, 'With me you write <b>ALL</b> the methods.'],
              [0, 'I am allowed only one.'], [1, 'I take any number, with commas.'],
              [0, 'Alone, I am single.'], [1, 'Add me, and we are multiple.']]} />`),
        page(html`<${H2}>${t('Who am I?', 'أنا مين؟')}</${H2}>${p('Seven voices from seven lectures.', 'سبع أصوات من سبع محاضرات.')}
          <${Match} id="who" left=${['object', 'constructor', 'super( )', 'default', 'final class', 'footer', 'lifeline']}
            right=${L([['I have no keyword of my own', 'أنا ماليش كلمة تتكتب'], ['I compile, but have no children', 'بعمل compile بس ماليش أبناء'], ['I hang under a box, over time', 'أنا نازل من المربع مع الوقت'], ['I am made with new', 'بتعمل بكلمة new'], ['I hold the pre- and postconditions', 'شايل الـ preconditions والـ postconditions'], ['I call the parent, on line one', 'بنادي الأب من أول سطر'], ['void turns me into a stranger', 'كلمة void بتخليني حد تاني']])} answer=${[3, 6, 5, 0, 1, 4, 2]} />`),

        // ── the exam corner: the doctors' questions as they came ──
        page(html`<${Tag}>${t('Exam corner 1', 'ركن الامتحان 1')}</${Tag}>${qk('x1', [/class Cars and class Engine/, /communicate is called/, /Weak dependency/])}`, t('The exam corner', 'ركن الامتحان')),
        page(html`<${Tag}>${t('Exam corner 2', 'ركن الامتحان 2')}</${Tag}>${qk('x2', [/with a void return type, this is called/, /int mine\( \) can be overloaded/, /Constructors cannot be:/])}`),
        page(html`<${Tag}>${t('Exam corner 3', 'ركن الامتحان 3')}</${Tag}>${qk('x3', [/Two methods with the same name and different parameters defined in parent/, /protected class Person/])}`),
        page(html`<${Tag}>${t('Exam corner 4', 'ركن الامتحان 4')}</${Tag}>${qk('x4', [/int mine\( \) of the parent/, /Exam 2021.*final int x; \?/])}`),
        page(html`<${Tag}>${t('Exam corner 5', 'ركن الامتحان 5')}</${Tag}>${qk('x5', [/show or hide a frame/, /get the name of the pressed button/, /register a mouse listener/])}`),
        page(html`<${Tag}>${t('Exam corner 6', 'ركن الامتحان 6')}</${Tag}>${qk('x6', [/Activity diagram defines/, /detailed steps of each case/])}`),
        page(html`<${Tag}>${t('Exam corner 7 · true or false', 'ركن الامتحان 7 · صح وغلط')}</${Tag}>${tf('x7', [/does not return a value, but it returns/, /with only header/, /final attributes must be initialized/, /actor and area can be the same/, /order of diagrams is not important/])}`),
        page(html`<${Tag}>${t('Exam corner 8 · true or false', 'ركن الامتحان 8 · صح وغلط')}</${Tag}>${tf('x8', [/no need to call the constructor/, /Classes can never be final/, /same name and parameters defined in the same class/, /extended for multiple inheritance/])}
          ${watch('ALL, never, only, must: test the sentence with one counterexample.', 'كلمات ALL و never و only و must: جرّب مثال واحد يكسر الجملة.')}`),
        // ── the mock: ours, in the shape of the 60-mark finals ──
        page(html`<${H2}>${t('A full mock, 60 marks', 'فاينل كامل من 60')}</${H2}>
          ${p('Ours, in the shape of the newest finals. Take 120 minutes and a sheet of paper. Every answer is one tap away, so write first.', 'من عندنا، وبنفس شكل أحدث الفاينلات. خد 120 دقيقة وورقة. كل إجابة على بعد دوسة، فاكتب الأول.')}
          <div className="hf-oopF-plan hf-in">${[['10', '10 multiple choice', '10 اختيارات'], ['10', '10 true or false', '10 صح وغلط'], ['12', 'Errors, output, class diagram', 'أخطاء و output و class diagram'], ['7', 'Define two terms, with code', 'عرّف مصطلحين ومعاهم كود'], ['7', 'Overriding, with all its ways', 'الـ overriding بكل طرقه'], ['7', 'A use case diagram', 'ارسم use case diagram'], ['7', 'Sequence to communication', 'من sequence لـ communication']].map((x, i) => html`<div key=${i}><b className="m" dir="ltr">${x[0]}</b><p>${x[A ? 2 : 1]}</p></div>`)}</div>
          <${Hand}>${t('the number is the marks', 'الرقم هو الدرجة')}</${Hand}>`, MOCK),
        page(html`<${Tag}>${t('Mock · choose, 1 to 3', 'التجريبي · اختيارات 1 لـ 3')}</${Tag}>${own('k1', [
          ['A House object and its Room objects: delete the house and the rooms are gone. This is', ['aggregation', 'composition', 'abstraction', 'overloading'], 1, ['Aggregation parts survive alone.', 'Right: a strong, part-of relation.', 'Abstraction chooses the needed attributes.', 'Overloading is about methods.'], ['أجزاء الـ aggregation بتعيش لوحدها.', 'صح: علاقة قوية من نوع part-of.', 'الـ abstraction هو اختيار الـ attributes المطلوبة.', 'الـ overloading بتاع methods.']],
          ['The method `void print(int n)` is overloaded by', ['`int print(int n)`', '`void print(int k)`', '`void print(String s)`', '`void Print(int n)`'], 2, ['The return type alone is not enough.', 'A new parameter name changes nothing.', 'Right: same name, another type.', 'Capital P makes another name.'], ['الـ return type لوحده مش كفاية.', 'اسم الـ parameter لوحده مابيغيرش حاجة.', 'صح: نفس الاسم ونوع مختلف.', 'حرف P الكابيتال بيعمل اسم تاني.']],
          ['`int count;` is an attribute nobody set. Printing it from an object shows', ['null', '0.0', 'an error', '0'], 3, ['null is for a String or another object.', '0.0 is for a double.', 'Attributes get default values.', 'Right: the default of int is 0.'], ['الـ null للـ String أو أي object.', 'الـ 0.0 للـ double.', 'الـ attributes بتاخد قيم افتراضية.', 'صح: الـ int قيمته الافتراضية 0.']]])}`),
        page(html`<${Tag}>${t('Mock · choose, 4 to 6', 'التجريبي · اختيارات 4 لـ 6')}</${Tag}>${own('k2', [
          ['Class Cat, in package P2, extends Pet from package P1. From the members of Pet it can use', ['private and public', 'public only', 'protected and public', 'default and public'], 2, ['private stays in its own class.', 'protected is open for a child too.', 'Right: both are open for a child in another package.', 'default stops at the package.'], ['الـ private بيفضل جوه الـ class بتاعه.', 'الـ protected كمان مفتوح للابن.', 'صح: الاتنين مفتوحين للابن في package تانية.', 'الـ default آخره الـ package.']],
          ['A parent has `protected void go( )`. The child may write', ['`void go( )`', '`public void go( )`', '`private void go( )`', '`static void go( )`'], 1, ['No word means default, which is narrower.', 'Right: public is wider than protected.', 'private is the narrowest.', 'A static method cannot override a non static one.'], ['من غير كلمة يبقى default، وده أضيق.', 'صح: الـ public أوسع من الـ protected.', 'الـ private هو الأضيق.', 'الـ static مابتعملش override لواحدة مش static.']],
          ['Which line gives multiple inheritance in Java?', ['`class A extends B, C`', '`class A extends B`', '`class A implements B extends C`', '`class A extends B implements C`'], 3, ['Two classes after extends is an error.', 'This one is single.', 'The order is wrong: extends comes first.', 'Right: one class and one interface.'], ['اتنين classes بعد extends غلط.', 'ده single.', 'الترتيب غلط: extends الأول.', 'صح: أب واحد ومعاه interface.']]])}`),
        page(html`${own('k3', [
          ['`f.setBounds(0, 0, 500, 400);` gives', ['color and font', 'place and size', 'show or hide', 'title'], 1, ['Not its job.', 'Right: x, y, width, height.', 'That is setVisible.', 'That is setTitle.'], ['مش شغلتها.', 'صح: المكان والعرض والارتفاع.', 'دي setVisible.', 'دي setTitle.']],
          ['The header of a scenario holds', ['pre-conditions', 'numbered steps', 'actor and area', 'assumptions'], 2, ['They are in the footer.', 'They are in the steps part.', 'Right.', 'They are in the footer.'], ['دي في الـ footer.', 'دي في جزء الـ steps.', 'صح.', 'دي في الـ footer.']],
          ['The sign `#` in a class diagram means', ['private', 'protected', 'default', 'static'], 1, ['private is a minus.', 'Right.', 'default has no sign.', 'It is not one of the three signs.'], ['الـ private علامته ناقص.', 'صح.', 'الـ default مالوش علامة.', 'مش من التلات علامات.']],
          ['In a communication diagram the order of messages is shown by', ['numbers', 'lifelines', 'lanes', 'triangles'], 0, ['Right.', 'Lifelines are in the sequence diagram.', 'Lanes are in the activity diagram.', 'Triangles are for inheritance.'], ['صح.', 'الـ lifelines في الـ sequence diagram.', 'الـ lanes في الـ activity diagram.', 'المثلثات للـ inheritance.']]])}`),
        page(html`<${Tag}>${t('Mock · true or false, 1 to 5', 'التجريبي · صح وغلط 1 لـ 5')}</${Tag}>${ownTf('k4', [
          ['A class with no constructor written cannot create objects', false, 'Java makes an empty constructor when you write none.', 'الـ Java بتعمل constructor فاضي لو ماكتبتش ولا واحد.'],
          ['Private members of the parent are not accessible in the child', true, 'private is seen only inside its own class.', 'الـ private بيتشاف جوه الـ class بتاعه بس.'],
          ['One static attribute has a copy in each object', false, 'It has one memory location shared by all the objects.', 'ليه مكان واحد في الـ memory مشترك بين كل الـ objects.'],
          ['A child class can extend a final class if both are in one package', false, 'A final class cannot be inherited anywhere.', 'الـ final class ماينفعش يتورث في أي مكان.'],
          ['An object of a child class can use a public method of its parent', true, 'Public methods are inherited.', 'الـ public methods بتتورث.']])}`),
        page(html`<${Tag}>${t('Mock · true or false, 6 to 10', 'التجريبي · صح وغلط 6 لـ 10')}</${Tag}>${ownTf('k5', [
          ['The listener is added to the component that responds to the user', true, 'This is step 3: `b1.addActionListener(this);`', 'دي الخطوة التالتة: `b1.addActionListener(this);`'],
          ['An interface method is written with a complete body in the interface', false, 'In the course, interface methods have no body.', 'في المادة، الـ methods في الـ interface من غير body.'],
          ['The use case diagram shows how each case is done', false, 'It shows what, without how. The scenario gives the steps.', 'بيوضح إيه من غير إزاي. الخطوات في الـ scenario.'],
          ['In a sequence diagram, a lower arrow happens later', true, 'Time goes from top to bottom.', 'الوقت ماشي من فوق لتحت.'],
          ['A communication diagram draws an object again for each message', false, 'Each object is drawn once.', 'كل object بيترسم مرة واحدة.']])}`),
        page(html`<${Tag}>${t('Mock · errors and output, 12 marks', 'التجريبي · الأخطاء والـ output، 12 درجة')}</${Tag}>${find('mock')}`),
        page(html`<${Tag}>${t('Mock · its class diagram', 'التجريبي · الـ class diagram')}</${Tag}><${Signs} id="u-mock" d=${D.mock} />
          ${p('This is the code after correction: name is public, print is public in both.', 'ده الكود بعد التصحيح: الـ name بقى public، والـ print بقت public في الاتنين.')}`),
        page(html`<${Ans} id="a-mk1" src="Mock (ours) · 7 marks" q="Define an object and abstraction in object oriented programming, give Java code examples." pts=${[
            ['<b>Object</b>: an instance of a class, with its own copy of the attributes.', 'الـ <b>object</b>: نسخة من الـ class، وليه نسخته من الـ attributes.'],
            ['`Book b = new Book( );` then `b.title = "Java";`', 'الكود: `Book b = new Book( );` وبعده `b.title = "Java";`'],
            ['<b>Abstraction</b>: filtering out the extraneous properties, leaving what the program needs.', 'الـ <b>abstraction</b>: نشيل الخصائص الزيادة ونسيب اللي البرنامج محتاجه.'],
            ['`class Book { String title; double price; }` The weight of the paper is not needed.', 'الكود: `class Book { String title; double price; }` ووزن الورق مش محتاجينه.']]} />
          <${Hand}>${t('both are a sentence and a short code', 'الاتنين جملة وكود صغير')}</${Hand}>`),
        page(html`<${Ans} id="a-mk2" src="Mock (ours) · 7 marks" q="Define method overriding. State all ways to override: protected int size( )" pts=${[
            ['The child redefines a method of its parent: same name, same parameters, same return type.', 'الابن بيعيد كتابة method عند الأب: نفس الاسم والـ parameters والـ return type.'],
            ['Way 1: `protected int size( ) { return 1; }`', 'الطريقة الأولى: `protected int size( ) { return 1; }`'],
            ['Way 2: `public int size( ) { return 1; }`', 'الطريقة التانية: `public int size( ) { return 1; }`'],
            ['Not default and not private: they are narrower.', 'مش default ومش private: الاتنين أضيق.'],
            ['A final method is never overridden. A static one only by a static one.', 'الـ final method مابيتعملهاش override. والـ static بـ static بس.']]} />`),
        page(html`<${Ask} src="Mock (ours) · 7 marks" q="In a clinic system, a patient is able to book an appointment, cancel an appointment, view a prescription and pay the fee. A doctor is able to write a prescription, view appointments and view the prescription of a patient. The bank receives the fee payment. Draw the use case diagram." />
          <${Shut} id="sh-uc" label=${[t('Show the diagram', 'اعرض الرسمة'), t('Hide it', 'خبّيها')]}><${UCase} d=${UC.mock} step=${3} /></${Shut}>
          <${Hand}>${t('three actors: the bank stands outside too', 'تلاتة actors: البنك كمان واقف بره')}</${Hand}>`),
        page(html`<${Tag}>${t('Mock · sequence to communication, 7', 'التجريبي · من sequence لـ communication، 7')}</${Tag}><${S2C} id="sq-mock" d=${SQ.mock} />`),

        // ── exam day ──
        page(html`<${H2}>${t('Exam day: 120 minutes', 'يوم الامتحان: 120 دقيقة')}</${H2}>
          ${p('Our plan for a paper of 60 marks: about 2 minutes a mark, less for the short ones.', 'خطة من عندنا لورقة من 60: حوالي دقيقتين للدرجة، وأقل للقصير.')}
          <div className="hf-oopF-plan hf-in">${[
            ["5'", 'Read it all. Number the arrows of the sequence question.', 'اقرا الورقة كلها، ورقّم أسهم سؤال الـ sequence.'],
            ["20'", 'Question One: a minute for each of the 20.', 'السؤال الأول: دقيقة لكل واحد من الـ 20.'],
            ["30'", 'Errors: a table, the output, the diagram.', 'الأخطاء: جدول و output ورسمة.'],
            ["26'", 'The two drawings: 13 each, with a ruler.', 'الرسمتين: 13 دقيقة لكل واحدة، وبالمسطرة.'],
            ["28'", 'The definitions and the essay: sentence, then code.', 'التعريفات والمقال: جملة وبعدها كود.'],
            ["11'", 'Check: void, capital letters, every arrow, every line.', 'راجع: void والحروف الكابيتال وكل سهم وكل خط.']
          ].map((x, i) => html`<div key=${i}><b className="m" dir="ltr">${x[0]}</b><p>${T(x[A ? 2 : 1])}</p></div>`)}</div>
          ${watch('Do not "correct" legal lines: a void method with the class name, a static attribute, a default member in the same package.', 'ماتصلّحش سطور سليمة: method بـ void واسم الـ class، أو static attribute، أو default في نفس الـ package.')}`, t('Exam day', 'يوم الامتحان')),
        page(html`<${H2}>${t('Marks people lose', 'درجات بتضيع')}</${H2}>
          <${Kn} items=${L([
            ['The error is written, the <b>reason</b> is not. The question says justify.', 'الغلطة مكتوبة و <b>السبب</b> لأ. السؤال كاتب justify.'],
            ['`20` for a double. Java prints `20.0`.', 'كتابة `20` للـ double. والـ Java بتطبع `20.0`.'],
            ['`string`, `Class`, `system`: capitals matter.', 'كلمات زي `string` و `Class` و `system`: الكابيتال بيفرق.'],
            ['`new Bird;` without the parentheses.', 'سطر `new Bird;` من غير أقواس.'],
            ['A triangle between two classes with no `extends`.', 'مثلث بين اتنين classes مفيش بينهم `extends`.'],
            ['A shared use case drawn twice.', 'حالة مشتركة مرسومة مرتين.'],
            ['Messages without numbers in the communication diagram.', 'رسايل من غير أرقام في الـ communication diagram.'],
            ['A definition with no code example.', 'تعريف من غير كود.'],
            ['Interface methods without `public` in the class.', 'الـ methods بتاعة الـ interface من غير `public` في الـ class.']])} />`),
        page(html`<${Bullets} items=${L([
          ['Class: attributes <b>and</b> methods. Object: an instance, made with new and ( ).', 'الـ class فيه attributes <b>و</b> methods. والـ object نسخة منه بـ new وأقواس.'],
          ['Abstraction selects, encapsulation protects, inheritance reuses, polymorphism answers in its own way.', 'الـ abstraction بيختار، والـ encapsulation بيحمي، والـ inheritance بيعيد الاستخدام، والـ polymorphism كل واحد بطريقته.'],
          ['Composition: strong. Aggregation: weak.', 'الـ composition قوية، والـ aggregation ضعيفة.'],
          ['Constructor: class name, no return type, overloaded but never overridden.', 'الـ constructor: اسم الـ class ومن غير return type، و overloaded بس مش overridden.'],
          ['void before it: a regular method.', 'لو قبله void: يبقى method عادية.'],
          ['Parent constructor first, always.', 'الـ constructor بتاع الأب الأول دايمًا.'],
          ['Child inherits neither private members nor constructors.', 'الابن مابيورثش الـ private ولا الـ constructors.'],
          ['private, default, protected, public: narrow to wide.', 'من الأضيق للأوسع: <span class="ltr">private, default, protected, public</span>']])} />`, t('Bullet points', 'الخلاصة')),
        page(html`<${Bullets} items=${L([
          ['A class is never private, protected or static.', 'الـ class عمره ما يبقى private ولا protected ولا static.'],
          ['static: one copy. main is public static.', 'الـ static: نسخة واحدة. والـ main هي public static.'],
          ['final: a constant, no override, no children.', 'الـ final: ثابت، ومن غير override، ومن غير أبناء.'],
          ['Override with the same access or wider.', 'الـ override بنفس الـ access أو أوسع.'],
          ['Event: implements, override ALL, addActionListener(this).', 'خطوات الـ event هي implements، وبعدها override للكل، وبعدها addActionListener(this)‎.'],
          ['Single: extends. Multiple: extends one, implements many.', 'الـ single بـ extends. والـ multiple بـ extends واحد ومعاه implements.'],
          ['Use case: what without how, and the external actors.', 'الـ use case: إيه من غير إزاي، والـ external actors.'],
          ['Communication: each object once, numbered messages.', 'الـ communication: كل object مرة، والرسايل مترقمة.'],
          ['Class diagram: + public, - private, # protected.', 'الـ class diagram: علامة + للـ public، و - للـ private، و # للـ protected.']])} />`),
        page(html`<div className="hf-end hf-in"><${H1}>${t('Close the book, open a blank page', 'اقفل الكتاب وافتح ورقة فاضية')}</${H1}>
          <${Hand}>${t('write one error table from memory', 'اكتب جدول أخطاء واحد من دماغك')}</${Hand}>
          <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: ALL, only: 'prof', t: Date.now() } }}>${t("All the doctors' questions", 'كل أسئلة الدكاترة')}</${Go}>
          <${Go} to=${{ mode: 'quiz', quizPreset: { lecs: ALL, mock: 40, t: Date.now() } }}>${t('A timed mock final', 'فاينل تجريبي بالوقت')}</${Go}>
          <${Go} to=${{ mode: 'papers' }}>${t('The past papers', 'الامتحانات اللي فاتت')}</${Go}>
          <${Go} to=${{ mode: 'read', lec: 'fin', anchor: null }}>${t('The final summary', 'ملخص الفاينل')}</${Go}>
          <${Talk} who="compiler">${X('Zero errors. I have nothing to say, and that is a compliment.', 'مفيش أخطاء. معنديش كلام أقوله، ودي مجاملة كبيرة مني.')}</${Talk}></div>`, t('The end', 'النهاية'))
      ];
    }
  };
})();
