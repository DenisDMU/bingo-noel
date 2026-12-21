const DAY = 864e5;

/** Temps restant jusqu'au prochain 25 décembre, et les textes à afficher. */
export function countdown(now) {
  const year = now.getFullYear();
  let christmas = new Date(year, 11, 25);
  if (now >= new Date(year, 11, 26)) christmas = new Date(year + 1, 11, 25);

  const isChristmas = now >= christmas && now < new Date(christmas.getFullYear(), 11, 26);
  const diff = Math.max(0, christmas - now);
  const days = Math.floor(diff / DAY);
  const hours = Math.floor(diff / 36e5) % 24;
  const minutes = Math.floor(diff / 6e4) % 60;
  const seconds = Math.floor(diff / 1e3) % 60;

  let title;
  let subtitle;
  if (isChristmas) {
    title = "🎅 Joyeux Noël ! 🎄";
    subtitle = "Il est passé cette nuit… va voir sous le sapin !";
  } else if (now.getMonth() === 11 && now.getDate() === 24) {
    title = "C’est le réveillon ce soir !";
    subtitle = "Le traîneau décolle dans quelques heures.";
  } else {
    title = days <= 1 ? "Plus qu’un dodo !" : `Encore ${days + 1} dodos`;
    subtitle = "avant le 25 décembre.";
  }

  return { days, hours, minutes, seconds, isChristmas, title, subtitle };
}

export const pad = (n) => String(n).padStart(2, "0");
