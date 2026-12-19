// Drawn covers for projects without a screenshot (decorative)
export default function ProjectCover({ type }) {
  const Cover = covers[type] ?? covers.game
  return (
    <div aria-hidden="true" className="relative aspect-[16/10] overflow-hidden rounded-xl border border-white/10">
      <Cover />
    </div>
  )
}

const covers = {
  // stairs down to a glowing orb
  game: () => (
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,#4c1d95_0%,#1e1033_45%,#09090b_80%)]">
      <svg viewBox="0 0 320 200" className="absolute inset-0 size-full">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} x={22 + i * 24} y={26 + i * 22} width="64" height="8" rx="2" fill="#a78bfa" opacity={0.12 + i * 0.1} />
        ))}
        <circle cx="160" cy="168" r="16" fill="#c4f82a" opacity="0.9" />
        <circle cx="160" cy="168" r="34" fill="#c4f82a" opacity="0.12" />
        <circle cx="160" cy="168" r="60" fill="#c4f82a" opacity="0.05" />
      </svg>
    </div>
  ),

  // blueprint-style quadcopter
  drone: () => (
    <div className="absolute inset-0 bg-[#071a2b] bg-[linear-gradient(rgb(255_255_255/0.06)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.06)_1px,transparent_1px)] bg-[size:20px_20px]">
      <svg viewBox="0 0 320 200" className="absolute inset-0 size-full" fill="none" stroke="#c4f82a" strokeWidth="2">
        <line x1="110" y1="60" x2="210" y2="140" opacity="0.8" />
        <line x1="210" y1="60" x2="110" y2="140" opacity="0.8" />
        <rect x="140" y="82" width="40" height="36" rx="6" fill="#071a2b" />
        <circle cx="160" cy="100" r="5" fill="#c4f82a" stroke="none" />
        {[
          [110, 60],
          [210, 60],
          [110, 140],
          [210, 140],
        ].map(([cx, cy]) => (
          <g key={`${cx}-${cy}`}>
            <circle cx={cx} cy={cy} r="26" opacity="0.45" strokeDasharray="4 5" />
            <circle cx={cx} cy={cy} r="5" fill="#071a2b" />
          </g>
        ))}
        <text x="20" y="186" fill="#c4f82a" stroke="none" fontSize="10" fontFamily="ui-monospace, monospace" opacity="0.6">
          QUAD-X · ARDUINO
        </text>
      </svg>
    </div>
  ),
}
