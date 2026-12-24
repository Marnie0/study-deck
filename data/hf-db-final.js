// Head First final revision for Introduction to Database (built on hf.js), English + Egyptian Arabic, same pages in both.
// The whole course in one book, built around what the finals ask: a self-rating, a course map, the anatomy of the five finals and
// eight midterm models, a hot list counted from them by script, every lecture in a few dense pages, then the problems question by
// question (ER diagram, schema, SQL, GRANT and REVOKE, Java, normal forms, written answers), showdowns, an exam corner and a full
// mock with answers. Facts come from the lecture notes and the worked papers; ‡ = not in the course files or the slide differs;
// variants, the mock and advice are ours and say so. The SQL results were produced by sqlite on the sample tables.
(function () {
  const H = window.HF; H.chapters.db = H.chapters.db || {};
  const { html } = H.K; const { useState, useEffect } = React; const calm = H.K.calm;
  const useAr = () => H.K.useKit().lang === 'ar';
  const T = H.K.T;
  const tt = (ar, en, a) => ar ? a : en;

  if (!document.getElementById('hf-css-dbF')) {
    const s = document.createElement('style'); s.id = 'hf-css-dbF';
    s.textContent = `
.hfb{ --dbF-1:#2563EB; --dbF-2:#7C3AED; --dbF-3:#0E8F62; --dbF-4:#C26A06; }
@media (prefers-color-scheme: dark){ :root:not([data-theme="light"]) .hfb{ --dbF-1:#82A8FF; --dbF-2:#BC9BF7; --dbF-3:#55D3A6; --dbF-4:#F5B358; } }
:root[data-theme="dark"] .hfb{ --dbF-1:#82A8FF; --dbF-2:#BC9BF7; --dbF-3:#55D3A6; --dbF-4:#F5B358; }
.hfb .hf-dbF-tag{ align-self:flex-start; display:inline-block; font:700 13px/1 var(--body); text-transform:uppercase; letter-spacing:.05em; color:var(--hf-k); border:1.5px solid var(--hf-k); border-radius:99px; padding:4px 9px; }
.hfb .hf-dbF-tag.red{ color:var(--hf-red); border-color:var(--hf-red); }
.hfb .hf-dbF-src{ font:700 13px/1.2 var(--body); color:var(--graphite); margin:0; }
.hfb .hf-dbF-rd{ display:grid; gap:2px; }
.hfb .hf-dbF-rd .rw{ display:grid; grid-template-columns:24px 1fr auto; gap:7px; align-items:center; padding:1px 0; border-bottom:1px dotted var(--faint); }
.hfb .hf-dbF-n{ width:23px; height:23px; border-radius:50%; display:inline-grid; place-items:center; font:800 13px/1 var(--body); color:var(--paper); flex:none; }
.hfb .hf-dbF-g1{ background:var(--dbF-1); } .hfb .hf-dbF-g2{ background:var(--dbF-2); } .hfb .hf-dbF-g3{ background:var(--dbF-3); } .hfb .hf-dbF-g4{ background:var(--dbF-4); }
.hfb .hf-dbF-rd .nm{ font:600 13.5px/1.2 var(--body); color:var(--ink); }
.hfb .hf-dbF-rd .bt{ display:flex; gap:3px; }
.hfb .hf-dbF-rd .bt button{ font:700 13px/1 var(--body); height:24px; padding:0 7px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-dbF-rd .bt button.k0[aria-pressed="true"]{ background:var(--hf-red); border-color:var(--hf-red); color:var(--paper); }
.hfb .hf-dbF-rd .bt button.k1[aria-pressed="true"]{ background:var(--dbF-4); border-color:var(--dbF-4); color:var(--paper); }
.hfb .hf-dbF-rd .bt button.k2[aria-pressed="true"]{ background:var(--ok); border-color:var(--ok); color:var(--paper); }
.hfb .hf-dbF-steps{ display:grid; gap:4px; }
.hfb .hf-dbF-steps p{ margin:0; display:grid; grid-template-columns:22px 1fr; gap:7px; font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-dbF-steps p > b:first-child{ font:800 15px/1.2 var(--body); color:var(--hf-k); }
.hfb .hf-dbF-map{ position:relative; height:226px; }
.hfb .hf-dbF-map svg{ position:absolute; left:0; top:0; width:100%; height:100%; overflow:visible; }
.hfb .hf-dbF-stop{ position:absolute; transform:translateX(-50%); width:80px; display:flex; flex-direction:column; align-items:center; gap:3px; background:none; border:0; padding:0; cursor:pointer; color:var(--ink); }
.hfb .hf-dbF-stop .hf-dbF-n{ width:31px; height:31px; font-size:14.5px; border:3px solid var(--paper); box-shadow:0 0 0 2px var(--hf-line); transition:transform .25s; }
.hfb .hf-dbF-stop.on .hf-dbF-n{ transform:scale(1.2); box-shadow:0 0 0 3px var(--hf-line); }
.hfb .hf-dbF-stop.on.pulse .hf-dbF-n{ animation:hf-dbF-pulse 1.3s ease-in-out infinite; }
@keyframes hf-dbF-pulse{ 50%{ box-shadow:0 0 0 7px color-mix(in srgb, var(--hf-k) 25%, transparent); } }
.hfb .hf-dbF-stop > span:last-child{ font:600 13px/1.12 var(--body); text-align:center; }
.hfb .hf-dbF-stop.on > span:last-child{ font-weight:800; }
.hfb .hf-dbF-card{ border:2px solid var(--hf-line); border-radius:9px; padding:8px 10px; height:158px; overflow:hidden; background:var(--paper); box-shadow:4px 4px 0 var(--hf-grey2); }
.hfb .hf-dbF-card .hd{ display:flex; align-items:center; gap:7px; margin:0 0 4px; font:800 15px/1.15 var(--body); color:var(--ink); }
.hfb .hf-dbF-card .lb{ font:700 13px/1.2 var(--body); text-transform:uppercase; letter-spacing:.05em; color:var(--graphite); margin:0; }
.hfb .hf-dbF-card .tx{ font-size:14px; line-height:1.33; margin:2px 0 0; color:var(--ink); }
.hfb .hf-dbF-card .pp{ font:700 13px/1.2 var(--body); color:var(--hf-k); margin:4px 0 0; }
.hfb .hf-dbF-legend{ display:flex; flex-wrap:wrap; gap:4px 10px; }
.hfb .hf-dbF-legend span{ display:inline-flex; align-items:center; gap:5px; font:600 13px/1.1 var(--body); color:var(--ink); }
.hfb .hf-dbF-legend i{ width:11px; height:11px; border-radius:50%; display:inline-block; }
.hfb .hf-dbF-tabs{ display:flex; gap:4px; flex-wrap:wrap; }
.hfb .hf-dbF-tabs button{ flex:1 1 0; min-width:0; min-height:32px; padding:3px 6px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); font:700 13px/1.1 var(--body); cursor:pointer; }
.hfb .hf-dbF-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-dbF-tabs button.dn{ border-color:var(--ok); }
.hfb .hf-dbF-bar{ display:flex; height:30px; border:2px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-dbF-bar span{ display:grid; place-items:center; font:800 13px/1 var(--body); color:var(--paper); border-left:2px solid var(--paper); white-space:nowrap; overflow:hidden; }
.hfb .hf-dbF-bar span:first-child{ border-left:0; }
.hfb .hf-dbF-qs{ display:grid; gap:5px; }
.hfb .hf-dbF-qs > div{ display:grid; grid-template-columns:50px 1fr; gap:8px; align-items:start; border-bottom:1px dotted var(--faint); padding-bottom:4px; }
.hfb .hf-dbF-qs b.q{ font:800 14px/1.2 var(--body); color:var(--hf-k); }
.hfb .hf-dbF-qs p{ margin:0; font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-dbF-qs p small{ display:block; font-size:13px; color:var(--graphite); line-height:1.3; }
.hfb .hf-dbF-hot{ display:grid; gap:3px; }
.hfb .hf-dbF-hot > div{ display:grid; grid-template-columns:18px 1fr 118px; gap:6px; align-items:center; }
.hfb .hf-dbF-hot .r{ font:800 13px/1 var(--body); color:var(--graphite); text-align:center; }
.hfb .hf-dbF-hot .nm{ font:600 13.5px/1.15 var(--body); color:var(--ink); }
.hfb .hf-dbF-hot .nm small{ font:600 13px/1 var(--body); color:var(--graphite); margin-left:4px; }
.hfb .hf-dbF-hot .bx{ display:flex; align-items:center; gap:4px; }
.hfb .hf-dbF-hot .tr{ flex:none; width:70px; height:13px; background:var(--hf-grey2); border-radius:3px; display:flex; overflow:hidden; }
.hfb .hf-dbF-hot .tr i{ display:block; height:100%; transform-origin:0 50%; animation:hf-dbF-grow .8s cubic-bezier(.2,.7,.2,1) both; }
@keyframes hf-dbF-grow{ from{ transform:scaleX(0); } }
.hfb .hf-dbF-hot .v{ font:800 13px/1 var(--body); color:var(--ink); min-width:18px; }
.hfb .hf-dbF-hot .m{ font:600 13px/1 var(--body); color:var(--graphite); white-space:nowrap; }
.hfb .hf-dbF-hot .sep{ grid-column:1 / -1; border-top:1.5px dashed var(--faint); margin:2px 0; height:0; }
.hfb .hf-dbF-c24{ background:var(--dbF-1); } .hfb .hf-dbF-c25{ background:var(--dbF-4); }
.hfb .hf-dbF-kn{ display:grid; gap:4px; }
.hfb .hf-dbF-kn p{ margin:0; font-size:14px; line-height:1.31; color:var(--ink); padding:3px 0 3px 9px; border-left:3px solid var(--hf-k); }
.hfb .hf-dbF-kn p b{ font-weight:700; }
.hfb .hf-dbF-kn p.ly{ border-left-style:dashed; }
.hfb .hf-dbF-two{ display:grid; grid-template-columns:1fr 1fr; gap:6px; }
.hfb .hf-dbF-two > div{ border:1.5px solid var(--hf-line); border-radius:7px; padding:6px 8px; background:var(--paper); }
.hfb .hf-dbF-two h5{ margin:0 0 3px; font:800 14.5px/1.15 var(--body); color:var(--hf-k); }
.hfb .hf-dbF-two p{ margin:0; font-size:13.5px; line-height:1.3; color:var(--ink); }
.hfb .hf-dbF-flow{ display:flex; flex-wrap:wrap; align-items:center; gap:3px 4px; }
.hfb .hf-dbF-flow b{ font:700 13px/1.15 var(--body); border:1.5px solid var(--hf-line); border-radius:99px; padding:3px 8px; background:var(--paper); color:var(--ink); }
.hfb .hf-dbF-flow i{ font-style:normal; font:800 13px/1 var(--body); color:var(--hf-k); }
.hfb .hf-dbF-flow em{ font:700 13px/1.15 var(--body); font-style:normal; color:var(--graphite); margin-right:2px; }
.hfb .hf-dbF-stat{ display:grid; grid-template-columns:repeat(3, 1fr); gap:6px; }
.hfb .hf-dbF-stat > div{ border:2px solid var(--hf-line); border-radius:8px; padding:5px 6px; text-align:center; background:var(--paper); }
.hfb .hf-dbF-stat b{ display:block; font:800 22px/1.05 var(--body); color:var(--hf-k); }
.hfb .hf-dbF-stat span{ display:block; font-size:13px; line-height:1.22; color:var(--ink); margin-top:2px; }
.hfb .hf-dbF-tf{ display:grid; grid-template-columns:70px 1fr 1fr; border:2px solid var(--hf-line); border-radius:7px; overflow:hidden; }
.hfb .hf-dbF-tf > span{ padding:4px 6px; font:800 13px/1.2 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-dbF-tf > b{ padding:5px 6px; font:700 13px/1.2 var(--body); color:var(--ink); background:var(--hf-grey); border-top:1px solid var(--hf-grey2); display:flex; align-items:center; }
.hfb .hf-dbF-tf > button{ text-align:left; padding:5px 6px; min-height:44px; font:500 13px/1.22 var(--body); color:var(--ink); background:var(--paper); border:0; border-top:1px solid var(--hf-grey2); border-left:1px solid var(--hf-grey2); cursor:pointer; }
.hfb .hf-dbF-tf > button.e{ color:var(--graphite); font-style:italic; }
.hfb .hf-dbF-tf > button.ok{ background:color-mix(in srgb, var(--ok) 13%, var(--paper)); }
.hfb .hf-dbF-tf > button.no{ background:color-mix(in srgb, var(--hf-red) 12%, var(--paper)); }
.hfb .hf-dbF-tf > button.ok::after{ content:" ✓"; color:var(--ok); font-weight:800; }
.hfb .hf-dbF-tf > button.no::after{ content:" ✗"; color:var(--hf-red); font-weight:800; }
.hfb .hf-dbF-chips{ display:flex; flex-wrap:wrap; gap:4px; }
.hfb .hf-dbF-chips button{ font:600 13px/1.1 var(--body); min-height:30px; padding:4px 8px; border-radius:99px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-dbF-chips button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-dbF-chips button.ok{ background:var(--ok); border-color:var(--ok); color:var(--paper); }
.hfb .hf-dbF-chips button.no{ background:var(--hf-red); border-color:var(--hf-red); color:var(--paper); }
.hfb .hf-dbF-chips button.miss{ border-color:var(--ok); border-style:dashed; }
.hfb .hf-dbF-bl{ display:grid; gap:3px; }
.hfb .hf-dbF-bl button{ display:grid; grid-template-columns:22px 1fr; gap:7px; align-items:start; text-align:left; font:500 13.5px/1.28 var(--body); padding:5px 7px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-dbF-bl button .bx{ width:18px; height:18px; border:2px solid var(--hf-line); border-radius:4px; display:grid; place-items:center; font:800 13px/1 var(--body); margin-top:1px; }
.hfb .hf-dbF-bl button[aria-pressed="true"] .bx{ background:var(--hf-line); color:var(--paper); }
.hfb .hf-dbF-bl button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 11%, var(--paper)); }
.hfb .hf-dbF-bl button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 10%, var(--paper)); text-decoration:line-through; text-decoration-color:var(--hf-red); }
.hfb .hf-dbF-bl button.miss{ border-color:var(--ok); border-style:dashed; }
.hfb .hf-dbF-bk{ font-size:15px; line-height:2.05; color:var(--ink); margin:0; }
.hfb .hf-dbF-bk button{ font:700 14px/1.2 var(--body); padding:2px 8px; margin:0 1px; border-radius:6px; border:1.5px dashed var(--hf-hand); background:var(--paper); color:var(--hf-hand); cursor:pointer; }
.hfb .hf-dbF-bk button.ok{ border:1.5px solid var(--ok); color:var(--ok); }
.hfb .hf-dbF-bk button.no{ border:1.5px solid var(--hf-red); color:var(--hf-red); }
.hfb .hf-dbF-tfq{ display:grid; gap:4px; }
.hfb .hf-dbF-tfq > div{ display:grid; grid-template-columns:1fr auto; gap:6px; align-items:center; padding:3px 0; border-bottom:1px dotted var(--faint); }
.hfb .hf-dbF-tfq .s{ font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-dbF-tfq .s small{ display:block; font:600 13px/1.28 var(--body); color:var(--hf-hand); margin-top:2px; }
.hfb .hf-dbF-tfq .ch{ display:flex; gap:3px; }
.hfb .hf-dbF-tfq .ch button{ font:800 13px/1 var(--body); width:32px; height:30px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-dbF-tfq .ch button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-dbF-tfq > div.ok .s::after{ content:" ✓"; color:var(--ok); font-weight:800; }
.hfb .hf-dbF-tfq > div.no .s::after{ content:" ✗"; color:var(--hf-red); font-weight:800; }
.hfb .hf-dbF-or{ display:grid; gap:6px; }
.hfb .hf-dbF-or .slots{ display:grid; gap:4px; counter-reset:o; }
.hfb .hf-dbF-or .slots span{ min-height:32px; display:flex; align-items:center; gap:7px; border:1.5px dashed var(--faint); border-radius:7px; padding:4px 8px; font:600 13.5px/1.25 var(--body); color:var(--ink); }
.hfb .hf-dbF-or .slots span::before{ counter-increment:o; content:counter(o); flex:none; width:20px; height:20px; border-radius:50%; background:var(--hf-grey2); display:grid; place-items:center; font:800 12px/1 var(--body); }
.hfb .hf-dbF-or .slots span.f{ border-style:solid; border-color:var(--hf-line); }
.hfb .hf-dbF-or .slots span.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 11%, var(--paper)); }
.hfb .hf-dbF-or .slots span.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 9%, var(--paper)); }
.hfb .hf-dbF-meth{ border:2px solid var(--hf-k); border-radius:9px; padding:8px 10px; background:color-mix(in srgb, var(--hf-k) 6%, var(--paper)); }
.hfb .hf-dbF-meth h5{ margin:0 0 4px; font:800 14px/1.1 var(--body); text-transform:uppercase; letter-spacing:.06em; color:var(--hf-k); }
.hfb .hf-dbF-meth ol{ margin:0; padding-left:1.2em; }
.hfb .hf-dbF-meth li{ font-size:14px; line-height:1.32; margin:0 0 2px; color:var(--ink); }
.hfb .hf-dbF-plan{ display:grid; gap:4px; }
.hfb .hf-dbF-plan > div{ display:grid; grid-template-columns:58px 1fr; gap:8px; align-items:center; }
.hfb .hf-dbF-plan b.m{ font:800 18px/1 var(--body); color:var(--hf-k); text-align:center; border:2px solid var(--hf-k); border-radius:7px; padding:5px 0; }
.hfb .hf-dbF-plan p{ margin:0; font-size:14px; line-height:1.3; color:var(--ink); }
.hf-ar .hf-dbF-tag, .hf-ar .hf-dbF-src, .hf-ar .hf-dbF-rd .nm, .hf-ar .hf-dbF-rd .bt button, .hf-ar .hf-dbF-steps p, .hf-ar .hf-dbF-stop > span:last-child, .hf-ar .hf-dbF-card .hd, .hf-ar .hf-dbF-card .lb, .hf-ar .hf-dbF-card .tx, .hf-ar .hf-dbF-card .pp, .hf-ar .hf-dbF-legend span, .hf-ar .hf-dbF-tabs button, .hf-ar .hf-dbF-qs p, .hf-ar .hf-dbF-hot .nm, .hf-ar .hf-dbF-hot .m, .hf-ar .hf-dbF-kn p, .hf-ar .hf-dbF-two h5, .hf-ar .hf-dbF-two p, .hf-ar .hf-dbF-stat span, .hf-ar .hf-dbF-tf > span, .hf-ar .hf-dbF-tf > b, .hf-ar .hf-dbF-chips button, .hf-ar .hf-dbF-bl button, .hf-ar .hf-dbF-bk, .hf-ar .hf-dbF-tfq .s, .hf-ar .hf-dbF-tfq .ch button, .hf-ar .hf-dbF-or .slots span, .hf-ar .hf-dbF-meth h5, .hf-ar .hf-dbF-meth li, .hf-ar .hf-dbF-plan p{ font-family:"IBM Plex Sans Arabic", var(--body); letter-spacing:0; text-transform:none; }
.hf-ar .hf-dbF-tfq .s small{ font-family:"Aref Ruqaa", "Caveat", cursive; font-size:15px; line-height:1.4; }
.hf-ar .hf-dbF-kn p, .hf-ar .hf-dbF-card .tx, .hf-ar .hf-dbF-qs p, .hf-ar .hf-dbF-meth li, .hf-ar .hf-dbF-plan p, .hf-ar .hf-dbF-tfq .s, .hf-ar .hf-dbF-steps p{ font-size:13.5px; line-height:1.5; }
.hf-ar .hf-dbF-two p, .hf-ar .hf-dbF-bl button{ font-size:13.5px; line-height:1.45; }
.hf-ar .hf-dbF-kn p{ border-left:0; border-right:3px solid var(--hf-k); padding:2px 9px 2px 0; }
.hf-ar .hf-dbF-hot .nm small{ margin-left:0; margin-right:4px; }
.hf-ar .hf-dbF-bl button, .hf-ar .hf-dbF-tf > button{ text-align:right; }
.hf-ar .hf-dbF-tf > button{ border-left:0; border-right:1px solid var(--hf-grey2); }
.hf-ar .hf-dbF-meth ol{ padding-left:0; padding-right:1.3em; }
.hf-ar .hf-dbF-bk{ line-height:2.2; font-size:14.5px; }
.hf-ar .hf-dbF-flow em{ margin-right:0; margin-left:2px; }
@media (prefers-reduced-motion: reduce){ .hfb .hf-dbF-stop.on.pulse .hf-dbF-n, .hfb .hf-dbF-hot .tr i{ animation:none; } }
.hfb .hf-dbF-g5{ background:var(--graphite); }
.hfb .hf-dbF-rd{ gap:0; }
.hfb .hf-dbF-rd .bt button{ height:22px; }
/* a written question of a past paper: the answer comes one point at a time */
.hfb .hf-dbF-ask{ border:2px solid var(--hf-line); border-radius:8px; padding:7px 9px; background:var(--hf-grey); }
.hfb .hf-dbF-ask .s{ margin:0 0 4px; font:700 12.5px/1.25 var(--body); color:var(--hf-k); }
.hfb .hf-dbF-ask .q{ margin:0; font:600 14px/1.32 var(--body); color:var(--ink); }
.hfb .hf-dbF-pts{ display:grid; gap:4px; }
.hfb .hf-dbF-pts p{ margin:0; display:grid; grid-template-columns:20px 1fr; gap:6px; font-size:14px; line-height:1.31; color:var(--ink); }
.hfb .hf-dbF-pts p > i{ width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); font-style:normal; text-align:center; }
.hfb .hf-dbF-pts b, .hfb .hf-dbF-tf > button b{ font-weight:700; }
.hfb .hf-dbF-tf > button.q{ color:var(--hf-hand); font-weight:800; text-align:center; }
.hf-ar .hf-dbF-pts p, .hf-ar .hf-dbF-tf > button{ font-family:"IBM Plex Sans Arabic", var(--body); font-size:13.5px; line-height:1.48; }
.hf-ar .hf-dbF-tf > button{ font-size:13px; }
.hf-ar .hf-dbF-tf > button.q{ text-align:center; }
.hfb .hf-dbF-menu{ display:grid; grid-template-columns:1fr repeat(5, 37px); gap:2px 3px; align-items:center; }
.hfb .hf-dbF-menu b.h{ font:800 13px/1.05 var(--body); text-align:center; color:var(--graphite); }
.hfb .hf-dbF-menu button{ text-align:start; font:600 13px/1.15 var(--body); min-height:20px; padding:1px 8px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-dbF-menu button[aria-pressed="true"]{ border-color:var(--ok); color:var(--ink); background:color-mix(in srgb, var(--ok) 11%, var(--paper)); }
.hfb .hf-dbF-menu i{ justify-self:center; width:14px; height:14px; border-radius:50%; border:1.5px dotted var(--faint); }
.hfb .hf-dbF-menu i.n{ border:2px solid var(--hf-line); } .hfb .hf-dbF-menu i.y{ border:2px solid var(--ok); background:var(--ok); }
.hfb .hf-dbF-menu b.s{ font:800 13px/1.2 var(--body); text-align:center; color:var(--hf-red); border-top:2px solid var(--hf-line); padding-top:4px; } .hfb .hf-dbF-menu b.s.ok{ color:var(--ok); }
.hfb .hf-dbF-code{ font:500 13px/1.5 var(--mono); color:var(--ink); background:var(--hf-grey); border-left:4px solid var(--hf-k); border-radius:0 6px 6px 0; padding:7px 8px; text-align:left; }
.hfb .hf-dbF-code div{ white-space:pre; min-height:19px; }
.hfb .hf-dbF-code button{ font:700 13px/1.25 var(--mono); padding:0 5px; margin:1px 0; border-radius:5px; border:1.5px dashed var(--hf-hand); background:var(--paper); color:var(--hf-hand); cursor:pointer; }
.hfb .hf-dbF-code button.ok{ border:1.5px solid var(--ok); color:var(--ok); } .hfb .hf-dbF-code button.no{ border:1.5px solid var(--hf-red); color:var(--hf-red); }
.hfb .hf-dbF-data{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-dbF-data > *{ padding:2px 6px; font:500 13px/1.4 var(--body); color:var(--ink); border-top:1px solid var(--hf-grey2); min-width:0; } .hfb .hf-dbF-data > b{ font-weight:800; background:var(--hf-grey); border-top:0; }
.hfb .hf-dbF-ents{ display:grid; gap:6px; } .hfb .hf-dbF-ents > div{ display:grid; grid-template-columns:92px 1fr; gap:8px; align-items:center; } .hfb .hf-dbF-ents p{ margin:0; display:flex; flex-wrap:wrap; gap:4px; }
.hfb .hf-dbF-ents b{ font:800 13px/1.1 var(--body); text-align:center; padding:6px 3px; border:1.8px solid var(--hf-line); color:var(--ink); background:color-mix(in srgb, var(--hf-k) 14%, var(--paper)); } .hfb .hf-dbF-ents b.w{ outline:1.8px solid var(--hf-line); outline-offset:2px; }
.hfb .hf-dbF-ents p span{ font:600 13px/1.2 var(--body); padding:3px 9px; border:1.5px solid var(--hf-line); border-radius:99px; color:var(--ink); } .hfb .hf-dbF-ents u, .hfb .hf-dbF-sch u{ text-decoration:none; } .hfb .hf-dbF-ents .k u, .hfb .hf-dbF-sch .k u{ text-decoration:underline; text-underline-offset:3px; } .hfb .hf-dbF-ents .pk u{ text-decoration:underline dashed; text-underline-offset:3px; } .hfb .hf-dbF-ents p span.m{ border:4px double var(--hf-line); padding:1px 8px; }
.hfb .hf-dbF-rel{ display:block; width:100%; height:auto; } .hfb .hf-dbF-rel path, .hfb .hf-dbF-rel rect{ fill:var(--paper); stroke:var(--ink); stroke-width:1.5; } .hfb .hf-dbF-rel text{ font:700 13px var(--body); fill:var(--ink); text-anchor:middle; } .hfb .hf-dbF-rel text.n{ fill:var(--hf-red); font-weight:800; font-size:14px; }
.hfb .hf-dbF-sch{ display:grid; gap:3px; } .hfb .hf-dbF-sch b{ font:800 13px/1.15 var(--body); color:var(--hf-k); } .hfb .hf-dbF-sch p{ margin:1px 0 0; display:flex; flex-wrap:wrap; } .hfb .hf-dbF-sch p span{ font:600 13px/1.2 var(--body); padding:2px 6px; border:1.4px solid var(--hf-line); margin:0 -1.4px -1.4px 0; color:var(--ink); } .hfb .hf-dbF-sch .f{ background:color-mix(in srgb, var(--hf-k) 14%, var(--paper)); } .hfb .hf-dbF-sch small{ display:block; font:600 13px/1.3 var(--body); color:var(--graphite); margin-top:2px; }
.hfb .hf-dbF-mc{ border-bottom:1px dotted var(--faint); padding-bottom:6px; } .hfb .hf-dbF-mc p{ margin:0 0 4px; font:600 14px/1.3 var(--body); color:var(--ink); } .hfb .hf-dbF-mc > div{ display:flex; flex-wrap:wrap; gap:4px; }
.hfb .hf-dbF-mc button{ font:600 13px/1.15 var(--body); min-height:28px; padding:3px 9px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); text-align:left; cursor:pointer; } .hfb .hf-dbF-mc button[aria-pressed="true"]{ border-color:var(--hf-line); box-shadow:0 0 0 1px var(--hf-line); } .hfb .hf-dbF-mc button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-dbF-mc button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-dbF-mc small{ display:block; margin-top:4px; font:600 13px/1.3 var(--body); color:var(--hf-hand); }
.hfb .hf-dbF-cnt{ display:grid; grid-template-columns:1fr repeat(4, 52px); gap:4px; align-items:center; } .hfb .hf-dbF-cnt b{ font:800 13px/1.1 var(--body); text-align:center; color:var(--graphite); overflow-wrap:anywhere; } .hfb .hf-dbF-cnt span{ font:600 13.5px/1.2 var(--body); color:var(--ink); } .hfb .hf-dbF-cnt b.t{ font-size:17px; color:var(--hf-k); }
.hfb .hf-dbF-cnt button{ min-height:34px; font:800 15px/1 var(--body); border:1.5px solid var(--hf-line); border-radius:7px; background:var(--paper); color:var(--ink); cursor:pointer; } .hfb .hf-dbF-cnt button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-dbF-cnt button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hf-ar .hf-dbF-menu button, .hf-ar .hf-dbF-menu b, .hf-ar .hf-dbF-cnt b, .hf-ar .hf-dbF-cnt span, .hf-ar .hf-dbF-mc small{ font-family:"IBM Plex Sans Arabic", var(--body); }
`;
    document.head.appendChild(s);
  }

  /* ── the course: eleven lectures in four groups ── */
  const LEC = [
    { n: 1, g: 1, en: 'Databases and their users', ar: 'الـ databases ومستخدمينها', se: 'Databases, users', sa: 'البداية', pp: ['all 5 finals · 7 of 8 midterms', 'الخمس فاينلات و 7 ميدتيرمات'],
      d: ['List the design phases and the DBMS advantages in order, and tell isolation from atomicity and system from security protection.', 'تكتب مراحل التصميم ومميزات الـ DBMS بالترتيب، وتفرّق الـ isolation من الـ atomicity.'] },
    { n: 2, g: 1, en: 'Concepts and architecture', ar: 'المفاهيم والمعمارية', se: 'Architecture', sa: 'المعمارية', pp: ['4 finals · all 8 midterms', 'أربع فاينلات والتمن ميدتيرمات'],
      d: ['Draw the centralized, two-tier and three-tier architectures, and give the three categories of data models.', 'ترسم الـ centralized والـ two-tier والـ three-tier، وتقول أنواع الـ data models التلاتة.'] },
    { n: 3, g: 2, en: 'The relational model', ar: 'الـ relational model', se: 'Relations, keys', sa: 'الجداول والـ keys', pp: ['Final 2024/25, choice and true/false', 'فاينل 24/25 اختياري وصح وغلط'],
      d: ['Name every key, state the integrity constraints, and say which one an insert or a delete breaks.', 'تعرّف كل أنواع الـ keys والـ constraints، وتقول الإضافة أو المسح كسروا أنهي واحد.'] },
    { n: 4, g: 2, en: 'ER diagrams and mapping', ar: 'الـ ERD وتحويله لجداول', se: 'ERD to tables', sa: 'الـ ERD والجداول', pp: ['all 13 papers', 'الـ 13 ورقة كلهم'],
      d: ['Turn a story into an ER diagram, and the diagram into tables with keys and arrows. The biggest question of every paper.', 'تحوّل القصة لـ ERD، والـ ERD لجداول بالـ keys والأسهم. أكبر سؤال في أي ورقة.'] },
    { n: 5, g: 3, en: 'SQL: tables and constraints', ar: 'الـ SQL: الجداول والـ constraints', se: 'CREATE, ALTER', sa: 'الـ CREATE والـ ALTER', pp: ['all 13 papers', 'الـ 13 ورقة كلهم'],
      d: ['Write CREATE TABLE with its keys without looking, and add a column with ALTER TABLE.', 'تكتب CREATE TABLE بالـ keys من غير ما تبص، وتزود عمود بـ ALTER TABLE.'] },
    { n: 6, g: 3, en: 'SQL: queries and changes', ar: 'الـ SQL: الـ queries والتعديل', se: 'SELECT, INSERT', sa: 'الـ SELECT والـ INSERT', pp: ['all 13 papers', 'الـ 13 ورقة كلهم'],
      d: ['Write SELECT with conditions and joins, INSERT a given row, and keep one example of UPDATE and DELETE.', 'تكتب SELECT بشروط وربط، وتضيف صف معين، وتجهّز مثال للـ UPDATE والـ DELETE.'] },
    { n: 7, g: 3, en: 'More SQL (course book)', ar: 'زيادة SQL من الكتاب', se: 'Joins, groups', sa: 'زيادة من الكتاب', pp: ['no paper so far', 'ولا ورقة لحد دلوقتي'],
      d: ['Say what GROUP BY, HAVING and a view do. Study it last.', 'تقول الـ GROUP BY والـ HAVING والـ view بيعملوا إيه. ذاكرها في الآخر.'] },
    { n: 8, g: 3, en: 'Java and JDBC', ar: 'الـ Java والـ JDBC', se: 'Java, JDBC', sa: 'الـ Java', pp: ['all 5 finals', 'الخمس فاينلات'],
      d: ['Write the steps and the code that connect Java to SQL Server, for any database name, username and password.', 'تكتب الخطوات والكود اللي بيوصلوا Java بالـ SQL Server، بأي اسم ويوزر وباسورد.'] },
    { n: 9, g: 4, en: 'Database security', ar: 'أمان الـ database', se: 'Security', sa: 'الأمان', pp: ['all 5 finals', 'الخمس فاينلات'],
      d: ['Define the three objectives and the three concepts, and write GRANT and REVOKE for three users.', 'تعرّف الأهداف التلاتة والمفاهيم التلاتة، وتكتب GRANT و REVOKE لتلات مستخدمين.'] },
    { n: 10, g: 4, en: 'Normal forms', ar: 'الـ normal forms', se: 'Normal forms', sa: 'الـ normal forms', pp: ['all 5 finals', 'الخمس فاينلات'],
      d: ['Name the four problems of redundancy with their solution, and take one table from 1NF to 3NF.', 'تكتب مشاكل الـ redundancy الأربعة وحلها، وتنقل جدول من \u200e1NF لـ \u200e3NF.'] },
    { n: 11, g: 4, en: 'Distributed databases', ar: 'الـ distributed databases', se: 'Distributed', sa: 'الموزّعة', pp: ['all 5 finals', 'الخمس فاينلات'],
      d: ['Say why we replicate and how copies are updated, cut a relation three ways, and list the pros and cons of a DDBMS.', 'تقول بننسخ ليه وبنحدّث إزاي، وتقسم الجدول بتلات طرق، وتكتب مميزات وعيوب الـ DDBMS.'] }
  ];
  // the five finals: sections and marks as printed
  const C = ['var(--dbF-1)', 'var(--dbF-3)', 'var(--dbF-4)', 'var(--dbF-2)'];
  const q1 = (en, ar, a, b, c) => [['Q1', a + b + c, C[0], [en, ar], ['ER ' + a + ' + schema ' + b + ' + SQL ' + c, 'الـ ERD بـ ' + a + '، والـ schema بـ ' + b + '، والـ SQL بـ ' + c]]];
  const PAPERS = [
    { n: ['24/25', '24/25'], meta: ['Final 2024/2025 · 2 hours · 60 marks', 'فاينل 2024/2025 · ساعتين · 60 درجة'],
      s: q1('Bank database', 'قاعدة بيانات بنك', 12, 7, 6).concat([
        ['Q2', 15, C[1], ['Security concepts; replication updates; redundancy; Java', 'مفاهيم الأمان، والـ replication، والـ redundancy، والـ Java'], ['answer 3 of 4, 5 marks each', 'جاوب 3 من 4، كل واحد بـ 5']],
        ['Q3', 20, C[2], ['Choose, then true or false', 'اختياري، وبعده صح وغلط'], ['10 + 10, 1 mark each', 'عشرة وعشرة، كل واحد بدرجة']]]) },
    { n: ['23/24', '23/24'], meta: ['Final 2023/2024 · 2 hours · 60 marks', 'فاينل 2023/2024 · ساعتين · 60 درجة'],
      s: q1('Market database', 'قاعدة بيانات سوبر ماركت', 15, 9, 6).concat([
        ['Q2', 30, C[1], ['Isolation and atomicity; data models; GRANT and REVOKE; redundancy; replication; Java', 'الـ isolation، والـ data models، والصلاحيات، والـ redundancy، والـ replication، والـ Java'], ['answer 5 of 6, 6 marks each', 'جاوب 5 من 6، كل واحد بـ 6']]]) },
    { n: ['22/23 b', '22/23 ب'], meta: ['Final 2022/2023, second term · 2 hours · 60 marks', 'فاينل 2022/2023 الترم التاني · ساعتين · 60 درجة'],
      s: q1('College database', 'قاعدة بيانات كلية', 15, 8, 12).concat([
        ['Q2', 25, C[1], ['Design phases; two-tier; Java; security concepts; normal forms; fragmentation', 'مراحل التصميم، والـ two-tier، والـ Java، والأمان، والـ normal forms، والـ fragmentation'], ['answer 5 of 6, 5 marks each', 'جاوب 5 من 6، كل واحد بـ 5']]]) },
    { n: ['22/23 a', '22/23 أ'], meta: ['Final 2022/2023, first term · older code CS206 · 50 marks', 'فاينل 2022/2023 الترم الأول · الكود القديم · 50 درجة'],
      s: q1('Company database', 'قاعدة بيانات شركة', 15, 9, 6).concat([
        ['Q2', 20, C[1], ['Objectives; Java; redundancy; phases; replication; three-tier; GRANT; DDBMS', 'الأهداف، والـ Java، والـ redundancy، والمراحل، والـ replication، والـ three-tier، والصلاحيات، والـ DDBMS'], ['answer 5 of 8, 4 marks each', 'جاوب 5 من 8، كل واحد بـ 4']]]) },
    { n: ['21/22', '21/22'], meta: ['Final 2021/2022 · older code CS206 · 2 hours · 50 marks', 'فاينل 2021/2022 · الكود القديم · ساعتين · 50 درجة'],
      s: q1('Bank database', 'قاعدة بيانات بنك', 15, 9, 6).concat([
        ['Q2', 20, C[1], ['Security concepts; redundancy; replication; three-tier; normal forms; DDBMS; Java', 'الأمان، والـ redundancy، والـ replication، والـ three-tier، والـ normal forms، والـ DDBMS، والـ Java'], ['answer 5 of 7, 4 marks each', 'جاوب 5 من 7، كل واحد بـ 4']]]) }
  ];
  // the hot list, counted from exams.json by script: in how many of the 5 finals and of the 8 midterm models the topic came
  const HOT = [
    ['ER diagram, then schema', 'الـ ERD وبعده الـ schema', 5, 8],
    ['CREATE TABLE', 'أمر CREATE TABLE', 5, 8],
    ['SELECT', 'أمر SELECT', 5, 8],
    ['Java connection', 'توصيل Java', 5, 0],
    ['INSERT a given row', 'إضافة صف بـ INSERT', 4, 4],
    ['Redundancy, solution', 'الـ redundancy وحلها', 4, 0],
    ['Replication updates', 'تحديث الـ replication', 4, 0],
    ['Design phases', 'مراحل التصميم', 3, 2],
    ['Security concepts', 'مفاهيم الأمان', 3, 0],
    ['Normal forms', 'الـ normal forms', 3, 0],
    ['Three-tier', 'الـ three-tier', 2, 2],
    ['GRANT and REVOKE', 'الـ GRANT والـ REVOKE', 2, 0],
    ['DDBMS pros and cons', 'مميزات وعيوب الـ DDBMS', 2, 0],
    ['Security objectives', 'أهداف الأمان', 2, 0],
    ['Fragmentation', 'الـ fragmentation', 2, 0],
    ['ALTER TABLE', 'أمر ALTER TABLE', 2, 0],
    ['DBMS advantages', 'مميزات الـ DBMS', 1, 3],
    ['Two-tier', 'الـ two-tier', 1, 2],
    ['System, security protection', 'نوعين الحماية', 1, 2]
  ];
  // Question Two of the five finals: 1 = written. Order of the papers as in PAPERS; the first eight are the ones to prepare
  const MENU = [
    ['Java connection', 'توصيل Java', [1, 1, 1, 1, 1]],
    ['Redundancy', 'الـ redundancy', [1, 1, 0, 1, 1]],
    ['Replication', 'الـ replication', [1, 1, 0, 1, 1]],
    ['Security concepts', 'مفاهيم الأمان', [1, 0, 1, 0, 1]],
    ['Design phases', 'مراحل التصميم', [0, 0, 1, 1, 0]],
    ['Three-tier', 'الـ three-tier', [0, 0, 0, 1, 1]],
    ['GRANT, REVOKE', 'الـ GRANT والـ REVOKE', [0, 1, 0, 1, 0]],
    ['Normal forms', 'الـ normal forms', [0, 0, 1, 0, 1]],
    ['DDBMS pros, cons', 'مميزات الـ DDBMS وعيوبه', [0, 0, 0, 1, 1]],
    ['Objectives', 'أهداف الأمان', [0, 0, 0, 1, 0]],
    ['Two-tier', 'الـ two-tier', [0, 0, 1, 0, 0]],
    ['Fragmentation', 'الـ fragmentation', [0, 0, 1, 0, 0]],
    ['Data models', 'الـ data models', [0, 1, 0, 0, 0]],
    ['Isolation, atomicity', 'الـ isolation والـ atomicity', [0, 1, 0, 0, 0]]
  ];
  const NEED = [3, 5, 5, 5, 5];
  // every SQL statement of this book: q = its lines, out = [columns, rows] as sqlite gave them on the sample tables named in db
  const SQ = {
    john: {"db": "COMPANY", "q": ["SELECT Bdate, Address", "FROM EMPLOYEE", "WHERE Fname = 'John'", "  AND Lname = 'Smith';"], "out": [["Bdate", "Address"], [["1965-01-09", "731 Fondren, Houston, TX"]]]},
    nojoin: {"db": "COMPANY", "q": ["SELECT COUNT(*)", "FROM EMPLOYEE, DEPARTMENT;"], "out": [["COUNT(*)"], [[24]]]},
    distinct: {"db": "COMPANY", "q": ["SELECT DISTINCT Salary", "FROM EMPLOYEE", "WHERE Dno = 4;"], "out": [["Salary"], [[25000], [43000]]]},
    group: {"db": "COMPANY", "q": ["SELECT Dno, COUNT(*), AVG(Salary)", "FROM EMPLOYEE", "GROUP BY Dno", "HAVING COUNT(*) > 2;"], "out": [["Dno", "COUNT(*)", "AVG(Salary)"], [[4, 3, 31000.0], [5, 4, 33250.0]]]},
    teach: {"db": "COLLEGE", "q": ["SELECT Fname, Lname, Phone", "FROM INSTRUCTOR, TEACHES, COURSE", "WHERE INSTRUCTOR.ID", "        = TEACHES.Inst_ID", "  AND TEACHES.Course_ID", "        = COURSE.ID", "  AND COURSE.Name = 'database';"], "out": [["Fname", "Lname", "Phone"], [["Sara", "Adel", "0101"], ["Huda", "Nabil", "0123"]]]},
    upd: {"db": "COMPANY", "q": ["UPDATE PROJECT", "SET Plocation = 'Bellaire',", "    Dnum = 5", "WHERE Pnumber = 10;"], "show": "SELECT * FROM PROJECT WHERE Pnumber = 10", "out": [["Pname", "Pnumber", "Plocation", "Dnum"], [["Computerization", 10, "Bellaire", 5]]]},
    del: {"db": "COMPANY", "q": ["DELETE FROM WORKS_ON", "WHERE Pno = 30;"], "show": "SELECT COUNT(*) FROM WORKS_ON", "out": [["COUNT(*)"], [[13]]]},
    mock: {"db": "GARAGE", "q": ["SELECT Fname, Lname", "FROM MECHANIC, WORKSHOP", "WHERE MECHANIC.W_Code", "        = WORKSHOP.Code", "  AND City = 'Maadi';"], "out": [["Fname", "Lname"], [["Ali", "Hany"], ["Nour", "Zaki"]]]}
  };
  const Num = ({ n }) => { const l = LEC[n - 1]; return html`<span className=${'hf-dbF-n hf-dbF-g' + l.g}>${n}</span>`; };

  const POS = [[12, 0], [37, 0], [62, 0], [88, 0], [88, 1], [62, 1], [37, 1], [12, 1], [12, 2], [37, 2], [62, 2], [88, 2]];
  const ROWY = [16, 92, 168];
  const LV = [['shaky', 'مهزوز'], ['OK', 'نص نص'], ['solid', 'تمام']];
  function Ready() {
    const ar = useAr();
    const [r, setR] = H.K.useSlot('ready', {});
    return html`<div className="hf-dbF-rd hf-in" role="group" aria-label=${ar ? 'إنت جاهز قد إيه' : 'How ready am I'}>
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
  function CourseMap() {
    const ar = useAr();
    const [pick, setPick] = H.K.useSlot('map', null);
    const [cur, setCur] = useState(pick == null ? 0 : pick);
    const auto = pick == null && !calm();
    useEffect(() => { if (!auto) return; const id = setInterval(() => setCur(c => (c + 1) % LEC.length), 2600); return () => clearInterval(id); }, [auto]);
    const X = x => ar ? 100 - x : x;
    const pts = [[12, 0], [88, 0], [88, 1], [12, 1], [12, 2], [62, 2]].map(([x, r]) => X(x) + ',' + ROWY[r]).join(' ');
    const l = LEC[cur];
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '8px' }}>
      <div className="hf-dbF-map">
        <svg viewBox="0 0 100 226" preserveAspectRatio="none" aria-hidden="true"><polyline points=${pts} fill="none" stroke="var(--hf-line)" strokeWidth="3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" /></svg>
        ${LEC.map((s, i) => html`<button key=${s.n} className=${'hf-dbF-stop' + (i === cur ? ' on' + (auto ? ' pulse' : '') : '')} style=${{ left: X(POS[i][0]) + '%', top: (ROWY[POS[i][1]] - 15) + 'px' }} aria-pressed=${String(i === cur)} onClick=${() => { setCur(i); setPick(i); }}><${Num} n=${s.n} /><span>${ar ? s.sa : s.se}</span></button>`)}
      </div>
      <div className="hf-dbF-card" key=${cur}>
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
      <div className="hf-dbF-tabs" role="group" aria-label=${ar ? 'الامتحانات' : 'Papers'}>${PAPERS.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x.n[ar ? 1 : 0]}</button>`)}</div>
      <p className="hf-dbF-src">${P.meta[ar ? 1 : 0]}</p>
      <div className="hf-dbF-bar" dir="ltr" key=${'b' + k}>${P.s.map(x => html`<span key=${x[0]} className="hf-in" style=${{ width: (x[1] / tot * 100) + '%', background: x[2] }}>${x[0]} · ${x[1]}</span>`)}</div>
      <div className="hf-dbF-qs" key=${'q' + k}>${P.s.map(x => html`<div key=${x[0]} className="hf-in"><b className="q" style=${{ color: x[2] }}>${x[0]}</b><p>${T(x[3][ar ? 1 : 0])}<small>${T(x[4][ar ? 1 : 0])}</small></p></div>`)}</div>
    </div>`;
  }
  function Hot() {
    const ar = useAr();
    const bar = (v, c, i) => v ? html`<i className=${c} style=${{ width: (v / 13 * 70) + 'px', animationDelay: calm() ? '0s' : i * 0.05 + 's' }}></i>` : null;
    return html`<div className="hf-dbF-hot hf-in">${HOT.map((h, i) => html`<div key=${i}><span className="r">${i + 1}</span><span className="nm">${h[ar ? 1 : 0]}</span>
      <span className="bx" dir="ltr"><span className="tr">${bar(h[2], 'hf-dbF-c24', i)}${bar(h[3], 'hf-dbF-c25', i)}</span><span className="v">${h[2]} + ${h[3]}</span></span></div>`)}</div>`;
  }
  function Builder({ id, items }) {
    const ar = useAr();
    const [pk, setPk] = H.K.useSlot(id, {});
    const [ck, setCk] = H.K.useSlot(id + ':c', false);
    const nGood = items.filter(x => x[2]).length;
    const right = items.filter((x, i) => !!pk[i] === x[2]).length;
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '6px' }}>
      <div className="hf-dbF-bl">${items.map((x, i) => { const on = !!pk[i]; const st = ck ? (on ? (x[2] ? 'ok' : 'no') : (x[2] ? 'miss' : '')) : '';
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
      <p className="hf-dbF-bk">${parts.map((p, i) => typeof p === 'string' ? html`<${React.Fragment} key=${i}>${T(p)}</${React.Fragment}>`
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
      <div className="hf-dbF-tfq">${items.map((x, i) => html`<div key=${i} className=${ck && v[i] != null ? (v[i] === x[2] ? 'ok' : 'no') : ''}>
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
    return html`<div className="hf-dbF-or hf-in">
      <div className="slots">${steps.map((s, i) => { const x = seq[i]; return html`<span key=${i} className=${(x != null ? 'f' : '') + (ck && x != null ? (x === i ? ' ok' : ' no') : '')}>${x != null ? T(steps[x][ar ? 1 : 0]) : ''}</span>`; })}</div>
      <div className="hf-dbF-chips">${left.map(i => html`<button key=${i} onClick=${() => { setCk(false); setSeq(seq.concat(i)); }}>${T(steps[i][ar ? 1 : 0])}</button>`)}</div>
      <div className="hf-row">
        <button className="hf-btn solid" disabled=${seq.length < steps.length} onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button>
        <button className="hf-btn" onClick=${() => { setSeq(steps.map((_, i) => i)); setCk(true); }}>${ar ? 'اعرض الترتيب' : 'Show the order'}</button>
        <button className="hf-btn" disabled=${!seq.length} onClick=${() => { setSeq([]); setCk(false); }}>${ar ? 'امسح' : 'Clear'}</button>
        ${ck && html`<span className="hf-score">${ar ? html`<bdi>${right} / ${steps.length}</bdi>` : right + ' / ' + steps.length}</span>`}
      </div></div>`;
  }
  const Kn = ({ items }) => html`<div className="hf-dbF-kn hf-in">${items.map((x, i) => html`<p key=${i} className=${x[0] === '~' ? 'ly' : ''}>${T(x[0] === '~' ? x.slice(1) : x)}</p>`)}</div>`;
  const Two = ({ a, b }) => html`<div className="hf-dbF-two hf-in"><div><h5>${T(a[0])}</h5><p>${T(a[1])}</p></div><div><h5>${T(b[0])}</h5><p>${T(b[1])}</p></div></div>`;
  const Flw = ({ name, steps }) => html`<div className="hf-dbF-flow hf-in" dir="ltr">${name ? html`<em>${name}</em>` : null}${steps.map((s, i) => html`<${React.Fragment} key=${i}>${i ? html`<i>→</i>` : null}<b>${s}</b></${React.Fragment}>`)}</div>`;
  const Stat = ({ items }) => html`<div className="hf-dbF-stat hf-in">${items.map((x, i) => html`<div key=${i}><b dir="ltr">${x[0]}</b><span>${T(x[1])}</span></div>`)}</div>`;
  const Meth = ({ title, items }) => html`<div className="hf-dbF-meth hf-in"><h5>${title}</h5><ol>${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol></div>`;
  // A written question from a past paper: say your answer first, then uncover the model answer one point at a time
  function Ans({ id, src, q, pts }) {
    const ar = useAr();
    const [n, setN] = H.K.useSlot(id, 0);
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-dbF-ask" dir="ltr"><p className="s">${src}</p><p className="q">${T(q)}</p></div>
      ${n === 0 ? html`<p className="hf-hand">${tt(ar, 'Write your own points first. Then uncover ours.', 'اكتب نقطك إنت الأول، وبعدين اكشف بتاعتنا.')}</p>` : null}
      <div className="hf-dbF-pts">${pts.slice(0, n).map((x, i) => html`<p key=${i} className="hf-in"><i>${i + 1}</i>${T(x[ar ? 1 : 0])}</p>`)}</div>
      <div className="hf-row">
        <button className="hf-btn solid" disabled=${n >= pts.length} onClick=${() => setN(n + 1)}>${ar ? 'النقطة الجاية' : 'Next point'}</button>
        <button className="hf-btn" onClick=${() => setN(n >= pts.length ? 0 : pts.length)}>${n >= pts.length ? (ar ? 'خبّي' : 'Hide') : (ar ? 'اعرض الكل' : 'Show all')}</button>
        <span className="hf-score"><bdi dir="ltr">${n} / ${pts.length}</bdi></span>
      </div></div>`;
  }
  // A comparison table: every cell is covered until you tap it
  function Cmp({ id, heads, rows }) {
    const ar = useAr();
    const [o, setO] = H.K.useSlot(id, {});
    const all = rows.every((_, i) => o[i + 'a'] && o[i + 'b']);
    const cell = (i, k, txt) => html`<button key=${i + k} className=${o[i + k] ? '' : 'q'} aria-label=${o[i + k] ? null : (ar ? 'اكشف الخانة' : 'Uncover the cell')} onClick=${() => setO(Object.assign({}, o, { [i + k]: !o[i + k] }))}>${o[i + k] ? T(txt) : '?'}</button>`;
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-dbF-tf">${heads.map((h, i) => html`<span key=${'h' + i}>${T(h)}</span>`)}${rows.map((r, i) => [html`<b key=${i + 'l'}>${T(r[0])}</b>`, cell(i, 'a', r[1]), cell(i, 'b', r[2])])}</div>
      <div className="hf-row"><button className="hf-btn solid" onClick=${() => { const n = {}; if (!all) rows.forEach((_, i) => { n[i + 'a'] = true; n[i + 'b'] = true; }); setO(n); }}>${all ? (ar ? 'خبّي الكل' : 'Cover all') : (ar ? 'اكشف الكل' : 'Uncover all')}</button></div></div>`;
  }

  function Menu() {
    const ar = useAr(), [on, setOn] = H.K.useSlot('menu', { 0: 1, 1: 1, 2: 1 });
    const got = [0, 1, 2, 3, 4].map(j => MENU.reduce((a, m, i) => a + (on[i] && m[2][j] ? 1 : 0), 0));
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '6px' }}>
      <div className="hf-dbF-menu"><span></span>${PAPERS.map((x, j) => html`<b key=${j} className="h">${x.n[ar ? 1 : 0]}</b>`)}
        ${MENU.map((m, i) => [html`<button key=${'m' + i} aria-pressed=${String(!!on[i])} onClick=${() => setOn(Object.assign({}, on, { [i]: on[i] ? 0 : 1 }))}>${m[ar ? 1 : 0]}</button>`, m[2].map((v, j) => html`<i key=${i + '-' + j} className=${v ? (on[i] ? 'y' : 'n') : ''}></i>`)])}
        <b className="s">${ar ? 'معاك من المطلوب' : 'You have / need'}</b>${got.map((g, j) => html`<b key=${'g' + j} dir="ltr" className=${'s ' + (g >= NEED[j] ? 'ok' : '')}>${g}/${NEED[j]}</b>`)}</div>
      <div className="hf-row"><button className="hf-btn solid" onClick=${() => { const o = {}; for (let i = 0; i < 8; i++) o[i] = 1; setOn(o); }}>${ar ? 'أول تمن مواضيع' : 'Take the first eight'}</button><button className="hf-btn" onClick=${() => setOn({})}>${ar ? 'امسح' : 'Clear'}</button></div></div>`;
  }
  // code with gaps: «right|wrong|wrong». Tap a gap to change it
  function CodeB({ id, lines }) {
    const ar = useAr(), [v, setV] = H.K.useSlot(id, {}), [ck, setCk] = H.K.useSlot(id + ':c', false);
    let k = 0; const P = lines.map(l => l.split(/(«[^»]*»)/).filter(Boolean).map(x => { if (x[0] !== '«') return x; const o = x.slice(1, -1).split('|'); return { k: k++, a: o[0], o: o.slice().sort() }; }));
    const G = [].concat(...P).filter(x => typeof x !== 'string'), right = G.filter(g => v[g.k] === g.a).length;
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-dbF-code" dir="ltr">${P.map((l, i) => html`<div key=${i}>${l.map((x, j) => typeof x === 'string' ? html`<span key=${j}>${x}</span>` : html`<button key=${j} aria-label=${'Gap ' + (x.k + 1)} className=${ck && v[x.k] != null ? (v[x.k] === x.a ? 'ok' : 'no') : ''} onClick=${() => { setCk(false); setV(Object.assign({}, v, { [x.k]: x.o[v[x.k] == null ? 0 : (x.o.indexOf(v[x.k]) + 1) % x.o.length] })); }}>${v[x.k] == null ? '____' : v[x.k]}</button>`)}</div>`)}</div>
      <div className="hf-row"><button className="hf-btn solid" disabled=${!Object.keys(v).length} onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button>
        <button className="hf-btn" onClick=${() => { const o = {}; G.forEach(g => { o[g.k] = g.a; }); setV(o); setCk(true); }}>${ar ? 'اعرض الإجابة' : 'Show the answer'}</button>
        ${ck && html`<span className="hf-score"><bdi dir="ltr">${right} / ${G.length}</bdi></span>`}</div></div>`;
  }
  const Pre = ({ lines }) => html`<div className="hf-dbF-code hf-in" dir="ltr">${lines.map((l, i) => html`<div key=${i}>${l || ' '}</div>`)}</div>`;
  const Data = ({ cols, rows }) => html`<div className="hf-dbF-data hf-in" dir="ltr" style=${{ gridTemplateColumns: 'repeat(' + cols.length + ', auto)' }}>${cols.map((c, i) => html`<b key=${'h' + i}>${c}</b>`)}${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j}>${c == null ? 'NULL' : c}</span>`))}</div>`;
  // a query and its real result: the reader says the result first
  function Run({ id, k, ask }) {
    const ar = useAr(), [on, setOn] = H.K.useSlot('run:' + id, 0), s = SQ[k];
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '5px' }}><${Pre} lines=${s.q} />
      ${on ? html`<${Data} cols=${s.out[0]} rows=${s.out[1]} />` : html`<p className="hf-p small">${T(ask[ar ? 1 : 0])}</p>`}
      <div className="hf-row"><button className="hf-btn solid" onClick=${() => setOn(on ? 0 : 1)}>${on ? (ar ? 'خبّي النتيجة' : 'Hide the result') : (ar ? 'شغّله' : 'Run it')}</button></div></div>`;
  }
  // short scenes: read, pick, and see the reason
  function Game({ id, choices, scenes }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {}), s = scenes[k], p = pick[k], ch = s.o || choices;
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-dbF-tabs" dir="ltr" role="group" aria-label="Scenes">${scenes.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] === x.a ? 'dn' : ''} aria-label=${'Scene ' + (j + 1)} onClick=${() => setK(j)}>${j + 1}</button>`)}</div>
      <div className="hf-dbF-ask" dir="ltr"><p className="q">${T(s.q)}</p></div>
      <div className="hf-dbF-bl">${ch.map((c, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}><span className="bx">${j === p ? '✓' : ''}</span><span>${T(typeof c === 'string' ? c : c[ar ? 1 : 0])}</span></button>`)}</div>
      <p className="hf-p small" style=${{ minHeight: '56px' }}>${p == null ? '' : T(s.w[ar ? 1 : 0])}</p>
      <div className="hf-row"><button className="hf-btn solid" onClick=${() => setK((k + 1) % scenes.length)}>${ar ? 'اللي بعده' : 'Next one'}</button><span className="hf-score"><bdi dir="ltr">${scenes.filter((x, j) => pick[j] === x.a).length} / ${scenes.length}</bdi></span></div></div>`;
  }
  // entities with their attributes: * key, ~ partial key, + multivalued; "w" = weak
  const Ents = ({ items }) => html`<div className="hf-dbF-ents hf-in" dir="ltr">${items.map((e, i) => html`<div key=${i}><b className=${e[2] ? 'w' : ''}>${e[0]}</b><p>${e[1].split(',').map((a, j) => { const m = /[*~+]$/.exec(a), n = m ? a.slice(0, -1) : a; return html`<span key=${j} className=${m ? { '*': 'k', '~': 'pk', '+': 'm' }[m[0]] : ''}><u>${n}</u></span>`; })}</p></div>`)}</div>`;
  // one relationship drawn: [left, number, total, NAME, total, number, right, identifying, attribute]
  const Rel = ({ r }) => { const [a, n1, t1, name, t2, n2, b, id, at] = r, ln = (x1, x2, tot) => tot ? html`<g><path d=${`M${x1} 20H${x2}M${x1} 25H${x2}`} /></g>` : html`<path d=${`M${x1} 22.5H${x2}`} />`;
    return html`<svg className="hf-dbF-rel hf-in" viewBox="0 0 328 46" role="img" aria-label=${a + ' ' + n1 + ' ' + name + ' ' + n2 + ' ' + b}>${ln(92, 119, t1)}${ln(209, 236, t2)}<rect x="1" y="9" width="91" height="27" /><rect x="236" y="9" width="91" height="27" />${id ? html`<rect x="239.5" y="12.5" width="84" height="20" />` : null}<path d="M116 22.5L164 1L212 22.5L164 44Z" />${id ? html`<path d="M125 22.5L164 5L203 22.5L164 40Z" />` : null}
      <text x="46.5" y="27">${a}</text><text x="281.5" y="27">${b}</text><text x="164" y="27">${name}</text><text className="n" x="105" y="16">${n1}</text><text className="n" x="223" y="16">${n2}</text>${at ? html`<text className="n" x="216" y="43" textAnchor="start" style=${{ textAnchor: 'start' }}>${at}</text>` : null}</svg>`; };
  // tables: columns with * are the primary key, columns with > are foreign keys
  const Tabs = ({ items }) => html`<div className="hf-dbF-sch hf-in" dir="ltr">${items.map((x, i) => html`<div key=${i}><b>${x[0]}</b><p>${x[1].split(',').map((c, j) => { const k = c.includes('*'), f = c.includes('>'); return html`<span key=${j} className=${(k ? 'k ' : '') + (f ? 'f' : '')}><u>${c.replace(/[*>]/g, '')}</u></span>`; })}</p>${x[2] ? html`<small>${x[2]}</small>` : null}</div>`)}</div>`;
  // several short choice questions on one page, checked together: [question, options, right, why, whyAr]
  function MCs({ id, items }) {
    const ar = useAr(), [v, setV] = H.K.useSlot(id, {}), [ck, setCk] = H.K.useSlot(id + ':c', false);
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>${items.map((x, i) => html`<div key=${i} className="hf-dbF-mc" dir="ltr"><p>${T(x[0])}</p><div>${x[1].map((o, j) => ck && j !== x[2] && j !== v[i] ? null : html`<button key=${j} aria-pressed=${String(v[i] === j)} className=${ck ? (j === x[2] ? 'ok' : v[i] === j ? 'no' : '') : ''} onClick=${() => { setCk(false); setV(Object.assign({}, v, { [i]: j })); }}>${o}</button>`)}</div>${ck ? html`<small dir=${ar ? 'rtl' : 'ltr'}>${T(x[ar ? 4 : 3])}</small>` : null}</div>`)}
      <div className="hf-row"><button className="hf-btn solid" disabled=${!Object.keys(v).length} onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { const o = {}; items.forEach((x, i) => { o[i] = x[2]; }); setV(o); setCk(true); }}>${ar ? 'اعرض الإجابات' : 'Show the answers'}</button>${ck && html`<span className="hf-score"><bdi dir="ltr">${items.filter((x, i) => v[i] === x[2]).length} / ${items.length}</bdi></span>`}</div></div>`;
  }
  // count the tables: entity types + multivalued attributes + M:N relationships
  function Count({ rows }) {
    const ar = useAr(), [v, setV] = H.K.useSlot('count', {}), [ck, setCk] = H.K.useSlot('count:c', false), ok = rows.every((r, i) => [1, 2, 3].every(j => v[i + '-' + j] === r[j]));
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}><div className="hf-dbF-cnt"><b>${ar ? 'الورقة' : 'Paper'}</b>${[['Entity types', 'الـ entities'], ['Multi-valued', 'الـ multi-valued'], ['M:N', 'علاقات M:N'], ['Tables', 'الجداول']].map((h, j) => html`<b key=${j}>${h[ar ? 1 : 0]}</b>`)}
      ${rows.map((r, i) => [html`<span key=${'n' + i}>${r[0][ar ? 1 : 0]}</span>`, [1, 2, 3].map(j => { const x = v[i + '-' + j]; return html`<button key=${i + '-' + j} aria-label=${r[0][0] + ', column ' + j} className=${ck && x != null ? (x === r[j] ? 'ok' : 'no') : ''} onClick=${() => { setCk(false); setV(Object.assign({}, v, { [i + '-' + j]: x == null ? 0 : (x + 1) % 7 })); }}>${x == null ? '?' : x}</button>`; }), html`<b key=${'t' + i} className="t">${[1, 2, 3].every(j => v[i + '-' + j] != null) ? v[i + '-1'] + v[i + '-2'] + v[i + '-3'] : ''}</b>`])}</div>
      <div className="hf-row"><button className="hf-btn solid" onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { const o = {}; rows.forEach((r, i) => [1, 2, 3].forEach(j => { o[i + '-' + j] = r[j]; })); setV(o); setCk(true); }}>${ar ? 'اعرض الإجابة' : 'Show the answer'}</button>${ck && ok ? html`<span className="hf-score">${ar ? 'كله صح' : 'All right'}</span>` : null}</div></div>`;
  }
  const S = s => '<span class="ltr">' + s + '</span>', D = s => '<bdi dir="ltr">' + s + '</bdi>';
  // the ten true or false statements of the Final 2024/25, as printed
  const TF = [
    ['We can specify primary key in the Entity-Relationship model', true, 'The key attribute is underlined in the diagram.', 'الـ key متحطوط تحته خط في الرسمة.'],
    ['A primary key is an attribute that uniquely describes each record in the database.', true, 'No two tuples share its value, and it is never NULL.', 'مفيش صفين ليهم نفس القيمة، ومش NULL.'],
    ['Derived attributes can be directly represented in the relational data model.', false, 'They are computed, so they get no column.', 'بتتحسب، فمالهاش عمود.'],
    ['Redundancy is desired in a relational schema.', false, 'It wastes space and brings the anomalies.', 'بتضيّع مساحة وبتعمل anomalies.'],
    ['Candidate key is any column that could be used as the primary key.', true, 'It may also be several columns.', 'وممكن يبقى كذا عمود مع بعض.'],
    ['In a database, primary key fields may be duplicated across records.', false, 'The key constraint forbids it.', 'الـ key constraint بيمنع التكرار.'],
    ['Replication is the copy of fragment may be maintained at several sites.', true, 'Copies = replication.', 'نسخ يبقى replication.'],
    ['Many-to-many (N:M) relationship: A relationship in which an instance can occur multiple times in each entity.', true, 'Both sides may repeat.', 'الناحيتين ممكن يتكرروا.'],
    ['SQL supports access control to give users privileges using the REVOKE command.', false, 'GRANT gives. REVOKE takes away.', 'الـ GRANT بيدي، والـ REVOKE بيسحب.'],
    ['Fragmentation is the relation which is divided into a number of sub-relations, which are then distributed.', true, 'Pieces = fragmentation.', 'تقسيم يبقى fragmentation.']
  ].map(x => [x[0], S(x[0]), x[1], x[2], x[3]]);
  const ALL = LEC.map(l => l.n);

  H.chapters.db.final = {
    title: 'This Exam Is Not Normalized', kicker: 'Final revision', run: 'final revision',
    ar: { title: 'امتحان مليان redundancy', kicker: 'المراجعة النهائية', run: 'المراجعة النهائية' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Box, Bullets, Talk, Fireside, Chat, Fig, Sort, Match, MCQ, Go, Grow, Gap } = K;
      const A = kit.lang === 'ar';
      const t = (en, ar) => A ? ar : en;
      const X = (en, ar) => T(A ? ar : en);
      const L = xs => xs.map(x => x[A ? 1 : 0]);
      // the doctors' questions (quiz items with src) from any lecture, with the site's Arabic whys; matched on question and options
      const AQ = n => (window.AR && window.AR.db && window.AR.db.lectures && window.AR.db.lectures[n] && window.AR.db.lectures[n].quiz) || [];
      const txt = x => (String(x.q) + ' || ' + x.o.map(o => o[0]).join(' | ')).replace(/<[^>]+>/g, '');
      const find = (re, prof) => { for (const l of kit.course.lectures) { const i = l.quiz.findIndex(x => !!x.src === prof && re.test(txt(x))); if (i >= 0) return { q: l.quiz[i], why: AQ(l.n)[i] }; } return {}; };
      const mq = (id, re) => { const r = find(re, true); return html`<${MCQ} id=${id} q=${r.q} why=${r.why} />`; };
      const page = (el, sec) => ({ el, sec });
      const p = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const h2 = (en, ar) => html`<${H2}>${t(en, ar)}</${H2}>`;
      const hand = (en, ar) => html`<${Hand}>${t(en, ar)}</${Hand}>`;
      const Tag = ({ children }) => html`<span className="hf-dbF-tag hf-in">${children}</span>`;
      const tag = (en, ar) => html`<${Tag}>${t(en, ar)}</${Tag}>`;
      const LT = ({ n }) => html`<${Tag}>${t('Lecture ' + n, 'محاضرة ' + n)}</${Tag}>`;
      const sec = n => t('L' + n + ' · ' + LEC[n - 1].en, 'محاضرة ' + n + ' · ' + LEC[n - 1].ar);
      const kn = items => html`<${Kn} items=${L(items)} />`;
      const know = (n, h, items, first) => page(html`<${LT} n=${n} />${h2(h[0], h[1])}${kn(items)}`, first ? sec(n) : null);
      const fig = (name, en, ar, s) => page(html`<${Fig} name=${name} head=${t(en, ar)} />`, s);
      const watch = (en, ar) => html`<${Box} kind="watch" title=${t('Watch it!', 'خلّي بالك!')}>${p(en, ar)}</${Box}>`;
      const meth = (en, ar, items) => html`<${Meth} title=${t(en, ar)} items=${L(items)} />`;
      const plan = rows => html`<div className="hf-dbF-plan hf-in">${rows.map((x, i) => html`<div key=${i}><b className="m" dir="ltr">${x[0]}</b><p>${T(x[A ? 2 : 1])}</p></div>`)}</div>`;
      const grow = () => html`<${Grow} />`;
      return [
        page(html`${h2('How to use this book', 'إزاي تستخدم الكتاب')}
          <div className="hf-dbF-steps hf-in">${L([
            ['Rate yourself, one tap per lecture.', 'قيّم نفسك، دوسة لكل محاضرة.'],
            ['Read the eleven lectures here, fast.', 'اقرا الـ 11 محاضرة هنا بسرعة.'],
            ['Then a pen: solve the real exam questions.', 'وبعدها قلم: حل أسئلة الامتحانات الحقيقية.'],
            ['Last: the full mock, with a clock.', 'وفي الآخر الامتحان التجريبي بالساعة.']]).map((x, i) => html`<p key=${i}><b>${i + 1}</b><span>${T(x)}</span></p>`)}</div>
          <${Ready} /><${ReadySum} />`, t('How to use this book', 'إزاي تستخدم الكتاب')),

        page(html`<div className="hf-open hf-in"><div className="hf-chap"><span className="n">★</span><span className="t">${A ? html`المراجعة النهائية<br/>قواعد البيانات` : html`Final revision<br/>Introduction to Database`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('This Exam Is Not Normalized', 'امتحان مليان redundancy')}</${H1}></div>
          <${Talk} who="table">${X('Redundancy means the same information in more than one place. Look at these papers: the same bank, twice. The same Java question, <b>five times</b>!', 'الـ redundancy يعني نفس المعلومة في أكتر من مكان. بص على الامتحانات دي: نفس البنك مرتين، ونفس سؤال الـ Java <b>خمس مرات</b>!')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${X('In a table that is a problem. In an exam I love it.', 'في الجدول دي مشكلة. في الامتحان دي نعمة.')}</${Talk}>
          ${p('Everything here comes from the lectures and from <b>thirteen real papers</b>: five finals and eight midterm models. The midterms have the doctors\' typed answers. The finals have no official key: their answers are ours, checked against the lectures.', 'كل اللي هنا من المحاضرات ومن <b>13 ورقة امتحان</b>: خمس فاينلات وتمن نماذج ميدتيرم. الميدتيرمات معاها إجابات الدكاترة. والفاينلات مالهاش إجابة رسمية، فإجاباتها من عندنا ومتراجعة على المحاضرات.')}
          ${p('<b>‡</b> means: not in the course files, or the slide differs.', 'علامة <b>‡</b> معناها إن المعلومة مش في ملفات المادة، أو السلايد مختلف.')}`),

        page(html`${h2('The whole course on one line', 'المادة كلها على خط واحد')}<${CourseMap} />${hand('tap a stop to see what it asks of you', 'دوس على أي محطة وشوف مطلوب منك إيه')}`, t('The big picture', 'الصورة الكبيرة')),

        page(html`${h2('Open up a final', 'افتح ورقة الفاينل')}<${Paper} />${grow()}${hand('Q1 is always one story with three questions on it', 'السؤال الأول دايمًا قصة واحدة وعليها تلات أسئلة')}`, t('Anatomy of the final', 'تشريح الفاينل')),
        page(html`${h2('The hot list', 'قايمة الأكتر تكرارًا')}<${Hot} />
          <div className="hf-dbF-legend"><span><i className="hf-dbF-c24"></i>${t('finals (of 5)', 'فاينل (من 5)')}</span><span><i className="hf-dbF-c25"></i>${t('midterms (of 8)', 'ميدتيرم (من 8)')}</span></div>`, t('The hot list', 'قايمة الأكتر تكرارًا')),
        page(html`${h2('Question Two: pick your set', 'السؤال التاني: اختار مواضيعك')}
          ${p('Ring = asked. Tap a topic you can write.', 'الدايرة يعني الفاينل سأل فيه. دوس على اللي تعرف تكتبه.')}
          <${Menu} />`),
        page(html`${h2('Two exams, one habit', 'امتحانين وعادة واحدة')}
          ${kn([
            ['The first eight topics give enough answers in <b>three</b> of the five finals.', 'أول تمن مواضيع بيكفّوا في <b>تلات</b> فاينلات من الخمسة.'],
            ['In 23/24 and 22/23 second term they give <b>four of the five</b> needed. Add the short ones: two-tier, fragmentation, data models, isolation and atomicity.', 'في 23/24 و 22/23 الترم التاني بيدوك <b>أربعة من خمسة</b>. زوّد القصيرين: الـ two-tier والـ fragmentation والـ data models والـ isolation والـ atomicity.'],
            ['The <b>Java</b> question is the safest: the same code every time, only three words change.', 'سؤال الـ <b>Java</b> أضمن سؤال: نفس الكود كل مرة، وتلات كلمات بس بتتغير.'],
            ['<b>Question Three</b> (10 choices, 10 true or false) is only in the Final 2024/25.', '<b>السؤال التالت</b> (عشرة اختياري وعشرة صح وغلط) موجود في فاينل 24/25 بس.'],
            ['<b>Midterm</b>: one hour, 20 marks, Lectures 1 to 6. The market story came there first and then in a final.', '<b>الميدتيرم</b>: ساعة و 20 درجة على أول 6 محاضرات. وقصة السوبر ماركت جت في الاتنين.']])}
          ${watch('This counts the past. It promises nothing about the next paper. Read every lecture once.', 'ده عدّ للي فات، ومش وعد باللي جاي. اقرا كل محاضرة مرة على الأقل.')}`),
        // Lecture 1
        know(1, ['Data with a program around it', 'بيانات وحواليها برنامج'], [
          ['<b>Database</b>: a logically coherent collection of related data with inherent meaning, built for a specific purpose. It represents the <b>miniworld</b>.', 'الـ <b>database</b>: بيانات مرتبطة منطقيًا وليها معنى، معمولة لغرض محدد، وبتمثل الـ <b>miniworld</b>.'],
          ['<b>DBMS</b>: a collection of programs that enables users to <b>create and maintain</b> a database.', 'الـ <b>DBMS</b>: مجموعة برامج بتخلي المستخدم <b>يعمل الـ database ويصونها</b>.'],
          ['<b>Meta-data</b>: the database definition, stored in the <b>catalog</b>.', 'الـ <b>meta-data</b>: تعريف الـ database نفسها، ومتخزن في الـ <b>catalog</b>.'],
          ['Define, construct, manipulate, share: the four things a DBMS lets you do.', 'أربع حاجات الـ DBMS بيسهّلها: define و construct و manipulate و share.'],
          ['<b>Isolation</b>: each transaction appears to run alone. <b>Atomicity</b>: all its operations or none.', 'الـ <b>isolation</b>: كل transaction كأنها شغالة لوحدها. والـ <b>atomicity</b>: كل العمليات أو ولا واحدة.'],
          ['<b>System protection</b>: against hardware or software malfunction. <b>Security protection</b>: against unauthorized or malicious access.', 'الـ <b>system protection</b>: ضد أعطال الأجهزة والبرامج. والـ <b>security protection</b>: ضد الدخول غير المصرح بيه.'],
          ['<b>Actors on the scene</b>: DBA, designers, end users, system analysts, application programmers.', 'الـ <b>actors</b>: الـ DBA، والمصممين، والـ end users، والـ analysts، والمبرمجين.']], true),
        fig('db-design-phases', 'The design phases: 3 finals, 2 midterms', 'مراحل التصميم: 3 فاينلات و 2 ميدتيرم'),
        page(html`<${LT} n=${1} />${watch('The exam also asks the opposite: <b>when not to use a DBMS</b>. Simple data that never changes, hard real-time needs, embedded systems with little storage, one user only.', 'الامتحان بيسأل كمان العكس: <b>إمتى منستخدمش DBMS</b>. بيانات بسيطة مش بتتغير، أو real-time، أو embedded بمساحة قليلة، أو مستخدم واحد بس.')}
          ${mq('l1a', /What is the meta-data/)}`),

        // Lecture 2
        know(2, ['Models, schemas, tiers', 'الـ models والـ schemas والـ tiers'], [
          ['<b>Schema</b> = the description, changes rarely. <b>State</b> = the data at this moment, changes with every update.', 'الـ <b>schema</b> هي الوصف ونادرًا بتتغير. والـ <b>state</b> هي بيانات اللحظة دي وبتتغير مع كل تعديل.'],
          ['<b>Three schemas</b>: external (views), conceptual (the whole database), internal (storage). Two mappings between them.', 'تلات مستويات: <b>external</b> للـ views، و <b>conceptual</b> للـ database كلها، و <b>internal</b> للتخزين. وبينهم اتنين mapping.'],
          ['<b>Logical</b> data independence: change the conceptual schema, programs stay. <b>Physical</b>: change the internal schema, the conceptual one stays.', 'الاستقلال الـ <b>logical</b>: الـ conceptual يتغير والبرامج زي ما هي. والـ <b>physical</b>: الـ internal يتغير والـ conceptual زي ما هو.'],
          ['<b>DDL</b> defines schemas. <b>DML</b> retrieves, inserts, deletes, modifies.', 'الـ <b>DDL</b> بيعرّف الشكل. والـ <b>DML</b> بيجيب ويضيف ويمسح ويعدّل.'],
          ['<b>Centralized</b>: everything on one machine. <b>Client/server</b>: specialized servers (file, printer, web, database) and many clients.', 'الـ <b>centralized</b>: كل حاجة على جهاز واحد. والـ <b>client/server</b>: أجهزة server متخصصة و clients كتير.'],
          ['<b>Utilities</b>: loading, backup, storage reorganization, performance monitoring.', 'الـ <b>utilities</b> أربعة: loading و backup و storage reorganization و performance monitoring.'],
          ['<b>Two-tier</b> has no middle: the application programs run on the <b>client</b>, SQL runs on the server. <b>Three-tier</b> puts them in the middle.', 'الـ <b>two-tier</b> مفيهاش طبقة في النص: برامج الـ application عند الـ <b>client</b>، والـ SQL على الـ server. والـ <b>three-tier</b> بتحطها في النص.']], true),
        fig('db-three-tier', 'Three-tier: 2 finals, 2 midterms', 'الـ three-tier: فاينلين و 2 ميدتيرم'),

        // Lecture 3
        know(3, ['Rows, columns and rules', 'صفوف وأعمدة وقواعد'], [
          ['<b>Relational model</b>: the database is a collection of relations. Row = <b>tuple</b>, column = <b>attribute</b>, number of attributes = <b>degree</b>.', 'الـ <b>relational model</b>: الـ database مجموعة relations. الصف <b>tuple</b>، والعمود <b>attribute</b>، وعدد الأعمدة <b>degree</b>.'],
          ['<b>Superkey</b>: no two tuples share its value. <b>Key</b>: a <b>minimal</b> superkey.', 'الـ <b>superkey</b>: قيمته مش بتتكرر. والـ <b>key</b> هو superkey من غير أي زيادة (<b>minimal</b>).'],
          ['<b>Candidate keys</b>: all the keys. <b>Primary key</b>: the one we choose and underline.', 'الـ <b>candidate keys</b>: كل الـ keys. والـ <b>primary key</b>: اللي بنختاره ونحط تحته خط.'],
          ['<b>Entity integrity</b>: no primary key value can be NULL.', 'الـ <b>entity integrity</b>: الـ primary key ممنوع يبقى NULL.'],
          ['<b>Referential integrity</b>: a foreign key value exists as a primary key value in the other relation, or is NULL.', 'الـ <b>referential integrity</b>: قيمة الـ foreign key موجودة كـ primary key في الجدول التاني، أو NULL.'],
          ['<b>Insert</b> can break domain, key, entity and referential integrity. <b>Delete</b> can break <b>only</b> referential integrity.', 'الـ <b>insert</b> ممكن يكسر الأربعة: domain و key و entity و referential. والـ <b>delete</b> بيكسر الـ referential <b>بس</b>.'],
          ['After a bad delete: restrict, cascade, set null, set default.', 'لو المسح هيعمل مشكلة: restrict أو cascade أو set null أو set default.']], true),
        fig('db-car-keys', 'Superkey, candidate key, or neither?', 'ده superkey ولا candidate key ولا ولا حاجة؟'),
        page(html`<${LT} n=${3} />${h2('Which rule is broken?', 'أنهي قاعدة اتكسرت؟')}${p('COMPANY has departments 1, 4 and 5. EMPLOYEE has a Ssn 123456789.', 'عندنا أقسام 1 و 4 و 5، وموظف رقمه 123456789.')}
          <${Sort} id="l3s" bins=${[['K', t('Key constraint', 'الـ key constraint')], ['E', t('Entity integrity', 'الـ entity integrity')], ['R', t('Referential integrity', 'الـ referential integrity')]]} items=${[
            [t('Insert an employee with Dno = 7', 'موظف جديد في قسم 7'), 2], [t('Insert an employee with Ssn = NULL', 'موظف جديد رقمه NULL'), 1], [t('Insert a second Ssn 123456789', 'موظف تاني بنفس الرقم 123456789'), 0], [t('Delete department 5 while people work in it', 'نمسح قسم 5 وفيه موظفين'), 2]]} />`),
        // Lecture 4
        know(4, ['Read the shapes', 'اقرا الأشكال'], [
          ['Rectangle = entity type. Diamond = relationship. Oval = attribute. <b>Underline = key</b>.', 'المستطيل entity، والمعيّن relationship، والبيضاوي attribute، و <b>الخط تحت الاسم key</b>.'],
          ['<b>Double</b>: rectangle = weak entity, diamond = identifying relationship, oval = multivalued, line = total participation.', 'لو الشكل <b>مزدوج</b>: المستطيل weak، والمعيّن identifying، والبيضاوي multivalued، والخط total.'],
          ['<b>Dashed</b> oval = derived. Dashed underline = partial key.', 'لو <b>متقطع</b>: البيضاوي derived، والخط تحت الاسم partial key.'],
          ['<b>Cardinality ratio</b> = the maximum: 1:1, 1:N, M:N. <b>Participation</b> = the minimum: total or partial.', 'الـ <b>cardinality ratio</b> أقصى عدد: <bdi dir="ltr">1:1</bdi> أو <bdi dir="ltr">1:N</bdi> أو <bdi dir="ltr">M:N</bdi>. والـ <b>participation</b> أقل عدد: total أو partial.'],
          ['<b>Weak entity</b>: no key of its own; it is known only through its owner.', 'الـ <b>weak entity</b>: مالهاش key لوحدها، وبنعرفها من الـ owner بتاعها.'],
          ['<b>Recursive</b>: the same entity type twice, with role names (supervisor, supervisee).', 'العلاقة الـ <b>recursive</b>: نفس الـ entity مرتين، بدورين مكتوبين (supervisor و supervisee).'],
          ['<b>Composite</b>: divided into parts (Name). <b>Derived</b>: computed (Age), so it gets no column.', 'الـ <b>composite</b> بيتقسم زي الاسم. والـ <b>derived</b> بيتحسب زي السن، فمالوش عمود.']], true),
        fig('db-sentence', 'Change the sentence, watch the number and the line', 'غيّر الجملة وشوف الرقم والخط'),
        page(html`<${LT} n=${4} />${mq('l4a', /What are composite attributes/)}
          ${hand('the wrong choice A is the definition of a simple attribute', 'اختيار A الغلط هو تعريف الـ simple attribute')}`),

        // Lecture 5
        know(5, ['Build the table', 'ابني الجدول'], [
          ['<b>DDL</b> works on the structure: CREATE, ALTER, DROP. <b>DML</b> works on the rows: SELECT, INSERT, UPDATE, DELETE.', 'الـ <b>DDL</b> بيشتغل على الشكل: CREATE و ALTER و DROP. والـ <b>DML</b> على الصفوف: SELECT و INSERT و UPDATE و DELETE.'],
          ['One line per column: name, type, NOT NULL if required.', 'سطر لكل عمود: الاسم، وبعده النوع، وبعده NOT NULL لو إجباري.'],
          ['Then PRIMARY KEY (...), UNIQUE (...) for other keys, one FOREIGN KEY ... REFERENCES for each arrow.', 'وبعدها PRIMARY KEY، و UNIQUE للـ keys التانية، و FOREIGN KEY لكل سهم.'],
          ['Types: names VARCHAR(15), codes CHAR(9), whole numbers INT, money DECIMAL(10,2), dates DATE.', 'الأنواع: الأسماء <code>VARCHAR(15)</code>، والأكواد <code>CHAR(9)</code>، والأرقام <code>INT</code>، والفلوس <code>DECIMAL(10,2)</code>، والتاريخ <code>DATE</code>.'],
          ['<b>DROP TABLE</b> removes the table itself. <b>DELETE</b> removes rows only.', 'أمر <b>DROP TABLE</b> بيشيل الجدول نفسه. و <b>DELETE</b> بيمسح صفوف بس.'],
          ['Foreign key actions: the default is reject; or SET NULL, SET DEFAULT, CASCADE with ON DELETE and ON UPDATE.', 'مع الـ foreign key: الأصل الرفض، أو SET NULL أو SET DEFAULT أو CASCADE مع ON DELETE و ON UPDATE.'],
          ['<b>CHECK</b> (Dnumber > 0 AND Dnumber < 21) accepts 1 to 20.'.replace('> 0', '&gt; 0').replace('< 21', '&lt; 21'), 'الشرط ده بيقبل من 1 لـ 20:' + S('CHECK (Dnumber &gt; 0 AND Dnumber &lt; 21)')]], true),
        page(html`<${LT} n=${5} />${h2('Which command?', 'أنهي أمر؟')}${p('The words of the question choose the command.', 'كلام السؤال هو اللي بيختار الأمر.')}
          <${Match} id="l5m" left=${['ALTER TABLE', 'INSERT INTO', 'UPDATE', 'DELETE FROM', 'DROP TABLE']}
            right=${L([['Change the city of project 10', 'غيّر مدينة مشروع 10'], ['Add a new attribute "address"', 'زوّد attribute جديد اسمه address'], ['Remove the table completely', 'شيل الجدول خالص'], ['Add the values (305, ...)', 'ضيف القيم <bdi dir="ltr">(305, ...)</bdi>'], ['Remove the rows of project 30', 'امسح صفوف مشروع 30']])} answer=${[1, 3, 0, 4, 2]} />
          ${watch('A new <b>attribute</b> is a column: ALTER. New <b>values</b> are a row: INSERT.', 'كلمة <b>attribute</b> يعني عمود: ALTER. وكلمة <b>values</b> يعني صف: INSERT.')}`),

        // Lecture 6
        know(6, ['Ask the table', 'اسأل الجدول'], [
          ['<b>SELECT</b> columns <b>FROM</b> tables <b>WHERE</b> condition. Always this order.', 'الترتيب ثابت: <b>SELECT</b> للأعمدة، وبعدها <b>FROM</b> للجداول، وبعدها <b>WHERE</b> للشرط.'],
          ['No condition in the question ("of all customers")? Then <b>no WHERE</b>.', 'السؤال مفيهوش شرط (of all customers)؟ يبقى <b>من غير WHERE</b>.'],
          ['Two tables = one join condition (foreign key = key). Three tables = two.', 'جدولين يعني شرط ربط واحد (الـ foreign key يساوي الـ key). وتلات جداول يعني شرطين.'],
          ['Same column name in two tables: write TABLE.column. Same table twice: aliases.', 'اسم عمود متكرر في جدولين: اكتب <code>TABLE.column</code>. ونفس الجدول مرتين: aliases.'],
          ['<b>DISTINCT</b> keeps one copy of identical tuples. <b>ORDER BY</b> comes last; ASC is the default.', 'كلمة <b>DISTINCT</b> بتسيب نسخة واحدة. و <b>ORDER BY</b> آخر حاجة، والأصل تصاعدي ASC.'],
          ['<b>LIKE</b>: % = zero or more characters, _ = exactly one.', 'مع <b>LIKE</b>: علامة <code>%</code> أي عدد حروف، وعلامة <code>_</code> حرف واحد بالظبط.'],
          ['Text and dates in <b>single quotes</b>, numbers without.', 'النص والتاريخ بين <b>single quotes</b>، والأرقام من غيرها.']], true),
        fig('db-word-sql', 'From the words of the question to SQL', 'من كلام السؤال للـ SQL'),
        page(html`<${LT} n=${6} />${h2('Two queries on COMPANY', 'اتنين query على COMPANY')}
          <${Run} id="l6a" k="distinct" ask=${['Department 4 has salaries 25000, 43000 and 25000. How many rows come out?', 'مرتبات قسم 4 هي 25000 و 43000 و 25000. هيطلع كام صف؟']} />
          <${Run} id="l6b" k="nojoin" ask=${['8 employees, 3 departments, and the join condition is forgotten.', 'عندنا 8 موظفين و 3 أقسام، وشرط الربط اتنسى.']} />`),

        // Lecture 7
        page(html`<${LT} n=${7} />${h2('From the book, in no paper yet', 'من الكتاب، ولسه ما جاش')}${kn([
          ['A comparison with <b>NULL</b> gives UNKNOWN. Test with <b>IS NULL</b>.', 'أي مقارنة مع <b>NULL</b> ناتجها UNKNOWN. اسأل بـ <b>IS NULL</b>.'],
          ['<b>JOIN ... ON</b> keeps matching pairs. An <b>OUTER JOIN</b> also keeps rows with no match, padded with NULL.', 'الـ <b>JOIN</b> بيسيب المتطابق بس. والـ <b>OUTER JOIN</b> بيسيب كمان اللي مالوش مقابل ومعاه NULL.'],
          ['<b>WHERE</b> filters rows before grouping. <b>HAVING</b> filters groups after it.', 'الـ <b>WHERE</b> بيفلتر الصفوف قبل التجميع. والـ <b>HAVING</b> بيفلتر المجموعات بعده.'],
          ['<b>View</b>: a virtual table derived from other tables, always up to date.', 'الـ <b>view</b>: جدول virtual طالع من جداول تانية، ومتحدث دايمًا.']])}
          <${Run} id="l7a" k="group" ask=${['COMPANY: department 5 has 4 people, 4 has 3, 1 has one. Which groups stay?', 'قسم 5 فيه 4، وقسم 4 فيه 3، وقسم 1 فيه واحد. أنهي مجموعات هتفضل؟']} />`, sec(7)),
        // Lecture 8
        know(8, ['Java knocks on the server', 'الـ Java بتخبّط على الـ server'], [
          ['<b>JDBC</b> = Java DataBase Connectivity: Java classes and interfaces for database access.', 'الـ <b>JDBC</b> يعني Java DataBase Connectivity: مجموعة classes و interfaces للوصول للـ database.'],
          ['<b>Four components</b>: application, driver manager, driver, data source.', 'أربع مكونات: الـ application، والـ driver manager، والـ driver، والـ data source.'],
          ['<b>Three steps</b>: load the driver, connect to the data source, execute SQL statements.', 'تلات خطوات: حمّل الـ driver، واتصل بالـ data source، ونفّذ الـ SQL.'],
          ['<b>executeQuery</b> returns a ResultSet. <b>executeUpdate</b> returns the number of affected rows.', 'الـ <b>executeQuery</b> بترجّع ResultSet. والـ <b>executeUpdate</b> بترجّع عدد الصفوف اللي اتأثرت.'],
          ['<code>rs.next()</code> moves to the next row; getInt and getString read its columns.', 'الـ <code>rs.next()</code> بتنقل للصف اللي بعده، وبنقرا الأعمدة بـ getInt و getString.'],
          ['<b>Statement</b>: the SQL text is glued together. <b>PreparedStatement</b>: fixed structure, ? for the values. <b>CallableStatement</b>: stored procedures.', 'الـ <b>Statement</b> نص بيتلزق. والـ <b>PreparedStatement</b> شكل ثابت و <code>?</code> مكان القيم. والـ <b>CallableStatement</b> للـ stored procedures.']], true),
        page(html`<${LT} n=${8} />${watch('In the glued text the quotes are yours to write: <b>name</b> is text and needs single quotes, <b>id</b> and <b>salary</b> are numbers and do not.', 'في النص الملزوق إنت اللي بتكتب الـ quotes: الـ <b>name</b> نص ومحتاجها، والـ <b>id</b> والـ <b>salary</b> أرقام ومش محتاجينها.')}
          ${mq('l8a', /presses inse/)}`),

        // Lecture 9
        know(9, ['Who may do what', 'مين مسموحله بإيه'], [
          ['<b>Three objectives</b>: <b>secrecy</b> (closed to unauthorized users), <b>integrity</b> (only authorized users modify), <b>availability</b> (authorized users are not denied access).', 'تلات أهداف: <b>secrecy</b> الغريب ما يشوفش، و <b>integrity</b> المصرح له بس يعدّل، و <b>availability</b> المصرح له ما يتمنعش.'],
          ['<b>Three concepts</b>: authentication, authorization, access control.', 'تلات مفاهيم: الـ authentication، والـ authorization، والـ access control.'],
          ['<b>GRANT ... TO ...</b> gives. <b>REVOKE ... FROM ...</b> takes away. <b>WITH GRANT OPTION</b>: the receiver may pass it on.', 'الـ <b>GRANT</b> بيدي ومعاه TO. والـ <b>REVOKE</b> بيسحب ومعاه FROM. و <b>WITH GRANT OPTION</b> يعني اللي خد يقدر يوزّع.'],
          ['Some rows or columns only? Create a <b>view</b>, then grant on the view.', 'عايز تدي صفوف أو أعمدة معينة بس؟ اعمل <b>view</b> وادي الصلاحية عليه.'],
          ['<b>DAC</b>: flexible, but open to malicious attacks. <b>MAC</b>: security levels for users and data.', 'الـ <b>DAC</b> مرن بس يتأثر بالهجمات الخبيثة. والـ <b>MAC</b> مستويات سرية للمستخدمين والبيانات.'],
          ['<b>Symmetric</b> encryption: one key for both sides. <b>Asymmetric</b>: the public key encrypts, the private key decrypts.', 'تشفير <b>symmetric</b>: مفتاح واحد للطرفين. و <b>asymmetric</b>: الـ public بيشفّر، والـ private بيفك.'],
          ['<b>Audit</b>: reviewing the log for a time period.', 'الـ <b>audit</b>: مراجعة الـ log لفترة معينة.']], true),
        fig('db-three', 'Authentication, authorization, access control', 'الـ authentication والـ authorization والـ access control'),
        page(html`<${LT} n=${9} />${h2('Two lists of three', 'قايمتين، كل واحدة تلاتة')}
          <${Sort} id="l9s" bins=${[[t('Obj.', 'هدف'), t('Main objective', 'هدف أساسي')], [t('Concept', 'مفهوم'), t('Basic concept', 'مفهوم أساسي')]]} items=${[['Secrecy', 0], ['Authentication', 1], ['Availability', 0], ['Access control', 1], ['Integrity', 0], ['Authorization', 1]]} />
          ${watch('"<b>Objectives</b>" (Finals 24/25, 22/23 first term) and "<b>basic concepts</b>" (Finals 24/25, 22/23 second term, 21/22) are two different lists. Writing one for the other answers a different question.', 'سؤال الـ <b>objectives</b> وسؤال الـ <b>basic concepts</b> قايمتين مختلفتين. لو كتبت واحدة مكان التانية تبقى جاوبت سؤال تاني.')}`),

        // Lecture 10
        know(10, ['Every fact in one place', 'كل معلومة في مكان واحد'], [
          ['<b>Redundancy</b>: the same information in more than one place. Problems: redundant storage, update, insertion and deletion anomalies.', 'الـ <b>redundancy</b>: نفس المعلومة في أكتر من مكان. مشاكلها: مساحة ضايعة، و anomalies في التعديل والإضافة والمسح.'],
          ['<b>Functional dependency</b> X → Y: for one value of X there is only one value of Y.', 'الـ <b>functional dependency</b> من X لـ Y: كل قيمة X ليها قيمة Y واحدة بس.'],
          ['<b>Decomposition</b>: replace a relation with two or more smaller ones that together hold every attribute.', 'الـ <b>decomposition</b>: نستبدل الجدول بجدولين أو أكتر أصغر، وفيهم كل الأعمدة.'],
          ['<b>1NF</b>: all values are atomic.', 'الـ <b>\u200e1NF</b>: كل القيم atomic.'],
          ['<b>2NF</b>: 1NF, and all non-key attributes are FFD on the primary key.', 'الـ <b>\u200e2NF</b>: يكون \u200e1NF، وكل الـ non-key attributes معتمدة FFD على الـ primary key.'],
          ['<b>3NF</b>: FFD on the primary key <b>and</b> mutually independent.', 'الـ <b>\u200e3NF</b>: معتمدة FFD على الـ primary key <b>وكمان</b> مستقلة عن بعضها.'],
          ['<b>FFD</b>: depends on the whole key, not on a part of it.', 'الـ <b>FFD</b>: معتمد على الـ key كله، مش على جزء منه.']], true),
        page(html`<${LT} n=${10} />${mq('l10a', /relation is said to be in the \(3rd NF\)/)}`),

        // Lecture 11
        know(11, ['One database, many places', 'داتا واحدة في أماكن كتير'], [
          ['<b>Distributed database</b>: a logically interrelated collection of shared data, physically distributed over a computer network.', 'الـ <b>distributed database</b>: بيانات مشتركة مرتبطة منطقيًا، ومتوزعة فعليًا على شبكة.'],
          ['<b>DDBMS</b>: the software that manages it and makes the distribution transparent to users.', 'الـ <b>DDBMS</b>: البرنامج اللي بيديرها ويخلي التوزيع مش باين للمستخدم.'],
          ['<b>Homogeneous</b>: the same DBMS at all sites. <b>Heterogeneous</b>: different ones, with gateways.', 'الـ <b>homogeneous</b>: نفس الـ DBMS في كل المواقع. والـ <b>heterogeneous</b>: أنواع مختلفة ومحتاجة gateways.'],
          ['<b>Parallel</b> architectures: shared memory, shared disk, shared nothing.', 'معماريات الـ <b>parallel</b> تلاتة: shared memory و shared disk و shared nothing.'],
          ['<b>Fragmentation</b>: cut the relation. <b>Replication</b>: copy a fragment at several sites.', 'الـ <b>fragmentation</b>: نقسم الجدول. والـ <b>replication</b>: ننسخ الجزء في كذا موقع.'],
          ['<b>Why fragment</b>: usage, efficiency, parallelism, security. Against it: performance, integrity.', 'بنقسم ليه: usage و efficiency و parallelism و security. والعيوب: performance و integrity.'],
          ['<b>Two-phase commit</b>: all sites agree before anyone commits.', 'الـ <b>two-phase commit</b>: كل المواقع توافق قبل ما حد يعمل commit.']], true),
        fig('db-sync-async', 'Withdraw 200 with three copies', 'اسحب 200 وفيه تلات نسخ'),
        page(html`<${LT} n=${11} />${h2('Cut or copy?', 'تقسيم ولا نسخ؟')}
          <${Match} id="l11m" left=${['Vertical', 'Horizontal', 'Mixed', 'Synchronous', 'Primary site']}
            right=${L([['Rebuilt by union', 'بيرجع بالـ union'], ['All copies change before the commit', 'كل النسخ تتغير قبل الـ commit'], ['Rebuilt by join', 'بيرجع بالـ join'], ['Only one copy is updateable', 'نسخة واحدة بس تتعدل'], ['A Select-Project query', 'عبارة عن Select-Project query']])} answer=${[2, 0, 4, 1, 3]} />
          ${watch('Vertical = attributes (projection). Horizontal = tuples (selection). Every vertical fragment must keep the <b>primary key</b>, or the join cannot rebuild the relation.', 'الـ vertical أعمدة (projection)، والـ horizontal صفوف (selection). وكل جزء vertical لازم يفضل فيه الـ <b>primary key</b>، عشان الـ join يرجّع الجدول.')}`),
        // the problems: ER diagram
        page(html`${tag('All 13 papers · 12 to 15 marks in the finals', 'الـ 13 ورقة · من 12 لـ 15 درجة في الفاينل')}${h2('From the story to the diagram', 'من القصة للرسمة')}
          ${meth('Eight steps', 'تمن خطوات', [
            ['Nouns that have properties = entity types.', 'الأسماء اللي ليها صفات تبقى entities.'],
            ['"Unique", "identified by" = the key: underline it.', 'كلمة unique أو identified by تبقى الـ key: حط تحته خط.'],
            ['"Several", "more than one" = double oval.', 'كلمة several أو more than one تبقى بيضاوي مزدوج.'],
            ['"Unique among the ... of the same ..." = weak entity.', 'مميز بين اللي تبع نفس الـ owner بس؟ يبقى weak entity.'],
            ['Verbs between nouns = diamonds.', 'الأفعال بين الأسماء تبقى معيّنات.'],
            ['"ONE A has how many B?" Write the answer beside <b>B</b>.', 'اسأل: الـ A الواحد ليه كام B؟ واكتب الرقم جنب <b>B</b>.'],
            ['Must every A take part? Double line beside <b>A</b>.', 'هل كل A لازم يشترك؟ خط مزدوج جنب <b>A</b>.'],
            ['A value about both (Hours) goes on the diamond.', 'قيمة عن الاتنين مع بعض (Hours) تتكتب على المعيّن.']])}
          ${hand('the story is silent? write your assumption beside the drawing', 'القصة ما قالتش؟ اكتب افتراضك جنب الرسمة')}`, t('Problems: the ER diagram', 'المسائل: الـ ERD')),
        page(html`${tag('Sentences from the papers', 'جمل من الامتحانات')}${h2('What do you draw?', 'هترسم إيه؟')}
          <${Game} id="er1" choices=${[['a key attribute', 'الـ attribute اللي هو الـ key'], ['a multivalued attribute', 'الـ attribute هنا multivalued'], ['a weak entity type', 'weak entity'], ['an attribute of a relationship', 'ده attribute على العلاقة']]} scenes=${[
            { q: '"Brank-No is unique among each set of BANK-BRANCHes that are related to the same BANK."', a: 2, w: ['Unique only inside one bank: BANK_BRANCH is weak and Branch_No is its partial key.', 'مميز جوه نفس البنك بس، يبقى BANK_BRANCH كيان weak، والـ Branch_No هو الـ partial key.'] },
            { q: '"Each department has (..., Name, and more than one Location)."', a: 1, w: ['More than one value for one department: double oval, and later a table of its own.', 'أكتر من قيمة للقسم الواحد: بيضاوي مزدوج، وبعدين جدول لوحده.'] },
            { q: '"Keep track of the number of hours per week that an instructor works on each course."', a: 3, w: ['Hours depends on the instructor and the course together: it goes on the diamond.', 'الـ Hours معتمدة على المدرس والمادة مع بعض، فمكانها على المعيّن.'] },
            { q: '"Each ACCOUNT has an Acct-No (unique), Balance, and Type."', a: 0, w: ['Unique for every account in the whole database: underline Acct_No.', 'مميز لكل حساب في الـ database كلها، يبقى حط خط تحت Acct_No.'] }]} />`),
        page(html`${tag('Finals 2024/25 and 2021/22', 'فاينل 24/25 و 21/22')}${h2('Numbers and lines of the bank', 'أرقام وخطوط البنك')}
          <${Game} id="er2" scenes=${[
            { q: '"Each ACCOUNT is related to <b>exactly one</b> BANK-BRANCH."', o: [['1 beside BRANCH, double line beside ACCOUNT', 'الـ 1 جنب BRANCH، والخط المزدوج جنب ACCOUNT'], ['1 beside ACCOUNT, double line beside ACCOUNT', 'الـ 1 جنب ACCOUNT، والخط المزدوج جنب ACCOUNT'], ['1 beside BRANCH, double line beside BRANCH', 'الـ 1 جنب BRANCH، والخط المزدوج جنب BRANCH']], a: 0, w: ['The number goes beside the other entity. "Exactly one" also means at least one: ACCOUNT must take part.', 'الرقم يتكتب عند الناحية التانية. و exactly one معناها كمان على الأقل واحد، يبقى ACCOUNT لازم يشترك.'] },
            { q: '"Each BANK-BRANCH has <b>zero or more</b> ACCTS."', o: [['1 beside ACCOUNT, double line beside BRANCH', 'الـ 1 جنب ACCOUNT، والخط المزدوج جنب BRANCH'], ['N beside ACCOUNT, single line beside BRANCH', 'الـ N جنب ACCOUNT، والخط العادي جنب BRANCH'], ['N beside BRANCH, single line beside ACCOUNT', 'الـ N جنب BRANCH، والخط العادي جنب ACCOUNT']], a: 1, w: ['Zero is allowed, so BRANCH is partial: a single line. Many accounts: N beside ACCOUNT.', 'الصفر مسموح، يبقى BRANCH اشتراكه partial بخط عادي. وحسابات كتير يبقى N جنب ACCOUNT.'] },
            { q: '"Each ACCOUNT is related to <b>at least one</b> CUSTOMER", and "each CUSTOMER is related to <b>zero or more</b> accounts."', o: [['1:N, double line beside CUSTOMER', 'علاقة <bdi dir="ltr">1:N</bdi>، والمزدوج جنب CUSTOMER'], ['M:N, double lines on both sides', 'علاقة <bdi dir="ltr">M:N</bdi>، والمزدوج في الناحيتين'], ['M:N, double line beside ACCOUNT only', 'علاقة <bdi dir="ltr">M:N</bdi>، والمزدوج جنب ACCOUNT بس']], a: 2, w: ['Both sides can be many. Only the account must have a customer.', 'الناحيتين ممكن يبقوا كتير. واللي لازم يشترك هو ACCOUNT بس.'] }]} />`),
        fig('db-q-bank', 'Finals 2024/25 and 2021/22: the bank. Draw, then open', 'فاينل 24/25 و 21/22: البنك. ارسم وبعدها افتح', t('The four stories of the finals', 'الأربع قصص بتوع الفاينل')),
        fig('db-q-market', 'Final 2023/24: the market. Draw, then open', 'فاينل 23/24: السوبر ماركت. ارسم وبعدها افتح'),
        page(html`${tag('Final 2023/24 · 15 marks', 'فاينل 23/24 · 15 درجة')}${h2('A story with no verbs', 'قصة من غير أفعال')}
          <${Talk} who="dev">${X('The market story lists employees, products and customers. It never says how they are related!', 'قصة السوبر ماركت بتعدّ الموظفين والمنتجات والعملاء. وما قالتش خالص مين مرتبط بمين!')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Right. The same story came in a midterm, and the doctors\' answer puts PRODUCT in the middle.', 'مظبوط. ونفس القصة جت في ميدتيرم، وإجابة الدكاترة حاطة PRODUCT في النص.')}</${Talk}>
          <${Rel} r=${['CUSTOMER', 'M', 1, 'BUYS', 1, 'M', 'PRODUCT']} />
          <${Rel} r=${['EMPLOYEE', 'M', 1, 'HANDLES', 1, 'M', 'PRODUCT']} />
          ${p('Both M:M, all lines double. The names BUYS and HANDLES are ours; the printed diamonds kept the words of the college question.', 'العلاقتين <bdi dir="ltr">M:M</bdi> وكل الخطوط مزدوجة. والأسامي BUYS و HANDLES من عندنا، لأن المعيّنات المطبوعة سايبة كلام سؤال الكلية.')}`),
        fig('db-q-college', 'Final 2022/23, second term: the college', 'فاينل 22/23 الترم التاني: الكلية'),
        fig('db-q-compf', 'Final 2022/23, first term: the company', 'فاينل 22/23 الترم الأول: الشركة'),

        // mapping
        page(html`${tag('All 13 papers · 7 to 9 marks in the finals', 'الـ 13 ورقة · من 7 لـ 9 درجات في الفاينل')}${h2('From the diagram to the tables', 'من الرسمة للجداول')}
          ${meth('Rules', 'القواعد', [
            ['Entity type: a table with its simple attributes. Composite: only its parts. Derived: nothing.', 'الـ entity جدول بالـ attributes البسيطة. والـ composite أجزاؤه بس. والـ derived ولا حاجة.'],
            ['Weak entity: key = owner\'s key + partial key.', 'الـ weak: الـ key بتاعه هو key الـ owner ومعاه الـ partial key.'],
            ['Multivalued: a new table, key = both columns.', 'الـ multivalued جدول جديد، والـ key هو العمودين.'],
            ['1:N: foreign key on the <b>N</b> side.', 'علاقة <bdi dir="ltr">1:N</bdi>: الـ foreign key ناحية <b>N</b>.'],
            ['1:1: foreign key on the <b>total</b> side.', 'علاقة <bdi dir="ltr">1:1</bdi>: الـ foreign key ناحية الـ <b>total</b>.'],
            ['M:N: a new table, key = both keys, plus the attributes on the diamond.', 'علاقة <bdi dir="ltr">M:N</bdi>: جدول جديد، والـ key هو الاتنين، ومعاهم اللي على المعيّن.']])}
          ${p('Then underline every primary key and draw <b>one arrow for each foreign key</b>, to the key it refers to.', 'وبعدها حط خط تحت كل primary key، وارسم <b>سهم لكل foreign key</b> للـ key اللي بيشاور عليه.')}`, t('Problems: the schema', 'المسائل: الـ schema')),
        page(html`${h2('How many tables?', 'كام جدول؟')}${p('Tables = entity types + multivalued attributes + M:N relationships. Tap each box until it is right.', 'عدد الجداول = الـ entities ومعاها الـ multivalued ومعاها علاقات <bdi dir="ltr">M:N</bdi>. دوس على كل خانة لحد ما تبقى صح.')}
          <${Count} rows=${[[['Bank 24/25', 'البنك 24/25'], 5, 0, 2], [['Market 23/24', 'السوبر ماركت 23/24'], 3, 0, 2], [['College 22/23', 'الكلية 22/23'], 4, 1, 2], [['Company 22/23', 'الشركة 22/23'], 3, 1, 1]]} />
          ${hand('count before you draw: it catches a forgotten table', 'عدّ قبل ما ترسم، هتلقط الجدول المنسي')}`),
        page(html`${tag('Finals 2024/25 and 2021/22', 'فاينل 24/25 و 21/22')}${h2('The keys of the bank', 'مفاتيح البنك')}
          <${CodeB} id="mapb" lines=${['BANK(Code, Name, Address)', '  key: «Code|Name|Address»', 'BANK_BRANCH(Bank_Code, Branch_No, ...)', '  key: «Bank_Code + Branch_No|Branch_No|Bank_Code»', 'ACCOUNT(Acct_No, Balance, Type, ...)', '  key: «Acct_No|Acct_No + SSN»', '  arrow to: «BANK_BRANCH|BANK|CUSTOMER»', '  arrow has «2 columns|1 column»', 'ACCT_CUST(Acct_No, SSN)', '  key: «Acct_No + SSN|Acct_No|SSN»', '  arrows: «2|1|3»']} />
          ${watch('The branch key has <b>two</b> columns, so ACCOUNT and LOAN each carry <b>two</b> columns: Bank_Code and Branch_No.', 'الـ key بتاع الفرع <b>عمودين</b>، يبقى ACCOUNT و LOAN كل واحد شايل <b>عمودين</b>: الـ Bank_Code والـ Branch_No.')}`),
        page(html`${tag('Mistakes in printed answers', 'غلطات في إجابات مطبوعة')}${h2('Four ways to lose schema marks', 'أربع طرق تضيّع درجات الـ schema')}${kn([
            ['<b>Half a key.</b> DEP_LOCATION needs both columns underlined, because one department has several locations.', '<b>نص key.</b> جدول DEP_LOCATION لازم خط تحت العمودين، لأن القسم ليه كذا مكان.'],
            ['<b>A lost relationship.</b> The company controls projects, so PROJECT must carry the department number.', '<b>علاقة ضاعت.</b> القسم بيدير مشاريع، يبقى PROJECT لازم فيه رقم القسم.'],
            ['<b>The name as one column</b> after you drew it composite: write Fname and Lname.', '<b>الاسم عمود واحد</b> بعد ما رسمته composite: اكتب Fname و Lname.'],
            ['<b>A foreign key on the 1 side.</b> It goes to the many side: Dno sits in EMPLOYEE, not a list of employees in DEPARTMENT.', '<b>الـ foreign key ناحية الواحد.</b> مكانه ناحية الكتير: الـ Dno في EMPLOYEE، مش قايمة موظفين في DEPARTMENT.']])}
          ${p('The first two are in the doctors\' own typed midterm answers (Midterm 22/23 CS123, A and B). The site corrects them and says so.', 'أول اتنين موجودين في إجابات الميدتيرم المطبوعة نفسها (22/23 نموذج A و B). الموقع مصلّحهم وقايل كده بصراحة.')}`),
        // SQL
        page(html`${tag('All 13 papers · 2 or 3 marks each in the finals', 'الـ 13 ورقة · درجتين أو تلاتة للأمر في الفاينل')}${h2('CREATE TABLE, Final 2023/24', 'أمر CREATE TABLE من فاينل 23/24')}
          ${p('"Create the employee Table" (market database).', S('"Create the employee Table"'))}
          <${CodeB} id="sqc" lines=${['CREATE «TABLE|DATABASE|INTO» EMPLOYEE (', '  SSN      VARCHAR(15) NOT NULL,', '  Fname    VARCHAR(15) NOT NULL,', '  Lname    VARCHAR(15) NOT NULL,', '  Address  «VARCHAR(30)|INT|DATE»,', '  Sex      «CHAR(1)|INT|DATE»,', '  BDate    «DATE|CHAR(1)|INT»,', '  «PRIMARY KEY|FOREIGN KEY|UNIQUE» («SSN|Fname|Address»)', '«);|;|)»']} />
          ${kn([['A comma after every line except the last one.', 'فيه comma بعد كل سطر، إلا آخر سطر.'], ['The table must match <b>your</b> schema: same names, same key, one FOREIGN KEY for each arrow.', 'الجدول لازم يطابق الـ schema <b>بتاعتك</b>: نفس الأسامي والـ key، و FOREIGN KEY لكل سهم.']])}`, t('Problems: SQL', 'المسائل: الـ SQL')),
        page(html`${tag('Final 2022/23 second term · 3 marks', 'فاينل 22/23 الترم التاني · 3 درجات')}${h2('With a foreign key', 'ومعاه foreign key')}
          ${p('"Create the course, student, and instructor tables." Here is the instructor.', 'السؤال طلب تلات جداول: المادة والطالب والمدرس. ده جدول المدرس.')}
          <${CodeB} id="sqf" lines=${['CREATE TABLE INSTRUCTOR (', '  ID       INT         NOT NULL,', '  Fname    VARCHAR(15) NOT NULL,', '  Lname    VARCHAR(15) NOT NULL,', '  Phone    «VARCHAR(15)|INT|DATE»,', '  Dept_ID  INT,', '  PRIMARY KEY (ID),', '  «FOREIGN KEY|PRIMARY KEY|UNIQUE» («Dept_ID|ID»)', '    «REFERENCES|FROM|ON» «DEPARTMENT|INSTRUCTOR»(ID)', ');']} />
          ${watch('Create DEPARTMENT <b>first</b>. The phone is text: a number loses the first zero.', 'اعمل جدول DEPARTMENT <b>الأول</b>. والتليفون نص، عشان أول صفر ما يضيعش.')}`),
        page(html`${tag('Finals 24/25, 23/24, 22/23, 21/22', 'فاينل 24/25 و 23/24 و 22/23 و 21/22')}${h2('INSERT a given row', 'ضيف الصف ده')}
          ${p('Final 2021/22: "Add the values (305, nasr-city, 4 abas street) to customer table." CUSTOMER(SSN, Name, Phone, Address) has <b>four</b> columns.', 'فاينل 21/22 طلب إضافة تلات قيم لجدول CUSTOMER، والجدول فيه <b>أربع</b> أعمدة:' + S('CUSTOMER(SSN, Name, Phone, Address)') + S('(305, nasr-city, 4 abas street)'))}
          <${CodeB} id="sqi" lines=${["INSERT «INTO|TABLE|FROM» CUSTOMER", '  «(SSN, Name, Address)|(SSN, Name, Phone)|(Name, SSN)»', "«VALUES|SET|SELECT» ('305',", "        «'nasr-city'|nasr-city»,", "        '4 abas street');"]} />
          ${kn([['Fewer values than columns: name the columns. Phone becomes NULL.', 'القيم أقل من الأعمدة: اكتب أسامي الأعمدة. والـ Phone هتبقى NULL.'],
            ['Text and dates in single quotes: \'ahmed\', \'1980-12-04\'.', 'النص والتاريخ بين single quotes:' + S("'ahmed', '1980-12-04'")],
            ['The paper does not say which value is the name. SSN, Name, Address is our reading.', 'الورقة ما قالتش أنهي قيمة الاسم. الترتيب ده قرايتنا إحنا.']])}`),
        page(html`${tag('Final 2022/23 second term · 3 marks', 'فاينل 22/23 الترم التاني · 3 درجات')}${h2('The three-table SELECT', 'الـ SELECT بتلات جداول')}
          ${p('"Retrieve the name and phone of all instructors who taught "database" course."', S('"Retrieve the name and phone of all instructors who taught "database" course."'))}
          <${CodeB} id="sqj" lines=${['SELECT «Fname, Lname, Phone|COURSE.Name|*»', 'FROM INSTRUCTOR, «TEACHES|ENROLL|STUDENT»,', '     COURSE', 'WHERE INSTRUCTOR.ID', '      = «TEACHES.Inst_ID|COURSE.ID»', '  AND «TEACHES.Course_ID|INSTRUCTOR.ID»', '      = COURSE.ID', "  AND COURSE.Name «= 'database'|= database»;"]} />
          ${kn([['Three tables: <b>two</b> join conditions, then the selection condition.', 'تلات جداول: شرطين ربط <b>وبعدهم</b> شرط الاختيار.'], ['ID and Name exist in several tables, so write the table before them.', 'الـ ID والـ Name موجودين في كذا جدول، فاكتب اسم الجدول قبلهم.']])}`),
        page(html`${tag('Final 2022/23 first term · 6 marks', 'فاينل 22/23 الترم الأول · 6 درجات')}${h2('John Smith, and a new column', 'جون سميث، وعمود جديد')}
          <${Run} id="jo" k="john" ask=${['"Retrieve the birth date and address of the employee(s) whose name is \'John Smith\'." The name is two columns: two conditions.', 'هات تاريخ ميلاد وعنوان John Smith. الاسم عمودين، يبقى شرطين.']} />
          ${p('"Add a new attribute "EMail" to Employee table":', S('"Add a new attribute "EMail" to Employee table"'))}
          <${CodeB} id="sqa" lines=${['«ALTER|UPDATE|INSERT» TABLE EMPLOYEE', '«ADD|SET|VALUES» EMail «VARCHAR(30)|NULL»;']} />
          ${p('The old rows get NULL in the new column.', 'الصفوف القديمة بتاخد NULL في العمود الجديد.')}`),
        page(html`${tag('On the revision sheet, not asked yet', 'في شيت المراجعة ولسه ما جاش')}${h2('UPDATE and DELETE', 'الـ UPDATE والـ DELETE')}
          ${p('Move project 10 to Bellaire and to department 5:', 'انقل مشروع 10 لـ Bellaire ولقسم 5:')}<${Pre} lines=${SQ.upd.q} />
          ${p('Now remove everybody\'s work on project 30:', 'دلوقتي امسح شغل الكل في مشروع 30:')}<${Pre} lines=${SQ.del.q} />
          ${kn([['WORKS_ON had 16 rows. Three were on project 30, so <b>13</b> are left.', 'جدول WORKS_ON كان 16 صف. تلاتة منهم على مشروع 30، فاضل <b>13</b>.'],
            ['Between two changes in SET: a <b>comma</b>, not AND.', 'بين تعديلين في SET نحط <b>comma</b>، مش AND.'],
            ['No WHERE? Then <b>every</b> row is changed or deleted.', 'من غير WHERE؟ يبقى <b>كل</b> الصفوف هتتعدل أو تتمسح.']])}`),

        // GRANT and REVOKE
        page(html`${tag('Finals 2023/24 · 6 marks, 2022/23 first term · 4 marks', 'فاينل 23/24 بـ 6، و 22/23 الترم الأول بـ 4')}${h2('Three users, three commands', 'تلات مستخدمين وتلات أوامر')}
          ${p('X owns the database: insert, delete, select on two tables to Y; Y passes them to Z; X disables insert on Instructor for Z.', 'الـ X المالك بيدي Y تلات صلاحيات على جدولين، والـ Y بيديهم لـ Z، وبعدها X بيلغي insert على Instructor من Z.')}
          <${CodeB} id="gr" lines=${['X:  «GRANT|REVOKE» INSERT, DELETE, SELECT', '    ON Department, Instructor', '    «TO|FROM» Y «WITH GRANT OPTION|CASCADE»;', 'Y:  GRANT INSERT, DELETE, SELECT', '    ON Department, Instructor', '    TO «Z|X»;', 'X:  «REVOKE|GRANT|DELETE» «INSERT|SELECT|DELETE»', '    ON «Instructor|Department»', '    «FROM|TO» Z;']} />
          ${watch('Without <b>WITH GRANT OPTION</b> in the first command, Y may not pass anything to Z.', 'من غير <b>WITH GRANT OPTION</b> في أول أمر، Y ما يقدرش يدي Z أي حاجة.')}`, t('Problems: GRANT and REVOKE', 'المسائل: الـ GRANT والـ REVOKE')),
        page(html`${h2('The small print', 'التفاصيل الصغيرة')}
          ${kn([['After the three commands Z still has DELETE and SELECT on Instructor, and all three privileges on Department.', 'بعد التلات أوامر Z لسه معاه DELETE و SELECT على Instructor، والتلاتة على Department.'],
            ['~‡ In standard SQL a user can revoke only what he granted himself. Z got it from Y, so a real system needs:', '~‡ في الـ SQL القياسي المستخدم بيسحب اللي هو أداه بس. والـ Z واخد من Y، فالنظام الحقيقي محتاج:']])}
          <${Pre} lines=${['REVOKE GRANT OPTION FOR', 'INSERT ON Instructor', 'FROM Y CASCADE;']} />
          ${p('Write the exam\'s form first. Add this as one extra line if you have time.', 'اكتب شكل الامتحان الأول، ولو معاك وقت زوّد ده كسطر إضافي.')}
          ${h2('Our variant', 'مثال من عندنا')}
          ${p('Owner P lets Q read and change CAR and pass that on. Q lets R only read. Then Q takes it back from R.', 'المالك P بيخلي Q يقرا ويعدّل في CAR ويوزّع. والـ Q بيخلي R يقرا بس. وبعدها Q بيسحبها من R.')}
          <${K.Reveal} id="grv" label=${t('Show the three commands', 'ورّيني التلات أوامر')}><${Pre} lines=${['P: GRANT SELECT, UPDATE ON CAR', '   TO Q WITH GRANT OPTION;', 'Q: GRANT SELECT ON CAR TO R;', 'Q: REVOKE SELECT ON CAR FROM R;']} /></${K.Reveal}>`),

        // Java
        page(html`${tag('All 5 finals · 4 to 6 marks', 'الخمس فاينلات · من 4 لـ 6 درجات')}${h2('First the steps', 'الأول الخطوات')}${p('"Steps and codes": put the five steps in order.', 'الورق القديم طالب <b>الخطوات والكود</b>. رتّب الخمس خطوات:')}
          <${Order} id="jst" mix=${[3, 0, 2, 4, 1]} steps=${[
            ['SQL Server: create the database and its tables', 'في الـ SQL Server اعمل الـ database وجداولها'], ['NetBeans: create a new Java project', 'في الـ NetBeans اعمل Java project جديد'], ['Libraries: Add JAR/Folder, sqljdbc4.jar', 'من Libraries ضيف <bdi dir="ltr">sqljdbc4.jar</bdi>'],
            ['New Java Class, named Sql', 'اعمل Java Class اسمه Sql'], ['Write the connection function, call it from main, run: CONNECTED', 'اكتب function الاتصال، وناديها من main، وشغّل: هيطبع CONNECTED']]} />`, t('Problems: the Java question', 'المسائل: سؤال الـ Java')),
        page(html`${tag('Final 2023/24', 'فاينل 23/24')}${h2('Then the code', 'وبعدها الكود')}
          ${p('databaseName="Future", username="test", password="password1"', S('databaseName="Future", username="test", password="password1"'))}
          <${CodeB} id="jv" lines=${['import java.sql.«Connection|Scanner|String»;', 'import java.sql.«DriverManager|Database»;', 'public class Sql {', ' public static Connection con;', ' public static void ConnectToSQL() {', '  «try|if|while» {', '   String url =', '     "«jdbc:sqlserver|http|java:sql»://localhost;"', '     + "«databaseName|username|table»=Future";', '   String username = "test";', '   String password = "password1";']} />
          ${hand('three words change from paper to paper: name, user, password', 'تلات كلمات بس بيتغيروا: الاسم واليوزر والباسورد')}`),
        page(html`${tag('Final 2023/24', 'فاينل 23/24')}${h2('...and its second half', '...ونصه التاني')}
          <${CodeB} id="jv2" lines=${['   con = DriverManager', '     .«getConnection|openConnection|connect»(', '       «url, username, password|username, password»);', '   System.out.println("CONNECTED");', '  } «catch|else|finally» (Exception e) {', '   System.out.println(', '     "ERROR Connection");', '  }', ' }', ' public static void main(', '     String[] args) {', '  «ConnectToSQL|Sql|getConnection»();', ' }', '}']} />
          ${watch('Final 24/25 asked for the <b>code</b> only, the older four for steps and codes.', 'فاينل 24/25 طلب <b>الكود</b> بس، والأربعة اللي قبله الخطوات والكود.')}`),
        page(html`${h2('Five papers, one answer', 'خمس ورقات وإجابة واحدة')}
          <${Data} cols=${['Final', 'databaseName', 'username', 'password']} rows=${[['24/25', 'CS', 'modern', 'academy'], ['23/24', 'Future', 'test', 'password1'], ['22/23 b', 'Company', 'test1', 'test2'], ['22/23 a', 'Market', 'Modern', 'modern22'], ['21/22', 'University', 'Modern', 'Academy']]} />
          ${p('Cover the code. Write it with the University row, then compare with the two pages before.', 'غطّي الكود، واكتبه بصف University، وبعدها قارن بالصفحتين اللي فاتوا.')}
          ${p('To run a statement after connecting:', 'عشان تنفّذ أمر بعد الاتصال:')}
          <${Pre} lines=${['Statement stmt =', '    con.createStatement();', 'stmt.execute(sql);', 'con.close();']} />
          ${hand('copy capital letters exactly: Modern is not modern', 'اكتب الحروف الكبيرة زي ما هي: Modern غير modern')}`),
        // normalization
        page(html`${tag('Finals 22/23 second term, 21/22 · 4 to 5 marks', 'فاينل 22/23 الترم التاني و 21/22 · 4 و 5 درجات')}${h2('Walk one table to 3NF', 'وصّل جدول لحد \u200e3NF')}
          ${p('Employee(SSN, Pno, Name, Dno, Salary, Hours). Key: (SSN, Pno). Everybody in one department has the same salary.', 'الـ key عمودين، وكل اللي في قسم واحد مرتبهم واحد:' + S('Employee(SSN, Pno, Name, Dno, Salary, Hours)') + S('key: (SSN, Pno)'))}
          <${CodeB} id="nfr" lines=${['1NF? all values atomic: «yes|no»', '2NF? Name depends on «SSN|SSN + Pno|Pno»', '     alone, so: «no|yes»', 'split: R1(SSN, Name, Dno, Salary)', '       R2(SSN, Pno, «Hours|Salary|Name»)', 'R1 in 3NF? «Dno → Salary|Name → SSN», so: «no|yes»', 'split: R3(SSN, Name, Dno)', '       R4(«Dno|SSN|Name», Salary)', 'final tables: «R2, R3, R4|R1, R2|R3, R4»']} />
          ${watch('The exam asks "Describe the 1st, 2nd and 3rd Normal Forms". Write the <b>definition</b> and this example for each one.', 'الامتحان بيقول <b>Describe</b>. يعني اكتب <b>التعريف</b> ومعاه المثال ده لكل واحد.')}`, t('Problems: normal forms', 'المسائل: الـ normal forms')),
        page(html`${tag('Our variant', 'مثال من عندنا')}${h2('Now with students', 'دلوقتي بطلبة')}
          ${p('ENROLL(St_ID, Course, St_Name, Dept, Phone, Grade). Key: (St_ID, Course). Phone is the phone of the department.', 'الـ key عمودين، والـ Phone هو تليفون القسم:' + S('ENROLL(St_ID, Course, St_Name, Dept, Phone, Grade)'))}
          <${Data} cols=${['St_ID', 'Course', 'St_Name', 'Dept', 'Phone', 'Grade']} rows=${[[1, 'DB', 'Ali', 'CS', 111, 'A'], [1, 'OOP', 'Ali', 'CS', 111, 'B'], [2, 'DB', 'Mona', 'IS', 222, 'A'], [3, 'DB', 'Nour', 'CS', 111, 'C']]} />
          <${CodeB} id="nfo" lines=${['not 2NF: St_Name depends on', '  «St_ID|St_ID + Course|Course» alone', 'S1(St_ID, St_Name, Dept, Phone)', 'S2(St_ID, Course, «Grade|Phone|Dept»)', 'not 3NF: «Dept → Phone|Phone → St_ID»', 'S3(St_ID, St_Name, «Dept|Phone|Grade»)', 'S4(«Dept|St_ID|Course», Phone)']} />
          ${p('Now 111 is stored once, and joining S2, S3, S4 gives the four rows back.', 'دلوقتي 111 متخزن مرة واحدة، والربط بيرجّع الأربع صفوف.')}`),

        // written questions
        page(html`${tag('Question Two', 'السؤال التاني')}${h2('The written answers', 'الأسئلة المقالي')}
          ${p('Fifteen to thirty marks. The verbs change (describe, state, explain, what are), the answers do not.', 'من 15 لـ 30 درجة. الفعل بيتغير (describe أو state أو explain)، والإجابة زي ما هي.')}
          ${meth('Our recipe for one answer', 'طريقتنا لأي إجابة', [
            ['One line that defines the thing.', 'سطر بيعرّف الحاجة نفسها.'], ['The list, <b>numbered</b>, with its English names.', 'القايمة <b>مترقّمة</b> بالأسامي الإنجليزي.'],
            ['One short sentence beside every name.', 'جملة قصيرة قدام كل اسم.'], ['An example, or a drawing if it is an architecture.', 'مثال، أو رسمة لو السؤال عن architecture.']])}
          <${Talk} who="lens">${X('On the next pages say your points out loud, then uncover ours one by one. The answers are in English, like your paper.', 'في الصفحات الجاية قول نقطك بصوت عالي، وبعدها اكشف بتاعتنا واحدة واحدة. الإجابة عندك هتكتبها بالإنجليزي زي الورقة.')}</${Talk}>`, t('Problems: the written answers', 'المسائل: الأسئلة المقالي')),
        page(html`${h2('Redundancy', 'الـ redundancy')}<${Ans} id="w1" src="Finals 2024/25, 2023/24, 2022/23 first term, 2021/22" q="State the problems of redundancy and the solution." pts=${[
          ['<b>Redundancy</b>: storing the same information in more than one place within a database.', 'الـ <b>redundancy</b>: نفس المعلومة متخزنة في أكتر من مكان في الـ database.'],
          ['<b>Redundant storage</b>: some information is stored repeatedly.', 'الـ <b>redundant storage</b>: معلومات متخزنة كذا مرة.'],
          ['<b>Update anomaly</b>: if one copy is updated, the data is inconsistent unless all copies are updated.', 'الـ <b>update anomaly</b>: لو نسخة اتعدلت والباقي لأ، البيانات تبقى متناقضة.'],
          ['<b>Insertion anomaly</b>: some information cannot be stored unless other information is stored too.', 'الـ <b>insertion anomaly</b>: مش هتعرف تخزن معلومة إلا ومعاها معلومة تانية.'],
          ['<b>Deletion anomaly</b>: deleting some information loses other information as well.', 'الـ <b>deletion anomaly</b>: لما تمسح معلومة تضيع معاها معلومة تانية.'],
          ['<b>Solution: decomposition</b> into smaller relations, guided by the functional dependencies.', '<b>الحل: decomposition</b> لجداول أصغر حسب الـ functional dependencies.'],
          ['Example: Hourly_Emps2(ssn, name, lot, rating, hours_worked) and Wages(rating, hourly_wages).', 'مثال:' + S('Hourly_Emps2(ssn, name, lot, rating, hours_worked)') + S('Wages(rating, hourly_wages)')]]} />`),
        page(html`${h2('Replication', 'الـ replication')}<${Ans} id="w2" src="Finals 2024/25, 2023/24, 2022/23 first term, 2021/22" q="Why using replication and what are the types of updates in replication?" pts=${[
          ['<b>Replication</b>: a copy of a fragment may be maintained at several sites.', 'الـ <b>replication</b>: نسخة من الـ fragment ممكن تتحفظ في كذا موقع.'],
          ['<b>Why</b>: availability and reliability (one site fails, another copy works) and parallelism (faster queries).', '<b>ليه</b>: الـ availability والـ reliability (موقع يقع والنسخة التانية شغالة)، والـ parallelism (الـ queries أسرع).'],
          ['Its price: more overhead on updates.', 'التمن: التعديلات بقت أتقل.'],
          ['<b>Synchronous</b>: all copies are updated <b>before the transaction commits</b>. Always consistent, but expensive.', 'الـ <b>synchronous</b>: كل النسخ تتحدث <b>قبل الـ commit</b>. متطابقة دايمًا بس غالية.'],
          ['<b>Asynchronous</b>: copies are periodically updated; the transaction may commit first. Cheaper.', 'الـ <b>asynchronous</b>: النسخ بتتحدث كل فترة، والـ commit ممكن يسبق. أرخص.'],
          ['Asynchronous kinds: <b>peer-to-peer</b> (several master copies) and <b>primary site</b> (only the primary copy is updateable).', 'والـ asynchronous نوعين: <b>peer-to-peer</b> فيه كذا master copy، و <b>primary site</b> النسخة الأساسية بس بتتعدل.']]} />`),
        page(html`${h2('Security, two different lists', 'الأمان: قايمتين مختلفتين')}<${Ans} id="w3" src="Finals 2024/25, 2022/23 second term, 2021/22" q="Describe the basic concepts to database security." pts=${[
          ['<b>Authentication</b>: a mechanism that determines whether a user is who he or she claims to be.', 'الـ <b>authentication</b>: آلية بتحدد المستخدم هو فعلًا اللي بيقول إنه هو ولا لأ.'],
          ['<b>Authorization</b>: the granting of a right or privilege to access a system or its objects.', 'الـ <b>authorization</b>: إعطاء حق أو صلاحية تخليه يدخل على النظام أو الـ objects بشكل مشروع.'],
          ['<b>Access control</b>: a DBMS mechanism that restricts access to the database as a whole.', 'الـ <b>access control</b>: آلية في الـ DBMS بتقيّد الدخول على الـ database ككل.']]} />
          <${Ans} id="w4" src="Final 2022/23 first term (and a choice in 2024/25)" q="State the main objectives when designing a secure database application." pts=${[
          ['<b>Secrecy</b>: information is closed to unauthorized users.', 'الـ <b>secrecy</b>: المعلومات مقفولة على الغريب.'],
          ['<b>Integrity</b>: only authorized users may modify data.', 'الـ <b>integrity</b>: المصرح له بس يعدّل.'],
          ['<b>Availability</b>: authorized users are not denied access.', 'الـ <b>availability</b>: المصرح له ما يتمنعش.']]} />`),
        page(html`${h2('The design phases', 'مراحل التصميم')}<${Ans} id="w5b" src="Finals 2022/23 (both) · Midterms 2022/23 CS206 A, CS123 B" q="Describe the phases for designing a database." pts=${[
          ['<b>1. Requirements specification and analysis</b>: collect what the users need, data and functional requirements.', 'أول مرحلة <b>requirements specification and analysis</b>: اجمع اللي المستخدمين محتاجينه من بيانات ووظايف.'],
          ['<b>2. Conceptual design</b>: entities, relationships and constraints, no storage details. Result: the ER diagram.', 'تاني مرحلة <b>conceptual design</b>: الـ entities والعلاقات والشروط من غير تفاصيل تخزين. الناتج: الـ ERD.'],
          ['<b>3. Logical design</b>: translate to the data model of the DBMS. Result: the relational schema.', 'تالت مرحلة <b>logical design</b>: حوّل لموديل الـ DBMS. الناتج: الـ relational schema.'],
          ['<b>4. Physical design</b>: storage structures, file organizations and indexes on the target DBMS.', 'رابع مرحلة <b>physical design</b>: شكل التخزين والملفات والـ indexes على الـ DBMS.'],
          ['Draw them as four boxes with arrows down.', 'ارسمهم أربع صناديق وبينهم أسهم لتحت.']]} />`),
        page(html`${h2('Three-tier', 'الـ three-tier')}<${Ans} id="w6" src="Finals 2022/23 first term, 2021/22 · Midterms 2021/22 B, 2020/21 A" q="Describe the Three-Tier Architectures for Web Applications." pts=${[
          ['<b>Presentation layer</b> (client: GUI or Web browser): displays information and allows data entry.', 'الـ <b>presentation layer</b> عند الـ client: بتعرض المعلومات وبتستقبل البيانات.'],
          ['<b>Business logic layer</b> (application or Web server): rules and constraints before data passes up to the user or down to the DBMS.', 'الـ <b>business logic layer</b> على application أو Web server: القواعد والشروط قبل ما البيانات تطلع للمستخدم أو تنزل للـ DBMS.'],
          ['As a Web server it turns query results into dynamic Web pages.', 'ولو Web server بيحوّل نتايج الـ query لصفحات ويب.'],
          ['<b>Database services layer</b> (database server): all data management services.', 'الـ <b>database services layer</b> على الـ database server: كل خدمات إدارة البيانات.'],
          ['Draw three boxes, one under the other, with arrows both ways.', 'ارسم تلات صناديق تحت بعض، وبينهم أسهم في الاتجاهين.']]} />`),
        page(html`${h2('Two-tier, and one machine', 'الـ two-tier، وجهاز واحد')}<${Ans} id="w7" src="Final 2022/23 second term · Midterms 2021/22 A, 2020/21 B" q="Describe the Two-Tier Client/Server Architectures for DBMS." pts=${[
          ['<b>Server</b>: query and transaction functionality (SQL processing).', 'الـ <b>server</b>: الـ queries والـ transactions (شغل الـ SQL).'],
          ['<b>Client</b>: user interface programs and application programs.', 'الـ <b>client</b>: برامج الواجهة وبرامج الـ application.'],
          ['They connect with <b>ODBC</b> (an API to call the DBMS) or <b>JDBC</b> (for Java programs).', 'بيتوصلوا بـ <b>ODBC</b> (واجهة API تنادي الـ DBMS) أو <b>JDBC</b> لبرامج Java.']]} />
          <${Ans} id="w8" src="Midterms 2022/23 CS206 A, CS123 A" q="The Centralized DBMSs Architecture." pts=${[
          ['DBMS, application programs and user interface run on <b>one machine</b>; terminals only display.', 'الـ DBMS والبرامج والواجهة كلهم على <b>جهاز واحد</b>، والـ terminals بتعرض بس.'],
          ['Hardware prices declined, PCs replaced terminals, and client/server appeared.', 'أسعار الأجهزة نزلت، والـ PCs أخدت مكان الـ terminals، فظهر الـ client/server.']]} />`),
        page(html`${h2('Distributed DBMSs: 7 and 7', 'الـ DDBMS: سبعة وسبعة')}${p('Finals 2022/23 first term and 2021/22, 4 marks. Tick only the <b>advantages</b>:', 'فاينل 22/23 الترم الأول و 21/22، بـ 4 درجات. علّم على <b>المميزات</b> بس:')}
          <${Builder} id="w9" items=${[['Organizational structure', D('Organizational structure'), true], ['Shareability and local autonomy', D('Shareability and local autonomy'), true], ['Integrity control', D('Integrity control'), false], ['Improved availability', D('Improved availability'), true], ['Improved reliability', D('Improved reliability'), true], ['Improved performance', D('Improved performance'), true], ['Economics', D('Economics'), true], ['Complexity', D('Complexity'), false], ['Modular growth', D('Modular growth'), true]]} />`),
        page(html`${h2('The other seven, and the cuts', 'السبعة التانيين، والتقسيم')}
          ${p('<b>Disadvantages of DDBMSs</b>: complexity, cost, security, integrity control more difficult, lack of standards, lack of experience, database design more complex.', '<b>عيوب الـ DDBMS</b>:' + S('complexity, cost, security,') + S('integrity control more difficult,') + S('lack of standards, lack of experience,') + S('database design more complex'))}
          <${Ans} id="w10" src="Final 2022/23 second term" q="Describe the types of Data Fragmentation." pts=${[
          ['<b>Vertical</b>: a projection (some attributes). Rebuilt by <b>join</b>. No tuple migration.', 'الـ <b>vertical</b> بيختار أعمدة (projection). بيرجع بالـ <b>join</b>، ومفيش صف بينتقل.'],
          ['<b>Horizontal</b>: a selection (some tuples, by a condition). Rebuilt by <b>union</b>. An update may move a tuple.', 'الـ <b>horizontal</b> بيختار صفوف بشرط (selection). بيرجع بالـ <b>union</b>، والتعديل ممكن ينقل صف.'],
          ['<b>Mixed</b>: a Select-Project query. Rebuilt by union and outer join.', 'الـ <b>mixed</b>: عبارة عن Select-Project query. بيرجع بالـ union والـ outer join.'],
          ['Example, Person(eid, name, city): (eid, name) with (eid, city); or the rows of NYC with the rows of EDI.', 'مثال على Person: عمودين هنا وعمودين هناك، أو صفوف NYC لوحدها وصفوف EDI لوحدها.']]} />`),
        page(html`${h2('Two from Final 2023/24', 'اتنين من فاينل 23/24')}<${Ans} id="w11" src="Final 2023/24 · 6 marks" q="Transaction Isolation & Atomicity Properties" pts=${[
          ['<b>Isolation</b>: each transaction appears to execute alone, although many run at the same time. Two agents never sell one seat twice.', 'الـ <b>isolation</b>: كل transaction كأنها لوحدها مع إن فيه غيرها شغال. يعني نفس الكرسي ما يتباعش مرتين.'],
          ['<b>Atomicity</b>: all the operations are executed or none. A half-done transfer is undone.', 'الـ <b>atomicity</b>: كل العمليات تتنفذ أو ولا واحدة. والتحويل اللي وقف في النص بيرجع.']]} />
          <${Ans} id="w12" src="Final 2023/24 · 6 marks" q="Categories of Data Models" pts=${[
          ['<b>High-level, conceptual</b>: entities, attributes, relationships (ERD).', 'الـ <b>conceptual</b>: الـ entities والـ attributes والعلاقات (ERD).'],
          ['<b>Representational</b>: relational; network and hierarchical (legacy); object.', 'الـ <b>representational</b>: الـ relational، والـ legacy (network و hierarchical)، والـ object.'],
          ['<b>Low-level, physical</b>: record formats, record orderings, access paths such as an index.', 'الـ <b>physical</b>: شكل الـ records وترتيبها والـ access paths زي الـ index.']]} />`),
        page(html`${h2('The DBMS itself', 'الـ DBMS نفسه')}<${Ans} id="w13" src="Midterms 2022/23 CS123 A, 2021/22 A, 2020/21 A" q="The advantages and Disadvantages of Database Management System" pts=${[
          ['Advantages, the doctors\' four: <b>reduction of redundancy, sharing of data, data integrity, data security</b>.', 'المميزات، أربعة الدكاترة:' + S('reduction of redundancy, sharing of data,') + S('data integrity, data security')],
          ['More from the slides: backup and recovery, efficient query processing, multiple user interfaces.', 'زيادة من السلايدز: الـ backup والـ recovery، وسرعة الـ queries، وكذا واجهة.'],
          ['Disadvantages: money for hardware, software and training.', 'العيوب: فلوس للأجهزة والبرامج والتدريب.'],
          ['Regular backups are needed, because a failure can occur at any time.', 'لازم backup بانتظام، لأن العطل ممكن يحصل في أي وقت.'],
          ['If the security system is bypassed, the whole database is open.', 'لو حد عدّى الحماية، الـ database كلها مكشوفة.']]} />
          ${p('In Final 24/25 the advantages were a choice question: "all of the mentioned".', 'في فاينل 24/25 المميزات جت اختياري، والإجابة <bdi dir="ltr">"all of the mentioned"</bdi>.')}`),
        // showdowns
        page(html`<${Fireside} sub=${t('Lecture 10 meets Lecture 11', 'محاضرة 10 قدام محاضرة 11')} />
          <${Chat} names=${['Redundancy', 'Replication']} lines=${(A ? [
            [0, 'إحنا الاتنين نسخ من نفس المعلومة. ليه بيكرهوني أنا؟'], [1, 'عشان إنت غلطة في التصميم. أنا قرار.'],
            [0, 'لما نسخة تتغير لوحدها عندي، بتحصل <b>update anomaly</b>.'], [1, 'وأنا كمان عندي نفس الخطر، بس فيه بروتوكول: synchronous أو asynchronous.'],
            [0, 'علاجي الـ <b>decomposition</b>.'], [1, 'وأنا مكسبي الـ <b>availability</b>: موقع يقع، والتاني يرد.']]
            : [[0, 'We are both copies of the same information. Why do they only hate me?'], [1, 'You are a design mistake. I am a decision.'],
            [0, 'With me, one changed copy means an <b>update anomaly</b>.'], [1, 'I have the same danger, but also a protocol: synchronous or asynchronous.'],
            [0, 'My cure is <b>decomposition</b>.'], [1, 'My reward is <b>availability</b>: one site fails, the other answers.']])} />
          ${hand('"redundancy is desired": false. "why replication": two reasons.', 'جملة redundancy is desired غلط. وسؤال why replication ليه سببين')}`, t('Showdowns', 'المواجهات')),
        page(html`<${Fireside} sub=${t('Lecture 3 meets Lecture 10', 'محاضرة 3 قدام محاضرة 10')} />
          <${Chat} names=${['Foreign key', 'Functional dependency']} lines=${(A ? [
            [0, 'أنا بربط <b>جدولين</b>: قيمة هنا لازم تكون موجودة هناك.'], [1, 'وأنا شغلي جوه <b>جدول واحد</b>: قيمة X بتحدد قيمة Y.'],
            [0, 'أنا بتكتب في CREATE TABLE، وليا سهم في الـ schema.'], [1, 'سهمي معناه بيحدد، مش بيشاور على.'],
            [0, 'لو اتكسرت يبقى <b>referential integrity</b>.'], [1, 'ولو أنا في مكان غلط الجدول مش \u200e2NF أو مش \u200e3NF.']]
            : [[0, 'I link <b>two tables</b>: a value here must exist there.'], [1, 'I live inside <b>one table</b>: the value of X determines the value of Y.'],
            [0, 'I am written in CREATE TABLE and I have an arrow in the schema.'], [1, 'My arrow means "determines", not "refers to".'],
            [0, 'Break me and <b>referential integrity</b> is broken.'], [1, 'Put me in the wrong place and the table is not in 2NF or 3NF.']])} />
          ${hand('two arrows, two meanings', 'سهمين، ومعنيين مختلفين')}`),
        page(html`${h2('Who am I?', 'أنا مين؟')}${p('Seven voices from seven lectures.', 'سبع أصوات من سبع محاضرات.')}
          <${Match} id="who" left=${['Meta-data', 'JDBC', 'Weak entity', 'DISTINCT', 'Authorization', 'Atomic', 'Two-phase commit']}
            right=${L([['I keep one copy of identical tuples', 'أنا بسيب نسخة واحدة من المتكرر'], ['I describe the database, from the catalog', 'أنا وصف الـ database، وساكن في الـ catalog'], ['I grant a right', 'أنا بدّي حق أو صلاحية'], ['Without my owner nobody knows me', 'من غير الـ owner محدش يعرفني'], ['Everybody agrees, then we commit', 'الكل يوافق وبعدها commit'], ['I carry Java to the data', 'أنا بوصّل Java للبيانات'], ['I cannot be divided', 'أنا ما بتقسمش']])} answer=${[1, 5, 3, 0, 2, 6, 4]} />`),

        // the exam corner: the choices and statements of the Final 2024/25, then lecture and lab questions
        page(html`${tag('Exam corner · Lectures 1 and 3', 'ركن الامتحان · محاضرة 1 و 3')}${mq('x1', /Database systems Protection includes/)}${mq('l3a', /multiple tables that are linked/)}`, t('The exam corner', 'ركن الامتحان')),
        page(html`${tag('Exam corner · Lecture 1', 'ركن الامتحان · محاضرة 1')}${mq('x2', /^Phases for designing a database/)}${mq('x3', /^Advantages of Using the DBMS/)}`),
        page(html`${tag('Exam corner · Lectures 3 and 6', 'ركن الامتحان · محاضرة 3 و 6')}${mq('x4', /^A domain is ______/)}${mq('x5', /clause retains only one copy/)}`),
        page(html`${tag('Exam corner · Lecture 4', 'ركن الامتحان · محاضرة 4')}${mq('x6', /binary many to many/)}`),
        page(html`${tag('Exam corner · Lecture 9', 'ركن الامتحان · محاضرة 9')}${mq('x7', /The main objectives when designing/)}`),
        page(html`${tag('Exam corner · Lecture 10', 'ركن الامتحان · محاضرة 10')}${mq('x8', /key AB\. Which set of FDs makes R in 1NF but not/)}`),
        page(html`${tag('Exam corner · true or false', 'ركن الامتحان · صح وغلط')}${p('Final 2024/25, as printed.', 'فاينل 24/25، الجمل زي ما اتطبعت.')}<${TFq} id="xt1" items=${TF.slice(0, 4)} />`),
        page(html`${tag('Exam corner · statements 5 to 7', 'ركن الامتحان · من 5 لـ 7')}<${TFq} id="xt2" items=${TF.slice(4, 7)} />`),
        page(html`${tag('Exam corner · statements 8 to 10', 'ركن الامتحان · من 8 لـ 10')}<${TFq} id="xt3" items=${TF.slice(7)} />`),

        // the mock
        page(html`${tag('Mock final · ours', 'امتحان تجريبي من عندنا')}${h2('Two hours, sixty marks', 'ساعتين وستين درجة')}
          ${p('New questions in the shape of the Final 2024/25. Take paper, put the phone down after each page, check at the end.', 'أسئلة جديدة بشكل فاينل 24/25. هات ورق، واقفل الموبايل بعد كل صفحة، وصحّح في الآخر.')}
          <div className="hf-dbF-ask" dir="ltr"><p className="s">Question One · 25 marks</p><p className="q">A car repair company has WORKSHOPS. Each has a unique Code, a Name and a City. Each workshop has one or more BAYS; the Bay_No is unique only among the bays of the same workshop; a bay has a Type. Each MECHANIC has a unique ID, a first and a last name, and works in exactly one workshop; a workshop has one or more mechanics. Each CUSTOMER has an SSN (unique), a Name and several Phones, and owns zero or more CARS. Each car has a unique Plate_No, a Model and a Color, and belongs to exactly one customer. A mechanic can repair any number of cars and a car can be repaired by many mechanics; keep the Hours of each mechanic on each car.</p></div>
          ${p('(a) ER diagram, 12. (b) Referential constraints schema, 7.', 'المطلوب: الـ ERD بـ 12، والـ schema بـ 7.')}`, t('The full mock', 'الامتحان التجريبي')),
        page(html`${tag('Mock · Question One, SQL', 'التجريبي · السؤال الأول، SQL')}
          <div className="hf-dbF-ask" dir="ltr"><p className="s">(c) 6 marks, 2 each</p><p className="q">1. Create the car table.<br/>2. Retrieve the first and last names of the mechanics who work in a workshop in Maadi.<br/>3. Add the values (305, Mona Adel) to the customer table.</p></div>
          <div className="hf-dbF-ask" dir="ltr"><p className="s">Question Two · answer three questions only · 15 marks, 5 each</p><p className="q">1. Describe the Three-Tier Architectures for Web Applications.<br/>2. Describe the 1st, 2nd and 3rd Normal Forms.<br/>3. Three users P, Q and R. P owns the database and gives Q select and update on Car and Customer. Q passes them to R. P disables update on Car from R.<br/>4. Write code using Java to connect to SQL Database where databaseName="Garage", username="admin1", password="pass99".</p></div>
          ${hand('about 80 minutes for these two questions', 'حوالي 80 دقيقة للسؤالين دول')}`),
        page(html`${tag('Mock · Question Three, part one', 'التجريبي · السؤال التالت، الجزء الأول')}<${MCs} id="mk1" items=${[
          ['A key with an attribute that could be removed and it stays unique is only a:', ['candidate key', 'superkey', 'foreign key', 'partial key'], 1, 'A key must be minimal. With extras it is only a superkey.', 'الـ key لازم يكون minimal، ولو فيه زيادة يبقى superkey بس.'],
          ['The ER diagram is the result of the:', ['physical design', 'logical design', 'conceptual design', 'requirements analysis'], 2, 'Conceptual design gives the ER diagram, logical design the tables.', 'الـ conceptual ناتجه الـ ERD، والـ logical ناتجه الجداول.'],
          ['A 1:N relationship is mapped to:', ['a foreign key on the N side', 'a foreign key on the 1 side', 'a table with both keys', 'a multivalued attribute'], 0, 'Only M:N needs its own table.', 'اللي محتاج جدول لوحده هو <bdi dir="ltr">M:N</bdi> بس.'],
          ['Deleting a tuple can break only:', ['entity integrity', 'the key constraint', 'the domain constraint', 'referential integrity'], 3, 'Other tuples may still refer to the deleted one.', 'ممكن صفوف تانية لسه بتشاور على الصف اللي اتمسح.']]} />`),
        page(html`${tag('Mock · part one, continued', 'التجريبي · باقي الجزء الأول')}<${MCs} id="mk2" items=${[
          ['To add a column to a table that exists, use:', ['INSERT INTO', 'UPDATE', 'ALTER TABLE', 'CREATE TABLE'], 2, 'A column is structure: ALTER TABLE ... ADD.', 'العمود جزء من الشكل، يبقى ALTER TABLE.'],
          ['Which method returns a ResultSet?', ['executeQuery', 'executeUpdate', 'getConnection', 'close'], 0, 'executeUpdate returns the number of affected rows.', 'الـ executeUpdate بترجّع عدد الصفوف بس.'],
          ['In two-tier, the application programs run on the:', ['database server', 'Web server', 'terminal', 'client'], 3, 'The server handles queries and transactions.', 'الـ server شغله الـ queries والـ transactions.']]} />`),
        page(html`${tag('Mock · part one, the last three', 'التجريبي · آخر تلاتة')}<${MCs} id="mk3" items=${[
          ['A horizontal fragmentation is rebuilt by:', ['join', 'union', 'projection', 'decomposition'], 1, 'Rows go back together with union; join is for vertical.', 'الصفوف بترجع بالـ union، والـ join للـ vertical.'],
          ['R(A, B, C) with key A and B → C is in:', ['3NF', '2NF but not 3NF', '1NF but not 2NF', 'no normal form'], 1, 'A key of one attribute gives 2NF at once; B → C breaks 3NF.', 'الـ key عمود واحد يبقى \u200e2NF على طول، والـ B بيحدد C فمش \u200e3NF.'],
          ['WITH GRANT OPTION lets the receiver:', ['own the table', 'revoke from the owner', 'pass the privilege on', 'create accounts'], 2, 'It is needed in the three-users question.', 'لازم تتكتب في سؤال التلات مستخدمين.']]} />
          ${grow()}${hand('ten marks so far, one minute each', 'كده عشر درجات، دقيقة لكل واحدة')}`),
        page(html`${tag('Mock · Question Three, part two', 'التجريبي · السؤال التالت، الجزء التاني')}<${TFq} id="mk4" items=${[
          ['A weak entity has a key of its own.', false, 'Only a partial key.', 'عنده partial key بس.'], ['A foreign key value may be NULL.', true, 'Or it matches a primary key value.', 'أو تساوي قيمة primary key.'],
          ['A database schema changes with every update.', false, 'The state changes.', 'اللي بيتغير الـ state.'], ['Asynchronous replication may commit before all copies change.', true, 'Copies are updated periodically.', 'النسخ بتتحدث كل فترة.'],
          ['DELETE without WHERE removes the table itself.', false, 'Only its rows; DROP TABLE removes it.', 'الصفوف بس، والـ DROP TABLE بيشيله.']].map(x => [x[0], S(x[0]), x[1], x[2], x[3]])} />`),
        page(html`${tag('Mock · part two, continued', 'التجريبي · باقي الجزء التاني')}<${TFq} id="mk5" items=${[
          ['A relation in 3NF is also in 2NF.', true, '3NF includes the FFD condition.', 'شرط الـ FFD جزء من \u200e3NF.'], ['Authentication gives a user a privilege.', false, 'That is authorization.', 'ده الـ authorization.'],
          ['The number of attributes of a relation is its degree.', true, 'Not the number of tuples.', 'مش عدد الصفوف.'], ['Mixed fragmentation uses selection and projection.', true, 'A Select-Project query.', 'عبارة عن Select-Project query.'],
          ['In a centralized DBMS the client runs the application programs.', false, 'Everything runs on one machine.', 'كل حاجة على جهاز واحد.']].map(x => [x[0], S(x[0]), x[1], x[2], x[3]])} />`),
        page(html`${tag('Mock answer · 1a, entities', 'إجابة التجريبي · 1a الـ entities')}${h2('Five entity types', 'خمس entities')}
          <${Ents} items=${[['WORKSHOP', 'Code*,Name,City'], ['BAY', 'Bay_No~,Type', 1], ['MECHANIC', 'ID*,Fname,Lname'], ['CUSTOMER', 'SSN*,Name,Phones+'], ['CAR', 'Plate_No*,Model,Color']]} />
          ${kn([['BAY is <b>weak</b>: its number is unique only inside one workshop. Draw it as a double rectangle.', 'الـ BAY كيان <b>weak</b>: رقمه مميز جوه نفس الورشة بس. ارسمه مستطيل مزدوج.'],
            ['Phones is <b>multivalued</b>: a double oval. Fname and Lname are the parts of a composite Name.', 'الـ Phones <b>multivalued</b>: بيضاوي مزدوج. والـ Fname والـ Lname أجزاء الاسم الـ composite.']])}
          ${hand('solid underline = key, dashed underline = partial key', 'خط كامل يعني key، وخط متقطع يعني partial key')}`, t('Mock: the answers', 'التجريبي: الإجابات')),
        page(html`${tag('Mock answer · 1a, relationships', 'إجابة التجريبي · 1a العلاقات')}${h2('Four relationships', 'أربع علاقات')}
          <${Rel} r=${['WORKSHOP', '1', 1, 'HAS', 1, 'N', 'BAY', 1]} />${p('One or more bays: WORKSHOP is total. A bay needs its workshop.', 'ورشة ليها bay واحد على الأقل: يبقى WORKSHOP اشتراكها total. والـ bay محتاج ورشته.')}
          <${Rel} r=${['WORKSHOP', '1', 1, 'WORKS_IN', 1, 'N', 'MECHANIC']} />${p('Exactly one workshop; one or more mechanics.', 'الميكانيكي في ورشة واحدة بالظبط، والورشة فيها ميكانيكي على الأقل.')}
          <${Rel} r=${['CUSTOMER', '1', 0, 'OWNS', 1, 'N', 'CAR']} />${p('Zero or more cars: CUSTOMER is partial.', 'العميل ممكن مالوش عربية: يبقى CUSTOMER اشتراكه partial.')}
          <${Rel} r=${['MECHANIC', 'M', 0, 'REPAIRS', 0, 'N', 'CAR', 0, 'Hours']} />${p('Any number on both sides. Hours is on the diamond.', 'أي عدد في الناحيتين، والـ Hours على المعيّن.')}`),
        page(html`${tag('Mock answer · 1b', 'إجابة التجريبي · 1b')}${p('5 + 1 + 1 = <b>7</b> tables, 6 arrows. Shaded = foreign key.', 'خمسة وواحد وواحد يبقى <b>7</b> جداول، و 6 أسهم. والمظلل foreign key.')}
          <${Tabs} items=${[['WORKSHOP', 'Code*,Name,City'], ['BAY', 'W_Code*>,Bay_No*,Type', 'W_Code → WORKSHOP(Code)'], ['MECHANIC', 'ID*,Fname,Lname,W_Code>', 'W_Code → WORKSHOP(Code)'], ['CUSTOMER', 'SSN*,Name'], ['CUST_PHONE', 'SSN*>,Phone*', 'SSN → CUSTOMER(SSN)'], ['CAR', 'Plate_No*,Model,Color,Owner_SSN>', 'Owner_SSN → CUSTOMER(SSN)'], ['REPAIRS', 'Mech_ID*>,Plate_No*>,Hours', 'Mech_ID → MECHANIC, Plate_No → CAR']]} />`),
        page(html`${tag('Mock answer · 1c', 'إجابة التجريبي · 1c')}<${Pre} lines=${['CREATE TABLE CAR (', '  Plate_No   VARCHAR(10) NOT NULL,', '  Model      VARCHAR(20),', '  Color      VARCHAR(15),', '  Owner_SSN  CHAR(9) NOT NULL,', '  PRIMARY KEY (Plate_No),', '  FOREIGN KEY (Owner_SSN)', '    REFERENCES CUSTOMER(SSN)', ');']} />
          <${Pre} lines=${SQ.mock.q} />
          <${Pre} lines=${['INSERT INTO CUSTOMER (SSN, Name)', "VALUES ('305', 'Mona Adel');"]} />
          ${p('Two marks each: one for the shape, one for keys, quotes and the join condition. That split is ours.', 'كل أمر بدرجتين: درجة للشكل، ودرجة للـ keys والـ quotes وشرط الربط. والتقسيم ده من عندنا.')}`),
        page(html`${tag('Mock answer · Question Two', 'إجابة التجريبي · السؤال التاني')}
          ${p('<b>1.</b> Presentation, business logic, database services: one sentence each and the drawing. <b>2.</b> Atomic; FFD on the key; FFD and mutually independent, each with the Employee example.', '<b>أول سؤال</b>: التلات طبقات بجملة لكل واحدة ومعاهم الرسمة. <b>وتاني سؤال</b>: تعريف \u200e1NF و \u200e2NF و \u200e3NF ومثال Employee لكل واحد.')}
          ${p('<b>3.</b> The three commands:', '<b>تالت سؤال</b>: التلات أوامر:')}
          <${Pre} lines=${['P: GRANT SELECT, UPDATE', '   ON Car, Customer', '   TO Q WITH GRANT OPTION;', 'Q: GRANT SELECT, UPDATE', '   ON Car, Customer TO R;', 'P: REVOKE UPDATE ON Car FROM R;']} />
          ${p('<b>4.</b> The usual code. Only these lines change:', '<b>رابع سؤال</b>: نفس الكود، والسطور دي بس اللي بتتغير:')}
          <${Pre} lines=${['String url =', '  "jdbc:sqlserver://localhost;"', '  + "databaseName=Garage";', 'String username = "admin1";', 'String password = "pass99";']} />
          ${p('Two marks lost on one topic? Go back to its page.', 'ضاع منك درجتين في موضوع؟ ارجع لصفحته.')}`),

        // exam day
        page(html`${h2('Exam day: 120 minutes', 'يوم الامتحان: 120 دقيقة')}${p('Our plan, for the shape of the Final 2024/25.', 'خطة من عندنا، على شكل فاينل 24/25.')}
          ${plan([
            ["5'", 'Read all. Underline "unique", "exactly one", "several" in the story.', 'اقرا الورقة، وحط خط تحت unique و several و exactly one في القصة.'],
            ["50'", 'Question One: diagram 25, schema 15, SQL 10.', 'السؤال الأول: الرسمة 25، والـ schema 15، والـ SQL 10.'],
            ["30'", 'Question Two: ten minutes for each answer.', 'السؤال التاني: 10 دقايق لكل إجابة.'],
            ["20'", 'Question Three: one minute for each item.', 'السؤال التالت: دقيقة لكل جملة.'],
            ["15'", 'Check: keys underlined, arrows, quotes, semicolons.', 'راجع: الخطوط تحت الـ keys، والأسهم، والـ quotes، والـ semicolons.']])}
          ${p('No Question Three on your paper? Its time goes to Question Two.', 'مفيش سؤال تالت في ورقتك؟ وقته يروح للسؤال التاني.')}
          ${watch('Answer <b>only the number asked</b>: "five questions only" means a sixth answer is time you could give to the diagram.', 'جاوب <b>العدد المطلوب بس</b>: لو قال خمسة، السادس وقت كان أولى بالرسمة.')}`, t('Exam day', 'يوم الامتحان')),
        page(html`<${Bullets} items=${L([
          ['Question One: ER diagram, schema, SQL. In all 13 papers.', 'السؤال الأول: الـ ERD والـ schema والـ SQL. في الـ 13 ورقة.'],
          ['The number goes beside the other entity, the double line beside the one that must take part.', 'الرقم عند الناحية التانية، والخط المزدوج جنب اللي لازم يشترك.'],
          ['"Unique among the same owner" = weak entity.', 'مميز جوه نفس الـ owner بس يبقى weak.'],
          ['1:N: foreign key on N. M:N: a table with both keys. Multivalued: a table, both columns the key.', 'في <bdi dir="ltr">1:N</bdi> الـ foreign key ناحية N. وفي <bdi dir="ltr">M:N</bdi> جدول بالاتنين. والـ multivalued جدول والـ key العمودين.'],
          ['CREATE: columns, PRIMARY KEY, FOREIGN KEY ... REFERENCES.', 'أمر CREATE: الأعمدة، وبعدها الـ PRIMARY KEY، وبعدها الـ FOREIGN KEY.'],
          ['New attribute = ALTER. New values = INSERT.', 'عمود جديد يبقى ALTER، وقيم جديدة يبقى INSERT.'],
          ['n tables in FROM = n - 1 join conditions.', 'لو <bdi dir="ltr">n</bdi> جداول يبقى <bdi dir="ltr">n - 1</bdi> شرط ربط.'],
          ['GRANT ... TO ... WITH GRANT OPTION. REVOKE ... FROM.', 'الـ GRANT معاه TO، والـ REVOKE معاه FROM، وماتنساش WITH GRANT OPTION.'],
          ['Java: url, username, password, DriverManager.getConnection.', 'الـ Java: الـ url واليوزر والباسورد، وبعدها <code>getConnection</code>.']])} />`, t('Bullet points', 'الخلاصة')),
        page(html`<${Bullets} items=${L([
          ['Phases: requirements, conceptual, logical, physical.', 'المراحل: المتطلبات، وبعدها conceptual، وبعدها logical، وبعدها physical.'],
          ['Redundancy: storage, update, insertion, deletion. Solution: decomposition.', 'الـ redundancy: مساحة، وتلات anomalies: تعديل وإضافة ومسح. والحل decomposition.'],
          ['1NF atomic. 2NF FFD on the key. 3NF also mutually independent.', 'الـ \u200e1NF atomic، والـ \u200e2NF كمان FFD، والـ \u200e3NF كمان مستقلة.'],
          ['Concepts: authentication, authorization, access control.', 'المفاهيم: الـ authentication والـ authorization والـ access control.'],
          ['Objectives: secrecy, integrity, availability.', 'الأهداف: الـ secrecy والـ integrity والـ availability.'],
          ['Replication: synchronous before the commit; asynchronous: peer-to-peer or primary site.', 'الـ synchronous قبل الـ commit، والـ asynchronous نوعين: peer-to-peer و primary site.'],
          ['Fragments: vertical join, horizontal union, mixed both.', 'الـ vertical يرجع بـ join، والـ horizontal بـ union، والـ mixed بالاتنين.'],
          ['Three-tier: presentation, business logic, database services.', 'الـ three-tier: عرض، وشغل، وداتا.'],
          ['Isolation: as if alone. Atomicity: all or none.', 'الـ isolation كأنها لوحدها، والـ atomicity الكل أو ولا حاجة.']])} />`),
        page(html`<div className="hf-end hf-in"><${H1}>${t('Commit;', 'اعمل commit وروح')}</${H1}>
          ${hand('close the book and draw the bank from memory', 'اقفل الكتاب، وارسم البنك من دماغك')}
          <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: ALL, only: 'prof', t: Date.now() } }}>${t("All the doctors' questions", 'كل أسئلة الدكاترة')}</${Go}>
          <${Go} to=${{ mode: 'quiz', quizPreset: { lecs: ALL, mock: 40, t: Date.now() } }}>${t('A timed mock final', 'فاينل تجريبي بالوقت')}</${Go}>
          <${Go} to=${{ mode: 'papers' }}>${t('The past papers', 'الامتحانات اللي فاتت')}</${Go}>
          <${Go} to=${{ mode: 'read', lec: 'fin', anchor: null }}>${t('The final summary', 'ملخص الفاينل')}</${Go}>
          <${Talk} who="table">${X('Same questions next time? I am keeping <b>one</b> copy of them.', 'نفس الأسئلة المرة الجاية؟ أنا محتفظ منها بنسخة <b>واحدة</b> بس.')}</${Talk}></div>`, t('The end', 'النهاية'))
      ];
    }
  };
})();
