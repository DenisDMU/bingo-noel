// Décorations SVG partagées : le houx et la guirlande lumineuse.

/** Symboles SVG définis une seule fois pour toute la page. */
export function SvgDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <symbol id="leaf" viewBox="-2 -11 44 22">
          <path d="M0,0 C6,-6 10,-4 14,-9 C18,-4 24,-6 28,-1 C32,-6 38,-4 41,0 C38,4 32,6 28,1 C24,6 18,4 14,9 C10,4 6,6 0,0Z" fill="var(--green)" />
          <path d="M2,0 H36" stroke="var(--paper)" strokeWidth="1" opacity=".5" />
        </symbol>
        <symbol id="holly" viewBox="-85 -25 170 50">
          <g transform="rotate(-22)"><use href="#leaf" x="-45" y="-11" width="44" height="22" /></g>
          <g transform="rotate(22)"><use href="#leaf" x="1" y="-11" width="44" height="22" /></g>
          <circle cx="-7" cy="3" r="6" fill="var(--red)" />
          <circle cx="7" cy="3" r="6" fill="var(--red)" />
          <circle cx="0" cy="-5" r="6" fill="var(--red)" />
          <circle cx="-8.5" cy="1" r="1.6" fill="#fff6e8" opacity=".6" />
          <circle cx="5.5" cy="1" r="1.6" fill="#fff6e8" opacity=".6" />
          <circle cx="-1.5" cy="-7" r="1.6" fill="#fff6e8" opacity=".6" />
        </symbol>
      </defs>
    </svg>
  );
}

export function Holly() {
  return (
    <svg className="holly" width="170" height="50" aria-hidden="true">
      <use href="#holly" />
    </svg>
  );
}

const BULB_COLORS = ["#e0364d", "#d9a520", "#2e9b5a", "#3a8fd9", "#f5ecd6"];
const BULBS = Array.from({ length: 13 }, (_, i) => {
  const x = 11 + i * 23;
  const u = (x % 150) / 150;
  return { x, y: 4 + 36 * u * (1 - u), color: BULB_COLORS[i % BULB_COLORS.length] };
});

export function Garland() {
  return (
    <svg className="garland" viewBox="0 0 300 28" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <path d="M0 4 Q75 22 150 4 Q225 22 300 4" fill="none" stroke="#2f4a2f" strokeWidth="1.4" />
      {BULBS.map(({ x, y, color }) => (
        <g className="b" key={x}>
          <rect x={x - 2} y={y - 1} width="4" height="3.5" rx="1" fill="#55604f" />
          <ellipse cx={x} cy={y + 7} rx="3.8" ry="5.2" fill={color} />
          <ellipse cx={x - 1.2} cy={y + 5} rx="1" ry="1.6" fill="#fff" opacity=".55" />
        </g>
      ))}
    </svg>
  );
}
