export const FILTERS = [
  { id: "all", label: "Tous" },
  { id: "fr", label: "🇫🇷 Français" },
  { id: "en", label: "🇬🇧 Anglais" },
];

export function filterSongs(songs, filter) {
  return filter === "all" ? songs : songs.filter((s) => s.lang === filter);
}

/** Liens de recherche : toujours valides, sans dépendre d'une vidéo précise. */
export function listenLinks(song) {
  const isKnownArtist = !["Traditionnel", "Adaptation française"].includes(song.artist);
  const query = isKnownArtist ? `${song.title} ${song.artist}` : `${song.title} chant de Noël`;
  return {
    youtube: `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`,
    spotify: `https://open.spotify.com/search/${encodeURIComponent(query)}`,
  };
}
