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

/** Liens de recherche : toujours valides, sans dépendre d'une vidéo ou d'un site précis. */
export function listenLinks(song) {
  const query = searchQuery(song);
  return {
    youtube: `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`,
    spotify: `https://open.spotify.com/search/${encodeURIComponent(query)}`,
    lyrics: `https://www.google.com/search?q=${encodeURIComponent(`paroles ${query}`)}`,
  };
}
