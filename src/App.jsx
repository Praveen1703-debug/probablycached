import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import StudioLoop from './components/StudioLoop'
import SelectedWork from './sections/SelectedWork'
import Services from './sections/Services'
import Process from './sections/Process'
import About from './sections/About'
import Pricing from './sections/Pricing'
import FAQ from './sections/FAQ'
import ContactCTA from './sections/ContactCTA'
import BusinessInformation from './sections/BusinessInformation'

export default function App() {
  return (
    <>
      <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-forest focus:px-4 focus:py-2 focus:text-paper">Skip to content</a>
      <Navbar />
      <main>
        <Hero />
        <StudioLoop />
        <SelectedWork />
        <Services />
        <Process />
        <About />
        <Pricing />
        <FAQ />
        <BusinessInformation />
        <ContactCTA />
      </main>
      <Footer />
    </>
  )
}
