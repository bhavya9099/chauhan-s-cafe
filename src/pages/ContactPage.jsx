import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Car,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Coffee,
  Copy,
  Heart,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Moon,
  PawPrint,
  Phone,
  Send,
  Sparkles,
  Sun,
  Wifi,
} from 'lucide-react'
import PageHero from '../components/PageHero'
import { EASE_COZY, Reveal } from '../components/MotionPrimitives'

const CONTACT_TOPICS = [
  'General Inquiry & Hello',
  'Private Courtyard Event',
  'Fresh Roast Beans & Retail',
  'Artisanal Bakery Orders',
]

const DAILY_RITUALS = [
  {
    icon: Sun,
    title: 'Morning Sun & 7 AM Bakes',
    time: '7:30 AM – 12:00 PM',
    description:
      'Warm sunlight streams through our arched windows. Freshly laminated cardamom croissants, cinnamon brioche, and slow pour-overs pull fresh from the bar.',
    vibe: 'Sunlit · Quiet · Freshly Baked',
  },
  {
    icon: Coffee,
    title: 'Afternoon Serenity & Tartines',
    time: '12:00 PM – 5:30 PM',
    description:
      'Gentle chatter across warm oak tables, sourdough mushroom tartines, cascading iced jaggery cold brews, and cozy reading corners with high-speed Wi-Fi.',
    vibe: 'Unhurried · Reading · Light Sips',
  },
  {
    icon: Moon,
    title: 'Candlelight Dusk & Acoustic Vinyl',
    time: '5:30 PM – 10:30 PM',
    description:
      'Marquee and amber pendant lights glow softly. Acoustic vinyl records spin as steaming kulhad masala chai, saffron kahwa, and dark hazelnut mochas are shared.',
    vibe: 'Candlelit · Vinyl · Intimate',
  },
]

const AMENITIES = [
  { icon: Car, label: 'Free Valet Parking' },
  { icon: Wifi, label: 'Fibre Wi-Fi' },
  { icon: PawPrint, label: 'Pet-Friendly Courtyard' },
  { icon: Coffee, label: 'Whole Bean Retail Bar' },
]

const CONTACT_FAQS = [
  {
    q: 'Where are you located and is parking available?',
    a: 'We are nestled at 14 Maplewood Courtyard, Heritage Lane (behind the old stone clock tower). We offer complimentary valet parking right at the courtyard entrance for all guests.',
  },
  {
    q: 'Can I purchase freshly roasted coffee beans to take home?',
    a: 'Yes! Our retail shelf features freshly roasted 250g and 500g whole-bean bags from Ratnagiri and Chikmagalur estates. Our baristas will gladly grind them to your preferred brew method (Espresso, V60, Aeropress, French Press, or South Indian Filter).',
  },
  {
    q: 'Are pets allowed in the cafe?',
    a: 'Absolutely. Well-behaved four-legged companions are warmly welcomed in our outdoor botanical courtyard. We provide fresh water bowls and complimentary pup-friendly oat whip treats!',
  },
  {
    q: 'How do I host a private brunch or workshop at Chauhan’s?',
    a: 'We host intimate gatherings of 6 to 30 guests in our botanical courtyard and hearth lounge. Simply select "Private Courtyard Event" in the form below or message our host on WhatsApp at +91 98765 43210.',
  },
]

