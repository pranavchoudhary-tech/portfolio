import Container from './Container.jsx'
import Reveal from './Reveal.jsx'

// Shared section layout. An <em> in the title becomes the serif accent.
// tone is one of the tone-* classes in index.css. Without it the section keeps its parent's colours.
export default function Section({ id, tone, eyebrow, title, intro, aside, className = '', children }) {
  const headingId = `${id}-title`
  const colors = tone ? `tone-${tone} bg-page text-main` : ''
  return (
    <section id={id} aria-labelledby={title ? headingId : undefined} className={`relative py-24 sm:py-32 ${colors} ${className}`}>
      <Container>
        {title && (
          <div className="mb-14 flex flex-col gap-8 sm:mb-16 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading id={headingId} eyebrow={eyebrow} title={title} intro={intro} />
            {aside && <Reveal delay={0.1} className="shrink-0">{aside}</Reveal>}
          </div>
        )}
        {children}
      </Container>
    </section>
  )
}

export function Eyebrow({ children }) {
  return (
    <p className="flex items-center gap-2.5 font-mono text-xs font-medium tracking-[0.18em] text-accent uppercase">
      <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
      {children}
    </p>
  )
}

export function SectionHeading({ id, eyebrow, title, intro, className = 'max-w-3xl' }) {
  return (
    <Reveal className={className}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 id={id} className="mt-5 text-[clamp(2.25rem,5.2vw,4rem)] font-bold">
        {title}
      </h2>
      {intro && <p className="mt-5 max-w-2xl text-lg text-soft sm:text-xl">{intro}</p>}
    </Reveal>
  )
}
