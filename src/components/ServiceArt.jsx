import { WhatsAppIcon } from './BrandIcons.jsx'

// Decorative illustrations for the service cards, built from plain divs.
// Grey bars stand in for text.
const bar = 'rounded-full bg-ink/10'

export default function ServiceArt({ type }) {
  const Art = arts[type]
  if (!Art) return null
  return (
    <div aria-hidden="true" className="relative h-36 overflow-hidden rounded-2xl border border-ink/[0.06] bg-paper">
      <Art />
    </div>
  )
}

const arts = {
  site: () => (
    <div className="absolute inset-x-6 top-5 bottom-0 rounded-t-xl border border-ink/10 bg-white p-3 shadow-sm transition-transform duration-500 group-hover:-translate-y-1.5">
      <div className="flex items-center gap-1.5">
        <span className="size-1.5 rounded-full bg-ink/15" />
        <span className="size-1.5 rounded-full bg-ink/15" />
        <span className="size-1.5 rounded-full bg-ink/15" />
        <span className={`ml-auto h-1.5 w-16 ${bar}`} />
      </div>
      <div className="mt-4 grid grid-cols-[1.3fr_1fr] gap-4">
        <div>
          <div className="h-3 w-4/5 rounded-full bg-ink/80" />
          <div className="mt-2 h-3 w-3/5 rounded-full bg-ink/80" />
          <div className={`mt-3 h-1.5 w-full ${bar}`} />
          <div className={`mt-1.5 h-1.5 w-5/6 ${bar}`} />
          <div className="mt-3 h-5 w-20 rounded-full bg-lime" />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg bg-gradient-to-br from-lime/70 to-lime-deep/40" />
          <div className="rounded-lg bg-ink/[0.08]" />
        </div>
      </div>
    </div>
  ),

  menu: () => (
    <div className="absolute inset-x-6 top-5 space-y-3 rounded-xl border border-ink/10 bg-white p-4 shadow-sm">
      {[0.75, 0.6, 0.7].map((w, i) => (
        <div key={i} className="flex items-center gap-2">
          <span className="h-2 rounded-full bg-ink/70" style={{ width: `${w * 45}%` }} />
          <span className="flex-1 border-b-2 border-dotted border-ink/15" />
          <span className="h-2 w-8 rounded-full bg-lime-deep/60" />
        </div>
      ))}
    </div>
  ),

  chat: () => (
    <div className="absolute inset-0 flex flex-col justify-center gap-2.5 px-6">
      <div className="flex items-center gap-2">
        <span className="grid size-7 place-items-center rounded-full bg-[#25d366] text-white">
          <WhatsAppIcon className="size-4" />
        </span>
        <span className="h-9 flex-1 rounded-2xl rounded-tl-sm bg-white p-2.5 shadow-sm">
          <span className={`block h-1.5 w-3/4 ${bar}`} />
          <span className={`mt-1.5 block h-1.5 w-1/2 ${bar}`} />
        </span>
      </div>
      <span className="ml-auto h-7 w-3/5 rounded-2xl rounded-tr-sm bg-[#d9fdd3] p-2.5 shadow-sm">
        <span className="block h-1.5 w-2/3 rounded-full bg-ink/15" />
      </span>
    </div>
  ),

  map: () => (
    <div className="absolute inset-0 bg-[#e9efe4]">
      <div className="absolute top-0 left-1/3 h-full w-3 -rotate-12 bg-white/90" />
      <div className="absolute top-1/2 left-0 h-3 w-full rotate-6 bg-white/90" />
      <div className="absolute top-6 right-8 size-12 rounded-lg bg-[#cfe3c1]" />
      <div className="absolute bottom-4 left-6 h-10 w-16 rounded-lg bg-[#cfe3c1]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full transition-transform duration-500 group-hover:-translate-y-[120%]">
        <svg viewBox="0 0 24 24" className="size-9 drop-shadow" fill="#0c0c0e">
          <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Z" />
          <circle cx="12" cy="9" r="2.6" fill="#c4f82a" />
        </svg>
      </div>
    </div>
  ),

  form: () => (
    <div className="absolute inset-x-6 top-5 space-y-2.5 rounded-xl border border-ink/10 bg-white p-4 shadow-sm">
      <div className="h-6 rounded-md border border-ink/10" />
      <div className="grid grid-cols-2 gap-2">
        <div className="h-6 rounded-md border border-ink/10" />
        <div className="h-6 rounded-md border border-ink/10" />
      </div>
      <div className="h-6 w-24 rounded-full bg-ink" />
    </div>
  ),

  dash: () => (
    <div className="absolute inset-x-6 top-5 bottom-0 grid grid-cols-[1fr_2fr] gap-3 rounded-t-xl border border-ink/10 bg-white p-3 shadow-sm">
      <div className="space-y-2">
        <div className="h-8 rounded-lg bg-ink/[0.06]" />
        <div className="h-8 rounded-lg bg-ink/[0.06]" />
        <div className="h-8 rounded-lg bg-lime/60" />
      </div>
      <div className="flex items-end gap-1.5 rounded-lg bg-ink/[0.03] p-2">
        {[35, 55, 40, 70, 50, 85, 65, 95].map((h, i) => (
          <span
            key={i}
            className="flex-1 origin-bottom rounded-t bg-ink/70 transition-transform duration-500 group-hover:scale-y-110"
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
    </div>
  ),

  care: () => (
    <div className="absolute inset-x-6 top-5 space-y-3 rounded-xl border border-ink/10 bg-white p-4 shadow-sm">
      {[0.7, 0.55, 0.8].map((w, i) => (
        <div key={i} className="flex items-center gap-2.5">
          <span className="grid size-4 place-items-center rounded-full bg-lime text-[9px] font-bold text-ink">✓</span>
          <span className={`h-2 ${bar}`} style={{ width: `${w * 100}%` }} />
        </div>
      ))}
    </div>
  ),
}
