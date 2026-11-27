import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check, Coffee, Plus } from 'lucide-react'
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/cafeData'
import { EASE_COZY, Reveal } from './MotionPrimitives'

export default function MenuSection({
  onAddToTray,
  limit = null,
  showViewFullLink = false,
}) {
  const [activeCategory, setActiveCategory] = useState('all')
  const [justAddedId, setJustAddedId] = useState(null)

  const matching =
    activeCategory === 'all'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory)
  const filteredItems = limit ? matching.slice(0, limit) : matching

  function handleQuickAdd(item) {
    onAddToTray(item)
    setJustAddedId(item.id)
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === item.id ? null : curr))
    }, 900)
  }

  return (
    <section id="menu" className="section section-surface">
      <div className="container">
        <Reveal>
          <div className="menu-header-row">
            <div>
              <div className="eyebrow">Curated Cafe Menu</div>
              <h2 className="section-title">
                Handcrafted pours &amp; <em>warm bakes</em>.
              </h2>
            </div>
            <p className="section-subtitle" style={{ marginTop: 0 }}>
              Every beverage can be crafted with house-steamed oat, almond, or farm-fresh A2
              milk — sweetened naturally with organic jaggery or raw forest honey.
            </p>
          </div>
        </Reveal>

        <div className="menu-tabs" role="tablist" aria-label="Menu categories">
          {MENU_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`menu-tab-btn ${isActive ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeMenuPill"
                    className="menu-tab-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  />
                )}
                {cat.label}
              </button>
            )
          })}
        </div>

        <motion.div layout className="menu-grid">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              const isAdded = justAddedId === item.id
              return (
                <motion.article
                  key={item.id}
                  layout
                  className="menu-card"
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.42, ease: EASE_COZY }}
                  whileHover={{ y: -6 }}
                >
                  <div className="menu-card-media">
                    <img src={item.image} alt={item.name} loading="lazy" />
                    <span
                      className={`menu-badge ${item.badgeTone === 'sage' ? 'sage' : ''}`}
                    >
                      {item.badge}
                    </span>
                    <span className="menu-temp-tag">{item.temp}</span>
                  </div>

                  <div className="menu-card-body">
                    <div className="menu-card-top">
                      <h3 className="menu-card-title">{item.name}</h3>
                      <span className="menu-card-price">₹{item.price}</span>
                    </div>

                    <div className="menu-card-notes">{item.notes}</div>
                    <p className="menu-card-desc">{item.description}</p>

                    <div className="menu-card-foot">
                      <span className="menu-meta">
                        <Coffee size={13} />
                        {item.roast}
                      </span>

                      <motion.button
                        type="button"
                        className="add-cup-btn"
                        whileTap={{ scale: 0.93 }}
                        onClick={() => handleQuickAdd(item)}
                      >
                        {isAdded ? <Check size={14} /> : <Plus size={14} />}
                        <span>{isAdded ? 'Added!' : 'Add'}</span>
                      </motion.button>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>

        {showViewFullLink && (
          <div style={{ marginTop: '2.6rem', textAlign: 'center' }}>
            <Link to="/menu" className="btn btn-primary">
              <span>Explore Full Menu &amp; Seasonal Plates</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
