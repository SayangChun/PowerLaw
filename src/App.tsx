import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { MathSection } from './components/MathSection'
import { CompareSection } from './components/CompareSection'
import { ApplicationsSection } from './components/ApplicationsSection'
import { ExamplesSection } from './components/ExamplesSection'
import { PhilosophySection } from './components/PhilosophySection'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <MathSection />
        <CompareSection />
        <ApplicationsSection />
        <ExamplesSection />
        <PhilosophySection />
      </main>
      <Footer />
    </>
  )
}

export default App
