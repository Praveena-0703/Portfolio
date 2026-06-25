import { useEffect } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'

// Layout
import Navbar   from './components/layout/Navbar.jsx'
import Footer   from './components/layout/Footer.jsx'

// Effects
import ScrollProgress from './components/effects/ScrollProgress.jsx'
import CursorGlow     from './components/effects/CursorGlow.jsx'
import NoiseTexture   from './components/effects/NoiseTexture.jsx'
import CustomCursor   from './components/effects/CustomCursor.jsx'
import InteractiveBackground from './components/effects/InteractiveBackground.jsx'
import Marquee        from './components/effects/Marquee.jsx'

// Sections — built step by step
import Hero           from './components/sections/Hero.jsx'
import About          from './components/sections/About.jsx'
import Skills         from './components/sections/Skills.jsx'
import Projects       from './components/sections/Projects.jsx'
import Experience     from './components/sections/Experience.jsx'
import Certifications from './components/sections/Certifications.jsx'
import Contact        from './components/sections/Contact.jsx'

export default function App() {
  const { scrollYProgress } = useScroll()

  // GPU-accelerated opacity transforms for each section's ambient radial glow
  const opacityHero = useTransform(scrollYProgress, [0, 0.18], [1, 0])
  const opacitySkills = useTransform(scrollYProgress, [0.15, 0.35, 0.55], [0, 1, 0])
  const opacityProjects = useTransform(scrollYProgress, [0.45, 0.65, 0.78], [0, 1, 0])
  const opacityCerts = useTransform(scrollYProgress, [0.68, 0.82, 0.92], [0, 1, 0])
  const opacityContact = useTransform(scrollYProgress, [0.85, 1], [0, 1])

  return (
    <div className="relative min-h-screen bg-void text-ink-primary overflow-x-hidden">

      {/* ── Ambient effects layer ── */}
      <InteractiveBackground />
      
      {/* Layered scroll-glow backdrops */}
      <motion.div style={{ opacity: opacityHero }} className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(177,18,38,0.14)_0%,transparent_65%)]" aria-hidden="true" />
      <motion.div style={{ opacity: opacitySkills }} className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(139,0,139,0.08)_0%,transparent_65%)]" aria-hidden="true" />
      <motion.div style={{ opacity: opacityProjects }} className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_at_50%_70%,rgba(177,18,38,0.12)_0%,transparent_65%)]" aria-hidden="true" />
      <motion.div style={{ opacity: opacityCerts }} className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_at_50%_88%,rgba(212,175,55,0.07)_0%,transparent_65%)]" aria-hidden="true" />
      <motion.div style={{ opacity: opacityContact }} className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(177,18,38,0.16)_0%,transparent_65%)]" aria-hidden="true" />
      <NoiseTexture />
      <CursorGlow />
      <CustomCursor />
      <ScrollProgress />

      {/* ── Navigation ── */}
      <Navbar />

      {/* ── Page content ── */}
      <main>
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Contact />
      </main>

      {/* ── Footer ── */}
      <Footer />
    </div>
  )
}
