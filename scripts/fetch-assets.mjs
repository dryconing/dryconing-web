// Descarga fotos, logos, catálogos PDF y detalles DWG desde el sitio actual (dryconing.cl)
// a /public, para que el sitio nuevo no dependa de WordPress. Uso: npm run assets
import fs from 'node:fs/promises';
import path from 'node:path';
import { obras, premo, sip, extras } from '../src/data/site.js';

const items = [
  ...obras.map((o) => ({ file: o.img, remote: o.remote })),
  ...extras,
  ...premo.flatMap((l) => [l.catalogo, l.dwg].filter(Boolean).map((x) => ({ file: x.file, remote: [x.remote] }))),
  { file: sip.dwg.file, remote: [sip.dwg.remote] },
];

let ok = 0, skip = 0, fail = 0;
for (const it of items) {
  const dest = path.join('public', it.file);
  try { await fs.access(dest); skip++; continue; } catch {}
  let done = false;
  for (const url of it.remote) {
    try {
      const r = await fetch(url);
      if (!r.ok) continue;
      await fs.mkdir(path.dirname(dest), { recursive: true });
      await fs.writeFile(dest, Buffer.from(await r.arrayBuffer()));
      console.log('✓', it.file);
      done = true; ok++; break;
    } catch {}
  }
  if (!done) { console.log('✗', it.file, '(no se pudo descargar)'); fail++; }
}
console.log(`\nListo: ${ok} descargados, ${skip} ya estaban, ${fail} con error.`);
