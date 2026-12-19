const TRACKING_STEPS: readonly (readonly [string, number])[] = [
  ["ORDER PLACED", 184],
  ["KITCHEN", 224],
  ["ON THE WAY", 264],
  ["DELIVERED", 304],
];

export function MilletVisual() {
  return (
    <svg viewBox="0 0 640 440" role="presentation" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="gridMillet" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="rgba(255,255,255,.06)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="640" height="440" fill="url(#gridMillet)" />

      {/* Menu and ordering panel */}
      <rect
        x="82"
        y="84"
        width="224"
        height="286"
        fill="#0d0d0d"
        stroke="rgba(255,255,255,.4)"
        strokeWidth="1.5"
      />
      <rect x="82" y="84" width="224" height="30" fill="rgba(255,255,255,.06)" />
      <text
        x="98"
        y="103"
        fill="rgba(255,255,255,.65)"
        fontFamily="monospace"
        fontSize="10"
        letterSpacing="1.5"
      >
        MILLET CAFE
      </text>

      <circle
        cx="112"
        cy="148"
        r="12"
        fill="none"
        stroke="rgba(255,255,255,.5)"
        strokeWidth="1.5"
      />
      <rect x="136" y="141" width="110" height="6" fill="rgba(255,255,255,.45)" />
      <rect x="136" y="153" width="74" height="5" fill="rgba(255,255,255,.2)" />
      <line x1="98" y1="180" x2="290" y2="180" stroke="rgba(255,255,255,.1)" strokeWidth="1" />

      <circle
        cx="112"
        cy="208"
        r="12"
        fill="none"
        stroke="rgba(255,255,255,.5)"
        strokeWidth="1.5"
      />
      <rect x="136" y="201" width="92" height="6" fill="rgba(255,255,255,.45)" />
      <rect x="136" y="213" width="120" height="5" fill="rgba(255,255,255,.2)" />
      <line x1="98" y1="240" x2="290" y2="240" stroke="rgba(255,255,255,.1)" strokeWidth="1" />

      <circle
        cx="112"
        cy="268"
        r="12"
        fill="none"
        stroke="rgba(255,255,255,.5)"
        strokeWidth="1.5"
      />
      <rect x="136" y="261" width="124" height="6" fill="rgba(255,255,255,.45)" />
      <rect x="136" y="273" width="60" height="5" fill="rgba(255,255,255,.2)" />

      <rect x="98" y="318" width="192" height="34" fill="#fff" />
      <text
        x="194"
        y="339"
        fill="#080808"
        fontFamily="monospace"
        fontSize="10"
        fontWeight="bold"
        letterSpacing="2"
        textAnchor="middle"
      >
        ORDER NOW
      </text>

      {/* Order tracking card */}
      <rect
        x="352"
        y="128"
        width="208"
        height="204"
        fill="#111"
        stroke="rgba(255,255,255,.35)"
        strokeWidth="1.5"
      />
      <text
        x="368"
        y="152"
        fill="rgba(255,255,255,.55)"
        fontFamily="monospace"
        fontSize="9"
        letterSpacing="1.5"
      >
        ORDER TRACKING
      </text>
      <line x1="376" y1="184" x2="376" y2="304" stroke="rgba(255,255,255,.25)" strokeWidth="1" />
      {TRACKING_STEPS.map(([label, y], index) => {
        const isLast = index === TRACKING_STEPS.length - 1;
        return (
          <g key={label}>
            <circle
              cx="376"
              cy={y - 3}
              r={isLast ? 5 : 3.5}
              fill={isLast ? "#fff" : "#080808"}
              stroke="#fff"
              strokeWidth="1.5"
            />
            <text
              x="392"
              y={y}
              fill={isLast ? "#fff" : "rgba(255,255,255,.6)"}
              fontFamily="monospace"
              fontSize="9.5"
              letterSpacing="1.2"
            >
              {label}
            </text>
          </g>
        );
      })}

      <text
        x="60"
        y="44"
        fill="rgba(255,255,255,.55)"
        fontFamily="monospace"
        fontSize="11"
        letterSpacing="2"
      >
        DELIVERY // MILLET CAFE
      </text>
      <text
        x="470"
        y="404"
        fill="rgba(255,255,255,.55)"
        fontFamily="monospace"
        fontSize="11"
        letterSpacing="2"
      >
        ORDER — 06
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
