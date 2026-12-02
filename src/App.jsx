import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Services from './components/Services'
import Work from './components/Work'
import Stack from './components/Stack'
import Journey from './components/Journey'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingMessage from './components/FloatingMessage'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <Work />
        <Stack />
        <Journey />
        <Contact />
      </main>
      <Footer />
      <FloatingMessage />
    </>
  )
}
