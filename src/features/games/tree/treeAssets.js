// Les pièces détachées du sapin à décorer (générées dans Figma, puis complétées à la main).
// Vite donne l'URL finale de chaque image : elles sont mises en cache pour le hors-ligne.
import livingRoom from "../../../assets/games/backgrounds/living-room.webp";
import snowyNight from "../../../assets/games/backgrounds/snowy-night.webp";
import baubleBlue from "../../../assets/games/tree/decorations/bauble-blue.svg";
import baubleGold from "../../../assets/games/tree/decorations/bauble-gold.svg";
import baubleGreen from "../../../assets/games/tree/decorations/bauble-green.svg";
import baublePink from "../../../assets/games/tree/decorations/bauble-pink.svg";
import baublePurple from "../../../assets/games/tree/decorations/bauble-purple.svg";
import baubleRed from "../../../assets/games/tree/decorations/bauble-red.svg";
import baubleSilver from "../../../assets/games/tree/decorations/bauble-silver.svg";
import baubleStriped from "../../../assets/games/tree/decorations/bauble-striped.svg";
import bell from "../../../assets/games/tree/decorations/bell.svg";
import bow from "../../../assets/games/tree/decorations/bow.svg";
import candyCane from "../../../assets/games/tree/decorations/candy-cane.svg";
import gift from "../../../assets/games/tree/decorations/gift.svg";
import gingerbread from "../../../assets/games/tree/decorations/gingerbread.svg";
import heartCookie from "../../../assets/games/tree/decorations/heart-cookie.svg";
import pinecone from "../../../assets/games/tree/decorations/pinecone.svg";
import snowflake from "../../../assets/games/tree/decorations/snowflake.svg";
import star from "../../../assets/games/tree/decorations/star.svg";
import classicTree from "../../../assets/games/tree/trees/classic.svg";
import pinkTree from "../../../assets/games/tree/trees/pink.svg";
import snowyTree from "../../../assets/games/tree/trees/snowy.svg";

export const BACKGROUNDS = [
  { id: "salon", label: "🛋️ Salon", src: livingRoom },
  { id: "nuit", label: "🌙 Nuit", src: snowyNight },
  { id: "uni", label: "🎨 Uni", src: null },
];

export const TREES = [
  { id: "classic", label: "Classique", src: classicTree },
  { id: "snowy", label: "Enneigé", src: snowyTree },
  { id: "pink", label: "Rose", src: pinkTree },
];

/** size : largeur en % de la scène. */
export const DECORATIONS = [
  { id: "bauble-red", label: "Boule rouge", src: baubleRed, size: 10 },
  { id: "bauble-gold", label: "Boule dorée", src: baubleGold, size: 10 },
  { id: "bauble-blue", label: "Boule bleue", src: baubleBlue, size: 10 },
  { id: "bauble-silver", label: "Boule argentée", src: baubleSilver, size: 10 },
  { id: "bauble-pink", label: "Boule rose", src: baublePink, size: 10 },
  { id: "bauble-green", label: "Boule verte", src: baubleGreen, size: 10 },
  { id: "bauble-purple", label: "Boule violette", src: baublePurple, size: 10 },
  { id: "bauble-striped", label: "Boule rayée", src: baubleStriped, size: 11 },
  { id: "star", label: "Étoile", src: star, size: 17 },
  { id: "bell", label: "Cloche", src: bell, size: 11 },
  { id: "bow", label: "Nœud", src: bow, size: 11 },
  { id: "candy-cane", label: "Sucre d’orge", src: candyCane, size: 11 },
  { id: "gingerbread", label: "Bonhomme pain d’épice", src: gingerbread, size: 12 },
  { id: "heart-cookie", label: "Biscuit cœur", src: heartCookie, size: 11 },
  { id: "snowflake", label: "Flocon", src: snowflake, size: 10 },
  { id: "pinecone", label: "Pomme de pin", src: pinecone, size: 10 },
  { id: "gift", label: "Cadeau", src: gift, size: 16 },
];

/** Emplacement du sapin dans la scène 3:4, en % (le même pour l'affichage et l'image partagée). */
export const TREE_BOX = { left: 14, top: 26, width: 72, height: 72 };

export const LIGHTS = [
  { id: "off", label: "Éteinte", colors: [] },
  { id: "multi", label: "🌈 Multicolore", colors: ["#ff4d5e", "#ffd23f", "#3ddc97", "#4dabff", "#ff7ad9"] },
  { id: "warm", label: "✨ Blanc chaud", colors: ["#fff1b8", "#ffe08a"] },
  { id: "redgold", label: "❤️ Rouge et or", colors: ["#ff4d5e", "#ffd23f"] },
  { id: "ice", label: "❄️ Glacée", colors: ["#bfe9ff", "#7cc8ff", "#ffffff"] },
];

/**
 * Les ampoules de la guirlande : des rangées qui pendent en arc sur le cône du sapin.
 * Coordonnées en % de la scène. Le sapin occupe 72 % de la largeur, centré, posé en bas (voir TREE_BOX).
 */
export function lightBulbs(rows = 5) {
  const bulbs = [];
  const top = 33;
  const bottom = 81;
  for (let r = 0; r < rows; r++) {
    const y = top + ((bottom - top) * (r + 0.6)) / rows;
    const half = 4 + ((y - top) / (bottom - top)) * 21;
    const count = 4 + r * 2;
    for (let i = 0; i <= count; i++) {
      const t = i / count;
      const x = 50 - half + t * half * 2;
      const sag = Math.sin(Math.PI * t) * 3.2; // la guirlande pend au milieu
      bulbs.push({ x, y: y - 3 + sag + (r % 2 ? 0 : t * 2), row: r, i });
    }
  }
  return bulbs;
}
