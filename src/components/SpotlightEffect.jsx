import { useEffect } from 'react'

// One pointermove listener for the page sets --x/--y on the .spotlight card
// under the cursor (see index.css). Mouse only.
export default function SpotlightEffect() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    const onMove = (e) => {
      const card = e.target instanceof Element && e.target.closest('.spotlight')
      if (!card) return
      const box = card.getBoundingClientRect()
      card.style.setProperty('--x', `${e.clientX - box.left}px`)
      card.style.setProperty('--y', `${e.clientY - box.top}px`)
    }

    document.addEventListener('pointermove', onMove, { passive: true })
    return () => document.removeEventListener('pointermove', onMove)
  }, [])

  return null
}
