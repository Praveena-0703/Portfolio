import { useEffect, useRef } from 'react'

export default function InteractiveBackground() {
  const canvasRef = useRef(null)
  const mouseRef = useRef({ x: -1000, y: -1000, active: false, px: -1000, py: -1000, radius: 160 })
  const timeRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId
    let particles = []
    let trailParticles = []
    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)
    let scrollY = window.scrollY

    let isMobile = window.innerWidth < 768
    let maxParticles = isMobile ? 33 : 100
    
    // Grid parameters (reduced gap = increased density of dots)
    let gridGap = isMobile ? 25 : 19
    const gridRadius = 150

    // Particle Classes
    class FlowParticle {
      constructor() {
        this.reset(true)
      }

      reset(init = false) {
        this.x = Math.random() * width
        this.y = init ? Math.random() * height : (Math.random() > 0.5 ? -10 : height + 10)
        this.speed = Math.random() * 0.8 + 0.4
        this.history = []
        this.maxHistory = Math.floor(Math.random() * 3) + 3
        this.angle = 0
        this.alpha = Math.random() * 0.38 + 0.12
        
        // Shades of red complementing the portfolio
        const redShades = [
          'rgba(177, 18, 38, ',   // Crimson #B11226
          'rgba(204, 21, 48, ',   // Crimson light #CC1530
          'rgba(138, 13, 30, ',   // Deep burgundy #8A0D1E
          'rgba(92, 6, 18, ',     // Darkest red #5C0612
          'rgba(230, 57, 70, '    // Coral red #E63946
        ]
        this.colorPrefix = redShades[Math.floor(Math.random() * redShades.length)]
        this.life = Math.random() * 200 + 100
      }

      update(time) {
        // Save history
        this.history.push({ x: this.x, y: this.y })
        if (this.history.length > this.maxHistory) {
          this.history.shift()
        }

        // Calculate flow field vector angle based on position and time
        const fieldScale = 0.0018
        this.angle = 
          Math.sin(this.x * fieldScale + time * 0.002) * Math.cos(this.y * fieldScale - time * 0.001) * Math.PI * 2.2

        let vx = Math.cos(this.angle) * this.speed
        let vy = Math.sin(this.angle) * this.speed

        // Cursor reactive flow fields: particles bend slightly around the mouse
        const mx = mouseRef.current.x
        const my = mouseRef.current.y
        const active = mouseRef.current.active

        if (active) {
          const dx = this.x - mx
          const dy = this.y - my
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 220) {
            const force = (220 - dist) / 220
            const pushAngle = Math.atan2(dy, dx)
            // Gently add a push vector
            vx += Math.cos(pushAngle) * force * 1.5
            vy += Math.sin(pushAngle) * force * 1.5
          }
        }

        this.x += vx
        this.y += vy
        this.life--

        if (this.life <= 0 || this.x < -20 || this.x > width + 20 || this.y < -20 || this.y > height + 20) {
          this.reset(false)
        }
      }

      draw(heroFade) {
        if (this.history.length < 2) return

        ctx.beginPath()
        ctx.moveTo(this.history[0].x, this.history[0].y)
        for (let i = 1; i < this.history.length; i++) {
          ctx.lineTo(this.history[i].x, this.history[i].y)
        }

        ctx.strokeStyle = `${this.colorPrefix}${this.alpha * heroFade})`
        ctx.lineWidth = 1.2
        ctx.lineCap = 'round'
        ctx.lineJoin = 'round'
        ctx.stroke()
      }
    }

    class SparkParticle {
      constructor(x, y) {
        this.x = x
        this.y = y
        const angle = Math.random() * Math.PI * 2
        const speed = Math.random() * 1.2 + 0.3
        this.vx = Math.cos(angle) * speed
        this.vy = Math.sin(angle) * speed
        this.size = Math.random() * 1.5 + 0.8
        this.life = Math.random() * 25 + 10
        this.maxLife = this.life
        this.color = Math.random() > 0.5 ? '#B11226' : '#ffffff'
      }

      update() {
        this.x += this.vx
        this.y += this.vy
        this.life--
        this.size *= 0.96
      }

      draw() {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fillStyle = this.color
        ctx.globalAlpha = (this.life / this.maxLife) * 0.5
        ctx.fill()
      }
    }

    const init = () => {
      particles = []
      trailParticles = []
      for (let i = 0; i < maxParticles; i++) {
        particles.push(new FlowParticle())
      }
    }

    // Grid layout deformation calculator
    const drawGridLayer = (heroFade) => {
      if (isMobile) return // Skip for performance on mobile

      ctx.fillStyle = '#A0A0A0'
      ctx.globalAlpha = 0.05 * heroFade
      const mx = mouseRef.current.x
      const my = mouseRef.current.y
      const active = mouseRef.current.active

      // Loop through virtual grid coordinates
      for (let gx = 0; gx < width; gx += gridGap) {
        for (let gy = 0; gy < height; gy += gridGap) {
          let drawX = gx
          let drawY = gy

          if (active) {
            const dx = gx - mx
            const dy = gy - my
            const distSq = dx * dx + dy * dy

            if (distSq < gridRadius * gridRadius) {
              const dist = Math.sqrt(distSq)
              // Elastic pinch: distort grid nodes slightly away from cursor
              const force = (gridRadius - dist) / gridRadius
              const angle = Math.atan2(dy, dx)
              const shift = force * 15 // Max 15px deformation

              drawX += Math.cos(angle) * shift
              drawY += Math.sin(angle) * shift
            }
          }

          // Render faint circular grid node of varying size
          ctx.beginPath()
          const dotSize = 0.5 + ((gx * 17 + gy * 23) % 5) * 0.35 // Varying sizes: 0.5 to 1.9px
          ctx.arc(drawX, drawY, dotSize, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }

    // Flowing wave mesh renderer
    const drawWaveMeshes = (heroFade) => {
      const time = timeRef.current
      ctx.lineWidth = 0.8
      ctx.globalAlpha = 1.0
      
      // Wave 1: Faint White Flow
      ctx.strokeStyle = `rgba(255, 255, 255, ${0.05 * heroFade})`
      ctx.beginPath()
      for (let x = 0; x <= width; x += 15) {
        // Compose waves with different phases
        const y =
          height * 0.45 +
          Math.sin(x * 0.0035 + time * 0.005) * 55 +
          Math.cos(x * 0.0012 + time * 0.002) * 25
        if (x === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.stroke()

      // Wave 2: Crimson Neural Stream
      ctx.strokeStyle = `rgba(177, 18, 38, ${0.08 * heroFade})`
      ctx.beginPath()
      for (let x = 0; x <= width; x += 15) {
        const y =
          height * 0.65 +
          Math.cos(x * 0.0028 - time * 0.004) * 45 +
          Math.sin(x * 0.0016 + time * 0.003) * 30
        if (x === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.stroke()
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height)

      // Time progression
      timeRef.current += 1

      // Calculate scroll-based hero fade-out (0 at top, 1 further down)
      const heroFade = Math.min(scrollY / (window.innerHeight * 0.75), 1.0)

      // 1. Grid layer deforms
      drawGridLayer(heroFade)

      // 2. Wave meshes
      drawWaveMeshes(heroFade)

      // 3. Flow Field
      particles.forEach((p) => {
        p.update(timeRef.current)
        p.draw(heroFade)
      })

      // 4. Cursor sparks
      for (let i = trailParticles.length - 1; i >= 0; i--) {
        const sp = trailParticles[i]
        sp.update()
        if (sp.life <= 0 || sp.size < 0.2) {
          trailParticles.splice(i, 1)
        } else {
          sp.draw()
        }
      }

      animationFrameId = requestAnimationFrame(animate)
    }

    // Event handling
    const handleMouseMove = (e) => {
      const mx = e.clientX
      const my = e.clientY
      mouseRef.current.x = mx
      mouseRef.current.y = my
      mouseRef.current.active = true

      // Spawn trail sparks on movement
      const px = mouseRef.current.px
      const py = mouseRef.current.py
      const movement = Math.sqrt((mx - px) * (mx - px) + (my - py) * (my - py))

      if (movement > 5 && trailParticles.length < 80) {
        trailParticles.push(new SparkParticle(mx, my))
        mouseRef.current.px = mx
        mouseRef.current.py = my
      }
    }

    const handleMouseLeave = () => {
      mouseRef.current.active = false
    }

    const handleScroll = () => {
      scrollY = window.scrollY
    }

    const handleResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
      isMobile = window.innerWidth < 768
      maxParticles = isMobile ? 33 : 100
      gridGap = isMobile ? 25 : 19
      init()
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('mouseleave', handleMouseLeave, { passive: true })
    window.addEventListener('resize', handleResize, { passive: true })
    window.addEventListener('scroll', handleScroll, { passive: true })

    handleResize()
    animate()

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
      style={{
        background: 'radial-gradient(circle at center, #150305 0%, #090909 50%, #050102 100%)'
      }}
    />
  )
}
