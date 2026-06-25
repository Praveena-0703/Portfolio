import { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion'
import Button from '../ui/Button.jsx'
import { Badge } from '../ui/Atoms.jsx'

export default function Hero() {
  const containerRef = useRef(null)
  
  // Track viewport scroll for scroll-parallax
  const { scrollY } = useScroll()
  const yText = useTransform(scrollY, [0, 500], [0, 80])
  const opacityFade = useTransform(scrollY, [0, 400], [1, 0])

  // Motion values for mouse-parallax
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  // Smooth springs for cursor responsiveness
  const springConfig = { stiffness: 70, damping: 20, mass: 0.8 }
  const springX = useSpring(mouseX, springConfig)
  const springY = useSpring(mouseY, springConfig)

  // Glowing halo state
  const [haloStyle, setHaloStyle] = useState({ opacity: 0, left: '0px', top: '0px' })
  const [isFinePointer, setIsFinePointer] = useState(false)

  useEffect(() => {
    setIsFinePointer(window.matchMedia('(pointer: fine)').matches)
  }, [])

  const handleMouseMove = (e) => {
    if (!isFinePointer) return
    const container = containerRef.current
    if (!container) return

    const rect = container.getBoundingClientRect()
    // Calculate normalized offset from container center (-1 to 1)
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1

    mouseX.set(x)
    mouseY.set(y)

    setHaloStyle({
      opacity: 0.16,
      left: `${e.clientX - rect.left}px`,
      top: `${e.clientY - rect.top}px`
    })
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
    setHaloStyle((prev) => ({ ...prev, opacity: 0 }))
  }

  // Parallax mapping for floating cards (X and Y offsets)
  const card1X = useTransform(springX, [-1, 1], [-25, 25])
  const card1Y = useTransform(springY, [-1, 1], [-25, 25])

  const card2X = useTransform(springX, [-1, 1], [30, -30]) // counter drift
  const card2Y = useTransform(springY, [-1, 1], [30, -30])

  const card3X = useTransform(springX, [-1, 1], [-18, 18])
  const card3Y = useTransform(springY, [-1, 1], [18, -18])

  // Text container shift (subtle follow)
  const textX = useTransform(springX, [-1, 1], [-8, 8])
  const textY = useTransform(springY, [-1, 1], [-8, 8])

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.15 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  }

  return (
    <section
      id="hero"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[96vh] flex items-center justify-center pt-24 overflow-hidden bg-void"
    >
      {/* Cinematic Looping Video Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-35 filter grayscale-[30%] contrast-[120%] brightness-[60%] blur-[1.5px]"
        >
          <source src="/assets/ribbon-bg.mp4" type="video/mp4" />
        </video>
        
        {/* Dark Vignette & Gradient Overlays to preserve contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#090909]/15 via-void/55 to-[#090909]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(9,9,9,0.75)_100%)]" />
      </div>
      {/* Dynamic light halo (follows mouse) */}
      {isFinePointer && (
        <div
          className="absolute pointer-events-none w-[600px] h-[600px] rounded-full -translate-x-1/2 -translate-y-1/2 z-0 blur-[80px]"
          style={{
            background: 'radial-gradient(circle, rgba(177,18,38,0.12) 0%, transparent 70%)',
            transition: 'opacity 0.5s ease',
            ...haloStyle
          }}
        />
      )}

      <div className="section-wrapper relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Narrative Details */}
        <motion.div
          style={{ y: yText, opacity: opacityFade }}
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="lg:col-span-7 flex flex-col items-start text-left"
        >
          <motion.div style={{ x: textX, y: textY }} className="flex flex-col items-start w-full">
            <motion.div variants={itemVariants} className="mb-6">
              <Badge dot={true}>Available for Opportunities</Badge>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="font-mono text-xs tracking-[0.25em] text-crimson uppercase mb-3"
            >
              Computer Science Engineer
            </motion.p>

            <motion.h1
              variants={itemVariants}
              className="heading-display text-fluid-xl text-gradient font-bold leading-[1.05] mb-6"
            >
              Praveena <br />
              <span className="text-gradient-crimson">Prem</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-ink-secondary text-base md:text-lg max-w-lg mb-8 font-light leading-relaxed"
            >
              Final-year Computer Science student with a minor in Electronics & Communication.
              Serving as the <span className="text-ink-primary font-medium">Chief Operating Officer</span> at Gravity - CIET, MCET,
              bridging operational leadership and engineering.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 items-center">
              <Button
                onClick={() => {
                  document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
                }}
                variant="primary"
                className="clickable"
              >
                Explore Projects
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Button>
              <Button
                href="/Praveena_Prem_Resume.pdf"
                target="_blank"
                variant="ghost"
                className="clickable"
              >
                View CV
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Right Column: Parallax Floating Cards Container */}
        <div className="lg:col-span-5 relative w-full h-[360px] lg:h-[480px] flex items-center justify-center">
          
          {/* Card 1: B.Tech Info (Top Left position) */}
          <motion.div
            style={{ x: card1X, y: card1Y }}
            animate={{
              y: [0, -6, 0],
              transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' }
            }}
            className="
              absolute left-[4%] top-[10%] lg:left-[6%] lg:top-[12%]
              glass-card p-5 w-[190px] md:w-[245px]
              border-white/[0.06] shadow-deep transform-gpu
            "
          >
            <div className="w-8 h-8 rounded-lg bg-crimson/10 flex items-center justify-center mb-3">
              <svg className="w-4 h-4 text-crimson" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="font-sans text-xs font-semibold text-ink-primary mb-1">Mohandas College of Engineering & Technology</h3>
            <p className="font-mono text-[10px] text-ink-secondary">B.Tech CSE & ECE Minor</p>
          </motion.div>

          {/* Card 2: Gravity Leadership (Middle Right position) */}
          <motion.div
            style={{ x: card2X, y: card2Y }}
            animate={{
              y: [0, 8, 0],
              transition: { duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }
            }}
            className="
              absolute right-[4%] top-[40%] lg:right-[8%] lg:top-[42%]
              glass-card p-5 w-[180px] md:w-[220px]
              border-white/[0.08] shadow-deep transform-gpu
            "
          >
            <div className="w-8 h-8 rounded-lg bg-crimson/15 flex items-center justify-center mb-3">
              <svg className="w-4 h-4 text-crimson" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="font-sans text-xs font-semibold text-ink-primary mb-1">Chief Operating Officer</h3>
            <p className="font-mono text-[10px] text-ink-secondary">Gravity - CIET</p>
          </motion.div>

          {/* Card 3: Projects Metric (Bottom Left position - clear space from Card 1/2) */}
          <motion.div
            style={{ x: card3X, y: card3Y }}
            animate={{
              y: [0, -8, 0],
              transition: { duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 1 }
            }}
            className="
              absolute left-[12%] bottom-[8%] lg:left-[16%] lg:bottom-[10%]
              glass-card p-4 w-[140px] md:w-[175px]
              border-white/[0.06] shadow-deep transform-gpu
            "
          >
            <div className="flex items-center gap-3">
              <div className="text-2xl md:text-3xl font-display font-bold text-gradient-crimson">5+</div>
              <div>
                <h4 className="font-sans text-[10px] font-semibold text-ink-primary">Projects</h4>
                <p className="font-mono text-[9px] text-ink-muted leading-tight">IoT & Web Apps</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div
        style={{ opacity: opacityFade }}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 cursor-pointer z-10 clickable"
        onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span className="font-mono text-[9px] tracking-widest text-ink-muted uppercase">Scroll</span>
        <svg className="w-4 h-4 text-crimson" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
    </section>
  )
}
