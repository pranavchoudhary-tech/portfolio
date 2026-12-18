import { useState } from 'react'
import { Clock, MapPin, Minus, Plus, ShoppingBag } from 'lucide-react'
import Container from '../components/Container.jsx'
import { WhatsAppIcon } from '../components/BrandIcons.jsx'
import { formatINR } from '../lib/format.js'
import DemoLayout from './DemoLayout.jsx'
import MapEmbed from './MapEmbed.jsx'
import MessagePreview from './MessagePreview.jsx'

// Demo: a made-up restaurant. All dishes and prices are samples.
const BUSINESS = 'Tamarind Table'
const c = { yellow: '#f6c343', leaf: '#1f5c3a', ink: '#1b1206', cream: '#fff8e6' }

const menu = {
  Breakfast: [
    { id: 'masala-dosa', name: 'Masala dosa', desc: 'Crisp rice crepe, spiced potato, coconut chutney and sambar.', price: 120, color: '#d98e04' },
    { id: 'idli-vada', name: 'Idli vada', desc: 'Two soft idlis and a medu vada with chutney and sambar.', price: 90, color: '#f1ece0' },
    { id: 'ven-pongal', name: 'Ven pongal', desc: 'Rice and moong dal with pepper, cumin and ghee.', price: 100, color: '#efd98a' },
    { id: 'rava-idli', name: 'Rava idli', desc: 'Semolina idli with cashews, served with sagu.', price: 95, color: '#e8d6a8' },
  ],
  Meals: [
    { id: 'thali', name: 'South Indian thali', desc: 'Rice, sambar, rasam, two curries, curd, papad and payasam.', price: 220, color: '#c2410c' },
    { id: 'bisi-bele-bath', name: 'Bisi bele bath', desc: 'Rice, lentils and vegetables cooked with tamarind and spice.', price: 150, color: '#b45309' },
    { id: 'curd-rice', name: 'Curd rice', desc: 'Cool curd rice tempered with mustard and curry leaves.', price: 110, color: '#f7f3ea' },
    { id: 'lemon-rice', name: 'Lemon rice', desc: 'Turmeric rice with lemon, peanuts and curry leaves.', price: 120, color: '#f2c230' },
  ],
  'Drinks and sweets': [
    { id: 'filter-coffee', name: 'Filter coffee', desc: 'Strong decoction and hot milk, served in a steel dabara.', price: 40, color: '#8a5a33' },
    { id: 'badam-milk', name: 'Badam milk', desc: 'Warm almond milk with saffron and cardamom.', price: 70, color: '#f4d58d' },
    { id: 'kesari-bath', name: 'Kesari bath', desc: 'Semolina sweet with ghee, saffron and cashews.', price: 80, color: '#f59e0b' },
    { id: 'buttermilk', name: 'Spiced buttermilk', desc: 'Chilled buttermilk with ginger, chilli and coriander.', price: 50, color: '#eef3e2' },
  ],
}
const categories = Object.keys(menu)
const allDishes = Object.values(menu).flat()

const hours = [
  ['Monday', 'Closed'],
  ['Tuesday to Friday', '7:00 am – 10:30 pm'],
  ['Saturday and Sunday', '7:00 am – 11:00 pm'],
]

// "open now" uses the visitor's local time
function openStatus(now = new Date()) {
  const day = now.getDay() // 0 = Sunday
  const time = now.getHours() + now.getMinutes() / 60
  if (day === 1) return { open: false, text: 'Closed today, open tomorrow at 7:00 am' }
  const closes = day === 0 || day === 6 ? 23 : 22.5
  if (time >= 7 && time < closes) return { open: true, text: `Open now · until ${day === 0 || day === 6 ? '11:00' : '10:30'} pm` }
  return { open: false, text: time < 7 ? 'Opens today at 7:00 am' : 'Closed now, opens at 7:00 am' }
}

// drawn plate in the dish colour instead of a photo
function Plate({ color }) {
  return (
    <svg viewBox="0 0 64 64" className="size-16 shrink-0" aria-hidden="true">
      <circle cx="32" cy="34" r="28" fill="#000" opacity=".08" />
      <circle cx="32" cy="32" r="28" fill="#fff" stroke={c.ink} strokeWidth="2" />
      <circle cx="32" cy="32" r="19" fill={color} stroke={c.ink} strokeWidth="1.5" />
      <ellipse cx="26" cy="26" rx="6" ry="3" fill="#fff" opacity=".35" />
    </svg>
  )
}

