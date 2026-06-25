import { useEffect, useState, useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CustomCursor() {
  const [cursorType, setCursorType] = useState('default') // 'default' | 'click' | 'project' | 'text' | 'input'
  const [visible, setVisible] = useState(true)
  const [clicked, setClicked] = useState(false)

  const canvasRef = useRef(null)
  const trailPointsRef = useRef([])
  const ripplesRef = useRef([])
  const particlesRef = useRef([])
  
  // Refs to allow stable animation loop execution without state dependency restarts
  const cursorTypeRef = useRef('default')
  const hoveredElRef = useRef(null)

  const updateCursorType = (type) => {
    if (cursorTypeRef.current !== type) {
      setCursorType(type)
      cursorTypeRef.current = type
    }
  }

  const updateHoveredEl = (el) => {
    hoveredElRef.current = el
  }

  // Real mouse coordinates
  const realMouseX = useRef(-100)
  const realMouseY = useRef(-100)

  // Target coordinates for paw (handles magnetic snap)
  const targetPawX = useRef(-100)
  const targetPawY = useRef(-100)

  // Motion values for paw
  const pawX = useMotionValue(-100)
  const pawY = useMotionValue(-100)

  const springConfig = { stiffness: 200, damping: 26, mass: 0.8 }
  const springPawX = useSpring(pawX, springConfig)
  const springPawY = useSpring(pawY, springConfig)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId
    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const handleResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }

    // Mouse movement event
    const handleMouseMove = (e) => {
      realMouseX.current = e.clientX
      realMouseY.current = e.clientY
    }

    // Helper to generate spark bursts
    const createParticleBurst = (x, y, count = 10, color = null) => {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2
        const speed = Math.random() * 3.2 + 1.2
        particlesRef.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.4, // float upwards slightly
          size: Math.random() * 3 + 1,
          alpha: 1.0,
          life: Math.random() * 25 + 15,
          maxLife: 40,
          color: color || (Math.random() > 0.4 ? '#B11226' : '#ffffff')
        })
      }
    }

    // Mouse clicks
    const handleMouseDown = () => {
      setClicked(true)
      // Spawn ripple centered at custom cursor position
      ripplesRef.current.push({
        x: targetPawX.current,
        y: targetPawY.current,
        radius: 2,
        maxRadius: 75,
        speed: 4.2,
        alpha: 0.85
      })

      // Burst particles
      createParticleBurst(targetPawX.current, targetPawY.current, 15)
    }

    const handleMouseUp = () => {
      setClicked(false)
    }

    // Hover detection for magnetic snapping and context awareness
    const handleMouseOver = (e) => {
      const target = e.target?.closest?.(
        'a, button, [role="button"], input, textarea, select, .clickable, [data-cursor="project"], .project-card, h1, h2, h3, h4, p, li, .text-glow'
      )
      if (!target) return

      // 1. Project target (custom badge)
      if (target.closest('[data-cursor="project"]') || target.classList?.contains('project-card')) {
        updateHoveredEl(target)
        if (cursorTypeRef.current !== 'project') {
          const rect = target.getBoundingClientRect()
          createParticleBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 6, '#B11226')
        }
        updateCursorType('project')
        return
      }

      // 2. Clickable targets (snaps with magnet)
      if (target.closest('a, button, [role="button"], .clickable')) {
        updateHoveredEl(target)
        if (cursorTypeRef.current !== 'click') {
          const rect = target.getBoundingClientRect()
          createParticleBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 5, '#B11226')
        }
        updateCursorType('click')
        return
      }

      // 3. Form input controls (sleek typing cursor)
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT') {
        updateHoveredEl(null)
        updateCursorType('input')
        return
      }

      // 4. Text blocks (glow vertical thread)
      if (target.closest('h1, h2, h3, h4, p, li, .text-glow')) {
        updateHoveredEl(null)
        updateCursorType('text')
        return
      }
    }

    const handleMouseOut = (e) => {
      const target = e.target?.closest?.(
        'a, button, [role="button"], input, textarea, select, .clickable, [data-cursor="project"], .project-card, h1, h2, h3, h4, p, li, .text-glow'
      )
      if (target) {
        updateHoveredEl(null)
        updateCursorType('default')
      }
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('mousedown', handleMouseDown, { passive: true })
    window.addEventListener('mouseup', handleMouseUp, { passive: true })
    window.addEventListener('mouseover', handleMouseOver, { passive: true })
    window.addEventListener('mouseout', handleMouseOut, { passive: true })
    window.addEventListener('resize', handleResize, { passive: true })

    document.body.style.cursor = 'none'

    // Ribbon trail canvas animation loop
    const renderTrail = () => {
      ctx.clearRect(0, 0, width, height)

      // Calculate magnetic snapping coordinates
      let targetX = realMouseX.current
      let targetY = realMouseY.current

      if (hoveredElRef.current) {
        const rect = hoveredElRef.current.getBoundingClientRect()
        const cx = rect.left + rect.width / 2
        const cy = rect.top + rect.height / 2

        const dx = realMouseX.current - cx
        const dy = realMouseY.current - cy
        const dist = Math.sqrt(dx * dx + dy * dy)

        // Snap if close
        if (dist < 45) {
          // snaps 55% closer to center of element
          targetX = cx + dx * 0.45
          targetY = cy + dy * 0.45
        }
      }

      targetPawX.current = targetX
      targetPawY.current = targetY

      // Feed motion values
      pawX.set(targetX)
      pawY.set(targetY)

      const currentPawX = springPawX.get()
      const currentPawY = springPawY.get()

      // 1. Draw and update click ripples
      const ripples = ripplesRef.current
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i]
        r.radius += r.speed
        r.alpha = 1 - (r.radius / r.maxRadius)

        if (r.radius >= r.maxRadius) {
          ripples.splice(i, 1)
        } else {
          ctx.beginPath()
          ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2)
          ctx.strokeStyle = `rgba(177, 18, 38, ${r.alpha * 0.7})`
          ctx.lineWidth = 1.8
          ctx.stroke()
        }
      }

      // 2. Draw and update spark particles
      const parts = particlesRef.current
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i]
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.05 // gravity
        p.vx *= 0.96 // drag
        p.life--

        if (p.life <= 0 || p.size < 0.2) {
          parts.splice(i, 1)
        } else {
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
          ctx.fillStyle = p.color
          ctx.globalAlpha = p.alpha * (p.life / p.maxLife)
          ctx.fill()
        }
      }
      ctx.globalAlpha = 1.0 // reset global alpha

      // 3. Record and paint trailing ribbon
      trailPointsRef.current.push({ x: currentPawX, y: currentPawY })
      
      // Limit history length based on context to optimize rendering speed
      const maxHistory = cursorTypeRef.current === 'text' ? 6 : 12
      if (trailPointsRef.current.length > maxHistory) {
        trailPointsRef.current.shift()
      }

      const points = trailPointsRef.current
      if (points.length > 1) {
        // Define colors and widths based on cursor state
        let r = 177, g = 18, b = 38, maxAlpha = 0.75, maxWidth = 5.5
        if (cursorTypeRef.current === 'project') {
          r = 220; g = 20; b = 50; maxAlpha = 0.85; maxWidth = 8.0
        } else if (cursorTypeRef.current === 'text') {
          r = 251; g = 191; b = 36; maxAlpha = 0.4; maxWidth = 2.2
        } else if (cursorTypeRef.current === 'input') {
          r = 240; g = 240; b = 240; maxAlpha = 0.3; maxWidth = 1.5
        }

        ctx.lineCap = 'round'
        ctx.lineJoin = 'round'

        // Render 3 parallel strands fanning out towards the tail (s = -1, 0, 1)
        for (const s of [-1, 0, 1]) {
          const strandWidthMultiplier = s === 0 ? 1.0 : 0.65
          const strandAlphaMultiplier = s === 0 ? 1.0 : 0.6

          for (let i = 1; i < points.length; i++) {
            const p1 = points[i - 1]
            const p2 = points[i]

            // Calculate direction vector of the segment
            const dx = p2.x - p1.x
            const dy = p2.y - p1.y
            const len = Math.sqrt(dx * dx + dy * dy)

            // Perpendicular unit vector (normal)
            let nx = 0
            let ny = 0
            if (len > 0.01) {
              nx = -dy / len
              ny = dx / len
            }

            const ratio1 = (i - 1) / points.length
            const ratio2 = i / points.length
            const midRatio = (ratio1 + ratio2) / 2

            // Taper the spacing: fanned out at tail (ratio = 0), converging at head (ratio = 1)
            const offset1 = s * (1 - ratio1) * 5.5
            const offset2 = s * (1 - ratio2) * 5.5

            // Compute offset coordinates
            const p1x = p1.x + nx * offset1
            const p1y = p1.y + ny * offset1
            const p2x = p2.x + nx * offset2
            const p2y = p2.y + ny * offset2

            const xOffsetC = (p1x + p2x) / 2
            const yOffsetC = (p1y + p2y) / 2

            ctx.beginPath()
            ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${midRatio * maxAlpha * strandAlphaMultiplier})`
            ctx.lineWidth = midRatio * maxWidth * strandWidthMultiplier

            ctx.moveTo(p1x, p1y)
            ctx.quadraticCurveTo(p1x, p1y, xOffsetC, yOffsetC)
            ctx.stroke()
          }
        }
      }

      animationFrameId = requestAnimationFrame(renderTrail)
    }

    renderTrail()

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
      window.removeEventListener('mouseover', handleMouseOver)
      window.removeEventListener('mouseout', handleMouseOut)
      window.removeEventListener('resize', handleResize)
      document.body.style.cursor = 'auto'
    }
  }, [])

  if (!visible) return null

  return (
    <>
      {/* Fullscreen trail ribbon canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[9997] w-full h-full"
      />

      {/* Dynamic snaps snap cursor */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 z-[9999] pointer-events-none -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
        style={{ x: springPawX, y: springPawY }}
        animate={{
          scale: clicked 
            ? 0.82 
            : cursorType === 'click' 
            ? 1.45 
            : cursorType === 'project' 
            ? 1.25 
            : 1,
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 28 }}
      >
        {/* Cursor state shapes */}
        {cursorType === 'default' && (
          <svg
            viewBox="0 0 24 24"
            width="24"
            height="24"
            className="text-crimson fill-current drop-shadow-[0_0_8px_rgba(177,18,38,0.85)]"
          >
            {/* Minimalist Cat Face */}
            {/* Ears */}
            <path d="M4 8.5L1.5 3.5C1.3 3.1 1.7 2.7 2.1 2.9L7.5 5.6C8.8 5.1 10.3 4.8 12 4.8s3.2.3 4.5.8l5.4-2.7c.4-.2.8.2.6.6L20 8.5C21.8 10 23 12.1 23 14.5c0 4.1-4.9 7.5-11 7.5S1 18.6 1 14.5c0-2.4 1.2-4.5 3-6z" />
            {/* Eyes (glow white) */}
            <circle cx="8.5" cy="13" r="1.3" fill="#ffffff" />
            <circle cx="15.5" cy="13" r="1.3" fill="#ffffff" />
            {/* Nose */}
            <polygon points="12,14.8 10.5,13.5 13.5,13.5" fill="#ffffff" />
            {/* Whiskers */}
            <line x1="6" y1="14.5" x2="2" y2="14" stroke="#ffffff" strokeWidth="0.8" />
            <line x1="6" y1="15.5" x2="1.5" y2="16" stroke="#ffffff" strokeWidth="0.8" />
            <line x1="18" y1="14.5" x2="22" y2="14" stroke="#ffffff" strokeWidth="0.8" />
            <line x1="18" y1="15.5" x2="22.5" y2="16" stroke="#ffffff" strokeWidth="0.8" />
          </svg>
        )}

        {cursorType === 'click' && (
          <div className="relative flex items-center justify-center">
            {/* Rotating sci-fi snap ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
              className="absolute w-8 h-8 rounded-full border border-dashed border-crimson/80"
            />
            {/* Paw */}
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              className="text-crimson fill-current drop-shadow-[0_0_8px_rgba(177,18,38,0.9)]"
            >
              <path d="M12 14c-1.8 0-3.3 1.2-3.3 2.7 0 1.8 1.5 3.3 3.3 3.3s3.3-1.5 3.3-3.3c0-1.5-1.5-2.7-3-2.7z" />
              <circle cx="6" cy="11" r="1.8" />
              <circle cx="10" cy="8" r="1.9" />
              <circle cx="14" cy="8" r="1.9" />
              <circle cx="18" cy="11" r="1.8" />
            </svg>
          </div>
        )}

        {cursorType === 'project' && (
          <div className="relative flex items-center justify-center">
            {/* Rotating gear dashed border */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              className="absolute w-12 h-12 rounded-full border border-dashed border-white/20"
            />
            {/* Paw */}
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              className="text-white fill-current drop-shadow-[0_0_8px_rgba(255,255,255,0.75)]"
            >
              <path d="M12 14c-1.8 0-3.3 1.2-3.3 2.7 0 1.8 1.5 3.3 3.3 3.3s3.3-1.5 3.3-3.3c0-1.5-1.5-2.7-3-2.7z" />
              <circle cx="6" cy="11" r="1.8" />
              <circle cx="10" cy="8" r="1.9" />
              <circle cx="14" cy="8" r="1.9" />
              <circle cx="18" cy="11" r="1.8" />
            </svg>
            {/* VIEW floating text */}
            <div className="absolute left-10 px-2 py-0.5 bg-crimson text-[8px] font-mono font-bold tracking-widest text-white rounded border border-white/10 shadow-deep select-none">
              VIEW
            </div>
          </div>
        )}

        {cursorType === 'text' && (
          <div className="h-6 w-[2.5px] bg-gradient-to-b from-amber-400 to-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.8)] rounded-full animate-pulse-slow" />
        )}

        {cursorType === 'input' && (
          <div className="flex flex-col items-center">
            <div className="w-2.5 h-[1.2px] bg-ink-primary" />
            <div className="h-5.5 w-[1.2px] bg-ink-primary" />
            <div className="w-2.5 h-[1.2px] bg-ink-primary" />
          </div>
        )}
      </motion.div>
    </>
  )
}
