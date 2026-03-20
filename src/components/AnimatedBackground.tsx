import { useEffect, useRef } from 'react'
import './AnimatedBackground.css'

const AnimatedBackground = () => {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    // Create gradient overlay for smooth transition
    const overlay = document.createElement('div')
    overlay.className = 'animated-overlay'
    container.appendChild(overlay)

    return () => {
      if (overlay.parentNode) {
        overlay.parentNode.removeChild(overlay)
      }
    }
  }, [])

  return (
    <div ref={containerRef} className="animated-bg-container">
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>
      <div className="blob blob-3"></div>
    </div>
  )
}

export default AnimatedBackground
