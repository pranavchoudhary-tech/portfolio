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
      <main id="main" className="py-28">
        <Container>
          <p className="text-7xl font-extrabold text-brand-dark">404</p>
          <h1 className="mt-4 text-4xl font-extrabold">This page doesn't exist</h1>
          <p className="mt-3 text-lg text-muted">The link may be old or mistyped.</p>
          <Button to="/" className="mt-8">
            Back to the home page
          </Button>
        </Container>
      </main>
      <Footer />
    </>
  )
}
