// Builds dist/, the standalone site for static hosting (Vercel).
// index.html is written for claude.ai, which wraps it in a document skeleton; here we add that skeleton ourselves.
// Run after build.mjs: node build.mjs && node dist.mjs
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';

const SITE = 'https://study-deck-five.vercel.app';
const TITLE = 'Study Deck · Level 1, 2 & 3 CS';
const DESC = '3 years of Computer Science in one place: 32 courses with video lessons in Egyptian Arabic, notes, flashcards, 11,800+ quiz questions with every choice explained, and 229 solved past papers.';

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist');
const hash = buf => createHash('sha256').update(buf).digest('hex').slice(0, 8);
// every script URL carries a hash of its content, so vercel.json can let browsers keep them for a year:
// a returning visitor downloads only index.html, and a changed file gets a new URL
const ver = f => f + '?v=' + hash(readFileSync(f));
const dataV = Object.fromEntries(readdirSync('data').filter(f => f.endsWith('.js')).map(f => [f.slice(0, -3), hash(readFileSync('data/' + f))]));
// React and htm are served from this site (vendor/, the same versions as the CDN): no extra DNS and TLS handshakes before the first render.
// app.js still falls back to the CDN mirrors if these ever fail.
const VENDOR = {
  'https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js': 'vendor/react-18.3.1.production.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js': 'vendor/react-dom-18.3.1.production.min.js',
  'https://cdn.jsdelivr.net/npm/htm@3.1.1/dist/htm.umd.js': 'vendor/htm-3.1.1.umd.js'
};
let page = readFileSync('index.html', 'utf8');
for (const [cdn, local] of Object.entries(VENDOR)) {
  if (!page.includes(`src="${cdn}"`)) throw new Error('index.html no longer loads ' + cdn + '; update VENDOR in dist.mjs');
  page = page.replace(`src="${cdn}"`, `src="${local}"`);
}
// Fonts are served from this site too (vendor/fonts, the same Google Fonts files): no trip to fonts.googleapis.com for the CSS and then
// fonts.gstatic.com for the files. The @font-face rules are inlined, and the main text face is preloaded so it arrives with the scripts.
// unicode-range means each page downloads only the subsets it uses; the Arabic face loads only when Arabic is turned on (app.js arFont).
const GOOGLE_FONTS = /<link rel="preconnect" href="https:\/\/fonts\.(googleapis|gstatic)\.com"( crossorigin)?>\n|<!-- fonts load[^\n]*-->\n|<script>\(function\(\)\{var l=document\.createElement\("link"\);[^\n]*fonts\.googleapis[^\n]*<\/script>\n|<noscript><link rel="stylesheet" href="https:\/\/fonts\.googleapis[^\n]*<\/noscript>\n/g;
if ((page.match(GOOGLE_FONTS) || []).length !== 5) throw new Error('index.html font loading changed; update GOOGLE_FONTS in dist.mjs');
const fontCss = readFileSync('vendor/fonts/main.css', 'utf8').replaceAll('__BASE__', 'vendor/fonts/').trim();
// the Arabic and Book-view faces load only when needed, so their rules go to app.js as text (window.FONT_CSS), not into the page
const lazyFont = f => readFileSync('vendor/fonts/' + f, 'utf8').replaceAll('url(', 'url(vendor/fonts/').replace(/\n+/g, '');
const FONT_CSS = { ar: lazyFont('ar.css'), book: lazyFont('book.css'), hf: lazyFont('hf.css') };
// the backup copies on the CDNs must be byte for byte the files in vendor/
const sri = f => 'sha384-' + createHash('sha384').update(readFileSync('vendor/' + f)).digest('base64');
const SRI = { React: sri('react.production.min.js'), ReactDOM: sri('react-dom.production.min.js'), htm: sri('htm.umd.js') };
// someone who comes back to a course: its file starts downloading with the page, before React and app.js have run
const EARLY = `try{var n=JSON.parse(localStorage.getItem('sd:nav2')),k=n&&n.view==='course'&&!location.hash&&n.course;(k?JSON.parse(localStorage.getItem('sd:lang'))==='ar'?[k,'ar-'+k]:[k]:[]).forEach(function(f){if(!Object.prototype.hasOwnProperty.call(DATA_V,f))return;var l=document.createElement('link');l.rel='preload';l.as='script';l.href='data/'+f+'.js?v='+DATA_V[f];document.head.appendChild(l)})}catch(e){}`;
page = page
  .replace(GOOGLE_FONTS, '')
  .replace('<style>', `<link rel="preload" href="vendor/fonts/outfit-400-latin-v15.woff2" as="font" type="font/woff2" crossorigin>\n<style>\n${fontCss}\n</style>\n<style>`)
  .replace(/<link rel="preconnect" href="https:\/\/(cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net)" crossorigin>\n/g, '')
  .replace('<script defer src="manifest.js"></script>', `<script>window.DATA_V=${JSON.stringify(dataV)};window.FONT_CSS=${JSON.stringify(FONT_CSS)};window.SRI=${JSON.stringify(SRI)};${EARLY}</script>\n<script defer src="${ver('manifest.js')}"></script>`)
  .replace('<script defer src="app.js"></script>', `<script defer src="${ver('app.js')}"></script>`);
// chat apps cache a preview image by its URL, so the file name carries a hash of its content: a new image gets a new URL
const og = readFileSync('public/og.jpg');
const OG = `og-${hash(og)}.jpg`;
// the card shown when the link is shared (Open Graph for WhatsApp, Discord, LinkedIn, Facebook; Twitter card for X)
const share = `<meta name="description" content="${DESC}">
<meta name="theme-color" content="#7444D6">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="canonical" href="${SITE}/">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Study Deck">
<meta property="og:title" content="${TITLE}">
<meta property="og:description" content="${DESC}">
<meta property="og:url" content="${SITE}/">
<meta property="og:image" content="${SITE}/${OG}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Study Deck: 3 years of CS, one website. Video lessons, notes, 11,800+ quiz questions and 229 solved past papers">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${TITLE}">
<meta name="twitter:description" content="${DESC}">
<meta name="twitter:image" content="${SITE}/${OG}">`;
// Vercel Web Analytics (visitor counts, no cookies): Vercel serves this path itself once Analytics is enabled for the project, so it is
// not a file in dist/ and the CSP's 'self' already covers the script and the counts it sends
const ANALYTICS = '<script defer src="/_vercel/insights/script.js"></script>';
const body = page.replace(/(<meta name="viewport"[^>]*>)/, '$1\n' + share + '\n' + ANALYTICS).replace('</style>', '</style>\n</head>\n<body>');
// Content Security Policy: the browser runs only this site's scripts, the CDN mirrors app.js falls back to, and the three inline
// scripts below (allowed by their exact hash, so an injected script would not run). The parts a <meta> tag can't set
// (frame-ancestors, the other security headers) are in vercel.json.
const inline = [...body.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => `'sha256-${createHash('sha256').update(m[1]).digest('base64')}'`);
// only the exact backup files app.js names, not the whole CDNs (anyone can publish a script there)
const MIRRORS = [...new Set(readFileSync('app.js', 'utf8').match(/https:\/\/(?:cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|unpkg\.com)\/[^'"\s]+\.js/g))];
if (MIRRORS.length !== 6) throw new Error('app.js mirrors changed; check MIRRORS in dist.mjs');
const CSP = [
  "default-src 'self'",
  `script-src 'self' ${inline.join(' ')} ${MIRRORS.join(' ')}`,
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  "img-src 'self' data:",
  // lecture videos live on Cloudflare R2 (videos.json)
  "media-src 'self' https://pub-e41a1a6691854a578e513f23d6f94a4c.r2.dev",
  "connect-src 'self'",
  "object-src 'none'",
  "frame-src 'none'",
  "worker-src 'self'",
  "base-uri 'self'",
  "form-action 'none'"
].join('; ');
writeFileSync('dist/index.html', `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
${body}
</body>
</html>
`);
for (const f of ['app.js', 'manifest.js', 'data']) cpSync(f, 'dist/' + f, { recursive: true });
mkdirSync('dist/vendor');
for (const [local, file] of [['react-18.3.1.production.min.js', 'react.production.min.js'], ['react-dom-18.3.1.production.min.js', 'react-dom.production.min.js'], ['htm-3.1.1.umd.js', 'htm.umd.js']]) cpSync('vendor/' + file, 'dist/vendor/' + local);
cpSync('vendor/fonts', 'dist/vendor/fonts', { recursive: true });
cpSync('public', 'dist', { recursive: true });
writeFileSync('dist/' + OG, og);
console.log('dist/ ready');
