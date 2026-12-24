import { problems, reasons, services } from '../data/services.js'
import ProblemArt from '../components/ProblemArt.jsx'
import Reveal from '../components/Reveal.jsx'
import Section from '../components/Section.jsx'
import ServiceArt from '../components/ServiceArt.jsx'

export default function Services() {
  return (
    <Section
      id="services"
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
        <h3 className="font-mono text-xs font-medium tracking-[0.18em] text-soft uppercase">Sound familiar?</h3>
      </Reveal>
      <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {problems.map((problem, i) => (
          <Reveal as="li" key={problem.text} delay={i * 0.06} className="rounded-3xl bg-card p-3">
            <ProblemArt type={problem.art} />
            <p className="px-3 pt-5 pb-4 text-[17px] leading-snug">{problem.text}</p>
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
            className={`group rounded-3xl border border-main/10 bg-card p-3 transition-shadow duration-300 hover:shadow-[0_24px_60px_-24px_rgb(10_42_32/0.35)] md:last:col-span-2 lg:last:col-span-1 ${
              service.wide ? 'lg:col-span-2' : ''
            }`}
          >
            <ServiceArt type={service.art} className="h-64 rounded-2xl" />
            <div className="px-3 pt-5 pb-3">
              <h4 className="text-xl font-semibold tracking-tight">{service.title}</h4>
              <p className="mt-3 text-soft">{service.text}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </div>
  )
}

function Reasons() {
  return (
    <Reveal className="tone-green mt-20 rounded-[28px] bg-page p-6 text-main sm:mt-24 sm:p-10 lg:p-12">
      <h3 className="text-3xl font-bold sm:text-4xl">
        Why work <em className="text-accent">with me</em>
      </h3>
      <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {reasons.map((reason) => (
          <li key={reason.title} className="border-t border-main/25 pt-5">
            <h4 className="text-lg font-semibold tracking-tight">{reason.title}</h4>
            <p className="mt-2 text-[15px] text-soft">{reason.text}</p>
          </li>
        ))}
      </ul>
    </Reveal>
  )
}
