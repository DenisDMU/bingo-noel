// Génération d'une grille de mots fléchés de Noël, aléatoire à chaque partie.
// Logique pure (aucun DOM) : testable et rejouable avec un hasard fixé.
import { shuffle } from "../../../lib/random.js";

export const ACROSS = "across";
export const DOWN = "down";
const STEP = { [ACROSS]: [0, 1], [DOWN]: [1, 0] };

const key = (row, col) => `${row},${col}`;

/** Les cases occupées par un mot placé. */
export function cellsOf({ word, row, col, dir }) {
  const [dr, dc] = STEP[dir];
  return [...word].map((letter, i) => ({ row: row + dr * i, col: col + dc * i, letter }));
}

/**
 * Peut-on poser ce mot ici ? Il doit croiser au moins une lettre identique
 * (sauf le premier) et ne coller à aucun autre mot par le côté ou les bouts.
 * Renvoie le nombre de croisements, ou -1 si c'est impossible.
 */
function fit(grid, word, row, col, dir, first) {
  const [dr, dc] = STEP[dir];
  if (grid.has(key(row - dr, col - dc)) || grid.has(key(row + dr * word.length, col + dc * word.length))) return -1;
  let crossings = 0;
  for (let i = 0; i < word.length; i++) {
    const r = row + dr * i;
    const c = col + dc * i;
    const here = grid.get(key(r, c));
    if (here) {
      if (here.letter !== word[i] || here.dirs.has(dir)) return -1;
      crossings++;
    } else if (grid.has(key(r + dc, c + dr)) || grid.has(key(r - dc, c - dr))) {
      return -1; // collerait à un mot parallèle
    }
  }
  return first || crossings > 0 ? crossings : -1;
}

function place(grid, entry) {
  for (const { row, col, letter } of cellsOf(entry)) {
    const k = key(row, col);
    const cell = grid.get(k) ?? { letter, dirs: new Set() };
    cell.dirs.add(entry.dir);
    grid.set(k, cell);
  }
}

/**
 * Crée une grille avec `count` mots tirés au hasard dans le lexique.
 * Renvoie { rows, cols, words: [{ word, clue, emoji, row, col, dir, number }] }.
 */
export function createCrossword(lexicon, { count = 8, maxSize = 12, random = Math.random } = {}) {
  let best = null;
  // Quelques essais : on garde la grille qui place le plus de mots.
  for (let attempt = 0; attempt < 12 && (!best || best.words.length < count); attempt++) {
    const candidates = shuffle(lexicon, random).filter((e) => e.word.length <= maxSize);
    const pool = candidates.slice(0, count * 3).sort((a, b) => b.word.length - a.word.length);
    const grid = new Map();
    const words = [];
    let box = { top: 0, bottom: 0, left: 0, right: 0 };

    for (const entry of pool) {
      if (words.length >= count) break;
      const first = words.length === 0;
      const options = [];
      if (first) {
        options.push({ row: 0, col: 0, dir: random() < 0.5 ? ACROSS : DOWN, score: 0 });
      } else {
        for (const [k, cell] of grid) {
          const [r, c] = k.split(",").map(Number);
          for (let i = 0; i < entry.word.length; i++) {
            if (entry.word[i] !== cell.letter) continue;
            for (const dir of [ACROSS, DOWN]) {
              if (cell.dirs.has(dir)) continue;
              const [dr, dc] = STEP[dir];
              const row = r - dr * i;
              const col = c - dc * i;
              const score = fit(grid, entry.word, row, col, dir, false);
              if (score < 0) continue;
              const end = { row: row + dr * (entry.word.length - 1), col: col + dc * (entry.word.length - 1) };
              const top = Math.min(box.top, row);
              const left = Math.min(box.left, col);
              const bottom = Math.max(box.bottom, end.row);
              const right = Math.max(box.right, end.col);
              if (bottom - top + 1 > maxSize || right - left + 1 > maxSize) continue;
              options.push({ row, col, dir, score });
            }
          }
        }
      }
      if (!options.length) continue;
      const top = Math.max(...options.map((o) => o.score));
      const choices = options.filter((o) => o.score === top);
      const chosen = choices[Math.floor(random() * choices.length)];
      const placed = { ...entry, row: chosen.row, col: chosen.col, dir: chosen.dir };
      place(grid, placed);
      words.push(placed);
      for (const { row, col } of cellsOf(placed)) {
        box = {
          top: Math.min(box.top, row),
          bottom: Math.max(box.bottom, row),
          left: Math.min(box.left, col),
          right: Math.max(box.right, col),
        };
      }
    }
    const result = { box, words };
    if (!best || words.length > best.words.length) best = result;
  }
  return finalize(best);
}

/** Recadre la grille en partant de (0, 0) et numérote les définitions dans l'ordre de lecture. */
function finalize({ box, words }) {
  const shifted = words.map((w) => ({ ...w, row: w.row - box.top, col: w.col - box.left }));
  const starts = [...new Set(shifted.map((w) => key(w.row, w.col)))].sort((a, b) => {
    const [ar, ac] = a.split(",").map(Number);
    const [br, bc] = b.split(",").map(Number);
    return ar - br || ac - bc;
  });
  const numbered = shifted
    .map((w) => ({ ...w, number: starts.indexOf(key(w.row, w.col)) + 1 }))
    .sort((a, b) => a.number - b.number || (a.dir === ACROSS ? -1 : 1));
  return { rows: box.bottom - box.top + 1, cols: box.right - box.left + 1, words: numbered };
}

/** Toutes les cases à remplir : { "r,c": { letter, number? } }. */
export function solutionCells(puzzle) {
  const cells = {};
  for (const w of puzzle.words) {
    cellsOf(w).forEach(({ row, col, letter }, i) => {
      const k = key(row, col);
      cells[k] = { ...cells[k], letter, row, col };
      if (i === 0) cells[k].number = w.number;
    });
  }
  return cells;
}

/** Lettre tapée au clavier → majuscule sans accent (é → E, œ → OE garde le E). */
export function normalizeLetter(input) {
  const last = [...(input ?? "")].pop() ?? "";
  const plain = last.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();
  return /^[A-Z]$/.test(plain) ? plain : "";
}

export { key as cellKey };
