import { Navigation } from 'lucide-react'

// Maps embed from a plain search URL, no API key needed
export default function MapEmbed({ query, title, className = '' }) {
  const q = encodeURIComponent(query)
  return (
    <div className={`flex flex-col overflow-hidden rounded-3xl border-2 border-ink ${className}`}>
      <iframe
        title={title}
        src={`https://www.google.com/maps?q=${q}&output=embed`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="min-h-72 w-full flex-1 border-0"
      />
      <a
        href={`https://www.google.com/maps/search/?api=1&query=${q}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-12 items-center justify-center gap-2 border-t-2 border-ink bg-paper font-semibold hover:bg-mist"
      >
        <Navigation className="size-4" aria-hidden="true" /> Get directions
      </a>
    </div>
  )
}
