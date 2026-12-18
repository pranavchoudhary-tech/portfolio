import { motion } from 'framer-motion'

// Hero illustration: laptop with Express code, an Arduino and a hovering drone. Plain SVG.
const hover = { y: [0, -9, 0] }
const hoverTiming = { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
// Seen from the side, a spinning propeller looks like it shrinks and grows
const spin = { scaleX: [1, 0.15, 1] }
const spinTiming = { duration: 0.18, repeat: Infinity, ease: 'linear' }
const propStyle = { transformBox: 'fill-box', transformOrigin: 'center' }

const code = [
  [['#ff8fab', 'const '], ['#eef7f2', 'app = express();']],
  [['#ff8fab', 'app'], ['#eef7f2', '.get('], ['#7ee2b8', '"/menu"'], ['#eef7f2', ', async']],
  [['#eef7f2', '  (req, res) => {']],
  [['#ff8fab', '    const '], ['#eef7f2', 'rows = await db']],
  [['#eef7f2', '      .query('], ['#7ee2b8', '"SELECT * …"'], ['#eef7f2', ');']],
  [['#eef7f2', '    res.json(rows);']],
  [['#eef7f2', '});']],
]

export default function HeroArt() {
  return (
    <svg
      viewBox="0 0 640 440"
      className="h-auto w-full"
      role="img"
      aria-label="Illustration of a workbench with a laptop showing code, an Arduino board and a hovering mini drone"
    >
      <defs>
        <linearGradient id="hero-screen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0d2d20" />
          <stop offset="1" stopColor="#04140d" />
        </linearGradient>
        <linearGradient id="hero-desk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd6e0" />
          <stop offset="1" stopColor="#f4b8c8" />
        </linearGradient>
      </defs>

      {/* background shapes */}
      <circle cx="530" cy="80" r="72" fill="#22bf85" />
      <circle cx="110" cy="70" r="36" fill="#22bf85" />

      {/* desk */}
      <rect x="0" y="360" width="640" height="80" fill="url(#hero-desk)" />
      <rect x="0" y="360" width="640" height="6" fill="#fff" opacity=".6" />

      {/* sticky note */}
      <g transform="rotate(-6 53 181)">
        <rect x="22" y="150" width="64" height="64" fill="#ffd6e0" />
        <text x="31" y="178" fontFamily="inherit" fontWeight="800" fontSize="14" fill="#0b0b0b">SIH</text>
        <text x="31" y="197" fontFamily="inherit" fontWeight="800" fontSize="14" fill="#0b0b0b">2025</text>
      </g>

      {/* laptop */}
      <ellipse cx="270" cy="372" rx="210" ry="10" fill="#0b0b0b" opacity=".18" />
      <rect x="100" y="140" width="330" height="214" rx="14" fill="#0b0b0b" />
      <rect x="112" y="152" width="306" height="190" rx="6" fill="url(#hero-screen)" />
      <g fontFamily="ui-monospace, Menlo, monospace" fontSize="13" style={{ whiteSpace: 'pre' }}>
        {code.map((line, i) => (
          <text key={i} x="126" y={178 + i * 22} xmlSpace="preserve">
            {line.map(([color, text], j) => (
              <tspan key={j} fill={color}>
                {text}
              </tspan>
            ))}
          </text>
        ))}
      </g>
      <rect className="cursor-blink" x="160" y="300" width="8" height="14" fill="#00a86b" />
      <path d="M70 354 H460 L478 368 Q480 374 472 374 H58 Q50 374 52 368 Z" fill="#d9dedb" />
      <path d="M70 354 H460 L466 359 H64 Z" fill="#fff" />
      <rect x="235" y="356" width="60" height="5" rx="2.5" fill="#b8bfbb" />

      {/* coffee mug */}
      <rect x="22" y="318" width="40" height="44" rx="6" fill="#fff" />
      <rect x="22" y="318" width="40" height="8" fill="#ffd6e0" />
      <path d="M62 330 q16 0 16 12 q0 12 -16 12" stroke="#fff" strokeWidth="6" fill="none" />

      {/* Arduino board */}
      <ellipse cx="545" cy="372" rx="78" ry="7" fill="#0b0b0b" opacity=".18" />
      <path d="M470 330 L610 330 L626 362 L486 362 Z" fill="#0d4f86" />
      <path d="M470 330 L610 330 L612 334 L472 334 Z" fill="#3a9ae0" />
      <rect x="486" y="362" width="140" height="6" fill="#0a3a63" />
      <rect x="494" y="336" width="26" height="14" rx="2" fill="#c9ced2" />
      <rect x="540" y="340" width="42" height="12" rx="2" fill="#111" />
      <g fill="#111">
        {[530, 538, 546, 554, 562, 570, 578, 586].map((x) => (
          <rect key={x} x={x} y="331" width="4" height="4" />
        ))}
      </g>
      <circle cx="600" cy="352" r="3" fill="#ff5a7a" />
      <path
        d="M598 334 C 600 280, 565 262, 545 246"
        stroke="#ff5a7a"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
        strokeDasharray="2 7"
      />

      {/* mini drone */}
      <motion.g animate={hover} transition={hoverTiming}>
        <ellipse cx="520" cy="300" rx="46" ry="5" fill="#0b0b0b" opacity=".12" />
        <rect x="448" y="196" width="144" height="8" rx="4" fill="#0b0b0b" />
        <rect x="496" y="184" width="48" height="30" rx="10" fill="#0b0b0b" />
        <rect x="502" y="188" width="36" height="8" rx="4" fill="#3b3b3b" />
        <circle cx="520" cy="210" r="6" fill="#ffd6e0" />
        <circle cx="520" cy="210" r="3" fill="#0b0b0b" />
        <rect x="452" y="186" width="6" height="14" fill="#0b0b0b" />
        <rect x="582" y="186" width="6" height="14" fill="#0b0b0b" />
        <motion.ellipse cx="455" cy="184" rx="28" ry="4" fill="#fff" opacity=".9" style={propStyle} animate={spin} transition={spinTiming} />
        <motion.ellipse cx="585" cy="184" rx="28" ry="4" fill="#fff" opacity=".9" style={propStyle} animate={spin} transition={spinTiming} />
        <path d="M506 214 L498 232 M534 214 L542 232" stroke="#0b0b0b" strokeWidth="4" strokeLinecap="round" />
      </motion.g>
    </svg>
  )
}
