import { useState, useEffect } from 'react'

/**
 * useMousePosition — tracks cursor coordinates for ambient glow effects.
 * Returns { x, y } in px relative to the viewport.
 */
export function useMousePosition() {
  const [position, setPosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener('mousemove', handleMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMove)
  }, [])

  return position
}
