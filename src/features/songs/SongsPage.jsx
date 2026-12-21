import { AnimatePresence, motion } from "motion/react";
import { useCallback, useState } from "react";
import { Sheet } from "../../components/Sheet.jsx";
import { SONGS } from "../../data/songs.js";
import { useFx } from "../../effects/fxContext.js";
import { pick } from "../../lib/random.js";
import { SongDetail } from "./SongDetail.jsx";
import { FILTERS, filterSongs } from "./songs.js";
import "./songs.css";

export function SongsPage({ hidden }) {
  const fx = useFx();
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState(null);
  const songs = filterSongs(SONGS, filter);
  const close = useCallback(() => setOpen(null), []);

  function surprise() {
    fx.buzz(15);
    fx.confetti(40);
    setOpen(pick(songs));
  }

  return (
    <Sheet id="tab-chants" hidden={hidden} title="Chants de Noël" subtitle="Les grands classiques pour mettre l’ambiance 🎶">
      <div className="song-tools">
        <div className="chips" role="radiogroup" aria-label="Langue">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="radio"
              aria-checked={filter === f.id}
              className="chip"
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
        <motion.button type="button" className="pill red" whileTap={{ scale: 0.92, rotate: -4 }} onClick={surprise}>
          🎲 Surprise
        </motion.button>
      </div>

      <ul className="songs">
        <AnimatePresence mode="popLayout" initial={false}>
          {songs.map((song, i) => (
            <motion.li
              key={song.title}
              layout
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 340, damping: 26, delay: Math.min(i, 10) * 0.025 }}
            >
              <button type="button" className="song" onClick={() => setOpen(song)}>
                <span className="song-emoji" aria-hidden="true">
                  {song.emoji}
                </span>
                <span className="song-text">
                  <b>{song.title}</b>
                  <small>
                    {song.artist}
                    {song.year ? ` · ${song.year}` : ""}
                  </small>
                </span>
                <span className="song-badges" aria-hidden="true">
                  {song.tune && <i>♪</i>}
                  {song.lyrics && <i>📖</i>}
                  {song.story && !song.lyrics && <i>📜</i>}
                  <span className="chev">›</span>
                </span>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      <p className="songs-note">♪ mélodie jouée par l’app · 📖 paroles · 📜 histoire de la chanson</p>

      <SongDetail song={open} onClose={close} />
    </Sheet>
  );
}
