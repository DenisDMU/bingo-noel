import { describe, expect, it } from "vitest";
import { SITUATIONS } from "../../data/situations.js";
import { SIZES, celebration, drawGrid, evaluate, isValidGrid, statusMessage, toggleCell } from "./bingo.js";

const grid = (size, on) => ({ size, cells: Array.from({ length: 36 }, (_, i) => i).slice(0, SIZES[size].cols * SIZES[size].rows), on });

describe("drawGrid", () => {
  it.each(Object.keys(SIZES))("tire une grille %s sans doublon", (size) => {
    const g = drawGrid(size, SITUATIONS.length);
    const { cols, rows } = SIZES[size];
    expect(g.cells).toHaveLength(cols * rows);
    expect(new Set(g.cells).size).toBe(cols * rows);
    expect(g.on).toEqual([]);
  });

  it("revient à la taille par défaut si la taille est inconnue", () => {
    expect(drawGrid("9x9", SITUATIONS.length).size).toBe("4x4");
  });

  it("a assez de situations pour la plus grande grille", () => {
    const biggest = Math.max(...Object.values(SIZES).map((s) => s.cols * s.rows));
    expect(SITUATIONS.length).toBeGreaterThanOrEqual(biggest);
  });
});

describe("isValidGrid", () => {
  it("accepte une sauvegarde correcte", () => {
    expect(isValidGrid(grid("4x4", [0, 5]), SITUATIONS.length)).toBe(true);
  });

  it.each([
    ["vide", null],
    ["taille inconnue", { size: "2x2", cells: [0, 1, 2, 3], on: [] }],
    ["mauvais nombre de cases", { size: "3x3", cells: [0, 1], on: [] }],
    ["situation inexistante", { size: "3x3", cells: [0, 1, 2, 3, 4, 5, 6, 7, 999], on: [] }],
    ["case cochée hors grille", { size: "3x3", cells: [0, 1, 2, 3, 4, 5, 6, 7, 8], on: [9] }],
  ])("refuse une sauvegarde %s", (_label, saved) => {
    expect(isValidGrid(saved, SITUATIONS.length)).toBe(false);
  });
});

describe("evaluate", () => {
  it("détecte une ligne", () => {
    const r = evaluate(grid("4x4", [0, 1, 2, 3]));
    expect(r).toMatchObject({ rows: 1, columns: 0, diagonals: 0, lines: 1, full: false });
    expect([...r.inLine].sort((a, b) => a - b)).toEqual([0, 1, 2, 3]);
  });

  it("détecte une colonne sur une grille 4×6", () => {
    expect(evaluate(grid("4x6", [1, 5, 9, 13, 17, 21]))).toMatchObject({ columns: 1, lines: 1 });
  });

  it("détecte les deux diagonales sur une grille carrée", () => {
    expect(evaluate(grid("5x5", [0, 6, 12, 18, 24])).diagonals).toBe(1);
    expect(evaluate(grid("3x3", [2, 4, 6])).diagonals).toBe(1);
  });

  it("ne compte pas de diagonale sur une grille rectangulaire", () => {
    expect(evaluate(grid("4x6", [0, 5, 10, 15])).diagonals).toBe(0);
  });

  it("repère une grille complète", () => {
    const r = evaluate(grid("3x3", [0, 1, 2, 3, 4, 5, 6, 7, 8]));
    expect(r).toMatchObject({ full: true, rows: 3, columns: 3, diagonals: 2, lines: 8 });
    expect(statusMessage(r)).toMatch(/Grille complète/);
  });
});

describe("toggleCell et celebration", () => {
  it("coche puis décoche une case", () => {
    const once = toggleCell(grid("3x3", []), 4);
    expect(once.on).toEqual([4]);
    expect(toggleCell(once, 4).on).toEqual([]);
  });

  it("annonce une ligne quand elle se complète", () => {
    const before = evaluate(grid("3x3", [0, 1]));
    const after = evaluate(grid("3x3", [0, 1, 2]));
    expect(celebration(before, after)).toEqual({ kind: "line", text: "🎉 Bingo ! Ligne complète" });
  });

  it("annonce un double bingo", () => {
    const before = evaluate(grid("3x3", [0, 1, 5, 8]));
    const after = evaluate(grid("3x3", [0, 1, 2, 5, 8]));
    expect(celebration(before, after).text).toBe("🎉 Double bingo !");
  });

  it("ne fête rien en décochant", () => {
    expect(celebration(evaluate(grid("3x3", [0, 1, 2])), evaluate(grid("3x3", [0, 1])))).toBeNull();
  });
});
