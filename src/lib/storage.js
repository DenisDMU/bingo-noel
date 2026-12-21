// Accès sûr au localStorage : navigation privée, quota plein ou JSON abîmé
// ne doivent jamais faire planter l'app.

export function readJSON(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key);
    return raw == null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* stockage indisponible : la partie continue sans sauvegarde */
  }
}
