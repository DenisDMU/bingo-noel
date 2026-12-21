const BULBS = [
  [48, 64, "#e0364d"],
  [72, 78, "#d9a520"],
  [40, 100, "#fff6e8"],
  [78, 104, "#e0364d"],
  [58, 94, "#6fbf8a"],
  [30, 126, "#d9a520"],
  [90, 126, "#fff6e8"],
  [60, 118, "#e0364d"],
];

/** Sapin avec boules qui clignotent et étoile qui scintille. */
export function ChristmasTree() {
  return (
    <svg className="tree" width="120" height="150" viewBox="0 0 120 150" aria-hidden="true">
      <rect x="52" y="124" width="16" height="18" rx="2" fill="#6b4a2e" />
      <path d="M60 22 L100 74 H82 L108 106 H86 L114 132 H6 L34 106 H12 L38 74 H20Z" fill="var(--green)" />
      <path d="M30 92 Q60 104 92 86 M22 120 Q60 132 100 114" fill="none" stroke="#d9a520" strokeWidth="2.4" />
      {BULBS.map(([cx, cy, fill]) => (
        <circle key={`${cx}-${cy}`} className="bulb" cx={cx} cy={cy} r="4.5" fill={fill} />
      ))}
      <path className="star" d="M60 4 L64.5 13.5 L75 14.5 L67 21.5 L69.5 32 L60 26.5 L50.5 32 L53 21.5 L45 14.5 L55.5 13.5Z" fill="#d9a520" />
    </svg>
  );
}
