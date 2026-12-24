// Head First final revision for Software Engineering (built on hf.js), English + Egyptian Arabic, same pages in both.
// Ordered by what the six finals ask most: the hot lists (counted from the papers by script), then every written question and
// every problem (COCOMO, testing stages, life cycle, SQA, function points, SEL, complexity, conceptual models, DFDs, the project
// network, partitions, DevOps, formal specifications), then the sentences to learn word for word and the one-word traps, every
// lecture on one or two pages, showdowns, an exam corner, a mock with answers and exam day.
// Facts come from the lecture notes and the worked papers; the papers have no official key, so written answers are ours.
// ‡ = not in the slides or the slide differs; variants, the mock and advice are ours and say so. Every number is computed here.
(function () {
  const H = window.HF; H.chapters.se = H.chapters.se || {};
  const { html } = H.K; const { useState, useEffect } = React; const calm = H.K.calm;
  const useAr = () => H.K.useKit().lang === 'ar';
  const T = H.K.T;
  const tt = (ar, en, a) => ar ? a : en;

  if (!document.getElementById('hf-css-seF')) {
    const s = document.createElement('style'); s.id = 'hf-css-seF';
    s.textContent = `
.hfb{ --seF-1:#2563EB; --seF-2:#7C3AED; --seF-3:#0E8F62; --seF-4:#C26A06; }
@media (prefers-color-scheme: dark){ :root:not([data-theme="light"]) .hfb{ --seF-1:#82A8FF; --seF-2:#BC9BF7; --seF-3:#55D3A6; --seF-4:#F5B358; } }
:root[data-theme="dark"] .hfb{ --seF-1:#82A8FF; --seF-2:#BC9BF7; --seF-3:#55D3A6; --seF-4:#F5B358; }
.hfb .hf-seF-tag{ align-self:flex-start; display:inline-block; font:700 13px/1 var(--body); text-transform:uppercase; letter-spacing:.05em; color:var(--hf-k); border:1.5px solid var(--hf-k); border-radius:99px; padding:4px 9px; }
.hfb .hf-seF-tag.red{ color:var(--hf-red); border-color:var(--hf-red); }
.hfb .hf-seF-src{ font:700 13px/1.2 var(--body); color:var(--graphite); margin:0; }
.hfb .hf-seF-rd{ display:grid; gap:2px; }
.hfb .hf-seF-rd .rw{ display:grid; grid-template-columns:24px 1fr auto; gap:7px; align-items:center; padding:1px 0; border-bottom:1px dotted var(--faint); }
.hfb .hf-seF-n{ width:23px; height:23px; border-radius:50%; display:inline-grid; place-items:center; font:800 13px/1 var(--body); color:var(--paper); flex:none; }
.hfb .hf-seF-g1{ background:var(--seF-1); } .hfb .hf-seF-g2{ background:var(--seF-2); } .hfb .hf-seF-g3{ background:var(--seF-3); } .hfb .hf-seF-g4{ background:var(--seF-4); }
.hfb .hf-seF-rd .nm{ font:600 13.5px/1.2 var(--body); color:var(--ink); }
.hfb .hf-seF-rd .bt{ display:flex; gap:3px; }
.hfb .hf-seF-rd .bt button{ font:700 13px/1 var(--body); height:24px; padding:0 7px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-seF-rd .bt button.k0[aria-pressed="true"]{ background:var(--hf-red); border-color:var(--hf-red); color:var(--paper); }
.hfb .hf-seF-rd .bt button.k1[aria-pressed="true"]{ background:var(--seF-4); border-color:var(--seF-4); color:var(--paper); }
.hfb .hf-seF-rd .bt button.k2[aria-pressed="true"]{ background:var(--ok); border-color:var(--ok); color:var(--paper); }
.hfb .hf-seF-steps{ display:grid; gap:4px; }
.hfb .hf-seF-steps p{ margin:0; display:grid; grid-template-columns:22px 1fr; gap:7px; font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-seF-steps p > b:first-child{ font:800 15px/1.2 var(--body); color:var(--hf-k); }
.hfb .hf-seF-map{ position:relative; height:226px; }
.hfb .hf-seF-map svg{ position:absolute; left:0; top:0; width:100%; height:100%; overflow:visible; }
.hfb .hf-seF-stop{ position:absolute; transform:translateX(-50%); width:80px; display:flex; flex-direction:column; align-items:center; gap:3px; background:none; border:0; padding:0; cursor:pointer; color:var(--ink); }
.hfb .hf-seF-stop .hf-seF-n{ width:31px; height:31px; font-size:14.5px; border:3px solid var(--paper); box-shadow:0 0 0 2px var(--hf-line); transition:transform .25s; }
.hfb .hf-seF-stop.on .hf-seF-n{ transform:scale(1.2); box-shadow:0 0 0 3px var(--hf-line); }
.hfb .hf-seF-stop.on.pulse .hf-seF-n{ animation:hf-seF-pulse 1.3s ease-in-out infinite; }
@keyframes hf-seF-pulse{ 50%{ box-shadow:0 0 0 7px color-mix(in srgb, var(--hf-k) 25%, transparent); } }
.hfb .hf-seF-stop > span:last-child{ font:600 13px/1.12 var(--body); text-align:center; }
.hfb .hf-seF-stop.on > span:last-child{ font-weight:800; }
.hfb .hf-seF-card{ border:2px solid var(--hf-line); border-radius:9px; padding:8px 10px; height:158px; overflow:hidden; background:var(--paper); box-shadow:4px 4px 0 var(--hf-grey2); }
.hfb .hf-seF-card .hd{ display:flex; align-items:center; gap:7px; margin:0 0 4px; font:800 15px/1.15 var(--body); color:var(--ink); }
.hfb .hf-seF-card .lb{ font:700 13px/1.2 var(--body); text-transform:uppercase; letter-spacing:.05em; color:var(--graphite); margin:0; }
.hfb .hf-seF-card .tx{ font-size:14px; line-height:1.33; margin:2px 0 0; color:var(--ink); }
.hfb .hf-seF-card .pp{ font:700 13px/1.2 var(--body); color:var(--hf-k); margin:4px 0 0; }
.hfb .hf-seF-legend{ display:flex; flex-wrap:wrap; gap:4px 10px; }
.hfb .hf-seF-legend span{ display:inline-flex; align-items:center; gap:5px; font:600 13px/1.1 var(--body); color:var(--ink); }
.hfb .hf-seF-legend i{ width:11px; height:11px; border-radius:50%; display:inline-block; }
.hfb .hf-seF-tabs{ display:flex; gap:4px; flex-wrap:wrap; }
.hfb .hf-seF-tabs button{ flex:1 1 0; min-width:0; min-height:32px; padding:3px 6px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); font:700 13px/1.1 var(--body); cursor:pointer; }
.hfb .hf-seF-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-seF-tabs button.dn{ border-color:var(--ok); }
.hfb .hf-seF-bar{ display:flex; height:30px; border:2px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-seF-bar span{ display:grid; place-items:center; font:800 13px/1 var(--body); color:var(--paper); border-left:2px solid var(--paper); white-space:nowrap; overflow:hidden; }
.hfb .hf-seF-bar span:first-child{ border-left:0; }
.hfb .hf-seF-qs{ display:grid; gap:5px; }
.hfb .hf-seF-qs > div{ display:grid; grid-template-columns:50px 1fr; gap:8px; align-items:start; border-bottom:1px dotted var(--faint); padding-bottom:4px; }
.hfb .hf-seF-qs b.q{ font:800 14px/1.2 var(--body); color:var(--hf-k); }
.hfb .hf-seF-qs p{ margin:0; font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-seF-qs p small{ display:block; font-size:13px; color:var(--graphite); line-height:1.3; }
.hfb .hf-seF-hot{ display:grid; gap:3px; }
.hfb .hf-seF-hot > div{ display:grid; grid-template-columns:18px 1fr 118px; gap:6px; align-items:center; }
.hfb .hf-seF-hot .r{ font:800 13px/1 var(--body); color:var(--graphite); text-align:center; }
.hfb .hf-seF-hot .nm{ font:600 13.5px/1.15 var(--body); color:var(--ink); }
.hfb .hf-seF-hot .nm small{ font:600 13px/1 var(--body); color:var(--graphite); margin-left:4px; }
.hfb .hf-seF-hot .bx{ display:flex; align-items:center; gap:4px; }
.hfb .hf-seF-hot .tr{ flex:none; width:70px; height:13px; background:var(--hf-grey2); border-radius:3px; display:flex; overflow:hidden; }
.hfb .hf-seF-hot .tr i{ display:block; height:100%; transform-origin:0 50%; animation:hf-seF-grow .8s cubic-bezier(.2,.7,.2,1) both; }
@keyframes hf-seF-grow{ from{ transform:scaleX(0); } }
.hfb .hf-seF-hot .v{ font:800 13px/1 var(--body); color:var(--ink); min-width:18px; }
.hfb .hf-seF-hot .m{ font:600 13px/1 var(--body); color:var(--graphite); white-space:nowrap; }
.hfb .hf-seF-hot .sep{ grid-column:1 / -1; border-top:1.5px dashed var(--faint); margin:2px 0; height:0; }
.hfb .hf-seF-c24{ background:var(--seF-1); } .hfb .hf-seF-c25{ background:var(--seF-4); }
.hfb .hf-seF-kn{ display:grid; gap:4px; }
.hfb .hf-seF-kn p{ margin:0; font-size:14px; line-height:1.31; color:var(--ink); padding:3px 0 3px 9px; border-left:3px solid var(--hf-k); }
.hfb .hf-seF-kn p b{ font-weight:700; }
.hfb .hf-seF-kn p.ly{ border-left-style:dashed; }
.hfb .hf-seF-two{ display:grid; grid-template-columns:1fr 1fr; gap:6px; }
.hfb .hf-seF-two > div{ border:1.5px solid var(--hf-line); border-radius:7px; padding:6px 8px; background:var(--paper); }
.hfb .hf-seF-two h5{ margin:0 0 3px; font:800 14.5px/1.15 var(--body); color:var(--hf-k); }
.hfb .hf-seF-two p{ margin:0; font-size:13.5px; line-height:1.3; color:var(--ink); }
.hfb .hf-seF-flow{ display:flex; flex-wrap:wrap; align-items:center; gap:3px 4px; }
.hfb .hf-seF-flow b{ font:700 13px/1.15 var(--body); border:1.5px solid var(--hf-line); border-radius:99px; padding:3px 8px; background:var(--paper); color:var(--ink); }
.hfb .hf-seF-flow i{ font-style:normal; font:800 13px/1 var(--body); color:var(--hf-k); }
.hfb .hf-seF-flow em{ font:700 13px/1.15 var(--body); font-style:normal; color:var(--graphite); margin-right:2px; }
.hfb .hf-seF-stat{ display:grid; grid-template-columns:repeat(3, 1fr); gap:6px; }
.hfb .hf-seF-stat > div{ border:2px solid var(--hf-line); border-radius:8px; padding:5px 6px; text-align:center; background:var(--paper); }
.hfb .hf-seF-stat b{ display:block; font:800 22px/1.05 var(--body); color:var(--hf-k); }
.hfb .hf-seF-stat span{ display:block; font-size:13px; line-height:1.22; color:var(--ink); margin-top:2px; }
.hfb .hf-seF-tf{ display:grid; grid-template-columns:70px 1fr 1fr; border:2px solid var(--hf-line); border-radius:7px; overflow:hidden; }
.hfb .hf-seF-tf > span{ padding:4px 6px; font:800 13px/1.2 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-seF-tf > b{ padding:5px 6px; font:700 13px/1.2 var(--body); color:var(--ink); background:var(--hf-grey); border-top:1px solid var(--hf-grey2); display:flex; align-items:center; }
.hfb .hf-seF-tf > button{ text-align:left; padding:5px 6px; min-height:44px; font:500 13px/1.22 var(--body); color:var(--ink); background:var(--paper); border:0; border-top:1px solid var(--hf-grey2); border-left:1px solid var(--hf-grey2); cursor:pointer; }
.hfb .hf-seF-tf > button.e{ color:var(--graphite); font-style:italic; }
.hfb .hf-seF-tf > button.ok{ background:color-mix(in srgb, var(--ok) 13%, var(--paper)); }
.hfb .hf-seF-tf > button.no{ background:color-mix(in srgb, var(--hf-red) 12%, var(--paper)); }
.hfb .hf-seF-tf > button.ok::after{ content:" ✓"; color:var(--ok); font-weight:800; }
.hfb .hf-seF-tf > button.no::after{ content:" ✗"; color:var(--hf-red); font-weight:800; }
.hfb .hf-seF-chips{ display:flex; flex-wrap:wrap; gap:4px; }
.hfb .hf-seF-chips button{ font:600 13px/1.1 var(--body); min-height:30px; padding:4px 8px; border-radius:99px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-seF-chips button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-seF-chips button.ok{ background:var(--ok); border-color:var(--ok); color:var(--paper); }
.hfb .hf-seF-chips button.no{ background:var(--hf-red); border-color:var(--hf-red); color:var(--paper); }
.hfb .hf-seF-chips button.miss{ border-color:var(--ok); border-style:dashed; }
.hfb .hf-seF-bl{ display:grid; gap:3px; }
.hfb .hf-seF-bl button{ display:grid; grid-template-columns:22px 1fr; gap:7px; align-items:start; text-align:left; font:500 13.5px/1.28 var(--body); padding:5px 7px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-seF-bl button .bx{ width:18px; height:18px; border:2px solid var(--hf-line); border-radius:4px; display:grid; place-items:center; font:800 13px/1 var(--body); margin-top:1px; }
.hfb .hf-seF-bl button[aria-pressed="true"] .bx{ background:var(--hf-line); color:var(--paper); }
.hfb .hf-seF-bl button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 11%, var(--paper)); }
.hfb .hf-seF-bl button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 10%, var(--paper)); text-decoration:line-through; text-decoration-color:var(--hf-red); }
.hfb .hf-seF-bl button.miss{ border-color:var(--ok); border-style:dashed; }
.hfb .hf-seF-bk{ font-size:15px; line-height:2.05; color:var(--ink); margin:0; }
.hfb .hf-seF-bk button{ font:700 14px/1.2 var(--body); padding:2px 8px; margin:0 1px; border-radius:6px; border:1.5px dashed var(--hf-hand); background:var(--paper); color:var(--hf-hand); cursor:pointer; }
.hfb .hf-seF-bk button.ok{ border:1.5px solid var(--ok); color:var(--ok); }
.hfb .hf-seF-bk button.no{ border:1.5px solid var(--hf-red); color:var(--hf-red); }
.hfb .hf-seF-tfq{ display:grid; gap:4px; }
.hfb .hf-seF-tfq > div{ display:grid; grid-template-columns:1fr auto; gap:6px; align-items:center; padding:3px 0; border-bottom:1px dotted var(--faint); }
.hfb .hf-seF-tfq .s{ font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-seF-tfq .s small{ display:block; font:600 13px/1.28 var(--body); color:var(--hf-hand); margin-top:2px; }
.hfb .hf-seF-tfq .ch{ display:flex; gap:3px; }
.hfb .hf-seF-tfq .ch button{ font:800 13px/1 var(--body); width:32px; height:30px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-seF-tfq .ch button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-seF-tfq > div.ok .s::after{ content:" ✓"; color:var(--ok); font-weight:800; }
.hfb .hf-seF-tfq > div.no .s::after{ content:" ✗"; color:var(--hf-red); font-weight:800; }
.hfb .hf-seF-tfq .s{ position:relative; } .hfb .hf-seF-tfq > div.ok .s, .hfb .hf-seF-tfq > div.no .s{ padding-inline-end:15px; } .hfb .hf-seF-tfq > div .s::after{ position:absolute; inset-inline-end:0; bottom:1px; }
.hfb .hf-seF-or{ display:grid; gap:6px; }
.hfb .hf-seF-or .slots{ display:grid; gap:4px; counter-reset:o; }
.hfb .hf-seF-or .slots span{ min-height:32px; display:flex; align-items:center; gap:7px; border:1.5px dashed var(--faint); border-radius:7px; padding:4px 8px; font:600 13.5px/1.25 var(--body); color:var(--ink); }
.hfb .hf-seF-or .slots span::before{ counter-increment:o; content:counter(o); flex:none; width:20px; height:20px; border-radius:50%; background:var(--hf-grey2); display:grid; place-items:center; font:800 12px/1 var(--body); }
.hfb .hf-seF-or .slots span.f{ border-style:solid; border-color:var(--hf-line); }
.hfb .hf-seF-or .slots span.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 11%, var(--paper)); }
.hfb .hf-seF-or .slots span.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 9%, var(--paper)); }
.hfb .hf-seF-meth{ border:2px solid var(--hf-k); border-radius:9px; padding:8px 10px; background:color-mix(in srgb, var(--hf-k) 6%, var(--paper)); }
.hfb .hf-seF-meth h5{ margin:0 0 4px; font:800 14px/1.1 var(--body); text-transform:uppercase; letter-spacing:.06em; color:var(--hf-k); }
.hfb .hf-seF-meth ol{ margin:0; padding-left:1.2em; }
.hfb .hf-seF-meth li{ font-size:14px; line-height:1.32; margin:0 0 2px; color:var(--ink); }
.hfb .hf-seF-plan{ display:grid; gap:4px; }
.hfb .hf-seF-plan > div{ display:grid; grid-template-columns:58px 1fr; gap:8px; align-items:center; }
.hfb .hf-seF-plan b.m{ font:800 18px/1 var(--body); color:var(--hf-k); text-align:center; border:2px solid var(--hf-k); border-radius:7px; padding:5px 0; }
.hfb .hf-seF-plan p{ margin:0; font-size:14px; line-height:1.3; color:var(--ink); }
.hf-ar .hf-seF-tag, .hf-ar .hf-seF-src, .hf-ar .hf-seF-rd .nm, .hf-ar .hf-seF-rd .bt button, .hf-ar .hf-seF-steps p, .hf-ar .hf-seF-stop > span:last-child, .hf-ar .hf-seF-card .hd, .hf-ar .hf-seF-card .lb, .hf-ar .hf-seF-card .tx, .hf-ar .hf-seF-card .pp, .hf-ar .hf-seF-legend span, .hf-ar .hf-seF-tabs button, .hf-ar .hf-seF-qs p, .hf-ar .hf-seF-hot .nm, .hf-ar .hf-seF-hot .m, .hf-ar .hf-seF-kn p, .hf-ar .hf-seF-two h5, .hf-ar .hf-seF-two p, .hf-ar .hf-seF-stat span, .hf-ar .hf-seF-tf > span, .hf-ar .hf-seF-tf > b, .hf-ar .hf-seF-chips button, .hf-ar .hf-seF-bl button, .hf-ar .hf-seF-bk, .hf-ar .hf-seF-tfq .s, .hf-ar .hf-seF-tfq .ch button, .hf-ar .hf-seF-or .slots span, .hf-ar .hf-seF-meth h5, .hf-ar .hf-seF-meth li, .hf-ar .hf-seF-plan p{ font-family:"IBM Plex Sans Arabic", var(--body); letter-spacing:0; text-transform:none; }
.hf-ar .hf-seF-tfq .s small{ font-family:"Aref Ruqaa", "Caveat", cursive; font-size:15px; line-height:1.4; }
.hf-ar .hf-seF-kn p, .hf-ar .hf-seF-card .tx, .hf-ar .hf-seF-qs p, .hf-ar .hf-seF-meth li, .hf-ar .hf-seF-plan p, .hf-ar .hf-seF-tfq .s, .hf-ar .hf-seF-steps p{ font-size:13.5px; line-height:1.5; }
.hf-ar .hf-seF-two p, .hf-ar .hf-seF-bl button{ font-size:13.5px; line-height:1.45; }
.hf-ar .hf-seF-kn p{ border-left:0; border-right:3px solid var(--hf-k); padding:2px 9px 2px 0; }
.hf-ar .hf-seF-hot .nm small{ margin-left:0; margin-right:4px; }
.hf-ar .hf-seF-bl button, .hf-ar .hf-seF-tf > button{ text-align:right; }
.hf-ar .hf-seF-tf > button{ border-left:0; border-right:1px solid var(--hf-grey2); }
.hf-ar .hf-seF-meth ol{ padding-left:0; padding-right:1.3em; }
.hf-ar .hf-seF-bk{ line-height:2.2; font-size:14.5px; }
.hf-ar .hf-seF-flow em{ margin-right:0; margin-left:2px; }
@media (prefers-reduced-motion: reduce){ .hfb .hf-seF-stop.on.pulse .hf-seF-n, .hfb .hf-seF-hot .tr i{ animation:none; } }
.hfb .hf-seF-g5{ background:var(--graphite); }
.hfb .hf-seF-rd{ gap:0; }
.hfb .hf-seF-rd .bt button{ height:22px; }
/* a written question of a past paper: the answer comes one point at a time */
.hfb .hf-seF-ask{ border:2px solid var(--hf-line); border-radius:8px; padding:7px 9px; background:var(--hf-grey); }
.hfb .hf-seF-ask .s{ margin:0 0 4px; font:700 12.5px/1.25 var(--body); color:var(--hf-k); }
.hfb .hf-seF-ask .q{ margin:0; font:600 14px/1.32 var(--body); color:var(--ink); }
.hfb .hf-seF-pts{ display:grid; gap:4px; }
.hfb .hf-seF-pts p{ margin:0; display:grid; grid-template-columns:20px 1fr; gap:6px; font-size:14px; line-height:1.31; color:var(--ink); }
.hfb .hf-seF-pts p > i{ width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); font-style:normal; text-align:center; }
.hfb .hf-seF-pts b, .hfb .hf-seF-tf > button b{ font-weight:700; }
.hfb .hf-seF-tf > button.q{ color:var(--hf-hand); font-weight:800; text-align:center; }
.hf-ar .hf-seF-pts p, .hf-ar .hf-seF-tf > button{ font-family:"IBM Plex Sans Arabic", var(--body); font-size:13.5px; line-height:1.48; }
.hf-ar .hf-seF-tf > button{ font-size:13px; }
.hf-ar .hf-seF-tf > button.q{ text-align:center; }
.hfb .hf-seF-mc{ border-bottom:1px dotted var(--faint); padding-bottom:6px; } .hfb .hf-seF-mc p{ margin:0 0 4px; font:600 14px/1.3 var(--body); color:var(--ink); } .hfb .hf-seF-mc > div{ display:flex; flex-wrap:wrap; gap:4px; }
.hfb .hf-seF-mc button{ font:600 13px/1.15 var(--body); min-height:28px; padding:3px 9px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); text-align:left; cursor:pointer; } .hfb .hf-seF-mc button[aria-pressed="true"]{ border-color:var(--hf-line); box-shadow:0 0 0 1px var(--hf-line); } .hfb .hf-seF-mc button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-seF-mc button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-seF-mc small{ display:block; margin-top:4px; font:600 13px/1.3 var(--body); color:var(--hf-hand); }.hfb .hf-seF-rd .rw{ grid-template-columns:22px 1fr auto; padding:0; } .hfb .hf-seF-rd .hf-seF-n{ width:20px; height:20px; } .hfb .hf-seF-rd .bt button{ height:21px; }
.hfb .hf-seF-map{ height:222px; } .hfb .hf-seF-stop{ width:68px; } .hfb .hf-seF-card{ height:162px; }
.hfb .hf-seF-hot > div{ grid-template-columns:18px 1fr 106px; } .hfb .hf-seF-hot .tr{ width:66px; }
.hfb .hf-seF-kit{ --fig-k:var(--hf-k); --fig-s:var(--hf-k); }
.hfb .hf-seF-tb{ display:grid; direction:ltr; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; } .hfb .hf-seF-tb > span{ padding:4px 7px; font:500 13.5px/1.28 var(--body); border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; } .hfb .hf-seF-tb > span.h{ font:800 13px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; } .hfb .hf-seF-tb > span.k{ font-weight:800; background:var(--hf-grey); }
.hfb .hf-seF-ln{ direction:ltr; text-align:left; font:600 13px/1.5 var(--mono); color:var(--ink); background:var(--hf-grey); border-left:4px solid var(--hf-k); border-radius:0 6px 6px 0; padding:6px 8px; font-variant-ligatures:none; } .hfb .hf-seF-ln > div{ white-space:pre; min-height:19px; } .hfb .hf-seF-ln sup, .hfb .hf-seF-wk sup{ font-size:.76em; line-height:0; }
.hfb .hf-seF-wk{ display:grid; gap:4px; } .hfb .hf-seF-wk .dn{ direction:ltr; display:flex; flex-wrap:wrap; gap:0 8px; justify-content:space-between; font:600 13.3px/1.35 var(--body); color:var(--ink); padding:3px 8px; border-radius:6px; background:color-mix(in srgb, var(--ok) 12%, var(--paper)); } .hfb .hf-seF-wk .dn b{ margin-left:auto; font-weight:800; white-space:nowrap; }
.hfb .hf-seF-wk .nw{ border:1.6px dashed var(--hf-k); border-radius:8px; padding:6px 8px; } .hfb .hf-seF-wk .nw > p{ margin:0 0 5px; font-size:13.8px; line-height:1.36; color:var(--ink); } .hf-ar .hf-seF-wk .nw > p{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-seF-wk .rw{ display:flex; gap:6px; align-items:center; } .hfb .hf-seF-wk .rw input{ flex:1 1 60px; min-width:0; width:60px; height:34px; box-sizing:border-box; direction:ltr; text-align:center; font:700 15px/1 var(--mono); border:1.5px solid var(--hf-line); border-radius:6px; background:var(--paper); color:var(--ink); } .hfb .hf-seF-wk .rw .hf-btn{ padding:8px 9px; }
.hfb .hf-seF-wk .nw > p.hf-seF-err{ margin:5px 0 0; color:var(--hf-red); font-weight:600; } .hfb .hf-seF-wk .hf-seF-lft{ margin:0; font-size:13px; color:var(--graphite); }
.hfb .hf-seF-fill{ width:100%; border-collapse:collapse; direction:ltr; font:600 13.5px/1.1 var(--body); color:var(--ink); } .hfb .hf-seF-fill th{ font:800 13px/1.2 var(--body); text-align:center; padding:2px; border-bottom:2px solid var(--hf-line); } .hfb .hf-seF-fill td{ text-align:center; padding:1px 2px; border-bottom:1px solid var(--hf-grey2); } .hfb .hf-seF-fill th:first-child, .hfb .hf-seF-fill td:first-child{ text-align:left; }
.hfb .hf-seF-fill input{ width:44px; height:27px; padding:0 2px; text-align:center; font:700 14px/1 var(--mono); border:1.5px solid var(--faint); border-radius:6px; background:var(--paper); color:var(--ink); } .hfb .hf-seF-fill input.ok{ border-color:var(--ok); box-shadow:0 0 0 1px var(--ok); } .hfb .hf-seF-fill input.no{ border-color:var(--hf-red); box-shadow:0 0 0 1px var(--hf-red); }
.hfb .hf-seF-dfd{ display:block; width:100%; height:auto; } .hfb .hf-seF-dfd circle, .hfb .hf-seF-dfd rect, .hfb .hf-seF-dfd path{ fill:none; stroke:var(--ink); stroke-width:1.6; } .hfb .hf-seF-dfd circle{ fill:color-mix(in srgb, var(--hf-k) 12%, var(--paper)); } .hfb .hf-seF-dfd rect{ fill:var(--paper); } .hfb .hf-seF-dfd path.hf-seF-fl{ stroke:var(--hf-k); stroke-width:2; } .hfb .hf-seF-dfd path.hf-seF-hd{ fill:var(--hf-k); stroke:none; } .hfb .hf-seF-dfd text{ font:700 13px var(--body); fill:var(--ink); text-anchor:middle; } .hfb .hf-seF-dfd text.hf-seF-dt{ fill:var(--hf-k); }
.hfb .hf-seF-mem{ display:grid; gap:7px; } .hfb .hf-seF-mem p{ margin:0; direction:ltr; text-align:left; font-size:14px; line-height:1.55; color:var(--ink); padding:2px 0 2px 9px; border-left:3px solid var(--hf-k); } .hfb .hf-seF-mem p small{ display:block; direction:rtl; text-align:right; font:500 13px/1.45 "IBM Plex Sans Arabic", var(--body); color:var(--graphite); }
.hfb .hf-seF-mem button{ font:700 13.5px/1.2 var(--body); padding:1px 7px; margin:0 1px; border-radius:5px; border:1.5px dashed var(--hf-hand); background:var(--paper); color:transparent; cursor:pointer; } .hfb .hf-seF-mem button.hf-seF-un{ border-style:solid; border-color:transparent; background:color-mix(in srgb, var(--hf-k) 14%, var(--paper)); color:var(--ink); }
.hfb .hf-seF-q1{ border:1.5px dashed var(--hf-k); border-radius:8px; padding:6px 8px; display:grid; gap:5px; } .hfb .hf-seF-q1 p{ margin:0; font-size:13.8px; line-height:1.34; color:var(--ink); } .hfb .hf-seF-q1 p b:first-child{ color:var(--hf-k); } .hfb .hf-seF-q1 > div{ display:flex; flex-wrap:wrap; gap:4px; direction:ltr; } .hfb .hf-seF-q1 button{ flex:1 1 auto; font:700 13px/1.15 var(--body); min-height:28px; padding:3px 8px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; } .hfb .hf-seF-q1 button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-seF-q1 button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); } .hfb .hf-seF-q1 p:last-child{ font-size:13px; min-height:17px; color:var(--hf-hand); font-weight:600; }
.hf-ar .hf-seF-q1 p{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-seF-chips.hf-seF-lgc button{ min-width:52px; min-height:34px; font:700 14.5px/1 var(--mono); }
.hfb .hf-seF-sent{ display:grid; gap:4px; } .hfb .hf-seF-sent > div{ display:grid; grid-template-columns:24px 1fr; gap:7px; align-items:start; border-bottom:1px dotted var(--faint); padding-bottom:4px; } .hfb .hf-seF-sent > div > b{ font:800 13px/22px var(--body); width:22px; height:22px; text-align:center; border-radius:6px; background:var(--hf-k); color:var(--paper); } .hfb .hf-seF-sent p{ margin:0; font-size:13.8px; line-height:1.3; color:var(--ink); direction:ltr; text-align:left; } .hfb .hf-seF-sent p i{ font-style:normal; font-weight:800; color:var(--hf-red); }
.hfb .hf-seF-uml{ display:grid; grid-template-columns:112px 1fr; gap:4px 10px; align-items:center; direction:ltr; } .hfb .hf-seF-uml svg{ width:112px; height:22px; display:block; } .hfb .hf-seF-uml path{ fill:none; stroke:var(--ink); stroke-width:1.8; } .hfb .hf-seF-uml path.hf-seF-u0{ fill:var(--paper); } .hfb .hf-seF-uml path.hf-seF-u1{ fill:var(--ink); } .hfb .hf-seF-uml p{ margin:0; font-size:13.5px; line-height:1.28; color:var(--ink); }
.hf-ar .hf-seF-uml p{ direction:rtl; text-align:right; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.45; }
.hfb .hf-seF-lg{ display:grid; gap:8px; } .hfb .hf-seF-lgfb{ margin:0; font-size:13.8px; line-height:1.35; min-height:20px; color:var(--ink); text-align:center; } .hfb .hf-seF-lggrid{ display:grid; grid-template-columns:repeat(4, 1fr); gap:5px; } .hfb .hf-seF-lggrid button{ min-height:34px; padding:2px; font:700 13px/1 var(--body); border:1.5px solid var(--hf-line); border-radius:7px; background:var(--paper); color:var(--ink); cursor:pointer; } .hfb .hf-seF-lggrid button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-seF-lggrid button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hf-ar .hf-seF-tfq .s bdi{ line-height:1.3; }
.hf-ar .hf-seF-lgfb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
`;
    document.head.appendChild(s);
  }

  /* ── the course: thirteen lectures in four groups ── */
  const LEC = [
    { n: 1, g: 1, en: 'Introduction to software engineering', ar: 'مقدمة هندسة السوفتوير', se: 'Introduction', sa: 'البداية', pp: ['4 finals, short questions only', 'أربع فاينلات، أسئلة قصيرة بس'],
      d: ['Write the IEEE definition, and name the attributes of good software and the four process activities.', 'تكتب تعريف الـ IEEE، وتقول صفات السوفتوير الكويس والأربع أنشطة.'] },
    { n: 2, g: 1, en: 'Life cycle and process models', ar: 'دورة الحياة والـ models', se: 'Life cycle', sa: 'دورة الحياة', pp: ['5 finals, written in every one', 'خمس فاينلات، ومقالي في كل واحد'],
      d: ['Write the five phases with one line each, and match every SDLC model with its most important feature.', 'تكتب الخمس مراحل بسطر لكل واحدة، وتوصّل كل SDLC model بأهم صفة فيه.'] },
    { n: 3, g: 1, en: 'Framework, maturity, reliability', ar: 'الـ framework والـ maturity', se: 'Framework', sa: 'الـ framework', pp: ['5 finals, 27 short questions', 'خمس فاينلات و 27 سؤال قصير'],
      d: ['Spot the one word that was changed in a sentence, and explain the three goals.', 'تمسك الكلمة اللي اتغيرت في الجملة، وتشرح الأهداف التلاتة.'] },
    { n: 4, g: 2, en: 'DevOps, requirements, SRS', ar: 'الـ DevOps والـ SRS', se: 'DevOps, SRS', sa: 'الـ DevOps', pp: ['2 finals; DevOps in the newest style', 'فاينلين، والـ DevOps في الشكل الجديد'],
      d: ['Draw the DevOps loop with its eight stages, and tell functional from non-functional.', 'ترسم دورة الـ DevOps بالتمن مراحل، وتفرّق الـ functional من الـ non-functional.'] },
    { n: 5, g: 2, en: 'Requirements and specification', ar: 'الـ requirements والـ specs', se: 'Specs', sa: 'الـ specs', pp: ['5 finals; 3 written questions', 'خمس فاينلات و 3 أسئلة مقالي'],
      d: ['Draw the two conceptual models, and give the three advantages of formal specifications.', 'ترسم الـ conceptual model الاتنين، وتكتب مميزات الـ formal specifications التلاتة.'] },
    { n: 6, g: 2, en: 'Design and data flow diagrams', ar: 'الـ design والـ DFD', se: 'Design, DFD', sa: 'الـ DFD', pp: ['Final 2025/26: a DFD, its dictionary, two choices', 'فاينل 2025/26: رسمة DFD والـ dictionary واختيارين'],
      d: ['Turn a short story into a context diagram, a level 1 DFD and a data dictionary.', 'تحوّل قصة قصيرة لـ context diagram و level 1 DFD و data dictionary.'] },
    { n: 7, g: 2, en: 'Design methods and notations', ar: 'طرق الـ design', se: 'Methods', sa: 'طرق الـ design', pp: ['5 finals, 20 short questions', 'خمس فاينلات و 20 سؤال قصير'],
      d: ['Write the five stages of formulating a design, and draw the payroll DFD.', 'تكتب الخمس مراحل بتوع الـ design، وترسم DFD المرتبات.'] },
    { n: 8, g: 3, en: 'Programming practice', ar: 'الـ programming practice', se: 'Coding', sa: 'البرمجة', pp: ['5 finals; 2 written questions', 'خمس فاينلات وسؤالين مقالي'],
      d: ['Compare top-down with bottom-up, and define information hiding and portability.', 'تقارن الـ top-down بالـ bottom-up، وتعرّف الـ information hiding والـ portability.'] },
    { n: 9, g: 3, en: 'UML diagrams', ar: 'رسومات الـ UML', se: 'UML', sa: 'الـ UML', pp: ['no final so far; lab material', 'ولا فاينل لحد دلوقتي، ومادة السكشن'],
      d: ['Read the lines of a class diagram, and tell include from extend.', 'تقرا خطوط الـ class diagram، وتفرّق الـ include من الـ extend.'] },
    { n: 10, g: 4, en: 'Project scheduling', ar: 'جدولة المشروع', se: 'Schedule', sa: 'الجدولة', pp: ['Final 2025/26: the network problem', 'فاينل 2025/26: مسألة الشبكة'],
      d: ['Get the durations, draw the network and the Gantt chart, and find the critical path.', 'تجيب المدد، وترسم الشبكة والـ Gantt، وتطلّع الـ critical path.'] },
    { n: 11, g: 4, en: 'Metrics, estimation, COCOMO', ar: 'الـ metrics والـ COCOMO', se: 'COCOMO', sa: 'الـ COCOMO', pp: ['all 6 finals, 14 written questions', 'الست فاينلات و 14 سؤال مقالي'],
      d: ['Calculate effort, time and persons by COCOMO, and effort from FP, SEL and Walston-Felix.', 'تحسب الجهد والوقت والأشخاص بالـ COCOMO، والجهد من الـ FP والـ SEL.'] },
    { n: 12, g: 3, en: 'Software testing', ar: 'الـ testing', se: 'Testing', sa: 'الـ testing', pp: ['all 6 finals, written in 5 of them', 'الست فاينلات، ومقالي في 5 منهم'],
      d: ['Explain the five stages in order, and write partitions and test cases for a small program.', 'تشرح الخمس مراحل بالترتيب، وتكتب partitions و test cases لبرنامج صغير.'] },
    { n: 13, g: 4, en: 'Quality assurance and reviews', ar: 'الـ SQA والمراجعات', se: 'SQA', sa: 'الـ SQA', pp: ['3 finals, always written', 'تلات فاينلات، ودايمًا مقالي'],
      d: ['Write the SQA definition with its seven jobs.', 'تكتب تعريف الـ SQA ومعاه السبع حاجات.'] }
  ];
  const ALL = LEC.map(l => l.n);
  // the six finals: sections and marks as printed
  const C = ['var(--seF-1)', 'var(--seF-3)', 'var(--seF-4)', 'var(--seF-2)'];
  const E5 = ['5 marks each', '5 درجات لكل واحد'], M1 = ['one mark each', 'درجة لكل سؤال'], Q20 = ['Q1', 20, C[0], ['10 choices, 10 true or false', '10 اختياري و 10 صح وغلط'], M1];
  const PAPERS = [
    { n: ['25/26', '25/26'], meta: ['Final 2025/2026 · 2 hours · 60 marks', 'فاينل 2025/2026 · ساعتين · 60 درجة'], s: [
      ['Q1', 20, C[0], ['20 choices', '20 اختياري'], ['Lecture 2: 8, Lecture 12: 5, Lecture 11: 3', 'محاضرة 2 فيها 8، ومحاضرة 12 فيها 5، ومحاضرة 11 فيها 3']],
      ['Q2', 20, C[1], ['DevOps; best SDLC; Tic-Tac-Toe DFD; its data dictionary', 'الـ DevOps، وأحسن SDLC، و DFD لعبة Tic-Tac-Toe، والـ dictionary بتاعها'], ['part marks not printed', 'درجة كل جزء مش مكتوبة']],
      ['Q3', 20, C[2], ['Network, Gantt, critical path; COCOMO; Paint test cases; partitions', 'الشبكة والـ Gantt، والـ COCOMO، و test cases الـ Paint، والـ partitions'], ['part marks not printed', 'درجة كل جزء مش مكتوبة']]] },
    { n: ['24/25', '24/25'], meta: ['Final 2024/2025 · 2 hours · 60 marks', 'فاينل 2024/2025 · ساعتين · 60 درجة'], s: [
      ['Q1', 10, C[0], ['10 true or false', '10 صح وغلط'], M1],
      ['Q2', 20, C[1], ['Testing stages; programming methodology; successful project; payroll DFD', 'مراحل الـ testing، والـ programming methodology، والمشروع الناجح، و DFD المرتبات'], E5],
      ['Q3', 30, C[2], ['SQA; framework goals; SEL and Walston-Felix; COCOMO in three models', 'الـ SQA، وأهداف الـ framework، والـ SEL، والـ COCOMO بالتلات موديلات'], ['5 + 5 + 5 + 15 for COCOMO', 'تلاتة بخمسة، والـ COCOMO لوحده بـ 15']]] },
    { n: ['23/24 S', '23/24 S'], meta: ['Final 2023/2024 · Spring term · 2 hours · 60 marks', 'فاينل 2023/2024 · الترم التاني · ساعتين · 60 درجة'], s: [
      Q20,
      ['Q2', 15, C[1], ['Successful project; life cycle; SEL and Walston-Felix', 'المشروع الناجح، ودورة الحياة، والـ SEL مع Walston-Felix'], E5],
      ['Q3', 15, C[2], ['Formulation of a design; COCOMO embedded', 'مراحل الـ design، والـ COCOMO بالـ embedded'], ['5 + 10 for COCOMO', 'الأول بـ 5 والـ COCOMO بـ 10']],
      ['Q4', 10, C[3], ['SQA; testing stages', 'الـ SQA، ومراحل الـ testing'], E5]] },
    { n: ['23/24 F', '23/24 F'], meta: ['Final 2023/2024 · First term · code CS 305 · 2 hours · 50 marks', 'فاينل 2023/2024 · الترم الأول · ساعتين · 50 درجة'], s: [
      Q20,
      ['Q2', 10, C[1], ['Life cycle; programming methodology', 'دورة الحياة، والـ programming methodology'], E5],
      ['Q3', 10, C[2], ['Successful project; COCOMO organic', 'المشروع الناجح، والـ COCOMO بالـ organic'], E5],
      ['Q4', 10, C[3], ['SQA; effort from 550 FP', 'الـ SQA، والجهد من الـ function points'], E5]] },
    { n: ['22/23', '22/23'], meta: ['Final 2022/2023 · code CS 305 · 2 hours · 50 marks', 'فاينل 2022/2023 · ساعتين · 50 درجة'], s: [
      Q20,
      ['Q2', 10, C[1], ['Testing stages; life cycle', 'مراحل الـ testing، ودورة الحياة'], E5],
      ['Q3', 10, C[2], ['Electronic mail model; W, E and N0', 'رسمة الـ electronic mail، ومسألة W و E و N0'], E5],
      ['Q4', 10, C[3], ['Formulation of a design; effort from 310 FP', 'مراحل الـ design، والجهد من الـ function points'], E5]] },
    { n: ['21/22', '21/22'], meta: ['Final 2021/2022 · code CS 305 · 2 hours · 50 marks', 'فاينل 2021/2022 · ساعتين · 50 درجة'], s: [
      Q20,
      ['Q2', 10, C[1], ['Life cycle; advantages of formal specifications', 'دورة الحياة، ومميزات الـ formal specifications'], E5],
      ['Q3', 10, C[2], ['Office system model; W, E and N0', 'رسمة الـ office system، ومسألة W و E و N0'], E5],
      ['Q4', 10, C[3], ['Testing stages; effort from 330 FP', 'مراحل الـ testing، والجهد من الـ function points'], E5]] }
  ];
  // written questions, counted from exams.json by script: [en, ar, finals out of 6, 1 = a calculation or a drawing]
  const HOT = [
    ['COCOMO', 'مسألة الـ COCOMO', 4, 1],
    ['Stages of testing', 'مراحل الـ testing', 4, 0],
    ['Life cycle phases', 'مراحل دورة الحياة', 4, 0],
    ['Quality assurance', 'الـ SQA', 3, 0],
    ['Successful project', 'المشروع الناجح', 3, 0],
    ['Effort from FP', 'الجهد من الـ FP', 3, 1],
    ['Programming method', 'الـ programming method', 2, 0],
    ['SEL, Walston-Felix', 'الـ SEL و Walston-Felix', 2, 1],
    ['W, E and N0', 'مسألة W و E و N0', 2, 1],
    ['Formulation of a design', 'مراحل الـ design', 2, 0],
    ['Conceptual model', 'الـ conceptual model', 2, 1],
    ['Draw a DFD', 'رسم الـ DFD', 2, 1],
    ['Network, critical path', 'الشبكة والـ critical path', 1, 1],
    ['Partitions', 'الـ partitions', 1, 1],
    ['Test cases of Paint', 'اختبار الـ Paint', 1, 0],
    ['DevOps with drawing', 'الـ DevOps بالرسم', 1, 1],
    ['Best SDLC, and why', 'أحسن SDLC وليه', 1, 0],
    ['Framework goals', 'أهداف الـ framework', 1, 0],
    ['Formal specifications', 'الـ formal specs', 1, 0]
  ];
  // short questions that came back: [finals, the sentence as the slide says it; <i> = the word that decides]
  const BACK = [
    [4, 'DFD: <i>each</i> stage is one distinct transformation.'],
    [4, 'A DFD document describes <i>data input</i>.'],
    [4, '<i>System design</i> produces software requirements.'],
    [3, 'Top-down needs a <i>hierarchical</i> structure.'],
    [3, 'Project management is the <i>first</i> layer.'],
    [3, 'Requirement: with <i>users and designers</i>.'],
    [3, 'Methodologies: <i>top-down functional design</i>.'],
    [3, 'A program: <i>interacting sub components</i>.'],
    [3, 'Support systems: the <i>full</i> life cycle.'],
    [3, 'Final validation: it <i>meets</i> users\' needs.'],
    [3, 'Detailed design: <i>internal</i> module designs.'],
    [3, 'Interface: <i>input and output constraints</i>.']
  ];
  const Num = ({ n }) => { const l = LEC[n - 1]; return html`<span className=${'hf-seF-n hf-seF-g' + l.g}>${n}</span>`; };
  const LV = [['shaky', 'مهزوز'], ['OK', 'نص نص'], ['solid', 'تمام']];
  function Ready() {
    const ar = useAr();
    const [r, setR] = H.K.useSlot('ready', {});
    return html`<div className="hf-seF-rd hf-in" role="group" aria-label=${ar ? 'إنت جاهز قد إيه' : 'How ready am I'}>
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
        : tt(ar, 'Nothing shaky. Go straight to the written questions.', 'مفيش حاجة مهزوزة. روح على طول للأسئلة المقالي.');
    return html`<p className="hf-hand" key=${msg}>${T(msg)}</p>`;
  }
  function Paper() {
    const ar = useAr();
    const [k, setK] = H.K.useSlot('paper', 0);
    const P = PAPERS[k], tot = P.s.reduce((a, x) => a + x[1], 0);
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-seF-tabs" role="group" aria-label=${ar ? 'الامتحانات' : 'Papers'}>${PAPERS.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x.n[ar ? 1 : 0]}</button>`)}</div>
      <p className="hf-seF-src">${P.meta[ar ? 1 : 0]}</p>
      <div className="hf-seF-bar" dir="ltr" key=${'b' + k}>${P.s.map(x => html`<span key=${x[0]} className="hf-in" style=${{ width: (x[1] / tot * 100) + '%', background: x[2] }}>${x[0]} · ${x[1]}</span>`)}</div>
      <div className="hf-seF-qs" key=${'q' + k}>${P.s.map(x => html`<div key=${x[0]} className="hf-in"><b className="q" style=${{ color: x[2] }}>${x[0]}</b><p>${T(x[3][ar ? 1 : 0])}<small>${T(x[4][ar ? 1 : 0])}</small></p></div>`)}</div>
    </div>`;
  }
  function Blanks({ id, parts }) {
    const ar = useAr();
    const [v, setV] = H.K.useSlot(id, {});
    const [ck, setCk] = H.K.useSlot(id + ':c', false);
    const bl = parts.filter(p => typeof p !== 'string');
    const right = parts.reduce((a, p, i) => a + (typeof p !== 'string' && v[i] === p.a ? 1 : 0), 0);
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <p className="hf-seF-bk">${parts.map((p, i) => typeof p === 'string' ? html`<${React.Fragment} key=${i}>${T(p)}</${React.Fragment}>`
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
      <div className="hf-seF-tfq">${items.map((x, i) => html`<div key=${i} className=${ck && v[i] != null ? (v[i] === x[2] ? 'ok' : 'no') : ''}>
        <span className="s">${T(x[ar ? 1 : 0])}${ck ? html`<small>${T(x[ar ? 4 : 3])}</small>` : null}</span>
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
    return html`<div className="hf-seF-or hf-in">
      <div className="slots">${steps.map((s, i) => { const x = seq[i]; return html`<span key=${i} className=${(x != null ? 'f' : '') + (ck && x != null ? (x === i ? ' ok' : ' no') : '')}>${x != null ? T(steps[x][ar ? 1 : 0]) : ''}</span>`; })}</div>
      <div className="hf-seF-chips">${left.map(i => html`<button key=${i} onClick=${() => { setCk(false); setSeq(seq.concat(i)); }}>${T(steps[i][ar ? 1 : 0])}</button>`)}</div>
      <div className="hf-row">
        <button className="hf-btn solid" disabled=${seq.length < steps.length} onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button>
        <button className="hf-btn" onClick=${() => { setSeq(steps.map((_, i) => i)); setCk(true); }}>${ar ? 'اعرض الترتيب' : 'Show the order'}</button>
        <button className="hf-btn" disabled=${!seq.length} onClick=${() => { setSeq([]); setCk(false); }}>${ar ? 'امسح' : 'Clear'}</button>
        ${ck && html`<span className="hf-score">${ar ? html`<bdi>${right} / ${steps.length}</bdi>` : right + ' / ' + steps.length}</span>`}
      </div></div>`;
  }
  const Kn = ({ items }) => html`<div className="hf-seF-kn hf-in">${items.map((x, i) => html`<p key=${i} className=${x[0] === '~' ? 'ly' : ''}>${T(x[0] === '~' ? x.slice(1) : x)}</p>`)}</div>`;
  const Meth = ({ title, items }) => html`<div className="hf-seF-meth hf-in"><h5>${title}</h5><ol>${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol></div>`;
  function Ans({ id, src, q, pts }) {
    const ar = useAr();
    const [n, setN] = H.K.useSlot(id, 0);
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-seF-ask" dir="ltr"><p className="s">${src}</p><p className="q">${T(q)}</p></div>
      ${n === 0 ? html`<p className="hf-hand">${tt(ar, 'Write your own points first. Then uncover ours.', 'اكتب نقطك إنت الأول، وبعدين اكشف بتاعتنا.')}</p>` : null}
      <div className="hf-seF-pts">${pts.slice(0, n).map((x, i) => html`<p key=${i} className="hf-in"><i>${i + 1}</i>${T(x[ar ? 1 : 0])}</p>`)}</div>
      <div className="hf-row">
        <button className="hf-btn solid" disabled=${n >= pts.length} onClick=${() => setN(n + 1)}>${ar ? 'النقطة الجاية' : 'Next point'}</button>
        <button className="hf-btn" onClick=${() => setN(n >= pts.length ? 0 : pts.length)}>${n >= pts.length ? (ar ? 'خبّي' : 'Hide') : (ar ? 'اعرض الكل' : 'Show all')}</button>
        <span className="hf-score"><bdi dir="ltr">${n} / ${pts.length}</bdi></span>
      </div></div>`;
  }
  function MCs({ id, items }) {
    const ar = useAr(), [v, setV] = H.K.useSlot(id, {}), [ck, setCk] = H.K.useSlot(id + ':c', false);
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>${items.map((x, i) => html`<div key=${i} className="hf-seF-mc" dir="ltr"><p>${T(x[0])}</p><div>${x[1].map((o, j) => ck && j !== x[2] && j !== v[i] ? null : html`<button key=${j} aria-pressed=${String(v[i] === j)} className=${ck ? (j === x[2] ? 'ok' : v[i] === j ? 'no' : '') : ''} onClick=${() => { setCk(false); setV(Object.assign({}, v, { [i]: j })); }}>${o}</button>`)}</div>${ck ? html`<small dir=${ar ? 'rtl' : 'ltr'}>${T(x[ar ? 4 : 3])}</small>` : null}</div>`)}
      <div className="hf-row"><button className="hf-btn solid" disabled=${!Object.keys(v).length} onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { const o = {}; items.forEach((x, i) => { o[i] = x[2]; }); setV(o); setCk(true); }}>${ar ? 'اعرض الإجابات' : 'Show the answers'}</button>${ck && html`<span className="hf-score"><bdi dir="ltr">${items.filter((x, i) => v[i] === x[2]).length} / ${items.length}</bdi></span>`}</div></div>`;
  }
  const POS = [[10, 0], [30, 0], [50, 0], [70, 0], [90, 0], [90, 1], [70, 1], [50, 1], [30, 1], [10, 1], [10, 2], [30, 2], [50, 2]], ROWY = [16, 92, 168];
  function CourseMap() {
    const ar = useAr();
    const [pick, setPick] = H.K.useSlot('map', null);
    const [cur, setCur] = useState(pick == null ? 0 : pick);
    const auto = pick == null && !calm();
    useEffect(() => { if (!auto) return; const id = setInterval(() => setCur(c => (c + 1) % LEC.length), 2600); return () => clearInterval(id); }, [auto]);
    const X = x => ar ? 100 - x : x;
    const pts = [[10, 0], [90, 0], [90, 1], [10, 1], [10, 2], [50, 2]].map(([x, r]) => X(x) + ',' + ROWY[r]).join(' ');
    const l = LEC[cur];
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '8px' }}>
      <div className="hf-seF-map">
        <svg viewBox="0 0 100 222" preserveAspectRatio="none" aria-hidden="true"><polyline points=${pts} fill="none" stroke="var(--hf-line)" strokeWidth="3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" /></svg>
        ${LEC.map((s, i) => html`<button key=${s.n} className=${'hf-seF-stop' + (i === cur ? ' on' + (auto ? ' pulse' : '') : '')} style=${{ left: X(POS[i][0]) + '%', top: (ROWY[POS[i][1]] - 15) + 'px' }} aria-pressed=${String(i === cur)} onClick=${() => { setCur(i); setPick(i); }}><${Num} n=${s.n} /><span>${ar ? s.sa : s.se}</span></button>`)}
      </div>
      <div className="hf-seF-card" key=${cur}>
        <p className="hd"><${Num} n=${l.n} />${ar ? l.ar : l.en}</p>
        <p className="lb">${tt(ar, 'After it you must be able to', 'بعدها لازم تعرف')}</p>
        <p className="tx">${T(l.d[ar ? 1 : 0])}</p>
        <p className="pp">${tt(ar, 'Asked in: ', 'جت في: ')}${T(l.pp[ar ? 1 : 0])}</p>
      </div>
    </div>`;
  }
  function Hot() {
    const ar = useAr();
    return html`<div className="hf-seF-hot hf-in">${HOT.map((h, i) => html`<div key=${i}><span className="r">${i + 1}</span><span className="nm">${h[ar ? 1 : 0]}</span>
      <span className="bx" dir="ltr"><span className="tr"><i className=${h[3] ? 'hf-seF-c25' : 'hf-seF-c24'} style=${{ width: (h[2] / 6 * 66) + 'px', animationDelay: calm() ? '0s' : i * 0.05 + 's' }}></i></span><span className="v">${h[2]} / 6</span></span></div>`)}</div>`;
  }
  const Back = () => html`<div className="hf-seF-sent hf-in" dir="ltr">${BACK.map((b, i) => html`<div key=${i}><b>${b[0]}</b><p dangerouslySetInnerHTML=${{ __html: b[1] }}></p></div>`)}</div>`;
  const f2 = v => v.toFixed(2), up = s => '<sup>' + s + '</sup>';
  const Ln = ({ l }) => html`<div className="hf-seF-ln hf-in" dir="ltr">${l.map((x, i) => html`<div key=${i} dangerouslySetInnerHTML=${{ __html: x || ' ' }}></div>`)}</div>`;
  const TB = ({ cols, rows }) => html`<div className="hf-seF-tb hf-in" dir="ltr" style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
  // a calculation solved with the reader: type the next number (1% off is fine) or ask for it; solved lines stay on the page
  function Work({ id, steps, done }) {
    const ar = useAr(), [st, set] = H.K.useSlot(id, { n: 0, v: '', m: 0 }), s = steps[st.n], out = q => (q.d != null ? q.v.toFixed(q.d) : f2(q.v)) + (q.u ? ' ' + q.u : '');
    const next = () => set({ n: st.n + 1, v: '', m: 0 });
    const check = () => { const x = String(st.v).replace(/[,\s$]/g, ''), ok = /^\d*\.?\d+$/.test(x) && Math.abs(+x - s.v) <= Math.max(Math.abs(s.v) * .01, .006); if (ok) next(); else set({ n: st.n, v: st.v, m: 1 }); };
    return html`<div className="hf-seF-wk hf-in">${steps.slice(0, st.n).map((q, i) => html`<div key=${i} className="dn"><span dangerouslySetInnerHTML=${{ __html: q.l }}></span><b>= ${out(q)}</b></div>`)}
      ${s ? html`<div className="nw"><p>${T(s.ask[ar ? 1 : 0])}</p><div className="rw"><input type="text" inputMode="decimal" value=${st.v} aria-label=${ar ? 'إجابتك' : 'Your answer'} onInput=${e => set({ n: st.n, v: e.target.value, m: 0 })} onChange=${() => {}} onKeyDown=${e => { if (e.key === 'Enter') check(); }} />
          <button className="hf-btn solid" disabled=${!st.v} onClick=${check}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${next}>${ar ? 'ورّيني' : 'Show me'}</button></div>
          ${st.m ? html`<p className="hf-seF-err">${ar ? 'لسه. راجع الأقواس والثوابت.' : 'Not yet. Check the brackets and the constants.'}</p>` : null}</div>
        <p className="hf-seF-lft">${ar ? `خطوة ${st.n + 1} من ${steps.length}` : `Step ${st.n + 1} of ${steps.length}`}</p>`
      : html`<div className="hf-row"><span className="hf-score">${T(done[ar ? 1 : 0])}</span><button className="hf-btn" onClick=${() => set({ n: 0, v: '', m: 0 })}>${ar ? 'من الأول' : 'Again'}</button></div>`}</div>`;
  }
  // the same problem in several versions: tabs, each with its own question and its own steps
  function Works({ id, tabs }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':t', 0), x = tabs[k];
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>${tabs.length > 1 ? html`<div className="hf-seF-tabs" dir="ltr">${tabs.map((y, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${y.n}</button>`)}</div>` : null}
      <div className="hf-seF-ask" dir="ltr"><p className="s">${x.src}</p><p className="q">${T(x.q)}</p></div><${Work} key=${k} id=${id + ':' + k} steps=${x.steps} done=${x.done} /></div>`;
  }
  const CO = { o: ['organic', '2.4', '1.05', '0.38'], s: ['semi-detached', '3.0', '1.12', '0.35'], e: ['embedded', '3.6', '1.20', '0.32'] };
  const coco = (m, k) => { const [, a, b, d] = CO[m], E = +a * k ** +b, D = 2.5 * E ** +d; return { a, b, d, E, D, P: E / D, R: k * 1000 / E }; };
  const coS = (m, k, { loc, prod } = {}) => { const r = coco(m, k), nm = CO[m][0];
    return [loc && { ask: [`LOC to KLOC first: ${loc} / 1000.`, `الأول حوّل السطور لـ KLOC: اقسم ${loc} على 1000.`], l: `KLOC = ${loc} / 1000`, v: k, d: String(k).includes('.') ? 1 : 0 },
      { ask: [`<b>Effort</b>, ${nm}: a (KLOC)${up('b')} with a = ${r.a}, b = ${r.b}.`, `الـ <b>effort</b> بثوابت الـ ${nm}: <bdi dir="ltr">a = ${r.a}, b = ${r.b}</bdi>`], l: `E = ${r.a} × (${k})${up(r.b)}`, v: r.E, u: 'PM' },
      { ask: [`<b>Time</b> from the effort: 2.5 (E)${up('d')} with d = ${r.d}.`, `الـ <b>time</b> من الـ effort: <bdi dir="ltr">2.5 (E)${up(r.d)}</bdi>`], l: `T = 2.5 × (${f2(r.E)})${up(r.d)}`, v: r.D, u: 'months' },
      { ask: ['<b>Persons</b> (average staffing): E / T.', 'الـ <b>persons</b>: اقسم الـ E على الـ T.'], l: `P = ${f2(r.E)} / ${f2(r.D)}`, v: r.P, u: 'persons' },
      prod && { ask: ['<b>Productivity</b>: LOC / E. Lines here, not KLOC.', 'الـ <b>productivity</b>: السطور على الـ E. هنا LOC مش KLOC.'], l: `LOC / E = ${Math.round(k * 1000)} / ${f2(r.E)}`, v: r.R, d: 1, u: 'LOC/PM' }].filter(Boolean); };
  const SW = { sel: ['SEL', 1.4, .93, 4.6, .26], wf: ['Walston-Felix', 5.2, .91, 4.1, .36] };
  // D months given: size first, then effort
  const swS = (m, D) => { const [, a, b, c, d] = SW[m], L = (D / c) ** (1 / d), E = a * L ** b;
    return [{ ask: [`Turn the duration formula round: L = (D / ${c})${up('1/' + d)}.`, `اقلب معادلة المدة: <bdi dir="ltr">L = (D / ${c})${up('1/' + d)}</bdi>`], l: `L = (${D} / ${c})${up('1/' + d)}`, v: L, u: 'KLOC' },
      { ask: [`Now the effort: E = ${a} × L${up(b)}.`, `دلوقتي الجهد: <bdi dir="ltr">E = ${a} × L${up(b)}</bdi>`], l: `E = ${a} × (${f2(L)})${up(b)}`, v: E, u: 'PM' }]; };
  const cx = (n1, n2, V, P) => { const W = V + P, N1 = n1 * Math.log2(n1), N2 = n2 * Math.log2(n2), E = n1 * N2 * (N1 + N2) * Math.log2(n1 + n2) / (2 * n2), R = E ** (2 / 3), M = .559 * W ** 1.177; return { W, N1, N2, E, R, M, N0: R / 3000 * M }; };
  const cxS = (n1, n2, V, P) => { const r = cx(n1, n2, V, P); return [
    { ask: ['<b>W</b> = V(G) + P.', 'الـ <b>W</b>: اجمع الـ V(G)‎ والـ P.'], l: `W = ${V} + ${P}`, v: r.W, d: 0 },
    { ask: [`<b>N1</b> = n1 × log2(n1). Calculator: log(${n1}) / log(2).`, `الـ <b>N1</b>: اضرب n1 في الـ log2 بتاعه. على الآلة: <bdi dir="ltr">log(${n1}) / log(2)</bdi>`], l: `N1 = ${n1} × log2(${n1})`, v: r.N1, d: 0 },
    { ask: ['<b>N2</b> = n2 × log2(n2).', 'الـ <b>N2</b>: نفس الكلام مع n2.'], l: `N2 = ${n2} × log2(${n2})`, v: r.N2 },
    { ask: ['<b>E</b>: the long formula. The whole product is divided by 2 × n2.', 'الـ <b>E</b>: عوّض في المعادلة الطويلة، واقسم الناتج كله على ضعف n2.'], l: `${n1}×${+r.N2.toFixed(2)}×${+(r.N1 + r.N2).toFixed(2)}×log2(${n1 + n2})/${2 * n2}`, v: r.E, d: 1 },
    { ask: ['The first bracket: E' + up('2/3') + ' / 3000.', 'القوس الأول: <bdi dir="ltr">E' + up('2/3') + ' / 3000</bdi>'], l: `${r.R.toFixed(2)} / 3000`, v: r.R / 3000, d: 5 },
    { ask: ['The second bracket: 0.559 × W' + up('1.177') + '.', 'القوس التاني: <bdi dir="ltr">0.559 × W' + up('1.177') + '</bdi>'], l: `0.559 × ${r.W}${up('1.177')}`, v: r.M },
    { ask: ['<b>N0</b>: multiply the two brackets.', 'الـ <b>N0</b>: اضرب القوسين.'], l: `N0 = ${(r.R / 3000).toFixed(5)} × ${f2(r.M)}`, v: r.N0, d: 1, u: 'errors' }]; };
  // function points: the example of the notes, all average weights
  const FP = { n: [20, 12, 10, 4, 2], w: [4, 5, 4, 10, 7] }, FPT = FP.n.reduce((a, x, i) => a + x * FP.w[i], 0);

  // the solver and the network drawings come with the Lecture 10 visuals, the conceptual models with the Lecture 5 ones: wait for them, and ask for them when no visual has been opened yet
  function Lazy({ g, fig, draw }) { const kit = H.K.useKit(), [, tick] = useState(0);
    useEffect(() => { if (window[g]) return; const id = setInterval(() => { if (window[g]) { clearInterval(id); tick(1); } }, 120); return () => clearInterval(id); }, []);
    return html`<div className="hf-seF-kit hf-in">${window[g] ? draw(window[g]) : html`<div style=${{ display: 'none' }}><${kit.FigBlock} name=${fig} nosave=${true} /></div>`}</div>`; }
  const Kit10 = p => html`<${Lazy} g="SE10" fig="se-10-net" ...${p} />`, Kit5 = p => html`<${Lazy} g="SE5" fig="se-5-office" ...${p} />`;
  // our own project: A 4; B 6 and C 3 after A; D 5 after B; E 7 after C; F 2 after D and E. Two paths, 17 and 16 days
  const PV = { unit: ['days', 'يوم'], w: 214, bw: 74, lab: 20, step: 5, t: [['A', 4, []], ['B', 6, ['A']], ['C', 3, ['A']], ['D', 5, ['B']], ['E', 7, ['C']], ['F', 2, ['D', 'E']]], pos: { A: [107, 0], B: [50, 1], C: [164, 1], D: [50, 2], E: [164, 2], F: [107, 3] } };
  // the mock: A 3; B 5 and C 4 after A; D 6 after B and C; E 2 after C; F 3 after D and E. 17 days
  const MK = { unit: ['days', 'يوم'], w: 214, bw: 74, lab: 20, step: 5, t: [['A', 3, []], ['B', 5, ['A']], ['C', 4, ['A']], ['D', 6, ['B', 'C']], ['E', 2, ['C']], ['F', 3, ['D', 'E']]] }, OWN = { pv: PV, mk: MK };
  const proj = (S, k) => OWN[k] ? { P: OWN[k], sol: S.solve(OWN[k].t) } : { P: S.DATA[k], sol: S.SOL[k] };
  const HD = { d: 'Dur', p: 'After', es: 'ES', ef: 'EF', ls: 'LS', lf: 'LF', sl: 'Slack' };
  function FillIn({ S, id, k, show, ask }) {
    const ar = useAr(), { P, sol } = proj(S, k), [v, setV] = H.K.useSlot(id, {}), [chk, setChk] = H.K.useSlot(id + ':c', false), ids = P.t.map(x => x[0]);
    const cell = (i, c) => i + ':' + c, good = (i, c) => String(v[cell(i, c)] == null ? '' : v[cell(i, c)]).trim() === String(sol.by[i][c]), all = ids.length * ask.length, n = ids.reduce((a, i) => a + ask.filter(c => good(i, c)).length, 0);
    const showAll = () => { const o = {}; ids.forEach(i => ask.forEach(c => { o[cell(i, c)] = String(sol.by[i][c]); })); setV(o); setChk(true); };
    return html`<div><table className="hf-seF-fill"><thead><tr><th></th>${[...show, ...ask].map(c => html`<th key=${c}>${HD[c]}</th>`)}</tr></thead><tbody>${ids.map(i => html`<tr key=${i}><td>${S.short(P, i)}</td>
      ${show.map(c => html`<td key=${c}>${c === 'p' ? sol.by[i].p.map(q => S.short(P, q)).join(', ') || '-' : sol.by[i][c]}</td>`)}
      ${ask.map(c => html`<td key=${c}><input inputMode="numeric" autoComplete="off" maxLength="3" aria-label=${HD[c] + ' of ' + S.full(P, i)} className=${chk && v[cell(i, c)] ? (good(i, c) ? 'ok' : 'no') : ''} value=${v[cell(i, c)] || ''} onChange=${e => { setChk(false); setV(Object.assign({}, v, { [cell(i, c)]: e.target.value.replace(/[^0-9]/g, '') })); }} /></td>`)}</tr>`)}</tbody></table>
      <div className="hf-row" style=${{ marginTop: '7px' }}><button className="hf-btn solid" onClick=${() => setChk(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${showAll}>${ar ? 'ورّيني' : 'Show me'}</button>${chk && html`<span className="hf-score"><bdi dir="ltr">${n} / ${all}</bdi></span>`}</div></div>`;
  }
  const Fill = p => html`<${Kit10} draw=${S => html`<${FillIn} S=${S} ...${p} />`} />`;
  function PathIn({ S, id, k }) {
    const ar = useAr(), { P, sol } = proj(S, k), [pk, setPk] = H.K.useSlot(id, []), [chk, setChk] = H.K.useSlot(id + ':c', false);
    const want = sol.crit[0], ok = want.length === pk.length && want.every(q => pk.includes(q)), sum = sol.order.filter(q => pk.includes(q)).map(q => sol.by[q].d);
    const say = !pk.length ? (ar ? 'دوس على المربعات.' : 'Tap the boxes.') : !chk ? '' : ok ? (ar ? 'صح! ده أطول مسار.' : 'Right! The longest path.') : pk.some(q => !sol.by[q].crit) ? (ar ? 'فيه task مش critical.' : 'One of them is not critical.') : (ar ? 'لسه ناقص task.' : 'A task is still missing.');
    return html`<div><${S.Net} P=${P} sol=${sol} picked=${pk} seen=${() => chk && ok} onTap=${q => { setChk(false); setPk(pk.includes(q) ? pk.filter(x => x !== q) : pk.concat(q)); }} />
      <div className="hf-row" style=${{ marginTop: '6px' }}><button className="hf-btn solid" disabled=${!pk.length} onClick=${() => setChk(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { setPk(want.slice()); setChk(true); }}>${ar ? 'ورّيني' : 'Show me'}</button><b dir="ltr" style=${{ font: '700 13.5px/1.2 var(--mono)', color: 'var(--ink)' }}>${sum.length ? sum.join('+') + ' = ' + sum.reduce((a, b) => a + b, 0) : ''}</b></div><p className="hf-hand" style=${{ minHeight: '22px', marginTop: '4px' }}>${say}</p></div>`;
  }
  const Path = p => html`<${Kit10} draw=${S => html`<${PathIn} S=${S} ...${p} />`} />`;
  const Gantt = ({ k, ...o }) => html`<${Kit10} draw=${S => { const { P, sol } = proj(S, k); return html`<${S.Gantt} P=${P} sol=${sol} ...${o} />`; }} />`;

  // draw the exam figure yourself: tap two boxes to join them, tap them again to take the line away
  function WireIn({ S, id, P }) {
    const ar = useAr(), [mine, setMine] = H.K.useSlot(id, []), [sel, setSel] = useState(null);
    const all = P.links.map(l => S.key(l[0], l[1])), on = all.map((k, j) => mine.includes(k) ? j : -1).filter(j => j >= 0), wrong = mine.filter(k => !all.includes(k));
    const tap = a => { if (sel == null) { setSel(a); return; } if (sel !== a) { const k = S.key(sel, a); setMine(mine.includes(k) ? mine.filter(x => x !== k) : mine.concat(k)); } setSel(null); };
    const done = on.length === all.length && !wrong.length;
    const msg = done ? (ar ? 'كاملة! ارسمها في الورقة من غير ما تبص.' : 'Complete! Now draw it on paper without looking.') : wrong.length ? (ar ? 'الخط الأحمر المتقطع مش في رسمة السلايد. دوس على نفس الاتنين عشان يتشال.' : 'The red dashed line is not in the slide. Tap the same two boxes to remove it.') : sel != null ? (ar ? 'اخترت <bdi dir="ltr">' + S.nm(P, sel) + '</bdi>. دوس على المربع التاني.' : 'You picked ' + S.nm(P, sel) + '. Tap the box to join it to.') : (ar ? 'دوس على شكلين ورا بعض عشان توصلهم.' : 'Tap two shapes, one after the other, to join them.');
    return html`<div><${S.Net} P=${P} on=${on} mark=${sel != null ? { [sel]: 'on' } : {}} wrong=${wrong.map(k => [k[0], k[1]])} tap=${tap} />
      <p className="hf-p small" style=${{ minHeight: '40px' }}>${T(msg)}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => { setSel(null); setMine(all.slice()); }}>${ar ? 'ورّيني' : 'Show me'}</button><button className="hf-btn" onClick=${() => { setSel(null); setMine([]); }}>${ar ? 'امسح' : 'Clear'}</button><span className="hf-score"><bdi dir="ltr">${on.length} / ${all.length}</bdi></span></div></div>`;
  }
  const Wire = ({ id, which }) => html`<${Kit5} draw=${S => html`<${WireIn} S=${S} id=${id} P=${S[which]} />`} />`;
  // boundary values of a range; the answer is computed from the range
  const RNG = [
    { a: 5, b: 5, chips: [0, 1, 4, 5, 6, 10], n: 'Exam 1', en: 'Number of inputs: exactly 5.', ar: 'عدد المدخلات: 5 بالظبط.' },
    { a: 100, b: 999, chips: [9, 50, 99, 100, 500, 999, 1000, 5000], n: 'Exam 2', en: 'Each value: a 3-digit integer, 100 or more.', ar: 'قيمة كل مدخل: 3 أرقام، من 100 وطالع.' },
    { a: 2, b: 7, chips: [0, 1, 2, 5, 7, 8, 20], n: 'Ours 1', en: 'Ours: the program accepts 2 to 7 inputs.', ar: 'من عندنا: البرنامج بياخد من 2 لـ 7 مدخلات.' },
    { a: 10, b: 99, chips: [0, 5, 9, 10, 40, 99, 100, 700], n: 'Ours 2', en: 'Ours: each value is a positive 2-digit integer.', ar: 'من عندنا: كل قيمة رقم موجب من خانتين.' }];
  function PartLab() {
    const ar = useAr(), [k, setK] = H.K.useSlot('pl:k', 0), [pick, setPick] = H.K.useSlot('pl', {}), [seen, setSeen] = H.K.useSlot('pl:s', {});
    const r = RNG[k], mine = pick[k] || [], must = [...new Set([r.a - 1, r.a, r.b, r.b + 1])], inside = x => x > r.a && x < r.b, needMid = r.b > r.a + 1;
    const miss = must.filter(x => !mine.includes(x)), mid = mine.filter(inside), extra = mine.filter(x => !must.includes(x) && !inside(x));
    const Lx = xs => '<bdi dir="ltr">' + xs.join(', ') + '</bdi>', put = v => setPick(Object.assign({}, pick, { [k]: v })), mark = v => setSeen(Object.assign({}, seen, { [k]: v }));
    const msg = !seen[k] ? (needMid ? (ar ? 'اختار الحدين، واللي بره كل حد بواحد، وقيمة واحدة من النص.' : 'Choose both boundaries, one step outside each, and one middle value.') : (ar ? 'اختار العدد الصح، وأقل منه بواحد، وأكتر منه بواحد.' : 'Choose the right number, one less and one more.'))
      : miss.length ? (ar ? 'ناقصك: ' : 'Still missing: ') + Lx(miss)
        : extra.length ? (ar ? 'دي زيادة، ومجموعتها متغطية خلاص: ' : 'Extra, and that group is already covered: ') + Lx(extra)
          : needMid && mid.length !== 1 ? (ar ? 'محتاج قيمة <b>واحدة</b> بس من النص.' : 'You need exactly <b>one</b> middle value.')
            : (ar ? 'تمام! كل مجموعة ليها قيمة، والحدود كلها متغطية.' : 'Right! Every partition has a value and every boundary is covered.');
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '8px' }}>
      <div className="hf-seF-tabs" dir="ltr">${RNG.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x.n}</button>`)}</div>
      <p className="hf-p"><b>${T(ar ? r.ar : r.en)}</b></p>
      <div className="hf-seF-chips hf-seF-lgc" dir="ltr">${r.chips.map(x => html`<button key=${x} aria-pressed=${String(mine.includes(x))} onClick=${() => { put(mine.includes(x) ? mine.filter(y => y !== x) : mine.concat(x)); mark(false); }}>${x}</button>`)}</div>
      <p className="hf-p small" style=${{ minHeight: '44px' }}>${T(msg)}</p>
      <div className="hf-row"><button className="hf-btn solid" disabled=${!mine.length} onClick=${() => mark(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { put(must.concat(needMid ? [r.chips.find(inside)] : [])); mark(true); }}>${ar ? 'ورّيني' : 'Show me'}</button></div></div>`;
  }
  // context diagram and level 1 DFD in one shape: two processes write to the store, two read from it
  const head = (x, y, d) => d === 'd' ? `M${x - 5} ${y - 8}L${x} ${y}L${x + 5} ${y - 8}Z` : d === 'r' ? `M${x - 8} ${y - 5}L${x} ${y}L${x - 8} ${y + 5}Z` : `M${x + 8} ${y - 5}L${x} ${y}L${x + 8} ${y + 5}Z`;
  const TTT = { who: ['Human', 'Player'], sys: ['Tic-Tac-Toe', 'Software'], i: 'move', o: 'display', st: 'board', w: [['validate-', 'move', '0.2'], ['play-', 'move', '0.3']], r: [['display-', 'board', '0.1'], ['check-', 'winner', '0.4']], out: ['game', 'result'] };
  const GSS = { who: ['Player'], sys: ['Guess', 'Game'], i: 'guess', o: 'reply', st: 'round', w: [['validate-', 'guess', '0.1'], ['pick-', 'secret', '0.2']], r: [['compare-', 'guess', '0.3'], ['count-', 'tries', '0.4']], out: ['hint', 'tries'] };
  const LBS = { who: ['Member'], sys: ['Library', 'System'], i: 'request', o: 'answer' };
  const lines3 = (x, y, a) => a.map((s, i) => html`<text key=${i} x=${x} y=${y + (i - (a.length - 1) / 2) * 15 + 4.5}>${s}</text>`);
  const Ctx = ({ P }) => html`<svg className="hf-seF-dfd hf-in" viewBox="0 0 320 92" role="img" aria-label=${`Context diagram: ${P.who.join(' ')} sends ${P.i} to ${P.sys.join(' ')} 0 and receives ${P.o}`}>
    <rect x="4" y="22" width="78" height="48" /><circle cx="266" cy="46" r="44" /><path className="hf-seF-fl" d="M82 34H216" /><path className="hf-seF-hd" d=${head(224, 34, 'r')} /><path className="hf-seF-fl" d="M224 60H92" /><path className="hf-seF-hd" d=${head(83, 60, 'l')} />
    ${lines3(43, 46, P.who)}${lines3(266, 46, P.sys.concat('0'))}<text className="hf-seF-dt" x="152" y="27">${P.i}</text><text className="hf-seF-dt" x="152" y="77">${P.o}</text></svg>`;
  const L1D = ({ P }) => html`<svg className="hf-seF-dfd hf-in" viewBox="0 0 320 244" role="img" aria-label=${`Level 1 DFD: ${P.w.concat(P.r).map(a => a.join(' ')).join(', ')} around the data store ${P.st}`}>
    <path className="hf-seF-fl" d="M4 40H46" /><path className="hf-seF-hd" d=${head(55, 40, 'r')} /><text className="hf-seF-dt" x="24" y="31">${P.i}</text>
    <circle cx="93" cy="40" r="37" /><circle cx="226" cy="40" r="37" />${lines3(93, 40, P.w[0])}${lines3(226, 40, P.w[1])}
    <path className="hf-seF-fl" d="M116 69V100" /><path className="hf-seF-hd" d=${head(116, 108, 'd')} /><path className="hf-seF-fl" d="M203 69V100" /><path className="hf-seF-hd" d=${head(203, 108, 'd')} />
    <path d="M92 110H228M92 134H228" /><text x="160" y="127">${P.st}</text>
    <path className="hf-seF-fl" d="M116 136V167" /><path className="hf-seF-hd" d=${head(116, 175, 'd')} /><path className="hf-seF-fl" d="M203 136V167" /><path className="hf-seF-hd" d=${head(203, 175, 'd')} />
    <circle cx="93" cy="204" r="37" /><circle cx="226" cy="204" r="37" />${lines3(93, 204, P.r[0])}${lines3(226, 204, P.r[1])}
    <path className="hf-seF-fl" d="M56 204H14" /><path className="hf-seF-hd" d=${head(4, 204, 'l')} /><text className="hf-seF-dt" x="28" y="195">${P.out[0]}</text><path className="hf-seF-fl" d="M263 204H305" /><path className="hf-seF-hd" d=${head(316, 204, 'r')} /><text className="hf-seF-dt" x="291" y="195">${P.out[1]}</text></svg>`;
  // the life cycle figure of the slide: four steps down, and one tall box with an arrow back to each of them
  const Stairs = () => html`<svg className="hf-seF-dfd hf-in" viewBox="0 0 320 208" role="img" aria-label="Life cycle figure: Requirements, Design, Implementation, Testing as steps going down; Operations and Maintenance on the right with an arrow back to each step">
    <rect x="222" y="6" width="94" height="196" />${lines3(269, 104, ['Operations', 'and', 'Maintenance'])}
    ${['Requirements', 'Design', 'Implementation', 'Testing'].map((s, i) => { const x = 4 + i * 26, y = 6 + i * 52; return html`<g key=${s}><rect x=${x} y=${y} width="112" height="38" /><text x=${x + 56} y=${y + 23}>${s}</text><path className="hf-seF-fl" d=${`M222 ${y + 19}H${x + 121}`} /><path className="hf-seF-hd" d=${head(x + 113, y + 19, 'l')} />${i < 3 ? html`<path d=${`M${x + 40} ${y + 38}V${y + 52}`} />` : null}</g>`; })}</svg>`;
  // learn by heart: the sentence of the slide with its key words covered; «...» = a covered word
  function Mem({ id, items }) {
    const ar = useAr(), [o, setO] = H.K.useSlot(id, {});
    let k = 0; const P = items.map(x => x[0].split(/(«[^»]*»)/).filter(Boolean).map(s => s[0] === '«' ? { k: k++, w: s.slice(1, -1) } : s));
    const all = k, n = Object.values(o).filter(Boolean).length;
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '8px' }}><div className="hf-seF-mem">${P.map((ps, i) => html`<p key=${i}>${ps.map((s, j) => typeof s === 'string' ? html`<span key=${j} dangerouslySetInnerHTML=${{ __html: s }}></span>` : html`<button key=${j} className=${o[s.k] ? 'hf-seF-un' : ''} aria-label=${o[s.k] ? s.w : 'Covered words'} onClick=${() => setO(Object.assign({}, o, { [s.k]: !o[s.k] }))}>${s.w}</button>`)}${ar ? html`<small>${T(items[i][1])}</small>` : null}</p>`)}</div>
      <div className="hf-row"><button className="hf-btn solid" onClick=${() => { const v = {}; if (n < all) for (let i = 0; i < all; i++) v[i] = true; setO(v); }}>${n < all ? (ar ? 'اكشف الكل' : 'Uncover all') : (ar ? 'غطّي الكل' : 'Cover all')}</button><span className="hf-score"><bdi dir="ltr">${n} / ${all}</bdi></span></div></div>`;
  }
  // one quick check at the foot of a lecture page (ours)
  function One({ id, q, o, a, w }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, null);
    return html`<div className="hf-seF-q1 hf-in"><p><b>${ar ? 'سؤال سريع من عندنا: ' : 'Quick check (ours): '}</b>${T(q[ar ? 1 : 0])}</p><div>${o.map((x, j) => html`<button key=${j} className=${p == null ? '' : j === a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setP(j)}>${x}</button>`)}</div>
      <p>${p == null ? '' : T((p === a ? (ar ? 'صح. ' : 'Right. ') : (ar ? 'لأ. ' : 'No. ')) + w[ar ? 1 : 0])}</p></div>`;
  }
  // the lines of a class diagram: [line, end mark, its class, text, dashed]
  const UML = [
    ['M2 11H110', '', '', ['<b>Association</b>: the two classes are connected.', 'الـ <b>association</b>: فيه علاقة بين الاتنين.']],
    ['M26 11H110', 'M2 11L14 4L26 11L14 18Z', 'hf-seF-u0', ['<b>Aggregation</b>: whole and part; the part can live alone.', 'الـ <b>aggregation</b>: كل وجزء، والجزء يعيش لوحده.']],
    ['M26 11H110', 'M2 11L14 4L26 11L14 18Z', 'hf-seF-u1', ['<b>Composition</b>: the part cannot live without the whole.', 'الـ <b>composition</b>: الجزء مايعيشش من غير الكل.']],
    ['M2 11H94', 'M94 3L110 11L94 19Z', 'hf-seF-u0', ['<b>Generalization</b>: triangle at the parent.', 'الـ <b>generalization</b>: المثلث عند الـ parent.']],
    ['M2 11H108', 'M99 4L109 11L99 18', '', ['<b>Dependency</b>: dashed arrow.', 'الـ <b>dependency</b>: سهم مقطع.'], 1],
    ['M2 11H94', 'M94 3L110 11L94 19Z', 'hf-seF-u0', ['<b>Realization</b>: dashed, with a triangle.', 'الـ <b>realization</b>: مقطع ومعاه مثلث.'], 1]];
  function Uml() { const ar = useAr(); return html`<div className="hf-seF-uml hf-in">${UML.map((u, i) => [html`<svg key=${'s' + i} viewBox="0 0 112 22" aria-hidden="true"><path d=${u[0]} strokeDasharray=${u[4] ? '6 4' : null} />${u[1] ? html`<path className=${u[2]} d=${u[1]} />` : null}</svg>`, html`<p key=${'p' + i}>${T(u[3][ar ? 1 : 0])}</p>`])}</div>`; }
  // the DevOps infinity loop drawn as on the slide: two rings and a crossed middle (Release passes over Plan)
  const LP = [
    { n: 'PLAN', c: '#c0322b', tools: [] }, { n: 'CODE', c: '#1d6fb8', arc: [78, -45, -135], tools: ['Confluence', 'Jira', 'Git'] },
    { n: 'BUILD', c: '#15803d', arc: [78, -135, -225], tools: ['sbt', 'Maven'] }, { n: 'TEST', c: '#b45309', arc: [78, 135, 45], tools: ['Selenium', 'JUnit'] },
    { n: 'RELEASE', c: '#15803d', tools: ['Jenkins', 'Codeship'] }, { n: 'DEPLOY', c: '#b45309', arc: [242, -135, -45], tools: ['DC/OS', 'Docker', 'AWS'] },
    { n: 'OPERATE', c: '#c0322b', arc: [242, -45, 45], tools: ['Chef', 'Ansible', 'Kubernetes'] }, { n: 'MONITOR', c: '#1d6fb8', arc: [242, 45, 135], tools: ['Nagios', 'Splunk', 'Datadog'] }];
  const CW = { I: 0.34, M: 0.9, O: 0.8, D: 0.76, P: 0.68, R: 0.7, N: 0.76, U: 0.74, C: 0.74, E: 0.62, L: 0.58, T: 0.64, A: 0.74, Y: 0.68, B: 0.7, S: 0.66 };   // letter widths of the bold font, in em
  const LR = 58, LY = 78, rad = a => a * Math.PI / 180, r1 = v => Math.round(v * 10) / 10;
  const lpt = (cx, a, r) => [r1(cx + r * Math.cos(rad(a))), r1(LY + r * Math.sin(rad(a)))];
  const larc = (cx, a, b, r) => `M${lpt(cx, a, r).join(' ')} A${r} ${r} 0 0 ${b > a ? 1 : 0} ${lpt(cx, b, r).join(' ')}`;
  // on = the lit stage (-1: all of them), show(j) = is the name written yet, side = write Dev / Ops in the rings
  function Loop({ on = -1, show = () => true, side }) {
    const dim = j => on >= 0 && on !== j, col = j => dim(j) ? `color-mix(in srgb, ${LP[j].c} 26%, var(--paper))` : LP[j].c;
    const ink = j => ({ fill: dim(j) ? 'var(--ink)' : '#fff', font: '700 14px var(--body)' });
    const band = j => html`<path key=${'b' + j} d=${LP[j].arc ? larc(LP[j].arc[0], LP[j].arc[1], LP[j].arc[2], LR) : j ? 'M119 119 L201 37' : 'M201 119 L119 37'} fill="none" strokeWidth="32" style=${{ stroke: col(j) }} />`;
    const tip = j => { const a = LP[j].arc, s = a && a[2] > a[1] ? 1 : -1, p = a ? lpt(a[0], a[2], LR) : j ? [201, 37] : [119, 37], q = Math.SQRT1_2, d = a ? [-s * Math.sin(rad(a[2])), s * Math.cos(rad(a[2]))] : j ? [q, -q] : [-q, -q];
      const pts = [[p[0] - d[1] * 16, p[1] + d[0] * 16], [p[0] + d[0] * 10, p[1] + d[1] * 10], [p[0] + d[1] * 16, p[1] - d[0] * 16]].map(v => v.map(r1).join(' '));
      return html`<path key=${'t' + j} d=${'M' + pts.join(' L')} strokeWidth="2" style=${{ fill: col(j), stroke: 'var(--paper)' }} />`; };
    const word = j => { const w = show(j) ? LP[j].n : '?', a = LP[j].arc;
      if (!a) return html`<text key=${'w' + j} textAnchor="middle" transform=${j ? 'translate(163.5 81.5) rotate(-45)' : 'translate(127.5 52.5) rotate(45)'} style=${ink(j)}>${w}</text>`;
      // letters are placed one by one along the ring; k: which way the word is read, up: 1 when the letters point away from the middle
      const k = j === 1 || j === 5 || j === 6 ? 1 : -1, r = LR - 5 * k, W = [...w].map(c => CW[c] || 0.68), all = W.reduce((x, y) => x + y, 0);
      let at = (a[1] + a[2]) / 2 + (a[2] > a[1] ? 5 : -5) - k * all * 7 * 180 / Math.PI / LR;
      return html`<g key=${'w' + j}>${[...w].map((c, i) => { const g = at + k * W[i] * 7 * 180 / Math.PI / LR; at += k * W[i] * 14 * 180 / Math.PI / LR; const p = lpt(a[0], g, r);
        return html`<text key=${i} textAnchor="middle" transform=${`translate(${p[0]} ${p[1]}) rotate(${r1(g + 90 * k)})`} style=${ink(j)}>${c}</text>`; })}</g>`; };
    return html`<svg viewBox="0 0 320 156" role="img" aria-label="Infinity loop: Plan, Code, Build, Test, Release, Deploy, Operate, Monitor, and back to Plan. Release crosses over Plan in the middle." style=${{ display: 'block', width: '100%', height: 'auto', maxWidth: '420px', margin: '0 auto' }}>
      ${[0, 1, 2, 3, 5, 6, 7].map(band)}<path d="M125 113 L195 43" fill="none" strokeWidth="37" style=${{ stroke: 'var(--paper)' }} />${band(4)}${[0, 1, 2, 3, 4, 5, 6, 7].map(tip)}${[0, 1, 2, 3, 4, 5, 6, 7].map(word)}
      ${side && [['Dev ‡', 78], ['Ops ‡', 242]].map(([s, x]) => html`<text key=${s} x=${x} y="83" textAnchor="middle" style=${{ fill: 'var(--ink)', font: '800 16px var(--body)' }}>${s}</text>`)}</svg>`;
  }

  // put the eight names back on the empty loop, in the right order
  const MIX = [5, 2, 7, 0, 4, 1, 6, 3], cap1 = s => s[0] + s.slice(1).toLowerCase();
  function LoopGame() {
    const ar = useAr(), [n, setN] = H.K.useSlot('lg', 0), [bad, setBad] = H.K.useSlot('lg:b', null), done = n >= 8;
    const say = done ? (ar ? 'برافو! وبعد Monitor نرجع لـ Plan، والدورة مش بتخلص.' : 'Done! After Monitor we go back to Plan: the loop never ends.')
      : bad != null ? (ar ? 'مش دي. ' : 'Not that one. ') + (n ? (ar ? `إيه اللي بييجي بعد ${cap1(LP[n - 1].n)}؟` : `What comes after ${cap1(LP[n - 1].n)}?`) : (ar ? 'هنبدأ بإيه قبل ما نكتب كود؟' : 'What do we do before writing any code?'))
      : n ? (ar ? `تمام. واللي بعد ${cap1(LP[n - 1].n)}؟` : `Good. What comes after ${cap1(LP[n - 1].n)}?`) : (ar ? 'ابدأ بالمرحلة الأولى.' : 'Start with stage 1.');
    return html`<div className="hf-seF-lg hf-in"><div dir="ltr"><${Loop} show=${j => j < n} /></div>
      <p className="hf-seF-lgfb">${H.K.T(say)}</p>
      <div className="hf-seF-lggrid" dir="ltr">${MIX.map(j => html`<button key=${j} className=${j < n ? 'ok' : bad === j ? 'no' : ''} disabled=${j < n} onClick=${() => { if (j === n) { setN(n + 1); setBad(null); } else setBad(j); }}>${cap1(LP[j].n)}</button>`)}</div>
      <div className="hf-row"><button className="hf-btn" onClick=${() => { setN(0); setBad(null); }}>${ar ? 'من الأول' : 'Start again'}</button><button className="hf-btn" onClick=${() => { setN(8); setBad(null); }}>${ar ? 'ورّيني الحل' : 'Show the answer'}</button><span className="hf-score"><bdi dir="ltr">${n} / 8</bdi></span></div></div>`;
  }

  const S = s => '<span class="ltr">' + s + '</span>', D = s => '<bdi dir="ltr">' + s + '</bdi>';
  H.chapters.se.final = {
    title: 'One Word Was Changed', kicker: 'Final revision', run: 'final revision',
    ar: { title: 'فيه كلمة اتغيرت', kicker: 'المراجعة النهائية', run: 'المراجعة النهائية' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Box, Bullets, Talk, Fireside, Chat, Fig, Sort, Match, MCQ, Go, Grow, Gap } = K;
      const A = kit.lang === 'ar';
      const t = (en, ar) => A ? ar : en;
      const X = (en, ar) => T(A ? ar : en);
      const L = xs => xs.map(x => x[A ? 1 : 0]);
      // the doctors' questions (quiz items with src) from any lecture, with the site's Arabic whys; matched on question and options
      const AQ = n => (window.AR && window.AR.se && window.AR.se.lectures && window.AR.se.lectures[n] && window.AR.se.lectures[n].quiz) || [];
      const txt = x => (String(x.q) + ' || ' + x.o.map(o => o[0]).join(' | ')).replace(/<[^>]+>/g, '');
      const find = re => { for (const l of kit.course.lectures) { const i = l.quiz.findIndex(x => !!x.src && re.test(txt(x))); if (i >= 0) return { q: l.quiz[i], why: AQ(l.n)[i] }; } return {}; };
      const mq = (id, re) => { const r = find(re); return html`<${MCQ} id=${id} q=${r.q} why=${r.why} />`; };
      const page = (el, sec) => ({ el, sec });
      const p = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const h2 = (en, ar) => html`<${H2}>${t(en, ar)}</${H2}>`;
      const hand = (en, ar) => html`<${Hand}>${t(en, ar)}</${Hand}>`;
      const tag = (en, ar) => html`<span className="hf-seF-tag hf-in">${t(en, ar)}</span>`;
      const LT = n => tag('Lecture ' + n, 'محاضرة ' + n);
      const sec = n => t('L' + n + ' · ' + LEC[n - 1].en, 'محاضرة ' + n + ' · ' + LEC[n - 1].ar);
      const kn = items => html`<${Kn} items=${L(items)} />`;
      const know = (n, h, items, one) => page(html`${LT(n)}${h2(h[0], h[1])}${kn(items)}${one ? html`<${One} id=${'one' + n} ...${one} />` : null}`, sec(n));
      const fig = (name, en, ar, s) => page(html`<${Fig} name=${name} head=${t(en, ar)} />`, s);
      const watch = (en, ar) => html`<${Box} kind="watch" title=${t('Watch it!', 'خلّي بالك!')}>${p(en, ar)}</${Box}>`;
      const meth = (en, ar, items) => html`<${Meth} title=${t(en, ar)} items=${L(items)} />`;
      const ask = (src, q) => html`<div className="hf-seF-ask hf-in" dir="ltr"><p className="s">${src}</p><p className="q">${T(q)}</p></div>`;
      const plan = rows => html`<div className="hf-seF-plan hf-in">${rows.map((x, i) => html`<div key=${i}><b className="m" dir="ltr">${x[0]}</b><p>${T(x[A ? 2 : 1])}</p></div>`)}</div>`;
      const grow = () => html`<${Grow} />`;
      const right = ['Done. That is the full answer.', 'خلصت. دي الإجابة كاملة.'];
      // sentences of the finals, some cut with "...": [sentence, true?, the fix, the fix in Arabic]; the statement stays in English
      const TF = [
        ["Modularity defines how software systems shouldn't be structured.", false, '<b>should</b> be structured.', 'الصح <b>should</b>.'],
        ['A detailed design phase then produces the external module designs ...', false, '<b>internal</b> module designs.', 'الصح <b>internal</b>.'],
        ["A final validation step then assures that the completed product doesn't meets users' needs.", false, 'It <b>meets</b> them.', 'الصح إنه <b>meets</b>.'],
        ['Support systems ... from early requirements through early test and field support.', false, 'through <b>final</b> test.', 'الصح <b>final</b> test.'],
        ['The software requirements are generally produced by the system design activity.', true, 'Strange, but it is the slide sentence.', 'غريبة، بس دي جملة السلايد.'],
        ['... document describes how data input is transformed to be output, with one stage in the diagram representing distinct transformation.', false, 'DFD: <b>each</b> stage. In 4 finals.', 'الصح <b>each</b> stage، وجت في 4 فاينلات.'],
        ['Mathematical verification of software design correctness is easy and expensive process.', false, '<b>difficult</b> and expensive.', 'الصح <b>difficult</b>.'],
        ['Software specification is part of this design process where the design is expressed in a low-level abstract way.', false, '<b>high-level</b>.', 'الصح <b>high-level</b>.'],
        ['The software specification is made up of abstract definitions of S/W components, user services.', false, 'components, <b>not</b> user services.', 'الصح إنها <b>not</b> user services.'],
        ['A non-functional system requirement is some restriction or constraint placed on the system service.', true, 'The definition.', 'ده التعريف بالنص.'],
        ['Software project management is the second layer of the software engineering process.', false, 'the <b>first</b> layer.', 'الصح <b>first</b>.'],
        ['Function-oriented software metrics are direct measures of software ...', false, '<b>indirect</b>. Size-oriented is direct.', 'الصح <b>indirect</b>. والـ size-oriented هو الـ direct.'],
        ['Planning ... combines the measurement techniques and estimation methods without risk analysis.', false, '<b>with</b> risk analysis.', 'الصح <b>with</b>.'],
        ['Acceptance testing is the process of testing the system with real data.', true, 'The last stage.', 'دي آخر مرحلة.'],
        ['Integrity is the extent to which access to software or data by authorized persons can be controlled.', false, '<b>unauthorized</b> persons.', 'الصح <b>unauthorized</b>.']
      ].map(([s, v, w, a]) => { const q = '<bdi dir="ltr" style="display:block;text-align:left">' + s + '</bdi>'; return [q, q, v, w, a]; });
      return [
        page(html`${h2('How to use this book', 'إزاي تستخدم الكتاب')}
          <div className="hf-seF-steps hf-in">${L([
            ['Rate yourself, one tap per lecture.', 'قيّم نفسك، دوسة لكل محاضرة.'],
            ['Take a pen: solve the questions, most asked first.', 'هات قلم: حل الأسئلة، والأكتر تكرارًا الأول.'],
            ['Read the lectures fast, then do the mock.', 'اقرا المحاضرات بسرعة، وبعدها الامتحان التجريبي.']]).map((x, i) => html`<p key=${i}><b>${i + 1}</b><span>${T(x)}</span></p>`)}</div>
          <${Ready} /><${ReadySum} />`, t('How to use this book', 'إزاي تستخدم الكتاب')),

        page(html`<div className="hf-open hf-in"><div className="hf-chap"><span className="n">★</span><span className="t">${A ? html`المراجعة النهائية<br/>هندسة السوفتوير` : html`Final revision<br/>Software Engineering`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('One Word Was Changed', 'فيه كلمة اتغيرت')}</${H1}></div>
          <${Talk} who="bug">${X('I took a slide sentence, changed <b>each</b> to <b>one</b>, and put it in a final. Then I did it again, in <b>four</b> of them!', 'خدت جملة من السلايد، وغيّرت <b>each</b> لـ <b>one</b>، وحطيتها في الفاينل. وعملتها تاني في <b>أربع</b> امتحانات!')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${X('Then I only need to know the sentence better than you do.', 'يبقى محتاج أحفظ الجملة أحسن منك بس.')}</${Talk}>
          ${p('Everything here comes from the lectures and from <b>six real finals</b>, 2021/22 to 2025/26. The finals have no official key: the written answers are ours, checked against the lectures and the doctors\' revision sheet.', 'كل اللي هنا من المحاضرات ومن <b>6 فاينلات حقيقية</b>، من 2021/22 لـ 2025/26. الفاينلات مالهاش إجابة رسمية، فالإجابات المقالي من عندنا، ومتراجعة على المحاضرات وشيت الدكاترة.')}
          ${p('<b>‡</b> means: not in the slides, or the slide has a slip.', 'علامة <b>‡</b> معناها إن المعلومة مش في السلايدز، أو السلايد فيها غلطة.')}`),

        page(html`${h2('The whole course on one line', 'المادة كلها على خط واحد')}<${CourseMap} />${hand('tap a stop to see what it asks of you', 'دوس على أي محطة وشوف مطلوب منك إيه')}`, t('The big picture', 'الصورة الكبيرة')),

        page(html`${h2('Open up a final', 'افتح ورقة الفاينل')}<${Paper} />${grow()}${hand('S = Spring term, F = First term', 'حرف S يعني الترم التاني، و F الترم الأول')}`, t('Anatomy of the final', 'تشريح الفاينل')),
        page(html`${h2('Hot list 1: written', 'الأكتر تكرارًا: المقالي')}<${Hot} />
          <div className="hf-seF-legend"><span><i className="hf-seF-c24"></i>${t('write it', 'كتابة')}</span><span><i className="hf-seF-c25"></i>${t('calculate or draw', 'حساب أو رسم')}</span></div>`, t('The hot lists', 'الأكتر تكرارًا')),
        page(html`${h2('Hot list 2: short', 'الأكتر تكرارًا: القصير')}
          ${p('Our short form of each sentence. The number = how many finals. <b>Red</b> decides.', 'الجمل مختصرة مننا، والرقم عدد الفاينلات، و <b>الأحمر</b> هو اللي بيحسم.')}
          <${Back} />`),
        page(html`${h2('Two styles of paper', 'شكلين للورقة')}
          ${kn([
            ['<b>Old style</b>, 2021/22 to 2024/25: 10 to 20 sentences copied from the older slides, then essays, mostly 5 marks each. The same essays return.', '<b>الشكل القديم</b> من 2021/22 لـ 2024/25: من 10 لـ 20 جملة منقولة من السلايدز القديمة، وبعدها مقالات أغلبها بـ 5 درجات، ونفس المقالات بترجع.'],
            ['<b>New style</b>, 2025/26: 20 choices on the new lectures, then <b>draw and solve</b>: DevOps, a DFD, a network, partitions.', '<b>الشكل الجديد</b> 2025/26: عشرين اختياري على المحاضرات الجديدة، وبعدها <b>ارسم وحل</b>: الـ DevOps و DFD وشبكة و partitions.'],
            ['<b>COCOMO</b> is in both styles. It is the most asked problem.', 'الـ <b>COCOMO</b> موجود في الشكلين، وهو أكتر مسألة بتيجي.'],
            ['Papers up to 2023/24 (first term) carry the older code CS 305, but the same lectures.', 'الورق لحد الترم الأول 2023/24 عليه الكود القديم CS 305، بس نفس المحاضرات.']])}
          ${watch('This counts the past. It promises nothing about the next paper. Prepare both styles.', 'ده عدّ للي فات، ومش وعد باللي جاي. جهّز نفسك للشكلين.')}`),

        // ── the written questions, most asked first ──
        page(html`${tag('Asked in 4 of 6', 'جه في 4 من 6')}${h2('COCOMO: four lines', 'الـ COCOMO: أربع سطور')}
          <${Ln} l=${['E = a × (KLOC)<sup>b</sup>        person-months', 'T = 2.5 × (E)<sup>d</sup>        months', 'P = E / T              persons', 'LOC / E                productivity ‡']} />
          <${TB} cols="1.5fr .6fr .7fr .7fr" rows=${[['Model', 'a', 'b', 'd'], ['Organic', '2.4', '1.05', '0.38'], ['Semi-detached', '3.0', '1.12', '0.35'], ['Embedded', '3.6', '1.20', '0.32']]} />
          ${p('<b>Memory:</b> a climbs by 0.6, d falls by 0.03. The 2.5 never changes.', '<b>للحفظ:</b> الـ a بتزيد 0.6، والـ d بتقل 0.03، والـ 2.5 ثابتة.')}
          ${p('<b>Which model?</b> ‡ Application: organic. Utility (editor, compiler): semi-detached. System (operating system): embedded.', '<b>أنهي موديل؟</b> ‡ الـ application يبقى organic، والـ utility زي الـ compiler يبقى semi-detached، والـ system زي الـ OS يبقى embedded.')}
          ${watch('KLOC goes in the first line only. The <b>time</b> takes <b>E</b>, not KLOC.', 'الـ KLOC في أول سطر بس. الـ <b>time</b> بياخد الـ <b>E</b> مش الـ KLOC.')}`, t('Problem 1 · COCOMO', 'مسألة 1 · الـ COCOMO')),
        page(html`${tag('Past paper', 'امتحان سابق')}<${Works} id="co1" tabs=${[{ n: '25/26', src: 'Final 2025/26 · Q3 (c)', q: 'Calculate COCOMO effort, TDEV, average staffing, and productivity for an application project that is estimated to be 39,800 lines of code.', steps: coS('o', 39.8, { loc: 39800, prod: true }), done: ['About 8 persons for about 15 months.', 'حوالي 8 أشخاص في حوالي 15 شهر.'] }]} />
          ${hand('application = organic: that word is the hidden step', 'كلمة application معناها organic، ودي الخطوة المستخبية')}`),
        page(html`${tag('Past paper · 15 marks', 'امتحان سابق · 15 درجة')}<${Works} id="co2" tabs=${[['Organic', 'o'], ['Semi', 's'], ['Embedded', 'e']].map(([n, m]) => ({ n, src: 'Final 2024/25 · Q3 (D)', q: 'Analyze a project was estimated to be 400 KLOC, then calculate for each three models: effort, time, person required.', steps: coS(m, 400), done: right }))} />
          ${p('<b>Look:</b> the time is almost the same in the three (about 38 months). The difference is in the persons: 34, 64, 127.', '<b>لاحظ:</b> الوقت تقريبًا واحد في التلاتة، حوالي 38 شهر. الفرق في الأشخاص: 34 وبعدها 64 وبعدها 127.')}`),
        page(html`${tag('Past papers', 'امتحانات سابقة')}<${Works} id="co3" tabs=${[{ n: '23/24 S', src: 'Final 2023/24 Spring · Q3 (B) · 10 marks', q: 'Analyze a project was estimated to be 4000 LOC. Calculate for <b>embedded</b> model of development: effort, time, person required.', steps: coS('e', 4, { loc: 4000 }), done: ['19 PM, about 3 persons.', 'النتيجة 19 PM، وحوالي 3 أشخاص.'] },
            { n: '23/24 F', src: 'Final 2023/24 First term · Q3 (B) · 5 marks', q: 'Analyze a project was estimated to be 4000 LOC, then calculate for <b>organic</b> model of development: effort, time, person required.', steps: coS('o', 4, { loc: 4000 }), done: ['About 2 persons for 6 months.', 'حوالي شخصين في 6 شهور.'] }]} />
          ${watch('4000 LOC is <b>4</b> KLOC. Putting 4000 in the formula is the easy mistake. "400 KLOC" is ready: do not divide.', 'الرقم 4000 LOC يبقى <b>4</b> KLOC. واللي يحط 4000 في المعادلة يخسر السؤال. لكن 400 KLOC جاهزة، ماتقسمهاش.')}`),
        page(html`${tag('Your turn (ours)', 'دورك (من عندنا)')}<${Works} id="co4" tabs=${[{ n: 'Compiler', src: 'Our variant 1', q: 'A <b>compiler</b> is estimated to be 25,000 lines of code. Find effort, time, persons and productivity.', steps: coS('s', 25, { loc: 25000, prod: true }), done: ['Compiler = utility = semi-detached.', 'الـ compiler يعني utility، يعني semi-detached.'] },
            { n: 'Flight control', src: 'Our variant 2', q: 'A real-time <b>flight control</b> system is estimated to be 60 KLOC. Find effort, time and persons.', steps: coS('e', 60), done: ['Real-time system = embedded.', 'سيستم real-time يعني embedded.'] }]} />
          ${p('Read the noun first. It chooses the row of constants.', 'اقرا الاسم الأول، هو اللي بيختار صف الثوابت.')}`),

        page(html`${tag('Asked in 4 of 6', 'جه في 4 من 6')}${h2('Testing: put it in order', 'مراحل الـ testing: رتّبها')}
          <${Order} id="or-ts" steps=${[['Function testing (unit testing)', 'الـ function testing (unit)'], ['Module testing', 'الـ module testing'], ['Sub-system testing', 'الـ sub-system testing'], ['System testing (integration)', 'الـ system testing (integration)'], ['Acceptance testing', 'الـ acceptance testing']]} mix=${[3, 0, 4, 2, 1]} />
          ${hand('small to large, and the customer comes last', 'من الصغير للكبير، والعميل في الآخر')}`, t('Question 2 · Testing stages', 'سؤال 2 · مراحل الـ testing')),
        page(html`<${Ans} id="a-ts" src="Finals 24/25, 23/24 S, 22/23, 21/22 · 5 marks" q="Explain testing Process stages." pts=${[
          ['<b>Start:</b> testing proceeds in stages, because a large system cannot be tested as a single unit.', '<b>البداية:</b> الاختبار على مراحل، عشان السيستم الكبير مينفعش يتاختبر حتة واحدة.'],
          ['<b>Function (unit):</b> each function operates correctly; it has one clear specification.', 'الـ <b>function (unit)</b>: كل function شغالة صح، وليها specification واحدة واضحة.'],
          ['<b>Module:</b> cooperating functions, tested as a <b>stand-alone</b> entity, without other modules.', 'الـ <b>module</b>: كذا function مع بعض، وبيتاختبر <b>stand-alone</b> من غير باقي الـ modules.'],
          ['<b>Sub-system:</b> modules together; the test concentrates on the <b>interfaces</b>.', 'الـ <b>sub-system</b>: الـ modules مع بعض، والتركيز على الـ <b>interfaces</b>.'],
          ['<b>System (integration):</b> the entire system provides the functions in the requirements.', 'الـ <b>system (integration)</b>: السيستم كله بيقدم اللي في الـ requirements.'],
          ['<b>Acceptance:</b> <b>real data</b>; it shows errors in the requirement definition.', 'الـ <b>acceptance</b>: بـ <b>real data</b>، وبيكشف أخطاء في الـ requirement definition.']]} />`),

        page(html`${tag('Asked in 4 of 6', 'جه في 4 من 6')}${h2('The five phases, drawn', 'الخمس مراحل بالرسم')}<${Stairs} />
          ${p('Four steps down. Then one tall box for <b>Operations and Maintenance</b>, with an arrow back to <b>every</b> step. Draw it beside your answer.', 'أربع درجات لتحت، وبعدها مربع طويل للـ <b>Operations and Maintenance</b>، ومنه سهم راجع <b>لكل</b> درجة. ارسمها جنب إجابتك.')}
          ${watch('The revision sheet says "seven phases": <b>false</b>. Five.', 'شيت المراجعة كاتب seven phases والإجابة <b>غلط</b>. هما خمسة.')}`, t('Question 3 · Life cycle', 'سؤال 3 · دورة الحياة')),
        page(html`<${Ans} id="a-lc" src="Finals 23/24 S, 23/24 F, 22/23, 21/22 · 5 marks" q="Identify the different phases of the software life cycle." pts=${[
          ['<b>Requirements analysis and definition:</b> services, constraints and goals, by consultation with the system user.', 'الـ <b>requirements analysis and definition</b>: الخدمات والقيود والأهداف، بالكلام مع المستخدم.'],
          ['<b>System and software design:</b> partition the requirements to hardware or software; represent the functions so they can become programs.', 'الـ <b>system and software design</b>: نقسم المطلوب على hardware أو software، ونمثّل الوظايف عشان تتحول لبرامج.'],
          ['<b>Implementation and unit testing:</b> programs or program units; each unit meets its specification.', 'الـ <b>implementation and unit testing</b>: برامج أو وحدات، وكل وحدة مطابقة للـ specification بتاعتها.'],
          ['<b>System testing:</b> the units are integrated and tested as a complete system, then delivered to the customer.', 'الـ <b>system testing</b>: الوحدات بتتجمع وتتاختبر كسيستم كامل، وبعدها التسليم للعميل.'],
          ['<b>Operation and maintenance:</b> normally the longest. Correct errors, improve units, enhance services.', 'الـ <b>operation and maintenance</b>: أطول مرحلة. نصلح أخطاء، ونحسّن الوحدات، ونطوّر الخدمات.']]} />`),

        page(html`<${Ans} id="a-sqa" src="Finals 24/25, 23/24 S, 23/24 F · 5 marks" q="Describe Software Quality Assurance (SQA)." pts=${[
          ['An <b>umbrella activity</b> applied <b>throughout</b> the software engineering process. It encompasses:', 'نشاط <b>umbrella</b> بيتطبق <b>طول</b> الـ software engineering process. وجواه:'],
          ['Analysis, design, coding and testing <b>methods and tools</b>.', 'الـ <b>methods and tools</b> بتاعة التحليل والتصميم والكود والاختبار.'],
          ['Formal technical <b>reviews</b> during each step.', 'الـ formal technical <b>reviews</b> في كل خطوة.'],
          ['A multi-tier <b>testing</b> strategy.', 'خطة <b>testing</b> على كذا مستوى (multi-tier).'],
          ['Control of <b>documentation</b> and its changes.', 'التحكم في الـ <b>documentation</b> وتغييراتها.'],
          ['Compliance with development <b>standards</b>.', 'الالتزام بالـ <b>standards</b>.'],
          ['<b>Measurement</b>.', 'القياس (<b>measurement</b>).'],
          ['<b>Record keeping</b>.', 'حفظ السجلات (<b>record keeping</b>).']]} />`, t('Question 4 · SQA', 'سؤال 4 · الـ SQA')),

        page(html`<${Ans} id="a-sp" src="Finals 24/25, 23/24 S, 23/24 F · 5 marks" q="Describe a successful software project." pts=${[
          ['To conduct it we must understand seven things. The <b>scope</b> of work to be done.', 'لازم نفهم سبع حاجات. أولهم الـ <b>scope</b> بتاع الشغل.'],
          ['The <b>risks</b> to be incurred.', 'الـ <b>risks</b> اللي ممكن تقابلنا.'],
          ['The <b>resources</b> to be required.', 'الـ <b>resources</b> المطلوبة.'],
          ['The <b>tasks</b> to be accomplished.', 'الـ <b>tasks</b> اللي هتتعمل.'],
          ['The <b>milestones</b> to be tracked.', 'الـ <b>milestones</b> اللي هنتابعها.'],
          ['The <b>effort (cost)</b> to be expended.', 'الـ <b>effort (cost)</b> اللي هيتصرف.'],
          ['The <b>schedule</b> to be followed.', 'الـ <b>schedule</b> اللي هنمشي عليه.'],
          ['<b>Project management</b> gives this understanding. It is the <b>first layer</b>, from before the technical work until the software is retired.', 'الـ <b>project management</b> هو اللي بيدينا الفهم ده، وهو الـ <b>first layer</b>: من قبل الشغل التقني لحد ما السوفتوير يتقاعد.']]} />`, t('Question 5 · Successful project', 'سؤال 5 · المشروع الناجح')),

        page(html`${tag('Asked in 3 of 6', 'جه في 3 من 6')}<${Works} id="fp1" tabs=${[['23/24 F', 'Final 2023/24 First term · Q4 (B)', 550], ['22/23', 'Final 2022/23 · Q4 (B)', 310], ['21/22', 'Final 2021/22 · Q4 (B)', 330], ['Ours', 'Our variant', 462]].map(([n, src, x]) => ({ n, src, q: `${x} FP are estimated in total and the average FP productivity based on past projects is 5.5 FP/pm. Calculate the overall effort.`, steps: [{ ask: ['Total FP divided by the productivity.', 'اقسم إجمالي الـ FP على الإنتاجية.'], l: `Effort = ${x} / 5.5`, v: x / 5.5, u: 'pm' }], done: ['FP / (FP per pm) = pm. Write the unit.', 'الوحدة pm يعني person-months. اكتبها.'] }))} />
          ${p('One line, five marks: write the rule, the numbers, the result and the unit.', 'سطر واحد بخمس درجات: اكتب القاعدة، والتعويض، والناتج، والوحدة.')}
          ${watch('Divide, do not multiply. Bigger productivity means <b>less</b> effort.', 'اقسم، ماتضربش. إنتاجية أعلى يعني جهد <b>أقل</b>.')}`, t('Problem 6 · Function points', 'مسألة 6 · الـ function points')),
        page(html`${tag('Not asked yet · numbers ours', 'لسه مجاش · الأرقام من عندنا')}<${Works} id="fp2" tabs=${[{ n: 'FP', src: 'Worked example of the notes', q: 'All weights average: 20 inputs, 12 outputs, 10 inquiries, 4 files, 2 external interfaces. The sum of the 14 Fi is 42.', steps: [
            { ask: ['<b>Count-total</b>. Average weights: 4, 5, 4, 10, 7.', 'الـ <b>count-total</b>. أوزان الـ average بالترتيب <bdi dir="ltr">4, 5, 4, 10, 7</bdi>.'], l: '20×4 + 12×5 + 10×4 + 4×10 + 2×7', v: FPT, d: 0 },
            { ask: ['The bracket: 0.65 + 0.01 × 42.', 'القوس: <bdi dir="ltr">0.65 + 0.01 × 42</bdi>'], l: '0.65 + 0.42', v: 0.65 + 0.42 },
            { ask: ['<b>FP</b> = count-total × bracket.', 'الـ <b>FP</b>: اضرب الاتنين.'], l: FPT + ' × 1.07', v: FPT * 1.07, u: 'FP' },
            { ask: ['Effort at 5.5 FP/pm.', 'الجهد لو الإنتاجية 5.5 FP/pm.'], l: '250.38 / 5.5', v: FPT * 1.07 / 5.5, u: 'pm' }], done: right }]} />
          ${watch('The slide prints <b>0.6</b>; the standard constant is <b>0.65</b> ‡. If the paper prints a formula, use the paper\'s number.', 'السلايد كاتبة <b>0.6</b>، والثابت المعروف <b>0.65</b> ‡. لو المعادلة مكتوبة في الورقة، امشي على رقم الورقة.')}`),
        page(html`<${Ans} id="a-pm" src="Finals 24/25, 23/24 F · 5 marks" q="Specify Programming Methodology." pts=${[
          ['<b>Top-down development</b> requires that the program structure be <b>hierarchical</b>. Implementation starts at the highest level; the lowest level uses basic language facilities.', 'الـ <b>top-down</b>: شكل البرنامج لازم يكون <b>hierarchical</b>. نبدأ من أعلى مستوى، وآخر مستوى بأدوات اللغة نفسها.'],
          ['<b>Bottom-up development</b> is the converse: basic building blocks first, built up until the highest design level.', 'الـ <b>bottom-up</b> العكس: نعمل الـ building blocks الأول، ونطلع لحد أعلى مستوى.'],
          ['Top-down programs are more <b>readable</b> and more <b>reliable</b>.', 'برامج الـ top-down أوضح في القراية (<b>readable</b>) وأوثق (<b>reliable</b>).'],
          ['Bottom-up gives <b>local optimizations</b> at the expense of system quality.', 'الـ bottom-up بيدّي <b>local optimizations</b> على حساب جودة السيستم.'],
          ['<b>Large systems:</b> neither strict way. Factor out the service components, implement the rest top-down.', '<b>السيستم الكبير</b>: ولا واحدة لوحدها. اعزل الـ service components، والباقي top-down.']]} />`, t('Question 7 · Programming methodology', 'سؤال 7 · الـ programming methodology')),

        page(html`<${Works} id="sw1" tabs=${[{ n: 'SEL', src: 'Finals 24/25, 23/24 S · 5 marks', q: 'Calculate, by the <b>SEL</b> model, the effort of software development expected to take 50 months.', steps: swS('sel', 50), done: ['Now the second tab.', 'دلوقتي الـ tab التاني.'] },
            { n: 'Walston-Felix', src: 'Finals 24/25, 23/24 S · 5 marks', q: 'The same 50 months, by the <b>Walston-Felix</b> model.', steps: swS('wf', 50), done: ['Same 50 months: SEL gives the larger effort.', 'نفس الـ 50 شهر، والـ SEL جهده أكبر.'] },
            { n: 'Ours', src: 'Our variant', q: 'A project is expected to take <b>20 months</b>. Find its size and effort by SEL.', steps: swS('sel', 20), done: right }]} />
          <${TB} cols="1.2fr 1fr 1fr" rows=${[['Model', 'Effort E', 'Duration D'], ['SEL', '1.4 L<sup>0.93</sup>', '4.6 L<sup>0.26</sup>'], ['Walston-Felix', '5.2 L<sup>0.91</sup>', '4.1 L<sup>0.36</sup>']]} />
          ${watch('"50 <b>months</b>" is D. "50 <b>efforts</b>" (person-months) is E. Read the unit first.', 'لو قال 50 <b>months</b> تبقى D، ولو قال 50 <b>efforts</b> تبقى E. اقرا الوحدة الأول.')}`, t('Problem 8 · SEL and Walston-Felix', 'مسألة 8 · الـ SEL والـ Walston-Felix')),
        page(html`${tag('Asked in 2 of 6 · formulas printed', 'جه في 2 من 6 · المعادلات مكتوبة')}<${Works} id="cx" tabs=${[{ n: 'Exam', src: 'Finals 22/23, 21/22 · Q3 (B) · 5 marks', q: 'n1 = 16, n2 = 24, V(G) = 16, P = 94, a = 0.559, b = 1.177. Calculate W, E and N0.', steps: cxS(16, 24, 16, 94), done: ['About 49 initial errors.', 'حوالي 49 خطأ في الأول.'] },
            { n: 'Ours', src: 'Our variant, easy numbers', q: 'n1 = 8, n2 = 16, V(G) = 5, P = 7, same a and b. Calculate W, E and N0.', steps: cxS(8, 16, 5, 7), done: right }]} />`, t('Problem 9 · W, E and N0', 'مسألة 9 · الـ W والـ E والـ N0')),

        page(html`<${Ans} id="a-fd" src="Finals 23/24 S, 22/23 · 5 marks" q="Explain the formulation and description of a software design." pts=${[
          ['<b>Study and understand</b> the problem.', 'ادرس المشكلة و <b>افهمها</b>.'],
          ['Identify <b>gross features</b> of at least one possible solution.', 'حدد الـ <b>gross features</b> بتاعة حل واحد على الأقل.'],
          ['Construct a <b>data flow diagram</b> showing gross data transformations.', 'ارسم <b>data flow diagram</b> للتحويلات الكبيرة.'],
          ['Construct a <b>structure chart</b> showing the program units.', 'ارسم <b>structure chart</b> فيه الـ program units.'],
          ['<b>Describe each abstraction</b> in a description language.', '<b>اوصف كل abstraction</b> بـ description language.'],
          ['Add the aim: units with <b>high cohesion</b> and <b>low coupling</b>.', 'زوّد الهدف: وحدات فيها <b>high cohesion</b> و <b>low coupling</b>.']]} />
          ${hand('ours: understand, features, flow, chart, describe', 'للحفظ من عندنا: افهم، حدد، ارسم الـ flow، ارسم الـ chart، اوصف')}`, t('Question 10 · Formulation of a design', 'سؤال 10 · مراحل الـ design')),

        page(html`${tag('Final 2022/23 · 5 marks', 'فاينل 2022/23 · 5 درجات')}${h2('Mail system: join the boxes', 'الـ mail system: وصّل')}<${Wire} id="w-mail" which="MAIL" />`, t('Drawing 11 · Conceptual models', 'رسمة 11 · الـ conceptual models')),
        page(html`${tag('Final 2021/22 · 5 marks', 'فاينل 2021/22 · 5 درجات')}${h2('Office system: join the boxes', 'الـ office system: وصّل')}<${Wire} id="w-off" which="OFFICE" />`),
        page(html`${h2('The sentence before the drawing', 'الجملة اللي قبل الرسمة')}
          <${Mem} id="m-cm" items=${[['A conceptual model is a <b>very high-level system view</b>, showing the «major services» provided by the software and their «relationship» with each other. It is best expressed «graphically».', 'اكتبها قبل الرسمة على طول.']]} />
          ${kn([
            ['<b>Mail.</b> User to 5: Send, File, Read, Acknowledge, Forward. Send to Communication System. Acknowledge and Forward to Send. File, Read and Delete to Document Database. <b>Delete has no line from the user.</b>', '<b>الـ mail</b>: الـ User لخمسة: Send و File و Read و Acknowledge و Forward. والـ Send للـ Communication System. والـ Acknowledge والـ Forward للـ Send. والـ File والـ Read والـ Delete للـ Document Database. <b>والـ Delete مالهاش خط من الـ User.</b>'],
            ['<b>Office.</b> User to 4: Electronic Mail, Document Preparation, Spreadsheet, Information Retrieval. Mail to Communication and to Database. Document Preparation and Spreadsheet to Information Retrieval. Communication and Information Retrieval to Database.', '<b>الـ office</b>: الـ User لأربعة: Electronic Mail و Document Preparation و Spreadsheet و Information Retrieval. والـ mail للـ Communication والـ Database. والـ Document Preparation والـ Spreadsheet للـ Information Retrieval. والـ Communication والـ Information Retrieval للـ Database.']])}`),

        page(html`${tag('Asked in 2 of 6 · our method', 'جه في 2 من 6 · طريقة من عندنا')}${h2('From the story to the DFD', 'من القصة للـ DFD')}
          ${meth('Six steps', 'ست خطوات', [
            ['Who gives data, who gets it? They are <b>entities</b>: rectangles.', 'مين بيدّي داتا ومين بياخد؟ دول الـ <b>entities</b>: مستطيلات.'],
            ['Context: <b>one circle, number 0</b>, a noun name.', 'الـ context: <b>دايرة واحدة رقمها 0</b>، واسمها noun.'],
            ['Verbs become 3 to 7 circles: 0.1, 0.2, ...', 'الأفعال تبقى من 3 لـ 7 دواير: <bdi dir="ltr">0.1, 0.2, ...</bdi>'],
            ['Data kept for later is a <b>store</b>: two parallel lines.', 'الداتا اللي هنحتاجها بعدين <b>store</b>: خطين متوازيين.'],
            ['Name every arrow with <b>data</b>, never with a verb.', 'سمّي كل سهم باسم <b>داتا</b>، مش فعل.'],
            ['<b>Balance</b>: same inputs and outputs at both levels.', 'الـ <b>balance</b>: نفس الداخل والخارج في المستويين.']])}
          ${watch('No "if", no order, no loop in a DFD. That is a flowchart.', 'مفيش if ولا ترتيب ولا loop في الـ DFD. ده الـ flowchart.')}`, t('Drawing 12 · Data flow diagrams', 'رسمة 12 · الـ DFD')),
        page(html`${ask('Final 2025/26 · Q2 (c)', 'Tic-tac-toe is a computer game in which a human player and the computer make alternative moves on a 3×3 square ... Draw Context diagram and level 1 of DFD.')}
          <${Ctx} P=${TTT} /><${L1D} P=${TTT} />`),
        page(html`${ask('Final 2025/26 · Q2 (d)', 'Write the data dictionary of above DFD?')}
          <${Blanks} id="bk-dd" parts=${[t('Fill the dictionary. ', 'كمّل الـ dictionary. '), 'move: integer, between 1 and ', { o: ['3', '9', '10'], a: 1 }, '. display: game ', { o: ['+', ',', '*'], a: 0 }, ' result. game: ', { o: ['integer', 'move', 'board'], a: 2 }, '. board: ', { o: ['{integer}9', '[integer]9', 'integer + 9'], a: 0 }, '. result: ', { o: ['{ }', '( )', '[ ]'], a: 2 }, t(' around the three messages.', ' حوالين التلات رسايل.')]} />
          <${Ln} l=${['move    : integer /* 1 to 9 */', 'display : game + result', 'game    : board', 'board   : {integer}9', 'result  : ["computer won",', '           "human won", "draw"]']} />
          ${p('Two checks: every arrow and every store has a line, and every line ends in a simple type.', 'راجع حاجتين: كل سهم وكل store ليه سطر، وكل سطر آخره نوع بسيط.')}`),
        page(html`${ask('Our variant', 'Guess Game: the program picks a secret number from 1 to 100. The player sends a guess. The program replies with "higher", "lower" or "correct", and the number of tries. Draw the two diagrams before you look down.')}
          <${Ctx} P=${GSS} /><${L1D} P=${GSS} />`),
        page(html`${ask('Our variant', 'Write the data dictionary of the Guess Game.')}
          <${Ln} l=${['guess  : integer /* 1 to 100 */', 'reply  : hint + tries', 'hint   : ["higher", "lower",', '          "correct"]', 'tries  : integer', 'round  : secret + guess + tries', 'secret : integer /* 1 to 100 */']} />
          <${Match} id="m-dd" left=${['a + b', '[a, b]', '(b)', '{x}5', '{x}*', '/* */']} right=${L([['Optional', 'اختياري'], ['Zero or more times', 'صفر أو أكتر'], ['Made of both', 'متكون من الاتنين'], ['A comment', 'تعليق'], ['One of them', 'واحد منهم'], ['Five times', 'خمس مرات']])} answer=${[2, 4, 0, 5, 1, 3]} />`),
        page(html`<${Fig} name="se-7-payroll" head=${t('Final 2024/25: the payroll DFD', 'فاينل 2024/25: DFD المرتبات')} />`),
        page(html`${tag('Final 2024/25 · 5 marks', 'فاينل 2024/25 · 5 درجات')}${h2('Payroll: say it in five lines', 'المرتبات في خمس سطور')}
          ${kn([
            ['<b>Read</b> employee record (from Employee records) and <b>read</b> monthly pay data.', '<b>اقرا</b> الـ employee record من ملف Employee records، و <b>اقرا</b> الـ monthly pay data.'],
            ['Both go to <b>Validate employee data</b>.', 'الاتنين يروحوا لـ <b>Validate employee data</b>.'],
            ['Then <b>Compute salary</b>, which also reads <b>Monthly pay rates</b> and <b>Tax tables</b>.', 'وبعدها <b>Compute salary</b>، وده كمان بيقرا <b>Monthly pay rates</b> و <b>Tax tables</b>.'],
            ['Five outputs: tax transaction, pension data, payslip, bank transaction, social security data.', 'خمس مخارج: الضرايب، والمعاش، والـ payslip، والبنك، والـ social security.'],
            ['The payslip goes to the <b>printer</b>; the other four go to files.', 'الـ payslip على الـ <b>printer</b>، والأربعة التانيين في ملفات.']])}
          <${One} id="o-pay" ...${{ q: ['Which process gives the data of the bank transaction?', 'مين اللي بيطلّع داتا البنك؟'], o: ['Validate', 'Compute salary', 'Print payslip'], a: 1, w: ['Net payment and bank account info come out of Compute salary.', 'الـ net payment وبيانات الحساب بيطلعوا من Compute salary.'] }} />
          ${p('This figure draws processes as rounded boxes, not circles.', 'الرسمة دي الـ processes فيها مستطيلات مدورة، مش دواير.')}`),

        page(html`${tag('Final 2025/26 · Q3', 'فاينل 2025/26 · السؤال التالت')}${h2('The network problem', 'مسألة الشبكة')}
          ${meth('The whole method', 'الطريقة كلها', [
            ['Duration = EF - ES. Write it beside every task.', 'المدة: <bdi dir="ltr">EF - ES</bdi>. اكتبها جنب كل task.'],
            ['Forward: ES = the <b>largest</b> EF before it. EF = ES + duration.', 'لقدام: الـ ES هو <b>أكبر</b> EF قبلها. وبعدها زوّد المدة.'],
            ['Backward: LF = the <b>smallest</b> LS after it. LS = LF - duration.', 'لورا: الـ LF هو <b>أصغر</b> LS بعدها. وبعدها اطرح المدة.'],
            ['Slack = LS - ES. Zero slack = <b>critical</b>.', 'الـ slack: <bdi dir="ltr">LS - ES</bdi>. لو صفر تبقى <b>critical</b>.'],
            ['The critical path is the <b>longest</b> path = the <b>shortest</b> project time.', 'الـ critical path <b>أطول</b> مسار، وهو <b>أقل</b> وقت للمشروع.'],
            ['Gantt: one bar for each task, from ES to EF.', 'الـ Gantt: شريط لكل task، من الـ ES للـ EF.']])}
          ${watch('A task with two arrows in waits for the <b>later</b> one.', 'لو داخل للـ task سهمين، بتستنى <b>المتأخر</b> فيهم.')}`, t('Problem 13 · The project network', 'مسألة 13 · شبكة المشروع')),
        page(html`${ask('Final 2025/26 · Q3 · step 1', 'The table gives only ES and EF. Find the <b>durations</b>.')}<${Fill} id="f1" k="mis" show=${['es', 'ef']} ask=${['d']} />`),
        page(html`${ask('Final 2025/26 · Q3 · step 2', 'Now the backward pass: <b>LS</b>, <b>LF</b> and slack.')}<${Fill} id="f2" k="mis" show=${['d', 'es', 'ef']} ask=${['ls', 'lf', 'sl']} />
          ${p('Start from the end: the project takes 285, so the last tasks have LF = 285.', 'ابدأ من الآخر: المشروع 285، فآخر tasks الـ LF بتاعها 285.')}`),
        page(html`${ask('Final 2025/26 · Q3 · step 3', 'Tap the tasks of the <b>critical path</b>.')}<${Path} id="p1" k="mis" />`),
        page(html`${ask('Final 2025/26 · Q3 · step 4', 'Draw the <b>Gantt chart</b>.')}<${Gantt} k="mis" rh=${26} />
          ${p('Critical path: Specification 15 + Design database 45 + Code database 105 + Integrate and test 120 = <b>285</b>. The other two paths: 210 and 75.', 'الـ critical path: الـ Specification بـ 15، والـ Design database بـ 45، والـ Code database بـ 105، والـ Integrate and test بـ 120، والمجموع <b>285</b>. والمسارين التانيين 210 و 75.')}
          ${p('A light box after a bar is its slack: the task may move inside it.', 'المستطيل الفاتح بعد الشريط هو الـ slack: الـ task ممكن تتحرك جواه.')}`),
        page(html`${ask('Our variant', 'A 4 days. B 6 and C 3 after A. D 5 after B. E 7 after C. F 2 after D and E. Find every ES and EF, then the critical path.')}<${Fill} id="f3" k="pv" show=${['d', 'p']} ask=${['es', 'ef', 'sl']} />
          ${p('<b>And if E takes 3 days more?</b> E has slack 1, so the project is late by 3 - 1 = 2 days: 19.', '<b>ولو E اتأخرت 3 أيام؟</b> الـ slack بتاعها 1، فالمشروع يتأخر يومين بس ويبقى 19.')}`),

        page(html`${tag('Final 2025/26 · Q3 (e)', 'فاينل 2025/26 · الجزء e')}${h2('Pick the test values', 'اختار قيم الاختبار')}<${PartLab} />
          ${p('Exam 1 and Exam 2 are the two halves of the same question: the <b>number</b> of inputs, and the <b>value</b> of each input.', 'أول اتنين نصين لنفس السؤال: <b>عدد</b> المدخلات، و <b>قيمة</b> كل مدخل.')}`, t('Problem 14 · Test partitions', 'مسألة 14 · الـ partitions')),
        page(html`${ask('Final 2025/26 · Q3 (e)', 'Assume the program accepts 5 inputs, and each input is 3-digit integer greater &gt;= than 100. Find the partition inputs and values.')}
          <${TB} cols="1.35fr .8fr 1.2fr" rows=${[['Partition', 'Status', 'Test values'], ['fewer than 5', 'invalid', '4 inputs'], ['exactly 5', 'valid', '5 inputs'], ['more than 5', 'invalid', '6 inputs'], ['less than 100', 'invalid', '99'], ['100 to 999', 'valid', '100, 500, 999'], ['more than 999', 'invalid', '1000']]} />
          ${p('Then two or three full cases: <b>100, 250, 500, 750, 999</b> accepted. Four inputs: rejected. A <b>99</b> among five: rejected.', 'وبعدها حالتين تلاتة كاملين: <bdi dir="ltr"><b>100, 250, 500, 750, 999</b></bdi> تتقبل. أربع مدخلات بس تترفض. ولو فيهم <b>99</b> تترفض.')}
          ${watch('"3-digit" hides the upper limit <b>999</b>. It is easy to forget.', 'كلمة 3-digit مخبية الحد الأعلى <b>999</b>. ماتنساهوش.')}`),
        page(html`<${Ans} id="a-pt" src="Final 2025/26 · Q3 (d) · the list is ours ‡" q="Create a set of test cases of the Paint in next figure?" pts=${[
          ['<b>Form of a test case:</b> input, function, expected output.', '<b>شكل الـ test case</b>: الـ input، والـ function، والناتج المتوقع.'],
          ['<b>Open:</b> an empty white page, "untitled - Paint".', '<b>فتح البرنامج</b>: صفحة بيضا واسمها <bdi dir="ltr">untitled - Paint</bdi>.'],
          ['<b>Pencil:</b> drag. A thin line follows the mouse.', 'الـ <b>pencil</b>: اسحب، يطلع خط رفيع ورا الماوس.'],
          ['<b>Color red, then rectangle:</b> a red rectangle.', '<b>لون أحمر وبعده مستطيل</b>: يطلع مستطيل أحمر.'],
          ['<b>Fill</b> inside a closed shape: only the inside changes.', 'الـ <b>fill</b> جوه شكل مقفول: اللي جوه بس يتلون.'],
          ['<b>Eraser:</b> the background color appears. <b>Undo:</b> the last drawing disappears.', 'الـ <b>eraser</b>: لون الخلفية يظهر. والـ <b>undo</b>: آخر رسمة تختفي.'],
          ['<b>Page edge:</b> drag outside. Drawing stops, no crash.', '<b>حافة الصفحة</b>: اسحب لبره. الرسم يقف ومفيش crash.'],
          ['<b>Invalid file:</b> open a text file. An error message, no crash.', '<b>ملف غلط</b>: افتح ملف نصي. يطلع error message ومفيش crash.'],
          ['<b>Close without saving:</b> it asks to save.', '<b>اقفل من غير حفظ</b>: يسألك تحفظ ولا لأ.']]} />`, t('Question 15 · Test cases of Paint', 'سؤال 15 · اختبار الـ Paint')),

        page(html`${tag('Final 2025/26 · Q2 (a)', 'فاينل 2025/26 · السؤال التاني a')}${h2('Build the DevOps loop', 'ركّب دورة الـ DevOps')}<${LoopGame} />`, t('Question 16 · DevOps', 'سؤال 16 · الـ DevOps')),
        page(html`<${Ans} id="a-do" src="Final 2025/26 · Q2 (a)" q="Describe with drawing the DevOps model?" pts=${[
          ['A <b>culture</b> which promotes <b>collaboration</b> between Development and Operations, to deploy code to production <b>faster</b> in an <b>automated and repeatable</b> way. Then the drawing.', 'ثقافة (<b>culture</b>) تعاون بين الـ Development والـ Operations، عشان الكود ينزل production <b>أسرع</b> وبشكل <b>automated and repeatable</b>. وبعدها الرسمة.'],
          ['<b>Plan</b> the next release. <b>Code</b> (Git).', 'الـ <b>Plan</b> للإصدار الجاي. والـ <b>Code</b> بـ Git.'],
          ['<b>Build</b> (Maven). <b>Test</b> automatically (JUnit, Selenium).', 'الـ <b>Build</b> بـ Maven. والـ <b>Test</b> أوتوماتيك بـ JUnit و Selenium.'],
          ['<b>Release</b> (Jenkins). <b>Deploy</b> to production (Docker).', 'الـ <b>Release</b> بـ Jenkins. والـ <b>Deploy</b> على الـ production بـ Docker.'],
          ['<b>Operate</b> the servers (Kubernetes). <b>Monitor</b> (Nagios), and back to Plan.', 'الـ <b>Operate</b> للسيرفرات بـ Kubernetes. والـ <b>Monitor</b> بـ Nagios، ونرجع للـ Plan.'],
          ['<b>Features:</b> CI, CD, CT; time and quality are equal; small releases; feedback from monitoring tools; needs automation.', '<b>المميزات</b>: الـ CI والـ CD والـ CT، والوقت والجودة زي بعض، وإصدارات صغيرة، و feedback من أدوات المراقبة، ومحتاج automation.']]} />
          ${p('The slide gives stage names and tools; the lines about each stage are standard ‡.', 'السلايد فيها أسماء المراحل والأدوات بس، وشرح كل مرحلة معلومة عامة ‡.')}`),
        page(html`<${Ans} id="a-bs" src="Final 2025/26 · Q2 (b)" q="From your studying for many SDLC models, which one is Best and Why?" pts=${[
          ['<b>No single best model.</b> It depends on the requirements, the team expertise and the project characteristics.', '<b>مفيش موديل واحد أحسن.</b> حسب الـ requirements، وخبرة الفريق، وشكل المشروع.'],
          ['<b>Waterfall:</b> linear and sequential. Well-defined projects, stable requirements. Not flexible.', 'الـ <b>waterfall</b>: خطي ومتسلسل. للمشاريع الواضحة والـ requirements الثابتة. مش مرن.'],
          ['<b>Agile:</b> iterative and adaptive. Dynamic projects, continuous feedback.', 'الـ <b>Agile</b>: على لفات وبيتأقلم. للمشاريع المتغيرة اللي محتاجة feedback مستمر.'],
          ['<b>Spiral:</b> iterative with risk management. Large, complex projects.', 'الـ <b>spiral</b>: لفات ومعاها risk management. للمشاريع الكبيرة المعقدة.'],
          ['<b>Prototyping</b> for unclear requirements or GUI. <b>V-model</b> when testing starts with the project.', 'الـ <b>prototyping</b> لو الـ requirements مش واضحة أو GUI. والـ <b>V-model</b> لو الاختبار من أول يوم.'],
          ['<b>Conclusion:</b> Agile is favored for its adaptability; stable requirements may suit Waterfall or Spiral. Assess, then choose.', '<b>الخلاصة</b>: الـ Agile مفضل عشان بيتأقلم، ولو الـ requirements ثابتة ممكن waterfall أو spiral. قيّم وبعدها اختار.']]} />`, t('Question 17 · The best SDLC', 'سؤال 17 · أحسن SDLC')),
        page(html`<${Ans} id="a-fg" src="Final 2024/25 · Q3 (B) · 5 marks" q="Clarify a Software engineering framework Goals." pts=${[
          ['The goals: to produce <b>consistently</b> products that have three properties.', 'الأهداف: نطلع <b>باستمرار</b> منتجات فيها تلات صفات.'],
          ['<b>Correctness:</b> performs its intended function properly, consistently and predictably. Also recoverability, repairability, sensitivity to failure.', 'الـ <b>correctness</b>: بيعمل وظيفته صح وباستمرار وبشكل متوقع. ومعاها recoverability و repairability و sensitivity to failure.'],
          ['<b>Usability:</b> structure, implementation and documentation are usable by the <b>intended audience</b>.', 'الـ <b>usability</b>: التركيب والتنفيذ والـ documentation سهلين على الـ <b>intended audience</b>.'],
          ['<b>Cost effectiveness:</b> total development <b>and operational</b> costs meet users\' needs.', 'الـ <b>cost effectiveness</b>: تكلفة التطوير <b>والتشغيل</b> كلها بتناسب احتياج المستخدمين.'],
          ['The other two faces: 5 <b>activities</b> (requirements, design, implementation, validation, support) and 4 <b>principles</b>.', 'الوشين التانيين: 5 <b>activities</b> و 4 <b>principles</b>.']]} />`, t('Question 18 · Framework goals', 'سؤال 18 · أهداف الـ framework')),
        page(html`<${Ans} id="a-fs" src="Final 2021/22 · Q2 (B) · 5 marks" q="What are the advantages of using formal specifications of software components?" pts=${[
          ['<b>Definition first:</b> the specification is expressed in a notation which is <b>mathematically sound</b>.', '<b>التعريف الأول</b>: الـ specification مكتوبة بـ notation <b>سليمة رياضيًا</b>.'],
          ['With the language semantics, it may be possible to <b>prove</b> that a program meets its specification.', 'مع الـ semantics بتاعة اللغة، ممكن <b>نثبت</b> إن البرنامج مطابق للـ specification.'],
          ['They can be <b>studied mathematically</b>, for example the equivalence of two specifications.', 'ينفع <b>تتدرس رياضيًا</b>، زي إن 2 specifications متساويين.'],
          ['They are <b>processable by computers</b>: tools help to develop, understand and debug them.', 'ينفع <b>الكمبيوتر يعالجها</b>: فيه tools تساعد في كتابتها وفهمها وتصحيحها.'],
          ['<b>Problem:</b> for large systems, difficult to construct and to understand.', '<b>العيب</b>: في الأنظمة الكبيرة صعبة في الكتابة وفي الفهم.']]} />
          <${One} id="o-fs" ...${{ q: ['top(pop(push(push(new,5),8))) = ?', 'ناتج <code>top(pop(push(push(new,5),8)))</code> كام؟'], o: ['8', '5', 'new'], a: 1, w: ['pop removes 8, so 5 is on top.', 'الـ pop شال 8، ففضلت 5 فوق.'] }} />`, t('Question 19 · Formal specifications', 'سؤال 19 · الـ formal specifications')),

        // ── word for word, and the one-word traps ──
        page(html`${h2('Word for word 1', 'احفظ بالنص 1')}${p('Say the covered words, then tap them.', 'قول الكلام المتغطي، وبعدها دوس عليه.')}
          <${Mem} id="mm1" items=${[
            ['Software engineering (IEEE): a «systematic», «disciplined», «quantifiable» approach to the «development, operation and maintenance» of software.', 'تلات صفات، وبعدها تلات حاجات بتحصل للسوفتوير.'],
            ['SDLC: a «descriptive and diagrammatic» representation of the software life cycle.', 'وصف ورسم. جت اختياري في 25/26.'],
            ['Requirements analysis and definition: establishing what «services» the system should provide and the «constraints» under which it must operate.', 'خدمات وقيود. جت مرتين.'],
            ['Non-functional requirement: some «restriction or constraint» placed on the system service.', 'قيد على الخدمة.']]} />`, t('Word for word', 'احفظ بالنص')),
        page(html`${h2('Word for word 2', 'احفظ بالنص 2')}
          <${Mem} id="mm2" items=${[
            ['A DFD document describes how data «input» is transformed to be «output», with «each stage» in the diagram representing distinct transformation.', 'كلمة each هي اللي بتتغير.'],
            ['Structure charts describe the «programming system» as a «hierarchy of parts» and display it graphically, as a «tree».', 'برنامج، وهرم، وشجرة.'],
            ['Mathematical verification of design correctness is a «difficult and expensive» process.', 'صعبة وغالية، الاتنين.'],
            ['Interface specification involves specifying «input and output constraints», which define the function of the S/W component.', 'الاتنين: input و output.']]} />`),
        page(html`${h2('Word for word 3', 'احفظ بالنص 3')}
          <${Mem} id="mm3" items=${[
            ['Verification: the software meets its «specification». Validation: it meets the «customer\'s requirements».', 'الورق قدام العميل.'],
            ['Testing establishes the «existence» of errors. Debugging «locates and corrects» them.', 'الأول يثبت، والتاني يصلح.'],
            ['Software project management is the «first layer» of the software engineering process.', 'أول layer، مش التانية.'],
            ['SQA is an «umbrella activity» applied «throughout» the software engineering process.', 'طول المشروع، مش في الآخر.']]} />`),
        page(html`${h2('One word was changed 1', 'فيه كلمة اتغيرت 1')}${p('Real sentences of the finals; "..." = we cut a part.', 'جمل حقيقية من الفاينلات، والنقط معناها إننا اختصرنا.')}<${TFq} id="tf1" items=${TF.slice(0, 4)} />`, t('One-word traps', 'فخ الكلمة الواحدة')),
        page(html`${h2('One word was changed 2', 'فيه كلمة اتغيرت 2')}<${TFq} id="tf2" items=${TF.slice(4, 8)} />`),
        page(html`${h2('One word was changed 3', 'فيه كلمة اتغيرت 3')}<${TFq} id="tf3" items=${TF.slice(8, 12)} />`),
        page(html`${h2('One word was changed 4', 'فيه كلمة اتغيرت 4')}<${TFq} id="tf4" items=${TF.slice(12)} />`),

        // ── the lectures ──
        know(1, ['More than a program', 'أكتر من برنامج'], [
          ['<b>Software</b> = executable code + associated libraries + documentation.', 'الـ <b>software</b> كود ومعاه libraries و documentation.'],
          ['<b>Process activities (4):</b> specification, development, validation, evolution.', '<b>الأنشطة أربعة</b>: specification و development و validation و evolution.'],
          ['<b>Good software:</b> operational (budget, usability, security...), transitional (portability, reusability...), maintenance (modularity, flexibility...).', '<b>السوفتوير الكويس</b>: وهو شغال (usability و security)، وهو بيتنقل (portability و reusability)، وهو بيتصلح (modularity و flexibility).'],
          ['<b>Why essential:</b> large software, scalability, cost, dynamic nature, quality management.', '<b>ليه مهمة</b>: حجم كبير، و scalability، وتكلفة، وطبيعة متغيرة، وجودة.'],
          ['<b>Generic:</b> the developer owns the specification. <b>Customized:</b> the customer owns it.', 'الـ <b>generic</b> قراره عند المطور. والـ <b>customized</b> قراره عند العميل.']],
          { q: ['Not a software process activity?', 'مين مش من الأنشطة؟'], o: ['Evolution', 'Dependence', 'Validation'], a: 1, w: ['It came in Final 2023/24, first term.', 'جه في فاينل 23/24 الترم الأول.'] }),
        know(2, ['Every model in one line', 'كل موديل في سطر'], [
          ['<b>Waterfall:</b> sequential. Feature: <b>linearity</b>. <b>Iterative</b> waterfall adds feedback paths.', 'الـ <b>waterfall</b>: متسلسل، وميزته <b>linearity</b>. والـ <b>iterative</b> معاه طرق رجوع.'],
          ['<b>Prototyping:</b> a toy version. GUI, unclear requirements.', 'الـ <b>prototyping</b>: نسخة لعبة، للـ GUI والـ requirements الناقصة.'],
          ['<b>Spiral:</b> each loop is a phase with four quadrants. Feature: <b>risk management</b>.', 'الـ <b>spiral</b>: كل لفة مرحلة بأربع أجزاء. ميزته <b>risk management</b>.'],
          ['<b>V-model:</b> feature <b>testing</b>. Left verification, right validation.', 'الـ <b>V-model</b>: ميزته <b>testing</b>. الشمال verification واليمين validation.'],
          ['<b>Agile:</b> feature <b>feedback</b>. <b>Scrum:</b> incremental progress; product owner, scrum master, team up to 7.', 'الـ <b>Agile</b>: ميزته <b>feedback</b>. والـ <b>Scrum</b>: تقدم تدريجي، و product owner و scrum master وفريق لحد 7.']],
          { q: ['A wrong interface between two modules is caught in the ... test.', 'غلطة في الربط بين جزئين بتتمسك في أنهي test؟'], o: ['Unit', 'Integration', 'Acceptance'], a: 1, w: ['System design pairs with the integration test.', 'الـ system design قصاده الـ integration test.'] }),
        know(3, ['Goals, activities, principles', 'أهداف وأنشطة ومبادئ'], [
          ['<b>3 goals, 5 activities, 4 principles.</b> "Design" is an activity; "system design" and "software design" are principles.', '<b>3 أهداف و 5 أنشطة و 4 مبادئ.</b> كلمة design لوحدها نشاط، لكن system design و software design مبادئ.'],
          ['<b>Design considerations (5):</b> modularity, abstraction and information hiding, localization, uniformity, conformability.', '<b>اعتبارات التصميم خمسة</b>: modularity، و abstraction and information hiding، و localization، و uniformity، و conformability.'],
          ['<b>Maturity:</b> 1 initial, 2 repeatable, 3 defined, 4 managed, 5 optimizing.', 'الـ <b>maturity</b>: الأول initial، وبعده repeatable، وبعده defined، وبعده managed، وبعده optimizing.'],
          ['<b>Reliable</b> = correct + meets its initial specifications + performs as specified.', 'السوفتوير <b>reliable</b> لو صح، ومطابق للـ specifications، وبيشتغل زي ما اتكتب.'],
          ['Reliability has four sides: specification, design, implementation, documentation.', 'الـ reliability أربع نواحي: specification و design و implementation و documentation.']],
          { q: ['Basic controls exist, but each project has its own methods. Level?', 'فيه ضوابط، بس كل مشروع ليه طريقته. مستوى كام؟'], o: ['1', '2', '3'], a: 1, w: ['Repeatable. Common definitions come at level 3.', 'ده repeatable. والتعريفات الموحدة في المستوى 3.'] }),
        know(4, ['From the problem to the SRS', 'من المشكلة للـ SRS'], [
          ['<b>Functional:</b> what the system must do. <b>Non-functional:</b> how it behaves (performance, security, usability...).', 'الـ <b>functional</b>: السيستم بيعمل إيه. والـ <b>non-functional</b>: بيتصرف إزاي (سرعة، أمان، سهولة).'],
          ['<b>SRS parts:</b> functional, non-functional, goals of implementation.', '<b>أجزاء الـ SRS</b>: الـ functional، والـ non-functional، والـ goals of implementation.'],
          ['<b>Good SRS (6):</b> concise, structured, black-box view, conceptual integrity, response to undesired events, verifiable.', '<b>صفاته ستة</b>: concise، و structured، و black-box view، و conceptual integrity، و response to undesired events، و verifiable.'],
          ['<b>RTM</b> follows each requirement from its origin to the final product.', 'الـ <b>RTM</b> بيتابع كل requirement من أصله للمنتج النهائي.'],
          ['<b>DevOps</b> covers both teams; <b>Agile</b> only development. <b>Git</b> is local, <b>GitHub</b> is a cloud service.', 'الـ <b>DevOps</b> للفريقين، والـ <b>Agile</b> للتطوير بس. والـ <b>Git</b> على جهازك، والـ <b>GitHub</b> على الـ cloud.']],
          { q: ['"Checkout finishes in under 3 seconds" is ...', 'الدفع يخلص في أقل من 3 ثواني، ده إيه؟'], o: ['Functional', 'Non-functional'], a: 1, w: ['It says how fast, not what.', 'بيقول بسرعة إيه، مش بيعمل إيه.'] }),
        page(html`${LT(4)}${h2('Sales promotion: decision table', 'الخصومات: الـ decision table')}
          <${TB} cols="1.7fr .7fr .7fr .7fr .7fr" rows=${[['Rule', '1', '2', '3', '4'], ['Preferred customer', 'Y', 'Y', 'Y', 'N'], ['Large order', 'Y', 'Y', 'N', '-'], ['Card', 'Y', 'N', '-', '-'], ['5% discount', 'X', 'X', '', ''], ['Extra 5%', 'X', '', '', ''], ['$25 coupon', '', '', 'X', ''], ['$5 coupon', '', '', '', 'X']]} />
          ${meth('Method', 'الطريقة', [
            ['3 yes/no conditions give 2<sup>3</sup> = 8 rules.', 'تلات شروط يبقوا <bdi dir="ltr">2<sup>3</sup> = 8</bdi> rules.'],
            ['Mark the actions of each rule.', 'علّم الـ actions بتاعة كل rule.'],
            ['Merge columns with the same action, and write a dash: 4 rules stay.', 'ادمج الأعمدة اللي ليها نفس الـ action وحط شرطة: يفضل 4.']])}
          ${p('<b>Decision tree:</b> edges = conditions, leaves = actions.', 'الـ <b>decision tree</b>: الـ edges شروط، والـ leaves هي الـ actions.')}`),
        know(5, ['Can you test it?', 'ينفع يتاختبر؟'], [
          ['A <b>requirement</b> can be <b>tested</b>. A <b>goal</b> is a more general characteristic.', 'الـ <b>requirement</b> ينفع <b>يتاختبر</b>. والـ <b>goal</b> صفة عامة.'],
          ['In the first phase the user defines his <b>requirements, goals and constraints</b>.', 'في أول مرحلة المستخدم بيحدد <b>requirements و goals و constraints</b>.'],
          ['<b>Software specification</b>: part of design, in a <b>high-level</b> abstract way. Components, not user services.', 'الـ <b>software specification</b> جزء من الـ design بشكل <b>high-level</b>، وعن الـ components مش الـ user services.'],
          ['<b>Languages:</b> RSL real-time; PSL/PSA information processing; SADT management information systems.', '<b>اللغات</b>: الـ RSL للـ real-time، والـ PSL/PSA للـ information processing، والـ SADT للـ management information systems.'],
          ['<b>Algebraic specification:</b> interface part and axioms part.', 'الـ <b>algebraic specification</b>: جزء interface وجزء axioms.']],
          { q: ['"The system should be fast" is a ...', 'جملة: السيستم لازم يكون سريع. دي إيه؟'], o: ['Requirement', 'Goal'], a: 1, w: ['No number, so it cannot be tested.', 'مفيهاش رقم، فمش هتعرف تختبرها.'] }),
        know(6, ['High inside, low between', 'عالي جوه وواطي بين'], [
          ['<b>Design</b> turns "what" into "how". Levels: data, architectural, high-level, detailed.', 'الـ <b>design</b> بيحوّل إيه لـ إزاي. مستوياته: data، و architectural، و high-level، و detailed.'],
          ['<b>Cohesion</b> inside a module: want <b>high</b>. <b>Coupling</b> between modules: want <b>low</b>.', 'الـ <b>cohesion</b> جوه الـ module وعايزينه <b>عالي</b>. والـ <b>coupling</b> بين الـ modules وعايزينه <b>واطي</b>.'],
          ['<b>DFD symbols:</b> rectangle entity, circle process, two lines store, arrow data.', '<b>رموز الـ DFD</b>: المستطيل entity، والدايرة process، والخطين store، والسهم داتا.'],
          ['<b>Numbers:</b> 0, then 0.1, 0.2; children of 0.3 are 0.3.1, 0.3.2.', '<b>الترقيم</b>: الأول 0، وبعده <bdi dir="ltr">0.1, 0.2</bdi>، وولاد 0.3 هما <bdi dir="ltr">0.3.1, 0.3.2</bdi>.'],
          ['<b>Shortcomings:</b> imprecise labels, no control aspects, subjective decomposition, no specific guidance.', '<b>عيوبه</b>: أسماء مش دقيقة، ومفيش control، والتقسيم بالرأي، ومفيش طريقة محددة.']],
          { q: ['External entities appear in ...', 'الـ external entities بتظهر فين؟'], o: ['Context only', 'Every level'], a: 0, w: ['Lecture rule: only in the context diagram.', 'قاعدة المحاضرة: في الـ context diagram بس.'] }),
        know(7, ['Two families of design', 'عيلتين للـ design'], [
          ['<b>Classification:</b> top-down functional design and object-oriented design.', '<b>التصنيف</b>: top-down functional design و object-oriented design.'],
          ['<b>High level:</b> DFD and structure charts. <b>Detail and control:</b> a description language (DDL). Flowcharts are inadequate.', '<b>المستوى العالي</b>: DFD و structure charts. <b>التفاصيل والـ control</b>: لغة وصف (DDL). والـ flowcharts مش كفاية.'],
          ['<b>Structure chart:</b> rectangle, arrow, circled arrow. No order of activation.', 'الـ <b>structure chart</b>: مستطيل، وسهم، وسهم بدايرة. ومش بيقول مين الأول.'],
          ['<b>Validate a design:</b> it is correct (verification) and valid (meets the requirements).', '<b>مراجعة الـ design</b>: يكون correct (verification) و valid (بيلبي الـ requirements).'],
          ['<b>Library:</b> book = environment-hidden, bar code = environment-visible, internal identifier = implementation-hidden.', '<b>المكتبة</b>: الكتاب environment-hidden، والـ bar code environment-visible، والـ internal identifier implementation-hidden.']],
          { q: ['A DFD document describes ...', 'الـ DFD بيوصف إيه؟'], o: ['Data input', 'Control information', 'Sequencing'], a: 0, w: ['Asked in 4 finals.', 'جه في 4 فاينلات.'] }),
        know(8, ['Need to know', 'على قد الحاجة'], [
          ['<b>Information hiding:</b> a unit accesses only the objects its function requires ("need to know").', 'الـ <b>information hiding</b>: كل وحدة توصل للي محتاجاه بس (need to know).'],
          ['<b>3 advantages:</b> hidden data is not corrupted; more secure, with data independence; the representation can change without changing its users.', '<b>تلات مميزات</b>: الداتا المخفية مابتتخربش، وأمان أكتر مع data independence، والتمثيل يتغير من غير ما اللي بيستخدمه يتغير.'],
          ['<b>Portability:</b> run under more than one computer / operating system configuration.', 'الـ <b>portability</b>: يشتغل على أكتر من computer أو operating system.'],
          ['<b>3 techniques:</b> emulation, abstract machine language, preprocessors.', '<b>تلات طرق</b>: emulation، و abstract machine language، و preprocessors.'],
          ['<b>Style</b> decides readability. Guidelines, not rigid rules.', 'الـ <b>style</b> بيحدد سهولة القراية. إرشادات، مش قواعد جامدة.']],
          { q: ['"Need to know" is the principle of ...', 'مبدأ need to know اسمه إيه؟'], o: ['Encapsulation', 'Information hiding'], a: 1, w: ['Final 2022/23 put encapsulation as a trap.', 'فاينل 22/23 حط encapsulation كفخ.'] }),
        page(html`${LT(9)}${h2('Read the lines', 'اقرا الخطوط')}<${Uml} />
          ${kn([
            ['<b>include:</b> always, arrow from the base. <b>extend:</b> optional, arrow to the base.', 'الـ <b>include</b> دايمًا، والسهم خارج من الأساسي. والـ <b>extend</b> اختياري، والسهم رايح للأساسي.'],
            ['<b>Structural:</b> class, object, component, deployment, package, composite structure. The rest are <b>behavioral</b>.', 'الـ <b>structural</b>: الـ class و object و component و deployment و package و composite structure. والباقي <b>behavioral</b>.'],
            ['<code>+</code> public, <code>#</code> protected, <code>-</code> private.', 'علامة <code>+</code> معناها public، و <code>#</code> معناها protected، و <code>-</code> معناها private.']])}`, sec(9)),
        know(10, ['Three drawings', 'تلات رسومات'], [
          ['<b>WBS</b> = what (a tree). <b>Activity network</b> = the order. <b>Gantt chart</b> = when.', 'الـ <b>WBS</b> بتقول إيه (شجرة). والـ <b>activity network</b> الترتيب. والـ <b>Gantt chart</b> المواعيد.'],
          ['<b>Milestone:</b> duration 0, drawn as a diamond.', 'الـ <b>milestone</b>: مدتها 0، وبتترسم معيّن.'],
          ['<b>A slip:</b> late by the slip minus the slack, if one task slips alone.', '<b>لو task واحدة اتأخرت</b>: تأخير المشروع هو التأخير ناقص الـ slack.'],
          ['<b>Exercise A to L</b> (J after G): E, F, G, J, K, L = 20 days. H, E and K slip 2 each: 24.', '<b>تمرين A لـ L</b> (الـ J بعد G): المسار <bdi dir="ltr">E, F, G, J, K, L</bdi> بـ 20 يوم. ولو H و E و K اتأخروا يومين يبقى 24.'],
          ['<b>Homework:</b> HW1 = 14 months, HW2 = 37 weeks.', '<b>الواجبات</b>: الأول 14 شهر، والتاني 37 أسبوع.']],
          { q: ['Slack 5, the task is late by 3. The project is late by ...', 'الـ slack 5 والـ task اتأخرت 3. المشروع يتأخر كام؟'], o: ['0', '2', '3'], a: 0, w: ['The slack covers it.', 'الـ slack غطى التأخير.'] }),
        know(11, ['Measure, then estimate', 'قيس وبعدها قدّر'], [
          ['<b>Direct:</b> cost, effort, LOC, speed, defects. <b>Indirect:</b> functionality, quality, complexity, efficiency.', 'الـ <b>direct</b>: الـ cost و effort و LOC و speed و defects. والـ <b>indirect</b>: الـ functionality و quality و complexity و efficiency.'],
          ['<b>Size-oriented</b> is direct. <b>Function-oriented</b> is indirect.', 'الـ <b>size-oriented</b> مباشر، والـ <b>function-oriented</b> غير مباشر.'],
          ['<b>Expected value:</b> (a + 4m + b) / 6. For 400, 500, 900: 550.', 'الـ <b>expected value</b>: <bdi dir="ltr">(a + 4m + b) / 6</bdi>. ولو 400 و 500 و 900 يطلع 550.'],
          ['<b>Putnam:</b> K = L<sup>3</sup> / (C<sub>k</sub><sup>3</sup> t<sub>d</sub><sup>4</sup>), in person-years.', 'الـ <b>Putnam</b>: <bdi dir="ltr">K = L<sup>3</sup> / (C<sub>k</sub><sup>3</sup> t<sub>d</sub><sup>4</sup>)</bdi>، والناتج بالـ person-years.'],
          ['<b>Four options:</b> delay, decomposition, empirical model, automated tools.', '<b>أربع اختيارات للتقدير</b>: التأجيل، والـ decomposition، والـ empirical model، والأدوات الجاهزة.']],
          { q: ['1 KLOC, embedded. The effort is ...', 'لو 1 KLOC و embedded، الجهد كام؟'], o: ['2.4', '3.0', '3.6'], a: 2, w: ['1 to any power is 1, so E = a.', 'واحد في أي أس بواحد، فالجهد هو الـ a.'] }),
        know(12, ['Top-down or bottom-up test', 'الاختبار من فوق ولا من تحت'], [
          ['<b>Top-down:</b> with <b>stubs</b>. Design errors early, a working system early. Stubs are hard to write.', 'الـ <b>top-down</b>: معاه <b>stubs</b>. أخطاء الـ design بدري، وسيستم شغال بدري. بس الـ stubs صعبة.'],
          ['<b>Bottom-up:</b> test cases are easier. No working program until the last module.', 'الـ <b>bottom-up</b>: الـ test cases أسهل، بس مفيش برنامج شغال لحد آخر module.'],
          ['<b>Test case</b> = input + function + expected output. <b>Test data</b> = the input only.', 'الـ <b>test case</b>: الـ input والـ function والـ expected output. والـ <b>test data</b> هي الـ input بس.'],
          ['Testing shows the <b>presence</b> of errors, never their absence.', 'الـ testing بيثبت <b>وجود</b> أخطاء، ومش بيثبت عدم وجودها.'],
          ['<b>EFS</b> counts how many times each statement is executed.', 'الـ <b>EFS</b> بيعد كل statement اتنفذت كام مرة.']],
          { q: ['Testing the running software is ...', 'لو بنختبر البرنامج وهو شغال، ده اسمه إيه؟'], o: ['Static', 'Dynamic'], a: 1, w: ['Final 2025/26. Static = without running ‡.', 'فاينل 25/26. والـ static من غير تشغيل ‡.'] }),
        know(13, ['Quality has eleven names', 'الجودة ليها 11 اسم'], [
          ['<b>Operation (5):</b> correctness, reliability, efficiency, integrity, usability.', '<b>وإنت بتستخدمه 5</b>: الـ correctness و reliability و efficiency و integrity و usability.'],
          ['<b>Revision (3):</b> maintainability, flexibility, testability.', '<b>وإنت بتعدله 3</b>: الـ maintainability و flexibility و testability.'],
          ['<b>Transition (3):</b> portability, reusability, interoperability.', '<b>وإنت بتنقله 3</b>: الـ portability و reusability و interoperability.'],
          ['<b>FTR:</b> a meeting of technical staff with the sole purpose of uncovering quality problems.', 'الـ <b>FTR</b>: اجتماع فني هدفه الوحيد كشف مشاكل الجودة.'],
          ['<b>Numbers:</b> 10 errors in 200 tests: F(1) = 0.05 and R(1) = 0.95.', '<b>الأرقام</b>: عشر أخطاء في 200 اختبار: <bdi dir="ltr">F(1) = 0.05</bdi> و <bdi dir="ltr">R(1) = 0.95</bdi>.']],
          { q: ['Modify a program that already works: which factor?', 'تعديل برنامج شغال: أنهي factor؟'], o: ['Maintainability', 'Flexibility'], a: 1, w: ['Maintainability is to locate and fix an error.', 'الـ maintainability إنك تلاقي غلطة وتصلحها.'] }),

        // ── showdowns across lectures ──
        page(html`<${Fireside} sub=${t('Lecture 12 meets Lecture 13', 'محاضرة 12 قدام محاضرة 13')} />
          <${Chat} names=${['Testing', 'SQA']} lines=${(A ? [
            [0, 'أنا بشغّل البرنامج وأطلّع الأخطاء.'], [1, 'وأنا شغال من قبل ما يبقى فيه برنامج: نشاط <b>umbrella</b>.'],
            [0, 'عندي 5 مراحل، من الـ function لحد الـ <b>acceptance</b>.'], [1, 'وعندي 7 حاجات، والـ testing واحدة منهم.'],
            [0, 'يعني أنا جزء منك؟'], [1, 'أيوه. بس من غيرك مش هعرف إن فيه أخطاء.']]
            : [[0, 'I run the program and bring out the errors.'], [1, 'I work before there is a program: an <b>umbrella</b> activity.'],
            [0, 'I have 5 stages, from function to <b>acceptance</b>.'], [1, 'I have 7 jobs, and testing is one of them.'],
            [0, 'So I am a part of you?'], [1, 'Yes. But without you I would not see the errors.']])} />
          ${hand('5 stages, 7 jobs: two essays, two numbers', 'الـ testing بـ 5 مراحل، والـ SQA بـ 7 حاجات')}`, t('Showdowns', 'المواجهات')),
        page(html`<${Fireside} sub=${t('Lecture 6 meets Lecture 10', 'محاضرة 6 قدام محاضرة 10')} />
          <${Chat} names=${['DFD', 'Activity network']} lines=${(A ? [
            [0, 'السهم عندي <b>داتا</b> بتتحرك.'], [1, 'والسهم عندي معناه <b>استنى</b>: دي بعد دي.'],
            [0, 'اكتب على كل سهم اسم الداتا.'], [1, 'وأنا اكتب المدة جوه المربع.'],
            [0, 'محدش يسألني مين الأول.'], [1, 'وأنا كل شغلي مين الأول، وأطول طريق اسمه <b>critical path</b>.']]
            : [[0, 'My arrow is <b>data</b> that moves.'], [1, 'My arrow means <b>wait</b>: this one after that one.'],
            [0, 'Write the name of the data on every arrow.'], [1, 'And write the duration in every box.'],
            [0, 'Do not ask me who comes first.'], [1, 'That is all I do. My longest way is the <b>critical path</b>.']])} />
          ${hand('two drawings, two kinds of arrow', 'رسمتين، ونوعين من الأسهم')}`),
        page(html`${h2('Who am I?', 'أنا مين؟')}
          <${Match} id="who" left=${['Stub', 'Slack', 'Cohesion', 'RTM', 'Stakeholder', 'Milestone', 'Integrity']}
            right=${L([['I last 0 days', 'أنا مدتي 0 يوم'], ['I stand in for a module that is not written', 'أنا واقف مكان module لسه ماتكتبش'], ['I control unauthorized access', 'أنا بمنع الدخول غير المصرح'], ['I follow a requirement to the product', 'أنا بمشي ورا الـ requirement لحد المنتج'], ['I am the time a task can be late', 'أنا الوقت اللي الـ task تقدر تتأخره'], ['I have an interest in the system', 'أنا ليا مصلحة في السيستم'], ['I live inside one module', 'أنا ساكن جوه module واحد']])} answer=${[1, 4, 6, 3, 5, 0, 2]} />`),

        // ── exam corner: the doctors' questions ──
        page(html`${mq('x1', /^Attributes of good software is/)}${mq('x2', /^A descriptive and diagrammatic/)}`, t('The exam corner', 'ركن الامتحان')),
        page(html`${mq('x3', /^The most important feature of the Spiral/)}${mq('x4', /^Which SDLC would you follow for developing GUI/)}`),
        page(html`${mq('x5', /^The requirement should be validated with both the/)}${mq('x6', /^A requirement is something that can be/)}`),
        page(html`${mq('x7', /inter-dependability among modules/)}${mq('x8', /^Classification of Software Design/)}`),
        page(html`${mq('x9', /^Each program may then be designed/)}${mq('x10', /^Programs should be written so that/)}`),
        page(html`${mq('x13', /^The goal of a software tester/)}${mq('x14', /^What is the main data are used to test spreadsheet/)}`),

        // ── a mock in the new style, ours ──
        page(html`${tag('Mock final (ours) · 60 marks · 2 hours', 'فاينل تجريبي من عندنا · 60 درجة · ساعتين')}${h2('Take a clean sheet', 'هات ورقة فاضية')}
          ${kn([
            ['<b>Q1 (20):</b> the short questions of the next page.', '<b>السؤال الأول (20)</b>: الأسئلة القصيرة في الصفحة الجاية.'],
            ['<b>Q2 (20):</b> (a) Explain the testing process stages. (b) Describe SQA. (c) A library: a member asks for a book; the system checks the member, searches the shelf file, and answers "taken" or "not available". Draw the context diagram and level 1.', '<b>السؤال التاني (20)</b>: أول جزء مراحل الـ testing، وتاني جزء الـ SQA، وتالت جزء مكتبة: العضو بيطلب كتاب، والسيستم يتأكد من العضو، ويدور في ملف الكتب، ويرد taken أو not available. ارسم الـ context diagram والـ level 1.'],
            ['<b>Q3 (20):</b> (a) A <b>text editor</b> of 12,000 LOC: effort, time, persons. (b) A 3; B 5 and C 4 after A; D 6 after B and C; E 2 after C; F 3 after D and E (days): critical path. (c) A program accepts one integer from 18 to 60: partitions and values.', '<b>السؤال التالت (20)</b>: أول جزء <b>text editor</b> من 12,000 سطر: effort و time و persons. وتاني جزء شبكة بالأيام: الـ A بـ 3، وبعدها B بـ 5 و C بـ 4، والـ D بـ 6 بعد B و C، والـ E بـ 2 بعد C، والـ F بـ 3 بعد D و E: هات الـ critical path. وتالت جزء برنامج بياخد رقم صحيح من 18 لـ 60: هات الـ partitions والقيم.']])}`, t('Mock final', 'فاينل تجريبي')),
        page(html`${tag('Mock · Q1 (ours)', 'التجريبي · السؤال الأول (من عندنا)')}<${MCs} id="mk1" items=${[
          ['A model for a large project with many <b>risks</b>:', ['Spiral', 'Classical waterfall', 'Prototyping'], 0, 'Its feature is risk management.', 'ميزته risk management.'],
          ['After <b>Release</b> in the DevOps loop comes:', ['Monitor', 'Deploy', 'Test'], 1, 'Release, Deploy, Operate, Monitor.', 'الترتيب: Release وبعدها Deploy وبعدها Operate وبعدها Monitor.'],
          ['{x}* in a data dictionary means:', ['x is optional', 'x zero or more times', 'x five times'], 1, '(x) is optional, {x}5 is five times.', 'القوس العادي اختياري، والمعقوف تكرار.']]} />`),
        page(html`${tag('Mock · Q1, the rest (ours)', 'التجريبي · باقي السؤال الأول (من عندنا)')}<${MCs} id="mk1b" items=${[
          ['Software that meets the <b>customer\'s</b> requirements is:', ['verified', 'validated', 'debugged'], 1, 'Specification = verification. Customer = validation.', 'كلمة specification تبقى verification، وكلمة customer تبقى validation.'],
          ['In COCOMO the time is computed from:', ['KLOC', 'the effort E', 'the persons'], 1, 'T = 2.5 × E to the power d.', 'الوقت من الـ E، مش من الـ KLOC.']]} />`),
        page(html`${tag('Mock · Q3 answers (ours)', 'التجريبي · حل السؤال التالت (من عندنا)')}
          ${p('<b>(a)</b> Text editor = utility = semi-detached, 12 KLOC.', '<b>أول جزء</b>: الـ text editor يعني utility، يعني semi-detached، و 12 KLOC.')}
          <${Ln} l=${(r => ['E = 3.0 × (12)<sup>1.12</sup> = ' + f2(r.E) + ' PM', 'T = 2.5 × (' + f2(r.E) + ')<sup>0.35</sup> = ' + f2(r.D) + ' mo', 'P = E / T = ' + f2(r.P) + ' persons'])(coco('s', 12))} />
          ${p('<b>(b)</b> The network, with slack:', '<b>تاني جزء</b>: الشبكة ومعاها الـ slack:')}
          <${Gantt} k="mk" rh=${20} />
          ${p('A, B, D, F = 3 + 5 + 6 + 3 = <b>17 days</b>. Slack: C 1, E 5.', 'المسار <bdi dir="ltr">A, B, D, F</bdi> يعني <bdi dir="ltr">3 + 5 + 6 + 3 = <b>17</b></bdi> يوم. والـ slack: الـ C بـ 1 والـ E بـ 5.')}
          ${p('<b>(c)</b> Below 18: invalid, <b>17</b>. From 18 to 60: valid, <b>18, 40, 60</b>. Above 60: invalid, <b>61</b>.', '<b>تالت جزء</b>: تحت 18 غلط: <b>17</b>. من 18 لـ 60 صح: <bdi dir="ltr"><b>18, 40, 60</b></bdi>. فوق 60 غلط: <b>61</b>.')}`),
        page(html`${tag('Mock · Q2 (c) answer (ours)', 'التجريبي · حل السؤال التاني c (من عندنا)')}
          <${Ctx} P=${LBS} />
          ${kn([
            ['<b>0.1 check-member:</b> reads the member file; passes the valid request.', '<b>الدايرة 0.1 check-member</b>: بتقرا ملف الأعضاء، وتعدّي الطلب السليم.'],
            ['<b>0.2 search-shelf:</b> reads the shelf file; gives the book status.', '<b>الدايرة 0.2 search-shelf</b>: بتقرا ملف الكتب، وتطلّع حالة الكتاب.'],
            ['<b>0.3 make-answer:</b> turns the status into the answer, and writes the loan on the shelf file.', '<b>الدايرة 0.3 make-answer</b>: بتحوّل الحالة لرد، وتكتب الاستعارة في ملف الكتب.'],
            ['<b>Balanced:</b> request goes in and answer comes out at both levels.', '<b>الـ balance</b>: الـ request داخل والـ answer خارج في المستويين.']])}
          <${Ln} l=${['request : member-no + title', 'answer  : ["taken",', '           "not available"]']} />
          ${p('Q2 (a) and (b): pages "Testing stages" and "SQA" of this book.', 'أول جزئين في السؤال التاني: صفحات الـ testing والـ SQA في الكتاب ده.')}`),

        page(html`${h2('Exam day: 120 minutes', 'يوم الامتحان: 120 دقيقة')}${p('Our plan, for the shape of the Final 2025/26.', 'خطة من عندنا، على شكل فاينل 25/26.')}
          ${plan([
            ["5'", 'Read everything. Start with what you know best.', 'اقرا الورقة كلها، وابدأ باللي عارفه أكتر.'],
            ["25'", 'Q1: 20 short questions. Look for the changed word.', 'السؤال الأول: 20 سؤال قصير. دوّر على الكلمة اللي اتغيرت.'],
            ["35'", 'Q2: drawings first, then the lines of text.', 'السؤال التاني: الرسومات الأول، وبعدها الكلام.'],
            ["40'", 'Q3: write formula, numbers, result, unit.', 'السؤال التالت: القانون، والتعويض، والناتج، والوحدة.'],
            ["15'", 'Check units, arrow names and the DFD balance.', 'راجع الوحدات، وأسماء الأسهم، والـ balance.']])}
          ${kn([
            ['<b>Bring:</b> a scientific calculator, a ruler, two pens.', '<b>هات معاك</b>: آلة علمية، ومسطرة، وقلمين.'],
            ['<b>Test your calculator tonight:</b> 39.8 to the power 1.05 must give 47.85.', '<b>جرّب الآلة النهارده</b>: <bdi dir="ltr">39.8<sup>1.05</sup></bdi> لازم يطلع 47.85.']])}`, t('Exam day', 'يوم الامتحان')),
        page(html`<${Bullets} items=${L([
          ['COCOMO: E = a (KLOC)<sup>b</sup>, T = 2.5 E<sup>d</sup>, P = E / T.', 'الـ COCOMO: <bdi dir="ltr">E = a (KLOC)<sup>b</sup></bdi>، وبعدها <bdi dir="ltr">T = 2.5 E<sup>d</sup></bdi>، وبعدها <bdi dir="ltr">P = E / T</bdi>.'],
          ['Application organic, utility semi-detached, system embedded ‡.', 'الـ application يبقى organic، والـ utility يبقى semi-detached، والـ system يبقى embedded ‡.'],
          ['Testing: function, module, sub-system, system, acceptance.', 'الـ testing: الـ function، وبعدها module، وبعدها sub-system، وبعدها system، وبعدها acceptance.'],
          ['Life cycle: five phases, arrows back from maintenance to all.', 'دورة الحياة: خمس مراحل، ومن الـ maintenance سهم راجع للكل.'],
          ['SQA: umbrella + seven jobs. Successful project: seven things.', 'الـ SQA: كلمة umbrella وسبع حاجات. والمشروع الناجح: سبع حاجات.'],
          ['Effort = FP / productivity.', 'الجهد: الـ FP على الإنتاجية.'],
          ['50 months = D. 50 efforts = E. Always find L first.', 'لو 50 months تبقى D، ولو 50 efforts تبقى E. وهات الـ L الأول.'],
          ['ES = largest EF before. LF = smallest LS after. Longest path is critical.', 'الـ ES أكبر EF قبلها، والـ LF أصغر LS بعدها، وأطول مسار هو الـ critical.']])} />`, t('Bullet points', 'الخلاصة')),
        page(html`<${Bullets} items=${L([
          ['DFD: context is one circle 0; level 1 has 3 to 7; both balance.', 'الـ DFD: الـ context دايرة واحدة رقمها 0، والـ level 1 من 3 لـ 7، والاتنين balanced.'],
          ['Dictionary: + both, [ ] one of, ( ) optional, { } repeat.', 'الـ dictionary: علامة + الاتنين، والمربع واحد منهم، والعادي اختياري، والمعقوف تكرار.'],
          ['Partitions: below, inside, above, and the boundaries.', 'الـ partitions: تحت، وجوه، وفوق، والحدود.'],
          ['DevOps: plan, code, build, test, release, deploy, operate, monitor.', 'الـ DevOps: الـ plan، وبعدها code، وبعدها build، وبعدها test، وبعدها release، وبعدها deploy، وبعدها operate، وبعدها monitor.'],
          ['Waterfall linearity, Agile feedback, Spiral risk, V-model testing.', 'الـ waterfall ميزته linearity، والـ Agile ميزته feedback، والـ spiral ميزته risk، والـ V-model ميزته testing.'],
          ['Cohesion high, coupling low.', 'الـ cohesion عالي، والـ coupling واطي.'],
          ['Requirement: tested. Validated with users and designers.', 'الـ requirement ينفع يتاختبر، وبيتراجع مع users و designers.'],
          ['True or false: hunt for the one changed word.', 'الصح والغلط: دوّر على الكلمة اللي اتغيرت.']])} />`),
        page(html`<div className="hf-end hf-in"><${H1}>${t('Ready to release', 'جاهز للـ release')}</${H1}>
          ${hand('close the book and draw the DevOps loop from memory', 'اقفل الكتاب، وارسم دورة الـ DevOps من دماغك')}
          <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: ALL, only: 'prof', t: Date.now() } }}>${t("All the doctors' questions", 'كل أسئلة الدكاترة')}</${Go}>
          <${Go} to=${{ mode: 'quiz', quizPreset: { lecs: ALL, mock: 40, t: Date.now() } }}>${t('A timed mock final', 'فاينل تجريبي بالوقت')}</${Go}>
          <${Go} to=${{ mode: 'papers' }}>${t('The past papers', 'الامتحانات اللي فاتت')}</${Go}>
          <${Go} to=${{ mode: 'read', lec: 'fin', anchor: null }}>${t('The final summary', 'ملخص الفاينل')}</${Go}>
          <${Talk} who="bug">${X('You found <b>every</b> word I changed. I am going to another course.', 'مسكت <b>كل</b> كلمة غيّرتها. أنا رايح مادة تانية.')}</${Talk}></div>`, t('The end', 'النهاية'))
      ];
    }
  };
})();
