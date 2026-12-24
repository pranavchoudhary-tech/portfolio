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
      <main id="main" className="tone-green bg-page pt-44 pb-32 text-main">
        <Container>
          <p className="font-mono text-sm text-accent">Error 404</p>
          <h1 className="mt-4 text-[clamp(2.75rem,7vw,5rem)] font-bold">
            This page doesn't <em className="text-accent">exist</em>.
          </h1>
          <p className="mt-5 max-w-lg text-lg text-soft">The link may be old or mistyped. Everything lives on the home page.</p>
          <Button to="/" arrow className="mt-9">
            Back to the home page
          </Button>
        </Container>
      </main>
      <Footer />
    </>
  )
}
