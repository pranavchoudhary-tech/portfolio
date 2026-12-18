import { ArrowRight, Check, Info } from 'lucide-react'
import { demos } from '../data/demos.js'
import Button from '../components/Button.jsx'
import Reveal from '../components/Reveal.jsx'
import Section from '../components/Section.jsx'

// mini preview of each demo in a browser frame
function Preview({ demo }) {
  const { bg, ink, accent } = demo.palette
  return (
    <div className="overflow-hidden rounded-2xl border-2 border-ink bg-paper" aria-hidden="true">
      <div className="flex items-center gap-1.5 border-b-2 border-ink px-3 py-2">
        <span className="size-2.5 rounded-full bg-[#ff5a7a]" />
        <span className="size-2.5 rounded-full bg-blush" />
        <span className="size-2.5 rounded-full bg-brand" />
        <span className="ml-2 truncate rounded-md bg-mist px-2 py-0.5 text-xs text-muted">
          {demo.name.toLowerCase().replace(/\s+/g, '')}.demo
        </span>
      </div>
      <div className="flex h-48 flex-col justify-between p-5" style={{ background: bg, color: ink }}>
        <div className="flex items-center justify-between text-xs font-bold">
          <span>{demo.name}</span>
          <span className="flex gap-3 opacity-75">
            <span>Home</span>
            <span>Visit</span>
          </span>
        </div>
        <div>
          <p className="text-2xl leading-tight font-extrabold">{demo.headline}</p>
          <span className="mt-3 inline-block rounded-lg px-3 py-1.5 text-xs font-bold text-white" style={{ background: accent }}>
            {demo.cta}
          </span>
        </div>
      </div>
    </div>
  )
}

export default function DemoGallery() {
  return (
    <Section
      id="demos"
      tone="mist"
      title="See what your website could look like"
      intro="Three working demo websites. Open one on your phone and try it: browse the menu, search the catalogue, send a booking enquiry."
    >
      <Reveal className="mb-10 flex items-start gap-3 rounded-2xl border-2 border-ink bg-paper p-4 sm:items-center">
        <Info className="mt-0.5 size-5 shrink-0 text-brand-dark sm:mt-0" aria-hidden="true" />
        <p>
          <strong>These are demos, not client work.</strong> The businesses are fictional and were made up to show what I
          can build.
        </p>
      </Reveal>

      <div className="grid gap-6 lg:grid-cols-3">
        {demos.map((demo, i) => (
          <Reveal as="article" key={demo.path} delay={i * 0.08} className="flex flex-col rounded-3xl border-2 border-ink bg-paper p-5">
            <Preview demo={demo} />
            <p className="mt-5 text-sm font-semibold text-brand-dark">Demo · {demo.type}</p>
            <h3 className="mt-1 text-2xl font-bold">{demo.name}</h3>
            <p className="mt-2 text-muted">{demo.blurb}</p>
            <ul className="mt-4 space-y-1.5">
              {demo.features.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <Check className="mt-1 size-4 shrink-0 text-brand-dark" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-6">
              <Button to={demo.path} className="w-full">
                Open the {demo.type.toLowerCase()} demo <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
