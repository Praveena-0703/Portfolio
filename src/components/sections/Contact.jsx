import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollReveal } from '../../hooks/useScrollReveal.js'
import GlassCard from '../ui/GlassCard.jsx'
import Button from '../ui/Button.jsx'

export default function Contact() {
  const { containerVariants, itemVariants } = useScrollReveal()
  const canvasRef = useRef(null)
  const mousePos = useRef({ x: -1000, y: -1000, active: false })

  // Form states
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [focusedField, setFocusedField] = useState(null)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleFocus = (field) => setFocusedField(field)
  const handleBlur = (field, val) => {
    if (!val) setFocusedField(null)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.message) return

    setLoading(true)
    // Simulate API request delay
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
      setFormData({ name: '', email: '', message: '' })
    }, 1200)
  }

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId
    let particles = []
    let width = (canvas.width = canvas.offsetWidth)
    let height = (canvas.height = canvas.offsetHeight)

    const isMobile = window.innerWidth < 768
    const maxParticles = isMobile ? 60 : 140
    const connectionDist = 75
    const mouseConnectionDist = 125

    class NetworkParticle {
      constructor() {
        this.x = Math.random() * width
        this.y = Math.random() * height
        this.vx = (Math.random() - 0.5) * 0.4
        this.vy = (Math.random() - 0.5) * 0.4
        this.size = Math.random() * 1.5 + 0.6
        const redTone = Math.floor(Math.random() * 3)
        this.color = redTone === 0 ? '177, 18, 38' : redTone === 1 ? '204, 21, 48' : '138, 13, 30'
        this.alpha = Math.random() * 0.35 + 0.15
      }

      update() {
        this.x += this.vx
        this.y += this.vy

        // Bounce boundaries
        if (this.x < 0 || this.x > width) this.vx *= -1
        if (this.y < 0 || this.y > height) this.vy *= -1

        // Mouse interaction: pull particles slightly toward the cursor
        if (mousePos.current.active) {
          const dx = mousePos.current.x - this.x
          const dy = mousePos.current.y - this.y
          const distSq = dx * dx + dy * dy
          if (distSq < 32400) { // 180 * 180
            const dist = Math.sqrt(distSq)
            const force = (180 - dist) / 180
            // Apply slight acceleration towards mouse
            this.x += (dx / dist) * force * 0.4
            this.y += (dy / dist) * force * 0.4
          }
        }
      }

      draw() {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${this.color}, ${this.alpha})`
        ctx.fill()
      }
    }

    const init = () => {
      particles = []
      for (let i = 0; i < maxParticles; i++) {
        particles.push(new NetworkParticle())
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height)

      // Update and draw particles
      particles.forEach(p => {
        p.update()
        p.draw()
      })

      const mouseConnectionDistSq = mouseConnectionDist * mouseConnectionDist
      const connectionDistSq = connectionDist * connectionDist

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i]
        
        // Connect to mouse
        if (mousePos.current.active) {
          const dx = mousePos.current.x - p1.x
          const dy = mousePos.current.y - p1.y
          const distSq = dx * dx + dy * dy
          if (distSq < mouseConnectionDistSq) {
            const dist = Math.sqrt(distSq)
            const alpha = (1 - dist / mouseConnectionDist) * 0.22
            ctx.beginPath()
            ctx.moveTo(p1.x, p1.y)
            ctx.lineTo(mousePos.current.x, mousePos.current.y)
            ctx.strokeStyle = `rgba(${p1.color}, ${alpha})`
            ctx.lineWidth = 0.6
            ctx.stroke()
          }
        }

        // Connect to other particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j]
          const dx = p2.x - p1.x
          const dy = p2.y - p1.y
          const distSq = dx * dx + dy * dy

          if (distSq < connectionDistSq) {
            const dist = Math.sqrt(distSq)
            const alpha = (1 - dist / connectionDist) * 0.15
            ctx.beginPath()
            ctx.moveTo(p1.x, p1.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = `rgba(${p1.color}, ${alpha})`
            ctx.lineWidth = 0.4
            ctx.stroke()
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate)
    }

    const handleResize = () => {
      if (!canvas) return
      width = canvas.width = canvas.offsetWidth
      height = canvas.height = canvas.offsetHeight
      init()
    }

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      mousePos.current.x = e.clientX - rect.left
      mousePos.current.y = e.clientY - rect.top
      mousePos.current.active = true
    }

    const handleMouseLeave = () => {
      mousePos.current.active = false
    }

    const section = canvas.closest('section')
    if (section) {
      section.addEventListener('mousemove', handleMouseMove, { passive: true })
      section.addEventListener('mouseleave', handleMouseLeave, { passive: true })
    }

    window.addEventListener('resize', handleResize, { passive: true })
    
    handleResize()
    animate()

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', handleResize)
      if (section) {
        section.removeEventListener('mousemove', handleMouseMove)
        section.removeEventListener('mouseleave', handleMouseLeave)
      }
    }
  }, [])

  return (
    <section
      id="contact"
      className="relative z-10 py-32 flex items-center justify-center bg-transparent min-h-screen overflow-hidden"
    >
      {/* Particle Network Canvas Background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-0 pointer-events-none w-full h-full opacity-60"
      />

      <div className="section-wrapper relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-20">
          <p className="eyebrow mb-3">Get In Touch</p>
          <h2 className="heading-display text-fluid-lg text-gradient font-bold leading-tight">
            Connect With <span className="text-gradient-crimson">Me</span>
          </h2>
          <p className="text-ink-secondary text-sm font-light mt-3 max-w-md">
            Have a question, an opportunity, or a project in mind? Reach out below.
          </p>
        </div>

        {/* Contact Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-4xl mx-auto items-stretch"
        >
          
          {/* Left Column: Direct details */}
          <motion.div variants={itemVariants} className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Email Card */}
            <GlassCard accent={true} hover={true} className="p-6 border-white/[0.05] flex items-center gap-5">
              <div className="w-11 h-11 rounded-xl bg-crimson/10 flex items-center justify-center text-crimson">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="text-left">
                <h4 className="font-sans text-2xs font-semibold text-ink-muted uppercase tracking-wider">Email</h4>
                <a
                  href="mailto:praveena.prem.work@gmail.com"
                  className="font-sans text-xs text-ink-secondary hover:text-ink-primary transition-colors underline decoration-crimson/30 clickable"
                  id="link-email"
                >
                  praveena.prem.work@gmail.com
                </a>
              </div>
            </GlassCard>

            {/* Location Card */}
            <GlassCard accent={true} hover={true} className="p-6 border-white/[0.05] flex items-center gap-5">
              <div className="w-11 h-11 rounded-xl bg-crimson/10 flex items-center justify-center text-crimson">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div className="text-left">
                <h4 className="font-sans text-2xs font-semibold text-ink-muted uppercase tracking-wider">Location</h4>
                <span className="font-sans text-xs text-ink-secondary">
                  Thiruvananthapuram, India
                </span>
              </div>
            </GlassCard>

            {/* LinkedIn Card */}
            <GlassCard accent={true} hover={true} className="p-6 border-white/[0.05] flex items-center gap-5">
              <div className="w-11 h-11 rounded-xl bg-crimson/10 flex items-center justify-center text-crimson">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
              </div>
              <div className="text-left">
                <h4 className="font-sans text-2xs font-semibold text-ink-muted uppercase tracking-wider">LinkedIn</h4>
                <a
                  href="https://www.linkedin.com/in/praveena-prem-li"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-xs text-ink-secondary hover:text-ink-primary transition-colors underline decoration-crimson/30 clickable"
                  id="link-linkedin"
                >
                  praveena-prem-li
                </a>
              </div>
            </GlassCard>

          </motion.div>

          {/* Right Column: Message Form / Success Panel */}
          <motion.div variants={itemVariants} className="lg:col-span-7 flex">
            <GlassCard accent={false} hover={false} className="p-8 w-full border-white/[0.05] flex flex-col justify-center min-h-[350px]">
              
              <AnimatePresence mode="wait">
                {!submitted ? (
                  /* Form Panel */
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    onSubmit={handleSubmit}
                    className="space-y-6 text-left"
                  >
                    
                    {/* Name input */}
                    <div className="relative w-full">
                      <label
                        className={`
                          absolute left-4 top-1/2 -translate-y-1/2 font-sans text-xs tracking-wide pointer-events-none transition-all duration-200
                          ${focusedField === 'name' || formData.name 
                            ? 'top-2 text-[10px] text-crimson transform scale-90 translate-y-0 origin-left' 
                            : 'text-ink-muted'
                          }
                        `}
                      >
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        onFocus={() => handleFocus('name')}
                        onBlur={(e) => handleBlur('name', e.target.value)}
                        className="
                          w-full pt-6 pb-2 px-4 rounded-lg bg-white/[0.02] border border-white/[0.08] text-sm text-ink-primary focus:outline-none focus:border-crimson/40 focus:bg-white/[0.04] transition-all
                        "
                        id="input-name"
                      />
                    </div>

                    {/* Email input */}
                    <div className="relative w-full">
                      <label
                        className={`
                          absolute left-4 top-1/2 -translate-y-1/2 font-sans text-xs tracking-wide pointer-events-none transition-all duration-200
                          ${focusedField === 'email' || formData.email 
                            ? 'top-2 text-[10px] text-crimson transform scale-90 translate-y-0 origin-left' 
                            : 'text-ink-muted'
                          }
                        `}
                      >
                        Your Email
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        onFocus={() => handleFocus('email')}
                        onBlur={(e) => handleBlur('email', e.target.value)}
                        className="
                          w-full pt-6 pb-2 px-4 rounded-lg bg-white/[0.02] border border-white/[0.08] text-sm text-ink-primary focus:outline-none focus:border-crimson/40 focus:bg-white/[0.04] transition-all
                        "
                        id="input-email"
                      />
                    </div>

                    {/* Message Textarea */}
                    <div className="relative w-full">
                      <label
                        className={`
                          absolute left-4 top-4 font-sans text-xs tracking-wide pointer-events-none transition-all duration-200
                          ${focusedField === 'message' || formData.message 
                            ? 'top-1.5 text-[10px] text-crimson transform scale-90 translate-y-0 origin-left' 
                            : 'text-ink-muted'
                          }
                        `}
                      >
                        Your Message
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        onFocus={() => handleFocus('message')}
                        onBlur={(e) => handleBlur('message', e.target.value)}
                        className="
                          w-full pt-6 pb-2 px-4 rounded-lg bg-white/[0.02] border border-white/[0.08] text-sm text-ink-primary focus:outline-none focus:border-crimson/40 focus:bg-white/[0.04] transition-all resize-none
                        "
                        id="textarea-message"
                      />
                    </div>

                    {/* Submit Button */}
                    <Button
                      type="submit"
                      variant="primary"
                      disabled={loading}
                      className="w-full justify-center py-3 clickable font-semibold tracking-wider uppercase text-2xs"
                      id="btn-submit"
                    >
                      {loading ? (
                        <div className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                      ) : (
                        'Send Message'
                      )}
                    </Button>

                  </motion.form>
                ) : (
                  /* Success Screen */
                  <motion.div
                    key="success-card"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex flex-col items-center text-center p-4"
                  >
                    <div className="w-12 h-12 rounded-full bg-crimson/10 border border-crimson/20 flex items-center justify-center text-crimson mb-4 animate-bounce">
                      ✓
                    </div>
                    <h3 className="font-sans text-base font-semibold text-ink-primary mb-2">
                      Message Dispatched
                    </h3>
                    <p className="font-sans text-xs text-ink-secondary max-w-sm leading-relaxed font-light mb-6">
                      Thank you! Your message has been sent successfully. Praveena will review your message and connect shortly.
                    </p>
                    <Button
                      onClick={() => setSubmitted(false)}
                      variant="ghost"
                      className="clickable py-2"
                      id="btn-send-another"
                    >
                      Send Another Message
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>

            </GlassCard>
          </motion.div>

        </motion.div>

      </div>
    </section>
  )
}
