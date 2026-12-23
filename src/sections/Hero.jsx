import { motion } from 'framer-motion'
import { KeyRound, Smartphone, UserRound } from 'lucide-react'
import { profile } from '../data/profile.js'
import { services } from '../data/services.js'
import { greeting, whatsappLink } from '../lib/contact.js'
import { WhatsAppIcon } from '../components/BrandIcons.jsx'
import Button from '../components/Button.jsx'
import Container from '../components/Container.jsx'
import ServiceArt from '../components/ServiceArt.jsx'

const ease = [0.22, 1, 0.36, 1]

const promises = [
  { Icon: UserRound, text: 'You deal with me directly' },
  { Icon: Smartphone, text: 'Built for phones first' },
  { Icon: KeyRound, text: 'Your domain, in your name' },
]

const heroServices = ['website', 'whatsapp', 'menu', 'maps'].map((id) => services.find((s) => s.id === id))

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
  const { availability, location, contact } = profile

  return (
    <section
      id="top"
      className="spotlight grain relative isolate overflow-hidden pt-28 pb-16 sm:pt-40 sm:pb-24 lg:pt-44 lg:pb-32"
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
            I'm Pranav, a web developer in Bangalore. I build websites for restaurants, cafes, shops and hotels, so people
            can <span className="text-snow">see your menu or products, find you on the map and message you on WhatsApp</span>.
          </motion.p>

          <motion.div {...fadeUp(0.55)} className="mt-9 flex flex-wrap gap-3">
            {contact.whatsapp ? (
              <Button href={whatsappLink(contact.whatsapp, greeting)}>
                <WhatsAppIcon className="size-5" /> Chat on WhatsApp
              </Button>
            ) : (
              <Button to="/#contact" arrow>
                Start your project
              </Button>
            )}
            <Button to="/#work" variant="ghost">
              See my work
            </Button>
          </motion.div>

          <motion.ul
            {...fadeUp(0.65)}
            className="mt-10 grid max-w-xl gap-3 border-t border-white/10 pt-6 sm:mt-14 sm:grid-cols-3 sm:gap-5 sm:pt-7"
          >
            {promises.map(({ Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-[15px] leading-snug text-snow/85 sm:items-start">
                <Icon className="size-5 shrink-0 text-lime" aria-hidden="true" />
                {text}
              </li>
            ))}
          </motion.ul>
        </div>

        <HeroArt />
      </Container>
    </section>
  )
}

// Desktop only. On a phone it would just push the services further down.
function HeroArt() {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, y: 48, rotate: 1.5 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 1.1, ease, delay: 0.35 }}
      className="relative hidden lg:block"
    >
      <div className="absolute -inset-8 -z-10 rounded-[40px] bg-lime/[0.07] blur-3xl" />
      <div className="grid grid-cols-2 gap-4">
        {heroServices.map((service, i) => (
          <div
            key={service.id}
            className={`group rounded-3xl bg-white p-2.5 text-ink shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)] ${
              i % 2 ? 'translate-y-10' : ''
            }`}
          >
            {/* zoom shrinks the whole picture, text included */}
            <div className="[zoom:0.62]">
              <ServiceArt type={service.art} className="h-64 rounded-[26px]" />
            </div>
            <p className="px-2 pt-3 pb-1.5 text-[15px] font-semibold tracking-tight">{service.title}</p>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
