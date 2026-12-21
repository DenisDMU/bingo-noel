import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef } from "react";

/**
 * Carte de victoire par-dessus l'app.
 * `win` = { emoji, title, text, action: { label, run } } ou null.
 */
export function WinCard({ win, onClose }) {
  const goRef = useRef(null);

  useEffect(() => {
    if (!win) return undefined;
    goRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [win, onClose]);

  return (
    <AnimatePresence>
      {win && (
        <motion.div
          key="win"
          className="win"
          role="dialog"
          aria-modal="true"
          aria-labelledby="win-title"
          onClick={(e) => e.target === e.currentTarget && onClose()}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="win-card"
            initial={{ scale: 0.4, rotate: -8, y: 60 }}
            animate={{ scale: 1, rotate: 0, y: 0 }}
            exit={{ scale: 0.7, y: 40, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 14 }}
          >
            <motion.div
              className="big"
              aria-hidden="true"
              initial={{ scale: 0 }}
              animate={{ scale: 1, rotate: [-8, 8, -8] }}
              transition={{
                scale: { type: "spring", stiffness: 400, damping: 10, delay: 0.15 },
                rotate: { duration: 1.6, repeat: Infinity, ease: "easeInOut" },
              }}
            >
              {win.emoji}
            </motion.div>
            <h2 id="win-title">{win.title}</h2>
            <p>{win.text}</p>
            <div className="actions">
              <button className="pill ghost" type="button" onClick={onClose}>
                Fermer
              </button>
              <button
                ref={goRef}
                className="pill"
                type="button"
                onClick={() => {
                  onClose();
                  win.action.run();
                }}
              >
                {win.action.label}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
