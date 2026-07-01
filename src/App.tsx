import Hero from './components/Hero'
import Manifesto from './components/Manifesto'
import Collection from './components/Collection'
import Values from './components/Values'
import CtaBand from './components/CtaBand'
import Footer from './components/Footer'

export default function App() {
  return (
    <main className="bg-bone text-ink">
      <Hero />
      <Manifesto />
      <Collection />
      <Values />
      <CtaBand />
      <Footer />
    </main>
  )
}
