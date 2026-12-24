// Builds the files the page loads from the editable course sources (compiler.js, os.js, ...).
//   data/<id>.js   one course, minified, wrapped in JSON.parse (faster to parse than an object literal)
//   manifest.js    names and counts for the shelf, so the home page loads without any course data
// Run: node build.mjs
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs';
import vm from 'node:vm';
import { createHash } from 'node:crypto';
import { texAll, texSource as texOnly, callSource, callAll } from './math.mjs';
// LENIENT=1 (a build while chapters are still being written): a broken chapter only warns
const texSource = s => { try { return callSource(texOnly(s)); } catch (e) { if (!process.env.LENIENT) throw e; console.error('DRAFT WITH A TeX ERROR: ' + e.message.slice(0, 160)); return s; } };

// Level 3, Level 2, then Level 1
const SOURCES = ['compiler', 'os', 'multimedia', 'qa', 'hci', 'fp', 'ms', 'dm', 'or', 'ds', 'web', 'micro', 'sa', 'ics', 'cp', 'calc', 'phy', 'is', 'ba', 'hr', 'oop', 'db', 'logic', 'stat', 'la', 'eng', 'algo', 'arch', 'cg', 'mob', 'num', 'se'].filter(f => existsSync(`${f}.js`));
const ctx = {};
ctx.window = ctx; // the sources use window as the global object, like a browser
vm.createContext(ctx);
for (const f of SOURCES) vm.runInContext(readFileSync(`${f}.js`, 'utf8'), ctx, { filename: `${f}.js` });
const COURSES = ctx.window.COURSES;
// extra/<id>.js: practice questions written for the site (not the professor's), merged into each lecture as lecture.extra
for (const id of Object.keys(COURSES)) {
  const f = `extra/${id}.js`;
  if (existsSync(f)) vm.runInContext(readFileSync(f, 'utf8'), ctx, { filename: f });
}
const EXTRA = ctx.window.EXTRA || {};
// papers/<id>.js: more solved past papers, plus their questions filed under the matching lectures (professor's questions)
for (const id of Object.keys(COURSES)) {
  const f = `papers/${id}.js`;
  if (existsSync(f)) vm.runInContext(readFileSync(f, 'utf8'), ctx, { filename: f });
}
const PAPERS = ctx.window.PAPERS || {};
for (const [id, c] of Object.entries(COURSES)) {
  const P = PAPERS[id]; if (!P) continue;
  if (P.exams) c.exams = c.exams.concat(P.exams);
  for (const l of c.lectures) if (P.quiz && P.quiz[l.n]) l.quiz = l.quiz.concat(P.quiz[l.n]);
}
// summary/<id>.js: questions from student-made summaries, answers checked against the lectures (src starts "Student summary")
for (const id of Object.keys(COURSES)) {
  const f = `summary/${id}.js`;
  if (existsSync(f)) vm.runInContext(readFileSync(f, 'utf8'), ctx, { filename: f });
}
const SUMMARY = ctx.window.SUMMARY || {};
for (const [id, c] of Object.entries(COURSES)) {
  const S = SUMMARY[id]; if (!S) continue;
  for (const l of c.lectures) {
    if (S.quiz && S.quiz[l.n]) l.quiz = l.quiz.concat(S.quiz[l.n]);
    if (S.qa && S.qa[l.n]) l.qa = l.qa.concat(S.qa[l.n]);
  }
}
// book/<id>.js: the course book's own questions, solved (papers with kind 'book', one per unit, and quiz questions with src "Book · Unit n")
for (const id of Object.keys(COURSES)) {
  const f = `book/${id}.js`;
  if (existsSync(f)) vm.runInContext(readFileSync(f, 'utf8'), ctx, { filename: f });
}
for (const [id, B] of Object.entries(ctx.window.BOOK || {})) {
  COURSES[id].exams = COURSES[id].exams.concat(B.exams);
  for (const l of COURSES[id].lectures) if (B.quiz[l.n]) l.quiz = l.quiz.concat(B.quiz[l.n]);
}
for (const [id, c] of Object.entries(COURSES)) for (const l of c.lectures) l.extra = (EXTRA[id] && EXTRA[id][l.n]) || [];
// midterm/<id>.js: the midterm scope (which lectures) and an exam-focused summary, English in the course, Arabic in AR
for (const id of Object.keys(COURSES)) {
  const f = `midterm/${id}.js`;
  if (existsSync(f)) vm.runInContext(readFileSync(f, 'utf8'), ctx, { filename: f });
}
const MIDTERM = ctx.window.MIDTERM || {};
for (const [id, c] of Object.entries(COURSES)) {
  const M = MIDTERM[id]; if (!M) continue;
  c.midterm = { lecs: M.lecs, scope: M.scope, sections: M.sections.map(s => ({ lec: s.lec, h: s.h, pts: s.pts.map(p => p[0]) })) };
}
// final/<id>.js: the final-exam revision (every lecture), same shape as the midterm file
for (const id of Object.keys(COURSES)) {
  const f = `final/${id}.js`;
  if (existsSync(f)) vm.runInContext(readFileSync(f, 'utf8'), ctx, { filename: f });
}
const FINAL = ctx.window.FINAL || {};
for (const [id, c] of Object.entries(COURSES)) {
  const F = FINAL[id]; if (!F) continue;
  c.final = { lecs: F.lecs, scope: F.scope, sections: F.sections.map(s => ({ lec: s.lec, h: s.h, pts: s.pts.map(p => p[0]) })) };
}
for (const [id, c] of Object.entries(COURSES)) texAll(c, id); // TeX in the notes and questions becomes MathML
// where a quiz question came from: the professor (exam, sheet, lecture example), a student summary, or the site itself
const originOf = q => !q.src ? 'extra' : /^(exam|midterm)\b/i.test(q.src) ? 'exam' : /sheet|revision/i.test(q.src) ? 'sheet' : /^lecture\b/i.test(q.src) ? 'lecture' : /summary/i.test(q.src) ? 'summary' : /^book\b/i.test(q.src) ? 'book' : 'extra';

