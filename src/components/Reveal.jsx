import { motion } from 'framer-motion'

// Fade-up the first time it scrolls into view. `as` picks the element.
export default function Reveal({ as = 'div', delay = 0, y = 28, className = '', children, ...props }) {
  const Component = motion[as]
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
      {...props}
    >
      {children}
    </Component>
  )
}
