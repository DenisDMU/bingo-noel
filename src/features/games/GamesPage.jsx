import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Sheet } from "../../components/Sheet.jsx";
import { Crossword } from "./crossword/Crossword.jsx";
import { PixelArt } from "./pixel/PixelArt.jsx";
import { TreeDecorator } from "./tree/TreeDecorator.jsx";
import "./games.css";

const GAMES = [
  { id: "sapin", emoji: "🎄", title: "Décore ton sapin", text: "Boules, guirlandes, étoile… puis partage-le !", Component: TreeDecorator },
  { id: "mots", emoji: "✏️", title: "Mots fléchés", text: "Une nouvelle grille de Noël à chaque partie", Component: Crossword },
  { id: "pixel", emoji: "🎨", title: "Pixel art", text: "Colorie par numéros et découvre le dessin", Component: PixelArt },
];

export function GamesPage({ hidden }) {
  const [gameId, setGameId] = useState(null);
  const game = GAMES.find((g) => g.id === gameId);

  return (
    <Sheet
      id="tab-jeux"
      hidden={hidden}
      title={game ? game.title : "Jeux de Noël"}
      subtitle={game ? game.text : "Trois petits jeux pour patienter jusqu’au réveillon."}
    >
      <AnimatePresence mode="wait" initial={false}>
        {game ? (
          <motion.div
            key={game.id}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
          >
            <button type="button" className="song-back game-back" onClick={() => setGameId(null)}>
              ← Jeux
            </button>
            <game.Component />
          </motion.div>
        ) : (
          <motion.ul
            key="menu"
            className="game-menu"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
          >
            {GAMES.map((g, i) => (
              <motion.li
                key={g.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 + i * 0.07 }}
              >
                <button type="button" className="game-card" onClick={() => setGameId(g.id)}>
                  <span className="game-emoji" aria-hidden="true">
                    {g.emoji}
                  </span>
                  <span className="song-text">
                    <b>{g.title}</b>
                    <small>{g.text}</small>
                  </span>
                  <span className="chev" aria-hidden="true">
                    ›
                  </span>
                </button>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </Sheet>
  );
}
