import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollReveal } from '../../hooks/useScrollReveal.js'
import { certifications } from '../../data/certifications.js'
import GlassCard from '../ui/GlassCard.jsx'
import Button from '../ui/Button.jsx'

export default function Certifications() {
  const { containerVariants, itemVariants } = useScrollReveal()
  const scrollContainerRef = useRef(null)

  // Track active slide Index for slider controls
  const [scrollPosition, setScrollPosition] = useState(0)

  // Lightbox Modal state
  const [activeCertIndex, setActiveCertIndex] = useState(null)
  const [scale, setScale] = useState(1)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const isDragging = useRef(false)
  const dragStart = useRef({ x: 0, y: 0 })

  // Reset zoom on cert change
  useEffect(() => {
    setScale(1)
    setPosition({ x: 0, y: 0 })
  }, [activeCertIndex])

  // Keyboard controls for Lightbox
  useEffect(() => {
    if (activeCertIndex === null) return

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveCertIndex(null)
      } else if (e.key === 'ArrowLeft') {
        setActiveCertIndex(prev => prev === 0 ? certifications.length - 1 : prev - 1)
      } else if (e.key === 'ArrowRight') {
        setActiveCertIndex(prev => (prev + 1) % certifications.length)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeCertIndex])

  const slideLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollLeft -= 340
    }
  }

  const slideRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollLeft += 340
    }
  }

  const handleZoomIn = () => setScale(prev => Math.min(prev + 0.5, 4))
  const handleZoomOut = () => {
    setScale(prev => {
      const next = Math.max(prev - 0.5, 1)
      if (next === 1) setPosition({ x: 0, y: 0 })
      return next
    })
  }
  const handleResetZoom = () => {
    setScale(1)
    setPosition({ x: 0, y: 0 })
  }

  const handlePointerDown = (e) => {
    if (scale === 1) return
    isDragging.current = true
    dragStart.current = { x: e.clientX - position.x, y: e.clientY - position.y }
    e.preventDefault()
  }

  const handlePointerMove = (e) => {
    if (!isDragging.current || scale === 1) return
    setPosition({
      x: e.clientX - dragStart.current.x,
      y: e.clientY - dragStart.current.y
    })
    e.preventDefault()
  }

  const handlePointerUp = () => {
    isDragging.current = false
  }

  const handleWheel = (e) => {
    const zoomFactor = 0.12
    setScale(prev => {
      const next = e.deltaY < 0 ? Math.min(prev + zoomFactor, 4) : Math.max(prev - zoomFactor, 1)
      if (next === 1) setPosition({ x: 0, y: 0 })
      return next
    })
  }

  const handleDoubleClick = (e) => {
    if (scale > 1) {
      setScale(1)
      setPosition({ x: 0, y: 0 })
    } else {
      setScale(2)
      const rect = e.currentTarget.getBoundingClientRect()
      const clickX = e.clientX - rect.left - rect.width / 2
      const clickY = e.clientY - rect.top - rect.height / 2
      setPosition({ x: -clickX, y: -clickY })
    }
  }

  return (
    <section
      id="certifications"
      className="relative z-10 py-32 flex flex-col items-center justify-center bg-transparent overflow-hidden"
    >
      <div className="section-wrapper relative w-full flex flex-col items-center">
        
        {/* Section Title */}
        <div className="flex flex-col items-center text-center mb-16 select-none">
          <p className="eyebrow mb-3">Qualifications</p>
          <h2 className="heading-display text-fluid-lg text-gradient font-bold leading-tight">
            Certifications & <span className="text-gradient-crimson">Honors</span>
          </h2>
          <p className="text-ink-secondary text-sm font-light mt-3 max-w-md">
            Key milestones, hackathon awards, and specialized training programs completed.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative w-full flex items-center">
          
          {/* Left slide btn */}
          <button
            onClick={slideLeft}
            className="absolute left-0 z-30 w-11 h-11 rounded-full bg-void/80 border border-white/10 hidden md:flex items-center justify-center text-ink-secondary hover:text-ink-primary hover:border-white/20 transition-all clickable shadow-deep"
            aria-label="Slide left"
            id="btn-cert-left"
          >
            ←
          </button>

          {/* Slider track */}
          <div
            ref={scrollContainerRef}
            className="w-full flex gap-6 overflow-x-auto pb-8 scroll-smooth snap-x px-4 md:px-12 scrollbar-none"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {certifications.map((cert, idx) => (
              <div
                key={cert.id}
                className="min-w-[290px] w-[80vw] max-w-[340px] snap-center flex-shrink-0"
              >
                <TiltCertificateCard
                  cert={cert}
                  itemVariants={itemVariants}
                  onView={() => setActiveCertIndex(idx)}
                />
              </div>
            ))}
          </div>

          {/* Right slide btn */}
          <button
            onClick={slideRight}
            className="absolute right-0 z-30 w-11 h-11 rounded-full bg-void/80 border border-white/10 hidden md:flex items-center justify-center text-ink-secondary hover:text-ink-primary hover:border-white/20 transition-all clickable shadow-deep"
            aria-label="Slide right"
            id="btn-cert-right"
          >
            →
          </button>

        </div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeCertIndex !== null && (() => {
          const currentCert = certifications[activeCertIndex]
          const isPdf = currentCert.link.endsWith('.pdf')

          return (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-void/95 backdrop-blur-xl p-4 md:p-6 select-none"
              onClick={() => setActiveCertIndex(null)}
            >
              {/* Header Details */}
              <div 
                className="w-full max-w-5xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/10 pb-4 mt-2"
                onClick={(e) => e.stopPropagation()}
              >
                <div>
                  <span className="font-mono text-[9px] text-crimson font-medium bg-crimson/10 px-2.5 py-0.5 rounded-full border border-crimson/15 inline-block mb-1.5">
                    {currentCert.date}
                  </span>
                  <h3 className="font-sans text-base md:text-lg font-bold text-ink-primary">
                    {currentCert.title}
                  </h3>
                  <p className="font-sans text-xs text-ink-secondary">
                    {currentCert.issuer} • <span className="font-mono text-2xs text-ink-muted">ID: {currentCert.credentialId}</span>
                  </p>
                </div>
                
                {/* Modal Controls & Action Buttons */}
                <div className="flex items-center gap-3">
                  {!isPdf && (
                    <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-lg p-1">
                      <button
                        onClick={handleZoomOut}
                        disabled={scale <= 1}
                        className="w-8 h-8 rounded flex items-center justify-center text-xs font-bold text-ink-secondary hover:text-ink-primary hover:bg-white/5 disabled:opacity-30 disabled:pointer-events-none transition-all clickable"
                        title="Zoom Out"
                      >
                        －
                      </button>
                      <span className="font-mono text-[10px] px-2 text-ink-muted w-10 text-center">
                        {Math.round(scale * 100)}%
                      </span>
                      <button
                        onClick={handleZoomIn}
                        disabled={scale >= 4}
                        className="w-8 h-8 rounded flex items-center justify-center text-xs font-bold text-ink-secondary hover:text-ink-primary hover:bg-white/5 disabled:opacity-30 disabled:pointer-events-none transition-all clickable"
                        title="Zoom In"
                      >
                        ＋
                      </button>
                      {scale > 1 && (
                        <button
                          onClick={handleResetZoom}
                          className="w-8 h-8 rounded flex items-center justify-center text-xs text-crimson hover:bg-crimson/10 transition-all clickable"
                          title="Reset Zoom"
                        >
                          ↺
                        </button>
                      )}
                    </div>
                  )}

                  <Button
                    href={currentCert.link}
                    target="_blank"
                    variant="ghost"
                    className="py-1.5 px-3 text-2xs border-white/10 text-ink-secondary hover:text-ink-primary hover:border-white/20 transition-all clickable"
                  >
                    Open Original
                  </Button>
                  
                  <button
                    onClick={() => setActiveCertIndex(null)}
                    className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-ink-secondary hover:text-ink-primary transition-all clickable"
                    aria-label="Close lightbox"
                    id="btn-lightbox-close"
                  >
                    ✕
                  </button>
                </div>
              </div>

              {/* Main Content Area */}
              <div 
                className="relative w-full flex-1 flex items-center justify-center overflow-hidden my-4"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Navigation: Prev Button */}
                <button
                  onClick={() => setActiveCertIndex(prev => prev === 0 ? certifications.length - 1 : prev - 1)}
                  className="absolute left-2 md:left-4 z-20 w-11 h-11 rounded-full bg-void/80 border border-white/10 flex items-center justify-center text-ink-secondary hover:text-ink-primary hover:border-white/20 transition-all clickable shadow-deep"
                  aria-label="Previous certificate"
                >
                  ←
                </button>

                {/* Document display frame */}
                <div className="w-full h-full max-w-4xl max-h-[70vh] flex items-center justify-center relative overflow-hidden">
                  {isPdf ? (
                    <iframe
                      src={currentCert.link}
                      className="w-full h-full border-none rounded-xl bg-white/[0.02]"
                      title={currentCert.title}
                    />
                  ) : (
                    <div 
                      className="relative w-full h-full flex items-center justify-center overflow-hidden"
                      onPointerDown={handlePointerDown}
                      onPointerMove={handlePointerMove}
                      onPointerUp={handlePointerUp}
                      onPointerLeave={handlePointerUp}
                      onWheel={handleWheel}
                    >
                      <motion.img
                        src={currentCert.link}
                        alt={currentCert.title}
                        className="max-w-full max-h-full object-contain rounded-lg shadow-deep pointer-events-none"
                        style={{
                          x: position.x,
                          y: position.y,
                          scale: scale,
                          cursor: scale > 1 ? 'grab' : 'default',
                          touchAction: 'none'
                        }}
                        onDoubleClick={handleDoubleClick}
                        transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                      />
                    </div>
                  )}
                </div>

                {/* Navigation: Next Button */}
                <button
                  onClick={() => setActiveCertIndex(prev => (prev + 1) % certifications.length)}
                  className="absolute right-2 md:right-4 z-20 w-11 h-11 rounded-full bg-void/80 border border-white/10 flex items-center justify-center text-ink-secondary hover:text-ink-primary hover:border-white/20 transition-all clickable shadow-deep"
                  aria-label="Next certificate"
                >
                  →
                </button>
              </div>

              {/* Footer Details */}
              <div 
                className="w-full max-w-3xl text-center border-t border-white/5 pt-4 mb-2"
                onClick={(e) => e.stopPropagation()}
              >
                <p className="text-xs text-ink-secondary leading-relaxed font-light px-6 max-w-2xl mx-auto">
                  {currentCert.details}
                </p>
                {!isPdf && (
                  <p className="text-[10px] text-ink-muted mt-2 select-none">
                    Double-click to zoom • Use scroll wheel or +/- buttons to scale • Drag to pan
                  </p>
                )}
              </div>
            </motion.div>
          )
        })()}
      </AnimatePresence>
    </section>
  )
}

