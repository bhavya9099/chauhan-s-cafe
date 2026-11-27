import { Link } from 'react-router-dom'
import { ArrowRight, Coffee, Heart, Leaf, MapPin, Music, PawPrint } from 'lucide-react'
import { CAFE_VALUES, TEAM_MEMBERS } from '../data/cafeData'
import PageHero from '../components/PageHero'
import GallerySection from '../components/GallerySection'
import { Reveal } from '../components/MotionPrimitives'

const VALUE_ICONS = [Coffee, Leaf, Music, PawPrint]

export default function AboutUsPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us · Chauhan’s Cafe"
        title="The warm hands &"
        accent="gentle souls"
        handwritten="hospitality rooted in family, craft & kindness"
        subtitle="More than a specialty coffee bar, Chauhan’s Cafe is a community living room built by roasters, bakers, ceramicists, and storytellers who believe warmth is an art form."
        image="/images/pour-over.jpg"
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
          <Link to="/reserve" className="btn btn-primary">
            <span>Visit Our Sanctuary</span>
            <ArrowRight size={16} />
          </Link>
          <Link to="/our-story" className="btn btn-ghost-light">
            <span>Read Our Story</span>
          </Link>
        </div>
      </PageHero>

      {/* Meet the Founders & Artisans */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="eyebrow">The People Behind The Counter</div>
            <h2 className="section-title">
              Meet the <em>artisans</em> of Chauhan’s.
            </h2>
            <p className="section-subtitle">
              Say hello next time you lean over the espresso bar—we love talking roast profiles,
              book recommendations, and favorite cardamom pastries.
            </p>
          </Reveal>

          <div className="team-grid">
            {TEAM_MEMBERS.map((member, idx) => (
              <Reveal key={member.name} delay={idx * 0.09}>
                <article className="team-card">
                  <div className="team-media">
                    <img src={member.image} alt={member.name} loading="lazy" />
                    <span className="menu-badge">Loves: {member.favoriteCup}</span>
                  </div>
                  <div className="team-body">
                    <span
                      style={{
                        fontSize: '0.76rem',
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        letterSpacing: '0.12em',
                        color: 'var(--accent-caramel)',
                      }}
                    >
                      {member.role}
                    </span>
                    <h3
                      className="font-serif"
                      style={{ fontSize: '1.42rem', fontWeight: 500, marginTop: '0.2rem' }}
                    >
                      {member.name}
                    </h3>
                    <p
                      className="font-hand"
                      style={{
                        fontSize: '1.25rem',
                        color: 'var(--accent-sage)',
                        marginTop: '0.45rem',
                        lineHeight: 1.25,
                      }}
                    >
                      “{member.quote}”
                    </p>
                    <p
                      style={{
                        marginTop: '0.65rem',
                        fontSize: '0.89rem',
                        color: 'var(--ink-muted)',
                        flex: 1,
                      }}
                    >
                      {member.bio}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values & Sustainability */}
      <section className="section section-surface">
        <div className="container">
          <Reveal>
            <div className="eyebrow">What We Stand For</div>
            <h2 className="section-title">
              Kind to growers, gentle on the <em>earth</em>.
            </h2>
          </Reveal>

          <div className="values-grid">
            {CAFE_VALUES.map((val, idx) => {
              const Icon = VALUE_ICONS[idx] || Heart
              return (
                <Reveal key={val.title} delay={idx * 0.08}>
                  <div className="value-card">
                    <div className="pillar-icon" style={{ marginBottom: '1rem' }}>
                      <Icon size={22} strokeWidth={1.9} />
                    </div>
                    <h3
                      className="font-serif"
                      style={{ fontSize: '1.25rem', fontWeight: 500, color: 'var(--ink-primary)' }}
                    >
                      {val.title}
                    </h3>
                    <p style={{ marginTop: '0.45rem', fontSize: '0.92rem', color: 'var(--ink-muted)' }}>
                      {val.description}
                    </p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Sanctuary Gallery & Guestbook */}
      <GallerySection />

      {/* Visit Us Card */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="cta-banner">
              <div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    color: '#f0bc82',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                  }}
                >
                  <MapPin size={15} />
                  <span>14 Maplewood Courtyard, Heritage Lane</span>
                </div>
                <h2 className="section-title" style={{ color: '#fff8ef', marginTop: '0.55rem' }}>
                  Open daily from <em>7:30 AM</em> to <em>10:30 PM</em>.
                </h2>
                <p style={{ color: '#cbbba8', marginTop: '0.6rem', maxWidth: '52ch' }}>
                  Complimentary valet parking, sunlit garden seating, high-speed Wi-Fi for quiet
                  weekdays, and warm acoustic vinyl every Friday through Sunday evening.
                </p>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
                <Link to="/reserve" className="btn btn-primary">
                  <span>Reserve a Table</span>
                  <ArrowRight size={16} />
                </Link>
                <Link to="/menu" className="btn btn-ghost-light">
                  <span>View Full Menu</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
