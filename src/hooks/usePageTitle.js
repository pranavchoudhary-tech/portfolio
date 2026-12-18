import { useEffect } from 'react'

// sets the tab title; noindex is for the demo pages
export default function usePageTitle(title, { noIndex = false } = {}) {
  useEffect(() => {
    const previous = document.title
    document.title = title

    let robots
    if (noIndex) {
      robots = document.createElement('meta')
      robots.name = 'robots'
      robots.content = 'noindex'
      document.head.appendChild(robots)
    }

    return () => {
      document.title = previous
      robots?.remove()
    }
  }, [title, noIndex])
}
