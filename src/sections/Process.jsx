import { steps } from '../data/process.js'
import Reveal from '../components/Reveal.jsx'
import Section from '../components/Section.jsx'

export default function Process() {
  return (
    <Section
      id="process"
      tone="paper"
      eyebrow="How it works"
      title={
        <>
          From first message to <em>launch</em>.
        </>
      }
      intro="A simple process, so you always know what's happening and what comes next."
      className="pt-4 sm:pt-8"
    >
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => (
          <Reveal as="li" key={step.title} delay={i * 0.08} className="rounded-3xl border border-ink/[0.08] bg-white/70 p-6">
            <span className="grid size-14 place-items-center rounded-2xl bg-ink font-mono text-lg font-semibold text-lime">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className="mt-6 text-xl font-semibold tracking-tight">{step.title}</h3>
            <p className="mt-2 text-stone">{step.text}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}