function HeroArt() {
  return (
    <svg viewBox="0 0 420 320" className="h-auto w-full" role="img" aria-label="Illustration of a dosa on a banana leaf with chutneys and filter coffee">
      <circle cx="320" cy="70" r="54" fill="#fbd977" />
      <path d="M20 210 C 80 120, 300 90, 400 150 C 330 250, 120 280, 20 210 Z" fill={c.leaf} />
      <path d="M40 205 C 150 160, 280 140, 385 152" stroke="#5aa469" strokeWidth="4" fill="none" />
      <path d="M70 190 L360 128 L372 150 L90 222 Z" fill="#d98e04" />
      <path d="M70 190 L360 128 L364 136 L76 200 Z" fill="#f2b134" />
      <path d="M90 222 C 80 214, 72 202, 70 190" stroke="#b06f00" strokeWidth="3" fill="none" />
      {[
        [130, 248, '#f4f1e1'],
        [200, 262, '#d9480f'],
        [270, 246, '#b45309'],
      ].map(([x, y, fill]) => (
        <g key={x}>
          <ellipse cx={x} cy={y + 6} rx="30" ry="10" fill="#000" opacity=".15" />
          <ellipse cx={x} cy={y} rx="30" ry="14" fill="#cfd6d2" />
          <ellipse cx={x} cy={y - 2} rx="25" ry="10" fill={fill} />
        </g>
      ))}
      <g>
        <ellipse cx="372" cy="278" rx="34" ry="9" fill="#000" opacity=".15" />
        <path d="M340 236 h64 l-6 40 h-52 z" fill="#b8c1bc" />
        <path d="M346 186 h52 l-5 60 h-42 z" fill="#d6ddd9" />
        <path d="M352 186 h8 l-3 60 h-6 z" fill="#fff" opacity=".6" />
        <path d="M362 176 q-6 -12 0 -24 M378 176 q-6 -12 0 -24" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  )
}

