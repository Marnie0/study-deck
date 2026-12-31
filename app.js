// Libraries come from cdnjs/jsdelivr with deferred script tags. If one of them failed to load,
// try a mirror before starting, and show a clear message if nothing works.
(function () {
  const MIRRORS = {
    // the exact published files: the browser refuses a copy whose content differs from its hash
    React: ['https://cdn.jsdelivr.net/npm/react@18.3.1/umd/react.production.min.js', 'https://unpkg.com/react@18.3.1/umd/react.production.min.js'],
    ReactDOM: ['https://cdn.jsdelivr.net/npm/react-dom@18.3.1/umd/react-dom.production.min.js', 'https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js'],
    htm: ['https://unpkg.com/htm@3.1.1/dist/htm.umd.js', 'https://cdnjs.cloudflare.com/ajax/libs/htm/3.1.1/htm.umd.js']
  };
  const SRI = window.SRI || {};
  const fail = () => { document.getElementById('root').innerHTML = '<p class="boot">The page couldn’t load its code. Check your internet connection, then refresh.</p>'; };
  const loadOne = (g, i, done) => {
    const urls = MIRRORS[g]; if (i >= urls.length) return fail();
    const s = document.createElement('script'); s.src = urls[i]; if (SRI[g]) { s.crossOrigin = 'anonymous'; s.integrity = SRI[g]; }
    s.onload = done; s.onerror = () => { s.remove(); loadOne(g, i + 1, done); };
    document.head.appendChild(s);
  };
  const missing = ['React', 'ReactDOM', 'htm'].filter(g => !window[g]);
  const next = () => { const g = missing.shift(); if (!g) return start(); loadOne(g, 0, () => window[g] ? next() : fail()); };
  next();
})();

