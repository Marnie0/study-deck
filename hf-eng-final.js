// Head First final revision for English Language H 105 (built on hf.js), English + Egyptian Arabic, same pages in both.
// The final question by question: a self-rating, an animated course map, the anatomy of the three finals and two midterm models,
// where the 180 marks came from (counted by script), a plan for every question type, every lecture in a few dense pages, the real
// exam questions as practice, showdowns, one full mock final with answers, an exam-day plan and the bullet points.
// Every fact comes from the lecture notes and the worked answers of the past papers; ‡ marks what is not in the course files;
// the mock, the fresh variants, the memory tricks and the advice are ours and say so.
(function () {
  const H = window.HF; H.chapters.eng = H.chapters.eng || {};
  const { html } = H.K; const { useState, useEffect } = React; const calm = H.K.calm;
  const useAr = () => H.K.useKit().lang === 'ar';
  const T = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;
  const tt = (ar, en, a) => ar ? a : en;

  if (!document.getElementById('hf-css-engF')) {
    const s = document.createElement('style'); s.id = 'hf-css-engF';
    s.textContent = `
.hfb{ --engF-1:#2563EB; --engF-2:#7C3AED; --engF-3:#0E8F62; --engF-4:#C26A06; }
@media (prefers-color-scheme: dark){ :root:not([data-theme="light"]) .hfb{ --engF-1:#82A8FF; --engF-2:#BC9BF7; --engF-3:#55D3A6; --engF-4:#F5B358; } }
:root[data-theme="dark"] .hfb{ --engF-1:#82A8FF; --engF-2:#BC9BF7; --engF-3:#55D3A6; --engF-4:#F5B358; }
.hfb .hf-engF-tag{ align-self:flex-start; display:inline-block; font:700 13px/1 var(--body); text-transform:uppercase; letter-spacing:.05em; color:var(--hf-k); border:1.5px solid var(--hf-k); border-radius:99px; padding:4px 9px; }
.hfb .hf-engF-tag.red{ color:var(--hf-red); border-color:var(--hf-red); }
.hfb .hf-engF-src{ font:700 13px/1.2 var(--body); color:var(--graphite); margin:0; }
.hfb .hf-engF-rd{ display:grid; gap:2px; }
.hfb .hf-engF-rd .rw{ display:grid; grid-template-columns:24px 1fr auto; gap:7px; align-items:center; padding:1px 0; border-bottom:1px dotted var(--faint); }
.hfb .hf-engF-n{ width:23px; height:23px; border-radius:50%; display:inline-grid; place-items:center; font:800 13px/1 var(--body); color:var(--paper); flex:none; }
.hfb .hf-engF-g1{ background:var(--engF-1); } .hfb .hf-engF-g2{ background:var(--engF-2); } .hfb .hf-engF-g3{ background:var(--engF-3); } .hfb .hf-engF-g4{ background:var(--engF-4); }
.hfb .hf-engF-rd .nm{ font:600 13.5px/1.2 var(--body); color:var(--ink); }
.hfb .hf-engF-rd .bt{ display:flex; gap:3px; }
.hfb .hf-engF-rd .bt button{ font:700 13px/1 var(--body); height:24px; padding:0 7px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-engF-rd .bt button.k0[aria-pressed="true"]{ background:var(--hf-red); border-color:var(--hf-red); color:var(--paper); }
.hfb .hf-engF-rd .bt button.k1[aria-pressed="true"]{ background:var(--engF-4); border-color:var(--engF-4); color:var(--paper); }
.hfb .hf-engF-rd .bt button.k2[aria-pressed="true"]{ background:var(--ok); border-color:var(--ok); color:var(--paper); }
.hfb .hf-engF-steps{ display:grid; gap:4px; }
.hfb .hf-engF-steps p{ margin:0; display:grid; grid-template-columns:22px 1fr; gap:7px; font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-engF-steps p > b:first-child{ font:800 15px/1.2 var(--body); color:var(--hf-k); }
.hfb .hf-engF-map{ position:relative; height:226px; }
.hfb .hf-engF-map svg{ position:absolute; left:0; top:0; width:100%; height:100%; overflow:visible; }
.hfb .hf-engF-stop{ position:absolute; transform:translateX(-50%); width:80px; display:flex; flex-direction:column; align-items:center; gap:3px; background:none; border:0; padding:0; cursor:pointer; color:var(--ink); }
.hfb .hf-engF-stop .hf-engF-n{ width:31px; height:31px; font-size:14.5px; border:3px solid var(--paper); box-shadow:0 0 0 2px var(--hf-line); transition:transform .25s; }
.hfb .hf-engF-stop.on .hf-engF-n{ transform:scale(1.2); box-shadow:0 0 0 3px var(--hf-line); }
.hfb .hf-engF-stop.on.pulse .hf-engF-n{ animation:hf-engF-pulse 1.3s ease-in-out infinite; }
@keyframes hf-engF-pulse{ 50%{ box-shadow:0 0 0 7px color-mix(in srgb, var(--hf-k) 25%, transparent); } }
.hfb .hf-engF-stop > span:last-child{ font:600 13px/1.12 var(--body); text-align:center; }
.hfb .hf-engF-stop.on > span:last-child{ font-weight:800; }
.hfb .hf-engF-card{ border:2px solid var(--hf-line); border-radius:9px; padding:8px 10px; height:158px; overflow:hidden; background:var(--paper); box-shadow:4px 4px 0 var(--hf-grey2); }
.hfb .hf-engF-card .hd{ display:flex; align-items:center; gap:7px; margin:0 0 4px; font:800 15px/1.15 var(--body); color:var(--ink); }
.hfb .hf-engF-card .lb{ font:700 13px/1.2 var(--body); text-transform:uppercase; letter-spacing:.05em; color:var(--graphite); margin:0; }
.hfb .hf-engF-card .tx{ font-size:14px; line-height:1.33; margin:2px 0 0; color:var(--ink); }
.hfb .hf-engF-card .pp{ font:700 13px/1.2 var(--body); color:var(--hf-k); margin:4px 0 0; }
.hfb .hf-engF-legend{ display:flex; flex-wrap:wrap; gap:4px 10px; }
.hfb .hf-engF-legend span{ display:inline-flex; align-items:center; gap:5px; font:600 13px/1.1 var(--body); color:var(--ink); }
.hfb .hf-engF-legend i{ width:11px; height:11px; border-radius:50%; display:inline-block; }
.hfb .hf-engF-tabs{ display:flex; gap:4px; flex-wrap:wrap; }
.hfb .hf-engF-tabs button{ flex:1 1 0; min-width:0; min-height:32px; padding:3px 6px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); font:700 13px/1.1 var(--body); cursor:pointer; }
.hfb .hf-engF-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-engF-tabs button.dn{ border-color:var(--ok); }
.hfb .hf-engF-bar{ display:flex; height:30px; border:2px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-engF-bar span{ display:grid; place-items:center; font:800 13px/1 var(--body); color:var(--paper); border-left:2px solid var(--paper); white-space:nowrap; overflow:hidden; }
.hfb .hf-engF-bar span:first-child{ border-left:0; }
.hfb .hf-engF-qs{ display:grid; gap:5px; }
.hfb .hf-engF-qs > div{ display:grid; grid-template-columns:50px 1fr; gap:8px; align-items:start; border-bottom:1px dotted var(--faint); padding-bottom:4px; }
.hfb .hf-engF-qs b.q{ font:800 14px/1.2 var(--body); color:var(--hf-k); }
.hfb .hf-engF-qs p{ margin:0; font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-engF-qs p small{ display:block; font-size:13px; color:var(--graphite); line-height:1.3; }
.hfb .hf-engF-hot{ display:grid; gap:3px; }
.hfb .hf-engF-hot > div{ display:grid; grid-template-columns:18px 1fr 118px; gap:6px; align-items:center; }
.hfb .hf-engF-hot .r{ font:800 13px/1 var(--body); color:var(--graphite); text-align:center; }
.hfb .hf-engF-hot .nm{ font:600 13.5px/1.15 var(--body); color:var(--ink); }
.hfb .hf-engF-hot .nm small{ font:600 13px/1 var(--body); color:var(--graphite); margin-left:4px; }
.hfb .hf-engF-hot .bx{ display:flex; align-items:center; gap:4px; }
.hfb .hf-engF-hot .tr{ flex:none; width:70px; height:13px; background:var(--hf-grey2); border-radius:3px; display:flex; overflow:hidden; }
.hfb .hf-engF-hot .tr i{ display:block; height:100%; transform-origin:0 50%; animation:hf-engF-grow .8s cubic-bezier(.2,.7,.2,1) both; }
@keyframes hf-engF-grow{ from{ transform:scaleX(0); } }
.hfb .hf-engF-hot .v{ font:800 13px/1 var(--body); color:var(--ink); min-width:18px; }
.hfb .hf-engF-hot .m{ font:600 13px/1 var(--body); color:var(--graphite); white-space:nowrap; }
.hfb .hf-engF-hot .sep{ grid-column:1 / -1; border-top:1.5px dashed var(--faint); margin:2px 0; height:0; }
.hfb .hf-engF-c24{ background:var(--engF-1); } .hfb .hf-engF-c25{ background:var(--engF-4); }
.hfb .hf-engF-kn{ display:grid; gap:4px; }
.hfb .hf-engF-kn p{ margin:0; font-size:14px; line-height:1.31; color:var(--ink); padding:3px 0 3px 9px; border-left:3px solid var(--hf-k); }
.hfb .hf-engF-kn p b{ font-weight:700; }
.hfb .hf-engF-kn p.ly{ border-left-style:dashed; }
.hfb .hf-engF-two{ display:grid; grid-template-columns:1fr 1fr; gap:6px; }
.hfb .hf-engF-two > div{ border:1.5px solid var(--hf-line); border-radius:7px; padding:6px 8px; background:var(--paper); }
.hfb .hf-engF-two h5{ margin:0 0 3px; font:800 14.5px/1.15 var(--body); color:var(--hf-k); }
.hfb .hf-engF-two p{ margin:0; font-size:13.5px; line-height:1.3; color:var(--ink); }
.hfb .hf-engF-flow{ display:flex; flex-wrap:wrap; align-items:center; gap:3px 4px; }
.hfb .hf-engF-flow b{ font:700 13px/1.15 var(--body); border:1.5px solid var(--hf-line); border-radius:99px; padding:3px 8px; background:var(--paper); color:var(--ink); }
.hfb .hf-engF-flow i{ font-style:normal; font:800 13px/1 var(--body); color:var(--hf-k); }
.hfb .hf-engF-flow em{ font:700 13px/1.15 var(--body); font-style:normal; color:var(--graphite); margin-right:2px; }
.hfb .hf-engF-stat{ display:grid; grid-template-columns:repeat(3, 1fr); gap:6px; }
.hfb .hf-engF-stat > div{ border:2px solid var(--hf-line); border-radius:8px; padding:5px 6px; text-align:center; background:var(--paper); }
.hfb .hf-engF-stat b{ display:block; font:800 22px/1.05 var(--body); color:var(--hf-k); }
.hfb .hf-engF-stat span{ display:block; font-size:13px; line-height:1.22; color:var(--ink); margin-top:2px; }
.hfb .hf-engF-tf{ display:grid; grid-template-columns:70px 1fr 1fr; border:2px solid var(--hf-line); border-radius:7px; overflow:hidden; }
.hfb .hf-engF-tf > span{ padding:4px 6px; font:800 13px/1.2 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-engF-tf > b{ padding:5px 6px; font:700 13px/1.2 var(--body); color:var(--ink); background:var(--hf-grey); border-top:1px solid var(--hf-grey2); display:flex; align-items:center; }
.hfb .hf-engF-tf > button{ text-align:left; padding:5px 6px; min-height:44px; font:500 13px/1.22 var(--body); color:var(--ink); background:var(--paper); border:0; border-top:1px solid var(--hf-grey2); border-left:1px solid var(--hf-grey2); cursor:pointer; }
.hfb .hf-engF-tf > button.e{ color:var(--graphite); font-style:italic; }
.hfb .hf-engF-tf > button.ok{ background:color-mix(in srgb, var(--ok) 13%, var(--paper)); }
.hfb .hf-engF-tf > button.no{ background:color-mix(in srgb, var(--hf-red) 12%, var(--paper)); }
.hfb .hf-engF-tf > button.ok::after{ content:" ✓"; color:var(--ok); font-weight:800; }
.hfb .hf-engF-tf > button.no::after{ content:" ✗"; color:var(--hf-red); font-weight:800; }
.hfb .hf-engF-chips{ display:flex; flex-wrap:wrap; gap:4px; }
.hfb .hf-engF-chips button{ font:600 13px/1.1 var(--body); min-height:30px; padding:4px 8px; border-radius:99px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-engF-chips button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-engF-chips button.ok{ background:var(--ok); border-color:var(--ok); color:var(--paper); }
.hfb .hf-engF-chips button.no{ background:var(--hf-red); border-color:var(--hf-red); color:var(--paper); }
.hfb .hf-engF-chips button.miss{ border-color:var(--ok); border-style:dashed; }
.hfb .hf-engF-bl{ display:grid; gap:3px; }
.hfb .hf-engF-bl button{ display:grid; grid-template-columns:22px 1fr; gap:7px; align-items:start; text-align:left; font:500 13.5px/1.28 var(--body); padding:5px 7px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-engF-bl button .bx{ width:18px; height:18px; border:2px solid var(--hf-line); border-radius:4px; display:grid; place-items:center; font:800 13px/1 var(--body); margin-top:1px; }
.hfb .hf-engF-bl button[aria-pressed="true"] .bx{ background:var(--hf-line); color:var(--paper); }
.hfb .hf-engF-bl button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 11%, var(--paper)); }
.hfb .hf-engF-bl button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 10%, var(--paper)); text-decoration:line-through; text-decoration-color:var(--hf-red); }
.hfb .hf-engF-bl button.miss{ border-color:var(--ok); border-style:dashed; }
.hfb .hf-engF-bk{ font-size:15px; line-height:2.05; color:var(--ink); margin:0; }
.hfb .hf-engF-bk button{ font:700 14px/1.2 var(--body); padding:2px 8px; margin:0 1px; border-radius:6px; border:1.5px dashed var(--hf-hand); background:var(--paper); color:var(--hf-hand); cursor:pointer; }
.hfb .hf-engF-bk button.ok{ border:1.5px solid var(--ok); color:var(--ok); }
.hfb .hf-engF-bk button.no{ border:1.5px solid var(--hf-red); color:var(--hf-red); }
.hfb .hf-engF-tfq{ display:grid; gap:4px; }
.hfb .hf-engF-tfq > div{ display:grid; grid-template-columns:1fr auto; gap:6px; align-items:center; padding:3px 0; border-bottom:1px dotted var(--faint); }
.hfb .hf-engF-tfq .s{ position:relative; font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-engF-tfq .s small{ display:block; font:600 13px/1.28 var(--body); color:var(--hf-hand); margin-top:2px; }
.hfb .hf-engF-tfq .ch{ display:flex; gap:3px; }
.hfb .hf-engF-tfq .ch button{ font:800 13px/1 var(--body); width:32px; height:30px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-engF-tfq .ch button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-engF-tfq > div.ok .s::after{ position:absolute; right:0; bottom:0; content:" ✓"; color:var(--ok); font-weight:800; }
.hfb .hf-engF-tfq > div.no .s::after{ position:absolute; right:0; bottom:0; content:" ✗"; color:var(--hf-red); font-weight:800; }
.hfb .hf-engF-or{ display:grid; gap:6px; }
.hfb .hf-engF-or .slots{ display:grid; gap:4px; counter-reset:o; }
.hfb .hf-engF-or .slots span{ min-height:32px; display:flex; align-items:center; gap:7px; border:1.5px dashed var(--faint); border-radius:7px; padding:4px 8px; font:600 13.5px/1.25 var(--body); color:var(--ink); }
.hfb .hf-engF-or .slots span::before{ counter-increment:o; content:counter(o); flex:none; width:20px; height:20px; border-radius:50%; background:var(--hf-grey2); display:grid; place-items:center; font:800 12px/1 var(--body); }
.hfb .hf-engF-or .slots span.f{ border-style:solid; border-color:var(--hf-line); }
.hfb .hf-engF-or .slots span.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 11%, var(--paper)); }
.hfb .hf-engF-or .slots span.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 9%, var(--paper)); }
.hfb .hf-engF-meth{ border:2px solid var(--hf-k); border-radius:9px; padding:8px 10px; background:color-mix(in srgb, var(--hf-k) 6%, var(--paper)); }
.hfb .hf-engF-meth h5{ margin:0 0 4px; font:800 14px/1.1 var(--body); text-transform:uppercase; letter-spacing:.06em; color:var(--hf-k); }
.hfb .hf-engF-meth ol{ margin:0; padding-left:1.2em; }
.hfb .hf-engF-meth li{ font-size:14px; line-height:1.32; margin:0 0 2px; color:var(--ink); }
.hfb .hf-engF-plan{ display:grid; gap:4px; }
.hfb .hf-engF-plan > div{ display:grid; grid-template-columns:58px 1fr; gap:8px; align-items:center; }
.hfb .hf-engF-plan b.m{ font:800 18px/1 var(--body); color:var(--hf-k); text-align:center; border:2px solid var(--hf-k); border-radius:7px; padding:5px 0; }
.hfb .hf-engF-plan p{ margin:0; font-size:14px; line-height:1.3; color:var(--ink); }
.hf-ar .hf-engF-tag, .hf-ar .hf-engF-src, .hf-ar .hf-engF-rd .nm, .hf-ar .hf-engF-rd .bt button, .hf-ar .hf-engF-steps p, .hf-ar .hf-engF-stop > span:last-child, .hf-ar .hf-engF-card .hd, .hf-ar .hf-engF-card .lb, .hf-ar .hf-engF-card .tx, .hf-ar .hf-engF-card .pp, .hf-ar .hf-engF-legend span, .hf-ar .hf-engF-tabs button, .hf-ar .hf-engF-qs p, .hf-ar .hf-engF-hot .nm, .hf-ar .hf-engF-hot .m, .hf-ar .hf-engF-kn p, .hf-ar .hf-engF-two h5, .hf-ar .hf-engF-two p, .hf-ar .hf-engF-stat span, .hf-ar .hf-engF-tf > span, .hf-ar .hf-engF-tf > b, .hf-ar .hf-engF-chips button, .hf-ar .hf-engF-bl button, .hf-ar .hf-engF-bk, .hf-ar .hf-engF-tfq .s, .hf-ar .hf-engF-tfq .ch button, .hf-ar .hf-engF-or .slots span, .hf-ar .hf-engF-meth h5, .hf-ar .hf-engF-meth li, .hf-ar .hf-engF-plan p{ font-family:"IBM Plex Sans Arabic", var(--body); letter-spacing:0; text-transform:none; }
.hf-ar .hf-engF-tfq .s small{ font-family:"Aref Ruqaa", "Caveat", cursive; font-size:15px; line-height:1.4; }
.hf-ar .hf-engF-kn p, .hf-ar .hf-engF-card .tx, .hf-ar .hf-engF-qs p, .hf-ar .hf-engF-meth li, .hf-ar .hf-engF-plan p, .hf-ar .hf-engF-tfq .s, .hf-ar .hf-engF-steps p{ font-size:13.5px; line-height:1.5; }
.hf-ar .hf-engF-two p, .hf-ar .hf-engF-bl button{ font-size:13.5px; line-height:1.45; }
.hf-ar .hf-engF-kn p{ border-left:0; border-right:3px solid var(--hf-k); padding:2px 9px 2px 0; }
.hf-ar .hf-engF-hot .nm small{ margin-left:0; margin-right:4px; }
.hf-ar .hf-engF-bl button, .hf-ar .hf-engF-tf > button{ text-align:right; }
.hf-ar .hf-engF-tf > button{ border-left:0; border-right:1px solid var(--hf-grey2); }
.hf-ar .hf-engF-meth ol{ padding-left:0; padding-right:1.3em; }
.hf-ar .hf-engF-bk{ line-height:2.2; font-size:14.5px; }
.hf-ar .hf-engF-flow em{ margin-right:0; margin-left:2px; }
@media (prefers-reduced-motion: reduce){ .hfb .hf-engF-stop.on.pulse .hf-engF-n, .hfb .hf-engF-hot .tr i{ animation:none; } }
.hfb .hf-engF-rd{ gap:0; }
.hfb .hf-engF-rd .bt button{ height:22px; }
/* a written question of a past paper: the answer comes one point at a time */
.hfb .hf-engF-ask{ border:2px solid var(--hf-line); border-radius:8px; padding:7px 9px; background:var(--hf-grey); }
.hfb .hf-engF-ask .s{ margin:0 0 4px; font:700 12.5px/1.25 var(--body); color:var(--hf-k); }
.hfb .hf-engF-ask .q{ margin:0; font:600 14px/1.32 var(--body); color:var(--ink); }
.hfb .hf-engF-pts{ display:grid; gap:4px; }
.hfb .hf-engF-pts p{ margin:0; display:grid; grid-template-columns:20px 1fr; gap:6px; font-size:14px; line-height:1.31; color:var(--ink); }
.hfb .hf-engF-pts p > i{ width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); font-style:normal; text-align:center; }
.hfb .hf-engF-pts b, .hfb .hf-engF-tf > button b{ font-weight:700; }
.hfb .hf-engF-tf > button.q{ color:var(--hf-hand); font-weight:800; text-align:center; }
.hf-ar .hf-engF-pts p, .hf-ar .hf-engF-tf > button{ font-family:"IBM Plex Sans Arabic", var(--body); font-size:13.5px; line-height:1.48; }
.hf-ar .hf-engF-tf > button{ font-size:13px; }
.hf-ar .hf-engF-tf > button.q{ text-align:center; }
.hfb .hf-engF-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-engF-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-engF-tabs button[aria-pressed="true"]{ color:var(--paper); }
.hfb .hf-engF-ex{ border-left:4px solid var(--hf-k); background:var(--hf-grey); padding:6px 10px; display:grid; gap:4px; }
.hfb .hf-engF-ex p{ margin:0; font:500 14px/1.33 var(--body); color:var(--ink); } .hfb .hf-engF-ex b{ font-weight:800; color:var(--hf-k); }
.hfb .hf-engF-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-engF-tb > span{ padding:4px 6px; font-size:13.5px; line-height:1.26; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-engF-tb > span.h{ font:800 13px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-engF-tb > span.k{ font:700 13.5px/1.26 var(--body); background:var(--hf-grey); }
.hf-ar .hf-engF-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-engF-aw{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-engF-fl{ display:grid; grid-template-columns:1fr 1fr; border:1.5px solid var(--hf-line); border-radius:7px; overflow:hidden; }
.hfb .hf-engF-fl > span, .hfb .hf-engF-fl > button{ margin:0; min-height:29px; padding:4px 8px; font:600 13.5px/1.25 "IBM Plex Sans Arabic", var(--body); color:var(--ink); background:var(--paper); border:0; border-top:1px solid var(--hf-grey2); display:flex; align-items:center; text-align:left; }
.hfb .hf-engF-fl > button{ cursor:pointer; border-left:1px solid var(--hf-grey2); font-weight:700; }
.hfb .hf-engF-fl > button.q{ color:var(--hf-hand); justify-content:center; background:var(--hf-grey); }
.hfb .hf-engF-fi{ display:grid; gap:5px; }
.hfb .hf-engF-fi p{ margin:0; font:500 14px/1.75 var(--body); color:var(--ink); }
.hfb .hf-engF-fi p button{ font:700 13.5px/1.2 var(--body); min-width:58px; padding:2px 7px; border-radius:6px; border:1.5px dashed var(--hf-hand); background:var(--paper); color:var(--hf-hand); cursor:pointer; }
.hfb .hf-engF-fi p button.cur{ box-shadow:0 0 0 2px color-mix(in srgb, var(--hf-hand) 35%, transparent); }
.hfb .hf-engF-fi p button.ok{ border:1.5px solid var(--ok); color:var(--ok); } .hfb .hf-engF-fi p button.no{ border:1.5px solid var(--hf-red); color:var(--hf-red); }
.hfb .hf-engF-pk{ display:grid; gap:7px; }
.hfb .hf-engF-pk > div{ border-bottom:1px dotted var(--faint); padding-bottom:6px; }
.hfb .hf-engF-pk .q{ margin:0 0 4px; font:600 14px/1.3 var(--body); color:var(--ink); }
.hfb .hf-engF-pk .c{ display:flex; flex-wrap:wrap; gap:4px; }
.hfb .hf-engF-pk .c button{ font:600 13px/1.1 var(--body); min-height:28px; padding:3px 9px; border-radius:99px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-engF-pk .c button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-engF-pk .r{ margin:0; font-size:13px; line-height:1.3; color:var(--ink); } .hf-ar .hf-engF-pk .r{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.45; }
.hfb .hf-engF-pk .r b.ok{ color:var(--ok); } .hfb .hf-engF-pk .r b.no{ color:var(--hf-red); text-decoration:line-through; }
.hfb .hf-engF-para{ margin:0; font:500 13.5px/1.42 var(--body); color:var(--ink); border-left:3px solid var(--hf-k); padding-left:9px; } .hfb .hf-engF-para b{ color:var(--hf-k); font-weight:800; }
.hf-ar .hf-engF-tfq .s .ltr{ line-height:1.28; margin:0; }
.hfb .hf-engF-c23{ background:var(--engF-3); }
`;
    document.head.appendChild(s);
  }

  /* ── the course: eleven lectures in four groups ── */
  const LEC = [
    { n: 1, g: 1, en: 'Parts of speech, present simple', ar: 'أقسام الكلام والمضارع', se: 'Parts of speech', sa: 'أقسام الكلام', pp: ['Final 2024/25 (7 marks) and both midterm models', 'فاينل 2024/25 (7 درجات) ونموذجين الميدتيرم'],
      d: ['Name the part of speech, build the adverb, and choose between use and uses, do and does.', 'تقول نوع الكلمة، وتجيب الـ adverb، وتختار بين use و uses، وبين do و does.'] },
    { n: 2, g: 1, en: 'Pronouns', ar: 'الضمائر', se: 'Pronouns', sa: 'الضمائر', pp: ['every paper; 10 of 20 in Final 2022/23', 'كل الورق، و 10 من 20 في فاينل 2022/23'],
      d: ['Look at the place of the gap and pick I, me, my, mine or myself.', 'تبص على مكان الفراغ وتختار I أو me أو my أو mine أو myself.'] },
    { n: 3, g: 1, en: 'Agreement, Rules 1 to 4', ar: 'قواعد 1 لـ 4', se: 'Rules 1 to 4', sa: 'قواعد 1 لـ 4', pp: ['every paper, at least 5 choices', 'كل الورق، على الأقل 5 اختيارات'],
      d: ['Find the real subject before the verb: before "of", closest with or and nor, together with and.', 'تطلّع الفاعل الحقيقي: قبل of، والأقرب مع or و nor، والاتنين مع and.'] },
    { n: 4, g: 1, en: 'Agreement, Rules 5 to 10', ar: 'قواعد 5 لـ 10', se: 'Rules 5 to 10', sa: 'قواعد 5 لـ 10', pp: ['every paper; 9 of 22 in midterm B', 'كل الورق، و 9 من 22 في ميدتيرم B'],
      d: ['Spot the signal: as well as, here, fifty miles, a lot of, a number of, if ... were.', 'تلقط كلمة العلامة: as well as و here والمسافات و a lot of و a number of.'] },
    { n: 5, g: 1, en: 'Confusing words, US and UK', ar: 'الكلمات المتشابهة', se: 'Confusing words', sa: 'كلمات متشابهة', pp: ['the 3 finals: 1, 7 and 4 marks', 'التلات فاينلات: 1 و 7 و 4 درجات'],
      d: ['Choose a, an or nothing by the sound, and match each look-alike with its meaning.', 'تختار a أو an أو ولا حاجة بالصوت، وتوصل كل كلمة متشابهة بمعناها.'] },
    { n: 6, g: 2, en: 'Unit 1: What is a computer?', ar: 'الوحدة 1: يعني إيه كمبيوتر', se: 'Unit 1', sa: 'الوحدة 1', pp: ['every paper, and the 5-mark question', 'كل الورق، ومعاها سؤال الـ 5 درجات'],
      d: ['Write the three capabilities and the three decisions from memory.', 'تكتب القدرات التلاتة والقرارات التلاتة من دماغك.'] },
    { n: 7, g: 2, en: 'Unit 2: History of computers', ar: 'الوحدة 2: تاريخ الكمبيوتر', se: 'Unit 2', sa: 'الوحدة 2', pp: ['Finals 2024/25 and 2023/24, 3 marks in all', 'فاينل 2024/25 و 2023/24، والمجموع 3 درجات'],
      d: ['Say who, when and what, and give the technology of each generation.', 'تقول مين وإمتى وإيه، وتقنية كل جيل.'] },
    { n: 8, g: 2, en: 'Unit 3: Characteristics', ar: 'الوحدة 3: خصائص الكمبيوتر', se: 'Unit 3', sa: 'الوحدة 3', pp: ['the 3 finals: 2, 13 and 6 marks', 'التلات فاينلات: 2 و 13 و 6 درجات'],
      d: ['Judge its sentences true or false, and pick the right word form for a blank.', 'تحكم على جملها صح ولا غلط، وتختار شكل الكلمة المظبوط للفراغ.'] },
    { n: 9, g: 2, en: 'Unit 4: Capabilities, limits', ar: 'الوحدة 4: القدرات والحدود', se: 'Unit 4', sa: 'الوحدة 4', pp: ['Final 2022/23 only, but 15 marks', 'فاينل 2022/23 بس، لكن بـ 15 درجة'],
      d: ['Give the five points in order, and match each term with its statement.', 'تقول الخمس نقط بالترتيب، وتوصل كل مصطلح بجملته.'] },
    { n: 10, g: 3, en: 'Glossary and translation', ar: 'الـ glossary والترجمة', se: 'Glossary', sa: 'الترجمة', pp: ['the 3 finals: 10, 10 and 15 marks', 'التلات فاينلات: 10 و 10 و 15 درجة'],
      d: ['Translate single words both ways, first the 27 words that were asked.', 'تترجم كلمات في الاتجاهين، وتبدأ بالـ 27 كلمة اللي جم.'] },
    { n: 11, g: 4, en: 'Punctuation and paragraph', ar: 'الترقيم والفقرة', se: 'Paragraph', sa: 'الفقرة', pp: ['Finals 2024/25 (15) and 2023/24 (10)', 'فاينل 2024/25 (15) و 2023/24 (10)'],
      d: ['Turn a statement into a paragraph of 10 or 15 lines with examples and a However.', 'تحوّل عبارة لفقرة من 10 أو 15 سطر بأمثلة و However.'] }
  ];
  const Num = ({ n }) => { const l = LEC[n - 1]; return html`<span className=${'hf-engF-n hf-engF-g' + l.g}>${n}</span>`; };
  const POS = [[12, 0], [37, 0], [62, 0], [88, 0], [88, 1], [62, 1], [37, 1], [12, 1], [12, 2], [37, 2], [62, 2]];
  const ROWY = [16, 92, 168];
  const C = ['var(--engF-1)', 'var(--engF-3)', 'var(--engF-2)', 'var(--engF-4)', 'var(--graphite)', 'var(--hf-red)'];
  const PAPERS = [
    { n: ['24/25', '24/25'], meta: ['Final Exam 2024/2025 · 2 hours · 60 marks', 'فاينل 2024/2025 · ساعتين · 60 درجة'],
      s: [['Q1', 20, C[0], ['Choose the answer', 'اختار الإجابة'], ['20 × 1: L1 7, L2 2, L3 6, L4 4, L5 1', 'عشرين سؤال بدرجة، أكترهم من محاضرة 1']],
        ['Q2', 10, C[1], ['Complete from a box of ten words', 'أكمل من صندوق عشر كلمات'], ['5 sentences, 10 blanks: Units 1, 2, 3', 'خمس جمل فيها 10 فراغات: الوحدات 1 و 2 و 3']],
        ['Q3', 10, C[2], ['Translate single words', 'ترجم كلمات'], ['5 into Arabic, 5 into English', 'خمسة للعربي وخمسة للإنجليزي']],
        ['Q4', 15, C[3], ['Critical thinking: AI', 'فقرة عن الـ AI'], ['one paragraph, not less than 15 lines', 'فقرة واحدة مش أقل من 15 سطر']],
        ['Q5', 5, C[4], ['Three basic capabilities', 'القدرات التلاتة'], ['one short question from Unit 1', 'سؤال قصير من الوحدة 1']]] },
    { n: ['23/24', '23/24'], meta: ['Final Exam 2023/2024 · 2 hours · 60 marks', 'فاينل 2023/2024 · ساعتين · 60 درجة'],
      s: [['Q1', 20, C[0], ['Choose the answer', 'اختار الإجابة'], ['20 × 1: L2 4, L3 5, L4 4, L5 7', 'عشرين سؤال بدرجة، أكترهم من محاضرة 5']],
        ['Q2', 10, C[1], ['True or false', 'صح وغلط'], ['10 × 1: Unit 1 five, Unit 2 two, Unit 3 three', 'عشر جمل: خمسة وحدة 1، واتنين وحدة 2، وتلاتة وحدة 3']],
        ['Q3', 10, C[5], ['Complete from a box', 'أكمل من صندوق'], ['5 × 2, all word forms of Unit 3', 'خمس جمل بدرجتين، كلهم من الوحدة 3']],
        ['Q4', 5, C[2], ['Translate into Arabic', 'ترجم للعربي'], ['5 words', 'خمس كلمات']],
        ['Q5', 5, C[2], ['Translate into English', 'ترجم للإنجليزي'], ['5 words', 'خمس كلمات']],
        ['Q6', 10, C[3], ['Critical thinking: computers', 'فقرة عن الكمبيوتر'], ['not less than ten lines', 'مش أقل من عشر سطور']]] },
    { n: ['22/23', '22/23'], meta: ['Final Exam 2022/2023 · 2 hours · 60 marks', 'فاينل 2022/2023 · ساعتين · 60 درجة'],
      s: [['Q1', 20, C[0], ['Choose the answer', 'اختار الإجابة'], ['20 × 1: L2 10, L3 5, L4 1, L5 4', 'عشرين سؤال بدرجة، نصهم ضمائر']],
        ['Q2', 15, C[1], ['True or false', 'صح وغلط'], ['15 × 1: Unit 1 four, Unit 3 six, Unit 4 five', 'جمل بدرجة: أربعة وحدة 1، وستة وحدة 3، وخمسة وحدة 4']],
        ['Q3', 10, C[5], ['Match column A with B', 'وصّل العمودين'], ['5 pairs × 2, from Unit 4', 'خمس أزواج بدرجتين، من الوحدة 4']],
        ['Q4', 10, C[2], ['Translate into Arabic', 'ترجم للعربي'], ['10 words', 'عشر كلمات']],
        ['Q5', 5, C[2], ['Translate into English', 'ترجم للإنجليزي'], ['5 words; no paragraph in this paper', 'خمس كلمات، ومفيش فقرة في الورقة دي']]] },
    { n: ['Midterm', 'ميدتيرم'], meta: ['Two models, 2021/2022 · 1 hour · 20 marks', 'نموذجين 2021/2022 · ساعة · 20 درجة'],
      s: [['A', 11, C[0], ['Choose the answer', 'اختار الإجابة'], ['22 × half a mark, Lectures 1 to 4', 'اختيارات (22) بنص درجة، محاضرات 1 لـ 4']],
        ['B', 6, C[1], ['True or false', 'صح وغلط'], ['6 × 1, all from Unit 1', 'ست جمل، كلهم من الوحدة 1']],
        ['C', 3, C[4], ['One short question', 'سؤال قصير'], ['A: three capabilities. B: the decisions', 'نموذج A القدرات، ونموذج B القرارات']]] }
  ];
  // marks per lecture in the three finals [2024/25, 2023/24, 2022/23], counted from the papers by script; each column adds up to 60
  const MARKS = [[10, 10, 10, 15], [11, 15, 10, 0], [6, 12, 5, 4], [8, 2, 13, 6], [2, 2, 4, 10], [3, 6, 5, 5], [9, 0, 0, 15], [5, 1, 7, 4], [4, 4, 4, 1], [1, 7, 0, 0], [7, 1, 2, 0]];
  // the hot list of question one: in how many of the 3 finals and of the 2 midterm models the point came (counted by script)
  const HOT1 = [
    ['Subject or object pronoun', 'ضمير فاعل ولا مفعول', 'L2', 3, 2],
    ['my, your / mine, yours', 'صفة الملكية وضميرها', 'L2', 3, 2],
    ['a, an or no article', 'أداة a و an ومن غير', 'L5', 3, 0],
    ['Subject before "of" (Rule 1)', 'الفاعل قبل of (قاعدة 1)', 'L3', 2, 2],
    ['or, either, neither (2, 3)', 'كلمات or و nor (2 و 3)', 'L3', 2, 2],
    ['everybody, nobody, anyone', 'كلمة everybody وأخواتها', 'L3', 2, 2],
    ['Distance, time, money (7)', 'مسافة ووقت وفلوس (7)', 'L4', 2, 2],
    ['Plain subject, plurals', 'فاعل عادي وجمع', 'L3', 2, 2],
    ['some, a lot, majority (8)', 'الأجزاء (قاعدة 8)', 'L4', 2, 1],
    ['news, politics', 'كلمة news وأخواتها', 'L3', 2, 1],
    ['and: two or one?', 'مع and: اتنين ولا واحد', 'L3', 2, 1],
    ['Meaning of a confusing word', 'معنى كلمة متشابهة', 'L5', 2, 0],
    ['as well as (Rule 5a)', 'تعبير as well as (5a)', 'L4', 1, 2],
    ['Here are ... (Rule 6)', 'جملة Here (قاعدة 6)', 'L4', 1, 2],
    ['use or uses, do or does', 'فعل بـ s ولا من غير', 'L1', 1, 2],
    ['Name the part of speech', 'نوع الكلمة', 'L1', 1, 0]
  ];
  const LV = [['shaky', 'مهزوز'], ['OK', 'نص نص'], ['solid', 'تمام']];
  function Ready() {
    const ar = useAr();
    const [r, setR] = H.K.useSlot('ready', {});
    return html`<div className="hf-engF-rd hf-in" role="group" aria-label=${ar ? 'إنت جاهز قد إيه' : 'How ready am I'}>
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
        : tt(ar, 'Nothing shaky. Go straight to the mock final.', 'مفيش حاجة مهزوزة. روح على طول للفاينل التجريبي.');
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
      <div className="hf-engF-map">
        <svg viewBox="0 0 100 226" preserveAspectRatio="none" aria-hidden="true"><polyline points=${pts} fill="none" stroke="var(--hf-line)" strokeWidth="3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" /></svg>
        ${LEC.map((s, i) => html`<button key=${s.n} className=${'hf-engF-stop' + (i === cur ? ' on' + (auto ? ' pulse' : '') : '')} style=${{ left: X(POS[i][0]) + '%', top: (ROWY[POS[i][1]] - 15) + 'px' }} aria-pressed=${String(i === cur)} onClick=${() => { setCur(i); setPick(i); }}><${Num} n=${s.n} /><span>${ar ? s.sa : s.se}</span></button>`)}
      </div>
      <div className="hf-engF-card" key=${cur}>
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
      <div className="hf-engF-tabs" role="group" aria-label=${ar ? 'الامتحانات' : 'Papers'}>${PAPERS.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x.n[ar ? 1 : 0]}</button>`)}</div>
      <p className="hf-engF-src">${P.meta[ar ? 1 : 0]}</p>
      <div className="hf-engF-bar" dir="ltr" key=${'b' + k}>${P.s.map(x => html`<span key=${x[0]} className="hf-in" style=${{ width: (x[1] / tot * 100) + '%', background: x[2] }}>${x[1] / tot < .1 ? x[0] : x[0] + ' · ' + x[1]}</span>`)}</div>
      <div className="hf-engF-qs" key=${'q' + k}>${P.s.map(x => html`<div key=${x[0]} className="hf-in"><b className="q" style=${{ color: x[2] }}>${x[0]}</b><p>${T(x[3][ar ? 1 : 0])}<small>${T(x[4][ar ? 1 : 0])}</small></p></div>`)}</div>
    </div>`;
  }
  function Hot({ rows }) {
    const ar = useAr();
    const bar = (v, c, i) => v ? html`<i className=${c} style=${{ width: (v / 5 * 70) + 'px', animationDelay: calm() ? '0s' : i * 0.05 + 's' }}></i>` : null;
    return html`<div className="hf-engF-hot hf-in">${rows.map((h, i) => html`<div key=${i}><span className="r">${i + 1}</span><span className="nm">${h[ar ? 1 : 0]}</span>
      <span className="bx" dir="ltr"><span className="tr">${bar(h[3], 'hf-engF-c24', i)}${bar(h[4], 'hf-engF-c25', i)}</span><span className="v">${h[3]} + ${h[4]}</span></span></div>`)}</div>`;
  }
  function Builder({ id, items }) {
    const ar = useAr();
    const [pk, setPk] = H.K.useSlot(id, {});
    const [ck, setCk] = H.K.useSlot(id + ':c', false);
    const nGood = items.filter(x => x[2]).length;
    const right = items.filter((x, i) => !!pk[i] === x[2]).length;
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '6px' }}>
      <div className="hf-engF-bl">${items.map((x, i) => { const on = !!pk[i]; const st = ck ? (on ? (x[2] ? 'ok' : 'no') : (x[2] ? 'miss' : '')) : '';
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
      <p className="hf-engF-bk">${parts.map((p, i) => typeof p === 'string' ? html`<${React.Fragment} key=${i}>${T(p)}</${React.Fragment}>`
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
      <div className="hf-engF-tfq">${items.map((x, i) => html`<div key=${i} className=${ck && v[i] != null ? (v[i] === x[2] ? 'ok' : 'no') : ''}>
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
    return html`<div className="hf-engF-or hf-in">
      <div className="slots">${steps.map((s, i) => { const x = seq[i]; return html`<span key=${i} className=${(x != null ? 'f' : '') + (ck && x != null ? (x === i ? ' ok' : ' no') : '')}>${x != null ? T(steps[x][ar ? 1 : 0]) : ''}</span>`; })}</div>
      <div className="hf-engF-chips">${left.map(i => html`<button key=${i} onClick=${() => { setCk(false); setSeq(seq.concat(i)); }}>${T(steps[i][ar ? 1 : 0])}</button>`)}</div>
      <div className="hf-row">
        <button className="hf-btn solid" disabled=${seq.length < steps.length} onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button>
        <button className="hf-btn" onClick=${() => { setSeq(steps.map((_, i) => i)); setCk(true); }}>${ar ? 'اعرض الترتيب' : 'Show the order'}</button>
        <button className="hf-btn" disabled=${!seq.length} onClick=${() => { setSeq([]); setCk(false); }}>${ar ? 'امسح' : 'Clear'}</button>
        ${ck && html`<span className="hf-score">${ar ? html`<bdi>${right} / ${steps.length}</bdi>` : right + ' / ' + steps.length}</span>`}
      </div></div>`;
  }
  const Kn = ({ items }) => html`<div className="hf-engF-kn hf-in">${items.map((x, i) => html`<p key=${i} className=${x[0] === '~' ? 'ly' : ''}>${T(x[0] === '~' ? x.slice(1) : x)}</p>`)}</div>`;
  const Two = ({ a, b }) => html`<div className="hf-engF-two hf-in"><div><h5>${T(a[0])}</h5><p>${T(a[1])}</p></div><div><h5>${T(b[0])}</h5><p>${T(b[1])}</p></div></div>`;
  const Flw = ({ name, steps }) => html`<div className="hf-engF-flow hf-in" dir="ltr">${name ? html`<em>${name}</em>` : null}${steps.map((s, i) => html`<${React.Fragment} key=${i}>${i ? html`<i>→</i>` : null}<b>${s}</b></${React.Fragment}>`)}</div>`;
  const Stat = ({ items }) => html`<div className="hf-engF-stat hf-in">${items.map((x, i) => html`<div key=${i}><b dir="ltr">${x[0]}</b><span>${T(x[1])}</span></div>`)}</div>`;
  const Meth = ({ title, items }) => html`<div className="hf-engF-meth hf-in"><h5>${title}</h5><ol>${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol></div>`;
  // A written question from a past paper: say your answer first, then uncover the model answer one point at a time
  function Ans({ id, src, q, pts }) {
    const ar = useAr();
    const [n, setN] = H.K.useSlot(id, 0);
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-engF-ask" dir="ltr"><p className="s">${src}</p><p className="q">${T(q)}</p></div>
      ${n === 0 ? html`<p className="hf-hand">${tt(ar, 'Write your own points first. Then uncover ours.', 'اكتب نقطك إنت الأول، وبعدين اكشف بتاعتنا.')}</p>` : null}
      <div className="hf-engF-pts">${pts.slice(0, n).map((x, i) => html`<p key=${i} className="hf-in"><i>${i + 1}</i>${T(x[ar ? 1 : 0])}</p>`)}</div>
      <div className="hf-row">
        <button className="hf-btn solid" disabled=${n >= pts.length} onClick=${() => setN(n + 1)}>${ar ? 'النقطة الجاية' : 'Next point'}</button>
        <button className="hf-btn" onClick=${() => setN(n >= pts.length ? 0 : pts.length)}>${n >= pts.length ? (ar ? 'خبّي' : 'Hide') : (ar ? 'اعرض الكل' : 'Show all')}</button>
        <span className="hf-score"><bdi dir="ltr">${n} / ${pts.length}</bdi></span>
      </div></div>`;
  }
  // A comparison table: every cell is covered until you tap it
  function Cmp({ id, heads, rows, cols }) {
    const ar = useAr();
    const [o, setO] = H.K.useSlot(id, {});
    const all = rows.every((_, i) => o[i + 'a'] && o[i + 'b']);
    const cell = (i, k, txt) => html`<button key=${i + k} className=${o[i + k] ? '' : 'q'} aria-label=${o[i + k] ? null : (ar ? 'اكشف الخانة' : 'Uncover the cell')} onClick=${() => setO(Object.assign({}, o, { [i + k]: !o[i + k] }))}>${o[i + k] ? T(txt) : '?'}</button>`;
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-engF-tf" style=${{ gridTemplateColumns: cols || null }}>${heads.map((h, i) => html`<span key=${'h' + i}>${T(h)}</span>`)}${rows.map((r, i) => [html`<b key=${i + 'l'}>${T(r[0])}</b>`, cell(i, 'a', r[1]), cell(i, 'b', r[2])])}</div>
      <div className="hf-row"><button className="hf-btn solid" onClick=${() => { const n = {}; if (!all) rows.forEach((_, i) => { n[i + 'a'] = true; n[i + 'b'] = true; }); setO(n); }}>${all ? (ar ? 'خبّي الكل' : 'Cover all') : (ar ? 'اكشف الكل' : 'Uncover all')}</button></div></div>`;
  }
  const barsum = r => r[1] + r[2] + r[3];
  function Marks() {
    const ar = useAr();
    return html`<div className="hf-engF-hot hf-in">${MARKS.map((r, i) => html`<div key=${i}><${Num} n=${r[0]} /><span className="nm">${LEC[r[0] - 1][ar ? 'sa' : 'se']}</span>
      <span className="bx" dir="ltr"><span className="tr">${[1, 2, 3].map(k => r[k] ? html`<i key=${k} className=${['', 'hf-engF-c24', 'hf-engF-c25', 'hf-engF-c23'][k]} style=${{ width: (r[k] / 36 * 70) + 'px', animationDelay: calm() ? '0s' : i * 0.05 + 's' }}></i>` : null)}</span><span className="v">${barsum(r)}</span></span></div>`)}</div>`;
  }
  // the real questions of one type, one at a time; the numbered tabs remember what was right and wrong
  function Deck({ qs }) {
    const ar = useAr(), [k, setK] = H.K.useSlot('d:' + qs[0].id, 0), got = qs.map(x => H.K.useSlot(x.id, null)[0]), x = qs[k] || qs[0];
    return html`<div className="hf-in"><div className="hf-engF-tabs" style=${{ marginBottom: '7px', flexWrap: 'nowrap' }} dir="ltr" role="group" aria-label=${ar ? 'الأسئلة' : 'Questions'}>${qs.map((y, j) => html`<button key=${j} aria-pressed=${String(j === k)} aria-label=${(ar ? 'سؤال ' : 'Question ') + (j + 1)} className=${got[j] == null ? '' : got[j] === y.q.a ? 'ok' : 'no'} onClick=${() => setK(j)}>${j + 1}</button>`)}</div>
      <${H.K.MCQ} key=${x.id} id=${x.id} q=${x.q} why=${x.why} /></div>`;
  }
  // complete from a word box: tap a blank, then a word. A blank is { a: 'word' }, or { a, alt } when two blanks may change places
  function Fill({ id, words, lines }) {
    const ar = useAr();
    const [v, setV] = H.K.useSlot(id, {}), [ck, setCk] = H.K.useSlot(id + ':c', false), [sel, setSel] = useState(null);
    const bl = []; lines.forEach((l, i) => l.forEach((p, j) => { if (typeof p !== 'string') bl.push([i + '.' + j, p]); }));
    const cur = sel || (bl.find(b => v[b[0]] == null) || [null])[0];
    const good = b => v[b[0]] === b[1].a || (b[1].alt && v[b[0]] === b[1].alt && v[(bl.find(c => c[1].a === b[1].alt) || [])[0]] === b[1].a);
    const okOf = {}; bl.forEach(b => { okOf[b[0]] = !!good(b); });
    const left = words.filter(w => !Object.values(v).includes(w)), right = bl.filter(b => okOf[b[0]]).length;
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-engF-chips" dir="ltr">${left.map(w => html`<button key=${w} disabled=${!cur} onClick=${() => { setCk(false); setV(Object.assign({}, v, { [cur]: w })); setSel(null); }}>${w}</button>`)}</div>
      <div className="hf-engF-fi" dir="ltr">${lines.map((l, i) => html`<p key=${i}>${i + 1}. ${l.map((p, j) => { const k = i + '.' + j; return typeof p === 'string' ? html`<${React.Fragment} key=${j}>${T(p)}</${React.Fragment}>`
        : html`<button key=${j} aria-label=${v[k] || (ar ? 'فراغ' : 'blank')} className=${(ck && v[k] != null ? (okOf[k] ? 'ok' : 'no') : '') + (k === cur ? ' cur' : '')} onClick=${() => { setCk(false); const n = Object.assign({}, v); delete n[k]; setV(n); setSel(k); }}>${v[k] || '.....'}</button>`; })}</p>`)}</div>
      <div className="hf-row">
        <button className="hf-btn solid" disabled=${!Object.keys(v).length} onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button>
        <button className="hf-btn" onClick=${() => { const o = {}; bl.forEach(b => { o[b[0]] = b[1].a; }); setV(o); setSel(null); setCk(true); }}>${ar ? 'اعرض الإجابة' : 'Show the answer'}</button>
        ${ck && html`<span className="hf-score"><bdi dir="ltr">${right} / ${bl.length}</bdi></span>`}
      </div></div>`;
  }
  // translation: say the answer, then uncover it
  function Flip({ id, rows }) {
    const ar = useAr();
    const [o, setO] = H.K.useSlot(id, {});
    const all = rows.every((_, i) => o[i]);
    const dir = s => /[\u0600-\u06ff]/.test(s) ? 'rtl' : 'ltr';
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-engF-fl" dir="ltr">${rows.map((r, i) => [html`<span key=${i + 'p'} dir=${dir(r[0])}>${r[0]}</span>`, html`<button key=${i + 'a'} dir=${dir(r[1])} className=${o[i] ? '' : 'q'} aria-label=${o[i] ? null : (ar ? 'اكشف الترجمة' : 'Uncover the translation')} onClick=${() => setO(Object.assign({}, o, { [i]: !o[i] }))}>${o[i] ? r[1] : '?'}</button>`])}</div>
      <div className="hf-row"><button className="hf-btn solid" onClick=${() => { const n = {}; if (!all) rows.forEach((_, i) => { n[i] = true; }); setO(n); }}>${all ? (ar ? 'خبّي الكل' : 'Cover all') : (ar ? 'اكشف الكل' : 'Uncover all')}</button></div></div>`;
  }
  // one page of the mock: the choices give way to the answer and its reason after Check
  function Pk({ id, items, from }) {
    const ar = useAr();
    const [v, setV] = H.K.useSlot(id, {}), [ck, setCk] = H.K.useSlot(id + ':c', false);
    const right = items.filter((x, i) => v[i] === x[2]).length;
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-engF-pk">${items.map((x, i) => html`<div key=${i}><p className="q" dir="ltr">${from + i}. ${T(x[0])}</p>
        ${ck ? html`<p className="r">${v[i] != null && v[i] !== x[2] ? html`<b className="no" dir="ltr">${x[1][v[i]]}</b> ` : null}<b className="ok" dir="ltr">${x[1][x[2]]} ✓</b> ${T(x[ar ? 4 : 3])}</p>`
          : html`<div className="c" dir="ltr">${x[1].map((o, j) => html`<button key=${j} aria-pressed=${String(v[i] === j)} onClick=${() => setV(Object.assign({}, v, { [i]: j }))}>${o}</button>`)}</div>`}</div>`)}</div>
      <div className="hf-row"><button className="hf-btn solid" onClick=${() => setCk(!ck)}>${ck ? (ar ? 'ارجع للأسئلة' : 'Back to the questions') : (ar ? 'صحّح الصفحة' : 'Check this page')}</button>
        ${ck && html`<span className="hf-score"><bdi dir="ltr">${right} / ${items.length}</bdi></span>`}</div></div>`;
  }
  // the mock final: our own questions, each checked against the rule or the book sentence it names
  const SS = s => '<span class="ltr">' + s + '</span>';
  const MOCK1 = [
    ['This laptop is not mine. It is ______.', ['hers', 'her', 'she', 'him'], 0, 'No noun after the gap: possessive pronoun.', 'مفيش اسم بعد الفراغ، يبقى ضمير ملكية.'],
    ['The doctors gave my friend and ______ a copy.', ['I', 'my', 'mine', 'me'], 3, 'After "gave": object. They gave me.', 'بعد gave مفعول.'],
    ['______ and I study together.', ['Him', 'His', 'He', 'Himself'], 2, 'Part of the subject: he studies.', 'جزء من الفاعل قبل الفعل.'],
    ['The students forgot ______ books.', ['them', 'their', 'theirs', 'they'], 1, 'A noun follows: possessive adjective.', 'بعده اسم، يبقى صفة ملكية.'],
    ['I cannot find my glasses. Have you seen ______?', ['it', 'they', 'their', 'them'], 3, 'Glasses are plural, and the gap is the object.', 'كلمة glasses جمع، والمكان مفعول.'],
    ['The cat washed ______.', ['itself', 'its', 'themselves', 'it is'], 0, 'Reflexive: the cat did it to itself.', 'القطة هي الفاعل والمفعول، يبقى reflexive.'],
    ['The list of new words ______ on the last page.', ['are', 'have', 'is', 'were'], 2, 'Rule 1: the list, before "of".', 'قاعدة 1: القايمة قبل of ومفرد.'],
    ['Neither the teacher nor the students ______ ready.', ['is', 'are', 'was', 'has'], 1, 'Rule 3: the closest is "the students".', 'قاعدة 3: الأقرب جمع.'],
    ['Athletics ______ good for your health.', ['are', 'were', 'have', 'is'], 3, 'Ends in -s but singular, like news.', 'آخرها s بس مفرد زي news.'],
    ['Each of the computers ______ a password.', ['has', 'have', 'are', 'having'], 0, 'Each is always singular.', 'كلمة each مفرد دايمًا.'],
    ['The printer, along with two keyboards, ______ missing.', ['are', 'is', 'were', 'have'], 1, 'Rule 5a: skip "along with ...".', 'قاعدة 5a: عدّي العبارة، الطابعة مفرد.'],
    ['There ______ many reasons to learn English.', ['is', 'was', 'are', 'has'], 2, 'Rule 6: "many reasons" comes after the verb.', 'قاعدة 6: الفاعل بعد الفعل وجمع.'],
    ['Ten years ______ a long time to wait.', ['is', 'are', 'have', 'were'], 0, 'Rule 7: one period of time.', 'قاعدة 7: مدة واحدة.'],
    ['Half of the files ______ been deleted.', ['has', 'is', 'was', 'have'], 3, 'Rule 8: "the files" is plural; been needs have.', 'قاعدة 8: الملفات جمع، و been عايزة have.'],
    ['If I ______ you, I would read the text again.', ['am', 'were', 'be', 'is'], 1, 'Rule 10: contrary to fact.', 'قاعدة 10: حاجة مش حقيقية.'],
    ['She is ______ university student.', ['an', 'no article', 'a', 'and'], 2, 'Sound: "you-niversity", a consonant sound.', 'الصوت في أولها ساكن (ي)، يبقى a.'],
    ['The cut on your hand will ______ in a week.', ['heal', 'heel', 'lessen', 'raze'], 0, 'Heal: restore to health.', 'كلمة heal يعني يشفى.'],
    ['Taking property by force is called ______.', ['burglary', 'cachet', 'revue', 'robbery'], 3, 'By force = robbery. Illegal entry = burglary.', 'بالقوة يبقى robbery، ودخول المكان burglary.'],
    ['The adverb of the word "quick" is ______.', ['quick', 'quickly', 'quicker', 'quickness'], 1, 'Adjective + -ly.', 'الصفة ومعاها ly.'],
    ['If it ______ tomorrow, we will stay at home.', ['will rain', 'rain', 'rains', 'raining'], 2, 'After if: present simple, with -s for it.', 'بعد if مضارع، ومع it الفعل ياخد s.']
  ];
  const MOCK2 = [
    ['A computer can only decide three things.', true, 'Less than, equal, greater than.', 'أصغر، ويساوي، وأكبر.'],
    ['Second-generation computers used vacuum tubes.', false, 'They used transistors.', 'استخدموا transistors.'],
    ['Input-output operations need more time because they involve mechanical motion.', true, 'Unit 4, the point on speed.', 'الوحدة 4، نقطة السرعة.'],
    ['The basic concepts of data processing are restricted to computers alone.', false, 'They occur in almost every aspect of life.', 'موجودة في الحياة كلها.'],
    ['A computer can exercise value judgments.', false, 'It cannot, and it has no originality.', 'مبيقدرش، ومعندوش ابتكار.'],
    ['Most computer failures are due to human error.', true, 'Unit 4, the point on accuracy.', 'الوحدة 4، نقطة الدقة.'],
    ['The abacus is not in use today.', false, 'It is still used.', 'لسه مستخدم.'],
    ['Secondary memory keeps data for long periods of time.', true, 'Magnetic tapes and disks.', 'الشرايط والديسكات.'],
    ['Newton and Leibnitz worked together to invent calculus.', false, 'Independently: each one alone.', 'كل واحد لوحده.'],
    ['Mark I, the first digital computer, was completed in 1944.', true, 'By Aiken and people from IBM.', 'عمله Aiken وناس من IBM.']
  ].map(x => [x[0], SS(x[0]), x[1], x[2], x[3]]);
  const ROBOT = 'Robots are machines that follow a program, and I agree that they will make our work safer. <b>First,</b> robots can do dangerous jobs. <b>For example,</b> a robot can enter a burning building or lift heavy metal, so workers stay away from the danger. <b>Second,</b> robots do not become bored, tired, or careless. A tired worker makes mistakes, but a robot repeats the same operation thousands of times with the same accuracy. <b>Third,</b> robots can watch a factory day and night. They can warn us about a fire before it hurts anyone. <b>However,</b> robots have limits. They have no intuition, and they can only follow their instructions. If the program is wrong, the robot itself becomes dangerous. <b>Therefore,</b> a skilled person must always watch it. <b>In conclusion,</b> robots will make our work safer if we program them well. <b>In my opinion,</b> the best team is a careful human and a reliable robot.';
  // adds up the pages of the mock that the book can mark by itself
  function Score() {
    const ar = useAr();
    const one = [0, 5, 10, 15].map(k => { const [v] = H.K.useSlot('mk' + k, {}); return MOCK1.slice(k, k + 5).filter((x, i) => v[i] === x[2]).length; }).reduce((a, x) => a + x, 0);
    const two = [0, 5].map(k => { const [v] = H.K.useSlot('mt' + k, {}); return MOCK2.slice(k, k + 5).filter((x, i) => v[i] === x[2]).length; }).reduce((a, x) => a + x, 0);
    const out = (n, of) => html`<bdi dir="ltr">${n} / ${of}</bdi>`;
    return html`<div className="hf-engF-stat hf-in"><div><b>${out(one, 20)}</b><span>${ar ? 'السؤال الأول' : 'Question one'}</span></div><div><b>${out(two, 10)}</b><span>${ar ? 'السؤال التاني' : 'Question two'}</span></div><div><b>${out(one + two, 30)}</b><span>${ar ? 'المجموع لحد هنا' : 'so far'}</span></div></div>`;
  }

  const ALL = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

  H.chapters.eng.final = {
    title: 'Twenty Choices, One Box, One Paragraph', kicker: 'Final revision', run: 'final revision',
    ar: { title: 'عشرين اختيار، وصندوق كلمات، وفقرة', kicker: 'المراجعة النهائية', run: 'المراجعة النهائية' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Box, Bullets, Talk, Fireside, Chat, Fig, Sort, Match, MCQ, Reveal, Dumb, Go, Grow, Gap } = K;
      const A = kit.lang === 'ar';
      const t = (en, ar) => A ? ar : en;
      const X = (en, ar) => T(A ? ar : en);
      const L = xs => xs.map(x => x[A ? 1 : 0]);
      // the doctors' questions (quiz items with src) from any lecture, with the site's Arabic whys; matched on source, question and options
      const AQ = n => (window.AR && window.AR.eng && window.AR.eng.lectures && window.AR.eng.lectures[n] && window.AR.eng.lectures[n].quiz) || [];
      const txt = x => (String(x.src) + ' :: ' + String(x.q) + ' || ' + x.o.map(o => o[0]).join(' | ')).replace(/<[^>]+>/g, '');
      const find = re => { for (const l of kit.course.lectures) { const i = l.quiz.findIndex(x => !!x.src && re.test(txt(x))); if (i >= 0) return { q: l.quiz[i], why: AQ(l.n)[i] }; } return {}; };
      const mq = (id, re) => { const r = find(re); return html`<${MCQ} id=${id} q=${r.q} why=${r.why} />`; };
      const deck = (pre, res) => html`<${Deck} qs=${res.map((re, i) => Object.assign({ id: pre + i }, find(re)))} />`;
      const S = s => '<span class="ltr">' + s + '</span>';
      const b = s => '<bdi dir="ltr">' + s + '</bdi>';
      // a true or false statement of a past paper: text and answer from the course data, a short reason of ours
      const tf = (re, en, ar) => { const q = find(re).q || { q: '', a: 0 }; return [q.q, S(q.q), q.a === 0, en, ar]; };
      const page = (el, sec) => ({ el, sec });
      const p = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const Tag = ({ children }) => html`<span className="hf-engF-tag hf-in">${children}</span>`;
      const LT = ({ n }) => html`<${Tag}>${t('Lecture ' + n, 'محاضرة ' + n)}</${Tag}>`;
      const sec = n => t('L' + n + ' · ' + LEC[n - 1].en, 'محاضرة ' + n + ' · ' + LEC[n - 1].ar);
      const know = (n, h, items, first, more) => page(html`<${LT} n=${n} /><${H2}>${t(h[0], h[1])}</${H2}><${Kn} items=${L(items)} />${more || null}`, first ? sec(n) : null);
      const fig = (name, en, ar) => page(html`<${Fig} name=${name} head=${t(en, ar)} />`);
      const watch = (en, ar) => html`<${Box} kind="watch" title=${t('Watch it!', 'خلّي بالك!')}>${p(en, ar)}</${Box}>`;
      const Ex = ({ items }) => html`<div className="hf-engF-ex hf-in" dir="ltr">${items.map((x, i) => html`<p key=${i}>${T(x)}</p>`)}</div>`;
      const G = ({ cols, rows, head, ltr }) => html`<div className="hf-engF-tb hf-in" dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${K.T(c)}</span>`))}</div>`;
      const real = (en, ar) => html`<${Tag}>${t(en, ar)}</${Tag}>`;
      return [
        // how to use this book
        page(html`
          <${H2}>${t('How to use this book', 'إزاي تستخدم الكتاب ده')}</${H2}>
          <div className="hf-engF-steps hf-in">
            <p><b>1</b><span>${X('<b>Rate yourself</b>, one tap per lecture.', '<b>قيّم نفسك</b> بدوسة لكل محاضرة.')}</span></p>
            <p><b>2</b><span>${X('<b>Open the papers</b>: what they ask, and for how many marks.', '<b>افتح الورق</b>: بيسأل في إيه وبكام درجة.')}</span></p>
            <p><b>3</b><span>${X('<b>One plan per question type</b>, then the real questions.', '<b>خطة لكل نوع سؤال</b>، وبعدها الأسئلة الحقيقية.')}</span></p>
            <p><b>4</b><span>${X('<b>The mock final</b>, with a pen and a clock.', '<b>الفاينل التجريبي</b> بقلم وساعة.')}</span></p>
          </div>
          <${Ready} />
          <${ReadySum} />`, t('How to use this book', 'إزاي تستخدم الكتاب')),

        // opener
        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">★</span><span className="t">${A ? html`المراجعة النهائية<br/>اللغة الإنجليزية` : html`Final revision<br/>English Language`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Twenty choices, one box, one paragraph', 'عشرين اختيار، وصندوق كلمات، وفقرة')}</${H1}></div>
          <${Talk} who="bug">${X('I hide in small words: <b>of</b>, <b>and</b>, <b>not</b>, <b>low</b>. Nobody reads small words.', 'أنا بستخبى في الكلمات الصغيرة: كلمة <b>of</b> وكلمة <b>not</b> وكلمة <b>low</b>. محدش بيقراهم.')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('We do now. And we know which sentences come back.', 'إحنا بنقراهم دلوقتي. وعارفين كمان أنهي جمل بترجع.')}</${Talk}>
          ${p('Built on <b>five real papers</b>: three finals and two midterm models. There is no official key: every answer is solved from the lectures and the course book.', 'مبني على <b>خمس ورقات حقيقية</b>: تلات فاينلات ونموذجين ميدتيرم. مفيش إجابة رسمية، فكل إجابة محلولة من المحاضرات وكتاب المادة.')}
          ${p('<b>‡</b> means: not in the course files, but general English knowledge or our own advice.', 'علامة <b>‡</b> معناها إن المعلومة مش في ملفات المادة، من المعروف في الإنجليزي أو نصيحة من عندنا.')}`),

        // the map
        page(html`<${H2}>${t('The whole course on one line', 'المادة كلها على خط واحد')}</${H2}><${CourseMap} />
          <${Hand}>${t('tap a stop to see what it asks of you', 'دوس على أي محطة وشوف مطلوب منك إيه')}</${Hand}>`, t('The big picture', 'الصورة الكبيرة')),

        // anatomy
        page(html`<${H2}>${t('Open up a final', 'افتح ورقة الفاينل')}</${H2}><${Paper} />`, t('Anatomy of the final', 'تشريح الفاينل')),
        page(html`<${H2}>${t('Where 180 marks came from', 'الـ 180 درجة جم منين')}</${H2}>
          ${p('Three finals, 60 marks each, counted lecture by lecture.', 'تلات فاينلات، كل واحد 60 درجة، معدودين محاضرة محاضرة.')}
          <${Marks} />
          <div className="hf-engF-legend"><span><i className="hf-engF-c24"></i><bdi dir="ltr">2024/25</bdi></span><span><i className="hf-engF-c25"></i><bdi dir="ltr">2023/24</bdi></span><span><i className="hf-engF-c23"></i><bdi dir="ltr">2022/23</bdi></span></div>
          <${Box} kind="brain">${p('The glossary and the paragraph gave <b>60 of 180</b>: a third. How much of your time do they get?', 'الترجمة والفقرة لوحدهم <b>60 من 180</b>، يعني التلت. إنت مديهم قد إيه من وقتك؟')}</${Box}>`),
        page(html`<${H2}>${t('Question one: the hot list', 'السؤال الأول: الأكتر تكرارًا')}</${H2}><${Hot} rows=${HOT1} />
          <div className="hf-engF-legend"><span><i className="hf-engF-c24"></i>${t('finals (of 3)', 'فاينل (من 3)')}</span><span><i className="hf-engF-c25"></i>${t('midterm models (of 2)', 'نماذج ميدتيرم (من 2)')}</span></div>`, t('The hot list', 'قايمة الأكتر تكرارًا')),
        page(html`
          <${H2}>${t('They came back word for word', 'رجعوا بالنص')}</${H2}>
          <div className="hf-engF-plan hf-in">${[
            ['3', '"One of the books ... been missing": <b>has</b>', 'جملة One of the books إجابتها <b>has</b>'],
            ['3', '"even if it hasn\'t received information": <b>False</b>', 'جملة الكمبيوتر اللي فيها even if إجابتها <b>غلط</b>'],
            ['3', '"work endlessly ... unless there is a breakdown": <b>True</b>', 'جملة الشغل من غير راحة لحد ما يعطل <b>صح</b>'],
            ['3', '"memory card": <bdi class="hf-engF-aw">بطاقة ذاكرة</bdi>', 'كلمة memory card ترجمتها <b>بطاقة ذاكرة</b>'],
            ['2', '"The formation of paragraphs": <b>is</b>', 'جملة The formation of paragraphs إجابتها <b>is</b>'],
            ['2', '"Your heartbeat ... not normal": <b>is</b>', 'جملة Your heartbeat إجابتها <b>is</b>'],
            ['2', 'The <b>three basic capabilities</b>, written', 'سؤال <b>القدرات التلاتة</b> الكتابي']
          ].map((x, i) => html`<div key=${i}><b className="m">${x[0]}</b><p>${T(x[A ? 2 : 1])}</p></div>`)}</div>
          ${p('The number = papers, out of five (three finals, two midterm models).', 'الرقم يعني كام ورقة من الخمسة (تلات فاينلات ونموذجين ميدتيرم).')}
          <${Hand}>${t('so solve the old papers first', 'يعني حل الورق القديم الأول')}</${Hand}>`),

        // QUESTION ONE
        page(html`${real('Question one · 20 marks', 'السؤال الأول · 20 درجة')}
          <${H2}>${t('The plan for every gap', 'خطة لأي فراغ')}</${H2}>
          <${Meth} title=${t('Four looks, 45 seconds', 'أربع بصات في 45 ثانية')} items=${L([
            ['<b>Read the choices first.</b> All pronouns? All verbs? A pair like sight and site?', '<b>اقرا الاختيارات الأول.</b> ضمائر؟ أفعال؟ ولا كلمتين شبه بعض؟'],
            ['<b>Pronouns:</b> look right after the gap, then before it.', '<b>ضمائر:</b> بص بعد الفراغ، وبعدين قبله.'],
            ['<b>Verbs:</b> find the subject, count it, then check the form (been, -ing).', '<b>أفعال:</b> طلّع الفاعل، وعِدّه، وبعدين راجع الشكل (بعده been ولا فعل بـ ing).'],
            ['<b>Words:</b> say the meaning in one word, then match.', '<b>كلمات:</b> قول المعنى في كلمة، وبعدين وصّل.']])} />
          <${G} cols="1.1fr 1fr" head=${true} rows=${A ? [['بعد الفراغ', 'محتاج'], ['كلمة been', 'واحدة من has / have'], ['فعل بـ ing', 'واحدة من is / are / was / were'], ['صفة زي normal', 'نفس الكلام: verb to be'], ['اسم زي name', 'واحدة من my / her / their']] : [['After the gap', 'You need'], ['been', 'has / have'], ['a verb + -ing', 'is / are / was / were'], ['an adjective (normal)', 'is / are / was / were'], ['a noun (name)', 'my / her / their']]} />`, t('Question one: 20 choices', 'السؤال الأول: 20 اختيار')),

        // Lecture 1
        know(1, ['Nine jobs for words', 'تسع وظايف للكلمات'], [
          ['<b>Verb</b>: action or state. <b>Noun</b>: thing or person. <b>Pronoun</b>: replaces a noun.', 'الـ <b>verb</b> حدث أو حالة، والـ <b>noun</b> شيء أو شخص، والـ <b>pronoun</b> بيحل محل الاسم.'],
          ['<b>Adjective</b>: describes a noun. <b>Determiner</b>: limits it (a, the, two, many).', 'الـ <b>adjective</b> بيوصف الاسم، والـ <b>determiner</b> بيحدده (زي a و the و two).'],
          ['<b>Adverb</b>: describes a verb, an <b>adjective</b> or another adverb. Not a noun.', 'الـ <b>adverb</b> بيوصف فعل أو <b>صفة</b> أو adverb تاني. مش اسم.'],
          ['<b>Preposition</b>: direction, time, location, spatial relationships.', 'الـ <b>preposition</b> للاتجاه والوقت والمكان والعلاقات المكانية.'],
          ['<b>Conjunction</b> joins (and, but). <b>Interjection</b> is a short cry (Well!).', 'الـ <b>conjunction</b> بيربط (زي and)، والـ <b>interjection</b> صرخة قصيرة (زي Ouch).'],
          ['8 parts: determiners count as adjectives. 10: verbs split into lexical and auxiliary.', 'لو 8 يبقى الـ determiners مع الصفات، ولو 10 يبقى الأفعال نوعين.'],
          ['One word, many jobs: <b>well</b> = adjective (Are you well?), adverb (speaks well), interjection (Well!).', 'الكلمة الواحدة ليها كذا شغلانة: كلمة <b>well</b> صفة أو adverb أو interjection حسب الجملة.']], true),
        page(html`<${LT} n=${1} /><${H2}>${t('Present simple in one table', 'المضارع البسيط في جدول')}</${H2}>
          <${G} cols="1fr 1fr 1fr" ltr=${true} head=${true} rows=${[['', 'I, you, we, they', 'he, she, it'], ['+', 'Teenagers <b>use</b>', 'Sally <b>runs</b>'], ['?', '<b>Do</b> they know?', '<b>Does</b> she know?'], ['-', 'We <b>don\'t</b> drive', 'Angela <b>doesn\'t</b> drive']]} />
          <${Kn} items=${L([
            ['The -s goes <b>once</b>: on the verb or on do/does, never on both.', 'حرف الـ s بييجي <b>مرة واحدة</b>: يا على الفعل يا على does.'],
            ['After <b>should, can, must, will</b>: the base verb ‡. Even with neither ... nor before it.', 'بعد <b>should و can و must و will</b> الفعل في المصدر ‡، حتى لو قبلهم neither.'],
            ['Facts, habits, <b>timetables</b>, stories.', 'للحقايق والعادات و <b>المواعيد</b> والحكايات.'],
            ['After when, after, before, <b>if</b>, unless: present, not will. If it <b>rains</b>, we will get wet.', 'بعد when و after و before و <b>if</b> و unless مضارع، مش will.']])} />
          ${watch('Subject after Does: <b>she</b>. After Do: <b>they</b>. Never them (both midterm models).', 'بعد Does اختار <b>she</b>، وبعد Do اختار <b>they</b>. ومش them أبدًا (في نموذجين الميدتيرم).')}`),
        fig('en-word-family', 'power, powerful, powerfully', 'عيلة الكلمة: من الاسم للـ adverb'),
        page(html`${real('Final 2024/25 · seven marks', 'فاينل 2024/25 · سبع درجات')}<${H2}>${t('The seven of Lecture 1', 'السبعة بتوع محاضرة 1')}</${H2}>
          ${deck('a', [/Teenagers -/, /word "publicity"/, /Neither you nor your sister/, /has bought\.+new cars/, /indicate direction, time/, /adverb of the word "power"/, /Adverbs may be used/])}`),

        // Lecture 2
        page(html`<${LT} n=${2} /><${H2}>${t('Five boxes, one person', 'خمس خانات لكل شخص')}</${H2}>
          <${G} cols="1fr 1fr 1fr 1fr 1.6fr" ltr=${true} head=${true} rows=${[['Sub.', 'Obj.', '+ noun', 'alone', 'self'], ['I', 'me', 'my', 'mine', 'myself'], ['you', 'you', 'your', 'yours', 'yourself, yourselves'], ['he', 'him', 'his', 'his', 'himself'], ['she', 'her', 'her', 'hers', 'herself'], ['it', 'it', 'its', '-', 'itself'], ['we', 'us', 'our', 'ours', 'ourselves'], ['they', 'them', 'their', 'theirs', 'themselves']]} />
          <${Kn} items=${L([
            ['<b>Reflexive</b> cannot be removed: He hurt <b>himself</b>. <b>Intensive</b> can: I made it <b>myself</b>.', 'الـ <b>reflexive</b> ماينفعش يتشال (نفسه)، والـ <b>intensive</b> ينفع يتشال (بنفسي).'],
            ['<b>It</b> for people: on the phone, behind the door (It\'s me), asking a name.', 'ضمير <b>it</b> للناس: في التليفون، وورا الباب، ولما تسأل مين.'],
            ['<b>You</b> = people in general. <b>They</b> = the government, institutions.', 'ضمير <b>you</b> يعني أي حد، و <b>they</b> يعني الحكومة والمؤسسات.']])} />`, sec(2)),
        fig('en-gap-place', 'Where is the gap?', 'الفراغ فين؟'),
        page(html`${real('Real questions · ten marks', 'أسئلة حقيقية · عشر درجات')}<${H2}>${t('I or me? Ten times', 'فاعل ولا مفعول؟ عشر مرات')}</${H2}>
          ${deck('b', [/My brother and -/, /James should stay back/, /will get a new phone/, /never listens to/, /let -+ enter/, /he gave -+ the candy/, /Between you and/, /chocolate for/, /lost my keys/, /Have you seen the books/])}
          ${p('Two people? Cross out the other one: <b>I</b> live. Also in 2022/23: "I thought it was <b>him</b>", like "It\'s me"; strict grammar accepts he too ‡.', 'اتنين مع بعض؟ اشطب التاني واقرا تاني. وجت كمان في 2022/23 جملة "I thought it was" وإجابتها <b>him</b> زي "It\'s me"، والـ grammar الرسمي بيقبل he كمان ‡.')}`),
        page(html`${real('Real questions · possessives', 'أسئلة حقيقية · الملكية')}<${H2}>${t('Is there a noun after the gap?', 'فيه اسم بعد الفراغ؟')}</${H2}>
          ${deck('e', [/better than.*yours \| its/, /Do you know -+ name/, /That pen is/, /bedroom\. That is/, /All passengers/])}
          ${p('Noun after it: <b>my</b>. Nothing after it: <b>mine</b>. Two gaps: solve each one alone.', 'بعده اسم يبقى <b>my</b>. مفيش بعده حاجة يبقى <b>mine</b>. ولو فراغين حل كل واحد لوحده.')}`),

        // Lecture 3
        know(3, ['Find it, count it, choose', 'طلّعه، وعِدّه، واختار'], [
          ['In the present the <b>singular</b> verb has the -s: she goes, they go.', 'في المضارع الفعل <b>المفرد</b> هو اللي فيه s، عكس الاسم.'],
          ['<b>Rule 1, of:</b> the subject is <b>before</b> of. The <b>price</b> of these jeans is ...', '<b>قاعدة 1:</b> الفاعل <b>قبل</b> of. السعر هو الفاعل مش الجينز.'],
          ['<b>Rule 2:</b> two singulars with or, either/or, neither/nor: singular.', '<b>قاعدة 2:</b> اتنين مفرد مع or أو nor يبقى الفعل مفرد.'],
          ['<b>Rule 3:</b> one singular, one plural: the <b>closest</b> wins. Neither she nor I <b>am</b>.', '<b>قاعدة 3:</b> واحد مفرد وواحد جمع يبقى <b>الأقرب</b> للفعل يكسب.'],
          ['<b>Rule 4, and:</b> plural. But one thing is singular: bread and butter <b>is</b>.', '<b>قاعدة 4:</b> مع and جمع. إلا لو حاجة واحدة زي bread and butter فمفرد.'],
          ['<b>Singular always:</b> each, every one, everybody, nobody, anyone.', '<b>مفرد دايمًا:</b> كلمات each و everybody و nobody و anyone.'],
          ['<b>Singular with -s:</b> news, athletics, linguistics, darts, billiards. <b>Plural:</b> trousers, jeans, glasses, people.', '<b>مفرد وآخره s:</b> كلمة news و athletics و darts. <b>جمع:</b> كلمة jeans و trousers و people.']], true),
        fig('en-gap-form', 'The number first, then the form', 'العدد الأول، وبعده شكل الفعل'),
        page(html`<${LT} n=${3} /><${H2}>${t('The noun beside the gap is bait', 'الاسم اللي جنب الفراغ طُعم')}</${H2}>
          ${p('Is the subject singular or plural? Judge it <b>before</b> you think of the verb.', 'الفاعل مفرد ولا جمع؟ احكم <b>قبل</b> ما تفكر في الفعل.')}
          <${Sort} id="l3s" bins=${A ? [['مفرد', 'مفرد'], ['جمع', 'جمع']] : [['sing.', 'singular'], ['plur.', 'plural']]} items=${[['The quality of the candies', 0], ['The books borrowed from the library', 1], ['A lady with 10 cats', 0], ['This pair of slippers', 0], ['Either my shoes or your coat', 0], ['Few students', 1], ['Politics', 0]]} />
          ${p('All seven subjects come from the papers we have.', 'السبعة كلهم من الورق اللي معانا.')}`),
        page(html`${real('Final 2024/25 · six marks', 'فاينل 2024/25 · ست درجات')}<${H2}>${t('Plain subjects and plurals', 'فاعل عادي وجمع')}</${H2}>
          ${deck('f', [/heartbeat/, /noun "baby"/, /The Olympics/, /People -+ lived/, /Few students/, /anyone seen the movie/])}
          ${p('Plural spelling: buses, boxes (-es); babies (y to -ies); men, children, teeth, feet, leaves, mice; sheep, fish, deer do not change.', 'الجمع: مع s و x و ch و sh بنزوّد es، والـ y بعد ساكن بتبقى ies. وكلمات sheep و fish و deer مبتتغيرش.')}`),
        page(html`${real('Finals 2023/24 and 2022/23', 'فاينل 2023/24 و 2022/23')}<${H2}>${t('Rules 1 to 4 at work', 'قواعد 1 لـ 4 في الامتحان')}</${H2}>
          ${deck('g', [/The coat or the hats/, /Everybody at the party/, /The formation of paragraphs/, /news of the accident/, /Annie and her brothers/, /Either my mother or my father/, /The news you heard/, /Exam 2022\/23.*One of the books/])}
          <${Hand}>${t('eight marks, one habit: find the subject', 'تمن درجات بعادة واحدة: طلّع الفاعل')}</${Hand}>`),

        // Lecture 4
        know(4, ['Hunt the signal word', 'دوّر على كلمة العلامة'], [
          ['<b>5a:</b> along with, as well as, besides, not, together with: <b>skip</b> the phrase. 5b: skip parentheses too.', '<b>قاعدة 5a:</b> بعد as well as وأخواتها <b>عدّي</b> العبارة كلها. و 5b: عدّي القوسين كمان.'],
          ['<b>6:</b> here, there: the subject comes <b>after</b> the verb. Never there\'s + plural.', '<b>قاعدة 6:</b> مع here و there الفاعل <b>بعد</b> الفعل.'],
          ['<b>7:</b> distance, time, money as one unit: <b>singular</b>.', '<b>قاعدة 7:</b> المسافة والوقت والفلوس وحدة واحدة يعني <b>مفرد</b>.'],
          ['<b>8:</b> some, all, a lot, a third, the majority: look <b>after</b> of.', '<b>قاعدة 8:</b> مع some و all و a lot و the majority بص <b>بعد</b> of.'],
          ['<b>A number of</b>: plural. <b>The number of</b>: singular ‡.', 'تعبير <b>a number of</b> جمع، و <b>the number of</b> مفرد ‡.'],
          ['<b>9:</b> group, jury, family, staff: either one, but <b>stay consistent</b>.', '<b>قاعدة 9:</b> كلمات family و staff ينفع الاتنين، بس <b>امشي على واحد</b>.'],
          ['<b>10:</b> a wish or an unreal idea: <b>were</b>. I wish it were Friday.', '<b>قاعدة 10:</b> أمنية أو حاجة مش حقيقية تاخد <b>were</b> حتى مع المفرد.']], true),
        page(html`<${LT} n=${4} /><${H2}>${t('Cover the table and say it', 'غطّي الجدول وقوله')}</${H2}>
          ${p('Say the subject and the verb, then tap.', 'قول الفاعل والفعل، وبعدين دوس.')}
          <${Cmp} id="l4c" cols="1.35fr 1fr 1fr" heads=${L([['You see', 'بتشوف'], ['Subject', 'الفاعل'], ['Verb', 'الفعل']])} rows=${[
            ['Gold, as well as platinum', 'Gold', 'has risen'],
            ['The boss, as well as his colleagues', 'The boss', 'has been robbed'],
            ['Here ... your keys', 'your keys', 'are'],
            ['Four years ... a long time', 'one period', 'is'],
            ['Some of this book', 'this book', 'is'],
            ['Some of the students', 'the students', 'have left']].map(r => r.map(b))} />
          ${p('Rules 9 and 10 were never asked, but they are in the slides.', 'قاعدة 9 و 10 مجوش قبل كده، بس موجودين في السلايدز.')}`),
        fig('en-which-rule', 'Which rule? Ask in this order', 'أنهي قاعدة؟ اسأل بالترتيب ده'),
        page(html`${real('Real questions · Rules 6, 7, 8', 'أسئلة حقيقية · قواعد 6 و 7 و 8')}<${H2}>${t('Here, miles, dollars, a lot', 'جمل here والمسافات والأجزاء')}</${H2}>
          ${deck('h', [/Here -+ the books/, /Fifty miles/, /Eight dollars/, /A lot of houses/, /A number of people/])}
          ${p('Rule 7 came in four papers of five, and the answer was <b>is</b> every time.', 'قاعدة 7 جت في أربع ورقات من خمسة، والإجابة كل مرة <b>is</b>.')}`),
        page(html`${real('Final 2023/24 · four marks', 'فاينل 2023/24 · أربع درجات')}<${H2}>${t('The hard four', 'الأربعة الصعبين')}</${H2}>
          ${deck('i', [/Some of my students/, /The leader as well as/, /majority of the applicants/, /famous singer and composer/])}
          ${p('One "the" for two jobs = one person ‡. "The singer and <b>the</b> composer" would be two.', 'كلمة the مرة واحدة لوظيفتين يعني شخص واحد ‡. ولو اتكررت the يبقوا اتنين.')}`),

        // Lecture 5
        know(5, ['A, an, nothing. And America.', 'أدوات a و an، وأمريكا'], [
          ['The <b>sound</b> decides, not the letter: a U-turn, a hotel; an honor, an unfair charge.', '<b>الصوت</b> بيحكم مش الحرف. الـ h في honest مش بتتنطق فتاخد an.'],
          ['A plural takes neither: They are engineers.', 'الجمع مياخدش لا a ولا an.'],
          ['<b>Spelling</b> (US, UK): defense, defence; organize, organise; canceled, cancelled.', '<b>الـ spelling:</b> كلمة organize أمريكي، و organise بريطاني. و defense أمريكي، و defence بريطاني.'],
          ['<b>Words</b> (US, UK): apartment, flat; truck, lorry; vacation, holiday; cookie, biscuit.', '<b>الكلمات:</b> كلمة apartment أمريكي، و flat بريطاني. و truck أمريكي، و lorry بريطاني.'],
          ['<b>Grammar:</b> the band <b>is</b> (US), <b>are</b> (UK); gotten, got; will, shall.', '<b>الـ grammar:</b> كلمة band معاها is في أمريكا و are في بريطانيا.'],
          ['Noah Webster wrote the American dictionary. Rhotic = the r is pronounced.', 'صاحب القاموس الأمريكي Noah Webster. وكلمة rhotic يعني الـ r بتتنطق.'],
          ['American versus British was <b>never asked</b> in the papers we have: read it once.', 'الأمريكي والبريطاني <b>مجاش</b> في الورق اللي معانا، فاقراه مرة.']], true),
        fig('en-article-ear', 'You see a letter, you hear a sound', 'بتشوف حرف، وبتسمع صوت'),
        page(html`<${LT} n=${5} /><${H2}>${t('One keyword for each word', 'كلمة مفتاح لكل كلمة')}</${H2}>
          <${G} cols="0.95fr 1.1fr 0.95fr 1.1fr" ltr=${true} rows=${[
            ['accept', 'agree', 'except', 'not included'], ['adapt', 'change', 'adopt', 'make your own'], ['bare', 'not covered', 'bear', 'carry, tolerate'], ['burglary', 'illegal entry', 'robbery', 'by force'], ['cache', 'hidden supply', 'cachet', 'prestige'], ['cite', 'quote', 'site', 'location'],
            ['compl<b>e</b>ment', 'completes', 'compl<b>i</b>ment', 'praise'], ['discreet', 'tactful', 'discrete', 'separate'], ['e.g.', 'for example', 'i.e.', 'that is']]} />
          <${Hand}>${t('praise has an i, like compliment (our trick)', 'كلمة praise فيها i زي compliment (حيلة مننا)')}</${Hand}>`),
        page(html`<${LT} n=${5} /><${H2}>${t('The second half', 'النص التاني')}</${H2}>
          <${G} cols="0.95fr 1.1fr 0.95fr 1.1fr" ltr=${true} rows=${[
            ['imply', 'the speaker suggests', 'infer', 'the listener concludes'], ['heal', 'restore to health', 'heel', 'back of the foot'], ['lessen', 'decrease', 'lesson', 'something learned'], ['manner', 'a behavior', 'manor', 'a palatial house'], ['morning', 'start of the day', 'mourning', 'sorrow'], ['raise', 'lift up', 'raze', 'take down'],
            ['reign', 'be in power', 'rein', 'horse strap'], ['review', 'criticism', 'revue', 'variety show'], ['stair', 'a step', 'stare', 'gaze intently']]} />`),
        page(html`<${LT} n=${5} /><${H2}>${t('Compare to, compare with, and friends', 'وصّل المعنى بالكلمة')}</${H2}>
          <${Match} id="l5m" left=${['compare to', 'compare with', 'sight', 'cachet', 'raze', 'rein', 'infer']}
            right=${L([['a strap to control horses', 'لجام الحصان'], ['an opinion about a likeness', 'رأي شخصي في وجه شبه'], ['the listener concludes', 'السامع بيستنتج'], ['the ability to see', 'القدرة على الرؤية'], ['fair facts, can be verified', 'حقايق محايدة تتراجع'], ['to take down', 'يهدّ'], ['prestige, distinction', 'هيبة وتميّز']])} answer=${[1, 4, 3, 6, 5, 0, 2]} />
          <${Grow} />
          ${p('The wrong choices are the <b>partners</b> of the same family, so learn each family together.', 'الاختيارات الغلط بتبقى <b>من نفس العيلة</b>، فاحفظ كل عيلة مع بعضها.')}`),
        page(html`${real('Real questions · the article', 'أسئلة حقيقية · الأداة')}<${H2}>${t('Say the next word aloud', 'انطق الكلمة اللي بعدها')}</${H2}>
          ${deck('j', [/honest man/, /nice cat/, /They are -+ engineers/, /architect; quite/])}
          <${Hand}>${t('in all three finals', 'جم في التلات فاينلات')}</${Hand}>`),
        page(html`${real('Real questions · the meaning', 'أسئلة حقيقية · المعنى')}<${H2}>${t('Meaning to word, word to meaning', 'من المعنى للكلمة، والعكس')}</${H2}>
          ${deck('k', [/if you watched that movie/, /polite expression to praise/, /theatrical entertainment/, /refers to the ability to see/, /illegal entry of a place/, /Except refers to/, /Sight refers to the ability/, /The term e\.g\. means/])}
          <${Hand}>${t('you write a review, you watch a revue', 'الـ review بتكتبه، والـ revue بتتفرج عليه')}</${Hand}>`),

        // THE READING UNITS
        page(html`${real('10 to 15 marks when it comes', 'من 10 لـ 15 درجة لما ييجي')}
          <${H2}>${t('True or false: catch the swapped word', 'صح وغلط: امسك الكلمة المتبدلة')}</${H2}>
          <${G} cols="1fr 1.2fr" head=${true} ltr=${true} rows=${[['The book says', 'The exam prints'], ['can replace people', '<b>cannot</b> replace people'], ['high, enormous speeds', '<b>low</b> speeds'], ['nothing unless a person tells it', 'any data <b>even if</b> ...'], ['only three decisions', '<b>any</b> type of decision'], ['not a single-purpose machine', '<b>is</b> a single-purpose machine']]} />
          <${Meth} title=${t('The plan', 'الخطة')} items=${L([
            ['Circle: not, cannot, all, only, any, even if, unless, by itself.', 'حط دايرة على الكلمات الصغيرة: زي not و any و even if و unless.'],
            ['Say the book sentence. Same meaning? True.', 'قول جملة الكتاب. نفس المعنى؟ يبقى صح.'],
            ['Read <b>unless</b> as "if not".', 'اقرا <b>unless</b> على إنها "لو مش".'],
            ['Do not know? 16 of the 25 in the two finals were True ‡.', 'مش عارف؟ 16 من 25 في الفاينلين كانوا صح ‡.']])} />`, t('The reading units', 'وحدات القراءة')),

        // Lecture 6
        know(6, ['Unit 1: the most asked text', 'الوحدة 1: أكتر نص بييجي منه'], [
          ['A machine with an <b>intricate network of electronic circuits</b>: switches or magnetized cores.', 'آلة فيها <b>شبكة معقدة من الدواير الإلكترونية</b>، بمفاتيح أو cores ممغنطة.'],
          ['Two states only: on or off, magnetized or demagnetized.', 'حالتين بس: شغال أو مقفول، ممغنط أو لأ.'],
          ['It accepts <b>instructions</b> (a program) and <b>characters</b> (data), and keeps them in <b>memory</b>.', 'بياخد <b>instructions</b> (يعني program) و <b>characters</b> (يعني data)، وبيحفظهم في الـ <b>memory</b>.'],
          ['<b>Three capabilities:</b> arithmetic, communicating with the user, making decisions.', '<b>تلات قدرات:</b> حساب، وتواصل مع المستخدم، واتخاذ قرارات.'],
          ['<b>Three decisions:</b> less than, equal, greater than. Nothing else.', '<b>تلات قرارات:</b> أصغر، ويساوي، وأكبر. ومفيش غيرهم.'],
          ['Input: cards, tape, disks, terminals. Output: printer, CRT screen.', 'الإدخال: كروت وشرايط وديسكات و terminals. والإخراج: طابعة وشاشة CRT.'],
          ['It never tires, and does dull, routine tasks. But <b>no originality</b> and <b>no value judgments</b>.', 'مبيتعبش وبيعمل الشغل الممل. بس <b>مفيش ابتكار</b> و <b>مفيش حكم على القيمة</b>.']], true),
        fig('en-decide', 'Three decisions, no more', 'تلات قرارات وبس'),
        page(html`${real('Finals 2023/24 and 2022/23 · Unit 1', 'فاينل 2023/24 و 2022/23 · الوحدة 1')}<${H2}>${t('Seven statements, one text', 'سبع جمل من نص واحد')}</${H2}>
          <${TFq} id="tf1" items=${[
            tf(/Exam.*store or handle any data even if it hasn/, 'Nothing works unless a person gives it information.', 'من غير معلومات مبيعملش حاجة.'),
            tf(/All computers accept and process information/, 'Instructions = program, characters = data.', 'التعليمات program، والحروف data.'),
            tf(/Computers can work endlessly without/, 'Only a breakdown stops it.', 'العطل بس اللي بيوقفه.'),
            tf(/Not all computers can perform arithmetic operations\./, 'Arithmetic is the first basic capability.', 'الحساب أول قدرة أساسية.')]} />`),
        page(html`${real('Finals 2023/24 and 2022/23 · Unit 1', 'فاينل 2023/24 و 2022/23 · الوحدة 1')}<${H2}>${t('One word turned it over', 'كلمة واحدة قلبتها')}</${H2}>
          <${TFq} id="tf2" items=${[
            tf(/A computer can replace people in dull/, 'The book sentence, word for word.', 'جملة الكتاب بالنص.'),
            tf(/A computer cannot replace people in dull/, 'The exam changed can to cannot.', 'الامتحان بدّل can بكلمة cannot.'),
            tf(/Not all computers can perform arithmetic operations, make/, 'These are the three basic capabilities.', 'دول هما القدرات التلاتة.')]} />
          ${p('The text says "<b>most</b> computers, whether large or small", yet the book exercise says every computer has circuits for arithmetic. So the expected answer is False.', 'النص بيقول <b>most</b> computers، بس تمرين الكتاب بيقول إن كل كمبيوتر فيه دواير للحساب. فالإجابة المتوقعة غلط.')}`),

        // Lecture 7
        know(7, ['Unit 2: who, when, what', 'الوحدة 2: مين وإمتى وإيه'], [
          ['Fingers, then the <b>abacus</b>. <b>Napier</b>: multiplying, slide rule. <b>Briggs</b>: logarithm tables.', 'الصوابع، وبعدها الـ <b>abacus</b>. و <b>Napier</b> للضرب والـ slide rule، و <b>Briggs</b> لجداول اللوغاريتمات.'],
          ['<b>Newton</b> and <b>Leibnitz</b>: calculus, each one independently.', 'الـ calculus اخترعه <b>Newton</b> و <b>Leibnitz</b>، كل واحد لوحده.'],
          ['<b>1820</b> first real calculating machine. <b>1830</b> Babbage, The Analytical Engine, never finished.', 'سنة <b>1820</b> أول آلة حساب حقيقية. وسنة <b>1830</b> صمم Babbage آلته ومكملهاش.'],
          ['<b>1930</b> Bush, first analog. <b>1944</b> Mark I (Aiken, IBM), first digital.', 'سنة <b>1930</b> أول analog بتاع Bush. وسنة <b>1944</b> أول digital واسمه Mark I.'],
          ['<b>1946</b> ENIAC (Eckert, Mauchly), first digital with vacuum tubes. <b>1947</b> von Neumann, instructions in memory.', 'سنة <b>1946</b> جه ENIAC بالـ vacuum tubes. وسنة <b>1947</b> فكرة von Neumann: التعليمات جوه الـ memory.'],
          ['Generations: vacuum tubes (1950), <b>transistors</b> (1960), integrated circuits (1965), then microminiaturization.', 'الأجيال: صمامات (1950)، و <b>transistors</b> (1960)، ودواير متكاملة (1965)، وبعدها التصغير الدقيق.'],
          ['Every generation: <b>smaller, faster, more dependable</b>.', 'كل جيل <b>أصغر وأسرع ويُعتمد عليه أكتر</b>.']], true),
        fig('en-generations', 'Four generations', 'الأجيال الأربعة'),
        page(html`<${LT} n=${7} /><${H2}>${t('The matching that has not come yet', 'التوصيل اللي لسه مجاش')}</${H2}>
          ${p('Book exercise, Unit 2. Final 2022/23 took the matching of Unit 4, so be ready for this one.', 'تمرين الكتاب في الوحدة 2. فاينل 2022/23 جاب توصيل الوحدة 4، فجهّز ده كمان.')}
          <${Match} id="l7m" left=${['Calculus', 'Analog computer', 'Digital computer', 'Transistors', 'Chip', 'Logarithm tables']}
            right=${['made computers smaller and faster', 'used in mathematics', 'used to help aim guns', 'a branch of mathematics', 'invented by Americans in 1944', 'circuitry of the fourth generation']} answer=${[3, 2, 4, 0, 5, 1]} />`),

        // Lecture 8
        know(8, ['Unit 3: input, processing, output', 'الوحدة 3: إدخال ومعالجة وإخراج'], [
          ['<b>Data</b> = specially prepared pieces of information. Processing = calculations, adding, comparing.', 'الـ <b>data</b> معلومات متجهزة مخصوص. والـ processing حسابات وإضافة ومقارنات.'],
          ['Data moves at <b>enormous</b> speeds through <b>complex circuits</b>.', 'الداتا بتتحرك بسرعات <b>عالية جدًا</b> في <b>دواير معقدة</b>.'],
          ['"All computers have several <b>characteristics</b> in common, regardless of make or <b>design</b>."', 'كل الأجهزة ليها <b>characteristics</b> مشتركة مهما كانت الماركة أو الـ <b>design</b>.'],
          ['Center: computer = processor = <b>CPU</b>. The peripheral devices are attached to it.', 'المركز هو الـ <b>CPU</b> وليه تلات أسامي، والـ peripheral devices متوصلة بيه.'],
          ['<b>Internal</b> memory: while programs run. <b>Secondary</b>: long periods.', 'الـ memory <b>الداخلية</b> والبرنامج شغال، و <b>الثانوية</b> للحفظ الطويل.'],
          ['<b>Not</b> a single-purpose machine: limited instructions, infinite sequences.', '<b>مش</b> آلة لغرض واحد: التعليمات محدودة وترتيبها لا نهائي.'],
          ['Then: expensive, many support personnel. Now: portable, more compact, cheaper.', 'زمان غالية ومحتاجة ناس كتير، ودلوقتي محمولة وأصغر وأرخص.']], true),
        fig('en-u3-hardware', 'Figure 3.1, part by part', 'رسمة 3.1 حتة حتة'),
        page(html`${real('Finals 2023/24 and 2022/23 · Units 2 and 3', 'فاينل 2023/24 و 2022/23 · الوحدة 2 و 3')}
          <${TFq} id="tf3" items=${[
            tf(/moved about at high speeds/, 'The text: at enormous speeds.', 'النص بيقول سرعات هايلة.'),
            tf(/moved about at low speeds/, 'One word changed: high to low.', 'كلمة واحدة اتبدلت: high بقت low.'),
            tf(/Using transistors instead/, 'They made it ten times faster.', 'خلّته أسرع عشر مرات.'),
            tf(/As computers evolved/, 'Each generation: smaller, more dependable.', 'كل جيل أصغر ويُعتمد عليه أكتر.')]} />`),
        page(html`${real('Finals 2023/24 and 2022/23 · Unit 3', 'فاينل 2023/24 و 2022/23 · الوحدة 3')}
          <${TFq} id="tf4" items=${[
            tf(/The processor is the central/, 'It is the centerpiece (CPU).', 'هو قلب الجهاز (الـ CPU).'),
            tf(/Computers today cost less/, 'Portable, more compact, cheaper.', 'محمولة وأصغر وأرخص.'),
            tf(/All information to be processed/, 'Data = specially prepared information.', 'الـ data معلومات متجهزة.'),
            tf(/Memory devices are used/, 'Tapes and disks keep data.', 'الشرايط والديسكات بتحفظ الداتا.'),
            tf(/All computers have several characteristics/, 'The book sentence, word for word.', 'جملة الكتاب بالنص.')]} />`),

        // Lecture 9
        know(9, ['Unit 4: four powers, one limit', 'الوحدة 4: أربع قدرات وحد واحد'], [
          ['Until a program is <b>stored in its memory</b>, a computer "knows" absolutely nothing.', 'لحد ما <b>البرنامج يتخزن في الـ memory</b> الكمبيوتر ميعرفش أي حاجة.'],
          ['<b>1. Repetitive operations</b>: never bored, tired or careless.', '<b>أولًا التكرار</b>: من غير زهق ولا تعب ولا إهمال.'],
          ['<b>2. Speed.</b> Input-output is slower: mechanical motion.', '<b>ثانيًا السرعة.</b> والإدخال والإخراج أبطأ عشان فيهم حركة ميكانيكية.'],
          ['<b>3. Accuracy</b>: the programmer sets the level. Failures: mostly human error.', '<b>ثالثًا الدقة</b>: المبرمج بيحدد مستواها. وأغلب الأعطال غلطة إنسان.'],
          ['<b>4. Flexibility</b>: general-purpose; a big problem = many little problems.', '<b>رابعًا المرونة</b>: لأغراض كتير، والمشكلة الكبيرة بتتقسم لصغيرة.'],
          ['<b>5. No intuition</b>: it proceeds only as programmed.', '<b>خامسًا مفيش حدس</b>: بيمشي على البرنامج وبس.'],
          ['<b>Payroll</b>: input, simple arithmetic and decisions, print the cheque, repeat.', '<b>المرتبات</b>: إدخال، وحساب وقرارات، وطباعة الشيك، وتكرار لكل موظف.']], true),
        fig('en-u4-five-points', 'The five points in order', 'الخمس نقط بالترتيب'),
        page(html`${real('Final 2022/23 · Unit 4', 'فاينل 2022/23 · الوحدة 4')}
          <${TFq} id="tf5" items=${[
            tf(/cannot do anything until it has been programmed/, 'No program: it knows nothing.', 'من غير برنامج ميعرفش حاجة.'),
            tf(/repeat the same operation over/, 'Thousands of times, never tired.', 'آلاف المرات من غير تعب.'),
            tf(/think and solve problems by itself/, 'It has no intuition.', 'معندوش حدس.'),
            tf(/single-purpose machine in that/, 'General-purpose computers are flexible.', 'الكمبيوتر مرن ولأغراض كتير.'),
            tf(/usually solves problems by doing/, 'As in the payroll example.', 'زي مثال المرتبات.')]} />`),

        // COMPLETE AND MATCH
        page(html`${real('10 marks in each final', '10 درجات في كل فاينل')}
          <${H2}>${t('Complete: which kind of word?', 'أكمل: محتاج نوع كلمة إيه؟')}</${H2}>
          <${Cmp} id="wf" cols="1.1fr 0.9fr 1.3fr" heads=${L([['Before / after it', 'قبله أو بعده'], ['Kind', 'النوع'], ['Example', 'مثال']])} rows=${[
            ['after "many"', 'plural noun', 'many complications'], ['after "able to"', 'base verb', 'able to differentiate'], ['"quickly and ..."', 'adverb', 'quickly and reliably'],
            ['before a noun', 'adjective', 'repetitive operations'], ['first word + is / are', 'noun', 'Accuracy is ...']].map(r => r.map(b))} />
          <${Meth} title=${t('The plan', 'الخطة')} items=${L([
            ['Name the kind of each word in the box. Sure blanks first.', 'اكتب نوع كل كلمة في الصندوق، وابدأ بالمضمون.'],
            ['Copy the spelling. A capital letter if it opens the sentence.', 'انقل الـ spelling بالظبط، وحرف كبير لو أول الجملة.']])} />`, t('Complete and match', 'أكمل ووصّل')),
        page(html`${real('Final 2024/25 · Question two · 10 marks', 'فاينل 2024/25 · السؤال التاني · 10 درجات')}
          <${Fill} id="f25" words=${['memory', 'feeding', 'circuits', 'characteristics', 'instructions', 'characters', 'different', 'design', 'information', 'computer']} lines=${[
            ['All computers accept and process ', { a: 'information' }, ' in the form of ', { a: 'instructions', alt: 'characters' }, ' and ', { a: 'characters', alt: 'instructions' }, '.'],
            ['The information necessary for solving problems is found in the ', { a: 'memory' }, ' of the computer.'],
            ['There are many ', { a: 'different' }, ' devices used for ', { a: 'feeding' }, ' information into a ', { a: 'computer' }, '.'],
            ['Today\'s computers have more ', { a: 'circuits' }, ' than previous computers.'],
            ['All computers have several ', { a: 'characteristics' }, ' in common, regardless of make or ', { a: 'design' }, '.']]} />`),
        page(html`${real('Final 2023/24 · Question three · 5 × 2', 'فاينل 2023/24 · السؤال التالت · خمسة في درجتين')}
          <${Fill} id="f24" words=${['differentiate', 'complications', 'personnel', 'addition', 'reliably']} lines=${[
            ['Computers can do mathematical operations quickly and ', { a: 'reliably' }, '.'],
            ['There can be many ', { a: 'complications' }, ' involved in setting up a computer in an old building.'],
            ['', { a: 'addition' }, ' and subtraction are two basic mathematical operations.'],
            ['Buyers must be able to ', { a: 'differentiate' }, ' between the advantages and disadvantages of each computer.'],
            ['A computer may require specialized ', { a: 'personnel' }, ' to operate it and all its related equipment.']]} />
          ${p('In sentence 3 write <b>Addition</b> with a capital letter. And personnel (staff) is not personal.', 'في الجملة التالتة اكتب <b>Addition</b> بحرف كبير. وكلمة personnel (موظفين) غير personal.')}`),
        page(html`${real('Fresh variant · ours', 'تدريب جديد · من عندنا')}<${H2}>${t('Same skill, new sentences', 'نفس المهارة بجمل جديدة')}</${H2}>
          <${Fill} id="fv" words=${['additional', 'accurately', 'difference', 'repeat', 'comparison']} lines=${[
            ['Is there a big ', { a: 'difference' }, ' between a file and a folder?'],
            ['The system prints every cheque quickly and ', { a: 'accurately' }, '.'],
            ['A program can ', { a: 'repeat' }, ' the same step a million times.'],
            ['The company paid an ', { a: 'additional' }, ' fee for the printer.'],
            ['The report makes a fair ', { a: 'comparison' }, ' with the results of last year.']]} />
          ${p('Clues: a big + noun; quickly and + adverb; can + base verb; an + a vowel sound; a fair + noun.', 'الدليل: بعد a big اسم، وبعد quickly and ظرف، وبعد can مصدر، وبعد an صوت متحرك، وبعد a fair اسم.')}`),
        page(html`${real('Final 2022/23 · Question three · 5 × 2', 'فاينل 2022/23 · السؤال التالت · خمسة في درجتين')}<${H2}>${t('Match column A with B', 'وصّل العمودين')}</${H2}>
          <${Match} id="m23" left=${['decision-making operations', 'programmer', 'general-purpose computers', 'computer system', 'a computer']}
            right=${['can solve different types of problems', 'all the equipment needed to input, process and output information', 'those which compare numbers', 'has no intuition', 'decides what the program is to be']} answer=${[2, 4, 0, 1, 3]} />
          <${Grow} />
          ${p('<b>Plan:</b> singular or plural first ("has" needs one thing), then the key word. Start with the pair you are sure of.', '<b>الخطة:</b> بص مفرد ولا جمع الأول (كلمة has عايزة حاجة واحدة)، وبعدها الكلمة المفتاح. وابدأ بالمضمون.')}`),

        // THE SHORT WRITTEN QUESTION
        page(html`<${H2}>${t('The 5-mark question', 'سؤال الـ 5 درجات')}</${H2}>
          <${Ans} id="w1" src="Final 2024/25, Question five · 5 marks (also midterm model A · 3 marks)" q="What are the three basic capabilities of most computers?" pts=${[
            ['Most computers, whether large or small, have three basic capabilities.', S('Most computers, whether large or small, have three basic capabilities.')],
            ['<b>Performing arithmetic operations:</b> addition, subtraction, division, multiplication and exponentiation.', S('<b>Performing arithmetic operations:</b> addition, subtraction, division, multiplication and exponentiation.')],
            ['<b>Communicating with the user:</b> information goes in through input devices, results come out through output devices.', S('<b>Communicating with the user:</b> information goes in through input devices, results come out through output devices.')],
            ['<b>Making decisions:</b> is one number less than another, are they equal, is it greater?', S('<b>Making decisions:</b> is one number less than another, are they equal, is it greater?')]]} />
          <${Hand}>${t('three titles alone are not enough for 5 marks (our advice)', 'التلات عناوين لوحدهم مش كفاية لـ 5 درجات (نصيحة مننا)')}</${Hand}>`, t('The short written question', 'السؤال الكتابي القصير')),
        page(html`<${H2}>${t('Its little brother', 'أخوه الصغير')}</${H2}>
          <${Ans} id="w2" src="Midterm 2021/22, model B · 3 marks" q="Mention the decisions that a computer may decide." pts=${[
            ['Is one number less than another?', S('Is one number less than another?')], ['Are two numbers equal?', S('Are two numbers equal?')], ['Is one number greater than another?', S('Is one number greater than another?')]]} />
          <${Box} kind="pencil" title=${t('Fresh variant · ours', 'تدريب جديد · من عندنا')}>
            ${p('A program must print "pass" when the mark is 50 or more. Which decision does it make?', 'برنامج لازم يطبع كلمة pass لو الدرجة 50 أو أكتر. بياخد أنهي قرار؟')}
            <${Reveal} id="w2v">${p('Is the mark <b>less than</b> 50? No: print "pass". A person turned the question into a comparison of numbers.', 'هل الدرجة <b>أصغر من</b> 50؟ لو لأ يطبع pass. إنسان هو اللي حوّل السؤال لمقارنة أرقام.')}</${Reveal}></${Box}>`),

        // TRANSLATION
        page(html`${real('10, 10 and 15 marks', '10 و 10 و 15 درجة')}<${H2}>${t('Translation: the cheapest marks', 'الترجمة: أرخص درجات')}</${H2}>
          <${Stat} items=${[['1', t('mark for each word', 'درجة لكل كلمة')], ['27', t('different words asked so far', 'كلمة مختلفة جم لحد دلوقتي')], ['19', t('of them on pages 124 and 125', 'منهم من صفحة 124 و 125')]]} />
          <${Meth} title=${t('The plan', 'الخطة')} items=${L([
            ['Single words, never sentences. All from pages <b>124 to 129</b>.', 'كلمات منفصلة مش جمل، وكلها من صفحة <b>124 لـ 129</b>.'],
            ['Learn the 27 asked words first, both ways.', 'احفظ الـ 27 كلمة اللي جم الأول، في الاتجاهين.'],
            ['A noun for a noun: <span class="hf-engF-aw">استنتاج</span> is inference, not deduce.', 'الاسم قصاده اسم: كلمة استنتاج هي inference مش deduce.'],
            ['Write abbreviations in full too: CPU, central processing unit.', 'اكتب الاختصار كامل كمان: كلمة CPU هي central processing unit.'],
            ['Number the words, and leave none empty.', 'رقّم الكلمات ومتسيبش ولا واحدة فاضية.']])} />
          ${p('<b>Asked twice:</b> CPU, database, register, tuition, scholarship, privacy policy. <b>Three times:</b> memory card.', '<b>جم مرتين:</b> كلمات CPU و database و register و tuition و scholarship و privacy policy. و <b>تلات مرات</b> كلمة memory card.')}`, t('Translation', 'الترجمة')),
        page(html`${real('Final 2024/25 · Question three', 'فاينل 2024/25 · السؤال التالت')}
          ${p('Say the answer, then tap. Ten words, ten marks.', 'قول الترجمة وبعدين دوس. عشر كلمات بعشر درجات.')}
          <${Flip} id="t25" rows=${[['Database', 'قاعدة البيانات'], ['Memory card', 'بطاقة ذاكرة'], ['Internet Service Provider', 'مزود خدمة الإنترنت'], ['register', 'سجّل، يسجّل (تسجيل)'], ['scholarship', 'منحة (دراسية)'],
            ['رسوم التعليم', 'tuition'], ['الذكاء الاصطناعي', 'artificial intelligence'], ['لغة البرمجة', 'programming language'], ['رابط', 'link'], ['سياسة الخصوصية', 'privacy policy']]} />`),
        page(html`${real('Final 2023/24 · Questions four and five', 'فاينل 2023/24 · السؤال الرابع والخامس')}
          ${p('Three of these came back in Final 2024/25. Find them: memory card, tuition and ...?', 'تلاتة من دول رجعوا في فاينل 2024/25. اتنين هما memory card و tuition، فمين التالت؟')}
          <${Flip} id="t24" rows=${[['Network', 'شبكة'], ['code', 'رموز، شفرة'], ['file', 'ملف'], ['tuition', 'رسوم التعليم'], ['processor', 'معالج'],
            ['وحدة المعالجة المركزية', 'CPU (central processing unit)'], ['بطاقة ذاكرة', 'memory card'], ['استنتاج', 'inference'], ['سياسة الخصوصية', 'privacy policy'], ['تمويل', 'funding']]} />`),
        page(html`${real('Final 2022/23 · Question four', 'فاينل 2022/23 · السؤال الرابع')}
          ${p('Ten words into Arabic.', 'عشر كلمات للعربي.')}
          <${Flip} id="t23" rows=${[['CPU', 'وحدة المعالجة المركزية'], ['RAM', 'ذاكرة الوصول العشوائي'], ['Database', 'قاعدة البيانات'], ['Username', 'اسم المستخدم'], ['Operating system', 'نظام التشغيل'], ['Memory card', 'بطاقة ذاكرة'], ['Forum', 'منتدى'], ['register', 'سجّل، يسجّل (تسجيل)'], ['curriculum', 'منهج'], ['discussion', 'مناقشة']]} />`),
        page(html`${real('Final 2022/23 · Question five', 'فاينل 2022/23 · السؤال الخامس')}
          <${Flip} id="t23b" rows=${[['تخصص', 'specialization, major'], ['تصميم', 'design, layout'], ['حساب', 'account'], ['متصفح', 'browser'], ['منحة دراسية', 'scholarship, grant']]} />
          <${H2}>${t('Do not mix them', 'متلخبطش بينهم')}</${H2}>
          <${G} cols="1fr 1fr" ltr=${true} rows=${[['file ملف', 'folder مجلد'], ['host مضيف', 'server خادم، مزود'], ['download حمّل، نزّل', 'upload رفع'], ['teach علّم، درّس', 'learn تعلّم'], ['class فصل', 'class period حصة'], ['tuition رسوم التعليم', 'cost, fee كلفة']].map(r => r.map(x => { const i = x.search(/[\u0600-\u06ff]/); return '<b>' + x.slice(0, i) + '</b><bdi>' + x.slice(i) + '</bdi>'; }))} />
          ${p('The book prints <span class="hf-engF-aw">طباعة</span> for printer; <span class="hf-engF-aw">طابعة</span> is the right word ‡.', 'الكتاب كاتب طباعة قدام printer، والمظبوط طابعة ‡.')}`),
        page(html`${real('Not asked yet · same pages', 'لسه مجوش · نفس الصفحات')}<${H2}>${t('Twelve good candidates (ours)', '12 كلمة مرشحة (اختيارنا)')}</${H2}>
          <${Flip} id="tn" rows=${[['Software', 'برمجيات'], ['Search engine', 'محرك البحث'], ['Password', 'كلمة السر، كلمة المرور'], ['Folder', 'مجلد'], ['to download', 'حمّل، نزّل (تحميل)'], ['to delete', 'حذف، يحذف (حذف)'],
            ['Student loan', 'قرض دراسي'], ['تحليل', 'analysis'], ['أبحاث', 'research'], ['محاضرة', 'lecture'], ['شروط الخدمة', 'terms of service'], ['جدار ناري', 'firewall']]} />`),

        // PUNCTUATION AND THE PARAGRAPH
        page(html`<${LT} n=${11} /><${H2}>${t('Three periods, four commas', 'تلات قواعد للنقطة وأربعة للفاصلة')}</${H2}>
          <${Kn} items=${L([
            ['<b>Period:</b> ends a statement. Only one after an abbreviation (M.D.). ? and ! replace it.', '<b>النقطة:</b> آخر الجملة الخبرية، ومرة واحدة بس بعد الاختصار، وعلامة الاستفهام أو التعجب بتاخد مكانها.'],
            ['<b>Comma 1, a list:</b> easier, faster, and safer.', '<b>فاصلة 1:</b> بين عناصر القايمة وقبل and الأخيرة.'],
            ['<b>Comma 2, two adjectives</b> that can change places: a strong, healthy man.', '<b>فاصلة 2:</b> بين صفتين ينفع نبدّل مكانهم.'],
            ['<b>Comma 3, two full clauses</b> with and, or, but. Short ones may skip it.', '<b>فاصلة 3:</b> قبل and أو or أو but بين جملتين كاملتين.'],
            ['<b>Comma 4, an extra detail:</b> on both sides. Cats, unlike dogs, do not respect their masters.', '<b>فاصلة 4:</b> على ناحيتين التفصيلة الزيادة.'],])} />
          ${p('Never a question of its own in the papers we have, but the paragraph lives on it.', 'مجتش سؤال لوحدها في الورق اللي معانا، بس الفقرة كلها ماشية عليها.')}`, t('Punctuation and paragraph', 'الترقيم والفقرة')),
        page(html`<${LT} n=${11} /><${H2}>${t('Correct as written? T or F', 'مكتوبة صح؟')}</${H2}>
          <${TFq} id="tfp" items=${[
            ['This is Alice Smith, M.D..', false, 'One period after an abbreviation.', 'نقطة واحدة بعد الاختصار.'],
            ['He walked all the way home, and he shut the door.', true, 'Two full clauses: comma before and.', 'جملتين كاملتين، ففاصلة قبل and.'],
            ['We stayed at an expensive, summer resort.', false, 'They cannot change places: no comma.', 'مينفعش يتبدلوا، يبقى من غير فاصلة.'],
            ['We borrowed twenty - three sheets of paper.', false, 'No spaces around a hyphen.', 'مفيش مسافات حوالين الـ hyphen.']].map(x => [x[0], S(x[0]), x[1], x[2], x[3]])} />
          <${Ex} items=${['I detest liars <b>like you</b>; ... = you are a liar.', 'I detest liars<b>, like you;</b> ... = we both detest liars.']} />`),
        page(html`${real('10 or 15 marks', '10 أو 15 درجة')}<${H2}>${t('The paragraph: put it in order', 'الفقرة: رتّبها')}</${H2}>
          <${Order} id="po" steps=${[['Topic sentence + opinion', 'جملة افتتاحية ومعاها رأيك'], ['First, a point + example', 'أول نقطة ومثال'], ['Second, a point + example', 'تاني نقطة ومثال'], ['However, the limits', 'كلمة However والعيوب'], ['In conclusion, opinion', 'الختام ورأيك']]} mix=${[3, 0, 2, 4, 1]} />
          ${p('<b>Length ‡:</b> ten lines, about 150 words. Fifteen lines, 200 or more.', '<b>الطول ‡:</b> عشر سطور يعني حوالي 150 كلمة، و 15 سطر يعني 200 أو أكتر.')}`),
        page(html`<${H2}>${t('Ten lines, ten marks', 'عشر سطور بعشر درجات')}</${H2}>
          <${Ans} id="g24" src="Final 2023/24, Question six · 10 marks" q="Discuss in not less than ten lines: &quot;Computers made our life easier, faster, and safer&quot;." pts=${[
            'Computers have changed almost every part of our life, and I agree with this statement.',
            '<b>First,</b> life is easier: they remove many of the routine and boring tasks.',
            '<b>Second,</b> it is faster: an e-mail arrives in seconds, while a letter needed days.',
            '<b>Third,</b> it is safer: they help to control aircraft navigation systems.',
            '<b>However,</b> they have no originality, and a wrong program can cause mistakes.',
            '<b>In conclusion,</b> computers are a great help, but we should use them carefully.'].map(x => [x, S(x)])} />
          ${p('The skeleton only: add an example to each point.', 'ده الهيكل بس: زوّد مثال لكل نقطة.')}`),
        page(html`${real('Final 2024/25 · Question four · 15 marks', 'فاينل 2024/25 · السؤال الرابع · 15 درجة')}<${H2}>${t('The AI statement holds six points', 'عبارة الـ AI فيها ست نقط')}</${H2}>
          <div className="hf-engF-ask hf-in" dir="ltr"><p className="q">${T('"Artificial intelligence (AI) is a technology that enables computers and machines to simulate human <b>learning</b>, <b>comprehension</b>, <b>problem solving</b>, <b>decision making</b>, <b>creativity</b> and <b>autonomy</b>."')}</p></div>
          <${G} cols="1fr 1.35fr" ltr=${true} rows=${[['learning', 'finds patterns in examples'], ['comprehension', 'translates, answers questions'], ['problem solving', 'the fastest road for a driver'], ['decision making', 'discovers fraud in a bank'], ['creativity', 'writes, draws, composes'], ['autonomy', 'a self-driving car']]} />
          ${p('Not less than 15 lines. The limit hides in the statement itself: to <b>simulate</b> is not to be.', 'مش أقل من 15 سطر. والعيب مستخبي في العبارة نفسها: كلمة <b>simulate</b> يعني يقلّد، مش يبقى زيه.')}`),
        page(html`<${H2}>${t('From six words to a paragraph', 'من ست كلمات لفقرة')}</${H2}>
          <${Ans} id="g25" src="Final 2024/25, Question four · 15 marks" q="The AI statement, one sentence at a time." pts=${[
            'AI enables machines to simulate abilities that belonged only to human beings.',
            '<b>First,</b> an AI program learns: it finds the patterns in many examples.',
            '<b>Second,</b> machines can translate a text and answer questions about it.',
            '<b>Moreover,</b> AI helps doctors to read medical images.',
            '<b>In addition,</b> it can write a text, draw a picture, or compose music.',
            '<b>However,</b> a machine does not feel or think as we do.',
            '<b>In my opinion,</b> AI is a powerful tool, not a replacement for the human mind.'].map(x => [x, S(x)])} />
          <${Go} to=${{ mode: 'read', lec: 11, anchor: null }}>${t('Three full model paragraphs', 'تلات فقرات نموذجية كاملة')}</${Go}>`),
        page(html`<${H2}>${t('Six sentences for any topic', 'ست جمل لأي موضوع')}</${H2}>
          ${p('Built from the reading units. They fit computers, robots, AI and the Internet.', 'متاخدين من وحدات القراءة، وينفعوا مع الكمبيوتر والروبوت والـ AI والإنترنت.')}
          <${Ex} items=${['It can replace people in <b>dull, routine tasks</b>.', 'It never becomes <b>bored, tired, or careless</b>.', 'It processes information <b>at extremely rapid rates</b>.', 'It has <b>no originality</b> and <b>no intuition</b>.', 'It cannot do anything <b>unless a person tells it</b> what to do.', 'Most failures are due to <b>human error</b>.']} />
          <${Two} a=${L([['For', 'مع'], ['The first three', 'أول تلاتة']])} b=${L([['Against', 'ضد'], ['The last three, after However', 'آخر تلاتة، بعد However']])} />
          ${watch('Agreement marks are lost here: computers <b>make</b>, a computer <b>makes</b>. And <b>information</b> takes no s ‡.', 'هنا بتضيع درجات القواعد: مع computers الفعل <b>make</b>، ومع a computer الفعل <b>makes</b>. وكلمة <b>information</b> مبتاخدش s ‡.')}`),

        // SHOWDOWNS
        page(html`<${Fireside} sub=${t('Lecture 3 meets Lecture 4', 'محاضرة 3 قابلت محاضرة 4')} />
          <${Chat} names=${L([['Rule 1', 'القاعدة 1'], ['Rule 8', 'القاعدة 8']])} lines=${[
            [0, t('See <b>of</b>? Look before it.', 'شفت <b>of</b>؟ بص قبلها.')], [1, t('See <b>of</b>? Look after it.', 'شفت <b>of</b>؟ بص بعدها.')],
            [0, t('The <b>price</b> of these jeans is reasonable.', 'السعر مفرد، مهما كان عدد الجينز.')], [1, t('Some of the <b>pies</b> are missing.', 'لو جزء من فطاير كتير يبقى جمع.')],
            [0, t('My word is a thing: price, quality, pair, one.', 'أنا كلمتي حاجة بذاتها: سعر أو جودة أو واحد.')], [1, t('Mine is a portion: some, all, a lot, half.', 'وأنا كلمتي جزء من حاجة: شوية أو نص أو كتير.')],
            [0, t('So the word before of decides who works.', 'يبقى الكلمة اللي قبل of بتقول مين فينا يشتغل.')], [1, t('Exactly. Thing: you. Portion: me.', 'بالظبط. حاجة يبقى إنت، وجزء يبقى أنا.')]]} />`, t('Showdowns', 'مواجهات')),
        page(html`<${Fireside} sub=${t('Unit 1 meets Unit 4', 'الوحدة 1 قابلت الوحدة 4')} />
          <${Chat} names=${L([['Decision', 'القرار'], ['Intuition', 'الحدس']])} lines=${[
            [0, t('A computer <b>makes decisions</b>. So it thinks.', 'الكمبيوتر <b>بياخد قرارات</b>، يبقى بيفكر.')], [1, t('Which decisions?', 'قرارات إيه؟')],
            [0, t('Less than, equal, greater than.', 'أصغر، ويساوي، وأكبر.')], [1, t('That is comparing numbers. Not me.', 'دي مقارنة أرقام. مش أنا.')],
            [0, t('It makes thousands, never tired.', 'بياخد آلاف منها من غير تعب.')], [1, t('Only as it was <b>programmed</b> to.', 'بس زي ما <b>اتبرمج</b>.')],
            [0, t('So "it can think by itself"?', 'طب وجملة إنه بيفكر لوحده؟')], [1, t('<b>False</b>. Final 2022/23.', '<b>غلط</b>. جت في فاينل 2022/23.')]]} />`),
        page(html`<${H2}>${t('Who am I?', 'أنا مين؟')}</${H2}>${p('Seven voices from the whole course.', 'سبع أصوات من المادة كلها.')}
          <${Match} id="who" left=${['Adverb', 'Reflexive pronoun', 'Rule 7', 'Burglary', 'Babbage', 'CPU', 'However']}
            right=${L([['I enter where I should not', 'بدخل مكان مش بتاعي عشان أسرق'], ['Remove me and the sentence breaks', 'لو شلتني الجملة تتكسر'], ['I am the center, others are attached to me', 'أنا المركز والباقي متوصل بيا'], ['I describe verbs and adjectives', 'بوصف أفعال وصفات'], ['I bring the opposite idea', 'بجيب الفكرة العكس'], ['Fifty miles is one thing to me', 'خمسين ميل عندي حاجة واحدة'], ['I never finished my engine', 'عمري ما خلّصت آلتي']])} answer=${[3, 1, 5, 0, 6, 2, 4]} />`),

        // EXAM CORNER
        page(html`${real('Midterm 2021/22 · model A', 'ميدتيرم 2021/22 · نموذج A')}<${H2}>${t('Exam corner: eight choices', 'ركن الامتحان: تمن اختيارات')}</${H2}>
          ${deck('n', [/John and Mary/, /Ten tons/, /Nobody\.+ calm/, /The poor/, /The boss, as well as/, /That ladybug/, /Bread and butter/, /which one of the three/])}`, t('The exam corner', 'ركن الامتحان')),
        page(html`${real('Midterm 2021/22 · model B', 'ميدتيرم 2021/22 · نموذج B')}<${H2}>${t('Exam corner: eight more', 'ركن الامتحان: تمانية كمان')}</${H2}>
          ${deck('o', [/Some of the students/, /The employees, as well as/, /Politics/, /Four years/, /theirs \| him/, /Each and every/, /This pair of slippers/, /Some of this book/])}`),
        page(html`${real('Midterm 2021/22 · true or false', 'ميدتيرم 2021/22 · صح وغلط')}<${H2}>${t('Exam corner: Unit 1 again', 'ركن الامتحان: الوحدة 1 تاني')}</${H2}>
          ${deck('q', [/Switches are like the core/, /information necessary for solving/, /any type of decision/, /Addition and subtraction are two basic arithmetic/, /many different devices used for feeding/, /Computers cannot work endlessly/, /still be useful machines/])}
          ${p('Their sentences are the ones that finals reuse. Two of these seven came back as blanks in Final 2024/25.', 'الفاينل بيرجع يستخدم نفس الجمل. اتنين من السبعة دول رجعوا "أكمل" في فاينل 2024/25.')}`),

        // THE MOCK FINAL (ours)
        page(html`<${H2}>${t('Mock final: two hours, 60 marks', 'فاينل تجريبي: ساعتين و 60 درجة')}</${H2}>
          ${p('<b>Our paper, not a real one.</b> It mixes every question type of the three finals, with new questions.', '<b>ورقة من عندنا، مش امتحان حقيقي.</b> فيها كل أنواع الأسئلة اللي جت في التلات فاينلات، بأسئلة جديدة.')}
          <div className="hf-engF-plan hf-in">${[
            ['20', 'Question one: 20 choices', 'السؤال الأول: 20 اختيار'], ['10', 'Question two: ten true or false', 'السؤال التاني: عشر جمل صح وغلط'], ['5', 'Question three: complete, five words', 'السؤال التالت: أكمل بخمس كلمات'],
            ['5', 'Question four: one short answer', 'السؤال الرابع: إجابة قصيرة'], ['10', 'Question five: translate ten words', 'السؤال الخامس: ترجم عشر كلمات'], ['10', 'Question six: a paragraph, ten lines', 'السؤال السادس: فقرة عشر سطور']
          ].map((x, i) => html`<div key=${i}><b className="m">${x[0]}</b><p>${T(x[A ? 2 : 1])}</p></div>`)}</div>
          <${Box} kind="pencil">${p('Take paper and set a clock. Tap a choice on each page, but press <b>Check</b> only at the end.', 'هات ورقة واظبط الساعة. اختار إجابتك في كل صفحة، بس متدوسش <b>صحّح</b> غير في الآخر.')}</${Box}>`, t('The mock final', 'الفاينل التجريبي')),
        ...[0, 5, 10, 15].map(k => page(html`${real('Mock · Question one · ' + (k + 1) + ' to ' + (k + 5), 'تجريبي · السؤال الأول · من ' + (k + 1) + ' لـ ' + (k + 5))}
          <${Pk} id=${'mk' + k} from=${k + 1} items=${MOCK1.slice(k, k + 5)} />`)),
        ...[0, 5].map(k => page(html`${real('Mock · Question two · true or false', 'تجريبي · السؤال التاني · صح وغلط')}
          <${TFq} id=${'mt' + k} items=${MOCK2.slice(k, k + 5)} />`)),
        page(html`${real('Mock · Question three · 5 marks', 'تجريبي · السؤال التالت · 5 درجات')}
          <${Fill} id="m3" words=${['reliable', 'program', 'limitations', 'chip', 'peripheral']} lines=${[
            ['A computer knows nothing until a ', { a: 'program' }, ' is prepared and stored in its memory.'],
            ['Card readers and keyboards are ', { a: 'peripheral' }, ' devices attached to the CPU.'],
            ['As many as 1000 tiny circuits now fit onto a single ', { a: 'chip' }, '.'],
            ['To understand a computer we must recognize its capabilities and its ', { a: 'limitations' }, '.'],
            ['Computers are fast and ', { a: 'reliable' }, ' machines.']]} />`),
        page(html`${real('Mock · Question four · 5 marks', 'تجريبي · السؤال الرابع · 5 درجات')}
          <${Ans} id="m4" src="Our question" q="What can a computer decide? Mention two things that it cannot do." pts=${[
            'It can only decide three things: is one number less than another,', 'are two numbers equal,', 'and is one number greater than another.', 'It has no originality: it works according to the instructions given to it.', 'It cannot exercise any value judgments.'].map(x => [x, S(x)])} />
          ${p('One mark for each line (our marking).', 'درجة لكل سطر (تقسيم من عندنا).')}`),
        page(html`${real('Mock · Question five · 10 marks', 'تجريبي · السؤال الخامس · 10 درجات')}
          ${p('Write all ten first, then uncover.', 'اكتب العشرة الأول، وبعدين اكشف.')}
          <${Flip} id="m5" rows=${[['Server', 'مزود، خادم'], ['Comment', 'تعليق'], ['Website', 'موقع إنترنت'], ['to activate', 'فعّل، يفعّل (تفعيل)'], ['Financial aid', 'مساعدات مالية'],
            ['بريد إلكتروني', 'e-mail'], ['دردشة', 'chat'], ['كلية', 'college, academy'], ['اختبار', 'test'], ['قاموس', 'dictionary']]} />`),
        page(html`${real('Mock · Question six · 10 marks', 'تجريبي · السؤال السادس · 10 درجات')}
          <${Ans} id="m6" src="Our statement" q="Discuss in not less than ten lines: &quot;Robots will make our work safer&quot;." pts=${[
            ['<b>Key words:</b> robots, work, safer.', 'الكلمات المهمة: الروبوت، والشغل، والأمان.'],
            ['<b>First:</b> dangerous jobs (fire, heavy metal).', 'أول نقطة: الشغل الخطر زي الحرايق والحديد التقيل.'],
            ['<b>Second:</b> never tired or careless, so fewer mistakes.', 'تاني نقطة: مبيتعبش ولا بيهمل، فالغلط أقل.'],
            ['<b>Third:</b> watching the factory day and night.', 'تالت نقطة: بيراقب المصنع ليل ونهار.'],
            ['<b>However:</b> no intuition; a wrong program is dangerous.', 'بعد However: معندوش حدس، والبرنامج الغلط خطر.'],
            ['<b>Conclusion:</b> a careful human and a reliable robot.', 'الختام: إنسان واخد باله ومعاه روبوت يُعتمد عليه.']]} />
          <${Hand}>${t('that is a plan: now write it, then turn the page', 'دي الخطة: اكتبها إنت، وبعدين اقلب الصفحة')}</${Hand}>`),
        page(html`<${H2}>${t('One good answer (' + ROBOT.replace(/<[^>]+>/g, '').split(/\s+/).length + ' words) ‡', 'إجابة كويسة (' + ROBOT.replace(/<[^>]+>/g, '').split(/\s+/).length + ' كلمة) ‡')}</${H2}>
          <p className="hf-engF-para hf-in" dir="ltr" dangerouslySetInnerHTML=${{ __html: ROBOT }}></p>`),
        page(html`<${H2}>${t('Your score', 'درجتك')}</${H2}>
          <${Score} />
          ${p('Add your own marks for Questions three to six (30 marks). Our advice for each hole:', 'زوّد درجاتك إنت في الأسئلة من التالت للسادس (30 درجة). ونصيحتنا لكل نقص:')}
          <${G} cols="1fr 1.5fr" rows=${A ? [['من 1 لـ 6', 'الضمائر: محاضرة 2'], ['من 7 لـ 15', 'الفعل والفاعل: محاضرة 3 و 4'], ['من 16 لـ 20', 'محاضرة 5 و 1'], ['صح وغلط', 'ملخص الوحدات الأربعة'], ['الترجمة', 'صفحات 124 لـ 129']] : [['1 to 6', 'pronouns: Lecture 2'], ['7 to 15', 'agreement: Lectures 3 and 4'], ['16 to 20', 'Lectures 5 and 1'], ['true or false', 'the four units'], ['translation', 'pages 124 to 129']]} />
          <${Dumb} qa=${L([
            [['Will there be a passage I have never seen?', 'No paper we have contains one. The questions use the four units of the book.'], ['هيجيلي قطعة أول مرة أشوفها؟', 'مفيش ولا ورقة معانا فيها كده. الأسئلة من وحدات الكتاب الأربعة.']]])} />`),

        // exam day
        page(html`<${H2}>${t('Exam day: 120 minutes', 'يوم الامتحان: 120 دقيقة')}</${H2}>
          ${p('Our plan, for a paper like Final 2024/25.', 'خطة من عندنا لورقة زي فاينل 2024/25.')}
          <div className="hf-engF-plan hf-in">${[
            ["5'", 'Read it all. Underline the key words of the statement.', 'اقرا الورقة كلها، وحط خط تحت كلمات العبارة.'],
            ["10'", 'Translation, while the words are fresh.', 'الترجمة والكلمات لسه في دماغك.'],
            ["25'", 'The 20 choices, about a minute each.', 'العشرين اختيار، حوالي دقيقة لكل واحد.'],
            ["25'", 'The reading units: complete or true and false, and the short question.', 'وحدات القراءة: أكمل أو صح وغلط، والسؤال القصير.'],
            ["40'", 'The paragraph: plan, write, count the lines.', 'الفقرة: خطة، وكتابة، وعِد السطور.'],
            ["15'", 'Check: verbs with s, commas, capitals, empty answers.', 'راجع: حرف s والفواصل والحروف الكبيرة والفاضي.']
          ].map((x, i) => html`<div key=${i}><b className="m" dir="ltr">${x[0]}</b><p>${T(x[A ? 2 : 1])}</p></div>`)}</div>
          ${watch('Not less than 15 means <b>15 full lines</b>. And read <b>not</b> twice in every true or false.', 'لو قال مش أقل من 15 يبقى <b>15 سطر كاملين</b>. واقرا كلمة <b>not</b> مرتين في الصح والغلط.')}`, t('Exam day', 'يوم الامتحان')),

        page(html`<${Bullets} items=${L([
          ['Noun after the gap: my. Nothing after it: mine.', 'فيه اسم بعد الفراغ يبقى my. مفيش يبقى mine.'],
          ['Before the verb: I, he, they. After a verb or preposition: me, him, them.', 'قبل الفعل فاعل زي I، وبعد الفعل أو حرف الجر مفعول زي me.'],
          ['Before "of" is the subject; with some, all, a lot look after "of".', 'الفاعل قبل of، إلا مع some و all و a lot بص بعدها.'],
          ['or, nor: the closest. and: plural.', 'مع or و nor الأقرب، ومع and جمع.'],
          ['Skip as well as. Here: the subject is after the verb.', 'عدّي as well as. ومع here الفاعل بعد الفعل.'],
          ['Miles, years, dollars: is. News, everybody, one of: singular.', 'المسافة والوقت والفلوس is. وكلمة news و everybody و one of مفرد.'],
          ['A number of, people, few: plural.', 'تعبير a number of وكلمة people وكلمة few جمع.'],
          ['An + vowel sound: an honest man. Plural: no article.', 'أداة an قبل صوت متحرك زي honest، والجمع من غير أداة.'],
          ['Before been: has, have. Before -ing: is, are, was, were.', 'قبل been هات has أو have، وقبل فعل بـ ing هات is أو are.'],
          ['Adverb = adjective + -ly: powerfully.', 'الـ adverb هو الصفة ومعاها ly زي powerfully.']])} />`, t('Bullet points', 'الخلاصة')),
        page(html`<${Bullets} items=${L([
          ['Three capabilities: arithmetic, communicating with the user, making decisions.', 'القدرات: حساب، وتواصل مع المستخدم، وقرارات.'],
          ['Three decisions: less than, equal, greater than.', 'القرارات: أصغر، ويساوي، وأكبر.'],
          ['No originality, no value judgments, no intuition.', 'مفيش ابتكار، ولا حكم على القيمة، ولا حدس.'],
          ['Tubes, transistors, integrated circuits, chips: smaller, faster, more dependable.', 'الأجيال: صمامات، و transistors، ودواير متكاملة، و chips.'],
          ['The CPU is the center; peripheral devices are attached to it.', 'الـ CPU هو المركز، والباقي متوصل بيه.'],
          ['Complete: find the kind of word first.', 'سؤال أكمل: حدد نوع الكلمة الأول.'],
          ['Translation: the 27 asked words, then pages 124 to 129.', 'الترجمة: الـ 27 كلمة اللي جم، وبعدهم صفحة 124 لـ 129.'],
          ['Paragraph: opinion, points with examples, However, conclusion.', 'الفقرة: رأيك، ونقط بأمثلة، وبعدها However، والختام.'],
          ['150 words for ten lines, 200 or more for 15 ‡.', 'الطول: 150 كلمة لعشر سطور، و 200 أو أكتر لـ 15 سطر ‡.']])} />`),

        page(html`<div className="hf-end hf-in"><${H1}>${t('Now go and get your sixty', 'روح بقى هات الستين')}</${H1}>
          <${Hand}>${t('close the book and write the three capabilities from memory', 'اقفل الكتاب واكتب القدرات التلاتة من دماغك')}</${Hand}>
          <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: ALL, only: 'prof', t: Date.now() } }}>${t("All the doctors' questions", 'كل أسئلة الدكاترة')}</${Go}>
          <${Go} to=${{ mode: 'quiz', quizPreset: { lecs: ALL, mock: 40, t: Date.now() } }}>${t('A timed mock final', 'فاينل تجريبي بالوقت')}</${Go}>
          <${Go} to=${{ mode: 'papers' }}>${t('The past papers', 'الامتحانات اللي فاتت')}</${Go}>
          <${Go} to=${{ mode: 'read', lec: 'fin', anchor: null }}>${t('The final summary', 'ملخص الفاينل')}</${Go}>
          <${Talk} who="bug">${X('You read <b>of</b>, <b>not</b> and <b>low</b>? Then I have nowhere to hide.', 'بقيت بتقرا <b>of</b> و <b>not</b> و <b>low</b>؟ كده مفيش مكان أستخبى فيه.')}</${Talk}></div>`, t('The end', 'النهاية'))
      ];
    }
  };
})();
