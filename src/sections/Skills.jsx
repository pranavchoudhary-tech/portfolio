import { skillGroups } from '../data/skills.js'
import Icon from '../components/Icon.jsx'
import Reveal from '../components/Reveal.jsx'
import Section from '../components/Section.jsx'

export default function Skills() {
  return (
    <Section id="skills" tone="mist" title="Skills" intro="The tools I use to take a project from database to browser.">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group, i) => (
          <Reveal key={group.title} delay={i * 0.06} className="rounded-3xl border-2 border-ink bg-paper p-6">
            <span className="grid size-12 place-items-center rounded-xl border-2 border-ink bg-brand">
              <Icon name={group.icon} className="size-6" />
            </span>
            <h3 className="mt-5 text-xl font-bold">{group.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <li key={skill} className="rounded-lg bg-brand-soft px-3 py-1.5 font-semibold">
                  {skill}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
