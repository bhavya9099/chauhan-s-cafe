import { useRef } from 'react'
import { motion, useScroll, useSpring, useMotionValue, useTransform } from 'framer-motion'

export const EASE_COZY = [0.22, 1, 0.36, 1]

/**
 * Thin caramel-to-terracotta reading progress ribbon along top edge
 */
export function ScrollProgressRibbon() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 26,
    restDelta: 0.001,
  })

  return <motion.div className="scroll-ribbon" style={{ scaleX }} aria-hidden="true" />
}

/**
 * Smooth warm entrance animation triggered when scrolling into view
 */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className = '',
  once = true,
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.16 }}
      transition={{ duration: 0.75, delay, ease: EASE_COZY }}
    >
      {children}
    </motion.div>
  )
}

/**
 * Delicate animated rising steam wisps for warm cafe atmosphere
 */
export function WarmSteam({ style = {}, size = 56 }) {
  return (
    <svg
      className="steam-svg"
      width={size}
      height={size * 1.15}
      viewBox="0 0 60 70"
      style={style}
      aria-hidden="true"
    >
      <path
        className="steam-path"
        d="M16 58 C12 46, 22 38, 17 24 C14 16, 19 10, 18 4"
      />
      <path
        className="steam-path steam-path-2"
        d="M31 62 C27 48, 37 39, 32 23 C29 14, 34 8, 32 2"
      />
      <path
        className="steam-path steam-path-3"
        d="M45 58 C41 47, 50 38, 45 25 C43 18, 47 12, 46 6"
      />
    </svg>
  )
}

/**
 * Golden sunlit dust motes gently drifting across the hero canvas
 */
const MOTES = [
  { left: '8%', top: '76%', size: 6, dur: 11, delay: 0 },
  { left: '19%', top: '64%', size: 4, dur: 14, delay: 2.2 },
  { left: '31%', top: '82%', size: 7, dur: 12, delay: 1.1 },
  { left: '46%', top: '70%', size: 5, dur: 15, delay: 3.4 },
  { left: '58%', top: '79%', size: 6, dur: 13, delay: 0.6 },
  { left: '72%', top: '62%', size: 5, dur: 16, delay: 4.1 },
  { left: '84%', top: '75%', size: 8, dur: 12, delay: 1.8 },
  { left: '91%', top: '54%', size: 4, dur: 14, delay: 2.9 },
]

export function FloatingMotes() {
  return (
    <div className="motes-layer" aria-hidden="true">
      {MOTES.map((m, idx) => (
        <span
          key={idx}
          className="mote"
          style={{
            left: m.left,
            top: m.top,
            width: `${m.size}px`,
            height: `${m.size}px`,
            animationDuration: `${m.dur}s`,
            animationDelay: `${m.delay}s`,
          }}
        />
      ))}
    </div>
  )
}

/**
 * Tactile 3D tilt wrapper for signature cards
 */
export function TiltCard({ children, className = '' }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [4, -4]), {
    stiffness: 220,
    damping: 22,
  })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-4, 4]), {
    stiffness: 220,
    damping: 22,
  })

  function handleMove(event) {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    x.set(px)
    y.set(py)
  }

  function handleLeave() {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 900,
      }}
    >
      {children}
    </motion.div>
  )
}
