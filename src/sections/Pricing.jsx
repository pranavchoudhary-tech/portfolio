import { Check } from 'lucide-react'
import { packages, pricingNote } from '../data/pricing.js'
import Button from '../components/Button.jsx'
import Placeholder from '../components/Placeholder.jsx'
import Reveal from '../components/Reveal.jsx'
import Section from '../components/Section.jsx'

export default function Pricing() {
  // until a price is set, talk about quotes instead
  const hasPrices = packages.some((p) => p.price)

  return (
    <Section
      id="pricing"
      tone="paper"
      eyebrow="Pricing"
      title={
        hasPrices ? (
          <>
            Simple, <em>honest</em> pricing.
          </>
        ) : (
          <>
            Website <em>packages</em>.
          </>
        )
      }
      intro={
        hasPrices
          ? "Three packages to start from. Every business is different, so we'll agree the details before I begin."
          : "Three starting points. Tell me what your business needs and I'll send you a clear quote."
      }
      className="pt-4 sm:pt-8"
    >
      <ul className="grid gap-4 lg:grid-cols-3 lg:items-center">
        {packages.map((pkg, i) => (
          <PackageCard key={pkg.id} pkg={pkg} delay={i * 0.08} />
        ))}
      </ul>
      {pricingNote && <p className="mt-10 text-center text-sm text-stone">{pricingNote}</p>}
    </Section>
  )
}

function PackageCard({ pkg, delay }) {
  const { id, name, price, period, bestFor, features, featured } = pkg
  return (
    <Reveal
      as="li"
      delay={delay}
      className={`relative flex flex-col rounded-[28px] p-7 sm:p-8 ${
        featured
          ? // dark card, so the focus ring has to be lime
            'bg-ink text-paper shadow-[0_40px_80px_-30px_rgb(0_0_0/0.55)] lg:py-12 [&_:focus-visible]:outline-lime'
          : 'border border-ink/[0.08] bg-white/70'
      }`}
    >
      {featured && (
        <p className="absolute -top-3.5 left-7 rounded-full bg-lime px-3 py-1 text-xs font-semibold text-ink sm:left-8">
          Recommended
        </p>
      )}
      <h3 className="text-2xl font-semibold tracking-tight">{name}</h3>
      <p className={`mt-2 ${featured ? 'text-paper/70' : 'text-stone'}`}>{bestFor}</p>

      <div className="mt-8">
        {price ? (
          <p className="flex items-baseline gap-2">
            <span className="text-5xl font-bold tracking-tight">{price}</span>
            <span className={featured ? 'text-paper/70' : 'text-stone'}>{period}</span>
          </p>
        ) : (
          <p className="text-3xl font-bold tracking-tight">Price on request</p>
        )}
        {!price && <Placeholder className="mt-3">TODO: price (data/pricing.js)</Placeholder>}
      </div>

      <ul className={`mt-8 space-y-3 border-t pt-8 ${featured ? 'border-white/10' : 'border-ink/10'}`}>
        {features.map((feature) => (
          <li key={feature} className="flex gap-3">
            <span
              className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${featured ? 'bg-lime text-ink' : 'bg-ink text-paper'}`}
            >
              <Check className="size-3" strokeWidth={3} aria-hidden="true" />
            </span>
            {feature}
          </li>
        ))}
      </ul>

      <Button to={`/?package=${id}#contact`} variant={featured ? 'primary' : 'ink'} arrow className="mt-10 w-full">
        {price ? (
          `Choose ${name}`
        ) : (
          <>
            Get a quote<span className="sr-only"> for {name}</span>
          </>
        )}
      </Button>
    </Reveal>
  )
}
