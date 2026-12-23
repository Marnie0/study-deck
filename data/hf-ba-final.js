// Head First final revision for Business Administration (built on hf.js), English + Egyptian Arabic, same pages in both.
// The whole course in one book, built around the three past finals: a self-rating, an animated course map, the anatomy of the
// papers and a hot list counted from them, every lecture in a few dense pages (key ideas, its most useful visual, the worst
// trap, one quick check), the written questions of the finals to try first and then uncover point by point, cross-lecture
// showdowns, an exam corner of the doctors' questions, an exam-day plan and the bullet points. Every fact comes from the
// lecture notes and the final summary; model answers follow the site's worked answers (no paper has an official key; the coordinator's Final Revision Sheet agrees with them); our
// examples, links and advice are marked as ours.
(function () {
  const H = window.HF; H.chapters.ba = H.chapters.ba || {};
  const { html } = H.K; const { useState, useEffect } = React; const calm = H.K.calm;
  const useAr = () => H.K.useKit().lang === 'ar';
  const T = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;
  const tt = (ar, en, a) => ar ? a : en;

  if (!document.getElementById('hf-css-baF')) {
    const s = document.createElement('style'); s.id = 'hf-css-baF';
    s.textContent = `
.hfb{ --baF-1:#2563EB; --baF-2:#7C3AED; --baF-3:#0E8F62; --baF-4:#C26A06; }
@media (prefers-color-scheme: dark){ :root:not([data-theme="light"]) .hfb{ --baF-1:#82A8FF; --baF-2:#BC9BF7; --baF-3:#55D3A6; --baF-4:#F5B358; } }
:root[data-theme="dark"] .hfb{ --baF-1:#82A8FF; --baF-2:#BC9BF7; --baF-3:#55D3A6; --baF-4:#F5B358; }
.hfb .hf-baF-tag{ align-self:flex-start; display:inline-block; font:700 13px/1 var(--body); text-transform:uppercase; letter-spacing:.05em; color:var(--hf-k); border:1.5px solid var(--hf-k); border-radius:99px; padding:4px 9px; }
.hfb .hf-baF-tag.red{ color:var(--hf-red); border-color:var(--hf-red); }
.hfb .hf-baF-src{ font:700 13px/1.2 var(--body); color:var(--graphite); margin:0; }
.hfb .hf-baF-rd{ display:grid; gap:2px; }
.hfb .hf-baF-rd .rw{ display:grid; grid-template-columns:24px 1fr auto; gap:7px; align-items:center; padding:1px 0; border-bottom:1px dotted var(--faint); }
.hfb .hf-baF-n{ width:23px; height:23px; border-radius:50%; display:inline-grid; place-items:center; font:800 13px/1 var(--body); color:var(--paper); flex:none; }
.hfb .hf-baF-g1{ background:var(--baF-1); } .hfb .hf-baF-g2{ background:var(--baF-2); } .hfb .hf-baF-g3{ background:var(--baF-3); } .hfb .hf-baF-g4{ background:var(--baF-4); }
.hfb .hf-baF-rd .nm{ font:600 13.5px/1.2 var(--body); color:var(--ink); }
.hfb .hf-baF-rd .bt{ display:flex; gap:3px; }
.hfb .hf-baF-rd .bt button{ font:700 13px/1 var(--body); height:24px; padding:0 7px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-baF-rd .bt button.k0[aria-pressed="true"]{ background:var(--hf-red); border-color:var(--hf-red); color:var(--paper); }
.hfb .hf-baF-rd .bt button.k1[aria-pressed="true"]{ background:var(--baF-4); border-color:var(--baF-4); color:var(--paper); }
.hfb .hf-baF-rd .bt button.k2[aria-pressed="true"]{ background:var(--ok); border-color:var(--ok); color:var(--paper); }
.hfb .hf-baF-steps{ display:grid; gap:4px; }
.hfb .hf-baF-steps p{ margin:0; display:grid; grid-template-columns:22px 1fr; gap:7px; font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-baF-steps p > b:first-child{ font:800 15px/1.2 var(--body); color:var(--hf-k); }
.hfb .hf-baF-map{ position:relative; height:226px; }
.hfb .hf-baF-map svg{ position:absolute; left:0; top:0; width:100%; height:100%; overflow:visible; }
.hfb .hf-baF-stop{ position:absolute; transform:translateX(-50%); width:80px; display:flex; flex-direction:column; align-items:center; gap:3px; background:none; border:0; padding:0; cursor:pointer; color:var(--ink); }
.hfb .hf-baF-stop .hf-baF-n{ width:31px; height:31px; font-size:14.5px; border:3px solid var(--paper); box-shadow:0 0 0 2px var(--hf-line); transition:transform .25s; }
.hfb .hf-baF-stop.on .hf-baF-n{ transform:scale(1.2); box-shadow:0 0 0 3px var(--hf-line); }
.hfb .hf-baF-stop.on.pulse .hf-baF-n{ animation:hf-baF-pulse 1.3s ease-in-out infinite; }
@keyframes hf-baF-pulse{ 50%{ box-shadow:0 0 0 7px color-mix(in srgb, var(--hf-k) 25%, transparent); } }
.hfb .hf-baF-stop > span:last-child{ font:600 13px/1.12 var(--body); text-align:center; }
.hfb .hf-baF-stop.on > span:last-child{ font-weight:800; }
.hfb .hf-baF-card{ border:2px solid var(--hf-line); border-radius:9px; padding:8px 10px; height:158px; overflow:hidden; background:var(--paper); box-shadow:4px 4px 0 var(--hf-grey2); }
.hfb .hf-baF-card .hd{ display:flex; align-items:center; gap:7px; margin:0 0 4px; font:800 15px/1.15 var(--body); color:var(--ink); }
.hfb .hf-baF-card .lb{ font:700 13px/1.2 var(--body); text-transform:uppercase; letter-spacing:.05em; color:var(--graphite); margin:0; }
.hfb .hf-baF-card .tx{ font-size:14px; line-height:1.33; margin:2px 0 0; color:var(--ink); }
.hfb .hf-baF-card .pp{ font:700 13px/1.2 var(--body); color:var(--hf-k); margin:4px 0 0; }
.hfb .hf-baF-legend{ display:flex; flex-wrap:wrap; gap:4px 10px; }
.hfb .hf-baF-legend span{ display:inline-flex; align-items:center; gap:5px; font:600 13px/1.1 var(--body); color:var(--ink); }
.hfb .hf-baF-legend i{ width:11px; height:11px; border-radius:50%; display:inline-block; }
.hfb .hf-baF-tabs{ display:flex; gap:4px; flex-wrap:wrap; }
.hfb .hf-baF-tabs button{ flex:1 1 0; min-width:0; min-height:32px; padding:3px 6px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); font:700 13px/1.1 var(--body); cursor:pointer; }
.hfb .hf-baF-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-baF-tabs button.dn{ border-color:var(--ok); }
.hfb .hf-baF-dots{ display:flex; justify-content:space-between; gap:3px; padding:4px 2px; }
.hfb .hf-baF-dots .hf-baF-n{ opacity:.22; transition:opacity .3s, transform .3s; }
.hfb .hf-baF-dots .hf-baF-n.on{ opacity:1; transform:scale(1.12); }
.hfb .hf-baF-chain{ display:grid; gap:5px; }
.hfb .hf-baF-chain p{ margin:0; font-size:14px; line-height:1.32; color:var(--ink); padding:5px 9px; border-left:4px solid var(--hf-k); background:var(--hf-grey); border-radius:0 6px 6px 0; }
.hfb .hf-baF-bar{ display:flex; height:30px; border:2px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-baF-bar span{ display:grid; place-items:center; font:800 13px/1 var(--body); color:var(--paper); border-left:2px solid var(--paper); white-space:nowrap; overflow:hidden; }
.hfb .hf-baF-bar span:first-child{ border-left:0; }
.hfb .hf-baF-qs{ display:grid; gap:5px; }
.hfb .hf-baF-qs > div{ display:grid; grid-template-columns:50px 1fr; gap:8px; align-items:start; border-bottom:1px dotted var(--faint); padding-bottom:4px; }
.hfb .hf-baF-qs b.q{ font:800 14px/1.2 var(--body); color:var(--hf-k); }
.hfb .hf-baF-qs p{ margin:0; font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-baF-qs p small{ display:block; font-size:13px; color:var(--graphite); line-height:1.3; }
.hfb .hf-baF-hot{ display:grid; gap:3px; }
.hfb .hf-baF-hot > div{ display:grid; grid-template-columns:18px 1fr 118px; gap:6px; align-items:center; }
.hfb .hf-baF-hot .r{ font:800 13px/1 var(--body); color:var(--graphite); text-align:center; }
.hfb .hf-baF-hot .nm{ font:600 13.5px/1.15 var(--body); color:var(--ink); }
.hfb .hf-baF-hot .nm small{ font:600 13px/1 var(--body); color:var(--graphite); margin-left:4px; }
.hfb .hf-baF-hot .bx{ display:flex; align-items:center; gap:4px; }
.hfb .hf-baF-hot .tr{ flex:none; width:70px; height:13px; background:var(--hf-grey2); border-radius:3px; display:flex; overflow:hidden; }
.hfb .hf-baF-hot .tr i{ display:block; height:100%; transform-origin:0 50%; animation:hf-baF-grow .8s cubic-bezier(.2,.7,.2,1) both; }
@keyframes hf-baF-grow{ from{ transform:scaleX(0); } }
.hfb .hf-baF-hot .v{ font:800 13px/1 var(--body); color:var(--ink); min-width:18px; }
.hfb .hf-baF-hot .m{ font:600 13px/1 var(--body); color:var(--graphite); white-space:nowrap; }
.hfb .hf-baF-hot .sep{ grid-column:1 / -1; border-top:1.5px dashed var(--faint); margin:2px 0; height:0; }
.hfb .hf-baF-kn{ display:grid; gap:4px; }
.hfb .hf-baF-kn p{ margin:0; font-size:14px; line-height:1.31; color:var(--ink); padding:3px 0 3px 9px; border-left:3px solid var(--hf-k); }
.hfb .hf-baF-kn p b{ font-weight:700; }
.hfb .hf-baF-kn p.ly{ border-left-style:dashed; }
.hfb .hf-baF-two{ display:grid; grid-template-columns:1fr 1fr; gap:6px; }
.hfb .hf-baF-two > div{ border:1.5px solid var(--hf-line); border-radius:7px; padding:6px 8px; background:var(--paper); }
.hfb .hf-baF-two h5{ margin:0 0 3px; font:800 14.5px/1.15 var(--body); color:var(--hf-k); }
.hfb .hf-baF-two p{ margin:0; font-size:13.5px; line-height:1.3; color:var(--ink); }
.hfb .hf-baF-flow{ display:flex; flex-wrap:wrap; align-items:center; gap:3px 4px; }
.hfb .hf-baF-flow b{ font:700 13px/1.15 var(--body); border:1.5px solid var(--hf-line); border-radius:99px; padding:3px 8px; background:var(--paper); color:var(--ink); }
.hfb .hf-baF-flow i{ font-style:normal; font:800 13px/1 var(--body); color:var(--hf-k); }
.hfb .hf-baF-flow em{ font:700 13px/1.15 var(--body); font-style:normal; color:var(--graphite); margin-right:2px; }
.hfb .hf-baF-stat{ display:grid; grid-template-columns:repeat(3, 1fr); gap:6px; }
.hfb .hf-baF-stat > div{ border:2px solid var(--hf-line); border-radius:8px; padding:5px 6px; text-align:center; background:var(--paper); }
.hfb .hf-baF-stat b{ display:block; font:800 22px/1.05 var(--body); color:var(--hf-k); }
.hfb .hf-baF-stat span{ display:block; font-size:13px; line-height:1.22; color:var(--ink); margin-top:2px; }
.hfb .hf-baF-tf{ display:grid; grid-template-columns:70px 1fr 1fr; border:2px solid var(--hf-line); border-radius:7px; overflow:hidden; }
.hfb .hf-baF-tf > span{ padding:4px 6px; font:800 13px/1.2 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-baF-tf > b{ padding:5px 6px; font:700 13px/1.2 var(--body); color:var(--ink); background:var(--hf-grey); border-top:1px solid var(--hf-grey2); display:flex; align-items:center; }
.hfb .hf-baF-tf > button{ text-align:left; padding:5px 6px; min-height:44px; font:500 13px/1.22 var(--body); color:var(--ink); background:var(--paper); border:0; border-top:1px solid var(--hf-grey2); border-left:1px solid var(--hf-grey2); cursor:pointer; }
.hfb .hf-baF-tf > button.e{ color:var(--graphite); font-style:italic; }
.hfb .hf-baF-tf > button.ok{ background:color-mix(in srgb, var(--ok) 13%, var(--paper)); }
.hfb .hf-baF-tf > button.no{ background:color-mix(in srgb, var(--hf-red) 12%, var(--paper)); }
.hfb .hf-baF-tf > button.ok::after{ content:" ✓"; color:var(--ok); font-weight:800; }
.hfb .hf-baF-tf > button.no::after{ content:" ✗"; color:var(--hf-red); font-weight:800; }
.hfb .hf-baF-chips{ display:flex; flex-wrap:wrap; gap:4px; }
.hfb .hf-baF-chips button{ font:600 13px/1.1 var(--body); min-height:30px; padding:4px 8px; border-radius:99px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-baF-chips button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-baF-chips button.ok{ background:var(--ok); border-color:var(--ok); color:var(--paper); }
.hfb .hf-baF-chips button.no{ background:var(--hf-red); border-color:var(--hf-red); color:var(--paper); }
.hfb .hf-baF-chips button.miss{ border-color:var(--ok); border-style:dashed; }
.hfb .hf-baF-bl{ display:grid; gap:3px; }
.hfb .hf-baF-bl button{ display:grid; grid-template-columns:22px 1fr; gap:7px; align-items:start; text-align:left; font:500 13.5px/1.28 var(--body); padding:5px 7px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-baF-bl button .bx{ width:18px; height:18px; border:2px solid var(--hf-line); border-radius:4px; display:grid; place-items:center; font:800 13px/1 var(--body); margin-top:1px; }
.hfb .hf-baF-bl button[aria-pressed="true"] .bx{ background:var(--hf-line); color:var(--paper); }
.hfb .hf-baF-bl button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 11%, var(--paper)); }
.hfb .hf-baF-bl button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 10%, var(--paper)); text-decoration:line-through; text-decoration-color:var(--hf-red); }
.hfb .hf-baF-bl button.miss{ border-color:var(--ok); border-style:dashed; }
.hfb .hf-baF-tfq{ display:grid; gap:4px; }
.hfb .hf-baF-tfq > div{ display:grid; grid-template-columns:1fr auto; gap:6px; align-items:center; padding:3px 0; border-bottom:1px dotted var(--faint); }
.hfb .hf-baF-tfq .s{ font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-baF-tfq .s small{ display:block; font:600 13px/1.28 var(--body); color:var(--hf-hand); margin-top:2px; }
.hfb .hf-baF-tfq .ch{ display:flex; gap:3px; }
.hfb .hf-baF-tfq .ch button{ font:800 13px/1 var(--body); width:32px; height:30px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-baF-tfq .ch button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-baF-tfq > div.ok .s::after{ content:" ✓"; color:var(--ok); font-weight:800; }
.hfb .hf-baF-tfq > div.no .s::after{ content:" ✗"; color:var(--hf-red); font-weight:800; }
.hfb .hf-baF-or{ display:grid; gap:6px; }
.hfb .hf-baF-or .slots{ display:grid; gap:4px; counter-reset:o; }
.hfb .hf-baF-or .slots span{ min-height:32px; display:flex; align-items:center; gap:7px; border:1.5px dashed var(--faint); border-radius:7px; padding:4px 8px; font:600 13.5px/1.25 var(--body); color:var(--ink); }
.hfb .hf-baF-or .slots span::before{ counter-increment:o; content:counter(o); flex:none; width:20px; height:20px; border-radius:50%; background:var(--hf-grey2); display:grid; place-items:center; font:800 12px/1 var(--body); }
.hfb .hf-baF-or .slots span.f{ border-style:solid; border-color:var(--hf-line); }
.hfb .hf-baF-or .slots span.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 11%, var(--paper)); }
.hfb .hf-baF-or .slots span.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 9%, var(--paper)); }
.hfb .hf-baF-meth{ border:2px solid var(--hf-k); border-radius:9px; padding:8px 10px; background:color-mix(in srgb, var(--hf-k) 6%, var(--paper)); }
.hfb .hf-baF-meth h5{ margin:0 0 4px; font:800 14px/1.1 var(--body); text-transform:uppercase; letter-spacing:.06em; color:var(--hf-k); }
.hfb .hf-baF-meth ol{ margin:0; padding-left:1.2em; }
.hfb .hf-baF-meth li{ font-size:14px; line-height:1.32; margin:0 0 2px; color:var(--ink); }
.hfb .hf-baF-plan{ display:grid; gap:4px; }
.hfb .hf-baF-plan > div{ display:grid; grid-template-columns:58px 1fr; gap:8px; align-items:center; }
.hfb .hf-baF-plan b.m{ font:800 18px/1 var(--body); color:var(--hf-k); text-align:center; border:2px solid var(--hf-k); border-radius:7px; padding:5px 0; }
.hfb .hf-baF-plan p{ margin:0; font-size:14px; line-height:1.3; color:var(--ink); }
.hf-ar .hf-baF-tag, .hf-ar .hf-baF-src, .hf-ar .hf-baF-rd .nm, .hf-ar .hf-baF-rd .bt button, .hf-ar .hf-baF-steps p, .hf-ar .hf-baF-stop > span:last-child, .hf-ar .hf-baF-card .hd, .hf-ar .hf-baF-card .lb, .hf-ar .hf-baF-card .tx, .hf-ar .hf-baF-card .pp, .hf-ar .hf-baF-legend span, .hf-ar .hf-baF-tabs button, .hf-ar .hf-baF-chain p, .hf-ar .hf-baF-qs p, .hf-ar .hf-baF-hot .nm, .hf-ar .hf-baF-hot .m, .hf-ar .hf-baF-kn p, .hf-ar .hf-baF-two h5, .hf-ar .hf-baF-two p, .hf-ar .hf-baF-stat span, .hf-ar .hf-baF-tf > span, .hf-ar .hf-baF-tf > b, .hf-ar .hf-baF-chips button, .hf-ar .hf-baF-bl button, .hf-ar .hf-baF-tfq .s, .hf-ar .hf-baF-tfq .ch button, .hf-ar .hf-baF-or .slots span, .hf-ar .hf-baF-meth h5, .hf-ar .hf-baF-meth li, .hf-ar .hf-baF-plan p{ font-family:"IBM Plex Sans Arabic", var(--body); letter-spacing:0; text-transform:none; }
.hf-ar .hf-baF-tfq .s small{ font-family:"Aref Ruqaa", "Caveat", cursive; font-size:15px; line-height:1.4; }
.hf-ar .hf-baF-kn p, .hf-ar .hf-baF-chain p, .hf-ar .hf-baF-card .tx, .hf-ar .hf-baF-qs p, .hf-ar .hf-baF-meth li, .hf-ar .hf-baF-plan p, .hf-ar .hf-baF-tfq .s, .hf-ar .hf-baF-steps p{ font-size:13.5px; line-height:1.5; }
.hf-ar .hf-baF-two p, .hf-ar .hf-baF-bl button{ font-size:13.5px; line-height:1.45; }
.hf-ar .hf-baF-kn p{ border-left:0; border-right:3px solid var(--hf-k); padding:2px 9px 2px 0; }
.hf-ar .hf-baF-chain p{ border-left:0; border-right:4px solid var(--hf-k); border-radius:6px 0 0 6px; }
.hf-ar .hf-baF-hot .nm small{ margin-left:0; margin-right:4px; }
.hf-ar .hf-baF-bl button, .hf-ar .hf-baF-tf > button{ text-align:right; }
.hf-ar .hf-baF-tf > button{ border-left:0; border-right:1px solid var(--hf-grey2); }
.hf-ar .hf-baF-meth ol{ padding-left:0; padding-right:1.3em; }
.hf-ar .hf-baF-flow em{ margin-right:0; margin-left:2px; }
@media (prefers-reduced-motion: reduce){ .hfb .hf-baF-stop.on.pulse .hf-baF-n, .hfb .hf-baF-hot .tr i{ animation:none; } }
/* three papers in the hot list */
.hfb .hf-baF-c22{ background:var(--baF-3); } .hfb .hf-baF-c23{ background:var(--baF-1); } .hfb .hf-baF-c24{ background:var(--baF-4); }
.hfb .hf-baF-hot > div{ grid-template-columns:18px 1fr 92px; }
/* fill the slots from a bank of pieces */
.hfb .hf-baF-fill{ display:grid; gap:8px; }
.hfb .hf-baF-slot{ font:600 13px/1.2 var(--body); min-height:28px; padding:3px 8px; border-radius:6px; border:1.5px dashed var(--hf-hand); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; }
.hfb .hf-baF-slot.e{ color:var(--hf-hand); }
.hfb .hf-baF-slot.cur{ box-shadow:0 0 0 2px var(--hf-hand); }
.hfb .hf-baF-slot.f{ border-style:solid; border-color:var(--hf-line); }
.hfb .hf-baF-slot.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); }
.hfb .hf-baF-slot.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-baF-bank{ display:flex; flex-wrap:wrap; gap:4px; }
.hfb .hf-baF-bank button{ font:600 13px/1.15 var(--body); min-height:29px; padding:4px 8px; border-radius:7px; border:1.5px solid var(--hf-line); background:var(--hf-grey); color:var(--ink); cursor:pointer; }
.hfb .hf-baF-bank.rows{ display:grid; gap:3px; }
.hfb .hf-baF-bank.rows button{ text-align:left; font-weight:500; min-height:26px; padding:3px 8px; }
.hfb .hf-baF-bank.rows button.used{ opacity:.35; }
.hfb .hf-baF-pyr{ display:grid; gap:3px; justify-items:center; }
.hfb .hf-baF-pyr .hf-baF-slot{ border-radius:3px; }
.hfb .hf-baF-draw{ display:grid; gap:2px; justify-items:center; }
.hfb .hf-baF-draw .hf-baF-slot{ width:220px; min-height:30px; }
.hfb .hf-baF-draw .aw{ font:800 12px/11px var(--body); color:var(--hf-k); height:11px; }
.hfb .hf-baF-draw .tri{ display:grid; grid-template-columns:repeat(3, 1fr); gap:5px; width:100%; }
.hfb .hf-baF-draw .tri .hf-baF-slot{ width:auto; min-height:42px; }
.hfb .hf-baF-draw .back{ width:100%; display:flex; align-items:center; justify-content:center; gap:6px; border-top:2.5px dashed var(--hf-red); margin-top:5px; padding-top:6px; font:700 13px/1.2 var(--body); color:var(--hf-red); }
.hfb .hf-baF-draw .back .hf-baF-slot{ width:150px; }
.hfb .hf-baF-comm{ display:grid; grid-template-columns:1fr 18px 1fr 18px 1fr; gap:4px; align-items:center; }
.hfb .hf-baF-comm .hf-baF-slot{ min-height:52px; padding:3px 4px; }
.hfb .hf-baF-comm i{ font:800 17px/1 var(--body); font-style:normal; color:var(--hf-k); text-align:center; }
.hfb .hf-baF-comm .ret{ grid-column:1 / -1; display:flex; align-items:center; gap:6px; border:2.5px dashed var(--hf-red); border-top:0; border-radius:0 0 10px 10px; padding:9px 12px; margin:2px 34px 0; }
.hfb .hf-baF-comm .ret .hf-baF-slot{ flex:1; min-height:32px; }
.hfb .hf-baF-comm .ret i{ color:var(--hf-red); }
.hfb .hf-baF-defs{ display:grid; gap:6px; }
.hfb .hf-baF-defs p{ margin:0; font-size:13.5px; line-height:1.32; color:var(--ink); border-bottom:1px dotted var(--faint); padding-bottom:5px; }
.hfb .hf-baF-defs .hf-baF-slot{ min-height:24px; padding:1px 8px; margin-left:3px; }
.hfb .hf-baF-duo{ display:grid; grid-template-columns:1fr 1fr; gap:5px; }
.hfb .hf-baF-duo > span{ display:grid; grid-template-columns:1fr 38px; gap:5px; align-items:center; font:600 13px/1.15 var(--body); color:var(--ink); }
/* say it, then uncover it */
.hfb .hf-baF-rec{ display:grid; gap:4px; }
.hfb .hf-baF-rec button.cv{ display:flex; align-items:center; gap:8px; width:100%; min-height:31px; text-align:left; font:600 13.5px/1.2 var(--body); padding:4px 8px; border-radius:7px; border:1.5px dashed var(--faint); background:var(--hf-grey); color:var(--graphite); cursor:pointer; }
.hfb .hf-baF-rec .n{ flex:none; width:20px; height:20px; border-radius:50%; background:var(--hf-line); color:var(--paper); font:800 12px/20px var(--body); text-align:center; }
.hfb .hf-baF-rec .op{ display:grid; grid-template-columns:20px 1fr; gap:8px; padding:3px 8px 4px; border-bottom:1px dotted var(--faint); }
.hfb .hf-baF-rec .op p{ margin:0; font-size:13.5px; line-height:1.32; color:var(--ink); }
/* the question as the paper prints it */
.hfb .hf-baF-ask{ border:2px solid var(--hf-line); border-radius:8px; padding:7px 10px; background:var(--hf-grey); }
.hfb .hf-baF-ask b.pp{ display:block; font:800 13px/1.2 var(--body); color:var(--hf-k); margin-bottom:3px; }
.hfb .hf-baF-ask p{ margin:0; font-size:14.5px; line-height:1.33; color:var(--ink); }
/* rows with a key on the side, and the schools table */
.hfb .hf-baF-kv{ display:grid; grid-template-columns:100px 1fr; border:1.5px solid var(--hf-line); border-radius:7px; overflow:hidden; }
.hfb .hf-baF-kv > *{ padding:4px 7px; font-size:13.5px; line-height:1.3; color:var(--ink); border-top:1px solid var(--hf-grey2); }
.hfb .hf-baF-kv > b{ font:700 13px/1.25 var(--body); background:var(--hf-grey); }
.hfb .hf-baF-t3{ display:grid; grid-template-columns:1fr 1fr 1fr; border:1.5px solid var(--hf-line); border-radius:7px; overflow:hidden; }
.hfb .hf-baF-t3 > *{ padding:4px 5px; font:500 13px/1.25 var(--body); color:var(--ink); border-left:1px solid var(--hf-grey2); }
.hfb .hf-baF-t3 .h{ font-weight:800; background:var(--hf-line); color:var(--paper); }
.hfb .hf-baF-t3 .r{ grid-column:1 / -1; font:800 13px/1.1 var(--body); background:var(--hf-grey); color:var(--hf-k); border-left:0; padding:4px 7px; }
.hf-ar .hf-baF-slot, .hf-ar .hf-baF-bank button, .hf-ar .hf-baF-draw .back, .hf-ar .hf-baF-duo > span, .hf-ar .hf-baF-rec button.cv, .hf-ar .hf-baF-rec .op p, .hf-ar .hf-baF-ask p, .hf-ar .hf-baF-ask b.pp, .hf-ar .hf-baF-kv > *, .hf-ar .hf-baF-t3 > *{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hf-ar .hf-baF-rec button.cv{ text-align:right; }
.hf-ar .hf-baF-rec .op p, .hf-ar .hf-baF-kv > *{ font-size:13px; line-height:1.45; }
`;
    document.head.appendChild(s);
  }

  /* ── the course: eight lectures in four groups ── */
  const GRP = [null, ['Foundations', 'الأساسيات'], ['Plan and organize', 'تخطيط وتنظيم'], ['People', 'الناس'], ['Control and decide', 'رقابة وقرارات']];
  const LEC = [
    { n: 1, g: 1, en: 'Fundamentals of management', ar: 'أساسيات الإدارة', se: 'Management', sa: 'الإدارة', pp: '22/23 · 23/24 · 24/25',
      d: ['Define management and manager, list the 5 functions, 8 practices and 5 challenges, and never swap effectiveness with efficiency.', 'تعرّف الـ management والـ manager، وتعدّ الـ 5 وظايف والـ 8 ممارسات والـ 5 تحديات، ومتلخبطش الـ effectiveness مع الـ efficiency.'] },
    { n: 2, g: 1, en: 'The schools of thought', ar: 'مدارس الفكر الإداري', se: 'Schools', sa: 'المدارس', pp: '22/23 · 23/24 · 24/25',
      d: ['Fill the table of the three schools (focus, assumptions, criticism), and give each scholar his title: Taylor, Mayo.', 'تملا جدول المدارس التلاتة (التركيز والافتراضات والنقد)، وتدّي كل عالم لقبه: Taylor و Mayo.'] },
    { n: 3, g: 2, en: 'Planning', ar: 'التخطيط', se: 'Planning', sa: 'التخطيط', pp: '22/23 · 23/24 · 24/25',
      d: ['Draw the 7 levels of the hierarchy of plans, and list the purposes, principles, steps, limitations and goal characteristics.', 'ترسم الـ 7 مستويات بتوع هرم الخطط، وتعدّ الأغراض والمبادئ والخطوات والعيوب وصفات الأهداف.'] },
    { n: 4, g: 2, en: 'Organizing', ar: 'التنظيم', se: 'Organizing', sa: 'التنظيم', pp: '22/23 · 23/24 · 24/25',
      d: ['Write the 4 steps and the 6 elements, and separate line from staff, formal from informal, structure from chart.', 'تكتب الـ 4 خطوات والـ 6 عناصر، وتفصل الـ line عن الـ staff، والـ formal عن الـ informal، والـ structure عن الـ chart.'] },
    { n: 5, g: 3, en: 'Staffing', ar: 'التوظيف', se: 'Staffing', sa: 'التوظيف', pp: '23/24 · 24/25',
      d: ['Write the definition of staffing word for word, and the five components of HRM in order.', 'تكتب تعريف الـ staffing بالنص، والـ 5 مكونات بتوع الـ HRM بالترتيب.'] },
    { n: 6, g: 3, en: 'Leadership and influencing', ar: 'القيادة والتأثير', se: 'Influencing', sa: 'التأثير', pp: '22/23 · 23/24 · 24/25',
      d: ["Compare the 3 leadership styles, draw Maslow's pyramid and the communication process, and tell barriers from skills.", 'تقارن أنواع القيادة التلاتة، وترسم هرم Maslow وعملية التواصل، وتفرّق العوائق من المهارات.'] },
    { n: 7, g: 4, en: 'Controlling', ar: 'الرقابة', se: 'Controlling', sa: 'الرقابة', pp: '22/23 · 23/24 · 24/25',
      d: ['Draw the controlling process with its return line, and explain the 4 principles and the 3 types by time.', 'ترسم عملية الرقابة بالسهم الراجع، وتشرح الـ 4 مبادئ والـ 3 أنواع حسب التوقيت.'] },
    { n: 8, g: 4, en: 'Decision making (book only)', ar: 'اتخاذ القرار (من الكتاب بس)', se: 'Decisions', sa: 'القرارات', pp: 'none',
      d: ['Give the six steps, programmed vs non-programmed, and the two models. Study it last.', 'تقول الـ 6 خطوات، والـ programmed والـ non-programmed، والموديلين. ذاكرها آخر حاجة.'] }
  ];
  const Num = ({ n }) => { const l = LEC[n - 1]; return html`<span className=${'hf-baF-n hf-baF-g' + l.g}>${n}</span>`; };

  // How ready am I? One row per lecture, kept with the book's state
  const LV = [['shaky', 'مهزوز'], ['OK', 'نص نص'], ['solid', 'تمام']];
  function Ready() {
    const ar = useAr();
    const [r, setR] = H.K.useSlot('ready', {});
    return html`<div className="hf-baF-rd hf-in" role="group" aria-label=${ar ? 'إنت جاهز قد إيه' : 'How ready am I'}>
      ${LEC.map(l => html`<div key=${l.n} className="rw"><${Num} n=${l.n} /><span className="nm">${ar ? l.ar : l.en}</span>
        <span className="bt">${[0, 1, 2].map(k => html`<button key=${k} className=${'k' + k} aria-pressed=${String(r[l.n] === k)} onClick=${() => setR(Object.assign({}, r, { [l.n]: k }))}>${LV[k][ar ? 1 : 0]}</button>`)}</span></div>`)}
    </div>`;
  }

  function ReadySum() {
    const ar = useAr();
    const [r] = H.K.useSlot('ready', {});
    const sh = LEC.filter(l => r[l.n] === 0).map(l => l.n), done = Object.keys(r).length;
    const msg = !done ? tt(ar, 'Rate every lecture. Be honest: nobody is watching.', 'قيّم كل محاضرة. خليك صريح، محدش شايفك.')
      : sh.length ? tt(ar, 'Start with the shaky ones: ' + sh.map(n => 'L' + n).join(', ') + '. Then follow the hot list.', 'ابدأ بالمهزوز: <bdi dir="ltr">' + sh.map(n => 'L' + n).join(', ') + '</bdi>. وبعدين امشي ورا الـ hot list.')
        : tt(ar, 'Nothing shaky. Go straight to the problems section and the exam corner.', 'مفيش حاجة مهزوزة. روح على طول لقسم المسائل وركن الامتحان.');
    return html`<p className="hf-hand" key=${msg}>${T(msg)}</p>`;
  }
  // The course map: eight stops on one line, in four colours; tap a stop to see what you must be able to do after it
  const POS = [[15, 0], [50, 0], [85, 0], [85, 1], [50, 1], [15, 1], [15, 2], [50, 2]];
  const ROWY = [16, 92, 168];
  function CourseMap() {
    const ar = useAr();
    const [pick, setPick] = H.K.useSlot('map', null);
    const [cur, setCur] = useState(pick == null ? 0 : pick);
    const auto = pick == null && !calm();
    useEffect(() => { if (!auto) return; const id = setInterval(() => setCur(c => (c + 1) % 8), 2600); return () => clearInterval(id); }, [auto]);
    const X = x => ar ? 100 - x : x;
    const pts = [[15, 0], [85, 0], [85, 1], [15, 1], [15, 2], [50, 2]].map(([x, r]) => X(x) + ',' + ROWY[r]).join(' ');
    const l = LEC[cur];
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '8px' }}>
      <div className="hf-baF-map">
        <svg viewBox="0 0 100 226" preserveAspectRatio="none" aria-hidden="true"><polyline points=${pts} fill="none" stroke="var(--hf-line)" strokeWidth="3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" /></svg>
        ${LEC.map((s, i) => html`<button key=${s.n} className=${'hf-baF-stop' + (i === cur ? ' on' + (auto ? ' pulse' : '') : '')} style=${{ left: X(POS[i][0]) + '%', top: (ROWY[POS[i][1]] - 15) + 'px' }} aria-pressed=${String(i === cur)} onClick=${() => { setCur(i); setPick(i); }}><${Num} n=${s.n} /><span>${ar ? s.sa : s.se}</span></button>`)}
      </div>
      <div className="hf-baF-card" key=${cur}>
        <p className="hd"><${Num} n=${l.n} />${ar ? l.ar : l.en}</p>
        <p className="lb">${tt(ar, 'After it you must be able to', 'بعدها لازم تعرف')}</p>
        <p className="tx">${T(l.d[ar ? 1 : 0])}</p>
        <p className="pp">${tt(ar, 'Finals that asked it: ', 'جت في فاينل: ')}${l.pp === 'none' ? tt(ar, 'none of the three', 'ولا واحد من التلاتة') : html`<bdi dir="ltr">${l.pp}</bdi>`}</p>
      </div>
    </div>`;
  }

  // The threads that tie the lectures together
  const THR = [
    { k: [3, 4, 5, 6, 7], n: ['One verb per function', 'فعل لكل وظيفة'],
      t: [['<b>L3</b> planning <b>determines</b> the tasks.', '<b>L4</b> organizing <b>assigns</b> them, with resources.', '<b>L5</b> staffing <b>picks</b> the right person from a pool.', '<b>L6</b> influencing <b>guides</b> the members.', '<b>L7</b> controlling <b>measures and corrects</b>. L1 lists all five.'],
        ['في <bdi>L3</bdi> الـ planning <b>بيحدد</b> المهام.', 'في <bdi>L4</bdi> الـ organizing <b>بيوزّعها</b> ومعاها الموارد.', 'في <bdi>L5</bdi> الـ staffing <b>بيختار</b> الشخص الصح من pool.', 'في <bdi>L6</bdi> الـ influencing <b>بيوجّه</b> الأعضاء.', 'في <bdi>L7</bdi> الـ controlling <b>بيقيس ويصحّح</b>. والخمسة معدودين في <bdi>L1</bdi>.']] },
    { k: [1, 3, 7], n: ['Efficiency is cost', 'الـ efficiency يعني تكلفة'],
      t: [['<b>L1</b> efficiency: doing things right, <b>reducing costs</b>.', '<b>L3</b> efficiency of planning: contributes to objectives in <b>lower costs</b>.', '<b>L7</b> controls are efficient if they detect deviations with <b>minimum costs</b>.', 'Three lectures, one word: cost.'],
        ['في <bdi>L1</bdi> الـ efficiency إنك تعمل الحاجة بطريقة صح، يعني <b>تقلل التكلفة</b>.', 'في <bdi>L3</bdi> كفاءة التخطيط إنه يخدم الأهداف <b>بتكلفة أقل</b>.', 'في <bdi>L7</bdi> الرقابة efficient لو كشفت الانحراف <b>بأقل تكلفة</b>.', 'تلات محاضرات وكلمة واحدة: التكلفة.']] },
    { k: [2, 6], n: ['What people need', 'الناس محتاجة إيه'],
      t: [['<b>L2</b> Classical: man has <b>financial and physical</b> needs.', '<b>L2</b> Behavioral: man has <b>psychological and social</b> needs.', "<b>L6</b> Maslow puts needs in <b>five levels</b>, from physiological to self-actualization.", 'This link is ours: use it to remember, not as a quote.'],
        ['في <bdi>L2</bdi> المدرسة الـ Classical: احتياجات الإنسان <b>مادية وجسدية</b>.', 'في <bdi>L2</bdi> المدرسة الـ Behavioral: احتياجاته <b>نفسية واجتماعية</b>.', 'في <bdi>L6</bdi> رتّب Maslow الاحتياجات في <b>خمس مستويات</b>، من الجسم لحد تحقيق الذات.', 'الربط ده من عندنا: افتكر بيه، ومتكتبوش كنص.']] },
    { k: [3, 7], n: ['Before it happens', 'قبل ما تحصل'],
      t: [['<b>L3</b> protective purpose: problems are removed <b>before they arise</b>.', '<b>L7</b> preventive control: <b>before</b> work, removes predicted problems.', '<b>L7</b> future-directed controls: <b>feed forward</b> shows deviations before they occur.', 'Planning sets the goals; controlling checks them (book).'],
        ['في <bdi>L3</bdi> الغرض الـ protective: المشاكل تتشال <b>قبل ما تحصل</b>.', 'في <bdi>L7</bdi> الـ preventive control: <b>قبل</b> الشغل، ويمنع المشاكل المتوقعة.', 'في <bdi>L7</bdi> مبدأ الـ future-directed: الـ <b>feed forward</b> يكشف الانحراف قبل ما يحصل.', 'التخطيط بيحط الأهداف والرقابة بتراجعها (من الكتاب).']] }
  ];

  // Anatomy of the final: the real papers' sections and marks
  const PAPERS = [
    { n: ['2024/25', '2024/25'], meta: ['1st term · 2 hours · 60 marks', 'ترم أول · ساعتين · 60 درجة'],
      s: [['Q1', 20, 'var(--baF-1)', ['Choose (5) + True or False (15)', 'اختار (5) وصح وغلط (15)'], ['Bubble sheet, 1 mark each', 'على الـ bubble sheet، درجة لكل واحد']],
        ['Q2', 30, 'var(--baF-3)', ['Compare (10) + draw (10) + brief (10)', 'قارن (10) وارسم (10) ونبذة (10)'], ['2 comparisons, 2 diagrams, and 2 of 3 short briefs', 'مقارنتين ورسمتين، واتنين من تلاتة في النبذة']],
        ['Q3', 10, 'var(--baF-4)', ['Scientific terms (10)', 'المصطلح العلمي (10)'], ['5 definitions, write the term', 'خمس تعريفات، اكتب المصطلح']]] },
    { n: ['2023/24', '2023/24'], meta: ['1st term · 2 hours · 60 marks', 'ترم أول · ساعتين · 60 درجة'],
      s: [['Q1', 30, 'var(--baF-1)', ['Match (9) + True or False (21)', 'وصّل (9) وصح وغلط (21)'], ['6 terms with 9 choices, then 14 statements', 'ست مصطلحات قدامهم 9 اختيارات، وبعدها 14 عبارة']],
        ['Q2', 30, 'var(--baF-3)', ['Terms (10) + essays (20)', 'مصطلحات (10) ومقالي (20)'], ['5 definitions, then answer 4 of 5 essays', 'خمس تعريفات، وبعدها جاوب 4 من 5']]] },
    { n: ['2022/23', '2022/23'], meta: ['2nd term · 2 hours · 60 marks · one page is missing', 'ترم تاني · ساعتين · 60 درجة · فيه صفحة ناقصة'],
      s: [['Q1', 30, 'var(--baF-3)', ['Terms (10) + essays (20)', 'مصطلحات (10) ومقالي (20)'], ['5 definitions, then answer 4 of 5 essays', 'خمس تعريفات، وبعدها جاوب 4 من 5']],
        ['Q2', 30, 'var(--baF-1)', ['Choose (6) + True or False (24)', 'اختار (6) وصح وغلط (24)'], ['4 choices; the page with the 16 statements (24 marks) is missing from the class files', 'أربع أسئلة اختيار، وصفحة الـ 16 عبارة (24 درجة) ناقصة من ملفات الدفعة']]] }
  ];

  // the hot list: questions per topic in each final (2022/23, 2023/24, 2024/25), counted by a script from the three papers
  const HOT = [
    ['Schools and their criticism', 'المدارس والنقد', 'L2', 1, 4, 3],
    ['Management and manager', 'الإدارة والمدير', 'L1', 1, 2, 3],
    ['Communication, barriers', 'التواصل والعوائق', 'L6', 2, 2, 2],
    ['Purposes, SWOT, time spans', 'الأغراض والـ SWOT والمدد', 'L3', 1, 3, 1],
    ['Chart and structures', 'الـ chart والـ structures', 'L4', 1, 2, 2],
    ['Maslow, expectancy', 'هرم Maslow والتوقع', 'L6', 1, 2, 2],
    ['Controlling: goal, steps', 'الرقابة: الهدف والخطوات', 'L7', 1, 2, 2],
    ['Leadership, 3 styles', 'القيادة وأنواعها', 'L6', 1, 1, 2],
    ['Principles of controlling', 'مبادئ الرقابة', 'L7', 1, 1, 2],
    ['New challenges', 'التحديات الجديدة', 'L1', 1, 1, 1],
    ['Contingency theory', 'الـ contingency theory', 'L2', 1, 1, 1],
    ['Steps of organizing', 'خطوات التنظيم', 'L4', 1, 1, 1],
    ['Three types of control', 'أنواع الرقابة', 'L7', 1, 1, 1],
    null,
    ['Line, staff, six elements', 'الـ line والـ staff والعناصر', 'L4', 0, 2, 2],
    ['Staffing and HRM', 'الـ staffing والـ HRM', 'L5', 0, 2, 2],
    ['Effectiveness, efficiency', 'الـ effectiveness والـ efficiency', 'L1', 0, 1, 1],
    ['Hierarchy of plans', 'هرم الخطط', 'L3', 0, 1, 1]
  ];
  function Hot() {
    const ar = useAr();
    let r = 0;
    return html`<div className="hf-baF-hot hf-in">${HOT.map((h, i) => {
      if (!h) return html`<span key=${i} className="sep"></span>`;
      r++; const c = ['hf-baF-c22', 'hf-baF-c23', 'hf-baF-c24'];
      return html`<div key=${i}><span className="r">${r}</span><span className="nm">${h[ar ? 1 : 0]}<small dir="ltr">${h[2]}</small></span>
        <span className="bx" dir="ltr"><span className="tr">${[3, 4, 5].map(j => h[j] ? html`<i key=${j} className=${c[j - 3]} style=${{ width: h[j] * 8.7 + 'px', animationDelay: calm() ? '0s' : i * 0.05 + 's' }}></i>` : null)}</span><span className="v">${h[3] + h[4] + h[5]}</span></span></div>`;
    })}</div>`;
  }

  /* ── interactive written questions ── */
  function Threads() {
    const ar = useAr();
    const [k, setK] = H.K.useSlot('thr', 0);
    const th = THR[k];
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '8px' }}>
      <div className="hf-baF-tabs" role="group" aria-label=${ar ? 'الخيوط' : 'Threads'} style=${{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>${THR.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x.n[ar ? 1 : 0]}</button>`)}</div>
      <div className="hf-baF-dots" aria-hidden="true">${LEC.map(l => html`<span key=${l.n} className=${'hf-baF-n hf-baF-g' + l.g + (th.k.includes(l.n) ? ' on' : '')}>${l.n}</span>`)}</div>
      <div className="hf-baF-chain" key=${k}>${th.t[ar ? 1 : 0].map((x, j) => html`<p key=${j} className="hf-in" style=${{ animationDelay: calm() ? '0s' : j * 0.15 + 's' }}>${T(x)}</p>`)}</div>
    </div>`;
  }

  function Paper() {
    const ar = useAr();
    const [k, setK] = H.K.useSlot('paper', 0);
    const P = PAPERS[k], tot = P.s.reduce((a, x) => a + x[1], 0);
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-baF-tabs" role="group" aria-label=${ar ? 'الامتحانات' : 'Papers'}>${PAPERS.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x.n[ar ? 1 : 0]}</button>`)}</div>
      <p className="hf-baF-src">${P.meta[ar ? 1 : 0]}</p>
      <div className="hf-baF-bar" dir="ltr" key=${'b' + k}>${P.s.map(x => html`<span key=${x[0]} className="hf-in" style=${{ width: (x[1] / tot * 100) + '%', background: x[2] }}>${x[0]} · ${x[1]}</span>`)}</div>
      <div className="hf-baF-qs" key=${'q' + k}>${P.s.map(x => html`<div key=${x[0]} className="hf-in"><b className="q" style=${{ color: x[2] }}>${x[0]}</b><p>${T(x[3][ar ? 1 : 0])}<small>${T(x[4][ar ? 1 : 0])}</small></p></div>`)}</div>
    </div>`;
  }

  function TableFill({ id, head, rows }) {
    const ar = useAr();
    const [v, setV] = H.K.useSlot(id, {});
    const [ck, setCk] = H.K.useSlot(id + ':c', false);
    const right = rows.reduce((a, r, i) => a + [0, 1].filter(c => v[i + '-' + c] === r[3][c]).length, 0);
    const tap = (i, c) => { const k = i + '-' + c, cur = v[k]; setCk(false); setV(Object.assign({}, v, { [k]: cur == null ? 0 : (cur + 1) % rows[i][2].length })); };
    const show = () => { const o = {}; rows.forEach((r, i) => { o[i + '-0'] = r[3][0]; o[i + '-1'] = r[3][1]; }); setV(o); setCk(true); };
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-baF-tf">
        <span>${head[0]}</span><span dir="ltr">${head[1]}</span><span dir="ltr">${head[2]}</span>
        ${rows.map((r, i) => html`<${React.Fragment} key=${i}><b>${ar ? r[1] : r[0]}</b>
          ${[0, 1].map(c => { const x = v[i + '-' + c]; const st = ck && x != null ? (x === r[3][c] ? ' ok' : ' no') : '';
            return html`<button key=${c} dir="ltr" className=${(x == null ? 'e' : '') + st} onClick=${() => tap(i, c)}>${x == null ? (ar ? 'دوس' : 'tap') : T(r[2][x])}</button>`; })}
        </${React.Fragment}>`)}
      </div>
      <div className="hf-row">
        <button className="hf-btn solid" disabled=${!Object.keys(v).length} onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button>
        <button className="hf-btn" onClick=${show}>${ar ? 'اعرض الجدول' : 'Show the table'}</button>
        ${ck && html`<span className="hf-score">${ar ? html`<bdi>${right} / ${rows.length * 2}</bdi>` : right + ' / ' + rows.length * 2}</span>`}
      </div></div>`;
  }

  function Builder({ id, items }) {
    const ar = useAr();
    const [pk, setPk] = H.K.useSlot(id, {});
    const [ck, setCk] = H.K.useSlot(id + ':c', false);
    const nGood = items.filter(x => x[2]).length;
    const right = items.filter((x, i) => !!pk[i] === x[2]).length;
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '6px' }}>
      <div className="hf-baF-bl">${items.map((x, i) => { const on = !!pk[i]; const st = ck ? (on ? (x[2] ? 'ok' : 'no') : (x[2] ? 'miss' : '')) : '';
        return html`<button key=${i} className=${st} aria-pressed=${String(on)} onClick=${() => { setCk(false); setPk(Object.assign({}, pk, { [i]: !on })); }}><span className="bx">${on ? '✓' : ''}</span><span>${T(x[ar ? 1 : 0])}</span></button>`; })}</div>
      <div className="hf-row">
        <button className="hf-btn solid" disabled=${!Object.values(pk).some(Boolean)} onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button>
        <button className="hf-btn" onClick=${() => { const o = {}; items.forEach((x, i) => { if (x[2]) o[i] = true; }); setPk(o); setCk(true); }}>${ar ? 'اعرض الإجابة' : 'Show the answer'}</button>
        ${ck && html`<span className="hf-score">${ar ? html`<bdi>${right} / ${items.length}</bdi>` : right + ' / ' + items.length}</span>`}
      </div>
      ${ck && html`<p className="hf-p small hf-in">${T(ar ? 'الإجابة فيها <bdi>' + nGood + '</bdi> نقط. المشطوب فخ، والمتقطع نقطة فاتتك.' : 'The answer has ' + nGood + ' points. Crossed out = a trap; dashed = a point you missed.')}</p>`}
    </div>`;
  }

  function TFq({ id, items }) {
    const ar = useAr();
    const [v, setV] = H.K.useSlot(id, {});
    const [ck, setCk] = H.K.useSlot(id + ':c', false);
    const right = items.filter((x, i) => v[i] === x[2]).length;
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '6px' }}>
      <div className="hf-baF-tfq">${items.map((x, i) => html`<div key=${i} className=${ck && v[i] != null ? (v[i] === x[2] ? 'ok' : 'no') : ''}>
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
    return html`<div className="hf-baF-or hf-in">
      <div className="slots">${steps.map((s, i) => { const x = seq[i]; return html`<span key=${i} className=${(x != null ? 'f' : '') + (ck && x != null ? (x === i ? ' ok' : ' no') : '')}>${x != null ? T(steps[x][ar ? 1 : 0]) : ''}</span>`; })}</div>
      <div className="hf-baF-chips">${left.map(i => html`<button key=${i} onClick=${() => { setCk(false); setSeq(seq.concat(i)); }}>${T(steps[i][ar ? 1 : 0])}</button>`)}</div>
      <div className="hf-row">
        <button className="hf-btn solid" disabled=${seq.length < steps.length} onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button>
        <button className="hf-btn" onClick=${() => { setSeq(steps.map((_, i) => i)); setCk(true); }}>${ar ? 'اعرض الترتيب' : 'Show the order'}</button>
        <button className="hf-btn" disabled=${!seq.length} onClick=${() => { setSeq([]); setCk(false); }}>${ar ? 'امسح' : 'Clear'}</button>
        ${ck && html`<span className="hf-score">${ar ? html`<bdi>${right} / ${steps.length}</bdi>` : right + ' / ' + steps.length}</span>`}
      </div></div>`;
  }

  // small renderers for dense pages
  const Kn = ({ items }) => html`<div className="hf-baF-kn hf-in">${items.map((x, i) => html`<p key=${i} className=${x[0] === '~' ? 'ly' : ''}>${T(x[0] === '~' ? x.slice(1) : x)}</p>`)}</div>`;
  const Two = ({ a, b }) => html`<div className="hf-baF-two hf-in"><div><h5>${T(a[0])}</h5><p>${T(a[1])}</p></div><div><h5>${T(b[0])}</h5><p>${T(b[1])}</p></div></div>`;
  const Flw = ({ name, steps }) => html`<div className="hf-baF-flow hf-in" dir="ltr">${name ? html`<em>${name}</em>` : null}${steps.map((s, i) => html`<${React.Fragment} key=${i}>${i ? html`<i>→</i>` : null}<b>${s}</b></${React.Fragment}>`)}</div>`;
  const Stat = ({ items }) => html`<div className="hf-baF-stat hf-in">${items.map((x, i) => html`<div key=${i}><b dir="ltr">${x[0]}</b><span>${T(x[1])}</span></div>`)}</div>`;
  const Meth = ({ title, items }) => html`<div className="hf-baF-meth hf-in"><h5>${title}</h5><ol>${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol></div>`;
  // Fill the slots from a bank: tap a piece and it goes to the chosen (or the first empty) slot; tap a full slot to empty it.
  // opts: [en, ar] pieces; ans[slot] = piece; free: groups of slots whose order does not matter; draw(slot) lays the slots out
  function Fill({ id, opts, ans, mix, free, rows, draw, slotText, after }) {
    const ar = useAr();
    const [v, setV] = H.K.useSlot(id, {});
    const [ck, setCk] = H.K.useSlot(id + ':c', false);
    const [sel, setSel] = useState(null);
    const L = i => opts[i][ar ? 1 : 0];
    const good = i => { if (v[i] == null) return false; if (v[i] === ans[i]) return true; const g = (free || []).find(f => f.includes(i)); return !!g && g.some(j => ans[j] === v[i]); };
    const used = Object.values(v);
    const empty = ans.findIndex((_, i) => v[i] == null);
    const cur = sel != null && v[sel] == null ? sel : empty;
    const put = p => { if (used.includes(p) || cur < 0) return; setCk(false); setV(Object.assign({}, v, { [cur]: p })); setSel(null); };
    const tap = i => { if (v[i] != null) { const o = Object.assign({}, v); delete o[i]; setV(o); setCk(false); } setSel(i); };
    const slot = (i, st) => html`<button key=${'s' + i} className=${'hf-baF-slot' + (v[i] == null ? ' e' : ' f') + (i === cur && !ck ? ' cur' : '') + (ck && v[i] != null ? (good(i) ? ' ok' : ' no') : '')} style=${st} aria-label=${'Slot ' + (i + 1)} onClick=${() => tap(i)}>${v[i] == null ? '. . . .' : html`${T(slotText ? slotText(v[i]) : L(v[i]))}${ck ? (good(i) ? ' ✓' : ' ✗') : ''}`}</button>`;
    const right = ans.filter((_, i) => good(i)).length;
    return html`<div className="hf-baF-fill hf-in">
      ${draw(slot, ar)}
      <div className=${'hf-baF-bank' + (rows ? ' rows' : '')}>${(mix || opts.map((_, i) => i)).filter(p => rows || !used.includes(p)).map(p => html`<button key=${p} className=${used.includes(p) ? 'used' : ''} onClick=${() => put(p)}>${T(L(p))}</button>`)}</div>
      <div className="hf-row">
        <button className="hf-btn solid" disabled=${!used.length} onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button>
        <button className="hf-btn" onClick=${() => { const o = {}; ans.forEach((a, i) => { o[i] = a; }); setV(o); setCk(true); }}>${ar ? 'اعرض الإجابة' : 'Show the answer'}</button>
        <button className="hf-btn" disabled=${!used.length} onClick=${() => { setV({}); setCk(false); setSel(null); }}>${ar ? 'امسح' : 'Clear'}</button>
        ${ck && html`<span className="hf-score">${ar ? html`<bdi>${right} / ${ans.length}</bdi>` : right + ' / ' + ans.length}</span>`}
      </div>
      ${ck && after ? html`<p className="hf-p small hf-in">${T(after[ar ? 1 : 0])}</p>` : null}
    </div>`;
  }

  // A pyramid to build from the top down
  const Pyr = ({ id, opts, mix, from = 46, after }) => html`<${Fill} id=${id} opts=${opts} ans=${opts.map((_, i) => i)} mix=${mix} after=${after}
    draw=${slot => html`<div className="hf-baF-pyr">${opts.map((_, i) => slot(i, { width: from + (100 - from) * i / (opts.length - 1) + '%' }))}</div>`} />`;

  // Say it out loud first, then uncover it: the points of a written answer, one by one
  function Recall({ id, items }) {
    const ar = useAr();
    const [o, setO] = H.K.useSlot(id, {});
    const n = items.filter((_, i) => o[i]).length;
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-baF-rec">${items.map((x, i) => o[i]
        ? html`<div key=${i} className="op hf-in"><span className="n">${i + 1}</span><p>${T(x[ar ? 1 : 0])}</p></div>`
        : html`<button key=${i} className="cv" onClick=${() => setO(Object.assign({}, o, { [i]: true }))}><span className="n">${i + 1}</span><span>${ar ? 'قولها الأول، وبعدين دوس' : 'say it first, then tap'}</span></button>`)}</div>
      ${n < items.length ? html`<div className="hf-row"><button className="hf-btn" onClick=${() => { const a = {}; items.forEach((_, i) => { a[i] = true; }); setO(a); }}>${ar ? 'اعرض كل النقط' : 'Show every point'}</button></div>` : null}
    </div>`;
  }

  // five definitions of a real paper, with a bank of terms (some do not belong); the definitions stay in English, as in the exam
  const Terms = ({ id, defs, bank, ans, mix, after }) => html`<${Fill} id=${id} opts=${bank.map(b => [b, b])} ans=${ans} mix=${mix} after=${after}
    draw=${slot => html`<div className="hf-baF-defs" dir="ltr">${defs.map((d, i) => html`<p key=${i}><b>${i + 1}.</b> ${T(d)} ${slot(i)}</p>`)}</div>`} />`;

  H.chapters.ba.final = {
    title: 'Three Papers, One Plan', kicker: 'Final revision', run: 'final revision',
    ar: { title: 'تلات امتحانات وخطة واحدة', kicker: 'المراجعة النهائية', run: 'المراجعة النهائية' },
    pages(K, kit) {
      const { H1, H2, H3, P, UL, Hand, Def, Box, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap } = K;
      const A = kit.lang === 'ar';
      const t = (en, ar) => A ? ar : en;
      const X = (en, ar) => T(A ? ar : en);
      // the doctors' questions from any lecture (quiz items with src), with the site's Arabic whys; matched on the question and its options
      const AQ = n => (window.AR && window.AR.ba && window.AR.ba.lectures && window.AR.ba.lectures[n] && window.AR.ba.lectures[n].quiz) || [];
      const txt = x => (String(x.q) + ' || ' + x.o.map(o => o[0]).join(' | ')).replace(/<[^>]+>/g, '');
      const find = (re, prof) => { for (const l of kit.course.lectures) { const i = l.quiz.findIndex(x => (prof ? !!x.src : !x.src) && re.test(txt(x))); if (i >= 0) return { q: l.quiz[i], why: AQ(l.n)[i] }; } return {}; };
      const mq = (id, re) => { const r = find(re, true); return html`<${MCQ} id=${id} q=${r.q} why=${r.why} />`; };
      const pq = (id, re) => { const r = find(re, false); return html`<${MCQ} id=${id} q=${r.q} why=${r.why} />`; };
      const page = (el, o) => Object.assign({ el }, o || {});
      const p = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const bp = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const watch = (en, ar) => html`<${Box} kind="watch">${bp(en, ar)}</${Box}>`;
      const Tag = ({ children }) => html`<span className="hf-baF-tag hf-in">${children}</span>`;
      const LT = ({ n }) => html`<${Tag}>${t('Lecture ' + n, 'محاضرة ' + n)}</${Tag}>`;
      const sec = n => t('L' + n + ' · ' + LEC[n - 1].en, 'محاضرة ' + n + ' · ' + LEC[n - 1].ar);
      const Kv = ({ rows }) => html`<div className="hf-baF-kv hf-in">${rows.map(([k, v], i) => html`<${React.Fragment} key=${i}><b>${T(k)}</b><span>${T(v)}</span></${React.Fragment}>`)}</div>`;
      // the question as printed, in the exam's English
      const Ask = ({ from, q }) => html`<div className="hf-baF-ask hf-in"><b className="pp">${from}</b><p dir="ltr">${T(q)}</p></div>`;
      const pp = (y, qe, m) => t('Final ' + y + ' · ' + qe + (m ? ' · ' + m + ' marks' : ''), 'فاينل ' + y + ' · <bdi dir="ltr">' + qe + '</bdi>' + (m ? ' · ' + m + ' درجات' : ''));
      const ours = () => html`<${Tag}>${t('Fresh practice (ours)', 'تدريب جديد (من عندنا)')}</${Tag}>`;
      const book = () => html`<${Hand}>${t('from the course book; not asked in the papers we have', 'من كتاب المادة، ومجاش في الامتحانات اللي معانا')}</${Hand}>`;
      return [
        // how to use this book
        page(html`
          <${H2}>${t('How to use this book', 'إزاي تستخدم الكتاب ده')}</${H2}>
          <div className="hf-baF-steps hf-in">
            <p><b>1</b><span>${X('<b>How ready am I?</b> One tap per lecture below.', '<b>أنا جاهز قد إيه؟</b> دوسة لكل محاضرة تحت.')}</span></p>
            <p><b>2</b><span>${X('<b>Map and hot list</b>: what the finals ask.', '<b>الخريطة والـ hot list</b>: الفاينل بيسأل في إيه.')}</span></p>
            <p><b>3</b><span>${X('<b>Lecture by lecture</b>, shaky ones first.', '<b>محاضرة محاضرة</b>، والمهزوز الأول.')}</span></p>
            <p><b>4</b><span>${X('<b>Written questions</b> with a pen, then the exam corner.', '<b>الأسئلة المقالي</b> بالقلم، وبعدها ركن الامتحان.')}</span></p>
          </div>
          <${Ready} />
          <${ReadySum} />
        `, { sec: t('How to use this book', 'إزاي تستخدم الكتاب') }),

        // opener
        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">★</span><span className="t">${A ? html`المراجعة النهائية<br/>إدارة الأعمال` : html`Final revision<br/>Business Administration`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Three Papers, One Plan', 'تلات امتحانات وخطة واحدة')}</${H1}>
            <p className="hf-hand" style=${{ marginTop: '4px' }}>${t('eight lectures, built around what the final asks', 'تمن محاضرات متبنية على اللي الفاينل بيسأله')}</p></div>
          <${Talk} who="dev">${X('Eight lectures, and every one is a <b>list</b>. How do I remember which list belongs to which title?', 'تمن محاضرات وكل واحدة <b>قوايم</b>. أفتكر إزاي أنهي قايمة بتاعة أنهي عنوان؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('That is exactly what the papers test: a correct list under the <b>wrong title</b>. So here you will always learn the title and the list together.', 'هو ده بالظبط اللي الامتحان بيختبره: قايمة صح تحت <b>عنوان غلط</b>. عشان كده هنا هتذاكر العنوان والقايمة مع بعض دايمًا.')}</${Talk}>
          <${Talk} who="mgr">${X('Set the goal, list the steps, check the result: <b>manage</b> your revision.', 'حط الهدف ورتّب الخطوات وراجع النتيجة: <b>أدِر</b> مراجعتك.')}</${Talk}>
        `, { sec: t('Opener', 'البداية') }),

        // the course map
        page(html`
          <${H2}>${t('The big picture: eight stops', 'الصورة الكبيرة: تمن محطات')}</${H2}>
          <div className="hf-baF-legend hf-in">${[1, 2, 3, 4].map(g => html`<span key=${g}><i className=${'hf-baF-g' + g}></i>${GRP[g][A ? 1 : 0]}</span>`)}</div>
          <${CourseMap} />
          <${Hand} arrow="up">${t('tap a stop: what you must be able to do after it', 'دوس على محطة: تعرف تعمل إيه بعدها')}</${Hand}>
        `, { sec: t('The big picture', 'الصورة الكبيرة') }),

        // threads
        page(html`
          <${H2}>${t('How the ideas connect', 'الأفكار مربوطة ببعض إزاي')}</${H2}>
          ${p('Four threads run through the course. Pick one and see which lectures light up.', 'فيه أربع خيوط ماشيين في المادة كلها. اختار واحد وشوف أنهي محاضرات بتنوّر.')}
          <${Threads} />
          <${Grow} />
          <${Hand}>${t('the threads are our links; every fact in them is from the notes', 'الربط من عندنا، والمعلومات نفسها من النوتس')}</${Hand}>
        `),

        // anatomy of the final
        page(html`
          <${H2}>${t('Anatomy of the final', 'تشريح الفاينل')}</${H2}>
          ${p('Three past finals: always 2 hours and 60 marks. Tap a paper.', 'تلات امتحانات فاتوا، ودايمًا ساعتين و 60 درجة. دوس على امتحان.')}
          <${Paper} />
          <${Grow} />
          <${Hand}>${t('the class files have no midterm paper, and one page of the 2022/23 final is missing', 'مفيش ورقة ميدترم في ملفات الدفعة، وفيه صفحة ناقصة من فاينل 2022/23')}</${Hand}>
          ${p('In every one (oldest paper first): scientific terms (10 marks), True or False (24, 21, 15), written answers (20, 20, 30) and <b>at least one diagram</b>. No paper has an official key, but see the next page.', 'في كل مرة (من الأقدم للأحدث): مصطلحات (10 درجات)، وصح وغلط (24 ثم 21 ثم 15)، ومقالي (20 ثم 20 ثم 30)، و<b>رسمة على الأقل</b>. ومفيش نموذج إجابة رسمي للامتحانات، بس شوف الصفحة الجاية.')}
        `, { sec: t('Anatomy of the final', 'تشريح الفاينل') }),

        // the coordinator's Final Revision Sheet compared with the papers (counted question by question)
        page(html`
          <${H2}>${t('The sheet behind the papers', 'الشيت اللي وراه الامتحانات')}</${H2}>
          ${p('The course coordinator\'s <b>Final Revision Sheet</b> has 70 True/False, 15 choices, 20 terms and 21 essays, with answers for most. Compare it with the papers:', 'منسقة المادة ليها <b>شيت مراجعة للفاينل</b>: 70 صح وغلط، و 15 اختياري، و 20 مصطلح، و 21 مقالي، وأغلبهم بإجاباتهم. قارنه بالامتحانات:')}
          <${Kv} rows=${A ? [['2022/23', 'كل المصطلحات وكل المقالي فيه، و 2 من 4 اختياري (من غير الصفحة الناقصة)'], ['2023/24', 'التوصيل والمصطلحات والمقالي كلهم فيه، وكل عبارات الصح والغلط من جمله وقوايمه'], ['2024/25', 'كله منه تقريبًا، ما عدا سؤال عناصر التنظيم الستة']]
            : [['2022/23', 'all the terms and all the essays, and 2 of the 4 choices (without the missing page)'], ['2023/24', 'the matching, terms and essays; every True/False uses its sentences or lists'], ['2024/25', 'almost everything, except the six elements of organizing']]} />
          ${watch('They change <b>one word</b>. The four steps of organizing were called "steps of <b>planning</b>" on the sheet, "principles of <b>planning</b>" in 2023/24, and "steps of <b>motivation</b>" in 2024/25. False each time.', 'بيغيّروا <b>كلمة واحدة</b>. خطوات التنظيم الأربعة اتسمّت خطوات <b>planning</b> في الشيت، ومبادئ <b>planning</b> في 2023/24، وخطوات <b>motivation</b> في 2024/25. وغلط في كل مرة.')}
          <${Grow} />
          <${Hand}>${t('its questions are in the Quiz of each lecture', 'أسئلته موجودة في الـ Quiz بتاع كل محاضرة')}</${Hand}>
        `),

        // what repeats

        // hot list
        page(html`
          <${H2}>${t('The hot list', 'الـ hot list')}</${H2}>
          <div className="hf-baF-legend hf-in"><span><i className="hf-baF-c22"></i><bdi>2022/23*</bdi></span><span><i className="hf-baF-c23"></i><bdi>2023/24</bdi></span><span><i className="hf-baF-c24"></i><bdi>2024/25</bdi></span></div>
          <${Hot} />
          <p className="hf-baF-src">${X('Questions per topic, counted by us. * without its missing page. Above the line: in all three; topics of one final only are left out. L8: in none.', 'عدد الأسئلة لكل موضوع، وإحنا اللي عدّيناها. * من غير الصفحة الناقصة. اللي فوق الخط جه في التلاتة، واللي جه مرة واحدة مش هنا. ومحاضرة 8 مجتش خالص.')}</p>
        `),

        /* ── Lecture 1 ── */
        page(html`
          <${LT} n=${1} />
          <${H2}>${t('Management: you must know', 'الإدارة: لازم تعرف')}</${H2}>
          <${Def}>${X('<b>Management</b>: the process of using different resources (human/ physical/ financial/ technical) to achieve specific objectives through the managerial functions.', 'الـ <b>management</b> هي عملية استخدام موارد مختلفة (بشرية ومادية ومالية وفنية) عشان نحقق أهداف محددة من خلال الوظايف الإدارية.')}</${Def}>
          <${Kn} items=${A ? [
            'الـ <b>manager</b> هو <b>الشخص</b> المسؤول عن أداء ناس تانية. والـ management هي <b>العملية</b>.',
            'الوظايف الخمسة بالترتيب: planning و organizing و staffing و influencing و controlling.',
            'وظايف <b>المنظمة</b> ستة: الإنتاج والموارد البشرية والتسويق والمالية والعلاقات العامة والـ R&amp;D. ومينفعش نفصلها عن وظايف الإدارة.',
            'المستويات تلاتة: top (زي chairman)، و middle (رؤساء الأقسام)، و first-line (مدير مكتب).',
            'الـ <b>science</b> معرفة ومبادئ ونظريات، والـ <b>art</b> موهبة ومهارات وخبرة. والاتنين <b>complementary</b>، والإدارة علم اجتماعي.'
          ] : [
            'A <b>manager</b> is <b>the person</b> responsible for the work performance of other people. Management is <b>the process</b>.',
            'The 5 functions in order: planning, organizing, staffing, influencing, controlling.',
            'The 6 functions of the <b>organization</b>: production, human resources, marketing, finance, public relations, R&amp;D. We cannot separate them from the functions of management.',
            '3 levels: top (chairman), middle (heads of departments), first-line (office manager).',
            '<b>Science</b> = knowledge, principles, theories. <b>Art</b> = talent, skills, experience. They are <b>complementary</b>; management is a social science.'
          ]} />
        `, { sec: sec(1) }),
        page(html`
          <${H2}>${t('Two lists and one swap', 'قايمتين وتبديلة')}</${H2}>
          <${Kn} items=${A ? [
            'خصائص الإدارة <b>الخمسة</b>: عملية اجتماعية (من خلال الناس)، ومبنية على الفعل، وبتحقق نتائج بتنسيق مجهود الناس، والكمبيوتر بيساعدها ومش بيحل محلها، و dynamic و innovative.',
            'بنحتاج الإدارة في <b>كل</b> المنظمات وعلى <b>كل</b> المستويات.'
          ] : [
            'The <b>5 characteristics</b>: a social process (through people); action-based; results through coordinating the efforts of others; aided, not replaced by computers; dynamic and innovative.',
            'Management is needed in <b>all</b> organizations and at <b>all</b> levels.'
          ]} />
          <${Two} a=${[t('Old manager', 'المدير القديم'), t('A boss. Manages group members. Commands and instructions. Decides mostly alone. Hides information.', 'شايف نفسه boss. بيدير الأعضاء. أوامر وتعليمات. بيقرر لوحده غالبًا. بيخبي المعلومات.')]}
            b=${[t('New manager', 'المدير الحديث'), t('A team leader. Works with and for members. Results. Invites others to decide. Shares information.', 'شايف نفسه team leader. بيشتغل مع الأعضاء وعشانهم. نتائج. بيشرّك غيره في القرار. بيشارك المعلومات.')]} />
          ${watch('"Social process" means <b>through people</b>. "It aims at predetermined objectives" is another characteristic, so that sentence is False (Final 2023/24).', 'معنى social process إنها <b>من خلال الناس</b>. أما تحقيق أهداف محددة فخاصية تانية، عشان كده العبارة غلط (فاينل 2023/24).')}
        `),
        page(html`
          <${H2}>${t('Right goal? Resources used well?', 'الهدف صح؟ والموارد مستخدمة كويس؟')}</${H2}>
          <${Fig} name="ba-eff-eff" />
        `),
        page(html`
          <${H2}>${t('Lecture 1: the book part', 'محاضرة 1: جزء الكتاب')}</${H2}>
          <${Kn} items=${A ? [
            '<b>المهارات</b>: conceptual و human و technical. كل ما تطلع لفوق: الـ conceptual تزيد والـ technical تقل، والـ human مهمة في كل المستويات.',
            '<b>الأشكال القانونية</b>: الـ sole proprietorship (المالك بيدفع الديون من جيبه)، والـ general partnership (كل شريك مسؤول عن كل الديون)، والـ limited liability company (الشركا مش مسؤولين)، والـ corporation (عمرها مستمر وبتبيع أوراق مالية).',
            '<b>الـ systems approach</b>: مدخلات، ثم تحويل بالوظايف الخمسة، ثم مخرجات، ثم feedback.',
            '<b>الـ task environment</b>: موردين وموزعين وعملاء ومنافسين. والـ <b>general</b>: قوى اقتصادية وتكنولوجية واجتماعية وسكانية وسياسية وقانونية.'
          ] : [
            '<b>Skills</b>: conceptual, human, technical. Going up: conceptual more, technical less; human matters at all levels.',
            '<b>Legal forms</b>: sole proprietorship (the owner pays debts personally), general partnership (each partner is liable for all debts), limited liability company (partners are not liable), corporation (perpetual life, sells securities).',
            '<b>Systems approach</b>: inputs → transformation (the 5 functions) → outputs → feedback.',
            '<b>Task environment</b>: suppliers, distributors, customers, competitors. <b>General</b>: economic, technological, socio-cultural, demographic, political, legal forces.'
          ]} />
          <${Grow} />
          ${book()}
        `),

        /* ── Lecture 2 ── */
        page(html`
          <${LT} n=${2} />
          <${H2}>${t('The table of the three schools', 'جدول المدارس التلاتة')}</${H2}>
          <div className="hf-baF-t3 hf-in">${(A ? [
            ['h', 'Classical', 'Behavioral', 'Contemporary'],
            ['r', 'التركيز (focus)'], ['', 'على الشغل', 'على العمال', 'على البيئة الخارجية'],
            ['r', 'الافتراضات'], ['', 'الإنسان rational: احتياجات مادية وجسدية', 'الإنسان social: احتياجات نفسية واجتماعية', 'المنظمة open system، والنجاح حسب الموقف'],
            ['r', 'الإنتاجية تزيد بـ'], ['', 'تقسيم العمل والـ time and motion study', 'الـ job enlargement والـ motivation', '(مش مكتوبة في الجدول)'],
            ['r', 'النقد (criticism)'], ['', 'الناس كأنهم آلات، والفلوس أهم حافز', 'المتغيرات الداخلية بس', 'أهملت الكفاءة والسلطة جوه المنظمة']
          ] : [
            ['h', 'Classical', 'Behavioral', 'Contemporary'],
            ['r', 'Focus'], ['', 'Work', 'Workers', 'External environment'],
            ['r', 'Assumptions'], ['', 'Man is rational: financial, physical needs', 'Man is social: psychological, social needs', 'Open system; success depends on the situation'],
            ['r', 'Productivity rises by'], ['', 'Division of labor; time and motion study', 'Job enlargement; motivation', '(not in the table)'],
            ['r', 'Criticism'], ['', 'People as machines; money matters most', 'Internal variables only', 'Ignored efficiency and power inside']
          ]).map((r, i) => r[0] === 'r' ? html`<span key=${i} className="r">${r[1]}</span>` : r.slice(1).map((c, j) => html`<span key=${i + '-' + j} className=${r[0]}>${c}</span>`))}</div>
          <${Hand} red=${true}>${t('the wrong choices are the criticisms of the other two schools', 'الاختيارات الغلط هي نقد المدرستين التانيين')}</${Hand}>
        `, { sec: sec(2) }),
        page(html`
          <${H2}>${t('What each school looked at', 'كل مدرسة بصّت على إيه')}</${H2}>
          <${Fig} name="ba-look-forgot" />
        `),
        page(html`
          <${H2}>${t('Quick check: whose idea?', 'سؤال سريع: فكرة مين؟')}</${H2}>
          <${Match} id="m2" left=${['Taylor', 'Mayo', 'Fayol', 'Weber', 'McGregor', 'Simon, Barnard']}
            right=${A ? ['نظرية (X) ونظرية (Y)', 'دراسات Hawthorne: الحوافز النفسية ونوع الإشراف', 'الإدارة عملية اتخاذ قرارات', 'أبو الـ Scientific Management: الـ One Best Way', 'الـ bureaucracy وتلات أنواع سلطة', 'المبادئ الـ 14 للإدارة']
              : ['Theory (X) and Theory (Y)', 'Hawthorne: psychological incentives, type of supervision', 'Management is a process of decision making', 'Father of Scientific Management: One Best Way', 'Bureaucracy and three types of authority', 'The 14 principles of management']}
            answer=${[3, 1, 5, 4, 0, 2]} />
          <${Grow} />
          <${Hand}>${t('Taylor and Mayo are on the slides; the other four come from the book', 'الـ slides فيها Taylor و Mayo بس، والأربعة التانيين من الكتاب')}</${Hand}>
        `),
        page(html`
          ${watch('Two sentences to know by heart: <b>contingency theory</b> (situational approach) = "choosing the best method for a particular situation". And <b>Herbert Simon</b> is not the Father of Scientific Management: that is <b>Taylor</b> (Final 2024/25).', 'جملتين تحفظهم: الـ <b>contingency theory</b> (أو situational approach) معناها تختار أحسن طريقة لموقف معين. و <b>Herbert Simon</b> مش أبو الـ Scientific Management، ده <b>Taylor</b> (فاينل 2024/25).')}
          ${mq('m2a', /important need for teaching management in general/)}
          <${Kn} items=${A ? ['~الدراسة الرسمية للإدارة بدأت كجزء أو انعكاس للـ <b>Industrial Revolution</b>.', '~فترات الكتاب: Classical من 1900 لـ 1930، و Neo-Classical من 1930 لـ 1960، و Modern من 1960.'] : ['~The formal study of management began as a part or reflection of the <b>Industrial Revolution</b>.', '~Book periods: Classical 1900 to 1930, Neo-Classical 1930 to 1960, Modern 1960 onwards.']} />
        `),
        page(html`
          <${H2}>${t('Lecture 2: the book part', 'محاضرة 2: جزء الكتاب')}</${H2}>
          <${Kn} items=${A ? [
            '<b>مبادئ Fayol الـ 14</b>:<span class="ltr">division of work, authority and responsibility, discipline, unity of command, unity of direction, subordination of personal interest, remuneration, centralization, scalar chain, order, equity, stability of tenure, span of cooperation, initiative</span>', 
            '<b>سلطات Weber التلاتة</b>: charismatic، و traditional، و rational/ legal (وهي الأكثر كفاءة).', 
            '<b>مبادئ Weber الستة</b>: اختصاصات ثابتة، وتسلسل، ومستندات مكتوبة، وتدريب متخصص، وطاقة عمل كاملة، وقواعد عامة.', 
            'نظرية <b>(X)</b>: الناس بتكره الشغل فراقبهم. ونظرية <b>(Y)</b>: الناس بتحب الشغل فثق فيهم.', 
            'الـ <b>system</b>: أجزاء مترابطة بتكوّن كيان واحد: مدخلات ومعالجة ومخرجات.'
          ] : [
            '<b>Fayol, 14 principles</b>: division of work, authority and responsibility, discipline, unity of command, unity of direction, subordination of personal interest, remuneration, centralization, scalar chain, order, equity, stability of tenure, span of cooperation, initiative.', 
            '<b>Weber, 3 authorities</b>: charismatic, traditional, rational/ legal (the most efficient).', 
            '<b>Weber, 6 principles</b>: fixed areas, hierarchy, written documents, expert training, full working capacity, general rules.', 
            '<b>Theory (X)</b>: people dislike work, so control them. <b>Theory (Y)</b>: people enjoy work, so trust them.', 
            '<b>System</b>: interrelated and interdependent parts that produce a unified whole; input, process, output.'
          ]} />
          <${Grow} />
          ${book()}
        `),

        /* ── Lecture 3 ── */
        page(html`
          <${LT} n=${3} />
          <${H2}>${t('Planning: you must know', 'التخطيط: لازم تعرف')}</${H2}>
          <${Def}>${X('<b>Planning</b>: the process of determining tasks (jobs) that should be performed, in order to achieve the organizational goals and objectives.', 'الـ <b>planning</b> هو عملية تحديد المهام اللي لازم تتعمل عشان نحقق أهداف المنظمة. الكلمة المفتاح: <b>determining tasks</b>.')}</${Def}>
          <${Stat} items=${A ? [['Long', 'طويل المدى: strategic'], ['Medium', 'متوسط: intermediate'], ['Short', 'قصير: operational']] : [['Long', 'term: strategic'], ['Medium', 'term: intermediate'], ['Short', 'term: operational']]} />
          <${Two} a=${[t('1 · Protective', 'الأول: Protective'), t('Decreases <b>risk</b>: problems are identified and eliminated before they arise.', 'بيقلل <b>المخاطر</b>: نكتشف المشاكل ونشيلها قبل ما تحصل.')]}
            b=${[t('2 · Affirmative', 'التاني: Affirmative'), t('Increases <b>success</b>: helps the organization to reach its goals.', 'بيزوّد <b>النجاح</b>: بيساعد المنظمة توصل لأهدافها.')]} />
          <${Kn} items=${A ? ['التخطيط عن المستقبل، فمحتاج <b>prediction</b>: نقلل المخاطر ونستغل الفرص.', 'الـ <b>SWOT</b> بيبص على البيئة <b>الداخلية والخارجية</b> مع بعض.'] : ['Planning is about the future, so it needs <b>prediction</b>: minimize risks, use opportunities.', '<b>SWOT</b> scans <b>both</b> the internal and the external environments.']} />
        `, { sec: sec(3) }),
        page(html`
          <${H2}>${t('SWOT: inside or outside?', 'الـ SWOT: جوه ولا بره؟')}</${H2}>
          <${Fig} name="ba-swot" />
        `),
        page(html`
          <${H2}>${t('Quick check: the four principles', 'سؤال سريع: المبادئ الأربعة')}</${H2}>
          <${Match} id="m3" left=${['Contribution', 'Primacy', 'Spread', 'Effectiveness / efficiency']}
            right=${A ? ['كل المديرين بيخططوا، بس على مستويات مختلفة', 'بيخدم الأهداف بتكلفة أقل', 'بيسهّل تحقيق غرض المنظمة وأهدافها', 'بييجي قبل كل الوظايف الإدارية'] : ['All managers plan, but on different levels', 'The amount it contributes to objectives in lower costs', 'It facilitates the accomplishment of the purpose and objectives', 'It precedes all managerial functions']}
            answer=${[2, 3, 0, 1]} />
          ${watch('"Affirmative means decreasing risk" is False: that is <b>protective</b>. The 2023/24 final also wrote "influencing" instead of planning: two swaps in one sentence.', 'عبارة إن الـ affirmative بيقلل المخاطر غلط، ده الـ <b>protective</b>. وفاينل 2023/24 كمان كتب influencing بدل planning: تبديلتين في جملة واحدة.')}
        `),
        page(html`
          <${H2}>${t('The six steps, in order', 'الخطوات الستة بالترتيب')}</${H2}>
          <${Order} id="o3" steps=${[['Set goals and objectives', 'نحط الأهداف'], ['List alternative ways', 'نعدّ الطرق البديلة'], ['Develop premises (assumptions)', 'نحط الافتراضات (premises)'], ['Choose the best alternative', 'نختار أحسن بديل'], ['Supporting plans and budgets', 'خطط مساعدة وميزانيات'], ['Put the plans into action', 'ننفّذ الخطط']]} mix=${[3, 0, 5, 2, 4, 1]} />
        `),
        page(html`
          <${H2}>${t('Lecture 3: the book part', 'محاضرة 3: جزء الكتاب')}</${H2}>
          <${Kn} items=${A ? [
            '<b>أدوات التخطيط</b>: الـ forecasting (judgmental و time-series)، والـ scheduling (الـ Gantt والـ Milestone والـ PERT).',
            'الـ <b>critical path</b> هو <b>أطول</b> مسار، وهو اللي بيحدد مدة المشروع.',
            '<b>الأهداف حسب المستوى</b>: mission، وبعدها strategic (الإدارة العليا)، و tactical (الوسطى)، و operational (الأقل).',
            'الـ <b>MBO</b> ستة: أهداف المنظمة، وأهداف الوحدة، واقتراحات الأعضاء، والتفاوض أو الموافقة، وخطط العمل، ومراجعة الأداء.'
          ] : [
            '<b>Planning tools</b>: forecasting (judgmental, time-series) and scheduling (Gantt, Milestone, PERT).',
            'The <b>critical path</b> is the <b>longest</b> path; it decides the duration of the project.',
            '<b>Goals by level</b>: mission, strategic (top), tactical (middle), operational (lower-level).',
            '<b>MBO, six elements</b>: organizational goals, unit objectives, members\' proposals, negotiate or agree, action plans, review performance.'
          ]} />
          <${Box} kind="brain">${bp('Path A takes 4 + 3 days, path B takes 2 + 8 days. How long is the project?', 'المسار الأول <bdi>4 + 3</bdi> أيام، والتاني <bdi>2 + 8</bdi> أيام. المشروع ياخد قد إيه؟')}<${Reveal} id="cp3">${bp('A = 7, B = 10. The critical path is B, so <b>10 days</b>.', 'الأول 7 والتاني 10. الـ critical path هو التاني، يعني <b>10 أيام</b>.')}</${Reveal}></${Box}>
          <${Grow} />
          ${book()}
        `),

        /* ── Lecture 4 ── */
        page(html`
          <${LT} n=${4} />
          <${H2}>${t('Organizing: you must know', 'التنظيم: لازم تعرف')}</${H2}>
          <${Def}>${X('<b>Organizing</b>: assigning the tasks developed during planning to different members, and establishing orderly uses for all resources in the organization.', 'الـ <b>organizing</b> هو توزيع المهام اللي طلعت من التخطيط على الأعضاء، وترتيب استخدام كل موارد المنظمة.')}</${Def}>
          <${Kn} items=${A ? [
            '<b>الغرض الأول</b>: <b>بيقلل</b> تكرار المجهود وزيادة التكلفة والموارد العاطلة.',
            '<b>الغرض التاني</b>: بيحدد الموارد: أنهي، وإمتى، وفين، وإزاي.',
            'الـ <b>structure</b> هو <b>system</b> بيحدد الـ hierarchy. والـ <b>chart</b> هو <b>diagram</b> للـ structure.',
            'الـ chart بيبيّن تلات حاجات: مسؤوليات كل قسم، وعلاقات الأقسام ببعض، وهرم الإدارة. ونوعين: flat (أفقي) و tall (رأسي).'
          ] : [
            '<b>Purpose 1</b>: it <b>minimizes</b> duplication of efforts, cost overruns, and idle resources.',
            '<b>Purpose 2</b>: it helps identify the resources to use: which, when, where, how.',
            'The <b>structure</b> is the <b>system</b> that defines a hierarchy. The <b>chart</b> is the <b>diagram</b> of it.',
            'The chart shows three things: responsibilities of each department, relationships of departments, hierarchy of management. Two types: flat (horizontal), tall (vertical).'
          ]} />
          ${watch('"Diagram" in the question = <b>chart</b>, not structure.', 'كلمة diagram في السؤال معناها <b>chart</b>، مش structure.')}
        `, { sec: sec(4) }),
        page(html`
          <${H2}>${t('The six elements', 'العناصر الستة')}</${H2}>
          <${Fig} name="ba-six-elements" />
        `),
        page(html`
          <${H2}>${t('Quick check: which element?', 'سؤال سريع: أنهي عنصر؟')}</${H2}>
          <${Match} id="m4" left=${['Designing jobs', 'Grouping jobs', 'Reporting relationships', 'Distributing authority', 'Coordinating activities', 'Line and staff']}
            right=${A ? ['الـ delegation واللامركزية', 'الـ rotation والـ enrichment', 'اللي بينفّذ واللي بينصح', 'سلسلة الأوامر ونطاق الإشراف', 'الوظيفة أو المنتج أو العميل أو المكان', 'ربط شغل الأقسام ببعض']
              : ['Delegation and decentralization', 'Rotation, enlargement, enrichment', 'The doers and the advisers', 'Chain of commands, span of management', 'Function, product, customer, location', 'Linking the departments']}
            answer=${[1, 4, 3, 0, 5, 2]} />
          <${Grow} />
          <${Hand} red=${true}>${t('the 4 steps came as "planning" (2023/24) and "motivation" (2024/25): both False', 'الخطوات الأربعة جت باسم planning وباسم motivation، والاتنين غلط')}</${Hand}>
        `),
        page(html`
          <${H2}>${t('Lecture 4: the book part', 'محاضرة 4: جزء الكتاب')}</${H2}>
          <${Kn} items=${A ? [
            'الـ <b>rotation</b> تنقل بين وظايف، والـ <b>enlargement</b> مهام أكتر، والـ <b>enrichment</b> مهام أكتر وتحكم أكتر. وكمان: job characteristics approach و work team.', 
            'الـ <b>chain of commands</b> فيها unity of command (رئيس واحد بس) و scalar principle (خط سلطة متصل).', 
            'الـ <b>delegation</b> تلاتة: responsibility و authority و accountability.', 
            'الـ <b>span</b> عدد المرؤوسين. التشابه بيزوّده، والتعقيد ووقت التنسيق وطول الـ chart بيقللوه. والواسع معناه منظمة flat.'
          ] : [
            '<b>Rotation</b>: move between jobs. <b>Enlargement</b>: more tasks. <b>Enrichment</b>: more tasks and more control. Also: job characteristics approach, work team.', 
            '<b>Chain of commands</b> = unity of command (only one boss) + scalar principle (an unbroken line of authority).', 
            '<b>Delegation</b>: responsibility, authority, accountability.', 
            '<b>Span</b> = the number of subordinates. Similarity makes it greater; complexity, coordination time and chart height make it smaller. Wide span: flat organization.'
          ]} />
          <${Box} kind="pencil" title=${t('Graicunas: count the interactions', 'معادلة Graicunas: عدّ الـ interactions')}>
            ${bp('I = N (2<sup>N</sup> ÷ 2 + N − 1). A manager has 6 subordinates. How many interactions?', 'المعادلة:<span class="ltr">I = N (2<sup>N</sup> ÷ 2 + N − 1)</span>مدير عنده 6 مرؤوسين. كام interaction؟')}
            <${Reveal} id="gr">${bp('6 × (64 ÷ 2 + 6 − 1) = 6 × 37 = <b>222</b>. The book prints 2n instead of 2<sup>N</sup>, a misprint ‡: its own answers (6 and 18) fit only the power.', 'الحل:<span class="ltr">6 × (64 ÷ 2 + 6 − 1) = 6 × 37 = 222</span>والكتاب طابع 2n بدل الأس، ودي غلطة طباعة ‡')}</${Reveal}>
          </${Box}>
          <${Grow} />
          ${book()}
        `),

        /* ── Lecture 5 ── */
        page(html`
          <${LT} n=${5} />
          <${H2}>${t('Staffing: you must know', 'التوظيف: لازم تعرف')}</${H2}>
          <${Def}>${X('<b>Staffing</b>: the process by which the organization creates a <b>pool of applicants</b> and makes a choice from that pool to provide the <b>right person in the right place at the right time</b>.', 'الـ <b>staffing</b> هو العملية اللي المنظمة بتجمع بيها <b>مجموعة متقدمين</b> وتختار منهم، عشان توفّر <b>الشخص الصح في المكان الصح في الوقت الصح</b>.')}</${Def}>
          <${Kn} items=${A ? [
            'الـ <b>HRM</b>: كل الأنشطة اللي المديرين بيعملوها عشان يجذبوا الموظفين ويحافظوا عليهم، ويضمنوا إن أداءهم عالي وبيخدم أهداف المنظمة.',
            'المكونات <b>الخمسة</b> بالترتيب: recruitment and selection، ثم training and development، ثم performance appraisal and feedback، ثم pay and benefits، ثم labor relations.',
            '<b>قبل التعيين</b>: human resources planning (توقع الطلب والعرض) و job analysis.'
          ] : [
            '<b>HRM</b>: all activities managers engage in to attract and retain employees, and to ensure that they perform at a high level and contribute to organizational goals.',
            'The <b>five components</b> in order: recruitment and selection; training and development; performance appraisal and feedback; pay and benefits; labor relations.',
            '<b>Before recruiting</b>: human resources planning (demand and supply forecasts) and job analysis.'
          ]} />
          <${Hand}>${t('the list of five came as the same True statement in 2023/24 and 2024/25', 'قايمة الخمسة جت بنفس العبارة في 2023/24 و 2024/25، والإجابة صح')}</${Hand}>
        `, { sec: sec(5) }),
        page(html`
          <${H2}>${t('Five components, all joined', 'خمس مكونات متوصلين ببعض')}</${H2}>
          <${Fig} name="ba-hrm-web" />
        `),
        page(html`
          <${H2}>${t('Lecture 5: the book part', 'محاضرة 5: جزء الكتاب')}</${H2}>
          <${Kn} items=${A ? [
            '<b>أدوات الاختيار الستة</b>: معلومات الخلفية، والمقابلات، والاختبارات الورقية، واختبارات القدرة البدنية، واختبارات الأداء، والـ references. ولازم تبقى reliable و valid.',
            'الـ <b>training</b> للوظيفة الحالية والمستويات الأقل. والـ <b>development</b> لمسؤوليات جديدة وللمديرين. وقبلهم needs assessment.',
            '<b>التقييم</b>: trait (الموظف عامل إزاي)، و behavior (بيعمل إيه)، و result (حقق إيه).',
            'الـ <b>pay level</b> مقارنة بمنظمات تانية، والـ <b>pay structure</b> بين الوظايف جوه المنظمة. والـ cafeteria-style: الموظف بيختار مزاياه.',
            'الـ <b>mediator</b> بيساعد على الاتفاق، والـ <b>arbitrator</b> بيحل الخلاف على تفسير العقد.'
          ] : [
            '<b>Six selection tools</b>: background information, interviews, paper-and-pencil tests, physical ability tests, performance tests, references. They must be reliable and valid.',
            '<b>Training</b>: current jobs, lower levels. <b>Development</b>: new responsibilities, managers. A needs assessment comes first.',
            '<b>Appraisals</b>: trait (what workers are like), behavior (what they do), result (what they accomplish).',
            '<b>Pay level</b>: compared with other organizations. <b>Pay structure</b>: jobs inside the organization. Cafeteria-style: employees choose their benefits.',
            '<b>Mediator</b>: helps reach the agreement. <b>Arbitrator</b>: resolves conflicts over interpreting the contract.'
          ]} />
          <${Grow} />
          ${book()}
        `),
        page(html`
          <${H2}>${t('Lecture 5: feedback, pay, unions', 'محاضرة 5: الـ feedback والمرتبات والنقابات')}</${H2}>
          <${Kn} items=${A ? [
            '<b>المعلومات</b>: الـ objective حقايق وأرقام، والـ subjective رأي المدير. <b>والتقييم</b>: الـ formal في مواعيد محددة، والـ informal وقت الحاجة.', 
            '<b>إرشادات الـ feedback السبعة</b>: محدد وينفع يتصلّح، وحل مشكلة مش نقد، وعبّر عن ثقتك، ورسمي وغير رسمي، وامدح، ومن غير نقد شخصي وباحترام، وجدول زمني.', 
            'الـ <b>training</b> في فصل أو أثناء الشغل. والـ <b>development</b> بيزوّد خبرات متنوعة وتعليم رسمي.', 
            '<b>مزايا بالقانون</b>: تعويض إصابات العمل، والتأمين الاجتماعي، وتأمين البطالة. والباقي اختياري لصاحب العمل.', 
            'الـ <b>collective bargaining</b>: تفاوض بين النقابات والمديرين. والـ <b>grievance procedure</b>: العامل يشتكي من معاملة ظالمة.'
          ] : [
            '<b>Information</b>: objective = facts and numbers; subjective = managers\' perceptions. <b>Appraisals</b>: formal = set times; informal = as the need arises.', 
            '<b>Seven feedback guidelines</b>: specific and correctable; problem solving, not criticizing; express confidence; formally and informally; praise; no personal criticisms, respect; a timetable.', 
            '<b>Training</b>: classroom instruction and on-the-job. <b>Development</b> adds varied work experiences and formal education.', 
            '<b>Benefits required by law</b>: workers\' compensation, social security, unemployment insurance. The rest are optional for employers.', 
            '<b>Collective bargaining</b>: negotiation between labor unions and managers. <b>Grievance procedure</b>: workers voice unfair treatment.'
          ]} />
          <${Grow} />
          ${book()}
        `),
        page(html`
          <${H2}>${t('Quick check: from outside or inside?', 'سؤال سريع: من بره ولا من جوه؟')}</${H2}>
          <${Sort} id="s5" bins=${t([['Ext', 'External'], ['Int', 'Internal']], [['بره', 'External'], ['جوه', 'Internal']])} items=${A ? [
            ['عدد المتقدمين ممكن يبقى كبير', 0], ['المرشحين عارفين المنظمة وهي عارفاهم', 1], ['أرخص وأسرع', 1], ['أفكار جديدة على المشاكل', 0], ['عدد المرشحين محدود', 1], ['مش متأكدين من أدائهم بعدين', 0], ['بيرفع معنويات الموظفين', 1]
          ] : [
            ['A potentially large pool', 0], ['Candidates are known and familiar', 1], ['Cheaper and faster', 1], ['A fresh approach to problems', 0], ['A limited pool', 1], ['Uncertainty about performance', 0], ['Better employee morale', 1]
          ]} />
          ${watch('Job <b>description</b> = tasks, duties, responsibilities. Job <b>specification</b> = knowledge, skills, abilities.', 'الـ job <b>description</b> فيه المهام والواجبات والمسؤوليات. والـ job <b>specification</b> فيه المعرفة والمهارات والقدرات.')}
        `),

        /* ── Lecture 6 ── */
        page(html`
          <${LT} n=${6} />
          <${H2}>${t('Four definitions, four key words', 'أربع تعريفات وأربع كلمات')}</${H2}>
          <${Kv} rows=${A ? [
            ['Influencing', 'توجيه <b>أنشطة</b> أعضاء المنظمة في الاتجاهات المناسبة. وجواه: leading و motivating و communicating.'],
            ['Leadership', 'توجيه <b>سلوك</b> الناس ناحية تحقيق الأهداف.'],
            ['Motivation', '<b>الحالة الداخلية</b> اللي بتخلي الشخص يتصرف بطريقة تضمن تحقيق الأهداف.'],
            ['Inter\u00ADpersonal commu\u00ADnication', 'مشاركة معلومات بين اتنين أو أكتر عشان يوصلوا <b>لفهم مشترك</b>.']
          ] : [
            ['Influencing', 'Guiding the <b>activities</b> of organization members in appropriate directions. It includes leading, motivating, communicating.'],
            ['Leadership', 'Directing the <b>behavior</b> of others toward the accomplishment of objectives.'],
            ['Motivation', 'The <b>internal state</b> that causes an individual to behave in a way that ensures the accomplishment of goals.'],
            ['Inter\u00ADpersonal commu\u00ADnication', 'Sharing information between two or more individuals or groups to reach a <b>common understanding</b>.']
          ]} />
          ${watch('Final 2024/25 put the communication definition under "Leadership": <b>False</b>.', 'فاينل 2024/25 حط تعريف التواصل تحت اسم Leadership، وده <b>غلط</b>.')}
        `, { sec: sec(6) }),
        page(html`
          <${H2}>${t('The expectancy chain', 'سلسلة الـ expectancy')}</${H2}>
          <${Fig} name="ba-expectancy" />
        `),
        page(html`
          <${H2}>${t('Quick check: barrier or skill?', 'سؤال سريع: عائق ولا مهارة؟')}</${H2}>
          <${Sort} id="s6" bins=${t([['Bar', 'Barrier'], ['Ski', 'Skill']], [['عائق', 'عائق'], ['مهارة', 'مهارة']])} items=${A ? [
            ['قلة الـ motivation والاهتمام', 0], ['رسايل واضحة وكاملة', 1], ['لغة مش مناسبة', 0], ['كلام مش صريح و filtering', 0], ['المستقبل ينتبه ويسمع', 1], ['معلومات أكتر من اللازم', 0], ['وسيلة مناسبة للرسالة', 1]
          ] : [
            ['Low motivation', 0], ['Clear and complete messages', 1], ['Inappropriate language', 0], ['Dishonest dialog', 0], ['Receivers pay attention and listen', 1], ['Information overload', 0], ['A suitable medium', 1]
          ]} />
          ${watch('Both 2023/24 and 2024/25 called <b>barriers</b> "essential skills": False. The other 3 of the 7: insufficient non verbal communication, poor skills, electronic problems.', 'فاينل 2023/24 و 2024/25 كتبوا <b>عوائق</b> وسمّوها essential skills، والإجابة غلط. القايمة 7، والتلاتة الباقيين: قلة التواصل غير اللفظي، وضعف مهارات التواصل، ومشاكل التواصل الإلكتروني.')}
        `),
        page(html`
          <${H2}>${t('Lecture 6: the book part', 'محاضرة 6: جزء الكتاب')}</${H2}>
          <${Kn} items=${A ? [
            '<b>أنواع القوة الخمسة</b>: legitimate (المنصب)، و reward، و coercive (التهديد)، و referent (الكاريزما والولاء)، و expert (المعرفة).',
            '<b>أدوار القائد الأربعة</b>: directing و coaching و supporting و delegating. والإدارة بتدّي نظام، والقيادة بتدّي تغيير.',
            'عند <b>Herzberg</b>: الـ motivators بتعمل رضا، والـ hygiene factors بتمنع عدم الرضا بس.',
            'الـ <b>equity</b>: العدل بالمقارنة بغيرك. والـ <b>behavior modification</b> أربعة: reinforcement و avoidance و punishment و extinction.',
            '<b>نظريات الموقف</b>: LPC (الموقف مناسب قد إيه)، و path-goal (المكافآت والطريق ليها)، و VYJ (درجة مشاركة المجموعة)، و LMX (علاقات مختلفة)، و life cycle (نضج التابعين).',
            '<b>الدوافع</b>: primary (فطرية وجسدية)، و general (فطرية ومش جسدية)، و secondary (متعلمة).'
          ] : [
            '<b>Five kinds of power</b>: legitimate (position), reward, coercive (threat), referent (charisma, loyalty), expert (knowledge).',
            '<b>Four leadership roles</b>: directing, coaching, supporting, delegating. Management gives order, leadership gives change.',
            '<b>Herzberg</b>: motivators create satisfaction; hygiene factors only prevent dissatisfaction.',
            '<b>Equity</b>: fairness relative to others. <b>Behavior modification</b>: reinforcement, avoidance, punishment, extinction.',
            '<b>Situational theories</b>: LPC (situational favorableness), path-goal (rewards and the way to them), VYJ (group participation), LMX (different relationships), life cycle (maturity of followers).',
            '<b>Motives</b>: primary (unlearned, physiological), general (unlearned, not physiological), secondary (learned).'
          ]} />
          ${book()}
        `),

        /* ── Lecture 7 ── */
        page(html`
          <${LT} n=${7} />
          <${H2}>${t('Controlling: you must know', 'الرقابة: لازم تعرف')}</${H2}>
          <${Def}>${X('<b>Controlling</b>: an ongoing process: the <b>measurement and correction of performance</b>, to make sure that the objectives and plans of the organization are accomplished.', 'الـ <b>controlling</b> عملية مستمرة معناها <b>قياس الأداء وتصحيحه</b>، عشان نتأكد إن أهداف المنظمة وخططها اتحققت.')}</${Def}>
          <${Kn} items=${A ? [
            '<b>الهدف</b>: يساعد المديرين ينجّحوا نظام الإدارة كله. والرقابة الفعالة بتحسّن الأداء والإنتاجية لأنها بتساعد الناس يصلّحوا المشاكل.',
            '<b>بعد المقارنة</b> فيه تلات اختيارات: متعملش حاجة، أو حل المشكلة، أو راجع المعايير.'
          ] : [
            '<b>Purpose</b>: to help managers enhance the success of the overall management system. Effective control improves job performance and productivity by helping people correct problems.',
            '<b>Three choices</b> after comparing: do nothing, solve the problem, or revise the standards.'
          ]} />
          <${Stat} items=${A ? [['Before', 'قبل الشغل: preventive'], ['During', 'أثناء الشغل: concurrent'], ['After', 'بعد الشغل: feedback']] : [['Before', 'work: preventive'], ['During', 'work: concurrent'], ['After', 'work: feedback']]} />
          ${watch('"Controlling increases duplication of efforts": False in 2023/24 and 2024/25. <b>Organizing minimizes</b> it.', 'عبارة إن الرقابة بتزوّد تكرار المجهود جت في 2023/24 و 2024/25، والإجابة غلط. الـ <b>organizing بيقلله</b>.')}
        `, { sec: sec(7) }),
        page(html`
          <${H2}>${t('Before, during, after', 'قبل وأثناء وبعد')}</${H2}>
          <${Fig} name="ba-time-types" />
        `),
        page(html`
          <${H2}>${t('Lecture 7: the book part', 'محاضرة 7: جزء الكتاب')}</${H2}>
          <${Kn} items=${A ? [
            '<b>المجالات</b> أربعة: physical و human و information و financial. و<b>المستويات</b> أربعة: operations و financial و structural و strategic. المشترك بينهم financial بس.',
            '<b>الاستراتيجيات</b>: external (مكافآت خارجية والمدير بيراقب) أو internal (التزام بأهداف المنظمة).',
            'الـ <b>operations control</b> تلاتة: preliminary (قبل ما الموارد تدخل)، و screening (أثناء التحويل)، و post-action (بعده).',
            'الـ <b>budget</b> خطة بالأرقام: financial أو operating أو non-monetary. والـ <b>balance sheet</b> في لحظة، والـ <b>income statement</b> على مدة.',
            'الـ <b>bureaucratic</b> هدفه compliance: قواعد صارمة ومكافآت فردية. والـ <b>clan</b> هدفه commitment: أعراف الجماعة ومكافآت جماعية.',
            '<b>مقاومة الرقابة</b>: رقابة زيادة، ومكافأة عدم الكفاءة، والخوف من المحاسبة. والعلاج: رقابة فعالة من الأول، ومشاركة، وإجراءات تحقق.'
          ] : [
            '<b>4 areas</b>: physical, human, information, financial. <b>4 levels</b>: operations, financial, structural, strategic. Only "financial" is in both.',
            '<b>Strategies</b>: external (external rewards, managers control) or internal (commitment to goals).',
            '<b>Operations control</b>: preliminary (before resources enter), screening (during), post-action (after).',
            '<b>Budget</b> = a plan in numbers: financial, operating, non-monetary. <b>Balance sheet</b>: a point in time. <b>Income statement</b>: a period.',
            '<b>Bureaucratic</b>: compliance, strict rules, individual rewards. <b>Clan</b>: commitment, group norms, group rewards.',
            '<b>Resistance</b>: over control, rewarding inefficiency, accountability. Cure: effective control from the start, participation, verification procedures.'
          ]} />
          ${book()}
        `),
        page(html`
          <${H2}>${t('Lecture 7: who controls, and with what', 'محاضرة 7: مين بيراقب وبإيه')}</${H2}>
          <${Kn} items=${A ? [
            'الـ <b>controller</b>: بيساعد الـ line managers، وبينسق نظام الرقابة، وبيجمع المعلومات. والمسؤولية النهائية على <b>كل المديرين</b>.', 
            'الـ <b>financial statement</b>: صورة عن جانب من الوضع المالي.', 
            'الـ <b>ratio analysis</b>: نسب مالية بتقيس الصحة المالية.', 
            'الـ <b>audit</b>: <b>تقييم مستقل</b> لنظم المحاسبة والمالية والتشغيل.', 
            'الـ <b>strategic control</b>: الاستراتيجية المنفّذة بتحقق الأهداف الاستراتيجية ولا لأ؟', 
            '<b>الشركات العالمية</b>: centralized (تقارير وزيارات كتير) أو decentralized (أقل وبتفاصيل أقل).', 
            'الـ <b>bureaucratic</b> مع هيكل tall، والـ <b>clan</b> مع هيكل flat.'
          ] : [
            '<b>Controller</b>: helps line managers, coordinates the control system, gathers information. The ultimate responsibility is on <b>all managers</b>.', 
            '<b>Financial statement</b>: a profile of some aspect of the financial circumstances.', 
            '<b>Ratio analysis</b>: financial ratios that assess financial health.', 
            '<b>Audit</b>: an <b>independent appraisal</b> of the accounting, financial, and operational systems.', 
            '<b>Strategic control</b>: does the implemented strategy achieve the strategic goals?', 
            '<b>Global firms</b>: centralized (frequent reports and visits) or decentralized (fewer, less detailed).', 
            '<b>Bureaucratic</b> control goes with a tall structure, <b>clan</b> control with a flat one.'
          ]} />
          <${Grow} />
          ${book()}
        `),

        /* ── Lecture 8 ── */
        page(html`
          <${LT} n=${8} />
          <${H2}>${t('Decisions: study this last', 'القرارات: ذاكرها آخر حاجة')}</${H2}>
          <${Box} kind="relax">${bp('This lecture is from the <b>book only</b>: no slides, and no question in the papers we have. Study it after 1 to 7, unless the doctors say it is included.', 'المحاضرة دي من <b>الكتاب بس</b>: مفيش slides، ومجاش منها سؤال في الامتحانات اللي معانا. ذاكرها بعد 1 لـ 7، إلا لو الدكاترة قالوا إنها داخلة.')}</${Box}>
          <${Kn} items=${A ? [
            'الـ <b>decision</b>: اختيار بين بديلين متاحين أو أكتر. وكل ما الـ <b>scope</b> يوسع، المدير المسؤول يبقى أعلى.',
            '<b>عناصر الموقف الستة</b>: حالة الطبيعة، ومتخذي القرار، والأهداف، والبدايل المناسبة، وترتيبها، والاختيار بينها.',
            'الـ <b>programmed</b>: روتين وله قاعدة (إمتى ندفع الفواتير). والـ <b>non-programmed</b>: جديد ومن غير قاعدة، والغلط فيه أقرب (دخول سوق جديد).',
            'الـ <b>intuition</b>: إحساس وقرار في لحظته. والـ <b>reasoned judgment</b>: وقت ومجهود وتقييم، وهو أكتر عقلانية.'
          ] : [
            '<b>Decision</b>: a choice between two or more available alternatives. Broader <b>scope</b>, higher manager.',
            '<b>Six elements</b>: state of the nature, decision makers, goals to be served, relevant alternatives, ordering of alternatives, choice of alternatives.',
            '<b>Programmed</b>: routine, a rule exists (when to pay bills). <b>Non-programmed</b>: novel, no rules, error more likely (enter a new market).',
            '<b>Intuition</b>: hunches, on the spot. <b>Reasoned judgment</b>: time, effort, careful evaluation; more rational.'
          ]} />
        `, { sec: sec(8) }),
        page(html`
          <${H2}>${t('Six steps to a decision', 'ست خطوات للقرار')}</${H2}>
          <${Fig} name="ba-six-steps" />
        `),
        page(html`
          <${H2}>${t('Two models, three conditions', 'موديلين وتلات ظروف')}</${H2}>
          <${Two} a=${[t('Classical', 'الـ Classical'), t('Prescriptive: how decisions <b>should</b> be made. All information available. Result: the <b>optimum</b> decision.', 'بيقول القرار <b>المفروض</b> يتاخد إزاي (prescriptive). كل المعلومات متاحة. والنتيجة قرار <b>optimum</b>.')]}
            b=${[t('Administrative', 'الـ Administrative'), t('March and Simon: bounded rationality, incomplete information, <b>satisfying</b>.', 'بتاع March و Simon: الـ bounded rationality، ومعلومات ناقصة، والـ <b>satisfying</b>.')]} />
          <${Kn} items=${A ? [
            'المعلومات ناقصة بسبب: risk، و uncertainty، و ambiguous information.',
            '<b>الظروف</b>: certainty (عارف النتيجة)، و uncertainty (مش عارف أي حاجة)، و risk (يقدر يقدّر بس).',
            '<b>الأدوات</b>: probability theory للـ risk، و decision tree لسلسلة قرارات، و break-even للتكلفة والإيراد.',
            '<b>إدارة المواد</b>: الهدف سلسلة مكونات متقطعش. والـ MRP نظام بالكمبيوتر، والـ EOQ بيقلل تكلفة الطلب والتخزين مع بعض، والـ JIT بيجيب المطلوب وقت الحاجة بالظبط.',
            'إرسال الطلبات من الأوحش للأحسن: facsimile أو PDF، ثم EDI، ثم موقع مشترك للموردين.'
          ] : [
            'Information is incomplete because of risk, uncertainty, and ambiguous information.',
            '<b>Conditions</b>: complete certainty (knows the results), complete uncertainty (no idea), risk (can only estimate).',
            '<b>Tools</b>: probability theory for risk, decision tree for a series of decisions, break-even for costs and revenues.',
            '<b>Materials management</b>: an unbroken chain of components. MRP: a computerized system. EOQ: minimizes both ordering and carrying costs. JIT: only when needed, in the exact amounts.',
            'Releases, worst to best: facsimile or PDF, EDI, common supplier website.'
          ]} />
        `),
        page(html`
          <${H2}>${t('Break-even, and one practice question', 'نقطة التعادل وسؤال تدريب')}</${H2}>
          <${Box} kind="pencil" title=${t('Break-even (L8)', 'نقطة التعادل (محاضرة 8)')}>
            ${bp('Our numbers: fixed costs 90,000. Price 45. Average variable cost 30. How many units?', 'أرقام من عندنا: التكلفة الثابتة <bdi>90,000</bdi>، والسعر 45، ومتوسط التكلفة المتغيرة 30. كام وحدة؟')}
            <${Reveal} id="be">${bp('fixed ÷ (price − variable) = 90,000 ÷ (45 − 30) = <b>6,000 units</b>. Check: 6,000 × 45 = 270,000 = 90,000 + 6,000 × 30.', 'الثابت على (السعر ناقص المتغير):<span class="ltr">90,000 ÷ (45 − 30) = 6,000 units</span>والتأكد:<span class="ltr">6,000 × 45 = 270,000 = 90,000 + 6,000 × 30</span>')}</${Reveal}>
          </${Box}>
          <${Box} kind="exam" title=${t('Practice question (the site\'s)', 'سؤال تدريب (من الموقع)')}>
            ${pq('p1', /After checking four, he takes the first/)}
          </${Box}>
        `),

        /* ── the written questions of the past papers ── */
        page(html`
          <${H2}>${t('The written questions that always come up', 'الأسئلة المقالي اللي بتيجي دايمًا')}</${H2}>
          ${p('Every written question of the three finals is in the next pages. <b>Try, check, then uncover the points.</b>', 'كل سؤال كتابة في التلات امتحانات موجود في الصفحات الجاية. <b>جرّب وصحّح، وبعدين اكشف النقط.</b>')}
          <${Kv} rows=${A ? [
            ['المصطلح', 'خمس تعريفات في كل فاينل (درجتين لكل واحد).'],
            ['وصّل', 'ست مصطلحات قدام تسع اختيارات (2023/24).'],
            ['قارن', 'أنواع القيادة، والـ effectiveness والـ efficiency.'],
            ['ارسم', 'الرقابة، والتواصل، وهرم الخطط، وهرم Maslow.'],
            ['اكتب خطوات', 'خطوات التنظيم، وخطوات الرقابة.'],
            ['اكتب قايمة', 'العناصر الستة، ومبادئ الرقابة، وأنواعها، والممارسات، والتحديات، وصفات الأهداف، ونوعين الـ structures.']
          ] : [
            ['Term', '5 definitions in every final (2 marks each).'],
            ['Match', '6 terms with 9 choices (2023/24).'],
            ['Compare', 'Leadership styles; effectiveness and efficiency.'],
            ['Draw', "Controlling, communication, the hierarchy of plans, Maslow's pyramid."],
            ['Steps', 'Of organizing, of controlling.'],
            ['List', 'Six elements, principles and types of control, practices, challenges, characteristics of goals, two structures.']
          ]} />
          <${Grow} />
          <${Hand}>${t('an essay is 5 marks: title, points in order, one line on each (our advice)', 'السؤال المقالي بـ 5 درجات: العنوان، والنقط بالترتيب، وسطر لكل نقطة (نصيحة من عندنا)')}</${Hand}>
        `, { sec: t('Written questions', 'الأسئلة المقالي') }),

        page(html`
          <p className="hf-baF-src">${T(pp('2024/25', 'Q3', 10))}</p>
          <${Terms} id="t24" defs=${['The managerial school which assumed that man is social and has his own psychological and social needs.', 'The informal organizational relationships among members of the organization.', 'The person who is responsible for the work performance of other people.', 'The process by which the organization creates a pool of applicants and makes a choice from that pool to provide the right person in the right place at the right time.', 'Choosing the best method for a particular situation.']}
            bank=${['Behavioral School', 'Informal Structure', 'Manager', 'Staffing', 'Contingency Theory', 'Management', 'Classical School']} ans=${[0, 1, 2, 3, 4]} mix=${[5, 3, 0, 6, 4, 2, 1]}
            after=${['Watch 3: "the <b>person</b>" is the manager; "the process" is management.', 'خد بالك من رقم 3: كلمة <b>person</b> يعني manager، وكلمة process يعني management.']} />
        `, { sec: t('Scientific terms', 'المصطلح العلمي') }),
        page(html`
          <p className="hf-baF-src">${T(pp('2023/24', 'Q2 First', 10))}</p>
          <${Terms} id="t23" defs=${['The process of sharing information between two or more individuals or groups to reach a common understanding.', 'The theory which assumed that man is social and has his own psychological and social needs.', 'The theory which stated that a person will be motivated if he expects that effort will lead to performance, and performance will lead to a reward, and the reward will satisfy an important need.', 'The diagram representing the organizational structure of a company.', 'The long-term planning.']}
            bank=${['Interpersonal Communication', 'Behavioral School', 'Expectancy Theory', 'Organizational Chart', 'Strategic Planning', 'Contingency Theory', 'Leadership']} ans=${[0, 1, 2, 3, 4]} mix=${[2, 6, 4, 1, 5, 3, 0]}
            after=${['"Expects" gives you the name: <b>expectancy</b>. "Situation" would be contingency.', 'كلمة expects هي اسم النظرية: <b>expectancy</b>. ولو قال situation تبقى contingency.']} />
        `),
        page(html`
          <p className="hf-baF-src">${T(pp('2022/23', 'Q1 First', 10))}</p>
          <${Terms} id="t22" defs=${['The process of using different resources to achieve specific objectives through carrying out the managerial functions.', 'The process of directing the behavior of others toward the accomplishment of goals.', 'The process of measuring and correcting performance in order to make sure that the organizational goals and objectives are attained.', 'The long-term planning.', 'Choosing the best method for a particular situation.']}
            bank=${['Management', 'Leadership', 'Controlling', 'Strategic Planning', 'Contingency Theory', 'Influencing', 'Organizing', 'Motivation']} ans=${[0, 1, 2, 3, 4]} mix=${[7, 2, 5, 0, 4, 6, 1, 3]}
            after=${['<b>Behavior</b> of others = leadership; <b>activities</b> of members = influencing.', 'توجيه <b>السلوك</b> يبقى leadership، وتوجيه <b>الأنشطة</b> يبقى influencing.']} />
        `),
        page(html`
          ${ours()}
          <${Terms} id="tour" defs=${['The internal state that causes an individual to behave in a way that ensures the accomplishment of goals and objectives.', 'The process of determining tasks that should be performed, in order to achieve the organizational goals.', 'The position which provides expertise, advice, and support for line positions.', 'The control that takes place as work is being performed.', 'The principle that planning precedes all managerial functions.']}
            bank=${['Motivation', 'Planning', 'Staff Position', 'Concurrent Control', 'Primacy of Planning', 'Feedback Control', 'Line Position', 'Organizing']} ans=${[0, 1, 2, 3, 4]} mix=${[6, 4, 1, 5, 0, 7, 3, 2]}
            after=${['Same style as the papers; the definitions are the lectures\'.', 'نفس ستايل الامتحانات، والتعريفات من المحاضرات.']} />
        `),

        page(html`
          <p className="hf-baF-src">${T(pp('2023/24', 'Q1 First', 9) + t(' · match (shortened)', ' · وصّل (باختصار مننا)'))}</p>
          <${Fill} id="mt" rows=${true} opts=${[['<b>a</b> · advice and support for line positions'], ['<b>b</b> · in the direct chain of commands'], ['<b>c</b> · best method for a particular situation'], ['<b>d</b> · financial incentives matter most'], ['<b>e</b> · pool of applicants, the right person'], ['<b>f</b> · food, water, and rest'], ['<b>g</b> · self respect, respect from others'], ['<b>h</b> · control efforts on exceptions'], ['<b>i</b> · feed forward, before they occur']].map(x => [x[0], '<bdi dir="ltr">' + x[0] + '</bdi>'])}
            ans=${[3, 2, 1, 4, 6, 8]} slotText=${v => 'abcdefghi'[v]}
            draw=${slot => html`<div className="hf-baF-duo" dir="ltr">${['1 Classical School', '2 Situational Approach', '3 Line Position', '4 Staffing', '5 Esteem Needs', '6 Future-Directed Controls'].map((x, i) => html`<span key=${i}><span>${x}</span>${slot(i)}</span>`)}</div>`}
            after=${['Left over: staff position (a), physiological (f), exception (h).', 'الباقي: الـ staff position والـ physiological والـ exception.']} />
        `, { sec: t('Match and compare', 'وصّل وقارن') }),

        page(html`
          <${Ask} from=${T(pp('2024/25', 'Q2 First (a)', 5) + t(' · also Final 2023/24', ' · وكمان فاينل 2023/24'))} q="Compare between: the <b>leadership</b> styles (3 styles)." />
          <${TableFill} id="ls" head=${[t('Style', 'النوع'), 'Who decides?', 'Group input']} rows=${[
            ['Auto\u00ADcratic', 'Auto\u00ADcratic', ['the group members', 'the leader, independently', 'the leader, with input from the group', 'little or none', 'allowed', 'left to them'], [1, 3]],
            ['Demo\u00ADcratic', 'Demo\u00ADcratic', ['the leader, independently', 'allowed', 'the leader, with input from the group', 'the group members', 'little or none', 'left to them'], [2, 1]],
            ['Laissez-Faire', 'Laissez-Faire', ['little or none', 'the leader, independently', 'left to them', 'allowed', 'the group members', 'the leader, with input from the group'], [4, 2]]
          ]} />
          <${Hand}>${t('tap a cell to change it; the group decides alone in only one style', 'دوس على الخانة عشان تتغير، والمجموعة بتقرر لوحدها في نوع واحد بس')}</${Hand}>
        `),
        page(html`
          <${H2}>${t('What to write: 3 styles', 'تكتب إيه: 3 أنواع')}</${H2}>
          <${Recall} id="r-ls" items=${[
            ['<b>Authoritarian (Autocratic)</b>: they make decisions independently with little or no input from group members.', 'الـ <b>Authoritarian (Autocratic)</b>: بيقرر لوحده، ورأي المجموعة قليل أو مش موجود.'],
            ['<b>Participative (Democratic)</b>: they offer guidance to group members, but they also allow input from them.', 'الـ <b>Participative (Democratic)</b>: بيوجّه المجموعة، وكمان بيسمح برأيها.'],
            ['<b>Delegative (Laissez-Faire)</b>: they offer little or no guidance, and leave decision making up to the members.', 'الـ <b>Delegative (Laissez-Faire)</b>: توجيهه قليل أو مش موجود، وبيسيب القرار للأعضاء.'],
            ['Extra (book): autocratic fits little time; democratic is generally the most effective; laissez-faire fits highly qualified members.', 'زيادة من الكتاب: الـ autocratic لما الوقت قليل، والـ democratic الأكتر فعالية عمومًا، والـ laissez-faire لأعضاء مؤهلين جدًا.']
          ]} />
          <${Grow} />
          ${watch('Write <b>both names</b> of each style. "Democratic leaders always decide independently" is False.', 'اكتب <b>الاسمين</b> لكل نوع. وعبارة إن الـ democratic دايمًا بيقرر لوحده غلط.')}
        `),
        page(html`
          <${Ask} from=${T(pp('2024/25', 'Q2 First (b)', 5))} q="Compare between: the managerial <b>effectiveness</b> &amp; <b>efficiency</b>." />
          <${TableFill} id="ee" head=${[t('Point', 'النقطة'), 'Effective\u00ADness', 'Efficiency']} rows=${[
            ['Meaning', 'المعنى', ['doing things right', 'doing the right things'], [1, 0]],
            ['Concern', 'بتهتم بـ', ['meeting the planned goals', 'reducing costs: money, time, effort'], [0, 1]],
            ['Measure (book)', 'القياس (الكتاب)', ['proportion of resources used', 'how close we come to the goals'], [1, 0]]
          ]} />
          ${p('<b>End with:</b> they are both needed to maximize the organizational performance and success.', '<b>اختم بـ:</b> الاتنين مطلوبين مع بعض عشان أداء المنظمة ونجاحها يوصلوا لأقصى حد.')}
          <${Box} kind="brain">${bp('Our variant: a cafe sells a drink that everybody wants, but it wastes milk, so the price is too high. Which case?', 'تدريب من عندنا: كافيه بيبيع مشروب كل الناس عايزاه، بس بيهدر لبن فالسعر غالي عليهم. أنهي حالة؟')}
            <${Reveal} id="v-ee">${bp('<b>High effectiveness, low efficiency</b>: right goal, poor use of resources.', 'الـ <b>effectiveness عالية والـ efficiency قليلة</b>: الهدف صح والموارد مهدورة.')}</${Reveal}></${Box}>
        `),
        page(html`
          <${Ask} from=${T(pp('2024/25', 'Q2 Second (a)', 5))} q="Illustrate using diagrams: the process of <b>controlling</b> (4 steps)." />
          <${Fill} id="dc" opts=${[['Set Standards', 'Set Standards'], ['Measure Performance', 'Measure Performance'], ['Compare to Standards', 'Compare to Standards'], ['Take Corrective Action', 'Take Corrective Action'], ['Do Nothing', 'Do Nothing'], ['Solve the Problem', 'Solve the Problem'], ['Revise the Standards', 'Revise the Standards']]}
            ans=${[0, 1, 2, 3, 4, 5, 6]} free=${[[4, 5]]} mix=${[2, 6, 0, 4, 3, 5, 1]}
            draw=${(slot, ar) => html`<div className="hf-baF-draw">
              ${slot(0)}<span className="aw">↓</span>${slot(1)}<span className="aw">↓</span>${slot(2)}<span className="aw">↓</span>${slot(3)}<span className="aw">↓</span>
              <div className="tri" dir="ltr">${slot(4)}${slot(5)}${slot(6)}</div>
              <div className="back">${ar ? 'الخط ده راجع من المربع اللي تحت على اليمين لأول مربع' : 'a line goes back from the bottom right box to box 1'}</div></div>`} />
        `, { sec: t('Draw it', 'ارسمها') }),
        page(html`
          <${Ask} from=${T(pp('2023/24', 'Q2 Second (d)', 5))} q="Mention the <b>four</b> main <b>steps</b> of the <b>controlling</b> process." />
          <${Recall} id="r-cs" items=${[
            ['<b>Setting standards</b>: meaningful, accepted by the people doing the measuring and those being measured.', '<b>نحط المعايير (Setting standards)</b>: ليها معنى، وموافق عليها اللي بيقيس واللي بيتقاس.'],
            ['<b>Measuring performance</b>: agree on the aspects to be measured, the degree of accuracy, and who will implement it.', '<b>نقيس الأداء (Measuring performance)</b>: نتفق نقيس إيه، وبأي دقة، ومين هيقيس.'],
            ['<b>Comparing measured performance to standards</b>: profitability, productivity, market position, leadership, employees\' attitudes.', '<b>نقارن بالمعايير (Comparing)</b>: زي الربحية والإنتاجية والمركز في السوق.'],
            ['<b>Taking corrective actions whenever necessary</b>: bring performance up to the standards, such as modifying past plans.', '<b>ناخد إجراء تصحيحي لو محتاجين (Corrective actions)</b>: زي إننا نعدّل الخطط القديمة.']
          ]} />
          <${Grow} />
          <${Hand} red=${true}>${t('in the drawing: 7 boxes (4 + 3) and the return line', 'في الرسمة: أربع مربعات وتحتهم تلاتة، والخط الراجع')}</${Hand}>
        `),
        page(html`
          <${Ask} from=${T(pp('2024/25', 'Q2 Second (b)', 5))} q="Illustrate using diagrams: the process of interpersonal <b>communication</b> (4 elements)." />
          <${Fill} id="dm" opts=${[['Sender', 'Sender'], ['Message', 'Message'], ['Receiver', 'Receiver'], ['Feedback', 'Feedback'], ['Barrier', 'Barrier'], ['Leader', 'Leader']]} ans=${[0, 1, 2, 3]} mix=${[3, 5, 1, 0, 4, 2]}
            draw=${slot => html`<div className="hf-baF-comm" dir="ltr">${slot(0)}<i>→</i>${slot(1)}<i>→</i>${slot(2)}<div className="ret"><i>↑</i>${slot(3)}<i>←</i></div></div>`} />
          <${Grow} />
          <${Box} kind="brain">${bp('A manager explains a task by phone. The employee answers: "So you need it on Sunday?" Name the four elements. (Our example.)', 'مدير بيشرح مهمة في التليفون، والموظف رد: "يعني عايزها يوم الحد؟" سمّي الأربع عناصر. (مثال من عندنا.)')}
            <${Reveal} id="v-cm">${bp('Encoder: the manager. Message: the encoded task. Decoder: the employee. Feedback: his question, so the manager knows he understood.', 'المرسل هو المدير، والرسالة هي شرح المهمة، والمستقبل هو الموظف، والـ feedback هو سؤاله، وبيه المدير يعرف إنه فهم.')}</${Reveal}></${Box}>
        `),
        page(html`
          <${Ask} from=${T(pp('2022/23', 'Q1 Second (d)', 5))} q="Identify the <b>four basic elements</b> of the interpersonal <b>communication</b> process." />
          <${Recall} id="r-ce" items=${[
            ['<b>Encoder (Source/ Sender)</b>: the person who encodes information that he wants to share with others.', 'الـ <b>Encoder (Source/ Sender)</b>: الشخص اللي بيحوّل المعلومة اللي عايز يشاركها لرسالة.'],
            ['<b>Message</b>: the encoded information.', 'الـ <b>Message</b>: المعلومة بعد ما اتحولت.'],
            ['<b>Decoder (Destination/ Receiver)</b>: the person with whom the encoder is attempting to share information.', 'الـ <b>Decoder (Destination/ Receiver)</b>: الشخص اللي المرسل بيحاول يوصّل له المعلومة.'],
            ["<b>Feedback</b>: the decoder's reaction to the message. The encoder can use it to ensure successful communication.", 'الـ <b>Feedback</b>: رد فعل المستقبل على الرسالة، والمرسل يستخدمه عشان يتأكد إن التواصل نجح.']
          ]} />
          <${Grow} />
          <${Talk} who="cust">${X('No feedback, no way to know the message arrived. Draw that arrow first, not last!', 'من غير feedback مش هتعرف الرسالة وصلت ولا لأ. ارسم السهم ده الأول مش الآخر!')}</${Talk}>
        `),
        page(html`
          <p className="hf-baF-src">${T(pp('2023/24', 'Q2 Second (c)', 5))}</p>
          <${H2}>${t('Draw the hierarchy of plans', 'ارسم هرم الخطط')}</${H2}>
          <${Pyr} id="ph" opts=${[['Purpose (Mission)', 'Purpose (Mission)'], ['Goals', 'Goals'], ['Strategies', 'Strategies'], ['Policies', 'Policies'], ['Procedures &amp; Rules', 'Procedures &amp; Rules'], ['Programs', 'Programs'], ['Budgets', 'Budgets']]} mix=${[4, 1, 6, 3, 0, 5, 2]} />
        `),
        page(html`
          <${H2}>${t('One line for each level', 'سطر لكل مستوى')}</${H2}>
          <${Recall} id="r-ph" items=${[
            ['<b>Purpose (Mission)</b>: what the organization is existing to do.', 'الـ <b>Purpose (Mission)</b>: المنظمة موجودة عشان تعمل إيه.'],
            ['<b>Goals (Objectives)</b>: targets or end results desired.', 'الـ <b>Goals (Objectives)</b>: النتايج النهائية اللي عايزينها.'],
            ['<b>Strategies</b>: action plans implying allocation of resources.', 'الـ <b>Strategies</b>: خطط عمل فيها توزيع موارد.'],
            ['<b>Policies</b>: guidelines for thinking in decision making.', 'الـ <b>Policies</b>: إرشادات للتفكير في القرارات.'],
            ['<b>Procedures</b>: steps to be followed. <b>Rules</b>: a specific action allowed or prohibited.', 'الـ <b>Procedures</b>: خطوات تتبع. والـ <b>Rules</b>: فعل محدد مسموح أو ممنوع.'],
            ['<b>Programs</b>: goals, policies, procedures, and rules for a special project.', 'الـ <b>Programs</b>: أهداف وسياسات وإجراءات وقواعد لمشروع معين.'],
            ['<b>Budgets</b>: expected results expressed in numbers.', 'الـ <b>Budgets</b>: النتايج المتوقعة بالأرقام.']
          ]} />
          <${Grow} />
          <${Hand}>${t('the slide has 7 levels; the book counts 8 types, because it splits procedures and rules', 'الـ slide فيها 7 مستويات، والكتاب بيعد 8 عشان بيفصل الـ procedures عن الـ rules')}</${Hand}>
        `),
        page(html`
          <${Ask} from=${T(pp('2022/23', 'Q1 Second (c)', 5))} q="Illustrate using a <b>diagram</b> “<b>Maslow’s Hierarchy of Needs</b>”. (<b>support your answer with examples</b>)" />
          <${Pyr} id="pm" from=${58} opts=${[['Self-Actualization', 'Self-Actualization'], ['Esteem', 'Esteem'], ['Social', 'Social'], ['Security', 'Security'], ['Physiological', 'Physiological']]} mix=${[3, 0, 4, 2, 1]}
            after=${['Examples, base to top: food, water, rest; safety, job security; friendship, affiliation; self respect, respect from others; achievement, success.', 'الأمثلة من تحت لفوق: أكل ومية وراحة، ثم السلامة والأمان الوظيفي، ثم الصداقة والانتماء، ثم احترام النفس واحترام الناس، ثم الإنجاز والنجاح.']} />
          <${Hand}>${t('when one level is satisfied, the person looks to the level above', 'لما مستوى يتشبع، الشخص يبص على اللي فوقه')}</${Hand}>
        `),
        page(html`
          ${ours()}
          <${H2}>${t('Which level is it?', 'أنهي مستوى؟')}</${H2}>
          <${Match} id="v-mz" left=${['Physiological', 'Security', 'Social', 'Esteem', 'Self-actualization']}
            right=${A ? ['موظف فرحان إن زمايله بيحترموا رأيه', 'عامل طالب وقت راحة عشان ياكل', 'مهندسة عايزة تحقق أكبر إنجاز تقدر عليه', 'موظف عايز عقد دايم مش مؤقت', 'واحد جديد عايز يبقى له أصحاب في الفريق']
              : ['He is glad that colleagues respect his opinion', 'A worker asks for a break to eat and rest', 'She wants to reach her greatest achievement', 'He wants a permanent contract, not a temporary one', 'A newcomer wants friends in the team']}
            answer=${[1, 3, 4, 0, 2]} />
          <${Grow} />
          <${Hand} red=${true}>${t('friendship = social (2024/25); respect = esteem (2023/24)', 'الصداقة تبقى social، والاحترام يبقى esteem، والاتنين جم')}</${Hand}>
        `),

        page(html`
          <${Ask} from=${T(pp('2022/23', 'Q1 Second (b)', 5))} q="Clarify the <b>four main steps</b> of the <b>organizing</b> process." />
          <${Recall} id="r-os" items=${[
            ['<b>Assigning major tasks</b> that reflect the organizational plans and objectives to different members.', '<b>نوزّع المهام الكبيرة</b> اللي بتعكس خطط المنظمة وأهدافها على الأعضاء (Assigning).'],
            ['<b>Dividing major tasks into subtasks.</b>', '<b>نقسم المهام الكبيرة لمهام صغيرة</b> (Dividing into subtasks).'],
            ['<b>Allocating resources for subtasks.</b>', '<b>نوزّع الموارد على المهام الصغيرة</b> (Allocating resources).'],
            ['<b>Evaluating the results</b> of implementing the organizing strategy.', '<b>نقيّم نتايج</b> تنفيذ استراتيجية التنظيم (Evaluating the results).']
          ]} />
          <${Grow} />
          <${Box} kind="brain">${bp('Our variant: a trip for the class. "Transport" goes to Mona; it becomes bus, driver, timetable; each part gets money; after the trip they review it. Which step is "each part gets money"?', 'تدريب من عندنا: رحلة للدفعة. النقل على منى، واتقسم أتوبيس وسواق ومواعيد، وكل جزء أخد فلوس، وبعد الرحلة راجعوا. "كل جزء أخد فلوس" دي أنهي خطوة؟')}
            <${Reveal} id="v-os">${bp('Step 3: <b>allocating resources</b> for subtasks.', 'الخطوة التالتة: <b>توزيع الموارد</b> على المهام الصغيرة.')}</${Reveal}></${Box}>
        `, { sec: t('Steps and lists', 'خطوات وقوايم') }),
        page(html`
          <${Ask} from=${T(pp('2024/25', 'Q2 Third (b)', 5))} q="The 6 elements of organizing/ components that managers use in constructing an organization (set only 4)." />
          <${Recall} id="r-six" items=${[
            ['<b>Designing jobs</b>: the determination of an individual\'s work-related responsibilities.', 'الـ <b>Designing jobs</b>: تحديد مسؤوليات الفرد في الشغل.'],
            ['<b>Grouping jobs</b>: by function, product, customer, and location.', 'الـ <b>Grouping jobs</b>: حسب الوظيفة أو المنتج أو العميل أو المكان.'],
            ['<b>Establishing reporting relationships</b>: chain of commands and span of management.', 'الـ <b>Reporting relationships</b>: سلسلة الأوامر ونطاق الإشراف.'],
            ['<b>Distributing authority</b>: delegation and decentralization.', 'الـ <b>Distributing authority</b>: التفويض واللامركزية.'],
            ['<b>Coordinating activities</b>: linking activities of the various departments.', 'الـ <b>Coordinating activities</b>: ربط أنشطة الأقسام ببعض.'],
            ['<b>Differentiating between positions</b>: line (direct chain of commands) and staff (advice, support).', 'الـ <b>Differentiating between positions</b>: الـ line في سلسلة الأوامر، والـ staff بينصح ويدعم.']
          ]} />
        `),
        page(html`
          <${Ask} from=${T(pp('2024/25', 'Q2 Third (c)', 5))} q="Give a brief on: the 4 principles of controlling." />
          <${Recall} id="r-pc" items=${[
            ['<b>Action</b>: control is justified only if deviations from plans are corrected.', 'مبدأ الـ <b>Action</b>: الرقابة ليها لازمة بس لو الانحرافات عن الخطة اتصلّحت.'],
            ['<b>Exception</b>: the more managers concentrate control efforts on exceptions, the more successful the results.', 'مبدأ الـ <b>Exception</b>: كل ما المديرين يركزوا على الاستثناءات، النتايج تنجح أكتر.'],
            ['<b>Future-directed controls</b>: based on feed forward, so deviations are perceived before they occur and prevented.', 'مبدأ الـ <b>Future-directed controls</b>: معتمد على feed forward، فنشوف الانحراف قبل ما يحصل ونمنعه.'],
            ['<b>Efficiency and effectiveness</b>: efficient = minimum costs; effective = clear, accurate, suitable, flexible standards.', 'مبدأ الـ <b>Efficiency and effectiveness</b>: الـ efficient بأقل تكلفة، والـ effective بمعايير واضحة ودقيقة ومناسبة ومرنة.']
          ]} />
          <${Grow} />
          <${Box} kind="brain">${bp('Our variant: 30 branches, and the manager visits only the 2 that are far from the plan. Which principle?', 'تدريب من عندنا: عنده 30 فرع، وبيزور بس الاتنين البعاد عن الخطة. أنهي مبدأ؟')}
            <${Reveal} id="v-pc">${bp('The principle of <b>exception</b>.', 'مبدأ الـ <b>exception</b>.')}</${Reveal}></${Box}>
        `),
        page(html`
          <${Ask} from=${T(pp('2022/23', 'Q1 Second (e)', 5))} q="Distinguish the <b>three essential types</b> of <b>control</b>." />
          <${Recall} id="r-tc" items=${[
            ['<b>Preventive</b>: before work is performed; it focuses on eliminating predicted problems.', 'الـ <b>Preventive</b>: قبل الشغل، وبيركز على منع المشاكل المتوقعة.'],
            ['<b>Concurrent</b>: as work is being performed.', 'الـ <b>Concurrent</b>: أثناء الشغل.'],
            ['<b>Feedback</b>: after work has been performed; managers attempt to take corrective action.', 'الـ <b>Feedback</b>: بعد الشغل، والمديرين بيحاولوا ياخدوا إجراء تصحيحي.']
          ]} />
          <${H3}>${t('Fresh practice (ours): a restaurant', 'تدريب من عندنا: مطعم')}</${H3}>
          <${Sort} id="v-tc" bins=${[['P', 'Preventive'], ['C', 'Concurrent'], ['F', 'Feedback']]} items=${A ? [
            ['نكشف على التلاجات قبل ما نفتح', 0], ['الشيف يدوق الأكل وهو بيتطبخ', 1], ['نقرا تقييمات الزباين آخر اليوم', 2], ['ندرّب العمال قبل أول يوم', 0]
          ] : [
            ['Checking the fridges before opening', 0], ['Tasting the food while it cooks', 1], ['Reading the reviews at the end of the day', 2], ['Training the staff before day one', 0]
          ]} />
        `),
        page(html`
          <${Ask} from=${T(pp('2023/24', 'Q2 Second (b)', 5))} q="Outline <b>some</b> of the key <b>managerial practices</b> of <b>successful organizations</b>." />
          <${Builder} id="b-pr" items=${[
            ['Employment security', 'الأمان الوظيفي (employment security)', true], ['Centralization of decision making', 'مركزية القرار (centralization)', false], ['High standards in selecting personnel', 'معايير عالية في الاختيار', true],
            ['High compensation based on performance', 'مرتبات عالية حسب الأداء', true], ['Hiding company plans from workers', 'إخفاء خطط الشركة عن العمال', false], ['Extensive employees training', 'تدريب مكثف للموظفين', true],
            ['Promotion from within', 'الترقية من جوه المنظمة', true], ['Increasing status differences', 'زيادة الفروق بين الإدارة والباقي', false]
          ]} />
          <${Hand}>${t('3 are traps; also: decentralization, information sharing, reduction of status differences', 'فيه 3 فخاخ، والباقي: اللامركزية، ومشاركة المعلومات، وتقليل الفروق')}</${Hand}>
        `),
        page(html`
          <${Ask} from=${T(pp('2022/23', 'Q1 Second (a)', 5))} q="Outline <b>some</b> of the <b>new challenges</b> of <b>management</b>." />
          <${Recall} id="r-ch" items=${[
            ['<b>Information and digital technology</b>', '<b>المعلومات والتكنولوجيا الرقمية</b> (information and digital technology)'],
            ['<b>Change and diversity</b>', '<b>التغيير والتنوع</b> (change and diversity)'],
            ['<b>Social responsibility and sustainable development</b>', '<b>المسؤولية الاجتماعية والتنمية المستدامة</b> (social responsibility and sustainable development)'],
            ['<b>Increased competition</b>', '<b>زيادة المنافسة</b> (increased competition)'],
            ['<b>Global crisis</b>', '<b>الأزمات العالمية</b> (global crisis)']
          ]} />
          <${Grow} />
          ${watch('It came as an essay, as True/False with a hidden <b>not</b> (2023/24), and as a choice with "all of the above" (2024/25).', 'جت مقالي، وجت صح وغلط فيها كلمة <b>not</b> مستخبية (2023/24)، وجت اختيار وإجابته all of the above (2024/25).')}
        `),
        page(html`
          <${Ask} from=${T(pp('2024/25', 'Q2 Third (a)', 5))} q="Give a brief on: the characteristics of effective goals and objectives (set only 4)." />
          ${p('Six belong, two are traps.', 'ستة ينفعوا، واتنين فخاخ.')}
          <${Builder} id="b-go" items=${[
            ['Clear', 'واضحة (clear)', true], ['Shortage of information', 'نقص المعلومات (shortage of information)', false], ['Accurate', 'دقيقة (accurate)', true], ['Achievable', 'ممكن تتحقق (achievable)', true],
            ['Divisible', 'ينفع تتقسم (divisible)', true], ['Procedural inflexibility', 'جمود الإجراءات (procedural inflexibility)', false], ['Challenging', 'فيها تحدي (challenging)', true], ['Team-member participation', 'مشاركة أعضاء الفريق (participation)', true]
          ]} />
        `),
        page(html`
          <${Ask} from=${T(pp('2023/24', 'Q2 Second (e)', 5))} q="Clarify the <b>two</b> basic <b>types</b> of organizational <b>structures</b>." />
          <${Recall} id="r-st" items=${[
            ['<b>Formal Structure</b>: formal organizational relationships among members <b>through lines of authority</b> within the organization.', 'الـ <b>Formal Structure</b>: علاقات رسمية بين الأعضاء <b>من خلال خطوط السلطة</b> (lines of authority) جوه المنظمة.'],
            ['<b>Informal Structure</b>: informal organizational relationships among members.', 'الـ <b>Informal Structure</b>: علاقات غير رسمية بين الأعضاء.']
          ]} />
          <${H3}>${t('Fresh practice (ours)', 'تدريب من عندنا')}</${H3}>
          <${Sort} id="v-st" bins=${t([['For', 'Formal'], ['Inf', 'Informal']], [['رسمي', 'Formal'], ['غير', 'Informal']])} items=${A ? [
            ['تقرير بتبعته لمديرك', 0], ['نصيحة من صاحبك في قسم تاني', 1], ['مشرف بيوزّع الورديات', 0], ['زمايل بيتغدوا سوا كل يوم', 1]
          ] : [
            ['A report you send to your manager', 0], ['Advice from a friend in another department', 1], ['A supervisor gives out the shifts', 0], ['Colleagues who have lunch together', 1]
          ]} />
        `),
        page(html`
          ${ours()}
          <${Ask} from=${t('In the same style, not asked yet as an essay', 'بنفس الستايل، ولسه مجاش مقالي')} q="Outline the <b>limitations</b> of <b>planning</b>, then its two <b>purposes</b>." />
          <${Recall} id="r-lm" items=${[
            ['<b>Procedural inflexibilities</b>', '<b>جمود الإجراءات</b> (procedural inflexibilities)'], ['<b>Refuse of change</b>', '<b>رفض التغيير</b> (refuse of change)'], ['<b>Shortage of information</b>', '<b>نقص المعلومات</b> (shortage of information)'],
            ['<b>Lack of attention to periodic revision</b>', '<b>إهمال المراجعة الدورية</b> (periodic revision)'], ['<b>Time and expenses</b>', '<b>الوقت والمصاريف</b> (time and expenses)'],
            ['Purposes: <b>protective</b> (decreases risk) and <b>affirmative</b> (increases success).', 'الغرضين: الـ <b>protective</b> بيقلل المخاطر، والـ <b>affirmative</b> بيزوّد النجاح.']
          ]} />
          <${Grow} />
          <${Hand}>${t('the first four came as a True statement in 2024/25', 'الأربعة الأولانيين جم في عبارة صح في 2024/25')}</${Hand}>
        `),

        /* ── cross-lecture showdowns ── */
        page(html`
          <${Fireside} sub=${t('Tonight: Organizing (L4) and Controlling (L7) argue about waste.', 'الليلة: الـ Organizing والـ Controlling بيتخانقوا على الهدر.')} />
          <${Chat} names=${['Organizing', 'Controlling']} lines=${A ? [
            [0, 'تكرار المجهود ده شغلي أنا: <b>أنا اللي بقلله</b>.'], [1, 'عارف. والامتحان كتب مرتين إني أنا <b>بزوّده</b>!'],
            [0, 'وخطواتي الأربعة اتكتبت باسم التخطيط، وباسم التحفيز.'], [1, 'أنا كمان عندي أربعة: معايير، وقياس، ومقارنة، وتصحيح.'],
            [0, 'آخر خطوة عندي <b>تقييم النتايج</b>. شبهك شوية.'], [1, 'بس أنا بقيس <b>الأداء</b> وأصلّحه، وإنت بتقيّم <b>التنظيم</b> نفسه.'],
            [0, 'يعني أنا أوزّع وإنت تصحّح.'], [1, 'بالظبط. واللي يبدّلنا يخسر درجة.']
          ] : [
            [0, 'Duplication of efforts is my job: <b>I minimize it</b>.'], [1, 'I know. Two finals wrote that I <b>increase</b> it!'],
            [0, 'My four steps were printed as planning, then as motivation.'], [1, 'I have four too: set, measure, compare, correct.'],
            [0, 'My last step is <b>evaluating the results</b>. A bit like you.'], [1, 'But I measure and correct <b>performance</b>. You evaluate <b>the organizing</b>.'],
            [0, 'So I assign, and you correct.'], [1, 'Exactly. Swap us and lose a mark.']
          ]} />
        `, { sec: t('Showdowns', 'مواجهات') }),
        page(html`
          <${Interview} title=${t('Contingency meets Expectancy', 'الـ Contingency قصاد الـ Expectancy')} sub=${t('Two theories (L2 and L6) with names that look alike.', 'نظريتين من محاضرة 2 ومحاضرة 6، واسمهم شبه بعض.')} lines=${A ? [
            ['المذيع', 'مين فيكم بتاع الموقف؟'],
            ['الـ Contingency', 'أنا. باختار أحسن طريقة <b>لموقف معين</b>. اسمي التاني situational approach، ومدرستي الـ Contemporary.'],
            ['المذيع', 'وإنت؟'],
            ['الـ Expectancy', 'أنا نظرية <b>تحفيز</b>. الشخص يتحمس لو <b>متوقع</b> إن المجهود يوصل لأداء، والأداء لمكافأة، والمكافأة تشبع احتياج مهم.'],
            ['المذيع', 'ولو المكافآت بتروح للقرايب بس؟'],
            ['الـ Expectancy', 'السلسلة اتكسرت بين الأداء والمكافأة، فمفيش تحفيز.'],
            ['المذيع', 'نفرّقكم إزاي في الامتحان؟'],
            ['الـ Contingency', 'كلمة <b>situation</b> تبقى أنا، وكلمة <b>expects</b> تبقى هي.']
          ] : [
            ['Head First', 'Which of you is about the situation?'],
            ['Contingency', 'Me. Choosing the best method for a <b>particular situation</b>. I am also called the situational approach, and my school is Contemporary.'],
            ['Head First', 'And you?'],
            ['Expectancy', 'I am a theory of <b>motivation</b>. A person is motivated if he <b>expects</b> effort to lead to performance, performance to a reward, and the reward to satisfy an important need.'],
            ['Head First', 'What if promotions go only to relatives?'],
            ['Expectancy', 'The link from performance to reward is broken. No motivation.'],
            ['Head First', 'How do we tell you apart in the exam?'],
            ['Contingency', 'See <b>situation</b>, write me. See <b>expects</b>, write her.']
          ]} />
        `),
        page(html`
          <${H2}>${t('Who am I? The whole course', 'أنا مين؟ المادة كلها')}</${H2}>
          <${Match} id="who" left=${['Manager', 'Mayo', 'Policy', 'Staff position', 'Staffing', 'Feedback', 'Satisfying']}
            right=${A ? ['بنصح وبدعم، ومش في سلسلة الأوامر المباشرة', 'إرشادات للتفكير في القرارات', 'أنا <b>شخص</b> مسؤول عن أداء ناس تانية', 'أختار حل مقبول، مش لازم الأحسن', 'الحوافز النفسية ونوع الإشراف مهمين جدًا', 'رد فعل المستقبل على الرسالة', 'أجمع متقدمين وأختار الشخص الصح']
              : ['I advise and support the line', 'I guide thinking in decisions', 'I am <b>a person</b>, responsible for the work of others', 'I pick an acceptable answer, not the best', 'I found: psychological incentives matter', "I am the decoder's reaction", 'I create a pool and choose from it']}
            answer=${[2, 4, 1, 0, 6, 5, 3]} />
        `),

        /* ── the exam corner ── */
        page(html`
          <${H2}>${t('Exam corner: management', 'ركن الامتحان: الإدارة')}</${H2}>
          ${mq('e1', /needed only in the profit-seeking/)}
          ${mq('e2', /^Effectiveness is concerned about reducing/)}
        `, { sec: t('Exam corner', 'ركن الامتحان') }),
        page(html`
          <${H2}>${t('Exam corner: the challenges', 'ركن الامتحان: التحديات')}</${H2}>
          ${mq('e3', /sustainable development are not among/)}
          ${mq('e4', /among the new challenges of management: \|\|/)}
        `),
        page(html`
          <${H2}>${t('Exam corner: planning', 'ركن الامتحان: التخطيط')}</${H2}>
          ${mq('e6', /affirmative goal of influencing/)}
          ${mq('e7', /are not considered from the various types/)}
        `),
        page(html`
          <${H2}>${t('Exam corner: organizing', 'ركن الامتحان: التنظيم')}</${H2}>
          ${mq('e8', /^“Organizational Chart/)}
          ${mq('e9', /are the main steps of motivation/)}
        `),
        page(html`
          <${H2}>${t('Exam corner: people', 'ركن الامتحان: الناس')}</${H2}>
          ${mq('e10', /are the basic functions of HRM/)}
          ${mq('e11', /is one of the common barriers to successful/)}
        `),
        page(html`
          <${H2}>${t('Exam corner: controlling', 'ركن الامتحان: الرقابة')}</${H2}>
          ${mq('e12', /“Concurrent Control” is the type/)}
          ${mq('e13', /increase duplication of efforts and cost overrun/)}
        `),

        // exam day
        page(html`
          <${H2}>${t('Exam day: 120 minutes, 60 marks', 'يوم الامتحان: 120 دقيقة و 60 درجة')}</${H2}>
          ${p('Our plan, on the 2024/25 shape (20 + 30 + 10): about 2 minutes a mark.', 'خطة من عندنا على شكل 2024/25 (20 ثم 30 ثم 10): حوالي دقيقتين للدرجة.')}
          <div className="hf-baF-plan hf-in">${(A ? [
            ['<bdi>0–25</bdi>', '<b>الـ bubble sheet (20)</b>: لفة واحدة، وعلّم على اللي شاكك فيه.'],
            ['<bdi>25–35</bdi>', '<b>المصطلحات (10)</b>: وهي طازة في دماغك.'],
            ['<bdi>35–95</bdi>', '<b>المقالي (30)</b>: ست إجابات، عشر دقايق لكل واحدة.'],
            ['<bdi>95–120</bdi>', '<b>مراجعة</b>: كلمات only و not، وتظليل الـ bubble sheet.']
          ] : [
            ['0–25', '<b>Bubble sheet (20)</b>: one pass; mark the doubts.'],
            ['25–35', '<b>Terms (10)</b>: while they are fresh.'],
            ['35–95', '<b>Written (30)</b>: six answers, ten minutes each.'],
            ['95–120', '<b>Review</b>: the words "only" and "not", and the bubbles.']
          ]).map((r, i) => html`<div key=${i}><b className="m" style=${{ fontSize: '14px' }}>${T(r[0])}</b><p>${T(r[1])}</p></div>`)}</div>
          ${watch('Where marks go: the <b>last word</b> of a T/F; person or process; both names of a style; the return line in the drawings; examples with Maslow; "choose only 4" (do not write 5).', 'الدرجات بتروح فين: <b>آخر كلمة</b> في الصح والغلط، و person ولا process، والاسمين لكل نوع قيادة، والخط الراجع في الرسم، والأمثلة مع Maslow، ولو قال اختار 4 متكتبش 5.')}
        `, { sec: t('Exam day', 'يوم الامتحان') }),

        // bullet points
        page(html`
          <${Bullets} items=${A ? [
            'الـ <b>management</b> عملية استخدام موارد لأهداف من خلال الوظايف. والـ <b>manager</b> شخص.',
            'الـ <b>effectiveness</b> الأهداف، والـ <b>efficiency</b> التكلفة، والاتنين مطلوبين.',
            'مدرسة <b>Classical</b>: الشغل والفلوس. ومدرسة <b>Behavioral</b>: العمال، وأهملت البيئة الخارجية. ومدرسة <b>Contemporary</b>: البيئة الخارجية، وأهملت الكفاءة والسلطة.',
            'لقب Taylor أبو الـ Scientific Management، ولقب Mayo أبو الـ Human Relations.',
            'الـ <b>planning</b> بيحدد المهام: protective و affirmative، وأربع مبادئ، وست خطوات، وسبع مستويات، وخمس عيوب.',
            'الطويل strategic، والمتوسط intermediate، والقصير operational.',
            'الـ <b>organizing</b>: وزّع، وقسّم، وخصّص موارد، وقيّم. وبيقلل التكرار.'
          ] : [
            '<b>Management</b>: the process of using resources to reach objectives through the functions. A <b>manager</b> is a person.',
            '<b>Effectiveness</b> = goals; <b>efficiency</b> = costs; both are needed.',
            '<b>Classical</b>: work, money. <b>Behavioral</b>: workers; neglected the external environment. <b>Contemporary</b>: external environment; ignored efficiency and power inside.',
            'Taylor: Father of Scientific Management. Mayo: Father of the Human Relations School.',
            '<b>Planning</b> determines tasks: protective and affirmative; 4 principles, 6 steps, 7 levels, 5 limitations.',
            'Long = strategic, medium = intermediate, short = operational.',
            '<b>Organizing</b>: assign, divide, allocate, evaluate. It minimizes duplication of efforts.'
          ]} />
        `, { sec: t('Bullet points', 'الخلاصة') }),
        page(html`
          <${Bullets} items=${A ? [
            'الـ <b>chart</b> رسمة والـ <b>structure</b> نظام. والـ formal فيه lines of authority. والـ line بينفّذ والـ staff بينصح.',
            'الـ <b>staffing</b>: مجموعة متقدمين، والشخص الصح في المكان الصح في الوقت الصح. والـ HRM خمس مكونات.',
            'الـ <b>influencing</b> أنشطة، والـ <b>leadership</b> سلوك، والـ <b>motivation</b> حالة داخلية، والـ <b>communication</b> فهم مشترك.',
            'أنواع القيادة: autocratic، و democratic، و laissez-faire.',
            'هرم Maslow من تحت: الجسم، والأمان، والاجتماعية، والتقدير، وتحقيق الذات.',
            'التواصل: encoder، و message، و decoder، و feedback. والعوائق سبعة.',
            'الـ <b>controlling</b>: معايير، وقياس، ومقارنة، وتصحيح، وخط راجع. وأربع مبادئ، وتلات أنواع حسب التوقيت.',
            'القرارات من الكتاب: ست خطوات، والـ classical (optimum)، والـ administrative (satisfying).'
          ] : [
            '<b>Chart</b> = diagram, <b>structure</b> = system. Formal has lines of authority. Line implements, staff advises.',
            '<b>Staffing</b>: a pool of applicants; right person, right place, right time. HRM has 5 components.',
            '<b>Influencing</b> = activities, <b>leadership</b> = behavior, <b>motivation</b> = internal state, <b>communication</b> = common understanding.',
            'Styles: autocratic, democratic, laissez-faire.',
            'Maslow from the base: physiological, security, social, esteem, self-actualization.',
            'Communication: encoder, message, decoder, feedback. Seven barriers.',
            '<b>Controlling</b>: set, measure, compare, correct, and the return line. 4 principles; 3 types by time.',
            'Decisions (book): six steps; classical = optimum, administrative = satisfying.'
          ]} />
        `),

        // the end
        page(html`
          <div className="hf-end">
            <${H1}>${t('You made it through the whole course!', 'خلّصت المادة كلها!')}</${H1}>
            <${Talk} who="mgr">${t('Standards set, performance measured. Now compare: take a test.', 'حطينا المعايير وقسنا الأداء. فاضل نقارن: امتحن نفسك.')}</${Talk}>
            <div className="hf-row" style=${{ justifyContent: 'center' }}>
              <${K.Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: LEC.map(l => l.n), mock: 40, t: Date.now() } }}>${t('Timed mock final', 'فاينل تجريبي بالوقت')}</${K.Go}>
              <${K.Go} to=${{ mode: 'quiz', quizPreset: { lecs: LEC.map(l => l.n), only: 'prof', t: Date.now() } }}>${t("The doctors' questions", 'أسئلة الدكاترة')}</${K.Go}>
            </div>
            <div className="hf-row" style=${{ justifyContent: 'center' }}>
              <${K.Go} to=${{ mode: 'read', lec: 'fin', anchor: null }}>${t('The final summary', 'ملخص الفاينل')}</${K.Go}>
              <${K.Go} to=${{ mode: 'papers' }}>${t('Past papers', 'الامتحانات اللي فاتت')}</${K.Go}>
            </div>
          </div>
        `, { center: true })
      ];
    }
  };
})();
