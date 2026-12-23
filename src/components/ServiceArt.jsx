import {
  CalendarDays, Camera, Check, ChevronDown, IndianRupee, Mic, Navigation, Phone, Smile, Users, Video,
} from 'lucide-react'
import { featuredProjects, moreProjects } from '../data/projects.js'
import { WhatsAppIcon } from './BrandIcons.jsx'
import BrowserFrame from './BrowserFrame.jsx'

// Pictures for the service cards: photos with small mock-ups of what I build on top.
// Decorative, so screen readers skip them. Dishes, prices, times and amounts are just examples.
// The @xl: classes are for the wide cards. They look at the card's width, not the screen's.
export default function ServiceArt({ type, className = '' }) {
  const Art = arts[type]
  if (!Art) return null
  return (
    <div aria-hidden="true" className={`@container relative overflow-hidden bg-ink select-none ${className}`}>
      <Art />
    </div>
  )
}

// Fills its parent. src has no extension, same as Picture.jsx
function Photo({ src, className = '' }) {
  return (
    <picture>
      <source srcSet={`${src}.avif`} type="image/avif" />
      <img
        src={`${src}.jpg`}
        alt=""
        loading="lazy"
        decoding="async"
        className={`absolute inset-0 size-full object-cover ${className}`}
      />
    </picture>
  )
}

const dishes = [
  { name: 'Masala dosa', price: 90, photo: '/photos/dosa' },
  { name: 'Filter coffee', price: 40, photo: '/photos/coffee' },
  { name: 'Paneer masala', price: 220, photo: '/photos/paneer' },
]

const updates = [
  { Icon: Camera, text: 'New photos added', note: 'Gallery' },
  { Icon: IndianRupee, text: 'Prices updated', note: 'Menu' },
  { Icon: Check, text: 'Everything works', note: 'Monthly check' },
]

const spendlens = featuredProjects.find((p) => p.id === 'spendlens')
const aiTutor = moreProjects.find((p) => p.id === 'ai-tutor')
const spendlensReview = { src: '/work/spendlens-review', width: 928, height: 580, alt: '' }

