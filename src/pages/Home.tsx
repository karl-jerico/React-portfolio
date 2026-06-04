import Hero from '@/components/sections/Hero'
import Marquee from '@/components/sections/Marquee'
import About from '@/components/sections/About'
import Experience from '@/components/sections/Experience'
import Projects from '@/components/sections/Projects'
import Skills from '@/components/sections/Skills'
import CTA from '@/components/sections/CTA'
import Contact from '@/components/sections/Contact'
import Reveal from '@/components/ui/Reveal'

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Reveal>
        <About />
      </Reveal>
      <Reveal>
        <Experience />
      </Reveal>
      <Reveal>
        <Projects />
      </Reveal>
      <Reveal>
        <Skills />
      </Reveal>
      <Reveal>
        <CTA />
      </Reveal>
      <Reveal>
        <Contact />
      </Reveal>
    </>
  )
}
