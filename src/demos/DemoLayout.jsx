import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import Button from '../components/Button.jsx'
import Container from '../components/Container.jsx'
import usePageTitle from '../hooks/usePageTitle.js'

// Wraps each demo: the banner and footer say the business is made up, and the page is noindex.
export default function DemoLayout({ name, type, children }) {
  usePageTitle(`${name} · demo ${type} website by Pranav Choudhary`, { noIndex: true })

  return (
    <div className="min-h-screen bg-paper">
      <div className="sticky top-0 z-50 bg-ink text-paper">
        <Container className="flex min-h-11 flex-wrap items-center gap-x-5 gap-y-1 py-1.5 text-sm">
          <Link to="/#demos" className="inline-flex min-h-9 items-center gap-1.5 font-semibold hover:text-brand">
            <ArrowLeft className="size-4" aria-hidden="true" /> Portfolio
          </Link>
          <p className="mr-auto text-paper/80">
            <strong className="text-paper">Demo website.</strong>
            <span className="hidden xl:inline">
              {' '}
              {name} is a fictional {type}, made by Pranav Choudhary to show what your website could look like.
            </span>
            <span className="xl:hidden"> {name} is a fictional business.</span>
          </p>
          <Link to="/#contact" className="inline-flex min-h-9 items-center font-semibold text-brand hover:underline">
            Get a site like this
          </Link>
        </Container>
      </div>

      <main id="main">{children}</main>

      <footer className="bg-ink py-14 text-paper">
        <Container className="flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-brand">Demo by Pranav Choudhary</p>
            <h2 className="mt-2 text-3xl font-extrabold">Want a website like this for your business?</h2>
            <p className="mt-3 text-night-muted">
              {name} is not a real business. Its name, prices, location and details are samples made up for this demo.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button to="/#contact" variant="brand">
              Talk to Pranav
            </Button>
            <Button to="/#pricing" variant="outlineLight">
              See pricing
            </Button>
          </div>
        </Container>
      </footer>
    </div>
  )
}
