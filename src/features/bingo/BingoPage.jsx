import { motion } from "motion/react";
import { useRef, useState } from "react";
import { ConfirmDialog } from "../../components/ConfirmDialog.jsx";
import { Sheet } from "../../components/Sheet.jsx";
import { useFx } from "../../effects/fxContext.js";
import { replayAnimation } from "../../lib/haptics.js";
import { InstallButton } from "../install/InstallButton.jsx";
import { BingoGrid } from "./BingoGrid.jsx";
import { SIZES, celebration, dimensions, statusMessage } from "./bingo.js";
import { SettingsDialog, SnowflakeButton } from "./SettingsDialog.jsx";
import { useBingo } from "./useBingo.js";
import "./bingo.css";

export function BingoPage({ hidden }) {
  const fx = useFx();
  const { grid, labels, result, toggle, newGrid } = useBingo();
  const { cols, rows } = dimensions(grid.size);
  const cellsRef = useRef([]);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [confirm, setConfirm] = useState(null);

  function restart(size) {
    newGrid(size);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /** Demande confirmation seulement si des cases sont déjà cochées. */
  function askNewGrid(size) {
    if (!grid.on.length) return restart(size);
    const { cols: c, rows: r } = SIZES[size ?? grid.size];
    setConfirm({
      title: size ? `Passer en ${c}×${r} ?` : "Nouvelle grille ?",
      text: `Les cases cochées seront effacées et ${c * r} nouvelles situations seront tirées au sort.`,
      onConfirm: () => restart(size),
    });
  }

  function handleToggle(index) {
    const { before, after, checked } = toggle(index);
    if (checked) {
      replayAnimation(cellsRef.current[index], "pop");
      fx.buzz(12);
    }
    [...after.inLine]
      .filter((i) => !before.inLine.has(i))
      .forEach((i, k) => setTimeout(() => replayAnimation(cellsRef.current[i], "shine"), k * 70));

    const party = celebration(before, after);
    if (party?.kind === "full") {
      fx.confetti(200);
      fx.sleigh();
      fx.snow(8000);
      fx.buzz([60, 60, 60, 60, 200]);
      fx.toast("🎄 Grille complète ! 🎄", 3200);
      setTimeout(
        () =>
          fx.showWin({
            emoji: "🎅",
            title: "Grille complète !",
            text: `Tu as repéré les ${after.total} clichés. Ho ho ho, joyeux Noël !`,
            action: { label: "Nouvelle grille", run: () => restart() },
          }),
        1400,
      );
    } else if (party?.kind === "line") {
      fx.toast(party.text);
      fx.confetti(90);
      fx.sleigh();
      fx.buzz([40, 50, 90]);
    }
  }

  return (
    <Sheet
      as="main"
      id="tab-bingo"
      className="sheet--bingo"
      hidden={hidden}
      title="Bingo des téléfilms de Noël"
      subtitle="Installe-toi sous le plaid et tape sur une case dès que ça arrive à l’écran ✨"
      corner={<SnowflakeButton onClick={() => setSettingsOpen(true)} />}
    >
      <InstallButton />
      <BingoGrid
        ref={cellsRef}
        cols={cols}
        rows={rows}
        labels={labels}
        on={grid.on}
        inLine={result.inLine}
        onToggle={handleToggle}
      />
      <div className="bar">
        <motion.span
          key={result.checked}
          className="count"
          initial={{ scale: 1.35 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 500, damping: 12 }}
        >
          🎁 {result.checked} / {result.total}
        </motion.span>
        <button className="pill" type="button" onClick={() => askNewGrid()}>
          🎲 Nouvelle grille
        </button>
      </div>
      <p className="msg" aria-live="polite">
        {statusMessage(result)}
      </p>

      <SettingsDialog
        open={settingsOpen}
        size={grid.size}
        onClose={() => setSettingsOpen(false)}
        onPick={(size) => {
          setSettingsOpen(false);
          if (size !== grid.size) setTimeout(() => askNewGrid(size), 120);
        }}
      />
      <ConfirmDialog request={confirm} onClose={() => setConfirm(null)} />
    </Sheet>
  );
}
