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

const paper = 'on-paper mx-2 rounded-[2rem] bg-paper text-ink sm:mx-3 sm:rounded-[2.75rem]'

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        {/* light "paper" panels for the business sections */}
        <div className={paper}>
          <Services />
        </div>
        <Work />
        <div className={paper}>
          <Process />
          <Pricing />
          <Faq />
        </div>
        <div className="h-24 sm:h-32" />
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
