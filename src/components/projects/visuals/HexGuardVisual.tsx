export function HexGuardVisual() {
  return (
    <svg viewBox="0 0 640 440" role="presentation" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="gridHexGuard" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="rgba(255,255,255,.06)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="640" height="440" fill="url(#gridHexGuard)" />
      <polygon
        points="320,70 430,134 430,262 320,326 210,262 210,134"
        fill="rgba(255,255,255,.03)"
        stroke="rgba(255,255,255,.7)"
        strokeWidth="1.5"
      />
      <polygon
        points="320,104 401,151 401,245 320,292 239,245 239,151"
        fill="none"
        stroke="rgba(255,255,255,.25)"
        strokeWidth="1"
        strokeDasharray="4 6"
      />
      <circle
        cx="320"
        cy="198"
        r="38"
        fill="none"
        stroke="rgba(255,255,255,.85)"
        strokeWidth="1.5"
      />
      <path
        d="M302 198l12 12 24-26"
        fill="none"
        stroke="#fff"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1="120" y1="198" x2="200" y2="198" stroke="rgba(255,255,255,.3)" strokeWidth="1" />
      <line x1="440" y1="198" x2="520" y2="198" stroke="rgba(255,255,255,.3)" strokeWidth="1" />
      <rect x="60" y="52" width="110" height="1" fill="rgba(255,255,255,.4)" />
      <rect x="470" y="387" width="110" height="1" fill="rgba(255,255,255,.4)" />
      <text
        x="60"
        y="44"
        fill="rgba(255,255,255,.55)"
        fontFamily="monospace"
        fontSize="11"
        letterSpacing="2"
      >
        MEDIA // AUTHENTICITY
      </text>
      <text
        x="470"
        y="404"
        fill="rgba(255,255,255,.55)"
        fontFamily="monospace"
        fontSize="11"
        letterSpacing="2"
      >
        SCAN — 01
      </text>
      <path
        d="M40 40h20M40 40v20M600 40h-20M600 40v20M40 400h20M40 400v-20M600 400h-20M600 400v-20"
        stroke="rgba(255,255,255,.6)"
        strokeWidth="1.5"
        fill="none"
      />
      <line x1="210" y1="198" x2="430" y2="198" stroke="rgba(255,255,255,.12)" strokeWidth="1" />
    </svg>
  );
}
