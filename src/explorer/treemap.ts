export type TItem<T> = {value: number; data: T};
export type TRect<T> = {x: number; y: number; w: number; h: number; data: T};
/** Squarified treemap: rectangles tile (x, y, w, h) with areas proportional to value. */
export function treemap<T>(items: TItem<T>[], x: number, y: number, w: number, h: number): TRect<T>[] {
  const out: TRect<T>[] = [], total = items.reduce((s, i) => s + i.value, 0);
  if (!items.length || total <= 0 || w <= 0 || h <= 0) return out;
  const nodes = items.slice().sort((a, b) => b.value - a.value).map((i) => ({data: i.data, area: (i.value / total) * w * h}));
  let rx = x, ry = y, rw = w, rh = h, row: typeof nodes = [];
  const worst = (r: typeof nodes, side: number) => { const s = r.reduce((a, n) => a + n.area, 0), mx = Math.max(...r.map((n) => n.area)), mn = Math.min(...r.map((n) => n.area)); return Math.max((side * side * mx) / (s * s), (s * s) / (side * side * mn)); };
  const place = (r: typeof nodes) => {
    const s = r.reduce((a, n) => a + n.area, 0);
    if (rw >= rh) { const cw = s / rh; let cy = ry; for (const n of r) { const ch = n.area / cw; out.push({x: rx, y: cy, w: cw, h: ch, data: n.data}); cy += ch; } rx += cw; rw -= cw; }
    else { const ch = s / rw; let cx = rx; for (const n of r) { const cw = n.area / ch; out.push({x: cx, y: ry, w: cw, h: ch, data: n.data}); cx += cw; } ry += ch; rh -= ch; }
  };
  for (const n of nodes) { const side = Math.min(rw, rh); if (!row.length || worst([...row, n], side) <= worst(row, side)) row.push(n); else { place(row); row = [n]; } }
  if (row.length) place(row);
  return out;
}
