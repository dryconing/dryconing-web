// Crea versiones WebP livianas de cada foto en public/img:
//   foto.webp      (máx. 1600 px de ancho)
//   foto-800.webp  (para celulares, solo si la foto es más ancha que 900 px)
// Uso: npm run img
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve('public/img');
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);

let antes = 0, despues = 0;
const anchos = {};
for (const f of walk(root).filter((f) => /\.(jpe?g|png)$/i.test(f) && !/logo/i.test(f))) {
  const base = f.replace(/\.(jpe?g|png)$/i, '');
  const { width } = await sharp(f).metadata();
  const full = await sharp(f).resize({ width: Math.min(width, 1600) }).webp({ quality: 72 }).toBuffer();
  fs.writeFileSync(base + '.webp', full);
  anchos['/img/' + path.relative(root, base).split(path.sep).join('/') + '.webp'] = Math.min(width, 1600);
  antes += fs.statSync(f).size; despues += full.length;
  if (width > 900) fs.writeFileSync(base + '-800.webp', await sharp(f).resize({ width: 800 }).webp({ quality: 70 }).toBuffer());
}
fs.writeFileSync('src/data/anchos-fotos.json', JSON.stringify(anchos, null, 1));
console.log(`Fotos: ${(antes / 1e6).toFixed(2)} MB en JPG -> ${(despues / 1e6).toFixed(2)} MB en WebP`);
