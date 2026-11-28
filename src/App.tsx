import { useEffect } from 'react'
import About from './components/About'
import Appointment from './components/Appointment'
import Footer from './components/Footer'
import Gallery from './components/Gallery'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Reviews from './components/Reviews'
import Services from './components/Services'
import WhyChoose from './components/WhyChoose'
import { ScrollTrigger } from './lib/gsap'
import { initSmoothScroll } from './lib/scroll'

export default function App() {
  useEffect(() => {
    const destroy = initSmoothScroll()
    // Images and fonts change layout height; refresh trigger positions after load.
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    return () => {
      window.removeEventListener('load', refresh)
      destroy()
    }
  }, [])

  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-crimson focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyChoose />
        <Gallery />
        <Reviews />
        <Appointment />
      </main>
      <Footer />
    </>
  )
}
