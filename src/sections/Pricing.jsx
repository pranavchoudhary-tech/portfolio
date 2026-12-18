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
      title={hasPrices ? 'Simple, introductory pricing' : 'Website packages'}
      intro={
        hasPrices
          ? "Three packages to start from. Every business is different, so we'll agree the details before I begin."
          : "Three packages to start from. Tell me what your business needs and I'll send you a quote."
      }
    >
      <div className="grid items-stretch gap-6 lg:grid-cols-3">
        {packages.map((pkg, i) => {
          const dark = pkg.featured
          return (
            <Reveal
              as="article"
              key={pkg.id}
              delay={i * 0.08}
              className={`relative flex flex-col rounded-3xl border-2 border-ink p-7 sm:p-8 ${dark ? 'bg-ink text-paper' : 'bg-paper'}`}
            >
              {dark && (
                <span className="absolute -top-4 left-7 rounded-full border-2 border-ink bg-brand px-3 py-1 text-sm font-bold text-ink">
                  Recommended
                </span>
              )}
              <h3 className="text-2xl font-bold">{pkg.name}</h3>
              <p className={`mt-1 ${dark ? 'text-night-muted' : 'text-muted'}`}>{pkg.bestFor}</p>

              <div className="mt-6">
                {pkg.price ? (
                  <p>
                    <span className="text-4xl font-extrabold">{pkg.price}</span>{' '}
                    <span className={dark ? 'text-night-muted' : 'text-muted'}>{pkg.period}</span>
                  </p>
                ) : (
                  <>
                    <p className="text-2xl font-extrabold">Price on request</p>
                    <Placeholder className="mt-2">TODO: price (data/pricing.js)</Placeholder>
                  </>
                )}
              </div>

              <ul className="mt-6 space-y-2.5">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <Check className={`mt-1 size-4 shrink-0 ${dark ? 'text-brand' : 'text-brand-dark'}`} aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-8">
                {/* preselects this package in the contact form */}
                <Button to={`/?package=${pkg.id}#contact`} variant={dark ? 'brand' : 'primary'} className="w-full">
                  {pkg.price ? (
                    `Choose ${pkg.name}`
                  ) : (
                    // all three buttons look the same, so name the package for screen readers
                    <>
                      Get a quote<span className="sr-only"> for {pkg.name}</span>
                    </>
                  )}
                </Button>
              </div>
            </Reveal>
          )
        })}
      </div>
      {pricingNote && <p className="mt-8 max-w-2xl text-muted">{pricingNote}</p>}
    </Section>
  )
}
