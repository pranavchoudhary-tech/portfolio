import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import FloatingWhatsApp from '../components/FloatingWhatsApp.jsx'
import ScrollProgress from '../components/ScrollProgress.jsx'
import Hero from '../sections/Hero.jsx'
import ProofBar from '../sections/ProofBar.jsx'
import Work from '../sections/Work.jsx'
import OpenSource from '../sections/OpenSource.jsx'
import About from '../sections/About.jsx'
import Services from '../sections/Services.jsx'
import Process from '../sections/Process.jsx'
import Pricing from '../sections/Pricing.jsx'
import Faq from '../sections/Faq.jsx'
import Contact from '../sections/Contact.jsx'

const panel = 'tone-sage rounded-[2rem] bg-page text-main sm:rounded-[2.75rem]'

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        {/* rounded panels, the wrapper's two colours show behind their corners */}
        <div className="bg-linear-to-b from-forest from-50% to-white to-50%">
          <div className={panel}>
            <Services />
          </div>
        </div>
        <Work />
        <div className="bg-linear-to-b from-white from-50% to-forest to-50%">
          <div className={panel}>
            <Process />
            <Pricing />
            <Faq />
          </div>
          <div className="h-24 sm:h-32" />
        </div>
        <ProofBar />
        <OpenSource />
        <About />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
