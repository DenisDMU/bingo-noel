import { shuffle } from "../../lib/random.js";

/** Tailles de grille proposées. La 4×4 est celle par défaut. */
export const SIZES = {
  "3x3": { cols: 3, rows: 3, name: "Petite" },
  "4x4": { cols: 4, rows: 4, name: "Classique" },
  "4x6": { cols: 4, rows: 6, name: "Originale" },
  "5x5": { cols: 5, rows: 5, name: "Grande" },
};
export const DEFAULT_SIZE = "4x4";

/** Clé et forme de sauvegarde inchangées depuis la version d'avant React. */
export const STORAGE_KEY = "bingo-noel-v4";

export function dimensions(size) {
  const { cols, rows } = SIZES[size] ?? SIZES[DEFAULT_SIZE];
  return { cols, rows, total: cols * rows };
}

/** Tire une nouvelle grille : `cells` contient des index dans la liste des situations. */
export function drawGrid(size, poolLength, random = Math.random) {
  const safeSize = SIZES[size] ? size : DEFAULT_SIZE;
  const { total } = dimensions(safeSize);
  const indexes = Array.from({ length: poolLength }, (_, i) => i);
  return { size: safeSize, cells: shuffle(indexes, random).slice(0, total), on: [] };
}

/** Vérifie une sauvegarde lue sur le téléphone avant de s'en servir. */
export function isValidGrid(state, poolLength) {
  if (!state || !SIZES[state.size] || !Array.isArray(state.cells) || !Array.isArray(state.on)) return false;
  const { total } = dimensions(state.size);
  const isIndex = (n, max) => Number.isInteger(n) && n >= 0 && n < max;
  return (
    state.cells.length === total &&
    state.cells.every((c) => isIndex(c, poolLength)) &&
    state.on.every((c) => isIndex(c, total))
  );
}

export function toggleCell(state, index) {
  const on = state.on.includes(index) ? state.on.filter((i) => i !== index) : [...state.on, index];
  return { ...state, on };
}

/**
 * Calcule les alignements complets : lignes, colonnes et, sur les grilles
 * carrées, les deux diagonales.
 */
export function evaluate(state) {
  const { cols, rows, total } = dimensions(state.size);
  const on = new Set(state.on);
  const at = (r, c) => r * cols + c;
  const inLine = new Set();
  const complete = (cells) => {
    if (!cells.every((i) => on.has(i))) return 0;
    cells.forEach((i) => inLine.add(i));
    return 1;
  };
  const range = (n) => Array.from({ length: n }, (_, i) => i);

  const lineCount = range(rows).reduce((n, r) => n + complete(range(cols).map((c) => at(r, c))), 0);
  const columnCount = range(cols).reduce((n, c) => n + complete(range(rows).map((r) => at(r, c))), 0);
  const diagonalCount =
    rows === cols
      ? complete(range(rows).map((r) => at(r, r))) + complete(range(rows).map((r) => at(r, cols - 1 - r)))
      : 0;

  return {
    checked: on.size,
    total,
    rows: lineCount,
    columns: columnCount,
    diagonals: diagonalCount,
    lines: lineCount + columnCount + diagonalCount,
    full: on.size === total,
    inLine,
  };
}

/** Message affiché sous la grille. */
export function statusMessage(result) {
  if (result.full) return "Grille complète ! Tu as tout vu. 🎄";
  if (result.lines > 1) return `Bingo ! ${result.lines} alignements complets.`;
  if (result.rows) return "Bingo ! Une ligne complète.";
  if (result.columns) return "Bingo ! Une colonne complète.";
  if (result.diagonals) return "Bingo ! Une diagonale complète.";
  return "";
}

/** Ce qui vient de se passer entre deux états, pour déclencher la bonne fête. */
export function celebration(before, after) {
  if (after.full && !before.full) return { kind: "full" };
  if (after.lines <= before.lines) return null;
  let text = "🎉 Bingo ! Diagonale complète";
  if (after.lines - before.lines > 1) text = "🎉 Double bingo !";
  else if (after.rows > before.rows) text = "🎉 Bingo ! Ligne complète";
  else if (after.columns > before.columns) text = "🎉 Bingo ! Colonne complète";
  return { kind: "line", text };
}
