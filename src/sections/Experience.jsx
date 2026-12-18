import { experience } from '../data/experience.js'
import Icon from '../components/Icon.jsx'
import Reveal from '../components/Reveal.jsx'
import Section from '../components/Section.jsx'

export default function Experience() {
  return (
    <Section id="experience" title="Experience" intro="Research, freelance work and study.">
      {/* left border is the timeline, each item adds a dot */}
      <ol className="ml-4 space-y-6 border-l-2 border-ink pl-10">
        {experience.map((item, i) => (
          <Reveal as="li" key={item.role} delay={i * 0.06} className="relative">
            <span className="absolute top-6 -left-[calc(3.625rem+1px)] grid size-9 place-items-center rounded-full border-2 border-ink bg-brand">
              <Icon name={item.icon} className="size-4" />
            </span>
            <div className="grid gap-x-6 gap-y-2 rounded-2xl border-2 border-ink bg-paper p-6 sm:grid-cols-[1fr_auto] sm:p-7">
              <div>
                <h3 className="text-2xl font-bold">{item.role}</h3>
                <p className="mt-1 font-semibold text-brand-dark">{item.org}</p>
              </div>
              <p className="font-medium text-muted sm:text-right">{item.period}</p>
              <p className="text-muted sm:col-span-2">{item.summary}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}
