import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { playMelody } from "./musicBox.js";
import { listenLinks } from "./songs.js";

/** Notes de musique qui s'envolent pendant la lecture. */
function FloatingNotes() {
  return (
    <span className="notes" aria-hidden="true">
      {["♪", "♫", "♪", "♬"].map((n, i) => (
        <motion.span
          key={i}
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: -46, opacity: [0, 1, 0], x: (i % 2 ? 1 : -1) * (8 + i * 4) }}
          transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.45, ease: "easeOut" }}
        >
          {n}
        </motion.span>
      ))}
    </span>
  );
}

/** Page complète d'une chanson : lecture, paroles et liens d'écoute. */
export function SongDetail({ song, onClose }) {
  const [playing, setPlaying] = useState(false);
  const stopRef = useRef(null);
  const backRef = useRef(null);

  // Le bouton « retour » d'Android ferme la page au lieu de quitter l'app.
  useEffect(() => {
    if (!song) return undefined;
    history.pushState({ song: song.title }, "");
    const onPop = () => onClose();
    const onKey = (e) => e.key === "Escape" && history.back();
    window.addEventListener("popstate", onPop);
    document.addEventListener("keydown", onKey);
    backRef.current?.focus({ preventScroll: true });
    return () => {
      window.removeEventListener("popstate", onPop);
      document.removeEventListener("keydown", onKey);
    };
  }, [song, onClose]);

  // Coupe la musique en quittant la page ou en changeant de chanson.
  useEffect(
    () => () => {
      stopRef.current?.();
      stopRef.current = null;
      setPlaying(false);
    },
    [song],
  );

  function togglePlay() {
    if (playing) {
      stopRef.current?.();
      stopRef.current = null;
      setPlaying(false);
      return;
    }
    stopRef.current = playMelody(song.tune, () => {
      stopRef.current = null;
      setPlaying(false);
    });
    setPlaying(true);
  }

  const links = song ? listenLinks(song) : null;

  return (
    <AnimatePresence>
      {song && (
        <motion.div
          key={song.title}
          className="song-page"
          role="dialog"
          aria-modal="true"
          aria-labelledby="song-title"
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ type: "spring", stiffness: 260, damping: 30 }}
        >
          <div className="song-page-in">
            <button ref={backRef} type="button" className="song-back" onClick={() => history.back()}>
              ← Chants
            </button>

            <motion.div
              className="song-hero"
              aria-hidden="true"
              initial={{ scale: 0.6, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 12, delay: 0.1 }}
            >
              {song.emoji}
            </motion.div>
            <h2 id="song-title">{song.title}</h2>
            <p className="song-by">
              {song.artist}
              {song.year ? ` · ${song.year}` : ""}
            </p>

            {song.tune && (
              <div className="play-zone">
                <motion.button
                  type="button"
                  className={`play${playing ? " on" : ""}`}
                  onClick={togglePlay}
                  whileTap={{ scale: 0.9 }}
                  aria-pressed={playing}
                >
                  {playing ? "■ Stop" : "▶ Jouer la mélodie"}
                </motion.button>
                {playing && <FloatingNotes />}
                <small>Version boîte à musique, jouée par le téléphone</small>
              </div>
            )}

            {song.lyrics ? (
              <div className="lyrics">{song.lyrics}</div>
            ) : (
              <p className="lyrics-note">
                Les paroles de cette chanson sont protégées par le droit d’auteur. Retrouve-les et écoute-la ici 👇
              </p>
            )}

            <div className="song-actions">
              {!song.lyrics && (
                <a className="pill red" href={links.lyrics} target="_blank" rel="noopener noreferrer">
                  📖 Paroles
                </a>
              )}
              <a className="pill red" href={links.youtube} target="_blank" rel="noopener noreferrer">
                ▶ YouTube
              </a>
              <a className="pill" href={links.spotify} target="_blank" rel="noopener noreferrer">
                ♫ Spotify
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
