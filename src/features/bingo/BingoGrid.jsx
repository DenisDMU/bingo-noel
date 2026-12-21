import { motion } from "motion/react";
import { forwardRef } from "react";

/**
 * La grille de cases. Les boutons sont exposés au parent pour les animations.
 * À chaque nouvelle grille, les cases tombent une à une comme des cadeaux.
 */
export const BingoGrid = forwardRef(function BingoGrid({ cols, rows, labels, on, inLine, onToggle }, ref) {
  const checked = new Set(on);
  return (
    <ul
      className={`grid s${cols}${rows !== cols ? " tall" : ""}`}
      style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
    >
      {labels.map((label, i) => (
        <motion.li
          key={`${i}-${label}`}
          initial={{ opacity: 0, scale: 0.4, y: -24, rotate: i % 2 ? 8 : -8 }}
          animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
          transition={{ type: "spring", stiffness: 360, damping: 18, delay: i * 0.028 }}
        >
          <button
            ref={(el) => {
              ref.current[i] = el;
            }}
            type="button"
            className={`cell${inLine.has(i) ? " line" : ""}`}
            aria-pressed={checked.has(i)}
            onClick={() => onToggle(i)}
          >
            {label}
          </button>
        </motion.li>
      ))}
    </ul>
  );
});
