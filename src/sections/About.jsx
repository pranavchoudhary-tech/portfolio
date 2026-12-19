import { GraduationCap, Mail, MapPin } from 'lucide-react'
import { profile } from '../data/profile.js'
import { experience } from '../data/experience.js'
import { achievements } from '../data/achievements.js'
import { skillGroups } from '../data/skills.js'
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons.jsx'
import Icon from '../components/Icon.jsx'
import Placeholder from '../components/Placeholder.jsx'
import Reveal from '../components/Reveal.jsx'
import Section from '../components/Section.jsx'

const card = 'spotlight rounded-3xl border border-white/10 bg-night-2 p-6 sm:p-8'
const label = 'font-mono text-xs tracking-[0.18em] text-fog uppercase'

export default function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title={
        <>
          Hi, I'm <em>Pranav</em>.
        </>
      }
    >
      <div className="grid gap-4 lg:grid-cols-12">
        <ProfileCard />
        <Reveal delay={0.08} className={`${card} lg:col-span-7`}>
          <h3 className={label}>My story</h3>
          <div className="mt-5 space-y-4 text-lg leading-relaxed text-snow/85">
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Reveal>
        <ExperienceCard />
        <Highlights />
        <Toolbox />
      </div>
    </Section>
  )
}

function ProfileCard() {
  const { name, initials, role, location, photo, education, interests, contact } = profile
  const links = [
    contact.github && { label: 'GitHub', href: contact.github, Icon: GitHubIcon },
    contact.linkedin && { label: 'LinkedIn', href: contact.linkedin, Icon: LinkedInIcon },
    contact.email && { label: 'Email', href: `mailto:${contact.email}`, Icon: Mail },
  ].filter(Boolean)

  return (
    <Reveal className={`${card} relative overflow-hidden lg:col-span-5 lg:row-span-2`}>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(80%_55%_at_100%_0%,rgb(167_139_250/0.2),transparent_60%),radial-gradient(70%_50%_at_0%_100%,rgb(196_248_42/0.12),transparent_60%)]"
      />
      <div className="relative flex h-full flex-col">
        {/* takes up the rest of the card height */}
        <div className="relative isolate min-h-[260px] flex-1 overflow-hidden rounded-2xl border border-white/10 bg-night lg:min-h-[300px]">
          {photo ? (
            <img src={photo} alt={`Portrait of ${name}`} className="absolute inset-0 size-full object-cover" />
          ) : (
            // initials until there is a photo
            <div aria-hidden="true" className="absolute inset-0">
              <div className="bg-grid fade-radial absolute inset-0 opacity-70" />
              <div className="absolute top-1/2 left-1/2 grid size-32 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-lime text-5xl font-bold tracking-tight text-ink shadow-[0_0_80px_-10px_rgb(196_248_42/0.6)]">
                {initials}
              </div>
              <p className="absolute bottom-4 left-4 font-mono text-[11px] tracking-wider text-fog">12.97° N · 77.59° E</p>
            </div>
          )}
          {!photo && <Placeholder className="absolute top-4 left-4 max-w-[calc(100%-2rem)]">TODO: photo (data/profile.js)</Placeholder>}
        </div>

        <h3 className="mt-7 text-3xl font-bold">{name}</h3>
        {/* location wraps as one piece on narrow phones */}
        <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-fog">
          <span>
            {role}
            <span className="sr-only">,</span>
          </span>
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <MapPin className="size-4" aria-hidden="true" /> {location}
          </span>
        </p>

        <div className="mt-7 flex gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <GraduationCap className="mt-0.5 size-5 shrink-0 text-lime" aria-hidden="true" />
          <p className="text-[15px] leading-snug">
            {education.degree}
            <span className="mt-1 block text-fog">
              {education.college} · CGPA {education.cgpa} · {education.year}
            </span>
          </p>
        </div>

        <h4 className={`${label} mt-7`}>Outside the browser</h4>
        <ul className="mt-3 flex flex-wrap gap-2">
          {interests.map((interest) => (
            <li key={interest} className="rounded-full border border-white/10 px-3 py-1 text-sm text-snow/85">
              {interest}
            </li>
          ))}
        </ul>

        <ul className="mt-auto flex gap-2 pt-8">
          {links.map(({ label: text, href, Icon: LinkIcon }) => {
            const external = href.startsWith('http')
            return (
              <li key={text}>
                <a
                  href={href}
                  {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                  className="grid size-11 place-items-center rounded-full border border-white/15 text-snow transition-colors hover:border-lime hover:text-lime"
                >
                  <LinkIcon className="size-5" aria-hidden="true" />
                  <span className="sr-only">
                    {text}
                    {external && ' (opens in a new tab)'}
                  </span>
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </Reveal>
  )
}

function ExperienceCard() {
  return (
    <Reveal delay={0.08} className={`${card} lg:col-span-7`}>
      <h3 className={label}>Experience</h3>
      <ol className="mt-6 space-y-6 border-l border-white/10 pl-6">
        {experience.map((item) => (
          <li key={item.role} className="relative">
            <span aria-hidden="true" className="absolute top-1.5 -left-[29.5px] size-2.5 rounded-full bg-lime ring-4 ring-night-2" />
            <p className="font-mono text-xs text-fog">{item.period}</p>
            <h4 className="mt-1 font-semibold tracking-tight text-snow">{item.role}</h4>
            <p className="text-sm text-fog">{item.org}</p>
            {item.summary ? (
              <p className="mt-1.5 text-[15px] text-snow/80">{item.summary}</p>
            ) : (
              <Placeholder className="mt-2">TODO: summary (data/experience.js)</Placeholder>
            )}
          </li>
        ))}
      </ol>
    </Reveal>
  )
}

function Highlights() {
  // the talk already has a banner in the open source section
  const items = achievements.filter((a) => a.id !== 'opensuse')
  return (
    <div className="grid gap-4 lg:col-span-5">
      {items.map((item, i) => (
        <Reveal key={item.id} delay={i * 0.08} className={card}>
          <div className="flex items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/[0.06] text-lime">
              <Icon name={item.icon} className="size-5" />
            </span>
            <h3 className="text-lg font-semibold tracking-tight">{item.title}</h3>
          </div>
          <p className="mt-3 text-fog">{item.text}</p>
          {item.stats && (
            <dl className="mt-5 flex gap-10">
              {item.stats.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse">
                  <dt className="text-sm text-fog">{stat.label}</dt>
                  <dd className="text-3xl font-bold tracking-tight">{stat.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </Reveal>
      ))}
    </div>
  )
}

function Toolbox() {
  return (
    <Reveal delay={0.08} className={`${card} lg:col-span-7`}>
      <h3 className={label}>Toolbox</h3>
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {skillGroups.map((group) => (
          <div key={group.title}>
            <h4 className="text-sm font-semibold text-snow">{group.title}</h4>
            <ul className="mt-3 flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <li key={skill} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-snow/85">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Reveal>
  )
}
