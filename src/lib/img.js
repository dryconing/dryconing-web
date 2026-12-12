// Devuelve src/srcset WebP para una foto de /public si existe la versión optimizada.
import fs from 'node:fs';
import path from 'node:path';
import anchos from '../data/anchos-fotos.json';
const has = (p) => fs.existsSync(path.join(process.cwd(), 'public', p));
export function pic(src, sizes = '(max-width: 760px) 100vw, 50vw') {
  if (!src || !/\.(jpe?g|png)$/i.test(src)) return { src };
  const base = src.replace(/\.(jpe?g|png)$/i, '');
  if (!has(base + '.webp')) return { src };
  if (!has(base + '-800.webp')) return { src: base + '.webp' };
  return { src: base + '.webp', srcset: `${base}-800.webp 800w, ${base}.webp ${anchos[base + '.webp'] || 1600}w`, sizes };
}
