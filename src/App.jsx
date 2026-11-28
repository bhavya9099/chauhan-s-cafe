import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { EASE_COZY, ScrollProgressRibbon } from './components/MotionPrimitives'
import ScrollToTop from './components/ScrollToTop'
import Navbar from './components/Navbar'
import TrayDrawer from './components/TrayDrawer'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import HomePage from './pages/HomePage'
import OurStoryPage from './pages/OurStoryPage'
import AboutUsPage from './pages/AboutUsPage'
import MenuPage from './pages/MenuPage'
import ReservePage from './pages/ReservePage'
import ContactPage from './pages/ContactPage'

function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.36, ease: EASE_COZY }}
    >
      {children}
    </motion.div>
  )
}

export default function App() {
  const location = useLocation()
  const [vibe, setVibe] = useState('morning')
  const [trayItems, setTrayItems] = useState([])
  const [trayOpen, setTrayOpen] = useState(false)
  const [toastMsg, setToastMsg] = useState('')
  const toastTimer = useRef(null)

  useEffect(() => {
    document.documentElement.setAttribute('data-vibe', vibe)
  }, [vibe])

  const showToast = useCallback((message) => {
    setToastMsg(message)
    if (toastTimer.current) window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => {
      setToastMsg('')
    }, 2800)
  }, [])

  const handleToggleVibe = useCallback(() => {
    setVibe((prev) => {
      const next = prev === 'morning' ? 'evening' : 'morning'
      showToast(
        next === 'evening'
          ? 'Switched to Candlelight Dusk ambiance'
          : 'Switched to Sunlit Morning ambiance'
      )
      return next
    })
  }, [showToast])

  const handleAddToTray = useCallback(
    (item) => {
      setTrayItems((prev) => {
        const exists = prev.find((entry) => entry.id === item.id)
        if (exists) {
          return prev.map((entry) =>
            entry.id === item.id ? { ...entry, qty: entry.qty + 1 } : entry
          )
        }
        return [...prev, { ...item, qty: 1 }]
      })
      showToast(`Added ${item.name} to your tray`)
    },
    [showToast]
  )

  const handleAddPairing = useCallback(
    (items, pairingLabel) => {
      setTrayItems((prev) => {
        let next = [...prev]
        for (const item of items) {
          const exists = next.find((entry) => entry.id === item.id)
          if (exists) {
            next = next.map((entry) =>
              entry.id === item.id ? { ...entry, qty: entry.qty + 1 } : entry
            )
          } else {
            next.push({ ...item, qty: 1 })
          }
        }
        return next
      })
      showToast(`Added "${pairingLabel}" duo to your tray`)
      setTrayOpen(true)
    },
    [showToast]
  )

  const handleUpdateQty = useCallback((id, delta) => {
    setTrayItems((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    )
  }, [])

  const handleRemove = useCallback((id) => {
    setTrayItems((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const handleClearTray = useCallback(() => {
    setTrayItems([])
  }, [])

  const trayCount = useMemo(
    () => trayItems.reduce((sum, item) => sum + item.qty, 0),
    [trayItems]
  )

  return (
    <>
      <ScrollToTop />
      <ScrollProgressRibbon />

      <div className="ambient-backdrop" aria-hidden="true">
        <div className="ambient-orb ambient-orb-1" />
        <div className="ambient-orb ambient-orb-2" />
        <div className="ambient-orb ambient-orb-3" />
      </div>

      <Navbar
        vibe={vibe}
        onToggleVibe={handleToggleVibe}
        trayCount={trayCount}
        onOpenTray={() => setTrayOpen(true)}
      />

      <main style={{ position: 'relative', zIndex: 1 }}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <PageTransition>
                  <HomePage
                    onAddToTray={handleAddToTray}
                    onAddPairing={handleAddPairing}
                    onNotify={showToast}
                  />
                </PageTransition>
              }
            />
            <Route
              path="/our-story"
              element={
                <PageTransition>
                  <OurStoryPage />
                </PageTransition>
              }
            />
            <Route
              path="/about-us"
              element={
                <PageTransition>
                  <AboutUsPage />
                </PageTransition>
              }
            />
            <Route
              path="/menu"
              element={
                <PageTransition>
                  <MenuPage
                    onAddToTray={handleAddToTray}
                    onAddPairing={handleAddPairing}
                  />
                </PageTransition>
              }
            />
            <Route
              path="/reserve"
              element={
                <PageTransition>
                  <ReservePage onNotify={showToast} />
                </PageTransition>
              }
            />
            <Route
              path="/contact"
              element={
                <PageTransition>
                  <ContactPage onNotify={showToast} />
                </PageTransition>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer onNotify={showToast} />

      <BackToTop />

      <TrayDrawer
        isOpen={trayOpen}
        onClose={() => setTrayOpen(false)}
        items={trayItems}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        onClearTray={handleClearTray}
        onNotify={showToast}
      />

      <AnimatePresence>
        {toastMsg && (
          <motion.div
            className="cozy-toast"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
          >
            <Sparkles size={15} style={{ color: '#f0bc82' }} />
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
