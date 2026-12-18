import { ArrowUpRight } from 'lucide-react'
import { projects } from '../data/projects.js'
import { profile } from '../data/profile.js'
import Button from '../components/Button.jsx'
import Placeholder from '../components/Placeholder.jsx'
import ProjectArt from '../components/ProjectArt.jsx'
import Reveal from '../components/Reveal.jsx'
import Section from '../components/Section.jsx'
import { GitHubIcon } from '../components/BrandIcons.jsx'

export default function Projects() {
  return (
    <Section id="projects" tone="blush" title="Projects" intro="A food delivery frontend, a browser game, a drone and a hackathon build.">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal
            as="article"
            key={project.id}
            delay={(i % 2) * 0.08}
            className="group flex flex-col overflow-hidden rounded-3xl border-2 border-ink bg-paper"
          >
            <div className="aspect-video overflow-hidden border-b-2 border-ink">
              <ProjectArt id={project.id} className="size-full transition-transform duration-500 group-hover:scale-[1.04]" />
            </div>

            <div className="flex flex-1 flex-col p-6 sm:p-7">
              <h3 className="text-2xl font-bold">{project.title}</h3>
              <p className="mt-2 text-muted">{project.summary}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li key={tag} className="rounded-full border-2 border-ink px-3 py-0.5 text-sm font-semibold">
                    {tag}
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                {project.live && (
                  <Button href={project.live} className="min-h-11">
                    Live demo <ArrowUpRight className="size-4" aria-hidden="true" />
                  </Button>
                )}
                <Button
                  href={project.repo || profile.contact.github}
                  variant="secondary"
                  className="min-h-11"
                  aria-label={project.repo ? `View code for ${project.title}` : `${project.title}: more on my GitHub`}
                >
                  <GitHubIcon className="size-5" /> {project.repo ? 'View code' : 'GitHub'}
                </Button>
                {(!project.live || !project.repo) && <Placeholder>TODO: live and repo links (data/projects.js)</Placeholder>}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
