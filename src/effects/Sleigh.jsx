import { forwardRef } from "react";

/** Le Père Noël, son traîneau et deux rennes. Déplacé par le moteur de particules. */
export const Sleigh = forwardRef(function Sleigh(_props, ref) {
  return (
    <svg ref={ref} className="sleigh" viewBox="0 0 250 90" aria-hidden="true">
      <path d="M92 44 Q130 30 160 36 Q190 30 214 26" fill="none" stroke="#d9a520" strokeWidth="1.6" />
      <g fill="#8a5a3b" stroke="#8a5a3b" strokeLinecap="round">
        <ellipse cx="160" cy="44" rx="15" ry="7.5" stroke="none" />
        <path d="M172 40 L178 30" strokeWidth="5" />
        <ellipse cx="181" cy="28" rx="6.5" ry="4.5" stroke="none" />
        <path d="M150 49 L142 58 M155 50 L152 61 M167 49 L175 56 M171 48 L181 52" strokeWidth="2.6" fill="none" />
        <path d="M179 24 L176 15 M177 18 L172 16 M183 24 L186 15 M185 18 L190 16" stroke="#5b3a25" strokeWidth="1.6" fill="none" />
        <circle cx="187" cy="28" r="1.6" fill="#3a1a1a" stroke="none" />
      </g>
      <g fill="#9b6845" stroke="#9b6845" strokeLinecap="round">
        <ellipse cx="205" cy="36" rx="15" ry="7.5" stroke="none" />
        <path d="M217 32 L223 22" strokeWidth="5" />
        <ellipse cx="226" cy="20" rx="6.5" ry="4.5" stroke="none" />
        <path d="M195 41 L187 50 M200 42 L197 53 M212 41 L220 48 M216 40 L226 44" strokeWidth="2.6" fill="none" />
        <path d="M224 16 L221 7 M222 10 L217 8 M228 16 L231 7 M230 10 L235 8" stroke="#5b3a25" strokeWidth="1.6" fill="none" />
        <circle cx="233" cy="20" r="3" fill="#e0364d" stroke="#fff6e8" strokeWidth=".8" />
      </g>
      <circle cx="30" cy="34" r="13" fill="#6b4a2e" />
      <path d="M22 24 Q30 18 38 24" stroke="#d9a520" strokeWidth="2" fill="none" />
      <rect x="24" y="20" width="9" height="8" rx="1.5" fill="#1f5a37" />
      <rect x="34" y="22" width="7" height="7" rx="1.5" fill="#c3112b" />
      <circle cx="64" cy="30" r="13" fill="#c3112b" />
      <circle cx="66" cy="13" r="7" fill="#f2c9a5" />
      <path d="M58 14 Q66 30 74 14 Q66 20 58 14Z" fill="#fff6e8" />
      <path d="M59 10 Q66 -1 76 6 L80 12 Z" fill="#c3112b" />
      <rect x="58" y="8" width="17" height="4" rx="2" fill="#fff6e8" />
      <circle cx="81" cy="13" r="2.6" fill="#fff6e8" />
      <circle cx="68" cy="12" r="1" fill="#3a1a1a" />
      <path d="M8 42 Q8 32 20 32 L30 46 L88 46 Q100 46 98 40 L104 40 Q106 60 86 60 L22 60 Q8 60 8 42Z" fill="#b80f28" stroke="#8a0a1d" strokeWidth="1" />
      <path d="M20 52 L92 52" stroke="#d9a520" strokeWidth="2" />
      <path d="M30 60 L28 68 M78 60 L80 68" stroke="#d9a520" strokeWidth="2.4" />
      <path d="M6 68 L100 68 Q112 68 112 60" fill="none" stroke="#d9a520" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
});