mkdirSync('data', { recursive: true });
const manifest = {};
for (const [id, c] of Object.entries(COURSES)) {
  for (const h of (c.focus && c.focus.hot || { items: [] }).items) for (const [n, i] of h.at) if (!c.lectures.some(l => l.n === n && l.notes[i])) throw new Error(`focus of ${id}: "${h.t}" points at no section ${n}/${i}`);
  const json = JSON.stringify(c);
  writeFileSync(`data/${id}.js`, `(window.COURSES=window.COURSES||{})[${JSON.stringify(id)}]=JSON.parse(${JSON.stringify(json)});\n`);
  manifest[id] = {
    name: c.name, rtl: c.rtl, short: c.short, code: c.code, by: c.by,
    lectures: c.lectures.map(l => ({ n: l.n, title: l.title })),
    cards: c.lectures.reduce((a, l) => a + l.cards.length, 0),
    quiz: c.lectures.reduce((a, l) => a + l.quiz.length + l.extra.length, 0),
    prof: c.lectures.reduce((a, l) => a + l.quiz.filter(q => ['exam', 'sheet', 'lecture'].includes(originOf(q))).length, 0),
    extra: c.lectures.reduce((a, l) => a + l.quiz.filter(q => originOf(q) === 'extra').length + l.extra.length, 0),
    exams: c.exams.filter(e => e.kind !== 'book').length,
    book: c.exams.filter(e => e.kind === 'book').length || undefined, // units of the course book, solved (JSON drops it when there are none)
    qa: c.lectures.reduce((a, l) => a + l.qa.length, 0),
    examQs: c.lectures.reduce((a, l) => a + l.quiz.filter(q => q.src && /^(exam|midterm)\b/i.test(q.src)).length, 0),
    focus: c.focus   // exam focus (essay chapters, topics called important); undefined for most courses, so JSON drops it
  };
  for (const [key, R, SRC] of [['mid', c.midterm, MIDTERM], ['fin', c.final, FINAL]]) {
    if (!R) continue;
    const ls = c.lectures.filter(l => R.lecs.includes(l.n));
    const prof = ls.reduce((a, l) => a + l.quiz.filter(q => ['exam', 'sheet', 'lecture'].includes(originOf(q))).length, 0);
    const all = ls.reduce((a, l) => a + l.quiz.length + l.extra.length, 0);
    manifest[id][key] = { lecs: R.lecs, scope: R.scope, scope_ar: SRC[id].scope_ar, prof, mine: all - prof, figs: ls.reduce((a, l) => a + l.notes.reduce((b, n) => b + [].concat(n.fig || []).length + [].concat(n.viz || []).length, 0), 0), pts: R.sections.reduce((a, s) => a + s.pts.length, 0) };
  }
  console.log(`data/${id}.js`.padEnd(20), (json.length / 1024).toFixed(0).padStart(5), 'KB');
}
// the home page's exam question: up to 16 past-paper questions per course, spread over its lectures, one small file per level
const L1 = ['ics', 'cp', 'calc', 'phy', 'is', 'ba', 'hr'], L2 = ['dm', 'or', 'ds', 'web', 'micro', 'sa'], L1S2 = ['oop', 'db', 'logic', 'stat', 'la', 'eng'], L2S2 = ['algo', 'arch', 'cg', 'mob', 'num', 'se'], ASK = { l1: {}, l1s2: {}, l2: {}, l2s2: {}, l3: {} };
const LEANS = /\b(above|below|following (code|figure|table|program|diagram)|previous question|shown|given (figure|table|diagram))\b/i;
function askPick(id, ar) {
  const seen = new Set(), all = COURSES[id].lectures.flatMap(l => l.quiz.map((q, i) => ({ id: l.n + '-' + i, n: l.n, q: q.q, o: q.o, a: q.a, src: q.src, ar: ar && ar.lectures[l.n] && ar.lectures[l.n].quiz && ar.lectures[l.n].quiz[i] })))
    .filter(q => {
      const text = q.q + q.o.map(o => o[0]).join(''), key = q.q.replace(/<[^>]+>|\W/g, '').toLowerCase();
      if (!/^(exam|midterm)\b/i.test(q.src || '') || /<(pre|table|img|svg)/.test(text) || LEANS.test(q.q) || text.length > 300 || q.o.some(o => !o[1] || o[0].length > 90) || seen.has(key)) return false;
      seen.add(key); return true;
    });
  const n = Math.min(16, all.length);
  return Array.from({ length: n }, (_, i) => all[Math.floor(i * all.length / n)]);
}
for (const id of Object.keys(COURSES)) {
  const f = `ar/${id}.js`;
  if (!existsSync(f)) continue;
  const actx = {}; actx.window = actx; vm.createContext(actx);
  vm.runInContext(readFileSync(f, 'utf8'), actx, { filename: f });
  const M = MIDTERM[id];
  if (M) actx.window.AR[id].midterm = M.sections.map(s => ({ h: s.ar_h, pts: s.pts.map(p => p[1]) }));
  const F = FINAL[id];
  if (F) actx.window.AR[id].final = F.sections.map(s => ({ h: s.ar_h, pts: s.pts.map(p => p[1]) }));
  texAll(actx.window.AR[id], 'ar.' + id); callAll(actx.window.AR[id]);
  ASK[L1.includes(id) ? 'l1' : L1S2.includes(id) ? 'l1s2' : L2.includes(id) ? 'l2' : L2S2.includes(id) ? 'l2s2' : 'l3'][id] = askPick(id, actx.window.AR[id]);
  const json = JSON.stringify(actx.window.AR[id]);
  writeFileSync(`data/ar-${id}.js`, `(window.AR=window.AR||{})[${JSON.stringify(id)}]=JSON.parse(${JSON.stringify(json)});\n`);
  manifest[id].ar = true;
  console.log(`data/ar-${id}.js`.padEnd(20), (json.length / 1024).toFixed(0).padStart(5), 'KB');
}
for (const [lv, qs] of Object.entries(ASK)) { const json = JSON.stringify(qs); writeFileSync(`data/ask-${lv}.js`, `(window.ASK=window.ASK||{}).${lv}=JSON.parse(${JSON.stringify(json)});\n`); console.log(`data/ask-${lv}.js`.padEnd(20), (json.length / 1024).toFixed(0).padStart(5), 'KB'); }
// the diagram engine is served from data/ so it gets the same content-hash URL and year-long caching as the course files
for (const f of ['figs-qa.js', 'figs-mm.js', 'figs-os.js', 'figs-cc.js', 'figs-fp.js', 'figs-hc.js', 'figs-ms.js', 'figs-dm.js', 'figs-or.js', 'figs-ds.js', 'figs-wb.js', 'figs-mp.js', 'figs-sa.js', 'figs-ic.js', 'figs-cp.js', 'figs-ca.js', 'figs-ph.js', 'figs-is.js', 'figs-ba.js', 'figs-hr.js', 'figs-db.js', 'figs-en.js', 'figs-la.js', 'figs-lo.js', 'figs-oo.js', 'figs-st.js', 'figs-al.js', 'figs-ac.js', 'figs-cg.js', 'figs-mo.js', 'figs-nu.js', 'figs-se.js']) if (existsSync(f)) { writeFileSync('data/' + f, texSource(readFileSync(f, 'utf8'))); console.log(('data/' + f).padEnd(20), (readFileSync(f).length / 1024).toFixed(0).padStart(5), 'KB'); }
if (existsSync('figs.js')) { writeFileSync('data/figs.js', readFileSync('figs.js')); console.log('data/figs.js'.padEnd(20), (readFileSync('figs.js').length / 1024).toFixed(0).padStart(5), 'KB'); }
if (existsSync('viz.js')) { writeFileSync('data/viz.js', readFileSync('viz.js')); console.log('data/viz.js'.padEnd(20), (readFileSync('viz.js').length / 1024).toFixed(0).padStart(5), 'KB'); }
// Head First chapters: hf.js is the book, hf-<course>.js holds a course's chapters; its header comment lists them ("// lectures: [1, 2]")
if (existsSync('hf.js')) { writeFileSync('data/hf.js', readFileSync('hf.js')); console.log('data/hf.js'.padEnd(20), (readFileSync('hf.js').length / 1024).toFixed(0).padStart(5), 'KB'); }
for (const id of Object.keys(COURSES)) {
  // a chapter can also live in its own file, hf-<course>-<n>.js, loaded only when that chapter is opened (listed in manifest hfx)
  const own = readdirSync('.').map(x => new RegExp('^hf-' + id + '-(\\d+)\\.js$').exec(x)).filter(Boolean).map(x => +x[1]).sort((a, b) => a - b);
  // the course's Head First final revision (every lecture), hf-<course>-final.js, chapter key 'final'
  const fin = existsSync(`hf-${id}-final.js`);
  if (fin) { const src = texSource(readFileSync(`hf-${id}-final.js`, 'utf8')); writeFileSync(`data/hf-${id}-final.js`, src); console.log(`data/hf-${id}-final.js`.padEnd(20), (src.length / 1024).toFixed(0).padStart(5), 'KB'); }
  const f = `hf-${id}.js`; if (!existsSync(f) && !own.length) { if (fin) Object.assign(manifest[id], { hf: [], hfx: ['final'], hfin: true }); continue; }
  let hf = [];
  if (existsSync(f)) {
    const src = texSource(readFileSync(f, 'utf8')), m = /^\/\/ lectures: \[([\d,\s]*)\]/m.exec(src);
    if (!m) throw new Error(f + ' needs a "// lectures: [n, ...]" line');
    hf = m[1].split(',').map(x => +x.trim()).filter(Boolean);
    writeFileSync('data/' + f, src); console.log(('data/' + f).padEnd(20), (src.length / 1024).toFixed(0).padStart(5), 'KB');
  }
  for (const n of own) { const g = `hf-${id}-${n}.js`, src = texSource(readFileSync(g, 'utf8')); writeFileSync('data/' + g, src); console.log(('data/' + g).padEnd(20), (src.length / 1024).toFixed(0).padStart(5), 'KB'); }
  manifest[id].hf = [...new Set(hf.concat(own))].sort((a, b) => a - b);
  if (own.length || fin) manifest[id].hfx = own.concat(fin ? ['final'] : []);
  if (fin) manifest[id].hfin = true;
}
// lecture videos (hosted on Cloudflare R2, not in the repo): videos.json lists them per course; each gets its full URL here
// { file, title, ar, lecs: [lecture numbers], min, hf?: [chapter, firstPage, lastPage] or [chapter] for the whole chapter, or a list of those,
//   added?: 'YYYY-MM-DD' (the home page features the course with the newest date, so give it to every new video),
//   kind?: 'review', 'essay' or 'exam' (final exam review / essays / problems, listed first in that order) or 'assign' (solved assignments, after those),
//   ann?: { en, ar, jump: [[startSeconds, name]] } (announced on top of the home page until it is watched), chapters?: [[startSeconds, en, ar, lecture?]] }
// its thumbnail is public/vid/<file name>.webp (2:1, a frame of the video's title card); without one the page shows the title
const posterOf = f => { const p = 'vid/' + f.replace(/\.mp4$/, '.webp'); return existsSync('public/' + p) ? { poster: p + '?v=' + createHash('sha256').update(readFileSync('public/' + p)).digest('hex').slice(0, 8) } : null; };
if (existsSync('videos.json')) {
  const V = JSON.parse(readFileSync('videos.json', 'utf8'));
  for (const [id, list] of Object.entries(V.courses)) {
    if (!manifest[id]) throw new Error('videos.json: no course ' + id);
    for (const h of (manifest[id].focus && manifest[id].focus.hot || { items: [] }).items) if (h.vid && !list.some(v => v.file === h.vid[0] && (v.chapters || []).some(c => c[0] === h.vid[1]))) throw new Error(`focus of ${id}: "${h.t}" points at no video part`);
    manifest[id].videos = list.map(v => Object.assign({ src: V.base + encodeURIComponent(v.file) }, posterOf(v.file), v, v.hf && { hf: Array.isArray(v.hf[0]) ? v.hf : [v.hf] })); // the page always gets a list
  }
}
writeFileSync('manifest.js', `window.MANIFEST=${JSON.stringify(manifest)};\n`);
console.log('manifest.js'.padEnd(20), (JSON.stringify(manifest).length / 1024).toFixed(1).padStart(5), 'KB');

// every generated script must parse, otherwise the page would lose a whole course
{ const vm = await import('node:vm'); for (const f of readdirSync('data').filter(x => x.endsWith('.js'))) { try { new vm.Script(readFileSync('data/' + f, 'utf8'), { filename: 'data/' + f }); } catch (e) { console.error('DOES NOT PARSE: data/' + f + ' ' + e.message); if (!process.env.LENIENT) process.exitCode = 1; } } }
