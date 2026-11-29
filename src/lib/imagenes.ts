// Versiones optimizadas de las fotos (las genera scripts/imagenes.mjs antes de cada build).
// Si una foto no tiene versiones (por ejemplo, se acaba de subir y no se corrió el script),
// se usa el archivo original: la página nunca se rompe.
import fs from 'node:fs';
import path from 'node:path';

type Variante = { w: number; url: string };
let manifiesto: Record<string, Variante[]> | null = null;

function leer(): Record<string, Variante[]> {
  if (manifiesto) return manifiesto;
  try {
    manifiesto = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'public', '_opt', 'manifiesto.json'), 'utf8'));
  } catch {
    manifiesto = {};
  }
  return manifiesto!;
}

/**
 * Datos para un <img> responsive.
 * - src: versión mediana (o el original)   - srcset: todas las versiones
 * - grande / chica: la versión más grande y la mediana (para fondos y vistas ampliadas)
 */
export function imagen(src?: string | null) {
  const original = src ?? '';
  let clave = original;
  try {
    clave = decodeURI(original);
  } catch {
    /* nombre con % suelto: se usa tal cual */
  }
  const v = leer()[clave] ?? leer()[original];
  if (!v?.length) return { src: original, srcset: undefined as string | undefined, grande: original, chica: original };
  return {
    src: v[Math.min(1, v.length - 1)].url,
    srcset: v.map((x) => `${x.url} ${x.w}w`).join(', '),
    grande: v[v.length - 1].url,
    chica: v[Math.min(1, v.length - 1)].url,
  };
}
