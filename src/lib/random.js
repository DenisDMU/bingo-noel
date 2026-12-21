/** Mélange de Fisher-Yates. Renvoie une copie, ne modifie pas le tableau reçu. */
export function shuffle(items, random = Math.random) {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/** Un élément au hasard. */
export function pick(items, random = Math.random) {
  return items[Math.floor(random() * items.length)];
}
