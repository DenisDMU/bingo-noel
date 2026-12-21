import { VIEW_H, VIEW_W, bulbShape, garlandRows, wirePath } from "./garlandShape.js";

/** Guirlande lumineuse animée : les ampoules s'allument en vague le long du fil. */
export function Garland({ colors }) {
  if (!colors.length) return null;
  const rows = garlandRows();
  let n = 0;
  return (
    <svg className="garland-svg" viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} aria-hidden="true">
      <defs>
        <radialGradient id="bulb-shine" cx="35%" cy="30%" r="70%">
          <stop offset="0" stopColor="#fff" stopOpacity=".9" />
          <stop offset=".35" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      {rows.map((points, r) => (
        <g key={r}>
          <path d={wirePath(points)} fill="none" stroke="#173b25" strokeWidth="1.6" strokeLinecap="round" />
          {bulbShape(points).map(({ x, y, angle }) => {
            const i = n++;
            const color = colors[i % colors.length];
            return (
              <g key={i} transform={`translate(${x} ${y + 1}) rotate(${angle})`}>
                <rect x="-1.7" y="-0.5" width="3.4" height="3" rx="0.8" fill="#1f5a37" />
                <g className="bulb" style={{ "--c": color, animationDelay: `${(i % 8) * 0.18}s` }}>
                  <circle cy="7" r="7" fill={color} opacity=".35" className="halo" />
                  <path d="M0 2.4c-2.6 0-3.6 2.6-3.6 4.6 0 2.6 1.8 4.8 3.6 5.6 1.8-.8 3.6-3 3.6-5.6 0-2-1-4.6-3.6-4.6Z" fill={color} />
                  <path d="M0 2.4c-2.6 0-3.6 2.6-3.6 4.6 0 2.6 1.8 4.8 3.6 5.6 1.8-.8 3.6-3 3.6-5.6 0-2-1-4.6-3.6-4.6Z" fill="url(#bulb-shine)" />
                </g>
              </g>
            );
          })}
        </g>
      ))}
    </svg>
  );
}
