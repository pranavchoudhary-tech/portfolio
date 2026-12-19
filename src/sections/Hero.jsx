import { motion } from 'framer-motion'
import { Mic } from 'lucide-react'
import { profile } from '../data/profile.js'
import { totals } from '../data/openSource.js'
import { featuredProjects, moreProjects } from '../data/projects.js'
import Button from '../components/Button.jsx'
import Container from '../components/Container.jsx'
import CountUp from '../components/CountUp.jsx'
import PRFeed from '../components/PRFeed.jsx'

const ease = [0.22, 1, 0.36, 1]

// derived from the data so it stays in sync
const liveProjects = [...featuredProjects, ...moreProjects].filter((p) => p.live).length

const stats = [
  { value: totals.merged, label: 'pull requests merged', count: true },
  { value: liveProjects, label: 'live projects to explore', count: true },
  { value: '2026', label: 'openSUSE Conference speaker' },
]

// headline line that slides up from behind a mask
function Line({ delay, children }) {
  return (
    // bottom padding so descenders (g, p, y) don't get clipped
    <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
      <motion.span className="block" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.9, ease, delay }}>
        {children}
        {/* keeps a space between lines for screen readers */}{' '}
      </motion.span>
    </span>
  )
}

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease, delay },
})

export default function Hero() {
  const { availability, location } = profile

  return (
    <section
      id="top"
      className="spotlight grain relative isolate overflow-hidden pt-32 pb-24 sm:pt-40 lg:pt-44 lg:pb-32"
      style={{ '--glow': 'rgb(196 248 42 / 0.06)' }}
    >
      {/* background grid and glows */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="bg-grid fade-radial absolute inset-0" />
        <div className="absolute -top-48 -left-40 size-[560px] animate-float rounded-full bg-lime/[0.12] blur-[130px]" />
        <div className="absolute top-10 -right-48 size-[540px] animate-float rounded-full bg-violet/[0.14] blur-[130px] [animation-delay:-4.5s]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-night" />
      </div>

      <Container className="grid items-center gap-16 lg:grid-cols-[1.12fr_0.88fr] lg:gap-14">
        <div>
          {availability && (
            <motion.p
              {...fadeUp(0)}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] py-1.5 pr-4 pl-2.5 text-sm text-fog backdrop-blur"
            >
              <span aria-hidden="true" className="relative flex size-2.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-lime opacity-60" />
                <span className="relative inline-flex size-2.5 rounded-full bg-lime" />
              </span>
              <span className="text-snow">{availability}</span>
              <span aria-hidden="true" className="text-white/20">
                /
              </span>
              {location}
            </motion.p>
          )}

          <h1 className="mt-7 text-[clamp(2.6rem,6.6vw,5.4rem)] leading-[0.95] font-bold tracking-[-0.045em]">
            <Line delay={0.1}>Websites that</Line>
            <Line delay={0.2}>bring in</Line>
            <Line delay={0.3}>
              <em className="text-lime">customers.</em>
            </Line>
          </h1>

          <motion.p {...fadeUp(0.45)} className="mt-7 max-w-xl text-lg text-fog sm:text-xl">
            I'm Pranav, a full-stack developer in Bangalore whose code is merged into{' '}
            <span className="text-snow">CPython, pandas and openSUSE</span>. I design and build fast, mobile-first websites
            for restaurants, shops, hotels and growing businesses.
          </motion.p>

          <motion.div {...fadeUp(0.55)} className="mt-9 flex flex-wrap gap-3">
            <Button to="/#contact" arrow>
              Start your project
            </Button>
            <Button to="/#work" variant="ghost">
              See my work
            </Button>
          </motion.div>

          <motion.dl {...fadeUp(0.65)} className="mt-14 grid max-w-xl grid-cols-3 gap-5 border-t border-white/10 pt-7">
            {stats.map((stat) => (
              // dt comes first for screen readers, flex-col-reverse shows the number on top.
              // justify-end keeps the numbers lined up when a label wraps.
              <div key={stat.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-1.5 text-sm leading-snug text-fog">{stat.label}</dt>
                <dd className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  {stat.count ? <CountUp value={stat.value} /> : stat.value}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 48, rotate: 1.5 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 1.1, ease, delay: 0.35 }}
          className="relative"
        >
          <div aria-hidden="true" className="absolute -inset-8 -z-10 rounded-[40px] bg-lime/[0.07] blur-3xl" />
          <PRFeed />
          <div className="absolute -top-7 -left-7 hidden animate-float items-center gap-3 rounded-2xl border border-white/10 bg-night-3/90 py-2.5 pr-4 pl-2.5 shadow-[0_20px_50px_-15px_rgb(0_0_0/0.8)] backdrop-blur lg:flex">
            <span className="grid size-9 place-items-center rounded-xl bg-lime text-ink">
              <Mic className="size-4" aria-hidden="true" />
            </span>
            <span className="leading-tight">
              <span className="block text-xs text-fog">Speaker</span>
              <span className="block text-sm font-semibold">openSUSE Conference 2026</span>
            </span>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
