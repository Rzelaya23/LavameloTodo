const BODY_PATH =
  "M62 178 C62 158 76 146 100 141 L128 136 C168 129 206 126 236 124 C262 96 296 82 336 80 C382 78 424 90 452 112 C486 120 524 130 556 140 C578 147 588 158 586 170 C585 179 577 183 564 183 L522 183 A52 52 0 0 0 418 183 L224 183 A52 52 0 0 0 120 183 L86 183 C72 183 62 181 62 178 Z";

export default function CarSheen({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 640 250"
      role="img"
      aria-label="Silueta de un auto recién detallado con un reflejo de luz recorriendo la carrocería"
      className={className}
    >
      <defs>
        <linearGradient id="bodyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#16395c" />
          <stop offset="1" stopColor="#0b2338" />
        </linearGradient>
        <linearGradient id="sheenGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#bfe9f7" stopOpacity="0" />
          <stop offset="0.5" stopColor="#bfe9f7" stopOpacity="0.55" />
          <stop offset="1" stopColor="#bfe9f7" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="groundGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#4fc3e8" stopOpacity="0" />
          <stop offset="0.5" stopColor="#4fc3e8" stopOpacity="0.35" />
          <stop offset="1" stopColor="#4fc3e8" stopOpacity="0" />
        </linearGradient>
        <clipPath id="carBodyClip">
          <path d={BODY_PATH} />
        </clipPath>
      </defs>

      {/* Carrocería */}
      <path d={BODY_PATH} fill="url(#bodyGrad)" />
      {/* Línea de cintura: highlight sutil del contorno superior */}
      <path
        d="M128 136 C168 129 206 126 236 124 C262 96 296 82 336 80 C382 78 424 90 452 112"
        fill="none"
        stroke="#bfe9f7"
        strokeOpacity="0.25"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Ventanas */}
      <path
        d="M258 120 C280 97 306 89 334 87 L334 120 Z"
        fill="#153452"
        stroke="#bfe9f7"
        strokeOpacity="0.15"
      />
      <path
        d="M346 87 C382 88 414 97 438 114 L440 120 L346 120 Z"
        fill="#153452"
        stroke="#bfe9f7"
        strokeOpacity="0.15"
      />
      {/* Manija */}
      <rect x="330" y="136" width="26" height="4" rx="2" fill="#bfe9f7" opacity="0.2" />

      {/* Barrido de brillo (clippeado a la carrocería, animado con CSS) */}
      <g clipPath="url(#carBodyClip)">
        <g className="sheen-band">
          <rect
            x="-40"
            y="-30"
            width="120"
            height="320"
            fill="url(#sheenGrad)"
            transform="skewX(-18)"
          />
        </g>
      </g>

      {/* Ruedas */}
      <g>
        <circle cx="172" cy="186" r="32" fill="#050e17" />
        <circle cx="172" cy="186" r="13" fill="none" stroke="#a9c1d4" strokeOpacity="0.5" strokeWidth="3" />
        <circle cx="470" cy="186" r="32" fill="#050e17" />
        <circle cx="470" cy="186" r="13" fill="none" stroke="#a9c1d4" strokeOpacity="0.5" strokeWidth="3" />
      </g>

      {/* Piso mojado: línea de reflejo bajo el auto */}
      <rect x="40" y="228" width="560" height="2" rx="1" fill="url(#groundGrad)" />
    </svg>
  );
}
