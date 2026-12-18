import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// React Router doesn't scroll on navigation: jump to #hash targets, or to the top on a new page
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    if (hash) {
      // wait for the page to render before looking up the target
      const timer = setTimeout(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView()
      }, 60)
      return () => clearTimeout(timer)
    }
    window.scrollTo(0, 0)
  }, [pathname, hash, key])

  return null
}
