import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Expand, Star, X } from 'lucide-react'
import { GALLERY_ITEMS, GUESTBOOK_NOTES } from '../data/cafeData'
import { EASE_COZY, Reveal } from './MotionPrimitives'

export default function GallerySection() {
  const [activePhoto, setActivePhoto] = useState(null)

  return (
    <section id="gallery" className="section section-surface">
      <div className="container">
        <Reveal>
          <div className="menu-header-row">
            <div>
              <div className="eyebrow">The Sanctuary</div>
              <h2 className="section-title">
                Sunlit corners of <em>Chauhan’s</em>.
              </h2>
            </div>
            <p className="section-subtitle" style={{ marginTop: 0 }}>
              Warm oak joinery, terracotta plaster, handmade stoneware, and gentle natural light
              that shifts softly from sunrise espresso to candlelit dusk.
            </p>
          </div>
        </Reveal>

        <div className="bento-gallery">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              className={`bento-tile ${item.span}`}
              style={{ textAlign: 'left', padding: 0 }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: idx * 0.06, ease: EASE_COZY }}
              onClick={() => setActivePhoto(item)}
              aria-label={`Inspect photo: ${item.title}`}
            >
              <img src={item.image} alt={item.title} loading="lazy" />
              <div className="bento-overlay">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-end',
                    gap: '0.75rem',
                  }}
                >
                  <div>
                    <div className="bento-caption-tag">{item.tag}</div>
                    <div className="bento-caption-title">{item.title}</div>
                  </div>
                  <span
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: '50%',
                      display: 'grid',
                      placeItems: 'center',
                      background: 'rgba(255, 250, 243, 0.16)',
                      backdropFilter: 'blur(8px)',
                      flexShrink: 0,
                    }}
                  >
                    <Expand size={15} />
                  </span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Guestbook Marquee */}
        <Reveal delay={0.1} className="" y={24}>
          <div style={{ marginTop: '4.5rem', textAlign: 'center' }}>
            <div className="eyebrow" style={{ justifyContent: 'center' }}>
              Warm Words From Our Tables
            </div>
            <h3
              className="section-title"
              style={{ fontSize: 'clamp(1.7rem, 3.2vw, 2.5rem)' }}
            >
              Notes left on <em>linen napkins</em>.
            </h3>
          </div>
        </Reveal>

        <div className="guestbook-track-wrap">
          <div className="guestbook-track">
            {[...GUESTBOOK_NOTES, ...GUESTBOOK_NOTES].map((note, idx) => (
              <article key={`${note.author}-${idx}`} className="guest-card">
                <div className="guest-stars" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, starIdx) => (
                    <Star key={starIdx} size={14} fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
                <p className="guest-quote">“{note.quote}”</p>
                <div className="guest-author">
                  <strong>{note.author}</strong>
                  <span>{note.tag}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            className="lightbox-wrap"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePhoto(null)}
          >
            <motion.div
              className="lightbox-card"
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.35, ease: EASE_COZY }}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={activePhoto.image} alt={activePhoto.title} />
              <div className="lightbox-meta">
                <div>
                  <div className="bento-caption-tag">{activePhoto.tag}</div>
                  <h4
                    className="font-serif"
                    style={{ fontSize: '1.35rem', fontWeight: 500, marginTop: '0.1rem' }}
                  >
                    {activePhoto.title}
                  </h4>
                  <p style={{ fontSize: '0.9rem', color: '#cbbba8', marginTop: '0.3rem' }}>
                    {activePhoto.description}
                  </p>
                </div>
                <button
                  type="button"
                  className="icon-close"
                  onClick={() => setActivePhoto(null)}
                  aria-label="Close photo preview"
                  style={{
                    background: 'rgba(255,250,243,0.12)',
                    color: '#fffaf2',
                    borderColor: 'rgba(255,250,243,0.2)',
                    flexShrink: 0,
                  }}
                >
                  <X size={18} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
