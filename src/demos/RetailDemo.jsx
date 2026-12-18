import { useMemo, useState } from 'react'
import { Clock, MapPin, Search } from 'lucide-react'
import Container from '../components/Container.jsx'
import { WhatsAppIcon } from '../components/BrandIcons.jsx'
import { formatINR } from '../lib/format.js'
import DemoLayout from './DemoLayout.jsx'
import MapEmbed from './MapEmbed.jsx'
import MessagePreview from './MessagePreview.jsx'

// Demo: a made-up handloom store. All products and prices are samples.
const BUSINESS = 'Kora Studio'
const c = { indigo: '#1e2a78', marigold: '#ff9f1c', ink: '#14162b', paper: '#f7f6f2' }

const products = [
  { id: 'ikat-saree', name: 'Ikat cotton saree', cat: 'Sarees', price: 3450, look: ['stripes', '#1e2a78', '#ff9f1c'] },
  { id: 'temple-silk', name: 'Silk saree with temple border', cat: 'Sarees', price: 8900, look: ['border', '#8b1e3f', '#e6b422'] },
  { id: 'chanderi', name: 'Chanderi saree', cat: 'Sarees', price: 4200, look: ['dots', '#cfe3d6', '#2e6b4f'] },
  { id: 'block-cushion', name: 'Block-print cushion cover', cat: 'Home', price: 650, look: ['checks', '#f4e3c3', '#c8553d'] },
  { id: 'dhurrie', name: 'Handwoven cotton dhurrie', cat: 'Home', price: 2400, look: ['stripes', '#e9d8b4', '#1e2a78'] },
  { id: 'table-runner', name: 'Kalamkari table runner', cat: 'Home', price: 900, look: ['diagonal', '#3b2a20', '#e9b872'] },
  { id: 'khadi-tote', name: 'Khadi tote bag', cat: 'Gifts', price: 450, look: ['plain', '#e8e1d3', '#14162b'] },
  { id: 'cotton-stole', name: 'Handloom cotton stole', cat: 'Gifts', price: 1100, look: ['diagonal', '#ff9f1c', '#fff4df'] },
  { id: 'coaster-set', name: 'Woven coaster set (6)', cat: 'Gifts', price: 380, look: ['checks', '#1e2a78', '#f7f6f2'] },
]
const categories = ['All', 'Sarees', 'Home', 'Gifts']

// CSS gradient patterns in place of product photos
function fabric([pattern, a, b]) {
  switch (pattern) {
    case 'stripes':
      return { background: `repeating-linear-gradient(90deg, ${a} 0 18px, ${b} 18px 24px)` }
    case 'border':
      return { background: `linear-gradient(${a} 0 72%, ${b} 72% 78%, ${a} 78% 84%, ${b} 84%)` }
    case 'dots':
      return { background: `radial-gradient(${b} 3px, transparent 3.5px) 0 0 / 20px 20px, ${a}` }
    case 'checks':
      return {
        background: `repeating-linear-gradient(0deg, ${b}66 0 10px, transparent 10px 20px), repeating-linear-gradient(90deg, ${b}66 0 10px, transparent 10px 20px), ${a}`,
      }
    case 'diagonal':
      return { background: `repeating-linear-gradient(45deg, ${a} 0 14px, ${b} 14px 20px)` }
    default:
      return { background: `linear-gradient(160deg, ${a}, ${a} 60%, ${b}22)` }
  }
}

function HeroArt() {
  const folds = [
    ['#ff9f1c', '#fff4df'],
    ['#8b1e3f', '#e6b422'],
    ['#2e6b4f', '#cfe3d6'],
    ['#f7f6f2', '#1e2a78'],
  ]
  return (
    <svg viewBox="0 0 400 300" className="h-auto w-full" role="img" aria-label="Illustration of a stack of folded handwoven fabrics">
      <defs>
        {folds.map(([a, b], i) => (
          <pattern key={i} id={`fold-${i}`} width="16" height="16" patternUnits="userSpaceOnUse">
            <rect width="16" height="16" fill={a} />
            <rect width="4" height="16" fill={b} />
          </pattern>
        ))}
      </defs>
      <circle cx="320" cy="60" r="46" fill="#ff9f1c" opacity=".9" />
      <ellipse cx="200" cy="272" rx="150" ry="14" fill="#000" opacity=".25" />
      {folds.map((_, i) => {
        const y = 222 - i * 46
        const x = 70 + (i % 2) * 14
        return (
          <g key={i}>
            <rect x={x} y={y} width="240" height="44" rx="10" fill={`url(#fold-${i})`} stroke="#14162b" strokeWidth="2.5" />
            <rect x={x} y={y + 30} width="240" height="14" rx="6" fill="#000" opacity=".12" />
          </g>
        )
      })}
      <path d="M316 60 l40 -18" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".7" />
    </svg>
  )
}

