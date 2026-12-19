// Content is rendered twice and the track slides by one copy, so the loop has no jump.
// The second copy is aria-hidden.
export default function Marquee({ duration = 40, gap = 'gap-12', className = '', children }) {
  return (
    <div className={`group fade-x flex overflow-hidden ${className}`}>
      <div
        className="flex w-max animate-marquee group-hover:[animation-play-state:paused]"
        style={{ '--marquee-duration': `${duration}s` }}
      >
        <div className={`flex shrink-0 items-center pr-12 ${gap}`}>{children}</div>
        <div aria-hidden="true" className={`flex shrink-0 items-center pr-12 ${gap}`}>
          {children}
        </div>
      </div>
    </div>
  )
}