export default function RestaurantDemo() {
  const [category, setCategory] = useState(categories[0])
  const [cart, setCart] = useState({ 'masala-dosa': 2, 'filter-coffee': 2 }) // starts with a sample order
  const [preview, setPreview] = useState(false)
  const status = openStatus()

  const change = (id, by) =>
    setCart((current) => {
      const qty = Math.max(0, (current[id] || 0) + by)
      const next = { ...current, [id]: qty }
      if (qty === 0) delete next[id]
      return next
    })

  const lines = allDishes.filter((d) => cart[d.id]).map((d) => ({ ...d, qty: cart[d.id] }))
  const total = lines.reduce((sum, l) => sum + l.qty * l.price, 0)
  const count = lines.reduce((sum, l) => sum + l.qty, 0)

  const message = [
    `Hi ${BUSINESS}, I'd like to order:`,
    ...lines.map((l) => `${l.qty} × ${l.name} (${formatINR(l.qty * l.price)})`),
    `Total: ${formatINR(total)}`,
    '',
    'Pickup at 1:00 pm, please.',
  ].join('\n')

  return (
    <DemoLayout name={BUSINESS} type="restaurant">
      <div style={{ color: c.ink }}>
        {/* Site header */}
        <header style={{ background: c.yellow }}>
          <Container className="flex h-16 items-center justify-between">
            <p className="text-xl font-extrabold">{BUSINESS}</p>
            <nav aria-label="Restaurant" className="flex gap-5 font-semibold">
              <a href="#menu" className="hover:underline">Menu</a>
              <a href="#visit" className="hover:underline">Visit</a>
            </nav>
          </Container>
        </header>

        {/* Hero */}
        <section style={{ background: c.yellow }} className="pb-14">
          <Container className="grid items-center gap-8 pt-6 lg:grid-cols-2 lg:pt-10">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3.5 py-1.5 text-sm font-semibold">
                <span className="size-2.5 rounded-full" style={{ background: status.open ? c.leaf : '#c2410c' }} />
                {status.text}
              </p>
              <h1 className="mt-5 text-4xl font-extrabold sm:text-6xl">South Indian breakfasts and meals, made fresh every morning</h1>
              <p className="mt-5 max-w-lg text-lg">
                Dosas, thalis and filter coffee in Indiranagar. Order ahead on WhatsApp and skip the queue.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#menu" className="inline-flex min-h-12 items-center rounded-xl px-5 font-bold text-white" style={{ background: c.leaf }}>
                  See the menu
                </a>
                <a href="#visit" className="inline-flex min-h-12 items-center rounded-xl border-2 px-5 font-bold" style={{ borderColor: c.ink }}>
                  Find us
                </a>
              </div>
            </div>
            <HeroArt />
          </Container>
        </section>

        {/* Menu + order */}
        <section id="menu" style={{ background: c.cream }} className="py-16 sm:py-20">
          <Container>
            <h2 className="text-4xl font-extrabold">Menu</h2>
            <p className="mt-2 text-lg opacity-80">All vegetarian. Add dishes, then send your order on WhatsApp.</p>

            <div role="tablist" aria-label="Menu categories" className="mt-8 flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={category === cat}
                  onClick={() => setCategory(cat)}
                  className="min-h-11 rounded-full border-2 px-4 font-semibold transition-colors"
                  style={category === cat ? { background: c.ink, color: '#fff', borderColor: c.ink } : { borderColor: c.ink }}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_22rem]">
              <ul role="tabpanel" aria-label={category} className="grid gap-4 sm:grid-cols-2">
                {menu[category].map((dish) => (
                  <li key={dish.id} className="flex gap-4 rounded-2xl border-2 bg-white p-4" style={{ borderColor: c.ink }}>
                    <Plate color={dish.color} />
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="text-lg font-bold">{dish.name}</h3>
                        <span className="font-bold">{formatINR(dish.price)}</span>
                      </div>
                      <p className="mt-1 text-[15px] opacity-75">{dish.desc}</p>
                      <div className="mt-3 flex items-center gap-2">
                        {cart[dish.id] ? (
                          <>
                            <button type="button" onClick={() => change(dish.id, -1)} aria-label={`One less ${dish.name}`} className="grid size-11 place-items-center rounded-full border-2" style={{ borderColor: c.ink }}>
                              <Minus className="size-4" />
                            </button>
                            <span className="w-6 text-center font-bold" aria-live="polite">{cart[dish.id]}</span>
                            <button type="button" onClick={() => change(dish.id, 1)} aria-label={`One more ${dish.name}`} className="grid size-11 place-items-center rounded-full border-2" style={{ borderColor: c.ink }}>
                              <Plus className="size-4" />
                            </button>
                          </>
                        ) : (
                          <button type="button" onClick={() => change(dish.id, 1)} className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 font-semibold text-white" style={{ background: c.leaf }}>
                            <Plus className="size-4" aria-hidden="true" /> Add
                          </button>
                        )}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Order summary */}
              <aside aria-label="Your order" className="h-fit rounded-3xl border-2 bg-white p-6 lg:sticky lg:top-16" style={{ borderColor: c.ink }}>
                <h3 className="flex items-center gap-2 text-xl font-bold">
                  <ShoppingBag className="size-5" aria-hidden="true" /> Your order
                </h3>
                {lines.length === 0 ? (
                  <p className="mt-4 opacity-75">Nothing added yet. Tap Add on any dish.</p>
                ) : (
                  <ul className="mt-4 space-y-2">
                    {lines.map((l) => (
                      <li key={l.id} className="flex justify-between gap-3">
                        <span>
                          {l.qty} × {l.name}
                        </span>
                        <span className="font-semibold">{formatINR(l.qty * l.price)}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <p className="mt-4 flex justify-between border-t-2 pt-4 text-lg font-extrabold" style={{ borderColor: c.ink }}>
                  <span>Total</span>
                  <span>{formatINR(total)}</span>
                </p>
                <button
                  type="button"
                  disabled={count === 0}
                  onClick={() => setPreview(true)}
                  className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#25d366] px-5 font-bold text-[#0b2b14] disabled:opacity-50"
                >
                  <WhatsAppIcon className="size-5" /> Send order on WhatsApp
                </button>
              </aside>
            </div>
          </Container>
        </section>

        {/* Visit */}
        <section id="visit" className="bg-white py-16 sm:py-20">
          <Container className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="text-4xl font-extrabold">Visit us</h2>
              <p className="mt-4 flex items-center gap-2 text-lg">
                <MapPin className="size-5" aria-hidden="true" /> Indiranagar, Bengaluru (sample location)
              </p>
              <h3 className="mt-8 flex items-center gap-2 text-xl font-bold">
                <Clock className="size-5" aria-hidden="true" /> Opening hours
              </h3>
              <dl className="mt-3 divide-y-2 rounded-2xl border-2" style={{ borderColor: c.ink }}>
                {hours.map(([days, time]) => (
                  <div key={days} className="flex justify-between gap-4 px-4 py-3" style={{ borderColor: c.ink }}>
                    <dt className="font-semibold">{days}</dt>
                    <dd>{time}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <MapEmbed query="Indiranagar, Bengaluru" title="Map of Indiranagar, Bengaluru" />
          </Container>
        </section>
      </div>

      <MessagePreview
        open={preview}
        onClose={() => setPreview(false)}
        title="Your order message"
        business={BUSINESS}
        message={message}
      />
    </DemoLayout>
  )
}
