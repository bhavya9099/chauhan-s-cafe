import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BookOpen, CloudRain, Laptop, Sparkles, Sun, Users } from 'lucide-react'
import { MENU_ITEMS, MOOD_PAIRINGS } from '../data/cafeData'
import { EASE_COZY, Reveal } from './MotionPrimitives'

const MOOD_ICONS = {
  'rainy-reading': CloudRain,
  'slow-sunday': Sun,
  'deep-focus': Laptop,
  'warm-catchup': Users,
}

export default function VibeRecommender({ onAddPairing }) {
  const [selectedId, setSelectedId] = useState(MOOD_PAIRINGS[0].id)
  const current = MOOD_PAIRINGS.find((m) => m.id === selectedId) || MOOD_PAIRINGS[0]

  function handleAddBundle() {
    const itemsToAdd = current.menuItemIds
      .map((id) => MENU_ITEMS.find((item) => item.id === id))
      .filter(Boolean)
    onAddPairing(itemsToAdd, current.pairingName)
  }

  return (
    <section id="vibe" className="section">
      <div className="container">
        <Reveal>
          <div className="vibe-box">
            <div className="vibe-grid">
              <div>
                <div className="eyebrow">Interactive Barista Guide</div>
                <h2 className="section-title">
                  What’s your <em>cozy mood</em> today?
                </h2>
                <p className="section-subtitle">
                  Tell our baristas the feeling you’re seeking, and we’ll craft a personalized
                  drink and warm bakery pairing straight from our counter.
                </p>

                <div className="mood-pills" role="radiogroup" aria-label="Select your cafe mood">
                  {MOOD_PAIRINGS.map((mood) => {
                    const Icon = MOOD_ICONS[mood.id] || BookOpen
                    const isSelected = mood.id === selectedId
                    return (
                      <motion.button
                        key={mood.id}
                        type="button"
                        className={`mood-btn ${isSelected ? 'selected' : ''}`}
                        onClick={() => setSelectedId(mood.id)}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <span className="mood-icon">
                          <Icon size={19} />
                        </span>
                        <span>
                          <strong>{mood.title}</strong>
                          <span>{mood.subtitle}</span>
                        </span>
                      </motion.button>
                    )
                  })}
                </div>
              </div>

              <div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    className="pairing-card"
                    initial={{ opacity: 0, y: 18, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -14, scale: 0.98 }}
                    transition={{ duration: 0.42, ease: EASE_COZY }}
                  >
                    <div className="pairing-media">
                      <img src={current.image} alt={current.pairingName} />
                    </div>

                    <div className="pairing-label">{current.baristaNote}</div>
                    <h3 className="pairing-title">{current.pairingName}</h3>
                    <p className="pairing-desc">{current.description}</p>

                    <div className="pairing-tags">
                      {current.tags.map((tag) => (
                        <span key={tag} className="pairing-tag">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="pairing-foot">
                      <div>
                        <span
                          style={{
                            display: 'block',
                            fontSize: '0.72rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.12em',
                            color: '#cbbba8',
                          }}
                        >
                          Cozy Duo Total
                        </span>
                        <strong
                          className="font-serif"
                          style={{ fontSize: '1.4rem', color: '#f5d2a7' }}
                        >
                          ₹{current.price}
                        </strong>
                      </div>

                      <motion.button
                        type="button"
                        className="btn btn-primary"
                        whileTap={{ scale: 0.95 }}
                        onClick={handleAddBundle}
                      >
                        <Sparkles size={16} />
                        <span>Add Duo to Tray</span>
                      </motion.button>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
