import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CalendarCheck2, CheckCircle2, Clock, MapPin, Sparkles } from 'lucide-react'
import { SEATING_NOOKS, TIME_SLOTS } from '../data/cafeData'
import { EASE_COZY, Reveal } from './MotionPrimitives'

function getTomorrowIso() {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  return d.toISOString().split('T')[0]
}

export default function ReservationSection({ onNotify, preselectedNook = null }) {
  const [selectedNook, setSelectedNook] = useState(preselectedNook || SEATING_NOOKS[0].id)

  useEffect(() => {
    if (preselectedNook) {
      setSelectedNook(preselectedNook)
    }
  }, [preselectedNook])
  const [selectedSlot, setSelectedSlot] = useState(TIME_SLOTS[1])
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [date, setDate] = useState(getTomorrowIso)
  const [guests, setGuests] = useState('2')
  const [note, setNote] = useState('')
  const [confirmed, setConfirmed] = useState(null)

  const currentNook = SEATING_NOOKS.find((n) => n.id === selectedNook) || SEATING_NOOKS[0]

  function handleSubmit(e) {
    e.preventDefault()
    const code = `CH-${Math.floor(1000 + Math.random() * 9000)}`
    const booking = {
      code,
      name: name.trim() || 'Dear Guest',
      nook: currentNook.name,
      date,
      slot: selectedSlot,
      guests,
      note: note.trim(),
    }
    setConfirmed(booking)
    onNotify(`Your table at ${currentNook.name} is saved (${code})`)
  }

  return (
    <section id="reserve" className="section">
      <div className="container">
        <div className="reserve-grid">
          <Reveal>
            <div className="eyebrow">Reserve Your Corner</div>
            <h2 className="section-title">
              We’ll keep your <em>favorite seat</em> warm.
            </h2>
            <p className="section-subtitle">
              Whether it’s a quiet morning with a paperback, an unhurried catch-up over warm
              croissants, or golden-hour vinyl sessions — pick the nook that suits your day.
            </p>

            <div className="nook-cards" role="radiogroup" aria-label="Choose seating nook">
              {SEATING_NOOKS.map((nook) => {
                const isActive = nook.id === selectedNook
                return (
                  <button
                    key={nook.id}
                    type="button"
                    className={`nook-option ${isActive ? 'active' : ''}`}
                    onClick={() => setSelectedNook(nook.id)}
                  >
                    <strong>{nook.name}</strong>
                    <span>{nook.detail}</span>
                  </button>
                )
              })}
            </div>

            <div
              style={{
                marginTop: '1.75rem',
                padding: '1.25rem 1.4rem',
                borderRadius: '22px',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                display: 'grid',
                gap: '0.65rem',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.65rem',
                  fontSize: '0.9rem',
                  color: 'var(--ink-secondary)',
                }}
              >
                <MapPin size={17} style={{ color: 'var(--accent-caramel)', flexShrink: 0 }} />
                <span>14 Maplewood Courtyard, Heritage Lane · Free Valet &amp; Garden Seating</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.65rem',
                  fontSize: '0.9rem',
                  color: 'var(--ink-secondary)',
                }}
              >
                <Clock size={17} style={{ color: 'var(--accent-caramel)', flexShrink: 0 }} />
                <span>Mon – Sun · 7:30 AM to 10:30 PM (Acoustic Vinyl Fri–Sun Evenings)</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="reserve-form-card">
              <AnimatePresence mode="wait">
                {!confirmed ? (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '1.35rem',
                      }}
                    >
                      <div>
                        <span
                          className="font-hand"
                          style={{ fontSize: '1.35rem', color: 'var(--accent-caramel)' }}
                        >
                          Selected Seating
                        </span>
                        <h3 className="font-serif" style={{ fontSize: '1.45rem', fontWeight: 500 }}>
                          {currentNook.name}
                        </h3>
                      </div>
                      <Sparkles size={22} style={{ color: 'var(--accent-caramel)' }} />
                    </div>

                    <div className="form-grid">
                      <div className="field">
                        <label htmlFor="res-name">Your Name</label>
                        <input
                          id="res-name"
                          type="text"
                          required
                          placeholder="e.g. Aarav Chauhan"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                        />
                      </div>

                      <div className="field">
                        <label htmlFor="res-phone">Phone / WhatsApp</label>
                        <input
                          id="res-phone"
                          type="tel"
                          required
                          placeholder="+91 98765 43210"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                        />
                      </div>

                      <div className="field">
                        <label htmlFor="res-date">Preferred Date</label>
                        <input
                          id="res-date"
                          type="date"
                          required
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                        />
                      </div>

                      <div className="field">
                        <label htmlFor="res-guests">Number of Guests</label>
                        <select
                          id="res-guests"
                          value={guests}
                          onChange={(e) => setGuests(e.target.value)}
                        >
                          <option value="1">1 Guest (Solo Retreat)</option>
                          <option value="2">2 Guests (Cozy Duo)</option>
                          <option value="3">3 Guests</option>
                          <option value="4">4 Guests</option>
                          <option value="6">5–6 Guests (Gather Table)</option>
                        </select>
                      </div>

                      <div className="field full">
                        <label>Arrival Time</label>
                        <div className="slot-pills">
                          {TIME_SLOTS.map((slot) => (
                            <button
                              key={slot}
                              type="button"
                              className={`slot-pill ${selectedSlot === slot ? 'active' : ''}`}
                              onClick={() => setSelectedSlot(slot)}
                            >
                              {slot}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="field full">
                        <label htmlFor="res-note">Cozy Request (Optional)</label>
                        <textarea
                          id="res-note"
                          rows={2}
                          placeholder="Quiet reading spot, birthday pastry candle, oat milk preference..."
                          value={note}
                          onChange={(e) => setNote(e.target.value)}
                        />
                      </div>
                    </div>

                    <motion.button
                      type="submit"
                      className="btn btn-primary"
                      style={{ width: '100%', marginTop: '1.35rem' }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <CalendarCheck2 size={18} />
                      <span>Confirm My Cozy Corner</span>
                    </motion.button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="confirmed"
                    className="confirm-pass"
                    initial={{ opacity: 0, scale: 0.94, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: EASE_COZY }}
                  >
                    <div className="confirm-badge-icon">
                      <CheckCircle2 size={32} />
                    </div>
                    <div
                      className="font-hand"
                      style={{ fontSize: '1.5rem', color: 'var(--accent-caramel)' }}
                    >
                      We can’t wait to welcome you
                    </div>
                    <h3
                      className="font-serif"
                      style={{ fontSize: '1.75rem', fontWeight: 500, marginTop: '0.2rem' }}
                    >
                      Table Reserved for {confirmed.name}
                    </h3>
                    <p style={{ fontSize: '0.9rem', color: 'var(--ink-muted)', marginTop: '0.4rem' }}>
                      Show your warm pass code at the counter when you arrive.
                    </p>

                    <div className="confirm-details">
                      <div>
                        <strong>Pass Code</strong>
                        <span>{confirmed.code}</span>
                      </div>
                      <div>
                        <strong>Seating Nook</strong>
                        <span>{confirmed.nook}</span>
                      </div>
                      <div>
                        <strong>Date &amp; Time</strong>
                        <span>
                          {confirmed.date} · {confirmed.slot}
                        </span>
                      </div>
                      <div>
                        <strong>Guests</strong>
                        <span>
                          {confirmed.guests} {Number(confirmed.guests) === 1 ? 'Guest' : 'Guests'}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="btn btn-outline"
                      style={{ marginTop: '1.4rem' }}
                      onClick={() => setConfirmed(null)}
                    >
                      Make Another Reservation
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
