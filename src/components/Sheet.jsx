import { motion } from "motion/react";
import { Garland, Holly } from "./Decorations.jsx";

const TAGS = { main: motion.main, section: motion.section };

/** Une page de l'app : feuille à bord sucre d'orge, guirlande, titre et houx. Glisse en douceur à l'affichage. */
export function Sheet({ as = "section", id, hidden, className = "", title, subtitle, corner, children }) {
  const Tag = TAGS[as];
  return (
    <Tag
      className={`sheet ${className}`.trim()}
      id={id}
      hidden={hidden}
      initial={false}
      animate={hidden ? { opacity: 0, y: 18, scale: 0.98 } : { opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
    >
      <Garland />
      <h1>{title}</h1>
      {corner}
      <p className="sub">{subtitle}</p>
      <Holly />
      {children}
    </Tag>
  );
}
