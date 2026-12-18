import { MapPin, Trophy, Users } from 'lucide-react'
import { achievements } from '../data/achievements.js'
import Placeholder from '../components/Placeholder.jsx'
import Reveal from '../components/Reveal.jsx'
import Section from '../components/Section.jsx'

const byId = Object.fromEntries(achievements.map((a) => [a.id, a]))

// A drawn conference badge for the openSUSE card
function SpeakerBadge() {
  return (
    <svg viewBox="0 0 160 210" className="h-auto w-32 shrink-0 sm:w-40" aria-hidden="true">
      <path d="M58 0 L72 58 M102 0 L88 58" stroke="#0b0b0b" strokeWidth="8" strokeLinecap="round" />
      <rect x="66" y="50" width="28" height="18" rx="4" fill="#0b0b0b" />
      <g transform="rotate(4 80 135)">
        <rect x="18" y="62" width="124" height="146" rx="14" fill="#fff" stroke="#0b0b0b" strokeWidth="3" />
        <path d="M18 76 a14 14 0 0 1 14 -14 h96 a14 14 0 0 1 14 14 v26 h-124z" fill="#04140d" />
        <rect x="64" y="70" width="32" height="6" rx="3" fill="#fff" />
        <text x="80" y="96" textAnchor="middle" fontFamily="inherit" fontSize="13" fontWeight="800" fill="#00a86b">Speaker</text>
        <circle cx="80" cy="132" r="18" fill="#ffd6e0" />
        <circle cx="80" cy="126" r="7" fill="#0b0b0b" />
        <path d="M67 145 a13 11 0 0 1 26 0" fill="#0b0b0b" />
        <rect x="38" y="160" width="84" height="8" rx="4" fill="#0b0b0b" />
        <rect x="50" y="176" width="60" height="6" rx="3" fill="#c9ced2" />
        <rect x="58" y="190" width="44" height="6" rx="3" fill="#00a86b" />
      </g>
    </svg>
  )
}

export default function Achievements() {
  const talk = byId.opensuse
  const sih = byId.sih
  const aayam = byId.aayam

  return (
    <Section id="achievements" tone="night" title="Achievements" intro="On stage, at hackathons and behind the scenes.">
      <div className="grid gap-5 lg:grid-cols-3">
        <Reveal className="flex flex-col gap-6 rounded-3xl bg-brand p-7 text-ink sm:flex-row sm:items-center sm:p-9 lg:col-span-2">
          <div className="flex-1">
            <h3 className="text-3xl font-extrabold sm:text-4xl">{talk.title}</h3>
            <p className="mt-3 inline-flex items-center gap-2 text-lg font-semibold">
              <MapPin className="size-5" aria-hidden="true" /> {talk.place}
            </p>
            <p className="mt-4 text-lg">{talk.text}</p>
            {talk.talk ? (
              <p className="mt-4 text-lg">
                Talk: <strong>{talk.talk}</strong>
              </p>
            ) : (
              <Placeholder className="mt-4">TODO: talk title (data/achievements.js)</Placeholder>
            )}
          </div>
          <SpeakerBadge />
        </Reveal>

        <Reveal delay={0.08} className="flex flex-col rounded-3xl bg-blush p-7 text-ink sm:p-9">
          <Trophy className="size-9" aria-hidden="true" />
          <h3 className="mt-5 text-2xl font-extrabold">{sih.title}</h3>
          <p className="mt-3">{sih.text}</p>
        </Reveal>

        <Reveal
          delay={0.12}
          className="grid gap-6 rounded-3xl border-2 border-night-line bg-night-soft p-7 sm:p-9 md:grid-cols-[1.3fr_1fr] md:items-center lg:col-span-3"
        >
          <div>
            <Users className="size-9 text-brand" aria-hidden="true" />
            <h3 className="mt-5 text-2xl font-extrabold">{aayam.title}</h3>
            <p className="mt-3 text-night-muted">{aayam.text}</p>
          </div>
          <dl className="grid grid-cols-2 gap-4">
            {aayam.stats.map((s) => (
              // flex-col-reverse puts the number on top but keeps <dt> first in the markup
              <div key={s.label} className="flex flex-col-reverse rounded-2xl border-2 border-night-line p-5">
                <dt className="mt-1 text-night-muted">{s.label}</dt>
                <dd className="text-5xl font-extrabold text-brand">{s.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  )
}
