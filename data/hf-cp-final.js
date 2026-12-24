// Head First final revision for Computer Programming (built on hf.js), English + Egyptian Arabic, same pages in both.
// The whole course in one book, built around what the papers ask: a self-rating, an animated course map, the anatomy of the seven finals, a hot
// list and a table of program types counted from the past papers by script, every lecture in three or four dense pages, then the four written types
// (what is printed, find the errors, write the program, draw the flowchart) worked on real papers with fresh variants, showdowns, an exam corner
// and an exam-day plan. Every program was compiled and run with g++; ‡ marks what is not in the course files; what is ours says so.
(function () {
  const H = window.HF; H.chapters.cp = H.chapters.cp || {};
  const { html } = H.K; const { useState, useEffect } = React; const calm = H.K.calm;
  const useAr = () => H.K.useKit().lang === 'ar';
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  // `code` in a text becomes code that always runs left to right
  const M = s => typeof s === 'string' ? s.replace(/`([^`]+)`/g, (_, c) => '<bdi dir="ltr"><code>' + esc(c) + '</code></bdi>') : s;
  const T = s => H.K.T(M(s));
  const tt = (ar, en, a) => ar ? a : en;

  if (!document.getElementById('hf-css-cpF')) {
    const s = document.createElement('style'); s.id = 'hf-css-cpF';
    s.textContent = `
.hfb{ --cpF-1:#2563EB; --cpF-2:#7C3AED; --cpF-3:#0E8F62; --cpF-4:#C26A06; }
@media (prefers-color-scheme: dark){ :root:not([data-theme="light"]) .hfb{ --cpF-1:#82A8FF; --cpF-2:#BC9BF7; --cpF-3:#55D3A6; --cpF-4:#F5B358; } }
:root[data-theme="dark"] .hfb{ --cpF-1:#82A8FF; --cpF-2:#BC9BF7; --cpF-3:#55D3A6; --cpF-4:#F5B358; }
.hfb .hf-cpF-tag{ align-self:flex-start; display:inline-block; font:700 13px/1 var(--body); text-transform:uppercase; letter-spacing:.05em; color:var(--hf-k); border:1.5px solid var(--hf-k); border-radius:99px; padding:4px 9px; }
.hfb .hf-cpF-tag.red{ color:var(--hf-red); border-color:var(--hf-red); }
.hfb .hf-cpF-src{ font:700 13px/1.2 var(--body); color:var(--graphite); margin:0; }
.hfb .hf-cpF-rd{ display:grid; gap:2px; }
.hfb .hf-cpF-rd .rw{ display:grid; grid-template-columns:24px 1fr auto; gap:7px; align-items:center; padding:1px 0; border-bottom:1px dotted var(--faint); }
.hfb .hf-cpF-n{ width:23px; height:23px; border-radius:50%; display:inline-grid; place-items:center; font:800 13px/1 var(--body); color:var(--paper); flex:none; }
.hfb .hf-cpF-g1{ background:var(--cpF-1); } .hfb .hf-cpF-g2{ background:var(--cpF-2); } .hfb .hf-cpF-g3{ background:var(--cpF-3); } .hfb .hf-cpF-g4{ background:var(--cpF-4); }
.hfb .hf-cpF-rd .nm{ font:600 13.5px/1.2 var(--body); color:var(--ink); }
.hfb .hf-cpF-rd .bt{ display:flex; gap:3px; }
.hfb .hf-cpF-rd .bt button{ font:700 13px/1 var(--body); height:24px; padding:0 7px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-cpF-rd .bt button.k0[aria-pressed="true"]{ background:var(--hf-red); border-color:var(--hf-red); color:var(--paper); }
.hfb .hf-cpF-rd .bt button.k1[aria-pressed="true"]{ background:var(--cpF-4); border-color:var(--cpF-4); color:var(--paper); }
.hfb .hf-cpF-rd .bt button.k2[aria-pressed="true"]{ background:var(--ok); border-color:var(--ok); color:var(--paper); }
.hfb .hf-cpF-steps{ display:grid; gap:4px; }
.hfb .hf-cpF-steps p{ margin:0; display:grid; grid-template-columns:22px 1fr; gap:7px; font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-cpF-steps p > b:first-child{ font:800 15px/1.2 var(--body); color:var(--hf-k); }
.hfb .hf-cpF-map{ position:relative; height:226px; }
.hfb .hf-cpF-map svg{ position:absolute; left:0; top:0; width:100%; height:100%; overflow:visible; }
.hfb .hf-cpF-stop{ position:absolute; transform:translateX(-50%); width:80px; display:flex; flex-direction:column; align-items:center; gap:3px; background:none; border:0; padding:0; cursor:pointer; color:var(--ink); }
.hfb .hf-cpF-stop .hf-cpF-n{ width:31px; height:31px; font-size:14.5px; border:3px solid var(--paper); box-shadow:0 0 0 2px var(--hf-line); transition:transform .25s; }
.hfb .hf-cpF-stop.on .hf-cpF-n{ transform:scale(1.2); box-shadow:0 0 0 3px var(--hf-line); }
.hfb .hf-cpF-stop.on.pulse .hf-cpF-n{ animation:hf-cpF-pulse 1.3s ease-in-out infinite; }
@keyframes hf-cpF-pulse{ 50%{ box-shadow:0 0 0 7px color-mix(in srgb, var(--hf-k) 25%, transparent); } }
.hfb .hf-cpF-stop > span:last-child{ font:600 13px/1.12 var(--body); text-align:center; }
.hfb .hf-cpF-stop.on > span:last-child{ font-weight:800; }
.hfb .hf-cpF-card{ border:2px solid var(--hf-line); border-radius:9px; padding:8px 10px; height:158px; overflow:hidden; background:var(--paper); box-shadow:4px 4px 0 var(--hf-grey2); }
.hfb .hf-cpF-card .hd{ display:flex; align-items:center; gap:7px; margin:0 0 4px; font:800 15px/1.15 var(--body); color:var(--ink); }
.hfb .hf-cpF-card .lb{ font:700 13px/1.2 var(--body); text-transform:uppercase; letter-spacing:.05em; color:var(--graphite); margin:0; }
.hfb .hf-cpF-card .tx{ font-size:14px; line-height:1.33; margin:2px 0 0; color:var(--ink); }
.hfb .hf-cpF-card .pp{ font:700 13px/1.2 var(--body); color:var(--hf-k); margin:4px 0 0; }
.hfb .hf-cpF-legend{ display:flex; flex-wrap:wrap; gap:4px 10px; }
.hfb .hf-cpF-legend span{ display:inline-flex; align-items:center; gap:5px; font:600 13px/1.1 var(--body); color:var(--ink); }
.hfb .hf-cpF-legend i{ width:11px; height:11px; border-radius:50%; display:inline-block; }
.hfb .hf-cpF-tabs{ display:flex; gap:4px; flex-wrap:wrap; }
.hfb .hf-cpF-tabs button{ flex:1 1 0; min-width:0; min-height:32px; padding:3px 6px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); font:700 13px/1.1 var(--body); cursor:pointer; }
.hfb .hf-cpF-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-cpF-tabs button.dn{ border-color:var(--ok); }
.hfb .hf-cpF-bar{ display:flex; height:30px; border:2px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-cpF-bar span{ display:grid; place-items:center; font:800 13px/1 var(--body); color:var(--paper); border-left:2px solid var(--paper); white-space:nowrap; overflow:hidden; }
.hfb .hf-cpF-bar span:first-child{ border-left:0; }
.hfb .hf-cpF-qs{ display:grid; gap:5px; }
.hfb .hf-cpF-qs > div{ display:grid; grid-template-columns:50px 1fr; gap:8px; align-items:start; border-bottom:1px dotted var(--faint); padding-bottom:4px; }
.hfb .hf-cpF-qs b.q{ font:800 14px/1.2 var(--body); color:var(--hf-k); }
.hfb .hf-cpF-qs p{ margin:0; font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-cpF-qs p small{ display:block; font-size:13px; color:var(--graphite); line-height:1.3; }
.hfb .hf-cpF-hot{ display:grid; gap:3px; }
.hfb .hf-cpF-hot > div{ display:grid; grid-template-columns:18px 1fr 118px; gap:6px; align-items:center; }
.hfb .hf-cpF-hot .r{ font:800 13px/1 var(--body); color:var(--graphite); text-align:center; }
.hfb .hf-cpF-hot .nm{ font:600 13.5px/1.15 var(--body); color:var(--ink); }
.hfb .hf-cpF-hot .nm small{ font:600 13px/1 var(--body); color:var(--graphite); margin-left:4px; }
.hfb .hf-cpF-hot .bx{ display:flex; align-items:center; gap:4px; }
.hfb .hf-cpF-hot .tr{ flex:none; width:70px; height:13px; background:var(--hf-grey2); border-radius:3px; display:flex; overflow:hidden; }
.hfb .hf-cpF-hot .tr i{ display:block; height:100%; transform-origin:0 50%; animation:hf-cpF-grow .8s cubic-bezier(.2,.7,.2,1) both; }
@keyframes hf-cpF-grow{ from{ transform:scaleX(0); } }
.hfb .hf-cpF-hot .v{ font:800 13px/1 var(--body); color:var(--ink); min-width:18px; }
.hfb .hf-cpF-hot .m{ font:600 13px/1 var(--body); color:var(--graphite); white-space:nowrap; }
.hfb .hf-cpF-hot .sep{ grid-column:1 / -1; border-top:1.5px dashed var(--faint); margin:2px 0; height:0; }
.hfb .hf-cpF-c24{ background:var(--cpF-1); } .hfb .hf-cpF-c25{ background:var(--cpF-4); }
.hfb .hf-cpF-kn{ display:grid; gap:4px; }
.hfb .hf-cpF-kn p{ margin:0; font-size:14px; line-height:1.31; color:var(--ink); padding:3px 0 3px 9px; border-left:3px solid var(--hf-k); }
.hfb .hf-cpF-kn p b{ font-weight:700; }
.hfb .hf-cpF-kn p.ly{ border-left-style:dashed; }
.hfb .hf-cpF-two{ display:grid; grid-template-columns:1fr 1fr; gap:6px; }
.hfb .hf-cpF-two > div{ border:1.5px solid var(--hf-line); border-radius:7px; padding:6px 8px; background:var(--paper); }
.hfb .hf-cpF-two h5{ margin:0 0 3px; font:800 14.5px/1.15 var(--body); color:var(--hf-k); }
.hfb .hf-cpF-two p{ margin:0; font-size:13.5px; line-height:1.3; color:var(--ink); }
.hfb .hf-cpF-stat{ display:grid; grid-template-columns:repeat(3, 1fr); gap:6px; }
.hfb .hf-cpF-stat > div{ border:2px solid var(--hf-line); border-radius:8px; padding:5px 6px; text-align:center; background:var(--paper); }
.hfb .hf-cpF-stat b{ display:block; font:800 22px/1.05 var(--body); color:var(--hf-k); }
.hfb .hf-cpF-stat span{ display:block; font-size:13px; line-height:1.22; color:var(--ink); margin-top:2px; }
.hfb .hf-cpF-tf{ display:grid; grid-template-columns:70px 1fr 1fr; border:2px solid var(--hf-line); border-radius:7px; overflow:hidden; }
.hfb .hf-cpF-tf > span{ padding:4px 6px; font:800 13px/1.2 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-cpF-tf > b{ padding:5px 6px; font:700 13px/1.2 var(--body); color:var(--ink); background:var(--hf-grey); border-top:1px solid var(--hf-grey2); display:flex; align-items:center; }
.hfb .hf-cpF-tf > button{ text-align:left; padding:5px 6px; min-height:44px; font:500 13px/1.22 var(--body); color:var(--ink); background:var(--paper); border:0; border-top:1px solid var(--hf-grey2); border-left:1px solid var(--hf-grey2); cursor:pointer; }
.hfb .hf-cpF-tf > button.e{ color:var(--graphite); font-style:italic; }
.hfb .hf-cpF-tf > button.ok{ background:color-mix(in srgb, var(--ok) 13%, var(--paper)); }
.hfb .hf-cpF-tf > button.no{ background:color-mix(in srgb, var(--hf-red) 12%, var(--paper)); }
.hfb .hf-cpF-tf > button.ok::after{ content:" ✓"; color:var(--ok); font-weight:800; }
.hfb .hf-cpF-tf > button.no::after{ content:" ✗"; color:var(--hf-red); font-weight:800; }
.hfb .hf-cpF-tfq{ display:grid; gap:3px; }
.hfb .hf-cpF-tfq > div{ display:grid; grid-template-columns:1fr auto; gap:6px; align-items:center; padding:1.5px 0; border-bottom:1px dotted var(--faint); }
.hfb .hf-cpF-tfq .s{ font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-cpF-tfq .s small{ display:block; font:600 13px/1.28 var(--body); color:var(--hf-hand); margin-top:2px; }
.hfb .hf-cpF-tfq .ch{ display:flex; gap:3px; }
.hfb .hf-cpF-tfq .ch button{ font:800 13px/1 var(--body); width:32px; height:30px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-cpF-tfq .ch button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-cpF-tfq > div.ok .s::after{ content:" ✓"; color:var(--ok); font-weight:800; }
.hfb .hf-cpF-tfq > div.no .s::after{ content:" ✗"; color:var(--hf-red); font-weight:800; }
.hfb .hf-cpF-meth{ border:2px solid var(--hf-k); border-radius:9px; padding:8px 10px; background:color-mix(in srgb, var(--hf-k) 6%, var(--paper)); }
.hfb .hf-cpF-meth h5{ margin:0 0 4px; font:800 14px/1.1 var(--body); text-transform:uppercase; letter-spacing:.06em; color:var(--hf-k); }
.hfb .hf-cpF-meth ol{ margin:0; padding-left:1.2em; }
.hfb .hf-cpF-meth li{ font-size:14px; line-height:1.32; margin:0 0 2px; color:var(--ink); }
.hfb .hf-cpF-plan{ display:grid; gap:4px; }
.hfb .hf-cpF-plan > div{ display:grid; grid-template-columns:58px 1fr; gap:8px; align-items:center; }
.hfb .hf-cpF-plan b.m{ font:800 18px/1 var(--body); color:var(--hf-k); text-align:center; border:2px solid var(--hf-k); border-radius:7px; padding:5px 0; }
.hfb .hf-cpF-plan p{ margin:0; font-size:14px; line-height:1.3; color:var(--ink); }
.hf-ar .hf-cpF-tag, .hf-ar .hf-cpF-src, .hf-ar .hf-cpF-rd .nm, .hf-ar .hf-cpF-rd .bt button, .hf-ar .hf-cpF-steps p, .hf-ar .hf-cpF-stop > span:last-child, .hf-ar .hf-cpF-card .hd, .hf-ar .hf-cpF-card .lb, .hf-ar .hf-cpF-card .tx, .hf-ar .hf-cpF-card .pp, .hf-ar .hf-cpF-legend span, .hf-ar .hf-cpF-tabs button, .hf-ar .hf-cpF-qs p, .hf-ar .hf-cpF-hot .nm, .hf-ar .hf-cpF-hot .m, .hf-ar .hf-cpF-kn p, .hf-ar .hf-cpF-two h5, .hf-ar .hf-cpF-two p, .hf-ar .hf-cpF-stat span, .hf-ar .hf-cpF-tf > span, .hf-ar .hf-cpF-tf > b, .hf-ar .hf-cpF-chips button, .hf-ar .hf-cpF-bl button, .hf-ar .hf-cpF-bk, .hf-ar .hf-cpF-tfq .s, .hf-ar .hf-cpF-tfq .ch button, .hf-ar .hf-cpF-or .slots span, .hf-ar .hf-cpF-meth h5, .hf-ar .hf-cpF-meth li, .hf-ar .hf-cpF-plan p{ font-family:"IBM Plex Sans Arabic", var(--body); letter-spacing:0; text-transform:none; }
.hf-ar .hf-cpF-tfq .s small{ font-family:"Aref Ruqaa", "Caveat", cursive; font-size:15px; line-height:1.4; }
.hf-ar .hf-cpF-kn p, .hf-ar .hf-cpF-card .tx, .hf-ar .hf-cpF-qs p, .hf-ar .hf-cpF-meth li, .hf-ar .hf-cpF-plan p, .hf-ar .hf-cpF-tfq .s, .hf-ar .hf-cpF-steps p{ font-size:13.5px; line-height:1.5; }
.hf-ar .hf-cpF-two p, .hf-ar .hf-cpF-bl button{ font-size:13.5px; line-height:1.45; }
.hf-ar .hf-cpF-kn p{ border-left:0; border-right:3px solid var(--hf-k); padding:2px 9px 2px 0; }
.hf-ar .hf-cpF-hot .nm small{ margin-left:0; margin-right:4px; }
.hf-ar .hf-cpF-bl button, .hf-ar .hf-cpF-tf > button{ text-align:right; }
.hf-ar .hf-cpF-tf > button{ border-left:0; border-right:1px solid var(--hf-grey2); }
.hf-ar .hf-cpF-meth ol{ padding-left:0; padding-right:1.3em; }
@media (prefers-reduced-motion: reduce){ .hfb .hf-cpF-stop.on.pulse .hf-cpF-n, .hfb .hf-cpF-hot .tr i{ animation:none; } }
.hfb .hf-cpF-g5{ background:var(--graphite); }
.hfb .hf-cpF-rd{ gap:0; }
.hfb .hf-cpF-rd .bt button{ height:22px; }
/* a written question of a past paper: the answer comes one point at a time */
.hfb .hf-cpF-ask{ border:2px solid var(--hf-line); border-radius:8px; padding:7px 9px; background:var(--hf-grey); }
.hfb .hf-cpF-ask .s{ margin:0 0 4px; font:700 12.5px/1.25 var(--body); color:var(--hf-k); }
.hfb .hf-cpF-ask .q{ margin:0; font:600 14px/1.32 var(--body); color:var(--ink); }
.hfb .hf-cpF-pts{ display:grid; gap:4px; }
.hfb .hf-cpF-pts p{ margin:0; display:grid; grid-template-columns:20px 1fr; gap:6px; font-size:14px; line-height:1.31; color:var(--ink); }
.hfb .hf-cpF-pts p > i{ width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); font-style:normal; text-align:center; }
.hfb .hf-cpF-pts b, .hfb .hf-cpF-tf > button b{ font-weight:700; }
.hfb .hf-cpF-tf > button.q{ color:var(--hf-hand); font-weight:800; text-align:center; }
.hf-ar .hf-cpF-pts p, .hf-ar .hf-cpF-tf > button{ font-family:"IBM Plex Sans Arabic", var(--body); font-size:13.5px; line-height:1.48; }
.hf-ar .hf-cpF-tf > button{ font-size:13px; }
.hf-ar .hf-cpF-tf > button.q{ text-align:center; }
/* code, gaps in code, traps in code */
.hfb .hf-cpF-cd{ direction:ltr; text-align:left; font:500 13.5px/1.42 var(--mono); font-variant-ligatures:none; background:var(--hf-grey); border-left:3px solid var(--hf-k); padding:6px 8px; white-space:pre; overflow:hidden; color:var(--ink); tab-size:4; }
.hfb .hf-cpF-cd > div{ min-height:1.42em; margin:0 -8px; padding:0 8px; }
.hfb .hf-cpF-cd > div.on{ background:color-mix(in srgb, var(--hf-k) 22%, var(--paper)); font-weight:700; }
.hfb .hf-cpF-cd.gp{ line-height:1.5; }
.hfb .hf-cpF-cd.gp button{ font:700 13.5px/1.3 var(--mono); font-variant-ligatures:none; padding:0 5px; margin:0; border-radius:5px; border:1.5px dashed var(--hf-hand); background:var(--paper); color:var(--hf-hand); cursor:pointer; white-space:pre; }
.hfb .hf-cpF-cd.gp button.ok{ border:1.5px solid var(--ok); color:var(--ok); }
.hfb .hf-cpF-cd.gp button.no{ border:1.5px solid var(--hf-red); color:var(--hf-red); }
.hfb .hf-cpF-ln{ direction:ltr; display:grid; border:1.5px solid var(--hf-line); border-radius:7px; overflow:hidden; background:var(--paper); }
.hfb .hf-cpF-ln button{ text-align:left; font:500 13.5px/20px var(--mono); font-variant-ligatures:none; white-space:pre; padding:0 8px; border:0; border-left:4px solid transparent; background:none; color:var(--ink); cursor:pointer; overflow:hidden; min-height:20px; }
.hfb .hf-cpF-ln button.bad{ border-left-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 14%, var(--paper)); }
.hfb .hf-cpF-ln button.ext{ border-left-color:var(--cpF-4); background:color-mix(in srgb, var(--cpF-4) 14%, var(--paper)); }
.hfb .hf-cpF-ln button.fine{ color:var(--graphite); }
.hfb .hf-cpF-ln button.fix{ border-left-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); }
.hfb .hf-cpF-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:56px; }
.hfb .hf-cpF-scr{ direction:ltr; text-align:left; border:2px solid var(--hf-line); border-radius:7px; background:var(--paper); padding:4px 9px 5px; font:600 13px/1.36 var(--mono); font-variant-ligatures:none; color:var(--ink); white-space:pre-wrap; tab-size:6; }
.hfb .hf-cpF-scr small{ display:block; font:700 12.5px/1.25 var(--body); color:var(--hf-k); }
.hfb .hf-cpF-scr i{ font-style:normal; color:var(--hf-hand); }
.hfb .hf-cpF-say{ display:grid; gap:4px; }
.hfb .hf-cpF-say > div{ display:grid; grid-template-columns:1fr auto; gap:7px; align-items:center; border-bottom:1px dotted var(--faint); padding-bottom:4px; }
.hfb .hf-cpF-say .co{ direction:ltr; text-align:left; font:600 13.5px/1.35 var(--mono); font-variant-ligatures:none; white-space:pre-wrap; color:var(--ink); }
.hfb .hf-cpF-say .co small{ display:block; font:600 12.5px/1.25 var(--body); color:var(--graphite); }
.hfb .hf-cpF-say button{ min-width:62px; min-height:32px; padding:3px 8px; border-radius:7px; border:1.5px dashed var(--hf-hand); background:var(--paper); color:var(--hf-hand); font:800 13.5px/1.2 var(--mono); white-space:pre; tab-size:4; cursor:pointer; direction:ltr; }
.hfb .hf-cpF-say button.op{ border:1.5px solid var(--ok); color:var(--ok); }
.hfb .hf-cpF-say p{ grid-column:1 / -1; margin:0; font-size:13.5px; line-height:1.32; color:var(--ink); }
.hfb .hf-cpF-vars{ direction:ltr; display:flex; flex-wrap:wrap; gap:5px; }
.hfb .hf-cpF-vars span{ font:600 13px/1 var(--mono); border:1.5px solid var(--faint); border-radius:6px; padding:5px 7px; background:var(--paper); color:var(--ink); white-space:nowrap; }
.hfb .hf-cpF-vars span.ch{ border-color:var(--hf-k); background:color-mix(in srgb, var(--hf-k) 16%, var(--paper)); }
.hfb .hf-cpF-grid{ direction:ltr; display:grid; gap:3px; justify-content:center; }
.hfb .hf-cpF-grid span{ height:28px; display:grid; place-items:center; font:700 14px/1 var(--mono); border:1.5px solid var(--faint); border-radius:5px; background:var(--paper); color:var(--ink); }
.hfb .hf-cpF-grid span.h{ border:0; background:none; color:var(--graphite); font-size:13px; height:20px; }
.hfb .hf-cpF-grid span.was{ border-color:var(--hf-k); color:var(--hf-k); }
.hfb .hf-cpF-grid span.cur{ background:var(--hf-k); border-color:var(--hf-k); color:var(--paper); }
.hfb .hf-cpF-grid span.out{ border:1.5px dashed var(--hf-red); color:var(--hf-red); }
.hfb .hf-cpF-mx{ display:grid; grid-template-columns:1fr repeat(7, 24px); gap:0; }
.hfb .hf-cpF-mx > *{ padding:6px 0; border-bottom:1px dotted var(--faint); font:600 13.5px/1.2 var(--body); color:var(--ink); display:flex; align-items:center; }
.hfb .hf-cpF-mx .c{ justify-content:center; font:800 13px/1 var(--body); }
.hfb .hf-cpF-mx i{ width:14px; height:14px; border-radius:50%; background:var(--hf-k); }
.hfb .hf-cpF-svg{ display:block; width:100%; height:auto; direction:ltr; }
.hfb .hf-cpF-svg text{ fill:var(--ink); font:500 14px/1 var(--body); }
.hfb .hf-cpF-svg text.yn{ fill:var(--graphite); font-weight:700; }
.hfb .hf-cpF-svg .sh{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.6; transition:fill .3s; }
.hfb .hf-cpF-svg .sh.on{ fill:color-mix(in srgb, var(--hf-k) 24%, var(--paper)); stroke:var(--hf-k); stroke-width:2.6; }
.hfb .hf-cpF-svg .ln{ fill:none; stroke:var(--graphite); stroke-width:1.6; }
.hfb .hf-cpF-svg .hd{ fill:var(--graphite); }
.hfb .hf-cpF-svg .ln.on{ stroke:var(--hf-k); stroke-width:3; } .hfb .hf-cpF-svg .hd.on{ fill:var(--hf-k); }
.hfb .hf-cpF-spk{ display:grid; gap:4px; }
.hfb .hf-cpF-spk > div{ display:grid; grid-template-columns:1fr auto; gap:6px; align-items:center; border-bottom:1px dotted var(--faint); padding-bottom:4px; font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-cpF-spk .ch{ display:flex; gap:3px; }
.hfb .hf-cpF-spk .ch button{ width:36px; height:32px; padding:0; display:grid; place-items:center; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-cpF-spk .ch button[aria-pressed="true"]{ border-color:var(--hf-line); background:var(--hf-grey2); }
.hfb .hf-cpF-spk > div.ok .ch button[aria-pressed="true"]{ border-color:var(--ok); color:var(--ok); }
.hfb .hf-cpF-spk > div.no .ch button[aria-pressed="true"]{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb [class*="hf-cpF-"] code, .hfb .hf-sort code, .hfb .hf-match code{ font-family:var(--mono); font-size:.92em; font-variant-ligatures:none; background:var(--hf-grey); padding:0 3px; border-radius:3px; }
.hf-ar .hf-cpF-fb, .hf-ar .hf-cpF-say p, .hf-ar .hf-cpF-mx > *, .hf-ar .hf-cpF-spk > div{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hf-ar .hf-cpF-say .co small{ font-family:"IBM Plex Sans Arabic", var(--body); direction:rtl; text-align:left; }
`;
    document.head.appendChild(s);
  }

  /* ── the course: nine lectures in four groups ── */
  const LEC = [
    { n: 1, g: 1, en: 'Flowcharts and pseudocode', ar: 'الـ flowcharts والـ pseudocode', se: 'Flowcharts', sa: 'الـ flowchart', pp: ['4 finals (1 mark) · all 5 midterms (10 marks)', '4 فاينل بدرجة، وكل الـ midterms بـ 10 درجات'],
      d: ['Plan a program before writing it: pick the right shape for every step, and draw sequence, selection and repetition.', 'تخطط البرنامج قبل ما تكتبه: تختار الشكل الصح لكل خطوة، وترسم الـ sequence والـ selection والـ repetition.'] },
    { n: 2, g: 1, en: 'C++ basics, input and output', ar: 'أساسيات اللغة والـ input والـ output', se: 'C++ basics', sa: 'الأساسيات', pp: ['all 7 finals · all 5 midterms', 'كل الفاينلات السبعة وكل الـ midterms'],
      d: ['Judge a variable name, choose a data type, and know what a comment and an escape sequence do to the screen.', 'تحكم على اسم متغير، وتختار الـ data type، وتعرف الـ comment والـ escape sequence بيعملوا إيه على الشاشة.'] },
    { n: 3, g: 1, en: 'Operators', ar: 'العمليات والعلامات', se: 'Operators', sa: 'العلامات', pp: ['all 7 finals · all 5 midterms', 'كل الفاينلات السبعة وكل الـ midterms'],
      d: ['Trace ++ and --, integer division, precedence and the conditional operator without a computer.', 'تتبع الزيادة والنقصان وقسمة الأعداد الصحيحة والأولوية والـ conditional operator من غير كمبيوتر.'] },
    { n: 4, g: 2, en: 'if, else if and switch', ar: 'الـ if والـ else if والـ switch', se: 'Selection', sa: 'الاختيار', pp: ['2 finals · 3 midterms (10 marks)', 'فاينلين، و 3 midterms بـ 10 درجات'],
      d: ['Turn a table of cases into else if or switch, with a message for wrong input.', 'تحوّل جدول حالات لـ else if أو switch، ومعاه رسالة للـ input الغلط.'] },
    { n: 5, g: 2, en: 'Loops, break, continue', ar: 'الـ loops والـ break والـ continue', se: 'Loops', sa: 'التكرار', pp: ['5 finals · 2 midterms', '5 فاينل و 2 midterms'],
      d: ['Choose the loop, count its passes, and stop it with a value the user types.', 'تختار الـ loop المناسبة، وتعد لفاتها، وتوقفها بقيمة المستخدم بيكتبها.'] },
    { n: 6, g: 3, en: 'One-dimensional arrays', ar: 'الـ arrays ذات البعد الواحد', se: '1D arrays', sa: 'الـ arrays', pp: ['all 7 finals: the biggest topic', 'كل الفاينلات السبعة، وأكبر موضوع'],
      d: ['Read and store values, then find the total, the highest, or a name, and never leave the array.', 'تقرا وتخزن القيم، وبعدها تجيب المجموع أو الأكبر أو اسم معين، ومن غير ما تطلع بره الـ array.'] },
    { n: 7, g: 3, en: 'Two-dimensional arrays', ar: 'الـ arrays ذات البعدين', se: '2D arrays', sa: 'الـ 2D arrays', pp: ['6 of the 7 finals', '6 فاينل من 7'],
      d: ['Fill and print a table with two loops, and add up its diagonal.', 'تملا جدول وتطبعه بـ loop جوه loop، وتجمع القطر بتاعه.'] },
    { n: 8, g: 4, en: 'Functions', ar: 'الـ functions', se: 'Functions', sa: 'الـ functions', pp: ['all 7 finals', 'كل الفاينلات السبعة'],
      d: ['Write prototype, call and definition, and pick the right library header.', 'تكتب الـ prototype والـ call والـ definition، وتختار الـ header الصح.'] },
    { n: 9, g: 4, en: 'References and overloading', ar: 'الـ reference والـ overloading', se: 'Overloading', sa: 'الـ overloading', pp: ['all 7 finals', 'كل الفاينلات السبعة'],
      d: ['Say copy or variable itself, and write one name for two functions.', 'تفرّق بين النسخة والمتغير نفسه، وتكتب اتنين functions بنفس الاسم.'] }
  ];
  const Num = ({ n }) => { const l = LEC[n - 1]; return html`<span className=${'hf-cpF-n hf-cpF-g' + l.g}>${n}</span>`; };
  const POS = [[16, 0], [50, 0], [84, 0], [84, 1], [50, 1], [16, 1], [16, 2], [50, 2], [84, 2]];
  const ROWY = [16, 92, 168];
  // the seven finals: sections and marks as printed
  const C = ['var(--cpF-1)', 'var(--cpF-3)', 'var(--cpF-2)', 'var(--cpF-4)'];
  const paper = (n, m, q2, q3, w2, w3) => ({ n, m, s: [['Q1 A', 10, C[0], ['True or False', 'صح وغلط'], ['10 statements, 1 mark each', 'عشر جمل، كل واحدة بدرجة']], ['Q1 B', 10, C[1], ['Choose the answer', 'اختار الإجابة'], ['10 questions, 1 mark each', 'عشر أسئلة، كل واحد بدرجة']], ['Q2', q2, C[2], w2, [q2 + ' marks', 'السؤال كله بـ ' + q2]], ['Q3', q3, C[3], w3, [q3 + ' marks', 'السؤال كله بـ ' + q3]]] });
  const PAPERS = [
    paper('25/26', 60, 20, 20, ['Prime check with a function; count even and odd of 100 numbers', 'عدد أولي بـ function، وعد الزوجي والفردي في 100 رقم'], ['Savings balance; five errors', 'حساب التوفير، وخمس أخطاء']),
    paper('24/25', 60, 20, 20, ['Sum of digits; names and grades', 'مجموع أرقام العدد، والأسماء والدرجات'], ['Output of a 2D array; overloaded area', 'ناتج برنامج 2D، والمساحة بالـ overloading']),
    paper('23/24', 60, 20, 20, ['Names with the highest mark (15); overloaded area (5)', 'أصحاب أعلى درجة (15)، والمساحة بالـ overloading (5)'], ['Diagonal of a 5 by 5 array; output of an overloaded sum', 'قطر array حجمها 5 في 5، وناتج sum بالـ overloading']),
    paper('22/23 · 2nd', 60, 20, 20, ['Mark with invalid entries; overloaded area', 'درجة وعد الإدخال الغلط، والمساحة بالـ overloading'], ['Highest temperature; output of a loop', 'أعلى درجة حرارة، وناتج loop']),
    paper('22/23 · 1st', 60, 20, 20, ['Numbers until 999; function Even_odd', 'أرقام لحد 999، والـ function اللي اسمها Even_odd'], ['Names with the maximum salary; five errors', 'أصحاب أعلى مرتب، وخمس أخطاء']),
    paper('21/22', 50, 15, 15, ['Temperatures of a year (10); Even_odd (5)', 'حرارة سنة كاملة (10)، و Even_odd (5)'], ['The array "table" (10); five errors (5)', 'أسئلة على array اسمها table (10)، وخمس أخطاء (5)']),
    paper('20/21', 50, 15, 15, ['Odd or even; circleArea; continue (5 each)', 'فردي وزوجي، و circleArea، و continue، كل واحد بـ 5'], ['The array "fractions" (10); correct five fragments (5)', 'أسئلة على array اسمها fractions (10)، وتصليح خمس قطع (5)'])
  ];
  // the hot list, counted from the papers by script: in how many of the 7 finals and of the 5 midterms the topic came
  const HOT = [
    ['Comments', 'الـ comments', 5, 4], ['Write your own function', 'تكتب function بنفسك', 7, 0], ['c = --a, ++a, a++', 'قيمة c مع --a و a++', 7, 0], ['Nth element, last index', 'رقم العنصر وآخر index', 7, 0],
    ['Flowchart', 'الـ flowchart', 2, 5], ['Conditional operator ? :', 'الـ conditional operator', 1, 5], ['Overloading', 'الـ overloading', 6, 0], ['Data types, bool', 'الـ data types والـ bool', 6, 0], ['2D arrays', 'الـ 2D arrays', 6, 0], ['\\n and \\t', 'الـ escape sequences', 3, 3],
    ['cout << x++ << --x', 'طباعة x++ وبعدها --x', 0, 5], ['Variable names', 'أسماء المتغيرات', 5, 0], ['Loop facts', 'معلومات عن الـ loops', 5, 0], ['& and the array name', 'علامة & واسم الـ array', 5, 0], ['sizeof, array memory', 'حجم الـ array في الـ memory', 5, 0],
    ['Which header?', 'أنهي header؟', 5, 0], ['Highest value and its name', 'أكبر قيمة وصاحبها', 5, 0], ['Value or reference', 'الـ value والـ reference', 4, 0], ['Find the errors', 'طلّع الأخطاء', 4, 0], ['break, continue', 'الـ break والـ continue', 2, 2]
  ];
  // which written type came in which final (newest first)
  const MX = [['A function you write', 'تكتب function', '1111111'], ['Highest value in an array', 'أكبر قيمة في array', '0111110'], ['A loop on typed input or a series', 'برنامج loop من غير array', '0101101'], ['Find and correct errors', 'طلّع الأخطاء وصلّحها', '1000111'], ['2D array', 'سؤال 2D array', '0110011'], ['What is printed?', 'هيطبع إيه؟', '0111000']];
  const MXY = ['25', '24', '23', '22b', '22a', '21', '20'];

  const LV = [['shaky', 'مهزوز'], ['OK', 'نص نص'], ['solid', 'تمام']];
  function Ready() {
    const ar = useAr();
    const [r, setR] = H.K.useSlot('ready', {});
    return html`<div className="hf-cpF-rd hf-in" role="group" aria-label=${ar ? 'إنت جاهز قد إيه' : 'How ready am I'}>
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
        : tt(ar, 'Nothing shaky. Go straight to the written questions.', 'مفيش حاجة مهزوزة. روح على طول للأسئلة المقالي.');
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
      <div className="hf-cpF-map">
        <svg viewBox="0 0 100 226" preserveAspectRatio="none" aria-hidden="true"><polyline points=${pts} fill="none" stroke="var(--hf-line)" strokeWidth="3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" /></svg>
        ${LEC.map((s, i) => html`<button key=${s.n} className=${'hf-cpF-stop' + (i === cur ? ' on' + (auto ? ' pulse' : '') : '')} style=${{ left: X(POS[i][0]) + '%', top: (ROWY[POS[i][1]] - 15) + 'px' }} aria-pressed=${String(i === cur)} onClick=${() => { setCur(i); setPick(i); }}><${Num} n=${s.n} /><span>${ar ? s.sa : s.se}</span></button>`)}
      </div>
      <div className="hf-cpF-card" key=${cur}>
        <p className="hd"><${Num} n=${l.n} />${ar ? l.ar : l.en}</p>
        <p className="lb">${tt(ar, 'After it you must be able to', 'بعدها لازم تعرف')}</p>
        <p className="tx">${T(l.d[ar ? 1 : 0])}</p>
        <p className="pp">${tt(ar, 'Asked in: ', 'جت في: ')}${l.pp[ar ? 1 : 0]}</p>
      </div>
    </div>`;
  }
  function Paper() {
    const ar = useAr();
    const [k, setK] = H.K.useSlot('paper', 0);
    const P = PAPERS[k];
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-cpF-tabs" dir="ltr" role="group" aria-label=${ar ? 'الامتحانات' : 'Papers'}>${PAPERS.map((x, j) => html`<button key=${j} style=${{ flex: '1 1 22%' }} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x.n}</button>`)}</div>
      <p className="hf-cpF-src">${T(tt(ar, 'Final ' + P.n + ' · 2 hours · ' + P.m + ' marks', 'فاينل <bdi dir="ltr">' + P.n + '</bdi>، ساعتين، و ' + P.m + ' درجة'))}</p>
      <div className="hf-cpF-bar" dir="ltr" key=${'b' + k}>${P.s.map(x => html`<span key=${x[0]} className="hf-in" style=${{ width: (x[1] / P.m * 100) + '%', background: x[2] }}>${x[0]} · ${x[1]}</span>`)}</div>
      <div className="hf-cpF-qs" key=${'q' + k}>${P.s.map(x => html`<div key=${x[0]} className="hf-in"><b className="q" style=${{ color: x[2] }}>${x[0]}</b><p>${T(x[3][ar ? 1 : 0])}<small>${T(x[4][ar ? 1 : 0])}</small></p></div>`)}</div>
    </div>`;
  }
  function Hot() {
    const ar = useAr();
    const bar = (v, c, i) => v ? html`<i className=${c} style=${{ width: (v / 12 * 70) + 'px', animationDelay: calm() ? '0s' : i * 0.05 + 's' }}></i>` : null;
    return html`<div className="hf-cpF-hot hf-in">${HOT.map((h, i) => html`<div key=${i}><span className="r">${i + 1}</span><span className="nm">${ar ? h[1] : h[0]}</span>
      <span className="bx" dir="ltr"><span className="tr">${bar(h[2], 'hf-cpF-c24', i)}${bar(h[3], 'hf-cpF-c25', i)}</span><span className="v">${h[2]} + ${h[3]}</span></span></div>`)}</div>`;
  }
  function Matrix() {
    const ar = useAr();
    return html`<div className="hf-cpF-mx hf-in"><span></span>${MXY.map(y => html`<span key=${y} className="c" dir="ltr">${y}</span>`)}
      ${MX.map((r, i) => [html`<span key=${'r' + i}>${ar ? r[1] : r[0]}</span>`].concat(r[2].split('').map((d, j) => html`<span key=${i + '-' + j} className="c" aria-label=${d === '1' ? 'yes' : 'no'}>${d === '1' ? html`<i></i>` : ''}</span>`)))}</div>`;
  }

  /* ── small renderers ── */
  const Cd = ({ lines, on }) => html`<div className="hf-cpF-cd hf-in">${lines.map((l, i) => html`<div key=${i} className=${on === i || (Array.isArray(on) && on.includes(i)) ? 'on' : ''}>${l}</div>`)}</div>`;
  // the screen: what the user types is written ~between tildes~ and shown in the hand colour
  const Scr = ({ out }) => { const ar = useAr(); return html`<div className="hf-cpF-scr hf-in"><small>${ar ? 'الشاشة' : 'Screen'}</small>${out.map((l, i) => html`<div key=${i}>${l.split('~').map((x, j) => j % 2 ? html`<i key=${j}>${x}</i>` : x)}</div>`)}</div>`; };
  const Kn = ({ items }) => html`<div className="hf-cpF-kn hf-in">${items.map((x, i) => html`<p key=${i} className=${x[0] === '~' ? 'ly' : ''}>${T(x[0] === '~' ? x.slice(1) : x)}</p>`)}</div>`;
  const Two = ({ a, b }) => html`<div className="hf-cpF-two hf-in"><div><h5>${T(a[0])}</h5><p>${T(a[1])}</p></div><div><h5>${T(b[0])}</h5><p>${T(b[1])}</p></div></div>`;
  const Stat = ({ items }) => html`<div className="hf-cpF-stat hf-in">${items.map((x, i) => html`<div key=${i}><b dir="ltr">${x[0]}</b><span>${T(x[1])}</span></div>`)}</div>`;
  const Meth = ({ title, items }) => html`<div className="hf-cpF-meth hf-in"><h5>${title}</h5><ol>${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol></div>`;
  // the question as printed (in the exam's English)
  const Ask = ({ src, q }) => html`<div className="hf-cpF-ask hf-in" dir="ltr"><p className="s">${src}</p><p className="q">${T(q)}</p></div>`;
  const Score = ({ a, b }) => html`<span className="hf-score"><bdi dir="ltr">${a} / ${b}</bdi></span>`;

  /* ── what is printed: write your answer, then uncover ours. rows: [assume, code, output, en, ar] ── */
  function Say({ id, rows }) {
    const ar = useAr();
    const [o, setO] = H.K.useSlot(id, {});
    const last = o.last, all = rows.every((_, i) => o[i]);
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-cpF-say">${rows.map((r, i) => html`<div key=${i}><span className="co">${r[0] ? html`<small>${T(Array.isArray(r[0]) ? r[0][ar ? 1 : 0] : r[0])}</small>` : null}${r[1]}</span>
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
      <div className="hf-cpF-cd gp">${P.map((l, i) => html`<div key=${i}>${l.map((x, j) => { if (!Array.isArray(x)) return html`<span key=${j}>${x}</span>`; const k = i + '.' + j, p = v[k];
        return html`<button key=${j} aria-label=${p == null ? (ar ? 'فراغ' : 'gap') : null} className=${ck && p != null ? (p === good(x) ? 'ok' : 'no') : ''} onClick=${() => { setCk(false); setV(Object.assign({}, v, { [k]: p == null ? 0 : (p + 1) % x.length })); }}>${p == null ? '___' : word(x[p])}</button>`; })}</div>`)}</div>
      <div className="hf-row">
        <button className="hf-btn solid" disabled=${!Object.keys(v).length} onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button>
        <button className="hf-btn" onClick=${() => { const o = {}; keys.forEach(k => { o[k[0]] = k[1]; }); setV(o); setCk(true); }}>${ar ? 'اعرض الإجابة' : 'Show the answer'}</button>
        ${ck ? html`<${Score} a=${right} b=${keys.length} />` : null}
      </div>
      ${ck && right === keys.length ? html`<${Scr} out=${out} />` : html`<p className="hf-hand">${T(hint || tt(ar, 'tap a gap until the right piece shows', 'دوس على الفراغ لحد ما تيجي القطعة الصح'))}</p>`}
    </div>`;
  }

  /* ── find the errors. bugs[line] = { t: [type en, ar], f: corrected line, en, ar, x: an extra one outside the five } ── */
  const TY = { s: ['Syntax error', 'غلطة syntax'], l: ['Logic error', 'غلطة logic'], r: ['Run-time error', 'غلطة وقت التشغيل'], n: ['Follows from it', 'تصليح تابع'] };
  function Bug({ id, lines, bugs, out }) {
    const ar = useAr();
    const [f, setF] = H.K.useSlot(id, {});
    const [fix, setFix] = H.K.useSlot(id + ':f', false);
    const [cur, setCur] = H.K.useSlot(id + ':k', null);
    const five = Object.keys(bugs).filter(k => !bugs[k].x), found = five.filter(k => f[k]).length, b = cur != null ? bugs[cur] : null;
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-cpF-ln">${lines.map((l, i) => { const g = bugs[i]; return html`<button key=${i} className=${fix && g ? 'fix' : f[i] ? (g ? (g.x ? 'ext' : 'bad') : 'fine') : ''} aria-pressed=${String(cur === i)} onClick=${() => { setF(Object.assign({}, f, { [i]: true })); setCur(i); }}>${fix && g ? g.f : l}</button>`; })}</div>
      ${fix && cur == null ? html`<${Scr} out=${out} />` : html`<p className="hf-cpF-fb">${T(cur == null ? tt(ar, 'Tap every line you think is wrong.', 'دوس على كل سطر شايفه غلط.') : b ? '<b>' + TY[b.t][ar ? 1 : 0] + (b.x ? tt(ar, ', extra', '، زيادة') : '') + '.</b> ' + b[ar ? 'ar' : 'en'] : tt(ar, 'That line is fine.', 'السطر ده سليم.'))}</p>`}
      <div className="hf-row">
        <button className="hf-btn solid" onClick=${() => { const n = {}; if (!fix) five.forEach(k => { n[k] = true; }); setF(fix ? {} : Object.assign({}, f, n)); setFix(!fix); setCur(null); }}>${fix ? (ar ? 'رجّع الأصل' : 'Back to the paper') : (ar ? 'البرنامج المتصلح' : 'Corrected program')}</button>
        <${Score} a=${found} b=${five.length} /></div></div>`;
  }

  /* ── step through a run: steps = [{ on, v: {name: value}, out, cap: [en, ar] }] ── */
  function Trace({ id, lines, steps, draw }) {
    const ar = useAr();
    const [i, setI] = H.K.useSlot(id, 0);
    const s = steps[i], p = i ? steps[i - 1].v : {};
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <${Cd} lines=${lines} on=${s.on} />
      ${draw ? draw(s) : null}
      <div className="hf-cpF-vars">${Object.keys(s.v).map(k => html`<span key=${k} className=${p[k] !== s.v[k] ? 'ch' : ''}>${k} = ${s.v[k]}</span>`)}</div>
      <${Scr} out=${[s.out || ' ']} />
      <p className="hf-cpF-fb" style=${{ minHeight: '40px' }}>${T(s.cap[ar ? 1 : 0])}</p>
      <div className="hf-row"><button className="hf-btn" disabled=${i === 0} onClick=${() => setI(i - 1)}>${ar ? 'ارجع' : 'Back'}</button><button className="hf-btn solid" disabled=${i === steps.length - 1} onClick=${() => setI(i + 1)}>${ar ? 'الخطوة الجاية' : 'Next step'}</button><${Score} a=${i + 1} b=${steps.length} /></div></div>`;
  }

  // A written question from a past paper: say your answer first, then uncover the points one at a time
  function Ans({ id, src, q, pts }) {
    const ar = useAr();
    const [n, setN] = H.K.useSlot(id, 0);
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <${Ask} src=${src} q=${q} />
      ${n === 0 ? html`<p className="hf-hand">${tt(ar, 'Write yours first. Then uncover ours.', 'اكتب إجابتك إنت الأول، وبعدين اكشف بتاعتنا.')}</p>` : null}
      <div className="hf-cpF-pts">${pts.slice(0, n).map((x, i) => html`<p key=${i} className="hf-in"><i>${i + 1}</i>${T(x[ar ? 1 : 0])}</p>`)}</div>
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
      <div className="hf-cpF-tf" style=${cols ? { gridTemplateColumns: cols } : null}>${heads.map((h, i) => html`<span key=${'h' + i}>${T(h)}</span>`)}${rows.map((r, i) => [html`<b key=${i + 'l'}>${T(r[0])}</b>`, cell(i, 'a', r[1]), cell(i, 'b', r[2])])}</div>
      <div className="hf-row"><button className="hf-btn solid" onClick=${() => { const n = {}; if (!all) rows.forEach((_, i) => { n[i + 'a'] = true; n[i + 'b'] = true; }); setO(n); }}>${all ? (ar ? 'خبّي الكل' : 'Cover all') : (ar ? 'اكشف الكل' : 'Uncover all')}</button></div></div>`;
  }
  function TFq({ id, items }) {
    const ar = useAr();
    const [v, setV] = H.K.useSlot(id, {});
    const [ck, setCk] = H.K.useSlot(id + ':c', false);
    const right = items.filter((x, i) => v[i] === x[1]).length;
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '6px' }}>
      <div className="hf-cpF-tfq">${items.map((x, i) => html`<div key=${i} className=${ck && v[i] != null ? (v[i] === x[1] ? 'ok' : 'no') : ''}>
        <span className="s"><bdi dir="ltr" style=${{ display: 'block', textAlign: 'left' }}>${x[0]}</bdi>${ck ? html`<small>${T(x[ar ? 3 : 2])}</small>` : null}</span>
        <span className="ch">${[true, false].map(b => html`<button key=${String(b)} aria-pressed=${String(v[i] === b)} onClick=${() => { setCk(false); setV(Object.assign({}, v, { [i]: b })); }}>${b ? (ar ? 'ص' : 'T') : (ar ? 'غ' : 'F')}</button>`)}</span></div>`)}</div>
      <div className="hf-row">
        <button className="hf-btn solid" disabled=${!Object.keys(v).length} onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button>
        <button className="hf-btn" onClick=${() => { const o = {}; items.forEach((x, i) => { o[i] = x[1]; }); setV(o); setCk(true); }}>${ar ? 'اعرض الإجابات' : 'Show the answers'}</button>
        ${ck ? html`<${Score} a=${right} b=${items.length} />` : null}
      </div></div>`;
  }

  /* ── flowcharts: the same shapes as the visuals of Lecture 1 ── */
  const pj = a => a.map(p => p.join(',')).join(' ');
  function Shape({ t, x, y, w, h, c }) {
    const l = x - w / 2, r = x + w / 2, a = y - h / 2, b = y + h / 2, k = Math.min(11, w / 5);
    if (t === 'term') return html`<rect x=${l} y=${a} width=${w} height=${h} rx=${h / 2} className=${c} />`;
    if (t === 'io') return html`<polygon points=${pj([[l + k, a], [r, a], [r - k, b], [l, b]])} className=${c} />`;
    if (t === 'dec') return html`<polygon points=${pj([[x, a], [r, y], [x, b], [l, y]])} className=${c} />`;
    return html`<rect x=${l} y=${a} width=${w} height=${h} className=${c} />`;
  }
  const tip = p => { const [x, y] = p[p.length - 1], [u, v] = p[p.length - 2], a = Math.atan2(y - v, x - u), q = d => [x - 9 * Math.cos(a + d), y - 9 * Math.sin(a + d)].map(z => z.toFixed(1)); return pj([[x, y], q(.46), q(-.46)]); };
  // nodes: [id, shape, x, y, w, h, line, line...]; edges: [from, to, points, label, [x, y]]; runs: [label en, label ar, [ids in order], output]
  function Chart({ id, H: ht, nodes, edges, runs }) {
    const ar = useAr();
    const [k, setK] = H.K.useSlot(id, 0);
    const way = runs[k][2], on = n => way.includes(n), pair = e => way.some((n, i) => n === e[0] && way[i + 1] === e[1]);
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-cpF-tabs" role="group">${runs.map((r, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${T(r[ar ? 1 : 0])}</button>`)}</div>
      <svg className="hf-cpF-svg" viewBox=${'0 0 310 ' + ht} role="img" aria-label=${ar ? 'رسمة الـ flowchart' : 'Flowchart'}>
        ${edges.map((e, j) => html`<g key=${'e' + j}><polyline points=${pj(e[2])} className=${'ln' + (pair(e) ? ' on' : '')} /><polygon points=${tip(e[2])} className=${'hd' + (pair(e) ? ' on' : '')} />${e[3] ? html`<text x=${e[4][0]} y=${e[4][1]} className="yn">${e[3]}</text>` : null}</g>`)}
        ${nodes.map(n => html`<g key=${n[0]}><${Shape} t=${n[1]} x=${n[2]} y=${n[3]} w=${n[4]} h=${n[5]} c=${'sh' + (on(n[0]) ? ' on' : '')} />${n.slice(6).map((s, j, a) => html`<text key=${j} x=${n[2]} y=${n[3] + 5 + (j - (a.length - 1) / 2) * 17} textAnchor="middle">${s}</text>`)}</g>`)}
      </svg>
      <${Scr} out=${[runs[k][3] || ' ']} /></div>`;
  }
  // pick the flowchart shape of every step
  const SH = ['term', 'io', 'proc', 'dec'];
  function Shapes({ id, items }) {
    const ar = useAr();
    const [v, setV] = H.K.useSlot(id, {});
    const [ck, setCk] = H.K.useSlot(id + ':c', false);
    const nm = ar ? ['بيضاوي', 'متوازي أضلاع', 'مستطيل', 'معين'] : ['oval', 'parallelogram', 'rectangle', 'diamond'];
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-cpF-spk">${items.map((x, i) => html`<div key=${i} className=${ck && v[i] != null ? (v[i] === x[2] ? 'ok' : 'no') : ''}><span>${T(x[ar ? 1 : 0])}</span>
        <span className="ch" dir="ltr">${SH.map((s, j) => html`<button key=${s} aria-label=${nm[j]} title=${nm[j]} aria-pressed=${String(v[i] === j)} onClick=${() => { setCk(false); setV(Object.assign({}, v, { [i]: j })); }}><svg width="28" height="20" viewBox="0 0 28 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><${Shape} t=${s} x=${14} y=${10} w=${24} h=${s === 'dec' ? 17 : 13} /></svg></button>`)}</span></div>`)}</div>
      <div className="hf-row"><button className="hf-btn solid" disabled=${!Object.keys(v).length} onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button>
        <button className="hf-btn" onClick=${() => { const o = {}; items.forEach((x, i) => { o[i] = x[2]; }); setV(o); setCk(true); }}>${ar ? 'اعرض الإجابات' : 'Show the answers'}</button>
        ${ck ? html`<${Score} a=${items.filter((x, i) => v[i] === x[2]).length} b=${items.length} />` : null}</div></div>`;
  }
  const ALL = [1, 2, 3, 4, 5, 6, 7, 8, 9];

  /* ── the programs of the past papers with gaps (all compiled and run) ── */
  const G = {
    digits: { lines: ['int number, sum = ⟦1¦*0¦125⟧;', 'cout << "Please enter number ";', 'cin >> number;', '⟦if¦*while⟧ (number > 0) {', '  sum = sum + number ⟦/¦*%⟧ 10;', '  number = number ⟦%¦*/¦-⟧ 10;', '}', 'cout << "The sum =" << sum;'], out: ['Please enter number ~125~', 'The sum =8'] },
    stop: { lines: ['int number;', 'cout << "Enter a number: ";', 'cin >> number;', 'while (number ⟦==¦*!=¦<⟧ 999) {', '  if (number ⟦>¦*>=¦<=⟧ 100)', '    cout << number << endl;', '  cout << "Enter a number: ";', '  ⟦number++;¦*cin >> number;¦break;⟧', '}'], out: ['Enter a number: ~99~', 'Enter a number: ~250~', '250', 'Enter a number: ~999~'] },
    marks: { lines: ['int invalid = ⟦1¦*0⟧; float mark;', 'cin >> mark;', 'while (mark<0 ⟦&&¦*||⟧ mark>100) {', '  ⟦mark++¦*invalid++⟧;', '  cout << "Enter again: ";', '  cin >> mark;', '}', 'if (mark ⟦>=¦*>⟧ 50)', '  cout << "Passed" << endl;', 'else', '  cout << "Failed" << endl;', 'cout << "Invalid: " << invalid;'], out: ['~120~', 'Enter again: ~51~', 'Passed', 'Invalid: 1'] },
    cont: { lines: ['for (int i=5; i<=50; ⟦i++¦*i+=5⟧) {', '  if (i == 25 ⟦&&¦*||⟧ i == 45)', '    ⟦break¦*continue⟧;', '  cout << i << " ";', '}'], out: ['5 10 15 20 30 35 40 50 '] },
    names: { lines: ['string names[10];', 'float marks[10], sum = 0;', 'for (int i = 0; i < 10; i++) {', '  cin >> names[i] >> marks[i];', '  sum = sum + marks[i];', '}', 'cout << "Average = " << sum/⟦9¦*10⟧', '     << endl;', 'float high = marks[⟦10¦1¦*0⟧];', 'for (int i = 1; i < 10; i++)', '  if (marks[i] > high)', '    high = marks[i];', 'for (int i = 0; i < 10; i++)', '  if (marks[i] ⟦=¦*==¦>⟧ high)', '    cout << ⟦high¦*names[i]⟧ << endl;'], in: 'Ali 40 Mona 48 Omar 30 Sara 48 Hana 25 Adam 33 Nour 41 Amr 20 Laila 37 Ziad 28', out: ['Average = 35', 'Mona', 'Sara'] },
    temps: { lines: ['const int DAYS = 365;', 'float temp[DAYS];', 'for (int i = 0; i<DAYS; i++) {', '  cin >> temp[i];', '  while (temp[i] < ⟦0¦*-25⟧ ||', '         temp[i] > 100)', '    cin >> temp[i];', '}', 'float max = temp[0];', 'for (int i = 1; i < DAYS; i++)', '  if (temp[i] ⟦<¦*>⟧ max)', '    max = temp[i];', 'cout << max << endl;', 'for (int i = 0; i < DAYS; i++)', '  if (temp[i] > 30)', '    cout << ⟦i¦*i + 1¦temp[i]⟧ << " ";'], in: ['20 35 150 31 ' + '10 '.repeat(362)].join(), out: ['35', '2 3 '] },
    look: { lines: ['string name;', 'cin >> name;', 'for (int i = 0; i < 5; i++)', '  if (⟦grades¦*names⟧[i] == name)', '    cout << grades[i] << endl;', 'int best = 0;', 'for (int i = 1; i < 5; i++)', '  if (grades[i] > grades[⟦i¦*best⟧])', '    best = ⟦grades[i]¦*i⟧;', 'cout << ⟦grades¦*names⟧[best];'], out: ['~Doaa~', '10', 'Ali'] },
    evod: { lines: ['const int SIZE = 100;', 'int numbers[SIZE];', 'int even = 0, odd = 0;', 'for (int i = 0; i ⟦<=¦*<⟧ SIZE; i++)', '  cin >> numbers[i];', 'for (int i = 0; i < SIZE; i++)', '  if (⟦i¦*numbers[i]⟧ % 2 == 0)', '    even++;', '  else', '    ⟦even¦*odd⟧++;', 'cout << even << " even, "', '     << odd << " odd";'], in: Array.from({ length: 100 }, (_, i) => i + 1).join(' '), out: ['50 even, 50 odd'] },
    diag: { lines: ['int X[5][5], sum = 0;', 'for (int i = 0; i < 5; i++)', '  for (int j = 0; j < 5; j++)', '    cin >> X⟦[i]¦[i, j]¦*[i][j]⟧;', 'for (int i = 0; i < 5; i++)', '  for (int j = 0; j < 5; j++)', '    if (⟦i < j¦i = j¦*i == j⟧)', '      sum = sum + X[i][j];', 'cout << "Sum = " << sum;'], in: Array.from({ length: 25 }, (_, i) => i + 1).join(' '), out: ['Sum = 65'] },
    table: { lines: ['const int arraySize = 3;', 'int table[arraySize]', '         ⟦[9]¦*[arraySize]¦(3)⟧;', 'for (i=0; i<arraySize; i++)', '  for (j=0; j<arraySize; j++)', '    table[i][j] = ⟦i * j¦*i + j¦i⟧;', 'for (i=0; i<arraySize; i++) {', '  for (j=0; j<arraySize; j++)', '    cout << table[i][j]', '         << ⟦"\\n"¦*"\\t"⟧;', '  ⟦i++¦*cout << endl⟧;', '}'], out: ['0\t1\t2\t', '1\t2\t3\t', '2\t3\t4\t'] },
    prime: { lines: ['int isPrime(int n) {', '  if (n ⟦>¦*<⟧ 2) return 0;', '  for (int i = ⟦1¦*2¦0⟧; i < n; i++)', '    if (n % i == ⟦1¦*0⟧)', '      return ⟦1¦*0⟧;', '  return ⟦0¦*1⟧;', '}', 'int main() {', '  int num; cin >> num;', '  if (isPrime(num) == 1)', '    cout << "prime";', '  else', '    cout << "not prime";', '}'], out: ['~13~', 'prime'] },
    evodd: { lines: ['void Even_odd(int)⟦{¦*;⟧', 'int main() {', '  int number;', '  cin >> number;', '  ⟦x = Even_odd¦*Even_odd⟧(number);', '  return 0;', '}', '⟦int¦*void⟧ Even_odd(int n) {', '  if (n ⟦/¦*%⟧ 2 == 0)', '    cout << "Even";', '  else', '    cout << "odd";', '}'], out: ['~7~', 'odd'] },
    circ: { lines: ['double circleArea(double r) {', '  return 3.14159 * ⟦r^2¦r * 2¦*r * r⟧;', '}', 'int main() {', '  double radius;', '  cout << "Radius: ";', '  cin >> radius;', '  cout << circleArea(⟦r¦*radius⟧);', '  return 0;', '}'], out: ['Radius: ~2~', '12.5664'] },
    bal: { lines: ['#include <iostream>', '#include ⟦<iomanip>¦*<cmath>⟧', 'using namespace std;', 'int main() {', '  double ib, p, B;', '  int n;', '  cin >> ib >> p >> n;', '  B = ib * pow(⟦p/100¦*1 + p/100.0⟧,', '               ⟦p¦*n⟧);', '  cout << B;', '  return 0;', '}'], out: ['~1000 5 2~', '1102.5'] },
    area: { lines: ['double ⟦circle¦*area⟧(double r) {', '  return 3.14 * r * r;', '}', 'double area(double b, ⟦h¦*double h⟧)', '{', '  return ⟦1/2¦*0.5⟧ * b * h;', '}', 'int main() {', '  double r, b, h;', '  cin >> r >> b >> h;', '  cout << area(⟦r, r¦*r⟧) << endl;', '  cout << area(⟦b¦*b, h⟧) << endl;', '}'], out: ['~5 6 7~', '78.5', '21'] },
    low: { lines: ['int a[6], low = 0;', 'for (int i = 0; i < 6; i++)', '  cin >> a[i];', 'for (int i = 1; i < 6; i++)', '  if (a[i] ⟦>¦*<⟧ a[low])', '    low = ⟦a[i]¦*i⟧;', 'cout << a[low] << " is number "', '     << ⟦low¦*low + 1⟧;'], out: ['~8 3 9 1 7 4~', '1 is number 4'] },
    fifty: { lines: ['int number, pos = 0, neg = 0;', 'float sum = 0;', 'for (int i=1; i⟦<¦*<=⟧50; i++) {', '  cin >> number;', '  if (number >= 0) {', '    sum = sum + number;', '    ⟦i++¦*pos++⟧;', '  }', '  else', '    neg++;', '}', 'cout << sum / ⟦50¦*pos⟧ << endl;', 'cout << neg;'], in: Array.from({ length: 50 }, (_, i) => i - 10).join(' '), out: ['19.5', '10'] },
    sal: { lines: ['float s1, s2, s3, avg;', 'cin >> s1 >> s2 >> s3;', 'avg = ⟦s1+s2+s3/3¦*(s1+s2+s3)/3⟧;', 'if (avg > 10000)', '  cout << "Rich";', 'else if (avg ⟦>¦*>=⟧ 2000)', '  cout << "Moderate";', '⟦default:¦*else⟧', '  cout << "Poor";'], out: ['~2000 2000 2000~', 'Moderate'] },
    day: { lines: ['switch (⟦case¦*day⟧) {', '  case 1: cout << "Sunday";', '          ⟦continue¦*break⟧;', '  case 2: cout << "Monday";', '          break;', '  // ... the same up to case 7', '  ⟦else¦*default⟧:', '    cout << "Invalid day";', '}'], out: ['~9~', 'Invalid day'] }
  };

  /* ── the programs with errors, as printed (long messages and lines cut to fit) ── */
  const B = {
    f25: { lines: ['#include <iostream>;', 'using namespace std;', 'int main ( ) {', 'int number[50];', 'int total =1, average;', 'for(int i=0;i<50;i++)', '{cout<< " Enter a number";', ' cin>> number[i];', ' total + number[i] = total;}', 'average = total/0;', 'cout<< "The average is: "', '    >> average;', 'return 0;}'],
      bugs: { 0: { t: 's', f: '#include <iostream>', en: 'A `#include` line does not end with a semicolon. (g++ only warns ‡.)', ar: 'سطر الـ `#include` مابيتقفلش بـ semicolon. (الـ compiler بتاعنا بيدي warning بس ‡.)' },
        4: { t: 'l', f: 'int total =0, average;', en: 'A total starts from 0. From 1 the result is always 1 too big.', ar: 'المجموع بيبدأ من صفر. لو بدأ من 1 الناتج هيزيد 1 دايمًا.' },
        8: { t: 's', f: ' total = total + number[i];}', en: 'The left side of = must be a variable: `total = total + number[i];`', ar: 'اللي على شمال علامة = لازم يكون متغير: `total = total + number[i];`' },
        9: { t: 'r', f: 'average = total/50;', en: 'Division by zero: the program crashes. Divide by 50.', ar: 'قسمة على صفر، والبرنامج بيقف وهو شغال. اقسم على 50.' },
        11: { t: 's', f: '    << average;', en: '`cout` uses `<<`. The other one is for `cin`.', ar: 'الـ `cout` بتاخد `<<`، والتانية بتاعة الـ `cin`.' } }, in: 'n50', out: ['The average is: 25'] },
    f22: { lines: ['int total =0, counter =50,', '    average, number;', 'cout<< "Enter 50 numbers";', 'Do', '{cout<< " Enter a number";', ' cin>> number;', ' total + number = total;', ' number = number + 1;}', ' while (counter >50);', 'average = number + counter;', 'cout<< "The average is: "', '    << average;'],
      bugs: { 0: { t: 'l', f: 'int total =0, counter =0,', en: 'The counter must start from 0.', ar: 'العداد لازم يبدأ من صفر.' },
        3: { t: 's', x: 1, f: 'do', en: 'C++ is case sensitive: `do`. That makes six; probably a typing slip, so write it as an extra line.', ar: 'اللغة case sensitive، فالصح `do`. كده بقوا ستة، وغالبًا دي غلطة طباعة، فاكتبها سطر زيادة.' },
        6: { t: 's', f: ' total = total + number;', en: 'The left side of = must be a variable: `total = total + number;`', ar: 'اللي على شمال علامة = لازم يكون متغير: `total = total + number;`' },
        7: { t: 'l', f: ' counter = counter + 1;}', en: 'It changes the number the user typed. The counter must grow.', ar: 'كده بيغيّر الرقم اللي المستخدم كتبه. اللي لازم يزيد هو العداد.' },
        8: { t: 'l', f: ' while (counter <50);', en: 'Repeat while fewer than 50 numbers were read.', ar: 'كرّر طول ما اللي اتقرا أقل من 50 رقم.' },
        9: { t: 'l', f: 'average = total / counter;', en: 'Average = total divided by the count.', ar: 'المتوسط هو المجموع على العدد.' } }, in: 'n50', out: ['The average is: 25'] },
    f21: { lines: ['#include <iostream>', 'using namespace std', 'int main() {', 'double numbers[5] =', '  {7, 5, 6, 12, 35, 27};', 'double sum = 0;', 'double average;', 'for (int i=0; i<5; i--) {', ' sum += n;', 'cout << "Their Sum = "', '     << sum << endl;', 'average = sum / 5;', 'cout << "Their Average = "', '     << average << endl;', 'return 0;}'],
      bugs: { 1: { t: 's', f: 'using namespace std;', en: 'The semicolon is missing.', ar: 'الـ semicolon ناقصة.' },
        3: { t: 's', f: 'double numbers[6] =', en: 'Six values in five places: compilation error. Write `[6]`.', ar: 'ست قيم في خمس أماكن، وده compilation error. اكتب `[6]`.' },
        7: { t: 'l', f: 'for (int i=0; i<6; i++) {', en: '`i--` goes 0, -1, -2 and never reaches the end. Write `i++` (and `i<6`).', ar: 'مع `i--` القيمة بتنزل ومابتوصلش للآخر. اكتب `i++` (ومعاها `i<6`).' },
        8: { t: 's', f: ' sum += numbers[i];', en: 'n is not declared. Add the element: `numbers[i]`.', ar: 'المتغير n مش متعرّف. اجمع العنصر نفسه: `numbers[i]`.' },
        9: { t: 's', f: '} cout << "Their Sum = "', en: 'The loop brace `}` is never closed. Close it before this line.', ar: 'القوس `}` بتاع الـ loop مش مقفول. اقفله قبل السطر ده.' },
        11: { t: 'n', x: 1, f: 'average = sum / 6;', en: 'With six elements the average is `sum / 6`.', ar: 'بعد ما بقوا ست عناصر، المتوسط `sum / 6`.' } }, out: ['Their Sum = 92', 'Their Average = 15.3333'] },
    ours: { lines: ['#include <iostream>', 'using namespace std;', 'int larger(int a, int b) {', '  if (a > b)', '    return a;', '  else (a < b)', '    return b;', '}', 'int main() {', '  int x, y', '  cin << x << y;', '  cout << Larger(x, y);', '  return "0";', '}'],
      bugs: { 5: { t: 's', f: '  else', en: '`else` takes no condition.', ar: 'الـ `else` مابتاخدش شرط.' },
        9: { t: 's', f: '  int x, y;', en: 'The semicolon is missing.', ar: 'الـ semicolon ناقصة.' },
        10: { t: 's', f: '  cin >> x >> y;', en: '`cin` uses `>>`.', ar: 'الـ `cin` بتاخد `>>`.' },
        11: { t: 's', f: '  cout << larger(x, y);', en: 'C++ is case sensitive: the function is `larger`.', ar: 'اللغة case sensitive، واسم الـ function هو `larger`.' },
        12: { t: 's', f: '  return 0;', en: '`"0"` is text. `main` returns an int.', ar: 'اللي بين الـ quotes كلام: `"0"`. و main بترجّع int.' } }, in: '4 9', out: ['9'] }
  };
  // Final 2020/21: five fragments, one mark each
  const FR = [
    { lines: ['int arrayB[4][3]=', ' { {1},{2,3},{4},{5,6},{7} };', 'for(int i=0;i<3;i++)', '{ for(int j=0;j<4;j++)', '    cout<< arrayB[i][j];', '  cout<<endl; }'], bugs: { 0: { t: 's', f: 'int arrayB[5][3]=', en: 'Five rows of values in an array of 4 rows. Write `[5][3]`.', ar: 'خمس صفوف قيم في array فيها 4 صفوف. اكتب `[5][3]`.' }, 2: { t: 'l', f: 'for(int i=0;i<5;i++)', en: 'The limits are swapped: i walks over the rows.', ar: 'الحدود متبدلة: الـ i بتمشي على الصفوف.' }, 3: { t: 'l', f: '{ for(int j=0;j<3;j++)', en: 'The limits are swapped: j walks over the columns.', ar: 'الحدود متبدلة: الـ j بتمشي على الأعمدة.' } }, out: ['100', '230', '400', '560', '700'] },
    { lines: ['int y;', 'const int x;', 'x = 7;', 'y = x +2', 'cout<<y;'], bugs: { 1: { t: 's', f: 'const int x = 7;', en: 'A constant takes its value in the declaration.', ar: 'الـ constant بياخد قيمته في سطر التعريف.' }, 2: { t: 's', f: '', en: 'A constant cannot be assigned later. Delete the line.', ar: 'الـ constant ماينفعش ياخد قيمة بعدين. امسح السطر.' }, 3: { t: 's', f: 'y = x +2;', en: 'The semicolon is missing.', ar: 'الـ semicolon ناقصة.' } }, out: ['9'] },
    { lines: ['void odd_even ( int ) ;', 'void main ( )', '{ int number,x ;', ' cout << " Enter a number: " ;', ' cin >> number ;', ' x = odd_even ( number ) }'], bugs: { 1: { t: 's', x: 1, f: 'int main ( )', en: 'Standard C++ wants `int main` ‡, although the slides use `void main`.', ar: 'الـ C++ القياسية عايزة `int main` ‡، مع إن السلايدز كاتبة `void main`.' }, 5: { t: 's', f: ' odd_even ( number ) ; }', en: 'A void function returns nothing, so nothing to store in x. The semicolon is missing too.', ar: 'الـ void مابترجّعش حاجة تتخزن في x. وكمان الـ semicolon ناقصة.' } }, out: [' Enter a number: ~7~', 'odd'] },
    { lines: ['if ( age >= 65 );', 'cout >> "Age >= 65" << endl;', 'else', 'cout >> "Age < 65 << endl";'], bugs: { 0: { t: 's', f: 'if ( age >= 65 )', en: 'This semicolon ends the if, so `else` has no if.', ar: 'الـ semicolon دي بتقفل الـ if، فالـ `else` بقت من غير if.' }, 1: { t: 's', f: 'cout << "Age >= 65" << endl;', en: '`cout` uses `<<`.', ar: 'الـ `cout` بتاخد `<<`.' }, 3: { t: 's', f: 'cout << "Age < 65" << endl;', en: 'Two here: `<<`, and the closing quote belongs before `<< endl`.', ar: 'هنا غلطتين: علامة `<<`، والـ quote اللي بتقفل مكانها قبل `<< endl`.' } }, out: ['Age < 65'] },
    { lines: ['if ( c => 7 )', 'cout << " c is less than 7\\n ";'], bugs: { 0: { t: 's', f: 'if ( c < 7 )', en: 'There is no `=>`; it is written `>=`. To fit the message, the condition is `c < 7`.', ar: 'مفيش علامة `=>`، وبتتكتب `>=`. وعشان تمشي مع الرسالة، الشرط `c < 7`.' } }, out: [' c is less than 7'] }
  ];
  function Frag() {
    const [k, setK] = H.K.useSlot('frag', 0);
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '8px' }}><div className="hf-cpF-tabs" dir="ltr" role="group">${['a', 'b', 'c', 'd', 'e'].map((x, j) => html`<button key=${x} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x}</button>`)}</div>
      <${Bug} key=${k} id=${'fr' + k} lines=${FR[k].lines} bugs=${FR[k].bugs} out=${FR[k].out} /></div>`;
  }

  /* ── the traces, computed here step by step ── */
  const RUN = {};
  (() => {
    let n = 125, sum = 0; const S = [{ on: 0, v: { number: 125, sum: 0 }, cap: ['Start: the sum is empty.', 'البداية: المجموع فاضي.'] }];
    while (n > 0) {
      const d = n % 10; sum += d; S.push({ on: 2, v: { number: n, sum }, cap: ['The last digit is ' + d + '. Add it.', 'آخر رقم هو ' + d + '، نجمعه.'] });
      n = Math.floor(n / 10); S.push({ on: 3, v: { number: n, sum }, cap: n ? ['Drop the last digit: ' + n + ' is left.', 'نشيل آخر رقم، ويفضل ' + n + '.'] : ['Nothing is left, so the loop stops.', 'مابقاش فيه أرقام، فالـ loop بتقف.'] });
    }
    S.push({ on: 5, v: { number: n, sum }, out: 'The sum =' + sum, cap: ['Print after the loop.', 'الطباعة بعد الـ loop.'] }); RUN.digits = S;
    const D = [{ on: [0, 1, 2], v: { i: '?' }, r: -1, cap: ['The two loops store i + j in every box.', 'الـ loop المزدوجة بتخزن i + j في كل خانة.'] }]; let o = '';
    for (let i = 0; i < 5; i++) { o += i + i; D.push({ on: [3, 4], v: { i }, r: i, out: o, cap: ['a[' + i + '][' + i + '] = ' + i + ' + ' + i + ' = ' + (i + i) + '. No space, no new line.', 'الخانة <bdi dir="ltr">a[' + i + '][' + i + ']</bdi> فيها ' + (i + i) + '. من غير مسافة ولا سطر جديد.'] }); }
    RUN.diag = D;
    const a = [0, 2, 4, 6, 7, 5, 3]; let res = 0; const R = [{ on: 2, v: { n: '?', result: 0 }, r: -1, cap: ['Seven elements: the indexes are 0 to 6.', 'سبع عناصر، يعني الـ index من 0 لـ 6.'] }];
    a.forEach((x, k) => { res += x; R.push({ on: 4, v: { n: k, result: res }, r: k, cap: ['Add array[' + k + '] = ' + x + '.', 'نجمع العنصر رقم ' + k + ' وقيمته ' + x + '.'] }); });
    R.push({ on: 3, v: { n: 7, result: res + ' + ?' }, r: 7, cap: ['`7 < 8` is true, so it also reads array[7]: outside the array, an unknown value.', 'الشرط `⁦7 < 8⁩` صح، فبيقرا كمان خانة بره الـ array، وقيمتها مش معروفة.'] }); RUN.garb = R;
  })();
  const TL = {
    digits: ['int number = 125, sum = 0;', 'while (number > 0) {', '  sum = sum + number % 10;', '  number = number / 10; }', '', 'cout << "The sum =" << sum;'],
    diag: ['for(i=0;i<5;i++)', '  for(j=0;j<5;j++)', '    a[i][j]=i+j;', 'for(i=0;i<5;i++)', '  cout<< a[i][i];'],
    garb: ['int array[] =', '  {0, 2, 4, 6, 7, 5, 3};', 'int n, result = 0;', 'for (n = 0 ;n < 8 ;n++) {', '  result += array[n]; }', 'cout << result;']
  };
  const Grid5 = s => html`<div className="hf-cpF-grid" style=${{ gridTemplateColumns: 'repeat(5, 40px)' }}>${[0, 1, 2, 3, 4].map(i => [0, 1, 2, 3, 4].map(j => html`<span key=${i + '-' + j} className=${i === j && i < s.r ? 'was' : i === j && i === s.r ? 'cur' : ''}>${i + j}</span>`))}</div>`;
  const Row8 = s => html`<div className="hf-cpF-grid" style=${{ gridTemplateColumns: 'repeat(8, 34px)' }}>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => html`<span key=${'h' + i} className="h">${i}</span>`)}${[0, 2, 4, 6, 7, 5, 3, '?'].map((x, i) => html`<span key=${i} className=${(i === 7 ? 'out ' : '') + (i < s.r ? 'was' : i === s.r && i < 7 ? 'cur' : '')}>${x}</span>`)}</div>`;

  /* ── the flowcharts of the midterms ── */
  const FC = {
    day: { H: 348, nodes: [['s', 'term', 85, 15, 80, 26, 'Start'], ['i', 'io', 85, 60, 130, 28, 'Input day'], ['d1', 'dec', 85, 109, 130, 46, 'day = 1?'], ['o1', 'io', 232, 109, 110, 28, '"Sunday"'], ['d2', 'dec', 85, 170, 130, 46, 'day = 2?'], ['o2', 'io', 232, 170, 110, 28, '"Monday"'], ['d7', 'dec', 85, 237, 130, 46, 'day = 7?'], ['o7', 'io', 232, 237, 110, 28, '"Saturday"'], ['x', 'io', 85, 291, 150, 28, '"Invalid day"'], ['e', 'term', 85, 331, 80, 26, 'End']],
      edges: [['s', 'i', [[85, 28], [85, 45]]], ['i', 'd1', [[85, 74], [85, 85]]], ['d1', 'o1', [[150, 109], [181, 109]], 'Yes', [151, 102]], ['d1', 'd2', [[85, 132], [85, 146]], 'No', [92, 144]], ['d2', 'o2', [[150, 170], [181, 170]], 'Yes', [151, 163]], ['d2', 'd7', [[85, 193], [85, 213]], 'No: 3, 4, 5, 6 the same way', [92, 205]], ['d7', 'o7', [[150, 237], [181, 237]], 'Yes', [151, 230]], ['d7', 'x', [[85, 260], [85, 276]], 'No', [92, 272]], ['x', 'e', [[85, 305], [85, 317]]],
        ['o1', 'e', [[283, 109], [301, 109], [301, 331], [126, 331]]], ['o2', 'e', [[283, 170], [301, 170], [301, 331], [126, 331]]], ['o7', 'e', [[283, 237], [301, 237], [301, 331], [126, 331]]]],
      runs: [['day = 1', '<bdi dir="ltr">day = 1</bdi>', ['s', 'i', 'd1', 'o1', 'e'], 'Sunday'], ['day = 7', '<bdi dir="ltr">day = 7</bdi>', ['s', 'i', 'd1', 'd2', 'd7', 'o7', 'e'], 'Saturday'], ['day = 9', '<bdi dir="ltr">day = 9</bdi>', ['s', 'i', 'd1', 'd2', 'd7', 'x', 'e'], 'Invalid day']] },
    sal: { H: 352, nodes: [['s', 'term', 95, 15, 80, 26, 'Start'], ['i', 'io', 95, 60, 150, 28, 'Input s1, s2, s3'], ['p', 'proc', 95, 106, 180, 28, 'avg = (s1+s2+s3) / 3'], ['a', 'dec', 95, 162, 160, 50, 'avg > 10000?'], ['r', 'io', 240, 162, 90, 28, '"Rich"'], ['b', 'dec', 95, 228, 160, 50, 'avg >= 2000?'], ['m', 'io', 240, 228, 100, 28, '"Moderate"'], ['o', 'io', 95, 288, 100, 28, '"Poor"'], ['e', 'term', 95, 335, 80, 26, 'End']],
      edges: [['s', 'i', [[95, 28], [95, 45]]], ['i', 'p', [[95, 74], [95, 91]]], ['p', 'a', [[95, 120], [95, 136]]], ['a', 'r', [[175, 162], [199, 162]], 'Yes', [172, 152]], ['a', 'b', [[95, 187], [95, 202]], 'No', [102, 200]], ['b', 'm', [[175, 228], [194, 228]], 'Yes', [172, 218]], ['b', 'o', [[95, 253], [95, 273]], 'No', [102, 268]], ['o', 'e', [[95, 302], [95, 321]]], ['r', 'e', [[280, 162], [300, 162], [300, 335], [136, 335]]], ['m', 'e', [[285, 228], [300, 228], [300, 335], [136, 335]]]],
      runs: [['12000', '<bdi dir="ltr">12000</bdi>', ['s', 'i', 'p', 'a', 'r', 'e'], 'Rich'], ['10000', '<bdi dir="ltr">10000</bdi>', ['s', 'i', 'p', 'a', 'b', 'm', 'e'], 'Moderate'], ['1500', '<bdi dir="ltr">1500</bdi>', ['s', 'i', 'p', 'a', 'b', 'o', 'e'], 'Poor']] },
    fifty: { H: 347, nodes: [['s', 'term', 125, 15, 80, 26, 'Start'], ['p', 'proc', 125, 60, 210, 28, 'pos, neg, sum = 0,  i = 1'], ['t', 'dec', 125, 113, 120, 46, 'i <= 50?'], ['o', 'io', 252, 113, 104, 46, 'Output', 'sum/pos, neg'], ['e', 'term', 252, 166, 80, 26, 'End'], ['i', 'io', 125, 165, 130, 28, 'Input number'], ['d', 'dec', 125, 217, 160, 48, 'number >= 0?'], ['n', 'proc', 260, 257, 86, 28, 'neg + 1'], ['a', 'proc', 125, 277, 160, 45, 'sum + number', 'pos + 1'], ['c', 'proc', 125, 331, 90, 26, 'i = i + 1']],
      edges: [['s', 'p', [[125, 28], [125, 45]]], ['p', 't', [[125, 74], [125, 89]]], ['t', 'o', [[185, 113], [204, 113]], 'No', [181, 103]], ['o', 'e', [[252, 136], [252, 152]]], ['t', 'i', [[125, 136], [125, 150]], 'Yes', [131, 148]], ['i', 'd', [[125, 179], [125, 192]]], ['d', 'n', [[205, 217], [260, 217], [260, 245]], 'No', [212, 210]], ['d', 'a', [[125, 241], [125, 253]], 'Yes', [131, 252]], ['a', 'c', [[125, 300], [125, 317]]], ['n', 'c', [[260, 271], [260, 331], [171, 331]]], ['c', 't', [[80, 331], [14, 331], [14, 113], [64, 113]]]],
      runs: [['number = 5', '<bdi dir="ltr">number = 5</bdi>', ['t', 'i', 'd', 'a', 'c', 't'], 'pos and sum grow'], ['number = -3', '<bdi dir="ltr">number = -3</bdi>', ['t', 'i', 'd', 'n', 'c', 't'], 'neg grows'], ['i = 51', '<bdi dir="ltr">i = 51</bdi>', ['t', 'o', 'e'], '19.5  10   (for -10 to 39)']] }
  };
  // statements printed in the finals
  const TF = [
    ['The decrement operator (--) decrements by two the value stored in a variable.', false, 'By one.', 'بينقص واحد بس.'],
    ['Loops are used when we need our program to make a choice between two or more items.', false, 'Choice = if and switch. Loops repeat.', 'الاختيار شغل if و switch. الـ loop بتكرر.'],
    ['It is possible to have a function that has no parameters and no return value.', true, 'void f() is legal.', 'ينفع، وبتبقى void وقوسها فاضي.'],
    ['A program must have a main function.', true, 'Execution starts there.', 'التنفيذ بيبدأ منها.'],
    ['Comments are statements in C++.', true, 'Slide: "non executable statement". But a typed key says False: ask.', 'السلايد مسميها statement. بس فيه إجابة مكتوبة بتقول False: اسأل.']
  ];

  H.chapters.cp.final = {
    title: 'Find the Missing Semicolon', kicker: 'Final revision', run: 'final revision',
    ar: { title: 'دوّر على الـ semicolon الناقصة', kicker: 'المراجعة النهائية', run: 'المراجعة النهائية' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Box, Bullets, Talk, Fireside, Chat, Fig, Sort, Match, MCQ, Go, Gap } = K;
      const A = kit.lang === 'ar';
      const t = (en, ar) => M(A ? ar : en);
      const X = (en, ar) => T(A ? ar : en);
      const L = xs => xs.map(x => M(x[A ? 1 : 0]));
      // the doctors' questions (quiz items with src) from any lecture, with the site's Arabic whys
      const AQ = n => (window.AR && window.AR.cp && window.AR.cp.lectures && window.AR.cp.lectures[n] && window.AR.cp.lectures[n].quiz) || [];
      const txt = x => (String(x.q) + ' || ' + x.o.map(o => o[0]).join(' | ')).replace(/<[^>]+>/g, '');
      const mq = (id, re) => { for (const l of kit.course.lectures) { const i = l.quiz.findIndex(x => x.src && re.test(txt(x))); if (i >= 0) return html`<${MCQ} id=${id} q=${l.quiz[i]} why=${AQ(l.n)[i]} />`; } return null; };
      const page = (el, sec) => ({ el, sec });
      const p = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const Tag = ({ children }) => html`<span className="hf-cpF-tag hf-in">${children}</span>`;
      const LT = ({ n }) => html`<${Tag}>${t('Lecture ' + n, 'محاضرة ' + n)}</${Tag}>`;
      const sec = n => t('L' + n + ' · ' + LEC[n - 1].en, 'محاضرة ' + n + ' · ' + LEC[n - 1].ar);
      const know = (n, h, items) => page(html`<${LT} n=${n} /><${H2}>${t(h[0], h[1])}</${H2}><${Kn} items=${L(items)} />`, sec(n));
      const fig = (name, en, ar) => page(html`<${Fig} name=${name} head=${t(en, ar)} />`);
      const watch = (en, ar) => html`<${Box} kind="watch" title=${t('Watch it!', 'خلّي بالك!')}>${p(en, ar)}</${Box}>`;
      const fin = (y, m, term) => t('Final ' + y + (term ? term === 1 ? ', first term' : ', second term' : '') + ' · ' + m + ' marks', 'فاينل ' + y + (term ? term === 1 ? ' الترم الأول' : ' الترم التاني' : '') + ' · ' + m + ' درجات');
      const OURS = t('Fresh practice (ours)', 'تدريب جديد (من عندنا)');
      const gap = (g, hint) => html`<${Gaps} id=${'g-' + g} lines=${G[g].lines} out=${G[g].out} hint=${hint} />`;
      const bug = b => html`<${Bug} id=${'b-' + b} lines=${B[b].lines} bugs=${B[b].bugs} out=${B[b].out} />`;
      const corner = (n, a, b, s) => page(html`<${Tag}>${t('Exam corner ' + n, 'ركن الامتحان ' + n)}</${Tag}>${a}${b || null}`, s);
      return [
        // 0 how to use this book
        page(html`
          <${H2}>${t('How to use this book', 'إزاي تستخدم الكتاب ده')}</${H2}>
          <div className="hf-cpF-steps hf-in">
            <p><b>1</b><span>${X('<b>Rate yourself</b>, one tap per lecture.', '<b>قيّم نفسك</b> بدوسة لكل محاضرة.')}</span></p>
            <p><b>2</b><span>${X('<b>Map and hot list</b>: what the exams ask.', '<b>الخريطة والقايمة</b>: الامتحان بيسأل في إيه.')}</span></p>
            <p><b>3</b><span>${X('<b>The lectures</b>, shaky ones first.', '<b>المحاضرات</b>، والمهزوز الأول.')}</span></p>
            <p><b>4</b><span>${X('<b>The four written types</b>: output, errors, program, flowchart. Use a pen.', '<b>أنواع المقالي الأربعة</b>: ناتج، وأخطاء، وبرنامج، و flowchart. بالقلم.')}</span></p>
          </div>
          <${Ready} />
          <${ReadySum} />`, t('How to use this book', 'إزاي تستخدم الكتاب')),
        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">★</span><span className="t">${A ? html`المراجعة النهائية<br/>البرمجة` : html`Final revision<br/>Programming`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Find the Missing Semicolon', 'دوّر على الـ semicolon الناقصة')}</${H1}></div>
          <${Talk} who="bug">${X('Four finals ask you to find five of us in one program. I hide in the same places every time.', 'أربع فاينلات بيطلبوا منك تطلّع خمسة مننا من برنامج واحد. وأنا بستخبى في نفس الأماكن كل مرة.')}</${Talk}>
          <${Talk} who="compiler" flip=${true}>${X('Good. Then we search the same places every time.', 'حلو، يبقى هندوّر في نفس الأماكن كل مرة.')}</${Talk}>
          ${p('Everything comes from the lectures and from <b>twelve real papers</b>: seven finals and five midterms. The finals have no official key: those answers are ours, and every program was run.', 'كل اللي هنا من المحاضرات ومن <b>12 ورقة امتحان</b>: سبع فاينلات وخمس midterms. الفاينلات مالهاش إجابة رسمية، فإجاباتها من عندنا، وكل برنامج اتشغّل فعلًا.')}
          ${p('<b>‡</b> means: true, but not in the course files.', 'علامة <b>‡</b> معناها إن المعلومة صح بس مش في ملفات المادة.')}`),

        // 2 the big picture
        page(html`<${H2}>${t('Nine lectures on one line', 'تسع محاضرات على خط واحد')}</${H2}><${CourseMap} />
          <${Hand}>${t('tap a stop to see what it asks of you', 'دوس على أي محطة وشوف مطلوب منك إيه')}</${Hand}>`, t('The big picture', 'الصورة الكبيرة')),
        // 3 anatomy
        page(html`<${H2}>${t('Open up a final', 'افتح ورقة الفاينل')}</${H2}><${Paper} />`, t('Anatomy of the final', 'تشريح الفاينل')),
        page(html`
          <${H2}>${t('What the seven papers share', 'السبع ورقات شبه بعض في إيه')}</${H2}>
          <${Stat} items=${[['2 h', t('always two hours, for 60 or 50 marks', 'ساعتين دايمًا، على 60 أو 50 درجة')], ['20', t('marks: ten True or False and ten choices', 'درجة: عشرة صح وغلط وعشرة اختيارات')], ['30-40', t('marks: code on paper', 'درجة كود على الورق')]]} />
          <${Kn} items=${L([
            ['Question 1 never changes: ten True or False, ten choices, one mark each. Many come back word for word.', 'السؤال الأول ثابت: عشرة صح وغلط وعشرة اختيارات، كل واحد بدرجة. وكتير منهم بيرجع بالنص.'],
            ['Questions 2 and 3 are written: programs, outputs, errors.', 'السؤال التاني والتالت مقالي: برامج، ونواتج، وأخطاء.'],
            ['Midterms are 1 hour and 20 marks: a flowchart with its program (10), then five "what prints" lines (10).', 'الـ midterm ساعة و 20 درجة: flowchart ومعاه البرنامج (10)، وبعدهم خمس سطور "هيطبع إيه" (10).']])} />
          <${Hand}>${t('60 marks here means 40 marks of code', 'ورقة الـ 60 فيها 40 درجة كود')}</${Hand}>`),
        page(html`<${H2}>${t('The hot list', 'قايمة الأكتر تكرارًا')}</${H2}><${Hot} />
          <div className="hf-cpF-legend"><span><i className="hf-cpF-c24"></i>${t('finals (of 7)', 'فاينل (من 7)')}</span><span><i className="hf-cpF-c25"></i>${t('midterms (of 5)', 'ميدتيرم (من 5)')}</span></div>`, t('The hot list', 'قايمة الأكتر تكرارًا')),
        page(html`
          <${H2}>${t('Which written question will it be?', 'أنهي سؤال مقالي هييجي؟')}</${H2}>
          ${p('One column per final, by the first year of the paper. 2022/23 has two papers: b is the second term, a is the first.', 'كل عمود فاينل، ومكتوب عليه أول سنة فيه. سنة 2022/23 ليها ورقتين: b التيرم التاني، و a الأول.')}
          <${Matrix} />
          <${Two} a=${[t('Every final', 'كل فاينل'), t('asks you to write at least one function.', 'فيه على الأقل function تكتبها بنفسك.')]} b=${[t('5 of 7', 'خمسة من 7'), t('ask for the highest value in an array.', 'طلبوا أكبر قيمة في array.')]} />
          <${Hand}>${t('no paper repeats last year exactly, but the types do', 'الورقة نفسها مابتتكررش، بس الأنواع بتتكرر')}</${Hand}>`),

        // Lecture 1
        know(1, ['Plan before you type', 'خطط قبل ما تكتب'], [
          ['<b>7 steps</b>: understand, plan the logic, write, translate, test, put into production, maintain.', 'السبع خطوات: <b>افهم، وخطط، واكتب، وترجم، واختبر، وشغّل، وصيانة</b>.'],
          ['<b>Syntax error</b>: breaks the rules of the language; the translator finds it. <b>Logic error</b>: runs, wrong result; testing finds it.', 'الـ <b>syntax error</b> كسر لقواعد اللغة، والـ compiler بيطلّعه. الـ <b>logic error</b> بيشتغل ويطلّع ناتج غلط، والاختبار بيطلّعه.'],
          ['<b>Compiler or interpreter</b> translates high level. <b>Assembler</b> translates assembly.', 'الـ <b>compiler أو الـ interpreter</b> بيترجموا الـ high level. والـ <b>assembler</b> بيترجم الـ assembly.'],
          ['<b>Flowchart</b>: an algorithm drawn with symbols, shapes and arrows.', 'الـ <b>flowchart</b>: الـ algorithm مرسوم برموز وأشكال وأسهم.'],
          ['<b>Pseudocode</b>: English-like plan. One task per line, keywords in capitals, no language commands.', 'الـ <b>pseudocode</b>: خطة بإنجليزي بسيط. كل سطر مهمة واحدة، والـ keywords كابيتال، ومن غير أوامر لغة.'],
          ['`WHILE` repeats while true. `REPEAT-UNTIL` stops when true.', 'الـ `WHILE` بتكرر طول ما الشرط صح. والـ `REPEAT-UNTIL` بتقف لما يبقى صح.']]),
        fig('cp-survey', 'Undated midterm 2: the passenger survey', 'استبيان الركاب: midterm من غير تاريخ'),
        page(html`<${H2}>${t('Who catches the mistake?', 'مين هيمسك الغلطة؟')}</${H2}>
          <${Sort} id="s1" bins=${[['Syn', 'Syntax error'], ['Logic', 'Logic error']]} items=${[[M('`total + x = total;`'), 0], [t('`int total = 1;` for a sum', 'مجموع بيبدأ بـ `int total = 1;`'), 1], [M('`cout >> average;`'), 0], [t('`while (counter > 50)` to read 50 numbers', 'قراية 50 رقم بـ `while (counter > 50)`'), 1]]} />
          <${Box} kind="exam">${mq('q1', /^Logic errors are easier/)}</${Box}>`),

        // Lecture 2
        know(2, ['Names, types and the screen', 'الأسماء والأنواع والشاشة'], [
          ['<b>Name</b>: letters, digits, underscore. Starts with a letter or underscore. No spaces, no reserved words. <b>Case sensitive</b>.', 'الـ <b>اسم</b>: حروف وأرقام و underscore. أوله حرف أو underscore، من غير مسافات ولا كلمات محجوزة، و <b>case sensitive</b>.'],
          ['<b>Variable</b>: a name for a memory location; its contents <b>can</b> change; one value at a time.', 'الـ <b>variable</b>: اسم لمكان في الـ memory، محتواه <b>بيتغير</b>، وبيشيل قيمة واحدة في المرة.'],
          ['`int` whole, `double` 15 digits, `char` one letter, `bool` two values. Sizes differ. No type called real.', 'الـ `int` صحيح، والـ `double` 15 رقم، والـ `char` حرف، والـ `bool` قيمتين. الأحجام مختلفة، ومفيش نوع اسمه real.'],
          ['`const int x = 7;` gets its value in the same line, for ever.', 'الـ constant بياخد قيمته في نفس السطر وماتتغيرش: `const int x = 7;`'],
          ['`//` one line, `/* */` many lines. The compiler skips them.', 'علامة `//` لسطر واحد، و `/* */` لكذا سطر. الـ compiler بيعدّيهم.'],
          ['`\\n` new line, `\\t` tab. `cout <<` and `cin >>`.', 'الـ `\\n` سطر جديد، والـ `\\t` مسافة tab. والاتجاهات: `cout <<` و `cin >>`.']]),
        fig('cp-cursor', 'Follow the cursor on the screen', 'امشي ورا الـ cursor على الشاشة'),
        page(html`<${H2}>${t('Legal name or not?', 'الاسم ينفع ولا لأ؟')}</${H2}>
          <${Sort} id="s2" bins=${[['Yes', t('Valid', 'ينفع')], ['No', t('Not valid', 'ماينفعش')]]} items=${[['`num_1234`', 0], ['`7num`', 1], ['`$num`', 1], ['`_total`', 0], ['`W#d`', 1], ['`int`', 1], ['`Int`', 0]].map(x => [M(x[0]), x[1]])} />
          ${watch('`Int` is legal as a name because C++ is case sensitive ‡. And that is why `Int x;` is an error.', 'الاسم `Int` ينفع لأن اللغة case sensitive ‡. وعشان كده `Int x;` غلط.')}`),

        // Lecture 3
        know(3, ['Small signs, sure marks', 'علامات صغيرة ودرجات مضمونة'], [
          ['`=` stores, `==` compares. The left side of `=` must be a variable.', 'علامة `=` بتخزن، و `==` بتقارن. والشمال لازم يكون متغير.'],
          ['int / int = int, the fraction is cut: `17/5` is 3. `%` is the remainder: `17%5` is 2.', 'قسمة int على int بتشيل الكسر: `17/5` بـ 3. وعلامة `%` هي الباقي: `17%5` بـ 2.'],
          ['Order: `( )`, then `* / %`, then `+ -`. Same level: <b>left to right</b>.', 'الترتيب: `( )`، وبعدها `* / %`، وبعدها `+ -`. نفس المستوى: <b>من الشمال لليمين</b>.'],
          ['`x += 10` means `x = x + 10`.', 'السطر `x += 10` معناه `x = x + 10`.'],
          ['<b>Prefix</b> `--a`: change, then use. <b>Postfix</b> `a--`: use, then change.', 'الـ <b>prefix</b> زي `--a`: غيّر وبعدين استخدم. والـ <b>postfix</b> زي `a--`: استخدم وبعدين غيّر.'],
          ['`&&` both true. `||` at least one. `!` reverses. `test ? yes : no` chooses one of two.', 'الـ `&&` الاتنين صح، والـ `||` واحد يكفي، والـ `!` بيعكس. و `test ? yes : no` بيختار واحد من اتنين.']]),
        fig('cp-prepost', 'Change first or use first?', 'غيّر الأول ولا استخدم الأول؟'),
        page(html`<${Box} kind="exam">${mq('q3a', /^When a=19/)}</${Box}><${Box} kind="exam">${mq('q3b', /having the same priority/)}</${Box}>`),

        // Lecture 4
        know(4, ['One road out of many', 'طريق واحد من كذا طريق'], [
          ['`if` alone: do it or skip it. `else` is <b>optional</b>.', 'الـ `if` لوحدها: نفّذ أو عدّي. والـ `else` <b>اختياري</b>.'],
          ['More than one statement needs `{ }`.', 'لو أكتر من سطر لازم `{ }`.'],
          ['`else if`: from top to bottom, the <b>first true</b> one runs. For ranges start with the highest limit.', 'الـ `else if` من فوق لتحت، و <b>أول شرط صح</b> بيتنفذ. ومع الـ ranges ابدأ بأعلى حد.'],
          ['`switch` compares one int or char with constants. Never a range.', 'الـ `switch` بتقارن int أو char بقيم ثابتة. ماينفعش range.'],
          ['No `break`: the cases below run too. `default`: nothing matched.', 'من غير `break` الحالات اللي تحت بتتنفذ كمان. والـ `default` لو مفيش حاجة طابقت.'],
          ['`cout << (g >= 60 ? "Pass" : "Fail");` does the job of if-else.', 'الـ conditional operator بيعمل شغل if-else: `g >= 60 ? "Pass" : "Fail"`']]),
        fig('cp-sw-break', 'Take the breaks out and watch', 'شيل الـ breaks واتفرج'),
        page(html`<${H2}>${t('Will it do what you want?', 'هيعمل اللي إنت عايزه؟')}</${H2}>
          <${Say} id="w4" rows=${[
            ['x = 1', 'if (x = 5)\n  cout << "five";', 'five', '`=` stores 5, and 5 counts as true.', 'علامة `=` بتخزن 5، و 5 يعني صح.'],
            ['x = 1', 'if (x > 5);\n  cout << "big";', 'big', 'The semicolon ends the if ‡, so the cout always runs.', 'الـ semicolon قفلت الـ if ‡، فالطباعة بتحصل دايمًا.']]} />
          <${Box} kind="exam">${mq('q4', /^Every if statement/)}</${Box}>`),

        // Lecture 5
        know(5, ['Again, but when do we stop?', 'كمان مرة، بس هنقف إمتى؟'], [
          ['`for`: the count is <b>known</b>. `while`: not known. `do while`: at least once.', 'الـ `for` لما العدد <b>معروف</b>. والـ `while` لما مش معروف. والـ `do while` مرة على الأقل.'],
          ['`while` tests first: <b>zero</b> or more. `do while` tests last: <b>one</b> or more.', 'الـ `while` بتختبر الأول: <b>صفر</b> أو أكتر. والـ `do while` بتختبر الآخر: <b>مرة</b> أو أكتر.'],
          ['Order in for: start, test, body, step, test again.', 'ترتيب الـ for: بداية، واختبار، وجسم، وزيادة، واختبار تاني.'],
          ['`i=0; i<n` and `i=1; i<=n` run n times. `i=0; i<=n` runs n + 1.', 'اللفات n مع `i=0; i<n` ومع `i=1; i<=n`. وبتزيد واحدة مع `i=0; i<=n`.'],
          ['`break` leaves the loop. `continue` skips the rest of <b>this pass</b> only.', 'الـ `break` بيخرج من الـ loop. والـ `continue` بيعدّي باقي <b>اللفة دي</b> بس.'],
          ['Sum and counter start at 0, a product at 1.', 'المجموع والعداد بيبدأوا من 0، والضرب من 1.']]),
        fig('cp-breakcontinue', 'break or continue: what happens?', 'الـ break والـ continue: بيحصل إيه؟'),
        page(html`<${H2}>${t('How many passes?', 'كام لفة؟')}</${H2}>
          <${Say} id="w5" rows=${[
            ['', 'for(i=0; i<5; i++)', '5', 'i = 0, 1, 2, 3, 4.', 'قيم i من 0 لـ 4.'],
            ['', 'for(i=0; i<=5; i++)', '6', 'i = 5 also runs.', 'كمان i بـ 5 بتتنفذ.'],
            ['', 'for(i=2; i<5; i++)', '3', 'i = 2, 3, 4.', 'قيم i من 2 لـ 4.'],
            ['', 'for(i=5; i<5; i++)', '0', 'False from the start.', 'الشرط غلط من الأول.']]} />
          <${Box} kind="exam">${mq('q5', /^Do\.\.\.While/)}</${Box}>`),

        // Lecture 6
        know(6, ['Boxes in a row, counted from 0', 'خانات ورا بعض، والعد من صفر'], [
          ['<b>Array</b>: fixed size, <b>same type</b>, <b>adjacent</b> memory locations.', 'الـ <b>array</b>: حجم ثابت، و <b>نفس النوع</b>، وأماكن <b>ورا بعض</b> في الـ memory.'],
          ['First index 0, last index <b>size - 1</b>.', 'أول index هو 0، وآخر واحد هو <b>الحجم ناقص 1</b>.'],
          ['Fewer values: the rest are 0. More values: <b>compilation error</b>.', 'قيم أقل من الحجم: الباقي أصفار. قيم أكتر: <b>compilation error</b>.'],
          ['`&a[2]` is an address. The name `a` alone = address of the first element.', 'الـ `&a[2]` عنوان. واسم الـ array لوحده هو عنوان أول عنصر.'],
          ['Memory = <b>declared</b> size × bytes of the type.', 'المساحة = الحجم <b>المعلن</b> × حجم النوع، مش عدد اللي اتملا.'],
          ['Elements = `sizeof(a)/sizeof(a[0])`.', 'عدد العناصر = `sizeof(a)/sizeof(a[0])`.']]),
        fig('cp-arrnth', '"Fourth element" and "element 4"', 'العنصر الرابع والعنصر رقم 4'),
        page(html`<${H2}>${t('What is in memory?', 'إيه اللي في الـ memory؟')}</${H2}>
          <${Match} id="m6" left=${['`int a[3] = {5};`', '`int a[3] = {5, 6, 7, 8};`', '`int a[] = {5, 6};`', '`int a[3] = {0};`'].map(M)} right=${L([['two elements', 'عنصرين'], ['5 0 0', '5 0 0'], ['does not compile', 'مش بيعمل compile'], ['all zeros', 'كله أصفار']])} answer=${[1, 2, 0, 3]} />
          ${watch('`int a[5] = {1};` is 1 0 0 0 0, not five ones. And `a[5]` does not exist.', 'السطر `int a[5] = {1};` بيدي 1 وبعده أصفار، مش خمس وحايد. والعنصر `a[5]` مش موجود.')}`),

        // Lecture 7
        know(7, ['Rows first, then columns', 'الصفوف الأول وبعدين الأعمدة'], [
          ['`int a[3][4];` is 3 rows, 4 columns, 12 elements, one type.', 'السطر `int a[3][4];` يعني 3 صفوف و 4 أعمدة و 12 عنصر، ونوع واحد.'],
          ['First `a[0][0]`, last `a[2][3]`.', 'أول عنصر `a[0][0]`، وآخر عنصر `a[2][3]`.'],
          ['It <b>can</b> be initialized. Missing values are 0; a flat list fills row by row.', 'ينفع <b>تتملا وهي بتتعرّف</b>. الناقص أصفار، والقايمة من غير أقواس بتتملا صف صف.'],
          ['Outer loop `i <` rows, inner loop `j <` columns. `endl` after the inner loop.', 'الـ loop الكبيرة للصفوف والصغيرة للأعمدة. والـ `endl` بعد الصغيرة.'],
          ['Diagonal: `i == j`, or one loop with `X[i][i]`.', 'القطر: `i == j`، أو loop واحدة بـ `X[i][i]`.'],
          ['Multiply (n × m)(m × k) = n × k: `C[i][j] += A[i][k]*B[k][j];`', 'الضرب: الناتج n صف و k عمود، والسطر `C[i][j] += A[i][k]*B[k][j];`']]),
        fig('cp-2d-diag', 'Walk down the diagonal', 'انزل على القطر'),
        page(html`<${H2}>${t('Row times column', 'صف في عمود')}</${H2}>
          <${Say} id="w7" rows=${[
            [['A = 1 2 / 3 4,  B = 5 6 / 7 8', '<bdi dir="ltr">A = 1 2 / 3 4,  B = 5 6 / 7 8</bdi>'], 'C[0][0]', '19', '1 × 5 + 2 × 7 = 19', 'الصف الأول في العمود الأول: <bdi dir="ltr">1 × 5 + 2 × 7</bdi>'],
            ['', 'C[0][1]', '22', '1 × 6 + 2 × 8 = 22', 'الصف الأول في العمود التاني: <bdi dir="ltr">1 × 6 + 2 × 8</bdi>'],
            ['', 'C[1][1]', '50', '3 × 6 + 4 × 8 = 50', 'الصف التاني في العمود التاني: <bdi dir="ltr">3 × 6 + 4 × 8</bdi>']]} />
          <${Box} kind="exam">${mq('q7', /^A one-dimensional array can be/)}</${Box}>`),

        // Lecture 8
        know(8, ['Write it once, call it often', 'اكتبها مرة وناديها كتير'], [
          ['<b>Prototype</b> `int square(int);` ends with a semicolon. <b>Definition</b> has a body. <b>Call</b> `square(6)`.', 'الـ <b>prototype</b> آخره semicolon: `int square(int);`. والـ <b>definition</b> ليها جسم. والـ <b>call</b>: `square(6)`.'],
          ['Execution starts at `main`, jumps at the call, then comes back.', 'التنفيذ بيبدأ من `main`، وبينط عند الـ call، وبعدها بيرجع.'],
          ['`void`: gives nothing back, so call it alone. Otherwise `return` a value.', 'الـ `void` مابترجّعش حاجة، فناديها لوحدها. غير كده لازم `return`.'],
          ['`<cmath>`: sqrt, pow, cos, log10, fabs. `<iomanip>`: only the shape of the output.', 'الـ `<cmath>` فيها sqrt و pow و cos و log10. والـ `<iomanip>` لشكل الطباعة بس.'],
          ['Every parameter has its own type: `(double x, double y)`.', 'كل parameter ليه نوعه: `(double x, double y)`.'],
          ['A function may <b>call</b> another, but not <b>contain</b> its definition.', 'الـ function تقدر <b>تنادي</b> غيرها، بس ماينفعش <b>تتكتب جواها</b> واحدة تانية.']]),
        fig('cp-fn-jump', 'Follow control into the function', 'امشي مع التنفيذ جوه الـ function'),
        page(html`<${H2}>${t('Say the value', 'قول القيمة')}</${H2}>
          <${Say} id="w8" rows=${[
            ['', 'ceil(-9.8)', '-9', 'ceil goes up, and -9 is above -9.8.', 'الـ ceil بتطلع لفوق، والرقم <bdi dir="ltr">-9</bdi> أعلى من <bdi dir="ltr">-9.8</bdi>.'],
            ['', 'floor(-9.8)', '-10', 'floor goes down.', 'الـ floor بتنزل لتحت.'],
            ['c=13, d=3, f=4', 'sqrt(c + d * f)', '5', '13 + 12 = 25, and its root is 5.', 'الجمع 13 و 12 يبقى 25، وجذرها 5.']]} />
          <${Box} kind="exam">${mq('q8', /^Declaring function parameters/)}</${Box}>`),

        // Lecture 9
        know(9, ['A copy, or the box itself?', 'نسخة ولا الصندوق نفسه؟'], [
          ['<b>By value</b>: a <b>copy</b> is passed. The original does not change.', 'الـ <b>by value</b>: بيتبعت <b>نسخة</b>، والأصل مابيتغيرش.'],
          ['<b>By reference</b>: <b>the variable itself</b> is passed. Changes stay.', 'الـ <b>by reference</b>: بيتبعت <b>المتغير نفسه</b>، والتغيير بيفضل.'],
          ['The `&` goes after the type in the header: `(int& a)`. The call has no `&`.', 'علامة `&` بعد النوع في التعريف: `(int& a)`. والـ call من غيرها.'],
          ['<b>Default values</b> only for the <b>last</b> parameters.', 'الـ <b>default values</b> لـ <b>آخر</b> parameters بس.'],
          ['<b>Overloading</b>: same name, different <b>number or types</b> of parameters.', 'الـ <b>overloading</b>: نفس الاسم، و <b>عدد أو أنواع</b> parameters مختلفة.'],
          ['A different return type <b>alone</b> is a compilation error.', 'لو الاختلاف في الـ return type <b>بس</b> يبقى compilation error.']]),
        fig('cp-memval', 'Change the copies, watch x and y', 'غيّر النسخ وراقب x و y'),
        page(html`<${H2}>${t('Same call, one sign different', 'نفس الـ call والفرق علامة')}</${H2}>
          <${Say} id="w9" rows=${[
            ['int x = 5; f(x); cout << x;', 'void f(int a)  { a = a*2; }', '5', 'Only the copy became 10.', 'النسخة بس هي اللي بقت 10.'],
            ['int x = 5; f(x); cout << x;', 'void f(int& a) { a = a*2; }', '10', 'a is another name for x.', 'هنا a اسم تاني لـ x.']]} />
          <${Box} kind="exam">${mq('q9', /^In a function with call-by-value/)}</${Box}>`),

        // ── what is printed ──
        page(html`<${Tag}>${t('Every midterm, 2 marks', 'كل midterm بدرجتين')}</${Tag}><${H2}>${t('What prints? The question mark', 'هيطبع إيه؟ علامة الاستفهام')}</${H2}>
          <${Say} id="p1" rows=${[
            ['Undated midterm 1 · m = 5', 'cout << (m<4 ? m+10:m-10);', '-5', '5 < 4 is false: take the second one, 5 - 10.', 'الشرط غلط، فناخد التاني: 5 ناقص 10.'],
            ['Undated midterm 2 · m = 9', 'cout << (m>10 ? m+12:m-12);', '-3', '9 > 10 is false: 9 - 12.', 'الشرط غلط: 9 ناقص 12.'],
            ['Midterm 2023/24 A · m = 10', 'cout << (m>10 ? m+12:m-12);', '-2', '10 > 10 is false: equal is not greater.', 'الشرط غلط، لأن المتساوي مش أكبر.'],
            ['Midterm 2023/24 B · m = 11', 'cout << (m>11 ? m+12:m-12);', '-1', '11 > 11 is false: 11 - 12.', 'الشرط غلط: 11 ناقص 12.'],
            ['Midterm 2022/23 B · m = 16', 'cout << (m<10 ? m+12:m-12);', '4', '16 < 10 is false: 16 - 12.', 'الشرط غلط: 16 ناقص 12.'],
            ['Final 2025/26 · a = 7, b = 4', 'cout << (a < b ? a : b);', '4', '7 < 4 is false: print b.', 'الشرط غلط، فبيطبع b.']]} />`, t('Written 1: what is printed?', 'مقالي 1: هيطبع إيه؟')),
        page(html`<${Tag}>${t('Every final and every midterm', 'كل فاينل وكل midterm')}</${Tag}><${H2}>${t('Plus plus, minus minus', 'الزيادة والنقصان')}</${H2}>
          <${Say} id="p2" rows=${[
            ['Undated midterm 1 · x = 9', 'cout<< x++ << -- x;', '99', 'Prints 9, x becomes 10, back to 9, prints 9. No space. (Order fixed since C++17 ‡.)', 'بيطبع 9، و x تبقى 10، وترجع 9، ويطبعها. من غير مسافة. (الترتيب مضمون من <bdi dir="ltr">C++17</bdi> ‡.)'],
            ['Midterm 2022/23 B · y = 10', 'cout<< y++ << -- y;', '1010', '10, up to 11, back to 10.', 'هي 10، وتبقى 11، وترجع 10.'],
            ['Final 2024/25 · a = 20', 'c = --a;', 'c = 19', 'Prefix: change first.', 'هنا prefix: غيّر الأول.'],
            ['Final 2021/22 · a = 7', 'c = a++;', 'c = 7', 'Postfix: c takes the old value; a is 8.', 'هنا postfix: الـ c بتاخد القديمة، و a بقت 8.'],
            ['Final 2020/21 · a = 6', 'c = ++a;', 'c = 7', 'Prefix: a is 7, then copied.', 'هنا prefix: a بقت 7 وبعدها اتنسخت.'],
            ['Final 2025/26 · a = 19', 'c = ++a/2;', 'c = 10', 'a is 20, then 20/2.', 'الـ a بقت 20، وبعدها القسمة على 2.']]} />
          <${Hand}>${t('the exam changes the number, not the trick', 'الامتحان بيغيّر الرقم مش الفكرة')}</${Hand}>`),
        page(html`<${Tag}>${t('Midterms: the other lines', 'الـ midterms: باقي السطور')}</${Tag}><${H2}>${t('Read it like the compiler', 'اقراها زي الـ compiler')}</${H2}>
          <${Say} id="p3" rows=${[
            ['4 midterms', '// cout << "x+y=\\t"<<x+y;', 'nothing', 'The whole line is a comment.', 'السطر كله comment.'],
            ['2 undated midterms', 'cin << x << y;', 'nothing', 'cin prints nothing, and this line does not compile: use `>>`.', 'الـ cin مابتطبعش، والسطر أصلًا مش بيعمل compile، والصح `>>`.'],
            ['Midterm 2023/24 A, B', 'cout <<\n  " one\\two\\three";', ' one\two\three', 'Each `\\t` is a tab and eats the letter t.', 'كل `\\t` بتبقى tab وبتاكل حرف الـ t.'],
            ['Midterm 2022/23 B · x = 4, y = 10', 'cout << "x+y=\\t"<<x+y;', 'x+y=\t14', 'In quotes: printed as it is. Outside: calculated.', 'اللي جوه الـ quotes بيتطبع زي ما هو، وبره بيتحسب.'],
            ['Midterm 2022/23 B · x = 4, y = 10', 'cout << x * y << " = "\n     << y * x;', '40 = 40', 'The spaces inside the quotes are printed.', 'المسافات جوه الـ quotes بتتطبع.'],
            ['Midterm 2023/24 A · x = 7', 'cout << x+x;', '14', 'No quotes, so it is a sum.', 'من غير quotes يبقى جمع.']]} />`),
        page(html`<${Tag}>${t('The undated midterms', 'الـ midterms اللي من غير تاريخ')}</${Tag}><${H2}>${t('One word changes the output', 'كلمة واحدة بتغيّر الناتج')}</${H2}>
          <${Say} id="p4" rows=${[
            ['Set 1', 'for (int count=1;\n     count<=10; ++count)\n{if (count ==5)\n   continue;\n cout<< count;}', '1234678910', 'Only 5 is skipped. The numbers stick together.', 'الـ 5 بس هي اللي اتعدّت. والأرقام لازقة في بعض.'],
            ['Set 2', 'for (int count=1;\n     count<=10; ++count)\n{if (count ==5)\n   break;\n cout<< count;}', '1234', 'The loop ends at 5, before the cout.', 'الـ loop خلصت عند 5 قبل الطباعة.']]} />
          ${watch('Write the spaces only if the code prints them. `1 2 3 4` is a different output.', 'اكتب المسافات بس لو الكود بيطبعها. الناتج `1 2 3 4` حاجة تانية.')}`),
        page(html`<${Tag}>${fin('2024/25', 10)}</${Tag}><${Trace} id="t-diag" lines=${TL.diag} steps=${RUN.diag} draw=${Grid5} />`),
        page(html`<${Tag}>${fin('2022/23', 10, 2)}</${Tag}><${Trace} id="t-garb" lines=${TL.garb} steps=${RUN.garb} draw=${Row8} />
          ${p('<b>Write:</b> the sum is 27, but `n < 8` leaves the array; it should be `n < 7`.', '<b>اكتب:</b> المجموع 27، بس `n < 8` بتطلع بره الـ array، والصح `n < 7`.')}`),
        page(html`<${Tag}>${fin('2023/24', 10)}</${Tag}><${H2}>${t('Which sum answers?', 'أنهي sum هترد؟')}</${H2}>
          <${Cd} lines=${['int sum (int x, int y)', '{ return x+ y;}', 'string sum (string x, string y)', '{ return x+ y;}']} />
          <${Say} id="p5" rows=${[
            ['', 'sum(3,4)', '7', 'Two ints: 3 + 4.', 'رقمين int: مجموعهم 7.'],
            ["ASCII: a = 97, b = 98", "sum('a', 'b')", '195', 'No char version, so each char becomes its code: 97 + 98.', 'مفيش نسخة char، فكل حرف بقى الكود بتاعه: 97 زائد 98.'],
            ['', 'sum("a","b")', 'ab', 'Two texts: + joins them.', 'كلمتين string: علامة + بتلزقهم.']]} />
          ${watch('Single quotes: one char, a number inside. Double quotes: text.', 'علامة واحدة يعني char وجواه رقم. علامتين يعني نص.')}`),
        page(html`<${Tag}>${OURS}</${Tag}><${H2}>${t('Two outputs of your own', 'ناتجين ليك إنت')}</${H2}>
          <${Say} id="p6" rows=${[
            ['', 'for (int i=1; i<=3; i++)\n for (int j=i; j<=3; j++)\n  cout << i * j << " ";', '1 2 3 4 6 9', 'i = 1: 1 2 3. i = 2 starts at j = 2: 4 6. i = 3: 9.', 'لما i بـ 1: أرقام 1 و 2 و 3. ولما i بـ 2 الـ j بتبدأ من 2: يطلع 4 و 6. وآخر لفة 9.'],
            ['x = 3, y = 2;  mix(x, y);', 'void mix(int a, int& b)\n{ a = a + b;  b = a * 2; }\ncout << x << " " << y;', '3 10', 'a is a copy: 3 + 2 = 5. b is y itself: 5 × 2 = 10.', 'الـ a نسخة وبقت 5، و x زي ما هي. والـ b هي y نفسها وبقت 10.']]} />
          <${Talk} who="cpu">${t('Never guess. One small table, one row per pass.', 'ماتخمّنش. جدول صغير، وسطر لكل لفة.')}</${Talk}>`),

        // ── find the errors ──
        page(html`<${H2}>${t('Five errors, one route', 'خمس أخطاء وطريق واحد')}</${H2}>
          <${Meth} title=${t('Walk the program in this order', 'امشي على البرنامج بالترتيب ده')} items=${L([
            ['<b>Ends of lines</b>: a missing semicolon, or one too many after `#include`, `if ( )`, `for ( )`.', '<b>آخر السطور</b>: semicolon ناقصة، أو زيادة بعد `#include` أو `if ( )` أو `for ( )`.'],
            ['<b>Arrows</b>: `cout <<`, `cin >>`.', '<b>اتجاه الأسهم</b>: `cout <<` و `cin >>`.'],
            ['<b>Start values</b>: sum and counter from 0.', '<b>قيم البداية</b>: المجموع والعداد من صفر.'],
            ['<b>Assignment</b>: a variable alone on the left.', '<b>التخزين</b>: متغير لوحده على الشمال.'],
            ['<b>Loop</b>: right limit, right direction, braces closed.', '<b>الـ loop</b>: الحد صح، والاتجاه صح، والأقواس مقفولة.'],
            ['<b>Average</b>: total divided by the count.', '<b>المتوسط</b>: المجموع على العدد.'],
            ['<b>Names</b>: declared, same spelling, small letters.', '<b>الأسماء</b>: متعرّفة، وبنفس الكتابة، والحروف small.']])} />
          <${Two} a=${[t('Name the type', 'سمّي النوع'), t('<b>Syntax</b>: does not compile. <b>Logic</b>: wrong result. <b>Run-time</b>: crashes.', 'الـ <b>syntax</b> مابيعملش compile. والـ <b>logic</b> ناتجه غلط. والـ <b>run-time</b> بيقف وهو شغال.')]} b=${[t('Give the line', 'اكتب السطر'), t('Error, type, corrected line: three things for the 2 marks.', 'الغلطة، ونوعها، والسطر الصح: تلات حاجات بدرجتين.')]} />`, t('Written 2: find the errors', 'مقالي 2: طلّع الأخطاء')),
        page(html`<${Tag}>${fin('2025/26', 10)}</${Tag}>${bug('f25')}`),
        page(html`<${Tag}>${fin('2022/23', 10, 1)}</${Tag}>${bug('f22')}`),
        page(html`<${Tag}>${fin('2021/22', 5)}</${Tag}>${bug('f21')}`),
        page(html`<${Tag}>${fin('2020/21', 5)}</${Tag}><${H2}>${t('Correct each fragment', 'صلّح كل قطعة')}</${H2}><${Frag} />
          <${Hand}>${t('texts cut to fit the page', 'الجمل متقصّرة عشان الصفحة')}</${Hand}>`),
        page(html`<${Tag}>${OURS}</${Tag}>${bug('ours')}`),

        // ── write the program ──
        page(html`<${H2}>${t('Every program is the same sandwich', 'كل البرامج نفس الساندوتش')}</${H2}>
          <${Cd} lines=${['#include <iostream>', 'using namespace std;', 'int main() {', '  // 1 declare, counters = 0', '  // 2 read (cout asks, cin >>)', '  // 3 work: if / loop / call', '  // 4 print, after the loop', '  return 0;', '}']} />
          <${Talk} who="lens">${t('Count the marks: declarations, input, loop, condition, output. A wrong line costs its part only, so always write all five.', 'الدرجات متقسمة: تعريف، وقراية، و loop، وشرط، وطباعة. الغلطة بتضيّع حتتها بس، فاكتب الخمسة دايمًا.')}</${Talk}>
          <${Hand}>${t('how the marks are split is our guess', 'تقسيم الدرجات ده توقع من عندنا')}</${Hand}>`, t('Written 3: write the program', 'مقالي 3: اكتب البرنامج')),
        page(html`<${H2}>${t('The question tells you the code', 'السؤال نفسه بيقولك الكود')}</${H2}>
          <${Match} id="m-cl" left=${L([['"100 numbers and store them"', 'كلمة "store them" لـ 100 رقم'], ['"999 stops the program"', 'رقم 999 بيوقف البرنامج'], ['"returns 1 or 0"', 'المطلوب ترجّع 1 أو 0'], ['"the function prints"', 'الـ function هي اللي بتطبع'], ['"valid from 0 to 100"', 'القيم من 0 لـ 100 بس']])} right=${['`void`', '`int` + `return`', '`while (x != 999)`', t('array and for', 'الـ array ومعاها for'), '`while (x<0 || x>100)`'].map(M)} answer=${[3, 2, 1, 0, 4]} />
          <${Hand}>${t('next pages leave out the first lines; you must write them', 'الصفحات الجاية من غير أول سطور، بس إنت لازم تكتبها')}</${Hand}>`),
        page(html`<${Ask} src="Final 2024/2025 · 10 marks" q="Read a number, then find the sum of all its digits." />${gap('digits')}`),
        page(html`<${Tag}>${t('The same program, step by step', 'نفس البرنامج خطوة خطوة')}</${Tag}><${Trace} id="t-dig" lines=${TL.digits} steps=${RUN.digits} />`),
        page(html`<${Ask} src="Final 2022/2023, first term · 10 marks" q="Read some numbers and print any that are greater than or equal to 100. The number 999 stops the program." />${gap('stop')}`),
        page(html`<${Ask} src="Final 2022/2023, second term · 10 marks" q="Mark greater than 50: passed, else failed. Count the invalid entries." />${gap('marks')}`),
        page(html`<${Ask} src="Final 2020/2021 · 5 marks" q="Using continue command to print: 5 10 15 20 30 35 40 50" />${gap('cont')}
          ${watch('"25 and 45" becomes `||` in code: i is never both.', 'جملة "25 و 45" في الكود بتبقى `||`، لأن i مش هتبقى الاتنين مع بعض.')}`),
        page(html`<${Ans} id="a-names" src="Final 2023/2024 · 15 marks" q="Input the names and marks of 10 students (out of 50). Calculate the average. Display the name(s) who scored the highest mark." pts=${[
          ['<b>Two arrays</b>, same index, same student: `names[10]`, `marks[10]`.', '<b>اتنين arrays</b>، ونفس الـ index يعني نفس الطالب: `names[10]` و `marks[10]`.'],
          ['<b>Read</b> both in one loop. Refuse a mark outside 0 to 50 with a while.', '<b>اقرا</b> الاتنين في loop واحدة. وارفض أي درجة بره 0 لـ 50 بـ while.'],
          ['<b>Average</b>: add inside the loop, divide after it.', '<b>المتوسط</b>: اجمع جوه الـ loop واقسم بعدها.'],
          ['<b>Highest</b>: start from `marks[0]`, loop from 1.', '<b>الأكبر</b>: ابدأ من `marks[0]`، والـ loop من 1.'],
          ['<b>"Name(s)"</b>: a second loop prints everyone who has the highest.', '<b>كلمة "Name(s)‎"</b>: يعني loop تانية تطبع كل اللي جابوا الأعلى.']]} />`),
        page(html`<${Tag}>${t('The same question, in code', 'نفس السؤال بالكود')}</${Tag}>${gap('names', t('our run: ten students, two of them with 48', 'التشغيل بتاعنا: عشر طلبة، اتنين منهم 48'))}`),
        page(html`<${H2}>${t('One program, five finals', 'برنامج واحد في خمس فاينلات')}</${H2}>
          <${Cmp} id="fam" cols="74px 1fr 1fr" heads=${['Final', t('Store', 'خزّن'), t('Then', 'وبعدين')]} rows=${[
            ['2024/25', t('Given: 5 names, 5 grades', 'موجودين: 5 أسماء و 5 درجات'), t('Grade of a name; name of the highest', 'درجة اسم معين، واسم الأعلى')],
            ['2023/24', t('10 names, 10 marks', 'عشر أسماء وعشر درجات'), t('Average; names of the highest', 'المتوسط، وأسماء الأعلى')],
            ['2022/23 2nd', t('365 temperatures', 'حرارة 365 يوم'), t('Highest of the first 20: `i < 20`', 'أعلى واحدة في أول 20: `i < 20`')],
            ['2022/23 1st', t('500 names, 500 salaries, 1000 to 40000', 'اسم ومرتب 500 موظف، من 1000 لـ 40000'), t('Names with the maximum', 'أصحاب أعلى مرتب')],
            ['2021/22', t('365 temperatures, -25 to 100', 'حرارة 365 يوم، من <bdi dir="ltr">-25</bdi> لـ 100'), t('Highest; day numbers above 30', 'الأعلى، وأرقام الأيام فوق 30')]]} />
          ${watch('Start max from the first element, never from 0: temperatures can be negative.', 'ابدأ الـ max من أول عنصر مش من صفر: الحرارة ممكن تبقى بالسالب.')}`),
        page(html`<${Tag}>${fin('2021/22', 10)}</${Tag}>${gap('temps', t('our run: 20, 35, 150 (refused), 31, then all 10', 'التشغيل بتاعنا: 20 و 35 و 150 (اترفضت) و 31، والباقي 10'))}`),
        page(html`<${Ask} src="Final 2024/2025 · 10 marks" q="names[5] = Ahmed, Ali, Doaa, Mohamed, Osama; grades[5] = 15, 17, 10, 12, 16. Print the grade of a name, then the name with the highest grade." />${gap('look')}`),
        page(html`<${Ask} src="Final 2025/2026 · 10 marks" q="Take 100 numbers and store them. Then count and print the even and odd elements." />${gap('evod', t('our run: the numbers 1 to 100', 'التشغيل بتاعنا: الأرقام من 1 لـ 100'))}`),
        page(html`<${Ask} src="Final 2023/2024 · 10 marks" q="Read an array (5*5) from the user and sum its diagonal elements." />${gap('diag', t('our run: 1 to 25, row by row', 'التشغيل بتاعنا: من 1 لـ 25 صف صف'))}
          ${p('<b>Ours:</b> for the last column the condition is `j == 4`, and the sum is 75.', '<b>من عندنا:</b> لو عايز آخر عمود الشرط `j == 4`، والمجموع 75.')}`),
        page(html`<${Ask} src="Final 2021/2022 · 10 marks" q="Array table: declare 3 by 3, store i + j, print in tabular format. (It has 9 elements.)" />${gap('table')}`),
        page(html`<${Ans} id="a-frac" src="Final 2020/2021 · 10 marks" q="Write statements for an array called fractions." pts=${[
          ['Constant size: `const int arraySize = 10;`', 'حجم ثابت: `const int arraySize = 10;`'],
          ['All zeros: `double fractions[arraySize]={0};`', 'كله أصفار: `double fractions[arraySize]={0};`'],
          ['Fourth element: `fractions[3]`. Array element 4: `fractions[4]`.', 'العنصر الرابع: `fractions[3]`. والعنصر رقم 4: `fractions[4]`.'],
          ['`fractions[9] = 1.667;` and the seventh element: `fractions[6] = 3.333;`', 'العنصر رقم 9: `fractions[9] = 1.667;` والسابع: `fractions[6] = 3.333;`'],
          ['Two digits: `cout << fixed << setprecision(2);` with `<iomanip>` (fixed is ‡). Prints 3.33 and 1.67.', 'رقمين بعد العلامة: `cout << fixed << setprecision(2);` ومعاها `<iomanip>` (كلمة fixed ‡). بيطبع 3.33 و 1.67.'],
          ['Print all: `for (int i=0; i<arraySize; i++)`', 'اطبع الكل: `for (int i=0; i<arraySize; i++)`']]} />`),
        page(html`<${Ask} src="Final 2025/2026 · 10 marks" q="Check if a value is prime using a function that returns 1 or 0." />${gap('prime')}`),
        page(html`<${Ask} src="Finals 2022/2023, first term (10) and 2021/2022 (5)" q='Pass an integer to function Even_odd, which prints "Even" or "odd".' />${gap('evodd')}`),
        page(html`<${Ask} src="Final 2020/2021 · 5 marks" q="Ask for the radius of a circle, then call function circleArea to calculate its area." />${gap('circ')}
          ${p('No `r^2` in C++: write `r * r`, or `pow(r, 2)`.', 'مفيش `r^2` في اللغة: اكتب `r * r` أو `pow(r, 2)‎`.')}`),
        page(html`<${Ask} src="Final 2025/2026 · 10 marks" q="Savings balance: B = ib × (1 + p/100.0)<sup>n</sup>" />${gap('bal', t('by hand: 1000 × 1.05 × 1.05', 'بالإيد: <bdi dir="ltr">1000 × 1.05 × 1.05</bdi>'))}`),
        page(html`<${Ask} src="Final 2024/2025 · 10 marks" q="Area of triangle and circle using function overloading." />${gap('area', t('two other finals: circle and rectangle, `length*width`', 'فاينلين تانيين: دايرة ومستطيل، `length*width`'))}`),
        page(html`<${Tag}>${OURS}</${Tag}>${p('Read 6 numbers and store them. Print the smallest and its place in the list, counting from 1.', 'اقرا 6 أرقام وخزّنهم. اطبع أصغر رقم وترتيبه في القايمة، والعد من 1.')}${gap('low')}
          <${Talk} who="dev">${t('So I keep the index, and the value comes with it.', 'يعني أحتفظ بالـ index، والقيمة بتيجي معاه.')}</${Talk}>`),

        // ── flowcharts ──
        page(html`<${H2}>${t('Pick the shape', 'اختار الشكل')}</${H2}>${p('Question 1 of every midterm: flowchart and program, 10 marks.', 'السؤال الأول في كل midterm: flowchart وبرنامج، بـ 10 درجات.')}
          <${Shapes} id="shp" items=${[['Start', 'البداية (Start)', 0], ['Input number', 'اقرا الرقم (Input number)', 1], ['`sum = sum + number`', 'سطر الحساب `sum = sum + number`', 2], ['`number >= 0` ?', 'السؤال `number >= 0`', 3], ['Output sum', 'اطبع المجموع (Output sum)', 1], ['End', 'النهاية (End)', 0]]} />
          ${watch('A diamond has two exits. Write Yes and No on them.', 'المعين ليه مخرجين. اكتب عليهم Yes و No.')}`, t('Written 4: draw the flowchart', 'مقالي 4: ارسم الـ flowchart')),
        page(html`<${Tag}>${t('Midterm 2023/24 A: day name', 'اسم اليوم: midterm 2023/24 A')}</${Tag}><${Chart} id="fc-day" H=${FC.day.H} nodes=${FC.day.nodes} edges=${FC.day.edges} runs=${FC.day.runs} />`),
        page(html`<${Ask} src="Midterm 2023/2024 A · 10 marks" q="Number between 1 and 7: output the day name (Day1 = Sunday), or an error message." />${gap('day')}
          ${p('Form B is the same: 1 CS, 2 Math, 3 Physics, 4 ICT.', 'نموذج B نفس الفكرة: 1 CS و 2 Math و 3 Physics و 4 ICT.')}`),
        page(html`<${Tag}>${t('Midterm 2022/23 B: average salary', 'متوسط المرتب: midterm 2022/23 B')}</${Tag}><${Chart} id="fc-sal" H=${FC.sal.H} nodes=${FC.sal.nodes} edges=${FC.sal.edges} runs=${FC.sal.runs} />`),
        page(html`<${Ask} src="Midterm 2022/2023 B · 10 marks" q="Average of 3 salaries: above 10000 Rich, 2000 to 10000 Moderate, below 2000 Poor." />${gap('sal')}
          ${watch('Use `float`: an int average of 10000.33 becomes 10000 and prints Moderate.', 'استخدم `float`: لو int، المتوسط 10000.33 هيبقى 10000 ويطبع Moderate.')}`),
        page(html`<${Tag}>${t('Undated midterm 1: 50 numbers', 'خمسين رقم: midterm من غير تاريخ')}</${Tag}><${Chart} id="fc-50" H=${FC.fifty.H} nodes=${FC.fifty.nodes} edges=${FC.fifty.edges} runs=${FC.fifty.runs} />`),
        page(html`<${Ask} src="Undated midterm, set 1 (text rebuilt)" q="50 numbers: average of the positive, count of the negative." />${gap('fifty', t('our run: the numbers -10 to 39', 'التشغيل بتاعنا: من <bdi dir="ltr">-10</bdi> لحد 39'))}`),

        // ── showdowns ──
        page(html`<${Fireside} sub=${t('Lecture 5 meets Lecture 8', 'محاضرة 5 قابلت محاضرة 8')} />
          <${Chat} names=${['break', 'return']} lines=${A ? [
            [0, 'أنا بخرج من الـ <b>loop</b> أو الـ switch.'], [1, 'وأنا بخرج من الـ <b>function</b> كلها، وممكن أشيل معايا قيمة.'],
            [0, 'بعدي البرنامج بيكمل من تحت الـ loop.'], [1, 'وبعدي بيكمل من مكان الـ call.'],
            [0, 'في برنامج الـ prime محدش ناداني.'], [1, 'مش محتاجينك: أول ما ألاقي قاسم برجّع 0 وخلاص.'],
            [0, 'والـ 1؟'], [1, 'بعد الـ loop. لو حطيتها جواها هتحكم من أول رقم.']]
            : [[0, 'I leave the <b>loop</b> or the switch.'], [1, 'I leave the whole <b>function</b>, and I can carry a value.'],
              [0, 'After me, the program goes on below the loop.'], [1, 'After me, it goes on at the call.'],
              [0, 'Nobody called me in the prime program.'], [1, 'No need: at the first divisor I return 0 and we are done.'],
              [0, 'And the 1?'], [1, 'After the loop. Inside it, I would decide at the first number.']]} />`, t('Showdowns', 'مواجهات')),
        page(html`<${Fireside} sub=${t('Lecture 6 meets Lecture 9', 'محاضرة 6 قابلت محاضرة 9')} />
          <${Chat} names=${['&a[2]', 'int& a']} lines=${A ? [
            [0, 'أنا <b>address operator</b>: بجيب العنوان.'], [1, 'وأنا علامة <b>reference</b>: اسم تاني لنفس المتغير.'],
            [0, 'بتلاقيني قدام متغير موجود.'], [1, 'وأنا بعد النوع، في تعريف الـ function.'],
            [0, 'لو طبعتني هتشوف عنوان.'], [1, 'ولو طبعت a هتشوف القيمة عادي.'],
            [0, 'سؤال الـ MCQ عني أنا.'], [1, 'وسؤال الصح والغلط عني: المتغير نفسه ولا نسخة؟']]
            : [[0, 'I am the <b>address operator</b>: I give the address.'], [1, 'I mark a <b>reference</b>: a second name for the same variable.'],
              [0, 'You find me before an existing variable.'], [1, 'I stand after the type, in the function header.'],
              [0, 'Print me and you see an address.'], [1, 'Print a and you see the value.'],
              [0, 'The choice question is about me.'], [1, 'The True or False is about me: the variable itself, or a copy?']]} />`),
        page(html`<${H2}>${t('Who am I?', 'أنا مين؟')}</${H2}>${p('Seven voices from seven lectures.', 'سبع أصوات من سبع محاضرات.')}
          <${Match} id="who" left=${['diamond', 'const', '%', 'default', 'continue', 'void', 'overloading']}
            right=${L([['I run when no case matches', 'بشتغل لو مفيش case طابقت'], ['I skip one pass', 'بعدّي لفة واحدة'], ['Two exits: Yes and No', 'ليّا مخرجين: Yes و No'], ['One name, many functions', 'اسم واحد وكذا function'], ['My value never changes', 'قيمتي عمرها ما بتتغير'], ['I return nothing', 'مابرجّعش حاجة'], ['I am what is left', 'أنا اللي بيفضل']])} answer=${[2, 4, 6, 0, 1, 5, 3]} />`),

        // ── the exam corner ──
        corner(1, mq('x1', /^What is getline/), mq('x2', /^All data types take/), t('The exam corner', 'ركن الامتحان')),
        corner(2, mq('x3', /^Which of the following statements is correct/), mq('x4', /^Which operator has highest/)),
        corner(3, mq('x5', /double x = 5; x/), mq('x11', /^To use log10/)),
        corner(4, mq('x7', /printing the address of the first/), mq('x8', /^Number of elements in an array/)),
        corner(5, mq('x9', /^What would be printed by the following statements/)),
        corner(6, mq('x10', /^Which is a correct function declaration/), mq('x6', /^The amount of memory used/)),
        page(html`<${Tag}>${t('Exam corner · true or false', 'ركن الامتحان · صح وغلط')}</${Tag}><${TFq} id="xtf" items=${TF.slice(0, 3)} />`),
        page(html`<${TFq} id="xtf2" items=${TF.slice(3)} />`),

        // ── exam day ──
        page(html`<${H2}>${t('Exam day: 120 minutes', 'يوم الامتحان: 120 دقيقة')}</${H2}>
          ${p('Our plan, for a paper with 20 short marks and 40 marks of code.', 'خطة من عندنا لورقة فيها 20 درجة أسئلة قصيرة و 40 درجة كود.')}
          <div className="hf-cpF-plan hf-in">${[
            ["5'", 'Read it all. Mark the program you know best.', 'اقرا الورقة كلها، وعلّم على البرنامج اللي حافظه.'],
            ["20'", 'Question 1: one minute each.', 'السؤال الأول: دقيقة لكل واحد.'],
            ["80'", 'The written part: 2 minutes a mark, 20 for each 10 marks.', 'المقالي: دقيقتين للدرجة، يعني 20 دقيقة لكل 10 درجات.'],
            ["15'", 'Run your programs by hand with one small input.', 'شغّل برامجك بإيدك على مثال صغير.']
          ].map((x, i) => html`<div key=${i}><b className="m" dir="ltr">${x[0]}</b><p>${T(x[A ? 2 : 1])}</p></div>`)}</div>
          <${Box} kind="watch" title=${t('Marks people lose', 'درجات بتضيع')}>
            <${Kn} items=${L([['`#include`, `using namespace std;`, `return 0;`', 'السطور الثابتة: `#include` و `return 0;`'], ['Sum without `= 0`. Average inside the loop.', 'مجموع من غير `= 0`، ومتوسط جوه الـ loop.'], ['`i <= SIZE` leaves the array.', 'الشرط `i <= SIZE` بيطلع بره الـ array.'], ['`1/2` is 0. Write 0.5.', 'القسمة `1/2` بصفر. اكتب 0.5.']])} /></${Box}>`, t('Exam day', 'يوم الامتحان')),
        page(html`<${Bullets} items=${L([
          ['Syntax: the compiler finds it. Logic: testing finds it.', 'الـ syntax الـ compiler بيمسكها، والـ logic الاختبار.'],
          ['Oval, parallelogram, rectangle, diamond: start/end, in/out, work, question.', 'الأشكال: بيضاوي بداية ونهاية، ومتوازي input و output، ومستطيل شغل، ومعين سؤال.'],
          ['Names: letter or underscore first, no spaces, case sensitive.', 'الأسماء: أولها حرف أو underscore، ومن غير مسافات، و case sensitive.'],
          ['`\\n` new line, `\\t` tab, `//` one line, `/* */` many.', 'العلامات: `\\n` سطر جديد، و `\\t` مسافة tab، و `//` سطر، و `/* */` كذا سطر.'],
          ['int / int cuts the fraction. `%` is the remainder.', 'قسمة int على int بتشيل الكسر، و `%` الباقي.'],
          ['`--a` change then use. `a--` use then change.', 'الـ `--a` غيّر وبعدين استخدم، والـ `a--` العكس.'],
          ['`=` stores, `==` compares.', 'علامة `=` بتخزن، و `==` بتقارن.'],
          ['No break: the switch falls through.', 'من غير break الـ switch بتكمل على اللي تحت.'],
          ['for: known count. while: 0 or more. do while: 1 or more.', 'الـ for عدد معروف، والـ while صفر أو أكتر، والـ do while مرة أو أكتر.']])} />`, t('Bullet points', 'الخلاصة')),
        page(html`<${Bullets} items=${L([
          ['Index 0 to size - 1. The nth element is `a[n-1]`.', 'الـ index من 0 لحد الحجم ناقص 1. والعنصر رقم n في الترتيب هو `a[n-1]`.'],
          ['Array name = address of the first element. `&` = address operator.', 'اسم الـ array عنوان أول عنصر، و `&` هي الـ address operator.'],
          ['Max: start from the first element. Print the names in a second loop.', 'الأكبر: ابدأ من أول عنصر، واطبع الأسماء في loop تانية.'],
          ['2D: rows then columns. Diagonal `i == j`.', 'الـ 2D: صفوف وبعدها أعمدة. والقطر `i == j`.'],
          ['Digits: `% 10` takes the last, `/ 10` drops it.', 'الأرقام: `% 10` بتاخد الأخير، و `/ 10` بتشيله.'],
          ['`<cmath>` for sqrt and pow, never `<iomanip>`.', 'الـ `<cmath>` للـ sqrt والـ pow، مش `<iomanip>`.'],
          ['void prints. int returns.', 'الـ void بتطبع، والـ int بترجّع قيمة.'],
          ['Value: a copy. Reference: the variable itself.', 'الـ value نسخة، والـ reference المتغير نفسه.'],
          ['Overloading: same name, different number or types.', 'الـ overloading: نفس الاسم، وعدد أو أنواع مختلفة.']])} />`),
        page(html`<div className="hf-end hf-in"><${H1}>${t('Close the book, open the pen', 'اقفل الكتاب وافتح القلم')}</${H1}>
          <${Hand}>${t('write one program from memory, then compile it', 'اكتب برنامج واحد من دماغك، وبعدين شغّله')}</${Hand}>
          <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: ALL, only: 'prof', t: Date.now() } }}>${t("All the doctors' questions", 'كل أسئلة الدكاترة')}</${Go}>
          <${Go} to=${{ mode: 'quiz', quizPreset: { lecs: ALL, mock: 40, t: Date.now() } }}>${t('A timed mock final', 'فاينل تجريبي بالوقت')}</${Go}>
          <${Go} to=${{ mode: 'papers' }}>${t('The past papers', 'الامتحانات اللي فاتت')}</${Go}>
          <${Go} to=${{ mode: 'read', lec: 'fin', anchor: null }}>${t('The final summary', 'ملخص الفاينل')}</${Go}>
          <${Talk} who="bug">${X('You found all my hiding places. I need a new language.', 'لقيت كل الأماكن اللي بستخبى فيها. أنا محتاج لغة جديدة.')}</${Talk}></div>`, t('The end', 'النهاية'))
      ];
    }
  };
})();
