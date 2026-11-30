import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CalendarHeart, Check, Coffee, Plus, Search, Sparkles, X } from 'lucide-react'
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/cafeData'
import PageHero from '../components/PageHero'
import VibeRecommender from '../components/VibeRecommender'
import { Reveal } from '../components/MotionPrimitives'

const TEMP_FILTERS = ['All', 'Hot', 'Iced', 'Warm']

export default function MenuPage({ onAddToTray, onAddPairing }) {
  const [activeCategory, setActiveCategory] = useState('all')
  const [tempFilter, setTempFilter] = useState('All')
  const [query, setQuery] = useState('')
  const [justAddedId, setJustAddedId] = useState(null)

  // The temperature pills are hidden on phones (see theme.css), so never leave one applied there.
  useEffect(() => {
    const phone = window.matchMedia('(max-width: 640px)')
    const clearHiddenFilter = () => phone.matches && setTempFilter('All')
    clearHiddenFilter()
    phone.addEventListener('change', clearHiddenFilter)
    return () => phone.removeEventListener('change', clearHiddenFilter)
  }, [])

  const browserRef = useRef(null)
  const chipsRef = useRef(null)

  // Picking a category starts fresh, so a leftover temperature can't make it look empty.
  function selectCategory(id) {
    setActiveCategory(id)
    setTempFilter('All')
    // If the visitor is deep in the list, bring them back to the first result.
    const el = browserRef.current
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: 'start' })
  }

  function resetFilters() {
    setQuery('')
    setActiveCategory('all')
    setTempFilter('All')
  }

  // Keep the selected chip in view inside the swipeable row.
  useEffect(() => {
    const row = chipsRef.current
    const chip = row?.querySelector('[aria-pressed="true"]')
    if (!chip) return
    row.scrollTo({
      left: chip.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2,
      behavior: 'smooth',
    })
  }, [activeCategory])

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

  const groups = MENU_CATEGORIES.filter((cat) => cat.id !== 'all')
    .map((cat) => ({ ...cat, items: filteredItems.filter((item) => item.category === cat.id) }))
    .filter((group) => group.items.length > 0)

  const isFiltered = activeCategory !== 'all' || tempFilter !== 'All' || query.trim() !== ''

  function handleQuickAdd(item) {
    onAddToTray(item)
    setJustAddedId(item.id)
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === item.id ? null : curr))
    }, 900)
  }

  function renderCard(item) {
    const isAdded = justAddedId === item.id
    return (
      <motion.article
        key={item.id}
        className="menu-card"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="menu-card-media">
          <img src={item.image} alt={item.name} loading="lazy" />
          <span className={`menu-badge ${item.badgeTone === 'sage' ? 'sage' : ''}`}>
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
            <span className="menu-foot-price">₹{item.price}</span>
            <motion.button
              type="button"
              className="add-cup-btn"
              aria-label={`Add ${item.name} to tray`}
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

      <section className="section section-surface menu-browser">
        <div className="container" ref={browserRef}>
          <div className="mb-bar">
            <div className="mb-row">
              <div className="menu-search-wrap">
                <Search size={17} className="menu-search-icon" />
                <input
                  type="text"
                  enterKeyHint="search"
                  placeholder="Search the menu"
                  aria-label="Search menu items"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                {query && (
                  <button
                    type="button"
                    className="mb-clear-search"
                    aria-label="Clear search"
                    onClick={() => setQuery('')}
                  >
                    <X size={16} />
                  </button>
                )}
              </div>

              <div className="temp-filter-pills" role="group" aria-label="Filter by serving temperature">
                {TEMP_FILTERS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    className={`slot-pill ${tempFilter === t ? 'active' : ''}`}
                    aria-pressed={tempFilter === t}
                    onClick={() => setTempFilter(t)}
                  >
                    {t === 'All' ? 'All Temps' : t}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-chips" ref={chipsRef} role="group" aria-label="Menu categories">
              {MENU_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className="mb-chip"
                  aria-pressed={activeCategory === cat.id}
                  onClick={() => selectCategory(cat.id)}
                >
                  {cat.label}
                  <span className="mb-count">
                    {cat.id === 'all'
                      ? MENU_ITEMS.length
                      : MENU_ITEMS.filter((item) => item.category === cat.id).length}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="mb-status">
            <span role="status">
              {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'}
            </span>
            {isFiltered && (
              <button type="button" onClick={resetFilters}>
                Show full menu
              </button>
            )}
          </div>

          {filteredItems.length === 0 ? (
            <div className="mb-empty">
              <Sparkles size={26} />
              <h3 className="font-serif">No matching items</h3>
              <p>Try a different word, or go back to the full menu.</p>
              <button type="button" className="btn btn-outline" onClick={resetFilters}>
                Show full menu
              </button>
            </div>
          ) : (
            groups.map((group) => (
              <div className="mb-group" key={group.id}>
                <h2 className="mb-heading font-serif">{group.label}</h2>
                <div className="menu-grid">{group.items.map(renderCard)}</div>
              </div>
            ))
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
