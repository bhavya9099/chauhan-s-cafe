import { Link } from 'react-router-dom'
import { ArrowRight, CalendarHeart } from 'lucide-react'
import { MENU_ITEMS } from '../data/cafeData'
import HeroSection from '../components/HeroSection'
import StorySection from '../components/StorySection'
import MenuSection from '../components/MenuSection'
import VibeRecommender from '../components/VibeRecommender'
import GallerySection from '../components/GallerySection'
import ReservationSection from '../components/ReservationSection'
import { Reveal } from '../components/MotionPrimitives'

const TICKER_PHRASES = [
  'Single-Estate Chikmagalur Arabica',
  'Hand-Laminated 7 AM Cardamom Croissants',
  'Wheel-Thrown Ceramic Stoneware',
  'Organic Jaggery & Raw Forest Honey',
  'Sunlit Reading Banquettes & Vinyl Evenings',
  'Small-Batch Slow Pour-Overs',
]

export default function HomePage({ onAddToTray, onAddPairing, onNotify }) {
  return (
    <>
      <HeroSection signatureItem={MENU_ITEMS[0]} onAddToTray={onAddToTray} />

      <div className="promise-strip" aria-label="Chauhan's Cafe craft highlights">
        <div className="ticker-track">
          {[...TICKER_PHRASES, ...TICKER_PHRASES].map((phrase, idx) => (
            <span key={idx} className="ticker-item">
              <span className="ticker-dot" />
              <span>{phrase}</span>
            </span>
          ))}
        </div>
      </div>

      <StorySection showReadMore />
      <MenuSection onAddToTray={onAddToTray} limit={6} showViewFullLink />
      <VibeRecommender onAddPairing={onAddPairing} />
      <GallerySection />
      <ReservationSection onNotify={onNotify} />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <div className="cta-banner">
              <div>
                <div className="font-hand" style={{ fontSize: '1.45rem', color: '#f0bc82' }}>
                  Discover more of Chauhan’s Cafe
                </div>
                <h2 className="section-title" style={{ color: '#fff8ef', marginTop: '0.2rem' }}>
                  Meet the people &amp; <em>story</em> behind every pour.
                </h2>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
                <Link to="/our-story" className="btn btn-primary">
                  <span>Read Our Story</span>
                  <ArrowRight size={16} />
                </Link>
                <Link to="/about-us" className="btn btn-ghost-light">
                  <CalendarHeart size={16} />
                  <span>About Us</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
