import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import Hero from '../sections/Hero.jsx'
import About from '../sections/About.jsx'
import Skills from '../sections/Skills.jsx'
import Experience from '../sections/Experience.jsx'
import Projects from '../sections/Projects.jsx'
import Achievements from '../sections/Achievements.jsx'
import Services from '../sections/Services.jsx'
import DemoGallery from '../sections/DemoGallery.jsx'
import Pricing from '../sections/Pricing.jsx'
import Contact from '../sections/Contact.jsx'

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Achievements />
        <Services />
        <DemoGallery />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
