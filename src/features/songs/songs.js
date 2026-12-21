export const FILTERS = [
  { id: "all", label: "Tous" },
  { id: "fr", label: "🇫🇷 Français" },
  { id: "en", label: "🇬🇧 Anglais" },
];

export function filterSongs(songs, filter) {
  return filter === "all" ? songs : songs.filter((s) => s.lang === filter);
}

/** Chanson moderne : titre + interprète. Chant ancien : titre + « chant de Noël ». */
function searchQuery(song) {
  if (song.year && song.year > 1900) return `${song.title} ${song.artist}`;
  return `${song.title} ${song.lang === "fr" ? "chant de Noël" : "Christmas carol"}`;
}

/** Seul lien qui sort de l'app : écouter la vraie chanson (recherche YouTube, toujours valide). */
export function listenLink(song) {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(searchQuery(song))}`;
}