export default function ContactPage({ onNotify }) {
  const [topic, setTopic] = useState(CONTACT_TOPICS[0])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [submittedPass, setSubmittedPass] = useState(null)
  const [copiedAddress, setCopiedAddress] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)

  function handleCopyAddress() {
    navigator.clipboard?.writeText(
      'Chauhan’s Cafe, 14 Maplewood Courtyard, Heritage Lane'
    )
    setCopiedAddress(true)
    if (onNotify) onNotify('Address copied to clipboard!')
    setTimeout(() => setCopiedAddress(false), 2400)
  }

  function handleSubmit(e) {
    e.preventDefault()
    const code = `NOTE-${Math.floor(1000 + Math.random() * 9000)}`
    const submission = {
      code,
      name: name.trim() || 'Dear Guest',
      topic,
      email,
      phone,
    }
    setSubmittedPass(submission)
    if (onNotify) onNotify(`Thank you, ${submission.name}! Your note was received (${code}).`)
  }

  return (
    <>
      <PageHero
        eyebrow="Contact & Visit · Chauhan’s Cafe"
        title="Warm conversations &"
        accent="open doors."
        handwritten="drop by for slow brews or write us a warm letter"
        subtitle="Whether you have questions about single-estate coffee bags, private courtyard gatherings, bespoke bakery orders, or simply want to say hello—our team is always here with an extra warm cup."
        image="/images/hero-cafe.jpg"
      />

      {/* Quick Contact Cards Grid */}
      <section className="section" style={{ paddingBottom: '2.5rem' }}>
        <div className="container">
          <div className="contact-cards-grid">
            <Reveal delay={0.05}>
              <article className="contact-info-card">
                <div className="pillar-icon">
                  <MapPin size={21} strokeWidth={2} />
                </div>
                <span className="contact-card-label">Courtyard Location</span>
                <h3 className="contact-card-title">14 Maplewood Courtyard</h3>
                <p className="contact-card-detail">
                  Heritage Lane · Valet parking at entrance
                </p>
                <button
                  type="button"
                  className="contact-card-action"
                  onClick={handleCopyAddress}
                  aria-label="Copy cafe address"
                >
                  {copiedAddress ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copiedAddress ? 'Address Copied!' : 'Copy Address'}</span>
                </button>
              </article>
            </Reveal>

            <Reveal delay={0.1}>
              <article className="contact-info-card">
                <div className="pillar-icon">
                  <Phone size={21} strokeWidth={2} />
                </div>
                <span className="contact-card-label">Call &amp; WhatsApp</span>
                <h3 className="contact-card-title">+91 98765 43210</h3>
                <p className="contact-card-detail">
                  Daily 7:30 AM – 10:30 PM · Instant reply
                </p>
                <a
                  href="tel:+919876543210"
                  className="contact-card-action"
                  aria-label="Call Chauhan's Cafe"
                >
                  <MessageCircle size={14} />
                  <span>Call / WhatsApp</span>
                </a>
              </article>
            </Reveal>

            <Reveal delay={0.15}>
              <article className="contact-info-card">
                <div className="pillar-icon">
                  <Mail size={21} strokeWidth={2} />
                </div>
                <span className="contact-card-label">Direct Inquiries</span>
                <h3 className="contact-card-title">hello@chauhanscafe.in</h3>
                <p className="contact-card-detail">
                  Events, wholesale beans &amp; catering
                </p>
                <a
                  href="mailto:hello@chauhanscafe.in"
                  className="contact-card-action"
                  aria-label="Email Chauhan's Cafe"
                >
                  <Mail size={14} />
                  <span>Send Email</span>
                </a>
              </article>
            </Reveal>

            <Reveal delay={0.2}>
              <article className="contact-info-card">
                <div className="pillar-icon">
                  <Instagram size={21} strokeWidth={2} />
                </div>
                <span className="contact-card-label">Community &amp; Vinyl</span>
                <h3 className="contact-card-title">@chauhanscafe</h3>
                <p className="contact-card-detail">
                  Daily 7 AM bake stories &amp; playlist drops
                </p>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-card-action"
                  aria-label="Follow Chauhan's Cafe on Instagram"
                >
                  <Instagram size={14} />
                  <span>Follow Along</span>
                </a>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Main Interactive Contact Layout: Letter Form + Visiting Sanctuary Experience */}
      <section className="section section-surface">
        <div className="container">
          <div className="contact-layout-grid">
            {/* Interactive Letter Form */}
            <Reveal>
              <div className="contact-form-card">
                <AnimatePresence mode="wait">
                  {!submittedPass ? (
                    <motion.form
                      key="form"
                      onSubmit={handleSubmit}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="contact-form-header">
                        <div>
                          <div className="font-hand" style={{ fontSize: '1.4rem', color: 'var(--accent-caramel)' }}>
                            We read every note with care
                          </div>
                          <h2 className="font-serif" style={{ fontSize: '1.75rem', fontWeight: 500, marginTop: '0.15rem' }}>
                            Send Us a Cozy Letter
                          </h2>
                        </div>
                        <Sparkles size={22} style={{ color: 'var(--accent-caramel)', flexShrink: 0 }} />
                      </div>

                      <div className="field full" style={{ marginBottom: '1.2rem' }}>
                        <label>What would you like to speak about?</label>
                        <div className="contact-topics-wrap" role="radiogroup" aria-label="Select topic">
                          {CONTACT_TOPICS.map((t) => (
                            <button
                              key={t}
                              type="button"
                              className={`topic-pill ${topic === t ? 'active' : ''}`}
                              onClick={() => setTopic(t)}
                            >
                              {t}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="form-grid">
                        <div className="field">
                          <label htmlFor="ct-name">Your Full Name</label>
                          <input
                            id="ct-name"
                            type="text"
                            required
                            placeholder="e.g. Diya Chauhan"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                          />
                        </div>

                        <div className="field">
                          <label htmlFor="ct-email">Email Address</label>
                          <input
                            id="ct-email"
                            type="email"
                            required
                            placeholder="diya@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                          />
                        </div>

                        <div className="field full">
                          <label htmlFor="ct-phone">Phone / WhatsApp (Optional)</label>
                          <input
                            id="ct-phone"
                            type="tel"
                            placeholder="+91 98765 43210"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                          />
                        </div>

                        <div className="field full">
                          <label htmlFor="ct-message">Your Message or Inquiry</label>
                          <textarea
                            id="ct-message"
                            rows={4}
                            required
                            placeholder="Tell us what's on your mind—event dates, preferred pastries, coffee roast questions..."
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                          />
                        </div>
                      </div>

                      <motion.button
                        type="submit"
                        className="btn btn-primary"
                        style={{ width: '100%', marginTop: '1.4rem' }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Send size={17} />
                        <span>Send Note to Chauhan’s Cafe</span>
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
                      <div className="font-hand" style={{ fontSize: '1.5rem', color: 'var(--accent-caramel)' }}>
                        Wax-sealed &amp; hand-delivered
                      </div>
                      <h3 className="font-serif" style={{ fontSize: '1.75rem', fontWeight: 500, marginTop: '0.2rem' }}>
                        Letter Received, {submittedPass.name}!
                      </h3>
                      <p style={{ fontSize: '0.9rem', color: 'var(--ink-muted)', marginTop: '0.4rem', maxWidth: '42ch', marginInline: 'auto' }}>
                        Our hosts have received your inquiry regarding <strong>{submittedPass.topic}</strong>. We will reply to your email shortly.
                      </p>

                      <div className="confirm-details" style={{ marginTop: '1.5rem' }}>
                        <div>
                          <strong>Reference Pass</strong>
                          <span>{submittedPass.code}</span>
                        </div>
                        <div>
                          <strong>Inquiry Topic</strong>
                          <span>{submittedPass.topic}</span>
                        </div>
                        <div>
                          <strong>Contact Info</strong>
                          <span>{submittedPass.email}</span>
                        </div>
                        <div>
                          <strong>Estimated Response</strong>
                          <span>Within 2–4 Hours</span>
                        </div>
                      </div>

                      <button
                        type="button"
                        className="btn btn-outline"
                        style={{ marginTop: '1.6rem' }}
                        onClick={() => {
                          setSubmittedPass(null)
                          setMessage('')
                        }}
                      >
                        Send Another Note
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>

            {/* Right Column: Daily Rituals & Courtyard Sanctuary Amenities */}
            <div style={{ display: 'grid', gap: '1.5rem' }}>
              <Reveal delay={0.12}>
                <div className="contact-rituals-card">
                  <div className="eyebrow">Our Daily Rhythm</div>
                  <h3 className="section-title" style={{ fontSize: '1.75rem' }}>
                    Three gentle <em>rituals</em> each day.
                  </h3>

                  <div className="daily-rituals-list">
                    {DAILY_RITUALS.map((ritual) => {
                      const Icon = ritual.icon
                      return (
                        <div key={ritual.title} className="ritual-item">
                          <div className="pillar-icon" style={{ width: 42, height: 42, flexShrink: 0 }}>
                            <Icon size={19} />
                          </div>
                          <div>
                            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '0.5rem' }}>
                              <h4 className="font-serif" style={{ fontSize: '1.1rem', fontWeight: 500 }}>
                                {ritual.title}
                              </h4>
                              <span style={{ fontSize: '0.78rem', color: 'var(--accent-caramel)', fontWeight: 600 }}>
                                {ritual.time}
                              </span>
                            </div>
                            <p style={{ fontSize: '0.86rem', color: 'var(--ink-muted)', marginTop: '0.25rem' }}>
                              {ritual.description}
                            </p>
                          </div>
                        </div>
                      )
                    })}
                  </div>

                  <div className="amenities-row">
                    {AMENITIES.map((am) => {
                      const Icon = am.icon
                      return (
                        <span key={am.label} className="amenity-chip">
                          <Icon size={14} style={{ color: 'var(--accent-caramel)' }} />
                          <span>{am.label}</span>
                        </span>
                      )
                    })}
                  </div>
                </div>
              </Reveal>

              {/* Transit & Landmark Card */}
              <Reveal delay={0.18}>
                <div className="transit-guide-card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <div className="pillar-icon" style={{ width: 38, height: 38 }}>
                      <Clock size={18} />
                    </div>
                    <div>
                      <h4 className="font-serif" style={{ fontSize: '1.12rem', fontWeight: 500 }}>
                        Getting to Maplewood Courtyard
                      </h4>
                      <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                        Landmark: 2 mins from Heritage Clock Tower
                      </span>
                    </div>
                  </div>
                  <p style={{ fontSize: '0.88rem', color: 'var(--ink-muted)', marginTop: '0.75rem' }}>
                    Enter through the arched brick gates of Heritage Lane. Hand your keys to our
                    valet steward at the cobblestone driveway—we take care of parking seamlessly.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Visitor FAQ Accordion */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div style={{ textAlign: 'center', maxWidth: '640px', marginInline: 'auto' }}>
              <div className="eyebrow" style={{ justifyContent: 'center' }}>Visitor Guidance</div>
              <h2 className="section-title">
                Common questions before you <em>drop by</em>.
              </h2>
            </div>
          </Reveal>

          <div className="faq-list" style={{ marginInline: 'auto' }}>
            {CONTACT_FAQS.map((item, idx) => {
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
