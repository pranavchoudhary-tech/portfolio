import { contributions } from '../data/openSource.js'
import Container from '../components/Container.jsx'
import Marquee from '../components/Marquee.jsx'

// Instead of client logos: the projects that merged my PRs (names only).
export default function ProofBar() {
  return (
    <section aria-labelledby="proof-title" className="border-y border-white/[0.07] bg-night-2/60 py-7">
      <Container className="flex flex-col gap-5 md:flex-row md:items-center md:gap-10">
        <h2 id="proof-title" className="shrink-0 font-mono text-xs font-medium tracking-[0.18em] text-fog uppercase">
          Code merged into
        </h2>
        <Marquee duration={45} className="min-w-0 flex-1">
          {contributions.map((project) => (
            <span
              key={project.repo}
              className="flex items-center gap-3 text-xl font-semibold tracking-tight whitespace-nowrap text-snow/85"
            >
              {project.name}
              <span className="rounded-full border border-white/10 px-2 py-0.5 font-mono text-xs font-normal text-fog">
                {project.count} merged
              </span>
            </span>
          ))}
        </Marquee>
      </Container>
    </section>
  )
}
