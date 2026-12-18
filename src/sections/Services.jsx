import { ArrowRight } from 'lucide-react'
import { customers, services } from '../data/services.js'
import Button from '../components/Button.jsx'
import Icon from '../components/Icon.jsx'
import Reveal from '../components/Reveal.jsx'
import Section from '../components/Section.jsx'

export default function Services() {
  const [first, ...rest] = services
  return (
    <Section
      id="services"
      title="Websites for Bangalore businesses"
      intro="I build fast, mobile-first websites that help local customers find you, see what you offer and get in touch."
    >
      <Reveal>
        <h3 className="font-semibold text-muted">Who I work with</h3>
        <ul className="mt-3 flex flex-wrap gap-2.5">
          {customers.map((c) => (
            <li key={c.label} className="inline-flex items-center gap-2 rounded-full bg-blush px-4 py-2 font-semibold">
              <Icon name={c.icon} className="size-4" />
              {c.label}
            </li>
          ))}
        </ul>
      </Reveal>

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {/* first service gets the big dark card */}
        <Reveal className="flex flex-col justify-between rounded-3xl bg-ink p-7 text-paper md:col-span-2">
          <span className="grid size-14 place-items-center rounded-2xl bg-brand text-ink">
            <Icon name={first.icon} className="size-7" />
          </span>
          <div className="mt-10">
            <h3 className="text-3xl font-extrabold">{first.title}</h3>
            <p className="mt-3 max-w-md text-lg text-night-muted">{first.text}</p>
          </div>
        </Reveal>

        {rest.map((s, i) => (
          <Reveal key={s.title} delay={(i % 4) * 0.05} className="rounded-3xl border-2 border-ink p-6">
            <span className="grid size-12 place-items-center rounded-xl border-2 border-ink bg-brand">
              <Icon name={s.icon} className="size-6" />
            </span>
            <h3 className="mt-5 text-xl font-bold">{s.title}</h3>
            <p className="mt-2 text-muted">{s.text}</p>
          </Reveal>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Button to="/#demos">
          See demo websites <ArrowRight className="size-4" aria-hidden="true" />
        </Button>
        <Button to="/#pricing" variant="secondary">
          See pricing
        </Button>
      </div>
    </Section>
  )
}
