import Container from './Container.jsx'
import Reveal from './Reveal.jsx'

const tones = {
  paper: 'bg-paper text-ink',
  mist: 'bg-mist text-ink',
  blush: 'bg-blush text-ink',
  night: 'bg-night text-paper',
  brand: 'bg-brand text-ink',
}

const introColor = {
  paper: 'text-muted',
  mist: 'text-muted',
  blush: 'text-ink/75',
  night: 'text-night-muted',
  brand: 'text-ink',
}

// shared section layout: spacing, heading and optional intro
export default function Section({ id, tone = 'paper', title, intro, className = '', children }) {
  const headingId = `${id}-title`
  return (
    <section id={id} aria-labelledby={title ? headingId : undefined} className={`${tones[tone]} py-20 sm:py-28 ${className}`}>
      <Container>
        {title && (
          <Reveal className="mb-12 max-w-2xl sm:mb-14">
            <h2 id={headingId} className="text-4xl font-extrabold sm:text-5xl">
              {title}
            </h2>
            {intro && <p className={`mt-4 text-lg ${introColor[tone]}`}>{intro}</p>}
          </Reveal>
        )}
        {children}
      </Container>
    </section>
  )
}