const arts = {
  // cafe website on a laptop and a phone
  site: () => (
    <>
      <Photo src="/photos/cafe" className="scale-125 blur-md brightness-75" />

      <div className="absolute top-6 right-5 bottom-0 left-5 overflow-hidden rounded-t-xl bg-white shadow-2xl transition-transform duration-500 group-hover:-translate-y-1 @xl:right-[212px] @xl:left-8">
        <div className="flex h-7 items-center gap-1.5 bg-[#f1efe9] px-3">
          <span className="size-2 rounded-full bg-[#ff5f57]" />
          <span className="size-2 rounded-full bg-[#febc2e]" />
          <span className="size-2 rounded-full bg-[#28c840]" />
          <span className="ml-3 rounded bg-white px-3 text-[10px] leading-4 text-stone @xl:mx-auto @xl:px-10">yourcafename.in</span>
        </div>
        <div className="absolute inset-x-0 top-7 bottom-0 bg-ink">
          <Photo src="/photos/cafe" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
          <div className="relative p-4 text-white @xl:px-7">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-serif text-lg leading-none italic">Your café</span>
              <span className="hidden gap-5 @xl:flex">
                <span>Menu</span>
                <span>Gallery</span>
                <span>Visit us</span>
              </span>
            </div>
            <p className="mt-4 font-serif text-2xl leading-[0.95] italic @xl:mt-6 @xl:text-[44px]">
              Slow mornings,
              <br />
              good coffee.
            </p>
            <span className="mt-4 inline-block rounded-full bg-lime px-3.5 py-1.5 text-[11px] font-semibold text-ink">See the menu</span>
          </div>
        </div>
      </div>

      <div className="absolute top-24 right-3 hidden w-[84px] overflow-hidden rounded-[18px] border-4 border-ink bg-white shadow-2xl transition-transform duration-500 group-hover:-translate-y-3 @3xs:block @xl:top-10 @xl:right-9 @xl:w-40 @xl:rounded-[26px] @xl:border-[6px]">
        <div className="relative h-20 @xl:h-32">
          <Photo src="/photos/cafe" className="object-[78%_50%]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          <span className="absolute bottom-1.5 left-2 font-serif text-sm leading-none text-white italic @xl:bottom-3 @xl:left-3 @xl:text-2xl">
            Your café
          </span>
        </div>
        <div className="space-y-1.5 p-1.5 pb-12 text-center text-[8px] font-semibold text-ink @xl:p-3 @xl:pb-14 @xl:text-[11px]">
          <span className="block rounded-full bg-ink py-1.5 text-white @xl:py-2">See the menu</span>
          <span className="flex items-center justify-center gap-0.5 rounded-full bg-[#25d366] py-1.5 @xl:gap-1 @xl:py-2">
            <WhatsAppIcon className="size-2.5 @xl:size-3.5" /> Message us
          </span>
        </div>
      </div>
    </>
  ),

  menu: () => (
    <>
      <Photo src="/photos/dosa" className="object-left transition-transform duration-700 group-hover:scale-105" />
      <div className="absolute top-5 right-4 bottom-0 w-[64%] overflow-hidden rounded-t-2xl bg-white p-3 text-ink shadow-2xl transition-transform duration-500 group-hover:-translate-y-1">
        <div className="flex gap-1 text-[10px] font-semibold">
          <span className="rounded-full bg-ink px-2.5 py-1 text-white">Popular</span>
          <span className="rounded-full bg-ink/[0.06] px-2.5 py-1">Mains</span>
          <span className="rounded-full bg-ink/[0.06] px-2.5 py-1">Drinks</span>
        </div>
        {dishes.map(({ name, price, photo }) => (
          <div key={name} className="mt-3.5 flex items-center gap-2.5">
            <span className="relative size-10 shrink-0 overflow-hidden rounded-xl">
              <Photo src={photo} />
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-xs font-semibold">{name}</span>
              <span className="mt-1 flex items-center gap-1.5 text-[11px] text-stone">
                {/* the green "veg" mark on Indian menus */}
                <span className="grid size-2.5 place-items-center border border-green-700">
                  <span className="size-1 rounded-full bg-green-700" />
                </span>
                ₹{price}
              </span>
            </span>
          </div>
        ))}
      </div>
    </>
  ),

  // colours copied from WhatsApp
  chat: () => (
    <div className="absolute inset-0 bg-[#efeae2] text-[#111b21]">
      <div className="flex h-12 items-center gap-2.5 bg-[#008069] px-4 text-white">
        <span className="relative size-8 overflow-hidden rounded-full">
          <Photo src="/photos/table" className="object-[25%_60%]" />
        </span>
        <span className="flex-1 leading-tight">
          <span className="block text-[13px] font-semibold">Your restaurant</span>
          <span className="block text-[10px] text-white/75">online</span>
        </span>
        <Video className="size-4" />
        <Phone className="size-3.5" />
      </div>
      <div className="space-y-2 p-3.5 text-xs leading-snug">
        <div className="ml-auto w-[80%] rounded-xl rounded-tr-sm bg-[#d9fdd3] px-3 py-2 shadow-sm">
          Hi! 2 masala dosas for pickup at 8, please.
          <span className="mt-0.5 block text-right text-[10px] text-[#667781]">
            7:31 pm <span className="text-[#53bdeb]">✓✓</span>
          </span>
        </div>
        <div className="flex w-[74%] items-center gap-2.5 rounded-xl rounded-tl-sm bg-white p-1.5 pr-3 shadow-sm transition-transform duration-500 group-hover:translate-x-1.5">
          <span className="relative size-12 shrink-0 overflow-hidden rounded-lg">
            <Photo src="/photos/dosa" />
          </span>
          <span className="flex-1">
            Got it, see you at 8!
            <span className="mt-0.5 block text-right text-[10px] text-[#667781]">7:32 pm</span>
          </span>
        </div>
      </div>
      <div className="absolute inset-x-3 bottom-2.5 flex gap-2 text-xs text-[#667781]">
        <span className="flex h-9 flex-1 items-center gap-2 rounded-full bg-white px-3.5 shadow-sm">
          <Smile className="size-4" />
          <span className="flex-1">Message</span>
          <Camera className="size-4" />
        </span>
        <span className="grid size-9 place-items-center rounded-full bg-[#00a884] text-white">
          <Mic className="size-4" />
        </span>
      </div>
    </div>
  ),

  map: () => (
    <>
      <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMin slice" className="absolute inset-0 size-full" fill="none">
        <rect width="400" height="240" fill="#f1eee7" />
        {/* park and lake */}
        <path d="M-10-10H150L172 62 106 98-10 84Z" fill="#c9e6bd" />
        <path d="M324 118c34-24 60-14 86-2V250H300c-14-46-8-108 24-132Z" fill="#a8d8f3" />
        {/* roads */}
        <path d="M-10 117 410 51M-10 200 410 146M98-10 152 250M350-10 316 250M282-10 304 60" stroke="#fff" strokeWidth="9" />
        <path d="M-10 158 132 140M152 40 232 28M246 100 320 90M244 30 284 24" stroke="#fff" strokeWidth="5" />
        <path d="M208-10 252 250" stroke="#f9d77e" strokeWidth="14" />
        {/* route from the blue dot to the pin */}
        <path d="M107 34 120 97 223 80" stroke="#2f7cf6" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="107" cy="34" r="7" fill="#2f7cf6" stroke="#fff" strokeWidth="3" />
        <ellipse cx="223" cy="81" rx="8" ry="3" fill="#0c0c0e" opacity="0.25" />
        <g className="transition-transform duration-500 group-hover:-translate-y-2">
          <g transform="translate(199 36) scale(2)">
            <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Z" fill="#ea4335" />
            <circle cx="12" cy="9" r="2.6" fill="#fff" />
          </g>
        </g>
      </svg>
      <div className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-2xl bg-white p-2 pr-3 text-ink shadow-xl">
        <span className="relative size-14 shrink-0 overflow-hidden rounded-xl">
          <Photo src="/photos/shop" />
        </span>
        <span className="flex-1 leading-tight">
          <span className="block text-sm font-semibold">Your shop</span>
          <span className="mt-1 block text-[11px] text-stone">
            <span className="font-semibold text-green-700">Open</span> · Closes 9 pm
          </span>
        </span>
        <span className="grid size-9 place-items-center rounded-full bg-[#2f7cf6] text-white">
          <Navigation className="size-4" />
        </span>
      </div>
    </>
  ),

  form: () => (
    <>
      <Photo src="/photos/table" className="object-[0%_70%] transition-transform duration-700 group-hover:scale-105" />
      <div className="absolute top-5 right-4 w-[48%] rounded-2xl bg-white p-3 text-[11px] text-ink shadow-2xl transition-transform duration-500 group-hover:-translate-y-1">
        <p className="text-sm leading-none font-semibold">Book a table</p>
        {[
          { Icon: CalendarDays, text: 'Friday' },
          { Icon: Users, text: '2 guests' },
        ].map(({ Icon, text }) => (
          <span key={text} className="mt-2 flex items-center gap-2 rounded-lg border border-ink/10 px-2.5 py-1.5">
            <Icon className="size-3.5 text-stone" />
            <span className="flex-1">{text}</span>
            <ChevronDown className="hidden size-3 text-stone @2xs:block" />
          </span>
        ))}
        <span className="mt-2 grid grid-cols-3 gap-1.5 text-center">
          <span className="rounded-lg bg-ink/[0.06] py-1.5">7:00</span>
          <span className="rounded-lg bg-lime py-1.5 font-semibold">7:30</span>
          <span className="rounded-lg bg-ink/[0.06] py-1.5">8:00</span>
        </span>
        <span className="mt-2.5 block rounded-full bg-ink py-2 text-center font-semibold text-white">Book now</span>
      </div>
    </>
  ),

  // my own projects, only the first one on narrow cards
  dash: () => (
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,#312e81_0%,#0f172a_45%,#09090b_90%)] [perspective:1200px]">
      <BrowserFrame
        image={aiTutor.image}
        className="absolute top-12 left-[55%] hidden w-[48%] [transform:rotateY(-16deg)] transition-transform duration-500 group-hover:[transform:rotateY(-10deg)] @xl:block"
      />
      <BrowserFrame
        url={spendlens.live}
        image={spendlensReview}
        className="absolute top-7 left-5 w-[92%] [transform:rotateY(12deg)] transition-transform duration-500 group-hover:[transform:rotateY(6deg)] @xl:left-9 @xl:w-[54%]"
      />
    </div>
  ),

  care: () => (
    <>
      <Photo src="/photos/bakery" className="transition-transform duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
      <div className="absolute inset-x-4 bottom-4 max-w-80 space-y-1.5 text-ink">
        {updates.map(({ Icon, text, note }) => (
          <div key={text} className="flex items-center gap-2.5 rounded-xl bg-white/90 p-1.5 pr-3.5 text-xs shadow-lg backdrop-blur-md">
            <span className="grid size-7 place-items-center rounded-lg bg-lime">
              <Icon className="size-3.5" />
            </span>
            <span className="flex-1 font-semibold">{text}</span>
            <span className="text-[11px] text-stone">{note}</span>
          </div>
        ))}
      </div>
    </>
  ),
}
