// Genera versiones WebP livianas de las fotos antes de cada build (y de `npm run dev`).
//
// Lee public/uploads/ (fotos que se suben desde el panel) y public/institucional/ (logos)
// y escribe en public/_opt/ (no se versiona: se regenera en cada build, también en Cloudflare):
//   public/_opt/<carpeta>/<nombre>-<ancho>.webp   para 480, 960 y 1600 px (sin agrandar nunca)
//   public/_opt/manifiesto.json                    { "/uploads/foto.jpg": [{ "w": 480, "url": "/_opt/..." }, ...] }
// Las páginas usan el manifiesto (src/lib/imagenes.ts) para armar srcset; si falta, usan el original.
// Si un archivo ya está generado y es más nuevo que el original, no se vuelve a procesar.

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC = path.join(RAIZ, 'public');
const SALIDA = path.join(PUBLIC, '_opt');
const CARPETAS = ['uploads', 'institucional'];
const ANCHOS = [480, 960, 1600];
const EXT = /\.(jpe?g|png|webp)$/i;

async function existeMasNuevo(destino, origenMtime) {
  try {
    return (await fs.stat(destino)).mtimeMs >= origenMtime;
  } catch {
    return false;
  }
}

const manifiesto = {};
let generadas = 0;

for (const carpeta of CARPETAS) {
  const dir = path.join(PUBLIC, carpeta);
  let archivos = [];
  try {
    archivos = await fs.readdir(dir);
  } catch {
    continue;
  }
  await fs.mkdir(path.join(SALIDA, carpeta), { recursive: true });

  for (const archivo of archivos.filter((a) => EXT.test(a))) {
    const origen = path.join(dir, archivo);
    const { mtimeMs } = await fs.stat(origen);
    let ancho;
    try {
      ({ width: ancho } = await sharp(origen).metadata());
    } catch (e) {
      console.warn(`[imagenes] No se pudo leer ${carpeta}/${archivo}: ${e.message}`);
      continue;
    }
    if (!ancho) continue;

    // Anchos a generar: los de la lista menores al original, más uno igual al original (tope 1600).
    const anchos = [...new Set([...ANCHOS.filter((w) => w < ancho), Math.min(ancho, ANCHOS.at(-1))])].sort((a, b) => a - b);
    const base = archivo.replace(EXT, '');
    const variantes = [];
    for (const w of anchos) {
      const nombre = `${base}-${w}.webp`;
      const destino = path.join(SALIDA, carpeta, nombre);
      if (!(await existeMasNuevo(destino, mtimeMs))) {
        await sharp(origen).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 78 }).toFile(destino);
        generadas++;
      }
      variantes.push({ w, url: `/_opt/${carpeta}/${encodeURIComponent(nombre)}` });
    }
    manifiesto[`/${carpeta}/${archivo}`] = variantes;
  }
}

await fs.mkdir(SALIDA, { recursive: true });
await fs.writeFile(path.join(SALIDA, 'manifiesto.json'), JSON.stringify(manifiesto, null, 2));
console.log(`[imagenes] ${Object.keys(manifiesto).length} imágenes, ${generadas} versiones nuevas generadas.`);
