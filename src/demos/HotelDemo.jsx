import { useState } from 'react'
import { BedDouble, Car, Coffee, MapPin, Plane, Trees, Users, Wifi } from 'lucide-react'
import Container from '../components/Container.jsx'
import { WhatsAppIcon } from '../components/BrandIcons.jsx'
import { daysBetween, formatINR, todayISO } from '../lib/format.js'
import DemoLayout from './DemoLayout.jsx'
import MapEmbed from './MapEmbed.jsx'
import MessagePreview from './MessagePreview.jsx'

// Demo: a made-up guest house. All rooms and prices are samples.
const BUSINESS = 'Banyan Courtyard'
const c = { teal: '#0e4f4f', coral: '#ff6f59', sand: '#f3ebdd', ink: '#10201f' }

const rooms = [
  { id: 'garden', name: 'Garden room', price: 3200, guests: 2, bed: 'Queen bed', desc: 'Opens onto the garden, with a writing desk and a rain shower.', tone: '#cfe5d0' },
  { id: 'courtyard', name: 'Courtyard suite', price: 4800, guests: 3, bed: 'King bed and day bed', desc: 'Looks over the courtyard and the old banyan tree, with a sitting area.', tone: '#f6d5b8' },
  { id: 'family', name: 'Family room', price: 5600, guests: 4, bed: 'Two queen beds', desc: 'Space for four, with a small pantry and a quiet reading corner.', tone: '#d7dcf0' },
]

const amenities = [
  { label: 'Free Wi-Fi', Icon: Wifi },
  { label: 'Breakfast included', Icon: Coffee },
  { label: 'Parking', Icon: Car },
  { label: 'Airport pickup on request', Icon: Plane },
  { label: 'Garden courtyard', Icon: Trees },
]

function HeroArt() {
  return (
    <svg viewBox="0 0 420 320" className="h-auto w-full" role="img" aria-label="Illustration of a guest house with arches and a large banyan tree">
      <circle cx="80" cy="64" r="40" fill={c.coral} opacity=".9" />
      <rect x="0" y="268" width="420" height="52" fill="#0a3b3b" />
      {/* building */}
      <path d="M150 120 L300 120 L320 140 L130 140 Z" fill="#b5462f" />
      <rect x="140" y="140" width="170" height="130" fill={c.sand} />
      <rect x="140" y="140" width="170" height="10" fill="#000" opacity=".08" />
      {[160, 205, 250].map((x) => (
        <path key={x} d={`M${x} 270 V214 a20 20 0 0 1 40 0 V270 Z`} fill="#0a3b3b" opacity=".85" />
      ))}
      {[165, 255].map((x) => (
        <rect key={x} x={x} y="162" width="30" height="26" rx="4" fill="#f6c343" />
      ))}
      {/* banyan tree */}
      <path d="M330 270 C 326 220, 334 200, 340 180" stroke="#5b3a29" strokeWidth="14" fill="none" strokeLinecap="round" />
      {[300, 318, 362, 380].map((x) => (
        <path key={x} d={`M${x} 170 V262`} stroke="#5b3a29" strokeWidth="2.5" opacity=".7" />
      ))}
      <ellipse cx="340" cy="150" rx="74" ry="48" fill="#2f7d5b" />
      <ellipse cx="310" cy="134" rx="40" ry="28" fill="#3d9a6f" />
      <ellipse cx="372" cy="138" rx="34" ry="24" fill="#2a6f50" />
      <ellipse cx="338" cy="118" rx="30" ry="18" fill="#4fb07f" opacity=".7" />
    </svg>
  )
}

