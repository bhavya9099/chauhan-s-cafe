import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, CalendarHeart, Plus, Sparkles } from 'lucide-react'
import { EASE_COZY, FloatingMotes, TiltCard, WarmSteam } from './MotionPrimitives'

export default function HeroSection({ signatureItem, onAddToTray }) {
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.12])

  return (
    <section id="top" ref={heroRef} className="hero">
      <motion.div className="hero-bg-layer" style={{ y: bgY, scale: bgScale }}>
        <img
          src="/images/hero-cafe.jpg"
          alt="Sunlit oak tables, linen drapes, and ceramic latte cup inside Chauhan's Cafe"
          className="hero-bg-img"
        />
      </motion.div>
      <div className="hero-vignette" />
      <FloatingMotes />

      <div className="container">
        <div className="hero-grid">
          <div>
            <motion.div
              className="hero-badge"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE_COZY }}
            >
              <span className="live-dot" />
              <span>Freshly Brewing Now · Open Daily 7:30 AM – 10:30 PM</span>
            </motion.div>

            <motion.h1
              className="hero-title"
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.1, ease: EASE_COZY }}
            >
              Slow Mornings,
              <br />
              <em>Warm Ceramic</em> &amp;
              <br />
              Golden Brews.
            </motion.h1>

            <motion.p
              className="hero-lead"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.22, ease: EASE_COZY }}
            >
              Welcome to <strong>Chauhan’s Cafe</strong> — a sunlit artisanal coffeehouse and
              neighborhood bakery where single-estate pour-overs, spiced jaggery lattes, and
              flaky cardamom pastries invite you to linger a little longer.
            </motion.p>

            <motion.div
              className="hero-cta-row"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.34, ease: EASE_COZY }}
            >
              <Link to="/menu" className="btn btn-primary">
                <span>Explore Signature Menu</span>
                <ArrowRight size={17} />
              </Link>
              <Link to="/reserve" className="btn btn-ghost-light">
                <CalendarHeart size={17} />
                <span>Reserve a Cozy Nook</span>
              </Link>
            </motion.div>

            <motion.div
              className="hero-stats"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.46, ease: EASE_COZY }}
            >
              <div className="hero-stat">
                <strong>7:00 AM</strong>
                <span>Stone-Oven Morning Bake</span>
              </div>
              <div className="hero-stat">
                <strong>100%</strong>
                <span>Chikmagalur Estate Arabica</span>
              </div>
              <div className="hero-stat">
                <strong>4.9 ★</strong>
                <span>Beloved Cozy Sanctuary</span>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 34, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.95, delay: 0.28, ease: EASE_COZY }}
          >
            <TiltCard className="hero-float-card">
              <WarmSteam style={{ top: '-36px', right: '26px' }} size={54} />

              <div className="hero-card-media">
                <img
                  src={signatureItem.image}
                  alt={signatureItem.name}
                />
                <span className="hero-card-pill">
                  <Sparkles size={11} style={{ display: 'inline', marginRight: 5 }} />
                  Barista’s Morning Pour
                </span>
              </div>

              <div className="hero-card-body">
                <div className="hero-card-hand">warmly poured in stoneware</div>
                <h2 className="hero-card-title">{signatureItem.name}</h2>
                <p className="hero-card-desc">{signatureItem.description}</p>

                <div className="hero-card-foot">
                  <div>
                    <div className="hero-card-price">₹{signatureItem.price}</div>
                    <span style={{ fontSize: '0.73rem', color: 'rgba(251, 246, 239, 0.68)' }}>
                      {signatureItem.roast}
                    </span>
                  </div>
                  <motion.button
                    type="button"
                    className="btn btn-primary"
                    style={{ padding: '0.62rem 1.12rem', fontSize: '0.82rem' }}
                    whileTap={{ scale: 0.94 }}
                    onClick={() => onAddToTray(signatureItem)}
                  >
                    <Plus size={15} />
                    <span>Add to Tray</span>
                  </motion.button>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>

      <div className="hero-bottom-fade" />
    </section>
  )
}
