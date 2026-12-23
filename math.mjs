// Maths for the course files. Writers type TeX; this turns it into MathML at build time, so the page needs no maths library.
//   course data (notes, cards, quiz, papers, Arabic):  \( inline \)   \[ on its own line \]
//   hf-*.js and figs-*.js:                             tex`inline`    texd`on its own line`   (replaced by a plain string)
// CLI: node math.mjs in.js out.js   (used to test a chapter or a visuals file before the build)
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import temml from './vendor/temml/temml.mjs';

const cache = new Map();
// Browsers never break a line inside <math>, so a long "a = b = c" would run off a phone. It is cut at its top-level relations (and, when a
// part is still long, at + - \times) into several <math> in one left-to-right span: the line can break between them, nothing else changes.
const LONG = 24, PART = 27, cut = t => {
  const out = []; let d = 0, prev = '', m; const re = /\\(?:[A-Za-z]+|.)|[\s\S]/g;
  while ((m = re.exec(t))) { const k = m[0];
    if (/^\s$/.test(k)) continue;
    if (/^(\{|\(|\\left|\\begin)$/.test(k)) d++; else if (/^(\}|\)|\\right|\\end)$/.test(k)) d = Math.max(0, d - 1);
    else if (d === 0 && m.index > 0 && prev) {
      if (/^(=|\\approx|\\Rightarrow|\\implies|\\Longrightarrow)$/.test(k) && !/^(\\not|:|=|<|>|[\^_])$/.test(prev)) out.push([m.index, 0]);
      else if (/^(\+|-|\\times|\\pm|\\cdot)$/.test(k) && !/^(=|\\approx|[<>+\-,^_|[]|\\(times|cdot|pm|le|ge|to|Rightarrow|implies|quad|qquad|ne|leq|geq|frac|in))$/.test(prev)) out.push([m.index, 1]);
      else if (/^\\q?quad$/.test(k)) out.push([m.index, 0]); }
    prev = k; }
  return out; };
const len = m => m.replace(/<[^>]+>/g, '').length;
function pieces(t, render) {
  const c = cut(t), at = l => { const r = []; let a = 0; for (const [i, lv] of c) if (lv <= l) { r.push(t.slice(a, i)); a = i; } r.push(t.slice(a)); return r; };
  const out = []; let pos = 0;
  for (const p of at(0)) { const inner = c.filter(([i, lv]) => lv === 1 && i > pos && i < pos + p.length).map(([i]) => i - pos); pos += p.length;
    if (!inner.length || len(render(p)) <= PART) { out.push(p); continue; }
    let a = 0, last = 0; for (const i of [...inner, p.length]) { if (last > a && len(render(p.slice(a, i))) > PART) { out.push(p.slice(a, last)); a = last; } last = i; } out.push(p.slice(a)); }
  return out.filter(x => x.trim()); }
export function tex(src, display) {
  const key = (display ? 'd' : 'i') + src;
  if (!cache.has(key)) {
    let m;
    // data strings are HTML, so < may be typed as &lt;
    const t = src.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').trim();
    try { m = temml.renderToString(t, { displayMode: !!display, throwOnError: true, annotate: false }); }
    catch (e) { throw new Error(`TeX error in "${src}": ${e.message}`); }
    if (/temml-error|<merror/.test(m)) throw new Error(`TeX error in "${src}"`);
    if (len(m) >= LONG && !/\\begin/.test(t)) {
      const st = display || /^\\displaystyle/.test(t) ? '\\displaystyle ' : '', one = x => temml.renderToString(st + (/^\s*(=|\+|-|\\(approx|Rightarrow|implies|Longrightarrow|times|pm|cdot)\b)/.test(x) ? '{}' : '') + x, { throwOnError: true, annotate: false });
      let ps = null; try { ps = pieces(t, one); if (ps.length > 1) { const r = ps.map(one); if (!/temml-error|<merror/.test(r.join(''))) m = `<span class="mw${display ? ' mw-d' : ''}">${r.join(' ')}</span>`; } } catch (e) { /* cannot be cut safely: keep it whole */ }
    }
    cache.set(key, m);
  }
  return cache.get(key);
}
export const texify = s => s.includes('\\(') || s.includes('\\[')
  ? s.replace(/\\\[([\s\S]+?)\\\]/g, (_, x) => tex(x, true)).replace(/\\\(([\s\S]+?)\\\)/g, (_, x) => tex(x, false)) : s;
// every string of a course, in place
export function texAll(v, at = '') {
  if (typeof v === 'string') { try { return texify(v); } catch (e) { throw new Error(at + ': ' + e.message); } }
  if (Array.isArray(v)) { for (let i = 0; i < v.length; i++) v[i] = texAll(v[i], at + '.' + i); return v; }
  if (v && typeof v === 'object') { for (const k of Object.keys(v)) v[k] = texAll(v[k], at + '.' + k); return v; }
  return v;
}
// tex`..` / texd`..` in a source file become string literals (backslashes are typed once, as in String.raw)
export const texSource = src => src.replace(/\btex(d?)`([^`]*)`/g, (_, d, x) => {
  if (x.includes('${')) throw new Error('tex`' + x + '`: no ${} inside tex, build runs before the page');
  return JSON.stringify(tex(x, !!d));
});
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) writeFileSync(process.argv[3], texSource(readFileSync(process.argv[2], 'utf8')));
