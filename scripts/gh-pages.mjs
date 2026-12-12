// Ajusta el build para GitHub Pages: antepone la ruta base del repositorio
// a los enlaces internos y marca el sitio como no indexable (copia de prueba).
import fs from 'node:fs';
import path from 'node:path';
const base = (process.env.BASE_PATH || '/dryconing-web').replace(/\/$/, '');
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => {
  const p = path.join(d, e.name);
  return e.isDirectory() ? walk(p) : [p];
});
const pre = (v) => (v.startsWith('/') && !v.startsWith('//') && !v.startsWith(base + '/') ? base + v : v);
for (const file of walk('dist').filter((f) => /\.(html|css)$/.test(f))) {
  let s = fs.readFileSync(file, 'utf8');
  s = s.replace(/\b(href|src|action|poster)="([^"]*)"/g, (m, a, v) => `${a}="${pre(v)}"`);
  s = s.replace(/\bsrcset="([^"]*)"/g, (m, v) => `srcset="${v.split(',').map((x) => x.trim().replace(/^\S+/, pre)).join(', ')}"`);
  s = s.replace(/url\((['"]?)(\/[^'")]*)/g, (m, q, v) => `url(${q}${pre(v)}`);
  s = s.replace(/(content="\d+;\s*url=)(\/[^"]*)/gi, (m, a, v) => a + pre(v));
  if (file.endsWith('.html') && !s.includes('name="robots" content="noindex')) s = s.replace('<head>', '<head><meta name="robots" content="noindex">');
  fs.writeFileSync(file, s);
}
fs.writeFileSync('dist/.nojekyll', '');
console.log(`Build listo para GitHub Pages en ${base}/`);
