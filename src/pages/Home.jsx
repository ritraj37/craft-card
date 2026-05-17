import Navbar       from '../components/Navbar'
import Hero         from '../sections/Hero'
import About        from '../sections/About'
import Gallery      from '../sections/Gallery'
import HowItWorks   from '../sections/HowItWorks'
import Testimonials from '../sections/Testimonials'
import WhatsAppCTA  from '../sections/WhatsAppCTA'
import Footer       from '../sections/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Gallery />
        <HowItWorks />
        <Testimonials />
        <WhatsAppCTA />
      </main>
      <Footer />
    </>
  )
}
