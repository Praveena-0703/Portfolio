import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import GlassCard from '../ui/GlassCard.jsx'

export default function About() {
  const containerRef = useRef(null)
  const imageCardRef = useRef(null)

  // Tilt coordinates
  const [rotateX, setRotateX] = useState(0)
  const [rotateY, setRotateY] = useState(0)
  const [glowStyle, setGlowStyle] = useState({ opacity: 0, left: '0px', top: '0px' })

  const handleMouseMove = (e) => {
    const card = imageCardRef.current
    if (!card) return

    const box = card.getBoundingClientRect()
    const x = e.clientX - box.left
    const y = e.clientY - box.top

    // Calculate percentage from card center
    const xc = box.width / 2
    const yc = box.height / 2

    // Max rotation +/-10deg for subtle, sleek movement
    const angleX = (yc - y) / 18
    const angleY = (x - xc) / 18

    setRotateX(angleX)
    setRotateY(angleY)

    setGlowStyle({
      opacity: 0.12,
      left: `${x}px`,
      top: `${y}px`,
    })
  }

  const handleMouseLeave = () => {
    setRotateX(0)
    setRotateY(0)
    setGlowStyle((prev) => ({ ...prev, opacity: 0 }))
  }

  // Staggered reveal variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 35, scale: 0.98 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: 90,
        damping: 18,
      },
    },
  }

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative z-10 py-32 flex items-center justify-center bg-void"
    >
      <div className="section-wrapper">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center"
        >
          
          {/* Left Column: 3D Tilting Card */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-5 flex justify-center order-2 lg:order-1"
          >
            <div
              ref={imageCardRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="relative w-[280px] h-[370px] md:w-[320px] md:h-[420px] rounded-2xl cursor-crosshair overflow-hidden shadow-deep"
              style={{
                perspective: 1000,
              }}
            >
              <motion.div
                className="w-full h-full rounded-2xl border border-white/[0.08] relative overflow-hidden bg-white/[0.01]"
                style={{
                  rotateX: rotateX,
                  rotateY: rotateY,
                  transformStyle: 'preserve-3d',
                }}
                transition={{ type: 'spring', stiffness: 350, damping: 25 }}
              >
                {/* Profile Photo */}
                <img
                  src="/assets/profile.png"
                  alt="Praveena Prem"
                  className="w-full h-full object-cover rounded-2xl pointer-events-none select-none"
                  style={{
                    transform: 'translateZ(15px) scale(1.03)',
                  }}
                />

                {/* Reflection light overlay */}
                <div
                  className="absolute pointer-events-none w-[160px] h-[160px] rounded-full -translate-x-1/2 -translate-y-1/2 z-10"
                  style={{
                    background: 'radial-gradient(circle, rgba(255,255,255,0.4) 0%, transparent 80%)',
                    filter: 'blur(8px)',
                    transition: 'opacity 0.25s ease',
                    ...glowStyle,
                  }}
                />
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column: Staggered Narrative */}
          <div className="lg:col-span-7 flex flex-col items-start text-left order-1 lg:order-2">
            <motion.p variants={itemVariants} className="eyebrow mb-3">
              Background
            </motion.p>
            
            <motion.h2
              variants={itemVariants}
              className="heading-display text-fluid-lg text-gradient font-bold leading-tight mb-6"
            >
              Engineer by training.<br />
              <span className="text-gradient-crimson">Leader by nature.</span>
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="text-ink-secondary text-base leading-relaxed font-light mb-4"
            >
              I am a final-year Computer Science and Engineering student at Mohandas College of Engineering & Technology, TVM, with a minor in Electronics and Communication. My focus lies in software engineering, frontend technologies, and building responsive, interactive web applications.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-ink-secondary text-base leading-relaxed font-light mb-8"
            >
              As the <span className="text-ink-primary font-medium">Chief Operating Officer</span> of Gravity — CIET, MCET, I coordinate operational planning, guide student research, and lead cross-functional student teams. I strive to blend analytical engineering thinking with organizational leadership.
            </motion.p>

            {/* Credentials Card */}
            <motion.div variants={itemVariants} className="w-full">
              <GlassCard accent={true} hover={true} className="p-6 border-white/[0.06] w-full">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="font-sans text-sm font-semibold text-ink-primary">
                      Mohandas College of Engineering & Technology, TVM
                    </h3>
                    <p className="font-sans text-xs text-ink-secondary">B.Tech in Computer Science and Engineering</p>
                  </div>
                  <span className="font-mono text-[10px] text-crimson font-medium bg-crimson/10 px-3 py-1 rounded-full border border-crimson/15 self-start md:self-auto">
                    Sep 2023 — 2027
                  </span>
                </div>
                
                <div className="divider mb-4" />

                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <h4 className="font-mono text-[9px] uppercase tracking-wider text-ink-muted mb-1">Minor Specialization</h4>
                    <p className="font-sans text-xs text-ink-secondary font-medium">Electronics & Communication</p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </div>

        </motion.div>
      </div>
    </section>
  )
}
