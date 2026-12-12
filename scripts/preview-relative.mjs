// Convierte el build de demostración (PREVIEW=1) a rutas relativas para verlo como vista previa.
import fs from 'node:fs';
import path from 'node:path';
const dir = 'dist';
const pages = new Set(fs.readdirSync(dir).filter((f) => f.endsWith('.html')).map((f) => f.replace(/\.html$/, '')));
const fix = (href) => {
  const [p, hash = ''] = href.split('#');
  const h = hash ? '#' + hash : '';
  if (p === '/' || p === '') return (p === '' ? '' : 'index.html') + h;
  const clean = p.split('?')[0].replace(/^\//, '').replace(/\/$/, '');
  if (pages.has(clean)) return clean + '.html' + h;
  return p.replace(/^\//, '') + h;
};
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.html'))) {
  const file = path.join(dir, f);
  let s = fs.readFileSync(file, 'utf8');
  s = s.replace(/url\((['"]?)\/(fonts|img)\//g, 'url($1$2/');
  s = s.replace(/(href|src)="(\/[^"]*)"/g, (m, a, v) => `${a}="${fix(v)}"`);
  s = s.replace(/srcset="([^"]*)"/g, (m, v) => `srcset="${v.split(',').map((x) => x.trim().replace(/^\/(\S+)/, '$1')).join(', ')}"`);
  s = s.replace('</title>', '</title><meta name="claude:search" content="Vista previa del nuevo sitio web de una empresa chilena de construcción en seco, hecho con Astro. Tiene inicio, páginas de tabiques desmontables y paneles SIP, obras con filtro, nosotros y un formulario de cotización. Diseño oscuro y amarillo, tipografía grande, collage de fotos de obras y efectos suaves de aparición.">');
  fs.writeFileSync(file, s);
}
console.log('Vista previa lista en dist/ (rutas relativas).');
