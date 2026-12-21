import { describe, expect, it } from "vitest";
import { CHRISTMAS_WORDS } from "../../data/christmasWords.js";
import { ACROSS, DOWN, cellKey, cellsOf, createCrossword, normalizeLetter, solutionCells } from "./crossword/crossword.js";
import { DRAWINGS, PALETTE, colorsOf, isComplete, paintCells } from "./pixel/pixelArt.js";
import { DECORATIONS, LIGHTS, TREES, lightBulbs } from "./tree/treeAssets.js";

/** Hasard rejouable, pour des tests stables. */
function seeded(seed) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

describe("lexique de Noël", () => {
  it("n'a que des mots en majuscules sans accent, sans doublon, avec une définition et un emoji", () => {
    const words = CHRISTMAS_WORDS.map((w) => w.word);
    expect(new Set(words).size).toBe(words.length);
    for (const w of CHRISTMAS_WORDS) {
      expect(w.word, w.word).toMatch(/^[A-Z]{3,12}$/);
      expect(w.clue.length, w.word).toBeGreaterThan(3);
      expect(w.emoji, w.word).toBeTruthy();
    }
  });
});

describe("mots fléchés", () => {
  it.each([1, 2, 3, 42, 2026, 777])("génère une grille valide (graine %i)", (seed) => {
    const puzzle = createCrossword(CHRISTMAS_WORDS, { random: seeded(seed) });
    expect(puzzle.words.length).toBeGreaterThanOrEqual(6);
    expect(puzzle.rows).toBeLessThanOrEqual(12);
    expect(puzzle.cols).toBeLessThanOrEqual(12);

    // Chaque case ne porte qu'une seule lettre, même aux croisements.
    const letters = new Map();
    for (const w of puzzle.words) {
      for (const { row, col, letter } of cellsOf(w)) {
        expect(row).toBeGreaterThanOrEqual(0);
        expect(col).toBeGreaterThanOrEqual(0);
        const k = cellKey(row, col);
        if (letters.has(k)) expect(letters.get(k), `${w.word} à ${k}`).toBe(letter);
        letters.set(k, letter);
      }
    }

    // Tous les mots sont reliés entre eux (on peut aller de l'un à l'autre par les croisements).
    const seen = new Set([0]);
    const queue = [0];
    while (queue.length) {
      const a = new Set(cellsOf(puzzle.words[queue.shift()]).map((c) => cellKey(c.row, c.col)));
      puzzle.words.forEach((w, i) => {
        if (!seen.has(i) && cellsOf(w).some((c) => a.has(cellKey(c.row, c.col)))) {
          seen.add(i);
          queue.push(i);
        }
      });
    }
    expect(seen.size).toBe(puzzle.words.length);

    // Les lignes et colonnes ne forment que les mots prévus (aucun mot fantôme collé).
    const expected = new Set(puzzle.words.map((w) => `${w.dir}:${w.row},${w.col}:${w.word}`));
    for (const [dir, dr, dc] of [
      [ACROSS, 0, 1],
      [DOWN, 1, 0],
    ]) {
      for (const k of letters.keys()) {
        const [r, c] = k.split(",").map(Number);
        if (letters.has(cellKey(r - dr, c - dc))) continue; // pas un début de suite
        let word = "";
        for (let i = 0; letters.has(cellKey(r + dr * i, c + dc * i)); i++) word += letters.get(cellKey(r + dr * i, c + dc * i));
        if (word.length > 1) expect(expected.has(`${dir}:${r},${c}:${word}`), word).toBe(true);
      }
    }
  });

  it("numérote les définitions dans l'ordre de lecture", () => {
    const puzzle = createCrossword(CHRISTMAS_WORDS, { random: seeded(9) });
    const cells = solutionCells(puzzle);
    const numbers = Object.values(cells)
      .filter((c) => c.number)
      .sort((a, b) => a.row - b.row || a.col - b.col)
      .map((c) => c.number);
    expect(numbers).toEqual(numbers.map((_, i) => i + 1));
  });

  it("donne une grille différente d'une partie à l'autre", () => {
    const a = createCrossword(CHRISTMAS_WORDS, { random: seeded(5) }).words.map((w) => w.word);
    const b = createCrossword(CHRISTMAS_WORDS, { random: seeded(6) }).words.map((w) => w.word);
    expect(a).not.toEqual(b);
  });

  it("accepte les lettres accentuées tapées au clavier", () => {
    expect(normalizeLetter("é")).toBe("E");
    expect(normalizeLetter("Aç")).toBe("C");
    expect(normalizeLetter("3")).toBe("");
    expect(normalizeLetter("")).toBe("");
  });
});

describe("pixel art", () => {
  it.each(DRAWINGS.map((d) => [d.name, d]))("« %s » est une grille régulière aux couleurs connues", (_name, drawing) => {
    const width = drawing.rows[0].length;
    for (const row of drawing.rows) expect(row).toHaveLength(width);
    for (const code of drawing.rows.join("").replace(/\./g, "")) expect(PALETTE[code], code).toBeDefined();
    expect(colorsOf(drawing).map((c) => c.number)).toEqual(colorsOf(drawing).map((_, i) => i + 1));
  });

  it("n'est terminé que lorsque chaque case a la bonne couleur", () => {
    const drawing = DRAWINGS[0];
    const cells = paintCells(drawing);
    const all = Object.fromEntries(cells.map((c) => [c.index, c.code]));
    expect(isComplete(drawing, all)).toBe(true);
    expect(isComplete(drawing, { ...all, [cells[0].index]: "B" === cells[0].code ? "R" : "B" })).toBe(false);
    expect(isComplete(drawing, {})).toBe(false);
  });
});

describe("sapin à décorer", () => {
  it("a plusieurs sapins, beaucoup de décorations et des guirlandes", () => {
    expect(TREES.length).toBeGreaterThanOrEqual(3);
    expect(DECORATIONS.length).toBeGreaterThanOrEqual(15);
    expect(new Set(DECORATIONS.map((d) => d.id)).size).toBe(DECORATIONS.length);
    expect(LIGHTS.some((l) => l.colors.length === 0)).toBe(true);
  });

  it("place les ampoules sur la scène", () => {
    const bulbs = lightBulbs();
    expect(bulbs.length).toBeGreaterThan(30);
    for (const b of bulbs) {
      expect(b.x).toBeGreaterThan(0);
      expect(b.x).toBeLessThan(100);
      expect(b.y).toBeGreaterThan(0);
      expect(b.y).toBeLessThan(100);
    }
  });
});