export default function HotelDemo() {
  const today = todayISO()
  // prefilled with a sample stay so the estimate shows right away
  const [booking, setBooking] = useState({
    checkIn: todayISO(7),
    checkOut: todayISO(9),
    guests: 2,
    room: 'courtyard',
    name: '',
  })
  const [error, setError] = useState('')
  const [preview, setPreview] = useState(false)

  const room = rooms.find((r) => r.id === booking.room)
  const nights = booking.checkIn && booking.checkOut ? daysBetween(booking.checkIn, booking.checkOut) : 0
  const estimate = nights > 0 ? nights * room.price : 0

  const update = (e) => {
    const { name, value } = e.target
    setBooking((b) => ({ ...b, [name]: name === 'guests' ? Number(value) : value }))
    setError('')
  }

  function chooseRoom(id) {
    const chosen = rooms.find((r) => r.id === id)
    setBooking((b) => ({ ...b, room: id, guests: Math.min(b.guests, chosen.guests) }))
    document.getElementById('book')?.scrollIntoView()
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (nights <= 0) return setError('Check-out must be at least one day after check-in.')
    if (booking.guests > room.guests) return setError(`The ${room.name} sleeps up to ${room.guests}. Choose a bigger room or fewer guests.`)
    if (!booking.name.trim()) return setError('Please add your name.')
    setPreview(true)
  }

  const message = [
    `Hi ${BUSINESS}, I'd like to book:`,
    `Room: ${room.name}`,
    `Check-in: ${booking.checkIn}`,
    `Check-out: ${booking.checkOut} (${nights} ${nights === 1 ? 'night' : 'nights'})`,
    `Guests: ${booking.guests}`,
    `Estimate: ${formatINR(estimate)}`,
    `Name: ${booking.name.trim()}`,
  ].join('\n')

  const field = 'mt-1.5 min-h-12 w-full rounded-xl border-2 bg-white px-4 text-base'
  const label = 'block font-semibold'

  return (
    <DemoLayout name={BUSINESS} type="guest house">
      <div style={{ color: c.ink, background: c.sand }}>
        <header style={{ background: c.teal }} className="text-white">
          <Container className="flex h-16 items-center justify-between">
            <p className="text-xl font-extrabold">{BUSINESS}</p>
            <nav aria-label="Guest house" className="flex gap-5 font-semibold">
              <a href="#rooms" className="hover:underline">Rooms</a>
              <a href="#book" className="hover:underline">Book</a>
            </nav>
          </Container>
        </header>

        <section style={{ background: c.teal }} className="pb-14 text-white">
          <Container className="grid items-center gap-8 pt-6 lg:grid-cols-2 lg:pt-10">
            <div>
              <h1 className="text-4xl font-extrabold sm:text-6xl">A quiet courtyard stay in the middle of the city</h1>
              <p className="mt-5 max-w-lg text-lg text-white/85">
                Nine rooms around a garden courtyard in Malleshwaram, with South Indian breakfast every morning.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#book" className="inline-flex min-h-12 items-center rounded-xl px-5 font-bold" style={{ background: c.coral, color: c.ink }}>
                  Check availability
                </a>
                <a href="#rooms" className="inline-flex min-h-12 items-center rounded-xl border-2 border-white/60 px-5 font-bold hover:border-white">
                  See rooms
                </a>
              </div>
            </div>
            <HeroArt />
          </Container>
        </section>

        <section aria-label="Amenities" className="border-b-2 bg-white py-6" style={{ borderColor: c.ink }}>
          <Container>
            <ul className="flex flex-wrap gap-x-8 gap-y-3 font-semibold">
              {amenities.map(({ label: text, Icon }) => (
                <li key={text} className="inline-flex items-center gap-2">
                  <Icon className="size-5" style={{ color: c.teal }} aria-hidden="true" /> {text}
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <section id="rooms" className="py-16 sm:py-20">
          <Container>
            <h2 className="text-4xl font-extrabold">Rooms</h2>
            <ul className="mt-8 grid gap-6 lg:grid-cols-3">
              {rooms.map((r) => (
                <li key={r.id} className="flex flex-col overflow-hidden rounded-3xl border-2 bg-white" style={{ borderColor: c.ink }}>
                  <div className="grid aspect-[16/9] place-items-center border-b-2" style={{ background: r.tone, borderColor: c.ink }} aria-hidden="true">
                    <BedDouble className="size-16" style={{ color: c.teal }} strokeWidth={1.5} />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-2xl font-bold">{r.name}</h3>
                    <p className="mt-2 opacity-80">{r.desc}</p>
                    <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[15px] font-semibold">
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="size-4" aria-hidden="true" /> Up to {r.guests}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <BedDouble className="size-4" aria-hidden="true" /> {r.bed}
                      </span>
                    </p>
                    <p className="mt-4 text-2xl font-extrabold">
                      {formatINR(r.price)} <span className="text-base font-medium opacity-70">per night</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => chooseRoom(r.id)}
                      className="mt-5 min-h-12 rounded-xl px-5 font-bold text-white"
                      style={{ background: c.teal }}
                    >
                      Book this room
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <section id="book" className="bg-white py-16 sm:py-20">
          <Container className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
            <form onSubmit={handleSubmit} noValidate className="rounded-3xl border-2 p-6 sm:p-8" style={{ borderColor: c.ink }}>
              <h2 className="text-3xl font-extrabold">Booking enquiry</h2>
              <p className="mt-2 opacity-80">Choose your dates. We'll confirm availability on WhatsApp.</p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="hotel-checkin" className={label}>Check-in</label>
                  <input id="hotel-checkin" name="checkIn" type="date" min={today} value={booking.checkIn} onChange={update} className={field} style={{ borderColor: c.ink }} />
                </div>
                <div>
                  <label htmlFor="hotel-checkout" className={label}>Check-out</label>
                  <input id="hotel-checkout" name="checkOut" type="date" min={booking.checkIn || today} value={booking.checkOut} onChange={update} className={field} style={{ borderColor: c.ink }} />
                </div>
                <div>
                  <label htmlFor="hotel-room" className={label}>Room</label>
                  <select id="hotel-room" name="room" value={booking.room} onChange={update} className={field} style={{ borderColor: c.ink }}>
                    {rooms.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.name} · {formatINR(r.price)}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="hotel-guests" className={label}>Guests</label>
                  <select id="hotel-guests" name="guests" value={booking.guests} onChange={update} className={field} style={{ borderColor: c.ink }}>
                    {[1, 2, 3, 4].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? 'guest' : 'guests'}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="hotel-name" className={label}>Your name</label>
                  <input id="hotel-name" name="name" autoComplete="name" value={booking.name} onChange={update} className={field} style={{ borderColor: c.ink }} />
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-baseline justify-between gap-2 rounded-2xl px-5 py-4" style={{ background: c.sand }}>
                <span className="font-semibold">
                  {nights > 0 ? `${nights} ${nights === 1 ? 'night' : 'nights'} × ${formatINR(room.price)}` : 'Choose your dates'}
                </span>
                <span className="text-2xl font-extrabold">{formatINR(estimate)}</span>
              </div>

              <p role="alert" className="mt-3 min-h-6 font-medium text-red-700">
                {error}
              </p>

              <button type="submit" className="mt-2 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#25d366] px-5 font-bold text-[#0b2b14]">
                <WhatsAppIcon className="size-5" /> Send enquiry on WhatsApp
              </button>
            </form>

            <div className="flex flex-col gap-4">
              <h2 className="text-3xl font-extrabold">Getting here</h2>
              <p className="flex items-center gap-2 text-lg">
                <MapPin className="size-5" aria-hidden="true" /> Malleshwaram, Bengaluru (sample location)
              </p>
              <MapEmbed query="Malleshwaram, Bengaluru" title="Map of Malleshwaram, Bengaluru" className="flex-1" />
            </div>
          </Container>
        </section>
      </div>

      <MessagePreview open={preview} onClose={() => setPreview(false)} title="Your booking enquiry" business={BUSINESS} message={message} />
    </DemoLayout>
  )
}
