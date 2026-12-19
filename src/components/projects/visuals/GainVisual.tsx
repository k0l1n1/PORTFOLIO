export function GainVisual() {
  return (
    <svg viewBox="0 0 640 440" role="presentation" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="gridGain" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="rgba(255,255,255,.06)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="640" height="440" fill="url(#gridGain)" />
      <rect
        x="120"
        y="60"
        width="400"
        height="300"
        fill="#0d0d0d"
        stroke="rgba(255,255,255,.35)"
        strokeWidth="1.5"
      />
      <rect x="120" y="60" width="400" height="28" fill="rgba(255,255,255,.06)" />
      <circle cx="136" cy="74" r="3" fill="rgba(255,255,255,.5)" />
      <circle cx="148" cy="74" r="3" fill="rgba(255,255,255,.3)" />
      <circle cx="160" cy="74" r="3" fill="rgba(255,255,255,.2)" />
      <text
        x="180"
        y="78"
        fill="rgba(255,255,255,.6)"
        fontFamily="monospace"
        fontSize="10"
        letterSpacing="1.5"
      >
        PERSONAL GAIN — TRACKER
      </text>
      <circle cx="220" cy="170" r="44" fill="none" stroke="rgba(255,255,255,.15)" strokeWidth="8" />
      <circle
        cx="220"
        cy="170"
        r="44"
        fill="none"
        stroke="#fff"
        strokeWidth="8"
        strokeDasharray="190 276"
        strokeLinecap="round"
        transform="rotate(-90 220 170)"
      />
      <text x="220" y="175" fill="#fff" fontFamily="monospace" fontSize="15" textAnchor="middle">
        68%
      </text>
      <text
        x="220"
        y="236"
        fill="rgba(255,255,255,.5)"
        fontFamily="monospace"
        fontSize="10"
        textAnchor="middle"
        letterSpacing="1.5"
      >
        FITNESS
      </text>
      <circle cx="330" cy="170" r="44" fill="none" stroke="rgba(255,255,255,.15)" strokeWidth="8" />
      <circle
        cx="330"
        cy="170"
        r="44"
        fill="none"
        stroke="#fff"
        strokeWidth="8"
        strokeDasharray="150 276"
        strokeLinecap="round"
        transform="rotate(-90 330 170)"
      />
      <text x="330" y="175" fill="#fff" fontFamily="monospace" fontSize="15" textAnchor="middle">
        54%
      </text>
      <text
        x="330"
        y="236"
        fill="rgba(255,255,255,.5)"
        fontFamily="monospace"
        fontSize="10"
        textAnchor="middle"
        letterSpacing="1.5"
      >
        HEALTH
      </text>
      <g fill="rgba(255,255,255,.5)">
        <rect x="404" y="214" width="10" height="30" />
        <rect x="420" y="196" width="10" height="48" />
        <rect x="436" y="178" width="10" height="66" />
        <rect x="452" y="150" width="10" height="94" />
        <rect x="468" y="164" width="10" height="80" />
        <rect x="484" y="138" width="10" height="106" />
      </g>
      <line x1="396" y1="246" x2="502" y2="246" stroke="rgba(255,255,255,.35)" strokeWidth="1" />
      <line x1="150" y1="290" x2="490" y2="290" stroke="rgba(255,255,255,.1)" strokeWidth="1" />
      <line x1="150" y1="316" x2="490" y2="316" stroke="rgba(255,255,255,.1)" strokeWidth="1" />
      <rect x="150" y="298" width="90" height="12" fill="rgba(255,255,255,.3)" />
      <rect x="252" y="298" width="140" height="12" fill="rgba(255,255,255,.18)" />
      <text
        x="60"
        y="44"
        fill="rgba(255,255,255,.55)"
        fontFamily="monospace"
        fontSize="11"
        letterSpacing="2"
      >
        DESKTOP // JAVA SWING
      </text>
      <text
        x="470"
        y="404"
        fill="rgba(255,255,255,.55)"
        fontFamily="monospace"
        fontSize="11"
        letterSpacing="2"
      >
        TRACK — 02
      </text>
      <path
        d="M40 40h20M40 40v20M600 40h-20M600 40v20M40 400h20M40 400v-20M600 400h-20M600 400v-20"
        stroke="rgba(255,255,255,.6)"
        strokeWidth="1.5"
        fill="none"
      />
    </svg>
  );
}
