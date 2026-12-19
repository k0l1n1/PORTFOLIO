/** Live chat message bars: [x, height]. Two spike clusters on a calm baseline. */
const CHAT_BARS: readonly (readonly [number, number])[] = [
  [86, 16],
  [102, 20],
  [118, 14],
  [134, 24],
  [150, 18],
  [166, 22],
  [182, 20],
  [198, 26],
  [214, 30],
  [230, 70],
  [246, 118],
  [262, 92],
  [278, 44],
  [294, 30],
  [310, 26],
  [326, 32],
  [342, 24],
  [358, 28],
  [374, 34],
  [390, 30],
  [406, 40],
  [422, 86],
  [438, 132],
  [454, 104],
  [470, 52],
  [486, 34],
  [502, 28],
  [518, 30],
  [534, 26],
  [550, 24],
];

export function ClipMaxVisual() {
  return (
    <svg viewBox="0 0 640 440" role="presentation" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="gridClipMax" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="rgba(255,255,255,.06)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="640" height="440" fill="url(#gridClipMax)" />
      <line x1="70" y1="290" x2="430" y2="290" stroke="rgba(255,255,255,.35)" strokeWidth="1" />
      <line
        x1="70"
        y1="210"
        x2="430"
        y2="210"
        stroke="rgba(255,255,255,.35)"
        strokeWidth="1"
        strokeDasharray="5 5"
      />
      <text
        x="70"
        y="198"
        fill="rgba(255,255,255,.5)"
        fontFamily="monospace"
        fontSize="9"
        letterSpacing="1.5"
      >
        SPIKE THRESHOLD
      </text>
      <g fill="rgba(255,255,255,.55)">
        {CHAT_BARS.map(([x, height]) => (
          <rect key={x} x={x} y={290 - height} width="9" height={height} />
        ))}
      </g>
      <rect
        x="232"
        y="164"
        width="76"
        height="126"
        fill="rgba(255,255,255,.08)"
        stroke="#fff"
        strokeWidth="1.5"
      />
      <text
        x="270"
        y="154"
        fill="#fff"
        fontFamily="monospace"
        fontSize="9"
        letterSpacing="1.5"
        textAnchor="middle"
      >
        SPIKE
      </text>
      <rect
        x="352"
        y="112"
        width="108"
        height="192"
        fill="#0d0d0d"
        stroke="rgba(255,255,255,.65)"
        strokeWidth="1.5"
      />
      <rect x="352" y="112" width="108" height="18" fill="#fff" />
      <text
        x="406"
        y="125"
        fill="#080808"
        fontFamily="monospace"
        fontSize="9"
        fontWeight="bold"
        textAnchor="middle"
      >
        CLIP 9:16
      </text>
      <polygon points="392,196 426,216 392,236" fill="#fff" />
      <rect x="366" y="270" width="80" height="1" fill="rgba(255,255,255,.25)" />
      <rect x="366" y="280" width="54" height="6" fill="rgba(255,255,255,.35)" />
      <rect x="366" y="292" width="70" height="6" fill="rgba(255,255,255,.15)" />
      <text
        x="70"
        y="322"
        fill="rgba(255,255,255,.5)"
        fontFamily="monospace"
        fontSize="9"
        letterSpacing="1.5"
      >
        LIVE CHAT VELOCITY // 10S BUCKETS
      </text>
      <text
        x="60"
        y="44"
        fill="rgba(255,255,255,.55)"
        fontFamily="monospace"
        fontSize="11"
        letterSpacing="2"
      >
        PYTHON // LIVE STREAM CLIPPER
      </text>
      <text
        x="470"
        y="404"
        fill="rgba(255,255,255,.55)"
        fontFamily="monospace"
        fontSize="11"
        letterSpacing="2"
      >
        CLIP — 05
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
