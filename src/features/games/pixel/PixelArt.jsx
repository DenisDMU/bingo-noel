import { motion } from "motion/react";
import { useMemo, useRef, useState } from "react";
import { useFx } from "../../../effects/fxContext.js";
import { capturePointer } from "../../../lib/pointer.js";
import { readJSON, writeJSON } from "../../../lib/storage.js";
import { DRAWINGS, colorsOf, isComplete, paintCells } from "./pixelArt.js";

const STORAGE_KEY = "bingo-noel-pixel";

/** Coloriage magique : chaque numéro correspond à une couleur, le dessin se révèle petit à petit. */
export function PixelArt() {
  const fx = useFx();
  const saved = useMemo(() => readJSON(STORAGE_KEY, {}), []);
  const [drawingId, setDrawingId] = useState(saved.drawingId ?? DRAWINGS[0].id);
  const [paintedBy, setPaintedBy] = useState(saved.painted ?? {});
  const [color, setColor] = useState(null);
  const painting = useRef(false);

  const drawing = DRAWINGS.find((d) => d.id === drawingId) ?? DRAWINGS[0];
  const colors = useMemo(() => colorsOf(drawing), [drawing]);
  const targets = useMemo(() => new Map(paintCells(drawing).map((c) => [c.index, c.code])), [drawing]);
  const painted = paintedBy[drawing.id] ?? {};
  const done = isComplete(drawing, painted);
  const width = drawing.rows[0].length;
  const current = color ?? colors[0].code;
  const progress = [...targets].filter(([i, code]) => painted[i] === code).length;

  function save(next) {
    setPaintedBy(next);
    writeJSON(STORAGE_KEY, { drawingId: drawing.id, painted: next });
  }

  function paint(index) {
    if (!targets.has(index) || painted[index] === current || done) return;
    const nextPainted = { ...painted, [index]: current };
    save({ ...paintedBy, [drawing.id]: nextPainted });
    if (isComplete(drawing, nextPainted)) {
      fx.confetti(150);
      fx.toast(`${drawing.emoji} ${drawing.name} !`, 2600);
      fx.buzz([40, 50, 90]);
    } else {
      fx.buzz(8);
    }
  }

  // Glisser le doigt pour colorier plusieurs cases d'un coup.
  function cellAt(e) {
    const el = document.elementFromPoint(e.clientX, e.clientY);
    const index = el?.dataset?.index;
    return index === undefined ? null : Number(index);
  }
  function onPointerDown(e) {
    painting.current = true;
    capturePointer(e);
    const i = cellAt(e);
    if (i !== null) paint(i);
  }
  function onPointerMove(e) {
    if (!painting.current) return;
    const i = cellAt(e);
    if (i !== null) paint(i);
  }
  const stop = () => (painting.current = false);

  function choose(id) {
    setDrawingId(id);
    setColor(null);
    writeJSON(STORAGE_KEY, { drawingId: id, painted: paintedBy });
  }

  function restart() {
    save({ ...paintedBy, [drawing.id]: {} });
  }

  return (
    <div className="pixel">
      <p className="game-help">Choisis une couleur, puis colorie les cases qui ont son numéro. Tu peux glisser le doigt !</p>

      <div className="chips pixel-pick" role="radiogroup" aria-label="Dessin">
        {DRAWINGS.map((d, i) => {
          const finished = isComplete(d, paintedBy[d.id] ?? {});
          return (
            <button
              key={d.id}
              type="button"
              role="radio"
              aria-checked={d.id === drawing.id}
              className="chip"
              onClick={() => choose(d.id)}
            >
              {finished ? d.emoji : `🎨 ${i + 1}`}
            </button>
          );
        })}
      </div>

      <div
        className={`px-grid${done ? " done" : ""}`}
        style={{ gridTemplateColumns: `repeat(${width}, 1fr)` }}
        role="img"
        aria-label={done ? drawing.name : "Dessin mystère à colorier"}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={stop}
        onPointerCancel={stop}
      >
        {drawing.rows.flatMap((row, r) =>
          [...row].map((code, c) => {
            const index = r * width + c;
            if (code === ".") return <span key={index} className="px bg" />;
            const fill = painted[index];
            const right = fill === code;
            const number = colors.find((x) => x.code === code).number;
            return (
              <span
                key={index}
                data-index={index}
                className={`px${right ? " ok" : ""}${code === current && !right ? " hint" : ""}`}
                style={fill ? { background: colors.find((x) => x.code === fill)?.color ?? fill } : undefined}
              >
                {!right && number}
              </span>
            );
          }),
        )}
      </div>

      <p className="px-progress">
        {done ? (
          <motion.b initial={{ scale: 0.6 }} animate={{ scale: 1 }}>
            {drawing.emoji} {drawing.name} : terminé !
          </motion.b>
        ) : (
          `${progress} / ${targets.size} cases`
        )}
      </p>

      <div className="px-palette" role="radiogroup" aria-label="Couleur">
        {colors.map((c) => (
          <button
            key={c.code}
            type="button"
            role="radio"
            aria-checked={c.code === current}
            aria-label={`${c.number} : ${c.name}`}
            className="swatch"
            style={{ "--sw": c.color }}
            onClick={() => setColor(c.code)}
          >
            {c.number}
          </button>
        ))}
      </div>

      <div className="game-actions">
        <button type="button" className="pill ghost" onClick={restart}>
          🧽 Tout effacer
        </button>
      </div>
    </div>
  );
}