// ─── Individual Card with 3D Tilt ───
function TiltCertificateCard({ cert, itemVariants, onView }) {
  const cardRef = useRef(null)
  const [rotateX, setRotateX] = useState(0)
  const [rotateY, setRotateY] = useState(0)
  const [glowStyle, setGlowStyle] = useState({ opacity: 0, left: '0px', top: '0px' })

  const handleMouseMove = (e) => {
    const card = cardRef.current
    if (!card) return

    const box = card.getBoundingClientRect()
    const x = e.clientX - box.left
    const y = e.clientY - box.top

    const xc = box.width / 2
    const yc = box.height / 2

    // Dynamic angles
    const angleX = (yc - y) / 10
    const angleY = (x - xc) / 10

    setRotateX(angleX)
    setRotateY(angleY)

    setGlowStyle({
      opacity: 0.1,
      left: `${x}px`,
      top: `${y}px`,
    })
  }

  const handleMouseLeave = () => {
    setRotateX(0)
    setRotateY(0)
    setGlowStyle((prev) => ({ ...prev, opacity: 0 }))
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1000 }}
      className="w-full h-[400px]"
    >
      <motion.div
        style={{
          rotateX: rotateX,
          rotateY: rotateY,
          transformStyle: 'preserve-3d',
        }}
        variants={itemVariants}
        className="w-full h-full"
        transition={{ type: 'spring', stiffness: 350, damping: 25 }}
      >
        <GlassCard
          accent={true}
          hover={false}
          className="p-6 flex flex-col justify-between h-full border-white/[0.05] relative overflow-hidden"
        >
          {/* Reflection reflection Sheen */}
          <div
            className="absolute pointer-events-none w-[150px] h-[150px] rounded-full -translate-x-1/2 -translate-y-1/2 z-10 blur-md"
            style={{
              background: 'radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 80%)',
              transition: 'opacity 0.25s ease',
              ...glowStyle,
            }}
          />

          <div>
            <span className="font-mono text-[9px] text-crimson font-medium bg-crimson/10 px-2.5 py-0.5 rounded-full border border-crimson/15 inline-block mb-4">
              {cert.date}
            </span>
            
            <h3 className="font-sans text-base font-semibold text-ink-primary mb-2 line-clamp-2 leading-snug">
              {cert.title}
            </h3>
            
            <p className="font-sans text-xs text-ink-secondary mb-4">
              {cert.issuer}
            </p>

            <p className="text-ink-secondary text-xs line-clamp-4 leading-relaxed font-light mb-4">
              {cert.details}
            </p>
          </div>

          <div className="pt-4 border-t border-white/[0.05]">
            <div className="flex justify-between items-center mb-4">
              <span className="font-mono text-[9px] text-ink-muted">CREDENTIAL ID</span>
              <span className="font-mono text-[9px] text-ink-primary font-semibold">{cert.credentialId}</span>
            </div>

            {cert.link && cert.link !== '#' ? (
              <Button
                onClick={onView}
                variant="primary"
                className="w-full justify-center py-2 text-2xs"
                id={`btn-cert-link-${cert.id}`}
              >
                View Credential
              </Button>
            ) : (
              <Button
                variant="ghost"
                disabled={true}
                className="w-full justify-center py-2 text-2xs opacity-40 cursor-not-allowed"
                id={`btn-cert-dummy-${cert.id}`}
              >
                Verified ID
              </Button>
            )}
          </div>
        </GlassCard>
      </motion.div>
    </div>
  )
}
