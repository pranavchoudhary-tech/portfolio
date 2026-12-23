import { useEffect, useState } from 'react'

// id of the section in the middle of the viewport, for the nav highlight
export default function useActiveSection(ids) {
  const [active, setActive] = useState('')

  useEffect(() => {
    // The observer only reports changes, so keep track of what is in the band.
    // Two sections can share it at a boundary; the lower one wins.
    const inBand = new Set()
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (isIntersecting) inBand.add(target.id)
          else inBand.delete(target.id)
        })
        setActive(ids.filter((id) => inBand.has(id)).at(-1) ?? '')
      },
      // Only the band across the middle of the screen counts
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [ids])

  return active
}
