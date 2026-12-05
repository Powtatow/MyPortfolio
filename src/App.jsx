import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Services from './components/Services'
import Process from './components/Process'
import Work from './components/Work'
import Stack from './components/Stack'
import Journey from './components/Journey'
import Resume from './components/Resume'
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
        <Process />
        <Work />
        <Stack />
        <Journey />
        <Resume />
        <Contact />
      </main>
      <Footer />
      <FloatingMessage />
    </>
  )
}
