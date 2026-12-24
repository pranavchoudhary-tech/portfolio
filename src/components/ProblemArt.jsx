import { Phone } from 'lucide-react'
import { WhatsAppIcon } from './BrandIcons.jsx'
import { Photo } from './ServiceArt.jsx'

// Small pictures for the "Sound familiar?" cards, one per problem in data/services.js
export default function ProblemArt({ type }) {
  const Art = arts[type]
  if (!Art) return null
  return (
    <div aria-hidden="true" className="relative h-48 overflow-hidden rounded-2xl bg-moss text-ink select-none">
      <Art />
    </div>
  )
}

const alerts = [
  { app: 'WhatsApp', text: '14 unread chats', time: 'now', Icon: WhatsAppIcon, color: 'bg-[#25d366]' },
  { app: 'Phone', text: '3 missed calls', time: '6:42 pm', Icon: Phone, color: 'bg-[#e5484d]' },
  { app: 'WhatsApp', text: 'Table for 4 tonight?', time: '5:10 pm', Icon: WhatsAppIcon, color: 'bg-[#25d366]' },
]

const arts = {
  // a map listing with nothing filled in
  listing: () => (
    <>
      <svg viewBox="0 0 260 190" preserveAspectRatio="xMidYMin slice" className="absolute inset-0 size-full" fill="none">
        <rect width="260" height="190" fill="#f1eee7" />
        <path d="M-10-10H92L104 40 58 66-10 58Z" fill="#c9e6bd" />
        <path d="M212-10H270V60C240 66 214 40 212-10Z" fill="#a8d8f3" />
        <path d="M-10 84 270 40M66-10 104 200M188-10 206 200" stroke="#fff" strokeWidth="8" />
        <path d="M134-10 158 200" stroke="#f9d77e" strokeWidth="11" />
        <g transform="translate(122 10) scale(1.7)">
          <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Z" fill="#ea4335" />
          <circle cx="12" cy="9" r="2.6" fill="#fff" />
        </g>
      </svg>
      <div className="absolute inset-x-3 bottom-3 rounded-xl bg-white p-3 text-xs leading-none shadow-xl">
        <p className="text-[13px] font-semibold">Your shop</p>
        {['Menu', 'Prices', 'Opening hours'].map((row) => (
          <p key={row} className="mt-2 flex justify-between border-t border-ink/10 pt-2">
            <span className="text-stone">{row}</span>
            <span className="font-medium text-[#c5221f]">Not added</span>
          </p>
        ))}
      </div>
    </>
  ),

  // chats and calls piling up
  chats: () => (
    <>
      <Photo src="/photos/table" className="scale-110 object-[20%_60%] brightness-90" />
      <div className="absolute inset-x-3 top-4 space-y-2">
        {alerts.map(({ app, text, time, Icon, color }) => (
          <div key={text} className="flex items-center gap-2.5 rounded-xl bg-white p-2 pr-3 text-xs leading-tight shadow-lg">
            <span className={`grid size-8 shrink-0 place-items-center rounded-lg text-white ${color}`}>
              <Icon className="size-4" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex items-center justify-between font-semibold">
                {app} <span className="text-[10px] font-normal text-stone">{time}</span>
              </span>
              <span className="mt-0.5 block truncate text-stone">{text}</span>
            </span>
          </div>
        ))}
      </div>
    </>
  ),

  // a phone stuck on a half-loaded page
  slow: () => (
    <div className="absolute top-5 left-1/2 h-60 w-40 -translate-x-1/2 overflow-hidden rounded-[26px] border-[6px] border-ink bg-white shadow-2xl">
      <p className="mx-2 mt-2.5 rounded-full bg-ink/[0.07] py-1 text-center text-[10px] leading-3 text-stone">yourshop.in</p>
      <span className="mt-2 block h-[3px] bg-ink/10">
        <span className="block h-full w-1/4 bg-[#2f7cf6]" />
      </span>
      <span className="m-2 block h-14 rounded-lg bg-ink/[0.07]" />
      <span className="mx-2 block h-2 w-3/4 rounded bg-ink/[0.07]" />
      <span className="mx-2 mt-1.5 block h-2 w-1/2 rounded bg-ink/[0.07]" />
      <span className="absolute top-[52px] left-1/2 grid size-9 -translate-x-1/2 place-items-center rounded-full bg-white shadow-md">
        <span className="size-5 rounded-full border-[2.5px] border-ink/15 border-t-ink" />
      </span>
      <p className="mt-3 text-center text-[11px] font-medium">Still loading…</p>
    </div>
  ),

  // a profile with good photos and no link
  social: () => (
    <div className="absolute inset-0 overflow-hidden rounded-2xl border border-ink/10 bg-white">
      <div className="flex items-center gap-2.5 px-3 py-2.5 text-xs leading-tight">
        <span className="relative size-9 shrink-0 overflow-hidden rounded-full ring-2 ring-[#d62976] ring-offset-2">
          <Photo src="/photos/coffee" />
        </span>
        <span className="ml-1 min-w-0 flex-1">
          <span className="block font-semibold">yourcafe</span>
          <span className="mt-0.5 block text-stone">No link yet</span>
        </span>
        <span className="rounded-md bg-[#0095f6] px-2.5 py-1.5 text-[11px] font-semibold text-white">Follow</span>
      </div>
      <div className="grid grid-cols-3 gap-0.5">
        {['dosa', 'cafe', 'bakery', 'paneer', 'shop', 'table'].map((name) => (
          <span key={name} className="relative h-[70px] overflow-hidden">
            <Photo src={`/photos/${name}`} />
          </span>
        ))}
      </div>
    </div>
  ),
}
