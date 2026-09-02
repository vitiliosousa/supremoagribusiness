"use client";

import { useLanguage } from "../i18n/language-context";

const ORIGIN = { x: 258, y: 322 };

// Illustrative directions only — no specific trade lanes or destinations
// are asserted, since those are real facts this design cannot claim.
const ROUTES = [
  { x: 214, y: 372 },
  { x: 328, y: 66 },
  { x: 486, y: 188 },
  { x: 566, y: 236 },
  { x: 706, y: 146 },
];

export function ExportRouteMap() {
  const { t } = useLanguage();

  return (
    <svg
      viewBox="0 0 800 460"
      className="h-auto w-full"
      role="img"
      aria-label={t.exportacao.mapAlt}
    >
      <defs>
        <pattern id="dotgrid" width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="1.2" cy="1.2" r="1.2" fill="rgba(255,255,255,0.08)" />
        </pattern>
      </defs>

      <rect width="800" height="460" fill="url(#dotgrid)" />

      {ROUTES.map((d, i) => {
        const midX = (ORIGIN.x + d.x) / 2;
        const midY = Math.min(ORIGIN.y, d.y) - 70;
        return (
          <path
            key={i}
            d={`M ${ORIGIN.x} ${ORIGIN.y} Q ${midX} ${midY} ${d.x} ${d.y}`}
            fill="none"
            stroke="var(--gold-500)"
            strokeWidth="1.25"
            strokeLinecap="round"
            className="route-path"
            opacity="0.75"
          />
        );
      })}

      {ROUTES.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r="4" fill="var(--gold-300)" />
      ))}

      <circle cx={ORIGIN.x} cy={ORIGIN.y} r="7" fill="var(--gold-500)" />
      <circle
        cx={ORIGIN.x}
        cy={ORIGIN.y}
        r="13"
        fill="none"
        stroke="var(--gold-500)"
        strokeWidth="1"
        opacity="0.5"
      />
      <text
        x={ORIGIN.x}
        y={ORIGIN.y + 28}
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="12"
        fontWeight={500}
        letterSpacing="0.05em"
        fill="#ffffff"
      >
        {t.exportacao.mapLabel}
      </text>
    </svg>
  );
}
