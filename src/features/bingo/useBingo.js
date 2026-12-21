import { useCallback, useEffect, useMemo, useState } from "react";
import { SITUATIONS } from "../../data/situations.js";
import { readJSON, writeJSON } from "../../lib/storage.js";
import { DEFAULT_SIZE, STORAGE_KEY, drawGrid, evaluate, isValidGrid, toggleCell } from "./bingo.js";

function loadGrid() {
  const saved = readJSON(STORAGE_KEY);
  return isValidGrid(saved, SITUATIONS.length) ? saved : drawGrid(DEFAULT_SIZE, SITUATIONS.length);
}

/** État de la grille, sauvegardé sur le téléphone à chaque changement. */
export function useBingo() {
  const [grid, setGrid] = useState(loadGrid);

  useEffect(() => writeJSON(STORAGE_KEY, grid), [grid]);

  const result = useMemo(() => evaluate(grid), [grid]);
  const labels = useMemo(() => grid.cells.map((i) => SITUATIONS[i]), [grid.cells]);

  /** Coche ou décoche une case. Renvoie le résultat avant/après pour les animations. */
  const toggle = useCallback(
    (index) => {
      const next = toggleCell(grid, index);
      setGrid(next);
      return { before: result, after: evaluate(next), checked: next.on.includes(index) };
    },
    [grid, result],
  );

  const newGrid = useCallback((size) => {
    setGrid((current) => drawGrid(size ?? current.size, SITUATIONS.length));
  }, []);

  return { grid, labels, result, toggle, newGrid };
}
