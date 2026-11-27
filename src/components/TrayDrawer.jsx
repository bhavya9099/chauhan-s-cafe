import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Coffee, Minus, Plus, Sparkles, Trash2, X } from 'lucide-react'
import { EASE_COZY } from './MotionPrimitives'

export default function TrayDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemove,
  onClearTray,
  onNotify,
}) {
  const [mode, setMode] = useState('dine-in')
  const [baristaNote, setBaristaNote] = useState('')
  const [orderPlaced, setOrderPlaced] = useState(false)

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0)

  function handlePlaceOrder() {
    if (items.length === 0) return
    setOrderPlaced(true)
    onNotify('Your Chauhan’s Cafe tray is being freshly brewed!')
    window.setTimeout(() => {
      onClearTray()
    }, 350)
  }

  function handleClose() {
    setOrderPlaced(false)
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
          />

          <motion.aside
            className="drawer-panel"
            aria-label="Your Cafe Tray"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.42, ease: EASE_COZY }}
          >
            <div className="drawer-head">
              <div>
                <div
                  className="font-hand"
                  style={{ fontSize: '1.25rem', color: 'var(--accent-caramel)', lineHeight: 1 }}
                >
                  Freshly prepared for you
                </div>
                <h2 className="font-serif" style={{ fontSize: '1.45rem', fontWeight: 500 }}>
                  Your Cafe Tray
                </h2>
              </div>
              <button
                type="button"
                className="icon-close"
                onClick={handleClose}
                aria-label="Close tray"
              >
                <X size={18} />
              </button>
            </div>

            <div className="drawer-body">
              {orderPlaced ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={{
                    textAlign: 'center',
                    margin: 'auto 0',
                    padding: '1.5rem 0.5rem',
                  }}
                >
                  <div className="confirm-badge-icon">
                    <CheckCircle2 size={32} />
                  </div>
                  <h3 className="font-serif" style={{ fontSize: '1.55rem', fontWeight: 500 }}>
                    Brewing Your Warm Tray!
                  </h3>
                  <p
                    style={{
                      fontSize: '0.9rem',
                      color: 'var(--ink-muted)',
                      marginTop: '0.5rem',
                    }}
                  >
                    Our baristas have received your {mode === 'dine-in' ? 'table' : 'takeaway'}{' '}
                    order. It will be ready in about 8–10 minutes.
                  </p>
                  <button
                    type="button"
                    className="btn btn-primary"
                    style={{ marginTop: '1.35rem' }}
                    onClick={handleClose}
                  >
                    Back to Chauhan’s Cafe
                  </button>
                </motion.div>
              ) : items.length === 0 ? (
                <div
                  style={{
                    textAlign: 'center',
                    margin: 'auto 0',
                    padding: '2rem 1rem',
                    color: 'var(--ink-muted)',
                  }}
                >
                  <div
                    style={{
                      width: 60,
                      height: 60,
                      borderRadius: '50%',
                      margin: '0 auto 1rem',
                      display: 'grid',
                      placeItems: 'center',
                      background: 'var(--accent-caramel-soft)',
                      color: 'var(--accent-caramel)',
                    }}
                  >
                    <Coffee size={26} />
                  </div>
                  <h3
                    className="font-serif"
                    style={{ fontSize: '1.3rem', color: 'var(--ink-primary)' }}
                  >
                    Your wooden tray is empty
                  </h3>
                  <p style={{ fontSize: '0.88rem', marginTop: '0.45rem' }}>
                    Explore our warm pours, spiced chai, and flaky 7 AM bakes to build your cozy
                    ritual.
                  </p>
                  <Link
                    to="/menu"
                    onClick={handleClose}
                    className="btn btn-outline"
                    style={{ marginTop: '1.2rem' }}
                  >
                    Browse Menu
                  </Link>
                </div>
              ) : (
                <>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: '0.45rem',
                      padding: '0.3rem',
                      borderRadius: '999px',
                      background: 'var(--bg-surface)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    {[
                      { id: 'dine-in', label: 'Serve at Table' },
                      { id: 'takeaway', label: 'Warm Takeaway' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setMode(opt.id)}
                        style={{
                          padding: '0.48rem',
                          borderRadius: '999px',
                          border: 'none',
                          cursor: 'pointer',
                          fontFamily: 'inherit',
                          fontSize: '0.8rem',
                          fontWeight: 600,
                          background:
                            mode === opt.id
                              ? 'linear-gradient(135deg, var(--accent-caramel), var(--accent-terracotta))'
                              : 'transparent',
                          color: mode === opt.id ? '#fffaf3' : 'var(--ink-muted)',
                          transition: 'all 0.25s ease',
                        }}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>

                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.div
                        key={item.id}
                        layout
                        className="tray-item"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 30 }}
                      >
                        <img src={item.image} alt={item.name} />
                        <div style={{ minWidth: 0 }}>
                          <div
                            className="font-serif"
                            style={{
                              fontSize: '0.98rem',
                              fontWeight: 500,
                              color: 'var(--ink-primary)',
                            }}
                          >
                            {item.name}
                          </div>
                          <div
                            style={{
                              fontSize: '0.82rem',
                              color: 'var(--accent-caramel)',
                              fontWeight: 600,
                              marginTop: '0.15rem',
                            }}
                          >
                            ₹{item.price * item.qty}
                          </div>
                          <div style={{ marginTop: '0.45rem' }}>
                            <div className="qty-control">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.id, -1)}
                                aria-label={`Decrease quantity of ${item.name}`}
                              >
                                <Minus size={13} />
                              </button>
                              <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>
                                {item.qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.id, 1)}
                                aria-label={`Increase quantity of ${item.name}`}
                              >
                                <Plus size={13} />
                              </button>
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemove(item.id)}
                          aria-label={`Remove ${item.name}`}
                          style={{
                            border: 'none',
                            background: 'transparent',
                            color: 'var(--ink-soft)',
                            cursor: 'pointer',
                            padding: '0.3rem',
                          }}
                        >
                          <Trash2 size={16} />
                        </button>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  <div className="field" style={{ marginTop: '0.5rem' }}>
                    <label htmlFor="barista-note">Barista Customization Note</label>
                    <textarea
                      id="barista-note"
                      rows={2}
                      placeholder="Oat milk, less sweet, extra cinnamon dusting..."
                      value={baristaNote}
                      onChange={(e) => setBaristaNote(e.target.value)}
                    />
                  </div>
                </>
              )}
            </div>

            {!orderPlaced && items.length > 0 && (
              <div className="drawer-foot">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    marginBottom: '1rem',
                  }}
                >
                  <span style={{ color: 'var(--ink-muted)', fontSize: '0.9rem' }}>
                    Estimated Total (incl. taxes)
                  </span>
                  <strong
                    className="font-serif"
                    style={{ fontSize: '1.45rem', color: 'var(--ink-primary)' }}
                  >
                    ₹{subtotal}
                  </strong>
                </div>
                <motion.button
                  type="button"
                  className="btn btn-primary"
                  style={{ width: '100%' }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handlePlaceOrder}
                >
                  <Sparkles size={17} />
                  <span>Send Order to Barista</span>
                </motion.button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
