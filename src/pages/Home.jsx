import Preloader from '../components/Preloader.jsx'
import SmoothScroll from '../components/SmoothScroll.jsx'
import Cursor from '../components/Cursor.jsx'
import Nav from '../components/Nav.jsx'
import Hero from '../components/Hero.jsx'
import Marquee from '../components/Marquee.jsx'
import Gallery from '../components/Gallery.jsx'
import About from '../components/About.jsx'
import Testimonials from '../components/Testimonials.jsx'
import Commission from '../components/Commission.jsx'
import Faq from '../components/Faq.jsx'
import Footer from '../components/Footer.jsx'

export default function Home() {
  return (
    <>
      <Preloader />
      <SmoothScroll />
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Gallery />
        <About />
        <Testimonials />
        <Commission />
        <Faq />
      </main>
      <Footer />
    </>
  )
}
