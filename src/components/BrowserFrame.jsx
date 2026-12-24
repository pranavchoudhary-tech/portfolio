import Picture from './Picture.jsx'

export default function BrowserFrame({ url, image, className = '' }) {
  const host = url ? new URL(url).host : ''
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-main/10 bg-card shadow-[0_30px_60px_-30px_rgb(10_42_32/0.35)] ${className}`}
    >
      <div aria-hidden="true" className="flex h-9 items-center gap-1.5 border-b border-main/[0.07] bg-main/[0.02] px-4">
        <span className="size-2.5 rounded-full bg-main/15" />
        <span className="size-2.5 rounded-full bg-main/15" />
        <span className="size-2.5 rounded-full bg-main/15" />
        {host && (
          <span className="mx-auto max-w-[60%] truncate rounded-md bg-main/[0.06] px-3 py-0.5 font-mono text-[11px] text-soft">
            {host}
          </span>
        )}
      </div>
      <Picture {...image} />
    </div>
  )
}
