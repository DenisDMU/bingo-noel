// Pixel art de Noël à colorier par numéros.
// Chaque dessin est une grille de lettres : « . » = fond, sinon une couleur de PALETTE.

export const PALETTE = {
  G: { name: "Vert sapin", color: "#2f7d4c" },
  R: { name: "Rouge", color: "#d7263d" },
  Y: { name: "Or", color: "#f2c14e" },
  B: { name: "Bleu", color: "#3a7bd5" },
  W: { name: "Blanc", color: "#ffffff" },
  K: { name: "Noir", color: "#2b2024" },
  O: { name: "Orange", color: "#f28c28" },
  M: { name: "Marron", color: "#b0763d" },
  N: { name: "Bois", color: "#6b4226" },
};

export const DRAWINGS = [
  {
    id: "sapin",
    name: "Le sapin",
    emoji: "🎄",
    rows: [
      "......Y......",
      ".....YYY.....",
      "......G......",
      ".....GGG.....",
      "....GGRGG....",
      ".....GGG.....",
      "....GGGGG....",
      "...GGBGGGG...",
      "....GGGGG....",
      "...GGGGRGG...",
      "..GGGGGGGGG..",
      ".GGBGGGGGRGG.",
      ".....NNN.....",
      ".....NNN.....",
    ],
  },
  {
    id: "bonhomme",
    name: "Le bonhomme de neige",
    emoji: "⛄",
    rows: [
      ".....KKK.....",
      ".....KKK.....",
      "....KKKKK....",
      "....WWWWW....",
      "...WWKWKWW...",
      "...WWWOOWW...",
      "....WWWWW....",
      "...RRRRRRR...",
      "..WWWWKWWWW..",
      ".WWWWWWWWWWW.",
      ".WWWWWKWWWWW.",
      ".WWWWWWWWWWW.",
      "..WWWWWWWWW..",
      "...WWWWWWW...",
    ],
  },
  {
    id: "cadeau",
    name: "Le cadeau",
    emoji: "🎁",
    rows: [
      "...RR...RR...",
      "....RR.RR....",
      ".....RRR.....",
      ".GGGGGRGGGGG.",
      ".GGGGGRGGGGG.",
      ".RRRRRRRRRRR.",
      ".GGGGGRGGGGG.",
      ".GGGGGRGGGGG.",
      ".GGGGGRGGGGG.",
      ".GGGGGRGGGGG.",
      ".GGGGGRGGGGG.",
      ".GGGGGRGGGGG.",
    ],
  },
  {
    id: "bonnet",
    name: "Le bonnet du Père Noël",
    emoji: "🎅",
    rows: [
      "..........WW.",
      ".........WWW.",
      "........RR...",
      "......RRRR...",
      ".....RRRRR...",
      "....RRRRRR...",
      "...RRRRRRRR..",
      "..RRRRRRRRR..",
      ".RRRRRRRRRRR.",
      "WWWWWWWWWWWWW",
      "WWWWWWWWWWWWW",
    ],
  },
  {
    id: "etoile",
    name: "L’étoile",
    emoji: "⭐",
    rows: [
      "......Y......",
      ".....YYY.....",
      ".....YOY.....",
      "YYYYYYOYYYYYY",
      ".YYYYYOYYYYY.",
      "..YYYYOYYYY..",
      "...YYYOYYY...",
      "...YYYYYYY...",
      "..YYYY.YYYY..",
      "..YYY...YYY..",
      ".YYY.....YYY.",
      ".Y.........Y.",
    ],
  },
  {
    id: "renne",
    name: "Rudolph le renne",
    emoji: "🦌",
    rows: [
      ".N.N.....N.N.",
      "..NN.....NN..",
      "...N.....N...",
      "...MMMMMMM...",
      "..MMMMMMMMM..",
      "..MKMMMMMKM..",
      "..MMMMMMMMM..",
      "...MMMMMMM...",
      "...MMMMMMM...",
      "....MRRRM....",
      "....MRRRM....",
      ".....MMM.....",
    ],
  },
];

/** Les couleurs utilisées par un dessin, numérotées à partir de 1. */
export function colorsOf(drawing) {
  const used = [...new Set(drawing.rows.join("").replace(/\./g, ""))];
  return used.map((code, i) => ({ code, number: i + 1, ...PALETTE[code] }));
}

/** Liste des cases à colorier : { index, code } (le fond n'en fait pas partie). */
export function paintCells(drawing) {
  const width = drawing.rows[0].length;
  const cells = [];
  drawing.rows.forEach((row, r) =>
    [...row].forEach((code, c) => {
      if (code !== ".") cells.push({ index: r * width + c, code });
    }),
  );
  return cells;
}

/** Le dessin est-il terminé ? `painted` : { index: code }. */
export function isComplete(drawing, painted) {
  return paintCells(drawing).every(({ index, code }) => painted[index] === code);
}
