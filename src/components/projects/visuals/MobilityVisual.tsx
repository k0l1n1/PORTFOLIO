export function MobilityVisual() {
  return (
    <svg viewBox="0 0 640 440" role="presentation" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="gridMobility" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="rgba(255,255,255,.06)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="640" height="440" fill="url(#gridMobility)" />
      <path
        d="M90 330 C160 300 150 210 230 196 S330 250 400 180 S470 96 550 110"
        fill="none"
        stroke="rgba(255,255,255,.25)"
        strokeWidth="1.5"
        strokeDasharray="3 7"
      />
      <path
        d="M90 330 C150 260 220 280 300 240 S420 170 550 110"
        fill="none"
        stroke="#fff"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="90" cy="330" r="9" fill="#080808" stroke="#fff" strokeWidth="2.5" />
      <circle cx="300" cy="240" r="9" fill="#080808" stroke="#fff" strokeWidth="2.5" />
      <circle cx="550" cy="110" r="13" fill="#fff" />
      <circle cx="550" cy="110" r="24" fill="none" stroke="rgba(255,255,255,.35)" strokeWidth="1" />
      <circle cx="550" cy="110" r="38" fill="none" stroke="rgba(255,255,255,.15)" strokeWidth="1" />
      <text
        x="78"
        y="362"
        fill="rgba(255,255,255,.55)"
        fontFamily="monospace"
        fontSize="10"
        letterSpacing="1.5"
      >
        PICKUP
      </text>
      <text
        x="278"
        y="274"
        fill="rgba(255,255,255,.55)"
        fontFamily="monospace"
        fontSize="10"
        letterSpacing="1.5"
      >
        TRANSIT
      </text>
      <text
        x="504"
        y="158"
        fill="rgba(255,255,255,.55)"
        fontFamily="monospace"
        fontSize="10"
        letterSpacing="1.5"
      >
        DROP
      </text>
      <rect
        x="380"
        y="230"
        width="190"
        height="140"
        fill="#111"
        stroke="rgba(255,255,255,.4)"
        strokeWidth="1.5"
      />
      <text
        x="398"
        y="258"
        fill="rgba(255,255,255,.55)"
        fontFamily="monospace"
        fontSize="10"
        letterSpacing="1.5"
      >
        PAYMENT
      </text>
      <text x="398" y="292" fill="#fff" fontFamily="monospace" fontSize="24">
        ₹ — — . — —
      </text>
      <rect x="398" y="312" width="154" height="1" fill="rgba(255,255,255,.2)" />
      <rect x="398" y="328" width="90" height="8" fill="rgba(255,255,255,.4)" />
      <rect x="398" y="344" width="120" height="8" fill="rgba(255,255,255,.18)" />
      <text
        x="60"
        y="44"
        fill="rgba(255,255,255,.55)"
        fontFamily="monospace"
        fontSize="11"
        letterSpacing="2"
      >
        MOBILITY // TRANSPORT + PAYMENT
      </text>
      <text
        x="470"
        y="404"
        fill="rgba(255,255,255,.55)"
        fontFamily="monospace"
        fontSize="11"
        letterSpacing="2"
      >
        ROUTE — 04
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
