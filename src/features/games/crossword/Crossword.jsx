import { motion } from "motion/react";
import { useMemo, useRef, useState } from "react";
import { CHRISTMAS_WORDS } from "../../../data/christmasWords.js";
import { useFx } from "../../../effects/fxContext.js";
import { ACROSS, cellKey, cellsOf, createCrossword, normalizeLetter, solutionCells } from "./crossword.js";

const ARROW = { [ACROSS]: "→", down: "↓" };

/** Mots fléchés de Noël : une nouvelle grille tirée au hasard à chaque partie. */
export function Crossword() {
  const fx = useFx();
  const [puzzle, setPuzzle] = useState(() => createCrossword(CHRISTMAS_WORDS));
  const [letters, setLetters] = useState({});
  const [active, setActive] = useState(0); // index du mot sélectionné
  const [checked, setChecked] = useState(false);
  const [won, setWon] = useState(false);
  const inputs = useRef({});

  const solution = useMemo(() => solutionCells(puzzle), [puzzle]);
  const activeWord = puzzle.words[active];
  const activeCells = useMemo(() => new Set(cellsOf(activeWord).map((c) => cellKey(c.row, c.col))), [activeWord]);

  function focusCell(k) {
    inputs.current[k]?.focus({ preventScroll: true });
  }

  function selectWord(index) {
    setActive(index);
    const w = puzzle.words[index];
    const firstEmpty = cellsOf(w).find((c) => !letters[cellKey(c.row, c.col)]) ?? cellsOf(w)[0];
    focusCell(cellKey(firstEmpty.row, firstEmpty.col));
  }

  /** Toucher une case : garde le mot en cours s'il passe par là, sinon prend l'autre sens. */
  function onCellFocus(k) {
    if (activeCells.has(k)) return;
    const index = puzzle.words.findIndex((w) => cellsOf(w).some((c) => cellKey(c.row, c.col) === k));
    if (index >= 0) setActive(index);
  }

  function onCellTap(k) {
    if (document.activeElement !== inputs.current[k]) return;
    // Deuxième toucher sur une case de croisement : on change de sens.
    const other = puzzle.words.findIndex(
      (w, i) => i !== active && cellsOf(w).some((c) => cellKey(c.row, c.col) === k),
    );
    if (other >= 0 && activeCells.has(k)) setActive(other);
  }

  function move(k, delta) {
    const list = cellsOf(activeWord).map((c) => cellKey(c.row, c.col));
    const i = list.indexOf(k);
    const next = list[i + delta];
    if (next) focusCell(next);
  }

  function finishIfSolved(next) {
    const done = Object.entries(solution).every(([k, cell]) => next[k] === cell.letter);
    if (done && !won) {
      setWon(true);
      fx.confetti(140);
      fx.sleigh();
      fx.toast("🎉 Grille terminée !", 2600);
      fx.buzz([40, 50, 90]);
    }
  }

  function write(k, letter) {
    const next = { ...letters, [k]: letter };
    setLetters(next);
    setChecked(false);
    finishIfSolved(next);
    return next;
  }

  function onChange(k, e) {
    const letter = normalizeLetter(e.target.value);
    if (!letter) return;
    write(k, letter);
    move(k, 1);
  }

  function onKeyDown(k, e) {
    if (e.key === "Backspace") {
      e.preventDefault();
      if (letters[k]) write(k, "");
      else move(k, -1);
    } else if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      move(k, 1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      move(k, -1);
    }
  }

  function hint() {
    const missing = cellsOf(activeWord).find((c) => letters[cellKey(c.row, c.col)] !== c.letter);
    const target =
      missing ?? Object.values(solution).find((c) => letters[cellKey(c.row, c.col)] !== c.letter);
    if (!target) return;
    const k = cellKey(target.row, target.col);
    write(k, target.letter);
    fx.buzz(15);
  }

  function newGrid() {
    setPuzzle(createCrossword(CHRISTMAS_WORDS));
    setLetters({});
    setActive(0);
    setChecked(false);
    setWon(false);
  }

  return (
    <div className="crossword">
      <p className="game-help">Touche une définition ou une case, puis tape les lettres. Pas besoin d’accents !</p>

      <div className="cw-clue-now" aria-live="polite">
        <b>
          {activeWord.number} {ARROW[activeWord.dir]}
        </b>{" "}
        {activeWord.emoji} {activeWord.clue} <small>({activeWord.word.length} lettres)</small>
      </div>

      <div
        className="cw-grid"
        role="grid"
        aria-label="Grille de mots fléchés"
        style={{ gridTemplateColumns: `repeat(${puzzle.cols}, minmax(0, 1fr))`, maxWidth: `${puzzle.cols * 40}px` }}
      >
        {Array.from({ length: puzzle.rows * puzzle.cols }, (_, i) => {
          const row = Math.floor(i / puzzle.cols);
          const col = i % puzzle.cols;
          const k = cellKey(row, col);
          const cell = solution[k];
          if (!cell) return <span key={k} className="cw-void" aria-hidden="true" />;
          const value = letters[k] ?? "";
          const wrong = checked && value && value !== cell.letter;
          return (
            <span key={k} className={`cw-cell${activeCells.has(k) ? " on" : ""}${wrong ? " wrong" : ""}${won ? " won" : ""}`}>
              {cell.number && <small>{cell.number}</small>}
              <input
                ref={(el) => (inputs.current[k] = el)}
                value={value}
                aria-label={`Case ligne ${row + 1}, colonne ${col + 1}`}
                inputMode="text"
                autoCapitalize="characters"
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
                enterKeyHint="next"
                onFocus={() => onCellFocus(k)}
                onClick={() => onCellTap(k)}
                onChange={(e) => onChange(k, e)}
                onKeyDown={(e) => onKeyDown(k, e)}
              />
            </span>
          );
        })}
      </div>

      {won && (
        <motion.p className="game-win" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
          🎉 Bravo, grille terminée !
        </motion.p>
      )}

      <div className="game-actions">
        <button type="button" className="pill ghost" onClick={hint} disabled={won}>
          💡 Une lettre
        </button>
        <button type="button" className="pill ghost" onClick={() => setChecked(true)} disabled={won}>
          ✔️ Vérifier
        </button>
        <button type="button" className="pill red" onClick={newGrid}>
          🎲 Nouvelle grille
        </button>
      </div>

      <ol className="cw-clues">
        {puzzle.words.map((w, i) => {
          const solved = cellsOf(w).every((c) => letters[cellKey(c.row, c.col)] === c.letter);
          return (
            <li key={`${w.word}-${w.dir}`}>
              <button
                type="button"
                className={`cw-clue${i === active ? " on" : ""}${solved ? " done" : ""}`}
                onClick={() => selectWord(i)}
              >
                <b>
                  {w.number} {ARROW[w.dir]}
                </b>
                <span aria-hidden="true">{w.emoji}</span>
                <span>{w.clue}</span>
                {solved && <span aria-label="trouvé">✅</span>}
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
