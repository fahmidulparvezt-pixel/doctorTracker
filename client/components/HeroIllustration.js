export default function HeroIllustration() {
  return (
    <svg viewBox="0 0 520 420" role="img" aria-label="Doctor illustration" style={{ width: '100%', maxWidth: 520, height: 'auto' }}>
      <circle cx="260" cy="215" r="175" fill="#e1ebe4" />
      <circle cx="260" cy="215" r="130" fill="#cfdfd5" />
      <circle cx="70" cy="330" r="22" fill="#0f3d2e" opacity=".15" />
      <circle cx="465" cy="300" r="14" fill="#111" opacity=".12" />

      {/* floating heartbeat card */}
      <g transform="translate(45 80)">
        <rect width="150" height="78" rx="14" fill="#fbfaf6" stroke="#111" strokeWidth="2.5" />
        <circle cx="26" cy="26" r="9" fill="#0f3d2e" />
        <rect x="44" y="20" width="70" height="7" rx="3.5" fill="#111" opacity=".75" />
        <rect x="44" y="33" width="44" height="6" rx="3" fill="#111" opacity=".25" />
        <polyline points="14,60 40,60 50,46 62,72 74,54 84,60 136,60" fill="none" stroke="#0f3d2e" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* medical cross badge */}
      <g transform="translate(395 70)">
        <circle cx="35" cy="35" r="35" fill="#0f3d2e" />
        <rect x="29" y="14" width="12" height="42" rx="3" fill="#fbfaf6" />
        <rect x="14" y="29" width="42" height="12" rx="3" fill="#fbfaf6" />
      </g>

      {/* sparkles */}
      <g stroke="#0f3d2e" strokeWidth="3" strokeLinecap="round" opacity=".6">
        <path d="M120 250v18M111 259h18" />
        <path d="M430 215v14M423 222h14" />
        <path d="M205 62v12M199 68h12" />
      </g>

      {/* doctor body (coat) */}
      <path d="M165 420 C165 335 200 288 260 282 C320 288 355 335 355 420 Z" fill="#fbfaf6" stroke="#111" strokeWidth="3" strokeLinejoin="round" />
      <path d="M235 284 L260 334 L285 284 Z" fill="#0f3d2e" />
      <path d="M260 334 V420" stroke="#111" strokeWidth="2.5" opacity=".25" />
      <rect x="188" y="352" width="34" height="26" rx="5" fill="none" stroke="#111" strokeWidth="2.5" opacity=".35" />

      {/* neck + head */}
      <rect x="247" y="238" width="26" height="42" rx="10" fill="#d9a77c" />
      <circle cx="260" cy="200" r="44" fill="#e8bd96" />
      <path d="M214 198 C208 140 312 138 306 198 C296 172 228 172 214 198 Z" fill="#111" />
      <circle cx="244" cy="205" r="3.6" fill="#111" />
      <circle cx="276" cy="205" r="3.6" fill="#111" />
      <path d="M246 224 Q260 236 274 224" fill="none" stroke="#111" strokeWidth="3" strokeLinecap="round" />

      {/* stethoscope */}
      <path d="M238 284 C226 316 232 352 262 356 C286 358 292 336 280 326" fill="none" stroke="#111" strokeWidth="4" strokeLinecap="round" />
      <circle cx="279" cy="324" r="8" fill="#0f3d2e" stroke="#111" strokeWidth="3" />

      {/* clipboard */}
      <g transform="rotate(8 366 345)">
        <rect x="330" y="298" width="76" height="96" rx="9" fill="#0f3d2e" />
        <rect x="338" y="311" width="60" height="75" rx="5" fill="#fbfaf6" />
        <rect x="355" y="291" width="28" height="14" rx="5" fill="#111" />
        <rect x="346" y="324" width="44" height="5" rx="2.5" fill="#111" opacity=".7" />
        <rect x="346" y="337" width="36" height="5" rx="2.5" fill="#111" opacity=".35" />
        <rect x="346" y="350" width="44" height="5" rx="2.5" fill="#111" opacity=".35" />
        <path d="M346 368l6 6 12-13" fill="none" stroke="#0f3d2e" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <circle cx="334" cy="376" r="10" fill="#e8bd96" />
    </svg>
  );
}