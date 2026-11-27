import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CalendarHeart, Sparkles } from 'lucide-react'
import { AESTHETIC_PALETTE, CRAFT_STEPS, STORY_TIMELINE } from '../data/cafeData'
import PageHero from '../components/PageHero'
import { EASE_COZY, Reveal } from '../components/MotionPrimitives'

export default function OurStoryPage() {
  const [activeCraft, setActiveCraft] = useState(CRAFT_STEPS[0].id)
  const currentStep = CRAFT_STEPS.find((s) => s.id === activeCraft) || CRAFT_STEPS[0]

  return (
    <>
      <PageHero
        eyebrow="Our Story · Est. 2019"
        title="Steeped in patience, poured with"
        accent="heart."
        handwritten="from a sunlit family verandah to Maplewood Courtyard"
        subtitle="Chauhan’s Cafe began with a 2kg tabletop roaster, a heirloom cardamom mortar, and a simple dream: creating a warm sanctuary where nobody ever feels hurried."
        image="/images/hero-cafe.jpg"
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
          <Link to="/menu" className="btn btn-primary">
            <span>Explore Our Menu</span>
            <ArrowRight size={16} />
          </Link>
          <Link to="/about-us" className="btn btn-ghost-light">
            <span>Meet Our Artisans</span>
          </Link>
        </div>
      </PageHero>

      {/* Heritage Timeline */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="eyebrow">Chapters of Chauhan’s</div>
            <h2 className="section-title">
              How a small roast became a <em>neighborhood ritual</em>.
            </h2>
            <p className="section-subtitle">
              Every corner of our coffeehouse holds a memory—from our very first micro-lot roast
              to the morning our terracotta stone-deck oven warmed the lane for the first time.
            </p>
          </Reveal>

          <div className="timeline-list">
            {STORY_TIMELINE.map((chapter, idx) => (
              <Reveal key={chapter.year} delay={idx * 0.08}>
                <article className="timeline-card">
                  <div>
                    <div className="timeline-year">{chapter.year}</div>
                    <span
                      className="font-hand"
                      style={{ fontSize: '1.15rem', color: 'var(--accent-sage)' }}
                    >
                      {chapter.caption}
                    </span>
                  </div>

                  <div>
                    <h3
                      className="font-serif"
                      style={{ fontSize: '1.45rem', fontWeight: 500, color: 'var(--ink-primary)' }}
                    >
                      {chapter.title}
                    </h3>
                    <p style={{ marginTop: '0.55rem', color: 'var(--ink-muted)', fontSize: '0.94rem' }}>
                      {chapter.description}
                    </p>
                  </div>

                  <div className="timeline-media">
                    <img src={chapter.image} alt={chapter.title} loading="lazy" />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Bean-to-Cup Craft Ritual */}
      <section className="section section-surface">
        <div className="container">
          <Reveal>
            <div className="eyebrow">Slow Craft Ritual</div>
            <h2 className="section-title">
              From Chikmagalur hills to <em>warm stoneware</em>.
            </h2>
            <p className="section-subtitle">
              Click through the four unhurried stages that shape every cup and flaky pastry we
              place on your table.
            </p>
          </Reveal>

          <div className="craft-tabs-grid">
            <div className="craft-step-list" role="tablist" aria-label="Bean to cup craft stages">
              {CRAFT_STEPS.map((stage) => {
                const isActive = stage.id === activeCraft
                return (
                  <button
                    key={stage.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`craft-step-btn ${isActive ? 'active' : ''}`}
                    onClick={() => setActiveCraft(stage.id)}
                  >
                    <span className="craft-step-num">{stage.step}</span>
                    <span>
                      <strong
                        className="font-serif"
                        style={{
                          display: 'block',
                          fontSize: '1.08rem',
                          color: 'var(--ink-primary)',
                        }}
                      >
                        {stage.title}
                      </strong>
                      <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                        {stage.subtitle}
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep.id}
                className="craft-stage-card"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: EASE_COZY }}
              >
                <div className="craft-stage-media">
                  <img src={currentStep.image} alt={currentStep.title} />
                  <div className="craft-metric-badge">
                    <strong>{currentStep.metric}</strong>
                    <span>{currentStep.metricLabel}</span>
                  </div>
                </div>
                <div style={{ padding: '1.6rem 1.75rem' }}>
                  <div
                    className="font-hand"
                    style={{ fontSize: '1.32rem', color: 'var(--accent-caramel)' }}
                  >
                    Stage {currentStep.step} · {currentStep.subtitle}
                  </div>
                  <h3
                    className="font-serif"
                    style={{ fontSize: '1.55rem', fontWeight: 500, marginTop: '0.2rem' }}
                  >
                    {currentStep.title}
                  </h3>
                  <p style={{ marginTop: '0.65rem', color: 'var(--ink-muted)', fontSize: '0.95rem' }}>
                    {currentStep.description}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Aesthetic Color Story */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="eyebrow">Sensory Moodboard</div>
            <h2 className="section-title">
              The <em>cozy palette</em> of our space.
            </h2>
            <p className="section-subtitle">
              Our interiors, ceramics, and even our lighting shift gently through five earthy
              tones inspired by sunlit oat milk, roasted beans, and botanical sage.
            </p>
          </Reveal>

          <div className="palette-grid">
            {AESTHETIC_PALETTE.map((swatch, idx) => (
              <Reveal key={swatch.hex} delay={idx * 0.06}>
                <div className="palette-card">
                  <div
                    className="palette-swatch-block"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <div className="palette-card-info">
                    <strong
                      className="font-serif"
                      style={{ display: 'block', fontSize: '1.05rem', color: 'var(--ink-primary)' }}
                    >
                      {swatch.name}
                    </strong>
                    <span
                      style={{
                        display: 'inline-block',
                        fontSize: '0.75rem',
                        color: 'var(--accent-caramel)',
                        fontWeight: 600,
                        marginTop: '0.15rem',
                      }}
                    >
                      {swatch.hex}
                    </span>
                    <p style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', marginTop: '0.3rem' }}>
                      {swatch.meaning}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <div className="cta-banner" style={{ marginTop: '4rem' }}>
              <div>
                <div className="font-hand" style={{ fontSize: '1.45rem', color: '#f0bc82' }}>
                  Taste the story in person
                </div>
                <h3 className="section-title" style={{ color: '#fff8ef', marginTop: '0.2rem' }}>
                  Pull up a chair in our <em>sunlit courtyard</em>.
                </h3>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
                <Link to="/reserve" className="btn btn-primary">
                  <CalendarHeart size={16} />
                  <span>Reserve a Nook</span>
                </Link>
                <Link to="/menu" className="btn btn-ghost-light">
                  <Sparkles size={16} />
                  <span>Browse Menu</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
