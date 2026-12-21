import { garlandRows } from "./treeAssets.js";

// Repère de dessin : la scène 3:4 fait 300 × 400 unités.
export const VIEW_W = 300;
export const VIEW_H = 400;
const pt = ({ x, y }) => [(x / 100) * VIEW_W, (y / 100) * VIEW_H];

/** Fil de la guirlande : une courbe douce qui passe par toutes les ampoules (utilisée aussi pour l'image partagée). */
export function wirePath(points) {
  const p = points.map(pt);
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 1; i < p.length; i++) {
    const [x0, y0] = p[i - 1];
    const [x1, y1] = p[i];
    d += ` Q${((x0 + x1) / 2).toFixed(1)} ${(Math.max(y0, y1) + 4).toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`;
  }
  return d;
}

/** Une ampoule : douille verte et verre coloré qui pend sous le fil. */
export function bulbShape(points) {
  return points.map(pt).map(([x, y], i) => ({ x, y, angle: i % 2 ? 14 : -14 }));
}

export { garlandRows };
