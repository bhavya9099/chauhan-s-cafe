import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { CalendarHeart, Check, Coffee, Plus, Search, Sparkles } from 'lucide-react'
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/cafeData'
import PageHero from '../components/PageHero'
import VibeRecommender from '../components/VibeRecommender'
import { EASE_COZY, Reveal } from '../components/MotionPrimitives'

const TEMP_FILTERS = ['All', 'Hot', 'Iced', 'Warm']

export default function MenuPage({ onAddToTray, onAddPairing }) {
  const [activeCategory, setActiveCategory] = useState('all')
  const [tempFilter, setTempFilter] = useState('All')
  const [query, setQuery] = useState('')
  const [justAddedId, setJustAddedId] = useState(null)

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase()
    return MENU_ITEMS.filter((item) => {
      const catOk = activeCategory === 'all' || item.category === activeCategory
      const tempOk =
        tempFilter === 'All' || item.temp.toLowerCase().includes(tempFilter.toLowerCase())
      const queryOk =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.notes.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      return catOk && tempOk && queryOk
    })
  }, [activeCategory, tempFilter, query])

  function handleQuickAdd(item) {
    onAddToTray(item)
    setJustAddedId(item.id)
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === item.id ? null : curr))
    }, 900)
  }

  return (
    <>
      <PageHero
        eyebrow="Full Cafe Menu · Crafted Fresh Daily"
        title="Handcrafted pours,"
        accent="spiced chai & warm bakes."
        handwritten="oat, almond & farm-fresh A2 milk always available"
        subtitle="Explore our complete seasonal menu—from 18-hour cold brews and Chikmagalur pour-overs to hand-laminated 7 AM cardamom croissants and all-day sourdough tartines."
        image="/images/cinnamon-brioche.jpg"
      />

      <section className="section section-surface">
        <div className="container">
          <Reveal>
            <div className="menu-controls-bar">
              <div className="menu-search-wrap">
                <Search size={17} className="menu-search-icon" />
                <input
                  type="search"
                  placeholder="Search latte, cardamom, matcha, fig tart..."
                  aria-label="Search menu items"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>

              <div className="temp-filter-pills" role="group" aria-label="Filter by serving temperature">
                {TEMP_FILTERS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    className={`slot-pill ${tempFilter === t ? 'active' : ''}`}
                    onClick={() => setTempFilter(t)}
                  >
                    {t === 'All' ? 'All Temps' : t}
                  </button>
                ))}
              </div>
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
                      layoutId="fullMenuPill"
                      className="menu-tab-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    />
                  )}
                  {cat.label}
                </button>
              )
            })}
          </div>

          {filteredItems.length === 0 ? (
            <div
              style={{
                textAlign: 'center',
                padding: '3.5rem 1.5rem',
                borderRadius: '26px',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <Sparkles size={26} style={{ color: 'var(--accent-caramel)', marginBottom: '0.6rem' }} />
              <h3 className="font-serif" style={{ fontSize: '1.35rem', fontWeight: 500 }}>
                No matching pours found
              </h3>
              <p style={{ color: 'var(--ink-muted)', marginTop: '0.35rem', fontSize: '0.92rem' }}>
                Try clearing your search or switching back to All Favorites.
              </p>
              <button
                type="button"
                className="btn btn-outline"
                style={{ marginTop: '1.1rem' }}
                onClick={() => {
                  setQuery('')
                  setActiveCategory('all')
                  setTempFilter('All')
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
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
                      transition={{ duration: 0.4, ease: EASE_COZY }}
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
          )}
        </div>
      </section>

      <VibeRecommender onAddPairing={onAddPairing} />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <div className="cta-banner">
              <div>
                <div className="font-hand" style={{ fontSize: '1.45rem', color: '#f0bc82' }}>
                  Prefer to sip slowly in person?
                </div>
                <h2 className="section-title" style={{ color: '#fff8ef', marginTop: '0.2rem' }}>
                  Reserve your <em>sunlit corner</em> today.
                </h2>
              </div>
              <Link to="/reserve" className="btn btn-primary">
                <CalendarHeart size={17} />
                <span>Book a Cozy Table</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
