// Writes one static HTML entry per route with that page's title, description,
// canonical and social tags already in place, so search engines and link
// previews see correct metadata without running JavaScript. Also writes a
// sitemap with today's date. Runs after `vite build`.
import { readFileSync, writeFileSync } from 'node:fs';

const SITE = 'https://gcl-tm67.vercel.app';
const NAME = 'Global Capital League';
const seo = JSON.parse(readFileSync(new URL('../src/config/seo.json', import.meta.url), 'utf8'));
const base = readFileSync('dist/index.html', 'utf8');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const setMeta = (html, attr, key, value) =>
  html.replace(new RegExp(`(<meta ${attr}="${key}" content=")[^"]*(")`), `$1${esc(value)}$2`);

for (const [path, { title, description }] of Object.entries(seo)) {
  const full = title ? `${title} — ${NAME} (GCL)` : `${NAME} (GCL) — Money is a behavior. We teach it.`;
  const url = SITE + (path === '/' ? '/' : path);
  let html = base.replace(/<title>[^<]*<\/title>/, `<title>${esc(full)}</title>`);
  html = setMeta(html, 'name', 'description', description);
  html = setMeta(html, 'property', 'og:title', full);
  html = setMeta(html, 'property', 'og:description', description);
  html = setMeta(html, 'property', 'og:url', url);
  html = setMeta(html, 'name', 'twitter:title', full);
  html = setMeta(html, 'name', 'twitter:description', description);
  html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`);
  writeFileSync(path === '/' ? 'dist/index.html' : `dist${path}.html`, html);
}

const today = new Date().toISOString().slice(0, 10);
const priority = (p) => (p === '/' ? '1.0' : ['/privacy', '/terms'].includes(p) ? '0.3' : '0.8');
const urls = Object.keys(seo)
  .map((p) => `  <url><loc>${SITE}${p === '/' ? '/' : p}</loc><lastmod>${today}</lastmod><priority>${priority(p)}</priority></url>`)
  .join('\n');
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
console.log(`prerendered meta for ${Object.keys(seo).length} routes + sitemap`);
