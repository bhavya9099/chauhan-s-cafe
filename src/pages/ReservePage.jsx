import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Sparkles, Users } from 'lucide-react'
import { PRIVATE_EVENTS, RESERVE_FAQS, SEATING_NOOKS } from '../data/cafeData'
import PageHero from '../components/PageHero'
import ReservationSection from '../components/ReservationSection'
import { EASE_COZY, Reveal } from '../components/MotionPrimitives'

export default function ReservePage({ onNotify }) {
  const [chosenNookId, setChosenNookId] = useState(SEATING_NOOKS[0].id)
  const [openFaq, setOpenFaq] = useState(0)

  function handleSelectShowcase(nookId) {
    setChosenNookId(nookId)
    const formEl = document.getElementById('reserve')
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <PageHero
        eyebrow="Table Reservations & Gatherings"
        title="Save your favorite"
        accent="cozy corner."
        handwritten="sunlit mornings, quiet reading & candlelit evenings"
        subtitle="Choose from our sunlit linen window nook, interactive slow-brew counter, olive-shaded botanical courtyard, or velvet hearth lounge—we’ll have your table warm and ready."
        image="/images/reading-nook.jpg"
      />

      {/* Visual Seating Nooks Showcase */}
      <section className="section section-surface">
        <div className="container">
          <Reveal>
            <div className="eyebrow">Four Distinct Vibes</div>
            <h2 className="section-title">
              Pick the <em>sanctuary</em> that fits your day.
            </h2>
          </Reveal>

          <div className="nook-showcase-grid">
            {SEATING_NOOKS.map((nook, idx) => (
              <Reveal key={nook.id} delay={idx * 0.07}>
                <article className="nook-showcase-card">
                  <img src={nook.image} alt={nook.name} loading="lazy" />
                  <div style={{ padding: '1.15rem 1.2rem 1.3rem' }}>
                    <div
                      className="font-hand"
                      style={{ fontSize: '1.15rem', color: 'var(--accent-caramel)' }}
                    >
                      {nook.vibe}
                    </div>
                    <h3
                      className="font-serif"
                      style={{ fontSize: '1.18rem', fontWeight: 500, marginTop: '0.15rem' }}
                    >
                      {nook.name}
                    </h3>
                    <p style={{ fontSize: '0.8rem', color: 'var(--ink-muted)', marginTop: '0.25rem' }}>
                      {nook.detail}
                    </p>
                    <button
                      type="button"
                      className="btn btn-outline"
                      style={{
                        width: '100%',
                        marginTop: '0.9rem',
                        padding: '0.55rem 0.9rem',
                        fontSize: '0.8rem',
                      }}
                      onClick={() => handleSelectShowcase(nook.id)}
                    >
                      Select This Nook
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Main Interactive Booking Form */}
      <ReservationSection onNotify={onNotify} preselectedNook={chosenNookId} />

      {/* Private Gatherings & Workshops */}
      <section className="section section-surface">
        <div className="container">
          <Reveal>
            <div className="eyebrow">Private Tables &amp; Workshops</div>
            <h2 className="section-title">
              Celebrate <em>slow moments</em> together.
            </h2>
            <p className="section-subtitle">
              From intimate Sunday birthday brunches to weekend V60 brewing workshops, our team
              loves hosting warm, heartfelt gatherings.
            </p>
          </Reveal>

          <div className="events-grid">
            {PRIVATE_EVENTS.map((ev, idx) => (
              <Reveal key={ev.title} delay={idx * 0.08}>
                <article className="event-card">
                  <div>
                    <span
                      style={{
                        display: 'inline-block',
                        padding: '0.28rem 0.72rem',
                        borderRadius: '999px',
                        background: 'var(--accent-caramel-soft)',
                        color: 'var(--accent-terracotta)',
                        fontSize: '0.73rem',
                        fontWeight: 600,
                      }}
                    >
                      {ev.tag}
                    </span>
                    <h3
                      className="font-serif"
                      style={{ fontSize: '1.32rem', fontWeight: 500, marginTop: '0.8rem' }}
                    >
                      {ev.title}
                    </h3>
                    <p
                      style={{
                        marginTop: '0.5rem',
                        fontSize: '0.9rem',
                        color: 'var(--ink-muted)',
                      }}
                    >
                      {ev.description}
                    </p>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      paddingTop: '0.9rem',
                      borderTop: '1px dashed var(--border-subtle)',
                    }}
                  >
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        fontSize: '0.82rem',
                        color: 'var(--ink-secondary)',
                        fontWeight: 600,
                      }}
                    >
                      <Users size={15} style={{ color: 'var(--accent-caramel)' }} />
                      {ev.guests}
                    </span>
                    <button
                      type="button"
                      className="add-cup-btn"
                      onClick={() =>
                        onNotify(`Inquiry noted for "${ev.title}" — our host will reach out!`)
                      }
                    >
                      <Sparkles size={13} />
                      <span>Inquire</span>
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Animated FAQ Accordion */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="eyebrow">Good To Know</div>
            <h2 className="section-title">
              Questions before you <em>drop by</em>.
            </h2>
          </Reveal>

          <div className="faq-list">
            {RESERVE_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx
              return (
                <div key={item.q} className="faq-item">
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                      style={{ display: 'inline-flex', color: 'var(--accent-caramel)' }}
                    >
                      <ChevronDown size={19} />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: EASE_COZY }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div className="faq-answer">{item.a}</div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
