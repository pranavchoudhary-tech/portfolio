import Picture from './Picture.jsx'

export default function BrowserFrame({ url, image, className = '' }) {
  const host = url ? new URL(url).host : ''
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-white/10 bg-night-3 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)] ${className}`}
    >
      <div aria-hidden="true" className="flex h-9 items-center gap-1.5 border-b border-white/[0.07] bg-white/[0.02] px-4">
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        {host && (
          <span className="mx-auto max-w-[60%] truncate rounded-md bg-white/[0.06] px-3 py-0.5 font-mono text-[11px] text-fog">
            {host}
          </span>
        )}
      </div>
      <Picture {...image} />
    </div>
  )
}
