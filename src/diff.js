// Compara la versión conocida de un documento con la nueva y devuelve solo lo que cambia.
// Así, si el PC y el móvil tocan cosas distintas de la misma tarea sin conexión, no se pisan.
const MAPS = new Set(['comp', 'sc', 'omit', 'planned']);
const isObj = v => !!v && typeof v === 'object' && !Array.isArray(v);
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/** @returns {Array<{path: string[], value?: any, del?: true}>} */
export function changes(prev, next) {
  const out = [];
  for (const k of new Set([...Object.keys(prev), ...Object.keys(next)])) {
    if (!(k in next)) { out.push({ path: [k], del: true }); continue; }
    if (same(prev[k], next[k])) continue;
    if (MAPS.has(k) && isObj(prev[k]) && isObj(next[k])) {
      for (const s of new Set([...Object.keys(prev[k]), ...Object.keys(next[k])])) {
        if (!(s in next[k])) out.push({ path: [k, s], del: true });
        else if (!same(prev[k][s], next[k][s])) out.push({ path: [k, s], value: next[k][s] });
      }
    } else out.push({ path: [k], value: next[k] });
  }
  return out;
}
