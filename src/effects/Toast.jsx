import { AnimatePresence, motion } from "motion/react";

/** Bandeau en haut de l'écran, qui tombe avec un petit rebond. */
export function Toast({ text, visible }) {
  return (
    <div className="toast-zone" role="status">
      <AnimatePresence>
        {visible && (
          <motion.div
            key={text}
            className="toast"
            initial={{ y: -90, scale: 0.8, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: -90, opacity: 0, transition: { duration: 0.25 } }}
            transition={{ type: "spring", stiffness: 420, damping: 18 }}
          >
            {text}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
