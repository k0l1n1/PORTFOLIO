const ROLES: readonly string[] = ["ADMIN", "STAFF", "CUSTOMER"];

/** Revenue chart bars: heights from a shared baseline. */
const REVENUE_BARS: readonly number[] = [14, 22, 18, 30, 26, 36, 42, 34, 48, 40, 54, 46];

export function BrightloopVisual() {
  return (
    <svg viewBox="0 0 640 440" role="presentation" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="gridBrightloop" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="rgba(255,255,255,.06)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="640" height="440" fill="url(#gridBrightloop)" />

      <rect
        x="90"
        y="84"
        width="460"
        height="252"
        fill="#0d0d0d"
        stroke="rgba(255,255,255,.4)"
        strokeWidth="1.5"
      />
      <rect x="90" y="84" width="460" height="28" fill="rgba(255,255,255,.06)" />
      <circle cx="106" cy="98" r="3" fill="rgba(255,255,255,.5)" />
      <circle cx="118" cy="98" r="3" fill="rgba(255,255,255,.3)" />
      <circle cx="130" cy="98" r="3" fill="rgba(255,255,255,.2)" />
      <text
        x="150"
        y="102"
        fill="rgba(255,255,255,.6)"
        fontFamily="monospace"
        fontSize="10"
        letterSpacing="1.5"
      >
        BRIGHTLOOP — SUBSCRIPTIONS
      </text>

      {ROLES.map((role, index) => {
        const x = 112 + index * 150;
        const highlighted = index === 0;
        return (
          <g key={role}>
            <rect
              x={x}
              y="132"
              width={118}
              height="96"
              fill={highlighted ? "rgba(255,255,255,.08)" : "#111"}
              stroke={highlighted ? "#fff" : "rgba(255,255,255,.3)"}
              strokeWidth="1.5"
            />
            <text
              x={x + 14}
              y="152"
              fill={highlighted ? "#fff" : "rgba(255,255,255,.6)"}
              fontFamily="monospace"
              fontSize="9.5"
              letterSpacing="1.5"
            >
              {role}
            </text>
            <rect
              x={x + 14}
              y="168"
              width="66"
              height="6"
              fill={highlighted ? "rgba(255,255,255,.55)" : "rgba(255,255,255,.35)"}
            />
            <rect x={x + 14} y="180" width="90" height="5" fill="rgba(255,255,255,.16)" />
            <rect
              x={x + 14}
              y="196"
              width="90"
              height="20"
              fill="none"
              stroke="rgba(255,255,255,.2)"
              strokeWidth="1"
            />
            <rect x={x + 22} y="204" width="44" height="4" fill="rgba(255,255,255,.3)" />
          </g>
        );
      })}

      {/* Revenue chart */}
      <text
        x="112"
        y="262"
        fill="rgba(255,255,255,.5)"
        fontFamily="monospace"
        fontSize="9"
        letterSpacing="1.5"
      >
        MONTHLY REVENUE
      </text>
      <line x1="112" y1="318" x2="326" y2="318" stroke="rgba(255,255,255,.35)" strokeWidth="1" />
      {REVENUE_BARS.map((height, index) => (
        <rect
          key={index}
          x={112 + index * 18}
          y={318 - height}
          width="10"
          height={height}
          fill={index === REVENUE_BARS.length - 1 ? "#fff" : "rgba(255,255,255,.45)"}
        />
      ))}

      {/* Invoice row */}
      <rect
        x="354"
        y="264"
        width="176"
        height="54"
        fill="#111"
        stroke="rgba(255,255,255,.3)"
        strokeWidth="1"
      />
      <text
        x="368"
        y="286"
        fill="rgba(255,255,255,.55)"
        fontFamily="monospace"
        fontSize="9"
        letterSpacing="1.2"
      >
        INVOICE #0249
      </text>
      <text x="368" y="304" fill="#fff" fontFamily="monospace" fontSize="11" letterSpacing="1">
        PAID — PDF
      </text>

      <text
        x="60"
        y="44"
        fill="rgba(255,255,255,.55)"
        fontFamily="monospace"
        fontSize="11"
        letterSpacing="2"
      >
        SAAS // SUBSCRIPTIONS + AI
      </text>
      <text
        x="470"
        y="404"
        fill="rgba(255,255,255,.55)"
        fontFamily="monospace"
        fontSize="11"
        letterSpacing="2"
      >
        PLAN — 07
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
