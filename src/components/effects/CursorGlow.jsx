import { useEffect, useRef } from 'react'
import { useMousePosition } from '../../hooks/useMousePosition.js'

export default function CursorGlow() {
  const { x, y } = useMousePosition()
  const glowRef = useRef(null)

  useEffect(() => {
    // Only on desktop
    if (window.matchMedia('(pointer: fine)').matches && glowRef.current) {
      glowRef.current.style.transform = `translate3d(${x - 300}px, ${y - 300}px, 0)`
    }
  }, [x, y])

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="
        pointer-events-none fixed z-0
        w-[600px] h-[600px]
        rounded-full
        transition-transform duration-[80ms] ease-out
        hidden md:block
      "
      style={{
        background:
          'radial-gradient(circle at center, rgba(177,18,38,0.07) 0%, transparent 65%)',
      }}
    />
  )
}
