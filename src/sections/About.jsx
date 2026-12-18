import { GraduationCap } from 'lucide-react'
import { profile } from '../data/profile.js'
import Icon from '../components/Icon.jsx'
import Reveal from '../components/Reveal.jsx'
import Section from '../components/Section.jsx'

export default function About() {
  const { education, interests, about } = profile
  return (
    <Section id="about" title="About me">
      <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <Reveal className="space-y-5 text-lg leading-relaxed">
          {about.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </Reveal>

        <div className="space-y-5">
          <Reveal className="rounded-3xl border-2 border-ink bg-mist p-6 sm:p-7">
            <div className="flex items-start gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl border-2 border-ink bg-brand">
                <GraduationCap className="size-6" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-xl font-bold">Education</h3>
                <p className="mt-1">{education.degree}</p>
                <p className="text-muted">{education.college}</p>
              </div>
            </div>
            <dl className="mt-6 grid grid-cols-2 gap-4 border-t-2 border-ink pt-5">
              <div>
                <dt className="text-sm text-muted">CGPA</dt>
                <dd className="text-3xl font-extrabold">{education.cgpa}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Year</dt>
                <dd className="mt-1 font-semibold leading-snug">{education.year}</dd>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={0.08} className="rounded-3xl border-2 border-ink p-6 sm:p-7">
            <h3 className="text-xl font-bold">What I'm into</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {interests.map((item) => (
                <li key={item.label} className="inline-flex items-center gap-2 rounded-full border-2 border-ink px-3.5 py-1.5 font-medium">
                  <Icon name={item.icon} className="size-4 text-brand-dark" />
                  {item.label}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
