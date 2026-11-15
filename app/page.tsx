import Navbar from '@/components/Navbar'
import Hero from '@/components/sections/Hero'
import Projects from '@/components/sections/Projects'
import Stack from '@/components/sections/Stack'
import About from '@/components/sections/About'
import Recommendations from '@/components/sections/Recommendations'
import Contact from '@/components/sections/Contact'
import Footer from '@/components/Footer'

export default function HomePage() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Projects />
      <Stack />
      <About />
      <Recommendations />
      <Contact />
      <Footer />
    </main>
  )
}
