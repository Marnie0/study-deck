// Head First final revision for Computer Architecture (built on hf.js), English + Egyptian Arabic, same pages in both.
// The whole course in one book, in the order of the marks in the six papers we have (four finals, two midterm models): a self-rating, a course map, the anatomy of the papers,
// a hot list counted from the papers, then program execution, addressing modes, unsigned multiplication, cache mapping, disks and RAID, I/O, the IAS, internal memory and the
// definitions, each with the drawing to copy and the exam's own problems to fill in; look-alikes, traps, an exam corner, a mock and an exam-day plan (ours).
// Traces, address fields, hits and misses are computed, not typed. ‡ marks a fact that is not in the slides or a slide mistake put right.
(function () {
  const H = window.HF; H.chapters.arch = H.chapters.arch || {};
  const { html } = H.K; const { useState, useEffect } = React; const calm = H.K.calm;
  const useAr = () => H.K.useKit().lang === 'ar';
  // {{A, Q}} = a short piece that keeps its own left-to-right order inside an Arabic line
  const fm = s => typeof s === 'string' ? s.replace(/\{\{(.+?)\}\}/g, '<bdi dir="ltr" style="white-space:nowrap">$1</bdi>') : s;
  const T = s => H.K.T(fm(s));
  const tt = (ar, en, a) => fm(ar ? a : en);

  if (!document.getElementById('hf-css-archF')) {
    const s = document.createElement('style'); s.id = 'hf-css-archF';
    s.textContent = `
.hfb{ --archF-1:#2563EB; --archF-2:#7C3AED; --archF-3:#0E8F62; --archF-4:#C26A06; }
@media (prefers-color-scheme: dark){ :root:not([data-theme="light"]) .hfb{ --archF-1:#82A8FF; --archF-2:#BC9BF7; --archF-3:#55D3A6; --archF-4:#F5B358; } }
:root[data-theme="dark"] .hfb{ --archF-1:#82A8FF; --archF-2:#BC9BF7; --archF-3:#55D3A6; --archF-4:#F5B358; }
.hfb .hf-archF-src{ font:700 13px/1.2 var(--body); color:var(--graphite); margin:0; }
.hfb .hf-archF-rd{ display:grid; gap:2px; }
.hfb .hf-archF-rd .rw{ display:grid; grid-template-columns:24px 1fr auto; gap:7px; align-items:center; padding:1px 0; border-bottom:1px dotted var(--faint); }
.hfb .hf-archF-n{ width:23px; height:23px; border-radius:50%; display:inline-grid; place-items:center; font:800 13px/1 var(--body); color:var(--paper); flex:none; }
.hfb .hf-archF-g1{ background:var(--archF-1); } .hfb .hf-archF-g2{ background:var(--archF-2); } .hfb .hf-archF-g3{ background:var(--archF-3); } .hfb .hf-archF-g4{ background:var(--archF-4); }
.hfb .hf-archF-rd .nm{ font:600 13.5px/1.2 var(--body); color:var(--ink); }
.hfb .hf-archF-rd .bt{ display:flex; gap:3px; }
.hfb .hf-archF-rd .bt button{ font:700 13px/1 var(--body); height:24px; padding:0 7px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-archF-rd .bt button.k0[aria-pressed="true"]{ background:var(--hf-red); border-color:var(--hf-red); color:var(--paper); }
.hfb .hf-archF-rd .bt button.k1[aria-pressed="true"]{ background:var(--archF-4); border-color:var(--archF-4); color:var(--paper); }
.hfb .hf-archF-rd .bt button.k2[aria-pressed="true"]{ background:var(--ok); border-color:var(--ok); color:var(--paper); }
.hfb .hf-archF-steps{ display:grid; gap:4px; }
.hfb .hf-archF-steps p{ margin:0; display:grid; grid-template-columns:22px 1fr; gap:7px; font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-archF-steps p > b:first-child{ font:800 15px/1.2 var(--body); color:var(--hf-k); }
.hfb .hf-archF-map{ position:relative; height:226px; }
.hfb .hf-archF-map svg{ position:absolute; left:0; top:0; width:100%; height:100%; overflow:visible; }
.hfb .hf-archF-stop{ position:absolute; transform:translateX(-50%); width:80px; display:flex; flex-direction:column; align-items:center; gap:3px; background:none; border:0; padding:0; cursor:pointer; color:var(--ink); }
.hfb .hf-archF-stop .hf-archF-n{ width:31px; height:31px; font-size:14.5px; border:3px solid var(--paper); box-shadow:0 0 0 2px var(--hf-line); transition:transform .25s; }
.hfb .hf-archF-stop.on .hf-archF-n{ transform:scale(1.2); box-shadow:0 0 0 3px var(--hf-line); }
@keyframes hf-archF-pulse{ 50%{ box-shadow:0 0 0 7px color-mix(in srgb, var(--hf-k) 25%, transparent); } }
.hfb .hf-archF-stop > span:last-child{ font:600 13px/1.12 var(--body); text-align:center; }
.hfb .hf-archF-stop.on > span:last-child{ font-weight:800; }
.hfb .hf-archF-card{ border:2px solid var(--hf-line); border-radius:9px; padding:8px 10px; height:158px; overflow:hidden; background:var(--paper); box-shadow:4px 4px 0 var(--hf-grey2); }
.hfb .hf-archF-card .hd{ display:flex; align-items:center; gap:7px; margin:0 0 4px; font:800 15px/1.15 var(--body); color:var(--ink); }
.hfb .hf-archF-card .lb{ font:700 13px/1.2 var(--body); text-transform:uppercase; letter-spacing:.05em; color:var(--graphite); margin:0; }
.hfb .hf-archF-card .tx{ font-size:14px; line-height:1.33; margin:2px 0 0; color:var(--ink); }
.hfb .hf-archF-card .pp{ font:700 13px/1.2 var(--body); color:var(--hf-k); margin:4px 0 0; }
.hfb .hf-archF-legend{ display:flex; flex-wrap:wrap; gap:4px 10px; }
.hfb .hf-archF-legend span{ display:inline-flex; align-items:center; gap:5px; font:600 13px/1.1 var(--body); color:var(--ink); }
.hfb .hf-archF-legend i{ width:11px; height:11px; border-radius:50%; display:inline-block; }
.hfb .hf-archF-tabs{ display:flex; gap:4px; flex-wrap:wrap; }
.hfb .hf-archF-tabs button{ flex:1 1 0; min-width:0; min-height:32px; padding:3px 6px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); font:700 13px/1.1 var(--body); cursor:pointer; }
.hfb .hf-archF-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-archF-tabs button.dn{ border-color:var(--ok); }
.hfb .hf-archF-dots{ display:flex; justify-content:space-between; gap:3px; padding:4px 2px; }
.hfb .hf-archF-dots .hf-archF-n{ opacity:.22; transition:opacity .3s, transform .3s; }
.hfb .hf-archF-dots .hf-archF-n.on{ opacity:1; transform:scale(1.12); }
.hfb .hf-archF-chain{ display:grid; gap:5px; }
.hfb .hf-archF-chain p{ margin:0; font-size:14px; line-height:1.32; color:var(--ink); padding:5px 9px; border-left:4px solid var(--hf-k); background:var(--hf-grey); border-radius:0 6px 6px 0; }
.hfb .hf-archF-bar{ display:flex; height:30px; border:2px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-archF-bar span{ display:grid; place-items:center; font:800 13px/1 var(--body); color:var(--paper); border-left:2px solid var(--paper); white-space:nowrap; overflow:hidden; }
.hfb .hf-archF-bar span:first-child{ border-left:0; }
.hfb .hf-archF-qs{ display:grid; gap:5px; }
.hfb .hf-archF-qs > div{ display:grid; grid-template-columns:50px 1fr; gap:8px; align-items:start; border-bottom:1px dotted var(--faint); padding-bottom:4px; }
.hfb .hf-archF-qs b.q{ font:800 14px/1.2 var(--body); color:var(--hf-k); }
.hfb .hf-archF-qs p{ margin:0; font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-archF-qs p small{ display:block; font-size:13px; color:var(--graphite); line-height:1.3; }
.hfb .hf-archF-hot{ display:grid; gap:3px; }
.hfb .hf-archF-hot > div{ display:grid; grid-template-columns:18px 1fr 118px; gap:6px; align-items:center; }
.hfb .hf-archF-hot .r{ font:800 13px/1 var(--body); color:var(--graphite); text-align:center; }
.hfb .hf-archF-hot .nm{ font:600 13.5px/1.15 var(--body); color:var(--ink); }
.hfb .hf-archF-hot .nm small{ font:600 13px/1 var(--body); color:var(--graphite); margin-left:4px; }
.hfb .hf-archF-hot .bx{ display:flex; align-items:center; gap:4px; }
.hfb .hf-archF-hot .tr{ flex:none; width:58px; height:13px; background:var(--hf-grey2); border-radius:3px; display:flex; overflow:hidden; }
@keyframes hf-archF-grow{ from{ transform:scaleX(0); } }
.hfb .hf-archF-hot .v{ font:800 13px/1 var(--body); color:var(--ink); min-width:18px; }
.hfb .hf-archF-hot .m{ font:600 13px/1 var(--body); color:var(--graphite); white-space:nowrap; }
.hfb .hf-archF-hot .sep{ grid-column:1 / -1; border-top:1.5px dashed var(--faint); margin:2px 0; height:0; }
.hfb .hf-archF-kn{ display:grid; gap:4px; }
.hfb .hf-archF-kn p{ margin:0; font-size:14px; line-height:1.31; color:var(--ink); padding:3px 0 3px 9px; border-left:3px solid var(--hf-k); }
.hfb .hf-archF-kn p b{ font-weight:700; }
.hfb .hf-archF-kn p.ly{ border-left-style:dashed; }
.hfb .hf-archF-chips{ display:flex; flex-wrap:wrap; gap:4px; }
.hfb .hf-archF-chips button{ font:600 13px/1.1 var(--body); min-height:30px; padding:4px 8px; border-radius:99px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-archF-chips button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-archF-chips button.ok{ background:var(--ok); border-color:var(--ok); color:var(--paper); }
.hfb .hf-archF-chips button.no{ background:var(--hf-red); border-color:var(--hf-red); color:var(--paper); }
.hfb .hf-archF-chips button.miss{ border-color:var(--ok); border-style:dashed; }
.hfb .hf-archF-meth{ border:2px solid var(--hf-k); border-radius:9px; padding:8px 10px; background:color-mix(in srgb, var(--hf-k) 6%, var(--paper)); }
.hfb .hf-archF-meth h5{ margin:0 0 4px; font:800 14px/1.1 var(--body); text-transform:uppercase; letter-spacing:.06em; color:var(--hf-k); }
.hfb .hf-archF-meth ol{ margin:0; padding-left:1.2em; }
.hfb .hf-archF-meth li{ font-size:14px; line-height:1.32; margin:0 0 2px; color:var(--ink); }
.hfb .hf-archF-plan{ display:grid; gap:4px; }
.hfb .hf-archF-plan > div{ display:grid; grid-template-columns:58px 1fr; gap:8px; align-items:center; }
.hfb .hf-archF-plan b.m{ font:800 18px/1 var(--body); color:var(--hf-k); text-align:center; border:2px solid var(--hf-k); border-radius:7px; padding:5px 0; }
.hfb .hf-archF-plan p{ margin:0; font-size:14px; line-height:1.3; color:var(--ink); }
.hf-ar .hf-archF-kn p{ border-left:0; border-right:3px solid var(--hf-k); padding:2px 9px 2px 0; }
.hf-ar .hf-archF-chain p{ border-left:0; border-right:4px solid var(--hf-k); border-radius:6px 0 0 6px; }
.hf-ar .hf-archF-hot .nm small{ margin-left:0; margin-right:4px; }
.hf-ar .hf-archF-meth ol{ padding-left:0; padding-right:1.3em; }
@media (prefers-reduced-motion: reduce){ .hfb .hf-archF-stop.on.pulse .hf-archF-n, .hfb .hf-archF-hot .tr i{ animation:none; } }
.hfb .hf-archF-hot > div{ grid-template-columns:18px 1fr 112px; }
.hf-ar .hf-archF-kn p, .hf-ar .hf-archF-chain p, .hf-ar .hf-archF-card .tx, .hf-ar .hf-archF-qs p, .hf-ar .hf-archF-meth li, .hf-ar .hf-archF-plan p, .hf-ar .hf-archF-steps p{ font-size:13.5px; line-height:1.5; }
.hfb .hf-archF-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 6px; background:var(--paper); }
.hfb .hf-archF-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-archF-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; }
.hfb .hf-archF-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-archF-ex > p, .hf-ar .hf-archF-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-archF-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-archF-tb > span{ padding:4px 7px; font-size:13.8px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); display:flex; align-items:center; }
.hfb .hf-archF-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-archF-tb > span.k{ background:var(--hf-grey); font-weight:600; }
.hf-ar .hf-archF-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-archF-rp{ display:grid; gap:6px; direction:ltr; }
.hfb .hf-archF-rp .q{ margin:0; font:600 13.8px/1.35 var(--body); color:var(--ink); } .hfb .hf-archF-rp .q small{ font:600 12.5px/1 var(--body); color:var(--graphite); }
.hfb .hf-archF-rp .os{ display:grid; gap:4px; margin-top:3px; }
.hfb .hf-archF-rp .tf{ display:grid; grid-template-columns:minmax(0,1fr) 112px; gap:8px; align-items:center; } .hfb .hf-archF-rp .tf .os{ margin:0; }
.hfb .hf-archF-rp .os button{ font:600 13.5px/1.2 var(--body); min-height:32px; padding:3px 4px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; min-width:0; }
.hfb .hf-archF-rp .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-archF-rp .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-archF-rp .w{ margin:0; min-height:50px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-archF-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-archF-pb{ display:grid; gap:7px; }
.hfb .hf-archF-ask{ border:2px solid var(--hf-line); border-radius:8px; padding:6px 10px; background:var(--hf-grey); }
.hfb .hf-archF-ask b.pp{ display:block; font:800 13px/1.2 var(--body); color:var(--hf-k); margin-bottom:3px; }
.hfb .hf-archF-ask p{ margin:0; font-size:14.5px; line-height:1.35; color:var(--ink); }
.hfb .hf-archF-st{ display:grid; gap:4px; }
.hfb .hf-archF-st > div{ display:grid; grid-template-columns:20px minmax(0,1fr); gap:7px; border-bottom:1px dotted var(--faint); padding-bottom:3px; }
.hfb .hf-archF-st .n{ width:19px; height:19px; margin-top:1px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hfb .hf-archF-st p{ margin:0; font-size:13.8px; line-height:1.34; color:var(--ink); }
.hf-ar .hf-archF-ask b.pp, .hf-ar .hf-archF-ask p, .hf-ar .hf-archF-st p{ font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-archF-st p{ font-size:13.5px; line-height:1.5; }
.hfb .hf-archF-map .hf-archF-stop{ width:78px; }
.hfb .hf-archF-map .hf-archF-stop{ width:98px; }
.hfb .hf-archF-f{ direction:ltr; text-align:left; font:600 13.6px/1.5 var(--mono); color:var(--ink); white-space:pre-wrap; font-variant-ligatures:none; }
.hfb .hf-archF-ft{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; direction:ltr; }
.hfb .hf-archF-ft > *{ min-width:0; min-height:23px; padding:1px 4px; border:0; border-top:1px solid var(--hf-grey2); font:600 13.5px/1.25 var(--mono); color:var(--ink); background:var(--paper); display:grid; place-items:center; text-align:center; }
.hfb .hf-archF-ft > .h{ background:var(--hf-line); color:var(--paper); font:800 13px/1.2 var(--body); border-top:0; }
.hfb .hf-archF-ft > .k{ background:var(--hf-grey); }
.hfb .hf-archF-ft > button{ cursor:pointer; color:var(--hf-hand); font-weight:800; background:color-mix(in srgb, var(--hf-hand) 9%, var(--paper)); }
.hfb .hf-archF-ft > button.ok{ background:color-mix(in srgb, var(--ok) 17%, var(--paper)); color:var(--ok); } .hfb .hf-archF-ft > button.no{ background:color-mix(in srgb, var(--hf-red) 14%, var(--paper)); color:var(--hf-red); }
.hfb .hf-archF-dk{ display:grid; gap:8px; } .hfb .hf-archF-dk .hf-archF-dq{ border:2px solid var(--hf-line); border-radius:9px; min-height:84px; padding:9px 12px; display:grid; align-content:center; background:var(--paper); box-shadow:4px 4px 0 var(--hf-grey2); color:var(--ink); font:600 15.5px/1.4 var(--body); direction:ltr; text-align:left; } .hfb .hf-archF-dk .hf-archF-dq small{ display:block; font:700 12.5px/1.2 var(--body); color:var(--graphite); margin-top:5px; }
.hfb .hf-archF-dk .os{ display:grid; gap:5px; direction:ltr; } .hfb .hf-archF-dk .os button{ font:600 13.5px/1.25 var(--body); min-height:34px; padding:4px 8px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-archF-dk .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-archF-dk .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-archF-dt{ display:flex; gap:3px; direction:ltr; } .hfb .hf-archF-dt i{ flex:1; height:7px; border-radius:3px; background:var(--hf-grey2); } .hfb .hf-archF-dt i.ok{ background:var(--ok); } .hfb .hf-archF-dt i.no{ background:var(--hf-red); } .hfb .hf-archF-dt i.cur{ outline:2px solid var(--hf-line); }
.hfb .hf-archF-xtb{ display:grid; border:1.5px solid var(--hf-line); border-radius:7px; overflow:hidden; }
.hfb .hf-archF-xtb > span{ padding:4px 7px; font:500 13.5px/1.3 var(--body); border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-archF-xtb > span.h{ font-weight:800; background:var(--hf-line); color:var(--paper); border-top:0; } .hfb .hf-archF-xtb > span.k{ font-weight:700; background:var(--hf-grey); }
.hf-ar .hf-archF-xtb:not([dir="ltr"]) > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-archF-xu{ margin:0; padding:5px 9px; direction:ltr; text-align:left; font:600 14px/1.5 var(--mono); background:var(--hf-grey); border-radius:6px; color:var(--ink); overflow-wrap:anywhere; }
.hfb .hf-archF-xbxs{ display:grid; grid-template-columns:1fr 1fr; gap:8px; direction:ltr; }
.hfb .hf-archF-xbx{ border:1.8px solid var(--hf-line); border-radius:7px; background:var(--paper); overflow:hidden; } .hfb .hf-archF-xbx > p{ margin:0; padding:3px 7px; font:800 13.5px/1.3 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-archF-xbx > div{ display:grid; grid-template-columns:1fr 1fr; gap:4px; padding:5px 5px 6px; font:600 13px/19px var(--mono); color:var(--ink); }
.hfb .hf-archF-xbx span{ display:block; white-space:pre; } .hfb .hf-archF-xbx span b{ font-weight:800; color:var(--hf-red); box-shadow:0 2px 0 var(--hf-red); }
.hfb .hf-archF-xmem{ display:grid; grid-template-columns:1fr 1fr; gap:0 14px; direction:ltr; padding:5px 10px; font:600 14px/20px var(--mono); background:var(--hf-grey); border-radius:6px; color:var(--ink); }
.hfb .hf-archF-xmem > span{ white-space:pre; }
.hfb .hf-archF-xfl{ display:grid; gap:3px; direction:ltr; align-items:center; text-align:center; }
.hfb .hf-archF-xfl > *{ min-width:0; box-sizing:border-box; font:600 14px/1 var(--mono); color:var(--ink); } .hfb .hf-archF-xfl > i{ font:800 13px/1.2 var(--body); font-style:normal; color:var(--hf-line); }
.hfb .hf-archF-xfl > b{ height:28px; display:grid; place-items:center; background:var(--hf-grey); border-radius:5px; } .hfb .hf-archF-xfl > b.f{ box-shadow:inset 0 0 0 1.5px var(--hf-k); }
.hfb .hf-archF-xfl > input{ width:100%; height:28px; margin:0; padding:0 2px; text-align:center; font:700 16px/1 var(--mono); text-transform:uppercase; border:1.5px solid var(--faint); border-radius:5px; background:var(--paper); color:var(--ink); }
.hfb .hf-archF-xfl > input.ok{ border-color:var(--ok); box-shadow:0 0 0 1px var(--ok); } .hfb .hf-archF-xfl > input.no{ border-color:var(--hf-red); box-shadow:0 0 0 1px var(--hf-red); }
.hfb .hf-archF-xgame{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:7px; background:var(--paper); }
.hfb .hf-archF-xch{ display:grid; gap:5px; direction:ltr; } .hfb .hf-archF-xch button{ min-width:0; font:700 13.5px/1.15 var(--body); min-height:34px; padding:3px 4px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-archF-xch button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-archF-xch button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); } .hfb .hf-archF-xch button.on{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-archF-xcap{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:36px; } .hf-ar .hf-archF-xcap{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-archF-xord{ display:grid; gap:5px; } .hfb .hf-archF-xord button{ display:grid; grid-template-columns:26px 1fr; gap:7px; align-items:center; text-align:start; font:500 13.5px/1.3 var(--body); padding:5px 7px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hf-ar .hf-archF-xord button{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.45; }
.hfb .hf-archF-xord button > b{ height:24px; border-radius:50%; display:grid; place-items:center; border:1.5px solid var(--faint); font:800 13.5px/1 var(--body); } .hfb .hf-archF-xord button.ok{ border-color:var(--ok); } .hfb .hf-archF-xord button.ok > b{ background:var(--ok); border-color:var(--ok); color:var(--paper); } .hfb .hf-archF-xord button.no{ border-color:var(--hf-red); }
.hfb .hf-archF-xsum{ direction:ltr; margin:0 auto; font:700 21px/1.35 var(--mono); color:var(--ink); display:grid; grid-template-columns:repeat(5, 26px); text-align:center; } .hfb .hf-archF-xsum .c{ font-size:14px; color:var(--hf-red); } .hfb .hf-archF-xsum .r{ border-top:2px solid var(--hf-line); color:var(--hf-k); }
.hfb .hf-archF-xsvg{ direction:ltr; } .hfb .hf-archF-xsvg svg{ width:100%; height:auto; display:block; font-family:var(--body); } .hfb .hf-archF-xsvg text{ fill:var(--ink); } .hfb .hf-archF-xsvg .bx{ fill:var(--paper); stroke:var(--hf-line); stroke-width:2; } .hfb .hf-archF-xsvg .kb{ fill:var(--hf-grey); stroke:var(--hf-k); stroke-width:2; } .hfb .hf-archF-xsvg .ln{ fill:none; stroke:var(--hf-line); stroke-width:2; } .hfb .hf-archF-xsvg .pa{ fill:none; stroke:var(--hf-k); stroke-width:3.5; stroke-linejoin:round; } .hfb .hf-archF-xsvg .hd{ fill:var(--hf-line); }
.hfb .hf-archF-ygame{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:7px; background:var(--paper); }
.hfb .hf-archF-ycap{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:36px; } .hf-ar .hf-archF-ycap{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; direction:rtl; text-align:right; }
.hfb .hf-archF-ytr{ direction:ltr; border:1.5px solid var(--hf-line); border-radius:7px; overflow:hidden; font:600 14px/1 var(--mono); color:var(--ink); }
.hfb .hf-archF-ytr > div{ display:grid; grid-template-columns:30px 1fr 1fr 1fr 1.3fr; align-items:center; text-align:center; min-height:25px; border-top:1px solid var(--hf-grey2); } .hfb .hf-archF-ytr > div.h{ background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-archF-ytr > div.a{ background:var(--hf-grey); } .hfb .hf-archF-ytr span:last-child{ font:600 13px/1.1 var(--body); } .hfb .hf-archF-ytr .c1{ color:var(--hf-red); font-weight:800; }
.hfb .hf-archF-ytr.f > div{ grid-template-columns:34px 1fr 1fr 82px; gap:4px; padding:1px 4px; min-height:32px; } .hfb .hf-archF-ytr.f > div.h{ min-height:23px; }
.hfb .hf-archF-ytr input{ width:100%; min-width:0; box-sizing:border-box; height:29px; font:700 16px/1 var(--mono); text-align:center; border:1.5px solid var(--faint); border-radius:5px; background:var(--paper); color:var(--ink); padding:0; }
.hfb .hf-archF-ytr button{ height:29px; padding:0 2px; font:700 13px/1 var(--body); border:1.5px solid var(--faint); border-radius:5px; background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-archF-ytr .ok{ border-color:var(--ok); box-shadow:0 0 0 1px var(--ok); } .hfb .hf-archF-ytr .no{ border-color:var(--hf-red); box-shadow:0 0 0 1px var(--hf-red); }
.hfb .hf-archF-yord{ display:grid; gap:5px; } .hfb .hf-archF-yord button{ direction:ltr; display:grid; grid-template-columns:24px 1fr; gap:8px; align-items:center; text-align:left; min-height:34px; padding:3px 8px; font:600 13.5px/1.2 var(--mono); border:1.5px solid var(--faint); border-radius:7px; background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-archF-yord button i{ font:800 13px/22px var(--body); width:22px; height:22px; border-radius:50%; text-align:center; background:var(--hf-grey2); } .hfb .hf-archF-yord button.in{ border-color:var(--ok); } .hfb .hf-archF-yord button.in i{ background:var(--ok); color:var(--paper); } .hfb .hf-archF-yord button.bad{ border-color:var(--hf-red); }
.hfb .hf-archF-ybits{ display:flex; justify-content:center; gap:3px; direction:ltr; } .hfb .hf-archF-ybits i{ font:800 17px/32px var(--mono); font-style:normal; width:24px; height:32px; text-align:center; border:1.5px solid var(--hf-line); border-radius:5px; color:var(--ink); background:var(--paper); }
.hfb .hf-archF-ybits i.s{ margin-left:9px; } .hfb .hf-archF-ybits i.hot{ border-color:var(--hf-k); color:var(--hf-k); box-shadow:0 0 0 1px var(--hf-k); } .hfb .hf-archF-ybits i.t{ border-color:transparent; background:none; font:800 14px/1 var(--body); height:15px; color:var(--graphite); }
.hfb .hf-archF-ysvg{ width:100%; height:auto; display:block; direction:ltr; } .hfb .hf-archF-ysvg rect{ fill:var(--paper); stroke:var(--hf-line); stroke-width:1.8; } .hfb .hf-archF-ysvg g.p{ cursor:pointer; } .hfb .hf-archF-ysvg g.ok rect{ stroke:var(--ok); stroke-width:3.4; } .hfb .hf-archF-ysvg g.no rect{ stroke:var(--hf-red); stroke-width:3.4; }
.hfb .hf-archF-ysvg path{ fill:none; stroke:var(--graphite); stroke-width:1.8; } .hfb .hf-archF-ysvg text{ font:700 15px var(--body); fill:var(--ink); text-anchor:middle; }
.hfb .hf-archF-ty{ display:grid; grid-template-columns:minmax(0,1fr) repeat(6, 35px); gap:0 2px; align-items:center; }
.hfb .hf-archF-ty b.y{ font:800 12.5px/1.15 var(--body); text-align:center; color:var(--graphite); padding-bottom:3px; }
.hfb .hf-archF-ty .nm{ font:600 13.2px/1.2 var(--body); color:var(--ink); padding:4px 0; border-top:1px dotted var(--faint); min-height:25px; display:flex; align-items:center; }
.hfb .hf-archF-ty i{ font:800 13px/23px var(--body); font-style:normal; text-align:center; border-radius:5px; min-height:23px; } .hfb .hf-archF-ty i.y{ background:var(--hf-k); color:var(--paper); }
.hf-ar .hf-archF-ty .nm{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-archF-map .hf-archF-stop{ width:82px; }
.hfb .hf-archF-big{ margin:0; text-align:center; direction:ltr; font:700 15px/1.45 var(--mono); color:var(--ink); background:var(--hf-grey); border-radius:7px; padding:5px 6px; }
.hfb .hf-archF-gr{ display:flex; gap:10px; justify-content:center; direction:ltr; }
.hfb .hf-archF-rc{ display:grid; gap:4px; } .hfb .hf-archF-rc button{ display:grid; gap:2px; text-align:start; padding:5px 9px; border-radius:7px; border:1.5px dashed var(--faint); background:var(--paper); color:var(--graphite); font:500 13.5px/1.33 var(--body); cursor:pointer; } .hfb .hf-archF-rc button b{ font-weight:800; color:var(--ink); } .hfb .hf-archF-rc button.on{ border-style:solid; border-color:var(--hf-k); color:var(--ink); } .hfb .hf-archF-rc button.on b{ color:var(--hf-k); }
.hf-ar .hf-archF-rc button{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.45; }
.hfb .hf-archF-aq{ display:grid; gap:5px; } .hfb .hf-archF-aq label{ display:grid; grid-template-columns:minmax(0,1fr) 96px; gap:2px 9px; align-items:center; font:600 13.8px/1.3 var(--body); color:var(--ink); border-bottom:1px dotted var(--faint); padding-bottom:4px; }
.hfb .hf-archF-aq input{ width:100%; min-width:0; box-sizing:border-box; height:30px; text-align:center; direction:ltr; font:700 16px/1 var(--mono); text-transform:uppercase; border:1.5px solid var(--faint); border-radius:5px; background:var(--paper); color:var(--ink); padding:0 3px; } .hfb .hf-archF-aq input.ok{ border-color:var(--ok); box-shadow:0 0 0 1px var(--ok); } .hfb .hf-archF-aq input.no{ border-color:var(--hf-red); box-shadow:0 0 0 1px var(--hf-red); }
.hfb .hf-archF-aq small{ grid-column:1 / -1; font:600 13px/1.3 var(--mono); color:var(--hf-k); text-align:left; }
.hfb .hf-archF-pic svg{ display:block; width:100%; max-width:290px; height:auto; margin:0 auto; }
.hfb .hf-archF-raid{ display:grid; gap:3px; direction:ltr; } .hfb .hf-archF-raid b{ font:700 13px/1.2 var(--body); color:var(--graphite); text-align:center; } .hfb .hf-archF-raid span{ font:700 13.5px/24px var(--mono); text-align:center; border:1.5px solid var(--hf-line); border-radius:5px; background:var(--paper); color:var(--ink); white-space:nowrap; overflow:hidden; }
.hfb .hf-archF-raid span.p, .hfb .hf-archF-raid span.q, .hfb .hf-archF-raid span.h{ background:var(--hf-k); border-color:var(--hf-k); color:var(--paper); font-size:13px; } .hfb .hf-archF-raid span.m{ border-style:dashed; background:var(--hf-grey); }
.hfb .hf-archF-dr svg{ max-width:330px; margin:0 auto; } .hfb .hf-archF-dr .ds{ stroke-dasharray:5 4; }
.hf-ar .hf-archF-xcap, .hf-ar .hf-archF-ycap{ direction:rtl; text-align:right; }
.hfb .hf-archF-rc button{ display:block; } .hfb .hf-archF-rc button b{ margin-inline-end:7px; } .hfb .hf-archF-aq small{ line-height:1.15; }
`;
    document.head.appendChild(s);
  }

  const LEC = [
    { n: 1, g: 1, en: 'Architecture, structure, function', ar: 'الـ architecture والـ structure والـ function', se: 'Definitions', sa: 'التعريفات', pp: ['five of six', 'خمسة من ستة'],
      d: ['Give the definitions in the book’s words, and never swap architecture with organization.', 'تقول التعريفات بكلام الكتاب، وعمرك ما تبدّل الـ architecture بالـ organization.'] },
    { n: 2, g: 1, en: 'The IAS and computer evolution', ar: 'الـ IAS وتطور الكمبيوتر', se: 'IAS machine', sa: 'الـ IAS', pp: ['all six', 'الستة كلهم'],
      d: ['Draw the IAS flowchart, name its registers, and compare tubes with transistors.', 'ترسم flowchart الـ IAS، وتعرّف الـ registers، وتقارن الـ tubes بالـ transistors.'] },
    { n: 3, g: 1, en: 'Fetch, execute, interrupts, buses', ar: 'الـ fetch والـ execute والـ interrupts والـ buses', se: 'Fetch, execute', sa: 'الـ fetch والـ execute', pp: ['all six: the 10-mark trace in five', 'الستة كلهم، ومسألة الـ 10 درجات في خمسة'],
      d: ['Run three instructions in six boxes: PC, AC, IR and the memory after every step.', 'تنفذ تلات تعليمات في ست مربعات: الـ PC والـ AC والـ IR والـ memory بعد كل خطوة.'] },
    { n: 4, g: 2, en: 'Instruction sets and addressing', ar: 'التعليمات والـ addressing modes', se: 'Addressing', sa: 'الـ addressing', pp: ['all six', 'الستة كلهم'],
      d: ['Draw five addressing modes, write EA for each, then its advantages and disadvantages.', 'ترسم خمس addressing modes، وتكتب الـ EA لكل واحد، وبعدها المميزات والعيوب.'] },
    { n: 5, g: 3, en: 'Internal memory', ar: 'الـ internal memory', se: 'DRAM, ROM', sa: 'الـ DRAM والـ ROM', pp: ['all four finals', 'الأربع فاينالات'],
      d: ['Write DRAM against SRAM row by row, and how each ROM type is written and erased.', 'تكتب الفرق بين الـ DRAM والـ SRAM صف صف، وكل نوع ROM بيتكتب ويتمسح إزاي.'] },
    { n: 6, g: 3, en: 'Cache memory', ar: 'الـ cache memory', se: 'Cache', sa: 'الـ cache', pp: ['all four finals', 'الأربع فاينالات'],
      d: ['Draw and describe the three mappings, and split any address into its fields.', 'ترسم وتشرح التلات أنواع mapping، وتقسّم أي عنوان لأجزائه.'] },
    { n: 7, g: 3, en: 'External storage and RAID', ar: 'التخزين الخارجي والـ RAID', se: 'Disks, RAID', sa: 'الأقراص والـ RAID', pp: ['three of the four finals', 'تلاتة من الأربع فاينالات'],
      d: ['Compare CAV with CLV, and explain any three RAID levels with a drawing.', 'تقارن الـ CAV بالـ CLV، وتشرح أي تلات مستويات RAID بالرسم.'] },
    { n: 8, g: 4, en: 'Input / output', ar: 'الـ input / output', se: 'I/O', sa: 'الـ I/O', pp: ['all four finals', 'الأربع فاينالات'],
      d: ['Draw the flowchart of programmed, interrupt-driven and DMA input, and describe each.', 'ترسم flowchart الـ programmed والـ interrupt-driven والـ DMA، وتشرح كل واحد.'] },
    { n: 9, g: 2, en: 'Computer arithmetic', ar: 'حسابات الكمبيوتر', se: 'Multiplication', sa: 'الضرب', pp: ['all four finals', 'الأربع فاينالات'],
      d: ['Draw the multiplier, its flowchart, and fill the C, A, Q, M table for any two numbers.', 'ترسم دايرة الضرب والـ flowchart، وتملا جدول C و A و Q و M لأي رقمين.'] },
    { n: 10, g: 4, en: 'The labs', ar: 'اللابات', se: 'Labs', sa: 'اللابات', pp: ['none we have', 'ولا واحد من اللي معانا'],
      d: ['Read an instruction code, write a signed-magnitude number, follow a short Emu8086 program.', 'تقرا كود تعليمة، وتكتب رقم signed magnitude، وتمشي مع برنامج Emu8086 صغير.'] }
  ];
  const GRP = [null, ['The machine', 'الجهاز'], ['Instructions, arithmetic', 'التعليمات والحساب'], ['Memory', 'الـ memory'], ['I/O, labs', 'الـ I/O واللابات']];
  const Num = ({ n }) => { const l = LEC[n - 1]; return html`<span className=${'hf-archF-n hf-archF-g' + l.g}>${n}</span>`; };
  const LV = [['shaky', 'مهزوز'], ['OK', 'نص نص'], ['solid', 'تمام']];

  // The course map: ten stops on one line, in four colours; tap a stop to see what you must be able to do after it
  const POS = [[12.5, 0], [37.5, 0], [62.5, 0], [87.5, 0], [87.5, 1], [62.5, 1], [37.5, 1], [12.5, 1], [12.5, 2], [37.5, 2]], ROWY = [16, 88, 160];
  function CourseMap() {
    const ar = useAr(), [pick, setPick] = H.K.useSlot('map', null), [cur, setCur] = useState(pick == null ? 0 : pick);
    const auto = pick == null && !calm();
    useEffect(() => { if (!auto) return; const id = setInterval(() => setCur(c => (c + 1) % 10), 2600); return () => clearInterval(id); }, [auto]);
    const Xp = x => ar ? 100 - x : x, l = LEC[cur];
    const pts = [[12.5, 0], [87.5, 0], [87.5, 1], [12.5, 1], [12.5, 2], [37.5, 2]].map(([x, r]) => Xp(x) + ',' + ROWY[r]).join(' ');
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '8px' }}>
      <div className="hf-archF-map">
        <svg viewBox="0 0 100 226" preserveAspectRatio="none" aria-hidden="true"><polyline points=${pts} fill="none" stroke="var(--hf-line)" strokeWidth="3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" /></svg>
        ${LEC.map((s, i) => html`<button key=${s.n} className=${'hf-archF-stop' + (i === cur ? ' on' + (auto ? ' pulse' : '') : '')} style=${{ left: Xp(POS[i][0]) + '%', top: (ROWY[POS[i][1]] - 15) + 'px' }} aria-pressed=${String(i === cur)} onClick=${() => { setCur(i); setPick(i); }}><${Num} n=${s.n} /><span>${ar ? s.sa : s.se}</span></button>`)}
      </div>
      <div className="hf-archF-card" key=${cur}>
        <p className="hd"><${Num} n=${l.n} />${T(ar ? l.ar : l.en)}</p>
        <p className="lb">${tt(ar, 'After it you must be able to', 'بعدها لازم تعرف')}</p>
        <p className="tx">${T(l.d[ar ? 1 : 0])}</p>
        <p className="pp">${T(tt(ar, 'Papers that asked it: ' + l.pp[0], 'جت في امتحانات: ' + l.pp[1]))}</p>
      </div>
    </div>`;
  }

  // The threads that tie the lectures together (the links are ours)
  const THR = [
    { k: [2, 3, 9], n: ['One loop', 'لفة واحدة'],
      t: [['<b>L2</b>: the IAS repeats fetch and execute.', '<b>L3</b>: the same loop, with PC, IR and AC in six boxes.', '<b>L9</b>: inside execute, a multiply is a loop too: test Q<sub>0</sub>, add, shift, count.'],
        ['في {{L2}} الـ IAS بيكرر fetch و execute.', 'في {{L3}} نفس اللفة بس بالـ PC والـ IR والـ AC في ست مربعات.', 'في {{L9}} الضرب نفسه جوه الـ execute لفة: بص على Q<sub>0</sub>، واجمع، واعمل shift، وعِد.']] },
    { k: [4, 6], n: ['Addresses', 'العناوين'],
      t: [['<b>L4</b>: the mode decides <b>which</b> address: A, (A), (R).', '<b>L6</b>: the cache cuts that address into tag, line or set, and word.', 'So EA comes first, and the cache looks at it after.'],
        ['في {{L4}} الـ mode بيحدد <b>أنهي</b> عنوان: {{A}} أو {{(A)}} أو {{(R)}}.', 'في {{L6}} الـ cache بتقطّع العنوان ده: tag و line أو set و word.', 'يعني الـ EA الأول، وبعدها الـ cache تبص عليه.']] },
    { k: [5, 6, 7], n: ['Speed, cost', 'السرعة والسعر'],
      t: [['<b>L5</b>: SRAM is fast and expensive, DRAM slower and cheap.', '<b>L6</b>: so a little SRAM (cache) sits in front of a lot of DRAM.', '<b>L7</b>: disks are slower still, so RAID makes many work in parallel.'],
        ['في {{L5}} الـ SRAM سريعة وغالية، والـ DRAM أبطأ ورخيصة.', 'في {{L6}} عشان كده شوية SRAM (الـ cache) قدام DRAM كتير.', 'في {{L7}} الأقراص أبطأ كمان، فالـ RAID بيشغّل كذا قرص مع بعض.']] },
    { k: [3, 8], n: ['Interrupts', 'الـ interrupts'],
      t: [['<b>L3</b>: a check at the end of each instruction cycle.', '<b>L8</b>: that check frees the CPU from waiting for a slow device.', 'DMA needs it once for a whole block.'],
        ['في {{L3}} فيه فحص في آخر كل instruction cycle.', 'في {{L8}} الفحص ده هو اللي بيريّح الـ CPU من انتظار جهاز بطيء.', 'الـ DMA بيحتاجه مرة واحدة للـ block كله.']] }
  ];

  // Anatomy: the six papers, their questions and marks
  const C1 = 'var(--archF-1)', C2 = 'var(--archF-3)', C3 = 'var(--archF-4)', C4 = 'var(--archF-2)';
  const PAPERS = [
    { n: 'Summer 24/25', m: ['2 hours · 60 marks · Part 1: two questions of three, Part 2: all', 'ساعتين و 60 درجة. الجزء الأول سؤالين من تلاتة، والتاني كله'], s: [
      ['Q1', 20, C1, ['Advantages of three modes (10); storage (5); IAS cycle (5)', 'مميزات وعيوب تلات modes (10)، والتخزين (5)، و IAS cycle (5)']],
      ['Q2', 20, C2, ['9 × 9 in hardware (10); DRAM, SRAM (5); why I/O modules (5)', 'ضرب {{⁦9 × 9⁩}} بالهاردوير (10)، و DRAM و SRAM (5)، وليه I/O modules (5)']],
      ['Q3', 20, C3, ['Execution 300 to 302 (10); CAV, CLV (5); mapping (5)', 'تنفيذ من 300 لـ 302 (10)، و CAV و CLV (5)، والـ mapping (5)']],
      ['P2', 20, C4, ['10 choices and 10 True or False', '10 اختياري و 10 صح وغلط']]] },
    { n: 'T1 24/25', m: ['2 hours · 60 marks · six questions of seven, 10 each', 'ساعتين و 60 درجة. ست أسئلة من سبعة، وكل واحد بـ 10'], s: [
      ['Q1', 10, C1, ['I/O against data communications; DRAM against SRAM', 'الـ I/O والـ data communications، والـ DRAM والـ SRAM']], ['Q2', 10, C2, ['IAS flowchart', 'رسم flowchart الـ IAS']], ['Q3', 10, C3, ['Direct and indirect, drawn', 'رسم direct و indirect']], ['Q4', 10, C4, ['Associative mapping', 'الـ associative mapping']],
      ['Q5', 10, C1, ['Interrupt-driven input', 'الـ interrupt-driven']], ['Q6', 10, C2, ['13 × 13 in hardware', 'ضرب {{⁦13 × 13⁩}} بالهاردوير']], ['Q7', 10, C3, ['Execution 705 to 707', 'تنفيذ من 705 لـ 707']]] },
    { n: 'T2 23/24', m: ['2 hours · 50 marks · five questions of seven, 10 each', 'ساعتين و 50 درجة. خمس أسئلة من سبعة، وكل واحد بـ 10'], s: [
      ['Q1', 10, C1, ['Four components; ROM, PROM, EPROM', 'الأربع مكونات، و ROM و PROM و EPROM']], ['Q2', 10, C2, ['Direct mapping', 'الـ direct mapping']], ['Q3', 10, C3, ['Three RAID levels', 'تلات مستويات RAID']], ['Q4', 10, C4, ['Direct and register indirect, drawn', 'رسم direct و register indirect']],
      ['Q5', 10, C1, ['Three I/O techniques; programmed', 'تلات طرق I/O، وشرح الـ programmed']], ['Q6', 10, C2, ['9 × 9: flowchart, execution', 'ضرب {{⁦9 × 9⁩}}: الـ flowchart والتنفيذ']], ['Q7', 10, C3, ['Execution 300 to 302', 'تنفيذ من 300 لـ 302']]] },
    { n: 'T1 23/24', m: ['2 hours · 60 marks · two questions of three, 30 each', 'ساعتين و 60 درجة. سؤالين من تلاتة، وكل واحد بـ 30'], s: [
      ['Q1', 30, C1, ['Structure, function (5); fetch, execute (5); CAV, CLV (10); three I/O techniques (10)', 'الـ structure والـ function (5)، و fetch و execute (5)، و CAV و CLV (10)، وتلات طرق I/O (10)']],
      ['Q2', 30, C2, ['Tubes, transistors (5); ROM types (5); three modes, drawn (10); three RAID levels (10)', 'الـ tubes والـ transistors (5)، وأنواع ROM (5)، ورسم تلات modes (10)، وتلات مستويات RAID (10)']],
      ['Q3', 30, C3, ['DRAM, SRAM (5); IAS flowchart (5); three mappings (10); 9 × 11 (10)', 'الـ DRAM والـ SRAM (5)، و flowchart الـ IAS (5)، والتلات mappings (10)، و {{⁦9 × 11⁩}} (10)']]] },
    { n: 'Midterm A', m: ['2023/24 · 12 + 10 marks · the doctors’ own model answer', 'سنة {{2023/24}}، و {{⁦12 + 10⁩}} درجة، ومعاه إجابة الدكاترة'], s: [
      ['Q1', 12, C1, ['Architecture; IR and AC; fetch cycle; direct and register indirect (3 each)', 'الـ architecture، و IR و AC، و fetch، و direct و register indirect (كل واحد 3)']], ['Q2', 10, C2, ['Execution 300 to 302', 'تنفيذ من 300 لـ 302']]] },
    { n: 'Midterm B', m: ['2023/24 · 12 + 10 marks · the doctors’ own model answer', 'سنة {{2023/24}}، و {{⁦12 + 10⁩}} درجة، ومعاه إجابة الدكاترة'], s: [
      ['Q1', 12, C1, ['Organization; MBR and PC; execute cycle; immediate and indirect (3 each)', 'الـ organization، و MBR و PC، و execute، و immediate و indirect (كل واحد 3)']], ['Q2', 10, C2, ['Execution 300 to 302, stored in 941', 'تنفيذ من 300 لـ 302، والتخزين في 941']]] }
  ];
  function Paper() {
    const ar = useAr(), [k, setK] = H.K.useSlot('paper', 0), P = PAPERS[k], tot = P.s.reduce((a, x) => a + x[1], 0);
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-archF-tabs" role="group" aria-label=${ar ? 'الامتحانات' : 'Papers'} style=${{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)' }}>${PAPERS.map((x, j) => html`<button key=${j} dir="ltr" aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x.n}</button>`)}</div>
      <p className="hf-archF-src">${T(P.m[ar ? 1 : 0])}</p>
      <div className="hf-archF-bar" dir="ltr" key=${'b' + k}>${P.s.map(x => html`<span key=${x[0]} className="hf-in" style=${{ width: (x[1] / tot * 100) + '%', background: x[2] }}>${x[0]}${P.s.length < 5 ? ' · ' + x[1] : ''}</span>`)}</div>
      <div className="hf-archF-qs" key=${'q' + k}>${P.s.map(x => html`<div key=${x[0]} className="hf-in" style=${{ gridTemplateColumns: '30px 1fr' }}><b className="q" style=${{ color: x[2] }}>${x[0]}</b><p>${T(x[3][ar ? 1 : 0])}</p></div>`)}</div>
    </div>`;
  }

  // written marks printed for each topic in the six papers (counted by a script), then the short questions of the summer paper
  const TOPS = [
    ['Program execution', 'تنفيذ البرنامج', 'L3', [10, 10, 10, 0, 10, 10], 0, 5], ['Addressing modes', 'الـ addressing modes', 'L4', [10, 10, 10, 10, 3, 3], 3, 6], ['Unsigned multiplication', 'الضرب', 'L9', [10, 10, 10, 10, 0, 0], 0, 4],
    ['Cache mapping', 'الـ cache mapping', 'L6', [5, 10, 10, 10, 0, 0], 1, 4], ['CAV/CLV and RAID', 'الـ CAV والـ RAID', 'L7', [5, 0, 10, 20, 0, 0], 1, 3], ['I/O techniques', 'طرق الـ I/O', 'L8', [5, 10, 10, 10, 0, 0], 0, 4],
    ['IAS machine', 'الـ IAS', 'L2', [5, 10, 0, 5, 3, 3], 3, 5], ['DRAM, SRAM, ROM', 'الـ DRAM والـ ROM', 'L5', [5, 5, 5, 10, 0, 0], 2, 4], ['Definitions', 'التعريفات', 'L1', [5, 5, 0, 5, 3, 3], 4, 5],
    ['Components, transistors', 'المكونات والـ transistors', 'L2', [0, 0, 5, 5, 0, 0], 3, 3], ['Fetch, execute: explain', 'شرح fetch و execute', 'L3', [0, 0, 0, 5, 3, 3], 1, 4]
  ];
  const YR = [['24/25', 'Sum'], ['24/25', 'T1'], ['23/24', 'T2'], ['23/24', 'T1'], ['Mid', 'A'], ['Mid', 'B']];
  function Types() {
    const ar = useAr();
    return html`<div className="hf-archF-ty hf-in" dir=${ar ? 'rtl' : 'ltr'}><b></b>${YR.map((y, i) => html`<b key=${i} className="y" dir="ltr">${y[0]}<br/>${y[1]}</b>`)}
      ${TOPS.map((r, i) => html`<${React.Fragment} key=${i}><span className="nm">${T(r[ar ? 1 : 0])}</span>${r[3].map((c, j) => html`<i key=${j} className=${c ? 'y' : ''}>${c || ''}</i>`)}</${React.Fragment}>`)}</div>`;
  }
  function Hot() {
    const ar = useAr();
    return html`<div className="hf-archF-hot hf-in">${TOPS.map((h, i) => { const w = h[3].reduce((a, b) => a + b, 0); return html`<div key=${i}><span className="r">${i + 1}</span><span className="nm">${T(h[ar ? 1 : 0])} <small dir="ltr">${h[2]}</small></span>
      <span className="bx" dir="ltr"><span className="tr">${[[w, C1], [h[4], C3]].map(([v, c], j) => html`<i key=${j} style=${{ width: v * 1.1 + 'px', background: c, animationDelay: calm() ? '0s' : i * 0.05 + 's' }}></i>`)}</span><span className="v">${w + h[4]}</span><span className="m">${h[5]}/6</span></span></div>`; })}</div>`;
  }

  function Ready() {
    const ar = useAr(), [r, setR] = H.K.useSlot('ready', {});
    return html`<div className="hf-archF-rd hf-in" role="group" aria-label=${ar ? 'إنت جاهز قد إيه' : 'How ready am I'}>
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

  function Threads() {
    const ar = useAr(), [k, setK] = H.K.useSlot('thr', 0), th = THR[k];
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '8px' }}>
      <div className="hf-archF-tabs" role="group" aria-label=${ar ? 'الخيوط' : 'Threads'}>${THR.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x.n[ar ? 1 : 0]}</button>`)}</div>
      <div className="hf-archF-dots" aria-hidden="true">${LEC.map(l => html`<span key=${l.n} className=${'hf-archF-n hf-archF-g' + l.g + (th.k.includes(l.n) ? ' on' : '')}>${l.n}</span>`)}</div>
      <div className="hf-archF-chain" key=${k}>${th.t[ar ? 1 : 0].map((x, j) => html`<p key=${j} className="hf-in">${T(x)}</p>`)}</div>
    </div>`;
  }

  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const noref = s => String(s).replace(/\s*\([^()]*\bL\d[^()]*\)\s*\.?\s*$/, '');
  const shortSrc = s => { const x = strip(s || ''), m = x.match(/^Exam \d\d(\d\d\/\d\d) Summer/); return m ? 'Summer ' + m[1] : x.replace(/^Lecture review questions?.*/, 'Lecture review').replace(/^Lecture example.*/, 'Lecture example'); };
  const Ex = ({ t, k, children }) => html`<div className=${'hf-archF-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${[].concat(children).filter(Boolean).map((x, i) => html`<p key=${i}>${typeof x === 'string' ? T(x) : x}</p>`)}</div>`;
  const TB = ({ cols, rows, head }) => html`<div className="hf-archF-tb hf-in" style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
  const Kn = ({ items }) => html`<div className="hf-archF-kn hf-in">${items.map((x, i) => html`<p key=${i}>${T(x)}</p>`)}</div>`;
  const F = ({ children }) => html`<div className="hf-archF-f" dangerouslySetInnerHTML=${{ __html: children }}></div>`;
  // several short questions on one page: every one is answered on its own, and the reason of the last tap is shown below
  function Rapid({ id, qs, cols, from = 0 }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null);
    const why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    return html`<div className="hf-archF-rp hf-in">${qs.map(([q], i) => html`<div key=${i} className=${q.o.length === 2 ? 'tf' : ''}><p className="q">${T((from + i + 1) + '. ' + q.q)} <small>${shortSrc(q.src)}</small></p>
        <div className="os" style=${{ gridTemplateColumns: `repeat(${q.o.length === 2 ? 2 : cols[i]}, minmax(0,1fr))` }}>${q.o.map((o, j) => html`<button key=${j} className=${p[i] == null ? '' : j === q.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((ar ? 'سؤال ' : 'Question ') + (from + last + 1) + ': ' + noref(why)) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }

  // one question at a time, with a trail of right and wrong
  function Deck({ id, qs }) {
    const ar = useAr(), [i, setI] = H.K.useSlot(id + ':i', 0), [p, setP] = H.K.useSlot(id, {});
    const [q, aw] = qs[i], x = p[i], m = Math.max(...q.o.map(o => strip(o[0]).length)), right = qs.filter((c, j) => p[j] === c[0].a).length;
    return html`<div className="hf-archF-dk hf-in">
      <div className="hf-archF-dt" aria-hidden="true">${qs.map((c, j) => html`<i key=${j} className=${(p[j] == null ? '' : p[j] === c[0].a ? 'ok' : 'no') + (j === i ? ' cur' : '')}></i>`)}</div>
      <div className="hf-archF-dq" key=${i}><span>${T((i + 1) + '. ' + q.q)}<small>${shortSrc(q.src)}</small></span></div>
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
    return html`<div className="hf-archF-pb hf-in">
      ${tabs.length > 1 ? html`<div className="hf-archF-tabs" role="group" aria-label=${ar ? 'المسائل' : 'Problems'}>${tabs.map((x, j) => html`<button key=${j} className=${x.s && (o[j] || 0) >= x.s.length ? 'dn' : ''} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${T(x.n)}</button>`)}</div>` : null}
      ${t.r ? html`<div className="hf-archF-meth" key=${'r' + k}><ol>${t.r.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol></div>`
        : html`<div className="hf-archF-ask" key=${'a' + k}><b className="pp">${T(t.from)}</b><p dir="ltr">${T(t.q)}</p></div>
      ${n ? html`<div className="hf-archF-st" key=${'s' + k}>${t.s.slice(0, n).map((x, i) => html`<div key=${i} className="hf-in"><span className="n">${i + 1}</span><div>${x[0] ? html`<p>${T(x[0])}</p>` : null}${x.slice(1).map((f, j) => typeof f === 'function' ? html`<div key=${j}>${f()}</div>` : html`<${F} key=${j}>${f}</${F}>`)}</div></div>`)}</div>` : null}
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
      <div className="hf-archF-gr">${blocks.map((b, x) => html`<div key=${x} className="hf-archF-ft" style=${{ gridTemplateColumns: b.cols, flex: max ? '1 1 0' : '0 0 auto' }}>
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

  /* the machine of the lecture: first hex digit = opcode, last three = address */
  const num = s => parseInt(s, 16), hx = (n, w) => n.toString(16).toUpperCase().padStart(w, '0');
  function run(p) {
    const mem = Object.assign({}, p.data), out = [], s0 = num(p.start); let ac = null;
    const snap = (kind, k, ch) => out.push({ kind, pc: hx(s0 + k + (kind === 'execute' ? 1 : 0), 3), ac: ac == null ? '----' : hx(ac, 4), ir: p.code[k], mem: Object.assign({}, mem), ch });
    p.code.forEach((c, k) => { const op = c[0], ad = c.slice(1); snap('fetch', k, ['ir']); if (op === '1') ac = num(mem[ad]); else if (op === '5') ac = (ac + num(mem[ad])) % 65536; else mem[ad] = hx(ac, 4); snap('execute', k, ['pc', op === '2' ? ad : 'ac']); });
    return out;
  }
  const PR = {
    fresh: { start: "1FE", code: ["1A30", "5A31", "5A30", "2A32"], data: { A30: "00B7", A31: "004D", A32: "0000" } },
    mock: { start: "600", code: ["1C40", "5C41", "2C41"], data: { C40: "009A", C41: "0068" } },
    slide: { start: '300', code: ['1940', '5941', '2941'], data: { 940: '0003', 941: '0002' } },
    sum: { start: '300', code: ['1940', '5941', '2940'], data: { 940: '0512', 941: '0317' } },
    seven: { start: '705', code: ['1740', '5741', '2740'], data: { 740: '000C', 741: '0005' } },
    midA: { start: '300', code: ['1940', '5941', '2940'], data: { 940: '0002', 941: '0006' } },
    midB: { start: '300', code: ['1941', '5940', '2941'], data: { 940: '0004', 941: '0005' } },
    ours: { start: '500', code: ['1A20', '5A21', '2A22'], data: { A20: '00F7', A21: '0019', A22: '0000' } },
    three: { start: '400', code: ['1850', '5851', '5852', '2853'], data: { 850: '001A', 851: '0026', 852: '000F', 853: '0000' } },
    five: { start: '2FE', code: ['1C10', '5C11', '2C10', '5C10', '2C11'], data: { C10: '0009', C11: '0008' } }
  };
  const addrs = p => Object.keys(p.data).sort();

  // the memory of a problem, as the exam prints it
  const Mem = ({ p }) => { const l = p.code.map((c, k) => hx(num(p.start) + k, 3) + ': ' + c), r = addrs(p).map(a => a + ': ' + p.data[a]), n = Math.max(l.length, r.length); return html`<div className="hf-archF-xmem hf-in">${[...Array(n)].map((_, i) => [html`<span key=${'l' + i}>${l[i] || ' '}</span>`, html`<span key=${'r' + i}>${r[i] || ' '}</span>`])}</div>`; };
  // boxes of the lecture's figure for the chosen steps (1-based); red = what this step changed
  function Boxes({ p, steps }) {
    const R = run(p); return html`<div className="hf-archF-xbxs hf-in">${steps.map(n => { const s = R[n - 1], v = (k, x) => s.ch.includes(k) ? html`<b>${x}</b>` : x; return html`<div key=${n} className="hf-archF-xbx"><p>Step ${n}: ${s.kind}</p><div><div>${p.code.map((c, k) => html`<span key=${k}>${hx(num(p.start) + k, 3)} ${c}</span>`)}<span> ...</span>${addrs(p).map(a => html`<span key=${a}>${a} ${v(a, s.mem[a])}</span>`)}</div>
      <div><span>PC ${v('pc', s.pc)}</span><span>AC ${v('ac', s.ac)}</span><span>IR ${v('ir', s.ir)}</span></div></div></div>`; })}</div>`;
  }
  // a trace to fill in: cols = columns, ask = the columns with blanks; step 1 is given, as in the exam
  function HexFill({ id, p, cols, ask }) {
    const ar = useAr(), R = run(p), [v, setV] = H.K.useSlot(id, {}), [chk, setChk] = H.K.useSlot(id + ':c', false), get = (s, c) => s[c] || s.mem[c], A = ask || cols, keys = [];
    R.forEach((s, i) => { if (i) A.forEach(c => keys.push([i + c, get(s, c)])); });
    const good = (k, x) => /^[0-9a-f]{1,4}$/i.test(v[k] || '') && num(v[k]) === num(x), right = keys.filter(([k, x]) => good(k, x)).length, name = c => /^(pc|ac|ir)$/.test(c) ? c.toUpperCase() : c;
    return html`<div className="hf-in"><div className="hf-archF-xfl" style=${{ gridTemplateColumns: '34px repeat(' + cols.length + ', minmax(0,1fr))' }}>
      <i>Step</i>${cols.map(c => html`<i key=${c}>${name(c)}</i>`)}
      ${R.map((s, i) => [html`<i key=${'s' + i}>${i + 1} ${s.kind === 'fetch' ? 'F' : 'E'}</i>`, ...cols.map(c => i && A.includes(c) ? html`<input key=${i + c} value=${v[i + c] || ''} maxLength="4" className=${chk ? (good(i + c, get(s, c)) ? 'ok' : 'no') : ''} aria-label=${name(c) + ' in step ' + (i + 1)} autoComplete="off" autoCapitalize="characters" spellCheck="false" onInput=${e => { setV(Object.assign({}, v, { [i + c]: e.target.value.trim() })); if (chk) setChk(false); }} onChange=${() => {}} />` : html`<b key=${i + c}>${get(s, c)}</b>`)])}</div>
      <div className="hf-row" style=${{ marginTop: '8px' }}><button className="hf-btn solid" onClick=${() => setChk(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { setV(Object.fromEntries(keys)); setChk(true); }}>${ar ? 'ورّيني' : 'Show me'}</button>${Object.keys(v).length > 0 && html`<button className="hf-btn" onClick=${() => { setV({}); setChk(false); }}>${ar ? 'امسح' : 'Clear'}</button>`}${chk && html`<span className="hf-score"><bdi dir="ltr">${right} / ${keys.length}</bdi></span>`}</div></div>`;
  }
  // the whole trace as a table; bold = changed in this step
  // hexadecimal addition, one digit at a time
  // tap the lines in the right order; lines are given in the right order and shown mixed
  // the instruction cycle, without and with the interrupt cycle
  const Cycle = ({ intr }) => html`<div className="hf-archF-xsvg hf-in"><svg viewBox=${intr ? '0 0 312 222' : '0 0 312 158'} role="img" aria-label=${intr ? 'Instruction cycle with interrupts' : 'Basic instruction cycle'}>
      <text x="110" y="14" textAnchor="middle" fontSize="15" fontWeight="800">START</text><path d="M110 19V29" className="ln" /><path d="M105 28h10l-5 7z" className="hd" />
      <rect x="28" y="36" width="164" height="34" rx="7" className="kb" /><text x="110" y="58" textAnchor="middle" fontSize="14.5" fontWeight="600">Fetch next instruction</text><path d="M110 70V83" className="ln" /><path d="M105 82h10l-5 7z" className="hd" />
      <rect x="28" y="90" width="164" height="34" rx="7" className="kb" /><text x="110" y="112" textAnchor="middle" fontSize="14.5" fontWeight="600">Execute instruction</text><path d="M192 107H214V58H200" className="ln" /><path d="M201 53v10l-8 -5z" className="hd" />
      ${intr ? html`<path d="M28 107H14V150" className="ln" /><path d="M9 148h10l-5 7z" className="hd" /><text x="0" y="170" fontSize="14" fontWeight="800">HALT</text><text x="221" y="88" fontSize="14">disabled</text>
        <path d="M110 124V154" className="ln" /><path d="M105 153h10l-5 7z" className="hd" /><text x="119" y="144" fontSize="14">enabled</text><rect x="46" y="161" width="180" height="54" rx="7" className="bx" /><text x="136" y="183" textAnchor="middle" fontSize="14.5" fontWeight="600">Check for interrupt;</text><text x="136" y="203" textAnchor="middle" fontSize="14.5" fontWeight="600">process interrupt</text><path d="M226 188H296V46H200" className="ln" /><path d="M201 41v10l-8 -5z" className="hd" />`
      : html`<path d="M110 124V135" className="ln" /><path d="M105 134h10l-5 7z" className="hd" /><text x="110" y="155" textAnchor="middle" fontSize="15" fontWeight="800">HALT</text>`}</svg></div>`;

  // the multiplication of the lecture: every row of the C A Q M table
  const bin = (x, n) => (x >>> 0).toString(2).padStart(n, '0').slice(-n), wid = (...v) => Math.max(4, ...v.map(x => x.toString(2).length));
  const trace = (m, q, n) => { const R = [{ C: 0, A: 0, Q: q, s: 'Initial', c: 0 }], k = 1 << n; let C = 0, A = 0, Q = q;
    for (let c = 1; c <= n; c++) { if (Q & 1) { const t = A + m; C = t >= k ? 1 : 0; A = t % k; R.push({ C, A, Q, s: 'Add', c }); } Q = (Q >> 1) | ((A & 1) << (n - 1)); A = (A >> 1) | (C << (n - 1)); C = 0; R.push({ C, A, Q, s: 'Shift', c }); }
    return R; };
  // the exam table with empty cells: C, A and Q are typed; with hard, the step (Add or Shift) is the reader's job too
  function MulFill({ m, q, hard }) {
    const ar = useAr(), n = wid(m, q), R = trace(m, q, n), id = 'fill:' + m + 'x' + q, [v, setV] = H.K.useSlot(id, {}), [chk, setChk] = H.K.useSlot(id + ':c', false);
    const good = (r, f) => f === 'C' ? String(r.C) : f === 's' ? r.s : bin(r[f], n), put = (k, x) => { setV(Object.assign({}, v, { [k]: x })); setChk(false); };
    const fs = hard ? ['s', 'C', 'A', 'Q'] : ['C', 'A', 'Q'], all = R.slice(1).flatMap((r, i) => fs.map(f => [(i + 1) + f, good(r, f)])), right = all.filter(([k, g]) => v[k] === g).length;
    const mark = (k, g) => !chk || !v[k] ? '' : v[k] === g ? 'ok' : 'no';
    const cell = (r, i, f, w) => { const k = i + f; return html`<input type="text" inputMode="numeric" autoComplete="off" maxLength=${w} className=${mark(k, good(r, f))} aria-label=${'Row ' + (i + 1) + ', ' + f} value=${v[k] || ''} onInput=${e => put(k, e.target.value.replace(/[^01]/g, '').slice(0, w))} onChange=${() => {}} />`; };
    return html`<div className="hf-in"><div className="hf-archF-ytr f"><div className="h"><span>C</span><span>A</span><span>Q</span><span>M = ${bin(m, n)}</span></div>
      ${R.map((r, i) => html`<div key=${i} className=${!hard && r.s === 'Add' ? 'a' : ''}>${i ? [cell(r, i, 'C', 1), cell(r, i, 'A', n), cell(r, i, 'Q', n)].map((x, j) => html`<span key=${j}>${x}</span>`) : ['0', bin(0, n), bin(q, n)].map((x, j) => html`<span key=${j}>${x}</span>`)}
        ${i && hard ? html`<button type="button" className=${mark(i + 's', r.s)} aria-label=${'Row ' + (i + 1) + ', the step: ' + (v[i + 's'] || 'not chosen')} onClick=${() => put(i + 's', v[i + 's'] === 'Add' ? 'Shift' : 'Add')}>${v[i + 's'] || 'Add / Shift'}</button>` : html`<span>${r.c ? r.c + ': ' + r.s : 'Initial'}</span>`}</div>`)}</div>
      <div className="hf-row" style=${{ marginTop: '6px' }}><button className="hf-btn solid" disabled=${!Object.keys(v).length} onClick=${() => setChk(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { setV(Object.fromEntries(all)); setChk(true); }}>${ar ? 'ورّيني' : 'Show me'}</button>${chk && html`<span className="hf-score"><bdi dir="ltr">${right} / ${all.length}</bdi></span>`}${Object.keys(v).length > 0 && html`<button className="hf-btn" onClick=${() => { setV({}); setChk(false); }}>${ar ? 'امسح' : 'Clear'}</button>`}</div></div>`;
  }

  // tap the flowchart's steps in order; the list is shown mixed
  // one shift, seen bit by bit: C = 1, A = 0000, Q = 0111 from cycle 3 of 13 × 13
  function OneShift() {
    const ar = useAr(), [on, setOn] = H.K.useSlot('shift', false), a = '100000111'.split(''), b = '010000011'.split('');
    const row = on ? b : a;
    return html`<div className="hf-archF-ygame hf-in"><div className="hf-archF-ybits">${'CA...Q...'.split('').map((x, j) => html`<i key=${j} className=${'t' + (j === 1 || j === 5 ? ' s' : '')}>${x === '.' ? '' : x}</i>`)}</div>
      <div className="hf-archF-ybits">${row.map((x, j) => html`<i key=${j} className=${(j === 1 || j === 5 ? 's' : '') + ((on ? [0, 1, 5] : [0, 4, 8]).includes(j) ? ' hot' : '')}>${x}</i>`)}</div>
      <p className="hf-archF-ycap" style=${{ minHeight: '58px' }}>${T(on ? (ar ? 'صفر دخل C، والـ 1 بتاع C دخل أول A، وآخر bit في A (صفر) دخل أول Q، والـ Q<sub>0</sub> القديم ضاع.' : 'A 0 entered C, the 1 of C entered the left of A, A<sub>0</sub> (a 0) entered the left of Q, and the old Q<sub>0</sub> is gone.') : (ar ? 'ده سطر بعد Add في مسألة <bdi dir="ltr">13 × 13</bdi>. بص على الـ bits الملونة: دي اللي هتعدّي الحدود.' : 'A row after an Add, from 13 × 13. Watch the coloured bits: they are about to cross a border.'))}</p>
      <div className="hf-row"><button className="hf-btn solid" onClick=${() => setOn(!on)}>${on ? (ar ? 'رجّعها' : 'Put it back') : (ar ? 'اعمل shift' : 'Shift right')}</button></div></div>`;
  }

  // the block diagram without names of jobs: tap the part the question describes
  const BX = { M: [44, 4, 130, 32, 'M'], add: [44, 66, 130, 36, 'n-Bit Adder'], C: [6, 150, 34, 34, 'C'], A: [58, 150, 108, 34, 'A'], Q: [184, 150, 112, 34, 'Q'], ctl: [204, 56, 94, 52, 'Control'] };
  // a list of names; the words to learn appear when the name is tapped, so the reader says them first
  function Recall({ id, items }) {
    const ar = useAr(), [o, setO] = H.K.useSlot(id, {}), all = items.every((x, i) => o[i]);
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '5px' }}><div className="hf-archF-rc">${items.map(([n, w], i) => html`<button key=${i} className=${o[i] ? 'on' : ''} aria-expanded=${String(!!o[i])} onClick=${() => setO(Object.assign({}, o, { [i]: !o[i] }))}><b>${T(n)}</b><span dir=${ar && /[\u0600-\u06ff]/.test(w) ? 'rtl' : 'ltr'}>${o[i] ? T(w) : ar ? 'قولها، وبعدين دوس' : 'say it, then tap'}</span></button>`)}</div>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setO(all ? {} : Object.fromEntries(items.map((x, i) => [i, true])))}>${all ? (ar ? 'خبّي الكل' : 'Hide all') : (ar ? 'اعرض الكل' : 'Show all')}</button></div></div>`;
  }

  // typed answers: rows of [what, right value, note]; hexadecimal answers may drop or add leading zeros
  function Ask({ id, rows, hex }) {
    const ar = useAr(), [v, setV] = H.K.useSlot(id, {}), [ck, setCk] = H.K.useSlot(id + ':c', false);
    const good = (i, a) => { const x = String(v[i] || '').trim().toUpperCase(); return hex ? /^[0-9A-F]+$/.test(x) && num(x) === num(a) : x !== '' && Number(x) === Number(a); };
    const right = rows.filter((r, i) => good(i, r[1])).length;
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}><div className="hf-archF-aq">${rows.map((r, i) => html`<label key=${i}><span>${T(r[0])}</span><input value=${v[i] || ''} maxLength="8" autoComplete="off" spellCheck="false" className=${ck ? (good(i, r[1]) ? 'ok' : 'no') : ''} onInput=${e => { setV(Object.assign({}, v, { [i]: e.target.value })); if (ck) setCk(false); }} onChange=${() => {}} />${ck && r[2] ? html`<small dir="ltr">${T(r[2])}</small>` : null}</label>`)}</div>
      <div className="hf-row"><button className="hf-btn solid" disabled=${!Object.keys(v).length} onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { setV(Object.fromEntries(rows.map((r, i) => [i, String(r[1])]))); setCk(true); }}>${ar ? 'ورّيني' : 'Show me'}</button>${ck && html`<span className="hf-score"><bdi dir="ltr">${right} / ${rows.length}</bdi></span>`}</div></div>`;
  }

  // drawings kept in the lectures' visuals files: wait for them, and ask the site to load them when no visual has been opened yet
  function Wait({ get, fig, h, draw }) {
    const kit = H.K.useKit(), [, tick] = useState(0);
    useEffect(() => { if (get()) return; const id = setInterval(() => { if (get()) { clearInterval(id); tick(1); } }, 120); return () => clearInterval(id); }, []);
    const g = get();
    return g ? html`<div dir="ltr" className="hf-in">${draw(g)}</div>` : html`<div style=${{ minHeight: h + 'px' }}><div style=${{ display: 'none' }}><${kit.FigBlock} name=${fig} nosave=${true} /></div></div>`;
  }
  const Pic = ({ k, h = 150 }) => html`<div className="hf-archF-pic"><${Wait} get=${() => window.ACK4 && window.ACK4.Picture} fig="ac-4-draw" h=${h} draw=${P => html`<${P} k=${k} />`} /></div>`;
  // one RAID level as the lecture's figure lays it out
  const Raid = ({ l, rows = 9 }) => html`<${Wait} get=${() => window.ACV7RAID} fig="ac-7-raid" h=${130} draw=${R => { const L = R.layout(l).slice(0, rows), n = L[0].length; return html`<div className="hf-archF-raid" style=${{ gridTemplateColumns: `repeat(${n}, minmax(0,1fr))` }}>${L[0].map((c, j) => html`<b key=${'h' + j}>${n > 6 ? j : 'Disk ' + j}</b>`)}${L.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${c.k}>${c.t || c.v}</span>`))}</div>`; }} />`;

  // one machine, six modes, new numbers of ours: every answer is worked out from A, R and the memory
  const MG = { A: 60, R: 25, AC: 5, M: { 25: 40, 35: 14, 40: 9, 60: 35, 85: 50 } };
  const GM = (({ A, R, M }) => [['Indirect', M[M[A]], `cell ${A} holds ${M[A]}, cell ${M[A]}`], ['Immediate', A, 'the field itself'], ['Register indirect', M[R], `cell (R) = ${R}`], ['Direct', M[A], `cell ${A}`], ['Displacement', M[A + R], `${A} + ${R} = ${A + R}, cell ${A + R}`], ['Register', R, 'R itself']])(MG);
  const GC = GM.map(m => MG.AC + m[1]).sort((a, b) => a - b);
  function ModeGame() {
    const ar = useAr(), [k, setK] = H.K.useSlot('mg:k', 0), [pick, setPick] = H.K.useSlot('mg', {}), m = GM[k], a = GC.indexOf(MG.AC + m[1]), p = pick[k], ok = (x, j) => pick[j] != null && GC[pick[j]] === MG.AC + x[1], sol = `${m[2]}: operand ${m[1]}<br>AC = ${MG.AC} + ${m[1]} = <b>${MG.AC + m[1]}</b>`;
    return html`<div className="hf-archF-xgame hf-in">
      <div className="hf-archF-raid" style=${{ gridTemplateColumns: 'repeat(5, 1fr)' }}>${Object.keys(MG.M).map(c => html`<b key=${c}>${c}</b>`)}${Object.values(MG.M).map((v, i) => html`<span key=${'v' + i}>${v}</span>`)}</div>
      <p className="hf-archF-big">A = ${MG.A}, R = ${MG.R}, AC = ${MG.AC}</p>
      <div className="hf-archF-xch" style=${{ gridTemplateColumns: 'repeat(6, minmax(0,1fr))' }}>${GM.map((x, j) => html`<button key=${j} className=${k === j ? 'on' : ''} aria-pressed=${String(k === j)} onClick=${() => setK(j)}>${j + 1}${pick[j] == null ? '' : ok(x, j) ? ' ✓' : ' ✗'}</button>`)}</div>
      <p className="hf-archF-xcap">${T(ar ? `الـ ADD بطريقة <b>${m[0]}</b>. الـ AC هيبقى كام؟` : `ADD with <b>${m[0]}</b> addressing. What is AC after it?`)}</p>
      <div className="hf-archF-xch" style=${{ gridTemplateColumns: 'repeat(6, minmax(0,1fr))' }}>${GC.map((v, j) => html`<button key=${j} className=${p == null ? '' : j === a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${v}</button>`)}</div>
      <p className="hf-archF-xcap" style=${{ minHeight: '62px' }}>${p == null ? (ar ? 'اختار إجابة.' : 'Pick an answer.') : T(ar ? (p === a ? 'صح!' : 'مش دي.') + ` <span class="ltr">${sol}</span>` : (p === a ? 'Right. ' : 'Not that one. ') + sol)}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % GM.length)}>${ar ? 'اللي بعده' : 'Next one'}</button><span className="hf-score"><bdi dir="ltr">${GM.filter(ok).length} / ${GM.length}</bdi></span><button className="hf-btn" onClick=${() => { setPick({}); setK(0); }}>${ar ? 'امسح' : 'Clear'}</button></div></div>`;
  }

  /* ── cache: the lecture's system (24-bit address, 2-bit word), fields cut by the code ── */
  const cutAddr = (hex, lineBits, addrBits = 24, word = 2) => { const a = num(hex), s = addrBits - word, w = a % (1 << word), b = Math.floor(a / (1 << word)), i = lineBits ? b % (1 << lineBits) : null, tg = lineBits ? Math.floor(b / (1 << lineBits)) : b, tb = s - lineBits; return { tag: hx(tg, Math.ceil(tb / 4)), idx: lineBits ? hx(i, Math.ceil(lineBits / 4)) : null, word: hx(w, 1), bits: [bin(tg, tb), lineBits ? bin(i, lineBits) : '', bin(w, word)] }; };
  const four = s => s.replace(/\B(?=(\d{4})+$)/g, ' ');
  function Split({ id, addr }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id, 0), M = [['Direct', 14, 'line'], ['Associative', 0, ''], ['2-way set', 13, 'set']], c = cutAddr(addr, M[k][1]);
    const rows = [[`Tag (${22 - M[k][1]} bits)`, c.tag, four(c.bits[0])]].concat(M[k][1] ? [[`${M[k][2] === 'line' ? 'Line' : 'Set'} (${M[k][1]} bits)`, c.idx, four(c.bits[1])]] : [], [['Word (2 bits)', c.word, c.bits[2]]]);
    return html`<div style=${{ display: 'grid', gap: '7px' }}><p className="hf-archF-big">${addr} = ${four(bin(num(addr), 24))}</p>
      <div className="hf-archF-tabs" role="group" aria-label=${ar ? 'نوع الـ mapping' : 'Mapping'} dir="ltr">${M.map((m, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${m[0]}</button>`)}</div>
      <${Ask} key=${k} id=${id + ':' + k} hex=${true} rows=${rows} /></div>`;
  }
  // hits and misses of a list of blocks in 8 slots: m sets of k lines, LRU
  const refs = (seq, sets, k) => { const S = Array.from({ length: sets }, () => []); return seq.map(b => { const s = S[b % sets], i = s.indexOf(b), hit = i >= 0; if (hit) s.splice(i, 1); else if (s.length === k) s.shift(); s.push(b); return hit ? 'H' : 'M'; }); };
  const Hits = ({ id, seq }) => html`<${Fill} id=${id} max=${true} blocks=${[{ cols: '92px repeat(' + seq.length + ', minmax(0,1fr))', head: ['Block'].concat(seq.map(String)), rows: [['Direct', 8, 1], ['2-way', 4, 2], ['Associative', 1, 8]].map(([n, s, k]) => [n].concat(refs(seq, s, k).map(a => ({ a, c: ['M', 'H'] })))) }]} />`;

  /* ── the drawings the exam asks for ── */
  const Ar = ({ d, dash }) => html`<path d=${d} className=${'ln' + (dash ? ' ds' : '')} markerEnd="url(#hf-archF-a)" />`;
  const Bx = ({ x, y, w, h = 28, l, k, f }) => html`<g><rect x=${x} y=${y} width=${w} height=${h} rx="5" className=${k ? 'kb' : 'bx'} />${[].concat(l).map((s, i, a) => html`<text key=${i} x=${x + w / 2} y=${y + h / 2 + 5 + (i - (a.length - 1) / 2) * 17} textAnchor="middle" fontSize=${f || 14}>${s}</text>`)}</g>`;
  const Tx = ({ x, y, b, e, children }) => html`<text x=${x} y=${y} fontSize="14" fontWeight=${b ? 800 : 500} textAnchor=${e || 'start'}>${children}</text>`;
  const Draw = ({ h, label, children }) => html`<div className="hf-archF-xsvg hf-archF-dr hf-in"><svg viewBox=${'0 0 312 ' + h} role="img" aria-label=${label}><defs><marker id="hf-archF-a" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L8 4L0 8z" fill="var(--hf-line)" /></marker></defs>${children}</svg></div>`;

  // cache organization: 0 direct, 1 associative, 2 set-associative
  function Org({ k }) {
    const F = [[['Tag 8', 4, 96], ['Line 14', 100, 110], ['Word 2', 210, 60]], [['Tag 22', 4, 206], ['Word 2', 210, 60]], [['Tag 9', 4, 96], ['Set 13', 100, 110], ['Word 2', 210, 60]]][k];
    const rows = [['line 0', '...', 'line i'], ['line 0', '...', 'line m-1'], ['...', 'set i', 'set i']][k], hot = [[2], [0, 1, 2], [1, 2]][k];
    return html`<${Draw} h=${250} label=${['Direct', 'Associative', 'Set-associative'][k] + ' cache organization'}>
      ${F.map(([t, x, w]) => html`<${Bx} key=${t} x=${x} y=${2} w=${w} h=${26} l=${t} k=${true} />`)}
      ${rows.map((r, i) => html`<g key=${i}><${Bx} x=${142} y=${62 + i * 28} w=${46} l=${r === '...' ? '' : 'tag'} k=${hot.includes(i)} /><${Bx} x=${188} y=${62 + i * 28} w=${100} l=${r === '...' ? '...' : r} k=${hot.includes(i)} /></g>`)}
      <${Tx} x=${215} y=${55} e="middle" b=${true}>Cache</${Tx}>
      ${k === 1 ? html`<path d="M142 76H128V172M142 104H128M142 132H128" className="ln" /><${Ar} d="M128 170V176H114" />` : k === 0 ? html`<g><${Ar} d="M155 28V44H122V132H140" /><${Ar} d="M165 146V176H114" /></g>` : html`<g><${Ar} d="M155 28V44H122V104H140" /><${Ar} d="M122 104V132H140" /><${Ar} d="M165 146V176H114" /></g>`}
      <${Ar} d="M40 28V160" /><${Ar} d="M270 15H304V${k === 1 ? 104 : 132}H290" />
      <${Bx} x=${8} y=${162} w=${104} l="Compare" />
      <${Tx} x=${172} y=${181}>${['one tag', 'every tag', 'the k tags of the set'][k]}</${Tx}>
      <${Ar} d="M36 190V206" /><${Ar} d="M84 190V198H234V206" />
      <${Bx} x=${4} y=${208} w=${144} h=${40} l=${['match: HIT', 'word from the line']} /><${Bx} x=${156} y=${208} w=${152} h=${40} l=${['no match: MISS', 'block from memory']} />
    </${Draw}>`;
  }

  // the three flowcharts "input of a block of data": 0 programmed, 1 interrupt-driven, 2 DMA
  function IoFlow({ k }) {
    const N = k === 2 ? [['Issue read block command', 'CPU → DMA'], ['Read status of DMA', 'DMA → CPU'], ['Next instruction', '']] : [['Issue read command', 'CPU → I/O'], ['Read status', 'I/O → CPU'], ['Check status', ''], ['Read word', 'I/O → CPU'], ['Write word', 'CPU → mem'], ['Done?', ''], ['Next instruction', '']];
    const X = k === 2 ? 4 : 62, W = k === 2 ? 186 : 154, gap = i => k && i === 0 ? 52 : (i === 5 || i === 2) && k < 2 ? 22 : 14, y = []; let v = 2; N.forEach((n, i) => { y.push(v); v += 27 + gap(i); }); const mid = X + W / 2, R = X + W, h = y[N.length - 1] + 30;
    return html`<${Draw} h=${h} label=${['Programmed I/O', 'Interrupt-driven I/O', 'DMA'][k] + ', input of a block'}>
      ${N.map((n, i) => html`<g key=${i}><${Bx} x=${X} y=${y[i]} w=${W} h=${27} l=${n[0]} k=${/\?|Check/.test(n[0])} />${n[1] ? html`<${Tx} x=${R + 7} y=${y[i] + 18}>${n[1]}</${Tx}>` : null}
        ${i < N.length - 1 && !(k && i === 0) ? html`<${Ar} d=${`M${mid} ${y[i] + 27}V${y[i + 1] - 2}`} />` : null}</g>`)}
      ${k ? html`<g><${Ar} dash=${true} d=${`M${mid} 29V40H${R + 4}`} /><${Tx} x=${R + 7} y=${45}>other work</${Tx}><${Ar} dash=${true} d=${`M${R + 4} 64H${mid}V${y[1] - 2}`} /><${Tx} x=${R + 7} y=${69} b=${true}>interrupt</${Tx}></g>` : null}
      ${k < 2 ? html`<g><${Ar} d=${`M${R} ${y[2] + 14}H${R + 20}`} /><${Tx} x=${R + 23} y=${y[2] + 19}>Error</${Tx}><${Tx} x=${mid + 7} y=${y[5] + 43}>Yes</${Tx}><${Tx} x=${mid + 7} y=${y[2] + 43}>Ready</${Tx}>
        <${Ar} d=${`M${X} ${y[5] + 14}H8V${y[0] + 14}H${X - 2}`} /><${Tx} x=${30} y=${y[5] + 9}>No</${Tx}>
        ${k === 0 ? html`<g><${Ar} d=${`M${X} ${y[2] + 14}H52V${y[1] + 14}H${X - 2}`} /><${Tx} x=${49} y=${y[1] + 27} e="end">not</${Tx}><${Tx} x=${49} y=${y[1] + 43} e="end">ready</${Tx}></g>` : null}</g>` : null}
    </${Draw}>`;
  }

  // the fetch half of the IAS flowchart
  const IasFetch = () => html`<${Draw} h=${322} label="IAS flowchart, fetch cycle">
    <${Tx} x=${156} y=${13} e="middle" b=${true}>Start</${Tx}><${Bx} x=${58} y=${22} w=${196} l="Next instruction in IBR?" k=${true} />
    <${Ar} d="M58 36H36V74" /><${Tx} x=${6} y=${56}>Yes</${Tx}><${Ar} d="M254 36H282V74" /><${Tx} x=${288} y=${56}>No</${Tx}>
    <${Bx} x=${14} y=${76} w=${130} h=${60} l=${['IR ← IBR(0:7)', 'MAR ← IBR(8:19)', 'PC ← PC + 1']} /><${Bx} x=${180} y=${76} w=${128} h=${42} l=${['MAR ← PC', 'MBR ← M(MAR)']} />
    <${Ar} d="M244 118V146" /><${Bx} x=${166} y=${148} w=${142} l="Left one required?" k=${true} />
    <${Ar} d="M166 162H82V194" /><${Tx} x=${58} y=${182}>No</${Tx}><${Ar} d="M244 176V194" /><${Tx} x=${250} y=${190}>Yes</${Tx}>
    <${Bx} x=${14} y=${196} w=${142} h=${60} l=${['IR ← MBR(20:27)', 'MAR ← MBR(28:39)', 'PC ← PC + 1']} /><${Bx} x=${166} y=${196} w=${142} h=${60} l=${['IBR ← MBR(20:39)', 'IR ← MBR(0:7)', 'MAR ← MBR(8:19)']} />
    <path d="M14 106H5V272H237V256M82 256V272" className="ln" /><${Ar} d="M156 272V288" /><${Bx} x=${50} y=${290} w=${212} l="Decode instruction in IR" />
  </${Draw}>`;

  const MOCKC = cutAddr('5B7E9D', 13);

  H.chapters.arch.final = {
    title: 'Six Boxes, Four Letters, One Loop', kicker: 'Final revision', run: 'final revision',
    ar: { title: 'ست مربعات وأربع حروف ولفة واحدة', kicker: 'المراجعة النهائية', run: 'المراجعة النهائية' },
    pages(K, kit) {
      const { P, Def, Box, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, Reveal, Grow, Gap, Go } = K;
      // headings and hand notes may hold a {{piece}} that keeps its own order
      const rich = C => ({ children, ...o }) => html`<${C} ...${o}>${typeof children === 'string' ? T(children) : children}</${C}>`, H1 = rich(K.H1), H2 = rich(K.H2), Hand = rich(K.Hand);
      const A = kit.lang === 'ar', t = (en, ar) => fm(A ? ar : en), X = (en, ar) => T(A ? ar : en);
      // the doctors' questions of any lecture (only those with a source), found by a unique piece of their text
      const AQ = n => ((window.AR && window.AR.arch && window.AR.arch.lectures && window.AR.arch.lectures[n]) || {}).quiz || [];
      const find = (n, re, src) => { const l = kit.course.lectures.find(l => l.n === n), i = l.quiz.findIndex(x => !!x.src === src && re.test(strip(x.q))), q = l.quiz[i], a = AQ(n)[i]; return q ? [Object.assign({}, q, { o: q.o.map(o => [o[0], noref(o[1])]) }), a && a.map(noref)] : null; };
      const wide = q => { const m = Math.max(...q.o.map(o => strip(o[0]).length)); return m <= 6 ? 4 : m <= 21 ? 2 : 1; };
      const list = (res, src) => res.map(([n, re]) => find(n, re, src)).filter(Boolean);
      const rq = (id, ...res) => { const qs = list(res, true); return html`<${Rapid} id=${id} qs=${qs} cols=${qs.map(g => wide(g[0]))} />`; };
      const pq = (id, ...res) => { const qs = list(res, false); return html`<${Box} kind="exam" title=${t('Practice questions', 'أسئلة تدريب')}><${Rapid} id=${id} qs=${qs} cols=${qs.map(g => wide(g[0]))} /></${Box}>`; };
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const p = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const h2 = (en, ar) => html`<${H2}>${t(en, ar)}</${H2}>`, hand = (en, ar, red) => html`<${Hand} red=${red}>${t(en, ar)}</${Hand}>`;
      const watch = (en, ar) => html`<${Box} kind="watch">${S(en, ar)}</${Box}>`;
      const brain = (id, en, ar, en2, ar2) => html`<${Box} kind="brain">${S(en, ar)}<${Reveal} id=${id}>${S(en2, ar2)}</${Reveal}></${Box}>`;
      const exam = (el, title) => html`<${Box} kind="exam" title=${title}>${el}</${Box}>`;
      const ex = (h, lines, k) => html`<${Ex} t=${h} k=${k}>${lines}</${Ex}>`;
      const kn = (en, ar) => html`<${Kn} items=${A ? ar : en} />`;
      const fill = (y, w, q) => html`<div className="hf-archF-ask"><b className="pp">${T(y ? t('Final ' + y + ' · ' + w, 'فاينل {{' + y + ' · ' + w + '}}') : w)}</b><p>${T(q)}</p></div>`;
      const ours = t('Our variant, new numbers', 'تدريب من عندنا بأرقام جديدة');
      const st = (en, ar, ...f) => [fm(A ? ar : en)].concat(f);
      const Fq = (n, y, w, q, s) => ({ n, from: t((/^Mid/.test(y) ? '' : 'Final ') + y + ' · ' + w, (/^Mid/.test(y) ? 'ميدتيرم ' : 'فاينل ') + '{{' + y.replace('Midterm ', '') + ' · ' + w + '}}'), q, s });
      const Rq = (n, w, q, s) => ({ n, from: t('Review question, not asked yet · ' + w, 'سؤال مراجعة لسه ماجاش، {{' + w + '}}'), q, s });
      const L = (n, en, ar) => t(n + '. ' + en, ar);
      return [
        page(html`
          ${h2('How to use this book', 'إزاي تستخدم الكتاب ده')}
          <div className="hf-archF-steps hf-in">
            <p><b>1</b><span>${X('<b>Rate yourself</b>, one tap per lecture.', '<b>قيّم نفسك</b>، دوسة لكل محاضرة.')}</span></p>
            <p><b>2</b><span>${X('<b>The papers</b>: marks and hot list.', '<b>الامتحانات</b>: الدرجات والـ hot list.')}</span></p>
            <p><b>3</b><span>${X('<b>The topics</b>, most marks first, with a pencil.', '<b>المواضيع</b> بالقلم، والأكتر درجات الأول.')}</span></p>
            <p><b>4</b><span>${X('<b>Word for word</b>, traps, exam corner.', '<b>الحفظ بالنص</b>، والفخاخ، وركن الامتحان.')}</span></p>
          </div>
          <${Ready} />
          <${ReadySum} />`, t('How to use this book', 'إزاي تستخدم الكتاب')),
        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">★</span><span className="t">${A ? html`المراجعة النهائية<br/>Computer Architecture` : html`Final revision<br/>Computer Architecture`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Six Boxes, Four Letters, One Loop', 'ست مربعات وأربع حروف ولفة واحدة')}</${H1}></div>
          <${Talk} who="dev">${X('Ten lectures. Where do I even start?', 'عشر محاضرات. أبدأ منين أصلًا؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('I read all the papers. <b>Six boxes</b>: the execution problem. <b>C, A, Q, M</b>: the multiplication. And <b>one loop</b> in every I/O flowchart.', 'أنا قريت كل الامتحانات. <b>ست مربعات</b> لمسألة التنفيذ. و<b>{{C, A, Q, M}}</b> للضرب. و<b>لفة واحدة</b> في كل flowchart بتاع I/O.')}</${Talk}>
          <${Talk} who="cpu">${X('Every one of them can be done with a pencil. No luck needed.', 'كل ده بيتحل بقلم رصاص. مش محتاج حظ.')}</${Talk}>`, t('Opener', 'البداية')),
        page(html`
          ${h2('The big picture: ten stops', 'الصورة الكبيرة: عشر محطات')}
          <div className="hf-archF-legend hf-in">${[1, 2, 3, 4].map(g => html`<span key=${g}><i className=${'hf-archF-g' + g}></i>${T(GRP[g][A ? 1 : 0])}</span>`)}</div>
          <${CourseMap} />
          <${Hand} arrow="up">${t('tap a stop', 'دوس على محطة')}</${Hand}>`, t('The big picture', 'الصورة الكبيرة')),
        page(html`
          ${h2('How the ideas connect', 'الأفكار مربوطة ببعض إزاي')}
          ${p('Four threads run through the course. Pick one and see which lectures light up.', 'فيه أربع خيوط ماشيين في المادة. اختار واحد وشوف أنهي محاضرات بتنوّر.')}
          <${Threads} />
          <${Grow} />
          ${hand('the threads are ours, the facts are from the lectures', 'الربط من عندنا، والمعلومات من المحاضرات')}`),

        /* ── anatomy ── */
        page(html`
          ${h2('Anatomy of the papers', 'تشريح الامتحانات')}
          ${p('Four finals and two midterm models. Each final had a different shape, but the topics are the same. T1, T2 = term.', 'معانا أربع فاينالات ونموذجين ميدتيرم. شكل كل فاينل مختلف، بس المواضيع هي هي. {{T1}} و {{T2}} هو الترم.')}
          <${Paper} />`, t('Anatomy of the papers', 'تشريح الامتحانات')),
        page(html`
          ${h2('Written marks, paper by paper', 'درجات المقالي في كل ورقة')}
          <${Types} />
          ${p('These are the marks printed on the paper. You answer only some of the questions, so you can skip one, never three.', 'دي الدرجات المكتوبة على الورقة. إنت بتحل جزء من الأسئلة، يعني ممكن تسيب موضوع، مش تلاتة.')}`),
        page(html`
          ${h2('The hot list', 'الـ hot list')}
          ${p('Marks in all six papers. <b>Blue</b>: written. <b>Orange</b>: choices and True or False of the summer paper. Last number: in how many papers.', 'مجموع الدرجات في الست امتحانات. <b>الأزرق</b> مقالي، <b>والبرتقالي</b> الاختياري والصح والغلط في الصيفي. وآخر رقم: جه في كام امتحان.')}
          <${Hot} />
          ${hand('this book follows this order', 'الكتاب ده ماشي بالترتيب ده')}`),
        page(html`
          ${h2('Which answers are official?', 'أنهي إجابات رسمية؟')}
          ${kn([
            '<b>Both midterm models</b> are the doctors’ own printed answers. Their wording is what gets the marks, so this book keeps it.',
            '<b>Model A misprint</b>: the memory in Step 2 shows Model B’s instructions (1941, 5940, 2941).',
            '<b>Model B misprint</b>: after executing address 300 the IR is drawn as 1940. The instruction there is <b>1941</b>.',
            '<b>Summer 24/25, Part 2</b> has the right answers printed. 19 of the 20 come from the lectures, and all 19 agree.',
            '<b>Summer MCQ 3</b>, types of data fragmentation, is a database topic. No lecture here has it. Printed answer: all of the mentioned.',
            'The written parts of the finals have <b>no key</b>. They are solved here from the lectures.'
          ], [
            '<b>نموذجين الميدتيرم</b> إجابتهم مطبوعة من الدكاترة. كلامهم هو اللي بياخد الدرجة، فالكتاب ده محافظ عليه.',
            '<b>غلطة طباعة في نموذج A</b>: الـ memory في Step 2 فيها تعليمات نموذج B، يعني {{1941, 5940, 2941}}.',
            '<b>غلطة طباعة في نموذج B</b>: بعد تنفيذ 300 الـ IR مرسوم فيه 1940، والصح <b>1941</b>.',
            '<b>صيفي {{24/25}} الجزء التاني</b> إجاباته مطبوعة، و 19 من العشرين من المحاضرات وكلهم متفقين معاها.',
            '<b>اختياري 3 في الصيفي</b> عن الـ data fragmentation، وده موضوع databases مش في محاضراتنا. الإجابة المطبوعة: {{all of the mentioned}}.',
            '<b>المقالي في الفاينالات</b> مالوش مفتاح، وحلّيناه هنا من المحاضرات.'
          ])}`),

        /* ── 1. execution ── */
        page(html`
          ${h2('1. Fetch and execute (L3)', 'رقم 1: الـ fetch والـ execute ({{L3}})')}
          <${Cycle} />
          <${Prob} id="q-cyc" tabs=${[
            Fq('Fetch', 'T1 23/24', 'First question b, and Midterm A', 'Explain the Fetch cycle.', [
              st('<b>PC holds</b> the address of the next instruction to fetch.', '<b>الـ PC فيه</b> عنوان التعليمة اللي عليها الدور.'), st('The processor <b>fetches</b> it from the location pointed to by PC.', 'الـ processor <b>بيجيبها</b> من المكان اللي الـ PC بيشاور عليه.'),
              st('<b>Increment PC</b>, unless told otherwise.', '<b>زوّد الـ PC</b>، إلا لو اتقال غير كده.'), st('Load the instruction into the <b>IR</b>.', 'حط التعليمة في الـ <b>IR</b>.'), st('<b>Interpret</b> it and perform the required actions.', '<b>فسّرها</b> ونفّذ المطلوب.')]),
            Fq('Execute', 'T1 23/24', 'First question b, and Midterm B', 'Explain the Execute cycle.', [
              st('<b>Processor-memory</b>: data between CPU and main memory.', 'الـ <b>processor-memory</b>: نقل بين الـ CPU والـ main memory.'), st('<b>Processor I/O</b>: data between CPU and an I/O module.', 'الـ <b>processor I/O</b>: نقل بين الـ CPU والـ I/O module.'),
              st('<b>Data processing</b>: an arithmetic or logical operation.', 'الـ <b>data processing</b>: عملية حسابية أو منطقية.'), st('<b>Control</b>: change the sequence. The word at 149 says 182, so PC = 182, not 150.', 'الـ <b>control</b>: تغيير الترتيب. اللي في 149 قالت 182، فالـ PC يبقى 182 مش 150.'), st('Or a <b>combination</b> of these.', 'أو <b>خليط</b> من دول.')])]} />`, L(1, 'Program execution', 'رقم 1: تنفيذ البرنامج')),
        page(html`
          ${h2('The 10-mark problem: the recipe', 'مسألة الـ 10 درجات: الوصفة')}
          <div className="hf-archF-meth hf-in"><h5>${t('Every time', 'كل مرة')}</h5><ol>${(A ? ['أول رقم hex هو الـ opcode، والتلاتة الباقيين العنوان.', 'الـ opcode لو <b>1</b> يبقى load، و <b>2</b> store، و <b>5</b> add.', 'ارسم مربع لكل خطوة: مربعين لكل تعليمة.', 'مربع الـ <b>fetch</b>: انسخ اللي قبله، وغيّر الـ IR بس.', 'مربع الـ <b>execute</b>: الـ load والـ add بيغيروا الـ AC، والـ store بيغير الـ memory.', 'الـ PC في المربعات زي رسمة المحاضرة: {{300, 301, 301, 302, 302, 303}}.', 'اجمع hexadecimal.']
            : ['First hex digit = opcode, last three = address.', '<b>1</b> = load AC, <b>2</b> = store AC, <b>5</b> = add to AC.', 'One box per step: two boxes per instruction.', '<b>Fetch</b> box: copy the last box, change only IR.', '<b>Execute</b> box: load and add change AC; store changes memory.', 'PC in the boxes, as in the lecture figure: 300, 301, 301, 302, 302, 303.', 'Add in hexadecimal.']).map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol></div>
          ${watch('The text says PC is incremented during the fetch. The figure and the official answers show the new PC only in the <b>next</b> box. Draw it like the figure.', 'الكلام بيقول الـ PC بيزيد وقت الـ fetch. بس الرسمة والإجابة الرسمية بيكتبوا الجديد في المربع <b>اللي بعده</b>. ارسمها زي الرسمة.')}`),
        page(html`
          ${h2('Solve it: addresses 705 to 707', 'حلها: من 705 لـ 707')}
          ${fill('T1 24/25', 'Question 7 (10)', t('Fetch and execute 706 and 707 after 705. Step 1 is given.', 'نفّذ 706 و 707 بعد 705. وأول خطوة معاك.'))}
          <${Mem} p=${PR.seven} />
          <${HexFill} id="x-705" p=${PR.seven} cols=${['pc', 'ac', 'ir', '740']} />
          ${hand('741 stays 0005', 'المكان 741 فاضل زي ما هو')}`),
        page(html`
          ${h2('What the paper must show', 'الورقة لازم يبقى فيها إيه')}
          <${Boxes} p=${PR.seven} steps=${[1, 2, 3, 4]} />
          ${hand('red = what this step changed', 'الأحمر هو اللي اتغير في الخطوة دي')}`),
        page(html`
          <${Boxes} p=${PR.seven} steps=${[5, 6]} />
          ${watch('000C + 0005 = <b>0011</b>, not 0017. C is 12, and 12 + 5 = 17 decimal = 11 hexadecimal.', 'ناتج {{000C + 0005}} هو <b>{{0011}}</b> مش {{0017}}. الـ C بـ 12، و {{⁦12 + 5 = 17⁩}} عشري يعني 11 في الـ hex.')}
          ${kn(['A <b>store</b> does not empty the AC.', 'Read the <b>last</b> instruction: 2740 stores in 740, 2741 would store in 741.', 'After <b>2FF</b> comes <b>300</b>: the PC counts in hexadecimal.'], ['الـ <b>store</b> مش بيفضّي الـ AC.', 'اقرا <b>آخر</b> تعليمة: {{2740}} بتخزن في 740، أما {{2741}} ففي 741.', 'بعد <b>{{2FF}}</b> ييجي <b>300</b>: الـ PC كمان بيعد hexadecimal.'])}`),
        page(html`
          ${h2('Solve it: 0512 and 0317', 'حلها: {{0512}} و {{0317}}')}
          ${fill('Summer 24/25', 'Question 3 a (10)', t('Fetch and execute the addresses 301 and 302.', 'نفّذ 301 و 302.'))}
          <${Mem} p=${PR.sum} />
          <${HexFill} id="x-512" p=${PR.sum} cols=${['pc', 'ac', 'ir', '940']} />
          ${hand('no carry anywhere: AC = 0829', 'مفيش أي carry، والـ AC بـ {{0829}}')}`),
        page(html`
          ${h2('Midterm A, and T2 23/24 again', 'ميدتيرم A، ونفسها في {{T2 23/24}}')}
          ${p('The same numbers came twice: 0002 + 0006, stored in <b>940</b>.', 'نفس الأرقام جت مرتين: {{⁦0002 + 0006⁩}}، والتخزين في <b>940</b>.')}
          <${Mem} p=${PR.midA} />
          <${HexFill} id="x-ma" p=${PR.midA} cols=${['pc', 'ac', 'ir', '940', '941']} ask=${['pc', 'ac', '940']} />
          ${hand('official answer: 940 = 0008', 'الإجابة الرسمية: {{⁦940 = 0008⁩}}')}`),
        page(html`
          ${h2('Midterm B: the store moved', 'ميدتيرم B: مكان التخزين اتغير')}
          ${p('Load from 941, add 940, store in <b>941</b>. Everything is swapped.', 'الـ load من 941، والـ add من 940، والـ store في <b>941</b>. كله متبدّل.')}
          <${Mem} p=${PR.midB} />
          <${HexFill} id="x-mb" p=${PR.midB} cols=${['pc', 'ac', 'ir', '940', '941']} ask=${['ac', 'ir', '941']} />
          ${hand('Step 3 loads 5940. Not 5941!', 'في Step 3 الـ IR فيه 5940 مش 5941', true)}`),
        page(html`
          ${h2('L3: the rest, not asked yet', 'باقي {{L3}}: لسه ماجاش')}
          ${kn(['<b>Four interrupt classes</b>: program (overflow, division by zero), timer (pre-emptive multi-tasking), I/O (completion or error), hardware failure.', '<b>If one is pending</b>: suspend, save context, PC = handler, process, restore and continue.', '<b>Several</b>: disable (in sequence), or priorities (nested).', '<b>Example</b>: printer 10 to 15, communications 15 to 25, disk 25 to 35, printer 35 to 40.', '<b>Data bus</b> width: performance. <b>Address bus</b> width: maximum memory; 16 bits give 64K. <b>Control bus</b>: read/write, interrupt request, clock.', '<b>Five transfers</b>: memory ↔ processor (2), I/O ↔ processor (2), I/O ↔ memory by DMA.'],
            ['<b>أربع أنواع interrupts</b>: الـ program زي overflow والقسمة على صفر، والـ timer، والـ I/O لما يخلص أو يغلط، والـ hardware failure.', '<b>لو فيه واحد مستني</b>: وقّف، احفظ الـ context، والـ PC يروح للـ handler، نفّذ، ورجّع وكمّل.', '<b>لو كذا واحد</b>: يا disable وبالدور، يا priorities وجوه بعض.', '<b>مثال</b>: الـ printer من 10 لـ 15، والـ communications لـ 25، والـ disk لـ 35، والـ printer لـ 40.', '<b>عرض الـ data bus</b> للأداء، <b>وعرض الـ address bus</b> لأقصى memory: 16 خط يدّوا {{64K}}. <b>والـ control bus</b>: read/write و interrupt request و clock.', '<b>خمس أنواع نقل</b>: اتنين بين الـ memory والـ processor، واتنين مع الـ I/O، والخامس I/O مع الـ memory بالـ DMA.'])}`),
        /* ── 2. addressing modes ── */
        page(html`
          ${h2('2. Addressing modes (L4)', 'رقم 2: الـ addressing modes ({{L4}})')}
          ${p('In all six papers. Only these five were asked so far. <b>(X)</b> means the contents of X.', 'في الست امتحانات كلهم. والخمسة دول بس اللي جم لحد دلوقتي. و <b>{{(X)}}</b> يعني اللي جوه X.')}
          <${TB} head=${true} cols="1.25fr .85fr .8fr 1.1fr" rows=${[['Mode', 'EA', t('Memory reads', 'زيارات'), t('Example', 'مثال')], ['Immediate', t('none', 'مفيش'), '0', 'ADD 5'], ['Direct', 'A', '1', 'ADD A'], ['Indirect', '(A)', t('2 or more', 'اتنين أو أكتر'), 'ADD (A)'], ['Register', 'R', '0', t('operand in R', 'جوه R')], ['Register indirect', '(R)', '1', t('pointer in R', 'الـ pointer في R')]]} />
          ${ex(t('A “draw and describe” answer has five parts', 'إجابة draw and describe فيها 5 حاجات'), A ? ['مربع التعليمة، والـ memory أو الـ registers بالأسهم، والـ EA، ومثال، والمميزات والعيوب.'] : ['Instruction box; memory or registers with arrows; EA; an example; advantages and disadvantages.'], true)}
          ${hand('5 marks each: about one part a mark', 'كل واحد بـ 5 درجات: حوالي درجة للحاجة')}`, L(2, 'Addressing modes', 'رقم 2: الـ addressing')),
        page(html`
          ${h2('Draw it: immediate and direct', 'ارسم: immediate و direct')}
          <${Pic} k=${0} h=${62} />
          ${kn(['<b>Immediate</b>: the operand is part of the instruction. ADD 5 adds 5 to the accumulator. No memory reference, fast. <b>Limited range.</b>'], ['الـ <b>immediate</b>: الـ operand جزء من التعليمة. {{ADD 5}} يزود 5 على الـ accumulator. من غير memory وسريع، بس <b>المدى محدود</b>.'])}
          <${Pic} k=${1} h=${148} />
          ${kn(['<b>Direct</b>, EA = A: the address field holds the address of the operand. Single memory reference, no calculation. <b>Limited address space.</b>'], ['الـ <b>direct</b>، و {{EA = A}}: الخانة فيها عنوان الـ operand. زيارة واحدة ومن غير حساب، بس <b>الـ address space محدود</b>.'])}`),
        page(html`
          ${h2('Draw it: indirect', 'ارسم: indirect')}
          <${Pic} k=${2} h=${184} />
          ${kn(['EA = (A): cell A holds the <b>address of (pointer to)</b> the operand.', 'ADD (A): add the cell pointed to by the contents of A.', '<b>Large address space</b>, 2<sup>n</sup>, n = word length.', 'May be nested, multilevel, cascaded: EA = (((A))).', '<b>Multiple memory accesses</b>, hence slower.'], ['الـ {{EA = (A)}}: الخانة A جواها <b>عنوان</b> الـ operand، يعني pointer.', 'مثال {{ADD (A)}}: اجمع الخانة اللي محتويات A بتشاور عليها.', '<b>الـ address space كبير</b>: 2<sup>n</sup>، والـ n هو الـ word length.', 'ممكن يبقى متداخل: {{EA = (((A)))}}.', '<b>أكتر من زيارة للـ memory</b>، فأبطأ.'])}
          ${hand('two arrows, both in the same memory', 'سهمين، والاتنين في نفس الـ memory', true)}`),
        page(html`
          ${h2('Draw it: register', 'ارسم: register')}
          <${Pic} k=${3} h=${148} />
          ${kn(['EA = R: the operand is <b>in the register</b> named by the field.', 'Few registers, so a <b>very small address field</b>: shorter instructions, faster fetch.', '<b>No memory access</b>, very fast execution.', '<b>Very limited address space.</b>', 'Multiple registers help, but need good assembly programming or compiler writing.'], ['الـ {{EA = R}}: الـ operand <b>جوه الـ register</b> نفسه.', 'عدد الـ registers قليل، فالخانة <b>صغيرة جدًا</b>: التعليمة أقصر والـ fetch أسرع.', '<b>مفيش زيارة للـ memory</b>، وتنفيذ سريع جدًا.', '<b>الـ address space محدود جدًا.</b>', 'كتر الـ registers بيساعد، بس عايز assembly أو compiler شاطر.'])}`),
        page(html`
          ${h2('Draw it: register indirect', 'ارسم: register indirect')}
          <${Pic} k=${4} h=${162} />
          ${kn(['EA = (R): the operand is in the <b>memory cell pointed to by the contents of R</b>.', '<b>Large address space</b>, 2<sup>n</sup>.', '<b>One fewer memory access</b> than indirect.'], ['الـ {{EA = (R)}}: الـ operand في <b>خانة memory</b>، والـ R جواه عنوانها.', '<b>الـ address space كبير</b>: 2<sup>n</sup>.', '<b>أقل بزيارة</b> من الـ indirect.'])}
          ${watch('Draw <b>two</b> boxes: Registers and Memory. With one box you have drawn indirect or register.', 'ارسم مربعين <b>اتنين</b>: Registers و Memory. لو مربع واحد تبقى رسمت indirect أو register.')}`),
        page(html`
          ${h2('Summer Q1 a: advantages, disadvantages', 'صيفي Q1 a: المميزات والعيوب')}
          <${Match} id="m-adv" left=${['Immediate +', 'Direct +', 'Indirect +', 'Immediate −', 'Direct −', 'Indirect −']} right=${A ? ['الـ address space محدود', 'زيارات كتير فأبطأ', 'من غير memory وسريع', 'الـ address space كبير', 'المدى محدود', 'زيارة واحدة ومن غير حساب'] : ['limited address space', 'multiple accesses, slower', 'no memory reference, fast', 'large address space', 'limited range', 'one memory reference, no calculation']} answer=${[2, 5, 3, 4, 0, 1]} />
          ${watch('Immediate: limited <b>range</b> of numbers. Direct: limited <b>address space</b>. Do not swap them.', 'الـ immediate المحدود فيه <b>مدى الأرقام</b>. والـ direct المحدود فيه <b>العناوين</b>. متبدّلهمش.')}`),
        page(html`
          ${h2('Six modes on our numbers', 'ست modes على أرقام من عندنا')}
          <${ModeGame} />`),
        page(html`
          ${h2('Displacement, shifts, not asked yet', 'الـ displacement والـ shifts: لسه ماجوش')}
          <${TB} head=${true} cols="1.2fr 1fr 1fr" rows=${[['EA = A + (R)', 'A', 'R'], ['Relative', 'displacement', 'PC'], ['Base-register', 'displacement', 'base address'], ['Indexing', 'base address', 'displacement']]} />
          <${TB} head=${true} cols="1.3fr 1fr 1fr" rows=${[['10100110, 3 bits', 'right', 'left'], ['Logical', '00010100', '00110000'], ['Arithmetic', '11110100', '10110000'], ['Rotate', '11010100', '00110101']]} />
          ${kn(['<b>Stack</b>: the operand is implicitly on top.', '<b>Four elements</b>: opcode, source operand reference, result operand reference, next instruction reference.', '<b>3 addresses</b>: a = b + c. <b>2</b>: a = a + b. <b>1</b>: accumulator. <b>0</b>: stack.', '<b>More addresses</b>: complex, fewer instructions. <b>Fewer</b>: simple, longer program, faster fetch.'], ['الـ <b>stack</b>: الـ operand على القمة.', '<b>أربع عناصر</b>: الـ opcode والـ source والـ result والـ next instruction.', '<b>تلات عناوين</b>: {{a = b + c}}. <b>اتنين</b>: {{a = a + b}}. <b>واحد</b>: accumulator. <b>صفر</b>: stack.', '<b>عناوين أكتر</b>: تعليمات معقدة وأقل. <b>عناوين أقل</b>: بسيطة وبرنامج أطول و fetch أسرع.'])}`),
        /* ── 3. multiplication ── */
        page(html`
          ${h2('3. Unsigned multiplication (L9)', 'رقم 3: الضرب ({{L9}})')}
          ${p('In <b>all four finals</b>, 10 marks: 9 × 9 twice, 13 × 13, 9 × 11.', 'في <b>الأربع فاينالات كلهم</b> بـ 10 درجات: {{⁦9 × 9⁩}} مرتين، و {{⁦13 × 13⁩}}، و {{⁦9 × 11⁩}}.')}
          ${kn(['<b>M</b>: the multiplicand. Never changes.', '<b>Q</b>: the multiplier; at the end, the low half of the product.', '<b>A</b>: starts at 0; at the end, the high half.', '<b>C</b>: 1 bit, the carry of the adder.', '<b>Control logic</b> reads Q<sub>0</sub>: 1 orders an Add. Then it <b>always</b> orders Shift Right.', '<b>Count</b> = n, the number of bits. Product in A, Q: <b>2n</b> bits.'], ['الـ <b>M</b> فيه الـ multiplicand، وعمره ما بيتغير.', 'الـ <b>Q</b> فيه الـ multiplier، وفي الآخر النص الأقل من الناتج.', 'الـ <b>A</b> بيبدأ بصفر، وفي الآخر النص الأعلى.', 'الـ <b>C</b> عبارة عن bit واحد للـ carry.', 'الـ <b>control logic</b> بيقرا Q<sub>0</sub>: لو 1 يأمر بـ Add. وبعدها Shift Right <b>دايمًا</b>.', 'الـ <b>Count</b> هو n عدد الـ bits. والناتج في A و Q طوله <b>{{2n}}</b>.'])}
          ${watch('Some finals want three drawings: block diagram, flowchart, execution. T2 23/24 wanted only the last two. Read the line.', 'فيه فاينالات عايزة 3 حاجات: block diagram و flowchart والتنفيذ. و {{T2 23/24}} طلب آخر اتنين بس. اقرا السطر.')}`, L(3, 'Unsigned multiplication', 'رقم 3: الضرب')),
        page(html`<${Fig} name="ac-9-block" head=${t('Draw the block diagram, arrow by arrow', 'ارسم الـ block diagram سهم سهم')} />`),
        page(html`<${Fig} name="ac-9-flow" head=${t('The flowchart, running on real numbers', 'الـ flowchart شغال على أرقام')} />`),
        page(html`
          ${h2('The rows, without mistakes', 'السطور من غير غلط')}
          ${kn(['<b>Same n</b> for both numbers: up to 15 use 4 bits, up to 31 use 5.', '<b>Add row</b>: only C and A change.', '<b>Shift row</b>: 0 enters C, C enters A, A<sub>0</sub> enters Q, old Q<sub>0</sub> is lost.', 'Look at Q<sub>0</sub> of the <b>last row</b>, not at the first multiplier.', '<b>Rows</b> = 1 + n shifts + one Add for each 1 in the multiplier.'], ['<b>نفس الـ n</b> للرقمين: لحد 15 يبقى 4 bits، ولحد 31 يبقى 5.', '<b>سطر Add</b>: الـ C والـ A بس اللي بيتغيروا.', '<b>سطر Shift</b>: صفر يدخل C، والـ C تدخل A، و A<sub>0</sub> تدخل Q، و Q<sub>0</sub> القديم يضيع.', 'بص على Q<sub>0</sub> بتاع <b>آخر سطر</b> كتبته، مش أول multiplier.', '<b>عدد السطور</b>: سطر البداية، و n shifts، و Add لكل 1 في الـ multiplier.'])}
          <${OneShift} />`),
        page(html`
          ${h2('Solve it: 9 × 9', 'حلها: {{⁦9 × 9⁩}}')}
          ${fill('Summer 24/25', 'Q2 a (10); T2 23/24 Q6 (10)', t('Execution for unsigned binary multiplication of 9 by 9.', 'تنفيذ ضرب 9 في 9.'))}
          <${MulFill} m=${9} q=${9} />
          ${hand('check: 0101 0001 = 64 + 16 + 1 = 81', 'راجعها: {{⁦64 + 16 + 1 = 81⁩}}')}`),
        page(html`
          ${h2('Solve it: 13 × 13, with carries', 'حلها: {{⁦13 × 13⁩}} وفيها carry')}
          ${fill('T1 24/25', 'Question 6 (10)', t('Flowchart, block diagram and execution of 13 by 13.', 'الـ flowchart والـ block diagram وتنفيذ 13 في 13.'))}
          <${MulFill} m=${13} q=${13} />
          ${hand('C = 1 twice; the shift brings it back into A', 'الـ C بـ 1 مرتين، والـ shift بيرجعه في A', true)}`),
        page(html`
          ${h2('Solve it: 9 × 11', 'حلها: {{⁦9 × 11⁩}}')}
          ${fill('T1 23/24', 'Third question d (10)', t('Multiply 9 by 11 using the hardware implementation.', 'اضرب 9 في 11 بالـ hardware implementation.'))}
          <${MulFill} m=${9} q=${11} />
          ${hand('first number in M, second in Q: 0110 0011 = 99', 'الأول في M والتاني في Q: {{0110 0011 = 99}}')}`),
        page(html`
          ${h2('New numbers: 12 × 14', 'أرقام جديدة: {{⁦12 × 14⁩}}')}
          ${fill('', ours, t('You also decide: Add or Shift? Tap the last column.', 'إنت كمان اللي تقول: Add ولا Shift؟ دوس على آخر عمود.'))}
          <${MulFill} m=${12} q=${14} hard=${true} />
          ${hand('168 = 1010 1000', 'الناتج {{⁦168 = 1010⁩ 1000}}')}`),
        page(html`
          ${h2('L9: the rest', 'باقي {{L9}}')}
          ${kn(['<b>ALU</b> does the calculations; everything else is there to service it. In: control unit, registers. Out: registers, flags.', '<b>Sign-magnitude</b>: left bit is the sign. +18 = 00010010, −18 = 10010010. Problems: sign and magnitude in arithmetic, <b>two zeros</b>.', '<b>Subtract</b>: a − b = a + (−b), twos complement of b. Only adder and complementer needed.', '7 − 2: 0111 + 1110 = (1)0101 = 5.', '5 + 4 in 4 bits = 1001: <b>overflow</b>.', '1001.1010 = <b>9.625</b>. The slide prints 2<sup>4</sup>; it is 2<sup>3</sup> ‡.'], ['الـ <b>ALU</b> بيحسب وكله بيخدمه. الداخل: control unit و registers، والخارج: registers و flags.', 'الـ <b>sign-magnitude</b>: أول bit شمال للإشارة. {{+⁦18 = 00010010⁩}} و {{⁦−18 = 10010010⁩}}. مشاكله: الإشارة في الحساب، <b>وصفرين</b>.', '<b>الطرح</b>: {{a − b = a + (−b)}} بالـ twos complement. محتاجين adder و complementer بس.', 'مثال {{⁦7 − 2⁩}}: {{0111 + 1110 = (1)0101}} يعني 5.', 'لو {{⁦5 + 4⁩}} في 4 bits تطلع {{1001}}: ده <b>overflow</b>.', 'الرقم {{1001.1010}} هو <b>{{9.625}}</b>. السلايد كاتب 2<sup>4</sup> والصح 2<sup>3</sup> ‡.'])}`),

        /* ── 4. cache ── */
        page(html`
          ${h2('4. Cache mapping (L6)', 'رقم 4: الـ cache mapping ({{L6}})')}
          ${p('In <b>all four finals</b>: direct in detail, associative drawn, all three compared, pros and cons.', 'في <b>الأربع فاينالات</b>: الـ direct بالتفصيل، والـ associative بالرسم، والتلاتة مقارنة، والمميزات والعيوب.')}
          <${TB} head=${true} cols=".8fr 1fr 1fr 1fr" rows=${[['', 'Direct', 'Associative', 'Set-assoc.'], [t('Place', 'المكان'), t('one line', 'مكان واحد'), t('any line', 'أي line'), t('any line of one set', 'أي line في set')], [t('Rule', 'القاعدة'), 'i = j mod m', t('none', 'مفيش'), 'i = j mod n'], [t('Fields', 'الأجزاء'), 'tag, line, word', 'tag, word', 'tag, set, word'], [t('Lecture', 'المحاضرة'), '8 + 14 + 2', '22 + 2', '9 + 13 + 2'], ['Tag', 's − r', 's', 's − d'], [t('Compare', 'المقارنة'), t('one tag', 'واحد بس'), t('all tags', 'كل الـ tags'), t('k tags', 'عدد k')]]} />
          ${kn(['i = cache line or set, j = memory block, m = lines, n = sets, k = lines a set; m = n × k.', 'The lecture system: 16 MB memory (24 bits), 64 KB cache, 4-byte blocks, 2<sup>14</sup> lines.'], ['الـ i رقم الـ line أو الـ set، والـ j رقم الـ block، والـ m عدد الـ lines، والـ n عدد الـ sets، و {{m = n × k}}.', 'نظام المحاضرة: memory بـ {{16 MB}} يعني 24 bit، و cache بـ {{64 KB}}، والـ block بـ {{4 bytes}}، و 2<sup>14</sup> line.'])}`, L(4, 'Cache mapping', 'رقم 4: الـ cache')),
        page(html`
          ${h2('Draw it: direct mapping', 'ارسم: direct mapping')}
          <${Org} k=${0} />
          ${kn(['Each block maps to <b>only one</b> line: i = j mod m.', '<b>+</b> simple, inexpensive.', '<b>−</b> fixed location: two blocks of the same line used in turn give very many misses.'], ['كل block ليه line <b>واحد بس</b>: {{i = j mod m}}.', '<b>الميزة</b>: بسيط ورخيص.', '<b>العيب</b>: المكان ثابت. لو اتنين blocks على نفس الـ line واتطلبوا بالدور، الـ misses كتير جدًا.'])}`),
        page(html`
          ${h2('Draw it: associative mapping', 'ارسم: associative mapping')}
          <${Org} k=${1} />
          ${kn(['A block can load into <b>any</b> line. The address is only tag and word; the tag identifies the block.', '<b>Every</b> line’s tag is examined for a match.', '<b>+</b> flexible: free choice of line. <b>−</b> searching is expensive.'], ['الـ block ينفع في <b>أي</b> line. والعنوان tag و word بس، والـ tag بيحدد الـ block.', 'بنقارن الـ tag بتاع <b>كل</b> الـ lines.', '<b>الميزة</b>: مرونة في اختيار الـ line. <b>العيب</b>: التدوير غالي.'])}`),
        page(html`
          ${h2('Draw it: set-associative', 'ارسم: set-associative')}
          <${Org} k=${2} />
          ${kn(['The cache is divided into sets; each set has k lines.', 'Block 19 with 4 sets of 2: 19 mod 4 = <b>set 3</b>, slot 6 or 7.', 'A compromise between the other two. Alone it was <b>not asked yet</b>.'], ['الـ cache متقسمة sets، وكل set فيها k lines.', 'الـ block رقم 19 في 4 sets: {{19 mod 4 = 3}}، يعني {{set 3}} في slot رقم 6 أو 7.', 'حل وسط بين الاتنين. و<b>لسه ماجاش</b> لوحده.'])}`),
        page(html`
          ${h2('Split 16339C three ways', 'قسّم {{16339C}} بتلات طرق')}
          ${p('The lecture’s address. Type each field in hexadecimal. Group the bits from the <b>right</b>.', 'عنوان المحاضرة. اكتب كل جزء hexadecimal، وجمّع الـ bits من <b>اليمين</b>.')}
          <${Split} id="c-163" addr="16339C" />
          ${watch('The line field is 14 bits: its first hex digit has only 2 bits. So 339C becomes line <b>0CE7</b>, not 339.', 'خانة الـ line طولها 14 bit، فأول رقم hex فيها من 2 bits بس. يعني {{339C}} بتبقى {{line 0CE7}} مش 339.')}`),
        page(html`
          ${h2('Sizes from scratch', 'الأحجام من الصفر')}
          ${fill('', ours, t('Main memory 4 MB, cache 32 KB, block 8 bytes. Find the bits of each field.', 'الـ main memory بـ {{4 MB}}، والـ cache بـ {{32 KB}}، والـ block بـ {{8 bytes}}. هات عدد bits كل جزء.'))}
          <${Ask} id="c-size" rows=${[[t('Address bits', 'عدد bits العنوان'), 22, '4 MB = 2^22'], [t('Word bits', 'الـ word'), 3, '8 = 2^3'], [t('Lines in the cache', 'عدد الـ lines'), 4096, '2^15 / 2^3 = 2^12'], [t('Direct: tag bits', 'الـ tag في direct'), 7, '22 - 12 - 3'], [t('2-way: tag bits', 'الـ tag في 2-way'), 8, '2^11 sets: 22 - 11 - 3'], [t('Associative: tag bits', 'الـ tag في associative'), 19, '22 - 3']]} />`),
        page(html`
          ${h2('Hit or miss?', 'موجود ولا لأ؟ (hit / miss)')}
          ${p('Eight lines, empty at the start. H = hit, M = miss, replacement LRU. The list is ours.', 'تمن lines فاضيين في الأول. H يعني hit و M يعني miss، والاستبدال LRU. القايمة من عندنا.')}
          <${Hits} id="c-hit" seq=${[2, 10, 2, 10, 18, 2]} />
          ${brain('b-hit', 'Why does direct get no hit at all?', 'ليه الـ direct مطلعش ولا hit؟', '2, 10 and 18 all give line 2 (mod 8). They push each other out every time. This is the disadvantage the exam wants.', 'لأن 2 و 10 و 18 كلهم {{line 2}}، فكل واحد بيطرد التاني. هو ده العيب اللي الامتحان عايزه.')}`),
        page(html`
          ${h2('L6: the rest, not asked alone yet', 'باقي {{L6}}: لسه ماجاش لوحده')}
          ${kn(['<b>Read</b>: receive RA; in cache? Yes: fetch and deliver. No: access main memory, allocate a line, then <b>load the block and deliver the word in parallel</b>.', '<b>Down the hierarchy</b>: cost per bit falls, capacity rises, access time rises, frequency of access falls.', '<b>Replacement</b>: LRU, FIFO, fewest hits, random. Direct has no choice.', '3, 7, 3, 11, 3 in one 2-way set: LRU 2 hits, FIFO 1.', '<b>Write through</b>: both places, lots of traffic. <b>Write back</b>: cache only, update bit; memory at replacement.', '<b>Logical cache</b>: before the MMU, virtual addresses. <b>Physical</b>: after it.'],
            ['<b>القراية</b>: استلم RA. موجود؟ سلّم. مش موجود؟ روح للـ main memory، وخصص line، وبعدها <b>حمّل الـ block وسلّم الـ word مع بعض</b>.', '<b>وانت نازل في الهرم</b>: التكلفة تقل، والسعة والوقت يزيدوا، وعدد مرات الوصول يقل.', '<b>الاستبدال</b>: LRU أو FIFO أو fewest hits أو random. والـ direct مالوش اختيار.', 'مثال {{3, 7, 3, 11, 3}} في set واحدة 2-way: الـ LRU بيطلع 2 hits، والـ FIFO واحد.', 'الـ <b>write through</b> في المكانين وزحمة. والـ <b>write back</b> في الـ cache بس، و update bit، والـ memory وقت الاستبدال.', 'الـ <b>logical cache</b> قبل الـ MMU، والـ <b>physical</b> بعده.'])}
          ${watch('Slide slip ‡: blocks in main memory = 2<sup>s</sup>, not 2<sup>d</sup>.', 'غلطة في السلايد ‡: عدد الـ blocks في الـ main memory هو 2<sup>s</sup> مش 2<sup>d</sup>.')}`),

        /* ── 5. disks ── */
        page(html`
          ${h2('5. CAV against CLV (L7)', 'رقم 5: الـ CAV والـ CLV ({{L7}})')}
          <${TB} head=${true} cols=".9fr 1.2fr 1.2fr" rows=${A ? [['', 'CAV', 'CLV'], ['الاسم', 'constant angular velocity', 'constant linear velocity'], ['السرعة', 'واحدة دايمًا', 'أبطأ ناحية الحافة'], ['سعة الـ track', 'زي بعض', 'بتزيد لبره'], ['الـ delay', 'ثابت', 'بيزيد لبره'], ['المساحة', 'ضايعة بره', 'مستغلة'], ['الوصول', 'سهل', 'أصعب'], ['الـ circuits', 'أبسط', 'أعقد']] : [['', 'CAV', 'CLV'], ['Name', 'constant angular velocity', 'constant linear velocity'], ['Rotation', 'always one speed', 'slower near the outer edge'], ['Track capacity', 'same', 'increases outward'], ['Rotational delay', 'same', 'increases outward'], ['Space', 'wasted on outer tracks', 'used'], ['Addressing', 'easy: track, then sector', 'harder'], ['Circuitry', 'simpler', 'more complex']]} />
          ${ex(t('The drawings', 'الرسمتين'), A ? ['الـ CAV: دواير حوالين بعض وخطوط من المركز، زي قطع البيتزا.', 'الـ CLV: قطاعات بنفس الطول، وعددها أكتر بره.'] : ['CAV: concentric tracks, pie-shaped sectors.', 'CLV: sectors of one length, more of them outside.'], true)}`, L(5, 'Disks and RAID', 'رقم 5: الأقراص والـ RAID')),
        page(html`
          ${h2('RAID: prepare 0, 1 and 5', 'الـ RAID: جهّز 0 و 1 و 5')}
          ${p('<b>Describe three types</b>: 10 marks, twice. RAID = Redundant Arrays of Independent Disks: a set of physical disks seen by the O/S as a single logical drive, with the data distributed.', '<b>اشرح تلات أنواع</b>: جت مرتين بـ 10. الـ RAID كذا قرص حقيقي، والـ O/S شايفهم logical drive واحد، والبيانات متوزعة.')}
          <${Raid} l=${0} rows=${4} />
          ${kn(['<b>RAID 0</b>, striping, N disks: strips in round robin. Fast: many requests, or one long one, in parallel. <b>No redundancy</b>: one failure loses data.'], ['الـ <b>{{RAID 0}}</b>، striping على N أقراص: الـ strips بالدور. سريع لأن الأقراص بتشتغل مع بعض. <b>مفيش redundancy</b>: لو قرص وقع البيانات ضاعت.'])}
          <${Raid} l=${1} rows=${3} />
          ${kn(['<b>RAID 1</b>, mirroring, 2N disks: read from either, write to both. Recovery is simple. Expensive.'], ['الـ <b>{{RAID 1}}</b>، mirroring بـ {{2N}} قرص: اقرا من أي نسخة، واكتب في الاتنين. الاسترجاع سهل، بس غالي.'])}`),
        page(html`
          ${h2('RAID 5, and its neighbours', 'الـ {{RAID 5}} وجيرانه')}
          <${Raid} l=${5} rows=${5} />
          ${kn(['<b>RAID 5</b>, N + 1: like RAID 4, but the parity is <b>striped across all disks</b>. No parity-disk bottleneck.', '<b>RAID 4</b>, N + 1: block parity on one disk, which is the bottleneck.', '<b>RAID 6</b>, N + 2: two parities. Three disks must fail before data is lost. Write penalty.', '<b>RAID 3</b>, N + 1: bit-interleaved, one parity disk, very high transfer rate.', '<b>RAID 2</b>, N + m: Hamming code. Not used.'], ['الـ <b>{{RAID 5}}</b> بـ {{N + 1}}: زي {{RAID 4}} بس الـ parity <b>متوزعة على كل الأقراص</b>، فمفيش زحمة على قرص واحد.', 'الـ <b>{{RAID 4}}</b> بـ {{N + 1}}: block parity على قرص واحد، وهو ده الـ bottleneck.', 'الـ <b>{{RAID 6}}</b> بـ {{N + 2}}: اتنين parity. لازم 3 أقراص يقعوا عشان البيانات تضيع، والكتابة أبطأ.', 'الـ <b>{{RAID 3}}</b> بـ {{N + 1}}: bit-interleaved وقرص parity واحد وسرعة نقل عالية جدًا.', 'الـ <b>{{RAID 2}}</b> بـ {{N + m}}: بالـ Hamming code ومش مستخدم.'])}
          ${hand('2, 3: parallel access. 4, 5, 6: independent', 'مستوى 2 و 3: parallel. و 4 و 5 و 6: independent')}`),
        page(html`
          ${h2('Parity with a pencil', 'الـ parity بالقلم')}
          <${Prob} id="q-par" tabs=${[
            Rq('Lost disk', 'L7', 'X0 = 1010, X1 = 0110, X2 = 1100, X3 = 0011. Find the parity X4. Then disk 2 fails: get it back.', [st('XOR all the data disks.', 'اعمل XOR لكل أقراص البيانات.', 'X4 = 1010 ⊕ 0110 ⊕ 1100 ⊕ 0011 = 0011'), st('The lost disk is the XOR of all the others.', 'القرص الضايع هو XOR لكل الباقيين.', 'X2 = 1010 ⊕ 0110 ⊕ 0011 ⊕ 0011 = 1100')]),
            Rq('Small write', 'L7', 'Parity X4 = 0011. X1 changes from 0110 to 1111. New parity?', [st('Old parity, old data, new data.', 'الـ parity القديمة والبيانات القديمة والجديدة.', "X4' = X4 ⊕ X1 ⊕ X1'<br>= 0011 ⊕ 0110 ⊕ 1111 = 1010"), st('So a write also has to update the parity: old data and old parity are read first.', 'يعني كل كتابة لازم تحدّث الـ parity كمان، فبنقرا القديم الأول.')]),
            { n: t('Ours', 'من عندنا'), from: ours, q: 'X0 = 0101, X1 = 1110, X3 = 1001 and parity X4 = 0111. Disk 2 is lost.', s: [st('XOR everything that is left.', 'اعمل XOR لكل اللي فاضل.', 'X2 = 0101 ⊕ 1110 ⊕ 1001 ⊕ 0111 = 0101'), st('Check: all four data values XOR to 0111.', 'اتأكد إن الأربعة بيطلعوا {{0111}}.', '0101 ⊕ 1110 ⊕ 0101 ⊕ 1001 = 0111')] }]} />`),
        page(html`
          ${h2('L7: the rest', 'باقي {{L7}}')}
          ${kn(['<b>Access time</b> = seek + rotational + transfer (summer paper: all of them). 9 + 4 + 0.5 = 13.5 ms. <b>Latency</b> = seek + rotational = 13.', '<b>Glass and ceramic substrate</b>: uniform surface (reliability), fewer defects (fewer errors), stiffer, resists shock and damage.', '<b>Head</b> stationary, <b>platter</b> rotates. <b>Track</b> ring, <b>sector</b> minimum block, <b>cylinder</b> aligned tracks.', '<b>Parallel access</b>: all disks take part in every request. <b>Independent</b>: each disk works alone, separate requests at once.', '<b>CD-ROM</b> 650 MB; <b>DVD</b> up to 17 GB double-sided; <b>Blu-ray</b> 25 GB a layer, 405 nm.', '<b>R</b> writes once, <b>RW</b> many times.', '<b>Tape</b>: serial, slow, very cheap: backup and archive.'],
            ['الـ <b>access time</b> هو seek و rotational و transfer (في الصيفي: كلهم): {{⁦9 + 4 + 0.5 = 13.5⁩ ms}}. والـ <b>latency</b> أول اتنين بس: 13.', 'الـ <b>substrate</b> الـ glass and ceramic: سطح متساوي، وعيوب أقل، وأصلب، وبيستحمل الصدمات.', 'الـ <b>head</b> ثابت والـ <b>platter</b> بيلف. الـ <b>track</b> حلقة، والـ <b>sector</b> أصغر block، والـ <b>cylinder</b> الـ tracks المتحاذية.', 'الـ <b>parallel access</b>: كل الأقراص في كل طلب. والـ <b>independent</b>: كل قرص لوحده وطلبات مختلفة مع بعض.', 'الـ <b>CD-ROM</b> حوالي {{650 MB}}، والـ <b>DVD</b> لحد {{17 GB}}، والـ <b>Blu-ray</b> بـ {{25 GB}} للطبقة.', 'حرف <b>R</b> مرة واحدة، و <b>RW</b> كذا مرة.', 'الـ <b>tape</b>: بالترتيب وبطيء ورخيص جدًا، للـ backup والـ archive.'])}`),

        /* ── 6. I/O ── */
        page(html`
          ${h2('6. Three I/O techniques (L8)', 'رقم 6: تلات طرق للـ I/O ({{L8}})')}
          <${TB} head=${true} cols=".95fr 1fr 1fr 1fr" rows=${A ? [['', 'Programmed', 'Interrupt', 'DMA'], ['مين بينقل', 'الـ CPU', 'الـ CPU', 'الـ DMA'], ['الـ CPU مستني؟', 'أيوه', 'لأ', 'لأ'], ['مين بيسأل', 'الـ CPU يكرر', 'الـ module يقاطع', 'مرة واحدة'], ['أوامر لـ 8 كلمات', '8', '8', '1'], ['الـ interrupts لـ 8 كلمات', '0', '8', '1']] : [['', 'Programmed', 'Interrupt', 'DMA'], ['Who moves data', 'CPU', 'CPU', 'DMA controller'], ['CPU waits?', 'yes', 'no', 'no'], ['Ready?', 'CPU keeps checking', 'module interrupts', 'one interrupt'], ['8 words: commands', '8', '8', '1'], ['8 words: interrupts', '0', '8', '1']]} />
          ${kn(['<b>T1 24/25</b>: draw and describe interrupt-driven input.', '<b>T2 23/24</b>: list the three, describe programmed I/O.', '<b>T1 23/24</b>: describe all three.', '<b>Summer</b>: why not connect peripherals directly?'], ['في <b>{{T1 24/25}}</b>: ارسم واشرح interrupt-driven input.', 'في <b>{{T2 23/24}}</b>: اذكر التلاتة واشرح programmed.', 'في <b>{{T1 23/24}}</b>: اشرح التلاتة.', 'في <b>الصيفي</b>: ليه مش بنوصل الأجهزة على طول؟'])}`, L(6, 'I/O techniques', 'رقم 6: الـ I/O')),
        page(html`
          ${h2('(a) Programmed I/O', 'الرسمة a: ‏programmed I/O')}
          <${IoFlow} k=${0} />
          ${p('The CPU keeps checking status until the module is ready. It wastes CPU time.', 'الـ CPU بيفضل يسأل عن الـ status لحد ما الـ module يجهز. وقت الـ CPU ضايع.')}`),
        page(html`
          ${h2('(b) Interrupt-driven I/O', 'الرسمة b: ‏interrupt-driven I/O')}
          <${IoFlow} k=${1} />
          ${p('No wait: other work until the interrupt. Still one command and one interrupt for <b>every word</b>.', 'مفيش انتظار: بيعمل شغل تاني لحد الـ interrupt. بس لسه أمر و interrupt <b>لكل كلمة</b>.')}`),
        page(html`
          ${h2('(c) DMA', 'الرسمة c: الـ DMA')}
          <${IoFlow} k=${2} />
          ${kn(['The CPU tells the controller <b>four things</b>: read or write, device address, starting address of the memory block, amount of data.', 'It carries on. The DMA controller moves the whole block and interrupts <b>when finished</b>.', 'One command for the whole block, but it needs an additional module on the bus.'], ['الـ CPU بيقول للـ controller <b>أربع حاجات</b>: read ولا write، وعنوان الجهاز، وعنوان بداية الـ block في الـ memory، والكمية.', 'بعدها يكمل شغله. والـ DMA ينقل الـ block كله، ويقاطع <b>لما يخلص</b>.', 'أمر واحد للـ block كله، بس محتاج module زيادة على الـ bus.'])}
          ${hand('no “Done?” box here: one command moves all', 'مفيش مربع Done هنا: أمر واحد لكله')}`),
        page(html`
          ${h2('Write it: two short answers', 'اكتبها: إجابتين قصيرين')}
          <${Prob} id="q-io" tabs=${[
            Fq('Why modules?', 'Summer 24/25', 'Question 2 c (5)', 'Why not connect peripherals directly to the system bus?', [st('A wide variety of peripherals with <b>various methods of operation</b>.', 'أجهزة كتير و<b>طرق تشغيل مختلفة</b>.'), st('They deliver <b>different amounts of data</b>, at different speeds.', 'بتنقل <b>كميات مختلفة</b> وبسرعات مختلفة.'), st('All are <b>slower</b> than the CPU and RAM.', 'كلها <b>أبطأ</b> من الـ CPU والـ RAM.'), st('They use <b>different data formats</b> and word lengths.', 'بتستخدم <b>formats</b> و word lengths مختلفة.'), st('So we need <b>I/O modules</b> between them and the bus.', 'عشان كده لازم <b>I/O modules</b> في النص.')]),
            Fq('Programmed', 'T2 23/24', 'Question 5 (10)', 'List three techniques for I/O. Describe programmed I/O.', [st('<b>List</b>: programmed, interrupt-driven, direct memory access (DMA).', '<b>التلاتة</b>: programmed و interrupt-driven و DMA.'), st('The CPU has direct control: sensing status, read/write commands, transferring data.', 'الـ CPU متحكم في كله: الـ status والأوامر والنقل.'), st('It <b>waits</b> for the module to complete, checking status again and again.', 'بيفضل <b>مستني</b> ويسأل عن الـ status.'), st('It reads the word, writes it to memory, and repeats until done.', 'يقرا الـ word ويكتبها في الـ memory ويكرر.'), st('<b>Drawback</b>: wastes CPU time. Draw flowchart (a).', '<b>العيب</b>: وقت الـ CPU ضايع. وارسم الـ flowchart.')])]} />`),
        page(html`
          ${h2('L8: the rest, not asked yet', 'باقي {{L8}}: لسه ماجاش')}
          ${kn(['<b>I/O module functions</b>: control and timing, processor communication, device communication, data buffering, error detection.', '<b>Control steps</b>: CPU checks status; status returned; if ready, CPU requests; module gets the data; module sends it.', '<b>Devices</b>: human readable, machine readable, communication.', '<b>Device parts</b>: data, control, status signals; control logic; transducer; buffer.', '<b>DMA configurations</b>: detached uses the bus <b>twice</b> a word; integrated or separate I/O bus, <b>once</b>.', '100 words: 200, 100, 100 bus uses.'],
            ['<b>وظايف الـ I/O module</b>: control and timing، و processor communication، و device communication، و data buffering، و error detection.', '<b>الخطوات</b>: الـ CPU يسأل، والـ status ترجع، ولو جاهز يطلب، والـ module يجيب البيانات، ويبعتها.', '<b>الأجهزة</b>: human readable و machine readable و communication.', '<b>أجزاء الجهاز</b>: الـ data والـ control والـ status، و control logic، و transducer، و buffer.', '<b>أشكال الـ DMA</b>: الـ detached بيستخدم الـ bus <b>مرتين</b> للكلمة، والـ integrated أو separate I/O bus <b>مرة</b>.', 'لو 100 كلمة: {{200, 100, 100}} مرة.'])}
          ${brain('b-dma', 'Why twice for the detached one?', 'ليه الـ detached مرتين؟', 'Device to DMA is one bus use, DMA to memory is another.', 'من الجهاز للـ DMA مرة، ومن الـ DMA للـ memory مرة.')}`),

        /* ── 7. IAS ── */
        page(html`
          ${h2('7. The IAS flowchart (L2)', 'رقم 7: ‏flowchart الـ IAS ({{L2}})')}
          <${IasFetch} />
          ${p('One 40-bit word = two instructions, so most of the chart asks one thing: <b>which half do I need?</b> PC + 1 only when the <b>right</b> half is taken.', 'الكلمة 40 bit فيها تعليمتين، فالرسمة كلها بتسأل: <b>عايز أنهي نص؟</b> والـ PC بيزيد بس لما ناخد النص <b>اليمين</b>.')}`, L(7, 'The IAS machine', 'رقم 7: الـ IAS')),
        page(html`
          ${h2('The execute half', 'نص الـ execute')}
          <${TB} head=${true} cols="1.35fr 1.4fr" rows=${[[t('Decoded instruction', 'التعليمة'), t('Write in the box', 'اكتب في المربع')], ['AC ← M(X)', 'MBR ← M(MAR)<br>AC ← MBR'], ['Go to M(X, 0:19)', 'PC ← MAR'], ['If AC > 0 then<br>go to M(X, 0:19)', 'Is AC > 0?<br>Yes: PC ← MAR'], ['AC ← AC + M(X)', 'MBR ← M(MAR)<br>AC ← AC + MBR']]} />
          ${p('Then an arrow back to Start. M(X) = contents of location X; (0:19) = bits 0 to 19.', 'وبعدها سهم يرجع للبداية. و {{M(X)}} محتويات المكان X، و {{(0:19)}} يعني الـ bits من 0 لـ 19.')}
          ${ex(t('Description, if they ask for it', 'الوصف لو مطلوب'), A ? ['التعليمة بتيجي من الـ IBR، أو من الـ memory عن طريق PC و MAR و MBR. الـ opcode يروح الـ IR والعنوان للـ MAR. وبعدها الـ control يفسر الـ opcode وينفذ.'] : ['The instruction comes from the IBR, or from memory by PC, MAR, MBR. Opcode goes to IR, address to MAR. Then the control circuitry interprets the opcode and executes.'], true)}`),
        page(html`
          ${h2('IAS registers, word for word', 'الـ registers بالنص')}
          <${Recall} id="w-reg" items=${[['MBR', 'contains a word to be stored in memory or sent to the I/O unit, or receives a word from them'], ['MAR', 'the address in memory of the word to be written from or read into the MBR'], ['IR', 'the 8-bit opcode instruction being executed'], ['IBR', 'temporarily holds the right-hand instruction from a word in memory'], ['PC', 'the address of the next instruction pair to be fetched from memory'], ['AC, MQ', 'temporarily hold operands and results of ALU operations']]} />
          ${hand('asked: IR and AC (A), MBR and PC (B)', 'جم: {{IR, AC}} في A و {{MBR, PC}} في B')}`),
        page(html`
          ${h2('L2: components, tubes, transistors', 'باقي {{L2}}: المكونات والأجيال')}
          ${kn(['<b>Four main components</b> (T2 23/24): main memory (data and instructions), ALU (binary data), control unit (interprets and executes instructions), I/O equipment operated by the control unit.'], ['<b>الأربع مكونات</b> (جت في {{T2 23/24}}): الـ main memory للبيانات والتعليمات، والـ ALU، والـ control unit بيفسر وينفذ التعليمات، والـ I/O equipment.'])}
          <${TB} head=${true} cols="1fr 1fr" rows=${A ? [['Vacuum tubes', 'Transistors'], ['كبيرة وتقيلة', 'أصغر'], ['أغلى', 'أرخص'], ['حرارة وكهربا كتير', 'حرارة أقل'], ['لمبة زجاج مفرغة', 'من silicon (solid state)'], ['الجيل الأول 1946 لـ 1957', 'الجيل التاني 1958 لـ 1964']] : [['Vacuum tubes', 'Transistors'], ['large, heavy', 'smaller'], ['more expensive', 'cheaper'], ['much heat and power', 'less heat dissipation'], ['glass tube with a vacuum', 'solid state, silicon; Bell Labs 1947'], ['1st generation, 1946 to 1957', '2nd generation, 1958 to 1964']]} />
          ${kn(['<b>IAS</b>: 1000 words of 40 bits; opcode 8, address 12. (In L3: 4 + 12.)', '<b>ENIAC</b>: 18,000 tubes, 30 tons, 15,000 sq ft, 140 KW, 5,000 additions a second.', '<b>Pipelining</b>: work on several instructions at once.'], ['الـ <b>IAS</b>: {{1000 words}} كل واحدة 40 bit، والـ opcode بـ 8 والعنوان بـ 12. وفي {{L3}}: {{4 + 12}}.', 'الـ <b>ENIAC</b>: {{18,000}} لمبة، و 30 طن، و {{15,000}} قدم مربع، و {{140 KW}}، و {{5,000}} جمعة في الثانية.', 'الـ <b>pipelining</b>: كذا تعليمة شغالين مع بعض.'])}`),
        /* ── 8. internal memory ── */
        page(html`
          ${h2('8. DRAM against SRAM (L5)', 'رقم 8: الـ DRAM والـ SRAM ({{L5}})')}
          <${TB} head=${true} cols="1fr 1fr" rows=${[['Dynamic RAM', 'Static RAM'], ['charge in capacitors', 'on/off switches'], ['charges leak', 'no charges to leak'], ['refresh even when powered', 'no refresh when powered'], ['simpler construction', 'more complex'], ['smaller per bit', 'larger per bit'], ['less expensive', 'more expensive'], ['refresh circuits', 'no refresh circuits'], ['slower', 'faster'], ['main memory', 'cache'], ['essentially analogue', 'digital, flip-flops']]} />
          ${ex(t('Asked in three of the four finals, 5 marks', 'جت في 3 من 4 فاينالات بـ 5 درجات'), A ? ['خمس صفوف كويسين يكفوا، وزود إن <b>الاتنين volatile</b>: محتاجين كهربا.'] : ['Five good rows are enough. Add: <b>both are volatile</b>, both need power.'], true)}`, L(8, 'DRAM, SRAM, ROM', 'رقم 8: الـ DRAM والـ ROM')),
        page(html`
          ${h2('The ROM family', 'عيلة الـ ROM')}
          <${TB} head=${true} cols=".95fr 1.1fr 1.35fr" rows=${[['Type', t('Written', 'الكتابة'), t('Erased', 'المسح')], ['ROM', 'masks', t('not possible', 'مستحيل')], ['PROM', t('electrically, once', 'كهربا، مرة واحدة'), t('not possible', 'مستحيل')], ['EPROM', 'electrically', t('UV light, chip-level', 'بالـ UV، الـ chip كلها')], ['EEPROM', 'electrically', t('electrically, byte-level', 'كهربا، byte byte')], ['Flash', 'electrically', t('electrically, block-level', 'كهربا، block block')]]} />
          ${kn(['ROM, PROM: <b>read-only</b>. The other three: <b>read-mostly</b>. All are <b>nonvolatile</b>.', '<b>ROM</b>: during manufacture, very expensive for small runs. <b>PROM</b>: special equipment to program.', '<b>EEPROM</b>: no need to erase prior contents; write much longer than read.', 'Flash: <b>block-level</b>, as in the table. (One slide says whole memory ‡.)'], ['الـ ROM والـ PROM: <b>read-only</b>. والتلاتة الباقيين: <b>read-mostly</b>. وكلهم <b>nonvolatile</b>.', 'الـ <b>ROM</b> بتتكتب في المصنع وغالية للكميات القليلة. والـ <b>PROM</b> عايزة جهاز مخصوص.', 'الـ <b>EEPROM</b>: مش لازم تمسح القديم، والكتابة أبطأ بكتير من القراية.', 'الـ flash: <b>block-level</b> زي الجدول. وسلايد كاتب كلها ‡.'])}`),
        page(html`
          ${h2('Which memory am I?', 'أنا أنهي memory؟')}
          <${Match} id="m-rom" left=${A ? ['بتتمسح بالـ UV', 'بتتكتب بالـ masks', 'مرة واحدة بالكهربا', 'بتتمسح block block', 'محتاجة refresh', 'بتعمل الـ cache'] : ['Erased by UV light', 'Written with masks', 'Electrically, only once', 'Erased block by block', 'Needs refresh circuits', 'Builds the cache']} right=${['Flash', 'SRAM', 'EPROM', 'DRAM', 'ROM', 'PROM']} answer=${[2, 4, 5, 0, 3, 1]} />
          ${kn(['<b>Not asked yet</b>: DDR sends data <b>twice</b> per clock, on rising and falling edge.', '<b>Cycle time</b> = access time + recovery. K banks: rate × K.', '<b>Hard failure</b>: permanent. <b>Soft error</b>: random.'], ['<b>لسه ماجاش</b>: الـ DDR بيبعت <b>مرتين</b> في الـ clock.', 'الـ <b>cycle time</b> هو access وفوقه recovery. و K banks بيضربوا السرعة في K.', 'الـ <b>hard failure</b> دايم، والـ <b>soft error</b> عشوائي ومش بيكسر حاجة.'])}`),

        /* ── 9. definitions, labs ── */
        page(html`
          ${h2('9. The definitions of L1', 'رقم 9: تعريفات {{L1}}')}
          <${Recall} id="w-def" items=${[['Architecture', 'those attributes of a system visible to the programmer; direct impact on the logical execution of a program'], ['Organization', 'the operational units and their interconnections that realize the architectural specifications'], ['Structure', 'the way in which components relate to each other'], ['Function', 'the operation of each individual component as part of the structure'], ['Short-term storage', 'the data being worked on at any given moment'], ['Long-term storage', 'files of data stored on the computer for subsequent retrieval and update']]} />`, L(9, 'Definitions and labs', 'رقم 9: التعريفات واللابات')),
        page(html`
          ${h2('Two more pairs', 'كمان جوزين')}
          <${TB} head=${true} cols="1fr 1fr" rows=${A ? [['I/O', 'Data communications'], ['جهاز متوصل على طول بالكمبيوتر', 'نقل لمسافات أطول'], ['اسمه peripheral', 'من أو لـ remote device'], ['مثال: keyboard', 'مثال: سيرفر بعيد']] : [['I/O', 'Data communications'], ['device directly connected to the computer', 'data moved over longer distances'], ['called a peripheral', 'to or from a remote device'], ['e.g. keyboard', 'e.g. a distant server']]} />
          <${Sort} id="s-ao" bins=${[['Arch', 'Architecture'], ['Org', 'Organization']]} items=${[['Instruction set', 0], ['Control signals', 1], ['Number of bits for data', 0], ['Memory technology', 1], ['I/O mechanisms', 0], ['Interfaces with peripherals', 1]]} />`),
        page(html`
          ${h2('L1 and the labs', 'محاضرة {{L1}} واللابات')}
          ${kn(['<b>Four functions</b>: data processing, storage, movement, control.', '<b>Computer</b>: CPU, main memory, I/O, system interconnection. <b>CPU</b>: control unit, ALU, registers, CPU interconnection.'], ['<b>أربع functions</b>: data processing و storage و movement و control.', '<b>الكمبيوتر</b>: CPU و main memory و I/O و system interconnection. <b>والـ CPU</b>: control unit و ALU و registers و CPU interconnection.'])}
          ${ex(t('Labs (L10): in none of our six papers', 'اللابات ({{L10}}): ولا مرة في الست امتحانات'), A ? ['<b>كود 16 bit</b>: لو bits 14 لـ 12 مش 111 يبقى memory reference، و bit 15 بيقول direct أو indirect. ولو 111: صفر register، وواحد I/O.', '<b>الـ Flynn</b>: SISD و SIMD و MISD و MIMD (shared أو distributed).', '<b>الـ signed magnitude</b> بـ 8 bits: {{+66 = 01000010}} و {{⁦−122 = 11111010⁩}}، و {{−201}} بره المدى.', '<b>الـ Emu8086</b>: الناتج في أول operand. و {{DIV BX}}: الـ quotient في AX والباقي في DX، وابدأ بـ {{MOV DX,0}} ‡.', '<b>الـ full adder</b>: الـ {{Carry = B.Cin + A.B + A.Cin}}.'] : ['<b>16-bit code</b>: bits 14 to 12 not 111 = memory reference, bit 15 = direct or indirect. 111: bit 15 = 0 register, 1 I/O.', '<b>Flynn</b>: SISD, SIMD, MISD, MIMD (shared or distributed).', '<b>Signed magnitude</b>, 8 bits: +66 = 01000010, −122 = 11111010, −201 is out of range.', '<b>Emu8086</b>: result in the first operand. DIV BX: quotient AX, remainder DX; MOV DX,0 first ‡.', '<b>Full adder</b>: Carry = B.Cin + A.B + A.Cin.'])}`),
        /* ── showdowns ── */
        page(html`
          <${Fireside} sub=${t('Tonight: Indirect and Register Indirect', 'الليلة: الـ indirect والـ register indirect')} />
          <${Chat} names=${['Indirect', 'Reg. indirect']} lines=${(A ? [[0, 'إحنا الاتنين pointers. إيه الفرق يعني؟'], [1, 'الـ pointer بتاعي في <b>register</b>. وبتاعك في الـ memory.'], [0, 'ومالها الـ memory؟'], [1, 'إنت بتزورها مرتين، وأنا <b>مرة واحدة</b>.'], [0, 'بس أنا ممكن أبقى متداخل: {{EA = (((A)))}}.'], [1, 'وتبقى أبطأ أكتر. وفي الرسمة أنا محتاج مربعين: Registers و Memory.'], [0, 'والـ address space؟'], [1, 'كبير عندنا إحنا الاتنين: 2<sup>n</sup>.']] : [[0, 'We are both pointers. What is the difference?'], [1, 'My pointer is in a <b>register</b>. Yours is in memory.'], [0, 'What is wrong with memory?'], [1, 'You visit it twice. I visit it <b>once</b>.'], [0, 'But I can be nested: EA = (((A))).'], [1, 'And slower each time. In the drawing I need two boxes: Registers and Memory.'], [0, 'And the address space?'], [1, 'Large for both of us: 2<sup>n</sup>.']]).map(x => [x[0], fm(x[1])])} />`, t('Side by side', 'جنب بعض')),
        page(html`
          <${Interview} title=${t('The Interrupt', 'الـ Interrupt')} sub=${t('One idea, two lectures (our interview)', 'فكرة واحدة في محاضرتين (المقابلة من عندنا)')} lines=${(A ? [['إحنا', 'بتظهر في {{L3}} وفي {{L8}}. إنت نفس الشخص؟'], ['هو', 'أيوه. في {{L3}} أنا <b>فحص</b> في آخر كل instruction cycle.'], ['إحنا', 'وفي {{L8}}؟'], ['هو', 'بريّح الـ CPU: يبعت الأمر ويمشي، وأنا أناديه لما الـ module يجهز.'], ['إحنا', 'بتوقّفه في نص التعليمة؟'], ['هو', '<b>لأ</b>. بيخلصها، ويحفظ الـ context، وبعدها يجيلي.'], ['إحنا', 'والـ DMA؟'], ['هو', 'زبون هادي: بيناديني <b>مرة واحدة</b> لكل block.']] : [['We', 'You appear in L3 and in L8. Are you the same?'], ['It', 'Yes. In L3 I am a <b>check</b> at the end of each instruction cycle.'], ['We', 'And in L8?'], ['It', 'I free the CPU: it sends the command and leaves, and I call it when the module is ready.'], ['We', 'Do you stop it in the middle of an instruction?'], ['It', '<b>No</b>. It finishes, saves its context, then comes to me.'], ['We', 'And DMA?'], ['It', 'A quiet customer: it calls me <b>once</b> for a whole block.']]).map(x => [x[0], fm(x[1])])} />`),
        page(html`
          ${h2('Who am I?', 'أنا مين؟')}
          <${Match} id="m-who" left=${A ? ['بشاور على التعليمة الجاية', 'بقول أنهي block في الـ line', 'بستنى الـ sector يوصل', 'بدخل على الـ A مع الـ shift', 'بنقل block من غير الـ CPU', 'الـ operand جوه التعليمة'] : ['I point to the next instruction', 'I say which block is in the line', 'I wait for the sector to arrive', 'I move into A at the shift', 'I move a block without the CPU', 'My operand is in the instruction']} right=${['C', 'DMA', 'PC', 'Immediate', 'Tag', 'Rotational delay']} answer=${[2, 4, 5, 0, 1, 3]} />
          ${hand('six lectures, one page', 'ست محاضرات في صفحة')}`),

        /* ── traps ── */
        page(html`
          ${h2('The usual traps: numbers', 'الفخاخ المعتادة: الأرقام')}
          ${kn(['Adding in decimal: 000C + 0005 is <b>0011</b>.', 'Copying the model answer from memory: check <b>which address</b> is loaded, added, stored.', 'Clearing AC after a store. It stays.', 'Shifting without C: in 13 × 13 the lost carry ruins the answer.', 'Looking at the old Q<sub>0</sub> instead of the last row.', 'Cutting an address into hex digits: 14 and 9 bits do not end on a digit.', 'Product in 2n bits: 9 × 9 is <b>0101 0001</b>, eight bits.'],
            ['تجمع عشري: {{000C + 0005}} هي <b>{{0011}}</b>.', 'تكتب نموذج حافظه: شوف <b>أنهي عنوان</b> في الـ load والـ add والـ store.', 'تفضّي الـ AC بعد store. هو بيفضل.', 'تعمل shift من غير الـ C: في {{⁦13 × 13⁩}} الناتج كله هيبوظ.', 'تبص على Q<sub>0</sub> القديم بدل آخر سطر.', 'تقسّم العنوان بأرقام الـ hex: الـ 14 والـ 9 bits مش بيقفوا على رقم كامل.', 'الناتج في {{2n}} bits: يعني {{⁦9 × 9⁩}} هي <b>{{0101 0001}}</b>، تمن bits.'])}`, t('Traps', 'الفخاخ')),
        page(html`
          ${h2('The usual traps: words', 'الفخاخ المعتادة: الكلام')}
          ${kn(['Architecture = <b>visible</b> to the programmer. Organization = operational units.', 'Short-term = being worked on. Files = <b>long-term</b>.', 'Register indirect <b>does</b> read memory, once. Register does not.', 'Indirect is <b>not</b> a single memory reference.', 'Static RAM: <b>no</b> refresh. It is still volatile.', 'CAV wastes the <b>outer</b> tracks. CLV turns <b>slower</b> outside.', 'RAID 0 has no redundancy at all.', '“Draw <b>and</b> describe”: half the mark is the drawing, half the words (our guess).'],
            ['الـ architecture <b>visible</b> للـ programmer. والـ organization هي الـ operational units.', 'الـ short-term للي شغالين عليه. والملفات <b>long-term</b>.', 'الـ register indirect <b>بيقرا</b> memory مرة. أما register فلأ.', 'الـ indirect <b>مش</b> single memory reference.', 'الـ static RAM <b>مش</b> محتاجة refresh. بس برضه volatile.', 'الـ CAV بيضيّع الـ tracks <b>اللي بره</b>. والـ CLV بيلف <b>أبطأ</b> بره.', 'الـ {{RAID 0}} مفيهوش redundancy خالص.', 'لو قال <b>{{draw and describe}}</b>: نص الدرجة للرسمة ونصها للكلام (تخمين من عندنا).'])}`),

        /* ── exam corner ── */
        page(html`
          ${h2('Exam corner: summer paper, 1', 'ركن الامتحان: الصيفي 1')}
          ${rq('e-1', [1, /^Components that provide/], [2, /^Which concept is essential/], [2, /^Vacuum Tubes char/])}`, t('Exam corner', 'ركن الامتحان')),
        page(html`
          ${h2('Exam corner: summer paper, 2', 'ركن الامتحان: الصيفي 2')}
          ${rq('e-2', [2, /^Transistors char/], [4, /^In addressing modes no memory reference to fetch data in$/], [5, /^What is the nature of RAM/])}`),
        page(html`
          ${h2('Exam corner: summer paper, 3', 'ركن الامتحان: الصيفي 3')}
          ${rq('e-3', [6, /^To reduce the memory access/], [7, /^For a magnetic disk, access/], [9, /^Which type of numbers/])}`),
        page(html`
          ${h2('Ten True or False, summer paper', 'عشرة صح ولا غلط، الصيفي')}
          <${Deck} id="e-4" qs=${list([[1, /^Computer Organization is those/], [2, /^The memory format of the IAS/], [4, /reference to fetch data in Register Indirect/], [1, /^Short-term data storage/], [3, /^Program counter \(PC\)/], [5, /^In Static RAM/], [2, /^Memory buffer register/], [4, /single memory reference/], [1, /^Long-term data storage/], [2, /^Instruction buffer register/]], true)} />`),
        page(html`
          ${h2('Lecture questions, one by one', 'أسئلة المحاضرات واحد واحد')}
          <${Deck} id="e-5" qs=${list([[1, /^What are the four main functions/], [2, /^What is the key distinguishing/], [3, /^Which class of interrupt is generated/], [3, /^The 8080 has a 16 bit/], [4, /^Which instruction type contains test/], [4, /^In relative addressing/], [3, /^In the execute cycle, an instruction/], [3, /^In the time sequence example/], [4, /arithmetic left shift of 3/], [4, /^Which is an advantage of using more/], [4, /^Which element of an instruction/], [7, /^Explain the term striped/], [8, /^What are the major functions of an I/], [8, /^Describe three broad categories/], [9, /^How is -18 stored/], [9, /^1001\.1010 in pure/], [10, /^What is -122 in signed/]], true)} />`),
        /* ── a mock of ours ── */
        page(html`
          ${h2('A mock final, 60 marks', 'فاينل تجريبي، 60 درجة')}
          ${p('Ours, built like T1 24/25: <b>answer six of seven</b>, 10 marks each, 2 hours. Paper first, answers on the next pages.', 'من عندنا وعلى شكل {{T1 24/25}}: <b>ست أسئلة من سبعة</b>، كل واحد بـ 10، في ساعتين. حل على ورق، والإجابات في الصفحات الجاية.')}
          <div className="hf-archF-ask"><p dir="ltr" style=${{ display: 'grid', gap: '5px' }}>${['<b>1.</b> Differentiate between DRAM and SRAM, and between CAV and CLV.', '<b>2.</b> Draw the flowchart of IAS operations.', '<b>3.</b> Draw and describe immediate and register indirect addressing.', '<b>4.</b> Describe set-associative mapping. Split 5B7E9D for 9 + 13 + 2.', '<b>5.</b> Draw and describe DMA input of a block of data.', '<b>6.</b> Flowchart, block diagram and execution of 14 by 11.', '<b>7.</b> 600: 1C40, 601: 5C41, 602: 2C41. C40 = 009A, C41 = 0068. Execute 601 and 602 after 600.'].map((x, i) => html`<span key=${i}>${T(x)}</span>`)}</p></div>`, t('Mock final', 'فاينل تجريبي')),
        page(html`
          ${h2('Mock: question 7', 'التجريبي: السؤال السابع')}
          <${Mem} p=${PR.mock} />
          <${HexFill} id="x-mock" p=${PR.mock} cols=${['pc', 'ac', 'ir', 'C40', 'C41']} ask=${['pc', 'ac', 'C41']} />
          ${hand('A + 8 = 12 hex: write 2, carry 1. AC = 0102', 'جمع {{A + 8}} هو {{12}} hex: اكتب 2 وشيل 1. الـ AC بـ {{0102}}')}`),
        page(html`
          ${h2('Mock: the other five', 'التجريبي: الخمسة الباقيين')}
          ${kn(['<b>1</b>: five rows of each table (parts 5 and 8 of this book).', '<b>2</b>: two questions (IBR? left?), PC + 1 on the right paths, decode, four execute boxes.', '<b>3</b>: immediate has no memory box. Register indirect has Registers and Memory, EA = (R), one reference.', '<b>4</b>: i = j mod n, m = n × k; 2-way tag <b>' + MOCKC.tag + '</b>, set <b>' + MOCKC.idx + '</b>, word <b>' + MOCKC.word + '</b>.', '<b>6</b>: three Adds (1011 has three ones), four Shifts: 1001 1010 = 154.', '<b>5</b>: issue block command, other work, interrupt, read status of DMA, next instruction. Four things the CPU sends.'],
            ['<b>سؤال 1</b>: خمس صفوف من كل جدول (الجزء 5 و 8 في الكتاب).', '<b>سؤال 2</b>: سؤالين في الرسمة، والـ PC بيزيد في طريق اليمين، وبعدها decode وأربع مربعات execute.', '<b>سؤال 3</b>: الـ immediate مالوش مربع memory. والـ register indirect فيه Registers و Memory، و {{EA = (R)}}، وزيارة واحدة.', '<b>سؤال 4</b>: القاعدة {{i = j mod n}}، والـ tag <b>{{' + MOCKC.tag + '}}</b>، والـ set <b>{{' + MOCKC.idx + '}}</b>، والـ word <b>{{' + MOCKC.word + '}}</b>.', '<b>سؤال 6</b>: تلات Add لأن {{1011}} فيها تلات وحايد، وأربع Shift. الناتج {{1001 ⁦1010 = 154⁩}}.', '<b>سؤال 5</b>: أمر للـ block، وشغل تاني، و interrupt، و read status of DMA، والتعليمة اللي بعدها. ومعاهم الأربع حاجات اللي الـ CPU بيبعتهم.'])}`),

        /* ── exam day, bullets, end ── */
        page(html`
          ${h2('Exam day: 120 minutes, 60 marks', 'يوم الامتحان: 120 دقيقة و 60 درجة')}
          ${p('Our plan: about two minutes a mark, traces first because they can be checked.', 'خطة من عندنا: حوالي دقيقتين للدرجة. والمسائل الأول لأنك تقدر تراجعها.')}
          <div className="hf-archF-plan hf-in">${(A ? [['{{0–5}}', '<b>اقرا الورقة كلها</b>. قرر هتسيب أنهي سؤال.'], ['{{5–45}}', '<b>التنفيذ والضرب</b>: المربعات والجدول، وراجع الناتج بالعشري.'], ['{{45–85}}', '<b>الرسومات</b>: addressing و cache و I/O. الرسمة الأول وبعدها الكلام.'], ['{{85–110}}', '<b>الفروقات والتعريفات</b>: جدول من عمودين.'], ['{{110–120}}', '<b>مراجعة</b>: كل سؤال مطلوب فيه رسمة عليه رسمة؟']] : [['0–5', '<b>Read the whole paper.</b> Decide which question to leave.'], ['5–45', '<b>Execution and multiplication</b>: boxes and table; check in decimal.'], ['45–85', '<b>Drawings</b>: addressing, cache, I/O. The drawing first, then the words.'], ['85–110', '<b>Differences and definitions</b>: a table of two columns.'], ['110–120', '<b>Review</b>: does every “draw” have a drawing?']]).map((r, i) => html`<div key=${i}><b className="m" style=${{ fontSize: '13.5px' }}>${T(r[0])}</b><p>${T(r[1])}</p></div>`)}</div>
          ${kn(['Numbers added in <b>hexadecimal</b>?', 'Six boxes, with the step number on each?', 'EA written under each addressing drawing?', 'Field sizes add up to 24?'], ['جمعت <b>hexadecimal</b>؟', 'ست مربعات ورقم الخطوة على كل واحد؟', 'كتبت الـ EA تحت كل رسمة addressing؟', 'مجموع أجزاء العنوان 24؟'])}`, t('Exam day', 'يوم الامتحان')),
        page(html`
          <${Bullets} items=${(A ? ['التنفيذ: 1 يعني load، و 5 add، و 2 store. مربعين لكل تعليمة، والجمع hexadecimal.', 'الـ immediate والـ register من غير memory، والـ direct والـ register indirect مرة، والـ indirect مرتين أو أكتر.', 'الضرب: لو Q<sub>0</sub> بـ 1 اجمع M على A. وبعدها shift دايمًا. والناتج في A و Q.', 'الـ direct: {{i = j mod m}}. والـ associative: أي line وكل الـ tags. والـ set-associative: {{i = j mod n}}.', 'نظام المحاضرة: {{⁦8 + 14 + 2⁩}} و {{⁦22 + 2⁩}} و {{⁦9 + 13 + 2⁩}}.', 'الـ CAV سرعة واحدة وبيضيّع بره. والـ CLV أبطأ بره وسعته أكبر.', 'الـ {{RAID 0}} striping، و 1 mirroring، و 5 parity متوزعة.'] : ['Execution: 1 load, 5 add, 2 store. Two boxes per instruction, hexadecimal sums.', 'Immediate and register: no memory. Direct and register indirect: one. Indirect: two or more.', 'Multiply: Q<sub>0</sub> = 1? Add M to A. Then always shift. Product in A, Q.', 'Direct: i = j mod m. Associative: any line, all tags. Set-associative: i = j mod n.', 'Lecture system: 8 + 14 + 2, 22 + 2, 9 + 13 + 2.', 'CAV: one speed, waste outside. CLV: slower outside, more capacity there.', 'RAID 0 striping, 1 mirroring, 5 distributed parity.']).map(fm)} />`, t('Bullet points', 'الخلاصة')),
        page(html`
          <${Bullets} items=${(A ? ['الـ programmed بيستنى، والـ interrupt-driven بيقاطع كل كلمة، والـ DMA مرة للـ block.', 'الـ IAS: {{1000 × 40}} bit، والـ opcode بـ 8 والعنوان بـ 12.', 'الـ PC في الـ IAS بيزيد بس لما ناخد التعليمة اليمين.', 'الـ DRAM: capacitor و refresh وأرخص، للـ main memory. والـ SRAM: flip-flop وأسرع، للـ cache.', 'المسح: الـ EPROM بالـ UV، والـ EEPROM byte byte، والـ flash block block.', 'الـ architecture visible للـ programmer، والـ organization هي الـ units اللي بتحققها.', 'الـ structure علاقة الأجزاء، والـ function شغل كل جزء.', 'الـ access time هو seek و rotational و transfer.'] : ['Programmed waits. Interrupt-driven interrupts for each word. DMA: once a block.', 'IAS: 1000 × 40 bits; opcode 8, address 12.', 'In the IAS, PC + 1 only when the right instruction is taken.', 'DRAM: capacitor, refresh, cheap, main memory. SRAM: flip-flop, fast, cache.', 'Erase: EPROM by UV, EEPROM byte by byte, flash block by block.', 'Architecture: visible to the programmer. Organization: the units that realize it.', 'Structure: how parts relate. Function: what each part does.', 'Access time = seek + rotational + transfer.']).map(fm)} />`),
        { el: html`
          <div className="hf-end">
            <${H1}>${t('You made it through the whole course!', 'خلّصت المادة كلها!')}</${H1}>
            <${Talk} who="cpu">${t('Fetch, execute, check for interrupts. Now go and do the same with the paper.', 'اعمل fetch، وبعدها execute، وشوف الـ interrupts. ونفس الكلام مع الورقة.')}</${Talk}>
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
