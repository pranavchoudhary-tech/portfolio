import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import Button from '../components/Button.jsx'
import Container from '../components/Container.jsx'
import usePageTitle from '../hooks/usePageTitle.js'

export default function NotFound() {
  usePageTitle('Page not found · Pranav Choudhary')
  return (
    <>
      <Navbar />
      <main id="main" className="grain relative isolate overflow-hidden pt-44 pb-32">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div className="bg-grid fade-radial absolute inset-0" />
        </div>
        <Container>
          <p className="font-mono text-sm text-lime">Error 404</p>
          <h1 className="mt-4 text-[clamp(2.75rem,7vw,5rem)] font-bold">
            This page doesn't <em className="text-lime">exist</em>.
          </h1>
          <p className="mt-5 max-w-lg text-lg text-fog">The link may be old or mistyped. Everything lives on the home page.</p>
          <Button to="/" arrow className="mt-9">
            Back to the home page
          </Button>
        </Container>
      </main>
      <Footer />
    </>
  )
}
