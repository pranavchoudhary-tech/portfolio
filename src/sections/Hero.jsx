import { motion } from 'framer-motion'
import { ArrowRight, MapPin } from 'lucide-react'
import { profile } from '../data/profile.js'
import Button from '../components/Button.jsx'
import Container from '../components/Container.jsx'
import HeroArt from '../components/HeroArt.jsx'
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons.jsx'

// quick facts under the hero
const credentials = [
  { label: 'Quantitative Research Consultant', org: 'WorldQuant' },
  { label: 'Speaker', org: 'openSUSE Conference 2026' },
  { label: 'Hackathon', org: 'Smart India Hackathon 2025' },
  { label: 'B.Tech CSE (AI & ML) · CGPA 8.0', org: 'Newton School of Technology' },
]

// stagger the intro lines
const rise = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay },
})

const socialLink = 'inline-flex min-h-11 items-center gap-2 font-medium hover:text-ink'

export default function Hero() {
  return (
    <section aria-label="Introduction" className="border-b-2 border-ink">
      <Container className="grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:py-20">
        <div>
          <motion.p {...rise(0)} className="inline-flex items-center gap-2 rounded-full bg-blush px-3.5 py-1.5 text-sm font-semibold">
            <span className="relative flex size-2.5" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-60" />
              <span className="relative inline-flex size-2.5 rounded-full bg-brand" />
            </span>
            Taking freelance projects in Bangalore
          </motion.p>

          <motion.h1 {...rise(0.08)} className="mt-6 text-5xl font-extrabold sm:text-6xl xl:text-7xl">
            {profile.name}
          </motion.h1>
          <motion.p {...rise(0.14)} className="mt-4 text-xl font-semibold text-brand-dark sm:text-2xl">
            {profile.role}
          </motion.p>
          <motion.p {...rise(0.2)} className="mt-5 max-w-xl text-lg text-muted">
            {profile.intro}
          </motion.p>

          <motion.div {...rise(0.26)} className="mt-8 flex flex-wrap gap-3">
            <Button to="/#projects">
              View my work <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
            <Button to="/#services" variant="secondary">
              Get a website for your business
            </Button>
          </motion.div>

          <motion.div {...rise(0.32)} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-muted">
            <a href={profile.contact.github} target="_blank" rel="noopener noreferrer" className={socialLink}>
              {/* the logo is aria-hidden, so name it for screen readers */}
              <GitHubIcon className="size-5" /> <span className="sr-only">GitHub: </span>pranavchoudhary-tech
            </a>
            {profile.contact.linkedin && (
              <a href={profile.contact.linkedin} target="_blank" rel="noopener noreferrer" className={socialLink}>
                <LinkedInIcon className="size-5" /> LinkedIn
              </a>
            )}
            <span className="inline-flex items-center gap-2">
              <MapPin className="size-5" aria-hidden="true" /> {profile.location}
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="overflow-hidden rounded-3xl border-2 border-ink bg-brand pt-8"
        >
          <HeroArt />
        </motion.div>
      </Container>

      <div className="border-t-2 border-ink">
        <Container>
          {/* the gap over a dark background draws the dividers */}
          <ul className="grid grid-cols-2 gap-0.5 bg-ink lg:grid-cols-4" aria-label="Highlights">
            {credentials.map((c) => (
              <li key={c.org} className="bg-paper px-4 py-5 sm:px-6">
                <p className="text-sm text-muted">{c.label}</p>
                <p className="mt-0.5 text-lg font-bold leading-snug">{c.org}</p>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  )
}
