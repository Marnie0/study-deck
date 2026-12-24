// Head First final revision for Mobile Application Development (built on hf.js), English + Egyptian Arabic, same pages in both.
// Two books in one cover, kept apart: Android with Java (Lectures 1 to 8, the three newer finals) and Dart with Flutter (Lectures 9 and 10, the 2023/2024
// second term final and midterm). The Android lectures are ordered by the marks they had in the three finals, counted by script. Every essay of the papers has its
// full answer, one point at a time; the short questions are read from the course data, so their wording is the paper's. Then the wrong keys of the revision sheet,
// the definitions to memorise, showdowns and an exam corner. Facts come from the lecture notes and the worked papers; ‡ = not on the slides, or the slide differs.
(function () {
  const H = window.HF; H.chapters.mob = H.chapters.mob || {};
  const { html } = H.K; const { useState, useEffect } = React; const calm = H.K.calm;
  const useAr = () => H.K.useKit().lang === 'ar';
  const T = H.K.T;
  const tt = (ar, en, a) => ar ? a : en;

  if (!document.getElementById('hf-css-mobF')) {
    const s = document.createElement('style'); s.id = 'hf-css-mobF';
    s.textContent = `
.hfb{ --mobF-1:#2563EB; --mobF-2:#7C3AED; --mobF-3:#0E8F62; --mobF-4:#C26A06; }
@media (prefers-color-scheme: dark){ :root:not([data-theme="light"]) .hfb{ --mobF-1:#82A8FF; --mobF-2:#BC9BF7; --mobF-3:#55D3A6; --mobF-4:#F5B358; } }
:root[data-theme="dark"] .hfb{ --mobF-1:#82A8FF; --mobF-2:#BC9BF7; --mobF-3:#55D3A6; --mobF-4:#F5B358; }
.hfb .hf-mobF-tag{ align-self:flex-start; display:inline-block; font:700 13px/1 var(--body); text-transform:uppercase; letter-spacing:.05em; color:var(--hf-k); border:1.5px solid var(--hf-k); border-radius:99px; padding:4px 9px; }
.hfb .hf-mobF-tag.red{ color:var(--hf-red); border-color:var(--hf-red); }
.hfb .hf-mobF-src{ font:700 13px/1.2 var(--body); color:var(--graphite); margin:0; }
.hfb .hf-mobF-rd{ display:grid; gap:2px; }
.hfb .hf-mobF-rd .rw{ display:grid; grid-template-columns:24px 1fr auto; gap:7px; align-items:center; padding:1px 0; border-bottom:1px dotted var(--faint); }
.hfb .hf-mobF-n{ width:23px; height:23px; border-radius:50%; display:inline-grid; place-items:center; font:800 13px/1 var(--body); color:var(--paper); flex:none; }
.hfb .hf-mobF-g1{ background:var(--mobF-1); } .hfb .hf-mobF-g2{ background:var(--mobF-2); } .hfb .hf-mobF-g3{ background:var(--mobF-3); } .hfb .hf-mobF-g4{ background:var(--mobF-4); }
.hfb .hf-mobF-rd .nm{ font:600 13.5px/1.2 var(--body); color:var(--ink); }
.hfb .hf-mobF-rd .bt{ display:flex; gap:3px; }
.hfb .hf-mobF-rd .bt button{ font:700 13px/1 var(--body); height:24px; padding:0 7px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-mobF-rd .bt button.k0[aria-pressed="true"]{ background:var(--hf-red); border-color:var(--hf-red); color:var(--paper); }
.hfb .hf-mobF-rd .bt button.k1[aria-pressed="true"]{ background:var(--mobF-4); border-color:var(--mobF-4); color:var(--paper); }
.hfb .hf-mobF-rd .bt button.k2[aria-pressed="true"]{ background:var(--ok); border-color:var(--ok); color:var(--paper); }
.hfb .hf-mobF-steps{ display:grid; gap:4px; }
.hfb .hf-mobF-steps p{ margin:0; display:grid; grid-template-columns:22px 1fr; gap:7px; font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-mobF-steps p > b:first-child{ font:800 15px/1.2 var(--body); color:var(--hf-k); }
.hfb .hf-mobF-map{ position:relative; height:226px; }
.hfb .hf-mobF-map svg{ position:absolute; left:0; top:0; width:100%; height:100%; overflow:visible; }
.hfb .hf-mobF-stop{ position:absolute; transform:translateX(-50%); width:80px; display:flex; flex-direction:column; align-items:center; gap:3px; background:none; border:0; padding:0; cursor:pointer; color:var(--ink); }
.hfb .hf-mobF-stop .hf-mobF-n{ width:31px; height:31px; font-size:14.5px; border:3px solid var(--paper); box-shadow:0 0 0 2px var(--hf-line); transition:transform .25s; }
.hfb .hf-mobF-stop.on .hf-mobF-n{ transform:scale(1.2); box-shadow:0 0 0 3px var(--hf-line); }
.hfb .hf-mobF-stop.on.pulse .hf-mobF-n{ animation:hf-mobF-pulse 1.3s ease-in-out infinite; }
@keyframes hf-mobF-pulse{ 50%{ box-shadow:0 0 0 7px color-mix(in srgb, var(--hf-k) 25%, transparent); } }
.hfb .hf-mobF-stop > span:last-child{ font:600 13px/1.12 var(--body); text-align:center; }
.hfb .hf-mobF-stop.on > span:last-child{ font-weight:800; }
.hfb .hf-mobF-card{ border:2px solid var(--hf-line); border-radius:9px; padding:8px 10px; height:158px; overflow:hidden; background:var(--paper); box-shadow:4px 4px 0 var(--hf-grey2); }
.hfb .hf-mobF-card .hd{ display:flex; align-items:center; gap:7px; margin:0 0 4px; font:800 15px/1.15 var(--body); color:var(--ink); }
.hfb .hf-mobF-card .lb{ font:700 13px/1.2 var(--body); text-transform:uppercase; letter-spacing:.05em; color:var(--graphite); margin:0; }
.hfb .hf-mobF-card .tx{ font-size:14px; line-height:1.33; margin:2px 0 0; color:var(--ink); }
.hfb .hf-mobF-card .pp{ font:700 13px/1.2 var(--body); color:var(--hf-k); margin:4px 0 0; }
.hfb .hf-mobF-tabs{ display:flex; gap:4px; flex-wrap:wrap; }
.hfb .hf-mobF-tabs button{ flex:1 1 0; min-width:0; min-height:32px; padding:3px 6px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); font:700 13px/1.1 var(--body); cursor:pointer; }
.hfb .hf-mobF-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-mobF-tabs button.dn{ border-color:var(--ok); }
.hfb .hf-mobF-bar{ display:flex; height:30px; border:2px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-mobF-bar span{ display:grid; place-items:center; font:800 13px/1 var(--body); color:var(--paper); border-left:2px solid var(--paper); white-space:nowrap; overflow:hidden; }
.hfb .hf-mobF-bar span:first-child{ border-left:0; }
.hfb .hf-mobF-qs{ display:grid; gap:5px; }
.hfb .hf-mobF-qs > div{ display:grid; grid-template-columns:50px 1fr; gap:8px; align-items:start; border-bottom:1px dotted var(--faint); padding-bottom:4px; }
.hfb .hf-mobF-qs b.q{ font:800 14px/1.2 var(--body); color:var(--hf-k); }
.hfb .hf-mobF-qs p{ margin:0; font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-mobF-qs p small{ display:block; font-size:13px; color:var(--graphite); line-height:1.3; }
@keyframes hf-mobF-grow{ from{ transform:scaleX(0); } }
.hfb .hf-mobF-c24{ background:var(--mobF-1); } .hfb .hf-mobF-c25{ background:var(--mobF-4); }
.hfb .hf-mobF-kn{ display:grid; gap:4px; }
.hfb .hf-mobF-kn p{ margin:0; font-size:14px; line-height:1.31; color:var(--ink); padding:3px 0 3px 9px; border-left:3px solid var(--hf-k); }
.hfb .hf-mobF-kn p b{ font-weight:700; }
.hfb .hf-mobF-kn p.ly{ border-left-style:dashed; }
.hfb .hf-mobF-two{ display:grid; grid-template-columns:1fr 1fr; gap:6px; }
.hfb .hf-mobF-two > div{ border:1.5px solid var(--hf-line); border-radius:7px; padding:6px 8px; background:var(--paper); }
.hfb .hf-mobF-two h5{ margin:0 0 3px; font:800 14.5px/1.15 var(--body); color:var(--hf-k); }
.hfb .hf-mobF-two p{ margin:0; font-size:13.5px; line-height:1.3; color:var(--ink); }
.hfb .hf-mobF-flow{ display:flex; flex-wrap:wrap; align-items:center; gap:3px 4px; }
.hfb .hf-mobF-flow b{ font:700 13px/1.15 var(--body); border:1.5px solid var(--hf-line); border-radius:99px; padding:3px 8px; background:var(--paper); color:var(--ink); }
.hfb .hf-mobF-flow i{ font-style:normal; font:800 13px/1 var(--body); color:var(--hf-k); }
.hfb .hf-mobF-flow em{ font:700 13px/1.15 var(--body); font-style:normal; color:var(--graphite); margin-right:2px; }
.hfb .hf-mobF-tf{ display:grid; grid-template-columns:70px 1fr 1fr; border:2px solid var(--hf-line); border-radius:7px; overflow:hidden; }
.hfb .hf-mobF-tf > span{ padding:4px 6px; font:800 13px/1.2 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-mobF-tf > b{ padding:5px 6px; font:700 13px/1.2 var(--body); color:var(--ink); background:var(--hf-grey); border-top:1px solid var(--hf-grey2); display:flex; align-items:center; }
.hfb .hf-mobF-tf > button{ text-align:left; padding:5px 6px; min-height:44px; font:500 13px/1.22 var(--body); color:var(--ink); background:var(--paper); border:0; border-top:1px solid var(--hf-grey2); border-left:1px solid var(--hf-grey2); cursor:pointer; }
.hfb .hf-mobF-tf > button.e{ color:var(--graphite); font-style:italic; }
.hfb .hf-mobF-tf > button.ok{ background:color-mix(in srgb, var(--ok) 13%, var(--paper)); }
.hfb .hf-mobF-tf > button.no{ background:color-mix(in srgb, var(--hf-red) 12%, var(--paper)); }
.hfb .hf-mobF-tf > button.ok::after{ content:" ✓"; color:var(--ok); font-weight:800; }
.hfb .hf-mobF-tf > button.no::after{ content:" ✗"; color:var(--hf-red); font-weight:800; }
.hfb .hf-mobF-chips{ display:flex; flex-wrap:wrap; gap:4px; }
.hfb .hf-mobF-chips button{ font:600 13px/1.1 var(--body); min-height:30px; padding:4px 8px; border-radius:99px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-mobF-chips button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-mobF-chips button.ok{ background:var(--ok); border-color:var(--ok); color:var(--paper); }
.hfb .hf-mobF-chips button.no{ background:var(--hf-red); border-color:var(--hf-red); color:var(--paper); }
.hfb .hf-mobF-chips button.miss{ border-color:var(--ok); border-style:dashed; }
.hfb .hf-mobF-bl{ display:grid; gap:3px; }
.hfb .hf-mobF-bl button{ display:grid; grid-template-columns:22px 1fr; gap:7px; align-items:start; text-align:left; font:500 13.5px/1.28 var(--body); padding:5px 7px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-mobF-bl button .bx{ width:18px; height:18px; border:2px solid var(--hf-line); border-radius:4px; display:grid; place-items:center; font:800 13px/1 var(--body); margin-top:1px; }
.hfb .hf-mobF-bl button[aria-pressed="true"] .bx{ background:var(--hf-line); color:var(--paper); }
.hfb .hf-mobF-bl button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 11%, var(--paper)); }
.hfb .hf-mobF-bl button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 10%, var(--paper)); text-decoration:line-through; text-decoration-color:var(--hf-red); }
.hfb .hf-mobF-bl button.miss{ border-color:var(--ok); border-style:dashed; }
.hfb .hf-mobF-bk{ font-size:15px; line-height:2.05; color:var(--ink); margin:0; }
.hfb .hf-mobF-bk button{ font:700 14px/1.2 var(--body); padding:2px 8px; margin:0 1px; border-radius:6px; border:1.5px dashed var(--hf-hand); background:var(--paper); color:var(--hf-hand); cursor:pointer; }
.hfb .hf-mobF-bk button.ok{ border:1.5px solid var(--ok); color:var(--ok); }
.hfb .hf-mobF-bk button.no{ border:1.5px solid var(--hf-red); color:var(--hf-red); }
.hfb .hf-mobF-tfq{ display:grid; gap:4px; }
.hfb .hf-mobF-tfq > div{ display:grid; grid-template-columns:1fr auto; gap:6px; align-items:center; padding:3px 0; border-bottom:1px dotted var(--faint); }
.hfb .hf-mobF-tfq .s{ font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-mobF-tfq .s small{ display:block; font:600 13px/1.28 var(--body); color:var(--hf-hand); margin-top:2px; }
.hfb .hf-mobF-tfq .ch{ display:flex; gap:3px; }
.hfb .hf-mobF-tfq .ch button{ font:800 13px/1 var(--body); width:32px; height:30px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-mobF-tfq .ch button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-mobF-tfq > div.ok .s::after{ content:" ✓"; color:var(--ok); font-weight:800; }
.hfb .hf-mobF-tfq > div.no .s::after{ content:" ✗"; color:var(--hf-red); font-weight:800; }
.hfb .hf-mobF-tfq .s{ position:relative; } .hfb .hf-mobF-tfq > div.ok .s, .hfb .hf-mobF-tfq > div.no .s{ padding-inline-end:15px; } .hfb .hf-mobF-tfq > div .s::after{ position:absolute; inset-inline-end:0; bottom:1px; }
.hfb .hf-mobF-or{ display:grid; gap:6px; }
.hfb .hf-mobF-or .slots{ display:grid; gap:4px; counter-reset:o; }
.hfb .hf-mobF-or .slots span{ min-height:32px; display:flex; align-items:center; gap:7px; border:1.5px dashed var(--faint); border-radius:7px; padding:4px 8px; font:600 13.5px/1.25 var(--body); color:var(--ink); }
.hfb .hf-mobF-or .slots span::before{ counter-increment:o; content:counter(o); flex:none; width:20px; height:20px; border-radius:50%; background:var(--hf-grey2); display:grid; place-items:center; font:800 12px/1 var(--body); }
.hfb .hf-mobF-or .slots span.f{ border-style:solid; border-color:var(--hf-line); }
.hfb .hf-mobF-or .slots span.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 11%, var(--paper)); }
.hfb .hf-mobF-or .slots span.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 9%, var(--paper)); }
.hfb .hf-mobF-meth{ border:2px solid var(--hf-k); border-radius:9px; padding:8px 10px; background:color-mix(in srgb, var(--hf-k) 6%, var(--paper)); }
.hfb .hf-mobF-meth h5{ margin:0 0 4px; font:800 14px/1.1 var(--body); text-transform:uppercase; letter-spacing:.06em; color:var(--hf-k); }
.hfb .hf-mobF-meth ol{ margin:0; padding-left:1.2em; }
.hfb .hf-mobF-meth li{ font-size:14px; line-height:1.32; margin:0 0 2px; color:var(--ink); }
.hfb .hf-mobF-plan{ display:grid; gap:4px; }
.hfb .hf-mobF-plan > div{ display:grid; grid-template-columns:58px 1fr; gap:8px; align-items:center; }
.hfb .hf-mobF-plan b.m{ font:800 18px/1 var(--body); color:var(--hf-k); text-align:center; border:2px solid var(--hf-k); border-radius:7px; padding:5px 0; }
.hfb .hf-mobF-plan p{ margin:0; font-size:14px; line-height:1.3; color:var(--ink); }
.hf-ar .hf-mobF-tag, .hf-ar .hf-mobF-src, .hf-ar .hf-mobF-rd .nm, .hf-ar .hf-mobF-rd .bt button, .hf-ar .hf-mobF-steps p, .hf-ar .hf-mobF-stop > span:last-child, .hf-ar .hf-mobF-card .hd, .hf-ar .hf-mobF-card .lb, .hf-ar .hf-mobF-card .tx, .hf-ar .hf-mobF-card .pp, .hf-ar .hf-mobF-legend span, .hf-ar .hf-mobF-tabs button, .hf-ar .hf-mobF-qs p, .hf-ar .hf-mobF-hot .nm, .hf-ar .hf-mobF-hot .m, .hf-ar .hf-mobF-kn p, .hf-ar .hf-mobF-two h5, .hf-ar .hf-mobF-two p, .hf-ar .hf-mobF-stat span, .hf-ar .hf-mobF-tf > span, .hf-ar .hf-mobF-tf > b, .hf-ar .hf-mobF-chips button, .hf-ar .hf-mobF-bl button, .hf-ar .hf-mobF-bk, .hf-ar .hf-mobF-tfq .s, .hf-ar .hf-mobF-tfq .ch button, .hf-ar .hf-mobF-or .slots span, .hf-ar .hf-mobF-meth h5, .hf-ar .hf-mobF-meth li, .hf-ar .hf-mobF-plan p{ font-family:"IBM Plex Sans Arabic", var(--body); letter-spacing:0; text-transform:none; }
.hf-ar .hf-mobF-tfq .s small{ font-family:"Aref Ruqaa", "Caveat", cursive; font-size:15px; line-height:1.4; }
.hf-ar .hf-mobF-kn p, .hf-ar .hf-mobF-card .tx, .hf-ar .hf-mobF-qs p, .hf-ar .hf-mobF-meth li, .hf-ar .hf-mobF-plan p, .hf-ar .hf-mobF-tfq .s, .hf-ar .hf-mobF-steps p{ font-size:13.5px; line-height:1.5; }
.hf-ar .hf-mobF-two p, .hf-ar .hf-mobF-bl button{ font-size:13.5px; line-height:1.45; }
.hf-ar .hf-mobF-kn p{ border-left:0; border-right:3px solid var(--hf-k); padding:2px 9px 2px 0; }
.hf-ar .hf-mobF-hot .nm small{ margin-left:0; margin-right:4px; }
.hf-ar .hf-mobF-bl button, .hf-ar .hf-mobF-tf > button{ text-align:right; }
.hf-ar .hf-mobF-tf > button{ border-left:0; border-right:1px solid var(--hf-grey2); }
.hf-ar .hf-mobF-meth ol{ padding-left:0; padding-right:1.3em; }
.hf-ar .hf-mobF-bk{ line-height:2.2; font-size:14.5px; }
.hf-ar .hf-mobF-flow em{ margin-right:0; margin-left:2px; }
@media (prefers-reduced-motion: reduce){ .hfb .hf-mobF-stop.on.pulse .hf-mobF-n, .hfb .hf-mobF-hot .tr i{ animation:none; } }
.hfb .hf-mobF-g5{ background:var(--graphite); }
.hfb .hf-mobF-rd{ gap:0; }
.hfb .hf-mobF-rd .bt button{ height:22px; }
/* a written question of a past paper: the answer comes one point at a time */
.hfb .hf-mobF-ask{ border:2px solid var(--hf-line); border-radius:8px; padding:7px 9px; background:var(--hf-grey); }
.hfb .hf-mobF-ask .s{ margin:0 0 4px; font:700 12.5px/1.25 var(--body); color:var(--hf-k); }
.hfb .hf-mobF-ask .q{ margin:0; font:600 14px/1.32 var(--body); color:var(--ink); }
.hfb .hf-mobF-pts{ display:grid; gap:4px; }
.hfb .hf-mobF-pts p{ margin:0; display:grid; grid-template-columns:20px 1fr; gap:6px; font-size:14px; line-height:1.31; color:var(--ink); }
.hfb .hf-mobF-pts p > i{ width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); font-style:normal; text-align:center; }
.hfb .hf-mobF-pts b, .hfb .hf-mobF-tf > button b{ font-weight:700; }
.hfb .hf-mobF-tf > button.q{ color:var(--hf-hand); font-weight:800; text-align:center; }
.hf-ar .hf-mobF-pts p, .hf-ar .hf-mobF-tf > button{ font-family:"IBM Plex Sans Arabic", var(--body); font-size:13.5px; line-height:1.48; }
.hf-ar .hf-mobF-tf > button{ font-size:13px; }
.hf-ar .hf-mobF-tf > button.q{ text-align:center; }
.hfb .hf-mobF-code{ font:500 13px/1.5 var(--mono); color:var(--ink); background:var(--hf-grey); border-left:4px solid var(--hf-k); border-radius:0 6px 6px 0; padding:7px 8px; text-align:left; }
.hfb .hf-mobF-code div{ white-space:pre; min-height:19px; }
.hfb .hf-mobF-code button{ font:700 13px/1.25 var(--mono); padding:0 5px; margin:1px 0; border-radius:5px; border:1.5px dashed var(--hf-hand); background:var(--paper); color:var(--hf-hand); cursor:pointer; }
.hfb .hf-mobF-code button.ok{ border:1.5px solid var(--ok); color:var(--ok); } .hfb .hf-mobF-code button.no{ border:1.5px solid var(--hf-red); color:var(--hf-red); }
.hfb .hf-mobF-mc{ border-bottom:1px dotted var(--faint); padding-bottom:6px; } .hfb .hf-mobF-mc p{ margin:0 0 4px; font:600 14px/1.3 var(--body); color:var(--ink); } .hfb .hf-mobF-mc > div{ display:flex; flex-wrap:wrap; gap:4px; }
.hfb .hf-mobF-mc button{ font:600 13px/1.15 var(--body); min-height:28px; padding:3px 9px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); text-align:left; cursor:pointer; } .hfb .hf-mobF-mc button[aria-pressed="true"]{ border-color:var(--hf-line); box-shadow:0 0 0 1px var(--hf-line); } .hfb .hf-mobF-mc button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-mobF-mc button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-mobF-mc small{ display:block; margin-top:4px; font:600 13px/1.3 var(--body); color:var(--hf-hand); }
.hf-ar .hf-mobF-menu button, .hf-ar .hf-mobF-menu b, .hf-ar .hf-mobF-cnt b, .hf-ar .hf-mobF-cnt span, .hf-ar .hf-mobF-mc small{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-mobF-tf{ grid-template-columns:90px 1fr 1fr; } .hf-ar .hf-mobF-tf{ grid-template-columns:74px 1fr 1fr; } .hfb .hf-mobF-tf b, .hfb .hf-mobF-tf button{ overflow-wrap:anywhere; }
.hfb .hf-mobF-hot{ display:grid; gap:5px; }
.hfb .hf-mobF-hot > div{ display:grid; grid-template-columns:24px 1fr 96px 34px; gap:7px; align-items:center; }
.hfb .hf-mobF-hot .nm{ font:600 13.5px/1.2 var(--body); color:var(--ink); }
.hfb .hf-mobF-hot .nm small{ display:block; font:600 13px/1.2 var(--body); color:var(--graphite); }
.hfb .hf-mobF-hot .tr{ height:14px; background:var(--hf-grey2); border-radius:3px; overflow:hidden; }
.hfb .hf-mobF-hot .tr i{ display:block; height:100%; background:var(--hf-k); transform-origin:0 50%; animation:hf-mobF-grow .8s cubic-bezier(.2,.7,.2,1) both; }
@keyframes hf-mobF-grow{ from{ transform:scaleX(0); } }
.hfb .hf-mobF-hot .v{ font:800 13.5px/1 var(--body); color:var(--ink); text-align:center; }
.hfb .hf-mobF-ess{ display:grid; grid-template-columns:1fr repeat(4, 40px); gap:5px 4px; align-items:center; }
.hfb .hf-mobF-ess b.h{ font:800 13px/1.1 var(--body); text-align:center; color:var(--graphite); }
.hfb .hf-mobF-ess span{ font:600 13.5px/1.2 var(--body); color:var(--ink); }
.hfb .hf-mobF-ess i{ justify-self:center; font:800 13px/22px var(--body); font-style:normal; width:26px; height:22px; text-align:center; border-radius:6px; color:var(--faint); }
.hfb .hf-mobF-ess i.y{ background:var(--hf-k); color:var(--paper); } .hfb .hf-mobF-ess i.s{ background:var(--hf-grey2); color:var(--ink); }
.hfb .hf-mobF-lanes{ display:grid; grid-template-columns:1fr 1fr; gap:4px 10px; direction:ltr; }
.hfb .hf-mobF-lanes button.hd{ font:800 13px/1.15 var(--body); min-height:32px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-mobF-lanes button.hd[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-mobF-lanes span{ min-height:27px; display:grid; place-items:center; border:1.5px dashed var(--faint); border-radius:6px; font:600 13px/1.1 var(--mono); color:var(--ink); }
.hfb .hf-mobF-lanes span.f{ border-style:solid; border-color:var(--hf-line); } .hfb .hf-mobF-lanes span.none{ border-color:transparent; }
.hfb .hf-mobF-lanes span.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 11%, var(--paper)); } .hfb .hf-mobF-lanes span.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 9%, var(--paper)); }
.hfb .hf-mobF-draw{ display:grid; grid-auto-flow:column; grid-auto-columns:1fr; gap:12px; direction:ltr; align-items:start; }
.hfb .hf-mobF-draw .cl{ display:grid; justify-items:center; }
.hfb .hf-mobF-draw .cl > b{ font:800 13.5px/1.2 var(--body); color:var(--hf-k); margin-bottom:5px; text-align:center; }
.hfb .hf-mobF-draw .bx{ width:100%; max-width:200px; box-sizing:border-box; text-align:center; font:600 13px/1.2 var(--body); color:var(--ink); border:1.6px solid var(--hf-line); border-radius:6px; padding:4px 4px; background:var(--paper); }
.hfb .hf-mobF-draw .bx.g{ background:color-mix(in srgb, var(--hf-k) 13%, var(--paper)); }
.hfb .hf-mobF-draw .hf-mobF-arr{ font:700 13px/1.15 var(--body); color:var(--graphite); text-align:center; padding:1px 0; min-height:15px; }
.hfb .hf-mobF-flip{ display:grid; gap:6px; }
.hfb .hf-mobF-flip button{ text-align:start; border:1.5px solid var(--faint); border-radius:8px; padding:6px 9px; background:var(--paper); color:var(--ink); font:500 13.5px/1.33 var(--body); cursor:pointer; }
.hfb .hf-mobF-flip button b.k{ display:block; font:800 14px/1.25 var(--body); color:var(--hf-k); }
.hfb .hf-mobF-flip button i{ font-style:normal; color:var(--hf-hand); font-weight:700; }
.hfb .hf-mobF-flip button small{ display:block; font:500 13px/1.45 "IBM Plex Sans Arabic", var(--body); color:var(--graphite); }
.hfb .hf-mobF-row{ display:grid; grid-template-columns:1fr 1fr 1fr; border:2px solid var(--hf-line); border-radius:8px; overflow:hidden; direction:ltr; align-items:stretch; }
.hfb .hf-mobF-row > span{ display:grid; place-items:center; text-align:center; min-height:84px; font:600 13.5px/1.25 var(--body); color:var(--ink); border-left:1.5px dashed var(--faint); } .hfb .hf-mobF-row > span:first-child{ border-left:0; }
.hfb .hf-mobF-row svg{ width:70px; height:70px; }
.hfb .hf-mobF-gate{ display:grid; gap:8px; } .hfb .hf-mobF-gate > div{ border:2px solid var(--hf-line); border-radius:9px; padding:8px 11px; background:var(--paper); }
.hfb .hf-mobF-gate b.k{ display:block; font:800 15px/1.2 var(--body); color:var(--hf-k); margin-bottom:3px; } .hfb .hf-mobF-gate p{ margin:0; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-mobF-code, .hfb .hf-mobF-ask{ font-variant-ligatures:none; } .hfb .hf-mobF-ask pre{ margin:4px 0 0; font:500 12.5px/1.35 var(--mono); white-space:pre; }
.hfb .hf-mobF-ask code, .hfb .hf-mobF-kn code, .hfb .hf-mobF-pts code, .hfb .hf-mobF-tf code, .hfb .hf-mobF-tfq code, .hfb .hf-mobF-mc code, .hfb .hf-mobF-bl code, .hfb .hf-mobF-flip code{ font-family:var(--mono); font-size:.9em; }
.hfb .hf-mobF-mc small.sr, .hfb .hf-mobF-tfq .s small.sr{ display:block; font:600 12.5px/1.25 var(--body) !important; color:var(--graphite) !important; margin:0; }
.hf-ar .hf-mobF-hot .nm, .hf-ar .hf-mobF-hot .nm small, .hf-ar .hf-mobF-ess span, .hf-ar .hf-mobF-ess b.h, .hf-ar .hf-mobF-gate b.k, .hf-ar .hf-mobF-gate p, .hf-ar .hf-mobF-flip button b.k{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hf-ar .hf-mobF-gate p{ font-size:13.5px; line-height:1.5; }
@media (prefers-reduced-motion: reduce){ .hfb .hf-mobF-hot .tr i{ animation:none; } }
`;
    document.head.appendChild(s);
  }

  /* ── the course: ten lectures. 1 to 8 = the Android syllabus, 9 and 10 = the Flutter syllabus ── */
  const LEC = [
    { n: 1, g: 1, en: 'Android: architecture, components, files', ar: 'الـ Android: الطبقات والمكونات', se: 'Android basics', sa: 'أساسيات Android', pp: ['all 3 Android finals, 3 essays', 'التلات فاينلات بتاعة Android، و 3 مقالي'],
      d: ['Write the manifest essay and the four components, and name the layers from top to bottom.', 'تكتب مقالي الـ manifest والمكونات الأربعة، وتقول الطبقات من فوق لتحت.'] },
    { n: 2, g: 1, en: 'Activities and the lifecycle', ar: 'الـ activities ودورة الحياة', se: 'Lifecycle', sa: 'دورة الحياة', pp: ['all 3 Android finals, 2 essays', 'التلات فاينلات بتاعة Android، و 2 مقالي'],
      d: ['Draw the lifecycle with its two return paths, and say why data is saved in onPause.', 'ترسم دورة الحياة بطريقين الرجوع، وتقول ليه بنحفظ في <code>onPause</code>.'] },
    { n: 3, g: 2, en: 'GUI 1: MVC, views, layouts', ar: 'الواجهة 1: الـ MVC والـ layouts', se: 'MVC, layouts', sa: 'الـ MVC والـ layouts', pp: ['all 3 Android finals, 2 essays', 'التلات فاينلات بتاعة Android، و 2 مقالي'],
      d: ['Describe MVC, and the problem that layout managers solved with two types.', 'تشرح الـ MVC، والمشكلة اللي الـ layout managers حلّتها ومعاها نوعين.'] },
    { n: 4, g: 2, en: 'GUI 2: widgets, listeners, fragments', ar: 'الواجهة 2: الـ widgets والـ fragments', se: 'Widgets, fragments', sa: 'الـ widgets والـ fragments', pp: ['all 3 Android finals, short questions', 'التلات فاينلات بتاعة Android، أسئلة قصيرة'],
      d: ['Define a fragment, tell static from dynamic, and attach a listener to a button.', 'تعرّف الـ fragment، وتفرّق الـ static من الـ dynamic، وتركّب listener على زرار.'] },
    { n: 5, g: 3, en: 'Intents and intent filters', ar: 'الـ intents والـ intent filters', se: 'Intents', sa: 'الـ intents', pp: ['Finals 2025/26 and Summer 2023/24, 1 essay', 'فاينل 25/26 وصيف 23/24، و 1 مقالي'],
      d: ['Define the intent, give its three uses, and write one explicit and one implicit intent.', 'تعرّف الـ intent واستخداماته التلاتة، وتكتب واحد explicit وواحد implicit.'] },
    { n: 6, g: 3, en: 'Services and threads', ar: 'الـ services والـ threads', se: 'Services, threads', sa: 'الـ services والـ threads', pp: ['all 3 Android finals, 3 essays', 'التلات فاينلات بتاعة Android، و 3 مقالي'],
      d: ['Draw the two service lifecycles side by side, and compare a service with a thread.', 'ترسم الـ lifecycle بتاع النوعين جنب بعض، وتقارن الـ service بالـ thread.'] },
    { n: 7, g: 3, en: 'Broadcast receivers', ar: 'الـ broadcast receivers', se: 'Receivers', sa: 'الـ receivers', pp: ['all 3 Android finals, 2 essays', 'التلات فاينلات بتاعة Android، و 2 مقالي'],
      d: ['Compare a receiver with a service and with a listener, and static with dynamic.', 'تقارن الـ receiver بالـ service وبالـ listener، والـ static بالـ dynamic.'] },
    { n: 8, g: 4, en: 'Content providers and app data', ar: 'الـ content providers وبيانات التطبيق', se: 'Providers', sa: 'الـ providers', pp: ['all 3 Android finals, 2 essays', 'التلات فاينلات بتاعة Android، و 2 مقالي'],
      d: ['Draw the five boxes from the screen to the storage, and describe the three core components.', 'ترسم الخمس مستطيلات من الشاشة للتخزين، وتشرح المكونات التلاتة.'] },
    { n: 9, g: 5, en: 'Mobile apps: types and process (Flutter syllabus)', ar: 'الأنواع والمراحل (منهج Flutter)', se: 'App types, process', sa: 'الأنواع والمراحل', pp: ['only the 2023/24 Flutter final and midterm', 'فاينل وميدتيرم Flutter بتوع 23/24 بس'],
      d: ['Compare native with web based, and write the five stages of the development process.', 'تقارن الـ native بالـ web based، وتكتب المراحل الخمسة للتطوير.'] },
    { n: 10, g: 5, en: 'Flutter and Dart (the labs)', ar: 'الـ Flutter والـ Dart (الـ labs)', se: 'Flutter, Dart', sa: 'الـ Flutter والـ Dart', pp: ['only the 2023/24 Flutter final and midterm', 'فاينل وميدتيرم Flutter بتوع 23/24 بس'],
      d: ['Write isEven and the class Laptop, and the code of a Center text and a round button.', 'تكتب <code>isEven</code> و class <code>Laptop</code>، وكود نص في النص وزرار مدوّر.'] }
  ];
  const C = ['var(--mobF-1)', 'var(--mobF-3)', 'var(--mobF-4)', 'var(--mobF-2)'];
  const short = ['10 choices and 10 true or false', '10 اختياري و 10 صح وغلط'];
  const PAPERS = [
    { n: ['25/26', '25/26'], meta: ['Android · Final 2025/2026 · 2 hours · 60 marks', 'منهج Android · فاينل 2025/2026 · ساعتين · 60 درجة'],
      s: [['Q1', 30, C[0], short, ['1.5 marks each', 'كل واحد بدرجة ونص']],
        ['Q2', 30, C[1], ['Manifest; layout managers; provider figure; receivers and listeners; service lifecycle figure', 'الـ manifest، والـ layout managers، ورسمة الـ provider، والـ receivers مع الـ listeners، ورسمة الـ service'], ['5 essays, 6 marks each', '5 مقالي، كل واحد بـ 6']]] },
    { n: ['24/25', '24/25'], meta: ['Android · Final 2024/2025 · 2 hours · 60 marks', 'منهج Android · فاينل 2024/2025 · ساعتين · 60 درجة'],
      s: [['Q1', 20, C[0], short, ['1 mark each', 'كل واحد بدرجة']],
        ['Q2', 40, C[1], ['Basic components; services and receivers; MVC; core components of providers; activity lifecycle figure', 'المكونات الأساسية، والـ services مع الـ receivers، والـ MVC، ومكونات الـ providers، ورسمة دورة حياة الـ activity'], ['5 essays, 8 marks each', '5 مقالي، كل واحد بـ 8']]] },
    { n: ['Summer', 'صيف'], meta: ['Android · Final 2023/2024, Summer · 2 hours · 60 marks', 'منهج Android · فاينل صيف 2023/2024 · ساعتين · 60 درجة'],
      s: [['Q1', 20, C[0], short, ['1 mark each', 'كل واحد بدرجة']],
        ['Q2', 40, C[1], ['Threads and services; five activity states; bound and unbound; intents; manifest', 'الـ threads مع الـ services، وخمس حالات للـ activity، والـ bound مع الـ unbound، والـ intents، والـ manifest'], ['5 essays, 8 marks each', '5 مقالي، كل واحد بـ 8']]] },
    { n: ['Flutter', 'الـ Flutter'], meta: ['Flutter · Final 2023/2024, second term · 2 hours · 60 marks', 'منهج Flutter · فاينل 2023/2024 الترم التاني · ساعتين · 60 درجة'],
      s: [['Q1', 20, C[1], ['Development process; native and web based; pros and cons of Flutter; Dart modes', 'مراحل التطوير، والـ native مع الـ web، ومميزات وعيوب Flutter، والـ modes بتاعة Dart'], ['4 essays, 5 marks each', '4 مقالي، كل واحد بـ 5']],
        ['Q2', 20, C[0], ['20 choices', '20 اختياري'], ['1 mark each', 'كل واحد بدرجة']],
        ['Q3', 20, C[2], ['isEven; class Laptop; the code of two widgets; the result of a Row', 'الـ isEven، والـ class Laptop، وكود اتنين widgets، ونتيجة Row'], ['4 code questions', '4 أسئلة كود']]] },
    { n: ['Midterm', 'ميدتيرم'], meta: ['Flutter · Midterm 2023/2024 · 1 hour · 20 marks', 'منهج Flutter · ميدتيرم 2023/2024 · ساعة · 20 درجة'],
      s: [['Q1', 20, C[0], ['20 choices from Lectures 9 and 10', '20 اختياري من محاضرة 9 و 10'], ['1 mark each; forms A and B have the same questions', 'كل واحد بدرجة، والنموذجين A و B نفس الأسئلة']]] }
  ];
  // marks of each lecture in the three Android finals (of 180), counted from exams.json by script: [lecture, marks, essays, short questions]
  const HOT = [[6, 38.5, 3, 14], [1, 34, 3, 10], [3, 24, 2, 9], [8, 24, 2, 9], [7, 22, 2, 7], [2, 21, 2, 4], [5, 9.5, 1, 1], [4, 7, 0, 6]];
  // the twelve different essays of the three finals: [25/26, 24/25, summer 23/24, revision sheet]
  const ESS = [
    ['Manifest file', 'ملف الـ manifest', [1, 0, 1, 1]],
    ['Bound, unbound service', 'الـ bound والـ unbound', [1, 0, 1, 1]],
    ['Activity lifecycle, onPause', 'دورة حياة الـ activity', [0, 1, 1, 1]],
    ['Layout managers', 'الـ layout managers', [1, 0, 0, 1]],
    ['Basic components', 'المكونات الأساسية', [0, 1, 0, 1]],
    ['MVC', 'الـ MVC', [0, 1, 0, 1]],
    ['Threads and services', 'الـ threads والـ services', [0, 0, 1, 1]],
    ['Intents and their types', 'الـ intents وأنواعها', [0, 0, 1, 1]],
    ['Provider figure', 'رسمة الـ provider', [1, 0, 0, 0]],
    ['Provider components', 'مكونات الـ provider', [0, 1, 0, 0]],
    ['Services and receivers', 'الـ services والـ receivers', [0, 1, 0, 0]],
    ['Receivers and listeners', 'الـ receivers والـ listeners', [1, 0, 0, 0]]
  ];
  const POS = [[12, 0], [37, 0], [63, 0], [88, 0], [88, 1], [63, 1], [37, 1], [12, 1], [37, 2], [63, 2]];
  const ROWY = [16, 92, 168];
  const Num = ({ n }) => { const l = LEC[n - 1]; return html`<span className=${'hf-mobF-n hf-mobF-g' + l.g}>${n}</span>`; };
  const LV = [['shaky', 'مهزوز'], ['OK', 'نص نص'], ['solid', 'تمام']];
  function Ready() {
    const ar = useAr();
    const [r, setR] = H.K.useSlot('ready', {});
    return html`<div className="hf-mobF-rd hf-in" role="group" aria-label=${ar ? 'إنت جاهز قد إيه' : 'How ready am I'}>
      ${LEC.map(l => html`<div key=${l.n} className="rw"><${Num} n=${l.n} /><span className="nm">${ar ? l.ar : l.se}</span>
        <span className="bt">${[0, 1, 2].map(k => html`<button key=${k} className=${'k' + k} aria-pressed=${String(r[l.n] === k)} onClick=${() => setR(Object.assign({}, r, { [l.n]: k }))}>${LV[k][ar ? 1 : 0]}</button>`)}</span></div>`)}
    </div>`;
  }
  function ReadySum() {
    const ar = useAr();
    const [r] = H.K.useSlot('ready', {});
    const sh = LEC.filter(l => r[l.n] === 0).map(l => l.n), done = Object.keys(r).length;
    const msg = !done ? tt(ar, 'Rate every lecture. Be honest.', 'قيّم كل محاضرة. خليك صريح، محدش شايفك.')
      : sh.length ? tt(ar, 'Start with the shaky ones: ' + sh.map(n => 'L' + n).join(', ') + '. ', 'ابدأ بالمهزوز: <bdi dir="ltr">' + sh.map(n => 'L' + n).join(', ') + '</bdi>.')
        : tt(ar, 'Nothing shaky. Go straight to the essays.', 'مفيش حاجة مهزوزة. روح على طول للأسئلة المقالي.');
    return html`<p className="hf-hand" key=${msg}>${T(msg)}</p>`;
  }
  function CourseMap() {
    const ar = useAr();
    const [pick, setPick] = H.K.useSlot('map', null);
    const [cur, setCur] = useState(pick == null ? 0 : pick);
    const auto = pick == null && !calm();
    useEffect(() => { if (!auto) return; const id = setInterval(() => setCur(c => (c + 1) % LEC.length), 2600); return () => clearInterval(id); }, [auto]);
    const X = x => ar ? 100 - x : x;
    const line = a => a.map(([x, r]) => X(x) + ',' + ROWY[r]).join(' ');
    const l = LEC[cur];
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '8px' }}>
      <div className="hf-mobF-map">
        <svg viewBox="0 0 100 226" preserveAspectRatio="none" aria-hidden="true"><polyline points=${line([[12, 0], [88, 0], [88, 1], [12, 1]])} fill="none" stroke="var(--hf-line)" strokeWidth="3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" /><polyline points=${line([[37, 2], [63, 2]])} fill="none" stroke="var(--graphite)" strokeWidth="3" strokeDasharray="5 5" vectorEffect="non-scaling-stroke" /></svg>
        ${LEC.map((s, i) => html`<button key=${s.n} className=${'hf-mobF-stop' + (i === cur ? ' on' + (auto ? ' pulse' : '') : '')} style=${{ left: X(POS[i][0]) + '%', top: (ROWY[POS[i][1]] - 15) + 'px' }} aria-pressed=${String(i === cur)} onClick=${() => { setCur(i); setPick(i); }}><${Num} n=${s.n} /><span>${ar ? s.sa : s.se}</span></button>`)}
      </div>
      <div className="hf-mobF-card" key=${cur}>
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
    const P = PAPERS[k], tot = P.s.reduce((a, x) => a + x[1], 0);
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-mobF-tabs" role="group" aria-label=${ar ? 'الامتحانات' : 'Papers'}>${PAPERS.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x.n[ar ? 1 : 0]}</button>`)}</div>
      <p className="hf-mobF-src">${P.meta[ar ? 1 : 0]}</p>
      <div className="hf-mobF-bar" dir="ltr" key=${'b' + k}>${P.s.map(x => html`<span key=${x[0]} className="hf-in" style=${{ width: (x[1] / tot * 100) + '%', background: x[2] }}>${x[0]} · ${x[1]}</span>`)}</div>
      <div className="hf-mobF-qs" key=${'q' + k}>${P.s.map(x => html`<div key=${x[0]} className="hf-in"><b className="q" style=${{ color: x[2] }}>${x[0]}</b><p>${T(x[3][ar ? 1 : 0])}<small>${T(x[4][ar ? 1 : 0])}</small></p></div>`)}</div>
    </div>`;
  }
  function Builder({ id, items }) {
    const ar = useAr();
    const [pk, setPk] = H.K.useSlot(id, {});
    const [ck, setCk] = H.K.useSlot(id + ':c', false);
    const nGood = items.filter(x => x[2]).length;
    const right = items.filter((x, i) => !!pk[i] === x[2]).length;
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '6px' }}>
      <div className="hf-mobF-bl">${items.map((x, i) => { const on = !!pk[i]; const st = ck ? (on ? (x[2] ? 'ok' : 'no') : (x[2] ? 'miss' : '')) : '';
        return html`<button key=${i} className=${st} aria-pressed=${String(on)} onClick=${() => { setCk(false); setPk(Object.assign({}, pk, { [i]: !on })); }}><span className="bx">${on ? '✓' : ''}</span><span>${T(x[ar ? 1 : 0])}</span></button>`; })}</div>
      <div className="hf-row">
        <button className="hf-btn solid" disabled=${!Object.values(pk).some(Boolean)} onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button>
        <button className="hf-btn" onClick=${() => { const o = {}; items.forEach((x, i) => { if (x[2]) o[i] = true; }); setPk(o); setCk(true); }}>${ar ? 'اعرض الإجابة' : 'Show the answer'}</button>
        ${ck && html`<span className="hf-score">${ar ? html`<bdi>${right} / ${items.length}</bdi>` : right + ' / ' + items.length}</span>`}
      </div>
      ${ck && html`<p className="hf-p small hf-in">${T(ar ? 'الإجابة فيها <bdi>' + nGood + '</bdi> نقط. المشطوب فخ، والمتقطع نقطة فاتتك.' : 'The answer has ' + nGood + ' points. Crossed out = a trap; dashed = a point you missed.')}</p>`}
    </div>`;
  }
  function Blanks({ id, parts }) {
    const ar = useAr();
    const [v, setV] = H.K.useSlot(id, {});
    const [ck, setCk] = H.K.useSlot(id + ':c', false);
    const bl = parts.filter(p => typeof p !== 'string');
    const right = parts.reduce((a, p, i) => a + (typeof p !== 'string' && v[i] === p.a ? 1 : 0), 0);
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <p className="hf-mobF-bk">${parts.map((p, i) => typeof p === 'string' ? html`<${React.Fragment} key=${i}>${T(p)}</${React.Fragment}>`
        : html`<button key=${i} dir="ltr" className=${ck && v[i] != null ? (v[i] === p.a ? 'ok' : 'no') : ''} onClick=${() => { setCk(false); setV(Object.assign({}, v, { [i]: v[i] == null ? 0 : (v[i] + 1) % p.o.length })); }}>${v[i] == null ? '_____' : p.o[v[i]]}</button>`)}</p>
      <div className="hf-row">
        <button className="hf-btn solid" disabled=${!Object.keys(v).length} onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button>
        <button className="hf-btn" onClick=${() => { const o = {}; parts.forEach((p, i) => { if (typeof p !== 'string') o[i] = p.a; }); setV(o); setCk(true); }}>${ar ? 'اعرض الإجابة' : 'Show the answer'}</button>
        ${ck && html`<span className="hf-score">${ar ? html`<bdi>${right} / ${bl.length}</bdi>` : right + ' / ' + bl.length}</span>`}
      </div></div>`;
  }
  function TFq({ id, items }) {
    const ar = useAr();
    const [v, setV] = H.K.useSlot(id, {});
    const [ck, setCk] = H.K.useSlot(id + ':c', false);
    const right = items.filter((x, i) => v[i] === x[2]).length;
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '6px' }}>
      <div className="hf-mobF-tfq">${items.map((x, i) => html`<div key=${i} className=${ck && v[i] != null ? (v[i] === x[2] ? 'ok' : 'no') : ''}>
        <span className="s">${x[5] ? html`<small className="sr" dir="ltr">${x[5]}</small>` : null}${T(x[ar ? 1 : 0])}${ck ? html`<small>${T(x[ar ? 4 : 3])}</small>` : null}</span>
        <span className="ch">${[true, false].map(b => html`<button key=${String(b)} aria-pressed=${String(v[i] === b)} onClick=${() => { setCk(false); setV(Object.assign({}, v, { [i]: b })); }}>${b ? (ar ? 'ص' : 'T') : (ar ? 'غ' : 'F')}</button>`)}</span></div>`)}</div>
      <div className="hf-row">
        <button className="hf-btn solid" disabled=${!Object.keys(v).length} onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button>
        <button className="hf-btn" onClick=${() => { const o = {}; items.forEach((x, i) => { o[i] = x[2]; }); setV(o); setCk(true); }}>${ar ? 'اعرض الإجابات' : 'Show the answers'}</button>
        ${ck && html`<span className="hf-score">${ar ? html`<bdi>${right} / ${items.length}</bdi>` : right + ' / ' + items.length}</span>`}
      </div></div>`;
  }
  function Order({ id, steps, mix }) {
    const ar = useAr();
    const [seq, setSeq] = H.K.useSlot(id, []);
    const [ck, setCk] = H.K.useSlot(id + ':c', false);
    const left = mix.filter(i => !seq.includes(i));
    const right = seq.filter((x, i) => x === i).length;
    return html`<div className="hf-mobF-or hf-in">
      <div className="slots">${steps.map((s, i) => { const x = seq[i]; return html`<span key=${i} className=${(x != null ? 'f' : '') + (ck && x != null ? (x === i ? ' ok' : ' no') : '')}>${x != null ? T(steps[x][ar ? 1 : 0]) : ''}</span>`; })}</div>
      <div className="hf-mobF-chips">${left.map(i => html`<button key=${i} onClick=${() => { setCk(false); setSeq(seq.concat(i)); }}>${T(steps[i][ar ? 1 : 0])}</button>`)}</div>
      <div className="hf-row">
        <button className="hf-btn solid" disabled=${seq.length < steps.length} onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button>
        <button className="hf-btn" onClick=${() => { setSeq(steps.map((_, i) => i)); setCk(true); }}>${ar ? 'اعرض الترتيب' : 'Show the order'}</button>
        <button className="hf-btn" disabled=${!seq.length} onClick=${() => { setSeq([]); setCk(false); }}>${ar ? 'امسح' : 'Clear'}</button>
        ${ck && html`<span className="hf-score">${ar ? html`<bdi>${right} / ${steps.length}</bdi>` : right + ' / ' + steps.length}</span>`}
      </div></div>`;
  }
  const Kn = ({ items }) => html`<div className="hf-mobF-kn hf-in">${items.map((x, i) => html`<p key=${i} className=${x[0] === '~' ? 'ly' : ''}>${T(x[0] === '~' ? x.slice(1) : x)}</p>`)}</div>`;
  const Two = ({ a, b }) => html`<div className="hf-mobF-two hf-in"><div><h5>${T(a[0])}</h5><p>${T(a[1])}</p></div><div><h5>${T(b[0])}</h5><p>${T(b[1])}</p></div></div>`;
  const Flw = ({ name, steps }) => html`<div className="hf-mobF-flow hf-in" dir="ltr">${name ? html`<em>${name}</em>` : null}${steps.map((s, i) => html`<${React.Fragment} key=${i}>${i ? html`<i>→</i>` : null}<b>${s}</b></${React.Fragment}>`)}</div>`;
  const Meth = ({ title, items }) => html`<div className="hf-mobF-meth hf-in"><h5>${title}</h5><ol>${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol></div>`;
  function Ans({ id, src, q, pts }) {
    const ar = useAr();
    const [n, setN] = H.K.useSlot(id, 0);
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-mobF-ask" dir="ltr"><p className="s">${src}</p><p className="q">${T(q)}</p></div>
      ${n === 0 ? html`<p className="hf-hand">${tt(ar, 'Write your own points first. Then uncover ours.', 'اكتب نقطك إنت الأول، وبعدين اكشف بتاعتنا.')}</p>` : null}
      <div className="hf-mobF-pts">${pts.slice(0, n).map((x, i) => html`<p key=${i} className="hf-in"><i>${i + 1}</i>${T(x[ar ? 1 : 0])}</p>`)}</div>
      <div className="hf-row">
        <button className="hf-btn solid" disabled=${n >= pts.length} onClick=${() => setN(n + 1)}>${ar ? 'النقطة الجاية' : 'Next point'}</button>
        <button className="hf-btn" onClick=${() => setN(n >= pts.length ? 0 : pts.length)}>${n >= pts.length ? (ar ? 'خبّي' : 'Hide') : (ar ? 'اعرض الكل' : 'Show all')}</button>
        <span className="hf-score"><bdi dir="ltr">${n} / ${pts.length}</bdi></span>
      </div></div>`;
  }
  function Cmp({ id, heads, rows }) {
    const ar = useAr();
    const [o, setO] = H.K.useSlot(id, {});
    const all = rows.every((_, i) => o[i + 'a'] && o[i + 'b']);
    const cell = (i, k, txt) => html`<button key=${i + k} className=${o[i + k] ? '' : 'q'} aria-label=${o[i + k] ? null : (ar ? 'اكشف الخانة' : 'Uncover the cell')} onClick=${() => setO(Object.assign({}, o, { [i + k]: !o[i + k] }))}>${o[i + k] ? T(txt) : '?'}</button>`;
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-mobF-tf">${heads.map((h, i) => html`<span key=${'h' + i}>${T(h)}</span>`)}${rows.map((r, i) => [html`<b key=${i + 'l'}>${T(r[0])}</b>`, cell(i, 'a', r[1]), cell(i, 'b', r[2])])}</div>
      <div className="hf-row"><button className="hf-btn solid" onClick=${() => { const n = {}; if (!all) rows.forEach((_, i) => { n[i + 'a'] = true; n[i + 'b'] = true; }); setO(n); }}>${all ? (ar ? 'خبّي الكل' : 'Cover all') : (ar ? 'اكشف الكل' : 'Uncover all')}</button></div></div>`;
  }
  function CodeB({ id, lines }) {
    const ar = useAr(), [v, setV] = H.K.useSlot(id, {}), [ck, setCk] = H.K.useSlot(id + ':c', false);
    let k = 0; const P = lines.map(l => l.split(/(«[^»]*»)/).filter(Boolean).map(x => { if (x[0] !== '«') return x; const o = x.slice(1, -1).split('|'); return { k: k++, a: o[0], o: o.slice().sort() }; }));
    const G = [].concat(...P).filter(x => typeof x !== 'string'), right = G.filter(g => v[g.k] === g.a).length;
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-mobF-code" dir="ltr">${P.map((l, i) => html`<div key=${i}>${l.map((x, j) => typeof x === 'string' ? html`<span key=${j}>${x}</span>` : html`<button key=${j} aria-label=${'Gap ' + (x.k + 1)} className=${ck && v[x.k] != null ? (v[x.k] === x.a ? 'ok' : 'no') : ''} onClick=${() => { setCk(false); setV(Object.assign({}, v, { [x.k]: x.o[v[x.k] == null ? 0 : (x.o.indexOf(v[x.k]) + 1) % x.o.length] })); }}>${v[x.k] == null ? '____' : v[x.k]}</button>`)}</div>`)}</div>
      <div className="hf-row"><button className="hf-btn solid" disabled=${!Object.keys(v).length} onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button>
        <button className="hf-btn" onClick=${() => { const o = {}; G.forEach(g => { o[g.k] = g.a; }); setV(o); setCk(true); }}>${ar ? 'اعرض الإجابة' : 'Show the answer'}</button>
        ${ck && html`<span className="hf-score"><bdi dir="ltr">${right} / ${G.length}</bdi></span>`}</div></div>`;
  }
  const Pre = ({ lines }) => html`<div className="hf-mobF-code hf-in" dir="ltr">${lines.map((l, i) => html`<div key=${i}>${l || ' '}</div>`)}</div>`;
  function MCs({ id, items }) {
    const ar = useAr(), [v, setV] = H.K.useSlot(id, {}), [ck, setCk] = H.K.useSlot(id + ':c', false);
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>${items.map((x, i) => html`<div key=${i} className="hf-mobF-mc" dir="ltr">${x[5] ? html`<small className="sr">${x[5]}</small>` : null}<p>${T(x[0])}</p><div>${x[1].map((o, j) => ck && j !== x[2] && j !== v[i] ? null : html`<button key=${j} aria-pressed=${String(v[i] === j)} className=${ck ? (j === x[2] ? 'ok' : v[i] === j ? 'no' : '') : ''} onClick=${() => { setCk(false); setV(Object.assign({}, v, { [i]: j })); }}>${T(o)}</button>`)}</div>${ck ? html`<small dir=${ar ? 'rtl' : 'ltr'}>${T(x[ar ? 4 : 3])}</small>` : null}</div>`)}
      <div className="hf-row"><button className="hf-btn solid" disabled=${!Object.keys(v).length} onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { const o = {}; items.forEach((x, i) => { o[i] = x[2]; }); setV(o); setCk(true); }}>${ar ? 'اعرض الإجابات' : 'Show the answers'}</button>${ck && html`<span className="hf-score"><bdi dir="ltr">${items.filter((x, i) => v[i] === x[2]).length} / ${items.length}</bdi></span>`}</div></div>`;
  }
  function Hot() {
    const ar = useAr();
    return html`<div className="hf-mobF-hot hf-in">${HOT.map((h, i) => html`<div key=${i}><${Num} n=${h[0]} /><span className="nm">${LEC[h[0] - 1][ar ? 'sa' : 'se']}<small>${ar ? 'مقالي ' + h[2] + '، وقصير ' + h[3] : (h[2] === 1 ? '1 essay' : h[2] + ' essays') + ', ' + h[3] + ' short'}</small></span>
      <span className="tr"><i style=${{ width: (h[1] / 40 * 100) + '%', animationDelay: calm() ? '0s' : i * 0.06 + 's' }}></i></span><span className="v">${h[1]}</span></div>`)}</div>`;
  }
  function Essays() {
    const ar = useAr(), hd = ar ? ['25/26', '24/25', 'صيف', 'الشيت'] : ['25/26', '24/25', 'Sum.', 'Sheet'];
    return html`<div className="hf-mobF-ess hf-in"><b></b>${hd.map((x, j) => html`<b key=${j} className="h">${x}</b>`)}${ESS.map((e, i) => [html`<span key=${'s' + i}>${e[ar ? 1 : 0]}</span>`, e[2].map((v, j) => html`<i key=${i + '-' + j} className=${v ? (j === 3 ? 's' : 'y') : ''}>${v ? '✓' : '·'}</i>`)])}</div>`;
  }
  // two lanes to fill side by side from one pool of names (the service figure of the exam)
  function Lanes({ id, lanes, pool }) {
    const ar = useAr(), [v, setV] = H.K.useSlot(id, { a: 0, s: [[], []] }), [ck, setCk] = H.K.useSlot(id + ':c', false);
    const rows = Math.max(lanes[0][1].length, lanes[1][1].length), tot = lanes[0][1].length + lanes[1][1].length;
    const good = lanes.reduce((n, l, k) => n + l[1].filter((x, i) => v.s[k][i] === x).length, 0);
    const add = x => { const s = v.s.map(a => a.slice()), k = v.a; if (s[k].length >= lanes[k][1].length) return; s[k].push(x); setCk(false); setV({ a: s[k].length >= lanes[k][1].length && s[1 - k].length < lanes[1 - k][1].length ? 1 - k : k, s }); };
    const cell = (k, i) => { const x = v.s[k][i], out = i >= lanes[k][1].length; return html`<span key=${k + '-' + i} className=${out ? 'none' : (x ? 'f' : '') + (ck && x ? (x === lanes[k][1][i] ? ' ok' : ' no') : '')}>${out ? '' : x || i + 1}</span>`; };
    const back = () => { const s = v.s.map(a => a.slice()); s[v.a].pop(); setCk(false); setV({ a: v.a, s }); };
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-mobF-lanes">${lanes.map((l, k) => html`<button key=${k} className="hd" aria-pressed=${String(v.a === k)} onClick=${() => setV({ a: k, s: v.s })}>${l[0]}</button>`)}${Array.from({ length: rows }, (_, i) => [cell(0, i), cell(1, i)])}</div>
      <div className="hf-mobF-chips" dir="ltr">${pool.map(x => html`<button key=${x} onClick=${() => add(x)}>${x}</button>`)}</div>
      <div className="hf-row"><button className="hf-btn solid" disabled=${!v.s[0].length && !v.s[1].length} onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" disabled=${!v.s[v.a].length} onClick=${back}>${ar ? 'امسح واحدة' : 'Undo'}</button>
        <button className="hf-btn" onClick=${() => { setV({ a: 0, s: lanes.map(l => l[1].slice()) }); setCk(true); }}>${ar ? 'اعرض' : 'Show'}</button>${ck && html`<span className="hf-score"><bdi dir="ltr">${good} / ${tot}</bdi></span>`}</div></div>`;
  }
  // the figure as it goes on the answer sheet: boxes and arrows. steps: 'box', '*shaded box', '>arrow label'
  const Draw = ({ cols }) => html`<div className="hf-mobF-draw hf-in">${cols.map((c, k) => html`<div key=${k} className="cl">${c[0] ? html`<b>${c[0]}</b>` : null}${c[1].map((s, i) => s[0] === '>' ? html`<span key=${i} className="hf-mobF-arr">${s.slice(1)}</span>` : html`<span key=${i} className=${'bx' + (s[0] === '*' ? ' g' : '')}>${s[0] === '*' ? s.slice(1) : s}</span>`)}</div>`)}</div>`;
  // definitions to say aloud: tap to uncover. The English is what you write in the exam; the Arabic line is only its meaning
  function Flip({ id, items }) {
    const ar = useAr(), [o, setO] = H.K.useSlot(id, {}), all = items.every((_, i) => o[i]);
    return html`<div className="hf-mobF-flip hf-in">${items.map((x, i) => html`<button key=${i} aria-expanded=${String(!!o[i])} onClick=${() => setO(Object.assign({}, o, { [i]: !o[i] }))}><b className="k" dir=${ar ? 'rtl' : 'ltr'}>${x[0][ar ? 1 : 0]}</b>${o[i] ? html`<span dir="ltr" style=${{ display: 'block', textAlign: 'left' }}>${T(x[1])}</span>${ar && x[2] ? html`<small dir="rtl">${T(x[2])}</small>` : null}` : html`<i>${ar ? 'قولها بصوت عالي، وبعدين دوس' : 'say it aloud, then tap'}</i>`}</button>`)}
      <div className="hf-row"><button className="hf-btn" onClick=${() => { const n = {}; if (!all) items.forEach((_, i) => { n[i] = true; }); setO(n); }}>${all ? (ar ? 'خبّي الكل' : 'Hide all') : (ar ? 'اعرض الكل' : 'Show all')}</button></div></div>`;
  }
  const S = s => '<span class="ltr">' + s + '</span>', D = s => '<bdi dir="ltr">' + s + '</bdi>';
  const AND = [1, 2, 3, 4, 5, 6, 7, 8], FLU = [9, 10], ALL = AND.concat(FLU);

  H.chapters.mob.final = {
    title: 'Before onDestroy( )', kicker: 'Final revision', run: 'final revision',
    ar: { title: 'قبل الـ onDestroy', kicker: 'المراجعة النهائية', run: 'المراجعة النهائية' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Box, Bullets, Talk, Fireside, Chat, Fig, Sort, Match, MCQ, Reveal, Go, Grow, Gap } = K;
      const A = kit.lang === 'ar';
      const t = (en, ar) => A ? ar : en;
      const X = (en, ar) => T(A ? ar : en);
      const L = xs => xs.map(x => x[A ? 1 : 0]);
      // the doctors' questions (quiz items with src) from any lecture, with the site's Arabic whys; matched on question and options
      const AQ = n => (window.AR && window.AR.mob && window.AR.mob.lectures && window.AR.mob.lectures[n] && window.AR.mob.lectures[n].quiz) || [];
      const txt = x => (String(x.q) + ' || ' + x.o.map(o => o[0]).join(' | ')).replace(/<[^>]+>/g, '');
      const find = re => { for (const l of kit.course.lectures) { const i = l.quiz.findIndex(x => x.src && re.test(txt(x))); if (i >= 0) return { q: l.quiz[i], why: AQ(l.n)[i] }; } return {}; };
      const mq = (id, re) => { const r = find(re); return html`<${MCQ} id=${id} q=${r.q} why=${r.why} />`; };
      const src = q => String(q.src).split(' · ').filter(x => /exam/i.test(x)).join(' · ') || String(q.src);
      const mcs = (id, xs) => html`<${MCs} id=${id} items=${xs.map(([re, en, ar]) => { const { q } = find(re); return q ? [q.q, q.o.map(o => o[0]), q.a, en, ar, src(q)] : null; }).filter(Boolean)} />`;
      const tfs = (id, xs) => html`<${TFq} id=${id} items=${xs.map(([re, en, ar]) => { const { q } = find(re); return q ? [q.q, S(q.q), q.a === 0, en, ar, src(q)] : null; }).filter(Boolean)} />`;
      const page = (el, sec) => ({ el, sec });
      const p = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const h2 = (en, ar) => html`<${H2}>${t(en, ar)}</${H2}>`;
      const hand = (en, ar) => html`<${Hand}>${t(en, ar)}</${Hand}>`;
      const tag = (en, ar) => html`<span className="hf-mobF-tag hf-in">${t(en, ar)}</span>`;
      const LT = n => tag((n > 8 ? 'Flutter · ' : 'Android · ') + 'Lecture ' + n, (n > 8 ? 'منهج Flutter · ' : 'منهج Android · ') + 'محاضرة ' + n);
      const sec = n => t((n > 8 ? 'Flutter · L' : 'Android · L') + n + ' ' + LEC[n - 1].se, (n > 8 ? 'منهج Flutter · محاضرة ' : 'منهج Android · محاضرة ') + n);
      const kn = items => html`<${Kn} items=${L(items)} />`;
      const know = (n, h, items, first) => page(html`${LT(n)}${h2(h[0], h[1])}${kn(items)}`, first ? sec(n) : null);
      const fig = (name, en, ar) => page(html`<${Fig} name=${name} head=${t(en, ar)} />`);
      const watch = (en, ar) => html`<${Box} kind="watch" title=${t('Watch it!', 'خلّي بالك!')}>${p(en, ar)}</${Box}>`;
      const plan = rows => html`<div className="hf-mobF-plan hf-in">${rows.map((x, i) => html`<div key=${i}><b className="m" dir="ltr">${x[0]}</b><p>${T(x[A ? 2 : 1])}</p></div>`)}</div>`;
      const grow = () => html`<${Grow} />`;
      // printed page numbers of the two parts, filled in when the list is ready
      const at = {}; const mark = (k, pg) => { pg.mark = k; return pg; };
      const PN = ({ k }) => html`<bdi dir="ltr">${at[k]}</bdi>`;

      const pages = [
        page(html`${h2('How to use this book', 'إزاي تستخدم الكتاب')}
          <div className="hf-mobF-steps hf-in">${L([
            ['Rate yourself, one tap per lecture.', 'قيّم نفسك، دوسة لكل محاضرة.'],
            ['Pick your part: <b>Android</b> or <b>Flutter</b>. Leave the other one closed.', 'اختار جزءك: <b>Android</b> أو <b>Flutter</b>.'],
            ['Write each essay on paper before you uncover it.', 'اكتب كل مقالي على ورقة قبل ما تكشفه.']]).map((x, i) => html`<p key=${i}><b>${i + 1}</b><span>${T(x)}</span></p>`)}</div>
          <${Ready} /><${ReadySum} />`, t('How to use this book', 'إزاي تستخدم الكتاب')),

        page(html`<div className="hf-open hf-in"><div className="hf-chap"><span className="n">★</span><span className="t">${A ? html`المراجعة النهائية<br/>تطوير تطبيقات الموبايل` : html`Final revision<br/>Mobile Application Development`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Before onDestroy( )', 'قبل الـ onDestroy')}</${H1}></div>
          <${Talk} who="os">${X('Memory is low. I can kill you at any moment. What do you do?', 'الذاكرة قليلة، وممكن أقفلك في أي لحظة. هتعمل إيه؟')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${X('I save everything in <code>onPause( )</code>. And the night before the exam, I save it in my head.', 'هحفظ كل حاجة في <code>onPause( )</code>. وليلة الامتحان هحفظها في دماغي.')}</${Talk}>
          ${p('Everything here comes from the lectures and from <b>five real papers</b>. None of the five has an official key: the answers are ours, checked against the lectures.', 'كل اللي هنا من المحاضرات ومن <b>خمس ورق امتحان</b> حقيقيين. ولا ورقة منهم معاها إجابة رسمية، فالإجابات من عندنا ومتراجعة على المحاضرات.')}
          ${p('<b>‡</b> means: not on the slides, or the slide differs.', 'علامة <b>‡</b> معناها إن المعلومة مش في السلايدز، أو السلايد مختلف.')}`),

        page(html`${h2('Two courses, one name', 'منهجين باسم واحد')}
          <div className="hf-mobF-gate hf-in">
            <div><b className="k">${t('Android with Java', 'الـ Android بالـ Java')}</b><p>${X('Lectures 1 to 8. Asked in the finals of <b>2025/26</b>, <b>2024/25</b> and <b>Summer 2023/24</b>.', 'المحاضرات من 1 لـ 8. جت في فاينل <b>25/26</b> وفاينل <b>24/25</b> وفاينل <b>صيف 23/24</b>.')}</p><p>${t('Starts on page ', 'بيبدأ من صفحة ')}<b><${PN} k="android" /></b></p></div>
            <div><b className="k">${t('Dart with Flutter', 'الـ Dart مع Flutter')}</b><p>${X('Lectures 9 and 10. Asked only in the second term of <b>2023/24</b>: one final and one midterm.', 'محاضرة 9 و 10. جت بس في الترم التاني <b>23/24</b>: فاينل واحد وميدتيرم واحد.')}</p><p>${t('Starts on page ', 'بيبدأ من صفحة ')}<b><${PN} k="flutter" /></b></p></div>
          </div>
          ${watch('The three newer papers asked <b>no Flutter at all</b>, and the Flutter papers asked almost no native Android. Were your lectures about activities and services? Then your part is Android.', 'التلات امتحانات الأحدث <b>مفيهمش Flutter خالص</b>، وامتحانات Flutter مفيهاش تقريبًا Android. لو محاضراتك كانت عن الـ activities والـ services، يبقى جزءك هو Android.')}
          ${hand('Labs in Flutter? Part two also helps in the practical.', 'الـ labs عندك Flutter؟ الجزء التاني هينفعك في العملي')}`),

        page(html`${h2('The whole course on one map', 'المادة كلها على خريطة واحدة')}<${CourseMap} />${hand('solid line: Android. dashed: Flutter', 'الخط الكامل Android، والمتقطع Flutter')}`, t('The big picture', 'الصورة الكبيرة')),
        page(html`${h2('Open up a paper', 'افتح ورقة الامتحان')}<${Paper} />${grow()}${hand('The Android finals ask for no code. The Flutter final does.', 'فاينلات Android مفيهاش كود. فاينل Flutter فيه')}`, t('Anatomy of the papers', 'تشريح الامتحانات')),
        page(html`${h2('Android: where the marks are', 'منهج Android: الدرجات فين')}
          ${p('Marks of each lecture in the three finals together, out of 180. Part one follows this order.', 'درجات كل محاضرة في التلات فاينلات مع بعض، من 180. والجزء الأول ماشي بنفس الترتيب ده.')}
          <${Hot} />`, t('The hot list', 'قايمة الأكتر تكرارًا')),
        page(html`${h2('Twelve essays, fifteen places', '12 مقالي في 15 مكان')}<${Essays} />
          ${p('<b>Sheet</b> = the doctors\' revision sheets of 2023/24 and 2024/25. Eight of the twelve were there. The last four were not: they come from the slides.', '<b>الشيت</b> يعني شيتات المراجعة بتاعة الدكاترة 23/24 و 24/25. تمانية من الـ 12 كانوا فيها، وآخر أربعة لأ: دول من السلايدز.')}
          ${hand('This counts the past. It promises nothing.', 'ده عدّ للي فات، مش وعد باللي جاي')}`),

        // ───────── PART ONE: ANDROID. Lecture 6
        mark('android', page(html`<div className="hf-open hf-in"><div className="hf-chap"><span className="n">1</span><span className="t">${t('Part one', 'الجزء الأول')}<br/>${t('Android with Java', 'الـ Android بالـ Java')}</span></div></div>
          <${Talk} who="proc">${X('Services: 38.5 marks of 180. I play music while you read this.', 'الـ services: 38.5 درجة من 180. أنا بشغّل موسيقى وإنت بتقرا.')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('And I ask you to draw your life in one minute.', 'وأنا بطلب منك ترسم حياتك في دقيقة.')}</${Talk}>
          ${p('The order of the lectures here: <b>6, 1, 3, 8, 7, 2, 5, 4</b>. For each one: what to know, the essays with the full answer, then every short question the finals asked about it.', 'ترتيب المحاضرات هنا: <span class="ltr">6, 1, 3, 8, 7, 2, 5, 4</span> وفي كل واحدة: اللي لازم تعرفه، وبعده المقالي بإجابته الكاملة، وبعده كل سؤال قصير الفاينلات سألته منها.')}
          ${p('If you were taught Flutter, close this part now.', 'لو منهجك كان Flutter، اقفل الجزء ده دلوقتي.')}`, t('PART ONE · ANDROID', 'الجزء الأول · منهج Android'))),

        know(6, ['Work without a screen', 'شغل من غير شاشة'], [
          ['<b>Service</b>: a component that runs in the <b>background</b> to perform <b>long-running operations</b>, such as playing music or downloading files. <b>No user interface</b>.', 'الـ <b>service</b> هي component بيشتغل في <b>الخلفية</b> ويعمل <b>شغل طويل</b>، زي تشغيل موسيقى أو تحميل ملفات. و <b>مالوش UI</b>.'],
          ['<b>Foreground</b> (started): must show a <b>notification</b>. Stays alive even when the app is terminated.', 'الـ <b>foreground</b> (started): لازم <b>notification</b>، وبيفضل عايش حتى لو التطبيق اتقفل.'],
          ['<b>Background</b> (started): does not notify the user. <b>Terminated with the app</b>.', 'الـ <b>background</b> (started): من غير notification، و <b>بيقف مع التطبيق</b>.'],
          ['<b>Bound</b>: components connect with <code>bindService( )</code>. Client-server. Destroyed when <b>all</b> of them unbind.', 'الـ <b>bound</b>: الـ components بتتوصل بيه بـ <code>bindService( )</code>. علاقة client و server، وبيقف لما <b>كلهم</b> يعملوا unbind.'],
          ['A started service stops with <code>stopSelf( )</code> (by itself) or <code>stopService( )</code> (by another component).', 'الـ started service بتقف بـ <code>stopSelf( )</code> من جواها، أو <code>stopService( )</code> من component تاني.'],
          ['<b>Thread</b>: a single sequential flow inside a program. A service is <b>not</b> a background thread: it runs on the thread that created it.', 'الـ <b>thread</b>: مسار تنفيذ واحد جوه البرنامج. والـ service <b>مش</b> background thread: بتشتغل على نفس الـ thread اللي عملها.']], true),
        page(html`${LT(6)}${h2('Fill the two lanes', 'املا العمودين')}
          <${Lanes} id="lanes" lanes=${[['Unbounded', ['startService( )', 'onCreate( )', 'onStartCommand( )', 'Service running', 'onDestroy( )']], ['Bounded', ['bindService( )', 'onCreate( )', 'onBind( )', 'Clients bound', 'onUnbind( )', 'onDestroy( )']]]}
            pool=${['onBind( )', 'onCreate( )', 'onDestroy( )', 'onPause( )', 'onStartCommand( )', 'onUnbind( )', 'bindService( )', 'startService( )', 'Clients bound', 'Service running']} />`),
        page(html`<div className="hf-mobF-ask" dir="ltr"><p className="s">Final 2025/26 · 6 marks</p><p className="q">Show by figure only the service lifecycle of bound and unbound services.</p></div>
          <${Draw} cols=${[['Unbounded service', ['Call to startService( )', '>↓', 'onCreate( )', '>↓', '*onStartCommand( )', '>↓', '*Service running', '>↓ stopped by itself or a client', 'onDestroy( )', '>↓', 'Service shut down']], ['Bounded service', ['Call to bindService( )', '>↓', 'onCreate( )', '>↓', '*onBind( )', '>↓', '*Clients are bound to service', '>↓ unbindService( )', '*onUnbind( )', '>↓', 'onDestroy( )', '>↓', 'Service shut down']]]} />
          ${p('Shaded = the <b>active lifetime</b>. "Figure only" means the two drawings are the full answer.', 'المظلل هو الـ <b>active lifetime</b>. وكلمة figure only معناها إن الرسمتين هم الإجابة كلها.')}`),
        page(html`<${Ans} id="e6a" src="Final Summer 2023/24 · 8 marks · Revision sheet" q="Describe and show by figure the difference between bound and unbound services." pts=${[
          ['<b>Bound</b>: components such as an activity bind themselves to it with <code>bindService( )</code>.', 'الـ <b>bound</b>: الـ components زي الـ activity بتربط نفسها بيه بـ <code>bindService( )</code>.'],
          ['It is a <b>server</b> and they are its <b>clients</b>: they send requests and receive results. Several can bind at a time.', 'هو <b>server</b> وهم <b>clients</b>: بيبعتوا requests وياخدوا results. وينفع أكتر من واحد في نفس الوقت.'],
          ['It runs only while at least one is bound. It is destroyed when all of them unbind.', 'بيفضل شغال طول ما فيه واحد مربوط، وبيقف لما الكل يعمل unbind.'],
          ['<b>Unbound (started)</b>: not bound to any component, works independently. Starts with <code>startService( )</code>.', 'الـ <b>unbound (started)</b>: مش مربوط بأي component وبيشتغل لوحده. بيبدأ بـ <code>startService( )</code>.'],
          ['It stops with <code>stopSelf( )</code> or <code>stopService( )</code>.', 'بيقف بـ <code>stopSelf( )</code> أو <code>stopService( )</code>.'],
          ['It is a <b>foreground</b> service (shows a notification) or a <b>background</b> one (does not).', 'يا إما <b>foreground</b> بـ notification، يا إما <b>background</b> من غيرها.'],
          ['Then draw the two columns of the page before.', 'وبعدها ارسم العمودين بتوع الصفحة اللي فاتت.']]} />`),
        page(html`<div className="hf-mobF-ask" dir="ltr"><p className="s">Final Summer 2023/24 · 8 marks · Revision sheet</p><p className="q">Compare between threads and services.</p></div>
          <${Cmp} id="c6" heads=${['', 'Thread', 'Service']} rows=${[
            [t('What it is', 'هو إيه'), t('An OS feature that divides a process into lightweight tasks', 'ميزة في نظام التشغيل بتقسم الـ process لمهام خفيفة'), t('An Android component that runs in the background', 'مكوّن Android شغال في الخلفية')],
            [t('If destroyed', 'لو وقف'), t('The OS does not guarantee to restart it', 'النظام مش ضامن يرجّعه'), t('Android makes sure to restart or resume it', 'النظام بيرجّعها')],
            [t('Lifecycle', 'الـ lifecycle'), t('Depends on the process that contains it', 'مربوط بالـ process اللي هو جواها'), t('Its own, independent of the activity', 'ليها lifecycle خاص، مستقل عن الـ activity')],
            [t('Runs on', 'بيشتغل فين'), t('Its own path of execution', 'مسار تنفيذ لوحده'), t('The same thread that created it', 'نفس الـ thread اللي عملها')],
            [t('Used for', 'الاستخدام'), t('Operations at the same time in one program', 'كذا عملية مع بعض في برنامج واحد'), t('Long work with no UI, such as music', 'شغل طويل من غير UI زي الموسيقى')]]} />
          ${p('Older slides and sheet add: when <b>memory is low</b>, a service has a priority level; a thread is not considered.', 'السلايدز القديمة والشيت بيزودوا: لما <b>الذاكرة تقل</b> الـ service ليها أولوية، والـ thread مش محسوب.')}`),
        page(html`${LT(6)}${h2('One sentence, turned around', 'جملة واحدة اتقلبت')}
          <div className="hf-mobF-ask" dir="ltr"><p className="s">Final 2025/26, True or False</p><p className="q">Started services can be converted into bound services but not vice versa.</p></div>
          ${kn([
            ['The slide says: "A <b>bound</b> service can be a started service, but <b>started</b> service cannot be a bound service."', 'السلايد بيقول:' + S('"A bound service can be a started service, but started service cannot be a bound service."')],
            ['The exam swapped the two words, so it is <b>False</b>.', 'الامتحان بدّل الكلمتين، فالجملة <b>False</b>.'],
            ['The older slides say you can also bind to a service that is already started. Then "not vice versa" is the wrong half: <b>still False</b>.', 'السلايدز القديمة بتقول إنك تقدر تعمل bind لـ service شغالة أصلًا. ساعتها الغلط في "not vice versa": <b>برضه False</b>.'],
            ['If the exam gives the slide\'s own sentence, answer <b>True</b>.', 'لو الامتحان جاب جملة السلايد نفسها، جاوب <b>True</b>.']])}
          ${hand('bound can be started. Learn that direction.', 'الـ bound ممكن يبقى started. احفظ الاتجاه ده')}`),
        page(html`${LT(6)}${mcs('m6', [
          [/is used to initiate foreground and background services/, 'Both are started services. The same question came in 2024/25.', 'الاتنين started services. ونفس السؤال جه في 24/25.'],
          [/File download is an example of/, 'Long work without a screen.', 'شغل طويل من غير شاشة.'],
          [/not a state in the service lifecycle/, 'Paused belongs to the activity.', 'الـ paused بتاعة الـ activity.']])}`),
        page(html`${LT(6)}${tfs('t6a', [
          [/^Services can be considered as background threads/, 'It runs on the same thread that created it.', 'بتشتغل على نفس الـ thread اللي عملها.'],
          [/^Threads run in a concurrent manner/, 'Multithreading: tasks executing concurrently in one program.', 'كذا مهمة شغالين مع بعض في برنامج واحد.'],
          [/^Threads and services are the same/, 'One is an OS feature, the other an Android component.', 'واحد ميزة في النظام، والتاني component في Android.']])}
          ${mcs('m6b', [[/What handles background application processing/, 'Music, downloads, database work.', 'موسيقى وتحميل وشغل database.']])}`),
        page(html`${LT(6)}${h2('Three with a twist', 'تلاتة فيهم لفّة')}${tfs('t6b', [
          [/^Concurrency and parallelism terms/, 'Concurrency switches between tasks; parallelism runs them at the very same moment ‡.', 'الأولى تبديل بين المهام، والتانية في نفس اللحظة بالظبط ‡.'],
          [/^To create a service, you override startCommand/, 'The name is onStartCommand( ), and startService( ) comes first.', 'الاسم الصح <code>onStartCommand</code>، واللي بييجي الأول <code>startService</code>.'],
          [/^There are two types of services/, 'Three: bound is missing.', 'تلاتة: ناقص الـ bound.']])}`),
        page(html`${LT(6)}${h2('How does it end?', 'بيخلص إزاي؟')}${tfs('t6c', [
          [/^Background services stay alive even/, 'Only the foreground service stays alive.', 'اللي بيفضل عايش هو الـ foreground بس.'],
          [/^To destroy any type of services/, 'Only a bound service. A started one uses stopSelf( ) or stopService( ).', 'ده للـ bound بس. الـ started بتقف بـ <code>stopSelf</code> أو <code>stopService</code>.']])}
          ${watch('A slide says in general that a service can continue after the app is closed. When the question names the type <b>background</b>, use the sentence about that type: it ends with the app.', 'فيه سلايد بيقول بشكل عام إن الـ service ممكن تكمل بعد قفل التطبيق. لو السؤال قال نوع <b>background</b> بالاسم، امشي على جملة النوع ده: بيقف مع التطبيق.')}`),

        // Lecture 1
        know(1, ['A stack of four layers', 'أربع طبقات فوق بعض'], [
          ['<b>Android</b>: a Linux-based operating system, open source and free, developed by the <b>Open Handset Alliance</b> (more than 80 companies) and Google.', 'الـ <b>Android</b>: نظام تشغيل مبني على Linux، مفتوح المصدر ومجاني، من الـ <b>Open Handset Alliance</b> (أكتر من 80 شركة) ومعاها Google.'],
          ['<b>Code path</b>: .java, then .class (javac), then <b>.dex</b> (Dex compiler), then .apk. The <b>Dalvik</b> virtual machine runs it.', '<b>رحلة الكود</b>: ملف java، وبعده class، وبعده <b>dex</b>، وبعده apk. والـ <b>Dalvik</b> virtual machine بتشغّله.'],
          ['<b>java</b> folder = code. <b>res</b> folder = drawable, layout, mipmap (launcher icons), values (strings, colors, styles).', 'فولدر <b>java</b> للكود. وفولدر <b>res</b> فيه drawable و layout و mipmap (أيقونة التطبيق) و values.'],
          ['Texts live in <code>res/values/strings.xml</code>.', 'النصوص مكانها <code>res/values/strings.xml</code>.'],
          ['<b>Gradle</b> = automated build system: app builds and dependencies.', 'الـ <b>Gradle</b> هو automated build system: بيبني التطبيق ويدير الـ dependencies.'],
          ['Home screen = app icons and widgets. <b>Weather = widgets</b>.', 'الشاشة الرئيسية فيها app icons و widgets. و <b>الطقس بالـ widgets</b>.']], true),
        page(html`${LT(1)}${h2('Stack them, top first', 'رتّبهم من فوق لتحت')}<${Order} id="layers" steps=${[
            ['Applications: Home, Contacts, Browser', D('Applications') + ' زي Home و Contacts'],
            ['Application Framework: reusable components and services', D('Application Framework') + ' خدمات جاهزة للمبرمج'],
            ['Libraries and Android Runtime (Dalvik)', D('Libraries + Android Runtime') + ' وفيها Dalvik'],
            ['Linux Kernel: drivers, talks to the hardware', D('Linux Kernel') + ' بتكلم الـ hardware']]} mix=${[2, 0, 3, 1]} />
          ${watch('Four layers but <b>five sections</b>: Libraries and Android Runtime share one layer.', 'أربع طبقات بس <b>خمس أقسام</b>: الـ Libraries والـ Android Runtime في طبقة واحدة.')}`),
        page(html`<${Ans} id="e1a" src="Finals 2025/26 (6 marks), Summer 2023/24 (8 marks) · Revision sheet" q="What is an Android manifest.xml file? What is its importance?" pts=${[
          ['An <b>XML file</b> every application must have, named precisely <code>AndroidManifest.xml</code>, in its <b>root directory</b>. It gives the system the <b>essential information</b> about the application.', '<b>ملف XML</b> لازم في كل تطبيق، اسمه بالظبط <code>AndroidManifest.xml</code>، في الـ <b>root directory</b>. وبيدي النظام <b>المعلومات الأساسية</b> عن التطبيق.'],
          ['Names the Java <b>package</b>: the unique identifier.', 'بيحدد اسم الـ <b>package</b>: الـ identifier اللي مبيتكررش.'],
          ['Describes the <b>components</b>: activities, services, receivers, providers.', 'بيوصف الـ <b>components</b>: الـ activities والـ services والـ receivers والـ providers.'],
          ['Names the <b>classes</b> that implement them and their capabilities.', 'بيكتب أسماء الـ <b>classes</b> بتاعتها وقدراتها.'],
          ['Declares the <b>permissions</b> the application needs.', 'بيعلن الـ <b>permissions</b> اللي التطبيق محتاجها.'],
          ['Declares the permissions <b>others</b> must have.', 'وبيعلن الـ permissions المطلوبة من <b>التطبيقات التانية</b>.'],
          ['Lists the <b>libraries</b>, such as Google Maps.', 'بيكتب الـ <b>libraries</b> زي Google Maps.'],
          ['States the <b>hardware features</b>, such as a camera.', 'بيحدد الـ <b>hardware</b> المطلوب زي الكاميرا.']]} />`),
        page(html`${LT(1)}${h2('Is it in the manifest?', 'ده جوه الـ manifest؟')}<${Builder} id="manb" items=${[
            ['Package name of the application', 'اسم الـ package', true], ['Position of the buttons on the screen', 'مكان الزراير على الشاشة', false], ['Permissions the application needs', 'الـ permissions اللي محتاجها', true], ['The text strings of the application', 'نصوص التطبيق', false],
            ['Every activity and service', 'كل activity وكل service', true], ['Required hardware features', 'الـ hardware المطلوب', true], ['The source code', 'الـ source code', false], ['Libraries to be linked with', 'الـ libraries', true]]} />
          ${hand('Not declared there? The activity will not appear.', 'مش متسجلة هناك؟ الـ activity مش هتظهر')}`),
        page(html`<${Ans} id="e1b" src="Final 2024/25 · 8 marks · Revision sheet" q="Define mobile application development then state and describe the basic components of an Android mobile application." pts=${[
          ['<b>Definition</b>: the set of processes and procedures involved in writing software for small, wireless computing devices such as smartphones or tablets.', '<b>التعريف</b>: مجموعة العمليات والإجراءات لكتابة software لأجهزة صغيرة لاسلكية زي الموبايل والتابلت.'],
          ['<b>Activity</b>: a single screen that is visible to the user, such as a login screen.', 'الـ <b>activity</b>: شاشة واحدة المستخدم شايفها، زي شاشة الـ login.'],
          ['<b>Service</b>: a long-running background part of the app with no user interface. Not a separate process or thread.', 'الـ <b>service</b>: جزء شغال في الخلفية مدة طويلة من غير UI. ومش process ولا thread منفصل.'],
          ['<b>Broadcast receiver</b>: listens for particular Android system events, such as a low battery, and responds accordingly.', 'الـ <b>broadcast receiver</b>: بيسمع أحداث النظام زي البطارية الضعيفة ويرد عليها.'],
          ['<b>Content provider</b>: manages the app data (usually in a database) and the access to it, so other apps can share it.', 'الـ <b>content provider</b>: بيدير بيانات التطبيق (غالبًا في database) والوصول ليها، فتطبيقات تانية تقدر تشاركها.'],
          ['All of them are <b>declared in the manifest</b>.', 'وكلهم <b>متسجلين في الـ manifest</b>.']]} />`),
        page(html`${LT(1)}${mcs('m1a', [
          [/^Android is not actually owned by Google/, 'More than 80 companies together with Google.', 'أكتر من 80 شركة ومعاهم Google.'],
          [/^The res folder contains the following/, 'Everything that is not code.', 'كل حاجة مش كود.'],
          [/displaying weather forecasts/, 'An icon only opens the app. From the sheet, no slide says it.', 'الـ icon بيفتح التطبيق بس. الإجابة من الشيت، مفيش سلايد بيقولها.']])}`),
        page(html`${LT(1)}${mcs('m1b', [
          [/which layer directly interacts with hardware/, 'It holds the hardware drivers.', 'فيه الـ drivers بتاعة الـ hardware.'],
          [/^What is the top layer in the architecture/, 'The real top is Applications, but it is not offered.', 'الأعلى بجد هو Applications، بس مش موجود هنا.'],
          [/^What does the Manifest\.xml contain/, 'Strings are in strings.xml, code in the java folder.', 'النصوص في strings.xml، والكود في فولدر java.']])}`),
        page(html`${LT(1)}${tfs('t1', [
          [/^Android is an open source, Linux-based/, 'And free of charge.', 'ومجاني كمان.'],
          [/^In Android, Java class is converted into dex/, 'Dalvik byte code, for the Dalvik virtual machine.', 'ملف الـ dex بتشغّله الـ Dalvik virtual machine.']])}
          ${mcs('m1c', [[/^What is the file for application configuration/, 'It describes the application to the system.', 'هو اللي بيعرّف النظام بالتطبيق.']])}`),

        // Lecture 3
        know(3, ['Boxes inside boxes', 'صناديق جوه صناديق'], [
          ['<b>View</b>: occupies a rectangular area, responsible for <b>drawing and event handling</b>. Parent of all <b>widgets</b>.', 'الـ <b>View</b>: بياخد مساحة مستطيلة، ومسؤول عن <b>الرسم والـ events</b>. أب كل الـ <b>widgets</b>.'],
          ['<b>ViewGroup</b>: an invisible container that holds other views. Parent of all <b>layouts</b>.', 'الـ <b>ViewGroup</b> هو container مش ظاهر بيشيل views تانية. أب كل الـ <b>layouts</b>.'],
          ['<b>Linear</b>: one horizontal or vertical row. <b>Relative</b>: relative to each other or the parent. <b>Table</b>: rows and columns.', 'الـ <b>Linear</b> صف واحد أفقي أو رأسي. والـ <b>Relative</b> بالنسبة لبعض أو للـ parent. والـ <b>Table</b> صفوف وأعمدة.'],
          ['<b>wrap_content</b>: natural size. <b>match_parent</b> = fill_parent: as big as the parent.', 'الـ <b>wrap_content</b>: على قد المحتوى. والـ <b>match_parent</b> هي نفسها fill_parent: على قد الـ parent.'],
          ['Orientation: horizontal (default) or vertical, <b>never diagonal</b>.', 'الـ orientation: أفقي (default) أو رأسي، و <b>مفيش diagonal</b>.'],
          ['<b>Margin</b> = space outside. <b>Padding</b> = space inside. <b>Weight</b> (default 0) shares the extra space.', 'الـ <b>margin</b> مساحة بره، والـ <b>padding</b> جوه. والـ <b>weight</b> (الـ default صفر) بيوزّع المساحة الزيادة.']], true),
        page(html`<${Ans} id="e3a" src="Final 2024/25 · 8 marks · Revision sheet" q="What is MVC? Describe its components." pts=${[
          ['<b>MVC (Model-View-Controller)</b>: a software design pattern whose main goal is to <b>separate</b> the user interface, the business logic and the input logic.', 'الـ <b>MVC (Model-View-Controller)</b> هو software design pattern هدفه <b>يفصل</b> الـ user interface عن الـ business logic عن الـ input logic.'],
          ['<b>Model</b>: stores the application data; <b>no knowledge about the interface</b>. Domain logic, database and network.', 'الـ <b>Model</b>: بيخزن البيانات و <b>ميعرفش حاجة عن الواجهة</b>. فيه الـ domain logic والـ database والـ network.'],
          ['<b>View</b>: the UI layer. What is visible on the screen; shows the data stored in the Model.', 'الـ <b>View</b>: طبقة الـ UI. اللي ظاهر على الشاشة، وبيعرض بيانات الـ Model.'],
          ['<b>Controller</b>: the relationship between View and Model. Core application logic; it is informed of the user\'s behavior and updates the Model as needed.', 'الـ <b>Controller</b>: العلاقة بين الـ View والـ Model. فيه الـ core logic، وبيعرف المستخدم عمل إيه ويحدّث الـ Model.'],
          ['<b>Draw the triangle</b>: View to Model "Get Data", Controller to Model "Update Data", Controller to View "Update Presentation".', '<b>ارسم المثلث</b>:' + S('View → Model: Get Data') + S('Controller → Model: Update Data') + S('Controller → View: Update Presentation')]]} />`),
        fig('mo-3-mvc', 'One tap travels through M, V and C', 'ضغطة واحدة بتلف على M و V و C'),
        page(html`${LT(3)}${h2('M, V or C?', 'ده M ولا V ولا C؟')}
          <${Sort} id="s3" bins=${[['M', 'Model'], ['V', 'View'], ['C', 'Controller']]} items=${[
            [t('Stores the application data', 'بيخزن بيانات التطبيق'), 0], [t('The components visible on the screen', 'اللي باين على الشاشة'), 1], [t('Is told that the user touched the screen', 'بيوصله إن المستخدم لمس الشاشة'), 2],
            [t('Talks to the database and the network', 'بيكلم الـ database والـ network'), 0], [t('Updates the Model as needed', 'بيحدّث الـ Model وقت الحاجة'), 2], [t('Knows nothing about the interface', 'ميعرفش حاجة عن الواجهة'), 0]]} />
          ${hand('No arrow leaves the Model.', 'مفيش سهم خارج من الـ Model')}`),
        page(html`<${Ans} id="e3b" src="Final 2025/26 · 6 marks · Revision sheet" q="What is a layout manager in Android? What is the problem that layout managers solved? State and describe two types of layout managers." pts=${[
          ['<b>Definition</b>: a class that programmers use to <b>bind different views</b> of the user interface together and to <b>control their locations</b> on the screen.', '<b>التعريف</b>: class المبرمج بيستخدمه عشان <b>يربط الـ views</b> مع بعض و <b>يتحكم في مكانها</b> على الشاشة.'],
          ['<b>Problem</b>: phones have screens of <b>different dimensions</b>. It is hard to design one screen that keeps the same views in the same places on all of them.', '<b>المشكلة</b>: الموبايلات شاشاتها <b>بمقاسات مختلفة</b>. صعب تصمم شاشة واحدة تفضل عناصرها في نفس المكان على الكل.'],
          ['<b>Linear layout</b>: organizes its children into a single horizontal or vertical row, and creates a scrollbar when required.', 'الـ <b>Linear layout</b>: بيرتب العناصر في صف واحد أفقي أو رأسي، وبيعمل scrollbar لو احتاج.'],
          ['<b>Relative layout</b>: places child objects relative to each other (to the left of) or to the parent (right side, centered).', 'الـ <b>Relative layout</b>: بيحط العنصر بالنسبة لعنصر تاني (على شماله) أو للـ parent (يمين أو في النص).'],
          ['Spare one, <b>Table layout</b>: rows and columns. Good for many labels and entries.', 'واحد احتياطي، <b>Table layout</b>: صفوف وأعمدة. كويس مع labels وخانات كتير.']]} />`),
        page(html`${LT(3)}${mcs('m3', [
          [/^All layout classes are subclasses of/, 'android.view.ViewGroup, the parent of layouts.', 'ده أب الـ layouts.'],
          [/is the parent class of all widgets/, 'View for widgets, ViewGroup for layouts.', 'الـ View للـ widgets، والـ ViewGroup للـ layouts.'],
          [/^The following is not a type of Layout/, 'XML is the language of the file. It came in 2024/25 and in Summer.', 'الـ XML لغة الملف. والسؤال جه في 24/25 وفي الصيف.']])}
          ${hand('widgets: View. layouts: ViewGroup.', 'الـ widgets أبوها View، والـ layouts أبوها ViewGroup')}`),
        page(html`${LT(3)}${tfs('t3', [
          [/^android:gravity is same as/, 'gravity moves the content inside; layout_gravity moves the widget in its parent. Asked twice.', 'الـ gravity للمحتوى جوه، والـ layout_gravity للـ widget نفسه. جه مرتين.'],
          [/^wrap_content indicates/, 'Just as big as the content needs.', 'على قد المحتوى بالظبط.'],
          [/^The MVC is a software design pattern/, 'The definition of the slide.', 'ده تعريف السلايد.'],
          [/^A linear layout is a ViewGroup/, 'That is the relative layout.', 'ده الـ relative.']])}`),

        // Lecture 8
        know(8, ['Data behind a counter', 'بيانات ورا شباك'], [
          ['<b>Content provider</b>: manages access to a <b>structured set of data</b>, encapsulates it, and provides mechanisms for <b>data security</b>.', 'الـ <b>content provider</b>: بيدير الوصول لـ <b>بيانات منظمة</b>، وبيغلّفها، وفيه آليات <b>لأمان البيانات</b>.'],
          ['It shares data with other applications. Built-in ones: <b>Contacts, Media Storage, Calendar</b>.', 'بيشارك البيانات مع تطبيقات تانية. الجاهز منه: <b>Contacts و Media Storage و Calendar</b>.'],
          ['<b>Provider = server side. Resolver = client side.</b>', 'الـ <b>provider</b> هو الـ server side، والـ <b>resolver</b> هو الـ client side.'],
          ['The <b>resolver</b> stores the mapping from <b>authorities</b> to providers.', 'الـ <b>resolver</b> عنده الـ mapping من الـ <b>authorities</b> للـ providers.'],
          ['<b>CursorLoader</b>: runs the query asynchronously in the background, so the UI stays available.', 'الـ <b>CursorLoader</b>: بيشغّل الـ query في الخلفية، فالـ UI يفضل شغال.'],
          ['The answer of a query is a <b>Cursor</b> (or an exception). Built-in database: <b>SQLite</b>.', 'نتيجة الـ query بترجع <b>Cursor</b> أو exception. والـ database الجاهزة: <b>SQLite</b>.']], true),
        page(html`${LT(8)}${h2('From the screen to the disk', 'من الشاشة للتخزين')}<${Order} id="prov" steps=${[
            ['Activity / Fragment', D('Activity / Fragment')], ['CursorLoader', D('CursorLoader')], ['ContentResolver', D('ContentResolver')], ['ContentProvider', D('ContentProvider')], ['Data storage', D('Data storage')]]} mix=${[3, 1, 4, 0, 2]} />
          ${hand('UI, Loader, Resolver, Provider, Storage', 'الشاشة، الـ Loader، الـ Resolver، الـ Provider، التخزين')}`),
        page(html`<div className="hf-mobF-ask" dir="ltr"><p className="s">Final 2025/26 · 6 marks</p><p className="q">Describe and draw a figure of interaction between content provider, other classes and storage.</p></div>
          <${Draw} cols=${[[null, ['Activity / Fragment', '>↓ ↑', 'CursorLoader', '>↓ ↑', 'ContentResolver', '>↓ ↑', '*ContentProvider', '>↓ ↑', 'Data storage']]]} />
          ${p('Arrows go <b>both ways</b>: the request goes down, the Cursor comes back up.', 'الأسهم <b>في الاتجاهين</b>: الطلب نازل، والـ Cursor طالع.')}
          ${p('Half of the question is "describe": the five sentences are on the next page.', 'نص السؤال "describe": الخمس جمل في الصفحة الجاية.')}`),
        page(html`<${Ans} id="e8a" src="Final 2025/26 · 6 marks · our prompt for the second half" q="Describe the figure: five sentences." pts=${[
          ['The <b>activity or fragment</b> needs data, so it uses a <b>CursorLoader</b>, which runs the query asynchronously in the background.', 'الـ <b>activity أو الـ fragment</b> محتاج بيانات، فبيستخدم <b>CursorLoader</b> بيشغّل الـ query في الخلفية.'],
          ['The CursorLoader calls the <b>ContentResolver</b>: <code>getContentResolver( ).query(...)</code>.', 'الـ CursorLoader بينادي الـ <b>ContentResolver</b>:' + S('<code>getContentResolver( ).query(...)</code>')],
          ['The resolver reads the <b>authority</b> from the content URI and directs the request to the provider registered with it.', 'الـ resolver بيقرا الـ <b>authority</b> من الـ content URI، ويوجّه الطلب للـ provider المتسجل بيها.'],
          ['The <b>ContentProvider</b> performs the query on the <b>data storage</b> (SQLite database or files).', 'الـ <b>ContentProvider</b> بينفذ الـ query على الـ <b>data storage</b> (SQLite أو ملفات).'],
          ['A <b>Cursor</b> with the results goes back along the same path, or an exception is thrown.', 'بيرجع <b>Cursor</b> بالنتايج من نفس الطريق، أو exception.']]} />`),
        page(html`<${Ans} id="e8b" src="Final 2024/25 · 8 marks" q="Describe core components of content providers." pts=${[
          ['<b>ContentProvider</b>: the <b>server-side</b> component that handles data requests. The base class you extend to create your own.', 'الـ <b>ContentProvider</b>: الـ <b>server side</b> اللي بيرد على طلبات البيانات. والـ base class اللي بتعمل منه extends.'],
          ['It defines <code>query( )</code>, <code>insert( )</code>, <code>update( )</code>, <code>delete( )</code> and can enforce permissions.', 'بيعرّف أربع methods ويقدر يفرض permissions:' + S('query( ), insert( ), update( ), delete( )')],
          ['<b>ContentResolver</b>: the <b>client-side</b> API to access data. A single, global instance in the application.', 'الـ <b>ContentResolver</b>: الـ API بتاع الـ <b>client side</b>. نسخة واحدة global في التطبيق.'],
          ['It reads the authority of the URI and directs the request to the right provider.', 'بيقرا الـ authority من الـ URI ويوجّه الطلب للـ provider الصح.'],
          ['<b>Content URI</b>: identifies data in a provider. <code>content://&lt;authority&gt;/&lt;path&gt;/&lt;id&gt;</code>', 'الـ <b>content URI</b>: بيحدد البيانات جوه الـ provider.' + S('<code>content://&lt;authority&gt;/&lt;path&gt;/&lt;id&gt;</code>')],
          ['<b>authority</b> = unique name of the provider, <b>path</b> = the table or dataset, <b>id</b> = a specific row (optional).', 'الـ <b>authority</b> اسم الـ provider، والـ <b>path</b> الجدول، والـ <b>id</b> صف معين (اختياري).']]} />`),
        page(html`${LT(8)}${h2('Take the address apart', 'فكّك العنوان')}
          <div className="hf-mobF-code" dir="ltr"><div>content://com.example.app.provider</div><div>         /users/1</div></div>
          <${Blanks} id="uri" parts=${A ? ['الجزء <code>com.example.app.provider</code> اسمه ', { a: 0, o: ['authority', 'path', 'id'] }, '، والجزء <code>users</code> اسمه ', { a: 1, o: ['authority', 'path', 'id'] }, ' وده ', { a: 2, o: ['a column', 'a permission', 'a table'] }, '، والرقم <code>1</code> اسمه ', { a: 0, o: ['id', 'path', 'cursor'] }, '. من غير الرقم، العنوان معناه ', { a: 1, o: ['no table', 'whole table', 'first row'] }]
            : ['The part <code>com.example.app.provider</code> is the ', { a: 0, o: ['authority', 'path', 'id'] }, ', the part <code>users</code> is the ', { a: 1, o: ['authority', 'path', 'id'] }, ', which is ', { a: 2, o: ['a column', 'a permission', 'a table'] }, ', and <code>1</code> is the ', { a: 0, o: ['id', 'path', 'cursor'] }, '. Without the number, the address means the ', { a: 1, o: ['no table', 'whole table', 'first row'] }, '.']} />
          ${mcs('m8b', [[/is a component of content providers that identifies data/, 'content://authority/path/id', 'هو عنوان البيانات.']])}`),
        page(html`${LT(8)}${h2('Provider and resolver', 'الـ provider والـ resolver')}<${Cmp} id="c8" heads=${['', 'Content provider', 'Content resolver']} rows=${[
            [t('Role', 'الدور'), t('Server component: handles data requests, manages and shares structured data', 'الـ server: بيرد على الطلبات وبيدير البيانات ويشاركها'), t('Client interface to access data from providers, using a content URI', 'الـ client: بيوصل للبيانات بـ content URI')],
            [t('Built as', 'التنفيذ'), t('Subclass of ContentProvider that defines query, insert, update, delete', 'بيورث من ContentProvider وبيعرّف الأربع methods'), t('Utilizes the same four methods', 'بيستخدم نفس الأربع methods')],
            [t('Security', 'الأمان'), t('Can enforce permissions', 'بيفرض permissions'), t('Requires the appropriate permissions', 'محتاج الـ permissions المناسبة')]]} />
          ${p('No final asked this table so far; the slides have it.', 'الجدول ده مجاش في فاينل لحد دلوقتي، بس موجود في السلايدز.')}`),
        page(html`${LT(8)}${mcs('m8', [
          [/stores mapping from authorities/, 'It reads the authority, then finds the provider.', 'بيقرا الـ authority وبعدها يلاقي الـ provider.'],
          [/^Content provider is considered as the/, 'The client side is the resolver.', 'الـ client side هو الـ resolver.'],
          [/^The following manages data sending/, 'A safe, standard way to read and change data.', 'طريقة آمنة وموحدة للقراية والتعديل.']])}`),
        page(html`${LT(8)}${tfs('t8', [
          [/^Contacts and calendars are examples/, 'They are built-in content providers.', 'دول built-in content providers.'],
          [/^The Content Resolver is the instance/, 'Access to content providers, not activities. Asked twice.', 'بيوصل للـ content providers مش الـ activities. جه مرتين.'],
          [/^Cursor Loader is a class/, 'An asynchronous query, asked from the UI.', 'بيشغّل query في الخلفية لحساب الـ UI.'],
          [/^A content provider presents data/, 'As one or more tables.', 'في شكل جدول أو أكتر.']])}`),

        // Lecture 7
        know(7, ['The listener of the whole phone', 'ودن الموبايل كله'], [
          ['<b>Broadcast receiver</b>: a component that responds to messages (<b>intents</b>) broadcasted by the <b>system or other applications</b>.', 'الـ <b>broadcast receiver</b> هو component بيرد على رسايل (<b>intents</b>) بيبعتها <b>النظام أو تطبيقات تانية</b>.'],
          ['Extend <code>BroadcastReceiver</code> and implement <code>onReceive(Context, Intent)</code>. The system calls it, not you.', 'اعمل extends من <code>BroadcastReceiver</code> واكتب <code>onReceive(Context, Intent)</code>. النظام هو اللي بيناديها، مش إنت.'],
          ['<b>No user interface</b>. Less than <b>10 seconds</b> of work.', 'مالوش <b>UI</b>، وشغله أقل من <b>10 ثواني</b>.'],
          ['<b>Static</b>: in <code>AndroidManifest.xml</code>. Works even when the app is <b>closed</b>. Example: device boot.', 'الـ <b>static</b>: في <code>AndroidManifest.xml</code>، وشغال حتى والتطبيق <b>مقفول</b>. مثال: الـ boot.'],
          ['<b>Dynamic</b>: <code>registerReceiver( )</code> in Java code. Only while the app is <b>running</b>. Example: a network change.', 'الـ <b>dynamic</b>: بـ <code>registerReceiver( )</code> في كود الـ Java، والتطبيق <b>شغال</b> بس. مثال: تغيير الشبكة.'],
          ['Minimized is not closed: a dynamic receiver still works in a minimized app.', 'الـ minimized مش مقفول: الـ dynamic لسه شغال والتطبيق minimized.']], true),
        page(html`<div className="hf-mobF-ask" dir="ltr"><p className="s">Final 2024/25 · 8 marks · rows 1 to 4 of 8</p><p className="q">Compare between services and broadcast receivers.</p></div>
          <${Cmp} id="c7a" heads=${['', 'Broadcast receiver', 'Service']} rows=${[
            [t('Purpose', 'الهدف'), t('Responds to system-wide or app-specific events: <b>event driven</b>', 'بيرد على أحداث: <b>event driven</b>'), t('Performs long-running background operations: <b>task driven</b>', 'شغل طويل في الخلفية: <b>task driven</b>')],
            [t('Execution time', 'مدة التنفيذ'), t('Short lived, less than 10 seconds', 'قصير، أقل من 10 ثواني'), t('Indefinitely, until it is stopped', 'مفتوح لحد ما نوقفه')],
            [t('Trigger', 'بيبدأ بإيه'), t('Broadcasts', 'بـ broadcast'), t('Explicitly invoked', 'لما حد يشغّله بنفسه')],
            [t('User interface', 'الـ UI'), t('No direct UI, but can start activities', 'مالوش، بس يقدر يفتح activity'), t('No UI, in the background', 'مالوش، شغال في الخلفية')]]} />`),
        page(html`${tag('Services and receivers, rows 5 to 8', 'الـ services والـ receivers، من 5 لـ 8')}
          <${Cmp} id="c7b" heads=${['', 'Broadcast receiver', 'Service']} rows=${[
            [t('Registration', 'التسجيل'), t('Manifest, or at run time', 'الـ manifest أو وقت التشغيل'), t('Manifest', 'الـ manifest')],
            [t('Resources', 'الموارد'), t('Minimum resource usage', 'أقل استهلاك'), t('May consume more', 'ممكن يستهلك أكتر')],
            [t('Aliveness', 'بيعيش قد إيه'), t('Finished once onReceive( ) completes; a static one stays registered', 'بيخلص مع نهاية onReceive، والـ static بيفضل متسجل'), t('Can continue even when the app is minimized or destroyed', 'ممكن يكمل حتى لو التطبيق minimized أو destroyed')],
            [t('Examples', 'أمثلة'), t('Connectivity change, low battery', 'تغيير الشبكة، البطارية الضعيفة'), t('Playing music, downloading files', 'موسيقى، تحميل ملفات')]]} />
          ${watch('In the paper it says "services". The year after it said "<b>listeners</b>". They are two different tables: read the word twice.', 'في الورقة دي مكتوب services. والسنة اللي بعدها مكتوب <b>listeners</b>. دول جدولين مختلفين: اقرا الكلمة مرتين.')}`),
        page(html`<div className="hf-mobF-ask" dir="ltr"><p className="s">Final 2025/26 · 6 marks</p><p className="q">Compare between broadcast receivers and listeners.</p></div>
          <${Cmp} id="c7c" heads=${['', 'Broadcast receiver', 'Event listener']} rows=${[
            [t('What it is', 'هو إيه'), t('A core component: a class that extends BroadcastReceiver', 'مكوّن أساسي بيورث من BroadcastReceiver'), t('An interface attached to a view: View.OnClickListener', 'هو interface متركب على view')],
            [t('Waits for', 'مستني إيه'), t('System or app broadcasts: low battery', 'رسالة من النظام أو تطبيق: بطارية ضعيفة'), t('An action of the user on one widget: a click', 'المستخدم يعمل حاجة على widget: ضغطة')],
            [t('Method', 'الـ method'), 'onReceive( Context, Intent)', 'onClick(View v)'],
            [t('Registration', 'التسجيل'), t('Manifest, or registerReceiver( )', 'الـ manifest أو registerReceiver'), t('setOnClickListener( ) in code, not in the manifest', 'بـ setOnClick<wbr/>Listener في الكود، مش الـ manifest')]]} />`),
        page(html`${tag('Receivers and listeners, the rest', 'الـ receivers والـ listeners، الباقي')}
          <${Cmp} id="c7d" heads=${['', 'Broadcast receiver', 'Event listener']} rows=${[
            [t('Scope', 'النطاق'), t('Messages from the system and other applications', 'رسايل من النظام وتطبيقات تانية'), t('Only inside the activity that shows the view ‡', 'جوه الـ activity اللي فيها الـ view بس ‡')],
            [t('App closed', 'التطبيق مقفول'), t('The static type still works', 'الـ static لسه شغال'), t('Does not work ‡', 'مش شغال ‡')],
            [t('User interface', 'الـ UI'), t('None', 'مالوش'), t('Belongs to a view on the screen', 'جزء من view على الشاشة')]]} />
          ${p('<b>Common point</b>: both wait for an event and then run a <b>callback method</b>. No slide has this table ready; it is built from the slides of receivers (L7) and of listeners (L4).', '<b>المشترك</b>: الاتنين مستنيين event وبعدها <b>callback method</b> بتشتغل. الجدول ده مش جاهز في أي سلايد، مجمّع من سلايدز الـ receivers (محاضرة 7) والـ listeners (محاضرة 4).')}`),
        fig('mo-4-hear', 'Who hears it: the listener or the receiver?', 'مين هيسمع: الـ listener ولا الـ receiver؟'),
        page(html`${LT(7)}${h2('The two examples of the answer', 'المثالين بتوع الإجابة')}<${CodeB} id="k7" lines=${['// a listener', 'btn.«setOnClickListener|registerReceiver|sendBroadcast»(', '  new View.OnClickListener() {', '    @Override', '    public void «onClick|onReceive|onCreate»(View v) {', '      // respond to the click', '    }', '});', '', '// a receiver', 'IntentFilter f = new «IntentFilter|Intent|Bundle»(', '    Intent.ACTION_BATTERY_LOW);', '«registerReceiver|startService|startActivity»(', '    new MyReceiver(), f);']} />`),
        fig('mo-7-states', 'Static or dynamic: who still hears?', 'الـ static ولا الـ dynamic: مين لسه سامع؟'),
        page(html`${LT(7)}${h2('Static and dynamic', 'الـ static والـ dynamic')}<${Cmp} id="c7e" heads=${['', 'Static', 'Dynamic']} rows=${[
            [t('Registration', 'التسجيل'), 'AndroidManifest .xml', t('At runtime: registerReceiver( )', 'وقت التشغيل: registerReceiver')],
            [t('App running?', 'لازم شغال؟'), t('No: works even if it is not running', 'لأ، شغال حتى لو التطبيق مقفول'), t('Yes, only when it is running', 'آه، والتطبيق شغال بس')],
            [t('Lifecycle', 'الـ lifecycle'), t('Independent of app components', 'مستقل عن الـ components'), t('Tied to the component that registered it', 'مربوط باللي سجّله')],
            [t('Performance', 'الأداء'), t('May consume more resources', 'ممكن يستهلك أكتر'), t('More efficient', 'أوفر')],
            [t('Examples', 'أمثلة'), t('Device boot, battery changes', 'الـ boot وتغيّر البطارية'), t('Network changes, button clicks', 'تغيير الشبكة وضغط الزراير')]]} />`),
        page(html`${LT(7)}${mcs('m7', [
          [/ideal for receiving broadcasts while an app is active/, 'Ideal while active = dynamic.', 'طالما active يبقى dynamic.'],
          [/^What responds to the broadcasting messages/, 'It responds to the intents.', 'هو اللي بيرد على الـ intents.']])}
          ${watch('A click is an event of a <b>listener</b>. A battery is an event of a <b>receiver</b>.', 'الضغطة شغل الـ <b>listener</b>. والبطارية شغل الـ <b>receiver</b>.')}`),
        page(html`${LT(7)}${tfs('t7', [
          [/^Dynamic broadcast receivers are registered using Java/, 'registerReceiver( ) with an IntentFilter.', 'بـ <code>registerReceiver</code> ومعاها IntentFilter.'],
          [/^Method onReceive\( \) is called/, 'The system calls it when a matching broadcast arrives.', 'النظام بيناديها لما الـ broadcast يوصل.'],
          [/^Lifecycle of a static broadcast receiver/, 'The dynamic one is tied to its component.', 'الـ dynamic هو اللي مربوط.'],
          [/^Broadcast receivers and services do not need/, 'Both work without a screen.', 'الاتنين شغالين من غير شاشة.']])}`),
        page(html`${LT(7)}${tfs('t7b', [[/^Static broadcast receivers cannot work/, 'They do work: they are declared in the manifest.', 'بيشتغل عادي، لأنه متسجل في الـ manifest.']])}
          <${Fireside} sub=${t('Lecture 7 meets Lecture 6', 'محاضرة 7 قدام محاضرة 6')} />
          <${Chat} names=${['Receiver', 'Service']} lines=${(A ? [
            [0, 'أنا بصحى لما الخبر ييجي، وبخلص في أقل من 10 ثواني.'], [1, 'وأنا بشتغل لحد ما حد يوقفني.'],
            [0, 'طب لو الخبر محتاج تحميل ملف كبير؟'], [1, 'ابدأني أنا وارجع نام. ده شغلي.']]
            : [[0, 'I wake up when the news comes. In less than 10 seconds I am done.'], [1, 'I work until somebody stops me.'],
            [0, 'And if the news needs a big download?'], [1, 'Start me, and return quickly. That is my job.']])} />`),

        // Lecture 2
        know(2, ['Seven methods, six states', 'سبع methods وست حالات'], [
          ['<b>onCreate(Bundle)</b>: first created, UI set up here. Always the <b>first</b>, and the only one with a parameter.', 'الـ <b>onCreate(Bundle)‎</b>: أول ما تتعمل، وبنجهز فيها الـ UI. دايمًا <b>الأولى</b>، والوحيدة اللي بتاخد parameter.'],
          ['<b>onStart</b>: just before it becomes visible. <b>onResume</b>: ready for interaction.', 'الـ <b>onStart</b>: قبل ما تظهر على طول. والـ <b>onResume</b>: جاهزة للتعامل.'],
          ['<b>onPause</b>: about to lose focus, <b>stays visible</b>. <b>onStop</b>: no longer visible.', 'الـ <b>onPause</b>: هتفقد الـ focus و <b>لسه باينة</b>. والـ <b>onStop</b>: مابقتش باينة.'],
          ['<b>onRestart</b>: back after a stop. <b>onDestroy</b>: before it is destroyed.', 'الـ <b>onRestart</b>: راجعة بعد stop. والـ <b>onDestroy</b>: قبل ما تتقفل.'],
          ['<b>Bundle</b>: key-value pairs that keep the current state of the activity.', 'الـ <b>Bundle</b>: أزواج key و value بتحفظ حالة الـ activity.'],
          ['The mobile OS is <b>not a true multitasking</b> system: it places apps in states.', 'نظام الموبايل <b>مش multitasking حقيقي</b>: بيحط التطبيقات في حالات.']], true),
        page(html`<div className="hf-mobF-ask" dir="ltr"><p className="s">Final 2024/25 · 8 marks · Revision sheet</p><p className="q">Show by figure only the relation among methods of activity lifecycle.</p></div><${Fig} name="mo-2-relation" />`),
        page(html`<${Ans} id="e2a" src="Final 2024/25, the second half · Revision sheet" q="Also, name and describe the killable state used to commit data changes." pts=${[
          ['<b>Name</b>: <code>onPause( )</code>.', '<b>الاسم</b>: هي <code>onPause( )</code>.'],
          ['<b>Killable</b>: the system may terminate the activity when memory becomes <b>critically low</b>.', 'الـ <b>killable</b>: النظام يقدر يقفل الـ activity لما الذاكرة تبقى <b>قليلة جدًا</b>.'],
          ['The killable ones: <b>onPause, onStop, onDestroy</b>.', 'التلاتة اللي النظام يقدر يقفلهم هم <b>onPause و onStop و onDestroy</b>.'],
          ['onPause is called when the system is about to start another activity.', 'بتتنادى لما النظام هيبدأ activity تانية.'],
          ['It is the <b>only one guaranteed to complete</b> before the process is killed. So pending persistent data is written there.', 'هي <b>الوحيدة المضمون إنها تكمل</b> قبل ما الـ process تتقفل. عشان كده بنكتب فيها البيانات اللي لسه متحفظتش.']]} />
          ${watch('One old sheet writes "onPause: activity is not visible". Wrong: a paused activity is still visible.', 'شيت قديم كاتب إن onPause معناها مش باينة. غلط: الـ paused لسه باينة.')}`),
        page(html`<${Ans} id="e2b" src="Final Summer 2023/24 · 8 marks · Revision sheet" q="Describe five states (methods) of an activity in Android. What is a killable state? What are the killable states of activity lifecycle on Android? Which state is the one used to save all before being killed and why?" pts=${[
          ['<b>onCreate</b>: called when the activity is first created. The user interface is initialized here.', 'الـ <b>onCreate</b>: أول ما الـ activity تتعمل، وبنجهز فيها الـ UI.'],
          ['<b>onStart</b>: just before the activity becomes visible to the user.', 'الـ <b>onStart</b>: قبل ما تظهر للمستخدم على طول.'],
          ['<b>onResume</b>: ready for interaction, starts interacting with the user.', 'الـ <b>onResume</b>: جاهزة، والمستخدم بدأ يتعامل معاها.'],
          ['<b>onPause</b>: about to lose focus. It stays visible.', 'الـ <b>onPause</b>: هتفقد الـ focus ولسه باينة.'],
          ['<b>onStop</b>: no longer visible to the user.', 'الـ <b>onStop</b>: المستخدم مابقاش شايفها.'],
          ['Then the killable part, from the page before.', 'وبعدها جزء الـ killable من الصفحة اللي فاتت.']]} />
          ${tfs('t2b', [[/^The operating system on a mobile/, 'One app in front, the others in other states.', 'تطبيق واحد قدام، والباقي في حالات تانية.']])}`),
        fig('mo-2-sim', 'Be the user: watch the callbacks', 'العب دور المستخدم وشوف مين بيتنادى'),
        page(html`${LT(2)}${h2('What did the user do?', 'المستخدم عمل إيه؟')}<${Match} id="tr2" left=${['onCreate, onStart, onResume', 'onPause, onStop', 'onRestart, onStart, onResume', 'onPause, onStop, onDestroy', 'onPause, onResume']}
            right=${L([['Pressed Home', 'داس Home'], ['A pop-up covered part of it, then closed', 'شاشة صغيرة غطت جزء منها وقفلت'], ['Launched the app', 'فتح التطبيق'], ['Pressed Back, the app closes', 'داس Back والتطبيق اتقفل'], ['Came back to it after Home', 'رجع لها بعد Home']])} answer=${[2, 0, 4, 3, 1]} />
          ${hand('back after a kill: onCreate, not onRestart', 'راجع بعد kill؟ من onCreate مش onRestart')}`),
        page(html`${LT(2)}${mcs('m2', [[/^In which state the activity is not in focus/, 'Lost focus, still visible.', 'فقدت الـ focus ولسه باينة.']])}${tfs('t2', [
          [/^Object of type Bundle/, 'It comes back as the parameter of onCreate.', 'بيرجع كـ parameter لـ onCreate.'],
          [/^When you create an activity, the method OnStart/, 'The first is onCreate( ).', 'الأولى هي <code>onCreate</code>.']])}`),

        // Lecture 5
        know(5, ['A message with an address', 'رسالة وعليها عنوان'], [
          ['<b>Intent</b>: the <b>message passed between components</b> such as activities, services, broadcast receivers and content providers.', 'الـ <b>intent</b>: <b>الرسالة اللي بتتنقل بين الـ components</b> زي الـ activities والـ services والـ receivers والـ providers.'],
          ['<b>Explicit</b>: names the class. Inside your own app.', 'الـ <b>explicit</b>: فيه اسم الـ class. جوه تطبيقك.'],
          ['<b>Implicit</b>: gives an action and data. The system compares them with the <b>intent filters</b> in the manifest files.', 'الـ <b>implicit</b>: فيه action و data. والنظام بيقارنهم بالـ <b>intent filters</b> اللي في ملفات الـ manifest.'],
          ['Several apps match: a <b>dialog</b> lets the user pick one.', 'لو أكتر من تطبيق ينفع: <b>dialog</b> يظهر والمستخدم يختار.'],
          ['Building the intent opens nothing. You must send it: <code>startActivity(i);</code>', 'عمل الـ intent لوحده مش بيفتح حاجة. لازم تبعته: <code>startActivity(i);</code>']], true),
        page(html`<${Ans} id="e5" src="Final Summer 2023/24 · 8 marks · Revision sheet" q="What is intent? What is the purpose of using intents? Describe types of intents." pts=${[
          ['<b>Intent</b>: the message that is passed between components such as activities, content providers, broadcast receivers and services.', 'الـ <b>intent</b>: الرسالة اللي بتتنقل بين الـ components: الـ activities والـ providers والـ receivers والـ services.'],
          ['<b>Purpose 1</b>, start an activity: <code>startActivity( )</code>.', '<b>أول هدف</b>، نفتح activity بـ <code>startActivity( )</code>.'],
          ['<b>Purpose 2</b>, start a service: <code>startService( )</code>.', '<b>تاني هدف</b>، نشغّل service بـ <code>startService( )</code>.'],
          ['<b>Purpose 3</b>, deliver a broadcast: <code>sendBroadcast( )</code>, such as "the battery is low".', '<b>تالت هدف</b>، نبعت broadcast بـ <code>sendBroadcast( )</code>، زي إن البطارية ضعيفة.'],
          ['<b>Explicit</b>: specifies the component by its <b>class name</b>. Usually inside your own app.', 'الـ <b>explicit</b>: بيحدد الـ component <b>باسم الـ class</b>. غالبًا جوه تطبيقك.'],
          ['<b>Implicit</b>: does not specify the component. Gives the <b>action</b> and the <b>data</b>; the system compares them with the <b>intent filters</b>.', 'الـ <b>implicit</b>: مش بيحدد الـ component. بيدي <b>action</b> و <b>data</b>، والنظام بيقارن بالـ <b>intent filters</b>.'],
          ['Write one example of each (next page).', 'اكتب مثال لكل واحد (الصفحة الجاية).']]} />`),
        page(html`${LT(5)}${h2('One of each, from memory', 'واحد من كل نوع، من دماغك')}<${CodeB} id="k5" lines=${['// explicit', 'Intent i = new Intent(«this|Uri|View»,', '    «SecondActivity.class|ACTION_VIEW|"Second"»);', '«startActivity|setData|onCreate»(i);', '', '// implicit', 'Intent intent =', '  new Intent(«Intent.ACTION_VIEW|this|Main.class»);', 'intent.«setData|setClass|onClick»(Uri.parse(', '  "http://www.storename.com"));', 'startActivity(intent);']} />
          ${hand('A class name in the line? Explicit.', 'لو شايف اسم class في السطر، يبقى explicit')}`),
        fig('mo-5-which', 'Explicit or implicit?', 'ده explicit ولا implicit؟'),
        page(html`${LT(5)}${mcs('m5', [[/^What is used to allow components to communicate/, 'Asked in 2025/26, and in both revision sheets.', 'جه في 25/26، وفي الشيتين.']])}
          <${Sort} id="s5" bins=${[['E', 'explicit'], ['I', 'implicit']]} items=${[
            [t('Open Activity2 of my own app', 'افتح Activity2 بتاعة تطبيقي'), 0], [t('Show a web page in any browser', 'اعرض صفحة ويب في أي browser'), 1], [t('A dialog asks which app to use', 'ظهر dialog بيسأل أنهي تطبيق'), 1], [t('Start my download service by its class', 'شغّل الـ service بتاعتي باسم الـ class'), 0], [t('Compared with the intent filters', 'بيتقارن بالـ intent filters'), 1]]} />`),

        // Lecture 4
        know(4, ['Pieces of a screen', 'حتت من الشاشة'], [
          ['<b>TextView</b> = label, not editable. <b>EditText</b> = text box, editable. <b>ImageView</b> displays an image resource.', 'الـ <b>TextView</b> هو الـ label ومش بيتعدل. والـ <b>EditText</b> خانة كتابة. والـ <b>ImageView</b> بيعرض image resource.'],
          ['<b>Fragment</b> (mini activity): a <b>reusable portion</b> of the UI with its own <b>layout, lifecycle and input events</b>.', 'الـ <b>fragment</b> (mini activity): <b>جزء من الـ UI بيتعاد استخدامه</b>، وليه <b>layout و lifecycle و input events</b> خاصين بيه.'],
          ['It must be <b>hosted</b> by an activity or another fragment.', 'لازم <b>يستضيفه</b> activity أو fragment تاني.'],
          ['<b>Static</b>: in the XML of the activity, cannot be replaced at run time. <b>Dynamic</b>: with <code>FragmentManager</code>; add, delete, replace.', 'الـ <b>static</b>: في الـ XML بتاع الـ activity، ومينفعش يتبدّل وقت التشغيل. والـ <b>dynamic</b>: بـ <code>FragmentManager</code>، إضافة ومسح وتبديل.'],
          ['<b>Toast</b> = a class, a message for a short time: <code>makeText(context, text, duration)</code> then <code>.show( )</code>.', 'الـ <b>Toast</b> هو class بيعرض رسالة لمدة قصيرة: <code>makeText(context, text, duration)</code> وبعدها <code>.show( )</code>.'],
          ['A <b>listener</b> is attached with <code>setOnClickListener( )</code>; its <code>onClick(View v)</code> runs on the click.', 'الـ <b>listener</b> بيتركب بـ <code>setOnClickListener( )</code>، والـ <code>onClick(View v)</code> بتشتغل مع الضغطة.']], true),
        page(html`<${Ans} id="e4" src="Revision sheet 2024/25 · no final asked it so far" q="What is a fragment in Android? Describe the way it works." pts=${[
          ['A <b>fragment</b>, also known as mini activity, represents a <b>reusable portion</b> of the app\'s UI. It has its own layout, its own lifecycle and its own input events.', 'الـ <b>fragment</b> أو mini activity: <b>جزء من واجهة التطبيق بيتعاد استخدامه</b>. ليه layout و lifecycle و input events خاصين بيه.'],
          ['It <b>can\'t live on its own</b>: an activity or another fragment must host it.', '<b>مينفعش يعيش لوحده</b>: لازم activity أو fragment تاني يستضيفه.'],
          ['It brings <b>modularity and reusability</b>: the UI is divided into discrete chunks.', 'بيدي <b>modularity و reusability</b>: الـ UI بتتقسم حتت منفصلة.'],
          ['Its lifecycle follows the host: when the activity is paused, all its fragments will also be stopped.', 'الـ lifecycle بتاعه مربوط بالمضيف: لو الـ activity بقت paused، كل الـ fragments بتقف كمان.'],
          ['Many instances of one fragment class can be used, in the same activity or in several.', 'ينفع كذا نسخة من نفس الـ class، في activity واحدة أو أكتر.']]} />`),
        page(html`${LT(4)}${mcs('m4a', [
          [/^The following Android component displays a part/, 'A part of the activity screen.', 'جزء من شاشة الـ activity.'],
          [/^When you create a \.\.\.\. fragment/, 'Written in the XML, so it is fixed.', 'مكتوب في الـ XML، فثابت.'],
          [/^It defines and manages its own layout/, 'The definition of the slide, word for word.', 'ده تعريف السلايد بالنص.']])}`),
        page(html`${LT(4)}${mcs('m4b', [
          [/^Which is the Java callback method invoked/, 'Exactly, the method is onClick( ); the listener holds it. Only the listener is offered.', 'بالدقة الـ method هي <code>onClick</code>، والـ listener هو اللي شايلها. بس مفيش غيره في الاختيارات.'],
          [/^A formatted label of text/, 'A label in Android is a TextView.', 'الـ label في Android اسمه TextView.']])}
          ${tfs('t4', [[/^When you create a static fragment/, 'The dynamic one can be replaced.', 'اللي بيتبدّل هو الـ dynamic.']])}`),

        // the wrong keys
        page(html`${h2('The sheet is good. Not perfect.', 'الشيت كويس، بس مش معصوم')}
          <${Talk} who="lens">${X('Most short questions come word for word from the doctors\' revision sheets.', 'أغلب الأسئلة القصيرة جاية بالنص من شيتات المراجعة بتاعة الدكاترة.')}</${Talk}>
          <${Talk} who="bug" flip=${true}>${X('And I live in the key of 2023/24. Four answers there are underlined wrong.', 'وأنا ساكن في إجابات شيت 23/24. فيه أربع إجابات متعلّم عليهم غلط.')}</${Talk}>
          ${p('We looked at the slides for each one. Next pages: what the sheet underlines, and what is right. If the exam has the question, the right choice is there too.', 'رجعنا للسلايدز في كل واحدة. الصفحات الجاية: الشيت معلّم على إيه، والصح إيه. ولو السؤال جه في الامتحان، الاختيار الصح موجود برضه.')}
          ${hand('Try each one before you look at the sheet.', 'حل كل واحد قبل ما تبص على الشيت')}`, t('Android · The wrong keys', 'منهج Android · المفاتيح الغلط')),
        page(html`${tag('Wrong key 1', 'مفتاح غلط 1')}${mq('w1', /^Which of the following is the first method invoked by the system/)}
          ${p('The sheet underlines <b>onClick( )</b>. Its own other question answers <b>onCreate( )</b>.', 'الشيت معلّم على <b>onClick( )‎</b>. ونفس الشيت في سؤال تاني مجاوب <b>onCreate( )‎</b>.')}`),
        page(html`${tag('Wrong key 2', 'مفتاح غلط 2')}${mq('w2', /is the statement to call the layout by an application/)}
          ${p('The final sheet underlines <b>main.xml</b>; the midterm sheet of the same year has it right.', 'شيت الفاينل معلّم على <b>main.xml</b>، وشيت الميدتيرم بتاع نفس السنة صح.')}`),
        page(html`${tag('Wrong key 3', 'مفتاح غلط 3')}${mq('w3', /^What are the essential parameters for Toast\.makeText/)}
          ${p('The sheet underlines <b>Context, Activity, Duration</b>. Then where is the message?', 'الشيت معلّم على:' + S('Context, Activity, Duration') + 'طب الرسالة نفسها فين؟')}`),
        page(html`${tag('Wrong key 4', 'مفتاح غلط 4')}${kn([
            ['"Which of the following is <b>not an activity lifecycle callback</b> method?" The sheet underlines only <b>onBackPressed( )</b>.', 'سؤال "أنهي واحدة <b>مش من الـ lifecycle callbacks</b>؟" الشيت معلّم على <b>onBackPressed( )‎</b> بس.'],
            ['<b>onClick( )</b> is printed as another choice, and it is not one of the seven either. <b>Two choices are right</b> ‡.', 'الـ <b>onClick( )‎</b> موجودة كاختيار تاني، وهي كمان مش من السبعة. يعني <b>اختيارين صح</b> ‡.']])}
          ${h2('One question, two keys', 'سؤال واحد بإجابتين')}
          <div className="hf-mobF-ask" dir="ltr"><p className="q">Screen orientation is an attribute of ....... element.</p></div>
          ${kn([
            ['Sheet <b>2023/24</b> offers Activity: choose <b>Activity</b> (android:screenOrientation ‡).', 'شيت <b>23/24</b> فيه Activity، يبقى اختار <b>Activity</b> عشان <code>android:screenOrientation</code> ‡.'],
            ['Sheet <b>2024/25</b> has no Activity: choose <b>Layout</b> (android:orientation).', 'شيت <b>24/25</b> مفيهوش Activity، يبقى اختار <b>Layout</b> عشان <code>android:orientation</code>.']])}
          ${hand('Read the choices first.', 'اقرا الاختيارات الأول')}`),
        page(html`${tag('Keep the key, know the truth', 'امشي على الشيت، بس اعرف الحقيقة')}<${TFq} id="keep" items=${[
            ['Services are a special type of activity that do not have a visual user interface', true, 'The key and the slide say True. Really, a service is a separate component ‡.', 'الشيت والسلايد بيقولوا True. وفي الحقيقة هي component مستقل ‡.'],
            ['Android is developed by Google', false, 'The Open Handset Alliance together with Google.', 'الـ Open Handset Alliance ومعاها Google.'],
            ['An Activity can have only one Layout', false, 'setContentView can be called with another layout ‡.', 'ينفع تنادي <code>setContentView</code> بـ layout تاني ‡.'],
            ['Radio button cannot be unchecked once it is checked by the user', true, 'It is cleared only when another one is selected.', 'بيتشال بس لما تختار واحد تاني.']].map(x => [x[0], S(x[0]), x[1], x[2], x[3], 'Revision sheet'])} />
          ${p('And the old essay sentence "onPause: the activity is not visible" is wrong: write <b>about to lose focus, stays visible</b>.', 'وجملة الشيت القديم إن onPause معناها مش باينة غلط. اكتب:' + S('<b>about to lose focus, stays visible</b>'))}`),

        // memorise
        page(html`${h2('Word for word, 1', 'احفظ بالنص، 1')}<${Flip} id="f1" items=${[
            [['Mobile application development', 'تعريف الـ mobile application development'], 'The set of processes and procedures involved in writing software for small, wireless computing devices such as smartphones or tablets.', 'عمليات وإجراءات لكتابة software للأجهزة الصغيرة اللاسلكية.'],
            [['MVC', 'تعريف الـ MVC'], 'A software design pattern whose main goal is to separate the user interface, the business logic and the input logic.', 'هدفه يفصل الواجهة عن الـ business عن الـ input.'],
            [['Layout manager', 'تعريف الـ layout manager'], 'A class used by programmers to bind different views of the user interface and control their locations on the screen.', 'بيربط الـ views ويتحكم في مكانها.']]} />`, t('Android · Word for word', 'منهج Android · احفظ بالنص')),
        page(html`${h2('Word for word, 2', 'احفظ بالنص، 2')}<${Flip} id="f2" items=${[
            [['Service', 'تعريف الـ service'], 'A component that runs in the background to perform long-running operations, with no user interface.', 'شغل طويل في الخلفية من غير UI.'],
            [['Broadcast receiver', 'تعريف الـ broadcast receiver'], 'A component that responds to different messages (intents) that are broadcasted by the system or other applications.', 'بيرد على intents من النظام أو تطبيقات تانية.'],
            [['Content provider', 'تعريف الـ content provider'], 'A component that manages access to a structured set of data. It encapsulates the data and provides mechanisms for defining data security.', 'بيدير الوصول لبيانات منظمة ويأمّنها.']]} />`),
        page(html`${h2('Word for word, 3', 'احفظ بالنص، 3')}<${Flip} id="f2b" items=${[
            [['Intent', 'تعريف الـ intent'], 'The message that is passed between components such as activities, content providers, broadcast receivers and services.', 'رسالة بين الـ components.'],
            [['Killable state', 'تعريف الـ killable state'], 'A state in which the system can terminate the activity when memory resources become critically low.', 'حالة النظام يقدر يقفلها فيها لو الذاكرة قليلة جدًا.'],
            [['Fragment', 'تعريف الـ fragment'], 'A reusable portion of the app\'s UI, also known as mini activity, with its own layout, its own lifecycle and its own input events.', 'جزء من الواجهة بيتعاد استخدامه.']]} />`),
        page(html`${h2('Lists to say in order', 'قوايم تتقال بالترتيب')}<${Flip} id="f3" items=${[
            [['Manifest, seven jobs', 'سبع مهام للـ manifest'], 'Package; components; classes and capabilities; its permissions; permissions of others; libraries; hardware features.', 'الاسم، المكونات، الـ classes، صلاحياتي، صلاحيات غيري، المكتبات، الـ hardware.'],
            [['Architecture, top to bottom', 'الطبقات من فوق لتحت'], 'Applications; Application Framework; Libraries and Android Runtime; Linux Kernel.', 'أربع طبقات، وآخرهم الـ kernel.'],
            [['Provider figure', 'رسمة الـ provider'], 'Activity or Fragment; CursorLoader; ContentResolver; ContentProvider; Data storage.', 'خمس مستطيلات بأسهم في الاتجاهين.'],
            [['Receiver and service, eight rows', 'مقارنة الـ receiver والـ service'], 'Purpose; execution time; trigger; UI; registration; resources; aliveness; examples.', '']]} />
          ${hand('Cover, say, uncover.', 'غطّي، قول، اكشف')}`),

        // showdowns
        page(html`<${Fireside} sub=${t('Lecture 5 meets Lecture 8', 'محاضرة 5 قدام محاضرة 8')} />
          <${Chat} names=${['Intent filter', 'Authority']} lines=${(A ? [
            [0, 'لما implicit intent ييجي، النظام بيقارنه بيا.'], [1, 'ولما content URI ييجي، الـ <b>resolver</b> بيقراني أنا.'],
            [0, 'ممكن كذا تطبيق يبقى عندهم زيي، فالمستخدم يختار من dialog.'], [1, 'أنا <b>unique</b>. الـ provider صاحبي واحد بس.'],
            [0, 'النتيجة عندي: component بيشتغل.'], [1, 'وعندي: Cursor راجع بالبيانات.']]
            : [[0, 'An implicit intent comes, and the system compares it with me.'], [1, 'A content URI comes, and the <b>resolver</b> reads me.'],
            [0, 'Many apps can have one like me. Then a dialog lets the user pick.'], [1, 'I am <b>unique</b>. I belong to one provider.'],
            [0, 'My result: a component starts.'], [1, 'Mine: a Cursor comes back with data.']])} />
          ${hand('both answer "who gets the request?"', 'الاتنين بيردوا على سؤال: مين هيستلم الطلب؟')}`, t('Android · Showdowns', 'منهج Android · المواجهات')),
        page(html`${h2('Who am I?', 'أنا مين؟')}${p('Seven voices from seven lectures.', 'سبع أصوات من سبع محاضرات.')}
          <${Match} id="who" left=${['Linux kernel', 'onPause( )', 'ViewGroup', 'commit( )', 'putExtra( )', 'onBind( )', 'Cursor']}
            right=${L([['I pack data into an intent', 'بحط بيانات جوه الـ intent'], ['I bring the rows of a query', 'برجع بصفوف الـ query'], ['I hold the drivers', 'فيا الـ drivers'], ['Without me a fragment is not replaced', 'من غيري الـ fragment مش هيتبدّل'], ['I am guaranteed to complete', 'مضمون إني أكمل'], ['I connect a client to a service', 'بوصّل client بالـ service'], ['I am the parent of all layouts', 'أب كل الـ layouts']])} answer=${[2, 4, 6, 3, 0, 5, 1]} />`),

        // exam corner: revision sheet questions, the pool of the short questions
        page(html`${tag('Sheet corner · Lecture 1', 'ركن الشيت · محاضرة 1')}${mq('x1', /converts Java byte code into Dalvik/)}${mq('x2', /^How many layers are present/)}`, t('Android · Sheet corner', 'منهج Android · ركن الشيت')),
        page(html`${tag('Sheet corner · Lecture 1', 'ركن الشيت · محاضرة 1')}${mq('x3', /^What does Manifest XML file in android contain/)}${mq('x4', /do not require user interface/)}`),
        page(html`${tag('Sheet corner · Lecture 2', 'ركن الشيت · محاضرة 2')}${mq('x5', /^What could cause an Activity to not appear/)}${mq('x6', /^Which of the following is killable/)}`),
        page(html`${tag('Sheet corner · Lectures 2 and 3', 'ركن الشيت · محاضرة 2 و 3')}${mq('x7', /starts interacting with the user/)}${mq('x8', /default value = 0/)}`),
        page(html`${tag('Sheet corner · Lectures 3 and 4', 'ركن الشيت · محاضرة 3 و 4')}${mq('x9', /^It occupies a rectangular area/)}${mq('x10', /^What responds to the inputs of a user/)}`),
        page(html`${tag('Sheet corner · Lectures 4 and 6', 'ركن الشيت · محاضرة 4 و 6')}${mq('x11', /^What is Image view used to display/)}${mq('x12', /^The life cycle of an unbound service/)}`),
        page(html`${tag('Sheet corner · Lectures 6 to 8', 'ركن الشيت · من محاضرة 6 لـ 8')}${mq('x13', /used by services to remove allocated resources/)}${mq('x14', /^What handles issues of managing databases/)}`),

        page(html`${h2('Two hours, Android', 'ساعتين، منهج Android')}${p('Our advice, built on the shape of the finals: 20 short questions, then 5 essays.', 'نصيحة من عندنا على شكل الفاينلات: 20 سؤال قصير وبعدهم 5 مقالي.')}
          ${plan([
            ['20 min', '20 short questions, one minute each. Mark the doubtful ones and move on.', '20 سؤال قصير، دقيقة لكل واحد. علّم على اللي شاكك فيه وكمّل.'],
            ['80 min', '5 essays, 16 minutes each. Start with the figures: they are quick marks.', '5 مقالي، 16 دقيقة لكل واحد. ابدأ بالرسومات، درجاتها سريعة.'],
            ['20 min', 'Check: the word NOT, "vice versa", "any type", "only".', 'راجع: كلمة NOT، و vice versa، و any type، و only.']])}
          ${watch('Marks lost for nothing: arrows without direction, a comparison with only one side, "two types" with one, a definition without its example.', 'درجات بتضيع ببلاش: أسهم من غير اتجاه، ومقارنة بطرف واحد، والمطلوب نوعين وكاتب واحد، وتعريف من غير مثال.')}
          ${hand('"figure only": draw, do not write.', 'مكتوب figure only؟ ارسم وبس')}`, t('Android · Exam day', 'منهج Android · يوم الامتحان')),
        page(html`<${Bullets} items=${L([
          ['Service: foreground (notification, stays), background (ends with the app), bound (clients).', 'الـ service تلاتة: foreground بـ notification ويفضل، و background بيقف مع التطبيق، و bound بـ clients.'],
          ['Unbounded: onCreate, onStartCommand, onDestroy. Bounded: onCreate, onBind, onUnbind, onDestroy.', 'الـ unbounded:' + S('onCreate, onStartCommand, onDestroy') + 'والـ bounded:' + S('onCreate, onBind, onUnbind, onDestroy')],
          ['A service runs on the thread that created it.', 'الـ service بتشتغل على نفس الـ thread اللي عملها.'],
          ['Manifest: package, components, classes, permissions (mine, others), libraries, hardware.', 'الـ manifest: الاسم والمكونات والـ classes والصلاحيات (بتاعتي وبتاعة غيري) والمكتبات والـ hardware.'],
          ['Four layers; the Linux kernel touches the hardware.', 'أربع طبقات، والـ Linux kernel هو اللي بيكلم الـ hardware.'],
          ['View: parent of widgets. ViewGroup: parent of layouts. XML is not a layout.', 'الـ View أب الـ widgets، والـ ViewGroup أب الـ layouts، والـ XML مش layout.'],
          ['MVC: data, screen, the link between them.', 'الـ MVC: بيانات، وشاشة، واللي بيربطهم.']])} />`, t('Android · Bullet points', 'منهج Android · الخلاصة')),
        page(html`<${Bullets} items=${L([
          ['Provider = server. Resolver = client, with the mapping of authorities.', 'الـ provider هو الـ server، والـ resolver هو الـ client وعنده الـ mapping.'],
          ['UI, CursorLoader, ContentResolver, ContentProvider, storage. Arrows both ways.', 'الترتيب، والأسهم في الاتجاهين:' + S('UI, CursorLoader, ContentResolver, ContentProvider, storage')],
          ['Static receiver: manifest, app closed. Dynamic: registerReceiver, app running.', 'الـ static في الـ manifest وشغال والتطبيق مقفول. والـ dynamic بـ registerReceiver والتطبيق شغال.'],
          ['Receiver: event driven, under 10 seconds. Service: task driven, until stopped.', 'الـ receiver شغله event driven وأقل من 10 ثواني. والـ service شغلها task driven لحد ما نوقفها.'],
          ['onCreate is first. Save in onPause: guaranteed to complete.', 'الـ onCreate الأولى. والحفظ في onPause لأنها مضمونة.'],
          ['Explicit: class name. Implicit: action and data, intent filters.', 'الـ explicit باسم الـ class، والـ implicit بـ action و data والـ intent filters.'],
          ['Fragment: own layout, lifecycle, events; needs a host. Static cannot be replaced.', 'الـ fragment ليه layout و lifecycle و events، ومحتاج مضيف. والـ static مش بيتبدّل.']])} />
          <div className="hf-row"><${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: AND, only: 'prof', t: Date.now() } }}>${t("Android: the doctors' questions", 'منهج Android: أسئلة الدكاترة')}</${Go}><${Go} to=${{ mode: 'quiz', quizPreset: { lecs: AND, mock: 40, t: Date.now() } }}>${t('Timed mock', 'امتحان بالوقت')}</${Go}></div>`),

        // ───────── PART TWO: FLUTTER
        mark('flutter', page(html`<div className="hf-open hf-in"><div className="hf-chap"><span className="n">2</span><span className="t">${t('Part two', 'الجزء التاني')}<br/>${t('Dart with Flutter', 'الـ Dart مع Flutter')}</span></div></div>
          <${Talk} who="cust">${X('One code for Android and iPhone? Is that allowed?', 'كود واحد للـ Android والـ iPhone؟ ده مسموح؟')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${X('That is the whole idea. And this final wants you to <b>write</b> it.', 'هي دي الفكرة كلها. والفاينل ده عايزك <b>تكتب</b> الكود بإيدك.')}</${Talk}>
          ${p('Only for students of the Flutter syllabus: Lectures <b>9</b> and <b>10</b>. In the final: 4 essays (20), 20 choices (20), 4 code questions (20). The midterm: 20 choices.', 'للي منهجه Flutter بس: محاضرة <b>9</b> و <b>10</b>. في الفاينل: 4 مقالي بـ 20، و 20 اختياري بـ 20، و 4 أسئلة كود بـ 20. والميدتيرم 20 اختياري.')}
          ${p('Lecture 10 had 46 of the 60 marks of the final, Lecture 9 had 14.', 'محاضرة 10 كان عليها 46 من الـ 60، ومحاضرة 9 عليها 14.')}`, t('PART TWO · FLUTTER', 'الجزء التاني · منهج Flutter'))),

        know(10, ['Flutter in short', 'الـ Flutter باختصار'], [
          ['<b>Flutter</b>: open source framework by <b>Google</b> for natively compiled, multi-platform applications from a <b>single codebase</b>.', 'الـ <b>Flutter</b> هو framework مفتوح المصدر من <b>Google</b>، بيعمل تطبيقات natively compiled لكل المنصات من <b>كود واحد</b>.'],
          ['<b>Dart</b>: the programming language it uses. Benefits: <b>optimized for UI, productive development, fast on all platforms</b>.', 'الـ <b>Dart</b>: لغة البرمجة بتاعته. فوايدها:' + S('optimized for UI, productive development, fast on all platforms')],
          ['<code>main( )</code> calls <code>runApp( )</code>, which <b>starts the app</b>. The widgets are written in <code>build( )</code>.', 'الـ <code>main( )</code> بتنادي <code>runApp( )</code> اللي <b>بتشغّل التطبيق</b>. والـ widgets بتتكتب جوه <code>build( )</code>.'],
          ['<b>Scaffold</b> = structure of a page: appBar, body, floatingActionButton, bottomNavigationBar, drawer.', 'الـ <b>Scaffold</b> هيكل الصفحة:' + S('appBar, body, floatingActionButton, bottomNavigationBar, drawer')],
          ['<b>Stateless</b>: immutable. <b>Stateful</b>: keeps state, rebuilds with <code>setState( )</code>, so it refreshes the screen.', 'الـ <b>stateless</b> ثابت. والـ <b>stateful</b> عنده state وبيترسم تاني بـ <code>setState( )</code>، فهو اللي بيعمل refresh.'],
          ['Commands: <code>flutter create</code>, <code>flutter pub get</code>, <code>flutter run</code>.', 'الأوامر:' + S('<code>flutter create</code>, <code>flutter pub get</code>, <code>flutter run</code>')]], true),
        page(html`<${Ans} id="e10a" src="Final 2023/24 Flutter · 5 marks" q="What's the Advantage and Disadvantage of Flutter?" pts=${[
          ['<b>Advantage 1, high performance</b>: the code is compiled to machine code.', '<b>أول ميزة، high performance</b>: الكود بيتحول لـ machine code.'],
          ['<b>2, immediate updates</b>: hot reload shows a change at once without losing the state.', '<b>التانية، immediate updates</b>: الـ hot reload بيوريك التغيير فورًا من غير ما الـ state يضيع.'],
          ['<b>3, custom widgets</b> for quick UI coding.', '<b>التالتة، custom widgets</b> بتسرّع كتابة الـ UI.'],
          ['<b>4, mild learning curve</b>: Dart is easy for anyone who knows Java or JavaScript.', '<b>الرابعة، mild learning curve</b>: الـ Dart سهلة للي عارف Java أو JavaScript.'],
          ['<b>Disadvantage 1</b>: large file sizes of the applications.', '<b>أول عيب</b>: حجم التطبيقات كبير، large file sizes.'],
          ['<b>Disadvantage 2</b>: lack of third-party libraries.', '<b>تاني عيب</b>: المكتبات الخارجية قليلة، lack of third-party libraries.'],
          ['<b>Disadvantage 3</b>: issues with iOS.', '<b>تالت عيب</b>: مشاكل مع iOS.']]} />
          ${hand('four and three', 'أربع مميزات وتلات عيوب')}`),
        page(html`<${Ans} id="e10b" src="Final 2023/24 Flutter · 5 marks" q="Dart has two different runtime modes, Describe both of them?" pts=${[
          ['<b>Production mode</b>: the <b>default</b> runtime mode, optimized for <b>speed</b>.', 'الـ <b>production mode</b>: هو الـ <b>default</b>، ومعمول <b>للسرعة</b>.'],
          ['It <b>ignores</b> assert statements and static types. The finished app is deployed in it.', '<b>بيتجاهل</b> الـ assert والـ static types. وعليه بننشر التطبيق.'],
          ['<b>Checked mode</b>: developer-friendly, helps to catch some <b>type errors</b> during run time.', 'الـ <b>checked mode</b>: للمطورين، بيساعد يمسك <b>أخطاء الأنواع</b> وقت التشغيل.'],
          ['Example: a non-number in a variable declared as <code>num</code> throws an <b>exception</b>. Developing and debugging are done in it.', 'مثال: قيمة مش رقم في متغير نوعه <code>num</code> بترمي <b>exception</b>. وعليه بنطوّر ونعمل debug.']]} />
          ${watch('These are the modes of Dart 1, as in the slides. Current Dart always checks the types ‡. In the exam, write the slides.', 'دي modes بتاعة Dart 1 زي السلايدز. الـ Dart الحالية بتراجع الأنواع دايمًا ‡. في الامتحان اكتب كلام السلايدز.')}`),
        page(html`<div className="hf-mobF-ask" dir="ltr"><p className="s">Final 2023/24 Flutter · Question 3, code</p><p className="q">Write a function in Dart called isEven that takes a number as an argument and returns True if the number is even, and False otherwise.</p></div>
          <${CodeB} id="k10a" lines=${['«bool|int|void» isEven(int n) {', '  return n «%|/|*» 2 == «0|1|2»;', '}', '', 'void main() {', '  print(isEven(4));   // true', '  print(isEven(7));   // false', '}']} />
          ${p('The comparison itself is the result: no <code>if</code> needed. Short form:', 'المقارنة نفسها هي النتيجة، فمش محتاج <code>if</code>. والشكل المختصر:')}
          <${Pre} lines=${['bool isEven(int n) => n % 2 == 0;']} />`),
        page(html`<div className="hf-mobF-ask" dir="ltr"><p className="s">Final 2023/24 Flutter · Question 3, code</p><p className="q">Write a Dart program to create a class Laptop with properties [id, name, ram] and create 3 objects of it and print all details.</p></div>
          <${CodeB} id="k10b" lines=${['«class|void|new» Laptop {', '  int id;', '  «String|int|bool» name;', '  int ram;', '', '  Laptop(«this.id|int.id|id: id», this.name,', '      this.ram);', '', '  void display() {', "    print('ID: «$id|id|&id»');", "    print('Name: $name');", "    print('RAM: $ram GB');", '  }', '}']} />`),
        page(html`${LT(10)}${h2('The same answer, second half', 'نفس الإجابة، النص التاني')}
          <${CodeB} id="k10c" lines=${['void «main|run|build»() {', "  Laptop l1 = «Laptop|class|Object»(1, 'Dell', 8);", "  Laptop l2 = Laptop(2, 'HP', 16);", "  Laptop l3 = Laptop(3, 'Lenovo', 32);", '', '  l1.«display|print|show»();', '  l2.display();', '  l3.display();', '}']} />
          ${p('<b>Output</b>, nine lines. The first three:', '<b>الناتج</b> تسع سطور. أول تلاتة:')}
          <${Pre} lines=${['ID: 1', 'Name: Dell', 'RAM: 8 GB']} />
          ${hand('3 objects, 3 calls. Do not stop at one.', 'تلات objects يعني تلات مرات display')}`),
        page(html`<div className="hf-mobF-ask" dir="ltr"><p className="s">Final 2023/24 Flutter · Question 3, code</p><p className="q">Write the code of these widgets only.</p></div>
          ${p('The figure shows <b>Hello World</b> in the center and a round <b>+</b> button at the bottom right.', 'الصورة فيها <b>Hello World</b> في النص، وزرار مدوّر عليه علامة زائد تحت على اليمين.')}
          <${CodeB} id="k10d" lines=${['// the text', '«Center|Column|AppBar»(', "  child: «Text|Label|TextView»('Hello World'),", '),', '', '// the round button', '«floatingActionButton|appBar|drawer»:', '    FloatingActionButton(', '  «onPressed|onClick|onTap»: () {', '    // your code here', '  },', '  child: Icon(Icons.«add|plus|new»),', '),']} />
          ${p('Both belong to the Scaffold; the Center is its <code>body</code>.', 'الاتنين تبع الـ Scaffold، والـ Center هو الـ <code>body</code>.')}`),
        page(html`<div className="hf-mobF-ask" dir="ltr"><p className="s">Final 2023/24 Flutter · Question 3, code</p><p className="q">Write the result of the given code:</p></div>
          <${Pre} lines=${['Row(', '  children: <Widget>[', '    Expanded(child: Text(', "      'Deliver features faster',", '      textAlign: TextAlign.center)),', '    Expanded(child: Text(', "      'Craft beautiful UIs',", '      textAlign: TextAlign.center)),', '    Expanded(child: FittedBox(', '      fit: BoxFit.contain,', '      child: const FlutterLogo())),', '  ],', ')']} />
          ${p('Draw it on paper first. The answer is on the next page.', 'ارسمها على ورقة الأول. الإجابة في الصفحة الجاية.')}`),
        page(html`${LT(10)}${h2('One row, three equal parts', 'صف واحد وتلات أجزاء متساوية')}
          <div className="hf-mobF-row hf-in"><span>Deliver features<br/>faster</span><span>Craft beautiful UIs</span><span><svg viewBox="0 0 24 24" role="img" aria-label="Flutter logo"><path d="M14.3 1 3.4 12l3.4 3.4L21.1 1z" fill="var(--mobF-1)" /><path d="M14.3 11.1 8.5 17l5.8 6h6.8l-6-6 6-5.9z" fill="var(--hf-k)" /></svg></span></div>
          ${kn([
            ['<b>Row</b> displays its children in a horizontal array.', 'الـ <b>Row</b> بيرص اللي جواه بالعرض.'],
            ['Each <b>Expanded</b> takes an <b>equal share</b> of the width.', 'كل <b>Expanded</b> بياخد <b>نصيب متساوي</b> من العرض.'],
            ['Texts are centered. The first takes two lines on the slide; line breaks depend on the screen width ‡.', 'النصوص في النص. الأول على سطرين في السلايد، وتقسيم السطور بيتغير مع عرض الشاشة ‡.'],
            ['<b>FittedBox</b> scales the logo to fill its part without being cut: the tallest of the three.', 'الـ <b>FittedBox</b> بيكبّر اللوجو لحد ما يملى مكانه من غير ما يتقص، فهو أطول واحد.']])}
          ${mcs('m10k', [[/^Which Flutter command is used to create/, 'Then flutter run starts it.', 'وبعدها flutter run بيشغّله.']])}`),
        page(html`${LT(10)}${mcs('m10a', [
          [/^\.\.\.\. is a programming language designed for client/, 'In both papers. Flutter is the framework, Dart the language.', 'جه في الورقتين. الـ Flutter هو الـ framework، والـ Dart هي اللغة.'],
          [/^Which open-source framework creates native apps/, 'In both papers.', 'جه في الورقتين.'],
          [/^\.\.\.\. is an open-source framework developed by Google/, 'Framework = Flutter.', 'كلمة framework يبقى Flutter.']])}`),
        page(html`${LT(10)}${mcs('m10b', [
          [/^What is the main purpose of the Dart compiler/, 'Machine code for phones, or JavaScript for the web.', 'الـ machine code للموبايل، أو JavaScript للويب.'],
          [/^One of the following is not a benefit of Dart/, 'That belongs to visual tools, not to a language.', 'دي ميزة في الأدوات المرئية مش في لغة.']])}`),
        page(html`${LT(10)}${mcs('m10c', [
          [/^What are functions in programming/, 'Written once, called many times.', 'بتتكتب مرة وتتنادى كتير.'],
          [/^How do you import a package/, 'The first line of every Flutter app.', 'أول سطر في أي تطبيق Flutter.']])}`),
        page(html`${LT(10)}${mcs('m10d', [
          [/purpose of the Scaffold widget.*To create a new widget/, 'The structure of a page. In both papers.', 'هيكل الصفحة. جه في الورقتين.'],
          [/purpose of the Scaffold widget.*To create a drawer menu/, 'The same question in the same final, other words.', 'نفس السؤال في نفس الفاينل بكلام تاني.']])}`),
        page(html`${LT(10)}${mcs('m10e', [
          [/^What is the purpose of the runApp/, 'It receives the first widget.', 'بتاخد أول widget.'],
          [/^Which of these functions contain the code which houses/, 'runApp starts; build holds the widgets.', 'الـ runApp بتشغّل، والـ build جواها الـ widgets.']])}`),
        page(html`${LT(10)}${mcs('m10f', [
          [/^What is the purpose of the Stateless Widget/, 'Immutable. In both papers.', 'ثابت ومش بيتغير. جه في الورقتين.'],
          [/allows us to refresh the screen/, 'It rebuilds when the state changes.', 'بيترسم تاني لما الـ state يتغير.']])}
          ${hand('less: fixed. ful: refreshes', 'الـ less ثابت، والـ ful بيتجدد')}`),
        page(html`${LT(10)}${mcs('m10g', [
          [/^Which of the following widgets are used for layout/, 'Column is in the slide list of layout widgets; Expanded is not.', 'الـ Column في قايمة السلايد، والـ Expanded مش فيها.'],
          [/specify the distance between widgets/, 'A gap with a height or a width.', 'مسافة بـ height أو width.'],
          [/^Which widget is used to display an image/, 'ImageView is the Android name.', 'الـ ImageView ده اسمها في Android.']])}`),
        page(html`${LT(10)}${mcs('m10h', [
          [/is used as identifiers for widgets/, 'The slides do not explain keys ‡: memorise it.', 'السلايدز مش شارحة الـ keys ‡، احفظها.'],
          [/^Which widget is used to create a button/, 'The slides name both. New versions use ElevatedButton and TextButton ‡.', 'السلايدز فيها الاتنين. والنسخ الجديدة فيها ElevatedButton و TextButton ‡.'],
          [/^What is a "widget" in Flutter/, 'Everything on the screen is a widget.', 'كل حاجة على الشاشة widget.']])}`),

        // Lecture 9
        page(html`${LT(9)}${h2('Three kinds of apps', 'تلات أنواع تطبيقات')}${kn([
          ['<b>Mobile application</b>: a <b>software application</b> designed to run on smartphones, tablets and other mobile devices.', 'الـ <b>mobile application</b>: هو <b>software application</b> معمول للموبايل والتابلت.'],
          ['<b>Native</b>: built for one platform with its libraries.', 'الـ <b>native</b>: معمول لمنصة واحدة بالـ libraries بتاعتها.'],
          ['<b>Web based</b>: hosted on the web, opened in the browser with HTML5.', 'الـ <b>web based</b>: موجود على الويب وبيتفتح من الـ browser بـ HTML5.'],
          ['<b>Hybrid</b>: a web app inside a thin native container.', 'الـ <b>hybrid</b>: تطبيق ويب جوه غلاف native رفيع.'],
          ['<b>Layout</b>: invisible container that manages positions and sizes. <b>Event</b>: action when the user interacts.', 'الـ <b>layout</b> هو container مش باين بيدير الأماكن والمقاسات. والـ <b>event</b>: لما المستخدم يعمل حاجة.'],
          ['Five design issues: operating system, screen, connectivity, battery, hardware.', 'خمس مشاكل تصميم: النظام، والشاشة، والاتصال، والبطارية، والـ hardware.']])}`, sec(9)),
        page(html`<${Ans} id="e9a" src="Final 2023/24 Flutter · 5 marks" q="What's Mobile Application Development Process?" pts=${[
          ['<b>Initiation</b>: from the sales team to the technical team. The kick off with the client to understand the requirements.', 'الـ <b>initiation</b>: من فريق المبيعات للفريق التقني، واجتماع kick off مع العميل نفهم فيه المتطلبات.'],
          ['<b>Design</b>: process flow chart, wireframes, storyboard, architecture design, test planning.', 'الـ <b>design</b>:' + S('process flow chart, wireframes, storyboard, architecture design, test planning')],
          ['<b>Development</b>: prototype, alpha, beta, release candidate.', 'الـ <b>development</b>:' + S('prototype, alpha, beta, release candidate')],
          ['<b>Testing (acceptance)</b>: the final build is tested early and often on actual devices, then released to the users.', 'الـ <b>testing (acceptance)</b>: بنجرّب بدري وكتير على أجهزة حقيقية، وبعدها ينزل للمستخدمين.'],
          ['<b>Support</b>: installation, training, troubleshooting, maintenance and upgrading.', 'الـ <b>support</b>: تركيب وتدريب وحل مشاكل وصيانة وتحديث.']]} />`),
        page(html`${LT(9)}${h2('Four releases, in order', 'أربع نسخ بالترتيب')}<${Order} id="rel" steps=${[
            ['Prototype: proof of concept, only core functions', D('Prototype') + ' فكرة، والأساسي بس'],
            ['Alpha: core functions coded, major bugs present', D('Alpha') + ' الأساسي مكتوب وفيه أخطاء كبيرة'],
            ['Beta: most functions complete, light testing', D('Beta') + ' أغلبه خلص مع تجربة خفيفة'],
            ['Release candidate: all complete and tested', D('Release candidate') + ' كله خلص ومتجرب']]} mix=${[2, 0, 3, 1]} />
          ${hand('P, A, B, RC', 'فكرة، أساسي، أغلبه، كله')}`),
        page(html`<div className="hf-mobF-ask" dir="ltr"><p className="s">Final 2023/24 Flutter · 5 marks · rows 1 to 4 of 6</p><p className="q">Compare between Native and Web-based mobile app?</p></div>
          <${Cmp} id="c9a" heads=${['', 'Native', 'Web based']} rows=${[
            [t('Definition', 'التعريف'), t('Built for a specific platform with its code libraries', 'معمول لمنصة واحدة'), t('Hosted on the web, opened from a mobile browser, HTML5', 'على الويب، من الـ browser بـ HTML5')],
            [t('Speed, hardware', 'السرعة والـ hardware'), t('Faster; can access GPS and camera', 'أسرع، وبيوصل للـ GPS والكاميرا'), t('Limited access to the device', 'وصوله للجهاز محدود')],
            [t('Cost', 'التكلفة'), t('More expensive to develop and maintain', 'أغلى في التطوير والصيانة'), t('Easier to maintain, one code base', 'أسهل، كود واحد')],
            [t('Getting it', 'بنجيبه منين'), t('Downloaded easily from the App Store', 'بينزل من الـ store'), t('No store needed, but harder to discover', 'من غير store، بس صعب تلاقيه')]]} />`),
        page(html`${tag('Native and web based, rows 5 and 6', 'الـ native والـ web based، صف 5 و 6')}
          <${Cmp} id="c9b" heads=${['', 'Native', 'Web based']} rows=${[
            [t('Updates', 'التحديث'), t('Slow, developers cannot iterate quickly', 'بطيء'), t('Much faster, no approval is needed', 'أسرع بكتير، من غير موافقة')],
            [t('Security', 'الأمان'), t('Approval process, so users trust it more', 'بيعدي على موافقة، فالناس بتثق فيه'), t('No approval, users are not sure', 'من غير موافقة، فمحدش متأكد')]]} />
          ${mcs('m9a', [[/^Which of the following is NOT a mobile application category/, 'It is an operating system.', 'ده نظام تشغيل.']])}`),
        page(html`${LT(9)}${mcs('m9e', [
          [/^Which apps are built for a specific platform/, 'One platform, its own language.', 'منصة واحدة ولغتها.'],
          [/^Which of the following is a characteristic of mobile/, 'All three are true.', 'التلاتة صح.']])}`),
        page(html`${LT(9)}${mcs('m9b', [
          [/^A mobile application is a \.\.\.\. designed/, 'In both papers.', 'جه في الورقتين.'],
          [/^Mobile application development is unique because/, 'No slide states it, and the marked copies disagree. Hardware fits the design issues best.', 'مفيش سلايد قايلها بالنص، والنسخ المتعلّمة مختلفة. الـ hardware أقرب للـ design issues.'],
          [/^Invisible container that manages positions/, 'In both papers.', 'جه في الورقتين.']])}`),
        page(html`${LT(9)}${mcs('m9c', [
          [/^Action that occurs when user interacts/, 'Clicks, typing, scrolling.', 'ضغط وكتابة و scrolling.'],
          [/^Which language type is used for hybrid apps/, 'A web app in a thin native container.', 'تطبيق ويب في غلاف native.'],
          [/^Which is the most widely used legacy/, 'The original language of Android ‡.', 'اللغة الأصلية للـ Android ‡.']])}`),
        page(html`${LT(9)}${mcs('m9d', [
          [/^Which web app language provides the best support/, 'Audio, video and canvas elements ‡.', 'فيها audio و video و canvas ‡.'],
          [/^What are the advantages of mobile application development platforms/, 'All three are advantages ‡.', 'التلاتة مميزات ‡.']])}`),
        page(html`${h2('Two hours, Flutter', 'ساعتين، منهج Flutter')}${p('Our advice, built on the one Flutter final: three questions of 20 marks each.', 'نصيحة من عندنا على شكل فاينل Flutter الوحيد: تلات أسئلة، كل واحد بـ 20.')}
          ${plan([
            ['20 min', '20 choices, one minute each.', '20 اختياري، دقيقة لكل واحد.'],
            ['45 min', '4 code questions. Write, then read each line again: brackets, commas, semicolons.', '4 أسئلة كود. اكتب وبعدين راجع كل سطر: الأقواس والفواصل والـ semicolon.'],
            ['40 min', '4 essays, 10 minutes each. Numbered points.', '4 مقالي، 10 دقايق لكل واحد. اكتبهم نقط مرقّمة.'],
            ['15 min', 'Check the word NOT and the pair stateless, stateful.', 'راجع كلمة NOT، والفرق بين stateless و stateful.']])}
          ${watch('Android names are wrong in Flutter: it is <code>Text</code>, <code>Image</code>, <code>onPressed</code>, not TextView, ImageView, onClick.', 'أسماء Android غلط في Flutter. الصح هنا:' + S('<code>Text, Image, onPressed</code>') + 'ومش:' + S('<code>TextView, ImageView, onClick</code>'))}`, t('Flutter · Exam day', 'منهج Flutter · يوم الامتحان')),
        page(html`<${Bullets} items=${L([
          ['Flutter = framework, Dart = language, both from Google.', 'الـ Flutter هو الـ framework والـ Dart هي اللغة، والاتنين من Google.'],
          ['Pros: performance, immediate updates, custom widgets, mild learning curve. Cons: large files, few libraries, iOS issues.', 'المميزات: أداء وتحديث فوري و widgets وسهولة. والعيوب: حجم كبير ومكتبات قليلة ومشاكل iOS.'],
          ['Production: default, speed. Checked: catches type errors.', 'الـ production هو الـ default وللسرعة، والـ checked بيمسك أخطاء الأنواع.'],
          ['runApp starts, build holds the widgets, Scaffold gives the structure.', 'الـ runApp بتشغّل، والـ build فيها الـ widgets، والـ Scaffold هو الهيكل.'],
          ['Row: side by side. Expanded: equal shares. SizedBox: a gap.', 'الـ Row جنب بعض، والـ Expanded نصيب متساوي، والـ SizedBox مسافة.'],
          ['Process: Initiation, Design, Development, Testing, Support.', 'المراحل بالترتيب:' + S('Initiation, Design, Development, Testing, Support')],
          ['Native, web based, hybrid. Android is not a category.', 'الأنواع native و web based و hybrid. والـ Android مش نوع.']])} />
          <div className="hf-row"><${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: FLU, only: 'prof', t: Date.now() } }}>${t("Flutter: the doctors' questions", 'منهج Flutter: أسئلة الدكاترة')}</${Go}><${Go} to=${{ mode: 'quiz', quizPreset: { lecs: FLU, mock: 20, t: Date.now() } }}>${t('Timed mock', 'امتحان بالوقت')}</${Go}></div>`, t('Flutter · Bullet points', 'منهج Flutter · الخلاصة')),

        page(html`<div className="hf-end hf-in"><${H1}>${t('Saved.', 'اتحفظ')}</${H1}>
          ${p('Everything is saved. Close the book, sleep, and let the system restore you in the morning.', 'كل حاجة اتحفظت. اقفل الكتاب ونام، والصبح النظام هيرجّعك زي ما كنت.')}</div>
          <div className="hf-row"><${Go} solid=${true} to=${{ mode: 'papers' }}>${t('Solve the five papers', 'حل الخمس ورق')}</${Go}><${Go} to=${{ mode: 'read', lec: 'fin', anchor: null }}>${t('The Final tab', 'تاب الفاينل')}</${Go}></div>
          ${hand('good luck', 'بالتوفيق')}`, t('The end', 'النهاية'))
      ];
      pages.forEach((pg, i) => { if (pg.mark) at[pg.mark] = i + 1; });
      return pages;
    }
  };
})();
