import { ArrowUpRight, GitMerge, GitPullRequest, Mic } from 'lucide-react'
import { contributions, mergedSearchUrl, repoPullsUrl, totals } from '../data/openSource.js'
import { achievements } from '../data/achievements.js'
import Placeholder from '../components/Placeholder.jsx'
import PRFeed from '../components/PRFeed.jsx'
import Reveal from '../components/Reveal.jsx'
import Section from '../components/Section.jsx'

const talk = achievements.find((a) => a.id === 'opensuse')

export default function OpenSource() {
  return (
    <Section
      id="open-source"
      eyebrow="Open source"
      title={
        <>
          Reviewed and merged by the <em>maintainers</em>.
        </>
      }
      intro="Open source is where I learned to write code other people depend on. Every pull request here was reviewed by the project's own team before it went in, and all of it is public."
    >
      {/* totals card spans two rows on desktop */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <TotalsCard />
        {contributions.map((project, i) => (
          <ContributionCard key={project.repo} project={project} delay={(i % 3) * 0.06} />
        ))}
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <PRFeed />
        {talk && <TalkBanner />}
      </div>
    </Section>
  )
}

function TotalsCard() {
  return (
    <Reveal className="spotlight flex flex-col justify-between overflow-hidden rounded-3xl border border-lime/20 bg-night-2 bg-[radial-gradient(120%_70%_at_0%_0%,rgb(196_248_42/0.16),transparent_60%)] p-7 sm:p-8 md:col-span-2 lg:col-span-1 lg:row-span-2">
      <div>
        <GitMerge className="size-7 text-lime" aria-hidden="true" />
        <p className="mt-10 text-7xl leading-none font-bold tracking-tighter sm:text-8xl">
          {totals.merged}
        </p>
        <p className="mt-3 text-lg text-snow">pull requests merged on GitHub</p>
        <p className="mt-6 text-fog">
          <span className="font-semibold text-snow">{totals.openSource}</span> of them in open-source projects run by other communities, from CPython to Kubernetes. Most of the rest went
          into my team's hackathon projects.
        </p>
      </div>
      <a
        href={mergedSearchUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-flex min-h-11 items-center gap-1.5 font-medium text-lime hover:underline"
      >
        See every one on GitHub <ArrowUpRight className="size-4" aria-hidden="true" />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </Reveal>
  )
}

function ContributionCard({ project, delay }) {
  const { name, repo, count, text, highlight } = project
  return (
    <Reveal as="article" delay={delay} className="spotlight flex flex-col rounded-3xl border border-white/10 bg-night-2 p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="truncate font-mono text-xs text-fog">{repo}</p>
          <h3 className="mt-1.5 text-xl font-semibold tracking-tight">{name}</h3>
        </div>
        <p className="shrink-0 text-right leading-none">
          <span className="block text-4xl font-bold tracking-tighter text-lime">{count}</span>
          <span className="mt-1 block text-xs text-fog">merged</span>
        </p>
      </div>
      <p className="mt-4 text-[15px] text-fog">{text}</p>
      <div className="mt-auto flex flex-col gap-1 pt-5 text-sm">
        {highlight && (
          <a href={highlight.url} target="_blank" rel="noopener noreferrer" className="group/pr flex gap-2 text-snow/90">
            <GitPullRequest className="mt-0.5 size-4 shrink-0 text-violet" aria-hidden="true" />
            <span className="underline decoration-white/20 underline-offset-4 transition-colors group-hover/pr:decoration-lime">
              {highlight.title}
            </span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
        <a
          href={repoPullsUrl(repo)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-1 font-medium text-lime hover:underline"
        >
          View pull requests <ArrowUpRight className="size-3.5" aria-hidden="true" />
          <span className="sr-only"> in {name} (opens in a new tab)</span>
        </a>
      </div>
    </Reveal>
  )
}

function TalkBanner() {
  return (
    <Reveal className="spotlight flex flex-col justify-center gap-6 overflow-hidden rounded-3xl border border-white/10 bg-night-2 p-6 sm:p-8">
      <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-lime text-ink">
        <Mic className="size-6" aria-hidden="true" />
      </span>
      <div>
        <p className="font-mono text-xs tracking-[0.18em] text-lime uppercase">On stage · {talk.place}</p>
        <h3 className="mt-2 text-2xl font-semibold tracking-tight">{talk.title}</h3>
        {talk.talk ? (
          <p className="mt-1.5 text-snow/90">“{talk.talk}”</p>
        ) : (
          <Placeholder className="mt-2">TODO: talk title (data/achievements.js)</Placeholder>
        )}
        <p className="mt-1.5 text-fog">{talk.text}</p>
      </div>
    </Reveal>
  )
}
