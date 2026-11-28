import { Link } from 'react-router-dom'
import { ArrowRight, Flame, Leaf, Music } from 'lucide-react'
import { AESTHETIC_PALETTE } from '../data/cafeData'
import { Reveal } from './MotionPrimitives'

const PILLARS = [
  {
    icon: Flame,
    title: 'Small-Batch Estate Roasting',
    description:
      'Traceable high-elevation Arabica from Chikmagalur, roasted gently each week to preserve notes of toasted caramel, cocoa, and wild honey.',
  },
  {
    icon: Leaf,
    title: 'Hand-Laminated 7 AM Bakery',
    description:
      'Cultured butter croissants, warm brown-butter brioche, and seasonal fig tarts baked in small batches so your table smells like home.',
  },
  {
    icon: Music,
    title: 'Designed for Unhurried Staying',
    description:
      'Soft linen banquettes, natural oak warmth, warm vinyl playlists, and sunlit corners crafted for quiet reading or heartfelt conversations.',
  },
]

export default function StorySection({ showReadMore = false }) {
  return (
    <section id="story" className="section">
      <div className="container">
        <div className="story-grid">
          <Reveal className="story-collage">
            <div className="story-photo-main">
              <img
                src="/images/latte-pour.jpg"
                alt="Barista pouring silky latte art at Chauhan's Cafe"
              />
            </div>
            <div className="story-photo-secondary">
              <img
                src="/images/bakery-croissant.jpg"
                alt="Freshly baked cardamom croissant and cinnamon brioche"
              />
            </div>
            <div className="story-stamp">
              <div className="font-hand">“Brewed slow, shared warm.”</div>
              <p>Every cup is served in wheel-thrown stoneware crafted by local ceramicists.</p>
            </div>
          </Reveal>

          <div>
            <Reveal delay={0.05}>
              <div className="eyebrow">Our Philosophy</div>
              <h2 className="section-title">
                A cozy ritual where <em>every cup</em> feels like an exhale.
              </h2>
              <p className="section-subtitle">
                Born from a family love for warm hospitality and unhurried mornings, Chauhan’s
                Cafe brings together Indian estate coffee heritage, comforting spice, and serene
                sunlit architecture.
              </p>
            </Reveal>

            <div className="craft-pillars">
              {PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon
                return (
                  <Reveal key={pillar.title} delay={0.1 + idx * 0.08}>
                    <div className="craft-pillar">
                      <div className="pillar-icon">
                        <Icon size={21} strokeWidth={1.9} />
                      </div>
                      <div>
                        <h3>{pillar.title}</h3>
                        <p>{pillar.description}</p>
                      </div>
                    </div>
                  </Reveal>
                )
              })}
            </div>

            <Reveal delay={0.34}>
              <div className="palette-bar" aria-label="Chauhan's Cafe aesthetic color palette">
                {AESTHETIC_PALETTE.map((swatch) => (
                  <span key={swatch.hex} className="swatch-chip">
                    <span
                      className="swatch-dot"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <span>{swatch.name}</span>
                  </span>
                ))}
              </div>
              {showReadMore && (
                <div style={{ marginTop: '1.6rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <Link to="/our-story" className="btn btn-outline">
                    <span>Read Our Full Story</span>
                    <ArrowRight size={16} />
                  </Link>
                  <Link to="/about-us" className="btn btn-espresso">
                    <span>Meet Our Artisans</span>
                  </Link>
                </div>
              )}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
