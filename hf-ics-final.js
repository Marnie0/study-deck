// Head First final revision for Introduction to Computer Science (built on hf.js), English + Egyptian Arabic, same pages in both.
// The whole course (10 lectures) in one book, built around what the five past finals and the midterms ask: a course map, the anatomy of the paper, a hot list
// counted from the papers, every lecture in 3 or 4 fast pages, then the heart of the book: the written problems of the papers worked interactively (conversions with
// the ladder, the weights and the groups; binary, octal and hexadecimal arithmetic column by column; the 2's complement; flowcharts and pseudocode built line by line
// and traced), each followed by a fresh variant labelled as ours. The arithmetic components compute their own answers from the operands.
// Every fact comes from the notes; analogies, time plans and advice are labelled as ours. Every Python program was run with python3 and its real output is printed.
(function () {
  const H = window.HF; H.chapters.ics = H.chapters.ics || {};
  const { html, T } = H.K; const { useState, useEffect } = React; const calm = H.K.calm;
  const useAr = () => H.K.useKit().lang === 'ar';
  const isAr = x => /[\u0600-\u06ff]/.test(String(x));

  if (!document.getElementById('hf-css-icsF')) {
    const s = document.createElement('style'); s.id = 'hf-css-icsF';
    s.textContent = `
.hfb .hf-icsF-ol{ margin:0; padding:0; list-style:none; display:grid; gap:4px; counter-reset:hficsf; }
.hfb .hf-icsF-ol li{ counter-increment:hficsf; display:grid; grid-template-columns:22px minmax(0,1fr); gap:6px; font-size:14px; line-height:1.3; color:var(--ink); }
.hfb .hf-icsF-ol li::before{ content:counter(hficsf); font:800 13px/20px var(--body); width:20px; height:20px; border-radius:50%; background:var(--hf-line); color:var(--paper); text-align:center; }
.hf-ar .hf-icsF-ol li{ font-family:"IBM Plex Sans Arabic", var(--body); font-size:13.5px; line-height:1.45; }
.hfb .hf-icsF-rd{ display:grid; gap:3px; }
.hfb .hf-icsF-rd .r{ display:grid; grid-template-columns:30px minmax(0,1fr) auto; gap:6px; align-items:center; }
.hfb .hf-icsF-rd .n{ font:800 13px/1 var(--mono); color:var(--hf-k); }
.hfb .hf-icsF-rd .t{ font:600 13.5px/1.15 var(--body); color:var(--ink); }
.hfb .hf-icsF-rd .b{ display:flex; gap:3px; }
.hfb .hf-icsF-rd button{ font:700 13px/1 var(--body); min-width:44px; height:28px; padding:0 5px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-icsF-rd button.k0[aria-pressed="true"]{ background:var(--hf-red); border-color:var(--hf-red); color:var(--paper); }
.hfb .hf-icsF-rd button.k1[aria-pressed="true"]{ background:var(--hf-hand); border-color:var(--hf-hand); color:var(--paper); }
.hfb .hf-icsF-rd button.k2[aria-pressed="true"]{ background:var(--ok); border-color:var(--ok); color:var(--paper); }
.hfb .hf-icsF-rd .sum{ font:600 13.5px/1.3 var(--body); color:var(--ink); margin:3px 0 0; min-height:18px; }
.hf-ar .hf-icsF-rd .t, .hf-ar .hf-icsF-rd button, .hf-ar .hf-icsF-rd .sum{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-icsF-map{ position:relative; display:grid; gap:1px; }
.hfb .hf-icsF-map::before{ content:""; position:absolute; inset-inline-start:15px; top:16px; bottom:16px; width:4px; border-radius:2px; background:var(--hf-grey2); }
.hfb .hf-icsF-map .st{ position:relative; display:grid; grid-template-columns:32px minmax(0,1fr); gap:8px; align-items:center; text-align:start; padding:1px 3px; border:1.5px solid transparent; border-radius:8px; background:none; color:var(--ink); cursor:pointer; min-height:41px; }
.hfb .hf-icsF-map .dot{ width:28px; height:28px; border-radius:50%; display:grid; place-items:center; font:800 13.5px/1 var(--mono); background:var(--paper); border:2.5px solid var(--hf-line); color:var(--ink); transition:background .35s, color .35s; z-index:1; }
.hfb .hf-icsF-map .tx{ display:grid; gap:0; }
.hfb .hf-icsF-map .tx b{ font:800 14px/1.15 var(--body); }
.hfb .hf-icsF-map .tx span{ font:500 13px/1.2 var(--body); color:var(--graphite); }
.hfb .hf-icsF-map .st.past .dot{ border-color:var(--hf-k); }
.hfb .hf-icsF-map .st.on{ border-color:var(--hf-k); background:color-mix(in srgb, var(--hf-k) 10%, var(--paper)); }
.hfb .hf-icsF-map .st.on .dot{ background:var(--hf-k); border-color:var(--hf-k); color:var(--paper); }
.hf-ar .hf-icsF-map .tx b, .hf-ar .hf-icsF-map .tx span{ font-family:"IBM Plex Sans Arabic", var(--body); }
@media (prefers-reduced-motion: reduce){ .hfb .hf-icsF-map .dot{ transition:none; } }
.hfb .hf-icsF-flow{ direction:ltr; display:block; width:100%; height:auto; }
.hfb .hf-icsF-flow rect{ fill:var(--paper); stroke:var(--hf-line); stroke-width:1.8; }
.hfb .hf-icsF-flow rect.k{ fill:color-mix(in srgb, var(--hf-k) 14%, var(--paper)); stroke:var(--hf-k); }
.hfb .hf-icsF-flow text{ fill:var(--ink); font-family:var(--body); }
.hfb .hf-icsF-flow text.l{ font:800 13px var(--mono); fill:var(--hf-k); }
.hfb .hf-icsF-flow text.fa{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-icsF-flow .e{ fill:none; stroke:var(--hf-line); stroke-width:1.8; }
.hfb .hf-icsF-flow .p{ fill:none; stroke:var(--hf-k); stroke-width:3.2; stroke-linecap:round; stroke-dasharray:5 15; animation:hf-icsF-run 1.4s linear infinite; }
@keyframes hf-icsF-run{ to{ stroke-dashoffset:-20; } }
@media (prefers-reduced-motion: reduce){ .hfb .hf-icsF-flow .p{ animation:none; stroke-dasharray:none; opacity:.35; } }
.hfb .hf-icsF-tb{ width:100%; border-collapse:collapse; font:500 13px/1.25 var(--body); color:var(--ink); }
.hfb .hf-icsF-tb th, .hfb .hf-icsF-tb td{ border:1px solid var(--hf-line); padding:3px 5px; text-align:start; vertical-align:top; }
.hfb .hf-icsF-tb th{ background:var(--hf-grey); font-weight:800; }
.hfb .hf-icsF-tb td.m, .hfb .hf-icsF-tb th.m{ font-family:var(--mono); font-weight:600; text-align:center; white-space:nowrap; }
.hf-ar .hf-icsF-tb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.4; }
.hfb .hf-icsF-cards{ display:grid; grid-template-columns:1fr 1fr; gap:6px; }
.hfb .hf-icsF-card{ border:1.5px solid var(--hf-line); border-radius:7px; padding:5px 7px; background:var(--paper); display:grid; gap:2px; align-content:start; box-shadow:2px 2px 0 var(--hf-grey2); }
.hfb .hf-icsF-card > b{ font:800 13.5px/1.15 var(--body); color:var(--hf-k); }
.hfb .hf-icsF-card > span{ font-size:13px; line-height:1.3; color:var(--ink); }
.hfb .hf-icsF-card.w{ grid-column:1 / -1; }
.hf-ar .hf-icsF-card > b, .hf-ar .hf-icsF-card > span{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hf-ar .hf-icsF-card > span{ line-height:1.45; }
.hfb .hf-icsF-kv{ display:grid; grid-template-columns:auto minmax(0,1fr); border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-icsF-kv > span{ padding:3px 7px; font-size:13px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); }
.hfb .hf-icsF-kv > span:nth-child(-n+2){ border-top:0; }
.hfb .hf-icsF-kv > span.k{ font:800 13px/1.3 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-icsF-kv > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.45; }
.hfb .hf-icsF-hot{ display:grid; gap:5px; }
.hfb .hf-icsF-hot .r{ display:grid; grid-template-columns:minmax(0,1fr) 62px 24px 72px; gap:6px; align-items:center; }
.hfb .hf-icsF-hot .t{ font:600 13px/1.2 var(--body); color:var(--ink); }
.hfb .hf-icsF-hot .t small{ font:700 13px var(--mono); color:var(--hf-k); }
.hfb .hf-icsF-hot .bar{ height:13px; background:var(--hf-grey); border-radius:3px; overflow:hidden; }
.hfb .hf-icsF-hot .bar i{ display:block; height:100%; background:var(--hf-k); border-radius:3px; transform-origin:0 50%; animation:hf-icsF-grow .9s cubic-bezier(.2,.7,.2,1) both; }
.hf-ar .hf-icsF-hot .bar i{ transform-origin:100% 50%; }
@keyframes hf-icsF-grow{ from{ transform:scaleX(0); } }
@media (prefers-reduced-motion: reduce){ .hfb .hf-icsF-hot .bar i{ animation:none; } }
.hfb .hf-icsF-hot .mk{ font:800 13px/1 var(--mono); color:var(--ink); text-align:end; }
.hfb .hf-icsF-hot .pp{ display:flex; gap:2px; }
.hfb .hf-icsF-hot .pp i{ width:7px; height:7px; border-radius:50%; border:1.2px solid var(--hf-line); box-sizing:border-box; }
.hfb .hf-icsF-hot .pp i.on{ background:var(--hf-red); border-color:var(--hf-red); }
.hf-ar .hf-icsF-hot .t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.35; }
/* work boxes: tabs, inputs, columns */
.hfb .hf-icsF-g{ display:grid; grid-template-columns:minmax(0,1fr); gap:6px; }
.hfb .hf-icsF-tabs{ display:flex; gap:4px; }
.hfb .hf-icsF-tabs button{ flex:1 1 0; min-width:0; font:700 13px/1.1 var(--body); min-height:30px; padding:2px 3px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-icsF-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hf-ar .hf-icsF-tabs button{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-icsF-row{ display:flex; gap:5px; flex-wrap:wrap; align-items:center; }
.hfb .hf-icsF-row .hf-btn{ padding:6px 9px; min-height:31px; }
.hfb .hf-icsF-e{ margin:0; direction:ltr; text-align:center; font:700 15px/1.35 var(--mono); color:var(--ink); }
.hfb .hf-icsF-e sub, .hfb .hf-icsF-ask sub, .hfb .hf-icsF-res sub, .hfb .hf-icsF-x sub{ font-size:12px; line-height:0; }
.hfb .hf-icsF-ask{ font-size:13.5px; line-height:1.3; margin:0; color:var(--ink); }
.hfb .hf-icsF-res{ font:600 13px/1.4 var(--body); color:var(--ink); background:color-mix(in srgb, var(--ok) 10%, var(--paper)); border-inline-start:3px solid var(--ok); padding:4px 8px; margin:0; }
.hf-ar .hf-icsF-ask, .hf-ar .hf-icsF-res{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-icsF-d{ display:grid; justify-content:center; gap:3px; direction:ltr; padding:7px; border:2px solid var(--hf-line); border-radius:8px; background:var(--paper); }
.hfb .hf-icsF-d > span{ font:700 17px/29px var(--mono); text-align:center; color:var(--ink); }
.hfb .hf-icsF-d > span.l{ font:600 13px/29px var(--body); color:var(--graphite); text-align:right; padding-right:4px; }
.hfb .hf-icsF-d > i{ grid-column:1 / -1; border-top:2px solid var(--hf-line); }
.hfb .hf-icsF-d button, .hfb .hf-icsF-d input{ box-sizing:border-box; width:100%; min-width:0; font:700 16px/1 var(--mono); height:29px; padding:0; margin:0; text-align:center; border-radius:5px; border:1.5px dashed var(--graphite); background:var(--hf-grey); color:var(--hf-hand); }
.hfb .hf-icsF-d button{ cursor:pointer; } .hfb .hf-icsF-d .c{ color:var(--hf-red); font-size:14px; }
.hfb .hf-icsF-d .ok, .hfb .hf-icsF-x input.ok, .hfb .hf-icsF-gr input.ok, .hfb .hf-icsF-lad input.ok, .hfb .hf-icsF-gt input.ok{ border:1.5px solid var(--ok); background:color-mix(in srgb, var(--ok) 16%, var(--paper)); }
.hfb .hf-icsF-d .no, .hfb .hf-icsF-x input.no, .hfb .hf-icsF-gr input.no, .hfb .hf-icsF-lad input.no, .hfb .hf-icsF-gt input.no{ border:2px solid var(--hf-red); background:color-mix(in srgb, var(--hf-red) 12%, var(--paper)); }
.hfb .hf-icsF-x{ display:grid; gap:4px; }
.hfb .hf-icsF-x .r{ display:grid; gap:6px; align-items:center; }
.hfb .hf-icsF-x .lb{ font:600 13.5px/1.25 var(--body); color:var(--ink); }
.hf-ar .hf-icsF-x .lb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.4; }
.hfb .hf-icsF-x input, .hfb .hf-icsF-lad input, .hfb .hf-icsF-gr input{ width:100%; box-sizing:border-box; height:28px; font:800 14px/1 var(--mono); text-align:center; padding:0 2px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--hf-hand); }
.hfb .hf-icsF-x .why{ grid-column:1 / -1; font:600 13px/1.25 var(--mono); color:var(--hf-hand); direction:ltr; text-align:left; }
.hfb .hf-icsF-lad{ display:grid; gap:2px 6px; direction:ltr; align-items:center; justify-content:center; font:700 14px/26px var(--mono); color:var(--ink); }
.hfb .hf-icsF-lad input{ height:26px; } .hfb .hf-icsF-lad > span{ text-align:right; white-space:pre; }
.hfb .hf-icsF-gr{ display:flex; gap:4px; direction:ltr; justify-content:center; }
.hfb .hf-icsF-gr > div{ flex:1 1 0; max-width:66px; min-width:0; border:1.5px solid var(--hf-line); border-radius:7px; padding:3px; display:grid; gap:3px; text-align:center; font:700 15px/1.3 var(--mono); color:var(--ink); background:var(--paper); }
.hfb .hf-icsF-gr input{ font-size:13px; }
.hfb .hf-icsF-wt{ display:flex; flex-wrap:wrap; gap:4px; direction:ltr; justify-content:center; }
.hfb .hf-icsF-wt button{ min-width:41px; padding:3px 2px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; display:grid; justify-items:center; font:800 17px/1.1 var(--mono); }
.hfb .hf-icsF-wt button small{ font:600 13px/1.2 var(--mono); color:var(--graphite); }
.hfb .hf-icsF-wt button[aria-pressed="true"]{ border-color:var(--hf-k); background:color-mix(in srgb, var(--hf-k) 18%, var(--paper)); }
.hfb .hf-icsF-wt button.no{ border:2px solid var(--hf-red); } .hfb .hf-icsF-wt > b{ font:800 22px/40px var(--mono); }
.hfb .hf-icsF-sum{ margin:0; direction:ltr; text-align:center; font:700 13.5px/1.4 var(--mono); color:var(--hf-hand); min-height:19px; }
.hfb .hf-icsF-gt{ width:100%; border-collapse:collapse; table-layout:fixed; font:600 13px/1.1 var(--mono); color:var(--ink); direction:ltr; }
.hfb .hf-icsF-gt th, .hfb .hf-icsF-gt td{ border:1px solid var(--hf-line); text-align:center; padding:0 1px; height:27px; }
.hfb .hf-icsF-gt th{ background:var(--hf-grey); font:800 13px/1.1 var(--body); }
.hfb .hf-icsF-gt input{ width:100%; height:26px; box-sizing:border-box; border:1.5px solid transparent; padding:0; text-align:center; background:var(--paper); color:var(--hf-hand); font:800 13.5px/1 var(--mono); }
/* pick rows and step drills */
.hfb .hf-icsF-dr{ display:grid; gap:6px; }
.hfb .hf-icsF-dr .dq{ font-size:13.5px; line-height:1.28; margin:0 0 3px; color:var(--ink); }
.hfb .hf-icsF-dr .dops, .hfb .hf-icsF-opts{ display:flex; gap:5px; flex-wrap:wrap; }
.hfb .hf-icsF-dr .dops button, .hfb .hf-icsF-opts button{ font:700 13px/1.15 var(--mono); min-height:29px; min-width:44px; padding:2px 8px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:start; }
.hfb .hf-icsF-opts button{ border-color:var(--hf-hand); min-height:30px; }
.hfb .hf-icsF-dr .dops button.a, .hfb .hf-icsF-opts button.a{ font-family:"IBM Plex Sans Arabic", var(--body); font-weight:600; }
.hfb .hf-icsF-dr .dops button[aria-pressed="true"]{ border-color:var(--hf-line); background:var(--hf-line); color:var(--paper); }
.hfb .hf-icsF-dr .dops button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 16%, var(--paper)); color:var(--ink); }
.hfb .hf-icsF-dr .dops button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 12%, var(--paper)); color:var(--ink); }
.hfb .hf-icsF-dr .dw{ font-size:13px; line-height:1.28; margin:3px 0 0; color:var(--hf-red); }
.hf-ar .hf-icsF-dr .dq, .hf-ar .hf-icsF-dr .dw{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.45; }
.hfb .hf-icsF-sd{ border:2px solid var(--hf-line); border-radius:8px; padding:7px; display:grid; grid-template-columns:minmax(0,1fr); gap:5px; }
.hfb .hf-icsF-work{ font:600 13px/1.4 var(--mono); background:var(--hf-grey); border-left:3px solid var(--hf-k); padding:3px 7px; color:var(--ink); min-height:24px; direction:ltr; text-align:left; }
.hfb .hf-icsF-work > div{ display:flex; gap:7px; align-items:center; white-space:pre; animation:hf-up .35s both; } .hfb .hf-icsF-work svg{ flex:none; }
.hfb .hf-icsF-q{ font:700 13.5px/1.28 var(--body); margin:0; color:var(--ink); }
.hfb .hf-icsF-bad{ font-size:13px; line-height:1.28; margin:0; color:var(--hf-red); }
.hf-ar .hf-icsF-q, .hf-ar .hf-icsF-bad{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.45; }
.hfb .hf-icsF-sh{ display:block; } .hfb .hf-icsF-sh *{ fill:var(--paper); stroke:var(--hf-k); stroke-width:1.8; }
/* points of a written answer, opened one by one */
.hfb .hf-icsF-pt{ display:grid; gap:4px; }
.hfb .hf-icsF-pt > button{ display:grid; gap:1px; text-align:start; border:1.5px solid var(--faint); border-radius:7px; padding:5px 8px; background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-icsF-pt > button b.h{ font:800 13.5px/1.25 var(--body); color:var(--hf-k); }
.hfb .hf-icsF-pt > button span.x{ font:500 13.5px/1.3 var(--body); }
.hfb .hf-icsF-pt > button.on{ border-color:var(--hf-line); }
.hf-ar .hf-icsF-pt > button b.h, .hf-ar .hf-icsF-pt > button span.x{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.45; }
.hfb .hf-icsF-plan{ display:flex; gap:2px; height:28px; direction:ltr; }
.hfb .hf-icsF-plan span{ display:flex; align-items:center; justify-content:center; font:700 13px var(--mono); background:var(--hf-grey); color:var(--ink); border-radius:5px; white-space:nowrap; overflow:hidden; min-width:0; }
.hfb .hf-icsF-plan span.k{ background:color-mix(in srgb, var(--hf-k) 30%, var(--paper)); }
`;
    document.head.appendChild(s);
  }

  /* ── arithmetic used by the exercises: answers are computed from the operands, never typed in ── */
  const DG = '0123456789ABCDEF', val = c => c === '' ? 0 : DG.indexOf(c);
  // numerals as typed: "0101" = "101", "b.40" = "B.4", "− 7" = "-7"
  const norm = s => { let x = String(s == null ? '' : s).toUpperCase().replace(/\s+/g, '').replace(/[−–]/g, '-').replace(/^(-?)0+(?=[0-9A-F])/, '$1').replace(/^(-?)\./, '$10.'); if (/^-?[0-9A-F]+\.[0-9A-F]*$/.test(x)) x = x.replace(/0+$/, '').replace(/\.$/, ''); return x; };
  const same = (x, w) => norm(x) === norm(w) && String(x == null ? '' : x).trim() !== '';
  const toBase = (n, b) => { let s = ''; do { s = DG[n % b] + s; n = Math.floor(n / b); } while (n); return s; };
  // one column sum: a, b with the point (if any) in the same place; returns the padded rows, the carry or borrow row and the result
  function column(a, b, op, base) {
    const n = Math.max(a.length, b.length), pad = s => [...Array(n - s.length).fill(''), ...s], A = pad(a), B = pad(b), top = Array(n).fill(''), res = Array(n).fill('');
    if (op === '+') { let c = 0; for (let i = n - 1; i >= 0; i--) { if (A[i] === '.') { res[i] = '.'; continue; } if (c) top[i] = '1'; const s = val(A[i]) + val(B[i]) + c; res[i] = DG[s % base]; c = s >= base ? 1 : 0; } return { A: ['', ...A], B: ['', ...B], top: [c ? '1' : '', ...top], res: [c ? '1' : '', ...res], carry: c }; }
    const d = A.map(val), ch = Array(n).fill(false);
    for (let i = n - 1; i >= 0; i--) { if (A[i] === '.') { res[i] = '.'; continue; } if (d[i] < val(B[i])) { let j = i - 1; while (A[j] === '.' || d[j] === 0) j--; d[j]--; ch[j] = true; for (let k = j + 1; k < i; k++) if (A[k] !== '.') { d[k] = base - 1; ch[k] = true; } d[i] += base; ch[i] = true; } res[i] = DG[d[i] - val(B[i])]; }
    return { A, B, top: ch.map((x, i) => x ? String(d[i]) : ''), res, carry: 0 };
  }

  const Btns = ({ onCheck, onShow, dis, score, clear }) => { const ar = useAr(); return html`<div className="hf-icsF-row">
    <button className="hf-btn solid" disabled=${dis} onClick=${onCheck}>${ar ? 'صحّح' : 'Check'}</button>
    <button className="hf-btn" onClick=${onShow}>${ar ? 'اعرض الحل' : 'Show me'}</button>
    ${clear && html`<button className="hf-btn" disabled=${dis} onClick=${clear}>${ar ? 'امسح' : 'Clear'}</button>`}
    ${score != null && html`<span className="hf-score"><bdi dir="ltr">${score}</bdi></span>`}</div>`; };
  const Tabs = ({ tabs, on, set }) => tabs.length > 1 ? html`<div className="hf-icsF-tabs" role="group">${tabs.map((x, j) => html`<button key=${j} aria-pressed=${String(on === j)} onClick=${() => set(j)}>${T(x)}</button>`)}</div>` : null;
  // shared state of a multi-tab exercise: tab, typed values, checked or not
  function useWork(id, n) {
    const [tab, setTab] = H.K.useSlot(id + ':t', 0), [all, setAll] = H.K.useSlot(id, {}), [chk, setChk] = H.K.useSlot(id + ':c', {});
    const k = Math.min(tab, n - 1), v = all[k] || {};
    return { k, setTab, v, c: !!chk[k], put: o => { setAll(Object.assign({}, all, { [k]: Object.assign({}, v, o) })); setChk(Object.assign({}, chk, { [k]: false })); }, check: () => setChk(Object.assign({}, chk, { [k]: true })),
      show: o => { setAll(Object.assign({}, all, { [k]: o })); setChk(Object.assign({}, chk, { [k]: true })); }, clear: () => { setAll(Object.assign({}, all, { [k]: {} })); setChk(Object.assign({}, chk, { [k]: false })); } };
  }

  // How ready am I? one row per lecture: shaky / OK / solid
  function Ready({ lecs }) {
    const ar = useAr(), [v, setV] = H.K.useSlot('ready', {}), lab = ar ? ['مهزوز', 'نص نص', 'تمام'] : ['shaky', 'OK', 'solid'];
    const first = [0, 1].flatMap(z => lecs.filter(l => v[l[0]] === z).map(l => 'L' + l[0]));
    return html`<div className="hf-icsF-rd hf-in">
      ${lecs.map(([n, en, a]) => html`<div key=${n} className="r"><span className="n">L${n}</span><span className="t">${ar ? a : en}</span>
        <span className="b">${[0, 1, 2].map(j => html`<button key=${j} className=${'k' + j} aria-pressed=${String(v[n] === j)} onClick=${() => setV(Object.assign({}, v, { [n]: v[n] === j ? null : j }))}>${lab[j]}</button>`)}</span></div>`)}
      <p className="sum">${first.length ? (ar ? html`ابدأ بـ <bdi dir="ltr">${first.slice(0, 5).join(', ')}</bdi>` : 'Start with ' + first.slice(0, 5).join(', ') + '.') : (ar ? 'دوس زرار في كل صف وهتعرف تبدأ منين.' : 'Tap one button per row: we tell you where to start.')}</p></div>`;
  }

  // the big picture: a metro line through the ten lectures; the light walks from stop to stop (tap a stop to hold it)
  function CourseMap({ stops }) {
    const ar = useAr(), [k, setK] = useState(calm() ? -1 : 0), [sel, setSel] = useState(null);
    useEffect(() => { if (calm() || sel != null) return; const id = setInterval(() => setK(x => (x + 1) % stops.length), 1600); return () => clearInterval(id); }, [sel]);
    const on = sel != null ? sel : k;
    return html`<div className="hf-icsF-map hf-in">${stops.map((s, i) => html`<button key=${i} className=${'st' + (i === on ? ' on' : '') + (on >= 0 && i < on ? ' past' : '')} aria-pressed=${String(sel === i)} onClick=${() => setSel(sel === i ? null : i)}>
      <span className="dot">${i + 1}</span><span className="tx"><b>${ar ? s[2] : s[0]}</b><span>${T(ar ? s[3] : s[1])}</span></span></button>`)}</div>`;
  }

  // how the ideas connect
  function Flow() {
    const ar = useAr(), W = 148, Hh = 46;
    const N = [[8, 8, 'L3 · L4', 'numbers in 0 and 1', 'الأرقام بـ 0 و 1', 1], [172, 8, 'L8', 'the algorithm', 'الـ algorithm', 1], [8, 80, 'L1 · L2', 'the machine', 'الجهاز نفسه', 0], [172, 80, 'L9 · L10', 'Python programs', 'برامج Python', 0], [90, 152, 'L7', 'operating system', 'نظام التشغيل', 1], [8, 224, 'L5', 'databases', 'قواعد البيانات', 0], [172, 224, 'L6', 'networks', 'الشبكات', 0]];
    const E = ['M82 54 V80', 'M246 54 V80', 'M82 126 C82 142 120 138 130 152', 'M246 126 C246 142 208 138 198 152', 'M130 198 C120 214 82 208 82 224', 'M198 198 C208 214 246 208 246 224'];
    return html`<svg className="hf-icsF-flow hf-in" viewBox="0 0 328 278" role="img" aria-label="Lectures 3 and 4, numbers, run on the machine of Lectures 1 and 2; the algorithm of Lecture 8 becomes a Python program in Lectures 9 and 10; the operating system of Lecture 7 joins machine and programs, and carries databases, Lecture 5, and networks, Lecture 6" dir="ltr">
      ${E.map((e, i) => html`<g key=${i}><path className="e" d=${e} /><path className="p" d=${e} style=${{ animationDelay: (i * 0.23) + 's' }} /></g>`)}
      ${N.map((n, i) => html`<g key=${i}><rect className=${n[5] ? 'k' : ''} x=${n[0]} y=${n[1]} width=${W} height=${Hh} rx="8" /><text className="l" x=${n[0] + 9} y=${n[1] + 18}>${n[2]}</text>
        <text className=${ar ? 'fa' : ''} x=${n[0] + W / 2} y=${n[1] + 37} textAnchor="middle" fontSize="14" fontWeight="700">${ar ? n[4] : n[3]}</text></g>`)}</svg>`;
  }

  // the hot list: questions per topic over the eight papers (each form of Midterm 2021/22 counts as one), dots = papers that asked it
  function Hot({ rows }) {
    const ar = useAr(), mx = Math.max(...rows.map(r => r[2]));
    return html`<div className="hf-icsF-hot hf-in">${rows.map((r, i) => html`<div key=${i} className="r"><span className="t">${T(ar ? r[1] : r[0])}</span>
        <span className="bar"><i style=${{ width: (r[2] / mx * 100) + '%', animationDelay: calm() ? '0s' : (0.1 + i * 0.08) + 's' }}></i></span>
        <span className="mk">${r[2]}</span><span className="pp" role="img" aria-label=${r[3] + ' of 8 papers'}>${[0, 1, 2, 3, 4, 5, 6, 7].map(j => html`<i key=${j} className=${j < r[3] ? 'on' : ''}></i>`)}</span></div>`)}</div>`;
  }

  // add or subtract column by column. sets = { tab, a, b, op, base, done }; binary cells change with a tap, octal and hexadecimal cells are typed
  function Col({ id, sets }) {
    const ar = useAr(), w = useWork(id, sets.length), S = sets[w.k], R = column(S.a, S.b, S.op, S.base), n = R.A.length, first = R.res.findIndex(x => x !== '' && x !== '0' && x !== '.');
    const cells = []; R.top.forEach((x, i) => { if (R.res[i] !== '.') cells.push(['t' + i, x, i]); }); R.res.forEach((x, i) => { if (x !== '.') cells.push(['r' + i, x, i]); });
    const good = (k, x, i) => { const y = String(w.v[k] || '').trim().toUpperCase(); return y === x || (k[0] === 't' && x === '' && (S.op === '+' ? y === '0' : y === R.A[i])) || (k[0] === 'r' && i < first && (x === '0' || x === '') && (y === '' || y === '0')); };
    const right = cells.filter(z => good(...z)).length, lab = S.op === '+' ? 'carry' : 'borrow', cyc = S.op === '+' ? ['', '1'] : ['', '0', '1', '2'];
    const cell = (k, x, i) => { if (x === '.') return html`<span key=${k}>.</span>`; const y = w.v[k] || '', cls = (k[0] === 't' ? 'c' : '') + (w.c ? (good(k, x, i) ? ' ok' : ' no') : ''), al = (k[0] === 't' ? lab : 'result') + ' column ' + (n - i), list = k[0] === 't' ? cyc : ['', '0', '1'];
      return S.base === 2 ? html`<button key=${w.k + k} className=${cls} aria-label=${al + ': ' + (y || 'empty')} onClick=${() => w.put({ [k]: list[(list.indexOf(y) + 1) % list.length] })}>${y}</button>`
        : html`<input key=${w.k + k} className=${cls} dir="ltr" maxLength="2" autoComplete="off" value=${y} aria-label=${al} onChange=${e => w.put({ [k]: e.target.value.toUpperCase() })} />`; };
    return html`<div className="hf-icsF-g hf-in"><${Tabs} tabs=${sets.map(s => s.tab)} on=${w.k} set=${w.setTab} />
      <div className="hf-icsF-d" style=${{ gridTemplateColumns: `46px repeat(${n}, minmax(0, 30px))` }}>
        <span className="l">${lab}</span>${R.top.map((x, i) => R.res[i] === '.' ? html`<span key=${'t' + i}></span>` : cell('t' + i, x, i))}
        <span></span>${R.A.map((x, i) => html`<span key=${'a' + i}>${x}</span>`)}<span>${S.op}</span>${R.B.map((x, i) => html`<span key=${'b' + i}>${x}</span>`)}<i></i>
        <span></span>${R.res.map((x, i) => cell('r' + i, x, i))}</div>
      <${Btns} dis=${!Object.keys(w.v).length} onCheck=${w.check} clear=${w.clear} onShow=${() => { const o = {}; cells.forEach(([k, x]) => { o[k] = x; }); w.show(o); }} score=${w.c ? right + ' / ' + cells.length : null} />
      ${w.c && right === cells.length && S.done ? html`<p className="hf-icsF-res">${T(S.done)}</p>` : w.c && right < cells.length ? html`<p className="hf-icsF-bad">${T(ar ? 'ابدأ من أول خانة حمرا على اليمين: الغلطة اللي بعدها غالبًا بسببها.' : 'Start from the first red cell on the right: the ones after it are usually its fault.')}</p>` : null}</div>`;
  }

  // repeated division: sets = { tab, n, base, q (type the quotients too), done }
  function Ladder({ id, sets }) {
    const ar = useAr(), w = useWork(id, sets.length), S = sets[w.k], rows = []; let m = S.n; while (m) { rows.push([m, Math.floor(m / S.base), DG[m % S.base]]); m = Math.floor(m / S.base); }
    const cells = []; rows.forEach((r, i) => { if (S.q) cells.push(['q' + i, String(r[1])]); cells.push(['r' + i, r[2]]); }); cells.push(['ans', toBase(S.n, S.base)]);
    const good = (k, x) => same(w.v[k], x), right = cells.filter(z => good(...z)).length;
    const inp = (k, x, al) => html`<input key=${w.k + k} className=${w.c ? (good(k, x) ? 'ok' : 'no') : ''} dir="ltr" autoComplete="off" value=${w.v[k] || ''} aria-label=${al} onChange=${e => w.put({ [k]: e.target.value })} />`;
    return html`<div className="hf-icsF-g hf-in"><${Tabs} tabs=${sets.map(s => s.tab)} on=${w.k} set=${w.setTab} />
      <div className="hf-icsF-lad" style=${{ gridTemplateColumns: 'auto 62px auto 44px' }}>${rows.map((r, i) => html`<${React.Fragment} key=${i}><span>${r[0] + ' ÷ ' + S.base + ' ='}</span>${S.q ? inp('q' + i, String(r[1]), 'quotient ' + (i + 1)) : html`<span style=${{ textAlign: 'center' }}>${r[1]}</span>`}<span>r</span>${inp('r' + i, r[2], 'remainder ' + (i + 1))}</${React.Fragment}>`)}</div>
      <div className="hf-icsF-x"><div className="r" style=${{ gridTemplateColumns: 'minmax(0,1fr) 128px' }}><span className="lb">${ar ? 'الناتج، من تحت لفوق ↑' : 'Answer, bottom to top ↑'}</span>${inp('ans', toBase(S.n, S.base), 'answer')}</div></div>
      <${Btns} dis=${!Object.keys(w.v).length} onCheck=${w.check} clear=${w.clear} onShow=${() => { const o = {}; cells.forEach(([k, x]) => { o[k] = x; }); w.show(o); }} score=${w.c ? right + ' / ' + cells.length : null} />
      ${w.c && right === cells.length && S.done && html`<p className="hf-icsF-res">${T(S.done)}</p>`}</div>`;
  }

  // binary to decimal: tap the places that count, then type the total. sets = { tab, s, done }
  const places = s => { const p = s.indexOf('.') < 0 ? s.length : s.indexOf('.'); return [...s].map((c, i) => c === '.' ? null : i < p ? 2 ** (p - 1 - i) : 2 ** (p - i)); };
  function Weigh({ id, sets }) {
    const ar = useAr(), w = useWork(id, sets.length), S = sets[w.k], P = places(S.s), tot = [...S.s].reduce((z, c, i) => z + (c === '1' ? P[i] : 0), 0), pick = P.map((p, i) => p && w.v['p' + i] ? p : 0).filter(Boolean);
    const okP = P.every((p, i) => p == null || !!w.v['p' + i] === (S.s[i] === '1')), okT = same(w.v.t, String(tot));
    return html`<div className="hf-icsF-g hf-in"><${Tabs} tabs=${sets.map(s => s.tab)} on=${w.k} set=${w.setTab} />
      <p className="hf-icsF-e">${T('(' + S.s + ')<sub>2</sub> = ( ? )<sub>10</sub>')}</p>
      <div className="hf-icsF-wt">${[...S.s].map((c, i) => P[i] == null ? html`<b key=${i}>.</b>` : html`<button key=${w.k + '-' + i} aria-pressed=${String(!!w.v['p' + i])} className=${w.c && !!w.v['p' + i] !== (c === '1') ? 'no' : ''} aria-label=${'digit ' + c + ', place ' + P[i]} onClick=${() => w.put({ ['p' + i]: !w.v['p' + i] })}>${c}<small>${String(P[i]).replace(/^0/, '')}</small></button>`)}</div>
      <p className="hf-icsF-sum">${pick.length ? pick.join(' + ') : (ar ? '…' : 'tap the places that count')}</p>
      <div className="hf-icsF-x"><div className="r" style=${{ gridTemplateColumns: 'minmax(0,1fr) 110px' }}><span className="lb">${ar ? 'المجموع' : 'Total'}</span><input className=${w.c ? (okT ? 'ok' : 'no') : ''} inputMode="decimal" dir="ltr" autoComplete="off" value=${w.v.t || ''} aria-label="total" onChange=${e => w.put({ t: e.target.value })} /></div></div>
      <${Btns} dis=${!Object.keys(w.v).length} onCheck=${w.check} clear=${w.clear} onShow=${() => { const o = { t: String(tot) }; [...S.s].forEach((c, i) => { if (c === '1') o['p' + i] = true; }); w.show(o); }} score=${w.c ? (okP && okT ? '✓' : '✗') : null} />
      ${w.c && okP && okT && S.done ? html`<p className="hf-icsF-res">${T(S.done)}</p>` : null}</div>`;
  }

  // groups of bits: sets = { tab, s, from, to, done }: digits → bits, then the same bits cut again
  const BITS = { 8: 3, 16: 4 };
  function regroup(s, from, to) {
    const bits = from === 2 ? s : [...s].map(c => val(c).toString(2).padStart(BITS[from], '0')).join(''); if (to === 2) return { g1: [...s].map(c => [c, val(c).toString(2).padStart(BITS[from], '0')]), g2: [], bits, out: bits };
    const z = BITS[to]; let b = bits.replace(/^0+(?=.)/, ''); b = b.padStart(Math.ceil(b.length / z) * z, '0'); const g2 = b.match(new RegExp('.{' + z + '}', 'g')).map(x => [x, DG[parseInt(x, 2)]]);
    return { g1: from === 2 ? [] : [...s].map(c => [c, val(c).toString(2).padStart(BITS[from], '0')]), g2, bits, out: g2.map(x => x[1]).join('') };
  }
  function Groups({ id, sets }) {
    const ar = useAr(), w = useWork(id, sets.length), S = sets[w.k], R = regroup(S.s, S.from, S.to);
    const cells = [...R.g1.map((g, i) => ['a' + i, g[1]]), ...R.g2.map((g, i) => ['b' + i, g[1]])], full = (k, x) => String(w.v[k] || '').trim().toUpperCase() === x, right = cells.filter(z => full(...z)).length, open2 = R.g2.length && R.g1.every((g, i) => full('a' + i, g[1]));
    const inp = (k, x, al) => html`<input key=${w.k + k} className=${w.c ? (full(k, x) ? 'ok' : 'no') : ''} dir="ltr" autoComplete="off" value=${w.v[k] || ''} maxLength="4" aria-label=${al} onChange=${e => w.put({ [k]: e.target.value })} />`;
    return html`<div className="hf-icsF-g hf-in"><${Tabs} tabs=${sets.map(s => s.tab)} on=${w.k} set=${w.setTab} />
      <p className="hf-icsF-e">${T(`(${S.s})<sub>${S.from}</sub> = ( ? )<sub>${S.to}</sub>`)}</p>
      ${R.g1.length ? html`<p className="hf-icsF-ask">${T(ar ? `<b>الأول:</b> كل رقم بـ ${BITS[S.from]} bits.` : `<b>First:</b> each digit in ${BITS[S.from]} bits.`)}</p><div className="hf-icsF-gr">${R.g1.map((g, i) => html`<div key=${i}>${g[0]}${inp('a' + i, g[1], 'bits of ' + g[0])}</div>`)}</div>` : null}
      ${R.g2.length ? html`<p className="hf-icsF-ask">${open2 || !R.g1.length ? T(ar ? `<b>قطّع من اليمين</b> كل ${BITS[S.to]} bits، وكل مجموعة رقم.` : `<b>Cut from the right</b> in groups of ${BITS[S.to]}: each group is one digit.`) : (ar ? 'املا الـ bits صح عشان يظهر التقطيع الجديد.' : 'Get the bits right and the new cut appears.')}</p>
        ${open2 || !R.g1.length ? html`<div className="hf-icsF-gr">${R.g2.map((g, i) => html`<div key=${i} style=${{ fontSize: '13.5px' }}>${g[0]}${inp('b' + i, g[1], 'digit of ' + g[0])}</div>`)}</div>` : null}` : null}
      <${Btns} dis=${!Object.keys(w.v).length} onCheck=${w.check} clear=${w.clear} onShow=${() => { const o = {}; cells.forEach(([k, x]) => { o[k] = x; }); w.show(o); }} score=${w.c ? right + ' / ' + cells.length : null} />
      ${w.c && right === cells.length && html`<p className="hf-icsF-res">${T((ar ? 'الناتج: ' : 'Answer: ') + `<bdi dir="ltr">(${S.s})<sub>${S.from}</sub> = <b>(${S.to === 2 ? R.out.replace(/^0+(?=.)/, '') : R.out})<sub>${S.to}</sub></b></bdi>` + (S.done ? '<br>' + (isAr(S.done) ? S.done : '<bdi dir="ltr">' + S.done + '</bdi>') : ''))}</p>`}</div>`;
  }

  // typed answers, one per row: [label, answer, working shown after checking]; w = width of the inputs
  function Fill({ id, rows, w: wd = 80, ltr }) {
    const w = useWork(id, 1), right = rows.filter((r, i) => same(w.v[i], r[1])).length;
    return html`<div className="hf-icsF-g hf-in"><div className="hf-icsF-x" dir=${ltr ? 'ltr' : null}>${rows.map((r, i) => { const ok = same(w.v[i], r[1]);
        return html`<div key=${i} className="r" style=${{ gridTemplateColumns: 'minmax(0,1fr) ' + wd + 'px' }}><span className="lb">${T(r[0])}</span><input className=${w.c ? (ok ? 'ok' : 'no') : ''} dir="ltr" autoComplete="off" value=${w.v[i] || ''} aria-label=${String(r[0]).replace(/<[^>]+>/g, '')} onChange=${e => w.put({ [i]: e.target.value })} />
          ${w.c && r[2] ? html`<span className="why">${r[2]}</span>` : null}</div>`; })}</div>
      <${Btns} dis=${!Object.keys(w.v).length} onCheck=${w.check} clear=${w.clear} onShow=${() => { const o = {}; rows.forEach((r, i) => { o[i] = r[1]; }); w.show(o); }} score=${w.c ? right + ' / ' + rows.length : null} /></div>`;
  }

  // a trace table: a cell is given text or { a: answer }
  function Grid({ id, head, cols, rows, done }) {
    const w = useWork(id, 1), cells = []; rows.forEach((r, i) => r.forEach((x, j) => { if (x && typeof x === 'object') cells.push([i + ':' + j, x.a]); }));
    const right = cells.filter(([k, a]) => same(w.v[k], a)).length;
    return html`<div className="hf-icsF-g hf-in"><table className="hf-icsF-gt"><colgroup>${cols.map((c, j) => html`<col key=${j} style=${{ width: c + '%' }} />`)}</colgroup><thead><tr>${head.map((h, j) => html`<th key=${j}>${T(h)}</th>`)}</tr></thead>
      <tbody>${rows.map((r, i) => html`<tr key=${i}>${r.map((x, j) => { const k = i + ':' + j; return html`<td key=${j}>${x && typeof x === 'object' ? html`<input className=${w.c ? (same(w.v[k], x.a) ? 'ok' : 'no') : ''} dir="ltr" autoComplete="off" value=${w.v[k] || ''} aria-label=${'row ' + (i + 1) + ' ' + head[j]} onChange=${e => w.put({ [k]: e.target.value })} />` : T(String(x))}</td>`; })}</tr>`)}</tbody></table>
      <${Btns} dis=${!Object.keys(w.v).length} onCheck=${w.check} clear=${w.clear} onShow=${() => { const o = {}; cells.forEach(([k, a]) => { o[k] = a; }); w.show(o); }} score=${w.c ? right + ' / ' + cells.length : null} />
      ${w.c && right === cells.length && done && html`<p className="hf-icsF-res">${T(done)}</p>`}</div>`;
  }

  // the four shapes, small enough to sit beside a line of pseudocode
  const SHP = { oval: ['oval', html`<rect x="1.5" y="1.5" width="27" height="13" rx="6.5" />`], io: ['parallelogram', html`<path d="M7 1.5H28.5L23 14.5H1.5z" />`], proc: ['rectangle', html`<rect x="1.5" y="1.5" width="27" height="13" />`], dec: ['diamond', html`<path d="M15 1L29 8 15 15 1 8z" />`] };
  const Shape = ({ s, big }) => html`<svg className="hf-icsF-sh" width=${big ? 34 : 24} height=${big ? 18 : 13} viewBox="0 0 30 16" role="img" aria-label=${SHP[s][0]}>${SHP[s][1]}</svg>`;

  // tap-an-answer rows: { q, o: [...], a, w (why the usual slip is wrong) }; an option may be the name of a shape
  function Pick({ id, rows }) {
    const ar = useAr(), [pick, setPick] = H.K.useSlot(id, {}), [chk, setChk] = H.K.useSlot(id + ':c', false), right = rows.filter((r, i) => pick[i] === r.a).length;
    return html`<div className="hf-icsF-dr hf-in">
      ${rows.map((r, i) => { const p = pick[i]; return html`<div key=${i}><p className="dq">${T(r.q)}</p>
        <div className="dops">${r.o.map((o, j) => html`<button key=${j} aria-pressed=${String(p === j && !chk)} aria-label=${SHP[o] ? SHP[o][0] : null} className=${(chk && p != null ? (j === r.a ? 'ok' : j === p ? 'no' : '') : '') + (isAr(o) ? ' a' : '')} onClick=${() => { setChk(false); setPick(Object.assign({}, pick, { [i]: j })); }}>${SHP[o] ? html`<${Shape} s=${o} big=${true} />` : T(o)}</button>`)}</div>
        ${chk && p != null && p !== r.a && r.w ? html`<p className="dw">${T(r.w)}</p>` : null}</div>`; })}
      <div className="hf-icsF-row"><button className="hf-btn solid" disabled=${!Object.keys(pick).length} onClick=${() => setChk(true)}>${ar ? 'صحّح إجاباتي' : 'Check my answers'}</button>
        <button className="hf-btn" onClick=${() => { const p = {}; rows.forEach((r, i) => { p[i] = r.a; }); setPick(p); setChk(true); }}>${ar ? 'اعرض الإجابات' : 'Show the answers'}</button>
        ${chk && html`<span className="hf-score"><bdi dir="ltr">${right + ' / ' + rows.length}</bdi></span>`}</div></div>`;
  }

  // a problem worked one decision at a time. step = { w: lines added (a string, or [shape, line]), q, o, a, h: why each wrong option is wrong }
  function Steps({ id, ask, pre = [], steps, res }) {
    const ar = useAr(), [k0, setK0] = H.K.useSlot(id, 0), [bad, setBad] = useState(null), n = steps.length, k = Math.min(k0, n), done = k >= n, st = done ? null : steps[k];
    const go = x => { setBad(null); setK0(x); }, ln = (x, j) => html`<div key=${j}>${Array.isArray(x) ? [x[0] ? html`<${Shape} key="s" s=${x[0]} />` : html`<span key="s" style=${{ width: '24px' }}></span>`, html`<span key="t">${x[1]}</span>`] : x}</div>`;
    return html`<div className="hf-icsF-sd hf-in">${ask && html`<p className="hf-icsF-ask">${T(ask)}</p>`}
      <div className="hf-icsF-work">${pre.concat(...steps.slice(0, k).map(s => s.w)).map(ln)}</div>
      ${done ? html`<p className="hf-icsF-res">${T(res)}</p>` : html`<p className="hf-icsF-q">${T(st.q)}</p><div className="hf-icsF-opts" dir=${st.o.some(isAr) ? null : 'ltr'}>${st.o.map((o, j) => html`<button key=${k + '-' + j} className=${isAr(o) ? 'a' : ''} onClick=${() => { if (j === st.a) go(k + 1); else setBad(st.h[j]); }}>${SHP[o] ? html`<${Shape} s=${o} big=${true} />` : T(o)}</button>`)}</div>`}
      ${bad && !done && html`<p className="hf-icsF-bad">${T(bad)}</p>`}
      <div className="hf-icsF-row">${!done && html`<button className="hf-btn" onClick=${() => go(k + 1)}>${ar ? 'اعرض الخطوة دي' : 'Show this step'}</button>`}${!done && html`<button className="hf-btn" onClick=${() => go(n)}>${ar ? 'اعرض الحل كله' : 'Show all'}</button>`}${k > 0 && html`<button className="hf-btn" onClick=${() => go(0)}>${ar ? 'من الأول' : 'Start over'}</button>`}</div></div>`;
  }

  // a written answer, point by point: say the point aloud, then tap it. items = [head, text]
  function Points({ id, items }) {
    const ar = useAr(), [v, setV] = H.K.useSlot(id, {}), all = items.every((_, i) => v[i]);
    return html`<div className="hf-icsF-g hf-in"><div className="hf-icsF-pt">${items.map((x, i) => html`<button key=${i} className=${v[i] ? 'on' : ''} aria-expanded=${String(!!v[i])} onClick=${() => setV(Object.assign({}, v, { [i]: !v[i] }))}><b className="h">${T(x[0])}${v[i] ? '' : ' …'}</b>${v[i] ? html`<span className="x">${T(x[1])}</span>` : null}</button>`)}</div>
      <div className="hf-icsF-row"><button className="hf-btn" disabled=${all} onClick=${() => { const o = {}; items.forEach((_, i) => { o[i] = true; }); setV(o); }}>${ar ? 'اعرض كل النقط' : 'Show every point'}</button><button className="hf-btn" disabled=${!Object.keys(v).length} onClick=${() => setV({})}>${ar ? 'خبّيها' : 'Hide them'}</button></div></div>`;
  }

  // run with python3; out is the real output
  const PY = {"str": {"src": ["b = \"Hello, World!\"", "print(b[1])", "print(b[2:5])", "print(b[-5:-2])", "print(len(b))"], "out": ["e", "llo", "orl", "13"]}, "lst": {"src": ["x = [4, 8, 2]", "x.append(6)", "x.insert(1, 9)", "x.pop(2)", "print(x)"], "out": ["[4, 9, 2, 6]"]}, "tall": {"src": ["def check(h):", "  if h <= 0:", "    print(\"Error\")", "  elif h >= 175:", "    print(\"Tall\")", "  else:", "    print(\"Short\")", "check(180)", "check(160.5)", "check(-5)"], "out": ["Tall", "Short", "Error"]}, "loop": {"src": ["def sq(n):", "  return n * n", "for i in range(1, 10, 2):", "  if i == 5:", "    continue", "  print(i, end=\" \")", "print()", "print(sq(7))"], "out": ["1 3 7 9 ", "49"]}, "nstud": {"out": ["21.0", "Passed", "15.0", "Failed"]}};

  H.chapters.ics.final = {
    title: 'Zero to Sixty', kicker: 'Final revision', run: 'final revision',
    ar: { title: 'من 0 لـ 60', kicker: 'المراجعة النهائية', run: 'المراجعة النهائية' },
    pages(K, kit) {
      const { H1, H2, H3, P, UL, Hand, Def, Code, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const B = s => '<bdi dir="ltr">' + s + '</bdi>', L = s => '<span class="ltr">' + s + '</span>', O1 = '\u200e1\'s complement', O2 = '\u200e2\'s complement';
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions come from any lecture: quiz items with src, the Arabic why from AR.ics.lectures[n]
      const ARL = (window.AR && window.AR.ics && window.AR.ics.lectures) || {}, ALL = [];
      (kit.course.lectures || []).forEach(l => (l.quiz || []).forEach((q, i) => ALL.push({ n: l.n, q, why: ((ARL[l.n] || {}).quiz || [])[i] })));
      const ask = (id, re, own) => { const r = ALL.find(x => !x.q.src === !!own && re.test(strip(x.q.q))); return html`<${MCQ} id=${id} q=${r.q} why=${r.why} />`; };
      const mq = (id, re) => ask(id, re), pq = (id, re) => ask(id, re, true), PRAC = t('Practice questions', 'أسئلة تدريب');
      const two = (a, r1, b, r2) => html`${mq(a, r1)}<${Gap} h=${8} />${mq(b, r2)}`;
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small hf-in">${X(en, ar)}</p>`;
      const cards = items => html`<div className="hf-icsF-cards hf-in">${items.map(([h, b, w], i) => html`<div key=${i} className=${'hf-icsF-card' + (w ? ' w' : '')}><b>${T(h)}</b><span>${T(b)}</span></div>`)}</div>`;
      const kv = rows => html`<div className="hf-icsF-kv hf-in">${rows.map(([k, v], i) => html`<${React.Fragment} key=${i}><span className="k">${T(k)}</span><span>${T(v)}</span></${React.Fragment}>`)}</div>`;
      const tb = (head, rows, m = []) => html`<table className="hf-icsF-tb hf-in"><thead><tr>${head.map((h, i) => html`<th key=${i} className=${m.includes(i) && !isAr(h) ? 'm' : ''}>${T(h)}</th>`)}</tr></thead><tbody>${rows.map((r, i) => html`<tr key=${i}>${r.map((c, j) => html`<td key=${j} className=${m.includes(j) ? 'm' : ''}>${T(String(c))}</td>`)}</tr>`)}</tbody></table>`;
      const OL = items => html`<ol className="hf-icsF-ol hf-in">${items.map((x, i) => html`<li key=${i}><span>${T(x)}</span></li>`)}</ol>`;
      const fig = (name, en, ar) => html`<${Fig} name=${name} head=${t(en, ar)} />`;
      const watch = (en, ar) => html`<${Box} kind="watch">${S(en, ar)}</${Box}>`;
      const ls = (n, en, ar) => t('Lecture ' + n + ' · ' + en, 'المحاضرة ' + n + ' · ' + ar);
      const F26 = t('Final 2025/26', 'فاينال ' + B('2025/26')), F25 = t('Final 2024/25', 'فاينال ' + B('2024/25')), F24 = t('Final 2023/24', 'فاينال ' + B('2023/24')), F23 = t('Final 2022/23', 'فاينال ' + B('2022/23')), F22 = t('Final 2021/22', 'فاينال ' + B('2021/22')), M24 = t('Midterm 2023/24', 'ميدتيرم ' + B('2023/24')), OURS = t('Ours', 'من عندنا');
      return [
        page(html`
          <${H2}>${t('How to use this book', 'إزاي تستخدم الكتاب ده')}</${H2}>
          ${S('Rate yourself, run through the lectures fast, work the exam problems <b>with a pencil</b>, then the doctors\' questions.', 'قيّم نفسك، ولفّ على المحاضرات بسرعة، وحل مسايل الامتحانات <b>بالورقة والقلم</b>، واختم بأسئلة الدكاترة.')}
          <${H3}>${t('How ready am I?', 'أنا جاهز قد إيه؟')}</${H3}>
          <${Ready} lecs=${[[1, 'Computer systems', 'أنظمة الكمبيوتر'], [2, 'Hardware, memory', 'الـ hardware والذاكرة'], [3, 'Number systems', 'أنظمة الأعداد'], [4, 'Binary arithmetic', 'حساب الـ binary'], [5, 'Databases', 'قواعد البيانات'], [6, 'Networks', 'الشبكات'], [7, 'Software', 'الـ software'], [8, 'Flowcharts', 'الـ flowcharts'], [9, 'Python 1', 'أول جزء Python'], [10, 'Python 2', 'تاني جزء Python']]} />`, t('How to use this book', 'إزاي تستخدم الكتاب ده')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">★</span><span className="t">${A ? html`المراجعة النهائية<br/>المادة كلها` : html`Final revision<br/>Intro to Computer Science`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Zero to Sixty', 'من 0 لـ 60')}</${H1}></div>
          <${Talk} who="dev">${X('Ten lectures. Two hours. Sixty marks. Where do I start?', 'عشر محاضرات، وساعتين، و 60 درجة. أبدأ منين؟')}</${Talk}>
          <${Talk} who="cpu" flip=${true}>${X('With what I do all day: <b>zeros and ones</b>. Conversions, arithmetic and flowcharts are about <b>half</b> of a final.', 'من اللي بعمله طول اليوم: <b>0 و 1</b>. التحويلات والحساب والـ flowcharts حوالي <b>نص</b> الفاينال.')}</${Talk}>
          <${Talk} who="lens">${X('And the other half? The same definitions, again and again.', 'والنص التاني؟ نفس التعريفات، كل سنة.')}</${Talk}>
          ${S('‡ marks what is not in the course files, or corrects them. "Ours" marks our own exercises and advice.', 'علامة ‡ معناها إن الكلام مش في ملفات المادة أو تصحيح ليها. و "من عندنا" يعني تمرين أو نصيحة مننا.')}`, t('Opener', 'البداية')),

        page(html`
          <${H2}>${t('One line, ten stops', 'خط واحد وعشر محطات')}</${H2}>
          <${CourseMap} stops=${[['Computer systems', 'name the type from its keyword', 'أنظمة الكمبيوتر', 'تعرف النوع من الكلمة المفتاح'], ['Hardware and memory', 'say which unit does what', 'الـ hardware والذاكرة', 'تقول كل وحدة بتعمل إيه'], ['Number systems', 'convert in every direction', 'أنظمة الأعداد', 'تحوّل في كل الاتجاهات'], ['Binary arithmetic', 'add, subtract, multiply, divide', 'حساب الـ binary', 'تجمع وتطرح وتضرب وتقسم'], ['Databases', 'define the terms (never asked yet)', 'قواعد البيانات', 'تعرّف المصطلحات (لسه ماجتش)'], ['Networks', 'compare topologies and areas', 'الشبكات', 'تقارن الـ topologies والمساحات'], ['Software', 'list what an OS does', 'الـ software', 'تعدّ وظايف نظام التشغيل'], ['Flowcharts', 'design, draw, trace', 'الـ flowcharts', 'تصمّم وترسم وتتتبّع'], ['Python 1', 'read strings, lists, dictionaries', 'أول جزء Python', 'تقرا strings و lists و dictionaries'], ['Python 2', 'predict what a loop prints', 'تاني جزء Python', 'تتوقع الـ loop هتطبع إيه']]} />`, t('The big picture', 'الصورة الكبيرة')),

        page(html`
          <${H2}>${t('How the ideas connect', 'الأفكار متوصلة ببعض إزاي')}</${H2}>
          <${Flow} />
          ${S('Everything becomes <b>0 and 1</b>, and a <b>machine</b> stores and moves them. An <b>algorithm</b> becomes a <b>program</b>. The <b>operating system</b> stands between the two, and big systems grow on top of it.', 'كل حاجة بتبقى <b>0 و 1</b>، والـ <b>جهاز</b> بيخزنهم وينقلهم. الـ <b>algorithm</b> بيبقى <b>برنامج</b>. و <b>نظام التشغيل</b> واقف بين الاتنين، وفوقه بتتبني الأنظمة الكبيرة.')}
          <${Hand}>${t('our drawing, not a slide', 'الرسمة من عندنا، مش من السلايدات')}</${Hand}>`),

        page(html`
          <${H1}>${t('Anatomy of the final', 'تشريح الفاينال')}</${H1}>
          ${S('Two hours. 60 marks since 2022/23 (50 in 2021/22).', 'ساعتين، ومن 60 درجة من ' + B('2022/23') + ' (كان من 50 في ' + B('2021/22') + ').')}
          ${tb([t('Paper', 'الورقة'), 'MCQ', 'T/F', t('Written', 'مقالي')], [
            ['25/26', '20', '10', t('10 conversions and arithmetic, 20 design', 'تحويل وحساب 10، وتصميم 20')], ['24/25', '10', '10', t('16 arithmetic, 9 design, 15 comparisons', 'حساب 16، وتصميم 9، ومقارنات 15')], ['23/24', '20', '0', t('10 conversions, 20 design, 10 short questions', 'تحويل 10، وتصميم 20، وأسئلة قصيرة 10')], ['22/23', '15', '10', t('15 conversions and arithmetic, 20 design', 'تحويل وحساب 15، وتصميم 20')], ['21/22', '10', '15', t('10 (one conversion, topologies), 15 design', 'تحويل والـ topologies 10، وتصميم 15')]], [0, 1, 2])}
          ${S('Midterm 2023/24: one hour, 20 marks: 3 short definitions, 15 MCQ, 4 conversions.', 'الميدتيرم ' + B('2023/24') + ': ساعة و 20 درجة. 3 تعريفات قصيرة، و 15 اختياري، و 4 تحويلات.')}
          <${Grow} />
          <${Hand} red=${true}>${t('a design question in EVERY final', 'سؤال التصميم في كل فاينال')}</${Hand}>`, t('Anatomy of the final', 'تشريح الفاينال')),

        page(html`
          <${H2}>${t('Midterm 2021/22, both forms', 'ميدتيرم 2021/22 بالنموذجين')}</${H2}>
          ${S('One hour, 20 marks, all written. The staff solution is printed on it.', 'ساعة واحدة و 20 درجة، وكله مقالي. وحل الدكاترة مطبوع عليه.')}
          ${tb([t('Form A', 'نموذج A'), t('Form B', 'نموذج B')], A ? [['أجزاء الـ CPU: الـ ALU والـ CU والـ interface unit والـ bus', 'العمليات الأربعة: input و processing و output و storage'], ['خطوات الـ booting الستة', 'أنواع الكمبيوتر الستة حسب الحجم والقوة'], ['العدد 736 لـ octal: <b>1340</b>', 'العدد 756 لـ octal: <b>1364</b>'], ['عوامل سرعة الـ CPU: الـ clock والـ word size والـ cache والـ bus', 'الـ machine cycle: fetch و decode و execute و store'], ['جمع: 1101101 و 0111011 يساوي <b>10101000</b>', 'طرح: 1101101 ناقص 1001011 يساوي <b>100010</b>']] : [['Parts of the CPU: ALU, CU, interface unit, bus', 'Four operations: input, processing, output, storage'], ['The six booting steps', 'The six types by size and processing power'], ['736 to octal: <b>1340</b>', '756 to octal: <b>1364</b>'], ['What speeds up the CPU: clock, word size, cache, bus', 'Machine cycle: fetch, decode, execute, store'], ['1101101 + 0111011 = <b>10101000</b>', '1101101 − 1001011 = <b>100010</b>']])}
          <${Grow} />
          <${Hand} red=${true}>${t('each row is a question worth learning', 'كل سطر سؤال يستاهل تحفظه')}</${Hand}>`),

        page(html`
          <${H2}>${t('What repeats, word for word', 'اللي بيتكرر بالنص')}</${H2}>
          <${UL} items=${A ? ['الـ <b>registry</b> والـ <b>driver</b> والـ <b>BIOS</b>: نفس السؤال في ورقتين.', 'ترتيب الـ <b>machine cycle</b>: في 3 ورقات.', 'الـ <b>client-server</b> والـ peer-to-peer حسب الـ <b>architecture</b>: في 3 ورقات.', 'السؤال "إلا": <b>إزالة الفيروسات</b> مش من وظايف نظام التشغيل.', 'صح وغلط: كمبيوتر <b>من غير نظام تشغيل</b>، غلط.', 'مسألة الـ hexadecimal بتاعة ' + B('5BA9 + D058') + ' هي نفسها اللي في الشيت التاني.', 'سؤال المستطيل والدايرة هو نفسه سؤال 4 في Exercise 3.'] : ['<b>Registry, driver, BIOS</b>: the same MCQs in two papers.', 'The order of the <b>machine cycle</b>: three papers.', '<b>Client-server and peer-to-peer</b> are classes by <b>architecture</b>: three papers.', '"All are functions of an OS except": <b>removing viruses</b>.', 'True/False: a computer can run <b>without an OS</b>. False, twice.', '5BA9 + D058 came straight from Sheet 2.', 'The rectangle and circle design is Exercise 3, Q4.']} />
          <${Grow} />
          <${Talk} who="clock">${X('So solve the <b>sheets</b>, the <b>old papers</b> and the <b>exercises of the course book</b> first: 8 of the 10 True/False of 2025/26 are from the book.', 'يعني ابدأ بـ <b>الشيتات</b> و <b>الورق القديم</b> و <b>تمارين كتاب الكورس</b>: 8 من 10 صح وغلط في ' + B('2025/26') + ' من الكتاب.')}</${Talk}>`),

        page(html`
          <${H2}>${t('The hot list', 'أكتر حاجات بتتسأل')}</${H2}>
          ${S('How many questions in the 8 papers: 5 finals, 3 midterms. Dots: how many papers asked it.', 'عدد الأسئلة في 8 ورقات: 5 فاينال و 3 ميدتيرم. والنقط: كام ورقة سألت.')}
          <${Hot} rows=${[['CPU: parts, registers, cycle <small>L2</small>', 'الـ CPU وأجزاؤه <small>L2</small>', 25, 8], ['Operating systems <small>L7</small>', 'نظام التشغيل <small>L7</small>', 18, 7], ['Conversions, written <small>L3</small>', 'التحويلات المقالي <small>L3</small>', 16, 7], ['Hardware or software? <small>L2</small>', 'الـ hardware والـ software <small>L2</small>', 14, 5], ['Arithmetic, written <small>L4</small>', 'الحساب المقالي <small>L4</small>', 11, 5], ['Design, written <small>L8</small>', 'التصميم المقالي <small>L8</small>', 10, 5], ['NIC, switch, client-server <small>L6</small>', 'أجهزة الشبكة وأنواعها <small>L6</small>', 9, 3], ['Topologies <small>L6</small>', 'الـ topologies <small>L6</small>', 8, 5], ['RAM and ROM <small>L2</small>', 'الـ RAM والـ ROM <small>L2</small>', 8, 4], ['Types of computers <small>L1</small>', 'أنواع الكمبيوتر <small>L1</small>', 7, 5], ['Compiler and friends <small>L7</small>', 'الـ compiler وإخواته <small>L7</small>', 6, 5], ['BIOS, registry, driver <small>L7</small>', 'الـ BIOS والـ registry <small>L7</small>', 6, 2]]} />
          <${Hand} red=${true}>${t('few design questions, but the most marks', 'أسئلة التصميم قليلة، بس عليها أكتر درجات')}</${Hand}>`),

        /* ── Lecture 1 ── */
        page(html`
          <${H2}>${t('Pick the type from its keyword', 'اعرف النوع من الكلمة المفتاح')}</${H2}>
          ${kv(A ? [['PC', 'صغير، لمستخدم <b>واحد</b>، وفيه microprocessor.'], ['Workstation', 'مستخدم <b>واحد</b>، بـ microprocessor أقوى وشاشة أحسن.'], ['Minicomputer', 'أكتر من مستخدم: <b>من 10 لمئات</b>.'], ['Mainframe', 'أكتر من مستخدم: <b>مئات أو آلاف</b>.'], ['Supercomputer', 'سرعة خارقة: الصواريخ والأقمار الصناعية.']] : [['PC', 'small, <b>single-user</b>, based on a microprocessor'], ['Workstation', '<b>single-user</b>, more powerful microprocessor, higher-quality monitor'], ['Minicomputer', 'multi-user, <b>10 to hundreds</b> of users'], ['Mainframe', 'multi-user, <b>many hundreds or thousands</b> of users'], ['Supercomputer', 'extraordinary speed: missile guidance, satellites']])}
          <${Def}>${X('<b>Computer:</b> an electronic device, operating under the control of instructions stored in its own memory, that can accept data, process it, produce information and store it.', 'الـ <b>computer</b>: جهاز إلكتروني شغال بتعليمات متخزنة في الذاكرة بتاعته. بياخد data، ويعالجها، ويطلّع information، ويخزنها.')}</${Def}>
          ${watch('A workstation is powerful but has <b>one</b> user. "Powerful" alone does not make it a mainframe.', 'الـ workstation قوي بس لمستخدم <b>واحد</b>. كلمة "قوي" لوحدها مش معناها mainframe.')}`, ls(1, 'computer systems', 'أنظمة الكمبيوتر')),
        page(fig('ic-users', 'Change the clues, get the type', 'غيّر الكلمات المفتاح واعرف النوع')),
        page(html`
          <${H2}>${t('Data, information, knowledge', 'الـ data والـ information والـ knowledge')}</${H2}>
          ${S('Midterm 2023/24, written. Say each answer aloud, then tap it.', 'سؤال مقالي في ميدتيرم ' + B('2023/24') + '. قول الإجابة بصوتك، وبعدين اضغط.')}
          <${Points} id="dik" items=${A ? [['الـ Data', 'حقايق وأرقام <b>مش متنظمة</b>، زي: ' + B('45, 80, 62')], ['الـ Information', 'هي data <b>اتعالجت</b> وبقى ليها معنى وهدف. بتجاوب على مين وإيه وفين وإمتى.'], ['الـ Knowledge', '<b>تطبيق</b> الـ data والـ information. بتجاوب على إزاي.'], ['العلاقة بينهم', 'لما نعالج الـ data تطلع information، ولما نعالج الـ information تطلع knowledge.']] : [['Data', 'facts and figures, <b>not organized</b> in any way: 45, 80, 62'], ['Information', 'data that is <b>processed to be useful</b>; it answers who, what, where, when'], ['Knowledge', 'the <b>application</b> of data and information; know-how; it answers how'], ['The relation', 'processing data produces information; processing information produces knowledge']]} />
          <${Hand} red=${true}>${t('an average is information, not knowledge', 'المتوسط information مش knowledge')}</${Hand}>`),

        /* ── Lecture 2 ── */
        page(html`
          <${H2}>${t('Who does what inside the box', 'مين بيعمل إيه جوه الجهاز')}</${H2}>
          ${kv(A ? [['ALU', 'العمليات الحسابية و <b>المنطقية</b>'], ['Control unit', '<b>بيتحكم وينسّق</b> بين الأجزاء'], ['Registers', 'جوه الـ CPU، وفيها اللي <b>هيتنفذ بعد كده</b>'], ['Cache', 'سريعة جدًا، جوه الـ CPU أو جنبه'], ['System bus', 'بين الـ CPU و <b>الذاكرة</b>'], ['Expansion bus', 'بين الـ CPU و <b>الأجهزة اللي حواليه</b>'], ['Clock', '<b>بيظبط توقيت</b> العمليات']] : [['ALU', 'arithmetic and <b>logical</b> operations'], ['Control unit', '<b>controls and co-ordinates</b> the components'], ['Registers', 'inside the CPU; hold what is <b>executed next</b>'], ['Cache', 'very fast chips on or close to the CPU'], ['System bus', 'CPU and <b>memory</b>'], ['Expansion buses', 'CPU and <b>peripheral devices</b>'], ['System clock', '<b>synchronizes</b> the operations']])}
          <${Def}>${X('<b>Machine cycle:</b> Fetch, Decode, Execute, Store.', 'الـ <b>machine cycle</b> بالترتيب:' + L('Fetch, Decode, Execute, Store'))}</${Def}>
          ${S('Speed, fastest first ‡: registers, cache, RAM, hard disk.', 'السرعة من الأسرع ‡:' + L('registers, cache, RAM, hard disk'))}
          <${Grow} />
          <${Talk} who="cpu">${X('Five units: input, <b>me</b>, primary memory, secondary storage, output.', 'خمس وحدات: الإدخال، و <b>أنا</b>، والذاكرة الأساسية، والتخزين، والإخراج.')}</${Talk}>`, ls(2, 'hardware', 'الـ hardware')),
        page(fig('ic-cycle', 'One instruction through the four steps', 'تعليمة واحدة في الأربع خطوات')),
        page(html`
          <${H2}>${t('Compare RAM and ROM', 'قارن بين الـ RAM والـ ROM')}</${H2}>
          ${S('Final and Midterm 2023/24. Five points, five taps.', 'جت في فاينال وميدتيرم ' + B('2023/24') + '. خمس نقط.')}
          <${Points} id="ram" items=${A ? [['الاسم', 'الأولى ' + B('Random Access Memory') + ' والتانية ' + B('Read Only Memory')], ['المدة', 'الـ RAM <b>مؤقتة</b>، والـ ROM <b>دايمة</b>.'], ['الكهربا', 'الـ RAM <b>volatile</b> بتتمسح لما الكهربا تقطع. الـ ROM <b>non-volatile</b>.'], ['التعديل', 'الـ RAM بنقرا ونكتب فيها. الـ ROM مابتتعدلش.'], ['الاستخدام', 'الـ RAM للبرامج والـ data الشغالة دلوقتي. الـ ROM للي مابيتغيرش، زي الـ BIOS.']] : [['Name', 'Random Access Memory; Read Only Memory'], ['Duration', 'RAM is <b>temporary</b>; ROM is <b>permanent</b>'], ['Power', 'RAM is <b>volatile</b>: erased when the power is off. ROM is <b>non-volatile</b>.'], ['Changing the data', 'RAM is read and written; ROM cannot be modified'], ['Used for', 'RAM: the programs and data in use now. ROM: what does not change, such as the BIOS']]} />
          <${Hand} red=${true}>${t('"short-term memory that is lost" = RAM', 'الذاكرة قصيرة المدى اللي بتضيع هي RAM')}</${Hand}>`),
        page(html`
          <${H2}>${t('Units: 1024, 1024, 1024, then 8', 'الوحدات: 1024 كل خطوة، وفي الآخر 8')}</${H2}>
          ${S('1 byte = <b>8 bits</b>. Each step KB, MB, GB, TB is <b>× 1024</b>.', 'الـ byte فيه <b>8 bits</b>. وكل خطوة من KB لـ TB بتضرب في <b>1024</b>.')}
          <${Fill} id="units" w=${106} rows=${[[t('1 GB in MB', 'كام MB في 1 GB؟'), '1024', '1 × 1024'], [t('3 MB in bits', 'كام bit في 3 MB؟'), '25165824', '3 × 1024 × 1024 × 8'], [t('5 KB in bytes (ours)', 'كام byte في 5 KB؟ (من عندنا)'), '5120', '5 × 1024'], [t('2.5 GHz in MHz', 'كام MHz في 2.5 GHz؟'), '2500', '2.5 × 1000']]} />
          ${watch('Storage steps are 1024. <b>Clock speed</b> steps are <b>1000</b>. The slide\'s "1 MHz = 1000 Hz" is wrong: it is a million ‡.', 'التخزين بيمشي بـ 1024، لكن <b>سرعة الـ clock</b> بـ <b>1000</b>. والـ MHz بمليون Hz، مش ألف زي السلايد ‡.')}`),
        page(html`
          <${H2}>${t('Performance, and SRAM or DRAM', 'الأداء، والـ SRAM والـ DRAM')}</${H2}>
          ${S('Final 2024/25: the factors of microprocessor performance.', 'فاينال ' + B('2024/25') + ': اكتب عوامل أداء الـ microprocessor واشرح اتنين.')}
          <${Points} id="perf" items=${A ? [['العامل الأول', 'الـ <b>clock speed</b>: عدد الدورات في الثانية، بالـ MHz أو GHz.'], ['العامل التاني', 'الـ <b>word size</b>: كمية الـ data اللي الـ CPU بيتعامل معاها مرة واحدة، 32 أو 64 bits.'], ['العامل التالت', 'الـ <b>cache memory</b>: كل ما نلاقي الـ data فيها، انتظار الـ RAM يقل.']] : [['Factor 1', '<b>clock speed</b>: cycles per second, in MHz or GHz'], ['Factor 2', '<b>word size</b>: the data the CPU can manipulate at one time, 32 or 64 bits'], ['Factor 3', '<b>cache memory</b>: the more data is found there, the less the CPU waits for RAM']]} />
          ${tb(['‡', 'SRAM', 'DRAM'], A ? [['التجديد', 'مش محتاجة', 'محتاجة كل شوية'], ['السرعة', 'أسرع', 'أبطأ'], ['السعر', 'أغلى', 'أرخص'], ['بنلاقيها في', 'الـ cache', 'الـ main memory']] : [['refresh', 'not needed', 'again and again'], ['speed', 'faster', 'slower'], ['price', 'expensive', 'cheaper'], ['used for', 'cache', 'main memory']])}`),

        /* ── Lecture 3 ── */
        page(html`
          <${H2}>${t('Four systems, one rule', 'أربع أنظمة وقاعدة واحدة')}</${H2}>
          ${tb([t('System', 'النظام'), 'Base', t('Digits', 'الأرقام'), t('Places', 'الخانات')], [['Binary', '2', '0, 1', '8 4 2 1'], ['Octal', '8', '0 to 7', '512 64 8 1'], ['Decimal', '10', '0 to 9', '1000 100 10 1'], ['Hexadecimal', '16', '0 to 9, A to F', '256 16 1']], [1, 3])}
          <${UL} items=${A ? ['<b>من أي نظام للعشري:</b> اضرب كل رقم في قيمة خانته واجمع.', '<b>من العشري لأي نظام:</b> اقسم على الـ base، واقرا البواقي <b>من تحت لفوق</b>.', '<b>الكسر:</b> اضرب في الـ base، وخد الرقم الصحيح <b>من فوق لتحت</b>.', '<b>بين الـ binary والـ octal:</b> مجموعات 3.', '<b>بين الـ binary والـ hexadecimal:</b> مجموعات 4.', '<b>بين الـ octal والـ hexadecimal:</b> عدّي على الـ binary.'] : ['<b>To decimal:</b> digit × place, then add.', '<b>From decimal:</b> divide by the base, read the remainders <b>bottom to top</b>.', '<b>A fraction:</b> multiply by the base, take the whole digits <b>top to bottom</b>.', '<b>Binary and octal:</b> groups of 3.', '<b>Binary and hexadecimal:</b> groups of 4.', '<b>Octal and hexadecimal:</b> go through binary.']} />
          <${Hand}>${t('n bits: 2ⁿ values, the largest is 2ⁿ − 1', 'أكبر رقم في n bits هو ' + '2ⁿ − 1')}</${Hand}>`, ls(3, 'number systems', 'أنظمة الأعداد')),
        page(fig('ic-map', 'Choose a road, get the method', 'اختار الطريق وهتعرف الطريقة')),
        page(html`
          <${H2}>${t('Sixteen rows worth memorising', 'احفظ الـ 16 سطر دول')}</${H2}>
          ${tb(['Dec', 'Bin', 'Hex', 'Dec', 'Bin', 'Hex'], [0, 1, 2, 3, 4, 5, 6, 7].map(i => [i, i + 8].flatMap(n => [n, n.toString(2).padStart(4, '0'), '<b>' + n.toString(16).toUpperCase() + '</b>'])), [0, 1, 2, 3, 4, 5])}
          ${watch('Fill the last group with zeros: on the <b>left</b> of a whole number, on the <b>right</b> of a fraction.', 'كمّل المجموعة أصفار: <b>شمال</b> العدد الصحيح، و <b>يمين</b> الكسر.')}`),

        /* ── Lecture 4 ── */
        page(html`
          <${H2}>${t('The whole rulebook', 'كل القواعد في صفحة')}</${H2}>
          ${cards(A ? [['الجمع', L('1 + 1 = 10') + L('1 + 1 + 1 = 11') + 'وآخر carry بيتكتب.'], ['الطرح', 'الـ 1 المستلف قيمته <b>base كامل</b>. والأصفار اللي في السكة تبقى 1.'], ['الضرب', 'صف لكل رقم، كل صف <b>متزحلق خانة</b>، وبعدين اجمع.'], ['القسمة ‡', 'يدخل؟ اكتب 1 واطرح. ما يدخلش؟ اكتب 0.'], ['الـ octal والـ hexadecimal', 'المجموع وصل للـ base؟ اطرح الـ base وشيل 1. والاستلاف بـ 8 أو 16.', 1]] : [['Add', '1 + 1 = 10<br>1 + 1 + 1 = 11<br>The last carry is written.'], ['Subtract', 'A borrowed 1 is worth <b>one whole base</b>. Zeros on the way become 1.'], ['Multiply', 'One row per digit, each <b>shifted one place</b>, then add.'], ['Divide ‡', 'It fits: write 1 and subtract. It does not: write 0.'], ['Octal and hexadecimal', 'The sum reaches the base? Subtract it, carry 1.', 1]])}
          ${tb(['', '1\'s', '2\'s'].map((x, i) => i && A ? '\u200e' + x : x), A ? [['الرقم التاني', 'اعكس', 'اعكس واجمع 1'], ['الـ carry بـ 1: <b>موجب</b>', '<b>اجمعه</b>', '<b>احذفه</b>'], ['الـ carry بـ 0: <b>سالب</b>', 'اعكس الناتج وحط سالب', 'هات الـ ' + O2 + ' وحط سالب']] : [['second number', 'invert', 'invert, add 1'], ['final carry 1: <b>positive</b>', '<b>add</b> it', '<b>drop</b> it'], ['final carry 0: <b>negative</b>', 'its 1\'s complement, with a minus', 'its 2\'s complement, with a minus']])}
          <${Hand} red=${true}>${t('complement the SECOND number only', 'الـ complement للرقم التاني بس')}</${Hand}>`, ls(4, 'binary arithmetic', 'حساب الـ binary')),
        page(fig('ic-final-carry', 'The final carry decides', 'الـ final carry هو اللي بيقرر')),
        page(html`
          <${H2}>${t('Two complements in ten seconds', 'اتنين complement في عشر ثواني')}</${H2}>
          <${Fill} id="comp" w=${104} rows=${[[t('1\'s complement of 1001101', 'الـ ' + O1 + ' للرقم 1001101'), '0110010', 'invert every bit'], [t('2\'s complement of 110110', 'الـ ' + O2 + ' للرقم 110110'), '001010', '001001 + 1'], [t('2\'s complement of 01011010', 'الـ ' + O2 + ' للرقم 01011010'), '10100110', '10100101 + 1']]} />
          <${Box} kind="relax" title=${t('By eye', 'بالنظر')}>${S('From the right, copy up to and including the <b>first 1</b>. Invert the rest. 01011<b>10</b>: copy 10, invert 01011 to 10100: <b>1010010</b>.', 'امشي من اليمين وانقل لحد <b>أول 1</b> وهو معاهم، واعكس الباقي:' + L('0101110') + L('10100 + 10 → <b>1010010</b>'))}</${Box}>
          <${Grow} />
          ${S('The scanned lab pages forget a minus ‡: 10110 − 11010 = <b>−00100</b>.', 'صفحات المعمل المصورة ناسية السالب ‡:' + L('10110 − 11010 = <b>−00100</b>'))}`),

        /* ── Lecture 5 ── */
        page(html`
          <${H2}>${t('Databases: never asked, still taught', 'قواعد البيانات: ماجتش، بس متشرحة')}</${H2}>
          ${kv(A ? [['Database', 'مجموعة data <b>منظمة</b>'], ['DBMS', 'برامج بتدير الـ database وبتدي <b>interface</b>'], ['Primary key', 'بيحدد الـ record <b>من غير تكرار</b>'], ['Select', 'بتشيل <b>صفوف</b>'], ['Project', 'بتشيل <b>أعمدة</b>'], ['Join', 'بتجمع جداول'], ['DDL / DML', 'الأولى <b>بتعرّف</b> الـ schema، والتانية <b>بتتعامل</b> مع الـ data'], ['Data mart', 'جزء من الـ data warehouse'], ['OLAP / mining', 'الأولى top-down، والتانية bottom-up']] : [['Database', 'an <b>organized</b> collection of data'], ['DBMS', 'programs that manipulate it and give an <b>interface</b>'], ['Primary key', '<b>uniquely</b> identifies the record'], ['Select', 'eliminates <b>rows</b>'], ['Project', 'eliminates <b>columns</b>'], ['Join', 'combines tables'], ['DDL / DML', '<b>defines</b> the schema / <b>manipulates</b> the data'], ['Data mart', 'a subset of a data warehouse'], ['OLAP / mining', 'top-down, query-driven / bottom-up, discovery-driven']])}
          <${Def}>${X('<b>Hierarchy:</b> bits, characters, fields, records, files, databases.', 'الـ <b>hierarchy</b> من الأصغر:' + L('bits, characters, fields, records, files, databases'))}</${Def}>`, ls(5, 'databases', 'قواعد البيانات')),
        page(fig('ic-sift', 'Selecting takes rows, projecting takes columns', 'الـ selecting للصفوف والـ projecting للأعمدة')),
        page(html`
          ${watch('Database approach: <b>less</b> repeated data, but it is <b>more</b> complex, more expensive and harder to recover after a failure. Two of these in one sentence is the usual trick.', 'الـ database approach تكراره <b>أقل</b>، لكنه أعقد وأغلى، والرجوع بعد العطل أصعب. الفخ إن الجملة تخلط المميزات بالعيوب.')}
          <${Box} kind="exam" title=${PRAC}>${pq('q5a', /Which operation eliminates rows/)}</${Box}>
          <${Hand}>${t('select = rows, project = columns', 'الـ select صفوف، والـ project أعمدة')}</${Hand}>`),

        /* ── Lecture 6 ── */
        page(html`
          <${H2}>${t('Describe the types of topology', 'اوصف أنواع الـ topology')}</${H2}>
          ${S('Final 2021/22, written. Bus against star came in 2023/24.', 'مقالي في فاينال ' + B('2021/22') + '. والمقارنة بين الـ bus والـ star في ' + B('2023/24') + '.')}
          <${Points} id="topo" items=${A ? [['الـ Mesh', 'كل جهاز متوصل <b>بكل جهاز</b>. متينة، بس كابلات و I/O ports كتير.'], ['الـ Star', 'كل جهاز بكابل للـ <b>hub</b>. كابل يقطع؟ جهازه بس. الـ hub يقع؟ الكل يقف.'], ['الـ Bus', '<b>كابل رئيسي واحد</b>. تركيبها سهل، بس لو الكابل اتقطع كله يقف.'], ['الـ Ring', '<b>حلقة مقفولة</b> بـ repeaters. الـ data في اتجاه واحد، وأي قطع ممكن يوقف الشبكة.'], ['الـ Hybrid', '<b>خليط</b> من نوعين أو أكتر، زي star فيها bus.']] : [['Mesh', 'every device to <b>every other</b>. Robust; but much cabling and many I/O ports.'], ['Star', 'each station to a central <b>hub</b>. One link fails: only it. The hub fails: all is dead.'], ['Bus', '<b>one main cable</b>. Easy to install; a break stops all transmission.'], ['Ring', '<b>closed loop</b> with repeaters. One direction; a break can disable the network.'], ['Hybrid', 'a <b>mix</b>, such as a star backbone with a bus network']]} />`, ls(6, 'networks', 'الشبكات')),
        page(fig('ic-cut', 'Cut a cable: who can still talk?', 'اقطع كابل: مين لسه يقدر يتواصل؟')),
        page(html`
          <${H2}>${t('PAN, LAN, MAN, WAN', 'الـ PAN والـ LAN والـ MAN والـ WAN')}</${H2}>
          ${S('Final 2024/25: compare them.', 'فاينال ' + B('2024/25') + ': قارن بينهم.')}
          ${tb(['', t('Covers', 'المساحة'), t('Example', 'مثال'), t('Speed', 'السرعة')], [['PAN', t('a few meters', 'كام متر'), 'Bluetooth', '1 to 10 Mbps'], ['LAN', t('building, campus', 'مبنى أو campus'), t('office network', 'شبكة مكتب'), '100 Mbps to 10 Gbps'], ['MAN', t('city or town', 'مدينة'), t('citywide Wi-Fi', 'الـ Wi-Fi بتاع مدينة'), '100 Mbps to 1 Gbps'], ['WAN', t('country, global', 'دولة أو العالم'), t('the Internet', 'الـ Internet'), '1 Mbps to 100 Gbps']])}
          ${S('<b>Media.</b> PAN: Bluetooth, infrared, Zigbee. LAN: Ethernet or Wi-Fi. MAN: fiber, coaxial or wireless. WAN: fiber, satellite, leased lines.', 'الـ <b>media</b> بالترتيب:' + L('PAN: Bluetooth, infrared, Zigbee') + L('LAN: Ethernet or Wi-Fi') + L('MAN: fiber, coaxial, wireless') + L('WAN: fiber, satellite, leased lines'))}
          <${Grow} />
          <${Hand} red=${true}>${t('the Internet is a WAN, not a LAN', 'الـ Internet يبقى WAN مش LAN')}</${Hand}>`),
        page(html`
          <${H2}>${t('Which device?', 'أنهي جهاز؟')}</${H2}>
          <${Match} id="dev" left=${['NIC', 'Hub', 'Switch', 'Bridge', 'Gateway']} right=${A ? ['بيبعت للجهاز المقصود بس', 'بيوصّل شبكات متشابهة', 'بيوصّل الكمبيوتر بالشبكة', 'بيوصّل شبكات مختلفة', 'بيبعت لكل الأجهزة'] : ['sends to the appropriate device only', 'connects similar networks', 'connects a computer to a network', 'connects different networks', 'sends to all devices']} answer=${[2, 4, 0, 1, 3]} />
          <${Hand}>${t('all five are in the course book (Ch. 7), not in the slides', 'الخمسة في كتاب الكورس (شابتر 7) مش في السلايدات')}</${Hand}>`),

        /* ── Lecture 7 ── */
        page(html`
          <${H2}>${t('What an operating system does', 'نظام التشغيل بيعمل إيه')}</${H2}>
          ${OL(A ? ['وظايف الـ <b>hardware</b> المشتركة', 'الـ <b>user interface</b>', 'الاستقلال عن الـ hardware', 'إدارة <b>الذاكرة</b>', 'إدارة <b>المعالجة</b>', 'التحكم في <b>الوصول</b> للموارد', 'إدارة <b>الملفات</b>'] : ['common <b>hardware</b> functions', 'the <b>user interface</b>', 'hardware independence', '<b>memory</b> management', '<b>processing</b> management', '<b>access</b> to system resources', '<b>file</b> management'])}
          ${kv(A ? [['Multitasking', 'أكتر من <b>برنامج</b> على processor واحد'], ['Time-sharing', 'أكتر من <b>مستخدم</b> على processor واحد'], ['Scalability', 'يستحمل مستخدمين أو مهام أكتر بسهولة']] : [['Multitasking', 'more than one <b>program</b>, single processor'], ['Time-sharing', 'multiple <b>users</b>, single processor'], ['Scalability', 'easy adaptation to more users or tasks']])}
          ${watch('Two papers offer no "multitasking" for "more than one program (task) at one time". The closest choice is <b>Multiprocessing</b>.', 'في ورقتين اختيار multitasking مش موجود أصلًا. أقرب اختيار هو <b>Multiprocessing</b>.')}`, ls(7, 'software', 'الـ software')),
        page(html`
          <${H2}>${t('Three names in every MCQ', 'تلات أسامي في كل اختياري')}</${H2}>
          ${kv(A ? [['BIOS', 'التعليمات اللي الكمبيوتر بياخد بيها <b>input ويطلّع output</b>'], ['Registry', 'هي <b>database</b> عن الـ peripherals والـ software'], ['Driver', 'برنامج utility <b>بيشغّل الـ peripheral</b> صح'], ['POST', 'بيختبر الأجزاء أول ما تفتح'], ['Uninstall', 'بيشيل البرنامج من غير ما يسيب بواقي']] : [['BIOS', 'instructions the computer uses to accept <b>input and output</b>'], ['Registry', 'a <b>database</b> about peripherals and software'], ['Driver', 'a utility that makes <b>peripherals function properly</b>'], ['POST', 'tests the parts at power on'], ['Uninstall', 'removes a program with no pieces left']])}
          <${Def}>${X('<b>Six booting steps:</b> BIOS and setup, POST, the OS loads, system configuration, system utilities, users authenticated.', 'خطوات الـ <b>booting</b> الستة:' + L('1. BIOS and setup, 2. POST') + L('3. OS loads, 4. configuration') + L('5. utilities, 6. authentication'))}</${Def}>`),
        page(html`
          <${H2}>${t('Compiler or assembler?', 'الـ compiler ولا الـ assembler؟')}</${H2}>
          ${S('Final 2023/24: what are the differences?', 'فاينال ' + B('2023/24') + ': إيه الفرق بينهم؟')}
          <${Points} id="cmp" items=${A ? [['التشابه', 'الاتنين <b>translators</b>، وبيطلّعوا machine language.'], ['الـ input', 'الـ compiler بياخد <b>high level</b>، والـ assembler بياخد <b>assembly</b>.'], ['الشغل', 'الـ compiler بيترجم البرنامج <b>كله مرة واحدة</b>.'], ['الجيل', 'الـ assembly هي <b>الجيل التاني</b>.'], ['الحجم ‡', 'سطر high level يبقى تعليمات كتير. وسطر assembly غالبًا تعليمة واحدة.']] : [['The same', 'both are <b>translators</b> and give machine language'], ['Input', 'compiler: a <b>high level</b> program; assembler: an <b>assembly</b> program'], ['Work', 'the compiler translates the <b>whole program at once</b>'], ['Generation', 'assembly is the <b>second generation</b>'], ['Size ‡', 'one high level statement becomes many instructions; one assembly line usually becomes one']]} />
          <${Hand} red=${true}>${t('the interpreter works line by line', 'الـ interpreter بيشتغل سطر سطر')}</${Hand}>`),
        page(fig('ic-translators', 'Watch the three translators work', 'شوف التلات مترجمين وهم شغالين')),

        /* ── Lecture 8 ── */
        page(html`
          <${H2}>${t('Two definitions, ten list items', 'تعريفين وعشر نقط')}</${H2}>
          <${Def}>${X('<b>Algorithm:</b> a sequential solution of any problem. <b>Flowchart:</b> the diagrammatic representation of an algorithm.', 'الـ <b>algorithm</b>: حل متسلسل لأي مشكلة. والـ <b>flowchart</b>: الـ algorithm مرسوم.')}</${Def}>
          ${S('Final 2023/24: advantages and disadvantages of a flowchart.', 'فاينال ' + B('2023/24') + ': مميزات وعيوب الـ flowchart.')}
          <${Points} id="mer" items=${A ? [['المميزات: 6', 'بيشرح المنطق بسهولة، والكود أسرع، وتواصل فعال، ورموز مختلفة، وتوثيق، وسهل نلاقي الـ bugs.'], ['العيوب: 4', 'وقت طويل وملل، وصعب التعديل، وبياخد مساحة في التوثيق، وتحويله لبرنامج صعب.']] : [['Merits: 6', 'easy to explain logic; coding effective and faster; effective communication; different symbols; serves as documentation; easy to detect and remove bugs'], ['Demerits: 4', 'time consuming and monotonous; difficult to maintain; occupies space while documentation; translation to a program is difficult']]} />
          <${UL} items=${A ? ['<b>خصائص الـ algorithm:</b>' + L('finiteness, properly defined, input, output, effectiveness, independent of any language')] : ['<b>Properties of an algorithm:</b> finiteness, properly defined, input, output, effectiveness, independent of any programming language.']} />`, ls(8, 'flowcharts', 'الـ flowcharts')),
        page(fig('ic-symbols', 'The real shapes', 'الأشكال الحقيقية')),
        page(html`
          <${H2}>${t('Which shape is this line?', 'السطر ده شكله إيه؟')}</${H2}>
          <${Pick} id="shp" rows=${[['Input N', 1], ['Count = 1', 2], ['Count <= N ?', 3], ['Print Avg', 1], ['End', 0], ['Avg = (Q1+Q2+Q3)/3', 2]].map(([c, a]) => ({ q: '<code>' + c.replace('<', '&lt;') + '</code>', o: ['oval', 'io', 'proc', 'dec'], a, w: [t('Start and End are ovals.', 'البداية والنهاية oval.'), t('Input and Print are parallelograms.', 'الإدخال والطباعة parallelogram.'), t('A calculation or a stored value is a rectangle.', 'الحساب أو تخزين قيمة rectangle.'), t('A question with Yes and No is a diamond.', 'السؤال اللي ليه Yes و No يبقى diamond.')][a] }))} />`),
        page(html`
          <${H2}>${t('A loop has three parts', 'أي loop فيها تلات أجزاء')}</${H2}>
          <${Code} lines=${[['Count = 1', t('start', 'بداية')], ['While Count <= N do', t('condition', 'شرط')], '  ...', ['  Count = Count + 1', t('change', 'تغيير')], 'End while']} />
          <${UL} items=${A ? ['الـ <b>Sum</b> والـ <b>Count</b> بيبدأوا بـ 0، والضرب بيبدأ بـ <b>1</b>.', 'أي حاجة <b>لكل طالب</b> مكانها <b>جوه</b> الـ loop.', 'قراية N <b>مرة واحدة</b> وقبل الـ loop.'] : ['A <b>sum</b> or a <b>counter of hits</b> starts at 0. A <b>product</b> starts at 1.', 'Anything <b>for each student</b> goes <b>inside</b>.', 'Input N <b>once</b>, before the loop.']} />
          ${watch('Forget <code>Count = Count + 1</code> and the loop <b>never ends</b>. Then it is not even an algorithm: no finiteness.', 'لو نسيت سطر التغيير، الـ loop <b>مش هتخلص</b>. ويبقى مش algorithm أصلًا، لأن مفيش finiteness.')}`),

        /* ── Lecture 9 ── */
        page(html`
          <${H2}>${t('Python 1: not in a paper yet', 'أول جزء Python: لسه ماجاش')}</${H2}>
          ${S('It is in this year\'s labs, so learn to <b>read</b> it. Every output here is a real run.', 'موجود في معامل المادة، فاتعلم <b>تقراه</b>. وكل ناتج هنا من تشغيل حقيقي.')}
          <${Code} lines=${PY.str.src} />
          <${Reveal} id="py1" label=${t('Show the output', 'اعرض الناتج')}><${Code} lines=${PY.str.out} /></${Reveal}>
          <${UL} items=${A ? ['الـ index بيبدأ من <b>0</b>، والأخير ' + B('-1') + '.', 'في الـ slice رقم النهاية <b>مش داخل</b>.', 'الـ <code>input()</code> بيرجّع <b>نص</b> ‡، فاستخدم <code>int()</code> أو <code>float()</code>.', 'الـ <code>int(2.8)</code> بيقص ويطلع 2، والـ <code>ceil(7.3)</code> لفوق ويطلع 8.'] : ['Index starts at <b>0</b>; the last one is <b>-1</b>.', 'The end of a slice is <b>not included</b>.', '<code>input()</code> gives <b>text</b> ‡: wrap it in <code>int()</code> or <code>float()</code>.', '<code>int(2.8)</code> cuts to 2; <code>ceil(7.3)</code> goes <b>up</b> to 8.']} />`, ls(9, 'Python 1', 'أول جزء Python')),
        page(html`
          <${H2}>${t('A list, traced by hand', 'نتتبع list بإيدينا')}</${H2}>
          <${Code} lines=${PY.lst.src} />
          <${Fill} id="lst" w=${128} rows=${[[t('after append (use commas)', 'بعد الـ append (بفواصل)'), '4,8,2,6', 'at the end'], [t('after insert', 'بعد الـ insert'), '4,9,8,2,6', 'at index 1'], [t('after pop', 'بعد الـ pop'), '4,9,2,6', 'index 2 was 8']]} />
          ${kv(A ? [['remove(v)', 'بيشيل <b>قيمة</b>'], ['pop(i)', 'بيشيل بالـ <b>index</b>'], ['reverse()', 'بيقلب الترتيب بس'], ['d["k"]', 'قيمة الـ <b>key</b> في dictionary']] : [['remove(v)', 'removes a <b>value</b>'], ['pop(i)', 'removes by <b>index</b>'], ['reverse()', 'turns the order, no sorting'], ['d["k"]', 'dictionary: value of a <b>key</b>']])}`),
        page(fig('ic-list-ops', 'Run each line and watch the list', 'شغّل كل سطر وشوف الـ list')),

        /* ── Lecture 10 ── */
        page(html`
          <${H2}>${t('Python 2: your flowchart, typed', 'تاني جزء Python: الـ flowchart مكتوب')}</${H2}>
          ${S('Final 2021/22 "Tall or Short", in Python (run for 180, 160.5 and −5):', 'سؤال Tall و Short بتاع ' + B('2021/22') + ' بالـ Python (شغّلناه بـ ' + B('180, 160.5, -5') + '):')}
          <${Code} lines=${PY.tall.src} />
          <${Code} lines=${PY.tall.out} />
          <${UL} items=${A ? ['الـ <b>diamond</b> بقى <code>if</code>، وفرع No بقى <code>elif</code> أو <code>else</code>.', 'بعد الـ <code>:</code> لازم <b>مسافة</b>.'] : ['A <b>diamond</b> becomes <code>if</code>; its No branch becomes <code>elif</code> or <code>else</code>.', 'After the <code>:</code> you must <b>indent</b>.']} />`, ls(10, 'Python 2', 'تاني جزء Python')),
        page(html`
          <${H2}>${t('You are Python', 'اعمل نفسك Python')}</${H2}>
          <${Code} lines=${PY.loop.src} />
          <${Fill} id="pyl" w=${96} rows=${[[t('Numbers printed by the loop (with commas)', 'الأرقام اللي الـ loop طبعتها (بفواصل)'), PY.loop.out[0].trim().split(' ').join(','), 'range(1, 10, 2) = 1 3 5 7 9'], [t('Last line', 'آخر سطر'), PY.loop.out[1], 'n * n with n = 7']]} />
          ${kv(A ? [['range(6)', 'من 0 لـ 5'], ['break', 'بيخرج من الـ loop'], ['continue', 'بيسيب لفة واحدة'], ['return', 'بيرجّع قيمة. الـ print بيعرض بس.']] : [['range(6)', '0 to 5: the stop is not included'], ['break', 'ends the loop'], ['continue', 'skips one round'], ['return', 'gives a value back; print only shows it']])}
          <${Grow} />`),

        /* ── the problems that always come up: numbers ── */
        page(html`
          <${H1}>${t('The problems that always come up', 'المسايل اللي بتيجي كل مرة')}</${H1}>
          ${S('Solve on paper, then type your answer and press Check. The last tab is ours.', 'حل على الورق، واكتب إجابتك ودوس صحّح. وآخر زرار مسألة من عندنا.')}
          <${H2}>${t('First: which method?', 'الأول: أنهي طريقة؟')}</${H2}>
          <${Pick} id="which" rows=${[
            { q: B('(665)<sub>10</sub> → octal'), o: A ? ['نقسم على 8', 'نضرب في الخانات', 'مجموعات 3'] : ['divide by 8', 'digit × place', 'groups of 3'], a: 0, w: t('From decimal: repeated division by the new base.', 'من العشري: قسمة متكررة على الـ base الجديد.') },
            { q: B('(4056)<sub>8</sub> → decimal'), o: A ? ['نقسم على 8', 'نضرب في الخانات', 'مجموعات 3'] : ['divide by 8', 'digit × place', 'groups of 3'], a: 1, w: t('To decimal: multiply by the places and add.', 'للعشري: اضرب في قيمة الخانات واجمع.') },
            { q: B('(BF0)<sub>16</sub> → binary'), o: A ? ['مجموعات 3', 'مجموعات 4', 'نقسم على 2'] : ['groups of 3', 'groups of 4', 'divide by 2'], a: 1, w: t('One hexadecimal digit is 4 bits.', 'كل رقم hexadecimal بـ 4 خانات binary.') }]} />`, t('Exam problems · conversions', 'مسايل الامتحان · التحويلات')),

        page(html`
          <${H2}>${t('Binary to decimal', 'من binary لـ decimal')}</${H2}>
          ${S('The most repeated conversion: four papers. Tap the places that count, then type the total.', 'أكتر تحويل بيتكرر: في 4 ورقات. دوس على الخانات اللي بتتحسب، واكتب المجموع.')}
          <${Weigh} id="w2d" sets=${[{ tab: '25/26', s: '100001.101', done: '33 + 0.625' }, { tab: '23/24', s: '10001111011', done: t('Eleven bits start at 1024.', 'الرقم 11 خانة، فأول خانة بـ 1024.') }, { tab: '22/23', s: '10100.1101', done: '20 + 0.8125' }, { tab: t('Mid', 'ميد'), s: '11000101', done: '128 + 64 + 4 + 1' }, { tab: OURS, s: '11010.011', done: '26 + 0.375' }]} />
          <${Grow} />
          ${watch('After the point: 0.5, 0.25, 0.125, 0.0625. <b>Not</b> 2, 4, 8.', 'بعد العلامة: ' + B('0.5, 0.25, 0.125, 0.0625') + ' <b>ومش</b> 2 و 4 و 8.')}`),

        page(html`
          <${H2}>${t('Decimal to octal and hexadecimal', 'من decimal لـ octal و hexadecimal')}</${H2}>
          ${S('Fill quotient and remainder, then read the remainders <b>upwards</b>.', 'املا ناتج القسمة والباقي، وبعدين اقرا البواقي <b>لفوق</b>.')}
          <${Ladder} id="d2b" sets=${[{ tab: '25/26', n: 665, base: 8, q: true, done: '512 + 2×64 + 3×8 + 1 = 665' }, { tab: '22/23', n: 1245, base: 16, q: true, done: '4×256 + 13×16 + 13 = 1245' }, { tab: OURS, n: 500, base: 8, q: true, done: '7×64 + 6×8 + 4 = 500' }]} />
          <${Grow} />
          ${watch('In 1245 the remainder is <b>13</b>: write <b>D</b>, never 13. Two digits in one place change the number.', 'في 1245 الباقي <b>13</b>، ويتكتب <b>D</b>. لو كتبت 13 الرقم كله هيتغير.')}`),

        page(html`
          <${H2}>${t('Decimal to binary: the whole part', 'من decimal لـ binary: العدد الصحيح')}</${H2}>
          <${Ladder} id="d2w" sets=${[{ tab: '23/24', n: 243, base: 2, done: t('The paper has 243.50. The .5 gives one digit: 0.5 × 2 = 1.0. Answer: <b>11110011.1</b>', 'الورقة فيها 243.50، والكسر بيطلع خانة واحدة:' + L('0.5 × 2 = 1.0') + L('<b>11110011.1</b>')) }, { tab: t('Mid', 'ميد'), n: 1247, base: 2, done: t('The paper has 1247.20: the fraction is on the next page.', 'الورقة فيها 1247.20، والكسر في الصفحة الجاية.') }, { tab: OURS, n: 90, base: 2, done: '64 + 16 + 8 + 2 = 90' }]} />`),

        page(html`
          <${H2}>${t('Fractions, and octal to decimal', 'الكسور، ومن octal لـ decimal')}</${H2}>
          ${S('<b>Midterm 2023/24:</b> the .20 of 1247.20. Which digit comes out of each line?', '<b>ميدتيرم ' + B('2023/24') + '</b>: الكسر 0.20. أنهي رقم بيطلع من كل سطر؟')}
          <${Fill} id="frac" w=${60} rows=${[['0.2 × 2 = 0.4', '0'], ['0.4 × 2 = 0.8', '0'], ['0.8 × 2 = 1.6', '1'], ['0.6 × 2 = 1.2', '1', '0.2 again: 0011 repeats, write …']]} />
          ${S('<b>Final 2025/26:</b> (4056)<sub>8</sub> to decimal.', '<b>فاينال ' + B('2025/26') + '</b>: حوّل ' + B('(4056)<sub>8</sub>') + ' للعشري.')}
          <${Fill} id="o2d" w=${80} rows=${[['4 × 512', '2048'], ['5 × 8 + 6 × 1', '46'], [t('Total', 'المجموع'), '2094']]} />`),

        page(html`
          <${H2}>${t('Regroup the bits', 'قسّم الـ bits من جديد')}</${H2}>
          <${Groups} id="grp" sets=${[{ tab: '23/24', s: '532', from: 8, to: 16, done: '5×64 + 3×8 + 2 = 346 = 256 + 5×16 + 10' }, { tab: t('Mid', 'ميد'), s: '360', from: 8, to: 16, done: '3×64 + 6×8 = 240 = 15×16' }, { tab: '21/22', s: 'ABC25', from: 16, to: 8, done: t('Both are 703525 in decimal.', 'الاتنين بالعشري 703525.') }, { tab: OURS, s: '7A4', from: 16, to: 8, done: '1956' }]} />
          <${Grow} />
          ${watch('The copy we have of the 2023/24 paper is filled in with <b>157</b> for (532)<sub>8</sub>. The decimal check catches it: 157 in hexadecimal is 343, not 346.', 'النسخة اللي عندنا من ورقة ' + B('2023/24') + ' متحلولة <b>157</b>. التأكد بالعشري بيكشفها: دي قيمتها 343، والمطلوب 346.')}`),

        /* ── arithmetic ── */
        page(html`
          <${H2}>${t('Binary addition', 'جمع الـ binary')}</${H2}>
          ${S('Tap a cell to change it. The carry row shows the 1 that <b>arrived</b> in that column.', 'دوس على الخانة عشان تغيّرها. صف الـ carry فيه الـ 1 اللي <b>وصل</b> للعمود.')}
          <${Col} id="add" sets=${[{ tab: '25/26', a: '10101', b: '10001', op: '+', base: 2, done: '21 + 17 = 38' }, { tab: OURS, a: '110110', b: '11011', op: '+', base: 2, done: '54 + 27 = 81' }, { tab: OURS + ' 2', a: '101.10', b: '011.11', op: '+', base: 2, done: '5.5 + 3.75 = 9.25' }]} />
          <${Grow} />
          <${Talk} who="lens">${X('Show the <b>carry row</b> and the <b>decimal check</b>. Then a small slip is easy to see.', 'اكتب <b>صف الـ carry</b> و <b>التأكد بالعشري</b>. كده أي غلطة صغيرة هتبان.')}</${Talk}>`, t('Exam problems · arithmetic', 'مسايل الامتحان · الحساب')),

        page(html`
          <${H2}>${t('Binary subtraction by borrowing', 'طرح الـ binary بالاستلاف')}</${H2}>
          ${S('In the borrow row write the <b>new value</b> of each digit that changed: 0, 1 or 2.', 'في صف الـ borrow اكتب <b>القيمة الجديدة</b> لكل رقم اتغير: 0 أو 1 أو 2.')}
          <${Col} id="sub" sets=${[{ tab: '25/26', a: '110011', b: '010110', op: '−', base: 2, done: '51 − 22 = 29' }, { tab: OURS, a: '110100', b: '001111', op: '−', base: 2, done: '52 − 15 = 37' }]} />
          <${Grow} />
          <${Hand}>${t('0 next door? keep walking left to the first 1', 'جارك 0؟ كمل شمال لحد أول 1')}</${Hand}>`),

        page(html`
          <${H2}>${t('The 2\'s complement, positive', 'الـ ' + O2 + '، ناتج موجب')}</${H2}>
          <${Steps} id="tw1" ask=${t('<b>Final 2024/25:</b> (101101011)<sub>2</sub> − (11010101)<sub>2</sub>', '<b>فاينال ' + B('2024/25') + '</b>' + L('(101101011)<sub>2</sub> − (11010101)<sub>2</sub>'))} steps=${[
            { q: t('9 digits minus 8 digits. Write the second number first as:', 'أول رقم 9 خانات والتاني 8. نكتب التاني الأول:'), o: ['110101010', '011010101', '11010101'], a: 1, w: ['2nd:  011010101'], h: [t('That added the zero on the right and doubled the number.', 'كده الصفر على اليمين والرقم اتضاعف.'), null, t('Still 8 digits. The lengths must be equal.', 'لسه 8 خانات. لازم الطول يتساوى.')] },
            { q: t('Its 1\'s complement?', 'هات الـ ' + O1 + ' بتاعه:'), o: ['100101010', '010010100', '100101011'], a: 0, w: ["1's:  100101010"], h: [null, t('That inverts the <b>first</b> number.', 'ده عكس الرقم <b>الأول</b>.'), t('That already has the + 1 in it.', 'ده مضاف عليه 1 خلاص.')] },
            { q: t('Add 1 to get the 2\'s complement:', 'اجمع 1 عشان يبقى ' + O2 + ':'), o: ['100101010', '100101100', '100101011'], a: 2, w: ["2's:  100101011"], h: [t('Nothing was added.', 'مفيش حاجة اتجمعت.'), t('That is + 2.', 'كده جمعت 2.'), null] },
            { q: t('Add it to the first number:', 'اجمعه على الرقم الأول:'), o: ['1010010110', '1010010100', '1000010110'], a: 0, w: ['      101101011', '    + 100101011', '    -----------', '     1010010110'], h: [null, t('Start again: 1 + 1 = 10, then 1 + 1 + 1 = 11.', 'من الأول:' + L('1 + 1 = 10') + L('1 + 1 + 1 = 11')), t('One carry was lost in the middle.', 'فيه carry ضاع في النص.')] },
            { q: t('Ten digits: the final carry is 1. So:', 'طلع 10 خانات، يعني الـ final carry بـ 1. يبقى:'), o: A ? ['موجب: احذفه', 'موجب: اجمعه', 'سالب'] : ['positive: drop it', 'positive: add it', 'negative'], a: 0, w: ['= 10010110   (363 − 213 = 150)'], h: [null, t('Adding it belongs to the 1\'s complement method.', 'الجمع ده في طريقة الـ ' + O1 + '.'), t('Negative needs a final carry of 0.', 'السالب لما الـ final carry يبقى 0.')] }]}
            res=${t('Positive, so the carry is dropped: <b>(10010110)<sub>2</sub></b>. The check: 128 + 16 + 4 + 2 = 150.', 'موجب، فحذفنا الـ carry. ونتأكد:' + L('<b>(10010110)<sub>2</sub></b>') + L('128 + 16 + 4 + 2 = 150'))} />`),

        page(html`
          <${H2}>${t('The 2\'s complement, negative', 'الـ ' + O2 + '، ناتج سالب')}</${H2}>
          ${S('<b>Final 2024/25:</b> 11010111 − 101101011', '<b>فاينال ' + B('2024/25') + '</b>' + L('11010111 − 101101011'))}
          <${Fill} id="tw2" w=${118} rows=${[[t('2\'s complement of 101101011', 'الـ ' + O2 + ' للتاني'), '010010101'], [t('011010111 + that', 'اجمعه على 011010111'), '101101100'], [t('Final carry', 'الـ final carry'), '0'], [t('2\'s complement of the sum, with its sign', 'الـ ' + O2 + ' للمجموع بإشارته'), '-10010100', '215 − 363 = −148']]} />
          ${S('<b>Ours:</b> 10011 − 11100', '<b>من عندنا:</b>' + L('10011 − 11100'))}
          <${Fill} id="tw3" w=${118} rows=${[[t('2\'s complement of 11100', 'الـ ' + O2 + ' للتاني'), '00100'], [t('10011 + that', 'اجمعه على 10011'), '10111'], [t('Answer, with its sign', 'الناتج بإشارته'), '-1001', '19 − 28 = −9']]} />`),

        page(html`
          <${H2}>${t('Multiply: rows, shifts, then add', 'الضرب: صفوف متزحلقة وبعدين جمع')}</${H2}>
          ${S('<b>Final 2022/23:</b> 1001 × 1101. Write each row <b>with its shift zeros</b>.', '<b>فاينال ' + B('2022/23') + '</b>. اكتب كل صف <b>بأصفار الزحلقة</b>:' + L('1001 × 1101'))}
          <${Fill} id="mu1" w=${104} ltr=${true} rows=${[['1001 × 1', '1001'], ['1001 × 0, shift 1', '00000'], ['1001 × 1, shift 2', '100100'], ['1001 × 1, shift 3', '1001000'], ['sum', '1110101', '9 × 13 = 117']]} />
          <${Fill} id="mu2" w=${104} ltr=${true} rows=${[['1011 × 110 (ours)', '1000010', '11 × 6 = 66'], ['10.1 × 1.1 (ours)', '11.11', '2.5 × 1.5 = 3.75']]} />`),

        page(html`
          <${H2}>${t('Multiply with a point', 'الضرب لما يكون فيه كسر')}</${H2}>
          ${S('<b>Final 2024/25:</b> 1101.01 × 101.1. Forget the points: 110101 × 1011.', '<b>فاينال ' + B('2024/25') + '</b>. انسى العلامات الأول:' + L('1101.01 × 101.1') + L('110101 × 1011'))}
          <${Fill} id="mu3" w=${118} ltr=${true} rows=${[['110101 × 1', '110101'], ['× 1, shift 1', '1101010'], ['× 0, shift 2', '00000000'], ['× 1, shift 3', '110101000'], ['sum', '1001000111'], ['places after the points', '3', '2 + 1'], ['answer', '1001000.111', '13.25 × 5.5 = 72.875']]} />
          <${Hand} red=${true}>${t('skip the zero row, never its shift', 'سيب صف الأصفار، بس مش زحلقته')}</${Hand}>`),

        page(html`
          <${H2}>${t('Long division ‡', 'القسمة المطولة ‡')}</${H2}>
          <${Steps} id="div" ask=${t('<b>Final 2024/25:</b> (1101)<sub>2</sub> / (100)<sub>2</sub>', '<b>فاينال ' + B('2024/25') + '</b>' + L('(1101)<sub>2</sub> / (100)<sub>2</sub>'))} steps=${[
            { q: t('Take 110. Does 100 fit?', 'خد أول 3 أرقام، 110. الـ 100 تدخل؟'), o: A ? ['أيوه: 1 ونطرح', 'لأ: 0'] : ['yes: 1, subtract', 'no: 0'], a: 0, w: ['110 − 100 = 10       quotient 1'], h: [null, t('6 is not smaller than 4, so it fits.', 'الـ 6 مش أصغر من 4، فهي بتدخل.')] },
            { q: t('Bring down 1: now 101. Does 100 fit?', 'نزّل 1 يبقى 101. الـ 100 تدخل؟'), o: A ? ['أيوه: 1 ونطرح', 'لأ: 0'] : ['yes: 1, subtract', 'no: 0'], a: 0, w: ['101 − 100 = 1        quotient 11'], h: [null, t('5 is bigger than 4: it fits.', 'الـ 5 أكبر من 4، فهي بتدخل.')] },
            { q: t('No digits left, but 1 remains:', 'الأرقام خلصت وباقي 1:'), o: A ? ['العلامة ونزّل أصفار', 'ارمي الباقي'] : ['point, bring down zeros', 'throw it away'], a: 0, w: ['point: 10            quotient 11.'], h: [null, t('Then the answer is 3, not 3.25. At least write "remainder 1".', 'كده الناتج 3 مش 3.25. على الأقل اكتب إن الباقي 1.')] },
            { q: t('10: does 100 fit?', 'معانا 10. الـ 100 تدخل؟'), o: A ? ['أيوه: 1', 'لأ: 0 ونزّل صفر'] : ['yes: 1', 'no: 0, bring down 0'], a: 1, w: ['10 < 100             quotient 11.0', '100 − 100 = 0        quotient 11.01'], h: [t('2 is smaller than 4: write 0 first.', 'الـ 2 أصغر من 4: اكتب 0 الأول.'), null] }]}
            res=${t('<b>(11.01)<sub>2</sub></b>, and 13 / 4 = 3.25. Quick way: 100 is 4, so move the point <b>2 places left</b>.', 'الناتج <b>' + B('(11.01)<sub>2</sub>') + '</b> و 13 على 4 بـ 3.25. الطريق السريع: حرّك العلامة <b>خانتين شمال</b>.')} />
          ${S('<b>Ours:</b> 10110 ÷ 100', '<b>من عندنا:</b>' + L('10110 ÷ 100'))}
          <${Fill} id="dv2" w=${118} ltr=${true} rows=${[['answer', '101.1', '22 / 4 = 5.5']]} />`),

        page(html`
          <${H2}>${t('Octal and hexadecimal addition', 'جمع الـ octal والـ hexadecimal')}</${H2}>
          ${S('The first two tabs are the <b>Final 2022/23</b>, and both were in Sheet 2.', 'أول اتنين من <b>فاينال ' + B('2022/23') + '</b>، وكانوا في الشيت التاني.')}
          <${Col} id="oha" sets=${[{ tab: 'Octal', a: '5471', b: '3754', op: '+', base: 8, done: '2873 + 2028 = 4901' }, { tab: 'Hex', a: '5BA9', b: 'D058', op: '+', base: 16, done: '23465 + 53336 = 76801' }, { tab: t('Ours 8', 'عندنا 8'), a: '6437', b: '2165', op: '+', base: 8, done: '3359 + 1141 = 4500' }, { tab: t('Ours 16', 'عندنا 16'), a: '3F8C', b: '0A97', op: '+', base: 16, done: '16268 + 2711 = 18979' }]} />
          <${Grow} />
          ${watch('Octal: 7 + 5 = 12, and 12 − 8 = <b>4</b>, carry 1. Do not write 2: that is decimal thinking.', 'في الـ octal: ' + B('7 + 5 = 12') + ' و ' + B('12 − 8 = 4') + '، ونشيل 1. لو كتبت 2 يبقى بتجمع عشري.')}`),

        page(html`
          <${H2}>${t('Octal and hexadecimal subtraction', 'طرح الـ octal والـ hexadecimal')}</${H2}>
          ${S('Not in a final yet, but in <b>Sheet 2</b>. The borrow row is in <b>decimal</b>: 9 + 16 = 25.', 'لسه ماجاش في فاينال، بس في <b>الشيت التاني</b>. صف الـ borrow <b>بالعشري</b>: ' + B('9 + 16 = 25'))}
          <${Col} id="ohs" sets=${[{ tab: 'Octal', a: '6225', b: '3276', op: '−', base: 8, done: '3221 − 1726 = 1495' }, { tab: 'Hex', a: 'A5B9', b: '580D', op: '−', base: 16, done: '42425 − 22541 = 19884' }, { tab: t('Ours 8', 'عندنا 8'), a: '5032', b: '1647', op: '−', base: 8, done: '2586 − 935 = 1651' }, { tab: t('Ours 16', 'عندنا 16'), a: 'C40E', b: '2B5F', op: '−', base: 16, done: '50190 − 11103 = 39087' }]} />
          <${Grow} />
          <${Hand}>${t('check without decimal: result + second = first', 'للتأكد: الناتج مع التاني يرجّعوا الأول')}</${Hand}>`),

        /* ── design ── */
        page(html`
          <${H2}>${t('How to answer a design question', 'إزاي تجاوب سؤال التصميم')}</${H2}>
          ${OL(A ? ['حط خط تحت <b>المدخلات والمخرجات</b>.', 'اكتب <b>المعادلة</b>.', 'اكتب الـ <b>pseudocode</b>، سطر سطر.', '<b>ارسم</b> شكل لكل سطر.', '<b>جرّب</b> بأرقام سهلة.'] : ['Underline the <b>inputs and outputs</b>.', 'Write the <b>formula</b>.', 'Write the <b>pseudocode</b>, line by line.', '<b>Draw</b> one shape for each line.', '<b>Test</b> with easy numbers.'])}
          ${tb([t('The words', 'الكلام اللي في السؤال'), t('What you draw', 'اللي هترسمه')], A ? [['كلمة ' + B('prompt for'), 'طباعة رسالة، وبعدها إدخال'], ['كلمة ' + B('if, check, or else'), 'شكل diamond بفرعين'], ['كلمة ' + B('for N students, each, all'), 'الـ loop: بداية وشرط وتغيير'], ['كلمة ' + B('display'), 'شكل parallelogram']] : [['prompt for', 'Print a message, <b>then</b> Input'], ['if, check, or else', 'a diamond with two exits'], ['for N students, each, all', 'a loop: start, condition, change'], ['display', 'a parallelogram']])}
          ${watch('The question asks for the flowchart <b>and</b> the pseudocode. One of them alone loses about half the marks (our estimate).', 'السؤال بيطلب الـ flowchart <b>والـ</b> pseudocode. واحد بس معناه تخسر حوالي نص الدرجة (تقديرنا).')}`, t('Exam problems · design', 'مسايل الامتحان · التصميم')),

        page(html`
          <${H2}>${t('A piece of land', 'قطعة أرض')}</${H2}>
          <${Steps} id="land" ask=${t('<b>Final 2025/26, 10 marks:</b> read the length and width of a piece of land as integers, calculate and display the area.', '<b>فاينال ' + B('2025/26') + '، 10 درجات:</b> اقرا طول وعرض قطعة أرض (أعداد صحيحة)، واحسب المساحة واعرضها.')} pre=${[['oval', 'Start']]} steps=${[
            { q: t('The user must know what to type:', 'المستخدم لازم يعرف يكتب إيه:'), o: ['Print "Enter length and width"', 'Area = Length * Width'], a: 0, w: [['io', 'Print "Enter length and width"']], h: [null, t('Length and Width have no values yet.', 'الطول والعرض لسه مالهمش قيم.')] },
            { q: t('Next line, and its shape?', 'السطر اللي بعده بأنهي شكل؟') + ' <code>Input Length, Width</code>', o: ['proc', 'io', 'dec'], a: 1, w: [['io', 'Input Length, Width']], h: [t('A rectangle is for calculations.', 'الـ rectangle للحسابات.'), null, t('A diamond asks a Yes or No question.', 'الـ diamond لسؤال Yes أو No.')] },
            { q: t('Now the process:', 'دلوقتي العملية:'), o: ['Length * Width = Area', 'Area = Length * Width'], a: 1, w: [['proc', 'Area = Length * Width']], h: [t('The variable that receives the value goes on the <b>left</b>.', 'المتغير اللي بيستلم القيمة على <b>الشمال</b>.'), null] },
            { q: t('And the end:', 'والنهاية:'), o: ['Print "Area = ", Area', 'End'], a: 0, w: [['io', 'Print "Area = ", Area'], ['oval', 'End']], h: [null, t('Then nobody sees the area.', 'كده محدش هيشوف المساحة.')] }]}
            res=${t('Test: 20 and 15 give <b>Area = 300</b>. Six shapes: ovals, parallelograms and one rectangle.', 'جرّب: 20 و 15 يطلعوا <b>300</b>. ست أشكال: oval و parallelogram و rectangle واحد.')} />`),

        page(html`
          <${H2}>${t('Rectangle and circle', 'المستطيل والدايرة')}</${H2}>
          <${Steps} id="circ" ask=${t('<b>Final 2024/25, 9 marks:</b> prompt for a rectangle\'s length and width and a circle\'s radius; display the two areas and the circumference.', '<b>فاينال ' + B('2024/25') + '، 9 درجات:</b> اطلب طول وعرض مستطيل ونص قطر دايرة، واعرض المساحتين والمحيط.')} pre=${[['oval', 'Start'], ['io', 'Print "Enter length, width"'], ['io', 'Input Length, Width']]} steps=${[
            { q: t('The radius: "prompt for" and "receive"', 'نص القطر: نطلبه ونستلمه'), o: A ? ['شكلين', 'شكل واحد'] : ['two shapes', 'one shape'], a: 0, w: [['io', 'Print "Enter radius"'], ['io', 'Input Radius'], ['proc', 'RectArea = Length * Width']], h: [null, t('Prompting prints; receiving inputs. Two parallelograms.', 'الطلب طباعة والاستلام إدخال، يعني اتنين parallelogram.')] },
            { q: t('Area of the circle:', 'مساحة الدايرة:'), o: ['2 * 3.14 * Radius', '3.14 * Radius^2'], a: 1, w: [['proc', 'CircArea = 3.14 * Radius^2']], h: [t('That is the circumference.', 'ده المحيط.'), null] },
            { q: t('Circumference:', 'المحيط:'), o: ['2 * 3.14 * Radius', '3.14 * Radius'], a: 0, w: [['proc', 'Circum = 2 * 3.14 * Radius']], h: [null, t('That is half of it.', 'ده نصه بس.')] },
            { q: t('How many values to print?', 'هنطبع كام قيمة؟'), o: ['1', '2', '3'], a: 2, w: [['io', 'Print RectArea, CircArea,'], ['', '      Circum'], ['oval', 'End']], h: [t('The question asks for three.', 'السؤال طالب تلاتة.'), t('And the circumference?', 'والمحيط فين؟'), null] }]}
            res=${t('Test: 5, 4 and radius 10 give <b>20, 314, 62.8</b>.', 'جرّب بـ 5 و 4 ونص قطر 10:' + L('<b>20, 314, 62.8</b>'))} />`),

        page(html`
          <${H2}>${t('Three quizzes, N students', 'تلات كويزات لـ N طالب')}</${H2}>
          <${Steps} id="nst" ask=${t('<b>Final 2025/26, 10 marks:</b> average of 3 quizzes for each of N students; "Passed" if ≥ 20, else "Failed".', '<b>فاينال ' + B('2025/26') + '، 10 درجات:</b> متوسط 3 كويزات لكل طالب من N، و Passed لو 20 أو أكتر، وإلا Failed.')} pre=${[['oval', 'Start']]} steps=${[
            { q: t('Before the loop:', 'قبل الـ loop:'), o: ['Input N, Count = 1', 'Input Quiz1, Quiz2, Quiz3'], a: 0, w: [['io', 'Input N'], ['proc', 'Count = 1']], h: [null, t('Then only one student is ever read.', 'كده هتقرا طالب واحد بس.')] },
            { q: t('The loop runs while:', 'الـ loop شغالة طول ما:'), o: ['Count < N', 'Count <= N', 'Count = N'], a: 1, w: [['dec', 'While Count <= N do'], ['io', '  Input Quiz1, Quiz2, Quiz3']], h: [t('Starting at 1, that loses the last student.', 'إحنا بدأنا بـ 1، فآخر طالب هيضيع.'), null, t('False at once when N is not 1.', 'هيبقى غلط من أول لفة لو N مش 1.')] },
            { q: t('The average:', 'المتوسط:'), o: ['Quiz1+Quiz2+Quiz3/3', '(Quiz1+Quiz2+Quiz3)/3'], a: 1, w: [['proc', '  Avg = (Quiz1+Quiz2+Quiz3)/3'], ['io', '  Print Avg'], ['dec', '  If Avg >= 20 then']], h: [t('Without brackets only Quiz3 is divided.', 'من غير أقواس هتقسم Quiz3 بس.'), null] },
            { q: t('Print the word, then one more line inside:', 'اطبع الكلمة، وفاضل سطر جوه الـ loop:'), o: ['Input N', 'Count = Count + 1'], a: 1, w: [['io', '    Print "Passed"'], ['', '  Else'], ['io', '    Print "Failed"'], ['proc', '  Count = Count + 1'], ['oval', 'End']], h: [t('N is read once only, before the loop.', 'الـ N بتتقري مرة واحدة قبل الـ loop.'), null] }]}
            res=${t('After the change, the arrow goes <b>back up</b> to the diamond. Its No exit goes to End.', 'بعد التغيير السهم <b>يرجع لفوق</b> للـ diamond. وفرع No بيروح للنهاية.')} />`),
        page(fig('ic-run-exams-1', 'The same answer, drawn and running', 'نفس الإجابة مرسومة وشغالة')),
        page(html`
          <${H2}>${t('Test it, and write the test', 'جرّبها، واكتب التجربة')}</${H2}>
          ${S('N = 2. Marks: 18, 22, 23, then 10, 20, 15. Fill the trace.', 'عندنا طالبين. الدرجات:' + L('18, 22, 23') + L('10, 20, 15'))}
          <${Grid} id="tr1" head=${['Count', 'Count <= 2'.replace('<', '&lt;'), 'Avg', 'Avg >= 20'.replace('>', '&gt;')]} cols=${[20, 28, 22, 30]} rows=${[['1', 'Yes', { a: '21' }, { a: 'Yes' }], [{ a: '2' }, 'Yes', { a: '15' }, { a: 'No' }], [{ a: '3' }, { a: 'No' }, '', '']]} done=${t('It prints 21 Passed, 15 Failed.', 'هيطبع: 21 و Passed، وبعدها 15 و Failed.')} />
          ${S('Write Yes or No for the conditions. The same algorithm typed in Python, a real run:', 'اكتب Yes أو No في أعمدة الشرط. ونفس الـ algorithm بالـ Python، تشغيل حقيقي:')}
          <${Code} lines=${PY.nstud.out} />
          <${Hand}>${t('the diamond became while and if', 'الـ diamond بقى while و if')}</${Hand}>`),

        page(html`
          <${H2}>${t('The largest of four', 'أكبر رقم في أربعة')}</${H2}>
          <${Steps} id="max" ask=${t('<b>Final 2023/24:</b> read four numbers and print the largest.', '<b>فاينال ' + B('2023/24') + ':</b> اقرا أربع أرقام واطبع الأكبر.')} pre=${[['oval', 'Start'], ['io', 'Input N1, N2, N3, N4']]} steps=${[
            { q: t('Start MAX with:', 'نبدأ MAX بـ:'), o: ['MAX = 0', 'MAX = N1'], a: 1, w: [['proc', 'MAX = N1']], h: [t('If all four are negative it prints 0, which nobody entered.', 'لو الأربعة سالبين هيطبع 0، ومحدش دخّله.'), null] },
            { q: t('Then compare N2:', 'وبعدين نقارن N2:'), o: ['If N2 > N1 then MAX = N1', 'If N2 > MAX then MAX = N2'], a: 1, w: [['dec', 'If N2 > MAX then MAX = N2']], h: [t('That stores the smaller one.', 'كده خزّنت الأصغر.'), null] },
            { q: t('How many diamonds in the end?', 'هيبقى فيه كام diamond في الآخر؟'), o: ['2', '3', '4'], a: 1, w: [['dec', 'If N3 > MAX then MAX = N3'], ['dec', 'If N4 > MAX then MAX = N4'], ['io', 'Print "The largest is", MAX'], ['oval', 'End']], h: [t('N3 and N4 need one each.', 'كل واحد من N3 و N4 محتاج واحد.'), null, t('N1 is already in MAX.', 'الـ N1 موجود في MAX خلاص.')] }]}
            res=${t('Test 7, 12, 5, 9: MAX goes 7, 12, 12, 12. It prints <b>12</b>.', 'جرّب:' + L('7, 12, 5, 9') + L('MAX = 7, 12, 12, <b>12</b>'))} />
          ${S('Ours: MAX after each step for −3, −8, −1, −6 (use commas)', 'من عندنا: قيم MAX بعد كل خطوة (بفواصل) للأرقام:' + L('−3, −8, −1, −6'))}
          <${Fill} id="mx2" w=${128} ltr=${true} rows=${[['MAX', '-3,-3,-1,-1', 'with MAX = 0 it would print 0']]} />`),

        page(html`
          <${H2}>${t('N factorial', 'مضروب N')}</${H2}>
          <${Steps} id="fac" ask=${t('<b>Final 2022/23, 13 marks:</b> N! = 1 × 2 × 3 × … × N.', '<b>فاينال ' + B('2022/23') + '، 13 درجة:</b>' + L('N! = 1 × 2 × 3 × … × N'))} steps=${[
            { q: t('Part a: input, output and process?', 'الجزء a: الـ input والـ output والـ process؟'), o: A ? ['ندخل N ونطلّع Fact', 'ندخل Fact ونطلّع N'] : ['in: N, out: Fact', 'in: Fact, out: N'], a: 0, w: ['In: N    Out: Fact', 'Process: Fact = Fact * I, I = 1..N'], h: [null, t('The user knows N and wants N!', 'المستخدم عارف N وعايز المضروب.')] },
            { q: t('Fact starts at:', 'الـ Fact بتبدأ بـ:'), o: ['0', '1', 'N'], a: 1, w: [['oval', 'Start'], ['io', 'Print "Enter N"'], ['io', 'Input N'], ['proc', 'Fact = 1'], ['proc', 'I = 1']], h: [t('0 times anything is 0.', 'أي حاجة في 0 بـ 0.'), null, t('Then N is multiplied twice.', 'كده N هتتضرب مرتين.')] },
            { q: t('Inside "While I <= N":', 'جوه الـ loop لحد N، بالترتيب:').replace('<=', '&lt;='), o: ['Fact = Fact * I, I = I + 1', 'I = I + 1, Fact = Fact * I'], a: 0, w: [['dec', 'While I <= N do'], ['proc', '  Fact = Fact * I'], ['proc', '  I = I + 1'], ['io', 'Print Fact'], ['oval', 'End']], h: [null, t('That multiplies by N + 1 at the end.', 'كده هتضرب في N + 1 في الآخر.')] }]}
            res=${t('Print is <b>after</b> the loop, on the No exit. For N = 0 it prints 1, and 0! = 1.', 'الطباعة <b>بعد</b> الـ loop، على فرع No. ولو N بـ 0 هيطبع 1، وده صح.')} />`),
        page(html`
          <${H2}>${t('Part c: test for N = 6', 'الجزء c: جرّب N بـ 6')}</${H2}>
          ${S('2 marks of the Final 2022/23. Fill the new value of Fact in every round.', 'درجتين من فاينال ' + B('2022/23') + '. املا قيمة Fact الجديدة في كل لفة.')}
          <${Grid} id="tr2" head=${['I', 'Fact * I', 'Fact']} cols=${[18, 44, 38]} rows=${[['1', '1 * 1', { a: '1' }], ['2', '1 * 2', { a: '2' }], ['3', '2 * 3', { a: '6' }], ['4', '6 * 4', { a: '24' }], ['5', '24 * 5', { a: '120' }], ['6', '120 * 6', { a: '720' }], ['7', t('7 &lt;= 6 is false', B('7 &lt;= 6') + ' غلط'), t('stop', 'نقف')]]} done=${t('6! = <b>720</b>. Our Python run of the same algorithm prints 720 too.', 'الناتج <b>720</b>. وبرنامج Python بنفس الخطوات طبع 720 برضه.')} />
          <${Grow} />
          ${watch('Write the <b>last</b> row too: I = 7, the condition is false, leave the loop. It shows why it stops.', 'اكتب <b>آخر</b> صف كمان: الـ I بقت 7 والشرط غلط، فنخرج. ده اللي بيبيّن الـ loop وقفت ليه.')}`),

        page(html`
          <${H2}>${t('Four short ones', 'أربع أسئلة قصيرة')}</${H2}>
          <${Pick} id="short" rows=${[
            { q: t('<b>22/23, odd or even.</b> The diamond asks:', '<b>فاينال ' + B('22/23') + '، زوجي وفردي.</b> الـ diamond بيسأل:'), o: ['N / 2 = 0', 'N mod 2 = 0', 'N mod 2 = 2'], a: 1, w: t('mod gives the remainder: 0 is even, 1 is odd.', 'الـ mod بيدّي الباقي: 0 يبقى زوجي، و 1 فردي.') },
            { q: t('<b>21/22, Tall or Short.</b> Which test is first?', '<b>فاينال ' + B('21/22') + '، Tall و Short.</b> أنهي سؤال الأول؟'), o: ['height >= 175', 'height <= 0', 'height < 175'].map(x => x.replace('<', '&lt;').replace('>', '&gt;')), a: 1, w: t('The error check comes first, or −5 prints "Short".', 'سؤال الخطأ الأول، وإلا الـ ' + B('−5') + ' هيطبع Short.') },
            { q: t('<b>21/22.</b> A height of exactly 175 prints:', '<b>فاينال ' + B('21/22') + '.</b> الطول 175 بالظبط هيطبع:'), o: ['Tall', 'Short'], a: 0, w: t('"Greater than or equal to 175" includes 175.', 'جملة أكبر من أو يساوي 175 بتشمل 175.') },
            { q: t('<b>23/24, megabyte to gigabyte.</b> The process:', '<b>فاينال ' + B('23/24') + '، من ميجا لجيجا.</b> العملية:'), o: ['GB = MB * 1024', 'GB = MB / 1024', 'GB = MB / 1000'], a: 1, w: t('To a bigger unit you divide, and the step is 1024: 3072 MB = 3 GB.', 'لوحدة أكبر بنقسم، والخطوة 1024: يعني 3072 ميجا بـ 3 جيجا.') }]} />
          <${Grow} />
          <${Hand}>${t('boundary values: test them every time', 'جرّب القيمة اللي على الحد دايمًا')}</${Hand}>`),

        page(html`
          <${H2}>${t('Ours: count the negatives', 'من عندنا: عد الأرقام السالبة')}</${H2}>
          <${Steps} id="neg" ask=${t('Read N, then N numbers. Print <b>how many</b> are negative.', 'اقرا N، وبعدها N رقم. واطبع <b>عدد</b> الأرقام السالبة.')} pre=${[['oval', 'Start'], ['io', 'Input N']]} steps=${[
            { q: t('Two variables get a start value:', 'فيه متغيرين محتاجين بداية:'), o: ['Neg = 0, I = 1', 'Neg = 1, I = 1', 'I = 1'], a: 0, w: [['proc', 'Neg = 0'], ['proc', 'I = 1'], ['dec', 'While I <= N do']], h: [null, t('No negative was found yet.', 'لسه مالقيناش ولا سالب.'), t('Neg has no value to add to.', 'الـ Neg مالهاش قيمة نزود عليها.')] },
            { q: t('First line inside:', 'أول سطر جوه:'), o: ['Input N', 'Input X'], a: 1, w: [['io', '  Input X']], h: [t('That destroys N.', 'كده ضيّعت N.'), null] },
            { q: t('The decision:', 'القرار:'), o: ['If X < 0 then Neg = Neg + 1', 'If X < 0 then Neg = Neg + X'], a: 0, w: [['dec', '  If X < 0 then'], ['proc', '    Neg = Neg + 1'], ['proc', '  I = I + 1'], ['io', 'Print Neg'], ['oval', 'End']], h: [null, t('That sums them. We only count.', 'ده بيجمعهم. إحنا بنعد بس.')] }]}
            res=${t('Two changes inside: <b>I</b> always, <b>Neg</b> only on Yes.', 'جوه الـ loop تغييرين: الـ <b>I</b> دايمًا، والـ <b>Neg</b> في فرع Yes بس.')} />
          <${Fill} id="ng2" w=${110} rows=${[[t('Neg after each round for 5, −2, 0, −7 (use commas)', 'قيم Neg بعد كل لفة (بفواصل) للأرقام ' + B('5, −2, 0, −7')), '0,1,1,2', '0 is not negative']]} />`),

        page(html`
          <${H2}>${t('Hardware and software, written', 'الـ hardware والـ software مقالي')}</${H2}>
          ${S('Final 2023/24: "What are Computer Components and Compare between them?" The Midterm asked for the five units.', 'فاينال ' + B('2023/24') + ' طلب مكونات الكمبيوتر والمقارنة بينهم، والميدتيرم طلب الخمس وحدات.')}
          <${Points} id="hs" items=${A ? [['المعنى', 'الـ hardware <b>أجزاء ملموسة</b>، والـ software <b>برامج</b>: تعليمات و data.'], ['أمثلة', 'الـ hardware زي الـ keyboard والـ CPU. والـ software زي Windows و Word.'], ['الأنواع', 'الـ software نوعين: <b>system</b> و <b>application</b>.'], ['الخمس وحدات', 'الإدخال، والـ CPU، والذاكرة الأساسية، والتخزين الثانوي، والإخراج. وجملة على كل واحدة.']] : [['Meaning', 'hardware: <b>physical elements</b>; software: <b>programs</b>, that is instructions and data'], ['Examples', 'hardware: keyboard, monitor, CPU; software: Windows, Linux, Word'], ['Types', 'software is <b>system</b> or <b>application</b> software'], ['The five units', 'input, central processing, primary memory, secondary storage, output, with a sentence about each']]} />
          <${Hand}>${t('numbered points, not a paragraph (ours)', 'نقط مرقمة، مش فقرة (نصيحتنا)')}</${Hand}>`, t('Exam problems · short questions', 'مسايل الامتحان · أسئلة قصيرة')),

        /* ── across the lectures ── */
        page(html`
          <${Fireside} sub=${t('Tonight: ROM (Lecture 2) and the BIOS (Lecture 7).', 'الليلة: الـ ROM من المحاضرة 2 والـ BIOS من المحاضرة 7.')} />
          <${Chat} names=${['ROM', 'BIOS']} lines=${A ? [[0, 'الناس فاكرانا حاجة واحدة.'], [1, 'إنتي <b>المكان</b>، وأنا <b>التعليمات</b>.'], [0, 'أنا <b>hardware</b>: ذاكرة دايمة.'], [1, 'وأنا من الـ <b>system software</b>: بيا الكمبيوتر بياخد input ويطلّع output.'], [0, 'مين قاعدة بيانات الـ peripherals؟'], [1, 'مش أنا! دي الـ <b>registry</b>.']] : [[0, 'People think we are the same thing.'], [1, 'You are the <b>place</b>. I am the <b>instructions</b>.'], [0, 'I am <b>hardware</b>: permanent memory.'], [1, 'I am part of the <b>system software</b>: with me the computer accepts input and output.'], [0, 'So who is the database about peripherals?'], [1, 'Not me! That is the <b>registry</b>.']]} />`, t('Across the lectures', 'بين المحاضرات')),
        page(html`
          <${Interview} title=${t('One bit, four lectures', 'الـ bit في أربع محاضرات')} sub=${t('This week: the smallest star of the course.', 'ضيف الأسبوع: أصغر نجم في المادة.')} lines=${A ? [['المذيع', 'إنت مين؟'], ['الـ Bit', 'رقم binary واحد: 0 أو 1. في <b>المحاضرة 2</b> كل 8 مني بيعملوا byte.'], ['المذيع', 'وفي المحاضرة 3؟'], ['الـ Bit', 'كل 3 مني رقم octal، وكل 4 رقم hexadecimal.'], ['المذيع', 'وفي المحاضرة 4 بتعمل إيه؟'], ['الـ Bit', 'بتعكسني تطلّع الـ ' + O1 + '، وبتشيلني carry.'], ['المذيع', 'والشبكات؟'], ['الـ Bit', 'السرعة بتتقاس بيا في الثانية: Mbps. الحرف b الصغير <b>أنا</b>، والـ B الكبير byte ‡.']] : [['Head First', 'Who are you?'], ['Bit', 'One binary digit: 0 or 1. In <b>Lecture 2</b> eight of me make a byte.'], ['Head First', 'And in Lecture 3?'], ['Bit', 'Three of me are one octal digit. Four are one hexadecimal digit.'], ['Head First', 'What happens in Lecture 4?'], ['Bit', 'Invert me and you get the 1\'s complement. Carry me and I move one column left.'], ['Head First', 'And in networks?'], ['Bit', 'Speeds count me per second: Mbps. The small b is <b>me</b>; a capital B is a byte ‡.']]} />
          <${Grow} />
          <${Hand} red=${true}>${t('1 GB is about a billion bytes, not bits', 'الـ GB حوالي مليار byte مش bit')}</${Hand}>`),
        page(html`
          <${H2}>${t('Who am I? The whole course', 'أنا مين؟ المادة كلها')}</${H2}>
          <${Match} id="who" left=${['Registers', 'Workstation', 'Hexadecimal', 'Ring', 'Interpreter', 'Diamond', 'Primary key']} right=${A ? ['سؤال بـ Yes و No', 'بيترجم سطر سطر', 'أقوى من الـ PC ولمستخدم واحد', 'بيحدد الـ record', 'فيها اللي هيتنفذ بعد كده', 'عنده 6 حروف', 'الـ data في اتجاه واحد'] : ['a Yes or No question', 'translates line by line', 'single-user, stronger than a PC', 'uniquely identifies a record', 'hold what is executed next', 'has six letters', 'traffic in one direction']} answer=${[4, 2, 5, 6, 1, 0, 3]} />
          <${Hand}>${t('seven lectures in one exercise', 'سبع محاضرات في تمرين واحد')}</${Hand}>`),

        /* ── exam corner: the doctors' questions, lectures mixed ── */
        page(html`
          <${H2}>${t('Exam corner: tap your answer', 'ركن الامتحان: اضغط على إجابتك')}</${H2}>
          ${two('c1', /10 to hundreds of users/, 'c2', /right sequence of the machine cycle/)}`, t('Exam corner', 'ركن الامتحان')),
        page(html`${two('c3', /collection of programs that manage and coordinate/, 'c4', /five of which are/)}`),
        page(html`${two('c5', /Magnetic disk systems use lasers/, 'c6', /What is the function of an interpreter/)}`),
        page(html`${two('c7', /Client-server and peer to peer/, 'c8', /Gigabyte is actually equal/)}`),
        page(html`${two('c9', /token circulates in two/, 'c10', /Powerful, single-user computer/)}`),
        page(html`${two('c11', /last number printed by this loop/, 'c12', /status of a switch/)}`),

        page(html`
          <${H2}>${t('Two hours, minute by minute', 'الساعتين دقيقة بدقيقة')}</${H2}>
          ${S('Ours: about 2 minutes for each mark. The parts change from paper to paper, so <b>read it all first</b>.', 'من عندنا: حوالي دقيقتين لكل درجة. وتقسيم الورقة بيتغير، ف <b>اقراها كلها الأول</b>.')}
          ${tb([t('Minutes', 'دقايق'), t('What', 'إيه')], A ? [['5', 'اقرا الورقة كلها'], ['25', 'التحويلات والحساب، والتأكد بالعشري'], ['35', 'التصميم: الـ pseudocode والرسمة والتجربة'], ['20', 'الاختياري'], ['10', 'صح وغلط'], ['10', 'أسئلة المقارنات والتعريفات'], ['15', 'المراجعة']] : [['5', 'read the whole paper'], ['25', 'conversions and arithmetic, with the decimal check'], ['35', 'design: pseudocode, drawing, test'], ['20', 'MCQ'], ['10', 'True / False'], ['10', 'comparisons and definitions'], ['15', 'review']], [0])}
          <${H3}>${t('Before you hand it in', 'قبل ما تسلّم')}</${H3}>
          <${UL} items=${A ? ['كل رقم مكتوب جنبه الـ <b>base</b> بتاعه؟', 'الناتج السالب معاه <b>إشارته</b>؟', 'كل diamond خارج منه <b>Yes و No</b>؟', 'كل loop فيها سطر <b>التغيير</b>؟', 'مفيش سؤال متساب فاضي؟'] : ['Every number has its <b>base</b> written?', 'A negative result has its <b>minus</b>?', 'Every diamond has <b>Yes and No</b> on its exits?', 'Every loop has its <b>change</b> line?', 'No question left empty?']} />`, t('Exam day', 'يوم الامتحان')),

        page(html`
          <${Bullets} items=${A ? ['الـ mainframe لمئات أو آلاف، والـ minicomputer من 10 لمئات.', 'الـ machine cycle:' + L('Fetch, Decode, Execute, Store'), 'من العشري: اقسم واقرا البواقي لفوق. وللعشري: اضرب في الخانات.', 'الـ octal مجموعات 3، والـ hexadecimal مجموعات 4.', 'في الـ ' + O2 + ': الـ carry بـ 1 يتحذف، والـ carry بـ 0 معناه سالب.', 'الـ client-server والـ peer-to-peer حسب الـ architecture.', 'الـ compiler بيترجم مرة واحدة، والـ interpreter سطر سطر.', 'الـ sum بيبدأ بـ 0 والضرب بـ 1، والتغيير جوه الـ loop.', 'في Python الـ index من 0، ورقم النهاية مش داخل.'] : ['Mainframe: hundreds or thousands of users. Minicomputer: 10 to hundreds.', 'Machine cycle: Fetch, Decode, Execute, Store.', 'From decimal: divide, read the remainders upwards. To decimal: digit × place.', 'Octal: groups of 3. Hexadecimal: groups of 4.', '2\'s complement: carry 1 is dropped; carry 0 means negative.', 'Client-server and peer-to-peer: classes by architecture.', 'A compiler translates at once; an interpreter line by line.', 'Sum starts at 0, product at 1; the change is inside the loop.', 'Python: index from 0, the stop is not included.']} />`, t('Bullet points', 'الخلاصة')),

        { center: true, sec: t('The end', 'النهاية'), el: html`<div className="hf-end">
            <${H1}>${t('Now hand me the paper', 'هات الورقة بقى')}</${H1}>
            <${Talk} who="cpu">${X('You can do my job on paper now: add, borrow, carry and check.', 'بقيت تعرف تعمل شغلي على الورق: تجمع وتستلف وتشيل وتتأكد.')}</${Talk}>
            <${P}>${t('One more round:', 'جولة كمان:')}</${P}>
            <div className="hf-row" style=${{ justifyContent: 'center' }}>
              <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], only: 'prof', t: Date.now() } }}>${t('The doctors\' questions', 'أسئلة الدكاترة')}</${Go}>
              <${Go} to=${{ mode: 'quiz', quizPreset: { lecs: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], mock: 40, t: Date.now() } }}>${t('Mock final (40)', 'امتحان تجريبي (40)')}</${Go}>
            </div>
            <div className="hf-row" style=${{ justifyContent: 'center' }}>
              <${Go} to=${{ mode: 'read', lec: 'fin', anchor: null }}>${t('The final summary', 'ملخص الفاينال')}</${Go}>
              <${Go} to=${{ mode: 'papers' }}>${t('Past papers', 'الامتحانات القديمة')}</${Go}>
            </div></div>` },
      ];
    },
  };
})();
