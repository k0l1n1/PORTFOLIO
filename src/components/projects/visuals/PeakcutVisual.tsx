/** Waveform bars: [x, y1, y2]. */
const WAVEFORM_BARS: readonly (readonly [number, number, number])[] = [
  [70, 170, 190],
  [86, 150, 210],
  [102, 176, 184],
  [118, 140, 220],
  [134, 162, 198],
  [150, 128, 232],
  [166, 156, 204],
  [182, 146, 214],
  [198, 170, 190],
  [214, 120, 240],
  [230, 158, 202],
  [246, 134, 226],
  [262, 152, 208],
  [278, 172, 188],
  [294, 112, 248],
  [310, 150, 210],
  [326, 136, 224],
  [342, 164, 196],
  [358, 122, 238],
  [374, 154, 206],
  [390, 142, 218],
  [406, 174, 186],
  [422, 132, 228],
  [438, 158, 202],
  [454, 148, 212],
  [470, 166, 194],
  [486, 138, 222],
  [502, 160, 200],
  [518, 172, 188],
  [534, 146, 214],
  [550, 164, 196],
  [566, 152, 208],
];

export function PeakcutVisual() {
  return (
    <svg viewBox="0 0 640 440" role="presentation" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="gridPeakcut" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="rgba(255,255,255,.06)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="640" height="440" fill="url(#gridPeakcut)" />
      <g stroke="rgba(255,255,255,.55)" strokeWidth="2" strokeLinecap="round">
        {WAVEFORM_BARS.map(([x, y1, y2]) => (
          <line key={x} x1={x} y1={y1} x2={x} y2={y2} />
        ))}
      </g>
      <rect
        x="270"
        y="96"
        width="48"
        height="176"
        fill="rgba(255,255,255,.12)"
        stroke="#fff"
        strokeWidth="1.5"
      />
      <rect x="270" y="96" width="48" height="20" fill="#fff" />
      <text
        x="294"
        y="110"
        fill="#080808"
        fontFamily="monospace"
        fontSize="9"
        textAnchor="middle"
        fontWeight="bold"
      >
        CLIP 01
      </text>
      <rect
        x="396"
        y="96"
        width="132"
        height="176"
        fill="rgba(255,255,255,.06)"
        stroke="rgba(255,255,255,.55)"
        strokeWidth="1"
        strokeDasharray="5 5"
      />
      <text
        x="462"
        y="110"
        fill="rgba(255,255,255,.7)"
        fontFamily="monospace"
        fontSize="9"
        textAnchor="middle"
      >
        HIGHLIGHT 02
      </text>
      <line x1="60" y1="290" x2="580" y2="290" stroke="rgba(255,255,255,.35)" strokeWidth="1" />
      <circle cx="70" cy="290" r="4" fill="#fff" />
      <circle cx="320" cy="290" r="4" fill="#fff" />
      <text
        x="60"
        y="316"
        fill="rgba(255,255,255,.5)"
        fontFamily="monospace"
        fontSize="10"
        letterSpacing="1.5"
      >
        00:00
      </text>
      <text
        x="300"
        y="316"
        fill="rgba(255,255,255,.5)"
        fontFamily="monospace"
        fontSize="10"
        letterSpacing="1.5"
      >
        02:14
      </text>
      <text
        x="538"
        y="316"
        fill="rgba(255,255,255,.5)"
        fontFamily="monospace"
        fontSize="10"
        letterSpacing="1.5"
      >
        END
      </text>
      <text
        x="60"
        y="44"
        fill="rgba(255,255,255,.55)"
        fontFamily="monospace"
        fontSize="11"
        letterSpacing="2"
      >
        AI // VIDEO ANALYSIS
      </text>
      <text
        x="470"
        y="404"
        fill="rgba(255,255,255,.55)"
        fontFamily="monospace"
        fontSize="11"
        letterSpacing="2"
      >
        CLIP — 03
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
