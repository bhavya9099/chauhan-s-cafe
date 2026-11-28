import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Coffee, Menu, Moon, ShoppingBag, Sun, X } from 'lucide-react'
import { EASE_COZY } from './MotionPrimitives'

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Our Story', to: '/our-story' },
  { label: 'About Us', to: '/about-us' },
  { label: 'Menu', to: '/menu' },
  { label: 'Reserve', to: '/reserve' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar({ vibe, onToggleVibe, trayCount, onOpenTray }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 36)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`navbar-wrap ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <nav className="navbar-inner" aria-label="Main navigation">
          <Link to="/" className="brand-link" onClick={() => setMobileOpen(false)}>
            <motion.span
              className="brand-mark"
              whileHover={{ rotate: -10, scale: 1.07 }}
              transition={{ type: 'spring', stiffness: 320, damping: 18 }}
              style={{
                width: '36px',
                height: '36px',
                minWidth: '36px',
                minHeight: '36px',
                maxWidth: '36px',
                maxHeight: '36px',
                borderRadius: '50%',
                aspectRatio: '1 / 1',
                flexShrink: 0,
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <Coffee size={18} strokeWidth={2.2} />
            </motion.span>
            <span className="brand-text-wrap">
              <span className="brand-name">Chauhan’s Cafe</span>
              <span className="brand-tagline">Slow Brew &amp; Bakery</span>
            </span>
          </Link>

          <ul className="nav-links">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) => (isActive ? 'active' : '')}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <button
              type="button"
              className="vibe-toggle"
              onClick={onToggleVibe}
              aria-label={`Switch to ${vibe === 'morning' ? 'Evening Candlelight' : 'Morning Sun'} vibe`}
              title="Switch cafe lighting vibe"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={vibe}
                  initial={{ rotate: -35, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 35, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.22 }}
                  style={{ display: 'inline-flex', alignItems: 'center' }}
                >
                  {vibe === 'morning' ? <Moon size={15} /> : <Sun size={15} />}
                </motion.span>
              </AnimatePresence>
              <span>{vibe === 'morning' ? 'Dusk Mood' : 'Sunlit Mood'}</span>
            </button>

            <motion.button
              type="button"
              className="tray-btn"
              onClick={onOpenTray}
              whileTap={{ scale: 0.95 }}
            >
              <ShoppingBag size={15} />
              <span className="tray-text">Tray</span>
              <motion.span
                key={trayCount}
                className="tray-count"
                initial={{ scale: 0.6 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 450, damping: 18 }}
              >
                {trayCount}
              </motion.span>
            </motion.button>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.28, ease: EASE_COZY }}
              style={{
                marginTop: '0.65rem',
                padding: '1rem',
                borderRadius: '24px',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                boxShadow: 'var(--shadow-lifted)',
                display: 'grid',
                gap: '0.35rem',
              }}
            >
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  style={({ isActive }) => ({
                    padding: '0.72rem 1rem',
                    borderRadius: '14px',
                    textDecoration: 'none',
                    color: isActive ? '#fffaf3' : 'var(--ink-primary)',
                    background: isActive
                      ? 'linear-gradient(135deg, var(--accent-caramel), var(--accent-terracotta))'
                      : 'transparent',
                    fontWeight: 600,
                    fontSize: '0.95rem',
                  })}
                >
                  {link.label}
                </NavLink>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
