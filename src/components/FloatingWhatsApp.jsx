import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { profile } from '../data/profile.js'
import { greeting, whatsappLink } from '../lib/contact.js'
import { WhatsAppIcon } from './BrandIcons.jsx'

// Shows up once you scroll past the hero. Phones have the button in the navbar instead.
// bottom-20 keeps it above the Netlify badge in the same corner.
// The focus ring is drawn inside the button, outside it would disappear over the green sections.
export default function FloatingWhatsApp() {
  const { whatsapp } = profile.contact
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 640)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!whatsapp) return null

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={whatsappLink(whatsapp, greeting)}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          className="group fixed right-6 bottom-20 z-40 hidden items-center gap-2 rounded-full bg-[#25d366] p-3.5 text-ink shadow-[0_10px_30px_-10px_rgb(0_0_0/0.35)] focus-visible:-outline-offset-4 sm:flex"
        >
          <span aria-hidden="true" className="absolute inset-0 -z-10 animate-ping-slow rounded-full bg-[#25d366]/40" />
          <WhatsAppIcon className="size-6" />
          <span className="max-w-0 overflow-hidden text-sm font-semibold whitespace-nowrap transition-[max-width,margin] duration-300 group-hover:mr-1 group-hover:max-w-40 group-focus-visible:mr-1 group-focus-visible:max-w-40">
            Chat on WhatsApp
          </span>
          <span className="sr-only"> (opens in a new tab)</span>
        </motion.a>
      )}
    </AnimatePresence>
  )
}