export default function RetailDemo() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('featured')
  const [asking, setAsking] = useState(null) // the product being asked about

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = products.filter((p) => (category === 'All' || p.cat === category) && p.name.toLowerCase().includes(q))
    if (sort === 'low') return [...list].sort((a, b) => a.price - b.price)
    if (sort === 'high') return [...list].sort((a, b) => b.price - a.price)
    return list
  }, [query, category, sort])

  const message = asking
    ? `Hi ${BUSINESS}, is the ${asking.name} (${formatINR(asking.price)}) available? Could you share a few more photos?`
    : ''

  const field = 'min-h-12 rounded-xl border-2 bg-white px-4 text-base'

  return (
    <DemoLayout name={BUSINESS} type="retail shop">
      <div style={{ color: c.ink, background: c.paper }}>
        <header style={{ background: c.indigo }} className="text-white">
          <Container className="flex h-16 items-center justify-between">
            <p className="text-xl font-extrabold tracking-tight">{BUSINESS}</p>
            <nav aria-label="Store" className="flex gap-5 font-semibold">
              <a href="#catalogue" className="hover:underline">Shop</a>
              <a href="#store" className="hover:underline">Visit</a>
            </nav>
          </Container>
        </header>

        <section style={{ background: c.indigo }} className="pb-14 text-white">
          <Container className="grid items-center gap-8 pt-6 lg:grid-cols-2 lg:pt-10">
            <div>
              <h1 className="text-4xl font-extrabold sm:text-6xl">Handwoven sarees and home goods from Indian looms</h1>
              <p className="mt-5 max-w-lg text-lg text-white/85">
                Visit our Jayanagar store, or ask about any piece on WhatsApp and we'll send more photos.
              </p>
              <a
                href="#catalogue"
                className="mt-8 inline-flex min-h-12 items-center rounded-xl px-5 font-bold"
                style={{ background: c.marigold, color: c.ink }}
              >
                Browse the catalogue
              </a>
            </div>
            <HeroArt />
          </Container>
        </section>

        <section id="catalogue" className="py-16 sm:py-20">
          <Container>
            <h2 className="text-4xl font-extrabold">Catalogue</h2>

            <div className="mt-6 flex flex-wrap items-end gap-3">
              <div className="relative min-w-60 flex-1">
                <label htmlFor="retail-search" className="sr-only">
                  Search products
                </label>
                <Search className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 opacity-60" aria-hidden="true" />
                <input
                  id="retail-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search sarees, cushions, gifts…"
                  className={`${field} w-full pl-12`}
                  style={{ borderColor: c.ink }}
                />
              </div>
              <div>
                <label htmlFor="retail-sort" className="sr-only">
                  Sort by
                </label>
                <select id="retail-sort" value={sort} onChange={(e) => setSort(e.target.value)} className={field} style={{ borderColor: c.ink }}>
                  <option value="featured">Featured</option>
                  <option value="low">Price: low to high</option>
                  <option value="high">Price: high to low</option>
                </select>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={category === cat}
                  onClick={() => setCategory(cat)}
                  className="min-h-11 rounded-full border-2 px-4 font-semibold"
                  style={category === cat ? { background: c.indigo, color: '#fff', borderColor: c.indigo } : { borderColor: c.ink }}
                >
                  {cat}
                </button>
              ))}
            </div>

            <p className="mt-6 font-medium opacity-75" aria-live="polite">
              {visible.length} {visible.length === 1 ? 'product' : 'products'}
            </p>

            {visible.length === 0 ? (
              <div className="mt-4 rounded-3xl border-2 border-dashed p-10 text-center" style={{ borderColor: c.ink }}>
                <p className="text-xl font-bold">Nothing matches “{query}”</p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('')
                    setCategory('All')
                  }}
                  className="mt-4 min-h-11 rounded-xl border-2 px-4 font-semibold"
                  style={{ borderColor: c.ink }}
                >
                  Clear search
                </button>
              </div>
            ) : (
              <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {visible.map((p) => (
                  <li key={p.id} className="flex flex-col overflow-hidden rounded-3xl border-2 bg-white" style={{ borderColor: c.ink }}>
                    <div className="aspect-[4/3] border-b-2" style={{ ...fabric(p.look), borderColor: c.ink }} aria-hidden="true" />
                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-sm font-semibold opacity-60">{p.cat}</p>
                      <h3 className="mt-1 text-lg font-bold">{p.name}</h3>
                      <p className="mt-1 text-xl font-extrabold">{formatINR(p.price)}</p>
                      <button
                        type="button"
                        onClick={() => setAsking(p)}
                        className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border-2 px-4 font-semibold hover:bg-[#25d366]/15"
                        style={{ borderColor: c.ink }}
                      >
                        <WhatsAppIcon className="size-5" /> Ask on WhatsApp
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Container>
        </section>

        <section id="store" className="bg-white py-16 sm:py-20">
          <Container className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="text-4xl font-extrabold">Visit the store</h2>
              <p className="mt-4 flex items-center gap-2 text-lg">
                <MapPin className="size-5" aria-hidden="true" /> Jayanagar, Bengaluru (sample location)
              </p>
              <p className="mt-3 flex items-center gap-2 text-lg">
                <Clock className="size-5" aria-hidden="true" /> Every day, 10:30 am – 8:30 pm
              </p>
              <p className="mt-6 max-w-md text-lg opacity-80">
                Every piece is woven by hand, so colours vary a little. Ask us on WhatsApp and we'll send photos in
                daylight before you visit.
              </p>
            </div>
            <MapEmbed query="Jayanagar, Bengaluru" title="Map of Jayanagar, Bengaluru" />
          </Container>
        </section>
      </div>

      <MessagePreview
        open={Boolean(asking)}
        onClose={() => setAsking(null)}
        title="Ask about a product"
        business={BUSINESS}
        message={message}
      />
    </DemoLayout>
  )
}
