import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Coffee, Heart, Instagram, Mail, MapPin, Phone, Send } from 'lucide-react'

export default function Footer({ onNotify }) {
  const [email, setEmail] = useState('')
  const [joined, setJoined] = useState(false)

  function handleJoin(e) {
    e.preventDefault()
    if (!email.trim()) return
    setJoined(true)
    setEmail('')
    onNotify('Welcome to Chauhan’s Morning Roast Club!')
  }

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.7rem' }}>
              <span className="brand-mark">
                <Coffee size={19} />
              </span>
              <span className="brand-text-wrap">
                <span className="brand-name" style={{ color: '#fff8ef' }}>
                  Chauhan’s Cafe
                </span>
                <span className="brand-tagline" style={{ color: '#cbbba8' }}>
                  Slow Brew &amp; Bakery
                </span>
              </span>
            </div>
            <p className="footer-text" style={{ marginTop: '1rem', maxWidth: '34ch' }}>
              A warm, sunlit neighborhood coffeehouse dedicated to single-estate Indian Arabica,
              handmade pastries, and the art of unhurried mornings.
            </p>
            <div
              className="font-hand"
              style={{ marginTop: '1rem', fontSize: '1.35rem', color: '#f0bc82' }}
            >
              “Brewed with love, served with warmth.”
            </div>
          </div>

          <div>
            <h3 className="footer-heading">Explore</h3>
            <ul className="footer-links">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/our-story">Our Story</Link>
              </li>
              <li>
                <Link to="/about-us">About Us</Link>
              </li>
              <li>
                <Link to="/menu">Signature Menu</Link>
              </li>
              <li>
                <Link to="/reserve">Reserve a Nook</Link>
              </li>
              <li>
                <Link to="/contact">Contact Us</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Visit &amp; Hours</h3>
            <ul className="footer-links">
              <li
                className="footer-text"
                style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}
              >
                <MapPin size={16} style={{ color: '#dda15e', flexShrink: 0, marginTop: 3 }} />
                <span>14 Maplewood Courtyard, Heritage Lane</span>
              </li>
              <li
                className="footer-text"
                style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}
              >
                <Phone size={15} style={{ color: '#dda15e', flexShrink: 0 }} />
                <span>+91 98765 43210</span>
              </li>
              <li
                className="footer-text"
                style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}
              >
                <Mail size={15} style={{ color: '#dda15e', flexShrink: 0 }} />
                <span>hello@chauhanscafe.in</span>
              </li>
              <li
                className="footer-text"
                style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}
              >
                <Instagram size={15} style={{ color: '#dda15e', flexShrink: 0 }} />
                <span>@chauhanscafe</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Morning Roast Club</h3>
            <p className="footer-text">
              Receive seasonal single-origin roast drops, secret pastry bakes, and acoustic vinyl
              evening invites.
            </p>
            {joined ? (
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  marginTop: '1rem',
                  color: '#a3c99b',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                }}
              >
                You’re on the cozy list — watch for our Sunday letter!
              </motion.p>
            ) : (
              <form className="newsletter-form" onSubmit={handleJoin}>
                <input
                  type="email"
                  required
                  placeholder="your@email.com"
                  aria-label="Email address for newsletter"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ padding: '0.72rem 1.05rem' }}
                  aria-label="Join Morning Roast Club"
                >
                  <Send size={15} />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Chauhan’s Cafe. All rights reserved.</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
            Crafted with warmth &amp; freshly roasted beans <Heart size={13} fill="#dda15e" color="#dda15e" />
          </span>
        </div>
      </div>
    </footer>
  )
}
