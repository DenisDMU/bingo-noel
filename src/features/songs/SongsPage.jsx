import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { Sheet } from "../../components/Sheet.jsx";
import { SONGS } from "../../data/songs.js";
import { useFx } from "../../effects/fxContext.js";
import { pick } from "../../lib/random.js";
import { FILTERS, filterSongs, listenLinks } from "./songs.js";
import "./songs.css";

export function SongsPage({ hidden }) {
  const fx = useFx();
  const [filter, setFilter] = useState("all");
  const [highlight, setHighlight] = useState(null);
  const cardRefs = useRef({});
  const songs = filterSongs(SONGS, filter);

  function surprise() {
    const others = songs.filter((s) => s.title !== highlight);
    const song = pick(others.length ? others : songs);
    setHighlight(song.title);
    fx.buzz(15);
    requestAnimationFrame(() => {
      const card = cardRefs.current[song.title];
      card?.scrollIntoView({ behavior: "smooth", block: "center" });
      const r = card?.getBoundingClientRect();
      if (r) setTimeout(() => fx.confetti(40, r.left + r.width / 2, r.top + r.height / 2), 450);
    });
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
          {songs.map((song, i) => {
            const links = listenLinks(song);
            const active = highlight === song.title;
            return (
              <motion.li
                key={song.title}
                ref={(el) => {
                  cardRefs.current[song.title] = el;
                }}
                layout
                className={`song${active ? " active" : ""}`}
                initial={{ opacity: 0, y: 16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: active ? 1.03 : 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: "spring", stiffness: 340, damping: 26, delay: Math.min(i, 10) * 0.025 }}
              >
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
                <span className="song-links">
                  <a className="listen yt" href={links.youtube} target="_blank" rel="noopener noreferrer" aria-label={`Écouter ${song.title} sur YouTube`}>
                    ▶
                  </a>
                  <a className="listen sp" href={links.spotify} target="_blank" rel="noopener noreferrer" aria-label={`Écouter ${song.title} sur Spotify`}>
                    ♫
                  </a>
                </span>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
      <p className="songs-note">▶ YouTube · ♫ Spotify</p>
    </Sheet>
  );
}
