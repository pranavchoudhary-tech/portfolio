import { problems, reasons, services } from '../data/services.js'
import Icon from '../components/Icon.jsx'
import Reveal from '../components/Reveal.jsx'
import Section from '../components/Section.jsx'
import ServiceArt from '../components/ServiceArt.jsx'

export default function Services() {
  return (
    <Section
      id="services"
      tone="paper"
      eyebrow="For business owners"
      title={
        <>
          A website that works as hard as <em>you do</em>.
        </>
      }
      intro="Plenty of local businesses lose customers online before they ever walk in. Here's what usually goes wrong, and what I build to fix it."
    >
      <Problems />
      <ServiceGrid />
      <Reasons />
    </Section>
  )
}

function Problems() {
  return (
    <div>
      <Reveal>
        <h3 className="font-mono text-xs font-medium tracking-[0.18em] text-stone uppercase">Sound familiar?</h3>
      </Reveal>
      <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {problems.map((problem, i) => (
          <Reveal as="li" key={problem.text} delay={i * 0.06} className="rounded-3xl bg-ink p-6 text-paper">
            <span className="grid size-10 place-items-center rounded-full bg-white/10 text-lime">
              <Icon name={problem.icon} className="size-5" />
            </span>
            <p className="mt-6 text-[17px] leading-snug">{problem.text}</p>
          </Reveal>
        ))}
      </ul>
    </div>
  )
}

function ServiceGrid() {
  return (
    <div className="mt-20 sm:mt-24">
      <Reveal>
        <h3 className="text-3xl font-bold sm:text-4xl">What I build</h3>
      </Reveal>
      <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => (
          <Reveal
            as="li"
            key={service.id}
            delay={(i % 3) * 0.06}
            className={`group rounded-3xl border border-ink/[0.08] bg-white/70 p-3 transition-shadow duration-300 hover:shadow-[0_24px_60px_-24px_rgb(0_0_0/0.3)] md:last:col-span-2 lg:last:col-span-1 ${
              service.wide ? 'lg:col-span-2' : ''
            }`}
          >
            <ServiceArt type={service.art} className="h-64 rounded-2xl" />
            <div className="px-3 pt-5 pb-3">
              <h4 className="flex items-center gap-3 text-xl font-semibold tracking-tight">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-ink text-lime">
                  <Icon name={service.icon} className="size-[18px]" />
                </span>
                {service.title}
              </h4>
              <p className="mt-3 text-stone">{service.text}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </div>
  )
}

function Reasons() {
  return (
    <Reveal className="mt-20 rounded-[28px] bg-ink p-6 text-paper sm:mt-24 sm:p-10 lg:p-12">
      <h3 className="text-3xl font-bold sm:text-4xl">
        Why work <em className="text-lime">with me</em>
      </h3>
      <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {reasons.map((reason) => (
          <li key={reason.title}>
            <span className="grid size-11 place-items-center rounded-2xl bg-lime text-ink">
              <Icon name={reason.icon} className="size-5" />
            </span>
            <h4 className="mt-5 text-lg font-semibold tracking-tight">{reason.title}</h4>
            <p className="mt-2 text-[15px] text-paper/70">{reason.text}</p>
          </li>
        ))}
      </ul>
    </Reveal>
  )
}
