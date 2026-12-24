import { steps } from '../data/process.js'
import Reveal from '../components/Reveal.jsx'
import Section from '../components/Section.jsx'

export default function Process() {
  return (
    <Section
      id="process"
      eyebrow="How it works"
      title={
        <>
          From first message to <em>launch</em>.
        </>
      }
      intro="A simple process, so you always know what's happening and what comes next."
    >
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => (
          <Reveal as="li" key={step.title} delay={i * 0.08} className="rounded-3xl border border-main/10 bg-card p-6">
            <span className="block text-5xl leading-none font-bold tracking-tighter text-accent">{i + 1}</span>
            <h3 className="mt-8 text-xl font-semibold tracking-tight">{step.title}</h3>
            <p className="mt-2 text-soft">{step.text}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}
