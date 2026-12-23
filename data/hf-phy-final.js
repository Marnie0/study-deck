// Head First final revision for Physics: Electricity and Magnetism (built on hf.js), English + Egyptian Arabic, same pages in both.
// The whole course in one book, built around what the finals ask: a self-rating, an animated course map, the anatomy of the five
// finals, a hot list counted from them by script, a formula sheet with units, constants and unit traps, the misprints and the disputed
// exam items, every lecture in a few dense pages, all 23 written problems of the finals solved step by step behind buttons with a
// fresh variant of each type, cross-lecture showdowns, an exam corner, an exam-day plan and the bullet points. Every fact comes from
// the lecture notes and the worked answers of the past papers; ‡ marks what is not in the class material or corrects a misprint in it;
// our variants, memory tricks and advice are marked as ours.
(function () {
  const H = window.HF; H.chapters.phy = H.chapters.phy || {};
  const { html } = H.K; const { useState, useEffect } = React; const calm = H.K.calm;
  const useAr = () => H.K.useKit().lang === 'ar';
  const TT = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;
  const T = s => H.K.T(s);
  const tt = (ar, en, a) => ar ? a : en;
  const LR = s => '<bdi dir="ltr">' + s + '</bdi>';

  if (!document.getElementById('hf-css-phyF')) {
    const s = document.createElement('style'); s.id = 'hf-css-phyF';
    s.textContent = `
.hfb{ --phyF-1:#2563EB; --phyF-2:#0E8F62; --phyF-3:#7C3AED; --phyF-4:#C26A06; }
@media (prefers-color-scheme: dark){ :root:not([data-theme="light"]) .hfb{ --phyF-1:#82A8FF; --phyF-2:#55D3A6; --phyF-3:#BC9BF7; --phyF-4:#F5B358; } }
:root[data-theme="dark"] .hfb{ --phyF-1:#82A8FF; --phyF-2:#55D3A6; --phyF-3:#BC9BF7; --phyF-4:#F5B358; }
.hfb .hf-phyF-tag{ align-self:flex-start; display:inline-block; font:700 13px/1 var(--body); text-transform:uppercase; letter-spacing:.05em; color:var(--hf-k); border:1.5px solid var(--hf-k); border-radius:99px; padding:4px 9px; }
.hfb .hf-phyF-src{ font:700 13px/1.2 var(--body); color:var(--graphite); margin:0; }
.hfb .hf-phyF-n{ width:23px; height:23px; border-radius:50%; display:inline-grid; place-items:center; font:800 13px/1 var(--body); color:var(--paper); flex:none; }
.hfb .hf-phyF-g1{ background:var(--phyF-1); } .hfb .hf-phyF-g2{ background:var(--phyF-2); } .hfb .hf-phyF-g3{ background:var(--phyF-3); } .hfb .hf-phyF-g4{ background:var(--phyF-4); }
.hfb .hf-phyF-rd{ display:grid; gap:1px; }
.hfb .hf-phyF-rd .rw{ display:grid; grid-template-columns:24px 1fr auto; gap:7px; align-items:center; padding:1px 0; border-bottom:1px dotted var(--faint); }
.hfb .hf-phyF-rd .nm{ font:600 13.5px/1.2 var(--body); color:var(--ink); }
.hfb .hf-phyF-rd .bt{ display:flex; gap:3px; }
.hfb .hf-phyF-rd .bt button{ font:700 13px/1 var(--body); height:25px; padding:0 7px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-phyF-rd .bt button.k0[aria-pressed="true"]{ background:var(--hf-red); border-color:var(--hf-red); color:var(--paper); }
.hfb .hf-phyF-rd .bt button.k1[aria-pressed="true"]{ background:var(--phyF-4); border-color:var(--phyF-4); color:var(--paper); }
.hfb .hf-phyF-rd .bt button.k2[aria-pressed="true"]{ background:var(--ok); border-color:var(--ok); color:var(--paper); }
.hfb .hf-phyF-how{ display:grid; gap:4px; }
.hfb .hf-phyF-how p{ margin:0; display:grid; grid-template-columns:22px 1fr; gap:7px; font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-phyF-how p > b:first-child{ font:800 15px/1.2 var(--body); color:var(--hf-k); }
.hfb .hf-phyF-map{ position:relative; height:226px; }
.hfb .hf-phyF-map svg{ position:absolute; left:0; top:0; width:100%; height:100%; overflow:visible; }
.hfb .hf-phyF-stop{ position:absolute; transform:translateX(-50%); width:80px; display:flex; flex-direction:column; align-items:center; gap:3px; background:none; border:0; padding:0; cursor:pointer; color:var(--ink); }
.hfb .hf-phyF-stop .hf-phyF-n{ width:31px; height:31px; font-size:14.5px; border:3px solid var(--paper); box-shadow:0 0 0 2px var(--hf-line); transition:transform .25s; }
.hfb .hf-phyF-stop.on .hf-phyF-n{ transform:scale(1.2); box-shadow:0 0 0 3px var(--hf-line); }
.hfb .hf-phyF-stop.on.pulse .hf-phyF-n{ animation:hf-phyF-pulse 1.3s ease-in-out infinite; }
@keyframes hf-phyF-pulse{ 50%{ box-shadow:0 0 0 7px color-mix(in srgb, var(--hf-k) 25%, transparent); } }
.hfb .hf-phyF-stop > span:last-child{ font:600 13px/1.12 var(--body); text-align:center; }
.hfb .hf-phyF-stop.on > span:last-child{ font-weight:800; }
.hfb .hf-phyF-card{ border:2px solid var(--hf-line); border-radius:9px; padding:8px 10px; height:158px; overflow:hidden; background:var(--paper); box-shadow:4px 4px 0 var(--hf-grey2); }
.hfb .hf-phyF-card .hd{ display:flex; align-items:center; gap:7px; margin:0 0 4px; font:800 15px/1.15 var(--body); color:var(--ink); }
.hfb .hf-phyF-card .lb{ font:700 13px/1.2 var(--body); text-transform:uppercase; letter-spacing:.05em; color:var(--graphite); margin:0; }
.hfb .hf-phyF-card .tx{ font-size:14px; line-height:1.33; margin:2px 0 0; color:var(--ink); }
.hfb .hf-phyF-card .pp{ font:700 13px/1.2 var(--body); color:var(--hf-k); margin:4px 0 0; }
.hfb .hf-phyF-tabs{ display:flex; gap:4px; }
.hfb .hf-phyF-tabs button{ flex:1 1 0; min-width:0; min-height:32px; padding:3px 4px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); font:700 13px/1.1 var(--body); cursor:pointer; }
.hfb .hf-phyF-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-phyF-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-phyF-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-phyF-bar{ display:flex; height:30px; border:2px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-phyF-bar span{ display:grid; place-items:center; font:800 13px/1 var(--body); color:var(--paper); border-left:2px solid var(--paper); white-space:nowrap; overflow:hidden; }
.hfb .hf-phyF-bar span:first-child{ border-left:0; }
.hfb .hf-phyF-qs{ display:grid; gap:5px; }
.hfb .hf-phyF-qs > div{ display:grid; grid-template-columns:50px 1fr; gap:8px; align-items:start; border-bottom:1px dotted var(--faint); padding-bottom:4px; }
.hfb .hf-phyF-qs b.q{ font:800 14px/1.2 var(--body); }
.hfb .hf-phyF-qs p{ margin:0; font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-phyF-qs p small{ display:block; font-size:13px; color:var(--graphite); line-height:1.3; }
.hfb .hf-phyF-hot{ display:grid; gap:3px; }
.hfb .hf-phyF-hot > div{ display:grid; grid-template-columns:20px 1fr 112px; gap:6px; align-items:center; }
.hfb .hf-phyF-hot .r{ font:800 13px/1 var(--body); color:var(--graphite); text-align:center; }
.hfb .hf-phyF-hot .nm{ font:600 13.5px/1.25 var(--body); color:var(--ink); }
.hfb .hf-phyF-hot .bx{ display:flex; align-items:center; gap:6px; }
.hfb .hf-phyF-hot .tr{ flex:none; width:60px; height:13px; background:var(--hf-grey2); border-radius:3px; display:flex; overflow:hidden; }
.hfb .hf-phyF-hot .tr i{ display:block; height:100%; background:var(--phyF-1); transform-origin:0 50%; animation:hf-phyF-grow .8s cubic-bezier(.2,.7,.2,1) both; }
@keyframes hf-phyF-grow{ from{ transform:scaleX(0); } }
.hfb .hf-phyF-hot .v{ font:800 13px/1 var(--body); color:var(--ink); }
.hfb .hf-phyF-kn{ display:grid; gap:4px; }
.hfb .hf-phyF-kn p{ margin:0; font-size:14px; line-height:1.31; color:var(--ink); padding:3px 0 3px 9px; border-left:3px solid var(--hf-k); }
.hfb .hf-phyF-kn p b{ font-weight:700; }
.hfb .hf-phyF-stat{ display:grid; grid-template-columns:repeat(3, 1fr); gap:6px; }
.hfb .hf-phyF-stat > div{ border:2px solid var(--hf-line); border-radius:8px; padding:5px 6px; text-align:center; background:var(--paper); }
.hfb .hf-phyF-stat b{ display:block; font:800 22px/1.05 var(--body); color:var(--hf-k); }
.hfb .hf-phyF-stat span{ display:block; font-size:13px; line-height:1.22; color:var(--ink); margin-top:2px; }
.hfb .hf-phyF-meth{ border:2px solid var(--hf-k); border-radius:9px; padding:8px 10px; background:color-mix(in srgb, var(--hf-k) 6%, var(--paper)); }
.hfb .hf-phyF-meth h5{ margin:0 0 4px; font:800 14px/1.1 var(--body); text-transform:uppercase; letter-spacing:.06em; color:var(--hf-k); }
.hfb .hf-phyF-meth ol{ margin:0; padding-left:1.3em; }
.hfb .hf-phyF-meth li{ font-size:14px; line-height:1.34; margin:0 0 4px; color:var(--ink); }
.hfb .hf-phyF-plan{ display:grid; gap:4px; }
.hfb .hf-phyF-plan > div{ display:grid; grid-template-columns:54px 1fr; gap:8px; align-items:center; }
.hfb .hf-phyF-plan b.m{ font:800 17px/1 var(--body); color:var(--hf-k); text-align:center; border:2px solid var(--hf-k); border-radius:7px; padding:5px 0; }
.hfb .hf-phyF-plan p{ margin:0; font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-phyF-m{ display:grid; gap:6px; justify-items:center; padding:6px; background:var(--hf-grey); border-radius:7px; font-size:15.5px; line-height:1.35; color:var(--ink); direction:ltr; text-align:center; }
.hfb .hf-phyF-m > div{ max-width:100%; }
.hfb .hf-phyF-s{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:pF; }
.hfb .hf-phyF-s li{ position:relative; padding-left:26px; counter-increment:pF; font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-phyF-s li::before{ content:counter(pF); position:absolute; left:0; top:0; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-phyF-s li{ padding-left:0; padding-right:26px; font-size:13.5px; line-height:1.5; } .hf-ar .hf-phyF-s li::before{ left:auto; right:0; top:1px; }
.hfb .hf-phyF-l{ display:block; direction:ltr; text-align:left; font-size:15px; line-height:1.3; margin-top:2px; }
.hfb .hf-phyF-ask{ border:2px solid var(--hf-line); border-radius:8px; padding:6px 9px; background:var(--hf-grey); direction:ltr; text-align:left; }
.hfb .hf-phyF-ask .s{ margin:0 0 3px; font:700 12.5px/1.25 var(--body); color:var(--hf-k); }
.hfb .hf-phyF-ask .q{ margin:0; font:600 13.5px/1.3 var(--body); color:var(--ink); }
.hfb .hf-phyF-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-phyF-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; display:flex; align-items:center; }
.hfb .hf-phyF-tb > span.h{ font:800 13.5px/1.2 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-phyF-tb > span.k{ font:700 13.5px/1.22 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-phyF-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); font-size:13px; line-height:1.4; }
.hfb .hf-phyF-cv{ display:grid; grid-template-columns:112px 1fr; border:2px solid var(--hf-line); border-radius:7px; overflow:hidden; }
.hfb .hf-phyF-cv > b{ padding:5px 7px; font:700 13.5px/1.25 var(--body); color:var(--ink); background:var(--hf-grey); border-top:1px solid var(--hf-grey2); display:flex; align-items:center; }
.hfb .hf-phyF-cv > button{ text-align:left; padding:5px 7px; min-height:48px; font:500 13.5px/1.28 var(--body); color:var(--ink); background:var(--paper); border:0; border-top:1px solid var(--hf-grey2); border-left:1px solid var(--hf-grey2); cursor:pointer; }
.hfb .hf-phyF-cv > button.q{ color:var(--hf-hand); font-weight:800; text-align:center; }
.hf-ar .hf-phyF-cv > button{ text-align:right; border-left:0; border-right:1px solid var(--hf-grey2); }
.hf-ar .hf-phyF-cv > button.q{ text-align:center; }
.hfb .hf-phyF-tfq{ display:grid; gap:4px; }
.hfb .hf-phyF-tfq > div{ display:grid; grid-template-columns:1fr auto; gap:6px; align-items:center; padding:3px 0; border-bottom:1px dotted var(--faint); }
.hfb .hf-phyF-tfq .s{ font-size:14px; line-height:1.28; color:var(--ink); }
.hfb .hf-phyF-tfq .s small{ display:block; font:600 13px/1.28 var(--body); color:var(--hf-hand); margin-top:2px; }
.hfb .hf-phyF-tfq .ch{ display:flex; gap:3px; }
.hfb .hf-phyF-tfq .ch button{ font:800 13px/1 var(--body); width:32px; height:30px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-phyF-tfq .ch button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-phyF-tfq > div.ok .s::after{ content:" ✓"; color:var(--ok); font-weight:800; }
.hfb .hf-phyF-tfq > div.no .s::after{ content:" ✗"; color:var(--hf-red); font-weight:800; }
.hfb .hf-phyF-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:7px; background:var(--paper); }
.hfb .hf-phyF-scn{ margin:0; min-height:60px; font:600 14.5px/1.35 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-phyF-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); font-size:14px; line-height:1.55; }
.hfb .hf-phyF-pick{ display:grid; gap:5px; }
.hfb .hf-phyF-pick button{ font:600 15px/1.2 var(--body); min-height:38px; padding:4px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; }
.hfb .hf-phyF-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-phyF-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-phyF-fb{ margin:0; font-size:14px; line-height:1.36; color:var(--ink); min-height:56px; } .hf-ar .hf-phyF-fb{ font-family:"IBM Plex Sans Arabic", var(--body); font-size:13.5px; line-height:1.55; }
.hfb .hf-phyF-calc{ display:grid; gap:5px; }
.hfb .hf-phyF-calc label{ display:grid; grid-template-columns:1fr 92px 58px; gap:7px; align-items:center; font:600 14px/1.25 var(--body); color:var(--ink); }
.hfb .hf-phyF-calc input{ width:100%; box-sizing:border-box; height:34px; font:700 16px/1 var(--body); text-align:center; border-radius:6px; border:1.5px solid var(--hf-line); background:var(--paper); color:var(--ink); padding:0 4px; }
.hfb .hf-phyF-calc label.ok input{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); }
.hfb .hf-phyF-calc label.no input{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-phyF-calc label > i{ font:600 13.5px/1.2 var(--body); font-style:normal; color:var(--graphite); direction:ltr; }
.hfb .hf-phyF-o .hf-opts{ grid-template-columns:1fr 1fr; }
.hfb .hf-phyF-o .hf-mcq .q{ font-size:13.5px; line-height:1.26; }
.hfb .hf-phyF-svg{ direction:ltr; display:block; width:100%; height:auto; }
.hfb .hf-phyF-svg text{ font:500 15px var(--body); fill:var(--ink); } .hfb .hf-phyF-svg text.m{ text-anchor:middle; } .hfb .hf-phyF-svg text.e{ text-anchor:end; } .hfb .hf-phyF-svg text.k{ fill:var(--hf-k); font-weight:700; } .hfb .hf-phyF-svg text.r{ fill:var(--hf-red); font-weight:700; } .hfb .hf-phyF-svg text.i{ font-style:italic; }
.hfb .hf-phyF-w{ fill:none; stroke:var(--ink); stroke-width:1.8; stroke-linejoin:round; }
.hfb .hf-phyF-z{ fill:none; stroke:var(--hf-red); stroke-width:2.2; stroke-linejoin:round; }
.hfb .hf-phyF-c{ fill:none; stroke:var(--hf-k); stroke-width:2.6; }
.hfb .hf-phyF-gp{ fill:var(--paper); }
.hfb .hf-phyF-a{ fill:none; stroke:var(--hf-k); stroke-width:2.6; stroke-linecap:round; stroke-linejoin:round; }
.hfb .hf-phyF-dd{ fill:none; stroke:var(--graphite); stroke-width:1.5; stroke-dasharray:5 4; }
.hfb .hf-phyF-v{ fill:none; stroke:var(--hf-k); stroke-width:3; stroke-linecap:round; stroke-linejoin:round; } .hfb .hf-phyF-v.r{ stroke:var(--hf-red); stroke-width:4; }
.hf-ar .hf-phyF-tag, .hf-ar .hf-phyF-src, .hf-ar .hf-phyF-rd .nm, .hf-ar .hf-phyF-rd .bt button, .hf-ar .hf-phyF-how p, .hf-ar .hf-phyF-stop > span:last-child, .hf-ar .hf-phyF-card .hd, .hf-ar .hf-phyF-card .lb, .hf-ar .hf-phyF-card .tx, .hf-ar .hf-phyF-card .pp, .hf-ar .hf-phyF-tabs button, .hf-ar .hf-phyF-qs p, .hf-ar .hf-phyF-hot .nm, .hf-ar .hf-phyF-kn p, .hf-ar .hf-phyF-stat span, .hf-ar .hf-phyF-tfq .s, .hf-ar .hf-phyF-tfq .ch button, .hf-ar .hf-phyF-meth h5, .hf-ar .hf-phyF-meth li, .hf-ar .hf-phyF-plan p, .hf-ar .hf-phyF-calc label, .hf-ar .hf-phyF-cv > b, .hf-ar .hf-phyF-cv > button{ font-family:"IBM Plex Sans Arabic", var(--body); letter-spacing:0; text-transform:none; }
.hf-ar .hf-phyF-kn p, .hf-ar .hf-phyF-card .tx, .hf-ar .hf-phyF-qs p, .hf-ar .hf-phyF-meth li, .hf-ar .hf-phyF-plan p, .hf-ar .hf-phyF-tfq .s, .hf-ar .hf-phyF-how p{ font-size:13.5px; line-height:1.5; }
.hf-ar .hf-phyF-tfq .s small{ font-family:"Aref Ruqaa", "Caveat", cursive; font-size:15px; line-height:1.4; }
.hf-ar .hf-phyF-kn p{ border-left:0; border-right:3px solid var(--hf-k); padding:2px 9px 2px 0; }
.hf-ar .hf-phyF-meth ol{ padding-left:0; padding-right:1.4em; }
@media (prefers-reduced-motion: reduce){ .hfb .hf-phyF-stop.on.pulse .hf-phyF-n, .hfb .hf-phyF-hot .tr i{ animation:none; } }
`;
    document.head.appendChild(s);
  }

  /* drawings: the long thin plate of a battery is + ; red = resistors and batteries, course colour = capacitors, currents and forces */
  const Res = (x, y, v) => html`<g transform=${`translate(${x} ${y})${v ? ' rotate(90)' : ''}`}><rect x="-20" y="-4" width="40" height="8" className="hf-phyF-gp" /><path d="M-21 0H-20L-16.7 -7L-10 7L-3.3 -7L3.3 7L10 -7L16.7 7L20 0H21" className="hf-phyF-z" /></g>`;
  const Bat = (x, y, plus) => html`<g transform=${`translate(${x} ${y}) rotate(${{ r: 0, d: 90, l: 180, u: 270 }[plus]})`}><rect x="-4" y="-4" width="8" height="8" className="hf-phyF-gp" /><path d="M4 -13V13" stroke="var(--hf-red)" strokeWidth="1.8" /><path d="M-4 -7V7" stroke="var(--hf-red)" strokeWidth="4.6" /></g>`;
  const Cp = (x, y, v) => html`<g transform=${`translate(${x} ${y})${v ? ' rotate(90)' : ''}`}><rect x="-4" y="-5" width="8" height="10" className="hf-phyF-gp" /><path d="M-4.6 -12V12M4.6 -12V12" className="hf-phyF-c" /></g>`;
  const Dot = (x, y) => html`<circle cx=${x} cy=${y} r="3.6" fill="var(--ink)" />`;
  const Arw = (x, y, d) => html`<path d="M-11 0H11M5 -5L11 0L5 5" className="hf-phyF-a" transform=${`translate(${x} ${y}) rotate(${{ r: 0, d: 90, l: 180, u: 270 }[d]})`} />`;
  const tx = (x, y, s, c) => html`<text x=${x} y=${y} className=${c || ''}>${s}</text>`;
  const Wire = d => html`<path d=${d} className="hf-phyF-w" />`;
  const Dash = d => html`<path d=${d} className="hf-phyF-dd" />`;
  const Svg = ({ h, label, children }) => html`<svg className="hf-phyF-svg hf-in" viewBox=${`0 0 328 ${h}`} role="img" aria-label=${label}>${children}</svg>`;
  const Vec = (x, y, dx, dy, c) => { const a = Math.atan2(dy, dx), h = Math.min(10, Math.hypot(dx, dy) * .55), X = x + dx, Y = y + dy, p = b => `${(X - h * Math.cos(a + b)).toFixed(1)} ${(Y - h * Math.sin(a + b)).toFixed(1)}`; return html`<path d=${`M${x} ${y}L${X} ${Y}M${p(.5)}L${X} ${Y}L${p(-.5)}`} className=${'hf-phyF-v ' + (c || '')} />`; };
  const Chg = (x, y, s, r = 9) => html`<g><circle cx=${x} cy=${y} r=${r} fill="var(--paper)" stroke=${s > 0 ? 'var(--hf-red)' : 'var(--hf-k)'} strokeWidth="2.2" /><path d=${`M${x - r * .5} ${y}h${r}` + (s > 0 ? `M${x} ${y - r * .5}v${r}` : '')} stroke="var(--ink)" strokeWidth="1.8" /></g>`;
  const Am = (x, y) => html`<g transform=${`translate(${x} ${y})`}><circle r="14" fill="var(--paper)" stroke="var(--hf-red)" strokeWidth="1.8" /><text x="0" y="5" className="m r">A</text></g>`;
  const pm = (x, y, x2, y2) => html`<g>${tx(x, y, '+', 'm r')}${tx(x2, y2, '−', 'm r')}</g>`;
  // three horizontal branches between a left node and a right node: the ammeter problem
  const Ammeter = (r1, v1, r2, r3) => html`<${Svg} h=${142} label=${`Three horizontal branches: ${r1} and a ${v1} cell on top, ${r2} and an ammeter in the middle, ${r3} and the unknown emf at the bottom; the positive plates face left`}>
    ${Wire('M50 28H296V116H50ZM50 72H296')}${Res(116, 28)}${tx(116, 14, r1, 'm')}${Bat(216, 28, 'l')}${pm(202, 18, 232, 18)}${tx(242, 18, v1)}
    ${Res(116, 72)}${tx(116, 58, r2, 'm')}${Am(216, 72)}${Res(116, 116)}${tx(116, 102, r3, 'm')}${Bat(216, 116, 'l')}${pm(202, 106, 232, 106)}${tx(216, 139, 'ε', 'm i')}
    ${Arw(34, 48, 'd')}${tx(8, 53, 'I₁', 'k')}${Arw(34, 96, 'u')}${tx(8, 101, 'I₂', 'k')}${Arw(168, 86, 'r')}${Dot(50, 72)}${Dot(296, 72)}</${Svg}>`;
  // two batteries and three equal resistors: the power problem
  const PowerC = (v1, v2) => html`<${Svg} h=${146} label=${`${v1} on the left with plus up, 2.0 ohm in the top wire, 2.0 ohm in the middle branch, ${v2} on the right with minus up, 2.0 ohm in the bottom wire`}>
    ${Wire('M40 28H294V120H40ZM167 28V120')}${Bat(40, 74, 'u')}${tx(58, 79, v1)}${tx(22, 66, '+', 'm r')}${Res(104, 28)}${tx(104, 14, '2.0 Ω', 'm')}${Res(167, 74, true)}${tx(181, 79, '2.0 Ω')}${Bat(294, 74, 'd')}${tx(278, 100, v2, 'e')}${tx(312, 66, '−', 'm r')}${tx(312, 92, '+', 'm r')}${Res(231, 120)}${tx(231, 141, '2.0 Ω', 'm')}
    ${Arw(22, 100, 'u')}${tx(0, 105, 'I₁', 'k')}${Arw(151, 100, 'd')}${tx(128, 105, 'I₂', 'k')}${Arw(312, 42, 'd')}${tx(302, 20, 'I₃', 'k')}</${Svg}>`;
  // four horizontal branches with a capacitor in the lowest one
  const Multi = (e1, e2, c) => html`<${Svg} h=${182} label=${`Left nodes d, c, b, a and right nodes e, f, g, h. d to e: ${e1} with plus at e. c to d: 5.00 ohm. c to f: 3.00 ohm. f to g: 5.00 ohm. b to g: ${e2} with plus at b. a to h: 3.00 volt with minus at a, then ${c}`}>
    ${Wire('M66 22H262V160H66ZM66 68H262M66 114H262')}${Bat(164, 22, 'r')}${tx(164, 48, e1, 'm')}${pm(178, 14, 150, 14)}${Res(66, 45, true)}${tx(48, 50, '5.00 Ω', 'e')}${Res(130, 68)}${tx(130, 92, '3.00 Ω', 'm')}
    ${Res(262, 91, true)}${tx(276, 96, '5.00 Ω')}${Bat(164, 114, 'l')}${tx(164, 140, e2, 'm')}${pm(150, 106, 178, 106)}${Bat(118, 160, 'r')}${tx(112, 180, '3.00 V', 'm')}${Cp(206, 160)}${tx(214, 180, c, 'm')}
    ${Arw(208, 82, 'l')}${tx(224, 87, 'I₂', 'k')}${Arw(52, 91, 'u')}${tx(28, 96, 'I₁', 'k')}${Arw(276, 45, 'd')}${tx(290, 50, 'I₃', 'k')}
    ${[[66, 22, 'd'], [66, 68, 'c'], [66, 114, 'b'], [66, 160, 'a']].map(([x, y, s]) => html`<g key=${s}>${Dot(x, y)}${tx(x - 8, y - 5, s, 'e i')}</g>`)}${[[262, 22, 'e'], [262, 68, 'f'], [262, 114, 'g'], [262, 160, 'h']].map(([x, y, s]) => html`<g key=${s}>${Dot(x, y)}${tx(x + 8, y - 5, s, 'i')}</g>`)}</${Svg}>`;
  // one loop: a capacitor, a parallel pair on top, a capacitor, and the battery
  const Loop4 = (l, a, b, r, v) => html`<${Svg} h=${158} label=${`One loop on ${v}: ${l} on the left, ${a} parallel ${b} on top, ${r} on the right`}>
    ${Wire('M56 42H112M112 24V64H216V24H112M216 42H272V130H56V42')}${Cp(164, 24)}${tx(178, 18, a)}${Cp(164, 64)}${tx(164, 92, b, 'm')}${Cp(56, 88, true)}${tx(76, 93, l)}${Cp(272, 88, true)}${tx(252, 93, r, 'e')}${Bat(164, 130, 'l')}${tx(164, 155, v, 'm')}</${Svg}>`;

  /* ── the course: ten lectures in four groups; sh and wr = short and written questions in the five finals, counted by script from exams.json ── */
  const LEC = [
    { n: 1, g: 1, en: "Charge and Coulomb's law", ar: 'الشحنة وقانون كولوم', se: 'Coulomb', sa: 'كولوم', sh: 9, wr: 3,
      d: ['Say the law with "product" and "square of the distance", and add two forces on one charge as vectors.', 'تقول القانون بكلمتين: حاصل الضرب، ومربع المسافة. وتجمع قوتين على شحنة كمتجهات.'] },
    { n: 2, g: 1, en: 'Electric field and dipole', ar: 'المجال الكهربي والـ dipole', se: 'Electric field', sa: 'المجال', sh: 17, wr: 3,
      d: ['Move between force and field with F = qE, read field lines, and write the dipole proof from memory.', 'تنقل بين القوة والمجال، وتقرا خطوط المجال، وتكتب إثبات الـ dipole من دماغك.'] },
    { n: 3, g: 1, en: "Flux and Gauss's law", ar: 'الفيض وقانون جاوس', se: 'Gauss', sa: 'جاوس', sh: 12, wr: 1,
      d: ['State the law, say what changes the flux and what does not, and find E outside, on and inside a sphere.', 'تقول القانون، وتعرف إيه اللي بيغيّر الفيض وإيه لأ، وتحسب المجال بره الكرة وعليها وجواها.'] },
    { n: 4, g: 2, en: 'Capacitors', ar: 'المكثفات', se: 'Capacitors', sa: 'المكثفات', sh: 23, wr: 3,
      d: ['Say what doubles C, reduce a network to one capacitor, then go back and give every charge.', 'تعرف إيه بيضاعف السعة، وتختصر الشبكة لمكثف واحد، وترجع تجيب كل شحنة.'] },
    { n: 5, g: 2, en: 'Current, resistance, power', ar: 'التيار والمقاومة والقدرة', se: 'Current, power', sa: 'التيار والقدرة', sh: 33, wr: 0,
      d: ['Answer any one-line question on Q = It, Ohm, power, R = ρl/A and a real battery. The most asked lecture.', 'ترد على أي سؤال سطر واحد في التيار وأوم والقدرة والبطارية. دي أكتر محاضرة بتتسأل.'] },
    { n: 6, g: 2, en: 'Kirchhoff and RC', ar: 'كيرشوف ودواير RC', se: 'Kirchhoff, RC', sa: 'كيرشوف و RC', sh: 4, wr: 5,
      d: ['Solve a two-loop circuit with the right signs, with or without a capacitor. It is in every final.', 'تحل دايرة لفّتين بإشارات صح، بمكثف أو من غيره. دي في كل فاينل.'] },
    { n: 7, g: 3, en: 'Magnetic force and torque', ar: 'القوة المغناطيسية والـ torque', se: 'Magnetic force', sa: 'القوة المغناطيسية', sh: 18, wr: 1,
      d: ['Know when the force is zero and when it is maximum, find its direction, and use µ = NIA.', 'تعرف القوة صفر إمتى وأكبر ما يمكن إمتى، وتجيب اتجاهها، وتحسب العزم المغناطيسي.'] },
    { n: 8, g: 3, en: 'Sources of B, solenoid', ar: 'مصادر المجال والـ solenoid', se: 'Solenoid', sa: 'الـ solenoid', sh: 5, wr: 0,
      d: ['Find B or I of a solenoid. One short question in every final.', 'تحسب مجال الـ solenoid أو تياره. سؤال قصير في كل فاينل.'] },
    { n: 9, g: 3, en: 'Faraday, Lenz, inductance', ar: 'فاراداي ولنز والحث', se: 'Faraday, Lenz', sa: 'فاراداي ولنز', sh: 10, wr: 3,
      d: ['Say "rate of change of the flux", then find the emf, the time, the current or the wire length of a coil.', 'تقول: معدل تغير الفيض. وتحسب الـ emf أو الزمن أو التيار أو طول السلك.'] },
    { n: 10, g: 4, en: 'Electromagnetic waves', ar: 'الموجات الكهرومغناطيسية', se: 'EM waves', sa: 'الموجات', sh: 4, wr: 4,
      d: ['Read E = E_max cos(kx − ωt) and give B, λ, f, k and ω, then write B.', 'تقرا معادلة E وتطلع منها B والطول الموجي والتردد، وتكتب معادلة B.'] }
  ];
  const ALL = LEC.map(l => l.n);
  const Num = ({ n }) => html`<span className=${'hf-phyF-n hf-phyF-g' + LEC[n - 1].g}>${n}</span>`;
  const POS = [[12, 0], [37, 0], [62, 0], [88, 0], [88, 1], [62, 1], [37, 1], [12, 1], [12, 2], [40, 2]];
  const ROWY = [16, 92, 168];

  // the five finals: questions and marks as printed
  const C = ['var(--phyF-1)', 'var(--phyF-2)', 'var(--phyF-3)', 'var(--phyF-4)'];
  const PAPERS = [
    { n: ['Jan 25/26', 'يناير 25/26'], s: [['Q1', 15, C[0], ['Choose the answer', 'اختار الإجابة'], ['15 questions, 1 mark each', 'عدد 15 سؤال، كل واحد بدرجة']], ['Q2', 15, C[1], ['True or false', 'صح وغلط'], ['15 sentences, 1 mark each', 'عدد 15 جملة، كل واحدة بدرجة']],
      ['Q3-6', 30, C[2], ['Coil and Faraday; ammeter; capacitors; Gauss (explain)', 'فاراداي، والأميتر، والمكثفات، وشرح جاوس'], ['Answer <b>three of four</b>, 10 marks each', 'جاوب على <b>تلاتة من أربعة</b>، كل واحد بـ 10']]] },
    { n: ['Jan 24/25', 'يناير 24/25'], s: [['Q1', 10, C[0], ['Choose the answer', 'اختار الإجابة'], ['10 questions, 1 mark each', 'عشر أسئلة، كل واحد بدرجة']], ['Q2', 10, C[1], ['True or false', 'صح وغلط'], ['10 sentences, 1 mark each', 'عشر جمل، كل واحدة بدرجة']],
      ['Q3-7', 40, C[2], ['EM wave; Kirchhoff with a capacitor; vector force; proton; dipole', 'الموجة، وكيرشوف بمكثف، ومحصلة قوى، والبروتون، والـ dipole'], ['Answer <b>four of five</b>, 10 marks each', 'جاوب على <b>أربعة من خمسة</b>، كل واحد بـ 10']]] },
    { n: ['Jan 23/24', 'يناير 23/24'], s: [['Q1', 15, C[0], ['Choose the answer', 'اختار الإجابة'], ['15 questions', 'عدد 15 سؤال']], ['Q2', 10, C[1], ['True or false', 'صح وغلط'], ['10 sentences', 'عشر جمل']],
      ['Q3', 20, C[2], ['Capacitor network; EM wave', 'شبكة مكثفات، والموجة'], ['10 + 10 marks, no choice', 'عشرة وعشرة، ومفيش اختيار']], ['Q4', 15, C[3], ['Field on a line; power in each resistor', 'المجال على خط، والقدرة في كل مقاومة'], ['10 + 5 marks', 'عشرة وخمسة']]] },
    { n: ['Aug 22/23', 'أغسطس 22/23'], s: [['Q1', 20, C[0], ['Choose the answer', 'اختار الإجابة'], ['20 questions', 'عشرين سؤال']], ['Q2', 10, C[1], ['True or false', 'صح وغلط'], ['10 sentences', 'عشر جمل']],
      ['Q3', 12, C[2], ['Capacitor network; EM wave', 'شبكة مكثفات، والموجة'], ['6 + 6 marks', 'ستة وستة']], ['Q4', 18, C[3], ['Triangle of charges; coil; ammeter', 'مثلث الشحنات، والملف، والأميتر'], ['6 + 6 + 6 marks', 'ستة وستة وستة']]] },
    { n: ['Jan 22/23', 'يناير 22/23'], s: [['Q1', 20, C[0], ['Choose the answer', 'اختار الإجابة'], ['20 questions', 'عشرين سؤال']], ['Q2', 10, C[1], ['True or false', 'صح وغلط'], ['10 sentences', 'عشر جمل']],
      ['Q3', 12, C[2], ['EM wave; dipole', 'الموجة، والـ dipole'], ['6 + 6 marks', 'ستة وستة']], ['Q4', 18, C[3], ['Right triangle of charges; Kirchhoff with a capacitor; length of a wire', 'مثلث شحنات قايم، وكيرشوف بمكثف، وطول السلك'], ['6 + 6 + 6 marks', 'ستة وستة وستة']]] }
  ];
  // the hot list of the short questions, counted from exams.json by script: [name, lecture, papers out of 5, questions]
  const HOT = [
    ["Gauss's law and what the flux depends on", 'قانون جاوس والفيض بيعتمد على إيه', 3, 5, 9],
    ['Changing the plates: C = ε₀A/d', 'تغيير لوحين المكثف', 4, 5, 9],
    ['Capacitors: series or parallel', 'المكثفات: series ولا parallel', 4, 5, 9],
    ['Q = It and the units of charge', 'الشحنة من التيار، ووحداتها', 5, 5, 8],
    ["Coulomb's law in words", 'قانون كولوم بالكلام', 1, 5, 7],
    ['F = qE and E = kq/r²', 'المجال والقوة على شحنة', 2, 5, 7],
    ['Power, and the watt', 'القدرة والـ watt', 5, 5, 7],
    ["Faraday's law in words", 'قانون فاراداي بالكلام', 9, 5, 7],
    ['Solenoid', 'الـ solenoid', 8, 5, 5],
    ['Magnetic force on a charge', 'القوة المغناطيسية على شحنة', 7, 4, 7],
    ['Resistors: series or parallel', 'المقاومات: series ولا parallel', 5, 4, 7],
    ['Reading field lines', 'قراية خطوط المجال', 2, 4, 6],
    ['Resistivity and conductivity', 'الـ resistivity والـ conductivity', 5, 4, 5],
    ['Force on a wire', 'القوة على سلك', 7, 4, 4],
    ['What a test charge is', 'شحنة الاختبار', 2, 4, 4]
  ];
  // the written problems by type: [name, lecture, papers out of 5, page name in this book]
  const WR = [
    ['Kirchhoff circuit', 'دايرة كيرشوف', 6, 5, 5], ['Electromagnetic wave', 'الموجة الكهرومغناطيسية', 10, 4, 4], ['Capacitor network', 'شبكة مكثفات', 4, 3, 3],
    ['Vector force on a charge', 'محصلة القوى على شحنة', 1, 3, 3], ['Coil and Faraday', 'ملف وفاراداي', 9, 3, 3], ['Dipole proof', 'إثبات الـ dipole', 2, 2, 2],
    ['Field of charges on a line', 'المجال لشحنات على خط', 2, 1, 1], ["Gauss: explain the change", 'جاوس: اشرح التغيير', 3, 1, 1], ['Proton: find B', 'البروتون: هات المجال', 7, 1, 1]
  ];
  const LV = [['shaky', 'مهزوز'], ['OK', 'نص نص'], ['solid', 'تمام']];
  function Ready() {
    const ar = useAr();
    const [r, setR] = H.K.useSlot('ready', {});
    return html`<div className="hf-phyF-rd hf-in" role="group" aria-label=${ar ? 'إنت جاهز قد إيه' : 'How ready am I'}>
      ${LEC.map(l => html`<div key=${l.n} className="rw"><${Num} n=${l.n} /><span className="nm">${ar ? l.ar : l.en}</span>
        <span className="bt">${[0, 1, 2].map(k => html`<button key=${k} className=${'k' + k} aria-pressed=${String(r[l.n] === k)} onClick=${() => setR(Object.assign({}, r, { [l.n]: k }))}>${LV[k][ar ? 1 : 0]}</button>`)}</span></div>`)}
    </div>`;
  }
  function ReadySum() {
    const ar = useAr();
    const [r] = H.K.useSlot('ready', {});
    const sh = LEC.filter(l => r[l.n] === 0).map(l => l.n), done = Object.keys(r).length;
    const msg = !done ? tt(ar, 'Rate every lecture. Be honest: nobody is watching.', 'قيّم كل محاضرة. خليك صريح، محدش شايفك.')
      : sh.length ? tt(ar, 'Start with the shaky ones: ' + sh.map(n => 'L' + n).join(', ') + '.', 'ابدأ بالمهزوز: ' + LR(sh.map(n => 'L' + n).join(', ')))
        : tt(ar, 'Nothing shaky. Go straight to the written problems.', 'مفيش حاجة مهزوزة. روح على طول للمسائل.');
    return html`<p className="hf-hand" key=${msg}>${TT(msg)}</p>`;
  }
  const asked = (l, ar) => ar ? 'في الخمس فاينلات: ' + LR(l.sh) + ' سؤال قصير' + (l.wr ? '، و ' + LR(l.wr) + ' مسائل مقالي' : '، ومفيش مقالي') : 'In the five finals: ' + l.sh + ' short, ' + (l.wr || 'no') + ' written';
  function CourseMap() {
    const ar = useAr();
    const [pick, setPick] = H.K.useSlot('map', null);
    const [cur, setCur] = useState(pick == null ? 0 : pick);
    const auto = pick == null && !calm();
    useEffect(() => { if (!auto) return; const id = setInterval(() => setCur(c => (c + 1) % 10), 2600); return () => clearInterval(id); }, [auto]);
    const X = x => ar ? 100 - x : x;
    const pts = [[12, 0], [88, 0], [88, 1], [12, 1], [12, 2], [40, 2]].map(([x, r]) => X(x) + ',' + ROWY[r]).join(' ');
    const l = LEC[cur];
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '8px' }}>
      <div className="hf-phyF-map">
        <svg viewBox="0 0 100 226" preserveAspectRatio="none" aria-hidden="true"><polyline points=${pts} fill="none" stroke="var(--hf-line)" strokeWidth="3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" /></svg>
        ${LEC.map((s, i) => html`<button key=${s.n} className=${'hf-phyF-stop' + (i === cur ? ' on' + (auto ? ' pulse' : '') : '')} style=${{ left: X(POS[i][0]) + '%', top: (ROWY[POS[i][1]] - 15) + 'px' }} aria-pressed=${String(i === cur)} onClick=${() => { setCur(i); setPick(i); }}><${Num} n=${s.n} /><span>${ar ? s.sa : s.se}</span></button>`)}
      </div>
      <div className="hf-phyF-card" key=${cur}>
        <p className="hd"><${Num} n=${l.n} />${ar ? l.ar : l.en}</p>
        <p className="lb">${tt(ar, 'After it you must be able to', 'بعدها لازم تعرف')}</p>
        <p className="tx">${T(l.d[ar ? 1 : 0])}</p>
        <p className="pp">${TT(asked(l, ar))}</p>
      </div>
    </div>`;
  }
  function Paper() {
    const ar = useAr();
    const [k, setK] = H.K.useSlot('paper', 0);
    const P = PAPERS[k], tot = P.s.reduce((a, x) => a + x[1], 0);
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-phyF-tabs" role="group" aria-label=${ar ? 'الامتحانات' : 'Papers'}>${PAPERS.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x.n[ar ? 1 : 0]}</button>`)}</div>
      <p className="hf-phyF-src">${tt(ar, 'Final exam · 2 hours · 60 marks', 'فاينل · ساعتين · 60 درجة')}</p>
      <div className="hf-phyF-bar" dir="ltr" key=${'b' + k}>${P.s.map(x => html`<span key=${x[0]} className="hf-in" style=${{ width: (x[1] / tot * 100) + '%', background: x[2] }}>${x[0]} · ${x[1]}</span>`)}</div>
      <div className="hf-phyF-qs" key=${'q' + k}>${P.s.map(x => html`<div key=${x[0]} className="hf-in"><b className="q" dir="ltr" style=${{ color: x[2] }}>${x[0]}</b><p>${T(x[3][ar ? 1 : 0])}<small>${T(x[4][ar ? 1 : 0])}</small></p></div>`)}</div>
    </div>`;
  }
  function Hot({ rows }) {
    const ar = useAr();
    return html`<div className="hf-phyF-hot hf-in">${rows.map((h, i) => html`<div key=${i}><${Num} n=${h[2]} /><span className="nm">${T(h[ar ? 1 : 0])}</span>
      <span className="bx" dir="ltr"><span className="tr"><i style=${{ width: (h[3] / 5 * 60) + 'px', animationDelay: calm() ? '0s' : i * 0.05 + 's' }}></i></span><span className="v">${h[3]}/5 · ${h[4]}</span></span></div>`)}</div>`;
  }
  // one situation at a time, pick the right answer. items: { a, en, ar, w, wa, o }
  function Pick({ id, items, ask }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {});
    const s = items[k], p = pick[k], right = items.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-phyF-game hf-in">
      <div className="hf-phyF-tabs" dir="ltr" role="group" aria-label="Situations">${items.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Situation ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-phyF-scn">${T(ar ? s.ar : s.en)}</p>
      <div className="hf-phyF-pick" dir="ltr">${s.o.map((f, j) => html`<button key=${k + '-' + j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${TT(f)}</button>`)}</div>
      <p className="hf-phyF-fb">${p == null ? T(ask[ar ? 1 : 0]) : T(ar ? (p === s.a ? 'صح! ' : 'مش دي، بص على اللي بالأخضر. ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w)}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % items.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>
        <button className="hf-btn" onClick=${() => { const n = {}; items.forEach((x, j) => { n[j] = x.a; }); setPick(n); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button>
        ${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / ${items.length}</bdi></span>`}</div></div>`;
  }
  // a solved problem, uncovered one step at a time. steps: [english, arabic, ...lines of maths]
  function Steps({ id, steps }) {
    const ar = useAr();
    const [n, setN] = H.K.useSlot(id, 0);
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      ${n === 0 ? html`<p className="hf-hand">${tt(ar, 'Your turn first, on paper. Then uncover one step at a time.', 'حل إنت الأول على ورقة، وبعدين اكشف خطوة خطوة.')}</p>`
        : html`<ol className="hf-phyF-s">${steps.slice(0, n).map(([en, a, ...m], i) => html`<li key=${i} className="hf-in">${T(ar ? a : en)}${m.map((x, j) => html`<span key=${j} className="hf-phyF-l">${TT(x)}</span>`)}</li>`)}</ol>`}
      <div className="hf-row">
        <button className="hf-btn solid" disabled=${n >= steps.length} onClick=${() => setN(n + 1)}>${ar ? 'الخطوة الجاية' : 'Next step'}</button>
        <button className="hf-btn" onClick=${() => setN(n >= steps.length ? 0 : steps.length)}>${n >= steps.length ? (ar ? 'خبّي الحل' : 'Hide') : (ar ? 'اعرض الحل كله' : 'Show all')}</button>
        <span className="hf-score"><bdi dir="ltr">${n} / ${steps.length}</bdi></span>
      </div></div>`;
  }
  // type your own answers. rows: { en, ar, u, v, how: [maths lines] }; an answer within 2% is right
  function Calc({ id, rows }) {
    const ar = useAr();
    const [v, setV] = H.K.useSlot(id, {});
    const [ck, setCk] = H.K.useSlot(id + ':c', 0);
    const num = s => { const x = parseFloat(String(s == null ? '' : s).replace(',', '.').replace('−', '-')); return isNaN(x) ? null : x; };
    const ok = i => { const x = num(v[i]); return x != null && Math.abs(x - rows[i].v) <= Math.abs(rows[i].v) * 0.02 + 1e-9; };
    const right = rows.filter((_, i) => ok(i)).length;
    // the solution takes the place of the boxes, so the page never grows
    if (ck === 2) return html`<div className="hf-phyF-calc hf-in"><div className="hf-phyF-m">${rows.flatMap((r, i) => r.how.map((x, j) => html`<div key=${i + '-' + j}>${TT(x)}</div>`))}</div>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setCk(0)}>${ar ? 'ارجع للخانات' : 'Back to the boxes'}</button></div></div>`;
    return html`<div className="hf-phyF-calc hf-in">
      ${rows.map((r, i) => html`<label key=${i} className=${ck && num(v[i]) != null ? (ok(i) ? 'ok' : 'no') : ''}><span>${T(ar ? r.ar : r.en)}</span><input type="text" inputMode="decimal" dir="ltr" value=${v[i] == null ? '' : v[i]} aria-label=${String(ar ? r.ar : r.en).replace(/<[^>]+>/g, '')} onChange=${e => { setCk(0); setV(Object.assign({}, v, { [i]: e.target.value })); }} /><i>${TT(r.u)}</i></label>`)}
      <div className="hf-row">
        <button className="hf-btn solid" disabled=${!Object.keys(v).length} onClick=${() => setCk(1)}>${ar ? 'صحّح' : 'Check'}</button>
        <button className="hf-btn" onClick=${() => setCk(2)}>${ar ? 'اعرض الحل' : 'Show the solution'}</button>
        ${ck === 1 && html`<span className="hf-score"><bdi dir="ltr">${right} / ${rows.length}</bdi></span>`}
      </div></div>`;
  }
  // a table whose answers are covered until you tap them. rows: [label, answer]
  function Cover({ id, rows }) {
    const ar = useAr();
    const [o, setO] = H.K.useSlot(id, {});
    const all = rows.every((_, i) => o[i]);
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-phyF-cv">${rows.map((r, i) => [html`<b key=${i + 'l'}>${T(r[0])}</b>`, html`<button key=${i + 'b'} className=${o[i] ? '' : 'q'} aria-label=${o[i] ? null : (ar ? 'اكشف الإجابة' : 'Uncover the answer')} onClick=${() => setO(Object.assign({}, o, { [i]: !o[i] }))}>${o[i] ? T(r[1]) : '?'}</button>`])}</div>
      <div className="hf-row"><button className="hf-btn solid" onClick=${() => { const n = {}; if (!all) rows.forEach((_, i) => { n[i] = true; }); setO(n); }}>${all ? (ar ? 'خبّي الكل' : 'Cover all') : (ar ? 'اكشف الكل' : 'Uncover all')}</button></div></div>`;
  }
  // true or false, all on one page. items: [statement, true?, why, arabic why]
  function TFq({ id, items }) {
    const ar = useAr();
    const [v, setV] = H.K.useSlot(id, {});
    const [ck, setCk] = H.K.useSlot(id + ':c', false);
    const right = items.filter((x, i) => v[i] === x[1]).length;
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '6px' }}>
      <div className="hf-phyF-tfq">${items.map((x, i) => html`<div key=${i} className=${ck && v[i] != null ? (v[i] === x[1] ? 'ok' : 'no') : ''}>
        <span className="s"><bdi dir="ltr" style=${{ display: 'block', textAlign: 'left' }}>${TT(x[0])}</bdi>${ck ? html`<small>${T(x[ar ? 3 : 2])}</small>` : null}</span>
        <span className="ch">${[true, false].map(b => html`<button key=${String(b)} aria-pressed=${String(v[i] === b)} onClick=${() => { setCk(false); setV(Object.assign({}, v, { [i]: b })); }}>${b ? (ar ? 'ص' : 'T') : (ar ? 'غ' : 'F')}</button>`)}</span></div>`)}</div>
      <div className="hf-row">
        <button className="hf-btn solid" disabled=${!Object.keys(v).length} onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button>
        <button className="hf-btn" onClick=${() => { const o = {}; items.forEach((x, i) => { o[i] = x[1]; }); setV(o); setCk(true); }}>${ar ? 'اعرض الإجابات' : 'Show the answers'}</button>
        ${ck && html`<span className="hf-score"><bdi dir="ltr">${right} / ${items.length}</bdi></span>`}
      </div></div>`;
  }
  const Kn = ({ items }) => html`<div className="hf-phyF-kn hf-in">${items.map((x, i) => html`<p key=${i}>${T(x)}</p>`)}</div>`;
  const Meth = ({ title, items }) => html`<div className="hf-phyF-meth hf-in"><h5>${title}</h5><ol>${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol></div>`;
  const Stat = ({ items }) => html`<div className="hf-phyF-stat hf-in">${items.map((x, i) => html`<div key=${i}><b dir="ltr">${x[0]}</b><span>${T(x[1])}</span></div>`)}</div>`;
  // the exam's own wording, always in English
  const Ask = ({ src, q }) => html`<div className="hf-phyF-ask hf-in"><p className="s">${src}</p><p className="q">${TT(q)}</p></div>`;

  /* which formula do you use? */
  const F = {
    coul: "<math><mrow><mi>F</mi><mo>=</mo><msub><mi>k</mi><mi>e</mi></msub><mi>|</mi><msub><mi>q</mi><mn>1</mn></msub><mi>|</mi><mi>|</mi><msub><mi>q</mi><mn>2</mn></msub><mi>|</mi><mi>/</mi><msup><mi>r</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></math>", efq: "<math><mrow><mi>F</mi><mo>=</mo><mi>|</mi><mi>q</mi><mi>|</mi><mi>E</mi></mrow></math>", ekq: "<math><mrow><mi>E</mi><mo>=</mo><msub><mi>k</mi><mi>e</mi></msub><mi>|</mi><mi>q</mi><mi>|</mi><mi>/</mi><msup><mi>r</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></math>", dip: "<math><mrow><mi>E</mi><mo>=</mo><mn>2</mn><msub><mi>k</mi><mi>e</mi></msub><mi>q</mi><mi>a</mi><mi>/</mi><msup><mi>y</mi><mn class=\"tml-sml-pad\">3</mn></msup></mrow></math>", gau: "<math><mrow><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mi>E</mi></msub><mo>=</mo><msub><mi>q</mi><mrow><mi>i</mi><mi>n</mi></mrow></msub><mi>/</mi><msub><mi>ε</mi><mn>0</mn></msub></mrow></math>", cap: "<math><mrow><mi>C</mi><mo>=</mo><mi>Q</mi><mi>/</mi><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>V</mi></mrow></math>", pla: "<math><mrow><mi>C</mi><mo>=</mo><msub><mi>ε</mi><mn>0</mn></msub><mi>A</mi><mi>/</mi><mi>d</mi></mrow></math>",
    ohm: "<math><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>V</mi><mo>=</mo><mi>I</mi><mi>R</mi></mrow></math>", pi2: "<math><mrow><mi>P</mi><mo>=</mo><msup><mi>I</mi><mn class=\"tml-med-pad\">2</mn></msup><mi>R</mi></mrow></math>", piv: "<math><mrow><mi>P</mi><mo>=</mo><mi>I</mi><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>V</mi></mrow></math>", pv2: "<math><mrow><mi>P</mi><mo>=</mo><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><msup><mi>V</mi><mn>2</mn></msup><mi>/</mi><mi>R</mi></mrow></math>", rho: "<math><mrow><mi>R</mi><mo>=</mo><mi>ρ</mi><mi>l</mi><mi>/</mi><mi>A</mi></mrow></math>", qit: "<math><mrow><mi>Q</mi><mo>=</mo><mi>I</mi><mi>t</mi></mrow></math>", bat: "<math><mrow><mi>I</mi><mo>=</mo><mi>ε</mi><mi>/</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>R</mi><mo>+</mo><mi>r</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", tau: "<math><mrow><mi>τ</mi><mo>=</mo><mi>R</mi><mi>C</mi></mrow></math>",
    qvb: "<math><mrow><mi>F</mi><mo>=</mo><mi>|</mi><mi>q</mi><mi>|</mi><mi>v</mi><mi>B</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></math>", ilb: "<math><mrow><mi>F</mi><mo>=</mo><mi>I</mi><mi>L</mi><mi>B</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></math>", sol: "<math><mrow><mi>B</mi><mo>=</mo><msub><mi>μ</mi><mn>0</mn></msub><mi>N</mi><mi>I</mi><mi>/</mi><mi>L</mi></mrow></math>", mu: "<math><mrow><mi>μ</mi><mo>=</mo><mi>N</mi><mi>I</mi><mi>A</mi></mrow></math>", far: "<math><mrow><mi>|</mi><mi>ε</mi><mi>|</mi><mo>=</mo><mi>N</mi><mspace width=\"0.1667em\"></mspace><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mi>B</mi></msub><mi>/</mi><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>t</mi></mrow></math>", ebc: "<math><mrow><mi>B</mi><mo>=</mo><mi>E</mi><mi>/</mi><mi>c</mi></mrow></math>", lam: "<math><mrow><mi>λ</mi><mo>=</mo><mi>c</mi><mi>/</mi><mi>f</mi></mrow></math>", kl: "<math><mrow><mi>k</mi><mo>=</mo><mn>2</mn><mi>π</mi><mi>/</mi><mi>λ</mi></mrow></math>", wf: "<math><mrow><mi>ω</mi><mo>=</mo><mn>2</mn><mi>π</mi><mi>f</mi></mrow></math>"
  };
  const WHICH = [
    { en: 'A 600 W heater carries 4 A. Its resistance?', ar: 'سخان قدرته 600 وات وتياره 4 أمبير. مقاومته كام؟', o: [F.ohm, F.pi2, F.rho, F.pv2], a: 1, w: 'P and I are given and R is asked, so R = P/I² = 37.5 Ω.', wa: 'معاك القدرة والتيار وعايز المقاومة: ' + LR('R = P/I² = 37.5 Ω') },
    { en: 'A 60 W bulb carries 0.5 A. How much charge passes in one hour?', ar: 'لمبة 60 وات تيارها نص أمبير. كام شحنة بتعدّي في ساعة؟', o: [F.piv, F.cap, F.qit, F.ohm], a: 2, w: 'charge and time: Q = 0.5 × 3600 = 1800 C. The 60 W is a trap.', wa: 'شحنة وزمن: ' + LR('Q = 0.5 × 3600 = 1800 C') + ' والـ 60 وات فخ.' },
    { en: 'A field of 300 N/C acts on a charge of 0.03 C. The force?', ar: 'مجال قيمته 300 نيوتن لكل كولوم على شحنة 0.03 كولوم. القوة كام؟', o: [F.coul, F.ekq, F.gau, F.efq], a: 3, w: 'the field is given ready: F = 0.03 × 300 = 9 N. No distance, so no k.', wa: 'المجال جاهز ومفيش مسافة: ' + LR('F = 0.03 × 300 = 9 N') },
    { en: 'How strong is the field 10 cm from a charge of 2 × 10⁻⁹ C?', ar: 'المجال كام على بعد 10 سم من شحنة 2 نانو كولوم؟', o: [F.ekq, F.efq, F.dip, F.cap], a: 0, w: 'one source charge and a distance in metres: 1800 N/C.', wa: 'شحنة واحدة ومسافة بالمتر: ' + LR('1800 N/C') },
    { en: '500 turns on 0.1 m carry 4 A. The field at the center?', ar: 'عندنا 500 لفة على طول 0.1 متر وتيار 4 أمبير. المجال في النص؟', o: [F.ilb, F.far, F.sol, F.mu], a: 2, w: 'turns, length and current: a solenoid. 0.0251 T, about 25 mT.', wa: 'لفات وطول وتيار يبقى solenoid: ' + LR('0.0251 T ≈ 25 mT') },
    { en: 'B through a coil falls from 0.2 T to zero. The average emf?', ar: 'المجال في ملف نزل من 0.2 تسلا لصفر. متوسط الـ emf؟', o: [F.sol, F.far, F.qvb, F.ohm], a: 1, w: 'the field changes with time, so the flux changes: Faraday.', wa: 'المجال بيتغير مع الزمن، يبقى الفيض بيتغير: فاراداي.' },
    { en: 'A loop of 120 turns, 4 cm by 8 cm, carries 6 A. No field is mentioned.', ar: 'ملف 120 لفة، أبعاده 4 سم في 8 سم، وتياره 6 أمبير. ومفيش مجال مذكور.', o: [F.sol, F.ilb, F.far, F.mu], a: 3, w: 'N, I and an area give the magnetic moment: 2.3 A·m².', wa: 'لفات وتيار ومساحة يبقى العزم المغناطيسي: ' + LR('2.3 A·m²') },
    { en: 'A radio wave has a wavelength of 300 m. Its frequency?', ar: 'موجة راديو طولها الموجي 300 متر. ترددها كام؟', o: [F.lam, F.ebc, F.kl, F.wf], a: 0, w: 'f = c/λ = 3 × 10⁸ / 300 = 1 MHz.', wa: 'اقلب القانون: ' + LR('f = 3 × 10⁸ / 300 = 1 MHz') }
  ];
  const UNITS = [
    { en: 'A round coil has a <b>diameter</b> of 10 cm. The area you use is:', ar: 'ملف دايري <b>قطره</b> 10 سم. المساحة اللي هتعوّض بيها:', o: ['78.5 m²', '3.14 × 10⁻² m²', '7.85 × 10⁻³ m²'], a: 2, w: 'halve first: r = 0.05 m, then πr². The 3.14 × 10⁻² used the diameter as the radius.', wa: 'نص القطر الأول 0.05 متر وبعدها المساحة. التانية حطت القطر مكان نص القطر.' },
    { en: 'A wire has a cross-section of 3 cm². In m²:', ar: 'سلك مساحة مقطعه 3 سنتيمتر مربع. بالمتر المربع:', o: ['3 × 10⁻² m²', '3 × 10⁻⁴ m²', '3 × 10⁻⁶ m²'], a: 1, w: 'cm² means (10⁻² m)² = 10⁻⁴ m². The square also acts on the "centi".', wa: 'التربيع بيقع على السنتي كمان: ' + LR('(10⁻²)² = 10⁻⁴') },
    { en: 'A charge of 26 µC goes into the formula as:', ar: 'شحنة 26 ميكرو كولوم بتدخل القانون كده:', o: ['26 × 10⁻⁶ C', '26 × 10⁻³ C', '26 × 10⁻⁹ C'], a: 0, w: 'µ is 10⁻⁶. The m is milli, 10⁻³, and n is nano, 10⁻⁹.', wa: 'الميكرو ' + LR('10⁻⁶') + ' والملي ' + LR('10⁻³') + ' والنانو ' + LR('10⁻⁹') },
    { en: 'A frequency of 6 GHz is:', ar: 'تردد 6 جيجا هرتز يساوي:', o: ['6 × 10⁶ Hz', '6 × 10¹² Hz', '6 × 10⁹ Hz'], a: 2, w: 'giga is 10⁹ and mega is 10⁶. This slip makes k and ω 1000 times too small.', wa: 'الجيجا ' + LR('10⁹') + ' والميجا ' + LR('10⁶') + ' والغلطة دي بتصغّر النواتج ألف مرة.' },
    { en: 'You find B = 0.0251 T. The choices are in mT:', ar: 'المجال طلع 0.0251 تسلا، والاختيارات بالملي تسلا:', o: ['2.51 mT', '25.1 mT', '251 mT'], a: 1, w: 'tesla to millitesla: multiply by 1000.', wa: 'من تسلا لملي تسلا اضرب في ألف.' },
    { en: 'MΩ times µF gives you:', ar: 'ميجا أوم في ميكرو فاراد بيدّوك:', o: ['seconds', 'milliseconds', 'microseconds'], a: 0, w: '10⁶ × 10⁻⁶ = 1. So 6.00 MΩ × 4.00 µF is 24.0 s, no powers needed.', wa: 'الأسين بيلغوا بعض، فالناتج ثواني على طول: ' + LR('6.00 × 4.00 = 24.0 s') }
  ];

  H.chapters.phy.final = {
    title: 'May the Force Be Calculated', kicker: 'Final revision', run: 'final revision',
    ar: { title: 'احسبها صح، والقوة معاك', kicker: 'المراجعة النهائية', run: 'المراجعة النهائية' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Box, Bullets, Talk, Fireside, Chat, Fig, Sort, Match, MCQ, Go, Grow, Gap } = K;
      const A = kit.lang === 'ar';
      const t = (en, ar) => A ? ar : en;
      const X = (en, ar) => T(A ? ar : en);
      const L = xs => xs.map(x => x[A ? 1 : 0]);
      // the doctors' questions (quiz items with src) from any lecture, with the site's Arabic whys
      const AQ = n => (window.AR && window.AR.phy && window.AR.phy.lectures && window.AR.phy.lectures[n] && window.AR.phy.lectures[n].quiz) || [];
      const txt = x => (String(x.q) + ' || ' + x.o.map(o => o[0]).join(' | ')).replace(/<[^>]+>/g, '');
      const find = (re, prof) => { for (const l of kit.course.lectures) { const i = l.quiz.findIndex(x => !!x.src === prof && re.test(txt(x))); if (i >= 0) return { q: l.quiz[i], why: AQ(l.n)[i] }; } return {}; };
      const mq = (id, re) => { const r = find(re, true); return html`<div className="hf-phyF-o"><${MCQ} id=${id} q=${r.q} why=${r.why} /></div>`; };
      const pq = (id, re) => { const r = find(re, false); return html`<div className="hf-phyF-o"><${MCQ} id=${id} q=${r.q} why=${r.why} /></div>`; };
      const page = (el, sec) => ({ el, sec });
      const p = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const M = (...l) => html`<div className="hf-phyF-m hf-in">${l.map((x, i) => html`<div key=${i}>${TT(x)}</div>`)}</div>`;
      const TB = (cols, rows) => html`<div className="hf-phyF-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Tag = ({ children }) => html`<span className="hf-phyF-tag hf-in">${children}</span>`;
      const LT = ({ n }) => html`<${Tag}>${t('Lecture ' + n, 'محاضرة ' + n)}</${Tag}>`;
      const ours = html`<${Tag}>${t('Our variant, new numbers', 'نسخة من عندنا بأرقام جديدة')}</${Tag}>`;
      const sec = n => t('L' + n + ' · ' + LEC[n - 1].en, 'محاضرة ' + n + ' · ' + LEC[n - 1].ar);
      const know = (n, h, items, tail) => page(html`<${LT} n=${n} /><${H2}>${t(h[0], h[1])}</${H2}><${Kn} items=${L(items)} />${tail || null}`, sec(n));
      const fig = (name, en, ar) => page(html`<${Fig} name=${name} head=${t(en, ar)} />`);
      const watch = (en, ar) => html`<${Box} kind="watch" title=${t('Watch it!', 'خلّي بالك!')}>${p(en, ar)}</${Box}>`;
      const hand = (en, ar, red) => html`<${Hand} red=${!!red}>${TT(t(en, ar))}</${Hand}>`;
      const sheet = rows => TB('92px 1fr', [[t('What', 'إيه'), t('Formula', 'القانون')], ...rows.map(r => [t(r[0], r[1]), r[2]])]);
      return [
        // 0 how to use this book
        page(html`
          <${H2}>${t('How to use this book', 'إزاي تستخدم الكتاب ده')}</${H2}>
          <div className="hf-phyF-how hf-in">
            <p><b>1</b><span>${X('<b>Rate yourself</b>, one tap per lecture.', '<b>قيّم نفسك</b> بدوسة لكل محاضرة.')}</span></p>
            <p><b>2</b><span>${X('<b>Hot list and formula sheet</b> first.', '<b>قايمة الأكتر تكرارًا وورقة القوانين</b> الأول.')}</span></p>
            <p><b>3</b><span>${X('<b>The lectures</b>, shaky ones first.', '<b>المحاضرات</b>، والمهزوز الأول.')}</span></p>
            <p><b>4</b><span>${X('<b>The written problems</b>, with a pen.', '<b>المسائل</b> بالقلم والآلة الحاسبة.')}</span></p>
          </div>
          <${Ready} />
          <${ReadySum} />`, t('How to use this book', 'إزاي تستخدم الكتاب')),

        // 1 opener
        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">★</span><span className="t">${A ? html`المراجعة النهائية<br/>فيزياء` : html`Final revision<br/>Physics`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('May the Force Be Calculated', 'احسبها صح، والقوة معاك')}</${H1}></div>
          <${Talk} who="elec">${X('Five finals, and I am in all of them: pushed by a <b>field</b>, stuck in a <b>loop</b>, bent by a <b>magnet</b>.', 'خمس فاينلات وأنا فيهم كلهم: مرة <b>مجال</b> بيزقني، ومرة تايه في <b>لفّة</b>، ومرة <b>مغناطيس</b> بيلوي طريقي.')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('And the same problems come back with new numbers. So we learn the <b>recipes</b>.', 'ونفس المسائل بترجع بأرقام جديدة. يبقى نحفظ <b>الطريقة</b>، مش الرقم.')}</${Talk}>
          ${p('Everything here comes from the lectures, the sheets and <b>five real finals</b>. No official key exists for them: the answers are the site\'s, solved from the lectures and recomputed.', 'كل اللي هنا من المحاضرات والشيتات ومن <b>خمس فاينلات</b>. مالهمش إجابة رسمية: الإجابات حلول الموقع من المحاضرات، ومحسوبة من جديد.')}
          ${p('<b>‡</b> marks a misprint we corrected, or a fact that is not in the class files.', 'علامة <b>‡</b> معناها غلطة طباعة صححناها، أو معلومة مش في ملفات المادة.')}`),

        // 2 the map
        page(html`<${H2}>${t('The whole course on one line', 'المادة كلها على خط واحد')}</${H2}><${CourseMap} />
          <${Hand}>${t('tap a stop to see what it asks of you', 'دوس على أي محطة وشوف مطلوب منك إيه')}</${Hand}>`, t('The big picture', 'الصورة الكبيرة')),

        // 3 to 5 anatomy and hot list
        page(html`<${H2}>${t('Open up a final', 'افتح ورقة الفاينل')}</${H2}><${Paper} />`, t('Anatomy of the final', 'تشريح الفاينل')),
        page(html`
          <${H2}>${t('Half of the marks are problems', 'نص الدرجات مسائل')}</${H2}>
          <${Stat} items=${[['60', t('marks in 2 hours, every time', 'درجة في ساعتين كل مرة')], ['30-40', t('of them are written problems', 'منهم على مسائل مكتوبة')], ['20-30', t('are choices and true or false', 'على اختياري وصح وغلط')]]} />
          ${p('All 23 written problems of the five finals, by type:', 'الـ 23 مسألة بتاعت الخمس فاينلات، حسب النوع:')}
          <${Hot} rows=${WR} />
          ${p('Bar: in how many of the 5 papers. Last number: how many problems.', 'الشريط: جت في كام ورقة من الخمسة. والرقم الأخير: كام مسألة.')}
          <${Hand}>${t('learn the first five types: 18 of the 23', html`أول خمس أنواع لوحدهم ${TT(LR('18'))} مسألة من ${TT(LR('23'))}`)}</${Hand}>`),
        page(html`<${H2}>${t('The hot list: short questions', 'الأكتر تكرارًا: الأسئلة القصيرة')}</${H2}><${Hot} rows=${HOT} />
          ${p('Counted from the 135 short questions. Circle: the lecture. Bar: papers out of 5.', 'معدودة من 135 سؤال قصير. الدايرة رقم المحاضرة، والشريط كام ورقة من 5.')}`, t('The hot list', 'قايمة الأكتر تكرارًا')),

        // 6 to 13 the toolbox
        page(html`<${H2}>${t('Formula sheet 1: charges at rest', 'ورقة القوانين 1: شحنات ساكنة')}</${H2}>
          ${sheet([
            ['Coulomb', 'قوة كولوم', "<math><mrow><mi>F</mi><mo>=</mo><msub><mi>k</mi><mi>e</mi></msub><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>|</mi><msub><mi>q</mi><mn>1</mn></msub><mi>|</mi><mi>|</mi><msub><mi>q</mi><mn>2</mn></msub><mi>|</mi></mrow><msup><mi>r</mi><mn class=\"tml-sml-pad\">2</mn></msup></mfrac></mstyle></mrow></math>"],
            ['Field, force', 'المجال والقوة', "<math><mrow><mover><mi>E</mi><mo stretchy=\"false\" class=\"tml-vec chr-med wbk-med-vec\">→</mo></mover><mo>=</mo><mover><mi>F</mi><mo stretchy=\"false\" class=\"tml-vec chr-lrg wbk-lrg-vec\">→</mo></mover><mi>/</mi><msub><mi>q</mi><mn>0</mn></msub><mo separator=\"true\">,</mo><mspace width=\"1em\"></mspace><mover><mi>F</mi><mo stretchy=\"false\" class=\"tml-vec chr-lrg wbk-lrg-vec\">→</mo></mover><mo>=</mo><mi>q</mi><mover><mi>E</mi><mo stretchy=\"false\" class=\"tml-vec chr-med wbk-med-vec\">→</mo></mover></mrow></math>"],
            ['Point charge', 'مجال شحنة', "<math><mrow><mi>E</mi><mo>=</mo><msub><mi>k</mi><mi>e</mi></msub><mi>|</mi><mi>q</mi><mi>|</mi><mi>/</mi><msup><mi>r</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></math>"],
            ['Dipole, y ≫ a', 'مجال الـ dipole من بعيد', "<math><mrow><mi>E</mi><mo>=</mo><mn>2</mn><msub><mi>k</mi><mi>e</mi></msub><mi>q</mi><mi>a</mi><mi>/</mi><msup><mi>y</mi><mn class=\"tml-sml-pad\">3</mn></msup></mrow></math>"],
            ['Motion', 'الحركة في المجال', "<math><mrow><mi>a</mi><mo>=</mo><mi>q</mi><mi>E</mi><mi>/</mi><mi>m</mi></mrow></math>"],
            ['Flux', 'الفيض', "<math><mrow><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mi>E</mi></msub><mo>=</mo><mi>E</mi><mi>A</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></math>"],
            ['Gauss', 'جاوس', "<math><mrow><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mi>E</mi></msub><mo>=</mo><msub><mi>q</mi><mrow><mi>i</mi><mi>n</mi></mrow></msub><mi>/</mi><msub><mi>ε</mi><mn>0</mn></msub></mrow></math>"],
            ['Solid sphere', 'كرة مصمتة', "<math><mrow><mi>r</mi><mo>≥</mo><mi>a</mi><mo lspace=\"0.2222em\" rspace=\"0.2222em\">:</mo><mtext> </mtext><mi>E</mi><mo>=</mo><msub><mi>k</mi><mi>e</mi></msub><mi>Q</mi><mi>/</mi><msup><mi>r</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></math>" + '<br>' + "<math><mrow><mi>r</mi><mo>&lt;</mo><mi>a</mi><mo lspace=\"0.2222em\" rspace=\"0.2222em\">:</mo><mtext> </mtext><mi>E</mi><mo>=</mo><msub><mi>k</mi><mi>e</mi></msub><mi>Q</mi><mi>r</mi><mi>/</mi><msup><mi>a</mi><mn>3</mn></msup></mrow></math>"],
            ['Sheet, plates', 'لوح، ولوحين', "<math><mrow><mi>E</mi><mo>=</mo><mi>σ</mi><mi>/</mi><mn>2</mn><msub><mi>ε</mi><mn>0</mn></msub><mo separator=\"true\">,</mo><mspace width=\"1em\"></mspace><mi>E</mi><mo>=</mo><mi>σ</mi><mi>/</mi><msub><mi>ε</mi><mn>0</mn></msub></mrow></math>"]
          ])}
          ${p('Units: F in N, E in N/C (or V/m), flux in N·m²/C.', 'الوحدات: القوة بالنيوتن، والمجال ' + LR('N/C') + ' أو ' + LR('V/m') + '، والفيض ' + LR('N·m²/C') + '.')}`, t('Formula sheet and units', 'ورقة القوانين والوحدات')),
        page(html`<${H2}>${t('Formula sheet 2: circuits', 'ورقة القوانين 2: الدواير')}</${H2}>
          ${sheet([
            ['Capacitance', 'السعة', "<math><mrow><mi>C</mi><mo>=</mo><mi>Q</mi><mi>/</mi><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>V</mi><mo>=</mo><msub><mi>ε</mi><mn>0</mn></msub><mi>A</mi><mi>/</mi><mi>d</mi></mrow></math>"],
            ['C in parallel', 'مكثفات parallel', "<math><mrow><msub><mi>C</mi><mrow><mi>e</mi><mi>q</mi></mrow></msub><mo>=</mo><msub><mi>C</mi><mn>1</mn></msub><mo>+</mo><msub><mi>C</mi><mn>2</mn></msub></mrow></math>"],
            ['C in series', 'مكثفات series', "<math><mrow><msub><mi>C</mi><mrow><mi>e</mi><mi>q</mi></mrow></msub><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>C</mi><mn>1</mn></msub><msub><mi>C</mi><mn>2</mn></msub></mrow><mrow><msub><mi>C</mi><mn>1</mn></msub><mo>+</mo><msub><mi>C</mi><mn>2</mn></msub></mrow></mfrac></mstyle></mrow></math>"],
            ['Current', 'التيار', "<math><mrow><mi>i</mi><mo>=</mo><mi>d</mi><mi>q</mi><mi>/</mi><mi>d</mi><mi>t</mi><mo separator=\"true\">,</mo><mspace width=\"1em\"></mspace><mi>Q</mi><mo>=</mo><mi>I</mi><mi>t</mi></mrow></math>"],
            ['Resistance', 'المقاومة', "<math><mrow><mi>R</mi><mo>=</mo><mi>ρ</mi><mi>l</mi><mi>/</mi><mi>A</mi><mo separator=\"true\">,</mo><mspace width=\"1em\"></mspace><mi>σ</mi><mo>=</mo><mn>1</mn><mi>/</mi><mi>ρ</mi></mrow></math>"],
            ['Ohm', 'أوم', "<math><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>V</mi><mo>=</mo><mi>I</mi><mi>R</mi></mrow></math>"],
            ['Power', 'القدرة', "<math><mrow><mi>P</mi><mo>=</mo><mi>I</mi><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>V</mi><mo>=</mo><msup><mi>I</mi><mn class=\"tml-med-pad\">2</mn></msup><mi>R</mi><mo>=</mo><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><msup><mi>V</mi><mn>2</mn></msup><mi>/</mi><mi>R</mi></mrow></math>"],
            ['R in series', 'مقاومات series', "<math><mrow><msub><mi>R</mi><mrow><mi>e</mi><mi>q</mi></mrow></msub><mo>=</mo><msub><mi>R</mi><mn>1</mn></msub><mo>+</mo><msub><mi>R</mi><mn>2</mn></msub></mrow></math>"],
            ['R in parallel', 'مقاومات parallel', "<math><mrow><msub><mi>R</mi><mrow><mi>e</mi><mi>q</mi></mrow></msub><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>R</mi><mn>1</mn></msub><msub><mi>R</mi><mn>2</mn></msub></mrow><mrow><msub><mi>R</mi><mn>1</mn></msub><mo>+</mo><msub><mi>R</mi><mn>2</mn></msub></mrow></mfrac></mstyle></mrow></math>"],
            ['Real battery', 'بطارية حقيقية', "<math><mrow><mi>I</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>ε</mi><mrow><mi>R</mi><mo>+</mo><mi>r</mi></mrow></mfrac></mstyle><mo separator=\"true\">,</mo><mspace width=\"1em\"></mspace><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>V</mi><mo>=</mo><mi>ε</mi><mo>−</mo><mi>I</mi><mi>r</mi></mrow></math>"],
            ['Charging RC', 'شحن مكثف', "<math><mrow><mi>τ</mi><mo>=</mo><mi>R</mi><mi>C</mi><mo separator=\"true\">,</mo><mtext> </mtext><mi>q</mi><mo>=</mo><mi>C</mi><mi>ε</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1</mn><mo>−</mo><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mi>t</mi><mi>/</mi><mi>τ</mi></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>"]
          ])}`),
        page(html`<${H2}>${t('Formula sheet 3: magnetism, waves', 'ورقة القوانين 3: مغناطيسية وموجات')}</${H2}>
          ${sheet([
            ['On a charge', 'القوة على شحنة', "<math><mrow><mi>F</mi><mo>=</mo><mi>|</mi><mi>q</mi><mi>|</mi><mi>v</mi><mi>B</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></math>"],
            ['On a wire', 'القوة على سلك', "<math><mrow><mi>F</mi><mo>=</mo><mi>I</mi><mi>L</mi><mi>B</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></math>"],
            ['Circle', 'المسار الدائري', "<math><mrow><mi>r</mi><mo>=</mo><mi>m</mi><mi>v</mi><mi>/</mi><mi>q</mi><mi>B</mi><mo separator=\"true\">,</mo><mspace width=\"1em\"></mspace><mi>T</mi><mo>=</mo><mn>2</mn><mi>π</mi><mi>m</mi><mi>/</mi><mi>q</mi><mi>B</mi></mrow></math>"],
            ['Moment, torque', 'العزم والـ torque', "<math><mrow><mi>μ</mi><mo>=</mo><mi>N</mi><mi>I</mi><mi>A</mi><mo separator=\"true\">,</mo><mspace width=\"1em\"></mspace><mi>τ</mi><mo>=</mo><mi>μ</mi><mi>B</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></math>"],
            ['Solenoid', 'الـ solenoid', "<math><mrow><mi>B</mi><mo>=</mo><msub><mi>μ</mi><mn>0</mn></msub><mi>n</mi><mi>I</mi><mo>=</mo><msub><mi>μ</mi><mn>0</mn></msub><mi>N</mi><mi>I</mi><mi>/</mi><mi>L</mi></mrow></math>"],
            ['Long wire', 'سلك طويل', "<math><mrow><mi>B</mi><mo>=</mo><msub><mi>μ</mi><mn>0</mn></msub><mi>I</mi><mi>/</mi><mn>2</mn><mi>π</mi><mi>r</mi></mrow></math>"],
            ['Magnetic flux', 'الفيض المغناطيسي', "<math><mrow><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mi>B</mi></msub><mo>=</mo><mi>B</mi><mi>A</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></math>"],
            ['Faraday', 'فاراداي', "<math><mrow><mi>ε</mi><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mi>N</mi><mspace width=\"0.1667em\"></mspace><mi>d</mi><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mi>B</mi></msub><mi>/</mi><mi>d</mi><mi>t</mi></mrow></math>"],
            ['Wave', 'الموجة', "<math><mrow><mi>c</mi><mo>=</mo><mi>λ</mi><mi>f</mi><mo>=</mo><mi>ω</mi><mi>/</mi><mi>k</mi></mrow></math>"],
            ['Wave numbers', 'أرقام الموجة', "<math><mrow><mi>k</mi><mo>=</mo><mn>2</mn><mi>π</mi><mi>/</mi><mi>λ</mi><mo separator=\"true\">,</mo><mspace width=\"1em\"></mspace><mi>ω</mi><mo>=</mo><mn>2</mn><mi>π</mi><mi>f</mi></mrow></math>"],
            ['B of a wave', 'مجال B للموجة', "<math><mrow><msub><mi>B</mi><mrow><mi>m</mi><mi>a</mi><mi>x</mi></mrow></msub><mo>=</mo><msub><mi>E</mi><mrow><mi>m</mi><mi>a</mi><mi>x</mi></mrow></msub><mi>/</mi><mi>c</mi></mrow></math>"]
          ])}
          ${hand('θ of the flux is measured from the normal to the coil', 'زاوية الفيض بتتقاس من العمودي على الملف', 1)}`),
        page(html`<${H2}>${t('Constants and prefixes', 'الثوابت والبادئات')}</${H2}>
          ${TB('1fr 1.55fr', [[t('Constant', 'الثابت'), t('Value', 'القيمة')],
            [t('Coulomb', 'ثابت كولوم'), "<math><mrow><msub><mi>k</mi><mi>e</mi></msub><mo>=</mo><mn>8.99</mn><mo>×</mo><msup><mn>10</mn><mn>9</mn></msup></mrow></math>" + ' ' + LR('N·m²/C²')],
            [t('Permittivity', 'السماحية'), "<math><mrow><msub><mi>ε</mi><mn>0</mn></msub><mo>=</mo><mn>8.85</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>12</mn></mrow></msup></mrow></math>" + ' ' + LR('C²/(N·m²)')],
            [t('Permeability', 'النفاذية'), "<math><mrow><msub><mi>μ</mi><mn>0</mn></msub><mo>=</mo><mn>4</mn><mi>π</mi><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>7</mn></mrow></msup></mrow></math>" + ' ' + LR('T·m/A')],
            [t('Electron charge', 'شحنة الإلكترون'), "<math><mrow><mi>e</mi><mo>=</mo><mn>1.6</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>19</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></math>"],
            [t('Electron mass', 'كتلة الإلكترون'), "<math><mrow><mn>9.11</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>31</mn></mrow></msup><mtext> </mtext><mpadded lspace=\"0\"><mi>kg</mi></mpadded></mrow></math>"],
            [t('Proton mass', 'كتلة البروتون'), "<math><mrow><mn>1.67</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>27</mn></mrow></msup><mtext> </mtext><mpadded lspace=\"0\"><mi>kg</mi></mpadded></mrow></math>"],
            [t('Speed of light', 'سرعة الضوء'), "<math><mrow><mi>c</mi><mo>=</mo><mn>3</mn><mo>×</mo><msup><mn>10</mn><mn>8</mn></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">s</mi><mspace></mspace></mrow></mrow></mrow></math>"]])}
          ${TB('1fr 1fr 1fr 1fr', [[t('small', 'صغير'), '', t('big', 'كبير'), ''], ['m', "<math><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup></math>", 'k', "<math><msup><mn>10</mn><mn>3</mn></msup></math>"], ['µ', "<math><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup></math>", 'M', "<math><msup><mn>10</mn><mn>6</mn></msup></math>"], ['n', "<math><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>9</mn></mrow></msup></math>", 'G', "<math><msup><mn>10</mn><mn>9</mn></msup></math>"], ['p', "<math><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>12</mn></mrow></msup></math>", 'cm²', "<math><mrow><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>4</mn></mrow></msup><mtext> </mtext><msup><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mn>2</mn></msup></mrow></math>"]])}
          ${hand('small m is milli, big M is mega', 'الـ m الصغيرة ملي، والـ M الكبيرة ميجا', 1)}`),
        page(html`<${H2}>${t('Unit traps', 'فخاخ الوحدات')}</${H2}><${Pick} id="un" items=${UNITS} ask=${['Convert it in your head, then pick.', 'حوّلها في دماغك، وبعدين اختار.']} />
          ${hand('write the SI value beside every given number first', 'اكتب القيمة بالوحدات الدولية جنب كل رقم الأول')}`),
        page(html`<${H2}>${t('Which formula do I use?', 'أستخدم أنهي قانون؟')}</${H2}><${Pick} id="wf" items=${WHICH} ask=${['What is given? What is asked? The formula has only those letters.', 'معاك إيه وعايز إيه؟ القانون الصح فيه الحروف دي بس.']} />`),
        page(html`<${H2}>${t('Misprints in the class files ‡', 'غلطات طباعة في ملفات المادة ‡')}</${H2}>
          ${TB('1fr 88px 104px', [[t('Where', 'فين'), t('Printed', 'المكتوب'), t('Correct', 'الصح')],
            [t('Unit of ε₀', 'وحدة السماحية'), LR('C² N/m²'), LR('C²/(N·m²)')],
            [t('Bank Q36: plate area', 'البنك س36: المساحة'), "<math><mrow><mn>2</mn><mo>×</mo><msup><mn>10</mn><mn>4</mn></msup></mrow></math>", "<math><mrow><mn>2</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>4</mn></mrow></msup><mtext> </mtext><msup><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mn>2</mn></msup></mrow></math>"],
            [t('Sphere, 26 µC, at 60 cm', 'الكرة عند 60 سم'), LR('469 kN/C'), LR('649 kN/C')],
            [t('Sheet 1 Q6: F<sub>y</sub>', 'شيت 1 س6: المركبة الرأسية'), LR('cos 60°'), LR('sin 60°')],
            [t('Sheet 2 Q8: mass', 'شيت 2 س8: الكتلة'), t('electron', 'إلكترون'), t('proton', 'بروتون')],
            [t('Solenoid, 1 mm wire', 'الـ solenoid بسلك 1 مم'), "<math><mrow><mn>1.02</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>2</mn></mrow></msup></mrow></math>", "<math><mrow><mn>1.02</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>4</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">T</mi><mspace></mspace></mrow></mrow></math>"],
            [t('Bank Q91: key letter', 'البنك س91: حرف الإجابة'), 'A', 'D (' + '0.061 A)'],
            [t('Bank Q96: k', 'البنك س96: قيمة k'), "<math><mrow><mn>3</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup></mrow></math>", "<math><mrow><mn>3</mn><mo>×</mo><msup><mn>10</mn><mn>6</mn></msup></mrow></math>"],
            [t('Resistors in choices', 'المقاومات في الاختيارات'), 'W', 'Ω']])}
          ${p('Do your own calculation, then look for the nearest choice. If only the misprint is there, that is the one they mean.', 'احسب بنفسك، وبعدين دوّر على أقرب اختيار. لو الغلطة المطبوعة بس هي اللي موجودة، يبقى يقصدوها.')}`),
        page(html`<${H2}>${t('Not settled: ask the doctors', 'لسه مش محسومة: اسأل الدكاترة')}</${H2}>
          <${Box} kind="exam" title=${t('Finals Jan 22/23, 23/24, 24/25', 'فاينل يناير 22/23 و 23/24 و 24/25')}>${p('"Faraday\'s law states that an induced emf is proportional to the rate of change of the magnetic <b>field</b>." The site answers <b>False</b>: the slides and the book say <b>flux</b>, and bank Q92 lists "field" as a wrong choice. But pencil marks on two papers and one student solution say True. No official key.', 'الجملة بتقول إن الـ emf طردي مع معدل تغير <b>المجال</b> <bdi dir="ltr">(field)</bdi>. الموقع بيقول <b>غلط</b>: السلايدز والكتاب بيقولوا <b>الفيض</b>، والبنك في س92 حاطط كلمة field كاختيار غلط. بس علامات قلم على ورقتين وحل طالب بيقولوا صح، ومفيش إجابة رسمية.')}</${Box}>
          <${Box} kind="exam" title=${t('Final Jan 24/25, Q1.6', 'فاينل يناير 24/25، س1 رقم 6')}>${p('Solenoid of 1 mm wire, 0.081 A: <b>no choice is exactly right</b>. The numbers give 1.02 × 10⁻⁴ T ‡; the slide and the choice print 1.02 × 10⁻². The site marks that one.', 'سؤال الـ solenoid بسلك 1 مم: <b>مفيش اختيار مظبوط</b>. الحساب <bdi dir="ltr">1.02 × 10⁻⁴ T</bdi> ‡، والسلايد والاختيار <bdi dir="ltr">1.02 × 10⁻²</bdi>، والموقع معلّم عليه.')}</${Box}>
          <${Box} kind="exam" title=${t('Question bank Q75', 'بنك الأسئلة س75')}>${p('Five R in series, five C in parallel. The printed key says RC. The figure gives 5R × 5C = 25RC, so the site picks "none of these" ‡.', 'خمس مقاومات series وخمس مكثفات parallel. الإجابة المطبوعة RC، والرسمة بتدي <bdi dir="ltr">5R × 5C = 25RC</bdi>، فالموقع بيختار none of these ‡.')}</${Box}>`),

        // 14 to 41 the lectures
        know(1, ['Charge, force, signs', 'شحنة وقوة وإشارات'], [
          ['Same signs <b>repel</b>, opposite signs <b>attract</b>.', 'المتشابه <b>بيتنافر</b> والمختلف <b>بيتجاذب</b>.'],
          ['Charge is <b>conserved</b>: rubbing moves electrons. Charge is <b>quantized</b>: q = ±Ne.', 'الشحنة <b>محفوظة</b>: الدعك بينقل إلكترونات. و<b>مكممة</b>: ' + LR('q = ±Ne')],
          ['Coulomb: directly to the <b>product</b>, inversely to the <b>square</b> of the distance, along the line between them.', 'كولوم: طردي مع <b>حاصل الضرب</b>، وعكسي مع <b>مربع</b> المسافة، وعلى الخط الواصل.'],
          ['The two forces are <b>equal and opposite</b>, even if the charges differ.', 'القوتين <b>متساويتين وعكس بعض</b> حتى لو الشحنات مختلفة.'],
          ['Two equal charges: a third feels zero force <b>midway</b> between them.', 'شحنتين زي بعض: التالتة قوتها صفر في <b>النص</b> بالظبط.'],
          ['Several forces: put sizes in the law, take directions from the drawing, then add x and y.', 'كذا قوة: عوّض بالمقدار، وخد الاتجاه من الرسمة، وبعدين اجمع x لوحدها و y لوحدها.']]),
        page(html`<${LT} n=${1} /><${H2}>${t('What happens to F?', 'القوة هيحصل لها إيه؟')}</${H2}>
          <${Match} id="l1r" left=${A ? ['المسافة × 3', 'المسافة ÷ 2', 'شحنة واحدة × 2', 'الشحنتين × 2، والمسافة × 2', 'الشحنتين × 2، والمسافة ÷ 2'] : ['r × 3', 'r ÷ 2', 'one q × 2', 'both q × 2, r × 2', 'both q × 2, r ÷ 2']} right=${['16 F', 'F', 'F/9', '4 F', '2 F']} answer=${[2, 3, 4, 1, 0]} />
          ${watch('"Proportional to the <b>sum</b> of the charges" came in two finals. It is <b>False</b>: the law has the <b>product</b>.', 'جملة إن القوة طردية مع <b>مجموع</b> الشحنات جت في فاينلين، وهي <b>غلط</b>: القانون فيه <b>حاصل الضرب</b>.')}
          ${hand('no sign in the formula: the sign only picks the arrow', 'الإشارة ماتدخلش القانون، هي بس بتحدد السهم')}`),

        know(2, ['The field at a point', 'المجال عند نقطة'], [
          ['E = F/q₀: the <b>force</b> on a small positive <b>test charge</b>. The charge of the test charge does not matter.', 'المجال هو <b>القوة</b> على شحنة اختبار صغيرة موجبة مقسومة عليها. قيمة شحنة الاختبار مش بتفرق.'],
          ['A positive charge is pushed <b>along E</b>, a negative one <b>against E</b>.', 'الموجبة بتتزق <b>مع المجال</b>، والسالبة <b>عكسه</b>.'],
          ['Field of a charge: outward from +, inward to −.', 'مجال الشحنة خارج من الموجبة وداخل على السالبة.'],
          ['Lines leave + and end on −. <b>Close lines = strong field.</b> Number of lines ∝ charge ‡.', 'الخطوط بتخرج من الموجب وتنتهي على السالب. <b>قريبة يعني قوي</b>. وعددها على قد الشحنة ‡.'],
          ['Field zero: same signs, between them. Opposite signs, outside, beside the smaller ‡.', 'المجال صفر: نفس الإشارة بينهم، ومختلفين بره ناحية الأصغر ‡.'],
          ['Far from a dipole E falls as <b>1/y³</b>, faster than 1/r².', 'بعيد عن الـ dipole المجال بيقل مع <b>مكعب</b> المسافة، أسرع من شحنة واحدة.']]),
        fig('ph-read-lines', 'Three figures of the sheet and the bank', 'تلات رسومات من الشيت والبنك'),
        page(html`<${LT} n=${2} /><${H2}>${t('True or false, as the finals print it', 'صح وغلط بنص الفاينل')}</${H2}>
          <${TFq} id="l2t" items=${[
            ['An electric field is most directly related to the charge carried by a test charge.', false, 'To the force on it.', 'بالقوة عليها، مش بشحنتها.'],
            ['A charge +q is placed at (0,1) and a charge −q is placed at (0,−1) the direction of the field at (1,0) is in the negative y axis.', true, 'The x parts cancel, both y parts point down.', 'الأفقي بيلغي بعضه، والرأسي لتحت.'],
            ['The direction of the flow of the electric field can be determined by the sign of the charge.', true, 'Out of +, into −.', 'خارج من الموجب وداخل على السالب.']]} />
          ${hand('6 lines into q₁, 18 out of q₂: the ratio is 1/3', 'داخل 6 خطوط وخارج 18: النسبة تلت')}`),

        know(3, ['Count what is inside', 'عدّ اللي جوه بس'], [
          ['Gauss: the total flux through a <b>closed</b> surface = net charge <b>inside</b> ÷ ε₀. No 4π in it.', 'جاوس: الفيض الكلي من سطح <b>مقفول</b> = صافي الشحنة <b>اللي جوه</b> على السماحية. ومفيهوش ' + LR('4π') + '.'],
          ['It does <b>not</b> depend on the shape, the size, or where the charge sits inside.', 'الفيض <b>مش</b> بيعتمد على الشكل ولا الحجم ولا مكان الشحنة جوه.'],
          ['A charge outside adds <b>zero</b>: its lines enter and leave.', 'الشحنة اللي بره بتضيف <b>صفر</b>: خطوطها بتدخل وتخرج.'],
          ['Flux through a flat surface: EA cos θ, with θ from the <b>normal</b>.', 'فيض السطح المستوي: ' + LR('EA cos θ') + ' والزاوية مع <b>العمودي</b>.'],
          ['Solid sphere: compare <b>r with a</b> first. Outside use r², inside use r/a³.', 'الكرة المصمتة: قارن <b>r بـ a</b> الأول. بره بمربع المسافة، وجوه القانون التاني.'],
          ['Greatest field: at the <b>surface</b>. At the centre: zero.', 'أكبر مجال عند <b>السطح</b>، وفي المركز صفر.']]),
        fig('ph-gauss-sphere', 'Walk from the centre of the sphere to the outside', 'امشي من مركز الكرة لبره'),
        page(html`<${LT} n=${3} /><${H2}>${t('One sphere, four distances', 'كرة واحدة وأربع مسافات')}</${H2}>
          ${p('Q = 26 µC, radius a = 0.4 m. Match each distance with its field.', 'شحنتها 26 ميكرو ونصف قطرها 0.4 متر.')}
          <${Match} id="l3s" left=${A ? ['عند المركز', 'على 0.1 متر، جوه', 'على 0.4 متر، السطح', 'على 0.6 متر، بره'] : ['centre', '0.1 m, inside', '0.4 m, surface', '0.6 m, outside']} right=${['649 kN/C', '0', '365 kN/C', '1460 kN/C']} answer=${[1, 2, 3, 0]} />
          ${M("<span class=\"mw\"><math><msub><mi>E</mi><mrow><mi>i</mi><mi>n</mi></mrow></msub></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>k</mi><mi>e</mi></msub><mi>Q</mi><mi>r</mi></mrow><msup><mi>a</mi><mn>3</mn></msup></mfrac></mstyle></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>8.99</mn><mo>×</mo><msup><mn>10</mn><mn>9</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>26</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow><msup><mn>0.4</mn><mn>3</mn></msup></mfrac></mstyle></mrow></math></span>")}
          ${watch('Finals asked 0.6 m (649), and a 20 µC, 0.3 m sphere at its surface: 2 × 10⁶ N/C.', 'الفاينلات سألت على 0.6 متر، وعلى سطح كرة 20 ميكرو و 0.3 متر: <bdi dir="ltr">2 × 10⁶ N/C</bdi>.')}`),

        know(4, ['Store, share, change', 'خزّن ووزّع وغيّر'], [
          ['C = Q/ΔV, the charge on <b>one</b> plate over the voltage. 1 F = 1 C/V.', 'السعة هي الشحنة على <b>لوح واحد</b> على الجهد. ' + LR('1 F = 1 C/V')],
          ['C belongs to the <b>shape</b>: double Q and ΔV doubles too, C stays.', 'السعة من <b>الشكل</b>: لو ضاعفت الشحنة الجهد بيتضاعف والسعة ثابتة.'],
          ['C = ε₀A/d: bigger area, smaller gap or higher ε gives more.', 'مساحة أكبر أو مسافة أقل أو مادة أعلى سماحية يعني سعة أكبر.'],
          ['<b>Parallel:</b> same V, charges add, C<sub>eq</sub> is <b>greater</b> than each.', 'في الـ <b>parallel</b>: نفس الجهد، والشحنات بتتجمع، والمكافئة <b>أكبر</b> من أي واحد.'],
          ['<b>Series:</b> same Q, voltages add, C<sub>eq</sub> is <b>less</b> than each.', 'في الـ <b>series</b>: نفس الشحنة، والجهود بتتجمع، والمكافئة <b>أصغر</b> من أي واحد.'],
          ['n equal in series: C/n. In parallel: nC.', 'لو كلهم زي بعض: series اقسم على العدد، و parallel اضرب.']]),
        fig('ph-cap-two', 'The same 5 and 12 µF: parallel, then series', 'نفس المكثفين 5 و 12: مرة parallel ومرة series'),
        page(html`<${LT} n=${4} /><${H2}>${t('C: doubled, the same or halved?', 'السعة: ضعف ولا زي ما هي ولا نص؟')}</${H2}>
          <${Sort} id="l4s" bins=${[['×2', '×2'], ['=', t('same', 'زي ما هي')], ['÷2', '÷2']]} items=${[
            [t('plate area doubled', 'مساحة اللوح اتضاعفت'), 0], [t('area and separation both doubled', 'المساحة والمسافة الاتنين اتضاعفوا'), 1], [t('separation doubled', 'المسافة اتضاعفت'), 2], [t('permittivity doubled', 'السماحية اتضاعفت'), 0], [t('charge doubled', 'الشحنة اتضاعفت'), 1], [t('separation halved', 'المسافة بقت النص'), 0]]} />
          ${watch('Charge doubled: C is the same but the <b>field E is doubled</b>. That was the answer in January 2023/24.', 'الشحنة اتضاعفت: السعة زي ما هي، بس <b>المجال E بيتضاعف</b>. ودي كانت الإجابة في يناير 2023/24.')}`),

        know(5, ['Every one-line question', 'أسئلة السطر الواحد'], [
          ['Q = It: 1 C = 1 A·s, 1 A = 1 C/s. An <b>ampere-hour is a charge</b>.', 'الشحنة تيار في زمن: ' + LR('1 C = 1 A·s') + '. والـ ampere-hour <b>وحدة شحنة</b>.'],
          ['Changing current: integrate. i = 3t² − t from 1 s to 2 s gives <b>5.5 C</b>.', 'لو التيار بيتغير: كامل. مثال ' + LR('i = 3t² − t') + ' من ثانية لاتنين بيدي <b>5.5</b> كولوم.'],
          ['R = ρl/A. Conductivity is 1/<b>resistivity</b>, not 1/resistance.', 'الـ conductivity هي مقلوب <b>الـ resistivity</b>، مش مقلوب المقاومة.'],
          ['ΔV = IR: voltage and current are <b>directly</b> proportional.', 'أوم: الجهد والتيار <b>طردي</b>.'],
          ['Power is the rate of using energy, in <b>watts</b>.', 'القدرة معدل استهلاك الطاقة، ووحدتها <b>watt</b>.'],
          ['More resistors in <b>parallel</b>: R falls, current <b>rises</b>. In <b>series</b>: the opposite.', 'مقاومات أكتر <b>parallel</b>: المقاومة تقل والتيار <b>يزيد</b>. والـ <b>series</b> العكس.'],
          ['emf = the <b>maximum</b> voltage of the battery. Under load: ΔV = ε − Ir.', 'الـ emf هي <b>أقصى</b> جهد للبطارية. وهي شغالة: ' + LR('ΔV = ε − Ir')]]),
        fig('ph-add-resistor', 'Add one more 20 Ω resistor: series against parallel', 'زوّد مقاومة كمان: series ولا parallel'),
        page(html`<${LT} n=${5} /><${H2}>${t('Five finals in five sentences', 'خمس فاينلات في خمس جمل')}</${H2}>
          <${TFq} id="l5t" items=${[
            ['Conductivity is equal to 1/resistance.', false, '1/resistivity.', 'مقلوب الـ resistivity.'],
            ['Adding more resistors to a parallel circuit decrease the current.', false, 'R falls, so I rises.', 'المقاومة بتقل فالتيار بيزيد.'],
            ["Ohm's law states that the potential difference ΔV across a resistor is inversely proportional to the current I flowing through the resistor.", false, 'Directly.', 'طردي.']]} />`),
        page(html`<${H2}>${t('And the other two', 'والجملتين الباقيين')}</${H2}>
          <${TFq} id="l5t2" items=${[
            ['The electromotive force (emf) ε of a battery is the maximum possible voltage that the battery can provide between its terminals.', true, 'The definition itself.', 'ده التعريف نفسه.'],
            ['Adding more resistors to a series circuit increase the current.', false, 'R grows, so I falls.', 'المقاومة بتزيد فالتيار بيقل.']]} />`),

        know(6, ['Two rules, four signs', 'قاعدتين وأربع إشارات'], [
          ['<b>Junction:</b> what enters = what leaves (charge is conserved).', 'عند الـ <b>junction</b>: الداخل = الخارج (الشحنة محفوظة).'],
          ['<b>Loop:</b> all the ΔV around a closed loop add to zero (energy is conserved).', 'في الـ <b>loop</b>: مجموع فروق الجهد صفر (الطاقة محفوظة).'],
          ['Resistor: with the current −IR, against it +IR.', 'المقاومة: مع التيار ' + LR('−IR') + ' وعكسه ' + LR('+IR')],
          ['Battery: from − to + is +ε, from + to − is −ε. The current does not matter.', 'البطارية: من السالب للموجب ' + LR('+ε') + ' والعكس ' + LR('−ε') + '، والتيار مالوش دعوة.'],
          ['A <b>negative</b> current: the real direction is opposite to your arrow. Keep the sign while solving.', 'تيار <b>سالب</b>: الاتجاه الحقيقي عكس سهمك. سيب الإشارة وإنت بتعوّض.'],
          ['τ = RC in <b>seconds</b>; the battery does not matter. After one τ: 63.2% charged.', 'الـ time constant <b>بالثانية</b>، والبطارية مالهاش دعوة. وبعد مرة واحدة منه بيشحن ' + LR('63.2%')],
          ['Steady state: a full capacitor, so <b>no current</b> in its branch.', 'حالة steady: المكثف مليان، يبقى <b>مفيش تيار</b> في فرعه.']]),
        fig('ph-kvl-signs', 'The four signs: which way do you cross?', 'الإشارات الأربعة: إنت معدّي في أنهي اتجاه؟'),
        page(html`<${LT} n=${6} /><${H2}>${t('The time constant', 'الـ time constant')}</${H2}>${mq('l6a', /6\.00 MΩ resistor and a 4\.00-µF/)}${mq('l6b', /time constant RC has units/)}
          ${hand('three arrows all leaving a junction: I₁ + I₂ + I₃ = 0', 'تلات أسهم خارجين كلهم: مجموعهم صفر')}`),

        know(7, ['Moving, and crossing', 'لازم حركة، ولازم تقطع الخطوط'], [
          ['F = |q|vB sin θ. At rest: <b>zero</b>. Along or against B: <b>zero</b>. At 90°: maximum.', 'القوة على شحنة ساكنة <b>صفر</b>، ومع المجال أو عكسه <b>صفر</b>، وعمودية أكبر ما يمكن.'],
          ['A wire is the same: F = ILB sin θ.', 'السلك زيها بالظبط: ' + LR('F = ILB sin θ')],
          ['Direction: fingers along v, curl to B, thumb = force on a <b>positive</b> charge. Electron: reverse.', 'الاتجاه: الصوابع مع السرعة، اتنيها ناحية المجال، والإبهام القوة على <b>الموجبة</b>. والإلكترون اعكس.'],
          ['1 T = 1 N/(A·m) = 1 kg/(C·s) = 10⁴ G.', 'التسلا: <span class="ltr">1 T = 1 N/(A·m) = 1 kg/(C·s) = 10⁴ G</span>'],
          ['B turns a charge but does <b>no work</b>: the speed stays the same.', 'المجال بيلفّ الشحنة بس <b>مش بيعمل شغل</b>، والسرعة ثابتة.'],
          ['µ = NIA in A·m². τ = µB sin θ, θ from the <b>normal</b> of the loop.', 'العزم ' + LR('µ = NIA') + ' بوحدة ' + LR('A·m²') + '، والزاوية مع <b>العمودي</b> على الملف.']]),
        fig('ph-vb-directions', "The lecture's drawings: proton, then electron", 'رسومات المحاضرة: مرة proton ومرة electron'),
        page(html`<${LT} n=${7} /><${H2}>${t('Zero or maximum force?', 'القوة صفر ولا أكبر ما يمكن؟')}</${H2}>
          <${Sort} id="l7s" bins=${[['0', t('zero', 'صفر')], ['max', t('maximum', 'أكبر ما يمكن')]]} items=${[
            [t('electron moving north, field south', 'إلكترون ماشي شمال والمجال جنوب'), 0], [t('wire perpendicular to the field', 'سلك عمودي على المجال'), 1], [t('charge at rest in a strong field', 'شحنة واقفة في مجال قوي'), 0], [t('wire parallel to the field lines', 'سلك موازي لخطوط المجال'), 0], [t('proton crossing the field at 90°', 'بروتون قاطع المجال عمودي'), 1], [t('velocity antiparallel to B', 'سرعة عكس اتجاه المجال'), 0]]} />
          ${watch('"Torque is the force to rotate an object about some axis" is the slide\'s own sentence, so the site answers <b>True</b>. ‡ Strictly, torque is a turning <b>effect</b>, in N·m.', 'جملة الـ torque <span class="ltr">"the force to rotate an object about some axis"</span>هي نص السلايد، فالموقع بيقول <b>صح</b>. ‡ وبالدقة هو <b>تأثير</b> قوة بيلفّ، مش قوة.')}`),

        know(8, ['One formula in every final', 'قانون واحد في كل فاينل'], [
          ['Solenoid: B = µ₀NI/L inside. Outside: 0.', 'الـ solenoid: جوه ' + LR('B = µ₀NI/L') + ' وبره صفر.'],
          ['n = N/L is turns per <b>metre</b>. The radius of the coil does not matter.', 'الـ n عدد اللفات في <b>المتر</b>، ونصف قطر الملف مش بيفرق.'],
          ['Only the wire\'s diameter d given: n = 1/d.', 'لو مديك قطر السلك بس: ' + LR('n = 1/d')],
          ['Current asked: I = BL/(µ₀N).', 'لو عايز التيار: ' + LR('I = BL/(µ₀N)')],
          ['Long wire: B = µ₀I/2πr, circles around the wire.', 'سلك طويل: ' + LR('B = µ₀I/2πr') + ' ودواير حواليه.'],
          ['Parallel currents: same direction <b>attract</b>, opposite <b>repel</b>.', 'تيارين متوازيين: نفس الاتجاه <b>تجاذب</b>، وعكس بعض <b>تنافر</b>.']],
          hand('the finals asked only the solenoid; wires and loops are in the book', 'الفاينلات سألت في الـ solenoid بس، والأسلاك في الكتاب')),
        page(html`<${LT} n=${8} /><${H2}>${t('Find B, then find I', 'هات المجال، وبعدين التيار')}</${H2}>${mq('l8a', /500 turns is 0\.1 m long and carries a current of 4 A/)}${mq('l8b', /15-cm long wound with 100 turns/)}`),

        know(9, ['A changing flux', 'فيض بيتغير'], [
          ['Faraday: the emf is proportional to the rate of change of the magnetic <b>flux</b>.', 'فاراداي: الـ emf طردي مع معدل تغير <b>الفيض</b> المغناطيسي.'],
          ['Φ = BA cos θ: change B, the area or the angle and you get an emf.', 'الفيض ' + LR('BA cos θ') + ': غيّر المجال أو المساحة أو الزاوية تاخد emf.'],
          ['A strong field that does <b>not</b> change gives <b>nothing</b>.', 'مجال قوي بس <b>ثابت</b> مش بيدي <b>حاجة</b>.'],
          ['Lenz: the induced current opposes the <b>change</b> in the flux, not the flux itself.', 'لنز: التيار المتولد بيعاكس <b>التغير</b> في الفيض، مش الفيض نفسه.'],
          ['Rate × 4 gives emf <b>× 4</b>.', 'المعدل في أربعة يعني الـ emf <b>في أربعة</b>.'],
          ['Book only: moving bar ε = Bℓv; inductor ε = −L dI/dt, in henry.', 'في الكتاب بس: قضيب متحرك ' + LR('ε = Bℓv') + ' والملف ' + LR('ε = −L dI/dt') + ' ووحدته henry.']]),
        fig('ph-lenz', "Lenz's law: all four cases", 'قانون لنز: الأربع حالات'),
        page(html`<${LT} n=${9} /><${H2}>${t('Is there an emf?', 'فيه emf ولا لأ؟')}</${H2}>
          <${Sort} id="l9s" bins=${[['emf', 'emf'], ['0', t('no emf', 'مفيش')]]} items=${[
            [t('the field falls to zero in 0.3 s', 'المجال بينزل لصفر في 0.3 ثانية'), 0], [t('a loop at rest in a steady strong field', 'ملف واقف في مجال قوي ثابت'), 1], [t('a loop turned over in a steady field', 'ملف بيتقلب في مجال ثابت'), 0], [t('a magnet resting inside a coil', 'مغناطيس واقف جوه ملف'), 1], [t('a loop pulled out of the field', 'ملف بيتشد بره المجال'), 0], [t('a magnet moving away from a coil', 'مغناطيس بيبعد عن ملف'), 0]]} />
          ${watch('A final printed: the rate <b>quadruples</b>, so the emf <b>doubles</b>. False: it quadruples too.', 'جملة في فاينل: المعدل بقى <b>أربع أضعاف</b> فالـ emf <b>اتضاعف</b>. غلط: بيبقى أربع أضعاف برضه.')}`),

        know(10, ['Read the equation', 'اقرا المعادلة'], [
          ['E and B are perpendicular to each other and to the motion. <b>Transverse</b>, no medium needed.', 'المجالين عموديين على بعض وعلى الحركة. موجة <b>مستعرضة</b> ومش محتاجة وسط.'],
          ['E × B points where the wave goes.', 'حاصل ضرب E في B الاتجاهي بيشاور على اتجاه الموجة.'],
          ['E/B = c for every frequency, so <b>divide</b> by c to get B.', 'النسبة بين المجالين هي سرعة الضوء دايمًا، يبقى <b>اقسم</b> على c عشان تجيب B.'],
          ['In cos(kx − ωt): k sits beside x, ω sits beside t.', 'جوه الـ cos: الـ k جنب x، والـ ω جنب t.'],
          ['ω is not f: ω = 2πf. And k is not 1/λ: k = 2π/λ.', 'الأوميجا مش هي التردد: ' + LR('ω = 2πf') + '، و k مش مقلوب الطول: ' + LR('k = 2π/λ')],
          ['Book only: intensity I = E²<sub>max</sub>/2µ₀c, pressure I/c (absorbed) or 2I/c (reflected).', 'في الكتاب بس: الشدة ' + LR('E²<sub>max</sub>/2µ₀c') + ' والضغط ' + LR('I/c') + ' للامتصاص و ' + LR('2I/c') + ' للانعكاس.']]),
        page(html`<${LT} n=${10} /><${H2}>${t('Everything from k and E', 'كل حاجة من k و E')}</${H2}>
          ${p('You see E = 100 cos(10⁷x − ωt). Match each thing with the way to get it.', 'قدامك <span class="ltr">E = 100 cos(10⁷x − ωt)</span>وصّل كل حاجة بطريقة حسابها.')}
          <${Match} id="l10m" left=${A ? ['سعة B', 'الطول الموجي', 'التردد', 'الأوميجا', 'الزمن الدوري'] : ['B amplitude', 'wavelength λ', 'frequency f', 'ω', 'period T']} right=${['c / λ', '100 / c', 'c × 10⁷', '1 / f', '2π / 10⁷']} answer=${[1, 4, 0, 2, 3]} />
          ${watch('Using f = 10⁷ is the classic slip. The number beside x is <b>k</b>, in rad/m.', 'الغلطة المشهورة إنك تاخد <bdi dir="ltr">10⁷</bdi> كتردد. الرقم اللي جنب x هو <b>k</b>.')}`),

        // 43 onwards: the written problems
        page(html`
          <${H2}>${t('The problems that always come up', 'المسائل اللي بترجع كل مرة')}</${H2}>
          ${p('Eight kinds. Each one has a recipe, the real exam problems solved step by step, and a new one to try alone.', 'تمن أنواع. كل نوع له طريقة، وبعدها مسائل الفاينل خطوة خطوة، وبعدها مسألة جديدة تحلها لوحدك.')}
          <${Meth} title=${t('How to write any answer (our advice)', 'إزاي تكتب أي حل (نصيحة من عندنا)')} items=${L([
            ['<b>Given:</b> copy every number in SI units.', '<b>المعطيات:</b> كل رقم بالوحدات الدولية.'],
            ['<b>Drawing:</b> arrows for forces, fields or currents.', '<b>الرسمة:</b> أسهم القوى أو المجالات أو التيارات.'],
            ['<b>Law:</b> write it in letters first.', '<b>القانون:</b> اكتبه بالحروف الأول.'],
            ['<b>Numbers:</b> substitute, then calculate.', '<b>التعويض:</b> وبعده الحساب.'],
            ['<b>Answer:</b> with its unit, and its direction if it is a vector.', '<b>الناتج:</b> بوحدته، واتجاهه لو متجه.'],
            ['<b>Check:</b> does the junction add up? Do the volts add up?', '<b>المراجعة:</b> التيارات مظبوطة؟ الجهود مجموعها صح؟']])} />
          <${Talk} who="lens">${X('A wrong number with the right law still shows me what you know. A bare number shows nothing.', 'رقم غلط وفوقه قانون صح بيوريني إنك فاهم. رقم لوحده مابيقولش حاجة.')}</${Talk}>`, t('The written problems', 'المسائل')),

        /* A · Kirchhoff */
        page(html`<${Tag}>${t('Type 1 · in all 5 finals', 'النوع 1 · في الخمس فاينلات')}</${Tag}><${H2}>${t('Kirchhoff circuits', 'دواير كيرشوف')}</${H2}>
          <${Meth} title=${t('Recipe', 'الطريقة')} items=${L([
            ['Draw an arrow for every current. Any direction will do.', 'ارسم سهم لكل تيار، وأي اتجاه ينفع.'],
            ['Write <b>one junction</b> equation: in = out.', 'اكتب معادلة <b>junction واحدة</b>: الداخل = الخارج.'],
            ['Walk around <b>two loops</b>. With the current −IR, against it +IR; battery − to + is +ε.', 'لفّ في <b>لفّتين</b>. مع التيار ' + LR('−IR') + ' وعكسه ' + LR('+IR') + '، والبطارية من السالب للموجب ' + LR('+ε')],
            ['Start with the loop that has <b>one unknown</b>, if there is one.', 'ابدأ باللفّة اللي فيها <b>مجهول واحد</b> لو موجودة.'],
            ['Check: put the currents back in the junction.', 'راجع: عوّض بالتيارات في الـ junction.']])} />
          ${watch('With an <b>ammeter</b>, one current is already known. With a <b>capacitor</b> in steady state, its branch carries zero.', 'لو فيه <b>أميتر</b> يبقى تيار معروف جاهز. ولو فيه <b>مكثف</b> والحالة steady، تيار فرعه صفر.')}`),
        page(html`<${Ask} src="Final January 2025/2026 · 10 marks" q="The ammeter shown in Figure below reads 2.00 A. Find I₁, I₂ and ε." />
          ${Ammeter('7.00 Ω', '15.0 V', '5.00 Ω', '2.00 Ω')}
          <${Steps} id="k1" steps=${[
            ['Junction on the left:', 'الـ junction اللي على الشمال:', "<math><mrow><msub><mi>I</mi><mn>1</mn></msub><mo>+</mo><msub><mi>I</mi><mn>2</mn></msub><mo>=</mo><mn>2.00</mn></mrow></math>"],
            ['Upper loop, only I₁ is unknown:', 'اللفّة اللي فوق، مجهول واحد:', "<span class=\"mw\"><math><mrow><mn>15.0</mn><mo>−</mo><mn>7.00</mn><msub><mi>I</mi><mn>1</mn></msub><mo>−</mo><mn>5.00</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2.00</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>0</mn></mrow></math></span>", "<math><mrow><msub><mi>I</mi><mn>1</mn></msub><mo>=</mo><mn>5.0</mn><mi>/</mi><mn>7.00</mn><mo>=</mo><mn>0.714</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>"],
            ['Back to the junction:', 'ارجع للـ junction:', "<math><mrow><msub><mi>I</mi><mn>2</mn></msub><mo>=</mo><mn>2.00</mn><mo>−</mo><mn>0.714</mn><mo>=</mo><mn>1.29</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>"],
            ['Lower loop:', 'اللفّة اللي تحت:', "<span class=\"mw\"><math><mrow><mi>ε</mi><mo>−</mo><mn>2.00</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1.29</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>−</mo><mn>5.00</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2.00</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>0</mn></mrow></math></span>", "<math><mrow><mi>ε</mi><mo>=</mo><mn>12.6</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow></mrow></math>"]]} />`),
        page(html`<${Ask} src="Final August 2022/2023 · 6 marks" q="The ammeter reads 3.00 A. Find I₁, I₂ and ε. (Same figure: 5.00 Ω and 15.0 V on top, 4.00 Ω and the ammeter in the middle, 1.00 Ω and ε at the bottom.)" />
          <${Calc} id="k2" rows=${[
            { en: 'I₁', ar: 'التيار الأول', u: 'A', v: 0.6, s: '0.600', how: ["<span class=\"mw\"><math><msub><mi>I</mi><mn>1</mn></msub></math> <math><mrow><mrow></mrow><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>15.0</mn><mo>−</mo><mn>4.00</mn><mo>×</mo><mn>3.00</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>/</mi><mn>5.00</mn></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>0.600</mn></mrow></math></span>"] },
            { en: 'I₂', ar: 'التيار التاني', u: 'A', v: 2.4, s: '2.40', how: ["<math><mrow><msub><mi>I</mi><mn>2</mn></msub><mo>=</mo><mn>3.00</mn><mo>−</mo><mn>0.600</mn><mo>=</mo><mn>2.40</mn></mrow></math>"] },
            { en: 'ε', ar: 'الـ emf', u: 'V', v: 14.4, s: '14.4', how: ["<span class=\"mw\"><math><mi>ε</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mn>1.00</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2.40</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>+</mo><mn>4.00</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>3.00</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>14.4</mn></mrow></math></span>"] }]} />
          ${ours}
          ${p('Top: 10.0 Ω and 18.0 V. Middle: 2.00 Ω, the ammeter reads 3.00 A. Bottom: 5.00 Ω and ε.', 'فوق: 10 أوم و 18 فولت. في النص: 2 أوم والأميتر قاري 3 أمبير. تحت: 5 أوم والبطارية المجهولة.')}
          <${Calc} id="k3" rows=${[
            { en: 'I₁', ar: 'التيار الأول', u: 'A', v: 1.2, s: '1.20', how: ["<span class=\"mw\"><math><msub><mi>I</mi><mn>1</mn></msub></math> <math><mrow><mrow></mrow><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>18.0</mn><mo>−</mo><mn>6.00</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>/</mi><mn>10.0</mn></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>1.20</mn></mrow></math></span>"] },
            { en: 'I₂', ar: 'التيار التاني', u: 'A', v: 1.8, s: '1.80', how: ["<math><mrow><msub><mi>I</mi><mn>2</mn></msub><mo>=</mo><mn>3.00</mn><mo>−</mo><mn>1.20</mn><mo>=</mo><mn>1.80</mn></mrow></math>"] },
            { en: 'ε', ar: 'الـ emf', u: 'V', v: 15, s: '15.0', how: ["<math><mrow><mi>ε</mi><mo>=</mo><mn>9.00</mn><mo>+</mo><mn>6.00</mn><mo>=</mo><mn>15.0</mn></mrow></math>"] }]} />`),
        page(html`<${Ask} src="Final January 2023/2024 · 5 marks" q="Calculate the power delivered to each resistor shown in Figure below." />
          ${PowerC('50 V', '20 V')}
          <${Steps} id="k4" steps=${[
            ['Junction at the top:', 'الـ junction اللي فوق:', "<math><mrow><msub><mi>I</mi><mn>1</mn></msub><mo>=</mo><msub><mi>I</mi><mn>2</mn></msub><mo>+</mo><msub><mi>I</mi><mn>3</mn></msub></mrow></math>"],
            ['Left loop, then right loop:', 'اللفّة الشمال، وبعدها اليمين:', "<math><mrow><mn>50</mn><mo>−</mo><mn>2</mn><msub><mi>I</mi><mn>1</mn></msub><mo>−</mo><mn>2</mn><msub><mi>I</mi><mn>2</mn></msub><mo>=</mo><mn>0</mn></mrow></math>", "<math><mrow><mn>20</mn><mo>−</mo><mn>2</mn><msub><mi>I</mi><mn>3</mn></msub><mo>+</mo><mn>2</mn><msub><mi>I</mi><mn>2</mn></msub><mo>=</mo><mn>0</mn></mrow></math>"],
            ['Put I₃ = 10 + I₂ and I₁ = 10 + 2I₂ in the left loop:', 'عوّض في اللفّة الشمال:', "<math><mrow><mn>30</mn><mo>=</mo><mn>6</mn><msub><mi>I</mi><mn>2</mn></msub><mo separator=\"true\">,</mo><mspace width=\"1em\"></mspace><msub><mi>I</mi><mn>2</mn></msub><mo>=</mo><mn>5.0</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>", "<math><mrow><msub><mi>I</mi><mn>1</mn></msub><mo>=</mo><mn>20</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow><mo separator=\"true\">,</mo><mspace width=\"1em\"></mspace><msub><mi>I</mi><mn>3</mn></msub><mo>=</mo><mn>15</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>"],
            ['P = I²R, each with its own current:', 'القدرة، وكل مقاومة بتيارها:', "<math><mrow><mn>800</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">W</mi><mspace></mspace></mrow><mo separator=\"true\">,</mo><mtext> </mtext><mn>50</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">W</mi><mspace></mspace></mrow><mo separator=\"true\">,</mo><mtext> </mtext><mn>450</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">W</mi><mspace></mspace></mrow></mrow></math>"]]} />`),
        page(html`${ours}<${H2}>${t('Same circuit, 28 V and 10 V', 'نفس الدايرة، 28 و 10 فولت')}</${H2}>
          ${p('Three 2.0 Ω resistors again. 28 V on the left (plus up), 10 V on the right (plus down).', 'تلات مقاومات 2 أوم زي ما هم. الشمال 28 فولت والموجب فوق، واليمين 10 فولت والموجب تحت.')}
          <${Calc} id="k5" rows=${[
            { en: 'I₂ (middle)', ar: 'تيار النص', u: 'A', v: 3, s: '3.0', how: ["<math><mrow><msub><mi>I</mi><mn>3</mn></msub><mo>=</mo><mn>5</mn><mo>+</mo><msub><mi>I</mi><mn>2</mn></msub><mo separator=\"true\">,</mo><mspace width=\"1em\"></mspace><msub><mi>I</mi><mn>1</mn></msub><mo>=</mo><mn>5</mn><mo>+</mo><mn>2</mn><msub><mi>I</mi><mn>2</mn></msub></mrow></math>", "<math><mrow><mn>28</mn><mo>−</mo><mn>10</mn><mo>=</mo><mn>6</mn><msub><mi>I</mi><mn>2</mn></msub><mo separator=\"true\">,</mo><mspace width=\"1em\"></mspace><msub><mi>I</mi><mn>2</mn></msub><mo>=</mo><mn>3.0</mn></mrow></math>"] },
            { en: 'I₁ (left)', ar: 'تيار الشمال', u: 'A', v: 11, s: '11', how: ["<math><mrow><msub><mi>I</mi><mn>1</mn></msub><mo>=</mo><mn>11</mn><mo separator=\"true\">,</mo><mspace width=\"1em\"></mspace><msub><mi>I</mi><mn>3</mn></msub><mo>=</mo><mn>8.0</mn></mrow></math>"] },
            { en: 'Power, top', ar: 'القدرة فوق', u: 'W', v: 242, s: '242', how: ["<math><mrow><msub><mi>P</mi><mrow><mi>t</mi><mi>o</mi><mi>p</mi></mrow></msub><mo>=</mo><msup><mn>11</mn><mn>2</mn></msup><mo>×</mo><mn>2</mn><mo>=</mo><mn>242</mn></mrow></math>"] },
            { en: 'Power, middle', ar: 'القدرة في النص', u: 'W', v: 18, s: '18', how: ["<math><mrow><msub><mi>P</mi><mrow><mi>m</mi><mi>i</mi><mi>d</mi></mrow></msub><mo>=</mo><msup><mn>3</mn><mn>2</mn></msup><mo>×</mo><mn>2</mn><mo>=</mo><mn>18</mn></mrow></math>"] },
            { en: 'Power, bottom', ar: 'القدرة تحت', u: 'W', v: 128, s: '128', how: ["<math><mrow><msub><mi>P</mi><mrow><mi>b</mi><mi>o</mi><mi>t</mi></mrow></msub><mo>=</mo><msup><mn>8</mn><mn>2</mn></msup><mo>×</mo><mn>2</mn><mo>=</mo><mn>128</mn></mrow></math>"] }]} />
          ${hand('check: 28 × 11 + 10 × 8 = 388 = 242 + 18 + 128', 'راجع: قدرة البطاريتين 388 وات، وهي مجموع التلاتة')}`),
        page(html`<${Ask} src="Finals January 2024/2025 (10 marks) and January 2022/2023 (6 marks)" q="Under steady-state conditions, (a) find the unknown currents I₁, I₂ and I₃. (b) What is the charge on the capacitor?" />
          ${Multi('4.00 V', '8.00 V', '6.00 µF')}
          <${Box} kind="brain">${p('Cover the lowest branch with your hand. Why are you allowed to?', 'غطّي الفرع اللي تحت خالص بإيدك. ليه مسموح لك؟')}
            <${K.Reveal} id="k6r">${p('Steady state: the capacitor is full, so no current flows there. Two loops are left.', 'حالة steady يعني المكثف مليان ومفيش تيار في فرعه. فاضل لفّتين بس.')}</${K.Reveal}></${Box}>
          ${hand('hint: I₂ comes out negative. That is fine!', 'تلميح: التيار التاني هيطلع سالب، وده عادي!')}`),
        page(html`<${Tag}>${t('Finals 24/25 and 22/23', 'فاينل 24/25 و 22/23')}</${Tag}><${H2}>${t('The solution', 'الحل')}</${H2}>
          <${Steps} id="k6" steps=${[
            ['Junction c, then loop defcd, then loop cfgbc:', 'النقطة c، وبعدها لفّة defcd ولفّة cfgbc:', "<math><mrow><msub><mi>I</mi><mn>1</mn></msub><mo>+</mo><msub><mi>I</mi><mn>2</mn></msub><mo>=</mo><msub><mi>I</mi><mn>3</mn></msub></mrow></math>", "<math><mrow><mn>4</mn><mo>−</mo><mn>3</mn><msub><mi>I</mi><mn>2</mn></msub><mo>−</mo><mn>5</mn><msub><mi>I</mi><mn>3</mn></msub><mo>=</mo><mn>0</mn></mrow></math>", "<math><mrow><mn>3</mn><msub><mi>I</mi><mn>2</mn></msub><mo>−</mo><mn>5</mn><msub><mi>I</mi><mn>1</mn></msub><mo>+</mo><mn>8</mn><mo>=</mo><mn>0</mn></mrow></math>"],
            ['From the third, I₁ in terms of I₂:', 'من التالتة هات الأول بدلالة التاني:', "<math><mrow><msub><mi>I</mi><mn>1</mn></msub><mo>=</mo><mn>1.60</mn><mo>+</mo><mn>0.600</mn><msub><mi>I</mi><mn>2</mn></msub></mrow></math>"],
            ['Put it in the second:', 'عوّض في التانية:', "<math><mrow><mn>4</mn><mo>−</mo><mn>3</mn><msub><mi>I</mi><mn>2</mn></msub><mo>−</mo><mn>5</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1.60</mn><mo>+</mo><mn>1.60</mn><msub><mi>I</mi><mn>2</mn></msub><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>0</mn></mrow></math>", "<math><mrow><msub><mi>I</mi><mn>2</mn></msub><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>4</mn><mi>/</mi><mn>11</mn><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>0.364</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>"],
            ['Then the other two:', 'وبعدين الباقي:', "<math><mrow><msub><mi>I</mi><mn>1</mn></msub><mo>=</mo><mn>1.38</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow><mo separator=\"true\">,</mo><mspace width=\"1em\"></mspace><msub><mi>I</mi><mn>3</mn></msub><mo>=</mo><mn>1.02</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>"],
            ['Loop with the capacitor (I = 0 there):', 'اللفّة اللي فيها المكثف، تيارها صفر:', "<math><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>8.00</mn><mo>+</mo><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><msub><mi>V</mi><mrow><mi>c</mi><mi>a</mi><mi>p</mi></mrow></msub><mo>−</mo><mn>3.00</mn><mo>=</mo><mn>0</mn></mrow></math>", "<math><mrow><mi>Q</mi><mo>=</mo><mn>6.00</mn><mo>×</mo><mn>11.0</mn><mo>=</mo><mn>66.0</mn><mspace width=\"0.1667em\"></mspace><mi>μ</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></math>"]]} />
          ${hand('−0.364: the real current goes from c to f', 'السالب معناه إن التيار الحقيقي من c لـ f', 1)}`),
        page(html`${ours}<${H2}>${t('Change one battery and C', 'غيّر بطارية والمكثف')}</${H2}>
          ${p('The last figure, but with 15.0 V in place of 8.00 V, and 2.00 µF in place of 6.00 µF.', 'نفس الرسمة اللي فاتت، بس 15 فولت مكان الـ 8، و 2 ميكرو مكان الـ 6.')}
          <${Calc} id="k7" rows=${[
            { en: 'I₂', ar: 'التيار التاني', u: 'A', v: -1, s: '-1.00', how: ["<math><mrow><msub><mi>I</mi><mn>1</mn></msub><mo>=</mo><mn>3.00</mn><mo>+</mo><mn>0.600</mn><msub><mi>I</mi><mn>2</mn></msub></mrow></math>", "<math><mrow><mn>4</mn><mo>−</mo><mn>3</mn><msub><mi>I</mi><mn>2</mn></msub><mo>−</mo><mn>5</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>3.00</mn><mo>+</mo><mn>1.60</mn><msub><mi>I</mi><mn>2</mn></msub><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>0</mn></mrow></math>", "<math><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>11</mn><mo>=</mo><mn>11</mn><msub><mi>I</mi><mn>2</mn></msub><mo separator=\"true\">,</mo><mspace width=\"1em\"></mspace><msub><mi>I</mi><mn>2</mn></msub><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>1.00</mn></mrow></math>"] },
            { en: 'I₁', ar: 'التيار الأول', u: 'A', v: 2.4, s: '2.40', how: ["<math><mrow><msub><mi>I</mi><mn>1</mn></msub><mo>=</mo><mn>3.00</mn><mo>−</mo><mn>0.600</mn><mo>=</mo><mn>2.40</mn></mrow></math>"] },
            { en: 'I₃', ar: 'التيار التالت', u: 'A', v: 1.4, s: '1.40', how: ["<math><mrow><msub><mi>I</mi><mn>3</mn></msub><mo>=</mo><mn>2.40</mn><mo>−</mo><mn>1.00</mn><mo>=</mo><mn>1.40</mn></mrow></math>"] },
            { en: 'Charge Q', ar: 'شحنة المكثف', u: 'µC', v: 36, s: '36.0', how: ["<math><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><msub><mi>V</mi><mrow><mi>c</mi><mi>a</mi><mi>p</mi></mrow></msub><mo>=</mo><mn>15.0</mn><mo>+</mo><mn>3.00</mn><mo>=</mo><mn>18.0</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow></mrow></math>", "<math><mrow><mi>Q</mi><mo>=</mo><mn>2.00</mn><mo>×</mo><mn>18.0</mn><mo>=</mo><mn>36.0</mn></mrow></math>"] }]} />
          ${hand('type the minus too: -1.00', 'اكتب السالب كمان وإنت بتجاوب')}`),

        /* B · electromagnetic wave */
        page(html`<${Tag}>${t('Type 2 · in 4 of 5 finals', 'النوع 2 · في 4 من 5')}</${Tag}><${H2}>${t('The electromagnetic wave', 'الموجة الكهرومغناطيسية')}</${H2}>
          <${Meth} title=${t('Recipe', 'الطريقة')} items=${L([
            ['Write the standard form and compare: E<sub>y</sub> = E<sub>max</sub> cos(kx − ωt).', 'قارن بالصورة العامة:<span class="ltr">E<sub>y</sub> = E<sub>max</sub> cos(kx − ωt)</span>'],
            ['<b>B<sub>max</sub> = E<sub>max</sub>/c</b>. Always divide.', 'سعة المجال المغناطيسي: <b>اقسم</b> على سرعة الضوء.'],
            ['Given k: λ = 2π/k, f = c/λ, ω = ck.', 'لو معاك k:<span class="ltr">λ = 2π/k, f = c/λ, ω = ck</span>'],
            ['Given f: λ = c/f, T = 1/f, ω = 2πf, k = 2π/λ.', 'لو معاك التردد:<span class="ltr">λ = c/f, T = 1/f, ω = 2πf, k = 2π/λ</span>'],
            ['Write B<sub>z</sub> with the <b>same</b> bracket (kx − ωt).', 'اكتب معادلة B بـ <b>نفس القوس</b> بالظبط.']])} />
          ${watch('E along y and motion along +x give B along <b>z</b>. Say the axis and the units in your answer.', 'لو E على محور y والحركة على x الموجب، يبقى B على محور <b>z</b>. اكتب المحور والوحدات.')}`),
        page(html`<${Ask} src="Finals January 2024/2025 and January 2023/2024 · 10 marks" q=${'In SI units, the electric field in an electromagnetic wave is described by E<sub>y</sub> = 100 cos(1×10⁷x − ωt). Find the amplitude of the corresponding magnetic field, the wavelength λ and the frequency f. (2023/24 adds: write an expression for B.)'} />
          <${Steps} id="w1" steps=${[
            ['Compare:', 'قارن:', "<span class=\"mw\"><math><msub><mi>E</mi><mrow><mi>m</mi><mi>a</mi><mi>x</mi></mrow></msub></math> <math><mrow><mrow></mrow><mo>=</mo><mn>100</mn><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow></mrow><mo separator=\"true\">,</mo></mrow></math> <math><mrow><mspace width=\"1em\"></mspace><mi>k</mi></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><msup><mn>10</mn><mn>7</mn></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">r</mi><mspace></mspace></mrow><mrow><mi mathvariant=\"normal\">a</mi><mspace></mspace></mrow><mrow><mi mathvariant=\"normal\">d</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow></mrow></mrow></math></span>"],
            ['Magnetic amplitude:', 'سعة المجال المغناطيسي:', "<span class=\"mw\"><math><msub><mi>B</mi><mrow><mi>m</mi><mi>a</mi><mi>x</mi></mrow></msub></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>100</mn><mrow><mn>3</mn><mo>×</mo><msup><mn>10</mn><mn>8</mn></msup></mrow></mfrac></mstyle></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>3.33</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>7</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">T</mi><mspace></mspace></mrow></mrow></math></span>"],
            ['Wavelength:', 'الطول الموجي:', "<math><mrow><mi>λ</mi><mo>=</mo><mn>2</mn><mi>π</mi><mi>/</mi><msup><mn>10</mn><mn>7</mn></msup><mo>=</mo><mn>6.28</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>7</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow></mrow></math>"],
            ['Frequency:', 'التردد:', "<math><mrow><mi>f</mi><mo>=</mo><mi>c</mi><mi>/</mi><mi>λ</mi><mo>=</mo><mn>4.77</mn><mo>×</mo><msup><mn>10</mn><mn>14</mn></msup><mtext> </mtext><mpadded lspace=\"0\"><mi>Hz</mi></mpadded></mrow></math>"],
            ['Angular frequency, then B:', 'الأوميجا، وبعدها المعادلة:', "<math><mrow><mi>ω</mi><mo>=</mo><mi>c</mi><mi>k</mi><mo>=</mo><mn>3</mn><mo>×</mo><msup><mn>10</mn><mn>15</mn></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">r</mi><mspace></mspace></mrow><mrow><mi mathvariant=\"normal\">a</mi><mspace></mspace></mrow><mrow><mi mathvariant=\"normal\">d</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">s</mi><mspace></mspace></mrow></mrow></mrow></math>", "<span class=\"mw\"><math><msub><mi>B</mi><mi>z</mi></msub></math> <math><mrow><mrow></mrow><mo>=</mo><mn>3.33</mn></mrow></math> <math><mrow><mo form=\"prefix\" stretchy=\"false\">×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>7</mn></mrow></msup><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mn>10</mn><mn>7</mn></msup><mi>x</mi><mo>−</mo><mn>3</mn><mo>×</mo><msup><mn>10</mn><mn>15</mn></msup><mi>t</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math></span>"]]} />`),
        page(html`<${Ask} src="Final August 2022/2023 · 6 marks" q="A sinusoidal electromagnetic wave of frequency 30×10⁶ Hz travels in free space in the x direction. (i) Wavelength and period? (ii) The maximum of E is 550 N/C along y. The magnetic field there? (iii) Write expressions for E and B." />
          <${Steps} id="w2" steps=${[
            ['Wavelength and period:', 'الطول الموجي والزمن الدوري:', "<math><mrow><mi>λ</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>3</mn><mo>×</mo><msup><mn>10</mn><mn>8</mn></msup></mrow><mrow><mn>30</mn><mo>×</mo><msup><mn>10</mn><mn>6</mn></msup></mrow></mfrac></mstyle><mo>=</mo><mn>10</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow></mrow></math>", "<math><mrow><mi>T</mi><mo>=</mo><mn>1</mn><mi>/</mi><mi>f</mi><mo>=</mo><mn>3.33</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>8</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">s</mi><mspace></mspace></mrow></mrow></math>"],
            ['Magnetic field, along z:', 'المجال المغناطيسي، على محور z:', "<span class=\"mw\"><math><msub><mi>B</mi><mrow><mi>m</mi><mi>a</mi><mi>x</mi></mrow></msub></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>550</mn><mrow><mn>3</mn><mo>×</mo><msup><mn>10</mn><mn>8</mn></msup></mrow></mfrac></mstyle></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>1.83</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">T</mi><mspace></mspace></mrow></mrow></math></span>"],
            ['The two wave numbers:', 'رقمين الموجة:', "<math><mrow><mi>k</mi><mo>=</mo><mn>2</mn><mi>π</mi><mi>/</mi><mn>10</mn><mo>=</mo><mn>0.628</mn><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">r</mi><mspace></mspace></mrow><mrow><mi mathvariant=\"normal\">a</mi><mspace></mspace></mrow><mrow><mi mathvariant=\"normal\">d</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow></mrow></mrow></math>", "<math><mrow><mi>ω</mi><mo>=</mo><mn>2</mn><mi>π</mi><mi>f</mi><mo>=</mo><mn>1.88</mn><mo>×</mo><msup><mn>10</mn><mn>8</mn></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">r</mi><mspace></mspace></mrow><mrow><mi mathvariant=\"normal\">a</mi><mspace></mspace></mrow><mrow><mi mathvariant=\"normal\">d</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">s</mi><mspace></mspace></mrow></mrow></mrow></math>"],
            ['Expressions:', 'المعادلتين:', "<span class=\"mw\"><math><msub><mi>E</mi><mi>y</mi></msub></math> <math><mrow><mrow></mrow><mo>=</mo><mn>550</mn><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.628</mn><mi>x</mi><mo>−</mo><mn>1.88</mn><mo>×</mo><msup><mn>10</mn><mn>8</mn></msup><mi>t</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math></span>", "<span class=\"mw\"><math><msub><mi>B</mi><mi>z</mi></msub></math> <math><mrow><mrow></mrow><mo>=</mo><mn>1.83</mn></mrow></math> <math><mrow><mo form=\"prefix\" stretchy=\"false\">×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.628</mn><mi>x</mi><mo>−</mo><mn>1.88</mn><mo>×</mo><msup><mn>10</mn><mn>8</mn></msup><mi>t</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math></span>"]]} />`),
        page(html`<${Ask} src="Final January 2022/2023 · 6 marks" q="Write down expressions for the electric and magnetic fields of a sinusoidal plane electromagnetic wave having a frequency of 6 GHz and traveling in the positive x direction. The amplitude of the electric field is 500 V/m." />
          <${Steps} id="w3" steps=${[
            ['Giga is 10⁹. Not 10⁶!', 'الجيجا ' + LR('10⁹') + ' مش ' + LR('10⁶') + '!', "<math><mrow><mi>f</mi><mo>=</mo><mn>6</mn><mo>×</mo><msup><mn>10</mn><mn>9</mn></msup><mtext> </mtext><mpadded lspace=\"0\"><mi>Hz</mi></mpadded><mo separator=\"true\">,</mo><mspace width=\"1em\"></mspace><mi>λ</mi><mo>=</mo><mi>c</mi><mi>/</mi><mi>f</mi><mo>=</mo><mn>0.05</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow></mrow></math>"],
            ['Wave numbers:', 'رقمين الموجة:', "<math><mrow><mi>k</mi><mo>=</mo><mn>2</mn><mi>π</mi><mi>/</mi><mn>0.05</mn><mo>=</mo><mn>126</mn><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">r</mi><mspace></mspace></mrow><mrow><mi mathvariant=\"normal\">a</mi><mspace></mspace></mrow><mrow><mi mathvariant=\"normal\">d</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow></mrow></mrow></math>", "<math><mrow><mi>ω</mi><mo>=</mo><mn>2</mn><mi>π</mi><mi>f</mi><mo>=</mo><mn>3.77</mn><mo>×</mo><msup><mn>10</mn><mn>10</mn></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">r</mi><mspace></mspace></mrow><mrow><mi mathvariant=\"normal\">a</mi><mspace></mspace></mrow><mrow><mi mathvariant=\"normal\">d</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">s</mi><mspace></mspace></mrow></mrow></mrow></math>"],
            ['Magnetic amplitude:', 'سعة المجال المغناطيسي:', "<span class=\"mw\"><math><msub><mi>B</mi><mrow><mi>m</mi><mi>a</mi><mi>x</mi></mrow></msub></math> <math><mrow><mrow></mrow><mo>=</mo><mn>500</mn><mi>/</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>3</mn><mo>×</mo><msup><mn>10</mn><mn>8</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>1.67</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">T</mi><mspace></mspace></mrow></mrow></math></span>"],
            ['Expressions:', 'المعادلتين:', "<span class=\"mw\"><math><msub><mi>E</mi><mi>y</mi></msub></math> <math><mrow><mrow></mrow><mo>=</mo><mn>500</mn><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>126</mn><mi>x</mi><mo>−</mo><mn>3.77</mn><mo>×</mo><msup><mn>10</mn><mn>10</mn></msup><mi>t</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math></span>", "<span class=\"mw\"><math><msub><mi>B</mi><mi>z</mi></msub></math> <math><mrow><mrow></mrow><mo>=</mo><mn>1.67</mn></mrow></math> <math><mrow><mo form=\"prefix\" stretchy=\"false\">×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>126</mn><mi>x</mi><mo>−</mo><mn>3.77</mn><mo>×</mo><msup><mn>10</mn><mn>10</mn></msup><mi>t</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math></span>"]]} />`),
        page(html`${ours}<${H2}>${t('Both directions', 'مرة من k، ومرة من التردد')}</${H2}>
          ${p('<b>(1)</b> E<sub>y</sub> = 150 cos(5 × 10⁶ x − ωt) in SI units.', '<b>الأولى</b> بالوحدات الدولية:<span class="ltr">E<sub>y</sub> = 150 cos(5 × 10⁶ x − ωt)</span>')}
          <${Calc} id="w4" rows=${[
            { en: 'B<sub>max</sub>', ar: 'سعة B', u: '×10⁻⁷ T', v: 5, s: '5.00', how: ["<span class=\"mw\"><math><msub><mi>B</mi><mrow><mi>m</mi><mi>a</mi><mi>x</mi></mrow></msub></math> <math><mrow><mrow></mrow><mo>=</mo><mn>150</mn><mi>/</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>3</mn><mo>×</mo><msup><mn>10</mn><mn>8</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>5.00</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>7</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">T</mi><mspace></mspace></mrow></mrow></math></span>"] },
            { en: 'λ', ar: 'الطول الموجي', u: '×10⁻⁶ m', v: 1.2566, s: '1.26', how: ["<span class=\"mw\"><math><mi>λ</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mn>2</mn><mi>π</mi><mi>/</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>5</mn><mo>×</mo><msup><mn>10</mn><mn>6</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>1.26</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow></mrow></math></span>"] },
            { en: 'ω', ar: 'الأوميجا', u: '×10¹⁵ /s', v: 1.5, s: '1.50', how: ["<math><mrow><mi>ω</mi><mo>=</mo><mi>c</mi><mi>k</mi><mo>=</mo><mn>1.50</mn><mo>×</mo><msup><mn>10</mn><mn>15</mn></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">r</mi><mspace></mspace></mrow><mrow><mi mathvariant=\"normal\">a</mi><mspace></mspace></mrow><mrow><mi mathvariant=\"normal\">d</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">s</mi><mspace></mspace></mrow></mrow></mrow></math>"] }]} />
          ${p('<b>(2)</b> f = 20 MHz and E<sub>max</sub> = 300 V/m.', '<b>التانية</b>: التردد 20 ميجا هرتز، وسعة E هي 300 فولت لكل متر.')}
          <${Calc} id="w5" rows=${[
            { en: 'λ', ar: 'الطول الموجي', u: 'm', v: 15, s: '15.0', how: ["<span class=\"mw\"><math><mi>λ</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>3</mn><mo>×</mo><msup><mn>10</mn><mn>8</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>/</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>20</mn><mo>×</mo><msup><mn>10</mn><mn>6</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>15.0</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow></mrow></math></span>"] },
            { en: 'k', ar: 'قيمة k', u: 'rad/m', v: 0.4189, s: '0.419', how: ["<math><mrow><mi>k</mi><mo>=</mo><mn>2</mn><mi>π</mi><mi>/</mi><mn>15.0</mn><mo>=</mo><mn>0.419</mn><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">r</mi><mspace></mspace></mrow><mrow><mi mathvariant=\"normal\">a</mi><mspace></mspace></mrow><mrow><mi mathvariant=\"normal\">d</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow></mrow></mrow></math>"] }]} />`),

        /* C · capacitor networks */
        page(html`<${Tag}>${t('Type 3 · in 3 of 5 finals', 'النوع 3 · في 3 من 5')}</${Tag}><${H2}>${t('Capacitor networks', 'شبكات المكثفات')}</${H2}>
          <${Meth} title=${t('Recipe: go in, come back out', 'الطريقة: ادخل، وارجع')} items=${L([
            ['<b>In:</b> reduce the innermost group. Parallel: add. Series: product over sum.', '<b>ادخل:</b> اختصر أصغر مجموعة. الـ parallel اجمع، والـ series الضرب على الجمع.'],
            ['Repeat until one capacitor is left: C<sub>eq</sub>.', 'كرر لحد ما يفضل مكثف واحد.'],
            ['Total charge: <b>Q = C<sub>eq</sub>ΔV</b>.', 'الشحنة الكلية من المكافئة والبطارية.'],
            ['<b>Back out:</b> series elements all keep this Q.', '<b>ارجع:</b> اللي series كلهم شايلين نفس الشحنة.'],
            ['Parallel group: first its voltage, Q/C<sub>p</sub>, then each Q = CΔV.', 'مجموعة الـ parallel: هات جهدها الأول، وبعدين شحنة كل واحد.']])} />
          ${watch('Q goes to <b>each</b> series capacitor. It is <b>not</b> divided between them. Only parallel branches share.', 'الشحنة بتبقى على <b>كل</b> مكثف series كاملة، <b>مش</b> بتتقسم. اللي بيقسموا هم الـ parallel بس.')}
          ${hand('check: parallel charges add up to Q; the volts add up to the battery', 'راجع: شحنات الـ parallel مجموعها الكلية، والجهود مجموعها البطارية')}`),
        page(html`<${Ask} src="Final January 2025/2026 · 10 marks" q="Find (i) the equivalent capacitance of the capacitors in the Figure below, (ii) the charge on each capacitor." />
          ${Loop4('8.00 µF', '6.00 µF', '2.00 µF', '8.00 µF', '9.00 V')}
          <${Steps} id="c1" steps=${[
            ['The pair on top is parallel:', 'اللي فوق parallel:', "<math><mrow><msub><mi>C</mi><mi>p</mi></msub><mo>=</mo><mn>6.00</mn><mo>+</mo><mn>2.00</mn><mo>=</mo><mn>8.00</mn><mspace width=\"0.1667em\"></mspace><mi>μ</mi><mrow><mi mathvariant=\"normal\">F</mi><mspace></mspace></mrow></mrow></math>"],
            ['Three equal ones in series:', 'بقوا تلاتة زي بعض series:', "<math><mrow><msub><mi>C</mi><mrow><mi>e</mi><mi>q</mi></mrow></msub><mo>=</mo><mn>8.00</mn><mi>/</mi><mn>3</mn><mo>=</mo><mn>2.67</mn><mspace width=\"0.1667em\"></mspace><mi>μ</mi><mrow><mi mathvariant=\"normal\">F</mi><mspace></mspace></mrow></mrow></math>"],
            ['Total charge, on each 8.00 µF:', 'الشحنة الكلية، وهي على كل مكثف من الجنبين:', "<math><mrow><mi>Q</mi><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>8</mn><mi>/</mi><mn>3</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>9.00</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>24.0</mn><mspace width=\"0.1667em\"></mspace><mi>μ</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></math>"],
            ['Voltage of the pair, then its charges:', 'جهد المجموعة، وبعده الشحنات:', "<math><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><msub><mi>V</mi><mi>p</mi></msub><mo>=</mo><mn>24.0</mn><mi>/</mi><mn>8.00</mn><mo>=</mo><mn>3.00</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow></mrow></math>", "<math><mrow><msub><mi>Q</mi><mn>6</mn></msub><mo>=</mo><mn>18.0</mn><mspace width=\"0.1667em\"></mspace><mi>μ</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow><mo separator=\"true\">,</mo><mspace width=\"1em\"></mspace><msub><mi>Q</mi><mn>2</mn></msub><mo>=</mo><mn>6.00</mn><mspace width=\"0.1667em\"></mspace><mi>μ</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></math>"]]} />`),
        page(html`<${Ask} src="Final January 2023/2024 · 10 marks" q=${'Four capacitors are connected as shown. (i) Find the equivalent capacitance between a and b. (ii) Calculate the charge on each capacitor if ΔV<sub>ab</sub> = 15.0 V.'} />
          <${Svg} h=${116} label="From a the wire splits: 15.0 in series with 3.00 above, 6.00 below; the branches join again, then 20.0 in series leads to b">
            ${Wire('M20 58H60M60 28V88H204V28H60M204 58H312')}${Cp(102, 28)}${Cp(160, 28)}${Cp(132, 88)}${Cp(256, 58)}${tx(102, 12, '15.0', 'm')}${tx(160, 12, '3.00', 'm')}${tx(132, 114, '6.00', 'm')}${tx(256, 40, '20.0 µF', 'm')}${Dot(20, 58)}${Dot(312, 58)}${tx(20, 48, 'a', 'm i')}${tx(312, 48, 'b', 'm i')}</${Svg}>
          <${Steps} id="c2" steps=${[
            ['Series, then parallel, then series:', 'الـ series، وبعدها parallel، وبعدها series:', "<math><mrow><msub><mi>C</mi><mi>s</mi></msub><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>15</mn><mo>×</mo><mn>3</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>/</mi><mn>18</mn><mo>=</mo><mn>2.50</mn><mspace width=\"0.1667em\"></mspace><mi>μ</mi><mrow><mi mathvariant=\"normal\">F</mi><mspace></mspace></mrow></mrow></math>", "<math><mrow><msub><mi>C</mi><mi>p</mi></msub><mo>=</mo><mn>2.50</mn><mo>+</mo><mn>6.00</mn><mo>=</mo><mn>8.50</mn><mspace width=\"0.1667em\"></mspace><mi>μ</mi><mrow><mi mathvariant=\"normal\">F</mi><mspace></mspace></mrow></mrow></math>", "<span class=\"mw\"><math><msub><mi>C</mi><mrow><mi>e</mi><mi>q</mi></mrow></msub></math> <math><mrow><mrow></mrow><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>8.5</mn><mo>×</mo><mn>20</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>/</mi><mn>28.5</mn></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>5.96</mn><mspace width=\"0.1667em\"></mspace><mi>μ</mi><mrow><mi mathvariant=\"normal\">F</mi><mspace></mspace></mrow></mrow></math></span>"],
            ['Total charge, on the 20.0 µF:', 'الشحنة الكلية، وهي على الـ 20:', "<math><mrow><mi>Q</mi><mo>=</mo><mn>5.965</mn><mo>×</mo><mn>15.0</mn><mo>=</mo><mn>89.5</mn><mspace width=\"0.1667em\"></mspace><mi>μ</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></math>"],
            ['Voltage of the parallel part:', 'جهد الجزء الـ parallel:', "<math><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><msub><mi>V</mi><mi>p</mi></msub><mo>=</mo><mn>89.5</mn><mi>/</mi><mn>8.50</mn><mo>=</mo><mn>10.5</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow></mrow></math>"],
            ['The 6.00, then the 15.0 and the 3.00:', 'شحنة الـ 6، وبعدها الـ 15 والـ 3:', "<math><mrow><msub><mi>Q</mi><mn>6</mn></msub><mo>=</mo><mn>63.2</mn><mspace width=\"0.1667em\"></mspace><mi>μ</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow><mo separator=\"true\">,</mo><mspace width=\"1em\"></mspace><msub><mi>Q</mi><mn>15</mn></msub><mo>=</mo><msub><mi>Q</mi><mn>3</mn></msub><mo>=</mo><mn>26.3</mn><mspace width=\"0.1667em\"></mspace><mi>μ</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></math>"]]} />`),
        page(html`<${Ask} src="Final August 2022/2023 · 6 marks" q="Find the equivalent capacitance and the charge on each capacitor. (The loop of January 2025/2026: 17.40 µF on the left and on the right, 6.00 µF parallel 11.40 µF on top, 9.00 V.)" />
          <${Calc} id="c3" rows=${[
            { en: 'C<sub>eq</sub>', ar: 'السعة المكافئة', u: 'µF', v: 5.8, s: '5.80', how: ["<math><mrow><msub><mi>C</mi><mrow><mi>e</mi><mi>q</mi></mrow></msub><mo>=</mo><mn>17.40</mn><mi>/</mi><mn>3</mn><mo>=</mo><mn>5.80</mn></mrow></math>"] },
            { en: 'Q on each 17.40', ar: 'شحنة كل 17.40', u: 'µC', v: 52.2, s: '52.2', how: ["<math><mrow><mi>Q</mi><mo>=</mo><mn>5.80</mn><mo>×</mo><mn>9.00</mn><mo>=</mo><mn>52.2</mn></mrow></math>"] },
            { en: 'Q on the 6.00', ar: 'شحنة الـ 6.00', u: 'µC', v: 18, s: '18.0', how: ["<span class=\"mw\"><math><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><msub><mi>V</mi><mi>p</mi></msub></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>3.00</mn><mo separator=\"true\">,</mo></mrow></math> <math><mrow><mspace width=\"1em\"></mspace><msub><mi>Q</mi><mn>6</mn></msub></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>18.0</mn><mo separator=\"true\">,</mo><mtext> </mtext><msub><mi>Q</mi><mn>11.4</mn></msub></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>34.2</mn></mrow></math></span>"] }]} />
          ${ours}
          ${p('Same loop: 12.0 µF on each side, 4.00 µF parallel 8.00 µF on top, 18.0 V.', 'نفس الشكل: 12 ميكرو على كل جنب، وفوق 4 و 8 parallel، والبطارية 18 فولت.')}
          <${Calc} id="c4" rows=${[
            { en: 'C<sub>eq</sub>', ar: 'السعة المكافئة', u: 'µF', v: 4, s: '4.00', how: ["<math><mrow><msub><mi>C</mi><mi>p</mi></msub><mo>=</mo><mn>12.0</mn><mo separator=\"true\">,</mo><mspace width=\"1em\"></mspace><msub><mi>C</mi><mrow><mi>e</mi><mi>q</mi></mrow></msub><mo>=</mo><mn>12.0</mn><mi>/</mi><mn>3</mn><mo>=</mo><mn>4.00</mn></mrow></math>"] },
            { en: 'Q on each 12.0', ar: 'شحنة كل 12', u: 'µC', v: 72, s: '72.0', how: ["<math><mrow><mi>Q</mi><mo>=</mo><mn>4.00</mn><mo>×</mo><mn>18.0</mn><mo>=</mo><mn>72.0</mn></mrow></math>"] },
            { en: 'Q on the 8.00', ar: 'شحنة الـ 8', u: 'µC', v: 48, s: '48.0', how: ["<span class=\"mw\"><math><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><msub><mi>V</mi><mi>p</mi></msub></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>6.00</mn><mo separator=\"true\">,</mo></mrow></math> <math><mrow><mspace width=\"1em\"></mspace><msub><mi>Q</mi><mn>8</mn></msub></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>48.0</mn><mo separator=\"true\">,</mo><mtext> </mtext><msub><mi>Q</mi><mn>4</mn></msub></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>24.0</mn></mrow></math></span>"] }]} />`),

        /* D · vector force */
        page(html`<${Tag}>${t('Type 4 · in 3 of 5 finals', 'النوع 4 · في 3 من 5')}</${Tag}><${H2}>${t('The force on one of three charges', 'القوة على شحنة من تلاتة')}</${H2}>
          <${Meth} title=${t('Recipe', 'الطريقة')} items=${L([
            ['Circle the charge they ask about. Forget the force between the other two.', 'حط دايرة على الشحنة المطلوبة، وانسى القوة بين الاتنين التانيين.'],
            ['Draw an arrow for each neighbour: <b>away</b> if same sign, <b>toward</b> if opposite.', 'سهم من كل جار: <b>بعيد عنه</b> لو نفس الإشارة، و<b>ناحيته</b> لو مختلفة.'],
            ['Sizes from Coulomb, with |q| and metres.', 'المقادير من كولوم، من غير إشارات وبالمتر.'],
            ['Split the slanted one: x with cos, y with sin.', 'حلّل المايلة: الأفقي بالـ cos والرأسي بالـ sin.'],
            ['Add x with x and y with y, then the size and the angle.', 'اجمع الأفقي لوحده والرأسي لوحده، وبعدين المقدار والزاوية.']])} />
          ${watch('Never add the sizes 0.503 + 0.288. Forces are <b>vectors</b>. And the y part takes <b>sin 60°</b>; the solved sheet writes cos by mistake ‡.', 'ماتجمعش المقادير على بعض، دي <b>متجهات</b>. والمركبة الرأسية بالـ <b>sin</b>؛ حل الشيت كاتبها cos بالغلط ‡.')}`),
        page(html`<${Ask} src="Final January 2024/2025 · 10 marks" q="Three-point charges are arranged as shown in Figure below. Find the vector force on the −3.00 nC charge." />
          <${Svg} h=${108} label="5.00 nC at the origin, 6.00 nC 0.300 m to its right, minus 3.00 nC 0.100 m below the origin, with an arrow up and a small arrow toward the 6.00 nC">
            ${Wire('M78 24H268M78 24V88')}${Dash('M78 88L268 24')}${Chg(78, 24, 1)}${Chg(268, 24, 1)}${Chg(78, 88, -1)}${Vec(78, 78, 0, -34)}${Vec(88, 85, 36, -12)}${tx(66, 20, '5.00 nC', 'e')}${tx(268, 52, '6.00 nC', 'm')}${tx(66, 98, '−3.00 nC', 'e')}${tx(173, 18, '0.300 m', 'm')}${tx(66, 60, '0.100 m', 'e')}${tx(86, 58, 'F₁', 'k')}${tx(130, 92, 'F₂', 'k')}</${Svg}>
          <${Steps} id="v1" steps=${[
            ['From 5.00 nC: attraction, straight up:', 'من شحنة 5: تجاذب، لفوق على طول:', "<span class=\"mw\"><math><msub><mi>F</mi><mn>1</mn></msub></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>k</mi><mi>e</mi></msub><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>5</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>3</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>18</mn></mrow></msup></mrow><msup><mn>0.100</mn><mn>2</mn></msup></mfrac></mstyle></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>1.35</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>5</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow></mrow></math></span>"],
            ['Distance squared to 6.00 nC, then its force:', 'مربع المسافة لشحنة 6، وبعده القوة:', "<math><mrow><msup><mi>r</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>=</mo><msup><mn>0.3</mn><mn>2</mn></msup><mo>+</mo><msup><mn>0.1</mn><mn>2</mn></msup><mo>=</mo><mn>0.100</mn><mtext> </mtext><msup><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mn>2</mn></msup></mrow></math>", "<math><mrow><msub><mi>F</mi><mn>2</mn></msub><mo>=</mo><mn>1.62</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow></mrow></math>"],
            ['Split F₂ (0.3 and 0.1 over 0.316):', 'حلّل التانية:', "<span class=\"mw\"><math><msub><mi>F</mi><mrow><mn>2</mn><mi>x</mi></mrow></msub></math> <math><mrow><mrow></mrow><mo>=</mo><mn>1.54</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup><mo separator=\"true\">,</mo><mtext> </mtext><msub><mi>F</mi><mrow><mn>2</mn><mi>y</mi></mrow></msub></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>0.51</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup></mrow></math></span>"],
            ['Add:', 'اجمع:', "<span class=\"mw\"><math><mover><mi>F</mi><mo stretchy=\"false\" class=\"tml-vec chr-lrg wbk-lrg-vec\">→</mo></mover></math> <math><mrow><mrow></mrow><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1.54</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup><mover><mi>i</mi><mo stretchy=\"false\" class=\"wbk-acc\" style=\"math-depth:0;\">ˆ</mo></mover><mo>+</mo><mn>1.40</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>5</mn></mrow></msup><mover><mi>j</mi><mo stretchy=\"false\" class=\"wbk-acc\" style=\"math-depth:0;\">ˆ</mo></mover><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mtext> </mtext><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow></mrow></math></span>"]]} />`),
        page(html`<${Ask} src="Final August 2022/2023 · 6 marks" q="Three charges are at the corners of an equilateral triangle (side 0.50 m). Calculate the electric force on the 2µC charge." />
          <${Svg} h=${138} label="Triangle: plus 2.00 microcoulomb at the origin, minus 4.00 on the right, plus 7.00 at the top; at the origin one arrow points left and down, one points right">
            ${Dash('M124 92H214L169 20Z')}${Chg(124, 92, 1)}${Chg(169, 20, 1)}${Chg(214, 92, -1)}${tx(184, 22, '+7.00 µC')}${tx(228, 97, '−4.00 µC')}${tx(110, 84, '+2.00 µC', 'e')}${tx(200, 58, '0.50 m')}${Vec(124, 92, -22, 38, 'r')}${Vec(134, 92, 26, 0, 'r')}${tx(84, 128, 'F₁', 'r')}${tx(146, 114, 'F₂', 'r')}</${Svg}>
          <${Steps} id="v2" steps=${[
            ['From +7.00: repulsion, left and down:', 'من الـ 7: تنافر، شمال وتحت:', "<span class=\"mw\"><math><msub><mi>F</mi><mn>1</mn></msub></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>k</mi><mi>e</mi></msub><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>7</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>12</mn></mrow></msup></mrow><msup><mn>0.50</mn><mn>2</mn></msup></mfrac></mstyle></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>0.503</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow></mrow></math></span>"],
            ['From −4.00: attraction, right:', 'من السالبة: تجاذب، يمين:', "<math><mrow><msub><mi>F</mi><mn>2</mn></msub><mo>=</mo><mn>0.288</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow></mrow></math>"],
            ['Components:', 'المركبات:', "<span class=\"mw\"><math><msub><mi>F</mi><mi>x</mi></msub></math> <math><mrow><mrow></mrow><mo>=</mo><mn>0.288</mn><mo>−</mo><mn>0.503</mn><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><msup><mn>60</mn><mo>∘</mo></msup></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>0.036</mn></mrow></math></span>", "<math><mrow><msub><mi>F</mi><mi>y</mi></msub><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>0.503</mn><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><msup><mn>60</mn><mo>∘</mo></msup><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>0.436</mn></mrow></math>"],
            ['Size and direction:', 'المقدار والاتجاه:', "<math><mrow><mi>F</mi><mo>=</mo><mn>0.437</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow></mrow></math>" + ' ' + LR('(85° below +x)')]]} />`),
        page(html`<${Ask} src="Final January 2022/2023 · 6 marks" q="Three point charges at the corners of a right triangle: q₁ = q₃ = 5 µC, q₂ = −2 µC, a = 0.1 m. Find the resultant force exerted on q₃." />
          <${Svg} h=${134} label="q1 at the origin, q2 a above it, q3 a to the right of q2; at q3 one arrow points left and one points up and right">
            ${Wire('M110 116V48H178')}${Dash('M110 116L178 48')}${Chg(110, 116, 1)}${Chg(110, 48, -1)}${Chg(178, 48, 1)}${Vec(168, 48, -36, 0, 'r')}${Vec(185, 41, 30, -30, 'r')}${tx(96, 121, 'q₁', 'e')}${tx(96, 53, 'q₂', 'e')}${tx(184, 72, 'q₃')}${tx(148, 40, 'F₂₃', 'm r')}${tx(222, 22, 'F₁₃', 'r')}${tx(100, 87, 'a', 'e')}${tx(152, 104, '√2 a')}</${Svg}>
          <${Steps} id="v3" steps=${[
            ['From q₂: attraction, left:', 'من التانية: تجاذب، شمال:', "<span class=\"mw\"><math><msub><mi>F</mi><mn>23</mn></msub></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>k</mi><mi>e</mi></msub><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>5</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>12</mn></mrow></msup></mrow><msup><mn>0.1</mn><mn>2</mn></msup></mfrac></mstyle></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>8.99</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow></mrow></math></span>"],
            ['From q₁: repulsion, 45° up. Distance √2 a:', 'من الأولى: تنافر بزاوية 45، والمسافة أطول:', "<span class=\"mw\"><math><msub><mi>F</mi><mn>13</mn></msub></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>k</mi><mi>e</mi></msub><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>5</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>5</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>12</mn></mrow></msup></mrow><mrow><mn>2</mn><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>2</mn></msup></mrow></mfrac></mstyle></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>11.2</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow></mrow></math></span>"],
            ['Each part of F₁₃: 11.2 cos 45° = 7.95', 'كل مركبة من التانية ' + LR('7.95 N'), "<math><mrow><msub><mi>F</mi><mi>x</mi></msub><mo>=</mo><mn>7.95</mn><mo>−</mo><mn>8.99</mn><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>1.04</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow></mrow></math>", "<math><mrow><msub><mi>F</mi><mi>y</mi></msub><mo>=</mo><mn>7.95</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow></mrow></math>"]]} />`),
        page(html`${ours}<${H2}>${t('A right angle', 'زاوية قايمة')}</${H2}>
          <${Svg} h=${118} label="plus 2 microcoulomb at the corner, plus 4 at 0.30 m to its right, minus 3 at 0.20 m above it">
            ${Wire('M110 98H230M110 98V18')}${Chg(110, 98, 1)}${Chg(230, 98, 1)}${Chg(110, 18, -1)}${tx(96, 92, '+2 µC', 'e')}${tx(246, 103, '+4 µC')}${tx(126, 23, '−3 µC')}${tx(170, 90, '0.30 m', 'm')}${tx(118, 62, '0.20 m')}</${Svg}>
          ${p('Find the force on the +2 µC charge.', 'هات القوة على الشحنة 2 ميكرو كولوم.')}
          <${Calc} id="v4" rows=${[
            { en: 'From +4 µC (left)', ar: 'من الـ 4 (شمال)', u: 'N', v: 0.7991, s: '0.799', how: ["<span class=\"mw\"><math><msub><mi>F</mi><mn>4</mn></msub></math> <math><mrow><mrow></mrow><mo>=</mo><msub><mi>k</mi><mi>e</mi></msub><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>4</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>12</mn></mrow></msup><mi>/</mi><msup><mn>0.30</mn><mn>2</mn></msup></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>0.799</mn></mrow></math></span>"] },
            { en: 'From −3 µC (up)', ar: 'من الـ 3 (لفوق)', u: 'N', v: 1.3485, s: '1.35', how: ["<span class=\"mw\"><math><msub><mi>F</mi><mn>3</mn></msub></math> <math><mrow><mrow></mrow><mo>=</mo><msub><mi>k</mi><mi>e</mi></msub><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>3</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>12</mn></mrow></msup><mi>/</mi><msup><mn>0.20</mn><mn>2</mn></msup></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>1.35</mn></mrow></math></span>"] },
            { en: 'Resultant size', ar: 'مقدار المحصلة', u: 'N', v: 1.5675, s: '1.57', how: ["<math><mrow><mi>F</mi><mo>=</mo><msqrt><mrow><msup><mn>0.799</mn><mn>2</mn></msup><mo>+</mo><msup><mn>1.35</mn><mn>2</mn></msup></mrow></msqrt><mo>=</mo><mn>1.57</mn></mrow></math>"] },
            { en: 'Angle above −x', ar: 'الزاوية فوق المحور السالب', u: '°', v: 59.35, s: '59.3', how: ["<span class=\"mw\"><math><mi>θ</mi></math> <math><mrow><mrow></mrow><mo>=</mo><msup><mi>tan</mi><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>1</mn></mrow></msup><mo>⁡</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1.3485</mn><mi>/</mi><mn>0.799</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><msup><mn>59.3</mn><mo>∘</mo></msup></mrow></math></span>"] }]} />`),

        /* E · coils and Faraday */
        page(html`<${Tag}>${t('Type 5 · in 3 of 5 finals', 'النوع 5 · في 3 من 5')}</${Tag}><${H2}>${t('Coils and Faraday', 'الملفات وفاراداي')}</${H2}>
          ${M("<math><mrow><mi>|</mi><mi>ε</mi><mi>|</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>N</mi><mspace width=\"0.1667em\"></mspace><mi>A</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi><mspace width=\"0.2778em\"></mspace><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>B</mi></mrow><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>t</mi></mrow></mfrac></mstyle></mrow></math>")}
          <${Meth} title=${t('Recipe', 'الطريقة')} items=${L([
            ['Area of <b>one</b> turn in m²: πr² or side². Diameter? Halve it.', 'مساحة <b>لفة واحدة</b> بالمتر المربع. لو مديك القطر، خد نصه.'],
            ['ΔB = the change, not the final value.', 'التغير في المجال، مش قيمته الأخيرة.'],
            ['θ is between B and the <b>normal</b>. Field perpendicular to the coil\'s plane: cos θ = 1.', 'الزاوية مع <b>العمودي</b> على الملف. ولو المجال عمودي على مستوى الملف يبقى الـ cos بواحد.'],
            ['Write the formula, then solve it for the letter they ask: ε, Δt, N or A.', 'اكتب القانون، وبعدين هات منه المطلوب: الـ emf أو الزمن أو المساحة.'],
            ['Current asked? I = ε/R.', 'لو عايز التيار: ' + LR('I = ε/R')]])} />
          <${Talk} who="elec">${X('kV, mV, µT, cm: they hide four powers of ten in one line. Change them first!', 'كيلو فولت، وملي فولت، وميكرو تسلا، وسنتي: أربع أسس في سطر واحد. حوّلهم الأول!')}</${Talk}>`),
        page(html`<${Ask} src="Final January 2025/2026 · 10 marks" q="A magnetic field of 0.2T exists within a solenoid of 500 turns and a diameter of 10 cm. How rapidly (that is, within what period of time) must the field be reduced to zero, if the average induced emf within the coil during this time interval is to be 10 kV?" />
          <${Steps} id="f1" steps=${[
            ['Radius 5 cm, so the area of one turn:', 'نصف القطر 5 سم، يبقى مساحة اللفة:', "<math><mrow><mi>A</mi><mo>=</mo><mi>π</mi><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.05</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>2</mn></msup><mo>=</mo><mn>7.85</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup><mtext> </mtext><msup><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mn>2</mn></msup></mrow></math>"],
            ["Faraday, solved for the time:", 'فاراداي، وهات منه الزمن:', "<math><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>t</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>N</mi><mi>A</mi><mspace width=\"0.1667em\"></mspace><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>B</mi></mrow><mrow><mi>|</mi><mi>ε</mi><mi>|</mi></mrow></mfrac></mstyle></mrow></math>"],
            ['Numbers, 10 kV = 10⁴ V:', 'عوّض، والـ 10 كيلو بعشرة آلاف:', "<span class=\"mw\"><math><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>t</mi></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>500</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>7.85</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.2</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow><msup><mn>10</mn><mn>4</mn></msup></mfrac></mstyle></mrow></math></span>", "<math><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>t</mi><mo>=</mo><mn>7.85</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>5</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">s</mi><mspace></mspace></mrow><mo>=</mo><mn>78.5</mn><mspace width=\"0.1667em\"></mspace><mi>μ</mi><mrow><mi mathvariant=\"normal\">s</mi><mspace></mspace></mrow></mrow></math>"]]} />
          ${watch('With the diameter as the radius the answer comes out <b>4 times</b> too big.', 'لو عوّضت بالقطر مكان نصف القطر، الناتج بيطلع <b>أربع أضعاف</b>.')}`),
        page(html`<${Ask} src="Final January 2022/2023 · 6 marks" q="A coil formed by wrapping 50 turns of wire in the shape of a square is positioned in a magnetic field so that the normal to the plane of the coil makes an angle of 30° with the direction of the field. When the magnetic field is increased uniformly from 200 µT to 600 µT in 0.4 s, an emf of magnitude 80 mV is induced in the coil. What is the total length of the wire?" />
          <${Steps} id="f2" steps=${[
            ['The unknown is the side L. Area = L²:', 'المجهول طول الضلع، والمساحة مربعه:', "<math><mrow><mi>|</mi><mi>ε</mi><mi>|</mi><mo>=</mo><mi>N</mi><msup><mi>L</mi><mn class=\"tml-sml-pad\">2</mn></msup><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi><mspace width=\"0.1667em\"></mspace><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>B</mi><mi>/</mi><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>t</mi></mrow></math>"],
            ['Solve for L². ΔB = 400 µT:', 'هات مربع الضلع، والتغير 400 ميكرو:', "<span class=\"mw\"><math><msup><mi>L</mi><mn class=\"tml-sml-pad\">2</mn></msup></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>80</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.4</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow><mrow><mn>50</mn><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><msup><mn>30</mn><mo>∘</mo></msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>400</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></mfrac></mstyle></mrow></math></span>", "<math><mrow><msup><mi>L</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>=</mo><mn>1.85</mn><mtext> </mtext><msup><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mn>2</mn></msup><mo separator=\"true\">,</mo><mspace width=\"1em\"></mspace><mi>L</mi><mo>=</mo><mn>1.36</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow></mrow></math>"],
            ['4 sides in each of the 50 turns:', 'أربع أضلاع في كل لفة من الـ 50:', "<math><mrow><mi>ℓ</mi><mo>=</mo><mn>50</mn><mo>×</mo><mn>4</mn><mo>×</mo><mn>1.36</mn><mo>=</mo><mn>272</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow></mrow></math>"]]} />
          ${hand('they ask for the wire, not the side', 'المطلوب طول السلك، مش الضلع', 1)}`),
        page(html`<${Ask} src="Final August 2022/2023 · 6 marks" q="A coil of 300 turns, each a square of side 12 cm, field perpendicular to its plane. The field changes linearly from 0 to 0.6 T in 0.9 s. The magnitude of the induced emf?" />
          <${Calc} id="f3" rows=${[
            { en: 'emf', ar: 'الـ emf', u: 'V', v: 2.88, s: '2.88', how: ["<math><mrow><mi>A</mi><mo>=</mo><msup><mn>0.12</mn><mn>2</mn></msup><mo>=</mo><mn>0.0144</mn><mtext> </mtext><msup><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mn>2</mn></msup></mrow></math>", "<span class=\"mw\"><math><mrow><mi>|</mi><mi>ε</mi><mi>|</mi></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>300</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.0144</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.6</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>/</mi><mn>0.9</mn></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>2.88</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow></mrow></math></span>"] }]} />
          ${watch('The area uses the <b>side</b>, 0.12² = 0.0144 m². Not 12², and not 300 areas and then N again.', 'المساحة مربع <b>الضلع</b> بالمتر: <bdi dir="ltr">0.12² = 0.0144 m²</bdi>، وعدد اللفات بيدخل مرة واحدة بس.')}`),
        page(html`${ours}<${H2}>${t('Two coils to try alone', 'ملفين تحلهم لوحدك')}</${H2}>
          ${p('<b>(1)</b> 200 turns, square of side 10 cm, resistance 8.0 Ω. B falls from 0.8 T to 0.2 T in 0.3 s.', '<b>الأولى:</b> ملف 200 لفة، مربع ضلعه 10 سم، ومقاومته 8 أوم. المجال نزل من 0.8 لـ 0.2 تسلا في 0.3 ثانية.')}
          <${Calc} id="f4" rows=${[
            { en: 'emf', ar: 'الـ emf', u: 'V', v: 4, s: '4.0', how: ["<span class=\"mw\"><math><mrow><mi>|</mi><mi>ε</mi><mi>|</mi></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>200</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.01</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.6</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>/</mi><mn>0.3</mn></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>4.0</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow></mrow></math></span>"] },
            { en: 'current', ar: 'التيار', u: 'A', v: 0.5, s: '0.50', how: ["<math><mrow><mi>I</mi><mo>=</mo><mn>4.0</mn><mi>/</mi><mn>8.0</mn><mo>=</mo><mn>0.50</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>"] }]} />
          ${p('<b>(2)</b> 400 turns, <b>diameter</b> 20 cm. 0.5 T must fall to zero with 2 kV. In what time?', '<b>التانية:</b> ملف 400 لفة، <b>قطره</b> 20 سم. المجال 0.5 تسلا ينزل لصفر والـ emf 2 كيلو فولت. في قد إيه؟')}
          <${Calc} id="f5" rows=${[
            { en: 'time', ar: 'الزمن', u: 'ms', v: 3.1416, s: '3.14', how: ["<span class=\"mw\"><math><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>t</mi></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>400</mn><mspace width=\"0.1667em\"></mspace><mi>π</mi><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.10</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>2</mn></msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.5</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>/</mi><mn>2000</mn></mrow></math></span>", "<math><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>t</mi><mo>=</mo><mn>3.14</mn><mtext> </mtext><mpadded lspace=\"0\"><mi>ms</mi></mpadded></mrow></math>"] }]} />`),

        /* F · fields: the dipole and the line */
        fig('ph-dipole-proof', 'Type 6 · the dipole proof, asked in 2 finals', 'النوع 6 · إثبات الـ dipole، جه في فاينلين'),
        page(html`<${Ask} src="Finals January 2024/2025 (10 marks) and January 2022/2023 (6 marks)" q="+q is at x = −a and −q at x = +a. Find the electric field E at point P due to the dipole, where P is a distance y ≫ a from the origin." />
          <${Steps} id="d1" steps=${[
            ['P is equally far from both charges:', 'النقطة على نفس البعد من الاتنين:', "<math><mrow><msub><mi>E</mi><mn>1</mn></msub><mo>=</mo><msub><mi>E</mi><mn>2</mn></msub><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>k</mi><mi>e</mi></msub><mi>q</mi></mrow><mrow><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><msup><mi>a</mi><mn>2</mn></msup></mrow></mfrac></mstyle></mrow></math>"],
            ['E₁ away from +q, E₂ toward −q. The y parts cancel:', 'واحد خارج من الموجبة والتاني داخل على السالبة، والرأسي بيلغي بعضه:', "<math><mrow><msub><mi>E</mi><mi>y</mi></msub><mo>=</mo><mn>0</mn><mo separator=\"true\">,</mo><mspace width=\"1em\"></mspace><mi>E</mi><mo>=</mo><mn>2</mn><msub><mi>E</mi><mn>1</mn></msub><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></math>"],
            ['From the triangle:', 'من المثلث:', "<math><mrow><mrow><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>a</mi><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><msup><mi>a</mi><mn>2</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mn>1</mn><mi>/</mi><mn>2</mn></mrow></msup></mfrac></mstyle></mrow></math>"],
            ['Multiply:', 'اضرب:', "<math><mrow><mi>E</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>2</mn><msub><mi>k</mi><mi>e</mi></msub><mi>q</mi><mi>a</mi></mrow><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><msup><mi>a</mi><mn>2</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mn>3</mn><mi>/</mi><mn>2</mn></mrow></msup></mfrac></mstyle></mrow></math>"],
            ['y ≫ a, so drop a² beside y²:', 'النقطة بعيدة، فاشطب مربع a:', "<math><mrow><mi>E</mi><mo>≈</mo><mn>2</mn><msub><mi>k</mi><mi>e</mi></msub><mi>q</mi><mi>a</mi><mi>/</mi><msup><mi>y</mi><mn class=\"tml-sml-pad\">3</mn></msup></mrow></math>" + ' ' + LR('(along +x)')]]} />`),
        page(html`<${Ask} src="Final January 2023/2024 · 10 marks" q="(i) Determine the electric field strength at a point 1.00 cm to the left of the middle charge. (ii) If a charge of −2 µC is placed at this point, what is the magnitude of the force on it?" />
          <${Svg} h=${92} label="Three charges on a line: +6.00, +1.50 and −2.00 microcoulomb, with the point P one centimetre to the left of the middle one">
            ${Wire('M40 44H280')}${Chg(40, 44, 1)}${Chg(184, 44, 1)}${Chg(280, 44, -1)}${tx(44, 26, '+6.00 µC', 'm')}${tx(184, 26, '+1.50 µC', 'm')}${tx(282, 26, '−2.00 µC', 'm')}${Dot(136, 44)}${tx(132, 36, 'P', 'r m')}
            ${Wire('M40 62v10M136 62v10M184 62v10M280 62v10M40 67H280')}${tx(88, 88, '2 cm', 'm')}${tx(160, 88, '1 cm', 'm')}${tx(232, 88, '2 cm', 'm')}</${Svg}>
          <${Steps} id="d2" steps=${[
            ['6.00 µC pushes right, 2.00 cm away:', 'شحنة 6 لليمين، على بعد 2 سم:', "<span class=\"mw\"><math><mrow><msub><mi>k</mi><mi>e</mi></msub><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>6</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>/</mi><msup><mn>0.02</mn><mn>2</mn></msup></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>1.35</mn><mo>×</mo><msup><mn>10</mn><mn>8</mn></msup></mrow></math></span>"],
            ['1.50 µC pushes left, 1.00 cm away:', 'شحنة 1.5 للشمال، على بعد 1 سم:', "<span class=\"mw\"><math><mrow><msub><mi>k</mi><mi>e</mi></msub><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1.5</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>/</mi><msup><mn>0.01</mn><mn>2</mn></msup></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>1.35</mn><mo>×</mo><msup><mn>10</mn><mn>8</mn></msup></mrow></math></span>"],
            ['−2.00 µC pulls right, 3.00 cm away:', 'السالبة بتشد لليمين، على بعد 3 سم:', "<span class=\"mw\"><math><mrow><msub><mi>k</mi><mi>e</mi></msub><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>/</mi><msup><mn>0.03</mn><mn>2</mn></msup></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>2.00</mn><mo>×</mo><msup><mn>10</mn><mn>7</mn></msup></mrow></math></span>"],
            ['The first two cancel exactly:', 'أول اتنين لغوا بعض بالظبط:', "<math><mrow><mi>E</mi><mo>=</mo><mn>2.00</mn><mo>×</mo><msup><mn>10</mn><mn>7</mn></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></mrow></math>" + ' ' + LR('(right)')],
            ['Force on −2 µC, to the left:', 'القوة على السالبة، ناحية الشمال:', "<math><mrow><mi>F</mi><mo>=</mo><mi>|</mi><mi>q</mi><mi>|</mi><mi>E</mi><mo>=</mo><mn>40.0</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow></mrow></math>"]]} />`),
        page(html`${ours}<${H2}>${t('A field between + and −', 'نقطة بين موجبة وسالبة')}</${H2}>
          <${Svg} h=${88} label="plus 4 microcoulomb, then P 2 centimetres to its right, then minus 1 microcoulomb 1 centimetre further">
            ${Wire('M70 42H250')}${Chg(70, 42, 1)}${Chg(250, 42, -1)}${Dot(190, 42)}${tx(70, 24, '+4 µC', 'm')}${tx(250, 24, '−1 µC', 'm')}${tx(190, 34, 'P', 'm r')}${Wire('M70 58v10M190 58v10M250 58v10M70 63H250')}${tx(130, 84, '2 cm', 'm')}${tx(220, 84, '1 cm', 'm')}</${Svg}>
          ${p('Find the field at P, then the force on −5.00 nC placed there.', 'هات المجال عند P، وبعدين القوة على شحنة سالبة 5 نانو كولوم هناك.')}
          <${Calc} id="d3" rows=${[
            { en: 'Field of +4 µC', ar: 'مجال الـ 4', u: '×10⁷ N/C', v: 8.99, s: '8.99', how: ["<math><mrow><msub><mi>E</mi><mn>4</mn></msub><mo>=</mo><msub><mi>k</mi><mi>e</mi></msub><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>4</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>/</mi><msup><mn>0.02</mn><mn>2</mn></msup></mrow></math>", "<math><mrow><msub><mi>E</mi><mn>4</mn></msub><mo>=</mo><mn>8.99</mn><mo>×</mo><msup><mn>10</mn><mn>7</mn></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></mrow></math>"] },
            { en: 'Field of −1 µC', ar: 'مجال الـ 1', u: '×10⁷ N/C', v: 8.99, s: '8.99', how: ["<math><mrow><msub><mi>E</mi><mn>1</mn></msub><mo>=</mo><msub><mi>k</mi><mi>e</mi></msub><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>/</mi><msup><mn>0.01</mn><mn>2</mn></msup></mrow></math>", "<math><mrow><msub><mi>E</mi><mn>1</mn></msub><mo>=</mo><mn>8.99</mn><mo>×</mo><msup><mn>10</mn><mn>7</mn></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></mrow></math>"] },
            { en: 'Total field', ar: 'المجال الكلي', u: '×10⁸ N/C', v: 1.798, s: '1.80', how: ["<math><mrow><mi>E</mi><mo>=</mo><mn>1.80</mn><mo>×</mo><msup><mn>10</mn><mn>8</mn></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></mrow></math>" + ' ' + LR('(right)')] },
            { en: 'Force', ar: 'القوة', u: 'N', v: 0.899, s: '0.899', how: ["<span class=\"mw\"><math><mi>F</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>5</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>9</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1.798</mn><mo>×</mo><msup><mn>10</mn><mn>8</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>0.899</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow></mrow></math></span>"] }]} />
          ${hand('between + and − the two fields add; the force on −5 nC is to the left', 'بين الموجبة والسالبة المجالين بيتجمعوا، والقوة على السالبة للشمال')}`),

        /* G · Gauss */
        page(html`<${Ask} src="Final January 2025/2026 · 10 marks" q="A spherical Gaussian surface surrounds a point charge q. Describe what happen to the total flux through the surface and why if:" />
          <${Cover} id="g1" rows=${A ? [
            ['(a) الشحنة بقت 3 أضعاف', '<b>الفيض 3 أضعاف</b>، لأنه طردي مع الشحنة اللي جوه.'],
            ['(b) نصف القطر اتضاعف', '<b>مش بيتغير</b>. المجال بيقل للربع والمساحة بتزيد 4 مرات.'],
            ['(c) السطح بقى مكعب', '<b>مش بيتغير</b>. الشكل مش بيفرق.'],
            ['(d) الشحنة اتنقلت لمكان تاني جوه', '<b>مش بيتغير</b>. المهم إنها جوه.'],
            ['(e) الشحنة خرجت بره', '<b>بيبقى صفر</b>. كل خط داخل بيخرج تاني.']] : [
            ['(a) the charge is tripled', 'The flux is <b>tripled</b>: it is proportional to the charge inside.'],
            ['(b) the radius is doubled', '<b>No change.</b> E falls as 1/r², the area grows as r².'],
            ['(c) the surface is a cube', '<b>No change.</b> The shape does not matter.'],
            ['(d) the charge moves inside', '<b>No change.</b> It is still enclosed.'],
            ['(e) the charge moves outside', 'The flux is <b>zero</b>: every line that enters also leaves.']]} />
          ${M("<math><mrow><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mi>E</mi></msub><mo>=</mo><mo movablelimits=\"false\">∮</mo><mover><mi>E</mi><mo stretchy=\"false\" class=\"tml-vec chr-med wbk-med-vec\">→</mo></mover><mo>⋅</mo><mi>d</mi><mover><mi>A</mi><mo stretchy=\"false\" class=\"tml-vec chr-lrg wbk-lrg-vec\">→</mo></mover><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><msub><mi>q</mi><mrow><mi>i</mi><mi>n</mi></mrow></msub><msub><mi>ε</mi><mn>0</mn></msub></mfrac></mstyle></mrow></math>")}
          ${hand('write this law first, then one reason for each part', 'اكتب القانون ده الأول، وبعدين سبب واحد لكل جزء')}`),
        page(html`${ours}<${H2}>${t('Five other changes', 'خمس تغييرات تانية')}</${H2}>
          ${p('The same sphere around q. What happens to the total flux?', 'نفس الكرة حوالين q. الفيض الكلي هيحصل له إيه؟')}
          <${Cover} id="g2" rows=${A ? [
            ['الشحنة بقت سالبة بنفس القيمة', 'نفس المقدار بس <b>سالب</b>: الخطوط بقت داخلة.'],
            ['نصف القطر بقى النص', '<b>مش بيتغير</b> طول ما الشحنة جوه.'],
            ['حطينا شحنة سالبة زيها جوه', '<b>صفر</b>: صافي الشحنة اللي جوه صفر.'],
            ['حطينا شحنة تانية بره', '<b>مش بيتغير</b>: اللي بره مالوش دعوة.'],
            ['حطينا شحنة 2q كمان جوه', 'الفيض <b>3 أضعاف</b>: المجموع جوه بقى <bdi dir="ltr">3q</bdi>']] : [
            ['q becomes −q', 'Same size, <b>negative</b>: the lines now enter.'],
            ['the radius is halved', '<b>No change</b>, while q is still inside.'],
            ['−q is added inside', '<b>Zero</b>: the net charge inside is zero.'],
            ['another q is put outside', '<b>No change</b>: outside charges do not count.'],
            ['2q more is put inside', '<b>Tripled</b>: 3q is inside now.']]} />
          <${Talk} who="prot">${X('Zero flux does not mean zero field! It only means as many lines enter as leave ‡.', 'الفيض صفر مش معناه إن المجال صفر! معناه إن اللي داخل قد اللي خارج ‡.')}</${Talk}>`),

        /* H · the proton */
        page(html`<${Ask} src="Final January 2024/2025 · 10 marks" q="A proton moves perpendicular to a uniform magnetic field B at 1×10⁷ m/s and experiences an acceleration of 2×10¹³ m/s² in the +x direction when its velocity is in the +z direction. Determine the magnitude and direction of the magnetic field." />
          <${Steps} id="p1" steps=${[
            ['The magnetic force makes the acceleration:', 'القوة المغناطيسية هي اللي عاملة العجلة:', "<math><mrow><mi>m</mi><mi>a</mi><mo>=</mo><mi>q</mi><mi>v</mi><mi>B</mi><mo separator=\"true\">,</mo><mspace width=\"1em\"></mspace><mi>B</mi><mo>=</mo><mi>m</mi><mi>a</mi><mi>/</mi><mi>q</mi><mi>v</mi></mrow></math>"],
            ['Numbers:', 'عوّض:', "<span class=\"mw\"><math><mi>B</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1.67</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>27</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2</mn><mo>×</mo><msup><mn>10</mn><mn>13</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1.6</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>19</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mn>10</mn><mn>7</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></mfrac></mstyle></mrow></math></span>", "<math><mrow><mi>B</mi><mo>=</mo><mn>2.09</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>2</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">T</mi><mspace></mspace></mrow></mrow></math>"],
            ['Direction: v × B must point along +x.', 'الاتجاه: حاصل ضرب v في B لازم يطلع ناحية x الموجب.', "<math><mrow><mover><mi>k</mi><mo stretchy=\"false\" class=\"wbk-acc\" style=\"math-depth:0;\">ˆ</mo></mover><mo>×</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mover><mi>j</mi><mo stretchy=\"false\" class=\"wbk-acc\" style=\"math-depth:0;\">ˆ</mo></mover><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">+</mo><mover><mi>i</mi><mo stretchy=\"false\" class=\"wbk-acc\" style=\"math-depth:0;\">ˆ</mo></mover></mrow></math>"],
            ['So B is along <b>−y</b>.', 'يبقى المجال ناحية <b>y السالب</b>.']]} />
          ${watch('Magnitude <b>and</b> direction: two answers. Right hand: fingers out of the page (+z), thumb right (+x), they can curl only down.', 'مطلوب المقدار <b>والاتجاه</b>. إيدك اليمين: الصوابع خارجة من الورقة، والإبهام يمين، يبقى بتتني لتحت بس.')}`),
        page(html`${ours}<${H2}>${t('Now an electron', 'دلوقتي إلكترون')}</${H2}>
          ${p('An electron moves perpendicular to B at 2 × 10⁷ m/s along +z. Its acceleration is 4 × 10¹⁵ m/s² along +x. Find B. (m = 9.11 × 10⁻³¹ kg)', 'إلكترون ماشي عمودي على المجال ناحية z الموجب، وعجلته ناحية x الموجب. هات المجال.<span class="ltr">v = 2 × 10⁷ m/s, a = 4 × 10¹⁵ m/s²</span><span class="ltr">m = 9.11 × 10⁻³¹ kg</span>')}
          <${Calc} id="p2" rows=${[{ en: 'B', ar: 'المجال', u: '×10⁻³ T', v: 1.13875, s: '1.14', how: ["<span class=\"mw\"><math><mi>B</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>9.11</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>31</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>4</mn><mo>×</mo><msup><mn>10</mn><mn>15</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1.6</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>19</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2</mn><mo>×</mo><msup><mn>10</mn><mn>7</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></mfrac></mstyle></mrow></math></span>", "<math><mrow><mi>B</mi><mo>=</mo><mn>1.14</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">T</mi><mspace></mspace></mrow></mrow></math>"] }]} />
          <${Box} kind="brain">${p('And the direction? Careful: the charge is negative.', 'والاتجاه؟ خلي بالك: الشحنة سالبة.')}
            <${K.Reveal} id="p2r">${p('Along <b>+y</b>. The force on a negative charge is opposite to v × B, so v × B must point along −x, and k̂ × ĵ = −î.', 'ناحية <b>y الموجب</b>. القوة على السالبة عكس حاصل الضرب، يبقى حاصل الضرب ناحية x السالب:<span class="ltr">k̂ × ĵ = −î</span>')}</${K.Reveal}></${Box}>
          ${hand('same drawing as the proton, answer turned around', 'نفس رسمة البروتون، والإجابة معكوسة')}`),

        /* showdowns */
        page(html`<${Fireside} sub=${t('Lecture 4 meets Lecture 5', 'محاضرة 4 قابلت محاضرة 5')} />
          <${Chat} names=${[t('Capacitor', 'المكثف'), t('Resistor', 'المقاومة')]} lines=${[
            [0, t('Put us in parallel and I simply <b>add</b>.', 'حطنا parallel وأنا <b>بتجمع</b> على طول.')],
            [1, t('I add in <b>series</b>. In parallel I take reciprocals.', 'أنا بتجمع في الـ <b>series</b>. وفي الـ parallel بالمقلوب.')],
            [0, t('In series we all hold the same <b>charge</b>.', 'في الـ series كلنا شايلين نفس <b>الشحنة</b>.')],
            [1, t('In series we all carry the same <b>current</b>.', 'وإحنا في الـ series بيعدّي فينا نفس <b>التيار</b>.')],
            [0, t('And in parallel?', 'وفي الـ parallel؟')],
            [1, t('Same <b>voltage</b>, both of us. At last we agree.', 'نفس <b>الجهد</b>، أنا وإنت. أخيرًا اتفقنا.')],
            [0, t('In steady state I stop the current.', 'في الحالة steady أنا بوقف التيار.')],
            [1, t('Then I have no voltage. All of it is yours.', 'ساعتها أنا جهدي صفر، وكله عندك إنت.')]]} />
          ${hand('the rules are swapped: C adds in parallel, R adds in series', 'القواعد معكوسة: المكثفات تتجمع parallel والمقاومات series')}`, t('Showdowns', 'المواجهات')),
        page(html`<${Fireside} sub=${t('Lecture 2 meets Lecture 7', 'محاضرة 2 قابلت محاضرة 7')} />
          <${Chat} names=${[t('Electric force', 'الكهربية'), t('Magnetic force', 'المغناطيسية')]} lines=${[
            [0, t('I push any charge, even at <b>rest</b>.', 'أنا بزق أي شحنة، حتى لو <b>واقفة</b>.')],
            [1, t('I need it to <b>move</b>, and not along my lines.', 'أنا لازم <b>تتحرك</b>، ومش على خطوطي.')],
            [0, t('I act <b>along</b> the field.', 'أنا باشتغل <b>مع</b> المجال.')],
            [1, t('I act <b>perpendicular</b> to it, and to the velocity.', 'وأنا <b>عمودية</b> عليه وعلى السرعة.')],
            [0, t('I do <b>work</b>. I can speed it up.', 'أنا بعمل <b>شغل</b> وبزوّد السرعة.')],
            [1, t('I only turn it. A circle, same speed.', 'أنا بلفّها بس. دايرة وبنفس السرعة.')],
            [0, t('My field is in N/C.', 'مجالي بوحدة <bdi dir="ltr">N/C</bdi>')],
            [1, t('Mine is in N/(A·m), the tesla.', 'ومجالي <bdi dir="ltr">N/(A·m)</bdi> يعني تسلا.')]]} />
          ${hand('"acts only when the particle is in motion": True in 3 finals', 'جملة إنها بتأثر على المتحرك بس: صح في تلات فاينلات')}`),
        page(html`<${H2}>${t('Who am I?', 'أنا مين؟')}</${H2}>${p('Six voices from the course.', 'ست أصوات من المادة.')}
          <${Match} id="who" left=${A ? ['بعدّ الشحنة اللي جوه وبس', 'بعاكس التغير', 'مقاومة في سعة، وبالثانية', 'أقصى جهد للبطارية', 'أمبير في متر مربع', 'النسبة بين مجالين الموجة'] : ['I count the charge inside', 'I oppose the change', 'R times C, in seconds', 'most volts of a battery', 'ampere times metre²', 'E over B in a wave']}
            right=${A ? ['الـ emf', 'سرعة الضوء', 'قانون جاوس', 'قانون لنز', 'العزم المغناطيسي', 'الـ time constant'] : ['the emf', 'speed of light', "Gauss's law", "Lenz's law", 'magnetic moment', 'time constant']} answer=${[2, 3, 5, 0, 4, 1]} />`),

        /* exam corner */
        page(html`<${Tag}>${t('Exam corner · Lecture 5', 'ركن الامتحان · محاضرة 5')}</${Tag}>${mq('x1', /500 W heater carries/)}${mq('x2', /60-watt light bulb/)}`, t('Exam corner', 'ركن الامتحان')),
        page(html`<${Tag}>${t('Exam corner · Lecture 5', 'ركن الامتحان · محاضرة 5')}</${Tag}>${mq('x3', /operates at 100 W, what current/)}${mq('x4', /Three resistors, with values/)}`),
        page(html`<${Tag}>${t('Exam corner · Lecture 4', 'ركن الامتحان · محاضرة 4')}</${Tag}>${mq('x5', /C1=5µF and C2=12µF/)}${mq('x6', /stores a charge of magnitude 1mC/)}`),
        page(html`<${Tag}>${t('Exam corner · Lectures 2 and 7', 'ركن الامتحان · محاضرة 2 و 7')}</${Tag}>${mq('x7', /10 cm from an isolated point particle/)}${mq('x8', /rectangular loop of 120 turns/)}`),
        page(html`<${Tag}>${t('Exam corner · Lectures 7 and 9', 'ركن الامتحان · محاضرة 7 و 9')}</${Tag}>${mq('x9', /accelerated through 2400 V from rest/)}${mq('x10', /single turn of crosss/)}`),
        page(html`<${Tag}>${t('Exam corner · Lectures 9 and 10', 'ركن الامتحان · محاضرة 9 و 10')}</${Tag}>${mq('x11', /induced emf is proportional to: /)}${mq('x12', /Radio waves of wavelength 300 m/)}`),
        page(html`<${Box} kind="exam" title=${t('Practice questions', 'أسئلة تدريب')}>${pq('y1', /discharges through a resistor\. The charge left/)}<${Gap} h=${10} />${pq('y2', /Its speed is doubled and the field is the same/)}</${Box}>`),

        /* exam day */
        page(html`<${H2}>${t('Exam day: 120 minutes', 'يوم الامتحان: 120 دقيقة')}</${H2}>
          <p className="hf-phyF-src">${t('Our plan for 30 short questions and 30 marks of problems', 'خطة من عندنا لـ 30 سؤال قصير و 30 درجة مسائل')}</p>
          <div className="hf-phyF-plan hf-in">${[
            ["5'", 'Read it all. If there is a choice, pick your problems now.', 'اقرا الورقة كلها. ولو فيه اختيار، اختار مسائلك دلوقتي.'],
            ["35'", 'The short questions, about one minute each.', 'الأسئلة القصيرة، دقيقة تقريبًا لكل واحد.'],
            ["65'", 'The problems: about 20 minutes for 10 marks, Kirchhoff first.', 'المسائل: حوالي 20 دقيقة لكل 10 درجات، وابدأ بكيرشوف.'],
            ["15'", 'Check: units, directions, junctions, and a second press of the calculator.', 'راجع: الوحدات والاتجاهات والتيارات، واحسب مرة تانية.']
          ].map((x, i) => html`<div key=${i}><b className="m" dir="ltr">${x[0]}</b><p>${T(x[A ? 2 : 1])}</p></div>`)}</div>
          <${Box} kind="watch" title=${t('Marks people lose', 'درجات بتضيع')}>
            <${K.UL} items=${L([
              ['cm, cm², µ, n, mT, kV, GHz left as they are.', 'السنتي والميكرو والملي والجيجا من غير تحويل.'],
              ['Diameter used as the radius.', 'القطر مكان نصف القطر.'],
              ['A vector without its direction.', 'متجه من غير اتجاه.'],
              ['r not squared, or cos where sin is needed.', 'المسافة من غير تربيع، أو cos مكان sin.'],
              ['A number without its unit.', 'رقم من غير وحدة.']])} /></${Box}>`, t('Exam day', 'يوم الامتحان')),

        page(html`<${Bullets} items=${L([
          ['Coulomb: product of the charges over r². Signs only draw the arrows.', 'كولوم: حاصل الضرب على مربع المسافة. والإشارات للأسهم بس.'],
          ['F = qE. Field out of +, into −. Dipole far away: 2k<sub>e</sub>qa/y³.', 'القوة هي الشحنة في المجال، والمجال خارج من الموجب. والـ dipole بمكعب المسافة.'],
          ['Gauss: only the net charge inside counts, over ε₀.', 'جاوس: صافي الشحنة اللي جوه بس، على السماحية.'],
          ['Sphere: compare r with a before you choose.', 'الكرة: قارن المسافة بنصف القطر الأول.'],
          ['C = ε₀A/d. Parallel adds. Series keeps the charge.', 'السعة بالمساحة على المسافة. الـ parallel جمع، والـ series نفس الشحنة.'],
          ['Q = It. P = IΔV = I²R = ΔV²/R. R = ρl/A.', 'التيار في الزمن شحنة، والقدرة ليها تلات صور:<span class="ltr">P = IΔV = I²R = ΔV²/R</span>'],
          ['Kirchhoff: one junction, two loops, four signs.', 'كيرشوف: junction واحدة، ولفّتين، وأربع إشارات.'],
          ['Ammeter: a known current. Steady capacitor: zero current.', 'الأميتر تيار معروف، والمكثف في steady تياره صفر.'],
          ['τ = RC, in seconds. MΩ × µF = s.', 'الـ time constant بالثانية، وميجا في ميكرو ثواني على طول.']])} />`, t('Bullet points', 'الخلاصة')),
        page(html`<${Bullets} items=${L([
          ['F = |q|vB sin θ and F = ILB sin θ: zero when parallel, maximum at 90°.', 'القوة المغناطيسية صفر مع التوازي، وأكبر ما يمكن عند 90.'],
          ['Right hand for +. Reverse for the electron.', 'اليمين للموجبة، واعكس للإلكترون.'],
          ['µ = NIA in A·m². θ from the normal.', 'العزم لفات في تيار في مساحة، والزاوية مع العمودي.'],
          ['Solenoid: µ₀NI/L, one question in every final.', 'الـ solenoid سؤال في كل فاينل:<span class="ltr">B = µ₀NI/L</span>'],
          ['Faraday: rate of change of the flux. Emf = NA cos θ ΔB/Δt.', 'فاراداي: معدل تغير الفيض، ومساحة لفة واحدة.'],
          ['Lenz: against the change.', 'لنز: عكس التغير.'],
          ['Wave: B = E/c, λ = 2π/k, ω = ck, f = c/λ.', 'الموجة:<span class="ltr">B = E/c, λ = 2π/k, ω = ck, f = c/λ</span>'],
          ['T = N/(A·m). F = C/V. A = C/s. C = A·s. W = J/s.', 'الوحدات:<span class="ltr">T = N/(A·m), F = C/V, A = C/s, W = J/s</span>'],
          ['SI units first, direction last, unit always.', 'الوحدات الدولية الأول، والاتجاه في الآخر، والوحدة دايمًا.']])} />`),

        page(html`<div className="hf-end hf-in"><${H1}>${t('Now go and get your sixty', 'روح بقى هات الستين')}</${H1}>
          <${Hand}>${t('close the book, take a pen, solve one circuit from memory', 'اقفل الكتاب، وامسك القلم، وحل دايرة واحدة من دماغك')}</${Hand}>
          <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: ALL, only: 'prof', t: Date.now() } }}>${t("All the doctors' questions", 'كل أسئلة الدكاترة')}</${Go}>
          <${Go} to=${{ mode: 'quiz', quizPreset: { lecs: ALL, mock: 40, t: Date.now() } }}>${t('A timed mock final', 'فاينل تجريبي بالوقت')}</${Go}>
          <${Go} to=${{ mode: 'papers' }}>${t('The past papers', 'الامتحانات اللي فاتت')}</${Go}>
          <${Go} to=${{ mode: 'read', lec: 'fin', anchor: null }}>${t('The final summary', 'ملخص الفاينل')}</${Go}>
          <${Talk} who="elec">${X('I was in every problem, and you found me every time.', 'كنت في كل مسألة، ولقيتني كل مرة.')}</${Talk}></div>`, t('The end', 'النهاية'))
      ];
    }
  };
})();
