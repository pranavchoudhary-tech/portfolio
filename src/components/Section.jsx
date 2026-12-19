import Container from './Container.jsx'
import Reveal from './Reveal.jsx'

// Shared section layout. An <em> in the title becomes the serif accent; tone is 'dark' or 'paper'.
export default function Section({ id, tone = 'dark', eyebrow, title, intro, aside, className = '', children }) {
  const headingId = `${id}-title`
  return (
    <section id={id} aria-labelledby={title ? headingId : undefined} className={`relative py-24 sm:py-32 ${className}`}>
      <Container>
        {title && (
          <div className="mb-14 flex flex-col gap-8 sm:mb-16 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading id={headingId} tone={tone} eyebrow={eyebrow} title={title} intro={intro} />
            {aside && <Reveal delay={0.1} className="shrink-0">{aside}</Reveal>}
          </div>
        )}
        {children}
      </Container>
    </section>
  )
}

export function Eyebrow({ tone = 'dark', children }) {
  return (
    <p
      className={`flex items-center gap-2.5 font-mono text-xs font-medium tracking-[0.18em] uppercase ${
        tone === 'paper' ? 'text-lime-deep' : 'text-lime'
      }`}
    >
      <span aria-hidden="true" className={`size-1.5 rounded-full ${tone === 'paper' ? 'bg-lime-deep' : 'bg-lime'}`} />
      {children}
    </p>
  )
}

export function SectionHeading({ id, tone = 'dark', eyebrow, title, intro, className = 'max-w-3xl' }) {
  return (
    <Reveal className={className}>
      {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
      <h2 id={id} className="mt-5 text-[clamp(2.25rem,5.2vw,4rem)] font-bold">
        {title}
      </h2>
      {intro && <p className={`mt-5 max-w-2xl text-lg sm:text-xl ${tone === 'paper' ? 'text-stone' : 'text-fog'}`}>{intro}</p>}
    </Reveal>
  )
}
