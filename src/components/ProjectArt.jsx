// one illustration per project id (see data/projects.js)

function VillagersHub(props) {
  return (
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" {...props}>
      <rect width="320" height="180" fill="#00a86b" />
      <rect x="40" y="22" width="240" height="170" rx="10" fill="#fff" />
      <rect x="40" y="22" width="240" height="20" rx="10" fill="#0b0b0b" />
      <circle cx="54" cy="32" r="4" fill="#ff5a7a" />
      <circle cx="66" cy="32" r="4" fill="#ffd6e0" />
      <rect x="56" y="54" width="90" height="10" rx="5" fill="#0b0b0b" />
      <rect x="56" y="70" width="130" height="7" rx="3.5" fill="#c9ced2" />
      {[
        [56, '#f2a33a'],
        [130, '#e5484d'],
        [204, '#b5651d'],
      ].map(([x, food]) => (
        <g key={x}>
          <rect x={x} y="88" width="64" height="72" rx="8" fill="#ffd6e0" />
          <circle cx={x + 32} cy="115" r="18" fill="#fff" />
          <circle cx={x + 32} cy="115" r="11" fill={food} />
          <rect x={x + 8} y="142" width="40" height="6" rx="3" fill="#0b0b0b" />
        </g>
      ))}
    </svg>
  )
}

function ShadowDescent(props) {
  return (
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" {...props}>
      <defs>
        <linearGradient id="sd-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1b1430" />
          <stop offset="1" stopColor="#04140d" />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill="url(#sd-sky)" />
      <circle cx="252" cy="40" r="18" fill="#ffd6e0" opacity=".9" />
      <g fill="#fff" opacity=".6">
        <circle cx="30" cy="28" r="1.5" />
        <circle cx="90" cy="18" r="1" />
        <circle cx="180" cy="36" r="1.5" />
        <circle cx="300" cy="84" r="1" />
      </g>
      <path d="M0 108 H60 V126 H130 V144 H200 V160 H320 V180 H0Z" fill="#0b0b0b" />
      <path d="M0 108 H60 M60 126 H130 M130 144 H200 M200 160 H320" stroke="#00a86b" strokeWidth="3" />
      <g transform="translate(150 104)">
        <rect x="-8" y="0" width="16" height="22" rx="4" fill="#eef7f2" />
        <circle cx="0" cy="-6" r="8" fill="#eef7f2" />
        <circle cx="-3" cy="-7" r="1.8" fill="#0b0b0b" />
        <circle cx="3" cy="-7" r="1.8" fill="#0b0b0b" />
      </g>
      <path d="M56 104 q15 -26 30 0z" fill="#2a1f45" />
      <circle cx="66" cy="92" r="3" fill="#ff5a7a" />
      <circle cx="76" cy="92" r="3" fill="#ff5a7a" />
      <path d="M222 156 q15 -28 30 0z" fill="#2a1f45" />
      <circle cx="232" cy="142" r="3" fill="#ff5a7a" />
      <circle cx="242" cy="142" r="3" fill="#ff5a7a" />
    </svg>
  )
}

function MiniDrone(props) {
  const rotors = [
    [100, 45],
    [220, 45],
    [100, 135],
    [220, 135],
  ]
  return (
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" {...props}>
      <rect width="320" height="180" fill="#ffd6e0" />
      <circle cx="160" cy="90" r="78" fill="#fff" opacity=".6" />
      <g stroke="#0b0b0b" strokeWidth="10" strokeLinecap="round">
        <path d="M100 45 L220 135" />
        <path d="M220 45 L100 135" />
      </g>
      <rect x="136" y="68" width="48" height="44" rx="10" fill="#0d4f86" />
      <rect x="146" y="78" width="28" height="14" rx="2" fill="#111" />
      <circle cx="174" cy="102" r="3" fill="#ff5a7a" />
      {rotors.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <ellipse cx={x} cy={y} rx="34" ry="8" fill="#00a86b" opacity=".85" />
          <circle cx={x} cy={y} r="7" fill="#0b0b0b" />
        </g>
      ))}
    </svg>
  )
}

function KrishiSankalp(props) {
  return (
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" {...props}>
      <defs>
        <linearGradient id="ks-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bfeedd" />
          <stop offset="1" stopColor="#eafaf3" />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill="url(#ks-sky)" />
      <circle cx="262" cy="42" r="22" fill="#f6c443" />
      <path d="M0 116 Q80 88 160 110 T320 104 V180 H0Z" fill="#00a86b" />
      <path d="M0 140 Q100 118 200 136 T320 130 V180 H0Z" fill="#008a58" />
      {[40, 70, 100].map((x) => (
        <g key={x}>
          <path d={`M${x} 166 V146`} stroke="#04140d" strokeWidth="2.5" strokeLinecap="round" />
          <ellipse cx={x - 5} cy="148" rx="6" ry="3" fill="#7ad36a" />
          <ellipse cx={x + 6} cy="144" rx="6" ry="3" fill="#7ad36a" />
        </g>
      ))}
      <rect x="196" y="62" width="54" height="94" rx="9" fill="#0b0b0b" />
      <rect x="201" y="70" width="44" height="76" rx="4" fill="#fff" />
      <rect x="207" y="78" width="32" height="6" rx="3" fill="#00a86b" />
      <rect x="207" y="90" width="24" height="18" rx="3" fill="#ffd6e0" />
      <path d="M209 132 L216 122 L223 127 L237 112" stroke="#00a86b" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  )
}

const art = {
  'villagers-hub': VillagersHub,
  'shadow-descent': ShadowDescent,
  'mini-drone': MiniDrone,
  'krishi-sankalp': KrishiSankalp,
}

export default function ProjectArt({ id, className = '' }) {
  const Art = art[id]
  if (!Art) return <div className={`bg-brand ${className}`} aria-hidden="true" />
  return <Art className={className} aria-hidden="true" />
}
