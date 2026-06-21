import Header from "./components/layout/Header"
import Footer from "./components/layout/Footer"
import WhatsAppFloat from "./components/layout/WhatsAppFloat"
import Hero from "./components/sections/Hero"
import Packages from "./components/sections/Packages"
import Services from "./components/sections/Services"
import Benefits from "./components/sections/Benefits"
import Schedule from "./components/sections/Schedule"
import Location from "./components/sections/Location"
import Contact from "./components/sections/Contact"
import RevealOnScroll from "./components/ui/RevealOnScroll"

function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Header />

      <main>
        <Hero />

        <RevealOnScroll>
          <Packages />
        </RevealOnScroll>

        <RevealOnScroll>
          <Services />
        </RevealOnScroll>

        <RevealOnScroll>
          <Benefits />
        </RevealOnScroll>

        <RevealOnScroll>
          <Schedule />
        </RevealOnScroll>

        <RevealOnScroll>
          <Location />
        </RevealOnScroll>

        <RevealOnScroll>
          <Contact />
        </RevealOnScroll>
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  )
}

export default App