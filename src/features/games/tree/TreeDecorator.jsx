import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { useFx } from "../../../effects/fxContext.js";
import { capturePointer } from "../../../lib/pointer.js";
import { readJSON, writeJSON } from "../../../lib/storage.js";
import { shareTree } from "./shareTree.js";
import { Garland } from "./Garland.jsx";
import { BACKGROUNDS, DECORATIONS, LIGHTS, TREES, TREE_BOX } from "./treeAssets.js";

const STORAGE_KEY = "bingo-noel-sapin";
const DEFAULT = { background: "salon", tree: "classic", lights: "multi", items: [] };
let nextId = Date.now();

/** Atelier sapin : choisir le décor, le sapin, la guirlande, puis poser les décorations du bout du doigt. */
export function TreeDecorator() {
  const fx = useFx();
  const [state, setState] = useState(() => ({ ...DEFAULT, ...readJSON(STORAGE_KEY, {}) }));
  const [selected, setSelected] = useState(DECORATIONS[0].id);
  const [sharing, setSharing] = useState(false);
  const stageRef = useRef(null);
  const drag = useRef(null);
  const [ghost, setGhost] = useState(null); // décoration tenue au bout du doigt depuis la boîte
  const pick = useRef(null);

  const background = BACKGROUNDS.find((b) => b.id === state.background) ?? BACKGROUNDS[0];
  const tree = TREES.find((t) => t.id === state.tree) ?? TREES[0];
  const lights = LIGHTS.find((l) => l.id === state.lights) ?? LIGHTS[0];

  function update(patch) {
    setState((s) => {
      const next = { ...s, ...(typeof patch === "function" ? patch(s) : patch) };
      writeJSON(STORAGE_KEY, next);
      return next;
    });
  }

  function pointToPercent(e) {
    const r = stageRef.current.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 };
  }

  /** Toucher la scène : pose la décoration choisie à cet endroit. */
  function onStageClick(e) {
    if (e.target.closest?.(".deco")) return;
    const { x, y } = pointToPercent(e);
    update((s) => ({ items: [...s.items, { id: nextId++, decoId: selected, x, y }] }));
    fx.buzz(10);
  }

  function onItemDown(e, item) {
    e.stopPropagation();
    capturePointer(e);
    drag.current = { id: item.id };
  }
  function onItemMove(e) {
    if (!drag.current) return;
    const { x, y } = pointToPercent(e);
    update((s) => ({ items: s.items.map((it) => (it.id === drag.current.id ? { ...it, x, y } : it)) }));
  }
  function onItemUp(e) {
    if (!drag.current) return;
    const { x, y } = pointToPercent(e);
    const id = drag.current.id;
    drag.current = null;
    // Glissée hors du cadre : la décoration est retirée.
    if (x < 0 || x > 100 || y < 0 || y > 100) {
      update((s) => ({ items: s.items.filter((it) => it.id !== id) }));
      fx.buzz(20);
    }
  }

  // Glisser-déposer depuis la boîte : on suit le doigt, et on pose si on lâche sur la scène.
  function onPickDown(e, decoId) {
    capturePointer(e);
    pick.current = { decoId, x: e.clientX, y: e.clientY, moved: false };
  }
  function onPickMove(e) {
    const p = pick.current;
    if (!p) return;
    if (!p.moved && Math.hypot(e.clientX - p.x, e.clientY - p.y) < 6) return;
    p.moved = true;
    setGhost({ decoId: p.decoId, x: e.clientX, y: e.clientY });
  }
  function onPickUp(e) {
    const p = pick.current;
    pick.current = null;
    setGhost(null);
    if (!p) return;
    setSelected(p.decoId);
    if (!p.moved) return; // simple toucher : on choisit la décoration
    const { x, y } = pointToPercent(e);
    if (x >= 0 && x <= 100 && y >= 0 && y <= 100) {
      update((s) => ({ items: [...s.items, { id: nextId++, decoId: p.decoId, x, y }] }));
      fx.buzz(12);
    }
  }

  async function share() {
    setSharing(true);
    try {
      const result = await shareTree({
        background: background.src,
        tree: tree.src,
        lights: lights.colors,
        items: state.items,
      });
      if (result === "downloaded") fx.toast("📸 Image enregistrée !");
      if (result === "shared") fx.confetti(80);
    } catch {
      fx.toast("Oups, l’image n’a pas pu être créée");
    } finally {
      setSharing(false);
    }
  }

  return (
    <div className="tree-game">
      <p className="game-help">
        Fais glisser une décoration de la boîte jusqu’au sapin. Déplace-la du bout du doigt, ou fais-la glisser hors du cadre pour l’enlever.
      </p>

      <div
        ref={stageRef}
        className={`tree-stage${background.src ? "" : " plain"}`}
        style={background.src ? { backgroundImage: `url(${background.src})` } : undefined}
        onClick={onStageClick}
        role="application"
        aria-label="Sapin à décorer"
      >
        <img
          className="tree-img"
          src={tree.src}
          alt={`Sapin ${tree.label.toLowerCase()}`}
          draggable={false}
          style={{ left: `${TREE_BOX.left}%`, top: `${TREE_BOX.top}%`, width: `${TREE_BOX.width}%` }}
        />

        <Garland colors={lights.colors} />

        <AnimatePresence>
          {state.items.map((item) => {
            const deco = DECORATIONS.find((d) => d.id === item.decoId);
            if (!deco) return null;
            return (
              <motion.img
                key={item.id}
                className="deco"
                src={deco.src}
                alt={deco.label}
                draggable={false}
                style={{ left: `${item.x}%`, top: `${item.y}%`, width: `${deco.size}%` }}
                initial={{ scale: 0, rotate: -25 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ type: "spring", stiffness: 420, damping: 14 }}
                onPointerDown={(e) => onItemDown(e, item)}
                onPointerMove={onItemMove}
                onPointerUp={onItemUp}
                onPointerCancel={onItemUp}
              />
            );
          })}
        </AnimatePresence>
      </div>

      <div className="deco-tray" role="radiogroup" aria-label="Décorations">
        {DECORATIONS.map((d) => (
          <button
            key={d.id}
            type="button"
            role="radio"
            aria-checked={d.id === selected}
            aria-label={d.label}
            className="deco-pick"
            onPointerDown={(e) => onPickDown(e, d.id)}
            onPointerMove={onPickMove}
            onPointerUp={onPickUp}
            onPointerCancel={() => {
              pick.current = null;
              setGhost(null);
            }}
            onClick={() => setSelected(d.id)}
          >
            <img src={d.src} alt="" draggable={false} />
          </button>
        ))}
      </div>

      {ghost && (
        <img
          className="deco-ghost"
          src={DECORATIONS.find((d) => d.id === ghost.decoId).src}
          alt=""
          style={{ left: ghost.x, top: ghost.y }}
        />
      )}

      <TreeOptions label="Sapin" options={TREES} value={state.tree} onChange={(tree) => update({ tree })} />
      <TreeOptions label="Décor" options={BACKGROUNDS} value={state.background} onChange={(background) => update({ background })} />
      <TreeOptions label="Guirlande" options={LIGHTS} value={state.lights} onChange={(id) => update({ lights: id })} />

      <div className="game-actions">
        <button
          type="button"
          className="pill ghost"
          onClick={() => update((s) => ({ items: s.items.slice(0, -1) }))}
          disabled={!state.items.length}
        >
          ↩️ Annuler
        </button>
        <button type="button" className="pill ghost" onClick={() => update({ items: [] })} disabled={!state.items.length}>
          🧹 Tout enlever
        </button>
        <button type="button" className="pill red" onClick={share} disabled={sharing}>
          {sharing ? "⏳ Image…" : "📸 Partager mon sapin"}
        </button>
      </div>
    </div>
  );
}

function TreeOptions({ label, options, value, onChange }) {
  return (
    <div className="tree-opt">
      <span>{label}</span>
      <div className="chips" role="radiogroup" aria-label={label}>
        {options.map((o) => (
          <button key={o.id} type="button" role="radio" aria-checked={o.id === value} className="chip" onClick={() => onChange(o.id)}>
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
