import { motion } from 'framer-motion'
import { EASE_COZY, FloatingMotes } from './MotionPrimitives'

export default function PageHero({
  eyebrow,
  title,
  accent,
  subtitle,
  image,
  handwritten,
  children,
}) {
  return (
    <section className="page-hero">
      <div className="page-hero-bg">
        <img src={image} alt={eyebrow} />
      </div>
      <div className="page-hero-vignette" />
      <FloatingMotes />

      <div className="container page-hero-content">
        <motion.div
          className="hero-badge"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_COZY }}
        >
          <span className="live-dot" />
          <span>{eyebrow}</span>
        </motion.div>

        <motion.h1
          className="page-hero-title"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.78, delay: 0.08, ease: EASE_COZY }}
        >
          {title} <em>{accent}</em>
        </motion.h1>

        {handwritten && (
          <motion.div
            className="font-hand"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: EASE_COZY }}
            style={{
              fontSize: '1.6rem',
              color: '#f2c187',
              marginTop: '0.45rem',
            }}
          >
            {handwritten}
          </motion.div>
        )}

        <motion.p
          className="page-hero-lead"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.78, delay: 0.2, ease: EASE_COZY }}
        >
          {subtitle}
        </motion.p>

        {children && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.78, delay: 0.3, ease: EASE_COZY }}
            style={{ marginTop: '1.75rem' }}
          >
            {children}
          </motion.div>
        )}
      </div>

      <div className="hero-bottom-fade" />
    </section>
  )
}
