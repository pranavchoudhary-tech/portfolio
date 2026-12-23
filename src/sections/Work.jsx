import { ArrowUpRight, Check } from 'lucide-react'
import { featuredProjects, moreProjects } from '../data/projects.js'
import { profile } from '../data/profile.js'
import { GitHubIcon } from '../components/BrandIcons.jsx'
import BrowserFrame from '../components/BrowserFrame.jsx'
import Button from '../components/Button.jsx'
import Picture from '../components/Picture.jsx'
import Placeholder from '../components/Placeholder.jsx'
import Reveal from '../components/Reveal.jsx'
import Section from '../components/Section.jsx'

export default function Work() {
  return (
    <Section
      id="work"
      eyebrow="Selected work"
      title={
        <>
          Real projects you can <em>try</em>.
        </>
      }
      intro="Open the live sites, play the game or watch the demo. The code for every one is on GitHub."
      aside={
        profile.contact.github && (
          <Button href={profile.contact.github} variant="ghost" arrow>
            <GitHubIcon className="size-4" /> All my code
          </Button>
        )
      }
    >
      <div className="space-y-6">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
      <MoreProjects />
    </Section>
  )
}

function ProjectCard({ project }) {
  const { id, title, category, context, summary, built, stack, image, live, repo, glow } = project

  return (
    <article
      aria-labelledby={`${id}-title`}
      className="spotlight overflow-hidden rounded-[28px] border border-white/10 bg-night-2 p-5 sm:p-8 lg:p-10"
      style={{ '--glow': `${glow}22` }}
    >
      {/* glow in the project's colour */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 -right-40 size-[460px] rounded-full opacity-20 blur-[120px]"
        style={{ background: glow }}
      />

      <div className="relative grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
        <div className="lg:order-last">
          <BrowserFrame url={live} image={image} />
        </div>

        <div>
          <p className="font-mono text-xs tracking-[0.18em] text-fog uppercase">{category}</p>
          <h3 id={`${id}-title`} className="mt-4 text-3xl font-bold sm:text-4xl">
            {title}
          </h3>
          <p className="mt-2.5 text-sm text-fog">{context}</p>
          <p className="mt-5 leading-relaxed text-fog">{summary}</p>

          <p className="mt-6 text-sm font-semibold text-snow">What I built</p>
          <ul className="mt-3 space-y-2">
            {built.map((item) => (
              <li key={item} className="flex gap-3 text-[15px] leading-snug text-snow/85">
                <Check className="mt-0.5 size-4 shrink-0 text-lime" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>

          <ul aria-label="Built with" className="mt-6 flex flex-wrap gap-2">
            {stack.map((tech) => (
              <li key={tech} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-fog">
                {tech}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap gap-3">
            {live && (
              <Button href={live} size="sm" arrow>
                Visit live site
              </Button>
            )}
            {repo && (
              <Button href={repo} size="sm" variant="ghost">
                <GitHubIcon className="size-4" /> Code
              </Button>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

function MoreProjects() {
  return (
    <div className="mt-24 sm:mt-28">
      <Reveal>
        <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">More things I've built</h3>
      </Reveal>
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {moreProjects.map((project, i) => (
          <Reveal
            as="li"
            key={project.id}
            delay={i * 0.08}
            className="spotlight group flex flex-col rounded-3xl border border-white/10 bg-night-2 p-3.5"
          >
            <div className="overflow-hidden rounded-xl border border-white/10">
              <Picture {...project.image} className="transition-transform duration-700 group-hover:scale-[1.04]" />
            </div>
            <div className="flex flex-1 flex-col px-2.5 pt-5 pb-2">
              <p className="font-mono text-xs tracking-[0.18em] text-fog uppercase">{project.category}</p>
              <h4 className="mt-2 text-xl font-semibold tracking-tight">{project.title}</h4>
              <p className="mt-2 text-[15px] text-fog">{project.summary}</p>
              <ul aria-label="Built with" className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li key={tech} className="rounded-full border border-white/10 px-2.5 py-0.5 font-mono text-xs text-fog">
                    {tech}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap items-center gap-x-5 pt-3 text-sm font-medium">
                {project.live && <TextLink href={project.live}>{project.liveLabel ?? 'Live site'}</TextLink>}
                {project.repo && <TextLink href={project.repo}>Code</TextLink>}
                {!project.live && !project.repo && <Placeholder>TODO: live or repo link (data/projects.js)</Placeholder>}
              </div>
            </div>
          </Reveal>
        ))}
      </ul>
    </div>
  )
}

function TextLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 text-lime hover:underline">
      {children} <ArrowUpRight className="size-3.5" aria-hidden="true" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}