function start() {
  const { useState, useEffect, useLayoutEffect, useMemo, useRef, useCallback } = React;
  const html = htm.bind(React.createElement);
  const C = window.COURSES = window.COURSES || {};   // filled course by course as data/<id>.js files load
  const M = Object.assign(Object.create(null), window.MANIFEST);   // names and counts only, loaded up front; no inherited names, so a link like #constructor is not taken for a course
  // each level lists its courses as [id, elective]; ORDER is the level on screen, set by App on every render
  const LEVELS = [
    { id: 'l1', name: 'Level 1', sem: 'Semester 1', order: [['ics', 0], ['cp', 0], ['calc', 0], ['phy', 0], ['is', 0], ['ba', 0], ['hr', 0]] },
    { id: 'l1s2', name: 'Level 1', sem: 'Semester 2', order: [['oop', 0], ['db', 0], ['logic', 0], ['stat', 0], ['la', 0], ['eng', 0]] },
    { id: 'l2', name: 'Level 2', sem: 'Semester 1', order: [['dm', 0], ['or', 0], ['ds', 0], ['web', 0], ['micro', 0], ['sa', 0]] },
    { id: 'l2s2', name: 'Level 2', sem: 'Semester 2', order: [['algo', 0], ['arch', 0], ['cg', 0], ['mob', 0], ['num', 0], ['se', 0]] },
    { id: 'l3', name: 'Level 3', sem: 'Semester 1', order: [['compiler', 0], ['os', 0], ['mm', 0], ['qa', 0], ['hci', 1], ['fp', 1], ['ms', 1]] }
  ].map(v => Object.assign(v, { order: v.order.filter(([k]) => M[k]) })).filter(v => v.order.length);
  // the picker: each level once, with both of its semesters; a semester without courses yet shows as "Soon"
  const YEARS = [...new Set(LEVELS.map(v => v.name))].map(name => ({ name, sems: ['Semester 1', 'Semester 2'].map(sem => ({ sem, v: LEVELS.find(x => x.name === name && x.sem === sem) || null })) }));
  // a level opens on the semester last used in it
  const semOf = y => { const has = y.sems.filter(x => x.v), id = store.get('semof', {})[y.name]; return (has.find(x => x.v.id === id) || has[0]).v.id; };
  const levelOf = k => LEVELS.find(v => v.order.some(o => o[0] === k));
  let LEVEL = LEVELS.find(v => v.id === 'l3') || LEVELS[0];
  let ORDER = LEVEL ? LEVEL.order : [];
  // courses with a midterm section (scope + summary), in level order
  const MIDS = LEVELS.flatMap(v => v.order.map(o => o[0])).filter(k => M[k] && M[k].mid);
  // courses with a final-exam revision section (every lecture), in level order
  const FINS = LEVELS.flatMap(v => v.order.map(o => o[0])).filter(k => M[k] && M[k].fin);
  // the revision pages show the level picked on the home page, or the newest level that has that section
  const revLevel = (list, id) => { const has = LEVELS.filter(v => v.order.some(o => list.includes(o[0]))); return has.find(v => v.id === id) || has[has.length - 1]; };
  // the two revision sections share one page, summary sheet and animations list
  const KD = {
    mid: { key: 'mid', data: 'midterm', view: 'midterm', viz: 'midviz', name: 'midterm', Name: 'Midterm', mock: 20, list: MIDS,
      lede: 'Only the lectures in each midterm. Read the summary, then answer the doctor’s own questions (past exams, sheets and lecture examples) before the questions written for Study Deck.',
      foot: 'Midterm scope as announced for each course.' },
    fin: { key: 'fin', data: 'final', view: 'final', viz: 'finviz', name: 'final', Name: 'Final', mock: 40, list: FINS,
      lede: 'Every lecture of each course, for the final exam. Read the summary, replay the animations, then answer the doctors’ own questions (past finals, midterms, sheets and lecture examples) before the questions written for Study Deck.',
      foot: 'The final covers every lecture of the course.' }
  };
  const LET = 'ABCDEFGH';

  /* ── storage (same keys as the previous version, so progress carries over) ──
     Parsed values are cached, so reading the same key again costs nothing; every write in this tab goes through set(),
     and writes from another tab arrive as a 'storage' event that drops the cache. Treat returned values as read-only. */
  const cache = new Map();
  const store = {
    get(k, d) {
      if (!cache.has(k)) { let v = null; try { const raw = localStorage.getItem('sd:' + k); v = raw == null ? null : JSON.parse(raw); } catch (e) {} cache.set(k, v); }
      const v = cache.get(k); return v == null ? d : v;
    },
    set(k, v) { cache.set(k, v); try { localStorage.setItem('sd:' + k, JSON.stringify(v)); } catch (e) {} }
  };
  window.addEventListener('storage', e => { if (e.key == null) cache.clear(); else if (e.key.startsWith('sd:')) cache.delete(e.key.slice(3)); window.dispatchEvent(new Event('sd-store')); });
  // the 2026/27 final was added on top of the OS past papers: keep the paper a returning student had open, once
  if (!store.get('ospapers27', 0)) { const p = store.get('paper:os', 0); if (p > 0) store.set('paper:os', p + 1); store.set('ospapers27', 1); }
  if (!store.get('qapapers27', 0)) { const p = store.get('paper:qa', 0); if (p > 0) store.set('paper:qa', p + 1); store.set('qapapers27', 1); } // the same for Quality
  if (!store.get('hcipapers27', 0)) { const p = store.get('paper:hci', 0); if (p > 0) store.set('paper:hci', p + 1); store.set('hcipapers27', 1); } // and HCI
  if (!store.get('ccpapers27', 0)) { const p = store.get('paper:compiler', 0); if (p > 0) store.set('paper:compiler', p + 1); store.set('ccpapers27', 1); } // and Compiler
  // HCI was renumbered (this term's lectures 1–4 came first, last year's 1–9 became 5–13): move saved HCI progress with it, once
  (function moveHciProgress() {
    try {
      if (localStorage.getItem('sd:hcirenum') === '1') return;
      const sh = n => n + 4, id = s => typeof s === 'string' ? s.replace(/^(x?)(\d+)-/, (m, x, n) => x + sh(+n) + '-') : s;
      const get = k => { const v = localStorage.getItem('sd:' + k); return v == null ? null : JSON.parse(v); }, put = (k, v) => localStorage.setItem('sd:' + k, JSON.stringify(v));
      ['known', 'miss', 'fixed'].forEach(k => { const v = get(k + ':hci'); if (Array.isArray(v)) put(k + ':hci', v.map(id)); });
      ['srs', 'stats'].forEach(k => { const v = get(k + ':hci'); if (v && typeof v === 'object') put(k + ':hci', Object.fromEntries(Object.entries(v).map(([a, b]) => [id(a), b]))); });
      const read = get('read:hci'); if (Array.isArray(read)) put('read:hci', read.map(n => typeof n === 'number' ? sh(n) : n));
      const ll = get('lastlec:hci'); if (typeof ll === 'number') put('lastlec:hci', sh(ll));
      ['nav2', 'last'].forEach(k => { const v = get(k); if (v && v.course === 'hci' && typeof v.lec === 'number') put(k, Object.assign({}, v, { lec: sh(v.lec) })); });
      // per-lecture keys (reading position, book position): highest lecture first so nothing is overwritten
      const keys = []; for (let i = 0; i < localStorage.length; i++) keys.push(localStorage.key(i));
      keys.map(k => /^(sd:(?:pos|posf):hci:|sd:bookpos:hci:L)(\d+)$/.exec(k)).filter(Boolean).sort((a, b) => b[2] - a[2])
        .forEach(m => { const v = localStorage.getItem(m[0]); localStorage.removeItem(m[0]); localStorage.setItem(m[1] + sh(+m[2]), v); });
      localStorage.setItem('sd:hcirenum', '1');
    } catch (e) {}
  })();
  // then last year's lectures were merged into this term's (old 5+6 → 1, 7 → 2, 8–13 → 5–10): move saved HCI progress again, once
  (function mergeHciProgress() {
    try {
      if (localStorage.getItem('sd:hcimerge') === '1') return;
      const M = {"quiz":{"1":{"n":1,"items":[16,17,18,19,20,21,-1,22,23,24,25,26,-1,27,28,29,30,31,32,33]},"2":{"n":2,"items":[9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27]},"5":[[0,10,1,0],[10,35,1,34]],"6":[[0,6,1,10],[6,6,1,59]],"7":[[0,9,2,0],[9,21,2,28]],"8":[[0,33,5,0]],"9":[[0,18,6,0]],"10":[[0,7,7,0]],"11":[[0,22,8,0]],"12":[[0,19,9,0]],"13":[[0,7,10,0]]},"card":{"1":{"n":1,"items":[-1,17,18,19,20,21,22,23,24,25,-1,26,27,28,29,30,-1,31,32,33,34,35,36,37,38]},"2":{"n":2,"items":[9,10,11,12,13,14,15,16,17,18,-1,19,20,21,22,23,24,25,26,27,28,29]},"5":[[0,10,1,0]],"6":[[0,7,1,10]],"7":[[0,9,2,0]],"8":[[0,8,5,0]],"9":[[0,9,6,0]],"10":[[0,8,7,0]],"11":[[0,7,8,0]],"12":[[0,11,9,0]],"13":[[0,9,10,0]]},"extra":{"5":[[0,10,1,0]],"6":[[0,10,1,10]],"7":[[0,10,2,0]],"8":[[0,10,5,0]],"9":[[0,10,6,0]],"10":[[0,10,7,0]],"11":[[0,10,8,0]],"12":[[0,10,9,0]],"13":[[0,10,10,0]]},"lec":{"1":1,"2":2,"5":1,"6":1,"7":2,"8":5,"9":6,"10":7,"11":8,"12":9,"13":10}};
      const to = (kind, id) => {
        const m = /^(x?)(\d+)-(\d+)$/.exec(id); if (!m) return id;
        const e = M[m[1] ? 'extra' : kind][m[2]], i = +m[3]; if (!e) return id;
        if (e.items) { const j = e.items[i]; return j == null || j < 0 ? null : m[1] + e.n + '-' + j; }
        const r = e.find(r => i >= r[0] && i < r[1]); return r ? m[1] + r[2] + '-' + (r[3] + i - r[0]) : null;
      };
      const get = k => { const v = localStorage.getItem('sd:' + k); return v == null ? null : JSON.parse(v); }, put = (k, v) => localStorage.setItem('sd:' + k, JSON.stringify(v));
      const lec = n => typeof n === 'number' && M.lec[n] != null ? M.lec[n] : n;
      [['known', 'card'], ['miss', 'quiz'], ['fixed', 'quiz']].forEach(([k, kind]) => { const v = get(k + ':hci'); if (Array.isArray(v)) put(k + ':hci', [...new Set(v.map(id => to(kind, id)).filter(Boolean))]); });
      [['srs', 'card'], ['stats', 'quiz']].forEach(([k, kind]) => { const v = get(k + ':hci'); if (v && typeof v === 'object') { const o = {}; Object.entries(v).forEach(([id, x]) => { const n = to(kind, id); if (n && !(n in o)) o[n] = x; }); put(k + ':hci', o); } });
      const read = get('read:hci'); if (Array.isArray(read)) put('read:hci', [...new Set(read.map(lec))]);
      const ll = get('lastlec:hci'); if (typeof ll === 'number') put('lastlec:hci', lec(ll));
      ['nav2', 'last'].forEach(k => { const v = get(k); if (v && v.course === 'hci' && typeof v.lec === 'number') put(k, Object.assign({}, v, { lec: lec(v.lec) })); });
      // reading positions: merged lectures start from the top; the rest move with their lecture
      const keys = []; for (let i = 0; i < localStorage.length; i++) keys.push(localStorage.key(i));
      keys.map(k => /^(sd:(?:pos|posf):hci:|sd:bookpos:hci:L)(\d+)$/.exec(k)).filter(Boolean).sort((a, b) => a[2] - b[2]).forEach(m => {
        const n = +m[2], v = localStorage.getItem(m[0]);
        if ([1, 2, 5, 6, 7].includes(n)) localStorage.removeItem(m[0]);
        else if (M.lec[n] != null && M.lec[n] !== n) { localStorage.removeItem(m[0]); localStorage.setItem(m[1] + M.lec[n], v); }
      });
      localStorage.setItem('sd:hcimerge', '1');
    } catch (e) {}
  })();
  // state saved under a key: written only when it changes (not on mount), and re-read if the key changes
  function usePersist(key, init) {
    const [s, setS] = useState(() => ({ key, v: store.get(key, init) }));
    const v = s.key === key ? s.v : store.get(key, init);
    const setV = useCallback(next => setS(o => {
      const cur = o.key === key ? o.v : store.get(key, init), nv = typeof next === 'function' ? next(cur) : next;
      if (nv === cur && o.key === key) return o;
      store.set(key, nv); queueMicrotask(() => window.dispatchEvent(new Event('sd-store')));
      return { key, v: nv };
    }), [key]);
    return [v, setV];
  }

  /* ── data helpers ── */
  const strip = s => String(s == null ? '' : s).replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const isExam = q => !!q.src && /^(exam|midterm)\b/i.test(q.src);
  const memo = {};
  const cardsOf = k => memo['c' + k] || (memo['c' + k] = C[k].lectures.flatMap(l => l.cards.map((x, i) => ({ id: l.n + '-' + i, f: x[0], b: x[1], lec: l.n }))));
  // where a question came from: the professor (past exam, revision sheet, lecture example), a student summary, or written for this site
  const originOf = q => q.xtra || !q.src ? 'extra' : /^(exam|midterm)\b/i.test(q.src) ? 'exam' : /sheet|revision/i.test(q.src) ? 'sheet' : /^lecture\b/i.test(q.src) ? 'lecture' : /summary/i.test(q.src) ? 'summary' : /^book\b/i.test(q.src) ? 'book' : 'extra';
  const isProf = q => ['exam', 'sheet', 'lecture'].includes(originOf(q));
  const ORIGIN = { exam: ['Past exam', 'prof'], sheet: ["Professor's sheet", 'prof'], lecture: ['Lecture example', 'prof'], summary: ['Student summary', 'summary'], book: ['Course book', 'summary'], extra: ['Extra question', 'extra'] };
  const Source = ({ q }) => { const o = originOf(q), [label, cls] = ORIGIN[o]; return html`<span className=${'srcbadge ' + cls} title=${o === 'extra' ? 'Written for Study Deck from this lecture, not from the professor' : q.src}>${o === 'extra' ? label : (o === 'exam' || o === 'sheet' || o === 'book' ? q.src : label)}</span>`; };
  const quizOf = k => memo['q' + k] || (memo['q' + k] = C[k].lectures.flatMap(l => l.quiz.map((x, i) => Object.assign({ id: l.n + '-' + i, lec: l.n }, x))
    .concat((l.extra || []).map((x, i) => Object.assign({ id: 'x' + l.n + '-' + i, lec: l.n, xtra: true }, x)))));
  const quizById = k => memo['m' + k] || (memo['m' + k] = new Map(quizOf(k).map(q => [q.id, q])));
  const lecTitle = (k, n) => (M[k].lectures.find(l => l.n === n) || {}).title || '';
  // cards and Q&A are plain text, except the ones with maths (the build turns TeX into MathML)
  // cards and Q&A are plain text or HTML: HTML has a closed formatting tag, a <br> or an entity. "cout<<b;" and "<attribute list>" stay text
  const HTMLISH = /<math[ >]|<\/(?:b|i|u|em|strong|code|pre|sub|sup|span|bdi|ul|ol|table)>|<br\s*\/?>|&(?:lt|gt|amp|nbsp|#\d+);/;
  const isHtml = s => typeof s === 'string' && HTMLISH.test(s);
  const Tx = ({ t, max }) => isHtml(t) ? html`<${H} h=${t} />` : max && t.length > max ? t.slice(0, max - 2) + '…' : t;
  // a course taught in Arabic (Human Rights, rtl in its data) has Arabic main text: those pieces run right to left on their own
  const isRtl = k => !!(M[k] && M[k].rtl);
  const dirOf = s => /^(<[^>]*>|[^A-Za-z\u0600-\u06FF])*[\u0600-\u06FF]/.test(s) ? 'rtl' : undefined;
  const H = ({ h, as, className }) => React.createElement(as || 'span', { className, dir: h == null ? undefined : dirOf(String(h)), dangerouslySetInnerHTML: { __html: h == null ? '' : String(h) } });
  const pad = n => String(n).padStart(2, '0');
  const shortTitle = (t, n) => {
    if (t.length <= n) return t;
    const cut = t.slice(0, n), sp = cut.lastIndexOf(' ');
    return (sp > n * 0.5 ? cut.slice(0, sp) : cut).replace(/[\s,:;–—-]+$/, '') + '…';
  };

  function progressOf(k) {
    const cards = M[k].cards;
    const known = store.get('known:' + k, []).length;
    return { cards, known, pctKnown: cards ? Math.round(known / cards * 100) : 0, best: store.get('best:' + k, null), miss: store.get('miss:' + k, []).length,
      read: store.get('read:' + k, []).length, lectures: M[k].lectures.length, fixed: store.get('fixed:' + k, []).length, due: dueInfo(k, M[k].cards).total };
  }

  const calm = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* ── study memory: spaced repetition for cards, answer history for questions ── */
  const NEW_PER_DAY = 20;
  const today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
  // a small SM-2 style scheduler: Again resets, Hard grows slowly, Good multiplies by the card's ease
  function srsStep(prev, rating) {
    const s = Object.assign({ ivl: 0, ease: 2.5, reps: 0, lapses: 0 }, prev || {});
    if (rating === 0) { s.reps = 0; s.lapses += 1; s.ease = Math.max(1.3, s.ease - 0.2); s.ivl = 0; }
    else if (rating === 1) { s.ease = Math.max(1.3, s.ease - 0.15); s.ivl = s.reps === 0 ? 1 : Math.max(s.ivl + 1, Math.round(s.ivl * 1.2)); s.reps += 1; }
    else { s.ivl = s.reps === 0 ? 2 : s.reps === 1 ? 4 : Math.max(s.ivl + 1, Math.round(s.ivl * s.ease)); s.reps += 1; }
    s.due = today() + s.ivl;
    return s;
  }
  const ivlLabel = d => d <= 0 ? 'today' : d === 1 ? '1 day' : d < 30 ? d + ' days' : (d / 30).toFixed(d < 60 ? 1 : 0) + ' mo';
  function dueInfo(k, totalCards) {
    const srs = store.get('srs:' + k, {}), t = today(), log = store.get('srsnew:' + k, { day: 0, count: 0 });
    const ids = Object.keys(srs);
    const due = ids.filter(id => srs[id].due <= t).length;
    const fresh = Math.max(0, Math.min(NEW_PER_DAY - (log.day === t ? log.count : 0), totalCards - ids.length));
    return { due, fresh, total: due + fresh, seen: ids.length, tomorrow: ids.filter(id => srs[id].due === t + 1).length };
  }
  function recordAnswers(k, pairs) {
    const st = Object.assign({}, store.get('stats:' + k, {}));
    pairs.forEach(([id, ok]) => { const v = (st[id] || [0, 0]).slice(); v[ok ? 0 : 1] += 1; st[id] = v; });
    store.set('stats:' + k, st);
    const day = Object.assign({}, store.get('daily', {})), t = today(), d = (day[t] || [0, 0]).slice();
    pairs.forEach(([, ok]) => { d[0] += ok ? 1 : 0; d[1] += 1; });
    day[t] = d; Object.keys(day).forEach(x => { if (+x < t - 60) delete day[x]; });
    store.set('daily', day);
  }
  const fmtClock = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };

  /* ── Egyptian Arabic explanations, shown under the English when the reader switches them on ── */
  /* ── code highlighting: one small tokenizer for the languages the courses use (C++, JavaScript, PHP, HTML/CSS, 8086 assembly) ── */
  const KW = {
    c: 'auto break case catch class const continue default delete do else enum extern false for friend if include define inline int long new nullptr operator private protected public return short signed sizeof static struct switch template this throw true try typedef typename union unsigned using virtual void volatile while bool char double float string cin cout endl NULL namespace std',
    js: 'async await break case catch class const continue default delete do else export extends false finally for function if import in instanceof let new null of return super switch this throw true try typeof undefined var void while with NaN Infinity document window console',
    php: 'abstract and array as break case catch class clone const continue declare default do echo else elseif empty endfor endforeach endif endwhile extends false final for foreach function global if implements include include_once instanceof isset list new null or print private protected public require require_once return static switch throw true try unset use var while xor',
    py: 'False None True and as assert break class continue def del elif else except finally for from global if import in is lambda not or pass raise return try while with yield',
    asm: 'mov movs movsb movsw add adc sub sbb mul imul div idiv inc dec neg cmp and or xor not test shl shr sal sar rol ror rcl rcr push pop pusha popa pushf popf lea lds les lss xchg jmp je jne jz jnz jg jge jl jle ja jae jb jbe jc jnc jo jno js jns jcxz loop loope loopne loopz loopnz call ret int iret nop hlt cld std cli sti lods lodsb lodsw lodsd stos stosb stosw stosd ins insb insw insd outs outsb outsw cmps scas rep repe repne in out org db dw dd equ proc endp end offset ptr byte word dword segment ends assume main',
    reg: 'ax bx cx dx al ah bl bh cl ch dl dh si di bp sp ip cs ds ss es fs gs eax ebx ecx edx esi edi ebp esp eip flags eflags'
  };
  const kwSet = {}; Object.keys(KW).forEach(k => { kwSet[k] = new Set(KW[k].split(' ')); });
  const escHtml = t => t.replace(/[&<>]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[ch]));
  function codeLang(t) {
    if (/^\s*#\s*include\b|^\s*using namespace \w+;/m.test(t)) return 'c';   // before the HTML test: <iostream> is not a tag
    if (/^\s*(?:[a-z_]\w*:\s*)?(mov|add|sub|push|pop|inc|dec|jmp|lea|int|call|loop|cmp|org|lods\w*|stos\w*|shl|shr|rol|ror|xchg|mul|div)\s+[\w\[]/im.test(t) && !/[{};]\s*$/m.test(t.replace(/;.*$/gm, ''))) return 'asm';
    if (/<\?php|\$[a-z_]\w*/i.test(t)) return 'php';
    if (/<\/?[a-z][\w-]*[\s>\/]/i.test(t) || /^\s*<!DOCTYPE/i.test(t)) return 'html';
    if (/#include|\bcout\b|\bcin\b|\bint\s+main|\bstruct\s+\w+|->|::/.test(t)) return 'c';
    if (/^\s*[\w.#:\-\s,>*\[\]="]+\{[^}]*:[^}]*\}/m.test(t) && !/\bfunction\b|=>|\bvar\b|\blet\b/.test(t)) return 'css';
    if (!/[;{}]\s*$/m.test(t) && /^\s*(def \w+\s*\(.*:|elif .+:|for \w+ in .+:|import \w+$|print\(|\w+ = (int|float|input)\()/m.test(t)) return 'py';
    return 'js';
  }
  const TOKEN = /(\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->|\/\/[^\n]*)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)|(<\/?[A-Za-z!][\w-]*|\/?>|<\?php|\?>)|(\$[A-Za-z_]\w*)|(\b0x[\da-fA-F]+\b|\b\d[\da-fA-F]*[hH]\b|\b\d+(?:\.\d+)?\b)|([A-Za-z_][\w-]*)/g;
  function codeHtml(text, lang) {
    lang = lang || codeLang(text);
    const asm = lang === 'asm', css = lang === 'css', markup = lang === 'html' || lang === 'php';
    const kw = kwSet[lang === 'html' ? 'js' : lang === 'css' ? 'js' : lang] || kwSet.js;
    const span = (c, t) => '<span class="tk-' + c + '">' + escHtml(t) + '</span>';
    let out = '', last = 0, inTag = false, m;
    const src = text;
    // assembly: ';' starts a comment, so pull comments out line by line first
    const re = asm ? /(;[^\n]*)|("(?:[^"\n])*"|'(?:[^'\n])*')|([^\s\S])|([^\s\S])|(\b0x[\da-fA-F]+\b|\b\d[\da-fA-F]*[hHbB]?\b)|([A-Za-z_][\w]*)/g : lang === 'py' ? /(#[^\n]*)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|([^\s\S])|([^\s\S])|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)/g : TOKEN;
    re.lastIndex = 0;
    while ((m = re.exec(src))) {
      out += escHtml(src.slice(last, m.index)); last = re.lastIndex;
      if (m[3] && lang === 'c') { out += escHtml(src[m.index]); last = re.lastIndex = m.index + 1; continue; }   // a<b and <iostream> are not tags
      const t = m[0];
      if (m[1]) out += span('com', t);
      else if (m[2]) out += span(inTag ? 'val' : 'str', t);
      else if (m[3]) { out += span('tag', t); inTag = /^<[A-Za-z]/.test(t) ? true : /^\/?>$/.test(t) ? false : inTag; }
      else if (m[4]) out += span('var', t);
      else if (m[5]) out += span('num', t);
      else if (m[6]) {
        const after = src.slice(last, last + 40), low = t.toLowerCase();
        if (inTag && markup) out += span('attr', t);
        else if (asm && kwSet.reg.has(low)) out += span('var', t);
        else if (asm && kwSet.asm.has(low)) out += span('kw', t);
        else if (asm && /^\s*:/.test(after)) out += span('fn', t);
        else if (css && /^\s*:(?!:)/.test(after) && /[{;]\s*$/.test(src.slice(0, m.index))) out += span('attr', t);
        else if (!asm && kw.has(t)) out += span('kw', t);
        else if (!asm && /^\s*\(/.test(after)) out += span('fn', t);
        else out += escHtml(t);
      }
    }
    return out + escHtml(src.slice(last));
  }
  // code blocks that arrive inside HTML strings (questions, answers, Q&A) are highlighted after they render
  function highlightPres(root) {
    root.querySelectorAll('pre:not([data-hl])').forEach(p => {
      p.setAttribute('data-hl', '');
      if (p.children.length || p.closest('[data-fig]')) return;            // already marked up by hand, or inside a live visual that React keeps updating: leave it
      const t = p.textContent; if (!t.trim()) return;
      p.innerHTML = codeHtml(t);
    });
  }

  let LANG = 'en';
  const arOf = k => (LANG === 'ar' && window.AR && window.AR[k]) || null;
  const arLec = (k, n) => { const A = arOf(k); return (A && A.lectures && A.lectures[n]) || null; };
  const arQ = (k, q, j) => { const m = q && q.id && /^(x?)(\d+)-(\d+)$/.exec(q.id); const L = m && arLec(k, m[2]); const arr = L && (m[1] ? L.extra : L.quiz); return (arr && arr[+m[3]] && arr[+m[3]][j]) || null; };
  const arCard = (k, id) => { const m = /^(\d+)-(\d+)$/.exec(id || ''); const L = m && arLec(k, m[1]); return (L && L.cards && L.cards[+m[2]]) || null; };
  const Ar = ({ t, cls }) => t ? html`<span className=${'ar' + (cls ? ' ' + cls : '')} dir="rtl" lang="ar" dangerouslySetInnerHTML=${{ __html: t }}></span>` : null;
  /* exam focus (a course's `focus`, copied to the manifest): the chapters the doctors said the essay questions focus on,
     and topics they called important in the lectures, each pointing at its note sections (at: [lecture, section index]);
     an item can also carry vid: [file, second] (a part of a lecture video), came: the exam that asked it, g: the group it starts */
  const focusOf = k => (M[k] && M[k].focus) || null;
  const FAr = ({ t }) => LANG === 'ar' ? html`<${Ar} t=${t} />` : null;   // the focus texts carry their own Arabic, shown only with the Arabic switch on
  const isEss = (k, n) => { const f = focusOf(k); return !!(f && f.essay && f.essay.lecs.includes(n)); };
  const hotAt = (k, n, i) => { const f = focusOf(k); return f && f.hot ? f.hot.items.filter(h => h.at.some(a => a[0] === n && a[1] === i)) : []; };
  const EssStamp = ({ small }) => html`<span className=${'ess-stamp' + (small ? ' sm' : '')} title="Before the 2026/27 final, the doctor said the essay questions focus on this chapter">${small ? 'Essay' : 'Essay focus'}</span>`;
  const scriptOnce = {};
  const loadScript = src => scriptOnce[src] || (scriptOnce[src] = new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = () => { s.remove(); res(); }; s.onerror = () => { delete scriptOnce[src]; s.remove(); rej(); }; document.head.appendChild(s); }));
  const loadAr = k => (M[k] && M[k].ar && !(window.AR && window.AR[k])) ? loadScript(dataUrl('ar-' + k)) : Promise.resolve();
  // Fonts used only sometimes (Arabic, the Book view's serif) are added when first needed. The site build (dist.mjs) serves them
  // locally and passes their @font-face rules in window.FONT_CSS; the plain page falls back to Google Fonts.
  function lazyFont(name, google) {
    if (document.getElementById('font-' + name)) return;
    const css = window.FONT_CSS && window.FONT_CSS[name];
    const el = document.createElement(css ? 'style' : 'link'); el.id = 'font-' + name;
    if (css) el.textContent = css; else { el.rel = 'stylesheet'; el.href = google; }
    document.head.appendChild(el);
  }
  const arFont = () => lazyFont('ar', 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;600&display=swap');
  function LangButton({ lang, setLang, k }) {
    const on = lang === 'ar';
    // on touch, start the Arabic font and this course's Arabic file before the click lands
    const warm = () => { if (on) return; arFont(); if (k) loadAr(k).catch(() => {}); };
    return html`<button className=${'langbtn' + (on ? ' on' : '')} aria-pressed=${String(on)} onPointerDown=${warm} onMouseEnter=${warm} onClick=${() => setLang(on ? 'en' : 'ar')}
      title=${on ? 'Hide the Arabic explanations' : 'Show Egyptian Arabic explanations under the English'}><span lang="ar">عربي</span></button>`;
  }

  /* ── tiny icons ── */
  const Icon = {
    search: html`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>`,
    back: html`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>`,
    tick: html`<svg className="mark" viewBox="0 0 34 34" aria-label="correct"><path d="M6 18 L14 26 L29 6"/></svg>`,
    cross: html`<svg className="mark" viewBox="0 0 34 34" aria-label="your wrong answer"><path d="M8 8 L26 26 M26 8 L8 26"/></svg>`
  };

  /* ── course data loads on demand ── */
  // the hosted build lists a content hash per data file, so a file's URL changes only when its content does and browsers can cache it for good
  const dataUrl = name => 'data/' + name + '.js' + (window.DATA_V && window.DATA_V[name] ? '?v=' + window.DATA_V[name] : '');
  // files that will be needed one after the other start downloading together; loadScript then finds them ready
  const preloaded = new Set();
  const preload = names => names.forEach(n => { const u = dataUrl(n); if (preloaded.has(u) || scriptOnce[u]) return; preloaded.add(u); const l = document.createElement('link'); l.rel = 'preload'; l.as = 'script'; l.href = u; document.head.appendChild(l); });
  const pending = {};
  function loadCourse(k) {
    if (C[k]) return Promise.resolve();
    return pending[k] || (pending[k] = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = dataUrl(k);
      s.onload = () => { s.remove(); if (C[k]) resolve(); else { delete pending[k]; reject(new Error('empty')); } };
      s.onerror = () => { delete pending[k]; s.remove(); reject(new Error('network')); };
      document.head.appendChild(s);
    }));
  }
  const prefetch = k => { loadCourse(k).catch(() => {}); };
  // Memory: course data stays loaded while you use a level. When you switch level, the other level's courses (and their Arabic
  // and derived lists) are let go; going back re-reads them from the browser cache. So memory holds one level at most, not all 12.
  function releaseExcept(keep) {
    for (const k of Object.keys(C)) if (!keep.has(k)) { delete C[k]; delete pending[k]; ['c', 'q', 'm'].forEach(p => delete memo[p + k]); }
    if (window.AR) for (const k of Object.keys(window.AR)) if (!keep.has(k)) { delete window.AR[k]; delete scriptOnce[dataUrl('ar-' + k)]; }
  }
  function useCourse(k) {
    const [state, setState] = useState(C[k] ? 'ready' : 'loading');
    const [attempt, setAttempt] = useState(0);
    useEffect(() => {
      if (C[k]) { setState('ready'); return; }
      let live = true; setState('loading');
      loadCourse(k).then(() => live && setState('ready'), () => live && setState('error'));
      return () => { live = false; };
    }, [k, attempt]);
    return [state, () => setAttempt(a => a + 1)];
  }

  /* ── light / dark ── */
  const darkMQ = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function currentDark() {
    const t = document.documentElement.getAttribute('data-theme');
    return t ? t === 'dark' : !!(darkMQ && darkMQ.matches);
  }
  function useTheme() {
    const [dark, setDark] = useState(currentDark);
    useEffect(() => {
      if (!darkMQ) return;
      const onChange = () => setDark(currentDark());
      darkMQ.addEventListener ? darkMQ.addEventListener('change', onChange) : darkMQ.addListener(onChange);
      return () => { darkMQ.removeEventListener ? darkMQ.removeEventListener('change', onChange) : darkMQ.removeListener(onChange); };
    }, []);
    const toggle = ev => {
      const next = currentDark() ? 'light' : 'dark';
      const apply = () => { document.documentElement.setAttribute('data-theme', next); store.set('theme', next); ReactDOM.flushSync(() => setDark(next === 'dark')); };
      const calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!document.startViewTransition || calm || !ev || !ev.currentTarget) return apply();
      const r = ev.currentTarget.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
      const st = document.documentElement.style;
      st.setProperty('--vx', x + 'px'); st.setProperty('--vy', y + 'px');
      st.setProperty('--vr', Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 'px');
      document.documentElement.classList.add('vt-theme');
      const vt = document.startViewTransition(apply);
      vt.ready.catch(() => {}); vt.finished.catch(() => {}).finally(() => document.documentElement.classList.remove('vt-theme'));
    };
    return { dark, toggle };
  }
  function LampButton({ theme, compact }) {
    const label = theme.dark ? 'Switch to light mode' : 'Switch to dark mode';
    return html`<button className=${'lamp' + (theme.dark ? ' off' : '') + (compact ? ' compact' : '')} onClick=${theme.toggle} aria-label=${label} title=${label}>
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <path className="shade" d="M8.5 3.5h7l2.8 6.5H5.7z"/>
        <path className="stem" d="M12 10v8.5M7.5 20.5h9"/>
        <path className="rays" d="M8 13l-1.6 2.6M12 13.2v3M16 13l1.6 2.6"/>
      </svg>
      ${!compact && html`<span>${theme.dark ? 'Light' : 'Dark'}</span>`}
    </button>`;
  }

  const TAB_ICONS = {
    read: 'M5 4h11l3 3v13H5zM8 9h8M8 13h8M8 17h5',
    cards: 'M4 7h13v12H4zM7 4h13v12',
    ask: 'M4 5h16v11H9l-5 4zM9 9h6M9 12h4',
    quiz: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18zM8.5 12.5l2.4 2.4 4.6-5',
    papers: 'M6 3h12v18H6zM9 7h6M9 11h6M9 15h3',
    progress: 'M4 20h16M7 20v-6M12 20V7M17 20v-9'
  };
  const SHORT_TAB = { read: 'Notes', cards: 'Cards', ask: 'Q&A', quiz: 'Quiz', papers: 'Papers', progress: 'Progress' };

  /* ════════════ APP ════════════ */
  function App() {
    const [nav, setNav] = useState(() => {
      let hash = ''; try { hash = decodeURIComponent(location.hash.slice(1)); } catch (e) { /* a broken link (#%) opens the home page */ }
      if (M[hash]) return { view: 'course', course: hash, mode: 'path' };
      const saved = store.get('nav2', null);
      if (saved && (saved.view === 'shelf' || (saved.view === 'midterm' && MIDS.length) || (saved.view === 'final' && FINS.length) || saved.view === 'videos' || (saved.view === 'course' && M[saved.course]))) return saved;
      return { view: 'shelf' };
    });
    const [searching, setSearching] = useState(false);
    const theme = useTheme();
    const [lang, setLang] = usePersist('lang', 'en');
    LANG = lang;
    const [levelId, setLevel] = usePersist('level', 'l3');
    // a first visit asks for the level; someone who already picked one or opened a course is not asked
    const [asking, setAsking] = useState(() => LEVELS.length > 1 && store.get('level', null) == null && store.get('last', null) == null);
    // an open course shows its own level; otherwise the one picked on the home page
    LEVEL = (nav.view === 'course' && levelOf(nav.course)) || (nav.view === 'midterm' && MIDS.length && revLevel(MIDS, levelId)) || (nav.view === 'final' && FINS.length && revLevel(FINS, levelId)) || LEVELS.find(v => v.id === levelId) || LEVELS[LEVELS.length - 1];
    ORDER = LEVEL.order;
    useEffect(() => { if (LEVEL.id !== levelId) setLevel(LEVEL.id); }, [LEVEL.id]);
    useEffect(() => { if (!asking) store.set('semof', Object.assign({}, store.get('semof', {}), { [LEVEL.name]: LEVEL.id })); }, [LEVEL.id, asking]);
    useEffect(() => { if (asking && nav.view === 'course') setAsking(false); }, [asking, nav.view]);
    useEffect(() => { releaseExcept(new Set(LEVEL.order.map(o => o[0]).concat(nav.course ? [nav.course] : []))); }, [LEVEL.id]);
    const [, setArTick] = useState(0);
    useEffect(() => {
      if (nav.view === 'course' && isRtl(nav.course)) arFont();   // its own text needs the Arabic face
      if (lang !== 'ar') return;
      arFont();
      if (nav.view === 'course' && M[nav.course]) loadAr(nav.course).then(() => setArTick(t => t + 1), () => {});
    }, [lang, nav.view, nav.course]);
    const navRef = useRef(nav); navRef.current = nav;
    // big moves (screen, course, tab, lecture) cross-fade with the View Transitions API where available
    const navigate = useCallback(next => {
      const cur = navRef.current, n = typeof next === 'function' ? next(cur) : next;
      const big = ['view', 'course', 'mode', 'lec'].some(key => n[key] !== cur[key]);
      if (big && document.startViewTransition && !calm() && !document.querySelector('.bookmode')) { const vt = document.startViewTransition(() => ReactDOM.flushSync(() => setNav(n))); vt.ready.catch(() => {}); vt.finished.catch(() => {}); }
      else setNav(n);
    }, []);
    const go = useCallback(patch => navigate(n => Object.assign({}, n, patch)), []);

    useEffect(() => {
      // warm up the course you were last studying while the browser is idle
      const last = store.get('last', null);
      if (!last || !M[last.course] || C[last.course] || !ORDER.some(o => o[0] === last.course)) return;
      const net = navigator.connection || {};
      if (net.saveData || /2g/.test(net.effectiveType || '')) return;
      const idle = window.requestIdleCallback || (f => setTimeout(f, 1200));
      (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => idle(() => prefetch(last.course)));
    }, []);

    useEffect(() => {
      const keep = { view: nav.view, course: nav.course, mode: nav.mode, lec: nav.lec };
      store.set('nav2', keep);
      if (nav.view === 'course') store.set('last', keep);
      if (nav.view === 'course' && typeof nav.lec === 'number') store.set('lastlec:' + nav.course, nav.lec);
      document.body.dataset.course = nav.view === 'course' ? nav.course : '';
      document.body.classList.toggle('rtl-course', nav.view === 'course' && isRtl(nav.course));
    }, [nav.view, nav.course, nav.mode, nav.lec]);

    useEffect(() => {
      const onKey = e => {
        const typing = e.target.matches && e.target.matches('input, textarea, select');
        if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !typing)) { e.preventDefault(); setSearching(true); }
      };
      window.addEventListener('keydown', onKey);
      return () => window.removeEventListener('keydown', onKey);
    }, []);

    const openSearch = () => setSearching(true);
    const inCourse = nav.view === 'course' && M[nav.course];
    // a course belongs to one semester, so switching inside it goes home; a revision or videos page stays if the new semester has one
    const pickLevel = id => {
      const v = LEVELS.find(x => x.id === id), has = f => v.order.some(o => f(M[o[0]]));
      const stay = nav.view === 'midterm' ? has(m => m.mid) : nav.view === 'final' ? has(m => m.fin) : nav.view === 'videos' ? has(m => (m.videos || []).length) : false;
      store.set('level', id); setLevel(id); setAsking(false);
      if (nav.view !== 'shelf' && !stay) setNav(n => Object.assign({}, n, { view: 'shelf' }));
      if (nav.view !== 'shelf') window.scrollTo(0, 0);
    };
    const bar = { go, openSearch, theme, lang, setLang, pickLevel };

    return html`
      <div className="app" key="app">
        ${inCourse
          ? html`<${CourseView} key=${nav.course} nav=${nav} bar=${bar} />`
          : nav.view === 'midterm' && MIDS.length ? html`<${RevPage} key="mid" bar=${bar} kd=${KD.mid} />`
          : nav.view === 'final' && FINS.length ? html`<${RevPage} key="fin" bar=${bar} kd=${KD.fin} />`
          : nav.view === 'videos' && levelVideos().length ? html`<${VideosPage} key="videos" bar=${bar} />`
          : asking ? html`<${Welcome} key="welcome" bar=${bar} />`
          : html`<${Home} bar=${bar} />`}
      </div>
      ${searching && html`<${Search} key="search" close=${() => setSearching(false)} go=${p => { setSearching(false); navigate(p); }} />`}
    `;
  }

  /* ════════════ TOP BAR ════════════ */
  const lastLec = k => { const n = store.get('lastlec:' + k, null); return M[k].lectures.some(l => l.n === n) ? n : undefined; };
  const count = v => v.order.length + ' course' + (v.order.length === 1 ? '' : 's');
  /* the level on screen, on every page: opens a small menu with every level and semester */
  function LevelMenu({ pickLevel }) {
    const [open, setOpen] = useState(false), box = useRef(null), btn = useRef(null);
    useEffect(() => {
      if (!open) return;
      const out = e => { if (!box.current.contains(e.target)) setOpen(false); };
      const esc = e => { if (e.key === 'Escape') { setOpen(false); btn.current.focus(); } };
      document.addEventListener('pointerdown', out); document.addEventListener('focusin', out); document.addEventListener('keydown', esc);
      return () => { document.removeEventListener('pointerdown', out); document.removeEventListener('focusin', out); document.removeEventListener('keydown', esc); };
    }, [open]);
    return html`<div className="lvm" ref=${box}>
      <button ref=${btn} className="lvm-b" aria-expanded=${String(open)} aria-label=${'Change level or semester, now ' + LEVEL.name + ', ' + LEVEL.sem} onClick=${() => setOpen(o => !o)}>${LEVEL.name} · ${LEVEL.sem.replace('Semester', 'Sem')}<i aria-hidden="true">▾</i></button>
      ${open && html`<div className="lvm-pop">${YEARS.map(y => html`<div key=${y.name} role="group" aria-label=${y.name}><b>${y.name}</b>${y.sems.map(({ sem, v }) => html`<button key=${sem} disabled=${!v} aria-pressed=${String(v === LEVEL)} onClick=${() => { setOpen(false); if (v !== LEVEL) pickLevel(v.id); }}>${sem}<small>${v ? count(v) : 'Soon'}</small></button>`)}</div>`)}</div>`}
    </div>`;
  }
  /* home: the level first, then its semester */
  function LevelPick({ pickLevel }) {
    const y = YEARS.find(x => x.name === LEVEL.name);
    return html`<div className="lvls">
      <div className="lv-y" role="group" aria-label="Level">${YEARS.map(x => html`<button key=${x.name} aria-pressed=${String(x === y)} onClick=${() => { if (x !== y) pickLevel(semOf(x)); }}>${x.name}</button>`)}</div>
      <div className="lv-s" role="group" aria-label=${'Semester of ' + y.name}>${y.sems.map(({ sem, v }) => html`<button key=${sem} disabled=${!v} aria-pressed=${String(v === LEVEL)} onClick=${() => { if (v !== LEVEL) pickLevel(v.id); }}><b>${sem}</b><span>${v ? count(v) : 'Soon'}</span></button>`)}</div>
    </div>`;
  }
  /* the first visit: which level, then which semester (asked only when the level has two ready) */
  function Welcome({ bar }) {
    const [y, setY] = useState(null), head = useRef(null);
    useEffect(() => { if (y && head.current) head.current.focus(); }, [y]);
    const names = v => v.order.map(o => M[o[0]].short).join(', ');
    return html`<div className="page home-page">
      <${Topbar} bar=${bar} cur=${null} plain=${true} />
      <main className="content home wel">
        <p className="hello-k">${y ? y.name : 'Welcome to Study Deck'}</p>
        <h1 ref=${head} tabIndex="-1">${y ? 'Which semester?' : 'Which level are you in?'}</h1>
        <p className="wel-p">${y ? 'You can switch any time from the top of the page.' : 'You will see only its courses. You can change it any time.'}</p>
        <div className="wel-g" key=${y ? y.name : 'levels'}>${y
          ? y.sems.filter(x => x.v).map(({ sem, v }) => html`<button key=${sem} onClick=${() => bar.pickLevel(v.id)}><b>${sem}</b><span>${count(v)}</span><small>${names(v)}</small></button>`)
          : YEARS.map(x => { const has = x.sems.filter(s => s.v); return html`<button key=${x.name} onClick=${() => has.length > 1 ? setY(x) : bar.pickLevel(has[0].v.id)}><b>${x.name}</b><span>${has.length > 1 ? has.length + ' semesters' : has[0].sem} · ${has.reduce((a, s) => a + s.v.order.length, 0)} courses</span><small>${has.map(s => names(s.v)).join(', ')}</small></button>`; })}</div>
        ${y && html`<button className="linkbtn" onClick=${() => setY(null)}>← Another level</button>`}
      </main></div>`;
  }
  function Topbar({ bar, cur, children, plain }) {
    // where the courses do not all fit, the row starts at the open one
    const pills = useRef(null);
    useEffect(() => {
      const show = () => { const n = pills.current, a = n && n.querySelector('[aria-current="true"]'); if (a) n.scrollLeft += a.getBoundingClientRect().left - n.getBoundingClientRect().left - (n.clientWidth - a.offsetWidth) / 2; };
      show(); if (document.fonts && document.fonts.status === 'loading') document.fonts.ready.then(show);   // the names get wider once their font arrives
    }, [cur]);
    const { go, openSearch, theme, lang, setLang } = bar;
    const open = k => k === cur ? go({ mode: 'path' }) : go({ view: 'course', course: k, mode: 'path', lec: lastLec(k), anchor: null, quizPreset: null, cardFocus: null, cardLec: null });
    return html`<header className="topbar">
      <button className="brand" onClick=${() => go({ view: 'shelf' })} aria-label="Study Deck home"><span className="logo" aria-hidden="true">S</span><b>Study Deck</b></button>
      ${!plain && LEVELS.length > 1 && html`<${LevelMenu} pickLevel=${bar.pickLevel} />`}
      <nav className="cpills" ref=${pills} aria-label="Courses">${(plain ? [] : ORDER).map(([k]) => html`<button key=${k} className=${'cpill sp-' + k} aria-current=${String(k === cur)} onMouseEnter=${() => prefetch(k)} onPointerDown=${() => prefetch(k)} onClick=${() => open(k)}><i aria-hidden="true"></i>${M[k].short}</button>`)}</nav>
      <div className="tb-tools">
        <button className="tb-search" onClick=${openSearch} aria-label="Search">${Icon.search}<span>Search</span><kbd>/</kbd></button>
        <${LangButton} lang=${lang} setLang=${setLang} k=${cur} />
        <${LampButton} theme=${theme} compact=${true} />
      </div>
      ${children}
    </header>`;
  }

  /* ════════════ HOME: video spotlight, a past-paper question, bento tiles ════════════ */
  /* the home's video spotlight: the course whose videos went up last (videos.json "added"), its next unwatched video, then the others */
  /* the announcements on top of the home page: every video with an `ann` in videos.json, newest first, each until it is watched */
  const annVids = vids => vids.filter(v => v.ann && !store.get(vidKey(v), false)).sort((a, b) => (b.added || '') < (a.added || '') ? -1 : 1);
  function Announce({ v, openCourse }) {
    const play = t => { wantVid = { file: v.file, t }; openCourse(v.k, { mode: 'videos' }); };
    useEffect(() => { arFont(); }, []);
    return html`<section className="ann" aria-label="Announcement">
      ${v.poster && html`<button className="ann-poster" onClick=${() => play(0)} aria-label=${'Play: ' + v.title}><img src=${v.poster} alt="" width="880" height="440" decoding="async" /><span className="vt-go" aria-hidden="true">▶</span><span className="vt-min">${v.min} min</span></button>`}
      <div className="ann-text">
        <p className="ann-k"><b>★ Important</b><span>${M[v.k].name}</span></p>
        <h2>${v.title}</h2>
        <p>${v.ann.en}</p>
        <p className="vt-ar" dir="rtl" lang="ar">${v.ann.ar}</p>
        <div className="ann-go"><button className="ann-main" onClick=${() => play(0)}>▶ ${v.kind === 'exam' ? 'Watch the solutions' : 'Watch the review'}</button>${(v.ann.jump || []).map(([t, n]) => html`<button key=${t} onClick=${() => play(t)}><i>${mmss(t)}</i>${n}</button>`)}</div>
      </div>
    </section>`;
  }
  function Spotlight({ vids: every, ann, go, openCourse }) {
    // a video marked "quiet" in videos.json is on its course's Videos tab but not featured here, until it is announced
    const vids = every.some(v => !v.quiet) ? every.filter(v => !v.quiet) : every;
    const newest = k => vids.reduce((a, v) => v.k === k && (v.added || '') > a ? v.added : a, '');
    const left = vids.filter(v => !ann.some(a => a.file === v.file));   // a course whose only video is announced above gets no spotlight
    const k = [...new Set((left.length ? left : vids).map(v => v.k))].sort((a, b) => newest(b) < newest(a) ? -1 : newest(b) > newest(a) ? 1 : 0)[0];
    const seen = v => !!store.get(vidKey(v), false), by = (a, b) => vidRank(b) && vidRank(a) ? vidRank(a) - vidRank(b) : vidRank(b) - vidRank(a) || a.lecs[0] - b.lecs[0];
    const mine = vids.filter(v => v.k === k).sort(by), rest = vids.filter(v => v.k !== k).sort(by);
    const main = mine.filter(x => !ann.some(a => a.file === x.file));   // the announced videos are already above
    const v = main.find(x => !seen(x)) || main[0] || mine[0], fresh = Date.now() - new Date(newest(k)) < 30 * 86400000;
    const more = main.filter(x => x !== v).concat(rest).slice(0, 3);
    const name = x => x.title.replace(/^Lecture \d+ · /, ''), lec = x => x.kind === 'review' ? 'Final review' : x.kind === 'assign' ? 'Solved assignments' : x.kind ? 'Final exam' : (x.lecs.length > 1 ? 'Lectures ' + x.lecs.join(' & ') : (/^Lecture \d+/.exec(x.title) || ['Lecture ' + x.lecs[0]])[0]);
    const play = (x, t) => { wantVid = { file: x.file, t: t || 0 }; openCourse(x.k, { mode: 'videos' }); };
    // a few parts spread over the video, without its opening and summary
    const ch = (v.chapters || []).slice(1, -1), step = Math.max(1, ch.length / 4), parts = ch.length > 4 ? [0, 1, 2, 3].map(i => ch[Math.floor(i * step + step / 2)]) : ch;
    const thumb = (x, eager) => html`<span className="vt-img">${x.poster ? html`<img src=${x.poster} alt="" width="880" height="440" loading=${eager ? 'eager' : 'lazy'} decoding="async" />` : html`<b>${name(x)}</b>`}</span>`;
    useEffect(() => { arFont(); }, []);
    return html`<section className=${'spot sp-' + k} aria-label="Lecture videos">
      <div className="spot-main">
        <button className="spot-poster" onClick=${() => play(v)} aria-label=${'Play: ' + v.title}>${thumb(v, true)}<span className="vt-big" aria-hidden="true">▶</span><span className="vt-min">${v.min} min</span></button>
        <div className="spot-info">
          <p className="spot-tag">${fresh ? html`<b>New</b>` : null}<span>${M[k].short} videos · ${mine.filter(seen).length}/${mine.length} watched</span></p>
          <h2>${name(v)}</h2>
          <p className="vt-ar" dir="rtl" lang="ar">${v.kind === 'assign' ? 'حل أسايمنتات المادة بالعربي، خطوة بخطوة' : 'شرح ' + (v.kind ? 'أسئلة الفاينال' : 'المحاضرة ' + v.lecs.join(' و ')) + ' بالعربي، وحل أسئلة الامتحانات'}</p>
          <div className="spot-go"><button className="vt-btn main" onClick=${() => play(v)}>▶ Watch ${lec(v).toLowerCase()}</button>
            ${!v.kind && html`<button className="vt-btn" onClick=${() => openCourse(k, { mode: 'read', lec: v.lecs[0] })}>Read the notes</button>`}</div>
        </div>
      </div>
      ${parts.length > 0 && html`<div className="spot-parts"><span>Jump to</span>${parts.map(c => html`<button key=${c[0]} onClick=${() => play(v, c[0])}><i>${mmss(c[0])}</i>${c[1].split(/[,:] /)[0]}</button>`)}</div>`}
      <div className="spot-more">
        ${more.map(x => html`<button key=${x.file} className=${'sp-' + x.k} onClick=${() => play(x)}><span className="spot-th">${thumb(x)}<span className="vt-min">${x.min} min</span></span><small>${M[x.k].short} · ${lec(x)}</small><b>${name(x)}</b></button>`)}
        <button className="spot-all" onClick=${() => { go({ view: 'videos' }); window.scrollTo(0, 0); }}><b>${every.length}</b><span>All videos →</span></button>
      </div>
    </section>`;
  }
  /* one question from the past papers, answered right on the home page; it counts in the course's own progress like any quiz answer */
  function HomeQuestion({ level, lang, openCourse }) {
    const [deck, setDeck] = useState(() => (window.ASK && window.ASK[level]) || null), [failed, setFailed] = useState(false);
    const [n, setN] = useState(0), [pick, setPick] = useState(null), [score, setScore] = useState([0, 0]);
    useEffect(() => { if (!deck) loadScript(dataUrl('ask-' + level)).then(() => setDeck(window.ASK[level]), () => setFailed(true)); }, []);
    // a different order every day, one course after the other, without the questions already answered right
    const list = useMemo(() => {
      if (!deck) return [];
      const ks = ORDER.map(o => o[0]).filter(k => deck[k] && deck[k].length), d = today(), out = [];
      for (let r = 0; r < 16; r++) ks.forEach((_, i) => { const k = ks[(i + d) % ks.length], qs = deck[k]; if (r < qs.length) out.push(Object.assign({ k }, qs[(d + r) % qs.length])); });
      const todo = out.filter(q => !(store.get('stats:' + q.k, {})[q.id] || [0])[0]);
      return todo.length ? todo : out;
    }, [deck]);
    if (failed) return null;
    const q = list.length ? list[n % list.length] : null, done = pick != null;
    const choose = j => {
      if (done) return;
      const ok = j === q.a; setPick(j); setScore(s => [s[0] + (ok ? 1 : 0), s[1] + 1]);
      recordAnswers(q.k, [[q.id, ok]]);
      const miss = store.get('miss:' + q.k, []), fixed = store.get('fixed:' + q.k, []);
      if (ok && miss.includes(q.id)) { store.set('miss:' + q.k, miss.filter(x => x !== q.id)); if (!fixed.includes(q.id)) store.set('fixed:' + q.k, fixed.concat(q.id)); }
      if (!ok) { if (!miss.includes(q.id)) store.set('miss:' + q.k, miss.concat(q.id)); if (fixed.includes(q.id)) store.set('fixed:' + q.k, fixed.filter(x => x !== q.id)); }
      window.dispatchEvent(new Event('sd-store'));   // the accuracy and weak-spots tiles redraw at once
    };
    const why = j => html`<p className=${j === q.a ? 'ok' : 'no'}><${H} h=${q.o[j][1]} />${lang === 'ar' && q.ar && html`<${Ar} t=${q.ar[j]} />`}</p>`;
    return html`<section className=${'ask' + (q ? ' sp-' + q.k : '')} aria-label="A question from the past papers" aria-busy=${String(!q)}>
      <header><h2>Can you answer this one?</h2>${score[1] > 0 && html`<span className="ask-score">${score[0]}/${score[1]}</span>`}</header>
      ${q && html`
        <p className="ask-src"><i>${M[q.k].short}</i>${q.src}</p>
        <div className="ask-q"><${H} h=${q.q} /></div>
        <ol>${q.o.map((o, j) => html`<li key=${q.id + j}><button className=${done ? (j === q.a ? 'ok' : j === pick ? 'no' : 'off') : ''} aria-disabled=${String(done)} onClick=${() => choose(j)}><i>${done && j === q.a ? '✓' : done && j === pick ? '✕' : LET[j]}</i><${H} h=${o[0]} /></button></li>`)}</ol>
        <div className="ask-why" role="status">${done && html`${pick !== q.a && html`<b>Not quite</b>${why(pick)}`}${why(q.a)}`}</div>
        <footer><button className="ask-next" onClick=${() => { setPick(null); setN(x => x + 1); }}>${done ? 'Next question →' : 'Skip →'}</button>
          ${done && html`<button className="linkbtn" onClick=${() => openCourse(q.k, { mode: 'read', lec: q.n })}>Read Lecture ${q.n}</button>`}</footer>`}
    </section>`;
  }
  const lecOfId = id => { const m = /^x?(\d+)-/.exec(id); return m ? +m[1] : null; };
  function Home({ bar }) {
    const { go, openSearch, lang, setLang } = bar;
    // the tiles read saved progress directly, so redraw when it changes (including from another tab)
    const [, setTick] = useState(0);
    useEffect(() => { const f = () => setTick(t => t + 1); window.addEventListener('sd-store', f); return () => window.removeEventListener('sd-store', f); }, []);
    const lastAny = store.get('last', null);
    const last = lastAny && ORDER.some(o => o[0] === lastAny.course) ? lastAny : null;
    const rows = ORDER.map(([k, el]) => Object.assign({ k, el, readList: store.get('read:' + k, []) }, progressOf(k)));
    const sum = rows.reduce((a, r) => { a.due += r.due; a.read += r.read; a.lec += r.lectures; a.known += r.known; a.cards += r.cards; return a; }, { due: 0, read: 0, lec: 0, known: 0, cards: 0 });
    const h = new Date().getHours();
    const greet = h < 5 ? 'Up late' : h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
    const t = today(), daily = store.get('daily', {});
    const week = [6, 5, 4, 3, 2, 1, 0].map(d => { const v = daily[t - d] || [0, 0]; return { d: t - d, r: v[0], n: v[1] }; });
    const wk = week.reduce((a, x) => ({ r: a.r + x.r, n: a.n + x.n }), { r: 0, n: 0 });
    const ever = ORDER.reduce((a, [k]) => { Object.values(store.get('stats:' + k, {})).forEach(v => { a.r += v[0]; a.n += v[0] + v[1]; }); return a; }, { r: 0, n: 0 });
    const acc = wk.n ? wk : ever;
    const maxN = Math.max(1, ...week.map(x => x.n));
    const weak = ORDER.flatMap(([k]) => {
      const g = {}; store.get('miss:' + k, []).forEach(id => { const n = lecOfId(id); if (n != null) (g[n] = g[n] || []).push(id); });
      return Object.keys(g).map(n => ({ k, n: +n, ids: g[n] }));
    }).sort((a, b) => b.ids.length - a.ids.length).slice(0, 3);
    const dueTop = rows.filter(r => r.due).sort((a, b) => b.due - a.due)[0];
    const papers = ORDER.reduce((a, [k]) => a + (M[k].exams || 0), 0);
    const paperCourse = last && M[last.course] ? last.course : ORDER[0][0];
    const cont = last && M[last.course] ? last : null;
    const posf = cont && cont.mode === 'read' && typeof cont.lec === 'number' ? store.get('posf:' + cont.course + ':' + cont.lec, null) : null;
    const contPct = !cont ? 0 : posf != null ? Math.round(posf * 100)
      : Math.round(progressOf(cont.course).read / Math.max(1, M[cont.course].lectures.length) * 100);
    const contWhat = !cont ? '' : cont.mode === 'read' && typeof cont.lec === 'number' ? 'of this lecture read' : 'of the course read';
    const modeName = { path: 'Path', read: 'Notes', videos: 'Videos', hf: 'Head First', cards: 'Cards', ask: 'Q&A', quiz: 'Quiz', papers: 'Past papers', progress: 'Progress', miss: 'Progress' };
    const openCourse = (k, extra) => { go(Object.assign({ view: 'course', course: k, mode: 'path', lec: lastLec(k), anchor: null, quizPreset: null, cardFocus: null, cardLec: null }, extra || {})); window.scrollTo(0, 0); };
    const dayLetter = d => 'SMTWTFS'[new Date(d * 86400000).getUTCDay()];
    const vids = levelVideos(), ann = annVids(vids);
    // tiles that sit in different places with and without videos on the level
    const contTile = cont ? html`<button className=${'tile t-cont sp-' + cont.course} onMouseEnter=${() => prefetch(cont.course)} onPointerDown=${() => prefetch(cont.course)} onClick=${() => go(Object.assign({}, cont, { view: 'course' }))}>
              <span className="ring" style=${{ '--p': contPct }} aria-hidden="true"><i>${contPct}%</i></span>
              <span className="tc-text"><span className="tl">Continue · ${modeName[cont.mode] || 'Notes'}</span>
                <b className="tc-title">${typeof cont.lec === 'number' ? lecTitle(cont.course, cont.lec) : cont.lec === 'rev' ? 'Revision sheet' : cont.lec === 'mid' ? 'Midterm summary' : cont.lec === 'midviz' ? 'Midterm animations' : cont.lec === 'fin' ? 'Final summary' : cont.lec === 'finviz' ? 'Final animations' : M[cont.course].name}</b>
                <span className="tc-sub">${M[cont.course].name}${typeof cont.lec === 'number' ? ' · Lecture ' + cont.lec : ''} · ${contPct}% ${contWhat}</span>
                <span className="tgo">Resume →</span></span>
            </button>`
          : html`<button className="tile t-cont" onClick=${() => openCourse(ORDER[0][0])}>
              <span className="ring" style=${{ '--p': 0 }} aria-hidden="true"><i>0%</i></span>
              <span className="tc-text"><span className="tl">Start here</span><b className="tc-title">Pick a course and follow its path</b>
                <span className="tc-sub">Each lecture is a stop: read the notes, flip the cards, pass the quiz.</span><span className="tgo">Open ${M[ORDER[0][0]].name} →</span></span>
            </button>`;
    const dueTile = html`<button className="tile t-due" disabled=${!dueTop} onClick=${() => dueTop && openCourse(dueTop.k, { mode: 'cards', cardsAuto: Date.now() })}>
            <span className="tl">Cards due today</span><b className="big">${sum.due}</b>
            <span className="tsub">${dueTop ? 'Start with ' + M[dueTop.k].short + ' →' : 'All caught up'}</span>
            <span className="stk" aria-hidden="true"><i></i><i></i><i></i></span>
          </button>`;
    const accTile = html`<div className="tile t-acc">
            <span className="tl">${wk.n ? 'Quiz accuracy · last 7 days' : 'Quiz accuracy'}</span>
            <b className="big">${acc.n ? Math.round(acc.r / acc.n * 100) + '%' : '–'}</b>
            <span className="tsub">${wk.n ? wk.n + (wk.n === 1 ? ' answer' : ' answers') + ' this week' : ever.n ? ever.n + (ever.n === 1 ? ' answer' : ' answers') + ' so far' : 'No answers yet'}</span>
            <span className="bars" aria-label="Answers per day, last 7 days">${week.map(x => html`<span key=${x.d} title=${x.n + ' answers, ' + x.r + ' right'}><b><i style=${{ height: (x.n ? Math.max(12, x.n / maxN * 100) : 5) + '%', opacity: x.n ? 1 : .35 }}></i></b><em>${dayLetter(x.d)}</em></span>`)}</span>
          </div>`;
    const revOf = (kd, view, badge, label, title, what) => {
      const ks = ORDER.map(o => o[0]).filter(k => M[k][kd]), n = ks.reduce((a, k) => a + M[k][kd].prof + M[k][kd].mine, 0);
      return html`<button className=${'tile t-rev ' + kd} onClick=${() => { go({ view }); window.scrollTo(0, 0); }}>
        <span className="tl">${badge} ${label}</span><b className="tc-title">${title}</b>
        <span className="tsub">${ks.length} course${ks.length === 1 ? '' : 's'} · ${what} · ${n.toLocaleString('en')} questions →</span></button>`;
    };
    const revTile = ORDER.some(([k]) => M[k].fin) ? revOf('fin', 'final', '★', 'For the final exam', 'Final revision', 'every lecture')
      : ORDER.some(([k]) => M[k].mid) ? revOf('mid', 'midterm', '✎', 'For the midterm', 'Midterm revision', 'only its lectures') : null;
    return html`<div className="page home-page">
      <${Topbar} bar=${bar} cur=${null} />
      <main className="content home">
        <div className="hello">
          <div className="hello-l">
            <p className="hello-k">${LEVEL.name} · ${LEVEL.sem}</p>
            <h1>${greet}</h1>
            <p>${ORDER.length} courses · ${sum.lec} lectures · ${papers} solved past papers</p>
          </div>
          <div className="hello-r">
            ${LEVELS.length > 1 && html`<${LevelPick} pickLevel=${bar.pickLevel} />`}
            <button className="hsearch" onClick=${openSearch}>${Icon.search}<span>Search notes and papers…</span><kbd>/</kbd></button>
          </div>
        </div>
        ${ann.map(a => html`<${Announce} key=${a.file} v=${a} openCourse=${openCourse} />`)}
        <div className="htop">
          ${vids.length > 0 ? html`<${Spotlight} vids=${vids} ann=${ann} go=${go} openCourse=${openCourse} />` : html`<div className="hstack">${contTile}<div>${dueTile}${accTile}</div></div>`}
          <${HomeQuestion} key=${LEVEL.id} level=${LEVEL.id} lang=${lang} openCourse=${openCourse} />
        </div>
        <div className="bento">
          ${vids.length > 0 && html`${contTile}${revTile}${dueTile}`}
          <div className="t-courses" style=${{ '--n': rows.length }}>
            <div className="t-head"><h2>${LEVEL.name}, ${LEVEL.sem} courses</h2><span>${sum.read} of ${sum.lec} lectures read</span></div>
            ${rows.map(r => html`<button key=${r.k} className=${'tile t-course sp-' + r.k} title=${M[r.k].name} onMouseEnter=${() => prefetch(r.k)} onPointerDown=${() => prefetch(r.k)} onClick=${() => openCourse(r.k)}>
            <span className="tcs">${M[r.k].code.split(' / ')[0]}${r.el ? ' · Elective' : ''}</span>
            <b className="tcn">${M[r.k].name}</b>
            ${(M[r.k].videos || []).length > 0 && html`<span className="tcv">▶ ${M[r.k].videos.length} videos</span>`}
            <span className="dots" aria-hidden="true">${M[r.k].lectures.map(l => html`<i key=${l.n} className=${r.readList.includes(l.n) ? 'f' : ''}></i>`)}</span>
            <span className="tcf"><span>${r.read}/${r.lectures} read</span>${r.due ? html`<em>${r.due} due</em>` : null}</span>
          </button>`)}</div>
          <div className="tile t-weak">
            <span className="tl">Weak spots, from your mistakes</span>
            ${weak.length ? html`<ul>${weak.map(w => html`<li key=${w.k + w.n}><button className=${'sp-' + w.k} onClick=${() => openCourse(w.k, { mode: 'quiz', lec: w.n, quizPreset: { ids: w.ids, t: Date.now(), from: 'home' } })}>
                <i aria-hidden="true"></i><span>${M[w.k].short} · L${w.n} ${shortTitle(lecTitle(w.k, w.n), 40)}</span><em>${w.ids.length} to fix</em></button></li>`)}</ul>`
              : html`<p className="tempty">Questions you get wrong collect here, grouped by lecture, so you know what to fix before the exam.</p>`}
          </div>
          ${vids.length > 0 ? accTile : revTile}
          <button className=${'tile t-papers' + (vids.length || revTile ? '' : ' wide')} onClick=${() => openCourse(paperCourse, { mode: 'papers' })}>
            <span className="tl">Solved past papers</span><b className="big">${papers}</b><span className="tsub">Every answer explained · open ${M[paperCourse].short} →</span>
          </button>
        </div>
        <p className="foot">Built from the course slides, revision sheets and past papers on the MA Platform. Where an official answer key disagrees with the lectures, both are shown. Progress is saved in this browser only.</p>
      </main>
    </div>`;
  }

  /* ════════════ MIDTERM: the midterm lectures of each course, summary + practice ════════════ */
  const lecRange = ls => ls.length > 1 && ls[ls.length - 1] - ls[0] === ls.length - 1 ? 'L' + ls[0] + '–L' + ls[ls.length - 1] : 'L' + ls.join(', L');
  function RevPage({ bar, kd }) {
    const { go, lang } = bar;
    const [, setTick] = useState(0);
    useEffect(() => { const f = () => setTick(t => t + 1); window.addEventListener('sd-store', f); return () => window.removeEventListener('sd-store', f); }, []);
    const ks = kd.list.filter(k => ORDER.some(o => o[0] === k));
    const rows = ks.map(k => {
      const m = M[k][kd.key], st = store.get('stats:' + k, {});
      let r = 0, n = 0, seen = 0;
      Object.keys(st).forEach(id => { if (m.lecs.includes(lecOfId(id))) { seen++; r += st[id][0]; n += st[id][0] + st[id][1]; } });
      return { k, m, acc: n ? Math.round(r / n * 100) : null, seen, total: m.prof + m.mine, rev: store.get(kd.viz + ':' + k, []).length };
    });
    const tot = rows.reduce((a, x) => ({ prof: a.prof + x.m.prof, mine: a.mine + x.m.mine, lec: a.lec + x.m.lecs.length, figs: a.figs + (x.m.figs || 0) }), { prof: 0, mine: 0, lec: 0, figs: 0 });
    const open = (k, extra) => { go(Object.assign({ view: 'course', course: k, mode: 'quiz', lec: undefined, anchor: null, quizPreset: null, cardFocus: null, cardLec: null }, extra)); window.scrollTo(0, 0); };
    const quiz = (k, p) => open(k, { quizPreset: Object.assign({ lecs: M[k][kd.key].lecs, t: Date.now(), from: kd.key }, p) });
    return html`<div className=${'page home-page mid-page' + (kd.key === 'fin' ? ' fin-page' : '')}>
      <${Topbar} bar=${bar} cur=${null} />
      <main className="content home mid">
        <div className="mid-hero">
          <div className="row mid-links"><button className="linkbtn mid-back" onClick=${() => go({ view: 'shelf' })}>← Home</button>
            ${kd.key === 'fin' && ORDER.some(o => MIDS.includes(o[0])) && html`<button className="linkbtn mid-back" onClick=${() => { go({ view: 'midterm' }); window.scrollTo(0, 0); }}>Midterm revision →</button>`}
            ${kd.key === 'mid' && ORDER.some(o => FINS.includes(o[0])) && html`<button className="linkbtn mid-back" onClick=${() => { go({ view: 'final' }); window.scrollTo(0, 0); }}>Final revision →</button>`}</div>
          <p className="hello-k">${LEVEL.name} · ${LEVEL.sem} · ${kd.Name}</p>
          <h1>${kd.Name} revision</h1>
          <p className="mid-lede">${kd.lede}</p>
          <div className="mid-total">
            <span><b>${rows.length}</b> course${rows.length === 1 ? '' : 's'}</span><span><b>${tot.lec}</b> lectures</span><span><b>${tot.prof}</b> doctor’s questions</span><span><b>${tot.mine}</b> more practice</span><span><b>${tot.figs}</b> animations</span>
          </div>
          <ol className="mid-steps">
            <li><b>1</b><span>Read the ${kd.name} summary</span></li>
            <li><b>2</b><span>Replay the animations</span></li>
            <li><b>3</b><span>Practise, the doctor’s questions first</span></li>
            <li><b>4</b><span>Sit a timed mock ${kd.name}</span></li>
          </ol>
        </div>
        ${kd.key === 'fin' && rows.filter(r => !focusOf(r.k) && (M[r.k].videos || []).some(isStar)).map(r => html`<div key=${'sv-' + r.k} className=${'fp-wrap sp-' + r.k}><p className="fp-course">${M[r.k].name}</p><${StarVideos} k=${r.k} /></div>`)}
        ${kd.key === 'fin' && rows.filter(r => focusOf(r.k)).map(r => html`<div key=${'fp-' + r.k} className=${'fp-wrap sp-' + r.k}><p className="fp-course">${M[r.k].name}</p><${FocusPanel} k=${r.k} to=${x => open(r.k, x)} /></div>`)}
        <div className="mid-grid">
          ${rows.map(({ k, m, acc, seen, total, rev }) => html`<article key=${k} className=${'mid-card sp-' + k}>
            <header className="mc-head">
              <span className="tcs">${M[k].code} · ${lecRange(m.lecs)}</span>
              <h2>${M[k].name}</h2>
              <p className="mc-by">${M[k].by}</p>
              <p className="mc-scope">${m.scope}${lang === 'ar' && m.scope_ar ? html` <span className="ar" dir="rtl" lang="ar">${m.scope_ar}</span>` : null}</p>
            </header>
            <div className="mc-body">
              <ol className="mc-lecs">${M[k].lectures.filter(l => m.lecs.includes(l.n)).map(l => html`<li key=${l.n} className=${kd.key === 'fin' && isEss(k, l.n) ? 'ess' : ''}><span>L${l.n}</span>${shortTitle(cleanTitle(l.title), 60)}${kd.key === 'fin' && isEss(k, l.n) ? html` <${EssStamp} small />` : null}</li>`)}</ol>
              <div className="mc-nums">
                <div><b>${m.prof}</b><span>doctor’s</span></div>
                <div><b>${m.mine}</b><span>more practice</span></div>
                <div><b>${acc == null ? '–' : acc + '%'}</b><span>${seen ? seen + ' of ' + total + ' tried' : 'not started'}</span></div>
              </div>
              <div className="mc-meter" aria-hidden="true"><i style=${{ width: Math.min(100, Math.round(seen / Math.max(1, total) * 100)) + '%' }}></i></div>
              <div className="mc-acts">
                <button className="btn solid" onMouseEnter=${() => prefetch(k)} onPointerDown=${() => prefetch(k)} onClick=${() => open(k, { mode: 'read', lec: kd.key })}>Summary · ${m.pts} points</button>
                ${m.figs > 0 && html`<button className="btn solid mc-viz" onMouseEnter=${() => prefetch(k)} onPointerDown=${() => prefetch(k)} onClick=${() => open(k, { mode: 'read', lec: kd.viz, vizLec: null })}>Animations · ${rev ? rev + '/' : ''}${m.figs}</button>`}
                <button className="btn solid mc-go" onMouseEnter=${() => prefetch(k)} onPointerDown=${() => prefetch(k)} onClick=${() => quiz(k, { order: 'prof' })}>Practise all ${total}, doctor’s first</button>
                <button className="btn" disabled=${!m.prof} onClick=${() => quiz(k, { only: 'prof' })}>Doctor’s only (${m.prof})</button>
                <button className="btn" onClick=${() => quiz(k, { only: 'mine' })}>More practice (${m.mine})</button>
                ${kd.key === 'fin' && M[k].hfin && html`<button className="btn solid mc-hf" onMouseEnter=${() => prefetch(k)} onPointerDown=${() => prefetch(k)} onClick=${() => open(k, { mode: 'hf', hf: 'final' })}><span className="hfmark" aria-hidden="true">HF</span>Head First revision</button>`}
                ${kd.key === 'fin' && M[k].exams > 0 && html`<button className="btn ghost" onClick=${() => open(k, { mode: 'papers' })}>Past papers (${M[k].exams})</button>`}
                <button className="btn ghost" onClick=${() => quiz(k, { mock: kd.mock })}>Timed mock · ${kd.mock} questions · ${Math.round(kd.mock * 1.5)} min</button>
              </div>
            </div>
          </article>`)}
        </div>
        <p className="foot">${kd.foot} Summaries and questions come only from the lectures; the doctor’s questions are from past exams, sheets and the lecture slides.</p>
      </main>
    </div>`;
  }

  // every visual in the midterm lectures, one lecture at a time, with its headline, its place in the notes and a "reviewed" tick
  function RevViz({ k, go, lecStart, kd }) {
    const c = C[k], m = c[kd.data], A = arOf(k);
    const [done, setDone] = usePersist(kd.viz + ':' + k, []);
    const lecs = c.lectures.filter(l => m && m.lecs.includes(l.n));
    const items = useMemo(() => lecs.map(l => {
      const out = [];
      l.notes.forEach((s, i) => {
        [].concat(s.fig || []).forEach(n => out.push({ id: n, kind: 'fig', s, i, n }));
        [].concat(s.viz || []).forEach((v, j) => out.push({ id: 'viz:' + l.n + '-' + i + '-' + j, kind: 'viz', s, i, v }));
      });
      return { l, out };
    }), [k]);
    const [lecN, setLecN] = useState(() => lecs.some(l => l.n === lecStart) ? lecStart : ((items.find(x => x.out.some(f => !done.includes(f.id))) || items[0] || {}).l || {}).n);
    useEffect(() => { window.scrollTo(0, 0); }, [lecN]);
    if (!m) return html`<div className="paper empty"><span className="pen">No ${kd.name} for this course.</span></div>`;
    const cur = items.find(x => x.l.n === lecN) || items[0];
    const total = items.reduce((a, x) => a + x.out.length, 0), seen = items.reduce((a, x) => a + x.out.filter(f => done.includes(f.id)).length, 0);
    const arL = arLec(k, cur.l.n);
    const toggle = id => setDone(d => d.includes(id) ? d.filter(x => x !== id) : d.concat(id));
    const idx = items.indexOf(cur), nextL = items[idx + 1];
    return html`<div className="midviz">
      <article className="paper mv-head">
        <p className="kicker" style=${{ color: 'var(--c)' }}>${kd.Name} · ${c.short} · ${lecRange(m.lecs)}</p>
        <h2>${kd.Name} animations</h2>
        <p className="meta">Every animation and diagram from the ${kd.name} lectures, in lecture order. Play each one, say what it shows, then tick it.</p>
        <div className="mv-prog"><span className="mc-meter"><i style=${{ width: Math.round(seen / Math.max(1, total) * 100) + '%' }}></i></span><b>${seen} of ${total} reviewed</b></div>
        <div className="mv-lecs" role="tablist" aria-label="Lectures">${items.map(x => { const d = x.out.filter(f => done.includes(f.id)).length; return html`<button key=${x.l.n} role="tab" aria-selected=${String(x.l.n === cur.l.n)} onClick=${() => setLecN(x.l.n)}>
          <b>L${x.l.n}</b><span>${d === x.out.length && d ? '✓ ' : ''}${d}/${x.out.length}</span></button>`; })}</div>
        <div className="row" style=${{ flexWrap: 'wrap', marginTop: '10px' }}>
          <button className="btn ghost small" onClick=${() => go({ mode: 'read', lec: kd.key })}>${kd.Name} summary</button>
          <button className="btn ghost small" onClick=${() => go({ view: kd.view })}>All ${kd.name} courses</button>
        </div>
      </article>
      <h3 className="mv-lt"><span className="sec">L${cur.l.n}</span>${cleanTitle(cur.l.title)}</h3>
      ${cur.out.length === 0 && html`<div className="paper empty">This lecture has no animations.</div>`}
      ${cur.out.map((f, j) => { const an = arL && arL.notes && arL.notes[f.i]; const ok = done.includes(f.id); return html`<article key=${f.id} className=${'paper mv-item' + (ok ? ' done' : '')}>
        <p className="mv-k"><span className="mv-n">${j + 1}/${cur.out.length}</span><span>§${f.i + 1} · <${H} h=${f.s.h} /></span></p>
        ${f.kind === 'fig' ? figWithHead(f.s, an, f.n, !!A) : html`<${VizBlock} spec=${f.v} ar=${!!A} k=${k} />`}
        <div className="mv-acts">
          <button className=${'btn' + (ok ? ' solid' : '')} aria-pressed=${String(ok)} onClick=${() => toggle(f.id)}>${ok ? '✓ Reviewed' : 'Mark as reviewed'}</button>
          <button className="btn ghost" onClick=${() => go({ mode: 'read', lec: cur.l.n, anchor: 'sec-' + cur.l.n + '-' + f.i })}>Open in the notes →</button>
        </div>
      </article>`; })}
      ${nextL && html`<button className="btn solid mv-next" onClick=${() => setLecN(nextL.l.n)}>Next: lecture ${nextL.l.n} animations →</button>`}
    </div>`;
  }

  function RevSheet({ k, go, kd }) {
    const c = C[k], m = c[kd.data], A = arOf(k), arm = A && A[kd.data];
    useEffect(() => { window.scrollTo(0, 0); }, [k]);
    if (!m) return html`<div className="paper empty"><span className="pen">No ${kd.name} summary for this course.</span></div>`;
    const secs = m.sections.map((s, i) => Object.assign({ i, ar: arm && arm[i] }, s));
    const lecs = c.lectures.filter(l => m.lecs.includes(l.n));
    const jump = n => { const el = document.getElementById(kd.key + '-' + n); if (el) el.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'start' }); };
    const prof = quizOf(k).filter(q => m.lecs.includes(q.lec) && isProf(q)).length, all = quizOf(k).filter(q => m.lecs.includes(q.lec)).length;
    return html`<div className="read">
      <div className="readcol">
        <article className="paper revsheet midsheet">
          <header className="page-head">
            <p className="kicker" style=${{ color: 'var(--c)' }}>${kd.Name} · ${c.short} · ${lecRange(m.lecs)}</p>
            <h2>${kd.Name} summary</h2>
            <p className="meta">${m.scope} · what to know for the ${kd.name}, lecture by lecture, ending with what the doctors ask.</p>
            <div className="row" style=${{ marginTop: '12px', flexWrap: 'wrap' }}>
              <button className="btn solid" onClick=${() => go({ mode: 'quiz', quizPreset: { lecs: m.lecs, order: 'prof', t: Date.now() } })}>Practise all ${all}, doctor’s first</button>
              <button className="btn" disabled=${!prof} onClick=${() => go({ mode: 'quiz', quizPreset: { lecs: m.lecs, only: 'prof', t: Date.now() } })}>Doctor’s only (${prof})</button>
              ${kd.key === 'fin' && M[k].hfin && html`<button className="btn" onClick=${() => go({ mode: 'hf', hf: 'final' })}><span className="hfmark" aria-hidden="true">HF</span>Head First revision</button>`}
              ${M[k][kd.key] && M[k][kd.key].figs > 0 && html`<button className="btn" onClick=${() => go({ mode: 'read', lec: kd.viz, vizLec: null })}>Animations (${M[k][kd.key].figs})</button>`}
              <button className="btn ghost" onClick=${() => go({ view: kd.view })}>All ${kd.name} courses</button>
            </div>
          </header>
          ${kd.key === 'fin' && html`<${StarVideos} k=${k} />`}
          ${kd.key === 'fin' && focusOf(k) && html`<${FocusPanel} k=${k} to=${x => { go(x); window.scrollTo(0, 0); }} />`}
          ${lecs.map(l => html`<section key=${l.n} className=${'rev-lec' + (kd.key === 'fin' && isEss(k, l.n) ? ' ess' : '')} id=${kd.key + '-' + l.n}>
            <h3><span className="sec">L${l.n}</span>${l.title}${kd.key === 'fin' && isEss(k, l.n) ? html` <${EssStamp} />` : null}</h3>
            ${secs.filter(s => s.lec === l.n).map(s => html`<div key=${s.i} className=${'mid-sec' + (/doctors? ask|likely questions/i.test(s.h) ? ' asks' : '')}>
              <h4><${H} h=${s.h} />${s.ar && s.ar.h ? html`<${Ar} t=${s.ar.h} cls="arh" />` : null}</h4>
              <ul>${s.pts.map((p, j) => html`<li key=${j}><${H} h=${p} /><${Ar} t=${s.ar && s.ar.pts[j]} /></li>`)}</ul>
            </div>`)}
            <div className="row" style=${{ margin: '6px 0 10px' }}>
              <button className="btn ghost small" onClick=${() => go({ mode: 'quiz', quizPreset: { lecs: [l.n], order: 'prof', t: Date.now() } })}>Quiz lecture ${l.n}</button>
              <button className="btn ghost small" onClick=${() => go({ mode: 'read', lec: kd.viz, vizLec: l.n })}>Animations of lecture ${l.n}</button>
              <button className="btn ghost small" onClick=${() => go({ mode: 'read', lec: l.n, anchor: null })}>Full notes</button>
            </div>
          </section>`)}
        </article>
      </div>
      <aside className="outline" aria-label=${"Lectures in the " + kd.name}>
        <p className="kicker">In the ${kd.name}</p>
        <ol>${lecs.map(l => html`<li key=${l.n}><button onClick=${() => jump(l.n)}><span className="on-n">L${l.n}</span><span>${l.title}</span></button></li>`)}</ol>
      </aside>
    </div>`;
  }

  /* ════════════ COURSE ════════════ */
  function CourseView({ nav, bar }) {
    const { go } = bar;
    const k = nav.course, c = M[k];
    const [status, retry] = useCourse(k);
    const [known, setKnown] = usePersist('known:' + k, []);
    const [miss, setMiss] = usePersist('miss:' + k, []);
    const [fixed, setFixed] = usePersist('fixed:' + k, []);
    const [best, setBest] = usePersist('best:' + k, null);
    const [read, setRead] = usePersist('read:' + k, []);
    const barRef = useRef(null);
    const mode = nav.mode === 'miss' ? 'progress' : nav.mode === 'videos' && !c.videos ? 'path' : (nav.mode || 'path');
    // with no lecture chosen, the path points at the first lecture you haven't read
    const lecN = nav.lec === 'rev' ? 'rev' : (nav.lec === 'mid' || nav.lec === 'midviz') && c.mid ? nav.lec : (nav.lec === 'fin' || nav.lec === 'finviz') && c.fin ? nav.lec : c.lectures.some(l => l.n === nav.lec) ? nav.lec : ((c.lectures.find(l => !read.includes(l.n)) || c.lectures[0]).n);

    useEffect(() => { if (!nav.anchor) window.scrollTo(0, 0); }, [mode]);

    const modes = [
      ['path', 'Path', null],
      ['read', 'Notes', c.lectures.length]
    ].concat(c.videos ? [['videos', 'Videos', c.videos.length]] : [], c.hf ? [['hf', 'Head First', c.hf.length]] : []).concat([
      ['cards', 'Cards', c.cards],
      ['ask', 'Q&A', c.qa],
      ['quiz', 'Quiz', c.quiz],
      ['papers', 'Past papers', c.exams],
      ['progress', 'Progress', miss.length || null]
    ]);
    return html`<div className="page">
      <${Topbar} bar=${bar} cur=${k}><div className="readbar" hidden=${mode !== 'read' || status !== 'ready' || lecN === 'rev' || lecN === 'mid' || lecN === 'midviz' || lecN === 'fin' || lecN === 'finviz'}><i ref=${barRef}></i></div></${Topbar}>
      <section className=${'band' + (mode === 'path' ? ' tall' : '')}>
        <div className="band-in">
          <div className="band-top">
            <div className="band-id">
              <p className="band-k">${LEVEL.name} · ${LEVEL.sem} · ${c.code} · ${ORDER.find(o => o[0] === k)[1] ? 'Elective' : 'Core course'}</p>
              <h1>${c.name}</h1>
              <p className="band-by">${c.by}</p>
              ${c.fin && html`<button className="band-mid band-fin" onClick=${() => go({ mode: 'read', lec: 'fin', anchor: null })}>Final · all ${c.fin.lecs.length} lectures summary →</button>`}
              ${!c.fin && c.mid && html`<button className="band-mid" onClick=${() => go({ mode: 'read', lec: 'mid', anchor: null })}>Midterm · L${c.mid.lecs[0]}–L${c.mid.lecs[c.mid.lecs.length - 1]} summary →</button>`}
            </div>
            <div className="band-stats">
              <div><b>${read.length}<em>/${c.lectures.length}</em></b><span>lectures read</span></div>
              <div><b>${known.length}<em>/${c.cards}</em></b><span>cards known</span></div>
              <div><b>${best == null ? '–' : best + '%'}</b><span>best quiz</span></div>
            </div>
          </div>
          <nav className="ctabs" role="tablist" aria-label="Course sections">
            ${modes.map(([id, label, n]) => html`<button key=${id} role="tab" className="ctab" aria-selected=${String(mode === id)}
              onClick=${() => go({ mode: id, anchor: null, quizPreset: null, cardFocus: null, cardLec: null })}>${label}${n != null ? html`<span className="n">${n}</span>` : null}</button>`)}
          </nav>
        </div>
      </section>
      <main className=${'content course m-' + mode}>
        ${status === 'loading' && html`<div className="paper loadsheet" aria-busy="true"><span className="pen">Opening ${c.name}…</span><i></i><i></i><i></i></div>`}
        ${status === 'error' && html`<div className="paper empty"><span className="pen">Couldn't load this course.</span>Check your internet connection, then try again.<div style=${{ marginTop: '14px' }}><button className="btn" onClick=${retry}>Try again</button></div></div>`}
        ${status === 'ready' && nav.hf != null && html`<${HeadFirstHost} k=${k} n=${nav.hf} go=${go} />`}
        ${status === 'ready' && html`<${CourseBody} k=${k} mode=${mode} nav=${nav} go=${go} lecN=${lecN} known=${known} setKnown=${setKnown} miss=${miss} setMiss=${setMiss} fixed=${fixed} setFixed=${setFixed} best=${best} setBest=${setBest} read=${read} setRead=${setRead} barRef=${barRef} onSection=${() => {}} />`}
      </main>
    </div>`;
  }

  /* ════════════ EXAM FOCUS: the essay chapters and the topics the doctors called important ════════════ */
  // to(extra) opens the course with extra nav (mode, lec, anchor…), so the panel works on the course page and on the Final page
  function StarVideos({ k, go }) {
    const vs = focusOf(k) ? [] : (M[k].videos || []).filter(isStar);
    return vs.length ? html`<div className="vidblock starvids">${vs.map(v => html`<${VideoCard} key=${v.file} v=${v} k=${k} go=${go} />`)}</div>` : null;
  }
  function FocusPanel({ k, to }) {
    const f = focusOf(k);
    const [ok, setOk] = usePersist('focus:' + k, []);
    if (!f) return null;
    const c = M[k], tick = i => setOk(o => o.includes(i) ? o.filter(x => x !== i) : o.concat(i));
    const lecT = n => (c.lectures.find(l => l.n === n) || {}).title || '';
    const drill = f.drill != null && c.exams > f.drill;
    const openDrill = () => { store.set('paper:' + k, f.drill); to({ mode: 'papers' }); };
    return html`<section className="focus-panel" aria-label="Exam focus">
      <header className="fp-head">
        <p className="eyebrow">Exam focus · ${c.short} final${f.updated ? ' · ' + f.updated : ''}</p>
        <h3>What the doctors pointed at</h3>
      </header>
      ${(c.videos || []).filter(isStar).map(v => html`<div key=${v.file} className="vidblock"><${VideoCard} v=${v} k=${k} /></div>`)}
      ${f.essay && html`<div className="fp-ess">
        <${EssStamp} />
        <p><${H} h=${f.essay.en} /><${FAr} t=${f.essay.ar} /></p>
        <div className="fp-chaps">${f.essay.lecs.map(n => html`<div key=${n} className="fp-chap">
          <span className="fp-n">${n}</span><b>${cleanTitle(lecT(n))}</b>
          <span className="fp-acts">
            <button className="btn small solid" onClick=${() => to({ mode: 'read', lec: n, anchor: null })}>Notes</button>
            ${c.hf && c.hf.includes(n) && html`<button className="btn small" onClick=${() => to({ mode: 'hf', hf: n })}><span className="hfmark" aria-hidden="true">HF</span>Head First</button>`}
            <button className="btn small" onClick=${() => to({ mode: 'ask', askLec: n })}>Essay Q&A</button>
          </span></div>`)}</div>
        ${drill && html`<button className="btn solid fp-drill" onClick=${openDrill}>✎ Essay drill: ${f.drillN || ''} written questions with model answers →</button>`}
      </div>`}
      ${f.hot && html`<div className="fp-hot">
        <div className="fp-hot-h"><h4>Called important in the lectures</h4><span className="fp-count">${ok.filter(i => i < f.hot.items.length).length} of ${f.hot.items.length} ready</span></div>
        <p className="fp-src"><${H} h=${f.hot.en} /><${FAr} t=${f.hot.ar} /></p>
        <ol>${f.hot.items.map((h, i) => html`<${React.Fragment} key=${i}>${h.g && html`<li className="fp-g">${h.g}<${FAr} t=${h.g_ar} /></li>`}<li className=${ok.includes(i) ? 'done' : ''}>
          <button className="fp-tick" aria-pressed=${String(ok.includes(i))} title="I can explain this without notes" onClick=${() => tick(i)}>${ok.includes(i) ? '✓' : ''}</button>
          <span className="fp-t"><${H} h=${h.t} />${isEssTopic(k, h) ? html` <${EssStamp} small />` : null}${h.came && html` <span className="fp-came">${h.came}</span>`}<${FAr} t=${h.ar} /></span>
          <span className="fp-links">${h.at.map(([n, si], j) => html`<button key=${j} className="fp-link" onClick=${() => to({ mode: 'read', lec: n, anchor: 'sec-' + n + '-' + si })}>L${n} §${si + 1}</button>`)}${h.vid && html`<button className="fp-link vid" aria-label=${'Watch: ' + strip(h.t)} onClick=${() => { wantVid = { file: h.vid[0], t: h.vid[1] }; to({ mode: 'videos' }); }}>▶ ${mmss(h.vid[1])}</button>`}</span>
        </li></${React.Fragment}>`)}</ol>
      </div>`}
    </section>`;
  }
  const isEssTopic = (k, h) => h.at.some(a => isEss(k, a[0]));

  /* ════════════ PATH: each lecture is a stop ════════════ */
  function PathView({ k, lecN, go, read, known }) {
    const c = C[k], stats = store.get('stats:' + k, {}), knownSet = new Set(known);
    const stops = c.lectures.map(l => ({ n: l.n, t: l.title, done: read.includes(l.n) })).concat([{ n: 'rev', t: 'Revision sheet', done: false, last: true }]);
    const N = stops.length;
    const pts = stops.map((s, i) => ({ x: 7 + i * 86 / Math.max(1, N - 1), y: i % 2 ? 32 : 64 }));
    const lastDone = stops.reduce((a, s, i) => s.done ? i : a, -1);
    const line = arr => arr.map((p, i) => (i ? 'L' : 'M') + (p.x * 10).toFixed(1) + ' ' + (p.y * 2.4).toFixed(1)).join(' ');
    const sel = (key, s) => go({ lec: s.n });
    const l = c.lectures.find(x => x.n === lecN);
    let detail;
    if (!l) {
      detail = html`<div className="stop">
        <div className="st-info"><p className="eyebrow">Last stop</p><h2>Revision sheet</h2><p>Every key term, formula and past-paper answer in one place, for the night before the exam.</p></div>
        <button className="step go" onClick=${() => go({ mode: 'read', lec: 'rev', anchor: null })}><span className="sn">1</span><b>Open the revision sheet</b><span>All ${c.lectures.length} lectures</span><em>Open →</em></button>
        <button className="step" onClick=${() => go({ mode: 'quiz' })}><span className="sn">2</span><b>Timed mock exam</b><span>Past-exam questions first</span><em>Set it up →</em></button>
      </div>`;
    } else {
      const cardIds = l.cards.map((_, i) => l.n + '-' + i), kn = cardIds.filter(id => knownSet.has(id)).length;
      const qs = quizOf(k).filter(q => q.lec === l.n);
      let r = 0, w = 0; qs.forEach(q => { const v = stats[q.id]; if (v) { r += v[0]; w += v[1]; } });
      const att = r + w, acc = att ? Math.round(r / att * 100) : null;
      const isRead = read.includes(l.n), cardsDone = cardIds.length > 0 && kn === cardIds.length, quizDone = att >= 5 && acc >= 70;
      const nextStep = [isRead, cardsDone, quizDone].indexOf(false);
      const examQs = l.quiz.filter(isExam).length;
      const steps = [
        ['Read the notes', l.notes.length + ' sections · ' + minutesFor(l) + ' min', isRead ? '✓ Read' : 'Start →', () => go({ mode: 'read', lec: l.n, anchor: null })],
        ['Flip the cards', kn + ' of ' + cardIds.length + ' known', cardsDone ? '✓ All known' : 'Open →', () => go({ mode: 'cards', cardLec: l.n, cardFocus: null })],
        ['Take the quiz', qs.length + ' questions' + (acc != null ? ' · ' + acc + '% so far' : ''), quizDone ? '✓ Passed' : '70% to pass →', () => go({ mode: 'quiz', quizPreset: { lecs: [l.n], t: Date.now(), from: 'path' } })]
      ];
      detail = html`<div className=${'stop' + (isEss(k, l.n) ? ' ess' : '')}>
        <div className="st-info"><p className="eyebrow">Lecture ${l.n} of ${c.lectures.length}${isRead ? ' · read' : ''}</p><h2>${cleanTitle(l.title)}${isEss(k, l.n) ? html` <${EssStamp} />` : null}</h2>
          <p>${examQs ? examQs + ' past-exam question' + (examQs > 1 ? 's come' : ' comes') + ' from this lecture. ' : ''}${l.qa.length ? html`<button className="linkbtn" onClick=${() => go({ mode: 'ask', askLec: l.n })}>Practise its ${l.qa.length} Q&A →</button>` : null}</p></div>
        ${steps.map(([t, sub, st, fn], i) => html`<button key=${i} className=${'step' + (i === nextStep ? ' go' : '') + ([isRead, cardsDone, quizDone][i] ? ' done' : '')} onClick=${fn}>
          <span className="sn">${[isRead, cardsDone, quizDone][i] ? '✓' : i + 1}</span><b>${t}</b><span>${sub}</span><em>${st}</em></button>`)}
      </div>`;
    }
    return html`<section className="path" aria-label="Lecture path">
      <${StarVideos} k=${k} />
      ${focusOf(k) && html`<${FocusPanel} k=${k} to=${x => { go(x); window.scrollTo(0, 0); }} />`}
      <div className="map">
        <svg className="map-line" viewBox="0 0 1000 240" preserveAspectRatio="none" aria-hidden="true">
          <path d=${line(pts)} className="mp-todo" />
          ${lastDone >= 0 && html`<path d=${line(pts.slice(0, lastDone + 1))} className="mp-done" />`}
        </svg>
        ${stops.map((s, i) => html`<button key=${s.n} className=${'node' + (s.done ? ' done' : '') + (s.n === lecN ? ' cur' : '') + (i % 2 ? ' up' : '') + (isEss(k, s.n) ? ' ess' : '')} style=${{ left: pts[i].x + '%', top: (pts[i].y) + '%' }}
          onClick=${() => sel(i, s)} aria-current=${s.n === lecN ? 'step' : null} title=${s.t}>
          <span className="dot">${s.last ? '★' : s.done ? '✓' : s.n}</span><span className="nl">${s.last ? 'Revision' : shortTitle(cleanTitle(s.t), 24)}</span>${isEss(k, s.n) ? html`<${EssStamp} small />` : null}</button>`)}
      </div>
      <ol className="map-v">${stops.map((s, i) => html`<li key=${s.n}><button className=${'vnode' + (s.done ? ' done' : '') + (s.n === lecN ? ' cur' : '') + (isEss(k, s.n) ? ' ess' : '')} onClick=${() => sel(i, s)} aria-current=${s.n === lecN ? 'step' : null}>
        <span className="dot">${s.last ? '★' : s.done ? '✓' : s.n}</span><span>${s.last ? 'Revision sheet' : cleanTitle(s.t)}</span>${isEss(k, s.n) ? html`<${EssStamp} small />` : null}</button></li>`)}</ol>
      ${detail}
    </section>`;
  }

  function CourseBody({ k, mode, nav, go, lecN, known, setKnown, miss, setMiss, fixed, setFixed, best, setBest, read, setRead, barRef, onSection }) {
    return html`
        ${mode === 'path' && html`<${PathView} key="path" k=${k} lecN=${lecN} go=${go} read=${read} known=${known} />`}
        ${mode === 'read' && lecN === 'rev' && html`<${RevisionSheet} key="rev" k=${k} go=${go} read=${read} onSection=${onSection} />`}
        ${mode === 'read' && lecN === 'mid' && html`<${RevSheet} key="mid" k=${k} go=${go} kd=${KD.mid} />`}
        ${mode === 'read' && lecN === 'midviz' && html`<${RevViz} key="midviz" k=${k} go=${go} lecStart=${nav.vizLec} kd=${KD.mid} />`}
        ${mode === 'read' && lecN === 'fin' && html`<${RevSheet} key="fin" k=${k} go=${go} kd=${KD.fin} />`}
        ${mode === 'read' && lecN === 'finviz' && html`<${RevViz} key="finviz" k=${k} go=${go} lecStart=${nav.vizLec} kd=${KD.fin} />`}
        ${mode === 'read' && lecN !== 'rev' && lecN !== 'mid' && lecN !== 'midviz' && lecN !== 'fin' && lecN !== 'finviz' && html`<${Read} key="read" k=${k} lecN=${lecN} anchor=${nav.anchor} go=${go} read=${read} setRead=${setRead} barRef=${barRef} onSection=${onSection} />`}
        ${mode === 'hf' && html`<${HeadFirstShelf} key="hf" k=${k} go=${go} />`}
        ${mode === 'videos' && html`<${CourseVideos} key="videos" k=${k} go=${go} />`}
        ${mode === 'cards' && html`<${Cards} key="cards" k=${k} focus=${nav.cardFocus} startLec=${nav.cardLec} auto=${nav.cardsAuto} go=${go} known=${known} setKnown=${setKnown} />`}
        ${mode === 'ask' && html`<${Ask} key="ask" k=${k} startLec=${nav.askLec} />`}
        ${mode === 'quiz' && html`<${Quiz} key="quiz" k=${k} preset=${nav.quizPreset} go=${go} miss=${miss} setMiss=${setMiss} setFixed=${setFixed} best=${best} setBest=${setBest} />`}
        ${mode === 'papers' && html`<${Papers} key="papers" k=${k} />`}
        ${mode === 'progress' && html`<${Progress} key="progress" k=${k} miss=${miss} setMiss=${setMiss} fixed=${fixed} setFixed=${setFixed} read=${read} known=${known} best=${best} go=${go} />`}
    `;
  }

  function LecFilter({ k, value, onChange, multi, scroll }) {
    const c = C[k];
    const isOn = n => multi ? (value === 'all' ? false : value.includes(n)) : value === n;
    const toggle = n => {
      if (!multi) return onChange(n);
      const cur = value === 'all' ? [] : value;
      const next = cur.includes(n) ? cur.filter(x => x !== n) : cur.concat(n);
      onChange(next.length ? next : 'all');
    };
    return html`<div className=${'filters' + (scroll ? ' scroller' : '')} role="group" aria-label="Filter by lecture">
      <button className="fchip" aria-pressed=${String(value === 'all')} onClick=${() => onChange('all')}>All lectures</button>
      ${c.lectures.map(l => html`<button key=${l.n} className="fchip" aria-pressed=${String(isOn(l.n))} title=${l.title} onClick=${() => toggle(l.n)}>
        <span className="l">L${l.n}</span>${shortTitle(l.title, 28)}${isEss(k, l.n) ? html` <${EssStamp} small />` : null}</button>`)}
    </div>`;
  }

  /* ════════════ NOTES ════════════ */
  const READ_SIZES = [['s', 'Smaller text', 14], ['m', 'Medium text', 16.5], ['l', 'Larger text', 19]];
  const minutesMemo = new WeakMap();
  const minutesFor = lec => {
    if (minutesMemo.has(lec)) return minutesMemo.get(lec);
    const words = lec.notes.reduce((a, s) => a + strip([].concat(s.pts || [], (s.table || []).flat(), s.formula || [], s.code || []).join(' ')).split(' ').length, 0);
    const m = Math.max(1, Math.round(words / 180));
    minutesMemo.set(lec, m); return m;
  };

  // animated diagram: the engine (viz.js, copied to data/) is fetched the first time a lecture with a diagram opens
  // prediction results are kept per course (right, answered), for the Progress tab
  const vzAnswer = k => ok => { const v = store.get('vzstat:' + k, [0, 0]); store.set('vzstat:' + k, [v[0] + (ok ? 1 : 0), v[1] + 1]); };
  function VizBlock({ spec, ar, k }) {
    const [ready, setReady] = useState(() => !!window.VIZ);
    const [failed, setFailed] = useState(false);
    useEffect(() => { if (!ready) loadScript(dataUrl('viz')).then(() => setReady(true), () => setFailed(true)); }, []);
    const onAnswer = useMemo(() => k ? vzAnswer(k) : null, [k]);
    if (failed) return html`<p className="muted small">The diagram didn't load. Check your connection and refresh.</p>`;
    if (!ready) return html`<div className="vz vz-wait" aria-hidden="true"></div>`;
    return html`<${window.VIZ.Viz} spec=${spec} ar=${ar} onAnswer=${onAnswer} />`;
  }
  // a lecture's own picture as an animation or a small hands-on version (figs.js, copied to data/, fetched when first needed)
  // a section's points split into runs, each followed by the visuals that s.figAt places after its last point (name → point index)
  function figRuns(s) {
    const at = s.figAt || {}, runs = [{ pts: [], figs: [] }];
    s.pts.forEach((_, j) => {
      const figs = [].concat(s.fig || []).filter(n => at[n] === j);
      runs[runs.length - 1].pts.push(j);
      if (figs.length) { runs[runs.length - 1].figs = figs; if (j < s.pts.length - 1) runs.push({ pts: [], figs: [] }); }
    });
    return runs;
  }
  // a visual with the headline its section gives it in s.figH (Arabic in the Arabic notes' figH)
  const figWithHead = (s, an, n, ar) => html`<${React.Fragment} key=${n}>
    ${s.figH && s.figH[n] && html`<p className="fighead"><span dangerouslySetInnerHTML=${{ __html: s.figH[n] }}></span><${Ar} t=${an && an.figH && an.figH[n]} cls="arh" /></p>`}
    <${FigBlock} name=${n} ar=${ar} /></${React.Fragment}>`;
  // Visuals are built only when they come near the screen (a long lecture has 30+ of them), so a lecture opens fast, uses less memory,
  // and each animation starts when you reach it instead of finishing unseen. Until then a placeholder keeps the visual's last measured
  // height (remembered per screen size), so saved reading positions and jumps to a section still land in the right place.
  // Off-screen visuals get the class "away", which pauses their CSS animations.
  const FIGH = (() => { try { return JSON.parse(localStorage.getItem('sd:figh') || '{}') || {}; } catch (e) { return {}; } })();
  let fighTimer = 0;
  const figKey = name => name + '@' + (window.innerWidth < 600 ? 's' : window.innerWidth < 1000 ? 'm' : 'l');
  const saveFigH = (name, h) => {
    const key = figKey(name); if (FIGH[key] === h) return; FIGH[key] = h;
    if (!fighTimer) fighTimer = setTimeout(() => { fighTimer = 0; try { localStorage.setItem('sd:figh', JSON.stringify(FIGH)); } catch (e) {} }, 2000);
  };
  const figIO = typeof IntersectionObserver === 'function';
  function FigBlock({ name, ar, nosave }) {
    const [ready, setReady] = useState(() => !!window.FIGS);
    const [failed, setFailed] = useState(false);
    // names like 'qa-…' live in figs-qa.js, which builds on figs.js
    const extra = /^([a-z]+)-/.exec(name), file = extra && extra[1] !== 'hci' && ['qa', 'mm', 'os', 'cc', 'fp', 'hc', 'ms', 'dm', 'or', 'ds', 'wb', 'mp', 'sa', 'ic', 'cp', 'ca', 'ph', 'is', 'ba', 'hr', 'db', 'en', 'la', 'lo', 'oo', 'st', 'al', 'ac', 'cg', 'mo', 'nu', 'se'].includes(extra[1]) ? 'figs-' + extra[1] : null;
    const [ready2, setReady2] = useState(() => !file || !!(window.FIGS && window.FIGS[name]));
    const [near, setNear] = useState(!figIO);
    const host = useRef(null);
    useEffect(() => { if (!ready) { if (file) preload([file]); loadScript(dataUrl('figs')).then(() => setReady(true), () => setFailed(true)); } }, []);
    useEffect(() => { if (ready && !ready2) loadScript(dataUrl(file)).then(() => setReady2(true), () => setFailed(true)); }, [ready]);
    useEffect(() => {
      const el = host.current; if (!el || !figIO) return;
      // An away visual also keeps its height: an animation still stepping off-screen (its caption or diagram changing size) would
      // otherwise push the page up and down, and on browsers without scroll anchoring (Safari) the visual you are reading shakes.
      const io = new IntersectionObserver(es => {
        const e = es[es.length - 1];
        if (e.isIntersecting) { setNear(true); el.style.height = ''; el.style.overflow = ''; }
        else if (el.offsetHeight > 40) { el.style.height = el.offsetHeight + 'px'; el.style.overflow = 'hidden'; }
        el.classList.toggle('away', !e.isIntersecting);
      }, { rootMargin: '400px 0px' });
      io.observe(el); return () => io.disconnect();
    }, []);
    const shown = near && ready && ready2 && !failed && !!(window.FIGS && window.FIGS[name]);
    useEffect(() => {
      const el = host.current; if (!shown || !el || typeof ResizeObserver !== 'function') return;
      const ro = new ResizeObserver(() => { const h = Math.round(el.offsetHeight); if (h > 40 && !nosave) saveFigH(name, h); });
      ro.observe(el); return () => ro.disconnect();
    }, [shown]);
    if (failed) return html`<p className="muted small">The visual didn't load. Check your connection and refresh.</p>`;
    const F = shown && window.FIGS[name];
    if (ready && ready2 && window.FIGS && !window.FIGS[name]) return null;
    return html`<div ref=${host} data-fig=${name} className="fig-host">${F ? html`<${F} ar=${ar} />` : html`<div className="vz vz-wait" style=${{ height: (FIGH[figKey(name)] || 320) + 'px', margin: 0 }} aria-hidden="true"></div>`}</div>`;
  }
  // past papers: a trace question can be worked through as a diagram, before or after revealing the model answer
  function WatchSolved({ spec, ar, k }) {
    const [open, setOpen] = useState(false);
    const n = [].concat(spec).length;
    return html`<div className="watch">
      <button className=${'watchbtn' + (open ? ' on' : '')} onClick=${() => setOpen(o => !o)} aria-expanded=${String(open)}>
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M7 5l12 7-12 7z" /></svg>
        ${open ? 'Hide the step-by-step diagram' : n > 1 ? 'Work through it step by step (' + n + ' diagrams)' : 'Work through it step by step'}
      </button>
      ${open && html`<${VizBlock} spec=${spec} ar=${ar} k=${k} />`}
    </div>`;
  }

  // keep a scroll target in place while the page above it settles (visuals, fonts and Arabic arriving change heights);
  // it lets go after ms, or as soon as you scroll, tap or press a key yourself
  function holdScroll(target, ms) {
    let done = false, ro = null, t = 0;
    const EV = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
    const apply = () => { if (done) return; const y = target(); if (y != null && Math.abs(window.scrollY - y) > 2) window.scrollTo(0, Math.max(0, y)); };
    const stop = () => { if (done) return; done = true; if (ro) ro.disconnect(); clearTimeout(t); EV.forEach(e => window.removeEventListener(e, stop, true)); };
    if (typeof ResizeObserver === 'function') { ro = new ResizeObserver(apply); ro.observe(document.body); }
    EV.forEach(e => window.addEventListener(e, stop, { capture: true, passive: true }));
    t = setTimeout(stop, ms);
    apply();
    return stop;
  }

  /* ── Lecture videos (videos.json → manifest videos; files on Cloudflare R2). Nothing downloads until you press play. ── */
  const vidKey = v => 'vid:' + v.file;
  const mmss = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  // every video of the open level, for the Videos page and the home announcement
  const vidRank = v => v.kind === 'review' ? 1 : v.kind === 'essay' ? 2 : v.kind === 'exam' ? 3 : v.kind === 'assign' ? 4 : 0;   // final exam videos: review, essays, problems; then the solved assignments
  const isStar = v => v.kind === 'review' || v.kind === 'essay';   // "watch before the final"
  const levelVideos = () => ORDER.flatMap(([k]) => (M[k].videos || []).map(v => Object.assign({ k }, v)));
  // one video: press to open the player (nothing downloads before that); chapters jump to a part.
  // In a lecture's notes (lecN), that lecture's chapters are marked and offered first.
  function VideoCard({ v, go, k, lecN }) {
    const [open, setOpen] = useState(false);
    const [seen, setSeen] = useState(() => !!store.get(vidKey(v), false));
    const vref = useRef(null), pending = useRef(null);
    const mark = on => { store.set(vidKey(v), on); setSeen(on); };
    const onTime = e => { const el = e.target; if (!seen && el.duration && el.currentTime / el.duration > 0.9) mark(true); };
    const seek = t => {
      const el = vref.current;
      if (el && open) { el.currentTime = t; el.play().catch(() => {}); }
      else { pending.current = t; setOpen(true); }
    };
    const onMeta = e => { if (pending.current != null) { e.target.currentTime = pending.current; pending.current = null; } };
    const chs = v.chapters || [];
    // the Head First chapters it goes with: [chapter] or [chapter, firstPage, lastPage]
    const hfs = v.hf || [], hfPages = hfs.find(h => h.length > 1), hfHere = hfs.filter(h => h[0] === lecN);
    const mine = lecN != null ? chs.filter(c => c[3] === lecN).slice(0, v.kind === 'review' ? 1 : 99) : [];
    return html`<div className=${'vidcard' + (open ? ' open' : '') + (seen ? ' seen' : '') + (v.kind ? ' exam' : '')}>
      <div className="vidhead">
        <button className="vidplay" onClick=${() => { pending.current = null; setOpen(o => !o); }} aria-expanded=${String(open)}>
          <span className="vidicon" aria-hidden="true">${open ? '✕' : '▶'}</span>
          <span className="vidtext">${isStar(v) && html`<i className="vidstar">★ Watch before the final</i>`}<b>${v.title}</b><span className="ar" dir="rtl" lang="ar">${v.ar}</span>
            <small>${v.min} min video${hfPages ? ' · goes with Head First pages ' + hfPages[1] + '–' + hfPages[2] : hfs.length ? ' · also in the Head First chapter' + (hfs.length > 1 ? 's' : '') : ''}${chs.length ? ' · ' + chs.length + ' parts' : ''}</small></span>
        </button>
        <button className=${'btn small readmark' + (seen ? ' on' : '')} aria-pressed=${String(seen)} onClick=${() => mark(!seen)}>${seen ? '✓ Watched' : 'Mark watched'}</button>
      </div>
      ${mine.length > 0 && html`<div className="vidmine">${mine.map(c => html`<button key=${c[0]} className="btn small solid" onClick=${() => seek(c[0])}>▶ ${mmss(c[0])} · ${c[1]}</button>`)}</div>`}
      ${open && html`<video ref=${vref} className="vidplayer" src=${v.src} controls playsInline preload="metadata" autoPlay onLoadedMetadata=${onMeta} onTimeUpdate=${onTime} onEnded=${() => mark(true)}></video>`}
      ${chs.length > 0 && html`<details className="vidchs" open=${open}>
        <summary>Parts of this video</summary>
        <ol>${chs.map(c => html`<li key=${c[0]} className=${lecN != null && c[3] === lecN ? 'here' : ''}><button className="linkbtn" onClick=${() => seek(c[0])}><span className="vt">${mmss(c[0])}</span><span>${c[1]}${c[3] ? html` <em>L${c[3]}</em>` : ''}</span>${c[2] && c[2] !== c[1] && html`<span className="ar" dir="rtl" lang="ar">${c[2]}</span>`}</button></li>`)}</ol>
      </details>`}
      ${open && go && (hfHere.length ? hfHere : hfs).map((h, i, a) => html`<button key=${h[0]} className="linkbtn" onClick=${() => go({ view: 'course', course: k, mode: 'read', lec: h[0], hf: h[0] })}>Open ${a.length > 1 ? 'Head First chapter ' + h[0] : 'the Head First chapter'} to follow along →</button>`)}
    </div>`;
  }
  function LecVideos({ k, lecN, go }) {
    const vs = (M[k] && M[k].videos || []).filter(v => v.lecs.includes(lecN)).sort((a, b) => vidRank(a) - vidRank(b));
    if (!vs.length) return null;
    return html`<div className="vidblock" aria-label="Videos for this lecture">
      <p className="kicker">Watch · ${vs.length} video${vs.length > 1 ? 's' : ''}</p>
      ${vs.map(v => html`<${VideoCard} key=${v.file} v=${v} go=${go} k=${k} lecN=${lecN} />`)}
    </div>`;
  }

  /* ════════════ VIDEOS of a course: a stage (featured video, or the player with its parts), then the thumbnails ════════════ */
  let wantVid = null;   // { file, t }: set by the home page just before it opens a course's Videos tab, taken once by CourseVideos
  function CourseVideos({ k, go }) {
    const all = M[k].videos || [];
    const ex = all.filter(v => v.kind).sort((a, b) => vidRank(a) - vidRank(b)), lv = all.filter(v => !v.kind).sort((a, b) => a.lecs[0] - b.lecs[0]), order = ex.concat(lv);
    const [want] = useState(() => wantVid && all.some(v => v.file === wantVid.file) ? wantVid : null);
    const [cur, setCur] = useState(want ? want.file : null);      // the file being played
    const [act, setAct] = useState(0);         // the part playing now
    const [, setTick] = useState(0);
    const vref = useRef(null), stage = useRef(null), list = useRef(null), pending = useRef(want ? want.t : 0);
    useEffect(() => { arFont(); wantVid = null; }, [k]);
    const seen = v => !!store.get(vidKey(v), false);
    const mark = (v, on) => { if (seen(v) !== on) { store.set(vidKey(v), on); setTick(t => t + 1); } };
    const partAt = (v, t) => { let i = 0; (v.chapters || []).forEach((c, j) => { if (c[0] <= t + 0.3) i = j; }); return i; };
    const play = (v, t) => {
      setAct(partAt(v, t));
      if (cur === v.file && vref.current) { vref.current.currentTime = t; vref.current.play().catch(() => {}); }
      else { pending.current = t; setCur(v.file); }
    };
    useEffect(() => { if (cur && stage.current) stage.current.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'start' }); }, [cur]);
    // keep the playing part in view inside its own list, without moving the page
    useEffect(() => { const l = list.current, li = l && l.children[act]; if (li) l.scrollTo({ top: li.offsetTop - l.clientHeight / 3, behavior: calm() ? 'auto' : 'smooth' }); }, [act, cur]);
    const leave = to => { if (vref.current) vref.current.pause(); go(Object.assign({ view: 'course', course: k, anchor: null }, to)); if (to.hf == null) window.scrollTo(0, 0); };
    const name = v => v.title.replace(/^Lecture \d+ · /, ''), lecs = v => v.lecs.length > 1 ? 'Lectures ' + v.lecs.join(', ') : (/^Lecture \d+/.exec(v.title) || ['Lecture ' + v.lecs[0]])[0];
    const done = order.filter(seen).length, mins = all.reduce((a, v) => a + v.min, 0);
    const v = cur && order.find(x => x.file === cur), feat = order.find(x => !seen(x)) || order[0];
    const next = v && order[order.indexOf(v) + 1];
    const thumb = (x, eager) => html`<span className="vt-img">${x.poster ? html`<img src=${x.poster} alt="" width="880" height="440" loading=${eager ? 'eager' : 'lazy'} decoding="async" />` : html`<b>${name(x)}</b>`}</span>`;
    const card = x => html`<li key=${x.file}><button className=${'vt-card' + (seen(x) ? ' seen' : '') + (cur === x.file ? ' now' : '')} aria-current=${cur === x.file ? 'true' : null} onClick=${() => play(x, 0)}>
        <span className="vt-thumb">${thumb(x)}<span className="vt-go" aria-hidden="true">▶</span><span className="vt-min">${x.min} min</span>${cur === x.file ? html`<span className="vt-flag">Now playing</span>` : seen(x) ? html`<span className="vt-flag ok">✓ Watched</span>` : null}</span>
        <span className="vt-k">${x.kind === 'assign' ? 'Solved assignments · ' + lecs(x) : x.kind ? 'Final exam · ' + lecs(x) : lecs(x)}</span>
        <b>${name(x)}</b><span className="vt-ar" dir="rtl" lang="ar">${x.ar}</span>
      </button></li>`;
    const part = (x, c, i, on) => html`<li key=${c[0]}><button className=${on ? 'on' : ''} aria-current=${on ? 'true' : null} onClick=${() => play(x, c[0])}><span className="vt-t">${mmss(c[0])}</span><span>${c[1]}</span></button></li>`;
    const chs = (v && v.chapters) || [];
    const hfs = v ? (v.hf || []) : [], hot = (feat.chapters || []).filter((c, i, a) => feat.kind === 'review' ? c[3] && a.findIndex(x => x[3] === c[3]) === i : feat.kind ? c[3] : i > 0).slice(0, 5);
    return html`<section className="vt" aria-label=${'Videos of ' + M[k].name}>
      <div className="vt-head">
        <div><p className="eyebrow">Videos</p><h2>Watch ${M[k].name}</h2>
          <p>${all.length} video${all.length === 1 ? '' : 's'}, ${mins} minutes, explained in Egyptian Arabic. Pick a part to jump straight to it.</p></div>
        <div className="vt-prog" role="img" aria-label=${done + ' of ' + all.length + ' watched'}><b>${done}<em>/${all.length}</em></b><span>watched</span><i>${order.map(x => html`<u key=${x.file} className=${seen(x) ? 'f' : ''}></u>`)}</i></div>
      </div>

      <div className=${'vt-stage' + (v ? ' playing' : '')} ref=${stage}>
        ${!v ? html`
          <button className="vt-poster" onClick=${() => play(feat, 0)} aria-label=${'Play: ' + feat.title}>${thumb(feat, true)}<span className="vt-big" aria-hidden="true">▶</span></button>
          <div className="vt-info">
            <p className="vt-tag">${isStar(feat) ? '★ Watch before the final' : done ? 'Up next' : 'Start here'}</p>
            <h3>${feat.title}</h3><p className="vt-ar" dir="rtl" lang="ar">${feat.ar}</p>
            ${hot.length > 0 && html`<ol className="vt-parts">${hot.map((c, i) => part(feat, c, i, false))}</ol>`}
            <button className="vt-btn main" onClick=${() => play(feat, 0)}>▶ Play · ${feat.min} min</button>
          </div>`
        : html`
          <div className="vt-screen"><video key=${v.file} ref=${vref} src=${v.src} poster=${v.poster} controls playsInline autoPlay preload="metadata"
            onLoadedMetadata=${e => { if (pending.current) e.target.currentTime = pending.current; pending.current = 0; }}
            onTimeUpdate=${e => { const el = e.target; if (!el.seeking) setAct(partAt(v, el.currentTime)); if (el.duration && el.currentTime / el.duration > 0.9) mark(v, true); }} onEnded=${() => mark(v, true)}></video></div>
          ${chs.length > 0 && html`<div className="vt-side"><p>Parts <span>${act + 1} of ${chs.length}</span></p><ol className="vt-parts" ref=${list}>${chs.map((c, i) => part(v, c, i, i === act))}</ol></div>`}
          <div className="vt-bar">
            <div className="vt-now"><h3>${v.title}</h3><p className="vt-ar" dir="rtl" lang="ar">${v.ar}</p></div>
            <button className=${'vt-btn' + (seen(v) ? ' ok' : '')} aria-pressed=${String(seen(v))} onClick=${() => mark(v, !seen(v))}>${seen(v) ? '✓ Watched' : 'Mark watched'}</button>
            ${(!v.kind || v.kind === 'assign') && v.lecs.map(n => html`<button key=${n} className="vt-btn" onClick=${() => leave({ mode: 'read', lec: n })}>Lecture ${n} notes</button>`)}
            ${hfs.map(h => html`<button key=${'h' + h[0]} className="vt-btn" onClick=${() => leave({ mode: 'videos', hf: h[0] })}>Head First ${h[0]}</button>`)}
            ${next && html`<button className="vt-btn main" onClick=${() => play(next, 0)}>Next: ${name(next)} →</button>`}
            <button className="vt-btn" onClick=${() => setCur(null)}>✕ Close</button>
          </div>`}
      </div>

      ${ex.length > 0 && html`<div className="vt-sec"><h3>${ex.some(x => x.kind === 'assign') ? 'Final exam and assignments' : 'The final exam'}</h3><span className="vt-ar" dir="rtl" lang="ar">${ex.some(x => x.kind === 'assign') ? 'مراجعة الفاينال وحل الأسايمنتات' : ex.some(x => x.kind === 'review') ? 'مراجعة أهم المواضيع' : 'المقالي والمسائل'}</span></div><ol className="vt-grid two">${ex.map(card)}</ol>`}
      ${lv.length > 0 && html`<div className="vt-sec"><h3>Lecture by lecture</h3><span className="vt-ar" dir="rtl" lang="ar">شرح المحاضرات</span></div><ol className="vt-grid">${lv.map(card)}</ol>`}
    </section>`;
  }

  /* ════════════ VIDEOS: every video of the level, exam problems first, then by lecture ════════════ */
  function VideosPage({ bar }) {
    const { go } = bar;
    const all = levelVideos();
    const ks = [...new Set(all.map(v => v.k))];
    const mins = all.reduce((a, v) => a + v.min, 0);
    return html`<div className="page home-page mid-page vid-page">
      <${Topbar} bar=${bar} cur=${null} />
      <main className="content home mid">
        <div className="mid-hero vid-hero">
          <div className="row mid-links"><button className="linkbtn mid-back" onClick=${() => go({ view: 'shelf' })}>← Home</button></div>
          <p className="hello-k">${LEVEL.name} · ${LEVEL.sem}</p>
          <h1>Videos</h1>
          <p>${all.length} video${all.length === 1 ? '' : 's'} · ${mins} minutes · explained in Egyptian Arabic. Reviews of the important topics, the final exam's essay questions and calculation problems solved, the assignments solved, and the lectures.</p>
          <p className="ar" dir="rtl" lang="ar">فيديوهات بالعربي: مراجعة أهم المواضيع، وإجابات أسئلة المقالي، وحل مسائل الفاينال والأسايمنتات خطوة بخطوة، وشرح المحاضرات.</p>
        </div>
        ${ks.map(k => html`<section key=${k} className=${'vid-course sp-' + k}><${CourseVideos} k=${k} go=${go} /></section>`)}
      </main>
    </div>`;
  }

  function Read({ k, lecN, anchor, go, read, setRead, barRef, onSection }) {
    const c = C[k];
    const idx = c.lectures.findIndex(l => l.n === lecN);
    const lec = c.lectures[idx];
    const pageRef = useRef(null);
    const armed = useRef(false);
    const holdRef = useRef(null);
    const [prefs, setPrefs] = usePersist('readprefs', { size: 'm', hl: true, focus: false });
    const [active, setActive] = useState(0);
    const [resumed, setResumed] = useState(false);
    const titles = useMemo(() => lec.notes.map(s => strip(s.h)), [k, lec.n]);
    const mins = useMemo(() => minutesFor(lec), [k, lec.n]);
    const isRead = read.includes(lec.n);
    const arL = arLec(k, lec.n);
    const notesBody = useMemo(() => lec.notes.map((s, i) => { const an = arL && arL.notes && arL.notes[i]; return html`<section key=${i} className=${'note' + (hotAt(k, lec.n, i).length ? ' hot' : '')} id=${'sec-' + lec.n + '-' + i} data-i=${i}>
            <h3><span className="sec">§${i + 1}</span><${H} h=${s.h} />${s.ly && html` <span className="srcbadge summary" title="This part is from last year's slides and is not in this term's slides">Last year's slides</span>`}</h3>
            ${hotAt(k, lec.n, i).length > 0 && html`<p className="hotrow">${hotAt(k, lec.n, i).map((t, j) => html`<span key=${j} className="hotbadge" title="The doctor called this important in the lecture (as a classmate noted it)">★ Doctor said important: ${strip(t.t)}</span>`)}</p>`}
            <${Ar} t=${an && an.h} cls="arh" />
            ${s.formula && html`<div className="formula"><${Tx} t=${s.formula.join('\n')} /></div>`}
            ${s.table && html`<div className="tbl"><table>
              <thead><tr>${s.table[0].map((x, j) => html`<th key=${j} dangerouslySetInnerHTML=${{ __html: x }}></th>`)}</tr></thead>
              <tbody>${s.table.slice(1).map((r, ri) => html`<tr key=${ri}>${r.map((x, j) => html`<td key=${j} dangerouslySetInnerHTML=${{ __html: x }}></td>`)}</tr>`)}</tbody>
            </table></div>`}
            ${s.code && html`<pre className="code" data-hl="" dangerouslySetInnerHTML=${{ __html: codeHtml(s.code) }}></pre>`}
            ${s.pts && figRuns(s).map((r, ri) => html`<${React.Fragment} key=${ri}>
              <ul>${r.pts.map(j => html`<li key=${j}><span dangerouslySetInnerHTML=${{ __html: s.pts[j] }}></span><${Ar} t=${an && an.pts && an.pts[j]} /></li>`)}</ul>
              ${r.figs.map(n => figWithHead(s, an, n, !!arL))}</${React.Fragment}>`)}
            ${s.viz && html`<${VizBlock} spec=${s.viz} ar=${!!arL} k=${k} />`}
            ${[].concat(s.fig || []).filter(n => !s.pts || !(s.figAt && s.figAt[n] < s.pts.length)).map(n => figWithHead(s, an, n, !!arL))}
          </section>`; }), [lec, arL]);
    const toggleRead = () => setRead(r => r.includes(lec.n) ? r.filter(x => x !== lec.n) : r.concat(lec.n));
    const setPref = patch => setPrefs(p => Object.assign({}, p, patch));
    const posKey = 'pos:' + k + ':' + lec.n;
    const [book, setBook] = usePersist('bookopen', false);
    const chapter = useMemo(() => !book ? null : ({
      id: 'L' + lec.n, kicker: 'Lecture ' + lec.n + ' · ' + c.short, title: cleanTitle(lec.title), runTitle: splitTitle(lec.title)[0], sections: titles.map((t, i) => (i + 1) + ' · ' + t),
      content: bookLecture(c, lec),
      next: idx < c.lectures.length - 1 ? () => go({ lec: c.lectures[idx + 1].n }) : null, nextId: idx < c.lectures.length - 1 ? 'L' + c.lectures[idx + 1].n : null,
      prev: idx > 0 ? () => go({ lec: c.lectures[idx - 1].n }) : null, prevId: idx > 0 ? 'L' + c.lectures[idx - 1].n : null
    }), [k, lec.n, book]);
    const closeBook = sec => {
      setBook(false); if (layAll.current) layAll.current();
      requestAnimationFrame(() => { const el = document.getElementById('sec-' + lec.n + '-' + sec); if (el) el.scrollIntoView({ block: 'start' }); });
    };

    // A long lecture opens (and switches language) at once: the sections on screen are laid out first, the ones below follow one per
    // frame while the browser is idle, so nothing freezes and a moment later every height is exact. Coming back to a saved place or
    // jumping to a section needs the real heights right away, so then nothing waits.
    const layAll = useRef(null), onScreen = useRef(0), opened = useRef({});
    onScreen.current = active;
    useLayoutEffect(() => {
      const fresh = opened.current.n !== lec.n; if (fresh) opened.current = { n: lec.n, t: Date.now(), back: !!anchor || store.get(posKey, 0) > 400 };
      if (!pageRef.current || (opened.current.back && Date.now() - opened.current.t < 3000)) return;
      const wait = [...pageRef.current.querySelectorAll('section.note')].slice((fresh ? 0 : onScreen.current) + 2);
      if (wait.length < 3) return;
      wait.forEach(x => { x.style.contentVisibility = 'auto'; x.style.containIntrinsicSize = 'auto 640px'; });
      const lay = x => { x.style.contentVisibility = ''; x.style.containIntrinsicSize = ''; };
      const idle = window.requestIdleCallback ? f => requestIdleCallback(f, { timeout: 150 }) : f => setTimeout(f, 30);
      let live = true;
      const step = () => { if (!live) return; const x = wait.shift(); if (!x) { layAll.current = null; return; } lay(x); requestAnimationFrame(() => idle(step)); };
      requestAnimationFrame(() => idle(step));
      const all = layAll.current = () => { live = false; wait.splice(0).forEach(lay); layAll.current = null; };
      window.addEventListener('beforeprint', all);
      return () => { window.removeEventListener('beforeprint', all); all(); };
    }, [lec.n, arL]);

    // progress bar + remembering where you stopped: one passive listener, painted with transform, no re-render while scrolling
    useEffect(() => {
      let frame = 0, timer = 0;
      // the place is measured and saved once the scrolling stops, and when you leave
      const save = () => {
        clearTimeout(timer); timer = 0;
        const el = pageRef.current; if (!el || !armed.current) return;
        const r = el.getBoundingClientRect(); if (!r.height) return;
        store.set(posKey, Math.max(0, Math.round(-r.top))); store.set('posf:' + k + ':' + lec.n, Math.min(1, Math.max(0, (innerHeight - r.top) / Math.max(1, r.height))));
        // also as "section i, so many pixels into it", which stays right when visuals above it change height
        let at = null;
        el.querySelectorAll('section.note, .fig-host').forEach(x => { const top = x.getBoundingClientRect().top; if (top <= 0) at = [x.id || x.dataset.fig, Math.round(-top)]; });
        store.set('posa:' + k + ':' + lec.n, at);
      };
      const leave = () => { if (timer) save(); };
      const paint = () => {
        frame = 0;
        const el = pageRef.current, bar = barRef && barRef.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        if (bar) bar.style.transform = 'scaleX(' + Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / Math.max(1, r.height))).toFixed(4) + ')';
      };
      const onScroll = () => { if (!frame) frame = requestAnimationFrame(paint); if (armed.current) { clearTimeout(timer); timer = setTimeout(save, 250); } };
      paint();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
      window.addEventListener('pagehide', leave);
      return () => { clearTimeout(timer); window.removeEventListener('pagehide', leave); cancelAnimationFrame(frame); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
    }, [lec.n]);

    // reopen a lecture where you stopped (unless you arrived from search at a specific section)
    useEffect(() => {
      armed.current = false; setResumed(false);
      const y = anchor ? 0 : store.get(posKey, 0), at = anchor ? null : store.get('posa:' + k + ':' + lec.n, null);
      let stop = null;
      const t = requestAnimationFrame(() => {
        if (y > 400 && pageRef.current) {
          const sec = at && pageRef.current && [...pageRef.current.querySelectorAll('section.note, .fig-host')].find(x => (x.id || x.dataset.fig) === at[0]);
          stop = holdScroll(sec ? () => sec.getBoundingClientRect().top + window.scrollY + at[1] : () => pageRef.current && pageRef.current.getBoundingClientRect().top + window.scrollY + y, 2500);
          setResumed(true);
        }
        setTimeout(() => { armed.current = true; }, 400);
      });
      return () => { cancelAnimationFrame(t); stop && stop(); };
    }, [lec.n]);

    useEffect(() => {
      if (!anchor) return;
      const el = document.getElementById(anchor);
      if (holdRef.current) holdRef.current();
      if (el) { holdRef.current = holdScroll(() => el.getBoundingClientRect().top + window.scrollY - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0), 2500); el.classList.remove('flash-target'); void el.offsetWidth; el.classList.add('flash-target'); }
      go({ anchor: null });
    }, [anchor]);
    useEffect(() => () => { if (holdRef.current) holdRef.current(); }, [lec.n]);

    // which section is on screen
    useEffect(() => {
      setActive(0);
      if (!('IntersectionObserver' in window)) return;
      const seen = new Set();
      const io = new IntersectionObserver(entries => {
        entries.forEach(e => e.isIntersecting ? seen.add(+e.target.dataset.i) : seen.delete(+e.target.dataset.i));
        if (seen.size) setActive(Math.min.apply(null, [...seen]));
      }, { rootMargin: '-96px 0px -55% 0px' });
      lec.notes.forEach((_, i) => { const el = document.getElementById('sec-' + lec.n + '-' + i); if (el) io.observe(el); });
      return () => io.disconnect();
    }, [lec.n]);
    useEffect(() => { onSection && onSection({ lec: lec.n, title: lec.title, sec: active, secTitle: titles[active] || '' }); }, [lec.n, active]);
    useEffect(() => () => onSection && onSection(null), []);

    // focus mode hides the course header and tabs as well
    useEffect(() => {
      document.body.classList.toggle('focus-read', !!prefs.focus);
      return () => document.body.classList.remove('focus-read');
    }, [prefs.focus]);

    const jump = i => {
      const at = Math.max(0, Math.min(lec.notes.length - 1, i));
      const el = document.getElementById('sec-' + lec.n + '-' + at);
      if (layAll.current) layAll.current();
      if (!el) return;
      setActive(at); if (holdRef.current) holdRef.current();
      // visuals on the way load while the page glides past them and push the section away: once it arrives, hold it in place for a moment
      const EV = ['wheel', 'touchstart', 'pointerdown', 'keydown'], top = () => el.getBoundingClientRect().top + window.scrollY - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0);
      let t = 0; const off = () => { clearTimeout(t); window.removeEventListener('scrollend', hold); EV.forEach(e => window.removeEventListener(e, off, true)); };
      const hold = () => { off(); holdRef.current = holdScroll(top, 1500); };
      holdRef.current = off;
      setTimeout(() => { if (holdRef.current === off) EV.forEach(e => window.addEventListener(e, off, { capture: true, passive: true })); });   // not the key or tap that asked for the jump
      window.addEventListener('scrollend', hold); t = setTimeout(hold, 'onscrollend' in window ? 2500 : 900);
      el.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'start' });
    };
    const openLec = n => { go({ lec: n }); window.scrollTo(0, 0); };
    const sizeAt = READ_SIZES.findIndex(x => x[0] === prefs.size);

    useEffect(() => {
      const onKey = e => {
        if (e.target.matches && e.target.matches('input, textarea, select, video') || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('.scrim, .bookmode, .fmode')) return;
        const key = e.key;
        if (key === 'b') setBook(true);
        else if (key === 'j') jump(active + 1);
        else if (key === 'k') jump(active - 1);
        else if (key === 'ArrowRight' && idx < c.lectures.length - 1) openLec(c.lectures[idx + 1].n);
        else if (key === 'ArrowLeft' && idx > 0) openLec(c.lectures[idx - 1].n);
        else if (key === 'f') setPref({ focus: !prefs.focus });
        else if (key === 'Escape' && prefs.focus) setPref({ focus: false });
        else if (key === '+' || key === '=') setPref({ size: READ_SIZES[Math.min(2, sizeAt + 1)][0] });
        else if (key === '-') setPref({ size: READ_SIZES[Math.max(0, sizeAt - 1)][0] });
        else return;
        e.preventDefault();
      };
      window.addEventListener('keydown', onKey);
      return () => window.removeEventListener('keydown', onKey);
    });

    return html`<div className=${'read' + (prefs.focus ? ' focus' : '')} data-size=${prefs.size} data-hl=${prefs.hl ? 'on' : 'off'}>
      <div className="readcol">
        <div className="readtools" role="toolbar" aria-label="Reading options">
          <span className="rt-meta">${mins} min read · ${lec.notes.length} sections</span>
          <select className="secpick" id=${'secpick-' + k} aria-label="Jump to a section" value=${active} onChange=${e => jump(+e.target.value)}>
            ${titles.map((t, i) => html`<option key=${i} value=${i}>§${i + 1} ${t}</option>`)}
          </select>
          <span className="grow"></span>
          <span className="sizes" role="group" aria-label="Text size">
            ${READ_SIZES.map(([id, label, px]) => html`<button key=${id} aria-pressed=${String(prefs.size === id)} title=${label} aria-label=${label} onClick=${() => setPref({ size: id })}><span style=${{ fontSize: px + 'px' }}>A</span></button>`)}
          </span>
          <button className="tbtn" aria-pressed=${String(!!prefs.hl)} onClick=${() => setPref({ hl: !prefs.hl })} title="Show or hide highlighted key terms"><span className="hlswatch"></span>Highlights</button>
          <button className="tbtn" aria-pressed=${String(!!prefs.focus)} onClick=${() => setPref({ focus: !prefs.focus })} title="Focus mode (F)">${prefs.focus ? 'Exit focus' : 'Focus'}</button>
          <button className="tbtn bookbtn" onClick=${() => setBook(true)} title="Read as a book (B)"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M3 5.5C5.5 4.5 9 4.5 12 6.5c3-2 6.5-2 9-1v13c-2.5-1-6-1-9 1-3-2-6.5-2-9-1z M12 6.5v13" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/></svg>Book view</button>
          ${M[k].hf && M[k].hf.includes(lec.n) && html`<button className="tbtn hfbtn" onClick=${() => go({ hf: lec.n })} title="Read this lecture the Head First way"><span className="hfmark" aria-hidden="true">HF</span>Head First</button>`}
        </div>
        ${resumed && html`<div className="resume"><span>Picked up where you stopped.</span><button className="linkbtn" onClick=${() => { window.scrollTo({ top: 0, behavior: calm() ? 'auto' : 'smooth' }); setResumed(false); }}>Start from the top</button><button className="linkbtn muted" aria-label="Dismiss" onClick=${() => setResumed(false)}>✕</button></div>`}

        <article className="paper" ref=${pageRef}>
          
          <header className="page-head">
            <p className="kicker" style=${{ color: 'var(--c)' }}>Lecture ${lec.n} · ${c.short}</p>
            <h2>${lec.title}</h2>
            <p className="meta">${mins} min read · ${lec.notes.length} sections · ${lec.cards.length} cards · ${lec.quiz.length} quiz questions</p>
          </header>
          ${isEss(k, lec.n) && html`<div className="ess-banner"><${EssStamp} /><p><${H} h=${focusOf(k).essay.en} /><${FAr} t=${focusOf(k).essay.ar} /></p>
            <div className="row"><button className="btn small" onClick=${() => go({ mode: 'ask', askLec: lec.n })}>Essay Q&A for this chapter</button>
            ${focusOf(k).drill != null && html`<button className="btn small solid" onClick=${() => { store.set('paper:' + k, focusOf(k).drill); go({ mode: 'papers' }); window.scrollTo(0, 0); }}>✎ Essay drill</button>`}</div></div>`}
          <${LecVideos} k=${k} lecN=${lec.n} go=${go} />
          ${notesBody}
          <${ExtraQuestions} k=${k} lec=${lec} go=${go} ar=${arL} />
          <footer className="page-foot">
            <button className=${'btn readmark' + (isRead ? ' on' : '')} aria-pressed=${String(isRead)} onClick=${toggleRead}>${isRead ? '✓ Read' : 'Mark lecture as read'}</button>
            <button className="btn solid" onClick=${() => go({ mode: 'quiz', quizPreset: { lecs: [lec.n], t: Date.now() } })}>Quiz me on lecture ${lec.n}</button>
            <button className="btn" onClick=${() => go({ mode: 'cards', cardLec: lec.n, cardFocus: null })}>Flip its ${lec.cards.length} cards</button>
            <span className="grow"></span>
            ${idx > 0 && html`<button className="btn ghost" onClick=${() => openLec(c.lectures[idx - 1].n)}>← L${c.lectures[idx - 1].n}</button>`}
            ${idx < c.lectures.length - 1 && html`<button className="btn ghost" onClick=${() => openLec(c.lectures[idx + 1].n)}>L${c.lectures[idx + 1].n} →</button>`}
          </footer>
        </article>
      </div>

      ${book && html`<${Book} k=${k} chapter=${chapter} onClose=${closeBook} />`}
      ${!prefs.focus && html`<aside className="outline" aria-label="In this lecture">
        <p className="kicker">In this lecture</p>
        <ol>${titles.map((t, i) => html`<li key=${i}><button className=${i === active ? 'on' : i < active ? 'past' : ''} aria-current=${i === active ? 'location' : null} onClick=${() => jump(i)}>
          <span className="on-n">§${i + 1}</span><span>${t}</span></button></li>`)}</ol>
        <div className="ol-actions">
          <button className=${'btn readmark' + (isRead ? ' on' : '')} aria-pressed=${String(isRead)} onClick=${toggleRead}>${isRead ? '✓ Read' : 'Mark as read'}</button>
          <button className="btn" onClick=${() => go({ mode: 'quiz', quizPreset: { lecs: [lec.n], t: Date.now() } })}>Quiz me</button>
        </div>
        <p className="keys"><kbd>J</kbd> <kbd>K</kbd> sections · <kbd>←</kbd> <kbd>→</kbd> lectures · <kbd>F</kbd> focus · <kbd>B</kbd> book · <kbd>+</kbd> <kbd>−</kbd> size</p>
      </aside>`}
    </div>`;
  }

  /* ── "Extra questions": practice written for the site from this lecture, answered in place ── */
  // memo: the notes page re-renders as you scroll (the outline follows you); this list only changes with its own answers
  const ExtraQuestions = React.memo(function ExtraQuestions({ k, lec, go }) {
    const items = useMemo(() => quizOf(k).filter(q => q.lec === lec.n && originOf(q) === 'extra'), [k, lec.n]);
    const [picks, setPicks] = useState({});
    const [showAll, setShowAll] = useState(false);
    useEffect(() => { setPicks({}); setShowAll(false); }, [k, lec.n]);
    if (!items.length) return null;
    const shown = showAll ? items : items.slice(0, 5);
    const answered = Object.keys(picks).length, right = items.filter(q => picks[q.id] === q.a).length;
    const pick = (q, j) => { if (picks[q.id] != null) return; setPicks(p => Object.assign({}, p, { [q.id]: j })); recordAnswers(k, [[q.id, j === q.a]]); };
    return html`<section className="xq" aria-labelledby=${'xq-' + lec.n}>
      <header className="xq-head">
        <div>
          <p className="kicker">Practice · not from the professor</p>
          <h3 id=${'xq-' + lec.n}>Extra questions</h3>
          <p className="muted small">${items.length} questions written for Study Deck from this lecture's material. The professor's own questions (past exams and sheets) are marked separately in the Quiz tab.</p>
        </div>
        ${answered > 0 && html`<span className="pen xq-score">${right}/${answered}</span>`}
      </header>
      <ol className="xq-list">${shown.map((q, n) => { const p = picks[q.id], done = p != null; return html`<li key=${q.id} className="xq-item">
        <div className="xq-q"><span className="xq-n">${n + 1}</span><${H} h=${q.q} /></div>
        <ol className="opts">${q.o.map((o, j) => html`<li key=${j}>
          <button className=${'opt' + (p === j ? ' picked' : '') + (done && j === q.a ? ' answer' : '')} disabled=${done} onClick=${() => pick(q, j)}>
            <span className="bubble">${LET[j]}</span><span className="otext"><${H} h=${o[0]} /></span><span>${done && j === q.a ? Icon.tick : done && j === p ? Icon.cross : null}</span>
          </button>
          ${done && html`<p className=${'why ' + (j === q.a ? 'right' : 'wrong')}><b>${j === q.a ? 'Right' : 'Wrong'}</b><${H} h=${o[1]} /><${Ar} t=${arQ(k, q, j)} /></p>`}
        </li>`)}</ol>
      </li>`; })}</ol>
      <div className="row">
        ${items.length > 5 && html`<button className="btn" onClick=${() => setShowAll(v => !v)}>${showAll ? 'Show fewer' : 'Show all ' + items.length}</button>`}
        <button className="btn ghost" onClick=${() => go({ mode: 'quiz', quizPreset: { ids: shuffle(items.map(q => q.id)), t: Date.now() } })}>Take them as a quiz</button>
      </div>
    </section>`;
  });

  /* ════════════ INDEX CARDS ════════════ */
  function Cards(props) {
    const { k, auto, go } = props;
    const [reviewing, setReviewing] = useState(false);
    useEffect(() => { if (auto) { setReviewing(true); go({ cardsAuto: null }); } }, [auto]);
    const info = dueInfo(k, cardsOf(k).length);
    return html`<div>
      <section className="revpanel">
        <div><p className="eyebrow">Spaced review</p><h2>${info.total ? info.total + ' card' + (info.total > 1 ? 's' : '') + ' to review today' : 'Nothing to review right now'}</h2>
          <p className="muted">${info.total ? info.due + ' coming back · ' + info.fresh + ' new. Cards you know well come back less often.' : info.tomorrow ? info.tomorrow + ' card' + (info.tomorrow > 1 ? 's come' : ' comes') + ' back tomorrow.' : 'Cards come back on a schedule as you rate them.'}</p></div>
        <button className="btn solid big" disabled=${!info.total} onClick=${() => setReviewing(true)}>Start review</button>
      </section>
      <h2 className="sub-h">Browse the cards</h2>
      <${Browse} ...${props} />
      ${reviewing && html`<${Review} k=${k} known=${props.known} setKnown=${props.setKnown} onClose=${() => setReviewing(false)} />`}
    </div>`;
  }

  function Review({ k, known, setKnown, onClose }) {
    const all = cardsOf(k);
    const byId = useMemo(() => new Map(all.map(c => [c.id, c])), [k]);
    const [srs, setSrs] = usePersist('srs:' + k, {});
    const [, setLog] = usePersist('srsnew:' + k, { day: 0, count: 0 });
    const t = today();
    const [queue, setQueue] = useState(() => {
      const s = store.get('srs:' + k, {}), lg = store.get('srsnew:' + k, { day: 0, count: 0 });
      const due = all.filter(c => s[c.id] && s[c.id].due <= t).sort((a, b) => s[a.id].due - s[b.id].due).map(c => c.id);
      const left = Math.max(0, NEW_PER_DAY - (lg.day === t ? lg.count : 0));
      return due.concat(all.filter(c => !s[c.id]).slice(0, left).map(c => c.id));
    });
    const [flip, setFlip] = useState(false);
    const [done, setDone] = useState(0);
    const id = queue[0], card = id && byId.get(id), isNew = !!card && !srs[id];
    const preview = card ? [0, 1, 2].map(r => srsStep(srs[id], r).ivl) : [];
    const rate = r => {
      if (!card || !flip) return;
      const next = srsStep(srs[id], r);
      setSrs(o => Object.assign({}, o, { [id]: next }));
      if (isNew) setLog(l => l.day === t ? { day: t, count: l.count + 1 } : { day: t, count: 1 });
      if (r === 0) setKnown(kn => kn.filter(x => x !== id));
      else if (next.ivl >= 7) setKnown(kn => kn.includes(id) ? kn : kn.concat(id));
      setQueue(q => { const rest = q.slice(1); if (r === 0) rest.splice(Math.min(rest.length, 4), 0, id); return rest; });
      setDone(d => d + 1); setFlip(false);
    };
    useEffect(() => {
      const onKey = e => {
        if (e.target.matches && e.target.matches('input, textarea, select') || e.ctrlKey || e.metaKey || e.altKey) return;
        if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); setFlip(f => !f); }
        else if (flip && ['1', '2', '3'].includes(e.key)) rate(+e.key - 1);
      };
      window.addEventListener('keydown', onKey);
      return () => window.removeEventListener('keydown', onKey);
    });
    const prog = html`<span className="f-bar"><i style=${{ width: (done / Math.max(1, done + queue.length) * 100) + '%' }}></i></span>`;
    const chip = C[k].short + ' · cards';
    if (!card) {
      const info = dueInfo(k, all.length);
      return html`<${FocusShell} onClose=${onClose} chip=${chip} progress=${prog}>
        <div className="f-result">
          <span className="f-score ok" style=${{ '--p': 100 }}><b>${done}</b><em>reviewed</em></span>
          <h2 className="f-q">${done ? 'Done for today!' : 'Nothing to review right now.'}</h2>
          <p className="f-note">${info.tomorrow ? info.tomorrow + ' card' + (info.tomorrow > 1 ? 's come' : ' comes') + ' back tomorrow.' : 'Cards come back on a schedule as you rate them.'}</p>
          <div className="f-acts"><button className="f-go" onClick=${onClose}>Back to the course</button></div>
        </div>
      </${FocusShell}>`;
    }
    return html`<${FocusShell} onClose=${onClose} chip=${chip} progress=${prog} resetKey=${done}
      sheet=${flip && html`<div className="f-sheet rate-sheet" role="group" aria-label="How well did you know it?">
        <button className="f-rate again" onClick=${() => rate(0)}><b>Again</b><small>${ivlLabel(preview[0])}</small></button>
        <button className="f-rate hard" onClick=${() => rate(1)}><b>Hard</b><small>${ivlLabel(preview[1])}</small></button>
        <button className="f-rate good" onClick=${() => rate(2)}><b>Good</b><small>${ivlLabel(preview[2])}</small></button>
      </div>`}>
      <p className="f-src"><span className="f-tag">${isNew ? 'New card' : 'Review'}</span><span>${queue.length} left · L${card.lec} ${shortTitle(lecTitle(k, card.lec), 40)}</span></p>
      <div className="stack f-stack">
        <button className=${'icard' + (flip ? ' flipped' : '')} onClick=${() => setFlip(f => !f)} aria-label=${flip ? 'Show the question side' : 'Show the answer side'}>
          <span className="in">
            <span className="face front"><span className="fbody"><span className="term"><${Tx} t=${card.f} /></span></span><span className="ftip">tap or press Space to flip</span></span>
            <span className="face back"><span className="fhead"><span className="l"><${Tx} t=${card.f} max=${60} /></span><span>Answer</span></span>
              <span className="fbody"><span className="ans"><${Tx} t=${card.b} /></span><${Ar} t=${arCard(k, card.id)} /></span></span>
          </span>
        </button>
      </div>
      ${!flip ? html`<div key="acts" className="f-acts"><button className="f-go" onClick=${() => setFlip(true)}>Show answer</button></div><p key="keys" className="f-keys"><kbd>Space</kbd> flip, then rate with <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd></p>`
        : html`<p className="f-keys">How well did you know it? <kbd>1</kbd> again · <kbd>2</kbd> hard · <kbd>3</kbd> good</p>`}
    </${FocusShell}>`;
  }

  function Browse({ k, focus, startLec, go, known, setKnown }) {
    const all = cardsOf(k);
    const focusCard = focus ? all.find(x => x.id === focus) : null;
    const [lec, setLec] = useState(focusCard ? focusCard.lec : (startLec || 'all'));
    const [order, setOrder] = useState(null);
    const [hideKnown, setHideKnown] = useState(false);
    const [i, setI] = useState(0);
    const [flip, setFlip] = useState(false);
    const knownSet = useMemo(() => new Set(known), [known]);

    let deck = lec === 'all' ? all : all.filter(x => x.lec === lec);
    if (order) { const rank = new Map(order.map((id, n) => [id, n])); deck = deck.slice().sort((a, b) => rank.get(a.id) - rank.get(b.id)); }
    if (hideKnown) deck = deck.filter(x => !knownSet.has(x.id) || (focusCard && x.id === focusCard.id));

    useEffect(() => {
      if (focusCard) {
        setLec(focusCard.lec); setOrder(null); setHideKnown(false); setFlip(false);
        setI(Math.max(0, all.filter(x => x.lec === focusCard.lec).findIndex(x => x.id === focusCard.id)));
        go({ cardFocus: null });
      }
    }, [focus]);
    useEffect(() => { if (startLec) go({ cardLec: null }); }, []);

    const n = deck.length;
    const at = Math.min(i, Math.max(0, n - 1));
    const card = deck[at];
    const move = d => { if (!n) return; setFlip(false); setI((at + d + n) % n); };
    const toggleKnown = () => {
      if (!card) return;
      const has = knownSet.has(card.id);
      setKnown(has ? known.filter(x => x !== card.id) : known.concat(card.id));
      if (!has) { setFlip(false); if (!hideKnown) setI((at + 1) % n); }
    };
    const resetTo = l => { setLec(l); setI(0); setFlip(false); };

    useEffect(() => {
      const onKey = e => {
        if (e.target.matches && e.target.matches('input, textarea, select') || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('.fmode, .scrim')) return;
        if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); setFlip(f => !f); }
        else if (e.key === 'ArrowRight') move(1);
        else if (e.key === 'ArrowLeft') move(-1);
        else if (e.key.toLowerCase() === 'k') toggleKnown();
      };
      window.addEventListener('keydown', onKey);
      return () => window.removeEventListener('keydown', onKey);
    });

    const deckKnown = (lec === 'all' ? all : all.filter(x => x.lec === lec)).filter(x => knownSet.has(x.id)).length;
    const deckTotal = (lec === 'all' ? all : all.filter(x => x.lec === lec)).length;

    return html`<div>
      <${LecFilter} k=${k} value=${lec} onChange=${resetTo} scroll=${true} />
      <div className="deck">
        <div className="deckbar">
          <span className="muted small">${deckKnown} of ${deckTotal} cards marked known</span>
          <span className="row">
            <label className="row small" style=${{ gap: '6px', cursor: 'pointer' }}><input id="hide-known" type="checkbox" checked=${hideKnown} onChange=${e => { setHideKnown(e.target.checked); setI(0); setFlip(false); }} /> Hide known</label>
            <button className="btn ghost" onClick=${() => { setOrder(shuffle(all.map(x => x.id))); setI(0); setFlip(false); }}>Shuffle</button>
            ${order && html`<button className="btn ghost" onClick=${() => { setOrder(null); setI(0); setFlip(false); }}>In order</button>`}
          </span>
        </div>
        ${!card ? html`<div className="paper empty" style=${{ width: 'min(680px,100%)' }}>
          <span className="pen">All done here.</span>
          You marked every card in this set as known.
          <div style=${{ marginTop: '14px' }}><button className="btn" onClick=${() => setHideKnown(false)}>Show them again</button></div>
        </div>` : html`
          <div key="thin" className="thin"><i style=${{ width: ((at + 1) / n * 100) + '%' }}></i></div>
          <div key="stack" className="stack">
            ${knownSet.has(card.id) && html`<span className="known-stamp">known</span>`}
            <button className=${'icard' + (flip ? ' flipped' : '')} onClick=${() => setFlip(f => !f)} aria-label=${flip ? 'Show the question side' : 'Show the answer side'}>
              <span className="in">
                <span className="face front">
                  <span className="fhead"><span className="l">L${card.lec} · ${lecTitle(k, card.lec)}</span><span>Card ${at + 1}</span></span>
                  <span className="fbody"><span className="term"><${Tx} t=${card.f} /></span></span>
                  <span className="ftip">tap to flip</span>
                </span>
                <span className="face back">
                  <span className="fhead"><span className="l"><${Tx} t=${card.f} max=${60} /></span><span>Answer</span></span>
                  <span className="fbody"><span className="ans"><${Tx} t=${card.b} /></span><${Ar} t=${arCard(k, card.id)} /></span>
                </span>
              </span>
            </button>
          </div>
          <div key="ctl" className="cardctl">
            <button className="btn" onClick=${() => move(-1)} aria-label="Previous card">←</button>
            <span className="count">${at + 1} / ${n}</span>
            <button className="btn" onClick=${() => move(1)} aria-label="Next card">→</button>
            <button className="btn knew" aria-pressed=${String(knownSet.has(card.id))} onClick=${toggleKnown}>${knownSet.has(card.id) ? '✓ Known' : 'I know this'}</button>
          </div>
          <p key="keys" className="muted small" style=${{ margin: 0 }}><kbd>Space</kbd> flip · <kbd>←</kbd> <kbd>→</kbd> move · <kbd>K</kbd> mark known</p>
        `}
      </div>
    </div>`;
  }

  /* ════════════ Q&A ════════════ */
  function Ask({ k, startLec }) {
    const c = C[k];
    const [lec, setLec] = useState(startLec || 'all');
    const [open, setOpen] = useState({});
    useEffect(() => { if (startLec) setLec(startLec); }, [startLec]);
    const lecs = lec === 'all' ? c.lectures : c.lectures.filter(l => l.n === lec);
    const allKeys = lecs.flatMap(l => l.qa.map((_, i) => l.n + '-' + i));
    const allOpen = allKeys.length && allKeys.every(x => open[x]);
    return html`<div>
      <${LecFilter} k=${k} value=${lec} onChange=${setLec} scroll=${true} />
      <article className="paper">
        
        <div className="row" style=${{ marginBottom: '6px' }}>
          <p className="muted small" style=${{ margin: 0 }} >Say your answer out loud or write it down, then open the model answer.</p>
          <span className="grow"></span>
          <button className="btn ghost" onClick=${() => { const o = {}; if (!allOpen) allKeys.forEach(x => o[x] = true); setOpen(o); }}>${allOpen ? 'Hide all answers' : 'Show all answers'}</button>
        </div>
        <div className="asklist">
          ${lecs.map(l => html`<section key=${l.n} className="askgroup">
            <h3><span className="sec">L${l.n}</span>${l.title}</h3>
            ${l.qa.map((x, i) => { const id = l.n + '-' + i; return html`<div key=${id} className="askitem">
              <div className="askq"><span className="qn">Q${i + 1}</span><p><${Tx} t=${x[0]} />${x[2] && (/^student summary/i.test(x[2]) || !/sheet|revision|quiz|^(book|exam|final|midterm|lecture|lab)\b/i.test(x[2]) ? html` <span className="srcbadge summary" title=${x[2]}>Student summary</span>` : html` <span className="srcbadge prof" title=${x[2]}>${x[2]}</span>`)}</p>
                <button className="linkbtn" aria-expanded=${String(!!open[id])} onClick=${() => setOpen(o => Object.assign({}, o, { [id]: !o[id] }))}>${open[id] ? 'Hide' : 'Show answer'}</button></div>
              ${open[id] && html`<div className="askans"><${Tx} t=${x[1]} /><${Ar} t=${(arLec(k, l.n) || {}).qa && arLec(k, l.n).qa[i]} /></div>`}
            </div>`; })}
          </section>`)}
        </div>
      </article>
    </div>`;
  }

  /* ════════════ FOCUS MODE: one thing on screen ════════════ */
  function FocusShell({ onClose, chip, progress, children, sheet, resetKey }) {
    const body = useRef(null), closeRef = useRef(onClose); closeRef.current = onClose;
    useEffect(() => { const r = document.documentElement, prev = r.style.overflow; r.style.overflow = 'hidden'; return () => { r.style.overflow = prev; }; }, []);
    useEffect(() => { const f = e => { if (e.key === 'Escape' && !document.querySelector('.scrim')) closeRef.current(); }; window.addEventListener('keydown', f); return () => window.removeEventListener('keydown', f); }, []);
    useEffect(() => { if (body.current) body.current.scrollTop = 0; }, [resetKey]);
    return html`<div className="fmode" role="dialog" aria-modal="true" aria-label=${chip}>
      <div className="f-top"><button className="f-x" onClick=${onClose} aria-label="Close">✕</button><div className="f-prog">${progress}</div><span className="f-chip">${chip}</span></div>
      <div className=${'f-body' + (sheet ? ' has-sheet' : '')} ref=${body}><div className="f-in">${children}</div></div>
      ${sheet}
    </div>`;
  }

  /* ════════════ QUIZ ════════════ */
  function Quiz({ k, preset, go, miss, setMiss, setFixed, best, setBest }) {
    const all = quizOf(k);
    const [lecs, setLecs] = useState('all');
    const [src, setSrc] = usePersist('qsrc', 'all');
    const [count, setCount] = usePersist('qcount', '10');
    const [run, setRun] = useState(null);
    const [mock, setMockState] = useState(() => { const m = loadMock(k); if (m && !m.ids.some(id => quizById(k).has(id))) { saveMock(k, null); return null; } return m; });
    const setMock = m => { saveMock(k, m); setMockState(m); window.scrollTo(0, 0); };
    const [mockLen, setMockLen] = usePersist('mocklen', 20);
    const startMock = (nq, only) => {
      const src = only ? all.filter(q => only.includes(q.lec)) : all;
      const ex = shuffle(src.filter(isExam)), rest = shuffle(src.filter(q => !isExam(q)));
      const ids = ex.concat(rest).slice(0, nq).map(q => q.id);
      const minutes = Math.round(ids.length * 1.5);
      setMock({ ids, minutes, lecs: only || null, started: Date.now(), deadline: Date.now() + minutes * 60000, ans: {}, flag: {}, i: 0, result: null });
    };

    const srcMode = src === 'exam' ? 'prof' : src;
    // counts on the source buttons follow the chosen lectures, so a button never promises questions the quiz can't show
    const missSet = new Set(miss);
    const inLecs = all.filter(q => lecs === 'all' || lecs.includes(q.lec));
    const bySrc = { all: inLecs.length, prof: inLecs.filter(isProf).length, extra: inLecs.filter(q => originOf(q) === 'extra').length, book: inLecs.filter(q => originOf(q) === 'book').length, miss: inLecs.filter(q => missSet.has(q.id)).length };
    const pool = inLecs.filter(q => srcMode === 'all' || (srcMode === 'prof' ? isProf(q) : srcMode === 'extra' || srcMode === 'book' ? originOf(q) === srcMode : missSet.has(q.id)));
    // practice rounds (retrying misses, practising saved mistakes, a single question) are marked but never set the best score
    const start = (items, practice, from) => { if (items.length) setRun({ items, i: 0, picks: [], saved: false, practice: !!practice, from: from || null }); };
    const closeRun = () => { const from = run && run.from; setRun(null); if (from === 'path') go({ mode: 'path' }); else if (from === 'home') go({ view: 'shelf' }); else if (from === 'mid') go({ view: 'midterm' }); else if (from === 'fin') go({ view: 'final' }); };
    const startFromSetup = () => start(count === 'all' ? shuffle(pool) : shuffle(pool).slice(0, +count), src === 'miss');
    useEffect(() => { if (src === 'exam') setSrc('prof'); }, []);

    useEffect(() => {
      if (!preset) return;
      if (preset.ids) { const want = new Set(preset.ids); start(all.filter(q => want.has(q.id)), true, preset.from); }
      else if (preset.mock) { setLecs(preset.lecs); startMock(preset.mock, preset.lecs); }
      else if (preset.lecs) {
        // midterm practice: the doctor's questions first (or only), then the rest
        const inL = all.filter(q => preset.lecs.includes(q.lec));
        setLecs(preset.lecs);
        if (preset.only === 'prof') start(shuffle(inL.filter(isProf)), false, preset.from);
        else if (preset.only === 'mine') start(shuffle(inL.filter(q => !isProf(q))), false, preset.from);
        else if (preset.order === 'prof') start(shuffle(inL.filter(isProf)).concat(shuffle(inL.filter(q => !isProf(q)))), false, preset.from);
        else start(shuffle(inL), false, preset.from);
      }
      go({ quizPreset: null });
    }, [preset && preset.t]);

    const pick = j => {
      if (!run || run.picks[run.i] != null) return;
      const q = run.items[run.i];
      const picks = run.picks.slice(); picks[run.i] = j;
      setRun(Object.assign({}, run, { picks }));
      recordAnswers(k, [[q.id, j === q.a]]);
      const wasMissed = miss.includes(q.id);
      setMiss(m => j === q.a ? m.filter(x => x !== q.id) : (m.includes(q.id) ? m : m.concat(q.id)));
      if (j === q.a && wasMissed) setFixed(f => f.includes(q.id) ? f : f.concat(q.id));
      if (j !== q.a) setFixed(f => f.filter(x => x !== q.id));
    };
    const next = () => setRun(r => r && r.picks[r.i] != null ? Object.assign({}, r, { i: r.i + 1 }) : r);

    useEffect(() => {
      if (!run || run.i >= run.items.length) return;
      const onKey = e => {
        if (e.target.matches && e.target.matches('input, textarea, select') || e.ctrlKey || e.metaKey || e.altKey) return;
        const n = run.items[run.i].o.length, key = e.key.toLowerCase();
        let j = -1;
        if (/^[1-8]$/.test(key)) j = +key - 1; else if (/^[a-h]$/.test(key)) j = key.charCodeAt(0) - 97;
        if (j >= 0 && j < n) pick(j);
        else if (e.key === 'Enter') { e.preventDefault(); next(); }
      };
      window.addEventListener('keydown', onKey);
      return () => window.removeEventListener('keydown', onKey);
    }, [run]);

    const chip = C[k].short + (run && run.items.length && run.items.every(q => q.lec === run.items[0].lec) ? ' · Lecture ' + run.items[0].lec : '') + (run && run.practice ? ' · practice' : '');
    const segs = run && (run.items.length <= 40
      ? html`<span className="f-segs">${run.items.map((qq, i) => { const p = run.picks[i]; return html`<i key=${i} className=${i === run.i ? 'cur' : p == null ? '' : p === qq.a ? 'ok' : 'no'}></i>`; })}</span>`
      : html`<span className="f-bar"><i style=${{ width: (Math.min(run.i, run.items.length) / run.items.length * 100) + '%' }}></i></span>`);

    /* finished */
    if (run && run.i >= run.items.length) {
      const total = run.items.length;
      const right = run.items.filter((q, i) => run.picks[i] === q.a).length;
      const pct = Math.round(right / total * 100);
      const counts = !run.practice && total >= 5;
      if (!run.saved) { run.saved = true; if (counts && (best == null || pct > best)) setTimeout(() => setBest(pct), 0); }
      const missed = run.items.map((q, i) => ({ q, p: run.picks[i] })).filter(x => x.p !== x.q.a);
      const line = pct === 100 ? 'Full marks.' : pct >= 85 ? 'Excellent work.' : pct >= 65 ? 'Good. Fix the few below.' : pct >= 50 ? 'Pass, but re-read the notes.' : 'Back to the notes, then retry.';
      return html`<${FocusShell} onClose=${closeRun} chip=${chip} progress=${segs}>
        <div className="f-result">
          <span className=${'f-score' + (pct >= 70 ? ' ok' : ' no')} style=${{ '--p': pct }}><b>${right}/${total}</b><em>${pct}%</em></span>
          <h2 className="f-q">${line}</h2>
          <p className="f-note">${missed.length ? missed.length + ' question' + (missed.length > 1 ? 's were' : ' was') + ' added to your mistakes.' : 'Nothing new in your mistakes.'}${run.practice ? ' Practice rounds don’t change your best score.' : !counts ? ' Quizzes under 5 questions don’t change your best score.' : ''}</p>
          <div className="f-acts">
            ${missed.length > 0 && html`<button className="f-go" onClick=${() => start(shuffle(missed.map(x => x.q)), true, run.from)}>Retry the ${missed.length} I missed</button>`}
            ${!run.practice && html`<button className="f-ghost" onClick=${() => start(shuffle(run.items), false, run.from)}>Same questions, new order</button>`}
            <button className="f-ghost" onClick=${closeRun}>Done</button>
          </div>
          ${missed.length > 0 && html`<div className="f-corr">
            <h3>Corrections</h3>
            ${missed.map(({ q, p }) => html`<div key=${q.id} className="f-rv">
              <p className="f-rq"><${H} h=${q.q} /></p>
              <p><span className="bad">You: ${LET[p]}</span> <${H} h=${q.o[p][0]} />. <span className="muted"><${H} h=${q.o[p][1]} /></span><${Ar} t=${arQ(k, q, p)} /></p>
              <p><span className="good">Answer: ${LET[q.a]}</span> <${H} h=${q.o[q.a][0]} />. <span className="muted"><${H} h=${q.o[q.a][1]} /></span><${Ar} t=${arQ(k, q, q.a)} /></p>
            </div>`)}
          </div>`}
        </div>
      </${FocusShell}>`;
    }

    /* question: one at a time, full screen */
    if (run) {
      const q = run.items[run.i], pk = run.picks[run.i], done = pk != null, ok = pk === q.a;
      const one = q.o.length < 3 || q.o.some(o => strip(o[0]).length > 46);
      return html`<${FocusShell} onClose=${closeRun} chip=${chip} progress=${segs} resetKey=${run.i}
        sheet=${done && html`<div className=${'f-sheet ' + (ok ? 'ok' : 'no')} role="status">
          <div><h3>${ok ? 'Correct!' : 'Not quite. It’s ' + LET[q.a] + '.'}</h3><p>Every choice is explained above${arQ(k, q, q.a) ? ', with Arabic' : ''}.</p></div>
          <button className="f-go" onClick=${next}>${run.i + 1 < run.items.length ? 'Continue' : 'See my score'}</button>
        </div>`}>
        <p className="f-src"><${Source} q=${q} /><span>Question ${run.i + 1} of ${run.items.length} · L${q.lec}</span></p>
        <${H} as="h2" className="f-q" h=${q.q} />
        <ol className=${'f-opts' + (one ? ' one' : '')}>
          ${q.o.map((o, j) => html`<li key=${j} className=${done ? (j === q.a ? 'ok' : j === pk ? 'no' : 'dim') : ''}>
            <button className="f-opt" disabled=${done} onClick=${() => pick(j)}>
              <span className="f-let">${done && j === q.a ? '✓' : done && j === pk ? '✕' : LET[j]}</span><span className="f-ot"><${H} h=${o[0]} /></span>
            </button>
            ${done && html`<p className="f-why"><b>${j === q.a ? 'Why it’s right:' : 'Why not:'}</b> <${H} h=${o[1]} /><${Ar} t=${arQ(k, q, j)} /></p>`}
          </li>`)}
        </ol>
        ${!done && html`<p className="f-keys">Press <kbd>A</kbd>–<kbd>${LET[q.o.length - 1]}</kbd> or <kbd>1</kbd>–<kbd>${q.o.length}</kbd> · <kbd>Esc</kbd> to stop</p>`}
      </${FocusShell}>`;
    }

    if (mock) return html`<${MockExam} k=${k} mock=${mock} setMock=${setMock} setMiss=${setMiss} setFixed=${setFixed} onNew=${() => startMock(mock.ids.length, mock.lecs)} />`;

    /* setup */
    const n = count === 'all' ? pool.length : Math.min(+count, pool.length);
    const exams = [...new Set(all.filter(isExam).map(q => q.src))];
    return html`<div>
      <article className="paper setup">
        
        <div>
          <p className="kicker">Answer sheet</p>
          <h2>Build a quiz</h2>
          <p className="muted" style=${{ margin: 0, maxWidth: '52ch' }}>Fill in a bubble to answer. The sheet is marked straight away, and every choice gets a reason: why the right one is right and why each wrong one is wrong.</p>
          <div className="fieldset"><span className="flabel">Lectures</span><${LecFilter} k=${k} value=${lecs} onChange=${setLecs} multi=${true} /></div>
          <div className="fieldset"><span className="flabel">Questions</span>
            <div className="seg">
              ${[['all', 'All questions'], ['prof', "Professor's"], ['extra', 'Extra questions'], ...(all.some(q => originOf(q) === 'book') ? [['book', 'Course book']] : []), ['miss', 'My mistakes']].map(([v, l]) =>
                html`<button key=${v} aria-pressed=${String(srcMode === v)} disabled=${!bySrc[v] && srcMode !== v} onClick=${() => setSrc(v)}>${l} <span className="segn">${bySrc[v]}</span></button>`)}
            </div>
          </div>
          <div className="fieldset"><span className="flabel">Length</span>
            <div className="seg">${['10', '20', '30', 'all'].map(v => html`<button key=${v} aria-pressed=${String(count === v)} onClick=${() => setCount(v)}>${v === 'all' ? 'Everything' : v}</button>`)}</div>
          </div>
        </div>
        <div className="cover">
          <p className="kicker">${C[k].short} · ${lecs === 'all' ? 'all lectures' : 'L' + lecs.join(', L')}</p>
          <div className="big">${n}</div>
          <p className="muted small" style=${{ margin: '4px 0 0' }}>question${n === 1 ? '' : 's'} on this sheet, from ${pool.length} that match</p>
          <ul>
            <li>${all.length} questions in this course</li>
            <li><span className="srcbadge prof">Professor's</span> ${all.filter(isProf).length} from past exams, the professor's sheets and lecture examples</li>
            <li><span className="srcbadge extra">Extra</span> ${all.filter(q => originOf(q) === 'extra').length} written for Study Deck from the lectures</li>
            ${all.some(q => originOf(q) === 'summary') && html`<li><span className="srcbadge summary">Summary</span> ${all.filter(q => originOf(q) === 'summary').length} from student summaries</li>`}
            ${all.some(q => originOf(q) === 'book') && html`<li><span className="srcbadge summary">Book</span> ${all.filter(q => originOf(q) === 'book').length} from the course book’s self assessment</li>`}
            ${best != null && html`<li>Your best score: ${best}%</li>`}
          </ul>
          <button className="btn solid" style=${{ width: '100%', justifyContent: 'center' }} disabled=${!pool.length} onClick=${startFromSetup}>Start the quiz</button>
          ${!pool.length && html`<div className="nomatch">
            <p className="small">${srcMode === 'prof'
              ? "The professor's past papers and sheets didn't ask about " + (lecs === 'all' ? 'this course' : (lecs.length > 1 ? 'these lectures' : 'Lecture ' + lecs[0])) + '. Practise with the extra questions instead, or take the professor\'s questions from every lecture.'
              : srcMode === 'miss' ? 'No saved mistakes for ' + (lecs === 'all' ? 'this course' : 'these lectures') + ' yet. Questions you get wrong will appear here.'
              : 'No questions match these lectures.'}</p>
            <div className="row">
              ${srcMode !== 'extra' && bySrc.extra > 0 && html`<button className="btn" onClick=${() => setSrc('extra')}>Use the ${bySrc.extra} extra questions</button>`}
              ${srcMode === 'prof' && lecs !== 'all' && html`<button className="btn ghost" onClick=${() => setLecs('all')}>Professor's from all lectures (${all.filter(isProf).length})</button>`}
              ${srcMode !== 'all' && bySrc.all > 0 && html`<button className="btn ghost" onClick=${() => setSrc('all')}>All ${bySrc.all} questions</button>`}
            </div>
          </div>`}
        </div>
      </article>
      <article className="paper mockcard">
        
        <div>
          <p className="kicker" style=${{ color: 'var(--pen)' }}>Exam conditions</p>
          <h2>Timed mock exam</h2>
          <p className="muted" style=${{ margin: '0 0 14px', maxWidth: '56ch' }}>A mixed paper built from past-exam questions first, with 1.5 minutes per question. No hints while it runs: answer, flag, change your mind, then hand in. Everything is marked at the end with full explanations.</p>
          <div className="seg">${[10, 20, 30, 40].map(v => html`<button key=${v} aria-pressed=${String(mockLen === v)} onClick=${() => setMockLen(v)}>${v} questions · ${Math.round(v * 1.5)} min</button>`)}</div>
        </div>
        <div className="cover">
          <p className="kicker">${C[k].short} · mock paper</p>
          <div className="big">${fmtClock(Math.round(Math.min(mockLen, all.length) * 1.5) * 60000).replace(/:00$/, '')}<span className="unit"> min</span></div>
          <ul>
            <li>${Math.min(mockLen, all.length)} questions, ${Math.min(mockLen, all.filter(isExam).length)} from past papers</li>
            ${store.get('mock:' + k, null) != null && html`<li>Best mock so far: ${store.get('mock:' + k, null)}%</li>`}
          </ul>
          <button className="btn solid" style=${{ width: '100%', justifyContent: 'center' }} onClick=${() => startMock(mockLen)}>Start the timer</button>
        </div>
      </article>
      ${exams.length > 0 && html`<p className="muted small" style=${{ marginTop: '14px' }}>Past-paper questions come from: ${exams.join(' · ')}</p>`}
    </div>`;
  }

  /* ════════════ MOCK EXAM ════════════ */
  const MOCKS = {};
  function loadMock(k) { if (MOCKS[k]) return MOCKS[k]; try { const v = JSON.parse(sessionStorage.getItem('sd:mock:' + k)); if (v) MOCKS[k] = v; } catch (e) {} return MOCKS[k] || null; }
  function saveMock(k, m) { MOCKS[k] = m; try { m ? sessionStorage.setItem('sd:mock:' + k, JSON.stringify(m)) : sessionStorage.removeItem('sd:mock:' + k); } catch (e) {} }

  function MockExam({ k, mock, setMock, setMiss, setFixed, onNew }) {
    const byId = quizById(k);
    const items = mock.ids.map(id => byId.get(id)).filter(Boolean);
    const [now, setNow] = useState(Date.now());
    const [confirm, setConfirm] = useState(false);
    const latest = useRef(mock); latest.current = mock;
    const upd = patch => setMock(Object.assign({}, latest.current, patch));
    const submit = () => {
      const m = latest.current; if (m.result) return;
      const pairs = items.map(q => [q.id, m.ans[q.id] === q.a]);
      recordAnswers(k, pairs);
      const okIds = pairs.filter(p => p[1]).map(p => p[0]), badIds = pairs.filter(p => !p[1]).map(p => p[0]);
      setMiss(list => { const keep = list.filter(id => !okIds.includes(id)); badIds.forEach(id => { if (!keep.includes(id)) keep.push(id); }); setFixed(f => f.filter(id => !badIds.includes(id)).concat(okIds.filter(id => list.includes(id) && !f.includes(id)))); return keep; });
      const right = okIds.length, pct = Math.round(right / items.length * 100);
      const prev = store.get('mock:' + k, null); if (prev == null || pct > prev) store.set('mock:' + k, pct);
      upd({ result: { right, pct, used: Math.min(m.minutes * 60000, Date.now() - m.started), timeUp: Date.now() >= m.deadline } });
    };
    useEffect(() => {
      if (mock.result) return;
      if (Date.now() >= mock.deadline) { submit(); return; }
      const t = setInterval(() => { setNow(Date.now()); if (Date.now() >= latest.current.deadline) submit(); }, 1000);
      return () => clearInterval(t);
    }, [mock.result]);
    // keyboard: the handler is refreshed every render; hooks stay above the early return for the result view
    const keyRef = useRef(null);
    useEffect(() => { const f = e => { if (!latest.current.result && keyRef.current) keyRef.current(e); }; window.addEventListener('keydown', f); return () => window.removeEventListener('keydown', f); }, []);

    if (mock.result) {
      const r = mock.result;
      const byLec = {};
      items.forEach(q => { const b = byLec[q.lec] || (byLec[q.lec] = [0, 0]); b[1]++; if (mock.ans[q.id] === q.a) b[0]++; });
      return html`<article className="paper">
        
        <div className="row" style=${{ gap: '28px', alignItems: 'center' }}>
          <div className="score">
            
            <span className="pen">${r.right}/${items.length}</span>
          </div>
          <div>
            <p className="kicker">Mock exam · ${r.pct}% · ${r.timeUp ? 'time ran out' : 'handed in after ' + fmtClock(r.used)}</p>
            <p className="pen" style=${{ fontSize: '2rem', margin: '6px 0 0' }}>${r.pct >= 85 ? 'Exam ready.' : r.pct >= 65 ? 'Solid. Fix the gaps below.' : r.pct >= 50 ? 'A pass. Keep revising.' : 'Not yet. Back to the notes.'}</p>
            <p className="muted small" style=${{ margin: '8px 0 0' }}>Wrong and unanswered questions were added to Mistakes.</p>
          </div>
        </div>
        <div className="tbl" style=${{ marginTop: '22px' }}><table>
          <thead><tr><th>Lecture</th><th>Score</th><th style=${{ width: '40%' }}></th></tr></thead>
          <tbody>${Object.entries(byLec).sort((a, b) => a[0] - b[0]).map(([n, [ok, tot]]) => html`<tr key=${n}><td>L${n} · ${lecTitle(k, +n)}</td><td className="num">${ok}/${tot}</td>
            <td><span className="meter" style=${{ '--w': Math.round(ok / tot * 100) + '%', '--sp': ok / tot >= 0.6 ? 'var(--ok)' : 'var(--pen)' }}><b>${Math.round(ok / tot * 100)}%</b><i></i></span></td></tr>`)}</tbody>
        </table></div>
        <div className="row" style=${{ marginTop: '18px' }}>
          <button className="btn solid" onClick=${onNew}>Sit another paper</button>
          <button className="btn ghost" onClick=${() => setMock(null)}>Back to quiz setup</button>
        </div>
        <div className="review">
          <h3>Marked paper</h3>
          ${items.map((q, i) => { const p = mock.ans[q.id], ok = p === q.a; return html`<details key=${q.id} className="rv mockrv" open=${!ok}>
            <summary><span className=${ok ? 'good' : 'bad'}>${ok ? '✓' : p == null ? 'No answer' : '✗'}</span> <b>Q${i + 1}.</b> <${H} h=${q.q} /></summary>
            <ol className="opts">${q.o.map((o, j) => html`<li key=${j}>
              <div className=${'opt' + (p === j ? ' picked' : '') + (j === q.a ? ' answer' : '')}><span className="bubble">${LET[j]}</span><span className="otext"><${H} h=${o[0]} /></span><span>${j === q.a ? Icon.tick : p === j ? Icon.cross : null}</span></div>
              <p className=${'why ' + (j === q.a ? 'right' : 'wrong')}><b>${j === q.a ? 'Right' : 'Wrong'}</b><${H} h=${o[1]} /><${Ar} t=${arQ(k, q, j)} /></p></li>`)}</ol>
          </details>`; })}
        </div>
      </article>`;
    }

    const i = Math.min(mock.i, items.length - 1), q = items[i];
    const left = mock.deadline - now, answered = items.filter(x => mock.ans[x.id] != null).length;
    const choose = j => upd({ ans: Object.assign({}, mock.ans, { [q.id]: j }) });
    const goTo = n => upd({ i: Math.max(0, Math.min(items.length - 1, n)) });
    keyRef.current = e => {
      if (e.target.matches && e.target.matches('input, textarea, select') || e.ctrlKey || e.metaKey || e.altKey) return;
      const key = e.key.toLowerCase(); let j = -1;
      if (/^[1-8]$/.test(key)) j = +key - 1; else if (/^[a-e]$/.test(key)) j = key.charCodeAt(0) - 97;
      if (j >= 0 && j < q.o.length) choose(j);
      else if (e.key === 'ArrowRight' || e.key === 'Enter') { e.preventDefault(); goTo(i + 1); }
      else if (e.key === 'ArrowLeft') goTo(i - 1);
      else if (key === 'f') upd({ flag: Object.assign({}, mock.flag, { [q.id]: !mock.flag[q.id] }) });
    };

    return html`<div className="mock">
      <div className="mockbar">
        <span className=${'clock' + (left < 5 * 60000 ? ' low' : '')} aria-label="Time left">${fmtClock(left)}</span>
        <span className="muted small">${answered}/${items.length} answered</span>
        <span className="grow"></span>
        ${confirm ? html`<span className="row small"><span>${items.length - answered ? items.length - answered + ' unanswered. ' : ''}Hand in now?</span>
            <button className="btn solid" onClick=${submit}>Hand in</button><button className="btn ghost" onClick=${() => setConfirm(false)}>Keep going</button></span>`
          : html`<button className="btn" onClick=${() => setConfirm(true)}>Hand in</button>`}
      </div>
      <div className="mockgrid">
        <article className="paper">
          
          <div className="qtop">
            <span>Question ${i + 1} of ${items.length}</span>
            <span className="tag lec">L${q.lec}</span>
            <${Source} q=${q} />
            ${mock.flag[q.id] && html`<span className="tag exam">flagged</span>`}
          </div>
          <${H} as="h2" className="qtext" h=${q.q} />
          <ol className="opts">${q.o.map((o, j) => html`<li key=${j}><button className=${'opt' + (mock.ans[q.id] === j ? ' picked' : '')} onClick=${() => choose(j)}>
            <span className="bubble">${LET[j]}</span><span className="otext"><${H} h=${o[0]} /></span><span></span></button></li>`)}</ol>
          <div className="qfoot">
            <button className="btn ghost" disabled=${i === 0} onClick=${() => goTo(i - 1)}>← Previous</button>
            <button className=${'btn' + (mock.flag[q.id] ? ' flagged' : '')} aria-pressed=${String(!!mock.flag[q.id])} onClick=${() => upd({ flag: Object.assign({}, mock.flag, { [q.id]: !mock.flag[q.id] }) })}>${mock.flag[q.id] ? 'Flagged' : 'Flag for review'}</button>
            <button className="btn solid" onClick=${() => i + 1 < items.length ? goTo(i + 1) : setConfirm(true)}>${i + 1 < items.length ? 'Next →' : 'Finish'}</button>
          </div>
        </article>
        <aside className="navgrid" aria-label="Jump to a question">
          <p className="kicker">Answer sheet</p>
          <div className="nums">${items.map((x, n) => html`<button key=${x.id} aria-current=${n === i ? 'step' : null}
            className=${(mock.ans[x.id] != null ? 'done' : '') + (mock.flag[x.id] ? ' flag' : '')} onClick=${() => goTo(n)} aria-label=${'Question ' + (n + 1)}>${n + 1}</button>`)}</div>
          <p className="muted small" style=${{ margin: 0 }}>Filled = answered · red ring = flagged</p>
          <p className="keys"><kbd>A</kbd>–<kbd>D</kbd> answer · <kbd>←</kbd> <kbd>→</kbd> move · <kbd>F</kbd> flag</p>
        </aside>
      </div>
    </div>`;
  }

  /* ════════════ PAST PAPERS ════════════ */
  function Papers({ k }) {
    const c = C[k];
    const [ix, setIx] = usePersist('paper:' + k, 0);
    const exI = Math.min(ix, c.exams.length - 1), ex = c.exams[exI];
    const arEx = (si, ii) => { const A = arOf(k); const t = A && A.exams && A.exams[exI] && A.exams[exI].sections[si] && A.exams[exI].sections[si].items[ii]; return t || {}; };
    const [st, setSt] = useState({});
    useEffect(() => setSt({}), [ix]);
    const total = ex.sections.reduce((a, s) => a + s.items.length, 0);
    const set = (key, patch) => setSt(o => Object.assign({}, o, { [key]: Object.assign({}, o[key], patch) }));
    const scored = Object.entries(st).filter(([key, v]) => v.pick != null);
    const right = scored.filter(([key, v]) => { const [si, ii] = key.split('.').map(Number); return ex.sections[si].items[ii].a === v.pick; }).length;

    return html`<div className="papers">
      <nav className="plist" aria-label="Past papers">
        ${[false, true].map(book => c.exams.some(e => (e.kind === 'book') === book) && html`<div className="prow" key=${String(book)}>${book && html`<p className="plist-h">Course book, solved</p>`}${c.exams.map((e, i) => (e.kind === 'book') === book && html`<button key=${i} className=${'pitem' + (e.focus ? ' ess' : '')} aria-current=${String(e === ex)} onClick=${() => { setIx(i); window.scrollTo(0, 0); }}>
          ${e.title}<small>${e.sections.reduce((a, s) => a + s.items.length, 0)} questions</small></button>`)}</div>`)}
      </nav>
      <article className="paper">
        
        <header className="exhead">
          <p className="kicker">${c.code} · ${c.name}</p>
          <h2>${ex.title}</h2>
          <p>${ex.meta}</p>
          ${ex.note && html`<p className="exnote"><span className="pen">Note:</span>${ex.note}</p>`}
        </header>
        <div className="extools">
          <span className="muted small">${total} questions. Choose an answer or draft one, then check it.</span>
          <span className="grow"></span>
          ${scored.length > 0 && html`<span className="pen" style=${{ fontSize: '1.5rem' }}>${right}/${scored.length}</span>`}
          <button className="btn ghost" onClick=${() => { const o = {}; ex.sections.forEach((s, si) => s.items.forEach((_, ii) => { o[si + '.' + ii] = Object.assign({}, st[si + '.' + ii], { open: true }); })); setSt(o); }}>Show all answers</button>
          <button className="btn ghost" onClick=${() => setSt({})}>Clear</button>
        </div>
        ${ex.sections.map((s, si) => html`<section key=${si} className="psec">
          <div className="psec-h"><h3>${s.title}</h3><span>${s.marks}</span></div>
          ${s.items.map((it, ii) => {
            const key = si + '.' + ii, my = st[key] || {}, open = !!my.open || my.pick != null;
            const opts = it.type === 'tf' ? ['True', 'False'] : it.o;
            return html`<div key=${key} className="eq">
              <span className="num">${ii + 1}</span>
              <div style=${{ minWidth: 0 }}>
                <${H} as="div" className="qt" h=${it.q} />
                ${opts && html`<div className="eopts">${opts.map((o, oi) => html`<button key=${oi} disabled=${open}
                    className=${'eopt' + (my.pick === oi ? ' picked' : '') + (open && oi === it.a ? ' answer' : '')}
                    onClick=${() => set(key, { pick: oi, open: true })}>
                    <span className="bubble">${it.type === 'tf' ? o[0] : LET[oi].toLowerCase()}</span><${H} h=${o} /></button>`)}</div>`}
                ${it.type === 'written' && !open && html`<textarea className="draft" id=${'draft-' + k + '-' + ix + '-' + key} placeholder="Draft your answer here (it is not saved)…"></textarea>`}
                ${it.viz && html`<${WatchSolved} spec=${it.viz} ar=${!!arOf(k)} k=${k} />`}
                ${!open && html`<div><button className="linkbtn" style=${{ marginTop: '8px' }} onClick=${() => set(key, { open: true })}>${it.type === 'written' ? 'Show the model answer' : 'Reveal the answer'}</button></div>`}
                ${open && html`<div className="model">
                  <div className="lab">${opts ? (my.pick == null ? 'Answer' : my.pick === it.a ? '✓ Correct' : '✗ Not this one') : 'Model answer'}</div>
                  ${it.key && html`<span className="keyn">${it.key}</span>`}
                  ${it.ans && html`<${H} as="div" className="ansbox" h=${it.ans} />`}
                  <${Ar} t=${arEx(si, ii).ans} cls="arblock" />
                  ${opts && html`<p style=${{ margin: '0 0 6px' }}><b>${it.type === 'mcq' ? LET[it.a].toLowerCase() + ') ' : ''}<${H} h=${opts[it.a]} /></b></p>`}
                  ${(it.why || arEx(si, ii).why) && html`<p className="expl" style=${{ margin: 0 }}><b>Why: </b><${H} h=${it.why} /><${Ar} t=${arEx(si, ii).why} /></p>`}
                  ${opts && it.ow && html`<div className="owhy"><div className="lab">Why the other choices are wrong</div>
                    <ul>${opts.map((o, oi) => oi !== it.a && it.ow[oi] && html`<li key=${oi} className=${my.pick === oi ? 'mine' : ''}>
                      <b>${it.type === 'mcq' ? LET[oi].toLowerCase() + ') ' : ''}<${H} h=${o} />${my.pick === oi ? html` <em>your choice</em>` : null}</b>
                      <span><${H} h=${it.ow[oi]} /></span><${Ar} t=${(arEx(si, ii).ow || [])[oi]} /></li>`)}</ul></div>`}
                </div>`}
              </div>
            </div>`;
          })}
        </section>`)}
      </article>
    </div>`;
  }

  /* ════════════ BOOK VIEW ════════════
     The chapter is laid out once with CSS columns (one column = one page). Every visible page renders the same
     content shifted to its column, so pagination is exact and a page-turn leaf can show any two pages. */
  const cleanTitle = t => t.replace(/\s*\((?:Lec|Lecture|Topic)\b[^)]*\)\s*$/i, '').trim();
  const splitTitle = t => { t = cleanTitle(t); const i = t.indexOf(': '); return i > 0 && i <= 48 ? [t.slice(0, i), t.slice(i + 2)] : [t, '']; };
  function bookLecture(c, lec) {
    const [main, sub] = splitTitle(lec.title);
    return html`<div className="bcontent" lang="en">
      <header className="bopen"><p className="bk">Lecture ${lec.n}</p><h1>${main}</h1>${sub && html`<p className="bsubt">${sub}</p>`}<p className="bsub">${c.name}</p><div className="borna" aria-hidden="true">❦</div></header>
      ${lec.notes.map((s, i) => {
        // like a typeset book, a heading never sits alone at the foot of a page: it travels with its first block
        const blocks = [];
        if (s.formula) blocks.push(html`<div className="formula"><${Tx} t=${s.formula.join('\n')} /></div>`);
        if (s.table) blocks.push(html`<table><thead><tr>${s.table[0].map((x, j) => html`<th key=${j} dangerouslySetInnerHTML=${{ __html: x }}></th>`)}</tr></thead>
          <tbody>${s.table.slice(1).map((r, ri) => html`<tr key=${ri}>${r.map((x, j) => html`<td key=${j} dangerouslySetInnerHTML=${{ __html: x }}></td>`)}</tr>`)}</tbody></table>`);
        if (s.code) blocks.push(html`<pre data-hl="" dangerouslySetInnerHTML=${{ __html: codeHtml(s.code) }}></pre>`);
        const pts = s.pts || [];
        const li = (p, j) => html`<li key=${j} dangerouslySetInnerHTML=${{ __html: p }}></li>`;
        const firstIsList = !blocks.length && pts.length;
        return html`<section key=${i} className="bsec" data-i=${i}>
          <div className="bkeep">
            <p className="bsn">Section ${i + 1}</p>
            <h2><${H} h=${s.h} />${s.ly ? " (last year's slides)" : ''}</h2>
            ${blocks.length ? blocks[0] : firstIsList ? html`<ul>${li(pts[0], 0)}</ul>` : null}
          </div>
          ${blocks.slice(1)}
          ${firstIsList ? (pts.length > 1 && html`<ul className="bcont">${pts.slice(1).map((p, j) => li(p, j + 1))}</ul>`) : (pts.length > 0 && html`<ul>${pts.map(li)}</ul>`)}
        </section>`;
      })}
      <p className="bend">End of lecture ${lec.n}</p>
    </div>`;
  }
  function bookRevision(c) {
    return html`<div className="bcontent" lang="en">
      <header className="bopen"><p className="bk">Revision sheet</p><h1>${c.name}</h1><p className="bsub">Every key term, formula and past-paper answer</p><div className="borna" aria-hidden="true">❦</div></header>
      ${c.lectures.map((l, i) => { const formulas = l.notes.filter(s => s.formula).flatMap(s => s.formula); const exam = l.quiz.filter(isExam);
        return html`<section key=${l.n} className="bsec" data-i=${i}>
          <div className="bkeep"><p className="bsn">Lecture ${l.n}</p><h2>${cleanTitle(l.title)}</h2></div>
          <dl className="bterms">${l.cards.map((x, j) => html`<div key=${j}><dt><${Tx} t=${x[0]} /></dt><dd><${Tx} t=${x[1]} /></dd></div>`)}</dl>
          ${formulas.length > 0 && html`<div className="formula"><${Tx} t=${formulas.join('\n')} /></div>`}
          ${exam.length > 0 && html`<p className="bk-small">From past papers</p><ul>${exam.map((q, j) => html`<li key=${j}><${H} h=${q.q} /> <b>→ <${H} h=${q.o[q.a][0]} /></b></li>`)}</ul>`}
        </section>`; })}
      <p className="bend">End of the revision sheet</p>
    </div>`;
  }

  /* ════════════ HEAD FIRST: a lecture retold the Head First way, as a book (hf.js + hf-<course>.js, loaded when opened) ════════════ */
  const loadHF = (k, n) => {
    const ch = M[k].hfx && M[k].hfx.includes(n) ? 'hf-' + k + '-' + n : 'hf-' + k;
    preload(['figs', 'hf', ch].filter(f => f !== 'figs' || !window.FIGS).filter(f => f !== 'hf' || !window.HF));
    return loadScript(dataUrl('figs')).then(() => loadScript(dataUrl('hf'))).then(() => loadScript(dataUrl(ch)));
  };
  // the language a Head First chapter opens in (English or Egyptian Arabic), chosen on the Head First tab or inside the book
  function HeadFirstHost({ k, n, go }) {
    const [picked, setLang] = usePersist('hflang', 'en');
    const lang = isRtl(k) ? 'ar' : picked;   // the Arabic course has one book, in Arabic
    const has = () => !!(window.HF && window.HF.Book && window.HF.chapters && window.HF.chapters[k] && window.HF.chapters[k][n]);
    const arReady = () => lang !== 'ar' || !(M[k] && M[k].ar) || !!(window.AR && window.AR[k]);
    const [ready, setReady] = useState(() => has() && arReady());
    const [failed, setFailed] = useState(false);
    useEffect(() => {
      lazyFont('book', 'https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,36,400;0,36,500;1,36,400&display=swap');
      lazyFont('hf', 'https://fonts.googleapis.com/css2?family=Caveat:wght@400..700&family=Aref+Ruqaa:wght@700&display=swap');
      if (lang === 'ar') arFont();
      // the Arabic book also uses the course's Arabic explanations for the doctor's questions
      if (!has() || !arReady()) { setReady(false); Promise.all([loadHF(k, n), lang === 'ar' ? loadAr(k) : null]).then(() => setReady(has()), () => setFailed(true)); }
    }, [k, n, lang]);
    const close = () => go({ hf: null });
    const kit = useMemo(() => ({ FigBlock, store, go, course: C[k] }), [k]);
    useEffect(() => { if (!failed) return; const t = setTimeout(close, 2600); return () => clearTimeout(t); }, [failed]);
    if (failed || (ready && !has())) return html`<div className="bookmode hfwait"><p>The Head First chapter didn't load. Check your connection and try again.</p></div>`;
    if (!ready) return html`<div className="bookmode hfwait" aria-busy="true"><p>Opening the Head First chapter…</p></div>`;
    return html`<${window.HF.Book} key=${k + ":" + n} k=${k} n=${n} kit=${kit} lang=${lang} setLang=${isRtl(k) ? null : setLang} onClose=${close} />`;
  }
  function HeadFirstShelf({ k, go }) {
    const c = C[k], have = new Set(M[k].hf || []);
    const [lang, setLang] = usePersist('hflang', 'en');
    // the language can also be switched inside the open book, so follow the stored value
    useEffect(() => { const f = () => setLang(store.get('hflang', 'en')); window.addEventListener('sd-store', f); return () => window.removeEventListener('sd-store', f); }, []);
    const ar = lang === 'ar' || isRtl(k);
    useEffect(() => { if (isRtl(k)) arFont(); }, [k]);
    const warm = n => { loadHF(k, n).catch(() => {}); if (ar) { arFont(); loadAr(k).catch(() => {}); } };
    return html`<section className=${'hfshelf' + (ar ? ' ar-on' : '')} aria-label="Head First chapters">
      <div className="hfs-top">
        <div className="hfs-intro" dir=${ar ? 'rtl' : 'ltr'} lang=${ar ? 'ar' : 'en'}>
          <p className="eyebrow">Head First</p>
          ${ar ? html`<h2>المحاضرات بطريقة Head First</h2>
            <p>الصور الأول، كلام دردشة، شخصيات بتتخانق، أسئلة "شغّل مخك"، فخاخ الامتحان في "خلّي بالك!"، تمارين بتحلها على الصفحة نفسها، والـ animations بتاعة المحاضرة. كل فصل بيفتح ككتاب بتقلّب صفحاته من اليمين للشمال.</p>`
          : html`<h2>The lectures, the Head First way</h2>
            <p>Pictures first, a chatty voice, characters who argue, Brain Power questions, "Watch it!" exam traps, exercises you do right on the page, and the lecture's animated visuals. Each chapter opens as a book you flip through.</p>`}
        </div>
        ${!isRtl(k) && html`<div className="hfs-lang" role="tablist" aria-label="Language of the chapters">
          <button role="tab" aria-selected=${String(!ar)} onClick=${() => setLang('en')} lang="en">English</button>
          <button role="tab" aria-selected=${String(ar)} onClick=${() => { arFont(); setLang('ar'); }} lang="ar">العربي</button>
        </div>`}
      </div>
      ${M[k].hfin && html`<button className="hfcover hfc-final" onClick=${() => go({ hf: 'final' })} onPointerEnter=${() => warm('final')} onFocus=${() => warm('final')}>
        <span className="hfc-top"><span className="hfc-hf">Head First</span><span className="hfc-n">★</span></span>
        <span className="hfc-t">${ar ? html`<span lang="ar" dir="rtl">المراجعة النهائية: كل المحاضرات</span>` : 'Final revision: every lecture'}</span>
        <span className="hfc-sub" lang=${ar ? 'ar' : 'en'} dir=${ar ? 'rtl' : 'ltr'}>${ar ? 'الكورس كله في كتاب واحد قبل الـ final: الصورة الكبيرة، المسائل اللي بتيجي، والفخاخ' : 'The whole course in one book before the final: the big picture, the problems that come up, and the traps'}</span>
        <span className="hfc-foot" lang=${ar ? 'ar' : 'en'} dir=${ar ? 'rtl' : 'ltr'}>${ar ? 'افتح المراجعة ←' : 'Open the revision →'}</span>
      </button>`}
      <ol className="hfs-list">${c.lectures.map(l => { const on = have.has(l.n);
        return html`<li key=${l.n}><button className=${'hfcover' + (on ? '' : ' soon') + (isEss(k, l.n) ? ' ess' : '')} disabled=${!on} onClick=${() => go({ hf: l.n })} onPointerEnter=${on ? () => warm(l.n) : null} onFocus=${on ? () => warm(l.n) : null}>
          <span className="hfc-top"><span className="hfc-hf">Head First</span><span className="hfc-n">${l.n}</span></span>
          <span className="hfc-t">${cleanTitle(l.title)}</span>
          ${isEss(k, l.n) && html`<span className="hfc-ess" lang=${ar ? 'ar' : 'en'} dir=${ar ? 'rtl' : 'ltr'}>${ar ? 'تركيز المقالي' : 'Essay focus'}</span>`}
          <span className="hfc-foot" lang=${ar ? 'ar' : 'en'} dir=${ar ? 'rtl' : 'ltr'}>${on ? (ar ? 'افتح الفصل بالعربي ←' : 'Open the chapter →') : (ar ? 'قريبًا' : 'Coming soon')}</span>
        </button></li>`; })}</ol>
    </section>`;
  }

  const BOOK_FS = { s: 15.5, m: 17, l: 19 };
  function Book({ k, chapter, onClose }) {
    const c = M[k];
    const stageRef = useRef(null), measureRef = useRef(null);
    const [size, setSize] = usePersist('booksize', 'm');
    const [stage, setStage] = useState({ w: innerWidth, h: Math.max(300, innerHeight - 120) });
    useEffect(() => {
      const el = stageRef.current; if (!el) return;
      const ro = new ResizeObserver(() => setStage({ w: el.clientWidth, h: el.clientHeight }));
      ro.observe(el); return () => ro.disconnect();
    }, []);
    useEffect(() => { const r = document.documentElement, prev = r.style.overflow; r.style.overflow = 'hidden'; return () => { r.style.overflow = prev; }; }, []);
    useEffect(() => {
      // the book is typeset in a serif; load it only when a book is opened
      lazyFont('book', 'https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,36,400;0,36,500;1,36,400&display=swap');
    }, []);

    // page geometry, in book units; the whole book is then scaled to fit the screen
    const spread = stage.w >= 760 && stage.w > stage.h * 0.95;
    const PW = spread ? 520 : 380;
    const PH = spread ? 740 : Math.round(Math.min(900, Math.max(600, PW * (stage.h - 24) / Math.max(200, stage.w - 24))));
    const PX = spread ? 50 : 28, PT = 54, PB = 58;
    const CW = PW - 2 * PX, CH = PH - PT - PB, FS = BOOK_FS[size] || 17;
    const bookW = spread ? PW * 2 : PW, bookH = PH;
    const fit = Math.max(0.2, Math.min((stage.w - 24) / (bookW + 28), (stage.h - 20) / (bookH + 24)));
    const [z, setZ] = useState(1);
    const zRef = useRef(1); zRef.current = z;
    const scale = fit * z;

    // measure pages and where each section starts
    const [lay, setLay] = useState({ pages: 1, sec: [] });
    useLayoutEffect(() => {
      const el = measureRef.current; if (!el) return;
      const run = () => setLay({
        pages: Math.max(1, Math.round((el.scrollWidth + 2 * PX) / PW)),
        sec: [...el.querySelectorAll('[data-i]')].map(n => Math.floor((n.offsetLeft + 2) / PW))
      });
      run(); if (document.fonts) document.fonts.ready.then(run);
    }, [chapter.id, PW, PH, FS]);
    const total = lay.pages, step = spread ? 2 : 1;
    const secNowRef = useRef(0);
    const norm = p => { p = Math.max(0, Math.min(total - 1, p)); return spread ? p - (p % 2) : p; };

    const posKey = 'bookpos:' + k + ':' + chapter.id;
    const readPos = () => { const v = store.get(posKey, 0); return v === 'end' ? 1e6 : v; };
    const [p, setP] = useState(readPos);
    const [turn, setTurn] = useState(null);
    useEffect(() => { setP(readPos()); setTurn(null); }, [chapter.id]);
    const page = norm(p);
    useEffect(() => { if (total > 1 || page === 0) store.set(posKey, page); }, [page, total, posKey]);

    // a new turn while one is animating finishes the current one at once, so quick presses never get dropped
    const here = () => turn ? turn.to : page;
    const turnTo = target => {
      const base = here(), busy = !!turn;
      if (target > total - 1 || (spread && target >= total)) { if (chapter.next) { store.set('bookpos:' + k + ':' + chapter.nextId, 0); chapter.next(); } return; }
      if (target < 0) { if (chapter.prev) { store.set('bookpos:' + k + ':' + chapter.prevId, 'end'); chapter.prev(); } return; }
      target = norm(target);
      if (target === base) { if (busy) { setTurn(null); setP(base); } return; }
      if (busy || calm() || Math.abs(target - base) > step) { setTurn(null); setP(target); return; }
      setTurn({ dir: target > base ? 1 : -1, from: base, to: target, go: false });
      requestAnimationFrame(() => requestAnimationFrame(() => setTurn(t => t && Object.assign({}, t, { go: true }))));
    };
    const finish = () => setTurn(t => { if (t) setP(t.to); return null; });
    useEffect(() => { if (!turn || !turn.go) return; const id = setTimeout(finish, 760); return () => clearTimeout(id); }, [turn && turn.go]);
    const next = () => turnTo(here() + step), prev = () => turnTo(here() - step);

    // zoom around a point (pinch centre, cursor, or the middle of the screen)
    const zoomAt = (nz, cx, cy) => {
      const st = stageRef.current; nz = Math.max(1, Math.min(4, nz));
      if (!st || Math.abs(nz - zRef.current) < 0.001) return;
      const r = st.getBoundingClientRect();
      if (cx == null) { cx = r.left + r.width / 2; cy = r.top + r.height / 2; }
      const ratio = nz / zRef.current, px = cx - r.left + st.scrollLeft, py = cy - r.top + st.scrollTop;
      ReactDOM.flushSync(() => setZ(nz));
      st.scrollLeft = px * ratio - (cx - r.left); st.scrollTop = py * ratio - (cy - r.top);
    };
    const close = () => onClose(secNowRef.current);

    // keyboard
    const keys = useRef(null);
    keys.current = e => {
      if (e.target.matches && e.target.matches('input[type="text"], textarea, select') || e.ctrlKey || e.metaKey || e.altKey) return;
      const kk = e.key;
      if (kk === 'ArrowRight' || kk === 'PageDown' || (kk === ' ' && !e.shiftKey)) next();
      else if (kk === 'ArrowLeft' || kk === 'PageUp' || (kk === ' ' && e.shiftKey)) prev();
      else if (kk === 'Home') turnTo(0);
      else if (kk === 'End') turnTo(total - 1);
      else if (kk === '+' || kk === '=') zoomAt(zRef.current + 0.25);
      else if (kk === '-') zoomAt(zRef.current - 0.25);
      else if (kk === '0') zoomAt(1);
      else if (kk === 'Escape') close();
      else return;
      e.preventDefault();
    };
    useEffect(() => { const f = e => keys.current(e); window.addEventListener('keydown', f); return () => window.removeEventListener('keydown', f); }, []);

    // wheel: Ctrl/pinch-wheel zooms; at fit, a deliberate wheel or trackpad swipe turns the page
    const wheelAcc = useRef({ v: 0, t: 0 });
    useEffect(() => {
      const st = stageRef.current; if (!st) return;
      const onWheel = e => {
        if (e.ctrlKey || e.metaKey) { e.preventDefault(); zoomAt(zRef.current * Math.exp(-e.deltaY * 0.0022), e.clientX, e.clientY); return; }
        if (zRef.current > 1.02) return;
        e.preventDefault();
        const a = wheelAcc.current, now = Date.now();
        if (now - a.t < 650) return;
        a.v += Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
        if (Math.abs(a.v) > 90) { a.t = now; const d = a.v; a.v = 0; keys.current({ key: d > 0 ? 'ArrowRight' : 'ArrowLeft', target: st, preventDefault() {} }); }
      };
      st.addEventListener('wheel', onWheel, { passive: false });
      return () => st.removeEventListener('wheel', onWheel);
    }, []);

    // touch and mouse: swipe or tap the page edge to turn, pinch or double-tap to zoom
    const ptr = useRef({ pts: new Map(), pinch: null, start: null, lastTap: 0 });
    const onDown = e => {
      const P = ptr.current; P.pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (P.pts.size === 2) { const [a, b] = [...P.pts.values()]; P.pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), z: zRef.current }; P.start = null; }
      else if (P.pts.size === 1) P.start = { x: e.clientX, y: e.clientY, t: Date.now(), type: e.pointerType };
    };
    const onMove = e => {
      const P = ptr.current; if (!P.pts.has(e.pointerId)) return;
      P.pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (P.pinch && P.pts.size === 2) { const [a, b] = [...P.pts.values()]; zoomAt(P.pinch.z * Math.hypot(a.x - b.x, a.y - b.y) / P.pinch.d, (a.x + b.x) / 2, (a.y + b.y) / 2); }
    };
    const onUp = e => {
      const P = ptr.current; P.pts.delete(e.pointerId);
      if (P.pts.size < 2) P.pinch = null;
      const s0 = P.start; P.start = null;
      if (!s0 || P.pts.size) return;
      const dx = e.clientX - s0.x, dy = e.clientY - s0.y, moved = Math.hypot(dx, dy);
      if (s0.type !== 'mouse' && zRef.current <= 1.02 && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) { dx < 0 ? next() : prev(); return; }
      if (moved > 8 || (window.getSelection && String(window.getSelection()).length)) return;
      const now = Date.now();
      if (s0.type !== 'mouse' && now - P.lastTap < 300) { P.lastTap = 0; zoomAt(zRef.current > 1.3 ? 1 : 2, e.clientX, e.clientY); return; }
      P.lastTap = now;
      if (zRef.current > 1.02) return;
      const book = stageRef.current && stageRef.current.querySelector('.bbook'); if (!book) return;
      const r = book.getBoundingClientRect(), x = (e.clientX - r.left) / r.width;
      if (x > 0.82) next(); else if (x < 0.18) prev();
    };

    const flow = i => ({ width: CW + 'px', height: CH + 'px', columnWidth: CW + 'px', columnGap: 2 * PX + 'px', fontSize: FS + 'px', transform: 'translateX(' + (-i * PW) + 'px)' });
    const pageEl = (i, side, key) => (i == null || i < 0 || i >= total)
      ? html`<div key=${key} className=${'bpage blank ' + side}></div>`
      : html`<div key=${key} className=${'bpage ' + side} aria-hidden=${key === 'leaf-f' || key === 'leaf-b' ? 'true' : null}>
          ${i > 0 && html`<div className="brun">${side === 'left' && spread ? c.name : (chapter.runTitle || chapter.title)}</div>`}
          <div className="bwin"><div className="bflow" style=${flow(i)}>${chapter.content}</div></div>
          <div className="bnum">${i + 1}</div>
        </div>`;

    let left = null, right = null, leaf = null;
    if (spread) {
      left = page; right = page + 1;
      if (turn && turn.dir > 0) { left = turn.from; right = turn.from + 3; leaf = { cls: 'fwd spread', f: [turn.from + 1, 'right'], b: [turn.from + 2, 'left'] }; }
      if (turn && turn.dir < 0) { left = turn.from - 2; right = turn.from + 1; leaf = { cls: 'back', f: [turn.from, 'left'], b: [turn.from - 1, 'right'] }; }
    } else {
      right = page;
      if (turn && turn.dir > 0) { right = turn.to; leaf = { cls: 'fwd', f: [turn.from, 'right'], b: [null, 'left'] }; }
      if (turn && turn.dir < 0) { right = turn.from; leaf = { cls: 'in', f: [turn.to, 'right'], b: [null, 'left'] }; }
    }
    const label = spread ? 'Pages ' + (page + 1) + (page + 2 <= total ? '–' + (page + 2) : '') + ' of ' + total : 'Page ' + (page + 1) + ' of ' + total;
    const shortLabel = spread ? label : (page + 1) + ' / ' + total;
    const atEnd = here() + step > total - 1, atStart = here() === 0;
    const lastVisible = page + (spread ? 1 : 0);
    let secNow = lay.sec.findIndex(pg => pg >= page && pg <= lastVisible);
    if (secNow < 0) secNow = lay.sec.reduce((best, pg, i) => pg <= page ? i : best, 0);
    secNowRef.current = secNow;

    return html`<div className="bookmode" role="dialog" aria-modal="true" aria-label=${'Book view: ' + chapter.title}>
      <header className="bbar">
        <button className="btn ghost" onClick=${close} aria-label="Close the book">✕<span className="hide-s"> Close</span></button>
        <div className="btitle"><span className="kicker">${chapter.kicker}</span><b>${chapter.title}</b></div>
        <select className="secpick bsel" id=${'booksec-' + k} aria-label="Go to a section" value=${secNow} onChange=${e => turnTo(lay.sec[+e.target.value] || 0)}>
          ${chapter.sections.map((t, i) => html`<option key=${i} value=${i}>${t}</option>`)}
        </select>
        <div className="bzoom" role="group" aria-label="Zoom">
          <button onClick=${() => zoomAt(zRef.current - 0.25)} disabled=${z <= 1} aria-label="Zoom out">−</button>
          <button className="zv" onClick=${() => zoomAt(1)} title="Fit the page (0)">${Math.round(z * 100)}%</button>
          <button onClick=${() => zoomAt(zRef.current + 0.25)} disabled=${z >= 4} aria-label="Zoom in">+</button>
        </div>
        <span className="sizes hide-s" role="group" aria-label="Text size">
          ${READ_SIZES.map(([id, lab, px]) => html`<button key=${id} aria-pressed=${String(size === id)} title=${lab} aria-label=${lab} onClick=${() => setSize(id)}><span style=${{ fontSize: px + 'px' }}>A</span></button>`)}
        </span>
      </header>

      <div className=${'bstage' + (z > 1.02 ? ' zoomed' : '')} ref=${stageRef} onPointerDown=${onDown} onPointerMove=${onMove} onPointerUp=${onUp} onPointerCancel=${onUp}>
        <div className="bsizer" style=${{ width: (bookW + 28) * scale + 'px', height: (bookH + 24) * scale + 'px' }}>
          <div className=${'bbook' + (spread ? ' spread' : ' single')} style=${{ width: bookW + 'px', height: bookH + 'px', left: 14 * scale + 'px', top: 12 * scale + 'px', transform: 'scale(' + scale + ')',
              '--pw': PW + 'px', '--ph': PH + 'px', '--px': PX + 'px', '--pt': PT + 'px', '--cw': CW + 'px', '--ch': CH + 'px' }}>
            <div className="bcover" aria-hidden="true"></div>
            ${spread && pageEl(left, 'left', 'L')}
            ${pageEl(right, 'right', 'R')}
            ${leaf && html`<div className=${'bleaf ' + leaf.cls + (turn.go ? ' go' : '')} onTransitionEnd=${e => { if (e.target === e.currentTarget) finish(); }}>
              <div className="bface front">${pageEl(leaf.f[0], leaf.f[1], 'leaf-f')}</div>
              <div className="bface back">${pageEl(leaf.b[0], leaf.b[1], 'leaf-b')}</div>
            </div>`}
            ${spread && html`<div className="bspine" aria-hidden="true"></div>`}
          </div>
        </div>
        <div className="bmeasure" aria-hidden="true"><div ref=${measureRef} className="bflow" style=${Object.assign(flow(0), { transform: 'none', position: 'relative' })}>${chapter.content}</div></div>
      </div>

      <footer className="bfoot">
        <button className="bturn" onClick=${prev} disabled=${atStart && !chapter.prev} aria-label=${atStart && chapter.prev ? 'Previous lecture' : 'Previous page'}>${atStart && chapter.prev ? '« Lecture' : '‹'}</button>
        <input type="range" id=${'bookpage-' + k} min="0" max=${Math.max(0, total - 1)} step=${step} value=${page} aria-label="Page" onInput=${e => turnTo(+e.target.value)} />
        <span className="bplabel" aria-label=${label}><span className="lf">${label}</span><span className="ls">${shortLabel}</span></span>
        <button className="bturn" onClick=${next} disabled=${atEnd && !chapter.next} aria-label=${atEnd && chapter.next ? 'Next lecture' : 'Next page'}>${atEnd && chapter.next ? 'Lecture »' : '›'}</button>
      </footer>
    </div>`;
  }

  /* ════════════ PROGRESS (weak spots) ════════════ */
  function Progress({ k, miss, setMiss, fixed, setFixed, read, known, best, go }) {
    const c = C[k];
    const stats = store.get('stats:' + k, {}), srs = store.get('srs:' + k, {}), t = today();
    const knownSet = new Set(known), missSet = new Set(miss);
    const rows = c.lectures.map(l => {
      const cardIds = l.cards.map((_, i) => l.n + '-' + i), qIds = l.quiz.map((_, i) => l.n + '-' + i);
      let r = 0, w = 0; qIds.forEach(id => { const v = stats[id]; if (v) { r += v[0]; w += v[1]; } });
      const att = r + w, acc = att ? r / att : null;
      const kn = cardIds.filter(id => knownSet.has(id)).length;
      const due = cardIds.filter(id => srs[id] && srs[id].due <= t).length;
      const isRead = read.includes(l.n), mistakes = qIds.filter(id => missSet.has(id)).length;
      const status = !(isRead || att || kn) ? 'new' : att >= 3 && acc < 0.6 ? 'weak' : isRead && att >= 3 && acc >= 0.85 ? 'strong' : 'going';
      return { l, cards: cardIds.length, kn, due, att, acc, isRead, mistakes, status };
    });
    const att = rows.reduce((a, r) => a + r.att, 0), right = rows.reduce((a, r) => a + (r.acc || 0) * r.att, 0);
    const di = dueInfo(k, cardsOf(k).length), bestMock = store.get('mock:' + k, null);
    const LABEL = { new: 'Not started', weak: 'Weak spot', going: 'In progress', strong: 'Strong' };
    // courses with animated diagrams also show how well the student predicts the next step
    const vz = c.lectures.some(l => l.notes.some(n => n.viz)) ? store.get('vzstat:' + k, [0, 0]) : null;

    const next = [];
    if (di.total) next.push({ t: 'Review ' + di.total + ' index card' + (di.total > 1 ? 's' : ''), d: (di.due ? di.due + ' due for review' : '') + (di.due && di.fresh ? ' and ' : '') + (di.fresh ? di.fresh + ' new for today' : '') + '. About ' + Math.max(1, Math.round(di.total * 0.25)) + ' min.',
      a: [['Start review', () => go({ mode: 'cards', cardsAuto: Date.now() })]] });
    const weak = rows.filter(r => r.status === 'weak').sort((a, b) => a.acc - b.acc)[0];
    if (weak) next.push({ t: 'Shore up lecture ' + weak.l.n + ': ' + weak.l.title, d: Math.round(weak.acc * 100) + '% correct over ' + weak.att + ' answers. Re-read the notes, then quiz it again.',
      a: [['Re-read notes', () => go({ mode: 'read', lec: weak.l.n })], ['Quiz this lecture', () => go({ mode: 'quiz', quizPreset: { lecs: [weak.l.n], t: Date.now() } })]] });
    if (miss.length) next.push({ t: 'Fix ' + miss.length + ' saved mistake' + (miss.length > 1 ? 's' : ''), d: 'Questions you got wrong before. Each one leaves the list when you answer it right.',
      a: [['Practise them', () => go({ mode: 'quiz', quizPreset: { ids: shuffle(miss.slice()), t: Date.now() } })]] });
    const untested = rows.find(r => r.isRead && !r.att);
    if (untested) next.push({ t: 'Test yourself on lecture ' + untested.l.n, d: 'You read it but haven\'t answered any of its ' + untested.l.quiz.length + ' questions yet.',
      a: [['Quiz this lecture', () => go({ mode: 'quiz', quizPreset: { lecs: [untested.l.n], t: Date.now() } })]] });
    const fresh = rows.find(r => r.status === 'new');
    if (fresh) next.push({ t: 'Start lecture ' + fresh.l.n + ': ' + fresh.l.title, d: 'Not opened yet. About ' + minutesFor(fresh.l) + ' min to read.', a: [['Read it', () => go({ mode: 'read', lec: fresh.l.n })]] });
    if (next.length < 3) next.push({ t: 'Sit a timed mock exam', d: 'Past-exam questions under time pressure, marked at the end.' + (bestMock != null ? ' Your best so far: ' + bestMock + '%.' : ''), a: [['Go to mock exam', () => go({ mode: 'quiz' })]] });

    return html`<div className="progress">
      <section className="pg-stats">
        <div><b>${read.length}<span className="of">/${c.lectures.length}</span></b><span>lectures read</span></div>
        <div><b>${known.length}<span className="of">/${cardsOf(k).length}</span></b><span>cards known</span></div>
        <div><b>${di.total}</b><span>cards to review today</span></div>
        <div><b>${att ? Math.round(right / att * 100) + '%' : '–'}</b><span>${att ? 'correct over ' + att + ' answers' : 'quiz accuracy'}</span></div>
        <div><b>${best == null ? '–' : best + '%'}</b><span>best quiz</span></div>
        <div><b>${bestMock == null ? '–' : bestMock + '%'}</b><span>best mock exam</span></div>
        ${vz && html`<div><b>${vz[1] ? Math.round(vz[0] / vz[1] * 100) + '%' : '–'}</b><span>${vz[1] ? 'diagram predictions right (' + vz[0] + ' of ' + vz[1] + ')' : 'diagram predictions'}</span></div>`}
      </section>

      <section className="paper pg-next">
        
        <p className="kicker">Study next</p>
        <ol>${next.slice(0, 3).map((x, i) => html`<li key=${i}>
          <span className="pg-n">${i + 1}</span>
          <div><h3>${x.t}</h3><p>${x.d}</p><div className="row">${x.a.map(([label, fn], j) => html`<button key=${j} className=${'btn' + (j === 0 ? ' solid' : '')} onClick=${fn}>${label}</button>`)}</div></div>
        </li>`)}</ol>
      </section>

      <section className="ledger pg-table">
        <table>
          <thead><tr><th>Lecture</th><th>Read</th><th>Cards known</th><th>Quiz accuracy</th><th>Mistakes</th><th>Status</th></tr></thead>
          <tbody>${rows.map(r => html`<tr key=${r.l.n} onClick=${() => go({ mode: 'read', lec: r.l.n })}>
            <td><span className="cname"><span className="lnum">L${r.l.n}</span><span className="lt">${r.l.title}</span></span></td>
            <td>${r.isRead ? html`<span style=${{ color: 'var(--ok)' }}>✓</span>` : html`<span className="muted">–</span>`}</td>
            <td><span className="meter" style=${{ '--w': Math.round(r.kn / Math.max(1, r.cards) * 100) + '%', '--sp': 'var(--c)' }}><b>${r.kn}/${r.cards}</b><i></i></span></td>
            <td>${r.att ? html`<span className="meter" style=${{ '--w': Math.round(r.acc * 100) + '%', '--sp': r.acc >= 0.6 ? 'var(--ok)' : 'var(--pen)' }}><b>${Math.round(r.acc * 100)}%</b><i></i></span><small className="muted"> ${r.att} ans.</small>` : html`<span className="muted">not tried</span>`}</td>
            <td>${r.mistakes ? html`<span style=${{ color: 'var(--pen)' }}>${r.mistakes}</span>` : html`<span className="muted">0</span>`}</td>
            <td><span className=${'status ' + r.status}>${LABEL[r.status]}</span></td>
          </tr>`)}</tbody>
        </table>
      </section>

      <${Mistakes} k=${k} miss=${miss} setMiss=${setMiss} fixed=${fixed} setFixed=${setFixed} go=${go} />
    </div>`;
  }

  /* ════════════ REVISION SHEET ════════════ */
  function RevisionSheet({ k, go, read, onSection }) {
    const c = C[k];
    const [cover, setCover] = usePersist('revcover', false);
    const [shown, setShown] = useState({});
    useEffect(() => { onSection && onSection(null); setShown({}); }, [k]);
    const reveal = id => cover && setShown(o => Object.assign({}, o, { [id]: !o[id] }));
    const hidden = id => cover && !shown[id];
    const data = useMemo(() => c.lectures.map(l => ({
      l,
      formulas: l.notes.filter(s => s.formula).flatMap(s => s.formula),
      exam: l.quiz.map((q, i) => Object.assign({ id: l.n + '-' + i }, q)).filter(isExam)
    })), [k]);
    const terms = data.reduce((a, d) => a + d.l.cards.length, 0), formulas = data.reduce((a, d) => a + d.formulas.length, 0), exam = data.reduce((a, d) => a + d.exam.length, 0);
    const coverProps = id => hidden(id) ? { className: 'covered', role: 'button', tabIndex: 0, 'aria-label': 'Show answer', onClick: () => reveal(id), onKeyDown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); reveal(id); } } } : { onClick: () => reveal(id) };
    const jump = n => { const el = document.getElementById('rev-' + n); if (el) el.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'start' }); };
    const [book, setBook] = usePersist('bookopen', false);
    const chapter = useMemo(() => !book ? null : ({ id: 'rev', kicker: 'Revision sheet', title: c.name, sections: c.lectures.map(l => 'Lecture ' + l.n + ' · ' + cleanTitle(l.title)), content: bookRevision(c), next: null, prev: null }), [k, book]);

    return html`<div className="read">
      <div className="readcol">
        <div className="readtools">
          <span className="rt-meta">${terms} terms · ${formulas} formula lines · ${exam} past-paper answers</span>
          <span className="grow"></span>
          <button className="tbtn" aria-pressed=${String(!!cover)} onClick=${() => { setCover(!cover); setShown({}); }}>${cover ? 'Show all answers' : 'Cover the answers'}</button>
          <button className="tbtn bookbtn" onClick=${() => setBook(true)}><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M3 5.5C5.5 4.5 9 4.5 12 6.5c3-2 6.5-2 9-1v13c-2.5-1-6-1-9 1-3-2-6.5-2-9-1z M12 6.5v13" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/></svg>Book view</button>
        </div>
        ${book && html`<${Book} k=${k} chapter=${chapter} onClose=${i => { setBook(false); requestAnimationFrame(() => jump(c.lectures[i] ? c.lectures[i].n : c.lectures[0].n)); }} />`}
        <article className="paper revsheet">
          
          <header className="page-head">
            <p className="kicker" style=${{ color: 'var(--c)' }}>Revision sheet · ${c.short}</p>
            <h2>The whole course on one page</h2>
            <p className="meta">${cover ? 'Answers are covered. Tap one to check yourself.' : 'Every key term, formula and past-paper answer, lecture by lecture.'}</p>
          </header>
          ${data.map(({ l, formulas, exam }) => html`<section key=${l.n} className="rev-lec" id=${'rev-' + l.n}>
            <h3><span className="sec">L${l.n}</span>${l.title}</h3>
            <dl className="terms">${l.cards.map((x, i) => { const id = 'c' + l.n + '-' + i; return html`<div key=${i} className="term"><dt><${Tx} t=${x[0]} /></dt><dd ...${coverProps(id)}><${Tx} t=${x[1]} /><${Ar} t=${arCard(k, l.n + '-' + i)} /></dd></div>`; })}</dl>
            ${formulas.length > 0 && html`<div className="formula"><${Tx} t=${formulas.join('\n')} /></div>`}
            ${exam.length > 0 && html`<div className="rev-exam"><p className="flabel">From past papers</p><ul>
              ${exam.map(q => html`<li key=${q.id}><${H} h=${q.q} /> <span className="arrow">→</span> <b ...${coverProps('q' + q.id)}><${H} h=${q.o[q.a][0]} /></b></li>`)}
            </ul></div>`}
          </section>`)}
        </article>
      </div>
      <aside className="outline" aria-label="Lectures on this sheet">
        <p className="kicker">On this sheet</p>
        <ol>${c.lectures.map(l => html`<li key=${l.n}><button onClick=${() => jump(l.n)}><span className="on-n">L${l.n}</span><span>${l.title}</span></button></li>`)}</ol>
      </aside>
    </div>`;
  }

  /* ════════════ MISTAKES ════════════ */
  function Mistakes({ k, miss, setMiss, fixed, setFixed, go }) {
    const items = miss.map(id => quizById(k).get(id)).filter(Boolean);
    const [confirm, setConfirm] = useState(false);
    return html`<article className="paper">
      
      <header className="misshead">
        <div>
          <p className="kicker">Saved from your quizzes</p>
          <h2>${items.length} to fix<span className="fixed-n"> · ${fixed.length} fixed</span></h2>
          <p className="muted small" style=${{ margin: '6px 0 0' }}>A question leaves this list, and counts as fixed, when you answer it correctly in a later quiz.</p>
        </div>
        ${items.length > 0 && html`<div className="row">
          <button className="btn solid" onClick=${() => go({ mode: 'quiz', quizPreset: { ids: shuffle(items.map(q => q.id)), t: Date.now() } })}>Practise all ${items.length}</button>
          ${confirm ? html`<span className="row small"><span>Clear the list?</span><button className="btn" onClick=${() => { setMiss([]); setFixed([]); setConfirm(false); }}>Yes, clear</button><button className="btn ghost" onClick=${() => setConfirm(false)}>Keep</button></span>`
                    : html`<button className="btn ghost" onClick=${() => setConfirm(true)}>Clear list</button>`}
        </div>`}
      </header>
      ${!items.length ? html`<div className="empty"><span className="pen">Clean sheet.</span>${fixed.length ? 'You fixed all ' + fixed.length + ' question' + (fixed.length > 1 ? 's' : '') + ' you got wrong. New mistakes will appear here.' : 'Questions you get wrong in a quiz will be collected here.'}</div>`
        : html`<div className="review" style=${{ marginTop: '6px' }}>${items.map(q => html`<div key=${q.id} className="rv">
            <div className="row" style=${{ alignItems: 'flex-start' }}>
              <div className="grow" style=${{ minWidth: 0 }}>
                <p className="qtop" style=${{ margin: '0 0 4px' }}><span className="tag lec">L${q.lec}</span><${Source} q=${q} /></p>
                <div className="q"><${H} h=${q.q} /></div>
                <p><span className="good">Answer: ${LET[q.a]}</span><${H} h=${q.o[q.a][0]} />. <span className="muted"><${H} h=${q.o[q.a][1]} /></span><${Ar} t=${arQ(k, q, q.a)} /></p>
              </div>
              <button className="btn ghost small" onClick=${() => go({ mode: 'quiz', quizPreset: { ids: [q.id], t: Date.now() } })}>Try again</button>
            </div>
          </div>`)}</div>`}
    </article>`;
  }

  /* ════════════ SEARCH ════════════ */
  let INDEX = new Map();                       // course id → its search entries; emptied when search closes
  function indexOf(k) {
    if (INDEX.has(k)) return INDEX.get(k);
    const out = [], c = C[k];
    c.lectures.forEach(l => {
      l.notes.forEach((s, i) => {
        const body = [].concat(s.pts || [], s.formula || [], (s.table || []).flat(), s.code || []).map(strip).join(' ');
        out.push({ k, kind: 'Notes', lec: l.n, title: strip(s.h), text: body, to: { view: 'course', course: k, mode: 'read', lec: l.n, anchor: 'sec-' + l.n + '-' + i } });
      });
      l.cards.forEach((x, i) => out.push({ k, kind: 'Card', lec: l.n, title: x[0], text: x[1], to: { view: 'course', course: k, mode: 'cards', lec: l.n, cardFocus: l.n + '-' + i } }));
      l.qa.forEach(x => out.push({ k, kind: 'Q&A', lec: l.n, title: x[0], text: x[1], to: { view: 'course', course: k, mode: 'ask', lec: l.n, askLec: l.n } }));
      l.quiz.forEach((x, i) => out.push({ k, kind: originOf(x) === 'extra' ? 'Extra question' : 'Quiz', lec: l.n, title: strip(x.q), text: x.o.map(o => strip(o[0])).join(' · '), to: { view: 'course', course: k, mode: 'quiz', lec: l.n, quizPreset: { ids: [l.n + '-' + i], t: 0 } } }));
      (l.extra || []).forEach((x, i) => out.push({ k, kind: 'Extra question', lec: l.n, title: strip(x.q), text: x.o.map(o => strip(o[0])).join(' · '), to: { view: 'course', course: k, mode: 'quiz', lec: l.n, quizPreset: { ids: ['x' + l.n + '-' + i], t: 0 } } }));
    });
    out.forEach(e => { e.low = (e.title + ' ' + e.text).toLowerCase(); });
    INDEX.set(k, out);
    return out;
  }
  const esc = s => s.replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  function highlight(s, terms) {
    // one pass over the plain text: a word like "mark" or "amp" must not match inside the tags and entities added here
    const ts = terms.filter(t => t.length > 1).sort((a, b) => b.length - a.length).map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    return ts.length ? s.split(new RegExp('(' + ts.join('|') + ')', 'ig')).map((x, i) => i % 2 ? '<mark>' + esc(x) + '</mark>' : esc(x)).join('') : esc(s);
  }
  function snippet(text, terms) {
    const low = text.toLowerCase();
    let at = -1; terms.some(t => (at = low.indexOf(t)) >= 0);
    if (at < 0) return text.slice(0, 160);
    const s = Math.max(0, at - 60);
    return (s ? '…' : '') + text.slice(s, s + 180);
  }
  function Search({ close, go }) {
    const [q, setQ] = useState('');
    const [sel, setSel] = useState(0);
    const inputRef = useRef(null);
    // courses download one by one; results come from the ones already here, and grow as the rest arrive
    const [loaded, setLoaded] = useState(() => ORDER.filter(([k]) => C[k]).length);
    const [failed, setFailed] = useState(false);
    const ready = loaded === ORDER.length;
    useEffect(() => { inputRef.current && inputRef.current.focus(); }, []);
    useEffect(() => {
      let live = true;
      ORDER.forEach(([k]) => { if (!C[k]) loadCourse(k).then(() => live && setLoaded(ORDER.filter(([x]) => C[x]).length), () => live && setFailed(true)); });
      // the index holds a lower-cased copy of every course; let it go when search closes (rebuilding it takes a few ms)
      return () => { live = false; INDEX = new Map(); };
    }, []);
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    const results = useMemo(() => {
      if (q.trim().length < 2 || !loaded) return [];
      const idx = ORDER.filter(([k]) => C[k]).flatMap(([k]) => indexOf(k));
      const hits = idx.filter(e => terms.every(t => e.low.includes(t)));
      const score = e => terms.reduce((a, t) => a + (e.title.toLowerCase().includes(t) ? 3 : 0), 0) + (e.kind === 'Notes' ? 1 : 0);
      return hits.sort((a, b) => score(b) - score(a)).slice(0, 40);
    }, [q, loaded]);
    const choose = r => { const to = Object.assign({}, r.to); if (to.quizPreset) to.quizPreset = Object.assign({}, to.quizPreset, { t: Date.now() }); go(to); window.scrollTo(0, 0); };
    const onKey = e => {
      if (e.key === 'Escape') { e.stopPropagation(); close(); }   // don't also close a quiz or book underneath
      else if (e.key === 'ArrowDown') { e.preventDefault(); setSel(s => Math.min(s + 1, results.length - 1)); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setSel(s => Math.max(s - 1, 0)); }
      else if (e.key === 'Enter' && results[sel]) choose(results[sel]);
    };
    return html`<div className="scrim" onMouseDown=${e => { if (e.target === e.currentTarget) close(); }}>
      <div className="palette" role="dialog" aria-label="Search all courses">
        <div className="sin">${Icon.search}
          <input id="search-input" ref=${inputRef} value=${q} placeholder="Search notes, cards, Q&A and quiz questions…" onInput=${e => { setQ(e.target.value); setSel(0); }} onKeyDown=${onKey} autoComplete="off" />
          <kbd>Esc</kbd>
        </div>
        <div className="results">
          ${failed && html`<p className="small" style=${{ padding: '8px 18px', color: 'var(--pen)' }}>Some courses didn't load, so their results are missing. Check your connection and reopen search.</p>`}
          ${!ready && !failed && html`<p className="muted small" style=${{ padding: '8px 18px' }}>${loaded ? 'Searching ' + loaded + ' of ' + ORDER.length + ' courses, the rest are still loading…' : 'Loading the courses for search…'}</p>`}
          ${!loaded ? null
            : q.trim().length < 2 ? html`<p className="muted small" style=${{ padding: '8px 18px' }}>Try ${LEVEL.id === 'l1s2' ? '"primary key", "constructor", "flip-flop", "Bayes" or "Laplace"' : LEVEL.id === 'l1' ? '"two’s complement", "for loop", "chain rule", "Coulomb" or "planning"' : LEVEL.id === 'l2s2' ? '"Dijkstra", "cache memory", "Bresenham", "intent" or "bisection"' : LEVEL.id === 'l2' ? '"simplex", "linked list", "DFD", "MOV" or "flexbox"' : '"Belady", "FIRST set", "wireframe", "Nyquist" or "cyclomatic"'}.</p>`
            : !results.length ? html`<p className="muted small" style=${{ padding: '8px 18px' }}>${ready ? 'Nothing matches "' + q + '". Try a shorter word.' : 'Nothing yet for "' + q + '".'}</p>`
            : results.map((r, i) => html`<button key=${i} className=${'res sp-' + r.k + (i === sel ? ' on' : '')} onMouseEnter=${() => setSel(i)} onClick=${() => choose(r)}>
                <span className="chipdot"></span>
                <span style=${{ minWidth: 0 }}>
                  <span className="rm">${C[r.k].short} · L${r.lec} · ${r.kind}</span>
                  <span className="rt" style=${{ display: 'block' }} dangerouslySetInnerHTML=${{ __html: highlight(r.title, terms) }}></span>
                  <span className="rs" dangerouslySetInnerHTML=${{ __html: highlight(snippet(r.text, terms), terms) }}></span>
                </span>
              </button>`)}
        </div>
        <div className="shint"><span><kbd>↑</kbd> <kbd>↓</kbd> move</span><span><kbd>Enter</kbd> open</span><span>${results.length ? results.length + (results.length === 40 ? '+' : '') + ' results' : ''}</span></div>
      </div>
    </div>`;
  }

  /* ── boot ── */
  const root = ReactDOM.createRoot(document.getElementById('root'));
  if (!ORDER.length) { document.getElementById('root').innerHTML = '<p class="boot">The course files did not load. Refresh the page to try again.</p>'; return; }
  root.render(html`<${App} />`);
  const rootEl = document.getElementById('root');
  let hlQueued = false;
  // code blocks are highlighted when they appear; only added elements can hold a new <pre> (an animation updating text adds none)
  new MutationObserver(recs => {
    if (hlQueued || !recs.some(r => [...r.addedNodes].some(n => n.nodeType === 1))) return;
    hlQueued = true; requestAnimationFrame(() => { hlQueued = false; highlightPres(rootEl); });
  }).observe(rootEl, { childList: true, subtree: true });
  // the built site (dist.mjs sets DATA_V) keeps its files in a service worker: instant repeat visits, and studied courses open offline
  if (window.DATA_V && 'serviceWorker' in navigator && window.isSecureContext) {
    const reg = () => navigator.serviceWorker.register('sw.js').catch(() => {});
    if (document.readyState === 'complete') setTimeout(reg, 3000); else window.addEventListener('load', () => setTimeout(reg, 3000));
  }
}
