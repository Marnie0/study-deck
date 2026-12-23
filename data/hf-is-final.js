// Head First final revision for Introduction to Information Systems (built on hf.js), English + Egyptian Arabic, same pages in both.
// The whole course in one book, built around what the finals ask: a self-rating, an animated course map, the anatomy of the five
// finals and six midterms, a hot list counted from them by script, every lecture in a few dense pages, the written questions of
// the past papers with what to write point by point (hidden until the reader tries), cross-lecture showdowns, an exam corner,
// an exam-day plan and the bullet points. Every fact comes from the lecture notes and the worked answers of the past papers;
// ‡ marks what is not in the course files; our examples, memory tricks and advice are marked as ours.
(function () {
  const H = window.HF; H.chapters.is = H.chapters.is || {};
  const { html } = H.K; const { useState, useEffect } = React; const calm = H.K.calm;
  const useAr = () => H.K.useKit().lang === 'ar';
  const T = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;
  const tt = (ar, en, a) => ar ? a : en;

  if (!document.getElementById('hf-css-isF')) {
    const s = document.createElement('style'); s.id = 'hf-css-isF';
    s.textContent = `
.hfb{ --isF-1:#2563EB; --isF-2:#7C3AED; --isF-3:#0E8F62; --isF-4:#C26A06; }
@media (prefers-color-scheme: dark){ :root:not([data-theme="light"]) .hfb{ --isF-1:#82A8FF; --isF-2:#BC9BF7; --isF-3:#55D3A6; --isF-4:#F5B358; } }
:root[data-theme="dark"] .hfb{ --isF-1:#82A8FF; --isF-2:#BC9BF7; --isF-3:#55D3A6; --isF-4:#F5B358; }
.hfb .hf-isF-tag{ align-self:flex-start; display:inline-block; font:700 13px/1 var(--body); text-transform:uppercase; letter-spacing:.05em; color:var(--hf-k); border:1.5px solid var(--hf-k); border-radius:99px; padding:4px 9px; }
.hfb .hf-isF-tag.red{ color:var(--hf-red); border-color:var(--hf-red); }
.hfb .hf-isF-src{ font:700 13px/1.2 var(--body); color:var(--graphite); margin:0; }
.hfb .hf-isF-rd{ display:grid; gap:2px; }
.hfb .hf-isF-rd .rw{ display:grid; grid-template-columns:24px 1fr auto; gap:7px; align-items:center; padding:1px 0; border-bottom:1px dotted var(--faint); }
.hfb .hf-isF-n{ width:23px; height:23px; border-radius:50%; display:inline-grid; place-items:center; font:800 13px/1 var(--body); color:var(--paper); flex:none; }
.hfb .hf-isF-g1{ background:var(--isF-1); } .hfb .hf-isF-g2{ background:var(--isF-2); } .hfb .hf-isF-g3{ background:var(--isF-3); } .hfb .hf-isF-g4{ background:var(--isF-4); }
.hfb .hf-isF-rd .nm{ font:600 13.5px/1.2 var(--body); color:var(--ink); }
.hfb .hf-isF-rd .bt{ display:flex; gap:3px; }
.hfb .hf-isF-rd .bt button{ font:700 13px/1 var(--body); height:24px; padding:0 7px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-isF-rd .bt button.k0[aria-pressed="true"]{ background:var(--hf-red); border-color:var(--hf-red); color:var(--paper); }
.hfb .hf-isF-rd .bt button.k1[aria-pressed="true"]{ background:var(--isF-4); border-color:var(--isF-4); color:var(--paper); }
.hfb .hf-isF-rd .bt button.k2[aria-pressed="true"]{ background:var(--ok); border-color:var(--ok); color:var(--paper); }
.hfb .hf-isF-steps{ display:grid; gap:4px; }
.hfb .hf-isF-steps p{ margin:0; display:grid; grid-template-columns:22px 1fr; gap:7px; font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-isF-steps p > b:first-child{ font:800 15px/1.2 var(--body); color:var(--hf-k); }
.hfb .hf-isF-map{ position:relative; height:226px; }
.hfb .hf-isF-map svg{ position:absolute; left:0; top:0; width:100%; height:100%; overflow:visible; }
.hfb .hf-isF-stop{ position:absolute; transform:translateX(-50%); width:80px; display:flex; flex-direction:column; align-items:center; gap:3px; background:none; border:0; padding:0; cursor:pointer; color:var(--ink); }
.hfb .hf-isF-stop .hf-isF-n{ width:31px; height:31px; font-size:14.5px; border:3px solid var(--paper); box-shadow:0 0 0 2px var(--hf-line); transition:transform .25s; }
.hfb .hf-isF-stop.on .hf-isF-n{ transform:scale(1.2); box-shadow:0 0 0 3px var(--hf-line); }
.hfb .hf-isF-stop.on.pulse .hf-isF-n{ animation:hf-isF-pulse 1.3s ease-in-out infinite; }
@keyframes hf-isF-pulse{ 50%{ box-shadow:0 0 0 7px color-mix(in srgb, var(--hf-k) 25%, transparent); } }
.hfb .hf-isF-stop > span:last-child{ font:600 13px/1.12 var(--body); text-align:center; }
.hfb .hf-isF-stop.on > span:last-child{ font-weight:800; }
.hfb .hf-isF-card{ border:2px solid var(--hf-line); border-radius:9px; padding:8px 10px; height:158px; overflow:hidden; background:var(--paper); box-shadow:4px 4px 0 var(--hf-grey2); }
.hfb .hf-isF-card .hd{ display:flex; align-items:center; gap:7px; margin:0 0 4px; font:800 15px/1.15 var(--body); color:var(--ink); }
.hfb .hf-isF-card .lb{ font:700 13px/1.2 var(--body); text-transform:uppercase; letter-spacing:.05em; color:var(--graphite); margin:0; }
.hfb .hf-isF-card .tx{ font-size:14px; line-height:1.33; margin:2px 0 0; color:var(--ink); }
.hfb .hf-isF-card .pp{ font:700 13px/1.2 var(--body); color:var(--hf-k); margin:4px 0 0; }
.hfb .hf-isF-legend{ display:flex; flex-wrap:wrap; gap:4px 10px; }
.hfb .hf-isF-legend span{ display:inline-flex; align-items:center; gap:5px; font:600 13px/1.1 var(--body); color:var(--ink); }
.hfb .hf-isF-legend i{ width:11px; height:11px; border-radius:50%; display:inline-block; }
.hfb .hf-isF-tabs{ display:flex; gap:4px; flex-wrap:wrap; }
.hfb .hf-isF-tabs button{ flex:1 1 0; min-width:0; min-height:32px; padding:3px 6px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); font:700 13px/1.1 var(--body); cursor:pointer; }
.hfb .hf-isF-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-isF-tabs button.dn{ border-color:var(--ok); }
.hfb .hf-isF-bar{ display:flex; height:30px; border:2px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-isF-bar span{ display:grid; place-items:center; font:800 13px/1 var(--body); color:var(--paper); border-left:2px solid var(--paper); white-space:nowrap; overflow:hidden; }
.hfb .hf-isF-bar span:first-child{ border-left:0; }
.hfb .hf-isF-qs{ display:grid; gap:5px; }
.hfb .hf-isF-qs > div{ display:grid; grid-template-columns:50px 1fr; gap:8px; align-items:start; border-bottom:1px dotted var(--faint); padding-bottom:4px; }
.hfb .hf-isF-qs b.q{ font:800 14px/1.2 var(--body); color:var(--hf-k); }
.hfb .hf-isF-qs p{ margin:0; font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-isF-qs p small{ display:block; font-size:13px; color:var(--graphite); line-height:1.3; }
.hfb .hf-isF-hot{ display:grid; gap:3px; }
.hfb .hf-isF-hot > div{ display:grid; grid-template-columns:18px 1fr 118px; gap:6px; align-items:center; }
.hfb .hf-isF-hot .r{ font:800 13px/1 var(--body); color:var(--graphite); text-align:center; }
.hfb .hf-isF-hot .nm{ font:600 13.5px/1.15 var(--body); color:var(--ink); }
.hfb .hf-isF-hot .nm small{ font:600 13px/1 var(--body); color:var(--graphite); margin-left:4px; }
.hfb .hf-isF-hot .bx{ display:flex; align-items:center; gap:4px; }
.hfb .hf-isF-hot .tr{ flex:none; width:70px; height:13px; background:var(--hf-grey2); border-radius:3px; display:flex; overflow:hidden; }
.hfb .hf-isF-hot .tr i{ display:block; height:100%; transform-origin:0 50%; animation:hf-isF-grow .8s cubic-bezier(.2,.7,.2,1) both; }
@keyframes hf-isF-grow{ from{ transform:scaleX(0); } }
.hfb .hf-isF-hot .v{ font:800 13px/1 var(--body); color:var(--ink); min-width:18px; }
.hfb .hf-isF-hot .m{ font:600 13px/1 var(--body); color:var(--graphite); white-space:nowrap; }
.hfb .hf-isF-hot .sep{ grid-column:1 / -1; border-top:1.5px dashed var(--faint); margin:2px 0; height:0; }
.hfb .hf-isF-c24{ background:var(--isF-1); } .hfb .hf-isF-c25{ background:var(--isF-4); }
.hfb .hf-isF-kn{ display:grid; gap:4px; }
.hfb .hf-isF-kn p{ margin:0; font-size:14px; line-height:1.31; color:var(--ink); padding:3px 0 3px 9px; border-left:3px solid var(--hf-k); }
.hfb .hf-isF-kn p b{ font-weight:700; }
.hfb .hf-isF-kn p.ly{ border-left-style:dashed; }
.hfb .hf-isF-two{ display:grid; grid-template-columns:1fr 1fr; gap:6px; }
.hfb .hf-isF-two > div{ border:1.5px solid var(--hf-line); border-radius:7px; padding:6px 8px; background:var(--paper); }
.hfb .hf-isF-two h5{ margin:0 0 3px; font:800 14.5px/1.15 var(--body); color:var(--hf-k); }
.hfb .hf-isF-two p{ margin:0; font-size:13.5px; line-height:1.3; color:var(--ink); }
.hfb .hf-isF-flow{ display:flex; flex-wrap:wrap; align-items:center; gap:3px 4px; }
.hfb .hf-isF-flow b{ font:700 13px/1.15 var(--body); border:1.5px solid var(--hf-line); border-radius:99px; padding:3px 8px; background:var(--paper); color:var(--ink); }
.hfb .hf-isF-flow i{ font-style:normal; font:800 13px/1 var(--body); color:var(--hf-k); }
.hfb .hf-isF-flow em{ font:700 13px/1.15 var(--body); font-style:normal; color:var(--graphite); margin-right:2px; }
.hfb .hf-isF-stat{ display:grid; grid-template-columns:repeat(3, 1fr); gap:6px; }
.hfb .hf-isF-stat > div{ border:2px solid var(--hf-line); border-radius:8px; padding:5px 6px; text-align:center; background:var(--paper); }
.hfb .hf-isF-stat b{ display:block; font:800 22px/1.05 var(--body); color:var(--hf-k); }
.hfb .hf-isF-stat span{ display:block; font-size:13px; line-height:1.22; color:var(--ink); margin-top:2px; }
.hfb .hf-isF-tf{ display:grid; grid-template-columns:70px 1fr 1fr; border:2px solid var(--hf-line); border-radius:7px; overflow:hidden; }
.hfb .hf-isF-tf > span{ padding:4px 6px; font:800 13px/1.2 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-isF-tf > b{ padding:5px 6px; font:700 13px/1.2 var(--body); color:var(--ink); background:var(--hf-grey); border-top:1px solid var(--hf-grey2); display:flex; align-items:center; }
.hfb .hf-isF-tf > button{ text-align:left; padding:5px 6px; min-height:44px; font:500 13px/1.22 var(--body); color:var(--ink); background:var(--paper); border:0; border-top:1px solid var(--hf-grey2); border-left:1px solid var(--hf-grey2); cursor:pointer; }
.hfb .hf-isF-tf > button.e{ color:var(--graphite); font-style:italic; }
.hfb .hf-isF-tf > button.ok{ background:color-mix(in srgb, var(--ok) 13%, var(--paper)); }
.hfb .hf-isF-tf > button.no{ background:color-mix(in srgb, var(--hf-red) 12%, var(--paper)); }
.hfb .hf-isF-tf > button.ok::after{ content:" ✓"; color:var(--ok); font-weight:800; }
.hfb .hf-isF-tf > button.no::after{ content:" ✗"; color:var(--hf-red); font-weight:800; }
.hfb .hf-isF-chips{ display:flex; flex-wrap:wrap; gap:4px; }
.hfb .hf-isF-chips button{ font:600 13px/1.1 var(--body); min-height:30px; padding:4px 8px; border-radius:99px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-isF-chips button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-isF-chips button.ok{ background:var(--ok); border-color:var(--ok); color:var(--paper); }
.hfb .hf-isF-chips button.no{ background:var(--hf-red); border-color:var(--hf-red); color:var(--paper); }
.hfb .hf-isF-chips button.miss{ border-color:var(--ok); border-style:dashed; }
.hfb .hf-isF-bl{ display:grid; gap:3px; }
.hfb .hf-isF-bl button{ display:grid; grid-template-columns:22px 1fr; gap:7px; align-items:start; text-align:left; font:500 13.5px/1.28 var(--body); padding:5px 7px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-isF-bl button .bx{ width:18px; height:18px; border:2px solid var(--hf-line); border-radius:4px; display:grid; place-items:center; font:800 13px/1 var(--body); margin-top:1px; }
.hfb .hf-isF-bl button[aria-pressed="true"] .bx{ background:var(--hf-line); color:var(--paper); }
.hfb .hf-isF-bl button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 11%, var(--paper)); }
.hfb .hf-isF-bl button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 10%, var(--paper)); text-decoration:line-through; text-decoration-color:var(--hf-red); }
.hfb .hf-isF-bl button.miss{ border-color:var(--ok); border-style:dashed; }
.hfb .hf-isF-bk{ font-size:15px; line-height:2.05; color:var(--ink); margin:0; }
.hfb .hf-isF-bk button{ font:700 14px/1.2 var(--body); padding:2px 8px; margin:0 1px; border-radius:6px; border:1.5px dashed var(--hf-hand); background:var(--paper); color:var(--hf-hand); cursor:pointer; }
.hfb .hf-isF-bk button.ok{ border:1.5px solid var(--ok); color:var(--ok); }
.hfb .hf-isF-bk button.no{ border:1.5px solid var(--hf-red); color:var(--hf-red); }
.hfb .hf-isF-tfq{ display:grid; gap:4px; }
.hfb .hf-isF-tfq > div{ display:grid; grid-template-columns:1fr auto; gap:6px; align-items:center; padding:3px 0; border-bottom:1px dotted var(--faint); }
.hfb .hf-isF-tfq .s{ font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-isF-tfq .s small{ display:block; font:600 13px/1.28 var(--body); color:var(--hf-hand); margin-top:2px; }
.hfb .hf-isF-tfq .ch{ display:flex; gap:3px; }
.hfb .hf-isF-tfq .ch button{ font:800 13px/1 var(--body); width:32px; height:30px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-isF-tfq .ch button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-isF-tfq > div.ok .s::after{ content:" ✓"; color:var(--ok); font-weight:800; }
.hfb .hf-isF-tfq > div.no .s::after{ content:" ✗"; color:var(--hf-red); font-weight:800; }
.hfb .hf-isF-or{ display:grid; gap:6px; }
.hfb .hf-isF-or .slots{ display:grid; gap:4px; counter-reset:o; }
.hfb .hf-isF-or .slots span{ min-height:32px; display:flex; align-items:center; gap:7px; border:1.5px dashed var(--faint); border-radius:7px; padding:4px 8px; font:600 13.5px/1.25 var(--body); color:var(--ink); }
.hfb .hf-isF-or .slots span::before{ counter-increment:o; content:counter(o); flex:none; width:20px; height:20px; border-radius:50%; background:var(--hf-grey2); display:grid; place-items:center; font:800 12px/1 var(--body); }
.hfb .hf-isF-or .slots span.f{ border-style:solid; border-color:var(--hf-line); }
.hfb .hf-isF-or .slots span.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 11%, var(--paper)); }
.hfb .hf-isF-or .slots span.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 9%, var(--paper)); }
.hfb .hf-isF-meth{ border:2px solid var(--hf-k); border-radius:9px; padding:8px 10px; background:color-mix(in srgb, var(--hf-k) 6%, var(--paper)); }
.hfb .hf-isF-meth h5{ margin:0 0 4px; font:800 14px/1.1 var(--body); text-transform:uppercase; letter-spacing:.06em; color:var(--hf-k); }
.hfb .hf-isF-meth ol{ margin:0; padding-left:1.2em; }
.hfb .hf-isF-meth li{ font-size:14px; line-height:1.32; margin:0 0 2px; color:var(--ink); }
.hfb .hf-isF-plan{ display:grid; gap:4px; }
.hfb .hf-isF-plan > div{ display:grid; grid-template-columns:58px 1fr; gap:8px; align-items:center; }
.hfb .hf-isF-plan b.m{ font:800 18px/1 var(--body); color:var(--hf-k); text-align:center; border:2px solid var(--hf-k); border-radius:7px; padding:5px 0; }
.hfb .hf-isF-plan p{ margin:0; font-size:14px; line-height:1.3; color:var(--ink); }
.hf-ar .hf-isF-tag, .hf-ar .hf-isF-src, .hf-ar .hf-isF-rd .nm, .hf-ar .hf-isF-rd .bt button, .hf-ar .hf-isF-steps p, .hf-ar .hf-isF-stop > span:last-child, .hf-ar .hf-isF-card .hd, .hf-ar .hf-isF-card .lb, .hf-ar .hf-isF-card .tx, .hf-ar .hf-isF-card .pp, .hf-ar .hf-isF-legend span, .hf-ar .hf-isF-tabs button, .hf-ar .hf-isF-qs p, .hf-ar .hf-isF-hot .nm, .hf-ar .hf-isF-hot .m, .hf-ar .hf-isF-kn p, .hf-ar .hf-isF-two h5, .hf-ar .hf-isF-two p, .hf-ar .hf-isF-stat span, .hf-ar .hf-isF-tf > span, .hf-ar .hf-isF-tf > b, .hf-ar .hf-isF-chips button, .hf-ar .hf-isF-bl button, .hf-ar .hf-isF-bk, .hf-ar .hf-isF-tfq .s, .hf-ar .hf-isF-tfq .ch button, .hf-ar .hf-isF-or .slots span, .hf-ar .hf-isF-meth h5, .hf-ar .hf-isF-meth li, .hf-ar .hf-isF-plan p{ font-family:"IBM Plex Sans Arabic", var(--body); letter-spacing:0; text-transform:none; }
.hf-ar .hf-isF-tfq .s small{ font-family:"Aref Ruqaa", "Caveat", cursive; font-size:15px; line-height:1.4; }
.hf-ar .hf-isF-kn p, .hf-ar .hf-isF-card .tx, .hf-ar .hf-isF-qs p, .hf-ar .hf-isF-meth li, .hf-ar .hf-isF-plan p, .hf-ar .hf-isF-tfq .s, .hf-ar .hf-isF-steps p{ font-size:13.5px; line-height:1.5; }
.hf-ar .hf-isF-two p, .hf-ar .hf-isF-bl button{ font-size:13.5px; line-height:1.45; }
.hf-ar .hf-isF-kn p{ border-left:0; border-right:3px solid var(--hf-k); padding:2px 9px 2px 0; }
.hf-ar .hf-isF-hot .nm small{ margin-left:0; margin-right:4px; }
.hf-ar .hf-isF-bl button, .hf-ar .hf-isF-tf > button{ text-align:right; }
.hf-ar .hf-isF-tf > button{ border-left:0; border-right:1px solid var(--hf-grey2); }
.hf-ar .hf-isF-meth ol{ padding-left:0; padding-right:1.3em; }
.hf-ar .hf-isF-bk{ line-height:2.2; font-size:14.5px; }
.hf-ar .hf-isF-flow em{ margin-right:0; margin-left:2px; }
@media (prefers-reduced-motion: reduce){ .hfb .hf-isF-stop.on.pulse .hf-isF-n, .hfb .hf-isF-hot .tr i{ animation:none; } }
.hfb .hf-isF-g5{ background:var(--graphite); }
.hfb .hf-isF-rd{ gap:0; }
.hfb .hf-isF-rd .bt button{ height:22px; }
/* a written question of a past paper: the answer comes one point at a time */
.hfb .hf-isF-ask{ border:2px solid var(--hf-line); border-radius:8px; padding:7px 9px; background:var(--hf-grey); }
.hfb .hf-isF-ask .s{ margin:0 0 4px; font:700 12.5px/1.25 var(--body); color:var(--hf-k); }
.hfb .hf-isF-ask .q{ margin:0; font:600 14px/1.32 var(--body); color:var(--ink); }
.hfb .hf-isF-pts{ display:grid; gap:4px; }
.hfb .hf-isF-pts p{ margin:0; display:grid; grid-template-columns:20px 1fr; gap:6px; font-size:14px; line-height:1.31; color:var(--ink); }
.hfb .hf-isF-pts p > i{ width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); font-style:normal; text-align:center; }
.hfb .hf-isF-pts b, .hfb .hf-isF-tf > button b{ font-weight:700; }
.hfb .hf-isF-tf > button.q{ color:var(--hf-hand); font-weight:800; text-align:center; }
.hf-ar .hf-isF-pts p, .hf-ar .hf-isF-tf > button{ font-family:"IBM Plex Sans Arabic", var(--body); font-size:13.5px; line-height:1.48; }
.hf-ar .hf-isF-tf > button{ font-size:13px; }
.hf-ar .hf-isF-tf > button.q{ text-align:center; }
`;
    document.head.appendChild(s);
  }

  /* ── the course: ten lectures in four groups, and the two labs ── */
  const LEC = [
    { n: 1, g: 1, en: 'Data, information and the IS', ar: 'الـ data والمعلومات والـ IS', se: 'Data and IS', sa: 'الداتا والـ IS', pp: 'all 5 finals · all 6 midterms',
      d: ['Tell data from information, give the five activities of an IS with the drawing, name the six parts of a CBIS, and keep intranet and extranet apart.', 'تفرّق الداتا من المعلومات، وتقول الخمس أنشطة بالرسمة، والست مكونات، والـ intranet من الـ extranet.'] },
    { n: 2, g: 1, en: 'Business systems, development', ar: 'أنظمة الشغل وتطويرها', se: 'Business systems', sa: 'أنظمة الشغل', pp: 'all 5 finals · all 6 midterms',
      d: ['Define TPS, MIS, ERP and DSS, draw the DSS, separate e-commerce from e-business, and give the five development stages.', 'تعرّف الأنظمة الأربعة، وترسم الـ DSS، وتفرّق الـ e-commerce من الـ e-business، وتقول المراحل الخمسة.'] },
    { n: 3, g: 1, en: 'IS in organizations', ar: 'الـ IS جوه المؤسسات', se: 'Organizations', sa: 'المؤسسات', pp: 'the 3 newest finals',
      d: ['Say value chain and reengineering word for word, and put the supply chain activities in order.', 'تقول تعريف الـ value chain والـ reengineering بالنص، وترتّب أنشطة الـ supply chain.'] },
    { n: 4, g: 2, en: 'CPU, memory, processing', ar: 'الـ CPU والـ memory', se: 'CPU, memory', sa: 'الـ CPU والذاكرة', pp: 'all 5 finals · all 6 midterms',
      d: ['Draw the machine cycle, compare RAM and ROM with their types, and never mix grid, parallel, multiprocessing and cloud.', 'ترسم الـ machine cycle، وتقارن الـ RAM بالـ ROM، وماتلخبطش الـ grid بالـ cloud.'] },
    { n: 5, g: 2, en: 'Storage, input, output', ar: 'التخزين والـ input والـ output', se: 'Storage, I/O', sa: 'التخزين', pp: '3 finals · 5 midterms',
      d: ['Compare primary with secondary storage, explain the two access methods, and define source data automation.', 'تقارن الـ primary بالـ secondary، وتشرح طريقتين الوصول، وتعرّف الـ source data automation.'] },
    { n: 6, g: 3, en: 'Systems software and the OS', ar: 'الـ OS والـ systems software', se: 'OS', sa: 'الـ OS', pp: 'all 5 finals',
      d: ['Draw where the OS stands, list its eight activities, and give the utility types with an example each.', 'ترسم مكان الـ OS، وتعد أنشطته التمانية، وتقول أنواع الـ utilities بأمثلة.'] },
    { n: 7, g: 3, en: 'Application software', ar: 'الـ application software', se: 'Applications', sa: 'البرامج', pp: 'all 5 finals',
      d: ['Compare proprietary with off-the-shelf, and open source with freeware and shareware.', 'تقارن الـ proprietary بالـ off-the-shelf، والـ open source بالـ freeware والـ shareware.'] },
    { n: 8, g: 4, en: 'Databases', ar: 'الـ databases', se: 'Databases', sa: 'الـ databases', pp: 'all 5 finals',
      d: ['Separate the database from the DBMS, define schema, domain, key and dictionary, and give the four operations.', 'تفرّق الـ database من الـ DBMS، وتعرّف الـ schema وأخواتها، وتقول الأربع عمليات.'] },
    { n: 9, g: 4, en: 'Warehouses, mining, BI', ar: 'الـ warehouse والـ mining', se: 'Mining, BI', sa: 'الـ mining', pp: '3 finals, as definitions',
      d: ['Define data warehouse, data mining and OLAP, and compare the last two.', 'تعرّف الـ data warehouse والـ data mining والـ OLAP، وتقارن بين آخر اتنين.'] },
    { n: 10, g: 4, en: 'Networks', ar: 'الشبكات', se: 'Networks', sa: 'الشبكات', pp: '4 finals',
      d: ['Draw the topologies and the two architectures, and say why channel bandwidth matters.', 'ترسم الـ topologies والـ architectures، وتقول ليه الـ bandwidth مهم.'] },
    { n: 11, g: 5, en: 'Lab 1: Word, PowerPoint, Excel', ar: 'لاب 1: الـ Office', se: 'Lab 1', sa: 'لاب 1', pp: 'no paper · the 10 lab marks',
      d: ['Write a formula, lock a reference with $, use the five functions, and build an IF.', 'تكتب معادلة، وتثبّت خلية بالدولار، وتستخدم الخمس دوال، وتعمل IF.'] },
    { n: 12, g: 5, en: 'Lab 2: ERD and Access', ar: 'لاب 2: الـ ERD و Access', se: 'Lab 2', sa: 'لاب 2', pp: 'no paper · lab and assignment',
      d: ['Draw an ERD from a paragraph with the right 1, N and M, and build it in Access.', 'ترسم ERD من فقرة وتحط الأرقام في مكانها، وتنفذه على Access.'] }
  ];
  const Num = ({ n }) => { const l = LEC[n - 1]; return html`<span className=${'hf-isF-n hf-isF-g' + l.g}>${n}</span>`; };

  const POS = [[12, 0], [37, 0], [62, 0], [88, 0], [88, 1], [62, 1], [37, 1], [12, 1], [12, 2], [37, 2], [62, 2], [88, 2]];
  const ROWY = [16, 92, 168];
  // the five finals: sections and marks as printed
  const C = ['var(--isF-1)', 'var(--isF-3)', 'var(--isF-2)', 'var(--isF-4)', 'var(--graphite)'];
  const PAPERS = [
    { n: ['Summer 26/27', 'صيف 26/27'], meta: ['Summer Exam 2026/2027 · 2 hours · 60 marks', 'امتحان الصيف · ساعتين · 60 درجة'],
      s: [['Q1', 10, C[0], ['Five activities; DSS', 'الخمس أنشطة، والـ DSS'], ['2 written × 5, both with a diagram', 'سؤالين مقالي، كل واحد بـ 5 ومعاه رسمة']],
        ['Q2', 15, C[1], ['OS; groupware; primary and secondary storage', 'الـ OS، والـ groupware، والتخزين'], ['3 written × 5', 'تلات أسئلة مقالي، كل واحد بـ 5']],
        ['Q3', 15, C[2], ['Database and DBMS; attribute and item; topology', 'الـ DBMS، والـ attribute، والـ topology'], ['3 written × 5', 'تلات أسئلة مقالي، كل واحد بـ 5']],
        ['Q4', 20, C[3], ['Choose the answer', 'اختار الإجابة'], ['20 questions, 1 mark each', 'عشرين سؤال، كل واحد بدرجة']]] },
    { n: ['25/26', '25/26'], meta: ['Final Exam 2025/2026 · 2 hours · 60 marks', 'فاينل 2025/2026 · ساعتين · 60 درجة'],
      s: [['Q1', 12, C[0], ['IS and IT; TPS, MIS, ERP; e-commerce', 'الـ IS والـ IT، والأنظمة، والـ e-commerce'], ['3 written × 4', 'تلات أسئلة مقالي، كل واحد بـ 4']],
        ['Q2', 12, C[1], ['Executing an instruction; utilities; proprietary', 'تنفيذ الـ instruction، والـ utilities، والـ proprietary'], ['3 written × 4', 'تلات أسئلة مقالي، كل واحد بـ 4']],
        ['Q3', 8, C[2], ['Data operations; five definitions', 'عمليات الداتا، وخمس تعريفات'], ['2 written × 4', 'سؤالين مقالي، كل واحد بـ 4']],
        ['Q4', 20, C[3], ['Choose the answer', 'اختار الإجابة'], ['20 × 1 mark', 'عشرين سؤال بدرجة']],
        ['Q5', 8, C[4], ['True or False', 'صح وغلط'], ['8 × 1 mark, five of them from Lecture 3', 'تمن جمل بدرجة، منهم خمسة من محاضرة 3']]] },
    { n: ['24/25', '24/25'], meta: ['Final Exam 2024/2025 · 2 hours · 60 marks', 'فاينل 2024/2025 · ساعتين · 60 درجة'],
      s: [['Q1', 15, C[0], ['CBIS parts; five definitions; supply chain', 'مكونات الـ CBIS، وتعريفات، والـ supply chain'], ['3 written × 5', 'تلات أسئلة مقالي، كل واحد بـ 5']],
        ['Q2', 15, C[1], ['Access methods; application types; the OS', 'طرق الوصول، وأنواع البرامج، والـ OS'], ['3 written × 5', 'تلات أسئلة مقالي، كل واحد بـ 5']],
        ['Q3', 10, C[2], ['Database and DBMS; five definitions', 'الـ database والـ DBMS، وتعريفات'], ['2 written × 5', 'سؤالين مقالي، كل واحد بـ 5']],
        ['Q4', 10, C[3], ['Match ten terms in a table', 'وصّل عشر مصطلحات في جدول'], ['10 × 1 mark', 'عشر جمل بدرجة']],
        ['Q5', 10, C[4], ['True or False', 'صح وغلط'], ['10 × 1 mark', 'عشر جمل بدرجة']]] },
    { n: ['23/24', '23/24'], meta: ['Final Exam 2023/2024 · 2 hours · 60 marks', 'فاينل 2023/2024 · ساعتين · 60 درجة'],
      s: [['Q1', 12, C[0], ['E-commerce; intranet and extranet; DSS', 'الـ e-commerce، والـ intranet، والـ DSS'], ['3 written × 4', 'تلات أسئلة مقالي، كل واحد بـ 4']],
        ['Q2', 16, C[1], ['ROM and RAM; two terms; software types; licenses', 'الـ RAM والـ ROM، والبرامج، والـ licenses'], ['4 written × 4', 'أربع أسئلة مقالي، كل واحد بـ 4']],
        ['Q3', 16, C[2], ['DBMS; definitions; architecture; bandwidth', 'الـ DBMS، وتعريفات، والشبكات'], ['4 written × 4', 'أربع أسئلة مقالي، كل واحد بـ 4']],
        ['Q4', 16, C[3], ['Choose the answer', 'اختار الإجابة'], ['16 × 1 mark', 'ستاشر سؤال بدرجة']]] },
    { n: ['22/23', '22/23'], meta: ['Final Exam 2022/2023 · 2 hours · 60 marks', 'فاينل 2022/2023 · ساعتين · 60 درجة'],
      s: [['Q1', 12, C[0], ['IS and IT; TPS, MIS, ERP; DSS', 'الـ IS والـ IT، والأنظمة، والـ DSS'], ['3 written × 4', 'تلات أسئلة مقالي، كل واحد بـ 4']],
        ['Q2', 16, C[1], ['Machine cycle; three terms; OS; proprietary', 'الـ machine cycle، والـ OS، والـ proprietary'], ['4 written × 4', 'أربع أسئلة مقالي، كل واحد بـ 4']],
        ['Q3', 16, C[2], ['DBMS; definitions; topology; bandwidth', 'الـ DBMS، وتعريفات، والشبكات'], ['4 written × 4', 'أربع أسئلة مقالي، كل واحد بـ 4']],
        ['Q4', 16, C[3], ['Choose the answer', 'اختار الإجابة'], ['16 × 1; items 2 to 16 came back in 2023/24', 'ستاشر سؤال، و 15 منهم رجعوا السنة اللي بعدها']]] }
  ];
  // the hot list, counted from exams.json by script: in how many of the 5 finals and of the 6 midterms the topic came
  const HOT = [
    ['Grid, parallel, multiprocessing', 'الـ grid والـ parallel وأخواتهم', 'L4', 5, 5],
    ['TPS, MIS, ERP', 'الـ TPS والـ MIS والـ ERP', 'L2', 5, 5],
    ['DSS', 'الـ DSS', 'L2', 5, 3],
    ['OS, API, utilities', 'الـ OS والـ API والـ utilities', 'L6', 5, 0],
    ['Schema, key, domain, item', 'الـ schema والـ key والـ domain', 'L8', 5, 0],
    ['CPU, control unit, cycle', 'الـ control unit والـ cycle', 'L4', 4, 6],
    ['E-commerce, e-business', 'الـ e-commerce والـ e-business', 'L2', 4, 3],
    ['Database and DBMS', 'الـ database والـ DBMS', 'L8', 4, 0],
    ['Proprietary, off-the-shelf', 'الـ proprietary والجاهز', 'L7', 4, 0],
    ['Open source, freeware', 'الـ open source والـ freeware', 'L7', 4, 0],
    ['Networks', 'الشبكات', 'L10', 4, 0],
    ['RAM, ROM, cache, units', 'الـ RAM والـ ROM والـ cache', 'L4', 3, 6],
    ['IS activities, feedback', 'أنشطة الـ IS والـ feedback', 'L1', 3, 2],
    ['Value, supply, reengineering', 'الـ value والـ supply chain', 'L3', 3, 0],
    ['Data mining, OLAP', 'الـ data mining والـ OLAP', 'L9', 3, 0],
    ['Data, information, knowledge', 'الداتا والمعلومات', 'L1', 2, 5],
    ['Intranet, extranet', 'الـ intranet والـ extranet', 'L1', 2, 4],
    ['Storage and access', 'التخزين وطرق الوصول', 'L5', 2, 3],
    ['Input devices, automation', 'أجهزة الـ input', 'L5', 2, 3],
    ['Systems development', 'تطوير الأنظمة', 'L2', 1, 3]
  ];
  const LV = [['shaky', 'مهزوز'], ['OK', 'نص نص'], ['solid', 'تمام']];
  function Ready() {
    const ar = useAr();
    const [r, setR] = H.K.useSlot('ready', {});
    return html`<div className="hf-isF-rd hf-in" role="group" aria-label=${ar ? 'إنت جاهز قد إيه' : 'How ready am I'}>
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
  const PPA = { 'all 5 finals · all 6 midterms': 'الخمس فاينلات والست ميدتيرمات', 'the 3 newest finals': 'آخر تلات فاينلات', '3 finals · 5 midterms': 'تلات فاينلات وخمس ميدتيرمات', 'all 5 finals': 'الخمس فاينلات', '3 finals, as definitions': 'تلات فاينلات، تعريفات', '4 finals': 'أربع فاينلات', 'no paper · the 10 lab marks': 'مفيش ورقة، بس ليها درجات اللاب', 'no paper · lab and assignment': 'مفيش ورقة، بس لاب و assignment' };
  function CourseMap() {
    const ar = useAr();
    const [pick, setPick] = H.K.useSlot('map', null);
    const [cur, setCur] = useState(pick == null ? 0 : pick);
    const auto = pick == null && !calm();
    useEffect(() => { if (!auto) return; const id = setInterval(() => setCur(c => (c + 1) % 12), 2600); return () => clearInterval(id); }, [auto]);
    const X = x => ar ? 100 - x : x;
    const pts = [[12, 0], [88, 0], [88, 1], [12, 1], [12, 2], [88, 2]].map(([x, r]) => X(x) + ',' + ROWY[r]).join(' ');
    const l = LEC[cur];
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '8px' }}>
      <div className="hf-isF-map">
        <svg viewBox="0 0 100 226" preserveAspectRatio="none" aria-hidden="true"><polyline points=${pts} fill="none" stroke="var(--hf-line)" strokeWidth="3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" /></svg>
        ${LEC.map((s, i) => html`<button key=${s.n} className=${'hf-isF-stop' + (i === cur ? ' on' + (auto ? ' pulse' : '') : '')} style=${{ left: X(POS[i][0]) + '%', top: (ROWY[POS[i][1]] - 15) + 'px' }} aria-pressed=${String(i === cur)} onClick=${() => { setCur(i); setPick(i); }}><${Num} n=${s.n} /><span>${ar ? s.sa : s.se}</span></button>`)}
      </div>
      <div className="hf-isF-card" key=${cur}>
        <p className="hd"><${Num} n=${l.n} />${ar ? l.ar : l.en}</p>
        <p className="lb">${tt(ar, 'After it you must be able to', 'بعدها لازم تعرف')}</p>
        <p className="tx">${T(l.d[ar ? 1 : 0])}</p>
        <p className="pp">${tt(ar, 'Asked in: ', 'جت في: ')}${ar ? PPA[l.pp] : l.pp}</p>
      </div>
    </div>`;
  }
  function Paper() {
    const ar = useAr();
    const [k, setK] = H.K.useSlot('paper', 0);
    const P = PAPERS[k], tot = P.s.reduce((a, x) => a + x[1], 0);
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-isF-tabs" role="group" aria-label=${ar ? 'الامتحانات' : 'Papers'}>${PAPERS.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x.n[ar ? 1 : 0]}</button>`)}</div>
      <p className="hf-isF-src">${P.meta[ar ? 1 : 0]}</p>
      <div className="hf-isF-bar" dir="ltr" key=${'b' + k}>${P.s.map(x => html`<span key=${x[0]} className="hf-in" style=${{ width: (x[1] / tot * 100) + '%', background: x[2] }}>${x[0]} · ${x[1]}</span>`)}</div>
      <div className="hf-isF-qs" key=${'q' + k}>${P.s.map(x => html`<div key=${x[0]} className="hf-in"><b className="q" style=${{ color: x[2] }}>${x[0]}</b><p>${T(x[3][ar ? 1 : 0])}<small>${T(x[4][ar ? 1 : 0])}</small></p></div>`)}</div>
    </div>`;
  }
  function Hot() {
    const ar = useAr();
    const bar = (v, c, i) => v ? html`<i className=${c} style=${{ width: (v / 11 * 70) + 'px', animationDelay: calm() ? '0s' : i * 0.05 + 's' }}></i>` : null;
    return html`<div className="hf-isF-hot hf-in">${HOT.map((h, i) => html`<div key=${i}><span className="r">${i + 1}</span><span className="nm">${h[ar ? 1 : 0]}</span>
      <span className="bx" dir="ltr"><span className="tr">${bar(h[3], 'hf-isF-c24', i)}${bar(h[4], 'hf-isF-c25', i)}</span><span className="v">${h[3]} + ${h[4]}</span></span></div>`)}</div>`;
  }
  function Builder({ id, items }) {
    const ar = useAr();
    const [pk, setPk] = H.K.useSlot(id, {});
    const [ck, setCk] = H.K.useSlot(id + ':c', false);
    const nGood = items.filter(x => x[2]).length;
    const right = items.filter((x, i) => !!pk[i] === x[2]).length;
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '6px' }}>
      <div className="hf-isF-bl">${items.map((x, i) => { const on = !!pk[i]; const st = ck ? (on ? (x[2] ? 'ok' : 'no') : (x[2] ? 'miss' : '')) : '';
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
      <p className="hf-isF-bk">${parts.map((p, i) => typeof p === 'string' ? html`<${React.Fragment} key=${i}>${T(p)}</${React.Fragment}>`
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
      <div className="hf-isF-tfq">${items.map((x, i) => html`<div key=${i} className=${ck && v[i] != null ? (v[i] === x[2] ? 'ok' : 'no') : ''}>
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
    return html`<div className="hf-isF-or hf-in">
      <div className="slots">${steps.map((s, i) => { const x = seq[i]; return html`<span key=${i} className=${(x != null ? 'f' : '') + (ck && x != null ? (x === i ? ' ok' : ' no') : '')}>${x != null ? T(steps[x][ar ? 1 : 0]) : ''}</span>`; })}</div>
      <div className="hf-isF-chips">${left.map(i => html`<button key=${i} onClick=${() => { setCk(false); setSeq(seq.concat(i)); }}>${T(steps[i][ar ? 1 : 0])}</button>`)}</div>
      <div className="hf-row">
        <button className="hf-btn solid" disabled=${seq.length < steps.length} onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button>
        <button className="hf-btn" onClick=${() => { setSeq(steps.map((_, i) => i)); setCk(true); }}>${ar ? 'اعرض الترتيب' : 'Show the order'}</button>
        <button className="hf-btn" disabled=${!seq.length} onClick=${() => { setSeq([]); setCk(false); }}>${ar ? 'امسح' : 'Clear'}</button>
        ${ck && html`<span className="hf-score">${ar ? html`<bdi>${right} / ${steps.length}</bdi>` : right + ' / ' + steps.length}</span>`}
      </div></div>`;
  }
  const Kn = ({ items }) => html`<div className="hf-isF-kn hf-in">${items.map((x, i) => html`<p key=${i} className=${x[0] === '~' ? 'ly' : ''}>${T(x[0] === '~' ? x.slice(1) : x)}</p>`)}</div>`;
  const Two = ({ a, b }) => html`<div className="hf-isF-two hf-in"><div><h5>${T(a[0])}</h5><p>${T(a[1])}</p></div><div><h5>${T(b[0])}</h5><p>${T(b[1])}</p></div></div>`;
  const Flw = ({ name, steps }) => html`<div className="hf-isF-flow hf-in" dir="ltr">${name ? html`<em>${name}</em>` : null}${steps.map((s, i) => html`<${React.Fragment} key=${i}>${i ? html`<i>→</i>` : null}<b>${s}</b></${React.Fragment}>`)}</div>`;
  const Stat = ({ items }) => html`<div className="hf-isF-stat hf-in">${items.map((x, i) => html`<div key=${i}><b dir="ltr">${x[0]}</b><span>${T(x[1])}</span></div>`)}</div>`;
  const Meth = ({ title, items }) => html`<div className="hf-isF-meth hf-in"><h5>${title}</h5><ol>${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol></div>`;
  // true or false statements as printed in the finals of 2025/26 and 2024/25
  const S = s => '<span class="ltr">' + s + '</span>';
  const TF = [
    ['Only large corporations use information systems.', false, 'Every size of organization uses them.', 'كل المؤسسات بكل الأحجام.'],
    ['IS usage has no impact on customer service.', false, 'It improves customer service.', 'بتحسّن خدمة العملاء.'],
    ['Decision Support Systems use analytical models and data to assist decisions.', true, 'Model base plus database.', 'فيه model base ومعاه database.'],
    ['Freeware is the software that makes its source code available so that others may modify it.', false, 'That is open source.', 'ده تعريف الـ open source.'],
    ['Data are raw facts that describe the characteristics of an event or object.', true, 'Raw facts = data.', 'حقايق خام يبقى داتا.']
  ].map(x => [x[0], S(x[0]), x[1], x[2], x[3]]);
  const ALL = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  // A written question from a past paper: say your answer first, then uncover the model answer one point at a time
  function Ans({ id, src, q, pts }) {
    const ar = useAr();
    const [n, setN] = H.K.useSlot(id, 0);
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-isF-ask" dir="ltr"><p className="s">${src}</p><p className="q">${T(q)}</p></div>
      ${n === 0 ? html`<p className="hf-hand">${tt(ar, 'Write your own points first. Then uncover ours.', 'اكتب نقطك إنت الأول، وبعدين اكشف بتاعتنا.')}</p>` : null}
      <div className="hf-isF-pts">${pts.slice(0, n).map((x, i) => html`<p key=${i} className="hf-in"><i>${i + 1}</i>${T(x[ar ? 1 : 0])}</p>`)}</div>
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
      <div className="hf-isF-tf">${heads.map((h, i) => html`<span key=${'h' + i}>${T(h)}</span>`)}${rows.map((r, i) => [html`<b key=${i + 'l'}>${T(r[0])}</b>`, cell(i, 'a', r[1]), cell(i, 'b', r[2])])}</div>
      <div className="hf-row"><button className="hf-btn solid" onClick=${() => { const n = {}; if (!all) rows.forEach((_, i) => { n[i + 'a'] = true; n[i + 'b'] = true; }); setO(n); }}>${all ? (ar ? 'خبّي الكل' : 'Cover all') : (ar ? 'اكشف الكل' : 'Uncover all')}</button></div></div>`;
  }

  H.chapters.is.final = {
    title: 'Garbage In? Not This Time', kicker: 'Final revision', run: 'final revision',
    ar: { title: 'المرة دي مفيش حاجة غلط هتدخل', kicker: 'المراجعة النهائية', run: 'المراجعة النهائية' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Box, Bullets, Talk, Fireside, Chat, Fig, Sort, Match, MCQ, Go, Grow, Gap } = K;
      const A = kit.lang === 'ar';
      const t = (en, ar) => A ? ar : en;
      const X = (en, ar) => T(A ? ar : en);
      const L = xs => xs.map(x => x[A ? 1 : 0]);
      // the doctors' questions (quiz items with src) from any lecture, with the site's Arabic whys; matched on question and options
      const AQ = n => (window.AR && window.AR.is && window.AR.is.lectures && window.AR.is.lectures[n] && window.AR.is.lectures[n].quiz) || [];
      const txt = x => (String(x.q) + ' || ' + x.o.map(o => o[0]).join(' | ')).replace(/<[^>]+>/g, '');
      const find = (re, prof) => { for (const l of kit.course.lectures) { const i = l.quiz.findIndex(x => !!x.src === prof && re.test(txt(x))); if (i >= 0) return { q: l.quiz[i], why: AQ(l.n)[i] }; } return {}; };
      const mq = (id, re) => { const r = find(re, true); return html`<${MCQ} id=${id} q=${r.q} why=${r.why} />`; };
      const pq = (id, re) => { const r = find(re, false); return html`<${MCQ} id=${id} q=${r.q} why=${r.why} />`; };
      const page = (el, sec) => ({ el, sec });
      const p = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const Tag = ({ children }) => html`<span className="hf-isF-tag hf-in">${children}</span>`;
      const LT = ({ n }) => html`<${Tag}>${n > 10 ? t('Lecture ' + n + ' · lab', 'محاضرة ' + n + ' · لاب') : t('Lecture ' + n, 'محاضرة ' + n)}</${Tag}>`;
      const sec = n => t('L' + n + ' · ' + LEC[n - 1].en, 'محاضرة ' + n + ' · ' + LEC[n - 1].ar);
      const know = (n, h, items, first) => page(html`<${LT} n=${n} /><${H2}>${t(h[0], h[1])}</${H2}><${Kn} items=${L(items)} />`, first ? sec(n) : null);
      const fig = (name, en, ar) => page(html`<${Fig} name=${name} head=${t(en, ar)} />`);
      const watch = (en, ar) => html`<${Box} kind="watch" title=${t('Watch it!', 'خلّي بالك!')}>${p(en, ar)}</${Box}>`;
      return [
        // how to use this book
        page(html`
          <${H2}>${t('How to use this book', 'إزاي تستخدم الكتاب ده')}</${H2}>
          <div className="hf-isF-steps hf-in">
            <p><b>1</b><span>${X('<b>Rate yourself</b>, one tap per lecture.', '<b>قيّم نفسك</b> بدوسة لكل محاضرة.')}</span></p>
            <p><b>2</b><span>${X('<b>Map and hot list</b>: what the exams ask.', '<b>الخريطة والقايمة</b>: الامتحان بيسأل في إيه.')}</span></p>
            <p><b>3</b><span>${X('<b>The lectures</b>, shaky ones first.', '<b>المحاضرات</b>، والمهزوز الأول.')}</span></p>
            <p><b>4</b><span>${X('<b>Written questions</b>, with a pen.', '<b>الأسئلة المقالي</b> بالقلم.')}</span></p>
          </div>
          <${Ready} />
          <${ReadySum} />`, t('How to use this book', 'إزاي تستخدم الكتاب')),

        // opener
        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">★</span><span className="t">${A ? html`المراجعة النهائية<br/>نظم المعلومات` : html`Final revision<br/>Information Systems`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Garbage In? Not This Time.', 'المرة دي مفيش حاجة غلط هتدخل')}</${H1}></div>
          <${Talk} who="bug">${X('Five finals and I always hide in the same places: a swapped <b>intranet</b>, a grid called a <b>cloud</b>, a <b>freeware</b> with open source code.', 'خمس فاينلات وأنا بستخبى في نفس الأماكن: كلمة <b>intranet</b> متبدلة، و grid اسمها <b>cloud</b>، و <b>freeware</b> مصدره مفتوح.')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Good. Then we know where to look.', 'حلو. يبقى إحنا عارفين ندوّر فين.')}</${Talk}>
          ${p('Everything here comes from the lectures and from <b>eleven real papers</b>: five finals and six midterms. No official key exists for the finals: their answers are ours, checked against the lectures.', 'كل اللي هنا من المحاضرات ومن <b>11 ورقة امتحان</b>: خمس فاينلات وست ميدتيرمات. الفاينلات مالهاش إجابة رسمية، فإجاباتها من عندنا ومتراجعة على المحاضرات.')}
          ${p('<b>‡</b> means: not in the course files. It comes from the textbook or from general knowledge.', 'علامة <b>‡</b> معناها إن المعلومة مش في ملفات المادة، وجاية من الكتاب أو من المعروف في المجال.')}`),

        // the map
        page(html`<${H2}>${t('The whole course on one line', 'المادة كلها على خط واحد')}</${H2}><${CourseMap} />
          <${Hand}>${t('tap a stop to see what it asks of you', 'دوس على أي محطة وشوف مطلوب منك إيه')}</${Hand}>`, t('The big picture', 'الصورة الكبيرة')),

        // anatomy
        page(html`<${H2}>${t('Open up a final', 'افتح ورقة الفاينل')}</${H2}><${Paper} />`, t('Anatomy of the final', 'تشريح الفاينل')),
        page(html`
          <${H2}>${t('What the five papers have in common', 'الخمس ورقات شبه بعض في إيه')}</${H2}>
          <${Stat} items=${[['60', t('marks in 2 hours, every time', 'درجة في ساعتين كل مرة')], ['32-44', t('of them are written answers', 'منهم على أسئلة مقالي')], ['16-28', t('are choices, matching, true or false', 'على اختيارات وتوصيل وصح وغلط')]]} />
          <${Kn} items=${L([
            ['The written questions follow the chapters: Q1 is Chapters 1 and 2, Q2 is hardware and software, Q3 is databases and networks.', 'المقالي ماشي بترتيب الـ chapters: السؤال الأول أول فصلين، والتاني hardware و software، والتالت databases وشبكات.'],
            ['Midterms are 1 hour, 20 marks, and stop at Chapter 3 (our Lectures 1, 2, 4 and 5). Their questions come back in finals.', 'الميدتيرم ساعة و 20 درجة، وآخره Chapter 3 (عندنا محاضرات 1 و 2 و 4 و 5). وأسئلته بترجع في الفاينل.'],
            ['<b>No paper asks the labs</b> (Lectures 11 and 12). They have their own 10 marks.', '<b>مفيش ورقة سألت في اللابات</b> (محاضرة 11 و 12). ليها درجاتها العشرة لوحدها.'],
            ['Lecture 3 appears in the three newest finals only, and has no class slides.', 'محاضرة 3 جت في آخر تلات فاينلات بس، ومالهاش سلايدز.']])} />
          <${Hand}>${t('so: learn definitions word for word, and drawings by hand', 'يعني: احفظ التعريفات بالنص، وارسم بإيدك')}</${Hand}>`),
        page(html`<${H2}>${t('The hot list', 'قايمة الأكتر تكرارًا')}</${H2}><${Hot} />
          <div className="hf-isF-legend"><span><i className="hf-isF-c24"></i>${t('finals (of 5)', 'فاينل (من 5)')}</span><span><i className="hf-isF-c25"></i>${t('midterms (of 6)', 'ميدتيرم (من 6)')}</span></div>`, t('The hot list', 'قايمة الأكتر تكرارًا')),
        page(html`
          <${H2}>${t('Same written question, again and again', 'نفس السؤال المقالي كل مرة')}</${H2}>
          <div className="hf-isF-plan hf-in">${[
            ['5', 'The <b>machine instruction cycle</b> (2 finals, 3 midterms)', 'الـ <b>machine instruction cycle</b> (فاينلين و 3 ميدتيرم)'],
            ['4', '<b>DSS</b>: components and operation (3 finals, 1 midterm)', 'الـ <b>DSS</b> بمكوناته (3 فاينل وميدتيرم)'],
            ['4', '<b>RAM and ROM</b> (1 final, 3 midterms)', 'مقارنة <b>الـ RAM والـ ROM</b> (فاينل و 3 ميدتيرم)'],
            ['4', '<b>Database and DBMS</b> (4 finals)', 'الفرق بين <b>الـ database والـ DBMS</b> (4 فاينل)'],
            ['4', '<b>Define</b>: domain, schema, dictionary... (4 finals)', 'سؤال <b>عرّف</b>: الـ domain والـ schema (4 فاينل)'],
            ['3', '<b>Systems development</b> stages (3 midterms)', 'مراحل <b>تطوير الأنظمة</b> (3 ميدتيرم)'],
            ['3', '<b>Proprietary, off-the-shelf</b> (3 finals)', 'الـ <b>proprietary والـ off-the-shelf</b> (3 فاينل)']
          ].map((x, i) => html`<div key=${i}><b className="m">${x[0]}</b><p>${T(x[A ? 2 : 1])}</p></div>`)}</div>
          ${p('Two papers each: the five activities, IS and IT, TPS with MIS and ERP, e-commerce and e-business, intranet and extranet, the OS, topology, bandwidth.', 'في ورقتين: الخمس أنشطة، والـ IS والـ IT، والـ TPS وأخواته، والـ e-commerce، والـ intranet، والـ OS، والـ topology، والـ bandwidth.')}`),

        // Lecture 1
        know(1, ['From raw facts to knowledge', 'من حقايق خام لـ knowledge'], [
          ['<b>Data</b>: raw facts. <b>Information</b>: facts organized so that they have value beyond the facts themselves.', 'الـ <b>data</b> حقايق خام. والـ <b>information</b> حقايق اترتبت فبقى ليها قيمة أكبر من نفسها.'],
          ['<b>Process</b>: a set of logically related tasks. <b>Knowledge</b>: awareness and understanding of a set of information.', 'الـ <b>process</b> مجموعة مهام مرتبطة منطقيًا. والـ <b>knowledge</b> وعي وفهم لمجموعة معلومات.'],
          ['35, 42, 29, 18 are data. Their average, 124 / 4 = <b>31</b>, is information.', 'الأربع درجات 35 و 42 و 29 و 18 داتا. ومتوسطهم <b>31</b> معلومة.'],
          ['Types of data: alphanumeric, image, audio, video.', 'أنواع الداتا: حروف وأرقام، وصور، وصوت، وفيديو.'],
          ['<b>11 characteristics</b>: accessible, accurate, complete, economical, flexible, relevant, reliable, secure, simple, timely, verifiable.', 'الـ <b>11 صفة</b>:<span class="ltr">accessible, accurate, complete, economical, flexible, relevant, reliable, secure, simple, timely, verifiable</span>'],
          ['<b>GIGO</b>: wrong data in, wrong information out. <b>Overload</b>: too much to see what matters.', 'مصطلح <b>GIGO</b>: داتا غلط تطلّع معلومات غلط. والـ <b>overload</b> معلومات كتير تتوّه.'],
          ['Its value: how far it helps decision makers achieve their organization\'s goals.', 'قيمة المعلومة: بتساعد أصحاب القرار يحققوا أهداف المؤسسة قد إيه.']], true),
        fig('is-fig15', 'Figure 1.5: practise this drawing', 'شكل 1.5: اتدرب على الرسمة دي'),
        know(1, ['The system around the data', 'النظام اللي حوالين الداتا'], [
          ['<b>IS</b>: interrelated components that collect, manipulate, store and disseminate data and information, with feedback, to meet an objective.', 'الـ <b>IS</b> أجزاء مترابطة بتجمع وتعالج وتخزن وتنشر الداتا والمعلومات، ومعاها feedback، عشان هدف.'],
          ['Examples: ATMs, airline and course reservation. It can be <b>manual</b> or computerized.', 'أمثلة: ماكينة الـ ATM، وحجز الطيران، وتسجيل المواد. وممكن يبقى <b>يدوي</b>.'],
          ['<b>CBIS</b>, six parts: hardware, software, databases, telecommunications, people, procedures. People matter most.', 'الـ <b>CBIS</b> ست أجزاء: أجهزة، وبرامج، وقواعد بيانات، واتصالات، وناس، وإجراءات. والناس أهمهم.'],
          ['<b>Procedures</b>: strategies, policies, methods and rules for using the CBIS.', 'الـ <b>procedures</b> استراتيجيات وسياسات وطرق وقواعد الاستخدام.'],
          ['<b>Intranet</b>: people inside the organization. <b>Extranet</b>: selected outsiders, authorized resources only.', 'الـ <b>intranet</b> لناس المؤسسة. والـ <b>extranet</b> لناس مختارة من بره، على المصرح بيه بس.'],
          ['<b>Types of IS</b>: personal, group, enterprise.', 'أنواع الـ IS: شخصي، وجماعي، ومؤسسي.'],
          ['<b>IT</b> is the technology part; the IS adds people and procedures ‡.', 'الـ <b>IT</b> جزء التكنولوجيا بس، والـ IS بيزود الناس والإجراءات ‡.']]),
        page(html`<${LT} n=${1} />
          ${watch('The exam swaps two words: "An <b>intranet</b> allows selected outsiders..." is <b>false</b>. Outsiders means <b>extranet</b>.', 'الامتحان بيبدّل كلمتين: لو الجملة قالت إن الـ <b>intranet</b> لناس من بره تبقى <b>غلط</b>. اللي من بره ليهم الـ <b>extranet</b>.')}
          ${mq('l1a', /critical for data used in accounting/)}`),

        // Lecture 2
        know(2, ['Same opening, different ending', 'نفس البداية والنهاية مختلفة'], [
          ['They all start: "an organized collection of people, procedures, software, databases, and devices...". <b>Learn the ending.</b>', 'كلهم بيبدأوا بنفس الجملة عن الناس والـ procedures والـ software. <b>احفظ النهاية.</b>'],
          ['<b>TPS</b>: ...used to record completed business transactions. Example: payroll.', 'الـ <b>TPS</b> بيسجل المعاملات اللي خلصت، زي المرتبات.'],
          ['<b>MIS</b>: ...provides routine information to managers and decision makers.', 'الـ <b>MIS</b> بيدي معلومات روتينية للمديرين وأصحاب القرار.'],
          ['<b>DSS</b>: ...supports problem-specific decision making.', 'الـ <b>DSS</b> بيساعد في قرار لمشكلة محددة.'],
          ['<b>KMS</b>: ...create, store, share and use the organization\'s knowledge and experience.', 'الـ <b>KMS</b> بيعمل ويخزن ويشارك معرفة وخبرة المؤسسة.'],
          ['<b>ERP</b> is the exception: a set of integrated programs that manages the vital operations of a multisite, global organization.', 'الـ <b>ERP</b> هو الاستثناء: برامج متكاملة بتدير العمليات الحيوية لمؤسسة عالمية بكل فروعها.'],
          ['<b>Expert system</b>: makes suggestions like an expert in a field. One of six AI elements, with robotics, vision, natural language, learning, neural networks.', 'الـ <b>expert system</b> بيقترح زي الخبير، وهو واحد من ست عناصر للـ AI زي الـ robotics والـ neural networks.']], true),
        fig('is-dss', 'Figure 1.11: the DSS, part by part', 'شكل 1.11: الـ DSS جزء جزء'),
        know(2, ['Selling online, and building systems', 'البيع أونلاين، وبناء الأنظمة'], [
          ['<b>E-commerce</b>: any business transaction executed electronically. Cases: B2B, B2C, C2C, business to public sector, consumers to public sector.', 'الـ <b>e-commerce</b> أي معاملة تجارية إلكترونية. وحالاتها B2B و B2C و C2C، ومع القطاع العام من شركات أو مستهلكين.'],
          ['<b>M-commerce</b>: mobile, wireless devices place the orders.', 'الـ <b>m-commerce</b> الطلب من أجهزة موبايل لاسلكية.'],
          ['<b>E-business</b>: IS and the Internet for <b>all</b> business tasks. E-commerce is a part of it.', 'الـ <b>e-business</b> لـ <b>كل</b> شغل الشركة، والـ e-commerce جزء منه.'],
          ['<b>Systems development</b>: creating or modifying existing business systems.', 'الـ <b>systems development</b> إنشاء أو تعديل أنظمة الشغل.'],
          ['<b>Outsourcing</b>: focus on what you do best, give the rest to expert companies.', 'الـ <b>outsourcing</b> ركز في اللي بتعرفه، وسلّم الباقي لشركة خبيرة.'],
          ['<b>Pyramid</b> from the base: enterprise systems, then MIS and DSS, then knowledge and special-purpose systems.', 'الـ <b>هرم</b> من تحت: أنظمة المؤسسة، وبعدها الـ MIS والـ DSS، وبعدها إدارة المعرفة.'],
          ['<b>Virtual reality</b>: a real or imagined place, seen in 3D. <b>Multimedia</b>: images, sound, effects.', 'الـ <b>virtual reality</b> مكان حقيقي أو خيالي 3D. والـ <b>multimedia</b> صور وصوت ومؤثرات.']]),
        page(html`<${LT} n=${2} /><${H2}>${t('Which system is it?', 'ده أنهي نظام؟')}</${H2}>
          <${Sort} id="l2s" bins=${[['TPS', 'TPS'], ['MIS', 'MIS'], ['DSS', 'DSS']]} items=${[
            [t('Pay checks for this month', 'مرتبات الشهر ده'), 0], [t('The usual monthly sales report', 'تقرير المبيعات الشهري المعتاد'), 1],
            [t('Should we open a branch here?', 'نفتح فرع هنا ولا لأ؟'), 2], [t('A completed customer payment', 'عميل دفع وخلص'), 0],
            [t('A model with outside data', 'نموذج معاه داتا من بره'), 2], [t('Routine facts for a manager', 'معلومات روتينية للمدير'), 1]]} />
          ${watch('"Always outsource" is <b>false</b>: it is an option. "DSS is mostly for executives" is <b>false</b> ‡. Both came in 2024/25.', 'كلمة <b>always</b> مع الـ outsourcing تبقى <b>غلط</b>. وإن الـ DSS للإدارة العليا بس، <b>غلط</b> برضه ‡. الاتنين جم في فاينل 24/25.')}`),

        // Lecture 3
        know(3, ['The chapter with no slides', 'المحاضرة اللي مالهاش سلايدز'], [
          ['<b>Value chain</b>: a series of activities that an organization performs to transform inputs into outputs in such a way that the value of the input is increased.', 'الـ <b>value chain</b> سلسلة أنشطة بتحوّل الـ inputs لـ outputs بحيث إن قيمة الـ input تزيد.'],
          ['<b>Reengineering</b>: fundamental rethinking and radical redesign of business processes to improve cost, quality, speed and service.', 'الـ <b>reengineering</b> إعادة تفكير وتصميم جذري للشغل عشان التكلفة والجودة والسرعة والخدمة.'],
          ['<b>Culture</b>: shared values, beliefs and behaviors within an organization.', 'الـ <b>culture</b> قيم ومعتقدات وسلوكيات مشتركة جوه المؤسسة.'],
          ['<b>Competitive advantage</b>: a long-term, significant benefit over competitors.', 'الـ <b>competitive advantage</b> ميزة كبيرة وطويلة المدى على المنافسين.'],
          ['Organizations of <b>every size</b> use IS to improve business operations.', 'المؤسسات <b>بكل الأحجام</b> بتستخدم الـ IS عشان تحسّن شغلها.'],
          ['<b>Five primary activities</b>: inbound logistics, operations, outbound logistics, marketing and sales, service.', 'الخمس أنشطة الأساسية: استلام، وتصنيع، وتوصيل، وتسويق وبيع، وخدمة.'],
          ['Support ‡: infrastructure, human resources, technology development, procurement.', 'المساعدة ‡: إدارة، وموارد بشرية، وتطوير تكنولوجيا، ومشتريات.']], true),
        fig('is-supply-chain', 'Final 2024/25, 5 marks: draw the supply chain activities', 'جه مقالي بـ 5 درجات في 24/25: ارسم أنشطة الـ supply chain'),
        page(html`<${LT} n=${3} /><${H2}>${t('Pairs, forces and three numbers', 'أزواج وقوى وتلات أرقام')}</${H2}>
          <${Kn} items=${L([
            ['<b>Reengineering</b> is one radical jump; <b>continuous improvement</b> is small constant steps ‡.', 'الـ <b>reengineering</b> قفزة جذرية، والـ <b>continuous improvement</b> خطوات صغيرة مستمرة ‡.'],
            ['<b>Outsourcing</b>: work goes out. <b>On-demand computing</b>: rented resources ‡. <b>Downsizing</b>: fewer employees ‡.', 'الـ <b>outsourcing</b> الشغل بره. والـ <b>on-demand</b> موارد بالإيجار ‡. والـ <b>downsizing</b> موظفين أقل ‡.'],
            ['<b>Five forces</b>: rivalry, new entrants, customers\' power, substitutes ‡, suppliers\' power ‡.', 'القوى الخمسة: المنافسة، والداخلين الجداد، وقوة العملاء، والبدائل ‡، وقوة الموردين ‡.'],
            ['<b>Productivity</b> ‡ = output / input: 30 billed hours of 40 = 75%. <b>ROI</b> ‡: 20,000 profit on 100,000 = 20%.', 'الـ <b>productivity</b> ‡: 30 ساعة من 40 يعني <bdi dir="ltr">75%</bdi>. والـ <b>ROI</b> ‡: ربح 20,000 على 100,000 يعني <bdi dir="ltr">20%</bdi>.'],
            ['<b>TCO</b> ‡: all costs over the system\'s life, not only the price.', 'الـ <b>TCO</b> ‡: كل التكاليف طول عمر النظام، مش السعر بس.']])} />
          <${Hand}>${t('"only large" and "no impact" are both false', 'جملتين only large و no impact الاتنين غلط')}</${Hand}>`),

        // Lecture 4
        know(4, ['Inside the box', 'جوه الصندوق'], [
          ['<b>Hardware</b>: machinery that assists in input, processing, storage and output. Six components: CPU, input, output, communications, primary and secondary storage.', 'الـ <b>hardware</b> أجهزة بتساعد في الـ input والـ processing والتخزين والـ output. ست مكونات، أولهم الـ CPU.'],
          ['<b>CPU</b>: sequences and executes instructions = ALU + control unit + registers.', 'الـ <b>CPU</b> بيرتب الـ instructions وينفذها، وفيه ALU و control unit و registers.'],
          ['<b>ALU</b>: mathematical calculations and logical <b>comparisons</b>.', 'الـ <b>ALU</b> حسابات و <b>مقارنات</b> منطقية.'],
          ['<b>Control unit</b>: accesses instructions, <b>decodes</b> them and <b>coordinates</b> the flow of data.', 'الـ <b>control unit</b> بيجيب الـ instructions، ويعمل <b>decode</b>، و <b>ينسق</b> حركة الداتا.'],
          ['<b>Bus</b>: circuits that route data and instructions. <b>Microcode</b>: predefined elementary circuits and operations.', 'الـ <b>bus</b> بينقل الداتا والـ instructions. والـ <b>microcode</b> عمليات بسيطة متعرفة من قبل.'],
          ['Nanosecond: a billionth of a second. Picosecond: a trillionth. <b>MIPS</b>: millions of instructions per second.', 'الـ nanosecond جزء من مليار من الثانية، والـ picosecond من تريليون. والـ <b>MIPS</b> ملايين instructions في الثانية.'],
          ['<b>GHz</b>: billions of cycles per second. 3.2 GHz = 3.2 billion.', 'الـ <b>GHz</b> مليارات cycles في الثانية. يعني <bdi dir="ltr">3.2 GHz</bdi> بـ 3.2 مليار.']], true),
        fig('is-cycle', 'Figure 3.2: fetch, decode, execute, store', 'رسمة 3.2: الأربع خطوات وهي شغالة'),
        know(4, ['Memory, and many processors', 'الذاكرة وكتر الـ processors'], [
          ['8 bits = 1 byte. Then KB, MB, GB, TB, PB, EB: each <b>1,024</b> times the last. 1 GB = 1,024 MB.', 'كل <bdi dir="ltr">8 bits</bdi> بـ byte، وبعدها كل وحدة <b>1,024</b> مرة قد اللي قبلها. يعني <bdi dir="ltr">1 GB = 1,024 MB</bdi>'],
          ['<b>SRAM</b>: registers and caches. <b>DRAM</b>: main memory. <b>DDR SDRAM</b>: doubles the transfer rate.', 'الـ <b>SRAM</b> للـ registers والـ caches. والـ <b>DRAM</b> للـ main memory. والـ <b>DDR SDRAM</b> بتضاعف معدل النقل.'],
          ['<b>Cache</b>: reached more rapidly than main memory. Found there = hit; not = miss.', 'الـ <b>cache</b> ذاكرة أسرع من الـ main memory. لقاه يبقى hit، مالقاهوش يبقى miss.'],
          ['<b>Multiprocessing</b>: simultaneous execution of two or more instructions. <b>Parallel computing</b>: the same task on multiple processors, for faster results (SIMD, MIMD). <b>Massively parallel</b>: hundreds or thousands.', 'الـ <b>multiprocessing</b> تنفيذ اتنين instructions أو أكتر في نفس الوقت. والـ <b>parallel</b> نفس الـ task على كذا processor عشان أسرع (طرقه SIMD و MIMD). والـ <b>massively parallel</b> مئات أو آلاف.'],
          ['<b>Grid</b>: a collection of computers, often of multiple owners, working in a coordinated manner on a common problem.', 'الـ <b>grid</b> مجموعة كمبيوترات غالبًا لكذا مالك، شغالة بتنسيق على مشكلة مشتركة.'],
          ['<b>Coprocessor</b>: does special instructions while the CPU works on something else. <b>Multicore</b>: two or more independent cores.', 'الـ <b>coprocessor</b> أوامر معينة والـ CPU شغال في غيرها. والـ <b>multicore</b> كذا core مستقلين.'],
          ['<b>Cloud</b>: a giant cluster acting as host; services: infrastructure, platform, application.', 'الـ <b>cloud</b> عبارة عن cluster ضخم شغال host، وخدماته infrastructure و platform و application.']]),
        page(html`<${LT} n=${4} /><${H2}>${t('Four look-alikes', 'أربعة شبه بعض')}</${H2}>
          <${Match} id="l4m" left=${['Grid', 'Parallel', 'Multiprocessing', 'Cloud']}
            right=${L([['The same task on several processors, faster', 'نفس الـ task على كذا processor عشان أسرع'], ['Saving your files on Google Drive', 'بتحفظ ملفاتك على Google Drive'], ['Computers of many owners, one common problem', 'كمبيوترات لكذا مالك على مشكلة واحدة'], ['Two or more instructions at the same time', 'أمرين أو أكتر في نفس الوقت']])} answer=${[2, 0, 3, 1]} />
          ${watch('Final 2024/25 gave the <b>grid</b> definition and called it cloud: <b>false</b>. Many owners means grid.', 'فاينل 24/25 كتب تعريف الـ <b>grid</b> وسماه cloud، والإجابة <b>غلط</b>. لو قال ملك كذا شخص أو مؤسسة يبقى grid.')}
          ${p('Finals 2022/23 and 2023/24: <b>define</b> these, and multitasking.', 'فاينل 22/23 و 23/24 طلبوا <b>تعريف</b> الكلمات دي، ومعاهم الـ multitasking (برامج، محاضرة 6).')}`),

        // Lecture 5
        know(5, ['Where data sleeps', 'الداتا بتنام فين'], [
          ['Secondary storage beats memory in three: <b>nonvolatile</b>, greater <b>capacity</b>, greater <b>economy</b>.', 'الـ secondary storage أحسن من الـ memory في تلاتة: <b>مش بتتمسح</b>، و <b>أكبر</b>، و <b>أرخص</b>.'],
          ['<b>Magnetic</b>: tape for backup, hard disk, RAID (rebuilds data if a drive fails), virtual tape.', 'الـ <b>magnetic</b>: شريط للـ backup، و hard disk، و RAID بيرجّع الداتا لو drive عطل.'],
          ['<b>Optical</b> (laser): CD-ROM cannot change, CD-R once, CD-RW many times, DVD holds more.', 'الـ <b>optical</b> بالليزر: الـ CD-ROM مايتغيرش، والـ CD-R مرة، والـ CD-RW كذا مرة، والـ DVD أكبر.'],
          ['<b>Solid state</b>: data in chips, like a USB flash drive.', 'الـ <b>solid state</b> داتا في chips زي الفلاشة.'],
          ['<b>Attached</b>: one computer. <b>NAS</b>: devices on a network. <b>SAN</b>: a high-speed network just for storage. <b>Storage as a service</b>: rented over the Internet.', 'الـ <b>attached</b> لجهاز واحد. والـ <b>NAS</b> على الـ network. والـ <b>SAN</b> شبكة سريعة للتخزين بس. وفيه تخزين بالإيجار من النت.'],
          ['CD 740 MB on the slide (really about 700 ‡), DVD 4.7 GB, HVD up to 200 GB.', 'السعات: الـ CD بـ 740 ميجا في السلايد (المظبوط حوالي 700 ‡)، والـ DVD بـ 4.7 جيجا، والـ HVD لحد 200 جيجا.']], true),
        fig('is-access', 'Find record 10: tape or hard disk?', 'هات record رقم 10: شريط ولا hard disk؟'),
        page(html`<${LT} n=${5} /><${H2}>${t('Getting data in and out', 'الداتا داخلة وخارجة')}</${H2}>
          <${Kn} items=${L([
            ['<b>Data entry</b>: human-readable to machine-readable. <b>Data input</b>: moves that into the system.', 'الـ <b>data entry</b> بيحوّل لشكل الجهاز يقراه. والـ <b>data input</b> بينقله لجوه السيستم.'],
            ['<b>Source data automation</b>: capturing and editing data <b>where it is originally created</b>, ready for the computer, for accuracy and timeliness.', 'الـ <b>source data automation</b> ناخد الداتا ونعدلها <b>في مكانها الأصلي</b> وتدخل الكمبيوتر على طول، عشان الدقة والوقت.'],
            ['<b>MICR</b>: checks. <b>POS</b>: shops. <b>Bar code</b>: must be seen. <b>RFID</b>: a tag read from a distance, no contact, no line of sight.', 'الـ <b>MICR</b> للشيكات، والـ <b>POS</b> للمحلات، والـ <b>bar code</b> لازم يتشاف، والـ <b>RFID</b> من بعيد من غير لمس.'],
            ['Printer: output only. Touch screen: both.', 'الـ printer للـ output بس. والـ touch screen الاتنين.'],
            ['Eight types: handheld, portable, <b>thin client</b> (cheap, centrally managed, no drives), desktop, workstation, server, mainframe, supercomputer.', 'الأنواع تمانية من الـ handheld للـ supercomputer. والـ <b>thin client</b> رخيص وإدارته مركزية ومن غير drives.']])} />
          ${watch('"Input devices include all of the following <b>except</b>": the <b>printer</b> (Final 2025/26).', 'سؤال "input devices except" إجابته الـ <b>printer</b> (فاينل 25/26).')}`),

        // Lecture 6
        know(6, ['The software you never thank', 'البرامج اللي محدش بيشكرها'], [
          ['<b>Programs</b>: sequences of instructions. <b>Documentation</b>: describes what they do.', 'الـ <b>programs</b> تعليمات بالترتيب. والـ <b>documentation</b> شرح لوظايفها.'],
          ['<b>System software</b>: operating systems, utility programs, middleware. <b>Application software</b> serves the user.', 'الـ <b>system software</b> تلاتة: OS و utilities و middleware. والـ <b>application software</b> بيخدم المستخدم.'],
          ['<b>Spheres</b>: personal, workgroup, enterprise. <b>Linux</b> runs in all three (1991, open source).', 'الـ <b>spheres</b> تلاتة: شخصي، وفريق، ومؤسسة. والـ <b>Linux</b> بيشتغل فيهم كلهم.'],
          ['<b>Kernel</b>: the heart of the OS. <b>Platform</b>: hardware configuration + systems software.', 'الـ <b>kernel</b> قلب الـ OS. والـ <b>platform</b> هي الـ hardware ومعاه الـ systems software.'],
          ['<b>API</b>: applications request OS services through it. It gives hardware independence.', 'الـ <b>API</b> البرامج بتطلب من خلاله خدمات الـ OS، وبيدي استقلال عن الـ hardware.'],
          ['<b>Virtual memory</b> ‡: swapping parts of programs and data between memory and disk.', 'الـ <b>virtual memory</b> ‡ تبديل أجزاء بين الـ memory والـ disk.'],
          ['<b>Middleware</b>: messaging that lets different applications communicate. Its use: EAI.', 'الـ <b>middleware</b> رسايل بتخلي البرامج المختلفة تتكلم. واستخدامه اسمه EAI.'],
          ['Interfaces: command-based (text) or GUI (icons, menus).', 'الواجهة نوعين: أوامر نصية، أو GUI بأيقونات وقوايم.']], true),
        fig('is-os-layers', 'Figure 4.4: where the OS stands', 'رسمة 4.4: الـ OS واقف فين'),
        page(html`<${H2}>${t('Many of what?', 'كتير من إيه؟')}</${H2}>
          <${Match} id="l6m" left=${['Multitasking', 'Time-sharing', 'Multiprocessing', 'Scalability']}
            right=${L([['Many CPUs, one program', 'كذا CPU لبرنامج واحد'], ['Many programs at once', 'كذا برنامج في نفس الوقت'], ['More users, still smooth', 'المستخدمين بيزيدوا والشغل ماشي'], ['Many people, one system', 'كذا شخص على نفس الجهاز']])} answer=${[1, 3, 0, 2]} />
          ${mq('l6a', /requesting services through/)}`),

        // Lecture 7
        know(7, ['Made for you, or made for everyone', 'متفصّل ليك ولا جاهز للكل'], [
          ['<b>Proprietary</b>: one-of-a-kind, for a specific application, owned by the one who uses it. <b>Off-the-shelf</b>: made by vendors for common needs.', 'الـ <b>proprietary</b> فريد ومعمول لغرض معين وملك اللي بيستخدمه. والـ <b>off-the-shelf</b> جاهز لاحتياجات مشتركة.'],
          ['<b>Personal</b> software: one user. <b>Suite</b>: a bundle, like Microsoft Office.', 'الـ <b>personal</b> لمستخدم واحد. والـ <b>suite</b> برامج في حزمة زي Microsoft Office.'],
          ['<b>Workgroup</b> software supports teamwork. <b>Groupware</b> is its collaboration part.', 'الـ <b>workgroup</b> بيدعم شغل الفريق. والـ <b>groupware</b> جزء التعاون منه.'],
          ['<b>Enterprise</b>: benefits the whole organization (payroll, order entry, ERP).', 'الـ <b>enterprise</b> للمؤسسة كلها، زي المرتبات والـ ERP.'],
          ['<b>Syntax</b>: the set of rules of a programming language. <b>Compiler</b>: converts source code into machine language, then it is executed.', 'الـ <b>syntax</b> قواعد لغة البرمجة. والـ <b>compiler</b> بيحوّل الـ source code لـ machine language، وبعدها يتنفذ.'],
          ['<b>Generations</b>: machine, assembly, high-level, query and database, natural and intelligent.', 'الأجيال الخمسة:<span class="ltr">machine, assembly, high-level, query/database, natural</span>'],
          ['<b>Bug</b>: a defect that keeps a program from performing as designed.', 'الـ <b>bug</b> عيب بيمنع البرنامج يشتغل زي ما اتصمم.'],
          ['<b>SaaS</b> ‡: subscribe to software delivered over the Web.', 'الـ <b>SaaS</b> ‡ اشتراك في برنامج عن طريق الويب.']], true),
        fig('is-free-days', 'Free of charge is not free to modify', 'ببلاش مش معناها مسموح تعدّل'),
        page(html`<${LT} n=${7} /><${H2}>${t('Read the license', 'اقرا الـ license')}</${H2}>
          <${Match} id="l7m" left=${['Per server', 'Per seat', 'Site', 'Perpetual', 'Subscription']}
            right=${L([['Used for a period of time', 'استخدام لمدة معينة'], ['Limited by the number of CALs', 'على قد عدد الـ CALs'], ['Used indefinitely', 'استخدام للأبد'], ['Each device has its license', 'كل جهاز ليه الـ license بتاعه'], ['Everyone at one location', 'كل اللي في مكان واحد']])} answer=${[1, 3, 4, 2, 0]} />
          ${watch('"<b>Freeware</b> makes its source code available" is <b>false</b>. That is open source. Freeware: free, but not modifiable.', 'لو قال إن الـ <b>freeware</b> بيدّيك الـ source code تبقى <b>غلط</b>. ده الـ open source. الـ freeware ببلاش بس ما يتعدلش.')}`),

        // Lecture 8
        know(8, ['Tables with rules', 'جداول ليها قواعد'], [
          ['<b>Hierarchy</b>: bits, characters, fields, records, files, database. A <b>record</b> is related fields; a <b>file</b> is related records.', 'التسلسل من الصغير:<span class="ltr">bits → characters → fields → records → files → database</span>'],
          ['<b>Entity</b>: a class of people, places or things. <b>Attribute</b>: its characteristic (column). <b>Data item</b>: one value (cell).', 'الـ <b>entity</b> فئة ناس أو أماكن أو حاجات. والـ <b>attribute</b> صفة (عمود). والـ <b>data item</b> قيمة (خانة).'],
          ['<b>Primary key</b>: uniquely identifies the record. Employee number, not last name.', 'الـ <b>primary key</b> بيحدد الـ record بشكل فريد. رقم الموظف مش اسمه.'],
          ['<b>Database approach</b>: many programs share a pool of related data. Traditional: each system has its own files.', 'الـ <b>database approach</b> برامج كتير على داتا واحدة مشتركة. والتقليدي كل نظام بملفاته.'],
          ['<b>Plus</b>: less redundancy, integrity, easier updating, sharing, protection. <b>Minus</b>: complex, harder to recover, more expensive.', '<b>المميزات</b>: تكرار أقل، وسلامة، وتعديل أسهل، ومشاركة، وحماية. <b>العيوب</b>: تعقيد، ورجوع أصعب بعد العطل، وتكلفة.'],
          ['<b>Relational model</b>: two-dimensional tables called relations. Row = record, column = attribute.', 'الـ <b>relational model</b> جداول اسمها relations. الصف record والعمود attribute.'],
          ['<b>DBA</b>: skilled professional who directs all activities of the database.', 'الـ <b>DBA</b> متخصص بيدير كل أنشطة الـ database.']], true),
        fig('is-db-approach', 'Figure 5.4: the drawing they ask for', 'رسمة 5.4: اللي بتتطلب في الامتحان'),
        page(html`<${LT} n=${8} /><${H2}>${t('Designing it, running it', 'تصميمها وتشغيلها')}</${H2}>
          <${Kn} items=${L([
          ['Four design questions: <b>content</b>, <b>access</b>, <b>logical structure</b>, <b>physical organization</b>.', 'أربع أسئلة للتصميم: الداتا إيه، ولمين، ومترتبة إزاي، وموجودة فين.'],
          ['<b>Logical design</b>: abstract model of the needs. <b>Physical design</b>: tunes it for performance and cost.', 'الـ <b>logical design</b> نموذج مجرد. والـ <b>physical design</b> بيظبطه للأداء والتكلفة.'],
          ['<b>ER diagram</b>: entities and their relationships in basic graphical symbols.', 'الـ <b>ER diagram</b> رسمة الـ entities والعلاقات برموز بسيطة.'],
          ['<b>Data cleanup</b>: find and fix inconsistencies.', 'الـ <b>data cleanup</b> ندوّر على التناقضات ونصلحها.'],
          ['<b>DDL</b> describes the data (it writes the schema). <b>DML</b> manipulates it. <b>SQL</b>: the standard query language.', 'الـ <b>DDL</b> بيوصف الداتا وبيكتب الـ schema. والـ <b>DML</b> بيتعامل معاها. والـ <b>SQL</b> اللغة القياسية.'],
          ['<b>Concurrency control</b>: many users, one record, same time.', 'الـ <b>concurrency control</b> لما اتنين أو أكتر عايزين نفس الـ record في نفس الوقت.'],
          ['DBMS types: flat file, single user (Access), multiple users (Oracle, Sybase, IBM).', 'أنواع الـ DBMS: الـ flat file، ومستخدم واحد زي Access، ومستخدمين كتير زي Oracle.']])} />
          ${watch('<b>Joining</b>: combines two or more tables. If the sentence says "common data attributes", the answer is <b>linking</b>.', 'الـ <b>joining</b> بيجمع جدولين أو أكتر. ولو الجملة فيها "common data attributes" تبقى <b>linking</b>.')}`),

        // Lecture 9
        know(9, ['Old data, new answers', 'داتا قديمة وإجابات جديدة'], [
          ['<b>Data warehouse</b>: a database holding business information from many sources in the enterprise, to support decisions. <b>Data mart</b>: a subset of it.', 'الـ <b>data warehouse</b> معلومات الشغل من مصادر كتير عشان قرارات الإدارة. والـ <b>data mart</b> جزء منه.'],
          ['<b>Data mining</b>: automated discovery of patterns and relationships in a data warehouse.', 'الـ <b>data mining</b> اكتشاف أوتوماتيك للأنماط والعلاقات جوه الـ data warehouse.'],
          ['<b>OLAP</b>: software that lets users explore data from a number of different perspectives.', 'الـ <b>OLAP</b> برنامج تستكشف بيه الداتا من زوايا مختلفة.'],
          ['<b>Predictive analysis</b>: historical data + assumptions about the future = predicted outcomes.', 'الـ <b>predictive analysis</b> داتا قديمة ومعاها افتراضات، والناتج توقع.'],
          ['<b>BI</b>: gather enough of the right information in time, analyze it, improve the business. <b>Competitive intelligence</b>: competitors only.', 'الـ <b>BI</b> تجمع معلومات صح وفي وقتها وتحللها عشان الشغل يتحسن. والـ <b>competitive intelligence</b> عن المنافسين بس.'],
          ['<b>Distributed</b>: data over several connected databases. <b>Replicated</b>: a duplicate set of frequently used data.', 'الـ <b>distributed</b> داتا متوزعة ومتوصلة. والـ <b>replicated</b> نسخة من اللي بيتستخدم كتير.'],
          ['<b>DaaS</b>: stored on the provider\'s servers, administered by the provider.', 'الـ <b>DaaS</b> على سيرفرات الـ provider وهو اللي بيديرها.']], true),
        fig('is-warehouse', 'Figure 5.22, box by box', 'شكل 5.22 مربع مربع'),
        page(html`<${LT} n=${9} /><${H2}>${t('OLAP or data mining?', 'ده OLAP ولا data mining؟')}</${H2}>
          <${Sort} id="l9s" bins=${[['OLAP', 'OLAP'], ['DM', 'data mining']]} items=${[
            [t('Top-down, query-driven', 'من فوق لتحت وبيبدأ بسؤال'), 0], [t('Bottom-up, discovery-driven', 'من تحت لفوق وبيبدأ بالاكتشاف'), 1],
            [t('The user must trust the tools', 'المستخدم لازم يثق في الأدوات'), 1], [t('Repetitive testing of the user\'s theories', 'بتختبر نظرياتك كذا مرة'), 0],
            [t('The tool finds "tea and biscuits" alone', 'الأداة لقت الشاي مع البسكويت لوحدها'), 1], [t('Needs much human ingenuity', 'محتاج ذكاء كتير من الإنسان'), 0]]} />
          ${watch('Same purpose, both of them: data analysis and decision making. "Reveal <b>hidden patterns</b> and trends" (Final 2024/25) = data mining.', 'الهدف واحد في الاتنين: تحليل الداتا والقرار. وجملة "hidden patterns" في فاينل 24/25 معناها data mining.')}`),

        // Lecture 10
        know(10, ['Getting the message across', 'الرسالة توصل'], [
          ['<b>System</b>: message, sender, receiver, medium, protocol (the rules both sides follow).', 'الاتصال خمس أجزاء: رسالة، ومرسل، ومستقبل، ووسط، و protocol (القواعد).'],
          ['<b>Guided media</b>: twisted-pair, coaxial, fiber-optic. <b>Wireless</b>: microwave, radio, infrared.', 'الـ <b>guided</b> كابلات تلات أنواع. والـ <b>wireless</b> في الهوا: microwave و radio و infrared.'],
          ['<b>Simplex</b>: one direction. <b>Half-duplex</b>: both, in turns. <b>Full-duplex</b>: both at once.', 'الـ <b>simplex</b> اتجاه واحد. والـ <b>half-duplex</b> اتجاهين بالدور. والـ <b>full-duplex</b> اتجاهين مع بعض.'],
          ['<b>Modem</b>: digital to analog and back. <b>Multiplexer</b>: many sources, one channel. <b>Front-end processor</b>: relieves the host.', 'الـ <b>modem</b> بيحوّل. والـ <b>multiplexer</b> كذا مصدر على قناة. والـ <b>front-end processor</b> بيشيل عن الـ host.'],
          ['By distance: <b>PAN</b> one person, <b>LAN</b> office or building, <b>MAN</b> campus or city, <b>WAN</b> large regions.', 'حسب المسافة: الـ <b>PAN</b> لشخص، والـ <b>LAN</b> لمبنى، والـ <b>MAN</b> لمدينة، والـ <b>WAN</b> لمناطق كبيرة.'],
          ['<b>OSI</b>, 7 to 1: Application, Presentation, Session, Transport, Network, Data Link, Physical.', 'طبقات الـ <b>OSI</b> من فوق:<span class="ltr">Application, Presentation, Session, Transport, Network, Data Link, Physical</span>'],
          ['Joining layer: <b>bridge</b> 2, <b>router</b> 3, <b>gateway</b> 4. <b>EDI</b>: direct, or through a clearinghouse.', 'التوصيل: الـ <b>bridge</b> عند 2، والـ <b>router</b> عند 3، والـ <b>gateway</b> عند 4.']], true),
        fig('is-topology', 'Break each network and see who survives', 'اكسر كل شبكة وشوف مين يفضل شغال'),
        page(html`<${LT} n=${10} />
          ${mq('l10a', /Which topology connects all devices/)}
          ${mq('l10b', /divided into two broad categories/)}`),

        // Lecture 11
        know(11, ['Three programs, one hour', 'تلات برامج في ساعة'], [
          ['No past paper asks the labs. Expect practical work on the computer.', 'مفيش ورقة امتحان سألت في اللابات. المتوقع شغل عملي على الجهاز.'],
          ['<b>Word</b>: .docx, 1 inch margins, five views. Print <code>1,4,6-9</code> = 6 pages.', 'الـ <b>Word</b>: هوامش 1 inch وخمس طرق عرض. وطباعة <code>1,4,6-9</code> يعني 6 صفحات.'],
          ['Home / End: the line. With Ctrl: the whole document.', 'زرار Home و End للسطر، ومع Ctrl للمستند كله.'],
          ['<b>PowerPoint</b>: F5 starts the show, F12 is Save As. Handouts: several slides on a page.', 'الـ <b>PowerPoint</b>: زرار F5 يبدأ العرض و F12 للحفظ باسم. والـ handouts كذا شريحة في ورقة.'],
          ['<b>Excel</b>: a formula starts with <code>=</code>. <code>=8*5+3</code> shows 43; without = you see the text.', 'الـ <b>Excel</b>: المعادلة تبدأ بيساوي. يعني <code>=8*5+3</code> تطلع 43، ومن غيرها هتشوف النص.'],
          ['<b>$</b> locks what follows it: $A$2 both, A$2 the row, $A2 the column.', 'الـ <b>$</b> بيثبّت اللي بعده: <code>$A$2</code> الاتنين، و <code>A$2</code> الصف، و <code>$A2</code> العمود.'],
          ['Conditional format "less than 50" leaves 50 out; "between 0 and 50" includes it.', 'التلوين "أقل من 50" مش بيشمل 50، والـ between من 0 لـ 50 بيشملها.']], true),
        fig('is-lab-formula', 'What will the cell show?', 'الخلية هتعرض إيه؟'),
        page(html`<${LT} n=${11} /><${H2}>${t('Be Excel', 'اعمل نفسك Excel')}</${H2}>
          ${p('A1 to A8 hold 9, 7, 6, 7, 8, 4, 3, 9. Tap a blank until it shows the right value.', 'الخلايا من A1 لـ A8 فيها 9 و 7 و 6 و 7 و 8 و 4 و 3 و 9. دوس على الفراغ لحد ما تظهر القيمة الصح.')}
          <${Blanks} id="l11b" parts=${[
            '<code>=SUM(A1:A8)</code> ', { o: ['45', '53', '56'], a: 1 }, '<br><code>=AVERAGE(A1:A8)</code> ', { o: ['6.625', '7', '6.5'], a: 0 },
            '<br><code>=COUNT(A1:A8)</code> ', { o: ['9', '7', '8'], a: 2 }, '<br><code>=MAX(A1:A8)</code> ', { o: ['8', '9', '53'], a: 1 },
            '<br><code>=IF(A1&gt;60,"Pass","Fail")</code> ', { o: ['Pass', 'Fail', 'TRUE'], a: 1 }, '<br><code>=(1+1)=(3-1)</code> ', { o: ['2', 'FALSE', 'TRUE'], a: 2 },
            t('<br><code>=B2*$E$1</code> copied one row down: ', '<br>لو نسخت <code>=B2*$E$1</code> صف لتحت: '), { o: ['=B3*$E$2', '=B3*$E$1', '=B2*$E$1'], a: 1 }]} />
          ${watch('With <code>=IF(B2&gt;60,...)</code>, exactly 60 is a <b>Fail</b>.', 'مع <code>=IF(B2&gt;60,...)</code> اللي جاب 60 بالظبط <b>ساقط</b>.')}`),

        // Lecture 12
        know(12, ['Draw it, then build it', 'ارسمها وبعدين ابنيها'], [
          ['<b>Rectangle</b>: entity. <b>Ellipse</b>: attribute. <b>Diamond</b>: relationship. <b>Underlined</b>: key.', 'المستطيل entity، والبيضاوي attribute، والمعين relationship، والخط تحت الاسم key.'],
          ['<b>Double ellipse</b>: multivalued. <b>Dashed ellipse</b>: derived. <b>Double rectangle</b>: weak entity ‡.', 'البيضاوي المزدوج multivalued، والمتقطع derived، والمستطيل المزدوج weak entity ‡.'],
          ['<b>1:1</b> employee manages department. <b>1:N</b> teacher teaches section. <b>N:M</b> student registers for section.', 'المدير والقسم <bdi dir="ltr">1:1</bdi>، والمدرس والـ sections <bdi dir="ltr">1:N</bdi>، والطلبة والـ sections <bdi dir="ltr">N:M</bdi>.'],
          ['A fact about the pair goes on the <b>diamond</b>: Hours on WORKS_ON.', 'المعلومة اللي بتخص الاتنين مكانها <b>المعين</b>، زي الـ Hours.'],
          ['To tables ‡: 1:N puts the foreign key on the N side; N:M needs a new table.', 'في الجداول ‡: الـ foreign key عند الـ N، والـ <bdi dir="ltr">N:M</bdi> ليها جدول جديد.'],
          ['<b>Access</b>: Tables store, Queries ask, Forms view, Reports print.', 'في <b>Access</b>: الجداول تخزن، والـ queries تسأل، والـ forms تعرض، والـ reports تطبع.'],
          ['Criteria: <code>Is Null</code> missing, <code>Date()-1</code> yesterday, <code>#2/2/2012#</code> that date.', 'الشروط: القيمة الفاضية <code>Is Null</code>، وامبارح <code>Date()-1</code>، والتاريخ بين علامتين #.']], true),
        fig('is-lab-symbols', 'Tap a shape to read it', 'دوس على الشكل واعرف معناه'),
        page(html`<${LT} n=${12} /><${H2}>${t('ONE ... how many?', 'الواحد قصاده كام؟')}</${H2}>
          <${Sort} id="l12s" bins=${[['1:1', '1:1'], ['1:N', '1:N'], ['N:M', 'N:M']]} items=${[
            [t('Department controls projects; a project has one', 'القسم ليه مشاريع كتير، والمشروع ليه قسم واحد'), 1],
            [t('Employees work on many projects, together', 'الموظف في كذا مشروع، والمشروع فيه كذا موظف'), 2],
            [t('One employee manages one department', 'موظف واحد بيدير قسم واحد'), 0],
            [t('A supervisor has many supervisees', 'المشرف ليه كذا موظف، والموظف ليه مشرف واحد'), 1],
            [t('Students register for many sections', 'الطالب في كذا section، والـ section فيها كذا طالب'), 2]]} />
          <${Box} kind="exam" title=${t('Sheet 4 asks', 'شيت 4 بيسأل')}>${p('What is an ER diagram, and its purpose? A structural diagram for database design: it shows the major <b>entities</b> and the <b>relationships</b> among them.', 'يعني إيه ER diagram وفايدته؟ رسمة لتصميم الـ database بتوضح أهم الـ <b>entities</b> و <b>العلاقات</b> بينهم.')}</${Box}>`),

        // the written questions
        page(html`
          <${H2}>${t('The written questions', 'الأسئلة المقالي')}</${H2}>
          ${p('More than half of every final is written. The next pages hold the questions the papers really asked. Answer first, then uncover.', 'أكتر من نص كل فاينل مقالي. الصفحات الجاية فيها الأسئلة اللي جت فعلًا. جاوب الأول، وبعدين اكشف.')}
          <${Meth} title=${t('Three kinds of question (our method)', 'تلات أنواع أسئلة (طريقتنا)')} items=${L([
            ['<b>Define</b>: the lecture\'s sentence, then one example.', '<b>عرّف</b>: جملة المحاضرة بالنص، وبعدها مثال.'],
            ['<b>Compare</b>: define both, then a small table: 3 or 4 rows, then an example of each.', '<b>قارن</b>: عرّف الاتنين، وبعدها جدول صغير من 3 أو 4 صفوف، ومثال لكل واحد.'],
            ['<b>Explain with a diagram</b>: definition, labelled drawing, then one line per box.', '<b>اشرح برسمة</b>: تعريف، ورسمة عليها أسامي، وبعدها سطر لكل صندوق.']])} />
          <${Talk} who="lens">${X('A 5-mark question has about five things I can tick. Give me <b>five separate lines</b>, not one long paragraph.', 'السؤال أبو 5 درجات فيه حوالي 5 حاجات أعلّم عليها. اكتبلي <b>خمس سطور</b>، مش فقرة طويلة.')}</${Talk}>
          <${Hand}>${t('that is our advice, not an official marking scheme', 'دي نصيحتنا، مش نموذج تصحيح رسمي')}</${Hand}>`, t('The written questions', 'الأسئلة المقالي')),

        page(html`<${Ans} id="w1" src="Summer Exam 2026/2027 · Midterm 2026/2027 Form A · 5 marks" q="A company sells electronic devices. Explain how the five basic activities of an Information System are performed in it, with a labeled diagram." pts=${[
          ['<b>Input</b>: gather raw data. The salesperson enters the product, quantity, price and customer.', 'الـ <b>input</b> جمع داتا خام. البياع يدخل المنتج والكمية والسعر والعميل.'],
          ['<b>Processing</b>: convert it into useful outputs. Compute the total, subtract from the stock.', 'الـ <b>processing</b> تحويلها لحاجة مفيدة. احسب الإجمالي واخصم من المخزون.'],
          ['<b>Storage</b>: keep it for later. Save the sale, the invoice and the new quantity.', 'الـ <b>storage</b> حفظها لبعدين. احفظ البيعة والفاتورة والكمية الجديدة.'],
          ['<b>Output</b>: produce useful information. A receipt, a sales report.', 'الـ <b>output</b> معلومات مفيدة. إيصال وتقرير مبيعات.'],
          ['<b>Feedback</b>: output used to change input or processing. Sales fell, so change the price.', 'الـ <b>feedback</b> معلومات بتغيّر الـ input أو الـ processing. المبيعات قلت فغيّر السعر.'],
          ['<b>Draw</b> Input, Processing, Output in a row, Storage under Processing, and the feedback arrow going back to <b>both</b> Input and Processing.', '<b>ارسم</b> التلات صناديق في صف، والـ storage تحت الـ processing، وسهم الـ feedback راجع <b>للاتنين</b> الأولانيين.']]} />`),
        page(html`<${Tag}>${t('Our variant', 'نسخة من عندنا')}</${Tag}><${H2}>${t('Now a pharmacy', 'المرة دي صيدلية')}</${H2}>
          <${Match} id="w1v" left=${['Input', 'Processing', 'Storage', 'Output', 'Feedback']}
            right=${L([['The bill is printed', 'الفاتورة بتتطبع'], ['A report says a drug runs out weekly, so they order more', 'التقرير قال إن دوا بيخلص كل أسبوع، فطلبوا أكتر'], ['The drug and quantity are scanned', 'الدوا والكمية اتقروا بالـ scanner'], ['The sale stays in the database', 'البيعة اتحفظت في الـ database'], ['Price times quantity', 'السعر في الكمية']])} answer=${[2, 4, 3, 0, 1]} />
          ${p('Midterm 2022/2023 Model A also asked <b>the role of feedback</b>: it corrects errors and keeps the system moving toward its objective.', 'ميدتيرم 2022/2023 نموذج A سأل كمان عن <b>دور الـ feedback</b>: بيصلح الأخطاء ويخلي النظام ماشي ناحية هدفه.')}
          <${Hand}>${t('any company works: only the nouns change', 'أي شركة تنفع، الأسماء بس اللي بتتغير')}</${Hand}>`),

        page(html`<${Tag}>${t('Finals 2025/26 and 2022/23 · 4 marks', 'فاينل 25/26 و 22/23 · أربع درجات')}</${Tag}><${H2}>${t('IS or IT?', 'الـ IS ولا الـ IT؟')}</${H2}>
          <${Cmp} id="w2" heads=${['', 'IS', 'IT']} rows=${[
            [t('What', 'إيه هو'), t('Components that collect, process, store, output, with feedback', 'أجزاء بتجمع وتعالج وتخزن وتطلّع، ومعاها feedback'), t('Hardware, software, databases, networks ‡', 'أجهزة وبرامج و databases وشبكات ‡')],
            [t('Scope', 'النطاق'), t('IT + people + procedures ‡', 'الـ IT ومعاه ناس وإجراءات ‡'), t('A part of the IS ‡', 'جزء من الـ IS ‡')],
            [t('Computer?', 'كمبيوتر؟'), t('Manual or computerized', 'يدوي أو بالكمبيوتر'), t('Always computers and networks ‡', 'دايمًا كمبيوتر وشبكات ‡')],
            [t('Example', 'مثال'), t('Course registration, with its staff and rules', 'تسجيل المواد بموظفينه وقواعده'), t('The university\'s servers and network', 'سيرفرات وشبكة الكلية')]]} />
          <${Hand}>${t('IT is the kitchen; the IS is the restaurant (ours)', 'الـ IT المطبخ، والـ IS المطعم كله (تشبيه من عندنا)')}</${Hand}>`),
        page(html`<${Tag}>${t('Final 2024/25 · 5 marks', 'فاينل 24/25 · خمس درجات')}</${Tag}><${H2}>${t('Six parts of a CBIS', 'الست مكونات بتوع الـ CBIS')}</${H2}>
          ${p('Tick the six basic components. Two are traps.', 'علّم على الست مكونات. فيه فخين.')}
          <${Builder} id="w3" items=${[
            ['Hardware: equipment for input, processing, output', 'الـ hardware: أجهزة للـ input والـ processing والـ output', true], ['Feedback', 'الـ feedback', false],
            ['Software: the programs', 'الـ software: البرامج', true], ['Databases: organized facts and information', 'الـ databases: حقايق ومعلومات متنظمة', true],
            ['Knowledge', 'الـ knowledge', false], ['Telecommunications: networks and the Internet', 'الـ telecommunications: الشبكات والإنترنت', true],
            ['People: the most important element', 'الناس: أهم عنصر', true], ['Procedures: policies, methods, rules', 'الـ procedures: سياسات وطرق وقواعد', true]]} />`),
        page(html`<${Tag}>${t('Final 2023/24 · Midterm 2022/23 B', 'فاينل 23/24 · ميدتيرم 22/23 نموذج B')}</${Tag}><${H2}>${t('Intranet and extranet', 'الـ intranet والـ extranet')}</${H2}>
          <${Cmp} id="w4" heads=${['', 'Intranet', 'Extranet']} rows=${[
            [t('Users', 'مين'), t('People within the organization', 'ناس المؤسسة'), t('Also selected outsiders: partners, customers', 'كمان ناس مختارة من بره: شركاء وعملاء')],
            [t('Reach', 'بيوصل لإيه'), t('Internal resources', 'الموارد الداخلية'), t('Only authorized resources', 'المصرح بيه بس')],
            [t('Used for', 'الاستخدام'), t('News, files, project work', 'أخبار وملفات ومشاريع'), t('A supplier checks stock; a customer follows an order', 'مورد يشوف المخزون، وعميل يتابع طلبه')]]} />
          ${p('Both use Web technologies and are private. The Internet is open to all.', 'الاتنين بتكنولوجيا الويب وخاصين. والـ Internet مفتوح للكل.')}
          ${p('The same midterm: <b>data</b> are raw, the input; <b>information</b> is organized, the output, and it helps a decision.', 'ونفس الميدتيرم: الـ <b>data</b> خام وهي الـ input، والـ <b>information</b> متنظمة وهي الـ output وبتساعد في القرار.')}`),

        page(html`<${Ans} id="w5" src="Summer Exam 2026/2027 · Finals 2023/2024, 2022/2023 · Midterm 2023/2024 Model B" q="What is decision support system (DSS)? Explain with a diagram its components and operation." pts=${[
          ['<b>Definition</b>: an organized collection of people, procedures, software, databases and devices that support problem-specific decision making.', '<b>التعريف</b>: مجموعة منظمة من ناس و procedures و software و databases وأجهزة بتساعد في قرار لمشكلة محددة.'],
          ['<b>Model base</b>: models that support the decision maker.', 'الـ <b>model base</b>: نماذج بتساعد متخذ القرار.'],
          ['<b>Database</b>: facts and information to assist the decision.', 'الـ <b>database</b>: حقايق ومعلومات للقرار.'],
          ['<b>User interface (dialogue manager)</b>: how users interact with it.', 'الـ <b>user interface (dialogue manager)</b>: المستخدم بيتعامل من خلاله.'],
          ['<b>Operation</b>: question, DBMS brings facts, MMS runs a model, result returns, the user tries again. The <b>person</b> decides.', '<b>الشغل</b>: سؤال، والـ DBMS يجيب الداتا، والـ MMS يشغّل model، والنتيجة ترجع. والقرار <b>للإنسان</b>.'],
          ['<b>Draw</b> DBMS and MMS in the centre; Database and Model base above; Internet, user interface and external database below. Two-way arrows.', '<b>ارسم</b> الـ DBMS والـ MMS في النص، وفوقهم الـ database والـ model base، وتحتهم التلات صناديق، والأسهم رايحة جاية.']]} />`),
        page(html`<${Tag}>${t('Final 2024/25 · 5 marks', 'فاينل 24/25 · خمس درجات')}</${Tag}><${H2}>${t('Define MIS, TPS, ERP...', 'عرّف الـ MIS والـ TPS والـ ERP')}</${H2}>
          <div dir="ltr"><${Blanks} id="w6" parts=${[
            '<b>TPS</b>: used to record ', { o: ['routine', 'completed', 'future'], a: 1 }, ' business transactions.<br><b>MIS</b>: provides ', { o: ['routine', 'secret', 'expert'], a: 0 }, ' information to managers and decision makers.<br><b>ERP</b>: a set of ', { o: ['separate', 'personal', 'integrated'], a: 2 }, ' programs that manages vital business operations.<br><b>E-business</b>: IS and the Internet for ', { o: ['all', 'some', 'sales'], a: 0 }, ' business-related tasks.']} /></div>
          <${Hand}>${t('TPS records, MIS reports, ERP integrates', 'الأول بيسجل، والتاني بيعمل تقارير، والتالت بيربط الكل')}</${Hand}>
          ${p('Finals 2025/26 and 2022/23 asked the <b>differences</b>: add one example each.', 'فاينل 25/26 و 22/23 سألوا عن <b>الفروق</b>: زوّد مثال لكل واحد.')}`),
        page(html`<${Tag}>${t('Finals 2025/26 and 2023/24 · 4 marks', 'فاينل 25/26 و 23/24 · أربع درجات')}</${Tag}><${H2}>${t('E-commerce and e-business', 'الـ e-commerce والـ e-business')}</${H2}>
          <${Cmp} id="w7" heads=${['', 'E-commerce', 'E-business']} rows=${[
            [t('What', 'إيه هو'), t('Business transactions executed electronically', 'معاملات تجارية إلكترونية'), t('IS and the Internet for all business tasks', 'الـ IS والإنترنت لكل شغل الشركة')],
            [t('Scope', 'النطاق'), t('Narrower: a part of e-business', 'أضيق: جزء من الـ e-business'), t('Broader: goes beyond e-commerce', 'أوسع من الـ e-commerce')],
            [t('Work', 'الشغل'), t('Outward: sales, orders, delivery, service', 'لبره: بيع وطلبات وتوصيل وخدمة'), t('Also inside: accounting, finance, HR, manufacturing', 'كمان لجوه: حسابات وموارد بشرية وتصنيع')],
            [t('Example', 'مثال'), t('Buying a phone online', 'شراء موبايل أونلاين'), t('The shop runs staff and stock online', 'المحل بيدير موظفينه ومخزونه أونلاين')]]} />`),
        page(html`<${Tag}>${t('Midterms 2026/27 B, 2023/24 A, 2022/23 A', 'ميدتيرم 26/27 و 23/24 و 22/23')}</${Tag}><${H2}>${t('The five stages', 'المراحل الخمسة')}</${H2}>
          <${Order} id="w8" mix=${[2, 0, 4, 1, 3]} steps=${[
            ['Investigation: understand the problem', 'الـ investigation: نفهم المشكلة'], ['Analysis: understand solutions', 'الـ analysis: نفهم الحلول'], ['Design: select and plan the best solution', 'الـ design: نختار ونخطط أحسن حل'],
            ['Implementation: place the solution into effect', 'الـ implementation: ننفذ الحل'], ['Maintenance and review: evaluate results', 'الـ maintenance and review: نقيّم النتايج']]} />
          ${p('In the drawing, arrows also go <b>back</b> from each stage to the earlier ones.', 'في الرسمة فيه كمان أسهم <b>راجعة</b> من كل مرحلة للي قبلها.')}`),
        page(html`<${Ans} id="w10" src="Finals 2025/2026, 2022/2023 · Midterms 2026/2027 B, 2023/2024 A, 2022/2023 B" q="State and explain with a diagram how a machine instruction cycle be executed." pts=${[
          ['<b>Fetch</b> (I-time): the control unit gets the next instruction and its data from memory.', 'الـ <b>fetch</b> (في الـ I-time): الـ control unit يجيب الـ instruction والداتا من الـ memory.'],
          ['<b>Decode</b> (I-time): the control unit interprets it and sends signals to the right place.', 'الـ <b>decode</b> (في الـ I-time): يفهمها ويبعت الإشارات للمكان الصح.'],
          ['<b>Execute</b> (E-time): the ALU calculates or compares.', 'الـ <b>execute</b> (في الـ E-time): الـ ALU يحسب أو يقارن.'],
          ['<b>Store</b> (E-time): the result goes to registers or memory. Then the cycle repeats.', 'الـ <b>store</b> (في الـ E-time): النتيجة تروح للـ registers أو الـ memory، وبعدها الـ cycle تتكرر.'],
          ['<b>Draw</b> the control unit beside the ALU, registers under them, memory at the bottom. Arrow up at fetch, down at store.', '<b>ارسم</b> الـ control unit جنب الـ ALU، وتحتهم الـ registers، وتحت خالص الـ memory. سهم طالع في الـ fetch ونازل في الـ store.']]} />`),
        page(html`<${Tag}>${t('Final 2023/24 · three midterms', 'فاينل 23/24 · تلات ميدتيرمات')}</${Tag}><${H2}>${t('RAM and ROM', 'الـ RAM والـ ROM')}</${H2}>
          <${Cmp} id="w11" heads=${['', 'RAM', 'ROM']} rows=${[
            [t('Power off', 'الكهربا قطعت'), t('Volatile: contents lost', 'بتتمسح (volatile)'), t('Nonvolatile: contents stay', 'بتفضل (nonvolatile)')],
            [t('Work', 'الشغل'), t('Read and write', 'قراية وكتابة'), t('Mainly read', 'قراية بس في العادي')],
            [t('Use', 'الاستخدام'), t('Programs and data in use now', 'البرامج والداتا الشغالة دلوقتي'), t('Fixed start-up instructions ‡', 'تعليمات البداية الثابتة ‡')],
            [t('Types', 'الأنواع'), 'SRAM, DRAM, SDRAM (DDR), EDO', 'ROM, PROM, EPROM']]} />
          ${watch('"State the types" is half the question. Do not stop after "volatile".', 'جملة "state the types" نص السؤال. ماتقفش عند كلمة volatile.')}`),
        page(html`<${Tag}>${t('Summer Exam 2026/2027 · 5 marks', 'امتحان الصيف 26/27 · خمس درجات')}</${Tag}><${H2}>${t('Primary and secondary storage', 'الـ primary والـ secondary')}</${H2}>
          <${Cmp} id="w13" heads=${['', 'Primary', 'Secondary']} rows=${[
            [t('Function', 'الوظيفة'), t('Holds what the CPU uses now', 'اللي الـ CPU شغال عليه دلوقتي'), t('Keeps programs and data for a long time', 'حفظ طويل للبرامج والداتا')],
            [t('Speed', 'السرعة'), t('Very fast: nanoseconds ‡', 'سريعة جدًا: nanoseconds ‡'), t('Slower: milliseconds for a hard disk ‡', 'أبطأ: milliseconds للـ hard disk ‡')],
            [t('Power off', 'قطع الكهربا'), t('RAM is lost; ROM stays', 'الـ RAM بتضيع والـ ROM بتفضل'), t('Nothing is lost', 'مفيش حاجة بتضيع')],
            [t('Examples', 'أمثلة'), 'RAM, ROM, cache', t('Tape, hard disk, CD, DVD, flash', 'شريط و hard disk و CD وفلاشة')]]} />
          ${p('Final 2024/25: <b>sequential access</b>, in order, SASDs, tape. <b>Direct access</b>, any order, DASDs, hard disk. Types by technology: magnetic, optical, solid state.', 'فاينل 24/25: الـ <b>sequential</b> بالترتيب زي الشريط (SASDs). والـ <b>direct</b> بأي ترتيب زي الـ hard disk (DASDs). والأنواع: magnetic و optical و solid state.')}`),

        page(html`<${Ans} id="w14" src="Summer Exam 2026/2027 · Final 2024/2025 · 5 marks" q="What is an operating system? Draw a diagram showing its relationship to application software and hardware. Explain three functions." pts=${[
          ['<b>Definition</b>: a set of programs that control the hardware and act as an interface with applications.', '<b>التعريف</b>: مجموعة برامج بتتحكم في الـ hardware وبتشتغل interface مع البرامج.'],
          ['<b>Draw</b> four layers: users, application software, operating system, hardware. Two-way arrows; write API above the OS.', '<b>ارسم</b> أربع طبقات من فوق: users، وبعدها البرامج، وبعدها الـ OS، وتحت الـ hardware. واكتب API فوق الـ OS.'],
          ['<b>Memory</b>: controls access and maximizes the available memory.', 'الـ <b>memory</b>: بيتحكم في الوصول ويستغلها لأقصى حد.'],
          ['<b>Processing tasks</b>: multitasking, time-sharing, multiprocessing, scalability.', 'الـ <b>tasks</b>: أكتر من برنامج، وأكتر من شخص، وأكتر من CPU، وزيادة المستخدمين.'],
          ['<b>Files</b>: available when needed, protected from unauthorized users.', 'الـ <b>files</b>: موجودة وقت ما تحتاجها ومحمية من اللي مش مصرح له.'],
          ['The other five: hardware functions, user interface, hardware independence, networking, access control.', 'الخمسة الباقيين: وظايف الجهاز، والواجهة، والاستقلال عن الـ hardware، والشبكات، والتحكم في الدخول.']]} />`),
        page(html`<${Tag}>${t('Final 2025/26 · 4 marks', 'فاينل 25/26 · أربع درجات')}</${Tag}><${H2}>${t('Utility programs, with examples', 'الـ utility programs بأمثلة')}</${H2}>
          ${p('Role: they help to perform maintenance or correct problems with a computer system.', 'دورها: بتساعد في الصيانة أو تصليح مشاكل الكمبيوتر.')}
          <${Match} id="w15" left=${L([['Hardware', 'الـ hardware'], ['Virus', 'الفيروسات'], ['File compression', 'ضغط الملفات'], ['Pop-up blocker', 'منع الـ pop-up'], ['Network', 'الشبكات']])}
            right=${['WinZip ‡', 'ping ‡', 'AVG Anti-Virus', 'Disk Defragmenter ‡', t('In the Web browser ‡', 'جوه الـ browser ‡')]} answer=${[3, 2, 0, 4, 1]} />
          ${p('Two more types: server and mainframe; other (a screen reader ‡).', 'وفيه نوعين كمان: server and mainframe، و other زي الـ screen reader ‡.')}
          ${p('<b>OS and utility</b> (2022/23): the OS manages the whole computer; a utility does one maintenance job when needed ‡.', '<b>الـ OS والـ utility</b> في 22/23: الـ OS بيدير الجهاز كله، والـ utility شغلانة صيانة واحدة وقت اللزوم ‡.')}`),
        page(html`<${Tag}>${t('Finals 2025/26, 2024/25, 2022/23', 'فاينل 25/26 و 24/25 و 22/23')}</${Tag}><${H2}>${t('Proprietary, off-the-shelf', 'الـ proprietary والـ off-the-shelf')}</${H2}>
          <${Cmp} id="w16" heads=${['', 'Proprietary', 'Off-the-shelf']} rows=${[
            [t('What', 'إيه هو'), t('One-of-a-kind, owned by its user', 'فريد وملك اللي بيستخدمه'), t('Made by vendors for common needs', 'جاهز لاحتياجات مشتركة')],
            [t('Fit', 'مناسب؟'), t('Exactly what you need; easier to modify', 'اللي محتاجه بالظبط وتعديله أسهل'), t('May lack features, or have unused ones', 'ممكن ناقص أو فيه زيادة')],
            [t('Cost, time', 'التكلفة والوقت'), t('Long time, many resources', 'وقت طويل وموارد كتير'), t('Lower initial cost', 'أرخص في البداية')],
            [t('Quality', 'الجودة'), t('Your staff must support it', 'الدعم على فريقك إنت'), t('Tested by many customers', 'عملاء كتير جربوه')],
            [t('Example', 'مثال'), t('Amazon.com Web site software', 'برنامج موقع Amazon.com'), 'Microsoft Office']]} />`),
        page(html`<${Tag}>${t('Summer Exam 2026/2027 · Final 2023/24', 'امتحان الصيف 26/27 · فاينل 23/24')}</${Tag}><${H2}>${t('Two more software questions', 'كمان سؤالين software')}</${H2}>
          <${Two} a=${['Workgroup', t('Supports <b>teamwork</b>, in one place or around the world. E-mail, group scheduling, shared work.', 'بيدعم <b>شغل الفريق</b> في مكان واحد أو متوزعين. زي الإيميل وجدولة المواعيد.')]} b=${['Groupware', t('Helps groups work together more <b>efficiently and effectively</b>. Microsoft Exchange Server.', 'بيخلي المجموعة تشتغل مع بعض <b>بكفاءة وفاعلية</b> أكتر. زي Microsoft Exchange Server.')]} />
          ${p('No differences are listed: groupware is the communication part.', 'المحاضرة معرّفة الاتنين من غير فروق. الـ groupware جزء التواصل من الـ workgroup.')}
          <${Sort} id="w17" bins=${[['Open', 'Open source'], ['Free', 'Freeware'], ['Share', 'Shareware']]} items=${[
            [t('Free, may be modified', 'ببلاش ومسموح تعدّل'), 0], [t('Free, no source', 'ببلاش بس من غير source code'), 1], [t('A trial period, then a fee', 'تجربة وبعدها فلوس'), 2], [t('Linux, MySQL, Firefox', 'أمثلته Linux و MySQL و Firefox'), 0], [t('Adobe Reader', 'مثاله Adobe Reader'), 1]]} />`),

        page(html`<${Ans} id="w18" src="Summer Exam 2026/2027 · Finals 2024/2025, 2023/2024, 2022/2023" q="How would you define the terms: database, database management system? Draw a diagram showing a relationship between database, applications software and users." pts=${[
          ['<b>Database</b>: an organized collection of data or related data.', 'الـ <b>database</b>: مجموعة منظمة من الداتا أو الداتا المترابطة.'],
          ['<b>DBMS</b>: a group of programs that manipulate the database and provide an <b>interface</b> between it and its users and other application programs.', 'الـ <b>DBMS</b>: مجموعة برامج بتتعامل مع الـ database وبتوفر <b>interface</b> بينها وبين المستخدمين والبرامج التانية.'],
          ['One is the data, the other is the software that manages it.', 'الأولى هي الداتا، والتاني هو البرنامج اللي بيديرها.'],
          ['<b>Draw</b> top to bottom: Database, DBMS, application programs, users. Two-way arrows.', '<b>ارسم</b> من فوق لتحت: الـ database، وبعدها الـ DBMS، وبعدها البرامج، وبعدها الـ users، والأسهم رايحة جاية.'],
          ['The programs <b>never touch</b> the files directly: they ask the DBMS.', 'البرامج <b>مابتلمسش</b> الملفات مباشرة، بتطلب من الـ DBMS.'],
          ['<b>Example</b>: student records are the database; Access or Oracle is the DBMS.', '<b>مثال</b>: داتا الطلبة هي الـ database، و Access أو Oracle هو الـ DBMS.']]} />`),
        page(html`<${Tag}>${t('Finals 2025/26, 2024/25, 2023/24, 2022/23', 'أربع فاينلات ورا بعض')}</${Tag}><${H2}>${t('Define each of the following', 'سؤال: عرّف كل واحد')}</${H2}>
          <${Match} id="w19" left=${['Schema', 'Domain', 'Dictionary', 'DDL', 'Primary key', 'Record', 'OLAP']}
            right=${L([['Uniquely identifies the record', 'بيحدد الـ record بشكل فريد'], ['Describes the entire database', 'بيوصف الـ database كلها'], ['Explore data from many perspectives', 'تستكشف الداتا من زوايا كتير'], ['Allowable values for an attribute', 'القيم المسموح بيها للـ attribute'], ['Commands that define the data', 'أوامر بتعرّف وتوصف الداتا'], ['Detailed description of all the data', 'وصف تفصيلي لكل الداتا'], ['Related data fields', 'مجموعة fields مرتبطة']])} answer=${[1, 3, 5, 4, 0, 6, 2]} />
          ${p('2022/23 also asked <b>data mining</b>: Lecture 9 has the sentence.', 'فاينل 22/23 سأل كمان عن الـ <b>data mining</b>، وجملته في محاضرة 9.')}`),
        page(html`<${Tag}>${t('Final 2025/26 · Summer Exam 2026/2027', 'فاينل 25/26 · امتحان الصيف 26/27')}</${Tag}><${H2}>${t('Operations, items, attributes', 'العمليات والـ attribute والـ item')}</${H2}>
          <${Kn} items=${L([
            ['<b>Selecting</b> eliminates rows. <b>Projecting</b> eliminates columns.', 'الـ <b>selecting</b> بيشيل صفوف. والـ <b>projecting</b> بيشيل أعمدة.'],
            ['<b>Joining</b> combines tables. <b>Linking</b> uses a shared attribute.', 'الـ <b>joining</b> بيجمع جداول. والـ <b>linking</b> بـ attribute مشترك.'],
            ['<b>Attribute</b>: Last name. <b>Data items</b>: Johns, Buckley, Fiske.', 'الـ <b>attribute</b> زي Last name. والـ <b>data items</b> زي Johns و Fiske.']])} />
          <${Box} kind="pencil" title=${t('Your turn (our numbers)', 'دورك (أرقام من عندنا)')}>
            ${p('A Students table has 120 rows and 6 columns. Select the 30 students of level 1, then project name and phone.', 'جدول الطلبة 120 صف و 6 أعمدة. اعمل select لـ 30 طالب في سنة أولى، وبعدها project للاسم والتليفون.')}
            <${Blanks} id="w20" parts=${[t('After selecting: ', 'بعد الـ selecting: '), { o: ['120 × 2', '30 × 6', '30 × 2'], a: 1 }, t('<br>After projecting: ', '<br>بعد الـ projecting: '), { o: ['30 × 2', '120 × 2', '30 × 6'], a: 0 }]} /></${Box}>`),

        page(html`<${Ans} id="w21" src="Summer Exam 2026/2027 · Final 2022/2023" q="What is meant by network topology? Briefly discuss its types." pts=${[
          ['<b>Topology</b>: the shape or structure of a network, including the arrangement of the communication links and hardware devices.', 'الـ <b>topology</b>: شكل أو هيكل الشبكة، بما فيه ترتيب الـ links والأجهزة.'],
          ['<b>Star</b>: all devices connect through one central <b>hub node</b>. Hub fails: nobody communicates.', 'الـ <b>star</b>: كله على <b>hub node</b> في النص. لو وقع محدش يتواصل.'],
          ['<b>Bus</b>: a common <b>backbone</b>. Everyone sees the broadcast, only the intended recipient accepts it.', 'الـ <b>bus</b>: فيه <b>backbone</b> مشترك. الكل شايف الرسالة وصاحبها بس ياخدها.'],
          ['<b>Mesh</b>: many paths, hopping from node to node. Very robust.', 'الـ <b>mesh</b>: طرق كتير والرسالة بتنط من node لـ node. قوية جدًا.'],
          ['Also in the slides: <b>ring</b> (closed circle), <b>hierarchical</b> (tree), <b>hybrid</b> (a mix ‡).', 'وفي السلايدز كمان: الـ <b>ring</b> دايرة، والـ <b>hierarchical</b> شجرة، والـ <b>hybrid</b> خليط ‡.'],
          ['<b>Draw</b> each one, even if it is not asked.', '<b>ارسم</b> كل واحدة، حتى لو ماطلبش.']]} />`),
        page(html`<${Tag}>${t('Finals 2023/24 and 2022/23 · 4 marks each', 'فاينل 23/24 و 22/23 · أربع درجات')}</${Tag}><${H2}>${t('Architecture and bandwidth', 'الـ architecture والـ bandwidth')}</${H2}>
          <${Two} a=${['Client/server', t('<b>Servers</b> dedicated to special functions, accessible by all computers. Draw clients, network, server.', 'فيه <b>servers</b> متخصصة لكل الأجهزة. ارسم clients وشبكة و server.')]} b=${['Peer-to-peer', t('No dedicated server: each device is <b>both client and server</b>. Draw nodes all joined.', 'مفيش server مخصوص: كل جهاز <b>client و server</b>. ارسم أجهزة متوصلة ببعض.')]} />
          <${Kn} items=${L([
            ['<b>Channel bandwidth</b>: the rate at which data is exchanged, in bits per second (bps).', 'الـ <b>channel bandwidth</b> معدل تبادل الداتا، وبيتقاس بالـ bps.'],
            ['<b>Why</b>: capacity is directly proportional to bandwidth (Shannon), and organizations need it high for their volume and speed.', '<b>ليه مهم</b>: السعة بتتناسب طرديًا معاه (Shannon)، والمؤسسات محتاجاه عالي للحجم والسرعة.'],
            ['Types: narrowband, and <b>broadband</b> (always on, faster than dial-up).', 'أنواعه: narrowband، و <b>broadband</b> شغال دايمًا وأسرع من الـ dial-up.']])} />
          <${Box} kind="pencil" title=${t('Your turn (our numbers) ‡', 'دورك (أرقام من عندنا) ‡')}><${Blanks} id="w22" parts=${[t('8,400,000 bits at 56,000 bps take ', 'ملف 8,400,000 bits على 56,000 bps ياخد '), { o: ['15 s', '150 s', '1,500 s'], a: 1 }]} /></${Box}>`),

        // showdowns
        page(html`<${Fireside} sub=${t('Lecture 2 meets Lecture 9', 'محاضرة 2 قابلت محاضرة 9')} />
          <${Chat} names=${['DSS', 'Data mining']} lines=${A ? [
            [0, 'المدير عنده <b>مشكلة محددة</b> فبييجي يسألني.'], [1, 'أنا محدش بيسألني. بلاقي <b>الأنماط</b> لوحدي في الـ warehouse.'],
            [0, 'عندي model base. غيّر الأرقام وجرّب تاني.'], [1, 'وأنا بشتغل من تحت لفوق، بالاكتشاف.'],
            [0, 'بس لا أنا ولا إنت بناخد القرار.'], [1, 'صح. القرار <b>للإنسان</b>. إحنا بنساعد.']]
            : [[0, 'A manager has a <b>specific problem</b>, so he asks me.'], [1, 'Nobody asks me. I find the <b>patterns</b> alone, in the warehouse.'],
              [0, 'I have a model base. Change the numbers, try again.'], [1, 'I work bottom-up, by discovery.'],
              [0, 'But neither of us takes the decision.'], [1, 'True. The <b>person</b> decides. We only support.']]} />`, t('Showdowns', 'مواجهات')),
        page(html`<${Fireside} sub=${t('Lecture 6 meets Lecture 8', 'محاضرة 6 قابلت محاضرة 8')} />
          <${Chat} names=${['OS', 'DBMS']} lines=${A ? [
            [0, 'أنا واقف بين البرامج والـ <b>hardware</b>.'], [1, 'وأنا واقف بين البرامج والـ <b>database</b>.'],
            [0, 'البرامج بتكلمني من الـ <b>API</b>.'], [1, 'وبتكلمني من الـ <b>DML</b> والـ SQL.'],
            [0, 'يبقى إحنا الاتنين interface.'], [1, 'بالظبط. واللي بيترسم في النص في الرسمتين هو <b>إحنا</b>.']]
            : [[0, 'I stand between the programs and the <b>hardware</b>.'], [1, 'I stand between the programs and the <b>database</b>.'],
              [0, 'Programs reach me through the <b>API</b>.'], [1, 'They reach me through a <b>DML</b> such as SQL.'],
              [0, 'So we are both an interface.'], [1, 'Yes. In both exam drawings we are the box in the middle.']]} />`),
        page(html`<${H2}>${t('Who am I?', 'أنا مين؟')}</${H2}>${p('Seven voices from seven lectures.', 'سبع أصوات من سبع محاضرات.')}
          <${Match} id="who" left=${['Extranet', 'Outsourcing', 'Control unit', 'RFID', 'Middleware', 'Syntax', 'Full-duplex']}
            right=${L([['I decode, then I coordinate', 'أنا بعمل decode وبعدها بنسّق'], ['Both of us talk at the same time', 'إحنا الاتنين بنتكلم مع بعض'], ['I am the rules of a language', 'أنا قواعد لغة برمجة'], ['I let selected outsiders in', 'أنا بدخّل ناس مختارة من بره'], ['I carry messages between applications', 'أنا بنقل رسايل بين البرامج'], ['I give the work to experts', 'أنا بسلّم الشغل لشركة خبيرة'], ['I am read with no line of sight', 'أنا بتقري من غير ما تتشاف']])} answer=${[3, 5, 0, 6, 4, 2, 1]} />`),

        // the exam corner
        page(html`<${Tag}>${t('Exam corner · Lectures 1 and 5', 'ركن الامتحان · محاضرة 1 و 5')}</${Tag}>${mq('x1', /characteristic of good information/)}${mq('x4', /used to enter printed text/)}`, t('The exam corner', 'ركن الامتحان')),
        page(html`<${Tag}>${t('Exam corner · Lectures 2 and 8', 'ركن الامتحان · محاضرة 2 و 8')}</${Tag}>${mq('x3', /connects its sales, accounting/)}${mq('x6', /What does .bit. stand for/)}`),
        page(html`<${Tag}>${t('Exam corner · Lectures 3 and 4', 'ركن الامتحان · محاضرة 3 و 4')}</${Tag}>${mq('l3a', /example of a competitive advantage provided/)}${mq('x5', /Which statement best describes parallel/)}`),
        page(html`<${Tag}>${t('Exam corner · Lecture 8', 'ركن الامتحان · محاضرة 8')}</${Tag}>${mq('l8a', /combine two or more tables through common/)}${mq('l8b', /key concept of the database approach/)}`),
        page(html`<${Tag}>${t('Exam corner · true or false', 'ركن الامتحان · صح وغلط')}</${Tag}>
          ${p('Statements from Finals 2025/26 and 2024/25, in English like the paper.', 'جمل من فاينل 25/26 و 24/25، بالإنجليزي زي الورقة.')}
          <${TFq} id="xtf" items=${TF.slice(0, 3)} />`),
        page(html`<${Tag}>${t('Exam corner · true or false', 'ركن الامتحان · صح وغلط')}</${Tag}>
          <${TFq} id="xtf2" items=${TF.slice(3)} />
          <${Grow} /><${Hand}>${t('False? Say the right word before you tap.', 'غلط؟ قول الكلمة الصح قبل ما تدوس.')}</${Hand}>`),

        // exam day
        page(html`<${H2}>${t('Exam day: 120 minutes', 'يوم الامتحان: 120 دقيقة')}</${H2}>
          ${p('Our plan, for a paper with 40 written marks and 20 choices.', 'خطة من عندنا لورقة فيها 40 درجة مقالي و 20 اختياري.')}
          <div className="hf-isF-plan hf-in">${[
            ["5'", 'Read everything. Mark the questions you know by heart.', 'اقرا الورقة كلها، وعلّم على اللي حافظه.'],
            ["20'", 'The 20 choices, one minute each.', 'العشرين اختياري، دقيقة لكل واحد.'],
            ["80'", 'The written part: 2 minutes a mark. A 5-mark question gets 10.', 'المقالي: دقيقتين للدرجة. سؤال الـ 5 درجات ياخد 10 دقايق.'],
            ["15'", 'Go back: labels on every drawing, an example for every definition.', 'ارجع راجع: أسامي على كل رسمة، ومثال لكل تعريف.']
          ].map((x, i) => html`<div key=${i}><b className="m" dir="ltr">${x[0]}</b><p>${T(x[A ? 2 : 1])}</p></div>`)}</div>
          <${Box} kind="watch" title=${t('Marks people lose', 'درجات بتضيع')}>
            ${p('The feedback arrow goes to <b>two</b> boxes. RAM and ROM need their <b>types</b>. "Always" and "only" are usually <b>false</b>. Intranet is <b>inside</b>.', 'سهم الـ feedback بيروح <b>لصندوقين</b>. والـ RAM والـ ROM لازم <b>أنواعهم</b>. وكلمتين always و only غالبًا <b>غلط</b>. والـ intranet <b>جوه</b>.')}</${Box}>`, t('Exam day', 'يوم الامتحان')),

        page(html`<${Bullets} items=${L([
          ['Data raw, information organized, knowledge understood.', 'الـ data خام، والـ information متنظمة، والـ knowledge فهم.'],
          ['Input, processing, storage, output, feedback.', 'الأنشطة: إدخال، ومعالجة، وتخزين، وإخراج، و feedback.'],
          ['CBIS: hardware, software, databases, telecommunications, people, procedures.', 'الـ CBIS: أجهزة، وبرامج، و databases، واتصالات، وناس، وإجراءات.'],
          ['TPS records, MIS routine reports, DSS specific problem, ERP integrated programs.', 'الـ TPS بيسجل، والـ MIS روتيني، والـ DSS مشكلة محددة، والـ ERP متكامل.'],
          ['Investigation, analysis, design, implementation, maintenance and review.', 'المراحل: فحص، وتحليل، وتصميم، وتنفيذ، وصيانة ومراجعة.'],
          ['Value chain: the value of the input is increased. Reengineering: radical redesign.', 'الـ value chain بتزود القيمة. والـ reengineering تصميم جذري.'],
          ['Fetch, decode, execute, store.', 'الـ cycle: هات، وافهم، ونفّذ، وخزّن.'],
          ['RAM volatile, ROM not. Each unit is 1,024 of the last.', 'الـ RAM بتتمسح والـ ROM لأ. وكل وحدة 1,024 من اللي قبلها.'],
          ['Grid: many owners. Parallel: same task. Multiprocessing: many instructions.', 'الـ grid كذا مالك، والـ parallel نفس الـ task، والـ multiprocessing كذا instruction.']])} />`, t('Bullet points', 'الخلاصة')),
        page(html`<${Bullets} items=${L([
          ['The OS sits between applications and hardware; applications ask through the API.', 'الـ OS بين البرامج والـ hardware، والطلب من الـ API.'],
          ['Open source: modifiable. Freeware: free only. Shareware: trial, then pay.', 'الـ open source يتعدل. والـ freeware ببلاش بس. والـ shareware تجربة وبعدها دفع.'],
          ['Database = data. DBMS = programs, an interface.', 'الـ database داتا. والـ DBMS برامج و interface.'],
          ['Schema: entire database. Domain: allowable values. Dictionary: detailed description.', 'الـ schema وصف الكل. والـ domain القيم المسموحة. والـ dictionary وصف تفصيلي.'],
          ['Select rows, project columns, join tables, link by a common attribute.', 'الـ select صفوف، والـ project أعمدة، والـ join جداول، والـ link بـ attribute مشترك.'],
          ['OLAP: top-down, you ask. Data mining: bottom-up, it discovers.', 'الـ OLAP من فوق وإنت بتسأل. والـ data mining من تحت وهو بيكتشف.'],
          ['Star: hub. Bus: backbone. Mesh: many paths.', 'الـ star فيها hub، والـ bus فيها backbone، والـ mesh طرق كتير.'],
          ['Client/server: dedicated servers. Peer-to-peer: each one is both.', 'الـ client/server فيه servers مخصوصة، والـ peer-to-peer كل جهاز الاتنين.'],
          ['Bandwidth: rate of data exchange, in bps.', 'الـ bandwidth معدل تبادل الداتا بالـ bps.']])} />`),

        page(html`<div className="hf-end hf-in"><${H1}>${t('Now go and get your sixty', 'روح بقى هات الستين')}</${H1}>
          <${Hand}>${t('close the book, take a pen, draw one diagram from memory', 'اقفل الكتاب، وامسك القلم، وارسم رسمة واحدة من دماغك')}</${Hand}>
          <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: ALL, only: 'prof', t: Date.now() } }}>${t("All the doctors' questions", 'كل أسئلة الدكاترة')}</${Go}>
          <${Go} to=${{ mode: 'quiz', quizPreset: { lecs: ALL, mock: 40, t: Date.now() } }}>${t('A timed mock final', 'فاينل تجريبي بالوقت')}</${Go}>
          <${Go} to=${{ mode: 'papers' }}>${t('The past papers', 'الامتحانات اللي فاتت')}</${Go}>
          <${Go} to=${{ mode: 'read', lec: 'fin', anchor: null }}>${t('The final summary', 'ملخص الفاينل')}</${Go}>
          <${Talk} who="bug">${X('You read all of it? I need a new place to hide.', 'قريته كله؟ أنا محتاج مكان جديد أستخبى فيه.')}</${Talk}></div>`, t('The end', 'النهاية'))
      ];
    }
  };
})();
