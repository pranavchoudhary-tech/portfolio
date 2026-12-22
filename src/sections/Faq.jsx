import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { faqs } from '../data/faq.js'
import { profile } from '../data/profile.js'
import { greeting, whatsappLink } from '../lib/contact.js'
import { WhatsAppIcon } from '../components/BrandIcons.jsx'
import Button from '../components/Button.jsx'
import Container from '../components/Container.jsx'
import { SectionHeading } from '../components/Section.jsx'

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0) // the first answer starts open
  const { whatsapp } = profile.contact

  return (
    <section id="faq" aria-labelledby="faq-title" className="pt-4 pb-24 sm:pt-8 sm:pb-32">
      <Container className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        {/* sticky heading on desktop */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="faq-title"
            tone="paper"
            eyebrow="FAQ"
            title={
              <>
                Questions, <em>answered</em>.
              </>
            }
            intro="Can't find what you're looking for? Ask me directly."
            className=""
          />
          {whatsapp && (
            <Button href={whatsappLink(whatsapp, greeting)} variant="ink" className="mt-8">
              <WhatsAppIcon className="size-5" /> Ask on WhatsApp
            </Button>
          )}
        </div>

        <ul className="border-t border-ink/10">
          {faqs.map((item, i) => (
            <FaqItem
              key={item.q}
              item={item}
              id={`faq-${i}`}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </ul>
      </Container>
    </section>
  )
}

function FaqItem({ item, id, open, onToggle }) {
  return (
    <li className="border-b border-ink/10">
      <h3>
        <button
          type="button"
          id={`${id}-button`}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-6 py-6 text-left text-lg leading-snug font-semibold sm:text-xl"
        >
          {item.q}
          <span
            aria-hidden="true"
            className={`grid size-9 shrink-0 place-items-center rounded-full border transition-[transform,background-color,color,border-color] duration-300 ${
              open ? 'rotate-45 border-ink bg-ink text-paper' : 'border-ink/15'
            }`}
          >
            <Plus className="size-4" />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-panel`}
            role="region"
            aria-labelledby={`${id}-button`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="max-w-2xl pb-7 text-lg text-stone">{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  )
}
